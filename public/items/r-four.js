/* Owlmark: every multiple-choice reading question has at least four choices (Nick, 2026-12-15).
   The hand-written Kindergarten and Grade 1 questions were written with three choices, as on Star Early
   Literacy; this adds one more original wrong choice by question id (appended, so the answer index does not move).
   Loaded after rK.js, rKb.js, r1.js and r1b.js, before the choices are shuffled. */
{
const ADD = {
  'rKr-0001': 'bed', 'rKr-0002': 'bus', 'rKr-0003': 'top', 'rKr-0004': 'fox', 'rKr-0005': '4', 'rKr-0006': 'shoe',
  'rKr-0007': 'bed', 'rKr-0008': 'g', 'rKr-0009': 'r', 'rKr-0010': 'm', 'rKr-0011': 'J', 'rKr-0012': 'tub',
  'rKr-0013': '🐮', 'rKr-0014': 'sat', 'rKr-0015': 'she', 'rKr-0016': 'if', 'rKr-0017': '🍞 bread', 'rKr-0018': 'green',
  'rKr-0019': 'apple', 'rKr-0020': 'ran', 'rKr-0021': 'leaf',
  'rKr-0022': 'a big brown cow', 'rKr-0023': 'onto the roof', 'rKr-0024': 'Pip goes to the park.',
  'rKr-0025': 'boats', 'rKr-0026': 'big ears', 'rKr-0027': 'Ducks can swim.',
  'rKr-0028': 'a frog', 'rKr-0029': 'It gets wet in the rain.', 'rKr-0030': 'Kim gets a new hat at the store.', 'rKr-0031': 'It sleeps on the hat.',
  'rKr-0032': 'fish', 'rKr-0033': 'their tails', 'rKr-0034': 'in the sand at the beach', 'rKr-0035': 'Frogs eat bugs.',
  'rKr-0036': 'His dog ran away.', 'rKr-0037': 'eating a snack', 'rKr-0038': 'angry', 'rKr-0039': 'a blue boat',
  'rKr-0040': 'trains', 'rKr-0041': 'turn around', 'rKr-0042': 'to give the bus a ride', 'rKr-0043': 'red',
  'rKr-0044': 'Tia and her friend', 'rKr-0045': 'It is a holiday.', 'rKr-0046': 'She washes the dog.', 'rKr-0047': 'green',
  'rKr-0048': 'how to cook beans', 'rKr-0049': 'The plant gets tall.', 'rKr-0050': 'toys and games', 'rKr-0051': 'It is put in a cup.',
  'rKr-0052': 'his hat', 'rKr-0053': 'on top of the TV', 'rKr-0054': "Max's dad", 'rKr-0055': 'He is sleepy.',
  'rKr-0056': 'birds that fly by the sea', 'rKr-0057': 'its hat', 'rKr-0058': 'put them in a bucket', 'rKr-0059': 'Shells can be small.',
  'r1r-0001': '5', 'r1r-0002': 'lift', 'r1r-0003': 'sun', 'r1r-0004': 'bag', 'r1r-0005': 'cut', 'r1r-0006': 'chin',
  'r1r-0007': 'flag', 'r1r-0008': 'lock', 'r1r-0009': 'pan', 'r1r-0010': 'bead', 'r1r-0011': 'napped', 'r1r-0012': 'went', 'r1r-0013': 'seed',
  'r1r-0014': 'It will never happen.', 'r1r-0015': 'boxing', 'r1r-0016': 'ate its dinner', 'r1r-0017': 'wet', 'r1r-0018': 'dry', 'r1r-0019': 'chair',
  'r1r-0020': 'a crayon', 'r1r-0021': 'He is sleepy.', 'r1r-0022': 'a green tree', 'r1r-0023': 'Crayons should stay in the box.',
  'r1r-0024': 'how birds fly', 'r1r-0025': 'Baby Bats', 'r1r-0026': 'They smell the bugs from far away.', 'r1r-0027': 'under rocks in a river',
  'r1r-0028': 'Her kite is too small.', 'r1r-0029': 'He buys her a new kite.', 'r1r-0030': 'Sam flies away with the kite.', 'r1r-0031': 'a soft rain',
  'r1r-0032': 'how bees make honey', 'r1r-0033': 'a flock', 'r1r-0034': 'Ants are small.', 'r1r-0035': 'to show how to draw an ant',
  'r1r-0036': 'Her feet are cold.', 'r1r-0037': 'sleepy and bored', 'r1r-0038': 'Brothers should always go first.', 'r1r-0039': 'Little Duck likes bread.',
  'r1r-0040': "Grandpa's dog", 'r1r-0041': 'paint the shed', 'r1r-0042': 'falling off the plant', 'r1r-0043': 'The narrator is scared of them.',
  'r1r-0044': 'clouds', 'r1r-0045': 'The Sun Sets', 'r1r-0046': 'They are behind clouds.', 'r1r-0047': 'food and water',
  'r1r-0048': 'to get a new shoe', 'r1r-0049': 'The race is over.', 'r1r-0050': 'Friends should always race.', 'r1r-0051': 'He fell down.',
  'r1r-0052': 'why bikes are red', 'r1r-0053': 'It looks nice.', 'r1r-0054': 'close your eyes', 'r1r-0055': 'to sell bikes',
  'r1r-0056': 'a star', 'r1r-0057': 'moon', 'r1r-0058': 'thick', 'r1r-0059': 'The Moon is very far away.',
  'r1r-0060': 'very sleepy', 'r1r-0061': 'a balloon', 'r1r-0062': 'from sleepy to awake', 'r1r-0063': 'The child ate too much candy.',
  'r1r-0064': 'boats', 'r1r-0065': 'through their tails', 'r1r-0066': 'Whales can swim.', 'r1r-0067': 'sea grass'
};
for (const k of ['RK', 'R1']){ const b = window.OWL_BANK[k]; if (!b) continue;
  for (const it of b.items) if (ADD[it.id] && it.choices.length < 4 && !it.choices.includes(ADD[it.id])) it.choices = it.choices.concat(ADD[it.id]); }
}
