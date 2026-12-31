/* Owl Notes, Delaware grade 5 social studies (set HD5): economics and geography. Written for 10 and 11 year olds.
   Keys match the topic ids of bank HD5. Original wording; people and islands in the examples are made up. SOURCES CHECKED: the facts
   come from the lessons and questions in public/items/hd*.js, where each source is listed. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const NOTES = window.OWL_NOTES = window.OWL_NOTES || {}; const N = NOTES.HD5 = NOTES.HD5 || {};

N.market = { name: 'Supply, demand and prices',
  big: 'You may have seen umbrellas cost more on a rainy day at a street stand. The umbrella did not change. The number of people who wanted one did. Prices go up and down because of two things: how much people want to buy, and how much there is to sell.',
  words: [['Demand', 'How much of something people want to buy.'], ['Supply', 'How much of something is for sale.'], ['Price', 'The money you pay for something.'], ['Market', 'Any place where people buy and sell.'], ['Buyer', 'A person who pays for something.'], ['Seller', 'A person who offers something for sale.']],
  rules: ['Demand is about buyers. Supply is about sellers.', 'More demand pushes the price up. Less demand pushes it down.', 'More supply pushes the price down. Less supply pushes it up.', 'When something happens, first ask, "Does this change what buyers want or what sellers have?"', 'Then ask, "Is there more of it or less of it?"'],
  pic: tbl(['What happens', 'What changes', 'Price'], [['A movie makes toy dragons popular', 'More demand', '↑ up'], ['A toy goes out of style', 'Less demand', '↓ down'], ['Farmers grow a huge corn crop', 'More supply', '↓ down'], ['A storm sinks crab boats', 'Less supply', '↑ up']]), cap: 'Four stories and what each does to the price.',
  ex: { q: 'A storm sinks many crab boats. What happens to the price of crabs?', steps: ['Ask what changed. Fewer boats can catch fewer crabs, so it is supply.', 'Ask which way. There are fewer crabs, so supply went down.', 'Less supply pushes the price up.'], a: 'The price goes up.' },
  ex2: { q: 'Test style. In October many people want pumpkins. On November 1 very few people do. What will a store most likely do with its last pumpkins, and why?', steps: ['Ask what changed. Fewer people want pumpkins, so it is demand.', 'Demand went down.', 'Less demand pushes the price down.'], a: 'The store will lower the price, because demand has gone down.' },
  watch: 'In the crab story, people do not want more crabs than before. Be careful not to say that demand went up. Only the supply changed.',
  tip: 'Buyers or sellers? More or less? Answer both, and you know the price.',
  life: 'You can use this to save money. Winter coats often cost less in spring, when few people want one.',
  test: 'Expect a short story about weather, a new fad or a big harvest. The question asks what happens to the price and why.',
  links: ['choices', 'trade', 'systems'],
  quick: [['Is demand about buyers or sellers?', 'Buyers'], ['More people want the same number of bikes. What happens to the price?', 'It goes up'], ['A farm has twice as many peaches as last year. What happens to the price?', 'It goes down'], ['What is supply?', 'How much of something is for sale'], ['Challenge: A bug ruins the apple crop, and the same week a story says apples are good for you. What happens to the price, and why?', 'It goes up for two reasons: supply went down and demand went up']] };

N.choices = { name: 'Choices of buyers and producers',
  big: 'You have $12, and you want a book and a movie ticket that each cost $12. You cannot have both, so you must choose. Families, stores and farmers all have the same problem. Economics is the study of how people make those choices.',
  words: [['Scarcity', 'Not having enough for everything people want.'], ['Opportunity cost', 'The next best thing you give up when you choose.'], ['Consumer', 'A person who buys things.'], ['Producer', 'A person who makes or sells things.'], ['Profit', 'The money you earn minus what it cost you.'], ['Resource', 'Something used to make or do things, such as land or time.']],
  rules: ['Money, time and land all run out. That is scarcity, and it makes people choose.', 'Each choice has an opportunity cost. If you buy the book and skip the movie, the movie is the cost.', 'The same person can be both. A baker sells bread and buys flour.', 'Profit = money earned − cost.', 'Producers make more of what earns a profit. In 1923 a Delaware farmer sold extra chickens at a profit, and soon hundreds of farms did the same.'],
  pic: K.flow([['Scarcity', '$12, two wishes'], ['Choice', 'you buy the book'], ['Opportunity cost', 'the movie you gave up']]), cap: 'Every choice means giving something up.',
  ex: { q: 'A shop buys hats for $4 each and sells them for $9 each. What is the profit on each hat?', steps: ['Find what the shop earns: $9.', 'Find what the hat cost the shop: $4.', 'Subtract: 9 − 4 = 5.'], a: '$5' },
  ex2: { q: 'Test style. Leo can play soccer or join the art club. Both meet on Tuesday. He picks soccer. What is his opportunity cost?', steps: ['Ask what is scarce. Leo has only one Tuesday afternoon.', 'Ask what he chose: soccer.', 'Ask what he gave up.'], a: 'The art club' },
  watch: 'Profit is not the selling price. Be careful to take away the cost first.',
  tip: 'Ask, "What did I give up?" The answer is the opportunity cost.',
  life: 'You make choices like this each afternoon. An hour of games is an hour that you cannot spend reading or playing outside.',
  test: 'Expect a story about a person with a choice, or a table of costs and prices. You may need to subtract to find a profit.',
  links: ['market', 'banks', 'systems'],
  quick: [['What is scarcity?', 'Not having enough for everything people want'], ['Is a person who buys shoes a consumer or a producer?', 'A consumer'], ['A pie costs $6 to make and sells for $10. What is the profit?', '$4'], ['Mia saves her money and does not buy a game. What is her opportunity cost?', 'The game'], ['Challenge: Can a farmer be both a producer and a consumer? Explain.', 'Yes. The farmer sells crops as a producer and buys seeds and tools as a consumer']] };

N.banks = { name: 'Banks, saving and borrowing',
  big: 'Some people have money that they do not need today. Others need money now, to buy a home or start a shop. A bank is like a bridge between them. It keeps money safe for savers and lends some of it to borrowers.',
  words: [['Save', 'To keep money for later.'], ['Borrow', 'To use money now and pay it back later.'], ['Loan', 'Money that a person borrows.'], ['Interest', 'A payment for using someone else\'s money.'], ['Account', 'A record of the money you keep at a bank.'], ['Insurance', 'A promise to pay you back if something goes wrong.']],
  rules: ['A saver lets the bank use the money, so the bank pays the saver interest.', 'A borrower uses the bank\'s money, so the borrower pays interest to the bank.', 'The bank charges borrowers more than it pays savers. That is how it earns money.', 'To find what a borrower pays back, add the loan and the interest.', 'If an insured bank fails, the government\'s insurance pays the savers back.'],
  pic: K.flow([['Saver', 'puts money in'], ['Bank', 'keeps it safe'], ['Borrower', 'gets a loan'], ['Bank', 'gets loan plus interest']]), cap: 'Money moves from savers to borrowers and back.',
  ex: { q: 'Tia borrows $200 and must pay $10 in interest. How much does she pay back in all?', steps: ['Start with the loan: $200.', 'Add the interest: $10.', '200 + 10 = 210.'], a: '$210' },
  ex2: { q: 'Test style. A bank pays savers $2 for each $100 and charges borrowers $7 for each $100. How much does the bank keep for each $100 that it lends?', steps: ['The borrower pays the bank $7.', 'The bank pays the saver $2.', '7 − 2 = 5.'], a: '$5, which helps to pay its workers and earn a profit.' },
  watch: 'Both savers and borrowers hear the word interest. Be careful to ask who is using whose money. A borrower pays interest. A saver is paid interest.',
  tip: 'Save and earn. Borrow and pay.',
  life: 'You can open a savings account while you are still in school, with a grown-up\'s help. Your money will grow a little each year.',
  test: 'Expect a story about a saver or a borrower, with a small addition or subtraction problem inside it.',
  links: ['choices', 'systems', 'market'],
  quick: [['Who earns interest from a bank?', 'A saver'], ['What is a loan?', 'Money that a person borrows'], ['You borrow $50 and pay $5 in interest. How much do you pay back?', '$55'], ['What protects savers if an insured bank fails?', 'The government\'s insurance'], ['Challenge: Why would a person borrow money for a home and pay extra for it?', 'The person can live in the home now and not wait many years to save the whole price']] };

N.systems = { name: 'Ways to make and exchange goods',
  big: 'Who decides what is for lunch at your house? Maybe it is what your family always eats, or what you ask for, or what one grown-up says. Countries decide what to make in the same three ways: by custom, by buyers and sellers, or by the government.',
  words: [['Economy', 'The way a place makes, sells and uses things.'], ['Traditional economy', 'People do what their families have always done.'], ['Market economy', 'Buyers and sellers decide.'], ['Command economy', 'The government decides.'], ['Barter', 'Trading goods for goods without money.'], ['Assembly line', 'A row of workers who each do one step.']],
  rules: ['To name an economy, ask one question: Who decides?', 'To make anything, you need nature, workers and tools. A bakery needs wheat, bakers and ovens.', 'Better tools and new ways of working let people make more. The assembly line made cars quickly and at a lower cost.', 'Barter works only when each person wants what the other one has.', 'Money makes trading easier, because everyone will take it.'],
  pic: tbl(['Economy', 'Who decides?', 'Example'], [['Traditional', 'Custom', 'A family weaves as its grandparents did'], ['Market', 'Buyers and sellers', 'A shop makes more of what sells'], ['Command', 'The government', 'Leaders tell farms what to grow']]), cap: 'Ask who decides, and you can name the economy.',
  ex: { q: 'You trade your apple for a friend\'s orange. What is this called?', steps: ['Ask what each person gave. Each one gave a good.', 'Ask if any money was used. It was not.', 'Name the trade.'], a: 'Barter' },
  ex2: { q: 'Test style. In a made-up land, leaders tell each farm what to grow and set all the prices. What kind of economy is it?', steps: ['Ask who decides. The leaders do.', 'The leaders are the government.', 'Match the government with its economy.'], a: 'A command economy' },
  watch: 'The government in the United States makes some rules, but be careful not to call it a command economy. Buyers and sellers make most of the choices.',
  tip: 'Custom, customers or command? The answer names the economy.',
  life: 'You help to run a market economy. When you and your friends buy more of one snack, the store orders more of it.',
  test: 'Expect a short story about a village or a country and a question asking what kind of economy it has, or a question about barter and money.',
  links: ['market', 'choices', 'trade'],
  quick: [['Who decides in a market economy?', 'Buyers and sellers'], ['What three things do you need to make a good?', 'Nature, workers and tools'], ['What is barter?', 'Trading goods for goods without money'], ['What did the assembly line do for cars?', 'It made them quickly and at a lower cost'], ['Challenge: You have a hat and want shoes. Your friend has shoes and wants a book. Why is money helpful here?', 'Barter fails, because your friend does not want your hat. Your friend would take money']] };

N.trade = { name: 'Trade between countries',
  big: 'Check the labels on your clothes and the stickers on your fruit. Your home is full of things from other countries. Countries trade for the same reason you trade snacks: each one has something that the other one wants.',
  words: [['Import', 'A good that comes in from another country.'], ['Export', 'A good that goes out to another country.'], ['Specialize', 'To make mostly what you do best.'], ['Depend on', 'To need someone or something.'], ['Tariff', 'A tax on goods from other countries.'], ['Cocoa', 'The bean that chocolate is made from.']],
  rules: ['An import comes in. An export goes out.', 'Countries specialize. West Africa has the right weather for cocoa. The United States has the land for soybeans.', 'When each place makes what it does best and trades, there is more for everyone.', 'Trade makes countries depend on each other. If a disease hurts cocoa trees in Ghana, chocolate costs more in Delaware.', 'A tariff is a tax on imports. It makes goods from other countries cost more.'],
  pic: tbl(['In one week', 'Boats', 'Nets'], [['Island A can make', '10', '2'], ['Island B can make', '3', '9']]), cap: 'Island A should make boats, and Island B should make nets. Then they should trade.',
  ex: { q: 'Look at the table. Which island should make boats, and why?', steps: ['Compare the boats: 10 for Island A and 3 for Island B.', 'Compare the nets: 2 for Island A and 9 for Island B.', 'Each island should make what it does best and trade for the rest.'], a: 'Island A, because it can make more boats.' },
  ex2: { q: 'Test style. The United States sells wheat to Egypt. Is the wheat an import or an export for the United States?', steps: ['Ask which country the question is about: the United States.', 'Ask which way the wheat goes. It goes out.', 'Goods that go out are exports.'], a: 'An export. In Egypt, the same wheat is an import.' },
  watch: 'The same good can have both names. Be careful to ask which country the question is about before you choose import or export.',
  tip: 'IMport goes IN. EXport goes to the EXit.',
  life: 'You can play detective at breakfast. The bananas on your table probably came to a port such as Wilmington on a ship.',
  test: 'Expect a table of what two places can make, or a story about a crop, and a question asking who should make what or why prices changed.',
  links: ['market', 'systems', 'usmap'],
  quick: [['Japan sells cars to the United States. For the United States, are they imports or exports?', 'Imports'], ['What does it mean to specialize?', 'To make mostly what you do best'], ['What is a tariff?', 'A tax on goods from other countries'], ['Why does West Africa grow cocoa?', 'It has the right weather'], ['Challenge: How could bad weather in one country change prices in yours?', 'The country has less to sell, so supply goes down and the price of that import goes up']] };

N.demap = { name: 'The map of Delaware',
  big: 'Could you draw Delaware from memory? It is easier than you think. Start with three counties, one on top of the other like blocks. Then add the water on the east side and the neighbors all around.',
  words: [['County', 'A part of a state with its own local government.'], ['Peninsula', 'Land with water on three sides.'], ['Bay', 'A part of the sea with land around much of it.'], ['Capital', 'The city where a government meets.'], ['Map scale', 'The guide that tells how far an inch on the map really is.'], ['Compass rose', 'The drawing that shows north, south, east and west.']],
  rules: ['From north to south, the counties are New Castle, Kent and Sussex.', 'Wilmington, the largest city, is in New Castle County. Dover, the capital, is in Kent County. The ocean beaches are in Sussex County.', 'Pennsylvania is to the north. New Jersey is to the east, across the water. Maryland is to the west and south.', 'The Delaware River flows into Delaware Bay, and the bay opens into the Atlantic Ocean.', 'Delaware is on the Delmarva Peninsula. The name comes from Delaware, Maryland and Virginia.'],
  pic: tbl(['Part of the state', 'County', 'Look for'], [['North', 'New Castle', 'Wilmington'], ['Middle', 'Kent', 'Dover, the capital'], ['South', 'Sussex', 'Ocean beaches, Lewes']]), cap: 'Three counties, from top to bottom.',
  ex: { q: 'On a map, 1 inch stands for 5 miles. Two towns are 4 inches apart. How far apart are they really?', steps: ['Read the scale: 1 inch is 5 miles.', 'There are 4 inches.', '4 × 5 = 20.'], a: '20 miles' },
  ex2: { q: 'Test style. A family drives from Wilmington to Dover and then to the beach at Lewes. Which way are they going, and which counties do they visit?', steps: ['Wilmington is in New Castle County, in the north.', 'Dover is in Kent County, in the middle.', 'Lewes is in Sussex County, in the south.'], a: 'They go south, through New Castle, Kent and Sussex Counties.' },
  watch: 'Be careful not to add when you use a map scale. Each inch stands for the same number of miles, so multiply.',
  tip: 'South and Sussex both start with S. Put Sussex at the bottom, and the other two are easy.',
  life: 'You can test yourself on your next car trip. Watch for the sign that says you have entered a new county.',
  test: 'Expect a map with letters on it and a question asking which letter marks a place, or a question about direction or distance.',
  links: ['usmap', 'regions', 'places'],
  quick: [['Which county is in the middle?', 'Kent County'], ['What is the capital of Delaware?', 'Dover'], ['Which state is north of Delaware?', 'Pennsylvania'], ['What is a peninsula?', 'Land with water on three sides'], ['Challenge: On a map, 1 inch is 10 miles. How many inches show a trip of 35 miles?', '3 and a half inches, because 3 × 10 = 30 and half an inch is 5 more']] };

N.usmap = { name: 'The map of the United States',
  big: 'Close your eyes and take a trip from the beach in Delaware to the beach in California. If you know what you pass on the way, you have a map in your head. Six big places in order are all you need to start.',
  words: [['Mountain range', 'A long row of mountains.'], ['Plain', 'A large area of flat land.'], ['Gulf', 'A large part of the ocean with land around much of it.'], ['Border', 'The line between two places.'], ['Mental map', 'The map that you carry in your head.'], ['Great Lakes', 'Five huge lakes near Canada.']],
  rules: ['From east to west: Atlantic Ocean, Appalachian Mountains, Mississippi River, Great Plains, Rocky Mountains, Pacific Ocean.', 'The Appalachians are older and lower. The Rockies are younger and higher.', 'The Mississippi River flows south through the middle of the country to the Gulf.', 'The Great Lakes are in the north, by Canada. The Rio Grande is in the south, by Mexico.', 'Washington, D.C., is the capital. It is between Maryland and Virginia.'],
  pic: tbl(['Stop', 'Place', 'What it is like'], [['1 (east)', 'Atlantic Ocean', 'Beaches and ports'], ['2', 'Appalachian Mountains', 'Old and low'], ['3', 'Mississippi River', 'Wide, flows south'], ['4', 'Great Plains', 'Flat and dry'], ['5', 'Rocky Mountains', 'Young and high'], ['6 (west)', 'Pacific Ocean', 'Beaches and ports']]), cap: 'A trip across the country from east to west.',
  ex: { q: 'Which mountains are closer to Delaware: the Rockies or the Appalachians?', steps: ['Delaware is on the Atlantic Ocean, in the east.', 'Moving west, the first mountains are the Appalachians.', 'The Rockies are much farther west, after the plains.'], a: 'The Appalachian Mountains' },
  ex2: { q: 'Test style. A family drives west from the Mississippi River to the Rocky Mountains. What kind of land will they cross?', steps: ['Say the list: river, plains, mountains.', 'The Great Plains come between the river and the Rockies.', 'Plains are flat, and these are dry.'], a: 'The Great Plains, which are flat and dry.' },
  watch: 'The Rockies are higher, but be careful. Higher does not mean closer.',
  tip: 'Ocean, old mountains, river, plains, young mountains, ocean.',
  life: 'You can fly this trip with your finger on a map or a globe. On a real plane, a window seat lets you check your answer.',
  test: 'Expect a map of the country with letters or arrows, and a question asking you to name a river, a mountain range or a direction.',
  links: ['demap', 'regions', 'environment'],
  quick: [['Which ocean is on the west side of the country?', 'The Pacific Ocean'], ['Which way does the Mississippi River flow?', 'South'], ['Which mountains are older and lower?', 'The Appalachian Mountains'], ['Which river is on the border with Mexico?', 'The Rio Grande'], ['Challenge: Put these in order from west to east: Mississippi River, Rocky Mountains, Atlantic Ocean, Great Plains.', 'Rocky Mountains, Great Plains, Mississippi River, Atlantic Ocean']] };

N.environment = { name: 'People and the land',
  big: 'When it is cold, you put on a coat. When a room is dark, you turn on a light. In the first case you changed yourself, and in the second you changed the place. People do both with the land, and each change has effects.',
  words: [['Environment', 'The land, water, air and living things around us.'], ['Adapt', 'To change how you live so that you fit a place.'], ['Modify', 'To change a place so that it fits you.'], ['Erosion', 'Wind or water carrying soil or sand away.'], ['Dune', 'A hill of sand made by wind.'], ['Dam', 'A wall that holds back a river.']],
  rules: ['People adapt when they change themselves: warm coats, or houses on posts near the sea.', 'People modify when they change the place: farms, dams, canals and roads.', 'Roots hold soil and sand. Without roots, wind and water carry them away.', 'In the 1930s farmers on the Great Plains had plowed up the grass. When the rain stopped, the wind took the soil. This was the Dust Bowl.', 'Before making a change, good planners ask, "What else could happen?"'],
  pic: tbl(['What people do', 'Good side', 'What else can happen'], [['Build a dam', 'Water for a city', 'Land behind it is flooded'], ['Plow the grass', 'Room for crops', 'Wind can carry soil away'], ['Plant dune grass', 'Roots hold the sand', 'People must stay off the dunes']]), cap: 'Every change has more than one effect.',
  ex: { q: 'Why do workers plant grass on the sand dunes at Delaware\'s beaches?', steps: ['Ask what roots do. They hold soil and sand.', 'With grass, wind and waves cannot move the sand as easily.', 'A strong dune protects the homes behind it.'], a: 'The roots of the grass hold the sand in place.' },
  ex2: { q: 'Test style. A builder clears all the trees from a hill. What may happen in a heavy rain?', steps: ['Tree roots were holding the soil.', 'Without roots, water can carry the soil away.', 'Name what that is called: erosion.'], a: 'Soil may wash down the hill.' },
  watch: 'Be careful not to blame only the rain or the wind. They were there before. Ask what people changed.',
  tip: 'Roots hold. Wind and water carry.',
  life: 'You can see this at a beach. The signs that say "Keep off the dunes" protect the grass that protects the sand.',
  test: 'Expect a picture or a story about a dam, a farm or a beach. The question asks for a cause, an effect or whether people adapted or modified.',
  links: ['places', 'usmap', 'regions'],
  quick: [['Is wearing a warm coat adapting or modifying?', 'Adapting'], ['Is digging a canal adapting or modifying?', 'Modifying'], ['What is erosion?', 'Wind or water carrying soil or sand away'], ['What blew away in the Dust Bowl?', 'Soil'], ['Challenge: A dam gives a desert city water. What problem could the city have later?', 'It depends on the dam. If less water comes down the river, the city may not have enough']] };

N.places = { name: 'Why places grow where they do',
  big: 'If you wanted to open a lemonade stand, you would pick a spot where many people walk by. Long ago, people chose spots for towns with the same care. There is almost always a reason that a town grew where it did.',
  words: [['Harbor', 'A place where ships are safe near land.'], ['Port', 'A town or city where ships load and unload.'], ['Mill', 'A building with machines that grind grain or make goods.'], ['Route', 'A way that people travel, such as a road or river.'], ['Crossroads', 'A place where routes meet.'], ['Railroad', 'Tracks and the trains that run on them.']],
  rules: ['Towns grow near water. People drink it, and long ago falling water turned the wheels of mills.', 'Farms need good soil. Ports need deep, calm water.', 'Stores do well where routes cross, because many people pass by.', 'Jobs bring people, and more people bring more jobs.', 'New routes change places. Railroads let Delaware farmers sell peaches in New York.'],
  pic: tbl(['What the place has', 'What grows there', 'Delaware example'], [['Fast, falling water', 'Mills', 'Brandywine Creek'], ['Deep, calm water', 'A port', 'Wilmington'], ['Good, flat soil', 'Farms', 'Kent and Sussex Counties'], ['Ocean beaches', 'Hotels and shops', 'Rehoboth Beach']]), cap: 'Match each place with its reason.',
  ex: { q: 'What did the first mills on the Brandywine need most from the water?', steps: ['Ask what a mill does. Its machines need power.', 'There was no electricity yet.', 'Falling water pushed the wheels that ran the machines.'], a: 'Fast, falling water to turn the wheels.' },
  ex2: { q: 'Test style. Why would a town grow where a road meets a river?', steps: ['Travelers on the road have to stop to cross.', 'Boats on the river stop there too.', 'People can sell them food and beds, and the jobs bring more people.'], a: 'Many travelers stop there, so people come to sell them things and to work.' },
  watch: 'One reason leads to another. Be careful to look for the first one. A town with many shops may have started with a mill or a harbor.',
  tip: 'Ask what the place gives: water, soil, a harbor, a crossing or a job.',
  life: 'You can ask this question about your own town. An old mill, a train station or a street called Water Street is a good clue.',
  test: 'Expect a map with a river, a road or a coast, and a question asking where a town would grow and why.',
  links: ['environment', 'demap', 'regions'],
  quick: [['What does a port need?', 'Deep, calm water'], ['What turned the wheels of old mills?', 'Falling water'], ['Why do stores do well at a crossroads?', 'Many people pass by'], ['How did railroads help Delaware peach farmers?', 'They could sell peaches in cities such as New York'], ['Challenge: A new highway passes far from an old town. What may happen to the shops in the old town?', 'Fewer travelers stop, so the shops may lose customers and some may close']] };

N.regions = { name: 'Regions',
  big: 'You can sort a box of toys by color, by size or by kind. People sort places in the same way. A region is a group of places that share something, such as the shape of the land, the weather or the work that people do.',
  words: [['Region', 'An area whose places are alike in some way.'], ['Climate', 'The usual weather of a place over many years.'], ['Culture', 'The language, food and customs of a group.'], ['Piedmont', 'The hilly region in the far north of Delaware.'], ['Coastal Plain', 'The flat region that covers the rest of Delaware.'], ['Corn Belt', 'A part of the Middle West where farmers grow much corn.']],
  rules: ['Places can be grouped by nature (mountains), by climate (cold and dry), by work (the Corn Belt), by culture (language) or by government (a state).', 'Ask, "What do these places share?" The answer names the region.', 'One place can be in many regions at once, because there are many ways to sort.', 'Delaware has two natural regions: the hilly Piedmont in the far north and the flat Coastal Plain.', 'Delaware is also part of a bigger region, often called the Northeast. Some maps put it in the South.'],
  pic: tbl(['Grouped by', 'Example'], [['Nature', 'The Coastal Plain'], ['Climate', 'The desert Southwest'], ['Work', 'The Corn Belt'], ['Culture', 'Places where most people speak Spanish'], ['Government', 'Kent County']]), cap: 'Five ways to sort places into regions.',
  ex: { q: 'What kind of region is "places where most people work in fishing"?', steps: ['Ask what the places share. They share a kind of work.', 'The sea is part of nature, but the places are grouped by jobs here.', 'Match it with the list.'], a: 'A region based on work' },
  ex2: { q: 'Test style. Wilmington is in the Northeast, in New Castle County and partly in the Piedmont. How can one city be in three regions?', steps: ['Look at what each region is based on.', 'The county is based on government. The Piedmont is based on land. The Northeast is a large part of the country.', 'Each one sorts places in a different way.'], a: 'There are many ways to group places, so one place can be in many regions.' },
  watch: 'Be careful not to think that each place has only one right region. Look at how the map sorts places before you answer.',
  tip: 'Regions are like sorting toys: first choose the rule, and then make the groups.',
  life: 'You can name your own regions. The quiet part of the library, the kitchen and the soccer field are all regions of your school or home.',
  test: 'Expect a map with colored areas and a question asking what the places in one color share.',
  links: ['demap', 'usmap', 'places'],
  quick: [['What is a region?', 'An area whose places are alike in some way'], ['Is a school district a region based on nature or on government?', 'Government'], ['Which region of Delaware is hilly?', 'The Piedmont'], ['Which region covers most of Delaware?', 'The Coastal Plain'], ['Challenge: Name two regions that your town is in, and say how each one is grouped.', 'Answers vary. For example, a county (government) and the Coastal Plain (nature)']] };

(window.OWL_NOTE_GROUPS = window.OWL_NOTE_GROUPS || {}).HD5 = { subject: 'Social Studies', state: 'Delaware', code: 'DE', groups: [
  ['Economics', ['market', 'choices', 'banks', 'systems', 'trade']],
  ['Maps', ['demap', 'usmap']],
  ['People and places', ['environment', 'places', 'regions']]] };
(window.OWL_NOTE_FREE = window.OWL_NOTE_FREE || {}).HD5 = ['demap', 'market', 'environment'];
})();
