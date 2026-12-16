// Co-Autor: OpenAI Codex
// Aufruf: node tests/protokoll.mjs [ID] > neue-laufdatei.json
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const quelle = readFileSync(new URL('./szenarien.md', import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const faelle = new Map()
for (const zeile of quelle.split('\n')) {
  if (!zeile.startsWith('|')) continue
  const spalten = zeile.split('|').slice(1, -1).map(s => s.trim())
  const [kennung, prioritaet, ablauf, soll, grundlage = ''] = spalten
  if (['ID', 'Nr.'].includes(kennung) || /^-+$/.test(kennung)) continue
  if (![4, 5].includes(spalten.length) || !/^[ABC]$/.test(prioritaet) || !ablauf || !soll)
    throw Error('Ungültige Testzeile ' + zeile)
  const ids = kennung === 'RAU-01 bis RAU-24'
    ? Array.from({length: 24}, (_, i) => 'RAU-' + String(i + 1).padStart(2, '0'))
    : [kennung]
  for (const id of ids) {
    if (!/^[A-Z]+-\d+[a-z]?$/.test(id) || faelle.has(id)) throw Error('Ungültige oder doppelte ID ' + id)
    faelle.set(id, {
      id, prioritaet, ablauf: ids.length > 1 ? id.replace('RAU-', 'IF-') + ' · ' + ablauf : ablauf,
      soll, grundlage, status: 'offen', rolle: '', pruefer: '', teststufe: '',
      geraetBrowser: '', variante: '', vorbedingungen: '', testdatenReferenz: '',
      beginnUTC: '', endeUTC: '', schritte: [{aktion: '', erwartet: '', beobachtet: '', beleg: ''}],
      endzustand: '', partnerquittung: '', journalReferenz: '', bereinigung: '',
      fehlerTicket: '', wiederholung: '', freigabeDurchUndDatum: ''
    })
  }
}
const [id, ...rest] = process.argv.slice(2)
if (!faelle.size || rest.length || (id !== undefined && !faelle.has(id))) throw Error('Katalog oder Auswahl ungültig')
const tests = id ? [faelle.get(id)] : [...faelle.values()]
console.log(JSON.stringify({
  katalogSHA256: createHash('sha256').update(quelle).digest('hex'),
  planCommit: '', shopCommit: '', umgebung: '', laufID: '', anzahl: tests.length, tests
}, null, 2))
