import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const AI_DIR = path.join(ROOT, 'CURRICULUM/CLASSES/AI');
const MASTER_MD = path.join(AI_DIR, 'AI-CURRICULUM-CLASSES-5-TO-9.md');
const SOURCE_ATTACHMENT = path.join(ROOT, 'public/assets/aistudio/gemini-code-1795200700748_c76e9917.md');

function parseTables(md, expectedCols) {
  const lines = md.split('\n');
  const tables = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (line.startsWith('|') && i + 1 < lines.length && /^\|\s*---/.test(lines[i + 1].trim())) {
      const parseRow = (rowLine) =>
        rowLine
          .trim()
          .slice(1, rowLine.trim().endsWith('|') ? -1 : undefined)
          .split('|')
          .map((c) => c.trim());
      const header = parseRow(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = parseRow(lines[i]);
        if (cells.length === expectedCols) rows.push(cells);
        i += 1;
      }
      tables.push({ header, rows });
    } else {
      i += 1;
    }
  }
  return tables;
}

test('Class 5 mirrors its foundation track and Classes 6–9 preserve original curriculum rows', () => {
  const masterMd = fs.readFileSync(MASTER_MD, 'utf8');
  const split = masterMd.split('## Classes 6–9 — Shared AI Curriculum');
  assert.equal(split.length, 2);
  const foundation = parseTables(split[0], 7);
  const shared = parseTables(split[1], 6);
  const source = parseTables(fs.readFileSync(SOURCE_ATTACHMENT, 'utf8'), 7);
  for (const tables of [foundation, shared, source]) {
    assert.equal(tables.length, 2);
    for (const table of tables) assert.equal(table.rows.length, 6);
  }
  const flatten = tables => tables.flatMap(t => t.rows);
  assert.deepEqual(flatten(shared), flatten(source).map(row => row.filter((_, i) => i !== 2)));
  for (let grade = 5; grade <= 9; grade++) {
    const mdPath = path.join(AI_DIR, `Class-${grade}/CLASS-${grade}-CURRICULUM.md`);
    const md = fs.readFileSync(mdPath, 'utf8');
    assert.equal(fs.existsSync(mdPath.replace(/\.md$/, '.html')), true);
    const tables = parseTables(md, grade === 5 ? 7 : 3);
    assert.equal(tables.length, 2);
    for (const table of tables) assert.equal(table.rows.length, 6);
    assert.deepEqual(flatten(tables), grade === 5 ? flatten(foundation) : flatten(shared).map(row => [row[0], row[1], row[grade - 4]]));
  }
});

test('Generated AI HTML renders real <br> breaks instead of escaped &lt;br&gt;', () => {
  const masterHtml = fs.readFileSync(MASTER_MD.replace(/\.md$/, '.html'), 'utf8');
  assert.doesNotMatch(masterHtml, /&lt;br&gt;/i, 'HTML must not contain escaped &lt;br&gt;');
  assert.match(masterHtml, /<br><strong>Project:<\/strong>/, 'HTML must render clean <br><strong>Project:</strong>');
});

test('No separate PROJECTS.md or forbidden HTML files exist under CURRICULUM/CLASSES/AI', () => {
  const forbidden = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/^projects\.(md|html)$/i.test(entry.name) || /^(readme|agents|claude|skill)\.html$/i.test(entry.name)) {
        forbidden.push(full);
      }
    }
  }
  walk(AI_DIR);
  assert.deepEqual(forbidden, [], `Found forbidden files under AI/: ${forbidden.join(', ')}`);
});

test('Class 5 course has 12 modules with lessons, projects and assessments', () => {
 const root = path.join(AI_DIR,'Class-5/COURSE-CONTENT');
 const dirs = ['TERM-1','TERM-2'].flatMap(term => fs.readdirSync(path.join(root,term)).map(m => path.join(root,term,m)));
 assert.equal(dirs.length,12);
 for (const dir of dirs) {
   for (const file of ['README.md','TEACHER-GUIDE.md','LESSON.html','STUDENT-NOTES.md','PROJECT/TUTORIAL.html','PRACTICE/EXERCISES.md','PRACTICE/ANSWERS.md','PRACTICE/QUIZ.html']) assert.ok(fs.existsSync(path.join(dir,file)),file);
   const ext = fs.existsSync(path.join(dir,'PROJECT/STARTER.ipynb')) ? 'ipynb' : 'html';
   for (const name of ['STARTER','SOLUTION']) {
      const p=path.join(dir,'PROJECT',name+'.'+ext);
      assert.ok(fs.existsSync(p),p);
      if(ext==='ipynb') assert.equal(JSON.parse(fs.readFileSync(p,'utf8')).nbformat,4);
   }
 }
 assert.ok(fs.existsSync(path.join(root,'INDEX.html')));
});
