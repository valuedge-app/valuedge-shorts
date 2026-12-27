"""Builds seo/scripts/2026-12-27-free-cash-flow-yield.json; cue indices are found from the beat text, not typed."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "2026-12-27-free-cash-flow-yield"

B = []  # beats: (scene, text, extra)


def beat(scene, text, **kw):
    B.append(dict(scene=scene, text=text, **kw))


beat("hook", "Before you call a stock cheap, check this: Verizon's free cash flow yield is 10.5%, Alphabet's is 0.6%. What could misreading that gap cost you?",
     chapter="Verizon at 10.5% vs Alphabet at 0.6%",
     say="Before you call a stock cheap, check this: Verizon's free cash flow yield is ten point five percent, Alphabet's is zero point six percent. What could misreading that gap cost you?")
beat("hook", "I pulled the numbers with valuedge dot app, the tool we make, and I'd start there.")
beat("answer", "The short answer: free cash flow yield is a company's free cash flow over the last year, divided by its market value.", chapter="The short answer")
beat("answer", "Free cash flow is operating cash flow minus capital spending. The yield tells you how much cash the business made for each dollar the stock costs.")
beat("answer", "There's no single good number, so compare it with earnings, peers and past years, using dated data from a tool like ValuEdge.")
beat("formula", "Step one. Find the free cash flow. Take the cash a company brings in from its operations and subtract its capital spending.", chapter="Step 1: Find the free cash flow", step=1)
beat("formula", "Over its last four reported quarters, Coca-Cola brought in sixteen point two billion dollars from operations. It spent one point nine five billion on capital projects.")
beat("formula", "That leaves fourteen point three billion dollars of free cash flow.")
beat("divide", "Step two. Divide it by what the whole company costs today.", chapter="Step 2: Divide by the market value", step=2)
beat("divide", "Coca-Cola has four point three one billion shares. At the December twenty-fourth close of ninety-four dollars and seven cents, that's a market value of about four hundred six billion dollars.")
beat("divide", "Fourteen point three divided by four hundred six is three point five percent. ValuEdge's price to free cash flow ratio, twenty-eight point three, is the same number turned upside down.")
beat("window", "Step three. Check which twelve months the number uses.", chapter="Step 3: Check which twelve months it uses", step=3)
beat("window", "On calendar twenty twenty-five alone, Coca-Cola's free cash flow was five point three billion, so the yield drops to one point three percent.")
beat("window", "One quarter explains most of the gap. In early twenty twenty-five, Coca-Cola made a six point one billion dollar payment tied to its purchase of fairlife, and free cash flow for that quarter was minus five point five billion.")
beat("window", "So look at the quarters behind a yield before you trust it. One payment like that can make a steady business look expensive.")
beat("cta", "You don't need a spreadsheet for this. Connect ValuEdge to ChatGPT or Claude, and ask for any company's cash flows and valuation ratios, with the dates.")
beat("cta", "The free plan includes three shared research uses every seven days. The link is in the description.")
beat("earnings", "Step four. Compare it with the earnings yield. That's earnings divided by price, the P/E ratio turned upside down.", chapter="Step 4: Compare it with the earnings yield", step=4,
     say="Step four. Compare it with the earnings yield. That's earnings divided by price, the P E ratio turned upside down.")
beat("earnings", "Coca-Cola's two numbers are close: three point six percent on earnings, three point five on cash. Its profits are turning into cash.")
beat("earnings", "Alphabet's earnings yield is six point six percent, but its free cash flow yield is only zero point six.")
beat("earnings", "Pfizer goes the other way: two point six percent on earnings, seven point seven on cash. When the two disagree, find out why before you trust either one.")
beat("peers", "Step five. Line it up against other companies.", chapter="Step 5: Compare it across companies", step=5)
beat("peers", "Verizon is at ten point five percent, Pfizer at seven point seven and Exxon at six point six.")
beat("peers", "Nvidia is at four point four, Coca-Cola three point five, Microsoft one point seven and Alphabet zero point six.")
beat("peers", "A high yield is cheap only if the cash keeps coming. Check that free cash flow holds up over several years, and how much debt sits behind it.")
beat("capex", "Step six. Look at what the capital spending is for, because it decides how much cash is left over.", chapter="Step 6: Check what the spending buys", step=6)
beat("capex", "Microsoft's operating cash flow roughly doubled from fiscal twenty twenty-three to fiscal twenty twenty-six, to one hundred eighty-three billion dollars.")
beat("capex", "Its capital spending grew about four times, to one hundred sixteen billion, so free cash flow rose only from fifty-nine point five to sixty-seven billion.")
beat("capex", "Alphabet spent fifty-one point four billion in its September quarter, more than the forty-two point three billion its operations brought in. A low yield there reflects heavy spending, and whether that spending pays off is the question to ask.")
beat("end", "To check the free cash flow yield, earnings yield and cash flows of your own stocks, connect ValuEdge to your AI assistant. The link is in the description.", chapter="Check your own stocks")
beat("end", "This is research, not advice. A yield describes the past year's cash, not next year's.")


def at(scene, k, word, nth=0):
    """[beat index within scene, word index] of `word` (prefix match on the bare word) in the k-th beat of `scene`."""
    bs = [b for b in B if b["scene"] == scene]
    ws = bs[k]["text"].split()
    hits = [i for i, w in enumerate(ws) if re.sub(r"[^\w%.$'-]", "", w).lower().rstrip(".,").startswith(word.lower())]
    if len(hits) <= nth: raise SystemExit(f"cue word {word!r} not in {scene} beat {k}: {bs[k]['text']}")
    return [k, hits[nth]]


SRC_SNAP = ("ValuEdge Financial Data connector snapshot ratios (price to free cash flow, P/E) on the last four reported quarters "
            "at the 24 Dec 2026 close, retrieved 27 Dec 2026. Yield = 1 / ratio.")
scenes = {
    "hook": {"type": "hook", "title": "10.5% or 0.6%: which yield is cheap?",
             "rows": [{"label": "Verizon (VZ), free cash flow yield", "value": "10.5%"},
                      {"label": "Alphabet (GOOGL), free cash flow yield", "value": "0.6%"},
                      {"label": "Alphabet, capital spending, last 4 quarters", "value": "$159.8B", "cls": "warn", "mark_at": at("hook", 0, "what")}],
             "note": "Last four reported quarters, prices of the 24 Dec 2026 close. Data from valuedge.app."},
    "answer": {"type": "answer", "kicker": "The short answer", "rail_title": "What is free cash flow yield?",
               "text": "Free cash flow over the last year, divided by market value.",
               "items": [{"text": "Yield = free cash flow / market value", "at": at("answer", 0, "divided")},
                         {"text": "Free cash flow = operating cash flow minus capital spending", "at": at("answer", 1, "minus")},
                         {"text": "No single good number: compare earnings, peers, past years", "at": at("answer", 2, "compare")},
                         {"text": "Dated numbers side by side: valuedge.app", "at": at("answer", 2, "dated")}]},
    "formula": {"type": "prompt", "kicker": "Step 1 of 6", "title": "Cash in, minus capital spending",
                "prompt": "Show Coca-Cola's operating cash flow, capital spending and free cash flow for the last four quarters, with the dates.",
                "result_label": "The Coca-Cola Company (KO), 4 quarters to 2 Oct 2026",
                "rows": [{"label": "Operating cash flow", "value": "$16.23B", "note": "Q4 2025 to Q3 2026", "at": at("formula", 1, "sixteen")},
                         {"label": "Capital spending", "value": "-$1.95B", "at": at("formula", 1, "spent")},
                         {"label": "Free cash flow", "value": "$14.28B", "at": at("formula", 2, "leaves"), "mark_at": at("formula", 2, "fourteen")}],
                "source": "ValuEdge Financial Data connector: Coca-Cola quarterly cash flows, quarters ended 31 Dec 2025 to 2 Oct 2026, retrieved 27 Dec 2026 (3.756 + 2.021 + 5.522 + 4.928 minus 0.882 + 0.266 + 0.418 + 0.379)."},
    "divide": {"type": "prompt", "kicker": "Step 2 of 6", "title": "Divide by the market value",
               "prompt": "What is Coca-Cola's free cash flow yield? Show the shares, the price, the market value and the date.",
               "result_label": "Coca-Cola (KO), close of 24 Dec 2026",
               "rows": [{"label": "Shares outstanding", "value": "4.314B", "at": at("divide", 1, "four")},
                        {"label": "Share price", "value": "$94.07", "at": at("divide", 1, "ninety-four")},
                        {"label": "Market value", "value": "$405.8B", "at": at("divide", 1, "market")},
                        {"label": "Yield = $14.28B / $405.8B", "value": "3.5%", "note": "Price to FCF 28.3", "at": at("divide", 2, "three"), "mark_at": at("divide", 2, "percent")}],
               "source": "ValuEdge: KO close of 24 Dec 2026 (get_stock_quotes), shares outstanding and free cash flow per share $3.31 (get_stock_fundamentals), price to FCF 28.3, retrieved 27 Dec 2026."},
    "window": {"type": "prompt", "kicker": "Step 3 of 6", "title": "Which twelve months?",
               "prompt": "Show Coca-Cola's free cash flow yield on calendar 2025 and on the last four quarters, and flag any unusual quarter.",
               "result_label": "Coca-Cola (KO), market value $405.8B",
               "rows": [{"label": "Last 4 quarters, FCF $14.28B", "value": "3.5%", "at": at("window", 0, "twelve")},
                        {"label": "Calendar 2025, FCF $5.30B", "value": "1.3%", "cls": "warn", "at": at("window", 1, "five")},
                        {"label": "Quarter to 28 Mar 2025, FCF", "value": "-$5.5B", "note": "after a $6.1B fairlife payment", "at": at("window", 2, "minus"), "mark_at": at("window", 2, "six")}],
               "source": "ValuEdge Financial Data connector (annual 2025 and quarterly cash flows), retrieved 27 Dec 2026. fairlife payment: Coca-Cola first-quarter 2025 earnings release, SEC filing, 29 Apr 2025."},
    "cta": {"type": "cta", "kicker": "Try it on any stock", "title": "Skip the spreadsheet",
            "steps": [{"text": "Connect ValuEdge to ChatGPT or Claude", "at": at("cta", 0, "connect")},
                      {"text": "Ask for cash flows and valuation ratios", "at": at("cta", 0, "ask")},
                      {"text": "Check the data date", "small": "Free plan: 3 shared research uses per 7 days", "at": at("cta", 1, "free")}],
            "url": "valuedge.app/connect", "url_label": "Connect your AI assistant",
            "note": "Link in the description: valuedge.app/connect. Free plan $0. Checked 27 Dec 2026.", "box_at": at("cta", 1, "link")},
    "earnings": {"type": "bars", "kicker": "Step 4 of 6", "title": "Earnings yield vs cash yield", "compact": True,
                 "bars": [{"label": "Coca-Cola, on earnings", "value": 3.61, "display": "3.6%", "at": at("earnings", 1, "three")},
                          {"label": "Coca-Cola, on cash", "value": 3.53, "display": "3.5%", "at": at("earnings", 1, "three", 1)},
                          {"label": "Alphabet, on earnings", "value": 6.62, "display": "6.6%", "at": at("earnings", 2, "six")},
                          {"label": "Alphabet, on cash", "value": 0.55, "display": "0.6%", "cls": "warn", "at": at("earnings", 2, "zero"), "mark_at": at("earnings", 2, "zero")},
                          {"label": "Pfizer, on earnings", "value": 2.65, "display": "2.6%", "at": at("earnings", 3, "two")},
                          {"label": "Pfizer, on cash", "value": 7.74, "display": "7.7%", "at": at("earnings", 3, "seven")}],
                 "ch": 520, "aside": {"value": "0.6%", "label": "Alphabet's free cash flow yield, against 6.6% on earnings", "at": at("earnings", 2, "only")},
                 "source": SRC_SNAP},
    "peers": {"type": "bars", "kicker": "Step 5 of 6", "title": "Free cash flow yield, 7 stocks", "compact": True,
              "bars": [{"label": "Verizon (VZ)", "value": 10.47, "display": "10.5%", "cls": "hl", "at": at("peers", 1, "verizon"), "mark_at": at("peers", 3, "high")},
                       {"label": "Pfizer (PFE)", "value": 7.74, "display": "7.7%", "at": at("peers", 1, "pfizer")},
                       {"label": "Exxon Mobil (XOM)", "value": 6.58, "display": "6.6%", "at": at("peers", 1, "exxon")},
                       {"label": "Nvidia (NVDA)", "value": 4.37, "display": "4.4%", "at": at("peers", 2, "nvidia")},
                       {"label": "Coca-Cola (KO)", "value": 3.53, "display": "3.5%", "at": at("peers", 2, "coca-cola")},
                       {"label": "Microsoft (MSFT)", "value": 1.73, "display": "1.7%", "at": at("peers", 2, "microsoft")},
                       {"label": "Alphabet (GOOGL)", "value": 0.55, "display": "0.6%", "at": at("peers", 2, "alphabet")}],
              "ch": 520, "aside": {"value": "10.5%", "label": "Verizon, the highest of these seven, only cheap if the cash keeps coming", "at": at("peers", 3, "cheap")},
              "source": SRC_SNAP},
    "capex": {"type": "bars", "kicker": "Step 6 of 6", "title": "Microsoft: cash in vs spending, fiscal years", "compact": True,
              "bars": [{"label": "Operating cash flow, 2023", "value": 87.58, "display": "$87.6B", "at": at("capex", 1, "operating")},
                       {"label": "Operating cash flow, 2026", "value": 182.94, "display": "$182.9B", "at": at("capex", 1, "hundred")},
                       {"label": "Capital spending, 2023", "value": 28.11, "display": "$28.1B", "at": at("capex", 2, "capital")},
                       {"label": "Capital spending, 2026", "value": 115.95, "display": "$115.9B", "cls": "hl", "at": at("capex", 2, "hundred"), "mark_at": at("capex", 2, "four")},
                       {"label": "Free cash flow, 2023", "value": 59.48, "display": "$59.5B", "at": at("capex", 2, "fifty-nine")},
                       {"label": "Free cash flow, 2026", "value": 66.99, "display": "$67.0B", "at": at("capex", 2, "sixty-seven")}],
              "formula": "Alphabet, quarter to 30 Sep 2026: $42.3B from operations, $51.4B capital spending", "formula_at": at("capex", 3, "alphabet"),
              "ch": 520, "aside": {"value": "4.1x", "label": "growth in Microsoft's capital spending, fiscal 2023 to 2026", "at": at("capex", 2, "grew")},
              "source": "ValuEdge Financial Data connector: Microsoft fiscal years to 30 Jun 2023 and 30 Jun 2026, Alphabet quarter to 30 Sep 2026, retrieved 27 Dec 2026."},
    "end": {"type": "end", "line": "Check the cash behind the yield.", "url": "valuedge.app/connect",
            "fine": "Research only. Not financial advice. Past cash flow is not a forecast."},
}

description = """What is free cash flow yield, and what is a good free cash flow yield? The free cash flow yield formula explained in 6 checks with real, dated data from ValuEdge (valuedge.app).
Check any stock's free cash flow and valuation ratios in ChatGPT or Claude: {LINK}

