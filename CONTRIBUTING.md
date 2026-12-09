# Contributing to Explorer

Thanks for your interest in improving **Explorer**, a file-browser (and much
more) plugin for [Cockpit](https://cockpit-project.org/). Contributions of all
kinds are welcome — bug reports, fixes, features, docs, and tests.

Please also read our [Code of Conduct](CODE_OF_CONDUCT.md).

## Project at a glance

- **No build step.** Explorer is plain browser JavaScript loaded straight into a
  Cockpit iframe. The files you edit are the files that ship — there is nothing
  to compile or bundle.
- **Stack:** [Alpine.js](https://alpinejs.dev/) for reactivity and Bootstrap for
  styling. Privileged operations go through Cockpit's channels
  (`cockpit.spawn`, `cockpit.file`).
- **Layout:**
  - `index.html` — the app shell (tab bar, tabs, context menus).
  - `js/core/*.js`, `js/features/*.js` — Alpine mixins (`window.Explorer<Name>`)
    spread into the component; non-reactive instances live on `window.ExRT`
    (`js/runtime.js`).
  - `css/explorer.css` — styles. `report/` — the Python report generator.
  - `tests/` — unit tests (`*-unit.mjs`) and browser end-to-end tests
    (`*-e2e.mjs`).
  - `VERSION`, `Makefile` — version source and install/test/release targets.

## Getting set up

You need a machine (or VM) with Cockpit installed, plus Node.js for the tests.

```sh
# Run the unit tests (pure Node, no browser) — enforces coverage floors:
make test

# Install into the live Cockpit and reload it to try your change:
sudo make install
sudo systemctl try-restart cockpit
# then open Cockpit → Tools → Explorer in your browser
```

The browser end-to-end tests (`tests/*-e2e.mjs`) drive a real Cockpit session
with Playwright and need `COCKPIT_USER` / `COCKPIT_PASS`; see the header of each
e2e file for how to run it.

## Making a change

1. **Fork** the repo and create a branch off `main`
   (e.g. `fix/preview-crash`, `feat/column-widths`).
2. **Keep it focused.** One logical change per pull request.
3. **Match the surrounding code.** Follow the existing style, naming, and comment
   density of the file you're editing. Keep heavy libraries out of Alpine's
   reactive state (store them on `ExRT`).
4. **Add or update tests.** Pure logic belongs in a `tests/*-unit.mjs` file;
   `make test` must pass, including the coverage floors. UI/flow behavior can be
   covered by a `tests/*-e2e.mjs` test.
5. **Update docs** (`README.md`, and `CHANGELOG.md` if user-facing) when your
   change affects behavior.
6. **Do not bump `VERSION` or write release notes** — the maintainer cuts
   releases.

## Opening a pull request

- Target the `main` branch.
- Fill in the pull-request template: what changed, why, and how you verified it.
- Confirm `make test` passes locally and mention any live testing you did.
- CI and a maintainer review will follow; please be responsive to feedback.

## Reporting bugs and requesting features

Use the issue templates (Bug report / Feature request). For a bug, the most
helpful reports include your Cockpit and OS version, Explorer version (shown in
the toolbar), clear steps to reproduce, and any browser-console errors.

## Security

Please do **not** open a public issue for security problems — see
[SECURITY.md](SECURITY.md) for how to report them privately.

Thank you for contributing! 🙏
