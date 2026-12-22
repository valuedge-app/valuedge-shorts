#!/usr/bin/env python3
"""Rebuild the 50/200-day SMA series and every number in seo/scripts/2026-12-22-golden-cross-vs-death-cross.json
from the raw ValuEdge closes saved next to this file. Run: python3 seo/data/golden-cross-2026-12-22.py"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
facts = {}
for t in ("SPY", "QQQ"):
    raw = json.load(open(os.path.join(H, f"{t}-1Y-raw-2026-12-22.json")))
    c = [p["close"] for p in raw["points"]]; dt = [p["date"] for p in raw["points"]]
    sma = lambda n, i: sum(c[i - n + 1:i + 1]) / n
    i0 = 199  # first day with 200 closes
    s50 = [round(sma(50, i), 4) for i in range(i0, len(c))]; s200 = [round(sma(200, i), 4) for i in range(i0, len(c))]
    crosses = []
    for i in range(i0 + 1, len(c)):
        a, b = sma(50, i) > sma(200, i), sma(50, i - 1) > sma(200, i - 1)
        if a != b: crosses.append({"date": dt[i], "kind": "golden" if a else "death", "close": c[i]})
    ih = max(range(len(c)), key=lambda i: c[i])
    f = {"window": [dt[i0], dt[-1]], "last": {"date": dt[-1], "close": c[-1], "sma50": s50[-1], "sma200": s200[-1],
         "gap_pct": round((s50[-1] / s200[-1] - 1) * 100, 2)},
         "first": {"date": dt[i0], "sma50": s50[0], "sma200": s200[0], "gap_pct": round((s50[0] / s200[0] - 1) * 100, 2)},
         "closing_high": {"date": dt[ih], "close": c[ih]}, "crosses": crosses}
    if t == "QQQ":
        il = min(range(ih, len(c)), key=lambda i: c[i]); ic = dt.index(crosses[-1]["date"])
        f["low_after_high"] = {"date": dt[il], "close": c[il], "drop_pct": round((c[il] / c[ih] - 1) * 100, 2)}
        f["at_cross"] = {"date": dt[ic], "close": c[ic], "sma50": round(sma(50, ic), 2), "sma200": round(sma(200, ic), 2),
                         "vs_low_pct": round((c[ic] / c[il] - 1) * 100, 2), "vs_high_pct": round((c[ic] / c[ih] - 1) * 100, 2),
                         "sessions_after_low": ic - il, "sessions_after_high": ic - ih}
        f["after_cross_pct"] = round((c[-1] / c[ic] - 1) * 100, 2)
    facts[t] = f
    json.dump({"symbol": raw["symbol"], "source": f"50- and 200-day simple moving averages of {raw['symbol']} split-adjusted daily closes from {raw['tool']} (retrieved {raw['retrieved_at']}), computed by this script",
               "dates": dt[i0:], "closes": s50, "sma200": s200, "price": c[i0:]}, open(os.path.join(H, f"{t}-ma-2026-12-22.json"), "w"))
json.dump(facts, open(os.path.join(H, "golden-cross-2026-12-22.json"), "w"), indent=1)
print(json.dumps(facts, indent=1))
