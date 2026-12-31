/* Science practice tests by state. Loaded after state-tests.js and the science banks (s5.js).
   TEXAS, grade 5: TEA's STAAR Grade 5 Science blueprint (in use from 2025-26) gives 24-26 questions and 30 points:
   Matter and Energy 3-5 questions, Force, Motion, and Energy 4-6, Earth and Space 10-12, Organisms and
   Environments 4-6; 18-22 one-point questions and 4-6 two-point questions. The spring 2026 released form has
   26 questions (4 / 6 / 11 / 5): 20 multiple choice, 2 multipart, 2 drag and drop, 1 table match and 1 short
   constructed response. Owlmark's questions are original; the state's questions are used only as a model for
   skill, format and level.
   TEXAS, grade 8: TEA's STAAR middle school science blueprint (in use from 2025-26) gives 28-30 questions and 35
   points: Matter and Energy 5-7 questions, Force, Motion, and Energy 6-8, Earth and Space 7-9, Organisms and
   Environments 7-9; 21-25 one-point questions and 5-7 two-point questions; some questions come in clusters of 3-5
   about one stimulus. The test covers the assessed grade 6, 7 and 8 standards. Ours: 29 questions (6 / 7 / 8 / 8),
   one investigation set, about 6 questions that are not plain multiple choice. TX8 places each topic of the grade 8
   bank (by its code) in a reporting category; topics that are not on the assessed list stay off the test. */
{
const ST = window.OWL_STATE;
const sciCode = it => it.align && it.align.TEKS;
/* THE NEWEST MIDDLE SCHOOL TOPICS ON THE REAL GRADE 8 TESTS (2026-12-29). The questions of these topics carry pool: true and stay off
   every state's test except where the state's own standards name the idea. Each line below was checked against the state's document:
   NC  2023 Standard Course of Study: LS.8.1.1 viruses, bacteria, fungi and parasites, LS.8.1.2 epidemics and pandemics, PS.8.1.1
       elements, compounds and mixtures, ESS.8.2.1 river basins and water availability, ESS.8.2.2 temperature and salinity, ESS.8.3.2 water care.
   OH  2018 standards: 8.ESS.1 Earth's interior and seismic waves, 8.LS.2 reproduction.
   MS  2018 standards: L.8.2A.2 mitosis, L.8.2A.3 meiosis, E.8.9A.6 how soil forms, E.8.9A.7 surface water and groundwater.
   GA  S8P1.a pure substances and mixtures.   AL  2023 course of study, 8.3 mixtures, including solutions.
   TX  STAAR middle school science assessed curriculum 2026: 6.10(B) Earth's layers, 7.11(A) people and the water of a watershed.
       Acids and bases (8.6C) and mixtures are taught but are NOT on that list, so they stay off this test.
   FL  Grade 8 Test Item Specifications: SC.8.P.8.5 also assesses SC.8.P.8.8 (acids and bases: the idea of pH only) and SC.8.P.8.9
       (mixtures and solutions); SC.7.E.6.5 also assesses SC.7.E.6.1 (Earth's layers); SC.6.L.14.5 covers viruses. Multiple choice only.
   Tennessee and Virginia copy theirs in s-tn.js and s-va.js. */
const POOL8 = {
  NC: /^OWLM\.(GERM|MIX|SHED|OCEAN)$/, OH: /^OWLM\.(INTERIOR|DIVIDE)$/, GA: /^OWLM\.MIX$/, AL: /^OWLM\.MIX$/, TX: /^OWLM\.(INTERIOR|SHED)$/, MS: /^OWLM\.(DIVIDE|SOIL|SHED)$/,
  FL: /^OWLM\.(ACID|MIX|INTERIOR|GERM)$/ };
const POOL8ASK = { // only the questions that match (by their words), where a topic is wider than the state's standard
  'NC OWLM.OCEAN': /salinity|saltiest|salty water|sea ice|same latitude|carried it|denser|currents only/i,
  'MS OWLM.SOIL': /soil profile|river covered|steep side|soil layer|up and down a hill/i, 'MS OWLM.SHED': /pumps groundwater|aquifer|path of water|motor oil/i,
  'TX OWLM.SHED': /fertilizer|dirty runoff|landfill|motor oil|forest is cut down/i, 'TX OWLM.INTERIOR': /names the layers|solid, although|outer core|layer with its/i,
  'FL OWLM.INTERIOR': /names the layers|solid, although/i, 'FL OWLM.ACID': /pH of 7 tell|cabbage|old mine|marble statue|stomach|blueberries/i,
  'FL OWLM.GERM': /copies of itself|antibiotic|four germs|about bacteria/i };
// A grade's bank also holds copies of other grades' sets for topic practice (flag pool, items/s68-share.js, 2026-12-29). Such a
// copy never comes on a state's test, so a rule that chooses which questions of a set a test keeps must not count the copies.
// It did, and the Louisiana grade 6 and 7 tests then showed a set's written question alone (found and fixed 2026-12-30).
const noPool = L => L.filter(x => !x.pool);
const poolOn = (state, grade, it) => { const c = sciCode(it) || ''; if (it.psg || grade !== 8 || !POOL8[state] || !POOL8[state].test(c)) return false;
  const re = POOL8ASK[state + ' ' + c]; return !re || re.test([it.stem].concat((it.parts || []).map(p => p.stem)).join(' ')); };
const TX8 = Object.fromEntries(Object.entries({
  me: 'SC.8.P.8.4 SC.8.P.8.5 MS-PS1-1 MS-PS1-2 MS-PS1-5',
  fme: 'MS-PS2-1 MS-PS2-2 MS-PS3-1 MS-PS3-2 MS-PS4-1 MS-PS4-2 SC.6.P.12.1 SC.7.P.11.2 SC.7.P.10.1 MS-PS3-3 MS-PS3-4 MS-PS3-5',
  es: 'OWLM.INTERIOR OWLM.SHED SC.8.E.5.5 MS-ESS1-1 MS-ESS1-2 MS-ESS1-3 MS-PS2-4 MS-ESS1-4 MS-ESS2-3 MS-ESS3-2 MS-ESS2-5 MS-ESS2-6',
  oe: 'SC.6.L.14.2 SC.6.L.15.1 MS-LS1-1 MS-LS1-2 MS-LS1-3 MS-LS1-8 MS-LS1-4 MS-LS3-2 MS-LS3-1 MS-LS4-4 MS-LS4-5 MS-LS4-6 MS-LS2-1 MS-LS2-2 MS-LS2-3 MS-LS2-4 MS-LS2-5 MS-LS1-6 MS-LS1-7'
}).flatMap(([c, list]) => list.split(' ').map(code => [code, c])));
const sciRich = it => it.type !== 'mc' && it.type !== 'write' && !it.psg;
const sciTX = {
  short: 'STAAR Science', test: 'STAAR Science practice', minutes: 0, nonMC: .23, scoring: 'staar',
  timeNote: 'no time limit, like test day',
  cats: { me: 'Matter and Energy', fme: 'Force, Motion, and Energy', es: 'Earth and Space', oe: 'Organisms and Environments' },
  grades: { 5: { len: 26, mix: { me: 4, fme: 6, es: 11, oe: 5 } },
    8: { len: 29, mix: { me: 6, fme: 7, es: 8, oe: 8 }, nonMC: 0, slack: 0, sciCalc: true, // TEA calculator policy: a calculator is required for grade 8 science, at least four-function
      // TEA's STAAR Middle School Science Reference Materials: these three formulas and a periodic table.
      sciRef: { formulas: [['Average speed', 'total distance ÷ total time'], ['Net force', 'mass × acceleration'], ['Acceleration', 'net force ÷ mass']],
        note: 'Owlmark\'s reference sheet for Grade 8 science, with the same three formulas and a periodic table like the reference materials students get on test day. Practice using it.' },
      cat: it => TX8[sciCode(it)] || ({ ps: 'fme', ls: 'oe', es: 'es' })[it.cat] || 'fme',
      onTest: it => !!TX8[sciCode(it)] && !it.nos && !it.ma && !it.ga,
      cap: [{ n: 1, test: it => !!it.psg }, { n: 1, test: it => it.type === 'write' }, { n: 3, test: sciRich }],
      quota: [{ cat: 'es', n: 1, from: 3, force: true, test: it => !!it.psg }, { cat: 'fme', n: 1, test: sciRich }, { cat: 'es', n: 2, test: sciRich }, { cat: 'oe', n: 3, test: sciRich }, { cat: 'me', n: 3, test: sciRich }], // the set comes early; the other two-point questions are spread over the categories
      about(g){ return `Built like the Texas STAAR Grade ${g} science test: 29 questions in the four STAAR reporting categories, covering topics from grades 6, 7 and 8 as the real test does. Most questions are multiple choice about an investigation, a model or a data table. Each test also has one investigation set with a data table and a short written answer, and a few two-part, drag-and-drop, drop-down or choose-two questions, like the STAAR question types. Like test day, the toolbar has a calculator and a Reference button with a periodic table and three formulas.`; },
      tips: {
        me: 'Float kitchen items in water and ask "Is it more or less dense than water?" Read the formula on a food label, such as NaCl, and count the elements.',
        fme: 'On a car trip, work out the average speed from the distance and the time. Ask "Where does the energy of the moving car come from, and where does it go when we brake?"',
        es: 'Look at the Moon for a week and connect its phase to the tide tables for a beach. Follow one hurricane on a weather map and ask what feeds it.',
        oe: 'Pick a living thing and ask "What kind of cells does it have? How does it get food? What would happen to it if its habitat changed?"' } } },
  cap: [{ n: 1, test: it => !!it.psg }, { n: 1, test: it => it.type === 'write' }, { n: 2, test: it => it.type === 'ebsr' }, { n: 2, test: it => it.type === 'drag' }, { n: 0, test: it => it.type === 'hot' || it.type === 'drop' || it.type === 'multi' }, { n: 1, test: it => it.type === 'match' }], // exactly the released form's mix; click-the-picture, drop-down and select-all questions stay in topic practice
  cat: it => it.cat,
  onTest: it => !it.nat, // national topics that are not on the Texas assessed list stay off the STAAR practice test
  // The spring 2026 released form: 20 multiple choice, 2 two-part, 2 drag and drop, 1 table match and 1 short written answer.
  // The full test follows that mix exactly. Click-the-picture (hot spot), drop-down and select-all questions, which are also on TEA's list of types, are used in topic practice.
  quota: [
    { cat: 'es', n: 1, from: 5, force: true, test: it => it.type === 'ebsr' },
    { cat: 'es', n: 1, from: 9, force: true, test: it => it.type === 'drag' },
    { cat: 'es', n: 1, from: 13, force: true, test: it => it.type === 'match' },
    { cat: 'es', n: 2, from: 16, force: true, test: it => it.type === 'ebsr' },
    { cat: 'es', n: 2, from: 19, force: true, test: it => it.type === 'drag' },
    { cat: 'es', n: 1, from: 22, force: true, test: it => it.type === 'write' }
  ],
  about(g){ return `Built like the Texas STAAR Grade ${g} science test: 26 questions in the four STAAR reporting categories. Earth and space has the most questions, followed by force, motion and energy. Most questions are multiple choice about an investigation, a diagram, a model or a data table. Each test also has two-part questions, drag-and-drop questions, a matching table and one short written answer, like the STAAR question types. The test covers the grade 5 skills and the grade 3 and grade 4 skills that Texas also tests in grade 5.`; },
  tips: {
    me: 'In the kitchen, sort things by what they do: Does it float? Does a magnet pick it up? Does it dissolve in water? Ask where the sugar went when it dissolved.',
    fme: 'Roll a toy car down a ramp and change one thing at a time, such as the height. Ask "What did we change? What did we keep the same?"',
    es: 'Watch a shadow at breakfast, lunch and dinner and talk about why it moves. Look at the Moon on a few nights in a row and draw its shape.',
    oe: 'On a walk, pick one animal or plant and ask "What does it eat? What eats it? What body parts help it live here?"'
  },
  note: 'Practice scores show strengths and next steps. They are not official STAAR scores and do not predict a STAAR result. Owlmark is not affiliated with the Texas Education Agency.'
};
if (ST && ST.tests.TX) ST.tests.TX.sci = sciTX;

/* Every other state (Nick 2026-12-23: science topics and Owl Notes for grades 3 and up in every state, state-named tests
   only where the state has one): a general science practice test. It names no state test and makes no test-day claims. */
const sciGen = {
  short: 'Science', test: 'Science practice', minutes: 0, timeNote: 'no time limit', general: true, slack: 0,
  cats: sciTX.cats, cat: it => it.cat, tips: sciTX.tips,
  grades: {
    // Grade 3 (NGSS grade 3): forces, motion and magnets; life cycles, groups, traits, fossils and survival; weather and climate. Each topic has one investigation set.
    3: { len: 20, mix: { ps: 6, ls: 10, es: 4 }, cats: { ls: 'Life science', es: 'Earth science', ps: 'Physical science' },
      about(g){ return `A mixed science practice test for Grade ${g}: 20 questions across physical science, life science and Earth science. Each test includes one investigation set: a short story about an investigation with a data table, 5 questions that use the data and 1 short written answer. This is general science practice. It is not built to match one state's science test.`; },
      tips: {
        ps: 'Slide a magnet slowly toward a paper clip and ask "How close does it get before the clip jumps? Did the magnet have to touch it?"',
        ls: 'Look at a pet, a bird or a plant together and ask "Which of its traits came from its parents? Which traits help it live where it does?"',
        es: 'Write down the temperature and the sky each afternoon for a week. Ask "What pattern do you see? What would you expect in this season next year?"' } },
    // Grade 4 (NGSS grade 4): speed, energy and collisions, energy transfer, waves, light and codes; structures and senses; rock layers, erosion, Earth's features and hazards, energy resources. Each topic has one investigation set.
    4: { len: 20, mix: { ps: 8, ls: 4, es: 8 }, cats: { ls: 'Life science', es: 'Earth science', ps: 'Physical science' },
      about(g){ return `A mixed science practice test for Grade ${g}: 20 questions across physical science, life science and Earth science. Each test includes one investigation set: a short story about an investigation with a data table, 5 questions that use the data and 1 short written answer. This is general science practice. It is not built to match one state's science test.`; },
      tips: {
        ps: 'Roll a ball slowly, then quickly, into an empty box and ask "Which roll moved the box farther? What does that tell you about the energy of the ball?"',
        ls: 'Pick a plant or a pet and point to one part at a time. Ask "What is this part\'s job? What would go wrong without it?"',
        es: 'After a rain, look at bare ground and at grass. Ask "Where did the water carry soil away? Why did the grass lose less?"' } },
    5: { len: 20, mix: { me: 4, fme: 5, es: 6, oe: 5 } },
    // Grades 6-8 are organized as life, Earth and space, and physical science (NGSS middle school). The mix follows how many topics each area has in that grade.
    6: { len: 20, mix: { ls: 8, es: 8, ps: 4 }, cats: { ls: 'Life science', es: 'Earth and space science', ps: 'Physical science' },
      about(g){ return `A mixed science practice test for Grade ${g}: 20 questions across life science, Earth and space science, and physical science. Many questions are built on an investigation, a model or a data table. This is general science practice. It is not built to match one state's science test.`; },
      tips: {
        ls: 'Compare two living things at home, such as a houseplant and a pet. Ask "What does each need to grow? Which needs come from its surroundings, and which traits came from its parents?"',
        es: 'Check the forecast together for a week and write down temperature, wind and sky each day. When the weather changes sharply, ask "Did a new air mass arrive?"',
        ps: 'Hold a warm mug and a cold glass and ask "Which way is the energy moving?" Roll a ball into another ball and ask "Where did the energy go?"' } },
    // Grade 7 (California's integrated sequence): matter and reactions, ecosystems, the rock cycle and plate tectonics. Each topic has one investigation set.
    7: { len: 20, mix: { ps: 8, ls: 8, es: 4 }, cats: { ls: 'Life science', es: 'Earth and space science', ps: 'Physical science' },
      about(g){ return `A mixed science practice test for Grade ${g}: 20 questions across physical science, life science, and Earth and space science. Each test includes one investigation set: a short account of an investigation with a data table, 5 questions that use the data and 1 written answer. This is general science practice. It is not built to match one state's science test.`; },
      tips: {
        ps: 'Mix baking soda and vinegar in a cup and ask "What tells you a new substance formed? Where did the gas go, and is its matter gone?"',
        ls: 'Start a small compost jar or look under a rotting log. Ask "Where is the matter from the dead leaves going? Where does the energy go?"',
        es: 'Look at a world map of earthquakes and volcanoes and ask "What pattern do you see? What does it tell us about where plates meet?"' } },
    // Grade 8 (California's integrated sequence): forces, fields, energy and waves; genes and natural selection; Earth, Sun and Moon, gravity and geologic time.
    8: { len: 20, mix: { ps: 8, ls: 6, es: 6 }, cats: { ls: 'Life science', es: 'Earth and space science', ps: 'Physical science' },
      onTest: it => !it.rev && !it.nos && !it.ma && !(it.type === 'write' && !it.psg), // Massachusetts tasks stay on that state's test; grade 6 and 7 review questions and the science-practice questions are for the state tests that cover them
      about(g){ return `A mixed science practice test for Grade ${g}: 20 questions across physical science, life science, and Earth and space science. Each test includes one investigation set: a short account of an investigation with a data table, 5 questions that use the data and 1 written answer. This is general science practice. It is not built to match one state's science test.`; },
      tips: {
        ps: 'Roll a toy car down a ramp from two heights and ask "Where did its energy come from? Why is it faster from the higher start?"',
        ls: 'Look at a dog breed chart together and ask "Who chose which dogs became parents? How is that different from what happens in the wild?"',
        es: 'Watch the Moon on five evenings in a row and draw its shape. Ask "Is the Moon changing, or is our view of its lit half changing?"' } } },
  onTest: it => !it.ma && !(it.type === 'write' && !it.psg), // Massachusetts tasks (8 questions) stay on that state's test; one Maryland-style set (6 questions, one written) may appear here
  cap: [{ n: 1, test: it => !!it.psg }, { n: 1, test: it => it.type === 'write' }, { n: 5, test: it => it.type !== 'mc' }], // one cluster or investigation set per test
  about(g){ return `A mixed science practice test for Grade ${g}: 20 questions across matter and energy; force, motion and energy; Earth and space; and organisms and environments. Most questions are built on an investigation, a diagram, a model or a data table. This is general science practice. It is not built to match one state's science test.`; },
  note: 'Practice scores show strengths and next steps. This is general science practice: it is not built to match a state science test and does not predict a state test result.'
};
/* FLORIDA, grade 5: FLDOE's Statewide Science Assessment (fact sheet 2026-27, Test Design Summary, Grade 5 Test Item
   Specifications): computer-adaptive, one 160-minute session, 48-54 questions of which 8-10 are unscored field-test
   questions, every question multiple choice with four options; points by category: Nature of Science 17%, Earth and
   Space Science 29%, Physical Science 29%, Life Science 25%. Our practice test has 45 scored-style questions (8 / 13 / 13 / 11),
   all multiple choice. Questions on skills outside Florida's grade 5 list (particles, matter cycling, Earth's spheres,
   causes of the seasons) stay off this test. */
const FLCAT = { me: 'p', fme: 'p', es: 'e', oe: 'l' };
const flOff = () => { const T = (window.OWL_TOPICS || {}).S5 || []; return new Set(T.filter(t => ['part', 'grow', 'spheres'].includes(t.id)).flatMap(t => t.codes)); };
let FLOFF = null;
// Georgia-built questions that Florida also tests: classifying animals and plants, inherited traits and learned behavior.
// Georgia's cells, microorganisms, static electricity and electromagnets are not grade 5 Florida benchmarks, so they stay off.
const FLGA = /^S5L[12]/;
const sciFL = {
  short: 'Statewide Science', test: 'Statewide Science practice', minutes: 160, timeNote: '160 minutes, like test day',
  lenNote: 'The real test has 48 to 54 questions, and 8 to 10 of them do not count. This practice test takes a while.',
  // Grade 8 (Test Design Summary): Nature of Science 19%, Earth and Space 27%, Physical 27%, Life 27%, from the grade 6, 7 and 8
  // benchmarks; the 2026-27 fact sheet gives the same length and time for grades 5 and 8. Ours: 45 questions (9 / 12 / 12 / 12).
  grades: { 5: { len: 45, mix: { n: 8, e: 13, p: 13, l: 11 } },
    8: { len: 45, mix: { n: 9, e: 12, p: 12, l: 12 }, sciCalc: true, sciRef: { formulas: [] }, // fact sheet 2026-27: grade 8 students get a four-function calculator and a periodic table
      cat: it => it.fl || ({ ps: 'p', ls: 'l', es: 'e' })[it.cat] || 'p',
      onTest: it => it.type === 'mc' && !it.psg && !it.ma && !it.ga,
      about(g){ return `Built like Florida's Grade ${g} Statewide Science Assessment: every question is multiple choice with four choices, in Florida's four reporting categories. Earth and Space Science, Physical Science and Life Science have equal shares, and Nature of Science has a little less. The questions cover grades 6, 7 and 8, as the real test does. The real test has 48 to 54 questions, and 8 to 10 of them are tryout questions that do not count. This practice test has 45. On test day students may use a four-function calculator and a periodic table. Both are in the toolbar of this practice test.`; },
      tips: {
        n: 'When your child reads a science claim online, ask "What did they change? What did they measure? Did anyone else get the same result?"',
        e: 'Look at the night sky together and talk about how far the light has traveled. Check a tide table and the Moon phase for the same week.',
        p: 'Work out the density of a small object from its mass and volume. Name the energy changes in a flashlight, a toaster and a bicycle.',
        l: 'Pick an organism and ask "Does it have a nucleus in its cells? How does it get food? Which kingdom fits?"' } } },
  cats: { n: 'Nature of Science', e: 'Earth and Space Science', p: 'Physical Science', l: 'Life Science' },
  cat: it => it.fl || FLCAT[it.cat] || 'p',
  onTest: it => { FLOFF = FLOFF || flOff(); return it.type === 'mc' && !it.psg && !FLOFF.has(it.align && it.align.TEKS) && !/season|tilt/i.test(it.stem) && (!it.ga || FLGA.test(it.align && it.align.TEKS)); },
  about(g){ return `Built like Florida's Grade ${g} Statewide Science Assessment: every question is multiple choice with four choices, in Florida's four reporting categories. Physical Science and Earth and Space Science have the most questions, then Life Science and Nature of Science. The real test has 48 to 54 questions, and 8 to 10 of them are tryout questions that do not count. This practice test has 45.`; },
  tips: {
    n: 'When your child tells you something about nature, ask "Did you see that, or is it what you think?" Try a small test twice and compare the results.',
    e: 'Look at the sky together: name the cloud type, check the temperature and wind, and find the Moon. Sort a few rocks by color, shine and hardness.',
    p: 'In the kitchen, ask "Is this a solid, a liquid or a gas? Did it just change into something new, or only change shape or state?" Name the kind of energy in a lamp, a radio and a snack.',
    l: 'Pick a plant and name the job of each part. Pick an animal and ask "Which body parts help it live where it lives? How does it change as it grows?"' },
  note: 'Practice scores show strengths and next steps. They are not official Florida scores and do not predict an achievement level. Owlmark is not affiliated with the Florida Department of Education.'
};
/* MASSACHUSETTS, grade 5: DESE's revised MCAS Science and Technology/Engineering design for spring 2027 and beyond:
   six performance tasks (five count), each a storyline with an interactive simulation and 8 questions = 6 one-point
   selected-response questions, 1 two-point two-part question and 1 constructed response worth 3 points; two sessions;
   reporting categories Earth and Space Science, Life Science, Physical Science, Technology/Engineering, 25% each.
   Our practice test = five tasks (items/s5-ma.js), 40 questions, 55 points. We have no simulations: data come in tables.
   Grade 8 has the same design (same DESE document); its five tasks are in items/s8-ma.js. */
const sciMA = {
  short: 'MCAS Science', test: 'MCAS Science and Technology/Engineering practice', timeNote: 'five tasks, like the five that count on test day',
  lenNote: 'This practice test has five tasks of 8 questions each, like the five tasks that count on the real test. It takes a while, and it is fine to do it in two sittings.',
  grades: { 5: { len: 40, mix: { te: 8, es: 8, ls: 8, ps: 16 } },
    // Grade 8 (items/s8-ma.js): the same design. The test covers the grade 6, 7 and 8 standards. One task is Earth and Space, one Life,
    // one Physical, one Technology/Engineering, and one design task draws on all four (it opens with a Technology/Engineering question).
    // With two sets of tasks (s8-ma.js, s8-ma2.js) the quota keeps the shape: the four one-category tasks come first, and the test
    // ends with exactly one design task that draws on all four categories (passage flag all4).
    8: { len: 40, mix: { te: 10, es: 10, ls: 10, ps: 10 },
      quota: [{ force: true, from: 32, n: 1, test: it => !!(it.psg && !Array.isArray(it.psg) && ((((window.OWL_BANK || {}).S8 || {}).passages || {})[it.psg] || {}).all4) }],
      tips: {
        es: 'Compare the forecast for a town on the coast and a town far inland on the same day. Ask "Which one changes more from day to night, and why?"',
        ls: 'Look at a photo of a litter of puppies or kittens and ask "Why do brothers and sisters look different? What did each one get from each parent?"',
        ps: 'Leave a metal spoon and a wooden spoon in the same bowl of warm soup. Ask "Which one feels hotter, and what does that say about the material?"',
        te: 'Pick something to build or buy. List what it must do and its limits, then score two or three choices in a small table. Ask "Which rule knocks a choice out?"' } } },
  cats: { es: 'Earth and Space Science', ls: 'Life Science', ps: 'Physical Science', te: 'Technology/Engineering' },
  cat: it => it.ma || ({ me: 'ps', fme: 'ps', es: 'es', oe: 'ls' })[it.cat] || 'ps', onTest: it => !!it.ma,
  sampleLen: 8, // a quick sample is one whole task (8 questions), not a task and part of another
  cap: [{ n: 0, test: it => !it.psg }], // a full test is five whole tasks: the stand-alone design questions are for topic practice only
  about(g){ return `Built like the Grade ${g} MCAS Science and Technology/Engineering test design that starts in spring 2027: five tasks, each with a short story about an investigation or a design problem, a data table and 8 questions (6 one-point questions, 1 two-part question and 1 written answer). On the real test, students collect the data themselves in an on-screen simulation. Every Owlmark task has a simulation too: your child chooses the settings, runs each trial and fills in the data table.`; },
  writeNote: 'On the real test, a written answer is worth up to 3 points and is scored by trained readers. Read the answer together and check it against the three points listed.',
  tips: {
    es: 'After rain, look at where water ran and what it moved. Ask "Why did the soil wash away here and not there?"',
    ls: 'Grow a bean in a cup on a windowsill and another in a dark cupboard. Ask "What does the plant need, and where does the stuff it is made of come from?"',
    ps: 'Mix baking soda and vinegar in a sealed bag and ask "Is this a new substance? Is any matter gone?" Roll a toy car from higher up and ask "What changed?"',
    te: 'Pick a household problem, such as a drink that warms up too fast. List what a solution must do and its limits, try two ideas, and ask "What would you change after the test?"' },
  note: 'Practice scores show strengths and next steps. They are not official MCAS scores and do not predict an achievement level. Owlmark is not affiliated with the Massachusetts Department of Elementary and Secondary Education.'
};
if (ST) { const baseM = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'MA' && sciMA.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'MA', name: 'Massachusetts', grade, ...sciMA, ...sciMA.grades[grade], extra: [], grades: undefined } : baseM(state, subject, grade); }
/* MARYLAND, grade 5: the Maryland Integrated Science Assessment (MISA). MSDE blueprint (October 2024): four sessions
   of 40 minutes, two item sets per session; Earth and Space, Life and Physical Science 30-35% each; any grade 3-5 NGSS
   performance expectation. Practice test: each set = information about one phenomenon + 6 questions, one of them a
   written answer scored with the MISA holistic rubric. Ours: 8 sets (items/s5-md.js), 48 questions. */
const sciMD = {
  short: 'MISA', test: 'MISA science practice', minutes: 160, timeNote: '160 minutes, like the four 40-minute sessions of the real test',
  lenNote: 'This practice test has 8 sets of 6 questions, like the real test. The real test is given in four 40-minute sessions, so it is fine to stop after every two sets.',
  grades: { 5: { len: 48, mix: { es: 18, ls: 12, ps: 18 } }, 8: { len: 48, mix: { es: 18, ls: 12, ps: 18 } } },
  cats: { es: 'Earth and Space Science', ls: 'Life Science', ps: 'Physical Science' },
  cat: it => it.md || it.ma && it.ma !== 'te' && it.ma || ({ me: 'ps', fme: 'ps', es: 'es', oe: 'ls' })[it.cat] || 'ps', onTest: it => !!it.md,
  about(g){ return `Built like Maryland's Grade ${g} science test, the Maryland Integrated Science Assessment (MISA): 8 sets, each with information about one investigation or real-world event and 6 questions, one of them a written answer. ${+g === 8 ? 'The real Grade 8 test draws on all of middle school science. These sets cover matter and chemical reactions, motion, forces, energy, waves and light, ecosystems, genes and natural selection, classification, rocks and plate tectonics, and Earth in space.' : 'The sets cover Earth and space, life and physical science from grades 3, 4 and 5, as the real test does.'}`; },
  writeNote: 'On the real test, written answers are scored by trained readers with Maryland\'s rubric, up to 3 points. Read the answer together and check it against the three points listed.',
  tips: {
    es: 'Mark the tip of a shadow with chalk in the morning, at lunch and in the afternoon. Ask "What changed, and what is really moving?"',
    ls: 'Find a rotting log or a compost pile and look for mushrooms, worms and new plants. Ask "Where is the matter from the dead plant going?"',
    ps: 'Test what a fridge magnet picks up and from how far away. Ask "Does it have to touch? What happens as it gets farther away?"' },
  note: 'Practice scores show strengths and next steps. They are not official Maryland scores and do not predict a performance level. Owlmark is not affiliated with the Maryland State Department of Education.'
};
if (ST) { const baseD = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'MD' && sciMD.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'MD', name: 'Maryland', grade, ...sciMD, ...sciMD.grades[grade], extra: [], grades: undefined } : baseD(state, subject, grade); }
/* GEORGIA, grade 5: Georgia Milestones End-of-Grade Science. GaDOE blueprint (July 2025): 46 points; Earth Science
   23% (S5E1), Physical Science 35% (S5P1-3), Life Science 42% (S5L1-4); 30 one-point questions, 8 two-point
   technology-enhanced questions (multiple-part, multiple-select, drag-and-drop, drop-down) and 4 field-test questions
   that do not count. Ours: the 38 questions that count (9 / 13 / 16), 8 of them two-point types. */
const GAE = ['5.10C', '3.10C'], GAP = ['5.6B', '5.6C', '5-PS1-2', '5-PS1-4', 'SC.5.P.9.1', 'SC.5.P.8.1', '5.8B', '4.8A'];
const gaCode = it => it.align && it.align.TEKS, gaRich = it => ['ebsr', 'multi', 'drag', 'drop'].includes(it.type);
// Georgia grade 8: the skill codes of bank S8 that belong to each Georgia domain (S8P1 Matter, S8P2 Energy, S8P3 Motion, S8P4 Waves, S8P5 Force).
const GA8 = { 'OWLM.MIX': 'mt', 'MS-PS1-1': 'mt', 'MS-PS1-2': 'mt', 'MS-PS1-4': 'mt', 'MS-PS1-5': 'mt', 'SC.8.P.8.4': 'mt', 'SC.8.P.8.5': 'mt',
  'MS-PS3-1': 'en', 'MS-PS3-2': 'en', 'MS-PS3-3': 'en', 'MS-PS3-4': 'en', 'MS-PS3-5': 'en', 'SC.7.P.11.2': 'en',
  'SC.6.P.12.1': 'mo', 'MS-PS2-1': 'mo', 'MS-PS2-2': 'mo',
  'MS-PS4-1': 'wv', 'MS-PS4-2': 'wv', 'MS-PS4-3': 'wv', 'SC.7.P.10.1': 'wv', 'S8P4.e': 'wv', 'S8P4.g': 'wv', 'S8P4.c': 'wv',
  'MS-PS2-3': 'fc', 'MS-PS2-4': 'fc', 'MS-PS2-5': 'fc', 'S8P5.b': 'fc' };
const ga8Two = it => gaRich(it) && (it.points || 1) > 1, ga8One = it => gaRich(it) && (it.points || 1) === 1;
const sciGA = {
  short: 'Georgia Milestones Science', test: 'Georgia Milestones Science practice', minutes: 80, timeNote: 'two sections of up to 40 minutes on test day; most students need 20 to 30 minutes for each', // Student Assessment Handbook 2026-2027, page 105
  lenNote: 'The real test has 42 questions, and 4 of them are tryout questions that do not count. This practice test has the 38 that count.',
  grades: { 5: { len: 38, mix: { e: 9, p: 13, l: 16 } },
    // Grade 8 is physical science only (blueprint, July 2025): Matter 28%, Energy 18%, Motion 15%, Waves 24%, Force 15% of 46 points;
    // 30 one-point questions + 8 two-point technology-enhanced questions (+ 4 field-test questions, left out). Question counts below
    // give 13 / 8 / 7 / 11 / 7 points when the two-point questions fall 2 / 2 / 1 / 2 / 1. Only questions that carry 2 points count
    // as the two-point kind; up to 5 one-point drag, drop-down, choose-two or two-part questions may appear too (the blueprint allows 0-5).
    8: { len: 38, mix: { mt: 11, en: 6, mo: 6, wv: 9, fc: 6 },
      cats: { mt: 'Matter', en: 'Energy', mo: 'Motion', wv: 'Waves', fc: 'Force' },
      cat: it => it.ga || GA8[gaCode(it)] || 'mt',
      onTest: it => !it.psg && !it.ma && !it.nos && !!(it.ga || GA8[gaCode(it)]) && ['mc', 'ebsr', 'multi', 'drag', 'drop'].includes(it.type),
      cap: [{ n: 8, test: ga8Two }, { n: 5, test: ga8One }],
      quota: [4, 8, 12, 17, 21, 25, 29, 33].map((from, j) => ({ n: j + 1, from, force: true, inMix: true, test: ga8Two })),
      about(g){ return `Built like the Georgia Milestones Grade ${g} science test, which covers physical science only. Matter has the most questions, then Waves, then Energy, Motion and Force. Most questions are multiple choice, and 8 are two-point questions such as two-part, choose-two, drag-and-drop and drop-down questions. The real test has 42 questions, and 4 of them are tryout questions that do not count. This practice test has 38. Our questions follow Georgia's standards and test blueprint. They were not compared with Georgia's own sample questions.`; },
      tips: {
        mt: 'In the kitchen, ask "Is this a pure substance or a mixture? Did it only change state, or did it become something new?"',
        en: 'On a slide or a swing, ask "Where is the energy stored, and where is it motion?" Touch a spoon left in hot soup and ask how the heat got there.',
        mo: 'In the car, ask "Are we speeding up, slowing down or steady? Which of those are acceleration?" Push an empty and a full cart and compare.',
        wv: 'Clap in a tiled bathroom and in a room with carpet and curtains. Ask "Where is the echo, and what soaked up the sound?" Look through a magnifying glass together.',
        fc: 'Rub a balloon on a sweater and stick it to a wall. Ask "What moved, and why does it stick?" Wrap wire around a nail with a battery and count the paper clips it lifts.' } } },
  cats: { e: 'Earth Science', p: 'Physical Science', l: 'Life Science' },
  cat: it => it.ga || (GAE.includes(gaCode(it)) ? 'e' : GAP.includes(gaCode(it)) ? 'p' : ({ es: 'e', oe: 'l' })[it.cat] || 'p'),
  onTest: it => !it.psg && (!!it.ga || GAE.includes(gaCode(it)) || GAP.includes(gaCode(it))) && ['mc', 'ebsr', 'multi', 'drag', 'drop'].includes(it.type),
  cap: [{ n: 8, test: gaRich }],
  quota: [4, 8, 12, 17, 21, 25, 29, 33].map((from, j) => ({ cat: 'l', n: j + 1, from, force: true, test: gaRich })),
  about(g){ return `Built like the Georgia Milestones Grade ${g} science test: Life Science has the most questions, then Physical Science, then Earth Science. Most questions are multiple choice, and 8 are two-point questions such as two-part, choose-two, drag-and-drop and drop-down questions. The real test has 42 questions, and 4 of them are tryout questions that do not count. This practice test has 38.`; },
  tips: {
    e: 'On a walk, look for land that water or wind has changed: a gully, a sandbar, a worn step. Ask "Was this built up or worn down?"',
    p: 'In the kitchen, ask "Did this only change shape or state, or did it become something new?" Rub a balloon on a sweater and see what it picks up.',
    l: 'Sort animals in a book into fish, amphibians, reptiles, birds and mammals. Ask about a pet or a person: "Which traits came from parents, and which were learned?"' },
  note: 'Practice scores show strengths and next steps. They are not official Georgia Milestones scores and do not predict an achievement level. Owlmark is not affiliated with the Georgia Department of Education.'
};
if (ST) { const baseG = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'GA' && sciGA.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'GA', name: 'Georgia', grade, ...sciGA, ...sciGA.grades[grade], extra: [], grades: undefined } : baseG(state, subject, grade); }
if (ST) { const base0 = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'FL' && sciFL.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'FL', name: 'Florida', grade, ...sciFL, ...sciFL.grades[grade], extra: [], grades: undefined } : base0(state, subject, grade); }
/* ALABAMA: ACAP Summative Science, grades 4, 6 and 8 (ALSDE "2024 Summative Test Blueprints - Science" and the ACAP Summative
   2024 Technical Report, Table 2.14 and Figure 4). Each grade: 56 questions that count (52 one-point multiple-choice, multi-select
   or technology-enhanced questions and 4 two-point technology-enhanced questions) = 60 points, plus 10 field-test questions, in
   two sessions. Grade 8 (physical science only; two 50-minute sessions with a calculator), points by reporting category: Matter
   and Its Interactions 21-23, Motion and Stability: Forces and Interactions 15-17, Energy 12-14, Waves and Their Applications in
   Technologies for Information Transfer 8-10. Ours: 21 / 15 / 12 / 8 questions with one two-point question in each category,
   which gives 22 / 16 / 13 / 9 points. The pool is the physical science pool of the Georgia grade 8 test (table GA8). */
/* Alabama's own sample items (DRC INSIGHT item samplers for grades 4, 6 and 8, captured by Nick 2026-12-24; 15, 11 and 18 items;
   read for question types only): about 40 to 50 percent are plain multiple choice. The rest are drop-down sentences, drag-and-drop
   (labels into a model, steps into order), two-part questions, choose-two and click-the-boxes tables, and almost every item has
   a graph, table, diagram or model. So each grade asks for a share of richer question types (nonMC) as large as its pool can
   give without repeating them on every test. */
const AL8 = { mt: 'mt', mo: 'fr', fc: 'fr', en: 'en', wv: 'wv' }, al8Cat = it => AL8[it.ga || GA8[gaCode(it)]] || 'mt';
const al8Two = c => it => ga8Two(it) && al8Cat(it) === c;
// Grade 6: questions borrowed from the grade 7 and grade 8 banks (their own questions only, not the review copies).
const al6x = () => [7, 8].flatMap(g => ((window.OWL_BANK['S' + g] || {}).items || []).filter(it => it.cat === 'es' && !it.psg && !/^s8-[67]\d{3}$/.test(it.id)));
// The browser holds one grade at a time, so a list made from other grades is kept by itself (window.OWL_AL_SCI) and sent as its own file.
// Until 2026-12-30 it was worked out in the browser, where it was empty: Alabama's grade 6 test had 45 questions and not 56.
const AL6X = () => (window.OWL_AL_SCI || {})[6] || [];
const al6Cat = it => { const c = gaCode(it) || ''; return /^MS-ESS1-[123]$|^MS-PS2-4$|^SC\.8\.E\.5/.test(c) ? 'pl' : /^MS-ESS3-[34]$/.test(c) ? 'hu' : 'sy'; };
const al6Air = it => /^MS-ESS2-[456]$|^MS-ESS3-5$/.test(gaCode(it) || '');
const al6On = it => it.cat === 'es' && !it.psg && !it.ma && !it.nos && !it.ga && !it.fl && !/^s8-[67]\d{3}$/.test(it.id) && ['mc', 'ebsr', 'multi', 'drag', 'drop'].includes(it.type);
const al6Two = c => it => (it.points || 1) > 1 && al6Cat(it) === c;
// Grade 4: questions borrowed from the grade 5 bank, by standard. A few are left out because they go past Alabama's grade 4
// standards (pitch, refraction, classifying animals) or name another state.
const AL4EN = /^4-PS3-|^4-ESS3-1$|^5\.8B$|^SC\.5\.P\.10\.|^SC\.4\.E\.6\.3$|^4\.11A$/, AL4WV = /^4-PS4-|^5\.8C$|^4\.8A$/, AL4LF = /^4-LS1-|^SC\.5\.L\.14\.|^5\.13A$|^SC\.3\.L\.14\.1$/, AL4EA = /^5\.10[BC]$|^4\.10B$|^3\.12D$/;
const AL4NO = new Set(['s5-0235', 's5-0259', 's5-0471', 's5-0472', 's5-0473', 's5-0256', 's5-0257']), AL4LIGHT = new Set(['s5-0021', 's5-0023', 's5-0097', 's5-0098', 's5-0136']);
const al4x = () => ((window.OWL_BANK.S5 || {}).items || []).filter(it => { const c = gaCode(it) || ''; return !it.psg && !it.ma && !it.nos && !AL4NO.has(it.id) && !/^4-/.test(c) && (c === '5.8C' ? AL4LIGHT.has(it.id) : AL4EN.test(c) || AL4WV.test(c) || AL4LF.test(c) || AL4EA.test(c)); });
const AL4X = () => (window.OWL_AL_SCI || {})[4] || [];
if (!window.OWL_DATA) window.OWL_AL_SCI = { get 4(){ return al4x(); }, get 6(){ return al6x(); } };
const al4Cat = it => { const c = gaCode(it) || ''; return AL4EN.test(c) ? 'en' : AL4WV.test(c) ? 'wv' : AL4LF.test(c) ? 'lf' : 'ea'; };
const al4On = it => !it.psg && !it.ma && !it.nos && ['mc', 'ebsr', 'multi', 'drag', 'drop', 'match', 'hot'].includes(it.type);
const al4Two = c => it => (it.points || 1) > 1 && al4Cat(it) === c;
const sciAL = {
  short: 'ACAP Science', test: 'ACAP Summative Science practice',
  grades: {
    8: { len: 56, mix: { mt: 21, fr: 15, en: 12, wv: 8 }, minutes: 100, timeNote: '100 minutes, like the two 50-minute sessions of the real test', sciCalc: true, slack: 0, nonMC: .45,
      lenNote: 'The real test has 66 questions in two sessions, and 10 of them are tryout questions that do not count. This practice test has the 56 that count. It is fine to stop halfway, as the real test does.',
      cats: { mt: 'Matter and Its Interactions', fr: 'Motion and Stability: Forces and Interactions', en: 'Energy', wv: 'Waves and Their Applications in Technologies for Information Transfer' },
      cat: al8Cat,
      onTest: it => !it.psg && !it.ma && !it.nos && !!(it.ga || GA8[gaCode(it)]) && ['mc', 'ebsr', 'multi', 'drag', 'drop'].includes(it.type),
      cap: ['mt', 'fr', 'en', 'wv'].map(c => ({ n: 1, test: al8Two(c) })),
      // One two-point question in each category, spread over the test: each waits for its place, then is the next question of its category.
      quota: [['mt', 6], ['fr', 16], ['en', 26], ['wv', 34]].map(([c, from]) => ({ cat: c, n: 1, from, test: al8Two(c) })),
      about(g){ return `Built like Alabama's Grade ${g} ACAP Summative science test, which covers physical science only. Matter and Its Interactions has the most questions, then Forces and Interactions, then Energy, then Waves. Most questions are multiple choice, and some are choose-two, two-part, drag-and-drop or drop-down questions. Like the real test, 52 questions are worth one point and 4 are worth two points, for 60 points. The real test has 66 questions, and 10 of them are tryout questions that do not count. This practice test has 56.`; },
      tips: {
        mt: 'In the kitchen, ask "Is this a pure substance or a mixture? Did it only change state, or did it become something new?"',
        fr: 'Push an empty cart and a full cart with the same push and compare. Rub a balloon on a sweater, stick it to a wall and ask "What moved, and why does it stick?"',
        en: 'On a slide or a swing, ask "Where is the energy stored, and where is it motion?" Touch a spoon left in hot soup and ask how the heat got there.',
        wv: 'Clap in a tiled bathroom and in a room with carpet and curtains. Ask "Where is the echo, and what soaked up the sound?"' } },
    /* Grade 6 is all Earth and space science (standards 6.ES.1 to 6.ES.16): two 45-minute sessions, no calculator. Points by
       reporting category: Earth's Place in the Universe 10-12, Earth's Systems 40-42, Earth and Human Activity 7-9. Ours:
       10 / 38 / 8 questions with 1, 2 and 1 two-point questions = 11 / 40 / 9 points. Owlmark teaches Earth science across
       grades 6 to 8, so the pool is the Earth questions of the grade 6 bank plus the stand-alone Earth and space questions
       of the grade 7 and grade 8 banks (AL6X). Inside Earth's Systems, at most 20 questions are about water, weather and
       climate, so at least 18 are about rocks, plates and Earth's history. */
    6: { len: 56, mix: { pl: 10, sy: 38, hu: 8 }, minutes: 90, timeNote: '90 minutes, like the two 45-minute sessions of the real test', slack: 0, nonMC: .35,
      lenNote: 'The real test has 66 questions in two sessions, and 10 of them are tryout questions that do not count. This practice test has the 56 that count. It is fine to stop halfway, as the real test does.',
      cats: { pl: 'Earth\'s Place in the Universe', sy: 'Earth\'s Systems', hu: 'Earth and Human Activity' },
      cat: al6Cat, onTest: al6On,
      cap: [{ n: 1, test: al6Two('pl') }, { n: 1, test: it => al6Two('sy')(it) && al6Air(it) }, { n: 1, test: it => al6Two('sy')(it) && !al6Air(it) }, { n: 1, test: al6Two('hu') },
        { n: 20, test: it => al6Cat(it) === 'sy' && al6Air(it) }],
      quota: [{ cat: 'sy', n: 1, from: 6, test: it => al6Two('sy')(it) && !al6Air(it) }, { cat: 'pl', n: 1, from: 16, test: al6Two('pl') },
        { cat: 'sy', n: 1, from: 28, test: it => al6Two('sy')(it) && al6Air(it) }, { cat: 'hu', n: 1, from: 38, test: al6Two('hu') }],
      about(g){ return `Built like Alabama's Grade ${g} ACAP Summative science test, which covers Earth and space science only. Earth's Systems has the most questions (rocks, plates, Earth's history, water, weather and climate), then Earth's Place in the Universe (day and night, seasons, the Moon, gravity, stars), then Earth and Human Activity. Most questions are multiple choice, and some are choose-two, two-part, drag-and-drop or drop-down questions. Like the real test, 52 questions are worth one point and 4 are worth two points, for 60 points. The real test has 66 questions, and 10 of them are tryout questions that do not count. This practice test has 56.`; },
      tips: {
        pl: 'On a clear evening, find the Moon and draw its shape. Do it again a week later and ask "Where is the Sun now, and which side of the Moon is lit?"',
        sy: 'Pick up a rock outdoors and ask "Is it made of grains, crystals or layers? How could it have formed?" On a rainy day, follow the water and ask where it will go next.',
        hu: 'Read the water bill or the electric bill together and ask "What could our family change to use less next month, and how would we know it worked?"' } },
    /* Grade 4 (standards 4.PS.1 to 4.ES.17): two 45-minute sessions, no calculator. Points by reporting category: Energy 16-18,
       Waves and Their Applications in Technologies for Information Transfer 10-12, From Molecules to Organisms: Structures and
       Processes 10-12, Earth's Systems 20-21. Ours: 16 / 10 / 10 / 20 questions with one two-point question in each category
       = 17 / 11 / 11 / 21 points. The pool is the stand-alone questions of the grade 4 bank plus grade 5 bank questions that
       sit on Alabama's grade 4 standards (AL4X): circuits and forms of energy, renewable and nonrenewable resources, light
       that reflects or is blocked, human organs, plant and animal structures, fossils, and how wind, water and ice shape land. */
    4: { len: 56, mix: { en: 16, wv: 10, lf: 10, ea: 20 }, minutes: 90, timeNote: '90 minutes, like the two 45-minute sessions of the real test', slack: 0, nonMC: .35,
      lenNote: 'The real test has 66 questions in two sessions, and 10 of them are tryout questions that do not count. This practice test has the 56 that count. It is fine to stop halfway, as the real test does.',
      cats: { en: 'Energy', wv: 'Waves and Their Applications in Technologies for Information Transfer', lf: 'From Molecules to Organisms: Structures and Processes', ea: 'Earth\'s Systems' },
      cat: al4Cat, onTest: al4On,
      cap: ['en', 'wv', 'lf', 'ea'].map(c => ({ n: 1, test: al4Two(c) })),
      quota: [['ea', 6], ['en', 16], ['wv', 26], ['lf', 34]].map(([c, from]) => ({ cat: c, n: 1, from, test: al4Two(c) })),
      about(g){ return `Built like Alabama's Grade ${g} ACAP Summative science test. Earth's Systems has the most questions (fossils and rock layers, soil, weathering and erosion, maps of Earth's features, natural hazards), then Energy, then Waves (waves, light and codes) and Structures and Processes (the parts of plants and animals, body systems, the senses). Most questions are multiple choice, and some are choose-two, two-part, drag-and-drop or drop-down questions. Like the real test, 52 questions are worth one point and 4 are worth two points, for 60 points. The real test has 66 questions, and 10 of them are tryout questions that do not count. This practice test has 56.`; },
      tips: {
        en: 'Roll a ball slowly and then fast into a row of blocks. Ask "Which roll had more energy, and how can you tell?" At a light switch, ask where the energy comes from and what it turns into.',
        wv: 'Drop a pebble in a puddle with a leaf floating on it. Ask "Did the leaf travel with the wave, or just bob up and down?" Make up a flashlight code together.',
        lf: 'Look closely at a houseplant or a pet and name three body parts. For each one ask "What job does it do, and what would happen without it?"',
        ea: 'After rain, look for a place where water has carried soil away and a place where it dropped it. Ask "What slowed the water down here?"' } } },
  note: 'Practice scores show strengths and next steps. They are not official ACAP scores and do not predict a proficiency level. Owlmark is not affiliated with the Alabama State Department of Education.'
};
if (ST) { const baseA = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'AL' && sciAL.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'AL', name: 'Alabama', grade, ...sciAL, ...sciAL.grades[grade], extra: +grade === 6 ? AL6X() : +grade === 4 ? AL4X() : [], grades: undefined } : baseA(state, subject, grade); }
/* Helpers shared by the states whose science tests report Physical, Life and Earth and Space Science over a grade band
   (California, Alaska): the grade 5 bank's four categories fold into the three sciences, and questions written only for one
   state's own standards stay off (Massachusetts tasks; Florida nature-of-science questions; Georgia's classification, cells and
   microbes, which are not in the grade 3-5 NGSS-style standards). */
const SCI3 = { me: 'ps', fme: 'ps', es: 'es', oe: 'ls', ps: 'ps', ls: 'ls' };
const sci3Own = it => (typeof it.md === 'string' && SCI3[it.md]) || SCI3[it.cat] || 'ps';
// A whole investigation set counts in one science: the science of its first question (one Maryland set mixes life and physical questions).
const SETCAT = window.OWL_MEMO(), psgKey = it => [].concat(it.psg)[0];
const setCat = it => { const k = psgKey(it); if (SETCAT[k] === undefined){ let f = null; for (const b of Object.values(window.OWL_BANK || {})){ f = b && b.items && b.items.find(x => x.psg && psgKey(x) === k); if (f) break; } SETCAT[k] = sci3Own(f || it); } return SETCAT[k]; };
const sci3Cat = it => it.psg && !it.ma ? setCat(it) : sci3Own(it);
const sci3Solo = it => !it.psg && !it.ma && !it.nos && !it.fl && !/^S5L[134]/.test(gaCode(it) || '') && ['mc', 'ebsr', 'multi', 'drag', 'drop', 'match', 'hot'].includes(it.type);
const sci3Set = c => it => !!it.psg && !!it.md && sci3Cat(it) === c;
/* CALIFORNIA: California Science Test (CAST), grades 5 and 8 (CDE revised CAST blueprint, January 2020, used from 2021-22, and
   "Organization of the California Science Test", May 2026). Untimed, about two hours. Stand-alone questions first: 26 in grade 5
   and 28 in grade 8 (two segments), then three performance tasks of 4 to 6 questions each, one each for Physical, Life, and
   Earth and Space Sciences; one more segment is a field test that does not count. CAST practice test scoring guides (grades 5
   and 8, read for structure only): 41 and 46 questions; about 4 in 10 are multiple choice, the rest drop-down, table, choose-two,
   two-part and written answers worth 2 points; each task ends with a written answer. The three sciences are one third of the test
   each. The grade 5 test draws on the grades 3-5 standards and the grade 8 test on grades 6-8. Ours: the stand-alone questions,
   then three investigation sets (a story with data and 6 questions, one of them written), one per science. */
const sciCA = {
  short: 'CAST', test: 'California Science Test (CAST) practice', minutes: 0, timeNote: 'no time limit, like the real test (it takes about two hours)', slack: 0, nonMC: .4,
  grades: { 5: { len: 44, mix: { ps: 15, ls: 15, es: 14 }, solo: 26 }, 8: { len: 46, mix: { ps: 16, ls: 15, es: 15 }, solo: 28, sciCalc: true } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  cat: sci3Cat, onTest: it => sci3Solo(it) || (!!it.psg && !!it.md),
  cap: [...['ps', 'ls', 'es'].map(c => ({ n: 1, test: sci3Set(c) })), { n: 6, test: it => it.type === 'ebsr' && !it.psg }],
  about(g){ const n = +g === 8 ? 28 : 26; return `Built like the Grade ${g} California Science Test (CAST): ${n} stand-alone questions first, then three performance tasks, one each for physical, life, and Earth and space sciences. The three sciences get an equal share of the test. Like the real test, it draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}. Each task here is a short account of an investigation with data and 6 questions, one of them a written answer. On the real test, tasks have 4 to 6 questions, a few stand-alone questions also need a written answer, and some questions use on-screen simulations. Owlmark's California tasks do not have simulations yet, so the data is given in tables, and the written answers are inside the tasks. The real test also has one more section of tryout questions that do not count, which is left out here.`; },
  lenNote: 'This practice test has the stand-alone questions and the three performance tasks that count on the real test. The real test has no time limit and takes about two hours, so it is fine to do it in two sittings.',
  writeNote: 'On the real test, a written answer is worth up to 2 points and is scored by trained readers. Read the answer together and check it against the points listed.',
  tips: {
    ps: 'Roll a toy car down a ramp and change one thing at a time, such as the height. Ask "What did we change? What did we keep the same? What does the pattern tell us?"',
    ls: 'On a walk, pick one plant or animal and ask "Where does it get its energy and its matter? What would change here if it disappeared?"',
    es: 'After rain, look at where water ran and what it moved. Ask "What evidence shows how this land was shaped, and what would you measure to be sure?"' },
  note: 'Practice scores show strengths and next steps. They are not official CAASPP scores and do not predict an achievement level. Owlmark is not affiliated with the California Department of Education.'
};
// The three tasks come after the stand-alone questions, one per science; until then they are held back.
[5, 8].forEach(g => { sciCA.grades[g].quota = ['ps', 'ls', 'es'].map(c => ({ n: 1, from: sciCA.grades[g].solo, force: true, test: sci3Set(c) })); });
if (ST) { const baseC = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'CA' && sciCA.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'CA', name: 'California', grade, ...sciCA, ...sciCA.grades[grade], extra: [], grades: undefined } : baseC(state, subject, grade); }
/* ALASKA: Alaska Science Assessment, grades 5 and 8 (DEED "Alaska Science Assessment Blueprint"; Educator Guide to Assessment
   Reports; Test Administration Directions, spring 2025). 40 questions and 40 points in each grade: multiple-choice, multi-select
   and technology-enhanced questions, every one worth one point; three parts of about 40 minutes, untimed; a basic calculator in
   every part. Points by domain, both grades: Physical Science 12-14, Life Science 12-14, Earth and Space Science 12-14. Grade 5
   draws on the grades 3-5 standards and grade 8 on grades 6-8. Ours: 13 / 13 / 14, stand-alone questions only, no written
   answers, and no question worth two points. Strand targets inside each domain are not enforced. */
const sciAK = {
  short: 'Alaska Science Assessment', test: 'Alaska Science Assessment practice', minutes: 0, timeNote: 'no time limit, like the real test (about 120 minutes in three parts)', slack: 0, nonMC: .2, sciCalc: true,
  grades: { 5: { len: 40, mix: { ps: 13, ls: 13, es: 14 } }, 8: { len: 40, mix: { ps: 13, ls: 13, es: 14 } } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  cat: sci3Cat, onTest: it => sci3Solo(it) && (it.points || 1) === 1,
  cap: [{ n: 6, test: it => it.type === 'ebsr' }], // the directions say most questions have four choices and one answer; two-part questions are one kind among several
  about(g){ return `Built like the Grade ${g} Alaska Science Assessment: 40 questions worth one point each, shared almost equally among physical science, life science, and Earth and space science. Like the real test, it draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}. Most questions are multiple choice, and some are choose-two, two-part, drag-and-drop or drop-down questions. The real test is given in three parts of about 40 minutes each with no time limit.`; },
  lenNote: 'This practice test has 40 questions, like the real test. The real test is given in three parts, so it is fine to stop after every 13 or 14 questions.',
  tips: {
    ps: 'Roll a toy car down a ramp and change one thing at a time, such as the height. Ask "What did we change? What did we keep the same? What does the pattern tell us?"',
    ls: 'Pick an animal or a plant that lives near you and ask "What does it eat, and what eats it? Which of its traits help it get through the winter?"',
    es: 'Write down the temperature, the sky and the hours of daylight once a week. Ask "What pattern do you see, and what causes it?"' },
  note: 'Practice scores show strengths and next steps. They are not official Alaska Science Assessment scores and do not predict an achievement level. Owlmark is not affiliated with the Alaska Department of Education and Early Development.'
};
if (ST) { const baseK = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'AK' && sciAK.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'AK', name: 'Alaska', grade, ...sciAK, ...sciAK.grades[grade], extra: [], grades: undefined } : baseK(state, subject, grade); }
/* ARIZONA: Arizona's Science Test (AzSCI), grades 5 and 8 (ADE AzSCI Blueprints, February 2026; AzSCI 2025 Technical Report,
   test design and Table 2.5; Item Specifications; Spring 2027 Test Coordinator's Manual). 50 questions that count, 55 points,
   plus 10 field-test questions, in three untimed units of 60-90 minutes: 15 questions in short independent sets, then 35
   questions in 7 cluster sets of 5 questions about one phenomenon. Multiple-choice, technology-enhanced and two-part questions;
   most are worth 1 point and two-part questions with independent parts are worth 2 (55 points means about 5 of them). No
   written answers. Shares: grade 5 Physical 40-48%, Life 28-36%, Earth and Space 20-28%; grade 8 Physical 36-44%, Life 30-38%,
   Earth and Space 22-30%. Grade 5 covers the grades 3-5 standards and grade 8 the grades 6-8 standards (60% from the tested
   grade, 20% from each earlier grade; that split is not enforced here). Ours: 15 stand-alone questions, then 7 investigation
   sets with their written question left out (5 questions each): 3 physical, 2 life, 2 Earth and space. */
const azTwo = it => !it.psg && (it.points || 1) > 1;
const sciAZ = {
  short: 'AzSCI', test: 'Arizona Science Test (AzSCI) practice', minutes: 0, timeNote: 'no time limit, like the real test', slack: 0, nonMC: .3, solo: 15,
  grades: { 5: { len: 50, mix: { ps: 22, ls: 16, es: 12 }, sciCalc: true }, 8: { len: 50, mix: { ps: 21, ls: 16, es: 13 }, sciCalc: 'sci', sciRef: { formulas: [], note: 'A periodic table like the one students can open on the real Grade 8 test. Practice finding an element and reading its box.' } } },
  cats: { ps: 'Physical Science', es: 'Earth and Space Science', ls: 'Life Science' },
  cat: sci3Cat, onTest: it => sci3Solo(it) || (!!it.psg && !!it.md && it.type !== 'write'),
  cap: [{ n: 15, test: sci3Set('ps') }, { n: 10, test: sci3Set('ls') }, { n: 10, test: sci3Set('es') }, { n: 5, test: azTwo }, { n: 4, test: it => it.type === 'ebsr' && !it.psg }],
  // The seven sets come after the 15 stand-alone questions, in turn: physical, life, Earth and space, and so on.
  quota: [[5, 'ps', 15], [5, 'ls', 15], [5, 'es', 15], [10, 'ps', 30], [10, 'ls', 30], [10, 'es', 30], [15, 'ps', 45]].map(([n, c, from]) => ({ n, from, force: true, test: sci3Set(c) })),
  about(g){ return `Built like Arizona's Grade ${g} science test (AzSCI): 50 questions, with 15 stand-alone questions first and then 7 sets of 5 questions, each set about one investigation or real-world event. Physical science has the largest share, then life science, then Earth and space science. Like the real test, it draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}, and it has no written answers: questions are multiple choice, choose-two, two-part, drag-and-drop, drop-down or table questions. The real test also has 10 tryout questions that do not count, which are left out here.`; },
  lenNote: 'This practice test has the 50 questions that count on the real test. The real test is given in three units with no time limit, so it is fine to stop after the first 15 questions and again after three sets.',
  tips: {
    ps: 'Roll a toy car down a ramp and change one thing at a time, such as the height. Ask "What did we change? What did we keep the same? What does the pattern tell us?"',
    es: 'After a monsoon storm or a long dry spell, look at a wash or a bare slope. Ask "What moved, what caused it, and what evidence shows it?"',
    ls: 'Pick a desert plant or animal and ask "Which of its traits help it live with little water? Where does it get its energy and its matter?"' },
  note: 'Practice scores show strengths and next steps. They are not official AzSCI scores and do not predict a performance level. Owlmark is not affiliated with the Arizona Department of Education.'
};
if (ST) { const baseZ = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'AZ' && sciAZ.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'AZ', name: 'Arizona', grade, ...sciAZ, ...sciAZ.grades[grade], extra: [], grades: undefined } : baseZ(state, subject, grade); }
/* ARKANSAS: ATLAS Science, grades 3-8 (Arkansas DESE "Science Grade 3-8 Interim and Summative Blueprint", updated July 28,
   2025). Every grade: 6 clusters (2 each for Physical, Life, and Earth and Space Science) and 10 stand-alone questions; estimated
   average test time 75 minutes; DOK 1-3. Stand-alone questions by science: grade 3 = 3 / 4 / 3, grade 4 = 4 / 2 / 4,
   grade 5 = 4 / 2 / 4, grade 6 = 2 / 4 / 4, grade 7 = 3 / 4 / 3, grade 8 = 4 / 4 / 2. Each grade tests only its own
   grade's standards (grade 6 = PS3, LS1, LS3, ESS2-4 to 6, ESS3; grade 7 = PS1, LS1-6 and 7, LS2, ESS2-1 to 3, ESS3-1 and 2;
   grade 8 = PS2, PS3-1 and 2, PS4, LS3-1, LS4, ESS1), which is how our grade 3, 4, 6, 7 and 8 banks are organized. The blueprint
   does not say how many questions a cluster has; the state's two training tests (Cambium practice site, captured by Nick
   2026-12-24) each show one cluster as one item with a stimulus (text, tables, a figure) and Parts A to D (multiple choice,
   a click-the-boxes table, choose two, drag). Ours: 10 stand-alone questions and 6 investigation sets of 5 questions (the
   set's written question is left out) = 40 questions, 5 stand-alone questions before each group of three sets.
   Built for grades 3, 4, 7 and 8. Grade 5 and grade 6 wait for investigation sets on their own grade's standards. */
const AR8 = /^MS-(PS2|PS4|LS4|ESS1)-|^MS-PS3-[12]$|^MS-LS3-1$|^S8P4|^S8P5/;
const arSolo = it => !it.psg && !it.ma && !it.nos && !it.rev && (it.points || 1) === 1 && ['mc', 'ebsr', 'multi', 'drag', 'drop', 'match', 'hot'].includes(it.type);
const arSet = c => it => !!it.psg && !it.ma && sci3Cat(it) === c;
// Grade 5: only questions and sets on the grade 5 standards. Arkansas counts gravity (5-PS2-1) and energy from the Sun in food
// (5-PS3-1) as physical science, so stand-alone questions are sorted by standard, not by the bank's own category.
const AR5 = /^5-(PS[123]|LS[12]|ESS[123])-|^5\.6[ABC]$|^5\.9A$|^5\.10A$|^5\.12A$|^SC\.5\.P\.[89]\.1$/, AR5SETS = new Set(['mdwater', 'mdshadow', 'mdnight', 'mdlog', 'mdsugar', 'mdpowder', 'mdradish', 'mdjar',
  'mdbottle', 'mdspoon', 'mdcup', 'mdworm', 'mdowl', 'mdduck', 'mdmount', 'mdstars', 'mdgarden',
  'mdlamps', 'mdnoon', 'mdlake', 'mdcreek', 'mdlakes', 'mdsalt', 'mdtoss', 'mdcurds', 'mdsorter', 'mdhummer', 'mddung',
  'mdmoss', 'mdmush', 'mdsalmon', 'mdmussel', 'mdsmell', 'mdsand', 'mdbutter', 'mdplaster', 'mdorange', 'mdsun', 'mdcups']); // the second line: s5-md4.js, the third line: s5-md5.js
const ar5Cat = it => { if (it.psg) return setCat(it); const c = gaCode(it) || ''; return /^5-PS|^5\.6|^SC\.5\.P\./.test(c) ? 'ps' : /^5-LS|^5\.12A/.test(c) ? 'ls' : 'es'; };
const sciAR = {
  short: 'ATLAS Science', test: 'ATLAS Science practice', minutes: 0, timeNote: 'no timer here; Arkansas estimates about 75 minutes for the real test', slack: 0, nonMC: .3,
  grades: { 3: { len: 40, mix: { ps: 13, ls: 14, es: 13 } }, 4: { len: 40, mix: { ps: 14, ls: 12, es: 14 } },
    5: { len: 40, mix: { ps: 14, ls: 12, es: 14 }, cat: ar5Cat, onTest: it => it.psg ? AR5SETS.has(psgKey(it)) && it.type !== 'write' : arSolo(it) && !it.ga && !it.fl && AR5.test(gaCode(it) || '') && !/\bdens/i.test([it.stem, ...(it.choices || [])].join(' ')) },
    6: { len: 40, mix: { ps: 12, ls: 14, es: 14 } }, 7: { len: 40, mix: { ps: 13, ls: 14, es: 13 } },
    8: { len: 40, mix: { ps: 14, ls: 14, es: 12 }, onTest: it => AR8.test(gaCode(it) || '') && !it.rev && ((arSolo(it) && (it.points || 1) === 1) || (!!it.psg && !!it.md && it.type !== 'write')) } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  cat: sci3Cat, onTest: it => arSolo(it) || (!!it.psg && !it.ma && it.type !== 'write'),
  cap: [...['ps', 'ls', 'es'].map(c => ({ n: 10, test: arSet(c) })), { n: 3, test: it => it.type === 'ebsr' && !it.psg }],
  quota: [[5, 5], [10, 25]].flatMap(([n, from]) => ['ps', 'ls', 'es'].map(c => ({ n, from, force: true, test: arSet(c) }))),
  about(g){ return `Built like Arkansas's Grade ${g} ATLAS science test: 10 stand-alone questions and 6 clusters, two each for physical science, life science, and Earth and space science. Like the real test, it covers the Grade ${g} science standards only. Each cluster here is a short account of an investigation or a real-world event with data and 5 questions. On Arkansas's own training test, a cluster is one question with about four parts, so 5 questions per cluster is close to the real thing. Arkansas does not publish an exact count.`; },
  lenNote: 'The real test has 10 stand-alone questions and 6 clusters. This practice test has 10 stand-alone questions and 6 sets of 5 questions, 40 in all.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a creek bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official ATLAS scores and do not predict an achievement level. Owlmark is not affiliated with the Arkansas Department of Education.'
};
if (ST) { const baseR = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'AR' && sciAR.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'AR', name: 'Arkansas', grade, ...sciAR, ...sciAR.grades[grade], extra: [], grades: undefined } : baseR(state, subject, grade); }
/* COLORADO: CMAS Science, grades 5 and 8 (Colorado Department of Education: "CMAS Science Grade 5 Assessment Framework",
   September 2024; "CMAS Science Middle School Assessment Framework"; 2024-25 CMAS Technical Report, Appendix A test
   blueprints, Appendix H points and Appendix K form counts; 2027 CMAS Science Paper Practice Resources, read for structure
   only). Vendor: Pearson (TestNav).
   GRADE 5 (grade 5 standards only): 51 points. Physical Science 35% (5-PS1-1 to 4, 5-PS2-1), Physical/Life Science 24%
   (5-PS3-1, 5-LS1-1, 5-LS2-1), Earth and Space Science 41%. Clusters 24 to 26 points (7 to 9 each, one per category), mini
   clusters 10 to 12 points (6 each), stand-alone 15 points. Spring 2025 form: 39 questions, 12 of them constructed response
   (2 points each, 47% of the points).
   GRADE 8 (all middle school standards): 61 points. Physical 34%, Life 36%, Earth and Space 30%. Three clusters of 7 points,
   four mini clusters of 6 points, stand-alone 16 points. Spring 2025 form: 47 questions, 14 constructed response.
   A design that fits both forms exactly, used here: grade 5 = 3 clusters (4 one-point questions + 2 written answers), 2 mini
   clusters (2 + 2), 13 stand-alone (11 one-point + 2 written). Grade 8 = 3 clusters (3 + 2), 4 mini clusters (2 + 2),
   16 one-point stand-alone questions. Points by category come out as the blueprint's: grade 5 = 18 / 12 / 21, grade 8 =
   21 / 22 / 18.
   The clusters are Owlmark investigation sets with some one-point questions left out (COKEEP) and two Colorado written
   answers added; mini clusters and the written answers are in items/s5-co.js, items/s8-co.js and items/s-co2.js and reach the test only
   through prof.extra. Written answers are scored by a parent with a two-line checklist and are not in the app's score.
   TIME: three units of 80 minutes in 2025; 3 hours 15 minutes in 2025-26 (CDE fact sheet). For spring 2027 the state cuts
   45 minutes of science time and uses fewer sessions (Chalkbeat, 2026-11-03: grades 5 and 8 go from 11 hours to 9.5 hours in
   all, grades with no science test lose 45 minutes), and the 2027 online practice resource has two sections of 20 or 21
   questions with 1 hour 15 minutes each. So the timer here is 150 minutes.
   QUESTION KINDS (2027 online practice resource, Item Sets 1 and 2, read for structure only): of the one-point questions about
   half are multiple choice and about a third are drop-down sentences; the rest are tables with one choice per row, choose
   two or three, drag, and click on a picture. No two-part questions. About 30% of all questions are written answers. So
   nonMC is .62 (written answers count as not multiple choice) and items/s5-co.js and s8-co.js add drop-down and table
   questions (co: 'solo1'). */
const CO5SET = { mdsugar: 'ps', mdpowder: 'ps', co5ball: 'ps', co5drop: 'ps', mdlog: 'pl', mdradish: 'pl', mdjar: 'pl', mdwater: 'es', mdshadow: 'es', mdnight: 'es', co5snow: 'es', co5day: 'es', mdplaster: 'ps', co5metal: 'ps', co5trail: 'es' };
const CO8SET = { g8carts: 'ps', g7burn: 'ps', g6cup: 'ps', co8skate: 'ps', co8signal: 'ps', g8snails: 'ls', g7deer: 'ls', g6squash: 'ls', co8yeast: 'ls', co8cells: 'ls', co8fossil: 'ls', g8lamp: 'es', g7ridge: 'es', g6towns: 'es', co8burn: 'es', co8well: 'es', co8stairs: 'ls', co8peas: 'ls', co8ferret: 'ls', co8cart: 'ps', co8dunes: 'es' };
const COKEEP = new Set(['s5-1065', 's5-1066', 's5-1067', 's5-1068', 's5-0630', 's5-0631', 's5-0633', 's5-0634', 's5-0636', 's5-0637', 's5-0639', 's5-0640', 's5-0358', 's5-0359', 's5-0361', 's5-0362', 's5-0642', 's5-0644', 's5-0645', 's5-0646',
  's5-0648', 's5-0649', 's5-0651', 's5-0652', 's5-0346', 's5-0348', 's5-0349', 's5-0350', 's5-0352', 's5-0354', 's5-0355', 's5-0356', 's5-0552', 's5-0553', 's5-0554', 's5-0556',
  's8-0001', 's8-0002', 's8-0004', 's8-7023', 's8-7025', 's8-7026', 's8-6126', 's8-6127', 's8-6128', 's8-0056', 's8-0059', 's8-0060', 's8-7056', 's8-7057', 's8-7060', 's8-6138', 's8-6139', 's8-6141',
  's8-0078', 's8-0079', 's8-0082', 's8-7100', 's8-7103', 's8-7104', 's8-6149', 's8-6152', 's8-6153']);
const coX = g => (window.OWL_CO_SCI || {})[g] || [];
const coSolo1 = it => !it.psg && !it.ma && !it.nos && !it.ga && !it.fl && (it.points || 1) === 1 && ['mc', 'ebsr', 'multi', 'drag', 'drop', 'match', 'hot'].includes(it.type);
const co5Cat = it => { if (it.psg) return CO5SET[psgKey(it)] || 'es'; const c = gaCode(it) || ''; return /^5-PS3-1$|^5-LS|^5\.12A/.test(c) ? 'pl' : /^5-PS|^5\.6|^SC\.5\.P\./.test(c) ? 'ps' : 'es'; };
const co8Cat = it => { if (it.psg) return CO8SET[psgKey(it)] || 'ps'; const c = gaCode(it) || ''; return /^MS-LS/.test(c) ? 'ls' : /^MS-ESS/.test(c) ? 'es' : 'ps'; };
// NGSS leaves density out of grade 5 (5-PS1-3 assessment boundary), so questions about density stay out.
const coDens = it => /\bdens/i.test([it.stem, ...(it.choices || [])].join(' '));
// Colorado's online practice sets have no two-part (Part A, Part B) questions, so those stay out of the stand-alone pool.
const co5On = it => it.co ? true : it.psg ? COKEEP.has(it.id) : coSolo1(it) && it.type !== 'ebsr' && !it.rev && AR5.test(gaCode(it) || '') && !coDens(it);
const co8On = it => it.co ? true : it.psg ? COKEEP.has(it.id) : coSolo1(it) && it.type !== 'ebsr' && /^MS-(PS|LS|ESS)\d-\d$/.test(gaCode(it) || '');
// These tests see the question after the profile has set its category (it.cat).
const coMiniKey = it => /^co\d/.test(psgKey(it) || ''), coCl = c => it => !!it.psg && !coMiniKey(it) && it.cat === c, coMini = c => it => !!it.psg && coMiniKey(it) && it.cat === c;
const coW = c => it => !it.psg && it.type === 'write' && it.cat === c, coOne = c => it => !it.psg && it.type !== 'write' && it.cat === c;
const coF = (n, from, test) => ({ n, from, force: true, test });
const sciCO = {
  short: 'CMAS Science', test: 'CMAS Science practice', minutes: 150, timeNote: '150 minutes; Colorado\'s 2027 online practice sets give 75 minutes for each of two sections', slack: 0, nonMC: .62,
  grades: {
    5: { len: 39, writeN: 12, mix: { ps: 13, pl: 10, es: 16 }, cat: co5Cat, onTest: co5On, cats: { ps: 'Physical Science', pl: 'Physical/Life Science', es: 'Earth and Space Science' },
      cap: [coCl('ps'), coCl('pl'), coCl('es')].map(test => ({ n: 6, test })).concat([{ n: 4, test: coMini('ps') }, { n: 0, test: coMini('pl') }, { n: 4, test: coMini('es') },
        { n: 1, test: coW('ps') }, { n: 0, test: coW('pl') }, { n: 1, test: coW('es') }, { n: 2, test: coOne('ps') }, { n: 4, test: coOne('pl') }, { n: 5, test: coOne('es') }]),
      // 4 stand-alone, the physical cluster, 3 stand-alone (the third a written answer), an Earth mini cluster, the physical/life
      // cluster, 3 stand-alone, a physical mini cluster, the Earth cluster, 3 stand-alone.
      quota: [coF(6, 4, coCl('ps')), coF(1, 12, coW('es')), coF(4, 13, coMini('es')), coF(6, 17, coCl('pl')), coF(1, 25, coW('ps')), coF(4, 26, coMini('ps')), coF(6, 30, coCl('es'))] },
    8: { len: 47, writeN: 14, mix: { ps: 17, ls: 16, es: 14 }, cat: co8Cat, onTest: co8On, cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
      cap: [coCl('ps'), coCl('ls'), coCl('es')].map(test => ({ n: 5, test })).concat([{ n: 4, test: coMini('ps') }, { n: 8, test: coMini('ls') }, { n: 4, test: coMini('es') },
        { n: 8, test: coOne('ps') }, { n: 3, test: coOne('ls') }, { n: 5, test: coOne('es') }]),
      // 4 stand-alone, the physical cluster, 2 stand-alone, a life mini cluster, 2 stand-alone, an Earth mini cluster, the life
      // cluster, 3 stand-alone, a physical mini cluster, 2 stand-alone, a second life mini cluster, the Earth cluster, 3 stand-alone.
      quota: [coF(5, 4, coCl('ps')), coF(4, 11, coMini('ls')), coF(4, 17, coMini('es')), coF(5, 21, coCl('ls')), coF(4, 29, coMini('ps')), coF(8, 35, coMini('ls')), coF(5, 39, coCl('es'))] } },
  about(g){ return +g === 8
    ? 'Built like Colorado\'s Grade 8 CMAS science test: 47 questions worth 61 points. There are three clusters (a longer account of an investigation with 5 questions), four mini clusters (a short account with 4 questions) and 16 stand-alone questions. Physical science, life science, and Earth and space science each get about a third of the points, and the test draws on the science of grades 6, 7 and 8. Like the real test, almost half of the points come from written answers worth 2 points each: there are 14 of them, all inside the clusters and mini clusters. On this practice test the data are given in tables.'
    : 'Built like Colorado\'s Grade 5 CMAS science test: 39 questions worth 51 points. There are three clusters (a longer account of an investigation with 6 questions), two mini clusters (a short account with 4 questions) and 13 stand-alone questions. Like the real test, it covers the Grade 5 science standards only, with Earth and space science the largest part. Almost half of the points come from written answers worth 2 points each: there are 12 of them. On this practice test the data are given in tables.'; },
  lenNote: 'This practice test has the questions that count on the real test. Colorado gives the real test in separate timed sections, so it is fine to take a break about halfway. Written answers take the most time.',
  scoreNote: 'Every question the app scores is worth 1 point. On the real test each written answer is worth 2 points, almost half of the total.',
  writeNote: 'On the real test, each written answer is worth up to 2 points and is scored by trained readers. Read the answer together and tick each line that the answer really does. Each line is 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp. Ask your child to say what happened and then to write two sentences that explain why.',
    pl: 'Grow a bean in a cup on a windowsill. Ask "Where is the new material in the plant coming from? Where does an animal that eats plants get its energy?" Have your child write the answer in two sentences.',
    ls: 'Pick one plant or animal on a walk. Ask "Which of its traits help it live here? What would change if its food ran short?" Have your child write the answer with one piece of evidence.',
    es: 'Watch the snow line on the mountains or the level of a creek through the spring. Ask "What pattern do you see, and what explains it?" Practice writing a claim and the evidence for it.' },
  note: 'Practice scores show strengths and next steps. They are not official CMAS scores and do not predict a performance level. Owlmark is not affiliated with the Colorado Department of Education.'
};
if (ST) { const baseO = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'CO' && sciCO.grades[grade] && coX(+grade).length && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'CO', name: 'Colorado', grade, ...sciCO, ...sciCO.grades[grade], extra: coX(+grade), grades: undefined } : baseO(state, subject, grade); }
/* CONNECTICUT: Connecticut NGSS Assessment, grades 5 and 8 (grade 11 is outside Owlmark's grades). Sources: CSDE "Standard
   NGSS Assessment Overview" (2022-23, the overview on the CSDE NGSS documents page): six item clusters and 12 stand-alone
   items; a cluster takes about 6 to 12 minutes and a stand-alone item 1 to 3; untimed, estimated 90 minutes; grade 5 covers
   the grades 3-5 standards and grade 8 covers grades 6-8; selected response, multi-select, table match, edit in-line choice,
   graphs and simulations; a calculator, and a periodic table in grade 8; an overall score and Life, Physical and Earth/Space
   scores; some field-test items are added (not counted here). Connecticut NGSS Assessment Technical Report 2020-2021,
   Volume 2, Tables 12 and 13 (test blueprint): each science has exactly 2 clusters and 4 stand-alone items; a performance
   expectation is tested at most once; a core idea (such as PS1 or LS2) gets at most 1 cluster and 2 stand-alone items, and
   Earth's Place in the Universe (ESS1) and Earth and Human Activity (ESS3) at most 1 stand-alone item; every student gets a
   different set of items, with the sciences in mixed order. The documents do not say how many questions a cluster has
   (Connecticut scores a cluster through several scoring assertions). AIR and CSDE "Item Types" (2019): a cluster shows a
   real-world phenomenon beside its questions; a stand-alone item has a short stimulus and 1 or 2 interactions.
   OURS: 12 stand-alone questions and 6 investigation sets of 5 questions (the set's written question is left out, since the
   state test is scored by machine) = 42 questions: two stand-alone questions, then a set, six times; sets in the order
   physical, life, Earth and space, twice. The two sets of a science come from different core ideas, and the stand-alone
   questions follow the core idea limits above. Grade 8 also keeps each performance expectation to one stand-alone question
   or one set. Grade 5 questions carry Texas, Florida, Georgia and NGSS codes, so the core idea comes from the NGSS code when
   there is one and from the Owlmark topic when there is not. Left out of grade 5: planets and galaxies, Moon phases and
   density (not in the grades 3-5 standards), cells, classification and microbes, and questions that name another state. */
const CT5T = { matter: 'PS1', mix: 'PS1', part: 'PS1', states: 'PS1', force: 'PS2', static: 'PS2', circuit: 'PS3', energy: 'PS3', light: 'PS4', sky: 'ESS1', stars: 'ESS1',
  water: 'ESS2', spheres: 'ESS2', wx: 'ESS2', land: 'ESS2', rocks: 'ESS2', eco: 'LS2', grow: 'LS1', adapt: 'LS1', organs: 'LS1', plants: 'LS1', traits: 'LS3' };
const CT5SET = { mdsugar: 'PS1', mdpowder: 'PS1', mdmagnet: 'PS2', mdswing: 'PS2', mdmarble: 'PS3', mdalarm: 'PS3', mdbox: 'PS4', mdlog: 'LS2', mdjar: 'LS2', mdfrog: 'LS1', mdradish: 'LS1',
  mdcactus: 'LS4', mdbeak: 'LS4', mdpups: 'LS3', mdrocks: 'ESS2', mdcity: 'ESS2', mdwater: 'ESS2', mdcliff: 'ESS1', mdshadow: 'ESS1', mdnight: 'ESS1',
  mdbottle: 'PS1', mdspoon: 'PS1', mdcup: 'PS1', mdworm: 'LS2', mdowl: 'LS2', mdduck: 'LS1', mdmount: 'ESS2', mdstars: 'ESS1', mdgarden: 'ESS3',
  mdlamps: 'ESS1', mdnoon: 'ESS1', mdlake: 'ESS2', mdcreek: 'ESS2', mdlakes: 'ESS2', mdsalt: 'ESS3', mdtoss: 'PS2', mdcurds: 'PS1', mdsorter: 'PS1', mdhummer: 'PS3', mddung: 'LS2', mdmoss: 'LS1', mdmush: 'LS2', mdsalmon: 'LS2', mdmussel: 'LS2', mdsmell: 'PS1', mdsand: 'PS1', mdbutter: 'PS1', mdplaster: 'PS1', mdorange: 'PS2', mdsun: 'ESS1', mdcups: 'ESS2' };
// Earth and Human Activity (ESS3) in the grade 5 bank: natural resources by code, and these questions on natural hazards and on protecting the land.
const CT5E3 = /^5-ESS3-|^4\.11A$|^SC\.4\.E\.6\.3$/, CT5HAZ = new Set(['s5-0032', 's5-0461', 's5-0463', 's5-0465', 's5-0613', 's5-0622', 's5-0623', 's5-0626']);
const CT5DCI = window.OWL_MEMO(), ctText = it => [it.stem, ...(it.choices || [])].join(' ');
const ct5Dci = it => { if (CT5DCI[it.id] === undefined){ const c = gaCode(it) || '', n = /^[345]-(PS|LS|ESS)(\d)-\d$/.exec(c), TP = window.OWL_TOPICS, t = TP && (TP.S5 || []).find(x => TP.match(x, it));
  CT5DCI[it.id] = n ? n[1] + n[2] : CT5E3.test(c) || CT5HAZ.has(it.id) ? 'ESS3' : (t && CT5T[t.id]) || ''; } return CT5DCI[it.id]; };
const ct8Dci = it => { const n = /^MS-(PS|LS|ESS)(\d)-\d$/.exec(gaCode(it) || ''); return n ? n[1] + n[2] : ''; };
const CT8SET = window.OWL_MEMO(), ct8SetDci = it => { const k = psgKey(it); if (CT8SET[k] === undefined){ const f = ((window.OWL_BANK.S8 || {}).items || []).find(x => x.psg && psgKey(x) === k); CT8SET[k] = f && f.md && !f.ma ? ct8Dci(f) : ''; } return CT8SET[k]; };
const ctSci = d => ({ P: 'ps', L: 'ls', E: 'es' })[(d || '')[0]];
const ctOut = it => /\bdens|planet|galax|solar system|full moon|new moon|crescent|\bphases?\b|tilted axis|Everglades|\b(Alabama|Alaska|Arizona|Arkansas|California|Colorado|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Wisconsin|Wyoming)\b/.test(ctText(it).replace(/\bPhase\b/g, 'phase').replace(/Full Moon|New Moon/gi, 'full moon'));
const ct1 = it => !it.psg && !it.ma && !it.nos && !it.fl && !/^S5L[134]/.test(gaCode(it) || '') && (it.points || 1) === 1 && ['mc', 'ebsr', 'multi', 'drag', 'drop', 'match', 'hot', 'bars'].includes(it.type); // 'bars' (build a bar graph) stays only in the states listed in GRAPH_OK at the end of this file
const ct5Cat = it => it.psg ? ctSci(CT5SET[psgKey(it)]) || setCat(it) : ctSci(ct5Dci(it)) || sci3Own(it);
const ct8Cat = it => it.psg ? ctSci(ct8SetDci(it)) || sci3Cat(it) : ctSci(ct8Dci(it)) || sci3Own(it);
const ct5On = it => it.psg ? !!CT5SET[psgKey(it)] && !it.ma && it.type !== 'write' : ct1(it) && !!ct5Dci(it) && !ctOut(it);
const ct8On = it => it.psg ? !!ct8SetDci(it) && it.type !== 'write' : ct1(it) && !!ct8Dci(it);
// These tests see the question after the profile has set its category (it.cat).
const ctSet = c => it => !!it.psg && it.cat === c, ctOne = c => it => !it.psg && it.cat === c;
const CTDCI = ['PS1', 'PS2', 'PS3', 'PS4', 'LS1', 'LS2', 'LS3', 'LS4', 'ESS1', 'ESS2', 'ESS3'];
const ctCaps = (dci, setDci, one = /^ESS[13]$/) => [...['ps', 'ls', 'es'].flatMap(c => [{ n: 4, test: ctOne(c) }, { n: 10, test: ctSet(c) }]),
  ...CTDCI.flatMap(d => [{ n: one.test(d) ? 1 : 2, test: it => !it.psg && dci(it) === d }, { n: 5, test: it => !!it.psg && setDci(it) === d }]),
  { n: 3, test: it => it.type === 'ebsr' && !it.psg }];
// Grade 8: a performance expectation is tested once, by one stand-alone question or by one set.
const CT8PE = { PS1: 6, PS2: 5, PS3: 5, PS4: 3, LS1: 8, LS2: 5, LS3: 2, LS4: 6, ESS1: 4, ESS2: 6, ESS3: 5 };
const ct8PeCaps = Object.entries(CT8PE).flatMap(([d, n]) => Array.from({ length: n }, (_, k) => `MS-${d}-${k + 1}`)).map(pe => ({ n: 1, test: it => (gaCode(it) || '') === pe }));
const sciCT = {
  short: 'NGSS Assessment', test: 'Connecticut NGSS science practice', minutes: 0, timeNote: 'no time limit, like the real test (Connecticut estimates about 90 minutes)', slack: 0, nonMC: .35, sciCalc: true,
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: ct5On, cap: ctCaps(ct5Dci, it => CT5SET[psgKey(it)]) },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: ct8On, cap: ctCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps),
      sciRef: { formulas: [], note: 'A periodic table like the one students can open on the real Grade 8 test. Practice finding an element and reading its box.' } } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  // Two stand-alone questions, then a set, six times. The sets go physical, life, Earth and space, twice.
  quota: [[5, 2, 'ps'], [5, 9, 'ls'], [5, 16, 'es'], [10, 23, 'ps'], [10, 30, 'ls'], [10, 37, 'es']].map(([n, from, c]) => ({ n, from, force: true, test: ctSet(c) })),
  about(g){ return `Built like Connecticut's Grade ${g} NGSS science test: 12 stand-alone questions and 6 clusters, with 4 stand-alone questions and 2 clusters each for physical science, life science, and Earth and space science. Like the real test, it draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}, and the two clusters of a science are about different big ideas. Each cluster here is a short account of an investigation or a real-world event with data and 5 questions. Connecticut does not publish how many questions a cluster has. The real test is taken on a computer and has no written answers, and neither does this one. Every full practice test here has at least one cluster with an on-screen simulation: your child chooses the settings, runs each trial and fills in the data table. The other clusters give the data in finished tables.`; },
  lenNote: 'The real test has 12 stand-alone questions and 6 clusters that count, plus a few tryout questions that do not. This practice test has 12 stand-alone questions and 6 sets of 5 questions, 42 in all.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official Connecticut NGSS Assessment scores and do not predict a performance level. Owlmark is not affiliated with the Connecticut State Department of Education.'
};
if (ST) { const baseT = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'CT' && sciCT.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'CT', name: 'Connecticut', grade, ...sciCT, ...sciCT.grades[grade], extra: [], grades: undefined } : baseT(state, subject, grade); }
/* DELAWARE: DeSSA Science, grades 5 and 8 (Nick, 2026-12-24). Read 2026-12-24:
   - Delaware Department of Education, science assessment blueprint (public, December 2019):
     education.delaware.gov/wp-content/uploads/2024/06/de_science_test_final_blueprint_public_dec_2019.pdf
   - Delaware Department of Education, NGSS item specifications (May 2019), with Appendix A (standards by grade):
     education.delaware.gov/wp-content/uploads/2024/06/de_ngss_item_specifications_5919.pdf
   Facts used. Grade 5: 26 questions that count = 1 integrative item cluster (6 questions, one extended response worth 4 points),
   2 regular item clusters (5 questions each, one constructed response worth 2 points) and 10 stand-alone questions; grade 5
   standards only (13 of them); points Physical 46% (38 to 54), Earth and Space 38% (30 to 46), Life 15% (10 to 28).
   Grade 8: 35 questions = 1 integrative cluster, 3 regular clusters, 14 stand-alone; only the standards Delaware teaches in
   grade 8 (MS-PS3-1 to 5, MS-PS4-1 and 2, MS-ESS2-1, 4, 5, 6, MS-ESS3-2 to 5, MS-LS1-6 and 7, MS-LS2-1 to 5); points Earth 35%
   (27 to 43), Life 30% (20 to 35), Physical 35% (27 to 43). Plus 6 or 8 tryout questions that do not count. Other questions are
   worth 1 or 2 points. Estimated time: 20 to 24 minutes for the integrative cluster, 13 to 16 for a regular cluster, 1 to 3 for a
   stand-alone question. NOT published: a time limit, a calculator rule.
   Ours: existing banks only. The integrative cluster is one whole Owlmark investigation set (5 questions and its written
   answer). A regular cluster is a set with one question left out (4 questions and its written answer). Written answers keep
   Owlmark's three-point parent checklist. */
const DE8 = /^MS-(PS3-[1-5]|PS4-[12]|ESS2-[1456]|ESS3-[2-5]|LS1-[67]|LS2-[1-5])$/;
const DE8SETS = new Set(['g8ramp', 'g8rope', 'g6cup', 'g6heat', 'g6towns', 'g6pans', 'g7quarry', 'g7elodea', 'g7deer', 'g7compost', 'g7lake', 'g6mix', 'g6tube', 'g6roof', 'g6idle', 'g8water', 'g7gauge', 'g7meal', 'g7aphid', 'g6oven', 'g6bounce', 'g6breeze', 'g6co2', 'g7yeast', 'g7turtle', 'g7crystal', 'g7volcano', 'g8pane', 'g8sands', 'g8tsun', 'g8quiet', 'g8tank', 'g8hail', 'g8fork', 'g7acorn']); // the last seven before g6oven: s6c.js and s7c.js; then four of s6d.js, four of s7d.js, one of s8k.js and two of s8l.js
const DEIIC = new Set(['mdsugar', 'mdpowder', 'mdbottle', 'mdcurds', 'g8ramp', 'g6heat', 'g8hail']); // sets used whole, as the integrative cluster
const deSolo = it => !it.psg && !it.ma && !it.nos && ['mc', 'ebsr', 'multi', 'drag', 'drop', 'match', 'hot'].includes(it.type);
// The question a regular cluster leaves out: the one Colorado's clusters also leave out where that was chosen by hand, else the fifth.
const DEOUT = window.OWL_MEMO();
const deOut = (it, bank) => { const k = bank + ' ' + psgKey(it); if (!DEOUT[k]){ const all = noPool(((window.OWL_BANK[bank] || {}).items || [])).filter(x => x.psg && psgKey(x) === psgKey(it) && x.type !== 'write');
  const kept = all.filter(x => COKEEP.has(x.id)); DEOUT[k] = new Set((kept.length === 4 ? all.filter(x => !COKEEP.has(x.id)) : all.slice(4)).map(x => x.id)); } return DEOUT[k].has(it.id); };
const de5On = it => it.psg ? AR5SETS.has(psgKey(it)) && (DEIIC.has(psgKey(it)) || !deOut(it, 'S5')) : deSolo(it) && !it.rev && !it.ga && !it.fl && AR5.test(gaCode(it) || '') && !coDens(it);
const de8On = it => it.psg ? DE8SETS.has(psgKey(it)) && (DEIIC.has(psgKey(it)) || !deOut(it, 'S8')) : deSolo(it) && DE8.test(gaCode(it) || '');
const deIic = c => it => !!it.psg && it.cat === c && DEIIC.has(psgKey(it)), deRic = c => it => !!it.psg && it.cat === c && !DEIIC.has(psgKey(it)), deOne = c => it => !it.psg && it.cat === c;
const deTwo = { n: 3, test: it => !it.psg && (it.points || 1) > 1 };
const sciDE = {
  short: 'DeSSA Science', test: 'DeSSA Science practice', minutes: 0, slack: 0, nonMC: .4,
  grades: {
    // 3 stand-alone, the integrative cluster (physical), 3 stand-alone, an Earth cluster, 4 stand-alone, a life cluster.
    5: { len: 26, writeN: 3, mix: { ps: 12, ls: 5, es: 9 }, cat: ar5Cat, onTest: de5On, timeNote: 'no time limit here (Delaware\'s own estimates add up to about 60 to 85 minutes)',
      cap: [{ n: 6, test: deIic('ps') }, { n: 0, test: deRic('ps') }, { n: 5, test: deRic('es') }, { n: 5, test: deRic('ls') }, { n: 0, test: deIic('es') }, { n: 0, test: deIic('ls') },
        { n: 6, test: deOne('ps') }, { n: 4, test: deOne('es') }, { n: 0, test: deOne('ls') }, deTwo],
      quota: [coF(6, 3, deIic('ps')), coF(5, 12, deRic('es')), coF(5, 21, deRic('ls'))] },
    // 3 stand-alone, the integrative cluster (physical), 3 stand-alone, a life cluster, 4 stand-alone, an Earth cluster, 4 stand-alone, a physical cluster.
    8: { len: 35, writeN: 4, mix: { ps: 13, ls: 9, es: 13 }, cat: ct8Cat, onTest: de8On, timeNote: 'no time limit here (Delaware\'s own estimates add up to about 75 to 115 minutes)',
      cap: [{ n: 6, test: deIic('ps') }, { n: 5, test: deRic('ps') }, { n: 5, test: deRic('ls') }, { n: 5, test: deRic('es') }, { n: 0, test: deIic('ls') }, { n: 0, test: deIic('es') },
        { n: 2, test: deOne('ps') }, { n: 4, test: deOne('ls') }, { n: 8, test: deOne('es') }, deTwo,
        // a standard gets at most two stand-alone questions
        ...['PS3-1', 'PS3-2', 'PS3-3', 'PS3-4', 'PS3-5', 'PS4-1', 'PS4-2', 'ESS2-1', 'ESS2-4', 'ESS2-5', 'ESS2-6', 'ESS3-2', 'ESS3-3', 'ESS3-4', 'ESS3-5', 'LS1-6', 'LS1-7', 'LS2-1', 'LS2-2', 'LS2-3', 'LS2-4', 'LS2-5']
          .map(pe => ({ n: 2, test: it => !it.psg && gaCode(it) === 'MS-' + pe }))],
      quota: [coF(6, 3, deIic('ps')), coF(5, 12, deRic('ls')), coF(5, 21, deRic('es')), coF(5, 30, deRic('ps'))] } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ return +g === 8
    ? 'Built like Delaware\'s Grade 8 DeSSA Science test: 35 questions that count. There is one integrative item cluster (a longer investigation with 6 questions, one of them a written answer), three regular item clusters (an investigation with 5 questions, one of them a written answer) and 14 stand-alone questions. Like the real test, it covers only the science Delaware teaches in grade 8: energy and waves; weather, climate and how people affect Earth; and ecosystems and how living things use matter and energy. Earth and space science and physical science get a little more weight than life science. On the real test the integrative cluster follows a storyline with several sources and its long written answer is worth 4 points, and the short written answers are worth 2 points. Here each cluster is one investigation with data, and every written answer has a three-point checklist for a parent.'
    : 'Built like Delaware\'s Grade 5 DeSSA Science test: 26 questions that count. There is one integrative item cluster (a longer investigation with 6 questions, one of them a written answer), two regular item clusters (an investigation with 5 questions, one of them a written answer) and 10 stand-alone questions. Like the real test, it covers grade 5 science only, with the most weight on physical science, then Earth and space science, then life science. On the real test the integrative cluster follows a storyline with several sources and its long written answer is worth 4 points, and the short written answers are worth 2 points. Here each cluster is one investigation with data, and every written answer has a three-point checklist for a parent.'; },
  lenNote: 'The real test also has 6 or 8 tryout questions that do not count. They are left out here.',
  scoreNote: 'Most questions are worth 1 point and a few are worth 2.',
  writeNote: 'On the real test, the long written answer is worth up to 4 points and a short one up to 2, scored by trained readers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of sugar in water. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "Where does it get its matter and its energy? What would change if one part of this ecosystem were gone?"',
    es: 'Keep a one-week weather log, or follow one water drop from a puddle to a cloud and back. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official DeSSA scores and do not predict a performance level. Owlmark is not affiliated with the Delaware Department of Education.'
};
if (ST) { const baseD = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'DE' && sciDE.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'DE', name: 'Delaware', grade, ...sciDE, ...sciDE.grades[grade], extra: [], grades: undefined } : baseD(state, subject, grade); }
/* DISTRICT OF COLUMBIA: DC Science Assessment, grades 5 and 8 (Nick, 2026-12-24). Read 2026-12-24:
   - OSSE, "DC Science Assessment Design and Blueprints", Grade 5 and Grade 8 (December 2019; still the documents on OSSE's
     publication page osse.dc.gov/publication/dc-science-assessment-design-and-blueprints)
   - OSSE, DC Science Assessment page (osse.dc.gov/science): NGSS, grades 5, 8 and high school biology, Pearson TestNav.
   Facts used. The whole test is item clusters, no stand-alone questions. Four units of three clusters, 45 minutes a unit
   (180 minutes); three units count (9 clusters, 54 questions, 81 points) and three clusters are tryouts. A cluster has 6
   questions and 9 points: four 1-point questions, one 2-point question and one constructed response worth 3 points, scored
   by hand. Grade 5 covers the grades 3 to 5 standards, grade 8 the grades 6 to 8 standards. Share of standards on the test:
   grade 5 physical 35 to 45%, life 25 to 35%, Earth and space 25 to 35%; grade 8 physical 30 to 40%, life 35 to 45%, Earth
   and space 20 to 30%. NOT published here: calculator and reference-sheet rules.
   Ours: 9 Owlmark investigation sets (5 one-point questions and a written answer with a three-point checklist), in three
   groups of three, 135 minutes. Grade 5: three sets each for physical, life and Earth; grade 8: 3 physical, 4 life, 2 Earth. */
const dcDci5 = it => CT5SET[psgKey(it)] || '', dc5On = it => !!it.psg && !!it.md && !it.ma && !!dcDci5(it), dc8On = it => !!it.psg && !!ct8SetDci(it);
const dcCaps = (dci, two) => CTDCI.map(d => ({ n: two.test(d) ? 12 : 6, test: it => dci(it) === d }));
// One forced set per slot: the k-th set of a science starts at question 6 × (its place in the order).
const dcQuota = order => { const seen = {}; return order.map((c, i) => coF(6 * (seen[c] = (seen[c] || 0) + 1), 6 * i, ctSet(c))); };
const sciDC = {
  short: 'DC Science', test: 'DC Science Assessment practice', minutes: 135, timeNote: '135 minutes: three 45-minute units, as on the real test', slack: 0, nonMC: .4,
  grades: {
    5: { len: 54, writeN: 9, mix: { ps: 18, ls: 18, es: 18 }, cat: ct5Cat, onTest: dc5On, cap: dcCaps(dcDci5, /^ESS/), quota: dcQuota(['ps', 'ls', 'es', 'ls', 'es', 'ps', 'es', 'ps', 'ls']) },
    8: { len: 54, writeN: 9, mix: { ps: 18, ls: 24, es: 12 }, cat: ct8Cat, onTest: dc8On, cap: dcCaps(ct8SetDci, /^LS/), quota: dcQuota(['ps', 'ls', 'es', 'ls', 'ps', 'ls', 'es', 'ls', 'ps']) } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ return `Built like the Grade ${g} DC Science Assessment: 9 item clusters with 6 questions each, 54 questions in all, and no stand-alone questions. Each cluster is an account of an investigation or a real-world event with data, and it ends with a written answer. Like the real test, it draws on ${+g === 8 ? 'the science of grades 6, 7 and 8, with a little more life science than physical science and the least Earth and space science' : 'the science of grades 3, 4 and 5, shared between physical science, life science, and Earth and space science'}. On the real test a cluster is worth 9 points: four 1-point questions, one 2-point question and a written answer worth 3 points that trained readers score. Here a cluster has five 1-point questions and a written answer with a three-point checklist for a parent.`; },
  lenNote: 'The real test has four 45-minute units of three clusters. Three units count and one holds tryout clusters, which are left out here. Take a break after every three clusters, as students do between units.',
  scoreNote: 'Every question answered on screen is worth 1 point.',
  writeNote: 'On the real test, each written answer is worth up to 3 points and is scored by trained readers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official DC Science Assessment scores and do not predict a performance level. Owlmark is not affiliated with the Office of the State Superintendent of Education.'
};
if (ST) { const baseC = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'DC' && sciDC.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'DC', name: 'District of Columbia', grade, ...sciDC, ...sciDC.grades[grade], extra: [], grades: undefined } : baseC(state, subject, grade); }
/* HAWAII: Hawaii State Assessment (HSA) Science, grades 5 and 8. Read 2026-12-24:
   - Hawaii State Department of Education, "Other Assessments" page (science section): hawaiipublicschools.org/academics/other-assessments/
   - HSA Science and Biology 1 EOC Exam 2024-2025 Technical Report, Volume 1 (annual report), Volume 2 (test development,
     Tables 12, 13 and 15) and Volume 5 (test administration), linked from hawaiipublicschools.org/academics/types-of-testing/
     (the state's public Google Drive folder "2024-25 HSA NGSS Science and Biology 1 EOC Technical Report").
   Facts used. Six item clusters and 12 stand-alone questions count: 2 clusters and 4 stand-alone questions each for physical
   science, life science, and Earth and space science. A core idea (PS1, LS2 ...) gets at most 1 cluster and 2 stand-alone
   questions; a performance expectation is tested at most once. Grade 5 draws on grades 3 to 5 (42 expectations), grade 8 on
   grades 6 to 8 (55). Adaptive; the sciences come in mixed order (no fixed sections). Tryout questions that do not count: one
   cluster or four stand-alone questions. No time limit; in spring 2025, 85 of 100 students finished within about 118 minutes
   (grade 5) and 116 minutes (grade 8). The state page estimates 6 to 12 minutes a cluster and 2 to 3 minutes a stand-alone
   question. Two opportunities a year in grades 5 and 8; the higher score is reported. Four performance levels.
   NOT in these documents: questions per cluster, score points, calculator and periodic table rules (the test administration
   manuals are on alohahsap.org, which does not allow automated reading).
   Ours: the Connecticut build (same shared design), existing banks only, except that every core idea may have 2 stand-alone
   questions (Connecticut allows 1 for two Earth and space ideas). No calculator or periodic table is offered because the rule
   was not read. */
const hiCaps = (dci, setDci) => ctCaps(dci, setDci, /^$/);
const sciHI = {
  short: 'HSA Science', test: 'Hawaii HSA Science practice', minutes: 0, timeNote: 'no time limit, like the real test (most students finish within about 2 hours)', slack: 0, nonMC: .35,
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: ct5On, cap: hiCaps(ct5Dci, it => CT5SET[psgKey(it)]) },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: ct8On, cap: hiCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps) } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  // Two stand-alone questions, then a set, six times. The sets go physical, life, Earth and space, twice.
  quota: [[5, 2, 'ps'], [5, 9, 'ls'], [5, 16, 'es'], [10, 23, 'ps'], [10, 30, 'ls'], [10, 37, 'es']].map(([n, from, c]) => ({ n, from, force: true, test: ctSet(c) })),
  about(g){ return `Built like Hawaii's Grade ${g} HSA Science test: 12 stand-alone questions and 6 clusters, with 4 stand-alone questions and 2 clusters each for physical science, life science, and Earth and space science. Like the real test, it draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}, the sciences come in mixed order, and the two clusters of a science are about different big ideas. Each cluster here is a short account of an investigation or a real-world event with data and 5 questions. Hawaii does not publish how many questions a cluster has. The real test is taken on a computer and picks each next question from how the student is doing; this practice test does not adapt. On this practice test the data are given in tables.`; },
  lenNote: 'The real test has 12 stand-alone questions and 6 clusters that count, plus a few tryout questions that do not. This practice test has 12 stand-alone questions and 6 sets of 5 questions, 42 in all.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk or at the beach, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week log of rain, wind and clouds, or look at a stream bank or a rocky shore. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official HSA Science scores and do not predict a performance level. Owlmark is not affiliated with the Hawaii State Department of Education.'
};
if (ST) { const baseH = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'HI' && sciHI.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'HI', name: 'Hawaii', grade, ...sciHI, ...sciHI.grades[grade], extra: [], grades: undefined } : baseH(state, subject, grade); }
/* IDAHO: ISAT Science, grades 5 and 8. Read 2026-12-24 (all on sde.idaho.gov):
   - Elementary Science ISAT Blueprint 2023-2024 and Middle School Science ISAT Blueprint 2023-2024 (updated 09/19/2023):
     /assessment/isat-cas/files/summative-assessments/Elementary-Science-ISAT-Blueprint-2023-2024.pdf and Middle-School-...
   - ISAT Science Technical Report 2023-2024, Volume 2 (blueprint tables, Table 15): /assessment/isat-cas/files/general/ISAT-Science-Technical-Report-2023-2024-V2.pdf
   - Elementary and Middle School Science ISAT Specifications (updated 10/09/2024) and the 2022 science standards reference:
     /academic/standards/files/standards-review/science/Science-Standards-Reference-2022.pdf
   Facts used. Six clusters and 12 stand-alone questions count: 2 clusters and 4 stand-alone questions each for physical,
   life, and Earth and space science. A core idea gets at most 1 cluster and 2 stand-alone questions; a standard is tested at
   most once. Grade 5 draws on the grade 3 to 5 standards, grade 8 on the middle school standards (2022 Idaho science
   standards). Adaptive, sciences in mixed order. Tryout questions (one cluster or four stand-alone questions) do not count.
   Not timed; in 2023-24, 85 of 100 students finished within about 124 minutes (grade 5) and 101 minutes (grade 8).
   Idaho's middle school standards differ from NGSS: no standard on animal behaviors and plant structures for reproduction
   (MS-LS1-4), on factors that affect growth (MS-LS1-5) or on sense receptors (MS-LS1-8); MS-ESS-3.5 is about what has made
   climate vary over Earth's history, so questions about present-day warming are left out. (Idaho adds MS-LS-1.4, what counts
   as living, and MS-LS-2.4, energy through trophic levels; we have no questions written to those codes.)
   NOT read: calculator and periodic table rules (the Science ISAT Guide did not open). None is offered.
   Ours: the Connecticut and Hawaii build (same shared design), existing banks only. */
const ID8NO = /^MS-LS1-[458]$/, ID8WARM = /global warming|greenhouse|climate change|carbon dioxide|rising temperature|global temperature|warming/i;
const id8On = it => ct8On(it) && !ID8NO.test(gaCode(it) || '') && !(gaCode(it) === 'MS-ESS3-5' && ID8WARM.test(ctText(it)));
const sciID = {
  short: 'ISAT Science', test: 'Idaho ISAT Science practice', minutes: 0, timeNote: 'no time limit, like the real test (most students finish within about 2 hours)', slack: 0, nonMC: .35,
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: ct5On, cap: hiCaps(ct5Dci, it => CT5SET[psgKey(it)]) },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: id8On, cap: hiCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps) } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  quota: [[5, 2, 'ps'], [5, 9, 'ls'], [5, 16, 'es'], [10, 23, 'ps'], [10, 30, 'ls'], [10, 37, 'es']].map(([n, from, c]) => ({ n, from, force: true, test: ctSet(c) })),
  about(g){ return `Built like Idaho's Grade ${g} ISAT Science test: 12 stand-alone questions and 6 clusters, with 4 stand-alone questions and 2 clusters each for physical science, life science, and Earth and space science. Like the real test, it draws on ${+g === 8 ? 'the middle school science standards (grades 6, 7 and 8)' : 'the science of grades 3, 4 and 5'}, the sciences come in mixed order, and the two clusters of a science are about different big ideas. Each cluster here is a short account of an investigation or a real-world event with data and 5 questions. Idaho does not publish how many questions a cluster has. The real test is taken on a computer and picks each next question from how the student is doing; this practice test does not adapt. On this practice test the data are given in tables.`; },
  lenNote: 'The real test has 12 stand-alone questions and 6 clusters that count, plus a few tryout questions that do not. This practice test has 12 stand-alone questions and 6 sets of 5 questions, 42 in all.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official ISAT Science scores and do not predict a performance level. Owlmark is not affiliated with the Idaho Department of Education.'
};
if (ST) { const baseI = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'ID' && sciID.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'ID', name: 'Idaho', grade, ...sciID, ...sciID.grades[grade], extra: [], grades: undefined } : baseI(state, subject, grade); }
/* ILLINOIS: Illinois Science Assessment (ISA), grades 5 and 8. Read 2026-12-24 (isbe.net):
   - ISBE, Illinois Science Assessment Grade 5 Blueprint and Grade 8 Blueprint: isbe.net/Documents/Grade5-ISA-Blueprint.pdf, Grade-8-ISA-Blueprint.pdf
   - ISBE, Illinois Science Assessment Technical Report 2024-2025 (sections 2.3, 2.4, 5; Tables 2.1 to 2.3): isbe.net/Documents/ISA-2024-2025-Technical-Report.pdf
   Facts used. Three sections. A section has 4 clusters that count (6 or 7 questions each, 25 in all: 24 multiple choice and
   1 constructed response scored 0 to 3) and one tryout cluster. So 12 clusters, 75 questions, 81 points count; 4 clusters and
   27 points for each of physical, life, and Earth and space science; every section has clusters from all three. No
   stand-alone questions. Grade 5 lists the grade 3 to 5 expectations, grade 8 the middle school ones (NGSS). A section takes
   about 45 minutes and may take up to 2 hours. In 2025 the questions that count were multiple choice and constructed
   response only; other question kinds were being tried out. Pearson TestNav. Levels 1 to 4.
   NOT in these documents: calculator and reference rules.
   Ours: existing sets only. 12 sets of 5 one-point questions; one set in each section keeps its written answer (three-point
   parent checklist). 63 questions. No timer, because the state's time is a guide and not a limit. */
const IL_W = ['mdsugar', 'mdmagnet', 'mdjar', 'mdradish', 'mdwater', 'mdshadow', 'mdbottle', 'mdworm', 'mdgarden', 'mdlake', 'mdsalt', 'mdcurds', 'mddung', 'mdsalmon', 'mdmussel', 'mdplaster', 'mdsmell', 'mdsun', 'mdcups', 'g8ramp', 'g7models', 'g7elodea', 'g8snails', 'g8cliff', 'g6towns', 'g8tusk', 'g8isles', 'g8rust', 'g8skate', 'g8comet', 'g8field'];
const ilW = it => IL_W.includes(psgKey(it));
const il5On = it => dc5On(it) && (it.type !== 'write' || ilW(it)), il8On = it => dc8On(it) && (it.type !== 'write' || ilW(it));
const ilSetW = c => it => !!it.psg && it.cat === c && ilW(it), ilSetN = c => it => !!it.psg && it.cat === c && !ilW(it);
// Section 1: physical (with the written answer), life, Earth, physical. Section 2: life (written), Earth, physical, life.
// Section 3: Earth (written), physical, life, Earth. A section is 6 + 5 + 5 + 5 = 21 questions.
const ilQuota = [coF(6, 0, ilSetW('ps')), coF(5, 6, ilSetN('ls')), coF(5, 11, ilSetN('es')), coF(5, 16, ilSetN('ps')),
  coF(6, 21, ilSetW('ls')), coF(10, 27, ilSetN('es')), coF(10, 32, ilSetN('ps')), coF(10, 37, ilSetN('ls')),
  coF(6, 42, ilSetW('es')), coF(15, 48, ilSetN('ps')), coF(15, 53, ilSetN('ls')), coF(15, 58, ilSetN('es'))];
const ilCaps = dci => [...['ps', 'ls', 'es'].flatMap(c => [{ n: 6, test: ilSetW(c) }, { n: 15, test: ilSetN(c) }]), ...CTDCI.map(d => ({ n: 10, test: it => dci(it) === d }))];
const sciIL = {
  short: 'ISA', test: 'Illinois Science Assessment practice', minutes: 0, timeNote: 'no timer: on the real test each of the three sections takes about 45 minutes, and students may use up to 2 hours for a section', slack: 0,
  grades: { 5: { len: 63, writeN: 3, mix: { ps: 21, ls: 21, es: 21 }, cat: ct5Cat, onTest: il5On, cap: ilCaps(dcDci5), quota: ilQuota },
    8: { len: 63, writeN: 3, mix: { ps: 21, ls: 21, es: 21 }, cat: ct8Cat, onTest: il8On, cap: ilCaps(ct8SetDci), quota: ilQuota } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ return `Built like the Grade ${g} Illinois Science Assessment: 12 clusters and no stand-alone questions, with 4 clusters each for physical science, life science, and Earth and space science. Each cluster is an account of an investigation or a real-world event with data. Like the real test, it draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}, every section has all three sciences, and each section has one written answer. On the real test a cluster has 6 or 7 questions, so 75 questions count; here a cluster has 5 questions, and one cluster in each section adds a written answer. In 2025 the questions that counted on the real test were multiple choice plus the written answers; some questions here use other kinds, such as choosing two answers or filling a sentence from a menu.`; },
  lenNote: 'The real test has three sections. Each has 4 clusters that count and one tryout cluster, which is left out here. This practice test has the 12 clusters that count: 63 questions. Take a break after every four clusters, as students do between sections.',
  scoreNote: 'Every question answered on screen is worth 1 point.',
  writeNote: 'On the real test, each written answer is worth up to 3 points. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official Illinois Science Assessment scores and do not predict a performance level. Owlmark is not affiliated with the Illinois State Board of Education.'
};
if (ST) { const baseL = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'IL' && sciIL.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'IL', name: 'Illinois', grade, ...sciIL, ...sciIL.grades[grade], extra: [], grades: undefined } : baseL(state, subject, grade); }
/* INDIANA: ILEARN Science, grade 4 (grade 6 waits for questions on Indiana's grade 6 standards). Read 2026-12-24:
   - Indiana Department of Education, Indiana Assessment Framework: Science and Computer Science (Grade 4 and Grade 6 test
     blueprints, published Summer 2023), from Nick's folder: /mnt/project-files/test-site-reference/indiana-ilearn/
   - ILEARN Science Released Items Repository directory, August 2026 (standards and question kinds only), same folder.
   Facts used. Grade 4: 23 items count, where a cluster is one item: Physical Science about 30% (2 clusters, 4 stand-alone
   items; 4-PS3-1 to 4, 4-PS4-1 to 3), Life Science about 26% (2 clusters, 2 stand-alone; 4-LS1-1 and 2), Earth and Space
   Science about 28% (2 clusters, 3 stand-alone; 4-ESS1-1, 4-ESS2-1 and 2, 4-ESS3-1 and 2), Computer Science about 16% (8
   stand-alone items on the grade 3 to 5 computer science standards). Essential expectations (4-PS3-1, 4-PS3-4, 4-LS1-1,
   4-ESS2-1, 4-ESS3-1, 4-ESS3-2) get 1 or 2 items (4-LS1-1: 2 or 3) and every student gets at least one; the others get 0 or 1
   (4-LS1-2: 1 or 2). Computer-adaptive. No performance task. A four-function calculator is on every item.
   Grade 6 (22 items): Physical Science about 26% (2 clusters, 2 stand-alone; MS-PS4-1 to 3, 4-2 essential), Life Science
   about 31% (2 clusters, 4 stand-alone; MS-LS1-6 and MS-LS2-4 essential, MS-LS2-1, 2-2, 2-3, 2-5), Earth and Space Science
   about 26% (2 clusters, 2 stand-alone; MS-ESS1-1 essential, 1-2, 1-3), Computer Science about 17% (8 stand-alone on
   6-8.DI.3, DI.4, CD.3, CD.4, PA.4, NI.1, IC.2, IC.4; DI.4, CD.3 and NI.1 essential).
   Ours, grade 6: the questions come from items/s6-in.js (window.OWL_IN_SCI[6]), because the general grade 6 bank follows
   another course sequence. 6 sets of 5 questions, 8 stand-alone science questions, 8 computer science questions (one on
   each standard): 46 questions, 22 items. Only two physical science sets and two Earth sets exist, so they are on every test.
   Ours, grade 4: 6 sets of 5 questions (the set's written question is left out), 9 stand-alone science questions, then 8
   computer science questions from items/s4-in.js (window.OWL_IN_SCI[4]): one on each of the five essential computer science
   standards and three on three different standard-level ones. 47 questions. If that file is missing, the test falls back
   to the 39-question science part and says so. */
const IN4PE = { '4-PS3-1': 6, '4-PS3-2': 1, '4-PS3-3': 1, '4-PS3-4': 6, '4-PS4-1': 1, '4-PS4-2': 1, '4-PS4-3': 1, '4-LS1-1': 7, '4-LS1-2': 6, '4-ESS1-1': 1, '4-ESS2-1': 6, '4-ESS2-2': 1, '4-ESS3-1': 6, '4-ESS3-2': 6 };
const inOne = pe => it => !it.psg && gaCode(it) === pe, inSolo = c => it => !it.psg && !it.cs && sci3Cat(it) === c;
const inX = g => (window.OWL_IN_SCI || {})[g] || [];
const IN4CSE = ['3-5.DI.1', '3-5.DI.5', '3-5.CD.2', '3-5.PA.2', '3-5.IC.1'], IN4CSS = ['3-5.DI.2', '3-5.DI.3', '3-5.DI.4', '3-5.CD.3', '3-5.CD.4', '3-5.PA.3'];
const inCsStd = it => !!it.cs && IN4CSS.includes(gaCode(it));
// The computer science part comes after the science part: three standard-level questions, then the five essential ones.
const IN4CS = {
  len: 47, mix: { ps: 14, ls: 12, es: 13, cs: 8 },
  cap: [{ n: 3, test: inCsStd }, ...IN4CSE.concat(IN4CSS).map(c => ({ n: 1, test: it => gaCode(it) === c }))],
  quota: [coF(3, 39, inCsStd), ...IN4CSE.map((c, i) => coF(1, 42 + i, inOne(c)))],
  about(g){ return `Built like Indiana's Grade ${g} ILEARN Science test: 6 clusters, 9 stand-alone science questions and 8 computer science questions. Physical science, life science, and Earth and space science each have 2 clusters, all on the Grade ${g} science standards, and every expectation Indiana marks as essential has at least one question. The computer science questions cover breaking a problem into parts, using data, fixing simple computer problems, programs with loops and conditions, and how technology affects people. Each cluster here is a short account of an investigation or a real-world event with data and 5 questions; on the real test a cluster counts as one item. The real test is taken on a computer, mixes the subjects together and picks each next question from how the student is doing; this practice test does not adapt and puts the computer science questions last.`; },
  lenNote: 'The real test has 23 items that count: 6 clusters, 9 stand-alone science questions and 8 computer science questions. This practice test has the same parts: 6 sets of 5 questions, 9 stand-alone science questions and 8 computer science questions, 47 in all.'
};
const sciIN = {
  short: 'ILEARN Science', test: 'ILEARN Science practice', minutes: 0, timeNote: 'no timer', slack: 0, nonMC: .35, sciCalc: true,
  grades: { 4: { len: 39, mix: { ps: 14, ls: 12, es: 13 } } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science', cs: 'Computer Science' },
  cat: it => it.cs ? 'cs' : sci3Cat(it), onTest: it => !!it.cs || (!!IN4PE[gaCode(it)] && (arSolo(it) || (!!it.psg && !!it.md && !it.ma && it.type !== 'write'))),
  cap: [{ n: 4, test: inSolo('ps') }, { n: 2, test: inSolo('ls') }, { n: 3, test: inSolo('es') }, ...['ps', 'ls', 'es'].map(c => ({ n: 10, test: arSet(c) })),
    ...Object.entries(IN4PE).flatMap(([pe, n]) => [{ n, test: it => gaCode(it) === pe }, { n: pe === '4-LS1-1' ? 2 : 1, test: inOne(pe) }])],
  // Stand-alone questions on the essential expectations are placed first; each science has two sets.
  quota: [coF(1, 0, inOne('4-PS3-1')), coF(1, 1, inOne('4-PS3-4')), coF(5, 2, arSet('ps')), coF(5, 8, arSet('ls')), coF(1, 13, inOne('4-ESS2-1')), coF(1, 14, inOne('4-ESS3-1')),
    coF(5, 15, arSet('es')), coF(10, 21, arSet('ps')), coF(10, 27, arSet('ls')), coF(1, 32, inOne('4-ESS3-2')), coF(10, 34, arSet('es'))],
  about(g){ return `Built like the science part of Indiana's Grade ${g} ILEARN Science test: 6 clusters and 9 stand-alone questions, with 2 clusters each for physical science, life science, and Earth and space science, all on the Grade ${g} science standards. Every expectation Indiana marks as essential has at least one question. Each cluster here is a short account of an investigation or a real-world event with data and 5 questions; on the real test a cluster counts as one item. The real test also has 8 computer science questions, which this practice test does not have yet. The real test is taken on a computer and picks each next question from how the student is doing; this practice test does not adapt.`; },
  lenNote: 'The real test has 23 items that count: 6 clusters, 9 stand-alone science questions and 8 computer science questions. This practice test has the science part: 6 sets of 5 questions and 9 stand-alone questions, 39 in all. Computer science questions are not included yet.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Roll a ball down ramps of different heights or pluck a rubber band stretched tight and loose. Ask "What changed, and where did the energy go?"',
    ls: 'Pick one plant or animal and ask "Which parts help it grow, stay safe and find what it needs? What do its senses tell it?"',
    es: 'Look at a road cut, a creek bank or a map of mountains and earthquakes. Ask "What pattern do you see, and what could have caused it?"',
    cs: 'Write the steps for an everyday job, such as making a sandwich, as if a robot had to follow them. Ask "Which steps repeat? What should the robot do if something goes wrong?"' },
  note: 'Practice scores show strengths and next steps. They are not official ILEARN scores and do not predict a proficiency level. Owlmark is not affiliated with the Indiana Department of Education.'
};
// ----- Grade 6 -----
// A set counts in the expectation of its first question, whatever the codes of its other questions.
const IN6SET = { g8fork: 'MS-PS4-1', g7acorn: 'MS-LS2-1', g8rope: 'MS-PS4-1', g8tank: 'MS-PS4-1', in6film: 'MS-PS4-2', g7elodea: 'MS-LS1-6', g7deer: 'MS-LS2-1', g7compost: 'MS-LS2-3', g7lake: 'MS-LS2-4', g8lamp: 'MS-ESS1-1', g8planets: 'MS-ESS1-3', g8season: 'MS-ESS1-1', g8pane: 'MS-PS4-2',
  g8rise: 'MS-ESS1-1', g8tilt: 'MS-ESS1-1', g8field: 'MS-ESS1-3', g8four: 'MS-ESS1-3', g8quiet: 'MS-PS4-2', g8signal: 'MS-PS4-3', g7aphid: 'MS-LS2-2', g7turtle: 'MS-LS2-5', g8moons: 'MS-ESS1-2', g8hidden: 'MS-ESS1-2', g8comet: 'MS-ESS1-2' };
const in6Pe = it => it.psg ? IN6SET[psgKey(it)] : gaCode(it);
// Essential expectations may have two items (a set and a stand-alone question); the others one.
const IN6PE = { 'MS-PS4-1': 1, 'MS-PS4-2': 6, 'MS-PS4-3': 1, 'MS-LS1-6': 6, 'MS-LS2-1': 1, 'MS-LS2-2': 1, 'MS-LS2-3': 1, 'MS-LS2-4': 6, 'MS-LS2-5': 1, 'MS-ESS1-1': 6, 'MS-ESS1-2': 1, 'MS-ESS1-3': 1 };
const IN6CS = ['6-8.DI.4', '6-8.DI.3', '6-8.CD.3', '6-8.CD.4', '6-8.NI.1', '6-8.PA.4', '6-8.IC.2', '6-8.IC.4'];
const in6Ls = it => !it.psg && /^MS-LS2-[1235]$/.test(gaCode(it) || '');
const IN6 = {
  len: 46, mix: { ps: 12, ls: 14, es: 12, cs: 8 },
  onTest: it => !!it.in6 && (!!it.cs || !!IN6PE[in6Pe(it)]),
  cap: [{ n: 2, test: inSolo('ps') }, { n: 4, test: inSolo('ls') }, { n: 2, test: inSolo('es') }, ...['ps', 'ls', 'es'].map(c => ({ n: 10, test: arSet(c) })),
    ...Object.entries(IN6PE).flatMap(([pe, n]) => [{ n, test: it => in6Pe(it) === pe }, { n: 1, test: inOne(pe) }]), ...IN6CS.map(c => ({ n: 1, test: it => gaCode(it) === c }))],
  quota: [coF(1, 0, inOne('MS-PS4-2')), coF(5, 1, arSet('ps')), coF(1, 6, inOne('MS-LS1-6')), coF(1, 7, in6Ls), coF(5, 8, arSet('ls')), coF(1, 13, inOne('MS-ESS1-1')), coF(5, 14, arSet('es')),
    coF(1, 19, inOne('MS-PS4-3')), coF(10, 20, arSet('ps')), coF(1, 25, inOne('MS-LS2-4')), coF(2, 26, in6Ls), coF(10, 27, arSet('ls')), coF(1, 32, inOne('MS-ESS1-2')), coF(10, 33, arSet('es')),
    ...IN6CS.map((c, i) => coF(1, 38 + i, inOne(c)))],
  about(g){ return `Built like Indiana's Grade ${g} ILEARN Science test: 6 clusters, 8 stand-alone science questions and 8 computer science questions, all on Indiana's Grade ${g} standards. The science is waves, light and signals (physical science), photosynthesis and ecosystems (life science), and the Earth, Sun and Moon system and gravity in space (Earth and space science), with 2 clusters each. Every expectation Indiana marks as essential has at least one question. The computer science questions cover how computers store data, flowcharts and pseudocode, improving the design of devices, people and machines, documenting programs, security, bias and accessibility, and private information. Each cluster here is a short account of an investigation with data and 5 questions; on the real test a cluster counts as one item. The real test is taken on a computer, mixes the subjects together and picks each next question from how the student is doing; this practice test does not adapt and puts the computer science questions last.`; },
  lenNote: 'The real test has 22 items that count: 6 clusters, 8 stand-alone science questions and 8 computer science questions. This practice test has the same parts: 6 sets of 5 questions, 8 stand-alone science questions and 8 computer science questions, 46 in all.',
  tips: {
    ps: 'Shake a rope slowly and then fast, and shine a flashlight at glass, paper and foil. Ask "What changed about the wave? Where did the light go?"',
    ls: 'Pick a nearby park, pond or yard. Ask "What does each living thing need here, and what would happen if one of those things ran short?"',
    es: 'Watch the Moon for two weeks and draw its shape each night. Ask "Where must the Sun be to light the Moon this way?"',
    cs: 'Ask your child to draw the steps of a daily task as a flowchart with one yes-or-no question in it. Talk about which information is safe to share online and which is not.' }
};
if (ST) { const baseN = ST.profile; ST.profile = (state, subject, grade) => {
    if (!(subject === 'sci' && state === 'IN' && window.OWL_BANK && window.OWL_BANK['S' + grade])) return baseN(state, subject, grade);
    const x = inX(+grade), head = { key: 'IN', name: 'Indiana', grade, ...sciIN, grades: undefined };
    if (+grade === 4) return x.length ? { ...head, ...IN4CS, cap: sciIN.cap.concat(IN4CS.cap), quota: sciIN.quota.concat(IN4CS.quota), extra: x } : { ...head, ...sciIN.grades[4], extra: [] };
    if (+grade === 6 && x.length) return { ...head, ...IN6, extra: x };
    return baseN(state, subject, grade); }; }
/* ---------- Iowa: Iowa LEAD Science, grades 5 and 8 (2026-12-24) ----------
   Sources, from the folder Nick downloaded from Iowa's test site (/mnt/project-files/test-site-reference/iowa-lead/):
   Iowa LEAD Science Blueprints (2027), the 2026-27 Test Administrator Manual (Table 4 and the directions for science),
   the Iowa LEAD Calculator Policy (2026-11-09). The Iowa Department of Education's science assessment page was read too.
   Facts: science is tested in grades 5, 8 and 11. Grade 5: 10 passages (sets of science materials), 44 items, about 75
   minutes recommended. Grade 8: 12 passages, 48 items, about 70 minutes. Every question belongs to a set. Life science,
   physical science, and Earth and space sciences are each 25% to 45% of the test. Some questions are written answers.
   Two stages; a student must answer each question to go on and cannot go back to the first stage. A calculator is on
   every question (four-function in grade 5, scientific in grade 8). Not in the documents: how many written answers
   there are, and whether a grade's test draws on that grade's standards only.
   Ours: grade 5 = 10 sets of 4 questions, and 4 of the sets add their written answer (44). Grade 8 = 12 sets of 4
   items; in 4 of the sets the fourth item is the written answer (48). The practice tests Iowa publishes have about
   one written answer in every 11 or 12 questions, which is where "4" comes from (our reading, not a published rule).
   Written answers are not in the score (parent checklist). The two stages are not locked. */
const IA_W = ['mdsugar', 'mdmarble', 'mdbox', 'mdradish', 'mdbeak', 'mdwater', 'mdshadow', 'mdcliff', 'mdnight', 'mdcup', 'mdowl', 'mdmount',
  'mdnoon', 'mdlake', 'mdcreek', 'mdtoss', 'mdcurds', 'mdhummer', 'mddung', 'mdsalmon', 'mdmussel', 'mdplaster', 'mdsmell', 'mdsun', 'mdcups',
  'g8ramp', 'g7models', 'g8carts', 'g8snails', 'g7elodea', 'g7deer', 'g8petal', 'g8cliff', 'g6towns', 'g7ridge', 'g8tusk', 'g8whale', 'g8sands', 'g8rust', 'g8carbon', 'g8wagon', 'g8quiet', 'g8comet'];
const iaW = it => IA_W.includes(psgKey(it));
// The questions of a set that stay: the four Delaware keeps, and in a grade 8 set with a written answer the first three of those.
const IAKEEP = window.OWL_MEMO();
const iaKeep = (it, bank, n) => { const k = bank + ' ' + psgKey(it); if (!IAKEEP[k]) IAKEEP[k] = noPool(((window.OWL_BANK[bank] || {}).items || [])).filter(x => x.psg && psgKey(x) === psgKey(it) && x.type !== 'write' && !deOut(x, bank)).map(x => x.id);
  return IAKEEP[k].indexOf(it.id) > -1 && IAKEEP[k].indexOf(it.id) < n; };
const ia5On = it => dc5On(it) && (it.type === 'write' ? iaW(it) : iaKeep(it, 'S5', 4));
const ia8On = it => dc8On(it) && (it.type === 'write' ? iaW(it) : iaKeep(it, 'S8', iaW(it) ? 3 : 4));
const iaSetW = c => it => !!it.psg && it.cat === c && iaW(it), iaSetN = c => it => !!it.psg && it.cat === c && !iaW(it);
const iaPlan = plan => { const seen = {}, quota = [], total = {}; let at = 0;
  for (const [c, w, n] of plan){ const k = c + (w ? 'W' : 'N'); seen[k] = (seen[k] || 0) + n; quota.push(coF(seen[k], at, (w ? iaSetW : iaSetN)(c))); at += n; }
  for (const [c, w, n] of plan){ const k = c + (w ? 'W' : 'N'); total[k] = (total[k] || 0) + n; }
  return { quota, cap: Object.entries(total).map(([k, n]) => ({ n, test: (k.endsWith('W') ? iaSetW : iaSetN)(k.slice(0, 2)) })) }; };
// [science, has a written answer, items]. The first half is stage 1 and the second half stage 2.
const IA5 = iaPlan([['ps', 0, 4], ['ls', 1, 5], ['es', 0, 4], ['ls', 0, 4], ['es', 1, 5], ['ps', 1, 5], ['ls', 0, 4], ['es', 1, 5], ['ps', 0, 4], ['ls', 0, 4]]);
const IA8 = iaPlan([['ps', 0, 4], ['ls', 1, 4], ['es', 0, 4], ['ps', 0, 4], ['ls', 0, 4], ['es', 1, 4], ['ps', 1, 4], ['ls', 0, 4], ['es', 0, 4], ['ps', 0, 4], ['ls', 1, 4], ['es', 0, 4]]);
const sciIA = {
  short: 'Iowa LEAD Science', test: 'Iowa LEAD Science practice', minutes: 0, slack: 0, writeN: 4, sciCalc: true,
  grades: { 5: { len: 44, mix: { ps: 13, ls: 17, es: 14 }, cat: ct5Cat, onTest: ia5On, cap: IA5.cap, quota: IA5.quota, timeNote: 'no timer: Iowa schools plan about 75 minutes for the real test' },
    8: { len: 48, mix: { ps: 16, ls: 16, es: 16 }, cat: ct8Cat, onTest: ia8On, cap: IA8.cap, quota: IA8.quota, sciCalc: 'sci', timeNote: 'no timer: Iowa schools plan about 70 minutes for the real test' } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Sciences' },
  about(g){ return `Built like the Grade ${g} Iowa LEAD Science test: ${+g === 8 ? '12 sets of science materials and 48 questions' : '10 sets of science materials and 44 questions'}, the same numbers as test day. Like the real test, every question belongs to a set, a calculator is on every question, and physical science, life science, and Earth and space sciences each make up between a quarter and just under half of the test. Each set is a short account of an investigation or a real-world event with data. Four of the sets end with a written answer; Iowa does not publish how many written answers the real test has. The real test has two stages, and students cannot go back to the first stage after they leave it; here you can go back to any question.`; },
  lenNote: 'The real test has two stages. To practice the same way, finish the first half of the sets, check those answers, and do not go back to them after you start the second half.',
  scoreNote: 'Every question answered on screen is worth 1 point.',
  writeNote: 'On the real test, written answers are scored by trained readers. Read the answer together and check it against the points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official Iowa LEAD scores and do not predict an achievement level. Owlmark is not affiliated with the Iowa Department of Education.'
};
if (ST) { const baseA = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'IA' && sciIA.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'IA', name: 'Iowa', grade, ...sciIA, ...sciIA.grades[grade], extra: [], grades: undefined } : baseA(state, subject, grade); }
/* KANSAS: KAP (Kansas Assessment Program) Science, grades 5 and 8.
   Sources read 2026-12-24 (ksassessments.org, public):
   - KAP Summative Blueprint, Science (updated 12/1/2025; in force from spring 2025): share of the test by science.
     Grade 5: Physical 35 to 50%, Life 20 to 35%, Earth and Space 25 to 40%. Grade 8: Physical 35 to 50%, Life 30 to 45%,
     Earth and Space 20 to 30%.
   - KAP Technical Manual 2025, Table 2-2 and chapter 2: one fixed form, two sessions of 20 items (40 items); 47 points in
     grade 5 and 42 in grade 8 on the 2025 form; every item is worth 1 or 2 points; "block-based and standalone items";
     every item starts from a real-world phenomenon; each session is planned for one class period (45 to 60 minutes); untimed.
   - Science Grade 5 and Grade 8 Assessment Development Guides (9/23/2022) and the KAP Interim Blueprint, Science (3/27/24):
     the grade 5 test lists grade 5 performance expectations only (plus engineering design); 5-PS3-1 sits under Life
     Science and 5-PS2-1 under Earth and Space Science; grade 8 lists the middle school expectations.
   - 2023-2024 Kansas Assessment Program Overview: a calculator for science is in the test's toolbox; tests have
     multiple-choice and technology-enhanced items (no written answers named); scratch paper allowed.
   NOT published in what could be read: how many blocks a session has, how many questions a block has, the kind of calculator.
   Ours: existing banks only. Each session = 6 stand-alone questions, a block, 6 stand-alone questions, a block; a block is an
   Owlmark investigation set with four of its questions and no written answer (our choice). */
const KS5N = [16, 11, 13], KS8N = [15, 15, 10];
const ks5Cat = it => it.psg ? setCat(it) : gaCode(it) === '5-PS3-1' ? 'ls' : gaCode(it) === '5-PS2-1' ? 'es' : ar5Cat(it);
const ks5On = it => it.psg ? AR5SETS.has(psgKey(it)) && it.type !== 'write' && iaKeep(it, 'S5', 4) : deSolo(it) && !it.rev && !it.ga && !it.fl && AR5.test(gaCode(it) || '') && !coDens(it);
const ks8On = it => it.psg ? !!ct8SetDci(it) && it.type !== 'write' && iaKeep(it, 'S8', 4) : deSolo(it) && !it.fl && !!ct8Dci(it);
const ksTwo = n => ({ n, test: it => !it.psg && (it.points || 1) > 1 });
// order = the science of the four blocks; solo = stand-alone questions per science [ps, ls, es]
const ksPlan = (order, solo) => { const got = {}, quota = order.map((c, i) => { got[c] = (got[c] || 0) + 4; return coF(got[c], 6 + 10 * i, ctSet(c)); });
  return { quota, cap: ['ps', 'ls', 'es'].flatMap((c, i) => [{ n: got[c] || 0, test: ctSet(c) }, { n: solo[i], test: ctOne(c) }]) }; };
const KS5 = ksPlan(['ps', 'ls', 'es', 'ls'], [12, 3, 9]), KS8 = ksPlan(['ps', 'ls', 'es', 'ps'], [7, 11, 6]);
const KS5CODES = ['5-PS1-1', '5-PS1-2', '5-PS1-3', '5-PS1-4', '5-PS2-1', '5-PS3-1', '5-LS1-1', '5-LS2-1', '5-ESS1-1', '5-ESS1-2', '5-ESS2-1', '5-ESS2-2', '5-ESS3-1',
  '5.6A', '5.6B', '5.6C', '5.9A', '5.10A', '5.12A', 'SC.5.P.8.1', 'SC.5.P.9.1'];
const sciKS = {
  short: 'KAP Science', test: 'KAP Science practice', minutes: 0, slack: 0, nonMC: .3, sciCalc: true,
  timeNote: 'no time limit, like the real test (Kansas plans about one class period for each of the two sessions)',
  grades: {
    5: { len: 40, mix: { ps: KS5N[0], ls: KS5N[1], es: KS5N[2] }, cat: ks5Cat, onTest: ks5On, quota: KS5.quota,
      cap: KS5.cap.concat([ksTwo(4)], KS5CODES.map(c => ({ n: 3, test: it => !it.psg && gaCode(it) === c }))) },
    8: { len: 40, mix: { ps: KS8N[0], ls: KS8N[1], es: KS8N[2] }, cat: ct8Cat, onTest: ks8On, quota: KS8.quota,
      cap: KS8.cap.concat([ksTwo(2)], ['PS1', 'PS2', 'PS3', 'PS4'].map(d => ({ n: 4, test: it => !!it.psg && ct8SetDci(it) === d })),
        Object.entries(CT8PE).flatMap(([d, n]) => Array.from({ length: n }, (_, k) => `MS-${d}-${k + 1}`)).map(pe => ({ n: 2, test: it => !it.psg && gaCode(it) === pe }))) } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ return +g === 8
    ? 'Built like the Grade 8 Kansas Assessment Program (KAP) science test: 40 questions in two sessions of 20, the same numbers as test day. Like the real test, some questions come in blocks that share one investigation and the rest stand alone, a few questions can be worth 2 points, and there are no written answers. It draws on the science of grades 6, 7 and 8. Physical science and life science each make up a little over a third of the test and Earth and space science a quarter, inside the ranges Kansas publishes. Kansas does not publish how many blocks the test has; here each session has two blocks of 4 questions and 12 stand-alone questions.'
    : 'Built like the Grade 5 Kansas Assessment Program (KAP) science test: 40 questions in two sessions of 20, the same numbers as test day. Like the real test, some questions come in blocks that share one investigation and the rest stand alone, a few questions can be worth 2 points, and there are no written answers. Kansas\'s test guides list grade 5 science only, so this test covers grade 5 science only: matter and its changes; how plants and animals get matter and energy; and Earth\'s systems, the Sun, shadows and the night sky. Physical science has the most weight, then Earth and space science, then life science, inside the ranges Kansas publishes. Kansas does not publish how many blocks the test has; here each session has two blocks of 4 questions and 12 stand-alone questions.'; },
  lenNote: 'The real test is given in two sessions of 20 questions. To practice the same way, stop after question 20 and finish the second half at another time.',
  scoreNote: 'Most questions are worth 1 point and a few can be worth 2, as on the real test.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the amount of sugar stirred into water or the height of a ramp. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "Where does it get its matter and its energy? What would change if one part of this ecosystem were gone?"',
    es: 'Mark the tip of a shadow at three times in one day, or keep a one-week weather log. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official KAP scores and do not predict a performance level. Owlmark is not affiliated with the Kansas State Department of Education.'
};
if (ST) { const baseK = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'KS' && sciKS.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'KS', name: 'Kansas', grade, ...sciKS, ...sciKS.grades[grade], extra: [], grades: undefined } : baseK(state, subject, grade); }
/* KENTUCKY: Kentucky Summative Assessment (KSA) Science, grades 4 and 7.
   Sources read 2026-12-24 (education.ky.gov, public):
   - 2025-2026 Kentucky Summative Assessments Testing Items and Times Chart: grade 4 science = one part, 90 minutes, 31
     questions; its four forms have 12 to 15 passages, 13 to 16 multiple-choice, 8 or 9 multiple-select, 3 to 5
     technology-enhanced, 3 short-answer and 1 extended-response questions. Grade 7 = one part, 90 minutes, 34 or 35
     questions; 15 to 17 passages, 14 to 18 multiple-choice, 6 to 8 multiple-select, 4 to 6 technology-enhanced, 5 or 6
     short-answer and 1 extended-response.
   - Science Assessment Blueprint (KDE:OAA:07/2023): grade 4 Physical 30 to 45%, Life 20 to 35%, Earth and Space 25 to
     40%, Engineering Design 5 to 15%; grade 7 Physical 35 to 50%, Life 15 to 30%, Earth and Space 20 to 30%, Engineering
     Design 5 to 15%; items are "organized around phenomena".
   - KSA technical report, spring 2025: short answers are worth 2 points and extended responses 4.
   - KSA Performance Level Descriptors, Grades 4 and 7 (9/2025): core ideas "for grades K-4" and "for grades 5-7".
   - Kentucky Academic Standards for Science by grade: see the header of items/s-ky.js.
   - The KSA page says the 2026-2027 science test stays the same.
   NOT published in what could be read: how many questions share one passage, the points of the on-screen question
   kinds, a science calculator rule for grades 4 and 7 (the calculator policy names science only for grade 11).
   Ours: sets and questions from our banks (items/s-ky.js adds the other grades of the band). A short-answer cluster is
   an investigation set with three of its questions and its written answer; the extended-response cluster is a whole set
   (five questions and its written answer). Written answers keep Owlmark's three-point parent checklist. No questions
   are written to the engineering design standards alone. */
const kyX = g => (window.OWL_KY_SCI || {})[g] || [];
// set: science + role. E = whole set with the extended response, S = three questions and a short answer, N = three questions.
const KYSET = { g4marble: 'psE', g4tank: 'psE', g3swing: 'psE', g4oven: 'psS', g4box: 'psS', g4circuit: 'psS', g4code: 'psS', g3rope: 'psS', g3clips: 'psS', g3balloon: 'psS', g3latch: 'psS',
  g4celery: 'lsS', g4catch: 'lsS', g4seed: 'lsS', g4turtle: 'lsS', g4pulse: 'lsS', g3monarch: 'lsS', g3wolves: 'lsS', g3pups: 'lsS', g3cliff: 'lsS', g3beetles: 'lsS', g3bean: 'lsS', g3sun: 'lsS', g3pond: 'lsS',
  g3musk: 'lsS', g3shark: 'lsS', g3cross: 'lsS', g3bounce: 'psS', g3cart: 'psS', g3roof: 'esS', g3pals: 'esN', // s3d.js
  g4canyon: 'esS', g4ring: 'esS', g4ice: 'esS', g3town: 'esS', g3field: 'esS', g3bags: 'esS', g4tray: 'esN', g4town: 'esN', g4shake: 'esN', g3places: 'esN',
  g7ice: 'psE', g8ramp: 'psE', g6heat: 'psE', mdsugar: 'psE', g7models: 'psS', g7bags: 'psS', g7burn: 'psS', g8carts: 'psS', g8coil: 'psS', g8rope: 'psS', g6cup: 'psS', mdpowder: 'psS', mdbottle: 'psS', mdspoon: 'psS', mdcup: 'psS',
  g7elodea: 'lsS', g7deer: 'lsS', g7compost: 'lsS', g6race: 'lsS', mdlog: 'lsS', mdradish: 'lsS', mdjar: 'lsS', mdworm: 'lsS', mdowl: 'lsS', mdduck: 'lsS',
  g7quarry: 'esS', g7ridge: 'esS', g8lamp: 'esS', g8planets: 'esS', g8moons: 'esS', g6towns: 'esS', g6pans: 'esS', g6mix: 'psS', g6tube: 'psS', g6touch: 'lsS', g6egg: 'lsS', g6roof: 'esS', g7hand: 'psS', g7balloon: 'psS', g7meal: 'lsS', g7aphid: 'lsS', g7bend: 'esS', g7cabbage: 'psS', g7wax: 'psS', g7yeast: 'lsS', g7crystal: 'esS', mdwater: 'esS', mdshadow: 'esS', mdnight: 'esS', mdmount: 'esS', mdstars: 'esS', mdgarden: 'esS',
  g6oven: 'psS', g6bounce: 'psS', g6scope: 'lsS', g6breeze: 'esS', g8pull: 'psS', g8charge: 'psS', g8pane: 'psS', g8season: 'esS', // this line: s6d.js and s8k.js
  mdlamps: 'esS', mdnoon: 'esS', mdlake: 'esS', mdcreek: 'esS', mdlakes: 'esS', mdsalt: 'esS', mdtoss: 'psS', mdcurds: 'psE', mdsorter: 'psS', mdhummer: 'lsS', mddung: 'lsS', // s5-md5.js
  mdmoss: 'lsS', mdmush: 'lsS', mdsalmon: 'lsS', mdmussel: 'lsS', mdsmell: 'psS', mdsand: 'psS', mdbutter: 'psS', mdplaster: 'psE', mdorange: 'psS', mdsun: 'esS', mdcups: 'esS', // s5-md6.js
  g8carbon: 'psS', g8rust: 'psS', g8isles: 'esS', g8five: 'esS', g8sands: 'esS', // s8l.js
  g8skate: 'psS', g8wagon: 'psS', g8maglev: 'psS', g8quiet: 'psS', g8rise: 'esS', g8tilt: 'esS', g8hidden: 'esS', g8comet: 'esS', g8field: 'esS', g8four: 'esS', // s8m.js
  g8aster: 'psS', g8compass: 'psS', g8tank: 'psS', // s8n.js
  g4coins: 'psE', g4trench: 'esS', g4flood: 'esN', g7acorn: 'lsS', g8hail: 'psS', g8fork: 'psS', g8filter: 'psS', // s-sets9.js
  g4roots: 'lsS', g4feet: 'lsS', g4gizzard: 'lsS', g4bees: 'lsS', g4crank: 'psS', g4rice: 'psS', g4harbor: 'psS', g4light: 'psS', g4shells: 'esS', g4dune: 'esS' }; // s4h.js
const kyRole = it => KYSET[psgKey(it)] || '';
// The three questions a short cluster keeps: its first multiple-choice question, its choose-more-than-one question and its
// drag or drop-down question where the set has them, in the set's own order.
const KYQ = window.OWL_MEMO();
const kyKept = (it, g) => { const k = g + ' ' + psgKey(it); if (!KYQ[k]){ const all = noPool(((window.OWL_BANK['S' + g] || {}).items || [])).concat(kyX(g)).filter(x => x.psg && psgKey(x) === psgKey(it) && x.type !== 'write');
    const pick = [all.find(x => x.type === 'mc'), all.find(x => x.type === 'multi'), all.find(x => ['drop', 'drag', 'ebsr', 'match', 'hot'].includes(x.type))].filter(Boolean);
    for (const x of all) if (pick.length < 3 && !pick.includes(x)) pick.push(x);
    KYQ[k] = new Set(pick.map(x => x.id)); } return KYQ[k].has(it.id); };
const kySet = (it, g) => { const r = kyRole(it); return !!r && (it.type === 'write' ? r[2] !== 'N' : r[2] === 'E' || kyKept(it, g)); };
const kySolo = it => deSolo(it) && (it.points || 1) === 1 && !it.ga && !it.fl;
const KY67 = /^MS-(PS1-[12456]|PS2-[1-5]|PS3-[1-5]|PS4-[123]|LS1-[123678]|LS2-[123]|ESS1-[123]|ESS2-[1-6])$/;
const ky4On = it => it.psg ? /^g[34]/.test(psgKey(it)) && kySet(it, 4) : kySolo(it) && /^[34]-(PS|LS|ESS)\d-\d$/.test(gaCode(it) || '');
const ky7On = it => it.psg ? !/^g[34]/.test(psgKey(it)) && kySet(it, 7) : kySolo(it) && (it.ky5 ? !it.rev : KY67.test(gaCode(it) || ''));
const kyCat = it => { if (it.psg) return kyRole(it).slice(0, 2) || setCat(it); const m = /(?:^|-)(PS|LS|ESS)\d/.exec(gaCode(it) || ''); return m ? { PS: 'ps', LS: 'ls', ESS: 'es' }[m[1]] : ar5Cat(it); };
const kyR = r => it => !!it.psg && kyRole(it) === r;
const sciKY = {
  short: 'KSA Science', test: 'Kentucky Summative Assessment science practice', minutes: 90, timeNote: '90 minutes, like the real test', slack: 0,
  grades: {
    // 2 stand-alone, physical short cluster, 2, life short cluster, 2, Earth cluster without writing, 2, Earth short cluster, 2, physical extended cluster
    4: { len: 31, writeN: 4, mix: { ps: 12, ls: 8, es: 11 }, cat: kyCat, onTest: ky4On,
      quota: [coF(4, 2, kyR('psS')), coF(4, 8, kyR('lsS')), coF(3, 14, kyR('esN')), coF(4, 19, kyR('esS')), coF(6, 25, kyR('psE'))],
      cap: [{ n: 4, test: kyR('psS') }, { n: 4, test: kyR('lsS') }, { n: 3, test: kyR('esN') }, { n: 4, test: kyR('esS') }, { n: 6, test: kyR('psE') },
        { n: 2, test: ctOne('ps') }, { n: 4, test: ctOne('ls') }, { n: 4, test: ctOne('es') },
        { n: 7, test: it => !!it.psg && /^g3/.test(psgKey(it)) }, { n: 5, test: it => !it.psg && /^3-/.test(gaCode(it) || '') }] },
    // 2 stand-alone, physical short cluster, 1, life, 2, Earth, 1, life, 2, Earth, 1, physical extended cluster
    7: { len: 35, writeN: 6, mix: { ps: 15, ls: 10, es: 10 }, cat: kyCat, onTest: ky7On,
      quota: [coF(4, 2, kyR('psS')), coF(4, 7, kyR('lsS')), coF(4, 13, kyR('esS')), coF(8, 18, kyR('lsS')), coF(8, 24, kyR('esS')), coF(6, 29, kyR('psE'))],
      cap: [{ n: 4, test: kyR('psS') }, { n: 8, test: kyR('lsS') }, { n: 8, test: kyR('esS') }, { n: 6, test: kyR('psE') },
        { n: 5, test: ctOne('ps') }, { n: 2, test: ctOne('ls') }, { n: 2, test: ctOne('es') },
        { n: 8, test: it => !!it.psg && /^md/.test(psgKey(it)) }, { n: 3, test: it => !it.psg && !!it.ky5 }] } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ return +g === 7
    ? 'Built like Kentucky\'s Grade 7 science test (Kentucky Summative Assessment): 35 questions in one 90-minute part. Like the real test, it has multiple-choice, choose-more-than-one and on-screen questions, five short written answers and one longer written answer, and most questions come in small groups about one real-world event or investigation. Kentucky\'s grade 7 test reaches back over grades 5, 6 and 7, and so does this one. Physical science is a little over 4 questions in 10, and life science and Earth and space science are a little under 3 in 10 each, inside the ranges Kentucky publishes. On the real test a short answer is worth 2 points and the extended response 4, scored by trained readers; here every written answer has a three-point checklist for a parent and is not in the score.'
    : 'Built like Kentucky\'s Grade 4 science test (Kentucky Summative Assessment): 31 questions in one 90-minute part, the same as test day. Like the real test, it has multiple-choice, choose-more-than-one and on-screen questions, three short written answers and one longer written answer, and most questions come in small groups about one real-world event or investigation. Kentucky\'s grade 4 test reaches back over the earlier grades; this one covers the science of grades 3 and 4. Physical science is about 4 questions in 10, Earth and space science about a third and life science about a quarter, inside the ranges Kentucky publishes. On the real test a short answer is worth 2 points and the extended response 4, scored by trained readers; here every written answer has a three-point checklist for a parent and is not in the score.'; },
  scoreNote: 'Every question answered on screen is worth 1 point.',
  writeNote: 'On the real test, a short answer is worth up to 2 points and the extended response up to 4, scored by trained readers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official Kentucky Summative Assessment scores and do not predict a performance level. Owlmark is not affiliated with the Kentucky Department of Education.'
};
if (ST) { const baseY = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'KY' && sciKY.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade] && kyX(+grade).length
    ? { key: 'KY', name: 'Kentucky', grade, ...sciKY, ...sciKY.grades[grade], extra: kyX(+grade), grades: undefined } : baseY(state, subject, grade); }
/* LOUISIANA: LEAP 2025 Science, grades 3 to 8.
   Sources read 2026-12-24: Louisiana Department of Education, LEAP Assessment Guides for Grade 3, 4, 5, 6, 7 and 8 Science
   (each dated July 2026, for the spring 2027 test window of April 1 to May 12), linked from
   doe.louisiana.gov/school-system-leaders/measuring-results/assessment-guidance.
   Facts used.
   - Grade 3: session 1 = 2 item sets and 5 standalone items, session 2 = 4 item sets and 7 standalone items; 70 minutes
     each (140); 6 item sets (36 points) and 12 standalone items (14 points) = 50 points. No task.
   - Grade 4: session 1 = 3 item sets and 8 standalone items, session 2 = 4 item sets; 80 minutes each (160); 7 item sets
     (42 points) and 8 standalone items (10 points) = 52 points. No task.
   - Grades 5 to 8: session 1 = 3 item sets and 3 standalone items; session 2 = 1 task, 1 item set and 3 standalone items;
     session 3 = 1 item set and 6 standalone items; 65 minutes each (195); 5 item sets (30 points), 1 task (12 points) and
     12 standalone items (16 points) = 58 points.
   - An item set is worth 6 points; the sample item sets have 4 questions, and "some item sets culminate with a short
     constructed-response" (2 points). The task ends with an extended response (6-point rubric); the sample tasks have 5
     questions. Multiple choice and multiple select are worth 1 point; technology-enhanced and two-part questions up to 2.
   - All LEAP tests are timed. Tryout questions (one more set and four standalone items) do not count.
   - Each grade is tested on its own standards (the lists are in the guides' reporting-category tables; see items/s-la.js
     for grades 6 to 8). Louisiana reports three categories of science work (Investigate, Evaluate, Reason Scientifically),
     not physical, life and Earth science, and publishes no shares by science.
   - From 2027-2028, grades 3, 5, 6 and 8 no longer take a LEAP science test; grades 4 and 7 continue.
   NOT published: how many item sets end with a written answer, the order inside a session, a calculator rule.
   Ours: an item set is an Owlmark investigation set with four of its questions, or three and its written answer; the task
   is a set with four questions and its written answer. Three written answers a test (grades 5 to 8: two short and the
   task's long one). Written answers keep Owlmark's three-point parent checklist. Each science's share follows its share
   of the grade's standards. The report groups questions by physical, life and Earth science. */
const laX = g => (window.OWL_LA_SCI || {})[g] || [];
// set: science + role. N = item set of four questions, C = item set of three questions and a written answer, T = the task.
const LASET = {
  3: { g3rope: 'psN', g3swing: 'psN', g3clips: 'psC', g3monarch: 'lsC', g3pups: 'lsC', g3wolves: 'lsN', g3cliff: 'lsN', g3beetles: 'lsN', g3town: 'esC', g3places: 'esC', g3balloon: 'psN', g3latch: 'psC', g3bean: 'lsC', g3sun: 'lsN', g3pond: 'lsC', g3field: 'esC', g3bags: 'esC',
    g3musk: 'lsN', g3shark: 'lsN', g3cross: 'lsN', g3bounce: 'psC', g3cart: 'psN', g3roof: 'esC', g3pals: 'esC' },
  4: { g4marble: 'psN', g4tank: 'psN', g4oven: 'psC', g4box: 'psC', g4celery: 'lsC', g4catch: 'lsC', g4canyon: 'esC', g4ring: 'esC', g4tray: 'esN', g4town: 'esN',
    g4circuit: 'psN', g4seed: 'lsC', g4turtle: 'lsC', g4pulse: 'lsC', g4ice: 'esN', g4shake: 'esN',
    g4roots: 'lsC', g4feet: 'lsC', g4gizzard: 'lsC', g4bees: 'lsC', g4crank: 'psN', g4rice: 'psN', g4harbor: 'psC', g4shells: 'esC', g4dune: 'esN', g4coins: 'psN', g4trench: 'esC', g4flood: 'esN' }, // g4code and g4light are on 4-PS4-3, which Louisiana does not test
  5: { mdlog: 'lsN', mdradish: 'lsN', mdjar: 'lsC', mdwater: 'esC', mdnight: 'esC', mdshadow: 'esN', mdpowder: 'psN', mdsugar: 'psT',
    mdspoon: 'psN', mdcup: 'psN', mdbottle: 'psT', mdowl: 'lsN', mdworm: 'lsC', mdduck: 'lsC', mdmount: 'esN', mdstars: 'esN', mdgarden: 'esC',
    mdlamps: 'esN', mdnoon: 'esN', mdlake: 'esC', mdcreek: 'esC', mdlakes: 'esN', mdsalt: 'esC', mdtoss: 'psN', mdcurds: 'psT', mdsorter: 'psN', mdhummer: 'lsN', mddung: 'lsC', mdmoss: 'lsC', mdmush: 'lsN', mdsalmon: 'lsC', mdmussel: 'lsN', mdsmell: 'psN', mdsand: 'psN', mdbutter: 'psN', mdplaster: 'psT', mdorange: 'psN', mdsun: 'esN', mdcups: 'esC' },
  6: { g8hail: 'psC', g8fork: 'psC', g8filter: 'psN', g7acorn: 'lsN', g8aster: 'psN', g8compass: 'psC', g8tank: 'psC', g8carts: 'psN', g8skate: 'psC', g8wagon: 'psN', g8maglev: 'psN', g8quiet: 'psC', g8rise: 'esN', g8tilt: 'esC', g8hidden: 'esN', g8comet: 'esC', g8field: 'esN', g8four: 'esN', g8coil: 'psC', g8ramp: 'psT', g7models: 'psT', g8rope: 'psC', g7deer: 'lsN', g7compost: 'lsN', g6egg: 'lsN', g7aphid: 'lsN', g8lamp: 'esC', g8planets: 'esN', g8moons: 'esN', g8water: 'esC', g6scope: 'lsN', g8pull: 'psT', g8charge: 'psN', g8pane: 'psN', g8season: 'esN' },
  7: { g6race: 'lsN', g8snails: 'lsN', g8resist: 'lsN', g7lake: 'lsT', g7elodea: 'lsC', g7bags: 'psC', g7burn: 'psC', g7ice: 'psN', g6heat: 'psN', g6towns: 'esN', g6pans: 'esN', g6mix: 'psN', g6roof: 'esN', g7balloon: 'psN', g7meal: 'lsC', g6runner: 'lsC', g6breeze: 'esN', g6co2: 'esN', g7cabbage: 'psC', g7wax: 'psN', g7yeast: 'lsT', g7turtle: 'lsT', g8tusk: 'lsN', g8rust: 'psC', g8banana: 'lsC', g8berry: 'lsC' },
  8: { g7quarry: 'esN', g7mines: 'esN', g8cliff: 'esT', g8canyon: 'esT', g7ridge: 'esT', g8petal: 'lsC', g6squash: 'lsN', g8limbs: 'lsC', g7models: 'psN', g6cup: 'psC', g6tube: 'psN', g6idle: 'esN', g7hand: 'psN', g7bend: 'esN', g7gauge: 'esN', g6oven: 'psN', g6bounce: 'psC', g7crystal: 'esN', g7volcano: 'esN',
    g8embryo: 'lsN', g8siam: 'lsC', g8whale: 'lsN', g8isles: 'esN', g8five: 'esN', g8sands: 'esN', g8tsun: 'esN', g8fleece: 'psC', g8carbon: 'psN', g8huddle: 'lsN', g8twig: 'lsC', g8trilo: 'lsN', g8mammal: 'lsN' } };
const LACODE = {
  3: /^3-(PS2-[1-4]|LS1-1|LS2-1|LS3-[12]|LS4-[1-4]|ESS2-[12]|ESS3-1)$/, 4: /^4-(PS3-[1-4]|PS4-[12]|LS1-[12]|ESS1-1|ESS2-[12]|ESS3-[12])$/, 5: AR5,
  6: /^MS-(PS1-1|PS2-[1-5]|PS3-[12]|PS4-[12]|ESS1-[123]|ESS3-4|LS1-[12]|LS2-[123])$/,
  7: /^MS-(PS1-[245]|PS3-4|ESS2-[456]|ESS3-5|LS1-[367]|LS2-[45]|LS3-2|LS4-[45])$/,
  8: /^MS-(PS1-[136]|PS3-[35]|ESS1-4|ESS2-[123]|ESS3-[123]|LS1-[45]|LS3-1|LS4-[1236])$/ };
const LASZ = { N: 4, C: 4, T: 5 }, LAQ = window.OWL_MEMO();
// The questions a set keeps: its first multiple-choice question, its choose-more-than-one question and its drag or
// drop-down question where the set has them, then the next ones in the set's own order.
const laKept = (it, g, n) => { const k = g + ' ' + n + ' ' + psgKey(it); if (!LAQ[k]){ const all = noPool(((window.OWL_BANK['S' + g] || {}).items || [])).concat(laX(g)).filter(x => x.psg && psgKey(x) === psgKey(it) && x.type !== 'write');
    const pick = [all.find(x => x.type === 'mc'), all.find(x => x.type === 'multi'), all.find(x => ['drop', 'drag', 'ebsr', 'match', 'hot'].includes(x.type))].filter(Boolean);
    for (const x of all) if (pick.length < n && !pick.includes(x)) pick.push(x);
    LAQ[k] = new Set(pick.slice(0, n).map(x => x.id)); } return LAQ[k].has(it.id); };
const laCodeCat = it => { const m = /(?:^|-)(PS|LS|ESS)\d/.exec(gaCode(it) || ''); return m ? { PS: 'ps', LS: 'ls', ESS: 'es' }[m[1]] : ar5Cat(it); };
// layout = a number (that many stand-alone questions) or a set slot such as 'psN'; solo = stand-alone questions [ps, ls, es]
const laGrade = (g, layout, solo, x, key = g) => { const role = it => LASET[key][psgKey(it)] || '', R = r => it => !!it.psg && role(it) === r, got = {}, quota = []; let at = 0;
  for (const s of layout){ if (typeof s === 'number'){ at += s; continue; } got[s] = (got[s] || 0) + LASZ[s[2]]; quota.push(coF(got[s], at, R(s))); at += LASZ[s[2]]; }
  const sets = Object.entries(got), mix = {}; ['ps', 'ls', 'es'].forEach((c, i) => { mix[c] = solo[i] + sets.filter(([r]) => r.slice(0, 2) === c).reduce((a, [, n]) => a + n, 0); });
  const soloOk = it => deSolo(it) && !it.ga && !it.fl && LACODE[key].test(gaCode(it) || '') && (+g !== 5 || (!it.rev && !coDens(it))) && (+g > 4 || (it.points || 1) === 1);
  return { len: at, mix, quota, writeN: 3,
    cat: it => it.psg ? role(it).slice(0, 2) || setCat(it) : laCodeCat(it),
    onTest: it => { if (!it.psg) return soloOk(it); const r = role(it); return !!r && !!got[r] && (it.type === 'write' ? r[2] !== 'N' : laKept(it, g, r[2] === 'C' ? 3 : 4)); },
    cap: sets.map(([r, n]) => ({ n, test: R(r) })).concat(['ps', 'ls', 'es'].map((c, i) => ({ n: solo[i], test: ctOne(c) })), [{ n: 4, test: it => !it.psg && (it.points || 1) > 1 }]), ...x }; };
const LA58 = { minutes: 195, timeNote: '195 minutes, like the three 65-minute sessions of the real test', scoreNote: 'Most questions are worth 1 point and a few can be worth 2.' };
const sciLA = {
  short: 'LEAP 2025 Science', test: 'LEAP 2025 Science practice', slack: 0,
  grades: {
    3: laGrade(3, [2, 'lsC', 3, 'psN', 2, 'lsN', 2, 'esC', 2, 'psC', 1, 'lsN'], [3, 6, 3], { minutes: 140, timeNote: '140 minutes, like the two 70-minute sessions of the real test' }),
    4: laGrade(4, [3, 'psN', 3, 'esC', 2, 'lsC', 'psC', 'esN', 'psN', 'esN'], [3, 2, 3], { minutes: 160, timeNote: '160 minutes, like the two 80-minute sessions of the real test' }),
    5: laGrade(5, [1, 'lsN', 1, 'esC', 1, 'psN', 1, 'psT', 1, 'esN', 1, 3, 'lsC', 3], [6, 2, 4], LA58),
    6: laGrade(6, [1, 'psN', 1, 'lsN', 1, 'esC', 1, 'psT', 1, 'esN', 1, 3, 'psC', 3], [6, 5, 1], LA58),
    7: laGrade(7, [1, 'lsN', 1, 'psC', 1, 'esN', 1, 'lsT', 1, 'psN', 1, 3, 'lsC', 3], [1, 6, 5], LA58),
    8: laGrade(8, [1, 'esN', 1, 'lsC', 1, 'psN', 1, 'esT', 1, 'lsN', 1, 3, 'psC', 3], [2, 5, 5], LA58) },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ const big = +g > 4, d = +g === 3 ? '6 item sets and 12 stand-alone questions in two sessions' : +g === 4 ? '7 item sets and 8 stand-alone questions in two sessions' : '5 item sets, 1 task and 12 stand-alone questions in three sessions';
    return `Built like the Grade ${g} LEAP 2025 Science test: ${d}, the same parts and the same total time as test day. An item set here is a short account of an investigation or a real-world event with data and 4 questions, as in Louisiana's sample sets${big ? ', and the task is a set that ends with a longer written answer' : ''}. Like the real test, it covers grade ${g} science only, and some item sets end with a short written answer. Louisiana does not publish how many sets end that way; here ${big ? 'two do, and the task adds the long one' : 'three do'}. On the real test a short written answer is worth 2 points${big ? ' and the task\'s extended response 6' : ''}, scored by trained readers; here every written answer has a three-point checklist for a parent and is not in the score. Louisiana reports scores by three kinds of science work (Investigate, Evaluate, Reason Scientifically); this report groups questions by physical, life, and Earth and space science.`; },
  lenNote: 'The real test also has a few tryout questions that do not count. They are left out here.',
  scoreNote: 'Every question answered on screen is worth 1 point.',
  writeNote: 'On the real test, written answers are scored by trained readers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official LEAP 2025 scores and do not predict an achievement level. Owlmark is not affiliated with the Louisiana Department of Education.'
};
if (ST) { const baseL = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'LA' && sciLA.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade] && (!/^[67]$/.test(grade) || laX(+grade).length)
    ? { key: 'LA', name: 'Louisiana', grade, ...sciLA, ...sciLA.grades[grade], extra: laX(+grade), grades: undefined } : baseL(state, subject, grade); }
/* MAINE: Maine Science Assessment, grades 5 and 8.
   Sources read 2026-12-24 (maine.gov/doe, public):
   - Approved Maine Science Assessment Blueprints, Grade 5 and Grade 8. Grade 5: three 60-minute sessions; questions that
     count = 8 clusters of 4 items and 4 standalone items (36 items, 45 points): session 1 = 3 clusters and 3 standalone,
     session 2 = 3 clusters, session 3 = 2 clusters and 1 standalone. Topics: Matter and Energy in Organisms and Ecosystems
     30% (5-PS3-1, 5-LS1-1, 5-LS2-1), Structure and Properties of Matter 30% (5-PS1-1 to 5-PS1-4), Earth's Systems and
     Space Systems 40% (5-PS2-1, 5-ESS1-1, 5-ESS1-2, 5-ESS2-1, 5-ESS2-2, 5-ESS3-1): grade 5 expectations only.
     Grade 8: three 60-minute sessions; 9 clusters of 4 items and 4 standalone items (40 items, 50 points): session 1 = 3
     clusters and 4 standalone, sessions 2 and 3 = 3 clusters each; Physical, Life, and Earth and Space Science 33% each;
     the middle school expectations. Tryout questions (2 clusters and 2 standalone items) are in sessions 2 and 3.
   - Maine DOE, "ME Science Assessment Structure & Reports" (11.26.2024): constructed responses are scored 0 to 2 by
     readers; grade 5 had two of them and grade 8 three; other kinds are multiple choice, multiple select, drag-and-drop,
     hot spot and inline choice.
   - Maine Science Assessment page: 2027 window for grades 5 and 8 is May 10 to 19; three 60-minute sessions.
   NOT published in what could be read: a calculator rule; which clusters hold the written answers.
   Ours: a cluster is an Owlmark investigation set with four of its questions, or three and its written answer. Written
   answers keep Owlmark's three-point parent checklist. Tryout questions are left out. */
Object.assign(LASET, {
  ME5: { mdlog: 'lsN', mdradish: 'lsN', mdjar: 'lsN', mdsugar: 'psC', mdpowder: 'psN', mdwater: 'esC', mdshadow: 'esN', mdnight: 'esN',
    mdworm: 'lsN', mdowl: 'lsN', mdduck: 'lsN', mdbottle: 'psC', mdspoon: 'psN', mdcup: 'psN', mdgarden: 'esC', mdmount: 'esN', mdstars: 'esN',
    mdlamps: 'esN', mdnoon: 'esN', mdlake: 'esC', mdcreek: 'esN', mdlakes: 'esN', mdsalt: 'esC', mdtoss: 'psN', mdcurds: 'psC', mdsorter: 'psN', mdhummer: 'lsN', mddung: 'lsN', mdmoss: 'lsC', mdmush: 'lsN', mdsalmon: 'lsC', mdmussel: 'lsN', mdsmell: 'psN', mdsand: 'psN', mdbutter: 'psN', mdplaster: 'psC', mdorange: 'psN', mdsun: 'esN', mdcups: 'esC' },
  ME8: { g8hail: 'psC', g8fork: 'psC', g8filter: 'psN', g7acorn: 'lsN', g8berry: 'lsC', g8mammal: 'lsN', g8huddle: 'lsN', g8twig: 'lsC', g8banana: 'lsC', g8trilo: 'lsN', g8aster: 'psN', g8compass: 'psC', g8tank: 'psC', g8ramp: 'psC', g7models: 'psC', g8carts: 'psC', g8coil: 'psN', g6cup: 'psN', g6heat: 'psN', g8rope: 'psN', g7bags: 'psN', g7burn: 'psN', g7ice: 'psN',
    g8skate: 'psN', g8wagon: 'psC', g8maglev: 'psN', g8quiet: 'psN', g8rise: 'esN', g8tilt: 'esN', g8hidden: 'esC', g8comet: 'esN', g8field: 'esC', g8four: 'esN',
    g8embryo: 'lsN', g8tusk: 'lsC', g8siam: 'lsN', g8whale: 'lsC', g8isles: 'esC', g8five: 'esC', g8sands: 'esN', g8tsun: 'esC', g8rust: 'psC', g8fleece: 'psN', g8carbon: 'psN',
    g8snails: 'lsC', g7elodea: 'lsC', g7deer: 'lsC', g8petal: 'lsC', g8limbs: 'lsN', g6squash: 'lsN', g6race: 'lsN', g7compost: 'lsN', g7lake: 'lsN',
    g8cliff: 'esC', g6towns: 'esC', g7ridge: 'esC', g8lamp: 'esN', g8planets: 'esN', g8canyon: 'esC', g8moons: 'esN', g8water: 'esC', g6pans: 'esN', g7quarry: 'esN', g7mines: 'esN',
    g6mix: 'psC', g6tube: 'psN', g6touch: 'lsN', g6egg: 'lsC', g6roof: 'esC', g6idle: 'esN',
    g7hand: 'psN', g7balloon: 'psC', g7meal: 'lsN', g7aphid: 'lsC', g7gauge: 'esN', g7bend: 'esC',
    g6oven: 'psN', g6bounce: 'psC', g6scope: 'lsC', g6runner: 'lsN', g6breeze: 'esN', g6co2: 'esC',
    g7cabbage: 'psN', g7wax: 'psC', g7yeast: 'lsN', g7turtle: 'lsN', g7crystal: 'esN', g7volcano: 'esN',
    g8resist: 'lsC', g8pull: 'psN', g8season: 'esC', g8charge: 'psN', g8pane: 'psC' } }); // the last five lines: s6c.js, s7c.js, s6d.js, s7d.js and s8k.js
Object.assign(LACODE, { ME5: AR5, ME8: /^MS-(PS|LS|ESS)\d-\d$/ });
const ME_X = { minutes: 180, timeNote: '180 minutes, like the three 60-minute sessions of the real test', scoreNote: 'Most questions are worth 1 point and a few can be worth 2.' };
const sciME = {
  short: 'Maine Science Assessment', test: 'Maine Science Assessment practice', slack: 0,
  grades: {
    5: laGrade(5, [1, 'lsN', 1, 'psC', 1, 'esN', 'esC', 'lsN', 'psN', 'esN', 1, 'lsN'], [3, 0, 1], { ...ME_X, writeN: 2,
      cat: it => it.psg ? (LASET.ME5[psgKey(it)] || '').slice(0, 2) || setCat(it) : ks5Cat(it),
      cats: { ls: 'Matter and Energy in Organisms and Ecosystems', ps: 'Structure and Properties of Matter', es: 'Earth\'s Systems and Space Systems' } }, 'ME5'),
    8: laGrade(8, [1, 'psN', 1, 'lsC', 1, 'esN', 1, 'lsN', 'esC', 'psN', 'esN', 'psC', 'lsN'], [1, 1, 2], { ...ME_X, writeN: 3 }, 'ME8') },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ return +g === 8
    ? 'Built like Maine\'s Grade 8 science test (Maine Science Assessment): 9 clusters of 4 questions and 4 stand-alone questions, 40 in all, in three 60-minute sessions, the same as the questions that count on test day. A cluster is a short account of an investigation or a real-world event with data. Like the real test, physical science, life science, and Earth and space science each make up a third, it draws on the science of grades 6, 7 and 8, and three questions are written answers. On the real test a written answer is worth up to 2 points, scored by trained readers; here each has a three-point checklist for a parent and is not in the score.'
    : 'Built like Maine\'s Grade 5 science test (Maine Science Assessment): 8 clusters of 4 questions and 4 stand-alone questions, 36 in all, in three 60-minute sessions, the same as the questions that count on test day. A cluster is a short account of an investigation or a real-world event with data. Like the real test, it covers grade 5 science only, in Maine\'s three topics: matter and energy in living things and ecosystems (about 3 questions in 10), the structure and properties of matter (about 3 in 10), and Earth\'s systems and space (about 4 in 10). Two questions are written answers. On the real test a written answer is worth up to 2 points, scored by trained readers; here each has a three-point checklist for a parent and is not in the score.'; },
  lenNote: 'The real test also has tryout questions that do not count. They are left out here.',
  scoreNote: 'Most questions are worth 1 point and a few can be worth 2.',
  writeNote: 'On the real test, a written answer is worth up to 2 points and is scored by trained readers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the amount of sugar stirred into water or the height of a ramp. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "Where does it get its matter and its energy? What would change if one part of this ecosystem were gone?"',
    es: 'Mark the tip of a shadow at three times in one day, or keep a one-week weather log. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official Maine Science Assessment scores and do not predict an achievement level. Owlmark is not affiliated with the Maine Department of Education.'
};
if (ST) { const baseM2 = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'ME' && sciME.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'ME', name: 'Maine', grade, ...sciME, ...sciME.grades[grade], extra: [], grades: undefined } : baseM2(state, subject, grade); }
/* Michigan: M-STEP Science, grades 5 and 8.
   Sources (michigan.gov, read 2026-12-24):
   - "Sample M-STEP Science Blueprint" (April 2025): 7 clusters on a form, 6 that count (2 physical, 2 life, 2 Earth) and
     1 field-test cluster; the blueprint is a matrix sample across the topic bundles of each grade's test.
   - Spring 2023 M-STEP Technical Report, main report: science is a fixed form of item clusters with no stand-alone
     questions and no constructed-response questions; questions that count per form: 34 to 38 in grade 5 and 39 to 40
     in grade 8 (Table 3-6: grade 5 Earth 12-16, life 11-14, physical 9-12; grade 8 Earth 12-14, life 12-14,
     physical 11-15); 5 to 9 field-test questions on top; the grade 5 test covers the standards of grades 3 to 5;
     multiple-choice and technology-enhanced questions.
   - "Guide to State Assessments" 2026-27: one session, planned for 90 minutes, untimed; grade 5 has a four-function
     calculator; grade 8 has a scientific calculator and a periodic table; window April 5 to May 14, 2027.
   NOT published in what was read: how many questions each cluster has. 34 to 40 questions in 6 clusters means 6 or 7
   a cluster. Owlmark's sets have 5 one-point questions, so a practice test uses 7 clusters in grade 5 (35 questions)
   and 8 in grade 8 (40 questions) to reach the number of questions that count. The written answer of each set is left
   out, because Michigan's science test has none. */
const miPlan = order => { const seen = {}; const quota = order.map((c, i) => { seen[c] = (seen[c] || 0) + 5; return coF(seen[c], i * 5, ctSet(c)); });
  return { len: order.length * 5, mix: { ...seen }, quota, cap: Object.entries(seen).map(([c, n]) => ({ n, test: ctSet(c) })) }; };
const sciMI = {
  short: 'M-STEP Science', test: 'M-STEP Science practice', minutes: 0, slack: 0,
  timeNote: 'no timer, like the real test (Michigan schools plan about 90 minutes)',
  grades: {
    5: { ...miPlan(['es', 'ps', 'ls', 'es', 'ps', 'ls', 'es']), cat: ct5Cat, sciCalc: true,
      onTest: it => !!it.psg && !!it.md && !it.ma && !!CT5SET[psgKey(it)] && it.type !== 'write' },
    8: { ...miPlan(['ls', 'es', 'ps', 'ls', 'es', 'ps', 'ls', 'es']), cat: ct8Cat, sciCalc: 'sci',
      sciRef: { formulas: [], note: 'A periodic table like the one students can open on the real Grade 8 test. Practice finding an element and reading its box.' },
      onTest: it => !!it.psg && !!ct8SetDci(it) && it.type !== 'write' } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ return +g === 8
    ? 'Built like Michigan\'s Grade 8 science test (M-STEP): every question belongs to a cluster, and there are no stand-alone questions and no written answers. A cluster is an account of an investigation or a real-world event with data, followed by its questions. Like the real test, it draws on the science of grades 6, 7 and 8 and mixes physical science, life science, and Earth and space science. On the real test, 6 clusters of 6 or 7 questions count, 39 or 40 questions in all. A cluster here has 5 questions, so this practice test has 8 clusters to reach 40 questions.'
    : 'Built like Michigan\'s Grade 5 science test (M-STEP): every question belongs to a cluster, and there are no stand-alone questions and no written answers. A cluster is an account of an investigation or a real-world event with data, followed by its questions. Like the real test, it draws on the science of grades 3, 4 and 5 and mixes physical science, life science, and Earth and space science. On the real test, 6 clusters count, 34 to 38 questions in all, and a seventh cluster is a tryout. A cluster here has 5 questions, so this practice test has 7 clusters, 35 questions.'; },
  lenNote: 'The real test is one session with no time limit. Plan a short stretch break about halfway through.',
  scoreNote: 'Every question is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official M-STEP scores and do not predict a performance level. Owlmark is not affiliated with the Michigan Department of Education.'
};
if (ST) { const baseMI = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'MI' && sciMI.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'MI', name: 'Michigan', grade, ...sciMI, ...sciMI.grades[grade], extra: [], grades: undefined } : baseMI(state, subject, grade); }
/* Minnesota: Science MCA (MCA-IV), grades 5 and 8.
   Sources (read 2026-12-24):
   - "Science MCA-IV 2025 Standard Setting Report" (Pearson for MDE, September 2025, education.mn.gov), Tables 1.2 and
     1.3: fixed form, online; 41 to 43 questions that count, in 12 to 15 phenomena (item sets) of 3 to 7 questions;
     45 points; 39 to 42 one-point multiple-choice or technology-enhanced questions and 1 or 2 three-point
     constructed-response questions; each 2025 form had one written answer and one interactive simulation. Three
     reporting categories (physical, life, Earth), each 13 to 15 questions and 15 points, with at most one three-point
     question. "Grade 5 assesses the grades 3-5 standards, and grade 8 assesses the grades 6-8 standards." Untimed.
   - "2024-25 Technical Manual for Minnesota's Statewide Assessments" (lrl.mn.gov): phenomenon-based fixed form;
     strands "Practices in Physical Science", "Practices in Earth and Space Science", "Practices in Life Science".
   - "Comparison of the Science MCA-III and MCA-IV" (education.mn.gov): two sections; 1 or 2 written answers that count.
   - "Procedures Manual for Minnesota Statewide Assessments 2025-26" (MDE; a district's copy was read): every question
     sits in a phenomenon; an online calculator is available "when it is applicable for an item".
   - MDE 2026-27 Testing Calendar: Science MCA window March 8 to May 14, 2027.
   NOT read: MDE's test specifications document itself, the planned testing time, the kind of calculator.
   Owlmark: 14 phenomena of 3 questions (a set's first multiple-choice question, its choose-two question and its drag
   or drop-down question), and one Earth science set keeps its three-point written answer: 43 questions. Physical and
   life science have 15 questions each; Earth science has 12 and the written answer. No simulation. */
const MN_W = new Set(['mdshadow', 'mdcliff', 'mdgarden', 'g8cliff', 'g7ridge']);
const mnW = it => MN_W.has(psgKey(it));
const mnSlot = s => it => !!it.psg && it.cat === s.slice(0, 2) && mnW(it) === (s.length > 2);
const mnPlan = order => { const seen = {}, mix = {}, quota = []; let at = 0;
  for (const s of order){ const n = s.length > 2 ? 4 : 3, c = s.slice(0, 2); seen[s] = (seen[s] || 0) + n; mix[c] = (mix[c] || 0) + n; quota.push(coF(seen[s], at, mnSlot(s))); at += n; }
  return { len: at, mix, quota, cap: Object.entries(seen).map(([s, n]) => ({ n, test: mnSlot(s) })) }; };
const MN_ORDER = ['ps', 'ls', 'es', 'ps', 'ls', 'es', 'ps', 'ls', 'es', 'ps', 'ls', 'esW', 'ps', 'ls'];
const sciMN = {
  short: 'Science MCA', test: 'Science MCA practice', minutes: 0, slack: 0, writeN: 1, sciCalc: true,
  timeNote: 'no timer, like the real test',
  grades: {
    5: { ...mnPlan(MN_ORDER), cat: ct5Cat, onTest: it => !!it.psg && !!it.md && !it.ma && !!CT5SET[psgKey(it)] && (it.type === 'write' ? mnW(it) : laKept(it, 5, 3)) },
    8: { ...mnPlan(MN_ORDER), cat: ct8Cat, onTest: it => !!it.psg && !!ct8SetDci(it) && (it.type === 'write' ? mnW(it) : laKept(it, 8, 3)) } },
  cats: { ps: 'Practices in Physical Science', ls: 'Practices in Life Science', es: 'Practices in Earth and Space Science' },
  about(g){ return `Built like Minnesota's Grade ${g} science test (Science MCA): 14 phenomena and 43 questions, inside the ranges of test day, which has 12 to 15 phenomena and 41 to 43 questions that count. A phenomenon is something that happens in the real world. Here it is a short account of an investigation or an event with data, followed by 3 questions. Like the real test, every question belongs to a phenomenon, physical science, life science, and Earth and space science are tested about equally, one question is a written answer worth 3 points, and it draws on the science of grades ${+g === 8 ? '6, 7 and 8' : '3, 4 and 5'}. The real test also has one interactive simulation. Every full practice test here has at least one phenomenon with a simulation too: your child chooses the settings, runs each trial and fills in the data table. On the real test a calculator appears on the questions that need one; here it is always there.`; },
  lenNote: 'The real test has two sections and no time limit. Schools that test over two days stop after the first section. To practice the same way, stop after question 21 and finish the rest the next day.',
  scoreNote: 'Every question is worth 1 point.',
  writeNote: 'Minnesota scores its written science answer from 0 to 3 points with trained readers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of salt stirred into water. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official MCA scores and do not predict an achievement level. Owlmark is not affiliated with the Minnesota Department of Education.'
};
if (ST) { const baseMN = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'MN' && sciMN.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'MN', name: 'Minnesota', grade, ...sciMN, ...sciMN.grades[grade], extra: [], grades: undefined } : baseMN(state, subject, grade); }
/* Mississippi: MAAP Science, grades 5 and 8.
   Sources (read 2026-12-24):
   - MDE Office of Student Assessment, "MAAP Science Blueprints" (August 2026; from mdek12.org, in Nick's MS MAAP folder):
     one session of 180 minutes; 40 operational questions and 10 field-test questions; 45 points; multiple choice
     (one answer of four, or multi-select), and technology-enhanced questions scored 0-1 or 0-2; no written answers.
     Share of points, grade 5: Life Science 18-22% (L.5.3A, L.5.3B), Physical Science 42-58% (P.5.5A-C, P.5.6),
     Earth and Space Science 22-31% (E.5.8A, E.5.8B, E.5.10). Grade 8: Life Science 26-44% (L.8.2A-C, L.8.4A-B),
     Physical Science 12-20% (P.8.6, waves), Earth and Space Science 26-50% (E.8.7, E.8.9A-B, E.8.10).
   - The objectives of the Mississippi College- and Career-Readiness Standards for Science, as quoted in the answer
     keys of MDE's MAAP science practice tests (2019-20 to 2022-23, same folder) and listed in two district pacing
     guides. The practice tests were used only for their shape: 25 questions, nearly all stand-alone, one or two
     short scenarios with two questions each, about 4 in 10 questions technology-enhanced, several in two parts.
   NOT read: a calculator rule for the science test (MDE's calculator policy in the folder is about mathematics).
   Owlmark: 40 questions, 45 points: 34 stand-alone questions, five of them worth 2 points, and two investigation
   sets of three questions. Only questions that fit Mississippi's objectives are used. Grade 5 life science:
   photosynthesis, ecosystems, food chains and food webs. Physical science: atoms and states of matter, properties,
   mixtures and solutions, physical and chemical changes, gravity, forces and motion. Earth and space: the solar
   system, the Sun and stars, constellations, day and night, seasons, the Moon, natural resources and preparing for
   natural disasters. Grade 8 life science: reproduction, heredity, mutations, natural selection, common ancestry.
   Physical science: waves, sound and light. Earth and space: Earth's history, plate tectonics, soil and water,
   natural hazards, resources and human impact. */
const MS5 = { ls: /^(5\.12A|4\.12B|3\.12B|5-PS3-1|5-LS1-1|5-LS2-1)$/, ps: /^(5\.6[ABC]|3\.6C|5-PS1-[124]|SC\.5\.P\.[89]\.1|5\.7[AB]|3\.7A|5-PS2-1)$/,
  es: /^(5\.9A|4\.9[AB]|3\.9B|SC\.5\.E\.5\.[13]|5-ESS1-[12]|5-ESS3-1|4\.11A|SC\.4\.E\.6\.3)$/ };
const MS5HAZ = new Set(['s5-0461', 's5-0463', 's5-0622', 's5-0623', 's5-0626']); // preparing for floods, eruptions, earthquakes and tsunamis (E.5.10.2)
const MS8 = { ls: /^(OWLM\.DIVIDE|MS-LS3-[12]|MS-LS1-5|8\.MS-LS3-4\(MA\)|MS-LS4-[23456])$/, ps: /^(MS-PS4-[123]|S8P4\.[egc]|SC\.7\.P\.10\.1)$/,
  es: /^(OWLM\.(SOIL|SHED)|MS-ESS1-4|MS-LS4-1|MS-ESS2-[123]|MS-ESS3-[12345])$/ };
const MSSET = { 5: { mdsugar: 'ps', mdpowder: 'ps', mdbottle: 'ps', mdcup: 'ps', mdspoon: 'ps', mdmagnet: 'ps', mdswing: 'ps', mdmarble: 'ps',
    mdlog: 'ls', mdjar: 'ls', mdworm: 'ls', mdowl: 'ls', mdduck: 'ls', mdradish: 'ls', mdshadow: 'es', mdnight: 'es', mdstars: 'es', mdgarden: 'es',
    mdlamps: 'es', mdnoon: 'es', mdsalt: 'es', mdtoss: 'ps', mdcurds: 'ps', mdsorter: 'ps', mdhummer: 'ls', mddung: 'ls', mdmoss: 'ls', mdmush: 'ls', mdsalmon: 'ls', mdmussel: 'ls', mdsmell: 'ps', mdsand: 'ps', mdbutter: 'ps', mdplaster: 'ps', mdorange: 'ps', mdsun: 'es' },
  8: { g8snails: 'ls', g8resist: 'ls', g8limbs: 'ls', g8petal: 'ls', g8cliff: 'es', g8canyon: 'es', g8water: 'es', g7quarry: 'es', g7ridge: 'es', g7mines: 'es', g7crystal: 'es',
    g8embryo: 'ls', g8tusk: 'ls', g8siam: 'ls', g8whale: 'ls', g8isles: 'es', g8five: 'es', g8sands: 'es', g8tsun: 'es', g8banana: 'ls', g8trilo: 'ls' } };
const msSolo = (it, g) => { const c = gaCode(it) || '', own = /^([LPE])\.[58]\./.exec(c); if (own) return { L: 'ls', P: 'ps', E: 'es' }[own[1]]; // Mississippi's own objective codes (s5-ms.js)
  return (g === 5 ? MS5 : MS8).ls.test(c) ? 'ls' : (g === 5 ? MS5 : MS8).ps.test(c) ? 'ps' : (g === 5 ? MS5 : MS8).es.test(c) || (g === 5 && MS5HAZ.has(it.id)) ? 'es'
  : g === 8 && c === 'MS-ESS2-4' && /groundwater|under the ground|aquifer/i.test(ctText(it)) ? 'es' : ''; }; // E.8.9A.7: surface water and groundwater
const msCat = g => it => it.psg ? MSSET[g][psgKey(it)] || setCat(it) : msSolo(it, g) || sci3Own(it);
const msOn = g => it => it.psg ? !!it.md && !it.ma && !!MSSET[g][psgKey(it)] && it.type !== 'write' && laKept(it, g, 3)
  : deSolo(it) && !!msSolo(it, g) && !/\b(Texas|Florida|Georgia)\b/.test(ctText(it));
const msTwo = it => !it.psg && (it.points || 1) > 1, msCode = re => it => !it.psg && re.test(gaCode(it) || '');
// setA and setB: which sets fill the two set slots. Two-point questions are spread through the test.
const msPlan = (setA, setB) => ({ len: 40,
  quota: [coF(3, 8, setA), coF(3, 24, setB)].concat([2, 13, 19, 29, 35].map((from, j) => ({ n: j + 1, from, force: true, inMix: true, test: msTwo }))),
  cap: [{ n: 3, test: setA }, { n: 3, test: setB }, { n: 5, test: msTwo }] });
const sciMS = {
  short: 'MAAP Science', test: 'MAAP Science practice', minutes: 180, slack: 0,
  timeNote: '180 minutes, like the one 3-hour session of the real test',
  grades: {
    5: (p => ({ ...p, mix: { ls: 8, ps: 20, es: 12 }, nonMC: .3, cat: msCat(5), onTest: msOn(5),
      cap: p.cap.concat([{ n: 8, test: msCode(/^(5\.7[AB]|3\.7A|5-PS2-1)$/) }, { n: 3, test: it => !it.psg && (MS5HAZ.has(it.id) || /^(5-ESS3-1|4\.11A|SC\.4\.E\.6\.3)$/.test(gaCode(it) || '')) }],
        ['5.12A', '4.12B', '5.6A', '5.6C', '5.9A', 'SC.5.P.9.1', '5.7B', 'SC.5.E.5.3'].map(c => ({ n: 4, test: it => !it.psg && gaCode(it) === c }))) }))(
      msPlan(it => !!it.psg && it.cat === 'ps', it => !!it.psg && it.cat !== 'ps')),
    8: (p => ({ ...p, mix: { ls: 15, ps: 7, es: 18 }, nonMC: .35, cat: msCat(8), onTest: msOn(8),
      cap: p.cap.concat([{ n: 3, test: msCode(/^MS-LS1-5$/) }, { n: 5, test: msCode(/^MS-ESS3-[1345]$/) }, { n: 6, test: msCode(/^(MS-ESS1-4|MS-LS4-1|MS-ESS2-1)$/) }, { n: 5, test: msCode(/^MS-ESS2-3$/) }],
        ['MS-PS4-1', 'MS-PS4-2', 'S8P4.e', 'S8P4.g', 'S8P4.c', 'SC.7.P.10.1'].map(c => ({ n: 2, test: it => !it.psg && gaCode(it) === c })),
        ['MS-LS3-2', '8.MS-LS3-4(MA)', 'MS-LS3-1', 'MS-ESS2-2', 'MS-ESS3-3'].map(c => ({ n: 4, test: it => !it.psg && gaCode(it) === c }))) }))(
      msPlan(it => !!it.psg && it.cat === 'ls', it => !!it.psg && it.cat === 'es')) },
  cats: { ls: 'Life Science', ps: 'Physical Science', es: 'Earth and Space Science' },
  about(g){ return +g === 8
    ? 'Built like Mississippi\'s Grade 8 science test (MAAP): 40 questions worth 45 points, the same as the questions that count on test day. Like the real test, it follows Mississippi\'s own Grade 8 science standards: reproduction, heredity and natural selection in life science; waves, sound and light in physical science; and Earth\'s history, plate tectonics, natural hazards and natural resources in Earth and space science. Earth and space science and life science carry most of the points. Most questions stand alone, five are worth 2 points, and two short investigations have three questions each. There are no written answers.'
    : 'Built like Mississippi\'s Grade 5 science test (MAAP): 40 questions worth 45 points, the same as the questions that count on test day. Like the real test, it follows Mississippi\'s own Grade 5 science standards: photosynthesis, ecosystems and food webs in life science; matter, mixtures, changes, forces and motion in physical science; and the solar system, the Sun, Moon and stars, and Earth\'s resources in Earth and space science. Physical science carries about half of the points. Most questions stand alone, five are worth 2 points, and two short investigations have three questions each. There are no written answers.'; },
  lenNote: 'The real test also has 10 tryout questions that do not count, so students see 50 questions in the same 3 hours.',
  scoreNote: 'Most questions are worth 1 point, and five are worth 2 points, so the score is out of 45.',
  tips: {
    ls: 'Draw a food web for a pond, a forest or your yard. Ask "Where does each living thing get its energy? What would happen if one of them were gone?"',
    ps: 'Stir salt or sugar into water, or roll a ball down a ramp. Ask "What changed? What stayed the same? What force made it move or stop?"',
    es: 'Look at the Moon on three nights in one week and sketch its shape. Ask "What pattern do you see, and what causes it?"' },
  note: 'Practice scores show strengths and next steps. They are not official MAAP scores and do not predict a performance level. Owlmark is not affiliated with the Mississippi Department of Education.'
};
if (ST) { const baseMS = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'MS' && sciMS.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'MS', name: 'Mississippi', grade, ...sciMS, ...sciMS.grades[grade], extra: [], grades: undefined } : baseMS(state, subject, grade); }
/* Missouri: MAP Grade-Level Science, grades 5 and 8.
   Sources (read 2026-12-24, from DESE's Grade-Level Assessment page, dese.mo.gov; files downloaded by Nick):
   - "MAP Grade-Level Assessment Blueprints": science is reported as Physical Science, Life Science, and Earth and Space
     Sciences; 60 points. Grade 5: physical 17-26 points (33-40%), life 15-22 (30-33%), Earth and space 15-22 (30-33%).
     Grade 8: 15-23 points (30-35%) each. The blueprint gives points, not a number of questions.
   - "MAP Grade-Level Assessments Examiner's Manual 2025-2026" and the 2026-2027 training slides: two sessions; both hold
     constructed-response, multiple-choice and technology-enhanced questions; timing guidelines (estimates, not limits)
     of 60-80 minutes a session in grade 5 and 55-75 minutes in grade 8; calculators allowed in both sessions
     (four-function in grade 5, scientific in grade 8); an interactive periodic table; "scenario" sets of questions.
   - Parent Guide to Interpreting Results (June 2025): constructed responses are scored by trained readers.
   - DESE Science Practice Forms, grades 5 and 8, with scoring guides (format only): 42 questions, 21 a session; a
     session opens with three stand-alone questions and four stand-alone constructed responses (2 to 4 points each) and
     ends with two scenarios of six to eight questions; about half the questions are multiple choice. The grade 5 form
     is coded to Missouri Learning Standards of grades 3, 4 and 5, the grade 8 form to the grades 6-8 standards.
   - DESE Science Item Specifications, grades 3, 4, 5 and 6-8: the standards. They follow the national framework
     closely. Grades 3-5 add organ systems, simple machines and separating mixtures and have no cells, classification,
     microbes, planets or Moon phases. Grades 6-8 have no separate heredity standards (mutations, Punnett squares), no
     digital signals, no sense receptors and no comparative anatomy.
   NOT published: the number of questions on the real test.
   Owlmark: 42 questions in two halves of 21, like the practice form: nine stand-alone questions and then two whole
   investigations of six questions (five questions and a written answer). Sets run physical, life | Earth, physical.
   In each half two of the stand-alone questions are written answers (items/s5-mo.js and s8-mo.js, written for
   Missouri) and two are worth 2 points. That gives 8 written answers; the state form has about 11. */
const moAny = it => !it.ms && ct1(Object.assign({}, it, { points: 1 })); // a stand-alone question worth 1 or 2 points
const MO8OUT = /^MS-(PS4-3|LS1-8|LS3-[12]|LS4-[23])$/, MO8SETOUT = new Set(['g8banana', 'g8berry', 'g8petal', 'g8limbs', 'g8signal']);
const moOwn = it => { const m = /^(?:[345]|6-8)\.(PS|LS|ESS)(\d)\./.exec(gaCode(it) || ''); return m ? m[1] + m[2] : ''; }; // Missouri's own codes (s5-mo.js, s8-mo.js)
const mo5On = it => it.psg ? !!it.md && !it.ma && !!CT5SET[psgKey(it)] : !!it.mo || (moAny(it) && !!ct5Dci(it) && !ctOut(it));
const mo8Dci = it => it.mo ? moOwn(it) : ct8Dci(it), mo8Cat = it => it.mo ? ctSci(moOwn(it)) : ct8Cat(it);
const mo8On = it => it.psg ? !!ct8SetDci(it) && !MO8SETOUT.has(psgKey(it)) : !!it.mo || (moAny(it) && !!ct8Dci(it) && !MO8OUT.test(gaCode(it) || '') && (ct8Dci(it)[0] !== 'P' || (it.points || 1) > 1));
const moW = it => !it.psg && it.type === 'write', moTwo = it => !it.psg && it.type !== 'write' && (it.points || 1) > 1;
// Where the stand-alone written answers and the two-point questions go. The first three written answers are one from each science, and the fourth is from any, so three tests use twelve different ones.
// Grade 8 has room for only two stand-alone physical science questions: they are that written answer and one two-point question.
// Where the stand-alone written answers and the two-point questions go. Sets: physical and life end the first half, Earth and physical the second.
const MOW = [3, 5, 24, 26], MOTWO = [1, 7, 22, 28];
const moPlan = (mix, dci, setDci) => ({ len: 42, mix, writeN: 8, nonMC: .45,
  quota: [coF(6, 9, ctSet('ps')), coF(6, 15, ctSet('ls')), coF(6, 30, ctSet('es')), coF(12, 36, ctSet('ps'))]
    .concat(MOW.map((from, j) => ({ n: j + 1, from, force: true, inMix: true, test: j < 3 ? (c => it => moW(it) && it.cat === c)(['ps', 'ls', 'es'][j]) : moW })).map((q, j) => ({ ...q, n: j < 3 ? 1 : 4 })), MOTWO.map((from, j) => ({ n: j + 1, from, force: true, inMix: true, test: moTwo }))),
  cap: [{ n: 12, test: ctSet('ps') }, { n: 6, test: ctSet('ls') }, { n: 6, test: ctSet('es') }, { n: MOW.length, test: moW }, { n: MOTWO.length, test: moTwo }, { n: mix.ps - 12, test: ctOne('ps') }, { n: mix.ls - 6, test: ctOne('ls') }, { n: mix.es - 6, test: ctOne('es') }]
    .concat(CTDCI.flatMap(d => [{ n: 4, test: it => !it.psg && !moW(it) && dci(it) === d }, { n: 6, test: it => !!it.psg && setDci(it) === d }])) });
const sciMO = {
  short: 'MAP Science', test: 'MAP Science practice', minutes: 0, slack: 0,
  grades: {
    5: (p => ({ ...p, cat: ct5Cat, onTest: mo5On, sciCalc: true, // no more than two stand-alone questions on one skill
      cap: p.cap.concat(['5.10C', '5.9A', '5.13A', '5.8B', '5.8C', '5.6A', '5.6C', '5.12A', '5.7B', '4.12B', 'SC.5.E.7.3', 'SC.5.L.14.1', 'SC.3.L.14.1', 'SC.5.P.10.1', 'SC.5.N.1.1'].map(c => ({ n: 2, test: it => !it.psg && gaCode(it) === c }))),
      timeNote: 'no timer, like the real test: Missouri schools plan 60 to 80 minutes for each of the two sessions' }))(
      moPlan({ ps: 16, ls: 13, es: 13 }, ct5Dci, it => CT5SET[psgKey(it)])),
    8: (p => ({ ...p, cat: mo8Cat, onTest: mo8On, sciCalc: 'sci',
      cap: p.cap.concat([{ n: 1, test: it => moTwo(it) && it.cat === 'ps' }], Object.keys(CT8PE).flatMap(d => Array.from({ length: CT8PE[d] }, (_, k) => `MS-${d}-${k + 1}`)).map(pe => ({ n: 2, test: it => !it.psg && gaCode(it) === pe }))),
      sciRef: { formulas: [], note: 'A periodic table like the one students can open on the real Grade 8 test. Practice finding an element and reading its box.' },
      timeNote: 'no timer, like the real test: Missouri schools plan 55 to 75 minutes for each of the two sessions' }))(
      moPlan({ ps: 14, ls: 14, es: 14 }, mo8Dci, ct8SetDci)) },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Sciences' },
  about(g){ const g8 = +g === 8; return `Built like Missouri's Grade ${g} science test (MAP Science): two sessions that mix stand-alone questions with sets of questions about one investigation, and multiple-choice, technology-style and written answers. Like the real test, it draws on the science of grades ${g8 ? '6, 7 and 8' : '3, 4 and 5'} and reports physical science, life science, and Earth and space sciences${g8 ? ' about equally' : ', with a little more physical science'}. Missouri's blueprint sets the points (60) but not the number of questions. The state's practice form has 42 questions, 21 in each session, and this practice test follows it: in each half, nine stand-alone questions, two of them written answers, and then two investigations of six questions that each end with a written answer. That makes 8 written answers. The state's practice form has about ${g8 ? 12 : 11}.`; },
  lenNote: 'The real test has two sessions, given at different times, and no time limit. To practice the same way, stop after question 21 and finish the rest another day.',
  scoreNote: 'Most questions are worth 1 point, and four stand-alone questions are worth 2 points.',
  writeNote: 'Missouri scores its written science answers with trained readers, 2 to 4 points each. Here each written answer is worth 3 points: read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of salt stirred into water. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official MAP scores and do not predict an achievement level. Owlmark is not affiliated with the Missouri Department of Elementary and Secondary Education.'
};
if (ST) { const baseMO = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'MO' && sciMO.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'MO', name: 'Missouri', grade, ...sciMO, ...sciMO.grades[grade], extra: [], grades: undefined } : baseMO(state, subject, grade); }
/* Montana: Montana Science Assessment (MSA), grades 5 and 8.
   Sources (read 2026-12-24):
   - OPI, Montana Science Assessment FAQ (opi.mt.gov): grades 5 and 8; test time 1.5 to 2 hours; 2027 window March 1 to
     May 21; aligned to the Montana Content Standards in Science (2016); given in the Montana Testing Portal.
   - OPI, "Assessment Profile for the Montana Science Assessment" (August 2025): adaptive; online; the questions come
     from a collaborative of states whose standards follow the same national framework.
   - OPI's "Montana Balanced Assessment System for Science" site, Required Tests page: grade 5 measures the grades 3-5
     standards and grade 8 the middle school standards; computer-adaptive; 18 items that count = 6 clusters (10 to 15
     minutes each) and 12 stand-alone items (1 to 3 minutes each), plus unscored field-test items; 80 to 100 minutes in
     grade 5 and 90 to 120 minutes in grade 8, breaks allowed; scored automatically (so no hand-scored writing).
   - OPI, MAST Science page: a through-year science test for grades 6-8 is in a pilot; grade 8 students still take the
     Montana Science Assessment in 2026-2027.
   NOT read (the files did not open or sit on the vendor's portal): the MSA test specifications, the technical report,
   the test administration manual. So NOT confirmed: how the 6 clusters and 12 stand-alone items are shared among the
   three sciences, the calculator rule, and whether grade 8 has a periodic table.
   Owlmark: the same build as Idaho and Hawaii, whose tests have the same 6 clusters and 12 stand-alone items: two
   stand-alone questions and then a set of 5 questions, six times; sets go physical, life, Earth and space, twice; 42
   questions; each science gets 4 stand-alone questions and 2 sets (our choice, the split those states publish). */
const sciMT = {
  short: 'Montana Science Assessment', test: 'Montana Science Assessment practice', minutes: 0, slack: 0, nonMC: .35,
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: ct5On, cap: hiCaps(ct5Dci, it => CT5SET[psgKey(it)]), timeNote: 'no timer: Montana schools plan 80 to 100 minutes for the real test, with breaks allowed' },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: ct8On, cap: hiCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps), timeNote: 'no timer: Montana schools plan 90 to 120 minutes for the real test, with breaks allowed' } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  // Two stand-alone questions, then a set, six times. The sets go physical, life, Earth and space, twice.
  quota: [[5, 2, 'ps'], [5, 9, 'ls'], [5, 16, 'es'], [10, 23, 'ps'], [10, 30, 'ls'], [10, 37, 'es']].map(([n, from, c]) => ({ n, from, force: true, test: ctSet(c) })),
  about(g){ return `Built like Montana's Grade ${g} science test (Montana Science Assessment): 12 stand-alone questions and 6 clusters, the numbers Montana gives for the questions that count. A cluster here is a short account of an investigation or a real-world event with data and 5 questions. Montana does not publish how many questions a cluster has. Like the real test, it draws on ${+g === 8 ? 'the middle school science standards (grades 6, 7 and 8)' : 'the science of grades 3, 4 and 5'} and has no written answers. Montana's public pages do not say how the questions are shared among the sciences, so this practice test gives physical science, life science, and Earth and space science 4 stand-alone questions and 2 clusters each. The real test is taken on a computer and picks each next question from how the student is doing; this practice test does not adapt. On this practice test the data are given in tables.`; },
  lenNote: 'The real test has 12 stand-alone questions and 6 clusters that count, plus a few tryout questions that do not. This practice test has 12 stand-alone questions and 6 sets of 5 questions, 42 in all.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official Montana Science Assessment scores and do not predict a performance level. Owlmark is not affiliated with the Montana Office of Public Instruction.'
};
if (ST) { const baseMT = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'MT' && sciMT.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'MT', name: 'Montana', grade, ...sciMT, ...sciMT.grades[grade], extra: [], grades: undefined } : baseMT(state, subject, grade); }
/* Nebraska: NSCAS Science, grades 5 and 8.
   Sources (read 2026-12-24):
   - NDE, "NSCAS Science General Assessment Blueprint" (education.ne.gov, October 2025). Grade 5: physical sciences
     (SC.5.3.1 Structure and Properties of Matter) 1 to 2 tasks, 6 to 10 questions; life sciences (SC.5.8.2 Matter and
     Energy in Organisms and Ecosystems) 1 task, 5 to 8 questions; Earth and space sciences (SC.5.11.3 Space Systems,
     SC.5.13.4 Earth's Systems) 2 to 3 tasks, 10 to 16 questions; 4 to 6 tasks and 26 to 30 questions that count.
     Grade 8: physical sciences (SC.8.1.1 Forces and Interactions, SC.8.2.2 Waves and Electromagnetic Radiation,
     SC.8.4.3 Energy) 2 to 3 tasks, 10 to 18 questions; life sciences (SC.8.9.4 Heredity, SC.8.10.5 Natural Selection
     and Adaptations) 1 to 2 tasks, 6 to 10 questions; Earth and space science (SC.8.11.6 Space Systems, SC.8.14.7
     History of Earth) 1 task, 5 to 8 questions; 4 to 6 tasks and 30 to 36 questions that count.
   - NDE, Nebraska's College and Career Ready Standards for Science (2017): the grade 5 and grade 8 indicators. They
     match the national grade 5 expectations and these middle school ones: forces and interactions, kinetic and
     potential energy, waves, gene mutations, technologies that change inherited traits, the fossil record, natural
     selection, the Earth-Sun-Moon system, gravity in the solar system, scale of solar system objects, rock strata.
   - "Spring 2025 NSCAS Growth Technical Report" (NWEA for NDE; Nick's upload): science is a fixed form, online,
     untimed, one session; every question (prompt) belongs to a task built on a phenomenon; spring 2025 forms had 6
     tasks that count in grade 5 and 5 in grade 8, plus one field-test task of 5 to 8 questions; 31 questions that
     count, worth 35 points in grade 5 and 41 in grade 8 (some questions are worth 2 points); question types are
     multiple choice, multi-select, hot text, text entry, drag and drop, gap match and composite; median testing time
     45 minutes in grade 5 and 44 in grade 8.
   - NDE 2026-2027 testing dates (Nick's upload): NSCAS window March 29 to May 7, 2027.
   NOT read: NWEA's practice tests and item type samplers (vendor portal). NOT found: a calculator rule for science.
   Owlmark: 6 tasks of 5 questions, 30 questions. A task is an Owlmark investigation set without its written answer.
   Grade 5 uses the 27 sets on grade 5 standards: 2 physical, 1 life, 3 Earth and space. Grade 8 uses the 16 sets on
   Nebraska's grade 8 topics (five of them written for this in items/s8g.js): 3 physical (forces, energy, waves),
   2 life (heredity, natural selection), 1 Earth and space. */
const NE5 = { mdsugar: 'ps', mdpowder: 'ps', mdbottle: 'ps', mdspoon: 'ps', mdcup: 'ps', mdlog: 'ls', mdradish: 'ls', mdjar: 'ls', mdworm: 'ls', mdowl: 'ls', mdduck: 'ls',
  mdshadow: 'es', mdnight: 'es', mdstars: 'es', mdwater: 'es', mdmount: 'es', mdgarden: 'es',
  mdlamps: 'es', mdnoon: 'es', mdlake: 'es', mdcreek: 'es', mdlakes: 'es', mdsalt: 'es', mdcurds: 'ps', mdsorter: 'ps', mdhummer: 'ls', mddung: 'ls', mdmoss: 'ls', mdmush: 'ls', mdsalmon: 'ls', mdmussel: 'ls', mdsmell: 'ps', mdsand: 'ps', mdbutter: 'ps', mdplaster: 'ps', mdsun: 'es', mdcups: 'es' };
const NE5SPACE = new Set(['mdshadow', 'mdnight', 'mdstars', 'mdlamps', 'mdnoon']);
const NE8 = { g8hail: 'ps', g8fork: 'ps', g8filter: 'ps', g8berry: 'ls', g8mammal: 'ls', g8banana: 'ls', g8trilo: 'ls', g8aster: 'ps', g8compass: 'ps', g8tank: 'ps', g8carts: 'ps', g8coil: 'ps', g8bumper: 'ps', g8ramp: 'ps', g8magnet: 'ps', g8rope: 'ps', g8lightbox: 'ps', g8signal: 'ps', g8pull: 'ps', g8charge: 'ps', g8pane: 'ps',
  g8embryo: 'ls', g8tusk: 'ls', g8siam: 'ls', g8whale: 'ls', g8skate: 'ps', g8wagon: 'ps', g8maglev: 'ps', g8quiet: 'ps', g8rise: 'es', g8tilt: 'es', g8hidden: 'es', g8comet: 'es', g8field: 'es', g8four: 'es',
  g8petal: 'ls', g8resist: 'ls', g8season: 'es', g8breed: 'ls', g8snails: 'ls', g8limbs: 'ls', g8horses: 'ls', g8lamp: 'es', g8planets: 'es', g8cliff: 'es', g8canyon: 'es', g8moons: 'es' };
// Grade 8 topics: one task each on forces, energy and waves; one on heredity and one on natural selection.
const NE8T = { g8hail: 'e', g8fork: 'w', g8filter: 'f', g8berry: 'h', g8mammal: 'n', g8banana: 'h', g8trilo: 'n', g8aster: 'f', g8compass: 'f', g8tank: 'w', g8carts: 'f', g8coil: 'f', g8bumper: 'f', g8ramp: 'e', g8magnet: 'e', g8rope: 'w', g8lightbox: 'w', g8signal: 'w', g8petal: 'h', g8breed: 'h', g8snails: 'n', g8limbs: 'n', g8horses: 'n', g8pull: 'f', g8charge: 'f', g8pane: 'w', g8resist: 'n', g8embryo: 'n', g8tusk: 'n', g8siam: 'h', g8whale: 'n', g8skate: 'f', g8wagon: 'f', g8maglev: 'f', g8quiet: 'w' };
const neOn = M => it => !!it.psg && !!M[psgKey(it)] && !!it.md && !it.ma && it.type !== 'write';
const sciNE = {
  short: 'NSCAS Science', test: 'NSCAS Science practice', minutes: 0, slack: 0,
  grades: {
    5: { ...miPlan(['es', 'ps', 'ls', 'es', 'ps', 'es']), cat: it => NE5[psgKey(it)] || ct5Cat(it), onTest: neOn(NE5),
      timeNote: 'no timer, like the real test: in spring 2025 half of Nebraska\'s fifth graders finished within about 45 minutes' },
    8: { ...miPlan(['ps', 'ls', 'es', 'ps', 'ls', 'ps']), cat: it => NE8[psgKey(it)] || ct8Cat(it), onTest: neOn(NE8),
      timeNote: 'no timer, like the real test: in spring 2025 half of Nebraska\'s eighth graders finished within about 44 minutes' } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  about(g){ return +g === 8
    ? 'Built like Nebraska\'s Grade 8 science test (NSCAS Science): every question belongs to a task, and there are no stand-alone questions. A task tells about something real that happened or an investigation, gives the data, and asks a set of questions about it. Like the real test, it covers Nebraska\'s grade 8 science only: forces, energy and waves; heredity and natural selection; and space systems and the history of Earth. Nebraska\'s blueprint calls for 4 to 6 tasks and 30 to 36 questions that count: 2 or 3 physical science tasks, 1 or 2 life science tasks and 1 Earth and space science task. This practice test has 6 tasks of 5 questions, 30 in all: 3 physical, 2 life, and 1 Earth and space.'
    : 'Built like Nebraska\'s Grade 5 science test (NSCAS Science): every question belongs to a task, and there are no stand-alone questions. A task tells about something real that happened or an investigation, gives the data, and asks a set of questions about it. Like the real test, it covers Nebraska\'s grade 5 science only: the structure and properties of matter; matter and energy in living things and ecosystems; and space systems and Earth\'s systems. Nebraska\'s blueprint calls for 4 to 6 tasks and 26 to 30 questions that count: 1 or 2 physical science tasks, 1 life science task and 2 or 3 Earth and space science tasks. This practice test has 6 tasks of 5 questions, 30 in all: 2 physical, 1 life, and 3 Earth and space.'; },
  lenNote: 'The real test is one session with no time limit, and it also has one tryout task that does not count. That task is left out here.',
  scoreNote: 'Every question on this practice test is worth 1 point. On the real test a few questions are worth 2 points.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "Where does it get its matter and energy? Which of its traits help it survive here?"',
    es: 'Watch the sky for a week: where the Sun sets, how shadows change, which stars come out. Ask "What pattern do you see, and what explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official NSCAS scores and do not predict an achievement level. Owlmark is not affiliated with the Nebraska Department of Education.'
};
sciNE.grades[5].cap.push({ n: 10, test: it => !!it.psg && NE5SPACE.has(psgKey(it)) }, { n: 10, test: it => !!it.psg && NE5[psgKey(it)] === 'es' && !NE5SPACE.has(psgKey(it)) });
sciNE.grades[8].cap.push(...['f', 'e', 'w', 'h', 'n'].map(t => ({ n: 5, test: it => !!it.psg && NE8T[psgKey(it)] === t })));
if (ST) { const baseNE = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'NE' && sciNE.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'NE', name: 'Nebraska', grade, ...sciNE, ...sciNE.grades[grade], extra: [], grades: undefined } : baseNE(state, subject, grade); }
/* Nevada: Nevada Science assessment (Science CRT), grades 5 and 8.
   Sources (read 2026-12-25):
   - Nevada Department of Education, "Nevada's Science Assessments" overview and the science assessment page
     (doe.nv.gov): grades 5, 8 and high school; computer-based; "both multiple choice and constructed response item
     types", some enhanced by online technology; in grades 5 and 8 the items are "a blending of Life, Physical, Earth
     Sciences" with science practices; Nevada Academic Content Standards for Science (based on the national framework,
     adopted 2014); about two hours; scored and reported by the state's testing vendor; four achievement levels.
   - "Nevada Student Assessments 2026-2027" usability, accessibility and accommodations manual (district copy): the
     science test is untimed; embedded calculator, basic in grade 5 and scientific in grade 8.
   - Washoe County School District, spring 2025 training notes for testing staff (district page): science is a fixed
     form (not adaptive) in two parts; Part 1 has 21 to 26 questions and Part 2 has 20 to 24, each planned for about
     one hour; each part is finished in one day; within a part students can go back; question types are multiple
     choice, multiple select, technology-enhanced (drag and drop, graphing, drop-down, matching) and written response;
     a few tryout questions that do not count are mixed in.
   - Clark County School District, District Plan for Test Administration 2026-2027: science window March 30 to April 30.
   NOT published in what could be read: a blueprint. So NOT confirmed: how many questions sit in clusters and how many
   stand alone, how the questions are shared among the three sciences, how many written answers there are, whether
   grade 5 draws on grades 3 to 5, and whether grade 8 has a periodic table.
   Owlmark: 42 questions in two halves of 21 (the low end of the two parts, since tryout questions are left out). Each
   half is 6 stand-alone questions and 3 sets of 5 (one physical, one life, one Earth and space); one set in each half
   ends with its written answer in place of its fifth question. Each science gets 4 stand-alone questions and 2 sets.
   These splits are our choices. */
const NV_W = new Set(['mdradish', 'mdbeak', 'mdowl', 'mdjar', 'mdfrog', 'mdwater', 'mdshadow', 'mdcliff', 'mdmount', 'mdnoon', 'mdlake', 'mdcreek', 'mdhummer', 'mddung', 'mdsalmon', 'mdmussel', 'mdplaster', 'mdcups',
  'g8snails', 'g7elodea', 'g7deer', 'g8petal', 'g8horses', 'g8cliff', 'g6towns', 'g7ridge', 'g7mines', 'g8embryo', 'g8tusk', 'g8whale', 'g8isles', 'g8tsun', 'g8rise', 'g8wagon', 'g8field']);
const nvW = it => NV_W.has(psgKey(it));
// The questions of a set that stay: all five on-screen questions, or the first four and the written answer.
const NVKEEP = window.OWL_MEMO();
const nvKeep = (it, bank) => { const k = bank + ' ' + psgKey(it); if (!NVKEEP[k]) NVKEEP[k] = noPool(((window.OWL_BANK[bank] || {}).items || [])).filter(x => x.psg && psgKey(x) === psgKey(it) && x.type !== 'write').map(x => x.id);
  return it.type === 'write' ? nvW(it) : NVKEEP[k].indexOf(it.id) > -1 && NVKEEP[k].indexOf(it.id) < (nvW(it) ? 4 : 5); };
const nv5On = it => it.psg ? !!CT5SET[psgKey(it)] && !!it.md && !it.ma && nvKeep(it, 'S5') : ct1(it) && !!ct5Dci(it) && !ctOut(it);
const nv8On = it => it.psg ? !!ct8SetDci(it) && nvKeep(it, 'S8') : ct1(it) && !!ct8Dci(it);
const nvSetW = c => it => !!it.psg && it.cat === c && nvW(it), nvSetN = c => it => !!it.psg && it.cat === c && !nvW(it);
const sciNV = {
  short: 'Nevada Science', test: 'Nevada Science practice', minutes: 0, slack: 0, nonMC: .35, writeN: 2,
  timeNote: 'no timer, like the real test: Nevada schools plan about one hour for each of the two parts',
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: nv5On, sciCalc: true, cap: hiCaps(ct5Dci, it => CT5SET[psgKey(it)]) },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: nv8On, sciCalc: 'sci', cap: hiCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps) } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  // Each half: two stand-alone questions, then a set, three times. The life set of the first half and the Earth set of the second end in writing.
  quota: [coF(5, 2, nvSetN('ps')), coF(5, 9, nvSetW('ls')), coF(5, 16, nvSetN('es')), coF(5, 23, nvSetN('ls')), coF(5, 30, nvSetW('es')), coF(10, 37, nvSetN('ps'))],
  about(g){ return `Built like Nevada's Grade ${g} science test: a fixed test in two parts that mixes physical science, life science, and Earth and space science, with multiple-choice questions, drag-and-drop, drop-down and matching questions, and written answers. Nevada's public pages give the size of the real test (21 to 26 questions in Part 1 and 20 to 24 in Part 2, about an hour each, with a few tryout questions that do not count) but not its blueprint. So the rest is Owlmark's choice: 42 questions in two halves of 21, each half with 6 stand-alone questions and 3 sets of 5 questions about an investigation or a real-world event, an even share for each science, ${+g === 8 ? 'the middle school science standards (grades 6, 7 and 8)' : 'the science of grades 3, 4 and 5'}, and one written answer in each half. Like the real test, a ${+g === 8 ? 'scientific' : 'basic'} calculator is on every question.`; },
  lenNote: 'The real test has two parts, each finished in one sitting. To practice the same way, stop after question 21 and do the second half another day.',
  scoreNote: 'Every question answered on screen is worth 1 point.',
  writeNote: 'Nevada does not publish how its written answers are scored. Read the answer together and check it against the points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a dry wash. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official Nevada science scores and do not predict an achievement level. Owlmark is not affiliated with the Nevada Department of Education.'
};
if (ST) { const baseNV = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'NV' && sciNV.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'NV', name: 'Nevada', grade, ...sciNV, ...sciNV.grades[grade], extra: [], grades: undefined } : baseNV(state, subject, grade); }
/* New Hampshire: NH SAS Science, grades 5 and 8.
   Sources (Nick's NH SAS folder, downloaded from the state's assessment portal on 2026-12-20; read 2026-12-25):
   - "NH ES Science Blueprints" and "NH MS Science Blueprints" (version as of 08/14/2019): 6 clusters and 12
     stand-alone items that count; each of physical science, life science, and Earth and space science has exactly 2
     clusters and 4 stand-alone items; within a science, a core idea (such as Energy or Ecosystems) has at most 1
     cluster and 2 stand-alone items; a performance expectation is tested at most once. Grade 5 lists the 42
     expectations of grades 3 to 5, and grade 8 the 55 middle school expectations.
   - NH SAS Test Administration Manual 2025-2026 (February 13, 2026): science is tested in grades 5, 8 and the third
     year of high school; "The grade 5 science test assesses content from grades 3-5, and the grade 8 science test
     assesses content from grades 6-8"; a student must answer every item on a page to go on.
   - "NH SAS Estimated Testing Times": science summative about 2 hours; the tests are untimed.
   - The grade 5 and grade 8 Science Sample Tests on the state's practice site (Nick's captures; used for the tools
     only): the toolbar has a calculator in both grades and a periodic table in grade 8.
   NOT found in these documents: how many questions a cluster has, and which type of calculator each grade gets.
   Owlmark: the same build as Idaho, Hawaii and Montana, whose blueprints have the same numbers: two stand-alone
   questions and then a set of 5 questions, six times; sets go physical, life, Earth and space, twice; 42 questions. */
const sciNH = {
  short: 'NH SAS Science', test: 'NH SAS Science practice', minutes: 0, slack: 0, nonMC: .35, sciCalc: true,
  timeNote: 'no timer, like the real test: New Hampshire schools plan about 2 hours',
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: ct5On, cap: hiCaps(ct5Dci, it => CT5SET[psgKey(it)]) },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: ct8On, cap: hiCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps),
      sciRef: { formulas: [], note: 'A periodic table like the one students can open on the real Grade 8 test. Practice finding an element and reading its box.' } } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  quota: [[5, 2, 'ps'], [5, 9, 'ls'], [5, 16, 'es'], [10, 23, 'ps'], [10, 30, 'ls'], [10, 37, 'es']].map(([n, from, c]) => ({ n, from, force: true, test: ctSet(c) })),
  about(g){ return `Built like New Hampshire's Grade ${g} science test (NH SAS): 12 stand-alone questions and 6 clusters, with 4 stand-alone questions and 2 clusters each for physical science, life science, and Earth and space science, the same numbers as New Hampshire's blueprint. A cluster here is a short account of an investigation or a real-world event with data and 5 questions. New Hampshire does not publish how many questions a cluster has. Like the real test, it draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}, the two clusters of a science are about different big ideas, and a calculator is on every question${+g === 8 ? ', with a periodic table to open' : ''}. On this practice test the data are given in tables.`; },
  lenNote: 'The real test has 12 stand-alone questions and 6 clusters that count. This practice test has 12 stand-alone questions and 6 sets of 5 questions, 42 in all.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official NH SAS scores and do not predict an achievement level. Owlmark is not affiliated with the New Hampshire Department of Education.'
};
if (ST) { const baseNH = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'NH' && sciNH.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'NH', name: 'New Hampshire', grade, ...sciNH, ...sciNH.grades[grade], extra: [], grades: undefined } : baseNH(state, subject, grade); }
/* New Jersey: NJSLA Science, grades 5 and 8.
   Sources (read 2026-12-25):
   - NJSLA-Science 2025 Technical Report (nj.gov/education/assessment/resources/docs/NJSLA-ScienceTechnicalReport2025.pdf):
     four units, three that count and one field-test unit; fixed form; a unit has 4 to 7 machine-scored scenarios with 3 to 6
     items each (at most half multiple choice) and one performance-based scenario with 2 to 4 technology-enhanced items and
     1 constructed response worth 3 or 4 points, scored by readers; other items are worth 1 point. Blueprint, per science:
     3 to 5 performance-based items; 11 to 13 (grade 5) or 14 to 18 (grade 8) machine-scored items. Spring 2025 forms:
     grade 5 = 53 items, 60 points (12 multiple choice, 38 technology-enhanced, 3 constructed response; Earth and space 18,
     life 16, physical 19 items); grade 8 = 63 items, 72 points (16, 44, 3; 21 items and 24 points per science).
     45 minutes a unit. Paper copies of the periodic table are among the test materials (grade not stated).
   - NJDOE "NJSLA-S Overview" presentation: 4 units of 45 minutes; items in clusters on a phenomenon; item types; the test
     measures the grade band standards.
   - NJDOE broadcast of January 14, 2026: the science test stays a fixed form; blueprint, units and times unchanged.
   - NJDOE Statewide Assessment Testing Schedule 2026-27: April 19 to May 21, 2027.
   NOT found: a calculator rule for science, the order of scenarios inside a unit.
   Owlmark: three units; a unit = 4 short scenarios (3 questions in grade 5, 4 in grade 8) and then one longer task that keeps
   4 questions and its written answer. Sets in NJ_W are always the longer task. Science order by unit:
   physical, life, Earth, physical, LIFE TASK / life, Earth, physical, life, EARTH TASK / Earth, physical, life, Earth, PHYSICAL TASK. */
const NJ_W = new Set(['mdbottle', 'mdspoon', 'mdworm', 'mdmount', 'mdlake', 'mdsalt', 'mddung', 'mdmussel', 'mdcups', 'mdsorter', 'mdtoss', 'g8ramp', 'g8magnet', 'g7burn', 'g8snails', 'g7deer', 'g8horses', 'g8cliff', 'g7ridge', 'g8siam', 'g8whale', 'g8isles', 'g8rust', 'g8maglev', 'g8quiet', 'g8tilt']);
const njW = it => NJ_W.has(psgKey(it));
const njSlot = s => it => !!it.psg && it.cat === s.slice(0, 2) && njW(it) === (s.length > 2);
const njPlan = k => { const seen = {}, mix = {}, quota = []; let at = 0;
  for (const s of ['ps', 'ls', 'es', 'ps', 'lsW', 'ls', 'es', 'ps', 'ls', 'esW', 'es', 'ps', 'ls', 'es', 'psW']){ const n = s.length > 2 ? 5 : k, c = s.slice(0, 2);
    seen[s] = (seen[s] || 0) + n; mix[c] = (mix[c] || 0) + n; quota.push(coF(seen[s], at, njSlot(s))); at += n; }
  return { len: at, mix, quota, cap: Object.entries(seen).map(([s, n]) => ({ n, test: njSlot(s) })) }; };
const njKeep = (g, k) => it => it.type === 'write' ? njW(it) : laKept(it, g, njW(it) ? 4 : k);
const sciNJ = {
  short: 'NJSLA Science', test: 'NJSLA Science practice', minutes: 135, slack: 0, writeN: 3,
  timeNote: '135 minutes: the real test gives 45 minutes for each of its three units that count',
  grades: {
    5: { ...njPlan(3), cat: ct5Cat, onTest: it => !!it.psg && !!it.md && !it.ma && !!CT5SET[psgKey(it)] && njKeep(5, 3)(it),
      lenNote: 'The real test is given one unit at a time. To practice the same way, stop after question 17 and after question 34, and give each part 45 minutes.' },
    8: { ...njPlan(4), cat: ct8Cat, onTest: it => !!it.psg && !!ct8SetDci(it) && njKeep(8, 4)(it),
      sciRef: { formulas: [], note: 'New Jersey\'s test materials include a periodic table. Practice finding an element and reading its box.' },
      lenNote: 'The real test is given one unit at a time. To practice the same way, stop after question 21 and after question 42, and give each part 45 minutes.' } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ const e = +g === 8; return `Built like New Jersey's Grade ${g} science test (NJSLA Science): three units, and every question belongs to a scenario about something that happens in the real world. Each unit here has 4 short scenarios with ${e ? 4 : 3} questions each and then one longer task that ends with a written answer. That is the smallest unit New Jersey's design allows: 4 to 7 scenarios and one task with a written answer. Like the real test, physical science, life science, and Earth and space science get equal shares, and it draws on the science of grades ${e ? '6, 7 and 8' : '3, 4 and 5'}. The spring 2025 test had ${e ? '63 questions worth 72' : '53 questions worth 60'} points; this practice test has ${e ? 63 : 51} questions. About ${e ? 'half' : 'a third'} of the questions here are multiple choice. On the real test about a quarter are, and most of the rest are drag-and-drop, drop-down, choose-several, graphing and short typed answers. Students also take a fourth unit of tryout questions that does not count, which is left out here.`; },
  scoreNote: 'Every question on this practice test is worth 1 point. On the real test each of the three written answers is worth 3 or 4 points.',
  writeNote: 'New Jersey scores each written science answer with trained readers, for up to 3 or 4 points. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of salt stirred into water. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official NJSLA scores and do not predict a performance level. Owlmark is not affiliated with the New Jersey Department of Education.'
};
if (ST) { const baseNJ = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'NJ' && sciNJ.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'NJ', name: 'New Jersey', grade, ...sciNJ, ...sciNJ.grades[grade], extra: [], grades: undefined } : baseNJ(state, subject, grade); }
/* New Mexico: NM-ASR (New Mexico Assessment of Science Readiness), grades 5 and 8.
   Sources (read 2026-12-25):
   - "NM-ASR Test Blueprint" and "NM-ASR Fact Sheet 2026-27" (PED; from Nick's NM NMPED folder): fixed form, online, three
     untimed sessions of about 50 minutes; 64 points that count = 52 machine-scored + 12 open-ended (one open-ended item,
     worth up to 4 points and scored by people, for each of life, physical, and Earth and space science); stimulus blocks of
     2 to 6 machine-scored items and stand-alone items, each worth 1 or 2 points; points by science: grade 5 Earth 18-22,
     life 18-22, physical 24-28; grade 8 Earth 18-22, life 20-24, physical 20-24; field-test items are embedded; questions
     per session with them: grade 5 = 19, 20-21, 15; grade 8 = 19-20, 17, 17; no calculator; periodic table in grade 11 only.
   - "NM-ASR Summative Test Specifications" (public version, copyright 2023, on the earlier vendor's help site,
     newmexico.onlinehelp.cognia.org): 35 items that count = 6 clusters of 4 items (2 one-point and 2 two-point), 8
     stand-alone two-part items worth 2 points, 3 stand-alone open-ended items; about 2 clusters per science; stand-alone
     two-point items: grade 5 physical 4-6, life 1-3, Earth 1-3; grade 8 physical 2-4, life 2-4, Earth 1-3; grade 5 = all
     standards of grades 3, 4 and 5; grade 8 = all middle school standards.
   Owlmark: 35 questions in three parts. Stand-alone questions are two-point questions; a set keeps 4 questions; the sets
   in NJ_W also keep their written answer (New Mexico's open-ended items stand alone; ours follow a set).
   Part 1 = 2 stand-alone, physical set, 1 stand-alone, life set + written. Part 2 = 2 stand-alone, Earth set, 1 stand-alone,
   physical set + written. Part 3 = 1 stand-alone, life set, 1 stand-alone, Earth set + written. */
const nmTwo = c => it => !it.psg && it.cat === c;
const NM_SEQ = ['1', '1', 'ps', '1', 'lsW', '1', '1', 'es', '1', 'psW', '1', 'ls', '1', 'esW'];
const nmPlan = (solo, seq = NM_SEQ) => { const seen = {}, mix = {}, quota = []; let at = 0, j = 0;
  for (const s of seq){ const c = s === '1' ? solo[j++] : s.slice(0, 2), k = s === '1' ? 'one ' + c : s, n = s === '1' ? 1 : s.length > 2 ? 5 : 4;
    seen[k] = (seen[k] || 0) + n; mix[c] = (mix[c] || 0) + n; quota.push(coF(seen[k], at, s === '1' ? nmTwo(c) : njSlot(s))); at += n; }
  return { len: at, mix, quota, cap: Object.entries(seen).map(([k, n]) => ({ n, test: k.startsWith('one ') ? nmTwo(k.slice(4)) : njSlot(k) })) }; };
const nmSolo = it => !it.mo && moAny(it) && (it.points || 1) === 2;
// Two-part thinking questions worth 2 points for these two tests: items/s-two.js.
const twoX = g => (window.OWL_TWO_SCI || {})[g] || [];
const sciNM = {
  short: 'NM-ASR', test: 'NM-ASR science practice', minutes: 0, slack: 0, writeN: 3,
  timeNote: 'no timer, like the real test: New Mexico estimates about 50 minutes for each of its three sessions',
  grades: {
    5: { ...nmPlan(['ps', 'ls', 'es', 'ps', 'es', 'ls', 'ps', 'ps']), cat: ct5Cat,
      onTest: it => it.psg ? !!it.md && !it.ma && !!CT5SET[psgKey(it)] && njKeep(5, 4)(it) : nmSolo(it) && !!ct5Dci(it) && !ctOut(it) },
    8: { ...nmPlan(['ps', 'ls', 'es', 'ps', 'es', 'ls', 'ls', 'ps']), cat: ct8Cat,
      onTest: it => it.psg ? !!ct8SetDci(it) && njKeep(8, 4)(it) : nmSolo(it) && !!ct8Dci(it) } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  about(g){ const e = +g === 8; return `Built like New Mexico's Grade ${g} science test (NM-ASR), following the state's test specifications: 6 sets of 4 questions about something that happens in the real world, 8 stand-alone questions worth 2 points, and 3 open-ended written answers, one each for physical, life, and Earth and space science. That is 35 questions. The real test also mixes in tryout questions that do not count, so students see 53 to 55 questions. Like the real test, ${e ? 'physical and life sciences get slightly larger shares than Earth and space sciences' : 'physical sciences get the largest share'}, there is no calculator, and it draws on the science of grades ${e ? '6, 7 and 8' : '3, 4 and 5'}. On the real test the open-ended questions stand alone. Here each one follows a set and is about the same investigation.`; },
  lenNote: 'The real test has three sessions. To practice the same way, stop after question 12 and after question 24.',
  scoreNote: 'On this practice test a stand-alone question is worth 2 points and a question in a set is worth 1 point. On the real test some questions in a set are also worth 2 points, and each open-ended answer is worth up to 4 points.',
  writeNote: 'New Mexico scores each open-ended science answer from 0 to 4 points with trained scorers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of salt stirred into water. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or an arroyo after rain. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official NM-ASR scores and do not predict a performance level. Owlmark is not affiliated with the New Mexico Public Education Department.'
};
if (ST) { const baseNM = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'NM' && sciNM.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'NM', name: 'New Mexico', grade, ...sciNM, ...sciNM.grades[grade], extra: twoX(grade), grades: undefined } : baseNM(state, subject, grade); }
/* New York: Elementary-level (Grade 5) and Intermediate-level (Grade 8) Science Tests.
   Sources (read 2026-12-25):
   - NYSED, "Educator Guide to the Elementary-level (Grade 5) and Intermediate-level (Grade 8) Science Tests" (updated
     November 2025; nysed.gov/sites/default/files/programs/state-assessment/5-8-educator-guide-science.pdf): one
     session in one day, computer-based, untimed (plan at least 90 minutes in grade 5 and 120 in grade 8); every
     question belongs to a cluster; grade 5 = 7 to 9 clusters and 34 to 41 questions, grade 8 = 10 to 12 clusters and 51
     to 57 questions, embedded field-test questions included; about 60% multiple choice and about 40% constructed
     response (which includes technology-enhanced questions); every question is worth 1 credit. Blueprint: grade 5
     physical 34-40%, life 23-30%, Earth and space 27-33%, engineering 3-7%; grade 8 physical 32-38%, life 31-37%,
     Earth and space 21-27%, engineering 2-6%. Grade 5 covers grades 3 to 5 and grade 8 covers grades 6 to 8.
     Four-function calculator in grade 5, scientific calculator in grade 8. Required hands-on investigations are
     done in class and are not part of the score.
   - NYSED question sampler rating guides (Nick's NY NYSTP folder; structure only): a cluster has 5 or 6 questions
     worth 1 credit each, about two of them written constructed responses, and spans several performance expectations.
   Owlmark: all questions in sets. Grade 5 = 8 sets, 40 questions: physical 5, 5 and 4 + written; life two sets of
   5 + written; Earth 4, 4 and 4 + written (15, 12, 13 questions = 37.5%, 30%, 32.5%). Grade 8 = 11 sets of 5, 55
   questions: 4 physical, 4 life, 3 Earth, and in each science one set is 4 + written (20, 20, 15). The sets in NJ_W
   are the ones that keep 4 questions and the written answer. */
const nySlot = (c, w) => it => !!it.psg && it.cat === c && (w == null || njW(it) === w);
const nyPlan = slots => { const seen = {}, mix = {}, quota = [], tests = {}; let at = 0;
  for (const [c, w, n] of slots){ const k = c + ' ' + w; tests[k] = tests[k] || nySlot(c, w); seen[k] = (seen[k] || 0) + n; mix[c] = (mix[c] || 0) + n; quota.push(coF(seen[k], at, tests[k])); at += n; }
  return { len: at, mix, quota, cap: Object.entries(seen).map(([k, n]) => ({ n, test: tests[k] })) }; };
const ny5On = it => { if (!it.psg || !it.md || it.ma || !CT5SET[psgKey(it)]) return false; const c = ctSci(CT5SET[psgKey(it)]), w = njW(it);
  return it.type === 'write' ? c === 'ls' || w : laKept(it, 5, c === 'ls' ? 5 : c === 'es' || w ? 4 : 5); };
const ny8On = it => !!it.psg && !!ct8SetDci(it) && (it.type === 'write' ? njW(it) : laKept(it, 8, njW(it) ? 4 : 5));
const sciNY = {
  short: 'NYS Science Test', test: 'New York State Science Test practice', minutes: 0, slack: 0,
  grades: {
    5: { ...nyPlan([['ps', false, 5], ['ls', null, 6], ['es', false, 4], ['ps', true, 5], ['es', true, 5], ['ls', null, 6], ['ps', false, 5], ['es', false, 4]]), cat: ct5Cat, onTest: ny5On, writeN: 4, sciCalc: true,
      timeNote: 'no timer, like the real test: New York tells schools to plan at least 90 minutes' },
    8: { ...nyPlan([['ps', false, 5], ['ls', false, 5], ['es', false, 5], ['ps', true, 5], ['ls', false, 5], ['es', true, 5], ['ps', false, 5], ['ls', true, 5], ['ps', false, 5], ['ls', false, 5], ['es', false, 5]]), cat: ct8Cat, onTest: ny8On, writeN: 3, sciCalc: 'sci',
      timeNote: 'no timer, like the real test: New York tells schools to plan at least 120 minutes' } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  about(g){ const e = +g === 8; return `Built like New York's Grade ${g} science test (the ${e ? 'Intermediate-level' : 'Elementary-level'} Science Test): one session, and every question belongs to a cluster about one real-world event or investigation. This practice test has ${e ? '11 clusters and 55' : '8 clusters and 40'} questions, inside New York's ranges of ${e ? '10 to 12 clusters and 51 to 57' : '7 to 9 clusters and 34 to 41'} questions. Like the real test, ${e ? 'physical and life sciences get the largest shares' : 'physical sciences get the largest share'}, it draws on the science of grades ${e ? '6, 7 and 8' : '3, 4 and 5'}, and a ${e ? 'scientific' : 'four-function'} calculator is there to use. About half of the questions are multiple choice. On the real test about 60 out of 100 are, and the rest are constructed-response questions: technology-style questions and short typed answers worth 1 credit each. Here ${e ? 3 : 4} clusters end with a longer written answer for an adult to check. New York also requires hands-on investigations in class, which no online test can replace.`; },
  lenNote: 'The real test is given in one session on one day. Its question count includes a few tryout questions that do not count.',
  scoreNote: 'Every question on this practice test is worth 1 point, as every question on the real test is worth 1 credit.',
  writeNote: 'On the real test a written science answer is short and worth 1 credit, scored by teachers with a rating guide. The written answers here are longer. Read each one together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of salt stirred into water. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official New York State test scores and do not predict a performance level. Owlmark is not affiliated with the New York State Education Department.'
};
if (ST) { const baseNY = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'NY' && sciNY.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'NY', name: 'New York', grade, ...sciNY, ...sciNY.grades[grade], extra: [], grades: undefined } : baseNY(state, subject, grade); }
/* North Carolina: End-of-Grade (EOG) Science, grades 5 and 8.
   Sources (read 2026-12-25):
   - NCDPI, "EOG Science Grades 5 and 8 Test Specifications" (April 2026;
     dpi.nc.gov/documents/accountability/testing/eog/eog-science-grades-5-and-8-test-specifications/open): 2023 Standard
     Course of Study; multistage adaptive; 44 items that count = 34 stand-alone + 10 in two item sets, plus 8 field-test
     items; four-option multiple choice and technology-enhanced items, 1 point each; about 120 minutes, 180 at most;
     grade 5 physical 30-37% (13-16 items), life 44-52% (19-23), Earth and space 18-25% (8-11); grade 8 physical 16-22%
     (7-10), life 33-41% (15-18), Earth and space 42-50% (18-22); online periodic table in grade 8.
   - NCDPI crosswalks of the 2023 grade 5 and grade 8 science standards (the objective texts, PS.5.1.1 to ESS.5.1.4 and
     PS.8.1.1 to ESS.8.4.4).
   North Carolina's standards are its own and are tested grade by grade. Each objective below lists the bank codes that
   teach the same idea. Objectives with no matching bank code have their own questions, written for North Carolina and
   coded with the objective itself (flag nc): items/s5-nc.js = PS.5.2.2, LS.5.1.1, LS.5.2.1, ESS.5.1.2; items/s8-nc.js =
   PS.8.1.2, LS.8.1.1, LS.8.1.2, ESS.8.2.1 (where Earth's water is, river basins, estuaries), ESS.8.3.1. NCDUE makes
   every test touch each of them once. STILL THIN: PS.8.1.3 (how the periodic table is organized), ESS.8.4.2 and
   ESS.8.4.4 (effects and long-term consequences of energy sources); ESS.8.1.2 shares the questions of ESS.8.1.1. */
const NC = {
  5: { 'PS.5.1.1': /^(5-PS1-2|5\.6C)$/, 'PS.5.1.2': /^(5-PS1-4|SC\.5\.P\.9\.1|5\.6B)$/, 'PS.5.1.3': /^SC\.5\.P\.8\.1$/, 'PS.5.2.1': /^(5\.7[AB]|3\.7A|5-PS2-1)$/,
    'LS.5.1.2': /^SC\.5\.L\.14\.1$/, 'LS.5.2.2': /^(5-LS2-1|4\.12B|3\.12B)$/, 'LS.5.2.3': /^5\.12A$/, 'LS.5.3.1': /^S5L2a$/, 'LS.5.3.2': /^S5L2b$/,
    'ESS.5.1.1': /^(SC\.5\.E\.7\.3|4\.10C)$/, 'ESS.5.1.3': /^5-ESS2-1$/, 'ESS.5.1.4': /^(5\.10A|4\.10A)$/ },
  8: { 'PS.8.1.1': /^(SC\.8\.P\.8\.5|MS-PS1-1|OWLM\.MIX)$/, 'PS.8.1.4': /^MS-PS1-[24]$/, 'PS.8.1.5': /^MS-PS1-5$/,
    'LS.8.1.1': /^OWLM\.GERM$/, 'LS.8.2.1': /^MS-LS2-[14]$/, 'LS.8.2.2': /^MS-LS2-2$/, 'LS.8.2.3': /^MS-LS1-[67]$/, 'LS.8.2.4': /^MS-LS2-3$/, 'LS.8.3.1': /^MS-LS4-[123]$/, 'LS.8.3.2': /^MS-LS4-[46]$/,
    'ESS.8.1.1': /^MS-ESS1-4$/, 'ESS.8.2.1': /^(MS-ESS2-4|OWLM\.SHED)$/, 'ESS.8.2.2': /^(MS-ESS2-6|OWLM\.OCEAN)$/, 'ESS.8.3.2': /^MS-ESS3-[34]$/, 'ESS.8.4.1': /^MS-ESS3-1$/, 'ESS.8.4.3': /^MS-ESS3-5$/ } };
const NCMAX = { 5: { 'PS.5.1.1': 2, 'PS.5.1.2': 2, 'PS.5.1.3': 2, 'PS.5.2.1': 3, 'PS.5.2.2': 2, 'LS.5.1.1': 2, 'LS.5.1.2': 3, 'LS.5.2.1': 2, 'LS.5.2.2': 3, 'LS.5.2.3': 3, 'LS.5.3.1': 2, 'LS.5.3.2': 2,
    'ESS.5.1.1': 3, 'ESS.5.1.2': 3, 'ESS.5.1.3': 3, 'ESS.5.1.4': 3 },
  8: { 'PS.8.1.1': 3, 'PS.8.1.2': 2, 'PS.8.1.4': 3, 'PS.8.1.5': 2, 'LS.8.1.1': 2, 'LS.8.1.2': 2, 'LS.8.2.1': 2, 'LS.8.2.2': 1, 'LS.8.2.3': 2, 'LS.8.2.4': 2, 'LS.8.3.1': 2, 'LS.8.3.2': 1,
    'ESS.8.1.1': 3, 'ESS.8.2.1': 3, 'ESS.8.2.2': 3, 'ESS.8.3.1': 2, 'ESS.8.3.2': 3, 'ESS.8.4.1': 2, 'ESS.8.4.3': 2 } };
// Objectives that every test must touch at least once: [objective, the question number after which it is due].
const NCDUE = { 5: [['PS.5.2.2', 2], ['LS.5.1.1', 5], ['LS.5.2.1', 8], ['ESS.5.1.2', 20]], 8: [['PS.8.1.2', 2], ['LS.8.1.1', 5], ['LS.8.1.2', 8], ['ESS.8.3.1', 20], ['ESS.8.2.1', 24]] };
const NCSET = { 5: { mdsugar: 'ps', mdbottle: 'ps', mdpowder: 'ps', mdswing: 'ps', mdspoon: 'ps', mdlog: 'ls', mdjar: 'ls', mdworm: 'ls', mdowl: 'ls', mdpups: 'ls',
    mdtoss: 'ps', mdcurds: 'ps', mdsorter: 'ps', mdhummer: 'ls', mddung: 'ls', mdmush: 'ls', mdsalmon: 'ls', mdmussel: 'ls', mdbutter: 'ps', mdplaster: 'ps', mdorange: 'ps' },
  8: { g8trilo: 'ls', g8mammal: 'ls', g7acorn: 'ls', g7deer: 'ls', g7compost: 'ls', g7lake: 'ls', g7turtle: 'ls', g7elodea: 'ls', g8snails: 'ls', g8resist: 'ls', g8limbs: 'ls', g8horses: 'ls', g8embryo: 'ls', g8tusk: 'ls', g8whale: 'ls',
    g8cliff: 'es', g8canyon: 'es', g6towns: 'es', g6pans: 'es', g7mines: 'es' } };
const NCOBJ = window.OWL_MEMO(), ncObj = (it, g) => { if (NCOBJ[it.id] === undefined){ const c = gaCode(it) || ''; let o = it.nc ? (c.split('.')[1] === String(g) ? c : '') : Object.keys(NC[g]).find(k => NC[g][k].test(c)) || '';
    if (o === 'ESS.5.1.3' && !/ocean|sea\b|coast|climate|weather|rain|storm/i.test(ctText(it))) o = ''; if (c === 'OWLM.GERM' && /five continents|Ten people in a town/.test(it.stem)) o = 'LS.8.1.2'; // epidemics and pandemics
    if (c === 'OWLM.SHED' && /fertilizer|dirty runoff|landfill|motor oil/.test(it.stem)) o = 'ESS.8.3.2'; // water quality and care
    NCOBJ[it.id] = o; } return NCOBJ[it.id]; };
const ncSci = o => ({ P: 'ps', L: 'ls', E: 'es' })[(o || '')[0]];
const ncCat = g => it => it.psg ? NCSET[g][psgKey(it)] || setCat(it) : ncSci(ncObj(it, g)) || sci3Own(it);
const ncOn = g => it => it.psg ? !!it.md && !it.ma && !!NCSET[g][psgKey(it)] && it.type !== 'write'
  : deSolo(it) && (it.points || 1) === 1 && !it.ms && !it.mo && !it.fl && !!ncObj(it, g) && (!!it.nc || !/\b(Texas|Florida|Georgia|Mississippi|Missouri)\b/.test(ctText(it)));
// Two sets of 5: a life science set, then a set from the science named in `second`. Caps on the stand-alone questions of each science keep the mix exact.
const ncPlan = (g, mix, second) => ({ len: 44, mix, cat: ncCat(g), onTest: ncOn(g), nonMC: .3,
  quota: [coF(5, 12, ctSet('ls')), coF(5, 30, ctSet(second))].concat(NCDUE[g].map(([o, at]) => coF(1, at, it => !it.psg && ncObj(it, g) === o && (o !== 'ESS.8.2.1' || !!it.nc)))),
  cap: [{ n: 5, test: ctSet('ls') }, { n: 5, test: ctSet(second) }, { n: 0, test: ctSet(second === 'ps' ? 'es' : 'ps') }]
    .concat(['ps', 'ls', 'es'].map(c => ({ n: mix[c] - (c === 'ls' || c === second ? 5 : 0), test: ctOne(c) })), Object.entries(NCMAX[g]).map(([o, n]) => ({ n, test: it => !it.psg && ncObj(it, g) === o }))) });
const sciNC = {
  short: 'EOG Science', test: 'NC EOG Science practice', minutes: 180, slack: 0,
  timeNote: '180 minutes at most, as on the real test: North Carolina says most students need about 120 minutes',
  grades: { 5: ncPlan(5, { ps: 14, ls: 20, es: 10 }, 'ps'),
    8: { ...ncPlan(8, { ps: 8, ls: 16, es: 20 }, 'es'), sciRef: { formulas: [], note: 'A periodic table like the one students can open on the real Grade 8 test. Practice finding an element and reading its box.' } } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ const e = +g === 8; return `Built like North Carolina's Grade ${g} End-of-Grade (EOG) Science test: 44 questions worth 1 point each, with 34 stand-alone questions and 10 questions in two sets about one investigation, the same numbers as North Carolina's test specifications. The shares follow the state's blueprint: ${e ? 'Earth and space science is the largest part (20 questions), then life science (16) and physical science (8)' : 'life science is the largest part (20 questions), then physical science (14) and Earth and space science (10)'}. The questions are matched to North Carolina's own Grade ${g} standards, ${e ? 'including questions written for North Carolina on the parts of the atom, germs and how diseases spread, epidemics, river basins and estuaries, and water-quality data. Two standards are still thin in our bank: how the periodic table is organized, and the long-term effects of different energy sources' : 'including questions written for North Carolina on speed and position, how cells build up to body systems, comparing ecosystems, and weather data and severe storms'}. The real test also adjusts to the student and adds 8 tryout questions that do not count. This practice test is one fixed set of questions.`; },
  lenNote: 'The real test has 44 questions that count and 8 tryout questions that do not.',
  scoreNote: 'Every question is worth 1 point, as on the real test.',
  tips: {
    ps: 'In the kitchen, ask "Did we make something new, or is it the same stuff in a new form?" when you melt, freeze, mix or cook.',
    ls: 'On a walk, pick one plant or animal and ask "What does it eat, what eats it, and what would change if it disappeared?"',
    es: 'Keep a one-week weather log, or look up where your tap water comes from. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official EOG scores and do not predict an achievement level. Owlmark is not affiliated with the North Carolina Department of Public Instruction.'
};
if (ST) { const baseNC = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'NC' && sciNC.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'NC', name: 'North Carolina', grade, ...sciNC, ...sciNC.grades[grade], extra: [], grades: undefined } : baseNC(state, subject, grade); }
/* North Dakota: ND A+ Summative Science, grades 4 and 8 (grade 10 is outside Owlmark's grades).
   Sources (read 2026-12-25, from the state's ND A+ resources page, ndaplus.mypearsonsupport.com/summative-resources.html,
   which NDDPI's ND A+ page links to):
   - "ND A+ Science Grade 4, 8, and 10 Blueprint" (dated 6/11/24): 48 items in each grade; Physical Science, Earth and
     Space Science, and Life Science are each 28-38% of the test. Grade 4 lists these standards: 3-PS2-1 to 3-PS2-4,
     4-PS3-1 to 4-PS3-4, 4-PS4-1, 4-PS4-3; 3-ESS2-1, 3-ESS2-2, 3-ESS3-1, 4-ESS1-1, 4-ESS2-1, 4-ESS2-2, 4-ESS3-1, 4-ESS3-2;
     3-LS1-1, 3-LS2-1, 3-LS3-1, 3-LS3-2, 3-LS4-1 to 3-LS4-3, 4-LS1-1, 4-LS1-2 (not 4-PS4-2 or 3-LS4-4). Grade 8 lists every
     middle school standard: MS-PS1-1 to PS4-3, MS-ESS1-1 to ESS3-5, MS-LS1-1 to LS4-6. Footnote: at least 75% of the
     standards in each reporting category are assessed every year, and every standard within two years.
   - "ND A+ Summative Assessment Test Administration Manual" (2026): untimed; 2025 science completion times: grade 4
     average 81 minutes (56 to 97 for the middle half), grade 8 average 66 minutes (46 to 80); window March 16 to May 8,
     2026; on-screen calculators in science: four-function in grade 4, four- and five-function in grade 8, no handheld
     calculators; a periodic table "provided within the testing platform for any items that require its use"; a digital
     ruler for grade 4 science items that need one; text to speech is on for every student in science.
   NOT PUBLISHED: question types, points, whether questions come in sets, and whether the science test adapts. So the
   shape here is Owlmark's choice and the test page says so: 16 questions per science = 11 stand-alone questions and one
   investigation set of 5, every question worth 1 point. Stand-alone questions spread over the standards (grade 8: at most
   one per standard; grade 4: at most two), in the spirit of the 75% footnote.
   Grade 4 borrows the grade 3 questions and sets from the Kentucky grade 4 list (items/s-ky.js, copies of the grade 3
   bank), because North Dakota's grade 4 blueprint includes grade 3 standards. */
const ND4PE = ['3-PS2-1', '3-PS2-2', '3-PS2-3', '3-PS2-4', '4-PS3-1', '4-PS3-2', '4-PS3-3', '4-PS3-4', '4-PS4-1', '4-PS4-3',
  '3-ESS2-1', '3-ESS2-2', '3-ESS3-1', '4-ESS1-1', '4-ESS2-1', '4-ESS2-2', '4-ESS3-1', '4-ESS3-2',
  '3-LS1-1', '3-LS2-1', '3-LS3-1', '3-LS3-2', '3-LS4-1', '3-LS4-2', '3-LS4-3', '4-LS1-1', '4-LS1-2'];
const nd4Sci = it => { const m = /^[34]-(PS|LS|ESS)\d-\d$/.exec(gaCode(it) || ''); return m ? { PS: 'ps', LS: 'ls', ESS: 'es' }[m[1]] : ''; };
const nd4Cat = it => it.psg ? (KYSET[psgKey(it)] || '').slice(0, 2) || setCat(it) : nd4Sci(it) || sci3Own(it);
// Sets: every grade 3 and grade 4 investigation set except the one on a standard North Dakota leaves out (g4box, 4-PS4-2).
const nd4On = it => it.psg ? /^g[34]/.test(psgKey(it)) && psgKey(it) !== 'g4box' && !!KYSET[psgKey(it)] && it.type !== 'write'
  : kySolo(it) && ND4PE.includes(gaCode(it) || '');
const ND8PE = Object.entries(CT8PE).flatMap(([d, n]) => Array.from({ length: n }, (_, k) => `MS-${d}-${k + 1}`));
const ndPeCaps = (list, n) => list.map(pe => ({ n, test: it => !it.psg && (gaCode(it) || '') === pe }));
// 48 questions: each science has 11 stand-alone questions and one set of 5 (the sets start at questions 9, 25 and 41).
const ndPlan = (cat, onTest, peCaps) => ({ len: 48, mix: { ps: 16, ls: 16, es: 16 }, cat, onTest,
  quota: [coF(5, 8, ctSet('ps')), coF(5, 24, ctSet('ls')), coF(5, 40, ctSet('es'))],
  cap: ['ps', 'ls', 'es'].flatMap(c => [{ n: 5, test: ctSet(c) }, { n: 11, test: ctOne(c) }]).concat(peCaps) });
const sciND = {
  short: 'ND A+ Science', test: 'ND A+ Science practice', minutes: 0, slack: 0, nonMC: .3, sciCalc: true,
  grades: { 4: { ...ndPlan(nd4Cat, nd4On, ndPeCaps(ND4PE, 2)), timeNote: 'no timer, like the real test: in 2025 North Dakota fourth graders took about 81 minutes on average' },
    8: { ...ndPlan(ct8Cat, ct8On, ndPeCaps(ND8PE, 1)), timeNote: 'no timer, like the real test: in 2025 North Dakota eighth graders took about 66 minutes on average',
      sciRef: { formulas: [], note: 'A periodic table like the one the real Grade 8 test shows on questions that need it. Practice finding an element and reading its box.' } } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ const e = +g === 8; return `Built like North Dakota's Grade ${g} ND A+ Science test: 48 questions, split evenly among physical science, life science, and Earth and space science (16 each; North Dakota's blueprint gives each science 28 to 38 percent of the test). ${e ? 'Like the real test, it draws on all of the middle school science standards, and almost every stand-alone question is on a different standard' : 'Like the real test, it covers the grade 3 and grade 4 standards on North Dakota\'s blueprint, with no more than two stand-alone questions on any one standard'}. There is no timer and a calculator is on every question${e ? ', with a periodic table to open' : ''}, as on the real test. North Dakota does not publish which kinds of questions its science test uses or whether they come in groups, so that part is Owlmark's choice: each science has 11 stand-alone questions and one set of 5 questions about an investigation.`; },
  lenNote: 'The real test has 48 questions.',
  scoreNote: 'Every question on this practice test is worth 1 point. North Dakota does not publish the points for its science questions.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official ND A+ scores and do not predict a performance level. Owlmark is not affiliated with the North Dakota Department of Public Instruction.'
};
if (ST) { const baseND = ST.profile;
  ST.profile = (state, subject, grade) => subject === 'sci' && state === 'ND' && sciND.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'ND', name: 'North Dakota', grade, ...sciND, ...sciND.grades[grade], extra: +grade === 4 ? kyX(4) : [], grades: undefined } : baseND(state, subject, grade); }
/* Ohio: Ohio's State Tests in Science, grades 5 and 8.
   Sources (read 2026-12-25):
   - ODEW, "Testing Times for Ohio's State Tests" (education.ohio.gov): science grades 5 and 8 = Part 1 75 minutes + Part 2
     75 minutes, 150 minutes in all.
   - ODEW, Spring 2026 Statistical Summary and Spring 2026 Subscale Ranges: maximum raw score grade 5 = 56 (Earth Science
     17, Life Science 20, Physical Science 19), grade 8 = 55 (Earth 21, Life 17, Physical 17). Spring 2025: 54 (16, 19,
     19) and 56 (23, 17, 16). Ohio publishes points, not the number of questions.
   - ODEW, "Test Blueprints" and "Test Specifications" explainers (updated 2026): science uses Cognitive Demand, with
     about 17-21 points recalling, 6-11 demonstrating, 6-11 designing solutions and 28-32 interpreting and communicating.
     The grade blueprints and item specifications sit on the test portal, which cannot be read from here.
   - ODEW, Ohio's Learning Standards for Science (2018) and the Extended Standards document (statement texts): grade 5 =
     5.ESS.1 solar system, 5.ESS.2 the Sun is one of many stars, 5.ESS.3 cycles and patterns of Earth and Sun, 5.LS.1 roles
     in an ecosystem, 5.LS.2 energy in organisms, 5.PS.1 mass, force and motion, 5.PS.2 light and sound; grade 8 = 8.ESS.1
     Earth's interior and seismic waves, 8.ESS.2 plate tectonics, 8.ESS.3 constructive and destructive processes, 8.ESS.4
     the geologic record, 8.LS.1 diversity of species, evolution and the fossil record, 8.LS.2 reproduction, 8.LS.3
     inherited traits, 8.PS.1 forces from fields, 8.PS.2 forces and motion.
   - From Nick's OH OST folder (test portal downloads): the Spring 2026 released-item crosswalk (released science items sit
     at online positions up to 49 in grade 5 and 47 in grade 8, field-test items included, and every one is coded to that
     grade's statements, so each test covers its own grade only); the online practice site guidance (text to speech on
     by default; some items use simulations); the grade 5 and grade 8 science practice tests (26-27 questions; read for
     question types only: many two-part questions, select-two, click-in-a-table, a few typed answers and simulations;
     no calculator on the toolbar).
   BUILD: 44 questions worth the spring 2026 points. Two-point questions (two-part questions and a few drag questions)
   make up the difference: grade 5 = 32 one-point + 12 two-point = 56; grade 8 = 33 + 11 = 55. The number of questions
   is Owlmark's estimate and the test page says so. Each Ohio statement lists the bank codes that teach the same idea;
   questions written for Ohio carry the statement code itself (flag oh: items/s5-oh.js, items/s8-oh.js). North
   Carolina's speed-and-position questions (PS.5.2.2) fit 5.PS.1 and are used here too. */
const OH = {
  5: { '5.ESS.1': /^(SC\.5\.E\.5\.3|3\.9B)$/, '5.ESS.2': /^(5-ESS1-1|SC\.5\.E\.5\.1)$/, '5.ESS.3': /^(5-ESS1-2|5\.9A|4\.9A)$/,
    '5.LS.1': /^(5\.12A|4\.12B|3\.12B|5-LS2-1)$/, '5.LS.2': /^(5-PS3-1|5-LS1-1)$/, '5.PS.1': /^(5\.7[AB]|3\.7A|PS\.5\.2\.2)$/, '5.PS.2': /^5\.8C$/ },
  8: { '8.ESS.1': /^OWLM\.INTERIOR$/, '8.ESS.2': /^MS-ESS2-3$/, '8.ESS.3': /^MS-ESS2-2$/, '8.ESS.4': /^MS-ESS1-4$/, '8.LS.1': /^MS-LS4-[12346]$/, '8.LS.2': /^(MS-LS3-2|OWLM\.DIVIDE)$/, '8.LS.3': /^(MS-LS3-1|8\.MS-LS3-4\(MA\))$/,
    '8.PS.1': /^(MS-PS2-[345]|S8P5\.b)$/, '8.PS.2': /^MS-PS2-[12]$/ } };
const OHOBJ = window.OWL_MEMO(), ohObj = (it, g) => { if (OHOBJ[it.id] === undefined){ const c = gaCode(it) || ''; let o = it.oh ? (c[0] === String(g) ? c : '') : Object.keys(OH[g]).find(k => OH[g][k].test(c)) || '';
    if (!o && g === 5 && c === 'SC.5.P.10.1' && /\b(sound|pitch|vibrat)/i.test(ctText(it))) o = '5.PS.2'; OHOBJ[it.id] = o; } return OHOBJ[it.id]; };
const ohSci = o => ({ E: 'es', L: 'ls', P: 'ps' })[((o || '').split('.')[1] || '')[0]];
const ohCat = g => it => ohSci(ohObj(it, g)) || sci3Own(it);
const ohOn = g => it => !it.psg && !it.ma && !it.nos && !it.fl && !it.ms && !it.mo && ['mc', 'ebsr', 'multi', 'drag', 'drop', 'match', 'hot'].includes(it.type) && !!ohObj(it, g)
  && (!!it.oh || !!it.nc || !/\b(Texas|Florida|Georgia|Mississippi|Missouri|Massachusetts|Maryland)\b/.test(ctText(it)));
const ohPts = (c, two) => it => it.cat === c && ((it.points || 1) > 1) === two;
// one = one-point questions per science, two = two-point questions per science, max = most questions per statement.
const ohPlan = (g, one, two, max) => { const S = ['es', 'ls', 'ps'], len = S.reduce((n, c) => n + one[c] + two[c], 0), quota = [];
  S.forEach((c, i) => { for (let k = 1; k <= two[c]; k++) quota.push(coF(k, Math.round((k - .85 + i / 3) * len / two[c]), ohPts(c, true))); });
  // Ohio's practice tests have simulation items, so every full test here gets two of Owlmark's simulation questions (items/s5-oh.js, s8-oh.js).
  const ohSim = it => !!it.oh && !!it.fig && it.fig.k === 'sim'; quota.push({ ...coF(1, 5, ohSim), inMix: true }, { ...coF(2, 14, ohSim), inMix: true });
  quota.sort((a, b) => a.from - b.from);
  return { len, mix: Object.fromEntries(S.map(c => [c, one[c] + two[c]])), cat: ohCat(g), onTest: ohOn(g), quota,
    cap: S.flatMap(c => [{ n: two[c], test: ohPts(c, true) }, { n: one[c], test: ohPts(c, false) }]).concat(Object.entries(max).map(([o, n]) => ({ n, test: it => ohObj(it, g) === o }))) }; };
const sciOH = {
  short: 'OST Science', test: 'Ohio\'s State Test science practice', minutes: 150, slack: 0, nonMC: .35,
  timeNote: '150 minutes: the real test has two parts of 75 minutes each',
  grades: { 5: { ...ohPlan(5, { es: 9, ls: 12, ps: 11 }, { es: 4, ls: 4, ps: 4 }, { '5.ESS.1': 5, '5.ESS.2': 5, '5.ESS.3': 6, '5.LS.1': 11, '5.LS.2': 7, '5.PS.1': 8, '5.PS.2': 8 }),
      lenNote: 'Ohio publishes the points on its test, not the number of questions. This practice test has 44 questions worth 56 points, the points of the spring 2026 test.' },
    8: { ...ohPlan(8, { es: 13, ls: 11, ps: 9 }, { es: 4, ls: 3, ps: 4 }, { '8.ESS.1': 5, '8.ESS.2': 6, '8.ESS.3': 5, '8.ESS.4': 5, '8.LS.1': 6, '8.LS.2': 5, '8.LS.3': 6, '8.PS.1': 7, '8.PS.2': 7 }),
      lenNote: 'Ohio publishes the points on its test, not the number of questions. This practice test has 44 questions worth 55 points, the points of the spring 2026 test.' } },
  cats: { es: 'Earth and Space Science', ls: 'Life Science', ps: 'Physical Science' },
  about(g){ const e = +g === 8; return `Built like Ohio's Grade ${g} Science test. The points match Ohio's spring 2026 test: ${e ? '55 points, with 21 for Earth and space science, 17 for life science and 17 for physical science' : '56 points, with 17 for Earth and space science, 20 for life science and 19 for physical science'}. Every question is on Ohio's own Grade ${g} science standards: ${e ? 'Earth\'s interior and seismic waves, plate tectonics, how Earth\'s surface is built up and worn down, the rock and fossil record, how species change over time, reproduction, inherited traits, and forces, including forces from magnetic, electric and gravitational fields' : 'the solar system, the Sun and other stars, day and night, shadows and seasons, the roles of living things in an ecosystem, how energy moves through living things, force, mass and speed, and light and sound'}. Like Ohio's practice test, it has many two-part questions, choose-two questions and questions that use a table or a model. Ohio does not publish how many questions its test has, so the 44 questions here are Owlmark's estimate. Some real questions use an on-screen simulation. Every full practice test here has at least two questions with a simulation too: your child chooses the settings, runs each trial and fills in the data table.`; },
  scoreNote: 'Ohio\'s test has more points than questions, so some questions are worth more than 1 point. Here two-part questions and a few drag-and-drop questions are worth 2 points, and the rest are worth 1.',
  tips: {
    es: 'Look at the sky or the ground together. Ask "What pattern do you see, and what evidence explains it?" about shadows, seasons, rock layers or a map of earthquakes.',
    ls: 'Pick one plant or animal and ask "Where does its energy come from? Which traits did it get from its parents, and how do they help it survive?"',
    ps: 'Push or roll things at home and change one thing at a time, such as the mass or the push. Ask "What changed in the motion, and why?"' },
  note: 'Practice scores show strengths and next steps. They are not official Ohio\'s State Tests scores and do not predict a performance level. Owlmark is not affiliated with the Ohio Department of Education and Workforce.'
};
if (ST) { const baseOH = ST.profile;
  ST.profile = (state, subject, grade) => subject === 'sci' && state === 'OH' && sciOH.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'OH', name: 'Ohio', grade, ...sciOH, ...sciOH.grades[grade], extra: [], grades: undefined } : baseOH(state, subject, grade); }
/* Oklahoma: Oklahoma School Testing Program (OSTP) Science, grades 5 and 8.
   Sources (read 2026-12-25; Nick's Oklahoma files, published by the Oklahoma State Department of Education):
   - OSTP Test Blueprint, Science Grade 5 and Grade 8 (revised 23-24): each test has 15 clusters. A cluster is a
     common stimulus with three multiple-choice items, or two multiple-choice items and one technology-enhanced item.
     Some clusters are all multiple choice. Each cluster aligns to a single standard. Grade 5: Physical Sciences
     27-33% (5.PS1.1 to 5.PS1.4), Life Sciences 27-33% (5.LS1.1, 5.LS2.1, 5.LS2.2 and 5.PS3.1), Earth and Space Sciences
     33-40% (5.ESS1.1, 5.ESS1.2, 5.ESS2.1, 5.ESS2.2, 5.ESS3.1 and 5.PS2.1). Grade 8: Physical Sciences 33-40% (8.PS2.1 to
     8.PS2.5, 8.PS4.1, 8.PS4.3), Life Sciences 40-46% (8.LS1.4, 8.LS1.5, 8.LS3.1, 8.LS3.2, 8.LS4.1 to 8.LS4.6), Earth and
     Space Sciences 21-27% (8.ESS1.1 to 8.ESS1.3).
   - Test Administration Manuals, grades 3-5 and 6-8 (2026): two sections; grade 5 about 45 to 55 minutes each
     (suggested maximum 250 minutes in all), grade 8 about 50 to 60 minutes each (suggested maximum 270).
   - OSTP Calculator Policy and the grade 8 Parent, Student, and Teacher Guide: no calculator in grade 5 science
     (accommodation only); a scientific calculator in grade 8 science.
   BUILD: 15 clusters of 3 questions = 45 questions, each worth 1 point. Grade 5 = 4 physical, 5 life, 6 Earth and
   space clusters (27%, 33%, 40%); grade 8 = 5 physical, 6 life, 4 Earth and space (33%, 40%, 27%). A cluster is one
   of Owlmark's investigation sets cut to three questions (okKept: two multiple-choice questions and one
   technology-style question), or a three-question cluster written for Oklahoma (flag ok: items/s5-ok.js,
   items/s8-ok.js). OKSET[grade] = set -> Oklahoma standard. One cluster per standard, except where a science has
   more slots than standards (5.LS2.1 and 8.ESS1.1 can have two). */
const OKSET = {
  5: { mdcup: '5.PS1.1', mdsugar: '5.PS1.2', mdbottle: '5.PS1.2', mdspoon: '5.PS1.3', ok5solids: '5.PS1.3', mdpowder: '5.PS1.4',
    mdradish: '5.LS1.1', mdduck: '5.LS1.1', mdlog: '5.LS2.1', mdjar: '5.LS2.1', mdworm: '5.LS2.1', ok5pond: '5.LS2.2', ok5dry: '5.LS2.2', mdowl: '5.PS3.1', ok5lunch: '5.PS3.1',
    mdnight: '5.ESS1.1', mdshadow: '5.ESS1.2', mdstars: '5.ESS1.2', mdmount: '5.ESS2.1', mdwater: '5.ESS2.2', mdgarden: '5.ESS3.1', ok5water: '5.ESS3.1', ok5plumb: '5.PS2.1',
    mdlamps: '5.ESS1.1', mdnoon: '5.ESS1.2', mdlake: '5.ESS2.1', mdcreek: '5.ESS2.1', mdlakes: '5.ESS2.2', mdsalt: '5.ESS3.1', mdtoss: '5.PS2.1', mdcurds: '5.PS1.4', mdsorter: '5.PS1.3', mdhummer: '5.PS3.1', mddung: '5.LS2.1',
    mdmoss: '5.LS1.1', mdmush: '5.LS2.1', mdsalmon: '5.LS2.1', mdmussel: '5.LS2.2', mdsmell: '5.PS1.1', mdsand: '5.PS1.1', mdbutter: '5.PS1.2', mdplaster: '5.PS1.4', mdorange: '5.PS2.1', mdsun: '5.ESS1.1', mdcups: '5.ESS2.2' },
  8: { g8bumper: '8.PS2.1', g8carts: '8.PS2.2', g8coil: '8.PS2.3', ok8rover: '8.PS2.4', g8pull: '8.PS2.4', ok8clip: '8.PS2.5', g8charge: '8.PS2.5', g8rope: '8.PS4.1', g8signal: '8.PS4.3',
    g6squash: '8.LS1.4', ok8sunflower: '8.LS1.5', g8petal: '8.LS3.1', ok8bud: '8.LS3.2', g8horses: '8.LS4.1', g8limbs: '8.LS4.2', ok8embryo: '8.LS4.3', g8snails: '8.LS4.4', g8resist: '8.LS4.4', g8breed: '8.LS4.5',
    g8lamp: '8.ESS1.1', ok8eclipse: '8.ESS1.1', ok8season: '8.ESS1.1', g8season: '8.ESS1.1', g8skate: '8.PS2.1', g8wagon: '8.PS2.2', g8maglev: '8.PS2.3', g8rise: '8.ESS1.1', g8tilt: '8.ESS1.1', g8hidden: '8.ESS1.2', g8comet: '8.ESS1.2', g8field: '8.ESS1.3', g8four: '8.ESS1.3',
    g8embryo: '8.LS4.3', g8tusk: '8.LS4.4', g8siam: '8.LS3.1', g8whale: '8.LS4.2', ok8string: '8.ESS1.2', g8moons: '8.ESS1.2', g8planets: '8.ESS1.3',
    g8huddle: '8.LS1.4', g8twig: '8.LS1.5', g8banana: '8.LS3.2', g8trilo: '8.LS4.1', g8aster: '8.PS2.4', g8compass: '8.PS2.5', g8tank: '8.PS4.1', // this line: s8n.js
    g8filter: '8.PS2.2', g8berry: '8.LS3.2', g8mammal: '8.LS4.1', g8fork: '8.PS4.1' } }; // the last line: s-sets9.js
// Oklahoma reports 5.PS3.1 with Life Sciences and 5.PS2.1 with Earth and Space Sciences.
const okSci = s => s === '5.PS3.1' ? 'ls' : s === '5.PS2.1' ? 'es' : ({ P: 'ps', L: 'ls', E: 'es' })[((s || '').split('.')[1] || '')[0]];
const okStd = g => it => (it.psg && OKSET[g][psgKey(it)]) || '';
// The three questions a cluster keeps: two multiple-choice questions and one technology-style question, taking the
// questions written to the cluster's own standard first.
const OKQ = window.OWL_MEMO(), okKept = (it, g) => { const k = psgKey(it); if (!OKQ[k]){ const all = noPool(window.OWL_BANK['S' + g].items).filter(x => x.psg && psgKey(x) === k && x.type !== 'write');
    const code = (g === 5 ? '5-' : 'MS-') + OKSET[g][k].slice(2).replace('.', '-'), pref = all.filter(x => gaCode(x) === code).concat(all.filter(x => gaCode(x) !== code));
    const mcs = pref.filter(x => x.type === 'mc'), tei = pref.filter(x => x.type !== 'mc'), pick = [mcs[0], tei[0], mcs[1]].filter(Boolean);
    for (const x of pref) if (pick.length < 3 && !pick.includes(x)) pick.push(x);
    OKQ[k] = new Set(pick.map(x => x.id)); } return OKQ[k].has(it.id); };
const okOn = g => it => !!okStd(g)(it) && it.type !== 'write' && okKept(it, g);
// order = the science of each of the 15 clusters; two = the standards that may have two clusters on one test.
const okPlan = (g, order, two) => { const quota = [], n = {}; order.forEach((c, i) => { n[c] = (n[c] || 0) + 3; quota.push(coF(n[c], i * 3, ctSet(c))); });
  const stds = [...new Set(Object.values(OKSET[g]))];
  return { len: order.length * 3, mix: n, quota, cat: it => okSci(okStd(g)(it)) || sci3Own(it), onTest: okOn(g),
    cap: Object.entries(n).map(([c, k]) => ({ n: k, test: ctSet(c) })).concat(stds.map(s => ({ n: two.includes(s) ? 6 : 3, test: it => okStd(g)(it) === s }))) }; };
const sciOK = {
  short: 'OSTP Science', test: 'Oklahoma OSTP Science practice', minutes: 0, slack: 0,
  grades: {
    5: { ...okPlan(5, ['es', 'ps', 'ls', 'es', 'ls', 'ps', 'es', 'ls', 'es', 'ps', 'ls', 'es', 'ps', 'ls', 'es'], ['5.LS2.1']),
      timeNote: 'no timer, like the real test: Oklahoma plans about 45 to 55 minutes for each of the two sections',
      lenNote: 'The real test is given in two sections. To practice the same way, stop after question 24 and finish on another day.' },
    8: { ...okPlan(8, ['ls', 'ps', 'es', 'ls', 'ps', 'ls', 'es', 'ps', 'ls', 'ps', 'es', 'ls', 'ps', 'ls', 'es'], ['8.ESS1.1']), sciCalc: 'sci',
      timeNote: 'no timer, like the real test: Oklahoma plans about 50 to 60 minutes for each of the two sections',
      lenNote: 'The real test is given in two sections. To practice the same way, stop after question 24 and finish on another day.' } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  about(g){ const e = +g === 8; return `Built like Oklahoma's Grade ${g} science test in the Oklahoma School Testing Program. The real test has 15 clusters. Each cluster gives a short reading with a table, a model or data, and asks three questions about it: three multiple-choice questions, or two multiple-choice questions and one technology-style question. This practice test is built the same way: 15 clusters and 45 questions, with ${e ? '5 physical science, 6 life science and 4 Earth and space science clusters' : '4 physical science, 5 life science and 6 Earth and space science clusters'}, which is inside the share Oklahoma gives each science. Each cluster is on one of Oklahoma's Grade ${g} standards, such as ${e ? 'forces and collisions, gravity, magnetic fields, waves, reproduction, genes and growth, the fossil record, natural selection, and the Earth, Sun and Moon system' : 'the particles of matter, mixing substances, what plants need, how matter moves in an ecosystem, the Sun and other stars, shadows, Earth\'s water, and protecting resources'}. ${e ? 'A scientific calculator is there to use, as on the real test.' : 'There is no calculator, as on the real test.'}`; },
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Try a small test at home and change one thing at a time, such as how far a magnet is from a paper clip. Ask "What did we change? What stayed the same? What is the evidence?"',
    ls: 'Pick one plant or animal and ask "Where does it get its energy and materials? What would happen to it if one part of its home changed?"',
    es: 'Watch the sky for a month. Track shadows, the shape of the Moon or the time of sunset, and ask "What pattern do you see, and what causes it?"' },
  note: 'Practice scores show strengths and next steps. They are not official OSTP scores and do not predict a performance level. Owlmark is not affiliated with the Oklahoma State Department of Education.'
};
if (ST) { const baseOK = ST.profile;
  ST.profile = (state, subject, grade) => subject === 'sci' && state === 'OK' && sciOK.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'OK', name: 'Oklahoma', grade, ...sciOK, ...sciOK.grades[grade], extra: [], grades: undefined } : baseOK(state, subject, grade); }
/* Oregon: Oregon Statewide Assessment System (OSAS) Science, grades 5 and 8.
   Sources (oregon.gov/ode, read 2026-12-25):
   - "Oregon Science Assessment Blueprint Summary" (2022 Oregon Science Standards, which are the NGSS): grade 5 = 4
     clusters and 14 stand-alone items that count; grade 8 = 5 clusters and 13 stand-alone items; in each grade every
     science (physical, life, Earth) has 1 to 2 clusters and 4 to 5 stand-alone items; each cluster on a test comes from
     a different disciplinary core idea; no more than two stand-alone items come from the same core idea; no more than
     one cluster or stand-alone item comes from the same performance expectation; one cluster or five stand-alone
     field-test items are added; all items appear in random order.
   - "OSAS Science Test Overview" for parents and the OSAS Science Educator Guide: computer adaptive; not timed; about
     75 to 85 minutes in grades 5 and 8; multiple choice, multiple select, simulations and other item types.
   - Grade 5 and Grade 8 Item Specifications (2022 standards): the grade 5 document covers the performance expectations
     of grades 3, 4 and 5; the grade 8 document covers the middle school expectations.
   - Oregon Accessibility Manual, 2026-27: a calculator is an embedded universal tool on the Science test "regardless
     of whether the item requires calculation" (the type is not named); a periodic table is embedded for grade 8 and
     high school.
   NOT published: how many questions a cluster has.
   BUILD: the same question pools as Idaho, Hawaii, Montana and New Hampshire (ct5On / ct8On, ct8PeCaps) with Oregon's
   numbers and core-idea rules (orDci). Grade 5 = 14 stand-alone questions + 4 sets of 5 = 34 questions (physical 4 + two sets, life 5 + one set,
   Earth 5 + one set). Grade 8 = 13 stand-alone + 5 sets of 5 = 38 questions (physical 4 + two sets, life 4 + two
   sets, Earth 5 + one set). */
const orPlan = (sets, solo) => { const n = {}, quota = sets.map(([c, from]) => (n[c] = (n[c] || 0) + 5, coF(n[c], from, ctSet(c)))), mix = {};
  for (const c of ['ps', 'ls', 'es']) mix[c] = (n[c] || 0) + solo[c];
  return { len: mix.ps + mix.ls + mix.es, mix, quota, setCaps: ['ps', 'ls', 'es'].flatMap(c => [{ n: n[c] || 0, test: ctSet(c) }, { n: solo[c], test: ctOne(c) }]) }; };
// At most two stand-alone questions and one set from the same core idea (Oregon's blueprint rules).
const orDci = (dci, setDci) => CTDCI.flatMap(d => [{ n: 2, test: it => !it.psg && dci(it) === d }, { n: 5, test: it => !!it.psg && setDci(it) === d }]).concat([{ n: 3, test: it => it.type === 'ebsr' && !it.psg }]);
const or5 = orPlan([['ps', 3], ['ls', 12], ['es', 21], ['ps', 29]], { ps: 4, ls: 5, es: 5 });
const or8 = orPlan([['ps', 3], ['ls', 11], ['es', 18], ['ps', 26], ['ls', 33]], { ps: 4, ls: 4, es: 5 });
const sciOR = {
  short: 'OSAS Science', test: 'Oregon OSAS Science practice', minutes: 0, slack: 0, nonMC: .35, sciCalc: true,
  timeNote: 'no timer, like the real test: most students take about 75 to 85 minutes',
  grades: { 5: { len: or5.len, mix: or5.mix, quota: or5.quota, cat: ct5Cat, onTest: ct5On, cap: or5.setCaps.concat(orDci(ct5Dci, it => CT5SET[psgKey(it)])),
      lenNote: 'The real test has 14 stand-alone questions and 4 clusters that count. This practice test has 14 stand-alone questions and 4 sets of 5 questions, 34 in all.' },
    8: { len: or8.len, mix: or8.mix, quota: or8.quota, cat: ct8Cat, onTest: ct8On, cap: or8.setCaps.concat(orDci(ct8Dci, ct8SetDci)).concat(ct8PeCaps),
      lenNote: 'The real test has 13 stand-alone questions and 5 clusters that count. This practice test has 13 stand-alone questions and 5 sets of 5 questions, 38 in all.',
      sciRef: { formulas: [], note: 'A periodic table like the one students can open on the real Grade 8 test. Practice finding an element and reading its box.' } } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ const e = +g === 8; return `Built like Oregon's Grade ${g} science test (OSAS Science): ${e ? '13 stand-alone questions and 5 clusters' : '14 stand-alone questions and 4 clusters'}, the same numbers as Oregon's blueprint, with 4 or 5 stand-alone questions and 1 or 2 clusters for each of physical science, life science, and Earth and space science. A cluster here is a short account of an investigation or a real-world event with data and 5 questions. Oregon does not publish how many questions a cluster has. Like the real test, it draws on ${e ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}, every cluster is about a different big idea, and a calculator is on every question${e ? ', with a periodic table to open' : ''}. The real test is adaptive, which means the computer chooses each next question from how the student is doing. This practice test has a fixed set of questions. Every full practice test here has at least one cluster with an on-screen simulation: your child chooses the settings, runs each trial and fills in the data table. The other clusters give the data in finished tables.`; },
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official OSAS scores and do not predict an achievement level. Owlmark is not affiliated with the Oregon Department of Education.'
};
if (ST) { const baseOR = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'OR' && sciOR.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'OR', name: 'Oregon', grade, ...sciOR, ...sciOR.grades[grade], extra: [], grades: undefined } : baseOR(state, subject, grade); }
/* Pennsylvania: PSSA Science, grades 5 and 8 (STEELS standards).
   Sources (read 2026-12-25, pa.gov):
   - "PSSA Science Test Design" (2025): two sections; the core of both grades = 39 autoscored items worth 1 point
     (multiple choice and technology-enhanced) + 3 open-ended items worth 3 points = 42 items, 48 points; field-test
     items are added (grade 5: 7 autoscored + 1 open-ended, grade 8: 9 + 1); a section takes about 41 minutes in grade 5
     and 44 in grade 8; scenario sets may be used; four reporting categories, each 20 to 30 percent of the core (6 to 14
     items, 10 to 14 points): Life Sciences and Environmental Literacy and Sustainability, Physical Sciences, Earth and
     Space Sciences, Technology and Engineering. The counts of standards per category show that grade 5 covers the
     grades 3 to 5 band and grade 8 the grades 6 to 8 band.
   - 2025 PSSA Science Item and Scoring Samplers, grades 5 and 8 (structure only): multiple choice with four choices
     (1 point) and open-ended items with parts A to C (0 to 3 points); online tools include a calculator (type not
     named); no time limit, about 1 minute per multiple-choice item and 5 per open-ended item.
   - K-12 STEELS Standards (2023): the science standards (3.1 life, 3.2 physical, 3.3 Earth and space) follow the same
     performance expectations as the other states built here; 3.4 = Environmental Literacy and Sustainability; 3.5 =
     Technology and Engineering.
   NOT found: a reference sheet or periodic table; how many items of a section sit in scenario sets.
   BUILD: 42 questions = 39 one-point questions + 3 written answers. Each science = 5 stand-alone questions + one
   investigation set that keeps 4 one-point questions and its written answer (the NJ_W sets). The life category has two
   of its stand-alone questions from Pennsylvania's environment standards. Technology and engineering = 8 stand-alone
   questions from items/s5-pa.js or s8-pa.js (one per standard) + one design set that keeps 4 one-point questions.
   Order: physical set at question 4, design set at 16, life set at 24, Earth set at 34. */
const PA_TE = { 5: new Set(['cooler', 'bumper', 'bridge', 'mdalarm']), 8: new Set(['m8bat', 'm8radio', 'm8trike', 'm8bridge']) };
const PAQ = window.OWL_MEMO();
// A set keeps four one-point questions: its first multiple-choice question, its first choose-more-than-one question,
// its first other question type, then the next ones in order.
const paKept = (it, g) => { const k = g + ' ' + psgKey(it); if (!PAQ[k]){ const all = noPool(((window.OWL_BANK['S' + g] || {}).items || [])).filter(x => x.psg && psgKey(x) === psgKey(it) && x.type !== 'write' && (x.points || 1) === 1);
    const keep = new Set(), add = x => { if (x && keep.size < 4) keep.add(x.id); };
    add(all.find(x => x.type === 'mc')); add(all.find(x => x.type === 'multi')); add(all.find(x => x.type !== 'mc' && x.type !== 'multi')); all.forEach(add); PAQ[k] = keep; }
  return PAQ[k].has(it.id); };
const paTE = it => /^3\.5\./.test(gaCode(it) || ''), paEL = it => !!it.pa && !paTE(it);
const paCat = (g, cat) => it => it.pa ? (paTE(it) ? 'te' : 'ls') : it.psg && PA_TE[g].has(psgKey(it)) ? 'te' : cat(it);
const paOn = (g, sets, solo) => it => it.pa ? true : !it.psg ? solo(it) : PA_TE[g].has(psgKey(it)) ? it.type !== 'write' && paKept(it, g) : NJ_W.has(psgKey(it)) && sets(it) && (it.type === 'write' || paKept(it, g));
const PA_LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').concat('ABCDEFGHIJKL'.split('').map(c => c + c));
const paPlan = (g, dci, more) => ({ len: 42, mix: { ps: 10, ls: 10, es: 10, te: 12 },
  quota: [coF(5, 3, ctSet('ps')), coF(1, 10, paEL), coF(4, 15, ctSet('te')), coF(2, 19, paEL), coF(5, 23, ctSet('ls')), coF(5, 33, ctSet('es'))],
  cap: ['ps', 'ls', 'es'].flatMap(c => [{ n: 5, test: ctSet(c) }, { n: 5, test: ctOne(c) }]).concat([{ n: 4, test: ctSet('te') }, { n: 8, test: ctOne('te') }, { n: 2, test: paEL }])
    .concat(['3.4.', '3.5.'].flatMap(p => PA_LET.map(l => ({ n: 1, test: it => !!it.pa && gaCode(it) === p + (g === 5 ? '3-5.' : '6-8.') + l }))))
    .concat(CTDCI.map(d => ({ n: 2, test: it => !it.psg && !it.pa && dci(it) === d }))).concat(more || []) });
// Grade 5: at most one stand-alone science question per standard code (grade 8 has the same rule in ct8PeCaps). The
// codes are read from the bank when the test is built.
const PAC = window.OWL_MEMO(), paCodeCaps = g => PAC[g] || (PAC[g] = +g !== 5 ? [] : [...new Set(window.OWL_BANK.S5.items.filter(x => !x.psg && !x.pa).map(x => gaCode(x) || ''))].filter(Boolean).map(c => ({ n: 1, test: it => !it.psg && !it.pa && gaCode(it) === c })));
const sciPA = {
  short: 'PSSA Science', test: 'PSSA Science practice', minutes: 0, slack: 0, writeN: 3, sciCalc: true,
  grades: {
    5: { ...paPlan(5, ct5Dci), cat: paCat(5, ct5Cat), onTest: paOn(5, it => !!CT5SET[psgKey(it)] && !it.ma, ct5On),
      timeNote: 'no timer, like the real test: Pennsylvania estimates about 41 minutes for each of its two sections',
      lenNote: 'The real test has two sections and adds 8 tryout questions that do not count, so students see 50 questions. To practice in two sections, stop after question 21.' },
    8: { ...paPlan(8, ct8Dci, ct8PeCaps.map(c => ({ n: 1, test: it => !it.psg && c.test(it) }))), cat: paCat(8, ct8Cat), onTest: paOn(8, it => !!ct8SetDci(it), ct8On),
      timeNote: 'no timer, like the real test: Pennsylvania estimates about 44 minutes for each of its two sections',
      lenNote: 'The real test has two sections and adds 10 tryout questions that do not count, so students see 52 questions. To practice in two sections, stop after question 21.' } },
  cats: { ls: 'Life Sciences and Environmental Literacy and Sustainability', ps: 'Physical Sciences', es: 'Earth and Space Sciences', te: 'Technology and Engineering' },
  about(g){ const e = +g === 8; return `Built like the part of Pennsylvania's Grade ${g} science test (PSSA Science) that counts: 39 questions worth 1 point and 3 open-ended questions with written answers, 42 in all. Like the real test, it has four parts of about equal weight: life sciences with environmental literacy and sustainability, physical sciences, Earth and space sciences, and technology and engineering. The technology and engineering questions and the environment questions are written to Pennsylvania's own standards. ${e ? 'The test covers the standards of grades 6 to 8.' : 'The test covers the standards of grades 3 to 5.'} Each science has one investigation set that ends with a written answer, and the technology and engineering part has one design set. The real test is taken online with a calculator tool, and so is this one.`; },
  scoreNote: 'The 39 questions that the computer scores are worth 1 point each, like the real test. On the real test each of the three open-ended answers is worth up to 3 points, for 48 points in all.',
  writeNote: 'Pennsylvania scores each open-ended science answer from 0 to 3 points with trained scorers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of salt stirred into water. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, follow where rain would run from your street, or pick one plant or animal and ask "What does it need to live here, and how do people change this place?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"',
    te: 'Pick something to build or fix at home. List what it must do and its limits, try two ideas, and ask "What did each idea give up? What would you change after the test?"' },
  note: 'Practice scores show strengths and next steps. They are not official PSSA scores and do not predict a performance level. Owlmark is not affiliated with the Pennsylvania Department of Education.'
};
if (ST) { const basePA = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'PA' && sciPA.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'PA', name: 'Pennsylvania', grade, ...sciPA, ...sciPA.grades[grade], cap: sciPA.grades[grade].cap.concat(paCodeCaps(grade)), extra: [], grades: undefined } : basePA(state, subject, grade); }
/* Rhode Island: NGSA (Next Generation Science Assessment), grades 5 and 8.
   Sources (read 2026-12-25, ride.ri.gov):
   - RIDE's NGSA page: grades 5, 8 and 11; grade 5 covers the standards of grades 3 to 5 and grade 8 those of grades 6
     to 8; not adaptive; two sessions; a cluster starts from a real-world phenomenon and has two or more items on one
     performance expectation; the average student sees about 8 clusters and 16 stand-alone items (field test included).
   - "The Rhode Island Next Generation Science Assessment 2022-2023, Volume 2: Test Development" (technical report):
     6 clusters and 12 stand-alone items count, exactly 2 clusters and 4 stand-alone items for each of physical, life,
     and Earth and space sciences; linear-on-the-fly; given over two days; not timed (85th percentile of testing time in
     spring 2023: grade 5 about 139 minutes, grade 8 about 124).
   - 2019 Multi-State Science Assessment technical report, volume 1 (the same blueprint): four segments, one for each
     science and one field-test segment (2 clusters and 4 stand-alone items in 2019), in random order; each performance
     expectation at most once; a core idea has at most 1 cluster, 2 stand-alone items and 3 items in all.
   - RISAP Accommodations and Accessibility Features Manual 2025-26: "A Desmos calculator is available in the test
     delivery platform for any item requiring a calculator"; schools may hand out scientific calculators (four-function
     and graphing calculators are acceptable); approved periodic tables are used in grades 8 and 11.
   NOT published where readable: how many questions a cluster has; the type of the on-screen calculator.
   BUILD: the same pools and caps as New Hampshire (same blueprint), laid out in Rhode Island's segments: three parts of
   14 questions, one science each (physical, life, Earth and space). A part = 2 stand-alone questions, a set of 5,
   2 stand-alone questions, a set of 5. 42 questions. Grade 5 also allows one stand-alone question per standard code
   (paCodeCaps), like grade 8's rule of one per performance expectation. */
const riPlan = () => ['ps', 'ls', 'es'].flatMap((c, i) => [coF(2, 14 * i, ctOne(c)), coF(5, 14 * i + 2, ctSet(c)), coF(4, 14 * i + 7, ctOne(c)), coF(10, 14 * i + 9, ctSet(c))]);
const sciRI = {
  short: 'NGSA Science', test: 'Rhode Island NGSA science practice', minutes: 0, slack: 0, nonMC: .35,
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: ct5On, cap: hiCaps(ct5Dci, it => CT5SET[psgKey(it)]), sciCalc: true,
      timeNote: 'no timer, like the real test: most Rhode Island students finish the whole test within about 2 hours 20 minutes' },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: ct8On, cap: hiCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps), sciCalc: 'sci',
      timeNote: 'no timer, like the real test: most Rhode Island students finish the whole test within about 2 hours 5 minutes',
      sciRef: { formulas: [], note: 'A periodic table like the approved one students use on the real Grade 8 test. Practice finding an element and reading its box.' } } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  quota: riPlan(),
  about(g){ return `Built like Rhode Island's Grade ${g} science test (NGSA): 12 stand-alone questions and 6 clusters that count, with 4 stand-alone questions and 2 clusters each for physical sciences, life sciences, and Earth and space sciences, the same numbers as Rhode Island's blueprint. Like the real test, it comes in parts with one science each: physical sciences first, then life sciences, then Earth and space sciences (the real test mixes the order). A cluster here is a short account of an investigation or a real-world event with data and 5 questions. Rhode Island does not publish how many questions a cluster has. The test draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}, the two clusters of a science are about different big ideas, and a calculator is there for questions that need one${+g === 8 ? ', with a periodic table to open' : ''}. On this practice test the data are given in tables.`; },
  lenNote: 'The real test is given over two days and adds a tryout part that does not count, so students see about 8 clusters and 16 stand-alone questions. This practice test has three parts of 14 questions. To practice over two days, stop after question 28.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a beach or a stream bank after a storm. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official NGSA scores and do not predict an achievement level. Owlmark is not affiliated with the Rhode Island Department of Education.'
};
if (ST) { const baseRI = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'RI' && sciRI.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'RI', name: 'Rhode Island', grade, ...sciRI, ...sciRI.grades[grade], cap: sciRI.grades[grade].cap.concat(paCodeCaps(grade)), extra: [], grades: undefined } : baseRI(state, subject, grade); }
/* South Carolina: SC READY Science, grades 4 and 6 (South Carolina College- and Career-Ready Science Standards 2021).
   Sources (read 2026-12-25, ed.sc.gov):
   - "SC READY Science Grade 4 Test Blueprint 2026-27": 45 items in one section; not timed; three stimulus sets, each
     with three related items; seven field-test items are added; items by reporting category: Energy (4-PS3-1 to
     4-PS3-4) 12 to 16, Waves (4-PS4-1 to 4-PS4-3) 9 to 12, Organisms and the Environment (4-LS1-1, 4-LS1-2, 4-ESS1-1,
     4-ESS3-1) 12 to 16, Earth Processes and Features (4-ESS2-1, 4-ESS2-2, 4-ESS3-2) 9 to 12.
   - "SC READY Science Grade 6 Test Blueprint 2026-27": 48 items in one section; not timed; three stimulus sets of three
     items; seven field-test items; all machine scored; Energy and Waves (6-PS1-4, 6-PS3-3, 6-PS3-4, 6-PS4-2) 12 to 16,
     Life Science (6-LS1-1, 6-LS1-2, 6-LS1-3, 6-LS1-8) 9 to 12, History of Earth (6-ESS1-4, 6-ESS2-2, 6-ESS2-3) 9 to 12,
     Earth and the Atmosphere (6-ESS2-1, 6-ESS2-4, 6-ESS2-5, 6-ESS2-6, 6-ESS3-2) 12 to 16.
   - Item type descriptions for grades 4 and 6: every item is worth 1 point (selected response, multi-select, two-part
     evidence-based, drag and drop, hot spot, highlighting, match table, bar graph, short text, drop-down).
   - SC READY page: online on DRC INSIGHT; estimated time 90 minutes; grade 8 science is suspended.
   NOT found: a calculator rule or reference sheet for science; how many items each expectation gets.
   BUILD: every expectation gets two stand-alone questions (one in the first round, one in the second), then the
   remaining stand-alone questions fill each category to its count. Three sets keep three one-point questions each.
   Grade 4 = 36 stand-alone + 9 in sets = 45: Energy 13, Waves 10, Organisms and the Environment 12, Earth Processes
   and Features 10. Grade 6 = 39 + 9 = 48: Energy and Waves 13, Life Science 11, History of Earth 10, Earth and the
   Atmosphere 14. Grade 6 borrows the expectations our grade 6 bank lacks from the grade 8 bank (items/s-sc.js). */
const scX = g => (window.OWL_SC_SCI || {})[g] || [];
const SCPE = {
  4: { en: ['PS3-1', 'PS3-2', 'PS3-3', 'PS3-4'], wv: ['PS4-1', 'PS4-2', 'PS4-3'], oe: ['LS1-1', 'LS1-2', 'ESS1-1', 'ESS3-1'], ep: ['ESS2-1', 'ESS2-2', 'ESS3-2'] },
  6: { ew: ['PS1-4', 'PS3-3', 'PS3-4', 'PS4-2'], ls: ['LS1-1', 'LS1-2', 'LS1-3', 'LS1-8'], he: ['ESS1-4', 'ESS2-2', 'ESS2-3'], ea: ['ESS2-1', 'ESS2-4', 'ESS2-5', 'ESS2-6', 'ESS3-2'] } };
const SCSETS = {
  4: { g4marble: 'en', g4oven: 'en', g4circuit: 'en', g4tank: 'wv', g4box: 'wv', g4code: 'wv', g4celery: 'oe', g4seed: 'oe', g4pulse: 'oe', g4catch: 'oe', g4turtle: 'oe',
    g4canyon: 'oe', g4town: 'oe', g4tray: 'ep', g4ice: 'ep', g4ring: 'ep', g4shake: 'ep',
    g4crank: 'en', g4rice: 'en', g4harbor: 'wv', g4light: 'wv', g4roots: 'oe', g4feet: 'oe', g4gizzard: 'oe', g4bees: 'oe', g4shells: 'oe', g4dune: 'ep', g4coins: 'en', g4trench: 'ep', g4flood: 'ep' },
  6: { g7ice: 'ew', g6cup: 'ew', g6heat: 'ew', g6race: 'ls', g8cliff: 'he', g8canyon: 'he', g7ridge: 'he', g7quarry: 'ea', g6pans: 'ea', g6towns: 'ea', g6mix: 'ew', g6touch: 'ls', g6egg: 'ls', g6roof: 'ea', g7balloon: 'ew', g7bend: 'he', g7gauge: 'ea', g6oven: 'ew', g6scope: 'ls', g6breeze: 'ea', g7wax: 'ew', g7crystal: 'ea', g7volcano: 'ea', g8pane: 'ew', g8quiet: 'ew', g8isles: 'he', g8five: 'he', g8sands: 'ea', g8tsun: 'ea' } }; // the last fourteen: s6c.js, s7c.js, s6d.js, s7d.js and s8k.js
// The order in which the expectations come up in each round (the categories take turns).
const SCORD = { 4: ['PS3-1', 'LS1-1', 'PS4-1', 'ESS2-1', 'PS3-2', 'ESS1-1', 'PS4-2', 'ESS2-2', 'PS3-3', 'LS1-2', 'PS4-3', 'ESS3-2', 'PS3-4', 'ESS3-1'],
  6: ['PS1-4', 'LS1-1', 'ESS1-4', 'ESS2-1', 'PS3-3', 'LS1-2', 'ESS2-2', 'ESS2-4', 'PS3-4', 'LS1-3', 'ESS2-3', 'ESS2-5', 'PS4-2', 'LS1-8', 'ESS2-6', 'ESS3-2'] };
const scPe = (g, it) => { const m = /^(?:4|MS)-((?:PS|LS|ESS)\d-\d)$/.exec(gaCode(it) || ''); return m && (+g === 4) === /^4-/.test(gaCode(it)) ? m[1] : ''; };
const scCat = g => it => { if (it.psg) return SCSETS[g][psgKey(it)] || ''; const pe = scPe(g, it); return Object.keys(SCPE[g]).find(c => SCPE[g][c].includes(pe)) || ''; };
const SCQ = window.OWL_MEMO();
// A set keeps three one-point questions: its first multiple-choice question, its first choose-more-than-one question
// and its first other question type, then the next ones in order.
const scKept = (it, g) => { const k = g + ' ' + psgKey(it); if (!SCQ[k]){ const all = noPool(((window.OWL_BANK['S' + g] || {}).items || [])).concat(scX(g)).filter(x => x.psg && psgKey(x) === psgKey(it) && x.type !== 'write' && (x.points || 1) === 1);
    const keep = new Set(), add = x => { if (x && keep.size < 3) keep.add(x.id); };
    add(all.find(x => x.type === 'mc')); add(all.find(x => x.type === 'multi')); add(all.find(x => x.type !== 'mc' && x.type !== 'multi')); all.forEach(add); SCQ[k] = keep; }
  return SCQ[k].has(it.id); };
const scOn = g => it => it.psg ? !!SCSETS[g][psgKey(it)] && it.type !== 'write' && scKept(it, g) : ct1(it) && !it.ga && !it.rev && !!scCat(g)(it);
const scPlan = (g, mix, slots) => { const ord = SCORD[g], n = ord.length, h = n / 2, solo = pe => it => !it.psg && scPe(g, it) === pe, inSet = cs => it => !!it.psg && cs.includes(it.cat);
  const quota = ord.map((pe, i) => coF(1, i, solo(pe))).concat([coF(3, n, inSet(slots[0]))], ord.slice(0, h).map((pe, i) => coF(2, n + 3 + i, solo(pe))), [coF(3, n + 3 + h, inSet(slots[1]))],
    ord.slice(h).map((pe, i) => coF(2, n + 6 + h + i, solo(pe))), [coF(3, 2 * n + 6, inSet(slots[2]))]);
  return { len: Object.values(mix).reduce((a, b) => a + b, 0), mix, quota, cat: scCat(g), onTest: scOn(g),
    cap: slots.map(cs => ({ n: 3, test: inSet(cs) })).concat(ord.map(pe => ({ n: 4, test: solo(pe) }))) }; };
const sciSC = {
  short: 'SC READY Science', test: 'SC READY Science practice', minutes: 0, slack: 0,
  timeNote: 'no timer, like the real test: South Carolina estimates about 90 minutes',
  grades: {
    4: { ...scPlan(4, { en: 13, wv: 10, oe: 12, ep: 10 }, [['en', 'wv'], ['oe'], ['ep']]),
      cats: { en: 'Energy', wv: 'Waves', oe: 'Organisms and the Environment', ep: 'Earth Processes and Features' },
      lenNote: 'The real test adds 7 tryout questions that do not count, so students see 52 questions. They are left out here.' },
    6: { ...scPlan(6, { ew: 13, ls: 11, he: 10, ea: 14 }, [['ew'], ['ls', 'he'], ['ea']]),
      cats: { ew: 'Energy and Waves', ls: 'Life Science', he: 'History of Earth', ea: 'Earth and the Atmosphere' },
      lenNote: 'The real test adds 7 tryout questions that do not count, so students see 55 questions. They are left out here.' } },
  cats: { en: 'Energy', wv: 'Waves', oe: 'Organisms and the Environment', ep: 'Earth Processes and Features', ew: 'Energy and Waves', ls: 'Life Science', he: 'History of Earth', ea: 'Earth and the Atmosphere' },
  about(g){ const s = +g === 6; return `Built like South Carolina's Grade ${g} science test (SC READY Science), following the state's 2026-27 blueprint: ${s ? 48 : 45} questions worth 1 point each in one section, with three sets of three questions about an investigation or a real-world event and the rest stand-alone. The questions are spread over the blueprint's four categories in its ranges: ${s ? 'Energy and Waves 13, Life Science 11, History of Earth 10, and Earth and the Atmosphere 14' : 'Energy 13, Waves 10, Organisms and the Environment 12, and Earth Processes and Features 10'}. Like the real test, it covers grade ${g} science only, and every one of the ${s ? 16 : 14} standards on the blueprint gets at least two questions. All questions are scored by the computer, as on the real test.`; },
  scoreNote: 'Every question is worth 1 point, like the real test. A two-part question earns its point only when both parts are right.',
  tips: {
    en: 'Roll a ball slowly and then fast into a row of blocks, or feel a spoon warm up in hot water. Ask "Where did the energy come from, and where did it go?"',
    wv: 'Make waves in a tub with one finger, slow and then fast, or use a mirror to look around a corner. Ask "What path did the wave or the light take?"',
    oe: 'On a walk, pick one plant or animal and name three of its parts. Ask "What job does each part do to help it live and grow?"',
    ep: 'Look at a stream bank, a road cut or a puddle after rain. Ask "What moved the soil or rock here, and how could people protect this place?"',
    ew: 'Hold a warm cup and a cold cup, or shine a flashlight on glass, paper and foil. Ask "Where is the energy going, and what happens to the light?"',
    ls: 'Look at an onion skin or a leaf with a magnifier, or test how fast you catch a dropped ruler. Ask "Which parts are working together here?"',
    he: 'Look at layers in a road cut or a photo of a canyon. Ask "Which layer formed first, and what evidence tells you?"',
    ea: 'Keep a one-week weather log with temperature, clouds and wind. Ask "What pattern do you see, and what is driving it?"' },
  note: 'Practice scores show strengths and next steps. They are not official SC READY scores and do not predict a performance level. Owlmark is not affiliated with the South Carolina Department of Education.'
};
if (ST) { const baseSC = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'SC' && sciSC.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'SC', name: 'South Carolina', grade, ...sciSC, ...sciSC.grades[grade], extra: scX(grade), grades: undefined } : baseSC(state, subject, grade); }
/* South Dakota: South Dakota Science Assessment (SDSA), grades 5 and 8.
   Sources (read 2026-12-25, all on doe.sd.gov):
   - Assessments: Science page: grades 5, 8 and 11, covering grade spans 3-5, 6-8 and high school; completely online;
     questions drawn about equally from life, physical and Earth sciences.
   - 2024-25 Science Technical Report, Volume 2 (Test Development), blueprint tables: 6 item clusters and 12
     stand-alone items count; exactly 2 clusters and 4 stand-alone items for each of physical science, life science,
     and Earth and space science; each performance expectation at most once; a core idea has at most 1 cluster,
     2 stand-alone items and 3 items in all. Grade 5 lists all 42 expectations of grades 3-5. Grade 8 lists 52:
     MS-LS1-8, MS-LS4-3 and MS-ESS1-4 are not on it. Each student also gets one tryout cluster or four tryout
     stand-alone items. "While tests are not timed, the SDDOE published estimated testing times."
   - Volume 1 (Annual Technical Report): adaptive; not segmented since 2021, items from the three sciences come in
     random order; a test can be paused, and after a pause of more than 20 minutes earlier answers are closed.
   - Volume 5 (Test Administration): the Desmos calculator is an embedded universal tool in grades 5, 8 and 11; an
     embedded periodic table is there when an item needs one; schools may split the test into several sessions.
   NOT found in these documents: how many questions a cluster has, which type of Desmos calculator each grade gets,
   and the estimated testing times themselves.
   BUILD: the same pools and caps as New Hampshire (same blueprint numbers), with the sciences mixed: two stand-alone
   questions and then a set of 5 questions, six times; sets go life, Earth and space, physical, twice; 42 questions.
   Grade 8 leaves out questions and sets on the three expectations that are not on South Dakota's blueprint. */
const SD_NOT = /^MS-(LS1-8|LS4-3|ESS1-4)$/, SDSET = window.OWL_MEMO();
const sdSetOut = it => { const k = psgKey(it); if (SDSET[k] === undefined){ const f = ((window.OWL_BANK.S8 || {}).items || []).find(x => x.psg && psgKey(x) === k); SDSET[k] = !!f && SD_NOT.test(gaCode(f) || ''); } return SDSET[k]; };
const sd8On = it => ct8On(it) && !(it.psg ? sdSetOut(it) : SD_NOT.test(gaCode(it) || ''));
const sciSD = {
  short: 'SDSA Science', test: 'South Dakota Science Assessment practice', minutes: 0, slack: 0, nonMC: .35,
  timeNote: 'no timer, like the real test',
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: ct5On, cap: hiCaps(ct5Dci, it => CT5SET[psgKey(it)]), sciCalc: true },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: sd8On, cap: hiCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps), sciCalc: 'sci',
      sciRef: { formulas: [], note: 'A periodic table like the one students can open on the real Grade 8 test when a question needs it. Practice finding an element and reading its box.' } } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  quota: [[5, 2, 'ls'], [5, 9, 'es'], [5, 16, 'ps'], [10, 23, 'ls'], [10, 30, 'es'], [10, 37, 'ps']].map(([n, from, c]) => coF(n, from, ctSet(c))),
  about(g){ return `Built like South Dakota's Grade ${g} science test (the South Dakota Science Assessment): 12 stand-alone questions and 6 clusters that count, with 4 stand-alone questions and 2 clusters each for physical sciences, life sciences, and Earth and space sciences, the same numbers as South Dakota's blueprint. Like the real test, the three sciences are mixed through the test instead of coming in separate parts. A cluster here is a short account of an investigation or a real-world event with data and 5 questions. South Dakota does not publish how many questions a cluster has. The test draws on ${+g === 8 ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}, the two clusters of a science are about different big ideas, and a calculator is on every question${+g === 8 ? ', with a periodic table to open' : ''}. The real test is adaptive: it picks each next question from how the student is doing. On this practice test the data are given in tables.`; },
  lenNote: 'The real test has 12 stand-alone questions and 6 clusters that count, plus one tryout cluster or four tryout questions that do not count. This practice test has 12 stand-alone questions and 6 sets of 5 questions, 42 in all. Schools may split the real test into more than one sitting: to do the same, stop after question 21.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a creek bank after a storm. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official South Dakota Science Assessment scores and do not predict an achievement level. Owlmark is not affiliated with the South Dakota Department of Education.'
};
if (ST) { const baseSD = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'SD' && sciSD.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'SD', name: 'South Dakota', grade, ...sciSD, ...sciSD.grades[grade], cap: sciSD.grades[grade].cap.concat(paCodeCaps(grade)), extra: [], grades: undefined } : baseSD(state, subject, grade); }
/* Tennessee: TCAP Science, grades 3 to 8.
   Sources (read 2026-12-25, all on tn.gov):
   - TCAP Science Assessment Blueprints 2026-27, grades 3 to 8 (Grade_N_SCI_Blueprint_2026-27.pdf): 25 to 26 operational
     items in grades 3 and 4 and 39 to 40 in grades 5 to 8, plus embedded field test items. Percent of items by reporting
     category: grade 3 physical 31-40, life 23-28, Earth and space 27-36; grade 4 27-36, 23-28, 31-40; grade 5 39-44,
     22-26, 34-38; grade 6 15-18, 29-36, 51-62; grade 7 physical and life only; grade 8 44-56, 22-28, 24-33.
     Engineering standards are reported inside the three sciences. Each blueprint lists the standards of its grade.
   - Science Assessment Overviews (June 2026) for grades 3-4, 5 and 6-8: grades 3 and 4 are on paper, one subpart of 60
     minutes, stand-alone items only (multiple choice worth 1 point; multiple select worth 2 points with partial
     credit), no calculator. Grade 5 is on paper, two subparts of 45 minutes, with item clusters (several
     multiple-choice items on one stimulus), stand-alone multiple choice and multiple select, no calculator. Grades 6
     to 8 are online, two subparts of 45 minutes, with clusters, multiple choice, multiple select, two-part composite
     items worth 2 points and technology-enhanced items; a calculator is allowed (the type is in a guidance document
     we have not read).
   - Tennessee Academic Standards for Science (State Board attachment of October 28, 2022).
   Tennessee's standards are its own and sit in different grades than our banks, so each grade's questions are copies
   chosen standard by standard (items/s-tn.js, used through prof.extra) plus questions written for Tennessee
   (items/s3-tn.js to items/s8-tn.js, flag tn). Not published where we could read it: how many clusters a test has. */
const tnX = g => (window.OWL_TN_SCI || {})[g] || [];
const TNSTD = { 3: 'PS1.1 PS1.2 PS1.3 PS2.1 PS3.1 PS3.2 PS3.3 LS1.1 LS1.2 LS2.1 LS4.1 LS4.2 ESS1.1 ESS2.1 ESS2.2 ESS2.3 ESS2.4 ESS3.1',
  4: 'PS3.1 PS3.2 PS3.3 PS4.1 PS4.2 PS4.3 LS2.1 LS2.2 LS2.3 LS2.4 LS4.1 ESS1.1 ESS1.2 ESS2.1 ESS2.2 ESS2.3 ESS3.1 ESS3.2',
  5: 'PS1.1 PS1.2 PS1.3 PS2.1 PS2.2 PS2.3 PS2.4 LS1.1 LS3.1 LS3.2 LS4.1 ESS1.1 ESS1.2 ESS1.3 ESS1.4 ESS1.5 ESS1.6',
  6: 'PS3.1 PS3.2 LS2.1 LS2.2 LS2.3 LS2.4 LS2.5 LS4.1 ESS2.1 ESS2.2 ESS2.3 ESS2.4 ESS2.5 ESS2.6 ESS2.7 ESS3.1 ESS3.2 ESS3.3',
  7: 'PS1.1 PS1.2 PS1.3 PS1.4 PS3.1 PS3.2 LS1.1 LS1.2 LS1.3 LS1.4 LS1.5 LS1.6 LS1.7 LS2.1 LS3.1 LS3.2 LS3.3',
  8: 'PS1.1 PS1.2 PS2.1 PS2.2 PS2.3 PS2.4 PS2.5 PS2.6 PS4.1 PS4.2 PS4.3 LS4.1 LS4.2 LS4.3 LS4.4 LS4.5 ESS1.1 ESS2.1 ESS2.2 ESS2.3 ESS2.4 ESS3.1' };
// A question's Tennessee standard: copies carry it in tnc, questions written for Tennessee in their code.
const tnCode = (g, it) => { const c = it.tnc || (it.tn ? gaCode(it) || '' : ''); return c.slice(0, 2) === g + '.' && TNSTD[g].split(' ').includes(c.slice(2)) ? c : ''; };
const tnSci = c => ({ P: 'ps', L: 'ls', E: 'es' })[c[2]];
const TNQ = window.OWL_MEMO();
// A cluster keeps K questions: its first multiple-choice question, its first choose-more-than-one question and its
// first other question type, then the next ones in order. A set with fewer than K questions is left out.
const tnKept = (g, K, it) => { const k = g + ' ' + psgKey(it); if (!TNQ[k]){ const all = tnX(g).filter(x => x.psg && psgKey(x) === psgKey(it));
    const keep = new Set(), add = x => { if (x && keep.size < K) keep.add(x.id); };
    add(all.find(x => x.type === 'mc')); add(all.find(x => x.type === 'multi')); add(all.find(x => x.type !== 'mc' && x.type !== 'multi')); all.forEach(add); TNQ[k] = all.length >= K ? keep : new Set(); }
  return TNQ[k].has(it.id); };
// The plan: one stand-alone question on every standard of the grade, the sciences taking turns, with the clusters
// spaced between them; the rest of the test fills by the mix. At most two stand-alone questions and one cluster per
// standard.
const tnPlan = (g, mix, sets, K) => { const code = it => tnCode(g, it), cat = it => { const c = code(it); return c ? tnSci(c) : ''; };
  const all = TNSTD[g].split(' ').map(s => g + '.' + s), by = {}; all.forEach(c => (by[tnSci(c)] = by[tnSci(c)] || []).push(c));
  const ord = all.map(c => [c, (by[tnSci(c)].indexOf(c) + .5) / by[tnSci(c)].length]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  const solo = c => it => !it.psg && code(it) === c, inSet = c => it => !!it.psg && cat(it) === c, nSet = c => sets.filter(x => x === c).length;
  const quota = [], step = Math.ceil(ord.length / (sets.length + 1)), done = {}; let pos = 0, s = 0;
  ord.forEach((c, i) => { if (i && i % step === 0 && s < sets.length){ const k = sets[s++]; done[k] = (done[k] || 0) + 1; quota.push(coF(K * done[k], pos, inSet(k))); pos += K; }
    quota.push(coF(1, pos, solo(c))); pos++; });
  // A science whose share needs two stand-alone questions on every standard gets a forced second round.
  ord.filter(c => (mix[tnSci(c)] - K * nSet(tnSci(c))) / by[tnSci(c)].length >= 1.8).forEach(c => { quota.push(coF(2, pos, solo(c))); pos++; });
  return { len: Object.values(mix).reduce((a, b) => a + b, 0), mix, quota, cat,
    onTest: it => { const c = code(it); return !!c && (!it.psg || (nSet(tnSci(c)) > 0 && tnKept(g, K, it))); },
    cap: Object.keys(mix).filter(c => nSet(c)).map(c => ({ n: K * nSet(c), test: inSet(c) }))
      .concat(K ? ord.map(c => ({ n: K, test: it => !!it.psg && code(it) === c })) : [], ord.map(c => ({ n: 2, test: solo(c) }))) }; };
const TN_PT = { formulas: [], note: 'A periodic table for the questions that need one. Practice finding an element and reading its box.' };
const TN_S1 = 'Multiple-choice questions are worth 1 point. Questions that ask for more than one answer are worth 2 points, with 1 point for a partly right answer, like the real test.';
const TN_S2 = TN_S1 + ' Two-part questions are worth 2 points, and a right Part A alone earns 1 point. On this practice test a table with three or more rows to fill in is also worth 2 points.';
const TN_L1 = 'The real test has 25 to 26 questions that count plus a few tryout questions that do not count, so students see 30 to 31 questions. The tryout questions are left out here.';
const TN_L2 = 'The real test has 39 to 40 questions that count plus tryout questions that do not count, so students see 48 to 49 questions in two parts of 45 minutes. This practice test has 40 questions: to take it in two parts, stop after question 20.';
const sciTN = {
  short: 'TCAP Science', test: 'TCAP Science practice', slack: 0, scoring: 'staar',
  grades: {
    3: { ...tnPlan(3, { ps: 10, ls: 7, es: 9 }, [], 0), minutes: 60, nonMC: .12, timeNote: '60 minutes, like the real test', lenNote: TN_L1, scoreNote: TN_S1 },
    4: { ...tnPlan(4, { ps: 9, ls: 7, es: 10 }, [], 0), minutes: 60, nonMC: .12, timeNote: '60 minutes, like the real test', lenNote: TN_L1, scoreNote: TN_S1 },
    5: { ...tnPlan(5, { ps: 16, ls: 10, es: 14 }, ['ps', 'ls', 'es', 'ps'], 4), minutes: 90, nonMC: .1, timeNote: '90 minutes: the real test has two parts of 45 minutes', lenNote: TN_L2, scoreNote: TN_S1 },
    6: { ...tnPlan(6, { ps: 7, ls: 12, es: 21 }, ['es', 'ls', 'ps', 'es'], 5), minutes: 90, nonMC: .3, timeNote: '90 minutes: the real test has two parts of 45 minutes', lenNote: TN_L2, scoreNote: TN_S2, sciCalc: true },
    7: { ...tnPlan(7, { ps: 15, ls: 25 }, ['ls', 'ps', 'ls'], 5), minutes: 90, nonMC: .3, timeNote: '90 minutes: the real test has two parts of 45 minutes', lenNote: TN_L2, scoreNote: TN_S2, sciCalc: true, sciRef: TN_PT },
    8: { ...tnPlan(8, { ps: 18, ls: 10, es: 12 }, ['ps', 'ls'], 5), minutes: 90, nonMC: .3, timeNote: '90 minutes: the real test has two parts of 45 minutes', lenNote: TN_L2, scoreNote: TN_S2, sciCalc: true, sciRef: TN_PT } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  about(g){ g = +g; const m = sciTN.grades[g].mix, n = TNSTD[g].split(' ').length, split = `physical sciences ${m.ps}, life sciences ${m.ls}${m.es ? `, and Earth and space sciences ${m.es}` : ''}`;
    const own = `It covers Tennessee's own grade ${g} science standards, which differ from the national ones, and every one of the ${n} standards on the blueprint appears at least once.`;
    if (g < 5) return `Built like Tennessee's Grade ${g} science test (TCAP Science), following the state's 2026-27 blueprint: 26 questions that count, in one part of 60 minutes. Every question stands alone. Most are multiple choice, and a few ask for more than one answer. The questions are spread over the blueprint's categories inside its ranges: ${split}. ${own} There is no calculator, as on the real test. The real test is taken on paper.`;
    if (g === 5) return `Built like Tennessee's Grade 5 science test (TCAP Science), following the state's 2026-27 blueprint: 40 questions that count, in two parts of 45 minutes. Like the real test, it has clusters (several multiple-choice questions about one investigation or event) along with stand-alone multiple-choice questions and a few that ask for more than one answer. Here there are 4 clusters of 4 questions and 24 stand-alone questions. Tennessee does not publish how many clusters a test has. The questions are spread over the blueprint's categories inside its ranges: ${split}. ${own} There is no calculator, as on the real test. The real test is taken on paper.`;
    return `Built like Tennessee's Grade ${g} science test (TCAP Science), following the state's 2026-27 blueprint: 40 questions that count, in two parts of 45 minutes. Like the real test, it mixes clusters (a short account of an investigation or event with data and several questions) with stand-alone questions: multiple choice, questions that ask for more than one answer, two-part questions and other computer-scored types. Here there are ${g === 6 ? 4 : g === 7 ? 3 : 2} clusters of 5 questions and ${g === 6 ? 20 : g === 7 ? 25 : 30} stand-alone questions. Tennessee does not publish how many clusters a test has. The questions are spread over the blueprint's categories inside its ranges: ${split}. ${own} A calculator is allowed, as on the real test.`; },
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a creek bank after a storm. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official TCAP scores and do not predict a performance level. Owlmark is not affiliated with the Tennessee Department of Education.'
};
if (ST) { const baseTN = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'TN' && sciTN.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'TN', name: 'Tennessee', grade, ...sciTN, ...sciTN.grades[grade], extra: tnX(grade), grades: undefined } : baseTN(state, subject, grade); }
/* Utah: RISE Science, grades 4 to 8.
   Sources (read 2026-12-25): Utah State Board of Education, RISE Science Grades 4-5 and Grades 6-8 Public-Facing
   Blueprints (clusters per strand: grade 4 = 2, 2, 2, 2; grade 5 = 3, 3, 2; grade 6 = 2, 2, 2, 2; grade 7 = 2 in each
   of five strands; grade 8 = 3, 3, 2, 2; a matrix design, so a student meets a subset of each strand's standards);
   RISE Science educator one-pager (the test is made only of clusters: a phenomenon with several linked questions,
   scored by assertions); RISE Test Administration Manual 2026-2027 (adaptive, not timed, on-screen calculator: basic
   four-function in grades 4 to 6 and scientific in grades 7 and 8; the periodic table is for high school tests only);
   Utah SEEd Standards (what each strand covers).
   NOT FOUND: how many questions a cluster has, and how long the test takes. Five questions per cluster is our choice.
   BUILD: every question is a cluster question. items/s-ut.js lists each grade's clusters with their Utah strand; the
   plan below gives each strand the blueprint's number of clusters, the strands taking turns. */
const utX = g => (window.OWL_UT_SCI || {})[g] || [];
const UTQ = window.OWL_MEMO(), UTK = 5;
// A cluster keeps five questions: its first multiple-choice question, its first choose-more-than-one question and its
// first other question type, then the next ones in order.
const utKept = (g, it) => { const k = g + ' ' + psgKey(it); if (!UTQ[k]){ const all = utX(g).filter(x => psgKey(x) === psgKey(it));
    const keep = new Set(), add = x => { if (x && keep.size < UTK) keep.add(x.id); };
    add(all.find(x => x.type === 'mc')); add(all.find(x => x.type === 'multi')); add(all.find(x => x.type !== 'mc' && x.type !== 'multi')); all.forEach(add); UTQ[k] = all.length >= UTK ? keep : new Set(); }
  return UTQ[k].has(it.id); };
const utCat = it => it.utc ? 's' + it.utc.replace('.', '') : '';
const utPlan = (g, n) => { const strands = n.map((_, i) => 's' + g + (i + 1)), mix = {}, order = [], done = {}; strands.forEach((s, i) => { mix[s] = UTK * n[i]; });
  for (let r = 0; r < Math.max(...n); r++) strands.forEach((s, i) => { if (n[i] > r) order.push(s); });
  const quota = order.map((s, i) => { done[s] = (done[s] || 0) + 1; return coF(UTK * done[s], UTK * i, it => utCat(it) === s); });
  return { len: UTK * order.length, mix, quota, cat: utCat, onTest: it => !!it.utc && it.utc[0] === String(g) && utKept(g, it), cap: strands.map(s => ({ n: mix[s], test: it => utCat(it) === s })) }; };
const UT_N = { 4: [2, 2, 2, 2], 5: [3, 3, 2], 6: [2, 2, 2, 2], 7: [2, 2, 2, 2, 2], 8: [3, 3, 2, 2] };
const UT_NAMES = { s41: 'Living things and their environment', s42: 'Energy transfer', s43: 'Waves', s44: 'Patterns in the sky',
  s51: "Earth's systems", s52: 'Matter and its changes', s53: 'Matter and energy in ecosystems',
  s61: 'The solar system', s62: 'Energy and matter', s63: 'Weather and climate', s64: 'Ecosystems',
  s71: 'Forces', s72: 'Earth over time', s73: 'Cells and body systems', s74: 'Reproduction and inheritance', s75: 'Species over time',
  s81: 'Matter and its interactions', s82: 'Energy', s83: 'Matter and energy in living things', s84: 'Natural resources and hazards' };
const UT_KIND = { s41: 'ls', s42: 'ps', s43: 'ps', s44: 'es', s51: 'es', s52: 'ps', s53: 'ls', s61: 'es', s62: 'ps', s63: 'es', s64: 'ls', s71: 'ps', s72: 'es', s73: 'ls', s74: 'ls', s75: 'ls', s81: 'ps', s82: 'ps', s83: 'ls', s84: 'es' };
const UT_TIP = {
  ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
  ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
  es: 'Keep a one-week weather log, watch where the Sun sets for a few evenings or look at a creek bank after a storm. Ask "What pattern do you see, and what evidence explains it?"' };
const utGrade = g => { const n = UT_N[g], c = n.reduce((a, b) => a + b, 0), q = UTK * c;
  return { ...utPlan(g, n), sciCalc: g < 7 ? true : 'sci',
    lenNote: `The real test has ${c} clusters that count: ${n.join(', ')} for the ${n.length} strands of Utah's grade ${g} science standards. Utah does not publish how many questions a cluster has. This practice test has ${c} clusters of 5 questions, ${q} in all. The real test has no time limit, and schools may give it in more than one sitting: to do the same, stop after question ${q / 2}.` }; };
const sciUT = {
  short: 'RISE Science', test: 'RISE Science practice', minutes: 0, slack: 0, nonMC: .4, scoring: 'staar',
  timeNote: 'no timer, like the real test',
  grades: { 4: utGrade(4), 5: utGrade(5), 6: utGrade(6), 7: utGrade(7), 8: utGrade(8) },
  cats: Object.fromEntries(Object.keys(UT_NAMES).map(k => [k, 'Strand ' + k[2] + ': ' + UT_NAMES[k]])),
  tips: Object.fromEntries(Object.keys(UT_KIND).map(k => [k, UT_TIP[UT_KIND[k]]])),
  scoreNote: 'Multiple-choice questions are worth 1 point. Questions that ask for more than one answer and two-part questions are worth 2 points, with 1 point for a partly right answer. The real test scores each cluster by a list of scoring statements instead of points per question.',
  about(g){ g = +g; const n = UT_N[g], c = n.reduce((a, b) => a + b, 0);
    const names = n.map((x, i) => `${UT_NAMES['s' + g + (i + 1)].replace(/^(?!Earth)[A-Z](?=[a-z])/, m => m.toLowerCase())} (${x})`).join(', ');
    return `Built like Utah's Grade ${g} science test (RISE Science). The real test is made only of clusters: each one presents something to explain, such as an investigation or a real-world event, with data and several linked questions. This practice test has ${c} clusters, split over the strands of Utah's own grade ${g} science standards the same way as Utah's blueprint: ${names}. Each cluster here has 5 questions, ${UTK * c} in all. Utah does not publish how many questions a cluster has. Like the real test, there is no timer, and ${g < 7 ? 'a basic calculator' : 'a scientific calculator'} is on every question. The real test is adaptive: it picks each next cluster from how the student is doing. On this practice test the data are given in tables.`; },
  note: 'Practice scores show strengths and next steps. They are not official RISE scores and do not predict a proficiency level. Owlmark is not affiliated with the Utah State Board of Education.'
};
if (ST) { const baseUT = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'UT' && sciUT.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'UT', name: 'Utah', grade, ...sciUT, ...sciUT.grades[grade], extra: utX(grade), grades: undefined } : baseUT(state, subject, grade); }
/* Vermont: VTCAP Science, grades 5 and 8.
   Sources (read 2026-12-25, all on Cognia's public Vermont help site, vermont.onlinehelp.cognia.org):
   - "VTCAP Public Test Specifications 2025-26": adaptive, two sessions of about 70 to 75 minutes (three sessions of 50
     to 55 minutes on the fixed and paper forms); 35 items that count, 64 points = 6 cluster stimuli with 24 items (12
     worth 1 point and 12 two-part items worth 2 points), 8 stand-alone two-part items worth 2 points and 3 stand-alone
     open-ended items scored 0 to 4 by people; 13 more tryout items, so students see 48; points by science: grade 5
     physical 24-28, life 18-22, Earth and space 18-22; grade 8 physical 20-24, life 20-24, Earth and space 18-22;
     engineering items are reported inside the science of their context; grade 5 = any standard of grades 3 to 5,
     grade 8 = any middle school standard.
   - "VTCAP Stimulus Specifications 2025-26": a cluster is one phenomenon or design problem with four items.
   - "Test Administrator's Manual 2024-25": sessions are not timed; a calculator is turned on for some items (paper
     form: four-function with square root and percent); on the adaptive form a student cannot go back after Next.
   NOT FOUND: the calculator type on the computer form, whether a periodic table is given, clusters per science.
   Owlmark: the same counts as New Mexico's test from the same vendor (nmPlan), in two parts. Part 1 = 2 stand-alone,
   physical set, 1 stand-alone, life set + written, 1 stand-alone, Earth set (17 questions). Part 2 = 1 stand-alone,
   physical set + written, 1 stand-alone, life set, 2 stand-alone, Earth set + written (18 questions). */
const VT_SEQ = ['1', '1', 'ps', '1', 'lsW', '1', 'es', '1', 'psW', '1', 'ls', '1', '1', 'esW'];
const sciVT = {
  short: 'VTCAP Science', test: 'VTCAP Science practice', minutes: 0, slack: 0, writeN: 3, sciCalc: true,
  timeNote: 'no timer, like the real test: Vermont plans about 70 to 75 minutes for each of its two sessions',
  grades: {
    5: { ...nmPlan(['ps', 'ls', 'es', 'ps', 'es', 'ls', 'ps', 'ps'], VT_SEQ), cat: ct5Cat,
      onTest: it => it.psg ? !!it.md && !it.ma && !!CT5SET[psgKey(it)] && njKeep(5, 4)(it) : nmSolo(it) && !!ct5Dci(it) && !ctOut(it) },
    8: { ...nmPlan(['ps', 'ls', 'es', 'ps', 'es', 'ls', 'ls', 'ps'], VT_SEQ), cat: ct8Cat,
      onTest: it => it.psg ? !!ct8SetDci(it) && njKeep(8, 4)(it) : nmSolo(it) && !!ct8Dci(it) } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  about(g){ const e = +g === 8; return `Built like Vermont's Grade ${g} science test (VTCAP Science), following the state's public test specifications: 6 clusters of 4 questions about something that happens in the real world, 8 stand-alone questions worth 2 points, and 3 open-ended written answers. That is 35 questions. The real test also mixes in 13 tryout questions that do not count, so students see 48. Like the real test, ${e ? 'physical and life sciences get slightly larger shares than Earth and space sciences' : 'physical sciences get the largest share'}, and it draws on the science of grades ${e ? '6, 7 and 8' : '3, 4 and 5'}. A basic calculator is on every question; on the real test it is turned on only for the questions that need it. The real test is adaptive, and a student cannot go back to a question after moving on. Here the Back button works. On the real test the open-ended questions stand alone. Here each one follows a cluster and is about the same investigation, one each for physical, life, and Earth and space science.`; },
  lenNote: 'The real test has two sessions. To practice the same way, stop after question 17.',
  scoreNote: 'On this practice test a stand-alone question is worth 2 points and a question in a cluster is worth 1 point. On the real test half of the questions in a cluster are also worth 2 points, and each open-ended answer is worth up to 4 points.',
  writeNote: 'Vermont scores each open-ended science answer from 0 to 4 points with trained scorers. Read the answer together and check it against the three points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of salt stirred into water. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a brook or a road cut after rain. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official VTCAP scores and do not predict a performance level. Owlmark is not affiliated with the Vermont Agency of Education.'
};
if (ST) { const baseVT = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'VT' && sciVT.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'VT', name: 'Vermont', grade, ...sciVT, ...sciVT.grades[grade], extra: twoX(grade), grades: undefined } : baseVT(state, subject, grade); }
/* Virginia: Standards of Learning (SOL) Science, grades 5 and 8.
   Sources (read 2026-12-25): Virginia Department of Education, Grade 5 Science and Grade 8 Science Standards of
   Learning Test Blueprints for the 2018 Science Standards of Learning (grade 5: 40 operational items, 10 in each of
   four reporting categories, plus 10 field-test items; grade 8: 45 operational items in three reporting categories,
   19, 15 and 11, plus 10 field-test items; each blueprint lists the standards in each category; item types are
   multiple choice and technology-enhanced; a Desmos four-function calculator in grade 5 and a Desmos scientific
   calculator in grade 8); the 2018 Science Standards of Learning and curriculum frameworks (what each standard covers).
   The Grade 5 test covers the grade 4 and grade 5 standards. The Grade 8 test covers grade 6, Life Science and
   Physical Science. Every question stands alone.
   NOT FOUND: how many questions each standard gets (the blueprint gives totals per category only, so the split
   below is our choice), and whether a periodic table is given in grade 8.
   BUILD: items/s-va.js copies the bank questions that fit a Virginia standard (prof.extra); items/s5-va.js and
   items/s8-va.js hold questions written for Virginia (flag va). Each row below is a standard on the blueprint, its
   reporting category and how many questions it gets. The whole test is planned: the categories take turns. */
const vaX = g => (window.OWL_VA_SCI || {})[g] || [];
const VA_SLOT = {
  5: [['5.3', 'fm', 4], ['5.7', 'fm', 4], ['5.2', 'fm', 2],
    ['5.4', 'el', 4], ['5.6', 'el', 3], ['5.5', 'el', 3],
    ['4.3', 'lv', 4], ['4.2', 'lv', 4], ['4.7c', 'lv', 1], ['4.4b', 'lv', 1],
    ['5.8', 'er', 3], ['4.6', 'er', 2], ['4.7', 'er', 1], ['4.8', 'er', 1], ['4.4', 'er', 1], ['4.5', 'er', 1], ['5.9', 'er', 1]],
  8: [['PS.8', 'fm', 3], ['PS.2', 'fm', 3], ['PS.5', 'fm', 3], ['PS.3', 'fm', 3], ['PS.9', 'fm', 2], ['PS.6', 'fm', 2], ['PS.7', 'fm', 2], ['6.6', 'fm', 1],
    ['LS.2', 'ls', 2], ['6.8', 'ls', 2], ['LS.10', 'ls', 2], ['LS.5', 'ls', 2], ['LS.4', 'ls', 1], ['LS.6', 'ls', 1], ['LS.11', 'ls', 1], ['LS.3', 'ls', 1], ['LS.8', 'ls', 1], ['LS.7', 'ls', 1], ['LS.9', 'ls', 1],
    ['6.7', 'es', 3], ['6.9', 'es', 3], ['6.3', 'es', 2], ['6.2', 'es', 2], ['6.4', 'es', 1]] };
// A question's Virginia standard: copies carry it in vac, questions written for Virginia in their code.
const vaCode = (g, it) => { const c = it.vac || (it.va ? gaCode(it) || '' : ''); return VA_SLOT[g].some(s => s[0] === c) ? c : ''; };
const vaPlan = g => { const S = VA_SLOT[g], catOf = {}, mix = {}, by = {}; S.forEach(s => { catOf[s[0]] = s[1]; mix[s[1]] = (mix[s[1]] || 0) + s[2]; (by[s[1]] = by[s[1]] || []).push(s); });
  const code = it => vaCode(g, it), solo = c => it => !it.psg && code(it) === c, quota = []; let pos = 0;
  for (let r = 1; r <= Math.max(...S.map(s => s[2])); r++) for (let i = 0; i < S.length; i++) for (const k of Object.keys(by)) { const s = by[k].filter(x => x[2] >= r)[i]; if (s) quota.push(coF(r, pos++, solo(s[0]))); }
  return { len: pos, mix, quota, cat: it => catOf[code(it)] || '', onTest: it => !it.psg && !!code(it), cap: S.map(s => ({ n: s[2], test: solo(s[0]) })) }; };
const VA_TIP = {
  fm: 'Change one thing at a time in a small test at home, such as the height of a ramp or the amount of salt stirred into water. Ask "What did we change? What did we keep the same?"',
  el: 'Build a simple circuit with a battery and a bulb, pluck a rubber band, or shine a flashlight through a glass of water. Ask "Where does the energy go, and how can you tell?"',
  lv: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? What eats it, and what does it eat?"',
  ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits were passed down from its parents?"',
  er: 'Find your home on a map of Virginia\'s watersheds and follow the water downstream. Ask "Where does our rain end up, and what does it carry with it?"',
  es: 'Find your home on a map of Virginia\'s watersheds, or keep a one-week weather log. Ask "What pattern do you see, and what evidence explains it?"' };
const sciVA = {
  short: 'SOL Science', test: 'SOL Science practice', minutes: 0, slack: 0, nonMC: .15,
  timeNote: 'no timer, like the real test',
  grades: { 5: { ...vaPlan(5), sciCalc: true, lenNote: 'The real test has 40 questions that count plus 10 tryout questions that do not count, so students see 50. The tryout questions are left out here.' },
    8: { ...vaPlan(8), sciCalc: 'sci', lenNote: 'The real test has 45 questions that count plus 10 tryout questions that do not count, so students see 55. The tryout questions are left out here.' } },
  cats: { fm: 'Force, Motion, Energy, and Matter', el: 'Electricity, Sound, and Light', lv: 'Living Systems and Ecosystem Interactions', er: 'Earth/Space Systems and Earth Resources', ls: 'Living Systems and Ecosystems', es: 'Earth and Space Systems' },
  tips: VA_TIP,
  scoreNote: 'On this practice test multiple-choice questions are worth 1 point. Two-part questions and some drag-and-drop, drop-down and choose-two questions are worth 2 points.',
  about(g){ g = +g; const m = sciVA.grades[g].mix, n = VA_SLOT[g].length;
    const split = Object.keys(m).map(k => `${sciVA.cats[k]} (${m[k]})`).join('; ');
    return `Built like Virginia's Grade ${g} Science test (Standards of Learning), following the state's test blueprint: ${g === 5 ? 40 : 45} questions that count, split over the blueprint's reporting categories in the same numbers: ${split}. Every question stands alone, as on the real test. Most are multiple choice, and some are other computer-scored types such as drag and drop, drop-down menus and choose-two questions. Like the real test, it covers Virginia's own standards for ${g === 5 ? 'grades 4 and 5, including the ocean, Virginia\'s watersheds and natural resources, sound, light and electricity' : 'grade 6 science, Life Science and Physical Science, including watersheds and the Chesapeake Bay, water, air, cells, heredity, atoms, waves and electricity'}. Virginia's blueprint does not say how many questions each standard gets. Here all ${n} groups of standards on the blueprint appear on every test. There is no timer, and ${g === 5 ? 'a basic calculator' : 'a scientific calculator'} is on every question, as on the real test.`; },
  note: 'Practice scores show strengths and next steps. They are not official SOL scores and do not predict a performance level. Owlmark is not affiliated with the Virginia Department of Education.'
};
if (ST) { const baseVA = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'VA' && sciVA.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'VA', name: 'Virginia', grade, ...sciVA, ...sciVA.grades[grade], extra: vaX(grade), grades: undefined } : baseVA(state, subject, grade); }
/* Washington: Washington Comprehensive Assessment of Science (WCAS), grades 5 and 8.
   Sources (read 2026-12-25): Office of Superintendent of Public Instruction (ospi.k12.wa.us), WCAS Test Design and
   Item Specifications for grade 5 and grade 8 (April 2026): an operational form has five item clusters and six to
   twelve standalone items; 35 points in grade 5 and 40 points in grade 8; points by reporting area: grade 5 physical
   sciences 12-16, life sciences 8-12, Earth and space sciences 9-13; grade 8 physical 12-16, life 13-17, Earth and
   space 9-13; a cluster is built on one phenomenon and bundles two or three related performance expectations; a
   standalone item addresses one performance expectation; engineering has no cluster or points of its own; grade 5
   draws on the grades 3-5 standards and grade 8 on the middle school standards; most item types are worth 1 point,
   short answer items are worth 1 or 2 points and are scored by people with a rubric; fixed form, one to three
   sessions, embedded field-test items; calculator on all items, four-function in grade 5 and scientific in grade 8;
   a periodic table on all grade 8 items. WCAS frequently asked questions (2024): not timed (schools plan about 90
   minutes in grade 5 and 105 in grade 8), not adaptive. Questions and answers from the 2020 test design webinars:
   every item is worth 1 or 2 points; a two-part item is worth 1 point when its parts depend on each other and 2
   when they do not.
   NOT FOUND: how many items a cluster has, how many short answer items a form has, which sciences the five clusters
   are in.
   Owlmark: five clusters of five on-screen questions, a short written answer after two of them in grade 5 and three
   in grade 8 (it counts toward its science, as a short answer item does on the real test), and stand-alone
   questions: 8 in grade 5 and 12 in grade 8. Questions by science: grade 5 physical 14, life 9, Earth and space 12;
   grade 8 physical 14, life 15, Earth and space 11. Which sciences get two clusters is our choice. */
const waKeep = (it, bank) => { const k = bank + ' ' + psgKey(it); if (!NVKEEP[k]) NVKEEP[k] = noPool(((window.OWL_BANK[bank] || {}).items || [])).filter(x => x.psg && psgKey(x) === psgKey(it) && x.type !== 'write').map(x => x.id);
  return it.type === 'write' ? nvW(it) : NVKEEP[k].indexOf(it.id) > -1 && NVKEEP[k].indexOf(it.id) < 5; };
const wa5On = it => it.psg ? !!CT5SET[psgKey(it)] && !!it.md && !it.ma && waKeep(it, 'S5') : ct1(it) && !!ct5Dci(it) && !ctOut(it);
const wa8On = it => it.psg ? !!ct8SetDci(it) && waKeep(it, 'S8') : ct1(it) && !!ct8Dci(it);
// Caps: the stand-alone questions each science gets, and its set questions, counted apart for sets with a written
// answer (six questions) and sets without one (five), so that no extra set can start between the planned ones. A
// core idea has at most two stand-alone questions and one set (its written answer is not counted).
const waCaps = (solo, plain, wr, dci, setDci) => [...['ps', 'ls', 'es'].flatMap(c => [{ n: solo[c], test: ctOne(c) }, { n: plain[c] || 0, test: nvSetN(c) }, { n: wr[c] || 0, test: nvSetW(c) }]),
  ...CTDCI.flatMap(d => [{ n: 2, test: it => !it.psg && dci(it) === d }, { n: 5, test: it => !!it.psg && it.type !== 'write' && setDci(it) === d }]),
  { n: 3, test: it => it.type === 'ebsr' && !it.psg }];
const WA_PT = { formulas: [], note: 'A periodic table is on every question, as on the real test. Practice finding an element and reading its box.' };
const sciWA = {
  short: 'WCAS', test: 'WCAS science practice', minutes: 0, slack: 0, nonMC: .35,
  timeNote: 'no timer, like the real test',
  grades: {
    // 2 stand-alone, physical set, 2, Earth set with writing, 1, life set with writing, 1, physical set, 2, Earth set.
    5: { len: 35, mix: { ps: 14, ls: 9, es: 12 }, cat: ct5Cat, onTest: wa5On, sciCalc: true, writeN: 2,
      cap: waCaps({ ps: 4, ls: 3, es: 1 }, { ps: 10, es: 5 }, { ls: 6, es: 6 }, ct5Dci, it => CT5SET[psgKey(it)]),
      quota: [coF(5, 2, nvSetN('ps')), coF(6, 9, nvSetW('es')), coF(6, 16, nvSetW('ls')), coF(10, 23, nvSetN('ps')), coF(5, 30, nvSetN('es'))],
      lenNote: 'The real test adds tryout questions that do not count. They are left out here. Schools may give the test in one to three sittings.' },
    // 3 stand-alone, physical set, 2, life set with writing, 2, Earth set with writing, 2, physical set, 3, life set with writing.
    8: { len: 40, mix: { ps: 14, ls: 15, es: 11 }, cat: ct8Cat, onTest: wa8On, sciCalc: 'sci', sciRef: WA_PT, writeN: 3,
      cap: waCaps({ ps: 4, ls: 3, es: 5 }, { ps: 10 }, { ls: 12, es: 6 }, ct8Dci, ct8SetDci).concat(ct8PeCaps),
      quota: [coF(5, 3, nvSetN('ps')), coF(6, 10, nvSetW('ls')), coF(6, 18, nvSetW('es')), coF(10, 26, nvSetN('ps')), coF(12, 34, nvSetW('ls'))],
      lenNote: 'The real test adds tryout questions that do not count. They are left out here. Schools may give the test in one to three sittings.' } },
  cats: { ps: 'Physical Sciences', ls: 'Life Sciences', es: 'Earth and Space Sciences' },
  about(g){ const e = +g === 8; return `Built like Washington's Grade ${g} science test (WCAS), following the state's test design: five item clusters and ${e ? 12 : 8} standalone questions. A cluster is a group of questions about one real-world event or investigation. The real test has ${e ? 40 : 35} points, and this practice test has ${e ? 40 : 35} questions: five clusters of five questions, ${e ? 'three' : 'two'} short written answers that each follow a cluster, and the standalone questions. The questions are shared among the sciences inside the ranges of Washington's test design: physical sciences ${e ? 14 : 14}, life sciences ${e ? 15 : 9}, and Earth and space sciences ${e ? 11 : 12}. It draws on ${e ? 'the middle school science standards (grades 6, 7 and 8)' : 'the science standards of grades 3, 4 and 5'}. Washington does not publish how many questions a cluster has or how many short answers a test has, so those numbers are Owlmark's choice. Like the real test, there is no timer and ${e ? 'a scientific calculator and a periodic table are' : 'a basic calculator is'} on every question.`; },
  scoreNote: 'Every question answered on screen is worth 1 point. On the real test some two-part questions and short answers are worth 2 points.',
  writeNote: 'On the real test a short answer is worth 1 or 2 points and trained scorers read it. Here, read the answer together and check it against the points listed.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a stream bank after rain. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official WCAS scores and do not predict a level. Owlmark is not affiliated with the Washington Office of Superintendent of Public Instruction.'
};
if (ST) { const baseWA = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'WA' && sciWA.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'WA', name: 'Washington', grade, ...sciWA, ...sciWA.grades[grade], extra: [], grades: undefined } : baseWA(state, subject, grade); }
/* West Virginia: West Virginia General Summative Assessment (WVGSA) Science, grades 5 and 8.
   Sources (read 2026-12-25, all on wvde.us):
   - General Summative Assessment page and the WVGSA Informational Guide: science in grades 5 and 8; the grade 5
     test covers the science of grades 3, 4 and 5 and the grade 8 test the science of grades 6, 7 and 8; multiple
     choice and computer-enabled questions plus embedded tryout questions; a matrix design, so a student sees part
     of the standards.
   - WVGSA 2021-22 Annual Technical Report (the newest one on the state's page), Volume 2 Part 2, Test Development,
     Science, blueprint tables 12 and 13: 6 item clusters and 12 stand-alone items count; exactly 2 clusters and 4
     stand-alone items for each of physical science, life science, and Earth and space science; a performance
     expectation at most once; a core idea at most 1 cluster, 2 stand-alone items and 3 in all (grade 5 Earth's
     Systems: up to 3 stand-alone); within a science, at most 1 cluster and 3 stand-alone items from the
     expectations of one grade (grade 5 test: up to 2 clusters from grade 3 life science). Grade 5 lists all 42
     expectations of grades 3 to 5 and grade 8 all 55 middle school expectations, each with West Virginia's grade
     (for example 8-MS-PS1, 7-MS-PS2, 7-MS-PS3, 6-MS-PS4). Adaptive, not segmented: the sciences come mixed. Each
     student also gets one tryout cluster or four tryout stand-alone items. Items come from a bank shared among
     states.
   - Volume 5, Test Administration: untimed, with 2 hours suggested for scheduling; given in two sessions; after a
     pause of more than 20 minutes earlier answers are closed.
   - Participation Guidelines for West Virginia State Assessments 2024-2025: an on-screen calculator in grades 6 to
     8 on the items that allow one.
   NOT FOUND: how many questions a cluster has, whether science items allow the calculator and which kind it is, a
   periodic table, anything newer than 2021-22 on the blueprint.
   BUILD: the pools of New Hampshire and South Dakota (same blueprint numbers) with the sciences mixed as in South
   Dakota, plus West Virginia's limits by grade: two stand-alone questions and then a set of 5 questions, six times;
   42 questions. The grade of a grade 5 set is set by hand below from its topic; the grade of a grade 8 question
   comes from its expectation. Grade 5 stand-alone questions count toward a grade when it is known. */
const WV5SETG = { mdsugar: 5, mdpowder: 5, mdbottle: 5, mdspoon: 5, mdcup: 5, mdmagnet: 3, mdswing: 3, mdmarble: 4, mdalarm: 4, mdbox: 4,
  mdlog: 5, mdjar: 5, mdworm: 5, mdowl: 5, mdradish: 5, mdduck: 5, mdfrog: 3, mdcactus: 3, mdbeak: 3, mdpups: 3,
  mdrocks: 4, mdcliff: 4, mdcity: 3, mdwater: 5, mdmount: 5, mdshadow: 5, mdnight: 5, mdstars: 5, mdgarden: 5,
  mdlamps: 5, mdnoon: 5, mdlake: 5, mdcreek: 5, mdlakes: 5, mdsalt: 5, mdtoss: 5, mdcurds: 5, mdsorter: 5, mdhummer: 5, mddung: 5, mdmoss: 5, mdmush: 5, mdsalmon: 5, mdmussel: 5, mdsmell: 5, mdsand: 5, mdbutter: 5, mdplaster: 5, mdorange: 5, mdsun: 5, mdcups: 5 };
const WV5DG = { PS1: 5, PS3: 4, PS4: 4, LS3: 3, LS4: 3 };
const wv5G = it => { if (it.psg) return WV5SETG[psgKey(it)] || 0; const n = /^([345])-(PS|LS|ESS)\d-\d$/.exec(gaCode(it) || ''); return n ? +n[1] : WV5DG[ct5Dci(it)] || 0; };
// West Virginia's grade for each middle school expectation (blueprint table 13).
const WV8G = { 6: /^MS-(PS4-\d|LS1-[67]|LS2-\d|ESS1-[123]|ESS2-[56]|ESS3-[25])$/, 7: /^MS-(PS2-\d|PS3-\d|LS1-[1238]|ESS1-4|ESS2-[1234]|ESS3-[13])$/, 8: /^MS-(PS1-\d|LS1-[45]|LS3-\d|LS4-\d|ESS3-4)$/ }, WV8SETG = window.OWL_MEMO();
const wv8Pe = pe => [6, 7, 8].find(g => WV8G[g].test(pe || '')) || 0;
const wv8G = it => { if (!it.psg) return wv8Pe(gaCode(it)); const k = psgKey(it); if (WV8SETG[k] === undefined){ const f = ((window.OWL_BANK.S8 || {}).items || []).find(x => x.psg && psgKey(x) === k); WV8SETG[k] = f ? wv8Pe(gaCode(f)) : 0; } return WV8SETG[k]; };
const wvCaps = (grades, gr, two) => ['ps', 'ls', 'es'].flatMap(c => grades.flatMap(g => [{ n: c + g === two ? 10 : 5, test: it => !!it.psg && it.cat === c && gr(it) === g }, { n: 3, test: it => !it.psg && it.cat === c && gr(it) === g }]));
const sciWV = {
  short: 'WVGSA Science', test: 'WVGSA Science practice', minutes: 0, slack: 0, nonMC: .35,
  timeNote: 'no timer, like the real test: West Virginia suggests planning about 2 hours',
  grades: { 5: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct5Cat, onTest: ct5On, cap: hiCaps(ct5Dci, it => CT5SET[psgKey(it)]).concat(wvCaps([3, 4, 5], wv5G, 'ls3')) },
    8: { len: 42, mix: { ps: 14, ls: 14, es: 14 }, cat: ct8Cat, onTest: ct8On, cap: hiCaps(ct8Dci, ct8SetDci).concat(ct8PeCaps, wvCaps([6, 7, 8], wv8G, '')), sciCalc: true } },
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  quota: [[5, 2, 'ls'], [5, 9, 'es'], [5, 16, 'ps'], [10, 23, 'ls'], [10, 30, 'es'], [10, 37, 'ps']].map(([n, from, c]) => coF(n, from, ctSet(c))),
  about(g){ const e = +g === 8; return `Built like West Virginia's Grade ${g} science test (WVGSA): 12 stand-alone questions and 6 clusters that count, with 4 stand-alone questions and 2 clusters each for physical science, life science, and Earth and space science, the same numbers as the blueprint in West Virginia's technical report. The three sciences are mixed through the test, as on the real one. A cluster here is a short account of an investigation or a real-world event with data and 5 questions. West Virginia does not publish how many questions a cluster has. The test draws on ${e ? 'the science of grades 6, 7 and 8' : 'the science of grades 3, 4 and 5'}. As the blueprint requires, the two clusters of a science are about different big ideas and come from different grades${e ? '' : ' (life science may use two from grade 3)'}. ${e ? 'West Virginia lists an on-screen calculator in grades 6 to 8 on the questions that allow one, so a basic calculator is on this test. The state does not say which kind science uses.' : 'West Virginia lists an on-screen calculator only for grades 6 to 8, so this test has none.'} The real test is adaptive: it picks each next question from how the student is doing. On this practice test the data are given in tables.`; },
  lenNote: 'The real test has 12 stand-alone questions and 6 clusters that count, plus tryout questions that do not. This practice test has 12 stand-alone questions and 6 sets of 5 questions, 42 in all. Schools give the real test in two sittings.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its traits help it survive?"',
    es: 'Keep a one-week weather log or look at a road cut or a stream bank. Ask "What pattern do you see, and what evidence explains it?"' },
  note: 'Practice scores show strengths and next steps. They are not official WVGSA scores and do not predict a performance level. Owlmark is not affiliated with the West Virginia Department of Education.'
};
if (ST) { const baseWV = ST.profile; ST.profile = (state, subject, grade) => subject === 'sci' && state === 'WV' && sciWV.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'WV', name: 'West Virginia', grade, ...sciWV, ...sciWV.grades[grade], cap: sciWV.grades[grade].cap.concat(paCodeCaps(grade)), extra: [], grades: undefined } : baseWV(state, subject, grade); }
/* Wisconsin: Forward Exam science, grades 4 and 8.
   Sources (read 2026-12-25, all on dpi.wi.gov):
   - Science Forward Exam blueprint: 40 points; 8 to 10 item sets and 6 to 13 stand-alone items; four reporting
     categories of 8 to 12 points each: life science, physical science, Earth and space science (each 2 to 4 item
     sets and 0 to 6 stand-alone items) and engineering (no item sets of its own: embedded in 3 to 4 item sets of
     the other categories, plus 0 to 6 stand-alone items); depth of knowledge 2 to 3.
   - 2027 Forward Test Designs: grades 4 and 8 have three sessions of 15 questions; grade 4 has 3 scenarios in each
     session and grade 8 has 3, 3 and 4, each scenario with 3 to 4 questions; 40 scored questions and 5 field-test
     questions; 40 core points; multiple choice, technology-enhanced and two-part evidence-based questions.
   - 2027 Test Times and the Test Administration Manual 2025-26: untimed; about 35 minutes for each science
     session; DRC INSIGHT; text-to-speech for all students; the manual's calculator table covers mathematics only.
   - Overview of Science Forward Exam (2019): grade 4 is aligned to the grade 4 standards and grade 8 to the
     standards of grades 6 to 8; a set has a reading in the left column and 3 to 5 questions in the right column.
   - Forward Science Practice Test, Grade 4 (structure and codes only): the core ideas all carry grade 4 codes;
     engineering questions (ETS1.A, ETS2.B) sit inside sets and also stand alone.
   NOT FOUND: a calculator or reference sheet for science, the number of item sets per session that count, how many
   points a set carries.
   Owlmark: 40 questions worth 1 point each: 8 sets of 4 questions and 8 stand-alone questions. Three of the sets
   (one per science) end with an engineering question; six stand-alone questions are engineering. Grade 4:
   physical 11, life 9, Earth and space 11, engineering 9. Grade 8: physical 11, life 11, Earth and space 9,
   engineering 9. A set here keeps four of its questions; which four is listed by wiKept. Engineering questions:
   the ones written for Wisconsin (flag wi, items/s4-wi.js and items/s8-wi.js), hand-picked design questions of
   the bank, in grade 4 the stand-alone questions on the three design standards, and in grade 8 Pennsylvania's
   technology and engineering questions. */
const WI_EN = { g4coins: 's4-0352', g4flood: 's4-0364', g4oven: 's4-0016', g4code: 's4-0157', g4shake: 's4-0164', g4ring: 's4-0093', g4turtle: 's4-0139', g4seed: 's4-0225', g4pulse: 's4-0226',
  g6idle: 's8-6219', g8bumper: 's8-0550', g6cup: 's8-6128', g7lake: 's8-7082', g8coil: 's8-0016', g8breed: 's8-0562', g6pans: 's8-0847', g7mines: 's8-0848', g7compost: 's8-0849' };
const WI_ENQ = new Set(Object.values(WI_EN)), WI4_ENC = /^4-(PS3-4|PS4-3|ESS3-2)$/, WI4_NOT = new Set(['s4-0096']), WIKEEP = window.OWL_MEMO();
const WI8_ENS = new Set(['s8-6081', 's8-6082', 's8-6083', 's8-6086', 's8-6090', 's8-6091', 's8-6118', 's8-6124', 's8-7087', 's8-0463', 's8-6119', 's8-6120', 's8-6123']);
const wiPa = it => !!it.pa && /^3\.5\./.test(gaCode(it) || '') && !/Pennsylvania/.test(ctText(it));
const wiEn = g => it => it.psg ? WI_ENQ.has(it.id) : !!it.wi || (g === 4 ? WI4_ENC.test(gaCode(it) || '') && !WI4_NOT.has(it.id) : WI8_ENS.has(it.id) || wiPa(it));
// A set keeps four questions: its first four, or its first three and its engineering question.
const wiKept = (it, bank) => { const k = psgKey(it), key = bank + ' ' + k; if (!WIKEEP[key]){ const a = noPool(((window.OWL_BANK[bank] || {}).items || [])).filter(x => x.psg && psgKey(x) === k && x.type !== 'write' && !x.wi).map(x => x.id), e = WI_EN[k];
    WIKEEP[key] = e ? a.filter(id => id !== e).slice(0, 3).concat(e) : a.slice(0, 4); } return WIKEEP[key].includes(it.id); };
// The science of a set is the science of its first question (the engine files an engineering question under 'en').
const WISCI = window.OWL_MEMO(), wiSci = it => { const k = psgKey(it); if (WISCI[k] === undefined){ const f = ['S4', 'S8'].map(b => ((window.OWL_BANK[b] || {}).items || []).find(x => x.psg && psgKey(x) === k)).find(Boolean); WISCI[k] = f ? (f.cat === 'en' ? '' : f.cat) : ''; } return WISCI[k]; };
const wiEnSet = c => it => !!it.psg && wiSci(it) === c && !!WI_EN[psgKey(it)], wiSet = c => it => !!it.psg && wiSci(it) === c && !WI_EN[psgKey(it)];
const wiPlan = (g, rows) => { const en = wiEn(g), n = {}, quota = [], mix = { ps: 0, ls: 0, es: 0, en: 0 }; let pos = 0;
  const add = (key, test, size) => { n[key] = (n[key] || 0) + size; quota.push(coF(n[key], pos, test)); pos += size; };
  for (const r of rows) { const c = r.slice(-2); if (r === 'en') { add('en', it => !it.psg && en(it), 1); mix.en++; } else if (r.length === 2) { add(r, it => !it.psg && !en(it) && it.cat === r, 1); mix[r]++; }
    else if (r[0] === 'E') { add(r, wiEnSet(c), 4); mix[c] += 3; mix.en++; } else { add(r, wiSet(c), 4); mix[c] += 4; } }
  return { len: pos, mix, quota, cat: it => en(it) ? 'en' : it.cat }; };
// At most two stand-alone engineering questions and one other stand-alone question on one standard, two of Pennsylvania's
// and four written for Wisconsin.
const wiCaps = g => { const en = wiEn(g), codes = {}; ((window.OWL_BANK['S' + g] || {}).items || []).forEach(it => { if (!it.psg) codes[gaCode(it)] = 1; });
  return Object.keys(codes).flatMap(c => [{ n: 2, test: it => !it.psg && en(it) && gaCode(it) === c }, { n: 1, test: it => !it.psg && !en(it) && gaCode(it) === c }]).concat([{ n: 2, test: it => !it.psg && !!it.pa }, { n: 4, test: it => !it.psg && !!it.wi }]); };
const wi4On = it => it.psg ? /^g4/.test(psgKey(it)) && wiKept(it, 'S4') : ct1(it) && (!!it.wi || /^4-(PS|LS|ESS)\d-\d$/.test(gaCode(it) || ''));
const wi8On = it => it.psg ? !!ct8SetDci(it) && wiKept(it, 'S8') : ct1(it) && (wiEn(8)(it) || !!ct8Dci(it));
const WI_ROWS = { 4: ['en', 'ls', 'Eps', 'en', 'Pls', 'en', 'Ees', 'ls', 'Pps', 'en', 'Pes', 'en', 'Els', 'Pps', 'en', 'Pes'],
  8: ['en', 'es', 'Eps', 'en', 'Pls', 'en', 'Ees', 'es', 'Pps', 'en', 'Els', 'en', 'Pes', 'Pps', 'en', 'Pls'] };
const sciWI = {
  short: 'Forward Exam Science', test: 'Forward Exam science practice', minutes: 0, slack: 0, nonMC: .35,
  timeNote: 'no timer, like the real test: Wisconsin plans about 35 minutes for each of three sessions',
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science', en: 'Engineering' },
  about(g){ const e = +g === 8; return `Built like Wisconsin's Grade ${g} science test (the Forward Exam), following the state's blueprint and test design: 40 questions that count, 1 point each, in item sets and stand-alone questions. An item set is a short reading about an investigation or a real-world problem with data, followed by a few questions. This practice test has 8 sets of 4 questions and 8 stand-alone questions. Wisconsin reports four areas of 8 to 12 points each, and this test has ${e ? 'physical science 11, life science 11, Earth and space science 9' : 'physical science 11, life science 9, Earth and space science 11'} and engineering 9. As in Wisconsin's blueprint, engineering has no sets of its own: three sets end with an engineering question, and six stand-alone questions are about engineering design and how technology affects people and the environment. The test draws on ${e ? 'the science of grades 6, 7 and 8' : 'grade 4 science'}. Wisconsin's blueprint allows 8 to 10 sets with 3 to 4 questions each, so the exact numbers here are Owlmark's choice. Like the real test, there is no timer. Wisconsin's manual lists a calculator for mathematics only, so this test has none.`; },
  lenNote: 'The real test has 45 questions in three sessions of 15. Five of them are tryout questions that do not count. This practice test has 40 questions, the number that count.',
  scoreNote: 'Every question is worth 1 point: 40 questions and 40 points, like the questions that count on the real test.',
  tips: {
    ps: 'Change one thing at a time in a small test at home, such as the height of a ramp or the number of ice cubes. Ask "What did we change? What did we keep the same?"',
    ls: 'On a walk, pick one plant or animal and ask "What does it need to live and grow here? Which of its parts help it survive?"',
    es: 'Look at a stream bank, a road cut or the sky after a storm. Ask "What pattern do you see, and what evidence explains it?"',
    en: 'Pick something at home that could work better, such as a bag that tips over. Ask "What must it do? What limits us? How could we test two ideas fairly?"' },
  note: 'Practice scores show strengths and next steps. They are not official Forward Exam scores and do not predict a performance level. Owlmark is not affiliated with the Wisconsin Department of Public Instruction.'
};
if (ST) { const baseWI = ST.profile; ST.profile = (state, subject, grade) => { if (!(subject === 'sci' && state === 'WI' && WI_ROWS[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade])) return baseWI(state, subject, grade);
    const P = wiPlan(+grade, WI_ROWS[grade]); return { key: 'WI', name: 'Wisconsin', grade, ...sciWI, ...P, onTest: +grade === 8 ? wi8On : wi4On, cap: wiCaps(+grade), extra: [] }; }; }
/* ===== Wyoming: WY-TOPP Science, grades 4 and 8 =====
   Sources read 2026-12-25: 2026+ Science Summative Assessment Blueprint (Wyoming Department of Education, approved
   2024-09-19 for the 2023 science standards, first used in 2025-26), the WDE memos of 2025-05-19 and 2025-07-28 on
   the new standards and blueprints, the 2024 WY-TOPP FAQ (the summative tests are adaptive, science has item
   clusters, only the tools built into the test platform are allowed) and WY-TOPP Testing Times 2019-2020 (science
   grades 4 and 8: 40 items, untimed, 1.5 to 2.5 hours). Wyoming has not published the number of questions for the
   2026+ blueprint, the number of clusters, or a calculator rule for science, so 40 questions, the number and size of
   the sets and the calculator are Owlmark's choices and the profile says so.
   Blueprint: grade 4 tests five standards only: Physical Science 58-64% (4-PS3-4, 4-PS4-1, 4-PS4-3, with
   3-5-ETS1-2 embedded), Life Science 22-28% (4-LS1-1), Earth and Space Science 10-15% (4-ESS1-1). Grade 8 tests 24
   standards: Physical Science 33-38%, Life Science 33-38%, Earth and Space Science 28-33%.
   Grade 4 here: physical 24, life 10, Earth and space 6. Four sets of 5 questions (two physical, one life, one
   Earth and space) and 20 stand-alone questions (4-PS3-4 six, 4-PS4-1 four, 4-PS4-3 four, 4-LS1-1 five, 4-ESS1-1
   one). The pool is the grade 4 bank on the five standards plus the copies in items/s-wy.js (window.OWL_WY_SCI[4]).
   Grade 8 here: physical 14, life 14, Earth and space 12. Six sets (two per science) that each keep their first four
   questions on Wyoming's standards, and 16 stand-alone questions (6, 6, 4), at most one per standard. */
const wyX = g => (window.OWL_WY_SCI || {})[g] || [];
const WY4 = /^4-(PS3-4|PS4-1|PS4-3|LS1-1|ESS1-1)$/;
const WY8 = /^MS-(PS1-[145]|PS2-[12]|PS3-[24]|PS4-1|LS1-[236]|LS2-[35]|LS3-[12]|LS4-[16]|ESS1-[12]|ESS2-[1346]|ESS3-3)$/;
const WY_SET = { 4: { g4tank: 'ps', g4rope: 'ps', g4code: 'ps', g4pixel: 'ps', g4oven: 'ps', mdalarm: 'ps', g4celery: 'ls', g4seed: 'ls', g4pulse: 'ls', mdbeak: 'ls', g4canyon: 'es', mdcliff: 'es', g3cliff: 'es',
    g4harbor: 'ps', g4light: 'ps', g4crank: 'ps', g4roots: 'ls', g4feet: 'ls', g4gizzard: 'ls', g4shells: 'es', g4coins: 'ps', g4trench: 'es', g4flood: 'es' },
  8: { g8carts: 'ps', g8rope: 'ps', g6heat: 'ps', g7models: 'ps', g7burn: 'ps', g7ice: 'ps', g8magnet: 'ps', g8bumper: 'ps', g8petal: 'ls', g6race: 'ls', g7elodea: 'ls', g7compost: 'ls', g8horses: 'ls',
    g8lamp: 'es', g6towns: 'es', g6pans: 'es', g7quarry: 'es', g7ridge: 'es', g6mix: 'ps', g6egg: 'ls', g6idle: 'es', g7balloon: 'ps', g8moons: 'es', g6runner: 'ls', g6breeze: 'es', g7wax: 'ps', g7crystal: 'es', g8season: 'es', g8carbon: 'ps', g8rust: 'ps', g8siam: 'ls', g8isles: 'es', g8five: 'es', g8sands: 'es', g8skate: 'ps', g8wagon: 'ps', g8rise: 'es', g8hidden: 'es', g8comet: 'es', g8tank: 'ps', g8banana: 'ls', g8trilo: 'ls', g8hail: 'ps', g8fork: 'ps', g8filter: 'ps', g8berry: 'ls', g8mammal: 'ls' } }; // the last nine: s6c.js, s7c.js, s6d.js, s7d.js and s8k.js
const wyCode = it => it.wyc || gaCode(it) || '', wySci = c => /-PS/.test(c) ? 'ps' : /-LS/.test(c) ? 'ls' : 'es';
const WY_NAMES = /\b(Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Wisconsin|Everglades)\b/;
// Grade 8: a set keeps its first four on-screen questions that are on Wyoming's standards.
const WYKEEP = window.OWL_MEMO();
const wyKept = it => { const k = psgKey(it); if (!WYKEEP[k]) WYKEEP[k] = noPool(((window.OWL_BANK.S8 || {}).items || [])).filter(x => x.psg && psgKey(x) === k && x.type !== 'write' && !x.wi && WY8.test(gaCode(x) || '')).slice(0, 4).map(x => x.id);
  return WYKEEP[k].includes(it.id); };
const wy4On = it => it.psg ? !!WY_SET[4][psgKey(it)] && it.type !== 'write' && !it.wi : ct1(it) && WY4.test(wyCode(it)) && !WY_NAMES.test(ctText(it));
const wy8On = it => it.psg ? !!WY_SET[8][psgKey(it)] && wyKept(it) : ct1(it) && WY8.test(gaCode(it) || '') && !WY_NAMES.test(ctText(it));
// The plan forces every position. A row is a standard (one stand-alone question on it), a science (one stand-alone
// question of that science) or 'S' + a science (a set). Caps keep each row's total and, where a row is a science, one
// stand-alone question per standard.
const wyPlan = (g, rows, size) => { const n = {}, quota = [], cap = [], mix = { ps: 0, ls: 0, es: 0 }; let pos = 0;
  const cat = it => it.psg ? WY_SET[g][psgKey(it)] || '' : wySci(wyCode(it));
  const test = r => r[0] === 'S' ? it => !!it.psg && it.cat === r.slice(1) : r.length === 2 ? it => !it.psg && it.cat === r : it => !it.psg && wyCode(it) === r;
  for (const r of rows) { const k = r[0] === 'S' ? size : 1; n[r] = (n[r] || 0) + k; quota.push(coF(n[r], pos, test(r))); pos += k; mix[r[0] === 'S' ? r.slice(1) : r.length === 2 ? r : wySci(r)] += k; }
  Object.keys(n).forEach(r => cap.push({ n: n[r], test: test(r) }));
  if (g === 8) { const codes = {}; ((window.OWL_BANK.S8 || {}).items || []).forEach(it => { const c = gaCode(it) || ''; if (!it.psg && WY8.test(c)) codes[c] = 1; }); Object.keys(codes).forEach(c => cap.push({ n: 1, test: it => !it.psg && gaCode(it) === c })); }
  return { len: pos, mix, quota, cap, cat }; };
const WY_ROWS = { 4: ['4-PS3-4', '4-PS4-1', '4-PS4-3', '4-LS1-1', 'Sps', '4-PS3-4', '4-PS4-1', '4-LS1-1', '4-PS4-3', 'Sls', '4-PS3-4', '4-ESS1-1', '4-PS4-1', '4-PS4-3', '4-LS1-1', 'Sps',
    '4-PS3-4', '4-LS1-1', '4-PS4-1', '4-PS3-4', 'Ses', '4-PS4-3', '4-LS1-1', '4-PS3-4'],
  8: ['ps', 'ls', 'es', 'Sps', 'ls', 'ps', 'Sls', 'es', 'ps', 'ls', 'Ses', 'ps', 'ls', 'Sps', 'es', 'ls', 'ps', 'Sls', 'ps', 'ls', 'Ses', 'es'] };
const sciWY = {
  short: 'WY-TOPP Science', test: 'WY-TOPP Science practice', minutes: 0, slack: 0, nonMC: .35,
  timeNote: 'no timer, like the real test: WY-TOPP is not timed',
  cats: { ps: 'Physical Science', ls: 'Life Science', es: 'Earth and Space Science' },
  about(g){ const e = +g === 8; return `Built from Wyoming's science blueprint for Grade ${g} (the 2026+ blueprint for Wyoming's 2023 science standards). ${e
    ? 'The blueprint lists 24 standards from middle school science and gives physical science 33 to 38 percent of the test, life science 33 to 38 percent, and Earth and space science 28 to 33 percent. This practice test has 14 physical science, 14 life science and 12 Earth and space science questions, and every question is on one of the 24 standards.'
    : 'The blueprint tests only five standards, and it gives physical science 58 to 64 percent of the test, life science 22 to 28 percent, and Earth and space science 10 to 15 percent. This practice test has 24 physical science questions (devices that change energy from one form to another, waves, and sending information with patterns), 10 life science questions (the parts of plants and animals and the jobs they do) and 6 Earth and space science questions (rock layers and fossils as evidence that a place has changed). Comparing design solutions, which the blueprint places inside physical science, comes up in the device and code questions.'} WY-TOPP science has stand-alone questions and item clusters. A cluster here is a short account of an investigation with data, followed by ${e ? '4' : '5'} questions, and this test has ${e ? '6 clusters and 16' : '4 clusters and 20'} stand-alone questions. Wyoming has not published the number of questions or clusters for the new blueprint. The 40 questions here match the last length the state published, and the number and size of the clusters are Owlmark's choice. Like the real test, there is no timer. ${e ? 'Wyoming allows only the tools built into the test and has not said whether science has a calculator, so this test offers a basic one.' : 'Wyoming allows only the tools built into the test and has not said whether science has a calculator, so this test has none.'} The real test is adaptive: it picks each next question from how the student is doing.`; },
  lenNote: 'Wyoming has not published the number of questions for its new science blueprint. This practice test has 40 questions, the last length the state published for WY-TOPP science.',
  scoreNote: 'Every question on this practice test is worth 1 point.',
  tips: {
    ps: 'Make waves in a tub or on a jump rope, or invent a flashlight code together. Ask "What pattern do you see? What happens when we change one thing?"',
    ls: 'On a walk, pick one plant or animal and ask "Which of its parts help it live and grow here, and what does each part do?"',
    es: 'Look at a road cut, a stream bank or a stone wall. Ask "Which layer formed first? What could a fossil here tell us about this place long ago?"' },
  note: 'Practice scores show strengths and next steps. They are not official WY-TOPP scores and do not predict a performance level. Owlmark is not affiliated with the Wyoming Department of Education.'
};
if (ST) { const baseWY = ST.profile; ST.profile = (state, subject, grade) => { if (!(subject === 'sci' && state === 'WY' && WY_ROWS[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade])) return baseWY(state, subject, grade);
    const e = +grade === 8, P = wyPlan(+grade, WY_ROWS[grade], e ? 4 : 5); return { key: 'WY', name: 'Wyoming', grade, ...sciWY, ...P, onTest: e ? wy8On : wy4On, ...(e ? { sciCalc: true } : {}), extra: e ? [] : wyX(4) }; }; }
/* Florida grade 3 (2026-12-29): Florida has no state science test in grade 3, so this is general practice too, but it covers the
   topics on Florida's own grade 3 list (questions with fl3: true, items/s3-fl.js and s3-fl2.js; sets in s3-fl-sets.js). */
const flOwn = { 3: { len: 20, mix: { ps: 10, ls: 5, es: 5 }, cats: { ps: 'Physical science', ls: 'Life science', es: 'Earth and space science' }, onTest: it => !!it.fl3,
  about(g){ return `A mixed science practice test for Grade ${g}: 20 questions on the topics Florida lists for this grade, such as forms of energy, gravity, the Sun and stars, matter, plants and animals. Each test includes one investigation set: a short story about an investigation with a data table, 5 questions that use the data and 1 short written answer. Florida has no state science test in this grade, so this is general science practice.`; },
  tips: {
    ps: 'In the kitchen, find something that gives off heat, light, sound or motion. Ask "Which form of energy goes in, and which ones come out?"',
    ls: 'On a walk, pick a plant or an animal. Ask "Which group does it belong to, and how do you know?" Look for ferns, pine cones and flowers.',
    es: 'On a clear night, look at the stars together. Ask "Why do some look brighter? Why does the Sun look so much bigger than they do?"' } },
  4: { len: 20, mix: { ps: 8, ls: 6, es: 6 }, cats: { ps: 'Physical science', ls: 'Life science', es: 'Earth and space science' }, onTest: it => !!it.fl3 || ['4-PS3-1', '4-PS3-3', '4-ESS2-1'].includes(sciCode(it)),
  about(g){ return `A mixed science practice test for Grade ${g}: 20 questions on the topics Florida lists for this grade, such as matter, magnets, sound, heat, rocks and minerals, the Moon and stars, plants, life cycles and food chains. Each test includes one investigation set: a short story about an investigation with a data table, 5 questions that use the data and 1 short written answer. Florida has no state science test in this grade, so this is general science practice.`; },
  tips: {
    ps: 'In the kitchen, ask "Is this change making a new material, or is it still the same stuff?" Melt some butter, and then toast some bread.',
    ls: 'Pick a food from dinner. Ask "Where did its energy come from before that, and before that?" Go back until you reach the Sun.',
    es: 'Pick up a stone on a walk. Ask "Do you see layers, crystals or bands? What does that tell us about how it formed?"' } } };
/* ===== States that teach their own grade 3 and 4 science topics (2026-12-29) =====
   list = the ids of the state's topics, in the order in which the practice page shows them; app.js (topicsOf) reads OWL_SCI_LIST.
   Topics with home 'POOL' and their questions (pool: true) are in items/s3-pool*.js and s4-pool*.js. Where the state gives no
   science test in the grade, ownTest makes the general practice test from the topics on the list only. An investigation set is
   used only if every question in it is on the list. It lives here, and not in a topics file, because tools/build-site.cjs keeps
   only this file's settings on the public site. */
const SCI_OWN = {
  // Texas: 19 TAC 112.5 and 112.6 (adopted 2021)
  'S3~TX': { name: 'Texas', list: 'inquiry matter water mix forces motion magnets gravity energy sky weather soil land res food year fossils parts lifecycle', mix: { ps: 9, es: 6, ls: 5 }, what: 'matter, forces, energy, the Sun and planets, weather, soil, natural resources, food chains and life cycles' },
  'S4~TX': { name: 'Texas', list: 'inquiry matter mix forces magnets etransfer heat circuits seasonsky sky wcycle weather erosion resources webs layers structures inherit', mix: { ps: 8, es: 7, ls: 5 }, what: 'mixtures, forces, circuits, seasons, the water cycle, weather and climate, weathering and erosion, food webs, and plant and animal structures' },
  // Alabama and Indiana teach the national list with one topic more in grade 4; New York adds how water moves in weather in grade 3; Utah's lists are its SEEd standards.
  'S4~AL': { name: 'Alabama', list: 'speed etransfer waves light structures senses layers erosion maps wcycle resources', mix: { ps: 7, es: 8, ls: 5 }, what: 'energy, waves, light, structures and senses, erosion, the water cycle and energy resources' },
  'S4~IN': { name: 'Indiana', list: 'speed etransfer machines waves light structures senses layers erosion maps resources', mix: { ps: 8, es: 7, ls: 5 }, what: 'energy, simple machines, waves, light, structures and senses, erosion and energy resources' },
  'S3~NY': { name: 'New York', list: 'forces motion magnets lifecycle groups traits fossils survive weather wcycle climate', mix: { ps: 6, es: 5, ls: 9 }, what: 'forces, magnets, life cycles, traits, habitats, weather and the water cycle' },
  'S3~UT': { name: 'Utah', list: 'weather climate lifecycle groups traits survive forces motion gravity magnets', mix: { ps: 8, es: 5, ls: 7 }, what: 'weather and climate, life cycles, traits and survival, forces, gravity and magnets' },
  'S4~UT': { name: 'Utah', list: 'structures senses layers speed etransfer waves light sky seasonsky', mix: { ps: 9, es: 6, ls: 5 }, what: 'structures and senses, fossils and rock layers, energy, waves, light, and the Sun and stars' },
  'S3~AZ': { name: 'Arizona', list: 'inquiry lightheat sound sun sources parts senses plants food survive', mix: { ps: 8, es: 3, ls: 9 }, what: 'light, sound, the energy of the Sun, body parts and senses, food chains and habitats' },
  'S4~AZ': { name: 'Arizona', list: 'inquiry etransfer circuits magnets resources spheres rocks layers erosion maps weather wcycle living structures', mix: { ps: 6, es: 10, ls: 4 }, what: 'how energy moves, circuits, magnets, Earth\'s systems, rocks, erosion, weather, the water cycle, and living things and their environment' },
  'S3~GA': { name: 'Georgia', list: 'inquiry soil fossils lightheat survive parts impact', mix: { ps: 5, es: 7, ls: 8 }, what: 'rocks and soil, fossils, heat, habitats, body parts that help, and pollution' },
  'S4~GA': { name: 'Georgia', list: 'inquiry planets sky seasonsky wcycle weather lightrays sound forces machines webs', mix: { ps: 9, es: 8, ls: 3 }, what: 'the planets, the Moon and stars, the water cycle, weather, light, sound, forces, simple machines and food webs' },
  'S3~MN': { name: 'Minnesota', list: 'inquiry lightheat plants lifecycle parts sky stars sun', mix: { ps: 5, es: 7, ls: 8 }, what: 'light, plants, life cycles, body parts, and patterns of the Sun, the Moon and the stars' },
  'S4~MN': { name: 'Minnesota', list: 'inquiry magnets wcycle erosion spheres layers resources inherit', mix: { ps: 5, es: 12, ls: 3 }, what: 'magnets, the water cycle, erosion, Earth\'s systems, rock layers, energy resources and inherited traits' },
  'S3~MS': { name: 'Mississippi', list: 'inquiry parts traits survive matter water particles forces magnets soil land spheres res', mix: { ps: 9, es: 6, ls: 5 }, what: 'plant and animal parts, traits, states of matter, forces, magnets, rocks and soil, landforms and natural resources' },
  'S4~MS': { name: 'Mississippi', list: 'inquiry body cycles heat circuits lightrays sound wcycle weather erosion impact resources', mix: { ps: 8, es: 8, ls: 4 }, what: 'the human body, life cycles, heat, circuits, light, sound, the water cycle, weather, erosion and natural resources' },
  'S3~MO': { name: 'Missouri', list: 'inquiry matter water magnets parts lifecycle traits weather climate', mix: { ps: 8, es: 5, ls: 7 }, what: 'states of matter, magnets, body parts, life cycles, traits, weather and climate' },
  'S4~MO': { name: 'Missouri', list: 'inquiry speed forces machines etransfer waves structures senses layers erosion maps', mix: { ps: 9, es: 7, ls: 4 }, what: 'speed, forces, simple machines, energy, waves, structures and senses, rock layers and erosion' },
  'S3~NC': { name: 'North Carolina', list: 'inquiry matter water forces motion gravity lightheat body plants soil spheres sky sun stars', mix: { ps: 9, es: 7, ls: 4 }, what: 'matter, forces, heat, the human body, plants, soil, land and water, and the solar system' },
  'S4~NC': { name: 'North Carolina', list: 'inquiry magnets circuits light lightrays structures senses layers seasonsky sky rocks erosion impact', mix: { ps: 7, es: 9, ls: 4 }, what: 'magnets, circuits, light, structures and senses, fossils, the Moon, rocks and minerals, erosion, and people and nature' },
  'S3~OH': { name: 'Ohio', list: 'inquiry matter water energy soil res sources traits lifecycle', mix: { ps: 9, es: 6, ls: 5 }, what: 'matter, forms of energy, rocks and soil, natural resources, traits and life cycles' },
  'S4~OH': { name: 'Ohio', list: 'inquiry matter mix etransfer heat circuits erosion maps living layers', mix: { ps: 9, es: 8, ls: 3 }, what: 'matter, how energy moves, heat, circuits, landforms, erosion, changing environments and fossils' },
  'S3~TN': { name: 'Tennessee', list: 'inquiry particles water magnets gravity energy circuits parts lifecycle groups sky spheres wcycle weather climate', mix: { ps: 8, es: 7, ls: 5 }, what: 'the particles in matter, magnets, energy, circuits, animal groups, the solar system, the water cycle and weather' },
  'S4~TN': { name: 'Tennessee', list: 'inquiry speed etransfer waves light lightrays webs living layers erosion maps resources impact', mix: { ps: 8, es: 8, ls: 4 }, what: 'energy, waves, light, food webs, changing environments, fossils, erosion, maps and natural resources' },
  'S3~VA': { name: 'Virginia', list: 'inquiry forces machines mix water survive fossils food soil wcycle impact', mix: { ps: 8, es: 6, ls: 6 }, what: 'forces, simple machines, mixing with water, habitats, fossils, food chains, soil, the water cycle, and people and nature' },
  'S4~VA': { name: 'Virginia', list: 'inquiry structures flowers webs living weather planets seasonsky sky ocean resources impact', mix: { ps: 2, es: 11, ls: 7 }, what: 'plants, food webs, weather, the planets, seasons and the Moon, the ocean and natural resources' }
};
/* Grade 5 (2026-12-29): every state has a list, read from its own standards (sources in the project notes, "Grade 5 science lists").
   NAT5 = the grade 5 list of the national framework (NGSS), which these states and DC adopted or wrote into their own standards:
   AK AR CA CO CT DE DC HI IL IN IA KS KY LA ME MD MI MT NE NV NH NJ NM NY ND OR RI SC SD VT WA WI. The others add to it or
   have their own list. mix and what are used only where the state has no science test in grade 5 (ownTest). */
const NAT5 = 'nos matter part change mix stars sky grow eco spheres protect design', put5 = (st, name, list, what, mix) => { SCI_OWN['S5~' + st] = { name, list, mix: mix || { me: 6, fme: 3, es: 7, oe: 4 }, what }; };
const W5 = 'matter and its particles, mixtures, chemical changes, the Sun and stars, energy in living things, ecosystems and Earth\'s water';
for (const st of 'AK AR CA CO CT DE DC HI IL IA KS LA ME MD MI MT NE NV NH NJ NM NY OR RI SD VT WA'.split(' ')) put5(st, st, NAT5, W5);
for (const [st, n] of [['IN', 'Indiana'], ['KY', 'Kentucky'], ['ND', 'North Dakota'], ['SC', 'South Carolina'], ['WI', 'Wisconsin']]) put5(st, n, NAT5, W5);
put5('AL', 'Alabama', 'nos matter part change mix force stars sky moon grow eco spheres protect design', 'matter and its particles, mixtures, chemical changes, forces, the Sun, the Moon and stars, ecosystems and Earth\'s water');
put5('WY', 'Wyoming', NAT5.replace('sky', 'sky moon'), W5);
put5('OK', 'Oklahoma', NAT5.replace('sky', 'sky moon'));
put5('ID', 'Idaho', NAT5.replace('eco', 'eco past traits'));
put5('MA', 'Massachusetts', NAT5.replace('spheres', 'spheres water'));
put5('MO', 'Missouri', NAT5.replace('stars sky', 'light stars sky seasons').replace('grow', 'organs grow'));
put5('PA', 'Pennsylvania', NAT5.replace('protect', 'protect fuels'));
put5('WV', 'West Virginia', NAT5.replace('protect', 'plates protect fuels'));
put5('AZ', 'Arizona', 'nos part change mix force static kinetic stars sky moon traits past eco design');
put5('FL', 'Florida', 'nos matter states mix energy circuit static force water wx solar organs plants adapt past');
put5('GA', 'Georgia', 'nos land plates change mix states circuit static classify traits gcells microbes design');
put5('MN', 'Minnesota', 'nos matter part change mix energy circuit kinetic grow eco past stars sky design');
put5('MS', 'Mississippi', 'nos matter part change mix states force motion grow eco solar stars sky moon seasons protect design');
put5('NC', 'North Carolina', 'nos part change states force motion organs gcells eco traits wx water');
put5('OH', 'Ohio', 'nos solar stars sky seasons eco grow force motion light sound');
put5('TN', 'Tennessee', 'nos part change states force motion traits adapt solar stars sky moon seasons design');
put5('TX', 'Texas', 'nos matter part mix force energy circuit light sky water land protect eco adapt traits');
put5('UT', 'Utah', 'nos plates spheres land part matter change mix grow eco protect design');
put5('VA', 'Virginia', 'nos energy force kinetic motion circuit static sound light matter part states mix plates rocks land fuels past');
/* A grade 5 state test that also covers earlier grades: the topics from those grades, which the practice page shows in a group of
   their own after the state's grade 5 topics. States whose test covers grade 5 only, or where the state does not say, have none. */
const ALSO5 = {}, also5 = (sts, from, ids) => sts.split(' ').forEach(st => { const own = SCI_OWN['S5~' + st].list.split(' '); ALSO5['S5~' + st] = { from, ids: ids.split(' ').filter(i => !own.includes(i)).join(' ') }; });
also5('AK CA CT DC HI ID IL MA MD MI MN MO MT NV NH NJ NM NY OR PA RI SD VT WA WV', 'grades 3 and 4', 'force static kinetic energy circuit light wx land plates fuels plants adapt traits past');
also5('AZ', 'grades 3 and 4', 'energy light sound circuit fuels spheres rocks land plates water wx plants adapt grow');
also5('TX', 'grades 3 and 4', 'seasons moon states wx fuels');
also5('FL', 'grades 3 and 4', 'light sky moon land rocks fuels classify eco');
also5('VA', 'grade 4', 'wx water spheres solar sky seasons moon plants adapt grow eco protect');
/* Grades 6, 7 and 8 (2026-12-29). Read from each state's own standards (sources in the project notes, "Grade 6 and 7 science lists").
   21 states say what each of the two grades teaches, and each has a list here. California, Arkansas and Nebraska teach the two lists we
   already had. The other states and DC (BAND68) set one list for grades 6 to 8 and let schools choose the year, so their families
   see our own order first, a note that says so, and then every other middle school topic. Topics are shared by items/s68-share.js.
   TOP68: the subject area of each topic and the words for it in the description of the 20-question practice test. */
const TOP68 = Object.fromEntries(`
  ps: atoms=atoms; react=chemical reactions; conserve=conservation of matter; states=states of matter; thermal=thermal energy; kinetic=kinetic energy; forces=forces; fields=magnets; energy=forms of energy; waves=waves; motion=motion graphs; density=density; ptable=the periodic table; etrans=heat transfer; light=light; sound=sound; circuits=electric circuits; machines=simple machines; mixsol=mixtures; acids=acids and bases; static=static electricity; lenses=lenses and color; engineer=engineering design; systems=technology systems
  es: wcycle=the water cycle; airmass=weather; climate=climate; impact=how people change the environment; rocks=the rock cycle; plates=plate tectonics; resources=natural resources; moon=Moon phases; solar=the solar system; strata=rock layers; stars=stars; soil=soil; ocean=the ocean; atmos=the layers of the atmosphere; sheds=watersheds; interior=Earth's layers
  ls: cells=cells; body=body systems; repro=reproduction; growth=growth; photo=photosynthesis; popul=how living things interact; cycles=food webs; biodiv=changing ecosystems; genes=genes; natsel=natural selection; evid=fossils; cellorg=classifying living things; heredity=heredity; biomes=biomes; mitosis=cell division; germs=germs and disease`.trim().split('\n').flatMap(l => { const [c, r] = l.trim().split(': '); return r.split('; ').map(x => { const [id, w] = x.split('='); return [id, [c, w]]; }); }));
const put68 = (g, st, name, list) => { const ids = list.split(' '), on = ids.filter(i => TOP68[i]), mix = { ps: 0, es: 0, ls: 0 };
  for (const i of on) mix[TOP68[i][0]]++;
  // 20 questions in proportion to the topics of each area; an area with any topic gets at least two.
  const want = Object.fromEntries(Object.keys(mix).map(c => [c, 20 * mix[c] / on.length])); for (const c in mix) mix[c] = mix[c] ? Math.max(2, Math.floor(want[c])) : 0;
  for (let left = 20 - mix.ps - mix.es - mix.ls; left; left += left > 0 ? -1 : 1) { const c = Object.keys(mix).filter(x => mix[x]).sort((a, b) => left > 0 ? (want[b] - mix[b]) - (want[a] - mix[a]) : (want[a] - mix[a]) - (want[b] - mix[b]))[0]; mix[c] += left > 0 ? 1 : -1; }
  const step = Math.max(1, on.length / 6), some = []; for (let i = 0; i < on.length && some.length < 6; i += step) some.push(TOP68[on[Math.floor(i)]][1]);
  SCI_OWN[`S${g}~${st}`] = { name, list, mix, what: some.slice(0, -1).join(', ') + ' and ' + some[some.length - 1] }; };
for (const [st, name, six, seven] of [
  ['AL', 'Alabama', 'moon solar strata rocks plates wcycle airmass climate impact', 'cells mitosis body photo cycles popul biodiv repro genes heredity evid natsel'],
  ['AZ', 'Arizona', 'practice atoms states fields energy climate solar moon cycles popul biodiv impact', 'practice fields forces rocks wcycle plates airmass cellorg cells body photo'],
  ['DE', 'Delaware', 'strata evid rocks plates resources moon solar forces fields body engineer', 'cells repro growth genes evid natsel atoms react conserve states engineer'],
  ['FL', 'Florida', 'practice rocks etrans wcycle atmos airmass climate energy motion forces cells body cellorg', 'practice strata rocks plates impact light waves etrans energy evid natsel genes heredity mitosis popul cycles biodiv'],
  ['GA', 'Georgia', 'practice stars solar moon wcycle ocean atmos airmass climate rocks soil plates strata resources', 'practice cellorg cells body genes repro heredity popul cycles biomes biodiv evid natsel'],
  ['IN', 'Indiana', 'waves light photo popul cycles biodiv moon solar engineer', 'forces fields energy kinetic thermal etrans cells body strata rocks plates resources engineer'],
  ['IA', 'Iowa', 'states thermal etrans waves light cells body strata rocks plates resources engineer', 'forces fields energy kinetic thermal repro popul cycles biodiv moon solar wcycle engineer'],
  ['KY', 'Kentucky', 'atoms states forces solar moon photo popul cycles rocks plates wcycle airmass climate', 'react conserve forces fields energy kinetic thermal waves cells body'],
  ['LA', 'Louisiana', 'atoms forces fields energy kinetic waves moon solar cells popul cycles', 'react conserve states thermal wcycle airmass climate body photo biodiv repro growth natsel'],
  ['MA', 'Massachusetts', 'moon stars solar strata plates cells body evid react density mixsol waves engineer', 'rocks wcycle plates impact repro growth popul cycles biodiv fields kinetic energy thermal etrans systems engineer'],
  ['MN', 'Minnesota', 'practice solar moon stars strata rocks plates wcycle airmass climate resources impact', 'practice cells body photo popul cycles biodiv repro genes heredity evid natsel impact'],
  ['MS', 'Mississippi', 'practice cellorg cells cycles popul biodiv forces motion energy solar stars', 'practice cycles photo atoms ptable states density react conserve wcycle airmass climate impact moon'],
  ['NC', 'North Carolina', 'practice atoms states etrans circuits waves light sound photo cycles solar moon plates rocks soil impact', 'practice motion forces energy machines cells body repro genes heredity atmos airmass climate wcycle'],
  ['OH', 'Ohio', 'practice soil rocks cells cellorg atoms states energy motion', 'practice wcycle ocean atmos moon cycles biomes ptable react conserve energy etrans'],
  ['OK', 'Oklahoma', 'states thermal etrans light waves cells body strata rocks plates wcycle airmass climate', 'atoms react conserve kinetic energy photo popul cycles biodiv resources impact'],
  ['SC', 'South Carolina', 'states thermal etrans light waves cells body strata rocks plates wcycle airmass climate', 'atoms react conserve kinetic energy photo popul cycles biodiv resources impact'],
  ['TN', 'Tennessee', 'energy kinetic etrans popul cycles biomes biodiv ocean wcycle airmass climate resources impact', 'atoms ptable mixsol states react conserve cells mitosis body photo repro genes heredity'],
  ['TX', 'Texas', 'practice states mixsol ptable density react forces energy waves moon rocks plates resources popul cycles biodiv cells cellorg', 'practice ptable react mixsol motion forces thermal etrans solar plates sheds ocean cycles body repro natsel cellorg'],
  ['UT', 'Utah', 'solar moon atoms states thermal wcycle airmass climate popul cycles biodiv', 'forces fields rocks plates strata cells body repro growth genes evid natsel'],
  ['VA', 'Virginia', 'practice solar moon energy etrans atoms wcycle atmos airmass sheds resources impact', 'practice cells mitosis cellorg photo cycles popul biomes biodiv impact heredity genes natsel evid'],
  ['WV', 'West Virginia', 'atoms ptable waves photo popul cycles moon solar airmass climate plates engineer', 'energy thermal etrans forces fields cells body rocks wcycle resources strata plates engineer']
]) { put68(6, st, name, six); put68(7, st, name, seven); }
const BAND68 = 'AK CO CT DC HI ID IL KS ME MD MI MO MT NV NH NJ NM NY ND OR PA RI SD VT WA WI WY';
window.OWL_SCI_BAND = Object.fromEntries([6, 7, 8].flatMap(g => (BAND68 + ' DE').split(' ').map(st => [`S${g}~${st}`, 1])));
/* Delaware's list is the state's own (item specifications of May 2019, Appendix A, "Delaware has set the specific grade-level
   expectations"), and its grade 8 test follows it. But each district picks its program, and several use OpenSciEd, which has another
   order. So Delaware has a list and the note that schools choose. */
// Grade 8. Where the state's grade 8 test also covers grades 6 and 7, their topics come next, as "Also on your state's test".
for (const [st, name, list, also] of [
  ['AL', 'Alabama', 'atoms states mixsol ptable react conserve forces fields energy circuits waves light sound'],
  ['AZ', 'Arizona', 'practice react density energy waves strata plates resources genes natsel', 1],
  ['DE', 'Delaware', 'energy kinetic thermal etrans waves light photo popul cycles biodiv rocks wcycle airmass climate impact'],
  ['FL', 'Florida', 'practice stars solar moon light atoms density ptable acids mixsol react conserve photo cycles', 1],
  ['GA', 'Georgia', 'practice mixsol states density atoms ptable react conserve energy thermal etrans motion forces fields static circuits waves light sound lenses'],
  ['IN', 'Indiana', 'atoms react conserve states growth genes repro evid natsel wcycle airmass climate impact engineer'],
  ['IA', 'Iowa', 'atoms react conserve photo growth genes repro evid natsel airmass climate impact engineer'],
  ['KY', 'Kentucky', 'repro growth cycles biodiv genes evid natsel strata plates resources impact engineer'],
  ['LA', 'Louisiana', 'atoms react thermal kinetic strata rocks plates resources impact growth genes evid natsel'],
  ['MA', 'Massachusetts', 'moon solar plates airmass climate resources impact growth photo genes repro heredity natsel atoms react conserve states forces engineer', 1],
  ['MN', 'Minnesota', 'practice ptable atoms react conserve thermal etrans energy forces fields waves light', 1],
  ['MS', 'Mississippi', 'practice genes heredity mitosis repro natsel evid waves light sound strata plates soil sheds resources impact'],
  ['NC', 'North Carolina', 'practice atoms ptable react conserve germs popul cycles evid natsel strata wcycle ocean sheds resources climate impact'],
  ['OH', 'Ohio', 'practice interior plates strata evid natsel repro genes heredity fields forces'],
  ['OK', 'Oklahoma', 'forces fields waves repro growth genes evid natsel moon solar'],
  ['SC', 'South Carolina', 'forces fields waves repro growth genes evid natsel moon solar'],
  ['TN', 'Tennessee', 'atoms stars solar fields forces motion waves evid natsel strata interior plates'],
  ['TX', 'Texas', 'practice mixsol ptable acids conserve react forces waves light stars airmass ocean climate impact cycles biodiv cells genes natsel', 1],
  ['UT', 'Utah', 'atoms react conserve states energy kinetic waves photo cycles resources climate impact plates engineer'],
  ['VA', 'Virginia', 'practice atoms ptable react conserve density states energy thermal etrans waves light sound lenses motion forces fields static circuits', 1],
  ['WV', 'West Virginia', 'repro growth genes natsel evid atoms states react conserve impact engineer', 1]
]) { put68(8, st, name, list); if (!also) continue; const own = list.split(' '), prev = `${SCI_OWN['S6~' + st].list} ${SCI_OWN['S7~' + st].list}`.split(' ');
  ALSO5['S8~' + st] = { from: 'grades 6 and 7', ids: [...new Set(prev)].filter(i => i !== 'practice' && !own.includes(i)).join(' ') }; }
ALSO5['S7~KY'] = { from: 'grade 6', ids: SCI_OWN['S6~KY'].list.split(' ').filter(i => !SCI_OWN['S7~KY'].list.split(' ').includes(i)).join(' ') }; // Kentucky's grade 7 test covers grades 6 and 7
window.OWL_SCI_ALSO = ALSO5;
window.OWL_SCI_LIST = Object.fromEntries(Object.entries(SCI_OWN).map(([k, v]) => [k, v.list]));
const ownTest = (state, grade) => { const k = 'S' + grade, o = SCI_OWN[k + '~' + state], B = window.OWL_BANK && window.OWL_BANK[k], TP = window.OWL_TOPICS; if (!o || !B || !TP || !TP[k]) return null;
  const ids = o.list.split(' '), ts = TP[k].filter(t => ids.includes(t.id)), hit = it => ts.some(t => TP.match(t, it)); let n = -1, off = new Set();
  const badSets = () => { const l = B.items || []; if (l.length !== n){ n = l.length; off = new Set(); for (const it of l) if (it.psg && !hit(it)) [].concat(it.psg).forEach(p => off.add(p)); } return off; };
  return { len: 20, mix: o.mix, cats: +grade === 5 ? sciTX.cats : { ps: 'Physical science', ls: 'Life science', es: 'Earth and space science' }, tips: sciGen.grades[grade].tips || sciGen.tips, own: true,
    onTest: it => hit(it) && !(it.psg && [].concat(it.psg).some(p => badSets().has(p))),
    about(g){ return `A mixed science practice test for Grade ${g}: 20 questions on the topics ${o.name} lists for this grade, such as ${o.what}. ${+g > 5 ? 'Most tests include' : 'Each test includes'} one investigation set: a short story about an investigation with a data table, 5 questions that use the data and 1 short written answer. ${o.name} has no state science test in this grade, so this is general science practice.`; } }; };
if (ST) { const base = ST.profile;
  ST.profile = (state, subject, grade) => base(state, subject, grade) || (subject === 'sci' && state === 'FL' && flOwn[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'SCI', name: 'Science', grade, ...sciGen, ...flOwn[grade], extra: [], grades: undefined } : null) || (o => o ? { key: 'SCI', name: 'Science', grade, ...sciGen, ...o, extra: [], grades: undefined } : null)(subject === 'sci' ? ownTest(state, grade) : null) || (subject === 'sci' && sciGen.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'SCI', name: 'Science', grade, ...sciGen, ...sciGen.grades[grade], extra: [], grades: undefined } : null); }
// Questions written only for one state's own standards stay on that state's test and in topic practice: flag nc = North
// Carolina (items/s5-nc.js, items/s8-nc.js), flag oh = Ohio (items/s5-oh.js, items/s8-oh.js), flag ok = Oklahoma's
// three-question clusters (items/s5-ok.js, items/s8-ok.js), flag pa = Pennsylvania's technology, engineering and
// environment questions (items/s5-pa.js, items/s8-pa.js), flag tn = Tennessee (items/s3-tn.js to items/s8-tn.js), flag ut = Utah's clusters (items/s5-ut.js, items/s8-ut.js), flag va = Virginia (items/s5-va.js, items/s8-va.js), flag wi = Wisconsin's
// engineering questions (items/s4-wi.js, items/s8-wi.js), flag fl3 = Florida's own grade 3 and 4 topics (items/s3-fl.js ...), flag pool = topics that only some states teach (items/s3-pool.js, s4-pool.js).
// Every other state's science test leaves them out. Two exceptions: Ohio also uses North Carolina's
// speed-and-position questions (PS.5.2.2), and Wisconsin grade 8 also uses Pennsylvania's technology and engineering questions.
/* Build-a-bar-graph questions (type 'bars', added to science 2026-12-26) appear in the general science practice of
   every state, and on a state-named science test only where the state's own documents list a graphing item:
   Connecticut ("graphs and simulations"), Nevada ("graphing") and South Carolina ("bar graph"); see the notes on
   those states above. New Jersey lists graphing too, but its test here is built only from scenario sets. */
const GRAPH_OK = new Set(['CT', 'NV', 'SC']);
/* Simulation questions (fig k 'sim', items/sci-sim.js, added 2026-12-26: the child runs trials and collects the data)
   follow the same rule: general science practice in every state, and a state-named test only where the state's own
   documents list simulations: Massachusetts (every task in the 2027 design), Minnesota (one on each 2025 form),
   Connecticut ("graphs and simulations"), Ohio (practice site and practice tests) and Oregon (OSAS Science Test
   Overview); see the notes on those states above.
   A simulation with a PLAN (a task's own list of trials, e.g. the Massachusetts tasks that Tennessee and Utah also
   use) stays on every state's test: where simulations are off, the profile flag simFixed makes the same figure a
   finished data table of the planned trials (items/sci-sim.js), so the questions read the same data either way. */
const SIM_OK = new Set(['MA', 'MN', 'CT', 'OH', 'OR']);
const isSim = it => !!it.fig && it.fig.k === 'sim';
const simPlan = it => !!(window.OWL_SIM && window.OWL_SIM.plan && window.OWL_SIM.plan(it.fig.id));
/* Connecticut, Minnesota and Oregon: every full practice test has at least one set with a simulation, while the child
   still has one they have not seen. All three build their tests from forced set quotas, so the profile flag wantSet
   makes the first of those sets a simulation set when a new one fits (app.js). The test looks at the whole set,
   because a set's first question may not show the simulation. */
const SIM_WANT = new Set(['CT', 'MN', 'OR']);
const SIM_SETS = window.OWL_MEMO();
const inSimSet = it => { if (!it.psg || typeof it.psg !== 'string') return false;
  if (!SIM_SETS.all){ const l = SIM_SETS.all = new Set(); for (const k of Object.keys(window.OWL_BANK || {})) if (/^S\d$/.test(k)) for (const x of window.OWL_BANK[k].items || []) if (typeof x.psg === 'string' && isSim(x)) l.add(x.psg); }
  return SIM_SETS.all.has(it.psg); };
if (ST) { const baseX = ST.profile;
  ST.profile = (state, subject, grade) => { const P = baseX(state, subject, grade); if (!P || subject !== 'sci') return P;
    const noBars = P.key !== 'SCI' && !GRAPH_OK.has(state), noSim = P.key !== 'SCI' && !SIM_OK.has(state);
    const on = P.onTest, mine = it => it.nc ? state === 'NC' || (state === 'OH' && gaCode(it) === 'PS.5.2.2') : it.oh ? state === 'OH' : it.ok ? state === 'OK' : it.pa ? state === 'PA' || (state === 'WI' && +grade === 8) : it.tn ? state === 'TN' : it.ut ? state === 'UT' : it.va ? state === 'VA' : it.wi ? state === 'WI' : it.pool || it.fl3 ? !!P.own || (!!it.fl3 && state === 'FL') || poolOn(state, +grade, it) : true;
    const simQ = P.key !== 'SCI' && SIM_WANT.has(state) ? { wantSet: inSimSet } : {};
    return { ...P, ...simQ, simFixed: noSim, onTest: it => mine(it) && !(noBars && it.type === 'bars') && !(noSim && isSim(it) && !simPlan(it)) && (!on || on(it)) }; }; }
}
