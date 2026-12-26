/* Grade 8 science: tap-the-picture questions and build-a-bar-graph questions (2026-12-26).

   WHY: see s-graph.js (Nick's choice of 2026-12-26, "Science graph and hot-spot questions"). This file holds the grade 8
   questions. It loads after s8j.js, so the grade 8 bank is complete when the questions are added.

   The pictures come from sci-figs.js (rock layers, Moon phases, Earth's orbit) and sci-figs2.js (wave, waves, forces).
   Every question and picture is Owlmark's own. The numbers are made up for practice and follow the rules below.
   No state or vendor question was copied.

   FACTS WERE CHECKED AGAINST (read 2026-12-26):
   - OpenStax, Physics, 13.2 "Wave Properties: Speed, Amplitude, Frequency, and Period": amplitude is the distance
     between the resting position and the maximum displacement; wavelength is the distance between adjacent identical
     parts of a wave; amplitude depends only on the amount of energy in the wave; wave speed = frequency × wavelength,
     so in a medium where the speed is constant, the higher the frequency, the smaller the wavelength
     https://openstax.org/books/physics/pages/13-2-wave-properties-speed-amplitude-frequency-and-period
   - OpenStax, University Physics Volume 1, 16.4 "Energy and Power of a Wave": for mechanical waves the energy carried
     is proportional to the square of the amplitude and the square of the frequency
     https://openstax.org/books/university-physics-volume-1/pages/16-4-energy-and-power-of-a-wave
   - OpenStax, Physics, 4.3 "Newton's Second Law of Motion": acceleration is directly proportional to the net external
     force and inversely proportional to mass, a = Fnet / m
     https://openstax.org/books/physics/pages/4-3-newtons-second-law-of-motion
   - OpenStax, Physics, 9.1 "Work, Power, and the Work-Energy Theorem": KE = ½mv²
     https://openstax.org/books/physics/pages/9-1-work-power-and-the-work-energy-theorem
   - National Park Service, "Geologic Principles: Superposition and Original Horizontality": in an undisturbed stack
     of layers the lowest bed is the oldest and the highest bed is the youngest
     https://www.nps.gov/articles/geologic-principles-superposition-and-original-horizontality.htm
   - NASA Science, "Moon Phases": at new moon the Moon is in the same part of the sky as the Sun and its night side
     faces Earth; at full moon the Moon is opposite the Sun as viewed from Earth; at first quarter and third quarter we
     see half of the lit side https://science.nasa.gov/moon/moon-phases/ and NASA Space Place, "What Are the Moon's
     Phases?": the Sun always lights one half of the Moon https://spaceplace.nasa.gov/moon-phases/en/
   - National Weather Service, "Why Do We Have Seasons?": Earth's tilted axis causes the seasons; the axis points most
     toward the Sun around June 21 and away from it around December 21 https://www.weather.gov/lmk/seasons */
{
const A = code => ({ 'FL-BEST': code, TEKS: code });
const hot = (id, cat, code, stem, spot, opts, answer, why, diff = 2) => ({ id, cat, type: 'hot', align: A(code), stem, spot, opts, answer, why, diff });
const bars = (id, cat, code, stem, g, why, diff = 2) => ({ id, cat, type: 'bars', align: A(code), stem, why, diff, ...g });
const B = window.OWL_BANK.S8, P = 'ps', E = 'es';
const NEW = [
  hot('s8-0886', P, 'MS-PS4-1', 'A student sends waves along a rope. Then she shakes the rope harder but just as often, so each wave carries more energy. Click the letter that marks the measurement that increases.',
    { k: 'wave', marks: ['wavelength', 'trough', 'amplitude', 'crest'] }, ['A', 'B', 'C', 'D'], [2],
    'Step 1: Decide which property of a wave depends on the amount of energy it carries. Then find the letter in the diagram that marks that property.\nStep 2: More energy gives a larger amplitude, the distance from the rest position to the top of the wave. Letter A marks the wavelength, a distance along the rope. Letters B and D mark single points, the bottom and the top of a wave.\nStep 3: The arrow at letter C goes from the dashed rest position up to the top of the wave. Letter C marks the amplitude.\nWhy: Shaking the rope just as often keeps the frequency and wavelength the same. The extra energy shows up as a taller wave.'),
  hot('s8-0887', P, 'MS-PS4-1', 'Four waves travel at the same speed along four ropes made of the same material. Each picture shows the same length of rope. Click the wave with the highest frequency.',
    { k: 'waves', rows: [{ label: 'Wave 1', n: 3, amp: 3 }, { label: 'Wave 2', n: 5, amp: 1 }, { label: 'Wave 3', n: 2, amp: 2 }, { label: 'Wave 4', n: 4, amp: 3 }] }, ['Wave 1', 'Wave 2', 'Wave 3', 'Wave 4'], [1],
    'Step 1: Use the rule speed = frequency × wavelength. When the speed is the same, the wave with the shortest wavelength has the highest frequency. Compare the wavelengths in the pictures, not the heights.\nStep 2: Count the complete waves in each picture: Wave 1 has 3, Wave 3 has 2 and Wave 4 has 4.\nStep 3: Wave 2 fits 5 waves into the same length of rope, so it has the shortest wavelength and the highest frequency.\nWhy: Height shows amplitude, not frequency. Wave 2 is the lowest wave in the diagram, but more of its waves pass a point each second.', 3),
  hot('s8-0888', P, 'MS-PS4-1', 'Four waves travel along four ropes of the same material. All four have the same wavelength and frequency. Click the TWO waves that carry the most energy.',
    { k: 'waves', rows: [{ label: 'Wave 1', n: 3, amp: 2 }, { label: 'Wave 2', n: 3, amp: 3 }, { label: 'Wave 3', n: 3, amp: 1 }, { label: 'Wave 4', n: 3, amp: 3 }] }, ['Wave 1', 'Wave 2', 'Wave 3', 'Wave 4'], [1, 3],
    'Step 1: When waves in the same material have the same frequency, the energy they carry depends on one property that you can see in the diagram. Decide which one.\nStep 2: That property is amplitude, the height of the wave above the dashed rest position. Wave 3 is the lowest and Wave 1 is in the middle.\nStep 3: Wave 2 and Wave 4 rise the highest, so they have the largest amplitude and carry the most energy.\nWhy: The energy of a wave grows with the square of its amplitude. A wave twice as tall carries about four times the energy.'),
  hot('s8-0889', P, 'MS-PS2-2', 'Four carts with the same mass are at rest on a level track. Each arrow shows a force on a cart, with its size in newtons (N). Click the cart whose speed will change the most in the first second.',
    { k: 'forces', unit: 'N', rows: [{ label: 'Cart 1', l: 12, r: 12 }, { label: 'Cart 2', l: 20, r: 5 }, { label: 'Cart 3', l: 8, r: 10 }, { label: 'Cart 4', l: 15, r: 9 }] }, ['Cart 1', 'Cart 2', 'Cart 3', 'Cart 4'], [1],
    'Step 1: The change in motion depends on the net force, the force left over after forces in opposite directions are subtracted. For each cart in the diagram, subtract the smaller force from the larger one.\nStep 2: Cart 1: 12 − 12 = 0 N. Cart 3: 10 − 8 = 2 N. Cart 4: 15 − 9 = 6 N.\nStep 3: Cart 2: 20 − 5 = 15 N, the largest net force. All the carts have the same mass, so Cart 2 speeds up the most.\nWhy: Acceleration is proportional to net force. The largest single force (20 N) matters only because so little of it is canceled.'),
  hot('s8-0890', P, 'MS-PS2-2', 'Four carts with the same mass are at rest on a level track. Each arrow shows a force on a cart, with its size in newtons (N). Click the cart that will speed up toward the LEFT.',
    { k: 'forces', unit: 'N', rows: [{ label: 'Cart 1', l: 6, r: 6 }, { label: 'Cart 2', l: 14, r: 9 }, { label: 'Cart 3', l: 5, r: 11 }, { label: 'Cart 4', l: 10, r: 0 }] }, ['Cart 1', 'Cart 2', 'Cart 3', 'Cart 4'], [2],
    'Step 1: A cart speeds up in the direction of the net force. In the diagram, look for a cart whose arrow pointing left is larger than its arrow pointing right.\nStep 2: Cart 1 has balanced forces (6 N each way), so it stays at rest. Cart 2 has 14 N to the right and 9 N to the left, and Cart 4 has only a 10 N force to the right. Both speed up to the right.\nStep 3: Cart 3 has 11 N to the left and 5 N to the right. The net force is 6 N to the left, so Cart 3 speeds up toward the left.\nWhy: The direction of the net force, not the direction of any one force, decides which way an object accelerates.'),
  hot('s8-0891', E, 'MS-ESS1-4', 'The diagram shows four rock layers in a canyon wall. No layer has been moved or turned over. A layer of volcanic ash can be dated: the ash in Layer 2 is 30 million years old. Click the TWO layers that must be older than 30 million years.',
    { k: 'layers', top: 'Top of the canyon wall', layers: [{ label: 'Layer 1: sandstone' }, { label: 'Layer 2: volcanic ash' }, { label: 'Layer 3: shale with fish', fossil: 'fish' }, { label: 'Layer 4: shelly limestone', fossil: 'shell' }] }, ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 4'], [2, 3],
    'Step 1: In a stack of layers that has not been disturbed, each layer formed on top of the one below it. Decide where the layers older than the ash must be in the diagram.\nStep 2: Layer 1 lies on top of the ash, so it formed after the ash fell. It is younger than 30 million years.\nStep 3: Layer 3 and Layer 4 lie below the ash, so they were already there when the ash fell. Both must be older than 30 million years.\nWhy: One dated layer gives a time marker for the whole stack. Everything below it is older and everything above it is younger.', 3),
  hot('s8-0892', E, 'MS-ESS1-1', 'Once in each orbit, the Moon is in the same part of the sky as the Sun, and its lit side faces away from Earth. Click the picture that shows how the Moon looks from Earth at that time.',
    { k: 'phases', list: [{ label: 'A', p: 0.75 }, { label: 'B', p: 0 }, { label: 'C', p: 0.5 }, { label: 'D', p: 0.25 }] }, ['A', 'B', 'C', 'D'], [1],
    'Step 1: The Sun always lights half of the Moon. A phase depends on how much of that lit half is turned toward Earth. Decide how much we see when the lit half faces away from us.\nStep 2: Pictures A and D each show half of the Moon\'s face lit, and picture C shows the whole face lit. In all three, some of the lit half is turned toward Earth.\nStep 3: When the lit side faces away, the side toward Earth is dark. Picture B, the dark disk, shows this phase, the new moon.\nWhy: The Moon does not make its own light. Phases come from the changing positions of the Sun, Earth and the Moon.'),
  hot('s8-0893', E, 'MS-ESS1-1', 'The pictures show how the Moon looks from Earth at four times in one month. Click the TWO pictures that show the Moon when we can see exactly half of its lit side.',
    { k: 'phases', list: [{ label: 'A', p: 0.25 }, { label: 'B', p: 0.5 }, { label: 'C', p: 0.75 }, { label: 'D', p: 0 }] }, ['A', 'B', 'C', 'D'], [0, 2],
    'Step 1: Half of the Moon is always lit by the Sun. Ask how each picture would look if we could see all of that lit half, none of it, or half of it.\nStep 2: Picture B shows a fully lit face, so we see all of the lit half: a full moon. Picture D shows a dark face, so we see none of it: a new moon.\nStep 3: Pictures A and C each show half of the face lit. We see half of the lit half. These are the first quarter and the third quarter.\nWhy: At the quarter phases the Moon is a quarter of the way or three quarters of the way around its orbit, so we look at it from the side.', 3),
  hot('s8-0894', E, 'MS-ESS1-1', 'The diagram shows Earth at four positions in its orbit around the Sun. The letter N marks the north end of Earth\'s tilted axis. Click the position where the northern half of Earth has winter.',
    { k: 'orbit' }, ['A', 'B', 'C', 'D'], [2],
    'Step 1: Seasons come from the tilt of Earth\'s axis. The northern half has winter when the north end of the axis leans away from the Sun. In the diagram, compare the N mark with the direction of the Sun at each position.\nStep 2: At position A the N end leans toward the Sun, so the northern half has summer. At positions B and D the axis leans neither toward nor away from the Sun, so those are spring and fall.\nStep 3: At position C the N end leans away from the Sun. Sunlight strikes the northern half at a low angle and days are short, so it is winter there.\nWhy: The axis keeps pointing the same way in space all year. As Earth moves around the Sun, first one half and then the other leans toward the Sun.'),
  bars('s8-0895', P, 'MS-PS3-1', 'A 2-kilogram cart rolls at four different speeds. Kinetic energy in joules = ½ × mass × speed × speed. The bar graph shows the kinetic energy of the cart at 1 m/s and at 2 m/s. Set the bars for 3 m/s and 4 m/s.',
    { title: 'Kinetic Energy of a 2-kg Cart', xl: 'Speed of the cart', yl: 'Kinetic energy (joules)', cats: ['1 m/s', '2 m/s', '3 m/s', '4 m/s'], given: [1, 4, null, null], answer: [1, 4, 9, 16], max: 16, step: 2, inc: 1 },
    'Step 1: Put the mass and each speed into the rule. Half of the mass is ½ × 2 = 1, so for this cart the kinetic energy equals speed × speed. Check it against the two bars on the graph: 1 × 1 = 1 and 2 × 2 = 4.\nStep 2: At 3 m/s the kinetic energy is 3 × 3 = 9 joules. Raise that bar to 9, halfway between the lines for 8 and 10.\nStep 3: At 4 m/s the kinetic energy is 4 × 4 = 16 joules. Raise that bar to the top line, 16.\nWhy: The bars do not rise in a straight line. Kinetic energy depends on the square of the speed, so doubling the speed from 2 m/s to 4 m/s makes the energy four times as large.', 3),
  bars('s8-0896', P, 'MS-PS3-1', 'Four carts roll at the same speed, 2 m/s. The bar graph shows the kinetic energy of the 1-kilogram cart and the 2-kilogram cart. At the same speed, kinetic energy is proportional to mass. Set the bars for the 3-kilogram cart and the 4-kilogram cart.',
    { title: 'Kinetic Energy at 2 m/s', xl: 'Mass of the cart', yl: 'Kinetic energy (joules)', cats: ['1 kg', '2 kg', '3 kg', '4 kg'], given: [2, 4, null, null], answer: [2, 4, 6, 8], max: 10, step: 2, inc: 1 },
    'Step 1: Proportional means that when the mass is multiplied by a number, the kinetic energy is multiplied by the same number. Read the two bars on the graph to find the energy for each kilogram.\nStep 2: The 1 kg bar shows 2 joules and the 2 kg bar shows 4 joules, so each kilogram adds 2 joules at this speed.\nStep 3: The 3 kg cart has 3 × 2 = 6 joules and the 4 kg cart has 4 × 2 = 8 joules. Raise those bars to 6 and 8.\nWhy: The tops of the bars make a straight line. Kinetic energy grows in step with mass, but it grows with the square of speed.'),
  bars('s8-0897', P, 'MS-PS2-2', 'The same 12-newton net force pushes four carts of different mass. Acceleration in meters per second each second = net force ÷ mass. The bar graph shows the acceleration of the 2-kilogram cart and the 4-kilogram cart. Set the bars for the 3-kilogram cart and the 6-kilogram cart.',
    { title: 'Acceleration With a 12 N Net Force', xl: 'Mass of the cart', yl: 'Acceleration (m/s each second)', cats: ['2 kg', '3 kg', '4 kg', '6 kg'], given: [6, null, 3, null], answer: [6, 4, 3, 2], max: 6, step: 1 },
    'Step 1: Use the rule for each cart: divide the net force, 12 N, by the mass. Check it against the bars on the graph: 12 ÷ 2 = 6 and 12 ÷ 4 = 3.\nStep 2: For the 3 kg cart, 12 ÷ 3 = 4. Raise that bar to 4.\nStep 3: For the 6 kg cart, 12 ÷ 6 = 2. Raise that bar to 2.\nWhy: The bars get shorter as the mass grows. With the same net force, an object with more mass changes its motion more slowly.', 3)
];
for (const it of NEW) B.items.push(it);
}
