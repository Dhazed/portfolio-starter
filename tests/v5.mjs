import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const sandbox = {window:{}};
vm.runInNewContext(read('portfolio.js'), sandbox);
for (const p of sandbox.window.PORTFOLIO_DATA.projects) {
  const html=read('case-'+p.id+'.html');
  assert.ok(html.includes('data-project="'+p.id+'"'),p.id);
  assert.match(html, /<meta property="og:title"/);
  assert.match(html, /<meta property="og:description"/);
  assert.match(html, /<article class="shell static-case">/);
  assert.match(html, /<h1>[^<]+<\/h1>/);
}
const home=read('index.html');
assert.ok(home.includes('href="archive.html"'));
assert.ok(!home.includes('id="project-grid"'));
assert.ok(read('archive.html').includes('id="project-grid"'));
for (const model of ['harmonic','orbital','flow','wave','chaos']) assert.ok(home.includes('data-geometry-choice="'+model+'"'), model);
assert.ok(!home.includes('data-geometry-pause'));
for (const field of ['system','seed','phase','energy','state','input']) assert.ok(home.includes('data-geo="'+field+'"'), field);
assert.ok(!home.includes('geometry-lab.html'));
console.log('v5 static cases, archive and geometry entry points ok');
