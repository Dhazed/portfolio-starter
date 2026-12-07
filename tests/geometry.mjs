import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = {window: {}, console, Math, Date, String, Number};
vm.runInNewContext(fs.readFileSync(path.join(root, 'geometry.js'), 'utf8'), sandbox, {filename: 'geometry.js'});
const api = sandbox.window.LIVING_GEOMETRY;
let failed = 0;
const fail = (msg) => {failed += 1; console.error(msg);};

if (!api || api.version !== '4.1') fail('engine missing');
if (!api.models.harmonic || api.models.flow) fail('model registry');
['flow', 'orbital', 'phyllotaxis', 'convergence', 'transition'].forEach((name) => {
  if (!api.reserved.includes(name) || api.models[name]) fail('reserved ' + name);
});

const source = fs.readFileSync(path.join(root, 'geometry.js'), 'utf8');
if (/geolocation|localStorage|fetch\(|sendBeacon|WebGL|three/i.test(source)) fail('engine is not local');
['requestAnimationFrame', 'IntersectionObserver', 'ResizeObserver', 'prefers-reduced-motion', 'pointermove'].forEach((token) => {
  if (!source.includes(token)) fail('missing ' + token);
});

if (api.utcKey(api.shiftUtcDays(new Date(Date.UTC(2026, 0, 1, 18, 30, 0)), -1)) !== '2025-12-31') fail('utc day shift');
const midnight = new Date(Date.UTC(2026, 11, 7, 0, 0, 0));
const ten = new Date(Date.UTC(2026, 11, 7, 0, 10, 0));
const twenty = new Date(Date.UTC(2026, 11, 7, 0, 20, 0));
const noon = new Date(Date.UTC(2026, 11, 7, 12, 0, 0));
if (api.dayBlend(midnight) !== 0) fail('midnight blend');
if (Math.abs(api.dayBlend(ten) - 0.5) > 1e-9) fail('mid blend ' + api.dayBlend(ten));
if (api.dayBlend(twenty) !== 1 || api.dayBlend(noon) !== 1) fail('settled blend');

const today = api.specForKey('2026-12-07');
const again = api.specForKey('2026-12-07');
if (JSON.stringify(today) !== JSON.stringify(again)) fail('daily spec is not stable');
const seen = new Set();
for (let day = 1; day <= 16; day += 1) {
  const key = '2026-11-' + String(day).padStart(2, '0');
  const spec = api.specForKey(key);
  seen.add(JSON.stringify(spec));
  if (spec.curveCount < 30 || spec.curveCount > 60) fail(key + ' curve count ' + spec.curveCount);
  if (![3, 4, 5].includes(spec.k)) fail(key + ' symmetry');
  for (const layer of [0, 0.35, 0.7, 1]) {
    for (let step = 0; step < 24; step += 1) {
      const theta = (step / 24) * Math.PI * 2;
      for (const motion of [0, 1000, 86400]) {
        const r = api.models.harmonic.radius(spec, layer, theta, motion, 0);
        if (!Number.isFinite(r)) fail(key + ' non finite radius');
        if (r < 0.05 || r > 1.02) fail(key + ' radius ' + r.toFixed(3));
      }
    }
  }
}
if (seen.size < 12) fail('daily seeds collapsed to ' + seen.size);

const yesterday = api.specForKey('2026-12-06');
const theta = 1.2;
const fromYesterday = api.mixRadius(today, yesterday, 0, 0.4, theta, 500, 0);
const fromToday = api.mixRadius(today, yesterday, 1, 0.4, theta, 500, 0);
if (Math.abs(fromYesterday - api.models.harmonic.radius(yesterday, 0.4, theta, 500, 0)) > 1e-12) fail('blend start');
if (Math.abs(fromToday - api.models.harmonic.radius(today, 0.4, theta, 500, 0)) > 1e-12) fail('blend end');
const near = api.mixRadius(today, yesterday, 0.02, 0.4, theta, 500, 0);
if (Math.abs(near - fromYesterday) > 0.05) fail('midnight step is abrupt');

const full = api.stepToward(0.8, 0.1, 0.5, 2.4);
let split = 0.8;
split = api.stepToward(split, 0.1, 0.25, 2.4);
split = api.stepToward(split, 0.1, 0.25, 2.4);
if (Math.abs(full - split) > 1e-12) fail('damping is frame dependent');

const buffer = api.createImpulseBuffer(3);
buffer.spawn(1, 0, 1);
buffer.spawn(2, 0, 1);
buffer.spawn(3, 0, 1);
if (buffer.items.filter((item) => item.on).length !== 3) fail('impulse count');
buffer.items[0].age = 0.4;
buffer.items[1].age = 1.6;
buffer.items[2].age = 0.8;
buffer.spawn(9, 4, 1);
const xs = buffer.items.map((item) => item.x).sort((a, b) => a - b);
if (xs.join(',') !== '1,3,9') fail('oldest impulse was kept ' + xs.join(','));
const aged = api.createImpulseBuffer(1);
aged.spawn(0, 0, 1);
aged.step(0.25);
aged.step(0.25);
const once = api.createImpulseBuffer(1);
once.spawn(0, 0, 1);
once.step(0.5);
if (Math.abs(aged.items[0].age - once.items[0].age) > 1e-12) fail('impulse age depends on frame size');
if (api.resolveCurves(today, 36) < 30 || api.resolveCurves(today, 36) > 36) fail('adaptive curve clamp');

if (failed) process.exit(1);
console.log('geometry ok: ' + seen.size + ' daily fields, blend and damping stable');
