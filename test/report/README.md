# test/report/

The package's own test: its program run as a process, the Platform State Report over a stand-in root, read back.

The program is started through the package's dispatcher, `main.js
/run`, as the package runs it in its floating instance, over a root
made for the test: one module of ours, an active package starting from
it, its principal, and a dormant one whose list names a package not
there.

## What it checks

- **`--json --root=<folder>`**: exit 0, nothing on stderr, one line of
  JSON; every package under the root, whatever its status; the active
  one's next build, the module added; the module and its principal; the
  problem, the list naming a package not there.
- **No `--root`**: the current folder; Markdown by default, its heading
  first, the package a row.
- **An option not its own**: refused on stderr, nothing printed, exit 2.

## Not here

Every field of a package and of a module, the next build's changes, the
problems and the Markdown, each on its own: the module's own tests,
`base-engineering-platform`.
