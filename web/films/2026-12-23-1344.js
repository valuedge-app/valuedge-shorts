// "Santa Skipped Wall Street" — the Santa Claus rally: Yale Hirsch (1923-2021) of the Stock Trader's Almanac found in the early 1970s that the
// S&P 500 rose in the last five trading days of December plus the first two of January about three years in four since 1950 (1.3% on average;
// Stock Trader's Almanac, Wikipedia, Motley Fool). His rhyme: "If Santa Claus should fail to call, bears may come to Broad and Wall."
// The window was negative three seasons in a row (2023-24, 2024-25, 2025-26), the first time since at least 1950 (Fool; Almanac 2026-01-05);
// the S&P 500 still gained about 23% in 2024 and 16% in 2025 (Fool; Yahoo Finance; Benzinga).
// Invented for illustration: Hopeful Holly ("you"), Sold-Out Sam, the generic folk Santa, the bear, the rainy beach and every set and sign.
// Hirsch is a respectful cartoon of a deceased historical figure. No living person, no logo.
// Worlds: a snowy Broad & Wall street corner at night with a giant Christmas tree and a columned exchange; Hirsch's early-1970s almanac study
// (orange wallpaper, stacks of almanacs); a deep-green calendar stage (seven big day tiles, a wall of ~250 small ones, year bars); Holly's living
// room with fireplace, stockings and a market screen; a rainy beach that clears; a snowy cottage porch.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f9a5a", PINE = "#174034", SNOW = "#f4f6fa";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.7; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };

  // a decorated Christmas tree
  const xmasTree = (B, x, z, s) => { const g = B.grp(x, 0, z, 0, s);
    B.cyl(0.18, 0.22, 0.8, "#5a3a24", 0, 0, 0, { in: g });
    for (let i = 0; i < 3; i++) B.cone(1.5 - i * 0.38, 1.9 - i * 0.3, "leaves:#2f6b4a", 0, 0.7 + i * 0.95, 0, { in: g, seg: 10 });
    const cols = [RED, GOLD, "#3a7ad8", "#e86ac0", CREAM];
    for (let i = 0; i < 22; i++) { const lv = i % 3, y = 1.0 + lv * 0.95 + ((i * 7) % 5) * 0.12, r = (1.35 - lv * 0.36) * (1 - (y - 0.7 - lv * 0.95) / (1.9 - lv * 0.3)) + 0.05, a = i * 2.39;
      B.ball(0.09, cols[i % 5], Math.sin(a) * r, y, Math.cos(a) * r, { in: g }); }
    B.ball(0.18, GOLD, 0, 3.75, 0, { in: g }); return g; };
  // a cartoon bear from balls
  const bear = (B, x, z) => { const g = B.dyn(B.grp(x, 0, z, 0, 1)), b = "#6a4a30", l = "#b08a62";
    B.ball(0.62, b, 0, 0.72, 0, { in: g, sx: 1.35, sy: 0.95 }); B.ball(0.38, b, 0.78, 1.0, 0, { in: g }); B.ball(0.17, l, 1.1, 0.94, 0, { in: g }); B.ball(0.06, INK, 1.25, 0.98, 0, { in: g });
    for (const sz of [-1, 1]) { B.ball(0.13, b, 0.7, 1.35, sz * 0.24, { in: g }); B.ball(0.05, INK, 1.05, 1.12, sz * 0.14, { in: g }); for (const sx of [-0.45, 0.45]) B.cyl(0.14, 0.16, 0.5, b, sx, 0, sz * 0.3, { in: g }); }
    return g; };
  // a sleigh: red tub, gold runners, a brown sack
  const sleigh = (B) => { const g = B.dyn(B.grp(0, 4, 0, 0, 1));
    B.box(1.7, 0.5, 0.9, RED, 0, 0.2, 0, { in: g }); B.box(0.35, 0.9, 0.9, RED, -0.75, 0.2, 0, { in: g }); B.box(1.75, 0.08, 0.95, GOLD, 0, 0.7, 0, { in: g });
    for (const sz of [-0.38, 0.38]) { B.box(2.1, 0.06, 0.08, GOLD, 0.1, 0, sz, { in: g }); B.box(0.06, 0.25, 0.06, GOLD, 0.6, 0.02, sz, { in: g }); B.box(0.06, 0.25, 0.06, GOLD, -0.5, 0.02, sz, { in: g }); }
    B.ball(0.45, "#8a5a34", -0.55, 1.0, 0, { in: g, sy: 1.1 }); return g; };
  const gift = (B, g, x, y, z, s, col, rib) => { B.box(s, s * 0.8, s, col, x, y, z, { in: g }); B.box(s * 1.02, s * 0.82, s * 0.16, rib, x, y, z, { in: g }); B.box(s * 0.16, s * 0.82, s * 1.02, rib, x, y, z, { in: g }); };

  return {
    cast: {
      hirsch: { jacket: "#7a5a3a", pants: "#4a3a2a", boots: "#2a1a14", hat: "hair", hair: "#a09890", skin: "#f0c8a4", buttons: "#e8dcc0" },
      holly: { jacket: "#2f8a5a", pants: "#3b3f52", boots: "#5a2a1a", hat: "hair", hair: "#8a3a1a", dress: RED, skin: "#f5c9a0", buttons: CREAM },
      santa: { jacket: "#c8302a", pants: "#c8302a", boots: "#1a1a20", hat: "beanie", cap: "#c8302a", pom: SNOW, moustache: SNOW, skin: "#f5c0a0", build: "stout", buttons: GOLD },
      sam: { jacket: "#6a6e7a", pants: "#3a3d46", boots: "#1a1a20", hat: "cap", cap: "#2f4a8a", skin: "#a8704a" },
    },
    sets: {
      // snowy Broad & Wall corner at night: victorian/brick facades, a giant Christmas tree, a columned exchange at the end, a flying sleigh, a bear
      wall: (B) => {
        B.set.street({ style: ["victorian", "brick"], lit: true, ground: "snow", length: 40, seed: 12, end: false });
        B.box(16, 7.5, 4, "marble:#e9e2d4", 0, 0, -25); for (let i = 0; i < 6; i++) B.cyl(0.4, 0.45, 6.2, "#f4efe2", -5 + i * 2, 0.6, -22.6, { seg: 16 });
        B.box(16.4, 0.6, 4.6, "#e8e0d0", 0, 0, -24.7); B.box(14, 0.8, 1, "#e8e0d0", 0, 6.8, -22.6); B.plate(6, 0.7, fit(B, "STOCK EXCHANGE", "#e8e0d0", "#3a3226", 6, 0.7), 0, 7.2, -22.05, { d: 0.02 });
        xmasTree(B, 0, -15, 2.2);
        for (const [x, z] of [[-3.6, 3], [3.6, -4], [-3.6, -10], [3.6, 6]]) B.prop.lampPost({ x, z });
        B.prop.sign({ text: "BROAD ST", x: -3.2, z: 1.2, post: true, w: 1.5, h: 0.36, bg: "#2f6a4a", fg: CREAM });
        B.plate(1.5, 0.36, fit(B, "WALL ST", "#2f6a4a", CREAM, 1.5, 0.36), -3.2, 2.78, 1.2, { d: 0.05, ry: PI / 2 });
        H.bear = bear(B, 7, -1); H.sleigh = sleigh(B);
        for (let i = 0; i < 6; i++) B.prop.cloud3d({ x: -18 + i * 7, y: 16 + (i % 2) * 2, z: -40 - i * 4, seed: i, col: "#c8d0e8" });
      },
      // Hirsch's early-1970s almanac study: orange wallpaper, a desk with a typewriter, stacks of almanacs, a wall calendar, a chart board
      almanac: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#c8782a", floor: "carpet:#6a4a2a", w: 6.4, d: 5, h: 3.0, windows: [-2.0], door: false });
        B.prop.desk({ x: 0.3, z: -1.2, w: 2.0 });
        B.box(0.5, 0.14, 0.36, "#4a6a5a", 0.3, 0.81, -1.15); B.plate(0.4, 0.3, "#f8f2e2", 0.3, 1.14, -1.3, { d: 0.01 });
        const books = ["#c83a2a", "#2f5f9a", "#d8a030", "#3a7a4a", "#8a3a6a"];
        for (let s = 0; s < 3; s++) for (let i = 0; i < 5 + s; i++) B.box(0.34, 0.07, 0.24, books[(i + s) % 5], -0.45 + s * 0.02 + (s === 2 ? 1.6 : 0), 0.81 + i * 0.075, -1.1 + s * 0.05);
        B.prop.lamp({ kind: "desk", x: 1.1, y: 0.81, z: -1.4, intensity: 4 });
        H.board = B.prop.screen({ x: 1.6, y: 1.05, z: -2.42, w: 1.5, h: 1.0, y0: 0, frame: "#6a4a2a", bg: "#f4ead0", line: GREEN });
        B.plate(0.8, 0.9, fit(B, "DEC", CREAM, RED, 0.8, 0.9, 1), -0.4, 2.0, -2.46, { d: 0.02 });
        B.prop.shelf({ x: 2.6, z: -2.3, w: 1.0, h: 2.2 }); B.prop.clock({ x: 0.6, y: 2.4, z: -2.45, r: 0.22 });
        B.lamp(0, 2.6, 0.4, "#ffe0b0", 1.0, 10);
      },
      // deep-green calendar stage: seven big day tiles, a wall of ~250 small ones, four year bars, three missed Christmases
      stage: (B) => {
        B.set.stage({ floor: "#1f4a3a", back: PINE, r: 24 });
        const days = ["DEC", "DEC", "DEC", "DEC", "DEC", "JAN", "JAN"];
        H.seven = B.dyn(B.grp(0, 0, 0, 0, 1)); H.tiles = [];
        days.forEach((d, i) => { const x = -1.8 + i * 0.6; const dim = B.dyn(B.grp(x, 1.7, -1.0, 0, 1)); H.seven.add(dim); B.box(0.52, 0.52, 0.1, "#3a5a4e", 0, 0, 0, { in: dim }); B.plate(0.44, 0.44, fit(B, d, "#4a6a5e", "#a8c0b4", 0.44, 0.44), 0, 0, 0.06, { in: dim, d: 0.01 });
          const lit = B.dyn(B.grp(x, 1.7, -0.98, 0, 1)); H.seven.add(lit); B.box(0.54, 0.54, 0.12, i < 5 ? RED : GREEN, 0, 0, 0, { in: lit }); B.plate(0.46, 0.46, fit(B, d, i < 5 ? RED : GREEN, CREAM, 0.46, 0.46), 0, 0, 0.07, { in: lit, d: 0.01 }); H.tiles.push(lit); });
        B.box(4.6, 0.1, 0.8, "#e8dcc0", 0, 1.32, -1.0, { in: H.seven });
        H.grid = B.dyn(B.grp(0, 0, -3.2, 0, 1));
        for (let r = 0; r < 10; r++) for (let c = 0; c < 25; c++) { const red = r === 9 && c >= 18; B.box(0.22, 0.22, 0.05, red ? RED : "#e8f0e8", -3.12 + c * 0.26, 3.0 - r * 0.26, 0, { in: H.grid }); }
        H.bars = B.prop.bars3d({ x: 0, z: -1.2, vals: [0.7, 0.85, 0.3, 0.75], cols: [GREEN, GREEN, RED, GREEN], h: 2.0, bw: 0.42, gap: 0.16 });
        H.miss = B.dyn(B.grp(0, 0, 0, 0, 1));
        ["XMAS 2023", "XMAS 2024", "XMAS 2025"].forEach((t, i) => B.plate(1.0, 0.9, fit(B, t, CREAM, INK, 1.0, 0.9, 1), -1.2 + i * 1.2, 1.9, -1.0, { in: H.miss, d: 0.05 }));
        B.lamp(0, 6, 4, "#e0ffe8", 1.0, 30); B.lamp(0, 3, 1, "#ffe8b0", 0.7, 8);
      },
      // Holly's living room at night: fireplace, three stockings, a Christmas tree, a market screen, a sofa, presents (hidden until the twist)
      living: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#2f5a4a", floor: "floor:#9a6b42", w: 7, d: 6, h: 3.2, windows: [-2.6], door: false });
        B.box(2.0, 1.3, 0.6, "brick:#a5503a", 0, 0, -2.7); B.box(1.5, 1.9, 0.5, "brick:#a5503a", 0, 1.3, -2.75); B.box(2.4, 0.12, 0.75, "#f0e8d8", 0, 1.3, -2.62);
        B.box(1.0, 0.8, 0.05, "#1a1416", 0, 0.05, -2.38); H.fire = B.dyn(B.grp(0, 0.1, -2.5, 0, 1)); B.ball(0.25, "#ff8a2a", -0.15, 0.1, 0, { in: H.fire, sy: 1.4 }); B.ball(0.2, "#ffd84a", 0.15, 0.08, 0, { in: H.fire, sy: 1.5 });
        B.lamp(0, 0.5, -2.0, "#ff9a4a", 1.4, 5);
        H.stock = [-0.65, 0, 0.65].map((x) => { const g = B.dyn(B.grp(x, 1.25, -2.22, 0, 1)); B.box(0.24, 0.42, 0.08, RED, 0, -0.42, 0, { in: g }); B.box(0.2, 0.12, 0.08, RED, 0.1, -0.48, 0, { in: g }); B.box(0.28, 0.1, 0.1, SNOW, 0, -0.06, 0, { in: g }); return g; });
        xmasTree(B, 2.3, -2.0, 0.62);
        H.scr = B.prop.screen({ x: -1.6, y: 0, z: -2.6, w: 1.1, h: 0.72, y0: 1.05, stand: true, frame: "#2a2d36" });
        B.box(1.8, 0.45, 0.8, "#6a3a5a", -1.7, 0, -0.6); B.box(1.8, 0.5, 0.2, "#6a3a5a", -1.7, 0.45, -0.95); B.prop.rug({ x: 0, z: -0.8, w: 3, d: 2, col: "#8c3b4a" });
        H.gifts = []; [[1.7, -1.4, 0.34, "#3a7ad8", GOLD], [2.2, -1.2, 0.28, RED, CREAM], [2.75, -1.45, 0.4, GOLD, RED], [1.35, -1.0, 0.24, "#e86ac0", CREAM], [2.5, -0.9, 0.3, GREEN, GOLD], [3.0, -1.0, 0.22, CREAM, RED]]
          .forEach(([x, z, s, c, r]) => { const g = B.dyn(B.grp(x, 0, z, 0, 1)); gift(B, g, 0, 0, 0, s, c, r); H.gifts.push(g); });
        B.prop.lamp({ kind: "floor", x: -3.0, z: -1.6, intensity: 3 });
        B.lamp(0, 2.8, 0.6, "#ffe2b8", 0.9, 10);
      },
      // beach analogy: an umbrella, a towel, a rain cloud with falling streaks that clears
      beach: (B) => {
        B.set.landscape({ kind: "beach", seed: 4 });
        B.cyl(0.04, 0.04, 2.3, "#f4efe2", 0.3, 0, -1.0); B.cone(1.3, 0.55, "stripes:#d23a3a:#f4efe2", 0.3, 2.1, -1.0, { seg: 12 });
        B.plate(0.9, 1.7, "#3a8ad8", -0.5, 0.01, -0.6, { rx: -PI / 2, d: 0.01 });
        H.cloud = B.dyn(B.grp(0, 4.3, -1.0, 0, 1)); for (let k = 0; k < 5; k++) B.ball(0.7, "#5a6070", (k - 2) * 0.7, (k % 2) * 0.25, 0, { in: H.cloud, sy: 0.7 });
        H.rain = []; for (let i = 0; i < 46; i++) { const d = B.dyn(B.grp(-1.7 + ((i * 37) % 34) * 0.1, 3.6, -1.9 + ((i * 13) % 22) * 0.1, 0, 1)); B.box(0.025, 0.32, 0.025, "#9cc8f0", 0, 0, 0, { in: d, cast: false }); H.rain.push(d); }
        H.sun = B.dyn(B.grp(-3, 8, -12, 0, 1)); B.ball(1.2, "#ffd84a", 0, 0, 0, { in: H.sun });
      },
      // snowy cottage porch: a lit cottage with a wreath, a snow slab on the eave, presents by the door
      porch: (B) => {
        B.box(120, 0.1, 120, "snow", 0, -0.1, 0, { cast: false }); for (const [x, z] of [[-7, -7], [7.5, -8], [-10, -14], [11, -16], [4, -20], [-5, -22]]) B.prop.tree({ x, z, kind: "pine", s: 1.4 }); for (const [x, z] of [[-40, -90], [30, -110]]) B.prop.mountain({ x, z, r: 35, h: 26, col: "#9ab0c8" });
        B.facade({ style: "village", w: 6, h: 4.2, x: 0, z: -3, lit: true, col: "#e8d8a0", seed: 5 });
        for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; B.ball(0.08, "#2f6b4a", Math.cos(a) * 0.22, 1.55 + Math.sin(a) * 0.22, -2.92); } B.ball(0.06, RED, 0, 1.33, -2.9);
        H.slab = B.dyn(B.grp(1.7, 4.3, -2.75, 0, 1)); B.box(1.7, 0.4, 0.7, SNOW, 0, 0, 0, { in: H.slab });
        H.pile = B.dyn(B.grp(-0.95, 0, -2.4, 0, 1)); gift(B, H.pile, 0, 0, 0, 0.36, "#3a7ad8", GOLD); gift(B, H.pile, 0.4, 0, 0.1, 0.28, RED, CREAM); gift(B, H.pile, 0.1, 0.3, 0.02, 0.24, GOLD, RED);
        B.prop.lampPost({ x: -2.8, z: -1.2 });
      },
    },
    shots: (() => {
      const NIGHT = K.light("night", { hemi: 1.6 }), LAMP = K.light("lamp", { hemi: 1.6 }), STAGE = K.backdrop(PINE, { hemi: 1.5 }), HOME = K.light("lamp", { hemi: 1.7 });
      const STORM = K.light("storm", { hemi: 1.45 }), SUN = K.light("noon", { hemi: 1.5 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const stage = (o) => { H.seven.visible = !!o.seven; H.grid.visible = !!o.grid; H.miss.visible = !!o.miss; H.bars.grow(o.bars ?? 0.001); H.tiles.forEach((t, i) => (t.visible = (o.lit ?? 0) > i)); };
      const home = (f, o = {}) => { H.fire.scale.y = 1 + 0.15 * Math.sin(f * 0.5); H.gifts.forEach((g, i) => g.scale.setScalar(Math.max(0.001, o.gifts ? o.gifts(i) : 0)));
        H.scr.draw({ t: o.t ?? 1, label: o.label ?? "", curve: o.curve ?? ((q) => 0.3 + 0.2 * Math.sin(q * 9) * 0.5 + 0.1 * q), ck: o.ck ?? "h", down: !!o.down }); H.stock.forEach((s, i) => (s.scale.y = o.empty && o.empty > i ? 0.75 : 1)); };
      const sleighAt = (f) => { const k = E.ss(E.prog(f, 0, 74)); return [-2.6 + 7.0 * k, 3.2 + 7.5 * k, 0.5 - 12 * k]; };
      const hookCam = (f) => { const s = sleighAt(f), k = E.ss(E.prog(f, 0, 74)); return { p: [-0.4, 1.5 + 0.8 * k, 9.5 - 2 * k], t: [s[0] * 0.8, s[1] * 0.85, s[2] * 0.7], fov: 46 }; };
      const rain = (f, on) => H.rain.forEach((d, i) => { d.visible = on; d.position.y = 3.6 - ((f * 0.22 + i * 0.37) % 3.6); });
      const wSkip = W(0, "skipped"), wThree = W(0, "three"), wDays = W(2, "days"), wFour = W(2, "four,"), wRose = W(2, "rose."), wBears = W(4, "bears"), wWall = W(4, "Wall."),
        wM1 = W(6, "missed."), wA1 = W(6, "again."), wA2 = W(6, "again.", 1), w23 = W(9, "twenty-three"), w16 = W(9, "sixteen."), wFifty = W(11, "fifty."), wThem = W(13, "them.");

      return [
        // 0 · Wall Street believes in Santa Claus.: frame 0, snowy Wall Street at night; the camera tilts up after Santa's sleigh flying off over the roofs
        { set: "wall", f: 0, light: NIGHT, snow: 0.5, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { const s = sleighAt(f); H.sleigh.position.set(...s); H.sleigh.rotation.y = -1.2; H.bear.visible = false;
          S.actor("santa", { x: s[0] + 0.1, y: s[1] + 0.25, z: s[2] + 0.1, mode: "sit", expr: "laugh", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.4), key: "sl" });
          S.pop("stars", 6, 40, { x: s[0] - 1.2, y: s[1] + 0.3, z: s[2] + 0.5, w: 1.2, h: 0.6, sfx: "whoosh" }); titled(S, hookCam(f), "SANTA SKIPPED WALL STREET"); } },
        // 1 · He just skipped three Christmases.: Holly in the snowy street stares at the empty sky; SKIPPED!, x3
        { set: "wall", word: [0, "He"], light: NIGHT, snow: 0.5, coc: 6, cam: CAM.fit([0.2, 1.4, 2.2], { w: 2.6, a0: -12, a1: -4, elev: -6, push: 0.1 }), act: (S, u, f) => { H.bear.visible = false; H.sleigh.visible = false;
          S.actor("holly", { x: 0.1, z: 2.2, expr: f > wSkip ? "shock" : "nervous", prop: "up", look: 0.2 }); S.kick(wSkip, 0.08);
          S.pop("impact", wSkip, 30, { x: 0.3, y: 2.35, z: 2.4, w: 1.1, h: 0.4, text: "SKIPPED!", hold: true }); S.pop("label", wThree, 36, { x: 0.2, y: 0.75, z: 2.6, w: 1.2, h: 0.28, text: "3 CHRISTMASES", bg: RED, col: CREAM, hold: true }); } },
        // 2 · In the early seventies,: whip into Hirsch's orange 1970s study, Hirsch at his desk
        { set: "almanac", word: [1, "In"], trans: "whip", dir: 1, light: LAMP, coc: 3, cam: CAM.fit([-0.1, 1.25, -1.0], { w: 3.0, a0: -14, a1: -4, elev: 6, push: 0.1 }), act: (S, u, f) => { H.board.draw({ t: 0.1, label: "", bg: "#f4ead0" });
          S.actor("hirsch", { x: -0.75, z: -0.7, expr: "smile", prop: "chin", look: 0 }); S.pop("label", W(1, "seventies,") - 2, 40, { x: 0.3, y: 2.35, z: -0.9, w: 1.2, h: 0.3, text: "EARLY 1970s", bg: GOLD, col: INK, hold: true }); } },
        // 3 · almanac writer Yale Hirsch: medium on Hirsch with an almanac
        { set: "almanac", word: [1, "almanac"], light: LAMP, coc: 8, cam: CAM.fit([-0.6, 1.4, -0.7], { w: 1.8, a0: 14, a1: 6, elev: 4, push: 0.12 }), act: (S, u, f) => { H.board.draw({ t: 0.1, label: "", bg: "#f4ead0" });
          S.actor("hirsch", { x: -0.75, z: -0.7, expr: "grin", prop: "paper", look: 0.2 }); S.pop("label", W(1, "Yale") - 2, 34, { x: -0.6, y: 2.25, z: -0.5, w: 1.1, h: 0.28, text: "YALE HIRSCH", bg: CREAM, col: INK, hold: true }); } },
        // 4 · checked every Christmas since nineteen fifty.: the chart board fills in, a stack of years, pages flying
        { set: "almanac", word: [1, "checked"], light: LAMP, steady: true, coc: 10, cam: CAM.fit([1.5, 1.5, -2.3], { w: 1.9, a0: -10, a1: -2, elev: 2, push: 0.1 }), act: (S, u, f) => {
          H.board.draw({ t: E.ss(E.prog(f, S.a, W(1, "fifty."))), label: "1950 →", bg: "#f4ead0", curve: (q) => 0.2 + 0.6 * q + 0.08 * Math.sin(q * 30), ck: "a" });
          S.pop("page", W(1, "every"), 22, { x: 0.8, y: 1.6, z: -1.8, w: 0.5, h: 0.5 }); S.pop("label", W(1, "nineteen") - 2, 30, { x: 1.5, y: 2.3, z: -2.1, w: 1.1, h: 0.26, text: "SINCE 1950", bg: GOLD, col: INK, hold: true }); } },
        // 5 · Seven trading days around New Year.: push through the board onto the green calendar stage; seven tiles light up
        { set: "stage", word: [2, "Seven"], trans: "zoom", light: STAGE, coc: 3, cam: CAM.fit([0, 1.7, -1.0], { w: 4.6, a0: -6, a1: 2, elev: 4, push: 0.06 }), act: (S, u, f) => {
          stage({ seven: true, lit: 7 * E.prog(f, S.a + 2, W(2, "Year.")) + 0.01 });
          S.pop("label", wDays - 2, 40, { x: 0, y: 2.45, z: -0.8, w: 1.9, h: 0.34, text: "7 TRADING DAYS", bg: GOLD, col: INK, hold: true }); S.pop("label", W(2, "New"), 26, { x: 1.2, y: 1.05, z: -0.7, w: 1.0, h: 0.24, text: "NEW YEAR", bg: GREEN, col: CREAM, hold: true }); } },
        // 6 · Three years in four, stocks rose.: four year bars grow, three green, one red; 3 IN 4, +1.3% AVG
        { set: "stage", word: [2, "Three"], trans: "whip", dir: 1, light: STAGE, coc: 3, cam: CAM.fit([0, 1.3, -1.2], { w: 3.4, a0: 8, a1: 0, elev: 6, push: 0.08 }), act: (S, u, f) => {
          stage({ bars: 0.05 + 0.95 * E.back(E.prog(f, S.a, S.a + 16)) });
          S.kick(wFour, 0.08); S.pop("impact", wFour, 34, { x: 0, y: 2.6, z: -0.9, w: 1.0, h: 0.42, text: "3 IN 4", hold: true });
          S.pop("arrow", W(2, "stocks"), 26, { x: 1.4, y: 2.0, z: -0.8, w: 0.4, h: 0.7, dir: "up" }); S.pop("label", wRose, 18, { x: 0, y: 0.6, z: -0.6, w: 1.2, h: 0.26, text: "+1.3% AVG", bg: GREEN, col: CREAM, hold: true }); } },
        // 7 · He wrote a warning rhyme.: dissolve back to the study, Hirsch at the typewriter
        { set: "almanac", word: [3, "He"], trans: "dissolve", light: LAMP, steady: true, coc: 9, cam: CAM.fit([0.1, 1.2, -1.0], { w: 1.9, a0: 18, a1: 10, elev: 10, push: 0.1 }), act: (S, u, f) => { H.board.draw({ t: 1, label: "1950 →", bg: "#f4ead0", curve: (q) => 0.2 + 0.6 * q + 0.08 * Math.sin(q * 30), ck: "a" });
          S.actor("hirsch", { x: -0.35, z: -0.75, expr: "stern", prop: "hold", look: 0.4 }); S.pop("page", W(3, "wrote"), 20, { x: 0.35, y: 1.5, z: -1.0, w: 0.5, h: 0.5 });
          S.pop("label", W(3, "rhyme.") - 2, 22, { x: 0.3, y: 1.75, z: -0.9, w: 1.0, h: 0.24, text: "THE RHYME", bg: RED, col: CREAM, hold: true }); } },
        // 8 · If Santa Claus should fail to call,: whip to the Broad & Wall street sign at night; the sky stays empty
        { set: "wall", word: [4, "If"], trans: "whip", dir: -1, light: NIGHT, snow: 0.5, coc: 4, cam: CAM.fit([-2.6, 2.2, 1.0], { w: 3.0, a0: 20, a1: 10, elev: -10, push: 0.08 }), act: (S, u, f) => { H.bear.visible = false; H.sleigh.visible = false;
          S.pop("label", W(4, "Santa") - 2, 50, { x: -2.0, y: 3.5, z: 1.4, w: 1.6, h: 0.34, text: "IF SANTA FAILS...", bg: GOLD, col: INK, hold: true }); S.pop("question", W(4, "call,"), 18, { x: -1.2, y: 3.0, z: 1.6, w: 0.3, h: 0.45 }); } },
        // 9 · bears may come to Broad and Wall.: a bear lumbers round the corner under the sign; BEARS!
        { set: "wall", word: [4, "bears"], light: NIGHT, snow: 0.5, coc: 4, cam: CAM.fit([-1.4, 1.5, 1.2], { w: 4.2, a0: 14, a1: 6, elev: -2, push: 0.08 }), act: (S, u, f) => { H.sleigh.visible = false;
          const k = E.ss(E.prog(f, S.a - 4, wWall)); H.bear.position.set(1.8 - 2.6 * k, 0.05 * Math.abs(Math.sin(f * 0.35)), 1.0); H.bear.rotation.y = PI;
          S.kick(wBears + 2, 0.1); S.pop("impact", wBears + 2, 30, { x: -0.8, y: 2.6, z: 1.4, w: 1.0, h: 0.42, text: "BEARS!", hold: true }); S.pop("label", W(4, "Broad"), 26, { x: -2.2, y: 3.3, z: 1.4, w: 1.6, h: 0.3, text: "BROAD & WALL", bg: "#2f6a4a", col: CREAM, hold: true }); } },
        // 10 · Now you're Hopeful Holly, watching stocks: whip into Holly's living room, Holly on the sofa watching the market screen
        { set: "living", word: [5, "Now"], trans: "whip", dir: 1, light: HOME, coc: 3, cam: CAM.fit([-0.6, 1.2, -1.2], { w: 3.6, a0: 8, a1: 0, elev: 6, push: 0.08 }), act: (S, u, f) => { home(f);
          S.actor("holly", { x: -1.7, z: -0.55, mode: "sit", expr: "grin", prop: "hold", look: 0.3 }); S.pop("label", W(5, "Hopeful") - 2, 40, { x: -1.0, y: 2.3, z: -0.6, w: 1.6, h: 0.3, text: "YOU: HOPEFUL HOLLY", bg: GOLD, col: INK, hold: true }); } },
        // 11 · like a kid at the chimney.: Holly kneels by the fireplace staring up the chimney
        { set: "living", word: [5, "like"], light: HOME, coc: 8, cam: CAM.fit([0.3, 1.15, -1.9], { w: 2.0, a0: -22, a1: -14, elev: 2, push: 0.1 }), act: (S, u, f) => { home(f);
          S.actor("holly", { x: 0.75, z: -1.75, expr: "smile", prop: "up", look: -0.7 }); S.say("Come on, Santa!", W(5, "chimney.") - 6, 34, { x: 0.6, y: 2.35, z: -1.6, w: 1.1, h: 0.42, tail: "left" }); } },
        // 12 · Then Santa missed.: close on the fireplace — only a puff of soot comes down; NO SANTA 2023
        { set: "living", word: [6, "Then"], trans: "smash", light: HOME, steady: true, coc: 10, cam: CAM.fit([0, 1.0, -2.3], { w: 1.8, a0: 6, a1: 0, elev: 6, push: 0.12 }), act: (S, u, f) => { home(f);
          S.pop("puff", wM1 - 4, 22, { x: 0, y: 0.6, z: -2.2, w: 0.8, h: 0.6 }); S.pop("label", wM1, 24, { x: 0, y: 1.9, z: -2.1, w: 1.2, h: 0.28, text: "XMAS 2023: NO SANTA", bg: RED, col: CREAM, hold: true }); } },
        // 13 · And missed again. And again.: the three stockings sag one by one, 2024, 2025
        { set: "living", word: [6, "And"], light: HOME, coc: 9, cam: CAM.fit([0, 1.05, -2.2], { w: 2.2, a0: -8, a1: 0, elev: 0, push: 0.1 }), act: (S, u, f) => { home(f, { empty: (f > wA1 ? 2 : 1) + (f > wA2 ? 1 : 0) });
          S.pop("label", wA1 - 2, 16, { x: 0, y: 1.75, z: -2.0, w: 1.0, h: 0.26, text: "2024: NO SANTA", bg: RED, col: CREAM, hold: true }); S.pop("label", wA2 - 2, 18, { x: 0, y: 1.75, z: -1.95, w: 1.0, h: 0.26, text: "2025: NO SANTA", bg: RED, col: CREAM, hold: true }); } },
        // 14 · Three in a row, a first since at least nineteen fifty.: whip to the stage — three missed Christmases in a row, Holly stunned
        { set: "stage", word: [7, "Three"], trans: "whip", dir: -1, light: STAGE, coc: 3, cam: CAM.fit([0, 1.4, -0.4], { w: 4.4, a0: -6, a1: 2, elev: 4, push: 0.06 }), act: (S, u, f) => { stage({ miss: true });
          S.actor("holly", { x: 1.1, z: 0.6, expr: "shock", prop: "fists" }); [0, 1, 2].forEach((i) => S.pop("impact", S.a + 4 + i * 6, 40, { x: -1.2 + i * 1.2, y: 1.35, z: -0.8, w: 0.42, h: 0.42, text: "X", hold: true }));
          S.pop("label", W(7, "first") - 2, 40, { x: 0, y: 2.75, z: -0.8, w: 2.0, h: 0.34, text: "FIRST SINCE 1950", bg: GOLD, col: INK, hold: true }); } },
        // 15 · So where were the bears?: whip to the snowy corner — empty; Holly looks around, a question mark
        { set: "wall", word: [8, "So"], trans: "whip", dir: 1, light: NIGHT, snow: 0.5, coc: 4, cam: CAM.fit([-1.0, 1.4, 1.6], { w: 3.6, a0: -10, a1: -2, elev: 0, push: 0.08 }), act: (S, u, f) => { H.bear.visible = false; H.sleigh.visible = false;
          S.actor("holly", { x: -1.2, z: 1.8, expr: "nervous", prop: "shrug", look: Math.sin(f * 0.15) * 0.7 }); S.pop("question", W(8, "bears?") - 2, 30, { x: -1.0, y: 2.3, z: 1.9, w: 0.3, h: 0.45, hold: true }); } },
        // 16 · After the first miss, stocks gained twenty-three percent.: the market screen climbs, 2024 +23%; Holly laughs
        { set: "living", word: [9, "After"], trans: "whip", dir: -1, light: HOME, coc: 5, cam: CAM.fit([-1.3, 1.35, -2.0], { w: 2.3, a0: 14, a1: 6, elev: 2, push: 0.1 }), act: (S, u, f) => {
          home(f, { t: E.ss(E.prog(f, S.a, w23 + 4)), label: f > w23 - 2 ? "2024 +23%" : "", curve: (q) => 0.15 + 0.7 * q + 0.04 * Math.sin(q * 25), ck: "u" });
          S.actor("holly", { x: -0.55, z: -1.5, expr: f > w23 ? "laugh" : "grin", prop: "point", look: -0.5 }); S.pop("arrow", w23, 24, { x: -1.0, y: 2.25, z: -2.2, w: 0.4, h: 0.7, dir: "up" }); } },
        // 17 · After the second, sixteen.: back on the corner, the bear is asleep under the tree; 2025 +16%
        { set: "wall", word: [9, "After", 1], trans: "whip", dir: 1, light: NIGHT, snow: 0.5, coc: 4, cam: CAM.fit([2.0, 1.3, -10.2], { w: 3.6, a0: 6, a1: -2, elev: 6, push: 0.06 }), act: (S, u, f) => { H.sleigh.visible = false;
          H.bear.position.set(2.0, 0, -10.6); H.bear.rotation.set(0, 0.4, 0.12); S.pop("zz", S.a + 4, 50, { x: 2.8, y: 1.6, z: -10.2, w: 0.5, h: 0.5, sfx: false, hold: true });
          S.kick(w16, 0.08); S.pop("impact", w16, 30, { x: 2.0, y: 2.5, z: -10.0, w: 1.4, h: 0.44, text: "2025 +16%", hold: true }); } },
        // 18 · You see, that's calling a vacation ruined: whip to a rainy beach — Holly under the umbrella; "Ruined!"
        { set: "beach", word: [10, "You"], trans: "whip", dir: -1, light: STORM, coc: 4, cam: CAM.fit([0.1, 1.5, -1.0], { w: 3.6, a0: -8, a1: 0, elev: 4, push: 0.08 }), act: (S, u, f) => { rain(f, true); H.sun.visible = false;
          S.actor("holly", { x: -0.1, z: -0.8, expr: "pained", prop: "shrug" }); S.say("Ruined!", W(10, "ruined") - 4, 30, { x: 0.9, y: 2.3, z: -0.6, w: 0.8, h: 0.4, tail: "left" });
          S.pop("label", W(10, "vacation") - 2, 40, { x: 0.1, y: 3.0, z: -0.6, w: 1.3, h: 0.28, text: "DAY 1: RAIN", bg: CREAM, col: INK, hold: true }); } },
        // 19 · by one rainy morning.: the cloud drifts off, the sun comes out over the beach
        { set: "beach", word: [10, "by"], trans: "dissolve", coc: 2, light: (u) => K.mixLight(STORM, SUN, E.ss(E.prog(u, 0.35, 0.8))), cam: CAM.fit([0.3, 2.2, -1.5], { w: 6.0, a0: 6, a1: -2, elev: 6, push: 0.06 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, W(10, "rainy"), W(10, "morning.") + 6)); H.cloud.position.x = 6 * k; rain(f, k < 0.4); H.sun.visible = true;
          S.actor("holly", { x: -0.1, z: -0.8, expr: k > 0.6 ? "smile" : "dazed", prop: k > 0.6 ? "up" : "shrug" }); S.pop("glow", W(10, "morning."), 26, { x: -2.6, y: 4.2, z: -3, w: 1.6, h: 1.6, sfx: "ding" }); } },
        // 20 · Santa's week is seven trading days: push into the calendar stage — seven red-and-green tiles, close
        { set: "stage", word: [11, "Santa's"], trans: "zoom", light: STAGE, coc: 3, cam: CAM.fit([0, 1.7, -1.0], { w: 4.2, a0: 4, a1: -2, elev: 2, push: 0.06 }), act: (S, u, f) => { stage({ seven: true, lit: 7 });
          S.pop("label", W(11, "week") - 2, 40, { x: 0, y: 2.45, z: -0.8, w: 1.9, h: 0.34, text: "SANTA'S WEEK: 7", bg: GOLD, col: INK, hold: true }); } },
        // 21 · out of about two hundred fifty.: pull back — the wall of ~250 trading days, the seven a thin red strip
        { set: "stage", word: [11, "out"], light: STAGE, coc: 2, cam: (u) => { const k = E.ss(u); return { p: [1.4 - 1.4 * k, 1.8, 2.4 + 5.0 * k], t: [1.6 - 1.6 * k, 1.8, -3.2], fov: 42 }; }, act: (S, u, f) => { stage({ grid: true });
          S.pop("label", W(11, "two") - 2, 40, { x: 0.5, y: 3.55, z: -3.0, w: 2.2, h: 0.42, text: "~250 TRADING DAYS", bg: CREAM, col: INK, hold: true }); S.pop("glow", wFifty, 20, { x: 2.0, y: 0.7, z: -3.0, w: 0.8, h: 0.6, sfx: false }); } },
        // 22 · The big presents came on the other days.: whip to the living room — presents pop up under the tree one after another (music stops)
        { set: "living", word: [12, "The"], trans: "whip", dir: 1, light: HOME, coc: 5, cam: CAM.fit([1.6, 1.0, -1.3], { w: 3.0, a0: -10, a1: -2, elev: 8, push: 0.08 }), act: (S, u, f) => {
          home(f, { gifts: (i) => E.back(E.prog(f, W(12, "presents") - 4 + i * 5, W(12, "presents") + 6 + i * 5)) });
          S.actor("holly", { x: 0.6, z: -0.7, expr: "shock", prop: "fists", look: 0.6 }); S.pop("label", W(12, "other"), 30, { x: 1.9, y: 2.35, z: -1.2, w: 1.5, h: 0.3, text: "THE OTHER DAYS", bg: GOLD, col: INK, hold: true }); } },
        // 23 · Only people who stayed in the house got them.: the snowy porch — Holly waves from the door by her presents; Sold-Out Sam outside; the eave snow dumps on him on "them."
        { set: "porch", word: [13, "Only"], trans: "whip", dir: -1, light: NIGHT, snow: 0.4, coc: 3, cam: CAM.fit([0.7, 1.25, -2.4], { w: 3.4, a0: -8, a1: 0, elev: 4, push: 0.06 }), act: (S, u, f) => {
          const d = E.easeIn(E.prog(f, wThem - 8, wThem)); H.slab.position.y = 4.3 - 2.9 * d; H.slab.visible = f < wThem + 3;
          S.actor("holly", { x: -0.2, z: -2.5, expr: "smile", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), key: "door" });
          S.actor("sam", { x: 1.7, z: -2.3, expr: f > wThem ? "dazed" : "nervous", prop: "shrug", key: "sam" });
          S.pop("label", W(13, "stayed") - 2, 24, { x: 1.7, y: 2.6, z: -2.1, w: 1.3, h: 0.26, text: "SOLD IN DECEMBER", bg: "#6a6e7a", col: CREAM, hold: true });
          S.kick(wThem, 0.2); S.pop("impact", wThem, 28, { x: 1.7, y: 2.4, z: -1.9, w: 1.1, h: 0.42, text: "FLUMP!", sfx: "kick" }); S.pop("puff", wThem, 20, { x: 1.7, y: 1.3, z: -2.0, w: 1.4, h: 1.0, sfx: false }); } },
        // 24 · Would you sell if Santa skipped? Yes or no.: calm end shot in the living room, Holly faces camera among her presents, points up at the card
        { set: "living", word: [14, "Would"], light: HOME, steady: true, cam: CAM.fit([1.3, 0.95, -0.6], { w: 2.6, a0: -3, a1: -1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => { home(f, { gifts: () => 1 });
          S.actor("holly", { x: 1.3, z: -0.7, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
