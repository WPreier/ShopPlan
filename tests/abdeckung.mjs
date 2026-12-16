// Abdeckungsbericht: welche Szenarien aus tests/szenarien.md sind automatisch getestet?
// Claude, 16.12.2026, Vorgabe Wolfgang Preier: keine Prüfprotokolle von Hand, der
// automatische Gesamttest prüft alles selbst und berichtet nur Abweichungen.
// Ersetzt tests/protokoll.mjs (Codex, 1.0.31).
//
// Aufruf:  node tests/abdeckung.mjs <Verzeichnis> [<Verzeichnis> ...] [--nur-fehlend] [--json]
// Beispiel: node tests/abdeckung.mjs ../PPCShop ../ShopTest --nur-fehlend
//
// Ein Szenario gilt als automatisiert, wenn seine ID (z. B. ZAH-13) in einer Testquelle
// der angegebenen Repositories vorkommt (*.rs, *.sh, *.mjs, *.js, *.ts, *.py, *.sql, *.java).
// Rückgabewert 0, wenn alle A-Szenarien abgedeckt sind, sonst 1 (für CI-Berichte).
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const quelle = readFileSync(new URL('./szenarien.md', import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const faelle = new Map()
for (const zeile of quelle.split('\n')) {
  if (!zeile.startsWith('|')) continue
  const spalten = zeile.split('|').slice(1, -1).map(s => s.trim())
  const [kennung, prioritaet, ablauf] = spalten
  if (['ID', 'Nr.'].includes(kennung) || /^-+$/.test(kennung) || !/^[ABC]$/.test(prioritaet ?? '')) continue
  const ids = kennung === 'RAU-01 bis RAU-24'
    ? Array.from({ length: 24 }, (_, i) => 'RAU-' + String(i + 1).padStart(2, '0'))
    : [kennung]
  for (const id of ids) {
    if (!/^[A-Z]+-\d+[a-z]?$/.test(id) || faelle.has(id)) throw Error('Ungültige oder doppelte ID ' + id)
    faelle.set(id, { id, prioritaet, ablauf, fundstellen: [] })
  }
}

const args = process.argv.slice(2)
const nurFehlend = args.includes('--nur-fehlend')
const alsJson = args.includes('--json')
const wurzeln = args.filter(a => !a.startsWith('--'))
if (!wurzeln.length) throw Error('Aufruf: node tests/abdeckung.mjs <Verzeichnis> ... [--nur-fehlend] [--json]')

const endungen = new Set(['.rs', '.sh', '.mjs', '.js', '.ts', '.py', '.sql', '.java'])
const auslassen = new Set(['.git', 'target', 'node_modules'])
const muster = /\b[A-Z]+-\d+[a-z]?\b/g
function durchsuchen (pfad) {
  for (const name of readdirSync(pfad)) {
    if (auslassen.has(name)) continue
    const voll = join(pfad, name)
    const info = statSync(voll)
    if (info.isDirectory()) durchsuchen(voll)
    else if (endungen.has(extname(name))) {
      const text = readFileSync(voll, 'utf8')
      for (const treffer of new Set(text.match(muster) ?? [])) {
        const fall = faelle.get(treffer)
        if (fall && !fall.fundstellen.includes(voll)) fall.fundstellen.push(voll)
      }
    }
  }
}
for (const w of wurzeln) durchsuchen(w)

const alle = [...faelle.values()]
const zaehlen = p => {
  const teil = alle.filter(f => !p || f.prioritaet === p)
  return { gesamt: teil.length, automatisiert: teil.filter(f => f.fundstellen.length).length }
}
const bericht = {
  katalog: 'tests/szenarien.md',
  summe: { alle: zaehlen(), A: zaehlen('A'), B: zaehlen('B'), C: zaehlen('C') },
  faelle: alle.filter(f => !nurFehlend || !f.fundstellen.length)
}
if (alsJson) console.log(JSON.stringify(bericht, null, 2))
else {
  for (const [k, v] of Object.entries(bericht.summe)) console.log(`${k}: ${v.automatisiert} von ${v.gesamt} automatisiert`)
  for (const f of bericht.faelle) console.log(`${f.fundstellen.length ? 'ok    ' : 'FEHLT '} ${f.id} (${f.prioritaet}) ${f.ablauf}`)
}
process.exit(bericht.summe.A.automatisiert === bericht.summe.A.gesamt ? 0 : 1)
