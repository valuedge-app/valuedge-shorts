#!/usr/bin/env python3
"""Builds seo/scripts/2026-12-23-good-pe-ratio.json (cue word indexes resolved from the beat text)."""
import json, re

SLUG = "2026-12-23-good-pe-ratio"
OUT = f"/home/claude/valuedge-shorts/seo/scripts/{SLUG}.json"

def pe(s):  # pronunciation respelling for Kokoro (P/E -> "P E", PEG -> "peg", S&P 500)
    s = s.replace("P/Es", "P Es").replace("P/E", "P E").replace("PEG", "peg")
    s = s.replace("S&P 500", "S and P five hundred")
    return s

B = []  # (scene, text, extra)
def beat(scene, text, chapter=None, step=None, say=None):
    b = {"scene": scene}
    if chapter: b["chapter"] = chapter
    if step: b["step"] = step
    b["text"] = text
    sp = say if say is not None else pe(text)
    if sp != text: b["say"] = sp
    B.append(b)

beat("hook", "Before you trust a low P/E, check this: Micron's is 6.9, Coca-Cola's is 27. Which is actually cheaper, and what could guessing cost you?",
     chapter="Micron at 6.9 vs Coca-Cola at 27",
     say="Before you trust a low P E, check this: Micron's is six point nine, Coca-Cola's is twenty-seven. Which is actually cheaper, and what could guessing cost you?")
beat("hook", "I pulled the numbers with valuedge dot app, the tool we make, and I'd start there. Here's how to judge a P/E, in six steps.")
beat("answer", "The short answer: there's no single good P/E ratio. It only means something next to the right comparison.", chapter="The short answer")
beat("answer", "FactSet puts the S&P 500's trailing P/E at twenty-two point six, near its ten-year average of twenty-three point seven.")
beat("answer", "So compare a stock with its sector, its forward earnings and its growth, and check that profits aren't at a peak. ValuEdge puts those numbers side by side, with dates.")

beat("formula", "Step one. Know what the number measures. P/E is the share price divided by earnings per share over the last twelve months.",
     chapter="Step 1: Know what the P/E ratio measures", step=1)
beat("formula", "Coca-Cola closed at ninety-three dollars and twenty-eight cents on December twenty-second. Its last four quarters of earnings add up to three dollars and forty cents a share.")
beat("formula", "Ninety-three twenty-eight divided by three forty is twenty-seven point four. You pay about twenty-seven dollars for each dollar of yearly profit.")

beat("market", "Step two. Compare it with the market.", chapter="Step 2: Compare it with the market", step=2)
beat("market", "FactSet's December eighteenth report puts the S&P 500 at twenty-two point six times trailing earnings. Its ten-year average is twenty-three point seven.")
beat("market", "On expected earnings for the next twelve months, the index is at sixteen point nine, below its ten-year average of nineteen point one.")
beat("market", "So Coca-Cola, at twenty-seven, costs more than the average stock, and Micron, under seven, costs far less. That still doesn't tell you which is the better deal.")

beat("sector", "Step three. Compare it with companies in the same sector, because sectors trade at very different P/Es.",
     chapter="Step 3: Compare it with its sector", step=3)
beat("sector", "Divide each price by analysts' twenty twenty-seven earnings estimate. JPMorgan comes out at twelve, under FactSet's fourteen for financials.")
beat("sector", "Exxon is at thirteen, a little above energy's eleven point six. Coca-Cola is at twenty-six point five, above twenty-two point six for consumer staples.")
beat("sector", "So Coca-Cola carries a premium even inside its own sector. Whether it has earned that premium depends on the next three steps.")

beat("cta", "You don't need a spreadsheet for this. Connect ValuEdge to ChatGPT or Claude, and ask for any stock's P/E, its earnings estimates and its peers, with the data date.")
beat("cta", "The free plan includes three shared research uses every seven days. The link is in the description.")

beat("forward", "Step four. Check the trailing P/E against the forward one.", chapter="Step 4: Check trailing vs forward P/E", step=4)
beat("forward", "Nvidia closed at one hundred thirty-four ninety-three. On its last four quarters of earnings, that's fourteen point four times.")
beat("forward", "On analysts' estimate for the fiscal year ending January twenty twenty-seven, it's fourteen. On the year after, it's eight point two.")
beat("forward", "A forward P/E that low holds only if earnings really grow that fast. Estimates can miss in either direction.")