Chapters
{CHAPTERS}

The six checks
1. Find the free cash flow: operating cash flow minus capital spending, over the last four reported quarters.
2. Divide it by the market value (shares outstanding x share price). Price to free cash flow is the same ratio turned upside down.
3. Check which twelve months the number uses. One unusual quarter can move it a lot.
4. Compare it with the earnings yield (earnings / price, the P/E turned upside down). When the two disagree, find out why.
5. Compare it across companies. A high yield is cheap only if the cash keeps coming, so check several years and the debt.
6. Check what the capital spending buys. Heavy investment can push the yield down.

Prompts used
"Show Coca-Cola's operating cash flow, capital spending and free cash flow for the last four quarters, with the dates."
"What is Coca-Cola's free cash flow yield? Show the shares, the price, the market value and the date."
"Show Coca-Cola's free cash flow yield on calendar 2025 and on the last four quarters, and flag any unusual quarter."

Data shown (ValuEdge Financial Data connector, Financial Modeling Prep statements, retrieved 27 Dec 2026; prices of the 24 Dec 2026 close)
Coca-Cola (KO), 4 quarters to 2 Oct 2026: operating cash flow $16.23B, capital spending $1.95B, free cash flow $14.28B. 4.314B shares x $94.07 = $405.8B market value. Free cash flow yield 3.5% (price to free cash flow 28.3). Calendar 2025 free cash flow $5.30B: yield 1.3%. Quarter to 28 Mar 2025: free cash flow -$5.5B, after a $6.1B fairlife contingent consideration payment (Coca-Cola Q1 2025 earnings release).
Free cash flow yield / earnings yield, last four reported quarters: Verizon 10.5% / 7.6%, Pfizer 7.7% / 2.6%, Exxon Mobil 6.6% / 6.1%, Nvidia 4.4% / 6.6%, Coca-Cola 3.5% / 3.6%, Microsoft 1.7% / 4.1%, Alphabet 0.6% / 6.6%.
Microsoft, fiscal 2023 to fiscal 2026 (years to June): operating cash flow $87.6B to $182.9B, capital spending $28.1B to $115.9B, free cash flow $59.5B to $67.0B.
Alphabet, quarter to 30 Sep 2026: operating cash flow $42.3B, capital spending $51.4B, free cash flow -$9.1B.

