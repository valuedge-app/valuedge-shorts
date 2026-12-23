#!/usr/bin/env python3
"""Rebuild every number shown in the 2026-12-23 P/E ratio video from pe-ratio-2026-12-23-inputs.json."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
I = json.load(open(os.path.join(H, "pe-ratio-2026-12-23-inputs.json")))
C, Q, E = I["closes_2026_12_22"], I["quarterly_eps_basic_last4"], I["consensus_eps"]
out = {"closes_2026_12_22": {k: v for k, v in C.items() if not k.startswith("_")}}
ttm = {t: round(sum(v.values()), 2) for t, v in Q.items() if not t.startswith("_")}
out["ttm_eps"] = ttm
out["trailing_pe_2026_12_22"] = {t: round(C[t] / ttm[t], 2) for t in ttm}
out["snapshot_pe_recomputed"] = {t: [round(p / ttm[t], 4), round(pe, 4)] for t, (pe, p) in
                                 ((k, v) for k, v in I["snapshot_pe_check"].items() if not k.startswith("_"))}
out["pe_on_2027_estimate"] = {t: round(C[t] / E[t]["2027-12-31"], 2) for t in ("JPM", "XOM", "KO")}
out["nvda_pe_on_estimates"] = {k: round(C["NVDA"] / v, 2) for k, v in E["NVDA"].items()}
out["mu_pe_on_estimates"] = {k: round(C["MU"] / v, 2) for k, v in E["MU"].items()}
mu = I["annual_eps_diluted"]["MU"]
out["mu_eps_fy26_over_fy24"] = round(mu["FY2026 (2026-09-03)"] / mu["FY2024 (2024-08-29)"], 1)
g = {"KO": E["KO"]["2027-12-31"] / E["KO"]["2026-12-31"] - 1,
     "MSFT": E["MSFT"]["2028-06-30"] / E["MSFT"]["2027-06-30"] - 1,
     "NVDA": E["NVDA"]["2028-01-25"] / E["NVDA"]["2027-01-25"] - 1}
out["next_fy_eps_growth_pct"] = {t: round(100 * v, 1) for t, v in g.items()}
out["peg"] = {t: round(out["trailing_pe_2026_12_22"][t] / (100 * g[t]), 2) for t in g}
out["factset_2026_12_18"] = I["factset_2026_12_18"]
json.dump(out, open(os.path.join(H, "pe-ratio-2026-12-23.json"), "w"), indent=1)
print(json.dumps(out, indent=1))
