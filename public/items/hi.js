/* Indiana grade 5 social studies, shared helpers. Loaded after hd.js, which holds OWL_SSTATE.
   Codes are Indiana's own: 'H1' stands for 5.H.1, 'C2' for 5.C.2, 'G8' for 5.G.8 and 'E4' for 5.E.4, numbered as in the
   state's assessment framework that starts in 2026-27. Categories follow its three reporting categories: h History,
   c Civics and Government, g Geography and Economics. Every question is worth 1 point, because the framework gives
   numbers of questions and no points. */
{
const D = window.OWL_SSTATE(n => `hi5-${String(n).padStart(4, '0')}`, c => [{ H: 'h', C: 'c', G: 'g', E: 'g' }[c[0]], `5.${c[0]}.${c.slice(1)}`], { points: 1 });
const one = f => (...a) => ({ ...f(...a), points: 1 });
const NE = ['Maine', 'Massachusetts', 'New Hampshire', 'Rhode Island', 'Connecticut'], MID = ['New York', 'New Jersey', 'Pennsylvania', 'Delaware'], SO = ['Maryland', 'Virginia', 'North Carolina', 'South Carolina', 'Georgia'];
const us = x => ({ k: 'map', set: 'us', box: [-125, 24.3, -66.3, 49.6], noNorth: true, title: 'The United States', ...x });
const east = x => ({ k: 'map', set: 'us', box: [-90, 29.5, -66, 47.8], ...x });
window.OWL_SSIN = { ...D, multi: one(D.multi), two: one(D.two), drop: one(D.drop), hot: one(D.hot), us, east,
  // The 13 colonies in three groups, on today's state lines. Maine was part of Massachusetts.
  thirteen: x => east({ title: 'The 13 British Colonies (today\'s state lines)', fill: [{ c: NE, col: '#9cc4e4' }, { c: MID, col: '#f2c46d' }, { c: SO, col: '#e9a68f' }], legend: [['#9cc4e4', 'New England Colonies (Maine was part of Massachusetts)'], ['#f2c46d', 'Middle Colonies'], ['#e9a68f', 'Southern Colonies']],
    alt: 'Map of the eastern United States. The New England Colonies are in the northeast. The Middle Colonies are New York, New Jersey, Pennsylvania and Delaware. The Southern Colonies run from Maryland to Georgia.', ...x }) };
}
