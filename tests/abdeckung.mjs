// Testquellen-Index, Co-Autor: OpenAI Codex (1.0.36)
// Claude, 16.12.2026, Vorgabe Wolfgang Preier: keine Prüfprotokolle von Hand, der
// automatische Gesamttest prüft alles selbst und berichtet nur Abweichungen.
// Ersetzt tests/protokoll.mjs (Codex, 1.0.31).
//
// Aufruf:  node tests/abdeckung.mjs <Verzeichnis> [<Verzeichnis> ...] [--nur-fehlend] [--json]
// Beispiel: node tests/abdeckung.mjs ../PPCShop ../ShopTest --nur-fehlend
//
// Nur Verweise in Testquellen. Kein Ausführungs- oder Freigabenachweis.
// Exit 1 bei fehlenden A-Verweisen. Inline-Tests benötigen eine explizite Szenariozeile am Testattribut.
import { readFileSync, readdirSync } from 'node:fs'
import { join, extname, basename, resolve } from 'node:path'

const quelle = readFileSync(new URL('./szenarien.md', import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const faelle = new Map()
for (const zeile of quelle.split('\n')) {
  if (!zeile.startsWith('|')) continue
  const spalten = zeile.split('|').slice(1, -1).map(s => s.trim())
  const [kennung, prioritaet, ablauf] = spalten
  if (['ID', 'Nr.'].includes(kennung) || /^-+$/.test(kennung) || !/^[ABC]$/.test(prioritaet ?? '')) continue
  const id = kennung
  if (!/^[A-Z]+-\d+[a-z]?$/.test(id) || faelle.has(id)) throw Error('Ungültige oder doppelte ID ' + id)
  faelle.set(id, { id, prioritaet, ablauf, fundstellen: [] })
}

const args = process.argv.slice(2)
const nurFehlend = args.includes('--nur-fehlend')
const alsJson = args.includes('--json')
const wurzeln = args.filter(a => !a.startsWith('--'))
if (!wurzeln.length) throw Error('Aufruf: node tests/abdeckung.mjs <Verzeichnis> ... [--nur-fehlend] [--json]')

const endungen = new Set(['.rs', '.sh', '.mjs', '.js', '.ts', '.py', '.sql', '.java'])
const auslassen = new Set(['.git', 'target', 'node_modules', 'dist', 'build', 'vendor', 'examples', 'fixtures', 'migrationen', 'migrations'])
const muster = /(?<![\p{L}\p{N}_-])[A-Z]+-\d+[a-z]?(?![\p{L}\p{N}_-])/gu
const testOrdner = new Set(['tests', 'test', '__tests__', 'e2e'])
function durchsuchen (pfad, inTests = false) {
  for (const info of readdirSync(pfad, { withFileTypes: true })) {
    const name = info.name
    if (auslassen.has(name) || name.startsWith('GitHub-Stand ') || info.isSymbolicLink()) continue
    const voll = join(pfad, name)
    if (info.isDirectory()) {
      durchsuchen(voll, inTests || testOrdner.has(name))
      continue
    }
    if (!info.isFile() || !endungen.has(extname(name)) || ['abdeckung.mjs', 'abdeckung.test.mjs', 'konsistenz.mjs'].includes(name)) continue
    const testDatei = /(?:^test[_-]|[._-](?:test|spec|tests)\.[^.]+$)/.test(name)
    const ciTest = basename(pfad) === 'ci' && /(?:pruefen|check|test).*\.sh$/.test(name)
    if (!inTests && !testDatei && !ciTest && extname(name) !== '.rs') continue
    const text = readFileSync(voll, 'utf8')
    // Keine beliebigen Produktivkommentare. Nur explizite Marker vor Rust-Tests.
    const quelle = inTests || testDatei || ciTest ? text
      : [...text.matchAll(/^[ \t]*\/\/[ \t]*Szenario(?:en)?[ :]+([^\r\n]+)\r?\n[ \t]*#\[(?:tokio::)?test(?:\([^\]]*\))?\]/gm)].map(m => m[1]).join('\n')
    for (const id of new Set(quelle.match(muster) ?? [])) {
      const fall = faelle.get(id)
      if (fall && !fall.fundstellen.includes(voll)) fall.fundstellen.push(voll)
    }
  }
}
for (const w of wurzeln) durchsuchen(w, testOrdner.has(basename(resolve(w))))

const alle = [...faelle.values()]
const zaehlen = p => {
  const teil = alle.filter(f => !p || f.prioritaet === p)
  return { gesamt: teil.length, referenziert: teil.filter(f => f.fundstellen.length).length }
}
const bericht = {
  katalog: 'tests/szenarien.md',
  messung: 'ID-Verweise in Testquellen, kein Testlauf',
  summe: { alle: zaehlen(), A: zaehlen('A'), B: zaehlen('B'), C: zaehlen('C') },
  faelle: alle.filter(f => !nurFehlend || !f.fundstellen.length)
}
if (alsJson) console.log(JSON.stringify(bericht, null, 2))
else {
  for (const [k, v] of Object.entries(bericht.summe)) console.log(`${k}: ${v.referenziert} von ${v.gesamt} referenziert`)
  for (const f of bericht.faelle) console.log(`${f.fundstellen.length ? 'VERWEIS' : 'FEHLT '} ${f.id} (${f.prioritaet}) ${f.ablauf}`)
}
process.exitCode = bericht.summe.A.referenziert === bericht.summe.A.gesamt ? 0 : 1
