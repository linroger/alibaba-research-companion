# Alibaba Research Companion · 阿里巴巴股权研究伴侣

A bilingual (English / 中文), first-principles guide to investment banking, equity research, and the art of valuation — built around a complete, working financial model of Alibaba Group (BABA · 9988 HK).

**Live site:** https://linroger.github.io/alibaba-research-companion/

## What's in here

| File / folder | What it is |
|---|---|
| [`docs/`](docs/) | The static website (HTML / CSS / JS). GitHub Pages serves from this folder. |
| [`JPM_Alibaba_Model.xlsx`](JPM_Alibaba_Model.xlsx) | The original 23-sheet English financial model — 14 years of historical statements + 5-year forecast, DCF, SOTP, comparables, sensitivity, segment build. |
| [`阿里巴巴_股权研究模型_中文版.xlsx`](阿里巴巴_股权研究模型_中文版.xlsx) | Fully translated Simplified Chinese version of the model (sheet names, headers, labels, narrative). Numbers and formulas preserved; cross-sheet references rewired to the Chinese sheet names. |
| [`build_mandarin_xlsx.py`](build_mandarin_xlsx.py) | The Python script that produced the Chinese workbook from the English source. Re-runnable. |

## The website

A long-form, interactive walk through how investment banks actually do equity research, using Alibaba as the worked case study. Roughly 50,000 word-equivalents across both languages, 18 interactive Chart.js visualizations (all driven by real data from the underlying model), and an interactive DCF calculator that recomputes the price target live as you drag the sliders.

Sections:

1. **Foundations** — what investment banking is, the four classical functions, sell-side vs buy-side, what an analyst actually does
2. **The research report** — the seven-section template, the four artifacts behind every report, how to read a price target
3. **The three financial statements** — income statement, balance sheet, cash flow, line-by-line with the Alibaba print as the worked example
4. **The linkage** — how the statements snap together (and why a model fails when they don't reconcile)
5. **Ratios** — profitability, liquidity, leverage, efficiency; ROIC vs WACC
6. **DuPont decomposition** — the three levers of ROE, what each one tells you
7. **Forecasting** — top-down vs bottom-up, the four buckets of assumptions, an interactive segment-build playground
8. **DCF** — the mechanics, WACC, terminal value, the four-step bridge, an interactive calculator + sensitivity heat map
9. **SOTP** — applied to Alibaba's six segments; the conglomerate-discount story
10. **Comparable companies** — BABA vs JD vs PDD vs AMZN vs TCEHY vs Meituan
11. **The Alibaba case** — segment deep-dives, quarterly cadence, macro overlay, stock chart, risk matrix, investment thesis, catalyst calendar
12. **Advanced topics** — how markets actually price stocks, reading the earnings call, deeper DCF math, triangulation, working capital, capital allocation, ESG/governance, geopolitics, the future of platforms, the analyst's daily routine
13. **Glossary** — 33 bilingual term definitions

## Running locally

```bash
cd docs
python3 -m http.server 8000
# then open http://localhost:8000
```

## License

Educational use only. All financial data sourced from public company filings (20-F, 6-K), East Money / akshare / tushare, and Bloomberg. No investment recommendation implied.
