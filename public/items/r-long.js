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
    'Read the section "Help from Texas."\nWhy these two? Too few panthers meant close relatives had kittens with health problems. New cougars from Texas brought healthier kittens.')
]
} : {};

// Answer choices that named paragraphs by order ("the third") would be wrong after new paragraphs; name them by content.
const FIX = { 'r8r-0111': { choices: ['the paragraph that calls plastic "terrible," because it uses extreme opinions and insults instead of evidence', 'the paragraph about the Green Club\'s count, because it uses a five-day count', 'the paragraph that answers a counterclaim, because it responds to the other side', 'the first paragraph, because it states the claim'] } };
for (const key in BANK) for (const it of BANK[key].items || []) if (FIX[it.id]){ const c0 = it.choices[it.answer]; const f = FIX[it.id]; const old = ['the third', 'the second', 'the fifth', 'the first'];
  it.choices = it.choices.map(c => f.choices[old.findIndex(o => c.startsWith(o))] || c); if (!it.choices[it.answer].startsWith('the paragraph that calls')) report0.push(it.id + ' fix'); }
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
