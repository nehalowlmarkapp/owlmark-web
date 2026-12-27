/* Owl Notes, Kentucky grade 8 social studies (set HK8). The other topics are shared (notes-ssz-share.js). Original wording; people in
   the examples are made up unless they are historical. SOURCES CHECKED: the facts come from the lessons and questions in
   public/items/hk*.js, where each source is listed. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const NOTES = window.OWL_NOTES = window.OWL_NOTES || {}; const N = NOTES.HK8 = NOTES.HK8 || {};

N.renaissance = { name: 'The Renaissance, science and the Enlightenment',
  big: 'When you ask "How do we know?" you are using a habit that spread through Europe over about 400 years. First artists asked new questions, then scientists did, and then writers asked the boldest one: How should people be governed?',
  words: [['Renaissance', 'A time of new interest in Greece, Rome and human talent. The word means rebirth.'], ['Printing press', 'A machine that made books cheaper and faster to copy.'], ['Scientific Revolution', 'The change to learning by observing and testing.'], ['Enlightenment', 'The use of reason to improve government and society.'], ['Reason', 'Careful, logical thinking.'], ['Natural rights', 'Rights that people are born with.']],
  rules: ['The Renaissance began in the 1300s in rich Italian trading cities such as Florence.', 'The printing press, in the 1450s, let people far apart read the same book.', 'In the Scientific Revolution, Copernicus and Galileo used evidence to show that Earth moves around the sun.', 'In the Enlightenment, John Locke wrote about natural rights, and Montesquieu wrote that power should be divided.', 'Enlightenment ideas shaped the government of the United States.'],
  pic: K.flow([['1300s on', 'Renaissance: art'], ['1450s', 'press: ideas travel'], ['1500s on', 'science: test it'], ['1600s on', 'reason and government']]), cap: 'The same questions moved from art to science to government.',
  ex: { q: 'Montesquieu wrote in 1748 that power should be divided. Which movement does he belong to?', steps: ['His subject is government, not art or the sky.', 'He used reason to ask how to protect liberty.', 'Check the date: 1748 is in the last step.'], a: 'The Enlightenment' },
  ex2: { q: 'Test style. How did the printing press help the Scientific Revolution?', steps: ['Before the press, books were copied by hand and cost a lot.', 'With it, one scientist\'s results could reach many readers.', 'Those readers could check the results and add to them.'], a: 'It spread findings quickly, so others could test them and build on them.' },
  watch: 'Two names are easy to mix up, so be careful. Renaissance means rebirth. Enlightenment means bringing the light of knowledge.',
  tip: 'Art, then science, then government.',
  life: 'You use this way of thinking when you ask for evidence before you share a story online.',
  test: 'Expect a short quotation or a description of a person\'s work, and a question asking which movement it fits or what it led to.',
  links: ['feudal', 'docs', 'ancient'],
  quick: [['Where did the Renaissance begin?', 'In Italian trading cities such as Florence'], ['What tool did Galileo use to study the sky?', 'A telescope'], ['Who wrote about natural rights?', 'John Locke'], ['What does Renaissance mean?', 'Rebirth'], ['Challenge: How can you see Montesquieu\'s idea in the U.S. Constitution?', 'Power is divided among three branches']] };

N.empires = { name: 'Empires and contact between worlds',
  big: 'Imagine a meal without potatoes, tomatoes, corn or chocolate. That was dinner in Europe before 1492. When two worlds met, foods, animals and people crossed the ocean. So did diseases, and they changed the Americas most of all.',
  words: [['Aztec', 'An empire in what is now Mexico.'], ['Inca', 'An empire in the Andes Mountains of South America.'], ['Tribute', 'Goods or work that conquered people must give.'], ['Khipu', 'Knotted cords that the Inca used to keep records.'], ['Columbian Exchange', 'The movement of plants, animals and diseases after 1492.'], ['Immunity', 'The body\'s protection against a disease.']],
  rules: ['The Aztec ruled from Tenochtitlan. Conquered peoples paid tribute. The empire fell in 1521.', 'The Inca built about 24,000 miles of roads and kept records with khipu. The Spanish began their conquest in 1532.', 'From the Americas came maize, potatoes and tomatoes.', 'To the Americas went horses, wheat and diseases such as smallpox.', 'Millions of Native people died of diseases to which they had no immunity.'],
  pic: tbl(['', 'From the Americas', 'To the Americas'], [['Plants', 'Maize, potatoes, tomatoes', 'Wheat, sugarcane'], ['Animals', 'Turkeys', 'Horses, cattle, pigs'], ['Diseases', 'Few', 'Smallpox, measles']]), cap: 'The Columbian Exchange went both ways, but not equally.',
  ex: { q: 'Why did some Native peoples help the Spanish fight the Aztec?', steps: ['The Aztec made conquered peoples pay tribute.', 'So these peoples had a reason to want the Aztec to lose.', 'Some of them joined the Spanish.'], a: 'They wanted to be free of the Aztec and their tribute.' },
  ex2: { q: 'Test style. The population of Ireland grew quickly after about 1700. Which part of the Columbian Exchange helped to cause this?', steps: ['More people can live where there is more food.', 'Which new food grew well in Ireland\'s cool, wet fields?', 'It first came from the Andes.'], a: 'The potato' },
  watch: 'Be careful not to say that a few hundred Spanish soldiers won alone. Native allies and disease were a large part of it.',
  tip: 'Ask of every contact: who gained, who lost and what moved?',
  life: 'You can find the exchange on a pizza. The tomatoes came from the Americas, and the wheat and cheese came from the other side of the ocean.',
  test: 'Expect a map with arrows or a chart of goods, and a question about effects on people on both sides.',
  links: ['colonies', 'routes', 'ancient'],
  quick: [['What was the Aztec capital?', 'Tenochtitlan'], ['How did the Inca keep records?', 'With khipu, or knotted cords'], ['Name two foods from the Americas.', 'Any two of maize, potatoes and tomatoes'], ['Which disease killed many Native people?', 'Smallpox'], ['Challenge: How did horses change life on the Great Plains?', 'People could travel farther, hunt bison more easily and fight in new ways']] };

N.docs = { name: 'Documents and speeches that shaped the nation',
  big: 'A few pages can change a country. Later writers often borrowed the words of earlier ones, because readers already believed them. If you know who wrote each page, when and why, you can see the pages talk to each other.',
  words: [['Mayflower Compact', 'The 1620 agreement in which the Pilgrims promised to obey laws that they made.'], ['Consent of the governed', 'The agreement of the people, which gives a government its power.'], ['Declaration of Sentiments', 'The 1848 statement that asked for equal rights for women.'], ['Seneca Falls', 'The town in New York where a women\'s rights meeting was held in 1848.'], ['Gettysburg Address', 'Lincoln\'s short speech of November 1863.'], ['Quote', 'To repeat someone\'s exact words.']],
  rules: ['1620, Mayflower Compact: people agree to obey laws that they make.', '1776, Declaration of Independence: power comes from "the consent of the governed."', '1848, Declaration of Sentiments: "all men and women are created equal."', '1863, Gettysburg Address: Lincoln called for "a new birth of freedom."', 'Ask three things about any document: who wrote it, for whom, and why then?'],
  pic: tbl(['Year', 'Document', 'Its big idea'], [['1620', 'Mayflower Compact', 'We make our own laws'], ['1776', 'Declaration of Independence', 'Power comes from the people'], ['1848', 'Declaration of Sentiments', 'Women are equal too'], ['1863', 'Gettysburg Address', 'The nation must live up to 1776']]), cap: 'Each one builds on an older one.',
  ex: { q: 'A speaker in 1852 quotes "all men are created equal" and asks why millions are enslaved. Which document is being used?', steps: ['Find the exact words. They come from 1776.', 'The 1848 document added "and women," so it is not that one.', 'The speaker holds the nation to its own promise. Frederick Douglass did this.'], a: 'The Declaration of Independence' },
  ex2: { q: 'Test style. Why did the writers at Seneca Falls copy the style of the Declaration of Independence?', steps: ['Americans knew and respected that document.', 'Changing only a few words made the missing part easy to see.', 'Readers who agreed with the old words would have to think about the new ones.'], a: 'It showed that the nation\'s own promise should include women.' },
  watch: 'Be careful not to mix up two papers. The Declaration of Independence explains why the colonies were leaving. The Constitution sets up the government.',
  tip: 'Who wrote it, for whom, and why then?',
  life: 'You borrow words in the same way when you remind a friend, "You said that everyone could play."',
  test: 'Expect two short quotations side by side, and a question asking how the second one uses the first.',
  links: ['constitution', 'movements', 'civilwar'],
  quick: [['Which document asked for equal rights for women in 1848?', 'The Declaration of Sentiments'], ['Who gave the Gettysburg Address?', 'Abraham Lincoln'], ['Where does a government get its power, according to the Declaration?', 'From the consent of the governed'], ['Who wrote the Mayflower Compact?', 'The Pilgrims and others on the Mayflower'], ['Challenge: Why did Lincoln look back to 1776 and not to 1787 in his speech?', '1776 gave the promise that all are created equal, and he wanted the war to make it true']] };

N.kyhistory = { name: 'Kentucky from settlement to 1877',
  big: 'Kentucky was pulled in two directions. It had slavery, like the South, but it stayed in the Union, like the North. If you hold on to those two facts together, the rest of the story makes sense.',
  words: [['Border state', 'A slave state that did not leave the Union.'], ['Neutral', 'Not on either side.'], ['Emancipation Proclamation', 'Lincoln\'s order that freed enslaved people in areas that were in rebellion.'], ['Camp Nelson', 'A Union base in Kentucky where many Black men joined the army.'], ['Perryville', 'The largest battle in Kentucky, in October 1862.'], ['13th Amendment', 'The change to the Constitution that ended slavery in December 1865.']],
  rules: ['Settlers came through Cumberland Gap and down the Ohio River. In 1792 Kentucky became the first state west of the Appalachians.', 'In 1861 Kentucky stayed in the Union. It was neutral from May to September.', 'Neutrality ended when Confederate troops took Columbus and Union troops took Paducah.', 'After the Battle of Perryville in 1862, the Confederate army left the state.', 'From 1864, enslaved men at Camp Nelson became free by joining the army. Slavery ended in the state with the 13th Amendment.'],
  pic: tbl(['Year', 'Event', 'Why it matters'], [['1792', 'Statehood', 'First state west of the Appalachians'], ['1861', 'Neutral, then Union', 'A slave state that did not leave'], ['1862', 'Perryville', 'The Confederacy loses its best chance here'], ['1864', 'Camp Nelson', 'Enslaved men win freedom as soldiers'], ['1865', '13th Amendment', 'Slavery ends in Kentucky']]), cap: 'Five dates that tell the story.',
  ex: { q: 'Did the Emancipation Proclamation free people in Kentucky?', steps: ['It covered places that were in rebellion.', 'Kentucky had stayed in the Union.', 'So it was not covered.'], a: 'No. Slavery ended there with the 13th Amendment in December 1865.' },
  ex2: { q: 'Test style. Why would an enslaved man in Kentucky travel to Camp Nelson in 1864?', steps: ['The Emancipation Proclamation did not reach Kentucky.', 'The army offered freedom to enslaved men who joined.', 'So the camp was a way out.'], a: 'He could become free by joining the Union army.' },
  watch: 'Be careful to keep two facts apart. Kentucky had slavery, but it was not a Confederate state.',
  tip: 'Border state means slave state plus stayed in the Union.',
  life: 'You can visit Camp Nelson today. It is a national monument to the soldiers and to the families who came with them.',
  test: 'Expect a map of the states in 1861 or a timeline, and a question about why Kentucky\'s choice mattered to both sides.',
  links: ['kyplace', 'kypolitics', 'civilwar'],
  quick: [['When did Kentucky become a state?', '1792'], ['What does neutral mean?', 'Not on either side'], ['Which battle ended the Confederacy\'s best chance in Kentucky?', 'Perryville'], ['What ended slavery in Kentucky?', 'The 13th Amendment'], ['Challenge: Why did both sides want Kentucky?', 'It had rivers, people and supplies, and it lay between the North and the South']] };

N.feudal = { name: 'Feudalism and limits on rulers',
  big: 'If no police would come when you called, you might promise to work for a strong neighbor who could protect you. In Europe after Rome fell, and later in Japan, millions of people made that kind of trade. It is called feudalism.',
  words: [['Feudalism', 'A system in which land and protection are traded for service.'], ['Lord', 'A noble who gives land and protection.'], ['Vassal', 'A person who promises loyalty and service to a lord.'], ['Serf', 'A farm worker who may not leave the lord\'s land.'], ['Samurai', 'A warrior of Japan who served a daimyo, or lord.'], ['Magna Carta', 'The 1215 paper that said even the king must follow the law.']],
  rules: ['Feudalism grew where the central government was weak.', 'The lord gave land and protection. The knight or samurai gave loyalty and fought.', 'The serf or peasant worked the land and gave part of the crop. Serfs did the hardest work and had the least freedom.', 'Europe and Japan built their systems apart from each other.', 'Magna Carta put a limit on the king\'s power.'],
  pic: tbl(['Person', 'Gives', 'Gets'], [['Lord or daimyo', 'Land, pay, protection', 'Loyalty, soldiers, crops'], ['Knight or samurai', 'Service in war', 'Land or pay'], ['Serf or peasant', 'Work and part of the crop', 'Protection and a small plot']]), cap: 'Who gives what to whom?',
  ex: { q: 'What did a samurai get from the daimyo he served?', steps: ['The samurai gave loyalty and fought.', 'The lord gave something in return.', 'In Japan the lord often paid in land or rice.'], a: 'Land or pay' },
  ex2: { q: 'Test style. Which idea in the U.S. Constitution grew from Magna Carta?', steps: ['Magna Carta said that even a king must follow the law.', 'The Constitution puts limits on presidents, judges and Congress.', 'State what the two have in common.'], a: 'No one is above the law, so the government has limits.' },
  watch: 'Be careful not to say that Magna Carta gave rights to everyone in 1215. At first it helped mostly nobles and free men.',
  tip: 'To understand any system, ask who gives what to whom.',
  life: 'You can hear the old limit on kings today when someone says that a leader is "not above the law."',
  test: 'Expect a pyramid or a chart of feudal society, and a question about duties, or a line from Magna Carta.',
  links: ['renaissance', 'govtypes', 'ancient'],
  quick: [['What did a lord give?', 'Land and protection'], ['What did a knight give?', 'Loyalty and service in war'], ['Who had the least freedom?', 'Serfs'], ['In which year was Magna Carta sealed?', '1215'], ['Challenge: Why did feudalism grow in both Europe and Japan, though they had little contact?', 'In both places the central government was weak, so people looked for protection close to home']] };

N.voting = { name: 'Amendments and the right to vote',
  big: 'In 1789, most people in the United States could not vote. The rules did not change by themselves. People worked for years to change the Constitution, one step at a time, and sometimes the steps went backward.',
  words: [['Amendment', 'A change or an addition to the Constitution.'], ['Propose', 'To suggest officially.'], ['Ratify', 'To approve officially.'], ['Citizenship', 'Being a legal member of a country.'], ['Suffrage', 'The right to vote.'], ['Dred Scott decision', 'The 1857 ruling that said Black Americans could not be citizens.']],
  rules: ['Two-thirds of each house of Congress propose an amendment. Three-fourths of the states ratify it.', '13th, 1865: slavery ends.', '14th, 1868: people born in the United States are citizens. This undid part of the Dred Scott decision.', '15th, 1870: the vote may not be denied because of race.', '19th, 1920: the vote may not be denied because of sex.'],
  pic: tbl(['Amendment', 'Year', 'In one word'], [['13th', '1865', 'Free'], ['14th', '1868', 'Citizens'], ['15th', '1870', 'Vote (race)'], ['19th', '1920', 'Vote (women)']]), cap: 'Four steps over 55 years.',
  ex: { q: 'Today there are 50 states. How many must ratify an amendment?', steps: ['Three-fourths of the states must agree.', 'Three-fourths of 50 is 37.5.', 'Half a state cannot vote, so round up.'], a: '38 states' },
  ex2: { q: 'Test style. In 1872 a woman tried to vote and said that the 15th Amendment protected her. Was she right?', steps: ['Read what the 15th covers: race.', 'It does not mention sex.', 'The amendment that does came almost 50 years later.'], a: 'No. The 15th was about race only, and the 19th came in 1920.' },
  watch: 'Be careful not to say that the 15th Amendment gave the vote to everyone. It was about race only, and states soon found other ways to keep Black men from voting.',
  tip: '13, 14, 15: free, citizens, vote.',
  life: 'You will be able to vote at 18 because of another change, the 26th Amendment of 1971.',
  test: 'Expect a timeline, a line from an amendment or a short case, and a question asking which amendment fits.',
  links: ['branches', 'movements', 'constitution'],
  quick: [['Which amendment ended slavery?', 'The 13th'], ['Which amendment is about citizenship?', 'The 14th'], ['What part of the states must ratify?', 'Three-fourths'], ['Which amendment protected votes for women?', 'The 19th'], ['Challenge: Kentucky took the vote from free Black men in 1799. What does this show?', 'Rights do not always move forward. They can also be taken away']] };

N.kypolitics = { name: 'Kentuckians in national politics',
  big: 'When two of your friends argue, the one in the middle often tries to make peace. Kentucky sat between North and South, and its leaders often did that job. Some of their deals held the Union together for years. The last one failed.',
  words: [['Kentucky Resolutions', 'Statements of 1798 that a state may judge a national law.'], ['States\' rights', 'The idea that states should have strong powers of their own.'], ['Compromise', 'A deal in which each side gives up something.'], ['Tariff', 'A tax on imports.'], ['Secession', 'Leaving the Union.'], ['Great Compromiser', 'A name for Henry Clay.']],
  rules: ['1798: the Kentucky Resolutions, written in secret by Thomas Jefferson, said that a state may judge a national law.', '1820 to 1850: Henry Clay worked out compromises over slavery and tariffs.', '1860: John C. Breckinridge ran for president for the Southern Democrats.', 'December 1860: John J. Crittenden offered a last deal to stop secession. It failed.', 'Abraham Lincoln, who won in 1860, was born in Kentucky too.'],
  pic: tbl(['Kentuckian', 'When', 'What he did'], [['Henry Clay', '1820 to 1850', 'Made three great compromises'], ['John C. Breckinridge', '1860', 'Ran for the Southern Democrats'], ['John J. Crittenden', 'December 1860', 'Tried to stop secession'], ['Abraham Lincoln', '1860', 'Won the presidency']]), cap: 'Four Kentuckians in one national argument.',
  ex: { q: 'What did Henry Clay and John J. Crittenden have in common?', steps: ['Clay worked out agreements in 1820, 1833 and 1850.', 'Crittenden offered one in 1860.', 'Ask what both men wanted.'], a: 'Both tried to save the Union by compromise.' },
  ex2: { q: 'Test style. South Carolina said in 1832 that it could cancel a national tariff. Which older Kentucky idea was this like?', steps: ['South Carolina claimed the right to judge a national law.', 'Look for the same claim in an earlier year.', 'It is in the statements of 1798.'], a: 'The Kentucky Resolutions' },
  watch: 'Be careful how you judge these compromises. They kept peace among leaders, but they did not help the people who were enslaved.',
  tip: 'Look for Kentucky wherever a compromise is made.',
  life: 'You can visit Ashland, Henry Clay\'s home in Lexington, or Lincoln\'s birthplace near Hodgenville.',
  test: 'Expect a timeline of compromises or a short speech, and a question asking who said it or what it tried to do.',
  links: ['sectional', 'kyhistory', 'kyeconomy'],
  quick: [['Who was called the Great Compromiser?', 'Henry Clay'], ['Who tried a last compromise in December 1860?', 'John J. Crittenden'], ['Which Kentucky-born man won the election of 1860?', 'Abraham Lincoln'], ['What did the Kentucky Resolutions say?', 'A state may judge a national law'], ['Challenge: Why might a border state want compromise more than other states did?', 'It had ties to both sides, and a war would be fought on its land']] };

N.kyeconomy = { name: 'Kentucky\'s economy before the Civil War',
  big: 'Follow one bundle of hemp. It grew in the Bluegrass, enslaved workers cut it, a shop made it into rope, and a boat took it south to tie up cotton. In that one trip you can see the whole economy, including who was paid and who was not.',
  words: [['Hemp', 'A plant with strong fibers, used for rope and rough cloth.'], ['Bale', 'A large, tied bundle of cotton.'], ['Tariff', 'A tax on imports.'], ['Canal', 'A waterway that people dig.'], ['Falls of the Ohio', 'The rapids at Louisville where boats once had to stop.'], ['Domestic slave trade', 'The buying and selling of enslaved people inside the country.']],
  rules: ['Hemp was made into rope and rough cloth to wrap and tie cotton. More cotton meant more hemp.', 'Goods went down the rivers to New Orleans by flatboat and then by steamboat.', 'In 1830 a canal at Louisville let boats pass the falls.', 'Hemp growers wanted a tariff, because it made foreign rope cost more.', 'Enslaved people did much of the work for no pay. Many were sold south, away from their families.'],
  pic: K.flow([['Grow', 'hemp'], ['Make', 'rope and cloth'], ['Ship', 'down the rivers'], ['Sell', 'to cotton states']]), cap: 'Follow the goods.',
  ex: { q: 'Cotton farming spreads into new land in the South. What happens to the demand for hemp rope?', steps: ['Cotton bales were tied with hemp rope.', 'More cotton means more bales.', 'More bales need more rope.'], a: 'It rises.' },
  ex2: { q: 'Test style. Why did many hemp growers in Kentucky support Henry Clay\'s tariffs?', steps: ['A tariff is a tax on imports.', 'It raised the price of rope from other countries.', 'Buyers would then choose rope made at home.'], a: 'Tariffs made foreign rope cost more, so they could sell more of their own.' },
  watch: 'Be careful not to say that growth helped everyone. The people who did much of the work were not paid and could be sold.',
  tip: 'Follow the goods: who made them, how they moved, who bought them.',
  life: 'You can test the idea of a tariff in a store. When one brand goes up in price, you look at the other one.',
  test: 'Expect a map with rivers, a price table or a letter from a planter, and a question about cause and effect.',
  links: ['kyplace', 'markets', 'sections'],
  quick: [['What was hemp used for?', 'Rope and rough cloth for cotton'], ['What opened at Louisville in 1830?', 'A canal around the falls'], ['Where did river goods from Kentucky go?', 'New Orleans'], ['Why did hemp growers want a tariff?', 'It made foreign rope cost more'], ['Challenge: How was a farm in Kentucky tied to slavery in Mississippi, even if it grew no cotton?', 'It sold hemp to cotton planters, and enslaved people from Kentucky were sold there']] };

N.kyplace = { name: 'Kentucky\'s location',
  big: 'Look at a map before you read the history. Kentucky has mountains with one good door on the east, a long river on the north and more rivers on the west. Settlers, traders and armies all followed those lines.',
  words: [['Cumberland Gap', 'A low pass through the Appalachian Mountains.'], ['Ohio River', 'The river on Kentucky\'s northern border.'], ['Falls of the Ohio', 'Rapids at Louisville, where the river drops about 26 feet.'], ['Paducah', 'The town where the Tennessee River meets the Ohio.'], ['Fugitive Slave Act', 'The 1850 law that forced people to help return those who had escaped.'], ['Free state', 'A state where slavery was not allowed.']],
  rules: ['East: settlers came through the mountains at Cumberland Gap.', 'North: the Ohio River brought boats. It was also the line between slavery and freedom.', 'Louisville grew at the falls, because boats had to stop and unload there.', 'West: the Tennessee and Mississippi Rivers lead into the South, so armies wanted them.', 'For each side of the state, ask what came in and what went out.'],
  pic: tbl(['Side', 'What is there', 'Who used it'], [['East', 'Cumberland Gap', 'Settlers on foot'], ['North', 'Ohio River', 'Boats, and people escaping slavery'], ['Louisville', 'Falls of the Ohio', 'Workers and merchants'], ['West', 'Tennessee and Mississippi Rivers', 'Traders and armies']]), cap: 'The map explains the history.',
  ex: { q: 'Which city grew at the Falls of the Ohio, and why?', steps: ['Boats could not easily pass the rapids.', 'They had to stop, unload and load again.', 'That work needed people, storehouses and inns.'], a: 'Louisville. Boats had to stop there, so jobs and trade grew.' },
  ex2: { q: 'Test style. Why did Union troops hurry to take Paducah in 1861?', steps: ['Paducah stands where the Tennessee River meets the Ohio.', 'The Tennessee River leads into the South.', 'An army that held the town could send boats up that river.'], a: 'It controlled a river route into the South.' },
  watch: 'Be careful not to think that crossing the Ohio River made a person fully safe. The Fugitive Slave Act let slave catchers follow.',
  tip: 'A city often grows where one kind of travel must change to another.',
  life: 'You can see the same rule today at airports and truck stops. Where people must stop, businesses open.',
  test: 'Expect a map with rivers and towns, and a question about why a place grew or why an army wanted it.',
  links: ['kyhistory', 'kyeconomy', 'maps'],
  quick: [['What was the "door" in the eastern mountains?', 'Cumberland Gap'], ['Which river divided Kentucky from free states?', 'The Ohio River'], ['Which two rivers meet at Paducah?', 'The Tennessee and the Ohio'], ['About how far does the river drop at the falls?', 'About 26 feet'], ['Challenge: How could the same river mean trade to one person and freedom to another?', 'Merchants used it to ship goods, and people escaping slavery crossed it to reach free states']] };

(window.OWL_NOTE_GROUPS = window.OWL_NOTE_GROUPS || {}).HK8 = { subject: 'Social Studies', state: 'Kentucky', code: 'KY', groups: [
  ['World history', ['ancient', 'religions', 'feudal', 'renaissance', 'empires', 'rivers', 'routes']],
  ['United States history', ['colonies', 'revolution', 'republic', 'west', 'inventions', 'movements', 'sectional', 'civilwar', 'docs']],
  ['Kentucky', ['kyhistory', 'kypolitics', 'kyeconomy', 'kyplace']],
  ['Government', ['govtypes', 'constitution', 'principles', 'branches', 'voting']],
  ['Economics', ['systems', 'markets', 'enterprise', 'sections']],
  ['Geography and sources', ['maps', 'land', 'migration', 'culture', 'sources']]] };
(window.OWL_NOTE_FREE = window.OWL_NOTE_FREE || {}).HK8 = ['kyhistory', 'docs', 'kyplace', 'voting', 'empires', 'renaissance'];
})();
