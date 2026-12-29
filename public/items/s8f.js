/* Grade 8 science, part 6: more Earth and space questions (day and night, seasons, eclipses, the scale of the solar
   system, rock layers), three of them worth two points.

   WHY: Alabama's Grade 6 ACAP Summative science test is all Earth and space science, and its category "Earth's Place
   in the Universe" (standards 6.ES.1 to 6.ES.3: day and night, seasons, tides, eclipses, Moon phases, gravity, scale)
   needs two-point questions (Alabama State Department of Education, 2024 Summative Test Blueprints, Science, read
   2026-12-24). In Owlmark's sequence these topics sit in grade 8, so the questions live here and Alabama's grade 6
   test borrows them. They are also on the grade 8 tests of states that test Earth and space science.

   Every question and data table is Owlmark's own. No state or vendor question was copied.

   FACTS WERE CHECKED AGAINST (read 2026-12-24, plus the sources listed in s8b.js for seasons, phases and eclipses):
   - NASA Jet Propulsion Laboratory, "Solar System Scale" reference guide (diameters: Sun 1,391,400 km, Earth 12,756 km,
     Jupiter 142,984 km; Earth is 149,600,000 km from the Sun) https://www.jpl.nasa.gov/edu/pdfs/scaless_reference.pdf
     Worked out from those: 1,391,400 ÷ 12,756 = 109; 142,984 ÷ 12,756 = 11.2; 149,600,000 ÷ 12,756 = 11,728, so in a
     model with a 1-centimeter Earth the Sun is about 117 meters away.
   - National Park Service, "Geologic Principles: Superposition and Original Horizontality" (see s5.js) */
{
const { mc, multi, drop, two } = window.OWL_SCI;
const E = 'es', P2 = { points: 2, diff: 3 }, B = window.OWL_BANK.S8;
const tbl = (h, rows, title) => ({ k: 'tbl', h, rows, ...(title ? { title } : {}) });
const SEM = 'MS-ESS1-1', SCL = 'MS-ESS1-3', GEO = 'MS-ESS1-4';
const NEW = [
  two('s8-0475', E, SEM,
    ['The table shows the hours of daylight in a city in the northern half of Earth. Why does the city get more daylight in June than in December?', ['Earth is much closer to the Sun in June than in December.', 'In June the north end of Earth\'s axis is tilted toward the Sun.', 'Earth spins more slowly in June.', 'The Sun gives off more light in June.'], 1],
    ['A second city is just as far south of the equator as the first city is north of it. About how many hours of daylight does the second city get on June 21?', ['About 15 hours, because the whole planet has the same season', 'About 12 hours, because days and nights are always equal there', 'About 9 hours, because it is winter there', 'About 24 hours, because the Sun does not set'], 2],
    'Step 1: Read the table: about 15 hours of daylight in June and about 9 hours in December. Then ask what changes during the year.\nStep 2: Earth\'s axis is tilted. In June the north end leans toward the Sun, so northern places get longer days and more direct sunlight.\nStep 3: At the same time the south end leans away. So a city the same distance south of the equator has its short winter days in June: about 9 hours.\nWhy: The tilt of Earth\'s axis causes the seasons. The northern and southern halves of Earth always have opposite seasons.',
    { ...P2, fig: tbl(['Date', 'Hours of daylight'], [['March 21', 'About 12'], ['June 21', 'About 15'], ['September 21', 'About 12'], ['December 21', 'About 9']], 'Daylight in one northern city') }),
  multi('s8-0476', E, SEM, 'Select the TWO statements that correctly explain eclipses.',
    ['A solar eclipse happens at full Moon.', 'In a lunar eclipse, Earth is between the Sun and the Moon, and Earth\'s shadow falls on the Moon.', 'A lunar eclipse can be seen only in the daytime.', 'In a solar eclipse, the Moon is between the Sun and Earth, and the Moon\'s shadow falls on Earth.', 'Eclipses happen every month.'], [1, 3],
    'Step 1: For each kind of eclipse, ask which object is in the middle and whose shadow falls on what.\nStep 2: In a solar eclipse the Moon is in the middle. It blocks the Sun, and its shadow falls on part of Earth. That can happen only at new Moon.\nStep 3: In a lunar eclipse Earth is in the middle, and its shadow falls on the Moon. That can happen only at full Moon, at night.\nWhy: An eclipse needs the Sun, Earth and Moon in a straight line. The Moon\'s orbit is tilted a little, so they do not line up every month.', P2),
  mc('s8-0477', E, SEM, 'Each day the Sun seems to rise in the east, cross the sky and set in the west. What causes this?',
    ['Earth spins on its axis once about every 24 hours.', 'The Sun travels around Earth once a day.', 'Earth travels all the way around the Sun once a day.', 'The Moon pulls the Sun across the sky.'],
    'Step 1: Decide which object is really moving: the Sun or the ground you stand on.\nStep 2: Earth spins on its axis, turning toward the east. One full turn takes about 24 hours.\nStep 3: As your part of Earth turns toward the Sun, the Sun seems to rise. As it turns away, the Sun seems to set.\nWhy: Day and night, and the daily path of the Sun across the sky, are caused by the rotation of Earth.'),
  mc('s8-0478', E, SCL, 'Use the table. About how many Earths, placed side by side, would fit across the Sun?',
    ['About 109', 'About 11', 'About 1,000', 'About 10,000'],
    'Step 1: To compare two sizes, divide the larger one by the smaller one.\nStep 2: The Sun is 1,391,400 kilometers across. Earth is 12,756 kilometers across.\nStep 3: 1,391,400 ÷ 12,756 is about 109.\nWhy: The Sun is far larger than any planet. Dividing one size by another shows how many times larger it is.',
    { fig: tbl(['Object', 'Distance across (diameter)'], [['Earth', '12,756 km'], ['Jupiter', '142,984 km'], ['Sun', '1,391,400 km']], 'Three objects in the solar system') }),
  drop('s8-0479', E, SCL, 'A class builds a scale model of the solar system. Earth is a marble 1 centimeter across. Use the table to complete the sentences.',
    'In this model, Jupiter is a ball about {0} across, and the Sun is a ball about {1} across. Earth is 149,600,000 kilometers from the Sun, so the marble belongs about {2} from the model Sun.',
    [['11 centimeters', '2 centimeters', '100 centimeters'], ['109 centimeters', '11 centimeters', '1,000 centimeters'], ['117 meters', '1 meter', '10 centimeters']], ['11 centimeters', '109 centimeters', '117 meters'],
    'Step 1: In a scale model, every real size is divided by the same number. Here 12,756 kilometers becomes 1 centimeter, so divide each real size by 12,756.\nStep 2: Jupiter: 142,984 ÷ 12,756 is about 11, so 11 centimeters. Sun: 1,391,400 ÷ 12,756 is about 109, so 109 centimeters.\nStep 3: Distance to the Sun: 149,600,000 ÷ 12,756 is about 11,700 centimeters, which is about 117 meters.\nWhy: The solar system is mostly empty space. In a model with a marble for Earth, the Sun is wider than a doorway and more than a football field away.',
    { ...P2, fig: tbl(['Object', 'Distance across (diameter)'], [['Earth', '12,756 km'], ['Jupiter', '142,984 km'], ['Sun', '1,391,400 km']], 'Three objects in the solar system') }),
  mc('s8-0480', E, GEO, 'Two cliffs are 50 kilometers apart. Fossils of the same kind of trilobite are found in one layer of each cliff. This kind of trilobite lived for only a short part of Earth\'s history. What can scientists conclude about those two layers?',
    ['They formed at about the same time.', 'They are made of exactly the same kind of rock.', 'They are the youngest layers in each cliff.', 'They formed on dry land.'],
    'Step 1: Think about what a fossil tells you about the layer that holds it.\nStep 2: An animal is buried in sediment that was laid down while that kind of animal was alive.\nStep 3: This kind of trilobite lived for only a short time. So both layers were laid down in that same short time, even though they are far apart.\nWhy: Fossils of living things that existed for only a short time let scientists match rock layers of the same age in different places.'),
  two('s8-0481', E, GEO,
    ['In a canyon wall, layers 1, 2 and 3 are tilted steeply. Their top edges are worn flat. Layers 4 and 5 lie flat across those worn edges. What happened after layer 3 formed and before layer 4 formed?', ['Layers 1 to 3 were tilted and then worn down.', 'Layer 5 was laid down.', 'Nothing happened.', 'Layers 4 and 5 were tilted and then laid down flat.'], 0],
    ['Layer 4 contains fossil corals and seashells. What does this show about the area when layer 4 formed?', ['It was a desert.', 'It was covered by ice.', 'It was covered by a sea.', 'It was a mountain top.'], 2],
    'Step 1: Use two rules. Sediment is laid down in flat layers, and a lower layer is older than the layer above it.\nStep 2: Layers 1 to 3 began flat, so something tilted them later. Their worn tops show they were then eroded. Only after that was layer 4 laid flat on top.\nStep 3: Corals and seashells live in the sea, so the sediment of layer 4 settled on a sea floor.\nWhy: Rock layers record events in order. Tilting, erosion and fossils let scientists read the history of a place.', P2)
];
for (const it of NEW) { if (!it.diff) it.diff = 2; B.items.push(it); }
}
