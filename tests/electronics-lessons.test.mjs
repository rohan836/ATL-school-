import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'CURRICULUM/CLASSES/ELECTRONICS-ROBOTICS');
const masterPath = path.join(dir, 'FRAMEWORK-AND-GUIDES/ELECTRONICS-ROBOTICS-CURRICULUM-CLASSES-5-TO-9.md');
const head = '| Lecture | Module | Concept | What to teach | Components & boards | Practical project |';
const read = p => fs.readFileSync(p,'utf8');
function tables(md) {
  const lines = md.split(/\r?\n/);
  const result = [];
  for (let i=0;i<lines.length;i++) {
    if(lines[i].trim()!==head) continue;
    assert.match(lines[++i], /^\|(?:\s*---\s*\|){6}$/);
    const rows=[];
    while(i+1<lines.length && lines[i+1].trim().startsWith('|')) {
      const row=lines[++i].trim().slice(1,-1).split('|').map(s=>s.trim());
      assert.equal(row.length,6); assert.ok(row.every(Boolean)); rows.push(row);
    }
    result.push(rows);
  }
  return result;
}
const decode=s=>s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
function htmlTables(html) {
 return [...html.matchAll(/<table><thead><tr>([\s\S]*?)<\/tr><\/thead><tbody>([\s\S]*?)<\/tbody><\/table>/g)]
 .filter(m=>m[1].startsWith('<th>Lecture</th><th>Module</th>'))
 .map(m=>[...m[2].matchAll(/<tr>(.*?)<\/tr>/g)].map(r=>[...r[1].matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(c=>decode(c[1]))));
}
test('Five grades cover lectures 1–28 once, seven foundations, two terms and four reserves',()=>{
 for(let grade=5;grade<=9;grade++){
  const p=path.join(dir,`Class-${grade}/CLASS-${grade}-CURRICULUM.md`), md=read(p), ts=tables(md);
  assert.equal(ts.length,2); assert.match(md,/4 flexible reserve lectures/);
  for(let term=0;term<2;term++){
   let lectures=[], foundation=[];
   for(const row of ts[term]){
    const m=/^(\d+)(?:–(\d+))?$/.exec(row[0]); assert.ok(m);
    const a=+m[1],b=+(m[2]||m[1]);assert.ok(a<=b);
    assert.ok(!(a<=7&&b>7));
    for(let j=a;j<=b;j++)lectures.push(j);
    if(b<=7)foundation.push(row[1]);
   }
   assert.deepEqual(lectures,Array.from({length:14},(_,i)=>i+1+term*14));
   if(term===0)assert.equal(new Set(foundation).size,3);
  }
  assert.deepEqual(htmlTables(read(p.replace(/\.md$/,'.html'))),ts);
 }
});
test('Master curriculum tables exactly match each grade and HTML',()=>{
 const expected=[];
 for(let g=5;g<=9;g++)expected.push(...tables(read(path.join(dir,`Class-${g}/CLASS-${g}-CURRICULUM.md`))));
 assert.deepEqual(tables(read(masterPath)),expected);
 assert.deepEqual(htmlTables(read(masterPath.replace(/\.md$/,'.html'))),expected);
});
test('No duplicate project or teacher notes files in electronics curriculum',()=>{
 function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else assert.doesNotMatch(e.name,/^(projects|teacher-notes)\.(md|html)$/i);}}
 walk(dir);
});
