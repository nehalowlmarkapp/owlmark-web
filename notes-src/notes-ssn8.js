/* Owl Notes, Michigan grade 8 social studies (set HN8): the topics written for Michigan. The other topics are shared notes (see
   notes-ssz-share.js). Original wording; people in the examples are made up unless they are historical. SOURCES CHECKED: the facts
   come from the lessons and questions in public/items/hn8*.js, where each source is listed. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const NOTES = window.OWL_NOTES = window.OWL_NOTES || {}; const N = NOTES.HN8 = NOTES.HN8 || {};

N.slavery = { name: 'Slavery and resistance',
  big: 'In 1847, slave catchers came to a house in Marshall, Michigan, at dawn. Neighbors woke up and stood in the way. You can use this one morning to understand the whole subject: laws that treated people as property, and people who said no.',
  words: [['Enslaved person', 'A person held in slavery by force.'], ['Cotton gin', 'The 1793 machine that cleaned cotton quickly.'], ['Resistance', 'Fighting back, in large or small ways.'], ['Nat Turner', 'The leader of a rebellion in Virginia in 1831.'], ['Crosswhite family', 'The family that Marshall helped to escape in 1847.'], ['Fugitive Slave Act', 'The 1850 law that made it harder to escape and to help.']],
  rules: ['The cotton gin made cotton pay, so planters wanted more land and more forced labor.', 'After 1808 people could not be brought in by law, but they were still sold inside the country.', 'Quiet resistance: slow work, family stories, learning to read in secret.', 'Open resistance: Nat Turner\'s rebellion. Harsher laws followed.', 'The Crosswhite case was one of the reasons why slaveholders asked for the law of 1850.'],
  pic: K.flow([['1793', 'cotton gin'], ['1808', 'import ban'], ['1831', 'Nat Turner'], ['1847', 'Marshall'], ['1850', 'harsher law']]), cap: 'Slavery grew, and so did resistance.',
  ex: { q: 'Why did slavery grow after a machine that saved work?', steps: ['The gin cleaned cotton much faster than hands could.', 'So planters could sell more cotton and planted more of it.', 'People still had to plant and pick it by hand.'], a: 'Planters forced more people to grow more cotton.' },
  ex2: { q: 'Test style. A court made the people of Marshall pay for the escape. What effect might this have on neighbors in other towns?', steps: ['Some would be afraid to help.', 'Others would be angry that the law reached into a free state.', 'A good answer can give both.'], a: 'It frightened some helpers, and it turned others more strongly against slavery.' },
  watch: 'Be careful not to say that enslaved people "did nothing" before the war. Most resistance was quiet, because open resistance could mean death.',
  tip: 'Gin, ban, revolt, rescue, law.',
  life: 'You can use this story when someone says that one town cannot make a difference.',
  test: 'Expect a newspaper notice, a graph of cotton or a court record, and a question about causes, effects or resistance.',
  links: ['sections', 'reform', 'civilwar'],
  quick: [['What did the cotton gin do?', 'It cleaned cotton quickly'], ['Which Michigan town helped the Crosswhite family?', 'Marshall'], ['Who led a rebellion in 1831?', 'Nat Turner'], ['Give one example of quiet resistance.', 'Slow work, keeping family stories or learning to read'], ['Challenge: Michigan was a free state. Why was the family not safe there?', 'The law let slaveholders take people back from free states']] };

N.west = { name: 'Moving west',
  big: 'Two families look at the same wagon in 1850. One family is inside it and sees a new start. The other family stands on a hill and sees strangers on its land. You need both views to understand the West.',
  words: [['Manifest Destiny', 'The belief that the nation should reach the Pacific.'], ['Annex', 'To add land to a country.'], ['Gold rush', 'The race to California in 1849.'], ['Homestead Act', 'The 1862 law that offered 160 acres to settlers.'], ['Reservation', 'Land set aside for a Native nation.'], ['Mexican Cession', 'The land that Mexico gave up in 1848.']],
  rules: ['Manifest Destiny told people that growth was right and certain.', '1846 to 1848: war with Mexico. Mexico lost about half of its land.', '1849: tens of thousands of miners came to California. Many Native people were killed or driven off.', '1862: the Homestead Act gave land to people who farmed it for five years.', 'Each time, ask who gained and who lost.'],
  pic: tbl(['Event', 'Who gained', 'Who lost'], [['War with Mexico', 'The United States', 'Mexico, Native nations'], ['Gold rush', 'Some miners, many shops', 'Native Californians'], ['Homestead Act', 'Settlers', 'Plains nations']]), cap: 'Three events, one pattern.',
  ex: { q: 'Why did many shopkeepers earn more than miners in the gold rush?', steps: ['Most miners found little gold.', 'All of them needed food, boots and shovels.', 'A shop could charge high prices.'], a: 'Everyone had to buy supplies, but few found much gold.' },
  ex2: { q: 'Test style. A family had lived near Santa Fe for four generations. In 1848 its home was suddenly in another country. What had happened?', steps: ['The family did not move.', 'Look for an event in 1848 about land.', 'The border moved after a war.'], a: 'Mexico had to give up the Southwest to the United States.' },
  watch: 'Be careful not to say that everyone in the West came from the East. Native nations and Mexican families were already there.',
  tip: 'Idea, war, gold, land.',
  life: 'You can test a word like destiny. When someone says that a thing was "meant to happen," ask who chose it.',
  test: 'Expect a map of growth or a painting of settlers, and a question about point of view or effects.',
  links: ['sections', 'regions', 'century'],
  quick: [['What was Manifest Destiny?', 'The belief that the nation should reach the Pacific'], ['Which war ended in 1848?', 'The war with Mexico'], ['How many acres did the Homestead Act offer?', '160'], ['What drew people to California in 1849?', 'Gold'], ['Challenge: How did new land lead to new arguments about slavery?', 'Each new state could be free or slave, and that changed the balance in the Senate']] };

N.century = { name: 'America in 1800 and 1898',
  big: 'Put two photographs side by side: you at age three and you today. What changed? What stayed the same? You can do this with a country, too. Between 1800 and 1898 the United States grew up, but not every problem was solved.',
  words: [['Compare', 'To tell how two things are alike and different.'], ['Continuity', 'Something that stays the same over time.'], ['Industrialization', 'The change from making things by hand to making them in factories.'], ['Urban', 'Of a city.'], ['Rural', 'Of the country, not the city.'], ['Overseas', 'Across the ocean.']],
  rules: ['People: about 5 million in 1800 and about 76 million in 1900.', 'States: 16 in 1800 and 45 by the end of the century.', 'Work: mostly farms, then farms and factories.', 'Rights: slavery ended, but equality did not follow. Women could not vote in most states.', 'World: after a war with Spain in 1898, the country held Puerto Rico, Guam and the Philippines.'],
  pic: tbl(['', '1800', 'About 1900'], [['People', '5 million', '76 million'], ['States', '16', '45'], ['Largest city', 'About 60,000', 'More than 3 million'], ['Travel', 'Horse, sail', 'Railroad, steamship']]), cap: 'Compare one row at a time.',
  ex: { q: 'About how many times as large was the population in 1900?', steps: ['76 million ÷ 5 million.', '5 × 15 = 75.', 'So the answer is a little more than 15.'], a: 'About 15 times as large' },
  ex2: { q: 'Test style. Which change best explains why cities grew: factories, new states or the war with Spain?', steps: ['People move to where the work is.', 'Factories were built mostly in cities.', 'Railroads brought in food and carried out goods.'], a: 'Factories' },
  watch: 'Be careful not to write that everything got better, or worse. Name a group, and say what changed for that group.',
  tip: 'People, places, work, rights, world.',
  life: 'You can use the same five words to compare your town today with your town when your grandparents were young.',
  test: 'Expect a table with two dates, and a question about change, continuity or cause.',
  links: ['west', 'recon', 'sections'],
  quick: [['How many states were there in 1900?', '45'], ['Which war was fought in 1898?', 'The war with Spain'], ['What does urban mean?', 'Of a city'], ['Name one thing that did not change enough.', 'Women still could not vote in most states'], ['Challenge: Give one change that helped some people and hurt others.', 'Railroads helped farmers and factories sell goods, but they helped to take land from Native nations']] };

N.nomads = { name: 'Herders, trade and shared ideas',
  big: 'You may think that all powerful people in history lived in palaces. Some of the strongest lived in tents. They moved with horses and sheep over wide grasslands. Farmers feared them, traded with them and learned from them.',
  words: [['Pastoral nomads', 'People who move with herds to find grass.'], ['Steppe', 'A wide, dry grassland.'], ['Settled', 'Living in one place.'], ['Diffusion', 'The spread of ideas and skills from people to people.'], ['Xiongnu', 'The herding people north of Han China.'], ['Phoenicians', 'The sea traders whose letters spread around the Mediterranean.']],
  rules: ['Dry grassland is good for herds and poor for crops.', 'Herders had horses and hides. Farmers had grain and silk.', 'When trade stopped, raids and wars often began.', 'The Han rulers sometimes fought the Xiongnu and sometimes sent them silk and grain.', 'Riding, metalwork and letters spread as people met.'],
  pic: tbl(['', 'Herders', 'Farmers'], [['Land', 'Dry grassland', 'River valleys'], ['Homes', 'Tents', 'Houses, cities'], ['Had', 'Horses, hides', 'Grain, silk'], ['Wanted', 'Grain, silk', 'Horses, hides']]), cap: 'Each side had what the other side wanted.',
  ex: { q: 'Why did herders live in tents?', steps: ['The grass in one place is soon eaten.', 'So the family and the animals must move.', 'A tent can be packed and carried.'], a: 'They had to move often, and a tent can move with them.' },
  ex2: { q: 'Test style. Greek letters look like those of the Phoenicians. What is the best explanation?', steps: ['The Phoenicians were traders who sailed all over the Mediterranean.', 'Greeks met them and saw their writing.', 'They borrowed the letters and changed them.'], a: 'The idea spread through trade.' },
  watch: 'Be careful with the word wander. Nomads did not travel without a plan. They often used the same paths each year.',
  tip: 'Trade when you can, raid when you cannot.',
  life: 'You use a result of diffusion right now. The letters in this sentence go back to those traders.',
  test: 'Expect a map of the steppe or a short text, and a question about trade, conflict or the spread of ideas.',
  links: ['rivers', 'routes', 'empires'],
  quick: [['What did herders often trade to farmers?', 'Horses and hides'], ['What is diffusion?', 'The spread of ideas and skills'], ['Which people lived north of Han China?', 'The Xiongnu'], ['What is a steppe?', 'A wide, dry grassland'], ['Challenge: Why might a ruler send gifts to an enemy?', 'Gifts could cost less than a war, and they could keep the peace']] };

N.byzantium = { name: 'The Byzantine Empire',
  big: 'Rome fell in 476. That is only half true. The western half fell. In the east, people went on calling themselves Romans for almost a thousand years. Their capital was Constantinople, the city that you know as Istanbul.',
  words: [['Constantinople', 'The capital that Constantine opened in 330.'], ['Byzantine', 'The later name for the eastern Roman Empire.'], ['Justinian', 'The emperor who collected Roman law in the 500s.'], ['Hagia Sophia', 'The great church with a huge dome.'], ['Theodora', 'Justinian\'s wife, who helped to rule.'], ['Orthodox Church', 'The Christian church of the east.']],
  rules: ['The empire was too large for one ruler, so it was divided.', 'The west had weak rulers, little money and many attacks. It fell in 476.', 'The east had rich trade, water around its capital and thick walls. It lasted.', 'It kept Roman law and emperors, but it spoke Greek and was Christian.', '1453: the Ottoman Turks took Constantinople.'],
  pic: K.flow([['330', 'new capital'], ['476', 'west falls'], ['500s', 'Justinian'], ['1054', 'church splits'], ['1453', 'city taken']]), cap: 'The east lasted almost 1,000 years longer.',
  ex: { q: 'How many years passed between the fall of the west and the fall of Constantinople?', steps: ['The west fell in 476.', 'The city fell in 1453.', '1453 − 476 = 977.'], a: '977 years' },
  ex2: { q: 'Test style. Why was Constantinople in such a good place?', steps: ['It stands between Europe and Asia.', 'Ships from the Black Sea to the Mediterranean must pass it.', 'Water protects it on three sides.'], a: 'It could control trade, and it was easy to defend.' },
  watch: 'Be careful with the name. "Byzantine" is a word that later historians used. The people called themselves Romans.',
  tip: 'Roman law, Greek words, Christian faith.',
  life: 'You are touched by Justinian\'s work. Many countries built their laws on the Roman laws that he saved.',
  test: 'Expect a map or a picture of Hagia Sophia, and a question about what was kept from Rome and what changed.',
  links: ['empires', 'religions', 'classical'],
  quick: [['Which half of the Roman Empire fell in 476?', 'The western half'], ['Which language did the Byzantines mostly speak?', 'Greek'], ['Who collected Roman law?', 'Justinian'], ['Who took Constantinople in 1453?', 'The Ottoman Turks'], ['Challenge: Name two reasons why the east lasted longer than the west.', 'It was richer from trade, and its capital was protected by water and walls']] };

N.namerica = { name: 'The Americas before 1500',
  big: 'Around the year 1100, one of the largest towns north of Mexico stood near the place where St. Louis is now. It had wide squares, huge hills of earth and thousands of people. You may never have heard its name. It was Cahokia.',
  words: [['Cahokia', 'The city of mounds near the Mississippi River.'], ['Mound', 'A hill of earth that people build.'], ['Ancestral Pueblo', 'The people who built stone homes in the Southwest.'], ['Haudenosaunee', 'Five nations in New York joined by a Great Law of Peace.'], ['Inca', 'The empire in the Andes Mountains.'], ['Aztec', 'The empire in the center of Mexico.']],
  rules: ['Each people used what its land offered: soil, stone, forests or mountains.', 'Corn came from Mexico, and nearly all of these peoples grew it.', 'Trade linked faraway places. Copper from Lake Superior went far to the south.', 'Governments were different, from councils to emperors.', 'The Inca joined their empire with thousands of miles of roads.'],
  pic: tbl(['People', 'Place', 'Known for'], [['Cahokia', 'Mississippi valley', 'Mounds, trade'], ['Ancestral Pueblo', 'Dry Southwest', 'Stone homes'], ['Haudenosaunee', 'Forests of New York', 'Great Law of Peace'], ['Aztec', 'Mexico', 'Island capital'], ['Inca', 'Andes', 'Roads, terraces']]), cap: 'Five ways of life on two continents.',
  ex: { q: 'What does Monks Mound tell us about the government of Cahokia?', steps: ['It is a huge hill of soil that was carried in baskets.', 'That needed thousands of loads, a plan and food for the workers.', 'So someone could organize many people.'], a: 'Strong leaders could organize a large project.' },
  ex2: { q: 'Test style. Copper from Lake Superior is found in a grave hundreds of miles to the south. What is the best conclusion?', steps: ['The copper did not come from that place.', 'Someone carried it or passed it on.', 'One object is evidence of contact.'], a: 'People were linked by long trade routes.' },
  watch: 'Be careful not to write "Native Americans lived in" one kind of home. There was no single way of life. Name the people and the place.',
  tip: 'Mounds, stone, council, island, roads.',
  life: 'You eat gifts from these peoples: corn, tomatoes, potatoes, beans and chocolate.',
  test: 'Expect a map or a photograph of a site, and a question about how people used the land or what the evidence shows.',
  links: ['early', 'africa', 'environment'],
  quick: [['Near which modern city was Cahokia?', 'St. Louis'], ['Which group was joined by the Great Law of Peace?', 'The Haudenosaunee'], ['Which crop spread north from Mexico?', 'Corn'], ['Which empire was in the Andes?', 'The Inca'], ['Challenge: Why were roads so important to the Inca?', 'They let the ruler send armies, food and messages across high mountains']] };

N.energy = { name: 'Energy and supply chains',
  big: 'You turn on a light. Somewhere, a plant burns gas, a river turns a wheel or the sun shines on a panel. Each way has a price, and the price is not only money. Your phone has a longer story still: it may have crossed several oceans.',
  words: [['Renewable', 'Replaced quickly by nature, such as wind and sun.'], ['Nonrenewable', 'Used up faster than nature can replace it, such as coal and gas.'], ['Carbon dioxide', 'A gas from burning fuel that warms the Earth.'], ['Supply chain', 'The path from a resource to a factory to a store.'], ['Benefit', 'Something good that you get.'], ['Cost', 'What you give up or pay.']],
  rules: ['Coal and gas: steady power, but they release carbon dioxide.', 'Nuclear: almost no carbon dioxide, but dangerous waste.', 'Wind and solar: clean, but not steady. Water power: clean, but dams change rivers.', 'Places choose what fits their land, money and needs.', 'In a supply chain, a problem at one step affects all the steps after it.'],
  pic: K.bars([['Natural gas', 41], ['Renewables', 24], ['All others', 35]], 50, 'Electricity in the United States, 2025 (percent)', 10), cap: 'All others are mostly nuclear and coal.',
  ex: { q: 'Use the graph. How much larger is the share of natural gas than the share of renewables?', steps: ['Natural gas: 41 percent. Renewables: 24 percent.', '41 − 24 = 17.', 'The unit is percentage points.'], a: '17 percentage points' },
  ex2: { q: 'Test style. A dry, sunny country has no rivers and buys all of its oil. Which source should it look at first?', steps: ['Look at what the country has: strong sun.', 'Water power needs rivers, so cross it out.', 'Think about the night, too.'], a: 'Solar power, with a plan for storing power at night' },
  watch: 'Be careful with the word renewable. It does not mean that there is no cost. It means that nature replaces it quickly.',
  tip: 'Steady, clean, cheap: hard to get all three.',
  life: 'You can follow one thing that you own back along its chain. Where was the cotton in your shirt grown?',
  test: 'Expect a graph of energy sources or a map of a supply chain, and a question about costs, benefits or effects.',
  links: ['trade', 'environment', 'cooperation'],
  quick: [['Name two renewable sources.', 'Wind, sun or water'], ['What is a cost of nuclear power?', 'Dangerous waste'], ['What is a supply chain?', 'The path from a resource to a factory to a store'], ['Is natural gas renewable?', 'No'], ['Challenge: A flood closes one factory that makes a small car part. Why might car plants in other countries stop?', 'A car cannot be finished without every part, so the rest of the chain has to wait']] };

(window.OWL_NOTE_GROUPS = window.OWL_NOTE_GROUPS || {}).HN8 = { subject: 'Social Studies', state: 'Michigan', code: 'MI', groups: [
  ['United States history', ['articles', 'convention', 'constitution', 'presidents', 'parties', 'regions', 'slavery', 'west', 'reform', 'sections', 'civilwar', 'recon', 'century']],
  ['World history to 1500', ['early', 'rivers', 'nomads', 'classical', 'empires', 'routes', 'religions', 'byzantium', 'africa', 'namerica']],
  ['World geography', ['maps', 'data', 'physical', 'settle', 'culture', 'connect', 'environment']],
  ['Civics and economics', ['govtypes', 'cooperation', 'systems', 'trade', 'energy']]] };
(window.OWL_NOTE_FREE = window.OWL_NOTE_FREE || {}).HN8 = ['slavery', 'nomads', 'constitution', 'civilwar', 'recon', 'maps', 'settle', 'govtypes'];
})();
