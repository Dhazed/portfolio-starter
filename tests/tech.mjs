import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(root, 'portfolio.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), sandbox, {filename: 'i18n.js'});
vm.runInNewContext(fs.readFileSync(path.join(root, 'tech.js'), 'utf8'), sandbox, {filename: 'tech.js'});
const {projects, disciplines} = sandbox.window.PORTFOLIO_COPY;
const tech = sandbox.window.PORTFOLIO_TECH;
const names = new Set();
for (const project of projects) project.tags.forEach((name) => names.add(name));
for (const discipline of disciplines) {
  discipline.en.technologies.forEach((name) => names.add(name));
  discipline.it.technologies.forEach((name) => names.add(name));
}
let failed = 0;
for (const name of names) {
  const key = tech.alias[name] || name;
  const entry = tech.entries[key];
  if (!entry || !entry.en?.trim() || !entry.it?.trim()) {
    console.error('missing tip ' + name);
    failed += 1;
    continue;
  }
  if (entry.en.length > 140 || entry.it.length > 140) {
    console.error('tip too long ' + name + ' ' + entry.en.length + '/' + entry.it.length);
    failed += 1;
  }
}
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
if (!css.includes('.tech-token.is-hot') || !css.includes('var(--orange)') || !css.includes('.tech-tip')) {
  console.error('tech tip styles missing');
  failed += 1;
}
if (failed) process.exit(1);
console.log('tech: ' + names.size + ' tokens have a short explanation');

if (!tech.entries.Agile?.en || !tech.entries.Agile?.it) throw Error('Agile tooltip missing');
