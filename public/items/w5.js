/* Grade 5 writing: revising and editing drafts, plus written-response prompts with a short source text.
   Shared writing pool 'W-R5'. Every draft, question and prompt is Owlmark's own; drafts are written like a
   student's first try, with sentence numbers in parentheses. Correct choice first (shuffled when loaded;
   "Make no change" always stays last). */
{
const { put } = window.OWL_STATE.lib;
const Q = (id, psg, code, cc, diff, stem, choices, why) => ({ id: 'w5-' + id, cat: 'write', type: 'mc', diff, align: { TEKS: code, CCSS: cc }, psg, stem, choices, answer: 0, why });
const REV = '5.11(C)', ED = '5.11(D)';
const intro = (who, what, job) => `${who} wrote this ${what}. ${job === 'rev' ? `${who} wants to make it better. Read the draft and answer the questions about how to revise it.` : `It has some mistakes. Read the draft and answer the questions about how to fix them.`}`;

const passages = {
  'w5-coral': { title: 'Cities Under the Sea', diff: 2, intro: intro('Daniel', 'report', 'rev'), paras: [
    '(1) Coral reefs are sometimes called the rainforests of the sea. (2) They cover less than one percent of the ocean floor. (3) About one fourth of all ocean animals live on or near them.',
    '(4) A coral reef might look like rock, but it is built by living animals. (5) Tiny animals called coral polyps make hard skeletons. (6) Over many years, millions of skeletons pile up and form a reef. (7) My aunt went snorkeling in Florida.',
    '(8) Coral reefs are in danger. (9) When ocean water gets too warm, corals can lose the colorful algae that live inside them. (10) The corals turn white. (11) This is called coral bleaching.'] },
  'w5-robot': { title: 'The Robot Club', diff: 2, intro: intro('Amira', 'story', 'rev'), paras: [
    '(1) Amira had been waiting all year to join the robot club. (2) On the first day, Mr. Chen gave each team a box of parts. (3) The box had wires, wheels, a small motor and a computer chip.',
    '(4) Amira\'s team wanted to build a robot that could follow a line. (5) They worked on it every Tuesday. (6) The robot kept rolling off the line. (7) It crashed into the wall.',
    '(8) Amira looked at the computer code. (9) She found a mistake in one number. (10) She fixed it. (11) This time, the robot followed the line all the way to the end. (12) The team cheered.'] },
  'w5-library': { title: 'Keep the Library Open on Saturdays', diff: 3, intro: intro('Tyler', 'letter to the city council', 'rev'), paras: [
    '(1) Dear City Council Members,',
    '(2) I am writing about the plan to close the Oak Street Library on Saturdays. (3) I think this is a mistake.',
    '(4) Many families cannot visit the library during the week. (5) Parents work, and kids are in school. (6) Saturday is the only day they can check out books.',
    '(7) The library also offers free programs on Saturdays. (8) There is a reading club and a homework help center. (9) Last month, over 200 people came to these programs. (10) I like mystery books the most.',
    '(11) Please keep the library open on Saturdays. (12) Thank you for reading my letter.',
    '(13) Sincerely, Tyler Brooks'] },
  'w5-inventor': { title: 'A Young Inventor', diff: 3, intro: intro('Nadia', 'biography', 'rev'), paras: [
    '(1) Some inventors are grown-ups with big laboratories. (2) Others are kids with an idea and a kitchen table.',
    '(3) When Leo Park was ten, he noticed that his grandmother had trouble opening jars. (4) Her hands hurt from arthritis. (5) Leo wanted to help her.',
    '(6) Leo sketched dozens of designs. (7) He built a model out of cardboard and rubber bands. (8) It did not work. (9) He tried again with plastic and a strong spring. (10) After many tries, he made a tool that opened jars with one easy twist.',
    '(11) Today, Leo\'s grandmother uses his invention every day. (12) Leo says the best inventions start with a problem you care about.'] },
  'w5-camp': { title: 'Science Camp', diff: 2, intro: intro('Olivia', 'personal narrative', 'ed'), paras: [
    '(1) Last summer, I went to a science camp at Bluebonnet Lake. (2) On the first night, our counselor, Ms. Reyes, took us on a night hike.',
    '(3) We turned off our flashlights and looked up. (4) The sky was full of more stars then I had ever seen. (5) Ms. Reyes pointed out the Big Dipper and the North Star.',
    '(6) The next morning, we collected water samples from the lake. (7) We look at them under microscopes. (8) Tiny creatures were swimming in every drop!',
    '(9) On the last day, I did\'nt want to leave. (10) Ms. Reyes said, "Keep looking up, scientists."'] },
  'w5-pony': { title: 'The Pony Express', diff: 3, intro: intro('Caleb', 'report', 'ed'), paras: [
    '(1) In 1860, mail took weeks to travel from Missouri to California. (2) The Pony Express promised to deliver it in about ten days.',
    '(3) Riders carried mail in leather bags across almost 2,000 miles. (4) They changed horses at stations every 10 to 15 miles. (5) A rider would jump off one horse grab the mail bag, and leap onto a fresh one.',
    '(6) The riders faced storms, deserts and mountains. (7) Most of them were young, and they was very brave.',
    '(8) The Pony Express only lasted about eighteen months. (9) In 1861, the telegraph could send messages across the country in minutes. (10) Their was no longer a need for the riders.'] },
  'w5-recycle': { title: 'Our School Recycling Team', diff: 2, intro: intro('Mia', 'article for the school newsletter', 'ed'), paras: [
    '(1) Have you seen the blue bins in every classroom. (2) They are part of our new recycling program.',
    '(3) Every Friday, the fifth graders on the Green Team collects the bins. (4) We sort paper, plastic and cans. (5) Then we take everything to the big recycling dumpster behind the cafeteria.',
    '(6) In just one month, our school recycled 300 pounds of paper. (7) That is like saving five trees! (8) Neither the teachers or the students want to stop now.'] },
  'w5-journey': { title: 'My Grandfather\'s Journey', diff: 3, intro: intro('Andre', 'personal narrative', 'ed'), paras: [
    '(1) My grandfather came to the United States when he was twelve years old. (2) He traveled by boat with his mother and two sisters.',
    '(3) The trip took nine days. (4) My grandfather says the ocean was so rough that everyone gets seasick. (5) Still, he stood at the rail each morning to watch the waves.',
    '(6) When the boat finally arrived, he saw the tall buildings of the city. (7) "I felt like I was standing at the edge of a new world," he told me.',
    '(8) Now my grandfather has lived here for sixty years. (9) He has wrote down his story so our family will always remember it.'] }
};

const items = [
  // Cities Under the Sea (revising)
  Q('coral-1', 'w5-coral', REV, 'W.5.5', 1, 'Which sentence should be deleted because it does not support the main idea of the second paragraph?', ['Sentence 7', 'Sentence 4', 'Sentence 5', 'Sentence 6'],
    'The second paragraph explains how coral reefs are built.\nSentences 4, 5 and 6 tell about polyps and skeletons forming a reef.\nSentence 7 is about Daniel\'s aunt snorkeling, which does not explain how reefs form.\nSo delete sentence 7.\nWhy? Off-topic details distract the reader from the main idea.'),
  Q('coral-2', 'w5-coral', REV, 'W.5.2, W.5.5', 2, 'Which transition would best begin sentence 3?', ['Even so,', 'For example,', 'Finally,', 'Similarly,'],
    'Sentence 2 says reefs cover a tiny part of the ocean floor.\nSentence 3 says a huge share of ocean animals live there. That is surprising after sentence 2.\n"Even so" signals a surprising contrast.\nThe others show an example, an ending or a likeness.\nWhy? Transitions show how two facts relate.'),
  Q('coral-3', 'w5-coral', REV, 'W.5.5, L.5.3', 2, 'What is the most effective way to combine sentences 10 and 11?', ['The corals turn white, which is called coral bleaching.', 'The corals turn white, this is called coral bleaching.', 'The corals turn white this is called coral bleaching.', 'Turning white, coral bleaching, the corals.'],
    'Sentence 11 names what happens in sentence 10.\n"Which" can add that name to the end of sentence 10.\nThe correct choice is one complete sentence.\nThe other choices make a comma splice, a run-on or a fragment.\nWhy? "Which" joins an explanation without starting a new sentence.'),
  Q('coral-4', 'w5-coral', REV, 'W.5.2, W.5.5', 3, 'Daniel wants to add a concluding sentence after sentence 11. Which is best?', ['Protecting reefs from warming water will help the many animals that depend on them.', 'Reefs are found in many parts of the world, and divers love to visit them each year.', 'Tiny animals called polyps build the skeletons that make up most of a coral reef today.', 'Warm water is nice for swimming, so many people go to the beach during the summer.'],
    'The report explains why reefs matter and that they are in danger.\nA strong conclusion connects the danger back to the animals from paragraph 1.\nProtecting reefs to help the animals does that.\nThe others are off topic or repeat a detail.\nWhy? A conclusion should show why the topic matters.'),
  Q('coral-5', 'w5-coral', REV, 'W.5.2, L.5.3', 2, 'Sentence 1 says reefs are "the rainforests of the sea." Why might Daniel keep this phrase?', ['It compares reefs to something readers know to show they are full of life.', 'It compares reefs to a place on land to show that a lot of rain falls there.', 'It gives an exact measurement so that readers know how large reefs are.', 'It explains how coral polyps get their food from the plants around them.'],
    'Rainforests are famous for having many kinds of plants and animals.\nCalling reefs "rainforests of the sea" compares them to that idea.\nIt tells the reader reefs are also full of life.\nIt does not mean trees grow there, and it gives no size or eating facts.\nWhy? A good comparison helps the reader understand a new idea quickly.'),
  // The Robot Club (revising)
  Q('robot-1', 'w5-robot', REV, 'W.5.3, W.5.5', 2, 'What is the best way to combine sentences 6 and 7?', ['The robot kept rolling off the line and crashing into the wall.', 'The robot kept rolling off the line, it crashed into the wall.', 'The robot kept rolling off the line it crashed into the wall.', 'Rolling off the line, crashing, the robot wall.'],
    'Both sentences describe what the robot did wrong.\nThey share the subject, "The robot".\nJoin the actions with "and": rolling off the line and crashing.\nThe others are a comma splice, a run-on and a fragment.\nWhy? Combining related problems makes the writing flow.'),
  Q('robot-2', 'w5-robot', REV, 'W.5.3, W.5.5', 2, 'Which transition would best begin sentence 6?', ['However,', 'Therefore,', 'For instance,', 'In the beginning,'],
    'Sentence 5 says the team worked hard every Tuesday.\nSentence 6 says the robot still did not work. That is a problem in spite of the work.\n"However" shows a contrast.\nThe others show a result, an example or a starting time.\nWhy? "However" warns the reader that something did not go as planned.'),
  Q('robot-3', 'w5-robot', REV, 'W.5.3, L.5.3', 3, 'Which revision of sentence 9 best shows how Amira solved the problem?', ['She spotted that the robot was told to turn at 90 degrees instead of 9.', 'She felt very happy, because the robot finally did what it had to do.', 'There was a mistake in one of the parts, and somehow she found it there.', 'She looked at it again and again until something about it was better.'],
    'Sentence 9 says she found a mistake in one number, but not which one.\nA specific detail shows exactly what was wrong: 90 instead of 9.\nThat helps the reader understand why the robot crashed.\nThe others are vague.\nWhy? Specific details make a story believable and clear.'),
  Q('robot-4', 'w5-robot', REV, 'W.5.3, W.5.5', 2, 'Amira wants to add a sentence after sentence 12 to show what she learned. Which is best?', ['Amira learned that one tiny fix can make a big difference.', 'Amira hoped that Mr. Chen would give the class more robots.', 'Amira learned that robots can have wheels, arms or legs.', 'Amira put the robot back in its box when the class was over.'],
    'The story is about a problem solved by fixing one number.\nA closing sentence can share the lesson.\n"One tiny fix can make a big difference" matches what happened.\nThe others are facts that do not end the story.\nWhy? Many stories end by showing what the character learned.'),
  Q('robot-5', 'w5-robot', REV, 'W.5.3, L.5.3', 1, 'Which word could replace "cheered" in sentence 12 to show the team was very excited?', ['erupted in cheers', 'whispered', 'sighed', 'shrugged'],
    'The team is excited that the robot works.\n"Erupted in cheers" shows loud, sudden joy.\nWhispering, sighing and shrugging show quiet, tired or bored feelings.\nSo "erupted in cheers" is best.\nWhy? Vivid verbs make a moment come alive.'),
  // Keep the Library Open (revising)
  Q('lib5-1', 'w5-library', REV, 'W.5.1, W.5.5', 1, 'Which sentence should be deleted because it does not support Tyler\'s argument?', ['Sentence 10', 'Sentence 7', 'Sentence 8', 'Sentence 9'],
    'The third paragraph argues that the library\'s Saturday programs matter.\nSentences 7, 8 and 9 describe the programs and how many people use them.\nSentence 10 is about Tyler\'s favorite books, which is not a reason to stay open.\nSo delete sentence 10.\nWhy? Arguments stay focused on reasons and evidence.'),
  Q('lib5-2', 'w5-library', REV, 'W.5.1, W.5.5', 2, 'Which revision of sentence 3 states Tyler\'s claim most clearly?', ['The library should stay open on Saturdays because families depend on it.', 'The library is a building in our town that many people have visited before.', 'Some people like Saturdays, and other people like the library a great deal.', 'I am writing this letter because I have some thoughts about the library.'],
    'A claim tells exactly what the writer wants and why.\n"The library should stay open on Saturdays because families depend on it" does both.\nThe others are unsure, too general or not a claim.\nWhy? A clear claim at the start tells the reader what the letter will prove.'),
  Q('lib5-3', 'w5-library', REV, 'W.5.1, W.5.5', 2, 'Which transition would best begin sentence 7?', ['In addition,', 'On the other hand,', 'For this reason,', 'Long ago,'],
    'Paragraph 2 gives the first reason: families can only come on Saturdays.\nParagraph 3 gives another reason: Saturday programs.\n"In addition" adds a new reason.\nThe others show a contrast, a result or a time.\nWhy? Transitions like "in addition" connect reasons in an argument.'),
  Q('lib5-4', 'w5-library', REV, 'W.5.1, W.5.5', 3, 'Tyler wants to strengthen sentence 11. Which revision is best?', ['Please vote to keep the Oak Street Library open on Saturdays so every family can use it.', 'It would be nice if something could be done about this problem, if that is not too much work.', 'Libraries are good places, and I hope that you will think about them on some Saturday soon.', 'Thank you for reading my letter, which I wrote after school with a little help from my dad.'],
    'Sentence 11 asks the council to act, but it can be more specific.\nThe best revision names the action (vote), the library and the reason.\nThe others are too short or vague.\nWhy? A strong call to action tells the reader exactly what to do and why.'),
  Q('lib5-5', 'w5-library', REV, 'W.5.1, W.5.5', 2, 'Which sentence best supports the idea in sentence 4?', ['Sentence 5', 'Sentence 8', 'Sentence 9', 'Sentence 12'],
    'Sentence 4 says many families cannot visit during the week.\nSentence 5 explains why: parents work and kids are in school.\nSentences 8 and 9 are about programs, and sentence 12 is a thank-you.\nSo sentence 5 supports sentence 4.\nWhy? Each claim needs a reason right next to it.'),
  // A Young Inventor (revising)
  Q('inv-1', 'w5-inventor', REV, 'W.5.2, W.5.5', 2, 'What is the best way to combine sentences 3 and 4?', ['When Leo Park was ten, he noticed that his grandmother had trouble opening jars because her hands hurt from arthritis.', 'When Leo Park was ten, he noticed that his grandmother had trouble opening jars, her hands hurt from arthritis.', 'When Leo Park was ten jars hurt.', 'Opening jars, hands, arthritis, ten.'],
    'Sentence 4 gives the reason for the problem in sentence 3.\n"Because" joins a problem with its reason.\nThe correct choice is long but clear and complete.\nThe others are a comma splice or do not make sense.\nWhy? "Because" shows cause and effect.'),
  Q('inv-2', 'w5-inventor', REV, 'W.5.2, W.5.5', 2, 'Which transition would best begin sentence 9?', ['Instead of giving up,', 'Long before that,', 'As a result,', 'In other words,'],
    'Sentence 8 says the first model did not work.\nSentence 9 says Leo tried again.\n"Instead of giving up" shows he kept going after failing.\nThe others do not match that meaning.\nWhy? Transitions can show a character\'s choices.'),
  Q('inv-3', 'w5-inventor', REV, 'W.5.2, W.5.5', 3, 'Nadia wants to add a detail to sentence 10 to make it more precise. Which revision is best?', ['After eleven tries, he made a tool that opened jars with one easy twist.', 'After eleven tries, he made a thing that people could use in their kitchens.', 'After many tries, he finally made a tool that worked much better than before.', 'After some time had passed, he made a tool, and it was a really good one.'],
    'Sentence 10 says "after many tries", which is vague.\nA number, like eleven tries, is precise and shows how hard Leo worked.\nThe others are vaguer or leave out the result.\nWhy? Precise numbers and details make nonfiction stronger.'),
  Q('inv-4', 'w5-inventor', REV, 'W.5.2, W.5.5', 1, 'What is the purpose of the first paragraph?', ['To introduce the idea that kids can be inventors too', 'To explain how arthritis works', 'To list the steps of building a model', 'To describe Leo\'s grandmother'],
    'The first paragraph compares grown-up inventors with kids at a kitchen table.\nIt sets up the idea that a kid can be an inventor.\nThe rest of the biography shows that idea with Leo.\nWhy? An introduction prepares the reader for the main idea.'),
  Q('inv-5', 'w5-inventor', REV, 'W.5.2, L.5.3', 2, 'Which word could replace "sketched" in sentence 6 without changing its meaning?', ['drew', 'erased', 'bought', 'threw away'],
    '"Sketched" means made quick drawings.\n"Drew" means the same thing.\nErasing, buying or throwing away are different actions.\nSo "drew" keeps the meaning.\nWhy? Knowing synonyms helps writers vary their words.'),
  // Science Camp (editing)
  Q('camp-1', 'w5-camp', ED, 'L.5.1', 2, 'What change should be made in sentence 4?', ['Change "then" to "than"', 'Change "was" to "were"', 'Change "seen" to "saw"', 'Make no change'],
    '"Than" is used to compare: more stars than before.\n"Then" means next or at that time.\nThe sentence compares numbers of stars, so it needs "than".\n"Had ever seen" is correct with the helper "had".\nWhy? Then and than look alike, but one is for time and one is for comparing.'),
  Q('camp-2', 'w5-camp', ED, 'L.5.1d', 2, 'What change should be made in sentence 7?', ['Change "look" to "looked"', 'Change "them" to "it"', 'Change "microscopes" to "microscope"', 'Make no change'],
    'The story happened last summer, so it is told in the past tense.\nSentence 7 uses "look", which is present tense.\nIt should be "looked" to match the rest of the story.\nWhy? Do not switch tenses without a reason; it confuses the reader.'),
  Q('camp-3', 'w5-camp', ED, 'L.5.2c', 2, 'What change, if any, should be made in sentence 10?', ['Make no change', 'Delete the comma after "up"', 'Change "said" to "says"', 'Move the period outside the quotation marks'],
    'In sentence 10, Ms. Reyes speaks to the campers and calls them "scientists".\nWhen you speak to someone by name, a comma separates the name: "Keep looking up, scientists."\nThe period goes inside the quotation marks.\nSo make no change.\nWhy? A comma sets off the name of the person being spoken to.'),
  Q('camp-4', 'w5-camp', ED, 'L.5.2', 1, 'What change, if any, should be made in sentence 2?', ['Make no change', 'Delete the comma after "night"', 'Change "counselor" to "Counselor"', 'Delete the comma after "Reyes"'],
    'Sentence 2: "On the first night, our counselor, Ms. Reyes, took us on a night hike."\nA comma follows the opening phrase "On the first night".\n"Ms. Reyes" renames "our counselor", so it has commas on both sides.\n"Counselor" is not a name here, so it is lowercase.\nWhy? Commas set off an opening phrase and a name that renames a noun.'),
  Q('camp-5', 'w5-camp', ED, 'L.5.2', 1, 'What change should be made in sentence 9?', ['Change "did\'nt" to "didn\'t"', 'Change "leave" to "leaving"', 'Change "last" to "Last"', 'Make no change'],
    '"Didn\'t" is a contraction of "did not".\nThe apostrophe goes where the letter o was left out: did + n\'t.\nSo "did\'nt" should be "didn\'t".\nWhy? In a contraction, the apostrophe takes the place of the missing letters.'),
  // The Pony Express (editing)
  Q('pony-1', 'w5-pony', ED, 'L.5.2', 2, 'What change should be made in sentence 5?', ['Insert a comma after "horse"', 'Delete the comma after "bag"', 'Change "leap" to "leaped"', 'Make no change'],
    'Sentence 5 lists three actions: jump off one horse, grab the mail bag and leap onto a fresh one.\nA comma goes after each action before "and".\nThe comma after "horse" is missing.\nSo insert a comma after "horse".\nWhy? Commas in a series keep each action separate.'),
  Q('pony-2', 'w5-pony', ED, 'L.5.1', 2, 'What change should be made in sentence 7?', ['Change "was" to "were"', 'Change "Most" to "Much"', 'Change "brave" to "bravely"', 'Make no change'],
    'The second part of sentence 7 has the subject "they", which is plural.\nWith "they", use "were": they were very brave.\nSo change "was" to "were".\nWhy? Plural subjects need plural verbs.'),
  Q('pony-3', 'w5-pony', ED, 'L.5.1', 2, 'What change should be made in sentence 10?', ['Change "Their" to "There"', 'Change "need" to "needs"', 'Change "riders" to "rider\'s"', 'Make no change'],
    '"Their" shows ownership, like their horses.\n"There was" means something existed.\nThe sentence means "a need no longer existed", so it needs "There".\n"Riders" is plural and owns nothing, so no apostrophe.\nWhy? Their, there and they\'re are different words.'),
  Q('pony-4', 'w5-pony', ED, 'L.5.2', 1, 'What change, if any, should be made in sentence 3?', ['Make no change', 'Delete the comma in "2,000"', 'Change "leather" to "lether"', 'Change "carried" to "carryed"'],
    'Sentence 3: "Riders carried mail in leather bags across almost 2,000 miles."\nNumbers in the thousands use a comma: 2,000.\n"Carried" is correct (change y to i, add -ed), and "leather" is spelled right.\nSo make no change.\nWhy? Proofreading means checking each word, not changing correct ones.'),
  Q('pony-5', 'w5-pony', ED, 'L.5.1', 3, 'Which sentence uses a verb tense that does not fit the rest of the report?', ['None; all of these sentences use the right tense', 'Sentence 2', 'Sentence 4', 'Sentence 9'],
    'The report is about events in 1860 and 1861, so it uses past tense.\nSentence 2 uses "promised", sentence 4 uses "changed" and sentence 9 uses "could send". All are past tense.\nSo none of these needs a tense change.\nWhy? Checking tense helps you find real mistakes without making new ones.'),
  // Our School Recycling Team (editing)
  Q('rec5-1', 'w5-recycle', ED, 'L.5.2', 1, 'What change should be made in sentence 1?', ['Change the period to a question mark', 'Change "seen" to "saw"', 'Change "blue" to "Blue"', 'Make no change'],
    'Sentence 1 begins with "Have you seen", so it asks a question.\nA question ends with a question mark.\n"Have seen" is correct with the helper "have".\nWhy? End marks match the kind of sentence.'),
  Q('rec5-2', 'w5-recycle', ED, 'L.5.1', 3, 'What change should be made in sentence 3?', ['Change "collects" to "collect"', 'Change "fifth" to "Fifth"', 'Change "Green Team" to "green team"', 'Make no change'],
    'Find the subject: "the fifth graders on the Green Team".\nThe main word is "graders", which is plural. "On the Green Team" just describes them.\nPlural subjects use a verb without -s: graders collect.\nSo change "collects" to "collect".\nWhy? Do not let a phrase between the subject and verb trick you.'),
  Q('rec5-3', 'w5-recycle', ED, 'L.5.1e', 2, 'What change should be made in sentence 8?', ['Change "or" to "nor"', 'Change "Neither" to "Either"', 'Change "want" to "wants"', 'Make no change'],
    '"Neither" is always paired with "nor".\n"Either" is paired with "or".\nSentence 8 starts with "Neither", so it needs "nor": neither the teachers nor the students.\nWhy? Paired words like neither/nor and either/or go together.'),
  Q('rec5-4', 'w5-recycle', ED, 'L.5.2', 1, 'What change, if any, should be made in sentence 5?', ['Make no change', 'Change "take" to "takes"', 'Change "cafeteria" to "Cafeteria"', 'Change "everything" to "every thing"'],
    'Sentence 5: "Then we take everything to the big recycling dumpster behind the cafeteria."\nThe subject "we" goes with "take".\n"Cafeteria" is not a name, so it is lowercase, and "everything" is one word.\nSo make no change.\nWhy? Only change what is really wrong.'),
  Q('rec5-5', 'w5-recycle', REV, 'W.5.5', 2, 'Mia wants to add a sentence after sentence 7 to explain her comparison. Which is best?', ['About 60 pounds of paper comes from one tree, so 300 pounds is about five trees.', 'A tree needs many years to grow tall, and some trees are much bigger than others.', 'We counted the paper from the cafeteria and the classrooms for one month each year.', 'Paper can be used again and again, so people should always put it in the right bin.'],
    'Sentence 7 says recycling 300 pounds of paper is like saving five trees.\nReaders may wonder how she knows.\nThe best sentence explains the math: about 60 pounds per tree, and 5 × 60 = 300.\nThe others do not explain it.\nWhy? Explaining a number makes a claim believable.'),
  // My Grandfather's Journey (editing)
  Q('jour-1', 'w5-journey', ED, 'L.5.1d', 3, 'What change should be made in sentence 4?', ['Change "gets" to "got"', 'Change "says" to "said"', 'Change "rough" to "ruff"', 'Make no change'],
    'Grandfather is telling about the trip, which happened long ago.\n"Everyone gets seasick" is present tense, but the seasickness happened in the past.\nIt should be "everyone got seasick".\n"Says" is fine because grandfather still tells the story today.\nWhy? Each verb should match when its action happened.'),
  Q('jour-2', 'w5-journey', ED, 'L.5.1b', 2, 'What change should be made in sentence 9?', ['Change "wrote" to "written"', 'Change "has" to "have"', 'Change "always" to "allways"', 'Make no change'],
    'With the helper "has", use the form "written": has written.\n"Has wrote" is not correct.\nSo the sentence should say "He has written down his story".\nWhy? Perfect tense uses has/have plus the right past form, like has written, has gone, has seen.'),
  Q('jour-3', 'w5-journey', ED, 'L.5.2', 1, 'What change, if any, should be made in sentence 7?', ['Make no change', 'Move the comma outside the quotation marks', 'Change "told" to "telled"', 'Delete the quotation marks'],
    'Sentence 7 is a quotation followed by "he told me".\nWhen the quotation comes first, the comma goes inside the closing quotation mark.\n"Told" is the right past tense.\nSo make no change.\nWhy? Commas and periods go inside quotation marks.'),
  Q('jour-4', 'w5-journey', ED, 'L.5.1', 2, 'Which word in sentence 5 shows a contrast with sentence 4?', ['Still', 'stood', 'each', 'watch'],
    'Sentence 4 says the ocean was rough and everyone got seasick.\nSentence 5 says grandfather watched the waves anyway.\n"Still" means "even so", which shows that contrast.\nThe others are a verb, a describing word and another verb.\nWhy? Words like still, however and yet show a contrast.'),
  Q('jour-5', 'w5-journey', ED, 'L.5.2', 1, 'What change, if any, should be made in sentence 1?', ['Make no change', 'Change "United States" to "united states"', 'Change "came" to "come"', 'Change "twelve" to "twelf"'],
    'Sentence 1: "My grandfather came to the United States when he was twelve years old."\n"United States" is the name of a country, so it is capitalized.\n"Came" is past tense and "twelve" is spelled correctly.\nSo make no change.\nWhy? Names of countries are proper nouns.')
];

const W = (id, src, stem, plan, rubric, model, cc = 'W.5.2') => ({ id: 'w5-' + id, cat: 'write', type: 'write', diff: 2, align: { TEKS: '5.12(B)', CCSS: cc }, psg: src, stem, plan, rubric, model, len: 'Try to write at least 4 paragraphs.' });
const src = {
  'w5-src-forests': { title: 'Forests After a Fire', diff: 3, intro: 'Read this article. Then you will write about it.', paras: [
    'A forest fire can look like the end of a forest. Trees turn black, and the ground is covered in ash. But for many forests, fire is part of a natural cycle.',
    'Some pine trees have cones that are sealed shut with sticky resin. The heat of a fire melts the resin, and the cones open to drop their seeds. Within months, tiny seedlings sprout from the ash.',
    'Fire also clears away dead branches and thick brush. Sunlight can reach the forest floor again, so wildflowers and grasses grow. Deer and birds return to eat the new plants and seeds.',
    'Not every fire is helpful. Fires that are very hot or that burn too often can destroy soil and harm animals. That is why forest rangers watch fires closely and sometimes set small, careful fires to prevent bigger ones.'] },
  'w5-src-homework': { title: 'Is Homework Helpful?', diff: 3, intro: 'Read this article. Then you will write about it.', paras: [
    'Most students in the United States get homework, but people disagree about how much is useful.',
    'Supporters say homework helps students practice skills they learned in class. Practicing math facts or reading at home can make the skills stick. Homework can also teach students to manage their time.',
    'Others say too much homework causes stress. Students who spend hours on homework may have less time for sleep, sports, music and family. Some researchers have found that for younger students, long homework assignments do not raise test scores much.',
    'Some schools now give short assignments, such as twenty minutes of reading, instead of long worksheets.'] },
  'w5-src-ants': { title: 'Leafcutter Ant Farmers', diff: 2, intro: 'Read this article. Then you will write about it.', paras: [
    'Leafcutter ants live in the rainforests of Central and South America. A single colony can have millions of ants.',
    'Worker ants climb trees and cut pieces of leaves with their sharp jaws. Each ant carries a leaf piece back to the nest. A piece can weigh many times more than the ant itself.',
    'The ants do not eat the leaves. Instead, they chew them into a soft paste and use it to grow a special fungus underground. The fungus is the colony\'s food. In this way, leafcutter ants are farmers.',
    'Different ants have different jobs. Large ants guard the nest, medium ants cut leaves, and tiny ants care for the fungus garden.'] }
};
items.push(
  W('ecr-forests', 'w5-src-forests', 'Write an essay that explains how fire can help a forest and why fire can also be harmful. Use details from "Forests After a Fire".',
    ['Plan: Write an introduction with your main idea.', 'Explain at least two ways fire helps, with details.', 'Explain when fire is harmful.', 'End with a conclusion.'],
    ['Introduction states a clear main idea', 'Explains at least two ways fire helps (cones open, sunlight reaches the floor, animals return)', 'Explains when fire is harmful and what rangers do', 'Uses details from the article in the child\'s own words', 'Uses transitions and paragraphs', 'Uses complete sentences and mostly correct conventions'],
    'A forest fire looks like a disaster, but for many forests it is part of a natural cycle.\n\nFirst, fire helps some trees make new trees. Certain pine cones are sealed with sticky resin, and the heat melts it so the cones open and drop seeds. Soon seedlings sprout from the ash.\n\nFire also clears away dead branches and brush. Then sunlight reaches the forest floor, so wildflowers and grasses grow, and deer and birds come back to eat.\n\nHowever, fire is not always helpful. Fires that are too hot or happen too often can destroy soil and hurt animals. That is why rangers watch fires and sometimes set small, careful fires.\n\nFire can be both a helper and a danger, so people need to understand it.'),
  W('ecr-homework', 'w5-src-homework', 'Should students in elementary school get homework every night? Write an essay that states your opinion. Use reasons from "Is Homework Helpful?" to support it.',
    ['Plan: State your opinion clearly.', 'Give two reasons with evidence from the article.', 'Respond to the other side.', 'End by restating your opinion.'],
    ['States a clear opinion', 'Gives at least two reasons with evidence from the article', 'Mentions and answers the other side', 'Uses linking words (because, for example, however, therefore)', 'Has a conclusion', 'Uses complete sentences and mostly correct conventions'],
    'I think elementary students should get only short homework, not long assignments every night.\n\nFirst, short practice can help. The article says practicing math facts or reading at home helps skills stick, and twenty minutes of reading is enough to do that.\n\nSecond, too much homework causes stress. Students who spend hours on homework have less time for sleep, sports, music and family. Researchers also found long assignments do not raise younger students\' test scores much.\n\nSome people say homework teaches time management, and that is true. But a short assignment teaches the same thing without taking away sleep and family time.\n\nTherefore, schools should give short homework instead of long worksheets.',
    'W.5.1'),
  W('ecr-ants', 'w5-src-ants', 'Write an essay that explains why leafcutter ants can be called farmers. Use details from "Leafcutter Ant Farmers".',
    ['Plan: State your main idea.', 'Explain how the ants collect leaves.', 'Explain how they grow food.', 'Explain how jobs are shared, then conclude.'],
    ['States a clear main idea', 'Explains how the ants cut and carry leaves', 'Explains that the leaves feed a fungus garden that is their food', 'Explains how different ants share jobs', 'Uses paragraphs and transitions', 'Uses complete sentences and mostly correct conventions'],
    'Leafcutter ants can be called farmers because they grow their own food.\n\nFirst, worker ants climb trees and cut leaf pieces with their sharp jaws. They carry the pieces back to the nest, even though a piece can weigh many times more than the ant.\n\nNext, the ants do not eat the leaves. They chew them into a paste and use it to grow a special fungus underground. The fungus is the colony\'s food, just like crops are food for a farmer.\n\nThe ants also share the work. Large ants guard the nest, medium ants cut leaves and tiny ants care for the garden.\n\nBy planting, caring for and harvesting a crop, leafcutter ants really are farmers.')
);

put('W-R5', { ...passages, ...src }, items);
}
