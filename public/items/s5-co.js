/* Colorado CMAS Science, grade 5: the parts of the Colorado test that Owlmark's grade 5 science bank did not have.
   These questions are NOT added to the grade 5 bank. They sit in window.OWL_CO_SCI[5] and reach a test only through the
   Colorado profile (state-sci.js, prof.extra), so no other state's test and no topic set shows them.

   WHY (Colorado Department of Education, "CMAS Science Grade 5 Assessment Framework", September 2024; 2024-25 CMAS
   Technical Report, Appendix A blueprint and Appendix K form counts; CMAS Grade 5 Science Paper Practice Resource,
   2027, read for structure only):
   - The grade 5 test covers the grade 5 standards only. 51 points: Physical Science 35%, Physical/Life Science 24%,
     Earth and Space Science 41%.
   - Three clusters (7 to 9 points each, one per reporting category), two mini clusters (6 points each) and
     stand-alone questions (15 points). Constructed response (a written answer worth 2 points) is 47% of the points:
     12 of the 39 questions on the spring 2025 form.
   So this file holds: (1) two written answers, 2 points each, for each of Owlmark's eight investigation sets on grade 5
   standards (a Colorado cluster = four of the set's one-point questions + these two); (2) four mini clusters, each a
   short account with data, two one-point questions and two written answers; (3) six stand-alone written answers.

   Every storyline, table and question is Owlmark's own. The data are made up for practice and agree with the science
   below. No state or vendor question was copied.

   FACTS CHECKED (2026-12-24, plus the sources listed in s5.js, s5-md.js and s5-md3.js):
   - Next Generation Science Standards, grade 5 performance expectations and clarification statements
     (nextgenscience.org): 5-PS1-1 (matter is made of particles too small to be seen; examples include adding air to
     expand a basketball and compressing air in a syringe), 5-PS2-1 (the gravitational force of Earth on objects is
     directed down, toward the center of Earth), 5-ESS1-2 (patterns of daily changes in the length and direction of
     shadows, day and night, and the seasonal appearance of some stars), 5-ESS2-1 (the geosphere, biosphere,
     hydrosphere and atmosphere interact), 5-ESS3-1, 5-PS3-1.
   - U.S. Geological Survey, Fact Sheet 2025-3036, "Applying U.S. Geological Survey Science to Understand Effects to
     Water Supply in the Upper Colorado River Basin": in the high mountains of Colorado and Wyoming most precipitation
     falls as snow, and the snowpack acts as a natural reservoir. https://pubs.usgs.gov/publication/fs20253036/full
   - timeanddate.com, Denver sunrise and sunset: the day is about 14 hours 59 minutes long at the June solstice and
     5 hours 38 minutes shorter at the December solstice (about 9 hours 21 minutes).
     https://timeanddate.com/sun/usa/denver?month=6
   - Midday shadow of a 1-meter stick in Denver (latitude 39.7 degrees north, axis tilt 23.4 degrees): worked out by
     Owlmark from the height of the midday Sun: about 74 degrees in late June (shadow about 0.3 m), about 50 degrees
     in late March and September (about 0.8 m), about 27 degrees in late December (about 2.0 m).
   - Air has mass (about 1.2 grams per liter near sea level), so a ball of fixed size gains a little mass when more
     air is pumped into it (OpenStax, College Physics 2e, Table 11.1, density of air). */
{
const { mc, drag, drop } = window.OWL_SCI;
const M = 'me', E = 'es', O = 'oe', B = window.OWL_BANK.S5;
const A = code => ({ 'FL-BEST': code, TEKS: code });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
// A Colorado constructed response: 2 points, scored by a parent with a two-line checklist.
const cr = (id, cat, code, psg, stem, plan, rubric, model, x) => ({ id, cat, ...(psg ? { psg } : {}), type: 'write', scr: true, points: 2, nat: true, pe: code, align: A(code), stem, plan, rubric, model, len: 'Write two or three sentences.', diff: 3, ...(x || {}) });
const X = (psg, code) => ({ psg, pe: code, nat: true, diff: 2 });

Object.assign(B.passages, {
  co5ball: { title: 'Air in the Ball', paras: [
    'A playground ball has gone soft. Before pumping it up, a class sets the ball on a balance and finds its mass. Then the students add air with a hand pump, 10 pumps at a time, and find the mass again after each round. The ball stays the same size, but it feels firmer each time, and the pump handle gets harder to push.',
    'One student also fills a plastic syringe with air, blocks the tip with her thumb and pushes on the plunger. The plunger slides in part of the way. When she lets go, it springs back.',
    'The table shows the measurements for the ball.'],
    fig: tbl(['Pumps of air added', 'Mass of the ball', 'How the ball feels'], [['0', '410.0 grams', 'Soft'], ['10', '411.2 grams', 'A little firm'], ['20', '412.4 grams', 'Firm'], ['30', '413.6 grams', 'Very firm']], 'Pumping up a ball') },
  co5drop: { title: 'Which Way Is Down?', paras: [
    'A fifth-grade class in Colorado has pen pals at schools in three other parts of the world. On the same day, one student at each school holds a tennis ball at shoulder height, lets go and records what the ball does.',
    'The classes share their results on a video call. Then they mark the four schools on a globe. On the globe, the school in Australia is on the bottom half. The students there look as if they are standing upside down.',
    'The table shows what each class recorded.'],
    fig: tbl(['School', 'Where it is on the globe', 'What the ball did'], [['Colorado, United States', 'Top half', 'Fell straight to the ground at the student\'s feet'], ['Ecuador', 'On the equator, around the middle', 'Fell straight to the ground at the student\'s feet'], ['Australia', 'Bottom half', 'Fell straight to the ground at the student\'s feet'], ['Norway', 'Near the top', 'Fell straight to the ground at the student\'s feet']], 'One test at four schools') },
  co5snow: { title: 'Snow on the Peaks', paras: [
    'High in the mountains of Colorado, most of the year\'s precipitation falls as snow. The snow piles up all winter. Scientists call it snowpack, and they describe it as a natural reservoir, because it stores water as ice and snow until warm weather returns.',
    'A class studies records from one mountain valley. At a station high on the mountain, the depth of the snowpack is measured on the first day of each month. In the valley below, a gauge measures how much water flows down the creek. The creek waters the meadows where elk graze, fills the town\'s reservoir and, over a very long time, has cut a deep canyon through the rock.',
    'The table shows one year of records.'],
    fig: tbl(['First day of', 'Depth of the snowpack', 'Flow of the creek'], [['February', '120 centimeters', '40 liters each second'], ['April', '165 centimeters', '60 liters each second'], ['May', '110 centimeters', '400 liters each second'], ['June', '30 centimeters', '900 liters each second'], ['July', '0 centimeters', '300 liters each second'], ['August', '0 centimeters', '80 liters each second']], 'Snow and water in one valley') },
  co5day: { title: 'Long Days, Short Days', paras: [
    'A student in Denver, Colorado, notices that it is dark at dinner time in December but still light at bedtime in June. She decides to collect data for a year.',
    'For the 21st day of four months, she looks up the times of sunrise and sunset and works out the hours of daylight. On each of those days she also stands a 1-meter stick straight up in the schoolyard and measures its shadow in the middle of the day, when the shadow is shortest.',
    'The table shows her data.'],
    fig: tbl(['Date', 'Hours of daylight', 'Shortest shadow of the 1-meter stick'], [['March 21', 'About 12', 'About 0.8 meter'], ['June 21', 'About 15', 'About 0.3 meter'], ['September 21', 'About 12', 'About 0.8 meter'], ['December 21', 'About 9 and a half', 'About 2.0 meters']], 'One year in Denver') }
});

window.OWL_CO_SCI = window.OWL_CO_SCI || {};
window.OWL_CO_SCI[5] = [
  // ===== Written answers for the eight clusters (two for each investigation set) =====
  cr('co5-001', M, '5-PS1-2', 'mdsugar', 'The student\'s brother repeats the test, but he leaves his dish by the window for only one day. Some water is still in the dish. How much sugar is in his dish now? Explain how you know.',
    ['How much sugar went into the water?', 'What leaves the dish when it sits by the window, and what stays?'],
    ['States that 25 grams of sugar is still in the dish', 'Explains that only the water evaporates, so the amount of sugar does not change (in the table, 25 grams of crystals were left after all the water was gone)'],
    'One good answer: There are still 25 grams of sugar in the dish. Only the water evaporates into the air. The sugar stays behind, which is why the student found 25 grams of crystals when all of her water was gone.\n\nWhy: Matter is not lost when it is mixed or when part of a mixture evaporates. Every bit of the sugar is still there.'),
  cr('co5-002', M, '5-PS1-2', 'mdsugar', 'The student wants her evidence to be more convincing. Describe one thing she could add to her investigation, and explain how it would make her evidence stronger.',
    ['What could she repeat or change?', 'Why would that make other people trust the result more?'],
    ['Describes a reasonable addition, such as repeating the test several times or testing other amounts of sugar or another solid such as salt', 'Explains why it helps: the same result again and again, or with other amounts, shows the pattern was not a mistake or an accident'],
    'One good answer: She could repeat the test three more times and also try it with 10 grams and 40 grams of sugar. If the mass of the sugar water always equals the mass of the water plus the mass of the sugar, people can trust that the result was not a mistake.\n\nWhy: Scientists repeat tests and try other amounts. A result that shows up every time is much stronger evidence than one measurement.'),
  cr('co5-003', M, '5-PS1-3', 'mdpowder', 'What is Powder X? Use the results of at least two tests to support your answer.',
    ['Which powders give each result that Powder X gave?', 'Can one powder alone explain all three results?'],
    ['Identifies Powder X as a mixture of baking soda and cornstarch', 'Supports the answer with at least two results: it fizzes with vinegar as baking soda does, and it turns blue-black with iodine (or makes the water cloudy) as cornstarch does'],
    'One good answer: Powder X is a mixture of baking soda and cornstarch. It fizzes with vinegar, and only baking soda does that. It turns blue-black with iodine and makes the water cloudy, and only cornstarch does that. No single powder gives all of these results.\n\nWhy: Each material has its own properties. Matching the test results to the known powders shows what an unknown powder is made of.'),
  cr('co5-004', M, '5-PS1-4', 'mdpowder', 'When salt is stirred into water, the salt seems to disappear, but no new substance forms. Describe a test that would show the salt is still salt, and tell what result you would expect.',
    ['How could you get the water out of the mixture?', 'What should be left behind?'],
    ['Describes a workable test, such as letting the water evaporate from a dish (or finding the mass before and after mixing)', 'States the expected result: white salt crystals are left in the dish (or the total mass is the same as the water plus the salt)'],
    'One good answer: I would pour the salt water into a dish and let the water evaporate. I expect white salt crystals to be left in the dish. That shows the salt was in the water the whole time and did not turn into something new.\n\nWhy: Dissolving mixes substances without making a new one. When the water is taken away, the dissolved solid comes back with its same properties.'),
  cr('co5-005', O, '5-LS2-1', 'mdlog', 'A robin was seen pulling an earthworm from the soil beside the log. Explain how matter that was once part of the oak tree could become part of the robin.',
    ['What happens to the wood as it rots?', 'How does matter get from the soil or the wood into a robin?'],
    ['Explains that matter from the rotting wood passes to the earthworm (decomposers break the wood down into soil, and the earthworm takes in that material)', 'Explains that the robin eats the earthworm, so the matter becomes part of the robin'],
    'One good answer: Mushrooms and other decomposers break down the dead wood, and its matter becomes part of the dark soil. Earthworms take in this rotting material as food, so some of the matter becomes part of the earthworm. When the robin eats the earthworm, that matter becomes part of the robin.\n\nWhy: Matter moves among plants, animals, decomposers and the soil. It is passed along, never used up.'),
  cr('co5-006', O, '5-LS2-1', 'mdlog', 'Suppose the principal had hauled the log away in Year 1. Predict one way this spot would be different in Year 4. Use the record to support your prediction.',
    ['What changed beside the log between Year 1 and Year 4?', 'Which of those changes depended on the log?'],
    ['Makes a reasonable prediction, such as fewer or no mushrooms, beetles and earthworms, or fewer plants and poorer soil in that spot', 'Supports it with the record: living things and plants increased as the log rotted (from a few ants and no plants in Year 1 to many mushrooms, beetles, earthworms, moss, 6 ferns and an oak seedling in Year 4)'],
    'One good answer: There would be far fewer living things in that spot. In the record, mushrooms, beetles and earthworms showed up as the log rotted, and the plants beside it went from none in Year 1 to moss, 6 ferns and an oak seedling in Year 4. Without the log, its matter would not have been returned to the soil there.\n\nWhy: Dead plants are a source of matter for decomposers, and decomposers return that matter to the soil, where plants can use it.'),
  cr('co5-007', O, '5-LS1-1', 'mdradish', 'The plants by the window gained 62 grams, but the dry soil lost only 1 gram. Explain where the material in the plants came from, and how the data support your answer.',
    ['How much mass did the soil lose? How much did the plants gain?', 'What else did the plants take in?'],
    ['States that most of the material came from air and water', 'Uses the data: the soil lost only 1 gram while the plants gained 62 grams, so the soil cannot be the main source'],
    'One good answer: Most of the material in the plants came from the air and the water. The soil lost only 1 gram, but the plants gained 62 grams, so the plants could not have been built out of soil.\n\nWhy: Plants get the materials they need for growth chiefly from air and water.'),
  cr('co5-008', O, '5-LS1-1', 'mdradish', 'A student wants to find out whether the amount of water changes how much radish plants grow. Describe how she should set up her pots, and name two things she must keep the same in every pot.',
    ['What is the one thing she should change?', 'What must stay the same so the test is fair?'],
    ['Describes pots that differ only in the amount of water (for example three pots that get a little, a medium amount and a lot of water)', 'Names two things kept the same, such as the amount of light, the amount and kind of soil, the number of seeds, the pot, or the number of weeks'],
    'One good answer: She should set up three pots and give each a different amount of water every day, such as 10, 30 and 60 milliliters. Every pot must get the same light at the window and the same amount of dry soil, and she should plant the same number of seeds in each.\n\nWhy: In a fair test only one thing is changed. Then any difference in the results is caused by that one thing.'),
  cr('co5-009', O, '5-LS2-1', 'mdjar', 'The snails in Jar 3 died even though the jar sat near a bright window. Use Jar 1 and Jar 3 to explain why.',
    ['What is the one difference between Jar 1 and Jar 3?', 'What do the snails get from that one thing?'],
    ['Points out that the only difference is the water plants: Jar 3 had none', 'Explains that the snails need the plants for food (and for the oxygen the plants give off), so without plants the snails could not live'],
    'One good answer: Jar 1 and Jar 3 both had snails and bright light. The only difference is that Jar 3 had no water plants. The snails eat the plants and use the oxygen the plants give off, so without plants the snails had no food and they died.\n\nWhy: Animals cannot make their own food. They depend on plants for the matter and energy they need.'),
  cr('co5-010', O, '5-PS3-1', 'mdjar', 'Light is the only thing that enters Jar 1. Explain how energy from the light gets to the snails.',
    ['What do the plants do with light?', 'How do the snails get their energy?'],
    ['Explains that the water plants use the energy of light to make their own food, so the energy is stored in the plants', 'Explains that the snails get this energy when they eat the plants (or the green film)'],
    'One good answer: The water plants use the energy of the light to make their food, so the energy is stored in the plants. When the snails eat the plants and the green film, they get that energy and use it to move, grow and stay alive.\n\nWhy: The energy in an animal\'s food was once energy from the Sun, captured by plants.'),
  cr('co5-011', E, '5-ESS2-2', 'mdwater', 'A student says, "Most of Earth\'s fresh water is in lakes and rivers, because that is where we see it." Use the second table to explain why the student is wrong.',
    ['What share of the fresh water is in lakes, rivers and other surface water?', 'Where is most of the fresh water?'],
    ['States that lakes, rivers and other surface water hold only about 1.2% of the fresh water', 'States where most fresh water is: about 68.7% in glaciers and ice caps and about 30.1% in groundwater'],
    'One good answer: The student is wrong. Lakes, rivers and other surface water hold only about 1.2% of Earth\'s fresh water. About 68.7% is frozen in glaciers and ice caps, and about 30.1% is groundwater.\n\nWhy: Most of Earth\'s fresh water is frozen or underground, so the fresh water that is easy to reach is a very small share.'),
  cr('co5-012', E, '5-ESS3-1', 'mdwater', 'The class wants to show the principal that the rain barrel protects the city\'s fresh water. Use data from the third table to make the argument for them.',
    ['In which weeks did the rain cover all of the garden\'s needs?', 'What does using rain water mean for the city\'s water?'],
    ['Uses data from the table, such as: in Weeks 1 and 3 the barrel collected more than the 20 gallons the garden used, or the barrel collected 85 gallons in four weeks', 'Concludes that rain water took the place of city water, so less fresh water was taken from the city\'s supply'],
    'One good answer: In Week 1 the barrel collected 30 gallons and in Week 3 it collected 45 gallons, and the garden used only 20 gallons each week. In those weeks the garden needed no city water at all. Every gallon of rain the garden uses is a gallon of fresh water the city does not have to supply.\n\nWhy: Communities protect resources by using less of them. Data show whether an idea really works.'),
  cr('co5-013', E, '5-ESS1-2', 'mdshadow', 'Predict the direction and the length of the flagpole\'s shadow at 9:00 a.m. on the next sunny day. Explain how the data support your prediction.',
    ['What were the shadows like at 8:00 a.m. and at 10:00 a.m.?', 'Why should tomorrow be like today?'],
    ['Predicts a shadow between west and northwest that is between 8 and 14 meters long (about 11 meters)', 'Explains that 9:00 a.m. falls between the 8:00 and 10:00 measurements and that the pattern repeats each day'],
    'One good answer: At 9:00 a.m. the shadow should point between west and northwest and be about 11 meters long. At 8:00 a.m. it was 14 meters and pointed west, and at 10:00 a.m. it was 8 meters and pointed northwest, so 9:00 a.m. should be in between. The same pattern happens every sunny day.\n\nWhy: Shadows change in a regular daily pattern, so data from one day can be used to predict the next.'),
  cr('co5-014', E, '5-ESS1-2', 'mdshadow', 'The teacher asked the class to compare the stars of an October evening with the stars of an April evening. Explain why different stars are seen in the evening sky at different times of the year.',
    ['What does Earth do once each year?', 'Which way does the night side of Earth face in different months?'],
    ['States that Earth travels around the Sun once each year', 'Explains that because of this, the night side of Earth faces a different part of space in different months, so different stars are in the evening sky'],
    'One good answer: Earth travels around the Sun once each year. In October the night side of Earth faces one part of space, and in April it faces the opposite part. So the stars we see in the evening change with the seasons and come back at the same time each year.\n\nWhy: The yearly orbit of Earth around the Sun causes the seasonal appearance of some stars in the night sky.'),
  cr('co5-015', E, '5-ESS1-1', 'mdnight', 'Star Y gives off about the same amount of light as the Sun. Explain why Star Y looks like a faint point of light while the Sun lights the whole sky. Use data from both tables.',
    ['How far away is each star?', 'What did the two flashlight tests show?'],
    ['Uses the star data: Star Y is about 4 light-years away, while the Sun is only about 8 light-minutes away', 'Uses the hallway data: the same flashlight looked very bright at 2 meters and dim at 20 meters, so a light looks dimmer when it is farther away'],
    'One good answer: Star Y gives off about as much light as the Sun, but it is about 4 light-years away, and the Sun is only about 8 light-minutes away. In the hallway, the same kind of flashlight looked very bright at 2 meters and dim at 20 meters. In the same way, Star Y looks faint only because it is so much farther from Earth.\n\nWhy: The Sun looks bigger and brighter than other stars because it is so much closer to Earth.'),
  cr('co5-016', E, '5-ESS1-1', 'mdnight', 'Which two hallway tests show that a strong light can look just as dim as a weak light? Explain what this means for someone who compares stars only by how bright they look.',
    ['Which two tests have different lights but the same rating?', 'What else must you know before you compare two stars?'],
    ['Names Tests 2 and 4: the flashlight at 20 meters and the large lantern at 60 meters both looked dim', 'Explains that how bright a star looks does not tell how much light it gives off, because distance also matters'],
    'One good answer: Tests 2 and 4. The flashlight at 20 meters and the large lantern at 60 meters both looked dim, even though the lantern gives off much more light. So a person cannot tell how much light a star gives off just from how bright it looks. The distance to the star has to be known too.\n\nWhy: How bright a star appears depends on both the light it gives off and its distance from Earth.'),

  // ===== Mini cluster: Air in the Ball (Physical Science, 5-PS1-1) =====
  mc('co5-101', M, '5-PS1-1', 'What do the mass measurements show about air?', ['Air is matter, because it has mass.', 'Air has no mass until it is squeezed.', 'The pump adds heat, and heat has mass.', 'Rubber gets heavier when it is stretched.'],
    'Step 1: Read down the mass column in the table and ask what was added between one row and the next.\nStep 2: The only thing added was air: 10 pumps each time. The mass went up each time, from 410.0 to 411.2 to 412.4 to 413.6 grams.\nStep 3: Something that adds mass is matter. So the table shows that air is matter and has mass.\nWhy: Matter is anything that has mass and takes up space. Air is matter even though it cannot be seen.', X('co5ball', '5-PS1-1')),
  mc('co5-102', M, '5-PS1-1', 'The class adds 10 more pumps of air, for 40 pumps in all. Based on the pattern in the table, what should the mass of the ball be?', ['414.8 grams', '413.6 grams', '415.0 grams', '423.6 grams'],
    'Step 1: In the table, find how much the mass changes each time 10 pumps are added.\nStep 2: 411.2 − 410.0 = 1.2, 412.4 − 411.2 = 1.2 and 413.6 − 412.4 = 1.2. Each 10 pumps adds 1.2 grams.\nStep 3: Add 1.2 grams to the last row: 413.6 + 1.2 = 414.8 grams.\nWhy: The same amount of air has the same mass each time, so the mass rises by equal steps.', X('co5ball', '5-PS1-1')),
  cr('co5-103', M, '5-PS1-1', 'co5ball', 'Explain why the plunger of the syringe can be pushed in part of the way. Use the idea that air is made of particles too small to be seen.',
    ['What is between the particles of air?', 'What happens to the particles when the plunger is pushed?'],
    ['States that the particles of air are spread out, with empty space between them', 'Explains that pushing the plunger squeezes the particles closer together (and that they push back, which is why the plunger springs out)'],
    'One good answer: Air is made of tiny particles that are far apart, with empty space between them. When the student pushes the plunger, the particles are squeezed closer together, so the air takes up less room. The particles push back on the plunger, so it springs out when she lets go.\n\nWhy: A model of matter made of particles too small to be seen explains why a gas can be squeezed into a smaller space.'),
  cr('co5-104', M, '5-PS1-1', 'co5ball', 'A student says, "Air is nothing. An empty cup has nothing in it." Use evidence from the investigation to argue against this idea.',
    ['What happened to the mass of the ball?', 'What does the firm ball or the syringe show?'],
    ['Uses the mass data: the ball gained 1.2 grams with every 10 pumps of air (from 410.0 to 413.6 grams)', 'Gives a second piece of evidence or the reasoning: the air made the ball firm (or pushed back on the plunger), so air has mass and takes up space and is matter'],
    'One good answer: Air is not nothing. Every 10 pumps of air made the ball 1.2 grams heavier, so air has mass. The air also made the ball firm and pushed the syringe plunger back out, so air takes up space. An "empty" cup is really full of air.\n\nWhy: Air is matter made of particles too small to be seen. Its mass and the space it fills are evidence that it is there.'),

  // ===== Mini cluster: Which Way Is Down? (Physical Science, 5-PS2-1) =====
  mc('co5-105', M, '5-PS2-1', 'What pattern do the results from the four schools show?', ['At every school the ball fell to the ground.', 'The ball fell fastest at the school nearest the top of the globe.', 'The ball fell only at the schools on the top half of the globe.', 'At the school in Australia the ball fell away from the ground.'],
    'Step 1: Read the last column of the table for each school, one row at a time.\nStep 2: Every row says the same thing: the ball fell straight to the ground at the student\'s feet.\nStep 3: So the pattern is that the ball fell to the ground at every school, no matter where the school is on the globe.\nWhy: Earth pulls on objects everywhere on its surface. The results are the same on the top half, the middle and the bottom half.', X('co5drop', '5-PS2-1')),
  drop('co5-106', M, '5-PS2-1', 'Complete the sentences about the four tennis balls.', 'At each school, the ball fell toward the {0}. If arrows are drawn on the globe to show the way each ball fell, all four arrows point toward {1}.',
    [['ground', 'sky', 'equator'], ['the center of Earth', 'the bottom of the globe', 'the North Pole']], ['ground', 'the center of Earth'],
    'Step 1: Use the table for the first blank and picture the globe for the second blank.\nStep 2: The table says every ball fell to the ground at the student\'s feet.\nStep 3: The ground is the surface of the globe. An arrow from a hand to the ground under it points into the globe. From the top, the middle and the bottom, those arrows all aim at the middle of the globe: the center of Earth.\nWhy: The force of Earth\'s gravity on an object is directed down, and down means toward the center of Earth.', X('co5drop', '5-PS2-1')),
  cr('co5-107', M, '5-PS2-1', 'co5drop', 'A student looks at the globe and says, "A ball dropped in Australia should fall away from the ground, toward the bottom of the globe." Use the results to explain why this is wrong.',
    ['What did the ball in Australia really do?', 'What does "down" mean on a planet shaped like a ball?'],
    ['Uses the evidence: in Australia the ball fell to the ground at the student\'s feet, the same as at the other three schools', 'Explains that Earth\'s gravity pulls objects toward the center of Earth, so "down" is toward the ground everywhere on Earth'],
    'One good answer: The ball in Australia fell straight to the ground at the student\'s feet, just as it did in Colorado, Ecuador and Norway. Earth\'s gravity pulls every object toward the center of Earth. So "down" means toward the ground everywhere, and nobody is upside down.\n\nWhy: The gravitational force of Earth acting on an object near its surface pulls that object toward the planet\'s center.'),
  cr('co5-108', M, '5-PS2-1', 'co5drop', 'The student in Colorado now throws the ball straight up. Describe what the ball does, and explain why.',
    ['What happens to the ball\'s speed on the way up?', 'What force acts on the ball the whole time?'],
    ['Describes the motion: the ball slows down, stops for an instant and falls back to the ground', 'Explains that Earth\'s gravity pulls the ball down, toward the center of Earth, the whole time, even while the ball is moving up'],
    'One good answer: The ball goes up more and more slowly, stops for an instant, and then falls back down to the ground. Earth\'s gravity pulls the ball down toward the center of Earth the whole time, even while the ball is still moving up.\n\nWhy: Gravity does not switch off when an object moves upward. It keeps pulling the object toward the center of Earth.'),

  // ===== Mini cluster: Snow on the Peaks (Earth and Space Science, 5-ESS2-1) =====
  mc('co5-109', E, '5-ESS2-1', 'Which statement best describes the pattern in the table from April to June?', ['As the snowpack got thinner, the flow of the creek rose.', 'As the snowpack got deeper, the flow of the creek rose.', 'The snowpack and the creek both stayed about the same.', 'The creek dried up while the snowpack was melting.'],
    'Step 1: Put a finger on the April, May and June rows and read both columns across.\nStep 2: The snowpack goes from 165 to 110 to 30 centimeters. It is getting thinner.\nStep 3: In the same months the creek goes from 60 to 400 to 900 liters each second. It is rising. So as the snowpack got thinner, the flow of the creek rose.\nWhy: When snow melts, the water does not vanish. It runs downhill into creeks and rivers.', X('co5snow', '5-ESS2-1')),
  drag('co5-110', E, '5-ESS2-1', 'Drag each part of the valley to the Earth system it belongs to.', ['The snowpack and the creek', 'The rock of the canyon', 'The warm air of spring', 'The meadow grass and the elk'], ['Atmosphere', 'Biosphere', 'Geosphere', 'Hydrosphere'], [3, 2, 0, 1],
    'Step 1: Recall what each system is made of before you sort: air, living things, rock and soil, or water.\nStep 2: The snowpack and the creek are water, frozen or liquid: hydrosphere. The rock of the canyon is part of the solid Earth: geosphere.\nStep 3: The warm air of spring is air: atmosphere. The meadow grass and the elk are living things: biosphere.\nWhy: Earth has four major systems: the geosphere (rock, soil and sediment), the hydrosphere (water and ice), the atmosphere (air) and the biosphere (living things).', X('co5snow', '5-ESS2-1')),
  cr('co5-111', E, '5-ESS2-1', 'co5snow', 'Explain how the atmosphere and the hydrosphere interact in this valley between April and June. Use data from the table.',
    ['What does warmer air do to the snowpack?', 'Where does the water go? Which numbers show it?'],
    ['Explains that warmer air (atmosphere) melts the snowpack, and uses the data: the depth fell from 165 to 30 centimeters', 'Explains that the meltwater runs into the creek, and uses the data: the flow rose from 60 to 900 liters each second'],
    'One good answer: In spring the air gets warmer and melts the snowpack. The depth of the snow fell from 165 centimeters on April 1 to 30 centimeters on June 1. The melted snow ran downhill into the creek, so the flow rose from 60 to 900 liters each second.\n\nWhy: Earth\'s systems affect one another. Here the atmosphere changes the hydrosphere by melting stored snow into running water.'),
  cr('co5-112', E, '5-ESS2-1', 'co5snow', 'One winter, much less snow than usual falls on the mountain. Predict how the creek will be different the next summer. Then explain how one living thing or group of people in the valley would be affected.',
    ['Where does most of the creek\'s water come from?', 'Who or what in the valley depends on the creek?'],
    ['Predicts that the creek will carry less water in late spring and summer, because a smaller snowpack makes less meltwater', 'Explains an effect on the biosphere or on people, such as less water for the meadow grass and the elk, or less water in the town\'s reservoir'],
    'One good answer: The creek would carry much less water in May, June and July, because there would be less snow to melt. The meadows would get less water, so less grass would grow for the elk. The town\'s reservoir would also fill more slowly, so people might have to use less water.\n\nWhy: A change in one Earth system causes changes in the others. Less snow in the hydrosphere means less water for the biosphere.'),

  // ===== Mini cluster: Long Days, Short Days (Earth and Space Science, 5-ESS1-2) =====
  mc('co5-113', E, '5-ESS1-2', 'Which pattern do the data show?', ['Days with more hours of daylight have shorter midday shadows.', 'Days with more hours of daylight have longer midday shadows.', 'The midday shadow is the same length all year.', 'The hours of daylight are the same all year.'],
    'Step 1: Find the row with the most daylight and the row with the least, and compare their shadows.\nStep 2: June 21 has the most daylight, about 15 hours, and the shortest shadow, about 0.3 meter.\nStep 3: December 21 has the least daylight, about 9 and a half hours, and the longest shadow, about 2.0 meters. So more daylight goes with a shorter midday shadow.\nWhy: In summer the Sun climbs higher in the sky, which makes both longer days and shorter midday shadows.', X('co5day', '5-ESS1-2')),
  drop('co5-114', E, '5-ESS1-2', 'Complete the sentences about the pattern.', 'From June 21 to December 21, the hours of daylight in Denver {0}. If the student collects data again next year, she should expect about {1} hours of daylight on June 21.',
    [['decrease', 'increase', 'stay the same'], ['15', '12', '9 and a half']], ['decrease', '15'],
    'Step 1: Read the daylight column from the June row down to the December row. Then think about what happens every year.\nStep 2: The hours go from about 15 to about 12 to about 9 and a half. They decrease.\nStep 3: The pattern repeats every year, so next June 21 should again have about 15 hours of daylight.\nWhy: The amount of daylight changes in a regular pattern that repeats each year, so it can be predicted.', X('co5day', '5-ESS1-2')),
  cr('co5-115', E, '5-ESS1-2', 'co5day', 'Describe how the amount of daylight in Denver changes over one year. Then predict the hours of daylight on March 21 of the next year and explain your prediction.',
    ['When is the daylight longest and shortest?', 'Does the pattern repeat?'],
    ['Describes the pattern: longest in June (about 15 hours), shortest in December (about 9 and a half hours), and about 12 hours in March and September', 'Predicts about 12 hours and explains that the pattern repeats every year'],
    'One good answer: Daylight in Denver is longest in June, about 15 hours, and shortest in December, about 9 and a half hours. In March and September it is in between, about 12 hours. Next March 21 should have about 12 hours of daylight again, because the pattern repeats every year.\n\nWhy: The length of the day follows a yearly pattern, so one year of data can be used to predict the next.'),
  cr('co5-116', E, '5-ESS1-2', 'co5day', 'Explain why the midday shadow of the stick is much longer on December 21 than on June 21. Use data from the table.',
    ['How high is the Sun at midday in winter and in summer?', 'How does the height of the Sun change a shadow?'],
    ['Explains that the midday Sun is lower in the sky in December and higher in June', 'Connects this to the data: a low Sun makes a long shadow (about 2.0 meters in December), and a high Sun makes a short one (about 0.3 meter in June)'],
    'One good answer: In December the midday Sun is low in the sky, so its light hits the stick at a slant and the shadow is long, about 2.0 meters. In June the midday Sun is high overhead, so the shadow is short, about 0.3 meter.\n\nWhy: The length of a shadow depends on how high the Sun is in the sky, and the height of the midday Sun changes with the seasons.'),

  // ===== Stand-alone written answers =====
  cr('co5-201', M, '5-PS1-2', null, 'A student seals an ice cube in a plastic bag and finds the mass. He predicts that the mass will be less after the ice melts. An hour later, all of the ice has melted. The table shows his measurements. Explain what the result shows.',
    ['Did the mass change?', 'Could anything get into or out of the sealed bag?'],
    ['States that the mass did not change: 58 grams before and 58 grams after', 'Explains that melting changes the form of the water but not the amount of matter, and nothing could leave the sealed bag'],
    'One good answer: The mass was 58 grams before the ice melted and 58 grams after. Melting changed the ice from a solid to a liquid, but it did not change the amount of matter. Nothing could get out of the sealed bag, so the mass stayed the same.\n\nWhy: When matter changes form, its total mass stays the same.',
    { fig: tbl(['When', 'Mass of the sealed bag and what is in it'], [['Before melting (ice)', '58 grams'], ['After melting (water)', '58 grams']], 'Ice in a sealed bag') }),
  cr('co5-202', M, '5-PS1-3', null, 'A student finds a gray rod in a toolbox. It is made of iron, aluminum or gray plastic. The table shows two properties of each material. A magnet does not pull on the rod. In a circuit, the rod lets electricity pass, and the bulb lights. What is the rod made of? Explain how each test helped you decide.',
    ['Which material does the magnet test rule out?', 'Which material does the circuit test rule out?'],
    ['Identifies the rod as aluminum', 'Explains both tests: the magnet does not pull on it, so it is not iron, and it conducts electricity, so it is not plastic'],
    'One good answer: The rod is aluminum. A magnet does not pull on it, so it cannot be iron. It lets electricity pass, so it cannot be plastic. Aluminum is the only material in the table that fits both results.\n\nWhy: Materials can be identified by their properties. Each test rules out the materials that do not match.',
    { fig: tbl(['Material', 'Pulled by a magnet?', 'Lets electricity pass?'], [['Iron', 'Yes', 'Yes'], ['Aluminum', 'No', 'Yes'], ['Gray plastic', 'No', 'No']], 'Three gray materials') }),
  cr('co5-203', M, '5-PS1-4', null, 'A student records two changes in the table. In which change did a new substance form? Give evidence for your choice, and explain why a new substance did not form in the other change.',
    ['In which change did something appear that was not there before?', 'In which change can the materials be separated again, unchanged?'],
    ['Chooses Change 2 and gives the evidence: an orange-brown, flaky coating formed that is different from the shiny gray nail', 'Explains Change 1: the sand and the water keep their own properties and can be separated again with a filter, so no new substance formed'],
    'One good answer: A new substance formed in Change 2. The orange-brown, flaky coating is rust, and it is not like the shiny, hard, gray nail. In Change 1 the sand and the water only mixed. Each kept its own properties, and a filter separated them again, so nothing new was made.\n\nWhy: When two or more substances are mixed, a new substance with different properties may or may not form. New properties are the evidence.',
    { fig: tbl(['Change', 'What was done', 'What was seen'], [['1', 'Sand is stirred into a cup of water.', 'The sand sinks to the bottom. Pouring the mixture through a filter separates the sand from the water.'], ['2', 'A shiny gray steel nail is left in salt water for a week.', 'An orange-brown, flaky coating forms on the nail. The coating crumbles when it is rubbed.']], 'Two changes') }),
  cr('co5-204', E, '5-ESS1-1', null, 'At night, a porch light across the street looks brighter than any star in the sky. Explain why this does not mean the porch light gives off more light than a star. Then use the same idea to explain why the Sun looks so much brighter than the other stars.',
    ['How far away is the porch light? How far away are the stars?', 'How does distance change how bright a light looks?'],
    ['Explains that a light looks brighter when it is closer, so the nearby porch light can look brighter than a star that gives off far more light', 'Applies the idea to the Sun: the Sun looks brighter than other stars because it is much closer to Earth'],
    'One good answer: The porch light is only across the street, and the stars are extremely far away. A light looks brighter when it is closer, so the porch light looks brighter even though a star gives off far more light. In the same way, the Sun looks much brighter than the other stars because it is much closer to Earth than they are.\n\nWhy: The Sun is a star. It appears larger and brighter than other stars because of its distance from Earth.'),
  cr('co5-205', E, '5-ESS2-1', null, 'After a heavy rain, a student looks at two hillsides and records what she sees in the table. Explain how living things on Hillside B affected the soil and the water there.',
    ['What is the one difference between the two hillsides?', 'What do roots and leaves do to soil and to running water?'],
    ['Explains that the grass (biosphere) holds the soil in place with its roots or slows the rain water, so the soil was not carried away', 'Uses the comparison: on the bare hillside the rain water carried soil away, cut gullies and made the creek muddy, and on the grassy hillside the runoff was clear'],
    'One good answer: The grass on Hillside B protected the soil. Its roots hold the soil together, and its leaves slow the rain so that more water soaks in. That is why the water running off Hillside B was clear. On bare Hillside A, the rain water carried the soil away, cut gullies and made the creek muddy.\n\nWhy: Earth\'s systems interact. Here living things (biosphere) change what water (hydrosphere) does to the land (geosphere).',
    { fig: tbl(['Hillside', 'What covers it', 'After the heavy rain'], [['A', 'Bare soil', 'New gullies in the soil; muddy brown water runs into the creek'], ['B', 'Thick grass', 'No gullies; clear water runs into the creek']], 'Two hillsides above one creek') }),
  cr('co5-206', E, '5-ESS3-1', null, 'People in a town hold a creek cleanup day every month for one year. The table shows a survey of the creek before and after that year. Use the survey to argue that the cleanup days helped protect the creek. Then describe one more thing people in the town could do to protect it.',
    ['Which numbers changed, and in which direction?', 'What else keeps trash or dirty water out of a creek?'],
    ['Uses the data: the trash collected fell from 40 bags to 12 bags in a month, and the kinds of fish found rose from 2 to 5', 'Describes one more reasonable action, such as keeping oil, soap and litter out of storm drains, planting shrubs along the banks, or putting trash and recycling bins near the creek'],
    'One good answer: The cleanup days helped. The trash collected in a month fell from 40 bags to 12 bags, so less trash was reaching the creek. The kinds of fish found rose from 2 to 5, which shows the creek became a better place to live. People could also plant shrubs along the banks to hold the soil and keep mud out of the water.\n\nWhy: Communities use science ideas to protect Earth\'s resources and environment, and they collect data to see whether their actions work.',
    { fig: tbl(['What was measured', 'Before', 'After one year'], [['Bags of trash collected in one month', '40', '12'], ['Kinds of fish found', '2', '5']], 'Survey of the creek') })
];
// Stand-alone written answers carry no passage key.
for (const it of window.OWL_CO_SCI[5]) { if (it.psg === null) delete it.psg; if (it.type !== 'write') it.co = 'mini'; else it.co = !it.psg ? 'solo' : /^co5/.test(it.psg) ? 'mini' : 'cl'; }
}
