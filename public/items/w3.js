/* Grade 3 writing: revising and editing drafts, plus written-response prompts with a short source text.
   Shared writing pool 'W-R3' (used by state tests that test writing, such as Texas STAAR RLA).
   Every draft, question and prompt is Owlmark's own; the drafts are written like a student's first try,
   with sentence numbers in parentheses. Revising questions: combining sentences, adding or removing
   details, transitions, word choice, conclusions. Editing questions: capitals, punctuation, spelling,
   verbs, pronouns, complete sentences. Correct choice first (shuffled with a fixed seed when loaded). */
{
const { put } = window.OWL_STATE.lib;
const Q = (id, psg, code, cc, diff, stem, choices, why) => ({ id: 'w3-' + id, cat: 'write', type: 'mc', diff, align: { TEKS: code, CCSS: cc }, psg, stem, choices, answer: 0, why });
const REV = '3.11(C)', ED = '3.11(D)';
const intro = (who, what, job) => `${who} wrote this ${what}. ${job === 'rev' ? `${who} wants to make it better. Read the draft and answer the questions about how to revise it.` : `It has some mistakes. Read the draft and answer the questions about how to fix them.`}`;

const passages = {
  'w3-garden': { title: 'Our Class Garden', diff: 1, intro: intro('Kayla', 'story about her class', 'rev'), paras: [
    '(1) Last spring, our class planted a garden behind the school. (2) We wanted to grow vegetables for the cafeteria. (3) First, we pulled weeds out of the dirt. (4) Then we planted seeds in long rows.',
    '(5) Every morning, two students watered the garden. (6) Some days it rained. (7) On those days we did not need to water. (8) The tomato plants grew the fastest. (9) My favorite color is green.',
    '(10) In June, we picked our vegetables. (11) The cafeteria cooks made a salad with our lettuce and tomatoes. (12) Everyone at lunch said it was the best salad they ever ate.'] },
  'w3-owls': { title: 'Night Hunters', diff: 2, intro: intro('Marcus', 'report about owls', 'rev'), paras: [
    '(1) Owls are birds that hunt at night. (2) They have special body parts that help them find food in the dark.',
    '(3) An owl has very big eyes. (4) Its eyes help it see when there is not much light. (5) An owl cannot move its eyes from side to side. (6) It turns its whole head instead.',
    '(7) Owls also have amazing ears. (8) They can hear a mouse moving under leaves. (9) Some owls have one ear higher than the other. (10) This helps them tell exactly where a sound is coming from.',
    '(11) Owls fly without making much noise. (12) Their feathers have soft edges. (13) Mice do not hear them coming. (14) That is my report about owls.'] },
  'w3-library': { title: 'A Trip to the Library', diff: 2, intro: intro('Sofia', 'story', 'rev'), paras: [
    '(1) On Saturday, Grandpa took me to the library. (2) I wanted to find a book about sharks. (3) The library was big and quiet.',
    '(4) I did not know where the shark books were. (5) I asked the librarian. (6) She had curly gray hair. (7) She walked me to a shelf in the back. (8) There were ten books about sharks!',
    '(9) I picked a book with a hammerhead shark on the cover. (10) Grandpa showed me how to use my new library card. (11) Then we went home.'] },
  'w3-recess': { title: 'More Time for Recess', diff: 3, intro: intro('Devon', 'letter to his principal', 'rev'), paras: [
    '(1) Dear Ms. Alvarez,',
    '(2) I think our school should have a longer recess. (3) Right now, recess is only fifteen minutes. (4) That is not enough time.',
    '(5) Playing outside is good for our bodies. (6) Running and jumping make our hearts strong. (7) Recess also helps our brains. (8) After we play, it is easier to sit still and listen. (9) Our school got new lunch tables last year.',
    '(10) A longer recess would help everyone. (11) Please think about adding ten more minutes.',
    '(12) Sincerely, Devon'] },
  'w3-pancakes': { title: 'How to Make Pancakes', diff: 1, intro: intro('Liam', 'how-to paper', 'ed'), paras: [
    '(1) Pancakes are easy to make with a grown-up. (2) first, mix flour, milk, and one egg in a big bowl. (3) Stir it until the batter is smooth.',
    '(4) Next, your grown-up will heat a pan on the stove. (5) Pour a little batter into the pan. (6) When you see bubbles, it is time to flip it.',
    '(7) Cook the other side for one minit. (8) Then put the pancake on a plate. (9) My sister and me like them with strawberrys on top.'] },
  'w3-rain': { title: 'The Rainy Day', diff: 2, intro: intro('Ava', 'story', 'ed'), paras: [
    '(1) It was raining hard on tuesday. (2) Ava and her brother could not play outside. (3) "What can we do?" Ava asked.',
    '(4) Her brother had an idea. (5) They builded a fort out of blankets and chairs. (6) Inside the fort, they read books with a flashlight.',
    '(7) Mom brought them a snack of apples cheese, and crackers. (8) The fort felt cozy and warm. (9) Ava said, "This is the best rainy day ever"'] },
  'w3-turtles': { title: 'Sea Turtles', diff: 2, intro: intro('Noah', 'report', 'ed'), paras: [
    '(1) Sea turtles live in oceans all around the world. (2) They can swim for very long distances.',
    '(3) A mother sea turtle crawls onto a beach to lay her eggs. (4) She digs a hole in the sand. (5) Then she lays about one hundred eggs and covers it up.',
    '(6) After about two months, the baby turtles hatches. (7) They crawl to the water as fast as they can. (8) Their is a lot of danger on the way. (9) Birds and crabs try to catch them.'] },
  'w3-move': { title: 'Moving Day', diff: 3, intro: intro('Jada', 'story', 'ed'), paras: [
    '(1) My family moved to Austin, Texas, last summer. (2) I was sad to leave my old friends.',
    '(3) On the first day at my new school, I sat alone at lunch. (4) Then a girl named Rosa sat down next to me. (5) She asked if I liked to draw. (6) I said yes. (7) We drawed pictures of horses together.',
    '(8) Now Rosa and I are best friends. (9) We walks to school together every day. (10) Moving was hard, but I am happy here now.'] }
};

const items = [
  // Our Class Garden (revising)
  Q('garden-1', 'w3-garden', REV, 'W.3.5, L.3.1', 2, 'What is the best way to combine sentences 6 and 7?', ['On days when it rained, we did not need to water.', 'Some days it rained, on those days we did not need to water.', 'Some days it rained and on those days.', 'It rained some days, we did not, need to water.'],
    'Read sentences 6 and 7. They are about the same thing: rainy days.\nA good combined sentence keeps both ideas and is one complete sentence.\n"On days when it rained, we did not need to water." has both ideas and the comma is in the right place.\nThe other choices join two sentences with only a comma, leave out an idea, or put commas in wrong places.\nWhy combine? Joining short, choppy sentences makes writing smoother to read.'),
  Q('garden-2', 'w3-garden', REV, 'W.3.5', 1, 'Which sentence does NOT belong in the second paragraph and should be taken out?', ['Sentence 9', 'Sentence 5', 'Sentence 6', 'Sentence 8'],
    'The second paragraph tells how the class took care of the garden.\nSentences 5, 6 and 8 are about watering and the plants growing.\nSentence 9, "My favorite color is green," is not about the garden at all.\nSo sentence 9 should be taken out.\nWhy? Every sentence in a paragraph should help tell about the same main idea.'),
  Q('garden-3', 'w3-garden', REV, 'W.3.5, W.3.3', 2, 'Kayla wants to add a sentence after sentence 4 to give more detail about planting. Which sentence fits best?', ['We put a small sign at the end of each row so we would remember what we planted.', 'Some of my friends like to play soccer at recess.', 'The cafeteria is next to the gym.', 'Vegetables are sold at the grocery store.'],
    'Sentence 4 says they planted seeds in long rows.\nThe new sentence should tell more about planting.\nPutting a sign at the end of each row is a planting detail.\nThe other sentences are about soccer, the cafeteria or the store.\nWhy? Added details must fit right where they go and support the topic.'),
  Q('garden-4', 'w3-garden', REV, 'W.3.5, L.3.3', 2, 'Which word could replace "grew" in sentence 8 to show that the tomato plants grew very quickly?', ['shot up', 'stayed', 'wilted', 'leaned'],
    'Kayla wants to show the plants grew fast.\n"Shot up" means grew up very quickly, like something shooting into the air.\n"Stayed" means did not change. "Wilted" means drooped. "Leaned" means tipped to the side.\nSo "shot up" is the best choice.\nWhy? Exact, lively words help the reader picture what happened.'),
  Q('garden-5', 'w3-garden', REV, 'W.3.3, W.3.5', 3, 'Kayla wants to add a sentence after sentence 12 to end her story. Which sentence is the best ending?', ['Our garden showed us that hard work can grow something everyone enjoys.', 'Tomatoes are red.', 'Next, we pulled weeds.', 'The school has a big playground.'],
    'A good ending wraps up the story and tells what it meant.\nThe class worked hard all spring and shared their food.\n"Our garden showed us that hard work can grow something everyone enjoys" sums up the whole story.\nThe other choices are small facts or go back to the middle of the story.\nWhy? A strong conclusion leaves the reader with the big idea.'),
  // Night Hunters (revising)
  Q('owls-1', 'w3-owls', REV, 'W.3.2, W.3.5', 2, 'Which sentence should replace sentence 14 to give the report a stronger ending?', ['Big eyes, sharp ears and quiet feathers make owls excellent night hunters.', 'Owls are birds.', 'I saw a movie about a dog.', 'Owls are really, really cool.'],
    'Sentence 14, "That is my report about owls," only says the report is over. It does not sum anything up.\nThe report is about body parts that help owls hunt at night.\nThe best ending names those parts: eyes, ears and feathers.\nSo "Big eyes, sharp ears and quiet feathers make owls excellent night hunters" is best.\nWhy? A conclusion should remind the reader of the main points.'),
  Q('owls-2', 'w3-owls', REV, 'W.3.5, L.3.1', 2, 'What is the best way to combine sentences 12 and 13?', ['Their feathers have soft edges, so mice do not hear them coming.', 'Their feathers have soft edges, mice do not hear them coming.', 'Their feathers have soft edges mice.', 'Soft edges, mice do not hear.'],
    'Sentence 12 gives a reason. Sentence 13 tells what happens because of it.\nThe word "so" connects a reason to a result.\n"Their feathers have soft edges, so mice do not hear them coming." is one complete sentence with a comma before "so".\nThe other choices are run-ons or not complete sentences.\nWhy? "So" shows cause and effect clearly.'),
  Q('owls-3', 'w3-owls', REV, 'W.3.2, W.3.5', 2, 'Marcus wants to add a transition word to the beginning of sentence 6. Which is best?', ['Instead,', 'First,', 'In the end,', 'For example,'],
    'Sentence 5 says an owl cannot move its eyes.\nSentence 6 tells what it does in place of that: it turns its head.\n"Instead" means in place of something else.\nSo "Instead, it turns its whole head" makes sense. The other words do not fit that meaning.\nWhy? Transitions show how two ideas connect.'),
  Q('owls-4', 'w3-owls', REV, 'W.3.2, W.3.5', 3, 'Marcus wants to add this fact: "Owls swallow small animals whole." Where does it fit best?', ['It does not fit; the report is about how owls find and catch food.', 'After sentence 1', 'After sentence 9', 'After sentence 12'],
    'Read each paragraph: eyes, ears, then quiet flying. Each one tells how owls find or catch food in the dark.\nSwallowing food whole is about eating, not finding or catching.\nPutting it in any of those spots would break up a paragraph.\nSo it does not fit this report.\nWhy? A writer leaves out facts, even true ones, that do not support the topic.'),
  Q('owls-5', 'w3-owls', REV, 'W.3.2, W.3.5', 1, 'Which sentence best tells the main idea of the whole report?', ['Sentence 2', 'Sentence 4', 'Sentence 8', 'Sentence 12'],
    'The main idea is what the whole report is mostly about.\nSentence 2 says owls have special body parts that help them find food in the dark.\nEvery paragraph after that tells about one of those body parts.\nSentences 4, 8 and 12 are details.\nWhy? The main idea sentence usually comes in the first paragraph.'),
  // A Trip to the Library (revising)
  Q('lib-1', 'w3-library', REV, 'W.3.3, W.3.5', 1, 'Which sentence should be taken out because it does not help tell the story?', ['Sentence 6', 'Sentence 5', 'Sentence 7', 'Sentence 8'],
    'The second paragraph tells how Sofia found the shark books.\nSentence 6 tells what the librarian\'s hair looked like. It does not help her find the books.\nSentences 5, 7 and 8 move the story forward.\nSo sentence 6 can be taken out.\nWhy? Details should help the reader follow the story.'),
  Q('lib-2', 'w3-library', REV, 'W.3.3, W.3.5', 2, 'Which sentence could be added after sentence 11 to tell how Sofia felt at the end?', ['I could not wait to start reading my shark book.', 'Grandpa drives a blue truck.', 'The library opens at nine.', 'I asked the librarian.'],
    'The story ends with going home.\nA good ending can show the character\'s feelings.\n"I could not wait to start reading my shark book" shows Sofia is excited.\nThe other sentences are facts or repeat the middle of the story.\nWhy? Telling feelings at the end helps the reader understand what the trip meant.'),
  Q('lib-3', 'w3-library', REV, 'W.3.5, L.3.1', 2, 'What is the best way to combine sentences 4 and 5?', ['I did not know where the shark books were, so I asked the librarian.', 'I did not know where the shark books were I asked the librarian.', 'I did not know, the librarian, where the shark books were.', 'Where the shark books were asked the librarian.'],
    'Sentence 4 tells a problem. Sentence 5 tells what Sofia did about it.\n"So" connects a problem to an action.\nThe correct choice has a comma before "so" and is one complete sentence.\nOne choice is a run-on, and the others mix up the meaning.\nWhy? Combining with "so" shows why Sofia asked.'),
  Q('lib-4', 'w3-library', REV, 'W.3.3, L.3.3', 2, 'Which is the best way to revise sentence 3 to help the reader picture the library?', ['The library had tall shelves and was so quiet I could hear pages turning.', 'The library was a library.', 'The library was nice.', 'We were at the library.'],
    'Sentence 3 says the library was big and quiet.\nA better sentence shows those things with details you can see and hear.\nTall shelves show it is big. Hearing pages turn shows it is quiet.\nThe other choices are plain or say less.\nWhy? Sensory details help the reader see and hear the place.'),
  Q('lib-5', 'w3-library', REV, 'W.3.3, W.3.5', 3, 'Sofia wants to begin sentence 10 with a time-order word. Which one is best?', ['Before we left,', 'Long ago,', 'Last year,', 'In the morning before Saturday,'],
    'Sentence 9 tells that she picked a book. Sentence 11 tells that they went home.\nSentence 10 happens between those, right before leaving.\n"Before we left" shows that order.\nThe other choices point to the wrong time.\nWhy? Time-order words help the reader follow the events.'),
  // More Time for Recess (revising)
  Q('rec-1', 'w3-recess', REV, 'W.3.1, W.3.5', 1, 'Which sentence does NOT support Devon\'s opinion and should be taken out?', ['Sentence 9', 'Sentence 5', 'Sentence 7', 'Sentence 8'],
    'Devon\'s opinion is that recess should be longer.\nSentences 5, 7 and 8 give reasons: recess helps bodies and brains.\nSentence 9 is about the new lunch tables. It is about school, but it does not give a reason for a longer recess.\nSo sentence 9 should be taken out.\nWhy? In an opinion letter, every sentence should support the opinion.'),
  Q('rec-2', 'w3-recess', REV, 'W.3.1, W.3.5', 2, 'Devon wants to add a fact to support sentence 8. Which sentence would help most?', ['My teacher says our class pays better attention after we play outside.', 'Our school has a red slide.', 'I like math class.', 'Fifteen is an odd number.'],
    'Sentence 8 says that after playing, it is easier to sit still and listen.\nA supporting detail should give proof of that.\nA teacher noticing better attention after recess is proof.\nThe other sentences do not support the idea.\nWhy? Facts and examples make an opinion stronger.'),
  Q('rec-3', 'w3-recess', REV, 'W.3.1, W.3.5', 2, 'Which transition would best begin sentence 7?', ['Also,', 'But,', 'First,', 'Finally, at the end,'],
    'Sentence 5 and 6 give one reason: recess helps our bodies.\nSentence 7 adds a second reason: recess helps our brains.\n"Also" adds another idea of the same kind.\n"But" would show the opposite, and "First" would be the wrong order.\nWhy? Transitions like "also" link reasons together.'),
  Q('rec-4', 'w3-recess', REV, 'W.3.1, L.3.3', 3, 'Which revision of sentence 4 states the problem most clearly?', ['Fifteen minutes is not enough time to play a whole game.', 'That is not enough.', 'It is time.', 'Recess is outside.'],
    'Sentence 4 says "That is not enough time," but "that" is vague.\nA clearer sentence names the time and tells why it is a problem.\n"Fifteen minutes is not enough time to play a whole game" does both.\nThe other choices are vague or do not tell the problem.\nWhy? Clear, specific sentences make an argument easier to agree with.'),
  Q('rec-5', 'w3-recess', REV, 'W.3.1, W.3.5', 2, 'What is the purpose of sentence 11?', ['To ask the principal to do something', 'To tell a funny story', 'To describe the playground', 'To give a new reason'],
    'Sentence 11 says "Please think about adding ten more minutes."\nThe word "please" asks for something.\nDevon is asking the principal to take action.\nIt is not a story, a description or a new reason.\nWhy? Opinion letters often end by asking the reader to act.'),
  // How to Make Pancakes (editing)
  Q('pan-1', 'w3-pancakes', ED, 'L.3.2a', 1, 'What change should be made in sentence 2?', ['Change "first" to "First"', 'Change "mix" to "mixes"', 'Change "bowl" to "Bowl"', 'Make no change'],
    'Look at the beginning of sentence 2: "first, mix flour..."\nEvery sentence begins with a capital letter.\nSo "first" should be "First".\n"Bowl" is a common noun and stays lowercase.\nWhy? A capital letter shows the reader where a new sentence starts.'),
  Q('pan-2', 'w3-pancakes', ED, 'L.3.2g', 2, 'What change should be made in sentence 9?', ['Change "strawberrys" to "strawberries"', 'Change "like" to "likes"', 'Change "top" to "tops"', 'Make no change'],
    'Find the word that is spelled wrong: "strawberrys".\nFor a word ending in a consonant + y, change the y to i and add -es.\nstrawberry → strawberries.\nThe other changes would make the sentence wrong.\nWhy? Following spelling rules makes writing easy to read.'),
  Q('pan-3', 'w3-pancakes', ED, 'L.3.1', 3, 'Which change should be made in sentence 9 to use the correct pronoun?', ['Change "me" to "I"', 'Change "My" to "Mine"', 'Change "them" to "it"', 'Make no change'],
    'The subject of sentence 9 is "My sister and me".\nTry each person alone: "Me like them" sounds wrong; "I like them" sounds right.\nSo it should be "My sister and I".\n"Them" is right because it means the pancakes.\nWhy? Use "I" when you are one of the people doing the action.'),
  Q('pan-4', 'w3-pancakes', ED, 'L.3.2', 1, 'What change, if any, should be made in sentence 6?', ['Make no change', 'Change "When" to "when"', 'Insert a comma after "flip"', 'Change "bubbles" to "bubble\'s"'],
    'Read sentence 6: "When you see bubbles, it is time to flip it."\nIt starts with a capital, has a comma after the "when" part and ends with a period.\n"Bubbles" is plural, not owning anything, so it needs no apostrophe.\nNothing needs to change.\nWhy? Sometimes a sentence is already correct, and "Make no change" is the right answer.'),
  Q('pan-5', 'w3-pancakes', ED, 'L.3.2e', 2, 'What change should be made in sentence 7?', ['Change "minit" to "minute"', 'Change "Cook" to "Cooked"', 'Change "side" to "sides"', 'Make no change'],
    'Look for a word that is not spelled right: "minit".\nSay it slowly: min-ute. The word is spelled m-i-n-u-t-e.\nSo "minit" should be "minute".\nThe other changes would make the directions wrong.\nWhy? Even one misspelled word can confuse a reader following directions.'),
  // The Rainy Day (editing)
  Q('rain-1', 'w3-rain', ED, 'L.3.2a', 1, 'What change should be made in sentence 1?', ['Change "tuesday" to "Tuesday"', 'Change "raining" to "rained"', 'Change "hard" to "hardly"', 'Make no change'],
    'Days of the week are proper nouns.\nProper nouns always begin with a capital letter.\nSo "tuesday" should be "Tuesday".\nThe other changes would make the sentence wrong.\nWhy? Names of days, months and people are capitalized.'),
  Q('rain-2', 'w3-rain', ED, 'L.3.1d', 2, 'What change should be made in sentence 5?', ['Change "builded" to "built"', 'Change "fort" to "forts"', 'Change "and" to "or"', 'Make no change'],
    '"Builded" is not a real word.\n"Build" is an irregular verb. Its past tense is "built".\nSo the sentence should say "They built a fort."\nWhy? Some verbs do not use -ed for the past; you have to learn them, like build → built, run → ran.'),
  Q('rain-3', 'w3-rain', ED, 'L.3.2', 2, 'What change should be made in sentence 7?', ['Insert a comma after "apples"', 'Change "brought" to "bringed"', 'Change "snack" to "Snack"', 'Delete the comma after "cheese"'],
    'Sentence 7 has a list of three foods: apples, cheese and crackers.\nIn a list, a comma goes after each item before "and".\nThe sentence is missing the comma after "apples".\nSo insert a comma: "apples, cheese, and crackers".\nWhy? Commas in a list keep the items from running together.'),
  Q('rain-4', 'w3-rain', ED, 'L.3.2c', 2, 'What change should be made in sentence 9?', ['Insert an exclamation point after "ever" inside the quotation marks', 'Delete the quotation marks', 'Change "said" to "says"', 'Make no change'],
    'Sentence 9 shows what Ava said, but her words have no end mark.\nAva is excited, so an exclamation point fits.\nThe end mark goes inside the closing quotation mark: "This is the best rainy day ever!"\nWhy? Every quotation needs its own end mark inside the quotation marks.'),
  Q('rain-5', 'w3-rain', ED, 'L.3.1', 1, 'Which sentence in the story is written correctly?', ['Sentence 6', 'Sentence 1', 'Sentence 5', 'Sentence 7'],
    'Check each one. Sentence 1 needs a capital "T" in Tuesday.\nSentence 5 uses "builded" instead of "built". Sentence 7 is missing a comma.\nSentence 6, "Inside the fort, they read books with a flashlight," is correct.\nWhy? Proofreading means checking every sentence for capitals, verbs and punctuation.'),
  // Sea Turtles (editing)
  Q('tur-1', 'w3-turtles', ED, 'L.3.1f', 2, 'What change should be made in sentence 6?', ['Change "hatches" to "hatch"', 'Change "months" to "month"', 'Change "baby" to "babys"', 'Make no change'],
    'The subject is "the baby turtles", which is plural (more than one).\nPlural subjects use the verb without -s: they hatch.\nSo "hatches" should be "hatch".\nWhy? The verb has to agree with the subject: one turtle hatches, many turtles hatch.'),
  Q('tur-2', 'w3-turtles', ED, 'L.3.2', 2, 'What change should be made in sentence 8?', ['Change "Their" to "There"', 'Change "danger" to "dangers"', 'Change "way" to "weigh"', 'Make no change'],
    '"Their" means belonging to them, like their eggs.\n"There is" tells that something exists.\nThe sentence means "a lot of danger exists on the way", so it needs "There".\nWhy? Their, there and they\'re sound the same but mean different things.'),
  Q('tur-3', 'w3-turtles', ED, 'L.3.1', 3, 'What change should be made in sentence 5?', ['Change "it" to "them"', 'Change "she" to "her"', 'Change "lays" to "layed"', 'Make no change'],
    'In sentence 5 the mother covers something up.\nShe covers the eggs, and "eggs" means more than one.\nThe pronoun for more than one thing is "them".\nSo it should be "covers them up".\nWhy? A pronoun must match the noun it stands for.'),
  Q('tur-4', 'w3-turtles', ED, 'L.3.2', 1, 'What change, if any, should be made in sentence 2?', ['Make no change', 'Change "They" to "Them"', 'Change "swim" to "swims"', 'Change "very" to "vary"'],
    'Read sentence 2: "They can swim for very long distances."\n"They" is the subject. "Can swim" is the verb, and after "can" the verb has no -s.\n"Very" is spelled right.\nNothing needs to change.\nWhy? Read the whole sentence carefully before changing anything.'),
  Q('tur-5', 'w3-turtles', ED, 'L.3.1', 2, 'Which word in sentence 7 is an adverb that tells how the turtles crawl?', ['fast', 'crawl', 'water', 'They'],
    'An adverb tells how, when or where an action happens.\nThe action is "crawl". How do they crawl? As fast as they can.\n"Fast" tells how.\n"Crawl" is the verb, "water" is a noun and "They" is a pronoun.\nWhy? Knowing the parts of speech helps you fix and improve sentences.'),
  // Moving Day (editing)
  Q('move-1', 'w3-move', ED, 'L.3.1d', 2, 'What change should be made in sentence 7?', ['Change "drawed" to "drew"', 'Change "pictures" to "picture"', 'Change "horses" to "horse\'s"', 'Make no change'],
    '"Drawed" is not a real word.\nDraw is an irregular verb. Its past tense is "drew".\nSo it should say "We drew pictures of horses together."\n"Horses" is plural and does not need an apostrophe.\nWhy? Irregular verbs change in special ways for the past tense.'),
  Q('move-2', 'w3-move', ED, 'L.3.1f', 2, 'What change should be made in sentence 9?', ['Change "walks" to "walk"', 'Change "school" to "School"', 'Change "every" to "evry"', 'Make no change'],
    'The subject is "We", which is plural.\nWith "we", the verb has no -s: we walk.\nSo "walks" should be "walk".\nWhy? Subjects and verbs must agree: she walks, we walk.'),
  Q('move-3', 'w3-move', ED, 'L.3.2', 1, 'What change, if any, should be made in sentence 1?', ['Make no change', 'Change "Texas" to "texas"', 'Delete the comma after "Austin"', 'Change "moved" to "move"'],
    'Sentence 1: "My family moved to Austin, Texas, last summer."\nCity and state names are capitalized, and a comma goes between the city and the state and after the state.\n"Moved" is past tense because it happened last summer.\nThe sentence is already correct.\nWhy? Commas set off the state name when it comes after a city.'),
  Q('move-4', 'w3-move', REV, 'W.3.5, L.3.1', 2, 'Which is the best way to combine sentences 5 and 6?', ['She asked if I liked to draw, and I said yes.', 'She asked if I liked to draw I said yes.', 'She asked, I said, yes draw.', 'If I liked to draw yes she asked.'],
    'Sentence 5 is a question Rosa asked. Sentence 6 is the answer.\nJoin two complete sentences with a comma and "and".\n"She asked if I liked to draw, and I said yes." is correct.\nOne choice is a run-on, and the others are mixed up.\nWhy? A comma plus "and" joins two sentences without a run-on.'),
  Q('move-5', 'w3-move', ED, 'L.3.2', 3, 'What change should be made in sentence 10?', ['Make no change', 'Delete the comma after "hard"', 'Change "but" to "so"', 'Change "here" to "hear"'],
    'Sentence 10 joins two ideas with "but": moving was hard, but I am happy here now.\nA comma goes before "but" when it joins two sentences, so the comma is right.\n"Here" means this place, which is correct; "hear" means to listen.\nNothing needs to change.\nWhy? "But" shows a change between two ideas and needs a comma before it.')
];

/* Written response (like STAAR's extended constructed response): read a short source text, then write.
   Not scored by the app; the parent report shows the answer with a checklist and a sample answer. */
const W = (id, src, stem, plan, rubric, model) => ({ id: 'w3-' + id, cat: 'write', type: 'write', diff: 2, align: { TEKS: '3.12(B)', CCSS: 'W.3.2' }, psg: src, stem, plan, rubric, model, len: 'Try to write at least 3 paragraphs.' });
const src = {
  'w3-src-bees': { title: 'Busy Bees', diff: 2, intro: 'Read this article. Then you will write about it.', paras: [
    'Honeybees live together in a hive. A single hive can hold thousands of bees, and each bee has a job.',
    'The queen bee lays eggs. She can lay more than a thousand eggs in one day. Worker bees take care of the young bees, keep the hive clean and guard the door.',
    'Some worker bees fly out to find flowers. They drink sweet nectar and carry pollen on their legs. When a bee finds good flowers, it flies back and does a special "waggle dance." The dance tells the other bees which way to fly.',
    'Bees help people, too. As they move from flower to flower, they carry pollen that helps plants make fruits and seeds. Apples, blueberries and pumpkins all need bees.'] },
  'w3-src-pets': { title: 'Should Classrooms Have a Pet?', diff: 2, intro: 'Read this article. Then you will write about it.', paras: [
    'Some classrooms have a class pet, like a fish, a hamster or a turtle. Students take turns feeding it and cleaning its home.',
    'Many teachers say a class pet teaches responsibility. Students learn that an animal needs food and water every day. Watching a pet can also help students learn about science, like how animals grow and what they eat.',
    'Other teachers worry about class pets. Some students are allergic to fur. Someone has to care for the pet on weekends and holidays. A pet can also be noisy during quiet work time.'] },
  'w3-src-snow': { title: 'How Snowflakes Form', diff: 3, intro: 'Read this article. Then you will write about it.', paras: [
    'A snowflake starts high in a cloud, where the air is below freezing. A tiny bit of dust floats in the cloud.',
    'Water vapor in the air freezes onto the dust. It makes a small ice crystal with six sides. As the crystal falls, more water vapor freezes onto it, and it grows six arms.',
    'The arms grow in different ways depending on how cold and wet the air is. That is why scientists say no two snowflakes are exactly the same.',
    'When the snowflake gets heavy enough, it falls to the ground. If the air near the ground is warm, it melts and becomes rain.'] }
};
items.push(
  W('ecr-bees', 'w3-src-bees', 'Write an essay that explains how honeybees work together. Use details from "Busy Bees" to support your answer.',
    ['Plan: What is your main idea?', 'Give two or three details from the article.', 'Explain each detail in your own words.', 'End with a sentence that sums up your idea.'],
    ['Begins with a clear main idea about how bees work together', 'Uses at least two details from the article (for example the queen, worker jobs, the waggle dance)', 'Explains the details in the child\'s own words, not just copied', 'Is organized in paragraphs with a beginning, middle and end', 'Uses complete sentences, capitals, end marks and mostly correct spelling'],
    'Honeybees are a team. Every bee in a hive has a job, and the jobs fit together.\n\nThe queen bee lays the eggs, sometimes more than a thousand in a day. Worker bees take care of the young bees, clean the hive and guard the door, so the hive stays safe.\n\nOther workers find food. When a bee finds good flowers, it does a waggle dance to show the other bees which way to go. That way the whole hive can find nectar.\n\nBecause every bee does its part, the hive grows strong. Bees even help people by carrying pollen to apple trees and pumpkin plants.'),
  W('ecr-pets', 'w3-src-pets', 'Should classrooms have a class pet? Write an essay that states your opinion. Use reasons from "Should Classrooms Have a Pet?" to support it.',
    ['Plan: Decide yes or no.', 'Give two reasons from the article.', 'Explain why each reason matters.', 'End by repeating your opinion in new words.'],
    ['States a clear opinion (yes or no)', 'Gives at least two reasons from the article', 'Explains each reason', 'Uses linking words such as because, also, for example', 'Has an ending that restates the opinion', 'Uses complete sentences and correct capitals and punctuation'],
    'I think classrooms should have a class pet.\n\nFirst, a pet teaches responsibility. Students have to remember to feed it and give it water every day, just like a real job.\n\nAlso, a pet helps us learn science. We can watch how a hamster grows and what it eats.\n\nSome students are allergic to fur, but a class could pick a fish or a turtle instead. A class pet is a fun way to learn and to take care of something together.'),
  W('ecr-snow', 'w3-src-snow', 'Write an essay that explains how a snowflake forms. Use details from "How Snowflakes Form" and tell the steps in order.',
    ['Plan: List the steps in order.', 'Use time-order words like first, next, then, finally.', 'Explain any hard words.', 'End with an interesting fact from the article.'],
    ['Explains the steps in the right order', 'Uses details from the article (dust, freezing water vapor, six arms)', 'Uses time-order words', 'Explains in the child\'s own words', 'Uses complete sentences, capitals, end marks and mostly correct spelling'],
    'A snowflake forms in a few steps.\n\nFirst, a tiny piece of dust floats in a very cold cloud. Next, water vapor freezes onto the dust and makes a small ice crystal with six sides.\n\nThen, as the crystal falls, more water freezes on it and it grows six arms. The arms grow differently depending on how cold and wet the air is.\n\nFinally, the snowflake gets heavy and falls to the ground. That is why no two snowflakes are exactly the same.')
);

put('W-R3', { ...passages, ...src }, items);
}
