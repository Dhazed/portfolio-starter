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

if (!api || api.version !== '4.2.1') fail('engine missing');
['harmonic', 'orbital', 'flow', 'wave', 'chaos'].forEach((name) => {
  if (!api.models[name] || typeof api.models[name].draw !== 'function') fail('missing family ' + name);
});
['phyllotaxis', 'convergence', 'transition'].forEach((name) => {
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
  if (spec.curveCount < 20 || spec.curveCount > 28) fail(key + ' curve count ' + spec.curveCount);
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

let quietDays = 0;
let franticDays = 0;
for (let day = 1; day <= 16; day += 1) {
  const key = '2026-11-' + String(day).padStart(2, '0');
  const spec = api.specForKey(key);
  if (spec.rateA < 0.36 || spec.depth < 0.55 || spec.breath < 0.044 || spec.rotDepth < 0.06) fail(key + ' motion floor');
  if (spec.rateA > 0.46 || spec.depth > 0.75) fail(key + ' motion ceiling');
  let maxTravel = 0;
  for (const start of [0, 4, 8, 12]) {
    for (const layer of [0.2, 0.55, 0.85]) {
      for (let step = 0; step < 8; step += 1) {
        const theta = (step / 8) * Math.PI * 2;
        const a = api.ambientPoint(spec, 700, layer, theta, start);
        const b = api.ambientPoint(spec, 700, layer, theta, start + 8);
        const travel = Math.hypot(a.x - b.x, a.y - b.y);
        if (travel > maxTravel) maxTravel = travel;
      }
    }
  }
  if (maxTravel < 30) quietDays += 1;
  if (maxTravel > 110) franticDays += 1;
}
if (quietDays) fail('ambient travel under 30px in 8s on ' + quietDays + ' days');
if (franticDays) fail('ambient travel over 110px in 8s on ' + franticDays + ' days');
const unit = 700 * 0.54;
const pointerReach = 0.7 * unit * api.FORCE.push;
if (pointerReach < 28 || pointerReach > 70) fail('pointer deformation out of range ' + pointerReach.toFixed(1));
if (unit * api.FORCE.wave < 40 || unit * api.FORCE.wave > 80) fail('click wave out of range');
['orbital', 'flow', 'wave', 'chaos'].forEach((name) => {
  const first = api.specForModel(name, '2026-12-07');
  const second = api.specForModel(name, '2026-12-07');
  if (JSON.stringify(first) !== JSON.stringify(second)) fail(name + ' spec is not stable');
});
if (JSON.stringify(api.specForModel('harmonic', '2026-12-07')) !== JSON.stringify(today)) fail('harmonic spec diverged');
const orbitalSpec = api.specForModel('orbital', '2026-11-03');
const flowSpec = api.specForModel('flow', '2026-11-03');
const waveSpec = api.specForModel('wave', '2026-11-03');
if (orbitalSpec.tilt == null || orbitalSpec.curveCount < 4 || orbitalSpec.curveCount > 6) fail('orbital identity');
if (flowSpec.freq == null || flowSpec.curveCount < 4) fail('flow identity');
if (waveSpec.gap == null || waveSpec.curveCount !== 7) fail('wave identity');
if (orbitalSpec.k != null || flowSpec.tilt != null || waveSpec.freq != null) fail('families collapsed');
const chaosSpec = api.specForModel('chaos', '2026-11-03');
if (chaosSpec.sigma !== 10 || chaosSpec.rho !== 28 || Math.abs(chaosSpec.beta - 8 / 3) > 1e-12 || !Number.isFinite(chaosSpec.x0)) fail('chaos identity');
if (chaosSpec.k != null || chaosSpec.tilt != null || chaosSpec.gap != null) fail('chaos collapsed');
const policyCases = [
  [false, null, true, 'running'],
  [true, null, false, 'reduced'],
  [true, 'run', true, 'running'],
  [false, 'pause', false, 'paused'],
  [true, 'pause', false, 'paused'],
  [false, 'run', true, 'running']
];
policyCases.forEach((entry) => {
  const result = api.resolveMotion(entry[0], entry[1]);
  if (!result || result.engaged !== entry[2] || result.mode !== entry[3]) fail('motion policy ' + entry[0] + ' ' + entry[1]);
});
if (source.includes('pauseBtn.disabled') || source.includes('localStorage') || source.includes('sessionStorage')) fail('activation is disabled or stored');
if (!source.includes('userChoice') || !source.includes('resolveMotion') || !source.includes('systemReduced')) fail('motion policy is not wired');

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
if (api.resolveCurves(today, 36) < 18 || api.resolveCurves(today, 36) > 28) fail('adaptive curve clamp');


/* Check the actual reference renderer rather than only the legacy seeded math. */
function recordHarmonic(overrides = {}) {
  const strokes = [], fills = [];
  let points = [], arcs = [];
  const ctx = {
    save(){}, restore(){}, setLineDash(){},
    beginPath(){points=[];arcs=[];},
    moveTo(x,y){points.push([x,y]);}, lineTo(x,y){points.push([x,y]);},
    arc(x,y,r){arcs.push([x,y,r]);},
    stroke(){strokes.push({color:this.strokeStyle,width:this.lineWidth,points:points.slice(),arcs:arcs.slice()});},
    fill(){fills.push({color:this.fillStyle,arcs:arcs.slice()});}
  };
  api.models.harmonic.draw(ctx,{width:500,height:400,spec:today,previous:null,blend:1,motion:0,
    samples:110,energy:0,presence:0,pointerActive:false,pointerX:250,pointerY:200,
    impulses:[],theme:{signal:'#ce4c29',ink:'#171717',graphite:'#85847E'},...overrides});
  return {strokes,fills};
}
const ref = recordHarmonic();
if(ref.strokes.length!==25)fail('reference: guide plus 24 contours');
if(ref.strokes.slice(1).filter(s=>s.color==='#ce4c29').length!==2)fail('reference: two orange contours');
if(ref.strokes[10].width!==1.15||ref.strokes[20].width!==0.65)fail('reference: accent weights');
if(ref.strokes[0].arcs[0][2]!==400*0.37*1.12)fail('reference: guide radius');
if(ref.fills[0].arcs[0].join(',')!=='250,200,2.7')fail('reference: orange central anchor');
for(let i=0;i<24;i++){
  const p=ref.strokes[i+1].points;
  if(p.length!==301||p.some(x=>x.some(v=>!Number.isFinite(v))))fail('reference: contour samples '+i);
  if(Math.hypot(p[0][0]-p[300][0],p[0][1]-p[300][1])>1e-8)fail('reference: closed contour '+i);
  const expected=400*0.37*(.25+i*.027+.12*Math.sin(i*.16+today.phase0)+.07*Math.cos(-i*.12-today.phase0*.6));
  if(Math.abs(p[0][0]-250-expected)>1e-8)fail('reference: exact supplied formula '+i);
}
const moved=recordHarmonic({energy:1,presence:1,pointerActive:true,pointerX:290,pointerY:190});
if(JSON.stringify(moved.strokes[10].points)===JSON.stringify(ref.strokes[10].points))fail('reference: pointer deformation');
const ripple=recordHarmonic({impulses:[{on:true,x:290,y:190,age:.4,amp:1}]});
if(JSON.stringify(ripple.strokes[10].points)===JSON.stringify(ref.strokes[10].points))fail('reference: click deformation');
const animated=recordHarmonic({motion:2});
if(JSON.stringify(animated.strokes[10].points)===JSON.stringify(ref.strokes[10].points))fail('reference: time evolution');

// All five readouts are populated by the actual draw routine.
for (const id of ['harmonic','orbital','flow','wave','chaos']) {
  const mock = {save(){},restore(){},setLineDash(){},beginPath(){},moveTo(){},lineTo(){},arc(){},stroke(){},fill(){}};
  const base = {width:500,height:400,spec:api.specForModel(id,'2026-12-08'),previous:null,blend:1,motion:0,scroll:0,samples:110,energy:0,presence:0,pointerActive:true,pointerX:290,pointerY:190,impulses:[],theme:{signal:'#ce4c29',ink:'#171717',graphite:'#85847E'}};
  const idle={},hot={},animated={};
  api.models[id].draw(mock,{...base,mathReadout:idle});
  api.models[id].draw(mock,{...base,energy:1,presence:1,impulses:[{on:true,x:290,y:190,age:.4,amp:1}],mathReadout:hot});
  api.models[id].draw(mock,{...base,motion:2,mathReadout:animated});
  if(idle.id!==id||!idle.equations.length||!idle.parameters.length)fail(id+' missing live math');
  if(idle.peak!==0||!(hot.peak>0)||hot.peak>hot.cap+1e-8||hot.rings!==1||hot.ringRadius<=0)fail(id+' invalid perturbation readout');
  if(JSON.stringify(idle.parameters)===JSON.stringify(animated.parameters))fail(id+' stale animated parameters');
  if(hot.parameters.some(p=>typeof p[1]==='number'&&!Number.isFinite(p[1])))fail(id+' nonfinite parameter');
}

// Exercise the mounted figure, including model changes while motion is reduced.
vm.runInNewContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), sandbox);
const win = sandbox.window;
const {ui} = win.PORTFOLIO_COPY;
function element(attrs = {}) {
  return {
    listeners: {}, classList: {toggle(){}, remove(){}},
    addEventListener(type, fn) { this.listeners[type] = fn; },
    removeEventListener(type) { delete this.listeners[type]; },
    getAttribute(key) { return attrs[key]; },
    setAttribute(key, value) { attrs[key] = String(value); }
  };
}
const reduced = {...element(), matches: true};
const coarse = {...element(), matches: false};
const document = {...element(), documentElement: {lang: 'it'}};
Object.assign(win, element(), {document, innerHeight: 800, matchMedia: q => q.includes('reduced-motion') ? reduced : coarse});
Object.assign(sandbox, {document, navigator: {}, performance: {now: () => 10},
  getComputedStyle: () => ({getPropertyValue: () => ''}), requestAnimationFrame: () => 1, cancelAnimationFrame(){}});
