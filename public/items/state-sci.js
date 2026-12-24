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
const TX8 = Object.fromEntries(Object.entries({
  me: 'SC.8.P.8.4 SC.8.P.8.5 MS-PS1-1 MS-PS1-2 MS-PS1-5',
  fme: 'MS-PS2-1 MS-PS2-2 MS-PS3-1 MS-PS3-2 MS-PS4-1 MS-PS4-2 SC.6.P.12.1 SC.7.P.11.2 SC.7.P.10.1 MS-PS3-3 MS-PS3-4 MS-PS3-5',
  es: 'SC.8.E.5.5 MS-ESS1-1 MS-ESS1-2 MS-ESS1-3 MS-PS2-4 MS-ESS1-4 MS-ESS2-3 MS-ESS3-2 MS-ESS2-5 MS-ESS2-6',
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
  about(g){ return `Built like the Grade ${g} MCAS Science and Technology/Engineering test design that starts in spring 2027: five tasks, each with a short story about an investigation or a design problem, a data table and 8 questions (6 one-point questions, 1 two-part question and 1 written answer). On the real test, students collect the data themselves in an on-screen simulation. Owlmark does not have simulations, so each task gives the data in a table.`; },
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
const GA8 = { 'MS-PS1-1': 'mt', 'MS-PS1-2': 'mt', 'MS-PS1-4': 'mt', 'MS-PS1-5': 'mt', 'SC.8.P.8.4': 'mt', 'SC.8.P.8.5': 'mt',
  'MS-PS3-1': 'en', 'MS-PS3-2': 'en', 'MS-PS3-3': 'en', 'MS-PS3-4': 'en', 'MS-PS3-5': 'en', 'SC.7.P.11.2': 'en',
  'SC.6.P.12.1': 'mo', 'MS-PS2-1': 'mo', 'MS-PS2-2': 'mo',
  'MS-PS4-1': 'wv', 'MS-PS4-2': 'wv', 'MS-PS4-3': 'wv', 'SC.7.P.10.1': 'wv', 'S8P4.e': 'wv', 'S8P4.g': 'wv', 'S8P4.c': 'wv',
  'MS-PS2-3': 'fc', 'MS-PS2-4': 'fc', 'MS-PS2-5': 'fc', 'S8P5.b': 'fc' };
const ga8Two = it => gaRich(it) && (it.points || 1) > 1, ga8One = it => gaRich(it) && (it.points || 1) === 1;
const sciGA = {
  short: 'Georgia Milestones Science', test: 'Georgia Milestones Science practice', minutes: 0, timeNote: 'no timer on this practice test',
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
if (ST) { const base = ST.profile;
  ST.profile = (state, subject, grade) => base(state, subject, grade) || (subject === 'sci' && sciGen.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'SCI', name: 'Science', grade, ...sciGen, ...sciGen.grades[grade], extra: [], grades: undefined } : null); }
}
