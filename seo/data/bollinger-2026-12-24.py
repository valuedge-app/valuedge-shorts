#!/usr/bin/env python3
"""Rebuild every number of the 2026-12-24 Bollinger Bands video from the saved ValuEdge closes.

Inputs: seo/data/KO-1Y-2026-12-24.json, seo/data/NVDA-1Y-2026-12-24.json (ValuEdge get_historical_stock_prices 1Y).
Checks: SMA50/SMA200 against ValuEdge get_stock_technicals chart_sessions values and the bollinger20 block
(technicalAsOf 2026-12-23, retrieved 2026-12-24T03:01-03:02Z). Bands: 20-day SMA +/- 2 population standard deviations.
Output: seo/data/bollinger-2026-12-24.json
"""
import json, math, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))

# ValuEdge get_stock_technicals values copied from the tool results (date: (sma50, sma200 or None))
# Only SMA50 values whose 50-day window starts on/after 2026-09-25 are compared: before that date the 1Y history
# and the technicals series use different adjustment bases (sums differ by up to 10.6 for KO in Aug-Sep 2026),
# so the video only uses band windows inside 2026-09-25..2026-12-23 (bands dated 2026-10-22 onward).
VERIFIED_FROM = "2026-09-25"
CHECK = {
    "KO": {"2026-12-04": (93.19480000000001, None),
           "2026-12-11": (94.09120000000004, None),
           "2026-12-17": (94.66200000000002, None), "2026-12-23": (95.0082, None)},
    "NVDA": {"2026-12-04": (194.71159999999998, None), "2026-12-11": (184.83700000000005, None),
             "2026-12-17": (175.9236, None), "2026-12-23": (168.79959999999994, None)},
}
BB = {"KO": (91.64430833, 94.7305, 97.81669167, 6.515729709), "NVDA": (115.9770702, 137.9525, 159.9279298, 31.85941509)}


def load(sym):
    d = json.load(open(os.path.join(HERE, f"{sym}-1Y-2026-12-24.json")))
    return [p[0] for p in d["points"]], [p[1] for p in d["points"]]


def sma(c, i, n): return sum(c[i - n + 1:i + 1]) / n if i >= n - 1 else None


def bands(c, i, n=20, k=2):
    if i < n - 1: return None
    w = c[i - n + 1:i + 1]; m = sum(w) / n
    sd = math.sqrt(sum((x - m) ** 2 for x in w) / n)
    return m - k * sd, m, m + k * sd


out = {"method": "20-day SMA +/- 2 population standard deviations of closes; %b = (close-lower)/(upper-lower); bandwidth = (upper-lower)/middle*100"}
ok = True
for sym in ("KO", "NVDA"):
    dates, c = load(sym)
    idx = {d: i for i, d in enumerate(dates)}
    for d, (s50, s200) in CHECK[sym].items():
        i = idx[d]
        if abs(sma(c, i, 50) - s50) > 1e-6: ok = False; print("SMA50 mismatch", sym, d, sma(c, i, 50), s50)
        if s200 is not None and abs(sma(c, i, 200) - s200) > 1e-6: ok = False; print("SMA200 mismatch", sym, d, sma(c, i, 200), s200)
    lo, mid, up = bands(c, len(c) - 1)
    bw = (up - lo) / mid * 100
    ref = BB[sym]
    for a, b in zip((lo, mid, up, bw), ref):
        if abs(a - b) > 1e-4: ok = False; print("BB mismatch", sym, a, b)
    rows = []
    for i in range(len(c)):
        b = bands(c, i)
        if b and dates[i - 19] >= VERIFIED_FROM: rows.append({"date": dates[i], "close": c[i], "lower": round(b[0], 4), "middle": round(b[1], 4),
                           "upper": round(b[2], 4), "pctb": round((c[i] - b[0]) / (b[2] - b[0]), 4),
                           "bw": round((b[2] - b[0]) / b[1] * 100, 4)})
    out[sym] = {"last": rows[-1], "series": rows}
    print(sym, "last", rows[-1])

# NVDA: closes outside the lower band in Nov-Dec 2026 and what happened next
nv = out["NVDA"]["series"]
below = [r for r in nv if r["close"] < r["lower"]]
out["NVDA"]["below_lower_since_oct"] = below
print("NVDA closes below lower band since Oct:", [(r["date"], r["close"], r["lower"]) for r in below])
ko = out["KO"]["series"]
above = [r for r in ko if r["close"] > r["upper"]]
out["KO"]["above_upper"] = above
print("KO closes above upper band:", [(r["date"], r["close"], r["upper"]) for r in above])
nvc = {r["date"]: r["close"] for r in nv}
out["NVDA"]["drop_first_tag_to_low"] = {"from": ["2026-11-05", nvc["2026-11-05"]], "low": min(nv, key=lambda r: r["close"])["date"],
    "low_close": min(r["close"] for r in nv), "pct": round((min(r["close"] for r in nv) / nvc["2026-11-05"] - 1) * 100, 2)}
print("NVDA drop", out["NVDA"]["drop_first_tag_to_low"])
kc = {r["date"]: r["close"] for r in ko}
out["KO"]["after_upper_tag"] = {"tag": ["2026-11-13", kc["2026-11-13"]], "low_after": min((r for r in ko if r["date"] > "2026-11-13"), key=lambda r: r["close"])}
print("KO after tag", out["KO"]["after_upper_tag"])
# narrowest / widest bandwidth inside the verified window
for sym in ("KO", "NVDA"):
    s = out[sym]["series"]
    mn = min(s, key=lambda r: r["bw"]); mx = max(s, key=lambda r: r["bw"])
    out[sym]["bw_min_window"] = mn; out[sym]["bw_max_window"] = mx
    print(sym, "verified-window bw min", mn["date"], mn["bw"], "max", mx["date"], mx["bw"])
json.dump(out, open(os.path.join(HERE, "bollinger-2026-12-24.json"), "w"), indent=1)
print("CHECKS", "PASS" if ok else "FAIL")


# chart files for the video (closes + 20-day middle + upper/lower bands), verified window only
for sym in ("KO", "NVDA"):
    s = out[sym]["series"]
    json.dump({"symbol": sym, "source": f"20-day Bollinger Bands (2 population SDs) of {sym} split-adjusted daily closes from ValuEdge get_historical_stock_prices (retrieved 2026-12-24T03:02Z), computed by seo/data/bollinger-2026-12-24.py; 23 Dec values match ValuEdge get_stock_technicals bollinger20",
               "dates": [r["date"] for r in s], "closes": [r["close"] for r in s], "middle": [r["middle"] for r in s],
               "upper": [r["upper"] for r in s], "lower": [r["lower"] for r in s]},
              open(os.path.join(HERE, f"{sym}-bb-2026-12-24.json"), "w"))
sys.exit(0 if ok else 1)
