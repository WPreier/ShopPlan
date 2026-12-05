#!/usr/bin/env bash
# Lädt alle in quellen.tsv gelisteten Rechtstexte in deutscher Sprache herunter.
#   EU: EUR-Lex, Amtsblattfassung als PDF (CELEX)
#   AT: RIS, Bundesrecht konsolidiert, geltende Fassung als HTML (Gesetzesnummer)
# Ergebnis: recht/texte/<Kürzel>.<pdf|html> und recht/texte/MANIFEST.tsv mit SHA-256.
# Aufruf: ./recht/herunterladen.sh            (aus dem Repository-Wurzelverzeichnis)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
SRC="$ROOT/quellen.tsv"
OUT="$ROOT/texte"
MANIFEST="$OUT/MANIFEST.tsv"
STAND="$(date +%Y-%m-%d)"
UA="PPCShop-Rechtstexte/1.0 (+https://github.com/WPreier/ShopPlan)"

mkdir -p "$OUT"
printf 'kuerzel\tdatei\tsha256\tbytes\thttp\tstand\turl\n' > "$MANIFEST"

fehler=0
while IFS=$'\t' read -r kuerzel typ kennung titel status; do
  [[ -z "${kuerzel}" || "${kuerzel:0:1}" == "#" ]] && continue
  case "$typ" in
    EU) url="https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=CELEX:${kennung}"; ext="pdf" ;;
    AT) url="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=${kennung}&FassungVom=${STAND}"; ext="html" ;;
    *)  echo "Unbekannter Typ $typ bei $kuerzel" >&2; continue ;;
  esac
  ziel="$OUT/${kuerzel}.${ext}"
  code="$(curl -sS -L -A "$UA" --max-time 120 -o "$ziel.tmp" -w '%{http_code}' "$url" || echo 000)"
  if [[ "$code" == "200" && -s "$ziel.tmp" ]]; then
    mv "$ziel.tmp" "$ziel"
    hash="$(sha256sum "$ziel" | cut -d' ' -f1)"
    bytes="$(stat -c %s "$ziel")"
    printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$kuerzel" "$(basename "$ziel")" "$hash" "$bytes" "$code" "$STAND" "$url" >> "$MANIFEST"
    echo "OK     $kuerzel  ($titel)"
  else
    rm -f "$ziel.tmp"
    printf '%s\t-\t-\t0\t%s\t%s\t%s\n' "$kuerzel" "$code" "$STAND" "$url" >> "$MANIFEST"
    echo "FEHLER $kuerzel  HTTP $code  $url" >&2
    fehler=$((fehler+1))
  fi
  sleep 1   # EUR-Lex und RIS schonen
done < "$SRC"

echo
echo "Fertig. Manifest: $MANIFEST   Fehler: $fehler"
[[ $fehler -eq 0 ]] || echo "Bei Fehlern die Kennung in quellen.tsv prüfen (Spalte Status = prüfen)." >&2
