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
const education = home.match(/<section [^>]+id="about"[^]*?<\/section>/)[0];
for (const key of ['edu.title','cert.index','pub.index']) {
  assert.ok(education.includes('data-i18n="about.'+key+'"'), key);
}
assert.ok(!/about\.(languages|diploma|coderful|more)/.test(education));
assert.ok(home.indexOf('id="principles-title"') < home.indexOf('id="about"'));
const lab = home.match(/<section class="laboratory"[^]*?<\/section>/)[0];
const entries = [...lab.matchAll(/<a class="lab-entry"[^]*?<\/a>/g)].map(m=>m[0]);
assert.equal(entries.length,4);
for (const name of ['energy','industry','myca','fpga']) {
  const card = entries.find(entry=>entry.includes('data-project-link="'+name+'"'));
  assert.ok(card?.includes('href="case-'+name+'.html"'), name+' case link');
  assert.ok(!card.includes('#project-demo'), name+' must open the case from the top');
  assert.match(card, /<svg class="lab-diagram"[^>]+aria-hidden="true"/);
  assert.match(card, /<h3 data-i18n="lab\.\w+\.question">[^<]+/);
  assert.match(card, /data-i18n="lab\.\w+\.action">[^<]+/);
}
console.log('v5 static cases, archive and geometry entry points ok');

assert.ok(!home.includes('class="hero-meta"'));
assert.ok(home.includes('data-i18n="hero.explain.intro"'));
assert.ok(!home.includes('class="featured-more"'));
const featured = sandbox.window.PORTFOLIO_DATA.featuredGroups;
assert.equal(featured.length,5);
for (const group of featured) {
  assert.equal(group.projects.length,3);
  assert.equal(new Set(group.projects).size,3);
  for (const id of group.projects) assert.ok(sandbox.window.PORTFOLIO_DATA.projects.some(p => p.id===id));
  for (const lang of ['en','it']) assert.equal(group[lang].length,3);
}
for (const id of ['featured-steps','featured-title','featured-status']) assert.ok(home.includes('id="'+id+'"'));
for (const id of ['featured-prev','featured-next','featured-pause','featured-counter']) assert.ok(!home.includes('id="'+id+'"'));
assert.match(read('app.js'), /featured-step-label/);
assert.match(read('app.js'), /featured-progress/);
assert.match(read('app.js'), /setInterval\(paintFeaturedProgress, 100\)/);
assert.match(read('studio.css'), /rotateX/);
assert.match(read('studio.css'), /rotateY/);
assert.match(read('studio.css'), /\.featured-progress\s*\{/);
assert.match(read('app.js'), /FEATURED_INTERVAL = 15000/);
for (const file of ['portfolio.js','i18n.js','index.html']) assert.doesNotMatch(read(file), /\b(?:Catania|Palermo|Milan|Milano|Enna)\b/i);
assert.ok(!read('app.js').includes('role-engagements'));
for (const role of sandbox.window.PORTFOLIO_DATA.roles) for (const lang of ['en','it']) assert.ok(!('date' in role[lang]));
for (const p of sandbox.window.PORTFOLIO_DATA.projects) for (const lang of ['en','it']) assert.doesNotMatch(p[lang].role, /\b(?:19|20)\d{2}\b/);

assert.ok(sandbox.window.PORTFOLIO_DATA.projects.find(p => p.id === 'travel').en.role.includes('Team Lead'));

// Teaching is first; InfoCert remains a case study, not a timeline entry.
const roleSelection = read('app.js').match(/const visible = \[[\s\S]*?const earlier = [^;]+;/)[0];
const experience = new Function('roles', roleSelection + 'return {visible, earlier};')(sandbox.window.PORTFOLIO_DATA.roles);
assert.ok(experience.visible[0].teaching);
assert.ok(![...experience.visible, ...experience.earlier].some(role => role.project === 'identity'));
assert.ok(sandbox.window.PORTFOLIO_DATA.projects.some(project => project.id === 'identity'));

assert.ok(read('app.js').includes("projectHref(a.getAttribute('data-project-link'))"));

// Freelance work, detailed media cases and the CircuitGPT naming convention.
const projectData = sandbox.window.PORTFOLIO_DATA.projects;
for (const id of ['rtm','psicologia']) {
  const p = projectData.find(p=>p.id===id);
  assert.ok(p.category.includes('freelance') && !p.category.includes('enterprise'));
  for (const lang of ['en','it']) {
    assert.ok(!p[lang].role.includes('Team Lead'));
    assert.ok(p[lang].detail.steps.length>=3);
  }
}
const identity = projectData.find(p=>p.id==='identity');
assert.ok(identity.category.includes('enterprise') && identity.category.includes('freelance'));
for (const p of projectData.filter(p=>p.tags.includes('Scrum'))) assert.ok(p.tags.includes('Agile'));
const ai = projectData.find(p=>p.id==='ai');
for (const lang of ['en','it']) {
  assert.ok(ai[lang].title.startsWith('CircuitGPT'));
  assert.equal((JSON.stringify(ai[lang]).match(/MastroGPT/g)||[]).length,1);
}

const metal = sandbox.window.PORTFOLIO_DATA.projects.find(p=>p.id==='metallens');
for (const lang of ['en','it']) assert.match(metal[lang].summary,/USB/);
assert.ok(!/data-i18n="hero\.figure">FIG\./.test(home));
assert.ok(!/"hero\.figure(?:\.\w+)?": "FIG\./.test(read('i18n.js')));
assert.ok(!read('studies.js').includes('USB · Future goal'));

const camiCase = sandbox.window.PORTFOLIO_DATA.projects.find(p=>p.id==='cami');
for (const lang of ['en','it']) {
  assert.ok(camiCase[lang].detail.steps.length === 4);
  assert.match(camiCase[lang].architecture,/WordPress/);
  assert.match(camiCase[lang].contribution.join(' '),/OBS/);
}
assert.ok(camiCase.tags.includes('OBS Studio'));