const rect = () => ({width: 400, height: 400, left: 0, top: 0});
const choices = Object.keys(api.models).map(id => element({'data-geometry-choice': id}));
const description = element(), caption = element(), hint = element(), system = element();
const context = {save(){}, restore(){}, setLineDash(){}, beginPath(){}, moveTo(){}, lineTo(){},
  arc(){}, stroke(){}, fill(){}, setTransform(){}, clearRect(){}};
const nodes = {'.hero-caption': caption, '.hero-hint': hint, '[data-geometry-description]': description, '[data-geo="system"]': system};
const plate = {...element({'data-geometry-model':'harmonic'}), getBoundingClientRect: rect,
  querySelector: key => nodes[key], querySelectorAll: key => key === '[data-geometry-choice]' ? choices : []};
nodes['canvas.living-canvas'] = {parentNode: plate, getContext: () => context, getBoundingClientRect: rect};
const session = api.mount(plate);
const opened = session.getState();
if (system.textContent !== '001') fail('initial model number');
if (hint.hidden || opened.userChoice !== 'run' || !opened.engaged || opened.reduced) fail('hero does not start on its own');
session.setPaused(true);
if (session.getState().engaged || !hint.hidden) fail('explicit pause');
session.setPaused(false);
if (!session.getState().engaged || hint.hidden) fail('explicit resume');
for (const button of choices) {
  const id = button.getAttribute('data-geometry-choice');
  button.listeners.click();
  if (plate.getAttribute('data-geometry-model') !== id || button.getAttribute('aria-pressed') !== 'true'
      || choices.filter(b => b.getAttribute('aria-pressed') === 'true').length !== 1) fail('model selection ' + id);
  for (const lang of ['en', 'it']) {
    document.documentElement.lang = lang;
    api.syncLabels();
    const key = id === 'harmonic' ? 'hero.figure' : 'hero.figure.' + id;
    if (system.textContent !== ({harmonic:'001', orbital:'002', flow:'003', wave:'004', chaos:'005'})[id]) fail('model number ' + id);
    if (description.textContent !== ui[lang]['hero.explain.' + id] || caption.textContent !== ui[lang][key]) fail('caption ' + lang + ' ' + id);
  }
}
reduced.matches = false;
reduced.listeners.change();
if (hint.hidden || hint.textContent !== ui.it['hero.hint']) fail('pointer hint');
coarse.matches = true;
coarse.listeners.change();
if (hint.hidden || hint.textContent !== ui.it['hero.hintTouch']) fail('touch hint');
const tap = {pointerType:'touch', button:0, clientX:120, clientY:180};
plate.listeners.pointerdown(tap);
plate.listeners.pointerup(tap);
if (session.getState().state !== 'perturbed') fail('touch impulse');
session.reset();
if (session.getState().state !== 'running') fail('interaction reset');
session.destroy();

if (failed) process.exit(1);
console.log('geometry ok: ' + seen.size + ' daily fields, blend and damping stable');
