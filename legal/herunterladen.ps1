# Co-author: OpenAI Codex
﻿# Lädt alle in quellen.tsv gelisteten Rechtstexte in deutscher Sprache herunter.
# Runs with Windows PowerShell 5.1 and PowerShell 7.
#   EU: EUR-Lex, Official Journal version as PDF (CELEX) AT: RIS, Federal Law Consolidated, valid
#   version as HTML (law number)
# Ergebnis: recht\texte\<Kürzel>.<pdf|html> und recht\texte\MANIFEST.tsv mit SHA-256.
#
# Call: powershell -ExecutionPolicy Bypass -File .\recht\download.ps1
#           ... -Reloads existing files
#
# Note Google Drive / OneDrive: The sync client briefly locks newly written files. The script writes
# about temp files, repeatedly locked file accesses and writes the manifest only once at the end.
param([switch]$Erneut)

$ErrorActionPreference = 'Stop'
$ProgressPreference    = 'SilentlyContinue'   # sonst ist Invoke-WebRequest in 5.1 sehr langsam
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

$root     = Split-Path -Parent $MyInvocation.MyCommand.Path
$src      = Join-Path $root 'quellen.tsv'
$out      = Join-Path $root 'texte'
$manifest = Join-Path $out 'MANIFEST.tsv'
$stand    = Get-Date -Format 'yyyy-MM-dd'
$ua       = 'PPCShop-Rechtstexte/1.1 (+https://github.com/WPreier/ShopPlan)'

# Runs a file access and repeats it as long as the file is locked by another process (Sync client,
# virus scanner, editor).
function Mit-Wiederholung([scriptblock]$Aktion, [string]$Was) {
    for ($i = 1; ; $i++) {
        try { return & $Aktion }
        catch {
            $e = $_.Exception
            $gesperrt = $e -is [System.IO.IOException] -or $e -is [System.UnauthorizedAccessException] -or
                        $e.InnerException -is [System.IO.IOException]
            if (-not $gesperrt -or $i -ge 10) { throw }
            Write-Host "       $Was gesperrt, neuer Versuch in $i s ..."
            Start-Sleep -Seconds $i
        }
    }
}

New-Item -ItemType Directory -Force -Path $out | Out-Null

$zeilen = New-Object System.Collections.Generic.List[string]
$zeilen.Add("kuerzel`tdatei`tsha256`tbytes`thttp`tstand`turl")
$fehler = 0

foreach ($zeile in Get-Content -Encoding UTF8 $src) {
    if ([string]::IsNullOrWhiteSpace($zeile) -or $zeile.StartsWith('#')) { continue }
    $f = $zeile -split "`t"
    $kuerzel, $typ, $kennung, $titel = $f[0], $f[1], $f[2], $f[3]
    if     ($typ -eq 'EU') { $url = "https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=CELEX:$kennung"; $ext = 'pdf' }
    elseif ($typ -eq 'AT') { $url = "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=$kennung&FassungVom=$stand"; $ext = 'html' }
    else   { Write-Warning "Unbekannter Typ '$typ' bei $kuerzel"; continue }

    $ziel = Join-Path $out "$kuerzel.$ext"
    $teil = "$ziel.part"
    $http = 'vorhanden'

    # 1. Download (only if necessary) to a Temp file, then rename
    if ($Erneut -or -not (Test-Path $ziel) -or (Get-Item $ziel).Length -eq 0) {
        try {
            $r = Invoke-WebRequest -Uri $url -UserAgent $ua -OutFile $teil -PassThru -UseBasicParsing -TimeoutSec 120
            $http = [string]$r.StatusCode
            Mit-Wiederholung { Move-Item -Force -LiteralPath $teil -Destination $ziel } $kuerzel
            Start-Sleep -Seconds 1   # Server schonen
        } catch {
            if (Test-Path $teil) { Remove-Item -Force -LiteralPath $teil -ErrorAction SilentlyContinue }
            $zeilen.Add("$kuerzel`t-`t-`t0`tFEHLER`t$stand`t$url")
            Write-Warning "FEHLER $kuerzel  $url  $($_.Exception.Message)"
            $fehler++
            continue
        }
    }

    # 2. Make checksum; an error here does not delete the downloaded file
    try {
        $hash  = (Mit-Wiederholung { Get-FileHash -Algorithm SHA256 -LiteralPath $ziel } $kuerzel).Hash.ToLower()
        $bytes = (Get-Item -LiteralPath $ziel).Length
        $zeilen.Add("$kuerzel`t$(Split-Path -Leaf $ziel)`t$hash`t$bytes`t$http`t$stand`t$url")
        Write-Host ("OK     {0,-10} {1}  ({2})" -f $kuerzel, $http, $titel)
    } catch {
        $zeilen.Add("$kuerzel`t$(Split-Path -Leaf $ziel)`t-`t0`tHASHFEHLER`t$stand`t$url")
        Write-Warning "HASHFEHLER $kuerzel  $($_.Exception.Message)"
        $fehler++
    }
}

# 3. Write manifest once: first Temp file, then replace (UTF-8 without BOM)
$tmp = "$manifest.part"
[System.IO.File]::WriteAllLines($tmp, $zeilen, (New-Object System.Text.UTF8Encoding($false)))
Mit-Wiederholung { Move-Item -Force -LiteralPath $tmp -Destination $manifest } 'MANIFEST.tsv'

Write-Host "`nFertig. Manifest: $manifest   Fehler: $fehler"
if ($fehler -gt 0) { Write-Warning 'Bei Fehlern die Kennung in quellen.tsv prüfen (Spalte Status = prüfen) und das Skript erneut starten; vorhandene Dateien werden übersprungen.' }
