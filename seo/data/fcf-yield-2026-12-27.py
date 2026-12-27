"""Rebuild every number in the 2026-12-27 free cash flow yield video from the ValuEdge connector inputs."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
I = json.load(open(os.path.join(D, "fcf-yield-2026-12-27-inputs.json")))
out = {}
for t, d in I["quarterly"].items():
    q = d["quarters"]
    ttm = {k: sum(x[k] for x in q) for k in ("ocf", "capex", "fcf", "net_income")}
    assert abs(ttm["ocf"] - ttm["capex"] - ttm["fcf"]) < 1, t
    cap_implied = d["pfcf"] * ttm["fcf"]
    out[t] = {"ttm": ttm, "pfcf": d["pfcf"], "pe": d["pe"], "fcf_yield_pct": round(100 / d["pfcf"], 2),
              "earnings_yield_pct": round(100 / d["pe"], 2), "implied_market_cap": round(cap_implied),
              "implied_shares_at_close": round(cap_implied / I["closes_2026_12_24"][t])}
ko = I["ko"]
cap = ko["shares_outstanding"] * I["closes_2026_12_24"]["KO"]
out["KO_detail"] = {"market_cap_shares_x_close": round(cap), "fcf_yield_ttm_pct": round(100 * out["KO"]["ttm"]["fcf"] / cap, 2),
                    "fcf_yield_fy2025_pct": round(100 * ko["fy2025_fcf"] / cap, 2),
                    "fcf_per_share": round(out["KO"]["ttm"]["fcf"] / ko["shares_outstanding"], 4),
                    "q1_2025_fcf": ko["q1_2025_fcf"]}
m = I["msft_annual"]
out["MSFT_detail"] = {"ocf_x": round(m["FY2026"]["ocf"] / m["FY2023"]["ocf"], 2), "capex_x": round(m["FY2026"]["capex"] / m["FY2023"]["capex"], 2),
                      "fcf_x": round(m["FY2026"]["fcf"] / m["FY2023"]["fcf"], 3)}
json.dump(out, open(os.path.join(D, "fcf-yield-2026-12-27.json"), "w"), indent=1)
print(json.dumps(out, indent=1))
