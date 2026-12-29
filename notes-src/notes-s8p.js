/* ===== Owl Notes: grade 8 science, three topics from the shared state pool (2026-12-29) =====
   Keys match the topics in public/items/s8-pool-topics.js. Lessons in grades 6 and 7 link to them (t.ng in items/s68-share.js).
   The sources for the facts are listed at the top of public/items/s8-pool.js. All examples and wording are Owlmark's own.
   Numbers in example tables are made up to agree with the science unless the note says otherwise. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const N = window.OWL_NOTES.S8;

N.germs = { name: 'Germs and disease',
  big: 'Germs are living things or particles that can make you sick. Bacteria are tiny cells, and viruses are not cells at all. That difference decides how each one grows and which medicine can stop it. Once you know how a germ travels, you can break its path.',
  words: [['Bacteria', 'One-celled living things. Many are harmless or helpful.'], ['Virus', 'Genetic material in a protein coat that copies itself only inside living cells.'], ['Host', 'The living thing that a germ lives in or on.'], ['Antibiotic', 'A medicine that kills bacteria or stops them from growing.'], ['Antibody', 'A protein that your body makes to find and block one kind of germ.'], ['Pandemic', 'A disease that spreads across many countries or continents.']],
  rules: ['Antibiotics work on bacteria. They do not work on viruses, such as those that cause colds and flu.', 'Germs travel through the air, by touch, in food and water, and through insects.', 'A vaccine shows your body a harmless form or piece of a germ, so that it can respond quickly later.', 'An outbreak is more illness than expected in one place. An epidemic covers a larger area, and a pandemic covers many countries.', 'Bacteria that survive an antibiotic can multiply and pass on their resistance.'],
  pic: tbl(['', 'Bacteria', 'Virus'], [['Is it a cell?', 'yes', 'no'], ['Can it copy itself alone?', 'yes', 'no, it needs a host cell'], ['Do antibiotics work?', 'often', 'no'], ['Examples', 'strep throat, tetanus', 'cold, flu, chickenpox']]), cap: 'Read down one column at a time to describe each germ.',
  ex: { q: 'Bacteria in a warm soup double every 20 minutes. There are 100 at noon. How many are there at 1:00?', steps: ['One hour is 60 minutes, and 60 ÷ 20 = 3 doublings.', 'After 20 minutes there are 200, and after 40 minutes there are 400.', 'After 60 minutes there are 800.'], a: '800 bacteria' },
  ex2: { q: 'Test style. Of 12 sick people in a town, 11 swam in the same lake. Of 60 healthy people, 3 swam there. What should the health team test first?', steps: ['Look at the sick people: 11 out of 12 swam in the lake.', 'Look at the healthy people: only 3 out of 60 did.', 'The lake is what the sick people share and the healthy people mostly do not.'], a: 'The water of the lake' },
  watch: 'If you feel better after three days, the infection may not be gone. Take an antibiotic exactly the way the doctor tells you.',
  tip: 'Ask first, "Is it a cell?" If it is not, an antibiotic will not help.',
  life: 'When you wash your hands with soap, you break the path of many germs at once.',
  test: 'For an outbreak question, compare the sick group with the healthy group. One group alone does not show the cause.',
  links: ['natsel', 'genes', 'cellorg'],
  quick: [['Do antibiotics cure a cold?', 'No, a virus causes it'], ['What does a virus need to copy itself?', 'A living host cell'], ['Are all bacteria harmful?', 'No, most are not'], ['Which is larger: an epidemic or a pandemic?', 'A pandemic'], ['Challenge: 50 bacteria double every 30 minutes. How many are there after 2 hours?', '800']] };

N.acids = { name: 'Acids and bases',
  big: 'You meet acids and bases every day. Lemon juice and vinegar are acids, and soap and baking soda are bases. The pH scale puts them in order with one number from 0 to 14. When you mix an acid with a base, they cancel each other.',
  words: [['pH', 'A number that tells how acidic or basic a liquid is.'], ['Acid', 'A substance with a pH below 7.'], ['Base', 'A substance with a pH above 7.'], ['Neutral', 'Neither acid nor base, with a pH of 7.'], ['Indicator', 'A substance that changes color with the pH.'], ['Neutralization', 'The reaction of an acid and a base that makes water and a salt.']],
  rules: ['Below 7 is an acid, 7 is neutral, and above 7 is a base.', 'Each whole step on the scale is a change of ten times.', 'An acid and a base together make water and a salt.', 'A base raises the pH of an acid. An acid lowers the pH of a base.', 'Never taste or touch a liquid in a lab to find out what it is. Use an indicator or a pH meter.'],
  pic: tbl(['Liquid', 'pH', 'Kind'], [['lemon juice', 'about 2', 'acid'], ['normal rain', 'about 5.6', 'weak acid'], ['pure water', '7', 'neutral'], ['sea water', 'about 8', 'weak base'], ['bleach', 'about 13', 'strong base']]), cap: 'These are typical values. The farther a number is from 7, the stronger the acid or base.',
  ex: { q: 'Pond A has a pH of 4 and pond B has a pH of 6. How many times more acidic is pond A?', steps: ['Both numbers are below 7, so both ponds are acidic.', 'Count the steps from 6 to 4. There are two.', 'Each step is ten times: 10 × 10 = 100.'], a: '100 times' },
  ex2: { q: 'Test style. An indicator is red in vinegar, green in soap and yellow in pure water. A cleaner turns it green. What could you add to the cleaner to bring its pH to 7?', steps: ['Soap is a base, and the indicator is green in it.', 'The cleaner turns it green too, so the cleaner is a base.', 'An acid lowers the pH of a base.'], a: 'A weak acid, such as a little vinegar, in a class test with your teacher' },
  watch: 'A lower number means more acid, not less. A pH of 3 is ten times more acidic than a pH of 4.',
  tip: 'Remember "seven is the center." Look which side of 7 the number is on.',
  life: 'Never mix cleaners at home. Bleach and an acid, such as vinegar, make a poisonous gas.',
  test: 'If a question asks "how many times," count the steps and multiply tens. Do not subtract.',
  links: ['ptable', 'density', 'practice'],
  quick: [['Is a pH of 9 an acid or a base?', 'A base'], ['What is the pH of pure water?', '7'], ['What forms when an acid meets a base?', 'Water and a salt'], ['Which is more acidic: pH 2 or pH 5?', 'pH 2'], ['Challenge: How many times more acidic is pH 3 than pH 7?', '10,000 times']] };

N.interior = { name: 'Inside Earth: layers and earthquake waves',
  big: 'You live on a thin, cool crust. Below it is a thick mantle of hot rock, and in the center is a core of metal. Nobody has been there. Scientists learned about these layers by timing the waves of earthquakes, a little like a doctor who uses sound to look inside the body.',
  words: [['Crust', 'The thin outer layer of solid rock.'], ['Mantle', 'The thick layer of hot rock that flows very slowly.'], ['Outer core', 'The layer of liquid iron and nickel.'], ['Inner core', 'The solid ball of iron and nickel at the center.'], ['Seismic wave', 'A wave of energy that an earthquake sends through Earth.'], ['Convection', 'The movement in which hot material rises and cooler material sinks.']],
  rules: ['From the outside in, Earth has a crust, a mantle, an outer core and an inner core.', 'P waves pass through solids and liquids. S waves pass only through solids.', 'Waves bend and change speed when they enter a different material.', 'Earth gets hotter and denser toward the center.', 'Moving liquid metal in the outer core makes Earth\'s magnetic field.'],
  pic: tbl(['Layer', 'About how thick', 'State'], [['crust', '5 to 60 km', 'solid'], ['mantle', '2,900 km', 'solid, flows slowly'], ['outer core', '2,250 km', 'liquid'], ['inner core', '1,250 km to the center', 'solid']]), cap: 'These are real values, rounded. The crust is thin under the ocean and thick under mountains.',
  ex: { q: 'P waves travel at 6 km each second in the crust. How long do they take to reach a station that is 240 km away?', steps: ['Time is distance divided by speed.', 'The distance is 240 km, and the speed is 6 km each second.', '240 ÷ 6 = 40.'], a: '40 seconds' },
  ex2: { q: 'Test style. A station on the far side of Earth gets P waves but no S waves from an earthquake. What does this show about the path of the waves?', steps: ['P waves can go through a liquid or a solid.', 'S waves stop at a liquid.', 'Only the S waves are missing, so a part of the path was liquid.'], a: 'The waves passed through the liquid outer core.' },
  watch: 'The mantle is not a sea of melted rock. It is solid, but it is so hot that it can flow a few centimeters in a year.',
  tip: 'Remember "S stops at liquid." P passes through both.',
  life: 'If you use a compass, you use the outer core. Its moving metal makes the magnetic field that turns the needle.',
  test: 'When a graph of wave speed jumps or drops, mark the depth. A new layer begins there.',
  links: ['waves', 'strata', 'density'],
  quick: [['Which layer is liquid?', 'The outer core'], ['Which waves cannot pass through a liquid?', 'S waves'], ['Which layer is the thickest?', 'The mantle'], ['What makes Earth\'s magnetic field?', 'Moving liquid metal in the outer core'], ['Challenge: P waves need 50 s and S waves need 75 s. How long is the gap at twice the distance?', '50 seconds']] };

const G = window.OWL_NOTE_GROUPS.S8.groups, put = (name, ids) => { const g = G.find(x => x[0] === name); if (g) g[1].push(...ids); };
put('Physical science', ['acids']); put('Life science', ['germs']); put('Earth and space science', ['interior']);
window.OWL_NOTE_FREE.S8.push('germs', 'interior');
})();
