/* Owl Notes shared between social studies sets. Many states teach the same skill with the same lesson, so the note is written once
   and listed here for the other courses. tools/mknotes.cjs copies it after every file is loaded.
   SHARE[set][topic id] = 'homeSet.key'. Add an object to change part of the copy: ['homeSet.key', { links: [...], name: '...' }].
   Links are the "Goes with" buttons: keys that the other course does not have are simply left out.
   A copy may be free only if the note is free in its home set too. Its page points search engines to the home page. */
(function(){
const S = window.OWL_NOTE_SHARE = window.OWL_NOTE_SHARE || {};
const add = (set, o) => Object.assign(S[set] = S[set] || {}, o);

// Delaware
add('HD6', { maps: ['H7.maps', { links: ['world', 'data', 'climate'] }], data: ['H7.geodata', { links: ['maps', 'settle', 'water'] }],
  water: ['H7.resources', { links: ['adapt', 'borders', 'together'] }], exchange: ['H7.regions', { links: ['culture', 'site', 'borders'] }],
  together: ['H7.cooperation', { links: ['borders', 'water', 'exchange'] }] });
add('HD7', { branches: ['V8.branches', { links: ['purpose', 'levels', 'framing'] }], papers: ['V8.ideas', { links: ['framing', 'majority', 'rights'] }],
  framing: ['V8.framing', { links: ['papers', 'branches', 'rights'] }], rights: ['V8.amend', { links: ['majority', 'freedoms', 'framing'] }],
  citizens: ['V8.citizens', { links: ['participate', 'elections', 'rights'] }], elections: ['V8.elections', { links: ['participate', 'media', 'citizens'] }],
  media: ['V8.media', { links: ['elections', 'participate', 'papers'] }], supply: ['H7.markets', { links: ['prices', 'trade', 'systems'] }],
  systems: ['H7.systems', { links: ['supply', 'freedoms', 'budget'] }] });
add('HD8', { constitution: ['H8.constitution', { links: ['principles', 'delaware', 'republic'] }], principles: ['H8.principles', { links: ['constitution', 'courts', 'jackson'] }],
  republic: 'H8.republic', courts: 'H8.courts', jackson: 'H8.jackson', west: 'H8.west', reform: 'H8.reform', inventions: 'H8.inventions',
  economy: 'H8.economy', immigration: 'H8.immigration', sectional: 'H8.sectional', civilwar: 'H8.civilwar', recon: 'H8.recon' });
})();
