/* Grade 5 science for Georgia, part 2 (2026-12-23). Loaded after s5-fl3.js.

   WHY: The Georgia Milestones grade 5 practice test takes 9 Earth Science questions each time (23% of the test,
   standard S5E1: constructive and destructive processes, and how technology and people limit or predict their
   effects). Our Georgia Earth pool had only about 20 questions, so the same ones came back on a second and third
   test. This file adds 20 more.

   CHECKED BEFORE WRITING (2026-12-23):
   - National Park Service, Canaveral National Seashore, "Dunes" (https://www.nps.gov/cana/learn/nature/dunes.htm):
     wind-driven sand strikes grass blades and drops, so the dune builds up; roots of dune plants bind the grains
     of sand and help the dune stand up to wind and waves; the dune acts as a dike that prevents inland flooding;
     foot traffic kills dune plants and begins erosion; boardwalks protect the dune.
   - National Park Service, Shenandoah National Park education program, geology lesson plan: weathering = breaking
     rock into smaller pieces (ice wedging, root wedging, acid rain); erosion = movement of rock by gravity,
     running water, waves, moving ice and wind.
   - NOAA National Severe Storms Laboratory, "Severe Weather 101: Flood Forecasting"
     (https://www.nssl.noaa.gov/education/svrwx101/floods/forecasting/): instruments measure water levels in
     streams, rivers and lakes; forecasters combine radar and satellite data; computer models predict river levels.
   - Checked earlier the same day for s4.js and s5-ga.js: NPS Scotts Bluff "Weathering and Erosion" (frost wedging;
     wind builds dunes); CK-12 Earth Science "Deposition by Streams" (a river drops sediment where it slows; deltas);
     NPS Yosemite geology (glaciers widen valleys into a U shape); USDA NRCS rangeland erosion fact sheet (bare soil
     erodes most easily; more erosion on steep slopes); USGS ShakeAlert overview (detects an earthquake after it
     starts and sends alerts ahead of the strong shaking; it does not predict earthquakes); USGS Fact Sheet 2005-3052
     (braces, dampers and base isolators make buildings safer in earthquakes); NOAA "The science behind tsunamis"
     (deep-ocean stations and warning centers; move to high ground).
   Georgia's own sample questions were not used. Every question and data table is Owlmark's own; the numbers in the
   investigations are made up for practice.
   Flags: ga: 'e' = Georgia Earth Science; nat keeps these off the Texas test. Drag tiles are listed in mixed order. */
{
const { mc, multi, drag } = window.OWL_SCI;
const B = window.OWL_BANK.S5;
const E = 'es', C = '5.10C';
const T = (h, rows) => ({ fig: { k: 'tbl', h, rows } });
const NEW = [
  mc('s5-0610', E, C, 'A fast river flows into a calm lake. Where the river meets the lake, the water slows down, and sand and mud settle to the bottom. After many years, new land sticks out into the lake. Which process built this land?',
    ['Deposition, a constructive process', 'Weathering, a destructive process', 'Erosion, a destructive process', 'An earthquake, a destructive process'],
    'Step 1: Ask what the water did with the sand and mud. It dropped them.\nStep 2: Dropping sediment in a new place is called deposition.\nStep 3: The dropped sediment piled up and made new land, so the process built land up.\nWhy: Constructive processes build up the land. A river drops its sediment where it slows down.'),
  mc('s5-0611', E, C, 'On a beach, wind blows dry sand toward a patch of tall grass. The sand hits the blades of grass and drops to the ground. Over time, what happens at the patch of grass?',
    ['A sand dune builds up.', 'A canyon is cut into the beach.', 'The grass turns the sand into rock.', 'The sand is carried out to sea.'],
    'Step 1: The wind carries sand until something slows it down.\nStep 2: The grass blades stop the sand, and the sand falls in the same place again and again.\nStep 3: The pile of sand grows taller around the grass.\nWhy: Wind is a constructive force when it drops sand. Dunes build up where plants trap blowing sand.'),
  mc('s5-0612', E, C, 'Sea oats are tall grasses that grow on sand dunes. Their roots spread through the sand. How do the roots affect the dune?',
    ['They hold the grains of sand together, so the dune can better stand up to wind and waves.', 'They break the sand into much smaller grains, so the wind can carry the whole dune away.', 'They pull salt water into the dune, so the dune sinks.', 'They push the sand out to sea.'],
    'Step 1: Loose sand is easy for wind and waves to move.\nStep 2: Roots wrap around the grains and hold them in place.\nStep 3: Sand that is held together is harder to carry away.\nWhy: Living things can change the land. Plant roots slow erosion by holding sand and soil in place.'),
  mc('s5-0613', E, C, 'Visitors at a beach walk straight over the dunes to reach the water. The plants on the paths die, and wind begins to blow the bare sand away. Which solution lets people reach the beach and protects the dunes?',
    ['Build a raised boardwalk over the dunes.', 'Remove the rest of the dune plants.', 'Flatten the dunes with a bulldozer.', 'Pour water on the paths each day.'],
    'Step 1: Find the cause of the erosion. Feet killed the plants that held the sand.\nStep 2: A good solution keeps feet off the plants but still lets people cross.\nStep 3: A boardwalk carries people above the dune, so the plants underneath can keep growing.\nWhy: People can limit erosion with careful building. Protecting dune plants protects the dune.'),
  mc('s5-0614', E, C, 'A town sits behind a line of tall sand dunes. During a storm, high waves crash on the beach. How do the dunes help the town?',
    ['They act like a wall that keeps the sea from flooding the land behind them.', 'They stop the wind from blowing anywhere near the town while the storm is passing by.', 'They make the storm weaker over the ocean.', 'They soak up all of the rain that falls on the town.'],
    'Step 1: The danger in the question is high water from the sea.\nStep 2: The dunes stand between the sea and the town, and they are higher than the beach.\nStep 3: Water has to get over or through the dunes to reach the town.\nWhy: A healthy dune works like a wall. It is a landform that protects the land behind it from flooding.'),
  mc('s5-0615', E, C, 'Rain fills a crack in a large rock. At night the water freezes, and the crack gets a little wider. This happens again and again all winter. In spring, a piece of the rock breaks off but stays where it is. Which process broke the rock?',
    ['Weathering', 'Erosion', 'Deposition', 'A volcanic eruption'],
    'Step 1: Ask what happened to the rock: it was broken into smaller pieces.\nStep 2: Ask whether the pieces were carried away. They were not. The piece stayed where it was.\nStep 3: Breaking rock into pieces without moving it has its own name.\nWhy: Weathering breaks rock down. Erosion is the next step, when the pieces are moved to a new place.'),
  mc('s5-0616', E, C, 'A small tree sprouts in a crack in a boulder. As the tree grows, its roots get thicker, and the crack gets wider. After many years the boulder splits in two. What does this show?',
    ['Living things can cause weathering.', 'Trees turn rock into soil in one day.', 'Roots carry boulders to new places.', 'Only water can break rock.'],
    'Step 1: Look for what changed the boulder. The roots grew thicker inside the crack.\nStep 2: The growing roots pushed the sides of the crack apart until the rock split.\nStep 3: The rock was broken but not moved, so this is weathering, and a plant did it.\nWhy: Organisms are one cause of destructive processes. Roots wedge rock apart slowly, over many years.'),
  mc('s5-0617', E, C, 'After a heavy rain, a student sees brown, muddy water running down a bare hillside and into a creek. The next day there are small channels in the hillside. Which process moved the soil?',
    ['Erosion by running water', 'Weathering by ice', 'Deposition by wind', 'Mountain building'],
    'Step 1: The water was brown because it was carrying soil.\nStep 2: The soil left the hillside and went into the creek, so it was moved to a new place.\nStep 3: Moving soil or rock from one place to another is erosion, and here the mover was running water.\nWhy: Erosion is a destructive process that carries away weathered rock and soil. Water, wind, ice and gravity can all do it.'),
  mc('s5-0618', E, C, 'Students build four trays of soil to model a hillside. They pour the same amount of water on each tray and measure the soil that washes off. Their results are in the table. Which two trays should they compare to find out whether plants reduce erosion?',
    ['Tray 1 and Tray 2', 'Tray 1 and Tray 4', 'Tray 2 and Tray 3', 'Tray 1 and Tray 3'],
    'Step 1: To test plants, the plant cover should be the only thing that is different.\nStep 2: Find two rows in the table with the same slope but different cover. Tray 1 and Tray 2 are both gentle slopes. One is bare soil, and one has grass.\nStep 3: Their results are 60 grams and 10 grams, so the grass tray lost much less soil.\nWhy: In a fair comparison, only one thing changes. Plant cover holds soil in place and slows erosion.',
    T(['Tray', 'Slope', 'Cover', 'Soil washed off'], [['1', 'Gentle', 'Bare soil', '60 grams'], ['2', 'Gentle', 'Grass', '10 grams'], ['3', 'Steep', 'Bare soil', '140 grams'], ['4', 'Steep', 'Grass', '35 grams']])),
  mc('s5-0619', E, C, 'Students build four trays of soil to model a hillside. They pour the same amount of water on each tray and measure the soil that washes off. Their results are in the table. What do Tray 1 and Tray 3 show?',
    ['More soil washes off a steep slope than off a gentle slope.', 'Grass stops all erosion.', 'Steep slopes are built up by water.', 'The amount of water changes how much soil is washed off.'],
    'Step 1: Find Tray 1 and Tray 3 in the table. Both are bare soil.\nStep 2: The slope is the only thing that is different: Tray 1 is gentle, and Tray 3 is steep.\nStep 3: Tray 1 lost 60 grams of soil, and Tray 3 lost 140 grams.\nWhy: Water runs faster down a steeper slope, so it carries away more soil.',
    T(['Tray', 'Slope', 'Cover', 'Soil washed off'], [['1', 'Gentle', 'Bare soil', '60 grams'], ['2', 'Gentle', 'Grass', '10 grams'], ['3', 'Steep', 'Bare soil', '140 grams'], ['4', 'Steep', 'Grass', '35 grams']])),
  mc('s5-0620', E, C, 'A river cuts a narrow valley shaped like the letter V. Long ago, a thick river of ice called a glacier moved slowly down one such valley. The ice scraped the floor and the walls. What shape did the valley have after the glacier melted?',
    ['A wide valley shaped like the letter U, with steep walls', 'A narrower valley shaped like the letter V, with a river', 'A flat plain with no walls', 'A tall, pointed mountain'],
    'Step 1: A river cuts down at the bottom of a valley, which makes a V.\nStep 2: A glacier fills the whole valley, so it scrapes the sides as well as the floor.\nStep 3: Scraping the sides makes the valley wider and its walls steeper.\nWhy: Moving ice is a destructive force. A glacier widens a V-shaped river valley into a U shape.'),
  mc('s5-0621', E, C, 'Which pair lists a constructive process first and a destructive process second?',
    ['A delta forming at the mouth of a river; a canyon being cut by a river', 'A cliff worn back by waves; a sand dune growing', 'A gully forming on a hill after a storm; a boulder split apart by ice', 'A valley carved by a glacier; soil washed off a field'],
    'Step 1: Constructive processes build land up. Destructive processes wear land down or break it apart.\nStep 2: Check the first item of each pair. Only a delta forming builds land up.\nStep 3: Check its second item. A canyon being cut is land worn away.\nWhy: The same river can do both: it wears land away in one place and builds new land where it drops its sediment.'),
  mc('s5-0622', E, C, 'An earthquake starts deep under the ground. Sensors near the starting point detect the first shaking, and a computer system sends an alert to phones in a city far away. The alert arrives a few seconds before the strong shaking. What can this technology do?',
    ['Warn people that shaking is on the way so they can take cover', 'Stop the earthquake before it starts', 'Tell people a week ahead when an earthquake will happen', 'Make the shaking weaker when it arrives'],
    'Step 1: Notice when the sensors act: after the earthquake has already started.\nStep 2: The alert travels faster than the strong shaking, so it gets to the far city first.\nStep 3: A few seconds is enough time to drop, cover and hold on, or for a train to slow down.\nWhy: Technology cannot stop or predict an earthquake, but a fast warning limits the harm it does.'),
  mc('s5-0623', E, C, 'Engineers in a city with many earthquakes add steel braces to a school building and place the building on special supports that let the ground move under it. What is the purpose of this design?',
    ['To reduce damage to the building when the ground shakes', 'To keep earthquakes from happening near the school', 'To measure how strong an earthquake is', 'To build new land beside the school'],
    'Step 1: The engineers cannot change the earthquake, so look at what they changed: the building.\nStep 2: Braces make the frame stiffer and stronger. The special supports let the ground shake without shaking the building as hard.\nStep 3: A building that stays standing keeps the people inside safer.\nWhy: People use construction methods and materials to limit the damage of destructive forces.'),
  mc('s5-0624', E, C, 'Along a river, instruments measure how high the water is every few minutes and send the numbers to weather forecasters. During a week of heavy rain, how do these measurements help the towns downstream?',
    ['Forecasters can predict a flood and warn people before the water arrives.', 'The instruments pump extra water out of the river before it reaches the towns.', 'The instruments stop the rain from falling.', 'Forecasters can move the river away from the towns.'],
    'Step 1: The instruments only measure. They do not move or stop water.\nStep 2: Rising numbers upstream tell forecasters that high water is moving down the river.\nStep 3: With computer models, forecasters work out when and where the river may overflow, and they send warnings.\nWhy: Technology is used to predict the effects of destructive forces such as floods, which gives people time to get ready.'),
  mc('s5-0625', E, C, 'A weather forecaster looks at radar and satellite images that show a band of very heavy rain staying over the same hills for hours. Why are these images useful?',
    ['They show where a flood is likely, so people there can be warned.', 'They show which rocks are being weathered by ice.', 'They make the rain move to another place, where it does less harm to people.', 'They show how tall the hills will be next year.'],
    'Step 1: Radar and satellites let forecasters see rain over a large area, even where nobody is standing.\nStep 2: Heavy rain that stays in one place sends a lot of water into the same streams.\nStep 3: Knowing where that is happening tells forecasters which places may flood.\nWhy: Images from radar and satellites help people predict floods and limit the harm they cause.'),
  mc('s5-0626', E, C, 'Stations on the deep ocean floor can detect a tsunami, a set of huge waves, as it passes overhead. Warning centers then send alerts to towns on the coast. What should people on a low beach do when they get the alert?',
    ['Move to high ground right away', 'Walk to the water to watch the waves', 'Stay on the beach until the first wave arrives', 'Build a sand wall in front of the beach'],
    'Step 1: A tsunami floods low land near the sea.\nStep 2: The alert gives people time before the waves arrive, and that time should be used to get out of the low area.\nStep 3: Higher ground is above the reach of the water.\nWhy: Warning technology limits the harm of a destructive force only if people act on the warning.'),
  multi('s5-0627', E, C, 'Select the TWO examples of constructive processes.', ['Wind drops sand and a dune grows taller.', 'Waves wear away the bottom of a cliff.', 'A river drops mud and builds a delta.', 'Rain washes soil off a bare hill.', 'Ice widens a crack in a rock.'], [0, 2],
    'Step 1: Constructive processes build land up by adding material.\nStep 2: A dune grows when wind drops sand. A delta grows when a river drops mud.\nStep 3: In the other three, land is worn away or rock is broken: those are destructive.\nWhy: Deposition builds land. Weathering and erosion wear it down.'),
  multi('s5-0628', E, C, 'Select the TWO ways that technology helps people limit the harm of floods and earthquakes.', ['Instruments measure river levels so that flood warnings can be sent.', 'Satellites stop heavy rain from falling.', 'Steel braces help buildings stay standing when the ground shakes.', 'Sensors keep earthquakes from starting.', 'Radar makes rivers flow more slowly.'], [0, 2],
    'Step 1: Technology cannot stop rain or earthquakes.\nStep 2: It can measure and warn: river instruments let forecasters send flood warnings.\nStep 3: It can also protect: braces make buildings stronger in an earthquake.\nWhy: People use technology to predict destructive events and to limit their damage, not to prevent the events themselves.'),
  drag('s5-0629', E, C, 'Drag each change to the kind of process that causes it.', ['A river drops sand and mud at its mouth.', 'Waves wear back a cliff.', 'Wind piles sand into a dune.', 'A glacier carves a valley.', 'Roots split a boulder.'],
    ['Constructive', 'Destructive'], [0, 1, 0, 1, 1],
    'Step 1: Ask of each change: was land added, or was land worn away or broken?\nStep 2: A river dropping sand and mud, and wind piling sand into a dune, both add material. They are constructive.\nStep 3: Waves wearing back a cliff, a glacier carving a valley and roots splitting a boulder remove or break rock. They are destructive.\nWhy: Constructive processes build up. Destructive processes break down and carry away.')
];
for (const it of NEW) { it.nat = true; it.ga = 'e'; it.diff = it.type !== 'mc' || it.fig ? 2 : it.stem.length > 170 ? 2 : 1; if (it.type !== 'mc') it.points = 2; B.items.push(it); }
}
