// "Not Into His Pocket" — market myth vs data: fast economic growth vs stock returns.
// Jay Ritter, Pacific-Basin Finance Journal 2005: across 16 countries 1900-2002 the correlation of real stock returns and real
// per-capita GDP growth was negative (-0.37, weak; Marginal Revolution confirms). Later checks with more years: -0.39 for 19
// developed countries 1900-2011 (Alpha Architect, Ritter 2012), -0.31 for 1900-2019 (Hsu, Ritter, Wool, Zhao 2022).
// Why: new capital goes into new firms and new shares; competition passes gains to workers and shoppers; investors overpay
// for expected growth (Ritter 2005, Hsu et al. 2022, Alpha Architect).
// Invented for illustration: Rocket Ron, "you", the shoppers, the worker, the broker and every set and sign. The professor is
// only mentioned, never shown; no living person depicted; no country named; no real company or logo.
// Worlds: a smoky 1900 boomtown street (brick mills, chimneys, a SHARES stall); a 1900 map room (library walls, a giant globe,
// a world map); a lecture hall with a chalkboard scatter plot; a modern town with a MEGA MALL and a tiny corner shop
// (analogy); an amber copper-pipe stage (metaphor) where the GROWTH pipe pours coins into NEW SHARES / WORKERS / SHOPPERS
// buckets and only drips into Ron's.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#c8322c", GREEN = "#2f8a4e", COPPER = "metal:#c87a3a", CHALK = "#f4f4ea";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame, sub) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 14; c.strokeRect(26, 26, 972, H0 - 52); }
    let z = H0 * (sub ? 0.36 : 0.56); const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 840 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * (sub ? 0.4 : 0.54));
    if (sub) { let z2 = H0 * 0.24; c.font = `bold ${Math.round(z2)}px Georgia, serif`; const m2 = c.measureText(sub).width; if (m2 > 840) { z2 *= 840 / m2; c.font = `bold ${Math.round(z2)}px Georgia, serif`; } c.fillText(sub, 512, H0 * 0.72); }
    return tex(B, cv); };
  // a simple 1900 world map: ocean, tan continents, a title
  const mapTex = (B) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 600; const c = cv.getContext("2d");
    c.fillStyle = "#e8dcb8"; c.fillRect(0, 0, 1024, 600); c.fillStyle = "#8fb8c8"; c.fillRect(24, 70, 976, 506);
    c.fillStyle = "#d8b878"; const blob = (x, y, rx, ry, a) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, 7); c.fill(); };
    blob(210, 220, 120, 90, 0.3); blob(270, 420, 60, 110, 0.2); blob(520, 210, 70, 60, 0); blob(540, 380, 80, 120, 0); blob(720, 220, 190, 90, 0.1); blob(830, 450, 70, 45, 0);
    c.strokeStyle = "#7a5a34"; c.lineWidth = 3; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(24, 70 + i * 84); c.lineTo(1000, 70 + i * 84); c.stroke(); }
    c.fillStyle = "#3a2418"; c.font = "bold 48px Georgia, serif"; c.textAlign = "center"; c.fillText("THE WORLD, 1900", 512, 54);
    return tex(B, cv); };

  // chalk scatter points (16 countries): x across the board, y trending slightly DOWN
  const PTS = Array.from({ length: 16 }, (_, i) => { const x = -1.55 + (i / 15) * 3.1, n = (((i * 53) % 17) / 17 - 0.5) * 0.55; return [x + (((i * 31) % 7) / 7 - 0.5) * 0.12, 2.05 - 0.2 * (x / 1.55) + n]; });
  const UP = (x) => 0.15 + 0.7 * x, DOWN = (x) => 0.6 - 0.2 * x;

  return {
    cast: {
      you: { jacket: "#2a7a8a", pants: "#2a2d3a", boots: "#2a1a14", hat: "hair", hair: "#3a2418", skin: "#f0c8a0", buttons: "#e8e0c8" },
      ron: { jacket: "#e0562a", pants: "#3a3a52", boots: "#2a1a14", hat: "bowler", skin: "#f5c9a0", moustache: "#6a3a1a", build: "stout", buttons: GOLD },
      broker: { jacket: "#2a3a52", pants: "#2a2a30", boots: "#1a1a1e", hat: "tophat", skin: "#e0b088", moustache: "#d8d8d8", buttons: GOLD },
      w1: { jacket: "#5a6a7a", pants: "#3a3a44", boots: "#2a1a14", hat: "cap", cap: "#4a4a52", skin: "#c99067" },
      s1: { jacket: "#d86a8a", pants: "#3a3a52", boots: "#1a1a1e", hat: "hair", hair: "#e8c060", skin: "#f5d0b0", dress: "#d86a8a" },
      s2: { jacket: "#5d9a3a", pants: "#3b3f52", boots: "#2a1a14", hat: "cap", cap: "#3a5a8a", skin: "#8a5a3a" },
      s3: { jacket: "#f2c14e", pants: "#2a3a5a", boots: "#2a1a14", hat: "beanie", cap: "#c8322c", pom: "#ffffff", skin: "#f0c8a0" },
      wk: { jacket: "#3a6aa8", pants: "#2a3a5a", boots: "#3a2418", hat: "hardhat", skin: "#c99067" },
    },
    sets: {
      // smoky 1900 boomtown: brick mills along a cobbled street, tall chimneys behind, a SHARES stall in the road
      town: (B) => {
        B.set.street({ style: "brick", signs: ["RAILWAY", "STEEL WORKS", "NEW FACTORY", "MILL", "FOUNDRY", "HOTEL", "BANK", "DEPOT"], ground: "cobble", seed: 12, length: 60 });
        H.chim = [];
        for (const [x, z, h] of [[-11, -10, 15], [11, -14, 17], [-12, -22, 18], [12, -26, 16], [-6, -32, 20]]) { B.cyl(0.7, 0.95, h, "brick:#8a4a3a", x, 0, z, { seg: 16 }); B.cyl(0.85, 0.85, 0.5, "#3a2d2a", x, h, z, { seg: 16 }); H.chim.push([x, h + 0.8, z]); }
        for (const z of [8, -2, -12]) for (const x of [-5.2, 5.2]) B.prop.lampPost({ x, z });
        B.prop.counter({ x: 2.6, z: 2.2, w: 2.2, h: 1.05, col: "planks:#6a4630" });
        B.plate(2.3, 0.5, fit(B, "SHARES FOR SALE", INK, GOLD, 2.3, 0.5), 2.6, 2.75, 1.85, { d: 0.04 });
        for (const sx of [-1, 1]) B.box(0.1, 2.5, 0.1, "#4a3226", 2.6 + sx * 1.1, 0, 1.85);
        H.bag = B.dyn(B.prop.moneyBag({ x: 2.3, y: 1.05, z: 2.25, size: 0.6 }));
        B.prop.crate({ x: -3.2, z: 4.0, label: "COAL" }); B.prop.crate({ x: -3.0, z: 5.0, size: 0.6 }); B.prop.barrel({ x: 4.2, z: 5.6 });
      },
      // 1900 map room: book walls, a big world map, a giant globe on the floor, a desk with a lamp
      maps: (B) => {
        B.set.room({ style: "library", w: 8, d: 6, h: 3.6, door: false });
        B.plate(3.4, 2.0, mapTex(B), 0, 2.15, -2.95, { d: 0.04, edge: "#7a4a2c" });
        H.globe = B.prop.globe({ x: -0.3, z: -0.9, s: 2.4 });
        B.prop.desk({ x: 2.4, z: -1.6, w: 1.6 }); B.prop.lamp({ kind: "desk", x: 2.0, y: 0.81, z: -1.7 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.6, z: -0.6, intensity: 2.2, col: "#c9a44a" }); B.prop.rug({ x: 0, z: 0, w: 4, d: 3, col: "#7a2a2a" });
        B.prop.clock({ x: -2.8, y: 2.6, z: -2.95, r: 0.35 });
      },
      // lecture hall: a chalkboard plot of 16 countries, desks in rows
      hall: (B) => {
        B.set.room({ style: "office", wall: "plaster:#e6dcc6", floor: "floor:#8a6040", w: 9, d: 7, h: 3.9, windows: [-3.4], door: false });
        H.board = B.prop.screen({ x: 0, z: -3.32, w: 3.8, h: 2.0, y0: 1.05, bg: "#24402e", line: CHALK, label: "", frame: "#8a5a34", curve: UP, t: 0 });
        B.plate(3.6, 0.36, fit(B, "GROWTH  vs  STOCK RETURNS", "#e6dcc6", INK, 3.6, 0.36), 0, 3.4, -3.28, { d: 0.02 });
        H.dots = PTS.map(([x, y]) => B.dyn(B.ball(0.055, CHALK, x, y, -3.24, { cast: false })));
        for (const z of [0.2, 1.6]) for (const x of [-2.6, 0, 2.6]) B.prop.desk({ x, z, w: 1.6, col: "floor:#7a5232" });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.9, z: -1.2, intensity: 2.2 });
      },
      // analogy: a modern town where a huge mall opens beside a tiny corner shop
      mall: (B) => {
        B.set.landscape({ kind: "meadow", count: 10, clear: 16, seed: 33 });
        B.box(34, 0.03, 30, "asphalt", 0, 0, -4);
        B.facade({ style: "modern", w: 13, floors: 3, x: -2.5, z: -10, sign: "MEGA MALL", col: "#5f8fb8" });
        B.plate(4.0, 0.9, fit(B, "GRAND OPENING", RED, CREAM, 4.0, 0.9), -2.5, 4.6, -9.7, { d: 0.05 });
        B.facade({ style: "shop", w: 4.4, floors: 1, x: 6.2, z: -6.2, ry: -0.45, sign: "CORNER SHOP", col: "#c0803a", seed: 5 });
        B.prop.counter({ x: 5.4, z: -3.7, w: 1.8, h: 1.0, ry: -0.45, col: "planks:#8a5a34" });
        B.prop.crate({ x: 5.0, y: 1.0, z: -3.6, size: 0.35, label: "APPLES" });
        for (const x of [-7, 2.5]) B.prop.lampPost({ x, z: -2 }); B.prop.car({ x: -7.5, z: 1.5, ry: 0.3 }); B.prop.tree({ kind: "oak", x: 10, z: -9 });
      },
      // metaphor: amber stage with copper plumbing — the GROWTH pipe feeds four spouts and buckets
      pipes: (B) => {
        B.set.stage({ floor: "#f4e6c8", back: "#e8a23a" });
        B.box(5.6, 0.5, 0.5, COPPER, -0.2, 3.0, -1.0); B.box(0.62, 3.4, 0.62, COPPER, -3.0, 3.0, -1.0);
        B.plate(1.5, 0.5, fit(B, "GROWTH", INK, GOLD, 1.5, 0.5), -3.0, 4.6, -0.6, { d: 0.04 });
        H.sp = [[-1.9, "NEW SHARES", GREEN, 0.26], [-0.65, "WORKERS", "#3a6aa8", 0.26], [0.6, "SHOPPERS", "#c8507a", 0.26], [1.85, "RON", RED, 0.1]];
        H.fill = []; H.coins = [];
        H.sp.forEach(([x, name, col, sw], i) => {
          B.box(sw, 0.45, sw, COPPER, x, 2.6, -1.0);
          const r = i === 3 ? 0.3 : 0.42, g = B.dyn(B.grp(x, 0, -1.0, 0, 1));
          B.cyl(r, r * 0.86, 0.72, "metal:#9aa3ad", 0, 0, 0, { in: g, seg: 24 }); B.cyl(r * 0.92, r * 0.92, 0.02, "#2a2d36", 0, 0.715, 0, { in: g, seg: 24 });
          B.plate(Math.max(0.8, r * 2.2), 0.26, fit(B, name, col, CREAM, Math.max(0.8, r * 2.2), 0.26), 0, 0.36, r + 0.02, { in: g, d: 0.01 });
          const fl = B.dyn(B.grp(0, 0.1, 0, 0, 1, g)); B.cyl(r * 0.9, r * 0.9, 0.05, GOLD, 0, 0, 0, { in: fl, seg: 24 }); H.fill.push(fl);
          if (i === 3) H.rb = g;
          const cs = []; for (let j = 0; j < 6; j++) { const c = B.dyn(B.grp(x, 2.4, -1.0, 0, 1)); B.cyl(0.11, 0.11, 0.03, GOLD, 0, 0, 0, { in: c, rx: PI / 2, seg: 20 }); cs.push(c); } H.coins.push(cs);
        });
        B.lamp(0, 5, 2.5, "#fff0d8", 1.4, 16); B.lamp(-3, 2.5, 1.5, "#ffd8a0", 0.8, 10);
      },
    },
    shots: (() => {
      const DAY = K.light("day", { hemi: 1.7 }), GOLDEN = K.light("golden", { hemi: 1.8 }), SUNSET = K.light("sunset", { hemi: 1.8 }), LIB = K.light("lamp", { hemi: 2.0 });
      const HALL = K.light("interior", { hemi: 1.9 }), MALL = K.light("day", { hemi: 1.8 }), PIPE = K.light("interior", { hemi: 2.0 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const smoke = (S, f) => H.chim.forEach(([x, y, z], i) => S.fx("smoke", { x, y: y + 0.6 * ((f * 0.02 + i * 0.3) % 1), z, w: 3.2, h: 3.2 }));
      // pipe flow: rate per spout (0..1), fill levels per bucket
      const flow = (f, rates, fills) => { H.coins.forEach((cs, i) => cs.forEach((c, j) => { const r = rates[i] ?? 0; const ph = (f * 0.05 + j / cs.length) % 1; c.visible = r > 0 && (i < 3 || j === 0);
        c.position.y = 2.38 - ph * (2.3 - (fills[i] ?? 0) * 0.5); c.rotation.y = f * 0.2 + j; }));
        H.fill.forEach((g, i) => (g.position.y = 0.1 + 0.55 * (fills[i] ?? 0))); };
      const dotsN = (n) => H.dots.forEach((d, i) => (d.visible = i < n));
      const globeSpin = (f, k = 1) => { if (H.globe.sph) H.globe.sph.rotation.y = f * 0.06 * k; };

      const wStock = W(0, "stock"), wInv = W(0, "investors"), wIf0 = W(0, "If"), wLess = W(0, "less.");
      const wImag = W(1, "Imagine"), wNine1 = W(1, "nineteen"), wPick = W(1, "pick"), wCentury = W(1, "century.");
      const wRon = W(2, "Ron,"), wPicks = W(2, "picks"), wFast = W(2, "fastest.");
      const wBoom = W(3, "boom."), wSurely = W(3, "Surely"), wShares3 = W(3, "shares"), wToo = W(3, "too.");
      const wProf = W(4, "professor"), wSixteen = W(4, "sixteen"), wNine4 = W(4, "nineteen"), wTwo4 = W(4, "two.");
      const wFaster = W(5, "Faster"), wReturns = W(5, "returns?"), wIf5 = W(5, "If"), wBack = W(5, "backwards.");
      const wShort = W(6, "short-change"), wHolders = W(6, "shareholders?");
      const wMall = W(7, "mall"), wGrows = W(7, "grows."), wCorner = W(7, "corner"), wDoesnt = W(7, "doesn't.");
      const wMoney = W(8, "money,"), wNew = W(8, "new"), wNew2 = W(8, "new", 1), wShares8 = W(8, "shares"), wIt8 = W(8, "it.");
      const wWorkers = W(9, "workers"), wShoppers = W(9, "shoppers.");
      const wInv10 = W(10, "investors"), wPrepay = W(10, "prepay"), wExpects = W(10, "expects.");
      const wYears = W(11, "years"), wSame = W(11, "same"), wLink = W(11, "link.");
      const wRight = W(12, "right"), wEcon = W(12, "economy.");
      const wGrew = W(13, "grew."), wNot = W(13, "not"), wPocket = W(13, "pocket.");

      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, wIf0)); return { p: [-0.8 + 1.2 * k, 1.4 + 1.6 * k, 22 - 8 * k], t: [0.6, 3.2 + 1.2 * k, -14], fov: 50 }; };
      const pipeWide = CAM.fit([-0.6, 2.6, -1.0], { w: 6.2, a0: -6, a1: 4, elev: 6, push: 0.04 });

      return [
        // 0 · Booming economies didn't pay their: frame 0 — the camera rushes up the smoky boomtown street; title on screen
        { set: "town", f: 0, light: DAY, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          titled(S, hookCam(f), "DOES GROWTH MAKE YOU RICHER?"); smoke(S, f);
          S.actor("w1", { x: -2.6, z: 10 - f * 0.03, mode: "stroll", phase: f * 0.08, expr: "grin" }); S.actor("s1", { x: 1.2, z: 6 + f * 0.01, mode: "stroll", phase: f * 0.08, expr: "smile" });
          S.actor("wk", { x: -1.0, z: 3, expr: "laugh", prop: "up" });
          S.pop("sparks", 6, 20, { x: 0, y: 3.5, z: -4, w: 3, h: 1.5 }); S.pop("impact", wStock - 4, 26, { x: 0.4, y: 4.6, z: -2, w: 2.0, h: 0.8, text: "BOOM!" }); } },
        // 1 · stock investors more.: insert up the chimneys — coins puff out with the smoke: MORE?
        { set: "town", word: [0, "investors"], lead: 3, light: DAY, coc: 5, cam: CAM.still([-1, 1.8, 4], [-5.5, 15, -32], 40, 0.05), act: (S, u, f) => {
          smoke(S, f); for (let i = 0; i < 5; i++) S.pop("coin", S.a + i * 5, 26, { x: -6 + (i % 2) * 1.2, y: 21, z: -32, w: 1.6, h: 1.6, rise: 3.0, spin: 2, pop: false, sfx: i === 0 ? undefined : false });
          S.pop("label", S.a + 6, 40, { x: -2.2, y: 5.6, z: -6, w: 3.0, h: 0.8, text: "MORE FOR INVESTORS?", bg: GOLD, col: INK, hold: true }); } },
        // 2 · If anything, less.: whip to the copper-pipe stage — Ron's little bucket gets one drip: LESS.
        { set: "pipes", word: [0, "If"], trans: "whip", dir: 1, light: PIPE, coc: 4, cam: CAM.fit([1.9, 1.1, -0.8], { w: 2.4, a0: -10, a1: -2, elev: 12, push: 0.08 }), act: (S, u, f) => {
          flow(f, [1, 1, 1, 0.3], [0.6, 0.6, 0.6, 0.02]); S.actor("ron", { x: 2.7, z: -0.5, expr: "nervous", prop: "shrug", look: -0.4 });
          S.pop("label", wLess - 2, 30, { x: 1.9, y: 2.25, z: -0.4, w: 0.9, h: 0.34, text: "LESS.", bg: RED, col: CREAM, hold: true }); } },
        // 3 · Imagine it's nineteen hundred,: flash (time jump) to the 1900 map room — you beside the giant globe: 1900
        { set: "maps", word: [1, "Imagine"], trans: "flash", light: LIB, coc: 4, cam: CAM.fit([0, 1.4, -0.6], { w: 3.6, a0: -14, a1: -4, elev: 6, push: 0.05 }), act: (S, u, f) => {
          globeSpin(f); S.actor("you", { x: 1.2, z: -0.3, expr: "grin", look: -0.4 });
          S.pop("label", wNine1 - 2, 50, { x: 0, y: 3.1, z: -0.8, w: 1.0, h: 0.4, text: "1900", bg: GOLD, col: INK, hold: true }); } },
        // 4 · and you pick one country's stocks for a century.: insert — your finger on the spinning globe: 1 COUNTRY · 100 YEARS
        { set: "maps", word: [1, "pick"], lead: 3, light: LIB, coc: 9, cam: CAM.fit([0.1, 1.5, -0.6], { w: 1.8, a0: 16, a1: 8, elev: 8, push: 0.1 }), act: (S, u, f) => {
          globeSpin(f, Math.max(0, 1 - E.prog(f, S.a, wCentury))); S.actor("you", { x: 0.75, z: -0.2, expr: "smile", prop: "point", look: -0.7 });
          S.pop("label", W(1, "one") - 2, 60, { x: 0.1, y: 2.55, z: -0.3, w: 1.25, h: 0.28, text: "1 COUNTRY", bg: INK, col: GOLD, hold: true });
          S.pop("label", wCentury - 6, 30, { x: 0.1, y: 2.2, z: -0.3, w: 1.25, h: 0.28, text: "100 YEARS", bg: GREEN, col: CREAM, hold: true }); } },
        // 5 · Your cousin, Rocket Ron,: whip — Ron bustles into the map room: ROCKET RON
        { set: "maps", word: [2, "Your"], trans: "whip", dir: -1, light: LIB, coc: 4, cam: CAM.fit([-1.4, 1.35, 0.2], { w: 2.6, a0: -20, a1: -10, elev: 4, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.a + 30); S.actor("ron", { x: E.lerp(-2.6, -1.5, k), z: 0.2, mode: k < 1 ? "stroll" : "stand", phase: f * 0.1, expr: "grin", look: 0.2 });
          S.pop("speed", S.a, 18, { x: -2.6, y: 1.2, z: 0.2, w: 1.0, h: 0.7 });
          S.pop("label", wRon - 4, 40, { x: -1.4, y: 2.45, z: 0.3, w: 1.2, h: 0.3, text: "ROCKET RON", bg: "#e0562a", col: CREAM, hold: true }); } },
        // 6 · picks the economy that will grow fastest.: Ron slaps the globe — "The fastest one!"
        { set: "maps", word: [2, "picks"], lead: 3, light: LIB, coc: 6, cam: CAM.fit([-0.6, 1.5, -0.5], { w: 2.4, a0: 12, a1: 4, elev: 4, push: 0.08 }), act: (S, u, f) => {
          globeSpin(f, f < W(2, "economy") ? 1 : 0); S.actor("ron", { x: -1.25, z: -0.2, expr: "laugh", prop: "point", look: 0.6 });
          S.kick(W(2, "economy"), 0.05); S.pop("stars", W(2, "economy"), 20, { x: -0.3, y: 1.9, z: -0.3, w: 0.5, h: 0.5 });
          S.say("The fastest one!", W(2, "grow") - 6, 40, { x: -0.9, y: 2.55, z: 0.1, w: 1.25, h: 0.34 }); } },
        // 7 · Factories boom.: whip to the boomtown — chimneys belch, BOOM! on "boom."
        { set: "town", word: [3, "Factories"], trans: "whip", dir: 1, light: DAY, coc: 3, cam: CAM.still([2, 1.6, 10], [-2, 6, -14], 52, 0.06), act: (S, u, f) => {
          smoke(S, f); S.actor("wk", { x: -1.2, z: 5, expr: "laugh", prop: "fists" }); S.kick(wBoom, 0.12);
          S.pop("impact", wBoom - 2, 22, { x: -1.2, y: 4.8, z: 0, w: 2.2, h: 0.9, text: "BOOM!" }); } },
        // 8 · Surely his shares boom too.: Ron on the street waving his share paper, arrows up: HIS SHARES TOO?
        { set: "town", word: [3, "Surely"], lead: 2, light: DAY, coc: 6, cam: CAM.fit([0, 1.4, 6], { w: 2.0, a0: -10, a1: -2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          smoke(S, f); S.actor("ron", { x: 0, z: 6, expr: "grin", prop: "paper", look: 0.1 });
          S.pop("arrow", wShares3 - 2, 30, { x: 0.6, y: 2.0, z: 6.2, w: 0.3, h: 0.5, dir: "up" });
          S.pop("label", wShares3, 30, { x: -0.1, y: 2.35, z: 6.2, w: 1.2, h: 0.28, text: "HIS SHARES TOO?", bg: GOLD, col: INK, hold: true }); } },
        // 9 · A finance professor later checked sixteen countries,: flash to the lecture hall — chalk dots appear: 16 COUNTRIES
        { set: "hall", word: [4, "A"], trans: "flash", light: HALL, coc: 3, cam: CAM.fit([0.4, 1.9, -2.2], { w: 4.6, a0: -8, a1: -2, elev: 6, push: 0.05 }), act: (S, u, f) => {
          H.board.draw({ t: 0 }); dotsN(Math.floor(16 * E.prog(f, wSixteen - 6, wNine4)));
          S.actor("ron", { x: 2.2, z: -2.2, expr: "smile", look: -0.6 });
          S.pop("label", wSixteen - 2, 60, { x: 0, y: 3.0, z: -2.9, w: 1.6, h: 0.32, text: "16 COUNTRIES", bg: GOLD, col: INK, hold: true }); } },
        // 10 · nineteen hundred to two thousand two.: insert on the chalkboard: 1900 – 2002
        { set: "hall", word: [4, "nineteen"], lead: 3, light: HALL, coc: 10, cam: CAM.fit([0, 2.05, -3.3], { w: 2.4, a0: 10, a1: 4, elev: 2, push: 0.08 }), act: (S, u, f) => {
          H.board.draw({ t: 0 }); dotsN(16);
          S.pop("label", wNine4, 60, { x: 0, y: 2.9, z: -3.1, w: 1.3, h: 0.3, text: "1900 - 2002", bg: CREAM, col: INK, hold: true }); } },
        // 11 · Faster growth, better stock returns?: dissolve — a chalk line rises the "expected" way: GROWTH ↑ = RETURNS ↑ ?
        { set: "hall", word: [5, "Faster"], trans: "dissolve", light: HALL, coc: 6, cam: CAM.fit([0.8, 1.9, -2.6], { w: 3.4, a0: -10, a1: -4, elev: 3, push: 0.06 }), act: (S, u, f) => {
          dotsN(16); H.board.draw({ curve: UP, ck: "up", t: E.ss(E.prog(f, S.a, wReturns)) });
          S.actor("ron", { x: 2.2, z: -2.2, expr: "grin", prop: "point", look: -0.7 });
          S.pop("label", wReturns - 4, 40, { x: 0, y: 3.0, z: -2.9, w: 1.9, h: 0.3, text: "MORE GROWTH = MORE RETURN?", bg: GOLD, col: INK, hold: true }); } },
        // 12 · If anything, the link ran backwards.: smash — the line flips to slope down; Ron's jaw drops: BACKWARDS!
        { set: "hall", word: [5, "If"], trans: "smash", light: HALL, coc: 5, cam: CAM.fit([1.0, 1.8, -2.5], { w: 3.3, a0: 12, a1: 6, elev: 2, push: 0.07 }), act: (S, u, f) => {
          dotsN(16); H.board.draw({ curve: DOWN, ck: "down", t: E.ss(E.prog(f, S.a, wBack)) });
          S.actor("ron", { x: 2.2, z: -2.2, expr: f > W(5, "link") ? "shock" : "nervous", prop: "shrug", look: -0.5 });
          S.kick(wBack, 0.1); S.pop("impact", wBack - 2, 30, { x: 0, y: 3.15, z: -2.9, w: 1.6, h: 0.45, text: "BACKWARDS!" }); S.pop("sweat", wBack, 26, { x: 2.5, y: 1.95, z: -2.0, w: 0.16, h: 0.16 }); } },
        // 13 · So how does a booming country short-change its shareholders?: whip to the boomtown at sunset — Ron, chin in hand: ?
        { set: "town", word: [6, "So"], trans: "whip", dir: -1, light: SUNSET, coc: 6, cam: CAM.fit([0, 1.45, 6], { w: 1.8, a0: 8, a1: 2, elev: 2, push: 0.1 }), act: (S, u, f) => {
          smoke(S, f); S.actor("ron", { x: 0, z: 6, expr: "nervous", prop: "chin", look: -0.2 });
          S.pop("question", wShort - 4, 40, { x: 0.5, y: 2.1, z: 6.2, w: 0.3, h: 0.45 }); } },
        // 14 · You see, when a mall opens, your town grows.: whip to the modern town — shoppers stream into the MEGA MALL
        { set: "mall", word: [7, "You"], trans: "whip", dir: 1, light: MALL, coc: 3, cam: CAM.fit([-1.0, 2.6, -4], { w: 7.5, a0: -14, a1: -6, elev: 6, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.b); [["s1", 0], ["s2", 0.8], ["s3", 1.6], ["w1", 2.4]].forEach(([id, o]) => S.actor(id, { x: -1.5 + o * 0.6, z: E.lerp(1.5 + o, -4.5 + o * 0.4, k), mode: "march", side: true, flip: true, phase: f * 0.12, expr: "grin" }));
          S.pop("confetti", wMall, 40, { x: -2.5, y: 4.0, z: -8.5, w: 5, h: 2.5, pop: false });
          S.pop("label", wGrows - 4, 30, { x: -2.5, y: 6.0, z: -8, w: 2.8, h: 0.7, text: "TOWN GROWS", bg: GREEN, col: CREAM, hold: true }); } },
        // 15 · Your corner shop doesn't.: cut to the tiny corner shop — you behind the counter, nobody comes: "Hello?"
        { set: "mall", word: [7, "corner"], lead: 6, light: MALL, coc: 7, cam: CAM.fit([5.3, 1.35, -3.9], { w: 2.2, a0: -14, a1: -8, elev: 3, push: 0.08 }), act: (S, u, f) => {
          S.actor("you", { x: 5.55, z: -4.4, expr: f > wDoesnt ? "pained" : "nervous", look: -0.3 });
          S.say("Hello?", wCorner + 2, 34, { x: 4.9, y: 2.2, z: -3.6, w: 0.75, h: 0.3 });
          S.pop("label", wDoesnt - 2, 24, { x: 5.4, y: 2.55, z: -3.6, w: 0.95, h: 0.28, text: "SAME SALES", bg: INK, col: GOLD, hold: true }); } },
        // 16 · Growth needs fresh money,: push through the mall doors onto the copper-pipe stage — the GROWTH pipe gushes
        { set: "pipes", word: [8, "Growth"], trans: "zoom", light: PIPE, coc: 3, cam: pipeWide, act: (S, u, f) => {
          flow(f, [1, 0, 0, 0], [0.15, 0, 0, 0]);
          S.pop("label", wMoney - 4, 40, { x: -1.6, y: 4.3, z: -0.4, w: 1.6, h: 0.36, text: "FRESH MONEY", bg: GOLD, col: INK, hold: true }); } },
        // 17 · so new companies and new shares collect much of it.: the NEW SHARES bucket fills up fast
        { set: "pipes", word: [8, "new"], lead: 3, light: PIPE, coc: 7, cam: CAM.fit([-1.9, 1.3, -0.8], { w: 2.0, a0: -12, a1: -4, elev: 14, push: 0.1 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wIt8); flow(f, [1, 0, 0, 0.3], [0.15 + 0.8 * k, 0, 0, 0.02]);
          S.pop("label", wNew + 2, 70, { x: -1.9, y: 2.0, z: -0.3, w: 1.4, h: 0.28, text: "NEW COMPANIES", bg: INK, col: CREAM, hold: true });
          S.pop("label", wShares8 - 2, 40, { x: -1.9, y: 1.62, z: -0.3, w: 1.2, h: 0.28, text: "NEW SHARES", bg: GREEN, col: CREAM, hold: true }); } },
        // 18 · Competition hands more to workers and shoppers.: dissolve along the pipe — WORKERS and SHOPPERS buckets fill, the worker and a shopper cheer
        { set: "pipes", word: [9, "Competition"], trans: "dissolve", light: PIPE, coc: 4, cam: CAM.fit([0, 1.3, -0.6], { w: 3.5, a0: 8, a1: 2, elev: 8, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.b); flow(f, [1, 1, 1, 0.3], [0.95, 0.2 + 0.7 * k, 0.2 + 0.7 * k, 0.02]);
          S.actor("wk", { x: -1.05, z: 0.1, expr: f > wWorkers ? "laugh" : "smile", prop: f > wWorkers ? "up" : undefined, scale: 0.9 });
          S.actor("s1", { x: 1.05, z: 0.1, expr: f > wShoppers ? "laugh" : "smile", prop: f > wShoppers ? "up" : undefined, scale: 0.9 });
          S.pop("label", wWorkers, 50, { x: -0.65, y: 1.85, z: -0.4, w: 0.8, h: 0.26, text: "WAGES", bg: "#3a6aa8", col: CREAM, hold: true });
          S.pop("label", wShoppers - 2, 40, { x: 0.6, y: 1.85, z: -0.4, w: 1.1, h: 0.26, text: "LOWER PRICES", bg: "#c8507a", col: CREAM, hold: true }); } },
        // 19 · And investors tend to: whip to the boomtown SHARES stall — Ron hands over a fat money bag
        { set: "town", word: [10, "And"], trans: "whip", dir: 1, light: GOLDEN, coc: 5, cam: CAM.fit([2.6, 1.45, 2.6], { w: 2.6, a0: 28, a1: 18, elev: 4, push: 0.06 }), act: (S, u, f) => {
          smoke(S, f); S.actor("broker", { x: 2.6, z: 1.3, expr: "grin", look: 0.3 }); S.actor("ron", { x: 2.0, z: 3.2, expr: "grin", prop: "hold", look: -0.6 });
          H.bag.position.set(2.2, 1.05 + 0.04 * Math.sin(f * 0.3), 2.55); } },
        // 20 · prepay for growth everyone expects.: insert on the counter — the bag thumps down, a giant price tag: PAID UP FRONT
        { set: "town", word: [10, "prepay"], lead: 3, light: GOLDEN, coc: 10, cam: CAM.fit([2.5, 1.35, 2.2], { w: 1.5, a0: -10, a1: -4, elev: 12, push: 0.1 }), act: (S, u, f) => {
          smoke(S, f); S.actor("broker", { x: 2.6, z: 1.3, expr: "laugh", look: 0.2 }); H.bag.position.set(2.3, 1.05, 2.2); S.kick(wPrepay + 2, 0.08);
          S.pop("dollar", wPrepay + 2, 30, { x: 2.3, y: 1.7, z: 2.3, w: 0.3, h: 0.3, rise: 0.4 });
          S.pop("label", W(10, "growth") - 2, 50, { x: 2.5, y: 2.05, z: 2.5, w: 1.1, h: 0.28, text: "PAID UP FRONT", bg: RED, col: CREAM, hold: true }); } },
        // 21 · Later studies with more years: flash to the lecture hall, later — many more chalk dots, the same downhill line
        { set: "hall", word: [11, "Later"], trans: "flash", light: HALL, coc: 3, cam: CAM.fit([0.4, 1.95, -2.4], { w: 4.4, a0: 6, a1: 0, elev: 5, push: 0.05 }), act: (S, u, f) => {
          dotsN(16); H.board.draw({ curve: DOWN, ck: "down", t: 1 }); S.actor("ron", { x: 2.2, z: -2.2, expr: "nervous", look: -0.6 });
          S.pop("label", wYears - 4, 40, { x: 0, y: 3.0, z: -2.9, w: 1.6, h: 0.3, text: "1900 - 2019", bg: CREAM, col: INK, hold: true }); } },
        // 22 · found the same backwards link.: insert on the board — SAME! stamped on the downhill line
        { set: "hall", word: [11, "found"], lead: 3, light: HALL, coc: 10, cam: CAM.fit([0.2, 2.05, -3.3], { w: 2.3, a0: -8, a1: -2, elev: 2, push: 0.08 }), act: (S, u, f) => {
          dotsN(16); H.board.draw({ curve: DOWN, ck: "down", t: 1 }); S.kick(wSame, 0.06);
          S.pop("impact", wSame - 2, 34, { x: 0.2, y: 2.6, z: -3.1, w: 1.2, h: 0.45, text: "SAME!" }); } },
        // 23 · Ron was right about the economy.: whip to the golden boomtown — Ron proud, fists up, chimneys pumping: RIGHT!
        { set: "town", word: [12, "Ron"], trans: "whip", dir: -1, light: GOLDEN, coc: 4, cam: CAM.fit([0, 1.5, 6], { w: 2.4, a0: -6, a1: 0, elev: 4, push: 0.07 }), act: (S, u, f) => {
          smoke(S, f); S.actor("ron", { x: 0, z: 6, expr: "laugh", prop: "fists", look: 0 });
          S.pop("label", wRight - 2, 50, { x: 0, y: 2.4, z: 6.2, w: 0.9, h: 0.3, text: "RIGHT!", bg: GREEN, col: CREAM, hold: true }); } },
        // 24 · It grew.: cut to the pipe stage, wide — every bucket overflows except Ron's
        { set: "pipes", word: [13, "It"], trans: "cut", light: PIPE, coc: 3, cam: pipeWide, act: (S, u, f) => {
          flow(f, [1, 1, 1, 0.3], [1, 1, 1, 0.02]); S.actor("ron", { x: 2.7, z: -0.5, expr: "grin", prop: "hold", look: -0.4 });
          S.pop("label", wGrew - 4, 26, { x: -0.4, y: 4.3, z: -0.4, w: 1.4, h: 0.36, text: "IT GREW", bg: GOLD, col: INK, hold: true }); } },
        // 25 · Just not into his pocket.: close on Ron's bucket — the last coin pings off the rim, the empty bucket tips: EMPTY!
        { set: "pipes", word: [13, "Just"], lead: 2, light: PIPE, coc: 6, cam: CAM.fit([2.2, 1.15, -0.8], { w: 2.1, a0: -8, a1: -2, elev: 10, push: 0.1 }), act: (S, u, f) => {
          flow(f, [1, 1, 1, 0], [1, 1, 1, 0.02]);
          const c = H.coins[3][0]; c.visible = true; const k = E.prog(f, wNot - 4, wPocket - 2);
          if (f < wPocket - 2) c.position.y = 2.38 - 1.6 * k * k; else { const b = Math.min(1, (f - wPocket + 2) / 16); c.position.x = 1.85 + 1.4 * b; c.position.y = 0.78 + 0.8 * Math.sin(b * PI) - 0.7 * b; }
          if (f > wPocket) H.rb.rotation.z = -0.6 * E.back(E.prog(f, wPocket, wPocket + 10));
          S.actor("ron", { x: 2.75, z: -0.4, expr: f > wPocket ? "shock" : "grin", prop: f > wPocket ? "shrug" : "hold", look: -0.5 });
          S.kick(wPocket, 0.35); S.pop("impact", wPocket, 30, { x: 1.9, y: 1.85, z: -0.6, w: 1.1, h: 0.45, text: "EMPTY!", sfx: "kick" }); } },
        // 26 · Would you bet on the fastest grower?: calm end shot in the golden boomtown — Ron faces camera, smiles, points up
        { set: "town", word: [14, "Would"], light: GOLDEN, steady: true, cam: CAM.fit([0, 0.95, 6], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          smoke(S, f); S.actor("ron", { x: 0, z: 6, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
