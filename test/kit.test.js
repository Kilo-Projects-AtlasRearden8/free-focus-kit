import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const ROOT = process.cwd();
const read = (p) => readFileSync(`${ROOT}/${p}`, 'utf8');

const REQUIRED_FILES = [
  'idea.md',
  'README.md',
  'LICENSE',
  'package.json',
  'worksheets/brain-dump.md',
  'worksheets/task-slicer.md',
  'worksheets/body-doubling.md',
  'worksheets/shutdown-routine.md',
  'print/brain-dump.html',
  'print/task-slicer.html',
  'print/body-doubling.html',
  'print/shutdown-routine.html',
];

test('all required files exist', () => {
  for (const file of REQUIRED_FILES) {
    assert.ok(existsSync(`${ROOT}/${file}`), `${file} exists`);
  }
});

test('LICENSE has exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'exact copyright line present');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README credits Asdale Dynamics, LLC');
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^#+ Usage/m.test(readme), 'README has Usage section');
  assert.ok(/```/.test(readme), 'README contains copy-paste code blocks');
});

test('idea.md verdict is BUILD', () => {
  const idea = read('idea.md');
  assert.ok(/VERDICT: BUILD/.test(idea), 'idea.md has VERDICT: BUILD');
});

test('HTML files are well-formed and printable', () => {
  for (const file of ['print/brain-dump.html', 'print/task-slicer.html', 'print/body-doubling.html', 'print/shutdown-routine.html']) {
    const html = read(file);
    assert.ok(/<!DOCTYPE html>/.test(html), `${file} has doctype`);
    assert.ok(/<html[^>]*>/.test(html), `${file} has html tag`);
    assert.ok(/<\/html>/.test(html), `${file} closes html tag`);
    assert.ok(/@media print/.test(html), `${file} has print styles`);
    assert.ok(/window\.print\(\)/.test(html), `${file} is printable`);
  }
});

test('Markdown worksheets are fillable and substantive', () => {
  for (const file of REQUIRED_FILES.filter((f) => f.endsWith('.md') && f.startsWith('worksheets/'))) {
    const md = read(file);
    assert.ok(md.length > 1000, `${file} is substantive`);
    assert.ok(/\[ \]/.test(md) || /fill-line/.test(md) || /_{5,}/.test(md), `${file} has fillable fields`);
    assert.ok(/Asdale Dynamics, LLC/.test(md), `${file} credits Asdale Dynamics, LLC`);
  }
});

test('no stubs, TODOs, or placeholder content', () => {
  const files = [...REQUIRED_FILES, 'package.json'];
  const patterns = [/\bTODO:/i, /\bFIXME:/i, /placeholder/i, /lorem ipsum/i, /xxxxx/i, /\.{3,}/];
  for (const file of files) {
    const content = read(file);
    for (const pat of patterns) {
      assert.ok(!pat.test(content), `${file} has no placeholder match: ${pat}`);
    }
  }
});
