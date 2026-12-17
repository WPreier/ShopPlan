// Co-Autor: OpenAI Codex
// Aufruf im ShopPlan: node tests/konsistenz.mjs ../PPCShop
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

const plan = fileURLToPath(new URL('../', import.meta.url))
const shop = resolve(process.argv[2] ?? join(plan, '../PPCShop'))
const read = f => readFileSync(f, 'utf8').replaceAll('\r\n', '\n')
function kapitel(n) {
  const treffer = readdirSync(join(plan, 'docs')).filter(f => f.startsWith(n + '-'))
  assert.equal(treffer.length, 1, 'Kapitel ' + n)
  return read(join(plan, 'docs', treffer[0]))
}
const ids = (s, re) => [...s.matchAll(re)].map(m => m[1])
const tests = ids(read(join(plan, 'tests/szenarien.md')), /^\| ([A-Z]+-\d+[a-z]?) \| [ABC] \|/gm)
assert.equal(new Set(tests).size, tests.length, 'Doppelte Test-ID')
const schnittstellen = ids(kapitel('31'), /^\| IF-(\d+) \|/gm)
assert.equal(new Set(schnittstellen).size, schnittstellen.length)
assert.deepEqual(schnittstellen.filter(n => n !== '02').map(n => 'RAU-' + n).sort(), tests.filter(id => id.startsWith('RAU-')).sort())
for (const id of new Set(ids(kapitel('41'), /\b(SIC-\d+)\b/g))) assert(tests.includes(id), id)
const register = kapitel('18')
const fragen = ids(register, /^\| O-(\d+) \|/gm)
assert.equal(new Set(fragen).size, fragen.length)
for (let i = 1; i <= Math.max(...fragen.map(Number)); i++) {
  const nummer = String(i).padStart(2, '0')
  assert(fragen.includes(nummer) || register.split('\n').some(l => l.startsWith('Entfallen gegenüber') && l.includes('O-' + nummer)), 'O-' + nummer)
}
const mig = join(shop, 'migrationen')
const ereignisse = []
for (const f of readdirSync(mig).filter(f => /^\d+_.+(?<!\.zurueck)\.sql$/.test(f))) {
  assert(existsSync(join(mig, f.replace(/\.sql$/, '.zurueck.sql'))), f)
  const sql = read(join(mig, f)).replace(/--[^\n]*/g, '')
  for (const [insert] of sql.matchAll(/INSERT INTO journal\.typ[^;]+;/gi)) {
    ereignisse.push(...ids(insert, /\('([A-Z0-9_]+)'/g))
  }
}
assert(ereignisse.length > 0)
const journal = kapitel('06')
for (const name of ereignisse) assert(new RegExp('\\b' + name + '\\b').test(journal), name)
const version = read(join(shop, 'Cargo.toml')).match(/^version = "([^"]+)"/m)[1]
for (const f of ['README.md', 'docs/stufe-0.md', 'CHANGELOG.md']) assert(read(join(shop, f)).includes(version), f)
for (const root of [plan, shop]) {
  const files = execFileSync('git', ['-C', root, 'ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(f => /\.(md|dot|txt|tsv)$/.test(f))
  let links = 0
  for (const file of files) {
    const text = read(join(root, file))
    for (const target of ids(text, /\]\(([^ )#]+)(?:#[^)]*)?\)/g)) {
      if (/^(https?:|mailto:|\/)/.test(target)) continue
      assert(existsSync(resolve(root, dirname(file), target)), file + ' → ' + target)
      links++
    }
  }
  console.log(root, files.length, 'Textdateien,', links, 'relative Dateiverweise')
}
console.log(tests.length, 'Szenarien,', schnittstellen.length - 1, 'aktive IF-Nummern,', ereignisse.length, 'SQL-Typen in Kapitel 06. Keine Aussage über Testausführung.')
// CSV-01: statische Prüfung der einfachen, einzeiligen Muster v1.
// Die produktiven Parser prüfen zusätzlich Quoting, Feldtypen und Profilregeln.
const index = read(join(shop, 'docs/ap10.md'))
const muster = join(shop, 'docs/vorlagen')
const profile = readdirSync(muster).filter(f => f.endsWith('-v1.csv'))
for (const name of ['kunden','adressen','artikel','lieferanten','preisliste','inventur','lagerbestand','vertraege','offene-posten','zahlungen']) {
  assert(profile.includes(name + '-v1.csv'), name)
}
for (const name of profile) {
  assert(index.includes('(vorlagen/' + name + ')'), name)
  const csv = read(join(muster, name))
  assert(csv.startsWith('\uFEFF'), name)
  const zeilen = csv.slice(1).trimEnd().split('\n')
  assert.equal(zeilen.length, 2, name)
  const [kopf, satz] = zeilen.map(z => z.split(';'))
  assert.equal(kopf.length, satz.length, name)
  assert.equal(new Set(kopf).size, kopf.length, name)
  assert(kopf.every(k => /^[a-z][a-z0-9_]*$/i.test(k)), name)
  assert(satz.every(v => !/^\s*[=+@-]/.test(v)), name)
  if (name === 'kunden-v1.csv') {
    assert(satz[kopf.indexOf('email')].endsWith('.invalid'))
    assert.equal(satz[kopf.indexOf('gesperrt')], 'ja')
  }
}
console.log(profile.length + ' CSV-Muster v1 strukturell geprüft.')
