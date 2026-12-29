/* Grade 8 science: three more topics (s8-pool.js) and their lessons (2026-12-29). home: 'POOL' means that a topic is not on the
   grade's own list. Each state's list is in state-sci.js (SCI_OWN). items/s68-share.js gives them to grades 6 and 7 as well.
   The sources for the facts are listed at the top of s8-pool.js. All wording and examples are Owlmark's own. */
{
window.OWL_TOPICS.S8.push(...[
  { id: 'germs', name: 'Germs and disease', codes: ['OWLM.GERM'] },
  { id: 'acids', name: 'Acids and bases', codes: ['OWLM.ACID'] },
  { id: 'interior', name: 'Inside Earth: layers and earthquake waves', codes: ['OWLM.INTERIOR'] }
].map(t => ({ ...t, home: 'POOL' })));
const L = o => ({ ...o, txt: true });
Object.assign(window.OWL_LESSONS.S8, {
  germs: L({ emoji: '🦠', hook: 'You have a cold and your cousin has strep throat. Only one of you can be helped by an antibiotic. Which one, and why?',
    pic: ['bacteria: one-celled, many live on their own, antibiotics can work', 'virus: not a cell, copies itself only inside living cells, antibiotics do not work', 'spread: air, touch, food, water, insects', 'outbreak: a few places; epidemic: a region; pandemic: many countries'], cap: 'Start with the kind of germ. It tells you how it grows, how it spreads and what can stop it.',
    steps: ['Decide what kind of germ it is. Is it a cell? Can it grow outside a living cell?', 'Find how it travels from one person to the next.', 'Choose the action that breaks that path, such as clean water, soap, cooked food or a vaccine.', 'For data, compare the sick people with the healthy people. Look for what only the sick ones have in common.'],
    watch: [{ q: 'Eight people are sick after a picnic. All eight ate egg salad. Of 30 healthy people, one ate egg salad. What is the most likely source?', steps: ['Look at the sick people: 8 out of 8 ate the salad.', 'Look at the healthy people: only 1 out of 30 ate it.', 'The salad is what the sick people share and the healthy ones mostly do not.'], a: 'The egg salad', careful: 'This is strong evidence, but a lab test of the salad is needed to be sure.' }],
    ex: { q: 'Why does an antibiotic not help against the flu?', a: 'The flu is caused by a virus.', why: 'Antibiotics kill bacteria or stop them from growing.\nThe flu is caused by a virus, and a virus is not a cell.\nWhy? The drug acts on parts that bacteria have and viruses do not.' }, wrong: ['The flu is caused by bacteria.', 'The flu is caused by cold air.', 'The flu cannot spread to people.'],
    tip: 'Rub a little glitter on your hands and go about your day for ten minutes. Where did the glitter end up? Germs travel the same way.' }),
  acids: L({ emoji: '🍋', hook: 'Lemon juice is sour, and soap feels slippery. One number can describe both of them. What does it measure?',
    pic: ['pH 0 to 6: acid (lemon juice about 2, vinegar about 3)', 'pH 7: neutral (pure water)', 'pH 8 to 14: base (sea water about 8, bleach about 13)', 'one step = 10 times', 'acid + base = water + a salt'], cap: 'The pH scale. The farther a number is from 7, the stronger the acid or base.',
    steps: ['Compare the pH with 7. Below is an acid, and above is a base.', 'To compare two liquids, count the whole steps between them. Multiply by 10 for each step.', 'To change the pH, add the opposite. A base raises the pH of an acid, and an acid lowers the pH of a base.', 'For an indicator, match the color with a liquid that you already know.'],
    watch: [{ q: 'Liquid A has a pH of 3 and liquid B has a pH of 6. How many times more acidic is A?', steps: ['Both are acids, because both numbers are below 7.', 'From 6 to 3 there are three steps.', 'Each step is ten times, so 10 × 10 × 10 = 1,000.'], a: '1,000 times', careful: 'Do not subtract and stop at 3. The scale grows by tens, not by ones.' }],
    ex: { q: 'A liquid has a pH of 9. What should you add to bring it to 7?', a: 'A weak acid', why: 'A pH of 9 is above 7, so the liquid is a base.\nAn acid and a base neutralize each other.\nWhy? A little acid lowers the pH, and you stop when it reaches 7.' }, wrong: ['A weak base', 'More of the same liquid', 'A pinch of sand'],
    tip: 'With an adult, stir a spoon of baking soda into a little vinegar. The bubbles are carbon dioxide from an acid and a base that react.' }),
  interior: L({ emoji: '🌋', hook: 'The deepest hole that people have drilled does not even get through the crust. So how do we know that Earth has a liquid layer?',
    pic: ['crust: thin, solid rock (about 5 to 60 km)', 'mantle: hot, dense rock that flows very slowly (about 2,900 km thick)', 'outer core: liquid iron and nickel, makes the magnetic field', 'inner core: solid iron and nickel', 'P waves: pass through solids and liquids; S waves: solids only'], cap: 'Earth\'s layers get denser and hotter toward the center.',
    steps: ['Ask what kind of wave is in the data: P waves, S waves or both.', 'If S waves are missing, look for a liquid on their path.', 'If waves suddenly change speed, they have entered a different material.', 'To explain the order of the layers, use density. The densest material is at the center.'],
    watch: [{ q: 'A station records P waves from a far earthquake, but no S waves. What did the waves pass through?', steps: ['P waves can travel through solids and liquids.', 'S waves can travel only through solids.', 'Something on the path stopped the S waves only, so it was liquid.'], a: 'The outer core', careful: 'The mantle is not a liquid. It is solid rock that flows very slowly, so S waves do pass through it.' }],
    ex: { q: 'Why is there so much iron at the center of Earth?', a: 'Iron is dense and sank when Earth was molten.', why: 'Young Earth was so hot that much of it was melted.\nDense iron sank, and lighter rock rose.\nWhy? Gravity pulls the denser material down when it is free to move.' }, wrong: ['Iron is light and was pushed down.', 'Iron rained down from the clouds.', 'Volcanoes pushed iron to the center.'],
    tip: 'Pour water, oil and syrup into a glass and wait. Draw the layers. How is this like the inside of Earth?' })
});
}
