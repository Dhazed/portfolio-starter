// Living Geometry, v4.1.2.
// Shared time, interaction, seeding, physics and canvas lifecycle.
// Section models register here; the hero uses the harmonic field.
(function (root) {
  'use strict';

  const BLEND_WINDOW = 20 * 60;
  const IMPULSE_LIMIT = 3;
  const IMPULSE_LIFE = 2.6;
  const FIELD_SCALE = 0.54;
  // Floors keep a few seconds of idle motion readable. Raising them further turns the field into a spinner.
  const MOTION = {
    rateA: 0.36,
    rateASpan: 0.08,
    rateB: 0.2,
    rateBSpan: 0.08,
    depth: 0.55,
    depthSpan: 0.16,
    depthB: 0.2,
    depthBSpan: 0.1,
    breath: 0.044,
    breathSpan: 0.018,
    rotDepth: 0.06,
    rotDepthSpan: 0.03
  };
  const FORCE = { push: 0.28, bend: 0.1, wave: 0.24, speed: 560 };

  function resolveMotion(systemReduced, userChoice) {
    const choice = userChoice === 'run' || userChoice === 'pause' ? userChoice : null;
    const engaged = choice === 'run' || (choice !== 'pause' && !systemReduced);
    const mode = choice === 'pause' ? 'paused' : (engaged ? 'running' : 'reduced');
    return { engaged, mode };
  }
  const SPARK = 48;
  const PAIRS = [
    [4, 8], [4, 6], [4, 3], [5, 3], [5, 8], [3, 6], [3, 5], [4, 8]
  ];

  function hashString(value) {
    let hash = 0x811c9dc5;
    const text = String(value);
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let state = seed >>> 0;
    return function rng() {
      state = (state + 0x6D2B79F5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function utcKey(date) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function shiftUtcDays(date, days) {
    return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days, 12, 0, 0));
  }

  function dayBlend(date) {
    const seconds = date.getUTCHours() * 3600 + date.getUTCMinutes() * 60 + date.getUTCSeconds() + date.getUTCMilliseconds() / 1000;
    if (seconds >= BLEND_WINDOW) return 1;
    const t = seconds / BLEND_WINDOW;
    return t * t * (3 - 2 * t);
  }

  function canonicalNoon(date) {
    return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12, 0, 0) / 1000;
  }

  function stepToward(current, target, dt, rate) {
    if (dt <= 0) return current;
    const alpha = 1 - Math.exp(-dt * rate);
    return current + (target - current) * alpha;
  }

  function createImpulseBuffer(limit) {
    const items = [];
    for (let i = 0; i < limit; i += 1) items.push({ x: 0, y: 0, age: 0, amp: 0, on: false });
    return {
      limit,
      items,
      spawn(x, y, amp) {
        let slot = null;
        for (let i = 0; i < items.length; i += 1) {
          if (!items[i].on) { slot = items[i]; break; }
        }
        if (!slot) {
          slot = items[0];
          for (let i = 1; i < items.length; i += 1) if (items[i].age > slot.age) slot = items[i];
        }
        slot.x = x;
        slot.y = y;
        slot.age = 0;
        slot.amp = amp;
        slot.on = true;
        return slot;
      },
      step(dt) {
        for (let i = 0; i < items.length; i += 1) {
          const item = items[i];
          if (!item.on) continue;
          item.age += dt;
          if (item.age > IMPULSE_LIFE) item.on = false;
        }
      },
      clear() {
        for (let i = 0; i < items.length; i += 1) items[i].on = false;
      },
      any() {
        for (let i = 0; i < items.length; i += 1) if (items[i].on) return true;
        return false;
      }
    };
  }

  function createSpec(rng) {
    const pair = PAIRS[Math.floor(rng() * PAIRS.length)];
    const lobes = pair[0] * 2;
    return {
      k: pair[0],
      k2: pair[1],
      rInner: 0.34 + rng() * 0.04,
      rOuter: 0.68 + rng() * 0.05,
      ampInner: 0.11 + rng() * 0.04,
      ampOuter: 0.055 + rng() * 0.03,
      amp2: 0.016 + rng() * 0.016,
      asym: 0.008 + rng() * 0.016,
      asymPhase: rng() * Math.PI * 2,
      phase0: rng() * Math.PI * 2,
      phase2: rng() * Math.PI * 2,
      phaseStep: 0.16 + rng() * 0.28,
      rot0: (Math.floor(rng() * lobes) * Math.PI) / lobes,
      rotDepth: MOTION.rotDepth + rng() * MOTION.rotDepthSpan,
      rateA: MOTION.rateA + rng() * MOTION.rateASpan,
      rateB: MOTION.rateB + rng() * MOTION.rateBSpan,
      ratePhase: rng() * Math.PI * 2,
      depth: MOTION.depth + rng() * MOTION.depthSpan,
      depthB: MOTION.depthB + rng() * MOTION.depthBSpan,
      breath: MOTION.breath + rng() * MOTION.breathSpan,
      cx: (rng() - 0.5) * 0.05,
      cy: (rng() - 0.5) * 0.05,
      aspect: 0.975 + rng() * 0.05,
      curveCount: 42 + Math.floor(rng() * 14),
      accentT: [0.3 + rng() * 0.1, 0.62 + rng() * 0.14]
    };
  }

  function radius(spec, layerT, theta, motion, scroll) {
    const wobble = Math.sin(motion * spec.rateA) * spec.depth
      + Math.sin(motion * spec.rateB + spec.ratePhase) * spec.depthB
      + scroll * 0.08;
    const phase = spec.phase0 + layerT * spec.phaseStep + wobble;
    const amp = spec.ampInner + (spec.ampOuter - spec.ampInner) * layerT;
    const base = spec.rInner + (spec.rOuter - spec.rInner) * layerT;
    const breath = 1 + spec.breath * Math.sin(motion * spec.rateB + layerT * 2.4);
    let r = base * breath;
    r += amp * Math.cos(spec.k * theta + phase);
    r += spec.amp2 * Math.cos(spec.k2 * theta + phase * 0.55 + spec.phase2);
    r += spec.asym * Math.cos((spec.k - 1) * theta + spec.asymPhase);
    return r;
  }

  function mixRadius(primary, previous, blend, layerT, theta, motion, scroll) {
    const next = radius(primary, layerT, theta, motion, scroll);
    if (!previous || blend >= 0.999) return next;
    const prev = radius(previous, layerT, theta, motion, scroll);
    return prev + (next - prev) * blend;
  }

  function resolveCurves(spec, maxCurves) {
    return Math.max(30, Math.min(spec.curveCount, maxCurves));
  }

  const out = { x: 0, y: 0 };
  const field = {
    rot: 0, aspect: 1, unit: 1, cx: 0, cy: 0, sigma: 1, push: 0, pAngle: 0, hot: false
  };

  function mix(blend, previous, a, b) {
    if (!previous || blend >= 0.999) return a;
    return b + (a - b) * blend;
  }

  function prepareField(frame) {
    const spec = frame.spec;
    const prev = frame.previous;
    const blend = frame.blend;
    const motion = frame.motion;
    const rotA = spec.rot0 + Math.sin(motion * spec.rateA * 0.75) * spec.rotDepth;
    const rotB = prev ? prev.rot0 + Math.sin(motion * prev.rateA * 0.75) * prev.rotDepth : rotA;
    field.rot = mix(blend, prev, rotA, rotB);
    field.aspect = mix(blend, prev, spec.aspect, prev ? prev.aspect : spec.aspect);
    const cxN = mix(blend, prev, spec.cx, prev ? prev.cx : spec.cx);
    const cyN = mix(blend, prev, spec.cy, prev ? prev.cy : spec.cy);
    field.unit = Math.min(frame.width, frame.height) * FIELD_SCALE;
    field.cx = frame.width * 0.5 + cxN * field.unit;
    field.cy = frame.height * 0.5 + cyN * field.unit + frame.scroll * frame.height * 0.012;
    field.sigma = field.unit * 0.34;
    field.hot = frame.energy > 0.001 && frame.presence > 0.001 && frame.pointerActive;
    field.push = frame.energy * frame.presence * field.unit * FORCE.push;
    field.pAngle = field.hot ? Math.atan2(frame.pointerY - field.cy, frame.pointerX - field.cx) : 0;
  }

  function place(frame, theta, layerT) {
    let r = mixRadius(frame.spec, frame.previous, frame.blend, layerT, theta, frame.motion, frame.scroll);
    if (field.hot) {
      let dTheta = theta + field.rot - field.pAngle;
      dTheta = Math.atan2(Math.sin(dTheta), Math.cos(dTheta));
      const local = Math.exp(-(dTheta * dTheta) / 0.3528);
      r -= local * frame.energy * frame.presence * FORCE.bend;
    }
    const angle = theta + field.rot;
    let x = field.cx + field.unit * r * Math.cos(angle) * field.aspect;
    let y = field.cy + field.unit * r * Math.sin(angle);
    if (field.hot) {
      const dx = x - frame.pointerX;
      const dy = y - frame.pointerY;
      const d2 = dx * dx + dy * dy;
      const influence = Math.exp(-d2 / (2 * field.sigma * field.sigma));
      const dist = Math.sqrt(d2) || 1;
      const push = influence * field.push;
      x += (dx / dist) * push;
      y += (dy / dist) * push;
    }
    const impulses = frame.impulses;
    if (impulses) {
      for (let i = 0; i < impulses.length; i += 1) {
        const item = impulses[i];
        if (!item.on) continue;
        const dx = x - item.x;
        const dy = y - item.y;
        const dist = Math.hypot(dx, dy) || 1;
        const radius = item.age * field.unit * 0.62;
        const width = field.unit * 0.11;
        const ring = Math.exp(-((dist - radius) * (dist - radius)) / (2 * width * width));
        const mag = ring * Math.exp(-item.age * 0.38) * item.amp * field.unit * FORCE.wave;
        x += (dx / dist) * mag;
        y += (dy / dist) * mag;
      }
    }
    out.x = x;
    out.y = y;
  }

  function ambientPoint(spec, size, layerT, theta, motion) {
    const unit = size * FIELD_SCALE;
    const rot = spec.rot0 + Math.sin(motion * spec.rateA * 0.75) * spec.rotDepth;
    const r = radius(spec, layerT, theta, motion, 0);
    const angle = theta + rot;
    return {
      x: size * 0.5 + spec.cx * unit + unit * r * Math.cos(angle) * spec.aspect,
      y: size * 0.5 + spec.cy * unit + unit * r * Math.sin(angle)
    };
  }

  function trace(ctx, frame, curves, samples, accentA, accentB, wantAccent) {
    ctx.beginPath();
    let drew = false;
    for (let i = 0; i < curves; i += 1) {
      const accent = i === accentA || i === accentB;
      if (accent !== wantAccent) continue;
      const layerT = curves === 1 ? 0.5 : i / (curves - 1);
      for (let s = 0; s <= samples; s += 1) {
        place(frame, (s / samples) * Math.PI * 2, layerT);
        if (s === 0) ctx.moveTo(out.x, out.y);
        else ctx.lineTo(out.x, out.y);
      }
      drew = true;
    }
    if (drew) ctx.stroke();
  }

  const harmonic = {
    id: 'harmonic',
    family: 'hero',
    createSpec,
    radius,
    draw(ctx, frame) {
      prepareField(frame);
      const curves = resolveCurves(frame.spec, frame.maxCurves || frame.spec.curveCount);
      const samples = Math.max(24, frame.samples || 160);
      let accentA = Math.round(frame.spec.accentT[0] * (curves - 1));
      let accentB = Math.round(frame.spec.accentT[1] * (curves - 1));
      if (accentB === accentA) accentB = Math.min(curves - 1, accentA + 2);
      const narrow = frame.width < 420;
      ctx.globalAlpha = 1;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.strokeStyle = frame.theme.ink;
      ctx.lineWidth = narrow ? 0.8 : 0.95;
      trace(ctx, frame, curves, samples, accentA, accentB, false);
      ctx.strokeStyle = frame.theme.signal;
      ctx.lineWidth = narrow ? 1.15 : 1.35;
      trace(ctx, frame, curves, samples, accentA, accentB, true);
      ctx.fillStyle = frame.theme.signal;
      ctx.beginPath();
      ctx.arc(field.cx, field.cy, Math.max(2.4, field.unit * 0.014), 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const registry = Object.create(null);
  function registerModel(name, model) {
    if (!model || typeof model.draw !== 'function' || typeof model.createSpec !== 'function') {
      throw new Error('Incomplete geometry model');
    }
    registry[name] = model;
  }
  registerModel('harmonic', harmonic);

  function specForKey(key) {
    return harmonic.createSpec(mulberry32(hashString(key)));
  }

  function t(key) {
    const copy = root.PORTFOLIO_COPY;
    const lang = root.document && root.document.documentElement && root.document.documentElement.lang === 'it' ? 'it' : 'en';
    const ui = copy && copy.ui;
    if (!ui) return key;
    return (ui[lang] && ui[lang][key]) || (ui.en && ui.en[key]) || key;
  }

  let dictLang = '';
  let dict = null;
  function dictionary() {
    const lang = root.document && root.document.documentElement && root.document.documentElement.lang === 'it' ? 'it' : 'en';
    if (dict && dictLang === lang) return dict;
    dictLang = lang;
    dict = {
      hint: t('hero.hint'),
      hintTouch: t('hero.hintTouch'),
      activateLabel: t('hero.activateLabel'),
      pauseLabel: t('hero.pauseLabel'),
      resetLabel: t('hero.resetLabel'),
      running: t('hero.state.running'),
      perturbed: t('hero.state.perturbed'),
      recovering: t('hero.state.recovering'),
      paused: t('hero.state.paused'),
      reduced: t('hero.state.reduced'),
      idle: t('hero.input.idle'),
      pointer: t('hero.input.pointer'),
      touch: t('hero.input.touch'),
      impulse: t('hero.input.impulse')
    };
    return dict;
  }

  let active = null;

  function mount(plate, options) {
    if (!plate) throw new Error('Missing geometry plate');
    const settings = options || {};
    const modelName = settings.model || plate.getAttribute('data-geometry-model') || 'harmonic';
    const model = registry[modelName];
    if (!model) throw new Error('Unknown geometry model');
    if (active) active.destroy();

    const figure = plate.closest ? plate.closest('figure') : null;
    const canvas = plate.querySelector('canvas.living-canvas') || document.createElement('canvas');
    if (!canvas.parentNode) {
      canvas.className = 'living-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      plate.append(canvas);
    }
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) throw new Error('Canvas unavailable');

    const nodes = figure || plate;
    const spark = nodes.querySelector('[data-geo="spark"]');
    const sparkCtx = spark ? spark.getContext('2d') : null;
    const seedNode = nodes.querySelector('[data-geo="seed"]');
    const phaseNode = nodes.querySelector('[data-geo="phase"]');
    const energyNode = nodes.querySelector('[data-geo="energy"]');
    const stateNode = nodes.querySelector('[data-geo="state"]');
    const inputNode = nodes.querySelector('[data-geo="input"]');
    const liveNode = nodes.querySelector('[data-geo="live"]');
    const hintNode = nodes.querySelector('.hero-hint');
    const pauseBtn = nodes.querySelector('[data-geometry-action="pause"]');
    const resetBtn = nodes.querySelector('[data-geometry-action="reset"]');
    const playIcon = pauseBtn ? pauseBtn.querySelector('.icon-play') : null;
    const pauseIcon = pauseBtn ? pauseBtn.querySelector('.icon-pause') : null;

    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseMedia = window.matchMedia('(pointer: coarse)');
    let systemReduced = reducedMedia.matches;
    let userChoice = null;
    let dead = false;
    let onScreen = true;
    let pageVisible = !document.hidden;
    let raf = 0;
    let lastTick = 0;
    let clockOffset = performance.now() / 1000 - Date.now() / 1000;
    let frozenMotion = canonicalNoon(new Date());
    let energy = 0;
    let speedEma = 0;
    let presence = 0;
    let scroll = 0;
    let lastPointerT = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let travel = 0;
    let trackingTouch = false;
    let touchX = 0;
    let touchY = 0;
    const pointer = { x: 0, y: 0, inside: false, kind: 'pointer' };
    const impulses = createImpulseBuffer(IMPULSE_LIMIT);
    const theme = { ink: '#171717', signal: '#CE4C29', graphite: '#85847E' };
    const view = { width: 0, height: 0, dpr: 1 };
    const quality = { maxCurves: 54, samples: 168, dprCap: 2 };
    const sparkBuf = new Float32Array(SPARK);
    let sparkHead = 0;
    let sparkFilled = false;
    let sparkDpr = 1;
    let todayKey = '';
    let spec = null;
    let previous = null;
    let blend = 1;
    let nextSpecCheck = 0;
    let lastPublish = 0;
    let announced = '';
    const shown = { seed: '', phase: '', energy: '', state: '', input: '' };
    const listeners = [];
    let ro = null;
    let io = null;
    let resizeQueued = false;

    const env = {
      width: 0,
      height: 0,
      spec: null,
      previous: null,
      blend: 1,
      motion: 0,
      scroll: 0,
      energy: 0,
      presence: 0,
      pointerX: 0,
      pointerY: 0,
      pointerActive: false,
      impulses: impulses.items,
      theme,
      samples: 168,
      maxCurves: 54
    };

    function listen(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      listeners.push([target, type, fn, opts]);
    }

    function readTheme() {
      const style = getComputedStyle(document.documentElement);
      const pick = (name, fallback) => {
        const value = style.getPropertyValue(name);
        const trimmed = value ? value.trim() : '';
        return trimmed || fallback;
      };
      theme.ink = pick('--ink', '#171717');
      theme.signal = pick('--orange', '#CE4C29');
      theme.graphite = pick('--graphite', '#85847E');
    }

    function measureQuality() {
      const width = window.innerWidth || 1200;
      const cores = navigator.hardwareConcurrency || 8;
      const memory = navigator.deviceMemory || 8;
      const coarse = coarseMedia.matches;
      if (width < 720 || coarse) {
        quality.maxCurves = 36;
        quality.samples = 120;
        quality.dprCap = 1.5;
      } else if (width < 1100 || cores <= 4 || memory <= 4) {
        quality.maxCurves = 44;
        quality.samples = 148;
        quality.dprCap = 1.75;
      } else {
        quality.maxCurves = 54;
        quality.samples = 176;
        quality.dprCap = 2;
      }
    }

    function readScroll() {
      const scrolling = document.scrollingElement || document.documentElement;
      const max = scrolling.scrollHeight - window.innerHeight;
      scroll = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    }

    function policy() {
      return resolveMotion(systemReduced, userChoice);
    }

    function engaged() {
      return policy().engaged;
    }

    function motionAt(nowMs) {
      if (!engaged()) return frozenMotion;
      return nowMs / 1000 - clockOffset;
    }

    function ensureSpecs(nowMs) {
      if (spec && nowMs < nextSpecCheck) return;
      nextSpecCheck = nowMs + 1000;
      const date = new Date();
      const key = utcKey(date);
      blend = dayBlend(date);
      if (key !== todayKey) {
        todayKey = key;
        spec = specForKey(key);
        previous = specForKey(utcKey(shiftUtcDays(date, -1)));
      }
    }

    function seedText() {
      const key = blend < 0.5 ? utcKey(shiftUtcDays(new Date(), -1)) : todayKey;
      return hashString(key).toString(16).toUpperCase().padStart(8, '0').slice(0, 6);
    }

    function phaseText(motion) {
      const rate = spec ? spec.rateA : 0.02;
      const cycle = (motion * rate) / (Math.PI * 2);
      const frac = cycle - Math.floor(cycle);
      return frac.toFixed(2);
    }

    function currentInput(nowMs) {
      let freshImpulse = false;
      for (let i = 0; i < impulses.items.length; i += 1) {
        const item = impulses.items[i];
        if (item.on && item.age < 0.42) freshImpulse = true;
      }
      if (freshImpulse) return 'impulse';
      const fresh = pointer.inside && nowMs - lastPointerT < 160;
      if (fresh && pointer.kind === 'touch') return 'touch';
      if (fresh && pointer.kind === 'pointer') return 'pointer';
      return 'idle';
    }

    function currentState() {
      const mode = policy().mode;
      if (mode === 'reduced') return 'reduced';
      if (mode === 'paused') return 'paused';
      let live = false;
      for (let i = 0; i < impulses.items.length; i += 1) {
        const item = impulses.items[i];
        if (item.on && item.age < 1.8) live = true;
      }
      if (energy > 0.2 || live) return 'perturbed';
      if (energy > 0.035) return 'recovering';
      return 'running';
    }

    function pushSpark(value) {
      sparkBuf[sparkHead] = value;
      sparkHead = (sparkHead + 1) % SPARK;
      if (sparkHead === 0) sparkFilled = true;
    }

    function drawSpark() {
      if (!spark || !sparkCtx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, quality.dprCap);
      const w = 88;
      const h = 18;
      const bw = Math.round(w * dpr);
      const bh = Math.round(h * dpr);
      if (spark.width !== bw || spark.height !== bh || sparkDpr !== dpr) {
        spark.width = bw;
        spark.height = bh;
        sparkDpr = dpr;
      }
      sparkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sparkCtx.clearRect(0, 0, w, h);
      sparkCtx.beginPath();
      sparkCtx.lineWidth = 1;
      sparkCtx.strokeStyle = energy > 0.2 ? theme.signal : theme.ink;
      for (let i = 0; i < SPARK; i += 1) {
        const value = sparkFilled || i < sparkHead
          ? sparkBuf[sparkFilled ? (sparkHead + i) % SPARK : i]
          : 0;
        const x = 1 + (i / (SPARK - 1)) * (w - 2);
        const y = (h - 3) - Math.max(0, Math.min(1, value)) * (h - 6);
        if (i === 0) sparkCtx.moveTo(x, y);
        else sparkCtx.lineTo(x, y);
      }
      sparkCtx.stroke();
    }

    function publish(nowMs, force) {
      if (!spec) return;
      if (!force && nowMs - lastPublish < 125) return;
      lastPublish = nowMs;
      const words = dictionary();
      const state = currentState();
      const input = currentInput(nowMs);
      const motion = motionAt(nowMs);
      const next = {
        seed: seedText(),
        phase: phaseText(motion),
        energy: energy.toFixed(2),
        state: words[state] || state,
        input: words[input] || input
      };
      if (seedNode && shown.seed !== next.seed) seedNode.textContent = shown.seed = next.seed;
      if (phaseNode && shown.phase !== next.phase) phaseNode.textContent = shown.phase = next.phase;
      if (energyNode && shown.energy !== next.energy) {
        energyNode.textContent = shown.energy = next.energy;
        energyNode.classList.toggle('is-signal', state === 'perturbed');
      } else if (energyNode) energyNode.classList.toggle('is-signal', state === 'perturbed');
      if (stateNode && shown.state !== next.state) stateNode.textContent = shown.state = next.state;
      if (inputNode && shown.input !== next.input) inputNode.textContent = shown.input = next.input;
      const sentence = next.state + ', ' + next.input;
      if (liveNode && sentence !== announced) {
        announced = sentence;
        liveNode.textContent = sentence;
      }
      pushSpark(energy);
      drawSpark();
    }

    function fitCanvas() {
      const rect = plate.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return false;
      view.width = rect.width;
      view.height = rect.height;
      view.dpr = Math.min(window.devicePixelRatio || 1, quality.dprCap);
      const bw = Math.max(1, Math.round(view.width * view.dpr));
      const bh = Math.max(1, Math.round(view.height * view.dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      return true;
    }

    function render() {
      if (dead || !spec || view.width < 2) return;
      const nowMs = performance.now();
      ensureSpecs(nowMs);
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
      ctx.clearRect(0, 0, view.width, view.height);
      env.width = view.width;
      env.height = view.height;
      env.spec = spec;
      env.previous = previous;
      env.blend = blend;
      env.motion = motionAt(nowMs);
      env.scroll = scroll;
      env.energy = energy;
      env.presence = presence;
      env.pointerX = pointer.x;
      env.pointerY = pointer.y;
      env.pointerActive = pointer.kind !== 'touch';
      env.samples = quality.samples;
      env.maxCurves = quality.maxCurves;
      model.draw(ctx, env);
    }

    function step(dt, nowMs) {
      ensureSpecs(nowMs);
      const moving = engaged() && pointer.inside && pointer.kind !== 'touch' && nowMs - lastPointerT < 140;
      if (!moving) speedEma = stepToward(speedEma, 0, dt, 7);
      const target = moving ? 1 - Math.exp(-speedEma / FORCE.speed) : 0;
      energy = stepToward(energy, target, dt, target > energy ? 7.5 : 2.15);
      presence = stepToward(presence, moving ? 1 : 0, dt, moving ? 6 : 3.2);
      impulses.step(dt);
    }

    function quiet() {
      return !engaged() && energy < 0.002 && presence < 0.002 && !impulses.any();
    }

    function stop() {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
    }

    function tick(nowMs) {
      if (dead) return;
      const dt = Math.min(0.05, Math.max(0, (nowMs - lastTick) / 1000));
      lastTick = nowMs;
      step(dt, nowMs);
      render();
      publish(nowMs, false);
      if (!onScreen || !pageVisible || quiet()) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (dead || raf || !onScreen || !pageVisible || quiet()) return;
      lastTick = performance.now();
      raf = requestAnimationFrame(tick);
    }

    function localPoint(event) {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function spawn(x, y) {
      if (!engaged()) return;
      impulses.spawn(x, y, 1);
      energy = Math.min(1, energy + 0.62);
      pointer.x = x;
      pointer.y = y;
      start();
      publish(performance.now(), true);
    }

    function onMove(event) {
      if (!engaged() || dead) return;
      const point = localPoint(event);
      const nowMs = performance.now();
      if (event.pointerType === 'touch') {
        if (trackingTouch) travel += Math.hypot(point.x - touchX, point.y - touchY);
        touchX = point.x;
        touchY = point.y;
        pointer.kind = 'touch';
        pointer.inside = true;
        lastPointerT = nowMs;
        return;
      }
      if (lastPointerT > 0) {
        const dt = (nowMs - lastPointerT) / 1000;
        if (dt > 0.001 && dt < 0.1) {
          const speed = Math.hypot(point.x - lastPointerX, point.y - lastPointerY) / dt;
          speedEma += (speed - speedEma) * 0.45;
        }
      }
      lastPointerT = nowMs;
      lastPointerX = point.x;
      lastPointerY = point.y;
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.inside = true;
      pointer.kind = 'pointer';
      start();
    }

    function onDown(event) {
      if (!engaged() || dead || event.button > 0) return;
      const point = localPoint(event);
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.inside = true;
      if (event.pointerType === 'touch') {
        trackingTouch = true;
        travel = 0;
        touchX = point.x;
        touchY = point.y;
        pointer.kind = 'touch';
        lastPointerT = performance.now();
        return;
      }
      pointer.kind = 'pointer';
      spawn(point.x, point.y);
    }

    function onUp(event) {
      if (event.pointerType !== 'touch') return;
      const point = localPoint(event);
      const tap = travel < 12;
      trackingTouch = false;
      pointer.inside = false;
      if (tap) spawn(point.x, point.y);
      else publish(performance.now(), true);
    }

    function onLeave() {
      pointer.inside = false;
      trackingTouch = false;
    }

    function setPaused(next) {
      if (dead) return;
      const hold = Boolean(next);
      if (hold === !engaged()) return;
      const now = performance.now() / 1000;
      if (hold) {
        frozenMotion = now - clockOffset;
        userChoice = 'pause';
      } else {
        userChoice = 'run';
        clockOffset = now - frozenMotion;
        start();
      }
      plate.classList.toggle('is-static', !engaged());
      syncLabels();
      render();
    }

    function resetInteraction() {
      energy = 0;
      speedEma = 0;
      presence = 0;
      pointer.inside = false;
      impulses.clear();
      render();
      publish(performance.now(), true);
    }

    function syncLabels() {
      dictLang = '';
      const words = dictionary();
      const on = engaged();
      if (hintNode) {
        hintNode.hidden = !on;
        if (on) hintNode.textContent = coarseMedia.matches ? words.hintTouch : words.hint;
      }
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-pressed', String(on));
        pauseBtn.setAttribute('aria-label', on ? words.pauseLabel : words.activateLabel);
        if (playIcon) playIcon.hidden = on;
        if (pauseIcon) pauseIcon.hidden = !on;
      }
      if (resetBtn) resetBtn.setAttribute('aria-label', words.resetLabel);
      shown.state = '';
      shown.input = '';
      publish(performance.now(), true);
    }

    function onResize() {
      if (resizeQueued) return;
      resizeQueued = true;
      requestAnimationFrame(() => {
        resizeQueued = false;
        if (dead) return;
        measureQuality();
        readTheme();
        readScroll();
        fitCanvas();
        render();
        if (!raf) publish(performance.now(), true);
      });
    }

    function destroy() {
      if (dead) return;
      dead = true;
      stop();
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      const current = listeners.splice(0, listeners.length);
      for (let i = 0; i < current.length; i += 1) {
        current[i][0].removeEventListener(current[i][1], current[i][2], current[i][3]);
      }
      plate.classList.remove('is-static');
      if (active === apiSession) active = null;
    }

    const apiSession = {
      destroy,
      syncLabels,
      reset: resetInteraction,
      setPaused,
      getState() {
        return {
          seed: todayKey,
          blend,
          energy,
          systemReduced,
          userChoice,
          engaged: policy().engaged,
          paused: policy().mode === 'paused',
          reduced: policy().mode === 'reduced',
          state: currentState(),
          curves: spec ? resolveCurves(spec, quality.maxCurves) : 0
        };
      }
    };

    listen(plate, 'pointermove', onMove);
    listen(plate, 'pointerdown', onDown);
    listen(plate, 'pointerup', onUp);
    listen(plate, 'pointercancel', onLeave);
    listen(plate, 'pointerleave', onLeave);
    listen(window, 'scroll', readScroll, { passive: true });
    listen(window, 'resize', onResize);
    listen(window, 'pagehide', destroy);
    listen(document, 'visibilitychange', () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
      else stop();
    });
    if (reducedMedia.addEventListener) {
      listen(reducedMedia, 'change', () => {
        systemReduced = reducedMedia.matches;
        if (userChoice === null) {
          if (systemReduced) {
            stop();
            frozenMotion = canonicalNoon(new Date());
          } else {
            clockOffset = performance.now() / 1000 - Date.now() / 1000;
          }
        }
        plate.classList.toggle('is-static', !engaged());
        syncLabels();
        render();
        start();
      });
    }
    if (coarseMedia.addEventListener) listen(coarseMedia, 'change', syncLabels);
    if (pauseBtn) listen(pauseBtn, 'click', () => setPaused(engaged()));
    if (resetBtn) listen(resetBtn, 'click', resetInteraction);
    if (typeof ResizeObserver === 'function') {
      ro = new ResizeObserver(onResize);
      ro.observe(plate);
    }
    if (typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver((entries) => {
        onScreen = entries.some((entry) => entry.isIntersecting);
        if (onScreen) start();
        else stop();
      });
      io.observe(plate);
    }

    plate.classList.toggle('is-static', !engaged());
    measureQuality();
    readTheme();
    readScroll();
    fitCanvas();
    ensureSpecs(performance.now());
    if (!engaged()) frozenMotion = canonicalNoon(new Date());
    render();
    syncLabels();
    start();
    active = apiSession;
    return apiSession;
  }

  function syncLabels() {
    dictLang = '';
    if (active) active.syncLabels();
  }

  root.LIVING_GEOMETRY = {
    version: '4.1.2',
    MOTION,
    FORCE,
    resolveMotion,
    ambientPoint,
    hashString,
    mulberry32,
    utcKey,
    shiftUtcDays,
    dayBlend,
    stepToward,
    createImpulseBuffer,
    resolveCurves,
    specForKey,
    mixRadius,
    models: registry,
    registerModel,
    mount,
    syncLabels,
    reserved: ['flow', 'orbital', 'phyllotaxis', 'convergence', 'transition']
  };
})(window);
