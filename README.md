# base-engineering-platform

The SPLectrum engineering platform as data: every organisation, package and module and its state.

The platform's organisations, the packages under a root and their
state, our modules, what each package carries and what its next build
changes, read from the root's folders and `package.json` files, nothing
written. Its program is the Platform State Report over a root, made
when it is wanted, never committed: Markdown to read, or one line of
JSON for another tool. Its module, `base-engineering-platform`, is
what the development tools import.

## Links

- [test](test/)
- [test-reports](test-reports/)
- [modules](modules/)

## Usage

```sh
bare base-engineering-platform.bundle /run [--json] [--root=<folder>]
```

`--root=<folder>`: the root read, its organisations' folders and its
`package.json`'s workspaces; the current folder by default. Markdown by
default, a heading, a table of packages, a table of modules, the
problems; `--json`, one line, `{ made, packages, modules, problems }`.
Exit 0, the problems said, not failed; an option not its own refused on
stderr, exit 2. What each field holds: `base-engineering-platform`,
`platform-state.js`.

## Package

- `run.js`: the program. It hands the arguments and the console to
  `report` of `base-engineering-platform`, and exits with what it
  returns.
- `main.js`: the dispatcher, the bundle's main, generated. The program
  is its `/run` entry, named first so that no argument is taken for a
  test.
- **What it carries**: its module, and the template's test modules,
  `mrepo-base-info` and `pkgm-base-check`, as every package carries
  them, for its tests; its program never imports them.
- No mrepo side: an app is not linked into an mrepo.
