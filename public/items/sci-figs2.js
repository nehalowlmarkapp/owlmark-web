/* More science diagrams with parts a child can tap (2026-12-26). Drawn by Owlmark as simple labeled line art:
   the parts of a wave, waves to compare, a plant cell and an animal cell, a flowering plant, a life cycle (or any
   cycle of stages) and pushes on a box. All are original drawings.
   Same rules as sci-figs.js: loaded before app.js, which adds every kind in OWL_FIGS to its figure table and passes
   in its drawing helpers. When f.hot = { nm, sel } is passed, the parts become clickable (a tap-the-picture question). */
{
const make = ({ svg, esc, T }) => {
  const S = 'stroke="currentColor"', NF = 'fill="none"', DIM = '#8fa9ae';
  const hot = (f, j, label, x, y, w, h, inner) => { if (!f.hot) return inner; if (w < 44) { x -= (44 - w) / 2; w = 44; } if (h < 40) { y -= (40 - h) / 2; h = 40; } return `<g class="hsv" role="button" tabindex="0" data-h="${j}" data-nm="${f.hot.nm}" aria-pressed="${f.hot.sel.includes(j)}" aria-label="${esc(label)}"><rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${inner}</g>`; };
  const line = (x1, y1, x2, y2, o = 'stroke-width="2"') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${S} ${o} stroke-linecap="round"/>`;
  const head = (x, y, a, col = 'currentColor') => { const p = s => `${(x - 9 * Math.cos(a) + s * 4.5 * Math.sin(a)).toFixed(1)},${(y - 9 * Math.sin(a) - s * 4.5 * Math.cos(a)).toFixed(1)}`; return `<polygon points="${x},${y} ${p(1)} ${p(-1)}" fill="${col}"/>`; };
  const arrow = (x1, y1, x2, y2, o = 'stroke-width="2"', col = 'currentColor') => { const a = Math.atan2(y2 - y1, x2 - x1); return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 6 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 6 * Math.sin(a)).toFixed(1)}" stroke="${col}" ${o} stroke-linecap="round"/>` + head(x2, y2, a, col); };
  const both = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1); return `<line x1="${(x1 + 6 * Math.cos(a)).toFixed(1)}" y1="${(y1 + 6 * Math.sin(a)).toFixed(1)}" x2="${(x2 - 6 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 6 * Math.sin(a)).toFixed(1)}" ${S} stroke-width="2"/>` + head(x2, y2, a) + head(x1, y1, a + Math.PI); };
  const title = f => f.title ? `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p>` : '';
  const ABC = 'ABCDEFGH';
  // A sine curve from x0 to x1 with n full waves and the given height above and below the rest line at y.
  const sine = (x0, x1, y, n, amp) => { const pts = []; for (let i = 0; i <= 120; i++) { const x = x0 + (x1 - x0) * i / 120; pts.push(`${x.toFixed(1)},${(y - amp * Math.sin(2 * Math.PI * n * i / 120)).toFixed(1)}`); } return `<polyline points="${pts.join(' ')}" ${NF} stroke="#1f7a8c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`; };

  /* ---- Parts of a wave. f.marks lists the parts to letter, in order: crest, trough, wavelength, amplitude ---- */
  const wave = f => { const x0 = 30, x1 = 410, y = 125, A = 55, wl = (x1 - x0) / 2, marks = f.marks || ['crest', 'trough', 'wavelength', 'amplitude'];
    const c1 = x0 + wl / 4, c2 = c1 + wl, t1 = x0 + 3 * wl / 4;
    let c = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${DIM}" stroke-width="2" stroke-dasharray="6 5"/>` + T(x0 + 4, y + 18, 'Rest position', 'font-size="13.5" text-anchor="start"') + sine(x0, x1, y, 2, A);
    const L = (x, yy, t) => T(x, yy, t, 'font-size="19" font-weight="700"');
    marks.forEach((m, j) => { const t = ABC[j];
      if (m === 'crest') c += hot(f, j, 'Part ' + t, c2 - 14, y - A - 28, 64, 52, `<circle cx="${c2}" cy="${y - A}" r="6" fill="#e8492e" ${S} stroke-width="1.5"/>` + L(c2 + 24, y - A + 2, t));
      if (m === 'trough') c += hot(f, j, 'Part ' + t, t1 - 30, y + A - 12, 60, 54, `<circle cx="${t1}" cy="${y + A}" r="6" fill="#e8492e" ${S} stroke-width="1.5"/>` + L(t1, y + A + 26, t));
      if (m === 'wavelength') c += hot(f, j, 'Part ' + t, c1 - 4, 4, wl + 8, 40, line(c1, 26, c1, 40, 'stroke-width="1.5"') + line(c2, 26, c2, 40, 'stroke-width="1.5"') + both(c1, 33, c2, 33) + L((c1 + c2) / 2, 22, t));
      if (m === 'amplitude') c += hot(f, j, 'Part ' + t, c1 - 44, y - A, 54, A, both(c1, y - A + 2, c1, y - 1) + L(c1 - 22, y - A / 2 + 6, t)); });
    return title(f) + svg(440, 226, f.alt || 'A wave drawn as a curve that rises above and dips below a dashed rest line. Letters mark parts of the wave.', c);
  };

  /* ---- Waves to compare. f.rows = [{ label, n: number of waves shown, amp: height from 1 (low) to 3 (tall) }] ---- */
  const waves = f => { const H = 78, rows = f.rows || [];
    let c = ''; rows.forEach((r, i) => { const y = 8 + i * H + H / 2, amp = [0, 10, 20, 30][r.amp] || r.amp;
      c += hot(f, i, r.label, 6, y - H / 2 + 3, 428, H - 6, T(14, y + 5, r.label, 'font-size="16" font-weight="700" text-anchor="start"') + `<line x1="96" y1="${y}" x2="424" y2="${y}" stroke="${DIM}" stroke-width="1.5" stroke-dasharray="6 5"/>` + sine(96, 424, y, r.n, amp)); });
    return title(f) + svg(440, rows.length * H + 16, f.alt || 'Waves drawn one above another so their heights and lengths can be compared', c);
  };

  /* ---- A cell. f.kind = 'plant' (default) or 'animal'. f.parts lists the parts to label, in order.
          f.names = true writes each part's name; otherwise the parts get the letters A, B, C ... ---- */
  const NAMES = { wall: 'Cell wall', membrane: 'Cell membrane', nucleus: 'Nucleus', chloroplast: 'Chloroplast', mito: 'Mitochondrion', vacuole: 'Vacuole', cytoplasm: 'Cytoplasm' };
  const mito = (x, y, r = 0) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="17" ry="9" fill="#f2b279" ${S} stroke-width="1.5"/><path d="M${x - 11} ${y} q4 -7 7 0 t7 0 t7 0" ${NF} ${S} stroke-width="1.2"/></g>`;
  const chloro = (x, y, r = 0) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="17" ry="9" fill="#6fb36a" ${S} stroke-width="1.5"/>${[-8, 0, 8].map(d => `<line x1="${x + d}" y1="${y - 5}" x2="${x + d}" y2="${y + 5}" stroke="#2f6b33" stroke-width="2"/>`).join('')}</g>`;
  const cell = f => { const plant = f.kind !== 'animal', W = 440, Hh = 250;
    let c = '', at;
    if (plant) {
      c += `<rect x="110" y="30" width="220" height="190" rx="14" fill="#a9cf8e" ${S} stroke-width="2.5"/><rect x="119" y="39" width="202" height="172" rx="9" fill="#f3f7e4" ${S} stroke-width="1.5"/>`;
      c += `<path d="M190 100 q40 -22 85 -4 q22 40 2 78 q-48 20 -88 -2 q-18 -36 1 -72z" fill="#cfe8f3" ${S} stroke-width="1.5"/>`;
      c += `<circle cx="158" cy="78" r="22" fill="#cdb8ea" ${S} stroke-width="2"/><circle cx="163" cy="74" r="7" fill="#7b5fb0"/>`;
      c += chloro(288, 66, -15) + chloro(152, 180, 20) + chloro(296, 192, 10) + chloro(222, 60, 0) + mito(150, 132, 70) + mito(250, 198, -5);
      at = { wall: [112, 46, 'L', 46], nucleus: [140, 84, 'L', 98], mito: [140, 134, 'L', 150], cytoplasm: [134, 204, 'L', 204], chloroplast: [302, 62, 'R', 58], vacuole: [278, 130, 'R', 124], membrane: [321, 176, 'R', 190] };
    } else {
      c += `<path d="M118 120 q4 -74 96 -84 q98 -6 112 76 q10 82 -92 98 q-104 8 -116 -90z" fill="#fbeedd" ${S} stroke-width="2.5"/>`;
      c += `<circle cx="212" cy="122" r="30" fill="#cdb8ea" ${S} stroke-width="2"/><circle cx="220" cy="116" r="9" fill="#7b5fb0"/>`;
      c += mito(160, 92, -30) + mito(282, 160, 25) + mito(262, 70, 10) + mito(170, 172, 40) + `<circle cx="286" cy="110" r="9" fill="#cfe8f3" ${S} stroke-width="1.2"/><circle cx="228" cy="184" r="7" fill="#cfe8f3" ${S} stroke-width="1.2"/>`;
      at = { membrane: [124, 84, 'L', 60], nucleus: [184, 126, 'L', 126], cytoplasm: [148, 140, 'L', 192], mito: [296, 158, 'R', 170], vacuole: [294, 108, 'R', 96] };
    }
    (f.parts || Object.keys(at)).forEach((k, j) => { const a = at[k]; if (!a) return; const [px, py, side, ly] = a, left = side === 'L', t = f.names ? NAMES[k] : ABC[j];
      const lx = f.names ? (left ? 100 : 340) : (left ? 58 : 382), ex = f.names ? (left ? 103 : 337) : (left ? 72 : 368);
      const lab = T(lx, ly + 5, t, f.names ? `font-size="14" text-anchor="${left ? 'end' : 'start'}"` : 'font-size="19" font-weight="700"');
      const box = f.names ? [left ? 2 : 337, ly - 24, 101, 48] : [lx - 30, ly - 25, 60, 50];
      c += line(ex, ly, px, py, 'stroke-width="1.2"') + `<circle cx="${px}" cy="${py}" r="2.5" fill="currentColor"/>` + hot(f, j, f.names ? t : 'Part ' + t, ...box, lab); });
    return title(f) + svg(W, Hh, f.alt || (plant ? 'A plant cell: a box-shaped cell with a thick outer wall, a large water-filled space, a round nucleus and small green and orange parts. Lines point to the labeled parts.' : 'An animal cell: a rounded cell with a thin outer edge, a round nucleus and small orange parts. Lines point to the labeled parts.'), c);
  };

  /* ---- A flowering plant with roots, a stem, leaves and a flower. f.parts lists the parts to label, in order ---- */
  const PN = { flower: 'Flower', leaf: 'Leaf', stem: 'Stem', roots: 'Roots' };
  const plant = f => { const gy = 196;
    let c = `<rect x="60" y="${gy}" width="320" height="96" fill="#e6cf9a" opacity=".55"/>` + line(60, gy, 380, gy, 'stroke-width="2.5"');
    c += `<path d="M220 ${gy} v-128" ${NF} stroke="#3f8f46" stroke-width="6" stroke-linecap="round"/>`;
    c += `<path d="M220 ${gy} q-4 40 -34 70 M220 ${gy} q6 44 30 78 M220 ${gy} q-1 30 2 84 M204 ${gy + 40} q-22 8 -38 4 M238 ${gy + 46} q18 4 34 -6 M221 ${gy + 52} q-12 16 -20 30" ${NF} stroke="#8a5a2b" stroke-width="2.5" stroke-linecap="round"/>`;
    c += `<path d="M220 150 q-34 -34 -70 -12 q30 30 70 12z" fill="#6fb36a" ${S} stroke-width="1.5"/><path d="M220 118 q34 -34 70 -12 q-30 30 -70 12z" fill="#6fb36a" ${S} stroke-width="1.5"/>`;
    c += Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<ellipse cx="${(220 + 19 * Math.cos(a)).toFixed(1)}" cy="${(50 + 19 * Math.sin(a)).toFixed(1)}" rx="11" ry="8" transform="rotate(${i * 45} ${(220 + 19 * Math.cos(a)).toFixed(1)} ${(50 + 19 * Math.sin(a)).toFixed(1)})" fill="#f4a6c0" ${S} stroke-width="1.2"/>`; }).join('') + `<circle cx="220" cy="50" r="10" fill="#ffc93c" ${S} stroke-width="1.5"/>`;
    const at = { flower: [246, 50, 'R', 50], leaf: [168, 140, 'L', 140], stem: [223, 174, 'R', 174], roots: [196, 252, 'L', 252] };
    (f.parts || Object.keys(at)).forEach((k, j) => { const [px, py, side, ly] = at[k], left = side === 'L', t = f.names ? PN[k] : ABC[j], lx = left ? 92 : 348;
      c += line(left ? lx + 32 : lx - 32, ly, px, py, 'stroke-width="1.2"') + hot(f, j, f.names ? t : 'Part ' + t, lx - 34, ly - 26, 68, 52, T(lx, ly + 6, t, f.names ? 'font-size="16.5"' : 'font-size="19" font-weight="700"')); });
    return title(f) + svg(440, 296, f.alt || 'A flowering plant growing in soil. It has roots under the ground, a stem, two leaves and a flower at the top. Lines point to the labeled parts.', c);
  };

  /* ---- A cycle: f.stages (3 to 6 names) placed around a ring with arrows from each stage to the next ---- */
  const cycle = f => { const st = f.stages || [], n = st.length, cx = 220, cy = 158, rx = n > 4 ? 136 : 142, ry = 112, bw = n > 4 ? 130 : 152, bh = 46;
    const P = st.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
    const edge = ([x, y], [tx, ty]) => { const dx = tx - x, dy = ty - y, k = Math.min(dx ? (bw / 2 + 5) / Math.abs(dx) : 9, dy ? (bh / 2 + 5) / Math.abs(dy) : 9); return [x + dx * k, y + dy * k]; };
    let c = ''; P.forEach((p, i) => { const q = P[(i + 1) % n], [a, b] = edge(p, q), [d, e] = edge(q, p); c += arrow(a.toFixed(1), b.toFixed(1), +d.toFixed(1), +e.toFixed(1), 'stroke-width="2.5"', '#5c7379'); });
    P.forEach(([x, y], i) => { c += hot(f, i, st[i], x - bw / 2, y - bh / 2, bw, bh, `<rect x="${(x - bw / 2).toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${bw}" height="${bh}" rx="9" fill="#eef6f7" ${S} stroke-width="1.5"/>` + T(x.toFixed(1), (y + 5).toFixed(1), st[i], `font-size="${Math.max(n > 4 ? 14.5 : 15.5, Math.min(20, (bw - 10) / (0.5 * String(st[i]).length))).toFixed(1)}" fill="#10262d"`)); });
    if (f.center) c += T(cx, cy + 5, f.center, 'font-size="17" font-style="italic"');
    return title(f) + svg(440, 316, f.alt || `A cycle with ${n} stages joined by arrows: ${st.join(', then ')}, then back to ${st[0]}.`, c);
  };

  /* ---- Pushes or pulls on a box. f.rows = [{ label, l, r }]: the force from the left and from the right.
          With f.unit the arrows carry numbers (for example 5 N); without it only their lengths differ. ---- */
  const forces = f => { const H = 70, rows = f.rows || [], mx = Math.max(1, ...rows.flatMap(r => [r.l || 0, r.r || 0]));
    let c = ''; rows.forEach((r, i) => { const y = 8 + i * H + H / 2, len = v => 26 + 70 * v / mx, bx = 240;
      let g = T(14, y + 5, r.label, 'font-size="18" font-weight="700" text-anchor="start"') + `<rect x="${bx - 26}" y="${y - 20}" width="52" height="40" rx="4" fill="#d9c08a" ${S} stroke-width="2"/>` + line(bx - 150, y + 21, bx + 150, y + 21, 'stroke-width="1.5"');
      if (r.l) g += arrow(bx - 30 - len(r.l), y, bx - 30, y, 'stroke-width="5"', '#c8452e') + (f.unit ? T(bx - 30 - len(r.l) / 2, y - 9, r.l + ' ' + f.unit, 'font-size="18"') : '');
      if (r.r) g += arrow(bx + 30 + len(r.r), y, bx + 30, y, 'stroke-width="5"', '#2f6fb0') + (f.unit ? T(bx + 30 + len(r.r) / 2, y - 9, r.r + ' ' + f.unit, 'font-size="18"') : '');
      c += hot(f, i, r.label, 6, y - H / 2 + 3, 428, H - 6, g); });
    return title(f) + svg(440, rows.length * H + 16, f.alt || 'Boxes on a table. Arrows show a push on the left side and a push on the right side of each box.' + (f.unit ? '' : ' A longer arrow means a stronger push.'), c);
  };

  /* ---- How we see: a lamp, a book and an eye, with arrows for the light. f.wall = true puts a wall between the book and the eye ---- */
  const sight = f => {
    let c = `<circle cx="70" cy="44" r="20" fill="#ffc93c" ${S} stroke-width="2"/><rect x="61" y="63" width="18" height="14" rx="3" fill="#8fa9ae" ${S} stroke-width="1.5"/>` + T(70, 100, 'lamp', 'font-size="16"');
    c += `<path d="M180 190 q28 -14 48 0 q20 -14 48 0 v34 q-28 -12 -48 2 q-20 -14 -48 -2z" fill="#9fd3e6" ${S} stroke-width="2"/>` + line(228, 190, 228, 225) + T(228, 250, 'book', 'font-size="16"');
    c += `<path d="M346 62 q32 -34 66 0 q-34 30 -66 0z" fill="#fff" ${S} stroke-width="2"/><circle cx="376" cy="60" r="11" fill="#1f7a8c"/><circle cx="376" cy="60" r="5" fill="#10262d"/>` + T(379, 100, 'eye', 'font-size="16"');
    c += arrow(92, 66, 202, 176, 'stroke-width="4"', '#d98a00') + (f.wall ? arrow(250, 176, 292, 138, 'stroke-width="4"', '#d98a00') + `<rect x="297" y="80" width="16" height="110" fill="#b99b6b" ${S} stroke-width="2"/>` + T(305, 210, 'wall', 'font-size="16"') : arrow(250, 176, 352, 82, 'stroke-width="4"', '#d98a00'));
    return title(f) + svg(440, 262, f.alt || 'A lamp, a book and an eye. An arrow for the light goes from the lamp to the book, and a second arrow goes from the book ' + (f.wall ? 'to a wall.' : 'to the eye.'), c);
  };

  /* ---- Pairs of bar magnets. f.rows = [{ label, a: 'NS', b: 'SN', q: true }]: which ends face each other. f.show = 'move' adds arrows (pull together or push apart) ---- */
  const magpair = f => { const H = 84, rows = f.rows || [], W1 = 52, h = 34;
    const mag = (x, y, t) => [...t].map((e, i) => `<rect x="${x + i * W1}" y="${y - h / 2}" width="${W1}" height="${h}" fill="${e === 'N' ? '#f0a39a' : '#a9c9ec'}" ${S} stroke-width="2"/>` + T(x + i * W1 + W1 / 2, y + 7, e, 'font-size="19" font-weight="700" fill="#10262d"')).join('');
    let c = ''; rows.forEach((r, i) => { const y = 6 + i * H + H / 2, pull = r.a[1] !== r.b[0];
      c += T(12, y + 5, r.label, 'font-size="16" font-weight="700" text-anchor="start"') + mag(130, y, r.a) + mag(290, y, r.b) + (r.q ? T(262, y + 8, '?', 'font-size="24" font-weight="700"') : f.show === 'move' ? (pull ? arrow(160, y - 27, 206, y - 27, 'stroke-width="3"', '#2f6b33') + arrow(364, y - 27, 318, y - 27, 'stroke-width="3"', '#2f6b33') : arrow(206, y - 27, 160, y - 27, 'stroke-width="3"', '#c8452e') + arrow(318, y - 27, 364, y - 27, 'stroke-width="3"', '#c8452e')) : ''); });
    return title(f) + svg(440, rows.length * H + 12, f.alt || rows.map(r => `${r.label}: a magnet with its ${r.a[1] === 'N' ? 'north' : 'south'} end facing the ${r.b[0] === 'N' ? 'north' : 'south'} end of another magnet.`).join(' '), c);
  };

  return { wave, waves, cell, plant, cycle, forces, sight, magpair };
};
let kinds = null; const F = window.OWL_FIGS = window.OWL_FIGS || {};
for (const k of ['wave', 'waves', 'cell', 'plant', 'cycle', 'forces', 'sight', 'magpair']) F[k] = (f, h) => (kinds = kinds || make(h))[k](f);
}
