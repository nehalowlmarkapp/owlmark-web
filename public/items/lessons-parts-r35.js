/* Grade 3-5 reading lesson series (2026-12-17): extra parts for reading topics that bundle several skills.
   Same format as the math parts. Short original example texts, never test passages. */
{
const all = window.OWL_LESSONS || {};
const T = o => ({ ...o, txt: true });
const parts = {
  story: [
    T({ title: 'Point of view', re: 'point of view|narrator|feel about|perspective|thinks', emoji: '👀',
      hook: 'Who is telling the story? A narrator inside the story says "I." A narrator outside says "he," "she" or "they." Characters can also see the same event differently.',
      pic: ['"I tripped on the stage." → first person (narrator is a character)', '"Maya tripped on the stage." → third person', 'Maya: "So embarrassing!"  Her friend: "Nobody even noticed."', '↳ two characters, two points of view'], cap: 'Narrator point of view and character point of view.',
      steps: ['Look at the pronouns in the narration (not inside quotation marks): I/me/my = first person; he/she/they = third person.', 'Ask: what does each character think or feel about what happens?', 'Find words that show their view: feelings, opinions, what they notice.', 'Compare: how is one character\'s view different from another\'s, or from yours?'],
      watch: [{ q: '"Grandpa called the old truck \'a treasure.\' Leo saw only rust and a cracked window." How do their points of view differ?', steps: ['Grandpa calls it "a treasure": he loves it.', 'Leo sees "rust and a cracked window": he sees its problems.', 'Same truck, different feelings.', 'Grandpa values the truck; Leo thinks it is junk.'], a: 'Grandpa loves the truck; Leo thinks it is old junk.', careful: 'Pronouns inside dialogue do not tell you the narrator\'s point of view. "I" in a quote is just a character speaking.' },
        { title: 'narrator', q: '"Sam opened the box. He gasped." Who is telling the story?', steps: ['The narration says "Sam" and "He."', 'The narrator is not Sam and is not in the story.', 'That is third person.', 'An outside narrator tells the story.'], a: 'a third-person narrator outside the story' }],
      ex: { q: '"My stomach flipped as I stepped up to the diving board." What point of view is this?', a: 'first person', why: 'The narrator says "my" and "I."\nThe narrator is a character telling their own story.\nThat is first person.\nWhy? First person uses I, me and my outside of quotation marks.' }, wrong: ['third person', 'second person', 'no point of view'],
      tip: 'First person feels like a diary; third person feels like a camera.' }),
    T({ title: 'How events connect', re: 'why did|because|cause|happen next|turning point|climax|resolved|problem', emoji: '🔗',
      hook: 'In a good plot, each event causes the next one, like dominoes. The climax is the most exciting moment, when the problem turns.',
      pic: ['Problem: the class pet hamster escapes', '→ kids search the room (rising action)', '→ Ava hears squeaking in the piano (climax)', '→ the hamster is safe in its cage (resolution)'], cap: 'Problem → rising action → climax → resolution.',
      steps: ['Find the main problem.', 'List the key events in order.', 'For each event, ask "Why did this happen?" The answer is often the event before it.', 'Find the climax (the turning point) and the resolution (how the problem is solved).'],
      watch: [{ q: '"The storm knocked out the power. With no lights, Jada found Grandma\'s old candles. By candlelight, she found Grandma\'s lost letters." Why did Jada find the letters?', steps: ['Work backward from the letters.', 'She found them by candlelight.', 'She used candles because the power was out.', 'The power was out because of the storm. So the storm led to finding the letters.'], a: 'The storm caused a power outage, so she used candles and found the letters.', careful: 'The answer must be IN the story. Do not guess a reason the text does not show.' },
        { title: 'climax', q: 'A team trails all game. With one second left, Rosa shoots and scores. The team celebrates. What is the climax?', steps: ['The climax is the turning point, the most tense moment.', 'The team is losing until one moment changes everything.', 'That moment is Rosa\'s last-second shot.', 'The celebration is the resolution.'], a: 'Rosa\'s last-second shot' }],
      ex: { q: '"Ben forgot to water his bean plant. Its leaves drooped. He watered it every day after that, and it grew tall." What caused Ben to start watering every day?', a: 'He saw the leaves droop after he forgot to water.', why: 'First he forgot to water.\nThat made the leaves droop.\nSeeing that, he changed and watered daily.\nWhy? Each event causes the next one.' }, wrong: ['His teacher told him to.', 'It started raining.', 'The plant grew tall.'],
      tip: 'Connect events with "so" and "because": he forgot, SO the leaves drooped.' })
  ],
  main: [
    T({ title: 'Writing a summary', re: 'summary|summarize|best summary', emoji: '📝',
      hook: 'A summary is a short retelling of the most important ideas, in your own words. It is like a movie trailer, not the whole movie.',
      pic: ['✅ central idea', '✅ 2-3 key details, in order', '❌ your opinion', '❌ tiny details, quotes, examples'], cap: 'Keep it short and fair.',
      steps: ['Start with the central idea (for a story: who wants what, and the problem).', 'Add only the most important details, in order.', 'Leave out small details, examples and your opinions.', 'Use your own words, and check that it covers the beginning, middle and end.'],
      watch: [{ q: 'An article explains that sea otters eat sea urchins, urchins eat kelp, and so otters help kelp forests grow. Which is the best summary?', steps: ['Central idea: otters help kelp forests.', 'Key detail: otters eat urchins.', 'Key detail: fewer urchins means more kelp.', '"Sea otters help kelp forests by eating the urchins that destroy kelp."'], a: 'Sea otters help kelp forests by eating the urchins that destroy kelp.', careful: 'A choice can be true but too narrow. "Otters eat urchins" leaves out WHY it matters.' },
        { title: 'leave out opinions', q: 'Which sentence should NOT be in a summary of a story about a girl who learns to swim?', steps: ['A summary tells what happens.', '"Lena practiced every day" is a key event.', '"I think swimming is the best sport" is an opinion.', 'The opinion does not belong.'], a: 'I think swimming is the best sport.' }],
      ex: { q: 'Which is the best summary of a story where a boy loses his dog, searches the town, and finds it at the firehouse?', a: 'A boy searches his town for his lost dog and finally finds it at the firehouse.', why: 'It tells the problem (lost dog).\nIt tells the key action (searching) and the ending (found at the firehouse).\nIt has no opinions or tiny details.\nWhy? A summary covers beginning, middle and end briefly.' }, wrong: ['The dog had brown spots.', 'This is the best dog story ever.', 'The firehouse was on Main Street.'],
      tip: 'Try "Somebody wanted ___, but ___, so ___, then ___."' })
  ],
  struct: [
    T({ title: 'Using text features', re: 'heading|caption|diagram|bold|glossary|sidebar|table of contents|timeline|map|chart|graph', emoji: '🗺️',
      hook: 'Text features are shortcuts. Headings, captions, diagrams and bold words help you find and understand information fast.',
      pic: ['Heading → what a section is about', 'Caption → explains a picture', 'Diagram → shows parts with labels', 'Bold word → important; look in the glossary'], cap: 'Each feature has a job.',
      steps: ['Name the feature the question asks about.', 'Remember its job.', 'Find what the feature adds that the paragraphs do not.', 'Answer how it helps the reader understand.'],
      watch: [{ q: 'An article about volcanoes has a diagram with labels: "magma chamber," "vent," "crater." How does it help?', steps: ['A diagram shows parts with labels.', 'It shows where each part of a volcano is.', 'Words alone would be harder to picture.', 'It helps readers see the parts of a volcano and where they are.'], a: 'It shows where each part of a volcano is.', careful: 'Do not just say "it gives information." Say WHAT information and how it helps.' },
        { title: 'heading', q: 'Under which heading would you find what owls eat: "Night Hunters," "Owl Homes" or "Baby Owls"?', steps: ['Eating is about hunting for food.', '"Night Hunters" is about how owls catch food.', 'The other headings are about homes and babies.', 'Look under "Night Hunters."'], a: 'Night Hunters' }],
      ex: { q: 'Under a photo of a giant tortoise, it says "Some tortoises live more than 150 years." What is this text feature?', a: 'a caption', why: 'The words are under a photo.\nThey explain something about the picture.\nWords that explain a picture are a caption.\nWhy? Captions connect pictures to facts.' }, wrong: ['a heading', 'a glossary', 'a table of contents'],
      tip: 'Before reading, skim the features. They are a map of the text.' })
  ],
  author: [
    T({ title: 'Comparing two texts on one topic', re: 'both|Text 1|Text 2|two (texts|authors|passages)|compare|differ', emoji: '⚖️',
      hook: 'Two authors can write about the same topic and give different facts, focus on different parts, or have opposite opinions.',
      pic: ['Topic: school uniforms', 'Text 1: uniforms save families money', 'Text 2: uniforms limit self-expression', '↳ same topic, different points of view'], cap: 'Compare focus, facts and point of view.',
      steps: ['Name the shared topic.', 'Find each author\'s main point or claim.', 'Look for what is the same (shared facts) and what is different (focus, opinion, details).', 'Use evidence from both texts in your answer.'],
      watch: [{ q: 'Text 1 says zoos protect endangered animals. Text 2 says animals belong in the wild. How do the authors differ?', steps: ['Topic for both: zoos.', 'Text 1\'s view: zoos help animals.', 'Text 2\'s view: animals should live in the wild.', 'They disagree about whether zoos are good for animals.'], a: 'Text 1 supports zoos; Text 2 thinks animals belong in the wild.', careful: 'Answer about BOTH texts. An answer that only describes one text is not a comparison.' },
        { title: 'firsthand and secondhand', q: 'Text 1 is a diary by a girl who saw the first moon landing on TV. Text 2 is an encyclopedia article. What can Text 1 show that Text 2 cannot?', steps: ['Text 1 is firsthand: she was there.', 'It shows her feelings and what it was like to watch.', 'The encyclopedia gives facts and dates.', 'Text 1 shows a personal experience and feelings.'], a: 'personal feelings about watching it happen' }],
      ex: { q: 'Two articles about bats: one explains how bats help farmers by eating bugs; the other explains how bats find food in the dark. What do both texts share?', a: 'They are both about bats and how they eat.', why: 'Text 1 focuses on bats eating bugs that hurt crops.\nText 2 focuses on how bats find food.\nBoth are about bats and food.\nWhy? A shared topic can have different focuses.' }, wrong: ['They both are about farmers.', 'They disagree about bats.', 'They are both stories.'],
      tip: 'Make a quick two-column chart: Text 1 | Text 2.' })
  ],
  theme: [
    T({ title: 'Theme in poems and myths', re: 'poem|myth|fable|folktale|legend|message|lesson', emoji: '🏛️',
      hook: 'Fables, myths and folktales from around the world often teach the same lessons, like being honest or not being greedy.',
      pic: ['Fable: a greedy dog drops its bone chasing a reflection', 'Folktale: a farmer wishes for more gold and loses everything', '↳ shared theme: greed can make you lose what you have'], cap: 'Different stories, one lesson.',
      steps: ['Find what the main character wants and does.', 'Find what happens because of it (a reward or a consequence).', 'State the lesson as a full sentence about people in general.', 'For two stories, check that the theme fits both.'],
      watch: [{ q: 'A fable: Tortoise races Hare. Hare naps; Tortoise keeps going and wins. What is the theme?', steps: ['Hare is fast but lazy and overconfident.', 'Tortoise is slow but steady.', 'Tortoise wins because he never stops.', 'Theme: slow and steady effort can win.'], a: 'Steady effort can beat speed and talent.', careful: 'A theme is never just a topic like "racing." It is a full message.' },
        { title: 'poem', q: 'A poem describes a seed that waits all winter, then blooms in spring. What message might it share?', steps: ['The seed waits patiently through a hard time.', 'Then something beautiful happens.', 'Turn it into a lesson about people.', 'Message: patience through hard times leads to good things.'], a: 'Patience through hard times leads to good things.' }],
      ex: { q: 'A myth: a king wishes everything he touches turns to gold, then cannot eat or hug his daughter. What is the theme?', a: 'Greed can cost you what matters most.', why: 'The king wanted more gold.\nHis wish took away food and family.\nThe lesson is about the cost of greed.\nWhy? The consequence shows what the story teaches.' }, wrong: ['Gold is shiny.', 'Kings are rich.', 'The king had a daughter.'],
      tip: 'Ask: "What would the author want ME to learn?"' })
  ]
};
for (const g of ['R3', 'R4', 'R5']){ const L = all[g]; if (!L) continue;
  for (const [id, ps] of Object.entries(parts)) if (L[id]) L[id].parts = (L[id].parts || []).concat(ps); }
}
