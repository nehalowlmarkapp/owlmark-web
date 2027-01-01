/* Science diagrams (2026-12-23). Drawn by Owlmark as simple labeled line art, in the style state science tests
   use for models and investigations: circuits, ramps, Moon calendars, food webs, shadows, a water-cycle model,
   a stream table, rock layers, Earth's orbit and spin, and light rays. All are original drawings.
   Loaded before app.js, which adds every kind in OWL_FIGS to its figure table and passes in its drawing helpers.
   Any figure can be used as a hot spot: when f.hot = { nm, sel } is passed, its parts become clickable. */
{
const make = ({ svg, esc, T }) => {
  const S = 'stroke="currentColor"', NF = 'fill="none"', DIM = '#8fa9ae', SUN = '#ffc93c', WATER = '#9fd3e6', SAND = '#e6cf9a', DARK = '#10262d';
  // Small targets (a single letter) grow to at least 44 by 40 so a finger can tap them.
  const hot = (f, j, label, x, y, w, h, inner) => { if (!f.hot) return inner; if (w < 44) { x -= (44 - w) / 2; w = 44; } if (h < 40) { y -= (40 - h) / 2; h = 40; } return `<g class="hsv" role="button" tabindex="0" data-h="${j}" data-nm="${f.hot.nm}" aria-pressed="${f.hot.sel.includes(j)}" aria-label="${esc(label)}"><rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${inner}</g>`; };
  const line = (x1, y1, x2, y2, o = 'stroke-width="2.5"') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${S} ${o} stroke-linecap="round"/>`;
  const arrow = (x1, y1, x2, y2, o = 'stroke-width="2"', col = 'currentColor') => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, s) => `${(x2 - 9 * Math.cos(a) + s * 4.5 * Math.sin(a)).toFixed(1)},${(y2 - 9 * Math.sin(a) - s * 4.5 * Math.cos(a)).toFixed(1)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 6 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 6 * Math.sin(a)).toFixed(1)}" stroke="${col}" ${o} stroke-linecap="round"/><polygon points="${x2},${y2} ${p(0, 1)} ${p(0, -1)}" fill="${col}"/>`; };
  const sunIcon = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SUN}" ${S} stroke-width="1.5"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${(x + (r + 4) * Math.cos(a)).toFixed(1)}" y1="${(y + (r + 4) * Math.sin(a)).toFixed(1)}" x2="${(x + (r + 10) * Math.cos(a)).toFixed(1)}" y2="${(y + (r + 10) * Math.sin(a)).toFixed(1)}" ${S} stroke-width="2" stroke-linecap="round"/>`; }).join('');
  const title = f => f.title ? `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p>` : '';

  /* ---- Circuit: one battery and one or two branches (loops), each a list of parts on its own wire ---- */
  const part = (p, x, y) => {
    const lab = p.label ? T(x, y + 44, p.label, 'font-size="18"') : '';
    if (p.t === 'bulb') return `<circle cx="${x}" cy="${y - 17}" r="15" ${NF} ${S} stroke-width="2.5"/><path d="M${x - 5} ${y - 3} v-12 q5 -10 10 0 v12" ${NF} ${S} stroke-width="1.5"/><rect x="${x - 8}" y="${y - 3}" width="16" height="10" rx="2" fill="currentColor"/>` + lab;
    if (p.t === 'buzzer') return `<path d="M${x - 16} ${y + 2} a16 16 0 0 1 32 0z" fill="${DIM}" ${S} stroke-width="2.5"/><rect x="${x - 20}" y="${y + 2}" width="40" height="7" rx="2" fill="currentColor"/><circle cx="${x}" cy="${y - 17}" r="3" fill="currentColor"/>` + lab;
    if (p.t === 'motor') return `<circle cx="${x}" cy="${y}" r="16" ${NF} ${S} stroke-width="2.5"/>` + T(x, y + 6, 'M', 'font-size="16" font-weight="700"') + lab;
    if (p.t === 'switch') return `<circle cx="${x - 18}" cy="${y}" r="4" fill="currentColor"/><circle cx="${x + 18}" cy="${y}" r="4" fill="currentColor"/>` + (p.open ? line(x - 18, y, x + 12, y - 20, 'stroke-width="3"') : line(x - 18, y, x + 18, y, 'stroke-width="3"')) + lab;
    return `<circle cx="${x - 18}" cy="${y}" r="4" fill="currentColor"/><circle cx="${x + 18}" cy="${y}" r="4" fill="currentColor"/>` + T(x, y - 10, p.q || '?', 'font-size="15" font-weight="700"') + lab; // a gap for testing objects
  };
  const circuit = f => {
    const loops = f.loops, xL = 50, xR = 390, yT = 46, ys = loops.map((_, i) => 140 + i * 96), yB = ys[ys.length - 1], bx = 220;
    let c = line(xL, yT, bx - 34, yT) + line(bx + 36, yT, xR, yT) + line(xL, yT, xL, yB) + line(xR, yT, xR, yB);
    c += `<rect x="${bx - 34}" y="${yT - 14}" width="62" height="28" rx="4" fill="${DIM}" ${S} stroke-width="2"/><rect x="${bx + 28}" y="${yT - 6}" width="8" height="12" fill="currentColor"/>` + T(bx - 20, yT + 6, '−', 'font-size="16" font-weight="700"') + T(bx + 16, yT + 6, '+', 'font-size="16" font-weight="700"') + T(bx, yT - 22, f.battery || 'Battery', 'font-size="18"');
    let n = 0;
    loops.forEach((ps, i) => { const y = ys[i], xs = ps.map((_, k) => xL + (k + 1) * (xR - xL) / (ps.length + 1)); let from = xL;
      ps.forEach((p, k) => { c += line(from, y, xs[k] - 19, y); from = xs[k] + 19; c += hot(f, n++, p.label || p.t, xs[k] - 34, y - 40, 68, 90, part(p, xs[k], y)); });
      c += line(from, y, xR, y); });
    return title(f) + svg(440, yB + 56, f.alt || 'A circuit diagram', c);
  };

  /* ---- Ramp with a rolling object and a block or a distance to measure ---- */
  const ramp = f => {
    const H = f.h || 70, gy = 170, tx = 70, fx = 250, ty = gy - H;
    let c = line(20, gy, 430, gy, 'stroke-width="3"') + `<polygon points="${tx},${ty} ${tx},${gy} ${fx},${gy}" fill="${SAND}" ${S} stroke-width="2.5" stroke-linejoin="round"/>`;
    const a = Math.atan2(H, fx - tx), ox = tx + 22, oy = ty + 22 * Math.tan(a) - 11 / Math.cos(a) + 2;
    c += f.obj === 'car' ? `<g transform="rotate(${(a * 180 / Math.PI).toFixed(1)} ${ox} ${oy})"><rect x="${ox - 15}" y="${oy - 8}" width="30" height="11" rx="3" fill="#e8492e" ${S} stroke-width="1.5"/><circle cx="${ox - 8}" cy="${oy + 5}" r="4.5" fill="currentColor"/><circle cx="${ox + 8}" cy="${oy + 5}" r="4.5" fill="currentColor"/></g>` : `<circle cx="${ox}" cy="${oy + 1}" r="9" fill="${WATER}" ${S} stroke-width="2"/>`;
    c += T(ox + 34, oy - 12, f.objLabel || (f.obj === 'car' ? 'Toy car' : 'Marble'), 'font-size="13" text-anchor="start"');
    if (f.heightLabel) c += arrow(40, gy - 2, 40, ty + 2, 'stroke-width="1.5"') + arrow(40, ty + 2, 40, gy - 2, 'stroke-width="1.5"') + T(34, (gy + ty) / 2 + 4, f.heightLabel, `font-size="13" text-anchor="middle" transform="rotate(-90 28 ${(gy + ty) / 2})"`);
    if (f.block) c += `<rect x="${fx + 14}" y="${gy - 28}" width="34" height="28" fill="${DIM}" ${S} stroke-width="2"/>` + T(fx + 31, gy - 36, f.blockLabel || 'Block', 'font-size="13"');
    if (f.dist) c += arrow(fx + (f.block ? 52 : 6), gy + 16, 410, gy + 16, 'stroke-width="1.5"') + arrow(410, gy + 16, fx + (f.block ? 52 : 6), gy + 16, 'stroke-width="1.5"') + T((fx + 410) / 2 + 20, gy + 34, f.dist, 'font-size="13"');
    if (f.surface) c += T(340, gy - 8, f.surface, 'font-size="13"');
    return title(f) + svg(450, 210, f.alt || 'A ramp', c);
  };

  /* ---- Moon phase calendar: one month, phases worked out from the day of the new moon (29.5-day cycle) ---- */
  const moon = (cx, cy, r, p) => { // p: 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter
    const k = Math.cos(2 * Math.PI * p), rx = Math.max(0.01, Math.abs(k) * r).toFixed(2), wax = p < 0.5;
    let lit = '';
    if (p > 0.005 && p < 0.995) lit = Math.abs(p - 0.5) < 0.005 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f6ecb6"/>`
      : `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 ${wax ? 1 : 0} ${cx} ${cy + r} A${rx} ${r} 0 0 ${(k > 0) === wax ? 0 : 1} ${cx} ${cy - r}Z" fill="#f6ecb6"/>`;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${DARK}"/>${lit}<circle cx="${cx}" cy="${cy}" r="${r + 0.5}" ${NF} stroke="${DIM}" stroke-width="0.8"/>`;
  };
  const mooncal = f => {
    const cw = 66, ch = 62, x0 = 2, y0 = 26, rows = Math.ceil((f.start + f.days) / 7), show = f.show || [1, f.days];
    let c = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => T(x0 + i * cw + cw / 2, 18, d, 'font-size="13" font-weight="700"')).join('');
    for (let r = 0; r < rows; r++) for (let k = 0; k < 7; k++) { const d = r * 7 + k - f.start + 1, x = x0 + k * cw, y = y0 + r * ch;
      c += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" ${NF} stroke="${DIM}"/>`;
      if (d >= 1 && d <= f.days) { c += T(x + 5, y + 15, String(d), 'font-size="12" text-anchor="start"');
        if (d >= show[0] && d <= show[1]) { const p = ((((d - f.newDay) % 29.5) + 29.5) % 29.5) / 29.5; c += moon(x + cw / 2 + 5, y + ch / 2 + 5, 19, p); } } }
    return `<p style="margin:0 0 4px;font-weight:700">${esc(f.month)}</p>` + svg(x0 * 2 + cw * 7, y0 + rows * ch + 2, f.alt || `A calendar for ${f.month} showing the phase of the Moon on each day`, c);
  };
  const phases = f => { // a row of labeled Moon phases, e.g. to put in order or to pick from
    const w = 86, c = f.list.map((q, i) => hot(f, i, q.label, i * w + 6, 6, w - 12, 96, moon(i * w + w / 2, 42, 24, q.p) + T(i * w + w / 2, 90, q.label, 'font-size="14" font-weight="700"'))).join('');
    return title(f) + svg(f.list.length * w, 108, f.alt || 'Phases of the Moon', c);
  };

  /* ---- Food web: levels from producers (bottom) upward; arrows point from the food to the animal that eats it ---- */
  const web = f => {
    const W = f.w || 460, lv = f.levels, H = 46 + (lv.length - 1) * 84 + 30, pos = {};
    lv.forEach((names, i) => names.forEach((nm, k) => { pos[nm] = { x: (k + 1) * W / (names.length + 1), y: H - 30 - i * 84, w: Math.max(54, nm.length * 7.6 + 22) }; }));
    let c = '';
    for (const [a, b] of f.links) { const A = pos[a], B = pos[b]; if (!A || !B) continue;
      if (Math.abs(A.y - B.y) < 2) { const d = B.x > A.x ? 1 : -1; c += arrow(A.x + d * A.w / 2, A.y - 2, B.x - d * B.w / 2 - d * 2, B.y - 2); }
      else { const up = B.y < A.y ? -1 : 1; c += arrow(A.x, A.y + up * 15, B.x + (A.x - B.x) * 0.12, B.y - up * 17); } }
    let n = 0;
    lv.forEach(names => names.forEach(nm => { const q = pos[nm]; c += hot(f, n++, nm, q.x - q.w / 2 - 4, q.y - 19, q.w + 8, 38, `<rect x="${q.x - q.w / 2}" y="${q.y - 15}" width="${q.w}" height="30" rx="8" fill="${nm === '?' ? SUN : 'none'}" ${S} stroke-width="2"/>` + T(q.x, q.y + 5, nm, 'font-size="14"')); }));
    if (f.sun) { const p0 = pos[lv[0][0]]; c += sunIcon(26, H - 30, 11) + arrow(48, H - 30, p0.x - p0.w / 2 - 4, p0.y, 'stroke-width="2" stroke-dasharray="4 4"'); }
    return title(f) + svg(W, H, f.alt || 'A food web. Arrows point from the food to the animal that eats it.', c);
  };

  /* ---- Shadows: one small picture per time of day ---- */
  const shadow = f => `${title(f)}<div style="display:flex;flex-wrap:wrap;gap:10px">` + f.suns.map(s => {
    const W = 240, gy = 150, px = s.side === 'R' ? 128 : 112, ph = 56, a = s.alt * Math.PI / 180, d = s.side === 'R' ? 1 : -1, len = Math.min(120, ph / Math.tan(a));
    const sx = px + d * 96 * Math.cos(a), sy = Math.max(24, gy - ph - 96 * Math.sin(a) * 0.9);
    let c = line(8, gy, W - 8, gy, 'stroke-width="3"') + `<line x1="${px}" y1="${gy}" x2="${(px - d * len).toFixed(1)}" y2="${gy}" stroke="${DIM}" stroke-width="9" stroke-linecap="round"/>` + line(px, gy, px, gy - ph, 'stroke-width="5"');
    c += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(px - d * len).toFixed(1)}" y2="${gy}" stroke="${DIM}" stroke-width="1.5" stroke-dasharray="5 5"/>` + sunIcon(+sx.toFixed(1), +sy.toFixed(1), 11);
    c += T(W / 2, gy + 22, s.label, 'font-size="14" font-weight="700"');
    return svg(W, 180, `${s.label}: the Sun is ${s.alt > 55 ? 'high' : s.alt > 30 ? 'partway up' : 'low'} in the sky`, c); }).join('') + '</div>';

  /* ---- Water cycle model in a bowl ---- */
  const bowl = f => {
    const P = [['Lamp', 70, 34, 96, 32], ['Ice cubes', 262, 62, 330, 34], ['Plastic wrap', 330, 84, 396, 62], ['Drops', 252, 112, 396, 112], ['Cup', 258, 160, 396, 150], ['Warm water', 170, 186, 96, 220]];
    const use = f.parts || [0, 1, 2, 3, 4, 5], names = use.map((i, n) => f.letters ? 'ABCDEF'[n] : P[i][0]);
    let c = `<path d="M110 84 Q110 204 240 204 Q370 204 370 84" fill="none" ${S} stroke-width="3"/><path d="M128 166 Q150 200 240 200 Q330 200 352 166Z" fill="${WATER}"/>`;
    c += `<path d="M104 84 Q240 104 376 84" ${NF} ${S} stroke-width="2.5"/><rect x="222" y="150" width="36" height="34" fill="none" ${S} stroke-width="2.5"/><rect x="224" y="174" width="32" height="8" fill="${WATER}"/>`;
    c += `<rect x="226" y="70" width="16" height="15" rx="3" fill="#dff1f7" ${S} stroke-width="1.5"/><rect x="246" y="72" width="16" height="15" rx="3" fill="#dff1f7" ${S} stroke-width="1.5"/>`;
    c += [200, 226, 252, 280].map((x, i) => `<path d="M${x} ${100 + (i % 2) * 2} q-4 7 0 10 q4 -3 0 -10z" fill="${WATER}" ${S} stroke-width="1"/>`).join('') + `<path d="M240 128 q-4 7 0 10 q4 -3 0 -10z" fill="${WATER}" ${S} stroke-width="1"/>`;
    // Desk lamp: base on the table, bent arm, shade and bulb aimed at the bowl
    c += `<rect x="14" y="198" width="52" height="8" rx="3" fill="currentColor"/>` + line(40, 198, 30, 120, 'stroke-width="3.5"') + line(30, 120, 58, 58, 'stroke-width="3.5"') + `<circle cx="30" cy="120" r="4.5" fill="currentColor"/>`;
    c += `<path d="M48 40 L72 30 L100 66 L62 82Z" fill="${DIM}" ${S} stroke-width="2" stroke-linejoin="round"/><path d="M66 80 Q88 88 97 67Z" fill="${SUN}" ${S} stroke-width="1.5"/>`;
    c += [0, 1, 2].map(i => arrow(98 + i * 3, 80 + i * 10, 150 + i * 14, 108 + i * 18, 'stroke-width="1.5" stroke-dasharray="4 4"', '#d99a00')).join('');
    use.forEach((i, n) => { const [, ax, ay, lx, ly] = P[i], w = f.letters ? 30 : names[n].length * 7.4 + 12;
      c += hot(f, n, names[n], lx - 6, ly - 18, w, 26, `<line x1="${ax}" y1="${ay}" x2="${lx}" y2="${ly - (ly > ay ? 12 : -2)}" stroke="${DIM}" stroke-width="1.2"/>` + T(lx, ly, names[n], `font-size="${f.letters ? 16 : 13}" font-weight="${f.letters ? 700 : 400}" text-anchor="start"`)); });
    return title(f) + svg(490, 246, f.alt || 'A model of the water cycle: a covered bowl of warm water under a lamp, with ice on the cover and a cup in the middle', c);
  };

  /* ---- Stream table: a tilted tray of sand with water poured at the high end ---- */
  const stream = f => {
    let c = `<polygon points="40,70 330,40 440,150 70,196" fill="${SAND}" ${S} stroke-width="2.5" stroke-linejoin="round"/><polygon points="330,128 440,150 70,196 60,150" fill="${WATER}" opacity=".9"/><polygon points="60,150 330,128 440,150 70,196" ${NF} ${S} stroke-width="1"/>`;
    c += `<path d="M300 62 Q250 80 262 100 Q276 120 210 126 Q190 130 196 142" ${NF} stroke="#3d8fb0" stroke-width="7" stroke-linecap="round"/><path d="M196 140 l-38 22 l30 8 l44 -6 l10 -14z" fill="#c9a45c" ${S} stroke-width="1"/>`;
    c += line(40, 70, 40, 196, 'stroke-width="2"') + line(40, 196, 70, 196, 'stroke-width="2"') + `<rect x="18" y="196" width="60" height="8" fill="currentColor"/>`;
    c += `<path d="M330 14 l-18 12 l12 6z" fill="${DIM}" ${S} stroke-width="1.5"/>` + arrow(318, 30, 304, 54, 'stroke-width="1.5" stroke-dasharray="3 3"', '#3d8fb0');
    const P = f.letters ? [['A', 300, 62, 372, 54], ['B', 262, 100, 400, 104], ['C', 194, 152, 110, 122]] : [['Water poured here', 318, 22, 348, 20], ['Channel', 262, 100, 396, 100], ['Sand', 110, 100, 60, 46], ['Pool of water', 330, 164, 372, 196]];
    P.forEach(([nm, ax, ay, lx, ly], n) => { c += hot(f, n, nm, lx - 14, ly - 18, f.letters ? 30 : nm.length * 7.4 + 12, 26, (f.letters ? `<circle cx="${ax}" cy="${ay}" r="5" fill="#e8492e" ${S} stroke-width="1"/>` : '') + `<line x1="${ax}" y1="${ay}" x2="${lx}" y2="${ly - 4}" stroke="${DIM}" stroke-width="1.2"/>` + T(lx, ly, nm, `font-size="${f.letters ? 16 : 13}" font-weight="${f.letters ? 700 : 400}" text-anchor="start"`)); });
    return title(f) + svg(480, 214, f.alt || 'A stream table: a tilted tray of sand. Water poured at the high end cuts a channel and flows into a pool at the low end.', c);
  };

  /* ---- Rock layers (top layer first), with optional fossils ---- */
  const fossil = (k, x, y) => k === 'shell' ? `<path d="M${x - 10} ${y + 6} a10 10 0 1 1 20 0z" ${NF} ${S} stroke-width="1.5"/>` + [-6, 0, 6].map(d => line(x, y + 6, x + d, y - 3, 'stroke-width="1"')).join('')
    : k === 'fish' ? `<ellipse cx="${x}" cy="${y}" rx="11" ry="5" ${NF} ${S} stroke-width="1.5"/><path d="M${x + 11} ${y} l8 -5 v10z" ${NF} ${S} stroke-width="1.5"/>`
    : k === 'fern' ? line(x - 12, y + 5, x + 12, y - 5, 'stroke-width="1.5"') + [-8, -2, 4, 10].map(d => line(x + d, y - d * 0.4, x + d - 2, y - d * 0.4 - 7, 'stroke-width="1"') + line(x + d, y - d * 0.4, x + d + 3, y - d * 0.4 + 6, 'stroke-width="1"')).join('')
    : k === 'bone' ? line(x - 9, y, x + 9, y, 'stroke-width="3"') + [[-10, -3], [-10, 3], [10, -3], [10, 3]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3" fill="currentColor"/>`).join('') : '';
  const layers = f => { const h = 40, tones = ['#efe3c2', '#d9c08a', '#c9d3cf', '#b99b6b', '#e4d6b0', '#a9b7b3'];
    // The stack is narrow so that a label of about 27 letters fits beside it on a phone.
    let c = f.top ? T(105, 16, f.top, 'font-size="13"') : '';
    f.layers.forEach((l, i) => { const y = 24 + i * h;
      c += hot(f, i, l.label, 18, y + 2, 378, h - 4, `<rect x="20" y="${y}" width="170" height="${h}" fill="${tones[i % tones.length]}" ${S} stroke-width="1.5"/>` + (l.fossil ? [55, 105, 155].map((x, k) => fossil(l.fossil, x, y + h / 2 + (k % 2 ? 4 : -3))).join('') : '') + T(200, y + h / 2 + 5, l.label, 'font-size="14" text-anchor="start"')); });
    return title(f) + `<div style="color:#10262d">${svg(400, 30 + f.layers.length * h, f.alt || 'Layers of rock in a cliff, one on top of another', c)}</div>`;
  };

  /* ---- Earth's orbit: four positions around the Sun, axis tilted the same way at each ---- */
  const orbit = f => { const cx = 230, cy = 122, P = [[52, 122], [230, 40], [408, 122], [230, 204]], names = f.names || ['A', 'B', 'C', 'D'];
    let c = `<ellipse cx="${cx}" cy="${cy}" rx="178" ry="82" ${NF} stroke="${DIM}" stroke-width="1.5" stroke-dasharray="6 6"/>` + sunIcon(cx, cy, 20) + T(cx + 52, cy + 5, 'Sun', 'font-size="13"');
    P.forEach(([x, y], i) => { const dx = cx - x, dy = cy - y, a = Math.atan2(dy, dx) * 180 / Math.PI;
      c += hot(f, i, names[i], x - (i % 2 ? 48 : 30), y - 30, i % 2 ? 80 : 60, i % 2 ? 60 : 80, `<circle cx="${x}" cy="${y}" r="17" fill="#3d8fb0" ${S} stroke-width="1.5"/><path d="M${x} ${y - 17} A17 17 0 0 0 ${x} ${y + 17}Z" fill="${DARK}" opacity=".75" transform="rotate(${(a).toFixed(0)} ${x} ${y})"/>` + line(x - 9, y + 23, x + 9, y - 23, 'stroke-width="2"') + T(x + 13, y - 22, 'N', 'font-size="11"') + `<path d="M${x - 15} ${y + 6} Q${x} ${y + 12} ${x + 16} ${y - 4}" ${NF} stroke="#fff" stroke-width="1"/>` + T(x + (i % 2 ? -34 : 0), y + (i % 2 ? 5 : 44), names[i], 'font-size="16" font-weight="700"')); });
    return title(f) + svg(460, 246, f.alt || 'Earth at four positions in its orbit around the Sun. Earth\'s axis is tilted the same way at every position.', c);
  };

  /* ---- Earth seen from above the North Pole, with sunlight from the left ---- */
  const spin = f => { const cx = 250, cy = 130, r = 70;
    let c = [0, 1, 2, 3].map(i => arrow(20, 70 + i * 40, 128, 70 + i * 40, 'stroke-width="2"', '#d99a00')).join('') + T(74, 50, 'Sunlight', 'font-size="13"');
    c += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#bfe3f0" ${S} stroke-width="2"/><path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r}Z" fill="${DARK}" opacity=".8"/><circle cx="${cx}" cy="${cy}" r="3" fill="currentColor"/>` + T(cx - 8, cy + 24, 'North Pole', 'font-size="12" text-anchor="end"');
    c += `<path d="M${cx + 118} ${cy + 30} A122 122 0 0 0 ${cx + 72} ${cy - 98}" ${NF} ${S} stroke-width="1.5"/><polygon points="${cx + 66},${cy - 103} ${cx + 80},${cy - 101} ${cx + 73},${cy - 90}" fill="currentColor"/>` + T(cx + 162, cy - 50, 'Earth spins', 'font-size="12"');
    (f.points || []).forEach((p, i) => { const a = p.at * Math.PI / 180, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a), lx = cx + (r + 20) * Math.cos(a), ly = cy - (r + 20) * Math.sin(a) + 5;
      c += hot(f, i, p.label, lx - 16, ly - 20, 32, 30, `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#e8492e" ${S} stroke-width="1.5"/>` + T(lx.toFixed(1), ly.toFixed(1), p.label, 'font-size="16" font-weight="700"')); });
    return title(f) + svg(470, 262, f.alt || 'Earth seen from above the North Pole. Sunlight comes from the left, so the left half has day and the right half has night.', c);
  };

  /* ---- Light rays: at a mirror (reflection) or passing from air into water (refraction) ---- */
  const ray = f => { const y = 120, x = 220;
    let c = f.mode === 'water' ? `<rect x="20" y="${y}" width="400" height="80" fill="${WATER}"/>` + line(20, y, 420, y, 'stroke-width="2"') + T(60, y - 10, 'Air', 'font-size="18"') + T(64, y + 24, 'Water', 'font-size="18"')
      : `<rect x="60" y="${y}" width="320" height="10" fill="${DIM}" ${S} stroke-width="1.5"/>` + Array.from({ length: 16 }, (_, i) => line(70 + i * 20, y + 10, 62 + i * 20, y + 20, 'stroke-width="1"')).join('') + T(350, y + 36, 'Mirror', 'font-size="18"');
    c += `<line x1="${x}" y1="${y - 96}" x2="${x}" y2="${y + (f.mode === 'water' ? 78 : 0)}" stroke="${DIM}" stroke-width="1.2" stroke-dasharray="5 5"/>`;
    c += arrow(x - 110, y - 92, x, y, 'stroke-width="3"', '#d99a00');
    const outs = f.mode === 'water' ? [[x + 44, y + 78], [x + 100, y + 78], [x, y + 78], [x - 60, y + 78]] : [[x + 110, y - 92], [x + 40, y - 96], [x + 150, y - 40], [x - 110, y - 92]];
    const L = f.paths || ['A'], show = f.paths ? outs.slice(0, f.paths.length) : [outs[0]];
    show.forEach(([ox, oy], i) => { c += hot(f, i, L[i], ox - 16 + (f.mode === 'water' ? 0 : 4), oy - (f.mode === 'water' ? 8 : 24), 32, 30, arrow(x, y, ox, oy, `stroke-width="3"${f.paths ? ' stroke-dasharray="7 5"' : ''}`, '#d99a00') + (f.paths ? T(ox + (f.mode === 'water' ? 0 : 8), oy + (f.mode === 'water' ? 16 : -6), L[i], 'font-size="16" font-weight="700"') : '')); });
    c += T(x - 118, y - 70, f.inLabel || 'Light', 'font-size="18" text-anchor="end"');
    return title(f) + svg(440, f.mode === 'water' ? 226 : 164, f.alt || (f.mode === 'water' ? 'A ray of light passing from air into water' : 'A ray of light striking a mirror'), c);
  };

  /* ---- A round Earth with people on all sides, each holding a ball; arrows show where the ball falls ---- */
  const globe = f => { const cx = 150, cy = 136, r = 62;
    let c = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#bfe3f0" ${S} stroke-width="2"/><path d="M${cx - 34} ${cy - 34} q22 -12 34 4 q-4 18 -20 20 q-18 -6 -14 -24zM${cx + 14} ${cy + 4} q20 -6 26 12 q-8 22 -20 20 q-12 -14 -6 -32z" fill="#a9d6a0"/><circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/>` + T(cx, cy + 20, 'center', 'font-size="12"');
    f.people.forEach((p, i) => { const a = p.at * Math.PI / 180, R = r + 62, lx = cx + R * Math.cos(a), ly = cy - R * Math.sin(a) + 5;
      c += hot(f, i, p.label, lx - 16, ly - 20, 32, 30, `<g transform="rotate(${90 - p.at} ${cx} ${cy}) translate(${cx} ${cy - r})"><path d="M-5 0 L0 -14 L5 0 M0 -14 L0 -28 M0 -25 L14 -24 M0 -25 L-8 -17" ${NF} ${S} stroke-width="2"/><circle cx="0" cy="-34" r="6" fill="#ffe0bd" ${S} stroke-width="1.5"/><circle cx="18" cy="-24" r="5" fill="#e8492e" ${S} stroke-width="1"/>${f.arrows ? '<path d="M18 -16 L18 -5" stroke="#d2691e" stroke-width="3"/><polygon points="12,-7 24,-7 18,3" fill="#d2691e"/>' : ''}</g>` + T(lx.toFixed(1), ly.toFixed(1), p.label, 'font-size="16" font-weight="700"')); });
    return title(f) + svg(300, 272, f.alt || 'A round Earth with four people standing on different sides of it. Each one holds a ball.', c);
  };

  /* ---- Distance and time graph of one or more trips: x and y = { max, step, label }, lines = [{ pts: [[t, d]...], name, at: [t, d] of the name }] ---- */
  const trip = f => { const x0 = 46, x1 = 322, y0 = 34, y1 = 234, X = t => +(x0 + (x1 - x0) * t / f.x.max).toFixed(1), Y = d => +(y1 - (y1 - y0) * d / f.y.max).toFixed(1), COL = ['#0f7c8c', '#e8492e', '#8a5bd6'];
    let c = '';
    for (let t = 0; t <= f.x.max + 1e-9; t += f.x.step) c += `<line x1="${X(t)}" y1="${y0}" x2="${X(t)}" y2="${y1}" stroke="${DIM}" stroke-width="0.7"/>` + T(X(t), y1 + 18, String(+t.toFixed(2)), 'font-size="13"');
    for (let d = 0; d <= f.y.max + 1e-9; d += f.y.step) c += `<line x1="${x0}" y1="${Y(d)}" x2="${x1}" y2="${Y(d)}" stroke="${DIM}" stroke-width="0.7"/>` + T(x0 - 7, Y(d) + 5, String(+d.toFixed(2)), 'font-size="13" text-anchor="end"');
    c += line(x0, y1, x1, y1) + line(x0, y0, x0, y1) + T(4, 18, f.y.label, 'font-size="14" font-weight="700" text-anchor="start"') + T((x0 + x1) / 2, y1 + 40, f.x.label, 'font-size="14" font-weight="700"');
    f.lines.forEach((l, i) => { c += `<polyline points="${l.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" ${NF} stroke="${COL[i]}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>` + l.pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="${COL[i]}"/>`).join('') + (l.name ? T(X(l.at[0]), Y(l.at[1]), l.name, 'font-size="14" font-weight="700"') : ''); });
    return title(f) + svg(338, y1 + 48, f.alt || `A graph with time across and distance up. ${f.lines.map(l => (l.name ? l.name + ': ' : '') + l.pts.map(p => p[0] + ', ' + p[1]).join('; ')).join('. ')}`, c);
  };

  /* ---- The Moon's path around Earth, seen from above the North Pole, sunlight from the left ---- */
  const moonpath = f => { const cx = 262, cy = 150, R = 104, names = f.names || ['1', '2', '3', '4'], at = [[cx - R, cy], [cx, cy + R], [cx + R, cy], [cx, cy - R]];
    const half = (x, y, r, day) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${day}" ${S} stroke-width="1.5"/><path d="M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r}Z" fill="${DARK}"/>`;
    let c = [0, 1, 2, 3, 4].map(i => arrow(14, 50 + i * 50, 92, 50 + i * 50, 'stroke-width="2"', '#d99a00')).join('') + T(54, 30, 'Sunlight', 'font-size="14"');
    c += `<circle cx="${cx}" cy="${cy}" r="${R}" ${NF} stroke="${DIM}" stroke-width="1.5" stroke-dasharray="6 6"/>` + half(cx, cy, 24, '#bfe3f0') + T(cx, cy + 44, 'Earth', 'font-size="14"');
    at.forEach(([x, y], i) => { const lx = x + [-28, 0, 28, 0][i], ly = y + [6, 34, 6, -24][i]; c += hot(f, i, names[i], x - 24, y - 42, 70, 64, half(x, y, 15, '#f6ecb6') + T(lx, ly, names[i], 'font-size="18" font-weight="700"')); });
    c += T(cx + 78, cy + 98, 'path of the', 'font-size="13" text-anchor="start"') + T(cx + 78, cy + 114, 'Moon', 'font-size="13" text-anchor="start"');
    return title(f) + svg(440, 296, f.alt || 'Earth seen from above with the Moon at four places on its path. Sunlight comes from the left, so the left half of the Moon is lit at each place.', c); };

  /* ---- Eclipse: three bodies in one line; the middle one throws its shadow on the last one ---- */
  const lineup = f => { const o = f.order, solar = o[1] === 'Moon', X = [56, solar ? 236 : 226, 380], cy = 78, rm = solar ? 12 : 30, rl = solar ? 30 : 12;
    const ball = (n, x) => n === 'Sun' ? `<circle cx="${x}" cy="${cy}" r="40" fill="${SUN}" ${S} stroke-width="1.5"/>` : n === 'Moon' ? `<circle cx="${x}" cy="${cy}" r="12" fill="${x === X[2] ? '#a5523a' : '#e9e4d0'}" ${S} stroke-width="1.5"/>` : `<circle cx="${x}" cy="${cy}" r="30" fill="#3d8fb0" ${S} stroke-width="1.5"/>`;
    const e = solar ? X[2] - rl + 1 : 428, he = solar ? 3 : 24;
    let c = `<polygon points="${X[1]},${cy - rm} ${e},${cy - he} ${e},${cy + he} ${X[1]},${cy + rm}" fill="${DARK}" opacity=".45"/>` + [-16, 0, 16].map(d => arrow(104, cy + d, X[1] - rm - 12, cy + d, 'stroke-width="2"', '#d99a00')).join('');
    c += o.map((n, i) => ball(n, X[i])).join('') + (solar ? `<circle cx="${X[2] - 27}" cy="${cy}" r="3.5" fill="${DARK}"/>` : '');
    c += o.map((n, i) => T(X[i], 140, f.names ? f.names[i] : n, 'font-size="15" font-weight="700"')).join('') + T((X[1] + X[2]) / 2 + 2, 36, 'shadow', 'font-size="13"');
    return title(f) + svg(440, 152, f.alt || `${o.join(', ')} in one line. The one in the middle throws its shadow on the last one.`, c); };

  /* ---- Ways in which two plates move ---- */
  const platemove = f => { const w = 142, AR = 'stroke-width="3"';
    const c = f.list.map((q, i) => { const x = i * w + 6, m = x + 65, top = 62, a = '#c9a36a', b = '#8fb08a';
      const bl = (x1, y1, ww, hh, col) => `<rect x="${x1}" y="${y1}" width="${ww}" height="${hh}" fill="${col}" ${S} stroke-width="1.5"/>`;
      const inner = q.move === 'slide' ? bl(x, 30, 130, 34, a) + bl(x, 64, 130, 34, b) + arrow(x + 28, 47, x + 102, 47, AR) + arrow(x + 102, 81, x + 28, 81, AR)
        : q.move === 'push' ? bl(x, top, 65, 36, a) + bl(m, top, 65, 36, b) + arrow(x + 6, 44, m - 8, 44, AR) + arrow(x + 124, 44, m + 8, 44, AR)
        : bl(x, top, 57, 36, a) + bl(m + 8, top, 57, 36, b) + arrow(m - 10, 44, x + 4, 44, AR) + arrow(m + 10, 44, x + 126, 44, AR);
      return hot(f, i, q.label, x - 2, 22, 134, 104, inner + T(m, 122, q.label, 'font-size="16" font-weight="700"')); }).join('');
    return title(f) + svg(f.list.length * w, 132, f.alt || `Two plates at each place. ${f.list.map(q => `${q.label}: the plates ${q.move === 'push' ? 'push together' : q.move === 'pull' ? 'pull apart' : 'slide past each other'}`).join('. ')}.`, `<g style="color:#10262d">${c}</g>`); };

  return { trip, moonpath, lineup, platemove, circuit, ramp, mooncal, phases, web, shadow, bowl, stream, layers, orbit, spin, ray, globe };
};
// Same table as the grade 6-8 figures (figs68.js): each kind is called as fn(figure, helpers).
let kinds = null; const F = window.OWL_FIGS = window.OWL_FIGS || {};
for (const k of ['trip', 'moonpath', 'lineup', 'platemove', 'circuit', 'ramp', 'mooncal', 'phases', 'web', 'shadow', 'bowl', 'stream', 'layers', 'orbit', 'spin', 'ray', 'globe']) F[k] = (f, h) => (kinds = kinds || make(h))[k](f);
}
