/* Places the questions of ht8m-think.js, ht6m-think.js and hv4m-think.js (Tennessee and Virginia, 2026-12-29) on the standards of other states'
   courses that had no harder question. Ids end in m-, like hm8m-0001. Holds no questions of its own. Loaded after those files. */
(() => {
  const go = (key, codePre, pick, from = 'HT8', pre = '') => window.OWL_SOC_THINK(key, key.toLowerCase() + 'm' + pre + '-', codePre, ({ share }) => share(from, from.toLowerCase() + 'm-', pick));
  go('HM8', 'MD.', { 'acts.E': [7, 8], 'revpeople.H': [9, 10], 'constitution.P': [11], 'ratify.P': [12], 'parties.P': [13], 'parties.H': [14], 'nation.G': [17], 'nation.H': [18], 'jackson.H': [21], 'jackson.E': [22],
    'slavery.G': [20], 'west.G': [27], 'west.E': [25, 26], 'disunion.G': [29], 'civilwar.E': [19], 'civilwar.S': [31], 'homefront.P': [32], 'recon.S': [33, 34], 'recon.E': [35], 'denied.H': [37], 'denied.P': [38] });
  go('HD8', 'DE.8.H4.', { principles: [11, 12], republic: [13, 14, 17, 18], jackson: [21, 22], west: [16, 26, 27], economy: [19, 20], sectional: [29, 30], civilwar: [31, 32], recon: [33, 34, 35, 38] });
  go('H8', '8.', { '5C': [13], '15C': [11, 12], '16B': [34, 38], '13B': [19], '11A': [3], '23C': [4] });
  go('HG8', '', { SS8H6b: [33, 35], SS8H3b: [10], SS8H2e: [8] });
  go('HL7', '7.', { '8.d': [13], '10.b': [17, 18], '10.h': [16, 27], '10.m': [19], '12.c': [29, 30], '14.e': [35], '14.h': [34], '7': [31], '3': [32] });
  go('HN8', '', { '8.U5.1.5': [20], '8.U5.1.6': [29], '8.U5.2.5': [32], '8.U5.3.3': [38], '8.U3.3.4': [12] });
  go('HN8', '', { '7.W2.1.2': [4], '7.W1.1.2': [1] }, 'HT6', 'b');
  go('HN5', '', { '5.U2.2.2': [11, 12], '5.U2.3.4': [9], '5.U2.1.3': [8] }, 'HV4');
})();
