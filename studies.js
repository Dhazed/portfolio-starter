// Generative studies for the discipline index. Thin monochrome strokes, one orange accent.
(function (root) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const n = (value) => Number(value).toFixed(2);

  function svgEl(name, attrs) {
    const node = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  function rootSvg(cls) {
    return svgEl('svg', {
      viewBox: '0 0 520 400',
      class: cls,
      'aria-hidden': 'true',
      focusable: 'false'
    });
  }

  function path(d, cls) {
    const node = svgEl('path', {d, class: cls});
    if (cls.indexOf('draw') !== -1) node.setAttribute('pathLength', '1');
    return node;
  }

  function circle(cx, cy, r, cls) {
    return svgEl('circle', {cx: n(cx), cy: n(cy), r: n(r), class: cls});
  }

  function svgText(x, y, value) {
    const node = svgEl('text', {x: n(x), y: n(y)});
    node.textContent = value;
    return node;
  }

  // Equal chords on a circle. Their envelope is an inner circle of radius R * cos(alpha / 2).
  function chordField(cx, cy, radius, steps, caustic) {
    const alpha = 2 * Math.acos(caustic);
    let d = '';
    for (let i = 0; i < steps; i += 1) {
      const a1 = (i / steps) * Math.PI * 2;
      const a2 = a1 + alpha;
      d += `M${n(cx + radius * Math.cos(a1))} ${n(cy + radius * Math.sin(a1))}`;
      d += `L${n(cx + radius * Math.cos(a2))} ${n(cy + radius * Math.sin(a2))}`;
    }
    return d;
  }

  function parametricPath(steps, pointAt) {
    let d = '';
    for (let i = 0; i <= steps; i += 1) {
      const p = pointAt((i / steps) * Math.PI * 2);
      d += `${i ? 'L' : 'M'}${n(p[0])} ${n(p[1])}`;
    }
    return d;
  }

  // Hypocycloid traced by a circle of radius R/k rolling inside a circle of radius R.
  function hypocycloid(cx, cy, radius, cusps, rot) {
    const r = radius / cusps;
    const cos = Math.cos(rot);
    const sin = Math.sin(rot);
    return parametricPath(cusps * 160, (t) => {
      const x = (radius - r) * Math.cos(t) + r * Math.cos(((radius - r) / r) * t);
      const y = (radius - r) * Math.sin(t) - r * Math.sin(((radius - r) / r) * t);
      return [cx + x * cos - y * sin, cy + x * sin + y * cos];
    });
  }

  function parametric() {
    const svg = rootSvg('study study-parametric');
    svg.append(path(chordField(260, 200, 156, 148, 0.32), 'ink draw'), circle(260, 200, 4.25, 'datum'));
    return svg;
  }

  function wave(y, amp, phase, x0, x1) {
    let d = '';
    const span = x1 - x0;
    for (let x = x0; x <= x1; x += 3) {
      const t = (x - x0) / span;
      const yy = y + amp * Math.sin(t * Math.PI * 2.15 + phase);
      d += `${d ? 'L' : 'M'}${n(x)} ${n(yy)}`;
    }
    return d;
  }

  function signal() {
    const svg = rootSvg('study study-signal');
    const count = 16;
    const x0 = 28;
    const x1 = 492;
    const y0 = 30;
    const y1 = 370;
    const orange = 11;
    let black = '';
    let accent = '';
    for (let i = 0; i < count; i += 1) {
      const y = y0 + ((y1 - y0) * i) / (count - 1);
      const d = wave(y, 7.2, i * 0.55, x0, x1);
      if (i === orange) accent = d;
      else black += d;
    }
    svg.append(path(black, 'ink draw'), path(accent, 'signal draw draw-late'));
    return svg;
  }

  function field() {
    const svg = rootSvg('study study-field');
    const cols = 11;
    const rows = 8;
    const group = svgEl('g', {class: 'field-dots'});
    const dots = [];
    for (let j = 0; j < rows; j += 1) {
      for (let i = 0; i < cols; i += 1) {
        const x = 42 + i * (436 / (cols - 1));
        const y = 36 + j * (328 / (rows - 1));
        const a = Math.sin(i * 1.35 + 0.4) * Math.cos(j * 1.1);
        const b = Math.sin(i * 0.55 + j * 1.7);
        const c = Math.cos(i * 2.15 - j * 0.45);
        const v = a * 0.5 + b * 0.35 + c * 0.28;
        const t = Math.min(1, Math.max(0, (v + 1.13) / 2.26));
        dots.push({x, y, r: 1.15 + Math.pow(t, 1.2) * 6.35, i, j});
      }
    }
    let accent = dots[0];
    let best = Infinity;
    dots.forEach((dot) => {
      if (dot.j < 4 || dot.j > 6 || dot.i < 3 || dot.i > 7) return;
      const score = Math.abs(dot.r - 2.35) + Math.abs(dot.i - 5) * 0.2 + Math.abs(dot.j - 5) * 0.2;
      if (score < best) {
        best = score;
        accent = dot;
      }
    });
    dots.forEach((dot) => group.append(circle(dot.x, dot.y, dot.r, dot === accent ? 'datum' : 'dot')));
    svg.append(group);
    return svg;
  }

  function squarePoints(cx, cy, size, rot) {
    const half = size / 2;
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    return [[-half, -half], [half, -half], [half, half], [-half, half]].map(([x, y]) => [
      cx + x * c - y * s,
      cy + x * s + y * c
    ]);
  }

  function recursive() {
    const svg = rootSvg('study study-recursive');
    const cx = 260;
    const cy = 200;
    const steps = 13;
    let size = 250;
    let rot = 0.1;
    let black = '';
    let accent = '';
    for (let i = 0; i < steps; i += 1) {
      const pts = squarePoints(cx, cy, size, rot);
      const highlight = i > 1 && i < steps - 2;
      for (let edge = 0; edge < 4; edge += 1) {
        const a = pts[edge];
        const b = pts[(edge + 1) % 4];
        const seg = `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`;
        if (highlight && edge === 1) accent += seg;
        else black += seg;
      }
      size *= 0.845;
      rot += 0.155;
    }
    svg.append(path(black, 'ink draw'), path(accent, 'signal draw draw-late'));
    return svg;
  }

  // Recursive clock division: each row doubles the frequency of the row above.
  function squareWave(x0, x1, y, period, amp) {
    let x = x0;
    let high = false;
    let d = `M${n(x0)} ${n(y + amp)}`;
    while (x < x1 - 0.01) {
      const next = Math.min(x + period / 2, x1);
      d += `H${n(next)}`;
      x = next;
      if (x < x1 - 0.01) {
        high = !high;
        d += `V${n(high ? y - amp : y + amp)}`;
      }
    }
    return d;
  }

  function clock() {
    const svg = rootSvg('study study-clock');
    const rows = [
      {label: 'f', cycles: 1},
      {label: '2f', cycles: 2},
      {label: '4f', cycles: 4},
      {label: '8f', cycles: 8}
    ];
    const x0 = 86;
    const x1 = 494;
    const width = x1 - x0;
    const yStart = 86;
    const rowGap = 70;
    const amp = 14;
    let black = '';
    rows.forEach((row, index) => {
      const y = yStart + index * rowGap;
      const period = width / row.cycles;
      black += squareWave(x0, x1, y, period, amp);
      svg.append(svgText(18, y + 4, row.label));
    });
    const ticks = [];
    const tickY = yStart + 3 * rowGap + amp + 26;
    for (let k = 0; k <= 8; k += 1) {
      const x = x0 + (width * k) / 8;
      const tall = k % 2 === 0;
      ticks.push(`M${n(x)} ${n(tickY)}V${n(tickY + (tall ? 10 : 6))}`);
    }
    const period = width / 4;
    const y = yStart + 2 * rowGap;
    const x = x0 + period * 1.5;
    const accent = `M${n(x)} ${n(y + amp)}V${n(y - amp)}H${n(Math.min(x1, x + period / 2))}`;
    svg.append(path(ticks.join(''), 'quiet'), path(black, 'ink draw'), path(accent, 'signal draw draw-late'));
    return svg;
  }

  // Hero plate. The chord field and the curve share one circle: the caustic is the
  // envelope of the chords, and one astroid is inscribed in that envelope.
  // Chords are sampled sparsely so the envelope stays readable.
  // The orange curve is the deltoid (R / r = 3).
  function hero() {
    const svg = svgEl('svg', {
      viewBox: '0 0 700 700',
      class: 'study hero-study',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    const cx = 350;
    const cy = 348;
    const radius = 286;
    const caustic = 0.8;
    const envelope = radius * caustic;
    const curveR = envelope * 0.96;
    const arm = 16;
    const frame = radius + 30;
    const x0 = cx - frame;
    const y0 = cy - frame;
    const x1 = cx + frame;
    const y1 = cy + frame;
    const marks = [
      `M${n(x0)} ${n(y0 + arm)}V${n(y0)}H${n(x0 + arm)}`,
      `M${n(x1 - arm)} ${n(y0)}H${n(x1)}V${n(y0 + arm)}`,
      `M${n(x0)} ${n(y1 - arm)}V${n(y1)}H${n(x0 + arm)}`,
      `M${n(x1 - arm)} ${n(y1)}H${n(x1)}V${n(y1 - arm)}`
    ].join('');
    let ticks = '';
    for (let i = 0; i < 24; i += 1) {
      const a = (i / 24) * Math.PI * 2;
      const inner = radius + 8;
      const outer = radius + (i % 6 === 0 ? 22 : 14);
      ticks += `M${n(cx + inner * Math.cos(a))} ${n(cy + inner * Math.sin(a))}`;
      ticks += `L${n(cx + outer * Math.cos(a))} ${n(cy + outer * Math.sin(a))}`;
    }
    const reach = radius + 48;
    const axes = `M${n(cx - reach)} ${n(cy)}H${n(cx + reach)}M${n(cx)} ${n(cy - reach)}V${n(cy + reach)}`;
    const still = svgEl('g', {class: 'layer layer-still'});
    still.append(
      path(marks, 'quiet'),
      path(ticks, 'quiet'),
      path(axes, 'quiet'),
      circle(cx, cy, radius, 'quiet'),
      circle(cx, cy, envelope, 'quiet')
    );
    const chords = svgEl('g', {class: 'layer layer-chords'});
    chords.append(path(chordField(cx, cy, radius, 32, caustic), 'ink draw'));
    const curves = svgEl('g', {class: 'layer layer-curves'});
    curves.append(path(hypocycloid(cx, cy, curveR, 4, 0), 'ink draw draw-late'));
    const accent = svgEl('g', {class: 'layer layer-accent'});
    accent.append(path(hypocycloid(cx, cy, curveR * 0.84, 3, Math.PI / 6), 'signal draw draw-late'));
    const anchor = svgEl('g', {class: 'layer layer-still'});
    anchor.append(svgEl('rect', {
      x: n(cx - 5),
      y: n(cy - 5),
      width: '10',
      height: '10',
      class: 'datum'
    }));
    svg.append(still, chords, curves, accent, anchor);
    return svg;
  }

  function plateSvg(name, w, h) {
    return svgEl('svg', {
      viewBox: `0 0 ${w} ${h}`,
      class: `study study-project study-${name}`,
      'aria-hidden': 'true',
      focusable: 'false'
    });
  }

  function rectPath(x, y, w, h) {
    return `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
  }

  function cornerMarks(x0, y0, x1, y1, arm) {
    return [
      `M${n(x0)} ${n(y0 + arm)}V${n(y0)}H${n(x0 + arm)}`,
      `M${n(x1 - arm)} ${n(y0)}H${n(x1)}V${n(y0 + arm)}`,
      `M${n(x0)} ${n(y1 - arm)}V${n(y1)}H${n(x0 + arm)}`,
      `M${n(x1 - arm)} ${n(y1)}H${n(x1)}V${n(y1 - arm)}`
    ].join('');
  }

  // Configurable modules crossed by one active workflow.
  function identityPlate() {
    const svg = plateSvg('identity', 880, 560);
    const marks = cornerMarks(28, 24, 852, 536, 16);
    const guides = 'M300 24V536M620 24V536';
    const record = rectPath(64, 72, 196, 416);
    let fields = '';
    for (let i = 0; i < 5; i += 1) {
      const y = 148 + i * 64;
      fields += `M${n(92)} ${n(y)}H${n(232)}`;
    }
    let matrix = '';
    for (let row = 0; row < 2; row += 1) {
      for (let col = 0; col < 2; col += 1) {
        matrix += rectPath(332 + col * 132, 88 + row * 148, 112, 128);
      }
    }
    const active = rectPath(464, 236, 112, 128);
    let gates = '';
    [88, 236, 384].forEach((y) => {gates += rectPath(668, y, 140, 88);});
    const spine = `M${n(738)} ${n(176)}V${n(236)}M${n(738)} ${n(324)}V${n(384)}`;
    const route = `M${n(260)} ${n(280)}H${n(668)}`;
    svg.append(
      path(marks + guides, 'quiet'),
      path(record + fields + matrix + gates + spine, 'ink draw'),
      path(route + active, 'signal draw draw-late'),
      svgText(76, 108, '01'),
      svgText(344, 124, '02'),
      svgText(684, 124, '03')
    );
    svg.append(svgEl('rect', {x: n(512), y: n(292), width: '16', height: '16', class: 'datum'}));
    return svg;
  }

  // Plant cells on a measured grid, with one live channel on the bus.
  function industryPlate() {
    const svg = plateSvg('industry', 860, 540);
    const cols = 4;
    const rows = 3;
    const cw = 156;
    const ch = 92;
    const x0 = 48;
    const y0 = 36;
    const gx = 32;
    const gy = 22;
    const activeCol = 1;
    const activeRow = 2;
    let cells = '';
    let drops = '';
    for (let j = 0; j < rows; j += 1) {
      for (let i = 0; i < cols; i += 1) {
        const x = x0 + i * (cw + gx);
        const y = y0 + j * (ch + gy);
        if (!(i === activeCol && j === activeRow)) cells += rectPath(x, y, cw, ch);
      }
    }
    const activeX = x0 + activeCol * (cw + gx);
    const activeY = y0 + activeRow * (ch + gy);
    const busY = 456;
    for (let i = 0; i < cols; i += 1) {
      const cx = x0 + i * (cw + gx) + cw / 2;
      const top = y0 + rows * ch + (rows - 1) * gy;
      if (i !== activeCol) drops += `M${n(cx)} ${n(top)}V${n(busY)}`;
    }
    const liveX = activeX + cw / 2;
    const bus = `M${n(36)} ${n(busY)}H${n(824)}`;
    const live = `M${n(liveX)} ${n(activeY + ch)}V${n(busY)}M${n(liveX - 70)} ${n(busY)}H${n(liveX + 70)}`;
    svg.append(
      path(bus + drops, 'quiet'),
      path(cells, 'ink draw'),
      path(rectPath(activeX, activeY, cw, ch) + live, 'signal draw draw-late')
    );
    for (let i = 0; i < cols; i += 1) {
      const label = svgText(x0 + i * (cw + gx) + cw / 2, busY + 36, String(i + 1).padStart(2, '0'));
      label.setAttribute('text-anchor', 'middle');
      svg.append(label);
    }
    svg.append(svgEl('rect', {
      x: n(activeX + cw / 2 - 7),
      y: n(activeY + ch / 2 - 7),
      width: '14',
      height: '14',
      class: 'datum'
    }));
    return svg;
  }

  // Two surfaces and the bridge between them. Geometry only — no interface chrome.
  function mobilePlate() {
    const svg = plateSvg('mobile', 500, 620);
    const left = rectPath(28, 20, 188, 576);
    const right = rectPath(276, 56, 188, 508);
    let bars = '';
    let x = 52;
    [12, 9, 15, 8, 14, 10, 13, 9, 16, 11].forEach((gap) => {
      bars += `M${n(x)} ${n(64)}V${n(248)}M${n(x)} ${n(332)}V${n(548)}`;
      x += gap;
    });
    const dial = `M${n(370)} ${n(196)}m-48 0a48 48 0 1 0 96 0a48 48 0 1 0 -96 0`;
    const cross = `M${n(370)} ${n(136)}V${n(256)}M${n(310)} ${n(196)}H${n(430)}`;
    const route = `M${n(312)} ${n(330)}H${n(428)}V${n(404)}H${n(324)}V${n(492)}H${n(428)}`;
    const bridge = `M${n(216)} ${n(290)}H${n(276)}`;
    svg.append(
      path(left + right + bars + dial + cross + route, 'ink draw'),
      path(bridge, 'signal draw draw-late'),
      svgEl('rect', {x: n(238), y: n(282), width: '16', height: '16', class: 'datum'})
    );
    return svg;
  }

  // Two parties, a message crossing the gap, and an appointment on the dial.
  function healthPlate() {
    const svg = plateSvg('health', 860, 500);
    const clinic = rectPath(40, 36, 300, 420);
    const patient = rectPath(530, 92, 286, 308);
    const cx = 190;
    const cy = 230;
    const radius = 78;
    let ticks = '';
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const inner = radius + 8;
      const outer = radius + (i % 3 === 0 ? 22 : 14);
      ticks += `M${n(cx + inner * Math.cos(a))} ${n(cy + inner * Math.sin(a))}`;
      ticks += `L${n(cx + outer * Math.cos(a))} ${n(cy + outer * Math.sin(a))}`;
    }
    const dial = `M${n(cx - radius)} ${n(cy)}a${n(radius)} ${n(radius)} 0 1 0 ${n(radius * 2)} 0a${n(radius)} ${n(radius)} 0 1 0 ${n(-radius * 2)} 0`;
    let notes = '';
    [140, 188, 236].forEach((y, index) => {
      notes += `M${n(574)} ${n(y)}H${n(574 + 180 - index * 28)}`;
    });
    let packets = '';
    [[352, 150, 150], [372, 214, 128], [360, 278, 146], [384, 342, 112]].forEach(([x, y, w]) => {
      packets += `M${n(x)} ${n(y)}H${n(x + w)}`;
    });
    const mark = (2 / 12) * Math.PI * 2 - Math.PI / 2;
    const accent = `M${n(cx + (radius + 8) * Math.cos(mark))} ${n(cy + (radius + 8) * Math.sin(mark))}`;
    const accentLine = `${accent}L${n(cx + (radius + 26) * Math.cos(mark))} ${n(cy + (radius + 26) * Math.sin(mark))}M${n(348)} ${n(246)}H${n(530)}`;
    svg.append(
      path(ticks + packets, 'quiet'),
      path(clinic + patient + dial + notes, 'ink draw'),
      path(accentLine, 'signal draw draw-late'),
      svgEl('rect', {x: n(cx - 6), y: n(cy - 6), width: '12', height: '12', class: 'datum'})
    );
    return svg;
  }

  // A strip of frames and the scene cuts that split it.
  function videoPlate() {
    const svg = plateSvg('video', 900, 460);
    const count = 8;
    const fw = 86;
    const fh = 148;
    const gap = 16;
    const x0 = 40;
    const y0 = 48;
    let frames = '';
    const cuts = [];
    for (let i = 0; i < count; i += 1) {
      const x = x0 + i * (fw + gap);
      frames += rectPath(x, y0, fw, fh);
      if (i === 2 || i === 5) cuts.push(x + fw + gap / 2);
    }
    const baseY = 292;
    const axis = `M${n(x0)} ${n(baseY)}H${n(x0 + count * fw + (count - 1) * gap)}`;
    let ticks = '';
    for (let i = 0; i <= count; i += 1) {
      const x = x0 + i * (fw + gap) - (i === count ? gap : 0);
      ticks += `M${n(i === 0 ? x0 : x0 + i * (fw + gap) - gap / 2)} ${n(baseY)}v${n(i % 2 === 0 ? 12 : 7)}`;
    }
    const spikes = cuts.map((x) => `M${n(x)} ${n(y0 - 16)}V${n(baseY)}M${n(x - 36)} ${n(baseY)}L${n(x)} ${n(baseY - 86)}L${n(x + 36)} ${n(baseY)}`).join('');
    svg.append(
      path(axis + ticks, 'quiet'),
      path(frames, 'ink draw'),
      path(spikes, 'signal draw draw-late'),
      svgText(x0, 430, 't'),
      svgText(820, 430, 't′')
    );
    return svg;
  }

  // A sparse network and the waveform it generates.
  function aiPlate() {
    const svg = plateSvg('ai', 880, 480);
    const columns = [
      {x: 100, ys: [120, 240, 360]},
      {x: 320, ys: [80, 180, 280, 380]},
      {x: 540, ys: [140, 250, 360]}
    ];
    const nearest = (y, ys, k) => ys
      .map((ty, index) => ({ty, index, d: Math.abs(ty - y)}))
      .sort((a, b) => a.d - b.d || a.index - b.index)
      .slice(0, k);
    let edges = '';
    for (let c = 0; c < columns.length - 1; c += 1) {
      columns[c].ys.forEach((y) => {
        nearest(y, columns[c + 1].ys, 2).forEach((target) => {
          edges += `M${n(columns[c].x)} ${n(y)}L${n(columns[c + 1].x)} ${n(target.ty)}`;
        });
      });
    }
    const route = [
      [100, 240],
      [320, 180],
      [540, 250],
      [660, 250]
    ];
    let accent = '';
    route.forEach((point, index) => {
      accent += `${index ? 'L' : 'M'}${n(point[0])} ${n(point[1])}`;
    });
    const pulse = `M${n(660)} ${n(268)}V${n(232)}H${n(708)}V${n(268)}H${n(756)}V${n(232)}H${n(804)}`;
    const axis = `M${n(640)} ${n(250)}H${n(840)}`;
    svg.append(path(edges + axis, 'quiet'), path(pulse, 'ink draw'));
    svg.append(path(accent, 'signal draw draw-late'));
    columns.forEach((column, colIndex) => {
      column.ys.forEach((y) => {
        const onRoute = route.some((point) => point[0] === column.x && point[1] === y);
        svg.append(circle(column.x, y, onRoute ? 7 : 5.5, onRoute ? 'datum' : 'dot'));
        if (colIndex === 0 && y === 120) svg.append(svgText(column.x - 28, 64, 'in'));
      });
    });
    svg.append(svgText(792, 64, 'out'));
    return svg;
  }


  function infrastructurePlate(){const svg=plateSvg('infrastructure',880,480);const layers=[['UI / ANGULAR','SSR · UX'],['APPLICATION','STRAPI · NODE'],['DATA & MAIL','MONGO · POSTFIX'],['SYSTEM SERVICES','NGINX · DOVECOT'],['HOST','DEBIAN · VPS']];layers.forEach((v,i)=>{const y=35+i*82;svg.append(path('M100 '+y+'H780V'+(y+62)+'H100Z','ink'),svgText(125,y+25,v[0]),svgText(125,y+46,v[1]));});svg.append(path('M720 66V394','signal'),path('M714 386L720 394L726 386','ink'));return svg;}
  function energyPlate(){const svg=plateSvg('energy',880,480);svg.append(path('M295 45H585V125H295ZM440 125V195H115M440 195H765','ink'),svgText(330,93,'CONTROL / LIMIT'));let links='';for(let i=0;i<4;i++){const x=115+i*216;svg.append(path('M'+(x-60)+' 260H'+(x+60)+'V385H'+(x-60)+'Z','ink'),circle(x,320,28,'ink'),circle(x-9,320,3,'dot'),circle(x+9,320,3,'dot'),svgText(x-40,422,'OUTLET 0'+(i+1)));links+='M'+x+' 195V260';}svg.append(path(links,'signal'));return svg;}
  function systemPlate(id,labels){const svg=plateSvg(id,880,480);let links='';labels.forEach((v,i)=>{const x=50+i*275;svg.append(path('M'+x+' 145H'+(x+230)+'V335H'+x+'Z','ink'),svgText(x+18,245,v));if(i<2)links+='M'+(x+230)+' 240H'+(x+275);});svg.append(path(links,'signal'));return svg;}

  // Domain-specific visual explanations. All values and layouts are illustrative.
  function annotation(svg,x,y,text,kind='small'){const node=svgText(x,y,text);node.setAttribute('class','plate-'+kind);svg.append(node);return node;}
  function outline(svg,x,y,w,h,kind='panel'){svg.append(svgEl('rect',{x,y,width:w,height:h,rx:kind==='panel'?4:0,class:'plate-'+kind}));}
  function hardwareSymbol(svg,x,y,kind){
    if(kind==='M'){svg.append(svgEl('rect',{x:x-43,y:y-25,width:70,height:50,rx:9,class:'plate-panel'}),svgEl('circle',{cx:x+27,cy:y,r:25,class:'plate-panel'}),svgEl('path',{d:'M'+(x-28)+' '+(y-20)+'v40M'+(x-14)+' '+(y-20)+'v40M'+x+' '+(y-20)+'v40M'+(x+52)+' '+y+'h18',class:'ink'}));}
    else if(kind==='S'){svg.append(svgEl('circle',{cx:x,cy:y,r:24,class:'plate-panel'}),svgEl('path',{d:'M'+(x-14)+' '+(y+12)+'l8 -16 8 8 10 -16',class:'ink'}));}
    else{svg.append(svgEl('path',{d:'M'+(x-34)+' '+(y-22)+'L'+(x+34)+' '+(y+22)+'V'+(y-22)+'L'+(x-34)+' '+(y+22)+'ZM'+x+' '+(y-27)+'V'+(y-40),class:'ink'}));}
  }
  function infrastructureEditorial(){
    const s=plateSvg('infrastructure',880,480);
    annotation(s,35,27,'01 / SERVICE TOPOLOGY','heading');annotation(s,620,27,'CONCEPTUAL MODEL');
    outline(s,25,48,830,405,'boundary');
    annotation(s,45,73,'DEBIAN / VPS');
    outline(s,52,98,170,80);annotation(s,67,124,'REQUESTS','heading');annotation(s,67,145,'HTTP / SMTP / IMAP');
    outline(s,274,91,224,91);annotation(s,291,119,'NGINX','heading');annotation(s,291,143,'Reverse proxy / web');
    outline(s,274,221,224,85);annotation(s,291,249,'POSTFIX','heading');annotation(s,291,271,'SMTP delivery');
    outline(s,274,338,224,80);annotation(s,291,366,'DOVECOT','heading');annotation(s,291,388,'Mailbox access');
    outline(s,561,91,265,90);annotation(s,577,119,'ANGULAR / SSR','heading');annotation(s,577,143,'Custom interface');
    outline(s,561,221,265,85);annotation(s,577,249,'STRAPI / NODE','heading');annotation(s,577,271,'Application services');
    outline(s,561,338,124,80);annotation(s,573,366,'MONGODB','heading');annotation(s,573,388,'Persistence');
    outline(s,703,338,123,80);annotation(s,715,366,'LINUX','heading');annotation(s,715,388,'Users / mail');
    s.append(path('M222 138H247V263H274M247 263V378H274M498 378H540V430H765V418M694 306V322H623V338','ink'),path('M222 138H274M498 136H561M694 181V221M498 263H520V320H765V338','signal'));
    for(const [x,y] of [[247,138],[247,263],[694,221],[765,338]])s.append(circle(x,y,4,'datum'));
    return s;
  }
  function industrialEditorial(){
    const s=plateSvg('industry',880,480);
    outline(s,25,42,830,390);s.append(path('M25 92H855M210 92V432M638 92V432','ink'));
    annotation(s,43,71,'DVCI / VIRTUAL LINE','heading');annotation(s,684,71,'EDIT MODE');
    annotation(s,44,118,'COMPONENTS','heading');
    const names=['Motor','Sensor','Valve'];['M','S','V'].forEach((kind,i)=>{const y=178+i*90;hardwareSymbol(s,95,y,kind);annotation(s,140,y+4,names[i]);});
    annotation(s,227,118,'LINE 01 / CONFIGURATION','heading');
    for(let i=0;i<5;i++)s.append(path('M230 '+(151+i*55)+'H620','quiet'));
    for(let i=0;i<8;i++)s.append(path('M'+(235+i*55)+' 151V395','quiet'));
    [[290,225,'M','M01'],[446,225,'S','S01'],[554,225,'V','V01']].forEach(([x,y,kind,name],i)=>{outline(s,x-52,y-50,104,101,i===1?'selected':'panel');hardwareSymbol(s,x,y,kind);annotation(s,x-26,y+43,name,'heading');});
    s.append(path('M342 225H394M498 225H502M446 277V335H579','signal'),path('M240 335H620','ink'));
    annotation(s,240,359,'OPC UA / NODE BINDINGS');s.append(circle(579,335,5,'datum'));
    annotation(s,655,119,'PROPERTIES','heading');['Component: Sensor','Node: ns=2;s=S01','State: RUN','Visibility: true'].forEach((line,i)=>{outline(s,656,138+i*57,183,43);annotation(s,666,164+i*57,line);});
    annotation(s,656,397,'SYNTHETIC STATE');return s;
  }
  function mobileEditorial(){
    const s=plateSvg('mobile',880,480);
    annotation(s,35,26,'03 / HYBRID APPLICATION','heading');annotation(s,624,26,'PERMISSION FLOW');
    outline(s,42,52,796,76);annotation(s,62,81,'SHARED UI / ANGULAR · IONIC','heading');annotation(s,62,105,'Application state / consent flow');
    outline(s,42,158,796,55,'selected');annotation(s,62,190,'CORDOVA / NATIVE PLUGIN BRIDGE','heading');
    ['ANDROID','iOS'].forEach((name,i)=>{const x=42+i*416;outline(s,x,257,380,162);annotation(s,x+16,284,name,'heading');['Camera / sensors','Permission status','Native settings'].forEach((label,j)=>{outline(s,x+16,298+j*34,348,27);annotation(s,x+26,316+j*34,label);});});
    s.append(path('M440 128V158M440 213V235H232V257M440 235H648V257','signal'),path('M232 419V449H648V419','ink'));
    annotation(s,319,469,'PLATFORM BEHAVIOR / DIFFERENT CONSTRAINTS');return s;
  }
  function energyEditorial(){
    const s=plateSvg('energy',880,480);
    annotation(s,35,27,'04 / LOAD SHEDDING MODEL','heading');annotation(s,646,27,'SYNTHETIC VALUES');
    outline(s,32,55,816,91);annotation(s,50,84,'CONTROLLER','heading');annotation(s,50,109,'Power limit / priority rules');annotation(s,560,91,'3000 W','metric');annotation(s,560,120,'CONFIGURED THRESHOLD');
    s.append(path('M440 146V176H127M440 176H752','ink'));
    const watts=[1800,1200,450,200];const names=['HEATER','APPLIANCE','COMPUTER','LIGHTING'];
    watts.forEach((value,i)=>{const x=32+i*207;outline(s,x,205,195,166,i===0?'boundary':'panel');annotation(s,x+15,232,'OUTLET 0'+(i+1),'heading');annotation(s,x+15,255,names[i]);annotation(s,x+15,295,(i===0?0:value)+' W','metric');outline(s,x+15,315,165,10,'boundary');if(i!==0)outline(s,x+15,315,165*value/1800,10,'bar');annotation(s,x+15,352,i===0?'DISCONNECTED':'CONNECTED');});
    s.append(path('M127 176V195M334 176V205M541 176V205M748 176V205M115 189L140 201','signal'),path('M32 403H848','ink'));
    annotation(s,32,434,'DEMAND / 3650 W');annotation(s,340,434,'AFTER SHEDDING / 1850 W','heading');annotation(s,680,434,'PRIORITY P1');return s;
  }
  function travelEditorial(){
    const s=plateSvg('travel',880,480);
    annotation(s,35,27,'05 / TRAVEL SYSTEMS','heading');annotation(s,620,27,'CONCEPTUAL MODEL');
    outline(s,35,56,810,93);annotation(s,53,84,'CUSTOMER & PARTNER APPLICATIONS','heading');annotation(s,53,112,'Carnival / CostaExtra / Welcome Travel');
    outline(s,35,178,810,255);annotation(s,53,208,'AGENCY CMS / ITINERARY','heading');
    const cards=[['01','VOUCHER','Travel services'],['02','FLIGHT','Air segments'],['03','BUS','Ground transfer'],['04','STAY','Accommodation']];cards.forEach(([no,title,desc],i)=>{const x=53+i*194;outline(s,x,239,178,139);annotation(s,x+12,265,no);annotation(s,x+12,295,title,'heading');annotation(s,x+12,320,desc);s.append(path('M'+(x+12)+' 342h145','quiet'));});
    s.append(path('M440 149V178M142 378V402H724M336 378V402M530 378V402M724 378V402','signal'),path('M440 402V418','ink'));annotation(s,347,454,'COMPOSED ITINERARY','heading');return s;
  }

  // Hand-drawn thematic glyphs. Each plate explains a specific engineering domain.
  const glyphPaths={"server":"M4 3h16v7H4zM4 14h16v7H4zM7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6","database":"M4 6c0-2 3.6-3 8-3s8 1 8 3-3.6 3-8 3-8-1-8-3ZM4 6v12c0 2 3.6 3 8 3s8-1 8-3V6M4 12c0 2 3.6 3 8 3s8-1 8-3","mail":"M3 5h18v14H3zM3 6l9 7 9-7M3 19l6-6M21 19l-6-6","terminal":"M3 4h18v16H3zM6 8l4 4-4 4M13 16h5","monitor":"M2 3h20v14H2zM12 17v4M7 21h10M6 7h12M6 11h7","globe":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c-3 3-4 6-4 10s1 7 4 10M12 2c3 3 4 6 4 10s-1 7-4 10","shield":"M12 2l9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6zM8 12l3 3 5-6","user":"M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-3c0-3 4-5 8-5s8 2 8 5v3","users":"M8 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM1 21v-2c0-4 3-6 7-6s7 2 7 6v2M16 3a4 4 0 0 1 0 8M18 14c3 1 5 3 5 7","motor":"M4.5 9h10a3 3 0 0 1 0 6h-10zM7.2 9v6M10.2 9v6M14.5 12h5","sensor":"M12 10.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 1 1 0-2.6M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.2 5.2a9.6 9.6 0 0 0 0 13.6M18.8 5.2a9.6 9.6 0 0 1 0 13.6","valve":"M4 9.2 12 12 4 14.8M20 9.2 12 12 20 14.8M12 3.2V6.4","gauge":"M3 19a9 9 0 1 1 18 0H3ZM12 13l4-5M6 15h1M17 15h1M12 4v2","factory":"M3.5 20V11.2l5-2.8v2.8l5-2.8v2.8l5.5-3.1V20zM6.4 20v-3.1h2.5V20M13.2 20v-3.1h2.5V20","chip":"M6 6h12v12H6zM9 9h6v6H9zM8 2v4M12 2v4M16 2v4M8 18v4M12 18v4M16 18v4M2 8h4M2 12h4M2 16h4M18 8h4M18 12h4M18 16h4","phone":"M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM9 5h6M10 19h4","camera":"M2 7h5l2-3h6l2 3h5v13H2zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z","pin":"M12 22c-2-3-8-9-8-13a8 8 0 0 1 16 0c0 4-6 10-8 13ZM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z","barcode":"M3 5v14M6 5v14M8 5v14M12 5v14M15 5v14M17 5v14M21 5v14","lock":"M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4M12 14v3","plug":"M7 2v6M17 2v6M5 8h14v3a7 7 0 0 1-14 0ZM12 18v4","bolt":"M13.4 2.8 6.4 12.2h5l-1.2 8.8 8.6-11.4h-5.2z","bulb":"M9 19h6M9 22h6M8 16a7 7 0 1 1 8 0l-1 1v2H9v-2z","heater":"M3 4h18v16H3zM7 7v10M12 7v10M17 7v10M5 20v2M19 20v2","appliance":"M4 2h16v20H4zM7 5h3M14 5h3M12 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z","plane":"M3.2 12.2h6.4L12.6 6.4h1.7L12.4 12.2h5.2l1.5-2h1.5l-.8 2 .8 2h-1.5l-1.5-2h-5.2l1.9 5.8h-1.7l-3-5.8H3.2z","bus":"M4 3h16v15H4zM4 7h16M8 3v4M16 3v4M7 14h2M15 14h2M6 18v3M18 18v3","ticket":"M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6zM14 5v3M14 11v2M14 16v3","ship":"M4.5 13.6 12 10.2 19.5 13.6 17 18.2H7zM8.6 13.4V8.2h6.8v5.2M10.4 8.2V6h3.2v2.2M3.2 21.2c2.4-1.6 3.8-1.6 6.2 0s3.8 1.6 6.2 0 3.6-1.6 5.2-1.6","bed":"M2 5v16M22 11v10M2 16h20M5 10h6v6H5zM11 12h8a3 3 0 0 1 3 3v1M5 10V8h4v2","map":"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17","bag":"M4 7h16l2 14H2zM8 7V5a4 4 0 0 1 8 0v2","card":"M2 5h20v14H2zM2 10h20M6 15h4","calendar":"M3 5h18v16H3zM7 2v6M17 2v6M3 10h18M7 14h2M12 14h2M17 14h1M7 18h2M12 18h2","chat":"M3 4h18v13H11l-5 4v-4H3zM7 9h10M7 13h7","file":"M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8","medical":"M9 2h6v7h7v6h-7v7H9v-7H2V9h7z","heart":"M12 21S2 15 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 13-10 13z","activity":"M2 12h5l3-7 4 14 3-7h5","network":"M12 3.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 1 1 0-4.6M4.6 15.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 1 1 0-4.6M19.4 15.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 1 1 0-4.6M12 7.8v2.6M6.8 16.2 12 10.4l5.2 5.8","code":"M8 5l-6 7 6 7M16 5l6 7-6 7M14 3l-4 18","gear":"M12 8.3a3.7 3.7 0 1 1 0 7.4 3.7 3.7 0 1 1 0-7.4M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6","film":"M2 3h20v18H2zM7 3v18M17 3v18M2 8h5M2 16h5M17 8h5M17 16h5M10 9l5 3-5 3z","play":"M5 3l16 9-16 9z","scissors":"M7.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 1 1 0-4.4M7.2 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 1 1 0-4.4M9.2 8.2 20.2 18.6M9.2 15.8 20.2 5.4","circuit":"M3.5 7h4.8v4.2h4.8V7H20.5M3.5 17h4.8v-4.2h4.8V17H20.5M10.7 7v10M3.5 7v10M20.5 7v10","usb":"M8 2h8v6H8zM7 8h10v12H7zM10 4h1M14 4h1M10 16h4","chart":"M3 3v18h18M6 17l5-6 4 3 6-9M17 5h4v4","clipboard":"M7 5H3v17h18V5h-4M7 2h10v6H7zM7 12h10M7 16h7","bank":"M2 8l10-6 10 6zM4 10h16M5 10v9M10 10v9M14 10v9M19 10v9M2 19h20v3H2z","check":"M3 12l6 6L21 5","layers":"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5","target":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z","search":"M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM15 15l7 7","wrench":"M15 3a6 6 0 0 0-6 8L2 18l4 4 7-7a6 6 0 0 0 8-8l-4 4-4-4z","book":"M2 4c4-2 8-1 10 2 2-3 6-4 10-2v16c-4-2-8-1-10 2-2-3-6-4-10-2zM12 6v16"};
  function glyph(name,x,y,size,accent=false){
    const g=svgEl('g',{transform:'translate('+x+' '+y+')',class:'domain-glyph'+(accent?' domain-accent':'')});
    const drawn=svgEl('g',{transform:'scale('+(size/24)+')'});
    drawn.append(svgEl('path',{
      d:glyphPaths[name]||glyphPaths.layers,
      fill:'none',
      'stroke-linecap':'round',
      'stroke-linejoin':'round',
      'vector-effect':'non-scaling-stroke'
    }));
    g.append(drawn);
    return g;
  }
  function icon(name){
    const s=svgEl('svg',{viewBox:'0 0 24 24',class:'theme-icon','aria-hidden':'true',focusable:'false'});
    s.append(glyph(name,0,0,24));return s;
  }
  const projectIcons={myca:'server',industry:'factory',retail:'phone',energy:'bolt',travel:'ship',identity:'layers',health:'medical',leonardo:'gear',banking:'bank',meedox:'heart',rtm:'play',psicologia:'card',cami:'activity',metallens:'chip',autocat:'scissors',concurrent:'network',fpga:'circuit',ai:'circuit'};
  function projectIcon(id){return icon(projectIcons[id]||'code');}
  function textAt(s,x,y,t,cls='small',anchor='start'){
    const el=svgEl('text',{x,y,class:'atlas-'+cls,'text-anchor':anchor});el.textContent=t;s.append(el);
  }
  function stroke(s,d,cls='ink'){s.append(path(d,cls));}
  function rect(s,x,y,w,h,kind='surface',r=2){s.append(svgEl('rect',{x,y,width:w,height:h,rx:r,class:'atlas-'+kind}));}
  function disc(s,x,y,r=41,accent=false){s.append(svgEl('circle',{cx:x,cy:y,r,class:accent?'atlas-disc-accent':'atlas-disc'}));}
  function dot(s,x,y,accent=false){s.append(svgEl('circle',{cx:x,cy:y,r:4,class:accent?'atlas-dot-accent':'atlas-dot'}));}
  function symbol(s,name,x,y,size=54,accent=false){s.append(glyph(name,x,y,size,accent));}
  function mark(s,name,x,y,label,sub='',accent=false,r=36){
    disc(s,x,y,r,accent);
    const size=Math.round(r*0.88);
    symbol(s,name,x-size/2,y-size/2,size,accent);
    textAt(s,x,y+r+22,label,'label','middle');
    if(sub)textAt(s,x,y+r+40,sub,'small','middle');
  }
  function atlas(id,title,subtitle){
    const s=plateSvg(id,880,500);
    textAt(s,34,32,title,'eyebrow');textAt(s,846,32,subtitle,'eyebrow','end');
    stroke(s,'M34 46H846','quiet');
    return s;
  }
  function rack(s,x,y,w,h){
    const depth=24;
    s.append(svgEl('path',{d:'M'+x+' '+y+'l'+depth+' -17h'+w+'l-'+depth+' 17z',class:'atlas-face'}),svgEl('path',{d:'M'+(x+w)+' '+y+'l'+depth+' -17v'+h+'l-'+depth+' 17z',class:'atlas-side'}));
    rect(s,x,y,w,h,'surface',3);
    const bays=4;
    for(let i=0;i<bays;i++){const by=y+12+i*(h-18)/bays;rect(s,x+12,by,w-24,(h-18)/bays-8,'slot',3);dot(s,x+25,by+12,i===0);stroke(s,'M'+(x+45)+' '+(by+12)+'h'+(w-68),'quiet');}
    stroke(s,'M'+(x+6)+' '+(y+h)+'v8M'+(x+w-6)+' '+(y+h)+'v8','ink');
  }
  function infrastructureAtlas(){
    const s=atlas('infrastructure','06 / SELF-MANAGED INFRASTRUCTURE','MYCA + PERSONAL VPS');
    rect(s,32,56,816,376,'boundary',2);
    textAt(s,48,78,'DEBIAN / VPS','eyebrow');
    const rows=[
      {y:96,icon:'monitor',name:'STATIC FRONTENDS',sub:'Angular / document root'},
      {y:176,icon:'code',name:'NODE.JS / STRAPI',sub:'AUTOCaT / PM2 / systemd'},
      {y:256,icon:'gear',name:'PHP-FPM',sub:'WordPress / WooCommerce'}
    ];
    const boxX=272;
    const boxW=300;
    const boxH=64;
    rows.forEach((row)=>{
      rect(s,boxX,row.y,boxW,boxH,'surface',2);
      symbol(s,row.icon,boxX+14,row.y+12,40,true);
      textAt(s,boxX+66,row.y+26,row.name,'label');
      textAt(s,boxX+66,row.y+46,row.sub,'small');
    });
    const mid=208;
    symbol(s,'globe',46,mid-18,36);
    textAt(s,64,mid+36,'HTTPS','small','middle');
    symbol(s,'shield',112,mid-20,40,true);
    textAt(s,132,mid+36,'NGINX','label','middle');
    const spine=236;
    const centers=rows.map((row)=>row.y+boxH/2);
    let route=`M152 ${mid}H${spine}V${centers[0]}`;
    centers.forEach((cy)=>{route+=`M${spine} ${cy}H${boxX}`;});
    route+=`M${spine} ${centers[0]}V${centers[2]}`;
    const stores=[
      {y:176,name:'MongoDB',sub:'MYCA data'},
      {y:256,name:'MariaDB',sub:'PHP data'}
    ];
    stores.forEach((store)=>{
      const cy=store.y+boxH/2;
      symbol(s,'database',boxX+boxW+36,cy-18,36);
      textAt(s,boxX+boxW+82,cy-2,store.name,'label');
      textAt(s,boxX+boxW+82,cy+18,store.sub,'small');
      route+=`M${boxX+boxW} ${cy}H${boxX+boxW+36}`;
    });
    stroke(s,route,'signal');
    const rail=396;
    const mail=[[48,'mail','MAIL','SMTP / IMAP',false],[268,'mail','POSTFIX','',true],[488,'user','DOVECOT','',false],[700,'shield','OPENDKIM','',false]];
    let bus='';
    mail.forEach(([x,icon,name,sub,accent])=>{
      symbol(s,icon,x,rail-34,26,accent);
      textAt(s,x+34,sub?rail-22:rail-16,name,sub?'eyebrow':'label');
      if(sub)textAt(s,x+34,rail-6,sub,'small');
      bus+=`M${x+13} ${rail-8}V${rail}`;
    });
    stroke(s,bus+`M61 ${rail}H713`,'ink');
    textAt(s,48,424,'SSH · Linux users · UFW · Fail2ban · TLS · systemd','small');
    textAt(s,32,478,'CONCEPTUAL SYNTHESIS / TWO ENVIRONMENTS','eyebrow');
    textAt(s,848,478,'WEB · DATA · MAIL','eyebrow','end');
    return s;
  }
  function cutLine(x0,y0,x1,y1,blocks){
    const horiz=Math.abs(y0-y1)<0.01;
    const hits=blocks.filter((block)=>{
      if(horiz) return y0>block.y+1 && y0<block.y+block.h-1 && Math.max(x0,x1)>block.x && Math.min(x0,x1)<block.x+block.w;
      return x0>block.x+1 && x0<block.x+block.w-1 && Math.max(y0,y1)>block.y && Math.min(y0,y1)<block.y+block.h;
    }).sort((a,b)=>horiz?a.x-b.x:a.y-b.y);
    let d='';
    let cursor=horiz?Math.min(x0,x1):Math.min(y0,y1);
    const end=horiz?Math.max(x0,x1):Math.max(y0,y1);
    const fixed=horiz?y0:x0;
    hits.forEach((block)=>{
      const cut0=horiz?Math.max(cursor,block.x):Math.max(cursor,block.y);
      const cut1=horiz?Math.min(end,block.x+block.w):Math.min(end,block.y+block.h);
      if(cut0>cursor+0.8) d+=horiz?`M${n(cursor)} ${n(fixed)}H${n(cut0)}`:`M${n(fixed)} ${n(cursor)}V${n(cut0)}`;
      cursor=Math.max(cursor,cut1);
    });
    if(end>cursor+0.8) d+=horiz?`M${n(cursor)} ${n(fixed)}H${n(end)}`:`M${n(fixed)} ${n(cursor)}V${n(end)}`;
    return d;
  }
  function industrialAtlas(){
    const s=atlas('industry','02 / INDUSTRIAL SYSTEM','VIRTUAL PRODUCTION LINE');
    rect(s,32,56,816,386,'boundary',2);
    textAt(s,48,80,'CONFIGURABLE ENVIRONMENT','eyebrow');
    textAt(s,832,80,'EDIT / MONITOR','eyebrow','end');
    const cards=[
      {x:64,icon:'motor',label:'MOTOR / M01',accent:false},
      {x:366,icon:'sensor',label:'SENSOR / S01',accent:true},
      {x:668,icon:'valve',label:'VALVE / V01',accent:false}
    ];
    const cardY=112;
    const cardW=148;
    const cardH=112;
    const blocks=cards.map((card)=>({x:card.x,y:cardY,w:cardW,h:cardH}));
    let grid='';
    for(let i=0;i<=14;i++){
      const x=48+(i*784)/14;
      grid+=cutLine(x,96,x,248,blocks);
    }
    for(let i=0;i<=4;i++){
      const y=96+(i*152)/4;
      grid+=cutLine(48,y,832,y,blocks);
    }
    stroke(s,grid,'quiet');
    const centers=cards.map((card)=>card.x+cardW/2);
    cards.forEach((card,index)=>{
      rect(s,card.x,cardY,cardW,cardH,card.accent?'selected':'machine',2);
      symbol(s,card.icon,card.x+54,cardY+14,40,card.accent);
      textAt(s,centers[index],cardY+88,card.label,'label','middle');
      if(!card.accent) stroke(s,`M${centers[index]} ${cardY+cardH}V262`,'ink');
    });
    stroke(s,'M56 262H824M56 280H824','ink');
    for(let i=0;i<16;i++) s.append(svgEl('circle',{cx:80+i*46,cy:271,r:6,class:'atlas-roller'}));
    stroke(s,`M${centers[0]} ${cardY}V96H${centers[2]}V${cardY}M${centers[1]} 96V${cardY}`,'ink');
    stroke(s,`M${centers[1]} ${cardY+cardH}V280M${centers[1]} 280V308H${centers[1]+150}V336`,'signal');
    dot(s,centers[1],96,true);
    rect(s,48,324,372,100,'surface',2);
    symbol(s,'gauge',64,344,36,true);
    textAt(s,112,358,'TELEMETRY','eyebrow');
    stroke(s,'M112 386l16-8 14 5 20-18 16 12 18-6 18 6 16-12 14 4','ink');
    textAt(s,112,408,'Simulated signal / state','small');
    rect(s,440,324,392,100,'surface',2);
    symbol(s,'sensor',456,346,32,true);
    textAt(s,500,358,'OPC UA / NODE BINDING','eyebrow');
    textAt(s,500,384,'ns=2;s=Machine.S1','label');
    textAt(s,500,406,'State: RUN · Component: Sensor','small');
    textAt(s,32,478,'MACHINE REPRESENTATION / LIVE STATE','eyebrow');
    textAt(s,848,478,'ILLUSTRATIVE VALUES','eyebrow','end');
    return s;
  }
  function phoneBody(s,x,y,w,h,accent=false){
    rect(s,x,y,w,h,accent?'selected':'phone',17);rect(s,x+9,y+19,w-18,h-38,'screen',9);
    stroke(s,'M'+(x+w*.37)+' '+(y+10)+'h'+w*.26+'M'+(x+w*.37)+' '+(y+h-9)+'h'+w*.26,'ink');
  }
  function mobileAtlas(){
    const s=atlas('mobile','03 / MOBILE ENGINEERING','NATIVE / WEB BOUNDARY');
    phoneBody(s,40,68,214,368,true);
    textAt(s,58,104,'HYBRID APPLICATION','eyebrow');
    symbol(s,'bag',58,118,28);
    textAt(s,96,138,'Shopping','label');
    rect(s,58,164,178,72,'screen',3);
    let bars='';
    [0,7,12,20,26,36,42,50,58,68,74,84,92,102,110,120,130,138].forEach((gap,index)=>{
      bars+=`M${74+gap} ${index%4===0?176:182}V${index%3===0?222:216}`;
    });
    stroke(s,bars,'ink');
    textAt(s,147,252,'LOYALTY / OFFLINE','eyebrow','middle');
    symbol(s,'pin',58,276,26,true);
    textAt(s,94,294,'Location','label');
    symbol(s,'camera',58,322,26);
    textAt(s,94,340,'Camera','label');
    disc(s,424,248,54,true);
    symbol(s,'network',398,222,52,true);
    textAt(s,424,322,'CORDOVA','label','middle');
    textAt(s,424,342,'Native messaging bridge','small','middle');
    phoneBody(s,612,68,228,152);
    textAt(s,630,98,'ANDROID','eyebrow');
    symbol(s,'lock',630,112,30,true);
    textAt(s,670,132,'Permissions','label');
    textAt(s,630,164,'Native settings / GPS','small');
    phoneBody(s,612,252,228,152);
    textAt(s,630,282,'iOS','eyebrow');
    symbol(s,'shield',630,296,30,true);
    textAt(s,670,316,'Permissions','label');
    textAt(s,630,348,'OS / store constraints','small');
    stroke(s,'M254 252H370M478 252H548V144H612M548 252V328H612','signal');
    dot(s,548,252,true);
    textAt(s,32,470,'SHARED UI / ANGULAR · IONIC','eyebrow');
    textAt(s,848,470,'PLATFORM CAPABILITIES','eyebrow','end');
    return s;
  }
  function energyAtlas(){
    const s=atlas('energy','EMBEDDED CONTROL','SYNTHETIC POWER VALUES');
    rect(s,248,62,384,112,'surface',2);
    symbol(s,'chip',268,86,44);
    textAt(s,328,92,'POWER CONTROLLER','eyebrow');
    textAt(s,328,128,'3000 W','metric');
    textAt(s,328,152,'Configured limit','small');
    symbol(s,'bolt',572,112,26,true);
    const loads=[
      {x:120,icon:'heater',name:'HEATER',watts:'0 W',off:true},
      {x:333,icon:'appliance',name:'APPLIANCE',watts:'1200 W',off:false},
      {x:546,icon:'monitor',name:'COMPUTER',watts:'450 W',off:false},
      {x:760,icon:'bulb',name:'LIGHTING',watts:'200 W',off:false}
    ];
    const bus=214;
    const cy=312;
    const radius=42;
    stroke(s,`M440 174V${bus}M120 ${bus}H760`,'ink');
    let live='';
    loads.forEach((load)=>{
      s.append(svgEl('circle',{cx:load.x,cy,r:radius,class:load.off?'quiet':'ink'}));
      symbol(s,load.icon,load.x-16,cy-20,32,false);
      if(load.off) stroke(s,`M${load.x} ${bus}V${bus+18}M${load.x-12} ${bus+30}l24 16`,'quiet');
      else live+=`M${load.x} ${bus}V${cy-radius}`;
      textAt(s,load.x,cy+radius+24,load.name,'eyebrow','middle');
      textAt(s,load.x,cy+radius+50,load.watts,'metric','middle');
      textAt(s,load.x,cy+radius+72,load.off?'DISCONNECTED':'CONNECTED','small','middle');
    });
    stroke(s,live,'signal');
    return s;
  }
  function travelAtlas(){
    const s=atlas('travel','05 / TRAVEL TECHNOLOGY','CUSTOMER / PARTNER / AGENCY');
    const sources=[
      ['ship',150,'CARNIVAL','Public website',true],
      ['globe',440,'COSTAEXTRA','Partner portal',false],
      ['users',730,'WELCOME TRAVEL','Agency network',false]
    ];
    sources.forEach(([icon,x,name,sub,accent])=>mark(s,icon,x,108,name,sub,accent,32));
    const bus=214;
    stroke(s,sources.map((item)=>`M${item[1]} 204V${bus}`).join('')+`M150 ${bus}H730`,'ink');
    rect(s,48,236,784,196,'surface',2);
    symbol(s,'map',68,252,32,true);
    textAt(s,112,268,'AGENCY CMS','eyebrow');
    textAt(s,112,292,'COMPOSED ITINERARY','label');
    const stops=[['ticket',176,'VOUCHER',true],['plane',352,'FLIGHT',false],['bus',528,'TRANSFER',false],['bed',704,'STAY',false]];
    stroke(s,'M96 356H784','quiet');
    stops.forEach(([icon,x,name,accent])=>{
      disc(s,x,356,26,accent);
      symbol(s,icon,x-14,342,28,accent);
      textAt(s,x,404,name,'eyebrow','middle');
    });
    stroke(s,`M150 ${bus}V252M202 356H326`,'signal');
    textAt(s,32,478,'TRAVEL SERVICES / OPERATING WORKFLOW','eyebrow');
    textAt(s,848,478,'CONCEPTUAL ITINERARY','eyebrow','end');
    return s;
  }
  function healthAtlas(){
    const s=atlas('health','CLINIC / PATIENT APPLICATION','SYNTHETIC WORKFLOWS');
    mark(s,'medical',130,126,'CLINIC','Role-based access',true,46);
    mark(s,'user',750,126,'PATIENT','Mobile experience',false,46);
    phoneBody(s,346,75,188,324,true);textAt(s,440,119,'NEOSTAR / APP','eyebrow','middle');
    const flows=[['chat','Messages'],['calendar','Appointments'],['file','Files'],['clipboard','Prescriptions']];
    flows.forEach(([name,label],i)=>{const y=139+i*57;symbol(s,name,367,y,37,i===0);textAt(s,415,y+24,label,'label');});
    stroke(s,'M176 126H346M534 126H704','signal');
    stroke(s,'M130 236V304H346M534 304H750V236','ink');dot(s,346,304);dot(s,534,304);
    textAt(s,34,477,'ANGULAR · IONIC · CAPACITOR','eyebrow');textAt(s,846,477,'WEBSOCKET / REAL-TIME','eyebrow','end');
    return s;
  }
  function videoAtlas(id='video',streaming=false){
    const s=atlas(id,streaming?'MEDIA / STREAMING':'VIDEO / SCENE DETECTION',streaming?'WEB AND MOBILE':'ILLUSTRATIVE FRAME SEQUENCE');
    if(streaming){
      mark(s,'camera',132,210,'MEDIA SOURCE','Input',false,55);mark(s,'play',440,210,'VIDEO SERVICES','api.video / bunny.net',true,55);mark(s,'phone',748,210,'CLIENT','Web / mobile',false,55);
      stroke(s,'M187 210H385M495 210H693','signal');stroke(s,'M132 336V378H748V336','ink');textAt(s,440,418,'APPLICATION / LARAVEL · VUE','label','middle');
    }else{
      
      for(let i=0;i<6;i++){const x=37+i*137;rect(s,x,85,120,125,'surface');symbol(s,'film',x+8,94,22,false);
        if(i<2)stroke(s,'M'+(x+18)+' 168l20-22 18 16 16-20 20 26','ink');
        else if(i<4){for(let j=0;j<3;j++)rect(s,x+16+j*32,150,22,44,'slot',1);}
        else {for(let j=0;j<3;j++)stroke(s,'M'+(x+16)+' '+(150+j*16)+'q22 -12 44 0t44 0','ink');}
        textAt(s,x+60,231,'F'+String(i+1).padStart(2,'0'),'eyebrow','middle');
      }
      stroke(s,'M37 273H841M37 368H841','quiet');
      stroke(s,'M37 350l90-4 90 5 75-62 60 63 60-7 60 4 94-65 57 62 70 4 90-7','ink');
      stroke(s,'M298 72V372M572 72V372','signal');symbol(s,'scissors',284,392,26,true);symbol(s,'scissors',558,392,26,true);
      textAt(s,298,444,'CUT 01','label','middle');textAt(s,572,444,'CUT 02','label','middle');
    }
    return s;
  }
  function aiAtlas(){
    const s=atlas('ai','LLM / CIRCUIT EXPERIMENT','ALPHA / CONCEPTUAL FLOW');
    mark(s,'file',120,155,'CONTEXT','Custom data',false,45);mark(s,'chat',120,346,'PROMPT','User input',false,45);
    disc(s,417,230,62,true);symbol(s,'network',389,202,56,true);textAt(s,417,316,'LLM / HAYSTACK','label','middle');
    rect(s,624,94,220,282,'surface',2);textAt(s,648,122,'CIRCUIT OUTPUT','eyebrow');symbol(s,'circuit',678,156,108,true);
    stroke(s,'M648 318H820','quiet');symbol(s,'gauge',648,332,28);textAt(s,686,352,'Simulation / validation','small');
    stroke(s,'M165 155H240M165 346H240M240 230H355M479 230H624','signal');stroke(s,'M240 155V346','ink');
    textAt(s,34,479,'GENERATION ≠ VERIFICATION','eyebrow');return s;
  }
  function hardwareAtlas(id,fpga=false){
    const s=atlas(id,fpga?'FPGA / RECONFIGURATION':'HARDWARE INVENTORY',fpga?'CONCEPTUAL LOGIC REGIONS':'LINUX / DESKTOP PROTOTYPE');
    if(fpga){
      rect(s,270,82,340,330,'machine',8);for(let i=0;i<11;i++){let x=280+i*32;stroke(s,'M'+x+' 60V82M'+x+' 412V434','ink');}
      for(let i=0;i<10;i++){let y=96+i*33;stroke(s,'M248 '+y+'H270M610 '+y+'H632','ink');}
      for(let i=0;i<7;i++)for(let j=0;j<7;j++)rect(s,287+i*45,101+j*42,34,31,i>=4&&j>=2?'selected':'slot',2);
      mark(s,'chip',108,205,'FIXED LOGIC','Static region',false,47);mark(s,'bolt',765,205,'RECONFIGURATION','Dynamic region',true,47);
      stroke(s,'M155 205H270M610 205H718','signal');textAt(s,440,469,'FIELD-PROGRAMMABLE GATE ARRAY','label','middle');
    }else{
      mark(s,'chip',130,145,'HARDWARE','CPU / devices',false,48);mark(s,'terminal',130,344,'LINUX','/proc · /sys',false,48);
      mark(s,'gear',440,245,'RUST / TAURI','Read-only inventory',true,62);
      rect(s,650,94,193,298,'surface',2);symbol(s,'monitor',702,132,88);textAt(s,746,252,'REACT UI','label','middle');symbol(s,'usb',722,278,44,true);textAt(s,746,348,'USB / future goal','small','middle');
      stroke(s,'M178 145H253V245H378M178 344H253V245M502 245H650','signal');stroke(s,'M253 145V344','ink');
    }return s;
  }
  function identityAtlas(){
    const s=atlas('identity','01 / INFOCERT','FRONTEND ENGINEERING');
    // Public responsibilities only. The lines show scope, not system topology.
    for(const [x,icon,team,area] of [[54,'monitor','Innovation','Demo portal'],[460,'shield','Identity','Digital identity']]){
      rect(s,x,84,366,112,'screen',5);
      symbol(s,icon,x+30,113,54,true);
      textAt(s,x+112,135,team,'metric');
      textAt(s,x+112,162,area,'label');
    }
    stroke(s,'M237 196V233H643V196M440 233V284M160 319V284H720V319','quiet');
    dot(s,440,233,true);
    for(const [x,icon,label,sub] of [[160,'layers','Architecture','Components / upgrades'],[440,'search','Security','External audits'],[720,'gear','Releases','Shared libraries']]){
      dot(s,x,284,true);
      mark(s,icon,x,359,label,sub,x===440,40);
    }
    return s;
  }
  function medicationAtlas(){
    const s=atlas('health','MEEDOX / MEDICATION','MOBILE INTERFACE');
    // Functional sketch with illustrative stock levels, no patient records.
    const panels=[[38,'Medicine cabinet'],[326,'Daily schedule'],[614,'Push reminder']];
    for(const [x,title] of panels)textAt(s,x+114,421,title,'label','middle');
    rect(s,38,109,228,254,'screen',8);
    for(const [i,length] of [102,57,79].entries()){
      const y=157+i*77;
      rect(s,59,y-18,38,36,'surface',4);
      stroke(s,'M69 '+y+'h18m-9 -9v18','ink');
      stroke(s,'M120 '+(y-5)+'h120','quiet');
      rect(s,120,y+6,length,6,'selected',2);
    }
    rect(s,326,109,228,254,'screen',8);
    symbol(s,'calendar',419,125,42,true);
    stroke(s,'M348 183H532M363 208V320','quiet');
    for(const y of [213,264,315]){
      dot(s,363,y,y===264);
      stroke(s,'M382 '+y+'H520',y===264?'signal':'quiet');
    }
    stroke(s,'M554 264H650m-10 -7 10 7 -10 7','signal');
    rect(s,650,91,156,288,'screen',18);
    stroke(s,'M706 107H750M706 362H750','ink');
    symbol(s,'heart',706,144,44);
    rect(s,663,227,130,74,'selected',8);
    symbol(s,'medical',673,247,34,true);
    stroke(s,'M717 256H779M717 272H756','ink');
    return s;
  }
  function domainAtlas(id,base){
    const map={
      leonardo:['04 / ENTERPRISE CUSTOMIZATION','TECHNICAL COORDINATION',['gear','users','code'],['Existing platform','Client requirements','Delivery']],
      banking:['BANKING SOFTWARE','RISK MANAGEMENT',['bank','code','database'],['Application','Services','Oracle']],
      psicologia:['MOBILE INTEGRATION','THIRD-PARTY SERVICES',['phone','card','file'],['Mobile app','Payments','Content API']],
      cami:['HEALTH AND FITNESS','SERVICE DIGITIZATION',['activity','users','clipboard'],['Physical service','Coordination','Digital workflow']],
      concurrent:['CONCURRENT CHAT','C / SOCKETS / THREADS',['monitor','server','network'],['Clients','Socket server','Synchronization']]
    };
    const [title,sub,icons,labels]=map[id]||['SYSTEM ENGINEERING','CONCEPTUAL RELATIONSHIPS',['code','gear','layers'],['Input','Service','Output']];
    const s=atlas(base,title,sub);
    const xs=[150,440,730];
    icons.forEach((type,i)=>mark(s,type,xs[i],198,labels[i],'',i===1,46));
    stroke(s,'M196 198H394M486 198H684','signal');
    stroke(s,'M150 286V332H730V286','ink');
    dot(s,440,332,true);
    textAt(s,440,372,sub,'eyebrow','middle');
    return s;
  }
  const projectPlates = {
    infrastructure:infrastructureAtlas,energy:energyAtlas,
    travel:travelAtlas,
    hardware:()=>systemPlate('hardware',['HARDWARE','SYSTEM','INTERFACE']),
    network:()=>systemPlate('network',['INPUT','SERVICE','OUTPUT']),
    identity: identityPlate,
    industry: industrialAtlas,
    mobile: mobileAtlas,
    health: healthAtlas,
    video: videoAtlas,
    ai: aiAtlas
  };

  function project(id,projectId) {
    if(projectId==='metallens'||projectId==='fpga')return hardwareAtlas(id,projectId==='fpga');
    if(projectId==='rtm')return videoAtlas(id,true);
    if(projectId==='identity')return identityAtlas();
    if(projectId==='meedox')return medicationAtlas();
    if(['leonardo','banking','psicologia','cami','concurrent'].includes(projectId))return domainAtlas(projectId,id);
    const draw=projectPlates[id]||identityPlate;
    return draw();
  }

  root.PORTFOLIO_STUDIES = {parametric, signal, field, recursive, clock, hero, project, icon, projectIcon};
})(typeof window !== 'undefined' ? window : globalThis);
