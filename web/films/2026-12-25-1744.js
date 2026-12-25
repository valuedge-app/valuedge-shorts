// "The Line That Never Wiggled" — Bernie Madoff's too-smooth returns (MARHedge May 2001 via Institutional Investor; SEC OIG report 509;
// SEC complaint and DOJ release of Dec 11, 2008; Wikipedia). MARHedge reported losses of no more than 55 basis points in just four of
// 139 consecutive months. In the first week of December 2008 clients asked for about $7 billion back; on Dec 10, 2008 Madoff told two
// senior employees it was "all just one big lie"; he was arrested Dec 11, 2008.
// Invented for illustration: Smooth Sid ("you"), his dinner guests, the clients' crowd, the bathroom scale, the bouncing-ball stocks,
// the hand-drawn staircase line, every set and sign. Madoff (1938-2021, deceased) appears as a plain cartoon figure; no words are put in
// his mouth. No living person, no real masthead or logo.
// Worlds: a New York tower plaza at dusk with a giant billboard chart (storm light for the crash); a trade-magazine desk with a wall
// chart of 139 monthly bars; the fund's dark-red office at night with a safe; Sid's warm living room (framed statements, a TV chart,
// a dinner table); Sid's tiled bathroom with a dial scale; a navy "drawing stage" (metaphor): bouncing stocks on springs and a glowing
// staircase line drawn by a giant pencil.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#4fd18b", NAVY = "#1d2346", PAPER = "#f4efe2";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.62; const F = () => (c.font = `bold ${Math.round(z)}px Arial, sans-serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // graph paper for the metaphor stage
  const gridTex = (B) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 600; const c = cv.getContext("2d"); c.fillStyle = "#26306a"; c.fillRect(0, 0, 1024, 600);
    c.strokeStyle = "#3a4a8a"; c.lineWidth = 2; for (let x = 0; x <= 1024; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 600); c.stroke(); } for (let y = 0; y <= 600; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(1024, y); c.stroke(); } return tex(B, cv); };
  // a statement page: title, rows of "+1%" lines in green
  const stmtTex = (B, w, h) => { const cv = document.createElement("canvas"); cv.width = 512; cv.height = Math.round((512 * h) / w); const c = cv.getContext("2d"), Hh = cv.height; c.fillStyle = PAPER; c.fillRect(0, 0, 512, Hh);
    c.fillStyle = INK; c.font = "bold 46px Arial"; c.textAlign = "center"; c.fillText("STATEMENT", 256, Hh * 0.12); c.font = "bold 34px Arial";
    for (let r = 0; r < 7; r++) { c.fillStyle = "#9a948a"; c.fillRect(40, Hh * 0.2 + r * Hh * 0.1, 260, Hh * 0.025); c.fillStyle = "#2f9a5a"; c.fillText("+1%", 400, Hh * 0.225 + r * Hh * 0.1); } return tex(B, cv); };
  // a magazine spread: headline + grey columns
  const magTex = (B, w, h) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), Hh = cv.height; c.fillStyle = PAPER; c.fillRect(0, 0, 1024, Hh);
    c.fillStyle = INK; c.font = "bold 80px Georgia, serif"; c.textAlign = "center"; c.fillText("HOW DOES HE DO IT?", 512, Hh * 0.16); c.fillRect(512, Hh * 0.24, 4, Hh * 0.7);
    c.fillStyle = "#9a948a"; for (let col = 0; col < 2; col++) for (let r = 0; r < 12; r++) c.fillRect(60 + col * 500, Hh * 0.28 + r * Hh * 0.055, 400 - ((r * 37) % 70), Hh * 0.02);
    c.fillStyle = "#2f9a5a"; c.beginPath(); c.moveTo(620, Hh * 0.86); for (let i = 0; i <= 12; i++) c.lineTo(620 + i * 28, Hh * 0.86 - i * Hh * 0.04); c.lineWidth = 8; c.strokeStyle = "#2f9a5a"; c.stroke(); return tex(B, cv); };
  // bathroom scale dial (seen from above)
  const dialTex = (B) => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c = cv.getContext("2d"); c.fillStyle = "#f8f4ea"; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill();
    c.strokeStyle = INK; c.lineWidth = 8; c.stroke(); c.fillStyle = INK; c.font = "bold 24px Arial"; c.textAlign = "center"; c.textBaseline = "middle";
    for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; c.fillRect(128 + Math.sin(a) * 104 - 3, 128 - Math.cos(a) * 104 - 8, 6, 16); c.fillText(String(150 + i * 5), 128 + Math.sin(a) * 76, 128 - Math.cos(a) * 76); } return tex(B, cv); };
  const curveStair = (q) => 0.1 + 0.74 * (Math.floor(q * 12) + Math.min(1, ((q * 12) % 1) * 2.5)) / 12;
  const curveCrash = (q) => (q < 0.62 ? curveStair(q / 0.62) * 0.98 : 0.83 - 1.9 * (q - 0.62) + 0.03 * Math.sin(q * 60));
  const taxi = (B, x, z, ry) => { const g = B.dyn(B.grp(x, 0, z, ry, 1)); B.box(2.8, 0.55, 1.4, "#f2c14e", 0, 0.3, 0, { in: g }); B.box(1.6, 0.5, 1.3, "#f2c14e", -0.1, 0.85, 0, { in: g });
    for (const sz of [-0.66, 0.66]) B.box(1.4, 0.36, 0.02, "#9cc4e8", -0.1, 0.92, sz, { in: g }); B.box(0.5, 0.18, 0.3, "#fff6c8", -0.1, 1.35, 0, { in: g });
    for (const sx of [-0.9, 0.9]) for (const sz of [-0.7, 0.7]) B.cyl(0.3, 0.3, 0.2, "#2a2a2e", sx, 0.3 - 0.1, sz, { in: g, rx: PI / 2, seg: 16 }); return g; };

  return {
    cast: {
      madoff: { jacket: "#2a2f3e", pants: "#2a2f3e", boots: "#111114", hat: "hair", hair: "#d6d6d6", skin: "#f0c4a0", buttons: "#c9c9d0" },
      sid: { jacket: "#2f8a8a", pants: "#3a3d46", boots: "#3a2418", hat: "hair", hair: "#6a3a24", skin: "#f2c29a", moustache: "#6a3a24", buttons: GOLD },
      sidrobe: { jacket: "#f4efe2", pants: "#5a7ab8", boots: "#c0353a", hat: "hair", hair: "#6a3a24", skin: "#f2c29a", moustache: "#6a3a24", buttons: "#5a7ab8" },
      g1: { jacket: "#8a3a5a", pants: "#3a3d46", boots: "#2a1a14", hat: "hair", hair: "#2a1a14", dress: "#c25a7a", skin: "#e0a87a" },
      g2: { jacket: "#5a6aa8", pants: "#2a2d36", boots: "#1a1a20", hat: "hair", hair: "#8a8a8a", skin: "#f5c9a0", build: "stout" },
      c3: { jacket: "#c0803a", pants: "#4a3a2a", boots: "#2a1a14", hat: "cap", cap: "#3a5a8a", skin: "#b8805a" },
      c4: { jacket: "#3a6a3a", pants: "#3a3d46", boots: "#3a2418", hat: "hair", hair: "#c8a04a", dress: "#5a8fc2", skin: "#f5d0b0" },
    },
    sets: {
      // New York tower plaza at dusk: a giant billboard chart on legs, taxis, lamp posts, THE FUND entrance on the right
      plaza: (B) => {
        B.set.city({ seed: 5, lit: true });
        H.bill = B.prop.screen({ x: 0, y: 0, z: -10, w: 6, h: 3.6, y0: 2.4, stand: true, frame: "#2a2d36", bg: "#13202b", line: GREEN });
        for (const sx of [-2.6, 2.6]) B.box(0.18, 2.4, 0.18, "#2a2d36", sx, 0, -10.1);
        taxi(B, -4.2, -4.5, 0.2); taxi(B, -6.5, -8, -0.4);
        B.prop.lampPost({ x: -2.8, z: -2.5 }); B.prop.lampPost({ x: 3.4, z: -7 });
        B.box(3.4, 3.2, 0.3, "glass:#6a8aa8:lit", 4.6, 0, -6.2, { ry: -0.5 }); B.box(3.8, 0.5, 0.4, "#2a2d36", 4.6, 3.2, -6.2, { ry: -0.5 });
        B.plate(3.0, 0.42, fit(B, "THE FUND", "#2a2d36", GOLD, 3.0, 0.42), 4.5, 3.45, -5.95, { d: 0.02, ry: -0.5 });
        H.slips = B.dyn(B.grp(0, 0, 0, 0, 1)); for (let i = 0; i < 12; i++) B.plate(0.3, 0.4, PAPER, 2.6 + ((i * 37) % 25) * 0.1, 0.02, -4.4 + ((i * 17) % 11) * 0.12, { in: H.slips, d: 0.01, rx: -PI / 2, ry: i });
      },
      // trade-magazine desk: an open magazine spread under a lamp, a magnifier, a wall chart of 139 monthly bars (four tiny red ones)
      mag: (B) => {
        B.set.room({ style: "office", wall: "plaster:#d8d0bc", floor: "carpet:#5a4a6a", w: 7.2, d: 5, h: 3.2, door: false });
        B.prop.desk({ x: 0, z: -0.9 }); B.prop.lamp({ kind: "desk", x: 0.75, y: 0.78, z: -1.05, intensity: 3 });
        B.plate(1.3, 0.85, magTex(B, 1.3, 0.85), -0.05, 0.83, -0.85, { d: 0.01, rx: -PI / 2 });
        H.glass = B.dyn(B.grp(0.1, 0.9, -0.8, 0, 1)); const lens = new B.THREE.Mesh(new B.THREE.TorusGeometry(0.13, 0.022, 10, 32), new B.THREE.MeshToonMaterial({ color: "#2a2d36" })); lens.rotation.x = -PI / 2; H.glass.add(lens);
        B.cyl(0.02, 0.025, 0.25, "#7a4a2c", 0.2, 0, 0.0, { in: H.glass, rz: PI / 2 });
        B.plate(6.4, 2.0, "#f8f4ea", 0, 1.95, -2.47, { d: 0.02, edge: "#2a2d36" });
        const bars = []; const reds = [23, 58, 97, 121]; for (let i = 0; i < 139; i++) { const red = reds.includes(i), hh = red ? 0.06 : 0.25 + 0.55 * (i / 139) + 0.05 * Math.sin(i * 1.7);
          const x = -3.0 + i * (6.0 / 138); bars.push(B.dyn(B.box(0.03, hh, 0.02, red ? RED : "#2f9a5a", x, red ? 1.18 - hh : 1.2, -2.44))); }
        B.box(6.1, 0.015, 0.03, INK, 0, 1.19, -2.43); H.bars = bars; H.reds = reds.map((i) => bars[i]); H.redX = reds.map((i) => -3.0 + i * (6.0 / 138));
        B.plate(2.6, 0.32, fit(B, "139 MONTHS", INK, CREAM, 2.6, 0.32), 0, 2.72, -2.45, { d: 0.02 });
        B.lamp(0, 2.9, 0.6, "#fff2d8", 0.9, 10);
      },
      // the fund's office at night: dark-red curved panels, night-city windows, a desk with a lamp, a safe in the corner
      office: (B) => {
        B.set.room({ style: "modern", wall: "panel:#7a2e2e", floor: "carpet:#3a2a2a", w: 7, d: 5.2, h: 3.2, windows: [-2.2, 2.2], lit: true, door: false });
        B.prop.desk({ x: 0, z: -1.5 }); B.prop.chair({ x: 0, z: -2.1 }); B.prop.lamp({ kind: "desk", x: 0.6, y: 0.78, z: -1.55, intensity: 4 });
        for (let i = 0; i < 4; i++) B.box(0.42, 0.02, 0.3, PAPER, -0.5, 0.78 + i * 0.02, -1.45, { ry: i * 0.05 });
        B.plate(1.6, 0.34, fit(B, "THE FUND", "#2a1a14", GOLD, 1.6, 0.34), 0, 2.55, -2.56, { d: 0.02 });
        H.safe = B.prop.safe({ x: 2.4, z: -1.9, size: 1.0, col: "#4a5560" }); B.box(0.86, 0.9, 0.05, "#14161a", 2.4, 0.12, -1.42);
        B.lamp(0, 2.8, 0.6, "#ffd8a0", 0.6, 10);
      },
      // Sid's warm living room: armchair, a wall of framed statements, a TV chart, a dinner table
      home: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#c89a5a", floor: "floor:#9a6b42", w: 8, d: 5.4, h: 3.0, windows: [3.0], door: false });
        B.box(1.0, 0.45, 0.9, "#3a6a8a", -1.6, 0, -1.4); B.box(1.0, 0.85, 0.22, "#3a6a8a", -1.6, 0.45, -1.8); for (const sx of [-0.45, 0.45]) B.box(0.16, 0.3, 0.9, "#3a6a8a", -1.6 + sx, 0.45, -1.4);
        const fr = [[-2.6, 1.9], [-2.0, 2.2], [-1.4, 1.85], [-0.8, 2.15], [-2.3, 1.45]]; fr.forEach(([x, y]) => B.plate(0.42, 0.52, stmtTex(B, 0.42, 0.52), x, y, -2.66, { d: 0.03, edge: GOLD }));
        H.newFrame = B.dyn(B.plate(0.42, 0.52, stmtTex(B, 0.42, 0.52), -0.25, 1.7, -2.6, { d: 0.03, edge: GOLD }));
        B.plate(0.5, 0.36, fit(B, "BABY", "#f4d8e8", "#8a3a5a", 0.5, 0.36, 1), -3.25, 2.25, -2.66, { d: 0.03, edge: GOLD });
        H.tv = B.prop.screen({ x: 0.9, y: 0, z: -2.62, w: 1.5, h: 0.9, y0: 1.3, frame: "#1a1a1e", bg: "#13202b", line: GREEN });
        B.prop.table({ x: 2.4, z: -0.4, w: 1.6, d: 0.9, col: "#7a4a2c" }); B.prop.chair({ x: 1.6, z: -0.4, ry: PI / 2 }); B.prop.chair({ x: 3.2, z: -0.4, ry: -PI / 2 });
        for (const x of [1.95, 2.85]) { B.cyl(0.16, 0.16, 0.02, "#f4f4f4", x, 0.76, -0.4); B.ball(0.06, "#c0603a", x, 0.8, -0.4); }
        B.prop.lamp({ kind: "floor", x: -2.5, z: -1.6, intensity: 3 }); B.prop.plant({ x: 3.4, z: -2.2 });
        H.stmt = B.dyn(B.plate(0.3, 0.4, stmtTex(B, 0.3, 0.4), -0.95, 0.72, -0.9, { d: 0.01, rx: -0.5 }));
        B.lamp(0, 2.7, 0.6, "#ffe2b8", 0.9, 10);
      },
      // Sid's tiled bathroom: tub, mirror, a wall calendar, a dial bathroom scale on the floor
      bath: (B) => {
        B.set.room({ style: "home", wall: "tiles:#e8f4f4:#bcdada", floor: "tiles:#f4f4f4:#5a7ab8", w: 6, d: 4.6, h: 2.9, door: false });
        B.box(1.8, 0.6, 0.8, "#f8f8f8", -1.8, 0, -1.8); B.box(1.6, 0.05, 0.6, "#9ad0e8", -1.8, 0.56, -1.8);
        B.plate(0.9, 0.7, "#bcd8e8", 1.4, 1.6, -2.27, { d: 0.03, edge: "#c9c9d0" }); B.box(1.0, 0.8, 0.5, "#f4f4f4", 1.4, 0, -2.0);
        H.cal = B.dyn(B.plate(0.55, 0.7, fit(B, "JAN", "#f8f4ea", RED, 0.55, 0.7, 1), -0.3, 1.8, -2.27, { d: 0.02 }));
        B.box(0.62, 0.1, 0.62, "#e8e8ec", 0, 0, -0.6); B.plate(0.3, 0.3, dialTex(B), 0, 0.105, -0.78, { d: 0.005, rx: -PI / 2 });
        H.needle = B.dyn(B.grp(0, 0.112, -0.78, 0, 1)); B.box(0.012, 0.004, 0.12, RED, 0, 0, -0.06, { in: H.needle });
        B.lamp(0, 2.6, 0.5, "#f4fbff", 1.0, 9);
      },
      // navy drawing stage (metaphor): graph-paper wall, real stocks bouncing on springs, a glowing staircase line, a giant pencil
      stage: (B) => {
        B.set.stage({ floor: "#2a3270", back: NAVY, r: 22 });
        B.plate(16, 9, gridTex(B), 0, 4.2, -6, { d: 0.02 });
        H.balls = []; H.springs = []; for (let i = 0; i < 6; i++) { const x = -2.6 + i * 0.62; B.cyl(0.2, 0.22, 0.06, "#c9c9d0", x, 0, 0.8);
          H.springs.push(B.dyn(B.cyl(0.05, 0.05, 1, "stripes:#c9c9d0:#5a5e66", x, 0.06, 0.8))); H.balls.push(B.dyn(B.ball(0.2, ["#e85a5a", "#f2c14e", "#4fb0e8", "#4fd18b", "#c25ac2", "#f28a3a"][i], x, 0.9, 0.8))); }
        H.steps = []; for (let i = 0; i < 8; i++) { const x0 = -2.6 + i * 0.525, y = 0.5 + i * 0.22, g = B.dyn(B.grp(x0, y, -1.6, 0, 1));
          B.box(0.53, 0.07, 0.07, GREEN, 0.265, 0, 0, { in: g }); B.box(0.07, 0.29, 0.07, GREEN, 0.525, 0, 0, { in: g }); H.steps.push(g); }
        H.pencil = B.dyn(B.grp(1.95, 1.2, -1.45, 0, 1)); B.cyl(0.05, 0.05, 0.85, "#f2c14e", 0, 0, 0, { in: H.pencil, seg: 6 }); B.cone(0.05, 0.14, "#e8c89a", 0, 0.85, 0, { in: H.pencil }); B.cone(0.018, 0.05, INK, 0, 0.94, 0, { in: H.pencil });
        B.cyl(0.05, 0.05, 0.1, "#e88aa0", 0, -0.1, 0, { in: H.pencil });
        B.lamp(0, 5, 4, "#d8e0ff", 0.8, 20); B.lamp(0, 2.6, -0.5, GREEN, 0.5, 6);
      },
    },
    shots: (() => {
      const DUSK = K.light("sunset", { hemi: 1.6 }), STORM = K.light("storm", { hemi: 1.4 }), DESK = K.light("office", { hemi: 1.7 }), NIGHTOFF = K.light("lamp", { hemi: 1.5 });
      const HOME = K.light("interior", { hemi: 1.7 }), HOMEN = K.light("night", { hemi: 1.5 }), BATH = K.light("interior", { hemi: 1.8 }), STAGE = K.backdrop(NAVY, { hemi: 1.6 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const bill = (o) => H.bill.draw({ t: o.t ?? 1, label: o.label ?? "", curve: o.curve ?? curveStair, ck: o.ck ?? "s", line: o.line ?? GREEN });
      const tv = (t) => H.tv.draw({ t, label: "SID'S FUND", curve: curveStair, ck: "s" });
      const plaza = (o = {}) => { H.slips.visible = !!o.slips; };
      const steps = (o = {}) => H.steps.forEach((g, i) => { const d = Math.max(0, (o.fall ?? -1) - i * 0.06), fy = 0.5 + i * 0.22; g.visible = i < (o.n ?? 8);
        if (d > 0) { const k = Math.min(1, d * 2.2); g.position.y = fy - fy * k * k + 0.05 * (1 - k); g.rotation.z = (i % 2 ? 1 : -1) * 0.9 * k; g.position.z = -1.6 + 0.8 * k; } });
      const bounce = (f, amp = 1) => H.balls.forEach((b, i) => { const y = 0.9 + amp * (0.35 * Math.sin(f * (0.11 + i * 0.023) + i * 1.9) + 0.15 * Math.sin(f * 0.31 + i)); b.position.y = y; H.springs[i].scale.y = Math.max(0.1, y - 0.25); });
      const pencil = (f, draw) => { H.pencil.rotation.z = 0.37 + (draw ? 0.06 * Math.sin(f * 0.5) : 0); };
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 90)); return { p: [0.3 - 0.3 * k, 1.7 + 0.9 * k, 9 - 6.5 * k], t: [0, 3.6 + 0.6 * k, -10], fov: 50 }; };
      const wNY = W(1, "New"), wOne = W(1, "one."), wMag = W(1, "magazine"), wBer = W(1, "Bernie"), wFund = W(1, "fund."),
        wJust = W(2, "Just"), wFour = W(2, "four"), wHun = W(2, "hundred"), wTiny = W(2, "tiny."), wImag = W(3, "Imagine"), wSmooth = W(3, "Smooth"), wWatch = W(3, "watching"), wStair = W(3, "staircase."),
        wFrames = W(4, "frames"), wBaby = W(4, "baby"), wPhotos = W(4, "photos."), wPerf = W(5, "perfect"), wScar = W(5, "scariest"), wHere = W(5, "here?"),
        wScale = W(6, "scale"), wWob = W(6, "wobbles."), wUp = W(6, "Up"), wDown = W(6, "down"), wSame = W(7, "same"), wAll = W(7, "all"), wBroke = W(7, "broken."),
        wReal = W(8, "Real"), wWig = W(8, "wiggle,"), wNews = W(8, "news"), wAround = W(8, "around."), wOnly = W(9, "only"), wClimbs = W(9, "climbs"), wAny = W(9, "anything."), wSome = W(9, "Someone"), wDraw = W(9, "drawing"),
        wCrash = W(10, "crashed,"), wClients = W(10, "clients"), wSeven = W(10, "seven"), wBack = W(10, "back."), wMoney = W(11, "money"), wThere = W(11, "there."), wMad = W(11, "Madoff"), wBig = W(11, "one"), wLie = W(11, "lie."),
        wNever = W(12, "never"), wHap = W(12, "happened.");

      return [
        // 0 · The safest-looking fund in America had one flaw: frame 0, the camera rushes across a dusk plaza to a giant billboard; a green line climbs like stairs
        { set: "plaza", f: 0, light: DUSK, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { plaza(); bill({ t: 0.15 + 0.85 * E.ss(E.prog(f, 0, 90)), label: "THE FUND" });
          titled(S, hookCam(f), "IT ALMOST NEVER LOST"); S.pop("arrow", W(0, "safest-looking"), 26, { x: 2.0, y: 5.4, z: -9.6, w: 0.5, h: 0.8, dir: "up" }); } },
        // 1 · it almost never lost.: low angle — Sid in the plaza grins and points up at the billboard behind him
        { set: "plaza", word: [0, "it"], lead: 4, light: DUSK, coc: 4, cam: CAM.still([0.4, 1.0, 1.6], [0, 2.4, -6], 50), act: (S, u, f) => { plaza(); bill({ t: 1, label: "THE FUND" });
          S.actor("sid", { x: -0.3, z: -2.2, expr: "grin", prop: "up", look: 0 }); S.pop("label", W(0, "lost.") - 2, 30, { x: 0.2, y: 2.4, z: -1.0, w: 1.4, h: 0.3, text: "ALMOST NEVER LOST", bg: GREEN, col: INK, hold: true }); } },
        // 2 · New York, two thousand one.: whip to a wide of the plaza at dusk, taxis and towers: NEW YORK · 2001
        { set: "plaza", word: [1, "New"], trans: "whip", dir: 1, light: DUSK, coc: 0, cam: CAM.fit([-1.5, 3.0, -6], { w: 10, a0: -24, a1: -12, elev: 6, push: 0.05 }), act: (S, u, f) => { plaza(); bill({ t: 1, label: "THE FUND" });
          S.pop("label", wNY + 2, 44, { x: -1.5, y: 4.6, z: -2.5, w: 4.6, h: 0.95, text: "NEW YORK · 2001", bg: GOLD, col: INK, hold: true }); } },
        // 3 · A magazine studies: dissolve to a magazine desk — a magnifier slides across the spread HOW DOES HE DO IT?
        { set: "mag", word: [1, "A"], trans: "dissolve", light: DESK, coc: 8, cam: CAM.keys([[0, { p: [0.05, 2.5, -0.05], t: [0, 0.8, -0.9], fov: 44 }], [1, { p: [0.0, 2.3, -0.2], t: [0, 0.8, -0.9], fov: 44 }]]), act: (S, u, f) => {
          H.glass.position.x = -0.4 + 0.7 * E.ss(u); S.pop("label", wMag - 2, 30, { x: 0, y: 1.0, z: -0.5, w: 0.55, h: 0.12, text: "TRADE MAGAZINE", bg: GOLD, col: INK, hold: true }); } },
        // 4 · Bernie Madoff's fund.: cut to the fund's office at night — Madoff at his desk under the lamp: BERNIE MADOFF
        { set: "office", word: [1, "Bernie"], light: NIGHTOFF, coc: 4, cam: CAM.fit([0, 1.35, -1.8], { w: 2.3, a0: -10, a1: -4, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("madoff", { x: 0, y: 0.25, z: -2.1, mode: "sit", expr: "neutral", prop: "paper", look: 0 });
          S.pop("label", wBer - 2, 40, { x: 0, y: 1.95, z: -1.4, w: 1.2, h: 0.26, text: "BERNIE MADOFF", bg: GOLD, col: INK, hold: true }); } },
        // 5 · Just four losing months in a hundred thirty-nine,: whip to the wall chart — 139 green bars; four tiny red ones blink
        { set: "mag", word: [2, "Just"], trans: "whip", dir: -1, light: DESK, coc: 2, cam: CAM.fit([0, 1.8, -2.4], { w: 5.6, a0: 0, a1: 0, elev: 2, push: 0.04 }), act: (S, u, f) => {
          H.reds.forEach((b, i) => { const on = f > wFour + i * 4; b.scale.set(on ? 2.2 + 0.6 * Math.sin(f * 0.5) : 1, 1, 1); });
          H.redX.forEach((x, i) => S.pop("ring", wFour + i * 4, 22, { x, y: 1.15, z: -2.3, w: 0.3, h: 0.3, sfx: i ? false : undefined }));
          S.pop("label", wFour - 2, 60, { x: -1.4, y: 2.45, z: -1.8, w: 2.8, h: 0.5, text: "4 LOSING MONTHS", bg: RED, col: CREAM, hold: true });
          S.pop("label", wHun - 2, 40, { x: 1.8, y: 2.45, z: -1.8, w: 1.8, h: 0.5, text: "OF 139", bg: GOLD, col: INK, hold: true }); } },
        // 6 · each tiny.: insert — the magnifier over one red bar that barely dips below the line: TINY
        { set: "mag", word: [2, "each"], light: DESK, coc: 10, cam: CAM.fit([-0.478, 1.2, -2.4], { w: 0.8, a0: 0, a1: 0, elev: 2, push: 0.15 }), act: (S, u, f) => { H.reds[1].scale.set(2.2, 1, 1);
          S.pop("label", wTiny - 4, 26, { x: -0.478, y: 1.42, z: -2.3, w: 0.36, h: 0.1, text: "TINY", bg: GOLD, col: INK, hold: true }); } },
        // 7 · Imagine you're Smooth Sid,: whip to Sid's living room — Sid in his armchair beaming at a statement: YOU: SMOOTH SID
        { set: "home", word: [3, "Imagine"], trans: "whip", dir: 1, light: HOME, coc: 5, cam: CAM.fit([-1.5, 1.2, -1.3], { w: 2.4, a0: 14, a1: 6, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("sid", { x: -1.6, y: 0.2, z: -1.55, mode: "sit", expr: "smile", prop: "paper", look: 0 });
          S.pop("label", wSmooth - 2, 44, { x: -1.6, y: 2.15, z: -1.1, w: 1.3, h: 0.28, text: "YOU: SMOOTH SID", bg: GOLD, col: INK, hold: true }); } },
        // 8 · watching your statement climb like a staircase.: the TV chart draws a perfect staircase; Sid points at it, delighted
        { set: "home", word: [3, "watching"], light: HOME, coc: 4, cam: CAM.fit([0.5, 1.5, -2.0], { w: 2.6, a0: -12, a1: -4, elev: 2, push: 0.08 }), act: (S, u, f) => { tv(0.2 + 0.8 * E.ss(E.prog(f, wWatch, wStair)));
          S.actor("sid", { x: -0.2, z: -1.6, expr: "grin", prop: "point", look: 0.5 }); S.pop("arrow", wStair - 2, 24, { x: 1.5, y: 2.45, z: -2.4, w: 0.25, h: 0.4, dir: "up" }); } },
        // 9 · Sid frames his statements: he hangs one more gold frame on his wall of statements; a heart pops
        { set: "home", word: [4, "Sid"], trans: "whip", dir: -1, light: HOME, coc: 4, cam: CAM.fit([-0.55, 1.6, -2.1], { w: 2.9, a0: 10, a1: 4, elev: 2, push: 0.08 }), act: (S, u, f) => { tv(1);
          H.newFrame.position.y = 1.55 + 0.15 * E.ss(E.prog(f, S.a, wFrames + 8)); S.actor("sid", { x: 0.15, z: -1.9, expr: "laugh", prop: "up", look: -0.4 });
          S.pop("heart", wFrames + 4, 26, { x: -0.25, y: 2.25, z: -2.3, w: 0.35, h: 0.35 }); } },
        // 10 · like baby photos.: at the dinner table the guests roll their eyes: "Not the statements again!"
        { set: "home", word: [4, "baby"], light: HOME, coc: 4, cam: CAM.fit([2.4, 1.2, -0.4], { w: 2.6, a0: -14, a1: -8, elev: 6, push: 0.08 }), act: (S, u, f) => {
          S.actor("g1", { x: 1.6, y: 0.25, z: -0.4, mode: "sit", expr: "dazed", look: 0.3, key: "a" }); S.actor("g2", { x: 3.2, y: 0.25, z: -0.4, mode: "sit", expr: "nervous", look: -0.3, key: "b" });
          S.say("Not the statements again!", wBaby - 4, 30, { x: 2.4, y: 2.15, z: -0.2, w: 1.1, h: 0.4, tail: "left" }); } },
        // 11 · So why is that perfect record: dissolve to the same room at night — Sid alone under the lamp, staring at the statement
        { set: "home", word: [5, "So"], trans: "dissolve", light: HOMEN, coc: 5, cam: CAM.fit([-1.5, 1.2, -1.3], { w: 2.0, a0: -8, a1: -2, elev: 4, push: 0.1 }), act: (S, u, f) => { tv(1);
          S.actor("sid", { x: -1.6, y: 0.2, z: -1.55, mode: "sit", expr: "nervous", prop: "paper", look: 0 }); S.pop("question", wPerf - 2, 26, { x: -1.15, y: 1.95, z: -1.3, w: 0.25, h: 0.4 }); } },
        // 12 · the scariest thing here?: insert — the statement in the lamplight, all +1%, a red glow and a thump
        { set: "home", word: [5, "scariest"], light: (u) => K.mixLight(HOMEN, K.light("danger"), 0.6 * u), coc: 11, cam: CAM.fit([-0.95, 0.72, -0.9], { w: 0.6, a0: 4, a1: 0, elev: 20, push: 0.12 }), act: (S, u, f) => {
          S.kick(wScar + 2, 0.08); S.pop("exclaim", wHere - 4, 22, { x: -0.75, y: 0.98, z: -0.8, w: 0.12, h: 0.2 }); } },
        // 13 · You see, your bathroom scale wobbles.: whip to Sid's bathroom in a robe, stepping onto the dial scale
        { set: "bath", word: [6, "You"], trans: "whip", dir: 1, light: BATH, coc: 4, cam: CAM.fit([0, 1.2, -0.7], { w: 2.4, a0: 12, a1: 4, elev: 6, push: 0.08 }), act: (S, u, f) => {
          H.needle.rotation.y = -0.4 * Math.sin(f * 0.25); S.actor("sidrobe", { x: 0, y: f > wScale ? 0.1 : 0, z: f > wScale ? -0.62 : 0.1, expr: "smile", look: 0, mode: f < wScale ? "stroll" : "stand", phase: f * 0.05 });
          S.pop("label", wScale - 2, 34, { x: 0, y: 2.2, z: -0.4, w: 1.2, h: 0.26, text: "BATHROOM SCALE", bg: GOLD, col: INK, hold: true }); } },
        // 14 · Up a pound, down a pound.: insert from above — the needle swings up, then down, arrows follow it
        { set: "bath", word: [6, "Up"], light: BATH, coc: 10, steady: true, cam: CAM.still([0, 0.75, -0.42], [0, 0.1, -0.8], 40), act: (S, u, f) => {
          H.needle.rotation.y = f < wDown ? -0.35 * E.ss(E.prog(f, wUp - 2, wUp + 8)) : -0.35 + 0.7 * E.ss(E.prog(f, wDown - 2, wDown + 8));
          S.pop("arrow", wUp, 22, { x: 0.18, y: 0.3, z: -0.78, w: 0.06, h: 0.1, dir: "up" }); S.pop("arrow", wDown, 22, { x: -0.18, y: 0.3, z: -0.78, w: 0.06, h: 0.1, dir: "down" }); } },
        // 15 · If it showed the same number all year,: the needle frozen dead still while the calendar flips through the months
        { set: "bath", word: [7, "If"], light: BATH, coc: 5, cam: CAM.fit([-0.15, 1.2, -1.3], { w: 1.7, a0: -6, a1: 0, elev: 12, push: 0.06 }), act: (S, u, f) => { H.needle.rotation.y = 0;
          for (let i = 0; i < 5; i++) S.pop("page", wAll - 8 + i * 5, 18, { x: -0.3, y: 1.8, z: -2.1, w: 0.4, h: 0.45, sfx: i ? false : "whoosh" });
          S.pop("label", wSame - 2, 46, { x: 0.2, y: 0.6, z: -0.6, w: 0.6, h: 0.16, text: "SAME", bg: CREAM, col: INK, hold: true }); } },
        // 16 · you'd know it was broken.: Sid taps the scale with his toe — ZAP, sparks, a spring pops: BROKEN
        { set: "bath", word: [7, "you'd"], trans: "whip", dir: -1, light: BATH, coc: 4, cam: CAM.fit([0, 1.0, -0.6], { w: 2.0, a0: -10, a1: -4, elev: 8, push: 0.08 }), act: (S, u, f) => { H.needle.rotation.y = 0;
          S.actor("sidrobe", { x: 0.45, z: -0.2, expr: f > wBroke ? "shock" : "stern", look: -0.3 }); S.kick(wBroke, 0.12);
          S.pop("zap", wBroke - 2, 22, { x: 0, y: 0.35, z: -0.6, w: 0.5, h: 0.5 }); S.pop("label", wBroke, 30, { x: 0, y: 2.1, z: -0.4, w: 1.0, h: 0.3, text: "BROKEN", bg: RED, col: CREAM, hold: true }); } },
        // 17 · Real stocks wiggle,: push through into the navy drawing stage — six real stocks bob on springs, every one a different rhythm
        { set: "stage", word: [8, "Real"], trans: "zoom", light: STAGE, coc: 2, cam: CAM.fit([-1.05, 0.9, 0.8], { w: 3.6, a0: -12, a1: -4, elev: 6, push: 0.08 }), act: (S, u, f) => { bounce(f); steps({ n: 0 }); H.pencil.visible = false;
          S.pop("label", wReal - 2, 40, { x: -1.05, y: 2.0, z: 0.9, w: 1.4, h: 0.3, text: "REAL STOCKS", bg: GOLD, col: INK, hold: true }); S.pop("word", wWig, 26, { x: -1.05, y: 1.65, z: 1.0, w: 0.8, h: 0.3, text: "WIGGLE!", col: GOLD }); } },
        // 18 · because real news pushes them around.: newspapers fly in and knock the balls up and down
        { set: "stage", word: [8, "news"], light: STAGE, coc: 3, cam: CAM.fit([-1.05, 0.95, 0.8], { w: 2.8, a0: 8, a1: 2, elev: 6, push: 0.08 }), act: (S, u, f) => { bounce(f, 1.6); steps({ n: 0 }); H.pencil.visible = false;
          for (let i = 0; i < 3; i++) S.pop("paper", wNews + i * 6, 22, { x: -2.2 + i * 1.1, y: 1.6, z: 1.0, w: 0.4, h: 0.4, sfx: i ? false : "whoosh" }); S.pop("label", wNews - 2, 36, { x: -1.05, y: 2.0, z: 0.9, w: 0.9, h: 0.28, text: "NEWS", bg: CREAM, col: INK, hold: true }); } },
        // 19 · A line that only climbs isn't measuring anything.: whip along the glowing staircase line, perfectly even, step after step
        { set: "stage", word: [9, "A"], trans: "whip", dir: 1, light: STAGE, coc: 2, cam: CAM.fit([-0.6, 1.3, -1.6], { w: 4.6, a0: -14, a1: -4, elev: 4, push: 0.06 }), act: (S, u, f) => { bounce(f, 0.4); H.pencil.visible = false;
          steps({ n: Math.min(8, 1 + Math.floor(E.prog(f, S.a, wAny) * 8)) }); S.pop("label", wOnly - 2, 44, { x: -0.6, y: 2.75, z: -1.4, w: 1.6, h: 0.32, text: "ONLY CLIMBS", bg: GREEN, col: INK, hold: true }); } },
        // 20 · Someone is drawing it.: pull right — Madoff stands at the top end with a giant pencil, drawing the next step
        { set: "stage", word: [9, "Someone"], light: STAGE, coc: 3, cam: CAM.fit([1.5, 1.5, -1.4], { w: 2.6, a0: 12, a1: 6, elev: 4, push: 0.08 }), act: (S, u, f) => { bounce(f, 0.4); steps({}); pencil(f, true);
          S.actor("madoff", { x: 2.25, z: -1.3, expr: "neutral", prop: "point", look: -0.4 }); S.pop("label", wDraw - 2, 34, { x: 1.4, y: 2.75, z: -1.2, w: 1.1, h: 0.28, text: "DRAWN", bg: GOLD, col: INK, hold: true }); } },
        // 21 · Then the market crashed,: smash to the plaza in storm light — the billboard line rockets then plunges: CRASH!
        { set: "plaza", word: [10, "Then"], trans: "smash", light: STORM, coc: 0, cam: CAM.fit([0, 4.2, -10], { w: 7.4, a0: -6, a1: 0, elev: 4, push: 0.06 }), act: (S, u, f) => { plaza({ slips: true });
          H.bill.draw({ t: 0.55 + 0.45 * E.ss(E.prog(f, S.a, wCrash + 8)), label: "MARKET", curve: curveCrash, ck: "c", line: RED });
          S.kick(wCrash, 0.2); S.pop("impact", wCrash, 30, { x: 0, y: 6.6, z: -9.5, w: 2.6, h: 1.1, text: "CRASH!" }); } },
        // 22 · and clients asked for about seven billion dollars back.: whip to the crowd at THE FUND's glass door waving statements: $7 BILLION
        { set: "plaza", word: [10, "clients"], trans: "whip", dir: -1, light: STORM, coc: 3, cam: CAM.fit([3.6, 1.4, -4.4], { w: 4.2, a0: -24, a1: -16, elev: 4, push: 0.06 }), act: (S, u, f) => { plaza({ slips: true }); bill({ t: 1, curve: curveCrash, ck: "c", line: RED, label: "MARKET" });
          [["g1", 2.4, -4.6], ["g2", 3.4, -4.2], ["c3", 4.4, -4.6], ["c4", 5.2, -4.0]].forEach(([id, x, z], i) => S.actor(id, { x, z, expr: i % 2 ? "stern" : "shock", prop: i % 2 ? "fists" : "paper", look: 0.2, key: "q" + i }));
          S.say("We want it back!", wClients + 6, 34, { x: 2.9, y: 2.35, z: -3.9, w: 1.0, h: 0.38, tail: "left" });
          S.pop("label", wSeven - 2, 44, { x: 4.3, y: 2.7, z: -3.8, w: 1.6, h: 0.36, text: "$7 BILLION", bg: RED, col: CREAM, hold: true }); } },
        // 23 · The money wasn't there.: whip into the dark office — the safe door swings open on nothing; a puff of dust: EMPTY
        { set: "office", word: [11, "The"], trans: "whip", dir: 1, light: NIGHTOFF, coc: 5, cam: CAM.fit([2.4, 0.8, -1.4], { w: 1.8, a0: -14, a1: -6, elev: 6, push: 0.1 }), act: (S, u, f) => {
          H.safe.door.rotation.y = -1.7 * E.back(E.prog(f, wMoney - 4, wMoney + 10)); S.pop("smoke", wMoney + 6, 26, { x: 2.4, y: 0.7, z: -1.2, w: 0.6, h: 0.6, col: "#8a8a90" });
          S.pop("label", wThere - 2, 30, { x: 2.4, y: 1.55, z: -1.2, w: 0.9, h: 0.26, text: "EMPTY", bg: RED, col: CREAM, hold: true }); } },
        // 24 · Madoff called it one big lie.: Madoff at his desk, head down under the lamp: ONE BIG LIE
        { set: "office", word: [11, "Madoff"], light: NIGHTOFF, coc: 5, cam: CAM.fit([0, 1.3, -1.9], { w: 2.0, a0: 8, a1: 2, elev: 6, push: 0.1 }), act: (S, u, f) => { H.safe.door.rotation.y = -1.7;
          S.actor("madoff", { x: 0, y: 0.25, z: -2.1, mode: "sit", expr: "pained", look: 0, headTilt: 0.15 });
          S.pop("label", wBig - 2, 40, { x: 0, y: 1.95, z: -1.4, w: 1.2, h: 0.28, text: "ONE BIG LIE", bg: RED, col: CREAM, hold: true }); } },
        // 25 · The only investment with no bad months is one that: whip to the stage — the glowing staircase stands alone, the pencil on the floor, the line trembles
        { set: "stage", word: [12, "The"], trans: "whip", dir: -1, light: STAGE, coc: 2, cam: CAM.fit([-0.4, 1.2, -1.4], { w: 4.8, a0: 10, a1: 2, elev: 6, push: 0.06 }), act: (S, u, f) => { bounce(f, 0.6); steps({});
          H.steps.forEach((g, i) => { g.position.x = -2.6 + i * 0.525 + 0.02 * Math.sin(f * 1.3 + i) * E.prog(f, S.a, wNever); }); H.pencil.position.set(1.4, 0.06, -0.9); H.pencil.rotation.z = PI / 2; } },
        // 26 · never happened.: smash — the whole staircase crumbles to the floor on "happened": POOF!
        { set: "stage", word: [12, "never"], lead: 4, trans: "smash", light: STAGE, coc: 0, cam: CAM.fit([-0.6, 1.0, -1.2], { w: 5.2, a0: 0, a1: 0, elev: 10, push: 0.03 }), act: (S, u, f) => { bounce(f, 0.6);
          steps({ fall: Math.max(-1, (f - (wHap - 2)) / 30) }); H.pencil.position.set(1.4, 0.06, -0.9); H.pencil.rotation.z = PI / 2;
          S.kick(wHap + 4, 0.26); S.pop("puff", wHap + 4, 26, { x: -0.6, y: 0.4, z: -1.0, w: 3.6, h: 1.0 }); S.pop("impact", wHap + 4, 34, { x: -0.6, y: 2.2, z: 0.2, w: 2.6, h: 1.2, text: "POOF!", sfx: "kick" }); } },
        // 27 · Would you have trusted that smooth line? Yes or no.: calm end shot in Sid's living room, Sid faces camera and points up at the card
        { set: "home", word: [13, "Would"], light: HOME, steady: true, cam: CAM.fit([-0.6, 0.95, -1.4], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => { tv(1);
          S.actor("sid", { x: -0.6, z: -1.3, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
