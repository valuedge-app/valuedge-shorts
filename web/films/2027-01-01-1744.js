// "Paid for the Boredom" — the low-volatility anomaly.
// Baker, Bradley & Wurgler, "Benchmarks as Limits to Arbitrage: Understanding the Low-Volatility Anomaly" (Financial Analysts
// Journal 2011; NYU working paper 2009): US stocks (CRSP) sorted monthly into five volatility groups, Jan 1968 - Dec 2008;
// $1 in the calmest fifth grew to $59.55 (working paper $56.38), $1 in the wildest fifth ended at 58 cents (wp $0.61).
// Explanations: lottery preference, representativeness, overconfidence, fixed-benchmark mandates. First reported by
// Haugen & Heins (1972 paper, JFQA 1975). Invented for illustration: Rollercoaster Rick, "you", the jars, every set.
// The researchers are never shown or named on screen; no living person depicted; no real company or logo.
// Worlds: a night carnival (roller coaster vs merry-go-round), a 1968 mustard kitchen (two jars, wall phone, textbook),
// a 2008 night office (glowing screens, printer), a corner-store lottery counter, a purple auction stage (metaphor: bidders
// pump the price of a golden WILD STOCK ticket while a grey CALM STOCK box sits cheap), a 1970s house party (disco ball).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#c8322c", GREEN = "#2f8a4e", PURP = "#5a2a78", GREY = "#8a8a94";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, sub) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    let z = H0 * (sub ? 0.36 : 0.56); const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width; if (m > 930) { z *= 930 / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * (sub ? 0.38 : 0.54));
    if (sub) { let z2 = H0 * 0.22; c.font = `bold ${Math.round(z2)}px Georgia, serif`; const m2 = c.measureText(sub).width; if (m2 > 900) { z2 *= 900 / m2; c.font = `bold ${Math.round(z2)}px Georgia, serif`; } c.fillText(sub, 512, H0 * 0.74); }
    return tex(B, cv); };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col });

  // roller-coaster path (x along the track, fixed z)
  const TZ = -5;
  const py = (x) => 0.9 + 4.8 * Math.exp(-(((x + 4) / 2.4) ** 2)) + 2.0 * Math.exp(-(((x - 4.5) / 1.8) ** 2));
  const car = (s) => { const x = -10 + 20 * s, d = (py(x + 0.05) - py(x - 0.05)) / 0.1; return { x, y: py(x) + 0.12, z: TZ, a: Math.atan(d) }; };
  const CX = 4.2, CZ = 1.6; // merry-go-round centre

  return {
    cast: {
      you: { jacket: "#3a7a5a", pants: "#3a3a52", boots: "#2a1a14", hat: "hair", hair: "#5a3a24", skin: "#f0c8a0", buttons: "#f2c14e" },
      rick: { jacket: "#e0502c", pants: "#2a3a6a", boots: "#1a1a1e", hat: "cap", cap: "#f2c14e", skin: "#f5c9a0", moustache: "#5a3a24", buttons: "#ffffff" },
      m1: { jacket: "#4a4a8a", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#2a1a14", skin: "#c99067" },
      m2: { jacket: "#8a3a6a", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#e8c060", skin: "#f5d0b0", dress: "#8a3a6a" },
      m3: { jacket: "#6a5a2a", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#8a5a3a" },
    },
    sets: {
      // night carnival: a roller coaster at the back, a striped merry-go-round in front, strings of bulbs
      fair: (B) => {
        B.set.landscape({ kind: "meadow", count: 10, clear: 16, seed: 4 });
        B.box(40, 0.02, 24, "dirt", 0, 0, -2, { cast: false });
        const RC = "#c8322c", SUP = "metal:#d8d4c8";
        for (let i = 0; i < 80; i++) { const x0 = -10 + i * 0.25, x1 = x0 + 0.25, y0 = py(x0), y1 = py(x1), L = Math.hypot(0.25, y1 - y0), a = Math.atan2(y1 - y0, 0.25);
          for (const dz of [-0.36, 0.36]) { const m = B.box(L + 0.02, 0.07, 0.08, RC, 0, 0, 0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, TZ + dz); m.rotation.z = a; }
          if (i % 2 === 0) { const m = B.box(0.06, 0.04, 0.86, "planks:#6a4630", 0, 0, 0); m.position.set(x0, y0 - 0.04, TZ); }
          if (i % 5 === 0) for (const dz of [-0.36, 0.36]) B.cyl(0.05, 0.05, y0, SUP, x0, 0, TZ + dz, { seg: 8 }); }
        H.car = B.dyn(B.grp(0, 0, TZ, 0, 1)); B.box(1.1, 0.42, 0.8, "#f2c14e", 0, 0, 0, { in: H.car }); B.box(0.2, 0.55, 0.8, RC, 0.5, 0, 0, { in: H.car }); B.box(0.9, 0.08, 0.82, "#1d1a2a", -0.05, 0.42, 0, { in: H.car });
        H.rcSign = B.prop.bulbSign({ x: -4, y: 0.2, z: TZ - 1.4, w: 3.2, h: 0.8, text: "THE WILD ONE", bg: "#2a1a2a", fg: "#ffd84a" });
        // merry-go-round
        H.mgr = B.dyn(B.grp(CX, 0, CZ, 0, 1));
        B.cyl(2.3, 2.35, 0.28, "planks:#c89a5a", 0, 0, 0, { in: H.mgr, seg: 32 }); B.cyl(0.14, 0.14, 3.0, "metal:#e8c060", 0, 0.28, 0, { in: H.mgr });
        B.cone(2.7, 1.1, "stripes:#c8322c:#f4efe2", 0, 3.2, 0, { in: H.mgr, seg: 24 }); B.cyl(2.72, 2.72, 0.2, "#f2c14e", 0, 3.05, 0, { in: H.mgr, seg: 32 });
        for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2, x = 1.7 * Math.sin(a), z = 1.7 * Math.cos(a);
          B.cyl(0.03, 0.03, 2.8, "metal:#e8c060", x, 0.28, z, { in: H.mgr, seg: 8 });
          const hg = B.grp(x, 0.75, z, a + PI / 2, 1, H.mgr); const hc = ["#f4efe2", "#3a6aa8", "#e0b030", "#c8322c", "#2f8a4e", "#f4efe2"][i];
          B.box(0.62, 0.26, 0.2, hc, 0, 0, 0, { in: hg }); B.box(0.16, 0.34, 0.16, hc, 0.32, 0.18, 0, { in: hg }); B.box(0.26, 0.14, 0.14, hc, 0.42, 0.44, 0, { in: hg });
          for (const lx of [-0.22, 0.22]) B.box(0.06, 0.4, 0.06, hc, lx, -0.38, 0, { in: hg }); }
        for (let i = 0; i < 16; i++) { const a = (i / 16) * PI * 2; B.ball(0.06, glow(B, i % 2 ? "#ffe27a" : "#ff8a6a"), 2.72 * Math.sin(a), 3.1, 2.72 * Math.cos(a), { in: H.mgr, cast: false }); }
        B.prop.bulbSign({ x: CX, y: 4.35, z: CZ, w: 2.6, h: 0.6, text: "MERRY-GO-ROUND", bg: "#2a1a2a", fg: "#ffd84a" });
        // strings of bulbs and lamp posts
        for (let s = 0; s < 3; s++) for (let i = 0; i < 18; i++) { const x = -9 + i, z = -1.6 + s * 3.4; B.ball(0.05, glow(B, ["#ffe27a", "#ff8a6a", "#8ad0ff"][(i + s) % 3]), x, 3.3 - 0.25 * Math.sin((i / 17) * PI), z, { cast: false }); }
        for (const [x, z] of [[-9, -1.6], [9, -1.6], [-9, 5.2], [9, 5.2]]) B.prop.lampPost({ x, z });
        B.prop.crate({ x: 1.0, z: 4.0, size: 0.6, label: "POPCORN" });
        H.bag = B.dyn(B.prop.moneyBag({ x: 0, y: 6, z: 0, size: 0.7 })); H.bag.visible = false; H.bag.userData.base.v = false;
        B.lamp(0, 4, 4, "#ffd59a", 5, 14); B.lamp(-4, 6, -3, "#ff8a6a", 4, 14); B.lamp(CX, 2.6, CZ + 2.5, "#ffe2a0", 4, 10);
      },
      // 1968 kitchen: mustard wallpaper, green floor, two jars on the table, a wall phone
      kitchen: (B) => {
        B.set.room({ style: "kitchen", wall: "wallpaper:#d89a3a", floor: "tiles:#f4efe2:#6a8a3a", w: 9, d: 7, h: 3.2, windows: [1.9], door: false });
        B.prop.table({ x: 0, z: 0.2, w: 1.6, d: 0.95, h: 0.78, col: "#e8e0c8" }); B.prop.chair({ x: -1.1, z: 0.2, ry: PI / 2 }); B.prop.chair({ x: 1.1, z: 0.2, ry: -PI / 2 });
        const jar = (x, lab, col) => { B.cyl(0.16, 0.16, 0.36, "#cfe8f0", x, 0.78, 0.35, { seg: 20 }); B.cyl(0.17, 0.17, 0.06, "metal:#c8c0a8", x, 1.14, 0.35, { seg: 20 });
          B.plate(0.3, 0.13, fit(B, lab, col, CREAM, 0.3, 0.13), x, 0.98, 0.52, { d: 0.01 }); };
        jar(-0.38, "CALM", GREEN); jar(0.38, "WILD", RED);
        H.stack = B.prop.coinStack({ x: -0.02, y: 0.78, z: 0.62, r: 0.09, n: 16 }); H.stack.coins.forEach((c, i) => { if (i > 0) { c.visible = false; c.userData.base.v = false; } });
        H.few = [0, 1, 2].map((i) => B.dyn(B.prop.coin({ x: 0.72 + i * 0.1, y: 0.8, z: 0.55, r: 0.05 })));
        // fridge, stove, cabinets, clock
        B.box(0.8, 1.8, 0.7, "#e8e8d8", -3.6, 0, -2.9); B.box(0.9, 0.92, 0.65, "#d8d0c0", -2.6, 0, -3.0); B.box(0.8, 0.02, 0.5, "#2a2a2a", -2.6, 0.92, -3.0);
        for (const x of [2.6, 3.5]) { B.box(0.85, 0.9, 0.6, "#6a8a3a", x, 0, -3.05); B.box(0.85, 0.7, 0.35, "#6a8a3a", x, 2.0, -3.3); }
        B.prop.clock({ x: 0.2, y: 2.5, z: -3.45, r: 0.3 });
        // wall phone + tangled cord
        B.box(0.26, 0.42, 0.14, "#e8c84a", -1.5, 1.45, -3.42);
        H.cord = []; for (let i = 0; i < 46; i++) { const t = i / 45, a = t * PI * 9, y = 1.42 - t * 0.85; const b = B.dyn(B.ball(0.03, "#e8c84a", -1.5 + 0.3 * Math.sin(a) * Math.min(1, t * 4), y, -3.1 + 0.3 * Math.cos(a) * Math.min(1, t * 4) + t * 0.5, { cast: false })); b.visible = false; b.userData.base.v = false; H.cord.push(b); }
        // the textbook
        H.book = B.dyn(B.grp(0, 0.78, -0.05, 0, 1)); B.box(0.78, 0.14, 0.56, "#2a5a8a", 0, 0, 0, { in: H.book });
        B.plate(0.72, 0.5, fit(B, "MORE RISK =", "#f6f0e0", INK, 0.72, 0.5, "MORE REWARD"), 0, 0.15, 0, { in: H.book, d: 0.01, rx: -PI / 2 }); H.book.visible = false; H.book.userData.base.v = false;
        B.prop.lamp({ kind: "hang", x: 0, y: 3.2, z: 0.2, intensity: 2.6 });
      },
      // 2008 office at night: screens, a printer, three empty chairs
      office: (B) => {
        B.set.room({ style: "modern", w: 9, d: 7, h: 3.2, windows: [-2.6, 0, 2.6], lit: true, door: false });
        B.prop.desk({ x: 0, z: -1.4, w: 2.6, col: "#e8e6e2" });
        H.scr = B.prop.screen({ x: 0, y: 0.81, z: -1.6, w: 1.1, h: 0.66, bg: "#0e1a2a", line: "#4fd18b", ticker: "CALM vs WILD", t: 1, stand: false });
        for (const x of [-0.9, 0, 0.9]) B.prop.chair({ x, z: -0.6, ry: PI });
        B.box(0.6, 0.35, 0.5, "#d8d4cc", 2.0, 0.78, -1.5); B.box(0.5, 0.02, 0.2, "#f6f0e0", 2.0, 1.13, -1.35);
        B.prop.plant({ x: -3.6, z: -2.8 }); B.prop.lamp({ kind: "desk", x: -1.0, y: 0.81, z: -1.6, intensity: 2.4 });
        B.plate(1.3, 0.38, fit(B, "2008", INK, GOLD, 1.3, 0.38), -2.6, 2.75, -3.45, { d: 0.03 });
      },
      // corner store: lottery counter with a bulb sign, shelves, a jackpot poster
      store: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#e8d8b8", floor: "tiles:#e8e6e2:#8a3a3a", w: 9, d: 7, h: 3.2, door: false });
        B.prop.counter({ x: 0, z: -1.6, w: 3.4, h: 1.0, col: "planks:#8a5a34" });
        for (let r = 0; r < 3; r++) { B.box(4.6, 0.05, 0.4, "planks:#6a4630", 0, 0.9 + r * 0.6, -3.25); for (let i = 0; i < 10; i++) B.box(0.28, 0.36, 0.25, ["#c8322c", "#3a6aa8", "#e0b030", "#2f8a4e"][(i + r) % 4], -2.1 + i * 0.47, 0.95 + r * 0.6, -3.25); }
        B.prop.bulbSign({ x: 0, y: 2.55, z: -3.0, w: 2.4, h: 0.55, text: "LOTTERY", bg: "#2a1a2a", fg: "#ffd84a" });
        B.prop.poster({ x: 3.4, y: 1.0, z: -3.45, w: 1.0, h: 1.3, text: "JACKPOT!", bg: GOLD, fg: RED });
        H.tix = [0, 1, 2].map((i) => B.plate(0.34, 0.2, fit(B, "TICKET", GOLD, INK, 0.34, 0.2), -0.5 + i * 0.5, 1.02, -1.5, { d: 0.01, rx: -PI / 2 }));
        B.lamp(0, 3, 0.5, "#fff0d0", 4, 10);
      },
      // metaphor: auction stage — golden WILD STOCK ticket vs a grey CALM STOCK box
      auction: (B) => {
        B.set.stage({ floor: "#3a2a4a", back: "#4a2a66" });
        B.prop.pedestal({ x: -1.3, z: -1.0, r: 0.8, h: 0.6, col: "#f4efe2", trim: GOLD });
        H.tk = B.dyn(B.grp(-1.3, 0.6, -1.0, 0, 1)); B.plate(1.5, 0.85, fit(B, "WILD STOCK", GOLD, RED, 1.5, 0.85, "★ JACKPOT? ★"), 0, 0.6, 0, { in: H.tk, d: 0.06, edge: "#c9a44a" });
        H.tags = ["$1", "$2", "$3", "$4"].map((t, i) => { const p = B.dyn(B.plate(0.6, 0.34, fit(B, t, i > 1 ? RED : CREAM, i > 1 ? CREAM : INK, 0.6, 0.34), -1.3, 2.05, -0.95, { d: 0.02 })); p.visible = i === 0; p.userData.base.v = i === 0; return p; });
        B.prop.pedestal({ x: 1.6, z: -1.2, r: 0.6, h: 0.45, col: "#b8b8c0", trim: "#7a7a84" });
        B.box(0.7, 0.6, 0.6, "#9a9aa4", 1.6, 0.45, -1.2); B.plate(0.62, 0.22, fit(B, "CALM STOCK", "#6a6a74", CREAM, 0.62, 0.22), 1.6, 0.75, -0.89, { d: 0.01 });
        B.plate(0.44, 0.26, fit(B, "$1", CREAM, INK, 0.44, 0.26), 1.6, 1.3, -1.15, { d: 0.02 });
        B.lamp(-1.3, 3.5, 1.5, "#ffe8b0", 7, 9); B.lamp(1.6, 3, 1.5, "#a8b0d8", 2, 8);
      },
      // 1970s house party: disco ball, punch bowl, orange lamp light
      party: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#7a4a8a", floor: "carpet:#c87a3a", w: 10, d: 7, h: 3.2, windows: [-2.8], door: false });
        H.disco = B.dyn(B.grp(0, 2.7, -0.6, 0, 1)); B.ball(0.3, "metal:#e8e8f0", 0, 0, 0, { in: H.disco, seg: 10 }); B.cyl(0.01, 0.01, 0.5, "#2a2a2a", 0, 0, 0, { in: H.disco });
        B.prop.table({ x: -2.4, z: -2.2, w: 1.4, d: 0.7 }); B.cyl(0.25, 0.15, 0.2, "#e8a0b0", -2.4, 0.78, -2.2, { seg: 16 });
        B.box(2.2, 0.5, 0.8, "#c8a040", 2.6, 0, -2.6); B.box(2.2, 0.5, 0.2, "#c8a040", 2.6, 0.5, -2.9);
        B.prop.plant({ x: 4.2, z: -3.0 }); B.prop.lamp({ kind: "floor", x: -4.0, z: -2.6, intensity: 2.4 });
        B.lamp(-2, 2.6, 1, "#ff7ac8", 3, 9); B.lamp(2, 2.6, 1, "#7ad8ff", 3, 9);
      },
    },
    shots: (() => {
      const NIGHT = K.light("night", { hemi: 2.0 }), KIT = K.light("interior", { hemi: 1.9 }), KIT2 = K.light("golden", { hemi: 1.9 });
      const OFF = K.light("office", { hemi: 1.7 }), SHOP = K.light("interior", { hemi: 2.0 }), STAGE = K.backdrop("#4a2a66", { hemi: 1.8 }), PARTY = K.light("neon", { hemi: 1.8 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const spinMgr = (f, f0 = 0) => (H.mgr.rotation.y = (f - f0) * 0.008);
      // you riding horse i on the merry-go-round
      const onHorse = (f, f0) => { const a = (f - f0) * 0.008; return { x: CX + 2.2 * Math.sin(a), y: 0.62, z: CZ + 2.2 * Math.cos(a) }; };
      const putCar = (s) => { const c = car(s); H.car.position.set(c.x, c.y, c.z); H.car.rotation.z = c.a; return c; };

      const wSleep = W(0, "sleepiest");
      const wDollar1 = W(1, "dollar"), wCalm1 = W(1, "calmest");
      const wRoll = W(2, "Rollercoaster"), wWild2 = W(2, "wildest.");
      const wKnots = W(3, "knots."), wPrices = W(3, "prices");
      const wEvery = W(4, "Every"), wMore = W(4, "more"), wReward = W(4, "reward.");
      const wFour = W(5, "Four"), wNum = W(5, "numbers.");
      const wFifty = W(6, "fifty"), wDollars6 = W(6, "dollars.");
      const wSixty = W(7, "sixty"), wCents = W(7, "cents.");
      const wLess8 = W(8, "less?");
      const wLottery = W(9, "lottery");
      const wTiny = W(10, "tiny"), wRich = W(10, "rich.");
      const wBid = W(11, "bid"), wUp = W(11, "up.");
      const wLess12 = W(12, "less"), wLater = W(12, "later.");
      const wCheap = W(13, "cheap."), wBrags = W(13, "brags"), wParties = W(13, "parties.");
      const wThrill = W(14, "thrill."), wBored = W(14, "boredom.");

      // hook: the camera rides behind the coaster car down the big drop
      const sHook = (f) => 0.15 + 0.35 * E.easeIn(E.prog(f, 0, 92));
      const hookCam = (f) => { const c = car(sHook(f)); return { p: [c.x - 1.1, c.y + 0.9, TZ + 4.4], t: [c.x + 0.3, c.y + 0.35, TZ], fov: 46 }; };
      const carCam = (s0, s1, a, b) => (u, lf, f) => { const c = car(s0 + (s1 - s0) * E.ss(E.prog(f, a, b))); return { p: [c.x - 0.8, c.y + 1.0, TZ + 4.6], t: [c.x + 0.3, c.y + 0.4, TZ], fov: 46 }; };

      return [
        // 0 · The wildest stocks on Wall Street paid less than the: frame 0 — riding the coaster down the drop; title
        { set: "fair", f: 0, light: NIGHT, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          spinMgr(f); const c = putCar(sHook(f)); S.actor("rick", { x: c.x, y: c.y + 0.1, z: TZ + 0.05, mode: "sit", expr: f < 40 ? "laugh" : "shock", look: 0.6 });
          titled(S, hookCam(f), "DO RISKY STOCKS PAY MORE?");
          S.pop("speed", 20, 50, { x: c.x - 0.8, y: c.y + 0.6, z: TZ + 0.4, w: 1.2, h: 0.6, pop: false, sfx: false }); } },
        // 1 · sleepiest ones.: dissolve to the merry-go-round — you on a horse, yawning: zz
        { set: "fair", word: [0, "sleepiest"], trans: "dissolve", light: NIGHT, coc: 5, cam: (u, lf, f) => { const p = onHorse(f, wSleep + 20); return CAM.fit([p.x, 1.35, p.z], { w: 2.2, a0: -6, a1: 4, elev: 6, push: 0.05 })(u, lf, f); }, act: (S, u, f) => {
          spinMgr(f, wSleep + 20); const p = onHorse(f, wSleep + 20); S.actor("you", { x: p.x, y: p.y, z: p.z, mode: "sit", expr: "smile_closed", look: 0 });
          S.pop("zz", wSleep + 4, 30, { x: p.x + 0.4, y: 2.1, z: p.z + 0.2, w: 0.3, h: 0.3 });
          S.pop("label", wSleep + 2, 30, { x: p.x, y: 2.45, z: p.z + 0.2, w: 1.2, h: 0.28, text: "SLEEPIEST STOCKS", bg: GREEN, col: CREAM, hold: true }); } },
        // 2 · Imagine it's nineteen sixty-eight.: flash — the 1968 kitchen, you at the table
        { set: "kitchen", word: [1, "Imagine"], trans: "flash", light: KIT, coc: 3, cam: CAM.fit([0, 1.3, 0], { w: 3.6, a0: -10, a1: -4, elev: 6, push: 0.05 }), act: (S, u, f) => {
          S.actor("you", { x: -0.5, z: 0.95, expr: "smile", look: 0.3 });
          S.pop("label", W(1, "nineteen") - 2, 60, { x: 0.6, y: 2.2, z: 0.6, w: 1.0, h: 0.38, text: "1968", bg: GOLD, col: INK, hold: true }); } },
        // 3 · You put a dollar in America's calmest stocks.: insert — a dollar drops into the CALM jar
        { set: "kitchen", word: [1, "dollar"], lead: 3, light: KIT, coc: 10, cam: CAM.fit([-0.38, 1.0, 0.35], { w: 0.9, a0: 6, a1: 0, elev: 14, push: 0.08 }), act: (S, u, f) => {
          S.pop("bill", S.a + 2, 24, { x: -0.38, y: 1.5, z: 0.4, w: 0.22, h: 0.12, rise: -0.4, spin: 0.6 });
          S.pop("label", wCalm1 - 2, 30, { x: -0.38, y: 1.38, z: 0.5, w: 0.5, h: 0.12, text: "CALMEST STOCKS", bg: GREEN, col: CREAM, hold: true }); } },
        // 4 · Your neighbour, Rollercoaster Rick, puts his dollar: Rick bounds in — ROLLERCOASTER RICK
        { set: "kitchen", word: [2, "Your"], light: KIT, coc: 4, cam: CAM.fit([0.5, 1.3, 0.6], { w: 2.8, a0: 14, a1: 8, elev: 5, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.a + 18); S.actor("rick", { x: E.lerp(2.6, 0.9, k), z: 0.9, mode: k < 1 ? "stroll" : "stand", phase: f * 0.12, expr: "laugh", prop: k < 1 ? undefined : "fists", look: -0.4 });
          S.actor("you", { x: -0.7, z: 0.95, expr: "smile", look: 0.5 });
          S.pop("label", wRoll - 3, 50, { x: 0.9, y: 2.35, z: 1.0, w: 1.5, h: 0.3, text: "ROLLERCOASTER RICK", bg: RED, col: CREAM, hold: true }); } },
        // 5 · the wildest.: insert — his dollar into the WILD jar, sparks
        { set: "kitchen", word: [2, "wildest."], lead: 4, light: KIT, coc: 10, cam: CAM.fit([0.38, 1.0, 0.35], { w: 0.9, a0: -6, a1: 0, elev: 14, push: 0.1 }), act: (S, u, f) => {
          S.pop("bill", S.a, 18, { x: 0.38, y: 1.45, z: 0.4, w: 0.22, h: 0.12, rise: -0.4, spin: 1.2, sfx: false });
          S.pop("sparks", wWild2 + 2, 20, { x: 0.38, y: 1.2, z: 0.5, w: 0.5, h: 0.5 }); } },
        // 6 · Rick checks prices so often,: Rick on the wall phone, the cord winding round him: "Price now?!"
        { set: "kitchen", word: [3, "Rick"], trans: "whip", dir: -1, light: KIT, coc: 4, cam: CAM.fit([-1.4, 1.35, -2.7], { w: 2.2, a0: 12, a1: 6, elev: 4, push: 0.07 }), act: (S, u, f) => {
          const n = Math.floor(46 * E.prog(f, S.a, wKnots)); H.cord.forEach((b, i) => (b.visible = i < n));
          S.actor("rick", { x: -1.5, z: -2.75, expr: "grin", prop: "chin", look: 0.3 });
          S.say("Price now?!", wPrices - 4, 34, { x: -0.7, y: 2.2, z: -2.5, w: 1.0, h: 0.3 }); } },
        // 7 · his phone cord's in knots.: close — Rick tied up in the cord, dazed: KNOTS!
        { set: "kitchen", word: [3, "phone"], lead: 2, light: KIT, coc: 8, cam: CAM.fit([-1.5, 1.3, -2.75], { w: 1.4, a0: -8, a1: -2, elev: 4, push: 0.1 }), act: (S, u, f) => {
          H.cord.forEach((b) => (b.visible = true)); S.actor("rick", { x: -1.5, z: -2.75, expr: f > wKnots ? "dazed" : "nervous", look: 0 });
          S.kick(wKnots, 0.06); S.pop("label", wKnots - 2, 24, { x: -1.5, y: 2.2, z: -2.5, w: 0.8, h: 0.22, text: "KNOTS!", bg: GOLD, col: INK, hold: true }); } },
        // 8 · Every textbook says: the textbook slams onto the table
        { set: "kitchen", word: [4, "Every"], trans: "whip", dir: 1, light: KIT, coc: 4, cam: CAM.fit([0.2, 1.25, 0.3], { w: 2.6, a0: -8, a1: -2, elev: 8, push: 0.06 }), act: (S, u, f) => {
          const k = E.easeIn(E.prog(f, S.a, wEvery + 14)); H.book.visible = true; H.book.position.y = 0.78 + 1.2 * (1 - k);
          S.actor("rick", { x: 0.9, z: 0.9, expr: "grin", prop: "point", look: -0.4 }); S.actor("you", { x: -0.7, z: 0.95, expr: "neutral", look: 0.4 });
          S.kick(wEvery + 14, 0.1); S.pop("puff", wEvery + 14, 18, { x: 0.2, y: 0.9, z: 0, w: 1.0, h: 0.4 }); } },
        // 9 · more risk, more reward.: insert on the open page: MORE RISK = MORE REWARD
        { set: "kitchen", word: [4, "more"], lead: 3, light: KIT, coc: 11, cam: CAM.fit([0, 0.95, -0.05], { w: 0.95, a0: 0, a1: 4, elev: 58, push: 0.08 }), act: (S, u, f) => {
          H.book.visible = true; S.pop("word", wReward - 2, 22, { x: 0.3, y: 1.15, z: 0.15, w: 0.5, h: 0.16, text: "RIGHT?", col: RED }); } },
        // 10 · Four decades later, three researchers run the numbers.: whip to a 2008 office at night — screen, printer spitting pages
        { set: "office", word: [5, "Four"], trans: "whip", dir: -1, light: OFF, coc: 3, cam: CAM.fit([0.4, 1.3, -1.2], { w: 3.4, a0: -12, a1: -6, elev: 6, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.a + 70); H.scr.draw({ ticker: "CALM vs WILD", curve: (x) => 0.1 + 0.8 * x * x, t: k });
          for (let i = 0; i < 4; i++) S.pop("paper", W(5, "researchers") + i * 7, 20, { x: 2.0, y: 1.2, z: -1.2, w: 0.3, h: 0.3, rise: 0.7, spin: 1, pop: false, sfx: i === 0 ? undefined : false });
          S.pop("label", wFour, 50, { x: 0.4, y: 2.3, z: -1.2, w: 1.1, h: 0.36, text: "2008", bg: GOLD, col: INK, hold: true }); } },
        // 11 · the numbers.: insert on the screen: 40 YEARS OF DATA
        { set: "office", word: [5, "numbers."], lead: 3, light: OFF, coc: 10, cam: CAM.fit([0, 1.14, -1.6], { w: 1.25, a0: 4, a1: -2, elev: 3, push: 0.1 }), act: (S, u, f) => {
          H.scr.draw({ ticker: "1968 - 2008", curve: (x) => 0.1 + 0.8 * x * x, t: 1 });
          S.pop("label", wNum - 2, 24, { x: 0, y: 1.62, z: -1.5, w: 0.9, h: 0.18, text: "40 YEARS OF DATA", bg: INK, col: GOLD, hold: true }); } },
        // 12 · Your calm dollar has grown to more than fifty dollars.: dissolve back to the kitchen (golden) — the coin stack rises: $50+
        { set: "kitchen", word: [6, "Your"], trans: "dissolve", light: KIT2, coc: 5, cam: CAM.fit([-0.55, 1.2, 0.5], { w: 2.0, a0: 10, a1: 4, elev: 8, push: 0.07 }), act: (S, u, f) => {
          const n = 1 + Math.floor(15 * E.ss(E.prog(f, S.a + 6, wDollars6))); H.stack.coins.forEach((c, i) => (c.visible = i < n));
          S.actor("you", { x: -1.0, z: 1.0, expr: f > wFifty ? "laugh" : "smile", prop: f > wFifty ? "fists" : undefined, look: 0.3 });
          S.pop("label", wFifty - 2, 40, { x: -0.6, y: 1.9, z: 0.7, w: 1.0, h: 0.3, text: "$1 → $50+", bg: GREEN, col: CREAM, hold: true });
          S.pop("coin", wFifty, 20, { x: -0.02, y: 1.5, z: 0.65, w: 0.15, h: 0.15, rise: 0.4 }); } },
        // 13 · Rick's wild dollar? About sixty cents.: Rick tips his WILD jar — three small coins: 60¢
        { set: "kitchen", word: [7, "Rick's"], light: KIT2, coc: 5, cam: CAM.fit([0.55, 1.2, 0.5], { w: 2.0, a0: -10, a1: -4, elev: 8, push: 0.07 }), act: (S, u, f) => {
          H.stack.coins.forEach((c) => (c.visible = true));
          S.actor("rick", { x: 0.95, z: 1.0, expr: f > wSixty ? "shock" : "nervous", prop: f > wSixty ? "shrug" : undefined, look: -0.4 });
          S.kick(wCents, 0.1); S.pop("impact", wSixty - 2, 36, { x: 0.6, y: 1.85, z: 0.8, w: 0.9, h: 0.4, text: "60¢" });
          S.pop("sweat", wCents + 2, 24, { x: 1.2, y: 1.95, z: 1.1, w: 0.14, h: 0.14 }); } },
        // 14 · So how can more risk pay less?: close on Rick, chin in hand: ?
        { set: "kitchen", word: [8, "So"], trans: "whip", dir: -1, light: K.light("lamp", { hemi: 1.8 }), coc: 7, cam: CAM.fit([0.9, 1.45, 1.0], { w: 1.5, a0: -6, a1: 0, elev: 3, push: 0.1 }), act: (S, u, f) => {
          H.stack.coins.forEach((c) => (c.visible = true)); S.actor("rick", { x: 0.95, z: 1.0, expr: "nervous", prop: "chin", look: -0.2 });
          S.pop("question", wLess8 - 6, 26, { x: 1.35, y: 2.1, z: 1.2, w: 0.3, h: 0.45 }); } },
        // 15 · You see, it's like a lottery ticket.: whip to the corner store — LOTTERY sign glows
        { set: "store", word: [9, "You"], trans: "whip", dir: 1, light: SHOP, coc: 3, cam: CAM.fit([0, 1.7, -1.6], { w: 3.6, a0: -8, a1: -2, elev: 6, push: 0.06 }), act: (S, u, f) => {
          S.actor("m2", { x: -0.6, z: -0.8, expr: "grin", look: 0.2 }); S.actor("m1", { x: 0.6, z: -0.5, expr: "smile", look: -0.2 });
          S.pop("label", wLottery - 2, 30, { x: 0, y: 2.2, z: -1.2, w: 1.5, h: 0.32, text: "LOTTERY TICKET", bg: GOLD, col: INK, hold: true }); } },
        // 16 · People happily overpay: a line of customers slap down bills
        { set: "store", word: [10, "People"], light: SHOP, coc: 4, cam: CAM.fit([0.3, 1.4, -0.6], { w: 3.0, a0: 18, a1: 10, elev: 4, push: 0.06 }), act: (S, u, f) => {
          [["m1", -0.9, 0], ["m2", 0.1, 0.6], ["m3", 1.1, 1.2]].forEach(([id, x, o]) => S.actor(id, { x, z: -0.75 + o * 0.25, expr: "grin", prop: "hold", look: -0.2 }));
          for (let i = 0; i < 3; i++) S.pop("bill", S.a + 6 + i * 8, 22, { x: -0.9 + i, y: 1.4, z: -1.2, w: 0.22, h: 0.12, rise: -0.3, sfx: i === 0 ? undefined : false }); } },
        // 17 · for a tiny chance of getting rich.: insert on a ticket: TINY CHANCE / RICH!
        { set: "store", word: [10, "tiny"], lead: 3, light: SHOP, coc: 11, cam: CAM.fit([0, 1.05, -1.5], { w: 1.1, a0: 4, a1: -2, elev: 40, push: 0.1 }), act: (S, u, f) => {
          S.pop("label", wTiny - 2, 40, { x: 0, y: 1.25, z: -1.3, w: 0.7, h: 0.16, text: "TINY CHANCE", bg: INK, col: GOLD, hold: true });
          S.pop("word", wRich - 2, 20, { x: 0, y: 1.45, z: -1.2, w: 0.6, h: 0.2, text: "RICH!", col: GOLD }); S.pop("stars", wRich, 20, { x: 0, y: 1.3, z: -1.3, w: 0.7, h: 0.5 }); } },
        // 18 · Wild stocks feel like tickets,: push through the ticket into the auction stage — the golden WILD STOCK ticket
        { set: "auction", word: [11, "Wild"], trans: "zoom", light: STAGE, coc: 4, cam: CAM.fit([-1.3, 1.2, -1.0], { w: 2.4, a0: -6, a1: 2, elev: 6, push: 0.06 }), act: (S, u, f) => {
          S.pop("sparks", S.a + 4, 30, { x: -1.3, y: 1.9, z: -0.7, w: 1.6, h: 0.8 }); S.pop("label", W(11, "tickets,") - 2, 30, { x: -1.3, y: 2.35, z: -0.6, w: 1.1, h: 0.26, text: "FEELS LIKE A TICKET", bg: INK, col: GOLD, hold: true }); } },
        // 19 · so buyers bid them up.: bidders raise their hands, the price tag climbs: arrow up
        { set: "auction", word: [11, "so"], lead: 2, light: STAGE, coc: 3, cam: CAM.fit([-0.6, 1.3, 0.4], { w: 3.6, a0: 12, a1: 6, elev: 6, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, wBid - 4, wUp + 6); H.tags.forEach((p, i) => (p.visible = i === Math.min(3, Math.floor(k * 4))));
          [["m1", -2.5, 1.5], ["m2", 0.0, 1.8], ["m3", 0.9, 1.3]].forEach(([id, x, z], i) => S.actor(id, { x, z, expr: "grin", prop: f > wBid - 2 + i * 4 ? "up" : undefined, look: -0.3 }));
          S.pop("arrow", wUp - 4, 30, { x: -0.3, y: 2.0, z: -0.8, w: 0.3, h: 0.55, dir: "up" }); } },
        // 20 · And a stock you overpay for earns you less later.: the overpriced ticket sinks into the pedestal: LESS LATER
        { set: "auction", word: [12, "And"], trans: "whip", dir: 1, light: STAGE, coc: 5, cam: CAM.fit([-1.3, 1.35, -1.0], { w: 2.2, a0: 8, a1: 2, elev: 4, push: 0.07 }), act: (S, u, f) => {
          H.tags.forEach((p, i) => (p.visible = i === 3)); const k = E.easeIn(E.prog(f, wLess12 - 6, wLater + 4)); H.tk.position.y = 0.6 - 0.55 * k; H.tk.rotation.z = -0.15 * k;
          S.actor("m2", { x: -0.2, z: 0.6, expr: f > wLater ? "shock" : "grin", prop: f > wLater ? undefined : "up", look: -0.4 });
          S.pop("arrow", wLess12 - 2, 30, { x: -0.3, y: 1.9, z: -0.6, w: 0.3, h: 0.55, dir: "down" });
          S.kick(wLater + 4, 0.1); S.pop("impact", wLater, 28, { x: -1.3, y: 2.3, z: -0.6, w: 1.2, h: 0.4, text: "LESS LATER" }); } },
        // 21 · Meanwhile, boring stocks stay cheap.: dissolve to the grey CALM STOCK box, alone: CHEAP
        { set: "auction", word: [13, "Meanwhile,"], trans: "dissolve", light: STAGE, coc: 6, cam: CAM.fit([1.6, 1.0, -1.2], { w: 1.8, a0: -10, a1: -4, elev: 8, push: 0.07 }), act: (S, u, f) => {
          H.tags.forEach((p, i) => (p.visible = i === 3)); H.tk.position.y = 0.05;
          S.pop("zz", S.a + 10, 40, { x: 1.9, y: 1.4, z: -0.9, w: 0.3, h: 0.3 });
          S.pop("label", wCheap - 3, 30, { x: 1.6, y: 1.75, z: -0.9, w: 0.7, h: 0.22, text: "CHEAP", bg: GREEN, col: CREAM, hold: true }); } },
        // 22 · Nobody brags about them at parties.: whip to a 1970s party — Rick brags: "Mine tripled!"; you sip in the corner
        { set: "party", word: [13, "Nobody"], trans: "whip", dir: -1, light: PARTY, coc: 3, cam: CAM.fit([0.2, 1.4, -0.4], { w: 3.8, a0: -10, a1: -4, elev: 5, push: 0.05 }), act: (S, u, f) => {
          H.disco.rotation.y = f * 0.05;
          S.actor("rick", { x: -0.3, z: -0.3, expr: "laugh", prop: "fists", look: 0.2 }); S.actor("m1", { x: -1.4, z: -0.6, expr: "grin", look: 0.5 }); S.actor("m2", { x: 0.7, z: -0.7, expr: "laugh", look: -0.4 });
          S.actor("you", { x: 1.7, z: 0.4, expr: "smile_closed", look: -0.3 });
          S.say("Mine tripled!", wBrags - 6, 40, { x: -0.6, y: 2.25, z: -0.1, w: 1.1, h: 0.32 });
          S.pop("confetti", W(13, "parties.") - 2, 30, { x: 0, y: 2.6, z: -0.5, w: 2.4, h: 1.2 }); } },
        // 23 · Rick paid for the thrill.: whip to the carnival — Rick screams down the coaster: THRILL!
        { set: "fair", word: [14, "Rick"], trans: "whip", dir: 1, light: NIGHT, coc: 3, cam: carCam(0.24, 0.4, W(14, "Rick") - 2, W(14, "You")), act: (S, u, f) => {
          spinMgr(f); const c = putCar(0.24 + 0.16 * E.ss(E.prog(f, W(14, "Rick") - 2, W(14, "You")))); S.actor("rick", { x: c.x, y: c.y + 0.1, z: TZ + 0.05, mode: "sit", expr: "shock", look: 0.5 });
          S.pop("impact", wThrill - 2, 24, { x: c.x, y: c.y + 1.5, z: TZ + 0.4, w: 1.3, h: 0.45, text: "THRILL!" }); } },
        // 24 · You got paid for the boredom.: the merry-go-round — a money bag thumps into your lap on "boredom.": KA-CHING!
        { set: "fair", word: [14, "You"], lead: 2, light: NIGHT, coc: 5, cam: (u, lf, f) => { const p = onHorse(f, wBored); return CAM.fit([p.x, 1.35, p.z], { w: 2.2, a0: 4, a1: -2, elev: 6, push: 0.05 })(u, lf, f); }, act: (S, u, f) => {
          spinMgr(f, wBored); const p = onHorse(f, wBored); const k = E.easeIn(E.prog(f, wBored - 14, wBored)); H.bag.visible = true; H.bag.position.set(p.x + 0.5, 5 - 4.3 * k, p.z + 0.35);
          const hit = f >= wBored; S.actor("you", { x: p.x, y: p.y, z: p.z, mode: "sit", expr: hit ? "laugh" : "smile_closed", look: 0 });
          S.kick(wBored, 0.3); S.pop("impact", wBored, 30, { x: p.x, y: 2.45, z: p.z + 0.4, w: 1.2, h: 0.45, text: "KA-CHING!", sfx: "kick" });
          for (let i = 0; i < 4; i++) S.pop("coin", wBored + i * 2, 22, { x: p.x - 0.4 + i * 0.28, y: 1.5, z: p.z + 0.4, w: 0.14, h: 0.14, rise: 0.6, sfx: false }); } },
        // 25 · Would you own the boring stocks? Yes or no.: calm end shot — you beside the merry-go-round, pointing up
        { set: "fair", word: [15, "Would"], light: NIGHT, steady: true, cam: CAM.fit([CX, 1.65, CZ + 3.0], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          spinMgr(f); S.actor("you", { x: CX, z: CZ + 3.0, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
