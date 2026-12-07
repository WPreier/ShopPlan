#!/usr/bin/env bash
# Erzeugt gesamt/shopplan-gesamt.md aus README, Kapiteln, Rechtsregister, Review und CHANGELOG.
# Überschriften werden eine Ebene tiefer gesetzt (außerhalb von Codeblöcken).
set -euo pipefail
cd "$(dirname "$0")/.."
fassung=$(grep -o 'Aktuelle Fassung: [0-9.]*' README.md | grep -o '[0-9.]*$')
ziel=gesamt/shopplan-gesamt.md
{
  echo "# ShopPlan ${fassung} – Gesamtdokument"
  echo
  echo "Automatisch erzeugt mit \`gesamt/erzeugen.sh\` aus den Einzeldateien dieses Repositorys. Maßgeblich sind die Einzeldateien; bei Abweichung gilt die Einzeldatei."
  echo
  for f in README.md docs/[0-9]*.md recht/README.md review/shopplan-review.md CHANGELOG.md; do
    awk 'BEGIN{c=0} /^```/{c=!c} { if(!c && /^#/) print "#" $0; else print }' "$f"
    echo
  done
} > "$ziel"
echo "geschrieben: $ziel"