Plans checked on valuedge.app/pricing (page as served 26 Dec 2026): Free $0 with 3 shared research uses per 7 days.

Sources
Coca-Cola first-quarter 2025 earnings release (SEC): https://www.sec.gov/Archives/edgar/data/0000021344/000002134425000024/a2025q1earningsreleaseex-9.htm
Corporate Finance Institute, Free Cash Flow Yield: https://corporatefinanceinstitute.com/resources/valuation/free-cash-flow-yield/
Connect ValuEdge to an AI assistant: https://valuedge.app/connect

Disclosure: ValuEdge makes this video and the tool shown. Not financial advice. Nothing here is a recommendation to buy or sell any security. A free cash flow yield describes past cash flow at today's price, not future returns.

#FreeCashFlow #StockValuation #Investing"""

facts = [
    {"claim": "Closes on 24 Dec 2026 (latest_close): KO 94.07, MSFT 466.63, XOM 160.16, NVDA 141.83, GOOGL 292.91, PFE 26.71, VZ 51.29.",
     "sources": ["ValuEdge Financial Data get_stock_quotes, tradingDate 2026-12-24, retrieved 2026-12-27T03:00:02Z", "seo/data/fcf-yield-2026-12-27-inputs.json"], "checked": "2026-12-27"},
    {"claim": "Coca-Cola last four reported quarters (ended 31 Dec 2025, 3 Apr, 3 Jul, 2 Oct 2026): operating cash flow 16.227B, capex 1.945B, FCF 14.282B (ValuEdge normalized_fcf 14,282,000,000). Calendar 2025 FCF 5.296B (OCF 7.408B, capex 2.112B). Quarter to 28 Mar 2025: OCF -5.202B, FCF -5.511B. Shares outstanding 4.314B; FCF per share 3.3106.",
     "sources": ["ValuEdge Financial Data get_company_financials KO annual and quarterly, retrieved 2026-12-27T02:54:04Z and 02:59:59Z", "ValuEdge get_stock_fundamentals KO, retrieved 2026-12-27T03:00:58Z", "seo/data/fcf-yield-2026-12-27.json (rebuilt by seo/data/fcf-yield-2026-12-27.py)"], "checked": "2026-12-27"},
    {"claim": "KO market value 4.314B x 94.07 = 405.8B; FCF yield 14.282/405.8 = 3.52%; ValuEdge pfcf 28.335 -> 3.53%. On calendar 2025 FCF: 5.296/405.8 = 1.31%.",
     "sources": ["seo/data/fcf-yield-2026-12-27.json"], "checked": "2026-12-27"},
    {"claim": "Coca-Cola Q1 2025: cash flow used in operations $5.2B; negative free cash flow of about $5.5B; both decreased due to $6.1B of the contingent consideration payment made during the quarter in conjunction with the 2020 acquisition of fairlife, LLC.",
     "sources": ["https://www.sec.gov/Archives/edgar/data/0000021344/000002134425000024/a2025q1earningsreleaseex-9.htm (WebFetch 2026-12-27, stored copy 2026-04-01)"], "checked": "2026-12-27"},
    {"claim": "Snapshot ratios (ValuEdge, cached 25-27 Dec 2026): price/FCF and P/E: KO 28.335 / 27.668, MSFT 57.796 / 24.304, XOM 15.206 / 16.460, NVDA 22.888 / 15.169, GOOGL 180.195 / 15.106, PFE 12.916 / 37.790, VZ 9.547 / 13.084. FCF yield (1/pfcf): VZ 10.47, PFE 7.74, XOM 6.58, NVDA 4.37, KO 3.53, MSFT 1.73, GOOGL 0.55%. Earnings yield (1/PE): KO 3.61, GOOGL 6.62, PFE 2.65, VZ 7.64, XOM 6.08, NVDA 6.59, MSFT 4.11%. Implied market value (pfcf x TTM FCF) / 24 Dec close gives share counts of 4.30B KO, 7.43B MSFT, 4.08B XOM, 24.0B NVDA, 12.15B GOOGL, 5.70B PFE, 4.14B VZ, consistent with the 24 Dec closes.",
     "sources": ["ValuEdge Financial Data compare_company_financials (MSFT, XOM, NVDA, GOOGL, PFE, VZ) quarterly with multiples, retrieved 2026-12-27T03:00:24Z", "ValuEdge get_company_financials KO with multiples", "seo/data/fcf-yield-2026-12-27.json"], "checked": "2026-12-27"},
    {"claim": "Alphabet last four quarters: OCF 179.551B, capex 159.804B, FCF 19.747B; quarter to 30 Sep 2026: OCF 42.290B, capex 51.355B, FCF -9.065B.",
     "sources": ["ValuEdge Financial Data compare_company_financials quarterly, retrieved 2026-12-27T03:00:24Z"], "checked": "2026-12-27"},
    {"claim": "Microsoft fiscal years to June: OCF 87.582B (FY2023) to 182.935B (FY2026) = 2.09x; capex 28.107B to 115.948B = 4.13x; FCF 59.475B to 66.987B.",
     "sources": ["ValuEdge Financial Data get_company_financials MSFT annual, retrieved 2026-12-27T03:00:26Z", "seo/data/fcf-yield-2026-12-27.json"], "checked": "2026-12-27"},
    {"claim": "Free cash flow yield = free cash flow / market value (market cap); FCF = cash flow from operations minus capital expenditures; price to free cash flow is the same comparison as a multiple.",
     "sources": ["https://corporatefinanceinstitute.com/resources/valuation/free-cash-flow-yield/ (WebFetch 2026-12-27)"], "checked": "2026-12-27"},
    {"claim": "ValuEdge Free plan $0: shared stock research 3 uses per 7 days.",
     "sources": ["https://valuedge.app/pricing (WebFetch 2026-12-27, stored copy 2026-12-26 16:52 UTC)"], "checked": "2026-12-27"},
]

