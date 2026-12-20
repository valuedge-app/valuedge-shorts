// "The Best Day Left Without You" — October 2008. In the week ended Friday 10 October 2008 the Dow fell about 18% (1,874 points),
// its worst week on record (CNBC; Benzinga). On Monday 13 October, as governments and central banks rushed money to the banks
// (unlimited dollar lending, UK bank rescues), the Dow rose 936 points (+11.08%) and the S&P 500 11.58%: the biggest percentage gain
// since 1933 (CNBC; PBS NewsHour; CNN Money; S&P daily-change table). Two days later, on 15 October, the S&P 500 fell about 9% and the
// Dow 7.9% (CNN Money; PBS). J.P. Morgan Asset Management (Guide to Retirement): over the past twenty years seven of the ten best S&P 500
// days came within two weeks of the ten worst, and missing the ten best days nearly cut the result in half (J.P. Morgan; 401k
// Specialist; CNBC via NBC). Invented for illustration: Jumpy Joe ("you"), the bankers, the analyst, the rooftop, the board, the
// coaster, the lake and boat, every sign and prop. No real person is drawn; no logos.
// Worlds: Joe's Manhattan rooftop at night (water tower, string lights, a laptop on a crate, lit towers all round) and the same roof
// by day for the question; a Wall Street canyon with a temple-front BANK and a giant DOW board on a gantry (storm night / gold Monday
// sunrise); a quiet country lake with a wooden pier where Joe waits it out fishing, and the BEST DAYS boat that leaves without him; a
// neon amusement-park stage with a roller coaster whose drop is WORST DAYS and whose climb is BEST DAYS (mechanism, push-through); a
// research office with a wall chart of twenty years of trading days and a piggy bank on a desk.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const PI = Math.PI;
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#e2453c", GRN = "#3fcf7a", NAVY = "#1e2a5a", ORANGE = "#e8742a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k) => `bold ${Math.round(h * k)}px "Arial Black", Arial, sans-serif`;

  // ---- painters ----
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#101418"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9a44a"; c.lineWidth = 16; c.strokeRect(10, 10, w - 20, h - 20); ctr(c);
    c.fillStyle = "#e9eef2"; c.font = font(h, 0.15); c.fillText("DOW JONES", w / 2, h * 0.2);
    c.fillStyle = q.col ?? "#e9eef2"; c.font = font(h, 0.36); c.fillText(q.big ?? "10,325", w / 2, h * 0.55);
    c.fillStyle = q.subCol ?? "#ffd25a"; c.font = font(h, 0.11); c.fillText(q.sub ?? "OCTOBER 2008", w / 2, h * 0.84); };
  // twenty rows (years) of small day cells; the 10 worst red, the 10 best green; 7 of the pairs sit side by side
  const PAIRS = [[2, 6, 7], [5, 14, 16], [8, 3, 4], [8, 19, 21], [11, 9, 10], [16, 12, 13], [16, 20, 22], [3, 21, -1], [13, 4, -1], [18, 17, -1]];
  const LONE = [[6, 1], [10, 23], [15, 6]];
  const gridPaint = (c, w, h, q) => { c.fillStyle = "#f4f1e8"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.06); c.fillText("20 YEARS OF TRADING DAYS", w / 2, h * 0.06);
    const cols = 26, rows = 20, x0 = w * 0.05, y0 = h * 0.12, cw = (w * 0.9) / cols, ch = (h * 0.8) / rows, k = q.k ?? 0;
    for (let r = 0; r < rows; r++) for (let cc = 0; cc < cols; cc++) { c.fillStyle = "#c8c4ba"; c.fillRect(x0 + cc * cw + 2, y0 + r * ch + 2, cw - 4, ch - 4); }
    const cell = (r, cc, col) => { c.fillStyle = col; c.fillRect(x0 + cc * cw + 1, y0 + r * ch + 1, cw - 2, ch - 2); };
    PAIRS.forEach(([r, a, b], i) => { if (k * 10 > i) { cell(r, a, "#e2453c"); if (b >= 0) cell(r, b, "#2fbf6a"); } });
    LONE.forEach(([r, cc], i) => { if (k * 10 > 7 + i) cell(r, cc, "#2fbf6a"); });
    if (q.br) { c.strokeStyle = "#1e2a5a"; c.lineWidth = 6; PAIRS.slice(0, 7).forEach(([r, a, b]) => { c.strokeRect(x0 + Math.min(a, b) * cw - 3, y0 + r * ch - 3, (Math.abs(b - a) + 1) * cw + 6, ch + 6); }); }
    c.font = font(h, 0.045); c.fillStyle = "#e2453c"; c.fillText("■ 10 WORST", w * 0.3, h * 0.96); c.fillStyle = "#2fbf6a"; c.fillText("■ 10 BEST", w * 0.7, h * 0.96); };

  // laptop chart curves
  const crash = (x) => 0.92 - 0.8 * x;
  const spike = (x) => (x < 0.8 ? 0.92 - 0.8 * (x / 0.8) * 1.0 : x < 0.88 ? 0.12 + 0.55 * ((x - 0.8) / 0.08) : 0.67);
  // the coaster profile (compact, x -3..3): a high start, the steep WORST drop, a valley, the steep BEST climb, a high end
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const TY = (x) => 3.8 - 3.3 * ss(-1.9, -0.5, x) + 3.9 * ss(0.4, 1.9, x);
  const TA = (x) => Math.atan2(TY(x + 0.02) - TY(x - 0.02), 0.04);

  return {
    cast: {
      joe: { jacket: ORANGE, pants: "#2a3a5a", boots: "#3a2a20", hat: "beanie", cap: "#2f7a9a", capColor: "#2f7a9a", pom: true, skin: "#f2c8a0" },
      bk1: { jacket: "#2a2e3a", pants: "#2a2e3a", boots: "#111114", hat: "hair", hair: "#3a2a1a", skin: "#e8b48a", buttons: "#c8c8d0" },
      bk2: { jacket: "#3a4a6a", pants: "#2a2e3a", boots: "#111114", hat: "hair", hair: "#b8b8b8", skin: "#c98a5c", build: "stout", buttons: "#c8c8d0" },
      bk3: { jacket: "#6a2a3a", dress: "#6a2a3a", pants: "#2a2e3a", boots: "#111114", hat: "hair", hair: "#1a1418", skin: "#f2d0b0" },
      ana: { jacket: "#f4f4f0", pants: "#3a4a5a", boots: "#2a2a30", hat: "hair", hair: "#8a8a8a", skin: "#a8704a", buttons: "#9aa3ad" },
    },
    sets: {
      // Joe's rooftop: concrete roof, parapets, a water tower, string lights, a laptop on a crate, lit towers all round
      roof: (B) => {
        B.box(16, 0.2, 16, "concrete:#8a8a90", 0, -0.2, 0);
        B.box(16, 0.9, 0.3, "brick:#8a4a3a", 0, 0, -5.5); for (const sx of [-1, 1]) B.box(0.3, 0.9, 12, "brick:#8a4a3a", sx * 6.5, 0, 0.5);
        const twr = B.grp(3.6, 0, -3.6, 0, 1); for (const [lx, lz] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) B.cyl(0.07, 0.07, 2.2, "#4a3a30", lx, 0, lz, { in: twr });
        B.cyl(1.1, 1.1, 2.0, "planks:#9a6a44", 0, 2.2, 0, { in: twr, seg: 18 }); B.cone(1.2, 0.8, "#5a4a3a", 0, 4.2, 0, { in: twr, seg: 18 });
        B.cyl(0.03, 0.03, 3.5, "#3a3a40", -4.5, 0, -4.6); B.box(0.8, 0.04, 0.04, "#3a3a40", -4.5, 3.2, -4.6);
        for (let i = 0; i < 16; i++) B.ball(0.06, ["#ffd25a", "#ff7a5a", "#7ad8ff", "#9aff8a"][i % 4], -5 + i * 0.66, 2.6 - 0.25 * Math.sin((i / 15) * PI), -4.9);
        B.prop.crate({ x: 0.6, z: -0.6, size: 0.6 }); B.box(0.66, 0.03, 0.42, "#30333c", 0.6, 0.6, -0.55);
        H.lap = B.prop.screen({ x: 0.6, z: -0.76, w: 0.62, h: 0.4, y0: 0.66, frame: "#30333c", label: "DOW", curve: crash, bg: "#13202b" });
        H.bag = B.dyn(B.grp(-2.2, 0, 1.2, 0, 1)); B.box(0.6, 0.45, 0.25, "#3a5a8a", 0, 0, 0, { in: H.bag }); B.box(0.25, 0.08, 0.04, "#1a1a20", 0, 0.45, 0, { in: H.bag });
        B.box(1.0, 0.08, 0.6, "#c84a3a", -1.6, 0.4, -1.6); B.box(1.0, 0.6, 0.08, "#c84a3a", -1.6, 0.42, -1.9); // deck chair
        for (let i = 0; i < 9; i++) B.facade({ style: "modern", w: 7, x: -26 + i * 6.5, z: -22 - (i % 3) * 6, floors: 10 + ((i * 7) % 12), lit: true, seed: 40 + i, col: ["#4a6a8a", "#5a5a7a", "#3a5a6a"][i % 3] });
        for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) B.facade({ style: "modern", w: 7, x: sx * 18, z: -6 + i * 9, ry: -sx * PI / 2, floors: 8 + i * 3, lit: true, seed: 60 + i + (sx > 0 ? 9 : 0) });
        B.lamp(0.6, 1.0, -0.2, "#9ad8ff", 1.4, 4); B.lamp(0, 3.0, 2.0, "#ffe0b0", 0.7, 10);
      },
      // Wall Street canyon: lit facades, a temple-front BANK at the end, a giant DOW board on a gantry, money bags for Monday
      wall: (B) => {
        B.set.street({ style: ["brick", "modern"], signs: ["BROKER", "NEWS", "CAFE", "DELI", "BROKER", "BAGELS"], lit: true, seed: 7, length: 60, end: false });
        const bk = B.grp(0, 0, -15, 0, 1);
        for (let i = 0; i < 3; i++) B.box(9 - i * 0.6, 0.25, 2.2 - i * 0.5, "marble:#e0d8c8", 0, i * 0.25, 1.4 - i * 0.25, { in: bk });
        B.box(8.4, 6.6, 3, "marble:#e9e2d4", 0, 0, -1.4, { in: bk }); B.box(2.0, 3.0, 0.1, "#2a2420", 0, 0.75, 0.15, { in: bk });
        for (let i = 0; i < 6; i++) B.cyl(0.3, 0.33, 4.6, "marble:#f2ece0", -3.3 + i * 1.32, 0.75, 0.8, { in: bk, seg: 16 });
        B.box(8.6, 0.9, 1.4, "marble:#d8d0c0", 0, 5.35, 0.5, { in: bk }); B.box(8.0, 0.6, 1.2, "marble:#cfc6b4", 0, 6.25, 0.4, { in: bk }); B.box(5.0, 0.6, 1.0, "marble:#cfc6b4", 0, 6.85, 0.35, { in: bk });
        B.plate(3.4, 0.6, B.textTex("BANK", "#e9e2d4", "#2a2420", 1024, 181), 0, 5.8, 1.22, { in: bk, d: 0.04 });
        H.closed = B.dyn(B.plate(2.6, 0.86, B.textTex("CLOSED", RED, CREAM, 1024, 341), 0, 2.2, -13.6, { d: 0.04, edge: CREAM }));
        for (const sx of [-1, 1]) B.box(0.22, 4.4, 0.22, "#2a2d36", sx * 2.6, 0, -6);
        B.box(5.6, 0.2, 0.3, "#2a2d36", 0, 4.3, -6.05);
        H.board = live(B, 4.6, 2.3, 0, 5.55, -6, boardPaint, { frame: "#c9a44a" });
        H.bags = [[-2.4, -12.2], [-1.2, -11.6], [0.2, -12.0], [1.4, -11.5], [2.6, -12.3], [-0.5, -10.9], [0.9, -10.6]].map(([x, z], i) => { const g = B.dyn(B.grp(x, 0, z, 0.3 * i, 1)); return g; });
        H.bags.forEach((g) => { B.ball(0.36, "#c8a878", 0, 0.36, 0, { in: g }); B.cone(0.16, 0.22, "#c8a878", 0, 0.66, 0, { in: g }); B.plate(0.3, 0.3, B.textTex("$", "#c8a878", "#3d5e3a", 256, 256), 0, 0.36, 0.37, { in: g, d: 0.01 }); });
        for (const [x, z] of [[-3.6, 2], [3.6, 2], [-3.6, -4], [3.6, -4]]) B.prop.lampPost({ x, z });
        B.lamp(0, 5.4, -4.5, "#ffe0a0", 1.3, 9); B.lamp(0, 3, 3, "#c8d8ff", 0.8, 14);
      },
      // a quiet country lake: meadow, water, a wooden pier, the BEST DAYS boat, an ALL CLEAR sign
      lake: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, seed: 12, clear: 20, count: 18 });
        B.box(300, 0.06, 160, "water", 0, 0.02, -84);
        B.prop.dock({ x: 0, z: -7, len: 10 });
        H.boat = B.dyn(B.grp(1.2, 0.05, -13.2, 0, 1));
        B.box(3.4, 0.7, 1.4, "#f4f4f0", 0, 0, 0, { in: H.boat }); B.box(3.42, 0.18, 1.42, RED, 0, 0.55, 0, { in: H.boat }); B.cone(0.7, 1.0, "#f4f4f0", 2.05, 0.35, 0, { in: H.boat, rz: -PI / 2, seg: 4 });
        B.box(1.2, 0.8, 1.0, "#5a8ad8", -0.6, 0.7, 0, { in: H.boat }); B.box(1.3, 0.1, 1.1, "#f4f4f0", -0.6, 1.5, 0, { in: H.boat });
        B.plate(1.9, 0.4, B.textTex("BEST DAYS", "#f4f4f0", NAVY, 1024, 216), 0.5, 0.3, 0.72, { in: H.boat, d: 0.02 });
        H.sign = B.dyn(B.grp(-1.7, 0, -2.4, 0.25, 1)); B.box(0.08, 1.4, 0.08, "#5a3a24", 0, 0, 0, { in: H.sign });
        B.plate(1.3, 0.42, B.textTex("ALL CLEAR", GRN, "#ffffff", 1024, 331), 0, 1.25, 0.05, { in: H.sign, d: 0.03, edge: "#ffffff" });
        H.rod = B.dyn(B.grp(0, 0, 0, 0, 1)); B.cyl(0.015, 0.02, 1.9, "#3a2418", 0, 0, 0, { in: H.rod, rz: -0.9 });
        B.cyl(0.004, 0.004, 1.6, "#e8e8e8", 1.5, -0.55, 0, { in: H.rod });
        B.prop.bench({ x: -2.6, z: -0.6, ry: 0.3 }); B.prop.tree({ x: -4.2, z: -2.2 }); B.prop.tree({ x: 4.4, z: -1.6, kind: "pine" });
        B.lamp(0, 6, 4, "#fff8e8", 0.8, 20);
      },
      // neon amusement stage: a roller coaster whose drop is WORST DAYS and whose climb is BEST DAYS; an EXIT platform
      coaster: (B) => {
        B.set.stage({ floor: "#2a1a4a", back: "#4a2a7a" });
        for (let x = -3.1; x < 3.1; x += 0.1) { const y = TY(x + 0.05), a = TA(x + 0.05);
          for (const z of [-0.32, 0.32]) B.box(0.11 / Math.cos(a), 0.06, 0.06, RED, x + 0.05, y - 0.03, z).rotation.z = a;
          if (Math.round(x * 10) % 3 === 0) B.box(0.05, 0.03, 0.7, "#e8e0d0", x + 0.05, y - 0.06, 0).rotation.z = a; }
        for (let x = -2.9; x <= 2.95; x += 0.55) B.cyl(0.04, 0.05, TY(x) - 0.06, "#c8c8d8", x, 0, -0.38, { seg: 8 });
        for (let x = -3.0; x <= 3.0; x += 0.3) B.ball(0.035, ["#ffd25a", "#ff5ab8", "#5ae8ff"][Math.round(x * 10) % 3 === 0 ? 0 : Math.round(x * 10) % 2 ? 1 : 2], x, TY(x) + 0.05, 0.4);
        B.plate(1.3, 0.36, B.textTex("WORST DAYS", RED, "#ffffff", 1024, 284), -1.75, 1.6, 0.6, { d: 0.03, edge: "#ffffff" });
        B.plate(1.2, 0.36, B.textTex("BEST DAYS", GRN, "#ffffff", 1024, 307), 1.65, 1.7, 0.6, { d: 0.03, edge: "#ffffff" });
        B.box(1.0, 0.35, 0.9, "#5a5a7a", -0.6, 0, 1.4); B.plate(0.6, 0.22, B.textTex("EXIT", "#2a2a3a", "#ffd25a", 512, 188), -0.6, 0.6, 1.86, { d: 0.02 });
        H.cart = B.dyn(B.grp(0, 0, 0, 0, 1)); B.box(0.62, 0.32, 0.62, GOLD, 0, 0.06, 0, { in: H.cart }); B.box(0.12, 0.42, 0.62, "#d8a02a", 0.32, 0.06, 0, { in: H.cart });
        for (const sx of [-0.2, 0.2]) for (const sz of [-0.3, 0.3]) B.cyl(0.07, 0.07, 0.05, "#2a2a30", sx, 0.02, sz, { in: H.cart, rx: PI / 2, seg: 12 });
        B.lamp(0, 6, 4, "#f0e0ff", 1.0, 22); B.lamp(0, 2.5, 2.5, "#ffd8f0", 1.2, 8);
      },
      // research office: a wall chart of twenty years of trading days, a desk with a piggy bank and coins
      lab: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#3a5a7a", floor: "carpet:#5a4a3a", w: 9, d: 7, h: 4.2, windows: [-3.4], door: false });
        H.grid = live(B, 3.6, 2.5, 0.9, 2.15, -3.43, gridPaint, { frame: "#2a2a30" });
        B.prop.desk({ x: -1.9, z: -1.4, w: 1.8 });
        H.pig = B.dyn(B.grp(-1.9, 0.81, -1.3, 0.5, 1));
        H.pigB = B.dyn(B.grp(-1.9, 0.81, -1.3, 0.5, 1));
        { const g = H.pigB, c = "#f4a3b8", s = 0.55; B.ball(0.5 * s, c, 0, 0.55 * s, 0, { in: g, sx: 1.25, sy: 0.95 }); B.cyl(0.14 * s, 0.16 * s, 0.14 * s, c, 0.62 * s, 0.5 * s, 0, { in: g, rz: PI / 2 });
          for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.cyl(0.08 * s, 0.09 * s, 0.25 * s, c, sx * 0.3 * s, 0, sz * 0.22 * s, { in: g }); for (const sz of [-1, 1]) B.cone(0.1 * s, 0.18 * s, c, 0.35 * s, 0.92 * s, sz * 0.2 * s, { in: g });
          for (const sz of [-1, 1]) B.ball(0.04 * s, "#241726", 0.5 * s, 0.68 * s, sz * 0.15 * s, { in: g }); }
        B.prop.coinStack({ x: -1.3, y: 0.81, z: -1.2, n: 6, r: 0.08 }); B.prop.lamp({ x: -2.6, y: 0.81, z: -1.6, kind: "desk", light: false });
        B.prop.plant({ x: 3.6, z: -2.9 }); B.prop.shelf({ x: -3.6, z: -3.0, w: 1.2, h: 1.8 });
        B.lamp(0.9, 3.6, -1.0, "#fff4e0", 1.3, 9); B.lamp(-1.9, 2.0, 0.2, "#ffe8c0", 0.9, 5);
      },
    },
    shots: (() => {
      const tCame = W(0, "came"), tCrash0 = W(0, "crash."), tBest0 = W(0, "best"),
        tOct = W(1, "October"), tEight = W(1, "eight."), tYoure = W(1, "You're"), tJoe = W(1, "Joe."), tBanks = W(1, "Banks"), tFailing = W(1, "failing."),
        tDrops = W(2, "drops"), tEighteen = W(2, "eighteen"), tA2 = W(2, "a"), tRecord = W(2, "record."),
        tFri = W(3, "Friday,"), tSell = W(3, "sell"), tAll = W(3, "all."), tYoull = W(3, "You'll"), tSafe3 = W(3, "safe."),
        tMon = W(4, "Monday,"), tRush = W(4, "rush"), tCash = W(4, "cash"), tAnd4 = W(4, "and"), tJumps = W(4, "jumps"), tEleven = W(4, "eleven"),
        tIts = W(5, "Its"), tSince = W(5, "since"), tThirty = W(5, "thirty-three."), tWithout = W(5, "Without"), tYou5 = W(5, "you."),
        tTwo6 = W(6, "Two"), tCrashes = W(6, "crashes"), tNine = W(6, "nine"),
        tWorst7 = W(7, "Worst"), tBest7 = W(7, "best"), tCrash7 = W(7, "crash."), tHow = W(7, "How?"),
        tYou8 = W(8, "You"), tRoller = W(8, "roller"), tJump = W(8, "jump"), tDrop = W(8, "drop,"), tAnd8 = W(8, "and"), tMiss8 = W(8, "miss"), tClimb = W(8, "climb."),
        tJP = W(9, "JP"), tTwenty = W(9, "twenty"),
        tSeven = W(10, "Seven"), tTwo10 = W(10, "two"), tWorst10 = W(10, "worst."),
        tMiss11 = W(11, "Miss"), tHalves = W(11, "halves."),
        tAnd12 = W(12, "And"), tCame12 = W(12, "came"), tOnce = W(12, "Once"), tSafe12 = W(12, "safe."),
        tIt13 = W(13, "It"), tBest13 = W(13, "best"), tGone = W(13, "gone."),
        tWould = W(14, "Would");

      const NIGHT = K.light("night", { hemi: 1.35 });
      const STORM = K.light("storm", { skyTop: "#2a3040", skyHor: "#5a6474", fog: "#4a5262", fogNear: 20, fogFar: 120, hemi: 1.3 });
      const DAWN = K.light("golden", { hemi: 1.45 });
      const NEON = K.backdrop("#4a2a7a", { hemi: 1.4 });
      const GOLDEN = K.light("golden", { hemi: 1.4 });

      const roof = (o = {}) => { H.lap.draw(o.lap ?? { curve: crash, ck: "c", t: 1, down: true, label: "DOW", ticker: "BANKS FAILING ▼" }); H.bag.visible = !!o.bag; };
      const wall = (o = {}) => { H.board.draw(o.b ?? {}); H.closed.visible = !!o.closed; H.closed.scale.setScalar(o.cs ?? 1); H.bags.forEach((g, i) => { g.visible = o.bags != null; if (o.bags != null) g.position.y = Math.max(0, 9 * (1 - E.easeIn(E.prog(o.bags, i * 3, i * 3 + 16)))); }); };
      const lake = (o = {}) => { H.boat.position.x = 1.2 + (o.boat ?? 0); H.sign.visible = o.sign != null; H.sign.position.y = -1.6 * (1 - (o.sign ?? 0)); H.rod.visible = !!o.rod; if (o.rod) { H.rod.position.set(o.rod[0], o.rod[1], o.rod[2]); } };
      const cartAt = (x, lift = 0) => { H.cart.position.set(x, TY(x) + 0.05 + lift, 0); H.cart.rotation.z = TA(x); };
      const grid = (o = {}) => H.grid.draw(o);
      const pig = (k) => { H.pig.visible = false; H.pigB.scale.setScalar(Math.max(0.05, k)); };
      const B18 = { big: "-18%", col: "#ff5a5a", sub: "WORST WEEK EVER", subCol: "#ff9a8a" };
      const B11 = { big: "+11%", col: "#5aff9a", sub: "BEST DAY SINCE 1933", subCol: "#ffd25a" };
      const B9 = { big: "-9%", col: "#ff5a5a", sub: "TWO DAYS LATER", subCol: "#ff9a8a" };

      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 70)); return { p: [0.6 + 0.9 * (1 - k), 1.1 + 2.0 * (1 - k), 0.9 + 4.6 * (1 - k)], t: [0.6, 0.86 + 0.3 * (1 - k), -0.76], fov: 44 }; };

      return [
        // 0 · frame 0: through the night over Joe's roof, the camera dives onto the laptop where the DOW line plunges; hook title
        { set: "roof", f: 0, light: NIGHT, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f),
          act: (S, u, f) => { roof({ lap: { curve: crash, ck: "c", t: 0.15 + 0.85 * E.prog(f, 0, 60), down: true, label: "DOW", ticker: "BANKS FAILING ▼" } });
            S.sfx("whoosh", 1); S.flash(f >= 18 && f < 22 ? 0.5 : 0); S.kick(18, 0.05);
            const c = hookCam(f), dl = Math.hypot(c.t[0] - c.p[0], c.t[1] - c.p[1], c.t[2] - c.p[2]), qq = 1.0 / dl;
            S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * qq, y: c.p[1] + (c.t[1] - c.p[1]) * qq + 0.26, z: c.p[2] + (c.t[2] - c.p[2]) * qq, w: 0.36, h: 0.09, text: "THE BEST DAY CAME MID-CRASH", bg: GOLD, col: INK, hold: true }); } },
        // 1 · came during a crash.: the line rockets up green; Joe beside the crate jumps back, shocked
        { set: "roof", word: [0, "came"], light: NIGHT, cam: CAM.fit([0.2, 1.1, -0.5], { w: 2.4, a0: -14, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { roof({ lap: { curve: spike, ck: "s", t: 0.8 + 0.2 * E.prog(f, tCame, tCrash0), down: false, label: "BEST DAY?!", ticker: "" } });
            S.actor("joe", { x: -0.35, z: -0.4, expr: f >= tCame + 6 ? "shock" : "nervous", prop: f >= tCame + 6 ? "fists" : "hold", look: 0.5 });
            S.pop("word", tCame + 4, 30, { x: 0.65, y: 1.6, z: -0.6, w: 0.9, h: 0.28, text: "BEST DAY?", col: GRN }); S.pop("impact", tCrash0, 22, { x: -0.3, y: 2.05, z: -0.4, w: 0.9, h: 0.3, text: "CRASH!" }); S.kick(tCrash0, 0.08); } },
        // 2 · October 2008.: whip to the Wall Street canyon in a storm at night; the board glows; label
        { set: "wall", word: [1, "October"], trans: "whip", dir: 1, light: STORM, coc: 1, cam: CAM.keys([[0, { p: [0.3, 3.4, 9.5], t: [0, 3.6, -8], fov: 46 }], [1, { p: [0.1, 2.6, 7.6], t: [0, 3.6, -8], fov: 44 }]]),
          act: (S, u, f) => { wall({ b: { big: "9,955", col: "#e9eef2", sub: "OCTOBER 2008" } }); S.flash(f >= tOct + 10 && f < tOct + 13 ? 0.45 : 0);
            S.pop("label", tOct + 2, 44, { x: 0, y: 2.2, z: 0, w: 2.4, h: 0.5, text: "WALL STREET · OCT 2008", bg: NAVY, col: GOLD, hold: true }); } },
        // 3 · You're Jumpy Joe.: cut to the roof; Joe close, jittery, YOU label
        { set: "roof", word: [1, "You're"], lead: 3, light: NIGHT, coc: 9, cam: CAM.fit([-0.3, 1.35, -0.4], { w: 1.4, a0: 10, a1: 4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { roof(); S.actor("joe", { x: -0.3, z: -0.4, expr: "nervous", prop: "hold", look: 0.6, tilt: 0.04 * Math.sin(f * 1.3) });
            S.pop("label", tJoe - 4, 36, { x: -0.3, y: 1.98, z: -0.2, w: 0.9, h: 0.22, text: "YOU: JUMPY JOE", bg: ORANGE, col: CREAM, hold: true }); S.pop("sweat", tJoe, 24, { x: 0.0, y: 1.6, z: -0.2, w: 0.16, h: 0.2 }); } },
        // 4 · Banks are failing.: whip to the temple-front bank; CLOSED slaps onto the doors; bankers clutch their heads
        { set: "wall", word: [1, "Banks"], trans: "whip", dir: -1, light: STORM, cam: CAM.fit([0, 1.8, -12.6], { w: 5.0, a0: -6, a1: 0, elev: 4, push: 0.06 }),
          act: (S, u, f) => { const hit = tFailing; wall({ closed: f >= hit, cs: Math.max(0.01, E.back(E.prog(f, hit, hit + 8))) }); S.kick(hit + 1, 0.12);
            S.actor("bk1", { x: -1.2, z: -11.6, expr: f >= hit ? "shock" : "nervous", prop: "fists", look: 0.3 }); S.actor("bk2", { x: 1.3, z: -11.8, expr: f >= hit ? "pained" : "nervous", prop: "hold", look: -0.3 });
            S.pop("impact", hit + 1, 26, { x: 0, y: 3.4, z: -14, w: 1.6, h: 0.5, text: "BANKS FAIL!" }); } },
        // 5 · In one week, the Dow drops eighteen percent,: insert on the giant board counting down to -18%
        { set: "wall", word: [2, "In"], light: STORM, coc: 9, cam: CAM.fit([0, 5.4, -6], { w: 5.0, a0: -6, a1: 3, elev: -4, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tDrops, tEighteen + 14)), v = Math.round(18 * k);
            wall({ b: f < tDrops ? { big: "THIS WEEK", col: "#e9eef2", sub: "OCT 6 - 10, 2008" } : { big: "-" + Math.max(1, v) + "%", col: "#ff5a5a", sub: "ONE WEEK", subCol: "#ff9a8a" } });
            S.pop("arrow", tDrops + 2, 34, { x: 2.7, y: 5.6, z: -5.8, w: 0.5, h: 1.0, dir: "down" }); } },
        // 6 · a record.: wide; bankers below the board; WORST WEEK EVER stamps on
        { set: "wall", word: [2, "a"], lead: 2, light: STORM, cam: CAM.fit([0, 3.0, -4.5], { w: 5.4, a0: 8, a1: 4, elev: 4, push: 0.05 }),
          act: (S, u, f) => { wall({ b: B18 }); S.actor("bk1", { x: -1.1, z: -3.6, expr: "shock", prop: "up", look: 0.3 }); S.actor("bk3", { x: 1.2, z: -3.8, expr: "pained", look: -0.3 }); S.kick(tRecord, 0.1);
            S.pop("impact", tRecord, 22, { x: 0, y: 2.6, z: -3.4, w: 1.6, h: 0.45, text: "RECORD!" }); } },
        // 7 · Friday, you sell it all.: whip back to the roof; Joe slams the key; SELL ALL; SOLD!
        { set: "roof", word: [3, "Friday,"], trans: "whip", dir: 1, light: NIGHT, cam: CAM.fit([0.15, 1.05, -0.5], { w: 2.0, a0: 18, a1: 10, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const sold = f >= tAll; roof({ lap: { curve: crash, ck: "c", t: 1, down: true, label: sold ? "SOLD: ALL" : "SELL ALL?", ticker: sold ? "CASH" : "FRIDAY", bg: sold ? "#5a1a1a" : "#13202b" } });
            S.actor("joe", { x: -0.25, z: -0.35, expr: sold ? "relief_open" : "stern", prop: f >= tSell ? "point" : "fists", look: 0.6 });
            S.kick(tAll, 0.1); S.pop("impact", tAll, 24, { x: 0.6, y: 1.55, z: -0.6, w: 0.8, h: 0.3, text: "SOLD!" }); S.pop("label", tFri, 30, { x: -0.3, y: 2.05, z: -0.3, w: 0.7, h: 0.2, text: "FRIDAY", bg: CREAM, col: INK, hold: true }); } },
        // 8 · You'll come back when it's safe.: Joe with his bag and fishing rod heads off; bubble
        { set: "roof", word: [3, "You'll"], lead: 2, light: NIGHT, cam: CAM.fit([-1.4, 1.2, 0.6], { w: 2.6, a0: -8, a1: -2, elev: 3, push: 0.06 }),
          act: (S, u, f) => { roof(); S.actor("joe", { x: -0.8 - 0.9 * E.ss(u), z: 0.6, expr: "smile_closed", prop: "hold", mode: "stroll", phase: f * 0.05, look: 0.2 });
            S.say("Back when it's safe!", tYoull - 2, 40, { x: -1.2, y: 2.2, z: 0.8, w: 1.3, h: 0.42, tail: "left" }); } },
        // 9 · Monday, governments rush cash to the banks,: dissolve to the same street at a gold sunrise; money bags rain onto the bank steps
        { set: "wall", word: [4, "Monday,"], trans: "dissolve", light: DAWN, cam: CAM.keys([[0, { p: [0.8, 1.3, 1.5], t: [0, 3.2, -13], fov: 46 }], [1, { p: [0.4, 1.4, 0.2], t: [0, 3.2, -13], fov: 46 }]]),
          act: (S, u, f) => { wall({ bags: f - tRush + 4, b: B18 }); S.actor("bk2", { x: -1.7, z: -10.2, expr: f >= tCash ? "grin" : "neutral", prop: "up", look: 0.4 });
            S.pop("label", tMon, 40, { x: 0, y: 1.2, z: -8, w: 1.5, h: 0.4, text: "MONDAY", bg: GOLD, col: INK, hold: true });
            for (let i = 0; i < 4; i++) S.pop("dollar", tCash + i * 4, 20, { x: -1.5 + i, y: 2.6, z: -10.5, w: 0.3, h: 0.3, rise: 0.6, sfx: i === 0 }); } },
        // 10 · and the Dow jumps eleven percent.: the board flips from red to green +11%; arrow up; confetti
        { set: "wall", word: [4, "and"], lead: 2, light: DAWN, coc: 9, cam: CAM.fit([0, 5.4, -6], { w: 5.0, a0: 6, a1: -2, elev: -4, push: 0.1 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tJumps, tEleven + 12)), v = Math.round(11 * k); wall({ bags: 99, b: f < tJumps ? B18 : { big: "+" + v + "%", col: "#5aff9a", sub: "MONDAY", subCol: "#ffd25a" } });
            S.pop("arrow", tJumps + 2, 34, { x: 2.7, y: 5.2, z: -5.8, w: 0.5, h: 1.0, dir: "up" }); S.pop("confetti", tEleven, 30, { x: 0, y: 6.4, z: -5.6, w: 4.0, h: 1.6 }); } },
        // 11 · Its best day since 1933.: wide: the bankers cheer under the board; BEST DAY SINCE 1933
        { set: "wall", word: [5, "Its"], light: DAWN, cam: CAM.fit([0, 3.0, -4.6], { w: 5.6, a0: -8, a1: -3, elev: 5, push: 0.05 }),
          act: (S, u, f) => { wall({ bags: 99, b: B11 }); S.actor("bk1", { x: -1.4, z: -3.6, expr: "laugh", prop: "up", look: 0.3 }); S.actor("bk2", { x: 0.1, z: -3.9, expr: "grin", prop: "wave", wave: (f * 0.08) % 1 }); S.actor("bk3", { x: 1.5, z: -3.7, expr: "laugh", prop: "fists", look: -0.3 });
            S.pop("confetti", tIts, 50, { x: 0, y: 3.4, z: -3.6, w: 4.0, h: 1.6 }); S.pop("label", tSince, 40, { x: 0, y: 2.45, z: -3.2, w: 2.2, h: 0.4, text: "BEST SINCE 1933", bg: GRN, col: "#ffffff", hold: true }); } },
        // 12 · Without you.: whip to the quiet lake; Joe dozes on the pier with his rod; zz
        { set: "lake", word: [5, "Without"], trans: "whip", dir: 1, light: "spring", cam: CAM.fit([0.1, 1.5, -9.0], { w: 2.8, a0: 14, a1: 8, elev: 4, push: 0.06 }),
          act: (S, u, f) => { lake(); S.actor("joe", { x: 0.0, y: 0.8, z: -9.2, expr: "smile_closed", prop: "hold", look: 0.3 });
            S.pop("zz", tWithout + 2, 40, { x: 0.4, y: 2.6, z: -9.0, w: 0.5, h: 0.5 }); S.pop("word", tYou5, 26, { x: -0.4, y: 2.4, z: -9.0, w: 1.0, h: 0.3, text: "WITHOUT YOU", col: CREAM }); } },
        // 13 · Two days later, the market crashes nine percent.: smash to the street in the storm; the board crashes to -9%; a banker falls
        { set: "wall", word: [6, "Two"], trans: "smash", light: STORM, cam: CAM.fit([0, 3.4, -5.0], { w: 5.4, a0: 10, a1: 4, elev: 2, push: 0.07 }),
          act: (S, u, f) => { wall({ b: f < tCrashes ? { big: "OCT 15", col: "#e9eef2", sub: "TWO DAYS LATER" } : B9 }); S.flash(f >= tCrashes && f < tCrashes + 3 ? 0.5 : 0); S.kick(tCrashes + 1, 0.14);
            S.actor("bk1", { x: -1.2, z: -3.6, expr: f >= tCrashes ? "dazed" : "nervous", mode: f >= tNine ? "fall" : "stand", look: 0.3 }); S.actor("bk3", { x: 1.3, z: -3.8, expr: f >= tCrashes ? "shock" : "nervous", prop: "fists", look: -0.3 });
            S.pop("impact", tCrashes + 1, 26, { x: 0, y: 2.6, z: -3.4, w: 1.6, h: 0.45, text: "CRASH!" }); } },
        // 14 · Worst week, best day, crash.: close on the board flipping -18% / +11% / -9%
        { set: "wall", word: [7, "Worst"], light: (u) => K.mixLight(STORM, DAWN, 0), coc: 10, cam: CAM.fit([0, 5.5, -6], { w: 4.2, a0: -4, a1: 4, elev: -3, push: 0.08 }),
          act: (S, u, f) => { wall({ b: f < tBest7 ? B18 : f < tCrash7 ? B11 : B9 }); S.kick(tBest7, 0.05); S.kick(tCrash7, 0.05); S.sfx("tick", tBest7); S.sfx("tick", tCrash7); } },
        // 15 · How?: the lake pier; Joe reads the paper, shrugs; question marks
        { set: "lake", word: [7, "How?"], lead: 3, light: "spring", coc: 9, cam: CAM.fit([0, 1.6, -9.0], { w: 1.8, a0: -10, a1: -4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { lake(); S.actor("joe", { x: 0, y: 0.8, z: -9.0, expr: "pained", prop: "shrug", look: 0 });
            S.pop("question", tHow, 26, { x: -0.45, y: 2.55, z: -8.8, w: 0.3, h: 0.4 }); S.pop("question", tHow + 4, 22, { x: 0.45, y: 2.65, z: -8.8, w: 0.3, h: 0.4, sfx: false }); } },
        // 16 · You see, it's a roller coaster:: push through into the neon coaster stage; Joe in the cart at the top
        { set: "coaster", word: [8, "You"], trans: "zoom", light: NEON, cam: CAM.keys([[0, { p: [0, 2.6, 13.5], t: [0, 2.3, 0], fov: 46 }], [1, { p: [-1.9, 3.6, 5.6], t: [-2.2, 3.4, 0], fov: 46 }]]),
          act: (S, u, f) => { const x = -2.7 + 0.5 * E.ss(u); cartAt(x); S.actor("joe", { x: x - 0.05, y: TY(x) - 0.25, z: -0.05, expr: f >= tRoller ? "grin" : "smile", prop: "up", scale: 0.6, look: 0.3 });
            S.pop("label", tRoller, 40, { x: -0.2, y: 5.0, z: 0.5, w: 2.2, h: 0.45, text: "ROLLER COASTER", bg: "#ff5ab8", col: "#ffffff", hold: true }); } },
        // 17 · jump off at the steepest drop,: the cart dives into the WORST DAYS drop; Joe leaps out screaming and lands on EXIT
        { set: "coaster", word: [8, "jump"], lead: 2, light: NEON, cam: CAM.fit([-1.2, 1.9, 0.4], { w: 3.6, a0: -8, a1: -2, elev: 3, push: 0.06 }),
          act: (S, u, f) => { const x = -2.2 + 1.8 * E.easeIn(E.prog(f, tJump, tDrop + 6)); cartAt(x);
            const k = E.prog(f, tJump + 6, tDrop + 8), jx = -1.9 + 1.3 * k, jy = (1 - k) * (TY(-1.9) - 0.25) + k * 0.35 + 1.4 * Math.sin(PI * k);
            if (f < tJump + 6) S.actor("joe", { x: x - 0.05, y: TY(x) - 0.25, z: -0.05, expr: "shock", prop: "up", scale: 0.6 });
            else S.actor("joe", { x: jx, y: jy, z: f >= tDrop + 8 ? 1.4 : 0.6, expr: f >= tDrop + 8 ? "relief_open" : "shock", prop: f >= tDrop + 8 ? "hold" : "up", scale: 0.6, look: 0.4 });
            S.say("I'm out!", tJump, 30, { x: -1.6, y: 4.6, z: 0.6, w: 0.9, h: 0.36, tail: "right" }); S.kick(tDrop + 8, 0.06); S.pop("puff", tDrop + 8, 14, { x: -0.6, y: 0.4, z: 1.6, w: 0.6, h: 0.3, sfx: false }); } },
        // 18 · and you miss the steepest climb.: the empty cart rockets up the BEST DAYS climb; fireworks; Joe on the EXIT platform droops
        { set: "coaster", word: [8, "and"], lead: 2, light: NEON, cam: CAM.fit([0.4, 2.3, 0.6], { w: 4.6, a0: 8, a1: 3, elev: 3, push: 0.05 }),
          act: (S, u, f) => { const x = Math.min(2.7, 0.0 + 2.7 * E.easeOut(E.prog(f, tAnd8, tClimb + 10))); cartAt(x);
            S.actor("joe", { x: -0.6, y: 0.35, z: 1.4, expr: f >= tMiss8 ? "pained" : "neutral", prop: f >= tMiss8 ? "shrug" : "hold", scale: 0.6, look: 0.6 });
            S.pop("stars", tClimb, 30, { x: 2.4, y: 4.9, z: 0.3, w: 1.4, h: 0.8 }); S.pop("confetti", tClimb, 34, { x: 1.8, y: 5.0, z: 0.3, w: 2.4, h: 1.0 });
            S.pop("word", tMiss8 + 2, 30, { x: 0.6, y: 3.3, z: 0.8, w: 1.2, h: 0.36, text: "MISSED!", col: GOLD }); } },
        // 19 · JP Morgan studied twenty years of stocks.: dissolve to the research office; the analyst at the wall chart
        { set: "lab", word: [9, "JP"], trans: "dissolve", light: "office", cam: CAM.fit([0.4, 1.8, -2.4], { w: 4.4, a0: -10, a1: -3, elev: 4, push: 0.06 }),
          act: (S, u, f) => { grid({ k: 0 }); pig(1); S.actor("ana", { x: -1.4, z: -2.6, expr: "smile", prop: "point", look: 0.5 });
            S.pop("label", tTwenty, 44, { x: 0.9, y: 3.75, z: -3.2, w: 2.0, h: 0.38, text: "20 YEARS · S&P 500", bg: NAVY, col: CREAM, hold: true }); } },
        // 20 · Seven of the ten best days: insert on the chart; red worst days and green best days light up in pairs
        { set: "lab", word: [10, "Seven"], lead: 2, light: "office", coc: 10, cam: CAM.fit([0.9, 2.15, -3.4], { w: 3.9, a0: -4, a1: 3, elev: 0, push: 0.06 }),
          act: (S, u, f) => { grid({ k: Math.min(1, E.prog(f, tSeven, tTwo10 + 4)) }); pig(1); H.pigB.visible = false;
            S.pop("label", tSeven + 2, 40, { x: 0.9, y: 3.6, z: -3.2, w: 1.3, h: 0.36, text: "7 OF 10", bg: GRN, col: "#ffffff", hold: true }); } },
        // 21 · came within two weeks of the ten worst.: closer: blue boxes ring each red-green pair; 2 WEEKS
        { set: "lab", word: [10, "two"], lead: 2, light: "office", coc: 10, cam: CAM.fit([0.5, 2.3, -3.4], { w: 2.4, a0: 6, a1: 0, elev: 0, push: 0.08 }),
          act: (S, u, f) => { grid({ k: 1, br: f >= tTwo10 + 4 }); pig(1); H.pigB.visible = false;
            S.pop("label", tTwo10 + 4, 40, { x: 0.5, y: 3.15, z: -3.2, w: 1.1, h: 0.3, text: "2 WEEKS", bg: NAVY, col: GOLD, hold: true }); S.pop("exclaim", tWorst10, 20, { x: 1.5, y: 2.6, z: -3.2, w: 0.2, h: 0.35 }); } },
        // 22 · Miss those ten days, your money nearly halves.: the piggy bank on the desk shrinks to half with a puff
        { set: "lab", word: [11, "Miss"], lead: 2, light: "office", coc: 10, cam: CAM.fit([-1.9, 1.15, -1.3], { w: 1.4, a0: 12, a1: 6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { grid({ k: 1, br: true }); pig(1 - 0.48 * E.back(E.prog(f, tHalves, tHalves + 8)));
            S.kick(tHalves, 0.08); S.pop("puff", tHalves, 16, { x: -1.9, y: 1.2, z: -1.1, w: 0.7, h: 0.4 }); S.pop("label", tHalves + 2, 34, { x: -1.9, y: 1.75, z: -1.1, w: 0.9, h: 0.24, text: "NEARLY HALF", bg: RED, col: CREAM, hold: true }); } },
        // 23 · And yes, you came back. Once it felt safe.: whip to the lake in warm sun; Joe strolls back up the pier; ALL CLEAR rises
        { set: "lake", word: [12, "And"], trans: "whip", dir: -1, light: GOLDEN, cam: CAM.fit([-0.6, 1.3, -4.0], { w: 3.4, a0: -16, a1: -8, elev: 4, push: 0.05 }),
          act: (S, u, f) => { lake({ sign: E.back(E.prog(f, tOnce, tSafe12 + 4)) }); S.actor("joe", { x: 0.0, y: 0.8, z: -2.6 - 1.4 * E.ss(u), expr: f >= tSafe12 ? "smile" : "smile_closed", prop: "hold", mode: "stroll", phase: f * 0.05, look: -0.3 });
            S.pop("word", tSafe12, 30, { x: -1.6, y: 2.5, z: -2.2, w: 0.9, h: 0.3, text: "SAFE!", col: GRN }); } },
        // 24 · It felt safe: down the pier the BEST DAYS boat starts to pull away; Joe spots it
        { set: "lake", word: [13, "It"], lead: 2, light: GOLDEN, cam: CAM.fit([0.6, 1.4, -10.8], { w: 4.2, a0: 10, a1: 6, elev: 4, push: 0.05 }),
          act: (S, u, f) => { lake({ boat: 0.8 * E.prog(f, tIt13, tBest13 + 10) }); S.actor("joe", { x: -0.1, y: 0.8, z: -8.6, expr: f >= tIt13 + 8 ? "shock" : "smile", prop: f >= tIt13 + 8 ? "point" : "hold", look: 0.5 });
            S.pop("smoke", tIt13 + 4, 30, { x: -0.2, y: 0.6, z: -13.0, w: 0.8, h: 0.5, sfx: false }); } },
        // 25 · because the best days were gone.: the boat speeds off; Joe runs to the end of the pier and drops into the lake on "gone."
        { set: "lake", word: [13, "best"], lead: 2, light: GOLDEN, cam: CAM.fit([1.4, 1.3, -11.4], { w: 4.2, a0: -14, a1: -9, elev: 5, push: 0.05 }),
          act: (S, u, f) => { const hit = tGone + 2, bx = 0.8 + 4.5 * E.easeIn(E.prog(f, S.a, hit + 10)); lake({ boat: bx });
            const run = E.prog(f, S.a, hit - 2), jz = -9.0 - 2.0 * run;
            S.actor("joe", { x: 0.1, y: f >= hit ? 0.05 : 0.8, z: jz, expr: f >= hit ? "dazed" : "shock", prop: f >= hit ? null : "up", mode: f >= hit ? "fall" : "stroll", phase: f * 0.09, look: 0.5 });
            S.say("Wait for me!", S.a + 2, 30, { x: -0.3, y: 2.4, z: -10.0, w: 1.0, h: 0.38, tail: "right" });
            S.kick(hit, 0.2); S.pop("impact", hit, 28, { x: 0.4, y: 1.9, z: -10.8, w: 1.2, h: 0.42, text: "GONE!" }); S.pop("burst", hit, 16, { x: 0.1, y: 0.4, z: -11.0, w: 1.0, h: 0.7, sfx: "splash" });
            S.pop("speed", tBest13 + 4, 26, { x: 1.2 + bx - 1.4, y: 0.6, z: -13.0, w: 1.2, h: 0.5, dir: -1 }); } },
        // 26 · question shot: Joe's rooftop by day; Joe in the lower half faces camera and points up at the card
        { set: "roof", word: [14, "Would"], light: "day", steady: true, cam: CAM.fit([-1.0, 1.0, 0.8], { w: 3.0, a0: -10, a1: -8, elev: 2, push: 0.03, dy: 0.7 }),
          act: (S, u, f) => { roof({ lap: { curve: spike, ck: "s", t: 1, down: false, label: "DOW", ticker: "" } }); S.actor("joe", { x: -1.0, z: 0.8, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
