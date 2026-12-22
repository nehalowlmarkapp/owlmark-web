/* Richer writing questions: short drafts with choose-two and two-part questions (added 2026-12-22).
   Nick's folders of state practice sets (Michigan M-STEP sample items, California practice tests) show writing
   questions built on ONE short student paragraph: choose the two sentences that do not belong, choose the two
   best word changes, or a two-part question (find the weak spot, then pick the best fix). Our writing sets were
   long drafts with one-answer questions only. These 18 short drafts (3 per grade, 36 questions) add those kinds.
   The state sets were used only as models for the skill, the format and the level: every draft and question
   here is Owlmark's own. They are marked alt: true, so only profiles with alt: true (Smarter Balanced states
   and Michigan) get them; every other state's test is unchanged. Loaded after w3.js to w8.js. */
{
const ST = window.OWL_STATE, { put, rng } = ST.lib;
function mix(id, c, nOk){
  const r = rng('owl-alt-' + id), order = c.map((_, j) => j);
  for (let i = order.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const ok = order.map((o, k) => o < nOk ? k : -1).filter(k => k >= 0);
  return { choices: order.map(o => c[o]), answer: nOk === 1 ? ok[0] : ok };
}
const OFF = 'You need two answers. First say the main idea of the draft in your own words. Then test each sentence: does it help that idea?';
const WORDS = 'You need two answers. Look for plain words that could be traded for words that help the reader see or hear the moment.';
const TWO = 'Answer Part A first. Then use your answer to work out Part B.';
const ADD = 'You need two answers. Think about what the draft is about, then ask which sentences keep to that topic.';
const PROOF = 'Why two parts? A strong answer needs proof. Part B is the detail that proves Part A.';
const FIX = 'Why two parts? Good revising has two steps: find the weak spot, then choose the fix that helps the reader most.';
const sn = a => a.map(n => 'Sentence ' + n);
// Choose two: M(question, [two right], [three wrong], hint, evidence line, why-not line)
const M = (stem, right, wrong, hint, ev, not) => id => ({ type: 'multi', n: 2, stem: stem + ' Choose <b>two</b> answers.', ...mix(id, [...right, ...wrong], 2),
  why: `${hint}\n${ev}\nSo the two answers are “${right[0]}” and “${right[1]}”\n${not}\nWhy two answers? Some questions have more than one correct choice, so check every choice before you move on.` });
// Two-part: E([Part A question, right, wrong x3], [Part B question, right, wrong x3], Part A line, Part B line, closing line)
const E = (A, B, evA, evB, tail) => id => ({ type: 'ebsr', stem: 'This question has two parts. Answer Part A, then Part B.',
  parts: [{ type: 'mc', stem: A[0], ...mix(id + 'a', A.slice(1), 1) }, { type: 'mc', stem: B[0], ...mix(id + 'b', B.slice(1), 1) }],
  why: `${TWO}\nPart A: ${evA}\nPart B: ${evB}\n${tail || PROOF}` });
// D(grade, key, title, writer, kind of paper, standard, difficulty, paragraphs, questions)
function D(g, key, title, who, what, cc, diff, paras, qs){
  const psg = `w${g}-x${key}`;
  put('W-R' + g, { [psg]: { title, diff, intro: `${who} wrote this ${what}. ${who} wants to make it better. Read the draft and answer the questions about how to revise it.`, paras } },
    qs.map((b, i) => ({ id: `${psg}-${i + 1}`, cat: 'write', psg, diff: Math.min(3, diff + i), alt: true, align: { TEKS: `${g}.${g <= 5 ? 11 : 10}(C)`, CCSS: cc }, ...b(`${psg}-${i + 1}`) })));
}

/* ---------- Grade 3 ---------- */
D(3, 'turtle', 'A Turtle for Room 12', 'Maya', 'letter to her teacher', 'W.3.1, W.3.5', 2, [
  '(1) Dear Mr. Ortiz,',
  '(2) I think our class should get a pet turtle. (3) A turtle is quiet, so it will not bother us while we work. (4) My cousin has a loud dog named Biscuit. (5) A turtle is also easy to care for. (6) It needs only clean water, a warm lamp and a little food each day. (7) We could take turns feeding it. (8) Pizza is my favorite lunch. (9) Please think about my idea.',
  '(10) From, Maya'], [
  M('Which sentences do NOT help Maya\'s opinion and should be taken out?', sn([4, 8]), sn([3, 6, 7]), OFF,
    'Maya\'s opinion is that the class should get a pet turtle. Sentence 4 is about her cousin\'s dog and sentence 8 is about pizza. Neither one is a reason to get a turtle.',
    'Why not sentence 6? It tells how little a turtle needs, which shows that a turtle is easy to care for.'),
  E(['What is Maya\'s opinion?', 'The class should get a pet turtle.', 'Dogs are too loud to be good pets.', 'The class should have pizza for lunch.', 'Mr. Ortiz should bring his own pet to school.'],
    ['Which sentence would best be added after sentence 7 to give another reason?', 'Caring for a turtle would teach us to be responsible.', 'Some turtles live in the ocean.', 'I got a new backpack this year.', 'Turtles are reptiles with hard shells.'],
    'Sentence 2 says it plainly: “I think our class should get a pet turtle.”', 'A reason tells why the class should do it. Learning to be responsible is a reason. The other choices are facts or off-topic details.',
    'Why two parts? An opinion needs reasons. Part B asks for a sentence that gives a reason for the opinion in Part A.')]);
D(3, 'bean', 'How to Grow a Bean Plant', 'Leo', 'how-to paper', 'W.3.2, W.3.5', 2, [
  '(1) Growing a bean plant is easy and fun. (2) First, fill a cup with soil. (3) Next, push a bean seed into the soil about as deep as your fingertip. (4) My sister likes to paint. (5) Then, give the seed a little water. (6) Put the cup by a sunny window. (7) Windows can be hard to clean. (8) In about a week, a tiny green sprout will pop up.'], [
  M('Which sentences do NOT belong in Leo\'s paper and should be taken out?', sn([4, 7]), sn([2, 5, 6]), OFF,
    'The paper tells the steps for growing a bean plant. Sentence 4 is about painting and sentence 7 is about cleaning windows. They are not steps.',
    'Why not sentence 6? A seed needs light, so putting the cup by a sunny window is one of the steps.'),
  M('Leo wants to add more to the end of his paper. Which sentences would fit best?', ['Water the plant again whenever the soil feels dry.', 'Soon the sprout will open its first two leaves.'],
    ['My class went to the zoo last spring.', 'Some cups are made of paper.', 'I like green better than blue.'], ADD,
    'The paper is about growing a bean plant. One sentence gives the next step (keep watering) and the other tells what happens next (the first leaves open).',
    'Why not “Some cups are made of paper”? It is about cups, not about how to grow the plant.')]);
D(3, 'mitten', 'The Lost Mitten', 'Ana', 'story', 'W.3.3, W.3.5', 2, [
  '(1) Ana could not find her red mitten anywhere. (2) She looked under her bed. (3) She looked in her coat pocket. (4) Then she heard her puppy, Pepper, in the kitchen. (5) Pepper was curled up in his bed. (6) The red mitten was under his chin!'], [
  M('Ana uses the word <u>looked</u> two times. Which words could take its place in sentences 2 and 3 to make the story more exact?', ['peeked', 'searched'], ['jumped', 'talked', 'slept'], WORDS,
    'Ana is hunting for her mitten. “Peeked under her bed” and “searched in her coat pocket” both tell about looking, and they help the reader picture how she looked.',
    'Why not “jumped”? Jumping is not a way of looking, so the sentence would no longer make sense.'),
  M('Which sentences would make the best ending for the story?', ['Ana laughed and gave Pepper a hug.', 'Then she pulled on both mittens and ran out to play in the snow.'],
    ['Mittens can be made of wool.', 'Ana has a bed in her room.', 'The kitchen has a table and four chairs.'], ADD,
    'A good ending tells what the character does after the problem is solved. Ana finds the mitten, hugs Pepper and goes out to play.',
    'Why not “Mittens can be made of wool”? It is a fact about mittens. It does not finish Ana\'s story.')]);

/* ---------- Grade 4 ---------- */
D(4, 'recycle', 'Start a Recycling Team', 'Jalen', 'speech for the student council', 'W.4.1, W.4.5', 2, [
  '(1) Our school throws away too much paper. (2) Last week, I counted six full trash bags of paper outside the art room. (3) I think we should start a recycling team. (4) Team members could collect paper from each classroom on Fridays. (5) My brother\'s school has a bigger gym than ours. (6) Recycling paper saves trees because old paper can be made into new paper. (7) It would also keep our trash bins from overflowing. (8) I got new sneakers on Friday. (9) Let\'s start a recycling team this month.'], [
  M('Which sentences do NOT support Jalen\'s opinion and should be deleted?', sn([5, 8]), sn([2, 6, 7]), OFF,
    'Jalen wants the school to start a recycling team. Sentence 5 is about a gym and sentence 8 is about sneakers. Neither one is about paper or recycling.',
    'Why not sentence 2? The six trash bags show that the school really does throw away a lot of paper.'),
  E(['What problem does Jalen describe?', 'The school throws away too much paper.', 'The art room is too small.', 'The trash bins are the wrong color.', 'Students do not have enough paper.'],
    ['Which detail from the speech shows that the problem is real?', '“I counted six full trash bags of paper outside the art room.”', '“Team members could collect paper from each classroom on Fridays.”', '“Old paper can be made into new paper.”', '“Let\'s start a recycling team this month.”'],
    'Sentence 1 states the problem: “Our school throws away too much paper.”', 'Counting six full bags is something Jalen saw himself. It is evidence of the problem. The other choices tell about the plan.')]);
D(4, 'moon', 'Why the Moon Seems to Change', 'Priya', 'report', 'W.4.2, W.4.5', 2, [
  '(1) The moon looks different from night to night. (2) Sometimes it is a bright circle, and sometimes it is a thin curve. (3) The moon does not really change shape. (4) It does not make its own light. (5) Instead, the sun always lights half of the moon. (6) My telescope was a birthday gift. (7) As the moon travels around Earth, we see different amounts of its lit half. (8) Some people think the planet Mars looks red. (9) These changing views are called phases.'], [
  M('Which sentences do NOT support the main idea of Priya\'s report and should be deleted?', sn([6, 8]), sn([4, 5, 7]), OFF,
    'The report explains why the moon seems to change shape. Sentence 6 is about a birthday gift and sentence 8 is about Mars. They do not explain the moon.',
    'Why not sentence 5? It explains where the moon\'s light comes from, which the reader needs in order to understand phases.'),
  M('Priya wants to add to the end of her report. Which sentences would fit best?', ['It takes about one month for the moon to go through all of its phases.', 'Then the pattern starts over again.'],
    ['I like to stay up late on weekends.', 'Astronauts wear heavy suits in space.', 'Our class has a science test on Thursday.'], ADD,
    'The report ends by naming the phases. The two sentences tell how long the phases take and that they repeat, so they stay on the topic.',
    'Why not the sentence about astronauts? It is about space, but it does not tell anything about the moon\'s phases.')]);
D(4, 'tryout', 'The Tryout', 'Marcus', 'story', 'W.4.3, W.4.5', 2, [
  '(1) Marcus tied his cleats twice because his hands were shaking. (2) Today was the tryout for the Comets soccer team. (3) Coach Bell blew her whistle. (4) Marcus dribbled the ball. (5) He went past two players. (6) He kicked the ball. (7) The ball went into the net. (8) Coach Bell smiled and wrote something on her clipboard.'], [
  M('Marcus wants stronger verbs that show the action. Which changes would help most?', ['Change “went past” in sentence 5 to “zigzagged past.”', 'Change “went into” in sentence 7 to “sailed into.”'],
    ['Change “tied” in sentence 1 to “had.”', 'Change “blew” in sentence 3 to “got.”', 'Change “smiled” in sentence 8 to “was.”'], WORDS,
    '“Went” is a plain verb that is used twice. “Zigzagged” shows how Marcus moved, and “sailed” shows how the ball flew.',
    'Why not change “tied” to “had”? “Tied” is already an exact verb. “Had” would tell the reader less.'),
  E(['How does Marcus feel at the start of the story?', 'nervous', 'bored', 'angry', 'sleepy'],
    ['Which detail from the story shows this feeling?', '“his hands were shaking”', '“Coach Bell blew her whistle”', '“He went past two players”', '“wrote something on her clipboard”'],
    'It is the day of the tryout, and Marcus has to tie his cleats twice.', 'Shaking hands are a sign of being nervous. The writer shows the feeling without using the word.')]);

/* ---------- Grade 5 ---------- */
D(5, 'walk', 'A Walking School Bus', 'Elena', 'letter to her principal', 'W.5.1, W.5.5', 2, [
  '(1) Dear Principal Reyes,',
  '(2) Every morning, a long line of cars crowds the street in front of our school. (3) I believe our school should start a walking school bus. (4) In a walking school bus, a group of students walks to school together along a set route with adult volunteers. (5) Walking would give students exercise before class. (6) My neighbor just painted his fence green. (7) Fewer cars would also mean cleaner air and a safer street. (8) Buses in big cities sometimes have two levels. (9) Our school could try the idea for one month and see how it works.',
  '(10) Sincerely, Elena Cruz'], [
  M('Which sentences should be deleted because they do NOT support Elena\'s argument?', sn([6, 8]), sn([4, 5, 7]), OFF,
    'Elena argues that the school should start a walking school bus. Sentence 6 is about a fence and sentence 8 is about city buses. Neither one supports her idea.',
    'Why not sentence 4? It explains what a walking school bus is, which readers need to know before they can agree.'),
  E(['Elena wants to add a sentence for readers who worry about safety. Which sentence is best?', 'Adult volunteers would walk at the front and back of the group and help students cross each street.', 'Walking is my favorite way to get around.', 'Some students live too far away to walk.', 'Many drivers are in a hurry in the morning.'],
    ['Where should the new sentence go?', 'after sentence 4', 'after sentence 1', 'after sentence 2', 'after sentence 10'],
    'A worried reader wants to know how students will be kept safe. Only one choice explains what the adults would do.', 'Sentence 4 first mentions the adult volunteers, so the sentence that explains their job belongs right after it.', FIX)]);
D(5, 'honey', 'From Flower to Honey', 'Omar', 'report', 'W.5.2, W.5.5', 2, [
  '(1) Honey starts as a sweet liquid called nectar. (2) Worker bees sip nectar from flowers and carry it back to the hive. (3) My jacket has a bee patch on the sleeve. (4) Inside the hive, bees pass the nectar from one bee to another. (5) Then they place it in the tiny wax rooms of the honeycomb. (6) The bees fan the nectar with their wings. (7) This makes it thick. (8) My uncle puts honey in his tea. (9) Finally, the bees seal each room with a cap of wax.'], [
  M('Which sentences should be deleted because they do NOT help explain how honey is made?', sn([3, 8]), sn([2, 5, 9]), OFF,
    'The report explains the steps bees follow to make honey. Sentence 3 is about a jacket and sentence 8 is about tea. They are not steps in the process.',
    'Why not sentence 9? Sealing the honeycomb is the last step, and the word “Finally” signals it.'),
  M('Which are correct ways to combine sentences 6 and 7?', ['The bees fan the nectar with their wings, which makes it thick.', 'The bees fan the nectar with their wings until it becomes thick.'],
    ['The bees fan the nectar with their wings, this makes it thick.', 'The bees fan the nectar with their wings this makes it thick.', 'Fanning with their wings, thick is the nectar the bees make.'],
    'You need two answers. Read each choice aloud and ask two things: is it one complete, correct sentence, and does it keep the meaning?',
    'Both correct choices join the ideas with a connecting word (“which” or “until”) and keep the meaning: fanning makes the nectar thick.',
    'Why not the choice with only a comma? Two complete sentences cannot be joined by a comma alone. That is a run-on.')]);
D(5, 'radio', 'Grandpa\'s Radio', 'Sam', 'story', 'W.5.3, W.5.5', 2, [
  '(1) The old radio had sat silent on Grandpa\'s shelf for years. (2) “It just needs a new wire,” Grandpa said. (3) Sam held the flashlight while Grandpa worked. (4) Grandpa did the wire. (5) He turned the knob. (6) At first there was a sound. (7) Then music filled the room. (8) Grandpa was happy.'], [
  M('Sam wants to use more exact words. Which changes would improve the story most?', ['Change “did the wire” in sentence 4 to “twisted the new wire into place.”', 'Change “a sound” in sentence 6 to “a crackle and a hiss.”'],
    ['Change “silent” in sentence 1 to “there.”', 'Change “held” in sentence 3 to “had.”', 'Change “filled” in sentence 7 to “was in.”'], WORDS,
    '“Did the wire” and “a sound” are vague. The new words tell exactly what Grandpa did and exactly what Sam heard.',
    'Why not change “filled” to “was in”? “Filled” is already a strong verb, so the change would make the sentence weaker.'),
  E(['Which sentence tells about a feeling instead of showing it?', 'Sentence 8', 'Sentence 1', 'Sentence 3', 'Sentence 7'],
    ['Which sentence would best replace it?', 'Grandpa tapped his foot and grinned from ear to ear.', 'Grandpa was very happy about it.', 'Grandpa had a radio on his shelf.', 'Grandpa felt good.'],
    'Sentence 8 just names the feeling: “Grandpa was happy.”', 'Tapping a foot and grinning are actions the reader can picture, and they show that Grandpa is happy.', FIX)]);

/* ---------- Grade 6 ---------- */
D(6, 'bike', 'Paint the Bike Lanes', 'Devi', 'letter to the town council', 'W.6.1, W.6.5', 2, [
  '(1) Dear Council Members,',
  '(2) Maple Avenue is the only direct road between our neighborhood and Lincoln Middle School. (3) Our town should add painted bike lanes to Maple Avenue. (4) According to the school office, about sixty students ride bikes to Lincoln each day. (5) Right now they share a narrow road with cars and delivery trucks. (6) My bike is blue with white stripes. (7) A painted lane gives riders their own space and reminds drivers to look for them. (8) Painting lanes also costs far less than building a new path. (9) The bakery on Maple Avenue sells excellent muffins. (10) Please vote to add bike lanes before the next school year begins.',
  '(11) Sincerely, Devi Rao'], [
  M('Which sentences should be deleted because they do NOT support Devi\'s claim?', sn([6, 9]), sn([4, 5, 8]), OFF,
    'Devi claims that the town should add painted bike lanes. Sentence 6 describes her bike and sentence 9 praises a bakery. Neither one is a reason or evidence.',
    'Why not sentence 8? Low cost is a reason the council might agree, so it supports the claim.'),
  E(['What claim does Devi make?', 'The town should add painted bike lanes to Maple Avenue.', 'Students should stop riding bikes to school.', 'The town should build a new road to the school.', 'Delivery trucks should be kept off Maple Avenue.'],
    ['Which sentence from the letter gives evidence that many people would benefit?', '“According to the school office, about sixty students ride bikes to Lincoln each day.”', '“Maple Avenue is the only direct road between our neighborhood and Lincoln Middle School.”', '“Painting lanes also costs far less than building a new path.”', '“Please vote to add bike lanes before the next school year begins.”'],
    'Sentence 3 states the claim directly.', 'The number sixty, from the school office, shows how many riders the lanes would help. It is a fact from a source.')]);
D(6, 'tide', 'Life in a Tide Pool', 'Hana', 'report', 'W.6.2, W.6.5', 2, [
  '(1) Twice a day, the ocean pulls back from rocky shores and leaves small pools of seawater behind. (2) These tide pools are tough places to live. (3) When the tide is out, the water in a pool warms up quickly in the sun. (4) Waves crash over the rocks when the tide returns. (5) The animals in tide pools have ways to survive. (6) Sea stars grip the rocks with hundreds of tiny tube feet. (7) I once bought a sand dollar at a gift shop. (8) Mussels close their shells tightly to keep water inside. (9) Lakes do not have tides the way oceans do. (10) Hermit crabs duck into borrowed shells.'], [
  M('Which sentences should be deleted because they do NOT develop the topic of the report?', sn([7, 9]), sn([3, 6, 8]), OFF,
    'The report explains how hard tide pools are to live in and how animals survive there. Sentence 7 is about a gift shop and sentence 9 is about lakes.',
    'Why not sentence 3? Warm water is one of the things that make a tide pool a tough place to live.'),
  E(['Which sentence states the idea that sentences 6, 8 and 10 support?', 'Sentence 5', 'Sentence 1', 'Sentence 3', 'Sentence 4'],
    ['Which sentence could be added to give another example that supports it?', 'Small fish called sculpins hide under seaweed, where the water stays cool.', 'Tide pools are fun to visit on a family trip.', 'The ocean covers most of Earth\'s surface.', 'Some scientists study rocks instead of animals.'],
    'Sentence 5 says the animals “have ways to survive.” Sea stars, mussels and hermit crabs are examples of that.', 'The sculpin sentence names another animal and its way of surviving. The other choices are not examples of survival.',
    'Why two parts? A paragraph needs a main point and examples that fit it. Part B asks for one more example of the point in Part A.')]);
D(6, 'volcano', 'Eruption Day', 'Tomás', 'story', 'W.6.3, W.6.5', 2, [
  '(1) The science fair opened in ten minutes, and my volcano would not erupt. (2) I poured in the vinegar again. (3) Nothing happened. (4) I felt bad. (5) Then my partner, June, hurried over. (6) She looked at the supplies. (7) “You forgot the baking soda,” she said. (8) We added three spoonfuls, and the volcano did its thing all over the table.'], [
  M('Tomás wants more precise, vivid language. Which changes would improve the story most?', ['Change “felt bad” in sentence 4 to “felt my stomach drop.”', 'Change “did its thing” in sentence 8 to “foamed and bubbled.”'],
    ['Change “opened” in sentence 1 to “was.”', 'Change “poured in” in sentence 2 to “put.”', 'Change “hurried” in sentence 5 to “came.”'], WORDS,
    '“Felt bad” and “did its thing” are vague. The new phrases let the reader feel the worry and see the eruption.',
    'Why not change “hurried” to “came”? “Hurried” already shows how June moved. “Came” tells less.'),
  M('Which sentences would work together as the best ending?', ['Red foam poured down the sides just as the first judge walked up.', 'June and I looked at each other and burst out laughing.'],
    ['Volcanoes are found in many countries.', 'Vinegar is also used for cooking.', 'The science fair is held every year.'], ADD,
    'The story is about getting the volcano to work before the fair opens. The two sentences finish that moment and show how the partners feel.',
    'Why not “Volcanoes are found in many countries”? It is a fact for a report. It does not finish the events of the story.')]);

/* ---------- Grade 7 ---------- */
D(7, 'lot', 'Keep the Garden', 'Andre', 'letter to the editor', 'W.7.1, W.7.5', 3, [
  '(1) To the Editor:',
  '(2) The city plans to turn the Fifth Street community garden into a parking lot. (3) This plan would take away something our neighborhood needs. (4) Last year, volunteers at the garden grew more than 900 pounds of vegetables for the local food pantry. (5) The garden is also the only green space within ten blocks, and families gather there every weekend. (6) Parking meters were invented in the 1930s. (7) Supporters of the lot say that downtown shoppers need more places to park. (8) However, the parking garage on Sixth Street is rarely more than half full. (9) My favorite vegetable is roasted corn. (10) The city council should keep the garden and post signs that direct drivers to the garage.'], [
  M('Which sentences should be deleted because they do NOT support Andre\'s argument?', sn([6, 9]), sn([4, 7, 8]), OFF,
    'Andre argues that the city should keep the garden. Sentence 6 is a history fact about parking meters and sentence 9 is a personal taste. Neither one supports the argument.',
    'Why not sentence 7? It gives the other side\'s view so that Andre can answer it in sentence 8. That makes the argument stronger.'),
  E(['Which sentence presents an opposing view?', 'Sentence 7', 'Sentence 3', 'Sentence 5', 'Sentence 10'],
    ['How does Andre respond to that view?', 'He points out that a nearby garage already has empty spaces.', 'He agrees that the garden should be made smaller.', 'He says that shoppers should walk downtown.', 'He explains how much the parking lot would cost.'],
    'Sentence 7 begins “Supporters of the lot say,” which signals the other side.', 'Sentence 8 answers with a fact: the Sixth Street garage is rarely more than half full, so more parking is not needed.',
    'Why two parts? A strong argument names the other side and then answers it. Part B asks how the writer answers the view in Part A.')]);
D(7, 'bread', 'What Makes Sourdough Rise', 'Lucia', 'report', 'W.7.2, W.7.5', 3, [
  '(1) Sourdough bread rises without any yeast from a store. (2) Instead, bakers use a starter, a mixture of flour and water that is left out for several days. (3) Wild yeast and bacteria that live naturally on the flour begin to grow in the mixture. (4) The yeast feeds on the flour and gives off carbon dioxide gas. (5) My kitchen has yellow curtains. (6) The gas forms bubbles that get trapped in the stretchy dough, so the loaf swells. (7) Meanwhile, the bacteria make acids that give the bread its tangy taste. (8) Some people prefer rice to bread. (9) A baker saves part of the starter each time and feeds it fresh flour to keep it alive.'], [
  M('Which sentences should be deleted because they do NOT develop the topic?', sn([5, 8]), sn([3, 7, 9]), OFF,
    'The report explains how a starter makes sourdough rise and taste tangy. Sentence 5 is about curtains and sentence 8 is about rice.',
    'Why not sentence 7? It explains where the tangy taste comes from, which is part of how sourdough works.'),
  M('Lucia\'s teacher asks her to explain science words for readers who are new to the topic. Which additions would help most?', ['After “bacteria” in sentence 3, add “, living things too small to see,”', 'After “carbon dioxide gas” in sentence 4, add “, the same gas that makes soda fizz”'],
    ['After “store” in sentence 1, add “or a market”', 'After “several days” in sentence 2, add “or so”', 'After “loaf” in sentence 6, add “of bread”'],
    'You need two answers. Find the words a new reader might not know, then look for additions that explain them.',
    '“Bacteria” and “carbon dioxide” are science words. The two additions explain them with something familiar.',
    'Why not add “of bread” after “loaf”? Readers already know what a loaf is, so the addition explains nothing new.')]);
D(7, 'canoe', 'Across Loon Lake', 'Kai', 'story', 'W.7.3, W.7.5', 3, [
  '(1) The wind picked up when we were halfway across Loon Lake. (2) Waves hit the canoe. (3) My dad shouted to paddle on the left. (4) I dug in. (5) The canoe swung toward the shore. (6) I was scared, but I kept going. (7) Finally the canoe got to the sand.'], [
  M('Kai wants more precise, vivid language. Which changes would improve the story most?', ['Change “hit” in sentence 2 to “slapped against.”', 'Change “got to” in sentence 7 to “scraped onto.”'],
    ['Change “picked up” in sentence 1 to “was there.”', 'Change “shouted” in sentence 3 to “said.”', 'Change “swung” in sentence 5 to “went.”'], WORDS,
    '“Hit” and “got to” are plain. “Slapped against” and “scraped onto” let the reader hear the waves and the landing.',
    'Why not change “swung” to “went”? “Swung” already shows the motion. “Went” tells less.'),
  E(['Which sentence tells the reader a feeling instead of showing it?', 'Sentence 6', 'Sentence 1', 'Sentence 3', 'Sentence 5'],
    ['Which revision shows the feeling best?', 'My arms trembled and my mouth went dry, but I kept paddling.', 'I was really very scared, but I kept going.', 'I was scared because of the wind.', 'Being scared, I kept going anyway.'],
    'Sentence 6 names the feeling: “I was scared.”', 'Trembling arms and a dry mouth are details the reader can picture. The other choices still only name the feeling.', FIX)]);

/* ---------- Grade 8 ---------- */
D(8, 'phone', 'Phone-Free Lunch', 'Zoe', 'editorial for the school newspaper', 'W.8.1, W.8.5', 3, [
  '(1) Walk through our cafeteria at noon and you will see rows of students staring at screens. (2) Our school should make lunch a phone-free period. (3) Lunch is one of the few times in the day when students can talk freely with friends. (4) In a survey by the student council, 62 percent of eighth graders said they wish they talked more with classmates at lunch. (5) The cafeteria serves tacos on Tuesdays. (6) Some students argue that they need phones to reach their parents. (7) The front office, however, already lets any student make a call at any time. (8) The first cell phone weighed about two pounds. (9) A phone-free lunch would cost nothing, and it would give students thirty minutes to look up and connect.'], [
  M('Which sentences should be deleted because they are NOT relevant to Zoe\'s argument?', sn([5, 8]), sn([4, 6, 7]), OFF,
    'Zoe argues for a phone-free lunch. Sentence 5 is about the menu and sentence 8 is a history fact. Neither one is a reason, evidence or a reply to the other side.',
    'Why not sentence 6? It states the counterclaim, which Zoe answers in sentence 7. Dealing with the other side strengthens the argument.'),
  E(['Which sentence states a counterclaim?', 'Sentence 6', 'Sentence 2', 'Sentence 4', 'Sentence 9'],
    ['Which evidence would best strengthen Zoe\'s reply to it?', 'Last year the office handled about fifteen student calls a day without any problems.', 'Many students own phones with large screens.', 'Parents often send messages during the school day.', 'Some teachers also check their phones at lunch.'],
    'Sentence 6 begins “Some students argue,” which signals a view against Zoe\'s claim.', 'Zoe replies that students can call from the office. A fact showing that the office already handles calls well supports that reply.',
    'Why two parts? A strong argument answers the other side with evidence. Part B asks for evidence that supports the reply to the view in Part A.')]);
D(8, 'junk', 'The Trouble with Space Junk', 'Ravi', 'report', 'W.8.2, W.8.5', 3, [
  '(1) Thousands of satellites circle Earth, but they are not alone. (2) Dead satellites, used rocket parts and tiny chips of paint also orbit the planet. (3) This debris, often called space junk, travels at about 17,000 miles per hour. (4) At that speed, even a piece the size of a marble can damage a working spacecraft. (5) I watched a rocket launch on television once. (6) Each collision creates more fragments, which raises the chance of further collisions. (7) Saturn is known for its rings. (8) Engineers are testing nets, harpoons and robotic arms that could capture large pieces of debris. (9) Space agencies also ask that new satellites be designed to fall back and burn up when their work is done.'], [
  M('Which sentences should be deleted because they do NOT develop the topic?', sn([5, 7]), sn([3, 6, 8]), OFF,
    'The report explains why debris in orbit is a problem and what is being done about it. Sentence 5 is a personal memory and sentence 7 is about Saturn.',
    'Why not sentence 6? It explains why the problem keeps growing, which is a key idea of the report.'),
  E(['What problem does Ravi explain in sentences 2 to 6?', 'Debris in orbit can damage spacecraft, and collisions keep making more of it.', 'Satellites are too expensive to launch.', 'Rockets travel too slowly to reach orbit.', 'Engineers have run out of ideas for new satellites.'],
    ['Which sentence would best conclude the report by connecting that problem to its solutions?', 'Keeping orbits clear will take both cleanup tools and smarter satellite design.', 'Space is very interesting to learn about.', 'Satellites help people check the weather and find directions.', 'Rockets were first launched into space in the 1950s.'],
    'Sentences 2 to 6 describe fast-moving debris that can damage spacecraft and multiplies with each collision.', 'Sentences 8 and 9 give two kinds of solutions: capturing debris and designing satellites that burn up. The best conclusion sums up both.',
    'Why two parts? A conclusion should follow from the main ideas. Part B asks for a conclusion that fits the problem in Part A.')]);
D(8, 'stage', 'Three Minutes', 'Imani', 'story', 'W.8.3, W.8.5', 3, [
  '(1) My name was next on the list. (2) I stood behind the curtain with my violin. (3) I was nervous. (4) Ms. Okafor nodded at me, and I stepped into the light. (5) I started to play. (6) The first note was bad. (7) I took a breath and kept going, and the second line came out clear and steady. (8) When I finished, the room was quiet for a second, and then people clapped.'], [
  E(['Which sentence tells the reader a feeling instead of showing it?', 'Sentence 3', 'Sentence 1', 'Sentence 4', 'Sentence 7'],
    ['Which revision shows the feeling best?', 'My bow hand shook, and I could hear my own heartbeat.', 'I was extremely nervous about it.', 'I was nervous, which was not surprising.', 'Nervous is how I was feeling then.'],
    'Sentence 3 names the feeling: “I was nervous.”', 'A shaking hand and a loud heartbeat are sensory details that let the reader feel the nerves.', FIX),
  M('Imani wants more precise, vivid language. Which changes would improve the story most?', ['Change “was bad” in sentence 6 to “squeaked.”', 'Change “people clapped” in sentence 8 to “applause rolled toward the stage.”'],
    ['Change “stood” in sentence 2 to “was.”', 'Change “nodded at” in sentence 4 to “saw.”', 'Change “stepped” in sentence 4 to “went.”'], WORDS,
    '“Was bad” and “people clapped” are plain. “Squeaked” lets the reader hear the note, and “applause rolled toward the stage” shows the moment from where Imani stands.',
    'Why not change “stepped” to “went”? “Stepped” is already exact. “Went” tells less.')]);
}
