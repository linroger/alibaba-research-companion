/* ============================================================================
   Data layer extracted from the Alibaba financial model.
   All figures sourced from the Excel workbook with computed values.
   ============================================================================ */

window.BABA = {
  // Fiscal years
  years: ['FY12A','FY13A','FY14A','FY15A','FY16A','FY17A','FY18A','FY19A','FY20A','FY21A','FY22A','FY23A','FY24A','FY25A','FY26E','FY27E','FY28E','FY29E','FY30E'],
  yearsShort: [2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030],

  // Income statement (CNY mn)
  revenue: [20025,34517,52504,76204,101143,158273,250266,376844,509711,717289,853062,868687,941168,996347,1071073,1172825,1295972,1412609,1525618],
  grossProfit: [13471,24798,39135,52370,66788,98790,143222,169915,227344,296084,313612,318992,354845,398062,433785,486722,544308,600359,656016],
  grossMargin: [0.6727,0.7184,0.7454,0.6872,0.6603,0.6242,0.5723,0.4509,0.4460,0.4128,0.3676,0.3672,0.3770,0.3995,0.405,0.415,0.420,0.425,0.430],
  ebit: [9967,19448,31259,33700,44031,66344,75650,19177,115208,123935,49163,101820,143082,178866,198149,240429,278634,317837,358520],
  ebitMargin: [0.4977,0.5634,0.5954,0.4422,0.4353,0.4192,0.3023,0.0509,0.2260,0.1728,0.0576,0.1172,0.1520,0.1795,0.185,0.205,0.215,0.225,0.235],
  ebitda: [10868,21174,33360,38272,49594,76632,90666,41788,140693,159799,113142,159154,203317,243628,267768,316663,362872,409657,457685],
  ebitdaMargin: [0.5427,0.6134,0.6354,0.5022,0.4903,0.4842,0.3623,0.1109,0.2760,0.2228,0.1326,0.1832,0.2160,0.2445,0.250,0.270,0.280,0.290,0.300],
  netIncome: [4228,8532,23315,24261,71460,43675,64093,87886,149433,150578,62249,72783,80009,130109,166283,195732,223585,252205,281964],
  netMargin: [0.2111,0.2472,0.4441,0.3184,0.7065,0.2759,0.2561,0.2332,0.2932,0.2099,0.0730,0.0838,0.0850,0.1306,0.155,0.167,0.173,0.179,0.185],
  epsUSD: [0.26,0.53,1.47,1.53,4.40,2.63,3.74,4.77,8.02,8.64,3.42,3.92,4.55,7.56,10.04,12.36,14.72,17.24,19.79],
  dilutedShares: [2580,2580,2580,2552,2447,2461,2592,2666,2700,2702,2697,2620,2475,2390,2300,2230,2170,2120,2080],

  // Balance sheet (CNY mn)
  cashEquiv: [16857,30396,33045,108193,106818,143736,199309,189976,330503,321262,189898,193086,248125,145487,222799,302746,434750,623091,855806],
  stInvestments: [4887,2290,10587,14148,4700,3011,6086,3262,32712,162183,265187,331384,322904,282606,304018,332900,367855,400862,432930],
  totalAssets: [47210,63786,111549,255434,364245,506812,717124,965076,1312985,1690218,1695553,1753044,1764829,1804227,1888672,1990323,2117418,2253812,2398290],
  totalDebt: [1283,27910,41075,52593,57566,82783,125553,119190,125430,139322,141344,156554,154524,230703,206245,202765,200000,200000,200000],
  totalEquity: [34413,11046,40818,158071,249889,324121,439439,615402,879651,1083634,1082193,1122921,1112599,1090106,1727088,2177388,2464150,2645000,2780000],

  // Cash flow (CNY mn)
  cfo: [9275,14476,26379,41217,56836,82854,125805,150975,180607,231786,142759,199752,182593,163509,262337,300194,338628,378655,419373],
  capex: [-749,-1046,-3285,-4770,-5438,-5680,-15601,-35482,-32550,-41450,-53309,-34330,-32087,-85972,-96397,-99690,-97198,-91820,-91537],
  // Full cash flow from investing activities (capex + investments + acquisitions + other)
  cfi: [-125,545,-32997,-53454,-42831,-79579,-83764,-151060,-108072,-244194,-198592,-135506,-21824,-185415,-117818,-123147,-123117,-120072,-122049],
  // Full cash flow from financing activities (borrowings + repayments + dividends + buybacks + other)
  cff: [475,-1406,9364,87497,-15846,32914,20359,-7392,70853,30082,-64449,-65619,-108244,-76215,-110988,-97100,-83507,-70242,-64609],
  fcf: [8526,13430,23094,36447,51398,77174,110204,115493,148057,190336,89450,165422,150506,77537,165940,200503,241430,286835,327836],
  fcfMargin: [0.4258,0.3891,0.4399,0.4783,0.5082,0.4876,0.4403,0.3065,0.2905,0.2654,0.1049,0.1904,0.1599,0.0778,0.1549,0.1710,0.1863,0.2031,0.2149],
  buybacks: [0.4,40,5.3,0.3,19.8,13.2,0,10.9,0,0.8,8.6,10.4,12.5,12.0,13.0,13.0,10.0,8.0,8.0], // US$ bn

  // Ratios
  roe: [null,0.4060,0.9280,0.2611,0.3932,0.1750,0.1970,0.2025,0.2365,0.1760,0.0654,0.0744,0.0801,0.1289,0.1153,0.0875,0.0759,0.0707,0.0680],
  roic: [null,2.8817,0.7400,0.3848,0.2169,0.2363,0.1912,0.0410,0.1436,0.1341,0.0470,0.1038,0.1614,0.1573,0.0950,0.0827,0.0786,0.0792,0.0815],
  roa: [null,0.1537,0.2659,0.1322,0.2306,0.1003,0.1047,0.1045,0.1312,0.1003,0.0368,0.0422,0.0455,0.0729,0.0866,0.0885,0.0859,0.0826,0.0793],
  peMultiple: [null,null,null,null,null,null,null,null,null,null,34.6,30.2,26.0,15.7,11.8,9.6,8.1,6.9,6.0],
  evEbitda: [null,null,null,null,null,null,null,null,null,null,16.3,11.5,8.2,7.6,6.2,4.6,3.4,2.3,1.4],

  // DuPont 3-step
  dupontNPM: [null,0.247,0.444,0.318,0.707,0.276,0.256,0.233,0.293,0.210,0.073,0.084,0.085,0.131,0.155,0.167,0.173,0.179,0.185],
  dupontATO: [null,0.622,0.599,0.415,0.326,0.363,0.409,0.448,0.448,0.478,0.504,0.504,0.535,0.558,0.558,0.530,0.498,0.462,0.429],
  dupontEM: [null,2.442,3.381,1.845,1.519,1.517,1.603,1.595,1.524,1.530,1.563,1.564,1.574,1.620,1.270,0.958,0.861,0.837,0.841],

  // Segments (FY22A-FY30E)
  segments: {
    labels: ['FY22A','FY23A','FY24A','FY25A','FY26E','FY27E','FY28E','FY29E','FY30E'],
    tt:        [484518,472859,433814,446010,468311,496409,531158,563027,591179],
    aidc:      [69262,79071,102598,132402,158882,193837,228727,263036,294601],
    cloud:     [74568,77203,106374,118152,141782,177228,221535,270273,318922],
    cainiao:   [66867,77810,99020,105796,118492,133895,151302,166432,179747],
    lsg:       [43512,50112,59802,67806,80011,94413,108575,121604,133764],
    dme:       [18391,21461,21145,21670,22537,23664,25083,26588,27918],
    others:    [95943,91150,118415,104511,109737,115223,120985,127034,133385],
    // Segment EBITA
    ebitaTT:      [170822,184500,192640,202100,201374,215938,231054,242102,254207],
    ebitaAidc:    [-8093,-8546,-14188,-13200,-9533,0,9149,15782,23568],
    ebitaCloud:   [1146,3980,6062,12300,18432,26584,36553,47298,57406],
    ebitaCainiao: [-1318,2818,1378,3500,4740,6695,8322,9986,10785],
    ebitaLsg:     [-22388,-19849,-10240,-3800,-2400,944,4343,7296,10032],
    ebitaDme:     [-1396,-827,-184,400,451,710,1003,1064,1256],
    ebitaOther:   [-10460,-16140,-11320,-8600,-8779,-6913,-4839,-3811,-2668],
  },

  // Quarterly (FY24 4Q - FY26 3Q)
  quarterly: {
    labels: ['FY24 4Q','FY25 1Q','FY25 2Q','FY25 3Q','FY25 4Q','FY26 1Q','FY26 2Q','FY26 3Q'],
    revenue: [221.9,243.2,236.5,280.2,235.7,247.7,247.0,295.4],
    ebit: [26.1,27.7,29.4,30.5,27.1,29.4,30.6,35.3],
    netIncome: [18.7,24.0,43.5,39.0,21.5,24.2,26.8,32.5],
    ttRevenue: [114.4,113.4,99.0,134.6,113.3,113.7,109.0,149.9],
    aidcRevenue: [27.4,29.2,31.7,37.8,35.2,32.4,33.7,42.2],
    cloudRevenue: [25.6,26.5,29.6,31.7,29.6,30.1,32.6,38.4],
    ttGrowth: [0.018,0.010,-0.011,0.018,-0.010,0.003,0.101,0.114],
    aidcGrowth: [0.452,0.290,0.290,0.310,0.285,0.110,0.063,0.118],
    cloudGrowth: [0.034,0.060,0.072,0.130,0.155,0.136,0.101,0.211],
    fcf: [38.3,16.2,13.8,49.7,46.2,16.4,-0.4,52.0],
  },

  // China macro (2011-2025)
  macro: {
    years: [2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025],
    gdp: [9.5,8.0,7.7,7.5,7.0,6.7,6.8,6.7,6.3,1.8,9.4,3.3,4.7,5.0,5.3],
    cpi: [5.5,2.8,2.6,2.1,1.4,2.0,1.6,2.1,2.7,2.9,0.8,1.9,0.4,0.2,-0.4],
    ppi: [6.4,-1.4,-1.9,-1.7,-5.0,-2.3,6.4,3.9,-19.2,-1.9,7.2,5.2,-2.9,-2.2,-2.8],
    m2: [15.2,13.5,14.9,13.1,12.2,12.1,9.9,8.3,8.3,9.7,8.8,10.9,11.4,7.5,7.7],
    pmi: [51.7,50.7,50.7,50.8,49.9,50.2,51.6,50.9,49.7,49.9,50.5,49.1,49.9,49.8,49.6],
    fx: [6.46,6.31,6.20,6.16,6.23,6.64,6.76,6.62,6.91,6.90,6.45,6.74,7.08,7.20,7.20],
  },

  // 9988 HK stock price (monthly, 2020-2025)
  stock: {
    dates: [
      '2020-01','2020-02','2020-03','2020-04','2020-05','2020-06','2020-07','2020-08','2020-09','2020-10','2020-11','2020-12',
      '2021-01','2021-02','2021-03','2021-04','2021-05','2021-06','2021-07','2021-08','2021-09','2021-10','2021-11','2021-12',
      '2022-01','2022-02','2022-03','2022-04','2022-05','2022-06','2022-07','2022-08','2022-09','2022-10','2022-11','2022-12',
      '2023-01','2023-02','2023-03','2023-04','2023-05','2023-06','2023-07','2023-08','2023-09','2023-10','2023-11','2023-12',
      '2024-01','2024-02','2024-03','2024-04','2024-05','2024-06','2024-07','2024-08','2024-09','2024-10','2024-11','2024-12',
      '2025-01','2025-02','2025-03','2025-04'
    ],
    close: [
      195.85,195.45,178.85,192.45,189.75,205.05,241.45,278.25,271.05,288.65,256.85,228.05,
      242.25,227.85,215.45,220.45,206.45,215.45,184.45,160.95,137.65,158.45,122.75,114.35,
      109.45,99.65,107.55,97.55,91.70,107.35,88.55,89.75,73.40,56.90,75.35,81.70,
      103.05,81.95,95.85,77.50,73.35,76.65,92.95,85.65,81.05,75.50,68.20,72.03,
      65.98,69.33,66.68,70.78,71.33,68.55,75.35,79.50,108.05,92.60,81.70,80.45,
      86.35,125.55,126.05,115.55
    ]
  },

  // DCF inputs
  dcf: {
    rfRate: 0.044,
    erp: 0.055,
    crp: 0.015,
    beta: 1.05,
    coe: 0.11675,
    cod: 0.05,
    taxRate: 0.215,
    coeAfterTax: 0.03925,
    eqWeight: 0.92,
    debtWeight: 0.08,
    wacc: 0.11055,
    g: 0.025,
    // FCF
    fcfYears: ['FY26E','FY27E','FY28E','FY29E','FY30E'],
    fcfFlow: [125033, 160193, 199611, 243670, 283416], // CNY mn unlevered FCF
    // Valuation
    pvExplicit: 754733,
    pvTerminal: 2118394,
    ev: 2873127,
    cashSTInv: 428093,
    equityInv: 350000,
    debtMinus: -230703,
    nciMinus: -68535,
    equityValueCNY: 3351982,
    fxFY26: 7.2,
    equityValueUSD: 465553,
    sharesADR: 2300,
    impliedADRtoday: 202.41,
    forwardRoll: 1.11675,
    PT12M: 226.05,
    currentPrice: 118.5,
  },

  // SOTP segment valuations
  sotp: [
    { segment_en: 'Taobao & Tmall Group', segment_cn: '淘宝天猫集团', revFY27: 531158, ebitaFY27: 231054, multipleType: 'EV/EBITDA', multiple: 7.0, ev_usd: 227.8, share: 0.508 },
    { segment_en: 'AIDC (Lazada, AliExpress)', segment_cn: 'AIDC (Lazada、速卖通)', revFY27: 228727, ebitaFY27: 9149, multipleType: 'EV/Revenue', multiple: 1.0, ev_usd: 32.2, share: 0.072 },
    { segment_en: 'Cloud Intelligence Group', segment_cn: '云智能集团', revFY27: 221535, ebitaFY27: 36553, multipleType: 'EV/Revenue', multiple: 4.5, ev_usd: 140.4, share: 0.313 },
    { segment_en: 'Cainiao Smart Logistics', segment_cn: '菜鸟智能物流', revFY27: 151302, ebitaFY27: 8322, multipleType: 'EV/Revenue', multiple: 0.8, ev_usd: 17.0, share: 0.038 },
    { segment_en: 'Local Services Group', segment_cn: '本地生活集团', revFY27: 108575, ebitaFY27: 4343, multipleType: 'EV/Revenue', multiple: 1.0, ev_usd: 15.3, share: 0.034 },
    { segment_en: 'Digital Media & Entertainment', segment_cn: '数字媒体与娱乐', revFY27: 25083, ebitaFY27: 1003, multipleType: 'EV/Revenue', multiple: 0.6, ev_usd: 2.1, share: 0.005 },
    { segment_en: 'All Others / Unallocated', segment_cn: '其他/未分配', revFY27: 120985, ebitaFY27: -4839, multipleType: 'EV/Revenue', multiple: 0.8, ev_usd: 13.6, share: 0.030 },
  ],

  // Comparable companies
  comps: [
    { name_en: 'Alibaba',         name_cn: '阿里巴巴',     ticker: 'BABA US', mcap: 283,  ev: 196,  rev: 138.3, grRev: 0.06, grossPct: 0.395, ebitPct: 0.140, netPct: 0.130, roe: 0.085, pe: 9.4,  evEbitda: 4.5,  evRev: 1.4, fcfY: 0.092, isBaba: true },
    { name_en: 'JD.com',          name_cn: '京东',         ticker: 'JD US',   mcap: 45,   ev: 32,   rev: 181.8, grRev: 0.13, grossPct: 0.160, ebitPct: 0.025, netPct: 0.020, roe: 0.085, pe: 8.5,  evEbitda: 4.0,  evRev: 0.2, fcfY: 0.060 },
    { name_en: 'PDD Holdings',    name_cn: '拼多多',       ticker: 'PDD US',  mcap: 165,  ev: 130,  rev: 60,    grRev: 0.18, grossPct: 0.563, ebitPct: 0.220, netPct: 0.227, roe: 0.270, pe: 8.0,  evEbitda: 6.0,  evRev: 2.0, fcfY: 0.045 },
    { name_en: 'Amazon.com',      name_cn: '亚马逊',       ticker: 'AMZN US', mcap: 2200, ev: 2090, rev: 638,   grRev: 0.11, grossPct: 0.503, ebitPct: 0.115, netPct: 0.108, roe: 0.223, pe: 32.0, evEbitda: 16.0, evRev: 3.2, fcfY: 0.030 },
    { name_en: 'Tencent Holdings',name_cn: '腾讯控股',     ticker: '700 HK',  mcap: 620,  ev: 550,  rev: 105,   grRev: 0.09, grossPct: 0.562, ebitPct: 0.305, netPct: 0.306, roe: 0.211, pe: 18.0, evEbitda: 12.5, evRev: 5.0, fcfY: 0.035 },
    { name_en: 'Meituan',         name_cn: '美团',         ticker: '3690 HK', mcap: 95,   ev: 75,   rev: 45,    grRev: 0.15, grossPct: 0.350, ebitPct: 0.080, netPct: 0.050, roe: 0.150, pe: 16.0, evEbitda: 9.5,  evRev: 1.5, fcfY: 0.030 },
  ],

  // Risk matrix
  risks: [
    { cat_en: 'Regulatory - China',         cat_cn: '监管 — 中国',   desc_en: 'Anti-monopoly tightening could compress take-rate and advertising mix', desc_cn: '反垄断收紧可能压缩货币化率与广告组合', likelihood: 3, impact: 4, score: 12, tier: 'High' },
    { cat_en: 'Regulatory - US (PCAOB)',    cat_cn: '监管 — 美国',   desc_en: 'ADR delisting risk on geopolitical escalation',                       desc_cn: '地缘政治升级时ADR退市风险',                  likelihood: 2, impact: 5, score: 10, tier: 'Medium' },
    { cat_en: 'Macro - China consumer',     cat_cn: '宏观 — 中国消费', desc_en: 'Soft GDP/CPI drag could constrain TT GMV recovery',                  desc_cn: 'GDP/CPI疲软可能制约TT GMV复苏',              likelihood: 4, impact: 4, score: 16, tier: 'High' },
    { cat_en: 'Competitive - Domestic',     cat_cn: '竞争 — 国内',   desc_en: 'PDD and Douyin gaining wallet share in TT core',                     desc_cn: '拼多多与抖音在TT核心市场争夺份额',           likelihood: 4, impact: 3, score: 12, tier: 'High' },
    { cat_en: 'Cloud capex returns',        cat_cn: '云资本开支回报',desc_en: 'Heavy AI infrastructure spend could yield lower returns',            desc_cn: '巨额AI基础设施投资可能回报低于预期',        likelihood: 3, impact: 3, score: 9,  tier: 'Medium' },
    { cat_en: 'AIDC execution',             cat_cn: 'AIDC执行',     desc_en: 'Lazada turnaround stall; Trendyol/Daraz slower than plan',           desc_cn: 'Lazada扭亏停滞；Trendyol/Daraz慢于计划',     likelihood: 2, impact: 3, score: 6,  tier: 'Medium' },
    { cat_en: 'FX - RMB',                   cat_cn: '汇率 — 人民币', desc_en: 'Sustained RMB depreciation drags ADR investors via translation',     desc_cn: '人民币持续贬值通过换算拖累ADR投资者',        likelihood: 3, impact: 2, score: 6,  tier: 'Medium' },
    { cat_en: 'Geopolitical',               cat_cn: '地缘政治',     desc_en: 'US-China trade tensions, tariffs, sanctions risk on tech',           desc_cn: '中美贸易紧张、关税、科技制裁风险',          likelihood: 3, impact: 4, score: 12, tier: 'High' },
    { cat_en: 'Governance / VIE',           cat_cn: '公司治理 / VIE',desc_en: 'Variable Interest Entity structure remains a structural risk',       desc_cn: 'VIE结构仍是结构性风险',                      likelihood: 1, impact: 5, score: 5,  tier: 'Low' },
    { cat_en: 'Capital return execution',   cat_cn: '资本回报执行', desc_en: 'Buyback execution slows on capex priorities or M&A',                 desc_cn: '由于资本开支或并购优先，回购执行放缓',       likelihood: 2, impact: 2, score: 4,  tier: 'Low' },
  ],

  // Catalyst calendar
  catalysts: [
    { date_en: 'Jun 2026', date_cn: '2026年6月', event_en: 'FY26 4Q Results (full-year guide)', event_cn: 'FY26 4Q业绩 (全年指引)', desc_en: 'TT take-rate, AIDC margin print, FY27 capex guide', desc_cn: 'TT货币化率、AIDC利润率、FY27资本开支指引' },
    { date_en: 'Aug 2026', date_cn: '2026年8月', event_en: 'FY27 1Q Results', event_cn: 'FY27 1Q业绩', desc_en: 'Cloud growth quality, capital return update', desc_cn: '云增长质量、资本回报更新' },
    { date_en: 'Sep 2026', date_cn: '2026年9月', event_en: 'Apsara Cloud Conference', event_cn: '云栖大会', desc_en: 'Tongyi Qianwen / AI roadmap update', desc_cn: '通义千问 / AI路线图更新' },
    { date_en: 'Oct 2026', date_cn: '2026年10月', event_en: 'Cainiao IPO refile (rumored)', event_cn: '菜鸟IPO重新申报 (传闻)', desc_en: 'SOTP unlock — valuation crystallization', desc_cn: 'SOTP解锁 — 估值实现' },
    { date_en: 'Nov 2026', date_cn: '2026年11月', event_en: 'Singles Day (11.11) GMV print', event_cn: '双11 GMV披露', desc_en: 'Read-across to FY27 TT GMV trajectory', desc_cn: '对FY27 TT GMV轨迹的预测' },
    { date_en: 'Nov 2026', date_cn: '2026年11月', event_en: 'FY27 2Q Results', event_cn: 'FY27 2Q业绩', desc_en: 'Cloud margin progression, AIDC EBITA path', desc_cn: '云利润率进展、AIDC EBITA路径' },
    { date_en: 'Feb 2027', date_cn: '2027年2月', event_en: 'FY27 3Q Results', event_cn: 'FY27 3Q业绩', desc_en: 'Calendar-year consumer print, AIDC trajectory', desc_cn: '日历年消费者数据、AIDC轨迹' },
    { date_en: 'Mar 2027', date_cn: '2027年3月', event_en: 'Annual Investor Day', event_cn: '年度投资者日', desc_en: 'Strategy refresh under new leadership', desc_cn: '新领导层下的战略更新' },
    { date_en: 'May 2027', date_cn: '2027年5月', event_en: 'FY27 Full-Year Results & FY28 Guide', event_cn: 'FY27全年业绩 & FY28指引', desc_en: 'Strategic plan refresh, capital return reauth', desc_cn: '战略计划更新、资本回报重新授权' }
  ],

  // Scenario matrix
  scenarios: [
    { name_en: 'Bull',  name_cn: '牛市',   prob: 0.25, rev: 1300, ebitPct: 0.18,  ebitda: 295, eps: 2.1, pt: 215 },
    { name_en: 'Base',  name_cn: '基准',   prob: 0.55, rev: 1180, ebitPct: 0.165, ebitda: 260, eps: 1.8, pt: 172 },
    { name_en: 'Bear',  name_cn: '熊市',   prob: 0.20, rev: 1050, ebitPct: 0.14,  ebitda: 215, eps: 1.4, pt: 95 },
  ],
};

// Helper: format CNY mn → CNY bn
window.fmt = {
  bn: (mn, dec=1) => (mn/1000).toFixed(dec),
  pct: (v, dec=1) => (v*100).toFixed(dec) + '%',
  pctNoSign: (v, dec=1) => (v*100).toFixed(dec),
  num: (v, dec=0) => {
    if (v === null || v === undefined) return '—';
    return v.toLocaleString('en-US', { maximumFractionDigits: dec, minimumFractionDigits: dec });
  },
  signed: (v, dec=1) => {
    if (v === null || v === undefined) return '—';
    const s = (v*100).toFixed(dec);
    return (v >= 0 ? '+' : '') + s + '%';
  },
};
