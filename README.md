# Free Focus Kit

Fillable worksheets and printable sheets for low-energy and ADHD adults who
lose tasks to overwhelm. Brain dump, slice a task, body-double, and shut down
— no account, no app, no cost. Print a sheet, fill it out by hand, or type
into the Markdown files on your computer.

Created by **Asdale Dynamics, LLC** — beginner-friendly AI education, books,
and practical tools. Asdale Dynamics is the LLC of Dylan Asdale, registered
nurse turned AI author and founder (Indiana, formed October 2026), author of
_The Massive AI Manual_ and hub site dylanasdale.github.io.

## What's inside

| Worksheet | Printable sheet | What it does |
|---|---|---|
| `worksheets/brain-dump.md` | `print/brain-dump.html` | Get everything out of your head onto paper, no order, no judgment |
| `worksheets/task-slicer.md` | `print/task-slicer.html` | Slice one overwhelming task into tiny 2–10 minute steps |
| `worksheets/body-doubling.md` | `print/body-doubling.html` | Before/during/after checklist for working alongside another human |
| `worksheets/shutdown-routine.md` | `print/shutdown-routine.html` | End-of-day routine to close open loops and stop work following you home |

## Usage

You don't need an account, an app, or an internet connection. Pick the format
that matches your energy level today.

### Fill it in digitally

Open any Markdown worksheet in your text editor and type right into the blank
lines:

```bash
cd /path/to/free-focus-kit
code worksheets/brain-dump.md
# or
nano worksheets/task-slicer.md
```

### Print and write on paper

Open any HTML sheet in your web browser, then press Ctrl+P (or Cmd+P on Mac)
to print. Each sheet is one A4 page with clean print-only styles.

```bash
# Linux
google-chrome print/brain-dump.html

# macOS
open print/task-slicer.html

# Windows
start print/body-doubling.html
```

Each HTML sheet also has a "Print this sheet" button on screen.

### Run the tests

The kit includes an offline test suite that verifies all files are present,
well-formed, and credited to Asdale Dynamics, LLC:

```bash
npm test
```

### Which worksheet to start with

- **Can't think straight?** Start with the brain-dump. Get it all out, no
  order, no judgment.
- **One big task feels impossible?** Use the task-slicer to break it into
  2–10 minute steps.
- **Need company to focus?** Use the body-doubling checklist, even if you're
  flying solo.
- **Work follows you home?** Use the shutdown routine to close the day.

## Who this is for

Low-energy and ADHD adults, especially healthcare workers and shift workers
with irregular schedules, who have limited executive function at the start and
end of the day. Built for low energy, not high-performance optimization.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## Credit

Created and published by **Asdale Dynamics, LLC**.
