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
  const projectPlates = {
    infrastructure:infrastructureEditorial,energy:energyEditorial,
    travel:travelEditorial,
    hardware:()=>systemPlate('hardware',['HARDWARE','SYSTEM','INTERFACE']),
    network:()=>systemPlate('network',['INPUT','SERVICE','OUTPUT']),
    identity: identityPlate,
    industry: industrialEditorial,
    mobile: mobileEditorial,
    health: healthPlate,
    video: videoPlate,
    ai: aiPlate
  };

  function project(id) {
    const draw = projectPlates[id] || identityPlate;
    return draw();
  }

  root.PORTFOLIO_STUDIES = {parametric, signal, field, recursive, clock, hero, project};
})(typeof window !== 'undefined' ? window : globalThis);