research = {
    "date": "2026-12-27",
    "volumes": "NOT AVAILABLE - Ahrefs not on plan ('Insufficient plan' on keywords-explorer in the 22 and 23 Dec 2026 runs); not retried. No volume or difficulty figures are claimed.",
    "autocomplete": "NOT AVAILABLE this run - suggestqueries.google.com WebFetch returned PROVENANCE_REQUIRED (unattended run). The three `queries` are phrasings seen in SERP titles (stockunlock.com 'What Is a Good Free Cash Flow Yield?', etf.com 'How to Calculate Free Cash Flow Yield', fool.com/CFI/WSP 'free cash flow yield').",
    "demand_evidence_serp_2026-12-27": {
        "'what is free cash flow yield how to calculate good free cash flow yield'": [
            "fool.com/terms/f/free-cash-flow-yield, corporatefinanceinstitute.com (2 pages), wallstreetprep.com, investing.com academy, accountingtools.com, finimize.com, wallstreetmojo.com, supermoney.com, shopify.com blog (4 locales)",
            "stockunlock.com 'What Is a Good Free Cash Flow Yield? Value vs. Value Traps', etf.com 'How to Calculate Free Cash Flow Yield', prophix.com, finmark.com"],
        "'what is free cash flow explained stocks how to calculate free cash flow'": [
            "fool.com (3 pages), wikipedia, pnc.com, foxbusiness.com 'Free Cash Flow, Explained', quickbooks.intuit.com (5 locales), netsuite.com, masterclass.com, investing.com academy"],
        "'free cash flow yield explained video youtube'": [
            "ryanoconnellfinance.com video 'Free Cash Flow Explained: Formula, Examples & What It Means', clip.africa.com 'free cash flow yield - the #1 valuation multiple', CFI FinPod episode on free cash flow"]
    },
    "why_this_topic": "Evergreen valuation-metric query, logged as a later candidate in the 23, 24 and 26 Dec runs, with a deep SERP (Fool, CFI, Wall Street Prep, Investing.com) and a 'what is a good' sub-query. The Financial Data connector worked this run (it was down on 24 Dec) and returns quarterly cash flows plus price to free cash flow, so every number can be rebuilt. CTA (ask ChatGPT/Claude for cash flows and ratios) follows directly. Technical analysis had 2 of the last 4 videos and dividends 2 of the last 7; valuation last ran 23 Dec.",
    "serp_gap": "Top pages give the formula with hypothetical companies (CFI none dated; stockunlock's only real example is Microsoft at 30 Jun 2025, with a price source that does not match). None shows one current, dated set of real yields, how one quarter (Coca-Cola's $6.1B fairlife payment) moves the yield from 3.5% to 1.3%, the gap between earnings yield and cash yield (Alphabet 6.6% vs 0.6%, Pfizer 2.6% vs 7.7%), or capex growth eating cash (Microsoft capex 4.1x in three years).",
    "cannibalization": "Closest library entries: 2026-12-23 'what is a good pe ratio' (P/E: different metric; this video only uses earnings yield as a comparison), 2026-12-20 'how to tell if a dividend is safe' (FCF dividend coverage: different intent) and 2026-12-21 'how to calculate intrinsic value of a stock' (DCF). No entry targets free cash flow yield. Last 15 posted.json Shorts are historical stories (Equity Funding, Penn Central, Madoff...), none on Coca-Cola, Alphabet or cash flow yield.",
    "candidates_scored": [
        "what is free cash flow yield (chosen: deep SERP, connector data rebuilt to the cent, clear gap, no overlap)",
        "how to track insider buying (deep SERP, but the ValuEdge Form 4 snapshot still covers only filings of 30 Nov-1 Dec 2026, freshness 'stale' on 27 Dec)",
        "how to compare two stocks (SERP dominated by tool lists: TIKR, Benzinga, Finviz, Fidelity; tool intent; later with compare_stocks)",
        "what is free cash flow (broad SERP led by small-business accounting pages: QuickBooks, NetSuite, PNC; weaker investor intent; folded in as step 1)",
        "stock market MCP server (valuedge.app/blog/stock-market-mcp already targets it on the web)"],
    "competitor_urls": ["https://www.fool.com/terms/f/free-cash-flow-yield", "https://corporatefinanceinstitute.com/resources/valuation/free-cash-flow-yield/",
                        "https://wallstreetprep.com/knowledge/free-cash-flow-yield", "https://stockunlock.com/investing/good-free-cash-flow-yield/",
                        "https://www.investing.com/academy/analysis/free-cash-flow-yield-definition"],
    "hook_candidates": {"winner": 80, "others": [75, 74, 67, 61, 60, 58]},
}

