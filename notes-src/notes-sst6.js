/* Owl Notes, Tennessee grade 6 social studies (set HT6): the topics written for Tennessee. The other topics are shared notes (see
   notes-ssz-share.js). Original wording. SOURCES CHECKED: the facts come from the lessons and questions in public/items/ht6*.js,
   where each source is listed. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const NOTES = window.OWL_NOTES = window.OWL_NOTES || {}; const N = NOTES.HT6 = NOTES.HT6 || {};

N.israel = { name: 'Ancient Israel: land and history',
  big: 'Find a small shop on a busy corner between two huge stores. Everyone passes it, and everyone wants the corner. Ancient Israel was in a place like that, between Egypt and Mesopotamia. Its people lost their land more than once, and they kept their story.',
  words: [['Canaan', 'The strip of land by the Mediterranean, between Egypt and Mesopotamia.'], ['Israelites', 'The people who settled there and became the Jewish people.'], ['Jerusalem', 'The capital that King David chose.'], ['Judah', 'The southern kingdom after the split.'], ['Babylonian Captivity', 'The years when many Jews were held in Babylon.'], ['Cyrus', 'The Persian king who let them go home.']],
  rules: ['Saul, David and Solomon were the first three kings.', 'David made Jerusalem the capital. Solomon built the temple.', 'After Solomon the land split: Israel in the north and Judah in the south.', '586 BC: Babylon destroyed the temple and took many Jews away.', '539 BC: Cyrus of Persia won Babylon and let them return.'],
  pic: K.flow([['Kings', 'one kingdom'], ['Split', 'north, south'], ['586 BC', 'Babylon'], ['539 BC', 'Cyrus']]), cap: 'One kingdom, two kingdoms, captivity, return.',
  ex: { q: 'How many years passed from 586 BC to 539 BC?', steps: ['BC years count down toward 1.', 'So subtract the smaller from the larger.', '586 − 539 = 47.'], a: '47 years' },
  ex2: { q: 'Test style. Why was the split after Solomon dangerous?', steps: ['One kingdom has one army and one treasury.', 'After the split, each half had less of both.', 'Large empires were nearby.'], a: 'Each half was weaker and easier to conquer.' },
  watch: 'Be careful with BC dates. 586 BC comes before 539 BC, although the number is larger.',
  tip: 'Saul, David, Solomon, split.',
  life: 'You can see Jerusalem in the news today. It is a holy city for Jews, Christians and Muslims.',
  test: 'Expect a map or a timeline, and a question about why the place mattered or in which order things happened.',
  links: ['judaism', 'mesolife', 'christianity'],
  quick: [['Which king made Jerusalem the capital?', 'David'], ['Who built the temple?', 'Solomon'], ['Which empire destroyed the temple in 586 BC?', 'Babylon'], ['Who let the Jews return?', 'Cyrus of Persia'], ['Challenge: Why did both traders and armies care about this small land?', 'It was the land route between Egypt and Mesopotamia']] };

N.judaism = { name: 'Judaism',
  big: 'In the ancient world, most people prayed to a god of the sun, a god of the river and many others. One small people said that there is only one God, and that God cares how you treat other people. That idea shaped much of the world.',
  words: [['Monotheism', 'Belief in one God.'], ['Covenant', 'A solemn agreement.'], ['Abraham', 'The father of the Jewish people, who made a covenant with God.'], ['Moses', 'The leader who, the Bible says, brought the people out of Egypt.'], ['Ten Commandments', 'The main laws that Moses received.'], ['Tanakh', 'The holy writings of Judaism. The first part is the Torah.']],
  rules: ['There is one God.', 'Abraham made a covenant with God, and the people promised to be faithful.', 'Moses received the Ten Commandments.', 'Each person has worth and must act justly.', 'Even kings had to obey God\'s laws.'],
  pic: tbl(['', 'Ancient Egypt', 'Judaism'], [['Gods', 'Many', 'One'], ['Ruler', 'Seen as a god', 'A person under the law'], ['Right and wrong', 'Order, called ma\'at', 'Commandments']]), cap: 'Two ways to see gods and rulers.',
  ex: { q: 'Break the word monotheism into parts. What does it mean?', steps: ['Mono means one.', 'Theos is Greek for god.', 'The ending -ism means a belief.'], a: 'Belief in one God' },
  ex2: { q: 'Test style. A law says to leave some grain in the field for the poor and the stranger. Which teaching of Judaism does it show?', steps: ['The law is not about prayer.', 'It is about how to treat other people.', 'Match it with a rule on this page.'], a: 'Each person has worth, and people must act justly.' },
  watch: 'Be careful with the order of the people. Abraham came first, then Moses, then the kings.',
  tip: 'One God, one covenant, ten commandments.',
  life: 'You live with one gift of this tradition every week. A day of rest each week comes from it.',
  test: 'Expect lines from the Ten Commandments or a table of beliefs, and a question about how Judaism was different.',
  links: ['israel', 'christianity', 'egyptland'],
  quick: [['What does monotheism mean?', 'Belief in one God'], ['Who received the Ten Commandments?', 'Moses'], ['What is a covenant?', 'A solemn agreement'], ['What are the holy writings called?', 'The Tanakh'], ['Challenge: Why was it a new idea that a king had to obey the same law as everyone else?', 'In many lands the king was seen as a god or made the laws himself']] };

N.indiafaith = { name: 'India: caste, Hinduism and Buddhism',
  big: 'You know that if you are kind, people are often kind to you. In ancient India this idea became part of two great religions. What you do comes back to you, they teach, if not in this life, then in the next.',
  words: [['Caste', 'A group that a person is born into.'], ['Dharma', 'A person\'s duty.'], ['Karma', 'The effect of what you do.'], ['Reincarnation', 'Being born again in a new life.'], ['Siddhartha Gautama', 'The prince who became the Buddha.'], ['Nirvana', 'Freedom from suffering, the goal of Buddhism.']],
  rules: ['Caste shaped a person\'s job and marriage.', 'Hinduism grew slowly from many peoples and writings, such as the Vedas. It has no single founder.', 'Its goal is moksha, freedom from being born again and again.', 'The Buddha taught Four Noble Truths: suffering comes from desire, and it can end.', 'The Eightfold Path is the way to Nirvana. It is open to people of any caste.'],
  pic: tbl(['', 'Hinduism', 'Buddhism'], [['Founder', 'None known', 'Siddhartha Gautama'], ['Holy writings', 'Vedas and others', 'Teachings of the Buddha'], ['Goal', 'Moksha', 'Nirvana'], ['Both teach', 'Karma, rebirth', 'Karma, rebirth']]), cap: 'Two religions with the same home.',
  ex: { q: 'Name two things that the two religions share.', steps: ['Look at the last row of the table.', 'Both began in India.', 'Both have a goal beyond this life.'], a: 'They share karma and rebirth, and both began in India.' },
  ex2: { q: 'Test style. Why might a poor person of a low caste like the teaching of the Buddha?', steps: ['Caste was fixed at birth.', 'The Eightfold Path was open to anyone.', 'What mattered was how you lived.'], a: 'The path was open to all, whatever their caste.' },
  watch: 'Be careful not to name the Buddha as the founder of Hinduism. He grew up in a Hindu land and taught a new path.',
  tip: 'Do good, get good: karma.',
  life: 'You may hear people say "That is karma" as a joke. Now you know that it is a serious idea for more than a billion people.',
  test: 'Expect a table or lines from a holy text, and a question that asks you to compare the two religions.',
  links: ['india', 'silk', 'confucius'],
  quick: [['Who was the Buddha?', 'Siddhartha Gautama, a prince who became a teacher'], ['What is dharma?', 'A person\'s duty'], ['What is the goal of Buddhism?', 'Nirvana'], ['Which religion has no known founder?', 'Hinduism'], ['Challenge: According to the Buddha, how could wanting less make you suffer less?', 'If suffering comes from desire, then a person who wants less is hurt less by what is missing']] };

N.chinarule = { name: 'China: land and rulers',
  big: 'How would you keep order in a school with a million students? You could use strict rules and hard punishments. You could also teach everyone to behave well. China\'s rulers tried both. The first way was fast, and the second way lasted.',
  words: [['Dynasty', 'A family of rulers.'], ['Mandate of Heaven', 'The belief that heaven gives a good ruler the right to rule.'], ['Legalism', 'The idea of strict laws and hard punishments.'], ['Qin Shi Huangdi', 'The first emperor, who joined the states in 221 BC.'], ['Han', 'The dynasty that ruled for about 400 years.'], ['Yellow River', 'The river where farming and cities began.']],
  rules: ['Deserts, mountains and the sea kept China partly apart from other lands.', 'Floods and revolts were seen as signs that a ruler had lost the mandate.', '221 BC: Qin Shi Huangdi made one China, with one writing, one money and one set of weights.', 'His rule was so hard that people rebelled. The Qin lasted only 15 years.', 'The Han used the ideas of Confucius and lasted about 400 years.'],
  pic: K.flow([['New ruler', 'has the mandate'], ['Good years', 'peace, food'], ['Bad years', 'floods, taxes'], ['Revolt', 'mandate lost'], ['Again', 'new dynasty']]), cap: 'The rise and fall of dynasties.',
  ex: { q: 'Why did the first emperor make one kind of writing?', steps: ['The old states wrote words in different ways.', 'Orders from the capital could be misread.', 'With one writing, every official could read the same order.'], a: 'It made the whole land easier to govern.' },
  ex2: { q: 'Test style. A flood destroys villages, and a rebel says, "Heaven is angry with the emperor." Which idea does the rebel use?', steps: ['The rebel links a disaster with the ruler.', 'The belief says that heaven supports only good rulers.', 'Name the belief.'], a: 'The Mandate of Heaven' },
  watch: 'Be careful with the word mandate. It was not a law on paper. It was a belief that explained why rulers win or lose power.',
  tip: 'Qin: quick and cruel. Han: long and learned.',
  life: 'You can test the two ways. When do rules work best on you, and when does a good example work better?',
  test: 'Expect a diagram of the cycle or lines from a ruler, and a question about how China was governed.',
  links: ['confucius', 'silk', 'indiafaith'],
  quick: [['What is a dynasty?', 'A family of rulers'], ['Who was the first emperor of China?', 'Qin Shi Huangdi'], ['Which dynasty lasted about 400 years?', 'The Han'], ['What does legalism use?', 'Strict laws and hard punishments'], ['Challenge: Why did using one kind of money help trade?', 'Merchants from different regions could agree on a price without changing coins']] };

N.greekwars = { name: 'Greek wars and Alexander',
  big: 'Two rivals on your street join together when a stranger bothers them both. When the stranger leaves, they start to fight each other again. That is the story of Athens and Sparta. A third neighbor then took over both of them.',
  words: [['Persian Wars', 'The wars of Greeks against Persia.'], ['Peloponnesian War', 'The war of Athens against Sparta, 431 to 404 BC.'], ['Macedonia', 'The kingdom north of the Greek cities.'], ['Philip', 'The king of Macedonia who took control of Greece.'], ['Alexander the Great', 'Philip\'s son, who conquered from Egypt to India.'], ['Hellenistic', 'Greek culture mixed with others after Alexander.']],
  rules: ['490 and 480 BC: Persia attacked. The Greeks held it off at Marathon and at sea near Salamis.', 'Athens grew rich and strong, and Sparta feared it.', '431 to 404 BC: they fought each other. Both were weaker afterward.', '338 BC: Philip took control of the divided cities.', '336 to 323 BC: Alexander built a huge empire and spread Greek culture.'],
  pic: K.flow([['Persia', 'Greeks unite'], ['Rivals', 'Athens, Sparta'], ['War', 'both weak'], ['Philip', 'takes Greece'], ['323 BC', 'Alexander dies']]), cap: 'United, divided, conquered.',
  ex: { q: 'How long did the Peloponnesian War last?', steps: ['It began in 431 BC and ended in 404 BC.', 'Subtract: 431 − 404 = 27.', 'BC years count down.'], a: '27 years' },
  ex2: { q: 'Test style. How did the war between Athens and Sparta help Macedonia?', steps: ['The war cost men, ships and money.', 'Afterward the cities still did not trust each other.', 'Philip faced weak cities, not one strong Greece.'], a: 'It left the Greek cities weak and divided.' },
  watch: 'Two wars are easy to mix up, so be careful. Persian: Greeks against Persia. Peloponnesian: Greeks against Greeks.',
  tip: 'Unite, fight, fall, spread.',
  life: 'You can run a marathon because of a story from these wars. It says that a messenger ran from Marathon to Athens.',
  test: 'Expect a map of Alexander\'s empire or a timeline, and a question about cause and effect.',
  links: ['greece', 'greeklife', 'republic'],
  quick: [['Against whom did the Greeks unite in 480 BC?', 'Persia'], ['Which two cities fought from 431 BC?', 'Athens and Sparta'], ['Who was Alexander\'s father?', 'Philip of Macedonia'], ['What is Hellenistic culture?', 'Greek culture mixed with others'], ['Challenge: Alexander died at 32 with no strong heir. What do you think happened to his empire?', 'His generals fought over it and divided it']] };

N.builders = { name: 'Roman builders and gods',
  big: 'Lean two playing cards against each other, and they hold each other up. A Roman arch works in the same way. With arches, good concrete and many workers, the Romans built things that still stand after 2,000 years.',
  words: [['Arch', 'A curved shape that spreads weight to its sides.'], ['Aqueduct', 'A channel that brings water to a city.'], ['Gravity', 'The force that pulls things down.'], ['Sewer', 'A pipe or tunnel that carries dirty water away.'], ['Temple', 'A house for a god.'], ['Concrete', 'A mix that dries as hard as stone.']],
  rules: ['An arch can hold more than a flat beam.', 'Aqueducts used gravity. The channel went slightly downhill all the way.', 'Roads had layers of stone and ditches at the sides, so rain ran off.', 'Sewers kept cities cleaner.', 'Romans had many gods. They believed that honoring them kept the city safe.'],
  pic: tbl(['Work', 'How it helped'], [['Arch', 'Strong bridges and halls'], ['Aqueduct', 'Clean water for the city'], ['Road', 'Fast armies, trade, messages'], ['Sewer', 'Less dirt and sickness'], ['Temple', 'A place to honor a god']]), cap: 'Each building solved a problem.',
  ex: { q: 'A Roman army marches 20 miles a day. How long does it need for 300 miles of good road?', steps: ['Divide the distance by the miles for each day.', '300 ÷ 20 = 15.', 'On muddy paths it would take longer.'], a: '15 days' },
  ex2: { q: 'Test style. How did good roads help Rome to rule its empire?', steps: ['Faraway places might rebel or be attacked.', 'Hard, straight roads let soldiers and messages move fast.', 'Merchants used them, too, and paid taxes.'], a: 'Armies, orders and goods could move quickly.' },
  watch: 'Be careful not to say that the Romans invented the arch. They used it more, and in more ways, than anyone before them.',
  tip: 'Arch up, water down, roads out.',
  life: 'You can look for arches in your town. Check bridges, doors and old churches.',
  test: 'Expect a drawing of an aqueduct or a road, and a question about how it worked or why it mattered.',
  links: ['empire', 'republic', 'christianity'],
  quick: [['What makes the water move in an aqueduct?', 'Gravity'], ['What does an arch do with weight?', 'It spreads it to the sides'], ['Why did roads have ditches?', 'So that rain could run off'], ['Did the Romans have one god or many?', 'Many'], ['Challenge: Why did leaders pay for baths, water and temples?', 'It kept people healthy and happy, honored the gods and made the leaders popular']] };

N.christianity = { name: 'Christianity and the Jewish Diaspora',
  big: 'How does an idea travel without radio, phones or printing? It needs people, roads and letters. A small group in one corner of the Roman Empire had all three. In less than 400 years its faith was the religion of the empire.',
  words: [['Jesus', 'The Jewish teacher whose followers believe that he is the Messiah.'], ['Messiah', 'The leader promised by God.'], ['Paul', 'The teacher who took the faith to many cities.'], ['Diaspora', 'The scattering of a people to many lands.'], ['Synagogue', 'A Jewish house of prayer and study.'], ['Constantine', 'The emperor who let Christians worship openly in 313.']],
  rules: ['Christianity grew out of Judaism and kept the belief in one God.', 'Its teachings include love of others, forgiveness and eternal life.', 'Paul took it to people who were not Jewish. Roman roads and peace helped him.', 'In AD 70 and the 130s Rome crushed Jewish revolts. More Jews had to live in other lands.', 'Christians were sometimes punished until 313, when Constantine allowed their worship.'],
  pic: K.flow([['Jesus', 'teaches'], ['Paul', 'travels, writes'], ['AD 70', 'temple destroyed'], ['313', 'worship allowed'], ['380', 'official religion']]), cap: 'From a small group to the whole empire.',
  ex: { q: 'Why did Roman roads matter to the spread of Christianity?', steps: ['Teachers such as Paul had to travel.', 'Safe roads and sea routes joined the cities.', 'Letters went the same way.'], a: 'People and ideas could move across the empire.' },
  ex2: { q: 'Test style. After AD 70 there was no temple. How did Judaism go on?', steps: ['People could not meet at the temple.', 'They could meet in synagogues in any land.', 'Teachers called rabbis explained the holy books.'], a: 'Synagogues, teachers and holy books kept the faith alive in many lands.' },
  watch: 'Be careful with the word diaspora. It means that a people is scattered. It does not mean that the religion ended.',
  tip: 'People, roads, letters.',
  life: 'You use a date from this story every day. Our years are counted from about the time when Jesus was born.',
  test: 'Expect a map of Paul\'s travels or a timeline, and a question about why the religion spread or what Constantine changed.',
  links: ['judaism', 'empire', 'builders'],
  quick: [['Which religion did Christianity grow out of?', 'Judaism'], ['Who took the faith to many cities?', 'Paul'], ['What did Constantine do in 313?', 'He let Christians worship openly'], ['What is a synagogue?', 'A Jewish house of prayer and study'], ['Challenge: Why did some emperors punish Christians?', 'Christians would not honor the emperor as a god, and that looked disloyal']] };

(window.OWL_NOTE_GROUPS = window.OWL_NOTE_GROUPS || {}).HT6 = { subject: 'Social Studies', state: 'Tennessee', code: 'TN', groups: [
  ['First civilizations', ['early', 'mesoland', 'mesolife', 'egyptland', 'egyptlife', 'israel', 'judaism']],
  ['India and China', ['india', 'indiafaith', 'chinarule', 'confucius', 'silk']],
  ['Greece and Rome', ['greece', 'greekwars', 'greeklife', 'republic', 'empire', 'builders', 'christianity']]] };
(window.OWL_NOTE_FREE = window.OWL_NOTE_FREE || {}).HT6 = ['early', 'mesolife', 'egyptland', 'chinarule', 'builders'];
})();
