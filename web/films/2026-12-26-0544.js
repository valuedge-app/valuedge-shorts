// "The Breakup That Doubled His Fortune" — on May 15, 1911 the U.S. Supreme Court upheld the dissolution of Standard Oil into more than
// thirty companies (ABA Journal, Wikipedia, History.com, Chernow's Titan). John D. Rockefeller (1839-1937) owned about a quarter of the
// shares and got a quarter of each piece. He was playing golf with a priest when the news came, asked him whether he had any money and
// told him to buy Standard Oil (Chernow, Titan p. 545; Magellan citing Chernow). Before trading, a financial paper called the new
// companies' value "the merest guesswork"; once investors could see the assets of separately listed companies, many shares doubled
// within a year (Chernow; Wikipedia "mostly doubled"; History.com "doubled and tripled").
// Invented for illustration: Walt ("you"), the barber, the dog, the newsboy, the auctioneer and bidders, every set and sign.
// Rockefeller (deceased) appears as a plain elderly cartoon golfer and speaks no invented words; the priest is a generic figure.
// No living person, no logo. Worlds: a 1911 oil field with wooden derricks and a giant tank smashed by a giant gavel; a marble
// courtroom with a raised bench; a sunny small-town 1911 main street (barber pole, newsstand, a droopy dog); a golf course with a
// flag on the green at golden hour; a book-lined auction room with a locked trunk (analogy); a navy stage where one tank becomes
// thirty-two small glass tanks, pipelines and a doubling bar chart (metaphor).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#4fd18b", NAVY = "#1f3a5a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.62; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // one tank built from n vertical slabs that can fly apart; the label is split across the slabs
  const slabTank = (B, x, z, n, sw, h, d, label) => { const full = fit(B, label, "#e8e2d4", "#24324a", n * sw, 0.5, 0), out = [];
    for (let i = 0; i < n; i++) { const g = B.dyn(B.grp(x + (i - (n - 1) / 2) * sw, 0, z, 0, 1)); B.box(sw * 0.98, h, d, "metal:#c8c4bc", 0, 0, 0, { in: g });
      B.box(sw * 0.98, 0.12, d + 0.06, "#8a2a2a", 0, h, 0, { in: g }); B.box(sw * 0.98, 0.1, d + 0.04, "#8a2a2a", 0, 0.3, 0, { in: g });
      const t = full.clone(); t.repeat.set(1 / n, 1); t.offset.set(i / n, 0); t.needsUpdate = true; B.plate(sw * 0.98, 0.5, t, 0, h * 0.6, d / 2 + 0.01, { in: g, d: 0.01 }); out.push(g); }
    return out; };
  const flyApart = (slabs, k, spread) => slabs.forEach((g, i) => { const n = slabs.length, s = i - (n - 1) / 2; g.position.x += s * spread * k; g.position.y += Math.sin(k * PI) * 0.6 * (1 - Math.abs(s) / n); g.rotation.z = -s * 0.12 * k; });
  // a wooden derrick: four leaning legs, cross bars, a crown
  const derrick = (B, x, z, h) => { for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.box(0.12, h, 0.12, "planks:#6a4a2c", x + sx * 0.7, 0, z + sz * 0.7, { rz: -sx * 0.11, rx: sz * 0.11 });
    for (let k = 1; k < 4; k++) { const y = (h * k) / 4, ww = 1.4 * (1 - k * 0.2); B.box(ww + 0.1, 0.08, 0.08, "#5a3a24", x, y, z + ww / 2); B.box(0.08, 0.08, ww + 0.1, "#5a3a24", x + ww / 2, y, z); }
    B.box(0.5, 0.25, 0.5, "#4a2e1c", x, h, z); };
  const gavel = (B, x, y, z, s) => { const g = B.dyn(B.grp(x, y, z, 0, s)); B.box(1.6, 0.12, 0.12, "planks:#7a4a2a", 0.8, 0, 0, { in: g }); B.cyl(0.32, 0.32, 0.9, "planks:#5a3420", 1.75, -0.45, 0, { in: g, seg: 16 });
    B.cyl(0.34, 0.34, 0.08, GOLD, 1.75, -0.45, 0, { in: g, seg: 16 }); B.cyl(0.34, 0.34, 0.08, GOLD, 1.75, 0.37, 0, { in: g, seg: 16 }); return g; };
  const dog = (B, x, z) => { const g = B.dyn(B.grp(x, 0, z, 0, 1)); B.ball(0.22, "#c8925a", 0, 0.32, 0, { in: g, sx: 1.5 }); for (const sx of [-0.2, 0.2]) for (const sz of [-0.1, 0.1]) B.box(0.07, 0.25, 0.07, "#c8925a", sx, 0, sz, { in: g });
    const head = B.dyn(B.grp(0.32, 0.45, 0.06, 0, 1, g)); B.ball(0.16, "#d8a26a", 0, 0, 0, { in: head }); B.ball(0.06, "#2a1a14", 0.15, -0.02, 0.06, { in: head });
    for (const sz of [-0.11, 0.11]) B.ball(0.08, "#7a4a2a", -0.02, -0.08, sz, { in: head, sy: 1.8 }); B.ball(0.025, INK, 0.08, 0.05, 0.13, { in: head }); B.ball(0.025, INK, 0.08, 0.05, -0.13, { in: head });
    B.cyl(0.03, 0.02, 0.25, "#c8925a", -0.32, 0.38, 0, { in: g, rz: 1.9, seg: 8 }); g.head = head; return g; };

  return {
    cast: {
      walt: { jacket: "#8a6a3a", pants: "#4a3a2e", boots: "#2a1a14", hat: "bowler", hair: "#3a2418", skin: "#f5cfa8", buttons: GOLD, moustache: "#3a2418" },
      walt2: { jacket: "#8a6a3a", pants: "#4a3a2e", boots: "#2a1a14", hat: "hair", hair: "#3a2418", skin: "#f5cfa8", buttons: GOLD, moustache: "#3a2418" },
      newsboy: { jacket: "#5a6a8a", pants: "#3a3a42", boots: "#2a1a14", hat: "cap", cap: "#6a5a4a", skin: "#f0c09a", build: "kid" },
      barber: { jacket: "#f4f4f0", pants: "#3a3a42", boots: "#1a1a1e", hat: "hair", hair: "#2a2a2a", skin: "#e8b48a", moustache: "#2a2a2a", buttons: "#c9c9d0" },
      rocky: { jacket: "#c8c0ac", pants: "#6a6458", boots: "#3a2418", hat: "cap", cap: "#d8d0bc", skin: "#f2d2b8", buttons: "#8a7a5a" },
      priest: { jacket: "#1e1e24", pants: "#1e1e24", boots: "#141418", hat: "hair", hair: "#8a8a8a", skin: "#f0c4a0", buttons: "#f4f4f4" },
      auctioneer: { jacket: "#3a2a4a", pants: "#2a2a30", boots: "#1a1a1e", hat: "tophat", skin: "#f2c8a4", moustache: "#8a6a4a", buttons: GOLD },
      bidder1: { jacket: "#2f5a4a", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#d8a07a" },
      bidder2: { jacket: "#a84a6a", pants: "#3a2a3a", boots: "#2a1a14", hat: "bonnet", dress: "#a84a6a", skin: "#f5c9a0" },
    },
    sets: {
      // 1911 oil field: dry grass, wooden derricks, storage tanks, and the giant STANDARD OIL tank (slabs) under a giant gavel
      oilfield: (B) => {
        B.set.landscape({ kind: "farm", hills: true, count: 14, clear: 10, seed: 4 });
        for (const [x, z, h] of [[-5, -6, 7], [4.5, -8, 8], [-9, -12, 6], [9, -13, 7], [0, -16, 9]]) derrick(B, x, z, h);
        for (const [x, z] of [[-3.4, -2.6], [3.6, -3.2]]) { B.cyl(0.8, 0.8, 1.6, "metal:#b8b4ac", x, 0, z, { seg: 20 }); B.cone(0.85, 0.3, "#8a2a2a", x, 1.6, z, { seg: 20 }); }
        H.big = slabTank(B, 0, -2.2, 6, 0.42, 2.3, 1.8, "STANDARD OIL");
        H.gavel = gavel(B, -2.2, 3.6, -2.2, 1.0);
        B.box(30, 0.04, 1.4, "dirt", 0, 0.01, 0.6);
      },
      // marble courtroom: raised dark bench, columns, gold seal, the gavel on its block
      court: (B) => {
        B.set.room({ style: "bank", w: 9, d: 6, h: 4.4, door: false });
        B.box(5.2, 1.3, 1.0, "panel:#4a2e1c", 0, 0, -2.2); B.box(5.4, 0.1, 1.2, "#3a2418", 0, 1.3, -2.2);
        for (const x of [-3.6, -1.9, 1.9, 3.6]) B.cyl(0.26, 0.3, 4.4, "marble", x, 0, -2.75, { seg: 16 });
        B.plate(2.6, 0.4, fit(B, "SUPREME COURT", "#3a2418", GOLD, 2.6, 0.4, 1), 0, 3.55, -2.96, { d: 0.03 });
        B.box(0.5, 0.1, 0.4, "#2a1a10", 0.6, 1.4, -1.9); H.cgavel = gavel(B, 0.15, 1.85, -1.85, 0.32);
        for (let i = 0; i < 3; i++) B.prop.chair({ x: -1.6 + i * 1.6, z: -2.9, ry: 0 });
        B.prop.rug({ x: 0, z: 0, w: 4, d: 3, col: "#6a2a2a" }); B.lamp(0, 3.8, 0.4, "#fff2d8", 1.0, 12);
      },
      // sunny small-town 1911 main street: a row of storefronts (BARBER with a striped pole, NEWS, GROCER, HATS), a bench, a dog
      street: (B) => {
        B.ground("cobble", 300, 300, { tile: 8 }); B.ground("concrete:#d0c8b8", 40, 3, { y: 0.01, z: -3.2 });
        const fr = [["village", 5.5, -8.4, "GROCER"], ["village", 5.2, -2.9, "BARBER"], ["victorian", 5.2, 2.5, "NEWS"], ["village", 5.5, 8.0, "HATS"]];
        fr.forEach(([st, w, x, sign], i) => B.facade({ style: st, w, x, z: -4.7, ry: 0, seed: 40 + i * 9, sign }));
        for (let i = 0; i < 3; i++) B.facade({ style: "brick", w: 7, x: -10 + i * 10, z: -30, ry: 0, seed: 70 + i });
        B.cyl(0.12, 0.12, 1.3, "stripes:#d23a3a:#f4f4f4", -1.0, 0.9, -4.4, { seg: 14 }); B.ball(0.14, "#f4f4f0", -1.0, 2.25, -4.4);
        B.box(1.0, 0.9, 0.6, "#2f5a3a", 2.4, 0, -3.9); B.plate(0.9, 0.25, fit(B, "EXTRA", RED, CREAM, 0.9, 0.25), 2.4, 0.95, -3.59, { d: 0.02 });
        for (let i = 0; i < 4; i++) B.box(0.4, 0.04, 0.3, "#f2ede0", 2.2 + (i % 2) * 0.42, 0.9 + Math.floor(i / 2) * 0.04, -3.9);
        B.prop.bench({ x: 5.0, z: -3.7 }); B.prop.lampPost({ x: -4.2, z: -3.6 }); B.prop.lampPost({ x: 6.6, z: -3.6 });
        H.dog = dog(B, -2.2, -2.6);
      },
      // golf course at golden hour: rolling grass, a lighter green with the flag and the hole, a white ball, trees
      golf: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, count: 18, clear: 9, seed: 12 });
        B.cyl(3.2, 3.2, 0.04, "grass", 0.6, 0, -2.4, { seg: 36 }); B.cyl(3.0, 3.0, 0.05, "#8ad06a", 0.6, 0, -2.4, { seg: 36 });
        B.cyl(0.11, 0.11, 0.06, "#1a2a1a", 1.6, 0.0, -2.2, { seg: 16 });
        H.pole = B.dyn(B.cyl(0.025, 0.025, 2.2, "#f4f4f0", 1.6, 0, -2.2, { seg: 8 })); H.flag = B.dyn(B.grp(1.6, 1.85, -2.2, 0, 1)); B.box(0.6, 0.38, 0.02, RED, 0.3, 0, 0, { in: H.flag });
        H.ball = B.dyn(B.ball(0.065, "#ffffff", 0.2, 0.05, -2.0));
        B.prop.tree({ x: -4, z: -7, kind: "oak" }); B.prop.tree({ x: 5, z: -9, kind: "oak" }); B.prop.tree({ x: -1.5, z: -12, kind: "pine" });
        B.box(0.4, 0.8, 0.3, "#8a5a34", -1.9, 0, -2.6, { rz: 0.15 }); for (let i = 0; i < 3; i++) B.cyl(0.02, 0.02, 1.1, "#c8c8c8", -1.95 + i * 0.06, 0.4, -2.6, { rz: 0.15, seg: 6 });
      },
      // book-lined auction room by lamplight: a lectern, a pedestal with a locked iron-bound trunk full of gold
      auction: (B) => {
        B.set.room({ style: "library", w: 8, d: 6, h: 3.6, door: false });
        B.prop.pedestal({ x: 0, z: -1.6, r: 0.8, h: 0.6, col: "#5a3420", trim: GOLD });
        B.box(1.2, 0.6, 0.7, "planks:#7a4a2a", 0, 0.6, -1.6); for (const sx of [-0.45, 0.45]) B.box(0.08, 0.62, 0.72, "metal:#3a3a40", sx, 0.6, -1.6);
        H.gold = B.dyn(B.grp(0, 1.12, -1.6, 0, 1)); for (let i = 0; i < 9; i++) B.cyl(0.09, 0.09, 0.03, GOLD, -0.4 + (i % 5) * 0.2, 0.02 * Math.floor(i / 5), -0.12 + (i % 3) * 0.12, { in: H.gold, seg: 14 });
        B.box(0.9, 0.18, 0.08, "#e8b83a", 0, 0, 0.1, { in: H.gold });
        H.lid = B.dyn(B.grp(0, 1.2, -1.95, 0, 1)); B.box(1.24, 0.16, 0.72, "planks:#6a3a20", 0, 0, 0.35, { in: H.lid }); B.box(0.2, 0.24, 0.06, "metal:#c9a44a", 0, -0.12, 0.72, { in: H.lid });
        B.box(0.7, 1.15, 0.5, "panel:#4a2e1c", 2.3, 0, -1.8); B.plate(0.6, 0.18, fit(B, "AUCTION", "#3a2418", GOLD, 0.6, 0.18), 2.3, 0.85, -1.54, { d: 0.02 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.6, z: -1.2, intensity: 3 }); B.lamp(0, 3.0, 1.0, "#ffe2b0", 0.9, 10);
      },
      // navy metaphor stage: a big tank, 32 small tanks (metal shells over glowing oil, with price tags), pipelines, a bar chart, a giant newspaper
      stage: (B) => {
        B.set.stage({ floor: "#2a4a6a", back: NAVY });
        H.sbig = slabTank(B, 0, -1.6, 6, 0.5, 2.6, 2.0, "STANDARD OIL");
        H.small = B.dyn(B.grp(0, 0, 0, 0, 1)); H.shells = []; H.tags = B.dyn(B.grp(0, 0, 0, 0, 1)); H.pipes = B.dyn(B.grp(0, 0, 0, 0, 1));
        const prices = [41, 87, 23, 160, 58, 72, 35, 95, 120, 44, 66, 29, 81, 140, 52, 38, 77, 101, 26, 63, 49, 115, 92, 31, 70, 55, 88, 46, 134, 60, 37, 99];
        for (let i = 0; i < 32; i++) { const cx = -1.75 + (i % 8) * 0.5, cz = -3.0 + Math.floor(i / 8) * 0.62;
          B.cyl(0.16, 0.16, 0.36, "glass:#f2a83a:lit", cx, 0, cz, { in: H.small, seg: 14 });
          const sh = B.dyn(B.grp(cx, 0, cz, 0, 1, H.small)); B.cyl(0.18, 0.18, 0.4, "metal:#c8c4bc", 0, 0, 0, { in: sh, seg: 14 }); B.cyl(0.19, 0.19, 0.05, "#8a2a2a", 0, 0.4, 0, { in: sh, seg: 14 }); H.shells.push(sh);
          B.plate(0.3, 0.13, fit(B, "$" + prices[i], CREAM, INK, 0.3, 0.13, 1), cx, 0.62, cz, { in: H.tags, d: 0.01 }); }
        for (let r = 0; r < 4; r++) B.box(3.6, 0.04, 0.04, "#2a2a30", 0, 0.12, -3.0 + r * 0.62 + 0.22, { in: H.pipes });
        for (let c = 0; c < 8; c++) B.box(0.04, 0.04, 1.9, "#2a2a30", -1.75 + c * 0.5 + 0.22, 0.12, -2.07, { in: H.pipes });
        H.bars = B.prop.bars3d({ x: 0, z: -5.2, vals: [0.35, 0.45, 0.55, 0.7, 0.85, 1.0], h: 2.6, bw: 0.42, gap: 0.16, cols: [GREEN] });
        H.paper = B.dyn(B.grp(-2.6, 0, -1.4, 0.4, 1)); B.plate(1.2, 1.6, fit(B, "GUESSWORK", "#f2ede0", INK, 1.2, 0.4, 0), 0, 1.1, 0, { in: H.paper, d: 0.02, edge: "#c8c0b0" });
        B.plate(1.2, 0.3, fit(B, "THE DAILY NEWS", "#f2ede0", "#6a5a4a", 1.2, 0.3, 0), 0, 1.78, 0.02, { in: H.paper, d: 0.01 });
        B.lamp(0, 4.5, 1.5, "#fff2d8", 1.1, 14);
      },
    },
    shots: (() => {
      const FIELD = K.light("day", { hemi: 1.6 }), COURT = K.light("interior", { hemi: 1.8 }), STREET = K.light("day", { hemi: 1.6 });
      const GOLF = K.light("golden", { hemi: 1.6 }), AUC = K.light("lamp", { hemi: 1.7 }), STAGE = K.backdrop(NAVY), FOG = K.light("mind", { hemi: 1.6 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 70)); return { p: [3.4 - 3.2 * k, 1.6 + 0.4 * k, 6.5 - 1.6 * k], t: [0.6 - 0.6 * k, 1.5, -2.2], fov: 46 }; };
      const wSmash = W(0, "smashed"), wDoubled0 = W(0, "doubled."),
        wNine = W(1, "Nineteen"), wBroken = W(1, "broken"),
        wWalt = W(2, "Walt,"), wShout = W(2, "shout"),
        wBiggest = W(3, "biggest"), wChopped = W(3, "chopped"), wThirty = W(3, "thirty"),
        wShakes = W(4, "shakes"), wSorry = W(4, "sorry."), wSell = W(5, "sell."),
        wQuarter = W(6, "quarter"), wGolf6 = W(6, "golf."), wWhy = W(6, "Why?"),
        wLocked = W(7, "locked"), wMuch = W(7, "much"),
        wOpen = W(8, "Open"), wSpread = W(8, "spread"), wCount = W(8, "count"),
        wGuess = W(9, "guesswork."),
        wShares = W(10, "shares"), wNumbers = W(10, "numbers."),
        wOil11 = W(11, "oil,"), wPipes = W(11, "pipelines,"), wProfits = W(11, "profits."),
        wWithin = W(12, "Within"), wDoubled = W(12, "doubled."),
        wPriest = W(13, "priest"), wBuy = W(13, "buy"), wOil = W(13, "Oil.");
      const gavelSwing = (g, f, fHit, up) => { const k = E.prog(f, fHit - 10, fHit); g.rotation.z = f < fHit ? (up ?? 1.1) * (1 - k * k) : -0.02 + Math.sin(Math.max(0, f - fHit) * 0.6) * 0.04 * Math.exp(-(f - fHit) * 0.15); };
      const stageShowSmall = (k) => { H.small.scale.setScalar(Math.max(0.001, k)); };
      const stageHideBig = () => H.sbig.forEach((g) => (g.visible = false));
      const noTags = () => (H.tags.visible = false), noPipes = () => (H.pipes.visible = false);
      const lidOpen = (k) => { H.lid.rotation.x = -1.9 * k; }; const goldShow = (k) => { H.gold.scale.setScalar(Math.max(0.001, k)); };

      return [
        // 0 · The government smashed his company into pieces,: frame 0 — camera rushes at the giant tank; a giant gavel smashes it apart
        { set: "oilfield", f: 0, light: FIELD, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          gavelSwing(H.gavel, f, wSmash + 2, 1.3); flyApart(H.big, E.ss(E.prog(f, wSmash + 2, wSmash + 26)), 0.55);
          titled(S, hookCam(f), "BROKEN UP. TWICE AS RICH.");
          S.kick(wSmash + 2, 0.3); S.pop("impact", wSmash + 2, 30, { x: 0, y: 2.6, z: -1.6, w: 1.6, h: 0.8, text: "SMASH!", sfx: "kick" });
          S.pop("burst", wSmash + 2, 22, { x: 0, y: 1.5, z: -1.2, w: 2.0, h: 1.6 }); } },
        // 1 · and his fortune doubled.: whip to the golf course — the old golfer smiles as coins rain: x2
        { set: "golf", word: [0, "and"], trans: "whip", dir: 1, light: GOLF, coc: 4, cam: CAM.fit([-0.4, 1.35, -2.0], { w: 2.0, a0: -10, a1: -2, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("rocky", { x: -0.4, z: -2.1, expr: "smile_closed", look: 0.2 });
          for (let i = 0; i < 6; i++) S.pop("coin", wDoubled0 - 12 + i * 4, 22, { x: -1.0 + i * 0.25, y: 2.1 - (i % 2) * 0.2, z: -1.8, w: 0.18, h: 0.18, sfx: i ? false : undefined });
          S.pop("label", wDoubled0 - 2, 30, { x: -0.4, y: 2.25, z: -1.8, w: 0.6, h: 0.3, text: "x2", bg: GREEN, col: INK, hold: true }); } },
        // 2 · Nineteen eleven. The Supreme Court: dissolve to the marble courtroom: 1911
        { set: "court", word: [1, "Nineteen"], trans: "dissolve", light: COURT, coc: 3, cam: CAM.fit([0, 1.8, -2.2], { w: 4.6, a0: -12, a1: -4, elev: 6, push: 0.06 }), act: (S, u, f) => {
          S.pop("label", wNine + 2, 50, { x: -1.2, y: 2.6, z: -1.6, w: 1.1, h: 0.4, text: "1911", bg: GOLD, col: INK, hold: true }); } },
        // 3 · orders Standard Oil broken up.: close on the gavel — it slams on "broken": BROKEN UP!
        { set: "court", word: [1, "orders"], light: COURT, coc: 8, cam: CAM.fit([0.5, 1.7, -1.9], { w: 1.4, a0: 14, a1: 6, elev: 8, push: 0.08 }), act: (S, u, f) => {
          gavelSwing(H.cgavel, f, wBroken + 2, 1.0); S.kick(wBroken + 2, 0.22);
          S.pop("impact", wBroken + 2, 30, { x: 0.5, y: 2.15, z: -1.6, w: 1.1, h: 0.5, text: "BROKEN UP!", sfx: "kick" }); } },
        // 4 · Imagine you're Walt, a small shareholder,: whip to main street — Walt with his certificate: YOU: WALT
        { set: "street", word: [2, "Imagine"], trans: "whip", dir: -1, light: STREET, coc: 4, cam: CAM.fit([0.4, 1.4, -2.4], { w: 2.4, a0: -12, a1: -4, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("walt", { x: 0.4, z: -2.4, expr: "smile", prop: "paper", look: 0.1 });
          S.pop("label", wWalt - 2, 50, { x: 0.4, y: 2.3, z: -2.2, w: 1.1, h: 0.28, text: "YOU: WALT", bg: GOLD, col: INK, hold: true }); } },
        // 5 · hearing newsboys shout it.: the newsboy by the EXTRA stand yells: "Extra! Extra!"
        { set: "street", word: [2, "hearing"], light: STREET, coc: 4, cam: CAM.fit([2.0, 1.2, -3.0], { w: 2.4, a0: 10, a1: 4, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("newsboy", { x: 1.6, z: -3.0, expr: "laugh", prop: "paper", look: 0.2 }); S.actor("walt", { x: 3.0, z: -2.8, expr: "nervous", look: -0.5 });
          S.say("Extra! Extra!", wShout - 8, 40, { x: 1.4, y: 2.0, z: -2.8, w: 1.0, h: 0.34, tail: "left" }); } },
        // 6 · The biggest oil company on Earth,: whip to the navy stage — one giant tank under a spotlight: No. 1
        { set: "stage", word: [3, "The"], trans: "whip", dir: 1, light: STAGE, coc: 2, cam: CAM.fit([0, 1.4, -1.6], { w: 3.6, a0: -14, a1: -6, elev: 6, push: 0.06 }), act: (S, u, f) => {
          stageShowSmall(0); noTags(); noPipes(); H.paper.visible = false; H.bars.grow(0.001);
          S.pop("glow", wBiggest, 40, { x: 0, y: 1.3, z: -1.4, w: 3.2, h: 3.0 });
          S.pop("label", wBiggest + 2, 40, { x: 0, y: 3.0, z: -1.4, w: 1.9, h: 0.36, text: "BIGGEST ON EARTH", bg: GOLD, col: INK, hold: true }); } },
        // 7 · chopped into over thirty pieces.: smash — the slabs fly off and thirty-two small tanks pop up: 30+ PIECES
        { set: "stage", word: [3, "chopped"], lead: 3, trans: "smash", light: STAGE, coc: 2, cam: CAM.fit([0, 1.0, -2.2], { w: 4.2, a0: 6, a1: 0, elev: 14, push: 0.04 }), act: (S, u, f) => {
          noTags(); noPipes(); H.paper.visible = false; H.bars.grow(0.001);
          const k = E.ss(E.prog(f, wChopped, wChopped + 16)); flyApart(H.sbig, k, 1.6); if (k > 0.9) stageHideBig();
          stageShowSmall(E.back ? E.back(E.prog(f, wChopped + 8, wThirty)) : E.ss(E.prog(f, wChopped + 8, wThirty))); S.kick(wChopped + 1, 0.25);
          S.pop("impact", wChopped + 1, 24, { x: 0, y: 2.6, z: -1.6, w: 1.4, h: 0.6, text: "CHOP!", sfx: "kick" });
          S.pop("label", wThirty - 2, 40, { x: 0, y: 1.9, z: -0.6, w: 1.6, h: 0.42, text: "30+ PIECES", bg: CREAM, col: INK, hold: true }); } },
        // 8 · Your barber shakes his head.: whip to the barber pole — the barber shakes his head
        { set: "street", word: [4, "Your"], trans: "whip", dir: -1, light: STREET, coc: 5, cam: CAM.fit([-1.4, 1.5, -3.4], { w: 1.9, a0: -8, a1: -2, elev: 2, push: 0.08 }), act: (S, u, f) => {
          S.actor("barber", { x: -1.6, z: -3.5, expr: "stern", look: Math.sin(f * 0.35) * 0.7 * (f > wShakes - 4 ? 1 : 0), headTilt: Math.sin(f * 0.35) * 0.08 }); } },
        // 9 · Even your dog looks sorry.: low insert — the droopy dog hangs its head, a sweat drop
        { set: "street", word: [4, "Even"], light: STREET, coc: 10, steady: true, cam: CAM.still([-1.0, 0.75, -0.4], [-2.0, 0.4, -2.6], 40), act: (S, u, f) => {
          H.dog.head.rotation.z = -0.35 - 0.1 * E.ss(E.prog(f, wSorry - 10, wSorry)); S.pop("sweat", wSorry - 6, 26, { x: -1.9, y: 0.75, z: -2.4, w: 0.14, h: 0.14 }); } },
        // 10 · So you sell.: Walt thrusts out the certificate: SOLD!
        { set: "street", word: [5, "So"], trans: "whip", dir: 1, light: STREET, coc: 5, cam: CAM.fit([0.4, 1.4, -2.4], { w: 1.8, a0: 8, a1: 2, elev: 2, push: 0.1 }), act: (S, u, f) => {
          S.actor("walt", { x: 0.4, z: -2.4, expr: "nervous", prop: "paper", look: 0 }); S.pop("sweat", wSell - 8, 24, { x: 0.7, y: 1.85, z: -2.2, w: 0.16, h: 0.16 });
          S.pop("label", wSell - 2, 26, { x: 0.4, y: 2.25, z: -2.1, w: 0.8, h: 0.3, text: "SOLD!", bg: RED, col: CREAM, hold: true }); } },
        // 11 · But the man who owns a quarter of it: dissolve to the golf course — the old golfer strolls the green, the priest beside him: OWNS 1/4
        { set: "golf", word: [6, "But"], trans: "dissolve", light: GOLF, coc: 3, cam: CAM.fit([0.0, 1.2, -2.4], { w: 3.4, a0: -16, a1: -8, elev: 6, push: 0.05 }), act: (S, u, f) => {
          S.actor("rocky", { x: -0.6 + 0.25 * u, z: -2.4, mode: "stroll", phase: f * 0.045, expr: "smile", look: 0.3 }); S.actor("priest", { x: 0.7, z: -2.6, expr: "smile", look: -0.4 });
          S.pop("label", wQuarter - 2, 40, { x: -0.5, y: 2.2, z: -2.2, w: 1.1, h: 0.3, text: "OWNS 1/4", bg: GOLD, col: INK, hold: true }); } },
        // 12 · is calmly playing golf. Why?: close on him, eyes closed, perfectly calm; a question mark on "Why?"
        { set: "golf", word: [6, "is"], light: GOLF, coc: 7, cam: CAM.fit([-0.3, 1.45, -2.3], { w: 1.5, a0: 6, a1: 0, elev: 2, push: 0.08 }), act: (S, u, f) => {
          S.actor("rocky", { x: -0.3, z: -2.4, expr: f > wGolf6 ? "whistle" : "smile_closed", look: 0 });
          S.pop("label", wGolf6 - 4, 24, { x: -0.3, y: 2.12, z: -2.1, w: 0.8, h: 0.24, text: "CALM", bg: GREEN, col: INK, hold: true });
          S.pop("question", wWhy - 2, 30, { x: 0.2, y: 1.95, z: -2.1, w: 0.3, h: 0.45 }); } },
        // 13 · You see, nobody bids much for a locked trunk.: whip to the auction room — a locked trunk on a pedestal: LOCKED
        { set: "auction", word: [7, "You"], trans: "whip", dir: -1, light: AUC, coc: 3, cam: CAM.fit([0.4, 1.3, -1.6], { w: 3.0, a0: -14, a1: -6, elev: 6, push: 0.06 }), act: (S, u, f) => {
          lidOpen(0); goldShow(0); S.actor("auctioneer", { x: 1.5, z: -2.3, expr: "nervous", prop: "point", look: -0.5 });
          S.pop("label", wLocked - 2, 30, { x: 0, y: 1.75, z: -1.3, w: 0.8, h: 0.24, text: "LOCKED", bg: RED, col: CREAM, hold: true }); } },
        // 14 · (bids much): reverse — two bored bidders, one paddle: "One dollar?"
        { set: "auction", word: [7, "bids"], light: AUC, coc: 4, cam: CAM.fit([-1.9, 1.35, -1.0], { w: 2.4, a0: -16, a1: -10, elev: 4, push: 0.06 }), act: (S, u, f) => {
          lidOpen(0); goldShow(0); S.actor("bidder1", { x: -2.4, z: -1.1, expr: "neutral", look: 0.3 }); S.actor("bidder2", { x: -1.35, z: -1.0, expr: "smile_closed", look: 0.3 });
          S.say("One dollar?", wMuch - 2, 36, { x: -2.3, y: 2.1, z: -0.9, w: 0.9, h: 0.32, tail: "left" }); } },
        // 15 · Open it, spread the gold out,: the lid swings open, gold spills and glows
        { set: "auction", word: [8, "Open"], trans: "whip", dir: 1, light: AUC, coc: 6, cam: CAM.fit([0, 1.15, -1.6], { w: 1.8, a0: 8, a1: 2, elev: 14, push: 0.08 }), act: (S, u, f) => {
          lidOpen(E.ss(E.prog(f, W(8, "Open"), W(8, "it,") + 8))); goldShow(E.ss(E.prog(f, wSpread - 4, wSpread + 14)) * 1.1);
          S.pop("glow", wSpread, 40, { x: 0, y: 1.3, z: -1.5, w: 1.6, h: 1.2 }); S.pop("sparks", W(8, "gold") - 2, 26, { x: 0, y: 1.5, z: -1.4, w: 1.2, h: 0.6 }); } },
        // 16 · and everyone can count it.: the bidders leap up, paddles high: "A fortune!"
        { set: "auction", word: [8, "and"], light: AUC, coc: 4, cam: CAM.fit([-1.6, 1.35, -1.0], { w: 2.6, a0: 10, a1: 4, elev: 4, push: 0.06 }), act: (S, u, f) => {
          lidOpen(1); goldShow(1.1); S.actor("bidder1", { x: -2.4, z: -1.1, expr: "shock", prop: "up", look: 0.3 }); S.actor("bidder2", { x: -1.35, z: -1.0, expr: "laugh", prop: "up", look: 0.3 });
          S.say("A fortune!", wCount - 6, 30, { x: -1.3, y: 2.15, z: -0.9, w: 0.9, h: 0.32, tail: "right" }); } },
        // 17 · Before trading, one paper called...: push through the gold glow onto the stage in fog — small tanks, question marks
        { set: "stage", word: [9, "Before"], trans: "zoom", light: FOG, coc: 6, cam: CAM.fit([0, 0.6, -2.2], { w: 3.4, a0: -10, a1: -4, elev: 18, push: 0.05 }), act: (S, u, f) => {
          stageHideBig(); noTags(); noPipes(); H.paper.visible = false; H.bars.grow(0.001);
          for (let i = 0; i < 5; i++) S.pop("question", W(9, "Before") + 6 + i * 6, 40, { x: -1.4 + i * 0.7, y: 1.0 + (i % 2) * 0.3, z: -2.2, w: 0.25, h: 0.38, sfx: i ? false : undefined }); } },
        // 18 · the new companies' value guesswork.: the giant newspaper slides in: GUESSWORK
        { set: "stage", word: [9, "called"], light: FOG, coc: 4, cam: CAM.fit([-2.6, 1.2, -1.4], { w: 1.8, a0: 18, a1: 10, elev: 2, push: 0.06 }), act: (S, u, f) => {
          stageHideBig(); noTags(); noPipes(); H.bars.grow(0.001); H.paper.position.y = -1.8 * (1 - E.ss(E.prog(f, S.a, S.a + 12)));
          S.pop("question", wGuess, 30, { x: -2.0, y: 2.2, z: -1.2, w: 0.3, h: 0.45 }); } },
        // 19 · Now each piece had its own shares: clear light — every small tank gets its own price tag
        { set: "stage", word: [10, "Now"], trans: "dissolve", light: STAGE, coc: 3, cam: CAM.fit([0, 0.7, -2.1], { w: 3.4, a0: 8, a1: 2, elev: 16, push: 0.05 }), act: (S, u, f) => {
          stageHideBig(); noPipes(); H.paper.visible = false; H.bars.grow(0.001); H.tags.scale.setScalar(Math.max(0.001, E.ss(E.prog(f, wShares - 10, wShares + 6))));
          S.pop("label", wShares - 2, 30, { x: 0, y: 1.6, z: -2.0, w: 1.4, h: 0.3, text: "OWN SHARES", bg: GOLD, col: INK, hold: true }); } },
        // 20 · and its own numbers.: insert on a row of price tags
        { set: "stage", word: [10, "and"], light: STAGE, coc: 10, steady: true, cam: CAM.still([0.4, 0.95, -0.9], [0.1, 0.6, -2.4], 40), act: (S, u, f) => {
          stageHideBig(); noPipes(); H.paper.visible = false; H.bars.grow(0.001); S.pop("stars", wNumbers, 24, { x: 0.1, y: 0.9, z: -1.9, w: 0.5, h: 0.3 }); } },
        // 21 · Investors could finally see the oil, the pipelines, the profits.: the shells vanish, oil glows; pipes appear; coins rise
        { set: "stage", word: [11, "Investors"], trans: "whip", dir: -1, light: STAGE, coc: 3, cam: CAM.fit([0, 0.6, -2.1], { w: 3.0, a0: -8, a1: -2, elev: 22, push: 0.05 }), act: (S, u, f) => {
          stageHideBig(); H.paper.visible = false; H.bars.grow(0.001); if (f > wOil11 - 2) H.shells.forEach((g) => (g.visible = false)); H.pipes.visible = f > wPipes - 2;
          S.pop("label", wOil11 - 2, 26, { x: -0.9, y: 1.2, z: -2.0, w: 0.6, h: 0.22, text: "OIL", bg: GOLD, col: INK, hold: true });
          S.pop("label", wPipes - 2, 26, { x: 0.0, y: 1.35, z: -2.0, w: 0.95, h: 0.22, text: "PIPELINES", bg: CREAM, col: INK, hold: true });
          for (let i = 0; i < 6; i++) S.pop("coin", wProfits - 6 + i * 3, 24, { x: -1.2 + i * 0.5, y: 0.9, z: -2.0, w: 0.16, h: 0.16, rise: 0.6, sfx: i ? false : undefined });
          S.pop("label", wProfits - 2, 26, { x: 0.9, y: 1.2, z: -2.0, w: 0.8, h: 0.22, text: "PROFITS", bg: GREEN, col: INK, hold: true }); } },
        // 22 · Within a year, many pieces: the bar chart behind the tanks climbs (music stops)
        { set: "stage", word: [12, "Within"], light: STAGE, coc: 3, cam: CAM.fit([0, 1.4, -4.4], { w: 3.4, a0: 4, a1: -2, elev: 6, push: 0.08 }), act: (S, u, f) => {
          stageHideBig(); H.paper.visible = false; H.shells.forEach((g) => (g.visible = false)); H.bars.grow(0.5 + 0.5 * E.ss(E.prog(f, W(12, "many") - 4, wDoubled + 4)));
          S.pop("arrow", W(12, "pieces") - 2, 36, { x: 1.9, y: 2.0, z: -4.6, w: 0.4, h: 0.6, dir: "up" }); } },
        // 23 · doubled.: smash back to the street — Walt, still holding his SOLD sign, gapes at the newspaper: DOUBLED!
        { set: "street", word: [12, "doubled."], lead: 3, trans: "smash", light: STREET, coc: 5, cam: CAM.fit([0.4, 1.4, -2.4], { w: 1.8, a0: -6, a1: 0, elev: 2, push: 0.08 }), act: (S, u, f) => {
          S.actor("walt", { x: 0.4, z: -2.4, expr: "shock", prop: "paper", look: 0 }); S.kick(wDoubled + 1, 0.18);
          S.pop("impact", wDoubled + 1, 30, { x: 0.4, y: 2.25, z: -2.1, w: 1.2, h: 0.5, text: "DOUBLED!", sfx: "kick" }); } },
        // 24 · On that golf course, he'd turned: dissolve to the green — the old golfer lines up a putt, the priest watching
        { set: "golf", word: [13, "On"], trans: "dissolve", light: GOLF, coc: 3, cam: CAM.fit([0.5, 1.1, -2.2], { w: 3.2, a0: 14, a1: 6, elev: 8, push: 0.05 }), act: (S, u, f) => {
          S.actor("rocky", { x: -0.3, z: -2.0, expr: "smile", look: 0.4 }); S.actor("priest", { x: 0.9, z: -2.7, expr: "smile", look: -0.4 }); } },
        // 25 · to the priest beside him:: two-shot — he turns and points; the priest leans in
        { set: "golf", word: [13, "to"], light: GOLF, coc: 5, cam: CAM.fit([0.3, 1.4, -2.3], { w: 2.1, a0: -6, a1: 0, elev: 2, push: 0.08 }), act: (S, u, f) => {
          S.actor("rocky", { x: -0.3, z: -2.1, expr: "grin", prop: f > wPriest ? "point" : undefined, look: 0.6 }); S.actor("priest", { x: 0.85, z: -2.4, expr: f > wPriest + 10 ? "shock" : "smile", look: -0.5 }); } },
        // 26 · buy Standard Oil.: insert on the hole — the ball rolls in on "Oil." PLUNK, coins burst
        { set: "golf", word: [13, "buy"], lead: 3, trans: "whip", dir: 1, light: GOLF, coc: 9, steady: true, cam: CAM.still([1.25, 0.95, -0.55], [1.42, 0.03, -2.15], 40), act: (S, u, f) => { H.pole.visible = false; H.flag.visible = false;
          const k = E.prog(f, W(13, "buy") - 2, wOil + 2); H.ball.position.x = 1.0 + 0.6 * Math.min(1, k * (2 - k)); H.ball.position.z = -2.12 - 0.08 * k; H.ball.position.y = f > wOil + 2 ? -0.08 : 0.05;
          S.kick(wOil + 3, 0.2); S.pop("impact", wOil + 3, 30, { x: 1.45, y: 0.35, z: -2.0, w: 0.45, h: 0.22, text: "PLUNK!", sfx: "kick" });
          for (let i = 0; i < 6; i++) S.pop("coin", wOil + 4 + i * 2, 22, { x: 1.4 + (i - 2.5) * 0.12, y: 0.25, z: -2.1, w: 0.1, h: 0.1, rise: 0.5, sfx: false }); } },
        // 27 · Would you have sold on that headline? Yes or no.: calm end shot on main street — Walt faces camera and points up at the card
        { set: "street", word: [14, "Would"], light: STREET, steady: true, cam: CAM.fit([0.4, 0.95, -2.4], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          S.actor("walt", { x: 0.4, z: -2.4, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
