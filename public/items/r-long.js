/* Longer reading passages for Grades 6-8, closer to FAST's lengths.
   FLDOE's Statewide Assessments Guide (2026-27) gives word ranges per text or text set: Grade 6 200-1,100,
   Grade 7 300-1,100, Grade 8 350-1,200. Many of our passages were near or under the low end, so this file
   (loaded last, after r-types.js) adds original paragraphs to them.
   - New paragraphs go in the middle, never after the last paragraph, so "the ending" and "the last paragraph" stay true.
   - Questions about the passage are renumbered: "paragraph 5" becomes the new number of the same paragraph
     (stems, whys, hint steps, answer choices, click-the-sentence leads). Paired texts are not changed here.
   - New FAST-style questions about the added paragraphs use the builders from r-types.js.
   Facts checked 2026-12-16: Jackie Robinson (Kansas City Monarchs 1945, Montreal Royals 1946 batting title,
   UCLA four sports, 1944 Army bus court-martial and acquittal, 1955 World Series, Hall of Fame 1962) - National
   Baseball Hall of Fame, Library of Congress; Apollo 13 cold, water rationing, manual course correction lining up
   Earth in the window, lunar module let go before reentry - NASA; Erie Canal (Lockport "Flight of Five", Montezuma
   marsh fevers, 4 mph towpath limit) - NYS Canal Corporation, Erie Canalway NHC; Navajo Code Talkers (about 200
   terms at first, over 600 later, letter words such as "ant" for A, six Code Talkers sent and received over 800
   messages without error in the first two days at Iwo Jima) - National WWII Museum, U.S. Marine Corps; Florida
   panther genetic restoration, eight female Texas pumas in 1995 - FWC; EPA: under a third of plastic bottles and
   jars recycled (2018). */
{
const BANK = window.OWL_BANK, T = BANK._typeQ, report0 = [];

// [after old paragraph number, new paragraph(s)...]  ("## Heading" entries start a new section.)
const LONG = {
R8: {
  ferry: [
    [1, `Aunt Rosa had grown up on Gull Island. Her father ran the little hardware store near the dock, and she rode the ferry to the mainland every school day until she graduated. She moved to the city after that, but every summer she came back, and every summer she brought me.`],
    [3, `I waited for her to explain, but she only smiled and pulled her hood up against the wind. That was the thing about Aunt Rosa. She would tell you something important in six words and then leave you to figure out the rest yourself, which could take years.`],
    [4, `So that year I sat on the bench just inside the door, with my headphones on, counting down the minutes. Through the window I could see her red jacket at the railing, flapping like a flag. I could not understand what she was looking at. As far as I could tell, it was just water, gray and the same in every direction.`],
    [5, `I pushed open the door and went out to stand beside her. One of them surfaced so close that I could see the scratches on its gray back. A smaller one stayed beside a bigger one, copying every move it made. Aunt Rosa did not say anything. She did not take out her phone. She just watched. After a while I noticed that I was holding my breath so I wouldn't miss a sound.`]
  ],
  bottles: [
    [1, `I am a member of our school's Green Club, and I have seen this problem up close.`, `Walk past the cafeteria trash cans after lunch and you will see them: clear bottles piled on top of milk cartons and pizza crusts, some of them still half full.`],
    [2, `Those bottles do not simply disappear. According to the U.S. Environmental Protection Agency, less than a third of plastic bottles and jars in the United States are recycled. The rest end up in landfills, where plastic can last for hundreds of years, or as litter that washes into rivers and, eventually, the ocean.`],
    [5, `Some teachers have already started. Ms. Diaz keeps a basket of reusable bottles in her classroom for students who forget theirs, and she says that in three months the basket has almost never run out.`, `A ban would also teach a lesson that reaches beyond the cafeteria. Students who carry a reusable bottle every day build a habit they can keep for the rest of their lives. Small choices, repeated by hundreds of people, add up.`]
  ],
  bridge: [
    [1, `Because of the damage, the inspectors also lowered the bridge's weight limit. School buses and fire trucks are now too heavy to cross, so they take a detour along Route 9 that adds about ten minutes to every trip.`],
    [2, `The report also points out that the old bridge was designed for the cars and trucks of the 1930s. Today's delivery trucks and buses are much heavier, and the old steel was never meant to carry them every day.`],
    [4, `Others worry about the years of construction. A new bridge would take about two years to build, and drivers would have to use the detour the whole time. That is a real cost. But repairing the old bridge would close it for at least a year too, and in fifteen years we would be facing this same question again, at even higher prices.`, `And a new bridge does not have to look plain. The design could include stone towers like the old ones, so the new bridge would remind people of the one their grandparents crossed.`]
  ],
  jackie: [
    [1, `Robinson was not new to baseball. He had played one season for the Kansas City Monarchs of the Negro Leagues and one season for the Montreal Royals, the Dodgers' top minor-league team, where he won the league's batting title.`, `Even so, many people in baseball expected him to fail. Before the season began, some players on his own team signed a petition saying they did not want to play with him. The Dodgers' manager, Leo Durocher, told them Robinson would play no matter what.`],
    [2, `Rickey knew that promise would be hard for him to keep. At UCLA, Robinson had been a star in four sports. Later, as an Army officer during World War II, he refused an order to move to the back of a military bus. He was put on trial by the Army for refusing, and he was found not guilty.`],
    [3, `Robinson kept his promise for two full seasons. After that, he spoke out openly against unfair treatment, on the field and off it. He played ten seasons for the Dodgers, helped them win the 1955 World Series and was elected to the Baseball Hall of Fame in 1962.`]
  ],
  apollo: [
    [1, `At first, no one knew how bad the damage was. Then Jim Lovell, the mission commander, looked out a window and saw gas streaming away from the spacecraft into space. The oxygen they needed to breathe and to make electricity was leaking out.`],
    [2, `The lunar module had problems of its own. Its batteries had to last until the crew got home, so the astronauts turned off almost everything, including the heaters. The temperature inside dropped to near freezing. Water was rationed, and the crew grew weak and dehydrated. One astronaut, Fred Haise, became sick with a fever.`],
    [3, `Getting home also meant aiming exactly right. To correct their course toward Earth, the crew fired the lunar module's engine by hand, keeping the edge of Earth lined up in a small window because the navigation computer had been shut down to save power. Just before reentry, they moved back into the main spacecraft, powered it up for the first time in days and let go of the lunar module that had kept them alive.`]
  ],
  map: [
    [2, `Some of the notes I couldn't read at all. They were written in Chinese characters, small and quick, the way you write something only for yourself. Next to one of them was a tiny drawing of a dog with a curly tail.`],
    [3, `As he talked, he kept tapping a small square near the edge of the map. That was the house, he said. His mother kept chickens in the yard, and every morning it was his job to find the eggs. "The hens hid them," he said, laughing. "I think they did it on purpose, to make me work."`],
    [4, `I waited. Outside, a car went by. Somewhere in the house a clock ticked. For a moment I thought he might not answer at all.`]
  ],
  canal: [
    [2, `The work was dangerous. Workers waded through marshes where mosquitoes spread fever, and some died of disease. Near Lockport, crews had to blast through a ridge of solid rock with black powder, then build a staircase of five pairs of locks, nicknamed the "Flight of Five," to carry boats up and over it.`],
    [3, `On the towpath beside the water, mules and horses pulled the boats at a slow walk, no faster than about four miles an hour. The ride was quiet and steady, and for many travelers it was far more comfortable than bouncing along a rough road in a wagon.`]
  ],
  codetalk: [
    [2, `The code began with about 200 terms and grew to more than 600. Every Code Talker had to memorize all of it, because nothing could be written down on a battlefield where the enemy might find it. Words that were not in the code were spelled out letter by letter, using a Navajo word for each letter, such as the word for "ant" for the letter A.`],
    [3, `During the first two days of the Battle of Iwo Jima, six Code Talkers worked around the clock. They sent and received more than 800 messages without a single error.`]
  ],
  panther: [
    [2, `The collars show a panther's daily life: where it rests in the heat of the afternoon, where it crosses a road, how far it travels to find a mate. Biologists have learned that males need much more space than females, which is one reason young males wander so far.`,
        `## Help from Texas`,
        `By the early 1990s, panthers faced another danger. Because so few were left, many were closely related, and the kittens were often born with health problems such as heart defects. In 1995, biologists released eight female cougars from Texas, the panther's closest relatives, into South Florida. The kittens born after that were healthier, and the population began to grow.`]
  ],
  grad: [
    [2, `You also asked me, every single week, when the vending machine by the gym would be fixed. (I am still working on it.)`],
    [4, `Middle school is also where you find out who you are when things get hard. I saw it when our robotics team lost its first six matches and kept showing up to practice. I saw it when the whole seventh grade collected food for families after the hurricane. I saw it every time one of you sat down next to someone who was eating alone.`],
    [5, `None of those three things is a grade on a report card. Nobody will test you on them in June. But they will matter more than any test you ever take.`]
  ]  ,
  bags: [
    [1, `Last month, our class spent a Saturday morning cleaning a quarter mile of the canal bank. In three hours we filled eleven trash bags, and more than half of what we picked up was plastic bags or pieces of them. One snapping turtle we saw had a strip of plastic wrapped around its front leg.`],
    [2, `Plastic bags cause problems on land too. They are hard to recycle with other plastics because they tangle around the machines at sorting centers, so workers have to stop the machines and cut them free by hand. That is why most home recycling programs ask people not to put plastic bags in their bins at all.`],
    [3, `Paper bags are not perfect either. They take more energy to make and are heavier to ship. That is why the goal is not to trade every plastic bag for a paper one, but to get most people using bags they bring from home.`],
    [4, `Forgetting a bag now and then would not be the end of the world, either. Most of us have carried groceries to the car in our arms or in a cardboard box at least once. Forgetting a few times is usually all it takes to start keeping bags by the front door or in the car.`]
  ],
  later: [
    [1, `I am not talking about staying up too late playing video games. I am talking about a real problem that affects thousands of students in our district every school day.`],
    [2, `Scientists have studied this shift. Around the start of the teen years, the brain begins releasing melatonin, the hormone that makes people feel sleepy, later at night than it did in childhood. A thirteen-year-old who goes to bed at 9:30 may lie awake until after 11:00. If the alarm rings at 6:00, that student gets only about seven hours of sleep. The American Academy of Pediatrics says teenagers need 8 to 10 hours.`],
    [3, `Being tired is not only a first-period problem. Students who do not get enough sleep may have a harder time controlling their moods, and they may be more likely to get hurt at practice or doze off in the afternoon.`],
    [4, `Others say students should simply go to bed earlier. But as the research on melatonin shows, many teenagers' bodies are not ready to sleep early, so "just go to bed" does not solve the problem.`]
  ],
  garden: [
    [1, `Our school has an empty, sunny strip of grass between the gym and the parking lot. Right now, the only things growing there are weeds and a few lost tennis balls. Picture it instead with rows of green beans climbing up strings, a scarecrow wearing an old school T-shirt and a sign painted by the art club.`],
    [2, `Gardens connect to math, too. Students can find the area of each bed, measure how much water the plants need each week and graph how tall the sunflowers grow. A garden turns numbers into something real. Science fair projects could grow straight out of the garden beds, from testing different kinds of soil to timing how fast seeds sprout in sun and in shade.`],
    [5, `A garden can also bring people together. Families could volunteer on weekends, local garden stores might donate seeds and tools, and older students could teach younger ones how to plant. The garden would belong to the whole school community, not just one class. Even on weekends and over the summer, someone would always be checking on the plants, which means someone would always be learning.`]
  ],
  attic: [
    [2, `The attic smelled like old paper and rain. Thunder rolled so close that the window rattled in its frame. Nadia told herself she was only looking for candles, but her flashlight kept drifting back to the corner, to the box.`],
    [3, `Some of the drawings had notes beside them in small, neat handwriting. One note said the herons came to the lake at 6:15 in the morning. Another said, "Wing too stiff, try again." On one page, the same osprey had been drawn eight times, each one a little better than the last, until the final one looked ready to fly off the paper.`],
    [4, `Nadia had never seen her mother draw anything except grocery lists. She tried to picture her at the lake at 6:15 in the morning, waiting for herons, and found she couldn't. She stayed in the attic until the flashlight began to dim, turning the pages one at a time.`]
  ],
  libthings: [
    [2, `Libraries of Things already exist in many towns and cities in the United States and Canada. Some lend cake pans and camping tents; others lend fishing rods, sewing machines or even snowshoes. A borrower checks out the item at the desk and brings it back by the due date, the same way they would return a novel.`],
    [3, `Think about a family that wants to try camping for the first time. A tent, sleeping bags and a lantern could cost hundreds of dollars, and the family might discover they do not even like camping. Borrowing the gear lets them find out for free.`],
    [4, `Sharing also saves space. Not every family has a garage or a big closet, and many people in Harbor City live in small apartments. One library shelf can hold what a hundred homes do not have room for.`]
  ],
  tape: [
    [1, `The audition piece was only four minutes long. Elias had been practicing it since August, every day after school, until his fingertips had hard ridges on them and his mother started wearing headphones while she cooked dinner.`],
    [5, `Jiddo had played cello in a symphony orchestra for thirty-one years. When Elias was little, his grandfather used to sit him on a kitchen chair and play for him while dinner cooked, swaying, his eyes half closed. He never once looked at the music.`],
    [6, `Now he wondered why no one in the family ever told it that way. They told it the way you tell a story about something wonderful: smiling, a little proud, as if the missed note were part of the gift.`]
  ]  ,
  plastic: [
    [2, `A single load of laundry can release thousands of these fibers, and many are too small for water treatment plants to catch.`],
    [3, `Some of those places are far from any city. Scientists have found microplastics in snow high in the mountains and in water from the deepest parts of the ocean, carried there by wind and currents.`],
    [4, `To learn more, scientists collect animals and look carefully at what is inside them. In some studies, researchers have found microplastic fibers in shellfish, such as mussels and oysters, that people buy at the store.`]
  ],
  wall: [
    [2, `Some evenings we didn't talk at all. We just watched the sun drop behind the mangroves on the far shore and listened to the mullet jumping, each one landing with a slap like a dropped book. Grandpa said those were the best conversations, the quiet ones.`],
    [3, `He forgot things now, too: where he had put his glasses, whether he had already fed the cat. Once he called me by my mother's name and then laughed it off, but I saw his hand tighten on the cane.`],
    [7, `He sat in a lawn chair and gave directions while I did the shoveling and stirring. "Not so much water," he said. "It should be like oatmeal, not soup." My arms ached by the end of the first hour, but he kept nodding, and each nod felt like a small prize.`]
  ],
  library: [
    [2, `Last year, the Eastside Library had more than 40,000 visits. Most of them came after school and in the evening. On a weeknight, every computer is usually taken, and there is often a line.`],
    [3, `My little brother goes to story time on Tuesday nights now, because my mother works until six. He is four. He already knows how to find the picture books by himself, and he walks to that shelf like he owns it.`],
    [5, `And it is not only students. The library's evening job-help classes are full every week, because the people who need them most are the ones who work during the day.`]
  ],
  group: [
    [1, `Nora had never gotten anything lower than an A-minus. Dev was famous for once turning in a book report written entirely as a rap. Camille had transferred in January, and most people in the class could not have told you what her voice sounded like.`]
  ],
  monarch: [
    [2, `Each of these short-lived generations carries the population a little farther north, into the northern United States and southern Canada, where milkweed grows thick in summer fields.`],
    [4, `Scientists also study the migration with help from volunteers. Some people catch monarchs in soft nets and place a tiny round sticker with a code on one wing before letting them go. When a tagged butterfly is found in Mexico, the code shows where its journey started.`]
  ],
  sibs: [
    [1, `Rosa had lived in the house her whole life. Her height was penciled on the inside of the pantry door, a ladder of lines with dates beside them, the lowest one barely above the floor.`]
  ],
  solo: [
    [3, `The clarinets weren't being mean, exactly. It was just funny, the way a hiccup in a quiet room is funny. But each giggle made my face hotter, and by the end of the week I was dreading measure eleven before we even reached measure one.`],
    [6, `My sister started timing me with the kitchen timer, partly to help and partly, I think, so she'd know exactly when the noise would stop. On the twelfth day, I hit the G five times in a row. On the thirteenth day, I missed it every time.`]
  ]  ,
},
R7: {
  grandma: [
    [1, `She did not want a smartphone. She wanted her old flip phone, which had lasted eleven years and survived being run over by a lawn mower. But the phone company had stopped supporting it, so my mother bought her a new one and then, very quickly, left for work.`],
    [3, `She also discovered emojis. Every message she sent ended with at least six of them, chosen more or less at random. "Happy birthday" came with a pumpkin, a police car and a crying face. When I asked about the police car, she said she liked the colors.`],
    [4, `I said it louder than I meant to. My grandmother set the phone down on the table, very gently, the way you set down something that might break.`],
    [6, `We started over, slowly this time. I wrote each step on an index card in big letters, one step per card. She kept the cards in a rubber band in her purse, next to her reading glasses and a roll of mints. Every afternoon, she practiced one card until she could do it without looking.`]
  ],
  phones: [
    [1, `Ms. Ortiz noticed, too. She stopped in the middle of her sentence and waited, and the whole class waited with her, and the kid didn't even look up. By the time he did, we had lost five minutes of the lesson, and I had lost the part about cells for good.`],
    [2, `I know many students will not like this idea. I did not like it at first either. But for the past month I have left my own phone in my locker during class, and I no longer miss the parts of lessons that end up on the test.`],
    [4, `Others say phones are useful learning tools, for looking things up or using a calculator. That is true sometimes. But teachers could allow phones on the days a lesson needs them, and the school already has laptops for research.`]
  ],
  dust: [
    [1, `Black Sunday was the worst storm, but it was not the only one. In some years, dozens of dust storms swept across the southern Plains, and the region became known as the Dust Bowl.`],
    [3, `Dust got into people's lungs, too. Doctors called the sickness "dust pneumonia," and it was especially dangerous for babies and older people. Some families hung wet sheets over doorways and had children wear masks, but the fine dust slipped through.`,
        `Many of the families who left Oklahoma, Texas, Kansas and nearby states headed for California. They were often called "Okies," no matter which state they came from, and many found only low-paying work picking crops.`,
        `## Washington Takes Notice`,
        `In the spring of 1935, a soil scientist named Hugh Hammond Bennett was speaking to members of Congress about the need to protect farmland. As he spoke, a dust storm from the Plains darkened the sky over Washington, D.C. Lawmakers could see the problem with their own eyes. A few weeks later, Congress passed a law to fight soil erosion.`]
  ],
  bleach: [
    [1, `Healthy reefs matter far beyond the fish that live there. Reefs protect coastlines by breaking up waves during storms, and they support fishing and tourism jobs in places like Florida.`],
    [2, `Corals build reefs slowly. Each tiny coral animal, called a polyp, makes a hard cup of limestone around itself. Over hundreds and thousands of years, these skeletons pile up into reefs so large that some, like Australia's Great Barrier Reef, can be seen from space.`],
    [3, `Bleaching has become more common as ocean temperatures have risen. In the summer of 2023, water off the Florida Keys grew far warmer than normal, and scientists reported bleaching across much of the reef there. Heat is not the only stress, either. Pollution and disease can weaken corals, making it harder for them to survive a hot summer.`]
  ],
  pass: [
    [1, `The crowd was on its feet, counting down with the clock.`],
    [2, `Earlier that night, Marcus had airballed a free throw so badly that someone in the bleachers yelled, "Hey, the hoop's over here!" He had laughed along, but I saw him stare at the floor all the way back down the court.`],
    [4, `I thought about the week before, when I had forced a shot over two players and it got swatted into the third row. Coach hadn't yelled. He had just pointed at the sign.`],
    [6, `For a second, nobody moved. Then the buzzer went off, so loud I felt it in my teeth.`]
  ],
  dogs: [
    [2, `Cypress Field already has the space. The grassy area behind the tennis courts is about two acres, and it is almost never used except by people walking their dogs.`],
    [4, `Without enough exercise, dogs can become bored and destructive. Several owners in my apartment building say their dogs bark for hours or chew furniture when they cannot run. A dog that gets to play hard is usually a calmer, happier neighbor.`],
    [7, `Building a dog park is also simpler than it sounds. It needs a sturdy fence with a double gate, a water fountain, a few benches and some trash cans with bags. There are no swings to inspect and no fields to mow every week.`]
  ],
  station: [
    [2, `Astronauts usually stay on the station for about six months at a time. Crews arrive and leave on spacecraft that dock with the station, and supply ships bring food, water, equipment and even letters from home.`],
    [3, `Because the sun rises and sets so often, astronauts cannot use daylight to tell time. Lights on the station help them keep a regular day and night, and the crew follows Coordinated Universal Time, the same clock time as London, England, in winter.`]
  ],
  chef: [
    [2, `The second time, it was pancakes. My mother still says the smoke alarm has never sounded happier.`],
    [5, `My father helped himself to a large glass of water, and then another. He said the spaghetti had "a lot going on," which I took as the highest compliment a dish can receive. Complex flavors are, after all, the sign of a master.`]
  ],
  wolves: [
    [2, `Each wolf wore a radio collar so that biologists could follow its movements. Within a few years, wolves had spread across the northern part of the park, and some packs had grown to more than a dozen animals.`]
  ],
  barton: [
    [2, `At first, officials told her a battlefield was no place for a woman. Barton did not waste time arguing. She kept collecting bandages, food and medicine from friends and neighbors until her storeroom was full, and she kept asking until the army let her bring them forward.`]
  ]  ,
  hw: [
    [1, `I am a seventh grader, and last Tuesday alone I spent more than three hours on homework: a math worksheet, a science lab write-up and a chapter of reading with twelve questions.`],
    [2, `Sleep matters more than most people think. Doctors say students our age need about nine hours of sleep a night, but many middle schoolers get far less. Tired students have a harder time paying attention in class the next day, which is exactly when the real learning happens.`],
    [3, `When I asked classmates how they get help with homework, the answers were very different. One friend has a tutor twice a week. Another said her parents work evenings, so she usually just guesses on the hard problems.`]
  ],
  fresnel: [
    [1, `Shipwrecks along rocky coasts were common, and each one could cost lives and valuable cargo. A lighthouse that could be seen from farther away would give a captain more time to steer clear of danger.`],
    [2, `Fresnel's lenses came in different sizes, called orders. The largest, a first-order lens, stood taller than a grown man and was used on dangerous seacoasts. Smaller lenses lit harbors, rivers and lakes.`],
    [4, `Lighthouse keepers cared for the lenses carefully. They polished the glass prisms every day, trimmed the lamp wicks and often hung curtains around the lens in the daytime, because sunlight passing through it could start a fire.`]
  ],
  ghost: [
    [2, `The library was built in 1931. It has creaky stairs, a clock that runs four minutes slow and a basement that nobody goes into. These facts are not evidence of anything. I am simply recording them.`],
    [4, `Marco suggested that we leave. I reminded him that scientists do not leave in the middle of an experiment. Then I suggested that we sit closer to the door, for better lighting.`],
    [6, `Ms. Pruitt said she had heard us talking and assumed we were studying. When she asked why we had left in such a hurry, Marco said we had remembered an appointment. I nodded. It was a very important appointment, with my front porch.`]
  ],
  sub: [
    [2, `Mr. Grady did not seem to notice. He set the thermos on the desk, wrote his name on the board in big, loopy letters and drew a small musical note beside it.`],
    [4, `Darius started staying after the bell to ask questions. Could a story be told backward? Could the villain be the narrator? Mr. Grady answered every question with another question, which was annoying, but Darius kept coming back.`],
    [5, `Darius waited until everyone else had left the room before he unfolded it.`]
  ],
  tambora: [
    [1, `In some places, the summer was not only cold but also gloomy. People noticed that the sun looked dim and reddish, as if they were seeing it through a dusty window.`],
    [2, `The sound of the explosion was heard more than a thousand miles away. Nearby, ash fell so thickly that it buried villages and ruined farmland, and many more people died from the hunger and illness that followed.`],
    [4, `Food shortages in Europe pushed people toward new ideas, too. Some historians connect the high price of oats, which made horses expensive to feed, with a German inventor's two-wheeled "running machine," an early ancestor of the bicycle.`]
  ],
  clock1: [
    [1, `Changing the clocks is hard on people. Studies have found that in the days after the spring change, when everyone loses an hour of sleep, there are more car crashes and more people feeling worn out at work and school.`]
  ],
  clock2: [
    [1, `Standard time is also the natural choice for most places, because it keeps noon close to the time when the sun is highest in the sky.`]
  ],
  pay1: [
    [2, `Some cities have already tried paying students, for example a small amount for every book they read, and in some of those programs students did read more.`]
  ],
  pay2: [
    [2, `I once had a student who read only the shortest books on our class list, because our reading contest gave a prize for the number of books, not for what you learned from them.`]
  ]  ,
},
R6: {
  bessie: [
    [2, `The training was hard. Coleman learned to fly in a plane made of wood and fabric, with an open seat exposed to the wind. During her lessons, she saw another student die in a crash, but she kept going and finished the course in seven months.`],
    [3, `Coleman also spoke at schools and churches, urging young Black men and women to learn to fly. She told audiences that the air was the one place free from prejudice.`]
  ],
  volcano: [
    [2, `Priya groaned. She had seen four baking soda volcanoes at last year's science fair, and three of them had leaked all over the table.`],
    [4, `Priya noticed his face and, for once, did not argue. "What if the volcano is the thing we test," she said slowly, "instead of the thing we show?"`],
    [5, `On the last trial, the foam shot so high that it splattered the poster board behind the table, and Sam cheered so loudly that Mr. Patel came over to see what had happened.`]
  ],
  bats: [
    [1, `Bats are the only mammals that can truly fly, and there are more than 1,400 kinds of them around the world.`],
    [2, `Not every bat hunts this way. Many large fruit bats find their food mostly by sight and smell instead.`],
    [3, `Some insects fight back. Certain moths can hear bat calls and dive or zigzag out of the way, and a few even make clicking sounds of their own that seem to confuse the bats.`]
  ],
  leaves: [
    [2, `Chlorophyll does not last forever. Sunlight slowly breaks it down, so all summer long the leaf keeps making more to replace it.`],
    [3, `Brown comes last. When the other colors break down, chemicals called tannins are left behind, giving many dead leaves, such as oak leaves, their brown color.`],
    [4, `Weather can change the show. A warm, dry fall or an early hard freeze can make the colors dull or cut the season short.`]
  ],
  glades: [
    [1, `By the middle of the 1900s, the Everglades had shrunk to about half its original size.`],
    [2, `Douglas warned that the river depended on this slow "sheet flow" of water. If people kept draining it away, the whole system would dry out.`],
    [3, `The Everglades is also the only place in the world where alligators and crocodiles live side by side.`]
  ]
}
};

// New FAST-style questions about the added paragraphs (paragraph numbers are the NEW numbers).
const NEW = T ? {
R8: [
  T.H('r8t-0024', 'ferry', 'ELA.8.R.1.3', 'Click the sentence that best shows the narrator starting to see the crossing the way Aunt Rosa does.', 'From paragraph 9:',
    ['I pushed open the door and went out to stand beside her.', 'One of them surfaced so close that I could see the scratches on its gray back.', 'Aunt Rosa did not say anything.', 'After a while I noticed that I was holding my breath so I wouldn\'t miss a sound.'], [3],
    'Before this, the narrator calls the ferry "the boring forty minutes."\nWhy this sentence? Holding a breath so as not to miss a sound shows the narrator is now fully paying attention to the crossing, just like Aunt Rosa.', 3),
  T.S('r8t-0025', 'apollo', 'ELA.8.R.2.2', 'Which TWO details show the hardships the crew faced inside the lunar module?',
    ['The temperature inside dropped to near freezing.', 'Water was rationed, and the crew grew weak and dehydrated.', 'Engineers in Houston worked around the clock.', 'The mission became known as a "successful failure."', 'The spacecraft splashed down in the Pacific Ocean.'],
    'The question asks about life INSIDE the lunar module.\nWhy these two? Freezing cold and too little water were hardships for the crew. The others are about engineers on the ground or the ending.'),
  T.G('r8t-0026', 'jackie', 'ELA.8.R.2.1', 'Did each event happen before or after Robinson\'s first major league game in 1947? Click one box in each row.', ['Before', 'After'],
    [['He refused to move to the back of an Army bus.', 'Before'], ['He played for the Kansas City Monarchs.', 'Before'], ['He was named Rookie of the Year.', 'After'], ['He helped the Dodgers win the World Series.', 'After'], ['Major League Baseball retired number 42.', 'After']],
    'The article is mostly in time order, with flashbacks in "A Hard Promise."\nWhy? The Army bus (1944) and the Monarchs (1945) came before 1947. Rookie of the Year (1947), the World Series (1955) and retiring 42 (1997) came after.', 3),
  T.H('r8t-0027', 'codetalk', 'ELA.8.R.2.2', 'Click the sentence that explains why Code Talkers had to memorize the code.', 'From paragraph 3:',
    ['The code began with about 200 terms and grew to more than 600.', 'Every Code Talker had to memorize all of it, because nothing could be written down on a battlefield where the enemy might find it.', 'Words that were not in the code were spelled out letter by letter, using a Navajo word for each letter, such as the word for "ant" for the letter A.'], [1],
    'Look for a reason word like "because."\nWhy this sentence? A written copy could be captured, so the code had to live only in the Code Talkers\' memories.'),
  T.S('r8t-0028', 'panther', 'ELA.8.R.2.2', 'Which TWO details explain why biologists brought cougars from Texas to Florida?',
    ['Many of the remaining panthers were closely related.', 'Kittens were often born with health problems such as heart defects.', 'Cars are the biggest known cause of panther deaths.', 'Males need much more space than females.', 'Engineers built wildlife underpasses along Interstate 75.'],
    'Read the section "Help from Texas."\nWhy these two? Too few panthers meant close relatives had kittens with health problems. New cougars from Texas brought healthier kittens.'),
  T.H('r8t-0029', 'attic', 'ELA.8.R.1.1', 'Click the sentence that best shows how hard Nadia\'s mother once worked at her drawing.', 'From paragraph 5:',
    ['Some of the drawings had notes beside them in small, neat handwriting.', 'One note said the herons came to the lake at 6:15 in the morning.', 'Another said, "Wing too stiff, try again."', 'On one page, the same osprey had been drawn eight times, each one a little better than the last, until the final one looked ready to fly off the paper.'], [3],
    'All four sentences tell about the notebooks. Look for the one that shows effort over time.\nWhy this sentence? Drawing the same bird eight times, improving each time, shows patient, serious work, which makes it sadder that she gave it up.', 3),
  T.G('r8t-0030', 'libthings', 'ELA.8.R.2.4', 'Which reason does each example support? Click one box in each row.', ['Saves money', 'Cuts down on waste', 'Fits the library\'s real job'],
    [['A family borrows camping gear to try camping for free.', 'Saves money'], ['Ten families share one drill instead of buying ten.', 'Cuts down on waste'], ['A borrowed telescope could start a future astronomer.', 'Fits the library\'s real job'], ['Fewer items end up unused in garages or thrown away.', 'Cuts down on waste']],
    'Match each example to the reason in the same part of the argument.\nWhy? Free camping gear saves a family hundreds of dollars. Sharing a drill means fewer unused tools. A telescope that sparks learning answers the "libraries are for books" counterclaim.', 3),
  T.S('r8t-0031', 'tape', 'ELA.8.R.1.1', 'Which TWO details show how hard Elias has worked to prepare for the audition?',
    ['He has practiced the piece every day after school since August.', 'He has recorded the audition nineteen times.', 'His sister leans in the doorway to talk to him.', 'His grandfather played in a symphony orchestra for thirty-one years.', 'He uploads take twenty at 11:52 p.m.'],
    'The question is about Elias\'s own effort.\nWhy these two? Months of daily practice and nineteen recordings show how much he cares. The others are about other people or the timing of the upload.'),
  T.G('r8t-0032', 'monarch', 'ELA.8.R.2.1', 'Does each detail describe the spring and summer generations or the special late-summer generation? Click one box in each row.', ['Spring and summer generations', 'Late-summer generation'],
    [['Lives only two to six weeks as an adult', 'Spring and summer generations'], ['Lays eggs on milkweed and then dies', 'Spring and summer generations'], ['Can live up to eight or nine months', 'Late-summer generation'], ['Flies all the way to Mexico for the winter', 'Late-summer generation']],
    'The section "A Relay Race Across a Continent" compares two kinds of generations.\nWhy? The short-lived spring and summer butterflies pass the "baton" north. Only the long-lived late-summer generation makes the whole trip to Mexico.'),
  T.S('r8t-0033', 'library', 'ELA.8.R.2.3', 'Which TWO sentences from Aaliyah\'s speech mostly appeal to logic (logos)?',
    ['Last year, the Eastside Library had more than 40,000 visits.', 'On a weeknight, every computer is usually taken, and there is often a line.', 'A library is not a building full of books.', 'He already knows how to find the picture books by himself, and he walks to that shelf like he owns it.', 'But please do not turn off the light.'],
    'Logos uses facts, numbers and reasons. Pathos stirs feelings.\nWhy these two? The visit count and the line for computers are facts about how much the library is used. The others use metaphor, a touching story or an emotional plea.', 3)
],
R7: [
  T.H('r7t-0023', 'grandma', 'ELA.7.R.1.3', 'Click the sentence that first shows the narrator changing the way they teach Grandma.', 'From paragraph 10:',
    ['We started over, slowly this time.', 'I wrote each step on an index card in big letters, one step per card.', 'She kept the cards in a rubber band in her purse, next to her reading glasses and a roll of mints.', 'Every afternoon, she practiced one card until she could do it without looking.'], [0],
    'Before this, the narrator was impatient: "Grandma, you just press the button!" Then Grandma tells the shoelace story.\nWhy this sentence? "Slowly this time" is the first sign the narrator has become patient. The index cards come after that change, and the last two sentences are about Grandma.'),
  T.G('r7t-0024', 'dust', 'ELA.7.R.2.1', 'Is each detail a cause of the Dust Bowl or an effect of it? Click one box in each row.', ['Cause', 'Effect'],
    [['Farmers plowed up millions of acres of prairie grass.', 'Cause'], ['A long drought killed the crops.', 'Cause'], ['People got sick with "dust pneumonia."', 'Effect'], ['Thousands of families moved west to look for work.', 'Effect'], ['Congress passed a law to fight soil erosion.', 'Effect']],
    'The section "How It Happened" gives causes. The sections after it give effects.\nWhy? Plowing removed the grass roots and the drought dried the soil, so the wind could lift it. Sickness, moving west and the new law all came after the storms.', 3),
  T.S('r7t-0025', 'fresnel', 'ELA.7.R.2.2', 'Which TWO details explain why the Fresnel lens worked better than older lighthouse lamps?',
    ['It gathered most of the lamp\'s light into one strong beam.', 'It used far less fuel than older systems.', 'It was made from one huge, heavy piece of curved glass.', 'Keepers had to polish its prisms every day.', 'The same idea is now used in traffic signals.'],
    'Read "A New Way to Bend Light." Older lamps let light escape in the wrong directions.\nWhy these two? One strong beam could be seen many miles away, and it saved fuel. The lens used rings of prisms, not one heavy piece of glass. Polishing and traffic signals do not explain why it worked better.'),
  T.S('r7t-0026', 'ghost', 'ELA.7.R.1.3', 'Which TWO sentences show that the narrator is more frightened than the narrator admits?',
    ['My handwriting was a little shaky, but that was because the notebook was old.', 'Then I suggested that we sit closer to the door, for better lighting.', 'The library was built in 1931.', 'At 6:03 p.m., the lights went off.', 'She had been groaning because the boxes were heavy.'],
    'An unreliable narrator gives excuses that the reader can see through.\nWhy these two? Shaky handwriting is blamed on an "old notebook," and moving near the door is blamed on "lighting," but both are really signs of fear. The others are plain facts.', 3)
],
R6: [
  T.G('r6t-0027', 'bats', 'ELA.6.R.2.2', 'Is each detail about how bats hunt or about how some insects escape? Click one box in each row.', ['How bats hunt', 'How insects escape'],
    [['Bats make high-pitched calls and listen to the echoes.', 'How bats hunt'], ['Bats call faster and faster as they close in.', 'How bats hunt'], ['Some moths dive or zigzag when they hear a bat.', 'How insects escape'], ['A few moths make clicking sounds that seem to confuse bats.', 'How insects escape']],
    'The article mostly explains echolocation, then adds how some prey fight back.\nWhy? Calls, echoes and faster calls are the bat\'s tools. Diving, zigzagging and clicking are the moths\' defenses.')
]
} : {};

// Answer choices that named paragraphs by order ("the third") would be wrong after new paragraphs; name them by content.
const FIX = { 'r7r-0164': { stem: 'Paragraph 3 says the result was "remarkable." Which word could replace remarkable without changing the meaning?', why: [/paragraph 4 \(it starts "[^)]*\)/, 'paragraph 3 (it starts "The result was remarkable....")'] }, 'r8r-0111': { choices: ['the paragraph that calls plastic "terrible," because it uses extreme opinions and insults instead of evidence', 'the paragraph about landfills, because it relies on a government agency instead of on what the Green Club found at the school', 'the paragraph about refill stations, because it says that they cost money to install and then never explains who will use them', 'the paragraph about Ms. Diaz, because it describes something that is already working in one of the school\'s classrooms'] } };
for (const key in BANK) for (const it of BANK[key].items || []) if (FIX[it.id] && FIX[it.id].stem){ it.stem = FIX[it.id].stem; if (FIX[it.id].why) it.why = String(it.why).replace(...FIX[it.id].why); }
for (const key in BANK) for (const it of BANK[key].items || []) if (FIX[it.id] && FIX[it.id].choices){ const c0 = it.choices[it.answer]; const f = FIX[it.id]; const old = ['the third', 'the second', 'the fifth', 'the first'];
  it.choices = it.choices.map(c => f.choices[old.findIndex(o => c.startsWith(o))] || c); if (!it.choices[it.answer].startsWith('the paragraph that calls')) report0.push(it.id + ' fix'); }
// Grades 3-5 additions live in r-long35.js (loaded just before this file).
if (window.OWL_LONG35) for (const k in window.OWL_LONG35) LONG[k] = Object.assign(LONG[k] || {}, window.OWL_LONG35[k]);
const RX = /\b(paragraphs?)(\s+)(\d+)((?:\s*(?:,|and|to|through|or|-|–)\s*\d+)*)/gi;
const report = { grown: [], bad: report0 };
for (const key in LONG){
  const B = BANK[key]; if (!B) continue;
  for (const pk in LONG[key]){
    const P = B.passages[pk]; if (!P || P.poem){ report.bad.push(key + ' ' + pk + ': missing or poem'); continue; }
    const add = {}; for (const [after, ...ts] of LONG[key][pk]) add[after] = (add[after] || []).concat(ts);
    const nOld = P.paras.filter(t => !t.startsWith('## ')).length, map = {}; let shift = 0, n = 0;
    for (let k = 1; k <= nOld; k++){ if (add[k] && k === nOld) report.bad.push(pk + ': added after the last paragraph'); map[k] = k + shift; shift += (add[k] || []).filter(t => !t.startsWith('## ')).length; }
    const out = []; for (const t of P.paras){ out.push(t); if (!t.startsWith('## ') && add[++n]) out.push(...add[n]); }
    P.paras = out;
    const fix = s => typeof s !== 'string' ? s : s.replace(RX, (m, w, sp, a, rest) => w + sp + (map[a] || a) + rest.replace(/\d+/g, d => map[d] || d));
    const fixQ = q => { for (const f of ['stem', 'why', 'lead']) if (q[f]) q[f] = fix(q[f]); if (Array.isArray(q.choices)) q.choices = q.choices.map(fix); if (q.parts) q.parts.forEach(fixQ); };
    for (const it of B.items) if (it.psg === pk) fixQ(it);
      else if (Array.isArray(it.psg) && it.psg.includes(pk)){ // paired texts are not renumbered: any paragraph they name must come before the first added one
        const first = Math.min(...Object.keys(add).map(Number)), refs = JSON.stringify([it.stem, it.why, it.choices, it.lead, it.parts]).match(RX) || [];
        if (refs.some(r => (r.match(/\d+/g) || []).some(d => +d > first))) report.bad.push(it.id + ': paired text names a later paragraph'); }
    report.grown.push(key + ' ' + pk + ' ' + out.filter(t => !t.startsWith('## ')).join(' ').split(/\s+/).length);
  }
}
for (const key in NEW) for (const q of NEW[key]) T.add(key, q);
// Check: every click-the-sentence lead "From paragraph(s) N..." points at paragraphs that hold its sentences.
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
for (const key in LONG){ const B = BANK[key]; if (!B) continue;
  for (const it of B.items){ if (typeof it.psg !== 'string' || !LONG[key][it.psg]) continue;
    const body = B.passages[it.psg].paras.filter(t => !t.startsWith('## '));
    for (const p of it.type === 'ebsr' ? it.parts : [it]){ if (p.type !== 'hot' || !p.lead) continue;
      const m = /paragraphs? (\d+)(?:\s*(and|to)\s*(\d+))?/i.exec(p.lead); if (!m) continue;
      const a = +m[1], b = m[3] ? +m[3] : a, nums = m[2] === 'to' || !m[3] ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a, b];
      const txt = norm(nums.map(k => body[k - 1] || '').join(' '));
      for (const o of p.opts) if (!txt.includes(norm(o))) report.bad.push(it.id + ': lead ' + p.lead + ' misses ' + o.slice(0, 30));
    }
  }
}
if (report.bad.length) console.warn('r-long.js:', report.bad);
Object.defineProperty(BANK, '_readingLong', { value: report, enumerable: false });
}
