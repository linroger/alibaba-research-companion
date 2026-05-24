# Alibaba Research Companion · 阿里巴巴股权研究伴侣

A bilingual (English / 中文), first-principles guide to investment banking, equity research, and the art of valuation — built around a complete, working financial model of Alibaba Group (BABA · 9988 HK).

**Live site:** https://linroger.github.io/alibaba-research-companion/
**Chinese README:** [README.zh-CN.md](README.zh-CN.md)

---

## Why this exists

Most equity research is published as a finished PDF — a 60-page report that tells you the conclusion but hides the apparatus that produced it. This project does the inverse: it ships the apparatus first, then teaches the report.

You get three things that normally live in three different worlds:

1. **A real bank-grade financial model** (23 sheets, 14 years of history, 5 years of forecast, DCF, SOTP, comps, sensitivity) — the kind that would sit on an associate's desk at JPM or Goldman, in both English and a fully translated Mandarin edition.
2. **A long-form, interactive textbook** built around that model — ~50,000 word-equivalents across both languages, walking from "what is investment banking" through DCF mechanics to capital allocation, with every chart driven by data from the underlying workbook.
3. **Working interactive tooling** — drag the segment-growth sliders and the FY26E revenue build recomputes; drag the WACC and terminal-growth sliders in the DCF calculator and the price target moves; hover the sensitivity heat map and read the implied valuation at any (WACC, g) pair.

The goal: anyone — student, junior analyst, retail investor, curious engineer — can trace a price target from a single quarterly print all the way to a multiple, understanding every step along the way.

---

## Repository layout

| Path | What it is |
|---|---|
| [`docs/`](docs/) | The static website. GitHub Pages serves from here. No build step — pure HTML / CSS / vanilla JS / Chart.js via CDN. |
| [`docs/index.html`](docs/index.html) | Single-page application, ~4,800 lines. All copy (bilingual), all section markup. |
| [`docs/js/data.js`](docs/js/data.js) | Single source of truth for chart data. Annual financials, segment series, quarterly cadence, macro, comps, SOTP, risk matrix, glossary. ~225 lines, all numbers traceable to the workbook. |
| [`docs/js/charts.js`](docs/js/charts.js) | 17 Chart.js instances + segment-forecast playground + interactive DCF calculator + sensitivity heat map. ~1,180 lines. |
| [`docs/js/app.js`](docs/js/app.js) | Site shell — language toggle, TOC sidebar, scroll progress, theme. |
| [`docs/css/styles.css`](docs/css/styles.css) | Design system. Single 880px reading column on dark sections, accessible color tokens, typographic scale tuned for long-form reading. |
| [`JPM_Alibaba_Model.xlsx`](JPM_Alibaba_Model.xlsx) | The original 23-sheet English financial model. |
| [`阿里巴巴_股权研究模型_中文版.xlsx`](阿里巴巴_股权研究模型_中文版.xlsx) | Fully translated Simplified Chinese edition. Sheet names, headers, labels, narrative — all translated. Numbers and formulas preserved; cross-sheet formula references rewired to Chinese sheet names. |
| [`build_mandarin_xlsx.py`](build_mandarin_xlsx.py) | The 821-line Python script that produced the Chinese workbook from the English source. Re-runnable, idempotent. Walks every cell, translates string literals against a curated glossary, rewrites formula sheet-references using a longest-match regex. |

---

## The financial model

23 sheets, organized in the order a banker would build them:

| # | Sheet | Purpose |
|---|---|---|
| 1 | **Cover** | Investment thesis summary, price target, recommendation |
| 2 | **TOC** | Navigation, color coding key (input / calculation / link) |
| 3 | **Investment_Thesis** | 5-pillar narrative — TT take-rate, AIDC profitability, Cloud reacceleration, capital return, balance-sheet optionality |
| 4 | **Financial_Summary** | One-page snapshot: revenue, EBITA, EPS, FCF, leverage, returns |
| 5 | **Quarterly_Trends** | FY24 1Q → FY26 3Q quarterly print, segment-level |
| 6 | **Income_Statement** | Full P&L, FY16A → FY30E (15 years) |
| 7 | **Balance_Sheet** | Consolidated B/S, FY16A → FY30E |
| 8 | **Cash_Flow** | CFO / CFI / CFF, FY16A → FY30E |
| 9 | **Common_Size** | P&L as % of revenue, B/S as % of total assets |
| 10 | **Ratios** | Profitability, liquidity, leverage, efficiency, returns |
| 11 | **DuPont** | 3-factor and 5-factor ROE decomposition |
| 12 | **Assumptions** | All forecast drivers in one place — growth, margin, capex, working capital |
| 13 | **Segments** | Per-segment revenue, EBITA, and forecast build |
| 14 | **Capital_Allocation** | Buyback history, dividend track record, M&A flow |
| 15 | **DCF** | Unlevered FCF forecast, WACC build, terminal value, EV → equity bridge |
| 16 | **Sensitivity** | 2-D sensitivity grid (WACC × g, WACC × exit-multiple) |
| 17 | **SOTP** | Sum-of-the-parts by segment with comparable multiples |
| 18 | **Comps** | BABA vs JD, PDD, AMZN, TCEHY, Meituan — multiples and operating metrics |
| 19 | **Macro** | China GDP, retail sales, CPI, M2 overlay |
| 20 | **Stock_Performance** | 5-year price chart with key events annotated |
| 21 | **Risks** | Risk matrix (likelihood × impact), scoring framework |
| 22 | **Glossary** | 33 bilingual term definitions |
| 23 | **Disclosures** | Standard equity-research disclaimers |

