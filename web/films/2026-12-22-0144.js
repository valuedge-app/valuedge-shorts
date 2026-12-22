// "The Fund Made the Climb" — CGM Focus, the best U.S. stock fund of the decade to end-2009 (about 18% a year), while Morningstar put its
// average (dollar-weighted) investor at about -11% a year: money poured in after the fund's +80% year (2007), then it fell 48% (2008).
// Sources: CBS MoneyWatch (Jan 2010); Kiplinger / Morningstar's Russel Kinnel (Oct 2009); WSJ via GuruFocus and The Felder Report (31 Dec 2009);
// Bloomberg via InvestmentNews (2010). The fund's manager (living) is never named or shown: the fund is a glass elevator and a gold trophy.
// Invented for illustration: Late Larry ("you"), every investor, the vendor, the newspaper and magazine, all sets and signs.
// Worlds: a night glass elevator shaft with five floors ($1..$5) and a top landing (metaphor); Larry's 2007 breakfast kitchen;
// a 2007-08 fund-company sales lobby with a giant glass jar; a snowy December 2009 newsstand; a sunny multi-lane highway jam (analogy).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", NAVY = "#22305a", GREEN = "#2f8a4a", TEAL = "#1f7f86", IND = "#262a66";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.74; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // a printed page: lines = [[text, sizeFrac(of width), colour, yFrac]], plus grey filler lines below
  const page = (B, w, h, bg, lines, filler) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (filler) { c.fillStyle = "#b8b0a8"; for (let i = 0; i < 7; i++) c.fillRect(80, H0 * 0.62 + i * H0 * 0.05, i % 3 === 2 ? 520 : 860, H0 * 0.018); }
    c.textAlign = "center"; c.textBaseline = "middle"; for (const [t, s, col, y] of lines) { let z = 1024 * s; c.font = `bold ${Math.round(z)}px Georgia, serif`; const m = c.measureText(t).width; if (m > 940) { z *= 940 / m; c.font = `bold ${Math.round(z)}px Georgia, serif`; } c.fillStyle = col; c.fillText(t, 512, H0 * y); }
    return tex(B, cv); };

  // elevator geometry (tower set): floors at these heights, cab centred on x=0,z=0
  const FL = [0, 2.4, 4.8, 7.2, 9.6];

  return {
    cast: {
      larry: { jacket: "#3f7fd0", pants: "#c8a878", boots: "#5a3a24", hat: "hair", hair: "#6a3a1c", skin: "#f4cca8", buttons: "#f4f0e4" },
      ann: { jacket: "#e07a3a", dress: "#e07a3a", pants: "#4a2a20", boots: "#5a2a1a", hat: "hair", hair: "#2a1a14", skin: "#c98a5c" },
      ted: { jacket: "#5a6070", pants: "#3a3e48", boots: "#1a1a20", hat: "hair", hair: "#d8d4cc", skin: "#f2c8a8", moustache: "#d8d4cc", build: "stout" },
      raj: { jacket: "#3a9a6a", pants: "#2a3a4a", boots: "#1a1a20", hat: "cap", cap: "#f2c14e", skin: "#a8704a" },
      vend: { jacket: "#8a5a3a", pants: "#3a3028", boots: "#2a1a14", hat: "beanie", cap: "#d23a3a", pom: CREAM, skin: "#e8b48c", moustache: "#4a2a1a" },
    },
    sets: {
      // night metaphor: a glass elevator shaft, five floors $1..$5, landings on the right, a top landing with a crowd, a skyline behind
      tower: (B) => {
        B.set.stage({ floor: "#3a3f7a", back: IND, r: 22 });
        const rr = B.R(5); for (let i = 0; i < 14; i++) { const x = -20 + i * 3.1, h = 6 + rr() * 9, z = -15 - rr() * 3; B.box(2.6, h, 2, "#1c2050", x, 0, z, { cast: false }); for (let r = 0; r < Math.floor(h / 1.3); r++) for (let c = 0; c < 2; c++) if (rr() > 0.45) B.plate(0.45, 0.55, "#ffe08a", x - 0.55 + c * 1.1, 0.9 + r * 1.3, z + 1.02, { d: 0.02, cast: false }); }
        for (let i = 0; i < 30; i++) B.ball(0.06, "#fff6c8", -16 + rr() * 32, 13 + rr() * 8, -16, { cast: false });
        for (const sx of [-1.25, 1.25]) for (const sz of [-0.95, 0.95]) B.cyl(0.07, 0.07, 12.4, "metal:#c8ccd8", sx, 0, sz, { seg: 8 });
        B.plate(2.5, 12.4, "glass:#5a7ad0:lit", 0, 6.2, -1.0, { d: 0.03 });
        for (let i = 0; i < 5; i++) { const y = FL[i]; B.box(2.8, 0.16, 2.0, "metal:#8a92b0", 2.65, y - 0.16, 0); B.box(2.8, 0.5, 0.06, GOLD, 2.65, y - 0.16, 1.0);
          B.plate(1.0, 0.7, fit(B, "$" + (i + 1), i === 4 ? GOLD : "#2a2f6a", i === 4 ? INK : GOLD, 1.0, 0.7, 1), -1.95, y + 1.1, 0.4, { d: 0.05 }); B.box(0.5, 0.06, 0.06, GOLD, -1.55, y, 0.4); }
        B.box(3.0, 0.18, 2.4, "metal:#8a92b0", 2.75, FL[4] - 0.2, 0); B.plate(2.4, 0.55, fit(B, "THE TOP", RED, CREAM, 2.4, 0.55, 1), 2.85, FL[4] + 2.55, -0.9, { d: 0.05 });
        const cab = (H.cab = B.dyn(B.grp(0, 0, 0, 0, 1)));
        B.box(2.3, 0.14, 1.8, "metal:#c9a44a", 0, 0, 0, { in: cab }); B.box(2.3, 0.12, 1.8, "metal:#c9a44a", 0, 2.1, 0, { in: cab }); B.plate(2.2, 2.0, "glass:#9ad0ff:lit", 0, 1.1, -0.86, { in: cab, d: 0.03 });
        for (const sx of [-1.1, 1.1]) for (const sz of [-0.86, 0.86]) B.box(0.07, 2.1, 0.07, GOLD, sx, 0.05, sz, { in: cab }); B.box(2.3, 0.07, 0.07, GOLD, 0, 0.95, 0.86, { in: cab });
        B.plate(1.6, 0.42, fit(B, "THE FUND", GOLD, INK, 1.6, 0.42, 1), 0, 2.48, 0.6, { in: cab, d: 0.06 });
        H.trail = B.dyn(B.box(0.3, 1, 0.3, "#7affc8", -0.95, 0, 1.05, { cast: false }));
        H.coin = B.dyn(B.grp(0, 0.95, 0.2, 0, 1, cab)); B.cyl(0.42, 0.42, 0.09, GOLD, 0, 0, 0, { in: H.coin, rx: PI / 2, seg: 30 }); B.plate(0.5, 0.5, fit(B, "$1", GOLD, "#8a5a10", 0.5, 0.5), 0, 0, 0.05, { in: H.coin, d: 0.01 });
        H.bags = [0, 1, 2].map((i) => B.dyn(B.prop.moneyBag({ x: 0, y: 0, z: 0, size: 0.6 })));
        // the twist insert: a dollar coin on an open palm-shaped tray, off to the side
        H.ins = B.dyn(B.grp(9, 1.2, 4, 0, 1)); B.box(1.6, 0.12, 1.2, "#f4cca8", 0, 0, 0, { in: H.ins }); H.big = B.dyn(B.grp(0, 0.6, 0, 0, 1, H.ins)); B.cyl(0.5, 0.5, 0.1, GOLD, 0, 0, 0, { in: H.big, rx: PI / 2, seg: 30 }); H.bigT = ["$1", "30¢"].map((t) => B.dyn(B.plate(0.62, 0.62, fit(B, t, GOLD, "#8a5a10", 0.62, 0.62), 0, 0, 0.06, { in: H.big, d: 0.01 })));
        B.lamp(0, 12, 6, "#c8d8ff", 1.0, 30); B.lamp(3, 10.5, 2, "#ffe8b0", 0.8, 8);
      },
      // Larry's breakfast kitchen, 2007: red-check floor, table with a laptop and the morning paper, wall clock, window
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 8, d: 6, h: 3.2, windows: [-2.2], door: false });
        B.box(2.6, 0.9, 0.6, "#f4f0e6", 2.4, 0, -2.7); B.box(2.7, 0.06, 0.66, "#3a8a8a", 2.4, 0.9, -2.7); B.box(2.6, 0.7, 0.35, "#e8e0d0", 2.4, 1.7, -2.82);
        H.clock = B.prop.clock({ x: 0.3, y: 2.45, z: -2.95, r: 0.35 });
        B.prop.table({ x: 0, z: -0.9, w: 1.8, d: 0.9, col: "#f4d08a" }); B.cyl(0.1, 0.08, 0.15, "#d23a3a", -0.55, 0.78, -0.7); B.cyl(0.11, 0.11, 0.02, "#5a3a1a", -0.55, 0.92, -0.7);
        H.lap = B.prop.screen({ x: 0.45, y: 0.82, z: -1.05, w: 0.72, h: 0.46, y0: 0.0, label: "THE FUND", curve: (x) => 0.12 + 0.75 * x * x, frame: "#3a3e48" }); B.box(0.8, 0.03, 0.5, "#3a3e48", 0.45, 0.78, -0.85);
        H.paper = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(1.6, 2.1, page(B, 1.6, 2.1, "#f2ede0", [["THE DAILY LEDGER", 0.085, INK, 0.07], ["ONE FUND", 0.14, INK, 0.2], ["+80%", 0.3, RED, 0.38], ["IN A YEAR!", 0.12, INK, 0.52]], true), 0, 0, 0, { in: H.paper, d: 0.02 });
        B.lamp(0, 2.9, 0.4, "#fff0d0", 1.0, 8);
      },
      // fund-company sales lobby: wall chart, BUY counter, a giant glass jar marked THE FUND, an EXIT door on the left
      lobby: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#e8e0f0", floor: "tiles:#f0ecf4:#b8b0c8", w: 11, d: 8, h: 4.6, door: false, trim: false });
        H.wall = B.prop.screen({ x: -1.4, z: -3.9, w: 3.6, h: 2.0, y0: 1.6, label: "THE FUND", curve: (x) => 0.1 + 0.8 * Math.pow(x, 1.6), frame: "#3a3e48" });
        B.prop.counter({ x: -1.4, z: -2.2, w: 3.2, col: "panel:#3f5aa0", top: "#2a2d36" }); B.prop.sign({ x: -1.4, y: 1.15, z: -1.83, text: "BUY SHARES", bg: GREEN, fg: CREAM, w: 1.9, h: 0.4, edge: "#1a4a2a" });
        const jx = 3.1, jz = -2.4; B.cyl(1.25, 1.25, 0.25, "#3a3e48", jx, 0, jz, { seg: 32 });
        H.fill = B.dyn(B.cyl(1.12, 1.12, 1, GOLD, jx, 0.25, jz, { seg: 32 }));
        const gl = new B.THREE.Mesh(new B.THREE.CylinderGeometry(1.2, 1.2, 3.2, 32, 1, true), new B.THREE.MeshToonMaterial({ color: "#cfe8f4", transparent: true, opacity: 0.3, side: B.THREE.DoubleSide })); gl.position.set(jx, 1.85, jz); B.G.add(gl);
        B.plate(1.7, 0.45, fit(B, "THE FUND", NAVY, GOLD, 1.7, 0.45, 1), jx, 2.0, jz + 1.25, { d: 0.03 });
        H.rain = [...Array(12)].map((_, i) => B.dyn(B.prop.moneyBag({ x: jx, y: 0, z: jz, size: 0.45 })));
        H.exit = B.prop.door({ x: -4.6, z: -3.94, col: "#d23a3a" }); B.prop.sign({ x: -4.6, y: 2.45, z: -3.9, text: "EXIT", bg: RED, fg: CREAM, w: 0.9, h: 0.32, edge: "#7a1a1a" });
        for (const x of [-3.2, 0.5]) B.prop.plant({ x, z: -3.4 });
        B.lamp(0, 4.2, 0.5, "#fffaf0", 1.1, 12);
      },
      // December 2009: a snowy brick street at night, a green newsstand with magazines, lamp posts
      stand: (B) => {
        B.ground("snow", 200, 200); B.box(30, 0.12, 3.2, "concrete:#c8ccd4", 0, 0, -4.6, { cast: false });
        [[-7, 4], [-1.5, 9], [4.2, 15]].forEach(([x, s], i) => B.facade({ style: i === 1 ? "brick" : "victorian", w: 5.4, x, z: -6.6, seed: s, lit: true, sign: "" }));
        const k = B.grp(0, 0, -3.6, 0, 1); B.box(2.8, 2.3, 1.4, "#2f6a4a", 0, 0, 0, { in: k }); B.box(3.2, 0.18, 1.9, "#1f4a34", 0, 2.3, 0.2, { in: k }); B.plate(2.6, 0.42, fit(B, "NEWS", CREAM, "#1f4a34", 2.6, 0.42, 1), 0, 2.62, 0.4, { in: k, d: 0.05 });
        const mags = [["MONEY", "#d23a3a"], ["MARKETS", "#3f6fb5"], ["FUNDS", "#e0a030"], ["2009", "#6a3a8a"], ["STOCKS", "#2f8a4a"], ["YEAR END", "#c84a7a"]];
        mags.forEach(([t, c], i) => B.plate(0.4, 0.55, page(B, 0.4, 0.55, c, [[t, 0.2, CREAM, 0.2]], false), -1.05 + (i % 6) * 0.42, 1.35 + (i % 2) * 0.05, 0.72, { in: k, d: 0.01, ry: 0 }));
        B.box(2.8, 0.1, 0.4, "#1f4a34", 0, 0.95, 0.9, { in: k });
        H.cover = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(1.5, 2.0, page(B, 1.5, 2.0, NAVY, [["BEST FUND", 0.15, GOLD, 0.12], ["OF THE DECADE", 0.11, CREAM, 0.25], ["18% A YEAR", 0.12, GOLD, 0.88]], false), 0, 0, 0, { in: H.cover, d: 0.03 });
        H.troph = B.dyn(B.grp(0, -0.15, 0.06, 0, 0.55, H.cover)); B.cyl(0.18, 0.3, 0.25, GOLD, 0, -0.6, 0, { in: H.troph }); B.cyl(0.06, 0.08, 0.45, GOLD, 0, -0.35, 0, { in: H.troph }); B.cyl(0.5, 0.2, 0.6, GOLD, 0, 0.1, 0, { in: H.troph, seg: 24 }); for (const sx of [-1, 1]) { const r = new B.THREE.Mesh(new B.THREE.TorusGeometry(0.2, 0.05, 8, 20), B.mat(GOLD)); r.position.set(sx * 0.55, 0.42, 0); H.troph.add(r); }
        for (const x of [-4.4, 4.4]) B.prop.lampPost({ x, z: -3.6, light: true, intensity: 6 });
      },
      // a sunny highway: lanes run along x; slow lane z=-2.2, fast lane z=0.4
      road: (B) => {
        B.set.landscape({ kind: "meadow", seed: 12, clear: 14, count: 20, hills: true });
        B.box(400, 0.06, 6.8, "asphalt", 0, 0, -0.9, { cast: false }); for (let i = 0; i < 80; i++) B.box(1.6, 0.02, 0.12, "#fff4d0", -160 + i * 4, 0.07, -0.9, { cast: false });
        for (const z of [-4.25, 2.45]) B.box(400, 0.4, 0.12, "metal:#c8ccd4", 0, 0, z, { cast: false });
        B.prop.sign({ x: 8, z: -5.6, text: "FAST LANE ->", bg: GREEN, fg: CREAM, w: 2.6, h: 0.6, post: true, edge: "#1a4a2a" });
        const cols = ["#e0a030", "#3f6fb5", "#8a8a92", "#2f8a4a", "#c84a7a", "#f4f0e4", "#6a3a8a", "#3a9a9a"];
        H.slow = [...Array(7)].map((_, i) => B.prop.car({ x: 0, z: -2.2, col: cols[i % 8] })); H.fast = [...Array(7)].map((_, i) => B.prop.car({ x: 0, z: 0.4, col: cols[(i + 3) % 8] }));
        H.brk = H.fast.map((c) => { const g = B.dyn(B.grp(0, 0, 0, 0, 1, c.body)); for (const sz of [-0.6, 0.6]) B.ball(0.13, "#ff2a2a", -1.82, 0.62, sz, { in: g, cast: false }); return g; });
        // Larry's red convertible: low body, windshield, no roof
        const lc = (H.lc = B.dyn(B.grp(0, 0, 0, 0, 1))); B.box(3.4, 0.5, 1.7, RED, 0, 0.25, 0, { in: lc }); B.plate(0.05, 0.4, "#9cc4e8", 0.75, 0.95, 0, { in: lc, d: 1.5 }); for (const sz of [-0.6, 0.6]) B.ball(0.11, "#fff6c8", 1.72, 0.65, sz, { in: lc, cast: false });
        H.lcw = []; for (const sx of [-1.1, 1.1]) for (const sz of [-0.85, 0.85]) H.lcw.push(B.dyn(B.cyl(0.36, 0.36, 0.25, "#2a2a2e", sx, 0.36 - 0.125, sz, { in: lc, rx: PI / 2, seg: 18 })));
        H.blink = B.dyn(B.ball(0.12, "#ffb020", -1.72, 0.7, 0.75, { in: lc, cast: false }));
      },
    },
    shots: (() => {
      const NIGHT = K.backdrop(IND, { hemi: 1.45 }), DROP = K.backdrop("#5a1a2a", { hemi: 1.4 }), KIT = K.light("golden", { hemi: 1.5 }), LOB = K.light("office", { hemi: 1.6 }), RED_L = K.light("danger", { hemi: 1.45 });
      const SNOW = K.light("night", { hemi: 1.55 }), SUN = K.light("noon", { hemi: 1.45 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      // tower state: cab height, riders, coin, bags, trail
      const cabAt = (y) => { H.cab.position.y = y; };
      const tower = (o = {}) => { H.coin.visible = !!o.coin; H.coin.scale.setScalar(o.cs ?? 1); H.bags.forEach((b) => (b.visible = false)); H.trail.visible = !!o.trail; if (o.trail) { H.trail.scale.y = Math.max(0.01, o.trail); H.trail.position.y = 0; } H.ins.visible = !!o.ins; };
      const riders = (S, y, ex, pr, o = {}) => [["ann", -0.65], ["larry", 0], ["ted", 0.68]].forEach(([id, x], i) => S.actor(id, { x, y: y + 0.12 + (o.hop ? 0.08 * Math.abs(Math.sin(o.f * 0.4 + i)) : 0), z: 0.05, expr: ex[i], prop: pr ? pr[i] : null }));
      const kitchen = (paper) => { H.paper.visible = !!paper; };
      const lobby = (o = {}) => { H.rain.forEach((b) => (b.visible = false)); H.fill.scale.y = o.fill ?? 0.3; };
      const stand = (cover) => { H.cover.visible = !!cover; };
      const road = (f, o = {}) => { const lx = o.lx ?? 0; // slow lane: queue around Larry (slot 3 empty unless o.full); fast lane: flows ahead, or jams around o.jx
        H.slow.forEach((c, i) => { const g = c.body.parent; g.visible = i !== 3 || !!o.full; g.position.set(lx + (i - 3) * 4.6, 0, -2.2); c.wheels.forEach((w) => (w.rotation.y = f * 0.05)); });
        H.fast.forEach((c, i) => { const g = c.body.parent, x = o.jx !== undefined ? o.jx + (i - 3) * 4.4 : lx + 3.5 + ((i * 6 + (o.vf ?? 0.3) * (f - (o.f0 ?? 0))) % 42) - 21 + 21; g.visible = !(o.jx !== undefined && i === 3); g.position.set(x, 0, 0.4); c.wheels.forEach((w) => (w.rotation.y = o.jx !== undefined ? 0 : f * 0.3)); H.brk[i].visible = !!o.brake; }); };
      const larryCar = (S, x, z, f, o = {}) => { H.lc.position.set(x, 0.02 * Math.sin(f * 0.8), z); H.lc.rotation.y = o.ry ?? 0; H.lcw.forEach((w) => (w.rotation.y = o.still ? 0 : f * 0.25)); H.blink.visible = !!o.blink && Math.floor(f / 6) % 2 === 0;
        S.actor("larry", { x: x - 0.35, y: 0.22, z, expr: o.expr ?? "smile", mode: "sit", prop: o.prop ?? null, scale: 0.9 }); };
      const hookY = (f) => FL[4] * E.ss(E.prog(f, -4, 96)), hookCam = (f) => { const y = hookY(f); return { p: [3.2, y + 1.6, 6.6], t: [0.2, y + 1.25, 0], fov: 46 }; };
      const wL = W(0, "lost"), wM = W(0, "money.");
      const wDrop = W(13, "So"), wFall = W(14, "fall."), wThirty = W(13, "thirty");

      return [
        // 0 · The decade's best stock fund: the glass elevator rockets up the night tower, fireworks, cheering riders
        { set: "tower", f: 0, light: NIGHT, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { tower(); const y = hookY(f); cabAt(y); riders(S, y, ["laugh", "grin", "laugh"], ["up", "fists", "up"], { hop: true, f }); S.sfx("speed", 1); S.kick(3, 0.05);
          for (let i = 0; i < 4; i++) S.pop(i % 2 ? "sparks" : "confetti", 6 + i * 16, 26, { x: (i % 2 ? -2.6 : 2.4), y: y + 3.2, z: -2.5, w: 2.6, h: 2.0, sfx: i === 0 }); titled(S, hookCam(f), "BEST FUND, LOSING INVESTORS?"); } },
        // 1 · lost its average investor money.: the floor drops out from under the riders
        { set: "tower", word: [0, "lost"], light: DROP, coc: 4, cam: CAM.fit([0, FL[4] - 1.0, 0], { w: 3.8, a0: 12, a1: 4, elev: 2, push: 0.08 }), act: (S, u, f) => { tower(); const k = E.easeIn(E.prog(f, wL + 4, wM + 4)); const y = FL[4] - 2.6 * k; cabAt(y); riders(S, y, ["shock", "shock", "pained"], ["up", "up", "fists"]);
          S.kick(wM + 4, 0.14); S.pop("impact", wM + 4, 22, { x: 0, y: y + 2.75, z: 0.6, w: 1.4, h: 0.55, text: "-$$$" }); S.pop("sweat", wL + 6, 18, { x: 0.45, y: y + 1.95, z: 0.4, w: 0.22, h: 0.28 }); } },
        // 2 · It's two thousand seven,: Larry's kitchen
        { set: "kitchen", word: [1, "It's"], trans: "whip", dir: 1, light: KIT, coc: 3, cam: CAM.fit([0, 1.4, -1.4], { w: 3.6, a0: -16, a1: -4, elev: 6, push: 0.1 }), act: (S, u, f) => { kitchen(); H.clock.time(7.2 + u * 0.3); S.actor("larry", { x: -0.25, z: -1.65, expr: "smile", prop: "paper" }); S.pop("label", W(1, "seven,") - 4, 40, { x: 0, y: 2.55, z: -1.4, w: 1.1, h: 0.36, text: "2007", bg: CREAM, col: INK, hold: true }); } },
        // 3 · and you're Late Larry, reading the business pages.
        { set: "kitchen", word: [1, "and"], light: KIT, coc: 9, cam: CAM.fit([-0.25, 1.45, -1.6], { w: 1.75, a0: 10, a1: 0, elev: 0, push: 0.12 }), act: (S, u, f) => { kitchen(); S.actor("larry", { x: -0.25, z: -1.65, expr: f > W(1, "reading") ? "grin" : "smile", prop: "paper" }); S.pop("label", W(1, "Late") - 2, 50, { x: -0.25, y: 2.25, z: -1.35, w: 1.25, h: 0.22, text: "YOU: LATE LARRY", bg: RED, col: CREAM, hold: true }); } },
        // 4 · One fund just gained eighty percent: the headline fills the frame
        { set: "kitchen", word: [2, "One"], trans: "zoom", light: KIT, steady: true, coc: 10, cam: CAM.fit([0, 1.6, 1.0], { w: 1.9, a0: -6, a1: 2, elev: 2, push: 0.16 }), act: (S, u, f) => { kitchen(true); H.paper.position.set(0, 1.6, 1.0); H.paper.rotation.z = 0.04 * Math.sin(f * 0.2); S.kick(W(2, "eighty"), 0.08); S.pop("burst", W(2, "eighty"), 14, { x: 0, y: 1.6, z: 0.95, w: 2.0, h: 2.2, sfx: "kick" }); S.pop("sparks", W(2, "percent"), 16, { x: 0.5, y: 1.9, z: 1.1, w: 0.7, h: 0.6, sfx: false }); } },
        // 5 · in a single year.: Larry's jaw drops at the laptop curve
        { set: "kitchen", word: [2, "in"], light: KIT, coc: 8, cam: CAM.fit([0.15, 1.3, -1.3], { w: 2.1, a0: 18, a1: 8, elev: 4, push: 0.15 }), act: (S, u, f) => { kitchen(); H.lap.draw({ t: 0.4 + 0.6 * u, label: "+80%", curve: (x) => 0.1 + 0.85 * x * x }); S.actor("larry", { x: -0.3, z: -1.6, expr: "shock", prop: "point", look: 0.6 }); S.pop("exclaim", W(2, "single"), 16, { x: 0.05, y: 2.15, z: -1.4, w: 0.25, h: 0.4 }); } },
        // 6 · You jump in.: Larry sprints to the BUY counter with a money bag
        { set: "lobby", word: [3, "You"], trans: "whip", dir: -1, light: LOB, coc: 3, cam: (u) => { const x = 1.4 - 2.6 * E.ss(u); return { p: [x + 0.6, 1.5, 3.6], t: [x, 1.2, -1.3], fov: 46 }; }, act: (S, u, f) => { lobby(); H.wall.draw({ t: 1, label: "+80%" }); const x = 1.4 - 2.6 * E.ss(u); S.actor("larry", { x, y: 0.05, z: -1.2, expr: "grin", mode: "march", side: true, flip: true, phase: f * 0.12, tilt: -8 }); S.fx("speed", { x: x + 0.8, y: 1.0, z: -1.1, w: 0.7, h: 0.7 }); S.pop("word", W(3, "in."), 22, { x: x, y: 2.3, z: -1.0, w: 0.9, h: 0.4, text: "JUMP IN!", col: GOLD }); } },
        // 7 · So does everyone else.: a queue of investors with money bags
        { set: "lobby", word: [3, "So"], light: LOB, coc: 6, cam: CAM.fit([-0.2, 1.4, -1.1], { w: 4.4, a0: -12, a1: -4, elev: 5, push: 0.08 }), act: (S, u, f) => { lobby(); H.wall.draw({ t: 1, label: "+80%" }); [["larry", -1.6, "grin", "hold"], ["ann", -0.6, "laugh", "hold"], ["raj", 0.4, "grin", "up"], ["ted", 1.4, "smile", "hold"]].forEach(([id, x, e, p], i) => S.actor(id, { x, y: 0.04 * Math.abs(Math.sin(f * 0.3 + i)), z: -1.3 + i * 0.25, expr: e, prop: p, look: -0.4 })); S.say("Me too!", W(3, "everyone") - 2, 28, { x: 0.1, y: 2.25, z: -0.6, w: 0.85, h: 0.36, tail: "left" }); } },
        // 8 · Billions pour in.: money bags rain into the giant jar
        { set: "lobby", word: [3, "Billions"], light: LOB, coc: 4, cam: CAM.fit([3.1, 1.9, -2.4], { w: 3.4, a0: -10, a1: 6, elev: 6, push: 0.08 }), act: (S, u, f) => { lobby({ fill: 0.3 + 2.4 * E.ss(u) }); H.rain.forEach((b, i) => { const t = ((f - S.a) * 0.12 + i * 0.45) % 4.6; b.visible = true; b.position.set(3.1 + Math.sin(i * 2.1) * 0.7, 5.2 - t, -2.4 + Math.cos(i * 1.7) * 0.5); b.rotation.z = t * 1.5 + i; }); S.pop("label", W(3, "Billions") + 2, 50, { x: 3.1, y: 3.95, z: -1.0, w: 1.7, h: 0.42, text: "BILLIONS", bg: GOLD, col: INK, hold: true }); for (let i = 0; i < 4; i++) S.sfx("coin", S.a + 4 + i * 8); } },
        // 9 · Then comes two thousand eight, ... drops forty-eight percent.: the wall chart crashes in red light
        { set: "lobby", word: [4, "Then"], trans: "smash", light: RED_L, coc: 5, cam: CAM.fit([-1.4, 1.9, -2.6], { w: 4.0, a0: 8, a1: -2, elev: 4, push: 0.1 }), act: (S, u, f) => { lobby({ fill: 2.7 }); const w48 = W(4, "forty-eight"), k = E.prog(f, W(4, "drops") - 6, w48 + 6); H.wall.draw({ t: 1, label: f >= w48 ? "-48%" : "2008", down: true, ck: Math.round(k * 20), curve: (x) => (x < 0.55 ? 0.15 + 1.3 * x : 0.86 - (0.86 - 0.42) * Math.min(1, ((x - 0.55) / 0.45) * k * 1.2)) });
          [["ann", -2.6, "shock"], ["larry", -1.4, "pained"], ["ted", -0.2, "shock"]].forEach(([id, x, e]) => S.actor(id, { x, z: -1.2, expr: e, look: -0.2 })); S.kick(w48, 0.14); S.pop("impact", w48, 40, { x: -1.4, y: 3.85, z: -1.4, w: 1.6, h: 0.6, text: "-48%", hold: true }); S.pop("arrow", W(4, "drops"), 30, { x: 0.8, y: 2.4, z: -2.2, w: 0.5, h: 0.9, dir: "down" }); } },
        // 10 · Plenty of people bail out.: investors stampede out of the EXIT
        { set: "lobby", word: [5, "Plenty"], trans: "whip", dir: 1, light: RED_L, coc: 3, cam: CAM.fit([-3.6, 1.3, -2.4], { w: 3.4, a0: 18, a1: 8, elev: 3, push: 0.08 }), act: (S, u, f) => { lobby({ fill: 1.4 }); H.exit.leaf.rotation.y = -1.3; [["raj", 0], ["ann", 0.9], ["ted", 1.8]].forEach(([id, o], i) => { const x = -2.2 + o - 2.6 * E.ss(E.prog(f, S.a + i * 5, S.a + 40 + i * 5)); S.actor(id, { x, y: 0.05, z: -2.6 + i * 0.35, expr: "shock", mode: "march", side: true, flip: true, phase: f * 0.13 + i }); });
          S.pop("puff", W(5, "bail") + 3, 18, { x: -4.4, y: 0.4, z: -3.2, w: 1.2, h: 0.6 }); S.pop("label", W(5, "bail"), 30, { x: -3.5, y: 3.0, z: -2.6, w: 1.4, h: 0.36, text: "SELL!", bg: RED, col: CREAM, hold: true }); } },
        // 11 · A year later,: snowy December night, the newsstand
        { set: "stand", word: [6, "A"], trans: "flash", light: SNOW, coc: 2, cam: CAM.move({ p: [2.6, 1.9, 5.6], t: [0, 1.6, -3.4], fov: 46 }, { p: [1.4, 1.7, 4.8], t: [0, 1.6, -3.4], fov: 46 }), act: (S, u, f) => { stand(); S.snow(0.7); S.actor("vend", { x: 0.9, z: -2.5, expr: "smile", prop: "paper" }); S.pop("label", W(6, "later,") - 3, 30, { x: -0.6, y: 3.3, z: -2.6, w: 1.6, h: 0.4, text: "DEC 2009", bg: CREAM, col: INK, hold: true }); } },
        // 12 · it's crowned the best stock fund of the decade,: the magazine cover with a trophy
        { set: "stand", word: [6, "it's"], light: SNOW, steady: true, coc: 10, cam: CAM.fit([0, 1.6, 0.8], { w: 1.9, a0: 6, a1: -2, elev: 2, push: 0.14 }), act: (S, u, f) => { stand(true); S.snow(0.4); H.cover.position.set(0, 1.6, 0.8); const c = W(6, "crowned"); H.troph.rotation.y = 0.8 * Math.sin((f - S.a) * 0.08); H.troph.scale.setScalar(0.55 * (0.6 + 0.4 * E.back(E.prog(f, c - 2, c + 10)))); S.pop("stars", c, 22, { x: 0, y: 1.75, z: 0.95, w: 1.4, h: 0.8 }); } },
        // 13 · about eighteen percent a year.: the trophy spins, +18% A YEAR
        { set: "stand", word: [6, "about"], trans: "dissolve", light: SNOW, coc: 9, cam: CAM.fit([0, 1.5, 0.8], { w: 1.35, a0: -10, a1: 6, elev: 0, push: 0.12 }), act: (S, u, f) => { stand(true); S.snow(0.4); H.cover.position.set(0, 1.6, 0.8); H.troph.rotation.y = (f - S.a) * 0.12; S.pop("label", W(6, "eighteen"), 40, { x: 0, y: 2.05, z: 1.05, w: 1.0, h: 0.26, text: "+18% A YEAR", bg: GREEN, col: CREAM, hold: true }); S.pop("sparks", W(6, "eighteen"), 16, { x: 0.3, y: 1.5, z: 1.0, w: 0.6, h: 0.5, sfx: false }); } },
        // 14 · Its average investor? Minus eleven percent a year.: Larry turns out empty pockets
        { set: "stand", word: [7, "Its"], light: SNOW, coc: 7, cam: CAM.fit([-0.6, 1.45, -1.6], { w: 2.3, a0: -12, a1: -2, elev: 2, push: 0.12 }), act: (S, u, f) => { stand(); S.snow(0.6); const m = W(7, "Minus"); S.actor("larry", { x: -0.6, z: -1.7, expr: f >= m ? "pained" : "neutral", prop: f >= m ? "shrug" : null }); S.actor("vend", { x: 0.9, z: -2.5, expr: "nervous", prop: "paper" }); S.pop("label", m, 50, { x: -0.6, y: 2.45, z: -1.5, w: 1.25, h: 0.3, text: "-11% A YEAR", bg: RED, col: CREAM, hold: true }); S.pop("puff", m + 4, 16, { x: -0.6, y: 0.9, z: -1.3, w: 0.8, h: 0.4, sfx: false }); } },
        // 15 · So how do you lose money inside a winner?
        { set: "stand", word: [8, "So"], light: SNOW, coc: 10, cam: CAM.fit([-0.6, 1.5, -1.7], { w: 1.5, a0: 8, a1: 0, elev: 0, push: 0.2 }), act: (S, u, f) => { stand(); S.snow(0.5); S.actor("larry", { x: -0.6, z: -1.7, expr: "stern", prop: "chin" }); S.pop("question", W(8, "lose") , 30, { x: -0.25, y: 2.2, z: -1.5, w: 0.35, h: 0.5, hold: true }); S.say("How?!", W(8, "winner?") - 4, 26, { x: -0.95, y: 2.2, z: -1.5, w: 0.62, h: 0.32, tail: "right" }); } },
        // 16 · You see, it's like traffic.: wide sunny highway
        { set: "road", word: [9, "You"], trans: "whip", dir: -1, light: SUN, coc: 0, cam: CAM.move({ p: [-3.5, 4.6, 9.5], t: [0.2, 0.8, -1.6], fov: 46 }, { p: [-1.8, 3.8, 8.2], t: [0.6, 0.8, -1.6], fov: 46 }), act: (S, u, f) => { const lx = -1 + 0.6 * u; road(f, { lx, f0: S.a }); larryCar(S, lx, -2.2, f, { expr: "smile" }); } },
        // 17 · You switch into the fast lane,: blinker, lane change
        { set: "road", word: [9, "You", 1], light: SUN, coc: 4, cam: (u) => ({ p: [0.5 + 1.0 * u, 2.4, 6.6], t: [0.2 + 1.0 * u, 0.9, -0.8], fov: 44 }), act: (S, u, f) => { const lx = 0.2 + 1.0 * u; road(f, { lx, f0: S.a }); const k = E.ss(E.prog(f, W(9, "switch"), W(9, "lane,") + 4)); larryCar(S, lx, -2.2 + 2.6 * k, f, { expr: "grin", blink: true, ry: 0.25 * Math.sin(PI * k), prop: "point" }); S.pop("arrow", W(9, "fast") - 2, 26, { x: 1.4, y: 2.3, z: -0.9, w: 0.6, h: 0.6, rot: -PI / 2, col: GREEN }); } },
        // 18 · and it stops.: brake lights, the fast lane freezes
        { set: "road", word: [9, "and"], trans: "smash", light: SUN, coc: 5, cam: CAM.fit([1.2, 1.1, 0.4], { w: 3.0, a0: 28, a1: 18, elev: 6, push: 0.08 }), act: (S, u, f) => { const s = W(9, "stops."); road(f, { lx: 1.4, jx: 1.4, brake: true }); larryCar(S, 1.4, 0.4, f, { expr: f >= s ? "pained" : "shock", still: true }); S.kick(s, 0.12); S.pop("impact", s, 26, { x: 1.9, y: 1.9, z: 0.9, w: 1.1, h: 0.45, text: "STOP!" }); S.say("Seriously?!", s + 6, 26, { x: 0.6, y: 2.1, z: 0.7, w: 1.1, h: 0.36, tail: "right" }); } },
        // 19 · A fund's return counts every dollar from day one.: push into the tower, the cab at the ground floor with one dollar
        { set: "tower", word: [10, "A"], trans: "zoom", light: NIGHT, coc: 5, cam: CAM.fit([0.6, 1.3, 0], { w: 3.6, a0: -14, a1: -2, elev: 4, push: 0.1 }), act: (S, u, f) => { tower({ coin: true }); cabAt(0); H.coin.rotation.y = 0.3 * Math.sin((f - S.a) * 0.1); S.pop("label", W(10, "day"), 40, { x: 0, y: 2.95, z: 0.9, w: 1.4, h: 0.38, text: "DAY ONE", bg: CREAM, col: INK, hold: true }); S.pop("sparks", W(10, "dollar"), 16, { x: 0, y: 1.0, z: 0.5, w: 0.8, h: 0.6 }); } },
        // 20 · Left alone, one dollar became about five.: the cab climbs $1 -> $5, the coin grows
        { set: "tower", word: [11, "Left"], light: NIGHT, steady: true, coc: 2, cam: (u, lf, f) => { const y = FL[4] * E.ss(E.prog(f, W(11, "Left"), W(11, "five.") + 2)); return { p: [2.6, y + 1.5, 7.4], t: [-0.3, y + 1.0, 0], fov: 46 }; }, act: (S, u, f) => { const k = E.ss(E.prog(f, W(11, "Left"), W(11, "five.") + 2)), y = FL[4] * k; tower({ coin: true, cs: 1 + 0.9 * k, trail: y + 0.05 }); cabAt(y); H.coin.rotation.y = 0.3 * Math.sin((f - S.a) * 0.1); for (let i = 1; i < 5; i++) S.sfx("tap", W(11, "Left") + Math.round(i * (W(11, "five.") - W(11, "Left")) / 4)); S.pop("label", W(11, "five."), 30, { x: -0.2, y: y + 2.95, z: 0.9, w: 1.3, h: 0.4, text: "$1 → $5", bg: GREEN, col: CREAM, hold: true }); } },
        // 21 · But most of the money climbed aboard near the top.: the crowd piles in at the top landing
        { set: "tower", word: [12, "But"], light: NIGHT, coc: 4, cam: CAM.fit([1.5, FL[4] + 1.4, 0], { w: 5.0, a0: 14, a1: 6, elev: 4, push: 0.06 }), act: (S, u, f) => { tower(); cabAt(FL[4]); const c = W(12, "climbed"); [["ann", 3.6, -0.3], ["larry", 2.6, 0.2], ["ted", 3.0, -0.5], ["raj", 4.0, 0.3]].forEach(([id, x0, z], i) => { const k = E.ss(E.prog(f, c - 6 + i * 4, c + 18 + i * 4)), x = x0 - (x0 - (-0.7 + i * 0.5)) * k; S.actor(id, { x, y: FL[4] + 0.1, z, expr: i % 2 ? "grin" : "laugh", mode: k > 0 && k < 1 ? "march" : "stand", side: k > 0 && k < 1, flip: true, phase: f * 0.12 + i, prop: k >= 1 || k === 0 ? "hold" : null }); });
          S.pop("label", W(12, "top.") - 2, 30, { x: 1.4, y: FL[4] + 3.1, z: 0.8, w: 2.0, h: 0.42, text: "NEAR THE TOP", bg: RED, col: CREAM, hold: true }); } },
        // 22 · So the average investor's dollar shrank: the cab lurches down with the crowd aboard (music stops)
        { set: "tower", word: [13, "So"], trans: "smash", light: DROP, coc: 4, cam: CAM.fit([0, FL[4] - 0.4, 0], { w: 3.4, a0: -10, a1: -2, elev: 0, push: 0.1 }), act: (S, u, f) => { tower(); const k = E.easeIn(E.prog(f, wDrop + 2, wDrop + 16)), y = FL[4] - 1.6 * k; cabAt(y); riders(S, y, ["shock", "pained", "shock"], ["up", "fists", "up"]); S.kick(wDrop + 16, 0.12); S.pop("arrow", wDrop + 4, 30, { x: 1.55, y: y + 1.4, z: 0.7, w: 0.5, h: 0.9, dir: "down" }); } },
        // 23 · to about thirty cents.: the dollar coin shrinks on an open palm
        { set: "tower", word: [13, "to"], light: DROP, steady: true, coc: 10, cam: CAM.fit([9, 1.85, 4], { w: 1.6, a0: -8, a1: 4, elev: 8, push: 0.14 }), act: (S, u, f) => { tower({ ins: true }); cabAt(0); const k = E.ss(E.prog(f, wThirty - 6, wThirty + 8)); H.big.scale.setScalar(1 - 0.62 * k); H.bigT[0].visible = k < 0.5; H.bigT[1].visible = k >= 0.5; S.pop("puff", wThirty + 2, 14, { x: 9, y: 1.85, z: 4.3, w: 0.7, h: 0.5, sfx: "pop" }); } },
        // 24 · The fund made the climb.: wide tower, a glowing trail up all five floors
        { set: "tower", word: [14, "The"], light: NIGHT, coc: 0, cam: CAM.move({ p: [5.5, 5.2, 15], t: [0.3, 5.4, 0], fov: 50 }, { p: [4.6, 5.6, 14.2], t: [0.3, 5.6, 0], fov: 50 }), act: (S, u, f) => { const k = E.ss(E.prog(f, S.a, W(14, "climb.") + 4)); tower({ trail: 0.05 + FL[4] * k }); cabAt(FL[4]); riders(S, FL[4], ["grin", "smile", "grin"], ["up", "hold", "up"]); S.pop("label", W(14, "climb."), 30, { x: -2.6, y: 6.0, z: 1.2, w: 2.2, h: 0.5, text: "THE CLIMB", bg: GREEN, col: CREAM, hold: true }); } },
        // 25 · Its money mostly took the fall.: the cab plummets and slams down — THUD
        { set: "tower", word: [14, "Its"], light: (u) => K.mixLight(K.backdrop(IND, { hemi: 1.45 }), K.backdrop("#5a1a2a", { hemi: 1.4 }), E.clamp(u * 2)), coc: 3, cam: (u, lf, f) => { const k = E.easeIn(E.prog(f, wFall - 16, wFall)), y = FL[4] - (FL[4] - FL[1]) * k; return { p: [3.6, y + 1.3, 7.0], t: [0, y + 1.0, 0], fov: 46 }; },
          act: (S, u, f) => { tower(); const k = E.easeIn(E.prog(f, wFall - 16, wFall)), y = FL[4] - (FL[4] - FL[1]) * k; cabAt(y); riders(S, y, k > 0 ? ["shock", "shock", "pained"] : ["grin", "grin", "smile"], k > 0 ? ["up", "up", "fists"] : null); if (k > 0 && k < 1) S.fx("speed", { x: 1.4, y: y + 1.0, z: 0.6, w: 0.6, h: 1.0 }); S.kick(wFall, 0.22); S.pop("impact", wFall, 30, { x: 0.2, y: FL[1] + 2.8, z: 0.8, w: 1.4, h: 0.6, text: "THUD!", sfx: "kick" }); S.pop("puff", wFall, 22, { x: 0, y: FL[1] + 0.2, z: 1.0, w: 3.0, h: 0.8, sfx: false }); S.pop("stars", wFall + 4, 22, { x: 0, y: FL[1] + 2.2, z: 0.6, w: 1.8, h: 0.6, sfx: false }); } },
        // 26 · Would you have bought after eighty percent? Yes or no.: calm question shot in the kitchen
        { set: "kitchen", word: [15, "Would"], light: KIT, steady: true, cam: CAM.fit([-0.25, 1.0, -0.6], { w: 2.9, a0: -4, a1: -1, elev: 2, push: 0.03, dy: 0.7 }), act: (S) => { kitchen(); S.actor("larry", { x: -0.25, z: -0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