beat("peak", "Step five. Watch for peak earnings. This is where Micron's low P/E comes from.", chapter="Step 5: Watch for peak earnings", step=5)
beat("peak", "Micron earned seventy cents a share in fiscal twenty twenty-four, seven fifty-nine in twenty twenty-five, and seventy-four thirty-three in twenty twenty-six. That's more than a hundredfold.")
beat("peak", "Analysts expect about two hundred seven dollars a share in fiscal twenty twenty-eight, then less, one ninety-one, the year after.")
beat("peak", "When profits jump like that, a low P/E can mean the market expects them to fall. Six point nine is cheap only if those earnings last.")

beat("peg", "Step six. Weigh the P/E against growth. The PEG ratio divides the P/E by the expected yearly growth rate of earnings.",
     chapter="Step 6: Weigh the P/E against growth", step=6)
beat("peg", "Coca-Cola's estimates grow about five percent from this fiscal year to the next, so its PEG is about five point two. Microsoft's grow twenty percent, for a PEG near one point two.")
beat("peg", "Nvidia's grow about seventy percent, for a PEG of zero point two. Schwab notes that many investors treat a PEG of one as fairly valued.")
beat("peg", "But the growth rate you pick changes the answer a lot. Micron's fast growth sits on top of a possible peak.")

beat("end", "To check the P/E, estimates and peers for your own stocks, connect ValuEdge to your AI assistant. The link is in the description.",
     chapter="Check your own stocks")
beat("end", "This is research, not advice. A P/E describes today's price, not tomorrow's.")

# ---- cue helper: [beat index within scene, word index] for the first word that starts with `w`
def cue(scene, k, w, nth=1):
    sb = [b for b in B if b["scene"] == scene][k]
    ws = sb["text"].split(); seen = 0
    for i, x in enumerate(ws):
        if re.sub(r"[^a-z0-9.$%'-]", "", x.lower()).startswith(w.lower()):
            seen += 1
            if seen == nth: return [k, i]
    raise SystemExit(f"cue not found: {scene} beat {k} word {w!r} in {sb['text']!r}")