Every formula links cleanly across sheets. The Mandarin edition preserves this linkage end-to-end — open both side by side and identical cells produce identical numbers.

---

## The website

A long-form, interactive walk through how investment banks actually do equity research, using Alibaba as the worked case study.

**Structure — 13 sections:**

1. **Foundations** — what investment banking is, the four classical functions, sell-side vs buy-side, what an analyst actually does day to day
2. **The research report** — the seven-section template, the four artifacts behind every report, how to read a price target
3. **The three financial statements** — income statement, balance sheet, cash flow, line-by-line with the Alibaba print as the worked example
4. **The linkage** — how the statements snap together (and why a model fails when they don't reconcile)
5. **Ratios** — profitability, liquidity, leverage, efficiency; ROIC vs WACC; what each ratio tells you and what it hides
6. **DuPont decomposition** — the three levers of ROE, what each one tells you about operations vs financial engineering
7. **Forecasting** — top-down vs bottom-up, the four buckets of assumptions, an interactive segment-build playground
8. **DCF** — the mechanics, WACC, terminal value, the four-step bridge, an interactive calculator + sensitivity heat map
9. **SOTP** — applied to Alibaba's six segments; the conglomerate-discount story
10. **Comparable companies** — BABA vs JD vs PDD vs AMZN vs TCEHY vs Meituan
11. **The Alibaba case** — segment deep-dives, quarterly cadence, macro overlay, stock chart, risk matrix, investment thesis, catalyst calendar
12. **Advanced topics** — how markets actually price stocks, reading the earnings call, deeper DCF math, triangulation, working capital, capital allocation, ESG/governance, geopolitics, the future of platforms, the analyst's daily routine
13. **Glossary** — 33 bilingual term definitions, searchable

**Interactivity — what actually moves:**

- **17 Chart.js charts** wired to live data (revenue/margin, income waterfall, EPS, balance sheet, cash flow, linkage diagram, ratios, DuPont, segments, segment EBITA, quarterly, quarterly segment, macro, stock chart, risk matrix, SOTP, comps)
- **Segment forecast playground** — 7 segment sliders (Taobao & Tmall, AIDC, Cloud Intelligence, Cainiao, Local Services, Digital Media, Others), each with per-segment growth-rate ceilings reflecting realistic bull-case envelopes (Cloud +80%, AIDC +60%, LSG/Cainiao +50%, mature segments +25%). Drag any slider — the FY26E vs FY25A bar chart, the total revenue number, the implied YoY %, and the "largest contributor" call-out all recompute live.
- **Interactive DCF calculator** — drag WACC, terminal growth, revenue-growth tilt, terminal margin. The forecast FCF stream and the implied equity value per ADR recompute live.
- **2-D sensitivity heat map** — every cell is the implied per-ADR value at that (WACC, g) pair. Color-graded.
- **Language toggle** — top right of every page. English ↔ 简体中文 switch, preserves scroll position.

---

## Running locally

No build step. No dependencies (other than a browser).

```bash
cd docs
python3 -m http.server 8000
# open http://localhost:8000
```

Or open `docs/index.html` directly in a browser — works offline since Chart.js loads from CDN with a fallback path.

---

## Rebuilding the Mandarin workbook

```bash
python3 build_mandarin_xlsx.py
```

Reads `JPM_Alibaba_Model.xlsx`, writes `阿里巴巴_股权研究模型_中文版.xlsx`. The script is idempotent — running it twice produces a byte-identical file. Translation glossary is in the script's top constants block; extending coverage is a matter of adding entries.

Requirements: `openpyxl` (only dependency).

```bash
pip install openpyxl
```

---

## Data sources

All financial data sourced from public filings and standard data services:

- **Company filings** — 20-F annual reports, 6-K quarterly filings (SEC EDGAR), HKEX disclosures (9988.HK)
- **Bloomberg / FactSet** — consensus estimates, multiples for comps
- **East Money / akshare / tushare** — Chinese-market context, A-share / H-share data
- **Public earnings calls** — management guidance, segment commentary, capex disclosures

No proprietary data, no NDAs touched, no privileged information. Everything reproducible from public sources.

---

## Design notes

- **Reading column.** 880px fixed-width single column. Long-form reading is a typographic problem; wider columns destroy line-length-to-leading ratios.
- **Dark sections.** Used sparingly for the "deep math" sections (ratios, DCF). Inverted text contrast tuned to WCAG AA+.
- **No frameworks.** No React, no Vue, no build pipeline. The entire site is HTML + CSS + ~1,500 lines of vanilla JS. Anyone can read the source and understand it in an afternoon.
- **Bilingual at parity.** Every English passage has a Mandarin counterpart in the same DOM, toggled via CSS class. No translation gaps, no machine output — every Chinese passage was either originally authored in Chinese or translated by hand against the model's glossary.

---

## What this is not

- **Not investment advice.** Educational use only. No recommendation implied.
- **Not a real research report.** It uses the *form* of a research report as a pedagogical scaffold. The actual numbers reflect a reasonable mid-2026-vintage view of Alibaba but are not a published JPM / Goldman / Morgan Stanley product.
- **Not exhaustive.** The model focuses on the segments that drive value (TT, Cloud, AIDC). Smaller line items are aggregated.

---

## License

Educational use only. All financial data sourced from public company filings, East Money / akshare / tushare, and Bloomberg. No investment recommendation implied. The code (HTML / CSS / JS / Python) is available for personal and educational use; for commercial reuse please open an issue.