S = {"slug": SLUG, "title": "What Is Free Cash Flow Yield? 6 Checks on Real Stocks",
     "primary_keyword": "what is free cash flow yield",
     "secondary_keywords": ["free cash flow yield formula", "what is a good free cash flow yield", "free cash flow yield vs earnings yield", "price to free cash flow", "how to calculate free cash flow"],
     "queries": ["what is free cash flow yield", "free cash flow yield formula", "what is a good free cash flow yield"],
     "intent": "informational / definition and how to judge a valuation metric, with tool sub-intent (check free cash flow and P/FCF in ChatGPT or Claude)",
     "cluster": "Valuation", "destination": "https://valuedge.app/connect",
     "destination_label": "ValuEdge 'Connect your AI assistant' page (checked 27 Dec 2026)", "look": "ledger", "voice": "af_heart",
     "speed": 1.0, "steps": 6, "lead_s": 0.9, "thumbnail_s": 0.4,
     "thumb": {"words": "Cheap or trap?", "figure": "10.5% vs 0.6%", "figure_note": "Verizon vs Alphabet", "tag": "24 Dec 2026 close", "tone": "warn"},
     "scenes": scenes, "beats": B, "description": description, "facts": facts, "research": research}
p = os.path.join(HERE, "..", "scripts", SLUG + ".json")
json.dump(S, open(p, "w"), indent=1, ensure_ascii=False)
print("wrote", os.path.normpath(p), "spoken words:", sum(len(b["text"].split()) for b in B))
