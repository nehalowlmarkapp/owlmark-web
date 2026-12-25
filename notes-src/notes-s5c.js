/* ===== Owl Notes: grade 5 science, part 3 (2026-12-23) =====
   Engineering design (Technology/Engineering), for the topic added in public/items/s5-ma.js. Coverage follows the
   Massachusetts DESE "Instructional Guidelines 3rd-5th Grade" for 3.3-5-ETS1-2, 4.3-5-ETS1-3 and 5.3-5-ETS3-2(MA):
   criteria and constraints, comparing solutions, properties of materials, prototypes, failure points, controlled tests
   and drawings that show how parts relate. All wording and examples are Owlmark's own; the numbers are made up. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { tbl, flow } = K;
const N = window.OWL_NOTES.S5;

N.design = { name: 'Engineering design',
  big: 'Engineers solve problems by designing things. They say what the design must do and what its limits are, compare ideas, build a model, test it and make it better.',
  words: [['Criteria', 'What a design must do to be a success. One of them is a criterion.'], ['Constraint', 'A limit on the design, such as cost, size, time or materials.'], ['Solution', 'A design that is meant to solve the problem.'], ['Prototype', 'A first model of a design, built so it can be tested.'], ['Failure point', 'The place or part where a design stops working.'], ['Trade-off', 'Giving up some of one good thing to get more of another, such as strength for lower cost.'], ['Property', 'Something you can observe or measure about a material, such as strength or flexibility.']],
  rules: ['First define the problem: list the criteria and the constraints.', 'A good solution meets every criterion and stays inside every constraint.', 'Compare solutions with data from tests, not with guesses.', 'Choose each material for its properties: strong, flexible, waterproof, light, a good insulator, a good conductor.', 'Test a prototype fairly: change one feature at a time and keep everything else the same.', 'When a prototype fails, find the failure point and change only that.', 'Use a labeled drawing to show how the parts of a design fit together.'],
  pic: flow(['Define the problem', 'Compare ideas', 'Build a prototype', 'Test it', 'Improve it']), cap: 'Engineers go around this loop more than once.',
  ex: { q: 'A class must build a bird feeder that holds 2 cups of seed, keeps the seed dry and costs under $6. Which of these is a constraint?', steps: ['Criteria say what the feeder must do: hold 2 cups, keep seed dry.', 'A constraint is a limit.', 'The cost limit is "under $6."'], a: 'It must cost under $6.' },
  ex2: { q: 'Test style. Tent A stayed dry in a rain test and costs $30. Tent B stayed dry and costs $18. Tent C leaked and costs $10. The tent must stay dry and cost under $20. Which tent is the best solution?', steps: ['Check the criterion: stays dry. Tents A and B pass. Tent C fails.', 'Check the constraint: under $20. Tent A is $30, which is too much.', 'Only Tent B passes both.'], a: 'Tent B' },
  watch: 'The design that works best is not the answer if it breaks a limit. A design that costs too much or is too big is not a successful solution.',
  tip: 'Make a quick chart: one row for each design, one column for each rule. Put a check or an X in every box.',
  life: 'A lunch box is a design. It must keep food cool (criterion), fit in a backpack and not cost too much (constraints). That is why many have a foam layer inside a light shell.',
  test: 'Design questions come with a table of test results. Read the rules in the story first, then check each design against every rule. For "how to improve" questions, find what failed in the test and fix only that.',
  links: ['nos', 'force'],
  quick: [['What do we call a limit on a design?', 'A constraint'], ['What is a prototype for?', 'Testing the design'], ['A bridge model bends in the middle and falls. What is the middle called?', 'The failure point'], ['Which is better for a pot handle: a conductor or an insulator of heat?', 'An insulator'], ['Challenge: Why change only one feature of a prototype at a time?', 'So you know which change caused the new result']] };

window.OWL_NOTE_GROUPS.S5.groups.push(['Technology and engineering', ['design']]);
})();