SRC_PRICE = "ValuEdge market data (closes of 22 Dec 2026) and financial statements, retrieved 23 Dec 2026"
scenes = {
 "hook": {"type": "hook", "title": "6.9 or 27: which P/E is cheaper?",
   "rows": [
     {"label": "Micron (MU), trailing P/E", "value": "6.9"},
     {"label": "Coca-Cola (KO), trailing P/E", "value": "27.4"},
     {"label": "Micron EPS, fiscal 2024 to 2026", "value": "$0.70 to $74.33", "cls": "warn", "mark_at": cue("hook", 0, "guessing")}],
   "note": "Trailing 12-month P/E at the 22 Dec 2026 close. Data from valuedge.app."},
 "answer": {"type": "answer", "kicker": "The short answer", "rail_title": "What is a good P/E ratio?",
   "text": "No fixed number. A P/E only means something next to a comparison.",
   "items": [
     {"text": "No single good P/E: compare it", "at": cue("answer", 0, "there's")},
     {"text": "S&P 500 trailing P/E 22.6, 10-year average 23.7", "at": cue("answer", 1, "trailing")},
     {"text": "Check sector, forward earnings, growth, peak profits", "at": cue("answer", 2, "sector")},
     {"text": "Dated numbers side by side: valuedge.app", "at": cue("answer", 2, "valuedge")}]},
 "formula": {"type": "prompt", "kicker": "Step 1 of 6", "title": "Price divided by earnings",
   "prompt": "What is Coca-Cola's P/E ratio? Show the price, the last four quarters of EPS and the dates.",
   "result_label": "The Coca-Cola Company (KO), close of 22 Dec 2026",
   "rows": [
     {"label": "Share price", "value": "$93.28", "at": cue("formula", 1, "closed")},
     {"label": "EPS, last 4 quarters", "value": "$3.40", "note": "Q4 2025 to Q3 2026", "at": cue("formula", 1, "four")},
     {"label": "P/E = $93.28 / $3.40", "value": "27.4", "at": cue("formula", 2, "twenty-seven"), "mark_at": cue("formula", 2, "you")}],
   "source": "ValuEdge Financial Data connector: close of 22 Dec 2026 and quarterly EPS (0.53 + 0.91 + 1.03 + 0.93), retrieved 23 Dec 2026. Matches ValuEdge's own P/E of 27.4."},
 "market": {"type": "bars", "kicker": "Step 2 of 6", "title": "The S&P 500 as a yardstick", "compact": True,
   "bars": [
     {"label": "S&P 500, trailing P/E", "value": 22.6, "display": "22.6", "at": cue("market", 1, "twenty-two")},
     {"label": "Its 10-year average", "value": 23.7, "display": "23.7", "at": cue("market", 1, "ten-year")},
     {"label": "S&P 500, forward P/E", "value": 16.9, "display": "16.9", "cls": "hl", "at": cue("market", 2, "sixteen"), "mark_at": cue("market", 2, "below")},
     {"label": "Its 10-year average", "value": 19.1, "display": "19.1", "at": cue("market", 2, "nineteen")},
     {"label": "Coca-Cola, trailing", "value": 27.44, "display": "27.4", "at": cue("market", 3, "coca-cola")},
     {"label": "Micron, trailing", "value": 6.89, "display": "6.9", "at": cue("market", 3, "micron")}],
   "ch": 520,
   "aside": {"value": "16.9", "label": "S&P 500 forward P/E, under its 10-year average", "at": cue("market", 2, "below")},
   "source": "FactSet Earnings Insight, 18 Dec 2026 (S&P 500). Coca-Cola and Micron: ValuEdge, closes of 22 Dec 2026 over the last four quarters of EPS."},
 "sector": {"type": "prompt", "kicker": "Step 3 of 6", "title": "Same sector, same yardstick",
   "prompt": "Compare JPMorgan, Exxon Mobil and Coca-Cola on price divided by next year's EPS estimate, with the date.",
   "result_label": "Price / 2027 EPS estimate, vs the sector's forward P/E",
   "rows": [
     {"label": "JPMorgan (JPM)", "value": "12.0", "note": "Financials 14.0", "at": cue("sector", 1, "jpmorgan")},
     {"label": "Exxon Mobil (XOM)", "value": "13.0", "note": "Energy 11.6", "at": cue("sector", 2, "exxon")},
     {"label": "Coca-Cola (KO)", "value": "26.5", "note": "Consumer staples 22.6", "at": cue("sector", 2, "coca-cola"), "mark_at": cue("sector", 3, "premium")}],
   "source": "ValuEdge closes of 22 Dec 2026 and 2027 consensus EPS (compare_stocks, forward consensus), retrieved 23 Dec 2026. Sector forward 12-month P/E: FactSet Earnings Insight, 18 Dec 2026."},
 "cta": {"type": "cta", "kicker": "Try it on any stock", "title": "Skip the spreadsheet",
   "steps": [
     {"text": "Connect ValuEdge to ChatGPT or Claude", "at": cue("cta", 0, "connect")},
     {"text": "Ask for the P/E, estimates and peers", "at": cue("cta", 0, "ask")},
     {"text": "Check the data date", "small": "Free plan: 3 shared research uses per 7 days", "at": cue("cta", 1, "free")}],
   "url": "valuedge.app/connect", "url_label": "Connect your AI assistant",
   "note": "Link in the description: valuedge.app/connect. Free plan $0. Checked 23 Dec 2026.",
   "box_at": cue("cta", 1, "link")},
 "forward": {"type": "bars", "kicker": "Step 4 of 6", "title": "Nvidia: trailing vs forward", "compact": True,
   "bars": [
     {"label": "Trailing, last 4 quarters", "value": 14.43, "display": "14.4", "at": cue("forward", 1, "fourteen")},
     {"label": "Fiscal year to Jan 2027, estimate", "value": 14.0, "display": "14.0", "at": cue("forward", 2, "fourteen")},
     {"label": "Fiscal year to Jan 2028, estimate", "value": 8.21, "display": "8.2", "cls": "hl", "at": cue("forward", 2, "eight"), "mark_at": cue("forward", 3, "holds")}],
   "formula": "$134.93 / EPS of $9.35, $9.64 and $16.43", "formula_at": cue("forward", 1, "nvidia"),
   "ch": 520,
   "aside": {"value": "8.2", "label": "P/E on the fiscal 2028 estimate, if it is met", "at": cue("forward", 3, "holds")},
   "source": "ValuEdge: Nvidia close of 22 Dec 2026, last four quarters of EPS and consensus EPS estimates, retrieved 23 Dec 2026."},
 "peak": {"type": "bars", "kicker": "Step 5 of 6", "title": "Micron: earnings per share", "compact": True,
   "bars": [
     {"label": "Fiscal 2024", "value": 0.70, "display": "$0.70", "at": cue("peak", 1, "seventy")},
     {"label": "Fiscal 2025", "value": 7.59, "display": "$7.59", "at": cue("peak", 1, "seven", 2)},
     {"label": "Fiscal 2026", "value": 74.33, "display": "$74.33", "at": cue("peak", 1, "seventy-four")},
     {"label": "Fiscal 2027, estimate", "value": 179.45, "display": "$179.45", "at": cue("peak", 2, "analysts")},
     {"label": "Fiscal 2028, estimate", "value": 207.65, "display": "$207.65", "at": cue("peak", 2, "two")},
     {"label": "Fiscal 2029, estimate", "value": 191.13, "display": "$191.13", "cls": "warn", "at": cue("peak", 2, "less"), "mark_at": cue("peak", 3, "fall")}],
   "formula": "Trailing P/E 6.9 on EPS of $112.29 (last 4 quarters)", "formula_at": cue("peak", 3, "six"),
   "ch": 520,
   "aside": {"value": "106x", "label": "EPS growth from fiscal 2024 to fiscal 2026", "at": cue("peak", 1, "hundredfold")},
   "source": "ValuEdge financial statements (diluted EPS, fiscal years to Aug/Sep) and consensus EPS estimates, retrieved 23 Dec 2026; close of 22 Dec 2026."},
 "peg": {"type": "prompt", "kicker": "Step 6 of 6", "title": "P/E against growth: the PEG",
   "prompt": "Show the P/E, the estimated EPS growth from this fiscal year to the next, and the PEG for Coca-Cola, Microsoft and Nvidia.",
   "result_label": "PEG = trailing P/E / estimated EPS growth (%)",
   "rows": [
     {"label": "Coca-Cola (KO)", "value": "5.2", "note": "P/E 27.4, growth 5.3%", "at": cue("peg", 1, "coca-cola")},
     {"label": "Microsoft (MSFT)", "value": "1.2", "note": "P/E 23.9, growth 20.0%", "at": cue("peg", 1, "microsoft's")},
     {"label": "Nvidia (NVDA)", "value": "0.2", "note": "P/E 14.4, growth 70.5%", "at": cue("peg", 2, "nvidia's"), "mark_at": cue("peg", 3, "growth")}],
   "source": "ValuEdge closes of 22 Dec 2026, last four quarters of EPS and consensus EPS (KO 2026 to 2027, MSFT FY2027 to FY2028, NVDA FY2027 to FY2028), retrieved 23 Dec 2026. PEG of 1 as fair value: Charles Schwab, 3 Jun 2026."},
 "end": {"type": "end", "line": "Judge a P/E against the right yardstick.", "url": "valuedge.app/connect",
   "fine": "Research only. Not financial advice. Estimates can be wrong."},
}

