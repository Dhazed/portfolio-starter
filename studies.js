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
    annotation(s,35,27,'01 / SERVICE TOPOLOGY','heading');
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
    annotation(s,655,119,'PROPERTIES','heading');['Component: Sensor','Signal: S01','State: RUN','Visibility: true'].forEach((line,i)=>{outline(s,656,138+i*57,183,43);annotation(s,666,164+i*57,line);});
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
    annotation(s,35,27,'05 / TRAVEL SYSTEMS','heading');
    outline(s,35,56,810,93);annotation(s,53,84,'CUSTOMER & PARTNER APPLICATIONS','heading');annotation(s,53,112,'Carnival / CostaExtra / Welcome Travel');
    outline(s,35,178,810,255);annotation(s,53,208,'AGENCY CMS / ITINERARY','heading');
    const cards=[['01','VOUCHER','Travel services'],['02','FLIGHT','Air segments'],['03','BUS','Ground transfer'],['04','STAY','Accommodation']];cards.forEach(([no,title,desc],i)=>{const x=53+i*194;outline(s,x,239,178,139);annotation(s,x+12,265,no);annotation(s,x+12,295,title,'heading');annotation(s,x+12,320,desc);s.append(path('M'+(x+12)+' 342h145','quiet'));});
    s.append(path('M440 149V178M142 378V402H724M336 378V402M530 378V402M724 378V402','signal'),path('M440 402V418','ink'));annotation(s,347,454,'COMPOSED ITINERARY','heading');return s;
  }

  // Hand-drawn thematic glyphs. Each plate explains a specific engineering domain.
  const glyphPaths={"server":"M4 3h16v7H4zM4 14h16v7H4zM7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6","database":"M4 6c0-2 3.6-3 8-3s8 1 8 3-3.6 3-8 3-8-1-8-3ZM4 6v12c0 2 3.6 3 8 3s8-1 8-3V6M4 12c0 2 3.6 3 8 3s8-1 8-3","mail":"M3 5h18v14H3zM3 6l9 7 9-7M3 19l6-6M21 19l-6-6","terminal":"M3 4h18v16H3zM6 8l4 4-4 4M13 16h5","monitor":"M2 3h20v14H2zM12 17v4M7 21h10M6 7h12M6 11h7","globe":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c-3 3-4 6-4 10s1 7 4 10M12 2c3 3 4 6 4 10s-1 7-4 10","shield":"M12 2l9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6zM8 12l3 3 5-6","user":"M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-3c0-3 4-5 8-5s8 2 8 5v3","users":"M8 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM1 21v-2c0-4 3-6 7-6s7 2 7 6v2M16 3a4 4 0 0 1 0 8M18 14c3 1 5 3 5 7","motor":"M4.5 9h10a3 3 0 0 1 0 6h-10zM7.2 9v6M10.2 9v6M14.5 12h5","sensor":"M12 10.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 1 1 0-2.6M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.2 5.2a9.6 9.6 0 0 0 0 13.6M18.8 5.2a9.6 9.6 0 0 1 0 13.6","valve":"M4 9.2 12 12 4 14.8M20 9.2 12 12 20 14.8M12 3.2V6.4","gauge":"M3.34 19a10 10 0 1 1 17.32 0M12 14l4-4","factory":"M3.5 20V11.2l5-2.8v2.8l5-2.8v2.8l5.5-3.1V20zM6.4 20v-3.1h2.5V20M13.2 20v-3.1h2.5V20","chip":"M6 6h12v12H6zM9 9h6v6H9zM8 2v4M12 2v4M16 2v4M8 18v4M12 18v4M16 18v4M2 8h4M2 12h4M2 16h4M18 8h4M18 12h4M18 16h4","phone":"M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM9 5h6M10 19h4","camera":"M2 7h5l2-3h6l2 3h5v13H2zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z","pin":"M12 22c-2-3-8-9-8-13a8 8 0 0 1 16 0c0 4-6 10-8 13ZM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z","barcode":"M3 5v14M6 5v14M8 5v14M12 5v14M15 5v14M17 5v14M21 5v14","lock":"M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4M12 14v3","plug":"M7 2v6M17 2v6M5 8h14v3a7 7 0 0 1-14 0ZM12 18v4","bolt":"M13.4 2.8 6.4 12.2h5l-1.2 8.8 8.6-11.4h-5.2z","bulb":"M9 19h6M9 22h6M8 16a7 7 0 1 1 8 0l-1 1v2H9v-2z","heater":"M3 4h18v16H3zM7 7v10M12 7v10M17 7v10M5 20v2M19 20v2","appliance":"M4 2h16v20H4zM7 5h3M14 5h3M12 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z","plane":"M3.2 12.2h6.4L12.6 6.4h1.7L12.4 12.2h5.2l1.5-2h1.5l-.8 2 .8 2h-1.5l-1.5-2h-5.2l1.9 5.8h-1.7l-3-5.8H3.2z","bus":"M4 3h16v15H4zM4 7h16M8 3v4M16 3v4M7 14h2M15 14h2M6 18v3M18 18v3","ticket":"M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6zM14 5v3M14 11v2M14 16v3","ship":"M4.5 13.6 12 10.2 19.5 13.6 17 18.2H7zM8.6 13.4V8.2h6.8v5.2M10.4 8.2V6h3.2v2.2M3.2 21.2c2.4-1.6 3.8-1.6 6.2 0s3.8 1.6 6.2 0 3.6-1.6 5.2-1.6","bed":"M2 5v16M22 11v10M2 16h20M5 10h6v6H5zM11 12h8a3 3 0 0 1 3 3v1M5 10V8h4v2","map":"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17","bag":"M4 7h16l2 14H2zM8 7V5a4 4 0 0 1 8 0v2","card":"M2 5h20v14H2zM2 10h20M6 15h4","calendar":"M3 5h18v16H3zM7 2v6M17 2v6M3 10h18M7 14h2M12 14h2M17 14h1M7 18h2M12 18h2","chat":"M3 4h18v13H11l-5 4v-4H3zM7 9h10M7 13h7","file":"M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8","medical":"M9 2h6v7h7v6h-7v7H9v-7H2V9h7z","heart":"M12 21S2 15 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 13-10 13z","activity":"M2 12h5l3-7 4 14 3-7h5","network":"M12 3.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 1 1 0-4.6M4.6 15.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 1 1 0-4.6M19.4 15.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 1 1 0-4.6M12 7.8v2.6M6.8 16.2 12 10.4l5.2 5.8","code":"M8 5l-6 7 6 7M16 5l6 7-6 7M14 3l-4 18","gear":"M12 8.3a3.7 3.7 0 1 1 0 7.4 3.7 3.7 0 1 1 0-7.4M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6","film":"M2 3h20v18H2zM7 3v18M17 3v18M2 8h5M2 16h5M17 8h5M17 16h5M10 9l5 3-5 3z","play":"M5 3l16 9-16 9z","scissors":"M7.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 1 1 0-4.4M7.2 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 1 1 0-4.4M9.2 8.2 20.2 18.6M9.2 15.8 20.2 5.4","circuit":"M3.5 7h4.8v4.2h4.8V7H20.5M3.5 17h4.8v-4.2h4.8V17H20.5M10.7 7v10M3.5 7v10M20.5 7v10","usb":"M8 2h8v6H8zM7 8h10v12H7zM10 4h1M14 4h1M10 16h4","chart":"M3 3v18h18M6 17l5-6 4 3 6-9M17 5h4v4","clipboard":"M7 5H3v17h18V5h-4M7 2h10v6H7zM7 12h10M7 16h7","bank":"M2 8l10-6 10 6zM4 10h16M5 10v9M10 10v9M14 10v9M19 10v9M2 19h20v3H2z","check":"M3 12l6 6L21 5","layers":"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5","target":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z","search":"M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM15 15l7 7","wrench":"M15 3a6 6 0 0 0-6 8L2 18l4 4 7-7a6 6 0 0 0 8-8l-4 4-4-4z","book":"M2 4c4-2 8-1 10 2 2-3 6-4 10-2v16c-4-2-8-1-10 2-2-3-6-4-10-2zM12 6v16"};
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
    stroke(s,'M34 54H846','quiet');
    line(s,'M34 54h55','heavy accent');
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
  // Local coordinates keep the same objects legible on a plate and on a control.
  function part(s,x,y,k=1,angle=0) {
    const g=svgEl('g',{transform:'translate('+x+' '+y+') scale('+k+') skewY('+angle+')'});
    s.append(g);
    return g;
  }
  function oval(s,cx,cy,rx,ry,style='') {
    s.append(svgEl('ellipse',{cx,cy,rx,ry,class:'draft '+style}));
  }
  function block(s,x,y,w,h,d,face='') {
    const edge='M'+x+' '+y+'l'+d+' '+(-d*.56)+'h'+w+'v'+h+'l'+(-d)+' '+(d*.56)+'Z';
    line(s,edge,'paper');
    line(s,edge,'shade');
    line(s,'M'+(x+w)+' '+y+'l'+d+' '+(-d*.56)+'v'+h+'l'+(-d)+' '+(d*.56)+'Z','shade');
    panel(s,x,y,w,h,'paper');
    if(face) panel(s,x,y,w,h,face);
  }
  function display(s,icon) {
    const g=part(s,0,0,1,9);
    block(g,-40,63,69,5,20);
    block(g,-15,28,21,31,9,'shade');
    block(g,-91,-65,173,108,10);
    panel(g,-83,-57,157,83,'shade');
    ring(g,69,34,2.4,'solid accent');
    if(icon) symbol(g,icon,-33,-44,58,true);
    return g;
  }
  function handset(s,kind) {
    const g=part(s,0,0,1,9);
    for(let i=8;i>=0;i-=4)panel(g,-53+i,-91-i*.55,100,182,'paper',13);
    panel(g,-47,-72,88,143,'shade',3);
    line(g,'M-17-82h28M-14 81H9','heavy');
    if(kind==='play'){
      panel(g,-42,-37,78,59,'paper',3);
      symbol(g,'play',-22,-27,38,true);
      line(g,'M-40 38h74','guide');
      line(g,'M-40 38h44','accent heavy');
      ring(g,4,38,4,'solid accent');
    }else{
      symbol(g,kind,-29,-56,52,true);
      for(let j=0;j<3;j++){
        ring(g,-32,15+17*j,3,'solid');
        line(g,'M-19 '+(15+17*j)+'h'+(j===2?28:48));
      }
    }
  }
  function server(s,on=true) {
    const g=part(s,0,0,1,9);
    for(let j=0;j<3;j++){
      const y=30-j*43;
      block(g,-82,y,119,35,48);
      panel(g,-72,y+8,55,18,'shade',2);
      ring(g,-62,y+17,3,on?'solid accent':'');
      line(g,'M-52 '+(y+17)+'h26','fine');
      for(let i=0;i<6;i++)line(g,'M'+(-4+i*6)+' '+(y+9)+'v16','fine');
      if(on)line(g,'M46 '+(y+12)+'l30-17','accent heavy');
    }
  }
  function storage(s,on=true) {
    for(let j=0;j<3;j++){
      const y=22-39*j;
      const body='M-63 '+y+'v32a63 19 0 0 0 126 0v-32';
      line(s,body,'paper');
      line(s,body,'shade');
      oval(s,0,y,63,19,'paper');
      ring(s,34,y+32,4,on?'solid accent':'');
      line(s,'M-48 '+(y+23)+'l16 5m-16 2 16 5','fine');
    }
    oval(s,0,-56,45,12,'guide');
  }

  function appliance(s,kind) {
    const g=part(s,0,0,1,9);
    if(kind==='heater'){
      for(const x of [-65,34]){
        line(g,'M'+x+' 33v24h24','heavy');
        ring(g,x,61,6,'paper');
        ring(g,x+21,61,6,'paper');
      }
      for(let i=0;i<8;i++){
        const x=-76+i*17;
        block(g,x,-39,12,86,22,'shade');
        line(g,'M'+(x+6)+'-29v65','fine');
      }
      block(g,60,-39,19,86,22);
      ring(g,69,-25,5);
      ring(g,69,-10,3,'solid accent');
      for(let i=0;i<4;i++)line(g,'M'+(i*28-56)+'-60q-7-6 0-13t0-13','accent heavy energized');
    }else if(kind==='appliance'){
      block(g,-65,-57,101,125,39);
      line(g,'M-65-31H36M-65 53H36M-57-46h24');
      ring(g,-13,-44,7,'shade');
      panel(g,4,-49,23,10,'accent tint');
      ring(g,-15,11,34,'shade');
      ring(g,-15,11,27,'paper');
      line(g,'M-40 9q13-9 25 0t25 0a25 25 0 0 1-50 0Z','tint accent energized');
      line(g,'M-32 3l9-10m-3 12 6-7M47-31l15-9v76l-15 9Z','fine');
    }else if(kind==='monitor'){
      const screen=display(s);
      line(screen,'M-69 0h19l10-17 14 29 18-51 16 39h18l10-18 9 18h23','accent heavy energized');
      line(screen,'M-68-42h24m-24 9h12','guide');
    }else{
      // Counterbalanced lamp, with the reflector and light sharing the same axis.
      oval(s,-27,67,48,11,'shade');
      line(s,'M-75 60v7a48 11 0 0 0 96 0v-7','paper');
      oval(s,-27,60,48,11,'paper');
      oval(s,1,60,7,3,'solid');
      line(s,'M-44 59v-14h14v14q-7 4-14 0Z','shade');
      line(s,'M-42 48-76-5l11-6 34 52Z','paper');
      line(s,'M-74-12-9-67l7 9-65 55Z','paper');
      line(s,'M-61-10-12-52M-60-1-36 37','fine');
      for(const [x,y] of [[-37,45],[-70,-7],[-6,-62]]){
        ring(s,x,y,9,'paper');
        ring(s,x,y,3,'solid');
      }
      line(s,'M3-62h17','heavy');
      const head=svgEl('g',{transform:'translate(25 -58) rotate(-23)'});
      s.append(head);
      line(head,'M-31 31-48 109Q0 125 48 109L31 31Z','accent tint energized');
      line(head,'M-10-11v-10q10-6 20 0v10','shade');
      line(head,'M-34 31-18-5Q-14-15 0-15T18-5L34 31Z','paper');
      line(head,'M-19-2Q0-8 19-2M-10 2l-5 15M-3 1l-2 15','fine');
      oval(head,0,31,34,10,'paper');
      oval(head,0,31,29,6,'shade');
      ring(head,0,34,10,'paper');
      ring(head,0,34,10,'accent tint energized');
      line(head,'M-15 48l-8 17M0 53v22M15 48l8 17','accent heavy energized');
    }
  }
  function loadFigure(kind) {
    const s=plateSvg('load',240,200);
    pins(s,[[14,14],[226,14],[14,186],[226,186]]);
    const offset={heater:110,appliance:101,monitor:102,bulb:99};
    appliance(part(s,120,offset[kind]??100,kind==='bulb'?1.1:1.08),kind);
    return s;
  }

  function nodeTrace(samples){
    const s=plateSvg('node-trace',175,40);
    s.setAttribute('preserveAspectRatio','none');
    const xAt=i=>5+11*i;
    for(let i=0;i<16;i++)line(s,'M'+xAt(i)+' 4v32','guide');
    let wave='',prev=null;
    samples.forEach((v,i)=>{
      const x=xAt(16-samples.length+i);
      if(v===null){
        line(s,'M'+(x-4)+' 16l8 8m-8 0 8-8','fine');
      }else{
        const y=v?9:31;
        wave+=prev===null?'M'+x+' '+y:'H'+x+'V'+y;
        if(i===samples.length-1)ring(s,x,y,3,'solid');
      }
      prev=v;
    });
    if(wave)line(s,wave,'heavy');
    return s;
  }

  function shiftPlot(points,limit,start,end,unit){
    const s=plateSvg('shift-plot',500,176);
    for(const y of [26,76,126])line(s,'M28 '+y+'H472','guide');
    label(s,28,20,limit+' '+unit,'code');
    const width=444/points.length;
    points.forEach((pair,i)=>{
      const x=28+width*(i+.5),w=Math.min(30,width*.7);
      if(!pair){line(s,'M'+(x-6)+' 111l12 12m-12 0 12-12','heavy');return;}
      const [total,loss]=pair;
      if(total===0){line(s,'M'+(x-w/2)+' 126h'+w,'heavy');return;}
      const height=100*total/limit;
      panel(s,x-w/2,126-height,w,height,'solid');
      if(loss)panel(s,x-w/2,126-height,w,100*loss/limit,'solid accent');
    });
    label(s,28,155,start,'code');
    label(s,472,155,end,'code','end');
    return s;
  }

  function vegetable(g,x,y){
    const leaf=part(g,x,y);
    line(leaf,'M0 0q-20-4-15-17Q-1-16 0 0q-3-18 9-21Q15-9 0 0q8-11 17-9Q13 1 0 0Z','paper');
    line(leaf,'M-10-12 0 0l6-14M0 0l10-6','fine');
    oval(leaf,0,2,10,7,'paper');
    line(leaf,'M-6 2q2 5 9 3','accent');
  }
  function washerDrawing(g,on,leaking){
    // Open wash tank, spray manifold, overflow and inspection panel.
    for(const x of [-80,42])block(g,x,38,10,21,9,'shade');
    block(g,-92,-3,151,46,41);
    line(g,'M-79-6l27-14H86L57-6Z',on?'accent tint':'shade');
    for(const x of [-63,64])block(g,x,-57,8,36,6);
    block(g,-78,-66,152,10,10);
    for(const x of [-49,-12,25,54]){
      line(g,'M'+(x-2)+'-56v7h6v-7','shade');
      if(on)line(g,'M'+(x+1)+'-46l-9 27m9-27v27m0-27 9 27','accent fine jets');
    }
    vegetable(g,-29,-14);vegetable(g,6,-14);vegetable(g,41,-14);
    panel(g,-80,6,74,28,'shade',5);
    for(let i=0;i<2;i++)line(g,'M-75 '+(15+9*i)+'q8-6 16 0t16 0t16 0t16 0',on?'accent':'fine');
    ring(g,12,20,9,'paper');
    line(g,'M12 20l5-4');
    for(let i=0;i<4;i++)line(g,'M'+(31+5*i)+' 11v17','fine');
    line(g,'M70 18h16v13m-16-5h8v5h8','heavy');
    if(leaking){
      line(g,'M82 34q-13 18 0 19q13-1 0-19Z','solid accent drop');
      oval(g,82,57,14,3,'accent');
    }
  }
  function conveyorDrawing(g,on,worn){
    // The top runs over an exposed drum at either end of the belt.
    for(const x of [-76,44]){
      block(g,x,22,10,38,9);
      line(g,'M'+(x-6)+' 61h22m-11-8 22-31','heavy');
    }
    block(g,-97,-9,162,28,38);
    for(let x=-85;x<55;x+=17)line(g,'M'+x+'-10l35-20','fine');
    panel(g,-103,-9,176,32,'paper',16);
    for(let j=0;j<9;j++){
      const x=-87+18*j;
      const drum=part(g,x,7);
      ring(drum,0,0,j===0||j===8?12:7,j===8&&worn?'accent tint':'shade');
      ring(drum,0,0,2,'solid');
      if(j===0||j===8)line(drum,'M-8 0H8M0-8V8',on?'accent spindle':'fine');
    }
    const bed=svgEl('svg',{x:-79,y:-55,width:165,height:46,viewBox:'-79 -55 165 46',overflow:'hidden'});
    const load=part(bed,0,0);
    if(on)load.setAttribute('class','plant-produce');
    for(const x of [-106,-51,4,59])vegetable(load,x,-24);
    g.append(bed);
    line(g,'M-43 39h76m-7-6 7 6-7 6',on?'heavy accent feed':'guide dash');
    if(worn)line(g,'M48-6l8 6-4 8 9 5-7 8','accent heavy');
  }


  function motorDrawing(g,on) {
    // Cast feet, slotted fan guard and cooling ribs.
    block(g,-84,54,112,8,45);
    for(const x of [-70,1]){
      block(g,x,32,18,18,17,'shade');
      block(g,x-5,49,28,5,15);
    }
    line(g,'M-79-34a20 34 0 0 0 0 68h34v-68Z','paper');
    for(let y=-18;y<=18;y+=9)line(g,'M'+(-93+y*y/110)+' '+y+'h12','fine');
    line(g,'M-56-42a23 42 0 0 0 0 84h90v-84Z','paper');
    line(g,'M-48-42a23 42 0 0 0 0 84M26-42a23 42 0 0 0 0 84','fine');
    for(const y of [-32,-24,-13,0,13,24,32]){
      const x=-43-23*Math.sqrt(1-(y/42)**2);
      line(g,'M'+x+' '+y+'h64','heavy');
    }
    // Terminal box with a cable gland and indicator.
    block(g,-52,-57,45,20,19);
    block(g,-55,-62,51,6,19,'shade');
    block(g,-61,-50,9,10,7,'shade');
    line(g,'M-61-45q-12 0-15 12');
    ring(g,-38,-47,3,on?'solid accent':'');
    line(g,'M-28-47h12','fine');
    // End shield, four through bolts and a keyed drive shaft.
    oval(g,34,0,23,42,'paper');
    oval(g,36,0,18,33,'shade');
    for(const x of [20,48])for(const y of [-26,26])ring(g,x,y,3,'paper');
    line(g,'M36-20a12 20 0 0 0 0 40h14v-40Z','paper');
    oval(g,50,0,12,20,'paper');
    oval(g,50,0,9,15,on?'accent heavy':'fine');
    line(g,'M50-10a6 10 0 0 0 0 20h43v-20Z','paper');
    line(g,'M62-10v-4h22v4M62-6h22','fine');
    oval(g,93,0,6,10,'paper');
    const end=part(g,93,0);
    line(end,'M-4 0h8M0-4v8',on?'accent spindle':'fine');
  }

  function machineFigure(kind,running,device={}) {
    const s=plateSvg('machine',240,200);
    pins(s,[[14,14],[226,14],[14,186],[226,186]]);
    const hot=running?'accent heavy':'guide dash';
    const g=part(s,120,94,1,9);
    if(kind==='washer')washerDrawing(g,running,device.leak&&!device.lost);
    else if(kind==='belt')conveyorDrawing(g,running,(device.worn||device.critical||device.broken)&&!device.lost);
    else if(kind==='motor')motorDrawing(g,running);
    else if(kind==='sensor'){
      block(g,-85,41,131,18,44);
      for(let i=0;i<7;i++)ring(g,-75+i*18,50,5,'shade');
      block(g,-49,-53,12,69,11,'shade');
      block(g,-61,-59,87,10,16);
      block(g,-21,-57,44,23,19);
      ring(g,-10,-46,3,running?'solid accent':'');
      line(g,'M0-34l-21 64h42Z',running?'tint accent beam':'guide dash');
      line(g,'M0-34V30m-20 0h40',hot);
      block(g,-70,0,36,37,21);
      line(g,'M-58 0v12h9V0M-58 0l21-12');
    }else{
      line(g,'M-88 4H86v38H-88Z','shade');
      oval(g,86,23,13,19,'paper');
      oval(g,86,23,8,13);
      for(const x of [-55,42]){
        oval(g,x,23,18,31,'shade');
        oval(g,x+6,23,18,31,'paper');
      }
      line(g,'M-48-2H43L24 45Q0 68-25 45Z','paper');
      line(g,'M-26 0l8-21h32l10 21Z','shade');
      line(g,'M-5-21v-32H5v32M-28-21h56','heavy');
      oval(g,0,-53,49,17,'shade');
      oval(g,0,-57,49,17,'paper');
      oval(g,0,-57,41,12,hot);
      line(g,'M-41-57h82M0-69v24',hot);
      ring(g,0,-57,5,'paper');
      line(g,running?'M-28 23H24l-8-8m8 8-8 8':'M-9 13l18 18m0-18-18 18','accent heavy');
    }
    line(s,'M39 186H201','guide');
    if(running)line(s,'M87 186h66m-8-6 8 6-8 6','accent heavy');
    if(device.fault||device.lost||device.worn||device.leak||device.critical||device.broken){
      line(s,'M190 36l14-25 14 25Z','paper accent');
      line(s,'M204 20v7m0 4v.1','accent heavy');
    }
    return s;
  }


  function serviceAtlas(it=false,state=null) {
    const s=state?plateSvg('network-live',880,470):drawing('infrastructure');
    const g=part(s,state?0:32,state?0:63,state?1:.93);
    const on=id=>state?.[id]!==false;
    function route(d,ids){
      const live=ids.every(on);
      line(g,d,live?'accent heavy':'dash');
    }
    function equipment(id,x,y,draw,title,k=.54) {
      const body=part(g,x,y,k);
      draw(body,on(id));
      if(!on(id)){
        body.setAttribute('opacity','.43');
        ring(g,x+36,y-25,14,'paper accent');
        line(g,'M'+(x+30)+' '+(y-31)+'l12 12m0-12-12 12','accent heavy');
      }
      label(g,x,y+68,title,'name','middle');
    }
    route('M152 175H230V68H359',['proxy']);
    route('M230 175V239H270',['proxy','app']);
    route('M230 175H622V208',['proxy','php']);
    route('M363 239H434',['proxy','app','db']);
    route('M670 239H742',['proxy','php','sql']);
    ring(g,230,175,5,'solid');
    label(g,109,92,'HTTPS','code','middle');
    equipment('proxy',109,175,server,'NGINX',.6);
    equipment('static',409,68,p=>display(p,'globe'),state?(it?'Sito statico':'Static site'):'Angular');
    equipment('app',314,239,p=>display(p,'code'),'Strapi');
    equipment('db',468,239,storage,'MongoDB');
    equipment('php',622,239,p=>display(p,'gear'),'PHP-FPM');
    equipment('sql',776,239,storage,'MariaDB');
    line(g,'M36 335H844','guide');
    label(g,52,401,it?'POSTA':'MAIL','code');
    route('M245 389H421',['smtp','dkim']);
    const mail=icon=>p=>{
      const face=part(p,0,0,1,9);
      block(face,-72,-43,122,89,20);
      symbol(face,icon,-47,-36,72,true);
    };
    equipment('smtp',203,389,mail('mail'),'Postfix');
    equipment('dkim',459,389,mail('shield'),'OpenDKIM');
    equipment('imap',737,389,server,'Dovecot');
    return s;
  }


  function drawing(name) {
    const s=plateSvg(name,880,466);
    s.setAttribute('viewBox','0 34 880 466');
    return s;
  }
  function line(s,d,style='') {
    s.append(svgEl('path',{d,class:'draft '+style}));
  }
  function panel(s,x,y,width,height,style='',rx=0) {
    s.append(svgEl('rect',{x,y,width,height,rx,class:'draft '+style}));
  }
  function ring(s,cx,cy,r,style='') {
    s.append(svgEl('circle',{cx,cy,r,class:'draft '+style}));
  }
  function label(s,x,y,value,style='name',anchor='start') {
    const node=svgEl('text',{x,y,'text-anchor':anchor,class:'drawing-label '+style});
    node.textContent=value;
    s.append(node);
  }
  function pins(s,points) {
    for(const [x,y] of points) line(s,'M'+(x-6)+' '+y+'h12m-6 -6v12','guide');
  }

  function industrialAtlas(it=false) {
    const s=drawing('industry');
    // Orthographic elevation. Only the signal from the selected sensor is highlighted.
    pins(s,[[38,89],[842,89],[38,346],[842,346]]);
    line(s,'M38 365H842M89 348H780','guide');
    label(s,62,132,it?'Motore':'Motor');
    label(s,62,104,'M1','code');
    line(s,'M164 121h24v31l-24 23','fine');
    ring(s,164,175,3,'solid');
    label(s,640,102,'S1','code accent');
    label(s,640,131,it?'Sensore':'Sensor');
    line(s,'M625 119H558','fine accent');
    // Conveyor with drive wheels, axle bolts and a pair of steel legs.
    for(const x of [295,731]) {
      panel(s,x,307,18,40,'shade');
      line(s,'M'+(x-9)+' 347h36m-18 -9l'+(x<400?30:-30)+' -30','heavy');
    }
    panel(s,229,264,562,48,'paper heavy',24);
    line(s,'M254 270h510M254 306h510','fine');
    for(let i=0;i<16;i++){
      const x=255+i*34;
      ring(s,x,288,13,'shade');
      ring(s,x,288,3,'solid');
    }
    // Motor casing, terminal, cooling fins and the pulley driving the belt.
    panel(s,87,211,152,14,'shade');
    panel(s,71,186,132,66,'paper heavy',15);
    panel(s,91,177,96,82,'paper heavy',5);
    panel(s,107,162,41,15,'shade',2);
    panel(s,104,257,72,11,'shade');
    line(s,'M60 268h155M136 268v79m-13 7h27M99 268l37 31 39-31','heavy');
    for(let y=188;y<252;y+=10) line(s,'M101 '+y+'h76','fine');
    for(let y=201;y<=237;y+=8) line(s,'M76 '+y+'h8','fine');
    line(s,'M203 211h34v14h-34M237 218l1 70M269 218l1 70','heavy');
    for(const [x,y] of [[253,218],[254,288]]){
      ring(s,x,y,16,'paper heavy');
      ring(s,x,y,6,'shade');
      ring(s,x,y,2,'solid');
    }
    // Two packages in transit.
    for(const x of [339,626]){
      panel(s,x,192,101,72,'paper heavy',2);
      panel(s,x+42,192,17,28,'shade');
      line(s,'M'+(x+10)+' 253v-19h26v19z','fine');
      for(const dx of [15,19,23,29,32]) line(s,'M'+(x+dx)+' 238v11','fine');
      line(s,'M'+(x+76)+' 248v-16m-5 5 5-5 5 5m5 11v-16m-5 5 5-5 5 5','fine');
    }
    // Optical head and its detection zone.
    line(s,'M513 151L469 263H571L527 151Z','tint accent');
    line(s,'M520 149V264','dash accent');
    line(s,'M490 113h-20v-24h100v24h-20','fine');
    panel(s,489,105,62,37,'paper heavy',6);
    panel(s,506,142,28,10,'solid accent',2);
    ring(s,502,122,4,'solid accent');
    line(s,'M515 122h23','fine');
    for(let i=0;i<3;i++) line(s,'M'+(477+i*25)+' 321l7 6-7 6','accent');
    // Route the cable around the equipment to the trace, never across the labels.
    line(s,'M520 89V74H813V402H765','accent');
    ring(s,813,402,5,'solid accent');
    symbol(s,'sensor',47,396,47,true);
    label(s,111,410,'OPC UA','code');
    label(s,111,440,it?'S1 · Presenza':'S1 · Presence','name');
    line(s,'M327 390v65M361 421h412','guide');
    line(s,'M366 440H418V402H483V440H578V402H642V440H704V402H765','heavy accent');
    ring(s,765,402,5,'solid accent');
    return s;
  }

  function phoneBody(s,x,y,w,h,accent=false){
    rect(s,x,y,w,h,accent?'selected':'phone',17);rect(s,x+9,y+19,w-18,h-38,'screen',9);
    stroke(s,'M'+(x+w*.37)+' '+(y+10)+'h'+w*.26+'M'+(x+w*.37)+' '+(y+h-9)+'h'+w*.26,'ink');
  }
  function mobileAtlas(it=false) {
    const s=drawing('mobile');
    pins(s,[[38,89],[842,89],[38,458],[842,458]]);
    // A conceptual loyalty pass. The irregular bars do not encode a customer ID.
    panel(s,237,88,215,370,'shade heavy',32);
    panel(s,231,82,215,370,'paper heavy',32);
    panel(s,243,96,191,341,'fine',22);
    line(s,'M229 155v23m0 12v37M449 174v27M314 107h46M311 426h55','heavy');
    ring(s,373,107,3,'solid');
    symbol(s,'bag',260,124,32);
    label(s,304,148,it?'Spesa':'Shopping','name');
    panel(s,258,169,161,111,'shade',9);
    for(const [offset,w] of [[0,3],[7,2],[13,5],[22,3],[30,1],[35,4],[42,1],[47,5],[56,3],[64,2],[70,6],[82,3],[88,1],[93,5],[102,2],[108,4],[117,2],[123,5]]){
      panel(s,275+offset,185,w,43,'solid');
    }
    label(s,338,258,it?'Carta offline':'Offline card','sub','middle');
    panel(s,258,297,161,51,'tint accent',8);
    line(s,'M272 310h15l14 14-13 13-16-16Z','accent');
    ring(s,279,317,2,'solid accent');
    label(s,311,331,it?'Offerta':'Offer','sub accent');
    line(s,'M257 368h163','guide');
    symbol(s,'card',274,381,26);
    symbol(s,'pin',327,381,26,true);
    symbol(s,'user',380,381,26);
    // Proximity is a separate input, independent of the native messaging bridge.
    label(s,112,202,'Beacon','name','middle');
    line(s,'M112 218v36','guide');
    panel(s,86,291,52,63,'paper heavy',14);
    ring(s,112,320,13,'tint accent');
    ring(s,112,320,5,'solid accent');
    for (const r of [47,63,79]) {
      const dx=Math.round(r*.8), dy=Math.round(r*.6);
      line(s,'M'+(112+dx)+' '+(320-dy)+'a'+r+' '+r+' 0 0 1 0 '+dy*2,'accent');
    }
    line(s,'M204 321H258','dash accent');
    ring(s,258,321,4,'solid accent');
    // Exploded view of web, bridge and device layers.
    line(s,'M452 269H561','accent heavy');
    ring(s,452,269,5,'solid accent');
    line(s,'M587 148V383M797 148V383','dash guide');
    for(const [y,title,icon,active] of [[145,'WebView','monitor',false],[264,'Cordova','code',true],[383,'iOS · Android','phone',false]]){
      const offset=y-33;
      const side=active?'accent tint':'shade';
      line(s,'M548 '+(y+19)+'h234l46 -52v15l-46 52H548Z',side);
      line(s,'M548 '+(y+19)+'l46 -52h234l-46 52Z','paper heavy');
      line(s,'M782 '+(y+19)+'v15','fine');
      if(active) line(s,'M548 '+(y+19)+'l46 -52h234l-46 52Z','tint accent');
      symbol(s,icon,587,offset+9,34,active);
      label(s,635,y+1,title,active?'name accent':'name');
    }
    line(s,'M682 185v30m-7-7 7 7 7-7m-14-16 7-7 7 7M682 304v30m-7-7 7 7 7-7m-14-16 7-7 7 7','accent');
    return s;
  }

  function energyAtlas(it=false) {
    const s=drawing('energy');
    // Match the initial dynamic lighting example.
    symbol(s,'gauge',46,110,66,true);
    label(s,131,127,it?'LIMITE':'LIMIT','code');
    label(s,131,171,'3000 W','title');
    const x=332, scale=0.16;
    label(s,x,107,'3000 W','name');
    label(s,x+3100*scale,107,'3100 W','name','end');
    panel(s,x,127,3100*scale,34,'shade');
    panel(s,x+3000*scale,127,100*scale,34,'accent tint');
    line(s,'M813 160l12-32','accent fine');
    line(s,'M812 116v57','heavy');
    label(s,x,192,it?'Dopo la regolazione':'After dimming','sub');
    label(s,x+3100*scale,192,it?'Richiesta':'Demand','sub','end');
    line(s,'M435 208V242M120 242H760','fine');
    const loads=[
      ['heater',it?'Riscaldatore':'Heater','1800 W'],
      ['appliance',it?'Elettrodomestico':'Appliance','750 W'],
      ['monitor','Computer','350 W'],
      ['bulb',it?'Luci':'Lighting','200 → 100 W']
    ];
    loads.forEach(([icon,title,watts],i)=>{
      const x=[120,333,546,760][i];
      ring(s,x,242,5,'solid accent');
      line(s,'M'+x+' 249v45','accent');
      const device=part(s,x,354,.69);
      appliance(device,icon);
      label(s,x,428,title,'sub','middle');
      label(s,x,465,watts,'name','middle');
    });
    return s;
  }

  function travelAtlas(it=false){
    const s=drawing('travel');
    pins(s,[[38,89],[842,89],[38,458],[842,458]]);
    // A ship in elevation and three separate channels above a perforated itinerary.
    const ship=part(s,68,124,1.08);
    line(ship,'M0 94H338L292 140H34Z','shade');
    line(ship,'M13 109H322M20 121H309','accent');
    for(let i=0;i<4;i++){
      const x=22+19*i,y=75-18*i;
      panel(ship,x,y,265-34*i,18,'paper');
      for(let j=0;j<20-3*i;j++)panel(ship,x+7+12*j,y+6,6,5,'shade');
    }
    line(ship,'M98 21l-9-24h42l9 24M159 21l-9-24h42l9 24','accent tint');
    line(ship,'M224 21V-9m-12 10h24M224-6l34 45M-10 143H321M19 150H90m13 0h163','fine');
    const channels=it?['Sito pubblico','Portale partner','Rete di agenzie']:['Public site','Partner portal','Agency network'];
    ['CARNIVAL','COSTAEXTRA','WELCOME'].forEach((name,i)=>{
      const y=137+i*60;
      label(s,494,y,name,'name');
      label(s,810,y,channels[i],'sub','end');
      line(s,'M494 '+(y+12)+'H810','guide');
    });
    line(s,'M52 329H828V411H52Z','paper heavy');
    const stops=it?['Voucher','Volo','Transfer','Soggiorno']:['Voucher','Flight','Transfer','Stay'];
    ['ticket','plane','bus','bed'].forEach((icon,i)=>{
      const x=52+i*194;
      if(i)line(s,'M'+x+' 330v81','dash');
      symbol(s,icon,x+14,349,42,true);
      label(s,x+68,379,stops[i],'name');
    });
    label(s,440,457,it?'Viaggio composto':'Composed trip','name','middle');
    return s;
  }

  function healthAtlas(it=false) {
    const s=drawing('health');
    pins(s,[[38,96],[842,96],[38,458],[842,458]]);
    line(s,'M155 230H726','accent');
    display(part(s,157,225,1.12),'medical');
    label(s,157,374,it?'Clinica':'Clinic','name','middle');
    label(s,157,405,'NEOPED','code','middle');
    handset(part(s,721,222,1.18),'chat');
    label(s,721,374,it?'Paziente':'Patient','name','middle');
    label(s,721,405,'NEOSTAR','code','middle');
    block(s,321,117,220,246,19);
    const flows=it?['Messaggi','Appuntamenti','Documenti','Prescrizioni']:['Messages','Appointments','Documents','Prescriptions'];
    ['chat','calendar','file','clipboard'].forEach((icon,i)=>{
      const y=153+i*58;
      if(i)line(s,'M340 '+(y-28)+'h183','guide');
      symbol(s,icon,339,y-16,32,i===0);
      label(s,388,y+7,flows[i],'sub');
    });
    line(s,'M336 396H528l-10-9m10 30H336l10 9','accent');
    return s;
  }

  function videoAtlas(it=false,streaming=false){
    const s=drawing('video');
    pins(s,[[38,96],[842,96],[38,458],[842,458]]);
    if(streaming){
      const stages=[
        [130,it?'Sorgente':'Source','Input'],
        [440,it?'Servizi video':'Video services','api.video'],
        [741,'Client','Web / mobile']
      ];
      line(s,'M178 219H702','accent');
      const cam=part(s,134,212,1,9);
      line(cam,'M-22 4v45l-39 60m39-60 39 60m-39-60v69','heavy');
      block(cam,-82,-47,104,75,27);
      block(cam,-63,-65,48,18,14,'shade');
      panel(cam,-66,-30,65,41,'shade');
      ring(cam,-51,-18,4,'solid accent');
      line(cam,'M40-29H72V13H40Z','paper');
      oval(cam,72,-8,14,24,'shade');
      oval(cam,72,-8,9,16,'paper accent');
      server(part(s,440,223,1.16));
      for(let i=0;i<3;i++)line(s,'M'+(554+17*i)+' '+(194-12*i)+'q'+(19+12*i)+' '+(25+12*i)+' 0 '+(50+24*i),'accent');
      handset(part(s,741,212,1.1),'play');
      stages.forEach(([x,title,sub])=>{
        label(s,x,360,title,'name','middle');
        label(s,x,389,sub,'sub','middle');
      });
      label(s,440,430,'LARAVEL / VUE','code','middle');
    }else{
      block(s,37,96,807,158,13,'shade');
      for(let j=0;j<41;j++)for(const y of [101,245])panel(s,43+j*19.5,y,11,5,'paper');
      for(let i=0;i<6;i++){
        const x=48+i*136;
        panel(s,x,108,118,132,i===2||i===4?'accent tint':'paper',6);
        symbol(s,'film',x+12,122,28,i===2||i===4);
        if(i<2) line(s,'M'+(x+16)+' 188l18-20 16 14 14-18 18 24','fine');
        else if(i<4){for(let j=0;j<3;j++) panel(s,x+16+j*32,168,22,40,'shade',2);}
        else {for(let j=0;j<3;j++) line(s,'M'+(x+16)+' '+(176+j*16)+'q20 -10 40 0t36 0','fine');}
        label(s,x+59,285,'F'+String(i+1).padStart(2,'0'),'code','middle');
      }
      line(s,'M48 313H832','guide');
      line(s,'M48 332l88-6 92 8 83-50 59 52 58-8 62 6 93-50 60 58 68 6 84-8','heavy');
      line(s,'M311 85V360M583 85V360','accent');
      symbol(s,'scissors',296,378,28,true);
      symbol(s,'scissors',568,378,28,true);
      label(s,334,430,it?'Taglio 01':'Cut 01','sub');
      label(s,606,430,it?'Taglio 02':'Cut 02','sub');
    }
    return s;
  }
  function aiAtlas(it=false){
    const s=drawing('ai');
    pins(s,[[38,96],[842,96],[38,458],[842,458]]);
    line(s,'M208 155H287V330H203M287 243H620','accent');
    ring(s,287,243,5,'solid accent');
    for(const [y,icon,name,sub] of [[155,'file',it?'Contesto':'Context',it?'Richiesta':'Request'],[330,'chat','Prompt',it?'Input':'Input']]){
      block(s,53,y-52,188,100,15);
      symbol(s,icon,61,y-22,43);
      label(s,113,y-4,name);
      label(s,113,y+27,sub,'sub');
    }
    const layers=[[343,3],[438,5],[533,3]];
    layers.forEach(([x,count],i)=>{
      if(!i)return;
      for(let j=0;j<count;j++){
        const y=243+(j-(count-1)/2)*49;
        for(let k=0;k<layers[i-1][1];k++){
          line(s,'M'+(x-95)+' '+(243+(k-(layers[i-1][1]-1)/2)*49)+'L'+x+' '+y,'guide');
        }
      }
    });
    for(const [x,count] of layers)for(let j=0;j<count;j++){
      const y=243+(j-(count-1)/2)*49;
      ring(s,x,y,12,'paper');
      ring(s,x,y,7,x===438?'solid accent':'shade');
    }
    label(s,438,396,it?'MODELLO A.I.':'A.I. MODEL','code','middle');
    display(part(s,720,235,1.19),'circuit');
    label(s,720,396,it?'Simulazione':'Simulation','name','middle');
    label(s,48,452,it?'Generazione ≠ verifica':'Generation ≠ verification','sub');
    return s;
  }
  function powerTrace(){
    const s=plateSvg('power-trace',612,260);
    const x=i=>64+31*i, y=watts=>215-60*(watts-2);
    for(let w=2;w<=5;w++){
      line(s,'M64 '+y(w)+'H560','guide');
      label(s,52,y(w)+6,w+' W','sub','end');
    }
    for(const i of [0,4,9,13,16])label(s,x(i),246,i+1,'sub','middle');
    label(s,583,246,'ms','sub','middle');
    line(s,'M64 35V215H560','fine');
    const ink=svgEl('path',{class:'draft heavy'}),signal=svgEl('path',{class:'draft heavy accent dash'});
    const cursor=svgEl('path',{class:'draft fine'});
    const first=svgEl('circle',{r:7,class:'draft paper heavy'}),second=svgEl('circle',{r:4,class:'draft accent solid'});
    s.append(ink,signal,cursor,first,second);
    const points=series=>'M'+series.map((w,i)=>x(i)+' '+y(w)).join('L');
    return {element:s,update(a,b,i){
      ink.setAttribute('d',points(a));signal.setAttribute('d',points(b));
      cursor.setAttribute('d','M'+x(i)+' 27V215');
      first.setAttribute('cx',x(i));first.setAttribute('cy',y(a[i]));
      second.setAttribute('cx',x(i));second.setAttribute('cy',y(b[i]));
    }};
  }


  // Cumulative difference between the two idle power levels, in µJ.
  function balancePlot(it,threshold,max,delta){
    const s=plateSvg('balance',620,272);
    const x=t=>80+500*t/max,y=t=>213-168*t/max;
    const costY=y(threshold),cross=x(threshold);
    const decimal=v=>String(v).replace('.',it?',':'.');
    for(const t of [0,max/2,max]){
      line(s,'M80 '+y(t)+'H580','guide');
      label(s,64,y(t)+7,Math.round(t*delta),'sub','end');
      label(s,x(t),245,t/1000,'sub',t===max?'end':'middle');
    }
    label(s,38,25,'µJ','sub','middle');
    label(s,584,245,'ms','sub');
    line(s,'M80 40V213H580','fine');
    line(s,'M'+cross+' '+costY+'V213','guide dash');
    label(s,cross,245,decimal(threshold/1000),'name accent','middle');
    line(s,'M80 '+costY+'H580','heavy dash');
    label(s,569,costY+27,it?'Costo extra':'Extra cost','sub','end');
    line(s,'M80 213L580 45','accent fine');
    label(s,562,33,it?'Recupero':'Recovered','sub accent','end');
    ring(s,cross,costY,6,'paper');
    const trace=svgEl('path',{class:'draft heavy accent'});
    const cursor=svgEl('path',{class:'draft fine'});
    const tip=svgEl('circle',{r:7,class:'draft paper accent heavy'});
    s.append(trace,cursor,tip);
    return {element:s,update(t){
      trace.setAttribute('d','M80 213L'+x(t)+' '+y(t));
      cursor.setAttribute('d','M'+x(t)+' '+costY+'V'+y(t));
      tip.setAttribute('cx',x(t));tip.setAttribute('cy',y(t));
    }};
  }


  function fpgaAtlas(it=false,live=false) {
    const s=live?plateSvg('fpga-live',880,386):drawing('hardware');
    const board=live?part(s,0,-36):s;
    // Axonometric lattice. Only the highlighted region is reconfigurable.
    const point=(i,j,z=0)=>[315+(i-j)*32,92+(i+j)*16+z];
    const shape=points=>'M'+points.map(args=>point(...args).join(' ')).join('L')+'Z';
    for (let n=.5;n<8;n+=.5) {
      const [x,y]=point(n,8,14);
      line(board,'M'+x+' '+y+'l-13 6v10l-9 5','fine');
      const [u,v]=point(8,n,14);
      line(board,'M'+u+' '+v+'l13 6v10l9 5','fine');
    }
    line(board,shape([[0,8],[8,8],[8,8,23],[0,8,23]]),'shade');
    line(board,shape([[8,0],[8,8],[8,8,23],[8,0,23]]),'shade');
    line(board,shape([[0,0],[8,0],[8,8],[0,8]]),'paper heavy');
    for(let i=0;i<8;i++){
      for(let j=0;j<8;j++){
        const active=i>=5 && j>=1 && j<5;
        line(board,shape([[i+.1,j+.1],[i+.9,j+.1],[i+.9,j+.9],[i+.1,j+.9]]),
          active?'tint accent logic-cell':'fine guide');
      }
    }
    line(board,shape([[5,1],[8,1],[8,5],[5,5]]),'accent heavy');
    const [xa,ya]=point(2.5,4.5), [xb,yb]=point(6.5,3);
    line(board,'M'+xa+' '+ya+'V118H60','fine');
    ring(board,xa,ya,5,'solid');
    label(board,60,104,it?'Logica fissa':'Fixed logic');
    if(live) {
      // The live views share the same replaceable section of the chip.
      const patch=part(board,0,0);
      patch.setAttribute('class','filter-patch');
      for(let j=1;j<=4;j++)for(let i=5;i<8;i++){
        const a=i+.1,b=j+.1,c=i+.9,d=j+.9;
        line(patch,shape([[a,d,-22],[c,d,-22],[c,b,-22],[c,b],[c,d],[a,d]]),'paper');
        line(patch,shape([[a,d,-22],[c,d,-22],[c,b,-22],[c,b],[c,d],[a,d]]),'accent tint');
        line(patch,shape([[a,b,-22],[c,b,-22],[c,d,-22],[a,d,-22]]),'paper accent');
        line(patch,shape([[a,b,-22],[c,b,-22],[c,d,-22],[a,d,-22]]),'accent tint');
      }
      if(live==='filter'){
        // Three illustrative wiring patterns, all confined to the same patch.
        const wiring=part(patch,0,0);
        const title=svgEl('text',{x:637,y:151,class:'drawing-label title accent'});
        line(board,'M'+xb+' '+(yb-22)+'H580V142H618','accent');
        board.append(title);
        label(board,637,190,it?'Filtro attivo':'Active filter','name');
        line(board,'M637 213H830','guide');
        label(board,637,251,it?'Regione':'Dynamic','sub');
        label(board,637,278,it?'dinamica':'region','sub');
        return {element:s,configure(name){
          title.textContent=name;
          wiring.replaceChildren();
          const pattern=part(wiring,0,0);
          pattern.setAttribute('class','fpga-wires');
          const routes={
            Posterize:[[0,1,2],[3,4,5],[6,7,8],[9,10,11]],
            Sobel:[[0,1,4,3,6,7,10,9],[2,5,8,11]],
            FAST:[[0,1,2,5,8,11,10,9,6,3,0],[4,7]]
          };
          for(const route of routes[name]){
            const points=route.map(i=>point(5.5+i%3,1.5+Math.floor(i/3),-22));
            line(pattern,'M'+points.map(p=>p.join(' ')).join('L'),'heavy');
            for(const [x,y] of points)ring(pattern,x,y,5,'solid');
          }
        }};
      }
      line(board,'M'+xb+' '+(yb-22)+'H580V122H626','accent');
      ring(board,xb,yb-22,5,'solid accent');
      label(board,637,131,it?'Filtro':'Filter','title filter-patch');
      label(board,637,131,it?'Vuoto':'Blank','title blank-patch');
      label(board,637,162,it?'Regione dinamica':'Dynamic region','name');
      line(board,'M602 204H842','guide');
      label(board,602,247,it?'Pausa':'Idle time','name');
      const time=svgEl('text',{x:602,y:292,class:'drawing-label title accent'});
      const track=svgEl('rect',{x:602,y:319,height:20,class:'draft tint accent'});
      panel(board,602,319,240,20,'shade');
      board.append(time,track);
      const mark=svgEl('path',{class:'draft heavy'});
      board.append(mark);
      label(board,602,373,'0','sub');
      label(board,842,373,'2 ms','sub','end');
      return {element:s,update(value,threshold,max,formatted){
        const x=602+240*threshold/max;
        mark.setAttribute('d','M'+x+' 310v37');
        track.setAttribute('width',240*value/max);
        time.textContent=formatted;
        s.setAttribute('class','study study-project study-fpga-live'+(value>threshold?' paid':''));
      }};
    }
    line(s,'M'+xb+' '+yb+'H579V180H614M579 244V309H614','accent');
    ring(s,xb,yb,5,'solid accent');
    ring(s,579,244,5,'solid accent');
    panel(s,615,133,217,94,'accent tint',5);
    symbol(s,'chip',634,157,46,true);
    label(s,703,188,it?'Filtro':'Filter');
    panel(s,615,262,217,94,'dash',5);
    symbol(s,'chip',634,286,46);
    label(s,703,317,it?'Vuoto':'Blank');
    label(s,724,397,it?'Regione dinamica':'Dynamic region','name','middle');
    return s;
  }

  function hardwareAtlas(it){
    const s=drawing('hardware');
    pins(s,[[38,96],[842,96],[38,458],[842,458]]);
    line(s,'M143 222H721','accent');
    // Exploded CPU, socket and board.
    const cpu=part(s,155,223,.98);
    for(const y of [35,21,-40]){
      const plane=part(cpu,0,y);
      const w=y===-40?72:105;
      const shape='M-'+w+' 0l'+w+' '+(-w/2)+' '+w+' '+w/2+' -'+w+' '+w/2+'Z';
      line(part(plane,0,9),shape,'shade');
      line(plane,shape,'paper');
      line(plane,shape,y===-40?'tint accent':'shade');
    }
    for(let i=0;i<8;i++){
      const n=i*8;
      line(cpu,'M'+(n-62)+' '+(n/2-29)+'v31M'+(62-n)+' '+(n/2-29)+'v31','fine');
    }
    label(s,155,354,'Hardware','name','middle');
    label(s,155,386,it?'CPU / dispositivi':'CPU / devices','sub','middle');
    const terminal=part(s,435,214,1,8);
    block(terminal,-94,-61,175,126,17);
    line(terminal,'M-94-35H81M-70-11l14 10-14 10m23 2h30','heavy');
    label(terminal,-70,46,'/proc · /sys','code');
    label(s,435,354,'Linux','name','middle');
    label(s,435,386,'Rust / Tauri','sub','middle');
    display(part(s,724,223,1.1),'code');
    label(s,724,354,'React UI','name','middle');
    label(s,724,386,it?'Sola lettura':'Read-only','sub','middle');
    line(s,'M215 424H676','guide dash');
    label(s,440,458,it?'USB · Avviabile':'USB · Bootable','sub','middle');
    return s;
  }
  function identityAtlas(it=false) {
    const s=drawing('identity');
    // Shared responsibilities across two teams, not the topology of a customer system.
    for(const x of [37,457]){
      panel(s,x,95,386,138,'shade',9);
      line(s,'M'+(x+134)+' 117v94','guide');
    }
    // Browser window, with three controls and a pointer.
    panel(s,60,130,89,66,'paper',6);
    line(s,'M60 147h89M73 160h33m-33 10h22','fine');
    for(let i=0;i<3;i++)ring(s,71+i*9,139,2,'solid accent');
    line(s,'M114 167l34 19-16 4 9 16-8 4-9-16-10 11Z','paper accent');
    label(s,196,160,'Innovation','title');
    label(s,196,193,it?'Portale demo':'Demo portal','sub');
    // Identity document, with a seal indicating a verified identity.
    panel(s,476,126,87,63,'paper',7);
    ring(s,501,150,9);
    line(s,'M486 176q1-21 15-13 14-8 15 13M525 142h26m-26 10h17','fine');
    line(s,'M547 155l25 9v12q0 20-25 34-25-14-25-34v-12Z','paper accent');
    line(s,'M535 179l8 8 15-16','heavy accent');
    label(s,614,160,'Identity','title');
    label(s,614,193,it?'Identità digitale':'Digital identity','sub');
    line(s,'M230 233v38h420v-38M440 271v36M158 331v-24h564v24M440 307v24','fine');
    for(const x of [158,440,722]) ring(s,x,307,5,'solid accent');
    ring(s,440,271,6,'solid accent');
    const areas=it
      ? [['layers','Architettura','Componenti'],['search','Sicurezza','Audit esterni'],['code','Rilasci','Librerie condivise']]
      : [['layers','Architecture','Components'],['search','Security','External audits'],['code','Releases','Shared libraries']];
    areas.forEach(([icon,name,detail],i)=>{
      const x=158+i*282;
      ring(s,x,366,35,i===1?'tint accent':'shade');
      symbol(s,icon,x-20,346,40,i===1);
      label(s,x,435,name,'name','middle');
      label(s,x,466,detail,'sub','middle');
    });
    return s;
  }

  function medicationAtlas(it){
    const s=drawing('health');
    pins(s,[[38,96],[842,96],[38,458],[842,458]]);
    // Illustrative stock, schedule and reminder. No patient records.
    line(s,'M169 238H702','accent');
    const bottle=part(s,139,220);
    line(bottle,'M-57-53q0-12 18-21v-26h78v26q18 9 18 21v117a57 15 0 0 1-114 0Z','paper');
    line(bottle,'M-46-101v25a46 12 0 0 0 92 0v-25Z','shade');
    oval(bottle,0,-101,46,12,'paper');
    for(let i=-4;i<=4;i++)line(bottle,'M'+(9*i)+' '+(-85-i*i*.28)+'v15','fine');
    line(bottle,'M-57-34a57 13 0 0 0 114 0v76a57 13 0 0 1-114 0Z','shade');
    symbol(bottle,'medical',-30,-16,60,true);
    const pills=part(s,219,292,1,11);
    block(pills,-40,-55,74,108,7);
    for(let i=0;i<3;i++)for(const x of [-20,13]){
      oval(pills,x,i*33-35,12,14,'shade');
      oval(pills,x,i*33-38,12,13,'paper');
    }
    label(s,161,420,it?'Farmaci':'Cabinet','name','middle');
    const cal=part(s,428,246,1,8);
    block(cal,-100,-82,172,156,30);
    line(cal,'M-100-42H72','heavy');
    for(const x of [-72,43])panel(cal,x,-98,10,35,'paper',5);
    for(let i=0;i<5;i++)for(let j=0;j<3;j++)
      panel(cal,i*30-84,j*30-23,20,20,i===2&&j===1?'solid accent':'shade');
    label(s,425,420,it?'Orari':'Schedule','name','middle');
    handset(part(s,717,237,1.29),'heart');
    block(s,591,241,172,64,7);
    symbol(s,'medical',605,253,40,true);
    line(s,'M656 263h86m-86 18h63');
    label(s,717,420,it?'Promemoria':'Reminder','name','middle');
    return s;
  }
  function leadershipAtlas(it) {
    const s=drawing('network');
    // From platform constraints to a reviewable change. No customer fields or screens.
    const labels=it
      ? ['Piattaforma','Requisiti','Verifica']
      : ['Platform','Requirements','Review'];
    pins(s,[[38,101],[842,101],[38,448],[842,448]]);
    display(part(s,148,239,1.04),'code');
    for(const x of [256,551]){
      line(s,'M'+x+' 244h68m-8-8 8 8-8 8','accent');
    }
    panel(s,389,151,134,173,'shade',4);
    panel(s,374,163,134,173,'paper',4);
    panel(s,359,176,134,173,'paper heavy',4);
    for(let i=0;i<3;i++){
      const y=212+i*49;
      ring(s,387,y,11,'tint accent');
      line(s,'M381 '+y+'l5 4 8-10','accent');
      line(s,'M416 '+(y-5)+'h57m-57 11h34','fine');
    }
    line(s,'M730 160l80 42v89l-80 42-80-42v-89Z','heavy shade');
    line(s,'M650 202l80 42 80-42M730 244v89M684 184l80 42v32l13-7v-32l-80-42','fine');
    ring(s,790,299,36,'paper');
    ring(s,790,299,36,'tint accent');
    line(s,'M774 299l11 12 21-25','heavy accent');
    [148,426,730].forEach((x,i)=>label(s,x,401,labels[i],'name','middle'));
    return s;
  }

  function domainAtlas(id,base,it){
    const map={
      banking:it?['Applicazione','Servizi','Oracle']:['Application','Services','Oracle'],
      psicologia:it?['Pagamenti','App mobile','Contenuti']:['Payments','Mobile app','Content API'],
      cami:it?['Audio e video','Rete e regia','Servizi web']:['Audio & video','Network & control','Web services'],
      concurrent:it?['Client','Server socket','Sincronizzazione']:['Clients','Socket server','Synchronization']
    };
    const labels=map[id];
    const s=drawing(base);
    pins(s,[[40,111],[840,111],[40,447],[840,447]]);
    const xs=[155,440,725];
    line(s,id==='concurrent'?'M287 235H705':'M157 235H721','accent');
    if(id==='banking'){
      const bank=part(s,155,232,1.08,9);
      block(bank,-98,65,182,14,18);
      for(let x=-80;x<80;x+=44){
        block(bank,x,-19,16,79,10,'shade');
        panel(bank,x-4,-28,24,9,'paper');
        panel(bank,x-4,56,24,9,'paper');
      }
      line(bank,'M-105-29L-8-91 93-29Z','paper');
      line(bank,'M-78-37L-9-80 65-37Z','shade');
      ring(bank,-8,-53,8,'accent');
      server(part(s,440,235,1.2));
      storage(part(s,725,235,1.18));
    }else if(id==='psicologia'){
      const wallet=part(s,153,242,1.02,10);
      block(wallet,-68,-86,164,103,7,'shade');
      panel(wallet,-68,-70,164,17,'solid');
      block(wallet,-98,-29,164,103,7);
      panel(wallet,-80,-10,36,26,'accent tint',5);
      line(wallet,'M-80 42h24m10 0h24m10 0h24m10 0h24M-80 57h71','heavy');
      handset(part(s,440,229,1.28),'heart');
      for(let i=2;i>=0;i--){
        const page=part(s,707+i*14,245-i*14,1,8);
        block(page,-61,-78,128,160,6);
        symbol(page,'file',-46,-63,40,true);
        for(let j=0;j<5;j++)line(page,'M-42 '+(j*16-10)+'h'+(j===4?54:88));
      }
    }else if(id==='cami'){
      const cam=part(s,155,201,.95,9);
      block(cam,-82,-47,104,75,27);
      block(cam,-63,-65,48,18,14,'shade');
      panel(cam,-66,-30,65,41,'shade');
      line(cam,'M40-29H72V13H40Z','paper');
      oval(cam,72,-8,14,24,'shade');
      oval(cam,72,-8,9,16,'paper accent');
      line(cam,'M-22 4v45l-39 60m39-60 39 60m-39-60v69','heavy');
      const mic=part(s,155,321,.7);
      block(mic,-16,-42,32,72,8,'shade');
      panel(mic,-18,-47,36,36,'paper',8);
      line(mic,'M0 30v28m-28 0h56','heavy');
      display(part(s,440,209,1.08),'play');
      const router=part(s,440,322,.9);
      block(router,-72,-12,144,36,13);
      line(router,'M-59-12v-38m118 38v-38','heavy');
      for(let j=0;j<5;j++)ring(router,-45+j*22,5,3,'solid accent');
      display(part(s,725,211,1.04),'clipboard');
      handset(part(s,748,306,.63),'clipboard');
      label(s,440,378,'OBS / LAN','code','middle');
      label(s,725,378,'WORDPRESS','code','middle');
    }else{
      display(part(s,145,179,.8),'chat');
      display(part(s,166,291,.8),'chat');
      line(s,'M213 181H287V291H232','accent');
      server(part(s,440,235,1.21));
      for(let j=0;j<4;j++){
        const y=154+52*j;
        line(s,'M588 '+y+'h221','guide');
        block(s,597+j%2*34,y-12,54,24,7);
        block(s,735+(j%2)*18,y-12,38,24,7,'shade');
      }
      line(s,'M705 117V349','accent heavy');
      for(let j=0;j<4;j++)ring(s,705,154+j*52,5,'solid accent');
    }
    xs.forEach((x,i)=>label(s,x,412,labels[i],'name','middle'));
    return s;
  }

  const projectPlates = {
    infrastructure:serviceAtlas,energy:energyAtlas,
    travel:travelAtlas,
    hardware:()=>systemPlate('hardware',['HARDWARE','SYSTEM','INTERFACE']),
    network:()=>systemPlate('network',['INPUT','SERVICE','OUTPUT']),
    identity: identityAtlas,
    industry: industrialAtlas,
    mobile: mobileAtlas,
    health: healthAtlas,
    video: videoAtlas,
    ai: aiAtlas
  };

  function project(id,projectId,lang='en') {
    const it=lang==='it';
    if(projectId==='fpga')return fpgaAtlas(it);
    if(projectId==='metallens')return hardwareAtlas(it);
    if(projectId==='rtm')return videoAtlas(it,true);
    if(projectId==='meedox')return medicationAtlas(it);
    if(projectId==='leonardo')return leadershipAtlas(it);
    if(['banking','psicologia','cami','concurrent'].includes(projectId))return domainAtlas(projectId,id,it);
    const draw=projectPlates[id]||identityPlate;
    return draw(it);
  }

  root.PORTFOLIO_STUDIES = {parametric, signal, field, recursive, clock, hero, project, icon, projectIcon,
    live:{loadFigure,machineFigure,nodeTrace,shiftPlot,serviceAtlas,balancePlot,powerTrace,fpga:(it,mode=true)=>fpgaAtlas(it,mode)}};
})(typeof window !== 'undefined' ? window : globalThis);
