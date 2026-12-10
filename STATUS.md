# STATUS

## What was built

Free Focus Kit — a free, fillable, printable worksheet kit for low-energy and
ADHD adults who lose tasks to overwhelm. No account, no app, no cost. Created
and published by Asdale Dynamics, LLC.

Files:

- `idea.md` — idea validation with VERDICT: BUILD
- `README.md` — overview, Usage section with copy-paste commands, Asdale Dynamics credit
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — `npm test` entry point (Node.js built-in test runner, no dependencies)
- `test/kit.test.js` — offline automated test suite (8 tests, all pass)
- `worksheets/brain-dump.md` — fillable brain-dump worksheet (Markdown)
- `worksheets/task-slicer.md` — fillable task-slicing worksheet (Markdown)
- `worksheets/body-doubling.md` — fillable body-doubling checklist (Markdown)
- `worksheets/shutdown-routine.md` — fillable shutdown routine worksheet (Markdown)
- `print/brain-dump.html` — printable HTML brain-dump sheet
- `print/task-slicer.html` — printable HTML task-slicer sheet
- `print/body-doubling.html` — printable HTML body-doubling sheet
- `print/shutdown-routine.html` — printable HTML shutdown routine sheet

## How to run it

```bash
cd /path/to/free-focus-kit

# Fill in a worksheet digitally
code worksheets/brain-dump.md
# or
nano worksheets/task-slicer.md

# Print a sheet to write on by hand (open in browser, Ctrl+P / Cmd+P)
google-chrome print/brain-dump.html
open print/task-slicer.html
start print/body-doubling.html

# Run the offline test suite
npm test
```

Each HTML sheet also has a "Print this sheet" button on screen and clean
print-only CSS for A4 output.

## Verification results

- `npm test` (Node.js v20.19.2 built-in `node --test`, fully offline, no dependencies): 8 tests, 8 pass, 0 fail
  - All 14 required files exist
  - LICENSE contains exact line `Copyright (c) 2026 Asdale Dynamics, LLC`
  - README credits Asdale Dynamics, LLC and has a Usage section with copy-paste commands
  - All 4 HTML files have doctype, html tags, `@media print` styles, and `window.print()`
  - All 4 Markdown worksheets are substantive (>1000 chars), fillable, and credit Asdale Dynamics, LLC
  - No stubs, TODOs, FIXMEs, placeholders, or lorem ipsum anywhere

## Known gaps

- No automated HTML visual rendering test (files verified structurally only; open each HTML in a browser to confirm on-screen appearance)
- Worksheets are English only
- No build step needed — kit is static Markdown + HTML; nothing to compile
