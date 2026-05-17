/* ============================================================================
   App: navigation, language toggle, scroll progress, reveal-on-scroll,
   TOC active-section highlighting.
   ============================================================================ */

(function () {
  'use strict';

  // ---- Language toggle ---------------------------------------------------
  const body = document.body;
  const langButtons = document.querySelectorAll('.lang-toggle button');

  function setLang(lang) {
    body.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'cn' ? 'zh-Hans' : 'en');
    langButtons.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem('erc.lang', lang); } catch (e) {}
    // Fire a custom event so charts can re-render labels
    window.dispatchEvent(new CustomEvent('langChange', { detail: { lang } }));
  }

  langButtons.forEach(b => {
    b.addEventListener('click', () => setLang(b.getAttribute('data-lang')));
  });

  // Init from storage
  try {
    const saved = localStorage.getItem('erc.lang');
    if (saved === 'cn' || saved === 'en') setLang(saved);
  } catch (e) {}

  // ---- Mobile nav --------------------------------------------------------
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('navMenu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      menu.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => menu.classList.remove('open'));
    });
  }

  // ---- Sticky nav shadow on scroll --------------------------------------
  const topnav = document.getElementById('topnav');
  function onScroll() {
    if (window.scrollY > 12) topnav.classList.add('scrolled');
    else topnav.classList.remove('scrolled');

    // Reading progress
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
    const bar = document.getElementById('readProgress');
    if (bar) bar.style.width = pct + '%';
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- TOC sidebar active highlighting -----------------------------------
  const sidebar = document.getElementById('tocSidebar');
  if (sidebar) {
    const links = Array.from(sidebar.querySelectorAll('a'));
    const sections = links.map(l => {
      const href = l.getAttribute('href') || '';
      return { el: document.querySelector(href), link: l };
    }).filter(x => x.el);

    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const match = sections.find(s => s.el === en.target);
          if (match) match.link.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    sections.forEach(s => io.observe(s.el));
  }

  // ---- Reveal on scroll --------------------------------------------------
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const revIo = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          revIo.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach(r => revIo.observe(r));
  }

  // ---- Chart "pill group" toggle (one active per group) ------------------
  document.querySelectorAll('.pill-group').forEach(group => {
    group.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('button').forEach(b => b.classList.remove('on'));
        btn.classList.add('on');
        const name = group.getAttribute('data-pill');
        const val = btn.getAttribute('data-val');
        window.dispatchEvent(new CustomEvent('pillChange', { detail: { name, val } }));
      });
    });
  });

  // ---- Glossary rendering ----------------------------------------------
  const glossary = [
    { term: 'ADR', cat_en: 'Securities', cat_cn: '证券', def_en: 'American Depositary Receipt. BABA = 1 ADR represents 8 ordinary shares (also listed on HKEX as 9988).', def_cn: '美国存托凭证。BABA = 1 ADR 代表 8 股普通股 (港交所代码 9988)。' },
    { term: 'AIDC', cat_en: 'Segment', cat_cn: '分部', def_en: 'Alibaba International Digital Commerce. Houses Lazada (SEA), AliExpress (cross-border), Trendyol (Turkey), Daraz (S. Asia).', def_cn: '阿里国际数字商业。包含 Lazada (东南亚)、速卖通 (跨境)、Trendyol (土耳其)、Daraz (南亚)。' },
    { term: 'Beta (β)', cat_en: 'Risk', cat_cn: '风险', def_en: 'Sensitivity of an equity\'s return to the market return; key input to CAPM cost of equity.', def_cn: '股权回报对市场回报的敏感度；CAPM 权益成本的关键输入。' },
    { term: 'CAGR', cat_en: 'Metrics', cat_cn: '指标', def_en: 'Compound Annual Growth Rate. Geometric mean of period-over-period growth.', def_cn: '复合年增长率。逐期增长率的几何均值。' },
    { term: 'CAPM', cat_en: 'Cost of capital', cat_cn: '资本成本', def_en: 'Capital Asset Pricing Model. Cost of equity = rf + β × ERP (+ country risk premium where applicable).', def_cn: '资本资产定价模型。权益成本 = 无风险利率 + β × 股权风险溢价 (+ 国家风险溢价，若适用)。' },
    { term: 'CFO', cat_en: 'Statements', cat_cn: '报表', def_en: 'Cash Flow from Operations. Top line of the cash flow statement.', def_cn: '经营活动现金流。现金流量表的首行。' },
    { term: 'CIG', cat_en: 'Segment', cat_cn: '分部', def_en: 'Cloud Intelligence Group. Public cloud + AI infrastructure + Tongyi Qianwen foundation model.', def_cn: '云智能集团。公有云 + AI 基础设施 + 通义千问基础模型。' },
    { term: 'Comps', cat_en: 'Valuation', cat_cn: '估值', def_en: 'Trading comparables — peer-relative valuation across multiples (P/E, EV/EBITDA, EV/Rev).', def_cn: '交易可比公司 — 跨倍数的同行相对估值 (PE、EV/EBITDA、EV/收入)。' },
    { term: 'DCF', cat_en: 'Valuation', cat_cn: '估值', def_en: 'Discounted Cash Flow. Intrinsic-value framework — present value of forecast unlevered FCF discounted at WACC.', def_cn: '现金流贴现。内在价值框架 — 以 WACC 贴现的无杠杆自由现金流预测的现值。' },
    { term: 'DuPont', cat_en: 'Returns', cat_cn: '回报', def_en: 'ROE decomposition. 3-step (NPM × Asset T/O × Equity Mult) or 5-step (Tax × Int. Burden × EBIT Margin × Asset T/O × Eq Mult).', def_cn: 'ROE 分解。3 步法 (净利率 × 资产周转 × 权益乘数) 或 5 步法 (税负 × 利息负担 × EBIT 利润率 × 资产周转 × 权益乘数)。' },
    { term: 'EBITA', cat_en: 'Profitability', cat_cn: '盈利能力', def_en: 'Earnings Before Interest, Taxes & Amortization (acquired intangibles). Alibaba\'s preferred segment metric.', def_cn: '扣除利息、税收、(收购无形资产) 摊销前的盈利。阿里巴巴偏好的分部指标。' },
    { term: 'EBITDA', cat_en: 'Profitability', cat_cn: '盈利能力', def_en: 'Earnings Before Interest, Taxes, Depreciation & Amortization. Proxy for cash flow from operations.', def_cn: '扣除利息、税收、折旧、摊销前的盈利。经营活动现金流的代理。' },
    { term: 'ERP', cat_en: 'Cost of capital', cat_cn: '资本成本', def_en: 'Equity Risk Premium. Excess return required for holding equities over the risk-free rate.', def_cn: '股权风险溢价。持有股权要求的高于无风险利率的超额回报。' },
    { term: 'EV', cat_en: 'Valuation', cat_cn: '估值', def_en: 'Enterprise Value = market cap + debt − cash. Used for capital-structure-neutral comparisons.', def_cn: '企业价值 = 市值 + 债务 − 现金。用于资本结构中性比较。' },
    { term: 'FCF', cat_en: 'Cash', cat_cn: '现金', def_en: 'Free Cash Flow = CFO − Capex. The cash a business produces after maintaining its asset base.', def_cn: '自由现金流 = 经营现金流 − 资本开支。维持资产基础后产生的现金。' },
    { term: 'GMV', cat_en: 'Operating KPI', cat_cn: '经营 KPI', def_en: 'Gross Merchandise Value. Total transaction value flowing through the platform.', def_cn: '商品交易总额。流经平台的总交易价值。' },
    { term: 'LSG', cat_en: 'Segment', cat_cn: '分部', def_en: 'Local Services Group. Houses Ele.me (food delivery) and Amap (mapping/local services).', def_cn: '本地生活集团。包含饿了么 (外卖) 与高德 (地图/本地服务)。' },
    { term: 'MAU', cat_en: 'Operating KPI', cat_cn: '经营 KPI', def_en: 'Monthly Active Users. Reach metric for platform engagement.', def_cn: '月活跃用户。平台用户参与度的覆盖度指标。' },
    { term: 'NCI', cat_en: 'Statements', cat_cn: '报表', def_en: 'Non-Controlling Interest (minority interest). Equity attributable to consolidated-subsidiary minority owners.', def_cn: '少数股东权益。归属于合并子公司少数股东的权益。' },
    { term: 'NOPAT', cat_en: 'Returns', cat_cn: '回报', def_en: 'Net Operating Profit After Tax = EBIT × (1 − t). Numerator of ROIC.', def_cn: '税后净营业利润 = EBIT × (1 − t)。ROIC 的分子。' },
    { term: 'OW / N / UW', cat_en: 'Rating', cat_cn: '评级', def_en: 'Overweight / Neutral / Underweight — sell-side rating tiers relative to coverage universe over a 12-month horizon.', def_cn: '增持 / 中性 / 减持 — 卖方评级层级，相对覆盖范围，12 个月视角。' },
    { term: 'P/B', cat_en: 'Valuation', cat_cn: '估值', def_en: 'Price-to-Book ratio. Market value per share / book value per share.', def_cn: '市净率。每股市值 / 每股账面价值。' },
    { term: 'P/E', cat_en: 'Valuation', cat_cn: '估值', def_en: 'Price-to-Earnings ratio. Market cap / net income (or price / EPS).', def_cn: '市盈率。市值 / 净利润 (或股价 / EPS)。' },
    { term: 'PCAOB', cat_en: 'Regulatory', cat_cn: '监管', def_en: 'Public Company Accounting Oversight Board. Inspections of US-listed Chinese audit firms under the Holding Foreign Companies Accountable Act.', def_cn: '公众公司会计监督委员会。根据《外国公司问责法》对在美上市的中国审计机构进行检查。' },
    { term: 'ROE', cat_en: 'Returns', cat_cn: '回报', def_en: 'Return on Equity = Net income / average shareholders\' equity.', def_cn: '股权回报率 = 净利润 / 平均股东权益。' },
    { term: 'ROIC', cat_en: 'Returns', cat_cn: '回报', def_en: 'Return on Invested Capital = NOPAT / (debt + equity − cash). Compare vs WACC to assess value creation.', def_cn: '投入资本回报率 = NOPAT / (债务 + 权益 − 现金)。与 WACC 比较以评估价值创造。' },
    { term: 'SBC', cat_en: 'Statements', cat_cn: '报表', def_en: 'Stock-Based Compensation. Non-cash expense; add-back to CFO. Material at Alibaba (~2-5% of revenue).', def_cn: '股权激励费用。非现金支出；现金流量表中加回。在阿里巴巴占比显著 (约收入 2-5%)。' },
    { term: 'SOTP', cat_en: 'Valuation', cat_cn: '估值', def_en: 'Sum-of-the-Parts. Value each business segment separately; sum to consolidated EV.', def_cn: '分部加总。分别为每个业务分部估值；加总为合并 EV。' },
    { term: 'TT', cat_en: 'Segment', cat_cn: '分部', def_en: 'Taobao & Tmall Group. China\'s largest e-commerce franchise; the cash engine of Alibaba.', def_cn: '淘宝天猫集团。中国最大的电子商务特许经营；阿里巴巴的现金引擎。' },
    { term: 'Take-rate', cat_en: 'Operating KPI', cat_cn: '经营 KPI', def_en: 'Revenue / GMV. Measures how much value the platform captures from third-party merchant transactions.', def_cn: '收入 / GMV。衡量平台从第三方商家交易中捕获多少价值。' },
    { term: 'Tongyi Qianwen', cat_en: 'AI', cat_cn: 'AI', def_en: 'Alibaba\'s flagship foundation-model family. Powers CIG inference and ecosystem partnerships.', def_cn: '阿里巴巴旗舰基础模型家族。驱动 CIG 推理与生态合作。' },
    { term: 'VIE', cat_en: 'Governance', cat_cn: '治理', def_en: 'Variable Interest Entity. Contractual structure used by Chinese internet companies to access overseas capital markets.', def_cn: '可变利益实体。中国互联网公司用于进入海外资本市场的合约结构。' },
    { term: 'WACC', cat_en: 'Cost of capital', cat_cn: '资本成本', def_en: 'Weighted Average Cost of Capital = E/V × ke + D/V × kd × (1 − t). The DCF discount rate.', def_cn: '加权平均资本成本 = E/V × ke + D/V × kd × (1 − t)。DCF 的贴现率。' },
  ];

  const target = document.getElementById('glossaryList');
  if (target) {
    target.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:18%"><span class="lang-en inline">Term</span><span class="lang-cn inline">术语</span></th>
              <th style="width:16%; text-align:left;"><span class="lang-en inline">Category</span><span class="lang-cn inline">类别</span></th>
              <th style="text-align:left;"><span class="lang-en inline">Definition</span><span class="lang-cn inline">定义</span></th>
            </tr>
          </thead>
          <tbody>
            ${glossary.map(g => `
              <tr>
                <td><strong>${g.term}</strong></td>
                <td style="text-align:left; color:var(--accent); font-weight:600; font-size:0.85em;">
                  <span class="lang-en inline">${g.cat_en}</span><span class="lang-cn inline">${g.cat_cn}</span>
                </td>
                <td style="text-align:left; white-space:normal; line-height:1.5;">
                  <span class="lang-en inline">${g.def_en}</span><span class="lang-cn inline">${g.def_cn}</span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
})();
