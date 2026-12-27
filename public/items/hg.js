/* Georgia grade 8 social studies (Georgia Studies), shared helpers. Loaded after hd.js, which holds OWL_SSTATE.
   Codes are Georgia's own: 'H4c' stands for SS8H4c, 'CG2a' for SS8CG2a, 'G1b' for SS8G1b, 'E2a' for SS8E2a.
   Categories: h History, g Geography, c Government and Civics, e Economics. Every type but multiple choice carries 2 points,
   as in the state's blueprint. */
{
const CAT = { H: 'h', G: 'g', C: 'c', E: 'e' };
const D = window.OWL_SSTATE(n => `hg8-${String(n).padStart(4, '0')}`, c => [CAT[c[0]], 'SS8' + c], { points: 2 });
const tp = f => (...a) => ({ points: 2, ...f(...a) });
const BOX = [-86.1, 30.2, -80.3, 35.5], RIVER = '#2f6fb0';
const REGIONS = [['Appalachian Plateau', '#c9b3dc'], ['Valley and Ridge', '#f2c46d'], ['Blue Ridge', '#8fb7d9'], ['Piedmont', '#e9a68f'], ['Coastal Plain', '#a9cf9b']];
window.OWL_SSGA = { ...D, multi: tp(D.multi), two: tp(D.two), drop: tp(D.drop),
  // A map of Georgia. regions: true colors the five regions.
  ga: ({ regions, ...x }) => ({ k: 'map', set: 'ga', box: BOX, fill: regions ? REGIONS.map(([c, col]) => ({ c: [c], col })) : [{ c: ['Georgia'], col: '#f2dba4' }], ...x }),
  chattahoochee: { col: RIVER, w: 3, p: [[-83.75, 34.75], [-83.72, 34.5], [-83.95, 34.3], [-84.2, 34.05], [-84.45, 33.85], [-84.7, 33.6], [-85, 33.25], [-85.18, 32.85], [-85, 32.52], [-84.94, 32.3], [-84.96, 32.2], [-85.05, 32.01], [-85.12, 31.73], [-85.07, 31.47], [-85.12, 31.28], [-85.01, 31.05], [-84.95, 30.85], [-84.86, 30.7]] },
  savannah: { col: RIVER, w: 3, p: [[-83.34, 34.68], [-82.88, 34.48], [-82.74, 34.21], [-82.52, 33.94], [-82.2, 33.63], [-81.91, 33.44], [-81.81, 33.21], [-81.56, 33.05], [-81.43, 32.77], [-81.37, 32.58], [-81.14, 32.35], [-81.04, 32.08], [-80.89, 32.03]] },
  fallLine: { col: '#c8452e', w: 3, dash: true, p: [[-84.99, 32.47], [-84.2, 32.65], [-83.65, 32.85], [-83.23, 33.09], [-82.6, 33.35], [-82, 33.5]] } };
}
