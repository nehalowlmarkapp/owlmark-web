/* Owl Notes, Tennessee grade 7 social studies (set HT7): the topics written for Tennessee. The other topics are shared notes (see
   notes-ssz-share.js). Original wording. SOURCES CHECKED: the facts come from the lessons and questions in public/items/ht7*.js,
   where each source is listed. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const NOTES = window.OWL_NOTES = window.OWL_NOTES || {}; const N = NOTES.HT7 = NOTES.HT7 || {};

N.china = { name: 'China from the Sui to the Ming',
  big: 'Paper money, the compass and printing were all used in China long before people in Europe had them. If you had asked a traveler in the year 1100 where the richest cities in the world were, the answer would have been China.',
  words: [['Grand Canal', 'The waterway that carried rice from south to north.'], ['Tang', 'The dynasty of safe roads and rich trade, 618 to 907.'], ['Song', 'The dynasty of great inventions, 960 to 1279.'], ['Civil service exam', 'The hard test for people who wanted a government job.'], ['Ming', 'The dynasty that took power in 1368 after the Mongols.'], ['Zheng He', 'The admiral who led huge fleets as far as Africa.']],
  rules: ['Sui: joined China again in 589 and built the Grand Canal.', 'Tang: kept the Silk Road safe. Buddhism grew.', 'Song: paper money, the compass, printing, exams and more rice.', 'Yuan: the Mongols ruled China.', 'Ming: the Great Wall as we know it, the Forbidden City and Zheng He. Then the voyages stopped.'],
  pic: K.flow([['Sui', 'canal'], ['Tang', 'trade'], ['Song', 'ideas'], ['Yuan', 'Mongols'], ['Ming', 'wall, fleets']]), cap: 'Five dynasties in order.',
  ex: { q: 'Why did paper money help merchants?', steps: ['Song merchants traded far from home.', 'A large payment in coins is very heavy.', 'Paper is light and easy to carry.'], a: 'They could carry a large sum easily.' },
  ex2: { q: 'Test style. How did a new kind of rice help cities to grow?', steps: ['The rice ripened fast, so farmers could harvest twice a year.', 'More food could feed more people.', 'Fewer people had to farm.'], a: 'Extra food let more people live and work in cities.' },
  watch: 'Be careful with the order. The Mongol Yuan dynasty came between the Song and the Ming.',
  tip: 'Sui, Tang, Song, Yuan, Ming.',
  life: 'You use Song ideas all the time: a compass on a phone, a paper bill, a printed page.',
  test: 'Expect a list of achievements or a map, and a question about which dynasty it was or what the effect was.',
  links: ['mongols', 'japan', 'scholars'],
  quick: [['Which dynasty built the Grand Canal?', 'The Sui'], ['Which dynasty used paper money and the compass?', 'The Song'], ['Who sailed for the Ming as far as Africa?', 'Zheng He'], ['Who ruled China during the Yuan dynasty?', 'The Mongols'], ['Challenge: Why might Ming rulers have stopped the great voyages?', 'They cost a lot, and rulers cared more about guarding the north and life at home']] };

N.mongols = { name: 'The Mongols and the Silk Road',
  big: 'Herders who lived in tents built the largest connected land empire in history. They were terrible enemies in war. Afterward, their roads were so safe that people from Italy could travel all the way to China. You will need both facts.',
  words: [['Genghis Khan', 'The leader who joined the Mongols in 1206. His first name was Temujin.'], ['Kublai Khan', 'The grandson who ruled all of China from 1279.'], ['Steppe', 'A wide, dry grassland.'], ['Pax Mongolica', 'The time of peace on the roads under Mongol rule.'], ['Marco Polo', 'The merchant from Venice who wrote about China.'], ['Plague', 'A deadly sickness that spread along trade routes in the 1300s.']],
  rules: ['Life on the steppe made skilled riders who could shoot from horseback.', 'Genghis Khan joined many groups under one leader.', 'His army moved fast and used fear. Huge numbers of people died.', 'One empire guarded the Silk Road, so trade and ideas grew.', 'Plague traveled on the same roads.'],
  pic: tbl(['Good effects', 'Bad effects'], [['Safe roads', 'Cities destroyed'], ['More trade', 'Many people killed'], ['Ideas travel far', 'Plague travels far']]), cap: 'One empire, two kinds of effects.',
  ex: { q: 'How could such cruel conquerors make trade safer?', steps: ['Before, many rulers fought along the route.', 'Afterward, one empire ruled most of it.', 'Its soldiers guarded the roads, because trade brought taxes.'], a: 'One rule meant fewer wars and fewer robbers.' },
  ex2: { q: 'Test style. A made-up merchant in 1290 says, "From the Black Sea to China I showed one pass to all the guards." What does this show?', steps: ['The merchant crossed huge distances.', 'One pass was enough.', 'So the same government controlled the road.'], a: 'The Mongol Empire made long trade easier and safer.' },
  watch: 'Be careful not to tell only one side. "Peace" on the roads came after very bloody wars.',
  tip: 'Join, ride, conquer, guard, plague.',
  life: 'You know how a cold spreads through a class. Close contact moves good things and bad things alike.',
  test: 'Expect a map of the empire or lines from Marco Polo, and a question about effects.',
  links: ['china', 'plague', 'goldsalt'],
  quick: [['Who joined the Mongols in 1206?', 'Genghis Khan'], ['Who ruled all of China from 1279?', 'Kublai Khan'], ['Which merchant from Venice wrote about China?', 'Marco Polo'], ['Which sickness spread along the routes?', 'The plague'], ['Challenge: Why were riders such a strong army at that time?', 'They could move fast, attack from far away with bows and leave before a slow army could answer']] };

N.japan = { name: 'Japan: islands, court and samurai',
  big: 'Think of a club where one person has the title of president, and someone else makes all of the decisions. In Japan, the emperor kept the highest title. For almost 700 years, a general held the real power.',
  words: [['Shinto', 'The old religion of Japan, which honors kami.'], ['Kami', 'Spirits in nature, such as in a mountain or a tree.'], ['Prince Shotoku', 'The leader who brought in ideas from China around 600.'], ['Heian', 'The time of the rich court, 794 to 1185.'], ['Shogun', 'The top general, who had the real power.'], ['Samurai', 'A warrior who served a lord.']],
  rules: ['The sea let Japan learn from China and stay free.', 'Shinto began in Japan. Buddhism came from India by way of China and Korea.', 'At the Heian court, Lady Murasaki wrote "The Tale of Genji."', 'Nobles cared about art, and lords far away built armies.', '1192: the first shogun of the new age. Samurai lived by a code of loyalty and honor.'],
  pic: tbl(['Person', 'Role'], [['Emperor', 'Highest title, little power'], ['Shogun', 'Real power'], ['Daimyo', 'Lords with land'], ['Samurai', 'Warriors who served a lord'], ['Farmers, artisans', 'Food and goods']]), cap: 'Title at the top, power one step lower.',
  ex: { q: 'Why did the Heian court lose power?', steps: ['Nobles cared most about art and life in the capital.', 'Lords far away raised their own armies.', 'In the end those armies were stronger.'], a: 'Warriors in the countryside became stronger than the court.' },
  ex2: { q: 'Test style. How did being a group of islands affect Japan?', steps: ['The sea made it hard to attack. Two Mongol fleets failed.', 'Ships could still cross to Korea and China.', 'So the sea was a wall and a road.'], a: 'Japan could borrow ideas and still keep its own rule and culture.' },
  watch: 'Two warriors look alike, so be careful. Knights lived in Europe, and samurai lived in Japan. Both served a lord for land or pay.',
  tip: 'Emperor in name, shogun in fact.',
  life: 'You may know haiku, tea or judo. Many Japanese arts carry ideas from this time.',
  test: 'Expect a diagram of the ranks or lines from a story, and a question about who had power or what was borrowed.',
  links: ['china', 'feudal', 'mongols'],
  quick: [['Who held the real power in feudal Japan?', 'The shogun'], ['Which religion began in Japan?', 'Shinto'], ['Who wrote "The Tale of Genji"?', 'Lady Murasaki'], ['Who served a daimyo?', 'A samurai'], ['Challenge: Why would a shogun keep the emperor and not remove him?', 'People honored the emperor, so his blessing made the shogun\'s rule look right']] };

N.scholars = { name: 'Muslim scholars, trade and the Ottomans',
  big: 'You use an Arabic word whenever you say algebra. While many books were being lost in western Europe, scholars in Baghdad were collecting them, translating them and adding ideas of their own. You would know less math without them.',
  words: [['House of Wisdom', 'The famous center for books and study in Baghdad.'], ['Al-Khwarizmi', 'The scholar whose book gave us the word algebra.'], ['Ibn Sina', 'The doctor whose book was used for hundreds of years.'], ['Ibn Rushd', 'The scholar who explained Aristotle.'], ['Al-Idrisi', 'The maker of a famous world map.'], ['Ottomans', 'The Turkish Muslims who took Constantinople in 1453.']],
  rules: ['Rulers paid scholars to put Greek, Persian and Indian books into Arabic.', 'They tested and improved the old ideas in math, medicine and maps.', 'Our numerals came from India by way of the Muslim world.', 'Merchants carried paper, numbers and ideas along with silk and gold.', '1453: Mehmed II used huge cannons to take Constantinople.'],
  pic: K.flow([['Old books', 'Greece, India'], ['Baghdad', 'put into Arabic'], ['New work', 'algebra'], ['Spain', 'put into Latin'], ['Europe', 'Renaissance']]), cap: 'How learning traveled.',
  ex: { q: 'How did these scholars help the Renaissance in Europe?', steps: ['Many Greek books were lost in western Europe.', 'Muslim scholars had saved and studied them.', 'Later the books were put into Latin.'], a: 'They saved ancient learning, improved it and passed it on.' },
  ex2: { q: 'Test style. Try XXVIII times XII, and then 28 times 12. Why did merchants like the new numerals?', steps: ['With Roman numerals, there are no places for ones and tens.', '28 × 12 = 336 takes a few seconds.', 'Zero makes the places clear.'], a: 'Counting and multiplying became much easier.' },
  watch: 'Be careful not to call all of them Arabs. Several were Persian. Arabic was the language that scholars shared.',
  tip: 'Save, study, improve, share.',
  life: 'You can hear Arabic in English words: algebra, algorithm, zero, cotton, sugar.',
  test: 'Expect a map of trade or a page about a scholar, and a question about how ideas spread.',
  links: ['islam', 'renaissance', 'byzantium'],
  quick: [['Which kind of math did Al-Khwarizmi name?', 'Algebra'], ['What was Ibn Sina famous for?', 'Medicine'], ['Who took Constantinople in 1453?', 'Mehmed II and the Ottomans'], ['Where did our numerals first come from?', 'India'], ['Challenge: Why did paper help learning to spread?', 'It was cheaper than animal skin, so more copies of books could be made']] };

N.griots = { name: 'Griots, beliefs and Mansa Musa',
  big: 'How would you keep 300 years of history without writing it down? You would train someone to remember it and sing it. In West Africa that person was a griot. Much of what we know about the founder of Mali was saved in this way.',
  words: [['Griot', 'A person who keeps history in stories and songs.'], ['Oral tradition', 'History that is passed on by speaking.'], ['Ancestor', 'A family member who lived long ago.'], ['Sundiata', 'The founder of Mali, in the 1200s.'], ['Mansa Musa', 'The king of Mali who traveled to Mecca in 1324.'], ['Timbuktu', 'The city of trade, mosques, schools and books.']],
  rules: ['Many people believed in a high god, spirits in nature and the help of ancestors.', 'Griots learned history by heart and gave advice to kings.', 'Mansa Musa went to Mecca with thousands of people and much gold.', 'He brought home scholars and builders, and learning grew in Timbuktu.', 'Islam came with trade. Many people kept old beliefs as well.'],
  pic: tbl(['Source', 'Strong side', 'Weak side'], [['Griot\'s story', 'Keeps names and events', 'Parts may change over time'], ['Traveler\'s notes', 'Written by a visitor', 'Visitor may not understand'], ['Ruins and gold', 'Can be dated', 'Cannot tell us why']]), cap: 'Three kinds of evidence are better than one.',
  ex: { q: 'Can a historian use the story of Sundiata?', steps: ['It was told for hundreds of years, so parts may have changed.', 'It also keeps real names and places.', 'The historian compares it with other evidence.'], a: 'Yes, together with other sources.' },
  ex2: { q: 'Test style. In Cairo, Mansa Musa gave away so much gold that its price fell. Why did it fall?', steps: ['Gold was suddenly easy to get.', 'When there is more of something, each piece is worth less.', 'This is supply and demand.'], a: 'The supply of gold went up, so its value went down.' },
  watch: 'Be careful not to think that spoken history is worthless. Written sources can be wrong, too. Compare them.',
  tip: 'Griot: a living library.',
  life: 'You may have a griot in your family. Who knows all of the old stories?',
  test: 'Expect lines from the story of Sundiata or a map with Mansa Musa, and a question about how we know the past.',
  links: ['goldsalt', 'islam', 'scholars'],
  quick: [['What was a griot?', 'A keeper of history in stories and songs'], ['Who founded Mali?', 'Sundiata'], ['Where did Mansa Musa travel in 1324?', 'To Mecca'], ['Which city was known for books and schools?', 'Timbuktu'], ['Challenge: How did one journey put Mali on the maps of Europe?', 'Travelers told of the king\'s gold, and mapmakers wanted to show where such a rich land was']] };

N.church = { name: 'Monks, Charlemagne, popes and kings',
  big: 'In the winter of 1077, a king stood in the snow outside a castle for three days. He was asking a pope for forgiveness. Who had the power? For hundreds of years, that was the biggest question in Europe.',
  words: [['Monk', 'A man who gives his life to prayer and work with others.'], ['Monastery', 'The home of monks.'], ['Pope', 'The head of the Catholic Church.'], ['Charlemagne', 'The Frankish king whom the pope crowned in 800.'], ['Bishop', 'A church leader over many churches.'], ['Excommunicate', 'To put a person out of the Church.']],
  rules: ['Monks prayed, worked, copied books and helped poor and sick people.', '800: the pope crowned Charlemagne. Pope and king helped each other.', '1075: Pope Gregory VII said that kings may not choose bishops.', '1076: he put King Henry IV out of the Church.', '1077: Henry begged for forgiveness at Canossa. The fight went on for years.'],
  pic: tbl(['Pope', 'King'], [['Leads the Church', 'Leads an army'], ['Can put a person out of the Church', 'Can take land'], ['Wants to choose bishops', 'Wants to choose bishops']]), cap: 'Both wanted the same power.',
  ex: { q: 'Why did both of them want to choose the bishops?', steps: ['Bishops led many churches.', 'They also had land, money and soldiers.', 'Whoever chose them had strong friends.'], a: 'Bishops had power, so choosing them gave power.' },
  ex2: { q: 'Test style. Why was excommunication so frightening for a king?', steps: ['People believed that it could cost him heaven.', 'His lords could say that they did not have to obey him.', 'So he could lose two things.'], a: 'He could lose his soul and his throne.' },
  watch: 'Be careful not to think that the pope always won. Henry later came back with an army.',
  tip: 'Crown from a pope, snow for a king.',
  life: 'You owe some old books to monks. They copied them by hand, one letter at a time.',
  test: 'Expect a letter from the pope or a picture of the crowning, and a question about who had power and why.',
  links: ['feudal', 'crusades', 'reformation'],
  quick: [['Who was crowned by the pope in 800?', 'Charlemagne'], ['What did monks copy?', 'Books'], ['Which king begged for forgiveness in 1077?', 'Henry IV'], ['What does excommunicate mean?', 'To put a person out of the Church'], ['Challenge: Why did the Church matter so much in daily life?', 'It ran schools, helped the poor, marked births and deaths, and nearly everyone belonged to it']] };

N.crusades = { name: 'Magna Carta, the Crusades and Spain',
  big: 'Three big fights shaped Europe in the later Middle Ages. One was over a holy city. One was over the power of a king. One was over who might live in Spain. As you read, ask two questions: What did they want? What else happened?',
  words: [['Crusades', 'Wars by Christians to win Jerusalem, 1095 to 1291.'], ['Saladin', 'The Muslim leader who took Jerusalem back in 1187.'], ['Magna Carta', 'The 1215 paper that said that the king must obey the law.'], ['King John', 'The English king who had to accept it.'], ['Reconquista', 'The long Christian conquest of Muslim Spain.'], ['Inquisition', 'The church court that hunted people for their beliefs.']],
  rules: ['1099: crusaders took Jerusalem and killed many Muslims and Jews.', '1187: Saladin took it back.', 'Effect: more trade in spices, sugar and cloth, and more hate between religions.', '1215: nobles made King John accept limits. The idea later reached the U.S. Constitution.', '1492: Ferdinand and Isabella took Granada and made Jews become Christians or leave.'],
  pic: K.flow([['1095', 'first call'], ['1187', 'Saladin'], ['1215', 'Magna Carta'], ['1291', 'last city lost'], ['1492', 'Granada falls']]), cap: 'Faith, law and power over 400 years.',
  ex: { q: 'How did the Crusades change trade?', steps: ['Crusaders saw sugar, spices and fine cloth in the east.', 'At home, people wanted to buy them.', 'Ships from Venice and Genoa brought the goods.'], a: 'Europe bought more from the east, and Italian cities grew rich.' },
  ex2: { q: 'Test style. Magna Carta says that no free man shall be put in prison except by the law of the land. Which American idea comes from this?', steps: ['The king may not simply lock someone up.', 'There must be a law and a fair process.', 'The Fifth Amendment has the same idea.'], a: 'Due process of law' },
  watch: 'Be careful not to call Magna Carta a democracy. It helped the nobles first. Most people were not free men in 1215.',
  tip: 'Cross, paper, crown.',
  life: 'You are protected by an old idea from a field in England. No one may lock you up without a law.',
  test: 'Expect lines from Magna Carta or a map of the Crusades, and a question about effects.',
  links: ['church', 'islam', 'explorers'],
  quick: [['Which city did the crusaders want?', 'Jerusalem'], ['Who took it back in 1187?', 'Saladin'], ['What did Magna Carta say about the king?', 'He must obey the law'], ['Who ruled Spain in 1492?', 'Ferdinand and Isabella'], ['Challenge: The Crusades failed to keep Jerusalem. Why do we still call them important?', 'They changed trade, spread ideas and left anger between religions that lasted a long time']] };

N.reformation = { name: 'Printing and the Reformation',
  big: 'Today a post can go around the world in an hour. In 1517 a monk named Martin Luther wrote 95 sentences of protest. Within weeks people were reading them all over Germany. A new machine had made that possible.',
  words: [['Movable type', 'Metal letters that can be used again and again to print.'], ['Gutenberg', 'The German printer who used it about 1455.'], ['Indulgence', 'A paper from the Church that promised less punishment for sins.'], ['Martin Luther', 'The monk who wrote the 95 Theses.'], ['Protestant', 'A Christian who broke away from the Catholic Church in this movement.'], ['John Calvin', 'The teacher who said that God has already chosen who will be saved.']],
  rules: ['Printing made books fast and cheap.', 'The Church sold indulgences to raise money.', '1517: Luther said that forgiveness cannot be bought. He said that faith saves.', 'Tyndale printed the New Testament in English in 1526, so ordinary people could read it.', 'New churches grew, such as the Lutheran and Calvinist churches.'],
  pic: K.flow([['1455', 'printing'], ['1517', '95 Theses'], ['Copies', 'spread fast'], ['1526', 'English Bible'], ['Result', 'new churches']]), cap: 'A machine and an idea together.',
  ex: { q: 'A scribe copies a book in 60 days. How many books are done in 360 days?', steps: ['Divide: 360 ÷ 60 = 6.', 'A press could print hundreds of copies in the same time.', 'More copies meant lower prices.'], a: 'Only 6' },
  ex2: { q: 'Test style. Why did some German princes support Luther?', steps: ['Some agreed with his beliefs.', 'They also disliked sending money to Rome.', 'As Protestants, they could control the church and its land.'], a: 'For faith, but also for power and money' },
  watch: 'Be careful about what Luther wanted. He meant to fix the Church. At first he did not plan to start a new one.',
  tip: 'Press plus protest makes Protestants.',
  life: 'You can see how fast an idea spreads when copying is easy. It is true for good ideas and for false ones.',
  test: 'Expect one of the 95 Theses or a picture of a press, and a question about causes or effects.',
  links: ['england', 'renaissance', 'church'],
  quick: [['Who printed with movable type about 1455?', 'Gutenberg'], ['What did Luther write in 1517?', 'The 95 Theses'], ['What was an indulgence?', 'A paper that promised less punishment for sins'], ['Who translated the New Testament into English?', 'William Tyndale'], ['Challenge: Why did it matter that the Bible was printed in languages that people spoke at home?', 'They could read it themselves and ask questions, and not only hear what a priest said']] };

N.england = { name: 'England\'s church and the Catholic Reformation',
  big: 'One king wanted a new wife, and a country changed its church. Then one daughter changed it back, and the other changed it again. You can follow religion in England by following one family.',
  words: [['Henry VIII', 'The king who broke with the pope in 1534.'], ['Church of England', 'The church that Henry headed.'], ['Mary I', 'The queen who brought back the Catholic Church, 1553 to 1558.'], ['Elizabeth I', 'The queen who made England Protestant again, 1558 to 1603.'], ['Spanish Armada', 'The fleet that Spain sent against England in 1588.'], ['Jesuits', 'A Catholic group that started schools and sent out teachers.']],
  rules: ['The pope would not end Henry\'s marriage, so Henry made himself head of the church.', 'Mary went back to the pope. Protestants were burned.', 'Elizabeth found a middle way and stayed Protestant.', '1588: storms and English ships defeated the Armada.', 'Catholic Reformation: the Council of Trent ended abuses and explained Catholic beliefs.'],
  pic: K.flow([['1534', 'Henry breaks'], ['1553', 'Mary goes back'], ['1558', 'Elizabeth changes'], ['1588', 'Armada']]), cap: 'Three rulers, three changes.',
  ex: { q: 'Was Henry VIII a follower of Luther?', steps: ['He had written against Luther\'s ideas.', 'He broke with the pope over his marriage and over power.', 'Much in his church stayed the same at first.'], a: 'No. His reasons were personal and political.' },
  ex2: { q: 'Test style. How did the defeat of the Armada affect North America?', steps: ['Spain was the strongest power at sea.', 'After 1588 England was stronger and more daring.', 'Its first lasting colony there came in 1607.'], a: 'England could send ships and start colonies more easily.' },
  watch: 'Two names mean the same thing here, so do not be confused. Counter-Reformation is another name for Catholic Reformation.',
  tip: 'Henry out, Mary in, Elizabeth out.',
  life: 'You can see the result in many American towns, where Episcopal, Baptist and Catholic churches stand on the same street.',
  test: 'Expect a timeline of rulers or lines from a speech by Elizabeth, and a question about reasons.',
  links: ['reformation', 'colonies', 'church'],
  quick: [['Who broke with the pope in 1534?', 'Henry VIII'], ['Which queen went back to the Catholic Church?', 'Mary I'], ['What was defeated in 1588?', 'The Spanish Armada'], ['What did the Jesuits start?', 'Schools'], ['Challenge: Why was it risky to be a church member in England between 1534 and 1603?', 'The official religion kept changing, and people could be punished for the one that had been right before']] };

N.colonies = { name: 'Colonies, missions and religion',
  big: 'Why do people in Brazil speak Portuguese, while most of their neighbors speak Spanish? The answer is a line that two kings drew on a map in 1494. They did not ask the people who lived there.',
  words: [['Treaty of Tordesillas', 'The 1494 deal that divided new lands between Spain and Portugal.'], ['Encomienda', 'The Spanish system of forced Native labor.'], ['Mission', 'A place where priests taught their religion.'], ['Bartolomé de las Casas', 'The priest who spoke out for Native people.'], ['Convert', 'To change a person\'s religion.'], ['Quebec', 'The French town in Canada, started in 1608.']],
  rules: ['1494: lands to the east of the line for Portugal, lands to the west for Spain.', 'Spain: Mexico, Peru and the Caribbean. Portugal: Brazil. Both Catholic.', 'France: Quebec, also Catholic. England: the Atlantic coast, mostly Protestant.', 'Under the encomienda, Native people worked without pay, and many died.', 'Las Casas protested. Laws to protect people were often not obeyed.'],
  pic: tbl(['Country', 'Where', 'Religion', 'Language today'], [['Spain', 'Mexico, Peru', 'Catholic', 'Spanish'], ['Portugal', 'Brazil', 'Catholic', 'Portuguese'], ['France', 'Quebec', 'Catholic', 'French'], ['England', 'Atlantic coast', 'Protestant', 'English']]), cap: 'Each country left its language and faith.',
  ex: { q: 'Why were the English colonies mostly Protestant?', steps: ['England had left the Catholic Church.', 'The colonists brought their own beliefs.', 'Some came to worship in their own Protestant way.'], a: 'The Reformation had made England Protestant.' },
  ex2: { q: 'Test style. A Spanish settler says that the encomienda "teaches and protects" Native people. How could you test this claim?', steps: ['The settler gains from the system.', 'Look for other voices, such as las Casas and Native writers.', 'Look at numbers: did more people live or die?'], a: 'Compare it with other sources. They show forced work and many deaths.' },
  watch: 'Be careful not to say that all Europeans agreed. Some protested. Do not forget, though, that they rarely won.',
  tip: 'One line, two languages.',
  life: 'You can look at a map of South America and still see the line of 1494 in its languages.',
  test: 'Expect a map of colonies or lines from las Casas, and a question about religion, labor or point of view.',
  links: ['conquest', 'explorers', 'england'],
  quick: [['Which two countries signed the treaty of 1494?', 'Spain and Portugal'], ['Who spoke out for Native people?', 'Bartolomé de las Casas'], ['Which country started Quebec?', 'France'], ['What was the encomienda?', 'A system of forced Native labor'], ['Challenge: Why did kings want people in the colonies to share their religion?', 'They believed that it saved souls, and it also made people easier to rule']] };

(window.OWL_NOTE_GROUPS = window.OWL_NOTE_GROUPS || {}).HT7 = { subject: 'Social Studies', state: 'Tennessee', code: 'TN', groups: [
  ['East Asia', ['china', 'mongols', 'japan']],
  ['Byzantium, Islam and Africa', ['byzantium', 'islam', 'scholars', 'goldsalt', 'griots']],
  ['Europe in the Middle Ages', ['church', 'feudal', 'crusades', 'plague']],
  ['New ideas in Europe', ['renaissance', 'reformation', 'england', 'science', 'nations']],
  ['The Americas', ['empires', 'explorers', 'conquest', 'colonies']]] };
(window.OWL_NOTE_FREE = window.OWL_NOTE_FREE || {}).HT7 = ['mongols', 'griots', 'feudal', 'renaissance', 'conquest'];
})();
