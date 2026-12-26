#!/usr/bin/env python3
"""Rebuild every number in the 2026-12-26 ex-dividend video from seo/data/ex-dividend-2026-12-26-inputs.json."""
import json, os
from datetime import date
H = os.path.dirname(os.path.abspath(__file__))
I = json.load(open(os.path.join(H, "ex-dividend-2026-12-26-inputs.json")))
d = lambda s: date.fromisoformat(s)
out = {"ex_day_moves": [], "ex_to_pay_days": []}
ev = {e["ticker"]: e for e in I["events"]}
for t, c in I["closes"].items():
    (d0, p0), (d1, p1) = sorted(c.items())
    e = ev[t]; assert d1 == e["ex"], (t, d1, e["ex"])
    out["ex_day_moves"].append({"ticker": t, "ex": d1, "dividend": e["amount"], "prev_close": p0, "ex_close": p1,
        "dividend_pct_of_prev_close": round(100 * e["amount"] / p0, 3), "close_change": round(p1 - p0, 2),
        "close_change_pct": round(100 * (p1 - p0) / p0, 2)})
for e in I["events"]:
    out["ex_to_pay_days"].append({"ticker": e["ticker"], "ex": e["ex"], "paid": e["paid"], "days": (d(e["paid"]) - d(e["ex"])).days,
                                  "ex_equals_record": e["ex"] == e["record"]})
out["mo_100_shares_gross"] = round(100 * ev["MO"]["amount"], 2)
out["mo_ex_weekday"] = d(ev["MO"]["ex"]).strftime("%A")
json.dump(out, open(os.path.join(H, "ex-dividend-2026-12-26.json"), "w"), indent=1)
print(json.dumps(out, indent=1))