desc = """What is a good P/E ratio (PE ratio) for stocks? The P/E ratio explained in 6 checks with real, dated data from ValuEdge (valuedge.app).
Check any stock's P/E, estimates and peers in ChatGPT or Claude: {LINK}

Chapters
{CHAPTERS}

The six checks
1. Know what it measures: P/E = share price / earnings per share over the last 12 months.
2. Compare it with the market (the S&P 500's P/E and its 10-year average).
3. Compare it with companies in the same sector.
4. Check the trailing P/E against the forward P/E (price / expected EPS).
5. Watch for peak earnings: a low P/E after a big profit jump can mean the market expects profits to fall.
6. Weigh the P/E against growth with the PEG ratio (P/E / expected EPS growth in %).

Prompts used
"What is Coca-Cola's P/E ratio? Show the price, the last four quarters of EPS and the dates."
"Compare JPMorgan, Exxon Mobil and Coca-Cola on price divided by next year's EPS estimate, with the date."
"Show the P/E, the estimated EPS growth from this fiscal year to the next, and the PEG for Coca-Cola, Microsoft and Nvidia."

Data shown (ValuEdge, closes of 22 Dec 2026, retrieved 23 Dec 2026)
Coca-Cola (KO): $93.28 / $3.40 EPS over the last four quarters = P/E 27.4. On the 2027 EPS estimate: 26.5.
Micron (MU): P/E 6.9 ($773.92 / $112.29). Diluted EPS $0.70 (fiscal 2024), $7.59 (2025), $74.33 (2026). Estimates: $179.45 (2027), $207.65 (2028), $191.13 (2029).
Nvidia (NVDA): P/E 14.4 ($134.93 / $9.35). On estimates for the fiscal years to Jan 2027 and Jan 2028: 14.0 and 8.2.
JPMorgan (JPM) 12.0 and Exxon Mobil (XOM) 13.0 on 2027 EPS estimates.
PEG (trailing P/E / estimated EPS growth from this fiscal year to the next): Coca-Cola 5.2 (5.3% growth), Microsoft 1.2 (P/E 23.9, 20.0%), Nvidia 0.2 (70.5%).
S&P 500 (FactSet, 18 Dec 2026): trailing P/E 22.6 (10-year average 23.7); forward 12-month P/E 16.9 (10-year average 19.1). Sector forward P/E: Consumer Staples 22.6, Financials 14.0, Energy 11.6.

Plans checked on valuedge.app/pricing (page as served 22 Dec 2026): Free $0 with 3 shared research uses per 7 days.

Sources
FactSet Earnings Insight, 18 Dec 2026: https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf
Charles Schwab, What is the PEG ratio: https://www.schwab.com/learn/story/what-is-peg-ratio-basics-formula-and-risks
Connect ValuEdge to an AI assistant: https://valuedge.app/connect

Disclosure: ValuEdge makes this video and the tool shown. Not financial advice. Nothing here is a recommendation to buy or sell any security. Analyst estimates can be wrong, and a P/E describes the current price, not future returns.

#PERatio #StockValuation #Investing"""

