/* Science simulations: "Run the investigation" (2026-12-26).

   WHY: Nick, 2026-12-26: "Simulation tools for science?" and "Variables in the simulation depend on the science
   itself. You wouldn't be copying anyone. You are just building a simulation to help prove science concepts".
   Several state science tests have the student collect the data in an on-screen simulation (Massachusetts' design for
   2027 has one in every task; Minnesota, Connecticut, Ohio and Oregon list simulations; see the notes in
   state-sci.js). Until now every Owlmark set gave its data in a finished table.

   HOW IT WORKS: a question carries fig: { k: 'sim', id: '<name>' }. The child picks a value for each variable, presses
   Run, sees a short animation, and the trial becomes a new row of "My data". The same table follows the child through
   every question of the set, because the trials are kept with the test in progress (st.sim, saved with the test, so a
   new test starts with an empty table). Outside a test the trials live in memory only.
   Each model below is a real relationship, computed, not a list of made-up numbers. Results never vary by chance, so
   a question about a trial has one right answer. A trial that was already run is not added twice.

   Loaded before app.js, like sci-figs.js: app.js adds every kind in OWL_FIGS to its figure table and passes in its
   drawing helpers plus mem() and save(). Each model here is Owlmark's own drawing and code.

   THE SCIENCE WAS CHECKED AGAINST (read 2026-12-26):
   - cart: OpenStax, Physics, 9.2 "Mechanical Energy and Conservation of Energy"
     (https://openstax.org/books/physics/pages/9-2-mechanical-energy-and-conservation-of-energy): KE = 1/2 m v^2,
     PE = m g h, KE1 + PE1 = KE2 + PE2 when friction and air resistance are ignored; dividing by m gives 2 g h = v^2,
     so the speed at the bottom depends on the height and not on the mass. OpenStax, College Physics 2e, 7.4
     (https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy): with
     conservative forces only the start and end points matter, not the path. The model uses g = 9.8 m/s^2.
   - pond: OpenStax, Biology 2e, 45.3 "Environmental Limits to Population Growth"
     (https://openstax.org/books/biology-2e/pages/45-3-environmental-limits-to-population-growth): logistic growth,
     dN/dt = r N (K - N) / K; K, the carrying capacity, is the largest population the environment can support; growth
     is fast while resources are plentiful, slows as they run short and levels off at K. The model starts with 10
     plants, uses r = 0.4 a day and lets K be 100, 200 or 400 plants for low, medium and high food. That K is in
     proportion to the food is the model's own simple choice, and the passage says so.
   - metal: OpenStax, Chemistry 2e, 5.1 "Energy Basics" (https://openstax.org/books/chemistry-2e/pages/5-1-energy-basics):
     q = c x m x (T final - T initial); "Heat flow will continue until the two substances are at the same temperature";
     Table 5.1 specific heats in joules per gram per degree: water 4.184, aluminum 0.897, iron 0.449, copper 0.385.
     OpenStax, Chemistry 2e, 5.2 "Calorimetry" (https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry):
     "Assuming perfect heat transfer, heat given off by metal = -heat taken in by water"; cups made of polystyrene
     with a cover are simple calorimeters. The model solves that equation for the final temperature with metal at
     100 degrees C and 200 g of water at 20.0 degrees C, and no energy lost to the room.
   - puddle: USGS Water Science School, "Evaporation and the Water Cycle"
     (https://www.usgs.gov/water-science-school/science/evaporation-and-water-cycle, stored copy read 2026-12-26):
     "Evaporation is the process that changes liquid water to gaseous water (water vapor)"; evaporation needs heat
     energy; "The opposite of evaporation is condensation". USGS, "Evapotranspiration and the Water Cycle"
     (https://www.usgs.gov/water-science-school/science/evapotranspiration-and-water-cycle, stored copy): more air
     movement gives a higher rate; "It is easier for water to evaporate into dryer air than into more saturated air."
     The DIRECTION of each effect (more loss in the sun, more with moving air, none from a sealed dish) is that
     science. The SIZES (38 mL in the sun and 15 mL in the shade in six hours, a fan multiplying the loss by 1.55)
     are Owlmark's own example values, not measurements.

   - cross: OpenStax, Concepts of Biology, 8.2 "Laws of Inheritance"
     (https://openstax.org/books/concepts-biology/pages/8-2-laws-of-inheritance): the recessive trait shows only in
     offspring with two copies of that allele; each box of a Punnett square is a genotype and "each possibility is
     equally likely"; offspring "have an equal likelihood of inheriting either factor"; two heterozygous parents give
     25 percent, 50 percent, 25 percent and a 3 to 1 ratio of traits; these are the ratios expected "with a large
     enough sample size". The model draws 200 offspring by chance from those odds, once, with a fixed seed.
   - fizz: American Chemical Society, Middle School Chemistry, chapter 6 lesson 4, NGSS alignment sheet
     (https://www.acs.org/content/dam/acsorg/msc/downloads/chapter-6/lesson-4/ch6-l4-ngss.pdf, (c) 2023): "using warmer
     reactants makes the chemical reaction happen faster than using colder reactants". (The lesson's web page and
     ACS's tablet activity page came back empty on 2026-12-26 and were not used.) That mass is conserved in a closed
     container is the standard 5-PS1-2 and was checked for the task itself (header of items/s5-ma.js). The DIRECTION
     (faster when warmer, same mass before and after) is that science; the TIMES (140, 60, 38 and 25 seconds) are
     Owlmark's own example values.
   - gully: USGS Water Science School, "Infiltration and the Water Cycle"
     (https://www.usgs.gov/water-science-school/science/infiltration-and-water-cycle): "Vegetation can slow the
     movement of runoff, allowing more time for it to seep into the ground"; "Water falling on steeply sloped land
     runs off quicker and infiltrates less than water falling on flat land." USGS, "Runoff: Surface and Overland Water
     Runoff" (https://www.usgs.gov/water-science-school/science/runoff-surface-and-overland-water-runoff, stored
     copy): vegetation, soil type and slope affect runoff; running water erodes the land and carries sediment. The
     DIRECTIONS are that science; the AMOUNTS of soil and water are Owlmark's own example values.

   - radish, cooler, phone, bridge (Grade 5 Massachusetts tasks): radish and cooler use science facts checked when
     the grade 5 bank was written (headers of items/s5.js, s5-fl.js and s6.js: plants get the materials for growth
     chiefly from air and water, with light as the energy source; conductors and insulators). phone: NSTA, "Exploring
     Sound With Plastic Cup Telephones" (listed in items/s5-ma2.js: the vibration travels along a string that must be
     stretched tight; pinching the string stops it). bridge: WGBH "Building Big", paper bridge activity
     (https://www.pbs.org/wgbh/buildingbig/educator/act_paper_ei.html, stored copy read 2026-12-26): a flat sheet
     holds only a few pennies; "Changing the shape of a material can change the way it resists forces"; "Folding
     the paper helps it to resist bending forces"; rolling is another solution. The planned rows give exactly the
     data those tasks always had. The extra trials a child can run follow the same DIRECTIONS; all the NUMBERS are
     Owlmark's own example values, not measurements.

   - powder: American Chemical Society, Middle School Chemistry, chapter 6 lesson 6 testing chart (listed in
     items/s5-ma2.js, read when that task was written): the results of baking soda, cornstarch, cream of tartar and
     baking powder with water, vinegar and iodine solution. The model repeats that chart.
   - lamp: the sand-and-water model of items/s8-ma.js (its header lists the sources for the high heat capacity of
     water and for coastal climates). The DIRECTION (water warms less and cools more slowly than the same mass of
     sand) is that science; the temperatures are Owlmark's own example values.

   - eggcar: the Grade 5 egg car task of items/s5-ma.js (energy facts checked for the grade 5 bank: a faster object
     has more energy, and energy is transferred in a collision). The planned rows are the task's own six tests. The
     extra trials (a bumper tested from 20 or 40 centimeters) follow the same DIRECTION; all results are Owlmark's
     own example values.

   A PLAN (model.plan): a task can list the trials of its investigation. Those rows are drawn in the table from the
   start with an empty result, keep their numbers ("Trial 1" is always the same trial, whatever order the child
   runs them in) and fill in when the child runs them; other trials are added below. When a state test that does not
   use simulations shows such a question (the profile flag simFixed in items/state-sci.js, passed in by app.js as
   fixed()), the same figure is drawn as a finished data table of the planned trials instead. */
{
const SIMS = {};
let H = null; const local = {};
const store = () => { try { return (H && H.mem && H.mem()) || local; } catch (e) { return local; } };
const keep = () => { try { if (H && H.save) H.save(); } catch (e) {} };
// A task with a plan opens on the settings of its first planned trial.
const stateOf = id => { const m = store(); if (!m[id] || !m[id].set || !Array.isArray(m[id].rows)) { const set = {}, first = (SIMS[id].plan || [])[0]; for (const c of SIMS[id].ctl) set[c.key] = first ? first[c.key] : c.opts[0][0]; m[id] = { set, rows: [] }; } return m[id]; };
const same = (a, b, M) => M.ctl.every(c => a[c.key] === b[c.key]);
const lab = (c, v) => (c.opts.find(o => o[0] === v) || [v, String(v)])[1];
const calm = () => { try { return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

// ----- Model 1: a cart rolls down a ramp with no friction. Speed from the height, kinetic energy from mass and speed.
SIMS.cart = {
  title: 'Simulation: a cart on a ramp', run: 'Release the cart',
  ctl: [{ key: 'h', label: 'Height of the ramp', head: 'Height', opts: [[10, '10 cm'], [20, '20 cm'], [40, '40 cm'], [80, '80 cm']] },
    { key: 'm', label: 'Mass of the cart', head: 'Mass', opts: [[0.5, '0.5 kg'], [1, '1 kg'], [2, '2 kg']] }],
  out: [{ key: 'v', head: 'Speed', unit: 'm/s' }, { key: 'ke', head: 'Kinetic energy', unit: 'J' }],
  calc(s){ const gh = 9.8 * s.h / 100; return { v: Math.sqrt(2 * gh).toFixed(2), ke: (s.m * gh).toFixed(2) }; },
  scene(s, res, go, h){ const top = { 10: 112, 20: 98, 40: 74, 80: 34 }[s.h] || 98, base = 132, x0 = 62, x1 = 190, end = 308, n = s.m === 2 ? 3 : s.m === 1 ? 2 : 1;
    const ang = Math.atan2(base - top, x1 - x0) * 180 / Math.PI, sy = (top + (base - top) * 16 / (x1 - x0)).toFixed(1);
    const cart = `<g><rect x="-19" y="-18" width="38" height="12" rx="2" fill="#0f4c5c" stroke="#eaf3f4" stroke-width="1"/>${Array.from({ length: n }, (_, i) => `<rect x="-12" y="${-29 - i * 10}" width="24" height="9" rx="1.5" fill="#ffc93c" stroke="#10262d" stroke-width="1"/>`).join('')}<circle cx="-11" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/><circle cx="11" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/></g>`;
    const moving = !res ? `<g transform="translate(${x0 + 16},${sy}) rotate(${ang.toFixed(1)})">${cart}</g>`
      : go && !calm() ? `<g>${cart}<animateMotion dur="1.3s" fill="freeze" rotate="auto" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.45 0 1 1" path="M${x0 + 16},${sy} L${x1},${base} L${end},${base}"/></g>`
      : `<g transform="translate(${end},${base})">${cart}</g>`;
    return h.svg(360, 172, `A cart with a mass of ${lab(this.ctl[1], s.m)} on a ramp ${lab(this.ctl[0], s.h)} high.${res ? ` At the bottom its speed is ${res.v} meters per second and its kinetic energy is ${res.ke} joules.` : ''}`,
      `<polygon points="${x0},${top} ${x0},${base} ${x1},${base}" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/><line x1="8" y1="${base}" x2="352" y2="${base}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`
      + `<line x1="${x0 - 10}" y1="${top}" x2="${x0 - 10}" y2="${base}" stroke="currentColor" stroke-width="1.5"/><line x1="${x0 - 15}" y1="${top}" x2="${x0 - 5}" y2="${top}" stroke="currentColor" stroke-width="1.5"/><line x1="${x0 - 15}" y1="${base}" x2="${x0 - 5}" y2="${base}" stroke="currentColor" stroke-width="1.5"/>`
      + h.T(x0 - 18, Math.min(base - 6, (top + base) / 2 + 6), lab(this.ctl[0], s.h).replace(' cm', ''), 'font-size="17" text-anchor="end" font-weight="700"') + h.T(x0 - 18, Math.min(base - 6, (top + base) / 2 + 6) + 16, 'cm', 'font-size="14" text-anchor="end"')
      + `<line x1="244" y1="${base - 40}" x2="244" y2="${base + 6}" stroke="#e8492e" stroke-width="2.5" stroke-dasharray="5 4"/>` + h.T(244, base + 26, 'speed sensor', 'font-size="16"')
      + moving + (res ? h.T(268, 26, `${res.v} m/s`, 'font-size="21" font-weight="700"') + h.T(268, 48, `${res.ke} J`, 'font-size="18"') : h.T(268, 26, `Cart: ${lab(this.ctl[1], s.m)}`, 'font-size="18" font-weight="700"'))); }
};

// ----- Model 2: a floating pond plant in a tank. Logistic growth: the food in the tank sets the limit.
SIMS.pond = {
  title: 'Simulation: duckweed in a tank', run: 'Grow the plants',
  ctl: [{ key: 'k', label: 'Food in the water', head: 'Food', opts: [[100, 'Low'], [200, 'Medium'], [400, 'High']] },
    { key: 'd', label: 'Days of growth', head: 'Days', opts: [[5, '5'], [10, '10'], [15, '15'], [20, '20'], [30, '30']] }],
  out: [{ key: 'n', head: 'Plants', unit: '' }],
  calc(s){ const N0 = 10, r = 0.4; return { n: String(Math.round(s.k / (1 + (s.k - N0) / N0 * Math.exp(-r * s.d)))) }; },
  scene(s, res, go, h){ const n = res ? +res.n : 10, dots = Math.max(2, Math.round(n / 4)); let seed = 7, out = '';
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < dots; i++) { const x = 22 + rnd() * 316, y = 46 + rnd() * 84; out += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="6.5" ry="5" fill="#2e8b57" stroke="#1d5c3a" stroke-width="1"${go && !calm() && i >= 2 ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="${(0.2 + 1.0 * i / dots).toFixed(2)}s" dur="0.25s" fill="freeze"/></ellipse>` : '/>'}`; }
    return h.svg(360, 172, `A tank of water seen from above with floating duckweed plants. Food in the water: ${lab(this.ctl[0], s.k)}.${res ? ` After ${s.d} days there are ${res.n} plants.` : ' At the start there are 10 plants.'}`,
      `<rect x="8" y="34" width="344" height="108" rx="12" fill="#d6ecf3" stroke="#0f4c5c" stroke-width="3"/>` + out
      + h.T(180, 23, res ? `Day ${s.d}: ${res.n} plants` : 'Day 0: 10 plants', 'font-size="20" font-weight="700"') + h.T(180, 164, 'One leaf is drawn for every 4 plants.', 'font-size="15"')); }
};

// ----- Model 3: a hot metal cylinder in a foam cup of cool water. Heat given off by the metal = heat taken in by the water.
SIMS.metal = {
  title: 'Simulation: hot metal in cool water', run: 'Put the metal in the water', data: 'Data from the four trials',
  ctl: [{ key: 'k', label: 'Metal (heated to 100°C)', head: 'Metal', opts: [['al', 'Aluminum'], ['fe', 'Iron'], ['cu', 'Copper']] },
    { key: 'm', label: 'Mass of the metal', head: 'Mass of metal', opts: [[50, '50 g'], [100, '100 g'], [200, '200 g']] }],
  out: [{ key: 't', head: 'Metal and water at the end', unit: '°C' }],
  plan: [{ k: 'al', m: 100 }, { k: 'fe', m: 100 }, { k: 'cu', m: 100 }, { k: 'al', m: 200 }],
  calc(s){ const c = { al: 0.897, fe: 0.449, cu: 0.385 }[s.k], W = 200 * 4.184, Mc = s.m * c; return { t: ((Mc * 100 + W * 20) / (Mc + W)).toFixed(1) }; },
  scene(s, res, go, h){ const col = { al: '#c9d1d6', fe: '#6b7379', cu: '#c7773a' }[s.k], n = s.m === 200 ? 2 : 1, ht = s.m === 50 ? 17 : 34, name = lab(this.ctl[0], s.k), move = !!res && go && !calm();
    const cyl = Array.from({ length: n }, (_, i) => `<rect x="${n === 2 ? (i ? 3 : -25) : -11}" y="${-ht}" width="22" height="${ht}" rx="3" fill="${col}" stroke="#10262d" stroke-width="1.5"/>`).join('');
    const metal = `<g transform="translate(150,${res ? 140 : 46})">${cyl}${move ? `<animateTransform attributeName="transform" type="translate" from="150 46" to="150 140" dur="0.9s" fill="freeze"/>` : ''}</g>`;
    const fade = move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.9s" dur="0.4s" fill="freeze"/>` : '>';
    return h.svg(360, 172, `${lab(this.ctl[1], s.m)} of ${name.toLowerCase()} at 100 degrees Celsius and a foam cup with 200 grams of water at 20.0 degrees Celsius.${res ? ` After the metal is in the water, the metal and the water are both at ${res.t} degrees Celsius.` : ''}`,
      `<polygon points="98,62 202,62 190,152 110,152" fill="#f4f1e8" stroke="#0f4c5c" stroke-width="3"/><polygon points="103,84 197,84 188,148 112,148" fill="#9fd0e6"/>`
      + metal + (res ? `<g${fade}<rect x="92" y="54" width="116" height="9" rx="3" fill="#0f4c5c"/></g>` : '')
      + `<line x1="8" y1="154" x2="352" y2="154" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`
      + h.T(50, 26, name, 'font-size="17" font-weight="700"') + h.T(50, 46, `${lab(this.ctl[1], s.m)}`, 'font-size="16"') + h.T(50, 66, res ? 'was 100°C' : 'at 100°C', 'font-size="16"')
      + h.T(284, 26, 'Water: 200 g', 'font-size="17" font-weight="700"') + h.T(284, 46, 'started at 20.0°C', 'font-size="15"')
      + (res ? `<g${fade}<rect x="232" y="62" width="104" height="58" rx="10" fill="#ffc93c" stroke="#10262d" stroke-width="1.5"/>${h.T(284, 84, 'at the end', 'font-size="15" fill="#10262d"')}${h.T(284, 109, `${res.t}°C`, 'font-size="22" font-weight="700" fill="#10262d"')}</g>` : h.T(284, 92, 'foam cup', 'font-size="15"'))); }
};

// ----- Model 4: a dish of water left outside from 9:00 a.m. to 3:00 p.m. Evaporation is faster with more energy from the Sun and with
// moving air; from a sealed dish no water can leave. The sizes of the losses are Owlmark's own example values (see the header).
SIMS.puddle = {
  title: 'Simulation: a dish of water outside', run: 'Wait until 3:00 p.m.', row: 'Dish', data: 'Data from the four dishes',
  ctl: [{ key: 'p', label: 'Where the dish sits', head: 'Place', opts: [['sun', 'Sun'], ['shade', 'Shade']] },
    { key: 'f', label: 'Fan blowing across the dish', head: 'Fan', opts: [['off', 'Off'], ['on', 'On']] },
    { key: 'w', label: 'Top of the dish', head: 'Top', opts: [['open', 'Open'], ['wrap', 'Sealed']] }],
  out: [{ key: 'ml', head: 'Water left', unit: 'mL' }],
  plan: [{ p: 'sun', f: 'off', w: 'open' }, { p: 'shade', f: 'off', w: 'open' }, { p: 'sun', f: 'on', w: 'open' }, { p: 'sun', f: 'off', w: 'wrap' }],
  calc(s){ const loss = s.w === 'wrap' ? 0 : Math.round((s.p === 'sun' ? 38 : 15) * (s.f === 'on' ? 1.55 : 1)); return { ml: String(100 - loss) }; },
  scene(s, res, go, h){ const left = res ? +res.ml : 100, move = !!res && go && !calm(), top = y => (144 - 0.36 * y).toFixed(1), sun = s.p === 'sun';
    const water = `<rect x="124" y="${top(left)}" width="112" height="${(0.36 * left).toFixed(1)}" fill="#6db7dc">${move && left < 100 ? `<animate attributeName="y" from="${top(100)}" to="${top(left)}" dur="1.2s" fill="freeze"/><animate attributeName="height" from="36" to="${(0.36 * left).toFixed(1)}" dur="1.2s" fill="freeze"/>` : ''}</rect>`;
    const sky = sun ? `<circle cx="44" cy="40" r="20" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/>` + [0, 1, 2].map(i => `<line x1="${68 + i * 6}" y1="${52 + i * 12}" x2="${96 + i * 8}" y2="${70 + i * 14}" stroke="#e0a800" stroke-width="3" stroke-linecap="round"/>`).join('')
      : `<rect x="8" y="14" width="64" height="134" fill="#8a949a" stroke="#10262d" stroke-width="1.5"/><polygon points="72,14 72,148 250,148" fill="#10262d" opacity="0.18"/>` + h.T(40, 86, 'wall', 'font-size="15" fill="#10262d"');
    const fan = s.f === 'on' ? `<circle cx="318" cy="118" r="20" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M318 118 l0 -15 M318 118 l13 8 M318 118 l-13 8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="318" y1="138" x2="318" y2="148" stroke="currentColor" stroke-width="3"/>`
      + [0, 1, 2].map(i => `<path d="M${286} ${100 + i * 12} q-10 -6 -20 0 t-20 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`).join('') : '';
    const wrap = s.w === 'wrap' ? `<path d="M112 106 Q180 92 248 106" fill="none" stroke="#0f4c5c" stroke-width="3"/>` + (res ? [150, 172, 196, 214].map(x => `<ellipse cx="${x}" cy="${x === 172 || x === 196 ? 103 : 105}" rx="2.6" ry="3.6" fill="#6db7dc" stroke="#0f4c5c" stroke-width="0.8"/>`).join('') : '') : '';
    return h.svg(360, 172, `A dish of water ${sun ? 'in the sun' : 'in the shade of a wall'}${s.f === 'on' ? ', with a fan blowing across it' : ''}${s.w === 'wrap' ? ', sealed with clear plastic wrap' : ''}.${res ? ` At 3:00 p.m. it holds ${res.ml} milliliters of water.${s.w === 'wrap' ? ' Small drops of water are on the underside of the wrap.' : ''}` : ' At 9:00 a.m. it holds 100 milliliters of water.'}`,
      sky + `<line x1="8" y1="148" x2="352" y2="148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>` + water
      + `<path d="M114 106 L124 146 L236 146 L246 106" fill="none" stroke="#0f4c5c" stroke-width="3.5" stroke-linejoin="round"/>` + wrap + fan
      + h.T(206, 26, res ? `3:00 p.m.: ${res.ml} mL` : '9:00 a.m.: 100 mL', 'font-size="20" font-weight="700"')
      + h.T(206, 48, s.w === 'wrap' ? (res ? 'drops under the wrap' : 'sealed with plastic wrap') : s.f === 'on' ? 'fan on' : '', 'font-size="15"')); }
};

// ----- Model 5: a cross of two pea plants, 200 offspring. The chance of a dwarf (tt) offspring is the share of t alleles from one parent
// times the share from the other (a Punnett square). The 200 offspring are drawn by chance from those odds ONCE, with a fixed seed for
// each cross, so a cross always gives the same counts and the counts are close to the Punnett-square prediction, not equal to it.
SIMS.cross = {
  title: 'Simulation: crossing two pea plants', run: 'Grow 200 offspring', row: 'Cross', cap: 'Table 1: Investigation 1 (200 offspring)', data: 'Table 1: Investigation 1 (200 offspring)',
  ctl: [{ key: 'a', label: 'Alleles of parent 1', head: 'Parent 1', opts: [['TT', 'TT'], ['Tt', 'Tt'], ['tt', 'tt']] },
    { key: 'b', label: 'Alleles of parent 2', head: 'Parent 2', opts: [['TT', 'TT'], ['Tt', 'Tt'], ['tt', 'tt']] }],
  out: [{ key: 'tall', head: 'Tall', unit: '' }, { key: 'dwarf', head: 'Dwarf', unit: '' }],
  plan: [{ a: 'Tt', b: 'Tt' }],
  calc(s){ const G = { TT: 0, Tt: 0.5, tt: 1 }, K = ['TT', 'Tt', 'tt'], p = G[s.a] * G[s.b]; let n = p === 1 ? 200 : 0;
    if (p > 0 && p < 1) { let seed = 39 + K.indexOf(s.a) * 3 + K.indexOf(s.b); const r = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      for (let i = 0; i < 200; i++) if (r() < p) n++; }
    return { tall: String(200 - n), dwarf: String(n) }; },
  scene(s, res, go, h){ const move = !!res && go && !calm();
    const plant = (x, base, tall, sc) => { const ht = (tall ? 62 : 24) * sc, w = 9 * sc; return `<line x1="${x}" y1="${base}" x2="${x}" y2="${(base - ht).toFixed(1)}" stroke="#2e8b57" stroke-width="${(3 * sc).toFixed(1)}" stroke-linecap="round"/>`
      + Array.from({ length: tall ? 3 : 2 }, (_, i) => { const y = base - ht * (i + 1) / (tall ? 3.4 : 2.4), d = i % 2 ? 1 : -1; return `<ellipse cx="${(x + d * w * 0.7).toFixed(1)}" cy="${y.toFixed(1)}" rx="${(w * 0.75).toFixed(1)}" ry="${(w * 0.38).toFixed(1)}" fill="#3fa46a" stroke="#1d5c3a" stroke-width="0.8"/>`; }).join(''); };
    const isTall = a => a !== 'tt', nd = res ? Math.round(+res.dwarf / 10) : 0; let kids = '';
    if (res) for (let i = 0; i < 20; i++) { const x = 150 + (i % 10) * 21, base = i < 10 ? 86 : 146, g = plant(x, base, i < 20 - nd, 0.62); kids += move ? `<g opacity="0">${g}<animate attributeName="opacity" from="0" to="1" begin="${(0.1 + i * 0.05).toFixed(2)}s" dur="0.2s" fill="freeze"/></g>` : g; }
    return h.svg(360, 172, `Two parent pea plants with the alleles ${s.a} and ${s.b}.${res ? ` Of their 200 offspring, ${res.tall} are tall and ${res.dwarf} are dwarf.` : ''}`,
      plant(34, 120, isTall(s.a), 1) + plant(96, 120, isTall(s.b), 1) + `<line x1="10" y1="121" x2="122" y2="121" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`
      + h.T(34, 142, s.a, 'font-size="19" font-weight="700"') + h.T(65, 142, '×', 'font-size="18"') + h.T(96, 142, s.b, 'font-size="19" font-weight="700"') + h.T(65, 163, 'parents', 'font-size="15"')
      + (res ? kids + `<line x1="140" y1="87" x2="350" y2="87" stroke="currentColor" stroke-width="1.5"/><line x1="140" y1="147" x2="350" y2="147" stroke="currentColor" stroke-width="1.5"/>` + h.T(245, 18, `${res.tall} tall, ${res.dwarf} dwarf`, 'font-size="19" font-weight="700"') + h.T(245, 165, 'One plant is drawn for every 10.', 'font-size="14"')
        : h.T(245, 80, '200 seeds', 'font-size="19" font-weight="700"') + h.T(245, 102, 'not planted yet', 'font-size="15"'))); }
};

// ----- Model 6: a fizzing tablet in a sealed bag on a balance. Nothing can enter or leave the bag, so the mass stays the same; the change is
// faster in warmer water. The fizzing times are Owlmark's own example values (see the header).
SIMS.fizz = {
  title: 'Simulation: a fizzing tablet in a sealed bag', run: 'Drop in the tablet and seal the bag', data: 'Data from the three trials',
  ctl: [{ key: 't', label: 'Temperature of the water', head: 'Water', opts: [[5, '5°C'], [20, '20°C'], [30, '30°C'], [40, '40°C']] }],
  out: [{ key: 'm0', head: 'Mass before', unit: 'g' }, { key: 'm1', head: 'Mass after', unit: 'g' }, { key: 's', head: 'Fizzing time', unit: 's' }],
  plan: [{ t: 20 }, { t: 40 }, { t: 5 }],
  calc(s){ const mass = 3 + 100 + 5; return { m0: String(mass), m1: String(mass), s: String({ 5: 140, 20: 60, 30: 38, 40: 25 }[s.t]) }; },
  scene(s, res, go, h){ const move = !!res && go && !calm(), puff = res ? 16 : 0; let bub = '';
    if (res) for (let i = 0; i < 9; i++) { const x = 122 + (i * 37) % 100, y = 70 + (i * 23) % 34; bub += `<circle cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff" stroke="#0f4c5c" stroke-width="1"${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="${(0.1 + i * 0.1).toFixed(1)}s" dur="0.2s" fill="freeze"/></circle>` : '/>'}`; }
    return h.svg(360, 172, `A sealed zip bag with 100 grams of water at ${s.t} degrees Celsius and a 5-gram tablet, on a balance that reads 108 grams.${res ? ` The tablet fizzes for ${res.s} seconds and the bag puffs up. The balance still reads 108 grams.` : ''}`,
      `<path d="M112 ${58 - puff} Q172 ${44 - puff * 1.6} 232 ${58 - puff} L236 118 L108 118 Z" fill="#eaf6fb" stroke="#0f4c5c" stroke-width="2.5" stroke-linejoin="round"/><rect x="110" y="92" width="124" height="25" fill="#9fd0e6"/>`
      + (res ? bub : `<rect x="160" y="100" width="24" height="10" rx="4" fill="#fff" stroke="#10262d" stroke-width="1.5"/>`)
      + `<rect x="86" y="118" width="172" height="12" rx="3" fill="#8a949a" stroke="#10262d" stroke-width="1.5"/><rect x="100" y="130" width="144" height="30" rx="6" fill="#10262d"/>` + h.T(172, 152, '108 g', 'font-size="19" font-weight="700" fill="#ffc93c"')
      + h.T(50, 60, 'Water', 'font-size="16" font-weight="700"') + h.T(50, 82, lab(this.ctl[0], s.t), 'font-size="18"')
      + (res ? h.T(306, 60, 'Fizzing', 'font-size="16" font-weight="700"') + h.T(306, 84, `${res.s} s`, 'font-size="21" font-weight="700"') + h.T(306, 106, 'bag puffed up', 'font-size="14"') : h.T(306, 70, 'tablet: 5 g', 'font-size="15"') + h.T(306, 90, 'bag: 3 g', 'font-size="15"'))); }
};

// ----- Model 7: a tilted tray of soil with 1 liter of water poured over it. Plants and dead leaves slow the water, so more soaks in and less
// soil is carried off; on a steeper tray water runs off quicker and soaks in less. The amounts are Owlmark's own example values (see the header).
SIMS.gully = {
  title: 'Simulation: water on a tray of soil', run: 'Pour 1 liter of water', row: 'Tray', data: 'Data from the three trays',
  ctl: [{ key: 's', label: 'Surface of the soil', head: 'Surface', opts: [['bare', 'Bare soil'], ['leaves', 'Leaves'], ['grass', 'Grass']] },
    { key: 'a', label: 'Tilt of the tray', head: 'Tilt', opts: [['gentle', 'Gentle'], ['steep', 'Steep']] }],
  out: [{ key: 'soil', head: 'Soil washed off', unit: 'g' }, { key: 'water', head: 'Water that ran off', unit: 'mL' }],
  plan: [{ s: 'bare', a: 'gentle' }, { s: 'leaves', a: 'gentle' }, { s: 'grass', a: 'gentle' }],
  calc(s){ const T = { bare: { gentle: [120, 800], steep: [192, 900] }, leaves: { gentle: [35, 550], steep: [56, 700] }, grass: { gentle: [10, 300], steep: [16, 450] } }[s.s][s.a]; return { soil: String(T[0]), water: String(T[1]) }; },
  scene(s, res, go, h){ const move = !!res && go && !calm(), rise = s.a === 'steep' ? 62 : 30, x0 = 70, x1 = 236, y1 = 128, y0 = y1 - rise, ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, len = Math.hypot(x1 - x0, y1 - y0); let top = '';
    for (let i = 0; i < 11; i++) { const x = 8 + i * (len - 16) / 10; top += s.s === 'grass' ? `<path d="M${x.toFixed(0)} 0 l-3 -11 M${x.toFixed(0)} 0 l0 -13 M${x.toFixed(0)} 0 l3 -11" stroke="#2e8b57" stroke-width="2" stroke-linecap="round" fill="none"/>` : s.s === 'leaves' ? `<ellipse cx="${x.toFixed(0)}" cy="-3" rx="7" ry="3.2" fill="${i % 2 ? '#c7773a' : '#a8642c'}" stroke="#6b4220" stroke-width="0.8"/>` : ''; }
    const cup = res ? +res.water / 1000 * 34 : 0, mud = res ? Math.min(1, +res.soil / 192) : 0;
    return h.svg(360, 172, `A tray of soil with ${s.s === 'bare' ? 'a bare surface' : s.s === 'leaves' ? 'a layer of dead leaves' : 'growing grass'}, tilted at a ${s.a} angle.${res ? ` After 1 liter of water is poured on, ${res.soil} grams of soil wash off and ${res.water} milliliters of water run off.` : ''}`,
      `<g transform="translate(${x0},${y0}) rotate(${ang.toFixed(1)})"><rect x="0" y="0" width="${len.toFixed(0)}" height="16" fill="#8a5a33" stroke="#10262d" stroke-width="1.5"/>${top}</g>`
      + `<line x1="8" y1="150" x2="352" y2="150" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="${x0}" y1="${y0 + 14}" x2="${x0}" y2="150" stroke="currentColor" stroke-width="2"/>`
      + `<path d="M246 112 L250 148 L290 148 L294 112" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/>`
      + (res ? `<rect x="250" y="${(147 - cup).toFixed(1)}" width="40" height="${cup.toFixed(1)}" fill="rgb(${Math.round(159 - 60 * mud)},${Math.round(208 - 100 * mud)},${Math.round(230 - 150 * mud)})">${move ? `<animate attributeName="height" from="0" to="${cup.toFixed(1)}" dur="1.1s" fill="freeze"/><animate attributeName="y" from="147" to="${(147 - cup).toFixed(1)}" dur="1.1s" fill="freeze"/>` : ''}</rect>` : '')
      + `<path d="M22 ${y0 - 34} l26 0 l0 20 l-26 0 Z M48 ${y0 - 28} l16 8" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2" stroke-linejoin="round"/>` + (res ? '' : [0, 1, 2].map(i => `<line x1="${66 + i * 4}" y1="${y0 - 16}" x2="${68 + i * 5}" y2="${y0 - 6}" stroke="#6db7dc" stroke-width="2" stroke-linecap="round"/>`).join(''))
      + (res ? h.T(270, 30, `Soil: ${res.soil} g`, 'font-size="18" font-weight="700"') + h.T(270, 54, `Water: ${res.water} mL`, 'font-size="18" font-weight="700"') + h.T(270, 76, 'in the cup', 'font-size="14"') : h.T(270, 40, '1 liter of water', 'font-size="16"') + h.T(270, 60, 'is ready', 'font-size="16"')) + h.T(270, 167, 'cup', 'font-size="14"')); }
};

// ----- Model 8: a radish seed in a pot of 500 g of dry soil for 30 days. A plant makes its food from air and water with the energy of
// light, so it gains mass in the light and almost none in the dark, and the soil loses almost nothing. Two pots in each place: the
// second pot stands for natural variation. The masses are Owlmark's own example values (see the header).
SIMS.radish = {
  title: 'Simulation: a radish seed in a pot', run: 'Grow for 30 days', row: 'Pot', names: ['A', 'B', 'C', 'D'], data: 'Data from the four pots',
  ctl: [{ key: 'p', label: 'Where the pot sits', head: 'Place', opts: [['sun', 'Sunny window'], ['dark', 'Dark closet']] },
    { key: 'n', label: 'Which pot in that place', head: 'Pot there', opts: [[1, 'First'], [2, 'Second']] }],
  out: [{ key: 'plant', head: 'Dry mass of plant', unit: 'g' }, { key: 'soil', head: 'Dry soil at end', unit: 'g' }],
  plan: [{ p: 'sun', n: 1 }, { p: 'sun', n: 2 }, { p: 'dark', n: 1 }, { p: 'dark', n: 2 }],
  calc(s){ return s.p === 'sun' ? { plant: s.n === 1 ? '14' : '15', soil: '499' } : { plant: '1', soil: '500' }; },
  scene(s, res, go, h){ const sun = s.p === 'sun', big = !!res && sun, move = !!res && go && !calm(), fade = move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.2s" dur="0.9s" fill="freeze"/>` : '>';
    const plant = !res ? `<ellipse cx="180" cy="112" rx="4" ry="3" fill="#c7a26a" stroke="#6b4220" stroke-width="1"/>`
      : big ? `<g${fade}<line x1="180" y1="110" x2="180" y2="78" stroke="#2e8b57" stroke-width="4"/>${[[-22, 70, -30], [22, 70, 30], [-14, 54, -60], [14, 54, 60], [0, 46, 0]].map(([dx, y, r]) => `<ellipse cx="${180 + dx}" cy="${y}" rx="15" ry="8" transform="rotate(${r} ${180 + dx} ${y})" fill="#3fa46a" stroke="#1d5c3a" stroke-width="1"/>`).join('')}</g>`
      : `<g${fade}<line x1="180" y1="110" x2="180" y2="94" stroke="#cfd8a0" stroke-width="2.5"/><ellipse cx="184" cy="92" rx="5" ry="2.6" fill="#e2e6b8" stroke="#8a8f5c" stroke-width="0.8"/></g>`;
    return h.svg(360, 172, `A pot with 500 grams of dry soil ${sun ? 'on a sunny windowsill' : 'in a dark closet'}.${res ? ` After 30 days the dried plant has a mass of ${res.plant} ${res.plant === '1' ? 'gram' : 'grams'} and the dried soil has a mass of ${res.soil} grams.` : ' A radish seed has just been planted.'}`,
      (sun ? `<rect x="8" y="8" width="96" height="112" fill="#d6ecf3" stroke="#0f4c5c" stroke-width="3"/><line x1="56" y1="8" x2="56" y2="120" stroke="#0f4c5c" stroke-width="2"/><circle cx="34" cy="36" r="14" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/>` : `<rect x="8" y="8" width="230" height="140" fill="#10262d" opacity="0.55"/>` + h.T(56, 40, 'closet', 'font-size="15" fill="#fff"') + h.T(56, 58, 'door shut', 'font-size="14" fill="#fff"'))
      + `<line x1="8" y1="148" x2="352" y2="148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><polygon points="150,110 210,110 202,147 158,147" fill="#c7773a" stroke="#10262d" stroke-width="1.5"/><rect x="152" y="108" width="56" height="7" fill="#5b3a1e"/>` + plant
      + h.T(296, 30, res ? 'Day 30' : 'Day 0', 'font-size="19" font-weight="700"') + (res ? h.T(296, 56, `plant: ${res.plant} g`, 'font-size="17"') + h.T(296, 78, `soil: ${res.soil} g`, 'font-size="17"') + h.T(296, 98, '(both dried)', 'font-size="14"') : h.T(296, 56, 'soil: 500 g', 'font-size="17"') + h.T(296, 78, 'one seed', 'font-size="17"'))); }
};

// ----- Model 9: a small test box with a bag of ice, closed and set in the sun from 8:00 a.m. to noon. Heat passes quickly through a
// conductor (metal) and slowly through an insulator (foam). The temperatures and costs are Owlmark's own example values (see the header).
SIMS.cooler = {
  title: 'Simulation: a test box in the sun', run: 'Wait until noon', row: 'Box', data: 'Data from the three test boxes',
  ctl: [{ key: 'w', label: 'Wall material', head: 'Walls', opts: [['card', 'Cardboard'], ['metal', 'Thin metal'], ['foam', 'Foam board']] }],
  out: [{ key: 'cost', head: 'Cost, full size', unit: '$' }, { key: 't10', head: 'Inside at 10:00', unit: '°C' }, { key: 't12', head: 'Inside at noon', unit: '°C' }],
  plan: [{ w: 'card' }, { w: 'metal' }, { w: 'foam' }],
  calc(s){ const T = { card: [4, 9, 17], metal: [15, 14, 24], foam: [12, 4, 7] }[s.w]; return { cost: String(T[0]), t10: String(T[1]), t12: String(T[2]) }; },
  scene(s, res, go, h){ const col = { card: '#c9a56b', metal: '#aeb7bd', foam: '#f4f1e8' }[s.w], move = !!res && go && !calm(), fade = move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.3s" dur="0.8s" fill="freeze"/>` : '>';
    return h.svg(360, 172, `A closed test box with walls of ${lab(this.ctl[0], s.w).toLowerCase()} in the sun, with a bag of ice inside. At 8:00 the inside is at 2 degrees Celsius.${res ? ` At 10:00 the inside is at ${res.t10} degrees and at noon it is at ${res.t12} degrees.` : ''}`,
      `<circle cx="40" cy="36" r="20" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/>` + [0, 1, 2].map(i => `<line x1="${64 + i * 6}" y1="${48 + i * 12}" x2="${92 + i * 8}" y2="${66 + i * 14}" stroke="#e0a800" stroke-width="3" stroke-linecap="round"/>`).join('')
      + `<line x1="8" y1="148" x2="352" y2="148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="118" y="70" width="124" height="77" rx="4" fill="${col}" stroke="#10262d" stroke-width="2"/><rect x="112" y="60" width="136" height="12" rx="3" fill="${col}" stroke="#10262d" stroke-width="2"/>`
      + `<rect x="132" y="84" width="96" height="52" rx="3" fill="#eaf6fb" stroke="#10262d" stroke-width="1"/><rect x="142" y="${res ? 118 : 104}" width="34" height="${res ? 14 : 28}" rx="5" fill="#9fd0e6" stroke="#0f4c5c" stroke-width="1.5"/>` + h.T(159, 100, 'ice', 'font-size="14" fill="#10262d"')
      + h.T(205, 118, res ? `${res.t12}°C` : '2°C', 'font-size="18" font-weight="700" fill="#10262d"')
      + h.T(300, 30, res ? 'Noon' : '8:00 a.m.', 'font-size="19" font-weight="700"') + (res ? `<g${fade}${h.T(300, 56, `10:00: ${res.t10}°C`, 'font-size="16"')}${h.T(300, 78, `noon: ${res.t12}°C`, 'font-size="16"')}</g>` : h.T(300, 56, 'inside: 2°C', 'font-size="16"')) + h.T(180, 166, lab(this.ctl[0], s.w) + ' walls', 'font-size="15"')); }
};

// ----- Model 10: a cup-and-string telephone. Sound travels as vibrations along a tight string; a loose string does not pass them on,
// and anything that touches the string takes vibration away. The word counts are Owlmark's own example values (see the header).
SIMS.phone = {
  title: 'Simulation: a cup telephone', run: 'Whisper 10 words', row: 'Test', data: 'Data from the five tests',
  ctl: [{ key: 's', label: 'The string', head: 'String', opts: [['none', 'No telephone'], ['tight', 'Tight'], ['loose', 'Loose']] },
    { key: 't', label: 'What touches the string', head: 'Touching it', opts: [['no', 'Nothing'], ['pinch', 'Fingers pinch it'], ['door', 'A doorframe']] }],
  out: [{ key: 'w', head: 'Words heard (of 10)', unit: '' }],
  plan: [{ s: 'none', t: 'no' }, { s: 'tight', t: 'no' }, { s: 'loose', t: 'no' }, { s: 'tight', t: 'pinch' }, { s: 'tight', t: 'door' }],
  calc(s){ return { w: String(s.s === 'none' ? 1 : s.s === 'loose' ? (s.t === 'no' ? 2 : 1) : { no: 9, pinch: 1, door: 4 }[s.t]) }; },
  scene(s, res, go, h){ const cup = (x, flip) => `<polygon points="${x - 13 * flip},88 ${x - 13 * flip},118 ${x + 13 * flip},112 ${x + 13 * flip},94" fill="#f4f1e8" stroke="#0f4c5c" stroke-width="2.5" stroke-linejoin="round"/>`, has = s.s !== 'none';
    const str = !has ? '' : s.s === 'tight' ? `<line x1="75" y1="103" x2="285" y2="103" stroke="currentColor" stroke-width="2"/>` : `<path d="M75 103 Q180 150 285 103" fill="none" stroke="currentColor" stroke-width="2"/>`, midY = s.s === 'loose' ? 126 : 103;
    const touch = !has || s.t === 'no' ? '' : s.t === 'pinch' ? `<circle cx="180" cy="${midY - 7}" r="8" fill="#e8b48a" stroke="#10262d" stroke-width="1.5"/><circle cx="180" cy="${midY + 7}" r="8" fill="#e8b48a" stroke="#10262d" stroke-width="1.5"/>` + h.T(180, midY - 22, 'pinch', 'font-size="14"')
      : `<rect x="214" y="${midY - 45}" width="12" height="${148 - midY + 45}" fill="#8a5a33" stroke="#10262d" stroke-width="1.5"/>` + h.T(220, midY - 52, 'doorframe', 'font-size="14"');
    return h.svg(360, 172, `${has ? `Two cups joined by a ${s.s} string${s.t === 'pinch' ? ' that a student pinches in the middle' : s.t === 'door' ? ' that touches a doorframe' : ''}` : 'A speaker and a listener 5 meters apart with no telephone'}.${res ? ` The listener hears ${res.w} of the 10 whispered words correctly.` : ''}`,
      `<line x1="8" y1="148" x2="352" y2="148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="100" r="16" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/><circle cx="326" cy="100" r="16" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/>`
      + (has ? cup(62, 1) + cup(298, -1) : [0, 1, 2].map(i => `<path d="M${62 + i * 12} 88 q8 12 0 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`).join('')) + str + touch
      + h.T(34, 138, 'speaker', 'font-size="14"') + h.T(326, 138, 'listener', 'font-size="14"') + h.T(180, 26, res ? `${res.w} of 10 words heard` : '5 meters apart', 'font-size="19" font-weight="700"') + (has ? '' : h.T(180, 84, 'whisper through the air', 'font-size="15"'))); }
};

// ----- Model 11: a paper bridge across a 20 cm gap, loaded with pennies at the middle. Folded and rolled paper is much stiffer than a flat
// sheet, and more sheets hold more. The numbers of pennies and the tape used are Owlmark's own example values (see the header).
SIMS.bridge = {
  title: 'Simulation: a paper bridge', run: 'Add pennies until it bends', row: 'Prototype', data: 'Data from the four prototypes',
  ctl: [{ key: 'k', label: 'How the paper is shaped', head: 'Shape', opts: [['flat', 'Flat'], ['fan', 'Fan fold'], ['tube', 'Tubes']] },
    { key: 'n', label: 'Sheets of paper', head: 'Sheets', opts: [[1, '1'], [2, '2'], [3, '3']] }],
  out: [{ key: 'tape', head: 'Tape', unit: 'cm' }, { key: 'p', head: 'Pennies held', unit: '' }],
  plan: [{ k: 'flat', n: 1 }, { k: 'fan', n: 1 }, { k: 'tube', n: 2 }, { k: 'fan', n: 3 }],
  calc(s){ const P = { flat: [3, 6, 9], fan: [28, 50, 70], tube: [26, 55, 85] }[s.k][s.n - 1], tape = s.k === 'flat' ? 0 : s.k === 'fan' ? (s.n - 1) * 5 : s.n * 12; return { tape: String(tape), p: String(P) }; },
  scene(s, res, go, h){ const y = 78; let deck = '';
    for (let j = 0; j < s.n; j++) { const yy = y - j * (s.k === 'tube' ? 0 : 7); if (s.k === 'flat') deck += `<line x1="96" y1="${yy}" x2="264" y2="${yy}" stroke="#0f4c5c" stroke-width="3"/>`;
      else if (s.k === 'fan') deck += `<polyline points="${Array.from({ length: 22 }, (_, i) => `${96 + i * 8},${yy + (i % 2 ? -5 : 3)}`).join(' ')}" fill="none" stroke="#0f4c5c" stroke-width="2.5" stroke-linejoin="round"/>`;
      else deck += `<rect x="96" y="${y - 6 - j * 11}" width="168" height="10" rx="5" fill="#eaf3f4" stroke="#0f4c5c" stroke-width="2.5"/>`; }
    const topY = s.k === 'tube' ? y - 6 - (s.n - 1) * 11 : y - (s.n - 1) * 7 - 6;
    return h.svg(360, 172, `A paper bridge across a 20 centimeter gap between two stacks of books: ${s.n} ${s.n === 1 ? 'sheet' : 'sheets'}, ${s.k === 'flat' ? 'flat' : s.k === 'fan' ? 'folded like a fan' : 'rolled into tubes'}.${res ? ` It uses ${res.tape} centimeters of tape and holds ${res.p} pennies before it bends to the table.` : ''}`,
      `<line x1="8" y1="148" x2="352" y2="148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>` + [0, 1, 2].map(i => `<rect x="52" y="${86 + i * 20}" width="62" height="19" rx="2" fill="${['#c7773a', '#0f4c5c', '#8a949a'][i]}" stroke="#10262d" stroke-width="1"/><rect x="246" y="${86 + i * 20}" width="62" height="19" rx="2" fill="${['#8a949a', '#c7773a', '#0f4c5c'][i]}" stroke="#10262d" stroke-width="1"/>`).join('')
      + deck + `<path d="M166 ${topY - 24} L170 ${topY} L190 ${topY} L194 ${topY - 24}" fill="#fff" stroke="#10262d" stroke-width="1.5" stroke-linejoin="round"/>` + (res ? `<rect x="169" y="${topY - 14}" width="22" height="13" fill="#c7773a"/>` : '')
      + h.T(180, 24, res ? `held ${res.p} pennies` : 'gap: 20 cm', 'font-size="19" font-weight="700"') + (res ? h.T(180, 166, `tape used: ${res.tape} cm`, 'font-size="15"') : h.T(180, 166, 'cup for the pennies', 'font-size="15"'))); }
};

// ----- Model 12: a scoop of a white kitchen powder tested with a liquid. Each powder has its own set of results (American Chemical
// Society testing chart, listed in items/s5-ma2.js). The mystery powder is baking soda.
SIMS.powder = {
  title: 'Simulation: testing a powder', run: 'Add the liquid', row: 'Test', wrap: true, data: 'Tests of the mystery powder',
  ctl: [{ key: 'p', label: 'Powder', head: 'Powder', opts: [['x', 'Mystery'], ['soda', 'Baking soda'], ['starch', 'Cornstarch'], ['tartar', 'Cream of tartar'], ['bp', 'Baking powder']] },
    { key: 'l', label: 'Liquid', head: 'Liquid', opts: [['water', 'Water'], ['vinegar', 'Vinegar'], ['iodine', 'Iodine']] }],
  out: [{ key: 'r', head: 'What happens', unit: '' }],
  plan: [{ p: 'x', l: 'water' }, { p: 'x', l: 'vinegar' }, { p: 'x', l: 'iodine' }],
  calc(s){ const T = { soda: ['No change', 'Lots of bubbles', 'No change'], starch: ['No change', 'No change', 'Turns dark purple'], tartar: ['No change', 'No change', 'Stays orange'], bp: ['Bubbles', 'Bubbles', 'Bubbles and turns purple'] }; T.x = T.soda;
    return { r: T[s.p][['water', 'vinegar', 'iodine'].indexOf(s.l)] }; },
  scene(s, res, go, h){ const r = res ? res.r : '', bub = /ubbles/.test(r), purple = /purple/.test(r), move = !!res && go && !calm(), liq = s.l === 'iodine' ? (purple ? '#4b2a7a' : '#d98a2b') : s.l === 'vinegar' ? '#f3ecd2' : '#bfe0ef'; let dots = '';
    if (bub) for (let i = 0; i < (/Lots/.test(r) ? 12 : 6); i++) dots += `<circle cx="${150 + (i * 29) % 60}" cy="${92 + (i * 17) % 30}" r="${3 + i % 3}" fill="#fff" stroke="#0f4c5c" stroke-width="1"${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="${(0.1 + i * 0.07).toFixed(2)}s" dur="0.2s" fill="freeze"/></circle>` : '/>'}`;
    return h.svg(360, 172, `A cup with a scoop of ${s.p === 'x' ? 'the mystery powder' : lab(this.ctl[0], s.p).toLowerCase()} and a dropper of ${s.l === 'iodine' ? 'iodine solution' : s.l}.${res ? ` Result: ${r.toLowerCase()}.` : ''}`,
      `<line x1="8" y1="148" x2="352" y2="148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M136 78 L144 146 L216 146 L224 78" fill="#fff" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/>`
      + (res ? `<path d="M140 104 L144.500 144.500 L215.500 144.500 L220 104 Z" fill="${liq}"/>` + dots : `<path d="M150 144.500 Q180 118 210 144.500 Z" fill="#f4f4f4" stroke="#8a949a" stroke-width="1.5"/>`)
      + `<rect x="244" y="30" width="14" height="46" rx="3" fill="${s.l === 'iodine' ? '#d98a2b' : s.l === 'vinegar' ? '#f3ecd2' : '#bfe0ef'}" stroke="#10262d" stroke-width="1.5" transform="rotate(35 251 53)"/><circle cx="268" cy="30" r="9" fill="#10262d"/>`
      + h.T(66, 40, s.p === 'x' ? 'Mystery' : lab(this.ctl[0], s.p), 'font-size="17" font-weight="700"') + h.T(66, 60, 'powder', 'font-size="15"') + h.T(300, 96, s.l === 'iodine' ? 'iodine' : s.l, 'font-size="16" font-weight="700"') + h.T(300, 114, s.l === 'iodine' ? 'solution' : '', 'font-size="15"')
      + h.T(180, 167, res ? r : 'one scoop of powder', 'font-size="16" font-weight="700"')); }
};

// ----- Model 13: a tray of dry sand or of water (same mass, both at 20.0 C) under a lamp that is on for 12 minutes and then off. Water has
// a much higher heat capacity than sand, so the same energy warms it less, and it cools more slowly. The temperatures are Owlmark's
// own example values (see the header).
SIMS.lamp = {
  title: 'Simulation: a tray under a lamp', run: 'Lamp on for 12 minutes, then off', row: 'Tray', cap: 'Table 1: The model (°C)', data: 'Table 1: The model (°C)',
  ctl: [{ key: 'k', label: 'What is in the tray (it starts at 20.0°C)', head: 'In the tray', opts: [['sand', 'Sand'], ['water', 'Water']] }],
  out: [{ key: 'a', head: '6 min, lamp on', unit: '' }, { key: 'b', head: '12 min, lamp on', unit: '' }, { key: 'c', head: '18 min, lamp off', unit: '' }, { key: 'd', head: '24 min, lamp off', unit: '' }],
  plan: [{ k: 'sand' }, { k: 'water' }],
  calc(s){ const T = s.k === 'sand' ? ['27.5', '34.0', '28.0', '24.0'] : ['21.5', '23.0', '22.5', '22.0']; return { a: T[0], b: T[1], c: T[2], d: T[3] }; },
  scene(s, res, go, h){ const sand = s.k === 'sand', move = !!res && go && !calm(), fade = move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.3s" dur="0.8s" fill="freeze"/>` : '>';
    return h.svg(360, 172, `A tray of ${sand ? 'dry sand' : 'water'} at 20.0 degrees Celsius under a lamp.${res ? ` After 12 minutes with the lamp on it is at ${res.b} degrees. Twelve minutes after the lamp is switched off it is at ${res.d} degrees.` : ''}`,
      `<line x1="8" y1="148" x2="352" y2="148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M84 20 L60 54 L132 54 L108 20 Z" fill="#8a949a" stroke="#10262d" stroke-width="1.5"/><line x1="96" y1="8" x2="96" y2="20" stroke="currentColor" stroke-width="3"/>`
      + (res ? '' : [0, 1, 2, 3].map(i => `<line x1="${68 + i * 18}" y1="60" x2="${62 + i * 22}" y2="104" stroke="#e0a800" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5"/>`).join(''))
      + `<path d="M30 112 L38 146 L154 146 L162 112" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/><path d="M33.500 122 L39.200 144.500 L152.800 144.500 L158.500 122 Z" fill="${sand ? '#d8b878' : '#9fd0e6'}"/>` + h.T(96, 166, sand ? 'dry sand' : 'water', 'font-size="15"')
      + (res ? `<g${fade}${h.T(262, 24, 'lamp on', 'font-size="15" font-weight="700"')}${h.T(262, 44, `6 min: ${res.a}°C`, 'font-size="16"')}${h.T(262, 64, `12 min: ${res.b}°C`, 'font-size="16"')}${h.T(262, 90, 'lamp off', 'font-size="15" font-weight="700"')}${h.T(262, 110, `18 min: ${res.c}°C`, 'font-size="16"')}${h.T(262, 130, `24 min: ${res.d}°C`, 'font-size="16"')}</g>` : h.T(262, 60, 'Start: 20.0°C', 'font-size="18" font-weight="700"') + h.T(262, 84, 'lamp ready', 'font-size="15"'))); }
};

// ----- Model 14: a cart rolls down a ramp into a wall. Released from higher up it is faster and has more energy to transfer. With no bumper
// it dents a ball of clay; with a bumper it carries an egg. A stiff bumper stops the cart suddenly, a soft one more gently. The dents and
// the egg results are Owlmark's own example values (see the header).
SIMS.eggcar = {
  title: 'Simulation: a cart, a ramp and a wall', run: 'Release the cart', row: 'Test', wrap: true, data: 'Data from the six tests',
  ctl: [{ key: 'h', label: 'Release height on the ramp', head: 'Height', opts: [[20, '20 cm'], [40, '40 cm'], [60, '60 cm']] },
    { key: 'b', label: 'Front of the cart', head: 'Front of cart', opts: [[0, 'No bumper'], [1, 'Bumper 1'], [2, 'Bumper 2'], [3, 'Bumper 3']] }],
  out: [{ key: 'v', head: 'Speed at the wall', unit: '' }, { key: 'r', head: 'What happened', unit: '' }],
  plan: [{ h: 20, b: 0 }, { h: 40, b: 0 }, { h: 60, b: 0 }, { h: 60, b: 1 }, { h: 60, b: 2 }, { h: 60, b: 3 }],
  calc(s){ const v = { 20: 'Slow', 40: 'Medium', 60: 'Fast' }[s.h]; return { v, r: s.b === 0 ? `Clay dented ${{ 20: 2, 40: 5, 60: 9 }[s.h]} mm` : s.b === 1 && s.h >= 40 ? 'Egg cracked' : 'Egg did not crack' }; },
  scene(s, res, go, h){ const top = { 20: 112, 40: 92, 60: 70 }[s.h], base = 132, x0 = 40, x1 = 190, end = 286 - (s.b ? 14 : 0), move = !!res && go && !calm(), ang = Math.atan2(base - top, x1 - x0) * 180 / Math.PI, sy = (top + (base - top) * 20 / (x1 - x0)).toFixed(1);
    const bump = s.b === 0 ? '' : `<rect x="19" y="-17" width="${s.b === 3 ? 20 : s.b === 2 ? 13 : 10}" height="11" rx="${s.b === 1 ? 1 : 4}" fill="${s.b === 1 ? '#c9a56b' : '#ffd95e'}" stroke="#10262d" stroke-width="1"/>`;
    const cart = `<g><rect x="-19" y="-18" width="38" height="12" rx="2" fill="#0f4c5c" stroke="#eaf3f4" stroke-width="1"/>${s.b ? `<ellipse cx="0" cy="-25" rx="9" ry="7" fill="#fff" stroke="#10262d" stroke-width="1.2"/>` : ''}${bump}<circle cx="-11" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/><circle cx="11" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/></g>`;
    const moving = !res ? `<g transform="translate(${x0 + 20},${sy}) rotate(${ang.toFixed(1)})">${cart}</g>` : move ? `<g>${cart}<animateMotion dur="1.2s" fill="freeze" rotate="auto" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.45 0 1 1" path="M${x0 + 20},${sy} L${x1},${base} L${end},${base}"/></g>` : `<g transform="translate(${end},${base})">${cart}</g>`;
    return h.svg(360, 172, `A cart ${s.b ? `with bumper ${s.b} and an egg` : 'with no bumper'} released from ${s.h} centimeters up a ramp toward a wall${s.b ? '' : ' with a ball of clay on it'}.${res ? ` Speed at the wall: ${res.v.toLowerCase()}. ${res.r}.` : ''}`,
      `<polygon points="${x0},${top} ${x0},${base} ${x1},${base}" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/><line x1="8" y1="${base}" x2="352" y2="${base}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="312" y="58" width="14" height="${base - 58}" fill="#8a949a" stroke="#10262d" stroke-width="1.5"/>`
      + (s.b ? '' : `<ellipse cx="308" cy="${base - 14}" rx="6" ry="11" fill="#c7773a" stroke="#10262d" stroke-width="1"/>`) + h.T(319, 50, 'wall', 'font-size="14"') + h.T(x0 + 10, top - 8, `${s.h} cm`, 'font-size="16" font-weight="700"')
      + moving + (res ? h.T(200, 24, res.r, 'font-size="19" font-weight="700"') + h.T(200, 46, `speed: ${res.v.toLowerCase()}`, 'font-size="16"') : h.T(200, 30, s.b ? `Bumper ${s.b}, with an egg` : 'No bumper, no egg', 'font-size="17" font-weight="700"')) + h.T(180, 160, s.b ? '' : 'a ball of clay is on the wall', 'font-size="14"')); }
};

// The rows of the table in the order they are shown: the planned trials first (at = -1 until the child runs one), then the child's other trials.
const shown = (M, S) => { const P = M.plan || [], list = P.map(p => ({ s: p, at: S.rows.findIndex(r => same(r, p, M)) })); S.rows.forEach((r, i) => { if (!P.some(p => same(p, r, M))) list.push({ s: r, at: i }); }); return list; };
const nameAt = (M, i) => (M.names && M.names[i]) || i + 1; // planned rows can be lettered (Pot A, B, C, D)
const numOf = (M, S, at) => nameAt(M, shown(M, S).findIndex(x => x.at === at));
const thead = (M, e) => `<thead><tr><th>${e(M.row || 'Trial')}</th>${M.ctl.map(c => `<th>${e(c.head)}</th>`).join('')}${M.out.map(o => `<th>${e(o.head + (o.unit ? ' (' + o.unit + ')' : ''))}</th>`).join('')}</tr></thead>`;
const cells = (M, r, e, done) => { const o = done ? M.calc(r) : null; return M.ctl.map(c => `<td>${e(lab(c, r[c.key]))}</td>`).join('') + M.out.map(x => `<td>${o ? e(o[x.key]) : '?'}</td>`).join(''); };
const inner = (id, h, flash) => { const M = SIMS[id], S = stateOf(id), e = h.esc; const last = flash && flash.row != null ? S.rows[flash.row] : null;
  const res = last ? M.calc(last) : null, show = last || S.set, list = shown(M, S), left = (M.plan || []).length ? list.filter(x => x.at < 0).length : 0;
  const start = M.plan ? `Run each ${(M.row || 'Trial').toLowerCase()} in the table: choose its settings, then press the button. The result fills in your table.` : 'Choose your settings, then press the button. Each trial is added to your table.';
  return `<h5 class="simt">${e(M.title)}</h5><div class="simscene">${M.scene(show, res, !!(flash && flash.go), h)}</div>`
    + M.ctl.map(c => `<div class="simctl"><span class="siml" id="siml-${id}-${c.key}">${e(c.label)}</span><div class="simopts" role="radiogroup" aria-labelledby="siml-${id}-${c.key}">${c.opts.map(o => `<button type="button" class="simo" role="radio" aria-checked="${S.set[c.key] === o[0]}" data-simk="${c.key}" data-simv="${o[0]}">${e(o[1])}</button>`).join('')}</div></div>`).join('')
    + `<p class="simgo"><button type="button" class="sun simrun" data-simrun="1">▶ ${e(M.run)}</button></p>`
    + `<p class="simmsg" role="status" aria-live="polite">${flash && flash.msg ? e(flash.msg) : S.rows.length ? (left ? `${left} of the planned ${(M.row || 'Trial').toLowerCase()}${(M.plan || []).length === 1 ? ' is' : 's are'} not run yet.` : '') : start}</p>`
    + `<table class="sl tbl simdata${M.wrap ? ' simwrap' : ''}"><caption style="caption-side:top;text-align:left;font-weight:700;padding-bottom:6px">${e(M.cap || 'My data')}</caption>${thead(M, e)}<tbody>`
    + (list.length ? list.map((x, i) => `<tr${flash && flash.row != null && flash.row === x.at ? ' class="simnew"' : ''}><td>${nameAt(M, i)}</td>${cells(M, x.s, e, x.at >= 0)}</tr>`).join('')
      : `<tr><td colspan="${1 + M.ctl.length + M.out.length}">No trials yet.</td></tr>`)
    + `</tbody></table>` + (S.rows.length ? `<p class="simclr"><button type="button" class="linkbtn" data-simclr="1">Clear my data and start over</button></p>` : ''); };
// The finished data table of the planned trials, for a state test that does not use simulations.
const fixed = (id, h) => { const M = SIMS[id], e = h.esc; return `<table class="sl tbl simdata simfixed${M.wrap ? ' simwrap' : ''}"><caption style="caption-side:top;text-align:left;font-weight:700;padding-bottom:6px">${e(M.data || 'Data from the investigation')}</caption>${thead(M, e)}<tbody>${M.plan.map((r, i) => `<tr><td>${nameAt(M, i)}</td>${cells(M, r, e, true)}</tr>`).join('')}</tbody></table>`; };

window.OWL_FIGS = window.OWL_FIGS || {};
window.OWL_FIGS.sim = (f, h) => { if (h && h.mem) H = h; else if (!H) H = h; const M = SIMS[f.id]; if (!M) return '';
  if (M.plan && h && h.fixed && h.fixed()) return `<div class="simbox" data-simfixed="${f.id}">${fixed(f.id, h)}</div>`;
  return `<div class="simbox" data-sim="${f.id}">${inner(f.id, h || H)}</div>`; };
// For checks and for other files: the result of one trial, e.g. OWL_SIM.calc('cart', { h: 40, m: 1 }); plan(id) lists a model's planned trials.
window.OWL_SIM = { calc: (id, s) => SIMS[id].calc(s), ids: () => Object.keys(SIMS), plan: id => (SIMS[id] && SIMS[id].plan) || null };

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function' && typeof document.getElementById === 'function') { // not in the site build's sandbox
  const css = '.simbox{border:2px solid var(--line);border-radius:14px;padding:12px 12px 6px;background:var(--card);text-align:left}.simt{margin:0 0 8px;font-size:17px}'
    + '.simscene svg{max-width:100%;height:auto;display:block;margin:0 auto}.simctl{margin:10px 0}.siml{display:block;font-weight:700;margin-bottom:6px}.simopts{display:flex;flex-wrap:wrap;gap:6px}'
    + '.simo{min-height:44px;min-width:50px;padding:6px 5px;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}'
    + '.simo[aria-checked="true"]{border-color:#e0a800;background:#ffc93c;color:#10262d}.simgo{margin:12px 0 4px}.simrun{min-height:48px;padding:8px 22px}.simmsg{min-height:1.4em;margin:6px 0;font-weight:700}'
    + '.simbox table.simdata{width:100%;max-width:none;margin:6px 0 8px;font-size:15px;line-height:1.3}.simbox table.simdata td,.simbox table.simdata th,.simbox table.simdata td:first-child{text-align:center;padding:6px 3px}.simbox .simdata td{white-space:nowrap}.simbox .simwrap td{white-space:normal}.simnew td{background:rgba(255,201,60,.4)}.simclr{margin:0 0 6px}';
  const put = () => { try { if (document.getElementById('simcss') || !document.head) return; const el = document.createElement('style'); el.id = 'simcss'; el.textContent = css; document.head.appendChild(el); } catch (e) {} };
  put();
  document.addEventListener('click', ev => { const t = ev.target && ev.target.closest ? ev.target.closest('[data-simk],[data-simrun],[data-simclr]') : null; if (!t) return;
    const box = t.closest('[data-sim]'); if (!box || !H) return; const id = box.getAttribute('data-sim'), M = SIMS[id]; if (!M) return; put();
    const S = stateOf(id); let flash = null, focus = '';
    if (t.hasAttribute('data-simk')) { const c = M.ctl.find(x => x.key === t.getAttribute('data-simk')), o = c && c.opts.find(x => String(x[0]) === t.getAttribute('data-simv')); if (!o) return; S.set[c.key] = o[0]; focus = `[data-simk="${c.key}"][data-simv="${o[0]}"]`; }
    else if (t.hasAttribute('data-simrun')) { let at = S.rows.findIndex(r => same(r, S.set, M)); focus = '[data-simrun]';
      const rw = M.row || 'Trial', rl = rw.toLowerCase();
      if (at >= 0) flash = { row: at, go: true, msg: `You already ran this ${rl}. It is ${rl} ${numOf(M, S, at)} in your table.` };
      else { const row = {}; for (const c of M.ctl) row[c.key] = S.set[c.key]; S.rows.push(row); at = S.rows.length - 1; const planned = (M.plan || []).some(p => same(p, row, M)); flash = { row: at, go: true, msg: planned ? `${rw} ${numOf(M, S, at)} is filled in. Look at your table.` : `${rw} ${numOf(M, S, at)} was added to your table.` }; } }
    else { S.rows = []; flash = { msg: M.plan ? 'Your results are cleared. Run the trials again.' : 'Your table is empty. Run a new trial.' }; focus = '[data-simrun]'; }
    keep();
    document.querySelectorAll(`[data-sim="${id}"]`).forEach(b => { b.innerHTML = inner(id, H, b === box ? flash : (flash && flash.row != null ? { row: flash.row } : null)); });
    const f = focus && box.querySelector(focus); if (f && f.focus) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } } });
}
}
