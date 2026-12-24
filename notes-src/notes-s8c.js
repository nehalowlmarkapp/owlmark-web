/* ===== Owl Notes: grade 8 science, part 3 (2026-12-24) =====
   Two notes for the topics added in public/items/s8-ma.js: heredity (alleles and Punnett squares) and engineering
   (design, materials and manufacturing). Keys match the topic ids in OWL_TOPICS.S8.
   Facts were checked against the same public pages as that question file: OpenStax Biology 2e 12.1 (Mendel's pea
   plants: tall dominant over dwarf, 787 tall and 277 dwarf in the second generation; round seeds dominant over
   wrinkled; yellow seeds dominant over green), OpenStax Concepts of Biology 8.2 (two copies of each gene, one from
   each parent; dominant and recessive alleles; 3 : 1 result of crossing two plants with different alleles), the 2016
   Massachusetts Science and Technology/Engineering Curriculum Framework (grades 6 to 8 Technology/Engineering
   standards: criteria and constraints, decision matrix, scale, properties of metals, plastics, wood and ceramics,
   manufacturing processes, human and computer control), Chemistry LibreTexts 12.1 (classes of materials), OSHA
   publication 3080 (hand and power tool safety).
   All examples, tables and wording are Owlmark's own. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl } = K;
const N = window.OWL_NOTES.S8;

N.heredity = { name: 'Heredity: alleles and Punnett squares',
  big: 'Offspring look like their parents because parents pass on genes. In organisms that reproduce sexually, an offspring gets one copy of each gene from each parent. The two copies can be different versions, called alleles. Which alleles an organism has, and which of them is dominant, decides the trait that shows. A Punnett square predicts the chances for the offspring of two parents.',
  words: [['Gene', 'A section of a chromosome that holds the instructions for making a protein. The protein affects a trait.'], ['Chromosome', 'A long structure in the nucleus of a cell that carries many genes. Chromosomes come in pairs, one from each parent.'], ['Allele', 'One version of a gene, such as T or t.'], ['Dominant allele', 'An allele whose trait shows when only one copy is present. It is written with a capital letter.'], ['Recessive allele', 'An allele whose trait shows only when both copies are present. It is written with a small letter.'], ['Punnett square', 'A table that shows every way the alleles of two parents can pair up in their offspring.']],
  rules: ['An organism has two alleles of each gene: one from its mother and one from its father.', 'Each parent passes on only one of its two alleles, and which one is a matter of chance.', 'If at least one allele is dominant, the dominant trait shows.', 'The recessive trait shows only when both alleles are recessive.', 'A recessive allele can be carried without showing and can show again in a later generation.', 'A Punnett square gives chances, so real counts are close to the prediction but seldom exactly equal to it.'],
  pic: tbl(['', 'T (from one parent)', 't (from one parent)'], [['T (from the other parent)', 'TT: tall', 'Tt: tall'], ['t (from the other parent)', 'Tt: tall', 'tt: dwarf']]), cap: 'A Punnett square for two pea plants that are both Tt. Three of the four boxes have a T, so about 3 of every 4 offspring are tall and 1 is dwarf.',
  ex: { q: 'In pea plants, round seeds (R) are dominant over wrinkled seeds (r). An Rr plant is crossed with an rr plant. What fraction of the offspring should have wrinkled seeds?', steps: ['List what each parent can give: the Rr parent gives R or r. The rr parent gives only r.', 'Pair them up: Rr, Rr, rr, rr.', 'Wrinkled seeds need rr: 2 of the 4 pairs.'], a: 'One half' },
  ex2: { q: 'Test style. Two pea plants with yellow seeds are crossed. Some offspring have green seeds. Yellow (Y) is dominant over green (y). What alleles do the parents have?', steps: ['A green-seed offspring is yy, so it got a y from each parent.', 'Each parent has yellow seeds, so each also has a Y.', 'Both parents are Yy.'], a: 'Both parents are Yy.' },
  watch: 'Thinking that "dominant" means stronger or more common. It only tells which trait shows when two different alleles are together.',
  tip: 'Write the two alleles of each parent along the top and the side of the square before you fill in any box.',
  life: 'Plant breeders use these rules. Two tall pea plants can still give some dwarf offspring if both carry the hidden t allele.',
  test: 'Expect a Punnett square or a table of offspring counts. You may have to find the parents\' alleles from their offspring, or compare a prediction with real counts.',
  links: ['genes', 'natsel'],
  quick: [['How many alleles of each gene does an organism have?', 'Two, one from each parent'], ['A pea plant is Tt. Is it tall or dwarf?', 'Tall, because T is dominant'], ['Which alleles does a plant with a recessive trait have?', 'Two recessive alleles, such as tt'], ['Tt × Tt: what fraction of the offspring should be dwarf?', 'One fourth'], ['Challenge: A Tt × Tt cross gives 400 offspring. About how many should be tall?', 'About 300, because three fourths of 400 is 300']] };

N.engineer = { name: 'Engineering: design, materials and manufacturing',
  big: 'Engineers solve problems by designing things. They begin by stating what the design must do and what limits it must stay within. They compare possible solutions with data, choose materials for their properties, draw plans to scale, build and test a prototype, and plan the steps for making the product.',
  words: [['Criteria', 'What a design must do to be successful.'], ['Constraints', 'Limits on a design, such as cost, size, mass, time and materials.'], ['Decision matrix', 'A table that compares each possible solution with each criterion and constraint.'], ['Prototype', 'A first working model that is built to be tested.'], ['Trade-off', 'Giving up some of one good thing to get more of another.'], ['Scale', 'The number that links a length on a drawing to the real length, such as 1 centimeter = 5 centimeters.'], ['Quality control', 'Checking finished products against the plan.']],
  rules: ['Sort the rules of a problem into criteria (jobs) and constraints (limits) first.', 'A solution that breaks a constraint is out, however well it works.', 'Choose materials for their properties. Metals conduct thermal energy and electricity well. Wood and most plastics do not.', 'On a scale drawing, multiply every length by the same number to get the real length.', 'Test a prototype, change what failed, and test again before making many copies.', 'Computer-controlled machines make many identical parts, but they must be programmed and set up first. Work by hand is flexible, but each piece varies a little.'],
  pic: tbl(['Process', 'What it does', 'Example'], [['Separating', 'Removes material', 'Sawing, drilling'], ['Forming', 'Changes shape, removes nothing', 'Bending, molding'], ['Assembling', 'Joins parts', 'Screws, glue'], ['Finishing', 'Protects or decorates the surface', 'Paint, varnish'], ['Quality control', 'Checks against the plan', 'Measuring each product']]), cap: 'Five basic steps in making a product. Most products go through several of them, in order.',
  ex: { q: 'A plan has a scale of 1 centimeter = 4 centimeters. A shelf is 15 centimeters long on the plan. How long is the real shelf?', steps: ['Read the scale: each centimeter on the plan stands for 4 real centimeters.', 'Multiply: 15 × 4.', 'Work it out: 60 centimeters.'], a: '60 centimeters' },
  ex2: { q: 'Test style. A water bottle must keep a drink cold for 6 hours and cost under $15. Bottle A: 8 hours, $18. Bottle B: 7 hours, $12. Bottle C: 3 hours, $6. Which should be chosen?', steps: ['Constraint: under $15. Bottle A costs $18, so it is out.', 'Criterion: cold for 6 hours. Bottle C lasts 3 hours, so it is out.', 'Bottle B meets both.'], a: 'Bottle B' },
  watch: 'Choosing the design with the best test result without checking the constraints. Check the limits first.',
  tip: 'In a decision matrix, cross out every choice that breaks a rule. Then compare the trade-offs of the choices that are left.',
  life: 'A bicycle frame is formed from metal tubes, cut to length, joined, painted and inspected before it is sold.',
  test: 'Expect a design problem with a data table. You may have to pick the best solution, read a scale, name a manufacturing step or suggest how to improve a prototype.',
  links: ['density', 'practice'],
  quick: [['Is "costs no more than $12" a criterion or a constraint?', 'A constraint'], ['Which kind of material lets thermal energy pass through fastest: metal, wood or plastic?', 'Metal'], ['Scale 1 centimeter = 5 centimeters. What real length is 8 centimeters on the plan?', '40 centimeters'], ['Which manufacturing process is painting?', 'Finishing'], ['Challenge: Why build a second prototype after changing a design?', 'To check that the change works and did not cause a new problem']] };

const G = window.OWL_NOTE_GROUPS.S8.groups;
G[1][1].push('heredity');
G.push(['Technology and engineering', ['engineer']]);
})();
