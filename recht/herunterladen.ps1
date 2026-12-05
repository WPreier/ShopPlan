# Lädt alle in quellen.tsv gelisteten Rechtstexte in deutscher Sprache herunter (Windows, PowerShell 7).
#   EU: EUR-Lex, Amtsblattfassung als PDF (CELEX)
#   AT: RIS, Bundesrecht konsolidiert, geltende Fassung als HTML (Gesetzesnummer)
# Ergebnis: recht\texte\<Kürzel>.<pdf|html> und recht\texte\MANIFEST.tsv mit SHA-256.
# Aufruf:   pwsh -File .\recht\herunterladen.ps1
$ErrorActionPreference = 'Stop'

$root     = Split-Path -Parent $MyInvocation.MyCommand.Path
$src      = Join-Path $root 'quellen.tsv'
$out      = Join-Path $root 'texte'
$manifest = Join-Path $out 'MANIFEST.tsv'
$stand    = Get-Date -Format 'yyyy-MM-dd'
$ua       = 'PPCShop-Rechtstexte/1.0 (+https://github.com/WPreier/ShopPlan)'

New-Item -ItemType Directory -Force -Path $out | Out-Null
"kuerzel`tdatei`tsha256`tbytes`thttp`tstand`turl" | Set-Content -Encoding utf8 $manifest

$fehler = 0
foreach ($zeile in Get-Content -Encoding utf8 $src) {
    if ([string]::IsNullOrWhiteSpace($zeile) -or $zeile.StartsWith('#')) { continue }
    $f = $zeile -split "`t"
    $kuerzel, $typ, $kennung, $titel = $f[0], $f[1], $f[2], $f[3]
    switch ($typ) {
        'EU' { $url = "https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=CELEX:$kennung"; $ext = 'pdf' }
        'AT' { $url = "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=$kennung&FassungVom=$stand"; $ext = 'html' }
        default { Write-Warning "Unbekannter Typ $typ bei $kuerzel"; continue }
    }
    $ziel = Join-Path $out "$kuerzel.$ext"
    try {
        $r = Invoke-WebRequest -Uri $url -UserAgent $ua -OutFile $ziel -PassThru -TimeoutSec 120
        $hash  = (Get-FileHash -Algorithm SHA256 $ziel).Hash.ToLower()
        $bytes = (Get-Item $ziel).Length
        "$kuerzel`t$(Split-Path -Leaf $ziel)`t$hash`t$bytes`t$($r.StatusCode)`t$stand`t$url" | Add-Content -Encoding utf8 $manifest
        Write-Host "OK     $kuerzel  ($titel)"
    } catch {
        if (Test-Path $ziel) { Remove-Item $ziel }
        "$kuerzel`t-`t-`t0`tFEHLER`t$stand`t$url" | Add-Content -Encoding utf8 $manifest
        Write-Warning "FEHLER $kuerzel  $url  $($_.Exception.Message)"
        $fehler++
    }
    Start-Sleep -Seconds 1
}
Write-Host "`nFertig. Manifest: $manifest   Fehler: $fehler"
if ($fehler -gt 0) { Write-Warning 'Bei Fehlern die Kennung in quellen.tsv prüfen (Spalte Status = prüfen).' }
