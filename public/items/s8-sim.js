/* Grade 8 science: an investigation set whose data come from a simulation the child runs (2026-12-26).

   WHY: see items/s7-sim.js and items/sci-sim.js (Nick, 2026-12-26: "Simulation tools for science?"). The model and
   its sources are in items/sci-sim.js: with no friction, m g h at the top becomes 1/2 m v^2 at the bottom, so
   v^2 = 2 g h. Loaded after s8-graph.js.

   Set g8simcart, "The Cart on the Ramp" (physical science, MS-PS3-1: how kinetic energy depends on mass and on
   speed). Every question shows the simulation, and the child's own table of trials follows them through the set.
   Each stem names the trials to run, and each explanation gives the values those trials produce.

   Every number in the questions is a result of the model (g = 9.8 m/s^2): speed 1.40, 1.98, 2.80 and 3.96 m/s from
   10, 20, 40 and 80 cm for every mass; kinetic energy 0.49, 0.98, 1.96, 3.92 J (0.5 kg), 0.98, 1.96, 3.92, 7.84 J
   (1 kg), 1.96, 3.92, 7.84, 15.68 J (2 kg). Storyline and questions are Owlmark's own. */
{
const P = 'ps', B = window.OWL_BANK.S8, C = 'MS-PS3-1', K = 'g8simcart';
const SIM = { k: 'sim', id: 'cart' };
const base = id => ({ id, cat: P, psg: K, md: P, pe: C, fig: SIM, align: { 'FL-BEST': C, TEKS: C } });
const mc = (id, stem, choices, why) => ({ ...base(id), type: 'mc', stem, choices, answer: 0, why, diff: 2 });
const multi = (id, stem, choices, answer, why) => ({ ...base(id), type: 'multi', stem, choices, answer, why, diff: 2 });
const drop = (id, stem, text, opts, answer, why) => ({ ...base(id), type: 'drop', stem, text, opts, answer, why, diff: 2 });
const write = (id, stem, plan, rubric, model) => ({ ...base(id), type: 'write', scr: true, points: 3, stem, plan, rubric, model, len: 'Write three or four sentences.', diff: 3 });
B.passages[K] = { title: 'The Cart on the Ramp', paras: [
  'A class wants to know what decides how fast a cart is moving at the bottom of a ramp, and how much kinetic energy it has there. Kinetic energy is the energy an object has because it is moving. It is measured in joules (J).',
  'The class uses a simulation. A cart starts from rest at the top of a ramp, rolls down and passes a speed sensor on the flat track. The simulation leaves out friction and air resistance, so no energy is lost on the way down. You choose the height of the ramp and the mass of the cart.',
  'The simulation is shown with every question in this set. Choose your settings and press "Release the cart". Each new trial is added to the table called My data, and your table stays with you from question to question.'] };
const NEW = [
  mc('s8-0898', 'Run the cart from a height of 20 cm with each of the three masses. What happens to the speed at the bottom as the mass of the cart increases?',
    ['The speed stays the same.', 'The speed doubles each time the mass doubles.', 'The speed is cut in half each time the mass doubles.', 'The speed rises and then falls.'],
    'Step 1: Set the height to 20 cm. Run three trials, one for each mass, and read the Speed column of your table.\nStep 2: The 0.5 kg cart, the 1 kg cart and the 2 kg cart all reach 1.98 meters per second.\nStep 3: The mass changed, but the speed did not. The speed stays the same.\nWhy: A cart with more mass has more stored energy at the top, but it also takes more energy to get it moving. The two effects cancel. With no friction, the speed at the bottom depends on the height of the ramp and not on the mass.'),
  mc('s8-0899', 'Keep the mass at 1 kg. Run the cart from 10 cm and from 40 cm. How do the results at 40 cm compare with the results at 10 cm?',
    ['The speed is 2 times as great, and the kinetic energy is 4 times as great.', 'The speed is 4 times as great, and the kinetic energy is 4 times as great.', 'The speed is 2 times as great, and the kinetic energy is 2 times as great.', 'The speed is 4 times as great, and the kinetic energy is 16 times as great.'],
    'Step 1: Run the two trials and find their rows in your table. Divide each result at 40 cm by the same result at 10 cm.\nStep 2: Speed: 2.80 ÷ 1.40 = 2. Kinetic energy: 3.92 ÷ 0.98 = 4.\nStep 3: The speed is 2 times as great, and the kinetic energy is 4 times as great.\nWhy: Kinetic energy grows with the square of the speed. When the speed doubles, the kinetic energy is 2 × 2 = 4 times as great.'),
  drop('s8-0900', 'Complete the sentences. Run the trials you need.', 'From a height of 40 cm, the 0.5 kg cart has {0} J of kinetic energy and the 2 kg cart has {1} J. At the same speed, a cart with 4 times the mass has {2} times the kinetic energy.',
    [['1.96', '0.98', '3.92'], ['7.84', '3.92', '15.68'], ['4', '2', '16']], ['1.96', '7.84', '4'],
    'Step 1: Set the height to 40 cm. Run the 0.5 kg cart and the 2 kg cart, and read the Kinetic energy column of your table.\nStep 2: The 0.5 kg cart has 1.96 joules and the 2 kg cart has 7.84 joules. Both carts move at 2.80 meters per second.\nStep 3: Divide: 7.84 ÷ 1.96 = 4. With 4 times the mass and the same speed, the cart has 4 times the kinetic energy.\nWhy: Kinetic energy is in proportion to mass. At the same speed, twice the mass means twice the energy, and 4 times the mass means 4 times the energy.'),
  multi('s8-0901', 'Select the TWO statements that the simulation supports. Run trials to test each one.', ['A cart with more mass always reaches the bottom at a greater speed.', 'From the same height, every cart reaches the bottom at the same speed.', 'Doubling the height of the ramp doubles the speed.', 'From the same height, a cart with more mass has more kinetic energy.', 'Kinetic energy depends only on the speed of the cart.'], [1, 3],
    'Step 1: Test each statement with trials. One row of your table that does not fit is enough to rule a statement out.\nStep 2: From 20 cm, all three carts reach 1.98 meters per second, so more mass does not mean more speed. Going from 10 cm to 20 cm changes the speed from 1.40 to 1.98, which is less than double.\nStep 3: From 20 cm the carts have 0.98, 1.96 and 3.92 joules, so at one speed the cart with more mass has more kinetic energy. The two supported statements are that every cart reaches the same speed from the same height, and that a cart with more mass has more kinetic energy.\nWhy: Kinetic energy depends on two things, mass and speed. A fair test changes one of them and holds the other the same.'),
  mc('s8-0902', 'Which two trials give the cart the same kinetic energy at the bottom?',
    ['The 0.5 kg cart from 80 cm and the 2 kg cart from 20 cm', 'The 1 kg cart from 10 cm and the 1 kg cart from 40 cm', 'The 0.5 kg cart from 10 cm and the 2 kg cart from 10 cm', 'The 2 kg cart from 80 cm and the 1 kg cart from 20 cm'],
    'Step 1: Run both trials in each answer choice. Compare the two values in the Kinetic energy column of your table.\nStep 2: The 0.5 kg cart from 80 cm has 3.92 joules, and the 2 kg cart from 20 cm also has 3.92 joules. In the other choices the two values differ: 0.98 and 3.92, 0.49 and 1.96, 15.68 and 1.96.\nStep 3: The matching pair is the 0.5 kg cart from 80 cm and the 2 kg cart from 20 cm.\nWhy: A light cart that moves fast can have the same kinetic energy as a heavy cart that moves slowly. Here one cart has one fourth of the mass but twice the speed, and 2 × 2 = 4 makes up the difference.'),
  write('s8-0903', 'A student says, "The only way to give a cart 4 times as much kinetic energy is to make its mass 4 times as great." Use data from your own trials to show another way. Then explain what the data show about how mass and speed each change kinetic energy.',
    ['What happens to the kinetic energy when only the mass changes?', 'What happens when the same cart goes twice as fast?', 'Which change has the bigger effect?'],
    ['States that the claim is wrong or incomplete: a cart also gets 4 times the kinetic energy by going twice as fast (from a ramp 4 times as high)', 'Uses data from the simulation (for example, the 1 kg cart has 0.98 J at 1.40 m/s from 10 cm and 3.92 J at 2.80 m/s from 40 cm)', 'Explains both relationships: kinetic energy is in proportion to mass (twice the mass, twice the energy), but it grows with the square of the speed (twice the speed, 4 times the energy)'],
    'One good answer: The student is not right, because speed changes kinetic energy too. In my trials the 1 kg cart had 0.98 joules at 1.40 meters per second from the 10 cm ramp, and 3.92 joules at 2.80 meters per second from the 40 cm ramp. Its mass stayed the same, its speed doubled, and its kinetic energy became 4 times as great. Doubling the mass only doubles the kinetic energy, so speed has the bigger effect.\n\nWhy: Kinetic energy is in proportion to the mass of an object and to the square of its speed.')
];
for (const it of NEW) B.items.push(it);
}
