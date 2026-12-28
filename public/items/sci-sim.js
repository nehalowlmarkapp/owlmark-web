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

   THE SHARED GRADE 5 SETS (items/s5-md*.js; used by many states, so each has a PLAN and other states get the finished table):
   - swing: a washer on a string. Read: OpenStax College Physics 2e 16.4 "The Simple Pendulum"
     (https://openstax.org/books/college-physics-2e/pages/16-4-the-simple-pendulum): T = 2 pi sqrt(L/g); "The period is
     completely independent of other factors, such as mass"; nearly independent of amplitude, especially under about
     15 degrees. calc uses that formula with g = 9.8 and the standard small correction for a wider swing
     (1 + a^2/16 + 11a^4/3072, a in radians), then rounds 10 swings to a whole second: 10, 14 and 20 seconds for 25,
     50 and 100 centimeters at every setting offered. (A 20-centimeter pull on the 25-centimeter string would round to
     11, which is why the choices are 10 and 15 centimeters.)
   - marble: a marble rolls down a ruler into a cup. Energy facts as for the cart (OpenStax Physics 9.2, read for the
     cart model): more height or more mass gives more energy at the bottom. The six distances are the set's own
     example values (they rise with height and mass about as the energy does).
   - rocks: chalk pieces shaken in a jar of water. Read: An Introduction to Geology (Johnson, Affolter, Inkenbrandt,
     Mosher), 5.3 "Sedimentary Rocks", Sorting and Rounding (geo.libretexts.org): abrasion during transport wears off
     the angular corners, and more rounded grains point to longer transport. Direction only; the masses are example values.
   - duck: duckweed in a tub by a window or in a closet. Read: OpenStax Concepts of Biology 5.1
     (https://openstax.org/books/concepts-biology/pages/5-1-overview-of-photosynthesis): "Photosynthesis requires
     sunlight, carbon dioxide, and water as starting reactants"; growth that speeds up as the number rises is as in
     OpenStax Biology 2e 45.3 (read for the pond model). The counts are the set's own example values.
   - box: a ball in a black box with a flap, a corner and a mirror. Read: OpenStax College Physics 2e 25.1 "The Ray Aspect
     of Light" (https://openstax.org/books/college-physics-2e/pages/25-1-the-ray-aspect-of-light): light "can also arrive
     after being reflected, such as by a mirror"; "light is modeled as traveling in straight lines called rays". Every
     result follows from those two ideas: no light in, nothing seen; a wall in the straight path, no ball; a mirror gives
     the light a path again; more light in, a brighter ball.
   - magnet: a bar magnet held over steel paper clips. Read: NGSS 3-PS2-3 (nextgenscience.org): forces between objects
     not in contact, "how the distance between objects affects strength of the force". The clip counts are the set's own
     example values; cardboard (not magnetic) between changes nothing at any height.
   - garden: rain on one corner of a parking lot before and after a rain garden. Read: EPA "Soak Up the Rain: Rain
     Gardens" (https://www.epa.gov/soakuptherain/soak-rain-rain-gardens): a rain garden collects rain water, lets it soak
     into the ground and "can also help filter out pollutants in runoff". The liters are the set's own example values.
   - spoon, shadow, worm: these replay the sets' own tables (three spoons in hot water; the flagpole shadow through one
     day; scraps left in two bins) and add no new values. Their science was checked when the sets were written.
   OHIO (stand-alone two-part questions in items/s5-oh.js and items/s8-oh.js; Ohio's test takes no sets):
   - push: a cart on a smooth, level track pushed with a steady net force for 1 second. Read: OpenStax Physics 4.3
     "Newton's Second Law of Motion" (https://openstax.org/books/physics/pages/4-3-newtons-second-law-of-motion):
     Fnet = ma; a newton is "the force needed to accelerate a 1-kg system at the rate of 1 m/s2". calc: speed after 1
     second = force / mass, from rest, with no friction.
   - peas: the cross model again with a neutral caption and three planned crosses (Tt x Tt, Tt x tt, TT x tt).
   The Ohio questions also use box, shadow, duck, worm, magnet and gully.
   THE SHARED GRADE 6 TO 8 SETS (items/s6b.js, s6c.js, s7.js, s8.js, s8b.js; copied into grade 8 by s8e.js):
   - coil: a nail electromagnet. Read: OpenStax College Physics 2e 22.9
     (https://openstax.org/books/college-physics-2e/pages/22-9-magnetic-fields-produced-by-currents-amperes-law):
     B = mu0 n I inside a solenoid, n = loops per unit length. calc: clips = turns x batteries x 0.217, rounded, which
     gives the set's own 4, 9, 13, 17 and 0; the clip scale is an example value, the proportions are the formula's.
   - fancart: a fan cart on a level track, acceleration = net force / mass (OpenStax Physics 4.3, read for push).
   - heater: the same heater in water or cooking oil for 3 minutes. Read: OpenStax Chemistry 2e 5.1 (specific heat; water
     4.184 J/g C). calc: rise = energy / (mass x specific heat) with 5,021 J and oil at half of water's specific heat
     (2.09 J/g C, the set's own example value), which gives the set's 12, 6, 3 and 12 degrees.
   - pans: four pans of water, as the puddle model (the two USGS pages above); grams lost are example values.
   - lampball: a lamp, a head and a ball as the Sun, Earth and Moon. Read: NASA Science "Moon Phases"
     (https://science.nasa.gov/moon/moon-phases/): "The Moon is always half-lit by the Sun"; full Moon is opposite the Sun.
     NASA Science "Eclipses and the Moon" (https://science.nasa.gov/moon/eclipses/): "During a lunar eclipse, Earth's
     shadow obscures the Moon"; "During a solar eclipse, the Moon blocks the Sun from view"; the orbit is tilted about 5 degrees.
   - tube, elodea, egg: these replay the sets' own tables (the tube adds 150 flips on the same steady rate of 1 degree
     for every 100 flips). Their science was checked when the sets were written.
   THE GRADE 7 SETS OF items/s7d.js (read 2026-12-26):
   - cabbage: red cabbage juice as an indicator. Read: American Chemical Society, "Red Cabbage Indicator"
     (https://www.acs.org/content/dam/acsorg/education/outreach/activities/red-cabbage-indicator/red-cabbage-indicator-home.pdf):
     red or pink in an acid, green or yellow in a base, purple or blue if neutral; lemon juice and vinegar are acids, baking
     soda is a base. ACS Middle School Chemistry chapter 6 lesson 9 (adding a base to an acid neutralizes it and moves the
     indicator back toward its neutral color; https://www.acs.org/content/dam/acsorg/msc/downloads/chapter-6/lesson-9/ch6-l9-lesson-plan.pdf).
     Baking soda and vinegar give off a gas: ACS chapter 6 reading (see items/s7.js).
   - wax: a cooling curve. Read: OpenStax Chemistry, 10.3 Phase Transitions (https://openstax.org/books/chemistry/pages/10-3-phase-transitions):
     "While a substance is undergoing a change in state, its temperature remains constant"; one temperature is both the melting
     point and the freezing point. NIST Chemistry WebBook, dodecanoic acid (lauric acid): melting point 317 K, plus or minus 2
     (https://webbook.nist.gov/cgi/cbook.cgi?ID=C143077&Mask=4), so 44 degrees Celsius. calc: steady cooling toward the
     22 degree water bath, flat at 44.0 while the liquid freezes, then cooling again; twice the mass cools half as fast and
     takes twice as long to freeze. The times are example values; the shape is the science.
   - yeast: Read: OpenStax Biology 2e 7.5 (yeast fermentation produces ethanol and releases carbon dioxide as a gas;
     https://openstax.org/books/biology-2e/pages/7-5-metabolism-without-oxygen) and 6.5 (raising the temperature generally
     raises reaction rates; high temperatures denature enzymes; https://openstax.org/books/biology-2e/pages/6-5-enzymes).
     Penn State "Fermentation balloons" (yeast cells are alive; warm water, sugar, a balloon over the flask;
     https://aese.psu.edu/teachag/curriculum/modules/fermentation/experiment-fermentation-balloons/intermediate).
     The balloon widths are example values that follow those directions.
   - tunnel: Read: Massachusetts Department of Transportation research report "Tunnel and Fencing Options for Reducing Road
     Mortalities of Freshwater Turtles" (https://www.mass.gov/doc/tunnel-and-fencing-options-for-reducing-road-mortalities-of-freshwater-turtles/download):
     turtle populations are very vulnerable to road deaths; passage rates were 80 to 100 percent in bright tunnels and 31 to 70
     percent in dark ones; painted turtles moved faster through wider tunnels; species differ. Our counts and costs are example
     values inside those ranges.
   - crystal: Read: The Geological Society, "Salol experiment" (salol melts at 42 degrees Celsius; cooled rapidly: small
     crystals, cooled slowly: large crystals; https://www.geolsoc.org.uk/Ks3/gsl/education/resources/rockcycle/page3656.html)
     and Earthlearningidea "Salol" (crystals form first on the cold slide; the largest crystals form from the slowest cooling
     melt; https://www.earthlearningidea.com/PDF/94_Salol.pdf). Times and sizes are example values.

   ADDED 2026-12-27 (read that day unless a set's own header lists the source):
   - batwall, dive, mixtest, alert, trike, span, bass and front give the data of Massachusetts tasks; the sources for the
     science are in the headers of s8-ma.js, s8-ma2.js and s5-ma2.js. The numbers are those tasks' own example values.
     alert uses a speed of sound of about 340 meters per second (about 343 in air at 20 degrees Celsius).
   - turbine: Penn State AERSP 583 (wind power grows with the cube of the wind speed; cut-in, rated and cut-out speeds)
     https://www.e-education.psu.edu/aersp583/node/470
   - ramp: the relationship of the model cart, with g = 10 m/s2 as in the set. launcher: the set's own stored-energy values.
   - rope: OpenStax University Physics 1, 16.1 (wave speed = wavelength x frequency; the amplitude does not change the speed)
     https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves
   - crash: OpenStax College Physics 2e, 8.2 (change in momentum = average force x time)
     https://openstax.org/books/college-physics-2e/pages/8-2-impulse
   - wire, breed: the values and sources of the sets in s8g.js. warmer: the values and sources of the set in s7c.js.
   - wrapcup, mixwater, oven: heat lost by the warm part = heat gained by the cool part; a body cools at a rate
     proportional to the difference in temperature (Newton's law of cooling, https://en.wikipedia.org/wiki/Newton_cooling).
     Temperatures are the sets' own example values (s6b.js, s6c.js, s6d.js).
   - balloon: Charles's law, the volume of a fixed amount of gas at constant pressure is proportional to its kelvin
     temperature (https://chem-textbook.ucalgary.ca/?p=8790).
   - cores, tide, squash, plastics, cover: the third set of Massachusetts Grade 8 tasks (sources in items/s8-ma3.js);
     hush, mudfilter, leafbag, bucket, sled: the third Grade 5 set (sources in items/s5-ma3.js).
   - resist, pull, sunlight, charge, pane: the five sets in s8k.js; its header lists every source and says which numbers
     are example values.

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
  out: [{ key: 'v', head: 'Speed', unit: 'm/s' }, { key: 'ke', head: 'Kinetic energy', unit: 'J' }], graph: { x: 'h', by: 'm', xl: 'Height of the ramp (cm)' },
  calc(s){ const gh = 9.8 * s.h / 100; return { v: Math.sqrt(2 * gh).toFixed(2), ke: (s.m * gh).toFixed(2) }; },
  scene(s, res, go, h){ const base = 132, top = base - s.h * 1.25, x0 = 62, x1 = 190, end = 308, n = s.m === 2 ? 3 : s.m === 1 ? 2 : 1;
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
  out: [{ key: 'n', head: 'Plants', unit: '' }], graph: { x: 'd', by: 'k', xl: 'Days of growth' },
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
  scene(s, res, go, h){ const sand = s.k === 'sand', move = !!res && go && !calm(), step = (n, t) => `<g${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="${(0.5 + n * 0.8).toFixed(1)}s" dur="0.4s" fill="freeze"/>` : '>'}${t}</g>`; // the four readings come in one at a time, and the light goes out after the second
    return h.svg(360, 172, `A tray of ${sand ? 'dry sand' : 'water'} at 20.0 degrees Celsius under a lamp.${res ? ` After 12 minutes with the lamp on it is at ${res.b} degrees. Twelve minutes after the lamp is switched off it is at ${res.d} degrees.` : ''}`,
      `<line x1="8" y1="148" x2="352" y2="148" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M84 20 L60 54 L132 54 L108 20 Z" fill="#8a949a" stroke="#10262d" stroke-width="1.5"/><line x1="96" y1="8" x2="96" y2="20" stroke="currentColor" stroke-width="3"/>`
      + (res && !move ? '' : `<g>${move ? '<animate attributeName="opacity" from="1" to="0" begin="1.8s" dur="0.3s" fill="freeze"/>' : ''}${[0, 1, 2, 3].map(i => `<line x1="${68 + i * 18}" y1="60" x2="${62 + i * 22}" y2="104" stroke="#e0a800" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5"/>`).join('')}</g>`)
      + `<path d="M30 112 L38 146 L154 146 L162 112" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/><path d="M33.500 122 L39.200 144.500 L152.800 144.500 L158.500 122 Z" fill="${sand ? '#d8b878' : '#9fd0e6'}"/>` + h.T(96, 166, sand ? 'dry sand' : 'water', 'font-size="15"')
      + (res ? step(0, h.T(262, 24, 'lamp on', 'font-size="15" font-weight="700"') + h.T(262, 44, `6 min: ${res.a}°C`, 'font-size="16"')) + step(1, h.T(262, 64, `12 min: ${res.b}°C`, 'font-size="16"')) + step(2, h.T(262, 90, 'lamp off', 'font-size="15" font-weight="700"') + h.T(262, 110, `18 min: ${res.c}°C`, 'font-size="16"')) + step(3, h.T(262, 130, `24 min: ${res.d}°C`, 'font-size="16"')) : h.T(262, 60, 'Start: 20.0°C', 'font-size="18" font-weight="700"') + h.T(262, 84, 'lamp ready', 'font-size="15"'))); }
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

// ----- The shared grade 5 sets (items/s5-md*.js) -----
// A pendulum: a washer on a string hung from a table. Only the length changes the time (see the header).
SIMS.swing = {
  title: 'Simulation: a washer on a string', run: 'Let go and time 10 swings', data: 'Data from the five trials',
  ctl: [{ key: 'L', label: 'Length of the string', head: 'String', opts: [[25, '25 cm'], [50, '50 cm'], [100, '100 cm']] },
    { key: 'w', label: 'Number of washers', head: 'Washers', opts: [[1, '1'], [2, '2'], [3, '3']] },
    { key: 'p', label: 'How far back it is pulled', head: 'Pulled back', opts: [[10, '10 cm'], [15, '15 cm']] }],
  out: [{ key: 't', head: 'Time for 10 swings', unit: 's' }],
  plan: [{ L: 25, w: 1, p: 10 }, { L: 50, w: 1, p: 10 }, { L: 100, w: 1, p: 10 }, { L: 50, w: 3, p: 10 }, { L: 50, w: 1, p: 15 }],
  calc(s){ const a = Math.asin(s.p / s.L), T = 2 * Math.PI * Math.sqrt(s.L / 100 / 9.8) * (1 + a * a / 16 + 11 * a ** 4 / 3072); return { t: String(Math.round(10 * T)) }; },
  scene(s, res, go, h){ const len = { 25: 46, 50: 80, 100: 122 }[s.L], a = Math.asin(s.p / s.L) * 180 / Math.PI, move = !!res && go && !calm(), dur = (2 * Math.sqrt(s.L / 25)).toFixed(1);
    let bob = ''; for (let i = 0; i < s.w; i++) bob += `<circle cx="0" cy="${len + i * 8}" r="7.5" fill="#b8c2c8" stroke="#10262d" stroke-width="1.5"/><circle cx="0" cy="${len + i * 8}" r="2.6" fill="#fff" stroke="#10262d" stroke-width="1"/>`;
    const arm = `<line x1="0" y1="0" x2="0" y2="${len}" stroke="currentColor" stroke-width="2"/>${bob}`, A = a.toFixed(1);
    const pend = move ? `<g transform="translate(130,16)"><g transform="rotate(${A})">${arm}<animateTransform attributeName="transform" type="rotate" values="${A};-${A};${A};-${A};${A}" dur="${dur}s" calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1" fill="freeze"/></g></g>` : `<g transform="translate(130,16) rotate(${A})">${arm}</g>`;
    return h.svg(360, 172, `A pendulum: ${s.w} metal washer${s.w > 1 ? 's' : ''} on a ${s.L}-centimeter string that hangs from a table, pulled back ${s.p} centimeters.${res ? ` It takes ${res.t} seconds to make 10 full swings.` : ''}`,
      `<rect x="40" y="4" width="180" height="12" rx="2" fill="#c9a56b" stroke="#10262d" stroke-width="1.5"/><line x1="130" y1="16" x2="130" y2="${16 + len + 26}" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/>${pend}`
      + h.T(292, 40, 'String', 'font-size="16" font-weight="700"') + h.T(292, 62, `${s.L} cm`, 'font-size="18"')
      + (res ? h.T(292, 100, '10 swings', 'font-size="16" font-weight="700"') + h.T(292, 126, `${res.t} s`, 'font-size="22" font-weight="700"') : h.T(292, 100, `pulled back`, 'font-size="15"') + h.T(292, 120, `${s.p} cm`, 'font-size="16"'))); }
};

// A marble rolls down a grooved ruler into a paper cup and pushes the cup along the floor.
SIMS.marble = {
  title: 'Simulation: a marble, a ramp and a cup', run: 'Release the marble', row: 'Test', data: 'Data from the six tests',
  ctl: [{ key: 'k', label: 'Marble', head: 'Marble', opts: [['glass', 'Glass (5 g)'], ['steel', 'Steel (16 g)']] },
    { key: 'h', label: 'Release height on the ramp', head: 'Height', opts: [[5, '5 cm'], [10, '10 cm'], [15, '15 cm']] }],
  out: [{ key: 'v', head: 'Speed at the bottom', unit: '' }, { key: 'd', head: 'Cup slid', unit: 'cm' }],
  plan: [{ k: 'glass', h: 5 }, { k: 'glass', h: 10 }, { k: 'glass', h: 15 }, { k: 'steel', h: 5 }, { k: 'steel', h: 10 }, { k: 'steel', h: 15 }],
  calc(s){ return { v: { 5: 'Slow', 10: 'Medium', 15: 'Fast' }[s.h], d: String({ glass: { 5: 6, 10: 13, 15: 19 }, steel: { 5: 18, 10: 37, 15: 55 } }[s.k][s.h]) }; },
  scene(s, res, go, h){ const top = { 5: 116, 10: 100, 15: 84 }[s.h], base = 138, x1 = 118, cx = 124, move = !!res && go && !calm(), dx = res ? +res.d * 3.4 : 0, col = s.k === 'glass' ? '#9fd0e6' : '#8a949a';
    const ball = `<circle r="6" fill="${col}" stroke="#10262d" stroke-width="1.5"/>`, cup = `<path d="M0 ${base - 22} L30 ${base - 19} L30 ${base - 3} L0 ${base} " fill="#fff" stroke="#b3402a" stroke-width="2.5" stroke-linejoin="round"/>`;
    const inCup = `<g transform="translate(17,${base - 9})">${ball}</g>`;
    const cupG = !res ? `<g transform="translate(${cx},0)">${cup}</g>`
      : move ? `<g transform="translate(${cx},0)">${cup}<g opacity="0">${inCup}<set attributeName="opacity" to="1" begin="0.7s"/></g><animateTransform attributeName="transform" type="translate" from="${cx} 0" to="${cx + dx} 0" begin="0.7s" dur="0.8s" calcMode="spline" keyTimes="0;1" keySplines="0 0 0.4 1" fill="freeze"/></g>`
      : `<g transform="translate(${cx + dx},0)">${cup}${inCup}</g>`;
    const roll = !res ? `<g transform="translate(22,${top - 7})">${ball}</g>` : move ? `<g>${ball}<animateMotion dur="0.7s" fill="freeze" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.5 0 1 1" path="M22,${top - 7} L${x1},${base - 7} L${cx + 17},${base - 9}"/><set attributeName="opacity" to="0" begin="0.7s"/></g>` : '';
    return h.svg(360, 172, `A ${s.k} marble at ${s.h} centimeters up a ramp made from a ruler. A paper cup lies on its side at the bottom.${res ? ` Speed at the bottom: ${res.v.toLowerCase()}. The cup slid ${res.d} centimeters.` : ''}`,
      `<polygon points="14,${top} 14,${base} ${x1},${base}" fill="#f1e3b5" stroke="#8a6a2f" stroke-width="2"/><line x1="6" y1="${base}" x2="354" y2="${base}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`
      + (res ? `<path d="M${cx} ${base - 22} L${cx + 30} ${base - 19} L${cx + 30} ${base - 3} L${cx} ${base}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 4" opacity="0.55"/><line x1="${cx}" y1="${base + 12}" x2="${cx + dx}" y2="${base + 12}" stroke="currentColor" stroke-width="2"/><line x1="${cx}" y1="${base + 7}" x2="${cx}" y2="${base + 17}" stroke="currentColor" stroke-width="2"/><line x1="${cx + dx}" y1="${base + 7}" x2="${cx + dx}" y2="${base + 17}" stroke="currentColor" stroke-width="2"/>` + h.T(Math.max(cx + dx / 2, 150), base + 31, `${res.d} cm`, 'font-size="16" font-weight="700"') : '')
      + cupG + roll + h.T(52, top - 22, `${s.h} cm`, 'font-size="16" font-weight="700"')
      + (res ? h.T(240, 28, `Cup slid ${res.d} cm`, 'font-size="20" font-weight="700"') + h.T(240, 50, `speed: ${res.v.toLowerCase()}`, 'font-size="16"') : h.T(240, 34, lab(this.ctl[0], s.k), 'font-size="17"'))); }
};

// Jagged chalk pieces and water shaken in a jar: a model of rocks tumbling in a river.
SIMS.rocks = {
  title: 'Simulation: chalk pieces shaken in a jar of water', run: 'Shake the jar', row: 'Jar', wrap: true, data: 'Data from the three jars',
  ctl: [{ key: 't', label: 'Time shaken', head: 'Time shaken', opts: [[1, '1 min'], [2, '2 min'], [3, '3 min'], [4, '4 min'], [5, '5 min']] }],
  out: [{ key: 'm', head: 'Pieces left', unit: 'g' }, { key: 'shape', head: 'Shape of pieces', unit: '' }, { key: 'dust', head: 'Bottom of the jar', unit: '' }],
  plan: [{ t: 1 }, { t: 3 }, { t: 5 }],
  calc(s){ const i = s.t - 1; return { m: String([96, 92, 88, 83, 79][i]), shape: ['Sharp edges', 'Edges a little worn', 'Edges partly worn', 'Edges mostly worn', 'Smooth and rounded'][i], dust: ['A little fine powder', 'A little fine powder', 'A thin layer of powder', 'A layer of powder', 'A thick layer of powder'][i] }; },
  scene(s, res, go, h){ const t = res ? s.t : 0, move = !!res && go && !calm(), size = 15 - t * 1.2, rx = [0, 0.5, 1.5, 3, 4.5, 7][t], dust = [0, 3, 4, 6, 9, 13][t];
    const at = [[150, 118], [176, 124], [202, 116], [162, 98], [190, 100], [214, 132], [140, 136], [182, 140]];
    const bits = at.map(([x, y], i) => `<rect x="${(x - size / 2).toFixed(1)}" y="${(y - size / 2 - dust * 0.6).toFixed(1)}" width="${size.toFixed(1)}" height="${(size * 0.8).toFixed(1)}" rx="${rx}" transform="rotate(${(i * 37) % 60 - 30} ${x} ${y})" fill="#fff" stroke="#10262d" stroke-width="1.5"/>`).join('');
    const jar = `<rect x="122" y="40" width="112" height="118" rx="12" fill="#d6ecf3" stroke="#0f4c5c" stroke-width="3"/><rect x="116" y="28" width="124" height="16" rx="4" fill="#0f4c5c"/>${dust ? `<rect x="125" y="${155 - dust}" width="106" height="${dust}" rx="3" fill="#f6f3e6" stroke="#8a949a" stroke-width="0.8"/>` : ''}${bits}`;
    return h.svg(360, 172, `A jar with a tight lid that holds water and 100 grams of jagged chalk pieces.${res ? ` After ${s.t} ${s.t === 1 ? 'minute' : 'minutes'} of shaking, ${res.m} grams of pieces are left. ${res.shape}. ${res.dust} on the bottom.` : ''}`,
      (move ? `<g>${jar}<animateTransform attributeName="transform" type="translate" values="0 0;-7 0;7 0;-7 0;7 0;-5 0;5 0;0 0" dur="1s" fill="freeze"/></g>` : `<g>${jar}</g>`)
      + h.T(58, 60, 'Shaken', 'font-size="16" font-weight="700"') + h.T(58, 84, res ? lab(this.ctl[0], s.t) : 'not yet', 'font-size="18"')
      + (res ? h.T(298, 60, 'Pieces left', 'font-size="16" font-weight="700"') + h.T(298, 86, `${res.m} g`, 'font-size="22" font-weight="700"') : h.T(298, 60, 'At the start', 'font-size="15" font-weight="700"') + h.T(298, 82, '100 g', 'font-size="18"') + h.T(298, 102, 'jagged pieces', 'font-size="14"'))); }
};

// Duckweed in a tub of pond water with no soil, by a sunny window or in a dark closet. Each tub starts with 20 plants.
SIMS.duck = {
  title: 'Simulation: duckweed in a tub of pond water', run: 'Count the plants', row: 'Count', wrap: true, data: 'Data from the two tubs',
  ctl: [{ key: 'p', label: 'Which tub', head: 'Tub', opts: [['sun', 'Tub 1 (sunny window)'], ['dark', 'Tub 2 (dark closet)']] },
    { key: 'd', label: 'Day of the count', head: 'Day', opts: [[7, 'Day 7'], [14, 'Day 14'], [21, 'Day 21']] }],
  out: [{ key: 'n', head: 'Plants', unit: '' }, { key: 'look', head: 'How they look', unit: '' }],
  plan: [{ p: 'sun', d: 7 }, { p: 'sun', d: 14 }, { p: 'sun', d: 21 }, { p: 'dark', d: 7 }, { p: 'dark', d: 14 }, { p: 'dark', d: 21 }],
  calc(s){ const i = s.d / 7 - 1; return s.p === 'sun' ? { n: String([45, 95, 210][i]), look: 'Green' } : { n: String([20, 14, 6][i]), look: ['Green', 'Turning yellow', 'Pale and falling apart'][i] }; },
  scene(s, res, go, h){ const sun = s.p === 'sun', n = res ? +res.n : 20, dots = Math.max(2, Math.round(n / 3.5)), move = !!res && go && !calm();
    const col = !res || res.look === 'Green' ? '#3fa46a' : res.look === 'Turning yellow' ? '#c9c95a' : '#e2e6b8'; let pl = '';
    for (let i = 0; i < dots; i++) { const x = 84 + (i * 53 + (i % 4) * 11) % 150, y = 62 + (i * 29 + (i % 3) * 7) % 78; pl += `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.6" transform="rotate(${(i * 41) % 90 - 45} ${x} ${y})" fill="${col}" stroke="#1d5c3a" stroke-width="0.9"/>`; }
    return h.svg(360, 172, `A clear tub of pond water with no soil, seen from above, ${sun ? 'by a sunny window' : 'in a dark closet'}. ${res ? `On day ${s.d} it holds ${res.n} duckweed plants. They look: ${res.look.toLowerCase()}.` : 'On day 0 it holds 20 duckweed plants.'}`,
      (sun ? `<circle cx="36" cy="32" r="15" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/>` : `<rect x="4" y="4" width="352" height="164" rx="10" fill="#10262d" opacity="0.5"/>`)
      + `<rect x="70" y="48" width="180" height="108" rx="16" fill="#bfe1ee" stroke="#0f4c5c" stroke-width="3"/><g${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.1s" dur="0.8s" fill="freeze"/>` : '>'}${pl}</g>`
      + h.T(160, 30, sun ? 'Tub 1: sunny window' : 'Tub 2: dark closet', `font-size="16" font-weight="700"${sun ? '' : ' fill="#fff"'}`)
      + h.T(304, 76, res ? `Day ${s.d}` : 'Day 0', `font-size="17" font-weight="700"${sun ? '' : ' fill="#fff"'}`) + h.T(304, 104, `${n}`, `font-size="24" font-weight="700"${sun ? '' : ' fill="#fff"'}`) + h.T(304, 124, 'plants', `font-size="15"${sun ? '' : ' fill="#fff"'}`)); }
};

// A black shoebox seen from above: a peephole on the left, a flap in the lid for lamp light, a ball on the back wall or
// around a corner, and a small mirror. Light travels in straight lines and reflects off the mirror (see the header).
SIMS.box = {
  title: 'Simulation: a ball in a dark box', run: 'Look through the peephole', row: 'Test', wrap: true, data: 'Data from the five tests',
  ctl: [{ key: 'f', label: 'Flap in the lid', head: 'Flap', opts: [['closed', 'Closed'], ['little', 'Open a little'], ['full', 'Fully open']] },
    { key: 'b', label: 'Where the ball is', head: 'Ball', opts: [['back', 'Back wall'], ['corner', 'Around a corner']] },
    { key: 'm', label: 'Mirror', head: 'Mirror', opts: [['none', 'None'], ['corner', 'At the corner, slanted']] }],
  out: [{ key: 'saw', head: 'What viewers saw', unit: '' }],
  plan: [{ f: 'closed', b: 'back', m: 'none' }, { f: 'little', b: 'back', m: 'none' }, { f: 'full', b: 'back', m: 'none' }, { f: 'full', b: 'corner', m: 'none' }, { f: 'full', b: 'corner', m: 'corner' }],
  calc(s){ const path = s.b === 'back' || s.m === 'corner'; return { saw: s.f === 'closed' ? 'Nothing, even after waiting five minutes' : !path ? 'No ball' : s.f === 'little' ? 'A dim ball' : 'A bright red ball' }; },
  scene(s, res, go, h){ const open = s.f !== 'closed', gap = { closed: 0, little: 5, full: 16 }[s.f], bx = s.b === 'back' ? 238 : 98, by = s.b === 'back' ? 126 : 62, path = s.b === 'back' || s.m === 'corner', move = !!res && go && !calm();
    const ray = (pts, w) => `<polyline points="${pts}" fill="none" stroke="#ffc93c" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.1s" dur="0.7s" fill="freeze"/></polyline>` : '/>'}`, w = s.f === 'full' ? 3.5 : 1.8;
    const words = !res ? [] : s.f === 'closed' ? ['nothing'] : !path ? ['no ball'] : s.f === 'little' ? ['a dim ball'] : ['a bright', 'red ball'];
    return h.svg(360, 172, `A black box seen from above. The viewer looks through a peephole on the left. The flap in the lid is ${lab(this.ctl[0], s.f).toLowerCase()}. The red ball is ${s.b === 'back' ? 'on the back wall, straight ahead of the peephole' : 'around a corner, behind an inside wall'}. ${s.m === 'corner' ? 'A slanted mirror stands at the corner.' : 'There is no mirror.'}${res ? ` Viewers saw: ${res.saw.toLowerCase()}.` : ''}`,
      `<rect x="62" y="36" width="188" height="116" fill="${s.f === 'closed' ? '#1c2b30' : s.f === 'little' ? '#3d5158' : '#6f878e'}"/><path d="M62 118 L62 36 L${170 - gap} 36 M${170 + gap} 36 L250 36 L250 152 L62 152 L62 134" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><line x1="62" y1="94" x2="160" y2="94" stroke="currentColor" stroke-width="4"/>`
      + `<circle cx="170" cy="16" r="9" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/>` + h.T(206, 21, 'lamp', 'font-size="14"')
      + (open && res ? ray(`170,26 ${bx},${by}`, w) + (path ? ray(s.b === 'back' ? `${bx},${by} 44,126` : `${bx},${by} 232,80 44,126`, w) : '') : '')
      + (s.m === 'corner' ? `<line x1="222" y1="68" x2="242" y2="92" stroke="#bfe1ee" stroke-width="5" stroke-linecap="round"/><line x1="222" y1="68" x2="242" y2="92" stroke="#fff" stroke-width="1.5"/>` : '')
      + `<circle cx="${bx}" cy="${by}" r="8" fill="${open ? (s.f === 'full' ? '#e0452f' : '#8f4a40') : 'none'}" stroke="${open ? '#10262d' : '#8a949a'}" stroke-width="1.5"${open ? '' : ' stroke-dasharray="3 3"'}/>`
      + `<path d="M14 126 Q30 112 46 126 Q30 140 14 126 Z" fill="#fff" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="126" r="5" fill="#10262d"/>` + h.T(30, 158, 'eye', 'font-size="14"')
      + h.T(304, 60, res ? 'Viewers saw' : 'Flap', 'font-size="15" font-weight="700"') + (res ? words.map((t, i) => h.T(304, 86 + i * 22, t, 'font-size="17" font-weight="700"')).join('') : h.T(304, 82, s.f === 'closed' ? 'closed' : s.f === 'little' ? 'open a little' : 'fully open', 'font-size="14"'))); }
};

// A bar magnet held above a pile of steel paper clips, with or without sheets of cardboard in between.
SIMS.magnet = {
  title: 'Simulation: a magnet above a pile of paper clips', run: 'Hold the magnet there', row: 'Test', data: 'Data from the six tests',
  ctl: [{ key: 'h', label: 'Height of the magnet above the clips', head: 'Height', opts: [[1, '1 cm'], [2, '2 cm'], [4, '4 cm'], [6, '6 cm']] },
    { key: 'c', label: 'Cardboard between the magnet and the clips', head: 'Cardboard', opts: [[0, 'None'], [1, '1 sheet'], [3, '3 sheets']] }],
  out: [{ key: 'n', head: 'Clips that jump up', unit: '' }],
  plan: [{ h: 1, c: 0 }, { h: 2, c: 0 }, { h: 4, c: 0 }, { h: 6, c: 0 }, { h: 1, c: 1 }, { h: 1, c: 3 }],
  calc(s){ return { n: String({ 1: 9, 2: 5, 4: 1, 6: 0 }[s.h]) }; },
  scene(s, res, go, h){ const gapPx = { 1: 22, 2: 36, 4: 60, 6: 84 }[s.h], floor = 150, top = floor - 10 - gapPx, n = res ? +res.n : 0, move = !!res && go && !calm();
    const clip = (x, y, r) => `<rect x="${x - 9}" y="${y - 3.5}" width="18" height="7" rx="3.5" transform="rotate(${r} ${x} ${y})" fill="none" stroke="#5b6b73" stroke-width="2"/>`; let pile = '', up = '';
    for (let i = 0; i < 12 - n; i++) pile += clip(134 + (i * 23) % 96, floor - 6 - (i % 3) * 3, (i * 47) % 50 - 25);
    for (let i = 0; i < n; i++) up += clip(140 + i * 10.5, top + 6 + s.c * 3 + (i % 2) * 5, 80 + (i * 31) % 20);
    let card = ''; for (let i = 0; i < s.c; i++) card += `<rect x="96" y="${top + 0.6 + i * 3}" width="170" height="2.4" fill="#c9a56b" stroke="#8a6a2f" stroke-width="0.5"/>`;
    return h.svg(360, 172, `A bar magnet held ${s.h} ${s.h === 1 ? 'centimeter' : 'centimeters'} above a pile of steel paper clips${s.c ? `, with ${s.c} ${s.c === 1 ? 'sheet' : 'sheets'} of cardboard in between` : ''}.${res ? ` ${res.n} ${res.n === '1' ? 'clip jumps' : 'clips jump'} up to the magnet.` : ''}`,
      `<line x1="60" y1="${floor}" x2="300" y2="${floor}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>${pile}<rect x="120" y="${top - 16}" width="62" height="16" fill="#e0452f" stroke="#10262d" stroke-width="1.5"/><rect x="182" y="${top - 16}" width="62" height="16" fill="#2f6fd0" stroke="#10262d" stroke-width="1.5"/>` + h.T(151, top - 4, 'N', 'font-size="13" font-weight="700" fill="#fff"') + h.T(213, top - 4, 'S', 'font-size="13" font-weight="700" fill="#fff"')
      + card + (n ? `<g${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.15s" dur="0.5s" fill="freeze"/>` : '>'}${up}</g>` : '')
      + `<line x1="278" y1="${top}" x2="278" y2="${floor - 10}" stroke="currentColor" stroke-width="1.5"/><line x1="272" y1="${top}" x2="284" y2="${top}" stroke="currentColor" stroke-width="1.5"/><line x1="272" y1="${floor - 10}" x2="284" y2="${floor - 10}" stroke="currentColor" stroke-width="1.5"/>` + h.T(312, (top + floor) / 2, `${s.h} cm`, 'font-size="16" font-weight="700"')
      + (res ? h.T(52, 40, `${res.n}`, 'font-size="26" font-weight="700"') + h.T(52, 60, res.n === '1' ? 'clip' : 'clips', 'font-size="15"') + h.T(52, 78, 'jumped up', 'font-size="14"') : '')); }
};

// Three spoons of the same size stand in one cup of hot water. A bead is stuck to each handle with a dab of butter.
SIMS.spoon = {
  title: 'Simulation: a spoon in a cup of hot water', run: 'Pour in the hot water', row: 'Spoon', wrap: true, data: 'Three spoons in hot water',
  ctl: [{ key: 'k', label: 'What the spoon is made of', head: 'Made of', opts: [['steel', 'Steel'], ['wood', 'Wood'], ['plastic', 'Plastic']] }],
  out: [{ key: 'a', head: 'Bead slid off, first test', unit: '' }, { key: 'b', head: 'Bead slid off, second test', unit: '' }, { key: 't', head: 'Handle after 5 minutes', unit: '°C' }],
  plan: [{ k: 'steel' }, { k: 'wood' }, { k: 'plastic' }],
  calc(s){ return s.k === 'steel' ? { a: 'After 3 min 10 s', b: 'After 2 min 50 s', t: '38' } : { a: 'Still on after 10 min', b: 'Still on after 10 min', t: s.k === 'wood' ? '23' : '24' }; },
  scene(s, res, go, h){ const col = { steel: '#b8c2c8', wood: '#c9a56b', plastic: '#f4f1e8' }[s.k], off = !!res && s.k === 'steel', move = !!res && go && !calm();
    const bead = off ? `<circle cx="196" cy="104" r="6" fill="#e0452f" stroke="#10262d" stroke-width="1.5">${move ? `<animate attributeName="cy" from="52" to="104" begin="0.3s" dur="0.9s" fill="freeze"/>` : ''}</circle>` : `<circle cx="196" cy="52" r="6" fill="#e0452f" stroke="#10262d" stroke-width="1.5"/>`;
    return h.svg(360, 172, `A ${s.k} spoon stands in a cup${res ? ' of hot water' : ''}. A bead is stuck to its handle with butter, 10 centimeters from the bowl of the spoon.${res ? (off ? ' The bead slid off after about 3 minutes. After 5 minutes the handle is at 38 degrees Celsius.' : ` The bead is still on after 10 minutes. After 5 minutes the handle is at ${res.t} degrees Celsius.`) : ''}`,
      `<path d="M150 96 L156 152 L224 152 L230 96 Z" fill="${res ? '#f6c9a8' : '#eef5f7'}" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/><rect x="183" y="22" width="12" height="108" rx="5" fill="${col}" stroke="#10262d" stroke-width="1.5"/><ellipse cx="189" cy="136" rx="13" ry="10" fill="${col}" stroke="#10262d" stroke-width="1.5"/>${bead}`
      + (res ? [166, 189, 212].map((x, i) => `<path d="M${x} 88 q5 -7 0 -14 q-5 -7 0 -14" fill="none" stroke="#8a949a" stroke-width="1.5" opacity="0.7"/>`).join('') : '')
      + h.T(70, 60, 'Spoon', 'font-size="16" font-weight="700"') + h.T(70, 84, lab(this.ctl[0], s.k).toLowerCase(), 'font-size="18"') + h.T(70, 112, res ? 'hot water' : 'empty cup', 'font-size="14"')
      + (res ? h.T(292, 50, 'Handle', 'font-size="16" font-weight="700"') + h.T(292, 78, `${res.t}°C`, 'font-size="22" font-weight="700"') + h.T(292, 100, 'after 5 min', 'font-size="14"') + h.T(292, 126, off ? 'bead slid off' : 'bead still on', 'font-size="14"') : h.T(292, 60, 'Room', 'font-size="16" font-weight="700"') + h.T(292, 84, '22°C', 'font-size="18"'))); }
};

// One corner of a parking lot in a storm, before and after a rain garden was built between the lot and the storm drain.
SIMS.garden = {
  title: 'Simulation: a storm over one corner of the parking lot', run: 'Let it rain', row: 'Storm', wrap: true, data: 'Runoff from one corner of the parking lot',
  ctl: [{ key: 'g', label: 'The corner of the lot', head: 'Rain garden', opts: [['no', 'Before the garden'], ['yes', 'After the garden']] },
    { key: 'r', label: 'Rain that falls', head: 'Rain', opts: [[2, '2 cm'], [3, '3 cm']] }],
  out: [{ key: 'w', head: 'Water at the storm drain', unit: 'L' }, { key: 'look', head: 'How the water looked', unit: '' }],
  plan: [{ g: 'no', r: 2 }, { g: 'no', r: 3 }, { g: 'yes', r: 2 }, { g: 'yes', r: 3 }],
  calc(s){ return s.g === 'no' ? { w: s.r === 2 ? '900' : '1,400', look: 'Brown, with an oily shine' } : { w: s.r === 2 ? '150' : '300', look: 'Mostly clear' }; },
  scene(s, res, go, h){ const yes = s.g === 'yes', move = !!res && go && !calm(), wide = res ? Math.max(2, +res.w.replace(',', '') / 160) : 0, col = yes ? '#7fc4de' : '#8a6a3a'; let rain = '';
    if (res) for (let i = 0; i < (s.r === 2 ? 9 : 14); i++) { const x = 20 + (i * 67) % 250, y = 24 + (i * 29) % 30; rain += `<line x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + 11}" stroke="#4a90b8" stroke-width="2" stroke-linecap="round"/>`; }
    return h.svg(360, 172, `One corner of a parking lot, a storm drain and ${yes ? 'a rain garden with plants between them' : 'bare ground between them'}.${res ? ` ${s.r} centimeters of rain fall. ${res.w} liters of water reach the storm drain. The water is ${res.look.toLowerCase()}.` : ''}`,
      `<rect x="8" y="14" width="344" height="52" rx="8" fill="${res ? '#c9d3d8' : '#e6eef1'}"/>${rain}<polygon points="8,118 150,118 150,150 8,150" fill="#8a949a" stroke="#10262d" stroke-width="1.5"/>` + h.T(78, 139, 'parking lot', 'font-size="14" fill="#fff"')
      + (yes ? `<path d="M150 118 Q205 150 262 118 L262 150 L150 150 Z" fill="#7a5a36" stroke="#10262d" stroke-width="1.5"/>${[166, 186, 206, 226, 246].map((x, i) => `<path d="M${x} ${124 + (i === 2 ? 8 : i % 2 ? 5 : 1)} q-5 -14 -9 -18 M${x} ${124 + (i === 2 ? 8 : i % 2 ? 5 : 1)} q0 -16 2 -22 M${x} ${124 + (i === 2 ? 8 : i % 2 ? 5 : 1)} q6 -12 10 -16" fill="none" stroke="#2e8b57" stroke-width="2.4" stroke-linecap="round"/>`).join('')}` + (res ? `<path d="M158 124 Q205 146 254 124" fill="none" stroke="#7fc4de" stroke-width="5" stroke-linecap="round" opacity="0.9"/>` : '') : `<rect x="150" y="118" width="112" height="32" fill="#b9a988" stroke="#10262d" stroke-width="1.5"/>`)
      + `<rect x="262" y="118" width="46" height="32" fill="#5b6b73" stroke="#10262d" stroke-width="1.5"/>${[272, 281, 290, 299].map(x => `<line x1="${x}" y1="121" x2="${x}" y2="132" stroke="#10262d" stroke-width="3"/>`).join('')}` + h.T(285, 166, 'storm drain', 'font-size="14"') + (yes ? h.T(206, 166, 'rain garden', 'font-size="14"') : '')
      + (res ? `<line x1="${yes ? 250 : 40}" y1="114" x2="270" y2="114" stroke="${col}" stroke-width="${wide.toFixed(1)}" stroke-linecap="round"${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.2s" dur="0.8s" fill="freeze"/></line>` : '/>'}` + h.T(180, 92, `${res.w} L reach the drain`, 'font-size="18" font-weight="700"') : h.T(180, 92, 'no rain yet', 'font-size="15"'))); }
};

// The shadow of a flagpole marked through one sunny October day, seen from above with north at the top.
SIMS.shadow = {
  title: 'Simulation: the flagpole shadow through one day', run: 'Mark the tip of the shadow', row: 'Mark', data: 'Data from one day in October',
  ctl: [{ key: 't', label: 'Time of day', head: 'Time', opts: [[8, '8:00 a.m.'], [10, '10:00 a.m.'], [13, '1:00 p.m.'], [15, '3:00 p.m.'], [17, '5:00 p.m.']] }],
  out: [{ key: 'len', head: 'Length of shadow', unit: 'm' }, { key: 'dir', head: 'Shadow points toward', unit: '' }],
  plan: [{ t: 8 }, { t: 10 }, { t: 13 }, { t: 15 }, { t: 17 }],
  calc(s){ const r = { 8: [14, 'West'], 10: [8, 'Northwest'], 13: [6, 'North'], 15: [9, 'Northeast'], 17: [16, 'East'] }[s.t]; return { len: String(r[0]), dir: r[1] }; },
  scene(s, res, go, h){ const cx = 150, cy = 100, r = res ? { 8: [14, 180], 10: [8, 225], 13: [6, 270], 15: [9, 315], 17: [16, 0] }[s.t] : null, move = !!res && go && !calm();
    let sh = ''; if (r) { const a = r[1] * Math.PI / 180, L = r[0] * 4.2, x2 = (cx + L * Math.cos(a)).toFixed(1), y2 = (cy + L * Math.sin(a)).toFixed(1), sx = (cx - 74 * Math.cos(a)).toFixed(1), sy = (cy - 74 * Math.sin(a) * 0.9).toFixed(1);
      sh = `<circle cx="${sx}" cy="${sy}" r="11" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/><line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#10262d" stroke-width="7" stroke-linecap="round" opacity="0.55"${move ? `><animate attributeName="opacity" from="0" to="0.55" begin="0.1s" dur="0.6s" fill="freeze"/></line>` : '/>'}<circle cx="${x2}" cy="${y2}" r="4" fill="#fff" stroke="#10262d" stroke-width="1.5"/>`; }
    return h.svg(360, 172, `A flagpole seen from above, with north at the top of the picture.${res ? ` At ${lab(this.ctl[0], s.t)} the shadow is ${res.len} meters long and points toward the ${res.dir.toLowerCase()}. The Sun is on the opposite side.` : ''}`,
      `<circle cx="${cx}" cy="${cy}" r="70" fill="#dff0e3" stroke="#0f4c5c" stroke-width="1.5"/>` + h.T(cx, 26, 'N', 'font-size="15" font-weight="700"') + h.T(cx, 186 - 16, 'S', 'font-size="15" font-weight="700"') + h.T(cx - 82, cy + 5, 'W', 'font-size="15" font-weight="700"') + h.T(cx + 82, cy + 5, 'E', 'font-size="15" font-weight="700"')
      + sh + `<circle cx="${cx}" cy="${cy}" r="5" fill="#b3402a" stroke="#10262d" stroke-width="1.5"/>`
      + h.T(298, 50, res ? lab(this.ctl[0], s.t) : 'Flagpole', 'font-size="15" font-weight="700"') + (res ? h.T(298, 82, `${res.len} m`, 'font-size="22" font-weight="700"') + h.T(298, 104, 'shadow points', 'font-size="14"') + h.T(298, 122, res.dir.toLowerCase(), 'font-size="16" font-weight="700"') : h.T(298, 72, 'seen from above', 'font-size="14"'))); }
};

// Two bins of lunchroom scraps: Bin A has red wiggler worms, Bin B has none. 300 grams are buried in each bin every Monday.
SIMS.worm = {
  title: 'Simulation: scraps in two bins', run: 'Dig up what is left', row: 'Check', data: 'Two bins of lunchroom scraps (300 grams buried in each bin every week)', cap: 'My data (300 grams buried each week)',
  ctl: [{ key: 'b', label: 'Which bin', head: 'Bin', opts: [['A', 'A (worms)'], ['B', 'B (no worms)']] },
    { key: 'w', label: 'Week', head: 'Week', opts: [[1, '1'], [2, '2'], [3, '3'], [4, '4']] }],
  out: [{ key: 'left', head: 'Scraps left a week later', unit: 'g' }],
  plan: [{ b: 'A', w: 1 }, { b: 'A', w: 2 }, { b: 'A', w: 3 }, { b: 'A', w: 4 }, { b: 'B', w: 1 }, { b: 'B', w: 2 }, { b: 'B', w: 3 }, { b: 'B', w: 4 }],
  calc(s){ return { left: String({ A: [60, 45, 30, 30], B: [270, 255, 250, 240] }[s.b][s.w - 1]) }; },
  scene(s, res, go, h){ const A = s.b === 'A', left = res ? +res.left : 300, bits = Math.round(left / 25), move = !!res && go && !calm(); let sc = '', worms = '';
    for (let i = 0; i < bits; i++) { const x = 84 + (i * 43) % 150, y = 112 + (i * 17) % 28; sc += `<ellipse cx="${x}" cy="${y}" rx="9" ry="6" transform="rotate(${(i * 53) % 60 - 30} ${x} ${y})" fill="${['#e98b3a', '#9ccc65', '#d9534f'][i % 3]}" stroke="#10262d" stroke-width="1"/>`; }
    if (A) for (let i = 0; i < 5; i++) { const x = 92 + i * 34, y = 96 + (i % 2) * 44; worms += `<path d="M${x} ${y} q6 -7 12 0 t12 0" fill="none" stroke="#c0564b" stroke-width="3.5" stroke-linecap="round"/>`; }
    return h.svg(360, 172, `Bin ${s.b}, ${A ? 'with worms' : 'with no worms'}. 300 grams of fruit and vegetable scraps were buried in it on Monday of week ${s.w}.${res ? ` One week later, ${res.left} grams of scraps are left.` : ''}`,
      `<path d="M66 74 L74 156 L246 156 L254 74 Z" fill="${A && res ? '#5a4632' : '#8a7a62'}" stroke="#10262d" stroke-width="2.5" stroke-linejoin="round"/><rect x="58" y="62" width="204" height="14" rx="4" fill="#0f4c5c"/>${[100, 140, 180, 220].map(x => `<circle cx="${x}" cy="69" r="2.5" fill="#eaf3f4"/>`).join('')}<g${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.1s" dur="0.7s" fill="freeze"/>` : '>'}${sc}</g>${worms}`
      + h.T(160, 28, `Bin ${s.b}: ${A ? 'worms' : 'no worms'}`, 'font-size="16" font-weight="700"') + h.T(160, 48, `week ${s.w}`, 'font-size="15"')
      + h.T(306, 96, res ? 'Scraps left' : 'Buried', 'font-size="15" font-weight="700"') + h.T(306, 124, `${left} g`, 'font-size="22" font-weight="700"')); }
};

// ----- Ohio stand-alone questions -----
// A cart on a smooth, level track is pushed with a steady net force for 1 second: speed gained = force / mass (see the header).
SIMS.push = {
  title: 'Simulation: pushing a cart for 1 second', run: 'Push for 1 second', data: 'Data from the five trials',
  ctl: [{ key: 'f', label: 'Force of the push', head: 'Force', opts: [[2, '2 N'], [4, '4 N'], [8, '8 N']] },
    { key: 'm', label: 'Mass of the cart', head: 'Mass', opts: [[1, '1 kg'], [2, '2 kg'], [4, '4 kg']] }],
  out: [{ key: 'v', head: 'Speed after the push', unit: 'm/s' }],
  plan: [{ f: 2, m: 1 }, { f: 4, m: 1 }, { f: 8, m: 1 }, { f: 4, m: 2 }, { f: 4, m: 4 }],
  calc(s){ return { v: String(s.f / s.m) }; },
  scene(s, res, go, h){ const base = 128, x0 = 96, v = res ? +res.v : 0, dx = res ? 40 + v * 18 : 0, move = !!res && go && !calm(), aw = 16 + s.f * 6;
    let blocks = ''; for (let i = 0; i < s.m; i++) blocks += `<rect x="${-20 + (i % 2) * 20}" y="${-34 - Math.floor(i / 2) * 15}" width="19" height="14" rx="2" fill="#c9a56b" stroke="#10262d" stroke-width="1.2"/>`;
    const cart = `<rect x="-24" y="-19" width="48" height="12" rx="2" fill="#0f4c5c" stroke="#eaf3f4" stroke-width="1"/>${blocks}<circle cx="-13" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/><circle cx="13" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/>`;
    return h.svg(360, 172, `A cart with a mass of ${s.m} ${s.m === 1 ? 'kilogram' : 'kilograms'} on a smooth, level track. An arrow shows a push of ${s.f} newtons.${res ? ` After a push of 1 second the cart moves at ${res.v} meters per second.` : ''}`,
      `<line x1="8" y1="${base}" x2="352" y2="${base}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="${x0 - 30 - aw}" y1="${base - 14}" x2="${x0 - 32}" y2="${base - 14}" stroke="#b3402a" stroke-width="5"/><polygon points="${x0 - 26},${base - 14} ${x0 - 37},${base - 21} ${x0 - 37},${base - 7}" fill="#b3402a"/>` + h.T(x0 - 34 - aw / 2, base - 26, `${s.f} N`, 'font-size="15" font-weight="700" fill="#b3402a"')
      + (move ? `<g transform="translate(${x0},${base})">${cart}<animateTransform attributeName="transform" type="translate" from="${x0} ${base}" to="${x0 + dx} ${base}" dur="${(1.3 - v * 0.1).toFixed(2)}s" calcMode="spline" keyTimes="0;1" keySplines="0.5 0 1 1" fill="freeze"/></g>` : `<g transform="translate(${x0 + dx},${base})">${cart}</g>`)
      + h.T(180, 30, res ? `Speed after the push: ${res.v} m/s` : `${s.m} kg cart, at rest`, `font-size="${res ? 19 : 16}" font-weight="700"`) + h.T(180, 156, 'smooth, level track', 'font-size="14"')); }
};
// The pea plant cross model (SIMS.cross) with a caption that stands alone and three planned crosses.
SIMS.peas = { ...SIMS.cross, cap: 'My data (200 offspring from each cross)', data: 'Data from three crosses (200 offspring each)', plan: [{ a: 'Tt', b: 'Tt' }, { a: 'Tt', b: 'tt' }, { a: 'TT', b: 'tt' }] };

// ----- The shared grade 6 to 8 sets -----
// An electromagnet: insulated wire wound on an iron nail and joined to batteries. Strength grows with turns and with current.
SIMS.coil = {
  title: 'Simulation: a nail electromagnet', run: 'Lift paper clips (3 tries)', row: 'Test', wrap: true, data: 'Data from the five tests',
  ctl: [{ key: 'n', label: 'Turns of wire on the nail', head: 'Turns of wire', opts: [[20, '20'], [40, '40'], [60, '60']] },
    { key: 'b', label: 'Batteries', head: 'Batteries', opts: [[0, '0 (wire disconnected)'], [1, '1'], [2, '2']] }],
  out: [{ key: 'c', head: 'Paper clips lifted (average of 3 tries)', unit: '' }],
  plan: [{ n: 20, b: 1 }, { n: 40, b: 1 }, { n: 60, b: 1 }, { n: 40, b: 2 }, { n: 40, b: 0 }],
  calc(s){ return { c: String(Math.round(s.n * s.b * 0.217)) }; },
  scene(s, res, go, h){ const n = res ? +res.c : 0, loops = s.n / 5, move = !!res && go && !calm(); let coil = '', clips = '', bat = '';
    for (let i = 0; i < loops; i++) coil += `<ellipse cx="${112 + i * (120 / loops)}" cy="62" rx="3.2" ry="13" fill="none" stroke="#b3402a" stroke-width="2"/>`;
    for (let i = 0; i < Math.min(n, 26); i++) clips += `<rect x="${248 + (i % 6) * 8 - 3}" y="${72 + Math.floor(i / 6) * 12}" width="6" height="14" rx="3" fill="none" stroke="#5b6b73" stroke-width="1.8"/>`;
    for (let i = 0; i < s.b; i++) bat += `<rect x="${130 + i * 52}" y="122" width="44" height="20" rx="3" fill="#ffc93c" stroke="#10262d" stroke-width="1.5"/><rect x="${174 + i * 52}" y="128" width="5" height="8" fill="#10262d"/>` + h.T(152 + i * 52, 137, '+   −', 'font-size="13" font-weight="700"');
    return h.svg(360, 172, `An iron nail wrapped with ${s.n} turns of wire, ${s.b === 0 ? 'with the wire disconnected' : `joined to ${s.b} ${s.b === 1 ? 'battery' : 'batteries'}`}.${res ? ` On average the nail lifts ${res.c} paper clips.` : ''}`,
      `<rect x="96" y="56" width="160" height="12" rx="3" fill="#9aa6ad" stroke="#10262d" stroke-width="1.5"/><rect x="88" y="50" width="9" height="24" rx="2" fill="#9aa6ad" stroke="#10262d" stroke-width="1.5"/>${coil}`
      + (s.b ? `<path d="M110 76 L110 132 L130 132 M${130 + s.b * 52 - 3} 132 L230 132 L230 76" fill="none" stroke="#b3402a" stroke-width="2"/>` : `<path d="M110 76 L110 120 M230 76 L230 120" fill="none" stroke="#b3402a" stroke-width="2"/>` + h.T(174, 140, 'wire disconnected', 'font-size="14"')) + bat
      + (n ? `<g${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.15s" dur="0.6s" fill="freeze"/>` : '>'}${clips}</g>` : '')
      + h.T(60, 30, `${s.n} turns`, 'font-size="16" font-weight="700"') + (res ? h.T(306, 34, `${res.c}`, 'font-size="26" font-weight="700"') + h.T(306, 54, res.c === '1' ? 'clip lifted' : 'clips lifted', 'font-size="14"') : '')); }
};
// A cart with a fan on a smooth, level track: acceleration = net force / mass.
SIMS.fancart = {
  title: 'Simulation: a fan cart on a level track', run: 'Switch on and measure', wrap: true, data: 'Data from the five trials',
  ctl: [{ key: 'f', label: 'Force from the fan or fans', head: 'Force', opts: [[2, '2 N forward'], [4, '4 N forward'], [0, '2 N forward and 2 N backward']] },
    { key: 'm', label: 'Mass of the cart', head: 'Mass', opts: [[0.5, '0.5 kg'], [1, '1.0 kg']] }],
  out: [{ key: 'a', head: 'Acceleration', unit: 'm/s each second' }],
  plan: [{ f: 2, m: 0.5 }, { f: 4, m: 0.5 }, { f: 2, m: 1 }, { f: 4, m: 1 }, { f: 0, m: 0.5 }],
  calc(s){ return { a: s.f === 0 ? '0 (the cart stays at rest)' : String(s.f / s.m) }; },
  scene(s, res, go, h){ const base = 126, x0 = 110, a = s.f / s.m, dx = res ? a * 22 : 0, move = !!res && go && !calm() && a > 0;
    const arrow = (x, dir, n) => `<line x1="${x}" y1="-40" x2="${x + dir * (10 + n * 6)}" y2="-40" stroke="#b3402a" stroke-width="4"/><polygon points="${x + dir * (18 + n * 6)},-40 ${x + dir * (9 + n * 6)},-46 ${x + dir * (9 + n * 6)},-34" fill="#b3402a"/>`;
    const cart = `<rect x="-26" y="-19" width="52" height="12" rx="2" fill="#0f4c5c" stroke="#eaf3f4" stroke-width="1"/>${s.m === 1 ? `<rect x="-22" y="-30" width="20" height="11" rx="2" fill="#8a949a" stroke="#10262d" stroke-width="1.2"/><rect x="2" y="-30" width="20" height="11" rx="2" fill="#8a949a" stroke="#10262d" stroke-width="1.2"/>` : ''}<circle cx="-14" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/><circle cx="14" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/>`
      + (s.f === 0 ? arrow(6, 1, 2) + arrow(-6, -1, 2) : arrow(0, 1, s.f));
    return h.svg(360, 172, `A cart with a mass of ${s.m === 1 ? '1.0 kilogram' : '0.5 kilogram'} on a smooth, level track. ${s.f === 0 ? 'Two fans push on it with 2 newtons each, one forward and one backward.' : `A fan pushes it forward with ${s.f} newtons.`}${res ? (a ? ` The acceleration is ${res.a} meters per second each second.` : ' The cart stays at rest.') : ''}`,
      `<line x1="8" y1="${base}" x2="352" y2="${base}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`
      + (move ? `<g transform="translate(${x0},${base})">${cart}<animateTransform attributeName="transform" type="translate" from="${x0} ${base}" to="${x0 + dx} ${base}" dur="${(1.5 - a * 0.1).toFixed(2)}s" calcMode="spline" keyTimes="0;1" keySplines="0.6 0 1 1" fill="freeze"/></g>` : `<g transform="translate(${x0 + dx},${base})">${cart}</g>`)
      + h.T(180, 28, res ? (a ? `Acceleration: ${res.a} m/s each second` : 'The cart stays at rest') : `${s.m === 1 ? '1.0' : '0.5'} kg cart, at rest`, `font-size="${res ? 17 : 16}" font-weight="700"`) + h.T(180, 156, 'smooth, level track', 'font-size="14"')); }
};
// The same small heater runs for 3 minutes in a beaker of water or cooking oil. Every liquid starts at 20 degrees Celsius.
SIMS.heater = {
  title: 'Simulation: the same heater in different liquids', run: 'Heat for 3 minutes', row: 'Sample', data: 'Heating four samples for 3 minutes',
  ctl: [{ key: 'k', label: 'Liquid', head: 'Liquid', opts: [['water', 'Water'], ['oil', 'Cooking oil']] },
    { key: 'm', label: 'Mass of the liquid', head: 'Mass', opts: [[100, '100 g'], [200, '200 g'], [400, '400 g']] }],
  out: [{ key: 'r', head: 'Rise in temperature after 3 minutes', unit: '°C' }],
  plan: [{ k: 'water', m: 100 }, { k: 'water', m: 200 }, { k: 'water', m: 400 }, { k: 'oil', m: 200 }],
  calc(s){ return { r: String(Math.round(5021 / (s.m * (s.k === 'water' ? 4.184 : 2.092)) * 10) / 10) }; },
  scene(s, res, go, h){ const lvl = { 100: 30, 200: 50, 400: 80 }[s.m], col = s.k === 'water' ? '#9fd0e6' : '#f2d675', T = res ? 20 + +res.r : 20, move = !!res && go && !calm();
    return h.svg(360, 172, `A beaker with ${s.m} grams of ${s.k === 'water' ? 'water' : 'cooking oil'} at 20 degrees Celsius and a small electric heater in it.${res ? ` After 3 minutes the temperature has risen ${res.r} degrees, to ${T} degrees Celsius.` : ''}`,
      `<rect x="132" y="${150 - lvl}" width="96" height="${lvl}" fill="${col}"/><path d="M130 50 L130 152 L230 152 L230 50" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/><rect x="172" y="36" width="8" height="${110 - 4}" fill="#5b6b73"/><rect x="166" y="128" width="20" height="16" rx="3" fill="${res ? '#e0452f' : '#8a949a'}" stroke="#10262d" stroke-width="1.5">${move ? `<animate attributeName="fill" values="#8a949a;#e0452f" dur="0.8s" fill="freeze"/>` : ''}</rect>`
      + `<rect x="204" y="30" width="7" height="112" rx="3.5" fill="#fff" stroke="#10262d" stroke-width="1.2"/><rect x="205.5" y="${140 - 20 - (T - 20) * 2.6}" width="4" height="${20 + (T - 20) * 2.6}" fill="#e0452f"/>`
      + h.T(60, 60, s.k === 'water' ? 'Water' : 'Cooking oil', 'font-size="16" font-weight="700"') + h.T(60, 84, `${s.m} g`, 'font-size="18"') + h.T(60, 108, 'starts at 20°C', 'font-size="14"')
      + (res ? h.T(298, 56, 'Rise', 'font-size="16" font-weight="700"') + h.T(298, 84, `${res.r}°C`, 'font-size="22" font-weight="700"') + h.T(298, 106, `now ${T}°C`, 'font-size="14"') : h.T(298, 70, 'heater off', 'font-size="14"'))); }
};
// 500 grams of dry sand in a capped tube one meter long. Each flip lets the sand fall the length of the tube.
SIMS.tube = {
  title: 'Simulation: the falling sand tube', run: 'Read the thermometer', row: 'Reading', wrap: true, data: 'Temperature of the sand (both tubes start at 21.0 °C)', cap: 'My data (both tubes start at 21.0 °C)',
  ctl: [{ key: 'k', label: 'Which tube', head: 'Tube', opts: [['flip', 'Flipped tube'], ['rest', 'Tube on the table']] },
    { key: 'n', label: 'When the reading is taken', head: 'After', opts: [[50, '50 flips'], [100, '100 flips'], [150, '150 flips'], [200, '200 flips']] }],
  out: [{ key: 't', head: 'Sand temperature', unit: '°C' }],
  plan: [{ k: 'flip', n: 50 }, { k: 'flip', n: 100 }, { k: 'flip', n: 200 }, { k: 'rest', n: 50 }, { k: 'rest', n: 100 }, { k: 'rest', n: 200 }],
  calc(s){ return { t: (21 + (s.k === 'flip' ? s.n / 100 : 0)).toFixed(1) }; },
  scene(s, res, go, h){ const flip = s.k === 'flip', move = !!res && go && !calm() && flip;
    const tube = flip ? `<g>${move ? `<animateTransform attributeName="transform" type="rotate" values="0 150 86;180 150 86;360 150 86" dur="1.1s" fill="freeze"/>` : ''}<rect x="138" y="22" width="24" height="128" rx="4" fill="#e8d9b5" stroke="#8a6a2f" stroke-width="2"/><rect x="141" y="112" width="18" height="35" fill="#d9b36a"/><rect x="134" y="16" width="32" height="9" rx="2" fill="#5b6b73"/><rect x="134" y="147" width="32" height="9" rx="2" fill="#5b6b73"/></g>` + `<path d="M186 60 q22 26 0 52" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="186,112 196,108 188,100" fill="currentColor"/>`
      : `<line x1="60" y1="140" x2="250" y2="140" stroke="currentColor" stroke-width="3"/><rect x="86" y="114" width="128" height="24" rx="4" fill="#e8d9b5" stroke="#8a6a2f" stroke-width="2"/><rect x="90" y="126" width="120" height="10" fill="#d9b36a"/><rect x="80" y="110" width="9" height="32" rx="2" fill="#5b6b73"/><rect x="211" y="110" width="9" height="32" rx="2" fill="#5b6b73"/>` + h.T(150, 160, 'resting on the table', 'font-size="14"');
    return h.svg(360, 172, `A capped cardboard tube one meter long with 500 grams of dry sand. ${flip ? 'Two students flip it over again and again.' : 'This tube rests on the table the whole time.'}${res ? (flip ? ` After ${s.n} flips the sand is at ${res.t} degrees Celsius.` : ` After the other tube has been flipped ${s.n} times, the sand in this tube is at ${res.t} degrees Celsius.`) : ''}`,
      tube + h.T(60, 40, flip ? 'Flipped tube' : 'Tube on table', 'font-size="15" font-weight="700"') + h.T(60, 62, 'start: 21.0°C', 'font-size="14"')
      + (res ? h.T(296, 50, `After ${s.n} flips`, 'font-size="15" font-weight="700"') + h.T(296, 80, `${res.t}°C`, 'font-size="22" font-weight="700"') : '')); }
};
// Four sealed test tubes of green indicator water (blue = little carbon dioxide, yellow = a lot), with or without a water plant, in light or dark.
SIMS.elodea = {
  title: 'Simulation: a sealed tube of indicator water', run: 'Wait 24 hours', row: 'Tube', data: 'Data from the four tubes',
  ctl: [{ key: 'p', label: 'Sprig of the water plant in the tube', head: 'Plant', opts: [['yes', 'Yes'], ['no', 'No']] },
    { key: 'l', label: 'Light', head: 'Light', opts: [['bright', 'Bright light'], ['dark', 'Dark']] }],
  out: [{ key: 'c0', head: 'Color at start', unit: '' }, { key: 'c1', head: 'Color after 24 hours', unit: '' }],
  plan: [{ p: 'yes', l: 'bright' }, { p: 'yes', l: 'dark' }, { p: 'no', l: 'bright' }, { p: 'no', l: 'dark' }],
  calc(s){ return { c0: 'Green', c1: s.p === 'no' ? 'Green' : s.l === 'bright' ? 'Blue' : 'Yellow' }; },
  scene(s, res, go, h){ const colOf = { Green: '#7fc98a', Blue: '#6fa8e8', Yellow: '#f0dc5a' }, c = res ? colOf[res.c1] : colOf.Green, move = !!res && go && !calm(), dark = s.l === 'dark';
    return h.svg(360, 172, `A sealed test tube of ${res ? res.c1.toLowerCase() : 'green'} indicator water ${s.p === 'yes' ? 'with a sprig of a water plant' : 'with no plant'}, ${dark ? 'wrapped in foil so that no light gets in' : 'under a bright lamp'}.${res ? ` After 24 hours the water is ${res.c1.toLowerCase()}.` : ''}`,
      (dark ? `<rect x="136" y="22" width="68" height="136" rx="10" fill="#c9d3d8" stroke="#8a949a" stroke-width="2" stroke-dasharray="6 4"/>` + h.T(68, 96, 'foil wrap', 'font-size="14"') : `<circle cx="60" cy="40" r="14" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/><path d="M78 50 L132 78 M80 40 L132 60 M72 58 L132 98" stroke="#ffc93c" stroke-width="2.5"/>` + h.T(60, 76, 'lamp', 'font-size="14"'))
      + `<path d="M150 30 L150 134 a20 20 0 0 0 40 0 L190 30 Z" fill="${c}" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round">${move && res.c1 !== 'Green' ? `<animate attributeName="fill" values="${colOf.Green};${c}" dur="1s" fill="freeze"/>` : ''}</path><rect x="146" y="22" width="48" height="10" rx="3" fill="#5b6b73"/>`
      + (s.p === 'yes' ? `<path d="M170 144 L170 60" stroke="#1d5c3a" stroke-width="2.5"/>${[70, 84, 98, 112, 126].map((y, i) => `<ellipse cx="${170 + (i % 2 ? 8 : -8)}" cy="${y}" rx="8" ry="3.5" transform="rotate(${i % 2 ? -25 : 25} ${170 + (i % 2 ? 8 : -8)} ${y})" fill="#2e8b57" stroke="#1d5c3a" stroke-width="0.8"/>`).join('')}` : '')
      + h.T(292, 50, res ? 'After 24 hours' : 'At the start', 'font-size="15" font-weight="700"') + h.T(292, 80, res ? res.c1.toLowerCase() : 'green', 'font-size="22" font-weight="700"') + h.T(292, 104, 'water', 'font-size="14"')); }
};
// A hen's egg with its shell removed by vinegar, as a model of a cell and its membrane.
SIMS.egg = {
  title: 'Simulation: an egg without a shell', run: 'Wait 24 hours and find the mass', row: 'Step', wrap: true, data: 'Mass of each egg',
  ctl: [{ key: 'k', label: 'Egg and liquid', head: 'Egg and liquid', opts: [['A', 'Egg A in water'], ['B1', 'Egg B in corn syrup'], ['B2', 'Egg B moved to water']] }],
  out: [{ key: 'm0', head: 'Start', unit: 'g' }, { key: 'm1', head: 'After 24 hours', unit: 'g' }],
  plan: [{ k: 'A' }, { k: 'B1' }, { k: 'B2' }],
  calc(s){ const r = { A: [86, 97], B1: [85, 51], B2: [51, 83] }[s.k]; return { m0: String(r[0]), m1: String(r[1]) }; },
  scene(s, res, go, h){ const r = { A: [86, 97], B1: [85, 51], B2: [51, 83] }[s.k], m = res ? r[1] : r[0], syrup = s.k === 'B1', rx = 14 + m * 0.2, ry = 10 + m * 0.15, r0x = 14 + r[0] * 0.2, r0y = 10 + r[0] * 0.15, move = !!res && go && !calm();
    return h.svg(360, 172, `${s.k === 'A' ? 'Egg A' : 'Egg B'}, with its shell removed, in a cup of ${syrup ? 'corn syrup' : 'water'}. At the start its mass is ${r[0]} grams.${res ? ` After 24 hours its mass is ${r[1]} grams.` : ''}`,
      `<path d="M100 48 L110 152 L226 152 L236 48 Z" fill="${syrup ? '#f0c27a' : '#bfe1ee'}" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/><ellipse cx="168" cy="${150 - ry - 4}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#fdf6e3" stroke="#10262d" stroke-width="1.8">${move ? `<animate attributeName="rx" from="${r0x.toFixed(1)}" to="${rx.toFixed(1)}" dur="1s" fill="freeze"/><animate attributeName="ry" from="${r0y.toFixed(1)}" to="${ry.toFixed(1)}" dur="1s" fill="freeze"/>` : ''}</ellipse>`
      + h.T(50, 60, s.k === 'A' ? 'Egg A' : 'Egg B', 'font-size="16" font-weight="700"') + h.T(50, 82, syrup ? 'in corn syrup' : 'in water', 'font-size="15"') + h.T(50, 108, `start: ${r[0]} g`, 'font-size="14"')
      + (res ? h.T(302, 60, 'After 24 hours', 'font-size="14" font-weight="700"') + h.T(302, 88, `${r[1]} g`, 'font-size="22" font-weight="700"') : '')); }
};
// Four matching pans, each with 500 grams of water, left for four hours.
SIMS.pans = {
  title: 'Simulation: a pan with 500 grams of water', run: 'Wait 4 hours', row: 'Pan', wrap: true, data: 'Water left in four pans (each began with 500 grams)', cap: 'My data (each pan begins with 500 grams of water)',
  ctl: [{ key: 'p', label: 'Where the pan sits', head: 'Place', opts: [['sun', 'Sun'], ['shade', 'Shade']] },
    { key: 'f', label: 'Fan', head: 'Fan', opts: [['on', 'Fan'], ['off', 'No fan']] },
    { key: 'c', label: 'Top of the pan (open, or sealed with plastic wrap)', head: 'Top', opts: [['open', 'Open'], ['sealed', 'Sealed']] }],
  out: [{ key: 'w', head: 'Water left', unit: 'g' }],
  plan: [{ p: 'sun', f: 'on', c: 'open' }, { p: 'sun', f: 'off', c: 'open' }, { p: 'shade', f: 'off', c: 'open' }, { p: 'sun', f: 'off', c: 'sealed' }],
  calc(s){ const lost = s.c === 'sealed' ? 0 : Math.floor((s.p === 'sun' ? 40 : 15) * (s.f === 'on' ? 1.5 : 1)); return { w: String(500 - lost) }; },
  scene(s, res, go, h){ const sun = s.p === 'sun', lost = res ? 500 - +res.w : 0, lvl = 22 - lost * 0.2, sealed = s.c === 'sealed', move = !!res && go && !calm();
    return h.svg(360, 172, `A pan of water in the ${sun ? 'Sun' : 'shade'}${s.f === 'on' ? ', in front of a fan' : ', with no fan'}${sealed ? ', sealed with clear plastic wrap' : ''}.${res ? ` After 4 hours ${res.w} grams of water are left.${sealed ? ' Drops of water hang under the plastic wrap.' : ''}` : ' It holds 500 grams of water.'}`,
      (sun ? `<circle cx="44" cy="36" r="16" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/>` : `<path d="M8 8 L150 8 L120 58 L8 58 Z" fill="#8a949a" opacity="0.55"/>` + h.T(62, 38, 'shade', 'font-size="14"'))
      + (s.f === 'on' ? `<circle cx="300" cy="104" r="20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M300 104 L300 86 M300 104 L316 113 M300 104 L284 113" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="300" y1="124" x2="300" y2="140" stroke="currentColor" stroke-width="3"/><path d="M272 96 h-22 M272 108 h-26 M272 120 h-22" stroke="#4a90b8" stroke-width="2" stroke-linecap="round"/>` : '')
      + `<line x1="60" y1="142" x2="330" y2="142" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="104" y="${140 - lvl}" width="132" height="${lvl}" fill="#9fd0e6">${move && lost ? `<animate attributeName="height" from="22" to="${lvl}" dur="1s" fill="freeze"/><animate attributeName="y" from="118" to="${140 - lvl}" dur="1s" fill="freeze"/>` : ''}</rect><path d="M100 110 L104 140 L236 140 L240 110" fill="none" stroke="#5b6b73" stroke-width="3" stroke-linejoin="round"/>`
      + (sealed ? `<line x1="98" y1="109" x2="242" y2="109" stroke="#7fc4de" stroke-width="3"/>` + (res ? [124, 150, 176, 202].map(x => `<circle cx="${x}" cy="113" r="2.4" fill="#4a90b8"/>`).join('') : '') : '')
      + h.T(170, 84, res ? `${res.w} g of water left` : '500 g of water', 'font-size="19" font-weight="700"')); }
};
// A lamp (the Sun), the student's head (Earth) and a white ball held at arm's length (the Moon), seen from above, with what she sees.
SIMS.lampball = {
  title: 'Simulation: the lamp, the head and the ball', run: 'Look at the ball', row: 'Position', wrap: true, data: 'Data from the five positions',
  ctl: [{ key: 't', label: 'How far she has turned to her left', head: 'Turn', opts: [[0, 'Facing the lamp'], [1, 'Quarter turn'], [2, 'Half turn'], [3, 'Three-quarter turn']] },
    { key: 'y', label: 'How she holds the ball', head: 'Ball held', opts: [['above', 'A little above her head'], ['level', 'Level with her head']] }],
  out: [{ key: 'saw', head: 'What she sees', unit: '' }],
  plan: [{ t: 0, y: 'above' }, { t: 1, y: 'above' }, { t: 2, y: 'above' }, { t: 3, y: 'above' }, { t: 2, y: 'level' }],
  calc(s){ return { saw: s.t === 2 && s.y === 'level' ? 'The ball is in the shadow of her head' : s.t === 0 ? (s.y === 'level' ? 'The ball hides the lamp, and the side facing her is dark' : 'The side of the ball facing her is dark') : s.t === 1 ? 'The right half of the ball is lit' : s.t === 2 ? 'The whole side facing her is lit' : 'The left half of the ball is lit' }; },
  scene(s, res, go, h){ const hx = 120, hy = 92, R = 42, ang = [-90, 180, 90, 0][s.t] * Math.PI / 180, bx = hx + R * Math.cos(ang), by = hy + R * Math.sin(ang), ecl = s.t === 2 && s.y === 'level', move = !!res && go && !calm();
    // what she sees: a disc at the right with the lit part drawn
    const vx = 296, vy = 96, vr = 26, lit = ecl ? 'none' : ['none', 'right', 'full', 'left'][s.t];
    const view = `<circle cx="${vx}" cy="${vy}" r="${vr}" fill="${lit === 'full' ? '#fdf6e3' : ecl ? '#3d3030' : '#2a3a40'}" stroke="#10262d" stroke-width="2"/>` + (lit === 'right' ? `<path d="M${vx} ${vy - vr} A${vr} ${vr} 0 0 1 ${vx} ${vy + vr} Z" fill="#fdf6e3"/>` : lit === 'left' ? `<path d="M${vx} ${vy - vr} A${vr} ${vr} 0 0 0 ${vx} ${vy + vr} Z" fill="#fdf6e3"/>` : '');
    return h.svg(360, 172, `Seen from above: a lamp at the top, the student's head in the middle and a white ball at arm's length. She has ${['not turned and faces the lamp', 'made a quarter turn to her left', 'made a half turn, with her back to the lamp', 'made a three-quarter turn'][s.t]}. She holds the ball ${s.y === 'above' ? 'a little above her head' : 'level with her head'}.${res ? ` ${res.saw}.` : ''}`,
      `<circle cx="${hx}" cy="20" r="12" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/>` + h.T(hx + 40, 25, 'lamp', 'font-size="14"') + `<circle cx="${hx}" cy="${hy}" r="${R}" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/>`
      + `<circle cx="${hx}" cy="${hy}" r="15" fill="#c9a56b" stroke="#10262d" stroke-width="1.5"/><line x1="${hx}" y1="${hy}" x2="${(hx + 22 * Math.cos(ang)).toFixed(1)}" y2="${(hy + 22 * Math.sin(ang)).toFixed(1)}" stroke="#10262d" stroke-width="3" stroke-linecap="round"/>`
      + `<g><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="9" fill="${ecl ? '#3d3030' : '#2a3a40'}" stroke="#10262d" stroke-width="1.5"/>${ecl ? '' : `<path d="M${(bx - 9).toFixed(1)} ${by.toFixed(1)} A9 9 0 0 1 ${(bx + 9).toFixed(1)} ${by.toFixed(1)} Z" fill="#fdf6e3" stroke="#10262d" stroke-width="1"/>`}</g>`
      + h.T(hx, 166, s.y === 'above' ? 'ball a little above her head' : 'ball level with her head', 'font-size="14"')
      + h.T(vx, 40, 'What she sees', 'font-size="14" font-weight="700"') + (res ? `<g${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.1s" dur="0.7s" fill="freeze"/>` : '>'}${view}</g>` + h.T(vx, 144, ecl ? 'in her shadow' : lit === 'none' ? 'dark side' : lit === 'full' ? 'all lit' : lit + ' half lit', 'font-size="14"') : `<circle cx="${vx}" cy="${vy}" r="${vr}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>` + h.T(vx, vy + 6, '?', 'font-size="20"'))); }
};

// ----- Grade 7 sets (items/s7d.js) -----
// Red cabbage juice in a cup: pink in an acid, purple in water, green in a base. Baking soda water added to an acid makes a gas.
SIMS.cabbage = {
  title: 'Simulation: testing liquids with cabbage juice', run: 'Mix and watch', row: 'Test', wrap: true, data: 'Data from the six tests',
  ctl: [{ key: 'a', label: 'Liquid stirred into the purple cabbage juice', head: 'In the cup', opts: [['water', 'Water'], ['vinegar', 'Vinegar'], ['lemon', 'Lemon juice'], ['soda', 'Baking soda water']] },
    { key: 'b', label: 'Added next, one spoonful at a time', head: 'Added next', opts: [['none', 'Nothing'], ['soda', 'Baking soda water']] }],
  out: [{ key: 'col', head: 'Color', unit: '' }, { key: 'gas', head: 'Bubbles', unit: '' }],
  plan: [{ a: 'water', b: 'none' }, { a: 'vinegar', b: 'none' }, { a: 'lemon', b: 'none' }, { a: 'soda', b: 'none' }, { a: 'vinegar', b: 'soda' }, { a: 'water', b: 'soda' }],
  calc(s){ const acid = s.a === 'vinegar' || s.a === 'lemon';
    if (s.b === 'none') return { col: acid ? 'Pink' : s.a === 'soda' ? 'Green' : 'Purple', gas: 'None' };
    return acid ? { col: 'Pink, then purple', gas: 'Many bubbles of gas' } : { col: 'Green', gas: 'None' }; },
  scene(s, res, go, h){ const acid = s.a === 'vinegar' || s.a === 'lemon', C = { Purple: '#8a5fb5', Pink: '#ea6fa6', Green: '#62b06f' }, start = acid ? C.Pink : s.a === 'soda' ? C.Green : C.Purple;
    const end = !res ? C.Purple : res.col === 'Pink, then purple' ? C.Purple : C[res.col], gas = !!res && res.gas !== 'None', move = !!res && go && !calm();
    const bub = gas ? [[150, 118, 4], [168, 100, 5], [186, 122, 3.5], [204, 104, 4.5], [176, 132, 3], [196, 86, 4], [158, 84, 3.5], [212, 128, 3]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity="0.75" stroke="#5b3f7a" stroke-width="1">${move ? `<animate attributeName="cy" values="${y + 16};${y - 10};${y}" dur="${(1 + i * 0.12).toFixed(2)}s" fill="freeze"/>` : ''}</circle>`).join('') : '';
    return h.svg(360, 172, `A clear cup of cabbage juice with ${lab(SIMS.cabbage.ctl[0], s.a).toLowerCase()} stirred in${s.b === 'soda' ? ', and baking soda water added a spoonful at a time' : ''}.${res ? ` The color is ${res.col.toLowerCase()}. Bubbles: ${res.gas.toLowerCase()}.` : ' The cabbage juice starts out purple.'}`,
      `<path d="M128 46 L138 152 L222 152 L232 46 Z" fill="${end}" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round">${move ? `<animate attributeName="fill" values="${C.Purple};${start};${res.col === 'Pink, then purple' ? start + ';' : ''}${end}" dur="1.4s" fill="freeze"/>` : ''}</path>${bub}`
      + h.T(62, 50, 'In the cup:', 'font-size="14"') + (s.a === 'soda' ? h.T(62, 70, 'Baking soda', 'font-size="14" font-weight="700"') + h.T(62, 88, 'water', 'font-size="14" font-weight="700"') : h.T(62, 70, lab(SIMS.cabbage.ctl[0], s.a), 'font-size="14" font-weight="700"')) + (s.b === 'soda' ? h.T(62, 116, 'then baking', 'font-size="14"') + h.T(62, 134, 'soda water', 'font-size="14"') : '')
      + (res ? h.T(296, 60, 'Color', 'font-size="14"') + h.T(296, 82, res.col === 'Pink, then purple' ? 'pink, then' : res.col.toLowerCase(), 'font-size="17" font-weight="700"') + (res.col === 'Pink, then purple' ? h.T(296, 102, 'purple', 'font-size="17" font-weight="700"') : '') + h.T(296, 132, gas ? 'gas bubbles' : 'no bubbles', 'font-size="14"') : h.T(296, 82, 'purple juice', 'font-size="14"'))); }
};
// A test tube of melted lauric acid at 60 degrees Celsius stands in a beaker of water at 22 degrees. It freezes at 44 degrees.
const waxAt = s => { const k = 0.182 * 10 / s.m, tF = 0.5465 / k, pl = 0.7 * s.m, t = s.t;
  if (t < tF) return { T: 22 + 38 * Math.exp(-k * t), f: 0 };
  if (t < tF + pl) return { T: 44, f: (t - tF) / pl };
  return { T: 22 + 22 * Math.exp(-k * (t - tF - pl)), f: 1 }; };
SIMS.wax = {
  title: 'Simulation: a tube of melted lauric acid in cool water', run: 'Read the thermometer', row: 'Reading', wrap: true, data: 'Lauric acid cooling in water at 22 °C', cap: 'My data (each tube starts at 60.0 °C)',
  ctl: [{ key: 'm', label: 'Mass of lauric acid in the tube', head: 'Mass', opts: [[10, '10 g'], [20, '20 g']] },
    { key: 't', label: 'Time since the tube went into the cool water', head: 'Time', opts: [[0, '0 min'], [4, '4 min'], [8, '8 min'], [12, '12 min'], [16, '16 min']] }],
  out: [{ key: 'T', head: 'Temperature', unit: '°C' }, { key: 'st', head: 'In the tube', unit: '' }],
  plan: [{ m: 10, t: 0 }, { m: 10, t: 4 }, { m: 10, t: 8 }, { m: 10, t: 12 }, { m: 10, t: 16 }, { m: 20, t: 8 }, { m: 20, t: 16 }],
  calc(s){ const r = waxAt(s); return { T: r.T.toFixed(1), st: r.f === 0 ? 'Clear liquid' : r.f === 1 ? 'White solid' : r.f < 0.34 ? 'Liquid with a little solid' : 'Liquid and solid' }; },
  scene(s, res, go, h){ const r = waxAt(s), T = res ? r.T : 60, f = res ? r.f : 0, big = s.m === 20, hgt = big ? 78 : 46, top = 136 - hgt, sol = Math.round(hgt * f);
    return h.svg(360, 172, `A test tube with ${s.m} grams of lauric acid stands in a beaker of water at 22 degrees Celsius.${res ? ` After ${s.t} minutes the thermometer reads ${res.T} degrees Celsius. In the tube: ${res.st.toLowerCase()}.` : ' The lauric acid starts as a clear liquid at 60 degrees Celsius.'}`,
      `<rect x="112" y="66" width="136" height="84" fill="#cfe8f2"/><path d="M110 50 L110 152 L250 152 L250 50" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/>`
      + `<rect x="166" y="${top}" width="28" height="${hgt - sol}" fill="#f6eec2"/><rect x="166" y="${136 - sol}" width="28" height="${sol}" fill="#fbfbf6"/>${sol ? `<path d="M166 ${136 - sol} h28" stroke="#b9b39a" stroke-width="1.5" stroke-dasharray="3 2"/>` : ''}<path d="M164 20 L164 132 a16 16 0 0 0 32 0 L196 20" fill="none" stroke="#10262d" stroke-width="2.5"/>`
      + `<rect x="177" y="10" width="6" height="118" rx="3" fill="#fff" stroke="#10262d" stroke-width="1.2"/><rect x="178.5" y="${(126 - (T - 20) * 2.2).toFixed(1)}" width="3" height="${((T - 20) * 2.2).toFixed(1)}" fill="#e0452f"/>`
      + h.T(56, 60, `${s.m} g`, 'font-size="18" font-weight="700"') + h.T(56, 82, 'lauric acid', 'font-size="14"') + h.T(56, 112, 'water bath', 'font-size="14"') + h.T(56, 130, '22°C', 'font-size="14"')
      + (res ? h.T(304, 50, `${s.t} min`, 'font-size="15" font-weight="700"') + h.T(304, 80, `${res.T}°C`, 'font-size="21" font-weight="700"') + (f === 0 ? h.T(304, 108, 'clear liquid', 'font-size="14"') : f === 1 ? h.T(304, 108, 'white solid', 'font-size="14"') : h.T(304, 106, 'liquid', 'font-size="14"') + h.T(304, 124, 'and solid', 'font-size="14"')) : h.T(304, 70, 'starts at', 'font-size="14"') + h.T(304, 94, '60.0°C', 'font-size="19" font-weight="700"'))); }
};
// A bottle of water with or without baker's yeast and sugar, and a balloon stretched over its mouth.
SIMS.yeast = {
  title: 'Simulation: a bottle with a balloon on top', run: 'Wait 30 minutes', row: 'Bottle', names: ['A', 'B', 'C', 'D', 'E'], wrap: true, data: 'Data from the five bottles',
  ctl: [{ key: 'y', label: 'Dry yeast in the bottle', head: 'Yeast', opts: [['yes', 'Yeast'], ['no', 'No yeast']] },
    { key: 's', label: 'Sugar', head: 'Sugar', opts: [[0, '0 g'], [5, '5 g'], [10, '10 g']] },
    { key: 'w', label: 'Water in the bottle', head: 'Water', opts: [['cold', 'Cold (5 °C)'], ['warm', 'Warm (35 °C)'], ['hot', 'Hot (75 °C)']] }],
  out: [{ key: 'b', head: 'Balloon after 30 minutes', unit: '' }],
  plan: [{ y: 'yes', s: 10, w: 'warm' }, { y: 'yes', s: 0, w: 'warm' }, { y: 'no', s: 10, w: 'warm' }, { y: 'yes', s: 10, w: 'cold' }, { y: 'yes', s: 10, w: 'hot' }],
  calc(s){ const w = s.y === 'no' || s.s === 0 || s.w === 'hot' ? 0 : s.w === 'warm' ? (s.s === 10 ? 10 : 6) : (s.s === 10 ? 2 : 1); return { b: w ? `${w} cm wide` : 'Flat' }; },
  scene(s, res, go, h){ const w = res ? parseInt(res.b, 10) || 0 : 0, r = Math.max(3.5, w * 2), move = !!res && go && !calm(), wc = { cold: '#bfe1ee', warm: '#f3dfb4', hot: '#f6c9a6' }[s.w];
    const foam = res && w ? [[168, 104], [180, 100], [192, 105], [174, 96], [188, 95]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke="#b79a5a" stroke-width="0.8"/>`).join('') : '';
    return h.svg(360, 172, `A bottle of ${lab(SIMS.yeast.ctl[2], s.w).toLowerCase()} water with ${s.y === 'yes' ? 'dry yeast' : 'no yeast'} and ${s.s} grams of sugar. A balloon covers the mouth of the bottle.${res ? (w ? ` After 30 minutes the balloon has filled with gas and is ${w} centimeters wide.` : ' After 30 minutes the balloon is still flat.') : ''}`,
      `<path d="M158 74 L158 68 L170 60 L170 44 L190 44 L190 60 L202 68 L202 74 L202 152 L158 152 Z" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/><rect x="160" y="100" width="40" height="50" fill="${wc}"/>${s.y === 'yes' ? [[168, 142], [178, 146], [188, 140], [194, 146], [172, 134]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#a8763a"/>`).join('') : ''}${foam}`
      + (w ? `<ellipse cx="180" cy="${40 - r}" rx="${(r * 0.85).toFixed(1)}" ry="${r}" fill="#e0452f" stroke="#8f2415" stroke-width="1.5">${move ? `<animate attributeName="ry" from="3" to="${r}" dur="1.2s" fill="freeze"/><animate attributeName="rx" from="5" to="${(r * 0.85).toFixed(1)}" dur="1.2s" fill="freeze"/><animate attributeName="cy" from="38" to="${40 - r}" dur="1.2s" fill="freeze"/>` : ''}</ellipse>` : `<path d="M172 44 q-8 -10 -20 -6 q8 6 14 10 Z" fill="#e0452f" stroke="#8f2415" stroke-width="1.5"/>`)
      + h.T(66, 70, s.y === 'yes' ? 'Yeast' : 'No yeast', 'font-size="15" font-weight="700"') + h.T(66, 92, `Sugar: ${s.s} g`, 'font-size="14"') + h.T(66, 114, lab(SIMS.yeast.ctl[2], s.w), 'font-size="14"')
      + (res ? h.T(298, 76, 'Balloon', 'font-size="14"') + h.T(298, 100, res.b.toLowerCase(), 'font-size="18" font-weight="700"') : h.T(298, 88, 'balloon flat', 'font-size="14"'))); }
};
// A tunnel under a road for turtles, tested in an outdoor pen with 20 painted turtles, one at a time.
const TUNNEL = { '0.6|solid': [7, 30], '1.2|solid': [10, 45], '0.6|half': [13, 36], '1.2|half': [15, 51], '0.6|full': [17, 42], '1.2|full': [18, 57] };
SIMS.tunnel = {
  title: 'Simulation: testing a turtle tunnel', run: 'Test with 20 turtles', row: 'Design', wrap: true, data: 'Data from the five designs',
  ctl: [{ key: 'w', label: 'Width of the tunnel', head: 'Width', opts: [[0.6, '0.6 m'], [1.2, '1.2 m']] },
    { key: 'top', label: 'Top of the tunnel (a grate lets daylight in)', head: 'Top', opts: [['solid', 'Solid'], ['half', 'Half grate'], ['full', 'Full grate']] }],
  out: [{ key: 'n', head: 'Turtles that walked through (of 20)', unit: '' }, { key: 'cost', head: 'Cost', unit: '' }],
  plan: [{ w: 0.6, top: 'solid' }, { w: 1.2, top: 'solid' }, { w: 0.6, top: 'half' }, { w: 0.6, top: 'full' }, { w: 1.2, top: 'full' }],
  calc(s){ const r = TUNNEL[s.w + '|' + s.top]; return { n: String(r[0]), cost: '$' + r[1] + ',000' }; },
  scene(s, res, go, h){ const wide = s.w === 1.2, tw = wide ? 150 : 96, x0 = 125 - tw / 2, n = res ? +res.n : 0, move = !!res && go && !calm(), lit = s.top === 'solid' ? 0 : s.top === 'half' ? 0.5 : 1;
    const turtle = (x, y, o) => `<g opacity="${o}"><ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="#3f7d4f" stroke="#1d4a2a" stroke-width="1"/><circle cx="${x + 8}" cy="${y}" r="2.2" fill="#3f7d4f" stroke="#1d4a2a" stroke-width="0.8"/></g>`;
    let dots = ''; for (let i = 0; i < 20; i++) dots += `<circle cx="${262 + (i % 5) * 18}" cy="${92 + Math.floor(i / 5) * 16}" r="6" fill="${res && i < n ? '#3f7d4f' : 'none'}" stroke="#1d4a2a" stroke-width="1.5"/>`;
    const slots = lit ? Array.from({ length: lit === 1 ? 6 : 3 }, (_, i) => `<rect x="${(x0 + 8 + i * (tw - 16) / (lit === 1 ? 6 : 3)).toFixed(1)}" y="60" width="${lit === 1 ? (tw - 16) / 6 - 4 : (tw - 16) / 3 - 14}" height="8" fill="#fdf6c8" stroke="#10262d" stroke-width="1"/>`).join('') : '';
    return h.svg(360, 172, `A tunnel under a road, seen from the side. It is ${s.w} meters wide. Its top is ${s.top === 'solid' ? 'solid, so the tunnel is dark inside' : s.top === 'half' ? 'a grate over half its length, which lets in some daylight' : 'a grate all along, which lets in full daylight'}.${res ? ` ${res.n} of 20 turtles walked through. The design costs ${res.cost}.` : ''}`,
      `<rect x="14" y="56" width="222" height="14" fill="#5b6b73"/><rect x="14" y="70" width="222" height="84" fill="#c9b58c"/><rect x="${x0}" y="70" width="${tw}" height="50" fill="${lit === 0 ? '#2a3238' : lit === 1 ? '#efe6c0' : '#8f8b74'}" stroke="#10262d" stroke-width="2"/>${slots}`
      + (res ? turtle(x0 + tw / 2 - 8, 112, 1) : turtle(x0 - 22, 112, 1)) + h.T(125, 48, 'road', 'font-size="14"') + h.T(125, 144, `${s.w} m wide`, 'font-size="14" font-weight="700"')
      + h.T(298, 40, res ? `${res.n} of 20` : '20 turtles', 'font-size="17" font-weight="700"') + h.T(298, 60, res ? 'walked through' : 'to test', 'font-size="14"') + `<g${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0.2s" dur="0.8s" fill="freeze"/>` : '>'}${dots}</g>` + (res ? h.T(298, 166, res.cost, 'font-size="15" font-weight="700"') : '')); }
};
// A drop of melted salol between two glass slides kept at one temperature, seen through a hand lens.
const CRYSTAL = { chilled: ['20 seconds', 'Less than 1 mm'], room: ['2 minutes', '3 mm'], warm: ['9 minutes', '8 mm'], hot: ['Still liquid after 15 minutes', 'None'] };
SIMS.crystal = {
  title: 'Simulation: melted salol between two glass slides', run: 'Watch through the hand lens', row: 'Test', wrap: true, data: 'Data from the four tests',
  ctl: [{ key: 's', label: 'Temperature of the glass slides', head: 'Slides', opts: [['chilled', 'Chilled (5 °C)'], ['room', 'Room (20 °C)'], ['warm', 'Warm (35 °C)'], ['hot', 'Hot (45 °C)']] }],
  out: [{ key: 't', head: 'Time until all solid', unit: '' }, { key: 'c', head: 'Largest crystals', unit: '' }],
  plan: [{ s: 'chilled' }, { s: 'room' }, { s: 'warm' }, { s: 'hot' }],
  calc(s){ const r = CRYSTAL[s.s]; return { t: r[0], c: r[1] }; },
  scene(s, res, go, h){ const move = !!res && go && !calm(), cx = 150, cy = 88, R = 62; let inside = '';
    if (res && s.s !== 'hot'){ const n = { chilled: 150, room: 30, warm: 12 }[s.s], sz = { chilled: 3.2, room: 12, warm: 27 }[s.s]; let seed = 7;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (let i = 0; i < n; i++){ const a = rnd() * 6.283, d = Math.sqrt(rnd()) * (R - sz * 0.6), x = cx + d * Math.cos(a), y = cy + d * Math.sin(a), rot = Math.round(rnd() * 90);
        inside += `<rect x="${(x - sz / 2).toFixed(1)}" y="${(y - sz / 2).toFixed(1)}" width="${sz}" height="${(sz * 0.8).toFixed(1)}" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#fbfbf3" stroke="#8a949a" stroke-width="${sz > 10 ? 1.2 : 0.5}"/>`; } }
    return h.svg(360, 172, `The view through a hand lens of a drop of salol between two ${lab(SIMS.crystal.ctl[0], s.s).toLowerCase()} glass slides.${res ? (s.s === 'hot' ? ' After 15 minutes the salol is still a clear liquid with no crystals.' : ` The salol is all solid after ${res.t}. The largest crystals are ${res.c.toLowerCase()} across.`) : ' The salol is a clear liquid.'}`,
      `<defs><clipPath id="simlens"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${R}" fill="${res && s.s !== 'hot' ? '#dfe6ea' : '#eaf6fb'}"/><g clip-path="url(#simlens)"${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" dur="1.1s" fill="freeze"/>` : '>'}${inside}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#10262d" stroke-width="4"/><line x1="${cx + 44}" y1="${cy + 44}" x2="${cx + 62}" y2="${cy + 62}" stroke="#10262d" stroke-width="7" stroke-linecap="round"/>`
      + h.T(112, 168, 'through a hand lens', 'font-size="14"') + h.T(292, 40, lab(SIMS.crystal.ctl[0], s.s).replace(/ \(.*/, '') + ' slides', 'font-size="15" font-weight="700"')
      + (res ? (s.s === 'hot' ? h.T(292, 76, 'still liquid', 'font-size="16" font-weight="700"') + h.T(292, 98, 'no crystals', 'font-size="14"') : h.T(292, 70, 'solid after', 'font-size="14"') + h.T(292, 90, res.t, 'font-size="16" font-weight="700"') + h.T(292, 118, 'crystals', 'font-size="14"') + h.T(292, 138, res.c.toLowerCase(), 'font-size="15" font-weight="700"')) : h.T(292, 80, 'clear liquid', 'font-size="14"'))); }
};
// ----- Massachusetts grade 8 tasks and the grade 5 pond task (2026-12-27) -----
// A small closed box warmed 20 degrees above the room, with walls of one material. Newton's law of cooling: the difference from the room
// shrinks by the same factor in equal times, faster for a conductor. The 30-minute drops are the task's own example values.
const BATK = { cedar: 4, ply: 5, alu: 14, plas: 6 };
SIMS.batwall = {
  title: 'Simulation: the heat test for bat house walls', run: 'Start the heat test', row: 'Test', wrap: true, cap: 'Table 3: Heat test (my data)', data: 'Table 3: Heat test',
  ctl: [{ key: 'm', label: 'Material of the walls', head: 'Material', opts: [['cedar', 'Cedar boards'], ['ply', 'Indoor plywood'], ['alu', 'Sheet aluminum'], ['plas', 'Recycled plastic board']] },
    { key: 't', label: 'How long the box cools', head: 'Time', opts: [[15, '15 min'], [30, '30 min'], [60, '60 min']] }],
  out: [{ key: 'd', head: 'Temperature drop inside', unit: '°C' }],
  plan: [{ m: 'cedar', t: 30 }, { m: 'ply', t: 30 }, { m: 'alu', t: 30 }, { m: 'plas', t: 30 }],
  calc(s){ return { d: String(+(20 * (1 - Math.pow(1 - BATK[s.m] / 20, s.t / 30))).toFixed(1)) }; },
  scene(s, res, go, h){ const col = { cedar: '#b9784a', ply: '#dcc08f', alu: '#c9d1d6', plas: '#5f8a72' }[s.m], d = res ? +res.d : 0, move = !!res && go && !calm(), n = res ? Math.round(d / 2) : 0, name = lab(this.ctl[0], s.m);
    const heat = Array.from({ length: n }, (_, i) => { const a = -2.9 + i * (n > 1 ? 2.66 / (n - 1) : 0), x = 130 + 74 * Math.cos(a), y = 96 + 62 * Math.sin(a); return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q5 -6 0 -12 q-5 -6 0 -12" fill="none" stroke="#e0452f" stroke-width="2.5" stroke-linecap="round"/>`; }).join('');
    return h.svg(360, 172, `A small closed box with walls of ${name.toLowerCase()}. The air inside starts 20 degrees Celsius warmer than the room.${res ? ` After ${s.t} minutes the temperature inside has fallen by ${res.d} degrees Celsius.` : ''}`,
      `<line x1="20" y1="154" x2="240" y2="154" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="80" y="66" width="100" height="86" fill="#ffd9b0" stroke="${col}" stroke-width="13"/><rect x="73" y="59" width="114" height="100" fill="none" stroke="#10262d" stroke-width="1.5"/>`
      + `<rect x="126" y="80" width="8" height="58" rx="4" fill="#fff" stroke="#10262d" stroke-width="1.3"/><rect x="128" y="${(86 + d * 2.3).toFixed(1)}" width="4" height="${(50 - d * 2.3).toFixed(1)}" fill="#e0452f"/>`
      + (heat ? `<g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="1.1s" fill="freeze"/>' : '>'}${heat}</g>` : '')
      + h.T(292, 44, name.split(' ').slice(0, 2).join(' '), 'font-size="16" font-weight="700"') + (res ? h.T(292, 78, `after ${s.t} min`, 'font-size="14"') + h.T(292, 108, `−${res.d}°C`, 'font-size="24" font-weight="700"') + h.T(292, 130, 'inside the box', 'font-size="14"') : h.T(292, 84, 'warmed to', 'font-size="14"') + h.T(292, 104, '20°C above', 'font-size="15" font-weight="700"') + h.T(292, 124, 'the room', 'font-size="14"'))); }
};
// A wind turbine and its controller. Below 12 km/h and above 90 km/h the blades are stopped. In between, power = 1/2 x air density x area x
// speed cubed x 0.40, up to the most the generator can give (2,000 kilowatts). Blades 45 m long.
SIMS.turbine = {
  title: 'Simulation: the turbine and its controller', run: 'Turn on the wind', row: 'Test', wrap: true, cap: 'Table 3: Turbine tests (my data)', data: 'Table 3: Turbine tests',
  ctl: [{ key: 'v', label: 'Wind speed (kilometers per hour)', head: 'Wind speed (km/h)', opts: [[8, '8'], [18, '18'], [27, '27'], [36, '36'], [54, '54'], [95, '95']] }],
  out: [{ key: 'b', head: 'Blades', unit: '' }, { key: 'p', head: 'Electric power', unit: 'kilowatts' }],
  plan: [{ v: 8 }, { v: 18 }, { v: 27 }, { v: 54 }, { v: 95 }],
  calc(s){ const on = s.v >= 12 && s.v <= 90, p = on ? Math.min(2000, 0.5 * 1.225 * Math.PI * 45 * 45 * 0.4 * Math.pow(s.v / 3.6, 3) / 1000) : 0; return { b: on ? 'Turning' : 'Stopped', p: Math.round(p).toLocaleString('en-US') }; },
  scene(s, res, go, h){ const on = !!res && res.b === 'Turning', n = s.v < 12 ? 1 : s.v < 30 ? 2 : s.v < 60 ? 3 : 4, dur = Math.max(0.9, 60 / s.v).toFixed(1);
    const blade = a => `<path d="M0 0 L5 -14 L1 -50 L-3 -14 Z" transform="rotate(${a})" fill="#eaf3f4" stroke="#0f4c5c" stroke-width="1.5"/>`;
    const wind = Array.from({ length: n }, (_, i) => `<path d="M14 ${46 + i * 20} h${28 + n * 9} m-7 -5 l8 5 l-8 5" fill="none" stroke="#4a90b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    return h.svg(360, 172, `A wind turbine in wind of ${s.v} kilometers per hour.${res ? ` The blades are ${res.b.toLowerCase()} and the turbine produces ${res.p} kilowatts.` : ''}`,
      `<path d="M10 158 h240" stroke="#5d8a54" stroke-width="5" stroke-linecap="round"/><path d="M158 62 L166 62 L170 157 L154 157 Z" fill="#dfe8ea" stroke="#0f4c5c" stroke-width="2"/>${wind}`
      + `<g transform="translate(162,62)"><g>${blade(0)}${blade(120)}${blade(240)}${on && !calm() ? `<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${dur}s" repeatCount="4"/>` : ''}</g><circle r="6" fill="#0f4c5c"/></g>`
      + h.T(292, 38, `${s.v} km/h`, 'font-size="18" font-weight="700"') + h.T(292, 56, 'wind', 'font-size="14"') + (res ? h.T(292, 92, `blades ${res.b.toLowerCase()}`, 'font-size="14"') + h.T(292, 122, res.p, 'font-size="22" font-weight="700"') + h.T(292, 142, 'kilowatts', 'font-size="14"') : '')); }
};
// A cold front crosses two towns 100 km apart at 50 km/h, so the town to the west has every reading two hours earlier.
const FRONT = [['27', '80', '1008', 'S', 'Some clouds'], ['28', '82', '1005', 'S', 'Cloudy'], ['27', '85', '1002', 'SW', 'Storm'], ['19', '60', '1006', 'NW', 'Light rain'], ['16', '45', '1010', 'NW', 'Clear'], ['14', '42', '1013', 'NW', 'Clear']];
SIMS.front = {
  title: 'Simulation: weather stations and a line of storms', run: 'Read the weather station', row: 'Reading', wrap: true, small: true, cap: 'Table 1: Cedar Falls (my data)', data: 'Table 1: Weather station at Cedar Falls',
  tag: s => (s.w ? 'Westbrook ' : '') + ['Noon', '2 p.m.', '4 p.m.', '6 p.m.', '8 p.m.'][s.t],
  ctl: [{ key: 'w', label: 'Weather station', head: 'Town', opts: [[0, 'Cedar Falls'], [1, 'Westbrook (100 km west)']] },
    { key: 't', label: 'Time', head: 'Time', opts: [[0, 'Noon'], [1, '2 p.m.'], [2, '4 p.m.'], [3, '6 p.m.'], [4, '8 p.m.']] }],
  out: [{ key: 'c', head: 'Temp.', unit: '°C' }, { key: 'u', head: 'Humidity', unit: '%' }, { key: 'p', head: 'Air pressure', unit: 'mb' }, { key: 'd', head: 'Wind from', unit: '' }, { key: 'k', head: 'Sky', unit: '' }],
  plan: [0, 1, 2, 3, 4].map(t => ({ w: 0, t })),
  calc(s){ const r = FRONT[s.t + s.w]; return { c: r[0], u: r[1], p: r[2], d: r[3], k: r[4] }; },
  scene(s, res, go, h){ const i = s.t + s.w, x = 96 + (i - 2) * 55, sky = res ? FRONT[i][4] : '', move = !!res && go && !calm(); // x: where the front meets the ground; the station stands at 96
    const cloud = (cx, cy, r, f) => `<path d="M${cx - r * 1.6} ${cy} a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.6} ${-r * 0.8} a${r} ${r} 0 0 1 ${r * 1.8} 0 a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.6} ${r * 0.8} Z" fill="${f}" stroke="#5b6b73" stroke-width="1.5"/>`;
    const rain = sky === 'Storm' || sky === 'Light rain' ? Array.from({ length: sky === 'Storm' ? 9 : 4 }, (_, j) => `<path d="M${62 + j * (sky === 'Storm' ? 8 : 18)} 66 l-5 16" stroke="#4a90b8" stroke-width="2.2" stroke-linecap="round"/>`).join('') : '';
    const pic = !res ? '' : (sky === 'Clear' ? `<circle cx="96" cy="38" r="15" fill="#ffc93c" stroke="#b98500" stroke-width="1.5"/>` : cloud(96, 58, sky === 'Storm' ? 26 : 18, sky === 'Storm' ? '#7c8a92' : sky === 'Cloudy' ? '#b4c0c6' : '#eef3f5')) + rain + (sky === 'Storm' ? '<path d="M100 60 l-8 18 h9 l-6 18" fill="none" stroke="#e0a800" stroke-width="3" stroke-linejoin="round"/>' : '');
    const cold = i >= 3 ? `<rect x="8" y="118" width="${Math.min(224, x - 8)}" height="32" fill="#bcdcf0"/>` : '';
    return h.svg(360, 172, `A weather station in ${s.w ? 'Westbrook' : 'Cedar Falls'} at ${lab(this.ctl[1], s.t)}.${res ? ` Temperature ${res.c} degrees Celsius, humidity ${res.u} percent, air pressure ${res.p} millibars, wind from the ${{ S: 'south', SW: 'southwest', NW: 'northwest' }[res.d]}. Sky: ${res.k.toLowerCase()}.` : ''}`,
      `<rect x="8" y="118" width="224" height="32" fill="#f6dcb0"/>${res ? cold : ''}<line x1="8" y1="150" x2="232" y2="150" stroke="#5d8a54" stroke-width="5" stroke-linecap="round"/><g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="0.8s" fill="freeze"/>' : '>'}${pic}</g>`
      + `<path d="M96 148 V108 M84 108 H108 M84 103 v10 M108 103 v10" stroke="#10262d" stroke-width="2.5" fill="none"/><rect x="88" y="120" width="16" height="14" fill="#fff" stroke="#10262d" stroke-width="1.5"/>`
      + h.T(292, 24, s.w ? 'Westbrook' : 'Cedar Falls', 'font-size="16" font-weight="700"') + h.T(292, 43, lab(this.ctl[1], s.t), 'font-size="15"')
      + (res ? h.T(292, 72, `${res.c}°C`, 'font-size="21" font-weight="700"') + h.T(292, 94, `${res.u}% humidity`, 'font-size="14"') + h.T(292, 114, `${res.p} millibars`, 'font-size="14"') + h.T(292, 134, `wind from ${res.d}`, 'font-size="14"') + h.T(292, 154, res.k.toLowerCase(), 'font-size="14" font-weight="700"') + h.T(120, 168, i >= 3 ? 'cool, dry air' : 'warm, humid air', 'font-size="14"') : '')); }
};
// Divers count square plots on the sea floor of three bays. Every plot has its own fixed counts; an average of more plots is closer to the bay's
// true average, and more plots turn up more kinds of fish. The counts are the task's own example values.
const DIVE = { 1: { o: 'For many years', u: [1, 3, 2, 0, 4, 2, 3, 1, 2, 2], k: [12, 17, 15, 9, 16, 14, 18, 13, 11, 15], f: { 1: 6, 5: 16, 10: 21 } },
  2: { o: 'Back for 10 years', u: [8, 3, 5, 7, 4, 6, 2, 5, 4, 6], k: [5, 12, 8, 7, 10, 9, 13, 8, 11, 7], f: { 1: 4, 5: 11, 10: 15 } },
  3: { o: 'None', u: [45, 31, 40, 36, 44, 35, 29, 42, 38, 40], k: [0, 2, 0, 1, 3, 1, 0, 2, 1, 0], f: { 1: 2, 5: 5, 10: 6 } } };
SIMS.dive = {
  title: 'Simulation: a dive survey', run: 'Dive and count', row: 'Bay', wrap: true, cap: 'My data (averages for one plot)', data: 'Data from the survey (averages for one plot)',
  tag: s => `Bay ${s.b}` + (s.n === 10 ? '' : s.n === 1 ? ', 1 plot' : `, ${s.n} plots`),
  ctl: [{ key: 'b', label: 'Where the divers go', head: 'Bay', opts: [[1, 'Bay 1'], [2, 'Bay 2'], [3, 'Bay 3']] },
    { key: 'n', label: 'Plots counted', head: 'Plots', opts: [[1, '1 plot'], [5, '5 plots'], [10, '10 plots']] }],
  out: [{ key: 'o', head: 'Sea otters', unit: '' }, { key: 'u', head: 'Sea urchins', unit: '' }, { key: 'k', head: 'Kelp plants', unit: '' }, { key: 'f', head: 'Kinds of fish', unit: '' }],
  plan: [{ b: 1, n: 10 }, { b: 2, n: 10 }, { b: 3, n: 10 }],
  calc(s){ const D = DIVE[s.b], av = a => String(+(a.slice(0, s.n).reduce((x, y) => x + y, 0) / s.n).toFixed(1)); return { o: D.o, u: av(D.u), k: av(D.k), f: String(D.f[s.n]) }; },
  scene(s, res, go, h){ const D = DIVE[s.b], move = !!res && go && !calm(); let seed = 5 + s.b, out = ''; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    if (res){ for (let i = 0; i < Math.round(+res.k); i++) { const x = 26 + i * 13 + rnd() * 6, t = 52 + rnd() * 22; out += `<path d="M${x.toFixed(0)} 148 q-7 ${((t - 148) / 4).toFixed(0)} 0 ${((t - 148) / 2).toFixed(0)} t0 ${((t - 148) / 2).toFixed(0)}" fill="none" stroke="#7a7a1f" stroke-width="5" stroke-linecap="round"/>`; }
      for (let i = 0; i < Math.round(+res.u); i++) { const x = 24 + rnd() * 196, y = 140 + rnd() * 10; out += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4.5" fill="#6b2f73" stroke="#2f1233" stroke-width="1.5" stroke-dasharray="1.6 1.4"/>`; }
      if (s.b !== 3) out += '<path d="M96 40 q14 -9 32 -2 q10 -6 14 1 q-2 8 -14 6 q-16 8 -32 -5 Z" fill="#7b5636" stroke="#3a2614" stroke-width="1.3"/>'; }
    return h.svg(360, 172, `The sea floor of Bay ${s.b}.${res ? ` In ${s.n} plot${s.n > 1 ? 's' : ''} the divers find an average of ${res.u} sea urchin${res.u === '1' ? '' : 's'} and ${res.k} kelp plant${res.k === '1' ? '' : 's'}, and they see ${res.f} kinds of fish.` : ''}`,
      `<rect x="10" y="30" width="224" height="124" rx="8" fill="#cfe8f2" stroke="#0f4c5c" stroke-width="2"/><rect x="11" y="144" width="222" height="9" fill="#d9c08a"/><g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="1s" fill="freeze"/>' : '>'}${out}</g>` + h.T(120, 21, `Bay ${s.b}: one plot`, 'font-size="16" font-weight="700"')
      + (res ? h.T(298, 46, `${res.u} urchin${res.u === '1' ? '' : 's'}`, 'font-size="16" font-weight="700"') + h.T(298, 72, `${res.k} kelp plant${res.k === '1' ? '' : 's'}`, 'font-size="16" font-weight="700"') + h.T(298, 94, s.n > 1 ? 'average of' : 'in', 'font-size="14"') + h.T(298, 111, s.n > 1 ? `${s.n} plots` : '1 plot', 'font-size="14"') + h.T(298, 142, `${res.f} kinds of fish`, 'font-size="14"') : h.T(298, 80, `${s.n} plot${s.n > 1 ? 's' : ''}`, 'font-size="16" font-weight="700"') + h.T(298, 98, 'to count', 'font-size="14"'))); }
};
// One pure material and one test. The results are the properties in the task's own Table 1.
const MIXT = { fe: ['Sticks to the magnet', 'Sinks, does not dissolve'], sand: ['Not attracted', 'Sinks, does not dissolve'], salt: ['Not attracted', 'Dissolves'], dust: ['Not attracted', 'Floats, does not dissolve'] };
SIMS.mixtest = {
  title: 'Simulation: testing the pure materials', run: 'Run the test', row: 'Test', wrap: true, cap: 'Table 1: Tests of the pure materials (my data)', data: 'Table 1: Tests of the pure materials',
  ctl: [{ key: 'm', label: 'Material', head: 'Material', opts: [['fe', 'Iron filings'], ['sand', 'Sand'], ['salt', 'Table salt'], ['dust', 'Sawdust']] },
    { key: 'q', label: 'Test', head: 'Test used', opts: [['mag', 'Magnet'], ['wat', 'Stir into water']] }],
  out: [{ key: 'r', head: 'Result', unit: '' }],
  plan: ['mag', 'wat'].flatMap(q => ['fe', 'sand', 'salt', 'dust'].map(m => ({ m, q }))),
  calc(s){ return { r: MIXT[s.m][s.q === 'mag' ? 0 : 1] }; },
  scene(s, res, go, h){ const col = { fe: '#4a5257', sand: '#d8b56a', salt: '#ffffff', dust: '#b98552' }[s.m], move = !!res && go && !calm(), wat = s.q === 'wat', name = lab(this.ctl[0], s.m); let seed = 11, g = ''; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const up = !!res && s.m === 'fe' && !wat, gone = !!res && s.m === 'salt' && wat, fl = !!res && s.m === 'dust' && wat;
    for (let i = 0; i < 44; i++) { const x = 96 + rnd() * 68, y = wat ? (fl ? 78 + rnd() * 5 : 138 + rnd() * 10) : up ? 70 + rnd() * 12 : 134 + rnd() * 12; g += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="3" fill="${col}" stroke="#10262d" stroke-width="0.7"/>`; }
    const fade = move ? (gone ? `<animate attributeName="opacity" from="1" to="0" dur="1s" fill="freeze"/>` : `<animate attributeName="opacity" from="0" to="1" dur="0.8s" fill="freeze"/>`) : '';
    return h.svg(360, 172, `${name} ${wat ? 'in a beaker of water' : 'in a dish under a magnet'}.${res ? ` Result: ${res.r.toLowerCase()}.` : ''}`,
      (wat ? `<rect x="82" y="80" width="96" height="70" fill="#cfe8f2"/><path d="M80 56 V152 H180 V56" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/>` : `<path d="M100 66 V44 a30 26 0 0 1 60 0 V66 H143 V46 a13 12 0 0 0 -26 0 V66 Z" fill="#d6402b" stroke="#10262d" stroke-width="1.5"/><path d="M100 56 h17 v10 h-17 Z M143 56 h17 v10 h-17 Z" fill="#dfe6ea" stroke="#10262d" stroke-width="1.5"/><path d="M74 134 q4 18 20 18 h72 q16 0 20 -18" fill="none" stroke="#0f4c5c" stroke-width="3"/>`)
      + `<g opacity="${gone ? 0 : 1}">${fade}${g}</g>` + h.T(276, 46, name, 'font-size="17" font-weight="700"') + h.T(276, 66, wat ? 'stirred into water' : 'under a magnet', 'font-size="14"') + (res ? res.r.split(', ').map((x, i) => h.T(276, 100 + i * 21, x.toLowerCase(), 'font-size="15" font-weight="700"')).join('') : '')); }
};
// A practice warning is sent to a helper who stands on a trail. The siren's delay is distance / speed of sound (340 m/s); radio waves arrive at
// once, so the delays of the text and the radio are the time the devices take (example values).
SIMS.alert = {
  title: 'Simulation: a practice warning', run: 'Send the warning', row: 'Test', wrap: true, cap: 'Table 3: Practice warnings (my data)', data: 'Table 3: Practice warnings to a helper on a trail',
  ctl: [{ key: 'y', label: 'Warning system', head: 'System', opts: [['note', 'Printed notice'], ['siren', 'Siren'], ['text', 'Text alert'], ['radio', 'Two-way radio']] },
    { key: 'p', label: 'Where the helper stands (distance from the station)', head: 'Helper', opts: [[1, '1 km, phone signal'], [2, '2 km, no phone signal']] }],
  out: [{ key: 'r', head: 'Time until the helper got the warning', unit: '' }],
  plan: ['note', 'siren', 'text', 'radio'].flatMap(y => [1, 2].map(p => ({ y, p }))),
  calc(s){ return { r: s.y === 'note' ? 'Did not get it' : s.y === 'siren' ? `${Math.round(s.p * 1000 / 340)} seconds` : s.y === 'radio' ? '2 seconds' : s.p === 1 ? '5 seconds' : 'Did not get it' }; },
  scene(s, res, go, h){ const far = s.p === 2, x = far ? 306 : 196, ok = res && res.r !== 'Did not get it', move = !!res && go && !calm(), wave = s.y === 'note' ? 0 : s.y === 'text' && far ? 3 : far ? 6 : 3; const col = s.y === 'siren' ? '#e08a00' : '#4a90b8';
    const arcs = res ? Array.from({ length: wave }, (_, i) => `<path d="M${74 + i * 34} 72 q14 22 0 44" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"${move ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="${(i * 0.18).toFixed(2)}s" dur="0.2s" fill="freeze"/></path>` : '/>'}`).join('') : '';
    const icon = s.y === 'note' ? '<rect x="70" y="98" width="24" height="26" fill="#fff" stroke="#10262d" stroke-width="1.5"/><path d="M74 105 h16 M74 111 h16 M74 117 h10 M82 124 V146" stroke="#10262d" stroke-width="1.5"/>' : s.y === 'siren' ? '<path d="M42 60 L62 50 V76 L42 68 Z" fill="#e08a00" stroke="#10262d" stroke-width="1.5"/>' : '<path d="M46 72 V46 M40 46 h12 M42 52 h8" stroke="#10262d" stroke-width="2.5"/>';
    return h.svg(360, 172, `A ranger station and a helper on a trail ${s.p} kilometer${far ? 's' : ''} away, where a phone gets ${far ? 'no signal' : 'a signal'}. System: ${lab(this.ctl[0], s.y).toLowerCase()}.${res ? ` Result: ${res.r.toLowerCase()}.` : ''}`,
      `<path d="M8 148 Q90 140 180 148 T352 146" fill="none" stroke="#5d8a54" stroke-width="5" stroke-linecap="round"/><path d="M20 146 V98 L46 74 L72 98 V146 Z" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/>${icon}${arcs}`
      + `<g transform="translate(${x},0)"><circle cx="0" cy="98" r="9" fill="#f0c9a0" stroke="#10262d" stroke-width="1.5"/><path d="M0 107 V130 M0 130 L-8 146 M0 130 L8 146 M-11 116 H11" stroke="#10262d" stroke-width="3" stroke-linecap="round" fill="none"/>${res ? (ok ? '<path d="M-9 76 l6 7 l12 -14" fill="none" stroke="#2e8b57" stroke-width="4" stroke-linecap="round"/>' : '<path d="M-7 68 l14 14 M7 68 l-14 14" stroke="#e0452f" stroke-width="4" stroke-linecap="round"/>') : ''}</g>`
      + h.T(46, 167, 'station', 'font-size="14"') + h.T(x, 167, `${s.p} km`, 'font-size="14" font-weight="700"') + h.T(180, 24, `${lab(this.ctl[0], s.y)}${res ? ': ' + res.r.toLowerCase() : ''}`, 'font-size="17" font-weight="700"')); }
};
// One round trip of the cargo trike with 8 boxes: riding time = 6 km / average speed (18 km/h among cars, 24 km/h in the bike lane), plus
// the time to load and unload (10 minutes, or 6 when the next boxes wait on a rolling rack). Example values.
SIMS.trike = {
  title: 'Simulation: one round trip of the cargo trike', run: 'Make the trip', row: 'Trip', wrap: true, cap: 'Table 3: Test trips (my data)', data: 'Table 3: Test trips with the cargo trike (8 boxes)',
  ctl: [{ key: 'r', label: 'At the loading area', head: 'Loading', opts: [['no', 'Boxes on the floor'], ['yes', 'Boxes on a rolling rack']] },
    { key: 'l', label: 'On the street', head: 'Lane', opts: [['car', 'Car lane'], ['bike', 'Bike lane']] }],
  out: [{ key: 'a', head: 'Load and unload', unit: 'min' }, { key: 'b', head: 'Ride', unit: 'min' }, { key: 'c', head: 'Round trip', unit: 'min' }],
  plan: [{ r: 'no', l: 'car' }, { r: 'yes', l: 'car' }, { r: 'no', l: 'bike' }, { r: 'yes', l: 'bike' }],
  calc(s){ const a = s.r === 'yes' ? 6 : 10, b = Math.round(6 / (s.l === 'bike' ? 24 : 18) * 60); return { a: String(a), b: String(b), c: String(a + b) }; },
  scene(s, res, go, h){ const move = !!res && go && !calm(), bike = s.l === 'bike', y = bike ? 122 : 92;
    const box = (x, yy) => `<rect x="${x}" y="${yy}" width="11" height="9" fill="#c99a5b" stroke="#5a3d17" stroke-width="1"/>`, car = x => `<rect x="${x}" y="78" width="34" height="15" rx="5" fill="#8fa3ad" stroke="#10262d" stroke-width="1.3"/>`;
    const t = `<g><rect x="-20" y="-16" width="26" height="15" fill="#ffc93c" stroke="#10262d" stroke-width="1.5"/><path d="M6 -4 H20 L15 -17" fill="none" stroke="#10262d" stroke-width="2.5"/><circle cx="-13" cy="1" r="5" fill="#10262d"/><circle cx="20" cy="1" r="5" fill="#10262d"/></g>`;
    return h.svg(360, 172, `The cargo trike rides from the pantry to the community center in the ${bike ? 'bike lane' : 'car lane, behind cars'}. At the pantry the boxes wait on ${s.r === 'yes' ? 'a rolling rack' : 'the floor'}.${res ? ` Loading and unloading take ${res.a} minutes, riding takes ${res.b} minutes, and the round trip takes ${res.c} minutes.` : ''}`,
      `<rect x="70" y="70" width="222" height="62" fill="#6b7880"/><path d="M70 104 H292" stroke="#fff" stroke-width="2.5"/><rect x="70" y="105" width="222" height="27" fill="#5a9a78"/>${car(168)}${car(212)}${car(254)}`
      + `<rect x="6" y="62" width="60" height="40" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/><rect x="296" y="62" width="58" height="72" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/>${s.r === 'yes' ? box(14, 112) + box(26, 112) + box(38, 112) + box(14, 102) + box(26, 102) + box(38, 102) + '<path d="M10 122 H54" stroke="#10262d" stroke-width="2.5"/><circle cx="16" cy="127" r="3" fill="#10262d"/><circle cx="48" cy="127" r="3" fill="#10262d"/>' : box(8, 124) + box(24, 118) + box(38, 125) + box(52, 118) + box(14, 108) + box(44, 106)}`
      + `<g transform="translate(${res && bike ? 262 : res ? 136 : 96},${y})">${t}${move ? `<animateTransform attributeName="transform" type="translate" from="96 ${y}" to="${bike ? 262 : 136} ${y}" dur="${bike ? 1 : 1.3}s" fill="freeze"/>` : ''}</g>`
      + h.T(38, 54, 'pantry', 'font-size="14"') + h.T(318, 48, 'community', 'font-size="14"') + h.T(326, 60, 'center', 'font-size="14"') + (res ? h.T(180, 26, `Round trip: ${res.c} minutes`, 'font-size="19" font-weight="700"') + h.T(180, 158, `load and unload ${res.a} min + ride ${res.b} min`, 'font-size="15"') : h.T(180, 26, '3 kilometers each way', 'font-size="17" font-weight="700"'))); }
};
// A load is added to a computer model of each bridge design. A deck sags in proportion to its load (elastic) until the load is more than the design can
// hold (6,000, 5,000 and 4,500 kg). Stiffness and limits are the task's own example values.
const SPAN = { beam: [6000, 0.5], truss: [5000, 0.4], susp: [4500, 1.2] };
SIMS.span = {
  title: 'Simulation: load tests of three bridge designs', run: 'Add the load', row: 'Test', wrap: true, cap: 'Table 3: Load tests (my data)', data: 'Table 3: Load tests',
  ctl: [{ key: 'd', label: 'Design', head: 'Design', opts: [['beam', 'Beam bridge'], ['truss', 'Truss bridge'], ['susp', 'Suspension bridge']] },
    { key: 'w', label: 'Load of people and bicycles', head: 'Load', opts: [[3000, '3,000 kg'], [4000, '4,000 kg'], [5000, '5,000 kg'], [6000, '6,000 kg']] }],
  out: [{ key: 'h', head: 'Result', unit: '' }, { key: 's', head: 'Deck sags', unit: 'cm' }],
  plan: [{ d: 'beam', w: 4000 }, { d: 'beam', w: 6000 }, { d: 'truss', w: 4000 }, { d: 'truss', w: 5000 }, { d: 'truss', w: 6000 }, { d: 'susp', w: 4000 }, { d: 'susp', w: 5000 }],
  calc(s){ const [mx, k] = SPAN[s.d], ok = s.w <= mx; return { h: ok ? 'Holds' : 'Fails', s: ok ? (k * s.w / 1000).toFixed(1) : '–' }; },
  scene(s, res, go, h){ const ok = !res || res.h === 'Holds', sag = res ? (ok ? +res.s * 1.6 : 17) : 0, y = 104, Q = `M34 ${y} Q180 ${y + sag * 2} 326 ${y}`, n = s.w / 1000, move = !!res && go && !calm(); const at = x => { const t = (x - 34) / 292; return y + 4 * sag * t * (1 - t); };
    let str = ''; if (s.d === 'beam') str = [128, 232].map(x => `<rect x="${x - 6}" y="${at(x).toFixed(0)}" width="12" height="${(152 - at(x)).toFixed(0)}" fill="#a9b4b9" stroke="#10262d" stroke-width="1.5"/>`).join('');
    else if (s.d === 'truss') { let d = ''; for (let x = 34; x < 320; x += 48.67) d += `M${x.toFixed(0)} ${at(x).toFixed(0)} L${(x + 24.3).toFixed(0)} ${(at(x + 24.3) - 30).toFixed(0)} L${(x + 48.67).toFixed(0)} ${at(x + 48.67).toFixed(0)} `; str = `<path d="${d}" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/><path d="M58 ${(at(58) - 30).toFixed(0)} Q180 ${(y - 30 + sag * 2).toFixed(0)} 302 ${(at(302) - 30).toFixed(0)}" fill="none" stroke="#0f4c5c" stroke-width="3"/>`; }
    else { let d = ''; for (let x = 104; x <= 256; x += 19) { const u = (x - 90) / 180, c = 46 + 4 * 44 * u * (1 - u) + sag * 4 * u * (1 - u); d += `M${x} ${c.toFixed(0)} V${at(x).toFixed(0)} `; } str = `<rect x="86" y="42" width="8" height="110" fill="#a9b4b9" stroke="#10262d" stroke-width="1.3"/><rect x="266" y="42" width="8" height="110" fill="#a9b4b9" stroke="#10262d" stroke-width="1.3"/><path d="M34 ${y} L90 46 Q180 ${(134 + sag * 2).toFixed(0)} 270 46 L326 ${y}" fill="none" stroke="#0f4c5c" stroke-width="3"/><path d="${d}" stroke="#0f4c5c" stroke-width="1.5"/>`; }
    const load = res ? Array.from({ length: n }, (_, i) => { const x = 180 + (i - (n - 1) / 2) * 26; return `<rect x="${x - 11}" y="${(at(x) - 21).toFixed(0)}" width="22" height="18" rx="2" fill="#ffc93c" stroke="#10262d" stroke-width="1.3"/>`; }).join('') : '';
    return h.svg(360, 172, `A ${lab(this.ctl[0], s.d).toLowerCase()} over a brook with a load of ${lab(this.ctl[1], s.w)}.${res ? (ok ? ` The bridge holds. Its deck sags ${res.s} centimeters.` : ' The load is too great and the bridge fails.') : ''}`,
      `<path d="M4 ${y + 4} H34 V154 H4 Z M326 ${y + 4} H356 V154 H326 Z" fill="#c9b58c"/><rect x="34" y="134" width="292" height="20" fill="#bcdcf0"/>${str}<path d="${Q}" fill="none" stroke="${ok ? '#5b6b73' : '#e0452f'}" stroke-width="7"/><g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="0.7s" fill="freeze"/>' : '>'}${load}</g>${ok ? '' : `<path d="M174 ${(at(180) - 8).toFixed(0)} l8 6 l-5 5 l8 7" fill="none" stroke="#10262d" stroke-width="2.5"/>`}`
      + h.T(180, 24, res ? `${lab(this.ctl[1], s.w)}: ${ok ? 'the bridge holds' : 'the bridge fails'}` : lab(this.ctl[0], s.d), 'font-size="18" font-weight="700"') + (res && ok ? h.T(180, 169, `deck sags ${res.s} cm (drawn larger)`, 'font-size="14"') : '')); }
};
// A school pond one year after bass are added: bass eat dragonfly young; more minnows then eat more water fleas; fewer water fleas leave more algae.
// 0 and 5 bass are the class's own counts; 2 bass lies between them. Example values.
const SPOND = { 0: [20, 900, 40, 30], 2: [34, 520, 64, 18], 5: [60, 150, 95, 6] };
SIMS.bass = {
  title: 'Simulation: bass in the school pond', run: 'Let one year pass', row: 'Pond', wrap: true, cap: 'Table 2: Living things in the pond (my data)', data: 'Table 2: Living things in the pond',
  tag: s => ({ 0: 'No bass (last year)', 5: '5 bass (this year)', 2: '2 bass' }[s.b]),
  ctl: [{ key: 'b', label: 'Largemouth bass in the pond', head: 'Bass', opts: [[0, 'No bass'], [2, '2 bass'], [5, '5 bass']] }],
  out: [{ key: 'd', head: 'Dragonfly young', unit: '' }, { key: 'm', head: 'Minnows', unit: '' }, { key: 'w', head: 'Water fleas in a scoop', unit: '' }, { key: 'a', head: 'Algae cover', unit: '' }],
  plan: [{ b: 0 }, { b: 5 }],
  calc(s){ const r = SPOND[s.b]; return { d: String(r[3]), m: String(r[2]), w: `About ${r[1]}`, a: `${r[0]}%` }; },
  scene(s, res, go, h){ const r = SPOND[res ? s.b : 0], move = !!res && go && !calm(); let seed = 9, o = ''; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const fish = (x, y, k, f) => `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)}) scale(${k})"><path d="M-10 0 Q0 -8 11 0 Q0 8 -10 0 L-17 -6 V6 Z" fill="${f}" stroke="#10262d" stroke-width="${(1 / k).toFixed(1)}"/><circle cx="6" cy="-1.5" r="1.3" fill="#10262d"/></g>`;
    if (res){ for (let i = 0; i < Math.round(r[2] / 5); i++) o += fish(30 + rnd() * 190, 62 + rnd() * 78, 0.55, '#b9c7cf'); for (let i = 0; i < Math.round(r[1] / 15); i++) o += `<circle cx="${(18 + rnd() * 212).toFixed(0)}" cy="${(56 + rnd() * 88).toFixed(0)}" r="1.8" fill="#c0562f"/>`;
      for (let i = 0; i < Math.round(r[3] / 3); i++) o += `<path d="M${(26 + rnd() * 196).toFixed(0)} ${(132 + rnd() * 14).toFixed(0)} h9 m-7 -3 v6 m4 -6 v6" stroke="#5a3d17" stroke-width="2.2"/>`; }
    for (let i = 0; i < s.b; i++) o += fish(52 + i * 40, 84 + (i % 2) * 26, 1.5, '#6f8f4a');
    return h.svg(360, 172, `A pond seen from the side with ${s.b === 0 ? 'no bass' : s.b + ' bass'}.${res ? ` After one year: ${res.d} dragonfly young, ${res.m} minnows, ${res.w.toLowerCase()} water fleas in a scoop, and algae cover ${r[0]} percent of the surface.` : ''}`,
      `<path d="M8 44 H240 V140 Q240 154 226 154 H22 Q8 154 8 140 Z" fill="#cfe8f2" stroke="#0f4c5c" stroke-width="2.5"/><g${move ? ' opacity="0.2"><animate attributeName="opacity" from="0.2" to="1" dur="1s" fill="freeze"/>' : '>'}${o}</g>${res ? `<rect x="9" y="39" width="${(2.3 * r[0]).toFixed(0)}" height="9" rx="4" fill="#4f9a3a"/>` : ''}`
      + h.T(124, 25, s.b === 0 ? 'No bass' : `${s.b} bass`, 'font-size="17" font-weight="700"') + (res ? h.T(300, 50, `${res.d} dragonflies`, 'font-size="14"') + h.T(300, 76, `${res.m} minnows`, 'font-size="14"') + h.T(300, 102, `${r[1]} water fleas`, 'font-size="14"') + h.T(300, 128, `algae: ${res.a}`, 'font-size="16" font-weight="700"') + h.T(300, 146, 'of the surface', 'font-size="14"') : h.T(300, 92, 'one year', 'font-size="15"') + h.T(300, 110, 'to go', 'font-size="15"'))); }
};
// ----- More shared grade 6 to 8 sets (2026-12-27) -----
// A cart with a light-gate at the bottom of a smooth ramp: v = sqrt(2 g h), KE = m g h, with g rounded to 10 m/s2 so that the speeds are whole numbers.
SIMS.ramp = {
  title: 'Simulation: a cart and a speed gate', run: 'Release the cart', wrap: true, data: 'Data from the four trials',
  ctl: [{ key: 'm', label: 'Mass of the cart', head: 'Mass', opts: [[0.5, '0.5 kg'], [1, '1.0 kg']] },
    { key: 'h', label: 'Release height', head: 'Height', opts: [[0.05, '0.05 m'], [0.2, '0.20 m'], [0.45, '0.45 m'], [0.8, '0.80 m']] }],
  out: [{ key: 'v', head: 'Speed at the bottom', unit: 'm/s' }, { key: 'k', head: 'Kinetic energy', unit: 'J' }],
  plan: [{ m: 0.5, h: 0.2 }, { m: 0.5, h: 0.45 }, { m: 0.5, h: 0.8 }, { m: 1, h: 0.2 }],
  calc(s){ return { v: String(+Math.sqrt(20 * s.h).toFixed(2)), k: String(+(s.m * 10 * s.h).toFixed(2)) }; },
  scene(s, res, go, h){ const H = s.h * 130, y0 = 146 - H, x0 = 20 + (0.8 - s.h) * 60, move = !!res && go && !calm(), blk = s.m === 1, x1 = 190;
    const a = Math.atan2(H, x1 - x0) * 180 / Math.PI, cart = `<rect x="-14" y="-15" width="28" height="9" rx="2" fill="#e0452f" stroke="#10262d" stroke-width="1.3"/>${blk ? '<rect x="-8" y="-26" width="16" height="11" fill="#5b6b73" stroke="#10262d" stroke-width="1.3"/>' : ''}<circle cx="-8" cy="-4" r="4" fill="#10262d"/><circle cx="8" cy="-4" r="4" fill="#10262d"/>`;
    return h.svg(360, 172, `A cart with a mass of ${lab(this.ctl[0], s.m)} on a smooth ramp, released from a height of ${lab(this.ctl[1], s.h)}.${res ? ` At the bottom the speed gate reads ${res.v} meters per second. The kinetic energy is ${res.k} joules.` : ''}`,
      `<path d="M${x0} ${y0} L${x1} 146 H${x0} Z" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/><path d="M8 148 H248" stroke="#5b6b73" stroke-width="4"/><path d="M212 146 V104 H230 V146" fill="none" stroke="#2e8b57" stroke-width="4"/>`
      + (move ? `<g>${cart}<animateMotion dur="1.2s" fill="freeze" rotate="auto" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.45 0 1 1" path="M${x0 + 12} ${(y0 + 12 * H / (x1 - x0)).toFixed(1)} L${x1} 146 L221 146"/></g>` : `<g transform="${res ? 'translate(221,146)' : `translate(${x0 + 12},${(y0 + 12 * H / (x1 - x0)).toFixed(1)}) rotate(${a.toFixed(1)})`}">${cart}</g>`)
      + h.T(120, 168, `released from ${lab(this.ctl[1], s.h)}`, 'font-size="14"') + (res ? h.T(302, 60, `${res.v} m/s`, 'font-size="21" font-weight="700"') + h.T(302, 78, 'speed', 'font-size="14"') + h.T(302, 112, `${res.k} J`, 'font-size="21" font-weight="700"') + h.T(302, 130, 'kinetic energy', 'font-size="14"') : h.T(302, 90, lab(this.ctl[0], s.m), 'font-size="18" font-weight="700"'))); }
};
// Waves on a stretched rope: wave speed (4 m/s on this rope) = frequency x wavelength; the amplitude changes neither.
SIMS.rope = {
  title: 'Simulation: waves on a rope', run: 'Shake the rope', wrap: true, data: 'Data from the four trials',
  ctl: [{ key: 'f', label: 'Frequency (waves each second)', head: 'Frequency', opts: [[1, '1 Hz'], [2, '2 Hz'], [4, '4 Hz']] },
    { key: 'a', label: 'Amplitude', head: 'Amplitude', opts: [[10, '10 cm'], [20, '20 cm'], [30, '30 cm']] }],
  out: [{ key: 'w', head: 'Wavelength', unit: '' }],
  plan: [{ f: 1, a: 10 }, { f: 2, a: 10 }, { f: 4, a: 10 }, { f: 2, a: 20 }],
  calc(s){ const w = 4 / s.f; return { w: `${w} meter${w === 1 ? '' : 's'}` }; },
  scene(s, res, go, h){ const px = 36, w = 4 / s.f * px, A = s.a * 1.3, move = !!res && go && !calm(); let d = ''; for (let x = 0; x <= 288 + 144; x += 3) d += `${x ? 'L' : 'M'}${36 + x - 144} ${(86 - (res ? A * Math.sin(2 * Math.PI * x / w) : 0)).toFixed(1)}`;
    const c1 = 36 + w / 4, dim = res && (w + c1) < 330 ? `<path d="M${c1} ${86 - A - 6} v-8 M${c1 + w} ${86 - A - 6} v-8 M${c1} ${86 - A - 10} H${c1 + w}" stroke="#e0452f" stroke-width="2.2" fill="none"/>` : '';
    return h.svg(360, 172, `A long rope seen from above, shaken ${s.f} time${s.f > 1 ? 's' : ''} each second with an amplitude of ${s.a} centimeters.${res ? ` The distance from one crest to the next is ${res.w}.` : ' The rope is still.'}`,
      `<defs><clipPath id="simrope"><rect x="36" y="20" width="288" height="130"/></clipPath></defs><path d="M36 86 H324" stroke="#9fb0b6" stroke-width="1.5" stroke-dasharray="5 4"/><g clip-path="url(#simrope)"><path d="${d}" fill="none" stroke="#b9783a" stroke-width="5" stroke-linejoin="round">${move ? '<animateTransform attributeName="transform" type="translate" from="0 0" to="144 0" dur="1.6s" fill="freeze"/>' : ''}</path></g><circle cx="28" cy="86" r="9" fill="#0f4c5c"/><circle cx="332" cy="86" r="9" fill="#5b6b73"/>${dim}`
      + h.T(180, 17, res ? `crest to crest: ${res.w}` : 'the rope at rest', 'font-size="17" font-weight="700"') + h.T(180, 166, `${s.f} hertz, amplitude ${s.a} cm`, 'font-size="15"')); }
};
// Two magnets with like poles facing store energy when they are pushed together: 0.16, 0.09, 0.04 and 0.01 joule at gaps of 1, 2, 4 and 8 cm (the set's
// own example values). All of it becomes kinetic energy, so v = sqrt(2 E / m).
const GAPE = { 1: 0.16, 2: 0.09, 4: 0.04, 8: 0.01 };
SIMS.launcher = {
  title: 'Simulation: the magnet launcher', run: 'Let go of the cart', wrap: true, data: 'Data from the five trials',
  ctl: [{ key: 'g', label: 'Starting gap between the magnets', head: 'Gap', opts: [[1, '1 cm'], [2, '2 cm'], [4, '4 cm'], [8, '8 cm']] }, { key: 'm', label: 'Mass of the cart', head: 'Mass', opts: [[0.5, '0.5 kg'], [2, '2 kg']] }],
  out: [{ key: 'v', head: 'Top speed', unit: 'm/s' }, { key: 'k', head: 'Kinetic energy', unit: 'J' }],
  plan: [{ g: 1, m: 0.5 }, { g: 2, m: 0.5 }, { g: 4, m: 0.5 }, { g: 8, m: 0.5 }, { g: 1, m: 2 }],
  calc(s){ return { v: Math.sqrt(2 * GAPE[s.g] / s.m).toFixed(1), k: GAPE[s.g].toFixed(2) }; },
  scene(s, res, go, h){ const x = 62 + s.g * 9, move = !!res && go && !calm(), dur = res ? (0.5 / +res.v + 0.5).toFixed(1) : 1; const mag = (X, l, r) => `<rect x="${X}" y="98" width="14" height="22" fill="${l === 'N' ? '#d6402b' : '#4a7fb8'}" stroke="#10262d"/><rect x="${X + 14}" y="98" width="14" height="22" fill="${r === 'N' ? '#d6402b' : '#4a7fb8'}" stroke="#10262d"/>` + `<g fill="#fff" color="#fff">${h.T(X + 7, 114, l, 'font-size="13" font-weight="700"')}${h.T(X + 21, 114, r, 'font-size="13" font-weight="700"')}</g>`;
    const cart = `${mag(0, 'N', 'S')}<rect x="28" y="98" width="46" height="22" rx="3" fill="#ffc93c" stroke="#10262d" stroke-width="1.5"/>${s.m === 2 ? '<rect x="34" y="82" width="34" height="16" fill="#5b6b73" stroke="#10262d" stroke-width="1.3"/>' : ''}<circle cx="36" cy="126" r="6" fill="#10262d"/><circle cx="66" cy="126" r="6" fill="#10262d"/>`;
    return h.svg(360, 172, `A magnet fixed to a track and a cart of ${lab(this.ctl[1], s.m)} with a magnet on its front. The two north poles face each other with a starting gap of ${s.g} centimeter${s.g > 1 ? 's' : ''}.${res ? ` After the cart is let go, its top speed is ${res.v} meters per second and its kinetic energy is ${res.k} joule.` : ''}`,
      `<path d="M10 134 H350" stroke="#5b6b73" stroke-width="5"/><rect x="18" y="90" width="12" height="42" fill="#5b6b73"/>${mag(30, 'S', 'N')}<g transform="translate(${res ? 262 : x},0)">${cart}${move ? `<animateTransform attributeName="transform" type="translate" from="${x} 0" to="262 0" dur="${dur}s" fill="freeze"/>` : ''}</g>`
      + (res ? h.T(180, 30, `top speed ${res.v} m/s`, 'font-size="19" font-weight="700"') + h.T(180, 54, `kinetic energy ${res.k} J`, 'font-size="17"') : h.T(180, 30, 'held still', 'font-size="17" font-weight="700"')) + h.T(120, 160, `starting gap ${lab(this.ctl[0], s.g)} (drawn larger)`, 'font-size="14"')); }
};
// Cart A always arrives with the same momentum. Average force = change in momentum / time: 0.8 kg m/s when it is stopped by a clamped cart, three
// fourths of that when Cart B (three times the mass) is free to roll and the two move off together. The pair of forces is always equal.
SIMS.crash = {
  title: 'Simulation: the bumper test', run: 'Crash the carts', wrap: true, small: true, data: 'Data from the five trials',
  ctl: [{ key: 'b', label: 'Bumper on Cart A', head: 'Bumper', opts: [[0.02, 'No bumper'], [0.04, 'Cardboard tube'], [0.08, 'Thin foam'], [0.16, 'Thick foam']] },
    { key: 'c', label: 'Cart B', head: 'Cart B', opts: [['yes', 'Clamped'], ['no', 'Free to roll']] }],
  out: [{ key: 't', head: 'Time (s)', unit: '' }, { key: 'a', head: 'Force on Cart A', unit: 'N' }, { key: 'f', head: 'Force on Cart B', unit: 'N' }],
  plan: [{ b: 0.02, c: 'yes' }, { b: 0.04, c: 'yes' }, { b: 0.08, c: 'yes' }, { b: 0.16, c: 'yes' }, { b: 0.08, c: 'no' }],
  calc(s){ const F = String(+((s.c === 'yes' ? 0.8 : 0.6) / s.b).toFixed(2)); return { t: String(s.b), a: F, f: F }; },
  scene(s, res, go, h){ const w = { 0.02: 0, 0.04: 8, 0.08: 14, 0.16: 26 }[s.b], cr = res ? Math.round(w * 0.5) : w, col = { 0.04: '#c99a5b', 0.08: '#f0b8c8', 0.16: '#f0b8c8' }[s.b], xb = 214, xa = res ? xb - cr - 76 : 24, L = res ? Math.max(9, Math.min(62, +res.a * 1.5)) : 0, move = !!res && go && !calm();
    const ar = (x, dir, y) => `<path d="M${x} ${y} h${dir * L} m${-dir * 8} -6 l${dir * 8} 6 l${-dir * 8} 6" fill="none" stroke="#e0452f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    return h.svg(360, 172, `Cart A with ${s.b === 0.02 ? 'no bumper' : 'a bumper of ' + lab(this.ctl[0], s.b).toLowerCase()} hits Cart B, which is ${s.c === 'yes' ? 'clamped' : 'free to roll'}.${res ? ` The collision lasts ${res.t} second. The average force on Cart A is ${res.a} newtons and the force on Cart B is ${res.f} newtons, in opposite directions.` : ''}`,
      `<path d="M10 138 H350" stroke="#5b6b73" stroke-width="5"/><g transform="translate(${xa},0)"><rect x="0" y="100" width="76" height="24" rx="4" fill="#4a90b8" stroke="#10262d" stroke-width="1.5"/>${cr ? `<rect x="76" y="101" width="${cr}" height="22" rx="3" fill="${col}" stroke="#10262d" stroke-width="1.2"/>` : ''}<circle cx="16" cy="129" r="6.5" fill="#10262d"/><circle cx="60" cy="129" r="6.5" fill="#10262d"/>${h.T(38, 118, 'A', 'font-size="17" font-weight="700"')}${move ? `<animateTransform attributeName="transform" type="translate" from="24 0" to="${xa} 0" dur="0.7s" fill="freeze"/>` : ''}</g>`
      + `<rect x="${xb}" y="84" width="100" height="40" rx="4" fill="#ffc93c" stroke="#10262d" stroke-width="1.5"/><circle cx="${xb + 20}" cy="129" r="6.5" fill="#10262d"/><circle cx="${xb + 80}" cy="129" r="6.5" fill="#10262d"/>${s.c === 'yes' ? `<path d="M${xb + 100} 96 h14 v42" fill="none" stroke="#10262d" stroke-width="6"/>` : ''}<g color="#10262d">${h.T(xb + 50, 110, 'B', 'font-size="18" font-weight="700" style="color:#10262d"')}</g>`
      + (res ? ar(xb - 8, -1, 74) + ar(xb + 8, 1, 74) + h.T(118, 60, `on A: ${res.a} N`, 'font-size="16" font-weight="700"') + h.T(290, 60, `on B: ${res.f} N`, 'font-size="16" font-weight="700"') + h.T(180, 26, `the collision lasts ${res.t} second`, 'font-size="16"') : '') + h.T(180, 164, lab(this.ctl[0], s.b).toLowerCase() + (s.c === 'yes' ? ', Cart B clamped' : ', Cart B free to roll'), 'font-size="14"')); }
};
// A voltage pulse on a wire with noise added. The analog receiver keeps the value that arrives; the digital receiver sorts it by the 2.5 volt line.
SIMS.wire = {
  title: 'Simulation: signals on a noisy wire', run: 'Send the signal', row: 'Signal', wrap: true, data: 'Data from the five signals',
  ctl: [{ key: 's', label: 'Signal sent', head: 'Sent', opts: [['a3.2', 'Analog 3.2 V'], ['a1.7', 'Analog 1.7 V'], ['d5', 'Digital 5 V (a 1)'], ['d0', 'Digital 0 V (a 0)']] },
    { key: 'n', label: 'Noise on the wire', head: 'Noise', opts: [[-0.4, '−0.4 V'], [0.3, '+0.3 V'], [0.4, '+0.4 V']] }],
  out: [{ key: 'v', head: 'Arrived', unit: 'V' }, { key: 'r', head: 'Receiver recorded', unit: '' }],
  plan: [{ s: 'a3.2', n: 0.4 }, { s: 'a1.7', n: -0.4 }, { s: 'd5', n: -0.4 }, { s: 'd0', n: 0.4 }, { s: 'd5', n: 0.3 }],
  calc(s){ const v = (+s.s.slice(1) + s.n).toFixed(1).replace('-', '−'), x = +s.s.slice(1) + s.n; return { v, r: s.s[0] === 'a' ? v + ' V' : x > 2.5 ? '1' : '0' }; },
  scene(s, res, go, h){ const v0 = +s.s.slice(1), v1 = v0 + s.n, Y = v => 128 - v * 15, dig = s.s[0] === 'd', move = !!res && go && !calm(); let j = '', seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
    for (let x = 0; x <= 60; x += 4) j += `${x ? 'L' : 'M'}${148 + x} ${(Y(v0 + (v1 - v0) * x / 60) + (x && x < 60 ? rnd() * 12 : 0)).toFixed(1)}`;
    return h.svg(360, 172, `${lab(this.ctl[0], s.s)} is sent along a wire with noise of ${lab(this.ctl[1], s.n)}.${res ? ` It arrives as ${res.v} volts and the receiver records ${res.r}.` : ''}`,
      `<path d="M44 40 V136 H330" fill="none" stroke="#5b6b73" stroke-width="2"/>${dig ? `<path d="M44 ${Y(2.5)} H330" stroke="#2e8b57" stroke-width="2" stroke-dasharray="6 4"/>` : ''}<path d="M50 ${Y(v0)} H148" stroke="#0f4c5c" stroke-width="5" stroke-linecap="round"/>`
      + (res ? `<g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="0.9s" fill="freeze"/>' : '>'}<path d="${j}" fill="none" stroke="#e08a00" stroke-width="3"/><path d="M208 ${Y(v1)} H320" stroke="#e0452f" stroke-width="5" stroke-linecap="round"/></g>` : '')
      + h.T(32, Y(5) + 5, '5', 'font-size="14"') + h.T(32, Y(0) + 5, '0', 'font-size="14"') + (dig ? h.T(26, Y(2.5) + 5, '2.5', 'font-size="14"') : '') + h.T(28, 34, 'volts', 'font-size="14"') + h.T(100, 156, `sent: ${v0} V`, 'font-size="15" font-weight="700"') + h.T(178, 156, 'noise', 'font-size="14"') + (res ? h.T(266, 156, `arrived: ${res.v} V`, 'font-size="15" font-weight="700"') + h.T(200, 24, `The receiver records ${res.r}`, 'font-size="17" font-weight="700"') : '')); }
};
// Selective breeding of mustard plants by leaf hairs. Generation 1 averages 8 hairs. The averages of the first two lines are the set's own; the third line follows the same direction.
const HAIR = { most: [8, 12, 17, 21], any: [8, 8, 9, 8], few: [8, 5, 3, 2] };
SIMS.breed = {
  title: 'Simulation: choosing the parent plants', run: 'Grow the plants', row: 'Test', wrap: true, data: 'Average number of hairs on a leaf',
  ctl: [{ key: 'p', label: 'Plants chosen as parents in each generation', head: 'Parents chosen', opts: [['most', 'Line A: most hairs'], ['any', 'Line B: by chance'], ['few', 'Line C: fewest hairs']] },
    { key: 'g', label: 'Generation to measure', head: 'Generation', opts: [[1, '1'], [2, '2'], [3, '3'], [4, '4']] }],
  out: [{ key: 'n', head: 'Average hairs', unit: '' }],
  plan: ['most', 'any'].flatMap(p => [1, 2, 3, 4].map(g => ({ p, g }))),
  calc(s){ return { n: String(HAIR[s.p][s.g - 1]) }; },
  scene(s, res, go, h){ const avg = HAIR[s.p][s.g - 1], move = !!res && go && !calm(); let out = '', seed = 4 + s.g; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
    for (let i = 0; i < 4; i++) { const cx = 40 + i * 58, n = res ? Math.max(0, Math.round(avg + rnd() * 5)) : 0; let hr = ''; for (let k = 0; k < n; k++) { const a = Math.PI * (0.12 + 1.76 * (k + 0.5) / n) + Math.PI / 2, x = 19 * Math.cos(a), y = 34 * Math.sin(a); hr += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(6 * Math.cos(a)).toFixed(1)} ${(6 * Math.sin(a)).toFixed(1)}" stroke="#10262d" stroke-width="1.5"/>`; }
      out += `<g transform="translate(${cx},92)"><path d="M0 34 V52" stroke="#3f7d4f" stroke-width="4"/><ellipse rx="19" ry="34" fill="#6fb06a" stroke="#1d5c3a" stroke-width="1.5"/><path d="M0 34 V-24" stroke="#1d5c3a" stroke-width="1.3"/>${hr}</g>`; }
    return h.svg(360, 172, `Leaves of mustard plants in generation ${s.g}, ${{ most: 'Line A, with parents that have the most hairs', any: 'Line B, with parents picked by chance', few: 'Line C, with parents that have the fewest hairs' }[s.p]}.${res ? ` The average is ${res.n} hairs on a leaf.` : ''}`,
      `<g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="0.9s" fill="freeze"/>' : '>'}${out}</g>` + h.T(126, 26, lab(this.ctl[0], s.p), 'font-size="16" font-weight="700"') + h.T(126, 166, 'four of the 100 plants', 'font-size="14"') + h.T(302, 60, `Generation ${s.g}`, 'font-size="15" font-weight="700"') + (res ? h.T(302, 98, res.n, 'font-size="28" font-weight="700"') + h.T(302, 120, 'hairs on a leaf', 'font-size="14"') + h.T(302, 138, '(average)', 'font-size="14"') : '')); }
};
// Hot water (60 C) in a wrapped cup in a 20 C room: Newton's law of cooling, with the set's own temperatures after 20 minutes.
const WRAPT = { none: 38, paper: 42, wool: 47, foam: 53 };
SIMS.wrapcup = {
  title: 'Simulation: four cups of hot water', run: 'Wait and read the thermometer', row: 'Test', wrap: true, data: 'Four cups of hot water (all started at 60 °C)', cap: 'My data (every cup starts at 60 °C)',
  ctl: [{ key: 'w', label: 'Wrap around the cup', head: 'Wrap', opts: [['none', 'None'], ['paper', 'Paper'], ['wool', 'Wool cloth'], ['foam', 'Plastic foam']] }, { key: 't', label: 'Time on the table', head: 'Time', opts: [[10, '10 min'], [20, '20 min'], [40, '40 min']] }],
  out: [{ key: 'T', head: 'Water temperature', unit: '°C' }],
  plan: ['none', 'paper', 'wool', 'foam'].map(w => ({ w, t: 20 })),
  calc(s){ return { T: String(Math.round(20 + 40 * Math.pow((WRAPT[s.w] - 20) / 40, s.t / 20))) }; },
  scene(s, res, go, h){ const T = res ? +res.T : 60, col = { none: 'none', paper: '#e9dcc0', wool: '#8d6aa8', foam: '#9cc7d8' }[s.w], y = 140 - T * 1.35, move = !!res && go && !calm(), name = lab(this.ctl[0], s.w);
    return h.svg(360, 172, `A cup of water with ${s.w === 'none' ? 'no wrap' : 'a wrap of ' + name.toLowerCase()} in a room at 20 degrees Celsius.${res ? ` After ${s.t} minutes the water is at ${res.T} degrees Celsius.` : ' The water starts at 60 degrees Celsius.'}`,
      `<path d="M20 154 H250" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>${s.w === 'none' ? '' : `<path d="M70 56 L160 56 L150 152 L80 152 Z" fill="${col}" stroke="#10262d" stroke-width="1.5"/>`}<path d="M80 50 L150 50 L142 152 L88 152 Z" fill="#fff" stroke="#10262d" stroke-width="2"/><path d="M82 66 L148 66 L141 150 L89 150 Z" fill="${T > 50 ? '#f6b26b' : T > 42 ? '#f3d19c' : '#dfe6d8'}"/><rect x="74" y="42" width="82" height="9" rx="3" fill="#5b6b73"/>`
      + `<rect x="206" y="50" width="12" height="96" rx="6" fill="#fff" stroke="#10262d" stroke-width="1.5"/><rect x="209" y="${y.toFixed(1)}" width="6" height="${(142 - y).toFixed(1)}" fill="#e0452f">${move ? `<animate attributeName="y" from="59" to="${y.toFixed(1)}" dur="1.2s" fill="freeze"/><animate attributeName="height" from="83" to="${(142 - y).toFixed(1)}" dur="1.2s" fill="freeze"/>` : ''}</rect>`
      + h.T(115, 30, name === 'None' ? 'No wrap' : name, 'font-size="17" font-weight="700"') + h.T(300, 60, res ? `after ${s.t} min` : 'at the start', 'font-size="15"') + h.T(300, 94, `${res ? res.T : 60}°C`, 'font-size="25" font-weight="700"') + h.T(300, 126, 'room: 20°C', 'font-size="14"')); }
};
// Cold and warm water mixed in a foam cup: energy lost = energy gained, so the mix is the average of 20 C and 60 C weighted by mass.
SIMS.mixwater = {
  title: 'Simulation: mixing warm and cold water', run: 'Mix the water', wrap: true, data: 'Cold water at 20 °C mixed with warm water at 60 °C',
  ctl: [{ key: 'c', label: 'Cold water, 20 °C', head: 'Cold, 20 °C', opts: [[100, '100 g'], [200, '200 g'], [300, '300 g']] }, { key: 'w', label: 'Warm water, 60 °C', head: 'Warm, 60 °C', opts: [[100, '100 g'], [200, '200 g'], [300, '300 g']] }],
  out: [{ key: 'T', head: 'Mix', unit: '°C' }],
  plan: [{ c: 100, w: 100 }, { c: 100, w: 300 }, { c: 300, w: 100 }, { c: 200, w: 200 }],
  calc(s){ return { T: String(+((s.c * 20 + s.w * 60) / (s.c + s.w)).toFixed(0)) }; },
  scene(s, res, go, h){ const hc = s.c / 10, hw = s.w / 10, T = res ? +res.T : 0, move = !!res && go && !calm(), f = (T - 20) / 40, mixc = `rgb(${Math.round(120 + 126 * f)},${Math.round(180 - 10 * f)},${Math.round(220 - 120 * f)})`;
    const cup = (x, hh, c, w) => `<rect x="${x}" y="${150 - hh}" width="${w}" height="${hh}" fill="${c}"/><path d="M${x - 1} 82 V151 H${x + w + 1} V82" fill="none" stroke="#10262d" stroke-width="2.5"/>`;
    return h.svg(360, 172, `${s.c} grams of cold water at 20 degrees Celsius and ${s.w} grams of warm water at 60 degrees Celsius.${res ? ` The mix ends at ${res.T} degrees Celsius.` : ''}`,
      cup(24, hc, '#78b4dc', 52) + cup(104, hw, '#f6aa64', 52) + `<path d="M172 118 h28 m-9 -7 l9 7 l-9 7" fill="none" stroke="currentColor" stroke-width="3"/>` + `<g${move ? ' opacity="0.15"><animate attributeName="opacity" from="0.15" to="1" dur="1s" fill="freeze"/>' : '>'}${cup(222, res ? hc + hw : 0, mixc, 70)}</g>`
      + h.T(50, 62, '20°C', 'font-size="17" font-weight="700"') + h.T(130, 62, '60°C', 'font-size="17" font-weight="700"') + h.T(257, 50, res ? `${res.T}°C` : 'mix', 'font-size="24" font-weight="700"') + h.T(50, 167, `${s.c} g`, 'font-size="15"') + h.T(130, 167, `${s.w} g`, 'font-size="15"') + h.T(257, 167, `${s.c + s.w} g`, 'font-size="15"')); }
};
// A pizza box solar oven after 30 minutes in the same sunlight. Each feature multiplies the rise above 24 C: a black floor takes in more light, a foil
// flap sends in more light, and newspaper walls slow the loss. The factors are set so that the four planned ovens give the set's own data.
SIMS.oven = {
  title: 'Simulation: building a solar oven', run: 'Leave it in the sun', row: 'Oven', names: ['A', 'B', 'C', 'D'], wrap: true, data: 'Temperature inside each oven after 30 minutes (all started at 24 °C)', cap: 'My data (every oven starts at 24 °C)',
  ctl: [{ key: 'b', label: 'Black paper on the floor', head: 'Black floor', opts: [[0, 'No'], [1, 'Yes']] }, { key: 'f', label: 'Foil flap', head: 'Foil flap', opts: [[0, 'No'], [1, 'Yes']] }, { key: 'n', label: 'Newspaper in the walls', head: 'Newspaper walls', opts: [[0, 'No'], [1, 'Yes']] }],
  out: [{ key: 'T', head: 'After 30 minutes', unit: '°C' }],
  plan: [{ b: 0, f: 0, n: 0 }, { b: 1, f: 0, n: 0 }, { b: 1, f: 1, n: 0 }, { b: 1, f: 1, n: 1 }],
  calc(s){ return { T: String(Math.round(24 + 14 * (s.b ? 22 / 14 : 1) * (s.f ? 1.5 : 1) * (s.n ? 39 / 33 : 1))) }; },
  scene(s, res, go, h){ const move = !!res && go && !calm(), T = res ? +res.T : 24;
    return h.svg(360, 172, `A pizza box oven with a plastic window${s.b ? ', a black floor' : ''}${s.f ? ', a foil flap' : ''}${s.n ? ', newspaper in the walls' : ''}.${res ? ` After 30 minutes in the sun it is ${res.T} degrees Celsius inside.` : ' It starts at 24 degrees Celsius.'}`,
      `<circle cx="38" cy="34" r="18" fill="#ffc93c" stroke="#b98500" stroke-width="1.5"/><path d="M62 48 L110 92 M56 58 L96 96${s.f ? ' M64 38 L206 58 L168 96' : ''}" fill="none" stroke="#e0a800" stroke-width="3"${move ? ' stroke-dasharray="7 5"><animate attributeName="stroke-dashoffset" from="48" to="0" dur="1.2s" fill="freeze"/></path>' : '/>'}`
      + `<rect x="60" y="98" width="150" height="52" fill="${T > 55 ? '#ffc79a' : T > 42 ? '#ffe0bd' : '#fff4e2'}" stroke="#a9763f" stroke-width="5"/><path d="M80 98 H190" stroke="#8fd0e6" stroke-width="6"/>${s.b ? '<rect x="63" y="141" width="144" height="7" fill="#10262d"/>' : ''}${s.f ? '<path d="M210 98 L198 44" stroke="#aeb9bf" stroke-width="7" stroke-linecap="round"/>' : ''}${s.n ? '<g fill="#d8d8cc" stroke="#5b6b73"><circle cx="70" cy="108" r="6"/><circle cx="70" cy="121" r="6"/><circle cx="70" cy="134" r="6"/><circle cx="200" cy="108" r="6"/><circle cx="200" cy="121" r="6"/><circle cx="200" cy="134" r="6"/></g>' : ''}`
      + h.T(135, 128, `${T}°C`, 'font-size="24" font-weight="700" style="color:#10262d"') + h.T(135, 168, res ? 'after 30 minutes' : 'at the start', 'font-size="14"') + ['plastic window', s.b ? 'black floor' : '', s.f ? 'foil flap' : '', s.n ? 'newspaper walls' : ''].filter(Boolean).map((x, i) => h.T(292, 74 + i * 21, x, 'font-size="14"')).join('')); }
};
// A solid dissolved in 100 mL of water at 22 C. Calcium chloride releases thermal energy; potassium chloride takes it in. Example values.
const SOLID = { ca: { 5: 29, 10: 36, 15: 42, 20: 47 }, k: { 5: 20, 10: 18, 15: 16, 20: 14 } };
SIMS.warmer = {
  title: 'Simulation: dissolving a solid', run: 'Stir for one minute', row: 'Cup', wrap: true, data: 'Each cup held 100 milliliters of water at 22 °C', cap: 'My data (100 mL of water at 22 °C)',
  ctl: [{ key: 's', label: 'Solid stirred into the water', head: 'Solid', opts: [['ca', 'Calcium chloride'], ['k', 'Potassium chloride']] }, { key: 'g', label: 'Mass of the solid', head: 'Mass', opts: [[5, '5 g'], [10, '10 g'], [15, '15 g'], [20, '20 g']] }],
  out: [{ key: 'T', head: 'After 1 minute', unit: '°C' }],
  plan: [{ s: 'ca', g: 5 }, { s: 'ca', g: 10 }, { s: 'ca', g: 15 }, { s: 'ca', g: 20 }, { s: 'k', g: 10 }],
  calc(s){ return { T: String(SOLID[s.s][s.g]) }; },
  scene(s, res, go, h){ const T = res ? +res.T : 22, move = !!res && go && !calm(), y = 142 - T * 1.8;
    return h.svg(360, 172, `${s.g} grams of ${lab(this.ctl[0], s.s).toLowerCase()} and a foam cup with 100 milliliters of water at 22 degrees Celsius.${res ? ` After one minute the water is at ${res.T} degrees Celsius.` : ''}`,
      `<path d="M66 60 L166 60 L154 152 L78 152 Z" fill="#fff" stroke="#10262d" stroke-width="2.5"/><path d="M71 84 L161 84 L153 150 L79 150 Z" fill="${T > 40 ? '#f6b98f' : T > 24 ? '#f3dcb4' : T < 21 ? '#a9d3ec' : '#cfe8f2'}"/>${res ? '' : Array.from({ length: s.g }, (_, i) => `<rect x="${92 + (i % 10) * 5}" y="${34 - Math.floor(i / 10) * 6}" width="4.5" height="4.5" fill="#fff" stroke="#5b6b73"/>`).join('') + '<path d="M84 42 H150" stroke="#5b6b73" stroke-width="4" stroke-linecap="round"/>'}`
      + `<path d="M140 40 L116 138" stroke="#5b6b73" stroke-width="4" stroke-linecap="round"${res ? '' : ' opacity="0"'}>${move ? '<animateTransform attributeName="transform" type="translate" values="0 0;-12 0;10 0;0 0" dur="0.8s" repeatCount="2"/>' : ''}</path><rect x="206" y="42" width="12" height="104" rx="6" fill="#fff" stroke="#10262d" stroke-width="1.5"/><rect x="209" y="${y.toFixed(1)}" width="6" height="${(142 - y).toFixed(1)}" fill="#e0452f"/>`
      + h.T(296, 56, res ? 'after 1 minute' : 'at the start', 'font-size="14"') + h.T(296, 90, `${T}°C`, 'font-size="25" font-weight="700"') + h.T(296, 124, `${s.g} g`, 'font-size="15" font-weight="700"') + h.T(296, 143, lab(this.ctl[0], s.s).toLowerCase(), 'font-size="14"')); }
};
// A tied balloon at steady pressure: volume in proportion to the temperature in kelvins (Charles's law), so the distance around it goes as the cube root.
SIMS.balloon = {
  title: 'Simulation: one balloon, warm and cold', run: 'Wait 20 minutes and measure', row: 'Test', wrap: true, data: 'One balloon in four places',
  ctl: [{ key: 'T', label: 'Where the balloon is left', head: 'Place', opts: [[-18, 'Freezer (−18 °C)'], [4, 'Refrigerator (4 °C)'], [10, 'Cool porch (10 °C)'], [20, 'Classroom (20 °C)'], [60, 'Warm water (60 °C)']] }],
  out: [{ key: 'c', head: 'Distance around the balloon', unit: 'cm' }, { key: 'm', head: 'Mass', unit: 'g' }],
  plan: [{ T: -18 }, { T: 4 }, { T: 20 }, { T: 60 }],
  calc(s){ return { c: (60 * Math.cbrt((s.T + 273.15) / 293.15)).toFixed(1), m: '3.1' }; },
  scene(s, res, go, h){ const c = res ? +res.c : 60, r = 40 + (c - 60) * 3, move = !!res && go && !calm(), bg = { '-18': '#cfe3f5', 4: '#dcebf5', 20: '#f2efe6', 10: '#e6ecec', 60: '#f8d3b4' }[s.T], name = lab(this.ctl[0], s.T); let d = '', seed = 21; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; const v = 3 + (s.T + 18) / 14;
    for (let i = 0; i < 16; i++) { const a = rnd() * 6.283, q = Math.sqrt(rnd()) * (r - 9), x = 120 + q * Math.cos(a), y = 84 + q * Math.sin(a), b = rnd() * 6.283; d += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(-v * Math.cos(b)).toFixed(1)} ${(-v * Math.sin(b)).toFixed(1)}" stroke="#fff" stroke-width="1.5"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" fill="#fff"/>`; }
    return h.svg(360, 172, `A tied balloon. Place: ${name}.${res ? ` After 20 minutes the distance around it is ${res.c} centimeters. Its mass is still 3.1 grams.` : ' At the start the distance around it is 60.0 centimeters.'}`,
      `<rect x="24" y="16" width="192" height="138" rx="10" fill="${bg}" stroke="#5b6b73" stroke-width="2"/><circle cx="120" cy="84" r="${r.toFixed(1)}" fill="#d6402b" stroke="#8f2415" stroke-width="1.5">${move ? `<animate attributeName="r" from="40" to="${r.toFixed(1)}" dur="1.2s" fill="freeze"/>` : ''}</circle><path d="M116 ${(84 + r + 6).toFixed(1)} L120 ${(84 + r).toFixed(1)} L124 ${(84 + r + 6).toFixed(1)} Z" fill="#8f2415"/><path d="M${(120 - r).toFixed(1)} 84 q${r.toFixed(1)} 12 ${(2 * r).toFixed(1)} 0" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>${res ? d : ''}`
      + h.T(288, 52, name.replace(/ \(.*/, ''), 'font-size="16" font-weight="700"') + h.T(288, 71, name.replace(/.*\(|\)/g, ''), 'font-size="14"') + h.T(288, 104, `${c.toFixed(1)} cm`, 'font-size="20" font-weight="700"') + h.T(288, 122, 'around', 'font-size="14"') + h.T(120, 169, 'size change drawn larger', 'font-size="13"')); }
};
// Selection for antibiotic resistance. At the start 1 of every 1,000 bacteria is resistant. The antibiotic kills 99 of every 100 that are not; the
// survivors then multiply back to the full number without changing their shares, so the resistant share follows R / (R + N x 0.01) each round.
SIMS.resist = {
  title: 'Simulation: bacteria and an antibiotic', run: 'Test 1,000 bacteria', row: 'Test', wrap: true, small: true, data: 'Samples of 1,000 bacteria',
  ctl: [{ key: 'a', label: 'Broth', head: 'Broth', opts: [['yes', 'With antibiotic'], ['no', 'No antibiotic']] },
    { key: 'r', label: 'Rounds finished', head: 'Rounds', opts: [[1, '1'], [2, '2'], [3, '3']] }],
  out: [{ key: 'y', head: 'Resistant', unit: '' }, { key: 'n', head: 'Not resistant', unit: '' }],
  plan: ['yes', 'no'].flatMap(a => [1, 2, 3].map(r => ({ a, r }))),
  calc(s){ const y = s.a === 'yes' ? Math.round(1000 / (1 + 999 * Math.pow(0.01, s.r))) : 1; return { y: String(y), n: String(1000 - y) }; },
  scene(s, res, go, h){ const move = !!res && go && !calm(), k = res ? Math.round(+res.y / 10) : 0, dot = i => (i * 37) % 100 < k; let d = '';
    for (let i = 0; i < 100; i++) { const x = 18 + (i % 20) * 11.4, y = 48 + Math.floor(i / 20) * 19, on = dot(i); d += `<rect x="${x.toFixed(1)}" y="${y}" width="9" height="13" rx="4.5" fill="${res ? (on ? '#e0452f' : '#8fc1cf') : '#cfd8dc'}" stroke="#10262d" stroke-width="${on ? 1.6 : 0.8}"/>`; }
    return h.svg(360, 172, `A sample of bacteria after ${s.r} round${s.r > 1 ? 's' : ''} in broth ${s.a === 'yes' ? 'with' : 'without'} the antibiotic.${res ? ` Of 1,000 bacteria, ${res.y} ${res.y === '1' ? 'is' : 'are'} resistant and ${res.n} are not.` : ' The sample has not been tested yet.'}`,
      `<rect x="8" y="36" width="246" height="106" rx="14" fill="${s.a === 'yes' ? '#fff3d6' : '#eaf4f6'}" stroke="#5b6b73" stroke-width="2"/><g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="0.8s" fill="freeze"/>' : '>'}${d}</g>`
      + h.T(131, 24, `${s.a === 'yes' ? 'with' : 'no'} antibiotic, round ${s.r}`, 'font-size="16" font-weight="700"') + h.T(131, 162, 'each shape stands for 10 bacteria', 'font-size="14"')
      + (res ? h.T(306, 72, res.y, 'font-size="26" font-weight="700"') + h.T(306, 92, 'resistant (red)', 'font-size="14"') + h.T(306, 112, 'in 1,000', 'font-size="14"') : h.T(306, 90, 'not tested', 'font-size="15"'))); }
};
// Gravity: F = G M m / r^2 for a 100 kg probe, with Earth's G M = 3.986 x 10^14 m^3/s^2 (399, 100, 25 N at 10,000, 20,000 and 40,000 km), given to two figures.
SIMS.pull = {
  title: 'Simulation: the pull on a space probe', run: 'Measure the pull', row: 'Test', wrap: true, data: 'Pull on a 100 kg probe',
  ctl: [{ key: 'm', label: 'Mass of the planet', head: 'Planet mass', opts: [[1, 'Same as Earth'], [2, '2 times Earth'], [4, '4 times Earth']] },
    { key: 'd', label: 'Distance from the center of the planet', head: 'Distance (km)', opts: [[10000, '10,000'], [20000, '20,000'], [40000, '40,000']] }],
  out: [{ key: 'f', head: 'Pull of gravity', unit: 'N' }],
  plan: [{ m: 1, d: 10000 }, { m: 2, d: 10000 }, { m: 4, d: 10000 }, { m: 1, d: 20000 }, { m: 1, d: 40000 }],
  calc(s){ const F = 3.986e14 * s.m * 100 / Math.pow(s.d * 1000, 2); return { f: Number(F.toPrecision(2)).toLocaleString('en-US') }; },
  scene(s, res, go, h){ const R = 21 + s.m * 4.5, x = { 10000: 118, 20000: 186, 40000: 310 }[s.d], n = res ? +res.f.replace(/,/g, '') : 0, L = res ? 9 + 4 * Math.log2(n / 25) : 0, move = !!res && go && !calm();
    return h.svg(360, 172, `A space probe ${lab(this.ctl[1], s.d)} kilometers from the center of a planet with ${s.m === 1 ? 'the same mass as Earth' : `${s.m} times the mass of Earth`}.${res ? ` The planet pulls on the probe with a force of ${res.f} newtons.` : ''}`,
      `<rect x="0" y="0" width="360" height="172" rx="10" fill="#0d2230"/><g fill="#fff" color="#fff"><circle cx="90" cy="22" r="1.4"/><circle cx="250" cy="38" r="1.4"/><circle cx="338" cy="60" r="1.4"/><circle cx="160" cy="118" r="1.2"/><circle cx="46" cy="90" r="${R}" fill="#4a90b8" stroke="#bfe0ee" stroke-width="2"/><path d="M46 90 H${x}" stroke="#9fb0b6" stroke-width="1.5" stroke-dasharray="4 4"/><rect x="${x - 7}" y="81" width="14" height="18" rx="2" fill="#d7dee1"/><path d="M${x - 21} 90 h13 M${x + 8} 90 h13" stroke="#ffc93c" stroke-width="9"/>`
      + (res ? `<path d="M${x} 66 h${-L} m8 -6 l-8 6 l8 6" fill="none" stroke="#ff8a6b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${move ? '<animate attributeName="opacity" values="0;1;0.3;1" dur="1.2s" fill="freeze"/>' : ''}</path>` : '')
      + h.T(200, 28, res ? `pull: ${res.f} newtons` : 'not measured yet', 'font-size="19" font-weight="700"') + h.T(180, 142, `planet: ${s.m === 1 ? 'same mass as Earth' : `${s.m} times Earth's mass`}`, 'font-size="15"') + h.T(180, 162, `distance: ${lab(this.ctl[1], s.d)} km (not to scale)`, 'font-size="15"') + '</g>'); }
};
// Seasons: height of the noon Sun = 90 - |latitude - declination|, declination 23.4, 0 and -23.4 degrees; hours of daylight for those latitudes and dates (U.S.
// Naval Observatory lengths, to the nearest hour; 40 degrees south mirrors 40 degrees north); distance to the Sun to the nearest million km.
const SEAS = { jun: { t: 23.4, d: 152, day: { 40: 15, '-40': 9, 60: 19 } }, mar: { t: 0, d: 149, day: { 40: 12, '-40': 12, 60: 12 } }, dec: { t: -23.4, d: 147, day: { 40: 9, '-40': 15, 60: 6 } } };
SIMS.sunlight = {
  title: 'Simulation: sunlight through the year', run: 'Measure the sunlight', row: 'Place, date', wrap: true, data: 'Sunlight at three places',
  tag: s => `${{ 40: '40° N', '-40': '40° S', 60: '60° N' }[s.p]}, ${{ jun: 'June', dec: 'Dec.', mar: 'March' }[s.t]}`,
  ctl: [{ key: 'p', label: 'Place (latitude)', head: 'Place', opts: [[40, '40° N'], [-40, '40° S'], [60, '60° N']] },
    { key: 't', label: 'Date', head: 'Date', opts: [['jun', 'June 21'], ['dec', 'December 21'], ['mar', 'March 21']] }],
  out: [{ key: 'h', head: 'Noon Sun', unit: '' }, { key: 'l', head: 'Daylight (hours)', unit: '' }, { key: 'd', head: 'Sun\'s distance (million km)', unit: '' }],
  plan: [40, -40, 60].flatMap(p => ['jun', 'dec'].map(t => ({ p, t }))),
  calc(s){ const S = SEAS[s.t]; return { h: `${Math.round(90 - Math.abs(s.p - S.t))}°`, l: String(S.day[s.p]), d: String(S.d) }; },
  scene(s, res, go, h){ const S = SEAS[s.t], el = 90 - Math.abs(s.p - S.t), a = el * Math.PI / 180, gx = 104, gy = 132, w = 20, r = 104, ux = Math.cos(a), uy = -Math.sin(a), half = w / Math.sin(a) / 2, move = !!res && go && !calm();
    const y2 = gy + uy * r, end = q => `${(gx + ux * r + q * Math.sin(a) * w / 2).toFixed(1)} ${(y2 + q * Math.cos(a) * w / 2).toFixed(1)}`; // the beam is w wide, square to its own direction
    return h.svg(360, 172, `Noon sunlight at latitude ${lab(this.ctl[0], s.p)} on ${lab(this.ctl[1], s.t)}.${res ? ` The Sun is ${res.h} above the horizon, so a beam of sunlight covers ${el > 60 ? 'a small patch' : el > 45 ? 'a wider patch' : 'a wide patch'} of ground. There are ${res.l} hours of daylight. The Sun is ${res.d} million kilometers away.` : ''}`,
      `<path d="M8 ${gy} H236" stroke="#3f7d4f" stroke-width="5"/>` + (res ? `<g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="0.9s" fill="freeze"/>' : '>'}<path d="M${gx - half} ${gy - 2} L${end(-1)} L${end(1)} L${gx + half} ${gy - 2} Z" fill="#ffd95e" opacity="0.75"/><path d="M${(gx - half).toFixed(1)} ${gy} H${(gx + half).toFixed(1)}" stroke="#e08a00" stroke-width="7"/><circle cx="${(gx + ux * r).toFixed(1)}" cy="${y2.toFixed(1)}" r="14" fill="#ffc93c" stroke="#e08a00" stroke-width="2"/></g>${h.T(120, 156, 'ground lit by one beam', 'font-size="14"')}` : h.T(122, 86, 'noon, not measured yet', 'font-size="15"'))
      + h.T(298, 26, lab(this.ctl[0], s.p), 'font-size="17" font-weight="700"') + h.T(298, 45, lab(this.ctl[1], s.t), 'font-size="15"')
      + (res ? h.T(298, 78, `noon Sun ${res.h}`, 'font-size="16" font-weight="700"') + h.T(298, 102, `${res.l} h of daylight`, 'font-size="15"') + h.T(298, 128, 'Sun is', 'font-size="14"') + h.T(298, 146, `${res.d} million km`, 'font-size="15"') + h.T(298, 163, 'away', 'font-size="14"') : '')); }
};
// Coulomb's law between two small charged balls: force = 64 x (units of charge on Ball B) / (distance in cm)^2 millinewtons; like charges push, unlike charges pull.
SIMS.charge = {
  title: 'Simulation: two charged balls', run: 'Measure the force', row: 'Test', wrap: true, data: 'Force between the balls',
  ctl: [{ key: 'q', label: 'Charge on Ball B (Ball A is always positive)', head: 'Ball B', opts: [[1, '+1 unit'], [2, '+2 units'], [-1, '−1 unit'], [-2, '−2 units']] },
    { key: 'd', label: 'Distance between the balls', head: 'Distance', opts: [[2, '2 cm'], [4, '4 cm'], [8, '8 cm']] }],
  out: [{ key: 'f', head: 'Force (mN)', unit: '' }, { key: 'w', head: 'What the force does', unit: '' }],
  plan: [{ q: 1, d: 2 }, { q: 1, d: 4 }, { q: 1, d: 8 }, { q: 2, d: 4 }, { q: -1, d: 4 }],
  calc(s){ return { f: String(64 * Math.abs(s.q) / (s.d * s.d)), w: s.q > 0 ? 'Pushes apart' : 'Pulls together' }; },
  scene(s, res, go, h){ const ax = 70, bx = ax + 34 + s.d * 22, L = res ? 12 + 6 * Math.log2(+res.f + 1) : 0, out = s.q > 0 ? 1 : -1, move = !!res && go && !calm();
    const ar = (x, dir) => `<path d="M${x - dir * L / 2} 44 h${dir * L} m${-dir * 8} -6 l${dir * 8} 6 l${-dir * 8} 6" fill="none" stroke="#e0452f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const ball = (x, t, c, n) => `<circle cx="${x}" cy="84" r="17" fill="${c}" stroke="#10262d" stroke-width="1.6"/><g color="#fff">${h.T(x, 90, t, 'font-size="16" font-weight="700"')}</g>${h.T(x, 120, n, 'font-size="15" font-weight="700"')}`;
    return h.svg(360, 172, `Ball A, positively charged, and Ball B, with a charge of ${lab(this.ctl[0], s.q)}, ${s.d} centimeters apart.${res ? ` Each ball feels a force of ${res.f} millinewtons. The force ${s.q > 0 ? 'pushes the balls apart' : 'pulls the balls together'}.` : ''}`,
      `<path d="M${ax + 17} 84 H${bx - 17}" stroke="#9fb0b6" stroke-width="1.5" stroke-dasharray="4 4"/>` + ball(ax, '+', '#c0392b', 'Ball A') + ball(bx, s.q > 0 ? '+'.repeat(s.q) : '−'.repeat(-s.q), s.q > 0 ? '#c0392b' : '#2f6ea5', 'Ball B')
      + (res ? `<g>${ar(ax, -out)}${ar(bx, out)}${move ? '<animate attributeName="opacity" values="0;1;0.3;1" dur="1.2s" fill="freeze"/>' : ''}</g>` + h.T(180, 22, `${res.f} mN, ${s.q > 0 ? 'pushed apart' : 'pulled together'}`, 'font-size="18" font-weight="700"') : h.T(180, 22, 'not measured yet', 'font-size="16"')) + h.T(180, 158, `${s.d} cm apart (drawn larger)`, 'font-size="15"')); }
};
// Light that reaches a window is reflected, absorbed or transmitted, and the three shares add up to 100 percent. Example values for four kinds of glass.
const PANE = { clear: { v: [8, 2], i: [7, 13] }, tint: { v: [5, 50], i: [5, 55] }, coat: { v: [10, 15], i: [65, 20] }, mirror: { v: [55, 25], i: [55, 30] } };
SIMS.pane = {
  title: 'Simulation: light meets a window', run: 'Shine the light', row: 'Glass, light', wrap: true, data: 'What happens to 100 units of light',
  tag: s => `${{ clear: 'Clear', tint: 'Tinted', coat: 'Coated', mirror: 'Mirror film' }[s.g]}, ${s.l === 'v' ? 'visible' : 'infrared'}`,
  ctl: [{ key: 'g', label: 'Kind of glass', head: 'Glass', opts: [['clear', 'Clear'], ['tint', 'Tinted'], ['coat', 'Coated'], ['mirror', 'Mirror film']] },
    { key: 'l', label: 'Kind of light', head: 'Light', opts: [['v', 'Visible'], ['i', 'Infrared']] }],
  out: [{ key: 'r', head: 'Reflected', unit: '' }, { key: 'a', head: 'Absorbed', unit: '' }, { key: 'p', head: 'Passes through', unit: '' }],
  plan: ['clear', 'tint', 'coat'].flatMap(g => ['v', 'i'].map(l => ({ g, l }))),
  calc(s){ const [r, a] = PANE[s.g][s.l]; return { r: String(r), a: String(a), p: String(100 - r - a) }; },
  scene(s, res, go, h){ const c = s.l === 'v' ? '#e0a800' : '#c0392b', col = { clear: '#d9eef5', tint: '#7b8a92', coat: '#bfe3d2', mirror: '#c3c9d6' }[s.g], move = !!res && go && !calm(), W = n => Math.max(1.5, n * 0.2).toFixed(1);
    const beam = (d, n) => `<path d="${d}" stroke="${c}" stroke-width="${W(n)}" fill="none"/>`;
    return h.svg(360, 172, `${lab(this.ctl[1], s.l)} light shines on ${s.g === 'mirror' ? 'glass with a mirror film' : lab(this.ctl[0], s.g).toLowerCase() + ' glass'}.${res ? ` Of 100 units, ${res.r} are reflected, ${res.a} are absorbed and ${res.p} pass through.` : ''}`,
      beam('M20 40 L172 84', 100) + (res ? `<g${move ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="0.9s" fill="freeze"/>' : '>'}${beam('M172 84 L50 122', +res.r)}${beam('M186 88 L340 132', +res.p)}</g>` : '') + `<rect x="170" y="24" width="18" height="122" fill="${col}" stroke="#10262d" stroke-width="1.6"/>`
      + h.T(76, 24, '100 units in', 'font-size="15" font-weight="700"') + h.T(178, 164, `${s.g === 'mirror' ? 'mirror film' : lab(this.ctl[0], s.g).toLowerCase() + ' glass'}, ${s.l === 'v' ? 'visible' : 'infrared'} light`, 'font-size="15"')
      + (res ? h.T(68, 145, `${res.r} reflected`, 'font-size="15" font-weight="700"') + h.T(276, 40, `${res.a} absorbed`, 'font-size="15" font-weight="700"') + h.T(276, 58, 'by the glass', 'font-size="14"') + h.T(278, 84, `${res.p} pass through`, 'font-size="15" font-weight="700"') : '')); }
};
// ===== Third set of Massachusetts tasks (items/s8-ma3.js and items/s5-ma3.js; sources are in their headers) =====
const pop = (on, body) => `<g${on ? ' opacity="0"><animate attributeName="opacity" from="0" to="1" dur="0.9s" fill="freeze"/>' : '>'}${body}</g>`;
// Three wells in flat layers. The ground is 10 m lower at each well, so the same layer is met 10 m nearer the surface. Layers from young to old.
const STRAT = [['Sandstone', 'Leaf prints', '#e3c078'], ['Shale', 'Fan shells', '#8d9aa3'], ['Volcanic ash', 'None', '#f1efe9'], ['Limestone', 'Spiral shells', '#c9d3c0'], ['Mudstone', 'None', '#a07a5c']];
SIMS.cores = {
  title: 'Simulation: drilling the three wells', run: 'Drill and pull up the rock', row: 'Sample', wrap: true, cap: 'Table 1: Rock samples (my data)', data: 'Table 1: Rock samples from the wells',
  tag: s => `Well ${s.w}, ${s.d}\u00a0m`,
  ctl: [{ key: 'w', label: 'Well', head: 'Well', opts: [[1, 'Well 1'], [2, 'Well 2'], [3, 'Well 3']] }, { key: 'd', label: 'Depth below the ground', head: 'Depth', opts: [[10, '10 m'], [20, '20 m'], [30, '30 m']] }],
  out: [{ key: 'r', head: 'Rock', unit: '' }, { key: 'f', head: 'Fossils', unit: '' }],
  plan: [1, 2, 3].flatMap(w => [10, 20, 30].map(d => ({ w, d }))),
  calc(s){ const L = STRAT[s.w - 1 + s.d / 10 - 1]; return { r: L[0], f: L[1] }; },
  scene(s, res, go, h){ const L = STRAT[s.w - 1 + s.d / 10 - 1], top = 26 + (s.w - 1) * 16, y = top + s.d * 2.4, x = 66 + (s.w - 1) * 62, move = !!res && go && !calm();
    const land = `<path d="M20 26 H97 V42 H159 V58 H232 V158 H20 Z" fill="#d9cdb8" stroke="#5f4b32" stroke-width="2"/><path d="M20 26 H97 V42 H159 V58 H232" fill="none" stroke="#3f7d4f" stroke-width="5"/>`;
    const wells = [1, 2, 3].map(w => h.T(66 + (w - 1) * 62, 20 + (w - 1) * 16, `Well ${w}`, `font-size="14"${w === s.w ? ' font-weight="700"' : ''}`)).join('');
    const mark = L[1] === 'None' ? '' : L[1] === 'Leaf prints' ? '<path d="M298 98 q-16 -14 0 -30 q16 16 0 30 M298 102 V72" fill="#5b7f3a" stroke="#10262d" stroke-width="1.5"/>' : L[1] === 'Fan shells' ? '<path d="M298 100 L280 78 Q298 62 316 78 Z M298 100 L290 72 M298 100 L306 72" fill="#fff" stroke="#10262d" stroke-width="1.5"/>' : '<path d="M298 86 q0 -5 5 -5 q8 0 8 8 q0 12 -13 12 q-16 0 -16 -16 q0 -19 20 -19" fill="none" stroke="#10262d" stroke-width="3.5" stroke-linecap="round"/>';
    return h.svg(360, 172, `Three wells on ground that steps down from Well 1 to Well 3. The drill is in Well ${s.w} at a depth of ${s.d} meters.${res ? ` The sample is ${res.r.toLowerCase()}. Fossils: ${res.f.toLowerCase()}.` : ''}`,
      land + wells + `<path d="M${x} ${top} V${y}" stroke="#10262d" stroke-width="7"/><path d="M${x} ${top} V${y}" stroke="#fff" stroke-width="3"/><circle cx="${x}" cy="${y}" r="7" fill="${res ? L[2] : '#fff'}" stroke="#e8492e" stroke-width="3"/>`
      + h.T(298, 24, `Well ${s.w}, ${s.d} m`, 'font-size="16" font-weight="700"') + (res ? pop(move, `<rect x="264" y="56" width="68" height="58" rx="8" fill="${L[2]}" stroke="#10262d" stroke-width="2"/>${mark}`) + h.T(298, 136, res.r, 'font-size="16" font-weight="700"') + h.T(298, 155, res.f === 'None' ? 'no fossils' : res.f.toLowerCase(), 'font-size="14"') : h.T(298, 90, 'not drilled yet', 'font-size="14"'))); }
};
// Tides: the range is largest when Sun, Moon and Earth are in line (new and full Moon) and smallest at the quarters. Heights are example values.
const TIDE = { new: [3.0, 0.2], q1: [2.4, 0.8], full: [3.0, 0.2], q3: [2.4, 0.8] };
SIMS.tide = {
  title: 'Simulation: the harbor and the Moon', run: 'Read the depth pole', row: 'Reading', wrap: true, cap: 'Table 1: Depth of the water (my data)', data: 'Table 1: Depth of the water at the harbor gate',
  tag: s => `${{ new: 'New Moon', q1: 'First quarter', full: 'Full Moon', q3: 'Third quarter' }[s.p]}, ${s.t}`,
  ctl: [{ key: 'p', label: 'Phase of the Moon', head: 'Moon', opts: [['new', 'New Moon'], ['q1', 'First quarter'], ['full', 'Full Moon'], ['q3', 'Third quarter']] }, { key: 't', label: 'Tide', head: 'Tide', opts: [['high', 'High tide'], ['low', 'Low tide']] }],
  out: [{ key: 'd', head: 'Depth', unit: 'm' }],
  plan: ['new', 'q1', 'full', 'q3'].flatMap(p => ['high', 'low'].map(t => ({ p, t }))),
  calc(s){ return { d: TIDE[s.p][s.t === 'high' ? 0 : 1].toFixed(1) }; },
  scene(s, res, go, h){ const M = { new: [92, 62], q1: [142, 112], full: [192, 62], q3: [142, 14] }[s.p], d = res ? +res.d : null, y = v => 140 - v * 32, move = !!res && go && !calm();
    const pole = `<rect x="292" y="38" width="12" height="102" fill="#fff" stroke="#10262d" stroke-width="1.5"/>` + [0, 1, 2, 3].map(v => `<path d="M284 ${y(v)} H304" stroke="#10262d" stroke-width="1.5"/>` + h.T(276, y(v) + 5, String(v), 'font-size="14"')).join('');
    return h.svg(360, 172, `The Sun, Earth and Moon seen from above Earth's North Pole at ${{ new: 'new Moon: the Moon is between the Sun and Earth', q1: 'first quarter: the Moon is to the side, at a right angle', full: 'full Moon: Earth is between the Sun and the Moon', q3: 'third quarter: the Moon is to the other side, at a right angle' }[s.p]}.${res ? ` The water at the harbor gate is ${res.d} meters deep at ${s.t} tide.` : ''}`,
      `<circle cx="142" cy="62" r="50" fill="none" stroke="#7c8a92" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M0 20 A48 48 0 0 1 0 104 Z" fill="#ffc93c" stroke="#e0a800" stroke-width="2"/><circle cx="142" cy="62" r="17" fill="#4a90b8" stroke="#10262d" stroke-width="1.5"/><circle cx="${M[0]}" cy="${M[1]}" r="8" fill="#e6e6e0" stroke="#10262d" stroke-width="1.5"/>`
      + h.T(24, 122, 'Sun', 'font-size="14"') + h.T(142, 96, 'Earth', 'font-size="14"') + h.T(124, 150, lab(this.ctl[0], s.p), 'font-size="16" font-weight="700"') + h.T(124, 167, 'sizes not to scale', 'font-size="14"')
      + (res ? pop(move, `<rect x="306" y="${y(d)}" width="44" height="${140 - y(d)}" fill="#6db7dc"/>`) : '') + pole + `<path d="M284 140 H352" stroke="#5f4b32" stroke-width="4"/>` + h.T(304, 24, res ? `${res.d} m deep` : 'depth pole', 'font-size="16" font-weight="700"') + h.T(304, 160, `${s.t} tide`, 'font-size="15"')); }
};
// Female squash flowers bagged so that only a set number of bee visits is allowed. More visits bring more pollen; about 8 to 12 visits give a full crop.
const SQUASH = { 0: [0, 'No fruit'], 1: [3, '1.1'], 4: [10, '2.0'], 8: [16, '2.9'], 12: [17, '3.0'] };
SIMS.squash = {
  title: 'Simulation: bee visits and pumpkins', run: 'Count the pumpkins', row: 'Group', wrap: true, data: 'Data from the five groups (20 female flowers in each)', cap: 'My data (20 female flowers in each group)',
  names: ['A', 'B', 'C', 'D', 'E'],
  ctl: [{ key: 'v', label: 'Bee visits allowed to each flower', head: 'Bee visits', opts: [[0, '0'], [1, '1'], [4, '4'], [8, '8'], [12, '12']] }],
  out: [{ key: 'n', head: 'Flowers that became pumpkins', unit: '' }, { key: 'm', head: 'Average mass (kg)', unit: '' }],
  plan: [{ v: 0 }, { v: 1 }, { v: 4 }, { v: 8 }, { v: 12 }],
  calc(s){ return { n: String(SQUASH[s.v][0]), m: SQUASH[s.v][1] }; },
  scene(s, res, go, h){ const n = SQUASH[s.v][0], move = !!res && go && !calm(); let g = '';
    for (let i = 0; i < 20; i++) { const x = 28 + (i % 5) * 42, y = 40 + Math.floor(i / 5) * 32, r = 7 + (+SQUASH[s.v][1] || 0) * 2;
      g += res ? (i < n ? `<ellipse cx="${x}" cy="${y}" rx="${r + 2}" ry="${r - 1}" fill="#e8862e" stroke="#7a3d08" stroke-width="1.5"/><path d="M${x} ${y - r + 1} v-5" stroke="#3f7d4f" stroke-width="3"/>` : `<path d="M${x - 5} ${y + 4} q5 -10 10 0" fill="none" stroke="#8a7a55" stroke-width="3" stroke-linecap="round"/>`)
        : `<path d="M${x} ${y + 9} L${x - 11} ${y - 6} L${x - 4} ${y - 3} L${x} ${y - 11} L${x + 4} ${y - 3} L${x + 11} ${y - 6} Z" fill="#ffc93c" stroke="#b98500" stroke-width="1.5"/>`; }
    return h.svg(360, 172, `Twenty female pumpkin flowers. Bee visits allowed to each: ${s.v}.${res ? ` ${n === 0 ? 'None of the flowers became a pumpkin.' : `${n} of them became pumpkins, with an average mass of ${res.m} kilograms.`}` : ''}`,
      pop(move, g) + h.T(298, 30, `${s.v} bee visit${s.v === 1 ? '' : 's'}`, 'font-size="17" font-weight="700"') + h.T(298, 49, 'to each flower', 'font-size="14"') + (res ? h.T(298, 90, `${n} of 20`, 'font-size="22" font-weight="700"') + h.T(298, 110, 'became pumpkins', 'font-size="14"') + (n ? h.T(298, 140, `about ${res.m} kg each`, 'font-size="14"') : '') : '')); }
};
// Float or sink: a piece floats when its density is less than the liquid's. Densities inside the published ranges of four common plastics.
const PLAS = { A: 0.90, B: 0.95, C: 1.05, D: 1.38 }, LIQ = { alc: 0.93, wat: 1.00, salt: 1.15 };
SIMS.plastics = {
  title: 'Simulation: float or sink', run: 'Drop it in', row: 'Test', wrap: true, cap: 'Table 2: Float tests (my data)', data: 'Table 2: Float tests',
  ctl: [{ key: 'p', label: 'Plastic', head: 'Plastic', opts: [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D']] }, { key: 'l', label: 'Liquid', head: 'Liquid', opts: [['wat', 'Water'], ['alc', 'Alcohol mix'], ['salt', 'Salt water']] }],
  out: [{ key: 'r', head: 'Result', unit: '' }],
  plan: [...['A', 'B', 'C', 'D'].map(p => ({ p, l: 'wat' })), { p: 'A', l: 'alc' }, { p: 'B', l: 'alc' }, { p: 'C', l: 'salt' }, { p: 'D', l: 'salt' }],
  calc(s){ return { r: PLAS[s.p] < LIQ[s.l] ? 'Floats' : 'Sinks' }; },
  scene(s, res, go, h){ const fl = PLAS[s.p] < LIQ[s.l], move = !!res && go && !calm(), y = !res ? 24 : fl ? 56 : 134, col = { A: '#e8492e', B: '#f4f4f0', C: '#ffc93c', D: '#7fc4a8' }[s.p], liq = { wat: '#cfe8f2', alc: '#e9e2f5', salt: '#a9d3e6' }[s.l], name = lab(this.ctl[1], s.l);
    return h.svg(360, 172, `A piece of Plastic ${s.p} ${res ? `in a beaker of ${name.toLowerCase()}. It ${fl ? 'floats at the top' : 'sinks to the bottom'}.` : `held above a beaker of ${name.toLowerCase()}.`}`,
      `<rect x="72" y="62" width="126" height="90" fill="${liq}"/><path d="M70 40 V154 H200 V40" fill="none" stroke="#0f4c5c" stroke-width="3.5" stroke-linejoin="round"/><g><rect x="116" y="${y}" width="38" height="16" rx="4" fill="${col}" stroke="#10262d" stroke-width="2"/>${move ? `<animateTransform attributeName="transform" type="translate" from="0 ${24 - y}" to="0 0" dur="0.9s" fill="freeze"/>` : ''}</g>`
      + h.T(282, 34, `Plastic ${s.p}`, 'font-size="18" font-weight="700"') + h.T(282, 58, `in ${name.toLowerCase()}`, 'font-size="16"') + (res ? h.T(282, 104, fl ? 'floats' : 'sinks', 'font-size="24" font-weight="700"') : '')); }
};
// A small greenhouse on a night at 0 degrees outside. The rise above the outside temperature = heater power / (heat-loss rate of the cover x its area),
// so a cover that loses heat half as fast doubles the rise. Heat-loss rates and light percentages are inside published ranges for each cover.
const COVER = { glass: ['Glass', 90, 1.05], film: ['One plastic film', 86, 1.2], film2: ['Two plastic films', 76, 0.65], twin: ['Twin-wall panel', 82, 0.6] };
SIMS.cover = {
  title: 'Simulation: testing greenhouse covers', run: 'Test the cover', row: 'Test', wrap: true, small: true, cap: 'Table 3: Cover tests (my data)', data: 'Table 3: Cover tests',
  ctl: [{ key: 'c', label: 'Cover', head: 'Cover', opts: Object.keys(COVER).map(k => [k, COVER[k][0]]) }, { key: 'q', label: 'Heater', head: 'Heater', opts: [[1, 'Small'], [2, 'Large']] }],
  out: [{ key: 'l', head: 'Light let through', unit: '' }, { key: 't', head: 'Inside at night', unit: '°C' }],
  plan: Object.keys(COVER).map(c => ({ c, q: 1 })),
  calc(s){ const C = COVER[s.c]; return { l: `${C[1]}%`, t: String(Math.round(6.6 * s.q / C[2])) }; },
  scene(s, res, go, h){ const C = COVER[s.c], dbl = s.c === 'film2' || s.c === 'twin', move = !!res && go && !calm();
    return h.svg(360, 172, `A small greenhouse covered with ${C[0].toLowerCase()} and a ${s.q === 1 ? 'small' : 'large'} heater inside.${res ? ` The cover lets ${C[1]} percent of the light through. On a night when it is 0 degrees Celsius outside, the inside stays at ${res.t} degrees Celsius.` : ''}`,
      `<path d="M30 150 V84 L120 38 L210 84 V150 Z" fill="${dbl ? '#dcecf2' : '#eef7fa'}" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/>${dbl ? '<path d="M38 146 V89 L120 47 L202 89 V146" fill="none" stroke="#0f4c5c" stroke-width="2"/>' : ''}<path d="M10 152 H232" stroke="#5d8a54" stroke-width="5"/>`
      + [64, 92, 150, 178].map(x => `<path d="M${x} 148 v-14 m0 4 q-10 -2 -10 -10 q9 0 10 10 q1 -10 10 -10 q0 9 -10 10" fill="#5d8a54" stroke="#2f5a2c" stroke-width="1.5"/>`).join('') + `<rect x="110" y="${s.q === 2 ? 118 : 130}" width="22" height="${s.q === 2 ? 30 : 18}" rx="3" fill="#e8492e" stroke="#10262d" stroke-width="1.5"/>`
      + h.T(292, 28, C[0], 'font-size="15" font-weight="700"') + h.T(292, 47, `${s.q === 1 ? 'small' : 'large'} heater`, 'font-size="14"') + (res ? pop(move, h.T(120, 104, `${res.t}°C`, 'font-size="24" font-weight="700" fill="#10262d"')) + h.T(292, 84, `${C[1]}% of light`, 'font-size="16" font-weight="700"') + h.T(292, 102, 'gets through', 'font-size="14"') + h.T(292, 134, 'outside: 0°C', 'font-size="14"') : '')); }
};
// A box lined with one or two layers of a material around a microphone; the same speaker plays outside. Example values: soft, thick linings let less sound in.
const HUSH = { paper: ['Crumpled paper', 62, 58], towel: ['Towel', 57, 50], foam: ['Foam', 54, 46] };
SIMS.hush = {
  title: 'Simulation: testing the podcast box', run: 'Play the noise', row: 'Test', wrap: true, data: 'Data from the six tests (empty box: 68 decibels)', cap: 'My data (empty box: 68 decibels)',
  ctl: [{ key: 'm', label: 'Lining', head: 'Lining', opts: Object.keys(HUSH).map(k => [k, HUSH[k][0]]) }, { key: 'n', label: 'Layers', head: 'Layers', opts: [[1, '1 layer'], [2, '2 layers']] }],
  out: [{ key: 'd', head: 'Sound inside (decibels)', unit: '' }],
  plan: Object.keys(HUSH).flatMap(m => [1, 2].map(n => ({ m, n }))),
  calc(s){ return { d: String(HUSH[s.m][s.n]) }; },
  scene(s, res, go, h){ const col = { paper: '#e6dcc6', towel: '#8fbcd4', foam: '#ffd95e' }[s.m], w = s.n * 12, move = !!res && go && !calm();
    return h.svg(360, 172, `A box lined with ${s.n} layer${s.n > 1 ? 's' : ''} of ${HUSH[s.m][0].toLowerCase()}, with a microphone inside. A speaker plays noise outside.${res ? ` The sound inside is ${res.d} decibels.` : ''}`,
      `<rect x="14" y="66" width="34" height="56" rx="4" fill="#4a5257" stroke="#10262d" stroke-width="2"/><circle cx="31" cy="82" r="7" fill="#dfe6ea"/><circle cx="31" cy="104" r="11" fill="#dfe6ea"/>` + (res ? pop(move, [0, 1, 2].map(i => `<path d="M${56 + i * 9} ${84 - i * 6} q${8 + i * 2} ${10 + i * 6} 0 ${20 + i * 12}" fill="none" stroke="#e8492e" stroke-width="3" stroke-linecap="round"/>`).join('')) : '')
      + `<rect x="96" y="30" width="130" height="122" fill="${col}" stroke="#5f4b32" stroke-width="4"/><rect x="${98 + w}" y="${32 + w}" width="${126 - 2 * w}" height="${118 - 2 * w}" fill="#fff" stroke="#8a7a55" stroke-width="1.5"/>${s.n === 2 ? '<rect x="110" y="44" width="102" height="94" fill="none" stroke="#5f4b32" stroke-width="1" stroke-dasharray="4 3"/>' : ''}`
      + '<rect x="153" y="70" width="16" height="28" rx="8" fill="#10262d"/><path d="M161 98 V116 M150 116 H172" stroke="#10262d" stroke-width="3"/>'
      + h.T(292, 40, HUSH[s.m][0], 'font-size="16" font-weight="700"') + h.T(292, 60, `${s.n} layer${s.n > 1 ? 's' : ''}`, 'font-size="15"') + (res ? h.T(292, 104, res.d, 'font-size="28" font-weight="700"') + h.T(292, 124, 'decibels inside', 'font-size="14"') : '')); }
};
// Muddy water poured through a bottle filter. Cloudiness on the class's own 0 to 10 scale; example values. Finer grains trap smaller bits but slow the water.
const MUD = { g: ['Gravel', 8, 1], s: ['Sand', 4, 6], gs: ['Gravel, then sand', 3, 4], gsc: ['Gravel, sand, cotton', 2, 5] };
SIMS.mudfilter = {
  title: 'Simulation: the bottle filter', run: 'Pour the muddy water', row: 'Filter', wrap: true, small: true, data: 'Data from the five tests (muddy water: cloudiness 10)', cap: 'My data (muddy water: cloudiness 10)',
  ctl: [{ key: 'f', label: 'What is in the bottle (top to bottom)', head: 'Layers', opts: Object.keys(MUD).map(k => [k, MUD[k][0]]) }, { key: 'p', label: 'Times poured through', head: 'Times', opts: [[1, 'Once'], [2, 'Twice']] }],
  out: [{ key: 'c', head: 'Cloudiness', unit: '' }, { key: 't', head: 'Minutes', unit: '' }],
  plan: [...Object.keys(MUD).map(f => ({ f, p: 1 })), { f: 'gsc', p: 2 }],
  calc(s){ const M = MUD[s.f]; return { c: String(s.p === 1 ? M[1] : M[1] - 1), t: String(M[2] * s.p) }; },
  scene(s, res, go, h){ const L = { g: 'g', s: 's', gs: 'gs', gsc: 'gsc' }[s.f].split(''), H = 66 / L.length, move = !!res && go && !calm(), C = res ? +res.c / 10 : 0; let out = '';
    L.forEach((k, i) => { const y = 38 + i * H; out += `<rect x="72" y="${y}" width="76" height="${H}" fill="${{ g: '#b9c0c4', s: '#e3c078', c: '#ffffff' }[k]}" stroke="#5f4b32" stroke-width="1"/>`; if (k === 'g') for (let j = 0; j < 14; j++) out += `<circle cx="${78 + (j % 7) * 10.6}" cy="${y + H * (j < 7 ? 0.3 : 0.72)}" r="4.4" fill="#7c8a92" stroke="#4a5257" stroke-width="1"/>`; if (k === 's') for (let j = 0; j < 40; j++) out += `<circle cx="${76 + (j % 10) * 7.6}" cy="${y + H * (0.15 + 0.23 * Math.floor(j / 10))}" r="1" fill="#8a6100"/>`; });
    return h.svg(360, 172, `A bottle filter with ${MUD[s.f][0].toLowerCase()}, poured through ${s.p === 1 ? 'once' : 'twice'}.${res ? ` The water that comes out has a cloudiness of ${res.c} on a scale from 0, clear, to 10, muddy. It took ${res.t} minute${res.t === '1' ? '' : 's'}.` : ''}`,
      `<rect x="72" y="12" width="76" height="26" fill="#a07a4c"/>${out}<path d="M70 8 V104 L104 116 H116 L150 104 V8" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/>`
      + (res ? pop(move, `<rect x="74" y="134" width="72" height="24" fill="#cfe8f2"/><rect x="74" y="134" width="72" height="24" fill="#8a5a20" opacity="${(C * 0.9).toFixed(2)}"/>`) : '') + '<path d="M72 126 V160 H148 V126" fill="none" stroke="#0f4c5c" stroke-width="3" stroke-linejoin="round"/>'
      + h.T(262, 30, MUD[s.f][0], 'font-size="15" font-weight="700"') + h.T(262, 50, `poured ${s.p === 1 ? 'once' : 'twice'}`, 'font-size="14"') + (res ? h.T(262, 92, `cloudiness ${res.c}`, 'font-size="19" font-weight="700"') + h.T(262, 116, `${res.t} minute${res.t === '1' ? '' : 's'}`, 'font-size="16"') : '')); }
};
// 20 g of dry leaves in a mesh bag, buried for ten weeks. Worms fit only through big holes; decomposers need moisture. Example values.
const LITTER = { 'tiny-damp': 13, 'big-damp': 7, 'tiny-dry': 18, 'big-dry': 17 };
SIMS.leafbag = {
  title: 'Simulation: leaves in the soil', run: 'Wait ten weeks', row: 'Bag', wrap: true, data: 'Data from the four bags (20 grams of dry leaves at the start)', cap: 'My data (20 grams of dry leaves at the start)',
  ctl: [{ key: 'm', label: 'Holes in the mesh bag', head: 'Holes', opts: [['tiny', 'Tiny'], ['big', 'Big']] }, { key: 'w', label: 'Soil', head: 'Soil', opts: [['damp', 'Damp'], ['dry', 'Dry']] }],
  out: [{ key: 'g', head: 'Leaves left (grams)', unit: '' }],
  plan: [{ m: 'tiny', w: 'damp' }, { m: 'big', w: 'damp' }, { m: 'tiny', w: 'dry' }, { m: 'big', w: 'dry' }],
  calc(s){ return { g: String(LITTER[`${s.m}-${s.w}`]) }; },
  scene(s, res, go, h){ const n = res ? +res.g : 20, move = !!res && go && !calm(), damp = s.w === 'damp'; let seed = 7, out = ''; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 20; i++) { const x = 74 + rnd() * 92, y = 82 + rnd() * 42, a = Math.floor(rnd() * 180), c = ['#c96f2e', '#b3491f', '#d99a34'][i % 3]; if (i < n) out += `<path d="M-9 0 Q0 -8 9 0 Q0 8 -9 0 Z" transform="translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${a})" fill="${c}" stroke="#5f3a12" stroke-width="1"/>`; }
    const gap = s.m === 'tiny' ? 7 : 16; let net = ''; for (let x = 60 + gap; x < 180; x += gap) net += `M${x} 70 V136 `; for (let y = 70 + gap; y < 136; y += gap) net += `M60 ${y} H180 `;
    const worm = (x, y) => `<path d="M${x} ${y} q7 -9 14 0 t14 0" fill="none" stroke="#c46a6a" stroke-width="5" stroke-linecap="round"/>`;
    return h.svg(360, 172, `A mesh bag with ${s.m} holes in ${s.w} soil.${res ? ` After ten weeks ${res.g} of the 20 grams of leaves are left.` : ' It holds 20 grams of dry leaves.'}`,
      `<rect x="8" y="40" width="226" height="122" fill="${damp ? '#7a5636' : '#c9a878'}"/><path d="M8 40 H234" stroke="#5d8a54" stroke-width="6"/><rect x="60" y="70" width="120" height="66" fill="#fff6e3"/>${pop(move, out)}<path d="${net}" stroke="#4a5257" stroke-width="${s.m === 'tiny' ? 0.8 : 1.6}" fill="none"/><rect x="60" y="70" width="120" height="66" fill="none" stroke="#10262d" stroke-width="2.5"/>`
      + (damp ? (s.m === 'big' && res ? worm(92, 96) + worm(134, 118) : '') + worm(18, 64) + worm(196, 146) : '') + h.T(120, 26, `${lab(this.ctl[0], s.m).toLowerCase()} holes, ${s.w} soil`, 'font-size="16" font-weight="700"')
      + h.T(298, 74, `${n} g`, 'font-size="26" font-weight="700"') + h.T(298, 94, res ? 'of leaves left' : 'of dry leaves', 'font-size="14"') + h.T(298, 118, res ? 'after 10 weeks' : 'at the start', 'font-size="14"')); }
};
// A bucket of water sinks at one steady speed (5 cm each second, set by a gear box) and turns a generator. Time lit = height / speed; a heavier bucket gives more energy each second.
SIMS.bucket = {
  title: 'Simulation: the falling bucket light', run: 'Let the bucket go', row: 'Trial', wrap: true, data: 'Data from the five trials',
  ctl: [{ key: 'h', label: 'Starting height of the bucket', head: 'Height', opts: [[1, '1 meter'], [2, '2 meters'], [3, '3 meters']] }, { key: 'w', label: 'Water in the bucket', head: 'Water', opts: [[2, '2 liters'], [4, '4 liters']] }],
  out: [{ key: 't', head: 'Time the bulb was lit (seconds)', unit: '' }, { key: 'b', head: 'Light', unit: '' }],
  plan: [{ h: 1, w: 2 }, { h: 2, w: 2 }, { h: 3, w: 2 }, { h: 1, w: 4 }, { h: 2, w: 4 }],
  calc(s){ return { t: String(s.h * 20), b: s.w === 2 ? 'Dim' : 'Bright' }; },
  scene(s, res, go, h){ const y0 = 118 - s.h * 32, y = res ? 122 : y0, move = !!res && go && !calm(), br = s.w === 4;
    const b = `<path d="M60 0 L66 28 H94 L100 0 Z" fill="#9fb0b6" stroke="#10262d" stroke-width="2"/><path d="M${br ? 62 : 64} ${br ? 6 : 16} L66 27 H94 L${br ? 98 : 96} ${br ? 6 : 16} Z" fill="#4a90b8"/><path d="M60 0 Q80 -16 100 0" fill="none" stroke="#10262d" stroke-width="2"/>`;
    return h.svg(360, 172, `A bucket with ${s.w} liters of water hangs on a cord that turns a generator joined to a bulb. It starts ${s.h} meter${s.h > 1 ? 's' : ''} above the floor.${res ? ` While it sinks, the bulb gives a ${res.b.toLowerCase()} light for ${res.t} seconds.` : ''}`,
      `<path d="M10 152 H232" stroke="#5f4b32" stroke-width="5"/><path d="M80 14 V${y - 8}" stroke="#10262d" stroke-width="2.5"/><path d="M80 14 H150" stroke="#10262d" stroke-width="2.5"/><circle cx="80" cy="14" r="6" fill="#fff" stroke="#10262d" stroke-width="2"/><rect x="146" y="4" width="54" height="28" rx="5" fill="#0f4c5c"/>` + h.T(173, 48, 'generator', 'font-size="14"')
      + `<g transform="translate(0,${y})">${b}${move ? `<animateTransform attributeName="transform" type="translate" from="0 ${y0}" to="0 ${y}" dur="${(s.h * 0.8).toFixed(1)}s" fill="freeze"/>` : ''}</g><path d="M34 ${y0 + 28} V150 M28 ${y0 + 28} H40" stroke="#8a7a55" stroke-width="2"/>` + h.T(18, 100, `${s.h} m`, 'font-size="14"')
      + `<path d="M200 18 H300 V54" fill="none" stroke="#10262d" stroke-width="2.5"/>${res ? `<circle cx="300" cy="72" r="${br ? 36 : 25}" fill="#ffd95e" opacity="${br ? 0.75 : 0.4}"/>` : ''}<circle cx="300" cy="72" r="16" fill="${res ? '#ffc93c' : '#fff'}" stroke="#10262d" stroke-width="2"/><rect x="293" y="50" width="14" height="9" fill="#7c8a92" stroke="#10262d" stroke-width="1"/>`
      + (res ? h.T(290, 134, `lit for ${res.t} s`, 'font-size="18" font-weight="700"') + h.T(290, 154, `${res.b.toLowerCase()} light`, 'font-size="15"') : h.T(290, 134, `${s.w} liters of water`, 'font-size="15"'))); }
};
// A sled gets one push on level ground and slides until friction stops it. Example values: twice the energy from the push gives twice the distance; rougher ground stops it sooner.
const SLIDE = { ice: 8, snow: 4, grass: 1 };
SIMS.sled = {
  title: 'Simulation: one push on the sled', run: 'Push the sled', row: 'Trial', wrap: true, data: 'Data from the six trials',
  ctl: [{ key: 'g', label: 'Ground', head: 'Ground', opts: [['ice', 'Smooth ice'], ['snow', 'Packed snow'], ['grass', 'Grass']] }, { key: 'p', label: 'Push', head: 'Push', opts: [[1, 'Gentle'], [2, 'Strong']] }],
  out: [{ key: 'd', head: 'Distance (meters)', unit: '' }],
  plan: ['ice', 'snow', 'grass'].flatMap(g => [1, 2].map(p => ({ g, p }))),
  calc(s){ return { d: String(SLIDE[s.g] * s.p) }; },
  scene(s, res, go, h){ const d = SLIDE[s.g] * s.p, X = m => 40 + m * 17, x = res ? X(d) : X(0), move = !!res && go && !calm(), col = { ice: '#bfe3f2', snow: '#ffffff', grass: '#7fb069' }[s.g];
    return h.svg(360, 172, `A sled on ${lab(this.ctl[0], s.g).toLowerCase()} gets a ${s.p === 1 ? 'gentle' : 'strong'} push.${res ? ` It slides ${res.d} meter${res.d === '1' ? '' : 's'} and stops.` : ''}`,
      `<rect x="8" y="112" width="344" height="24" fill="${col}" stroke="#4a5257" stroke-width="1.5"/>${s.g === 'grass' ? `<path d="${Array.from({ length: 42 }, (_, i) => `M${12 + i * 8} 113 l2 -7`).join(' ')}" stroke="#3f7d4f" stroke-width="2"/>` : ''}` + [0, 4, 8, 12, 16].map(m => `<path d="M${X(m)} 136 v6" stroke="currentColor" stroke-width="2"/>` + h.T(X(m), 158, `${m} m`, 'font-size="14"')).join('')
      + `<g transform="translate(${x},0)"><path d="M-26 110 H18 q10 0 12 -10" fill="none" stroke="#5f3a12" stroke-width="4" stroke-linecap="round"/><path d="M-20 98 H16 M-14 98 V109 M10 98 V109" stroke="#b3491f" stroke-width="5"/><rect x="-14" y="80" width="24" height="16" rx="3" fill="#ffc93c" stroke="#10262d" stroke-width="1.5"/>${move ? `<animateTransform attributeName="transform" type="translate" from="${X(0)} 0" to="${x} 0" dur="${(0.6 + d * 0.08).toFixed(1)}s" calcMode="spline" keyTimes="0;1" keySplines="0.1 0.6 0.4 1" fill="freeze"/>` : ''}</g>`
      + h.T(180, 26, `${lab(this.ctl[0], s.g)}, ${s.p === 1 ? 'gentle' : 'strong'} push`, 'font-size="16" font-weight="700"') + (res ? h.T(180, 54, `slid ${res.d} meter${res.d === '1' ? '' : 's'}`, 'font-size="20" font-weight="700"') : '')); }
};

// The rows of the table in the order they are shown: the planned trials first (at = -1 until the child runs one), then the child's other trials.
const shown = (M, S) => { const P = M.plan || [], list = P.map(p => ({ s: p, at: S.rows.findIndex(r => same(r, p, M)) })); S.rows.forEach((r, i) => { if (!P.some(p => same(p, r, M))) list.push({ s: r, at: i }); }); return list; };
const nameAt = (M, i) => (M.names && M.names[i]) || i + 1; // planned rows can be lettered (Pot A, B, C, D)
const labelOf = (M, s, i) => M.tag ? M.tag(s) : nameAt(M, i); // tag: a row is named by its settings ("Noon", "Bay 1"), and the settings get no columns of their own
const cols = M => M.tag ? [] : M.ctl;
const rowOf = (M, S, at) => { const l = shown(M, S), i = l.findIndex(x => x.at === at); return M.tag ? `"${M.tag(l[i].s)}"` : `${M.row || 'Trial'} ${nameAt(M, i)}`; };
// "1 meters" in a scene's description reads "1 meter" (not 0.1 or 11).
const one = t => t.replace(/(^|[^\d.,])1 (meter|centimeter|joule|millinewton)s\b/g, '$11 $2');
const thead = (M, e) => `<thead><tr><th>${e(M.row || 'Trial')}</th>${cols(M).map(c => `<th>${e(c.head)}</th>`).join('')}${M.out.map(o => `<th>${e(o.head + (o.unit ? ' (' + o.unit + ')' : ''))}</th>`).join('')}</tr></thead>`;
const cells = (M, r, e, done) => { const o = done ? M.calc(r) : null; return cols(M).map(c => `<td>${e(lab(c, r[c.key]))}</td>`).join('') + M.out.map(x => `<td>${o ? e(o[x.key]) : '?'}</td>`).join(''); };
/* The child's own data as a graph (model.graph = { x: setting on the bottom axis, by: setting that gives each line its color and shape }).
   A model with two results has a button for each. Only trials the child has run are drawn. */
const MARK = [['#c0392b', (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#c0392b" stroke-width="3"/>`], ['#1f6f9c', (x, y) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="none" stroke="#1f6f9c" stroke-width="3"/>`], ['#8a6100', (x, y) => `<path d="M${x} ${y - 4} l4 7 h-8 Z" fill="#8a6100" stroke="#8a6100" stroke-width="1.5"/>`]];
const graphOf = (M, S, h) => { const G = M.graph, cx = M.ctl.find(c => c.key === G.x), cb = M.ctl.find(c => c.key === G.by), o = M.out.find(y => y.key === S.graph), xs = cx.opts.map(p => p[0]);
  const btn = `<div class="simopts simgr" role="group" aria-label="Graph of my data">${M.out.map(y => `<button type="button" class="simo" data-simgraph="${y.key}" aria-pressed="${S.graph === y.key}">${S.graph === y.key ? 'Hide graph' : `Graph: ${h.esc(y.head.toLowerCase())}`}</button>`).join('')}</div>`; if (!o) return btn;
  const all = xs.flatMap(x => cb.opts.map(b => +M.calc({ [G.x]: x, [G.by]: b[0] })[o.key])), raw = Math.max(...all) / 4, p10 = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 2.5, 5, 10].map(k => k * p10).find(k => k >= raw - 1e-9), top = step * 4;
  const xm = Math.max(...xs), X = x => +(58 + x / xm * 278).toFixed(1), Y = v => +(176 - v / top * 142).toFixed(1); let g = '';
  for (let i = 0; i <= 4; i++) g += `<path d="M58 ${Y(step * i)} H340" stroke="#9fb0b6" stroke-width="1"/>` + h.T(50, Y(step * i) + 5, String(+(step * i).toFixed(2)), 'font-size="14" text-anchor="end"');
  for (const x of xs) g += h.T(X(x), 195, String(x), 'font-size="14"');
  const say = []; cb.opts.forEach((b, i) => { const pts = S.rows.filter(r => r[G.by] === b[0]).sort((a, z) => a[G.x] - z[G.x]).map(r => [r[G.x], +M.calc(r)[o.key]]); if (!pts.length) return;
    if (pts.length > 1) g += `<path d="M${pts.map(p => `${X(p[0])} ${Y(p[1])}`).join(' L')}" fill="none" stroke="${MARK[i][0]}" stroke-width="2.5"${i ? ` stroke-dasharray="${i * 5} 4"` : ''}/>`;
    g += pts.map(p => MARK[i][1](X(p[0]), Y(p[1]))).join('') + MARK[i][1](76 + i * 96, 235) + h.T(90 + i * 96, 240, b[1], 'font-size="15" text-anchor="start"'); say.push(`${b[1]}: ${pts.map(p => `${p[1]} at ${p[0]}`).join(', ')}`); });
  return btn + `<p class="simgt"><b>My graph: ${h.esc(o.head.toLowerCase())} and ${h.esc(cx.label.toLowerCase())}</b></p><div class="simscene">${h.svg(360, 250, `Graph of ${o.head.toLowerCase()}. Bottom axis: ${G.xl}. ${say.join('. ')}.`, g + `<path d="M58 34 V176 H340" fill="none" stroke="currentColor" stroke-width="2"/>` + h.T(58, 20, o.head + (o.unit ? ` (${o.unit})` : ''), 'font-size="15" font-weight="700" text-anchor="start"') + h.T(199, 215, G.xl, 'font-size="15" font-weight="700"'))}</div>`; };
// After a trial the child chose alone (not one of the planned ones): how many settings changed since the trial before it.
const oneChange = (M, S) => { const n = S.rows.length; if (n < 2 || M.ctl.length < 2) return ''; const d = M.ctl.filter(c => S.rows[n - 1][c.key] !== S.rows[n - 2][c.key]);
  return d.length === 1 ? ` Only one setting changed (${d[0].label.toLowerCase()}), so you can compare it fairly with the trial before.` : ` You changed ${d.length} settings at once. To see what one of them does, change only that one next time.`; };
const inner = (id, h, flash) => { const M = SIMS[id], S = stateOf(id), e = h.esc; const last = flash && flash.row != null ? S.rows[flash.row] : null;
  const res = last ? M.calc(last) : null, show = last || S.set, list = shown(M, S), left = (M.plan || []).length ? list.filter(x => x.at < 0).length : 0;
  const start = M.plan ? `Run each ${(M.row || 'Trial').toLowerCase()} in the table: choose its settings, then press the button. The result fills in your table.` : 'Choose your settings, then press the button. Each trial is added to your table.';
  return `<h5 class="simt">${e(M.title)}</h5><div class="simscene">${one(M.scene(show, res, !!(flash && flash.go), h))}</div>`
    + M.ctl.map(c => `<div class="simctl"><span class="siml" id="siml-${id}-${c.key}">${e(c.label)}</span><div class="simopts" role="radiogroup" aria-labelledby="siml-${id}-${c.key}">${c.opts.map(o => `<button type="button" class="simo" role="radio" aria-checked="${S.set[c.key] === o[0]}" data-simk="${c.key}" data-simv="${o[0]}">${e(o[1])}</button>`).join('')}</div></div>`).join('')
    + `<p class="simgo"><button type="button" class="sun simrun" data-simrun="1">▶ ${e(M.run)}</button></p>`
    + `<p class="simmsg" role="status" aria-live="polite">${flash && flash.msg ? e(flash.msg) : S.rows.length ? (left ? `${left} of the planned ${(M.row || 'Trial').toLowerCase()}${(M.plan || []).length === 1 ? ' is' : 's are'} not run yet.` : '') : start}</p>`
    + `<table class="sl tbl simdata${M.wrap ? ' simwrap' : ''}${M.small ? ' simsmall' : ''}"><caption style="caption-side:top;text-align:left;font-weight:700;padding-bottom:6px">${e(M.cap || 'My data')}</caption>${thead(M, e)}<tbody>`
    + (list.length ? list.map((x, i) => `<tr${flash && flash.row != null && flash.row === x.at ? ' class="simnew"' : ''}><td>${e(labelOf(M, x.s, i))}</td>${cells(M, x.s, e, x.at >= 0)}</tr>`).join('')
      : `<tr><td colspan="${1 + M.ctl.length + M.out.length}">No trials yet.</td></tr>`)
    + `</tbody></table>` + (M.graph && S.rows.length > 1 ? graphOf(M, S, h) : '')
    + (flash && flash.ask ? `<div class="simask" role="group" aria-label="Clear your data?"><b>Clear all ${S.rows.length === 1 ? 'of your data' : `${S.rows.length} results`}?</b> <button type="button" class="simo" data-simclr="yes">Yes, clear</button> <button type="button" class="simo" data-simclr="no">Keep my data</button></div>`
      : S.rows.length ? `<p class="simclr"><button type="button" class="linkbtn" data-simclr="1">Clear my data and start over</button></p>` : ''); };
// The finished data table of the planned trials, for a state test that does not use simulations.
const fixed = (id, h) => { const M = SIMS[id], e = h.esc; return `<table class="sl tbl simdata simfixed${M.wrap ? ' simwrap' : ''}${M.small ? ' simsmall' : ''}"><caption style="caption-side:top;text-align:left;font-weight:700;padding-bottom:6px">${e(M.data || 'Data from the investigation')}</caption>${thead(M, e)}<tbody>${M.plan.map((r, i) => `<tr><td>${e(labelOf(M, r, i))}</td>${cells(M, r, e, true)}</tr>`).join('')}</tbody></table>`; };

window.OWL_FIGS = window.OWL_FIGS || {};
window.OWL_FIGS.sim = (f, h) => { if (h && h.mem) H = h; else if (!H) H = h; const M = SIMS[f.id]; if (!M) return '';
  if (M.plan && h && h.fixed && h.fixed()) return `<div class="simbox" data-simfixed="${f.id}">${fixed(f.id, h)}</div>`;
  return `<div class="simbox" data-sim="${f.id}">${inner(f.id, h || H)}</div>`; };
// For checks and for other files: the result of one trial, e.g. OWL_SIM.calc('cart', { h: 40, m: 1 }); plan(id) lists a model's planned trials.
window.OWL_SIM = { calc: (id, s) => SIMS[id].calc(s), ids: () => Object.keys(SIMS), plan: id => (SIMS[id] && SIMS[id].plan) || null };

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function' && typeof document.getElementById === 'function') { // not in the site build's sandbox
  const css = ':root[data-theme=dark] .simbox{color-scheme:light;color:var(--ink)}' // drawings are made for a light page (dark mode gives every picture one)
    + '.simbox{border:2px solid var(--line);border-radius:14px;padding:12px 12px 6px;background:var(--card);text-align:left}.simt{margin:0 0 8px;font-size:17px}'
    + '.simscene svg{max-width:100%;height:auto;display:block;margin:0 auto}.simctl{margin:10px 0}.siml{display:block;font-weight:700;margin-bottom:6px}.simopts{display:flex;flex-wrap:wrap;gap:6px}'
    + '.simo{min-height:44px;min-width:50px;padding:6px 5px;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}'
    + '.simo[aria-checked="true"]{border-color:#e0a800;background:#ffc93c;color:#10262d}.simgo{margin:12px 0 4px}.simrun{min-height:48px;padding:8px 22px}.simmsg{min-height:1.4em;margin:6px 0;font-weight:700}'
    + '.simbox table.simdata{width:100%;max-width:none;margin:6px 0 8px;font-size:15px;line-height:1.3}.simbox table.simdata td,.simbox table.simdata th,.simbox table.simdata td:first-child{text-align:center;padding:6px 3px}.simbox .simdata td{white-space:nowrap}.simbox .simwrap td{white-space:normal}.simbox table.simsmall{font-size:13px}.simbox table.simsmall td,.simbox table.simsmall th,.simbox table.simsmall td:first-child{padding:6px 1px}.simbox table.simsmall th{font-size:12px}.simnew td{background:rgba(255,201,60,.4)}.simclr{margin:0 0 6px}.simgr{margin:6px 0}.simgt{margin:8px 0 2px}.simask{margin:4px 0 10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}';
  const put = () => { try { if (document.getElementById('simcss') || !document.head) return; const el = document.createElement('style'); el.id = 'simcss'; el.textContent = css; document.head.appendChild(el); } catch (e) {} };
  put();
  document.addEventListener('click', ev => { const t = ev.target && ev.target.closest ? ev.target.closest('[data-simk],[data-simrun],[data-simclr],[data-simgraph]') : null; if (!t) return;
    const box = t.closest('[data-sim]'); if (!box || !H) return; const id = box.getAttribute('data-sim'), M = SIMS[id]; if (!M) return; put();
    const S = stateOf(id); let flash = null, focus = '';
    if (t.hasAttribute('data-simk')) { const c = M.ctl.find(x => x.key === t.getAttribute('data-simk')), o = c && c.opts.find(x => String(x[0]) === t.getAttribute('data-simv')); if (!o) return; S.set[c.key] = o[0]; focus = `[data-simk="${c.key}"][data-simv="${o[0]}"]`; }
    else if (t.hasAttribute('data-simrun')) { let at = S.rows.findIndex(r => same(r, S.set, M)); focus = '[data-simrun]';
      const rw = M.row || 'Trial', rl = rw.toLowerCase();
      if (at >= 0) flash = { row: at, go: true, msg: `You already ran this ${rl}. It is ${M.tag ? 'the row ' : ''}${M.tag ? rowOf(M, S, at) : rowOf(M, S, at).replace(rw, rl)} in your table.` };
      else { const row = {}; for (const c of M.ctl) row[c.key] = S.set[c.key]; S.rows.push(row); at = S.rows.length - 1; const planned = (M.plan || []).some(p => same(p, row, M)); flash = { row: at, go: true, msg: planned ? `${rowOf(M, S, at)} is filled in. Look at your table.` : `${rowOf(M, S, at)} was added to your table.${oneChange(M, S)}` }; } }
    else if (t.hasAttribute('data-simgraph')) { const y = t.getAttribute('data-simgraph'); S.graph = S.graph === y ? '' : y; focus = `[data-simgraph="${y}"]`; }
    else if (t.getAttribute('data-simclr') === '1') { flash = { ask: true }; focus = '[data-simclr="no"]'; }
    else if (t.getAttribute('data-simclr') === 'no') focus = '[data-simclr]';
    else { S.rows = []; flash = { msg: M.plan ? 'Your results are cleared. Run the trials again.' : 'Your table is empty. Run a new trial.' }; focus = '[data-simrun]'; }
    // Opening the graph or the clear question leaves the picture on the trial that is showing.
    if (!t.hasAttribute('data-simk') && !(flash && (flash.msg || flash.row != null))) { const at = S.rows.findIndex(r => same(r, S.set, M)); if (at >= 0) flash = { ...flash, row: at }; }
    keep();
    document.querySelectorAll(`[data-sim="${id}"]`).forEach(b => { b.innerHTML = inner(id, H, b === box ? flash : (flash && flash.row != null ? { row: flash.row } : null)); });
    const f = focus && box.querySelector(focus); if (f && f.focus) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } } });
}
}
