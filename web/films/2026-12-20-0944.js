// "The Fog Sold You the News" — the Great Stock Exchange Fraud of 1814. In the early hours of Monday 21 February 1814 a man in a
// scarlet officer's uniform calling himself Colonel du Bourg arrived at the Ship Inn, Dover, with news that Napoleon had been killed
// by the Cossacks and the war was over (trial of de Berenger 1814; Wikipedia; History Today; Time). Haze/fog stopped the hill
// telegraph that morning (trial; All the Year Round). He went to London by post-chaise; government stock (Omnium, opened 27 1/2)
// rose above 32 (trial; Gentleman's Magazine via S. Selin). Men dressed as French officers drove over London Bridge in a chaise,
// the horses decked with laurel (trial; All the Year Round; Wikipedia). The government denied it that afternoon and prices fell back.
// The Stock Exchange committee found over GBP 1.1 million of stock sold that Monday, most bought the week before (Wikipedia; Time;
// All the Year Round). The colonel was the impostor de Berenger; the court convicted him and the men behind the trades.
// Invented for illustration: Bill ("you"), the innkeeper, brokers, clerk, crowd, the two sellers, the judge, the neighbour, every
// set, sign, board and prop. No real person is drawn as a likeness; no logos.
// Worlds: a foggy Dover harbour square at night (THE SHIP INN, lamp posts, a ship's mast in the fog); a fog-blinded signal tower
// above a dirt road with a galloping post-chaise and a LONDON signpost; the 1814 Stock Exchange hall (marble, columns, an OMNIUM
// price board, a wall clock, a clerk's ledger desk); London Bridge at noon (stone arches, river, cheering crowd, a laurel-decked
// chaise); a sunset cul-de-sac (blue flat-roof house, hedges, FOR SALE sign) for the analogy; a teal race-track stage (RUMOUR cart vs
// FACTS snail, a fog bank, a BUYERS finish line); a panelled courtroom (bench, wigged judge, gavel).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const PI = Math.PI;
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#c8202a", GREEN = "#2f8a4a", NAVY = "#1e2a5a", TEAL = "#2a7a6a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const frac = (v) => { const n = Math.floor(v + 1e-6), half = v - n > 0.25; return n + (half ? "½" : ""); };

  // ---- painters ----
  const boardPaint = (c, w, h, q) => { c.fillStyle = "#1e3a2e"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c9a44a"; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20); ctr(c);
    c.fillStyle = CREAM; c.font = font(h, 0.15, true); c.fillText("OMNIUM", w / 2, h * 0.2); c.fillStyle = q.col ?? "#f4e6b8"; c.font = font(h, 0.4, true); c.fillText(frac(q.v ?? 27.5), w / 2, h * 0.56);
    c.fillStyle = "#a8c0b0"; c.font = font(h, 0.09, true); c.fillText("GOVERNMENT STOCK", w / 2, h * 0.86); };
  const paperPaint = (c, w, h, q) => { c.fillStyle = "#efe9d8"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.1, true); c.fillText("LONDON EXTRA", w / 2, h * 0.1);
    c.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.014); c.fillStyle = RED; c.font = font(h, 0.2); c.fillText("NAPOLEON", w / 2, h * 0.36); c.fillText("DEAD!", w / 2, h * 0.58);
    c.fillStyle = "#8a8474"; for (let i = 0; i < 3; i++) c.fillRect(w * 0.08, h * (0.74 + i * 0.07), w * (i % 2 ? 0.8 : 0.84), h * 0.03); };
  const ledgerPaint = (c, w, h) => { c.fillStyle = "#f4ecd4"; c.fillRect(0, 0, w, h); c.fillStyle = "#3a2a1a"; ctr(c); c.font = font(h, 0.13, true); c.fillText("SOLD · MONDAY", w / 2, h * 0.14);
    c.strokeStyle = "#b8a888"; c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(w * 0.06, h * (0.28 + i * 0.1)); c.lineTo(w * 0.94, h * (0.28 + i * 0.1)); c.stroke(); }
    c.font = font(h, 0.08, true); c.textAlign = "left"; for (let i = 0; i < 6; i++) c.fillText("Omnium ........ £" + (100 + ((i * 37) % 120)) + ",000", w * 0.08, h * (0.34 + i * 0.1)); };

  // a cartoon horse in profile facing +x (optionally crowned with laurel)
  const horse = (B, x, y, z, laurel, parent) => {
    const g = B.dyn(B.grp(x, y, z, 0, 1, parent));
    B.ball(0.55, "#7a4a2a", 0, 1.15, 0, { in: g, sx: 1.45, sy: 0.85, sz: 0.8 });
    for (const [lx, lz] of [[-0.5, -0.22], [-0.5, 0.22], [0.5, -0.22], [0.5, 0.22]]) B.cyl(0.08, 0.07, 0.95, "#6a3a1e", lx, 0, lz, { in: g });
    const head = B.grp(0.78, 1.55, 0, 0, 1, g);
    B.box(0.28, 0.6, 0.3, "#7a4a2a", 0, -0.2, 0, { in: head, rz: -0.35 }); B.box(0.55, 0.28, 0.3, "#7a4a2a", 0.25, 0.25, 0, { in: head });
    B.box(0.2, 0.22, 0.31, "#4a2a18", 0.5, 0.2, 0, { in: head }); B.cone(0.06, 0.18, "#6a3a1e", 0.05, 0.48, 0.08, { in: head });
    B.box(0.12, 0.45, 0.06, "#2a1a10", -0.05, -0.15, 0, { in: head, rz: -0.35 });
    B.ball(0.08, "#ffffff", 0.2, 0.33, 0.16, { in: head }); B.ball(0.04, "#1a1418", 0.24, 0.33, 0.21, { in: head });
    if (laurel) for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; B.ball(0.075, i % 2 ? "#3a8a3a" : "#5aaa4a", 0.02 + 0.2 * Math.cos(a), 0.1 + 0.08 * Math.sin(a), 0.2 * Math.sin(a) + 0.0, { in: head, sz: 1.3 }); }
    B.box(0.06, 0.5, 0.06, "#2a1a10", -0.75, 0.75, 0, { in: g, rz: 0.4 });
    return g;
  };
  // a post-chaise moving along +x: body, open window posts, roof, gold trim, wheels, two horses in front
  const chaise = (B, col, laurel) => {
    const g = B.dyn(B.grp(0, 0, 0, 0, 1));
    B.box(1.9, 0.75, 1.3, col, 0, 0.55, 0, { in: g }); B.box(1.92, 0.05, 1.32, GOLD, 0, 1.15, 0, { in: g });
    for (const sx of [-0.9, 0.9]) for (const sz of [-0.62, 0.62]) B.box(0.08, 1.0, 0.08, col, sx, 1.3, sz, { in: g });
    B.box(2.0, 0.12, 1.4, col, 0, 2.3, 0, { in: g });
    for (const sx of [-0.65, 0.65]) for (const sz of [-0.7, 0.7]) B.cyl(0.42, 0.42, 0.08, "#c9a44a", sx, 0.42, sz, { in: g, rx: PI / 2, seg: 18 });
    B.box(1.6, 0.06, 0.06, "#3a2418", 1.7, 0.95, 0.2, { in: g }); B.box(1.6, 0.06, 0.06, "#3a2418", 1.7, 0.95, -0.2, { in: g });
    const h1 = horse(B, 1.9, 0, 0.25, laurel, g), h2 = horse(B, 1.9, 0, -0.45, laurel, g);
    return { g, h1, h2 };
  };

  return {
    cast: {
      colonel: { jacket: RED, pants: "#efe8d8", boots: "#1a1418", hat: "shako", capColor: "#1a1a22", skin: "#f2c8a0", moustache: "#3a2418", buttons: GOLD, pins: true },
      inn: { jacket: "#ece6d8", dress: "#ece6d8", pants: "#ece6d8", boots: "#5a3a24", hat: "beanie", cap: "#f4efe2", capColor: "#f4efe2", pom: true, skin: "#f0c4a0", build: "stout" },
      bill: { jacket: "#2f6a4a", pants: "#d8c8a0", boots: "#1a1418", hat: "tophat", capColor: "#1e1a22", skin: "#f5c9a0", buttons: GOLD },
      brk1: { jacket: "#3a3a5a", pants: "#2a2a34", boots: "#1a1418", hat: "tophat", capColor: "#2a2a30", skin: "#e8b48a", moustache: "#5a3a24" },
      brk2: { jacket: "#7a3a2a", pants: "#3a3028", boots: "#1a1418", hat: "tophat", capColor: "#4a3a2a", skin: "#f2d0b0", buttons: CREAM },
      clerk: { jacket: "#5a5a4a", pants: "#3a3a34", boots: "#1a1418", hat: "hair", hair: "#a8a8a8", skin: "#f2d0b0", buttons: CREAM },
      frA: { jacket: "#2a3a8a", pants: "#f4efe2", boots: "#1a1418", hat: "shako", capColor: NAVY, skin: "#f0c8a0", moustache: "#2a1a10", buttons: "#ffffff", pins: true },
      frB: { jacket: "#2a3a8a", pants: "#f4efe2", boots: "#1a1418", hat: "shako", capColor: NAVY, skin: "#e0a878", buttons: "#ffffff", pins: true },
      crA: { jacket: "#8a5a2a", pants: "#d8c8a0", boots: "#1a1418", hat: "tophat", capColor: "#3a2a1a", skin: "#e8b48a" },
      crB: { jacket: "#a83a5a", dress: "#a83a5a", pants: "#3a2a30", boots: "#1a1418", hat: "bonnet", capColor: "#f4e6c8", hair: "#6a3a1e", skin: "#f2c8a0" },
      crC: { jacket: "#4a6a8a", pants: "#3a3a44", boots: "#1a1418", hat: "cap", cap: "#5a4a3a", capColor: "#5a4a3a", skin: "#c98a5c", build: "kid" },
      sellA: { jacket: "#1e1a22", pants: "#2a2a30", boots: "#0e0c12", hat: "tophat", capColor: "#1e1a22", skin: "#f0c8a8", moustache: "#8a8a8a", buttons: GOLD },
      sellB: { jacket: "#3a2a4a", pants: "#2a2a30", boots: "#0e0c12", hat: "tophat", capColor: "#2a1a2a", skin: "#e8b48a", buttons: GOLD, build: "stout" },
      judge: { jacket: "#8a1a1a", dress: "#8a1a1a", pants: "#1a1418", boots: "#1a1418", hat: "wig", skin: "#f2d0b0", build: "stout" },
      nbr: { jacket: "#e8a03a", pants: "#3a4a6a", boots: "#2a2a30", hat: "hair", hair: "#3a2418", skin: "#c98a5c", build: "stout" },
      nb2: { jacket: "#5a8ad8", pants: "#2a2a34", boots: "#2a2a30", hat: "hair", hair: "#d8a040", skin: "#f2c8a0" },
      nb3: { jacket: "#d84a6a", dress: "#5a3a8a", pants: "#2a2a34", boots: "#2a2a30", hat: "hair", hair: "#1a1418", skin: "#a8704a" },
    },
    sets: {
      // foggy Dover harbour square at night: THE SHIP INN, a door that bangs open, lamp posts, a ship in the fog
      dover: (B) => {
        B.box(80, 0.1, 80, "cobble", 0, -0.1, 0);
        B.facade({ style: "village", w: 6, x: 0, z: -3, col: "#e8dcc0", lit: true, seed: 4 });
        B.facade({ style: "victorian", w: 6, x: -6.4, z: -2.2, ry: 0.35, col: "#6a7a8a", lit: true, seed: 9 });
        B.facade({ style: "village", w: 6, x: 6.4, z: -2.2, ry: -0.35, col: "#c8a888", lit: false, seed: 13 });
        B.plate(2.4, 0.55, B.textTex("THE SHIP INN", "#2a1a14", GOLD, 1024, 235), 0, 2.75, -2.86, { d: 0.06, edge: GOLD });
        H.door = B.dyn(B.grp(-0.5, 0, -2.93, 0, 1)); B.box(1.0, 2.0, 0.08, "planks:#5a3a24", 0.5, 0, 0, { in: H.door });
        B.box(1.0, 2.0, 0.02, "#ffc870", 0, 0, -2.99);
        for (const [x, z] of [[-2.6, -1.0], [2.6, -1.0], [-3.4, 4], [3.4, 4]]) B.prop.lampPost({ x, z });
        B.prop.ship({ x: -9, z: -16, ry: 0.5 }); B.prop.barrel({ x: 2.4, z: -2.6 }); B.prop.barrel({ x: 3.0, z: -2.4 }); B.prop.crate({ x: -1.8, z: -2.2, label: "DOVER" });
        B.lamp(0, 2.4, -2.0, "#ffc870", 1.6, 6); B.lamp(0, 3.4, 1.5, "#b8c8ff", 0.8, 10);
      },
      // a fog-blinded signal tower on a hill above a dirt road; a post-chaise; a LONDON signpost
      road: (B) => {
        B.set.landscape({ kind: "meadow", mountains: false, hills: true, count: 18, clear: 7, seed: 21 });
        B.box(300, 0.04, 4.2, "dirt", 0, 0, 0);
        const tw = B.grp(-1.5, 0, -9, 0, 1); B.box(1.8, 5.0, 1.8, "plaster:#d8d0c0", 0, 0, 0, { in: tw }); B.box(2.0, 0.2, 2.0, "#5a4a3a", 0, 5.0, 0, { in: tw });
        B.box(0.12, 2.6, 0.12, "#3a2a1a", -0.8, 5.2, 0, { in: tw }); B.box(0.12, 2.6, 0.12, "#3a2a1a", 0.8, 5.2, 0, { in: tw }); B.box(1.72, 0.1, 0.1, "#3a2a1a", 0, 7.7, 0, { in: tw });
        for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) B.box(0.55, 0.55, 0.06, "#1a1a20", -0.36 + k * 0.72, 5.4 + r * 0.75, 0.05, { in: tw });
        B.box(0.5, 1.0, 0.05, "#3a2a1a", 0, 0, 0.92, { in: tw });
        H.post = B.prop.sign({ x: 4, z: 2.6, text: "LONDON →", post: true, w: 1.4, h: 0.4, bg: CREAM, fg: INK });
        H.ch = chaise(B, "#2a1a2a", false);
      },
      // the 1814 Stock Exchange hall: marble, columns, OMNIUM board, wall clock, ledger desk, newspaper, FALSE notice
      exch: (B) => {
        B.set.room({ style: "bank", w: 12, d: 9, h: 5, windows: [-3.8, 4.6], door: false });
        B.plate(3.6, 0.6, B.textTex("STOCK EXCHANGE", "#2a2420", GOLD, 1300, 216), -1.4, 4.1, -4.47, { d: 0.05, edge: GOLD });
        for (const [x, z] of [[-4.9, -3.6], [4.9, -3.6], [-4.9, 0.6], [4.9, 0.6]]) { B.cyl(0.35, 0.38, 5, "marble:#e9e2d4", x, 0, z, { seg: 20 }); B.box(0.9, 0.25, 0.9, "marble:#b8a888", x, 4.75, z); }
        H.board = live(B, 2.2, 1.5, 1.8, 2.7, -4.43, boardPaint, { frame: "#c9a44a", init: { v: 27.5 } });
        H.falseTag = B.dyn(B.plate(1.3, 0.42, B.textTex("FALSE!", RED, CREAM, 800, 260), 1.8, 2.75, -4.36, { d: 0.02, ry: 0.0, edge: CREAM }));
        H.clock = B.prop.clock({ x: -1.8, y: 2.95, z: -4.4 });
        B.prop.desk({ x: -3.5, z: -3.1, w: 2.0, col: "floor:#5a3a24" });
        B.box(0.9, 0.06, 0.6, "#3a2418", -3.5, 0.8, -3.0);
        live(B, 0.84, 0.56, -3.5, 0.87, -3.0, ledgerPaint, { frame: "#3a2418", rx: -PI / 2 + 0.35 });
        for (const [x, z, s] of [[-2.3, -2.5, 1], [-1.6, -2.3, 0.9], [-1.95, -2.0, 0.8]]) B.prop.moneyBag({ x, z, size: s });
        H.paper = live(B, 0.8, 0.56, 0, -5, 0, paperPaint, { frame: "#8a8474" });
        B.lamp(0, 4.6, 1.0, "#fff0d8", 1.1, 14); B.lamp(1.8, 3.6, -3.0, "#ffe8c0", 1.1, 5);
      },
      // London Bridge at noon: stone deck and arches, the river, low parapets, far riverside houses; the laurel chaise
      bridge: (B) => {
        B.box(400, 0.05, 400, "water", 0, -1.0, 0);
        B.box(60, 0.4, 6, "concrete:#bfb29a", 0, 1.6, 0);
        for (const sz of [-3.1, 3.1]) B.box(60, 0.35, 0.3, "concrete:#a89a80", 0, 2.0, sz);
        for (let x = -24; x <= 24; x += 6) { B.box(1.4, 2.7, 6.2, "concrete:#b0a48c", x, -1.1, 0); B.box(4.6, 0.5, 6.1, "concrete:#a89a80", x + 3, 1.1, 0); B.box(4.2, 2.0, 0.05, "#20303e", x + 3, -1.0, 3.11); }
        for (let i = 0; i < 8; i++) B.facade({ style: i % 2 ? "brick" : "village", w: 6, x: -24 + i * 7, z: -26, seed: 30 + i, col: ["#c8a888", "#d8c8a8", "#a8786a", "#e8dcc0"][i % 4] });
        H.bch = chaise(B, "#1e2a5a", true);
        B.lamp(0, 6, 6, "#fff8e8", 0.8, 20);
      },
      // sunset cul-de-sac: a blue flat-roof house, hedges, a driveway, a FOR SALE sign that rises from the lawn
      nbr: (B) => {
        B.box(80, 0.1, 80, "grass", 0, -0.1, 0); B.box(2.4, 0.03, 12, "concrete:#c8c2b8", 3.4, 0, 0); B.box(40, 0.04, 6, "asphalt", 0, 0, 7);
        const hs = B.grp(0, 0, -4, 0, 1); B.box(6, 3.0, 4, "plaster:#6aa0d0", 0, 0, 0, { in: hs }); B.box(6.4, 0.3, 4.4, "#2a3a4a", 0, 3.0, 0, { in: hs });
        B.box(1.0, 2.1, 0.06, "#e8a03a", -0.6, 0, 2.02, { in: hs }); for (const wx of [-2.0, 1.4]) B.box(1.4, 1.1, 0.06, "glass:#ffe0a0:lit", wx, 1.2, 2.02, { in: hs });
        for (const x of [-4.2, -3.0, 4.6, 5.8]) B.prop.bush({ x, z: -1.6 });
        for (let i = 0; i < 4; i++) B.facade({ style: "modern", w: 7, x: -14 + i * 9, z: -14, floors: 2, seed: 50 + i, col: ["#d8a8a0", "#a8c8a0", "#e8d8a8", "#a8b8d8"][i] });
        H.sale = B.dyn(B.grp(0.6, 0, 0.6, 0, 1)); B.box(0.08, 1.3, 0.08, "#f4efe2", 0, 0, 0, { in: H.sale });
        B.plate(1.1, 0.4, B.textTex("FOR SALE", "#c8202a", "#ffffff", 1400, 509), 0, 1.0, 0.06, { in: H.sale, d: 0.03, edge: "#ffffff" });
        H.sold = B.dyn(B.plate(0.86, 0.22, B.textTex("SOLD!", GOLD, INK, 800, 205), 0, 0.82, 0.1, { in: H.sale, d: 0.02 }));
        B.lamp(0, 4, 4, "#ffd8a8", 0.8, 14);
      },
      // teal race-track stage: RUMOUR cart vs FACTS snail; a fog bank; a BUYERS finish banner
      race: (B) => {
        B.set.stage({ floor: "#1e4a3a", back: TEAL });
        B.box(5, 0.03, 0.9, "#c86a3a", 0, 0, 0.6); B.box(5, 0.03, 0.9, "#b05a34", 0, 0, -0.6);
        for (const z of [1.07, 0, -1.07]) B.box(5, 0.04, 0.05, "#ffffff", 0, 0.01, z);
        B.box(0.3, 0.05, 2.2, "stripes:#ffffff:#1a1a1a", 1.6, 0.01, 0);
        for (const z of [-1.2, 1.2]) B.box(0.08, 1.9, 0.08, "#f4efe2", 1.6, 0, z);
        B.plate(2.3, 0.45, B.textTex("BUYERS", GOLD, INK, 1024, 200), 1.6, 1.75, 0, { d: 0.05, ry: 0, edge: INK });
        H.rum = B.dyn(B.grp(-3.6, 0, 0.6, 0, 1)); B.box(0.7, 0.28, 0.42, RED, 0, 0.12, 0, { in: H.rum });
        for (const sx of [-0.25, 0.25]) for (const sz of [-0.22, 0.22]) B.ball(0.1, "#1a1a20", sx, 0.1, sz, { in: H.rum });
        B.cone(0.24, 0.6, GOLD, 0.45, 0.62, 0, { in: H.rum, rz: -PI / 2 }); B.cyl(0.06, 0.06, 0.3, "#3a3a44", 0.05, 0.4, 0, { in: H.rum });
        B.plate(0.66, 0.2, B.textTex("RUMOUR", "#ffffff", RED, 700, 212), 0, 0.27, 0.22, { in: H.rum, d: 0.01 });
        H.snail = B.dyn(B.grp(-3.6, 0, -0.6, 0, 1)); B.box(0.7, 0.12, 0.22, "#d8c8a8", 0, 0, 0, { in: H.snail }); B.ball(0.3, "#8a9ab0", -0.05, 0.38, 0, { in: H.snail });
        B.ball(0.1, "#d8c8a8", 0.38, 0.18, 0, { in: H.snail }); for (const sz of [-0.05, 0.05]) { B.cyl(0.015, 0.015, 0.2, "#d8c8a8", 0.42, 0.2, sz, { in: H.snail }); B.ball(0.035, "#1a1418", 0.42, 0.42, sz, { in: H.snail }); }
        B.plate(0.46, 0.2, B.textTex("FACTS", CREAM, "#2a3a5a", 600, 260), -0.05, 0.38, 0.31, { in: H.snail, d: 0.01 });
        H.fog = [[-0.9, 0.4, -0.7], [-0.2, 0.6, -0.9], [0.5, 0.45, -0.6], [-0.5, 0.9, -0.4], [0.2, 1.0, -1.1], [-1.3, 0.7, -1.0], [0.9, 0.8, -1.0]].map(([x, y, z]) => B.dyn(B.ball(0.42, "#e4eaee", x * 0.6 - 1.7, y * 0.8, z)));
        B.lamp(0, 6, 4, "#e8fff8", 1.0, 22); B.lamp(0, 2.5, 2, "#fff0d8", 1.4, 8);
      },
      // panelled courtroom: tall bench, plaque, gavel
      court: (B) => {
        B.set.room({ style: "library", w: 9, d: 7, h: 4.2, door: false });
        B.box(3.4, 1.3, 0.8, "panel:#5a3a24", 0, 0, -2.4); B.box(3.6, 0.08, 0.95, "#3a2418", 0, 1.3, -2.4); B.box(3.4, 0.4, 1.2, "panel:#4a2e1c", 0, 0, -3.0);
        B.plate(2.4, 0.5, B.textTex("THE COURT · 1814", "#2a1a10", GOLD, 1024, 213), 0, 3.4, -3.45, { d: 0.05, edge: GOLD });
        H.gavel = B.dyn(B.grp(0.85, 1.38, -2.2, 0, 1)); B.box(0.5, 0.05, 0.05, "#6a3a1e", 0.25, 0, 0, { in: H.gavel }); B.cyl(0.07, 0.07, 0.24, "#4a2a14", 0.5, -0.12, 0, { in: H.gavel });
        B.box(0.3, 0.06, 0.2, "#3a2418", 1.35, 1.38, -2.2);
        B.lamp(0, 3.8, 0.5, "#ffe8c8", 1.2, 12); B.lamp(0, 3.0, -2.0, "#ffd890", 1.3, 6);
      },
    },
    shots: (() => {
      const tDied = W(0, "died"), tBy0 = W(0, "By"), tTea = W(0, "teatime,"), tAlive = W(0, "alive"), tAgain = W(0, "again."),
        tFeb = W(1, "February"), tFourteen = W(1, "fourteen."), tA1 = W(1, "A"), tScarlet = W(1, "scarlet"), tStorms = W(1, "storms"), tDover = W(1, "Dover"), tInn = W(1, "inn."),
        tNap2 = W(2, "Napoleon's"), tDead2 = W(2, "dead,"), tKilled = W(2, "killed"), tCossacks = W(2, "Cossacks."),
        tFog3 = W(3, "Fog"), tBlinds = W(3, "blinds"), tSignal = W(3, "signal"), tSo3 = W(3, "so"), tRides = W(3, "rides"), tLondon3 = W(3, "London"), tHimself = W(3, "himself."),
        tImagine = W(4, "Imagine"), tYoure = W(4, "you're"), tBonds4 = W(4, "Bonds"), tLeap = W(4, "leap."), tYou4 = W(4, "You"), tBuy = W(4, "buy."),
        tThen5 = W(5, "Then"), tFrench = W(5, "French"), tParade = W(5, "parade"), tBridge = W(5, "Bridge,"), tTheir = W(5, "their"), tHorses = W(5, "horses"), tLaurel = W(5, "laurel."),
        tBy6 = W(6, "By"), tDenied = W(6, "denied."), tPrices = W(6, "Prices"), tBack = W(6, "back."), tSo6 = W(6, "So"), tRich = W(6, "rich?"),
        tThe7 = W(7, "The"), tMillion = W(7, "million"), tSold7 = W(7, "sold"), tMost = W(7, "most"), tBought7 = W(7, "bought"), tEarlier = W(7, "earlier."),
        tYou8 = W(8, "You"), tNeighbour = W(8, "neighbour"), tMovie = W(8, "movie"), tThe8 = W(8, "the"), tLists = W(8, "lists"), tHouse = W(8, "house."),
        tA9 = W(9, "A"), tRumour = W(9, "rumour"), tBeat = W(9, "beat"), tAnd9 = W(9, "and"), tStuck = W(9, "stuck"), tFog9 = W(9, "fog."),
        tThe10 = W(10, "The"), tImpostor = W(10, "impostor."),
        tThe11 = W(11, "The"), tSelling = W(11, "selling"), tHad = W(11, "had"), tHim = W(11, "him."),
        tWould = W(12, "Would");

      const DOV = K.light("night", { fog: "#4a5878", fogNear: 5, fogFar: 30, hemi: 1.3 });
      const FOG = K.light("storm", { fog: "#b8c0c8", fogNear: 3, fogFar: 24, skyTop: "#a8b0b8", skyHor: "#cdd2d6", sat: 0.8, hemi: 1.45 });
      const NOON = K.light("noon", { fog: "#d8e0e8", fogNear: 25, fogFar: 140 });
      const AFT = K.mixLight(K.light("interior"), K.light("golden"), 0.5);
      const ST = K.backdrop(TEAL, { hemi: 1.35 });
      const SPOT = K.mixLight(K.light("lamp"), K.light("danger"), 0.35);

      const exch = (o = {}) => { H.board.draw({ v: o.v ?? 27.5, col: o.col }); H.falseTag.visible = !!o.falseTag; H.falseTag.scale.setScalar(o.tagS ?? 1); if (!o.paper) H.paper.p.position.set(0, -5, 0); };
      const chAt = (C, x) => { C.g.position.set(x, 0, 0); };
      const gallop = (C, f) => { C.h1.position.y = 0.07 * Math.abs(Math.sin(f * 0.38)); C.h2.position.y = 0.07 * Math.abs(Math.sin(f * 0.38 + 1.3)); C.g.position.y = 0.025 * Math.abs(Math.sin(f * 0.38 + 0.6)); };
      const race = (o = {}) => { H.rum.scale.setScalar(1.5); H.snail.scale.setScalar(1.5); H.rum.position.x = o.rx ?? -2.0; H.snail.position.x = o.sx ?? -2.0; H.fog.forEach((b, i) => { const s = Math.max(0.001, (o.fog ?? 0) * (0.8 + 0.15 * (i % 3))); b.scale.setScalar(s); b.visible = s > 0.01; }); };
      const nbr = (o = {}) => { const k = o.sale ?? 0; H.sale.position.y = -1.6 * (1 - k); H.sale.visible = k > 0.01; H.sold.visible = !!o.sold; };

      // hook camera (shot 0) shared with its title label
      const hookCam = (f) => { const k = E.easeInOut ? E.easeInOut(E.prog(f, 34, 75)) : E.ss(E.prog(f, 34, 75)); return { p: [0, 1.5 + 0.35 * k, 2.2 + 3.2 * k], t: [0, 1.38 + 0.1 * k, 0], fov: 44 }; };
      const BRX = (f) => -7 + (f - tThen5) * 0.035; // the laurel chaise on the bridge

      return [
        // 0 · frame 0: a newspaper NAPOLEON DEAD! spins out of the depth of the Exchange hall and slaps to a stop; pull back to cheering brokers
        { set: "exch", f: 0, light: "interior", steady: true, coc: 2, cam: (u, lf, f) => hookCam(f),
          act: (S, u, f) => { exch({ paper: true }); const q = E.easeOut(E.prog(f, 0, 20)), fall = E.easeIn(E.prog(f, 40, 62));
            H.paper.p.position.set(0.6 * (1 - q), 3.2 - 1.92 * q - 1.3 * fall, -8 + 8.2 * q); H.paper.p.rotation.set(-1.4 * fall, 0, 7 * (1 - q) + 0.6 * fall);
            S.sfx("whoosh", 1); S.kick(20, 0.08);
            S.actor("brk1", { x: -1.3, z: -1.4, expr: f > 30 ? "laugh" : "grin", prop: "up", look: 0.3 }); S.actor("brk2", { x: 1.3, z: -1.6, expr: f > 30 ? "laugh" : "grin", prop: "fists", look: -0.3 });
            S.pop("confetti", 34, 44, { x: 0, y: 2.8, z: -1.2, w: 2.6, h: 1.4 });
            const c = hookCam(f), dl = Math.hypot(c.t[0] - c.p[0], c.t[1] - c.p[1], c.t[2] - c.p[2]), qq = 1.4 / dl;
            S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * qq, y: c.p[1] + (c.t[1] - c.p[1]) * qq + 0.4, z: c.p[2] + (c.t[2] - c.p[2]) * qq, w: 0.56, h: 0.15, text: "NAPOLEON 'DIED' FOR ONE MORNING", bg: GOLD, col: INK, hold: true }); } },
        // 1 · By teatime, he was alive again.: the wall clock races to four; ALIVE! pops; a broker gapes below
        { set: "exch", word: [0, "By"], light: AFT, coc: 9, cam: CAM.fit([-1.75, 2.3, -4.0], { w: 1.8, a0: 8, a1: 2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { exch(); if (H.clock && H.clock.time) H.clock.time(10 + 6 * E.ss(E.prog(f, tTea - 4, tAlive))); S.actor("brk1", { x: -1.4, z: -3.3, expr: f >= tAlive ? "shock" : "neutral", look: 0.2 });
            S.pop("label", tTea, 40, { x: -1.8, y: 3.6, z: -4.2, w: 1.0, h: 0.26, text: "TEATIME", bg: CREAM, col: INK, hold: true });
            S.pop("word", tAlive, 30, { x: -1.2, y: 2.3, z: -4.0, w: 0.9, h: 0.32, text: "ALIVE?!", col: RED }); S.kick(tAlive + 2, 0.06); } },
        // 2 · February 1814.: whip to foggy Dover at night; crane down over the lamp posts to the inn; label
        { set: "dover", word: [1, "February"], trans: "whip", dir: 1, light: DOV, coc: 1, cam: CAM.keys([[0, { p: [0.4, 4.6, 9.5], t: [0, 1.9, -3], fov: 46 }], [1, { p: [0.2, 2.7, 7.2], t: [0, 1.7, -3], fov: 44 }]]),
          act: (S, u, f) => { S.pop("smoke", tFeb + 4, 50, { x: -2.0, y: 1.2, z: 1.0, w: 2.4, h: 1.0, sfx: false });
            S.pop("label", tFourteen - 6, 50, { x: 0, y: 3.9, z: 0, w: 2.6, h: 0.55, text: "DOVER · FEBRUARY 1814", bg: "#2a1a14", col: GOLD, hold: true }); } },
        // 3 · A colonel in scarlet: the colonel marches out of the fog toward the inn
        { set: "dover", word: [1, "A"], lead: 3, light: DOV, cam: CAM.fit([1.1, 1.3, -1.1], { w: 3.0, a0: -12, a1: -4, elev: 3, push: 0.06 }),
          act: (S, u, f) => { S.actor("colonel", { x: 1.9 - 1.3 * E.ss(u), z: -0.9, expr: "stern", side: true, flip: true, mode: "march", phase: f * 0.06 });
            S.pop("smoke", S.a, 40, { x: 2.2, y: 0.6, z: -0.4, w: 1.6, h: 0.7, sfx: false }); S.pop("word", tScarlet + 3, 26, { x: 1.4, y: 2.3, z: -0.8, w: 1.0, h: 0.3, text: "SCARLET", col: RED }); } },
        // 4 · storms into a Dover inn.: BANG — the inn door flies open; the innkeeper in his nightcap jumps
        { set: "dover", word: [1, "storms"], lead: 2, light: DOV, cam: CAM.fit([0.3, 1.45, -2.3], { w: 2.3, a0: 14, a1: 8, elev: 2, push: 0.08 }),
          act: (S, u, f) => { const hit = tStorms + 8; H.door.rotation.y = f >= hit ? -1.6 * E.back(E.prog(f, hit, hit + 8)) : 0;
            S.actor("colonel", { x: 0.95, z: -1.9, expr: "stern", prop: "fists", side: true, flip: true });
            if (f >= hit) S.actor("inn", { x: -0.15, z: -2.55, expr: f >= hit + 4 ? "shock" : "nervous", look: 0.4 });
            S.kick(hit, 0.14); S.pop("impact", hit, 24, { x: -0.6, y: 2.4, z: -2.2, w: 1.0, h: 0.4, text: "BANG!" }); } },
        // 5 · Napoleon's dead, he says,: two-shot; the colonel announces it in a bubble
        { set: "dover", word: [2, "Napoleon's"], lead: 2, light: DOV, cam: CAM.fit([0.3, 1.55, -2.1], { w: 2.0, a0: -12, a1: -6, elev: 2, push: 0.08 }),
          act: (S, u, f) => { H.door.rotation.y = -1.6; S.actor("colonel", { x: 0.75, z: -1.8, expr: "grin", prop: "point", look: -0.5 }); S.actor("inn", { x: -0.25, z: -2.55, expr: "shock", look: 0.4 });
            S.say("Napoleon is dead!", tNap2 - 2, 40, { x: 0.9, y: 2.35, z: -1.6, w: 1.2, h: 0.42, tail: "left" }); } },
        // 6 · killed by Cossacks.: close on the colonel, fists up; KILLED BY COSSACKS!
        { set: "dover", word: [2, "killed"], lead: 2, light: DOV, coc: 10, cam: CAM.fit([0.75, 1.5, -1.8], { w: 1.25, a0: 6, a1: 0, elev: 2, push: 0.1 }),
          act: (S, u, f) => { H.door.rotation.y = -1.6; S.actor("colonel", { x: 0.75, z: -1.8, expr: "laugh", prop: "fists", look: 0 });
            S.pop("label", tCossacks - 2, 34, { x: 0.75, y: 1.05, z: -1.5, w: 1.0, h: 0.22, text: "KILLED BY COSSACKS!", bg: RED, col: CREAM, hold: true }); S.pop("stars", tCossacks + 4, 20, { x: 0.75, y: 2.1, z: -1.6, w: 0.8, h: 0.5 }); } },
        // 7 · Fog blinds the signal towers,: dissolve to the hill: the signal tower half lost in fog; question marks
        { set: "road", word: [3, "Fog"], trans: "dissolve", light: FOG, coc: 1, cam: CAM.fit([-1.5, 4.0, -9], { h: 8.5, a0: 10, a1: 2, elev: 4, push: 0.05 }),
          act: (S, u, f) => { chAt(H.ch, -30); S.pop("word", tFog3 + 3, 30, { x: -1.5, y: 3.0, z: -7, w: 1.6, h: 0.6, text: "FOG", col: "#f4f6fa" });
            S.pop("smoke", tFog3, 60, { x: -1.5, y: 5.5, z: -7.6, w: 4.0, h: 2.2, sfx: false }); S.pop("question", tSignal, 34, { x: 0.3, y: 7.0, z: -8, w: 0.6, h: 0.8 }); } },
        // 8 · so he rides to London himself.: whip to the road; the post-chaise gallops through the fog past the LONDON sign
        { set: "road", word: [3, "so"], trans: "whip", dir: 1, light: FOG, steady: false,
          cam: (u, lf, f) => { const x = -4.5 + (f - tSo3) * 0.06; return { p: [x + 1.4, 1.7, 9.5], t: [x + 1.4, 1.35, 0], fov: 40 }; },
          act: (S, u, f) => { const x = -4.5 + (f - tSo3) * 0.06; chAt(H.ch, x); gallop(H.ch, f); S.actor("colonel", { x, y: 0.5, z: 0, expr: "grin", look: 0.3 });
            S.pop("speed", tRides, 30, { x: x - 1.6, y: 1.2, z: 0.4, w: 1.4, h: 0.8, dir: -1 }); S.pop("puff", tRides + 4, 18, { x: x - 1.0, y: 0.3, z: 0.6, w: 0.8, h: 0.4, sfx: false });
            S.pop("label", tLondon3, 36, { x: x + 1.4, y: 3.2, z: 0.4, w: 1.6, h: 0.4, text: "TO LONDON", bg: CREAM, col: INK, hold: true }); } },
        // 9 · Imagine you're a London investor.: whip to the Exchange hall; Bill in his top hat among the brokers; label YOU
        { set: "exch", word: [4, "Imagine"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0.4, 1.6, -1.8], { w: 3.6, a0: -8, a1: 2, elev: 5, push: 0.06 }),
          act: (S, u, f) => { exch(); S.actor("bill", { x: 0, z: -1.3, expr: "smile", look: 0.2 }); S.actor("brk1", { x: -1.5, z: -2.1, expr: "neutral", prop: "paper", look: 0.4 }); S.actor("brk2", { x: 1.5, z: -2.3, expr: "neutral", look: -0.4 });
            S.pop("label", tYoure, 44, { x: 0, y: 2.35, z: -1.1, w: 0.7, h: 0.3, text: "YOU", bg: GREEN, col: CREAM, hold: true }); } },
        // 10 · Bonds leap.: insert on the OMNIUM board racing up; arrow; brokers' hats fly
        { set: "exch", word: [4, "Bonds"], lead: 2, light: "interior", coc: 9, cam: CAM.fit([1.8, 2.55, -4.3], { w: 2.6, a0: -8, a1: 2, elev: -2, push: 0.1 }),
          act: (S, u, f) => { const v = 27.5 + Math.round(10 * E.ss(E.prog(f, tBonds4, tYou4))) / 2; exch({ v, col: v > 28 ? "#8af0a0" : undefined });
            S.pop("arrow", tLeap, 30, { x: 3.1, y: 2.8, z: -4.1, w: 0.3, h: 0.7, dir: "up" }); S.pop("word", tLeap + 2, 24, { x: 1.8, y: 3.75, z: -4.1, w: 1.0, h: 0.32, text: "LEAP!", col: "#8af0a0" }); } },
        // 11 · You buy.: close on Bill, hand up; bubble; coins
        { set: "exch", word: [4, "You"], lead: 2, light: "interior", cam: CAM.fit([0, 1.5, -1.3], { w: 1.6, a0: 10, a1: 4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { exch({ v: 32.5, col: "#8af0a0" }); S.actor("bill", { x: 0, z: -1.3, expr: "grin", prop: "up", look: 0 });
            S.say("I'll buy!", tYou4 - 2, 30, { x: 0.45, y: 2.25, z: -1.1, w: 0.8, h: 0.34, tail: "left" }); S.pop("coin", tBuy, 18, { x: -0.4, y: 1.8, z: -1.0, w: 0.18, h: 0.18, rise: 0.8 }); } },
        // 12 · Then fake French officers: whip to London Bridge; the laurel chaise rolls in, two "French officers" waving
        { set: "bridge", word: [5, "Then"], trans: "whip", dir: 1, light: NOON,
          cam: (u, lf, f) => { const x = BRX(f); return { p: [x + 0.2, 3.3, 4.6], t: [x + 0.4, 3.1, 0], fov: 42 }; },
          act: (S, u, f) => { const x = BRX(f); chAt(H.bch, x); gallop(H.bch, f); H.bch.g.position.y += 2.0;
            S.actor("frA", { x: x - 0.35, y: 2.5, z: 0.1, expr: "laugh", prop: "wave", wave: (f * 0.08) % 1, look: 0.2 }); S.actor("frB", { x: x + 0.4, y: 2.5, z: 0.0, expr: "grin", prop: "up", look: -0.2 });
            S.pop("label", tFrench - 4, 40, { x: x + 0.2, y: 4.45, z: 0.4, w: 1.4, h: 0.32, text: "FAKE OFFICERS", bg: NAVY, col: CREAM, hold: true }); } },
        // 13 · parade over London Bridge,: wide: the bridge's stone arches over the river, the crowd cheers the chaise
        { set: "bridge", word: [5, "parade"], lead: 2, light: NOON, coc: 1, cam: (u, lf, f) => { const x = BRX(f) + 1.2; return { p: [x + 0.6 - 0.6 * u, 4.1, 11.0 - 1.0 * u], t: [x, 2.9, 0], fov: 40 }; },
          act: (S, u, f) => { const x = BRX(f); chAt(H.bch, x); gallop(H.bch, f); H.bch.g.position.y += 2.0;
            S.actor("frA", { x: x - 0.35, y: 2.5, z: 0.1, expr: "laugh", prop: "up" }); S.actor("frB", { x: x + 0.4, y: 2.5, z: 0.0, expr: "grin", prop: "up" });
            S.actor("crA", { x: BRX(f) - 0.4, y: 2.0, z: -2.4, expr: "grin", prop: "up", look: 0.3 }); S.actor("crB", { x: BRX(f) + 2.4, y: 2.0, z: -2.5, expr: "laugh", prop: "wave", wave: (f * 0.07) % 1 }); S.actor("crC", { x: BRX(f) + 1.3, y: 2.0, z: -2.6, expr: "grin", prop: "up" });
            S.pop("label", tBridge - 4, 44, { x: BRX(f) + 1.2, y: 4.9, z: 1, w: 2.4, h: 0.5, text: "LONDON BRIDGE", bg: CREAM, col: INK, hold: true }); S.pop("confetti", tBridge, 36, { x: x, y: 4.2, z: 0.5, w: 2.4, h: 1.2 }); } },
        // 14 · their horses wearing laurel.: insert on the lead horse's head, crowned with laurel; LAUREL!
        { set: "bridge", word: [5, "their"], lead: 2, light: NOON, coc: 10,
          cam: (u, lf, f) => { const x = BRX(f) + 2.9; return { p: [x + 0.4, 3.6, 3.6 - 0.3 * u], t: [x, 3.35, 0.25], fov: 40 }; },
          act: (S, u, f) => { const x = BRX(f); chAt(H.bch, x); gallop(H.bch, f); H.bch.g.position.y += 2.0;
            S.pop("word", tLaurel, 30, { x: x + 2.8, y: 4.15, z: 0.6, w: 0.9, h: 0.3, text: "LAUREL!", col: "#5aaa4a" }); S.pop("heart", tHorses + 4, 24, { x: x + 3.3, y: 3.9, z: 0.6, w: 0.3, h: 0.3 }); } },
        // 15 · By afternoon it's denied.: smash back to the hall in golden afternoon light; a red FALSE! notice slaps onto the board
        { set: "exch", word: [6, "By"], trans: "smash", light: AFT, cam: CAM.fit([0.9, 1.9, -2.6], { w: 3.4, a0: -10, a1: -4, elev: 4, push: 0.07 }),
          act: (S, u, f) => { const s = f >= tDenied ? E.back(E.prog(f, tDenied, tDenied + 8)) : 0; exch({ v: 32.5, falseTag: f >= tDenied, tagS: Math.max(0.01, s) });
            S.actor("bill", { x: 0.2, z: -1.6, expr: f >= tDenied ? "shock" : "smile", look: 0.5 }); S.kick(tDenied + 2, 0.12);
            S.pop("impact", tDenied + 2, 26, { x: 0.3, y: 3.6, z: -3.0, w: 1.2, h: 0.42, text: "DENIED!" }); } },
        // 16 · Prices slide back.: the board slides back down; arrow down; Bill sweats
        { set: "exch", word: [6, "Prices"], lead: 2, light: AFT, cam: CAM.fit([1.2, 2.0, -3.0], { w: 2.9, a0: 10, a1: 4, elev: 2, push: 0.08 }),
          act: (S, u, f) => { const v = 32.5 - Math.round(10 * E.ss(E.prog(f, tPrices, tBack + 6))) / 2; exch({ v, col: v < 32 ? "#ff8a7a" : "#8af0a0", falseTag: true });
            S.actor("bill", { x: 0.3, z: -2.1, expr: "nervous", prop: "hold", look: 0.6 }); S.pop("arrow", W(6, "slide"), 30, { x: 3.1, y: 2.6, z: -4.1, w: 0.3, h: 0.7, dir: "down" });
            S.pop("sweat", tPrices + 6, 30, { x: 0.65, y: 1.75, z: -1.9, w: 0.25, h: 0.3 }); } },
        // 17 · So who got rich?: close on Bill, a shrug; question marks
        { set: "exch", word: [6, "So"], lead: 2, light: AFT, coc: 10, cam: CAM.fit([0, 1.5, -1.4], { w: 1.5, a0: 12, a1: 6, elev: 2, push: 0.1 }),
          act: (S, u, f) => { exch({ v: 27.5, falseTag: true }); S.actor("bill", { x: 0, z: -1.4, expr: "pained", prop: "shrug", look: 0 });
            S.pop("question", tSo6 + 2, 34, { x: -0.45, y: 2.05, z: -1.2, w: 0.3, h: 0.4 }); S.pop("question", tRich, 30, { x: 0.45, y: 2.15, z: -1.2, w: 0.3, h: 0.4, sfx: false }); } },
        // 18 · The Exchange finds a million pounds of bonds sold that morning,: dissolve to the clerk's ledger desk; £1,000,000 SOLD
        { set: "exch", word: [7, "The"], trans: "dissolve", light: "interior", coc: 8, cam: CAM.fit([-3.5, 1.25, -3.2], { w: 2.0, a0: 16, a1: 8, elev: 8, push: 0.08 }),
          act: (S, u, f) => { exch(); S.actor("clerk", { x: -3.5, z: -3.75, expr: f >= tMillion ? "shock" : "neutral", prop: "paper", look: 0 });
            S.pop("label", tMillion, 46, { x: -3.5, y: 2.3, z: -3.2, w: 1.5, h: 0.32, text: "£1,000,000 SOLD", bg: RED, col: CREAM, hold: true }); S.pop("exclaim", tSold7, 24, { x: -2.9, y: 2.0, z: -3.3, w: 0.25, h: 0.4 }); } },
        // 19 · most bought days earlier.: two top-hatted sellers grin over their money bags; BOUGHT LAST WEEK; coins
        { set: "exch", word: [7, "most"], lead: 2, light: AFT, cam: CAM.fit([-2.2, 1.35, -2.4], { w: 2.5, a0: -14, a1: -6, elev: 4, push: 0.08 }),
          act: (S, u, f) => { exch(); S.actor("sellA", { x: -2.75, z: -2.6, expr: "grin", prop: "hold", look: 0.3 }); S.actor("sellB", { x: -1.4, z: -2.7, expr: "laugh", prop: "chin", look: -0.3 });
            S.pop("label", tBought7, 40, { x: -2.1, y: 2.35, z: -2.3, w: 1.5, h: 0.3, text: "BOUGHT LAST WEEK", bg: GOLD, col: INK, hold: true });
            for (let t = tEarlier; t < tEarlier + 20; t += 5) S.pop("coin", t, 16, { x: -2.0, y: 1.0, z: -2.0, w: 0.16, h: 0.16, rise: 0.8, sfx: t === tEarlier }); } },
        // 20 · You see, it's a neighbour swearing a movie star's moving in,: whip to a sunset cul-de-sac; the neighbour shouts to the street
        { set: "nbr", word: [8, "You"], trans: "whip", dir: -1, light: "golden", cam: CAM.fit([0.2, 1.4, 0.3], { w: 3.4, a0: -6, a1: 4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { nbr(); S.actor("nbr", { x: -0.3, z: 0.2, expr: "grin", prop: "point", look: 0.4 }); S.actor("nb2", { x: 1.3, z: 1.6, expr: f >= tMovie ? "laugh" : "smile", look: -0.5 }); S.actor("nb3", { x: -1.5, z: 1.4, expr: f >= tMovie ? "shock" : "smile", look: 0.5 });
            S.say("Movie star moving in!", tNeighbour - 2, 48, { x: -0.1, y: 2.4, z: 0.4, w: 1.4, h: 0.42, tail: "left" }); S.pop("stars", tMovie + 4, 24, { x: 0.5, y: 2.6, z: 0.4, w: 0.8, h: 0.4 }); } },
        // 21 · the morning he lists his house.: the FOR SALE sign pops up; neighbours rush in; SOLD! slaps on
        { set: "nbr", word: [8, "the"], lead: 2, light: "golden", cam: CAM.fit([0.3, 1.25, 0.5], { w: 3.0, a0: 0, a1: -3, elev: 4, push: 0.08 }),
          act: (S, u, f) => { nbr({ sale: E.back(E.prog(f, tLists - 4, tLists + 6)), sold: f >= tHouse + 2 }); S.actor("nbr", { x: -0.35, z: 0.3, expr: f >= tLists ? "grin" : "smile", prop: "point", look: 0.5 });
            S.actor("nb2", { x: 2.6 - 0.6 * E.ss(E.prog(f, tLists, tHouse)), z: 1.6, expr: "laugh", prop: "hold", mode: "stroll", phase: f * 0.06, look: -0.4 }); S.actor("nb3", { x: -1.4 + 0.5 * E.ss(E.prog(f, tLists, tHouse)), z: 1.5, expr: "grin", prop: "hold", look: 0.4 });
            S.kick(tHouse + 2, 0.08); S.pop("burst", tHouse + 2, 14, { x: 0.6, y: 0.9, z: 0.8, w: 0.6, h: 0.5 }); } },
        // 22 · A rumour only has to beat the facts,: push through into the teal race stage; RUMOUR zooms, FACTS crawls
        { set: "race", word: [9, "A"], trans: "zoom", light: ST, cam: CAM.keys([[0, { p: [-0.6, 2.7, 7.8], t: [0, 0.5, 0], fov: 50 }], [1, { p: [-0.2, 2.5, 7.2], t: [0, 0.5, 0], fov: 50 }]]),
          act: (S, u, f) => { race({ rx: -2.0 + 2.8 * E.ss(E.prog(f, tRumour, tAnd9 + 20)), sx: -2.0 + 0.35 * E.prog(f, tA9, tAnd9 + 40) });
            S.pop("speed", tRumour + 4, 30, { x: -1.4, y: 0.6, z: 0.8, w: 1.2, h: 0.6, dir: -1 }); S.pop("word", tBeat + 2, 26, { x: 0, y: 2.1, z: 0.2, w: 1.0, h: 0.34, text: "BEAT!", col: GOLD }); } },
        // 23 · and the facts were stuck in fog.: the fog bank swallows the snail; RUMOUR crosses the BUYERS line; confetti
        { set: "race", word: [9, "and"], lead: 2, light: ST, cam: CAM.keys([[0, { p: [1.2, 2.3, 6.6], t: [0, 0.5, -0.2], fov: 50 }], [1, { p: [1.0, 2.2, 6.0], t: [0, 0.5, -0.2], fov: 50 }]]),
          act: (S, u, f) => { race({ rx: -2.0 + 2.8 * E.ss(E.prog(f, tRumour, tAnd9 + 20)) + 1.0 * E.prog(f, tAnd9 + 20, tFog9 + 20), sx: -2.0 + 0.35 * E.prog(f, tA9, tAnd9 + 40), fog: E.back(E.prog(f, tStuck - 8, tStuck + 6)) });
            S.pop("confetti", tFog9, 30, { x: 1.6, y: 1.8, z: 0.4, w: 1.6, h: 1.0 }); S.pop("word", tStuck + 2, 30, { x: -0.8, y: 1.9, z: -0.3, w: 1.0, h: 0.34, text: "STUCK!", col: "#e4eaee" }); } },
        // 24 · The colonel was an impostor. (music stops): the courtroom; the colonel alone in the spotlight; IMPOSTOR stamped below him
        { set: "court", word: [10, "The"], lead: 2, light: SPOT, cam: CAM.fit([-0.6, 1.4, -0.7], { w: 1.8, a0: 8, a1: 2, elev: 2, push: 0.12 }),
          act: (S, u, f) => { S.actor("colonel", { x: -0.6, z: -0.7, expr: f >= tImpostor ? "nervous" : "neutral", look: 0 }); S.kick(tImpostor + 4, 0.1);
            S.pop("label", tImpostor + 2, 40, { x: -0.6, y: 0.95, z: -0.4, w: 1.1, h: 0.28, text: "IMPOSTOR", bg: RED, col: CREAM, hold: true }); } },
        // 25 · The court found the men selling you bonds: wide: the wigged judge at the bench; the colonel and the two sellers below
        { set: "court", word: [11, "The"], lead: 2, light: "lamp", cam: CAM.fit([0.2, 1.6, -1.4], { w: 4.2, a0: -6, a1: 0, elev: 5, push: 0.06 }),
          act: (S, u, f) => { H.gavel.rotation.z = 0.9; S.actor("judge", { x: 0, y: 0.4, z: -2.9, expr: "stern", look: 0 }); S.actor("colonel", { x: -1.5, z: -0.7, expr: "nervous", look: 0.3 });
            S.actor("sellA", { x: 1.0, z: -0.6, expr: f >= tSelling ? "nervous" : "smile", prop: "hold", look: -0.3 }); S.actor("sellB", { x: 1.95, z: -0.8, expr: f >= tSelling ? "nervous" : "grin", look: -0.3 });
            S.pop("label", tSelling, 36, { x: 1.5, y: 2.3, z: -0.5, w: 1.2, h: 0.28, text: "THE SELLERS", bg: GOLD, col: INK, hold: true }); } },
        // 26 · had sent him.: the gavel crashes down on "him."; GUILTY!; the sellers jump, money bags burst into coins
        { set: "court", word: [11, "had"], lead: 2, light: "lamp", cam: CAM.fit([0.5, 1.6, -1.6], { w: 3.4, a0: 10, a1: 4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const hit = tHim + 2; H.gavel.rotation.z = f >= hit ? 0 : 0.9 + 0.5 * E.prog(f, S.a, hit - 4) - 1.4 * E.easeIn(E.prog(f, hit - 4, hit));
            S.actor("judge", { x: 0, y: 0.4, z: -2.9, expr: f >= hit ? "stern" : "stern", look: 0.2 });
            S.actor("sellA", { x: 0.9, z: -0.9, expr: f >= hit ? "shock" : "nervous", prop: f >= hit ? "fists" : "hold", look: -0.3 }); S.actor("sellB", { x: 1.85, z: -1.0, expr: f >= hit ? "dazed" : "nervous", mode: f >= hit + 2 ? "fall" : "stand", look: -0.3 });
            S.kick(hit, 0.24); S.pop("impact", hit, 28, { x: 1.0, y: 2.95, z: -1.4, w: 1.2, h: 0.44, text: "GUILTY!" });
            for (let i = 0; i < 5; i++) S.pop("coin", hit + i * 2, 18, { x: 1.2 + 0.2 * i, y: 1.0, z: -0.6, w: 0.16, h: 0.16, rise: 1.0, sfx: i === 0 }); } },
        // 27 · question shot: the Exchange hall on a calm morning; Bill in the lower half faces camera and points up at the card
        { set: "exch", word: [12, "Would"], light: "interior", steady: true, cam: CAM.fit([-2.3, 1.0, 0.6], { w: 3.0, a0: 50, a1: 52, elev: 2, push: 0.03, dy: 0.7 }),
          act: (S, u, f) => { exch(); S.actor("bill", { x: -2.3, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
