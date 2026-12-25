/* Grade 5 science, North Carolina supplement: 21 stand-alone questions for four North Carolina objectives that the
   national bank did not cover.

   WHY: North Carolina's Grade 5 End-of-Grade Science test follows the state's own 2023 standards (NCDPI, EOG Science
   Grades 5 and 8 Test Specifications, April 2026, and the crosswalk of the grade 5 science standards, read
   2026-12-25). Four objectives had no questions: PS.5.2.2 (use mathematics to infer the motion of an object: position,
   direction and speed), LS.5.1.1 (humans as multicellular organisms, organized from cell to organism), LS.5.2.1
   (compare common ecosystems such as estuaries, oceans, lakes, rivers, forests and grasslands by how well they
   support populations) and ESS.5.1.2 (use weather data to explain current and upcoming conditions, including severe
   weather such as hurricanes and tornadoes).

   Codes are North Carolina's objective codes. The flags nat and nc keep these questions on North Carolina's test and in
   topic practice. Every question is worth 1 point, as on the EOG. Every question and table is Owlmark's own, and the
   cars, runners, places, towns and storms in the tables are made up for practice.

   FACTS WERE CHECKED AGAINST (read 2026-12-25):
   - OpenStax, Physics, 2.2 Speed and Velocity (average speed = distance traveled divided by the time it took; speed has
     no direction; position and direction describe where an object is and which way it moves)
     https://openstax.org/books/physics/pages/2-2-speed-and-velocity
   - OpenStax, Anatomy and Physiology 2e, 1.2 Structural Organization of the Human Body (the cell is the smallest
     independently functioning unit of a living organism; a tissue is a group of similar cells that work together; an
     organ is made of two or more tissue types; an organ system is a group of organs that work together; bacteria are
     single cells) https://openstax.org/books/anatomy-and-physiology-2e/pages/1-2-structural-organization-of-the-human-body
   - NOAA Education, Life in an Estuary (a river meets the ocean; fresh water from the land mixes with salty seawater;
     salinity and tides keep changing; nutrients from both the river and the ocean make estuaries some of the most
     productive ecosystems; "nurseries of the sea": most fish and shellfish eaten in the U.S. spend part of their lives
     there) https://www.noaa.gov/education/resource-collections/marine-life/life-in-estuary
   - NASA, Mission: Biomes, Grassland (about 500 to 900 millimeters of rain a year; few trees "due to the lack of
     rainfall") https://science.nasa.gov/kids/earth/mission-biomes/biograssland/
   - NOAA National Ocean Service, How far does light travel in the ocean? (the sunlight zone is the top 200 meters, the
     only zone with enough light for photosynthesis) https://oceanservice.noaa.gov/facts/light_travel.html
   - National Weather Service, Watch/Warning/Advisory Definitions (a watch means storms or tornadoes are possible; a
     warning means one is occurring or about to occur; hurricane = sustained winds of 74 miles per hour or more)
     https://www.weather.gov/lwx/warningsdefined
   - National Weather Service, Tornado Safety ("A tornado is a violently rotating column of air extending from the base
     of a thunderstorm down to the ground") https://www.weather.gov/safety/tornado
   - NOAA NESDIS, How Does a Hurricane Form? (needs ocean water of at least 80°F; tropical storm at 39 miles per hour,
     hurricane at 74; hurricanes weaken over land because they lose the warm ocean water that feeds them, but can
     still bring heavy rain far inland) https://www.nesdis.noaa.gov/about/k-12-education/severe-weather/how-does-hurricane-form
   - NOAA NESDIS, How to Read a Weather Map (H = high pressure, usually fair weather; L = low pressure, can bring
     clouds and storms; pressure is measured with a barometer; at a cold front cold air replaces warm air, with a
     sharp drop in temperature, heavy rain and strong winds)
     https://www.nesdis.noaa.gov/about/k-12-education/weather-forecasting/how-read-weather-map

   This file loads after OWL_SCI.finish('S5') has run: select-all answers and drop-down option lists are final as written. */
{
const B = window.OWL_BANK.S5, F = 'fme', O = 'oe', E = 'es';
const base = (id, cat, code) => ({ id, cat, align: { 'FL-BEST': code, TEKS: code }, nat: true, nc: true });
const mc = (id, cat, code, stem, choices, why, x) => ({ ...base(id, cat, code), type: 'mc', stem, choices, answer: 0, why, diff: 2, ...(x || {}) });
const multi = (id, cat, code, stem, choices, answer, why, x) => ({ ...base(id, cat, code), type: 'multi', stem, choices, answer, why, diff: 2, ...(x || {}) });
const drop = (id, cat, code, stem, text, opts, answer, why, x) => ({ ...base(id, cat, code), type: 'drop', stem, text, opts, answer, why, diff: 2, ...(x || {}) });
const tbl = (h, rows, title) => ({ fig: { k: 'tbl', h, rows, ...(title ? { title } : {}) } });
const MOVE = 'PS.5.2.2', BODY = 'LS.5.1.1', ECO = 'LS.5.2.1', WX = 'ESS.5.1.2';
const NEW = [
  // PS.5.2.2: position, direction and speed from data
  mc('s5-0752', F, MOVE, 'A toy car rolls along a straight track. The table shows how far the car is from the start line every 2 seconds. If the car keeps moving the same way, where will it be at 10 seconds?',
    ['15 meters from the start line', '12 meters from the start line', '10 meters from the start line', '30 meters from the start line'],
    'Step 1: Look down the table for a pattern. How far does the car move in each 2 seconds?\nStep 2: The table shows 0, 3, 6 and 9 meters. The car moves 3 meters every 2 seconds.\nStep 3: Keep the pattern going. At 8 seconds the car is at 12 meters, and at 10 seconds it is at 15 meters from the start line.\nWhy: When an object moves at a steady speed, its position changes by the same amount in each equal amount of time. That pattern lets you tell where it will be next.',
    tbl(['Time', 'Distance from start'], [['0 seconds', '0 meters'], ['2 seconds', '3 meters'], ['4 seconds', '6 meters'], ['6 seconds', '9 meters']], 'A toy car on a track')),
  mc('s5-0753', F, MOVE, 'Three runners ran on a straight track. The table shows how far each one ran and how long it took. Which runner had the greatest speed?',
    ['Ana, because she ran 5 meters each second', 'Cy, because he ran the longest distance', 'Ben, because his time was in the middle', 'Cy, because he ran for the longest time'],
    'Step 1: Speed tells how far something goes in each second. For each row of the table, divide the distance by the time.\nStep 2: Ana: 100 ÷ 20 = 5 meters each second. Ben: 100 ÷ 25 = 4 meters each second. Cy: 120 ÷ 30 = 4 meters each second.\nStep 3: 5 is the greatest, so Ana had the greatest speed. Cy ran the farthest, but he also took the most time.\nWhy: Speed is distance divided by time. You need both numbers to compare how fast things move.',
    tbl(['Runner', 'Distance', 'Time'], [['Ana', '100 meters', '20 seconds'], ['Ben', '100 meters', '25 seconds'], ['Cy', '120 meters', '30 seconds']], 'Three runners')),
  drop('s5-0754', F, MOVE, 'A girl rides her bike east along a straight path. She goes 24 meters in 6 seconds. Then she turns around and rides 24 meters back west. Complete the sentences.',
    'Her speed on the way east was {0} meters each second. When she turned around, her {1} changed. At the end of the ride, her position was {2}.',
    [['144', '18', '4'], ['direction', 'mass'], ['48 meters east of the start', 'back at the start']], ['4', 'direction', 'back at the start'],
    'Step 1: Find the speed first. Divide the distance by the time.\nStep 2: 24 meters ÷ 6 seconds = 4 meters each second.\nStep 3: Turning around changed her direction from east to west. She rode 24 meters east and then 24 meters west, so her position was back at the start. The answers are 4, direction and back at the start.\nWhy: Speed tells how fast, direction tells which way, and position tells where. She traveled 48 meters in all, but she ended where she began.'),
  mc('s5-0755', F, MOVE, 'A ball rolls across a flat floor. The table shows how far the ball is from where it started at the end of each second. What do the data show about the motion of the ball?',
    ['It is slowing down, because it covers less distance each second.', 'It is speeding up, because its distance keeps getting bigger.', 'It moves at a steady speed, because it moves every second.', 'It is rolling backward, because the changes get smaller.'],
    'Step 1: Do not look only at the distances in the table. Find how far the ball moves during each second.\nStep 2: From the table: 4 meters in the first second, then 3 meters (4 to 7), then 2 meters (7 to 9), then 1 meter (9 to 10).\nStep 3: The ball covers less distance each second, so it is slowing down. It is still moving forward, because its distance from the start keeps growing.\nWhy: An object that covers less distance in each equal amount of time is losing speed. Friction with the floor slows a rolling ball.',
    tbl(['Time', 'Distance from start'], [['1 second', '4 meters'], ['2 seconds', '7 meters'], ['3 seconds', '9 meters'], ['4 seconds', '10 meters']], 'A ball rolling on a floor')),
  multi('s5-0756', F, MOVE, 'Two snails start at the same line and crawl in straight paths. After 10 minutes, Snail A is 30 centimeters north of the line. Snail B is 20 centimeters south of the line. Select the TWO statements that are correct.',
    ['Snail A moved faster than Snail B.', 'The snails moved in the same direction.', 'The snails are now 50 centimeters apart.', 'Snail B moved 3 centimeters each minute.', 'The snails are now 10 centimeters apart.'], [0, 2],
    'Step 1: Find the speed of each snail. Then think about which way each one went.\nStep 2: Snail A: 30 ÷ 10 = 3 centimeters each minute. Snail B: 20 ÷ 10 = 2 centimeters each minute. So Snail A moved faster than Snail B.\nStep 3: The snails went in opposite directions, north and south. Add the two distances: 30 + 20 = 50, so the snails are now 50 centimeters apart.\nWhy: To describe motion you need speed, direction and position. Objects that move in opposite directions get farther apart by the sum of their distances.'),
  // LS.5.1.1: humans as multicellular organisms, from cell to organism
  drop('s5-0757', O, BODY, 'Complete the description of how the human body is organized.', 'Groups of similar cells that work together form {0}. Different tissues join to form {1}, such as the heart and the stomach. Organs that work together form {2}.',
    [['organ systems', 'organs', 'tissues'], ['organ systems', 'organs', 'tissues'], ['organ systems', 'organs', 'tissues']], ['tissues', 'organs', 'organ systems'],
    'Step 1: Put the three levels in order from the smallest to the largest.\nStep 2: Cells are the smallest living units. Similar cells that work together form tissues.\nStep 3: Different tissues join to form organs, and organs that work together form organ systems. So the answers are tissues, organs and organ systems.\nWhy: The human body is built in levels: cells, tissues, organs, organ systems, and then the whole organism. Each level is made of parts from the level below it.'),
  mc('s5-0758', O, BODY, 'The heart is made of muscle tissue, nerve tissue and other tissues. They work together to pump blood. Which level of organization is the heart?',
    ['An organ, because it is made of different tissues that do a job together', 'A cell, because it is the smallest living part of the human body', 'A tissue, because it is made of only one kind of cell', 'An organ system, because it is made of many organs working together'],
    'Step 1: Look at what the heart is made of. Is it one kind of part, or several kinds working together?\nStep 2: The heart is made of several kinds of tissue: muscle tissue, nerve tissue and others.\nStep 3: A body part made of two or more kinds of tissue that work together to do a job is an organ. So the heart is an organ.\nWhy: Tissues are groups of similar cells. When different tissues join to do one job, such as pumping blood, they form an organ.'),
  mc('s5-0759', O, BODY, 'The table shows levels of organization in the human body, from smallest to largest. Which level belongs in the row with the question mark?',
    ['Organ system', 'Organism', 'Tissue', 'Cell'],
    'Step 1: Read the example beside the question mark in the table. Count how many organs it names.\nStep 2: The table lists the mouth, the stomach and the intestines. Those are three organs, and they work together to digest food.\nStep 3: A group of organs that work together is an organ system. So the missing level is organ system.\nWhy: The levels go cell, tissue, organ, organ system, organism. The organism is the whole living thing, which has many organ systems.',
    tbl(['Level', 'Example'], [['Cell', 'one muscle cell'], ['Tissue', 'muscle tissue'], ['Organ', 'stomach'], ['?', 'mouth, stomach and intestines working together']], 'Levels of organization')),
  mc('s5-0760', O, BODY, 'A bacterium is made of just one cell. A human is made of a very large number of cells of many kinds. Why is a human called a multicellular organism?',
    ['A human is made of many cells that are organized to work together.', 'A human is larger than most of the other living things on Earth.', 'A human has cells, but a bacterium does not have any cells.', 'A human can move from place to place without any help.'],
    'Step 1: Break the word into parts. "Multi" means many. What does "cellular" tell you about?\nStep 2: "Cellular" is about cells. A bacterium has one cell, so it is a single-celled organism.\nStep 3: A human is made of many cells that are organized to work together, so a human is a multicellular organism.\nWhy: In a multicellular organism, cells do different jobs and are organized into tissues, organs and organ systems.'),
  multi('s5-0761', O, BODY, 'Select the TWO statements about how the human body is organized that are correct.',
    ['An organ is made of only one kind of tissue.', 'The cell is the smallest living unit of the body.', 'A tissue is larger than the organ it is part of.', 'Organs work together in organ systems.', 'Only some parts of the body are made of cells.'], [1, 3],
    'Step 1: Think of the levels in order: cell, tissue, organ, organ system, organism. Check each statement against that order.\nStep 2: The cell is the smallest living unit of the body. Every part of the body is made of cells.\nStep 3: Organs work together in organ systems. For example, the stomach and intestines work together in the digestive system. The other statements are wrong: an organ has two or more kinds of tissue, and a tissue is smaller than its organ.\nWhy: Each level of the body is built from the level below it, so the levels get larger and do bigger jobs as you go up.'),
  // LS.5.2.1: comparing ecosystems by how well they support populations
  mc('s5-0762', O, ECO, 'In an estuary, fresh water from a river mixes with salty water from the ocean. The river and the ocean both carry nutrients into the estuary. Why do many kinds of young fish and shellfish live in estuaries?',
    ['Estuaries are rich in nutrients, so there is plenty of food for young animals.', 'Estuaries have no tides, so the water there never changes at all.', 'Estuaries have the saltiest water on Earth, which young fish need.', 'Estuaries are so deep that sunlight never reaches the animals.'],
    'Step 1: Ask what any population of young animals needs most in order to grow.\nStep 2: Young animals need a lot of food. Food chains start with nutrients, and an estuary gets nutrients from two places: the river and the ocean.\nStep 3: So estuaries are rich in nutrients and have plenty of food for young animals. That is why many fish and shellfish spend the first part of their lives there.\nWhy: Estuaries are some of the most productive ecosystems on Earth. People call them "nurseries of the sea".'),
  mc('s5-0763', O, ECO, 'The table compares a grassland and a forest in the same part of the world. Which statement best explains why Place 1 has few trees?',
    ['Place 1 gets too little rain for many trees to grow.', 'Place 1 gets too much rain for any trees to grow.', 'Grasses use up all of the sunlight before trees can.', 'Trees cannot grow in a place where animals live.'],
    'Step 1: Find the row of the table that is different for the two places and that plants need.\nStep 2: The table shows that Place 1 gets 600 millimeters of rain in a year. Place 2 gets 1,200 millimeters, which is twice as much.\nStep 3: Trees need more water than grasses do. Place 1 gets too little rain for many trees to grow, so grasses are the most common plants there.\nWhy: The amount of rain helps decide which plants can live in an ecosystem. The plants then decide which animals can find food and shelter there.',
    tbl(['', 'Place 1', 'Place 2'], [['Rain in a year (millimeters)', '600', '1,200'], ['Most common plants', 'grasses', 'tall trees']], 'Two ecosystems')),
  mc('s5-0764', O, ECO, 'In the open ocean, enough sunlight for photosynthesis reaches only the top 200 meters of water. Where in the open ocean would you expect to find the most producers, such as algae?',
    ['Near the surface, where there is enough sunlight to make food', 'On the deep ocean floor, where the water is very still', 'In the middle depths, where the water is dark and cold', 'Spread evenly from the surface down to the ocean floor'],
    'Step 1: Ask what producers need in order to make their own food.\nStep 2: Producers make food by photosynthesis, and photosynthesis needs sunlight.\nStep 3: Enough sunlight reaches only the top 200 meters. So most producers live near the surface, where there is enough sunlight to make food.\nWhy: Producers are the start of food chains. Most ocean animals that depend on those food chains also live in or visit the sunlit water near the surface.'),
  drop('s5-0765', O, ECO, 'Complete the sentences to compare three ecosystems.', 'A river holds {0} water. The ocean holds {1} water. In an estuary, the water is {2}.',
    [['fresh', 'salty'], ['fresh', 'salty'], ['a mix of fresh and salty', 'always fresh']], ['fresh', 'salty', 'a mix of fresh and salty'],
    'Step 1: Think about where an estuary is found. Which two bodies of water meet there?\nStep 2: A river carries fresh water off the land. The ocean holds salty water.\nStep 3: An estuary is where a river meets the ocean, so its water is a mix of fresh and salty. The answers are fresh, salty, and a mix of fresh and salty.\nWhy: How salty the water is helps decide which plants and animals can live in a water ecosystem. Living things in an estuary must be able to live with water that keeps changing.'),
  multi('s5-0766', O, ECO, 'Select the TWO statements that correctly compare ecosystems.',
    ['A grassland gets less rain than a forest, so it has fewer trees.', 'An estuary has only fresh water, just like a river.', 'An estuary gets nutrients from both a river and the ocean.', 'Producers in the open ocean live mostly on the deep ocean floor.', 'Every ecosystem has the same kinds of plants and animals.'], [0, 2],
    'Step 1: For each statement, think about what the living things in that ecosystem need: water, sunlight and nutrients.\nStep 2: A grassland gets less rain than a forest, so it has fewer trees. Trees need more water than grasses.\nStep 3: An estuary gets nutrients from both a river and the ocean, which is why so much lives there. The other statements are wrong: estuary water is a mix of fresh and salty, ocean producers live near the sunlit surface, and different ecosystems have different living things.\nWhy: Ecosystems differ in water, sunlight, temperature and nutrients. Those differences decide which populations each ecosystem can support.'),
  // ESS.5.1.2: weather data, forecasts and severe weather
  mc('s5-0767', E, WX, 'The National Weather Service gives a tornado warning for a town. What does the warning mean?',
    ['A tornado is happening or about to happen, so people should take shelter now.', 'Tornadoes are possible later, so people should keep an eye on the weather.', 'The tornado has ended, so it is safe for people to go back outside.', 'Tornadoes cannot form in the town today, so there is nothing to do.'],
    'Step 1: Think about the two words forecasters use: watch and warning. Which one is more urgent?\nStep 2: A watch means that the weather could produce a tornado. People should stay alert.\nStep 3: A warning is more urgent. It means a tornado is happening or about to happen, so people should take shelter now.\nWhy: A tornado is a violently spinning column of air that reaches from a thunderstorm down to the ground. Knowing what a warning means gives people time to get to a safe place.'),
  mc('s5-0768', E, WX, 'A student reads a barometer three times in one day. The table shows the air pressure and the sky each time. Which forecast for the evening do the data best support?',
    ['Clouds and rain or storms are likely, because the air pressure keeps falling.', 'Clear, sunny weather is likely, because the air pressure keeps falling.', 'The weather will stay the same, because air pressure does not affect weather.', 'Snow is certain, because the air pressure is below 1,010 millibars.'],
    'Step 1: Look for a pattern in the pressure column of the table. Is the air pressure rising or falling?\nStep 2: The table shows the pressure falling all day: 1,015, then 1,009, then 1,002 millibars. The sky also goes from a few clouds to thick clouds.\nStep 3: Falling pressure means low pressure is moving in, and low pressure often brings clouds and storms. So clouds and rain or storms are likely.\nWhy: High pressure usually brings fair weather. Low pressure can bring clouds, rain and storms. A barometer measures air pressure, so it helps people forecast the weather.',
    tbl(['Time', 'Pressure', 'Sky'], [['8 a.m.', '1,015', 'a few clouds'], ['Noon', '1,009', 'more clouds'], ['4 p.m.', '1,002', 'thick clouds']], 'Air pressure (millibars) and sky in one town')),
  mc('s5-0769', E, WX, 'A storm over the ocean is called a hurricane when its winds reach 74 miles per hour. The table shows the top wind speed of one storm on four days. On which day did the storm first become a hurricane?',
    ['Day 3, when its winds first passed 74 miles per hour', 'Day 1, when the storm first formed over the ocean', 'Day 2, when its winds reached 50 miles per hour', 'Day 4, when its winds were at their strongest'],
    'Step 1: Find the number in the question that makes a storm a hurricane. Then compare each row of the table with it.\nStep 2: The table shows 35 miles per hour on Day 1 and 50 on Day 2. Both are less than 74.\nStep 3: On Day 3 the wind speed is 80 miles per hour, which is the first one above 74. So the storm first became a hurricane on Day 3.\nWhy: Forecasters measure wind speed to track how strong a storm is. The storm was strongest on Day 4, but it was already a hurricane the day before.',
    tbl(['Day', 'Top wind speed'], [['1', '35 miles per hour'], ['2', '50 miles per hour'], ['3', '80 miles per hour'], ['4', '100 miles per hour']], 'One storm over the ocean')),
  mc('s5-0770', E, WX, 'A hurricane gets its energy from warm ocean water. A hurricane moves from the ocean onto land in North Carolina and keeps moving inland. What will most likely happen to the hurricane?',
    ['It will weaken, because it is cut off from the warm ocean water that feeds it.', 'It will grow stronger, because the land is warmer than the ocean water.', 'It will stay the same strength until it reaches the mountains.', 'It will turn into a tornado as soon as it touches the land.'],
    'Step 1: Find where the question says a hurricane gets its energy. Then ask whether that source is still there over land.\nStep 2: A hurricane gets its energy from warm ocean water. Over land there is no warm ocean water under the storm.\nStep 3: So the hurricane will weaken, because it is cut off from the warm ocean water that feeds it.\nWhy: A weakening hurricane is still dangerous. It can carry heavy rain and cause flooding far from the coast before it dies out.'),
  drop('s5-0771', E, WX, 'Complete the description of a cold front.', 'At a cold front, {0} air moves in and takes the place of {1} air. As the cold front passes a town, the temperature usually {2}.',
    [['cold', 'warm'], ['cold', 'warm'], ['drops', 'rises']], ['cold', 'warm', 'drops'],
    'Step 1: Use the name of the front. Which kind of air is arriving?\nStep 2: At a cold front, cold air moves in and takes the place of warm air.\nStep 3: Because colder air has arrived, the temperature usually drops. So the answers are cold, warm and drops.\nWhy: Weather often changes quickly at a front. A cold front can bring a sharp drop in temperature, heavy rain and strong winds, so forecasters track fronts to predict the weather.'),
  multi('s5-0772', E, WX, 'A weather map shows a large H over one city and a large L over another city. Select the TWO statements that are correct.',
    ['H stands for hurricane, and L stands for lightning.', 'The city under the H will most likely have fair weather.', 'The city under the H has lower air pressure than the city under the L.', 'The city under the L will most likely have clouds and maybe storms.', 'Air pressure cannot be measured, so the letters are only guesses.'], [1, 3],
    'Step 1: Recall what H and L stand for on a weather map.\nStep 2: H marks high air pressure. High pressure usually brings clear skies, so the city under the H will most likely have fair weather.\nStep 3: L marks low air pressure. Low pressure often brings clouds, rain and storms, so the city under the L will most likely have clouds and maybe storms.\nWhy: Air pressure is measured with a barometer. Meteorologists map highs and lows to explain the weather now and to forecast what is coming.')
];
for (const it of NEW) B.items.push(it);
// Topic practice: each North Carolina code joins the topic it belongs to.
const TP = window.OWL_TOPICS.S5, join = (id, codes) => { const t = TP.find(x => x.id === id); if (t) t.codes.push(...codes); };
join('force', [MOVE]); join('organs', [BODY]); join('eco', [ECO]); join('wx', [WX]);
}