facts = [
 {"claim": "Closes on 22 Dec 2026: KO 93.28, MU 773.92, NVDA 134.93, MSFT 458.91, JPM 307.50, XOM 158.67.",
  "sources": ["ValuEdge Financial Data get_historical_stock_prices 1M (MU, JPM, XOM, NVDA), retrieved 2026-12-23T03:12:36-52Z",
              "ValuEdge Financial Data get_stock_quotes (KO 93.28, MSFT 458.91, tradingDate 2026-12-22, status quote), retrieved 2026-12-23T03:12:09Z",
              "seo/data/pe-ratio-2026-12-23-inputs.json"], "checked": "2026-12-23"},
 {"claim": "Last-four-quarter basic EPS: KO 3.40 (0.53+0.91+1.03+0.93), MU 112.29 (12.25+25.04+33.36+41.64), NVDA 9.35 (1.77+2.40+2.47+2.71), MSFT 19.20 (5.18+4.28+4.81+4.93). Trailing P/E at 22 Dec close: KO 27.44, MU 6.89, NVDA 14.43, MSFT 23.90. Recomputing ValuEdge's snapshot P/E (KO 27.4353, MU 6.8921, NVDA 15.1273 at $141.44, MSFT 23.7990 at $456.94) with these sums matches to 4 decimals.",
  "sources": ["ValuEdge Financial Data get_company_financials quarterly KO/MU/NVDA/MSFT with multiples, retrieved 2026-12-23T03:12:16-23Z",
              "seo/data/pe-ratio-2026-12-23.json (rebuilt by seo/data/pe-ratio-2026-12-23.py)"], "checked": "2026-12-23"},
 {"claim": "Consensus EPS (FMP via ValuEdge, period_selection_as_of 2026-12-23): KO 3.34443 (2026), 3.52066 (2027); JPM 25.59506 (2027); XOM 12.22612 (2027); MSFT 20.08491 (FY Jun 2027), 24.10838 (FY Jun 2028); NVDA 9.63789 (FY Jan 2027), 16.43405 (FY Jan 2028); MU 179.44556 (FY Sep 2027), 207.64867 (FY 2028), 191.13498 (FY 2029). Price / 2027 EPS: JPM 12.01, XOM 12.98, KO 26.50. NVDA on estimates: 14.00 and 8.21.",
  "sources": ["ValuEdge Investing Research compare_stocks JPM,MSFT,XOM,KO,NVDA,MU include forward_consensus, retrieved 2026-12-23T03:10:49Z",
              "seo/data/pe-ratio-2026-12-23.json"], "checked": "2026-12-23"},
 {"claim": "Micron diluted EPS: FY2024 0.70, FY2025 7.59, FY2026 74.33 (74.33/0.70 = 106.2x).",
  "sources": ["ValuEdge Financial Data compare_company_financials annual, retrieved 2026-12-23T03:10:57Z"], "checked": "2026-12-23"},
 {"claim": "PEG = trailing P/E / estimated EPS growth (%) from the current fiscal year to the next: KO 27.44/5.27 = 5.21; MSFT 23.90/20.03 = 1.19; NVDA 14.43/70.51 = 0.20.",
  "sources": ["seo/data/pe-ratio-2026-12-23.json (from the ValuEdge inputs above)"], "checked": "2026-12-23"},
 {"claim": "FactSet 18 Dec 2026: S&P 500 forward 12-month P/E 16.9 (5-yr avg 19.7, 10-yr avg 19.1); trailing 12-month P/E 22.6 (5-yr 24.4, 10-yr 23.7). Sector forward P/E: Consumer Discretionary 24.2, Consumer Staples 22.6, Energy 11.6, Financials 14.0.",
  "sources": ["https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826.pdf (WebFetch 2026-12-23, stored copy 2026-12-22 05:56 UTC)"], "checked": "2026-12-23"},
 {"claim": "PEG = (Price/EPS) / annual EPS growth rate; many consider a PEG of 1 fairly valued; the growth rate chosen can make a dramatic difference; forward estimates can be overly optimistic or pessimistic.",
  "sources": ["https://www.schwab.com/learn/story/what-is-peg-ratio-basics-formula-and-risks (3 Jun 2026, WebFetch 2026-12-23)"], "checked": "2026-12-23"},
 {"claim": "A low P/E typically means investors expect slow or little growth (used for: a low P/E after a profit jump can mean the market expects profits to fall).",
  "sources": ["https://www.fidelity.com/learning-center/trading-investing/pe-ratio (WebFetch 2026-12-23, stored copy)"], "checked": "2026-12-23"},
 {"claim": "ValuEdge Free plan $0 with shared stock research 3 uses per 7 days; /connect: read-only MCP connector for ChatGPT, Claude and others; valuation, fundamentals and comparisons need ValuEdge sign-in and usage limits apply.",
  "sources": ["https://valuedge.app/pricing (WebFetch 2026-12-23, stored copy 2026-12-22 10:38 UTC)", "https://valuedge.app/connect (WebFetch 2026-12-23)"], "checked": "2026-12-23"},
]

