/* ===== Owl Notes: grade 5 science, part 4 (2026-12-23) =====
   Five notes for the Georgia Standards of Excellence topics added in public/items/s5-ga.js (S5L1 classification,
   S5L2 traits, S5L3 cells, S5L4 microorganisms, S5P2a and S5P3 static electricity and magnetism). Coverage and facts
   follow the Georgia Milestones Grade 5 Science Assessment Guide unit texts and the sources listed in the header of
   public/items/s5-ga.js (National MagLab, National Academies). All wording and examples are Owlmark's own. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl, flow } = K;
const N = window.OWL_NOTES.S5;

N.classify = { name: 'Classifying animals and plants',
  big: 'Scientists sort living things into groups by the features they share. Animals are sorted first by whether they have a backbone. Plants are sorted by how they reproduce.',
  words: [['Classify', 'To sort things into groups by features they share.'], ['Vertebrate', 'An animal with a backbone.'], ['Invertebrate', 'An animal without a backbone, such as an insect, a spider, a worm or a snail.'], ['Amphibian', 'A vertebrate with moist skin whose young live in water and breathe with gills.'], ['Reptile', 'A vertebrate with dry scales that breathes with lungs and lays shelled eggs on land.'], ['Mammal', 'A vertebrate with hair or fur whose mothers make milk for their young.'], ['Spore', 'A tiny cell that can grow into a new plant. Ferns and mosses make spores, not seeds.']],
  rules: ['Backbone: vertebrate. No backbone: invertebrate.', 'Fish have scales and fins and breathe with gills.', 'Amphibians have moist skin. Their eggs have no shell and are laid in water.', 'Reptiles have dry scales, breathe with lungs and lay eggs with shells on land.', 'Birds have feathers and lay eggs with hard shells.', 'Mammals have hair or fur, breathe with lungs and feed their young milk.', 'Seed plants make seeds, in flowers (apple tree, rose) or in cones (pine). Ferns and mosses make spores.'],
  pic: tbl(['Group', 'Body covering', 'Breathes with', 'Young'], [['Fish', 'Wet scales', 'Gills', 'Eggs in water'], ['Amphibians', 'Moist skin', 'Gills, then lungs', 'Eggs without shells, in water'], ['Reptiles', 'Dry scales', 'Lungs', 'Eggs with shells, on land'], ['Birds', 'Feathers', 'Lungs', 'Eggs with hard shells'], ['Mammals', 'Hair or fur', 'Lungs', 'Born live, drink milk']]), cap: 'The five groups of vertebrates.',
  ex: { q: 'A dolphin lives in the ocean. It breathes air with lungs and feeds its young milk. Which group is it in?', steps: ['Do not go by where it lives.', 'Lungs and milk are features of mammals.', 'A fish would breathe with gills.'], a: 'Mammals' },
  ex2: { q: 'Test style. A plant has no flowers. It makes seeds inside cones. How is it classified?', steps: ['It makes seeds, so it is a seed plant.', 'It has no flowers, so it is not a flowering plant.', 'Pine trees are an example.'], a: 'A seed plant that does not use flowers' },
  watch: 'Do not sort animals by their looks or by where they live. A bat flies but is a mammal. A shark and a dolphin share the sea but are in different groups.',
  tip: 'Feathers: bird. Fur and milk: mammal. Moist skin and a water start: amphibian.',
  life: 'A pet store sorts animals the same way: fish tanks, reptile cases, bird cages and small mammals each have their own section.',
  test: 'These questions give a table of features. Find the one feature that only one group has, such as feathers or milk, and use it as your evidence.',
  links: ['adapt', 'plants'],
  quick: [['What do we call an animal with a backbone?', 'A vertebrate'], ['Which group has feathers?', 'Birds'], ['Is a frog a reptile or an amphibian?', 'An amphibian'], ['Do ferns make seeds or spores?', 'Spores'], ['Challenge: Why is a bat a mammal and not a bird?', 'It has fur and feeds its young milk']] };

N.traits = { name: 'Inherited and learned traits',
  big: 'Some traits are passed from parents to their young. Others develop during life. Behaviors work the same way: some are instincts, and some are learned.',
  words: [['Trait', 'A feature of a living thing, such as eye color or leaf shape.'], ['Inherited trait', 'A trait passed from parents to offspring.'], ['Acquired trait', 'A trait that develops after birth and is not passed on.'], ['Offspring', 'The young of a living thing.'], ['Instinct', 'A behavior an animal does without being taught.'], ['Learned behavior', 'A behavior that is taught or picked up from experience.']],
  rules: ['Inherited traits come from parents: fur color, eye color, beak shape, flower color.', 'Acquired traits come from life: a scar, a broken tooth, muscles built by exercise.', 'Acquired traits are not passed to offspring.', 'Instincts need no teaching: a spider spinning a web, a baby crying when hungry.', 'Learned behaviors need teaching or practice: reading, riding a bicycle, a dog doing a trick.', 'Plants have both kinds too: flower color is inherited, and leaves yellowed by too little water are acquired.'],
  pic: tbl(['', 'From parents', 'From life'], [['Physical trait', 'Inherited: eye color', 'Acquired: a scar'], ['Behavior', 'Instinct: a bird building a nest', 'Learned: a dog sitting on command']]), cap: 'Two questions sort every example: is it a body feature or a behavior, and where did it come from?',
  ex: { q: 'A dog has brown fur like its mother and knows how to shake hands. Which one is inherited?', steps: ['Brown fur matches the mother, so it came from a parent.', 'Shaking hands had to be taught.', 'Taught behaviors are learned.'], a: 'The brown fur' },
  ex2: { q: 'Test style. A tree was bent by strong wind for many years. Will trees grown from its seeds be bent?', steps: ['The bend was caused by wind during the life of the tree.', 'That makes it an acquired trait.', 'Acquired traits are not passed to offspring.'], a: 'No' },
  watch: 'A skill or an injury cannot be inherited. A parent who plays piano does not have a baby who is born knowing how.',
  tip: 'Ask "Was it born with this?" If not, it is acquired or learned.',
  life: 'You inherited your eye color. You learned to read, and any scar you have is acquired.',
  test: 'To test whether a behavior is an instinct, ask what happens when the young animal is raised with no one to copy.',
  links: ['classify', 'adapt'],
  quick: [['Is eye color inherited or acquired?', 'Inherited'], ['Is a scar inherited or acquired?', 'Acquired'], ['A sea turtle hatchling crawls to the ocean. Instinct or learned?', 'Instinct'], ['Tying shoelaces: instinct or learned?', 'Learned'], ['Challenge: Can an acquired trait be passed to offspring?', 'No']] };

N.gcells = { name: 'Plant and animal cells',
  big: 'All plants and animals are made of cells, which are too small to see without magnification. Plant cells and animal cells share three main parts, and plant cells have two more.',
  words: [['Cell', 'The smallest unit of a living thing.'], ['Microscope', 'A tool that makes very small things look larger.'], ['Cell membrane', 'The thin outer layer of a cell. It controls what goes in and out.'], ['Nucleus', 'The control center of the cell.'], ['Cytoplasm', 'The jelly-like material that fills the cell.'], ['Cell wall', 'A rigid layer outside the membrane of a plant cell. It gives support.'], ['Chloroplast', 'A green part of a plant cell that makes food using sunlight.']],
  rules: ['Cells are seen with a microscope or a strong hand lens.', 'Both plant and animal cells have a cell membrane, a nucleus and cytoplasm.', 'Only plant cells have a cell wall and chloroplasts.', 'Chloroplasts make food from carbon dioxide and water, using sunlight.', 'The cell wall is stiff, so plant cells often look like boxes.', 'Animals eat their food, so animal cells do not need chloroplasts.'],
  pic: tbl(['Cell part', 'Job', 'Plant cell', 'Animal cell'], [['Cell membrane', 'Controls what goes in and out', 'Yes', 'Yes'], ['Nucleus', 'Control center', 'Yes', 'Yes'], ['Cytoplasm', 'Fills the cell', 'Yes', 'Yes'], ['Cell wall', 'Rigid support', 'Yes', 'No'], ['Chloroplasts', 'Make food with sunlight', 'Yes', 'No']]), cap: 'Three shared parts, two plant-only parts.',
  ex: { q: 'Under a microscope, a cell has a stiff outer layer and small green parts. Is it a plant cell or an animal cell?', steps: ['The stiff outer layer is a cell wall.', 'The green parts are chloroplasts.', 'Only plant cells have these.'], a: 'A plant cell' },
  ex2: { q: 'Test style. A student makes a cell model with a plastic bag, gelatin and a grape. Which part does the grape stand for?', steps: ['The bag is the outer boundary: the cell membrane.', 'The gelatin fills the bag: the cytoplasm.', 'The single round object inside is the control center.'], a: 'The nucleus' },
  watch: 'Do not mix up the cell wall and the cell membrane. Every cell has a membrane. Only plant cells have a wall outside it.',
  tip: 'Plants stand tall and make food, so their cells have walls and chloroplasts.',
  life: 'A leaf looks green because its cells are packed with green chloroplasts.',
  test: 'For "compare" questions, name what both cells have first, then name the two parts only plant cells have.',
  links: ['microbes', 'plants'],
  quick: [['Which part is the control center of a cell?', 'The nucleus'], ['Which part makes food in a plant cell?', 'The chloroplast'], ['Do animal cells have a cell wall?', 'No'], ['Which tool is used to see cells?', 'A microscope'], ['Challenge: Name the three parts both plant and animal cells have.', 'Cell membrane, nucleus and cytoplasm']] };

N.microbes = { name: 'Microorganisms',
  big: 'Microorganisms are living things too small to see without magnification. Some help larger living things, some harm them, and many have no effect on them at all.',
  words: [['Microorganism', 'A living thing too small to see without magnification.'], ['Bacteria', 'Microorganisms made of a single cell.'], ['Decomposer', 'A living thing that breaks down dead plants and animals.'], ['Beneficial', 'Helpful.'], ['Harmful', 'Causing damage or illness.'], ['Mold', 'A fuzzy growth of tiny living things on food or damp surfaces.']],
  rules: ['Helpful: bacteria turn milk into yogurt and cheese.', 'Helpful: bacteria in the intestine help digest food and make some vitamins.', 'Helpful: decomposers break down dead material and return it to the soil.', 'Harmful: some microorganisms cause illness, such as a sore throat or food poisoning.', 'Harmful: some spoil food.', 'Only a small share of microorganisms cause disease.', 'Washing hands, cooking food fully and keeping food cold protect people from harmful ones.'],
  pic: tbl(['What the microorganism does', 'Helpful or harmful?'], [['Turns milk into yogurt', 'Helpful'], ['Helps digest food', 'Helpful'], ['Breaks down dead leaves', 'Helpful'], ['Causes food poisoning', 'Harmful'], ['Spoils bread or meat', 'Harmful']]), cap: 'Judge a microorganism by what it does to larger living things.',
  ex: { q: 'Bacteria in soil break down a dead log. Is this helpful or harmful to the forest?', steps: ['Breaking down the log returns its materials to the soil.', 'New plants use those materials.', 'That helps the forest.'], a: 'Helpful' },
  ex2: { q: 'Test style. Bread left on a warm counter grows mold in 5 days. Bread in the refrigerator has no mold after 5 days. What does this show?', steps: ['Only the temperature was different.', 'The warm bread grew mold. The cold bread did not.', 'So cold slows the growth of mold.'], a: 'Mold grows more slowly in the cold.' },
  watch: 'Not all bacteria are germs. Most do not harm us, and many are needed.',
  tip: 'In an argument question, give one piece of evidence for "some help" and one for "some harm."',
  life: 'Yogurt, cheese and the compost pile in a garden all depend on helpful microorganisms.',
  test: 'These questions ask you to support a claim with evidence. Use the numbers in the table, and never claim more than the data show.',
  links: ['gcells', 'eco'],
  quick: [['Can you see one bacterium without a microscope?', 'No'], ['Name one food made with helpful bacteria.', 'Yogurt or cheese'], ['What do decomposers do?', 'Break down dead plants and animals'], ['Name one way to protect yourself from harmful microorganisms.', 'Wash your hands with soap'], ['Challenge: Do most microorganisms cause disease?', 'No, only a small share do']] };

N.static = { name: 'Static electricity and electromagnets',
  big: 'Static electricity is a charge that builds up on an object and can jump. Current electricity flows in a circuit. Current flowing through a coil of wire makes a magnet you can switch on and off.',
  words: [['Static electricity', 'An electric charge that builds up on the surface of an object.'], ['Discharge', 'The sudden jump of a built-up charge, such as a spark or lightning.'], ['Electric current', 'A steady flow of electric charge through a circuit.'], ['Permanent magnet', 'A magnet that has its magnetic field all the time.'], ['Electromagnet', 'A magnet made by electric current flowing through a coil of wire, often around an iron core.'], ['Magnetic field', 'The space around a magnet where it can pull or push.']],
  rules: ['Rubbing two objects together can build up a static charge.', 'A charged object pulls on uncharged objects, such as a balloon picking up bits of paper.', 'Two objects with the same kind of charge push each other apart.', 'Lightning is a giant discharge of static electricity.', 'People use current electricity, which flows through a complete circuit.', 'An electromagnet works only while current flows. More coils of wire make it stronger.', 'Magnets pull on iron and steel. Their fields pass through paper, wood and glass, but the pull weakens with distance.'],
  pic: tbl(['', 'Permanent magnet', 'Electromagnet'], [['Magnetic when?', 'All the time', 'Only while current flows'], ['Needs a battery?', 'No', 'Yes'], ['Can be switched off?', 'No', 'Yes'], ['Example', 'Refrigerator magnet', 'Scrapyard crane']]), cap: 'Choose the magnet that fits the job.',
  ex: { q: 'A wire is wrapped around a nail and joined to a battery. The nail picks up paper clips. What happens when the battery is removed?', steps: ['The nail is a magnet only while current flows.', 'Removing the battery stops the current.', 'The magnetism fades.'], a: 'The paper clips fall off.' },
  ex2: { q: 'Test style. An electromagnet with 10 coils lifts 3 clips. With 20 coils it lifts 7. Predict the result with 30 coils.', steps: ['More coils gave more clips.', 'The pattern is going up.', 'So 30 coils should lift more than 7.'], a: 'More than 7 clips' },
  watch: 'A rubbed balloon is not a magnet. It holds an electric charge. It is not magnetic.',
  tip: 'Static builds up and jumps. Current flows around a loop.',
  life: 'The small shock from a doorknob after you walk across carpet is a tiny version of lightning.',
  test: 'When asked which magnet to use, look for the words "turn off" or "let go." They point to an electromagnet.',
  links: ['circuit', 'force'],
  quick: [['What builds up when you rub a balloon on your hair?', 'A static charge'], ['Is lightning static or current electricity?', 'Static'], ['Which magnet can be switched off?', 'An electromagnet'], ['Does a magnet pull on an aluminum can?', 'No'], ['Challenge: Name one way to make an electromagnet stronger.', 'Add more coils of wire']] };

const G = window.OWL_NOTE_GROUPS.S5.groups;
G[1][1].push('static'); G[3][1].push('classify', 'traits', 'gcells', 'microbes');
window.OWL_NOTE_FREE.S5.push('gcells'); // Nick's card 2026-12-23: science stays at about one quarter free, like math and reading
})();
