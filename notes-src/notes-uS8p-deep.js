/* ===== Owl Notes: the "Think harder" page for the grade 8 science notes in notes-s8p.js (2026-12-29) =====
   Fields are described in notes-u0-deep.js. Every investigation and number is Owlmark's own, made up to agree with the science
   in the notes. The sources for the facts are listed at the top of public/items/s8-pool.js. */
(function(){
const D = (k, o) => window.OWL_NOTE_DEEP('S8', k, o);

D('germs', { why: 'Your body can learn. The first time a germ gets in, your white blood cells need days to make antibodies that fit it. After you get well, a few of those cells stay and keep watch. If the same germ comes back, they respond quickly. A vaccine gives your body this lesson without the illness.',
  read: 'A lab grows bacteria in four dishes for one day and counts the groups.\nDish 1: no antibiotic, 200 groups\nDish 2: antibiotic A, 4 groups\nDish 3: antibiotic B, 190 groups\nDish 4: the 4 groups from dish 2, moved to a new dish with antibiotic A, 180 groups',
  q: 'Which antibiotic works better at first? Why did antibiotic A work so poorly in dish 4?',
  steps: ['Dish 1 is the control. Without a drug, 200 groups grow.', 'Antibiotic A left 4 groups, and B left 190. So A works much better at first.', 'The 4 groups in dish 2 are the ones that could resist A.', 'They were moved and multiplied. Almost all of the bacteria in dish 4 come from resistant ones.'], a: 'A works better at first. Dish 4 grew from the few bacteria that could resist A.',
  said: 'Max says, "The bacteria got used to the antibiotic, so each one learned to resist it."', fix: 'Single bacteria did not learn anything. A few were already different, and they survived and multiplied. This is natural selection.',
  go: [['A new flu virus appears each year. Why do people need a new flu vaccine?', 'The virus changes, so old antibodies fit it less well'], ['Why does cooking chicken all the way through prevent illness?', 'The heat kills bacteria in the meat'], ['20 of 25 sick people and 40 of 50 healthy people ate rice. Is rice a likely source?', 'No, it is 80 percent in both groups']] });

D('acids', { why: 'The pH scale counts tiny charged particles, called hydrogen ions, in a liquid. An acid adds them to water, and a base takes them away. When an acid meets a base, the particles join and make water. That is why the two cancel each other.',
  read: 'A class adds a base to 50 mL of an acid, 10 mL at a time.\n0 mL: pH 2\n10 mL: pH 2.2\n20 mL: pH 2.6\n30 mL: pH 7\n40 mL: pH 11.3\n50 mL: pH 11.5',
  q: 'How much base neutralizes the acid? Between which two amounts does the pH change the most, and what does that tell you to do in the lab?',
  steps: ['Neutral means a pH of 7. The table shows it at 30 mL.', 'From 20 to 30 mL the pH rises by 4.4, and from 30 to 40 mL it rises by 4.3.', 'The other steps change it by 0.6 or less.', 'Near the neutral point, a little base changes a lot. So add it drop by drop there.'], a: '30 mL of base neutralizes the acid. The pH changes the most from 20 to 40 mL, so go slowly there.',
  said: 'Ana says, "Sea water went from pH 8.2 to 8.1, so the ocean is now an acid."', fix: 'Any number above 7 is still a base. The water became less basic. Even so, that small step makes it harder for corals and oysters to build their shells.',
  go: [['Rain has a pH of about 5.6. Is all rain "acid rain"?', 'No, normal rain is slightly acidic from carbon dioxide'], ['You mix equal amounts of a pH 3 liquid and pure water. Will the pH be 7?', 'No, it will still be close to 3'], ['Why do workers put crushed limestone into streams near old mines?', 'It is a base and neutralizes the acid']] });

D('interior', { why: 'The inner core is hotter than the outer core, and yet it is solid. The reason is pressure. All of the layers above press down on it. Such a high pressure keeps the metal particles packed in place, even at a temperature that would melt them at the surface.',
  read: 'Speed of earthquake waves at four depths (rounded):\n20 km: P 6 km/s, S 4 km/s\n1,000 km: P 11 km/s, S 6 km/s\n4,000 km: P 9 km/s, S none\n6,000 km: P 11 km/s, S weak signs of a solid',
  q: 'Match each depth with a layer. What two clues show that the layer at 4,000 km is different?',
  steps: ['20 km is in the crust of a continent, and 1,000 km is in the mantle.', 'The mantle ends at about 2,900 km. So 4,000 km is in the outer core.', 'The center is at about 6,400 km. So 6,000 km is in the inner core.', 'At 4,000 km the S waves are gone, and the P waves are slower than in the mantle above.'], a: 'Crust, mantle, outer core, inner core. The S waves stop, and the P waves slow down.',
  said: 'Leo says, "Lava comes from volcanoes, so the whole mantle must be melted rock."', fix: 'S waves travel through the mantle, so it is solid. Rock melts only in small areas, for example where one plate sinks under another.',
  go: [['Earthquake waves arrive at a station later than a solid iron Earth would allow. What could that mean?', 'Some layers slow the waves down'], ['A meteorite is almost all iron and nickel. What does it tell us about Earth?', 'Cores of small worlds are metal, so ours probably is too'], ['The gap between P and S waves is 10 s at station A and 30 s at station B. Which is closer to the earthquake?', 'Station A']] });
})();
