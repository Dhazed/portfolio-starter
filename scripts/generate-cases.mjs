// Generate crawlable, no-JavaScript case pages from the bilingual source.
// Run: node scripts/generate-cases.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(root,'portfolio.js'),'utf8'),sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root,'profile.js'),'utf8'),sandbox);
const template = fs.readFileSync(path.join(root,'project.html'),'utf8');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for (const project of sandbox.window.PORTFOLIO_DATA.projects) {
  const {id,en} = project;
  if (!/^[a-z0-9-]+$/.test(id)) throw Error('Invalid project id');
  const title = esc(en.title + ' | ' + sandbox.window.PORTFOLIO_PROFILE.name);
  const url = 'https://dariobilleci.dev/case-'+id+'.html';
  const description = esc(en.summary);
  const items = (en.contribution || en.teams?.flatMap(team => team.work) || []).map(s => '<li>'+esc(s)+'</li>').join('');
  const context = en.detail?.context || en.brief || en.challenge || '';
  const fallback = '<article class="shell static-case"><p class="eyebrow">'+esc(en.label)+'</p><h1>'+esc(en.title)+'</h1><p class="case-lead">'+description+'</p><p>'+esc(en.role)+'</p><h2>Context</h2><p>'+esc(context)+'</p><h2>Contribution</h2><ul>'+items+'</ul>'+(en.architecture?'<h2>Architecture</h2><p>'+esc(en.architecture)+'</p>':'')+'<p><a class="text-link" href="archive.html">All projects</a></p></article>';
  const html = template.replace(/<title>.*?<\/title>/, '<title>'+title+'</title>')
    .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="'+description+'">\n  <meta property="og:type" content="article">\n  <meta property="og:title" content="'+title+'">\n  <meta property="og:description" content="'+description+'">\n  <link rel="canonical" href="'+url+'">\n  <meta property="og:url" content="'+url+'">')
    .replace('data-page="project"', 'data-page="project" data-project="'+id+'"')
    .replace(/<noscript>[\s\S]*?<\/noscript>/, fallback);
  fs.writeFileSync(path.join(root,'case-'+id+'.html'),html);
}
