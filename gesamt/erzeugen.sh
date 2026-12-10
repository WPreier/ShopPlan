#!/usr/bin/env bash
# Erzeugt gesamt/shopplan-gesamt.md aus README, Kapiteln, Rechtsregister, Prüfberichten und CHANGELOG.
# - Überschriften eine Ebene tiefer (außerhalb von Codeblöcken)
# - relative Links werden auf den Ort gesamt/ umgeschrieben
# - prüft: Versionsgleichstand (README, Kapitel 00, CHANGELOG) und alle relativen Links
# - kennzeichnet das alte Review als historisch
# Abbruch mit Fehlercode 1, wenn eine Prüfung fehlschlägt.
set -euo pipefail
cd "$(dirname "$0")/.."
ziel=gesamt/shopplan-gesamt.md
fehler=0

# 1. Versionsprüfung
v_readme=$(grep -o 'Aktuelle Fassung: [0-9.]*' README.md | grep -o '[0-9][0-9.]*$')
v_00=$(grep -o '^Fassung [0-9.]*' docs/00-uebersicht.md | head -1 | grep -o '[0-9][0-9.]*$')
v_log=$(grep -o '^## [0-9][0-9.]*' CHANGELOG.md | head -1 | grep -o '[0-9][0-9.]*$')
if [[ "$v_readme" != "$v_00" || "$v_readme" != "$v_log" ]]; then
  echo "FEHLER Version: README=$v_readme, Kapitel 00=$v_00, CHANGELOG=$v_log" >&2
  fehler=1
fi

# 2. Eine Datei einfügen: Überschriften tiefer, Links umschreiben
einfuegen() {
  local datei=$1 verz pre
  verz=$(dirname "$datei")
  if [[ "$verz" == "." ]]; then pre="../"; else pre="../$verz/"; fi
  awk -v pre="$pre" '
    BEGIN { c = 0 }
    /^```/ { c = !c; print; next }
    {
      zeile = $0
      if (!c) {
        if (zeile ~ /^#/) zeile = "#" zeile
        aus = ""
        while (match(zeile, /\]\([^)]+\)/)) {
          ziel = substr(zeile, RSTART + 2, RLENGTH - 3)
          if (ziel !~ /^(https?:|mailto:|#|\/)/) ziel = pre ziel
          aus = aus substr(zeile, 1, RSTART - 1) "](" ziel ")"
          zeile = substr(zeile, RSTART + RLENGTH)
        }
        zeile = aus zeile
      }
      print zeile
    }' "$datei" | sed -E ':a; s#/[^/.()][^/()]*/\.\./#/#; ta'
  echo
}

{
  echo "# ShopPlan ${v_readme} – Gesamtdokument"
  echo
  echo "Automatisch erzeugt mit \`gesamt/erzeugen.sh\` aus den Einzeldateien dieses Repositorys. Maßgeblich sind die Einzeldateien; bei Abweichung gilt die Einzeldatei. Links zeigen auf die Einzeldateien im Repository."
  echo
  for f in README.md docs/[0-9]*.md neuheiten/README.md neuheiten/N-*.md foerderung/README.md foerderung/foerderlandschaft.md foerderung/technische-gesamtbeschreibung.md foerderung/nlnet/*.md foerderung/ffg/*.md foerderung/checkliste-einreichung.md buch/README.md buch/[0-9]*.md quellen/README.md recht/README.md review/shopplan-review-1.0.4-unabhaengig.md; do
    einfuegen "$f"
  done
  echo "> **Historisches Dokument.** Das folgende Review prüfte die Fassung 0.4.1. Es beschreibt teils längst verworfene Entscheidungen (z. B. VPN, Mollie, Ausbau von seda) und ist **keine aktuelle Anforderung**. Maßgeblich sind die Kapitel 00 bis 47 und die Prüfung 1.0.4."
  echo
  einfuegen review/shopplan-review.md
  einfuegen CHANGELOG.md
} > "$ziel"

# 3. Linkprüfung (relativ zu gesamt/)
while IFS= read -r l; do
  pfad=${l%%#*}
  [[ -z "$pfad" ]] && continue
  if [[ ! -e "gesamt/$pfad" ]]; then
    echo "FEHLER Link: $l" >&2
    fehler=1
  fi
done < <(grep -o '\](\.\./[^)]*)' "$ziel" | sed -E 's/^\]\(//; s/\)$//' | sort -u)

echo "geschrieben: $ziel (Fassung $v_readme)"
exit $fehler
