// Living Geometry, v4.2.1.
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
  const FORCE = { push: 0.16, bend: 0.04, wave: 0.15, speed: 560 };

  function resolveMotion(systemReduced, userChoice) {
    const choice = userChoice === 'run' || userChoice === 'pause' ? userChoice : null;
    const engaged = choice === 'run' || (choice !== 'pause' && !systemReduced);
    const mode = choice === 'pause' ? 'paused' : (engaged ? 'running' : 'reduced');
    return { engaged, mode };
  }
  const SPARK = 48;
  const PAIRS = [
    [4, 8], [4, 6], [5, 3], [5, 8], [4, 3], [5, 2], [4, 8], [5, 6]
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
      rInner: 0.4 + rng() * 0.04,
      rOuter: 0.8 + rng() * 0.03,
      ampInner: 0.042 + rng() * 0.028,
      ampOuter: 0.026 + rng() * 0.02,
      amp2: 0.01 + rng() * 0.012,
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
      curveCount: 20 + Math.floor(rng() * 6),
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
    return Math.max(18, Math.min(spec.curveCount, maxCurves));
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
    field.sigma = field.unit * 0.48;
    field.hot = frame.energy > 0.001 && frame.presence > 0.001 && frame.pointerActive;
    field.push = frame.energy * frame.presence * field.unit * FORCE.push;
    field.pAngle = field.hot ? Math.atan2(frame.pointerY - field.cy, frame.pointerX - field.cx) : 0;
  }

  function place(frame, theta, layerT, family) {
    const spec = frame.spec;
    let r = mixRadius(spec, frame.previous, frame.blend, layerT, theta, frame.motion, frame.scroll);
    if (family === 1) {
      const lobe = 0.5 + 0.5 * Math.cos(spec.k * theta + spec.phase2);
      const skew = Math.cos((spec.k - 1) * theta + spec.asymPhase);
      r = 0.08 + (0.08 + layerT * 0.1) * (0.55 + 0.45 * lobe) + spec.asym * skew;
    }
    if (field.hot) {
      let dTheta = theta + field.rot - field.pAngle;
      dTheta = Math.atan2(Math.sin(dTheta), Math.cos(dTheta));
      const local = Math.exp(-(dTheta * dTheta) / 0.3528);
      r -= local * frame.energy * frame.presence * FORCE.bend;
    }
    const angle = theta + field.rot;
    deform(frame, field.cx + field.unit * r * Math.cos(angle) * field.aspect, field.cy + field.unit * r * Math.sin(angle));
  }

  // Readouts are taken from the same frame and variables used to draw.
  function captureMath(frame, id, equations, parameters) {
    if (!frame.mathReadout) return;
    const cap = field.unit * 0.15;
    const active = (frame.impulses || []).filter(item => item.on);
    const latest = active.reduce((a,b) => !a || b.age < a.age ? b : a, null);
    Object.assign(frame.mathReadout, {
      id, equations, parameters,
      push: field.hot ? Math.min(field.push, cap) : 0,
      sigma: field.sigma, cap,
      pointerX: frame.pointerX - field.cx, pointerY: frame.pointerY - field.cy,
      rings: active.length, ringRadius: latest ? latest.age * field.unit * 0.62 : null,
      ringWidth: field.unit * 0.14,
      ringAmplitude: latest ? Math.exp(-latest.age * 0.38) * latest.amp * Math.min(field.unit * FORCE.wave, cap) : 0,
      peak: 0
    });
  }
  function mathNumber(v) { return Number.isFinite(v) ? v.toFixed(2) : '—'; }
  function deform(frame, x, y) {
    let ox = x;
    let oy = y;
    const cap = field.unit * 0.15;
    if (field.hot) {
      const dx = x - frame.pointerX;
      const dy = y - frame.pointerY;
      const dist = Math.hypot(dx, dy) || 1;
      const influence = Math.exp(-(dist * dist) / (2 * field.sigma * field.sigma));
      const push = influence * Math.min(field.push, cap);
      ox += (dx / dist) * push;
      oy += (dy / dist) * push;
    }
    const impulses = frame.impulses;
    if (impulses) {
      for (let i = 0; i < impulses.length; i += 1) {
        const item = impulses[i];
        if (!item.on) continue;
        const dx = ox - item.x;
        const dy = oy - item.y;
        const dist = Math.hypot(dx, dy) || 1;
        const radius = item.age * field.unit * 0.62;
        const width = field.unit * 0.14;
        const ring = Math.exp(-((dist - radius) * (dist - radius)) / (2 * width * width));
        const mag = ring * Math.exp(-item.age * 0.38) * item.amp * Math.min(field.unit * FORCE.wave, cap);
        ox += (dx / dist) * mag;
        oy += (dy / dist) * mag;
      }
    }
    const dx = ox - x;
    const dy = oy - y;
    const moved = Math.hypot(dx, dy);
    if (frame.mathReadout) frame.mathReadout.peak = Math.max(frame.mathReadout.peak, Math.min(moved, cap));
    if (moved > cap) {
      out.x = x + (dx / moved) * cap;
      out.y = y + (dy / moved) * cap;
    } else {
      out.x = ox;
      out.y = oy;
    }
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

  function layerOf(index, curves) {
    const weights = [0.28, 0.46, 0.26];
    const starts = [0.0, 0.36, 0.72];
    const spans = [0.16, 0.22, 0.26];
    let cursor = 0;
    for (let band = 0; band < 3; band += 1) {
      const count = band === 2 ? curves - cursor : Math.max(1, Math.round(curves * weights[band]));
      if (index < cursor + count || band === 2) {
        const slot = index - cursor;
        const t = count <= 1 ? 0.5 : slot / (count - 1);
        const shaped = band === 1 ? t * t : (band === 2 ? 1 - (1 - t) * (1 - t) : t);
        return starts[band] + shaped * spans[band];
      }
      cursor += count;
    }
    return 0.9;
  }

  function trace(ctx, frame, curves, samples, accentIndex) {
    ctx.beginPath();
    let drew = false;
    for (let i = 0; i < curves; i += 1) {
      if ((i === accentIndex) !== (accentIndex != null && ctx.__accentPass)) continue;
      const layerT = layerOf(i, curves);
      for (let s = 0; s <= samples; s += 1) {
        place(frame, (s / samples) * Math.PI * 2, layerT);
        if (s === 0) ctx.moveTo(out.x, out.y);
        else ctx.lineTo(out.x, out.y);
      }
      drew = true;
    }
    if (drew) ctx.stroke();
  }

  function drawAxes(ctx, frame) {
    const reach = field.unit * 0.72;
    ctx.save();
    ctx.strokeStyle = frame.theme.graphite;
    ctx.lineWidth = 0.6;
    ctx.setLineDash([1.5, 5]);
    ctx.beginPath();
    ctx.moveTo(field.cx - reach, field.cy);
    ctx.lineTo(field.cx + reach, field.cy);
    ctx.moveTo(field.cx, field.cy - reach);
    ctx.lineTo(field.cx, field.cy + reach);
    ctx.stroke();
    ctx.restore();
  }

  function drawDot(ctx, x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Reference visual: 24 evenly spaced, phase-shifted contours combining
  // fifth and third harmonics. The shared animation/interaction lifecycle
  // remains unchanged, including pause, reduced motion and crossfades.
  function harmonicReferenceRadius(index, theta, phase) {
    return 0.25 + index * 0.027
      + 0.12 * Math.sin(theta * 5 + index * 0.16 + phase)
      + 0.07 * Math.cos(theta * 3 - index * 0.12 - phase * 0.6);
  }

  const harmonic = {
    id: 'harmonic',
    family: 'hero',
    createSpec,
    radius,
    referenceRadius: harmonicReferenceRadius,
    draw(ctx, frame) {
      const s = Math.min(frame.width, frame.height) * 0.37;
      const cx = frame.width * 0.5;
      const cy = frame.height * 0.5;
      const seedPhase = mix(frame.blend, frame.previous, frame.spec.phase0,
        frame.previous ? frame.previous.phase0 : frame.spec.phase0);
      // One shared phase offset preserves the daily seed without changing
      // the reference curve family or its silhouette.
      const t = (frame.motion * 0.6 + seedPhase) % (10 * Math.PI);
      const samples = frame.samples < 100 ? 180 : 300;
      field.unit = s;
      field.cx = cx;
      field.cy = cy;
      field.sigma = s * Math.sqrt(0.14);
      field.hot = frame.energy > 0.001 && frame.presence > 0.001 && frame.pointerActive;
      field.push = frame.energy * frame.presence * 26;
      captureMath(frame, 'harmonic', [
        'rᵢ/s = 0.25 + 0.027i',
        '+ 0.12 sin(5θ + 0.16i + φ)',
        '+ 0.07 cos(3θ − 0.12i − 0.6φ)',
        'qᵢ = rᵢ (cos θ, sin θ)'
      ], [['φ', t, 'rad'], ['s', s, 'px'], ['i', '0…23', '']]);
      ctx.save();
      ctx.strokeStyle = '#c8c6bd';
      ctx.lineWidth = 0.5;
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      ctx.arc(cx, cy, s * 1.12, 0, Math.PI * 2);
      ctx.moveTo(cx - s * 1.25, cy);
      ctx.lineTo(cx + s * 1.25, cy);
      ctx.moveTo(cx, cy - s * 1.2);
      ctx.lineTo(cx, cy + s * 1.2);
      ctx.stroke();
      ctx.restore();
      ctx.setLineDash([]);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      for (let i = 0; i < 24; i += 1) {
        ctx.beginPath();
        for (let j = 0; j <= samples; j += 1) {
          const theta = j / samples * Math.PI * 2;
          const r = s * harmonicReferenceRadius(i, theta, t);
          deform(frame, cx + r * Math.cos(theta), cy + r * Math.sin(theta));
          if (j === 0) ctx.moveTo(out.x, out.y);
          else ctx.lineTo(out.x, out.y);
        }
        ctx.strokeStyle = i === 9 || i === 19 ? frame.theme.signal : 'rgba(23,23,23,.64)';
        ctx.lineWidth = i === 9 ? 1.15 : 0.65;
        ctx.stroke();
      }
      drawDot(ctx, cx, cy, 2.7, frame.theme.signal);
    }
  };

  function createOrbitalSpec(rng) {
    const count = 4 + Math.floor(rng() * 3);
    return {
      curveCount: count,
      rateA: MOTION.rateA + rng() * MOTION.rateASpan,
      rateB: MOTION.rateB + rng() * MOTION.rateBSpan,
      rot0: rng() * Math.PI,
      rotDepth: 0.08 + rng() * 0.08,
      phase0: rng() * Math.PI * 2,
      nodes: 3 + Math.floor(rng() * 2),
      tilt: 0.42 + rng() * 0.22,
      accent: Math.floor(rng() * count),
      cx: (rng() - 0.5) * 0.04,
      cy: (rng() - 0.5) * 0.04,
      aspect: 1
    };
  }

  const orbital = {
    id: 'orbital',
    family: 'hero',
    createSpec: createOrbitalSpec,
    draw(ctx, frame) {
      prepareField(frame);
      const spec = frame.spec;
      const count = spec.curveCount;
      drawAxes(ctx, frame);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      const orbits = [];
      for (let i = 0; i < count; i += 1) {
        const ecc = Math.min(0.72, 0.18 + ((spec.tilt + i * 0.13) % 0.48));
        const major = field.unit * (0.32 + (i % 3) * 0.18);
        const minor = major * (1 - ecc) * (i % 2 === 0 ? 1 : 0.72);
        const rot = spec.rot0 + i * (Math.PI * 0.58) + Math.sin(frame.motion * spec.rateA + i * 0.7) * spec.rotDepth;
        const ox = Math.cos(spec.phase0 + i * 2.05) * field.unit * 0.1;
        const oy = Math.sin(spec.phase0 * 0.65 + i * 1.65) * field.unit * 0.08;
        orbits.push({ major, minor, rot, ox, oy, accent: i === spec.accent });
      }
      if (frame.mathReadout) {
        const orbit = orbits.find(o => o.accent) || orbits[0];
        const angle = spec.phase0 + frame.motion * spec.rateB * 0.45 + orbits.indexOf(orbit) * 2.15;
        captureMath(frame, 'orbital', [
          'q(θ) = o + R(α) (a cos θ, b sin θ)',
          'θ(t) = φ₀ + 0.45 ωt + 2.15i'
        ], [['a', orbit.major, 'px'], ['b', orbit.minor, 'px'], ['α', orbit.rot, 'rad'], ['θ', angle % (2*Math.PI), 'rad']]);
      }
      for (let i = 0; i < orbits.length; i += 1) {
        const orbit = orbits[i];
        ctx.beginPath();
        const steps = 72;
        for (let s = 0; s <= steps; s += 1) {
          const a = (s / steps) * Math.PI * 2;
          const lx = Math.cos(a) * orbit.major;
          const ly = Math.sin(a) * orbit.minor;
          const x = field.cx + orbit.ox + lx * Math.cos(orbit.rot) - ly * Math.sin(orbit.rot);
          const y = field.cy + orbit.oy + lx * Math.sin(orbit.rot) + ly * Math.cos(orbit.rot);
          deform(frame, x, y);
          if (s === 0) ctx.moveTo(out.x, out.y);
          else ctx.lineTo(out.x, out.y);
        }
        ctx.setLineDash(orbit.accent ? [] : [2.5, 3.5]);
        ctx.strokeStyle = orbit.accent ? frame.theme.signal : frame.theme.ink;
        ctx.lineWidth = orbit.accent ? 1 : 0.55;
        ctx.stroke();
      }
      ctx.setLineDash([]);
      for (let i = 0; i < orbits.length; i += 1) {
        const orbit = orbits[i];
        const a = spec.phase0 + frame.motion * spec.rateB * 0.45 + i * 2.15;
        const lx = Math.cos(a) * orbit.major;
        const ly = Math.sin(a) * orbit.minor;
        const x = field.cx + orbit.ox + lx * Math.cos(orbit.rot) - ly * Math.sin(orbit.rot);
        const y = field.cy + orbit.oy + lx * Math.sin(orbit.rot) + ly * Math.cos(orbit.rot);
        deform(frame, x, y);
        drawDot(ctx, out.x, out.y, orbit.accent ? 2.2 : 1.45, orbit.accent ? frame.theme.signal : frame.theme.ink);
        if (orbit.accent) {
          const focus = Math.sqrt(Math.max(0, orbit.major * orbit.major - orbit.minor * orbit.minor));
          const fx = field.cx + orbit.ox + Math.cos(orbit.rot) * focus;
          const fy = field.cy + orbit.oy + Math.sin(orbit.rot) * focus;
          ctx.strokeStyle = frame.theme.graphite;
          ctx.lineWidth = 0.5;
          ctx.setLineDash([1.5, 3]);
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.lineTo(out.x, out.y);
          ctx.stroke();
          ctx.setLineDash([]);
          drawDot(ctx, fx, fy, 1.3, frame.theme.ink);
        }
      }
      drawDot(ctx, field.cx, field.cy, 1.5, frame.theme.ink);
    }
  };

  function createFlowSpec(rng) {
    return {
      curveCount: 4 + Math.floor(rng() * 2),
      rateA: MOTION.rateA + rng() * MOTION.rateASpan,
      rateB: MOTION.rateB + rng() * MOTION.rateBSpan,
      rot0: 0,
      rotDepth: 0.02,
      phase0: rng() * Math.PI * 2,
      freq: 1.6 + rng() * 0.8,
      freqB: 1.3 + rng() * 0.7,
      freqC: 0.8 + rng() * 0.5,
      cx: 0,
      cy: 0,
      aspect: 1
    };
  }

  function flowDir(spec, x, y, motion, frame) {
    const nx = (x - field.cx) / field.unit;
    const ny = (y - field.cy) / field.unit;
    const c1x = -0.3 + 0.07 * Math.sin(motion * spec.rateA + spec.phase0);
    const c1y = 0.18 * Math.cos(spec.phase0);
    const c2x = 0.28 + 0.05 * Math.cos(motion * spec.rateB);
    const c2y = -0.16;
    function gyre(cx, cy, sense, gain) {
      const dx = nx - cx;
      const dy = ny - cy;
      const r2 = dx * dx + dy * dy + 0.06;
      return [sense * -dy * gain / r2, sense * dx * gain / r2];
    }
    const left = gyre(c1x, c1y, 1, 0.18);
    const right = gyre(c2x, c2y, -1, 0.15);
    let vx = left[0] + right[0] + 0.11 * Math.cos(spec.phase0 + ny * spec.freq);
    let vy = left[1] + right[1] + 0.08 * Math.sin(nx * spec.freqB - spec.phase0);
    if (frame && frame.energy > 0.02 && frame.pointerActive) {
      const px = (frame.pointerX - field.cx) / field.unit;
      const py = (frame.pointerY - field.cy) / field.unit;
      const local = gyre(px, py, 1, 0.22 * frame.energy);
      vx += local[0];
      vy += local[1];
    }
    const mag = Math.hypot(vx, vy) || 1;
    return { x: vx / mag, y: vy / mag };
  }

  const flow = {
    id: 'flow',
    family: 'hero',
    createSpec: createFlowSpec,
    draw(ctx, frame) {
      prepareField(frame);
      const spec = frame.spec;
      drawAxes(ctx, frame);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const seeds = [];
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          seeds.push({
            x: field.cx + ((col + 0.5) / 3 - 0.5) * field.unit * 1.05,
            y: field.cy + ((row + 0.5) / 3 - 0.5) * field.unit * 0.95
          });
        }
      }
      let nearest = Math.floor(spec.phase0 * 3) % seeds.length;
      if (frame.energy > 0.05 && frame.pointerActive) {
        let nearestD = Infinity;
        for (let line = 0; line < seeds.length; line += 1) {
          const d = Math.hypot(seeds[line].x - frame.pointerX, seeds[line].y - frame.pointerY);
          if (d < nearestD) {
            nearestD = d;
            nearest = line;
          }
        }
      }
      if (frame.mathReadout) {
        const c1x = -0.3 + 0.07 * Math.sin(frame.motion * spec.rateA + spec.phase0);
        const c1y = 0.18 * Math.cos(spec.phase0);
        const c2x = 0.28 + 0.05 * Math.cos(frame.motion * spec.rateB);
        const gain = frame.energy > 0.02 && frame.pointerActive ? 0.22 * frame.energy : 0;
        captureMath(frame, 'flow', [
          'G(q,c) = J(q−c) / (‖q−c‖² + 0.06)',
          'v = 0.18G(q,c₁) − 0.15G(q,c₂)',
          '+ (0.11 cos(φ₀ + f qᵧ), 0.08 sin(g qₓ − φ₀))',
          '+ κ G(q,p) ; dq/dℓ = v/‖v‖'
        ], [['c₁', '('+mathNumber(c1x)+', '+mathNumber(c1y)+')',''], ['c₂', '('+mathNumber(c2x)+', −0.16)',''], ['φ₀', spec.phase0, 'rad'], ['f', spec.freq, ''], ['g', spec.freqB, ''], ['κ', gain, '']]);
      }
      const limitX = field.unit * 0.84;
      const limitY = field.unit * 0.76;
      function march(seed, dir) {
        const pts = [];
        let x = seed.x;
        let y = seed.y;
        const h = field.unit * 0.034 * dir;
        for (let s = 0; s < 32; s += 1) {
          if (Math.abs(x - field.cx) > limitX || Math.abs(y - field.cy) > limitY) break;
          const d1 = flowDir(spec, x, y, frame.motion, frame);
          const d2 = flowDir(spec, x + d1.x * h * 0.5, y + d1.y * h * 0.5, frame.motion, frame);
          deform(frame, x, y);
          pts.push(out.x, out.y);
          x += d2.x * h;
          y += d2.y * h;
          if (s > 12 && Math.hypot(x - seed.x, y - seed.y) < field.unit * 0.035) break;
        }
        return pts;
      }
      for (let line = 0; line < seeds.length; line += 1) {
        const accent = line === nearest;
        const forward = march(seeds[line], 1);
        const back = march(seeds[line], -1);
        if (forward.length + back.length < 4) continue;
        ctx.beginPath();
        ctx.strokeStyle = accent ? frame.theme.signal : frame.theme.ink;
        ctx.lineWidth = accent ? 1 : 0.55;
        let moved = false;
        for (let i = back.length - 2; i >= 0; i -= 2) {
          if (!moved) {
            ctx.moveTo(back[i], back[i + 1]);
            moved = true;
          } else ctx.lineTo(back[i], back[i + 1]);
        }
        for (let i = 0; i < forward.length; i += 2) {
          if (!moved) {
            ctx.moveTo(forward[i], forward[i + 1]);
            moved = true;
          } else ctx.lineTo(forward[i], forward[i + 1]);
        }
        ctx.stroke();
        drawDot(ctx, seeds[line].x, seeds[line].y, accent ? 1.8 : 1.2, accent ? frame.theme.signal : frame.theme.ink);
      }
    }
  };

  function createWaveSpec(rng) {
    const spread = 0.28 + rng() * 0.16;
    return {
      curveCount: 7,
      rateA: MOTION.rateA + rng() * MOTION.rateASpan,
      rateB: MOTION.rateB + rng() * MOTION.rateBSpan,
      rot0: rng() * Math.PI,
      rotDepth: 0.04 + rng() * 0.04,
      phase0: rng() * Math.PI * 2,
      gap: spread,
      waveK: 0.55 + rng() * 0.25,
      cx: (rng() - 0.5) * 0.03,
      cy: (rng() - 0.5) * 0.03,
      aspect: 1
    };
  }

  function drawFringe(ctx, frame, f1x, f1y, f2x, f2y, order, lambda, accent) {
    const mx = (f1x + f2x) * 0.5;
    const my = (f1y + f2y) * 0.5;
    let ax = f2x - f1x;
    let ay = f2y - f1y;
    const separation = Math.hypot(ax, ay) || 1;
    ax /= separation;
    ay /= separation;
    const px = -ay;
    const py = ax;
    const c = separation * 0.5;
    ctx.beginPath();
    ctx.strokeStyle = accent ? frame.theme.signal : frame.theme.ink;
    ctx.lineWidth = accent ? 1 : 0.55;
    ctx.setLineDash([]);
    if (order === 0) {
      const span = field.unit * 0.9;
      for (let s = 0; s <= 32; s += 1) {
        const t = (s / 32) * 2 - 1;
        deform(frame, mx + px * t * span, my + py * t * span);
        if (s === 0) ctx.moveTo(out.x, out.y);
        else ctx.lineTo(out.x, out.y);
      }
      ctx.stroke();
      return;
    }
    const a = Math.abs(order) * lambda * 0.5;
    if (a >= c * 0.92) return;
    const b = Math.sqrt(Math.max(0, c * c - a * a));
    const sign = order > 0 ? 1 : -1;
    const steps = 40;
    let started = false;
    for (let s = 0; s <= steps; s += 1) {
      const u = (s / steps) * 2.2 - 1.1;
      const localX = sign * a * Math.cosh(u);
      const localY = b * Math.sinh(u);
      const x = mx + ax * localX + px * localY;
      const y = my + ay * localX + py * localY;
      if (Math.abs(x - field.cx) > field.unit * 1.02 || Math.abs(y - field.cy) > field.unit * 0.95) {
        if (started) {
          ctx.stroke();
          ctx.beginPath();
          started = false;
        }
        continue;
      }
      deform(frame, x, y);
      if (!started) {
        ctx.moveTo(out.x, out.y);
        started = true;
      } else ctx.lineTo(out.x, out.y);
    }
    if (started) ctx.stroke();
  }

  const wave = {
    id: 'wave',
    family: 'hero',
    createSpec: createWaveSpec,
    draw(ctx, frame) {
      prepareField(frame);
      const spec = frame.spec;
      const axis = spec.rot0 + Math.sin(frame.motion * spec.rateA) * spec.rotDepth;
      const ax = Math.cos(axis);
      const ay = Math.sin(axis);
      const px = -ay;
      const py = ax;
      const shift = Math.sin(frame.motion * spec.rateB) * field.unit * 0.035;
      const f1x = field.cx - ax * field.unit * spec.gap + shift * px;
      const f1y = field.cy - ay * field.unit * spec.gap + shift * py;
      const f2x = field.cx + ax * field.unit * spec.gap - shift * px;
      const f2y = field.cy + ay * field.unit * spec.gap - shift * py;
      const f3x = field.cx + px * field.unit * spec.gap * 0.82 + ax * field.unit * 0.06;
      const f3y = field.cy + py * field.unit * spec.gap * 0.82 + ay * field.unit * 0.06;
      const lambda = field.unit * spec.waveK * 0.2 * (1 + 0.035 * Math.sin(frame.motion * spec.rateB + spec.phase0));
      drawAxes(ctx, frame);
      ctx.save();
      ctx.strokeStyle = frame.theme.graphite;
      ctx.lineWidth = 0.5;
      ctx.setLineDash([2, 4.5]);
      [f1x, f2x, f3x].forEach((sx, index) => {
        const sy = index === 0 ? f1y : (index === 1 ? f2y : f3y);
        for (let ring = 1; ring <= 2; ring += 1) {
          ctx.beginPath();
          ctx.arc(sx, sy, lambda * ring * 0.95, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
      ctx.restore();
      captureMath(frame, 'wave', [
        '|‖q−f₁‖ − ‖q−f₂‖| = |m| λ',
        'a = |m|λ/2 ; b = √(c²−a²)',
        'x = ±a cosh u ; y = b sinh u'
      ], [['λ₁₂', lambda, 'px'], ['λ₂₃', lambda * 0.92, 'px'], ['c₁₂', Math.hypot(f2x-f1x,f2y-f1y)/2, 'px'], ['α', axis, 'rad']]);
      const half = (spec.curveCount - 1) / 2;
      for (let order = -half; order <= half; order += 1) {
        drawFringe(ctx, frame, f1x, f1y, f2x, f2y, order, lambda, order === 0);
      }
      for (let order = -2; order <= 2; order += 1) {
        if (order === 0) continue;
        drawFringe(ctx, frame, f2x, f2y, f3x, f3y, order, lambda * 0.92, false);
      }
      const foci = [[f1x, f1y], [f2x, f2y], [f3x, f3y]];
      let hot = -1;
      if (frame.energy > 0.15 && frame.pointerActive) {
        let best = Infinity;
        for (let i = 0; i < foci.length; i += 1) {
          const d = Math.hypot(foci[i][0] - frame.pointerX, foci[i][1] - frame.pointerY);
          if (d < best) { best = d; hot = i; }
        }
      }
      const anchors = [];
      for (let i = 0; i < foci.length; i += 1) {
        deform(frame, foci[i][0], foci[i][1]);
        anchors.push(out.x, out.y);
        drawDot(ctx, out.x, out.y, i === hot ? 2.3 : (i === 2 ? 1.7 : 2.1), i === hot ? frame.theme.signal : frame.theme.ink);
      }
      ctx.strokeStyle = frame.theme.graphite;
      ctx.lineWidth = 0.5;
      ctx.setLineDash([1.5, 3]);
      ctx.beginPath();
      ctx.moveTo(anchors[0], anchors[1]);
      ctx.lineTo(anchors[2], anchors[3]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  };

  function createChaosSpec(rng) {
    return {
      curveCount: 1,
      rateA: MOTION.rateA + rng() * MOTION.rateASpan,
      rateB: MOTION.rateB + rng() * MOTION.rateBSpan,
      rot0: (rng() - 0.5) * 0.8,
      rotDepth: 0.16 + rng() * 0.1,
      phase0: rng() * Math.PI * 2,
      sigma: 10,
      rho: 28,
      beta: 8 / 3,
      x0: 0.8 + rng() * 0.6,
      y0: 0.6 + rng() * 0.8,
      z0: 20 + rng() * 8,
      cx: 0,
      cy: 0,
      aspect: 1
    };
  }

  function lorenzDeriv(spec, x, y, z, nudge) {
    return [
      spec.sigma * (y - x),
      x * (spec.rho - z) - y + nudge,
      x * y - spec.beta * z
    ];
  }

  function lorenzStep(spec, state, dt, nudge) {
    const x = state[0];
    const y = state[1];
    const z = state[2];
    const k1 = lorenzDeriv(spec, x, y, z, nudge);
    const k2 = lorenzDeriv(spec, x + k1[0] * dt * 0.5, y + k1[1] * dt * 0.5, z + k1[2] * dt * 0.5, nudge);
    const k3 = lorenzDeriv(spec, x + k2[0] * dt * 0.5, y + k2[1] * dt * 0.5, z + k2[2] * dt * 0.5, nudge);
    const k4 = lorenzDeriv(spec, x + k3[0] * dt, y + k3[1] * dt, z + k3[2] * dt, nudge);
    state[0] = x + (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) * (dt / 6);
    state[1] = y + (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) * (dt / 6);
    state[2] = z + (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]) * (dt / 6);
    if (!Number.isFinite(state[0]) || Math.abs(state[0]) > 55 || Math.abs(state[1]) > 55 || state[2] > 80 || state[2] < 0) {
      state[0] = spec.x0;
      state[1] = spec.y0;
      state[2] = spec.z0;
    }
  }

  const chaos = {
    id: 'chaos',
    family: 'hero',
    createSpec: createChaosSpec,
    draw(ctx, frame) {
      prepareField(frame);
      const spec = frame.spec;
      const dt = 0.008;
      const steps = 2200;
      const aim = Math.atan2(frame.pointerY - field.cy, frame.pointerX - field.cx);
      const nudge = frame.pointerActive ? frame.energy * 0.9 * Math.sin(aim) : 0;
      const state = [spec.x0, spec.y0, spec.z0];
      for (let i = 0; i < 700; i += 1) lorenzStep(spec, state, dt, 0);
      const lead = Math.floor((frame.motion * 16) % 200);
      for (let i = 0; i < lead; i += 1) lorenzStep(spec, state, dt, 0);
      const yaw = spec.rot0 + 0.42 + Math.sin(frame.motion * spec.rateA * 0.15) * spec.rotDepth
        + (frame.pointerActive ? Math.sin(aim) * frame.energy * 0.28 : 0);
      const pitch = 0.28 + Math.sin(frame.motion * spec.rateB * 0.11) * 0.04;
      const cyaw = Math.cos(yaw);
      const syaw = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const scale = field.unit * 0.026;
      captureMath(frame, 'chaos', [
        'ẋ = σ(y − x)',
        'ẏ = x(ρ − z) − y + ε',
        'ż = xy − βz'
      ], [['σ', spec.sigma, ''], ['ρ', spec.rho, ''], ['β', spec.beta, ''], ['ε', nudge, ''], ['yaw', yaw, 'rad'], ['pitch', pitch, 'rad']]);
      const pts = new Array(steps * 2);
      for (let i = 0; i < steps; i += 1) {
        lorenzStep(spec, state, dt, nudge);
        const x1 = state[0] * cyaw - state[1] * syaw;
        const y1 = state[0] * syaw + state[1] * cyaw;
        const y2 = y1 * cp - (state[2] - 26) * sp;
        deform(frame, field.cx + x1 * scale, field.cy - y2 * scale);
        pts[i * 2] = out.x;
        pts[i * 2 + 1] = out.y;
      }
      drawAxes(ctx, frame);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.strokeStyle = frame.theme.ink;
      ctx.lineWidth = 0.45;
      ctx.moveTo(pts[0], pts[1]);
      for (let i = 1; i < steps; i += 1) ctx.lineTo(pts[i * 2], pts[i * 2 + 1]);
      ctx.stroke();
      const span = 170;
      const head = Math.floor((frame.motion * 22 + frame.energy * 36) % (steps - span));
      ctx.beginPath();
      ctx.strokeStyle = frame.theme.signal;
      ctx.lineWidth = 1.05;
      ctx.moveTo(pts[head * 2], pts[head * 2 + 1]);
      for (let i = 1; i < span; i += 1) ctx.lineTo(pts[(head + i) * 2], pts[(head + i) * 2 + 1]);
      ctx.stroke();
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
  registerModel('orbital', orbital);
  registerModel('flow', flow);
  registerModel('wave', wave);
  registerModel('chaos', chaos);

  function specForModel(name, key) {
    const model = registry[name];
    if (!model) return null;
    const salt = name === 'harmonic' ? String(key) : name + ':' + key;
    return model.createSpec(mulberry32(hashString(salt)));
  }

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
      impulse: t('hero.input.impulse'),
      harmonic: t('hero.model.harmonic'),
      orbital: t('hero.model.orbital'),
      flow: t('hero.model.flow'),
      wave: t('hero.model.wave'),
      chaos: t('hero.model.chaos'),
      figureHarmonic: t('hero.figure'),
      figureOrbital: t('hero.figure.orbital'),
      figureFlow: t('hero.figure.flow'),
      figureWave: t('hero.figure.wave'),
      figureChaos: t('hero.figure.chaos')
    };
    return dict;
  }

  let active = null;

  function mount(plate, options) {
    if (!plate) throw new Error('Missing geometry plate');
    const settings = options || {};
    const modelName = settings.model || plate.getAttribute('data-geometry-model') || 'harmonic';
    if (!registry[modelName]) throw new Error('Unknown geometry model');
    let shownModel = registry[modelName];
    let outgoing = null;
    let fade = 1;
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
    const caption = nodes.querySelector('.hero-caption');
    const explanation = nodes.querySelector('[data-geometry-description]');
    const formula = nodes.querySelector('[data-geometry-formula]');
    const parameters = nodes.querySelector('[data-geometry-parameters]');
    const perturbation = nodes.querySelector('[data-geometry-perturbation]');
    const measured = nodes.querySelector('[data-geometry-measured]');
    let lastMath = -Infinity;
    let mathId = '';
    const choiceButtons = nodes.querySelectorAll('[data-geometry-choice]');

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
    const quality = { maxCurves: 28, samples: 110, dprCap: 2 };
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
        quality.maxCurves = 20;
        quality.samples = 84;
        quality.dprCap = 1.5;
      } else if (width < 1100 || cores <= 4 || memory <= 4) {
        quality.maxCurves = 24;
        quality.samples = 96;
        quality.dprCap = 1.75;
      } else {
        quality.maxCurves = 28;
        quality.samples = 110;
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
      if (outgoing && fade < 0.985) {
        ctx.save();
        ctx.globalAlpha = 1 - fade;
        paintModel(outgoing);
        ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha = outgoing && fade < 0.985 ? fade : 1;
      paintModel(shownModel);
      ctx.restore();
    }

    function paintModel(model) {
      const key = todayKey || utcKey(new Date());
      const prevKey = utcKey(shiftUtcDays(new Date(), -1));
      if (model.id === 'harmonic') {
        env.spec = spec;
        env.previous = previous;
        env.blend = blend;
      } else {
        env.spec = specForModel(model.id, key);
        env.previous = specForModel(model.id, prevKey);
        env.blend = 1;
      }
      const now = performance.now();
      const readMath = model === shownModel && formula && (mathId !== model.id || now - lastMath >= 125);
      env.mathReadout = readMath ? {} : null;
      model.draw(ctx, env);
      if (readMath && env.mathReadout.id) {
        const m = env.mathReadout;
        lastMath = now;
        if (mathId !== m.id) formula.textContent = m.equations.join('\n');
        mathId = m.id;
        if (parameters) parameters.textContent = m.parameters.map(([key,value,unit]) =>
          key + ' = ' + (typeof value === 'number' ? mathNumber(value) : value) + (unit ? ' ' + unit : '')
        ).join('   ·   ');
        if (perturbation) perturbation.textContent =
          'A = ' + mathNumber(m.push) + ' px  ·  σᴅ = ' + mathNumber(m.sigma) + ' px\n' +
          'p = (' + mathNumber(m.pointerX) + ', ' + mathNumber(m.pointerY) + ') px\n' +
          'N = ' + m.rings + '  ·  R = ' + mathNumber(m.ringRadius) + ' px  ·  B = ' + mathNumber(m.ringAmplitude) + ' px';
        if (measured) measured.textContent = 'max ‖Δq‖ = ' + mathNumber(m.peak) + ' px';
      }
      env.mathReadout = null;
    }

    function step(dt, nowMs) {
      ensureSpecs(nowMs);
      const moving = engaged() && pointer.inside && pointer.kind !== 'touch' && nowMs - lastPointerT < 140;
      if (!moving) speedEma = stepToward(speedEma, 0, dt, 7);
      const target = moving ? 1 - Math.exp(-speedEma / FORCE.speed) : 0;
      energy = stepToward(energy, target, dt, target > energy ? 7.5 : 2.15);
      presence = stepToward(presence, moving ? 1 : 0, dt, moving ? 6 : 3.2);
      impulses.step(dt);
      if (fade < 1) fade = stepToward(fade, 1, dt, 2.8);
      if (fade > 0.985) {
        fade = 1;
        outgoing = null;
      }
    }

    function quiet() {
      return !engaged() && fade >= 1 && energy < 0.002 && presence < 0.002 && !impulses.any();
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
      lastMath = -Infinity;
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
        if (playIcon) {
          if (on) playIcon.setAttribute('hidden', '');
          else playIcon.removeAttribute('hidden');
        }
        if (pauseIcon) {
          if (on) pauseIcon.removeAttribute('hidden');
          else pauseIcon.setAttribute('hidden', '');
        }
      }
      if (resetBtn) resetBtn.setAttribute('aria-label', words.resetLabel);
      const figureKey = shownModel.id === 'orbital' ? words.figureOrbital
        : shownModel.id === 'flow' ? words.figureFlow
          : shownModel.id === 'wave' ? words.figureWave
            : shownModel.id === 'chaos' ? words.figureChaos
              : words.figureHarmonic;
      if (caption) caption.textContent = figureKey;
      if (explanation) {
        const descriptions = {
          harmonic: t('hero.explain.harmonic'), orbital: t('hero.explain.orbital'),
          flow: t('hero.explain.flow'), wave: t('hero.explain.wave'), chaos: t('hero.explain.chaos')
        };
        explanation.textContent = descriptions[shownModel.id] || descriptions.harmonic;
      }
      if (choiceButtons && choiceButtons.length) {
        for (let i = 0; i < choiceButtons.length; i += 1) {
          const button = choiceButtons[i];
          const selected = button.getAttribute('data-geometry-choice') === shownModel.id;
          button.setAttribute('aria-pressed', String(selected));
        }
      }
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
          curves: spec ? (shownModel.id === 'harmonic' ? 24 : specForModel(shownModel.id, todayKey).curveCount) : 0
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
    if (choiceButtons && choiceButtons.length) {
      for (let i = 0; i < choiceButtons.length; i += 1) {
        const button = choiceButtons[i];
        listen(button, 'click', () => setModel(button.getAttribute('data-geometry-choice')));
      }
    }

    function setModel(name) {
      const next = registry[name];
      if (!next || (next === shownModel && fade >= 1)) return;
      if (!engaged()) {
        outgoing = null;
        shownModel = next;
        fade = 1;
      } else if (next !== shownModel) {
        outgoing = fade < 1 && outgoing ? outgoing : shownModel;
        shownModel = next;
        fade = 0;
        start();
      }
      plate.setAttribute('data-geometry-model', next.id);
      lastMath = -Infinity;
      syncLabels();
      render();
    }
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
    version: '4.2.1',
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
    specForModel,
    mixRadius,
    models: registry,
    registerModel,
    mount,
    syncLabels,
    reserved: ['phyllotaxis', 'convergence', 'transition']
  };
})(window);
