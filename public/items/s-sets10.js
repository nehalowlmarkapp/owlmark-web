/* One more grade 8 investigation set (evidence that the continents moved). Same format as s-sets9.js.

   WHY (2026-12-30): Minnesota's grade 8 test asks one set on MS-ESS2-3 each time and had only two of them, so a third test
   in a row repeated it.

   Every table, drawing and question is Owlmark's own. No state or vendor question was copied.

   FACTS CHECKED (2026-12-30):
   - Mesosaurus (about 1 meter long, southern Africa and South America only), Glossopteris (South America, Africa, India,
     Australia, Antarctica; seeds too large for the wind), rock scratched by old ice in all five lands, and the order of the
     layers (scratched rock, then gravel and clay from ice, then coal and Glossopteris; in four of the five): Earth@Home, Paleontological Research
     Institution, "Evidence for the Movement of Continents". https://earthathome.org/de/plate-tectonics/evidence/
   - Lystrosaurus (Antarctica, India and South Africa; about 1 meter long, plant eater, about 250 million years ago) and the
     dates of Mesosaurus (286 to 258 million years ago): The Geological Society, "Fossil Evidence from the Southern Hemisphere".
     https://www.geolsoc.org.uk/Plate-Tectonics/Chap1-Pioneers-of-Plate-Tectonics/Alfred-Wegener/Fossil-Evidence-from-the-Southern-Hemisphere
   - The joined continents and how they broke apart: National Park Service, "Supercontinent Pangea".
     https://www.nps.gov/subjects/fossils/supercontinent-pangea.htm */
{
const E = 'es';
const SETOF = { g8five: ['S8', E, 'MS-ESS2-3'] };
const base = (id, psg) => { const [, cat, code] = SETOF[psg]; return { id, cat, psg, md: cat, pe: code, align: { 'FL-BEST': code, TEKS: code } }; };
const mc = (id, psg, stem, choices, why) => ({ ...base(id, psg), type: 'mc', stem, choices, answer: 0, why, diff: 2 });
const multi = (id, psg, stem, choices, answer, why) => ({ ...base(id, psg), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, psg, stem, text, opts, answer, why) => ({ ...base(id, psg), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const write = (id, psg, stem, plan, rubric, model) => ({ ...base(id, psg), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, title });

const PSG = {
  g8five: { title: 'Five Lands, One Story', paras: [
    'Some fossils turn up on lands that are now far apart. Mesosaurus was a reptile about 1 meter long that swam in shallow water. Lystrosaurus was a stocky plant eater that walked on land. Glossopteris was a tree with seeds that were too large for the wind to carry far. All three lived more than 240 million years ago.',
    'Rocks hold clues too. When a thick sheet of ice slides over land, the stones frozen into it leave long scratches in the rock below. Rock that was scratched by ice about 300 million years ago is found in all five lands in the table. In most of these lands, gravel and clay left by the ice lie on top of the scratches, and layers with coal and Glossopteris lie on top of those.',
    'A class makes a table of the fossils. Today, wide oceans lie between most of these lands, and much of India is hot all year.'],
    fig: tbl(['Land', 'Mesosaurus', 'Lystrosaurus', 'Glossopteris'], [['South America', 'Found', 'Not found', 'Found'], ['Southern Africa', 'Found', 'Found', 'Found'], ['India', 'Not found', 'Found', 'Found'], ['Antarctica', 'Not found', 'Found', 'Found'], ['Australia', 'Not found', 'Not found', 'Found']], 'Where three kinds of fossils are found') }
};

const NEW = [
  // ===== Five Lands, One Story (MS-ESS2-3) =====
  mc('s8-1272', 'g8five', 'Mesosaurus fossils are found in only two of the five lands. Which explanation fits all of the evidence best?', ['The two lands were side by side when it lived, and later they moved apart.', 'It swam across the open ocean many times, but it never reached any other land.', 'It began in two places at the same time, and it looked the same in both by chance.', 'Its bones washed across the ocean after it died and sank near the other shore.'],
    'Step 1: Find the two lands in the table. Then ask what kind of water Mesosaurus lived in, and whether it could cross an ocean.\nStep 2: The two lands are South America and southern Africa. Mesosaurus was about 1 meter long and swam in shallow water, so a trip across a wide ocean is very unlikely.\nStep 3: The best explanation is that the two lands were side by side when it lived, and later they moved apart.\nWhy: The same explanation also fits Glossopteris, Lystrosaurus and the scratched rock. An explanation is stronger when it fits many kinds of evidence.'),
  drop('s8-1273', 'g8five', 'Complete the sentences about India.', 'India shares two of the three fossils with {0}. Its scratched rock shows that about 300 million years ago India was {1}. Today much of India is hot, so the evidence suggests that India has {2} since then.', [['South America', 'Antarctica', 'no other land'], ['covered by ice', 'under a warm sea', 'a dry desert'], ['moved', 'stayed in one place', 'turned into an ocean']], ['Antarctica', 'covered by ice', 'moved'],
    'Step 1: Read the row for India. Then look for another row with the same pattern of "Found" and "Not found".\nStep 2: India and Antarctica both have Lystrosaurus and Glossopteris, and neither has Mesosaurus.\nStep 3: The second paragraph says that a sheet of ice leaves scratches, so India was covered by ice.\nStep 4: Thick ice does not form in a place that is hot all year, so India has moved since then.\nWhy: Rock keeps a record of the climate of the place where it was at that time, even if the land is somewhere else today.'),
  mc('s8-1274', 'g8five', 'Suppose two lands began to separate 125 million years ago. Now they are 5,000 kilometers apart. About how far did they move apart each year, on average? (1 kilometer = 100,000 centimeters)', ['4 centimeters', '40 centimeters', '25 centimeters', '4 kilometers'],
    'Step 1: Change the distance to centimeters. A speed for one year is the distance divided by the number of years.\nStep 2: 5,000 × 100,000 = 500,000,000 centimeters.\nStep 3: 500,000,000 ÷ 125,000,000 = 4. So the lands moved apart by about 4 centimeters each year.\nWhy: Plates move about as fast as fingernails grow. Over millions of years, such a small motion can open an ocean.'),
  multi('s8-1275', 'g8five', 'Which TWO new findings would add the most support to the claim that South America and Africa were once joined?', ['Both lands have rivers that flow into the ocean.', 'A band of old rock stops at one coast and goes on at the other.', 'Many of the same kinds of birds fly over both lands today.', 'Both lands have sandy beaches and tall trees near the coast.', 'The sea floor between them is youngest in the middle and older near each coast.'], [1, 4],
    'Step 1: Ask about each finding: would you expect it only if the two lands had once been joined? Or could it be true of any two lands?\nStep 2: Rivers, beaches and trees are found in most lands, and birds can fly over water. These findings do not help to decide.\nStep 3: A band of old rock that stops at one coast and goes on at the other is like a torn page that fits back together.\nStep 4: Sea floor that is youngest in the middle shows that new floor formed there while the lands moved apart.\nWhy: Good evidence is something that one explanation predicts and the other explanations do not.'),
  mc('s8-1276', 'g8five', 'A student says, "The scratches do not show that the lands moved. Maybe all of Earth was frozen 300 million years ago." Which finding would be the best evidence against this idea?', ['Fossils of plants from warm swamps, in rock of the same age in other lands', 'Scratches made by ice in rock of the same age in one more land in the south', 'Fossils of plants from warm swamps, in much younger rock in the same lands', 'Scratches made by ice in much younger rock in lands near the North Pole'],
    'Step 1: Think about what must be true if all of Earth was frozen. What could you not find in rock from that time?\nStep 2: If all of Earth was frozen, no warm swamps could exist 300 million years ago. So a warm swamp from that time would show that the idea is wrong.\nStep 3: The rock must have the same age, because younger rock tells about a different time. The best evidence is fossils of plants from warm swamps, in rock of the same age in other lands.\nWhy: To test an idea, scientists look for something that could not be there if the idea were true.'),
  write('s8-1277', 'g8five', 'Make an argument that Antarctica was once joined to other lands. Use at least two kinds of evidence from the passage and the table, and explain why each one supports the claim.', ['Which fossils does Antarctica share with other lands?', 'Could those living things cross an ocean?', 'What do the rocks show?'],
    ['States a claim: Antarctica was once joined to other lands and later moved away', 'Uses at least two kinds of evidence (for example, Lystrosaurus also in India and southern Africa; Glossopteris in all five lands; scratched rock in all five lands)', 'Explains the evidence (for example, a land animal could not swim across an ocean, and the seeds were too large for the wind to carry far)'],
    'One good answer: Antarctica was once joined to other lands. Lystrosaurus fossils are found in Antarctica, India and southern Africa. It walked on land, so it could not have crossed wide oceans, but it could walk from one land to the next if they were joined. Glossopteris is found in all five lands, and its seeds were too large for the wind to carry far. The rocks match too: all five lands have rock that was scratched by ice about 300 million years ago.\n\nWhy: One shared fossil might have another explanation. Two or more kinds of evidence that point the same way make a much stronger argument.')
];

for (const k in PSG){ const B = window.OWL_BANK && window.OWL_BANK[SETOF[k][0]]; if (B) B.passages[k] = PSG[k]; }
for (const it of NEW){ const B = window.OWL_BANK && window.OWL_BANK[SETOF[it.psg][0]]; if (B) B.items.push(it); }
}