research = {
 "volumes": "NOT AVAILABLE - Ahrefs keywords-explorer-overview returned 'Insufficient plan' (HTTP 400) on 2026-12-23",
 "autocomplete": "NOT AVAILABLE this run - suggestqueries.google.com WebFetch returned PROVENANCE_REQUIRED (unattended run). The three `queries` are phrasings seen in SERP titles.",
 "demand_evidence_serp_2026-12-23": {
  "'what is a good P/E ratio for a stock'": ["fidelity.com learning center: P/E ratio", "smartasset.com: What is a good P/E ratio (updated 21 Sep 2026)", "stash.com, brokerchooser.com, tikr.com, ig.com: 'What is a good P/E ratio' pages", "nasdaq.com, investing.com, time.com, money.com, sofi.com, consumeraffairs.com, finimize.com: P/E explainers"],
  "'P/E ratio explained what is a good PE ratio video'": ["seekingalpha.com: What Is A Good P/E Ratio? Yes, It Still Matters (Video)", "Khan Academy P/E videos, ryanoconnellfinance.com P/E video, bbae.com P/E video explainer, advisorperspectives.com (F.A.S.T. Graphs) P/E commentaries"],
  "'PEG ratio explained what is a good PEG ratio'": ["schwab.com, wikipedia, investing.com, stockanalysis.com, aaii.com, wallstreetprep.com, smartasset.com"]
 },
 "why_this_topic": "Evergreen valuation-metric query with one of the deepest SERPs in the cluster (brokers, Fidelity, SmartAsset, Nasdaq) plus several competing videos. ValuEdge's connectors return price, quarterly EPS, consensus estimates and P/E, so the CTA (connect to ChatGPT/Claude and compare P/Es) follows directly. Logged as a good later candidate in the 2026-12-22 entry.",
 "serp_gap": "Top pages say 'it depends' and give an unsourced 20-25 market range (SmartAsset), hypothetical examples (Fidelity's XYZ) or stale tickers (SmartAsset's March 2026 list, Fidelity's January 2025 sector averages). None shows one dated set of real P/Es checked six ways: formula traced from four quarters of EPS, market and sector yardsticks from FactSet's 18 Dec 2026 report, trailing vs forward, a cyclical peak (Micron EPS up 106x) and PEG.",
 "cannibalization": "No library entry targets P/E or PEG. Closest: 2026-12-08 'how to find undervalued stocks' (screening intent) and 2026-12-21 'how to calculate intrinsic value of a stock' (DCF intent). Ticker fair-value intent is left to the Valuation Lab. Shorts: 2026-12-21 'Right About Radio' mentions RCA at 70 times earnings (historical story); not reused.",
 "candidates_scored": [
  "what is a good P/E ratio (chosen: deepest SERP, video competition shows video demand, all numbers from connector data, no overlap)",
  "PEG ratio explained (narrower; folded in as step 6)",
  "free cash flow yield (decent SERP: fool.com, CFI, wallstreetprep; later candidate)",
  "stock market MCP server (valuedge.app/blog/stock-market-mcp already targets it on the web)",
  "reverse DCF (narrow; would follow the 21 Dec DCF video)"
 ],
 "competitor_urls": ["https://smartasset.com/investing/what-is-a-good-pe-ratio", "https://www.fidelity.com/learning-center/trading-investing/pe-ratio",
                     "https://www.stash.com/learn/what-is-a-good-pe-ratio", "https://seekingalpha.com/article/4428271-what-is-a-good-pe-ratio-yes-it-still-matters-video"]
}

