/* Grades 7 and 8 science, more questions on forecasting natural hazards (grade 7 bank, MS-ESS3-2) and on what
   happens to light at a material (grade 8 bank, MS-PS4-2).

   WHY: South Carolina's SC READY Science test for grade 6 (Test Blueprint 2026-27, South Carolina Department of
   Education) lists 16 performance expectations for 48 questions, about three questions each. Owlmark had only two
   stand-alone one-point questions on natural hazards (6-ESS3-2 there, MS-ESS3-2 here) and three on waves at a
   material (6-PS4-2, MS-PS4-2). These nine questions are ordinary middle school questions, so every state's practice
   uses them. This file loads before s8e.js, so the grade 8 review topics pick up the grade 7 questions too.

   Every question and table is Owlmark's own. The volcano, river and meter readings are made up for practice.
   Answer positions are set here (a multiple-choice answer of 0 is shuffled when the question is shown).

   SOURCES (read 2026-12-25):
   - USGS Volcano Hazards Program, forecasting page (changes in earthquakes, ground deformation and gas emissions,
     read against quiet-time measurements, show magma moving; past eruptions show how often and how large; forecasts
     give a range of possible outcomes) https://volcanoes.usgs.gov/vhp/forecast.html
   - USGS Hawaiian Volcano Observatory, Volcano Watch: We can prepare for earthquakes, but we can't predict them
     (no prediction of place, size and time; scientists estimate probabilities; hazard maps are used to develop
     building codes) https://www.usgs.gov/observatories/hvo/news/volcano-watch-we-can-prepare-earthquakes-we-cant-predict-them
   - NOAA, U.S. tsunami warning system (seismic networks give an earthquake's location, depth and magnitude; DART
     systems detect and measure tsunamis in the open ocean; coastal water-level stations confirm arrival time and
     height; waves cross the deep ocean at over 500 miles per hour)
     https://www.noaa.gov/explainers/us-tsunami-warning-system
   - OpenStax, Physics, 16.1 Reflection (light can be absorbed at the surface of an opaque object; some colors may be
     absorbed while others are reflected; light passes through transparent materials; at a smooth window pane light
     is partly transmitted and partly reflected) https://openstax.org/books/physics/pages/16-1-reflection */
{
const base = (id, cat, code) => ({ id, cat, align: { 'FL-BEST': code, TEKS: code }, diff: 2 });
const mc = (id, cat, code, stem, choices, why, fig) => ({ ...base(id, cat, code), type: 'mc', stem, choices, answer: 0, why, ...(fig ? { fig } : {}) });
const multi = (id, cat, code, stem, choices, answer, why) => ({ ...base(id, cat, code), type: 'multi', stem, choices, answer, why });
const drop = (id, cat, code, stem, text, opts, answer, why) => ({ ...base(id, cat, code), type: 'drop', stem, text, opts, answer, why });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const HZ = 'MS-ESS3-2', WM = 'MS-PS4-2';
const G7 = [
  mc('s7-0136', 'es', HZ, 'Scientists watch a volcano that has been quiet for 80 years. The table shows three weeks of their data. Which forecast do the data support best?',
    ['An eruption has become more likely, but its exact day cannot be given.', 'An eruption will begin at noon on the first day of Week 4.', 'The volcano will stay quiet for at least 80 more years.', 'The data show nothing, because the volcano has not erupted yet.'],
    'Step 1: Read down each column of the table. Are the numbers steady, or are they changing?\nStep 2: The table shows small earthquakes rising from 5 a day to 40 and then to 160. The table shows the ground rising from 0 centimeters to 3 and then to 9. Both are moving away from the quiet level.\nStep 3: More earthquakes and swelling ground are signs that magma is moving under the volcano. They raise the chance of an eruption, but they do not give a date. So the answer is that an eruption has become more likely, but its exact day cannot be given.\nWhy: Volcano forecasts compare new measurements with quiet-time measurements. They give a range of likely outcomes, which is enough to warn people and plan.',
    tbl(['Week', 'Earthquakes', 'Ground rise'], [['1', '5 a day', '0'], ['2', '40 a day', '3'], ['3', '160 a day', '9']], 'Small earthquakes and ground rise (in centimeters) at a volcano')),
  mc('s7-0137', 'es', HZ, 'No one can yet predict the place, size and time of an earthquake. How do maps of past earthquakes still help to protect people?',
    ['They show where strong shaking is most likely, so those places can require stronger buildings.', 'They show the exact day of the next earthquake, so people can leave in time.', 'They show that a place that has had one strong earthquake will never have another one there.', 'They show how to stop the plates from moving, so earthquakes end.'],
    'Step 1: Separate what scientists cannot do from what they can do with records of the past.\nStep 2: They cannot name the day of an earthquake. They can see where earthquakes have happened again and again and estimate how likely strong shaking is in each place.\nStep 3: Hazard maps made this way are used to write building rules. So the answer is that they show where strong shaking is most likely, so those places can require stronger buildings.\nWhy: A forecast based on patterns in past data gives the chance of a hazard in a place. That is enough to guide where and how people build.'),
  multi('s7-0138', 'es', HZ, 'A strong earthquake strikes under the ocean. Select the TWO kinds of data that help a warning center decide whether a tsunami is crossing the ocean.',
    ['The location, depth and magnitude of the earthquake from seismic stations', 'The air temperature at beaches along the coast', 'Measurements from sensors in the deep ocean that detect a passing tsunami', 'The number of people who live in coastal towns', 'The phase of the Moon on the day of the earthquake'], [0, 2],
    'Step 1: Ask which data tell scientists about the cause of a tsunami, and which data show the wave itself.\nStep 2: An earthquake under the sea can start a tsunami. So "The location, depth and magnitude of the earthquake from seismic stations" helps scientists judge whether one may have formed.\nStep 3: A wave in the open ocean can be measured as it passes. So "Measurements from sensors in the deep ocean that detect a passing tsunami" confirms that a tsunami is on the way. Temperature, population and the Moon do not show whether a wave has formed.\nWhy: A tsunami crosses the deep ocean about as fast as a jet plane. Data gathered far from shore give coastal towns time to act.'),
  mc('s7-0139', 'es', HZ, 'A town will build a wall, called a levee, to keep its river from flooding the streets. The table shows the highest water level in each of the last four large floods. Which plan do the data support?',
    ['Build the levee higher than 6.2 meters, because the river has already reached that level.', 'Build the levee 5.0 meters high, because that is higher than most of the floods.', 'Build the levee 4.4 meters high, because that was the lowest of the floods.', 'Do not build a levee, because floods cannot be forecast from past data.'],
    'Step 1: A levee works only if it is taller than the water. Find the highest level in the table.\nStep 2: The table shows floods of 4.4, 5.1, 4.8 and 6.2 meters. The highest is 6.2 meters, in 2019.\nStep 3: A levee of 5.0 meters would have been topped twice, in 1998 and in 2019. A flood that has happened before can happen again. So the answer is to build the levee higher than 6.2 meters, because the river has already reached that level.\nWhy: Records of past hazards show how large a future event could be. Engineers use those records to decide how strong a protection must be.',
    tbl(['Year', 'Highest water'], [['1987', '4.4 meters'], ['1998', '5.1 meters'], ['2006', '4.8 meters'], ['2019', '6.2 meters']], 'Large floods on the river')),
  drop('s7-0140', 'es', HZ, 'Complete the sentences about forecasting natural hazards.',
    'Scientists {0} name the exact day of the next earthquake on a fault. Records of past earthquakes show {1} strong shaking is most likely. At a volcano, more earthquakes and swelling ground are signs that {2} is moving below.',
    [['can', 'cannot'], ['when', 'where'], ['magma', 'rain']], ['cannot', 'where', 'magma'],
    'Step 1: For each hazard, think about what the data can show and what they cannot show.\nStep 2: Earthquakes cannot be predicted to the day. Records of the past show where they are most likely.\nStep 3: Rising numbers of earthquakes and swelling ground at a volcano come from magma moving and pushing on the rock. The answers are cannot, where and magma.\nWhy: Some hazards give warning signs that instruments can measure, and some do not. Either way, patterns in data guide how people prepare.')
];
for (const it of G7) window.OWL_BANK.S7.items.push(it);
const G8 = [
  mc('s8-0674', 'ps', WM, 'A light meter reads 1,000 units when a lamp shines straight on it. A student then holds three sheets, one at a time, between the lamp and the meter. The table shows the readings. Which statement do the data support?',
    ['The clear plastic transmits most of the light, and the dark card transmits none of it.', 'The dark card transmits most of the light, and the clear plastic transmits none of it.', 'All three sheets transmit the same amount of light.', 'The wax paper transmits more light than the clear plastic.'],
    'Step 1: The meter is behind the sheet, so it measures the light that passes through. Compare each reading in the table with 1,000.\nStep 2: The table shows 920 units behind the clear plastic, 400 behind the wax paper and 0 behind the dark card.\nStep 3: To transmit light is to let it pass through. 920 of 1,000 is most of the light, and 0 is none. So the answer is that the clear plastic transmits most of the light, and the dark card transmits none of it.\nWhy: When light reaches a material, it can be transmitted, absorbed or reflected. Measuring the light behind the material shows how much was transmitted.',
    tbl(['Sheet', 'Meter reading'], [['clear plastic', '920 units'], ['wax paper', '400 units'], ['dark card', '0 units']], 'Light behind three sheets')),
  multi('s8-0675', 'ps', WM, 'A lamp shines on a dark card. A light meter behind the card reads 0. Select the TWO things that can have happened to the light that reached the card.',
    ['It was absorbed by the card.', 'It was transmitted through the card.', 'It was reflected from the surface of the card.', 'It was destroyed and left nothing behind.', 'It turned into sound waves.'], [0, 2],
    'Step 1: Light that reaches a material can do three things: pass through, be taken in, or bounce off. Use the meter reading to rule one out.\nStep 2: The meter behind the card reads 0, so no light passed through. The light was not transmitted.\nStep 3: That leaves two things. So the answers are "It was absorbed by the card" and "It was reflected from the surface of the card." Energy is not destroyed. Absorbed light warms the card.\nWhy: An opaque object absorbs part of the light that reaches it and reflects the rest.'),
  mc('s8-0676', 'ps', WM, 'At night, a person in a bright room looks at a window. She sees the streetlights outside, and she also sees a faint image of the room behind her. Which model explains both observations?',
    ['The glass transmits part of the light that reaches it and reflects part of it.', 'The glass absorbs all of the light that reaches it from both sides.', 'The glass transmits all of the light and reflects none of it.', 'The glass reflects all of the light and transmits none of it.'],
    'Step 1: Take one observation at a time. Ask what the light must do for her to see each thing.\nStep 2: To see the streetlights, light from outside must pass through the glass. So the glass transmits light. To see an image of the room, light from the room must bounce off the glass back to her. So the glass reflects light.\nStep 3: Both happen at once. So the answer is that the glass transmits part of the light that reaches it and reflects part of it.\nWhy: At a smooth, clear surface, light is partly transmitted and partly reflected. A model of light at a material often needs more than one arrow.'),
  drop('s8-0677', 'ps', WM, 'Complete the model of what happens to light at three materials.',
    'White light shines on a red apple. The skin {0} red light, which is why the apple looks red, and it {1} most of the other colors. The same light shines on a glass of clean water. The water {2} most of the light.',
    [['absorbs', 'reflects'], ['absorbs', 'reflects'], ['absorbs', 'transmits']], ['reflects', 'absorbs', 'transmits'],
    'Step 1: The color an object appears is the color of the light that travels from it to the eye.\nStep 2: The apple looks red, so red light bounces off its skin. The skin reflects red light. The other colors do not reach the eye, so the skin absorbs most of them.\nStep 3: Clean water is clear, and objects can be seen through it. So the water transmits most of the light. The answers are reflects, absorbs and transmits.\nWhy: A material can treat different colors of light differently. An object has a color because it reflects some colors and absorbs others.')
];
for (const it of G8) window.OWL_BANK.S8.items.push(it);
}
