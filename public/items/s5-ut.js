/* Utah RISE Science, grade 4: one question cluster written for Utah's strand 4.4 (observable patterns in the sky).
   Utah teaches the Sun, the stars, day and night and shadows in grade 4. Our bank keeps those ideas in the grade 5
   list, so this cluster sits there too. It carries the flag "ut" and reaches a test only through the Utah profile
   (items/s-ut.js builds the per-grade lists, items/state-sci.js keeps it off every other state's test).

   Every question is original. The Utah State Board of Education's blueprint and standards were read for coverage
   only. No state or vendor question was copied.

   Facts checked online before writing (only pages that were read are listed):
   - NASA, What Is Earth? (Grades K-4) (Earth makes one full spin every 24 hours; the spin causes day and night;
     places facing the Sun have day and places facing away have night; one trip around the Sun takes 365 days)
     https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-earth-grades-k-4/
   - NASA Science, Earth Facts (one rotation takes about 23.9 hours; one orbit takes about 365.25 days)
     https://science.nasa.gov/earth/facts/

   The globe and lamp notes are a made-up classroom model that follows those facts. */
{
const B = window.OWL_BANK.S5, SK = 'Day, night and the spinning Earth', C = '5-ESS1-2';
const base = id => ({ id, cat: 'es', psg: 'ut4globe', nat: true, ut: true, align: { 'FL-BEST': C, TEKS: C }, diff: 2, skill: SK });
const mc = (id, stem, choices, why) => ({ ...base(id), type: 'mc', stem, choices, answer: 0, why });

Object.assign(B.passages, {
  ut4globe: { title: 'The Globe and the Lamp', paras: [
    'A class wants to know why day turns into night. The students put a sticker on a globe to mark their town. In a dark room, they shine a lamp on the globe. The lamp stands for the Sun. The lamp stays in one place the whole time.',
    'One student slowly turns the globe all the way around one time. At each quarter turn, the class writes down where the sticker is and what time of day that models.',
    'The table shows their notes.'],
    fig: { k: 'tbl', h: ['Turn', 'Sticker', 'Models'], rows: [['Start', 'faces the lamp', 'noon'], ['One quarter', 'at the edge of the light', 'sunset'], ['One half', 'faces away from the lamp', 'midnight'], ['Three quarters', 'at the edge of the light', 'sunrise'], ['One full turn', 'faces the lamp again', 'noon']] } }
});

const NEW = [
  mc('s5-0872', 'What does one full turn of the globe model?',
    ['one day, which is about 24 hours', 'one year, which is about 365 days', 'one month, which is about 30 days', 'one season, which is about 3 months'],
    'Step 1: Read the first row and the last row of the table.\nStep 2: The table shows noon at the start and noon again after one full turn. The time from one noon to the next noon is one day.\nStep 3: So one full turn models one day, which is about 24 hours.\nWhy: Earth spins all the way around about once every 24 hours. That spin gives us one day and one night.'),
  mc('s5-0873', 'In the model, the lamp never moves. Why does the Sun seem to move across our sky each day?',
    ['Earth spins, so our view of the Sun changes.', 'The Sun circles around Earth once each day.', 'Clouds push the Sun from one side to the other.', 'The Moon pulls the Sun across the daytime sky.'],
    'Step 1: Look at what moved in the model and what stayed still.\nStep 2: The passage says the lamp stays in one place. The table shows the sticker going from facing the lamp to the edge of the light and then away from the lamp, all because the globe turned.\nStep 3: So the Sun seems to move because Earth spins and our view of the Sun changes.\nWhy: We do not feel Earth spin, so it looks as if the Sun is moving. The model shows that the spin of Earth explains the pattern.'),
  mc('s5-0874', 'It is noon at the sticker. What time is it on the opposite side of the globe?',
    ['about midnight, because that side faces away from the lamp', 'about noon, because the whole globe is lit at one time', 'about sunrise, because that side is at the edge of the light', 'about noon, because the light shines through the globe'],
    'Step 1: Find the row of the table where the sticker itself is on the side away from the lamp.\nStep 2: The table shows that a place facing away from the lamp models midnight. When the sticker faces the lamp, the opposite side of the globe faces away.\nStep 3: So it is about midnight there, because that side faces away from the lamp.\nWhy: The Sun lights only half of Earth at a time. While one side has day, the other side has night.'),
  { ...base('s5-0875'), type: 'multi', stem: 'Select the TWO patterns that are evidence that Earth spins.',
    choices: ['Day and night repeat about every 24 hours.', 'Shadows change length and direction during the day.', 'Summer is warmer than winter.', 'The Moon has craters on its surface.', 'A year is about 365 days long.'], answer: [0, 1],
    why: 'Step 1: Ask which patterns repeat every single day.\nStep 2: The table shows the sticker moving into the light and out of it once in each full turn, which gives day and night. As a place turns, the Sun appears in a different part of the sky, so shadows change length and direction.\nStep 3: The answers are that day and night repeat about every 24 hours and that shadows change during the day.\nWhy: A daily pattern needs a daily cause. The spin of Earth happens once a day, so it explains both patterns.' },
  { ...base('s5-0876'), type: 'drop', stem: 'Complete the sentences about Earth.',
    text: 'Earth {0} about once every 24 hours. This motion causes {1}. Earth also {2} the Sun about once every 365 days.',
    opts: [['spins all the way around', 'travels around the Sun'], ['day and night', 'the craters on the Moon', 'the rain'], ['moves around', 'stops beside', 'turns into']], answer: ['spins all the way around', 'day and night', 'moves around'],
    why: 'Step 1: Keep the two motions of Earth apart: one takes a day, and one takes a year.\nStep 2: The table shows that one full turn of the globe goes from noon to the next noon, so the spin causes day and night. The trip of Earth around the Sun takes much longer, about 365 days.\nStep 3: The answers are spins all the way around, day and night, and moves around.\nWhy: Earth spins and travels around the Sun at the same time. The spin gives us the day, and the trip around the Sun gives us the year.' }
];
for (const it of NEW) B.items.push(it);
}