S = {
 "slug": SLUG,
 "title": "What Is a Good P/E Ratio? 6 Checks on Real Stocks",
 "primary_keyword": "what is a good pe ratio",
 "secondary_keywords": ["pe ratio explained", "good pe ratio for stocks", "trailing vs forward pe", "peg ratio", "s&p 500 pe ratio"],
 "queries": ["what is a good pe ratio", "pe ratio explained", "good pe ratio for stocks"],
 "intent": "informational / definition and how to judge a valuation metric, with tool sub-intent (check P/E, estimates and peers in ChatGPT or Claude)",
 "cluster": "Valuation",
 "destination": "https://valuedge.app/connect",
 "destination_label": "ValuEdge 'Connect your AI assistant' page (checked 23 Dec 2026)",
 "look": "ledger", "voice": "af_heart", "speed": 1.0, "steps": 6, "lead_s": 0.9, "thumbnail_s": 0.4,
 "thumb": {"words": "Cheap or peak?", "figure": "6.9", "figure_note": "Micron's P/E", "tag": "22 Dec 2026", "tone": "warn"},
 "scenes": scenes, "beats": B, "description": desc, "facts": facts, "research": research,
}
json.dump(S, open(OUT, "w"), indent=1, ensure_ascii=False)
wc = sum(len(b["text"].split()) for b in B)
ans = sum(len(b["text"].split()) for b in B if b["scene"] == "answer")
print("written", OUT, "spoken words", wc, "answer words", ans, "beats", len(B))
