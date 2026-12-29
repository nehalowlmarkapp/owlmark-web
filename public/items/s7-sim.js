/* Grade 7 science: the first investigation set whose data come from a simulation the child runs (2026-12-26).

   WHY: Nick, 2026-12-26: "Simulation tools for science?" and "Variables in the simulation depend on the science
   itself ... You are just building a simulation to help prove science concepts". The model (logistic growth) and its
   source are in items/sci-sim.js. Loaded after s7c.js and before s8e.js, which copies the set into grade 8.

   Set g7simpond, "The Duckweed Tanks" (life science, MS-LS2-1: the effects of resource availability on a
   population). No data table in the passage: every question shows the simulation, and the child's own table of
   trials follows them through the set. Each stem names the trials to run, and each explanation gives the values
   those trials produce, so it can be followed without the simulation.

   Every number in the questions is a result of the model: low food 45, 86, 98, 100, 100 plants on days 5, 10, 15, 20
   and 30; medium food 56, 148, 191, 199, 200; high food 64, 233, 365, 395, 400. tools check: OWL_SIM.calc.
   Storyline and questions are Owlmark's own. Duckweed as a tiny plant that floats on ponds: see the sources in the
   header of s5-md4.js (set mdduck). */
{
const { mc, multi, drop } = window.OWL_SCI;
const L = 'ls', B = window.OWL_BANK.S7, C = 'MS-LS2-1', K = 'g7simpond';
const SIM = { k: 'sim', id: 'pond' };
const write = (id, cat, code, psg, stem, plan, rubric, model) => ({ id, cat, psg, fig: SIM, type: 'write', scr: true, points: 3, align: { 'FL-BEST': code, TEKS: code }, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
B.passages = B.passages || {};
B.passages[K] = { title: 'The Duckweed Tanks', paras: [
  'Duckweed is a tiny green plant that floats on ponds. Each plant can make new plants, so a few plants can become many. A class wonders how many duckweed plants a tank of water can hold, and what sets the limit.',
  'The class uses a simulation. Every tank is the same size, gets the same light and starts with 10 plants. The plants need food, the nutrients dissolved in the water, to grow and to make new plants. In this model, a tank with more food in its water can support more plants. You choose how much food is in the water and how many days the plants grow.',
  'The simulation is shown with every question in this set. Choose your settings and press "Grow the plants". Each new trial is added to the table called My data, and your table stays with you from question to question.'] };
const X = { psg: K, diff: 2, fig: SIM };
const NEW = [
  mc('s7-0208', L, C, 'Set the food to Low. Run the tank for 5, 10, 20 and 30 days. Which statement describes how the population changes?',
    ['It grows quickly at first, then slows and levels off at about 100 plants.', 'It grows by the same number of plants every 5 days.', 'It keeps doubling for the whole 30 days.', 'It grows to about 100 plants in the first days and then drops back to 10.'],
    'Step 1: Run the four trials with the food set to Low. Read down the Plants column of your table and find how many plants were added between one trial and the next.\nStep 2: The table shows 45 plants on day 5, 86 on day 10, 100 on day 20 and 100 on day 30. From day 5 to day 10 the tank gained 41 plants. From day 20 to day 30 it gained none.\nStep 3: The population grows quickly at first, then slows and levels off at about 100 plants.\nWhy: A population grows fast while it has plenty of what it needs. Growth slows as the resource is shared among more and more individuals.', X),
  mc('s7-0209', L, C, 'Run all three tanks for 30 days. How does the amount of food change the number of plants a tank ends up with?',
    ['More food means more plants: about 100, 200 and 400.', 'Every tank ends with about the same number of plants.', 'More food means fewer plants: about 400, 200 and 100.', 'Only the tank with high food still has plants.'],
    'Step 1: Set the days to 30 and run one trial for each amount of food. Compare the three rows of your table.\nStep 2: After 30 days the low-food tank holds 100 plants, the medium-food tank 200 and the high-food tank 400.\nStep 3: More food means more plants: about 100, 200 and 400.\nWhy: The amount of a resource sets how large a population can get. In this model, twice the food supports twice as many plants.', X),
  drop('s7-0210', L, C, 'Complete the sentences. Run the trials you need.', 'After 5 days, the low-food tank has {0} plants and the high-food tank has {1} plants. After 30 days, the high-food tank has {2} times as many plants as the low-food tank.',
    [['45', '10', '86'], ['64', '233', '400'], ['4', '2', '40']], ['45', '64', '4'],
    'Step 1: Run four trials: low food and high food for 5 days, then low food and high food for 30 days. Find those rows in your table.\nStep 2: On day 5 the low-food tank has 45 plants and the high-food tank has 64. On day 30 they have 100 and 400.\nStep 3: Divide the day 30 numbers: 400 ÷ 100 = 4. The high-food tank has 4 times as many plants.\nWhy: Early on, every tank has more food than its few plants can use, so the tanks look alike. The amount of food matters most once the tanks are crowded.', X),
  multi('s7-0211', L, C, 'Select the TWO statements that the simulation supports. Run trials to test each one.', ['The three tanks differ the most on day 5.', 'In every tank, the population stops growing at a limit.', 'The population doubles every 5 days for all 30 days.', 'The low-food tank ends with no plants.', 'A tank with more food has a higher limit.'], [1, 4],
    'Step 1: Test each statement with trials. One row of your table that does not fit is enough to rule a statement out.\nStep 2: On day 5 the tanks hold 45, 56 and 64 plants, which are close together. On day 30 they hold 100, 200 and 400, which are far apart. In the high-food tank the numbers go 64, 233, 365, 395, 400, so the population does not keep doubling.\nStep 3: Each tank ends at a steady number (100, 200 or 400), and the number is higher when there is more food. Those are the two statements the simulation supports.\nWhy: Every environment can support only so many individuals of one kind. More of a needed resource raises that limit.', X),
  mc('s7-0212', L, C, 'Why does the population in each tank stop growing?',
    ['As the plants multiply, each one gets a smaller share of the food, until the tank holds as many plants as its food can support.', 'The tank runs out of water after about 20 days.', 'Duckweed plants live for only 20 days.', 'The plants stop needing food once the tank is full, so they stay alive without making any new plants for the rest of the test.'],
    'Step 1: Look in your table for the time when growth slows. Is it when the plants are few or when they are many?\nStep 2: In the high-food tank the population gains 169 plants from day 5 to day 10 (64 to 233), but only 5 plants from day 20 to day 30 (395 to 400). Growth slows when the tank is crowded.\nStep 3: The food is shared among more and more plants. The population stops growing when the tank holds as many plants as its food can support.\nWhy: The largest population that an environment can support is called its carrying capacity. Limited resources set it.', X),
  write('s7-0213', L, C, K, 'Rain washes fertilizer from a farm field into a pond that has duckweed. Fertilizer is food for the plants. Use data from your own trials to predict what will happen to the duckweed population over the next month, and explain why.',
    ['Which tank is like the pond before the rain? Which is like it after?', 'How many plants did those tanks hold after 30 days?', 'What sets the limit on a population?'],
    ['Predicts that the duckweed population will grow to a larger number and then level off at a new, higher limit', 'Uses data from the simulation (for example, after 30 days the low-food tank held about 100 plants and the high-food tank about 400)', 'Explains that the amount of a resource, here food, limits how large a population can get, so more food lets the pond support more plants'],
    'One good answer: The duckweed population will grow and then level off at a higher number than before. In my trials, the low-food tank leveled off at about 100 plants after 30 days, but the high-food tank reached about 400. Food is a resource that limits how many plants the water can support. The fertilizer adds food, so the pond can support more duckweed.\n\nWhy: When a limiting resource becomes more plentiful, the population that depends on it can grow larger.')
];
for (const it of NEW) { if (!it.diff) it.diff = 2; B.items.push(it); }
}
