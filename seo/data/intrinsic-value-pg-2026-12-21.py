#!/usr/bin/env python3
"""Worked DCF for Procter & Gamble used in 2026-12-21-calculate-intrinsic-value. Run it to rebuild the .json next to it."""
import json, os
IN = {"operating_cash_flow_bn": 19.556, "capital_spending_bn": 4.409, "cash_bn": 9.942, "debt_due_1y_bn": 11.296,
      "long_term_debt_bn": 22.842, "diluted_shares_bn": 2.4225, "fiscal_year_end": "2026-06-30"}
FCF = round(IN["operating_cash_flow_bn"] - IN["capital_spending_bn"], 3)
ND = round(IN["debt_due_1y_bn"] + IN["long_term_debt_bn"] - IN["cash_bn"], 3)
def dcf(g=.03, r=.07, tg=.02, n=10):
    c, rows = FCF, []
    for y in range(1, n + 1):
        c *= 1 + g; rows.append({"year": y, "fcf_bn": c, "pv_bn": c / (1 + r) ** y})
    pv = sum(x["pv_bn"] for x in rows); tv = c * (1 + tg) / (r - tg); ptv = tv / (1 + r) ** n; ev = pv + ptv
    return {"growth": g, "discount": r, "terminal_growth": tg, "rows": rows, "pv_10y_bn": pv, "terminal_value_bn": tv,
            "pv_terminal_bn": ptv, "enterprise_bn": ev, "terminal_share_pct": 100 * ptv / ev, "equity_bn": ev - ND,
            "per_share": (ev - ND) / IN["diluted_shares_bn"]}
hist = {"2022": 13.567, "2023": 13.786, "2024": 16.524, "2025": 14.044, "2026": 15.147}
out = {"inputs": IN, "fcf_bn": FCF, "net_debt_bn": ND, "base": dcf(),
       "discount_sensitivity": {str(r): dcf(r=r)["per_share"] for r in (.06, .065, .07, .075, .08)},
       "growth_sensitivity": {str(g): dcf(g=g)["per_share"] for g in (.02, .03, .04)},
       "fcf_history_bn": hist, "fcf_cagr_2022_2026_pct": 100 * ((hist["2026"] / hist["2022"]) ** .25 - 1),
       "valuedge": {"fair_value": 187.58, "low": 93.58, "high": 220.08, "confidence": "low", "price": 174.28, "price_date": "2026-12-18",
                    "wacc_pct": 6.57, "terminal_growth_pct": 2, "dcf_value": 220.08, "multiples_value": 165.91, "last_updated": "2026-12-20T18:27:17Z",
                    "tool": "Financial Data by ValuEdge get_stock_valuation, retrieved 2026-12-21T02:58:37Z"},
       "sources": ["Financial Data by ValuEdge get_company_financials PG, retrieved 2026-12-21T02:58:38Z (OCF, capex, FCF, cash)",
                   "https://www.businesswire.com/news/home/20260729726941/en/ (P&G FY2026 release: OCF, capex, cash, debt, interest expense $877M)",
                   "https://us.pg.com/newsroom/news-releases/PG-Announces-Fourth-Quarter-and-Fiscal-Year-2026-Results/ (OCF, capex, diluted shares 2,422.5M)",
                   "ValuEdge get_historical_stock_prices PG 1M, close 2026-12-18 174.28"]}
json.dump(out, open(os.path.splitext(os.path.abspath(__file__))[0] + ".json", "w"), indent=1)
b = out["base"]; print(FCF, ND, {k: v for k, v in b.items() if k != "rows"}); print(b["rows"][0], b["rows"][-1])
print(out["discount_sensitivity"], out["growth_sensitivity"], out["fcf_cagr_2022_2026_pct"])
print([round(x["fcf_bn"], 2) for x in b["rows"]], [round(x["pv_bn"], 2) for x in b["rows"]])
