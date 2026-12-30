/* A skill moved to the grade in which a state teaches it (Nehal, 2026-12-30: practice should follow each state's own standards).
   Virginia teaches circles in grade 6 and Florida's list has them in grade 7, for example. Each row below makes a topic in the state's grade
   from questions that we already have in another grade: a copy with its own id and code, marked practice. The full-length test of a state on
   the row may use it, too (std-own.js, LIKE). Other states never see it. Holds no questions. Loaded after std-more.js, before std-own.js.
   Row: [grade, topic id, name, states, topic that it follows, category, sources, lesson]. Source: [grade, topic, test of the question]. */
if (!window.OWL_DATA){ // on the published site topics, lessons and questions come from the server or the page (tools/build-site.cjs)
const BK = window.OWL_BANK, TP = window.OWL_TOPICS, CC = window.OWL_CCSS, LS = window.OWL_LESSONS;
const txt = i => [i.stem, ...(i.choices || []), ...(i.parts || []).flatMap(p => [p.stem, ...(p.choices || [])])].join(' '), code = i => i.align['FL-BEST'] || '';
const c = (re, no) => i => re.test(code(i)) && !(no && no.test(txt(i)));
const w = (re, no) => i => re.test(txt(i)) && !(no && no.test(txt(i)));
const SIMPLE = c(/DP\.2\.[123]$/, /%|0\.\d|xperiment|percent|expect|about how many/i); // the chance of one simple event, as a fraction
const TRI = c(/8\.GR\.1\.5$/, /xterior|\dx|x [+−]|ratio/);                             // angles inside a triangle, plain numbers
const CCS = 'AL AK AZ AR CA CO CT DE DC GA HI ID IL IA KS KY LA ME MD MA MI MS MO MT NV NH NJ NM NY NC ND OH OR PA RI SD TN UT VT WA WV WI WY'; // states whose standards grew out of the Common Core
const ROWS = [
  ['3', 'two', 'Multiplying two-digit numbers', 'TX OK MN', 'mult', '', [['4', 'mult', w(/\b\d{2} × \d\b(?!\d)/, /\d,\d{3} ×|\b\d{3} ×|\b\d{2} × \d{2}/)]], '!two'],
  ['3', 'ang', 'Kinds of angles', 'OK SC ND', 'quad', '', [['4', 'angles', c(/GR\.1\.1$/)]], '!ang'],
  ['4', 'decas', 'Adding and subtracting decimals', 'TX VA SC', 'dec', 'fd', [['5', 'decas']], '5.decas'],
  ['4', 'gcf', 'Greatest common factor', 'VA', 'factors', 'whole', [['6', 'gcf', w(/greatest common factor|GCF/, /LCM|least common|sum/)]], '6.gcf'],
  ['4', 'lgr', 'Line graphs', 'VA', 'data', 'geo', [['5', 'data', i => i.fig && i.fig.k === 'lgraph']], '!lgr'],
  ['4', 'prob', 'Probability', 'VA', 'data', 'geo', [['7', 'prob', SIMPLE]], '!prob'],
  ['4', 'solid', 'Solid shapes: faces, edges and vertices', 'VA OK', 'shapes', 'geo', [['5', 'shapes', c(/GR\.1\.2$/)], ['3', 'poly', w(/solid|cube|prism|pyramid|cylinder/)]], '3.poly'],
  ['4', 'vol', 'Volume with unit cubes', 'OK', 'area', 'geo', [['5', 'vol', c(/GR\.3\.[12]$/)]], '5.vol'],
  ['5', 'prime', 'Prime and composite numbers', 'TX VA AZ CA ND', 'div', 'whole', [['4', 'factors', w(/prime|composite|factor/i)]], '4.factors'],
  ['5', 'gcf', 'Greatest common factor and least common multiple', 'VA SC', 'div', 'whole', [['6', 'gcf', c(/NSO\.3\.1$/)]], '6.gcf'],
  ['5', 'cmpf', 'Comparing and ordering fractions', 'VA OK IN SC MN NE GA MO', 'addf', 'fd', [['4', 'cmpf']], '4.cmpf'],
  ['5', 'ang', 'Measuring angles', 'VA OK', 'shapes', 'geo', [['4', 'angles']], '4.angles'],
  ['5', 'tsum', 'Missing angles in a triangle', 'VA', 'shapes', 'geo', [['8', 'angles', TRI]], '!tsum'],
  ['5', 'tria', 'Area of triangles and parallelograms', 'VA IN MN', 'area', 'geo', [['6', 'area']], '6.area'],
  ['5', 'sa', 'Surface area of boxes', 'MN', 'vol', 'geo', [['6', 'vol', c(/GR\.2\.4$/, /pyramid|\d\.\d/)]], '6.vol'],
  ['5', 'prob', 'Probability', 'VA SC', 'data', 'geo', [['7', 'prob', SIMPLE]], '!prob'],
  ['6', 'circle', 'Circles: circumference and area', 'VA', 'area', 'gdp', [['7', 'circle']], '7.circle'],
  ['6', 'tsum', 'Missing angles in a triangle', 'TX OK IN MN', 'area', 'gdp', [['8', 'angles', TRI]], '!tsum'],
  ['6', 'inang', 'Angles inside polygons', 'IN MN', 'area', 'gdp', [['8', 'angles', c(/8\.GR\.1\.6$/)]], '!inang'],
  ['6', 'pairs', 'Angle pairs', 'OK SC MN', 'area', 'gdp', [['7', 'angles', w(/./, /\dx/)], ['8', 'angles', c(/8\.GR\.1\.4$/, /\dx|x [+−]/)]], '7.angles'],
  ['6', 'prob', 'Probability', 'OK NE SC MN NY', 'plots', 'gdp', [['7', 'prob']], '7.prob'],
  ['6', 'graphs', 'Circle graphs', 'VA NE', 'plots', 'gdp', [['7', 'graphs']], '7.graphs'],
  ['6', 'trans', 'Slides, flips and turns', 'OK', 'coord', 'gdp', [['8', 'trans']], '8.trans'],
  ['6', 'symm', 'Symmetry and congruent figures', 'VA OK', 'area', 'gdp', [['4', 'shapes', w(/symmetr/)], ['8', 'congr', i => (i.diff || 2) < 4]], '8.congr'],
  ['7', 'abs', 'Absolute value', 'OK MN ND', 'ops', 'nsa', [['6', 'abs']], '6.abs'],
  ['7', 'primef', 'Prime factorization', 'IN', 'conv', 'nsa', [['6', 'gcf', c(/NSO\.3\.4$/)]], '6.gcf'],
  ['7', 'sci', 'Scientific notation', 'VA', 'conv', 'nsa', [['8', 'sci', c(/NSO\.1\.4$/)]], '8.sci'],
  ['7', 'slope', 'Slope and rate of change', 'VA IN GA', 'propr', 'prop', [['8', 'slope']], '8.slope'],
  ['7', 'prism', 'Prisms: volume and surface area', 'VA OK IN NE ' + CCS, 'circle', 'geo', [['6', 'vol']], '6.vol'],
  ['7', 'wcap', 'Converting weights and capacities', 'OK', 'circle', 'geo', [['5', 'conv', w(/ounce|pound|\btons?\b|gallon|quart|pint|\bcups?\b|liter|gram/i, /mile|feet|foot|inch|meters?\b|kilometer|yard|hour|minute/i)]], '5.conv'], // Oklahoma 7.GM.3.1; the grade 7 questions join in std-topicof.js
  ['7', 'sim', 'Similar figures', 'TX VA OK SC MN OH', 'scale', 'geo', [['8', 'sim', c(/GR\.2\.4$/)]], '8.sim'],
  ['7', 'dil', 'Dilations', 'VA OK', 'scale', 'geo', [['8', 'sim', c(/GR\.2\.2$/)]], '8.sim'],
  ['7', 'trans', 'Transformations', 'OK MN', 'scale', 'geo', [['8', 'trans']], '8.trans'],
  ['7', 'tsum', 'Missing angles in a triangle', 'SC', 'angles', 'geo', [['8', 'angles', TRI]], '!tsum'],
  ['7', 'twovar', 'Two variables: tables, graphs and equations', 'AR', 'propr', 'prop', [['6', 'twovar']], '6.twovar'],
  ['7', 'volcs', 'Volume of cylinders, cones and spheres', 'MD', 'cyl', 'geo', [['8', 'volcs']], '8.volcs'],
  ['8', 'pct', 'Percent problems: tax, tips and discounts', 'VA', 'irr', 'nsp', [['7', 'pct', i => !/interest/i.test(txt(i))]], '7.pct'],
  ['8', 'fdp', 'Fractions, decimals and percents', 'SC', 'irr', 'nsp', [['7', 'conv']], '7.conv'],
  ['8', 'expr', 'Equivalent expressions', 'VA OK MN', 'poly', 'alg', [['7', 'expr']], '7.expr'],
  ['8', 'area', 'Area of composite shapes', 'VA', 'angles', 'geo', [['7', 'area']], '7.area'],
  ['8', 'sa', 'Prisms and cylinders: surface area and volume', 'TX OK', 'volcs', 'geo', [['7', 'cyl'], ['6', 'vol', c(/GR\.2\.4$/, /pyramid/)]], '7.cyl'],
  ['8', 'pyr', 'Pyramids and cones', 'VA', 'volcs', 'geo', [['7', 'solid', w(/pyramid/i)], ['6', 'vol', w(/pyramid/i)], ['8', 'volcs', w(/cone/i)]], '7.solid'],
  ['8', 'box', 'Box plots', 'VA', 'scatter', 'lin', [['6', 'plots', i => (i.fig && i.fig.k === 'box') || /box plot/i.test(txt(i))]], '6.plots'],
  ['8', 'stats', 'Choosing measures and comparing data', 'OK SC', 'scatter', 'lin', [['7', 'stats']], '7.stats']
];
const seen = window.OWL_BORROW = {};
for (const [g, id, name, only, after, cat, from, lesson] of ROWS){
  const B = BK[g], l = TP[g], k = `OWN.${g}.${id}`, cats = Object.keys(B.cats); if (l.some(t => t.id === id)) throw new Error(`std-borrow.js: grade ${g} already has a topic ${id}`);
  const ct = cat || (cats.includes('geo') && /ang/.test(id) ? 'geo' : cats[0]); if (!B.cats[ct]) throw new Error(`std-borrow.js: no category ${ct} in grade ${g}`);
  const NEW = []; let n = 0;
  for (const [fg, ft, test] of from){ const t = TP[fg].find(x => x.id === ft);
    for (const i of BK[fg].items) if (!i.psg && !i.pt && !i.explain && !i.rsv && TP.match(t, i) && (!test || test(i))){
      const o = { ...i, id: `b${g}${id}-${i.id}`, cat: ct, align: { 'FL-BEST': k }, practice: true }; delete o.one; delete o.gap; n++;
      // Grades 1, 2, 4 and 5 keep the right answer first and mix the choices later; the other grades show them as they are written.
      if (BK[fg].shuffle && !B.shuffle && i.type === 'mc' && i.answer === 0 && !i.fixed && i.choices.length > 2){ const ch = i.choices.slice(), r = ch.shift(), a = n % (ch.length + 1); ch.splice(a, 0, r); o.choices = ch; o.answer = a; }
      NEW.push(o); } }
  for (const [j, m] of ((window.OWL_STD_MORE || {})[g + '.' + id] || []).entries()){ // new questions of std-more.js for this topic
    const o = { ...m, id: `n${g}${id}-${j + 1}`, cat: ct, align: { 'FL-BEST': k }, practice: true };
    if (!B.shuffle && o.type === 'mc'){ const ch = o.choices.slice(), r = ch.shift(), a = (j + 1) % (ch.length + 1); ch.splice(a, 0, r); o.choices = ch; o.answer = a; }
    NEW.push(o); }
  if (NEW.length < 10) throw new Error(`std-borrow.js: only ${NEW.length} questions for ${name} in grade ${g}`);
  B.items.push(...NEW); seen[k] = NEW.length;
  const at = l.findIndex(t => t.id === after); l.splice(at < 0 ? l.length : at + 1, 0, { id, name, codes: [k], only }); CC[g][id] = { cc: [], note: 'Your state teaches this skill in this grade.' };
  const les = lesson[0] === '!' ? window.OWL_STD_LESSONS[lesson.slice(1)] : LS[lesson.split('.')[0]][lesson.split('.')[1]]; if (!les) throw new Error('std-borrow.js: no lesson ' + lesson); LS[g][id] = les;
}
}
