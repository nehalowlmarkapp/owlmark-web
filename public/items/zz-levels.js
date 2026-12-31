/* Levels set by hand after a review against real state test results (Nehal, 2026-12-30: "review every question and the difficulty level ...
   Take state's sample questions as the benchmark"). Loaded last, so it sees every question. It only writes it.lh (1 to 5): qLv() in
   src/levels.js takes it before its own rule, and tools/build-site.cjs drops the mark, so no level is ever in a published file.
   An entry is a question id, a range "g7o-0018..22", or a start "g7r-hike*". The state tests' own
   questions and their topic copies ("tp-" in front) count, too. The build stops when an entry fits no question.
   set(id text) in RSV puts a question into the reserve (it.rsv, see _tidy.js). */
(() => {
  const B = window.OWL_BANK || {}, MISS = window.OWL_LV_MISS = [];
  const mark = (g, text, f) => { const items = ((B[g] || {}).items || []).concat(...Object.values((window.OWL_STATE || {}).items || {})); if (!(B[g] || {}).items) return;
    for (const e of text.split(/\s+/).filter(Boolean)){
      const r = /^(.*?)(\d+)\.\.(\d+)$/.exec(e); let n = 0;
      const ok = r ? id => { const m = id.startsWith(r[1]) && /^\d+$/.test(id.slice(r[1].length)) ? +id.slice(r[1].length) : -1; return m >= +r[2] && m <= +r[3]; }
        : e.endsWith('*') ? id => id.startsWith(e.slice(0, -1)) : id => id === e;
      items.forEach(it => { if (ok(it.id) || (it.id.startsWith('tp-') && ok(it.id.slice(3)))){ f(it); n++; } });
      if (!n) MISS.push(g + ' ' + e); } };
  const LV = (g, n, text) => mark(g, text, it => { it.lh = n; });
  const RSV = (g, text) => mark(g, text, it => { it.rsv = 1; });

  // The number copies of an old question machine: the first n of each start stay in front, the others go to the reserve.
  const KEEP = (g, n, text) => { const items = (B[g] || {}).items || []; if (items.length) for (const e of text.split(/\s+/).filter(Boolean)){ let k = 0, f = 0;
    items.forEach(it => { if (it.id.startsWith(e) && /^-?\d+$/.test(it.id.slice(e.length))){ f++; if (!it.rsv && ++k > n) it.rsv = 1; } }); if (!f) MISS.push(g + ' ' + e); } };

  // Grade 7 math, against the 2025 and 2026 MCAS results (share of children in the state who got each question right).
  LV('7', 2, `7gen-k1* 7gen-pct1* 7gen-propw1* g7q1-002 g7q4-001 tx7m-0133..134 nm7m-0034..35 tx7m-0024..25 tx7m-0037..38 tx7m-0041..44
    tx7m-0057 tx7m-0001..2 tx7m-0059..60 tx7m-0126..127 ok7m-0088..89 g7q2-001 nm7m-0007..8 g7q5-011 nm7m-0018
    7gen-pct2-07* 7gen-laws2-02* g7h-0050 g7q-0019`);
  LV('7', 3, `g7q1-017 7gen-lexp2* g7x-0002 g7x-0008 g7x-0017..19 7gen-ooo2* 7gen-ooo3* 7gen-rat3* g7r-hike* g7r-stock* 7gen-forms3* 7gen-ratw3*
    g7r-pizza* g7o-0027 g7r-chg* 7gen-ineq3* g7r-shirt* g7o-0007..11 nm7m-0003..4 fs7s-008 7gen-scale3* tx7m-0097..98 ok7m-0031..32
    ok7m-0023..24 ok7m-0078..79 nm7m-0040..41 nm7m-0044..47 fs7p-003 g7na-005..006 g7na-009..010 7gen-cylsa2* tx7m-0026..29 g7r-mph*
    tx7m-0112..117 ok7m-0084..85 tx7m-0120..121 tx7m-0124..125 nm7m-0009..15 g7q2-002 g7q5-001 g7r-law*
    g7f-0001 g7h-0025..27 g7q-0009 g7j-0023 g7q1-005 g7q1-015 g7q4-004 g7q4-006 g7q4-011 g7h-0028 g7i-0009..10 g7h-0030 g7h-0033
    g7h-0005 g7i-0001..2 g7h-0007 g7h-0009 g7y-0032 g7h-0016 g7h-0020..21 g7i-0017 g7h-0036 g7h-0045 g7i-0019 g7h-0048 g7f-0014 g7h-0053
    g7h-0010 g7h-0012 g7h-0034 g7i-0013..14 g7h-0044 g7h-0049 g7j-0042 g7q2-014 g7q5-014 g7q3-008 g7nd-012
    g7j-0022 g7j-0028 g7j-0004 g7y-0030`);
  LV('7', 4, `g7o-0018..22 g7t-0014..15 g7t-0020..22 g7v-0055..59
    g7y-0010 g7y-0008 g7j-0005 g7h-0031 g7f-0021 g7j-0016 g7h-0019 g7j-0017 g7j-0019 g7j-0012 g7y-0040 g7f-0016 g7nb-017 g7nb-019 g7nb-021
    g7j-0002..3 g7j-0029 g7f-0009 g7j-0036 g7j-0038..39 g7j-0041 g7j-0044 g7y-0029 g7f-0029`);
  RSV('7', 'g7ab-0003 g7c-0004');
  // One-line stories with new numbers each time. The questions of g7-real.js and g7-life*.js stand in front now.
  KEEP('7', 1, `7gen-repr1 7gen-pct1 7gen-pct2 7gen-pct3 7gen-sample 7gen-sys 7gen-two3 7gen-comp 7gen-circ2 7gen-cylsa3 7gen-cylv2 7gen-theo2 7gen-ratw2 7gen-ratw3
    7gen-prop2 7gen-k3 7gen-propw1 7gen-propw2 7gen-scale2 7gen-exp3 g7r-rect g7r-gym g7r-trap g7r-wheel g7r-pool g7r-can g7r-bag g7r-hike g7r-stock g7r-free
    g7r-pizza g7r-shirt g7r-int g7r-chg g7r-mph g7r-mpg g7r-scale g7r-samp g7r-spin tp-tx-7-interest7 tp-tx-7-salestax tp-tx-7-networth tp-tx-7-deal
    tp-tx-7-inctax tp-tx-7-budget7 b7sim-g8r-shadow b7sim-8gen-sim2 b7slope-g8r-plant b7wcap-g5r b7prism-g6r-box b7abs-g6r-debt b7abs-6gen-absw2`);
  KEEP('7', 6, `7gen-laws1 7gen-laws2 7gen-laws3 7gen-ooo2 7gen-ooo3 7gen-rat1 7gen-rat2 7gen-lexp1 7gen-lexp2 7gen-lexp3 7gen-ineq2 7gen-ineq3 7gen-two1 7gen-space
    7gen-measure 7gen-pie b7sci-8gen-sci3 g7r-law`);

  // Grade 8 math, against the 2025 and 2026 MCAS results.
  LV('8', 1, `8gen-isprop*`);
  LV('8', 2, `8gen-irr1* 8gen-iexp1* 8gen-scop1* 8gen-root1* 8gen-slope3* g8r-drain* 8gen-meq1* 8gen-linr1* g8h-0037 g8na-001 g8na-020
    g8q1-001..002 g8q1-014 g8q5-005 g8p-0013..0019 8gen-sim1* g8v-0033..39 g8q3-001 g8q7-001 g8q7-003 g8q7-016 8gen-mono1* 8gen-pyth1*`);
  LV('8', 3, `8gen-order* 8gen-iexp2* 8gen-iexp3* g8r-neg* 8gen-scop2* 8gen-scop3* 8gen-sci2* 8gen-sci3* 8gen-root2* g8r-root-01..02 g8r-root-04
    8gen-slope2* 8gen-write1* g8o-0014..16 g8h-0018..20 8gen-sysok* 8gen-nsol* 8gen-func1* 8gen-linr2* g8h-0035 g8f-0015..16 g8y-0032..33 g8j-0023
    g8na-011..12 g8h-0048 g8q2-008 g8q6-011 8gen-tang2* g8r-tri* g8h-0045 8gen-cdist* 8gen-tri2* g8h-0041 g8y-0040 g8q3-002 g8q4-003 g8q8-002
    8gen-binom2* 8gen-binom3* g8r-ooo* g8h-0021 g8i-0010`);
  LV('8', 4, `g8j-0002 g8y-0049 g8f-0027 g8t-0012 g8t-0014..17 g8y-0050 g8y-0009..10 g8y-0013 g8f-0019 g8j-0020 g8y-0005 g8h-0033..34 g8y-0031 g8j-0022
    g8j-0024 g8f-0017 g8f-0007 g8y-0042 g8y-0041 g8j-0029 g8y-0038 g8y-0048 g8f-0006 g8f-0011 g8y-0002 g8y-0004 g8i-0012 g8y-0023 g8y-0024 g8nd-016`);
  LV('8', 2, `b8pct-7gen-pct1*`);
  KEEP('8', 1, `8gen-sciw 8gen-rep2 8gen-rep3 8gen-interp 8gen-write2 8gen-sim2 8gen-pyth3 g8r-root g8r-plans g8r-plant g8r-drain g8r-gyms g8r-dist g8r-shadow
    g8r-area g8r-sq g8r-light g8r-taxi g8r-fit g8r-ladder g8r-coin b8pct-7gen-pct1 b8pct-7gen-pct2 b8pct-7gen-pct3 b8pct-g7r-chg b8area-7gen-comp b8area-g7r-trap
    b8sa-7gen-cylsa3 b8sa-7gen-cylv2 b8sa-g7r-can b8expr-g7r-rect b8fdp-g7r-free`);
  KEEP('8', 6, `8gen-ineq 8gen-mono1 8gen-mono2 8gen-order 8gen-iexp2 8gen-iexp3 8gen-sci3 8gen-scop1 8gen-scop2 8gen-scop3 8gen-binom2 8gen-binom3 8gen-meq1 8gen-meq2
    8gen-meq3 8gen-func1 8gen-func2 8gen-ooo2 8gen-ooo3 8gen-root2 b8expr-7gen-lexp1 b8expr-7gen-lexp2 b8expr-7gen-lexp3 b8expr-g7x b8box-6gen-box2 b8box-6gen-box3
    b8stats-7gen-measure g8r-neg`);

  // Grade 6 math, against the 2025 and 2026 MCAS results.
  LV('6', 2, `6gen-ratio* g6q1-001..002 g6q3-001 6gen-gcf1* 6gen-words1* 6gen-eval1* 6gen-ineq1* g6q2-001..003 g6q4-001..002 6gen-statq* 6gen-equiv1*`);
  LV('6', 3, `g6i-0018 g6r-deal* 6gen-pct3* g6r-part* g6r-shots* g6i-0017 g6na-013 g6na-016 g6q1-003..004 g6q1-020 g6q3-002..004 g6h-0018 g6i-0011
    g6h-0025 6gen-order3* g6j-0001 g6f-0013 g6h-0041 g6h-0050 g6h-0047 g6f-0020 g6o-0014..15 g6h-0051 6gen-vol2* g6r-box* 6gen-comp3* g6r-wall* g6r-sail*
    g6nf-b* g6h-0064 g6y-0041 6gen-box3*`);
  LV('6', 4, `g6y-0011..12 g6nd-020 g6j-0026 g6j-0028 g6y-0014 g6h-0036 g6j-0024 g6y-0009..10 g6j-0011 g6h-0016 g6j-0022 g6aa-0018 g6j-0034..40
    g6h-0044 g6f-0018 g6y-0027 g6y-0003 g6y-0034 g6h-0062 g6j-0049 g6y-0037 g6j-0006 g6j-0008`);
  KEEP('6', 1, `g6r-lemon g6r-deal g6r-part g6r-sale g6r-shots g6r-recipe g6r-ribbon g6r-trail g6r-gas g6r-rice 6gen-rate3 6gen-unit2 6gen-multi2 6gen-multi3 g6r-kits
    6gen-gcf3 6gen-absw2 6gen-absw3 g6r-debt g6r-map g6r-chain g6r-cube g6r-tix g6r-rows g6r-left g6r-ride 6gen-comp3 g6r-sail g6r-wall g6r-box g6r-mean g6r-bank
    g6r-temp g6r-dive g6r-sub g6r-avg b6prob-g7r-spin b6prob-g7r-bag`);
  KEEP('6', 6, `6gen-rate1 6gen-rate2 6gen-decm1 6gen-decm2 6gen-decm3 6gen-words1 6gen-eval3 6gen-eqas1 6gen-eqas2 6gen-eqmd1 6gen-eqmd2 6gen-ineq1 6gen-opp1 6gen-opp2
    6gen-order2 6gen-intas3 6gen-intmd1 6gen-intmd2 6gen-cdist 6gen-pow2 6gen-pow3 6gen-fdp2 6gen-box2 6gen-box3`);

  // Grade 5 math, against the 2025 and 2026 MCAS results.
  LV('5', 3, `5gen-fadd2* g5m-0134 5gen-fdiv3* g5r-170..173 g5r-176..178 g5m-0017 g5m-0133 g5m-0001 g5m-0102 g5r-14..18 5gen-tri2* 5gen-quad52* g5m-0028
    g5f-0023 g5h-0099 g5h-0102 g5h-0025..27 g5f-0022 g5h-0022 g5h-0001`);
  LV('5', 4, `g5h-0028 g5h-0048 g5j-0037 g5h-0104 g5j-0073 g5y-0003 g5h-0081 g5h-0087 g5h-0109..110 g5j-0052 g5aa-0007`);
  // One-line stories with new numbers each time: two of each stay in front.
  RSV('5', `g5r-7 g5r-8 g5r-9 g5r-26 g5r-35 g5r-43 g5r-44 g5r-45 g5r-51 g5r-52 g5r-53 g5r-56 g5r-57 g5r-59 g5r-69 g5r-70 g5r-71 g5r-74 g5r-75 g5r-76 g5r-77 g5r-78
    g5r-79 g5r-80 g5r-81 g5r-84 g5r-86 g5r-87 g5r-95 g5r-96 g5r-97 g5r-103 g5r-104 g5r-105 g5r-108 g5r-110 g5r-111 g5r-112 g5r-113 g5r-116 g5r-120 g5r-121
    g5r-126 g5r-130 g5r-132 g5r-133 g5r-141 g5r-142 g5r-143 g5r-153 g5r-158 g5r-159 g5r-161 g5r-173 g5r-178 g5r-185 g5r-186 g5r-187 g5r-192 g5r-193 g5r-194
    g5r-204 g5r-205 g5r-206 g5r-209 g5r-213 g5r-214 g5r-220 g5r-221 g5r-222 g5r-225 g5r-226 g5r-227 g5r-236 g5r-237 g5r-240 g5r-243 g5r-244 g5r-245 g5r-253
    g5r-256 g5r-257 g5r-264 g5r-265 g5r-266 g5r-269 g5r-270 g5r-271 g5r-279 g5r-280 g5r-281 g5r-286 g5r-295 g5r-296 g5r-297 g5r-305 g5r-306 g5r-307 g5r-312
    g5r-313 g5r-314 g5r-318 g5r-319 g5r-325 g5r-328 g5r-329 g5r-330 g5r-340 g5r-341 g5r-343 g5r-349 g5r-355 g5r-356 g5r-357 g5r-366`);
  KEEP('5', 6, `5gen-mult1 5gen-mult2 5gen-div1 5gen-div2 5gen-div3 5gen-decmd2 5gen-decmd3 5gen-conv1 5gen-conv2 5gen-conv3 5gen-lgraph1 5gen-lgraph2 5gen-lgraph3 5gen-lpf1`);

  // Grade 4 math, against the 2025 and 2026 MCAS results.
  LV('4', 3, `4gen-tenhund3* g4m-0020 g4m-0133 4gen-round3* g4m-0006 g4m-0111 g4r-68..71 4gen-rem3* g4m-0113..114 4gen-prime2* g4o-0018..20 4gen-patx3*
    fs4p-001..003 fs4p-006..008 4gen-mult2* g4m-0005 4gen-m322* 4gen-missang2* 4gen-missang3* 4gen-addsub3* g4m-0019 g4na-009 4gen-area3* g4m-0029 g4m-0147
    g4o-0007..9`);
  LV('4', 4, `g4h-0021 g4j-0013 g4h-0022 g4h-0052 g4j-0037 g4j-0051 g4j-0055 g4h-0077 g4y-0004 g4j-0047 g4aa-0002 g4h-0082 g4h-0044 g4j-0029 g4j-0032
    g4aa-0007 g4j-0002 g4j-0020 g4j-0005`);
  RSV('4', `g4r-6 g4r-7 g4r-10 g4r-18 g4r-25 g4r-33 g4r-42 g4r-43 g4r-45 g4r-56 g4r-57 g4r-62 g4r-63 g4r-65 g4r-74 g4r-76 g4r-77 g4r-78 g4r-79 g4r-81 g4r-90 g4r-96
    g4r-100 g4r-101 g4r-105 g4r-106 g4r-107 g4r-115 g4r-116 g4r-117 g4r-126 g4r-128 g4r-129 g4r-141 g4r-144 g4r-148 g4r-149 g4r-157 g4r-158 g4r-159 g4r-167
    g4r-168 g4r-169 g4r-172 g4r-173 g4r-175 g4r-186 g4r-188 g4r-189 g4r-194 g4r-195 g4r-196 g4r-197 g4r-198 g4r-199 g4r-202 g4r-203 g4r-204 g4r-213 g4r-214
    g4r-215 g4r-234 g4r-236 g4r-237 g4r-242 g4r-243 g4r-247 g4r-252 g4r-259 g4r-260 g4r-261 g4r-270 g4r-271 g4r-272 g4r-275 g4r-276 g4r-277 g4r-285 g4r-286
    g4r-287 g4r-294 g4r-295 g4r-296 g4r-302 g4r-303 g4r-304 g4r-307 g4r-310 g4r-311 g4r-319 g4r-328 g4r-331 g4r-332 g4r-333 g4r-339 g4r-342 g4r-344 g4r-348
    g4r-350 g4r-351 g4r-357 g4r-358 g4r-359 g4r-368 g4r-373 g4r-374 g4r-375`);
  KEEP('4', 6, `4gen-mult1 4gen-mult2 4gen-mult3 4gen-m322 4gen-m323 4gen-div1 4gen-div2 4gen-div3 4gen-rem2 4gen-conv1 4gen-conv2 4gen-conv3 4gen-cmp2 4gen-fcmp2 4gen-tenth2`);

  // Grade 3 math, against the 2025 and 2026 MCAS results.
  LV('3', 2, `g3h-0074`);
  LV('3', 3, `3gen-unk2* g3m-0020 g3m-0128..129 g3o-0014..18 3gen-round2* g3m-0107 g3r-100 g3r-101 g3r-103 g3r-109 g3r-110 g3r-111 g3n-0002..3 g3n-0006 g3m-0130 3gen-equiv3*
    3gen-equivx2* g3m-0150 3gen-cmp2* 3gen-cmp3* 3gen-order2* g3r-144 g3r-145 g3r-147 g3m-0027 g3m-0148 3gen-nline2* 3gen-elapsed3* g3m-0010 g3m-0171 3gen-miss2*
    g3m-0011 3gen-comp3* g3nb-011..012 g3na-006 g3na-009 m3c-004 m3c-007 m3c-014..015 fs3l-005..006 g3aa-0006 g3h-0046 g3h-0059 g3aa-0013 g3na-013 g3na-015
    g3h-0058 g3h-0051 g3aa-0003 g3h-0068 g3h-0072 b3ang-g4h-0081`);
  LV('3', 4, `g3j-0008 g3j-0022 g3j-0026 g3j-0020..21 g3y-0015 g3j-0062 g3y-0026 g3j-0060 g3y-0021 g3j-0037..38 g3j-0033 g3r-190 g3r-191 g3r-192 g3r-193 g3r-196 m3c-009`);
  RSV('3', `g3r-17 g3r-18 g3r-19 g3r-25 g3r-26 g3r-27 g3r-40 g3r-41 g3r-42 g3r-45 g3r-46 g3r-50 g3r-53 g3r-56 g3r-57 g3r-65 g3r-66 g3r-67 g3r-72 g3r-73 g3r-74
    g3r-80 g3r-81 g3r-84 g3r-103 g3r-111 g3r-126 g3r-127 g3r-130 g3r-131 g3r-132 g3r-133 g3r-141 g3r-142 g3r-143 g3r-147 g3r-161 g3r-167 g3r-168 g3r-169
    g3r-172 g3r-173 g3r-174 g3r-181 g3r-182 g3r-183 g3r-187 g3r-192 g3r-193 g3r-196 g3r-204 g3r-205 g3r-210 g3r-211 g3r-213 g3r-217 g3r-218 g3r-219 g3r-226
    g3r-230 g3r-231 g3r-237 g3r-238 g3r-239 g3r-240 g3r-241 g3r-244 g3r-246 g3r-247 g3r-257 g3r-260 g3r-261 g3r-266 g3r-267 g3r-268 g3r-269 g3r-271 g3r-279
    g3r-286 g3r-290 g3r-291 g3r-292 g3r-293 g3r-294 g3r-309 g3r-314 g3r-315 g3r-316
    g3ops-28 g3ops-29 g3ops-51 g3ops-52 g3ops-53 g3ops-54 g3ops-55 g3ops-57 g3ops-58 g3ops-59 g3ops-60 g3ops-86 g3ops-88 g3ops-92 g3ops-93 g3ops-94
    g3ops-95 g3ops-96 g3ops-97 g3ops-98 g3ops-99 g3ops-100 g3ops-101 g3ops-102 g3ops-103 g3ops-104 g3ops-105 g3ops-106 g3ops-107 g3ops-108 g3ops-109
    g3ops-117 g3ops-119 g3ops-121 g3ops-123 g3ops-125 g3ops-127 g3ops-129`);
  KEEP('3', 6, `3gen-sbar1 3gen-sbar2 3gen-sbar3 3gen-pgraph2 3gen-pgraph3 3gen-mkpic2 3gen-lplot3 3gen-fact1 3gen-fact2 3gen-fact3 3gen-read1 3gen-read2 3gen-read3 3gen-word1 3gen-word2 3gen-equivx2`);

  // Grade 2 math. No state publishes results for grade 2, so the grade's standards and the state's own K-2 guides are the measure.
  LV('2', 1, `2gen-even2-01..06 2gen-more2* 2gen-part2* g2m-0119 2gen-array2* m2p-007 m2p-017 g2r-168`);
  LV('2', 3, `g2h-0001..002 g2h-0013 g2h-0010 g2h-0020 g2i-0002 g2h-0024 g2i-0005 g2h-0049 g2h-0057 g2h-0059 g2i-0009 g2h-0061 g2h-0068 g2h-0072 g2i-0017 g2h-0069 g2i-0015
    g2h-0078 g2j-0033 g2h-0089 g2j-0039 g2q3-006`);
  LV('2', 5, `g2y-0001 g2h-0004 g2h-0012 g2y-0005 g2j-0004 g2y-0008..009 g2i-0003 g2j-0005 g2i-0008 g2h-0018 g2y-0006 g2h-0028 g2j-0010 g2y-0011 g2j-0013 g2y-0013..014 g2h-0034
    g2j-0016 g2y-0016..017 g2h-0036 g2i-0022 g2j-0020 g2h-0044 g2y-0021 g2y-0023 g2j-0025 g2h-0058 g2y-0025 g2i-0012 g2y-0026..027 g2h-0067 g2j-0027 g2y-0028..029
    g2y-0030..031 g2h-0077 g2i-0030 g2y-0032 g2i-0025 g2j-0034 g2y-0035..036 g2i-0029 g2j-0036..037 g2y-0034 g2h-0087`);
  RSV('2', `g2r-5 g2r-15 g2r-16 g2r-20 g2r-21 g2r-22 g2r-27 g2r-32 g2r-33 g2r-34 g2r-37 g2r-43 g2r-44 g2r-47 g2r-50 g2r-51 g2r-54 g2r-55 g2r-56 g2r-61 g2r-62
    g2r-63 g2r-67 g2r-68 g2r-69 g2r-72 g2r-73 g2r-74 g2r-78 g2r-79 g2r-80 g2r-83 g2r-90 g2r-93 g2r-94 g2r-99 g2r-100 g2r-101 g2r-104 g2r-105 g2r-119
    g2r-120 g2r-121 g2r-129 g2r-133 g2r-134 g2r-135 g2r-136 g2r-139 g2r-140 g2r-141 g2r-142 g2r-143 g2r-144 g2r-145 g2r-150 g2r-157 g2r-158 g2r-159 g2r-163
    g2r-164 g2r-165 g2r-174 g2r-175 g2r-176`);
  KEEP('2', 6, `2gen-words3 2gen-words2 2gen-words1 2gen-add22 2gen-add33 2gen-unk3 2gen-unk2 2gen-diff1 2gen-diff2 2gen-shape2 2gen-order2 2gen-fact2`);

  // Grade 1 math, measured like grade 2.
  LV('1', 1, `g1m-0102 1gen-expand2* m1q-001 1gen-more2-01..06 1gen-eqparts-01..06 1gen-add23* g1m-0026 g1m-0146`);
  LV('1', 3, `g1h-0015 g1i-0001 g1h-0018..019 g1i-0004 g1h-0027 g1i-0008 g1h-0031 g1i-0007 g1i-0010 g1h-0057..058 g1h-0061..062 g1i-0014 g1h-0063 g1h-0065 g1i-0018..019 g1i-0021
    g1h-0075 g1h-0077 g1h-0079 g1i-0023..024 g1h-0081 g1h-0083 g1h-0085 g1i-0029 g1i-0031 g1h-0087 g1i-0034`);
  LV('1', 5, `g1y-0001 g1y-0003 g1h-0005 g1y-0005 g1aa-0002 g1j-0006 g1y-0007 g1i-0002 g1y-0009 g1y-0012 g1h-0021 g1y-0013..014 g1i-0009 g1y-0015 g1h-0033 g1y-0017 g1y-0018..019
    g1h-0041 g1y-0020..021 g1j-0019 g1h-0044 g1aa-0007..008 g1y-0024 g1y-0025..026 g1i-0013 g1y-0027 g1i-0020 g1h-0068 g1y-0029 g1aa-0003 g1i-0036 g1j-0026 g1aa-0009 g1i-0026
    g1y-0031 g1y-0033 g1aa-0005 g1i-0027 g1y-0035 g1h-0089 g1j-0027`);
  RSV('1', `g1r-3 g1r-4 g1r-5 g1r-8 g1r-9 g1r-11 g1r-15 g1r-21 g1r-24 g1r-25 g1r-26 g1r-32 g1r-47 g1r-48 g1r-49 g1r-58 g1r-61 g1r-62 g1r-63 g1r-66 g1r-67 g1r-68
    g1r-73 g1r-74 g1r-75 g1r-80 g1r-82 g1r-83 g1r-92 g1r-93 g1r-95 g1r-99 g1r-100 g1r-101 g1r-104 g1r-105 g1r-106 g1r-107 g1r-110 g1r-114 g1r-121 g1r-123
    g1r-127 g1r-130 g1r-132 g1r-133 g1r-147 g1r-161 g1r-162 g1r-163`);
  KEEP('1', 6, `1gen-which 1gen-solid 1gen-skip3 1gen-cmp1 1gen-more2 1gen-word1 1gen-unk3 1gen-eqparts 1gen-clips1 1gen-clips2 1gen-order2 1gen-order3 1gen-shape2`);

  // Kindergarten math, measured like grade 2.
  LV('K', 1, `kgen-count2-01..05 gKm-0113 gKr-29 gKm-0108 gKm-0009..10 gKm-0114..115 kgen-fact3* gKm-0024 gKm-0137 gKq1-002..003 gKm-0155`);
  LV('K', 3, `gKh-0080 gKh-0014 gKh-0084..085 gKh-0024 gKh-0089 gKh-0032..033 gKh-0037 gKh-0104..105 gKj-0004 gKh-0045 gKh-0047 gKh-0119..120 gKh-0123 gKq2-009 gKq1-012
    gKh-0051..052 gKh-0128 gKh-0131 gKh-0127 gKh-0057..058 gKh-0138 mKc-014..015 mKc-017`);
  LV('K', 5, `gKh-0069 gKh-0005 gKh-0076 gKh-0071 gKh-0018 gKh-0086 gKj-0007 gKaa-0004 gKaa-0001 gKaa-0003 gKy-0007 gKh-0030 gKaa-0012 gKy-0009..010 gKh-0109 gKy-0011 gKaa-0006
    gKh-0118 gKh-0113 gKaa-0007 gKaa-0013 gKh-0048 gKaa-0011 gKq1-011 gKq1-017 gKq2-012 gKh-0055 gKy-0014 gKh-0132..133 gKh-0141 gKh-0136 gKh-0061 mKp-021 mKq-015`);
  RSV('K', `gKr-4 gKr-12 gKr-17 gKr-21 gKr-22 gKr-23 gKr-24 gKr-41 gKr-44 gKr-54 gKr-55 gKr-71 gKr-77 gKr-85 gKr-88 gKr-89 gKr-91 gKr-101 gKr-115 gKr-116 gKr-117
    gKr-118 gKr-121 gKr-122 gKr-130 gKr-131 gKr-132`);
  KEEP('K', 6, `kgen-count2 kgen-cmp3 kgen-shape2 kgen-solid kgen-len2 kgen-seq2 kgen-ord2 kgen-line2`);
  // Reading, against the 2025 and 2026 MCAS results of grades 3 to 8 (kinds of questions; notes in level-benchmarks/reading-notes.md).
  // What children in the state get right most often (two of three or more): what a comparison means, the central idea or theme when it stands
  // plainly in the text, primary or secondary source, one fact from a talk. A one-answer question of that kind is an easy one.
  const EASY = [/(simile|metaphor|comparison|personification|figurative|idiom|hyperbole)[^?]*(show|mean|suggest|help|tell|describe)/i,
    /what (does|do) (the (author|poet|speaker|narrator|writer)|this|these|he|she|it|they|the word|the phrase)[^?]{0,40}\b(mean|suggest)\b/i, /what is really happening/i,
    /what is the (central|main) idea/i, /(sentence|statement) (best )?(states|tells|expresses) (a|the) (central idea|main idea|theme|lesson)/i,
    /^(which|what) (is )?(a |the )?(main )?(theme|lesson|message)/i, /primary source|firsthand|secondhand/i];
  const KIND = (g, n, d, ok) => ((B[g] || {}).items || []).forEach(it => { if (it.lh || (it.diff || 2) !== d || it.think || (it.type && it.type !== 'mc') || !it.psg) return; if (ok(String(it.stem || ''), it)) it.lh = n; });
  '345678'.split('').forEach(n => { const g = 'R' + n;
    KIND(g, 2, 2, (st, it) => EASY.some(r => r.test(st)) || /^tl-/.test(it.id));
    KIND(g, 2, 1, st => /what is the (central|main) idea|point of view/i.test(st));              // not a building block: the state asks it like this
    KIND(g, +n < 6 ? 3 : 2, 1, st => /organiz|text structure/i.test(st)); });                    // grades 3 to 5: only 33 to 50 of 100 name the structure
  LV('R3', 2, `r3r-0006 r3r-0039 r3r-0053 r3r-0112 r3r-0128 r3r-0164 r3r-0502 r3r-0508 r3r-0517 r3t-0005 r3t-0014 r3t-0023 r3r-0104 r3r-0254 r3t-0018 r3t-0030 r3r-0270 r3r-0245
    r3r-0113 r3r-0125 r3r-0063 r3r-0014 r3t-0027 r3t-0024 r3r-0123 r3r-0071 r3r-0144 r3r-0085 r3r-0247 r3r-0251 r3t-0007 r3t-0008 r3t-0019 r3t-0029 r3r-0096 r3r-0153`);
  LV('R4', 2, `r4r-0046 r4r-0048 r4r-0109 r4r-0114 r4r-0116 r4r-0129 r4r-0210 r4r-0504 r4r-0225 r4r-0207 r4t-0016 r4t-0028 r4t-0017 r4t-0018 r4r-0015 r4r-0126 r4r-0050
    r4r-0142 r4r-0166 r4r-0097 r4r-0102 r4r-0135 r4r-0074 r4t-0009 r4r-0254 r4t-0003 r4t-0012 r4t-0021 r4t-0027 r4t-0029 r4r-0076 r4r-0083 r4r-0148`);
  LV('R5', 2, `r5r-0037 r5r-0046 r5r-0092 r5r-0107 r5r-0116 r5r-0128 r5r-0201 r5r-0212 r5r-0222 r5r-0229 r5r-0281 r5r-0293 r5r-0311 r5r-0353 r5r-0370 r5t-0018 r5t-0022 r5t-0030
    r5r-0013 r5r-0053 r5r-0344 r5r-0377 r5t-0015 r5t-0021 r5v-0038 r5v-0040 r5v-0051 r5r-0255 r5r-0298 r5r-0328 r5r-0338 r5t-0014 r5r-0159 r5r-0165 r5r-0073 r5r-0249
    r5t-0010 r5t-0024 r5t-0025 r5t-0026 r5t-0029 r5r-0026 r5r-0070 r5r-0103 r5r-0142 r5r-0082 r5r-0146 r5r-0021 r5r-0096 r5r-0141 r5r-0256 r5r-0068 r5r-0104 r5r-0246`);
  LV('R6', 2, `r6r-0043 r6r-0133 r6r-0152 r6r-0158 r6r-0202 r6r-0231 r6r-0268 r6r-0302 r6r-0217 r6t-0040 r6t-0041 r6t-0050 r6r-0062 r6r-0144 r6r-0188 r6r-0292 r6r-0189 r6r-0224
    r6r-0290..0291 r6t-0002 r6t-0006 r6t-0009 r6t-0011 r6t-0014 r6t-0018 r6t-0023 r6t-0027 r6t-0049 r6r-0023 r6r-0105 r6t-0015 r6r-0195 r6r-0247 r6r-0026`);
  LV('R7', 2, `r7r-0079 r7r-0090 r7r-0157..0158 r7r-0237 r7r-0259 r7r-0269 r7r-0287 r7r-0291 r7r-0300 r7r-0094 r7t-0042 r7t-0007 r7t-0041 r7r-0144 r7r-0162 r7r-0181 r7r-0120 r7r-0184
    r7r-0232 r7t-0008 r7t-0046 r7t-0050 r7r-0076 r7r-0188 r7r-0223 r7t-0014 r7t-0018`);
  LV('R8', 2, `r8r-0005 r8r-0038 r8r-0085 r8r-0137 r8r-0151 r8r-0281 r8r-0283 r8r-0285 r8r-0287 r8r-0302 r8r-0243 r8t-0049 r8r-0030 r8r-0130 r8r-0193 r8t-0003 r8t-0012 r8t-0016
    r8t-0032 r8r-0160 r8r-0205 r8r-0254`);
  // Kindergarten to grade 2 reading (no state publishes results here): read one by one against the end-of-year standards.
  LV('RK', 1, `wrk-snd-003 wrk-snd-005 wrk-snd-010 wrk-snd-012 wrk-snd-014 wrk-enc-028 wrk-enc-032 wrk-enc-034 wrk-enc-036 wrk-enc-046 rKr-0015 rKr-0016
    rkgen-sight-07 rkgen-sight-14 rkgen-sight-15 rkgen-sight-16`);
  LV('RK', 2, `rkgen-rhyme-29 rkgen-rhyme-30 rKr-0002 rKr-0030 rKr-0032 rKr-0036 rKr-0038 rKr-0040 rKr-0205`);
  LV('RK', 3, `rKh-0003 rKh-0004 rKh-0005 rKh-0008 rKh-0017 rKh-0020 rKh-0022 rKh-0023 rKh-0024 rKh-0027 rKh-0046 rKh-0049 rKh-0051 rKh-0053 rKh-0054 rKh-0057
    rKh-0059 rKh-0060 rKh-0063 rKh-0066 rKh-0069 rKh-0070 rKh-0072 rKl-0005 rKl-0009 rKl-0010 rKl-0016 rKk-0003 rKy-0007 rKy-0009 rKy-0012 rKy-0013
    rKy-0015 rKy-0016`);
  LV('R1', 1, `wr1-snd-003 wr1-snd-005 wr1-snd-008 wr1-snd-010 wr1-snd-013 wr1-snd-015 r1gen-sight-20 r1gen-sight-23`);
  LV('R1', 2, `r1r-0002 r1r-0006 r1r-0017 r1r-0019 r1r-0031 r1r-0021 r1r-0049 r1r-0036 r1r-0226 r1r-0030 r1r-0037 r1r-0202 r1r-0204 r1r-0212 r1r-0215 r1r-0219
    r1r-0227 r1r-0228 r1r-0026 r1r-0034 r1r-0046 r1r-0065 r1r-0067 r1r-0222 r1r-0223 r1r-0225 r1r-0025 r1r-0045 r1gen-rhyme-07 r1gen-digraph-16
    r1gen-opp-25`);
  LV('R1', 3, `r1h-0025 r1h-0001 r1h-0002 r1h-0003 r1h-0004 r1h-0008 r1h-0010 r1h-0013 r1h-0016 r1h-0018 r1h-0022 r1h-0023 r1h-0028 r1h-0045 r1h-0046 r1h-0049
    r1h-0050 r1h-0051 r1h-0052 r1h-0057 r1h-0062 r1h-0066 r1h-0067 r1h-0068 r1h-0071 r1h-0088 r1p-0006 r1k-0006 r1k-0007 r1k-0008 r1k-0011 r1k-0012
    r1k-0022 r1k-0024 r1k-0026 r1l-0004 r1l-0005 r1l-0013 r1l-0016 r1y-0001 r1y-0004 r1y-0015 r1y-0018 r1y-0020 r1y-0022 r1sa-0001 r1sa-0006`);
  LV('R2', 1, `wr2-dec-007 wr2-dec-008 wr2-dec-009 wr2-dec-026 wr2-dec-027 wr2-enc-051 wr2-enc-052 wr2-enc-053 wr2-enc-054 wr2-enc-055`);
  LV('R2', 2, `r2gen-syn-22 r2r-0044 r2r-0042 r2r-0202 r2r-0203 r2r-0205 r2r-0215 r2r-0235 r2r-0236 r2r-0230 r2r-0228 r2r-0054 r2r-0057 r2r-0020 r2r-0225 r2r-0052
    r2r-0021 r2r-0068 r2r-0074 r2r-0248 r2r-0254 r2r-0273 r2r-0276 r2r-0084 r2r-0249 r2r-0029 r2r-0033 r2r-0076 r2r-0264 r2r-0266 r2r-0269 r2r-0081
    r2r-0245`);
  LV('R2', 3, `r2h-0001 r2h-0004 r2h-0006 r2h-0007 r2h-0008 r2h-0009 r2h-0025 r2h-0026 r2h-0027 r2h-0029 r2k-0001 r2k-0003 r2k-0005 r2k-0010 r2k-0012 r2p-0005`);
  // Sorting the parts of speech is hard for the state's children (32 to 64 of 100). The other number machines of the language part are easier than their label.
  LV('R4', 3, 'r4lang-prep* r4lang-help*'); LV('R5', 3, 'r5lang-prep* r5lang-help*'); LV('R4', 2, 'r4lang-multi* r4lang-rootw*');
  LV('R5', 1, 'r5lang-multi*'); LV('R6', 1, 'r6lang-multi*');
  LV('R5', 2, 'r5lang-fig* r5lang-rootw*'); LV('R6', 2, 'r6lang-fig* r6lang-rootw*');
  const LOOK = 'bike-2 bike-2x fish-2 fish-2x fish-3 peng-2 skate-2'.split(' ').map(x => 'tres-lr-' + x).join(' ') + ' tres-rx-dogs-2 tres-rx-garden-2 tres-rx-garden-2x';
  ['R3', 'R4', 'R5'].forEach(g => LV(g, 2, LOOK));
})();
