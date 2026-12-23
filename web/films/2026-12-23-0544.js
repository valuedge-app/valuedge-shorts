// "The Profit Was a Shrinking Theft" — Crazy Eddie, New York electronics chain. Before its IPO (13 Sep 1984, $8 a share) the family
// skimmed a little less cash each year (about $3M in FY1980 down to $0 in FY1984, Sam E. Antar's TCNJ lecture; Wikipedia; Motley Fool),
// so reported profits rose much faster than the real business. The stock rose about ninefold (above $75 by early 1986), the family
// cashed in about $90M, inventory was later faked (SEC LR-15251) and the chain went bankrupt in 1989.
// Invented for illustration: Quarterly Quinn ("you"), the clerk, the two shadowy family figures (no real person is portrayed), the riders,
// the leaky bucket and every set and sign. No logo is shown.
// Worlds: a neon 1980s electronics store with a wall of TVs; a 1984 subway car; a brick storefront street; a late-night Brooklyn kitchen
// with cash on the table and a radiator; a sunny backyard with a leaky bucket under a garden tap (analogy); a deep-green ledger stage (mechanism).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f9a5a", CASH = "#5aa86a", NAVY = "#1c2448", STG = "#1e4a3a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.74; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  const TVX = [-2.4, -0.8, 0.8, 2.4], TVY = [0.95, 1.65, 2.35];
  const BX = (i) => -3.3 + (i % 2) * 0.62, BY = (i) => Math.floor(i / 2) * 0.5, BZ = -1.6;

  return {
    cast: {
      quinn: { jacket: "#2a4a8a", pants: "#4a4e5a", boots: "#2a1a14", hat: "hair", hair: "#6a3a1a", skin: "#f2c8a4", buttons: "#f4f0e4" },
      clerk: { jacket: RED, pants: "#2a2a3a", boots: "#1a1a20", hat: "cap", cap: GOLD, skin: "#c98a5c" },
      unc: { jacket: "#7a6a4a", pants: "#3a3428", boots: "#2a1a14", hat: "hair", hair: "#8a8a8a", skin: "#e0b088", moustache: "#5a5a5a", build: "stout" },
      cous: { jacket: "#3a3a46", pants: "#2a2a30", boots: "#1a1a20", hat: "hair", hair: "#1a1410", skin: "#e8b890", moustache: "#1a1410" },
      rida: { jacket: "#c86a2a", dress: "#c86a2a", pants: "#4a2a20", boots: "#3a1a14", hat: "hair", hair: "#e8c070", skin: "#f4d0b0" },
      ridb: { jacket: "#4a7a5a", pants: "#3a3a30", boots: "#1a1a14", hat: "cap", cap: "#2a4a8a", skin: "#8a5a3a" },
    },
    sets: {
      // a neon 1980s electronics store: a wall of twelve TVs, a counter with a cash register, stacks of boxed TVs
      store: (B) => {
        B.set.room({ style: "modern", wall: "panel:#2a2d52", floor: "tiles:#f4efe2:#2a2d36", w: 9, d: 7, h: 3.4, door: false });
        H.tvs = []; for (const y of TVY) { B.box(6.6, 0.08, 0.5, "#5a5e66", 0, y - 0.12, -3.2); for (const x of TVX) H.tvs.push(B.prop.screen({ x, y, z: -3.05, w: 0.86, h: 0.56, y0: 0, frame: "#1a1a22", curve: (q) => 0.12 + 0.8 * q })); }
        B.plate(4.4, 0.55, fit(B, "TV • STEREO • VCR", "#ffde3a", INK, 4.4, 0.55, 1), 0, 3.0, -3.28, { d: 0.05 });
        for (const x of [-3.9, 3.9]) B.plate(0.8, 1.2, fit(B, "SALE", RED, CREAM, 0.8, 1.2, 1), x, 1.9, -3.27, { d: 0.03 });
        B.prop.counter({ x: 2.4, z: -0.9, w: 2.4, col: "#c83a3a", top: "#2a2a30" });
        B.box(0.6, 0.38, 0.5, "#3a3a44", 2.1, 1.1, -0.95); B.plate(0.4, 0.14, fit(B, "$ 0.00", "#102a10", "#6aff6a", 0.4, 0.14), 2.1, 1.42, -0.69, { d: 0.01 });
        H.drawer = B.dyn(B.grp(2.1, 1.1, -0.68, 0, 1)); B.box(0.56, 0.12, 0.4, "#2a2a32", 0, 0, -0.2, { in: H.drawer }); for (let i = 0; i < 4; i++) B.box(0.1, 0.02, 0.18, CASH, -0.18 + i * 0.12, 0.12, -0.15, { in: H.drawer });
        H.boxes = []; for (let i = 0; i < 6; i++) { const g = B.dyn(B.grp(BX(i), BY(i), BZ, 0, 1)); B.box(0.58, 0.48, 0.5, "#c8a070", 0, 0, 0, { in: g }); B.plate(0.4, 0.2, fit(B, "TV", "#f4efe2", RED, 0.4, 0.2), 0, 0.24, 0.26, { in: g, d: 0.01 }); H.boxes.push(g); }
        B.lamp(0, 3.1, 0.5, "#e8f0ff", 1.1, 12); B.lamp(-2, 2.4, -2.4, "#ff6ad0", 0.6, 6); B.lamp(2, 2.4, -2.4, "#6ad0ff", 0.6, 6);
      },
      // a 1984 subway car: rows of seats facing the camera, poles, side windows with streaks of tunnel light
      train: (B) => {
        B.ground("concrete:#3a3a40", 60, 60, { y: -0.02 });
        B.box(3.4, 0.1, 16, "tiles:#c8c0a8:#a8a088", 0, -0.1, -4, { cast: false });
        for (const sx of [-1, 1]) { B.box(0.15, 2.5, 16, "metal:#b8bcc4", sx * 1.75, 0, -4, { cast: false }); for (let z = 1; z > -11; z -= 2.2) B.plate(1.4, 0.8, "#1a2440", sx * 1.66, 1.35, z, { d: 0.02, ry: -sx * PI / 2 }); }
        B.box(3.6, 0.15, 16, "metal:#d8dce2", 0, 2.5, -4, { cast: false }); for (let z = 2; z > -12; z -= 2) B.box(0.3, 0.04, 1.4, "#fff8e0", 0, 2.45, z, { cast: false });
        B.box(3.4, 2.5, 0.15, "metal:#a8acb4", 0, 0, -11.5, { cast: false }); B.plate(0.9, 1.9, "#5a5e66", 0, 0.05, -11.4, { d: 0.03 });
        B.plate(1.6, 0.4, fit(B, "UPTOWN • 1984", "#f4efe2", NAVY, 1.6, 0.4, 1), 0, 2.15, -11.4, { d: 0.02 });
        for (const z of [-0.2, -2.0, -3.8, -5.6]) for (const sx of [-1, 1]) { B.box(1.2, 0.08, 0.5, "#e07a2a", sx * 0.95, 0.42, z); B.box(1.2, 0.6, 0.08, "#e07a2a", sx * 0.95, 0.46, z - 0.26); }
        for (const z of [-2.9, -6.6]) for (const sx of [-1, 1]) B.cyl(0.03, 0.03, 2.5, "metal:#e8e8ec", sx * 0.32, 0, z);
        H.streaks = []; for (let i = 0; i < 8; i++) { const sx = i % 2 ? 1 : -1; H.streaks.push(B.dyn(B.box(0.04, 0.12, 0.9, "#ffe89a", sx * 1.95, 1.3 + (i % 3) * 0.12, 0, { cast: false }))); }
        B.lamp(0, 2.3, 0, "#f4f8ff", 1.0, 10); B.lamp(0, 2.3, -5, "#f4f8ff", 0.8, 10);
      },
      // a brick New York street: the electronics storefront with TVs in the window between two brick neighbours, a car at the curb
      street: (B) => {
        B.ground("asphalt", 200, 200); B.ground("concrete:#c8c2b8", 40, 3, { x: 0, y: 0.01, z: -2.5 });
        B.facade({ style: "shop", w: 7, x: 0, z: -4, col: "#2f4a7a", floors: 3, sign: "", lit: true });
        B.plate(4.6, 0.7, fit(B, "ELECTRONICS", "#ffde3a", RED, 4.6, 0.7, 1), 0, 3.35, -3.95, { d: 0.06 });
        H.win = []; for (let i = 0; i < 3; i++) H.win.push(B.prop.screen({ x: -1.6 + i * 1.6, y: 0.7, z: -3.85, w: 0.9, h: 0.6, y0: 0, frame: "#1a1a22", curve: (q) => 0.15 + 0.7 * q }));
        H.closed = B.dyn(B.grp(0, 1.4, -3.8, 0, 1)); B.plate(1.6, 0.6, fit(B, "CLOSED", CREAM, RED, 1.6, 0.6, 1), 0, 0, 0, { in: H.closed, d: 0.03 });
        for (const x of [-7.2, 7.2]) B.facade({ style: "brick", w: 7, x, z: -4.2, seed: x > 0 ? 5 : 11, sign: x > 0 ? "DELI" : "NEWS", lit: true });
        H.car = B.prop.car({ x: 3.2, z: 0.8, col: "#8a2a3a" }); B.prop.lampPost({ x: -3.6, z: -1.6 }); B.prop.lampPost({ x: 3.8, z: -1.6 });
        H.bags = [0, 1].map((i) => B.dyn(B.prop.moneyBag({ x: 0, z: 0, size: 0.55 })));
      },
      // a late-night Brooklyn kitchen: cash piled on the table, a radiator, a hanging lamp, a dark window
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 6, d: 5, h: 2.9, windows: [1.6], door: false });
        B.prop.table({ x: 0, z: -1.0, w: 1.8, d: 1.0, col: "floor:#8a5a34" });
        H.pile = B.dyn(B.grp(0, 0.78, -1.0, 0, 1)); for (let i = 0; i < 12; i++) B.box(0.28, 0.08, 0.16, CASH, -0.5 + (i % 4) * 0.33, Math.floor(i / 4) * 0.085, -0.15 + (i % 2) * 0.2, { in: H.pile });
        H.rad = B.grp(-1.9, 0, -2.3, 0, 1); for (let i = 0; i < 9; i++) B.box(0.08, 0.75, 0.18, "#d8d8d0", -0.36 + i * 0.09, 0.12, 0, { in: H.rad }); B.box(0.84, 0.06, 0.2, "#c8c8c0", 0, 0.88, 0, { in: H.rad });
        H.stash = B.dyn(B.grp(-1.9, 0.02, -2.05, 0, 1)); for (let i = 0; i < 5; i++) B.box(0.26, 0.07, 0.15, CASH, -0.28 + i * 0.14, 0, 0, { in: H.stash });
        B.prop.lamp({ kind: "hang", x: 0, y: 2.9, z: -1.0, cord: 0.9, intensity: 6 });
        B.prop.clock({ x: -0.4, y: 2.2, z: -2.45, r: 0.24 }); B.prop.chair({ x: -1.1, z: -1.0, ry: PI / 2 }); B.prop.chair({ x: 1.1, z: -1.0, ry: -PI / 2 });
        H.sack = B.dyn(B.prop.moneyBag({ x: 0.75, y: 0.78, z: -0.9, size: 0.5 }));
        B.lamp(0, 1.9, -1.0, "#ffd890", 1.0, 6);
      },
      // a sunny backyard: a white fence, a house wall, a garden tap feeding a clear bucket with a hole near the bottom
      yard: (B) => {
        B.ground("grass", 200, 200); B.facade({ style: "village", w: 8, x: 0, z: -3.2, seed: 4, col: "#f0e0c0", sign: "" });
        B.prop.fence({ x: -6.5, z: -2.6, len: 5 }); B.prop.fence({ x: 6.5, z: -2.6, len: 5 }); B.prop.tree({ x: -7, z: -5 }); B.prop.bush({ x: 3.6, z: -2.8 });
        B.box(0.9, 0.5, 0.9, "planks:#8a5a34", 0, 0, -1.4);
        H.water = B.dyn(B.grp(0, 0.54, -1.4, 0, 1)); B.cyl(0.42, 0.36, 1, "#3a8ad0", 0, 0, 0, { in: H.water, cast: false });
        const tub = new B.THREE.Mesh(new B.THREE.CylinderGeometry(0.46, 0.4, 0.9, 28, 1, true), new B.THREE.MeshToonMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.3, side: B.THREE.DoubleSide })); tub.position.set(0, 0.95, -1.4); B.G.add(tub);
        B.cyl(0.47, 0.47, 0.04, "#8a9aa8", 0, 1.38, -1.4, { cast: false }); B.cyl(0.41, 0.41, 0.04, "#8a9aa8", 0, 0.5, -1.4, { cast: false });
        B.box(0.12, 2.0, 0.12, "metal:#9aa3ad", 0, 0.0, -3.1); B.box(0.12, 0.12, 1.6, "metal:#9aa3ad", 0, 2.0, -2.3); B.cyl(0.07, 0.05, 0.3, "metal:#9aa3ad", 0, 1.72, -1.5);
        B.cyl(0.16, 0.16, 0.04, RED, 0, 2.15, -1.95);
        H.tap = B.dyn(B.cyl(0.05, 0.05, 1, "#5aa8e8", 0, 0, -1.5, { cast: false })); // stream from the tap (scaled each frame)
        B.plate(0.66, 0.2, fit(B, "SALES", CREAM, INK, 0.66, 0.2, 1), 0.45, 2.3, -1.6, { d: 0.02 });
        B.ball(0.055, "#1a1a20", 0, 0.66, -0.98, { cast: false });
        H.jet = B.dyn(B.grp(0, 0.66, -0.98, 0, 1)); { const m = B.cyl(0.05, 0.035, 1, "#9ad4ff", 0, 0, 0, { in: H.jet, rx: PI / 2, cast: false }); m.position.set(0, 0, 0.5); }
        H.cork = B.dyn(B.grp(0, 0.66, -0.98, 0, 1)); { const m = B.cyl(0.07, 0.055, 0.14, "#b07a3a", 0, 0, 0, { in: H.cork, rx: PI / 2 }); m.position.set(0, 0, 0.07); }
        B.plate(0.62, 0.2, fit(B, "PROFIT", GOLD, INK, 0.62, 0.2, 1), 0, 1.2, -0.94, { d: 0.02 });
        H.skimtag = B.dyn(B.grp(0.4, 0.42, -0.95, 0, 1)); B.plate(0.5, 0.16, fit(B, "SKIM", RED, CREAM, 0.5, 0.16, 1), 0, 0, 0, { in: H.skimtag, d: 0.02 });
      },
      // deep-green ledger stage: ON PAPER bars vs REAL bars, five cash stacks of the skim, a paper rocket
      stage: (B) => {
        B.set.stage({ floor: "#2a5a4a", back: STG, r: 24 });
        const paperV = [0.21, 0.28, 0.42, 0.58, 1], realV = [0.59, 0.6, 0.61, 0.67, 1];
        H.paper = B.prop.bars3d({ x: -3.4, z: -1.2, vals: paperV, cols: [GOLD], h: 2.6, bw: 0.42, gap: 0.14 });
        H.real = B.prop.bars3d({ x: 3.4, z: -1.2, vals: realV, cols: ["#8ab0a8"], h: 2.6, bw: 0.42, gap: 0.14 });
        B.plate(1.8, 0.4, fit(B, "ON PAPER", GOLD, INK, 1.8, 0.4, 1), -3.4, 3.15, -1.2, { d: 0.03 }); B.plate(1.8, 0.4, fit(B, "REAL", "#cfe8e0", INK, 1.8, 0.4, 1), 3.4, 3.15, -1.2, { d: 0.03 });
        for (const x of [-3.4, 3.4]) B.box(2.9, 0.1, 0.7, "#e8dcc0", x, 0, -1.2);
        const skim = [1, 0.83, 0.5, 0.25, 0]; H.stacks = skim.map((v, i) => { const g = B.dyn(B.grp(-1.6 + i * 0.8, 0, -3.0, 0, 1)); for (let k = 0; k < 10; k++) B.box(0.5, 0.18, 0.3, k % 2 ? CASH : "#4a985a", 0, k * 0.19, 0, { in: g }); g.userData.v = v; return g; });
        ["1980", "1981", "1982", "1983", "1984"].forEach((t, i) => B.plate(0.62, 0.22, fit(B, t, CREAM, INK, 0.62, 0.22), -1.6 + i * 0.8, 0.0, -2.8, { d: 0.02 }));
        B.plate(2.0, 0.42, fit(B, "THE SKIM", RED, CREAM, 2.0, 0.42, 1), 0, 2.4, -3.1, { d: 0.03 });
        H.rocket = B.dyn(B.grp(-3.4, 3.4, -0.6, 0, 1)); B.cyl(0.16, 0.16, 0.8, "#f4efe2", 0, 0, 0, { in: H.rocket }); B.cone(0.16, 0.32, RED, 0, 0.8, 0, { in: H.rocket }); B.plate(0.5, 0.16, fit(B, "PROFIT", "#f4efe2", INK, 0.5, 0.16), 0, 0.45, 0.17, { in: H.rocket, d: 0.005 });
        for (const sx of [-1, 1]) B.cone(0.1, 0.25, RED, sx * 0.17, 0, 0, { in: H.rocket });
        B.lamp(0, 6, 4, "#e0fff0", 1.0, 30); B.lamp(0, 3, 1, "#ffe8b0", 0.7, 8);
      },
    },
    shots: (() => {
      const NEON = K.light("interior", { hemi: 1.55 }), DARK = K.light("night", { hemi: 1.2 }), TRAIN = K.light("office", { hemi: 1.55 });
      const NIGHT = K.light("night", { hemi: 1.55 }), DAY = K.light("noon", { hemi: 1.5 }), LAMP = K.light("lamp", { hemi: 1.55 });
      const SUN = K.light("golden", { hemi: 1.5 }), DUSK = K.light("sunset", { hemi: 1.5 }), STAGE = K.backdrop(STG, { hemi: 1.5 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const tvs = (o = {}) => H.tvs.forEach((s, i) => s.draw({ t: o.t ?? 1, label: o.label ?? "", curve: o.curve, ck: o.ck, bg: o.bg ?? (i % 2 ? "#13202b" : "#1a1a3a") }));
      const drawer = (k) => { H.drawer.position.z = -0.68 + 0.32 * k; };
      const boxes = (f, o = {}) => H.boxes.forEach((g, i) => { g.position.set(BX(i), BY(i), BZ); g.rotation.set(0, 0, 0); g.scale.setScalar(1); if (o.lift !== undefined && i === 5) { const k = E.back(E.prog(f, o.lift, o.lift + 10)); g.position.y = BY(i) + 0.9 * k; g.position.z = BZ + 0.4 * k; g.rotation.z = 0.3 * k; } });
      const streaks = (f) => H.streaks.forEach((s, i) => { s.position.z = 2 - (((f * 0.55 + i * 2.1) % 14)); });
      const train = (S, f, o = {}) => { streaks(f); S.actor("rida", { x: 0.95, y: 0.36, z: -2.1, mode: "sit", expr: "smile" }); S.actor("ridb", { x: -0.95, y: 0.36, z: -3.9, mode: "sit", expr: "neutral" }); if (o.q !== false) S.actor("quinn", { x: -0.45, z: 0.3, expr: o.expr ?? "grin", prop: o.prop ?? "paper", look: o.look ?? 0 }); };
      const pile = (k) => { H.pile.scale.y = Math.max(0.02, k); H.pile.visible = k > 0.02; };
      const yard = (f, o = {}) => { const jet = o.jet ?? 1, lvl = o.lvl ?? 0.3; H.water.scale.y = 0.85 * lvl; H.jet.scale.set(1, 1, 0.05 + 0.75 * jet); H.jet.visible = jet > 0.02; H.jet.position.y = 0.66 - 0.02 * (1 - jet);
        H.jet.rotation.x = 0.25 * jet; const ck = o.cork ?? 0; H.cork.position.z = -0.98 + 0.6 * (1 - ck); H.cork.visible = ck > 0; const yw = 0.54 + 0.85 * lvl, L = Math.max(0.02, 1.62 - yw); H.tap.scale.y = L; H.tap.position.y = yw + L / 2; };
      const stage = (o = {}) => { H.paper.grow(o.paper ?? [1, 1, 1, 1, 1]); H.real.grow(o.real ?? [1, 1, 1, 1, 1]); H.stacks.forEach((g, i) => { const v = g.userData.v, k = (o.skim ?? [1, 1, 1, 1, 1])[i]; g.scale.y = Math.max(0.01, 1 - (1 - v) * k); g.visible = !(v === 0 && k >= 1); });
        H.rocket.visible = o.rocket !== undefined; if (o.rocket !== undefined) { H.rocket.position.y = 3.4 + 4.0 * o.rocket; H.rocket.position.x = -3.4 + 0.4 * o.rocket; } };
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 80)); return { p: [-2.2 + 3.2 * k, 1.75, 3.6 - 0.6 * k], t: [-0.6 + 1.4 * k, 1.65, -3.0], fov: 46 }; };
      const wSteal = W(0, "stealing."), wZero = W(7, "zero."), w9 = W(4, "ninefold."), wSm = W(14, "smaller."), wBk = W(12, "bankruptcy."), wRk = W(10, "rocket.");

      return [
        // 0 · Wall Street loved this store's profit growth.: frame 0, a dolly past a wall of TVs whose green profit lines all shoot up; the register pops open
        { set: "store", f: 0, light: NEON, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { tvs({ t: 0.15 + 0.85 * E.ss(E.prog(f, 0, 70)), label: "PROFIT", curve: (q) => 0.08 + 0.85 * q * q, ck: "h" }); drawer(E.back(E.prog(f, 4, 14))); boxes(f);
          S.actor("clerk", { x: 2.4, z: -1.6, expr: f > W(0, "loved") ? "laugh" : "grin", prop: f > W(0, "growth.") ? "up" : "point", look: -0.4 }); S.sfx("ding", 6);
          S.pop("bill", 5, 30, { x: 2.1, y: 1.4, z: -0.4, w: 1.2, h: 1.0 }); S.pop("arrow", W(0, "profit"), 26, { x: 0.8, y: 2.9, z: -2.6, w: 0.5, h: 0.8, dir: "up" }); titled(S, hookCam(f), "PROFITS UP. THEFT DOWN."); } },
        // 1 · It was just less stealing.: the night kitchen, bills fly into a sack — the stream thins to a trickle
        { set: "kitchen", word: [0, "It"], trans: "whip", dir: 1, light: LAMP, coc: 4, cam: CAM.fit([0, 1.2, -1.0], { w: 2.9, a0: -14, a1: -4, elev: 8, push: 0.1 }), act: (S, u, f) => { pile(1 - 0.8 * E.ss(u)); H.sack.scale.setScalar(1 + 0.15 * u);
          S.actor("unc", { x: -0.75, z: -1.6, expr: f > W(0, "less") ? "nervous" : "grin", prop: "hold" }); S.actor("cous", { x: 0.75, z: -1.6, expr: "whistle", prop: f > W(0, "less") ? "shrug" : "hold" });
          S.pop("bill", S.a + 2, 22, { x: 0.4, y: 1.4, z: -0.8, w: 0.9, h: 0.7 }); S.pop("bill", W(0, "less"), 14, { x: 0.4, y: 1.3, z: -0.8, w: 0.35, h: 0.3, sfx: false }); S.pop("label", W(0, "less"), 30, { x: 0, y: 2.3, z: -0.9, w: 1.3, h: 0.3, text: "LESS STEALING", bg: RED, col: CREAM, hold: true }); } },
        // 2 · It's nineteen eighty-four,: a subway car, tunnel lights streaking
        { set: "train", word: [1, "It's"], trans: "whip", dir: -1, light: TRAIN, coc: 3, cam: CAM.fit([0, 1.1, -2.0], { w: 2.9, a0: 6, a1: -4, elev: 4, push: 0.1 }), act: (S, u, f) => { train(S, f, { expr: "smile" }); S.pop("label", W(1, "nineteen"), 40, { x: 0, y: 2.0, z: -1.6, w: 0.9, h: 0.3, text: "1984", bg: CREAM, col: INK, hold: true }); } },
        // 3 · and you're Quarterly Quinn.: close on Quinn behind his stock page
        { set: "train", word: [1, "and"], light: TRAIN, coc: 9, cam: CAM.fit([-0.45, 1.3, 0.3], { w: 1.3, a0: 10, a1: 2, elev: 2, push: 0.14 }), act: (S, u, f) => { train(S, f, { expr: "grin", look: 0.3 }); S.pop("label", W(1, "Quarterly") - 2, 40, { x: -0.45, y: 1.98, z: 0.5, w: 0.95, h: 0.18, text: "YOU: QUARTERLY QUINN", bg: RED, col: CREAM, hold: true }); } },
        // 4 · A New York electronics chain, Crazy Eddie,: the brick street at night, the yellow ELECTRONICS sign, TVs in the window
        { set: "street", word: [2, "A"], trans: "whip", dir: 1, light: NIGHT, coc: 2, cam: CAM.move({ p: [-3.0, 1.7, 8.2], t: [0, 2.2, -4], fov: 46 }, { p: [-1.8, 1.8, 7.0], t: [0, 2.3, -4], fov: 46 }), act: (S, u, f) => { H.win.forEach((s) => s.draw({ t: 1, label: "SALE" })); H.closed.visible = false; H.car.visible = false; H.bags.forEach((b) => (b.visible = false));
          S.actor("clerk", { x: 1.6, z: -2.4, expr: "grin", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3) }); S.pop("label", W(2, "York"), 34, { x: -1.6, y: 2.6, z: -2.6, w: 1.2, h: 0.32, text: "NEW YORK", bg: CREAM, col: INK, hold: true }); S.pop("stars", W(2, "Crazy"), 22, { x: 0, y: 3.35, z: -3.6, w: 4.2, h: 0.9 }); } },
        // 5 · goes public at eight dollars.: a TV ticker inside the store reads IPO $8
        { set: "store", word: [2, "goes"], trans: "dissolve", light: NEON, steady: true, coc: 10, cam: CAM.fit([-0.8, 1.93, -3.0], { w: 2.0, a0: -6, a1: 4, elev: 0, push: 0.12 }), act: (S, u, f) => { tvs({ t: 0.25, label: "IPO $8", ticker: "CRZY 8.00", curve: (q) => 0.2 + 0.1 * q, ck: "i" }); boxes(f);
          S.pop("impact", W(2, "eight"), 30, { x: -0.8, y: 2.0, z: -2.7, w: 0.8, h: 0.4, text: "$8", hold: true }); S.kick(W(2, "eight"), 0.06); } },
        // 6 · Its profits jump every single year.: push into the green stage, the ON PAPER bars jump one by one
        { set: "stage", word: [3, "Its"], trans: "zoom", light: STAGE, coc: 4, cam: CAM.fit([-3.4, 1.6, -1.2], { w: 3.6, a0: -10, a1: 2, elev: 6, push: 0.08 }), act: (S, u, f) => { const ws = [W(3, "profits"), W(3, "jump"), W(3, "every"), W(3, "single"), W(3, "year.")]; stage({ paper: ws.map((w) => 0.004 + E.back(E.prog(f, w - 3, w + 6))), real: [0, 0, 0, 0, 0], skim: [0, 0, 0, 0, 0] });
          ws.forEach((w, i) => S.pop("sparks", w, 12, { x: -3.4 + (i - 2) * 0.56, y: 0.3 + [0.21, 0.28, 0.42, 0.58, 1][i] * 2.6, z: -0.9, w: 0.4, h: 0.4, sfx: i % 2 ? false : "pop" })); S.pop("arrow", W(3, "year."), 26, { x: -2.0, y: 2.6, z: -0.8, w: 0.5, h: 0.8, dir: "up" }); } },
        // 7 · You buy.: back in the train, Quinn slaps the paper — "Buy!"
        { set: "train", word: [4, "You"], trans: "whip", dir: -1, light: TRAIN, coc: 6, cam: CAM.fit([-0.3, 1.3, 0.2], { w: 1.8, a0: -12, a1: -4, elev: 2, push: 0.1 }), act: (S, u, f) => { train(S, f, { expr: "laugh", prop: "point", look: 0.4 }); S.say("Buy!", W(4, "You") + 2, 16, { x: -1.0, y: 2.0, z: 0.4, w: 0.6, h: 0.3, tail: "right" }); } },
        // 8 · Within two years, it's up ninefold.: the TV wall in the store — every line hits the top, x9
        { set: "store", word: [4, "Within"], trans: "whip", dir: 1, light: NEON, coc: 3, cam: CAM.fit([0, 1.75, -2.8], { w: 4.0, a0: 8, a1: -2, elev: 4, push: 0.1 }), act: (S, u, f) => { tvs({ t: E.ss(E.prog(f, S.a, w9)), label: "$8 → $75+", curve: (q) => 0.06 + 0.9 * Math.pow(q, 2.4), ck: "n" }); boxes(f);
          S.actor("clerk", { x: 2.4, z: -1.6, expr: "laugh", prop: "up" }); S.kick(w9, 0.12); S.pop("impact", w9, 30, { x: 0, y: 2.9, z: -2.4, w: 1.2, h: 0.55, text: "x9!", hold: true }); S.pop("confetti", w9, 24, { x: 0, y: 2.6, z: -2.4, w: 4, h: 2.4, sfx: false }); } },
        // 9 · But for years, the family had pocketed cash: the night kitchen — two shadowy figures counting piles of cash
        { set: "kitchen", word: [5, "But"], trans: "dissolve", light: LAMP, coc: 4, cam: CAM.fit([0, 1.25, -1.1], { w: 3.0, a0: 16, a1: 6, elev: 10, push: 0.08 }), act: (S, u, f) => { pile(1); S.actor("unc", { x: -0.75, z: -1.6, expr: "grin", prop: "hold" }); S.actor("cous", { x: 0.75, z: -1.6, expr: "smile", prop: "hold", look: -0.4 });
          S.pop("label", W(5, "family"), 34, { x: 0, y: 2.25, z: -1.0, w: 1.1, h: 0.3, text: "THE FAMILY", bg: CREAM, col: INK, hold: true }); S.pop("coin", W(5, "pocketed"), 16, { x: 0.3, y: 1.2, z: -0.8, w: 0.4, h: 0.4 }); } },
        // 10 · off the books.: insert — bundles slide under the radiator
        { set: "kitchen", word: [5, "off"], light: LAMP, steady: true, coc: 11, cam: CAM.fit([-1.9, 0.4, -2.1], { w: 1.4, a0: 14, a1: 4, elev: 8, push: 0.14 }), act: (S, u, f) => { pile(1); H.stash.position.z = -1.6 + (-2.05 + 1.6) * E.ss(E.prog(f, S.a, S.a + 16));
          S.pop("label", W(5, "books."), 26, { x: -1.8, y: 1.12, z: -1.9, w: 0.78, h: 0.2, text: "OFF THE BOOKS", bg: RED, col: CREAM, hold: true }); } },
        // 11 · So why would they suddenly report more profit?: Quinn on the train, puzzled
        { set: "train", word: [6, "So"], trans: "whip", dir: -1, light: TRAIN, coc: 7, cam: CAM.fit([-0.45, 1.3, 0.3], { w: 1.45, a0: -10, a1: -2, elev: 2, push: 0.12 }), act: (S, u, f) => { train(S, f, { expr: "stern", prop: "chin", look: 0.3 }); S.pop("question", W(6, "profit?") - 4, 30, { x: -0.05, y: 1.85, z: 0.4, w: 0.25, h: 0.38, hold: true }); } },
        // 12 · Before going public, they skimmed: the kitchen pile shrinks with each count
        { set: "kitchen", word: [7, "Before"], trans: "whip", dir: 1, light: LAMP, coc: 6, cam: CAM.fit([0, 1.0, -1.0], { w: 2.2, a0: -8, a1: 2, elev: 14, push: 0.1 }), act: (S, u, f) => { pile(1 - 0.45 * E.ss(u)); S.actor("unc", { x: -0.75, z: -1.6, expr: "nervous", prop: "hold" }); S.actor("cous", { x: 0.75, z: -1.6, expr: "stern", prop: "point", look: -0.5 });
          S.say("Take less.", W(7, "going"), 22, { x: 1.1, y: 2.05, z: -1.2, w: 0.85, h: 0.3, tail: "right" }); } },
        // 13 · a little less each year, down to zero.: the stage — five skim stacks shrink year by year; the last is gone
        { set: "stage", word: [7, "a"], trans: "dissolve", light: STAGE, coc: 4, cam: CAM.fit([0, 1.2, -3.0], { w: 4.2, a0: 6, a1: -2, elev: 6, push: 0.08 }), act: (S, u, f) => { const k = (i) => E.ss(E.prog(f, S.a + i * 7, S.a + i * 7 + 10)); stage({ skim: [0, 1, 2, 3, 4].map(k), paper: [0, 0, 0, 0, 0], real: [0, 0, 0, 0, 0] });
          S.kick(wZero, 0.1); S.pop("impact", wZero, 30, { x: 1.6, y: 1.0, z: -2.6, w: 0.7, h: 0.5, text: "0", hold: true }); S.pop("puff", wZero - 2, 14, { x: 1.6, y: 0.3, z: -2.8, w: 0.6, h: 0.4, sfx: false }); } },
        // 14 · You see, picture a leaky bucket.: a sunny backyard, a clear bucket under a tap, water spurting from a hole
        { set: "yard", word: [8, "You"], trans: "whip", dir: -1, light: SUN, coc: 3, cam: CAM.fit([0.3, 1.1, -1.2], { w: 3.0, a0: 18, a1: 8, elev: 6, push: 0.08 }), act: (S, u, f) => { yard(f, { jet: 1, lvl: 0.3 }); S.actor("quinn", { x: 1.1, z: -0.9, expr: "smile", prop: "point", look: -0.6 });
          S.pop("label", W(8, "leaky"), 30, { x: 0.4, y: 0.42, z: -0.6, w: 0.6, h: 0.2, text: "LEAK!", bg: RED, col: CREAM, hold: true, sfx: false }); S.pop("puff", W(8, "bucket."), 12, { x: 0, y: 0.25, z: -0.2, w: 0.5, h: 0.3 }); } },
        // 15 · Plug the hole a bit more each week,: close — a cork pushes in, the jet shrinks
        { set: "yard", word: [8, "Plug"], light: SUN, steady: true, coc: 11, cam: CAM.fit([0.1, 0.7, -0.9], { w: 1.2, a0: 26, a1: 16, elev: 4, push: 0.12 }), act: (S, u, f) => { const k = E.ss(u); yard(f, { jet: 1 - 0.7 * k, lvl: 0.3 + 0.08 * k, cork: 0.15 + 0.6 * k }); S.pop("label", W(8, "week,"), 24, { x: 0.45, y: 1.1, z: -0.8, w: 0.6, h: 0.18, text: "EACH WEEK", bg: CREAM, col: INK, hold: true }); } },
        // 16 · and the water rises faster.: the level climbs, Quinn amazed
        { set: "yard", word: [8, "and"], trans: "dissolve", light: SUN, coc: 5, cam: CAM.fit([0.4, 1.1, -1.2], { w: 2.2, a0: -14, a1: -6, elev: 4, push: 0.1 }), act: (S, u, f) => { yard(f, { jet: 0.25, lvl: 0.4 + 0.5 * E.ss(u), cork: 0.8 }); S.actor("quinn", { x: 1.0, z: -0.9, expr: "shock", look: -0.6 }); S.pop("arrow", W(8, "rises"), 24, { x: -0.7, y: 1.2, z: -1.0, w: 0.4, h: 0.7, dir: "up" }); } },
        // 17 · The tap never changed.: close on the tap, the same steady stream
        { set: "yard", word: [9, "The"], light: SUN, steady: true, coc: 11, cam: CAM.fit([0.1, 1.85, -1.6], { w: 1.3, a0: -8, a1: 2, elev: -6, push: 0.12 }), act: (S, u, f) => { yard(f, { jet: 0.25, lvl: 0.9, cork: 0.8 }); S.pop("label", W(9, "never"), 30, { x: 0.1, y: 2.45, z: -1.4, w: 0.6, h: 0.17, text: "SAME TAP", bg: GOLD, col: INK, hold: true }); } },
        // 18 · Real profits grew far slower.: push-through into the stage — the REAL bars barely rise
        { set: "stage", word: [10, "Real"], trans: "zoom", light: STAGE, coc: 4, cam: CAM.fit([3.4, 1.6, -1.2], { w: 3.6, a0: 10, a1: 2, elev: 6, push: 0.08 }), act: (S, u, f) => { stage({ real: [0, 1, 2, 3, 4].map((i) => 0.004 + E.ss(E.prog(f, S.a + i * 5, S.a + i * 5 + 9))) });
          S.actor("quinn", { x: 4.7, z: 0.1, expr: "stern", prop: "chin", look: -0.6 }); S.pop("label", W(10, "slower."), 30, { x: 3.4, y: 3.7, z: -1.0, w: 1.3, h: 0.3, text: "FAR SLOWER", bg: "#cfe8e0", col: INK, hold: true }); } },
        // 19 · On paper, a rocket.: a paper rocket blasts off the ON PAPER bars
        { set: "stage", word: [10, "On"], trans: "whip", dir: -1, light: STAGE, coc: 3, cam: CAM.fit([-3.2, 2.6, -1.0], { w: 4.0, a0: -8, a1: 4, elev: 4, push: 0.06 }), act: (S, u, f) => { stage({ rocket: E.easeIn(E.prog(f, wRk - 6, wRk + 22)) }); S.pop("smoke", wRk - 2, 24, { x: -3.4, y: 3.2, z: -0.6, w: 1.0, h: 0.8 }); S.kick(wRk, 0.08); S.pop("speed", wRk, 18, { x: -3.2, y: 4.4, z: -0.6, w: 0.6, h: 1.0, sfx: false }); } },
        // 20 · The family sold shares for about ninety million dollars.: the storefront by day, the two figures haul money bags to a car
        { set: "street", word: [11, "The"], trans: "whip", dir: 1, light: DAY, coc: 3, cam: CAM.fit([0.2, 1.3, -0.6], { w: 5.0, a0: 12, a1: 4, elev: 6, push: 0.06 }), act: (S, u, f) => { H.win.forEach((s) => s.draw({ t: 1, label: "SALE" })); H.closed.visible = false; H.car.wheels.forEach((w) => (w.rotation.y = 0));
          const k = E.ss(u); S.actor("unc", { x: -1.9 + 1.4 * k, z: -1.0, expr: "grin", mode: "march", side: true, phase: f * 0.12 }); S.actor("cous", { x: -0.9 + 1.4 * k, z: -0.7, expr: "laugh", mode: "march", side: true, phase: f * 0.12 + 1 });
          H.bags.forEach((b, i) => { b.visible = true; b.position.set((i ? -0.55 : -1.55) + 1.4 * k, 0.5, (i ? -0.45 : -0.75)); });
          S.pop("label", W(11, "ninety"), 40, { x: 0.3, y: 2.6, z: -0.8, w: 1.7, h: 0.4, text: "~$90 MILLION", bg: GOLD, col: INK, hold: true }); S.pop("dollar", W(11, "million"), 18, { x: 0.8, y: 1.6, z: -0.6, w: 0.5, h: 0.5 }); } },
        // 21 · Then came fake inventory,: the dark store — a TV box lifts: empty
        { set: "store", word: [12, "Then"], trans: "whip", dir: -1, light: DARK, coc: 6, cam: CAM.fit([-2.7, 1.0, -1.3], { w: 2.6, a0: 16, a1: 6, elev: 6, push: 0.1 }), act: (S, u, f) => { tvs({ t: 1, label: "", bg: "#05060a", curve: (q) => 0, ck: "d" }); boxes(f, { lift: W(12, "fake") });
          S.actor("quinn", { x: -2.2, z: -0.7, expr: f > W(12, "inventory,") ? "shock" : "nervous", look: -0.5 }); S.pop("label", W(12, "inventory,"), 30, { x: -3.0, y: 2.25, z: -1.3, w: 0.9, h: 0.28, text: "EMPTY!", bg: RED, col: CREAM, hold: true }); S.pop("puff", W(12, "inventory,"), 14, { x: -3.0, y: 1.6, z: -1.3, w: 0.6, h: 0.3, sfx: false }); } },
        // 22 · and bankruptcy.: smash to the storefront at night — the CLOSED sign slams down
        { set: "street", word: [12, "and"], trans: "smash", light: DARK, coc: 3, cam: CAM.fit([0, 2.4, -3.8], { w: 4.8, a0: -6, a1: 2, elev: 4, push: 0.06 }), act: (S, u, f) => { H.win.forEach((s) => s.draw({ t: 1, label: "", bg: "#05060a", curve: () => 0 })); H.car.visible = false; H.bags.forEach((b) => (b.visible = false));
          H.closed.visible = true; const k = E.easeIn(E.prog(f, wBk - 6, wBk + 1)); H.closed.position.y = 3.6 - 2.2 * k; S.kick(wBk + 1, 0.2); S.pop("impact", wBk + 1, 32, { x: 0, y: 3.95, z: -3.0, w: 2.2, h: 0.7, text: "BANKRUPT!", sfx: "kick" }); } },
        // 23 · The growth was never the business getting better.: dusk in the yard, the same tap, the same bucket; music stops
        { set: "yard", word: [13, "The"], trans: "dissolve", light: DUSK, coc: 4, cam: CAM.fit([0.5, 1.2, -1.2], { w: 2.8, a0: 16, a1: 10, elev: 4, push: 0.06 }), act: (S, u, f) => { yard(f, { jet: 0.12, lvl: 0.9, cork: 0.9 }); S.actor("quinn", { x: 1.1, z: -0.9, expr: "dazed", prop: "chin", look: -0.6 }); S.pop("label", W(13, "better."), 30, { x: 0, y: 2.6, z: -1.0, w: 1.4, h: 0.28, text: "SAME BUSINESS", bg: CREAM, col: INK, hold: true }); } },
        // 24 · It was the stealing getting smaller.: close on the hole — the cork slams home on "smaller." THUNK
        { set: "yard", word: [14, "It"], light: DUSK, steady: true, coc: 10, cam: CAM.fit([0.1, 0.7, -0.9], { w: 1.1, a0: -22, a1: -14, elev: 4, push: 0.1 }), act: (S, u, f) => { const k = E.back(E.prog(f, wSm - 5, wSm + 1)); yard(f, { jet: f < wSm ? 0.12 : 0, lvl: 0.9, cork: 0.9 + 0.1 * k });
          S.kick(wSm + 1, 0.22); S.pop("impact", wSm + 1, 30, { x: 0.25, y: 0.95, z: -0.8, w: 0.8, h: 0.4, text: "THUNK!", sfx: "kick" }); S.pop("stars", wSm + 1, 20, { x: 0, y: 0.7, z: -0.85, w: 0.6, h: 0.5, sfx: false }); } },
        // 25 · Would you have sold at nine times? Yes or no.: calm question shot on the train, Quinn facing camera, pointing up
        { set: "train", word: [15, "Would"], light: TRAIN, steady: true, cam: CAM.fit([0, 0.95, -0.2], { w: 2.6, a0: -3, a1: -1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => { streaks(f); S.actor("rida", { x: 0.95, y: 0.36, z: -2.1, mode: "sit", expr: "smile" }); S.actor("quinn", { x: 0, z: 0.2, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
