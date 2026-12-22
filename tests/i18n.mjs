import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = {window: {}, console};
vm.runInNewContext(fs.readFileSync(path.join(root, 'portfolio.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), sandbox, {filename: 'i18n.js'});
const {ui, projects, roles, disciplines} = sandbox.window.PORTFOLIO_COPY;
let failed = 0;
const fail = (msg) => {failed += 1; console.error(msg);};

const enKeys = Object.keys(ui.en).sort();
const itKeys = Object.keys(ui.it).sort();
if (enKeys.join('\n') !== itKeys.join('\n')) {
  fail('UI key mismatch');
  enKeys.filter(k => !(k in ui.it)).forEach(k => fail('missing it: ' + k));
  itKeys.filter(k => !(k in ui.en)).forEach(k => fail('missing en: ' + k));
}
for (const key of enKeys) {
  if (typeof ui.en[key] !== 'string' || !ui.en[key].trim()) fail('empty en ' + key);
  if (typeof ui.it[key] !== 'string' || !ui.it[key].trim()) fail('empty it ' + key);
}

const html = ['index.html','project.html','archive.html'].map(file => fs.readFileSync(path.join(root, file), 'utf8')).join('\n');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const geometry = fs.readFileSync(path.join(root, 'geometry.js'), 'utf8');
const used = new Set();
for (const match of html.matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)) used.add(match[1]);
for (const match of (app + '\n' + geometry).matchAll(/\bt\(\s*'([^']+)'/g)) used.add(match[1]);
for (const key of used) if (!(key in ui.en)) fail('missing dictionary key ' + key);
for(const mode of ['harmonic','orbital','flow','wave','chaos'])for(const lang of ['en','it'])if(!ui[lang]['hero.explain.'+mode])fail('missing model explanation '+mode+' '+lang);

const fields = ['label', 'title', 'archive', 'summary', 'role'];
const onHome = new Set(sandbox.window.PORTFOLIO_COPY.featuredGroups.flatMap(group => group.projects));
for (const project of projects) {
  for (const lang of ['en','it']) {
    const copy = project[lang];
    const passages = [copy.archive, copy.summary];
    if (onHome.has(project.id) || project.category.includes('research')) passages.push(copy.spot);
    if (passages.some(s => !s?.trim()) || new Set(passages).size !== passages.length) {
      fail(project.id + ' ' + lang + ' missing or repeated introduction');
    }
  }
  const specific = project.en.brief ? ['brief'] : project.en.teams ? ['architecture'] : ['challenge', 'architecture'];
  for (const field of [...fields, ...specific]) {
    if (!project.en[field] || !project.it[field]) fail(project.id + ' ' + field);
  }
  if (project.en.teams || project.it.teams) {
    for (const lang of ['en','it']) {
      const teams = project[lang].teams;
      if (teams?.length !== 2 || teams.some(team => !team.title || !team.work?.length || team.work.some(line => !line))) {
        fail(project.id + ' missing team contributions in ' + lang);
      }
    }
  } else {
    if (project.en.contribution.length !== project.it.contribution.length) fail(project.id + ' contribution length');
    if (project.en.contribution.some(s => !s) || project.it.contribution.some(s => !s)) fail(project.id + ' empty contribution');
  }
  if (project.en.brief) {
    if (project.en.detail || project.it.detail) fail(project.id + ' duplicated narrative');
    continue;
  }
  for (const lang of ['en','it']) {
    const d = project[lang].detail;
    if (!d?.context || !d.steps?.length || !d.diagram ||
        d.steps.some(s => !s.title || !s.text) ||
        ['scope','value'].some(key => (key in d) !== (key in project.en.detail) || (key in d && !d[key]?.trim()))) {
      fail(project.id + ' ' + lang + ' narrative');
    }
  }
  if (!project.en.decisions || project.en.decisions.length !== project.it.decisions.length) fail(project.id + ' decisions length');
  if (project.en.decisions.some(s => !s) || project.it.decisions.some(s => !s)) fail(project.id + ' empty decision');
}
const published = JSON.stringify(sandbox.window.PORTFOLIO_COPY);
['CV entry', 'voce del CV', 'confirm before publishing', 'confermare prima della pubblicazione', 'supplied CV', 'project entry', 'scheda del progetto'].forEach((phrase) => {
  if (published.includes(phrase)) fail('internal phrase: ' + phrase);
});
for (const [index, role] of roles.entries()) {
  for (const field of ['title', 'org', 'description']) {
    if (!role.en[field] || !role.it[field]) fail('role ' + index + ' ' + field);
  }
  if ('date' in role.en || 'date' in role.it) fail('private role date ' + index);
}

const expected = ['parametric', 'signal', 'field', 'recursive', 'clock'];
if (!Array.isArray(disciplines) || disciplines.length !== 5) fail('expected 5 disciplines');
const projectIds = new Set(projects.map(project => project.id));
disciplines.forEach((discipline, index) => {
  if (discipline.visual !== expected[index]) fail(discipline.id + ' visual');
  for (const field of ['title', 'text', 'meta', 'related', 'figure']) {
    if (!discipline.en[field] || !discipline.it[field]) fail(discipline.id + ' ' + field);
  }
  if (!discipline.en.technologies?.length || !discipline.it.technologies?.length) fail(discipline.id + ' technologies');
  if (!discipline.links?.length) fail(discipline.id + ' links');
  discipline.links.forEach(link => {
    if (link.type === 'project' && !projectIds.has(link.id)) fail(discipline.id + ' missing project ' + link.id);
    if (link.type === 'url' && (!link.href.startsWith('https://') || !link.en || !link.it)) fail(discipline.id + ' url');
  });
});
const studies = fs.readFileSync(path.join(root, 'studies.js'), 'utf8');
expected.forEach(name => { if (!studies.includes('function ' + name)) fail('missing study ' + name); });
const htmlDiscipline = html.includes('id="discipline-board"') && !html.includes('expertise-grid');
if (!htmlDiscipline) fail('expertise markup');
if (html.includes('class="stats"') || html.includes('sin θ') || html.includes('class="plate"')) fail('legacy hero plate or kpi strip');
if (!html.includes('living-canvas') || !html.includes('geometry.js') || !html.includes('data-geometry-description')) fail('living geometry mount and explanation');
if (html.includes('class="hero-meta"') || 'hero.meta.place' in ui.en || 'hero.meta.place' in ui.it) fail('obsolete hero metadata');
if (!studies.includes('function hero') || !studies.includes('function chordField')) fail('missing hero study');
if (!geometry.includes('prefers-reduced-motion') || !geometry.includes('pointermove') || !geometry.includes('is-static')) fail('hero motion');
if (/geolocation|navigator\.sendBeacon|fetch\(/.test(geometry)) fail('geometry should stay local');
if (!app.includes('studies.project') || !app.includes('is-filtered') || app.includes('shapes')) fail('selected work rendering');
const archiveHtml = fs.readFileSync(path.join(root, 'archive.html'), 'utf8');
if (!html.includes('id="featured-work"') || !archiveHtml.includes('id="project-grid"') || !archiveHtml.includes('id="project-search"')) fail('featured and archive markup');
if (html.includes('case-dialog') || html.includes('<dialog')) fail('case study dialog should be gone');

// Both pages must keep a usable, anonymous navigation before JavaScript runs.
const homepage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const casePage = fs.readFileSync(path.join(root, 'project.html'), 'utf8');
const sections = ['work', 'lab', 'research', 'archive', 'expertise', 'experience', 'about'];
const sectionOrder = [...homepage.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(m => m[1]);
if (sectionOrder.filter(id => sections.includes(id)).join() !== sections.join()) {
  throw Error('Home section order');
}
for (const page of [homepage, casePage]) {
  const links = [...page.match(/<nav id="nav-links"[^]*?<\/nav>/)[0].matchAll(/href="(?:index.html)?#([^"]+)"/g)];
  if (links.map(link => link[1]).join() !== ['work','research','lab','expertise','contact'].join()) throw Error('Menu destinations');
  if (/YOUR NAME|github\.com|contact-empty/i.test(page)) throw Error('Public profile or placeholder');
}
if (!homepage.includes('id="contact" hidden') || !homepage.includes('https://doi.org/10.3390/en11040739')) {
  throw Error('Default visibility and publication');
}
for (const lang of ['en', 'it']) {
  for (const project of projects.filter(p => p.category.includes('research'))) {
    if (!ui[lang]['research.' + project.id] || !ui[lang]['research.' + project.id + '.note']) {
      throw Error('Missing research note for ' + project.id);
    }
  }
}

if (failed) process.exit(1);
console.log(`i18n ok: ${enKeys.length} strings, ${projects.length} projects, ${roles.length} roles, ${disciplines.length} disciplines`);
