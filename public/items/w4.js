/* Grade 4 writing: revising and editing drafts, plus written-response prompts with a short source text.
   Shared writing pool 'W-R4'. Every draft, question and prompt is Owlmark's own; drafts are written like a
   student's first try, with sentence numbers in parentheses. Correct choice first (shuffled when loaded;
   "Make no change" always stays last). */
{
const { put } = window.OWL_STATE.lib;
const Q = (id, psg, code, cc, diff, stem, choices, why) => ({ id: 'w4-' + id, cat: 'write', type: 'mc', diff, align: { TEKS: code, CCSS: cc }, psg, stem, choices, answer: 0, why });
const REV = '4.11(C)', ED = '4.11(D)';
const intro = (who, what, job) => `${who} wrote this ${what}. ${job === 'rev' ? `${who} wants to make it better. Read the draft and answer the questions about how to revise it.` : `It has some mistakes. Read the draft and answer the questions about how to fix them.`}`;

const passages = {
  'w4-bridge': { title: 'The Bridge Builders', diff: 2, intro: intro('Mateo', 'report for science class', 'rev'), paras: [
    '(1) Bridges help people cross rivers, roads and valleys. (2) Engineers design bridges so they are strong and safe.',
    '(3) A beam bridge is the simplest kind. (4) It is a long, flat piece that rests on posts at each end. (5) Beam bridges are good for short distances. (6) Some people feel nervous when they cross a high bridge.',
    '(7) An arch bridge has a curved shape underneath. (8) The curve pushes the weight out to the sides. (9) This makes the bridge very strong. (10) Some arch bridges built long ago are still standing today.',
    '(11) A suspension bridge hangs from thick cables. (12) The cables are attached to tall towers. (13) Suspension bridges can stretch across very wide rivers.'] },
  'w4-tryout': { title: 'Tryouts', diff: 2, intro: intro('Keisha', 'story', 'rev'), paras: [
    '(1) Keisha had practiced her free throws all summer. (2) Now it was the day of basketball tryouts. (3) She was nervous.',
    '(4) The coach called her name. (5) Keisha walked to the line. (6) She bounced the ball two times. (7) She took a deep breath. (8) She shot. (9) The ball rolled around the rim and fell in.',
    '(10) Keisha made seven of her ten shots. (11) At the end of the day, the coach posted a list on the gym door. (12) Keisha\'s name was on it.'] },
  'w4-uniforms': { title: 'Let Us Choose Our Clothes', diff: 3, intro: intro('Henry', 'opinion essay', 'rev'), paras: [
    '(1) Some schools make students wear uniforms. (2) I believe students should be allowed to choose their own clothes.',
    '(3) Choosing clothes lets students show who they are. (4) A student who loves soccer might wear a team shirt. (5) A student who likes art might wear bright colors. (6) Uniforms make everyone look the same.',
    '(7) Uniforms can also cost families a lot of money. (8) Parents have to buy special clothes. (9) Kids still need regular clothes for weekends. (10) Some uniforms are blue.',
    '(11) Students learn best when they feel comfortable. (12) That is why schools should let students pick their clothes.'] },
  'w4-monarch': { title: 'The Monarch\'s Long Trip', diff: 3, intro: intro('Priya', 'report', 'rev'), paras: [
    '(1) Every fall, millions of monarch butterflies fly south. (2) Many of them travel all the way from Canada to the mountains of Mexico. (3) That is a trip of almost 3,000 miles.',
    '(4) Monarchs cannot survive cold winters. (5) They fly to Mexico, where the forests stay cool but not freezing. (6) There, they cluster together on fir trees. (7) A single tree can be covered with thousands of butterflies.',
    '(8) In spring, the monarchs start flying north again. (9) They lay eggs on milkweed plants along the way. (10) It takes several generations of butterflies to complete the trip back north.'] },
  'w4-field': { title: 'Field Day', diff: 2, intro: intro('Ethan', 'story', 'ed'), paras: [
    '(1) Field day at Lakeview Elementary is my favorite day of the year. (2) This year, it was on friday, May 3.',
    '(3) My class started with the sack race. (4) I hopped as fast as I could, but I tripped near the finish line. (5) My friend Jamal helped me up and we laughed.',
    '(6) Next we played tug-of-war against Mr. Lopez\'s class. (7) Both teams pulled harder and harder. (8) Finally, our team won! (9) We was so proud of ourselves.',
    '(10) At the end of the day, everyone got a popsicle. (11) Me and Jamal agreed it was the best field day ever.'] },
  'w4-volcano': { title: 'Volcanoes', diff: 3, intro: intro('Grace', 'report', 'ed'), paras: [
    '(1) A volcano is an opening in Earth\'s surface. (2) Deep underground, rock gets so hot that it melts. (3) This melted rock is called magma.',
    '(4) When pressure builds up, magma pushes upward. (5) It bursts out of the volcano. (6) Once magma reaches the surface, they call it lava.',
    '(7) Some volcanoes erupts with a loud explosion. (8) Others ooze lava slowly. (9) Hawaii\'s Kilauea, one of the most active volcanoes in the world has been erupting on and off for many years.'] },
  'w4-letter': { title: 'A Letter to Grandma', diff: 2, intro: intro('Sam', 'letter', 'ed'), paras: [
    '(1) Dear Grandma,',
    '(2) Thank you for the book about space. (3) I have all ready read three chapters. (4) My favorite part is about the planet Saturn. (5) Did you know its rings are made of ice and rock.',
    '(6) Yesterday, my class went to the planetarium. (7) We seen the stars on a big round ceiling. (8) It felt like we was floating in space.',
    '(9) I hope you can visit soon. (10) I will show you my drawings of the planets.',
    '(11) Love, Sam'] },
  'w4-dogs': { title: 'Helper Dogs', diff: 3, intro: intro('Lucia', 'report', 'ed'), paras: [
    '(1) Some dogs have very important jobs. (2) Service dogs help people who have a disability.',
    '(3) A guide dog helps a person who cannot see. (4) The dog stops at curbs and leads the person around things in the way. (5) Other service dogs can open doors, turn on lights or picks up things that fall.',
    '(6) Training a service dog takes about two years. (7) Trainers teach the dogs to stay calm in busy places. (8) The dogs must learn to ignore food on the ground other dogs and loud noises.',
    '(9) Service dogs are not pets. (10) If you see one working, do not pet it without asking.'] }
};

const items = [
  // The Bridge Builders (revising)
  Q('bridge-1', 'w4-bridge', REV, 'W.4.5', 1, 'Which sentence does not belong in the second paragraph and should be deleted?', ['Sentence 6', 'Sentence 3', 'Sentence 4', 'Sentence 5'],
    'The second paragraph explains beam bridges.\nSentences 3, 4 and 5 describe what a beam bridge is and when it is used.\nSentence 6 is about how people feel on high bridges. It mentions bridges, but it does not tell what a beam bridge is or how it works.\nSo sentence 6 should be deleted.\nWhy? A report stays focused: every sentence in a paragraph supports its topic.'),
  Q('bridge-2', 'w4-bridge', REV, 'W.4.2, W.4.5', 2, 'Mateo wants to add a sentence to the end of the report. Which sentence best concludes it?', ['Whether they use beams, arches or cables, bridges are designed to carry heavy loads safely.', 'A bridge near my home was closed last summer, so we had to take another road for many weeks.', 'Many people cross bridges every day, and some of them stop in the middle to take a picture.', 'Arch bridges are curved, and some of the oldest bridges in the world were built in this way.'],
    'A conclusion should sum up the whole report.\nThe report explains three kinds of bridges: beam, arch and suspension.\nThe best choice names all three and links back to strength and safety from sentence 2.\nThe others are off topic, repeat one detail, or are too vague.\nWhy? A strong conclusion ties the main points together.'),
  Q('bridge-3', 'w4-bridge', REV, 'W.4.5, L.4.3', 2, 'What is the most effective way to combine sentences 11 and 12?', ['A suspension bridge hangs from thick cables that are attached to tall towers.', 'A suspension bridge hangs from thick cables, the cables are attached to tall towers.', 'A suspension bridge hangs, from thick cables attached, to tall towers.', 'Hanging from thick cables, attached to tall towers is a suspension bridge.'],
    'Sentence 12 tells more about the cables in sentence 11.\nThe word "that" can join a detail to the noun it describes: cables that are attached to towers.\nThe correct choice is one clear sentence.\nThe others make a comma splice, add commas that break up the meaning, or sound awkward.\nWhy? Joining a detail with "that" or "which" removes repeated words.'),
  Q('bridge-4', 'w4-bridge', REV, 'W.4.2, W.4.5', 2, 'Which transition word would best begin sentence 9?', ['As a result,', 'However,', 'For instance,', 'Before that,'],
    'Sentence 8 says the curve pushes the weight out to the sides.\nSentence 9 says this makes the bridge strong. That is a result of sentence 8.\n"As a result" shows cause and effect.\n"However" shows a contrast, "For instance" gives an example and "Before that" shows time.\nWhy? The right transition tells the reader how two ideas connect.'),
  Q('bridge-5', 'w4-bridge', REV, 'W.4.2, W.4.5', 3, 'Mateo wants to add this sentence: "The Golden Gate Bridge in California is a famous example." Where should it go?', ['After sentence 13', 'After sentence 2', 'After sentence 5', 'After sentence 9'],
    'The Golden Gate Bridge hangs from cables attached to tall towers, so it is a suspension bridge.\nThe paragraph about suspension bridges is sentences 11 to 13.\nThe example fits best right after sentence 13.\nPutting it in the beam or arch paragraphs would confuse the reader.\nWhy? Examples go next to the idea they show.'),
  // Tryouts (revising)
  Q('try-1', 'w4-tryout', REV, 'W.4.3, W.4.5', 2, 'What is the best way to combine sentences 6, 7 and 8?', ['She bounced the ball two times, took a deep breath and shot.', 'She bounced the ball two times she took a deep breath she shot.', 'She bounced the ball, two times took, a deep breath and shot.', 'Bouncing, breathing, shooting the ball two times.'],
    'Sentences 6, 7 and 8 are short and all have the same subject, "She".\nYou can list the three actions in one sentence: bounced, took and shot.\nUse commas between the actions and "and" before the last one.\nThe others are run-ons or have commas in the wrong places, or are not complete sentences.\nWhy? Combining choppy sentences makes the action flow.'),
  Q('try-2', 'w4-tryout', REV, 'W.4.3, L.4.3', 2, 'Which sentence could replace sentence 3 to better show how Keisha felt?', ['Her stomach fluttered, and her hands felt sweaty on the ball.', 'There were many other players in the gym on that day, too.', 'She had a feeling about the tryout, and it was a big one.', 'She was very nervous, more nervous than she usually was.'],
    'Sentence 3 tells that Keisha was nervous.\nA stronger sentence shows it with details the reader can picture.\nA fluttery stomach and sweaty hands show nerves without saying the word.\nThe other choices are vague or repeat words.\nWhy? "Show, don\'t tell" helps readers feel what a character feels.'),
  Q('try-3', 'w4-tryout', REV, 'W.4.3, W.4.5', 1, 'Which transition would best begin sentence 4?', ['Soon,', 'In addition,', 'For example,', 'On the other hand,'],
    'Sentence 3 tells how Keisha felt while waiting.\nSentence 4 tells the next thing that happened: the coach called her name.\n"Soon" shows that time passed.\nThe other transitions are used to add ideas, give examples or compare.\nWhy? Stories use time transitions to move events forward.'),
  Q('try-4', 'w4-tryout', REV, 'W.4.3, W.4.5', 2, 'Keisha wants to add a sentence after sentence 12 to show how she reacted. Which sentence is best?', ['She jumped so high that her sneakers squeaked on the floor.', 'The coach had written the list of names on a sheet of paper.', 'Basketball teams have five players on the court at one time.', 'She put her sneakers in her bag before she left the gym.'],
    'Sentence 12 tells the big news: Keisha made the team.\nA good next sentence shows her reaction.\nJumping so high her sneakers squeak shows joy.\nThe others are about the door, a fact or an earlier event.\nWhy? Ending with a character\'s reaction makes the story feel finished.'),
  Q('try-5', 'w4-tryout', REV, 'W.4.3, L.4.3', 3, 'Which word could replace "walked" in sentence 5 to show that Keisha felt unsure?', ['shuffled', 'sprinted', 'skipped', 'marched'],
    'Keisha is nervous, so she is not moving with confidence.\n"Shuffled" means walked slowly, dragging her feet.\n"Sprinted" is fast, "skipped" is happy and "marched" is confident.\nSo "shuffled" fits her feelings.\nWhy? Precise verbs show mood as well as action.'),
  // Let Us Choose Our Clothes (revising)
  Q('uni-1', 'w4-uniforms', REV, 'W.4.1, W.4.5', 1, 'Which sentence should be deleted because it does not support Henry\'s argument?', ['Sentence 10', 'Sentence 7', 'Sentence 8', 'Sentence 9'],
    'The third paragraph argues that uniforms cost families money.\nSentences 7, 8 and 9 explain the cost.\nSentence 10, "Some uniforms are blue," does not support any reason.\nSo sentence 10 should be deleted.\nWhy? In an argument, every sentence should help prove the claim.'),
  Q('uni-2', 'w4-uniforms', REV, 'W.4.1, W.4.5', 2, 'Which transition would best begin sentence 6?', ['In contrast,', 'For example,', 'Also,', 'First,'],
    'Sentences 4 and 5 show students wearing different clothes to show who they are.\nSentence 6 says uniforms make everyone look the same. That is the opposite idea.\n"In contrast" signals an opposite.\n"For example" and "Also" would add similar ideas, and "First" shows order.\nWhy? Contrast words help the reader see a difference.'),
  Q('uni-3', 'w4-uniforms', REV, 'W.4.1, W.4.5', 3, 'Henry wants to add a sentence to support sentence 11. Which sentence would help most?', ['When I am not tugging at a stiff collar, I can focus on my work.', 'Uniforms can be bought in many colors at stores in our town.', 'Many schools have a library, a gym and rules about what to wear.', 'My cousin goes to a school where the students wear blue shirts.'],
    'Sentence 11 says students learn best when they feel comfortable.\nSupport should show how comfort helps learning.\nNot tugging at a stiff collar and being able to focus is a reason that connects the two.\nThe others do not connect comfort to learning.\nWhy? Strong support explains why a reason is true.'),
  Q('uni-4', 'w4-uniforms', REV, 'W.4.1, L.4.3', 2, 'Which is the best way to revise sentence 2 to state Henry\'s claim more strongly?', ['Students should be free to choose their own clothes for school.', 'Clothes are things.', 'Maybe students could sometimes choose clothes, I guess.', 'Some people wear clothes.'],
    'The claim is the main opinion of the essay.\nA strong claim is clear and sure of itself.\n"Students should be free to choose their own clothes for school" says exactly what Henry wants.\nThe others are vague or unsure ("I guess").\nWhy? A clear claim tells the reader exactly what you will prove.'),
  Q('uni-5', 'w4-uniforms', REV, 'W.4.1, W.4.5', 2, 'What is the best way to combine sentences 8 and 9?', ['Parents have to buy special clothes, but kids still need regular clothes for weekends.', 'Parents have to buy special clothes kids still need regular clothes.', 'Parents have to buy, special clothes for weekends kids.', 'Special clothes, regular clothes, weekends.'],
    'Sentence 8 and sentence 9 together show the extra cost: two sets of clothes.\n"But" joins them and shows that buying uniforms does not replace other clothes.\nA comma goes before "but" when it joins two sentences.\nThe other choices are run-ons or not complete.\nWhy? Combining with the right joining word makes the reason clearer.'),
  // The Monarch's Long Trip (revising)
  Q('mon-1', 'w4-monarch', REV, 'W.4.2, W.4.5', 2, 'Which sentence would be the best introduction to add before sentence 1?', ['Some of the most amazing travelers on Earth weigh less than a paper clip.', 'I once saw a butterfly in our garden, and it was sitting on a red flower.', 'Butterflies are insects, and every insect has six legs and three body parts.', 'Mexico is a country that many people like to visit when it is cold at home.'],
    'A good introduction grabs the reader and connects to the topic.\nThe report is about the long trip monarch butterflies take.\nCalling tiny butterflies "amazing travelers" makes the reader curious about the trip.\nThe others are plain facts or about the writer.\nWhy? A hook makes people want to keep reading.'),
  Q('mon-2', 'w4-monarch', REV, 'W.4.2, W.4.5', 2, 'Which transition would best begin sentence 5?', ['For this reason,', 'Instead of that,', 'Once upon a time,', 'In conclusion,'],
    'Sentence 4 says monarchs cannot survive cold winters.\nSentence 5 tells what they do because of that: fly to Mexico.\n"For this reason" shows that sentence 4 is the cause.\nThe other transitions do not show a cause.\nWhy? Cause-and-effect transitions explain why things happen.'),
  Q('mon-3', 'w4-monarch', REV, 'W.4.2, W.4.5', 3, 'Priya wants to add this detail: "Each new butterfly finds its way even though it has never made the trip before." Where should it go?', ['After sentence 10', 'After sentence 1', 'After sentence 4', 'After sentence 6'],
    'The detail talks about new butterflies finding the way.\nSentence 10 says it takes several generations to finish the trip, so new butterflies are part of the trip.\nThe detail explains why that is surprising, so it fits right after sentence 10.\nWhy? Place a detail right after the sentence it explains.'),
  Q('mon-4', 'w4-monarch', REV, 'W.4.2, L.4.3', 2, 'Which word in sentence 6 could be explained to help readers understand it better?', ['cluster', 'there', 'together', 'trees'],
    '"Cluster" may be new to many readers.\nIt means to gather closely in a group.\nThe writer could add "(gather in tight groups)" after it.\nThe other words are common words most readers know.\nWhy? Explaining a key word helps every reader follow a report.'),
  Q('mon-5', 'w4-monarch', REV, 'W.4.2, W.4.5', 1, 'Which sentence tells the main idea of the first paragraph?', ['Sentence 1', 'Sentence 2', 'Sentence 3', 'Sentence 4'],
    'The first paragraph is sentences 1 to 3.\nSentence 1 says monarchs fly south every fall.\nSentences 2 and 3 give details: from Canada to Mexico, almost 3,000 miles.\nSo sentence 1 is the main idea.\nWhy? Details support the main idea, and the main idea is often first.'),
  // Field Day (editing)
  Q('field-1', 'w4-field', ED, 'L.4.2a', 1, 'What change should be made in sentence 2?', ['Change "friday" to "Friday"', 'Change "May" to "may"', 'Delete the comma after "year"', 'Make no change'],
    'Days of the week are proper nouns.\nProper nouns begin with a capital letter, so "friday" should be "Friday".\n"May" is a month, so it stays capitalized, and the comma after "This year" is correct.\nWhy? Names of days and months always start with a capital.'),
  Q('field-2', 'w4-field', ED, 'L.4.1', 2, 'What change should be made in sentence 9?', ['Change "was" to "were"', 'Change "proud" to "prouder"', 'Change "ourselves" to "ourself"', 'Make no change'],
    'The subject is "We", which is plural.\nWith "we", use "were", not "was": we were.\nSo the sentence should say "We were so proud of ourselves."\n"Ourselves" is correct for "we".\nWhy? The verb must agree with the subject.'),
  Q('field-3', 'w4-field', ED, 'L.4.1', 2, 'What change should be made in sentence 11?', ['Change "Me and Jamal" to "Jamal and I"', 'Change "agreed" to "agree"', 'Change "best" to "better"', 'Make no change'],
    'The subject is "Me and Jamal".\nTest it: "Me agreed" is wrong, "I agreed" is right.\nAlso, it is polite to name the other person first.\nSo it should be "Jamal and I agreed".\nWhy? Use "I" for a subject, and put yourself last.'),
  Q('field-4', 'w4-field', ED, 'L.4.2c', 3, 'What change should be made in sentence 5?', ['Insert a comma after "up"', 'Change "helped" to "help"', 'Change "we" to "us"', 'Make no change'],
    'Sentence 5 joins two complete sentences with "and": "My friend Jamal helped me up" and "we laughed".\nWhen "and" joins two complete sentences, a comma goes before it.\nSo insert a comma after "up".\nWhy? The comma shows the reader where one complete idea ends.'),
  Q('field-5', 'w4-field', ED, 'L.4.2', 1, 'What change, if any, should be made in sentence 6?', ['Make no change', 'Change "Lopez\'s" to "Lopezs"', 'Change "played" to "plays"', 'Insert a comma after "tug-of-war"'],
    'Sentence 6: "Next we played tug-of-war against Mr. Lopez\'s class."\nThe class belongs to Mr. Lopez, so the apostrophe-s is correct.\n"Played" is past tense like the rest of the story, and no comma is needed.\nSo make no change.\nWhy? Apostrophes show ownership.'),
  // Volcanoes (editing)
  Q('vol-1', 'w4-volcano', ED, 'L.4.1', 2, 'What change should be made in sentence 7?', ['Change "erupts" to "erupt"', 'Change "loud" to "loudly"', 'Change "volcanoes" to "volcanos"', 'Make no change'],
    'The subject is "Some volcanoes", which is plural.\nPlural subjects use a verb without -s: volcanoes erupt.\nSo "erupts" should be "erupt".\n"Volcanoes" is spelled correctly.\nWhy? Subject and verb must agree in number.'),
  Q('vol-2', 'w4-volcano', ED, 'L.4.2', 3, 'What change should be made in sentence 9?', ['Insert a comma after "world"', 'Delete the comma after "Kilauea"', 'Change "Hawaii\'s" to "Hawaiis"', 'Make no change'],
    'The phrase "one of the most active volcanoes in the world" describes Kilauea.\nA describing phrase in the middle of a sentence needs commas on both sides.\nThere is a comma after "Kilauea" but not after "world".\nSo insert a comma after "world".\nWhy? Commas around an extra phrase show where it starts and ends.'),
  Q('vol-3', 'w4-volcano', ED, 'L.4.1', 3, 'What is the best way to revise sentence 6?', ['Once magma reaches the surface, it is called lava.', 'Once magma reaches the surface, they is called lava.', 'Once magma reaches the surface they call lava it.', 'Once magma reaching the surface, called lava.'],
    'In sentence 6, "they" does not clearly name anyone.\nThe sentence is really about what magma is called.\n"Once magma reaches the surface, it is called lava" is clear and correct.\nThe other choices have wrong verbs or are not complete sentences.\nWhy? A pronoun should clearly point to a noun.'),
  Q('vol-4', 'w4-volcano', ED, 'L.4.1f', 2, 'What is the best way to combine sentences 4 and 5?', ['When pressure builds up, magma pushes upward and bursts out of the volcano.', 'When pressure builds up, magma pushes upward, it bursts out.', 'Pressure builds up magma pushes upward bursts out.', 'Bursting out of the volcano when pressure.'],
    'Both sentences tell what magma does.\nUse "and" to join the two actions: pushes upward and bursts out.\nThe correct choice is one complete sentence.\nThe others are a comma splice, a run-on and a fragment.\nWhy? Combining related actions avoids repeating the subject.'),
  Q('vol-5', 'w4-volcano', ED, 'L.4.2', 1, 'What change, if any, should be made in sentence 1?', ['Make no change', 'Change "Earth\'s" to "Earths"', 'Change "an" to "a"', 'Change "surface" to "surfaces"'],
    'Sentence 1: "A volcano is an opening in Earth\'s surface."\nThe surface belongs to Earth, so "Earth\'s" is correct.\n"An" is correct before "opening" because it starts with a vowel sound.\nSo make no change.\nWhy? Check each change carefully; sometimes the sentence is fine.'),
  // A Letter to Grandma (editing)
  Q('let-1', 'w4-letter', ED, 'L.4.1g', 2, 'What change should be made in sentence 3?', ['Change "all ready" to "already"', 'Change "read" to "readed"', 'Change "chapters" to "chapter"', 'Make no change'],
    '"All ready" means completely ready. "Already" means before now.\nSam means he has read three chapters before now.\nSo "all ready" should be "already".\n"Read" is the correct past tense.\nWhy? Some word pairs sound alike but mean different things.'),
  Q('let-2', 'w4-letter', ED, 'L.4.2', 1, 'What change should be made in sentence 5?', ['Change the period to a question mark', 'Change "its" to "it\'s"', 'Change "rings" to "ring\'s"', 'Make no change'],
    'Sentence 5 begins with "Did you know", so it asks a question.\nA question ends with a question mark.\n"Its rings" means the rings belong to Saturn, so "its" is correct.\nSo change the period to a question mark.\nWhy? End marks tell the reader how a sentence sounds.'),
  Q('let-3', 'w4-letter', ED, 'L.4.1', 2, 'What change should be made in sentence 7?', ['Change "seen" to "saw"', 'Change "stars" to "star"', 'Change "round" to "around"', 'Make no change'],
    '"Seen" needs a helper verb like "have" (we have seen).\nWithout a helper, the past tense is "saw".\nSo it should say "We saw the stars".\nWhy? Irregular verbs have different forms: see, saw, have seen.'),
  Q('let-4', 'w4-letter', ED, 'L.4.1', 2, 'What change should be made in sentence 8?', ['Change "was" to "were"', 'Change "felt" to "feeled"', 'Change "floating" to "floated"', 'Make no change'],
    'In sentence 8, the subject of "was floating" is "we".\nWith "we", use "were": we were floating.\nSo change "was" to "were".\nWhy? "We" always goes with "were", never "was".'),
  Q('let-5', 'w4-letter', ED, 'L.4.2', 1, 'What change, if any, should be made in sentence 11?', ['Make no change', 'Change "Love" to "love"', 'Delete the comma after "Love"', 'Change "Sam" to "sam"'],
    'Sentence 11 is the closing of a letter: "Love, Sam".\nThe first word of a closing is capitalized and followed by a comma.\nNames are always capitalized.\nSo make no change.\nWhy? Letters have a set format for the greeting and closing.'),
  // Helper Dogs (editing)
  Q('dog-1', 'w4-dogs', ED, 'L.4.1', 2, 'What change should be made in sentence 5?', ['Change "picks" to "pick"', 'Change "open" to "opens"', 'Change "lights" to "light"', 'Make no change'],
    'Sentence 5 lists three things dogs can do: open, turn on and pick up.\nAll three verbs follow "can", so they should match: can open, turn on or pick up.\n"Picks" does not match.\nSo change "picks" to "pick".\nWhy? Verbs in a list should all be in the same form.'),
  Q('dog-2', 'w4-dogs', ED, 'L.4.2', 3, 'What change should be made in sentence 8?', ['Insert a comma after "ground"', 'Insert a comma after "noises"', 'Change "ignore" to "ignores"', 'Make no change'],
    'Sentence 8 lists three things dogs must ignore: food on the ground, other dogs and loud noises.\nA comma goes after each item in a list before the last one.\nThe comma after "ground" is missing.\nSo insert a comma after "ground".\nWhy? Without the comma, "food on the ground other dogs" runs together.'),
  Q('dog-3', 'w4-dogs', ED, 'L.4.1', 2, 'Which word in sentence 4 is a preposition?', ['around', 'stops', 'person', 'leads'],
    'A preposition shows where something is or how things are related, like in, on, around, under.\n"Around things" tells where the dog leads the person.\n"Stops" and "leads" are verbs, and "person" is a noun.\nSo "around" is the preposition.\nWhy? Knowing parts of speech helps you build clear sentences.'),
  Q('dog-4', 'w4-dogs', REV, 'W.4.5', 2, 'Lucia wants to add a sentence after sentence 2. Which sentence best fits?', ['These dogs are trained to do tasks their owners cannot easily do alone.', 'My neighbor\'s dog likes to chase balls and sleeps on the porch at night.', 'Many families have dogs, and some families have two or even three.', 'Dogs have a very good sense of smell and can hear better than people.'],
    'Sentence 2 says service dogs help people with a disability.\nThe next sentence should explain more about that help.\nSaying they do tasks their owners cannot easily do alone explains it.\nThe others are off topic.\nWhy? A new sentence should build on the one before it.'),
  Q('dog-5', 'w4-dogs', ED, 'L.4.2', 1, 'What change, if any, should be made in sentence 10?', ['Make no change', 'Delete the comma after "working"', 'Change "do not" to "dont"', 'Change "it" to "them"'],
    'Sentence 10: "If you see one working, do not pet it without asking."\nThe comma after the "if" part is correct.\n"It" matches "one" (one dog).\nSo make no change.\nWhy? A comma goes after an opening "if" part of a sentence.')
];

const W = (id, src, stem, plan, rubric, model, cc = 'W.4.2') => ({ id: 'w4-' + id, cat: 'write', type: 'write', diff: 2, align: { TEKS: '4.12(B)', CCSS: cc }, psg: src, stem, plan, rubric, model, len: 'Try to write at least 4 paragraphs.' });
const src = {
  'w4-src-water': { title: 'Where Does Our Water Go?', diff: 2, intro: 'Read this article. Then you will write about it.', paras: [
    'The water you drink today may once have been part of an ocean, a cloud or even a glacier. Earth\'s water moves in a never-ending path called the water cycle.',
    'The sun heats water in oceans, lakes and rivers. Some of the water turns into a gas called water vapor and rises into the air. This step is called evaporation.',
    'High in the sky, the air is cooler. The water vapor cools and turns back into tiny drops of water that form clouds. This is condensation.',
    'When the drops in a cloud join together and get heavy, they fall as rain, snow, sleet or hail. This is precipitation. The water collects in oceans, lakes, rivers and underground, and the cycle begins again.'] },
  'w4-src-screens': { title: 'Screen Time for Kids', diff: 3, intro: 'Read this article. Then you will write about it.', paras: [
    'Many kids spend hours each day looking at screens, such as tablets, phones and TVs. Families often wonder how much screen time is too much.',
    'Screens can be useful. Kids can video-chat with relatives far away, watch science shows and practice math with learning games. Some families say screens help them stay connected.',
    'However, doctors warn that too much screen time can cause problems. Looking at screens late at night can make it harder to fall asleep. Hours of sitting can mean less time for running, biking and playing outside.',
    'Some families make rules, such as no screens at dinner or a set time each day. Others let kids earn screen time by reading or doing chores.'] },
  'w4-src-gardens': { title: 'Rooftop Gardens', diff: 3, intro: 'Read this article. Then you will write about it.', paras: [
    'In big cities, there is not much open land. Some people have found a new place to grow plants: the roof.',
    'A rooftop garden can grow vegetables, flowers and even small trees. Plants on a roof soak up rainwater, so less water rushes into city streets during storms.',
    'Rooftop gardens also help keep buildings cool. The plants block the hot sun from heating the roof, so people inside need less air conditioning.',
    'Building a rooftop garden is not simple. The roof must be strong enough to hold heavy, wet soil. Gardeners need a safe way to carry water and tools up to the roof.'] }
};
items.push(
  W('ecr-water', 'w4-src-water', 'Write an essay that explains the steps of the water cycle. Use details from "Where Does Our Water Go?" to support your answer.',
    ['Plan: Name the steps in order.', 'Explain what happens in each step and why.', 'Use the science words from the article.', 'End by explaining why it is called a cycle.'],
    ['Has an introduction that states what the essay will explain', 'Explains evaporation, condensation and precipitation in order', 'Uses details and science words from the article, in the child\'s own words', 'Uses transitions (first, next, then, finally)', 'Has a conclusion', 'Uses complete sentences and mostly correct capitals, punctuation and spelling'],
    'Water on Earth moves in a path that never ends. This path is called the water cycle, and it has three main steps.\n\nFirst, the sun heats water in oceans, lakes and rivers. Some of it turns into a gas called water vapor and rises into the air. This is evaporation.\n\nNext, high in the sky where the air is cooler, the vapor cools and turns back into tiny drops. The drops form clouds. This step is condensation.\n\nThen, when the drops join and get heavy, they fall as rain, snow, sleet or hail. This is precipitation. The water collects in oceans and lakes, and the sun heats it again.\n\nThe water cycle is called a cycle because it repeats over and over. The water you drink today may have been in a cloud long ago.'),
  W('ecr-screens', 'w4-src-screens', 'Should families set limits on how much screen time kids have each day? Write an essay that states your opinion. Use reasons from "Screen Time for Kids" to support it.',
    ['Plan: State your opinion in the first paragraph.', 'Give two reasons from the article, each in its own paragraph.', 'Explain how each reason supports your opinion.', 'End by restating your opinion.'],
    ['States a clear opinion in the introduction', 'Gives at least two reasons supported by facts from the article', 'Explains how each reason supports the opinion', 'Uses linking words (because, for example, also, however)', 'Has a conclusion that restates the opinion', 'Uses complete sentences and mostly correct conventions'],
    'I think families should set limits on screen time.\n\nOne reason is sleep. The article says looking at screens late at night can make it harder to fall asleep. Kids need sleep to learn and feel good.\n\nAnother reason is exercise. Hours of sitting in front of a screen means less time running, biking and playing outside, which keeps bodies healthy.\n\nScreens can be useful for video-chatting with family or learning games, so I do not think they should be banned. But a simple rule, like no screens at dinner, helps kids get the best of both. That is why families should set limits.',
    'W.4.1'),
  W('ecr-gardens', 'w4-src-gardens', 'Write an essay that explains how rooftop gardens help cities and what makes them hard to build. Use details from "Rooftop Gardens".',
    ['Plan: Introduce what a rooftop garden is.', 'Explain the benefits with details from the article.', 'Explain the challenges.', 'End with a conclusion.'],
    ['Introduces the topic clearly', 'Explains at least two benefits (rainwater, cooling) with details', 'Explains at least one challenge (heavy soil, carrying water and tools)', 'Organizes ideas in paragraphs with transitions', 'Has a conclusion', 'Uses complete sentences and mostly correct conventions'],
    'In big cities there is little open land, so some people grow gardens on roofs.\n\nRooftop gardens help cities in two ways. First, the plants soak up rainwater, so less water rushes into the streets during storms. Second, the plants block the hot sun, which keeps buildings cooler and means people use less air conditioning.\n\nHowever, rooftop gardens are hard to build. The roof must be strong enough to hold heavy, wet soil. Gardeners also need a safe way to carry water and tools up high.\n\nEven though they take work, rooftop gardens turn empty roofs into useful green spaces.')
);

put('W-R4', { ...passages, ...src }, items);
}
