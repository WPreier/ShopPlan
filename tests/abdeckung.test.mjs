// Co-author: OpenAI Codex
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

test('Nur eigenständige Testquellen und vollständige IDs zählen', t => {
  const root = mkdtempSync(join(tmpdir(), 'ppc-index-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const id = n => 'BEL-' + String(n).padStart(2, '0')
  const put = (path, text) => {
    const file = join(root, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, text)
  }
  put('src/lib.rs', id(1) + '\n// Szenario ' + id(8) + '\n#[test]\nfn probe() {}')
  put('migrationen/001.sql', id(2))
  put('examples/demo.rs', id(3))
  put('target/tests/run.rs', id(4))
  put('tests/beleg.rs', ['A-' + id(5), id(6), id(6), id(1) + '-alt'].join(' '))
  put('ci/db-test.sh', id(7))
  const run = (...args) => {
    const r = spawnSync(process.execPath, [fileURLToPath(new URL('./abdeckung.mjs', import.meta.url)), root, '--json', ...args], { encoding: 'utf8' })
    assert.equal(r.status, 1, r.stderr)
    return JSON.parse(r.stdout)
  }
  const report = run()
  assert.equal(report.summe.alle.referenziert, 3)
  assert.deepEqual(report.faelle.filter(f => f.fundstellen.length).map(f => f.id).sort(), [id(6), id(7), id(8)])
  assert.equal(run('--nur-fehlend').faelle.length, report.summe.alle.gesamt - 3)
})
