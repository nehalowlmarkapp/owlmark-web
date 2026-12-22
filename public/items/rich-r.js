/* Click-a-sentence questions for the short drafts, and "pick the best sources" research sets (added 2026-12-22).
   The Smarter Balanced practice tests and the Michigan sample item sets ask children to click a sentence in a text and
   to choose the sources that are most useful and most trustworthy for a research question. This file adds:
   1. one click-a-sentence question for each of the 18 short drafts in rich-w.js, and
   2. four research-plan sets (two for grades 3-5, two for grades 6-8) with a choose-two sources question, a
      click-a-sentence question on the student's notes, and a two-part question.
   All are marked alt: true (Smarter Balanced states and Michigan only). The state sets were models for skill, format
   and level; every plan, note, source and question is Owlmark's own, and every source named here is made up for
   practice. Loaded after rich-w.js. */
{
const ST = window.OWL_STATE, { put, rng } = ST.lib;
function mix(id, c, nOk){
  const r = rng('owl-alt-' + id), order = c.map((_, j) => j);
  for (let i = order.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const ok = order.map((o, k) => o < nOk ? k : -1).filter(k => k >= 0);
  return { choices: order.map(o => c[o]), answer: nOk === 1 ? ok[0] : ok };
}
const HUNT = 'Read the question again and decide what kind of sentence you are hunting for. Then test each sentence against it.';

/* ---------- 1. Click a sentence in a short draft ---------- */
// sentences of a draft by number, from its "(n) text" paragraphs
const sents = psg => { const o = {}; for (const p of ST.passages[psg].paras) for (const m of p.matchAll(/\((\d+)\) (.*?)(?= \(\d+\) |$)/g)) o[m[1]] = m[2]; return o; };
// H(grade, draft key, standard, question, sentence numbers shown, right sentence number, evidence line)
function H(g, key, cc, stem, nums, right, ev){
  const psg = `w${g}-x${key}`, s = sents(psg);
  put('W-R' + g, null, [{ id: psg + '-3', cat: 'write', psg, diff: 2, alt: true, align: { TEKS: `${g}.${g <= 5 ? 11 : 10}(C)`, CCSS: cc }, type: 'hot', stem, lead: ST.passages[psg].title,
    opts: nums.map(n => s[n]), answer: [nums.indexOf(right)],
    why: `${HUNT}\n${ev}\nSo the sentence to click is “${s[right]}”\nWhy? Each sentence in a piece of writing has a job. Naming the job helps you find the sentence fast.` }]);
}
H(3, 'turtle', 'W.3.1', 'Click the sentence that best shows a turtle is easy to care for.', [3, 4, 5, 6, 7, 8], 6, 'Sentence 5 says a turtle is easy to care for. The next sentence proves it by listing the few things a turtle needs.');
H(3, 'bean', 'W.3.2', 'Click the sentence that tells what will happen after all the steps are done.', [2, 3, 5, 6, 8], 8, 'Most of the sentences are steps that begin with words like “First” and “Next.” One sentence tells the result instead: a sprout pops up.');
H(3, 'mitten', 'W.3.3', 'Click the sentence that shows where the mitten was all along.', [2, 3, 4, 5, 6], 6, 'Ana looks in several places. Only the last sentence tells where the mitten really is.');
H(4, 'recycle', 'W.4.1', 'Click the sentence that tells how the recycling team would work.', [3, 4, 6, 7, 9], 4, 'You need the sentence that explains the plan itself: who would do what, and when.');
H(4, 'moon', 'W.4.2', 'Click the sentence that explains why we see different shapes of the moon.', [3, 4, 5, 7, 9], 7, 'The shapes change because, as the moon travels around Earth, we see different amounts of the half that the sun lights.');
H(4, 'tryout', 'W.4.3', 'Click the sentence that best shows the coach liked what she saw.', [3, 4, 5, 7, 8], 8, 'The writer does not say “the coach was pleased.” Her smile and her note on the clipboard show it.');
H(5, 'walk', 'W.5.1', 'Click the sentence that explains what a walking school bus is.', [2, 3, 4, 5, 9], 4, 'Readers may not know the term. One sentence defines it: a group of students walking a set route with adult volunteers.');
H(5, 'honey', 'W.5.2', 'Click the sentence that tells how the nectar gets from the flowers to the hive.', [1, 2, 4, 5, 9], 2, 'You need the step that happens between the flower and the hive: worker bees sip the nectar and carry it back.');
H(5, 'radio', 'W.5.3', 'Click the sentence that shows the radio is working again.', [3, 4, 5, 6, 7], 7, 'A sound alone does not mean the radio works. Music filling the room does.');
H(6, 'bike', 'W.6.1', 'Click the sentence that gives a reason based on cost.', [4, 5, 7, 8, 10], 8, 'Look for a sentence about money. One says that painting lanes costs far less than building a new path.');
H(6, 'tide', 'W.6.2', 'Click the sentence that states the main idea of sentences 1 to 4.', [1, 2, 3, 4], 2, 'Sentences 3 and 4 give examples of hard conditions (warm water, crashing waves). The sentence they support says tide pools are tough places to live.');
H(6, 'volcano', 'W.6.3', 'Click the sentence that reveals the cause of the problem.', [2, 3, 5, 6, 7], 7, 'The volcano will not erupt, and the narrator does not know why. June\'s line gives the reason: the baking soda was forgotten.');
H(7, 'lot', 'W.7.1', 'Click the sentence that states what Andre wants the city to do.', [2, 3, 5, 8, 10], 10, 'Earlier sentences describe the plan and argue against it. The last one names the action Andre wants: keep the garden and post signs to the garage.');
H(7, 'bread', 'W.7.2', 'Click the sentence that explains where the bread\'s sour taste comes from.', [2, 3, 4, 6, 7], 7, 'Several sentences explain the rising. Only one explains the taste: bacteria make acids that give the bread its tang.');
H(7, 'canoe', 'W.7.3', 'Click the sentence that shows the danger has passed.', [2, 3, 5, 6, 7], 7, 'The danger is on the open water. It ends when the canoe reaches the sand.');
H(8, 'phone', 'W.8.1', 'Click the sentence that gives evidence from a survey.', [2, 3, 4, 7, 9], 4, 'Evidence from a survey names who was asked and gives a number: 62 percent of eighth graders.');
H(8, 'junk', 'W.8.2', 'Click the sentence that explains why the amount of debris keeps growing.', [3, 4, 6, 8, 9], 6, 'Speed explains the damage. Growth is explained by collisions: each one creates more fragments, which leads to more collisions.');
H(8, 'stage', 'W.8.3', 'Click the sentence that marks the turning point, when the performance begins to go well.', [4, 5, 6, 7, 8], 7, 'The first note goes badly. The turn comes when the narrator takes a breath and the second line comes out clear and steady.');

/* ---------- 2. Research plans: pick the best sources ---------- */
const SRC = 'You need two answers. Ask two things about each source: is it about the research question, and can the writer be trusted for facts?';
const TWO = 'Answer Part A first. Then use your answer to work out Part B.';
const plain = t => t.replace(/^\(\d+\) /, '');
// R(grades, key, title, student, topic, research question, numbered notes, questions)
function R(grades, key, title, who, topic, rq, notes, qs){
  const psg = 'rx-p-' + key;
  const passage = { title: 'Research Plan: ' + title, diff: grades[0] <= 5 ? 2 : 3, intro: `${who} is planning a research report. Read the plan and the notes.`,
    paras: [`## ${who}'s plan`, `Topic: ${topic}`, `Research question: ${rq}`, `## ${who}'s notes`, notes.map((n, i) => `(${i + 1}) ${n}`).join(' ')] };
  for (const g of grades) put('RX-R' + g, { [psg]: passage }, qs.map((b, i) => ({ id: `rx-${key}-${i + 1}`, cat: 'research', psg, diff: Math.min(3, passage.diff + (i > 1 ? 1 : 0)), alt: true, align: { CCSS: `W.${g}.8` }, ...b(`rx-${key}-${i + 1}`, notes, who) })));
}
// choose two sources
const S2 = (stem, right, wrong, ev, not) => id => ({ type: 'multi', n: 2, stem: stem + ' Choose <b>two</b> answers.', ...mix(id, [...right, ...wrong], 2),
  why: `${SRC}\n${ev}\nSo the two answers are “${right[0]}” and “${right[1]}”\n${not}\nWhy two answers? A good report uses more than one strong source, so check every choice.` });
// click a sentence in the notes (right = note number)
const N1 = (stem, right, ev) => (id, notes, who) => ({ type: 'hot', stem, lead: `${who}'s notes`, opts: notes.map(plain), answer: [right - 1],
  why: `${HUNT}\n${ev}\nSo the sentence to click is “${notes[right - 1]}”\nWhy? Notes should stay on the research question. Anything else takes up space and can confuse the report.` });
// two-part
const E2 = (A, B, evA, evB, tail) => id => ({ type: 'ebsr', stem: 'This question has two parts. Answer Part A, then Part B.',
  parts: [{ type: 'mc', stem: A[0], ...mix(id + 'a', A.slice(1), 1) }, { type: 'mc', stem: B[0], ...mix(id + 'b', B.slice(1), 1) }], why: `${TWO}\nPart A: ${evA}\nPart B: ${evB}\n${tail}` });

R([3, 4, 5], 'monarch', 'Where Do Monarch Butterflies Go?', 'Mia', 'monarch butterflies', 'Where do monarch butterflies travel each fall, and why?', [
  'Monarchs that live east of the Rocky Mountains fly south to Mexico each fall.', 'The trip can be as long as 3,000 miles.', 'They leave because cold winters would kill them.', 'My favorite color is orange.', 'In Mexico, the butterflies rest together in mountain forests.'], [
  S2('Which sources would be most useful for answering Mia\'s research question?', ['a science museum web page titled “The Monarch\'s Long Trip South”', 'a library book called “Butterfly Migration,” written by a scientist who studies insects'],
    ['a story about a talking butterfly who becomes a queen', 'an ad for a store that sells butterfly-shaped kites', 'a web page with butterfly coloring sheets'],
    'Mia needs facts about where monarchs travel and why. The museum page and the scientist\'s book are both about the trip, and both come from people who study the topic.',
    'Why not the story? A made-up story about a talking butterfly is for fun. It is not a source of facts.'),
  N1('Click the sentence in the notes that does NOT help answer Mia\'s research question.', 4, 'The question asks where monarchs go and why. One note is about Mia herself, not about butterflies.'),
  E2(['Which source should Mia trust LEAST for facts?', 'a post by someone called ButterflyFan22 that says monarchs sleep under the snow all winter', 'a page from a national wildlife group', 'an article in a children\'s science magazine', 'an encyclopedia entry about monarchs'],
    ['Why should she trust it least?', 'Nobody knows who the writer is, and the post gives no proof.', 'It is about butterflies.', 'It was written this year.', 'It uses short sentences.'],
    'Wildlife groups, science magazines and encyclopedias check their facts. An unsigned post does not have to.', 'Mia cannot tell who ButterflyFan22 is or how that person knows. The claim also disagrees with her other notes.',
    'Why two parts? Judging a source means saying whether to trust it and why. Part B gives the reason for Part A.')]);
R([3, 4, 5], 'beaver', 'How Do Beavers Build Dams?', 'Noah', 'beavers', 'How do beavers build their dams?', [
  'Beavers cut down small trees with their strong front teeth.', 'They drag the branches into a stream.', 'They pack mud and stones between the branches to hold them in place.', 'The dam slows the water and makes a deep pond.', 'Beavers are sometimes shown in cartoons.'], [
  N1('Click the sentence in the notes that tells what the dam does to the stream.', 4, 'Three notes tell how the dam is built. One tells what happens to the water after it is built.'),
  S2('Which sources would be most useful for Noah\'s report?', ['a video made by park rangers that shows beavers building a dam', 'an article called “Nature\'s Builders” in a wildlife magazine'],
    ['a cartoon about a beaver who plays baseball', 'a web page that sells beaver-shaped pillows', 'a poem about a quiet pond at night'],
    'Noah needs facts about how beavers build. The rangers\' video shows real beavers at work, and the magazine article is about animals that build.',
    'Why not the poem? A poem about a pond may be lovely, but it does not explain how a dam is built.'),
  E2(['Noah wants to find more facts online. Which search words are best?', 'how beavers build dams', 'animals', 'beaver cartoon', 'streams and ponds near me'],
    ['Why are those search words best?', 'They name the exact animal and the exact thing Noah wants to learn.', 'They are the shortest words.', 'They will show the most pictures.', 'They are about many kinds of animals.'],
    'Good search words match the research question. Noah\'s question is about how beavers build dams.', 'Words that are too broad, like “animals,” bring back pages about everything. Exact words bring back pages that answer the question.',
    'Why two parts? Choosing search words is a skill with a reason behind it. Part B gives the reason for Part A.')]);
R([6, 7, 8], 'whale', 'Ship Noise and Whales', 'Lena', 'ocean noise', 'How does noise from ships affect whales?', [
  'Whales rely on sound to find food, mates and each other.', 'Large cargo ships produce low, constant engine noise that travels for miles underwater.', 'This noise can drown out whale calls, so the animals must call louder or stop calling.', 'The first steamships crossed the Atlantic in the 1800s.', 'Some ports now ask ships to slow down, which makes them quieter.'], [
  S2('Lena found five sources. Which are the most credible and relevant for her research question?', ['a 2024 report by ocean scientists who recorded sound levels along shipping routes', 'a university web page that summarizes studies of whale calls near busy ports'],
    ['a cruise company brochure that says its ships “never bother sea life”', 'an online forum post titled “Whales are loud, trust me”', 'a 1975 travel guide to seaside towns'],
    'Lena needs current evidence about ship noise and whales. The scientists\' report and the university page are recent, are about her exact question and come from researchers.',
    'Why not the brochure? A company that sells cruises has a reason to say its ships do no harm, and it offers no evidence.'),
  N1('Click the sentence in the notes that is NOT relevant to Lena\'s research question.', 4, 'The question is about how ship noise affects whales. One note is a history fact about steamships that says nothing about noise or whales.'),
  E2(['Which source is most likely to be biased?', 'a cruise company brochure about its ships and sea life', 'a report by ocean scientists', 'an encyclopedia entry on whale hearing', 'a government chart of shipping routes'],
    ['Which fact best explains why?', 'The company earns money when people believe its ships are harmless.', 'The brochure has color photographs.', 'The brochure was printed recently.', 'The brochure is shorter than a report.'],
    'A biased source has a reason to tell only one side. A cruise company wants customers to feel good about its ships.', 'Bias comes from what the writer stands to gain, not from how a source looks or how long it is.',
    'Why two parts? Calling a source biased needs a reason. Part B gives the reason for Part A.')]);
R([6, 7, 8], 'solar', 'Rooftop Solar on Schools', 'Mateo', 'solar panels on school roofs', 'How much money can a school save by putting solar panels on its roof?', [
  'Solar panels turn sunlight into electricity that a school can use right away.', 'A panel system costs a lot to install, but it produces power for about 25 years.', 'One district reported that its panels cut its electric bill by about one fifth.', 'The sun is roughly 93 million miles from Earth.', 'Savings depend on how sunny the area is and how much the local utility charges.'], [
  N1('Click the sentence in the notes that reports a real result from a school district.', 3, 'A result tells what actually happened somewhere. One note names a district and what happened to its electric bill.'),
  S2('Which sources would give Mateo the most reliable information?', ['a state energy office report comparing electric bills at 40 schools before and after solar panels', 'a school district\'s published budget showing its energy costs for five years'],
    ['an advertisement from a solar company promising “free power forever”', 'a blog post by a student who thinks solar panels look cool', 'a science fiction story set on a solar-powered spaceship'],
    'Mateo\'s question is about money saved. The state report and the district budget both contain real cost figures from offices that must report them accurately.',
    'Why not the advertisement? A company selling panels gains from big promises, and “free power forever” is not a measured result.'),
  E2(['Mateo wants to paraphrase note 2. Which sentence is the best paraphrase?', 'Installing panels is expensive at first, yet the system keeps making electricity for roughly 25 years.', 'A panel system costs a lot to install, but it produces power for about 25 years.', 'Solar panels are cheap and last forever.', 'Panels cost a lot, so schools should not buy them.'],
    ['Why is it the best paraphrase?', 'It keeps the meaning but uses new words and a new sentence structure.', 'It copies the note exactly.', 'It adds the writer\'s opinion.', 'It changes the facts to make them simpler.'],
    'A paraphrase says the same thing in your own words. One choice copies the note, one changes the facts and one adds an opinion.', 'The best choice keeps both facts (high cost at the start, about 25 years of power) while changing the wording.',
    'Why two parts? Paraphrasing well means knowing what makes a paraphrase fair. Part B gives the reason for Part A.')]);
}
