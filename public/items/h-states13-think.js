/* Places questions of hl7k-think.js (Louisiana grade 7) and hx8m-think.js (Delaware, Texas; both 2026-12-29) on the standards of other states'
   courses. Ids end in kl-, kd- and kt-, like hm8kl-0001. Holds no questions of its own. Loaded after those files. */
(() => {
  const go = (key, codePre, from, suffix, pick) => window.OWL_SOC_THINK(key, key.toLowerCase() + suffix + '-', codePre, ({ share }) => share(from, from.toLowerCase() + 'k-', pick));
  // Louisiana grade 7: 1 New Orleans, 3 Tecumseh, 4 Adams and France, 5 neutrality, 6 Farewell Address, 10 Mann, 11 Dix, 12 Underground Railroad, 13 after 1808, 14 Fort Sumter, 15 Cailloux, 16 "what if"
  go('HM8', 'MD.', 'HL7', 'kl', { 'war1812.S': [1], 'war1812.G': [3], 'presidents.P': [4], 'presidents.E': [5], 'presidents.G': [6], 'reform.E': [10, 11], 'slavery.H': [12], 'slavery.E': [13], 'disunion.S': [14], 'homefront.H': [15] });
  go('HD8', 'DE.8.H4.', 'HL7', 'kl', { republic: [1, 3, 4, 5, 6], reform: [10, 11, 12], sectional: [13], civilwar: [14, 15], recon: [16] });
  go('H8', '8.', 'HL7', 'kl', { '5E': [1, 3], '5F': [4, 5, 6], '24B': [10, 11], '24A': [12], '8B': [14], '8A': [15], '9A': [16] });
  go('HT8', '8.', 'HL7', 'kl', { 31: [1, 3], 27: [4], 25: [5, 6], 41: [10, 11], 43: [12], 36: [13], 67: [16] });
  go('HN8', '', 'HL7', 'kl', { '8.U4.1.1': [6], '8.U4.1.2': [4, 5], '8.U4.3.1': [10], '8.U4.3.2': [12] });
  // Delaware grade 8: 1 Articles and Constitution, 2 Marshall Court, 3 reformers, 4 telegraph
  go('HM8', 'MD.', 'HD8', 'kd', { 'convention.E': [1], 'parties.E': [2], 'reform.H': [3], 'growth.P': [4] });
  go('H8', '8.', 'HD8', 'kd', { '15B': [1], '5A': [2], '24B': [3], '27A': [4] });
  go('HT8', '8.', 'HD8', 'kd', { 22: [1], 44: [2], 41: [3] });
  // Texas grade 8: 1 founding documents, 2 Seneca Falls, 3 factory clock
  go('HM8', 'MD.', 'H8', 'kt', { 'reform.P': [2], 'growth.H': [3] });
  go('HD8', 'DE.8.H4.', 'H8', 'kt', { reform: [2], economy: [3] });
  go('HT8', '8.', 'H8', 'kt', { 42: [2], 37: [3] });
})();
