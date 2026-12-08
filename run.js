// The Platform State Report, as a program: run with Bare from its bundle
// (bare base-engineering-platform.bundle /run [--json] [--root=<folder>])
// or from the package's folder (bare run.js [--json] [--root=<folder>]).
//   --json            one line of JSON, { made, packages, modules, problems };
//                     Markdown by default
//   --root=<folder>   the root read: its organisations' folders, its
//                     package.json's workspaces; the current one by default
// Every package under the root, every module of ours and their state, and
// the problems, said, not failed. Its exit code: 0 the report printed, 2 an
// option refused.
// Our modules from the package's own modules/ (no node_modules above them here).
import process from './modules/node_modules/bare-process/index.js'
import { report } from './modules/pear-full-square/base-engineering-platform/index.js'

// The arguments: after the script. Started through the dispatcher (bare
// <bundle> /run ..., bare main.js /run ...), the entry's own name comes
// first and is not one of them; only that one is taken off.
const script = process.argv[1] ?? ''
const args = process.argv.slice(/\.(js|bundle)$/.test(script) ? 2 : 1)
if (!/(^|\/)run\.js$/.test(script) && args[0] === '/run') args.shift()
// console: the program's output: the report on stdout; a refusal on stderr
process.exitCode = report({ args, print: line => console.log(line), printError: line => console.error(line) })
