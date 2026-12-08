// The package's own test: its program run as a process, through the
// package's dispatcher, as the package runs it, over a stand-in root made
// here (README.md beside it). Its report read back.
import test from '../../modules/node_modules/brittle/index.js'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from '../../modules/node_modules/bare-fs/index.js'
import os from '../../modules/node_modules/bare-os/index.js'
import { join, dirname } from '../../modules/node_modules/bare-path/index.js'
import { fileURLToPath } from '../../modules/node_modules/bare-url/index.js'
import { spawn } from '../../modules/node_modules/bare-subprocess/index.js'

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

// A stand-in root: one module of ours, m (its workspace); one package,
// haiccing/a, active, starting from m, its principal, with no copy of it;
// splectral/s, dormant, its list naming splectral/zz, not here.
function standIn () {
  const root = mkdtempSync(join(os.tmpdir(), 'engineering-platform-report-'))
  const put = (f, v) => { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), JSON.stringify(v, null, 2) + '\n') }
  put('package.json', { workspaces: ['pear-full-square/m'] })
  put('pear-full-square/m/package.json', { name: 'm', status: 'active', pending: [] })
  put('haiccing/a/package.json', { name: 'a', modules: ['pear-full-square/m'], principal: ['pear-full-square/m'], status: 'active', pending: [], signoff: { package: null, integration: null, regression: null } })
  put('splectral/s/package.json', { name: 's', status: 'dormant', pending: ['its issue'] })
  put('splectral/s/mrepo/packages/.layer.json', { packages: ['splectral/zz', 'splectral/s'] })
  return root
}

// The program through the dispatcher: bare main.js /run <argument>..., in
// the folder given; what it printed, what it said on stderr, its exit code.
function report (args, cwd) {
  return new Promise(resolve => {
    const child = spawn(os.execPath(), [join(pkg, 'main.js'), '/run', ...args], { cwd, stdio: ['ignore', 'pipe', 'pipe'] })
    let out = ''
    let err = ''
    child.stdout.on('data', d => { out += d })
    child.stderr.on('data', d => { err += d })
    child.on('close', code => resolve({ code, out, err }))
  })
}

test('--json --root=<folder>: one line, every package and module under the root and its state, the problems, exit 0', async (t) => {
  const root = standIn()
  try {
    const r = await report(['--json', `--root=${root}`], os.tmpdir())
    const lines = r.out.split('\n').filter(Boolean)
    t.is(r.code, 0, 'exit 0')
    t.is(r.err, '', 'nothing on stderr')
    t.is(lines.length, 1, 'one line')
    const s = JSON.parse(lines[0])
    t.alike(s.packages.map(p => [p.name, p.status]), [['haiccing/a', 'active'], ['splectral/s', 'dormant']], 'every package, every organisation, whatever its status')
    t.alike(s.packages[0].nextBuild.map(n => [n.module, n.change]), [['pear-full-square/m', 'added']], 'its next build: m added, no copy of it')
    t.alike(s.modules.map(m => [m.name, m.principal]), [['pear-full-square/m', ['haiccing/a']]], 'every module of ours, its principal')
    t.alike(s.problems, ['splectral/s: its list names splectral/zz, not here'], 'the problems, said')
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('no --root: the current folder; Markdown by default', async (t) => {
  const root = standIn()
  try {
    const r = await report([], root)
    t.is(r.code, 0, 'exit 0')
    t.ok(r.out.startsWith('# Platform State Report\n'), 'its heading first')
    t.ok(r.out.includes('| haiccing/a | active |'), 'the root\'s package, a row')
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('an option not its own: refused on stderr, exit 2', async (t) => {
  const r = await report(['--nope'], os.tmpdir())
  t.is(r.code, 2, 'exit 2')
  t.is(r.out, '', 'nothing printed')
  t.ok(r.err.startsWith('refused: no such option: --nope'), 'why, on stderr')
})
