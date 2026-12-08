import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const fail = (msg) => {failed += 1; console.error(msg);};

function el(name) {
  return {
    name,
    attrs: {},
    children: [],
    textContent: '',
    setAttribute(key, value) { this.attrs[key] = String(value); },
    append(...nodes) { this.children.push(...nodes); }
  };
}

const sandbox = {window: {}, document: {createElementNS: (ns, name) => el(name)}, console};
vm.runInNewContext(fs.readFileSync(path.join(root, 'studies.js'), 'utf8'), sandbox, {filename: 'studies.js'});
const studies = sandbox.window.PORTFOLIO_STUDIES;

function walk(node, list = []) {
  list.push(node);
  node.children.forEach(child => walk(child, list));
  return list;
}
function cls(node) { return node.attrs.class || ''; }

const plate = studies.hero();
const nodes = walk(plate);
const [vbW, vbH] = plate.attrs.viewBox.split(' ').slice(2).map(Number);
if (vbW < 640 || vbH < 640) fail('hero plate is not large enough');
if (!cls(plate).includes('hero-study')) fail('hero class');
['layer-still', 'layer-chords', 'layer-curves', 'layer-accent'].forEach(name => {
  if (!nodes.some(node => cls(node).split(' ').includes(name))) fail('missing ' + name);
});
const chords = nodes.find(node => cls(node).includes('layer-chords'));
const chordPath = chords.children.find(node => node.name === 'path');
const moves = (chordPath.attrs.d.match(/M/g) || []).length;
if (moves !== 32) fail('chord field density: ' + moves);
const curveGroup = nodes.find(node => cls(node).split(' ').includes('layer-curves'));
const curvePaths = curveGroup.children.filter(node => node.name === 'path');
if (curvePaths.length !== 1) fail('expected one construction curve, got ' + curvePaths.length);
if (nodes.some(node => cls(node).includes('is-nested'))) fail('nested curve should be omitted');
const visuals = ['identity', 'industry', 'mobile', 'health', 'video', 'ai', 'infrastructure', 'energy', 'travel'];
visuals.forEach((id) => {
  const drawn = studies.project(id);
  const parts = walk(drawn);
  if (!cls(drawn).includes('study-' + id)) fail(id + ' plate class');
  const accents = parts.filter(node => node.name === 'path' && cls(node).split(' ').includes('signal'));
  if (accents.length !== 1) fail(id + ' accent paths: ' + accents.length);
  if (!parts.some(node => node.name === 'path' && cls(node).split(' ').includes('ink'))) fail(id + ' missing structure');
});
const signals = nodes.filter(node => cls(node).split(' ').includes('signal') && node.name === 'path');
if (signals.length !== 1) fail('expected one accent curve, got ' + signals.length);
if (!nodes.some(node => node.name === 'rect' && cls(node).includes('datum'))) fail('missing datum');
if (nodes.filter(node => node.name === 'circle').length < 2) fail('missing construction circles');

const study = studies.parametric();
const ink = walk(study).find(node => node.name === 'path' && cls(node).includes('ink'));
const alpha = 2 * Math.acos(0.32);
const x2 = 260 + 156 * Math.cos(alpha);
const y2 = 200 + 156 * Math.sin(alpha);
const n = (value) => Number(value).toFixed(2);
const expected = `M${n(416)} ${n(200)}L${n(x2)} ${n(y2)}`;
if (!ink.attrs.d.startsWith(expected)) fail('parametric chord field changed: ' + ink.attrs.d.slice(0, 80));

if (failed) process.exit(1);
console.log(`hero ok: ${vbW}×${vbH}, ${moves} chords`);

const domainCases=[['infrastructure','myca'],['industry','industry'],['mobile','retail'],['energy','energy'],['travel','travel'],['health','health'],['hardware','metallens'],['hardware','fpga'],['video','autocat'],['video','rtm'],['ai','ai'],['network','concurrent'],['network','banking'],['health','meedox'],['mobile','psicologia'],['network','cami'],['network','leonardo'],['identity','identity']];
for(const [visual,id] of domainCases){const plate=studies.project(visual,id);const nodes=walk(plate);if(!nodes.some(node=>cls(node).includes('domain-glyph')))throw Error(id+' missing domain illustration');const symbol=studies.projectIcon(id);if(!cls(symbol).includes('theme-icon'))throw Error(id+' missing project icon');}
console.log('all 18 case illustrations and project glyphs verified');
