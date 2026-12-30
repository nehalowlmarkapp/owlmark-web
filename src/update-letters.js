// Update emails for the updates list, oldest first. To add one: the next number, a subject, a title, short paragraphs and one link.
// A new letter is first emailed to admin@owlmarkapp.com (daily job, 9 AM ET). Nothing goes to parents until "Send it" is pressed there.
// Never change a letter after its preview went out: add a new number instead.
export const UPDATES = [
  { n: 1, subject: 'New at Owlmark: harder questions, your state\'s science topics and Social Studies', title: 'What\'s new at Owlmark',
    paras: [
      'Hello! Here is what we added for Kindergarten to grade 8 this month.',
      'Kindergarten to grade 2: more early reading and math questions that take real thinking, and a friendly owl that reads them aloud.',
      'Grades 3 to 8: more challenging math, reading and science questions. Every answer is explained step by step.',
      'Science for grades 3 to 8 now follows the topics your state teaches in each grade.',
      'Social Studies practice is open in 14 states, at no extra cost.',
      'Owl Notes, our study guides, now start in Kindergarten. Each one has a "Think harder" page, and a search box helps you find the right one.',
      'What should we add next? Just reply to this email and tell us.'
    ], link: ['Start free practice', 'https://owlmarkapp.com/#practice'] }
];
