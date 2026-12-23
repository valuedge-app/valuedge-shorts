// "The News Was Old" — EntreMed, May 1998 (Huberman & Regev, Journal of Finance 2001; Bioworld, CNN Money, Time, Medical Economics).
// Sunday May 3, 1998: a front-page newspaper special report on two drugs (angiostatin, endostatin) that made tumors vanish in mice.
// EntreMed held the license: Friday close $12.06, Monday open $85, close $51.81; ~23 million shares traded vs ~12 million outstanding;
// the week ended at $33.25, nearly triple. Nothing new: mouse data only, no patient; Nature had published it in November 1997 (stock rose
// to $15.25, then slid back), and the same newspaper had covered it on Nov 27, 1997.
// Invented for illustration: Hank ("you"), the paperboy, the lab tech, the readers, the movie-theatre analogy, every set, paper and sign.
// No researcher or journalist is depicted; no living person, no real masthead or logo.
// Worlds: a sunny 1990s suburban street (frame-0 paper toss); Hank's 1998 kitchen (tiles, toaster, wall calendar, boombox, phone);
// a cold-lit mouse lab; a neon ticker room with the small EntreMed office; a red movie theatre (analogy); a purple spotlight stage with
// the same news box, share columns, a giant front page and a rubber stamp; a wood-panelled newspaper archive.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f9a5a", PAPER = "#f2ede0", PURPLE = "#2a1d4a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.7; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // a newspaper page: date line, big headline (two lines), sub line, columns of grey text and a small mouse picture
  const page = (B, date, h1, h2, sub, w, h) => { const cv = document.createElement("canvas"); cv.width = 768; cv.height = Math.round((768 * h) / w); const c = cv.getContext("2d"), Hh = cv.height;
    c.fillStyle = PAPER; c.fillRect(0, 0, 768, Hh); c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "bold 64px Georgia, serif"; c.fillText("THE DAILY PAPER", 384, Hh * 0.07); c.fillRect(30, Hh * 0.12, 708, 5); c.font = "28px Georgia, serif"; c.fillText(date, 384, Hh * 0.155); c.fillRect(30, Hh * 0.185, 708, 3);
    c.font = "bold 78px Georgia, serif"; c.fillText(h1, 384, Hh * 0.27); c.fillText(h2, 384, Hh * 0.37); c.font = "italic 34px Georgia, serif"; c.fillText(sub, 384, Hh * 0.45);
    c.fillStyle = "#9a948a"; for (let col = 0; col < 3; col++) for (let r = 0; r < 14; r++) if (!(col === 2 && r < 7)) c.fillRect(40 + col * 236, Hh * 0.52 + r * Hh * 0.033, 200 - ((r * 37 + col * 11) % 40), Hh * 0.014);
    c.fillStyle = "#d8d0c0"; c.fillRect(512, Hh * 0.515, 210, Hh * 0.21); c.fillStyle = "#ffffff"; c.beginPath(); c.ellipse(610, Hh * 0.63, 60, 36, 0, 0, 7); c.fill(); c.fillStyle = "#f4a3b8"; c.beginPath(); c.arc(660, Hh * 0.585, 16, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(668, Hh * 0.62, 5, 0, 7); c.fill();
    return tex(B, cv); };
  // a cartoon mouse from balls, facing +x
  const mouse = (B, x, y, z, s) => { const g = B.dyn(B.grp(x, y, z, 0, s)); B.ball(0.16, "#f4f2ee", 0, 0.12, 0, { in: g, sx: 1.4, sy: 0.85 }); B.ball(0.09, "#f4f2ee", 0.2, 0.16, 0, { in: g });
    for (const sz of [-1, 1]) { B.ball(0.05, "#f4a3b8", 0.17, 0.26, sz * 0.06, { in: g }); B.ball(0.015, INK, 0.27, 0.19, sz * 0.035, { in: g }); } B.ball(0.02, "#f4a3b8", 0.29, 0.15, 0, { in: g });
    B.cyl(0.01, 0.01, 0.3, "#f4a3b8", -0.3, 0.08, 0, { in: g, rz: PI / 2.4 }); return g; };
  const paperStack = (B, x, z, n, rot) => { for (let i = 0; i < n; i++) B.box(0.6, 0.03, 0.45, i % 3 ? PAPER : "#e8e0cc", x + ((i * 7) % 5) * 0.012, 0.03 * i, z, { ry: rot + ((i * 13) % 7) * 0.02 }); };

  return {
    cast: {
      hank: { jacket: "#7a3a5a", pants: "#3b3f52", boots: "#f2a6c8", hat: "hair", hair: "#5a3a24", skin: "#f5c9a0", moustache: "#5a3a24", buttons: CREAM },
      boy: { jacket: RED, pants: "#2f4a8a", boots: "#f4f4f4", hat: "cap", cap: "#2f4a8a", skin: "#a8704a", build: "kid" },
      tech: { jacket: "#f4f6fa", pants: "#3a3d46", boots: "#2a2a30", hat: "hair", hair: "#2a1a14", skin: "#c8906a", buttons: "#9ab0c8" },
      r1: { jacket: "#2f8a5a", pants: "#3a3d46", boots: "#3a2418", hat: "hair", hair: "#c8902a", dress: "#3a7ad8", skin: "#f0c8a4" },
      r2: { jacket: "#d08a2a", pants: "#4a3a2a", boots: "#2a1a14", hat: "cap", cap: GREEN, skin: "#8a5a3a" },
      r3: { jacket: "#5a6aa8", pants: "#2a2d36", boots: "#1a1a20", hat: "bowler", skin: "#f5c9a0", moustache: "#8a6a4a", build: "stout" },
    },
    sets: {
      // sunny 1990s suburban street: pastel houses, lawns, a mailbox, a rolled newspaper in flight
      suburb: (B) => {
        B.set.street({ style: ["victorian", "village"], ground: "asphalt", length: 50, seed: 21 });
        for (const [x, z] of [[-3.2, -2], [3.4, -7], [-3.4, -13]]) B.prop.tree({ x, z, kind: "oak", s: 0.8 });
        B.box(0.5, 0.35, 0.3, "#3a6ab5", 2.9, 1.0, 1.2); B.cyl(0.04, 0.04, 1.0, "#5a3a24", 2.9, 0, 1.2);
        H.roll = B.dyn(B.grp(0, 1, 0, 0, 1)); B.cyl(0.07, 0.07, 0.42, PAPER, 0, 0, 0, { in: H.roll, rz: PI / 2 }); B.cyl(0.072, 0.072, 0.05, RED, 0, 0, 0, { in: H.roll, rz: PI / 2 });
        for (let i = 0; i < 4; i++) B.prop.cloud3d({ x: -14 + i * 9, y: 14 + (i % 2) * 2, z: -40 - i * 3, seed: i });
      },
      // Hank's 1998 kitchen: tiles, a table with coffee, the Sunday paper, a toaster, a wall calendar, a boombox and a phone
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 6.4, d: 5, h: 3.0, windows: [-1.6], door: false });
        B.prop.counter({ x: 1.6, z: -2.1, w: 2.8, h: 0.95, col: "#e8e0d0", top: "#c84a3a" }); B.box(0.8, 2.0, 0.7, "#f4f4f0", -2.6, 0, -2.1);
        B.box(0.36, 0.24, 0.22, "#c8ccd4", 0.8, 0.95, -2.1); for (const sx of [-0.06, 0.06]) B.box(0.05, 0.02, 0.16, INK, 0.8 + sx, 1.19, -2.1);
        H.boom = B.dyn(B.grp(1.9, 0.95, -2.15, 0, 1)); B.box(0.7, 0.34, 0.22, "#2a2d36", 0, 0, 0, { in: H.boom }); for (const sx of [-0.22, 0.22]) B.cyl(0.11, 0.11, 0.03, "#5a5e66", sx, 0.17, 0.11, { in: H.boom, rx: PI / 2 }); B.box(0.5, 0.03, 0.03, "#8a8e96", 0, 0.38, 0, { in: H.boom });
        B.plate(0.7, 0.8, fit(B, "MAY 3", CREAM, RED, 0.7, 0.8, 1), 0.2, 1.75, -2.47, { d: 0.02 }); B.plate(0.7, 0.18, fit(B, "SUNDAY · 1998", RED, CREAM, 0.7, 0.18), 0.2, 2.24, -2.46, { d: 0.02 });
        B.prop.table({ x: -0.3, z: -0.6, w: 1.4, d: 0.9, col: "#e8d8b0" }); B.prop.chair({ x: -0.3, z: -1.35 });
        B.cyl(0.06, 0.05, 0.11, "#f4f0e6", 0.15, 0.78, -0.45); B.cyl(0.05, 0.05, 0.01, "#5a3a24", 0.15, 0.885, -0.45);
        H.front = B.plate(0.62, 0.82, page(B, "SUNDAY, MAY 3, 1998", "TUMORS VANISH", "IN MICE", "A special report", 0.62, 0.82), -0.45, 0.8, -0.7, { d: 0.01, rx: -PI / 2 + 0.35 });
        B.prop.phone({ x: -0.95, y: 0.78, z: -0.85 }); B.prop.plant({ x: 2.6, z: -0.2 });
        B.lamp(0, 2.7, 0.2, "#fff2d8", 1.0, 10);
      },
      // cold-lit mouse lab: white benches, glass cages, mice (one with a red tumour), a microscope, a journal
      lab: (B) => {
        B.set.room({ style: "studio", w: 6.4, d: 5, h: 3.0, windows: [-2.0, 2.0], door: false, wall: "tiles:#eef3f6:#d8e4ea" });
        B.box(4.6, 0.9, 0.8, "#f4f6fa", 0, 0, -1.9); B.box(4.7, 0.05, 0.85, "#c8d4dc", 0, 0.9, -1.9);
        for (const x of [-1.4, 0, 1.4]) { B.box(0.9, 0.04, 0.55, "metal:#9aa4ac", x, 0.93, -1.95); B.box(0.9, 0.14, 0.03, "metal:#9aa4ac", x, 0.93, -2.22); }
        H.m1 = mouse(B, -0.05, 0.97, -1.85, 1.5); H.m2 = mouse(B, -1.45, 0.97, -1.9, 1.2); H.m3 = mouse(B, 1.35, 0.97, -1.9, 1.2);
        H.tumor = B.dyn(B.ball(0.1, RED, -0.1, 1.42, -1.82));
        B.cyl(0.16, 0.18, 0.05, "#2a2d36", 2.0, 0.92, -1.8); B.cyl(0.04, 0.04, 0.45, "#2a2d36", 2.0, 0.95, -1.9); B.cyl(0.05, 0.05, 0.25, "#2a2d36", 2.0, 1.3, -1.8, { rx: 0.5 });
        H.journal = B.plate(0.5, 0.66, fit(B, "NATURE · NOV 1997", "#c83a2a", CREAM, 0.5, 0.66, 1), -2.0, 1.25, -2.0, { d: 0.02, rx: -0.2 });
        B.lamp(0, 2.8, 0, "#e8f4ff", 1.2, 10);
      },
      // neon ticker room: a big price screen, a ticker strip, and the small EntreMed office building at the side
      ticker: (B) => {
        B.set.stage({ floor: "#1a2040", back: "#141a34", r: 26 });
        H.scr = B.prop.screen({ x: 0, y: 0, z: -2.0, w: 3.2, h: 2.0, y0: 0.9, frame: "#3a3f5a", bg: "#0e1a26" });
        B.plate(3.4, 0.36, fit(B, "ENMD · ENTREMED · NASDAQ", "#0a0f1a", "#ffd84a", 3.4, 0.36), 0, 3.25, -1.95, { d: 0.05 });
        B.facade({ style: "modern", w: 5, x: -8.5, z: -3, floors: 3, sign: "ENTREMED", lit: true, col: "#6a7aa8" });
        B.box(6, 0.05, 4, "grass", -8.5, 0, -1.2, { cast: false }); B.prop.sign({ text: "ROCKVILLE, MD", x: -6.4, z: 0.2, w: 1.4, h: 0.32, post: true, bg: "#2f6a4a", fg: CREAM });
        H.cert = B.dyn(B.grp(-7.2, 1.7, 0.4, 0, 1)); B.plate(0.9, 0.6, fit(B, "LICENSE", "#f4e6c8", "#5a2a1a", 0.9, 0.6, 1), 0, 0, 0, { in: H.cert, d: 0.02 });
        B.lamp(0, 4, 2, "#a8c0ff", 0.9, 14); B.lamp(-8.5, 4, 2, "#ffe8c0", 0.8, 10);
      },
      // red movie theatre (analogy): a glowing screen, rows of red seats facing camera
      theater: (B) => {
        B.set.room({ style: "home", wall: "carpet:#5a1a2a", floor: "carpet:#3a1420", w: 8, d: 7, h: 4, door: false, trim: false });
        for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = -2.0 + c * 0.8, z = -0.4 - r * 1.0; B.box(0.62, 0.42, 0.55, "#b8303a", x, r * 0.25, z); B.box(0.62, 0.4, 0.12, "#b8303a", x, 0.42 + r * 0.25, z - 0.3); }
        for (let r = 1; r < 3; r++) B.box(6, r * 0.25, 1.0, "carpet:#3a1420", 0, 0, -0.45 - r * 1.0);
        B.lamp(0, 2.2, 2.6, "#ffd8a0", 1.3, 9); B.lamp(0, 3.5, -2, "#8a4a6a", 0.6, 9);
      },
      // purple spotlight stage: the same news box on a pedestal, a spotlight, share columns, a giant front page and a rubber stamp
      spot: (B) => {
        B.set.stage({ floor: "#2a2040", back: PURPLE, r: 24 });
        B.prop.pedestal({ x: 0, z: -0.6, r: 0.5, h: 0.9, col: "#e8e0f0" });
        H.box = B.dyn(B.grp(0, 0.9, -0.6, 0, 1)); B.box(0.7, 0.55, 0.5, "#f4e6c8", 0, 0, 0, { in: H.box }); B.plate(0.62, 0.3, fit(B, "MOUSE NEWS", "#f4e6c8", INK, 0.62, 0.3), 0, 0.3, 0.26, { in: H.box, d: 0.01 });
        H.pool = B.dyn(B.cyl(1.4, 1.4, 0.01, "#fff2b0", 0, 0.012, -0.6, { seg: 32 })); H.spot = B.lamp(0, 4.5, 0.8, "#fff2c8", 2.6, 9);
        H.cols = B.prop.bars3d({ x: 2.6, z: -0.8, vals: [1.0, 0.52], cols: [RED, "#8ab0d8"], h: 2.4, bw: 0.6, gap: 0.3 });
        H.colLab = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(0.8, 0.3, fit(B, "TRADED", CREAM, INK, 0.8, 0.3), 2.15, 0.25, -0.45, { in: H.colLab, d: 0.01 }); B.plate(0.8, 0.3, fit(B, "EXIST", CREAM, INK, 0.8, 0.3), 3.05, 0.25, -0.45, { in: H.colLab, d: 0.01 });
        H.big = B.dyn(B.grp(-2.6, 0, -1.4, 0, 1)); B.plate(2.0, 2.6, page(B, "SUNDAY, MAY 3, 1998", "TUMORS VANISH", "IN MICE", "A special report", 2.0, 2.6), 0, 1.4, 0, { in: H.big, d: 0.03 });
        H.ink = B.dyn(B.plate(1.5, 0.55, fit(B, "OLD NEWS", "#f2ede0", RED, 1.5, 0.55, 1), -2.6, 1.9, -1.35, { d: 0.01 }));
        H.stamp = B.dyn(B.grp(-2.6, 3.2, -1.0, 0, 1)); B.box(1.6, 0.18, 0.5, "#7a3a2a", 0, 0, 0, { in: H.stamp }); B.box(1.6, 0.05, 0.52, RED, 0, -0.04, 0, { in: H.stamp }); B.cyl(0.08, 0.1, 0.5, "#5a3a24", 0, 0.18, 0, { in: H.stamp }); B.ball(0.18, "#5a3a24", 0, 0.75, 0, { in: H.stamp });
        B.lamp(0, 5, 5, "#c8b8ff", 0.5, 20);
      },
      // wood-panelled newspaper archive: book walls, piles of old papers, a reading lamp
      archive: (B) => {
        B.set.room({ style: "library", w: 6.4, d: 5, h: 3.2, door: false });
        for (const [x, z, n, r] of [[-2.2, -1.9, 22, 0.1], [-1.4, -2.0, 30, -0.1], [1.5, -1.9, 26, 0.15], [2.3, -1.8, 18, -0.05], [-2.4, -0.6, 12, 0.3]]) paperStack(B, x, z, n, r);
        B.prop.table({ x: 0, z: -1.0, w: 1.6, d: 0.9 }); B.prop.lamp({ kind: "desk", x: 0.55, y: 0.78, z: -1.25, intensity: 4 });
        B.plate(0.9, 0.2, fit(B, "ARCHIVE · 1997", "#4a2e1c", GOLD, 0.9, 0.2), 0, 2.6, -2.45, { d: 0.02 });
        H.old = B.plate(0.62, 0.82, page(B, "THURSDAY, NOV. 27, 1997", "TESTS ON MICE", "CANCER DRUGS", "Page 28", 0.62, 0.82), -0.2, 0.8, -1.0, { d: 0.01, rx: -PI / 2 + 0.35 });
        B.lamp(0, 2.8, 0.5, "#ffe2b8", 0.8, 10);
      },
    },
    shots: (() => {
      const SPRING = K.light("spring", { hemi: 1.6 }), HOME = K.light("office", { hemi: 1.7 }), COLD = K.light("cold", { hemi: 1.6 }), NEON = K.light("neon", { hemi: 1.5 });
      const CINE = K.light("lamp", { hemi: 1.6 }), DARK = K.backdrop(PURPLE, { hemi: 0.9 }), LIT = K.backdrop(PURPLE, { hemi: 1.6 }), ARCH = K.light("interior", { hemi: 1.7 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      // the paper's flight: from the paperboy (x -1.6, z -7) to Hank's hands (x 0.4, z 0.4)
      const rollAt = (f) => { const k = E.ss(E.prog(f, 0, 72)); return [-1.6 + 2.0 * k, 1.2 + 2.2 * Math.sin(PI * k) + 0.0 * k, -7 + 7.4 * k]; };
      const hookCam = (f) => { const r = rollAt(f), k = E.ss(E.prog(f, 0, 72)); return { p: [1.4, 1.5 + 0.2 * k, 4.6 - 0.6 * k], t: [r[0] * 0.7, 1.4 + (r[1] - 1.4) * 0.6, r[2] * 0.75], fov: 46 }; };
      const tick = (o) => H.scr.draw({ t: o.t ?? 1, label: o.label ?? "", curve: o.curve, ck: o.ck ?? "a", down: !!o.down, bg: "#0e1a26" });
      const flat = (q) => 0.12 + 0.02 * Math.sin(q * 30);
      const jump = (q) => (q < 0.5 ? 0.12 + 0.02 * Math.sin(q * 30) : 0.95);
      const week = (q) => (q < 0.15 ? 0.12 : q < 0.25 ? 0.95 : 0.62 - 0.25 * (q - 0.25) + 0.03 * Math.sin(q * 40));
      const nov = (q) => 0.12 + 0.1 * Math.max(0, Math.sin(Math.min(1, q * 1.6) * PI)) + 0.01 * Math.sin(q * 30);
      const spot = (on, o = {}) => { H.spot.on = on; H.pool.visible = on > 0.5; H.cols.grow(o.cols ?? 0.001); H.colLab.visible = !!o.cols; H.big.visible = !!o.big; H.ink.visible = !!o.ink; H.stamp.visible = !!o.big; H.box.visible = !o.noBox; };
      const lab = (k) => { H.tumor.scale.setScalar(Math.max(0.001, 1 - k)); };
      const wSeven = W(0, "seven"), wOld = W(0, "five-month-old"), wMay = W(1, "May"), wVanish = W(2, "vanish"), wLic = W(3, "license,"), wTwelve = W(3, "twelve"),
        w85 = W(4, "eighty-five."), w23 = W(5, "Twenty-three"), wOnly = W(5, "Only"), wSlip = W(6, "slippers."), w33 = W(7, "thirty-three,"), wExp = W(8, "experiment."), wPat = W(8, "patient."),
        wSkip = W(9, "skipped,"), wHum = W(9, "humming."), wAtt = W(10, "attention"), wNov = W(11, "November."), w15 = W(12, "fifteen"), wBack = W(12, "back."), wCov = W(13, "covered"), wEar = W(13, "earlier."),
        wOldN = W(14, "old."), wNew = W(14, "new.");

      return [
        // 0 · A stock opened seven times higher: frame 0, a sunny suburban Sunday; the paperboy's rolled paper sails through the air to Hank
        { set: "suburb", f: 0, light: SPRING, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { const r = rollAt(f); H.roll.position.set(...r); H.roll.rotation.set(0, 0.4, f * 0.35);
          S.actor("boy", { x: -1.8, z: -7.4, expr: "grin", prop: "point", key: "boy" }); S.actor("hank", { x: 0.6, z: 0.2, expr: f > 60 ? "grin" : "smile", prop: f > 66 ? "hold" : "up", look: -0.3 });
          S.pop("speed", 10, 40, { x: r[0] - 0.4, y: r[1], z: r[2], w: 0.8, h: 0.3, sfx: "whoosh" }); titled(S, hookCam(f), "OLD NEWS, 7X PRICE");
          S.pop("impact", wSeven + 4, 40, { x: -0.6, y: 2.6, z: -1.0, w: 0.9, h: 0.42, text: "7X", hold: true }); } },
        // 1 · on five-month-old news.: close on Hank opening the paper; a puff of dust: 5 MONTHS OLD
        { set: "suburb", word: [0, "on"], light: SPRING, coc: 8, cam: CAM.fit([0.6, 1.45, 0.2], { w: 1.6, a0: -16, a1: -8, elev: 2, push: 0.1 }), act: (S, u, f) => { H.roll.visible = false;
          S.actor("hank", { x: 0.6, z: 0.2, expr: f > wOld ? "shock" : "smile", prop: "paper" }); S.pop("puff", wOld, 22, { x: 0.65, y: 1.4, z: 0.6, w: 0.9, h: 0.6 });
          S.pop("label", wOld + 2, 30, { x: 0.6, y: 2.15, z: 0.5, w: 1.0, h: 0.26, text: "5 MONTHS OLD", bg: RED, col: CREAM, hold: true }); } },
        // 2 · Imagine you're Hank, reading Sunday's paper,: whip into the 1998 kitchen, Hank in his robe at the table
        { set: "kitchen", word: [1, "Imagine"], trans: "whip", dir: 1, light: HOME, coc: 3, cam: CAM.fit([-0.3, 1.3, -1.0], { w: 2.6, a0: 10, a1: 2, elev: 6, push: 0.08 }), act: (S, u, f) => {
          S.actor("hank", { x: -0.3, z: -1.45, expr: "smile", prop: "paper", look: 0 }); S.pop("label", W(1, "Hank,") - 4, 40, { x: -0.3, y: 2.25, z: -1.0, w: 1.1, h: 0.28, text: "YOU: HANK", bg: GOLD, col: INK, hold: true }); } },
        // 3 · May nineteen ninety-eight.: insert on the wall calendar, Hank grins over his coffee
        { set: "kitchen", word: [1, "May"], light: HOME, steady: true, coc: 10, cam: CAM.fit([0.2, 1.9, -2.4], { w: 1.4, a0: -6, a1: 0, elev: 0, push: 0.12 }), act: (S, u, f) => {
          S.pop("label", wMay + 4, 30, { x: 0.2, y: 1.25, z: -2.3, w: 0.9, h: 0.24, text: "MAY 1998", bg: RED, col: CREAM, hold: true }); } },
        // 4 · Front page: the headline close-up — TUMORS VANISH IN MICE
        { set: "kitchen", word: [2, "Front"], light: HOME, steady: true, coc: 11, cam: CAM.fit([-0.45, 0.95, -0.66], { w: 0.75, a0: 0, a1: 0, elev: 55, push: 0.12 }), act: (S, u, f) => {
          S.pop("label", W(2, "page:") - 2, 30, { x: -0.45, y: 1.12, z: -0.95, w: 0.5, h: 0.12, text: "FRONT PAGE", bg: GOLD, col: INK, hold: true }); } },
        // 5 · two drugs made tumors vanish in mice.: dissolve into the cold lab; the mouse's red tumour shrinks to nothing on "vanish"
        { set: "lab", word: [2, "two"], trans: "dissolve", light: COLD, coc: 9, cam: CAM.fit([-0.05, 1.15, -1.85], { w: 1.0, a0: -10, a1: 0, elev: 8, push: 0.12 }), act: (S, u, f) => { lab(E.ss(E.prog(f, wVanish - 4, wVanish + 10)));
          S.pop("sparks", wVanish + 4, 22, { x: -0.08, y: 1.25, z: -1.6, w: 0.5, h: 0.4 }); S.pop("label", W(2, "mice."), 18, { x: 0, y: 1.6, z: -1.6, w: 0.8, h: 0.2, text: "IN MICE", bg: CREAM, col: INK, hold: true }); } },
        // 6 · Friday, EntreMed, the company with the license,: whip to the small EntreMed office at dusk; the license pops up
        { set: "ticker", word: [3, "Friday,"], trans: "whip", dir: -1, light: NEON, coc: 3, cam: CAM.fit([-8.0, 2.4, -1.2], { w: 5.6, a0: 14, a1: 6, elev: 4, push: 0.06 }), act: (S, u, f) => { tick({ t: 1, curve: flat, label: "" });
          H.cert.visible = f > wLic - 4; H.cert.scale.setScalar(E.back(E.prog(f, wLic - 4, wLic + 6))); S.pop("label", W(3, "Friday,"), 34, { x: -8.4, y: 4.6, z: -0.8, w: 1.4, h: 0.32, text: "FRIDAY", bg: GOLD, col: INK, hold: true }); } },
        // 7 · closed at twelve dollars.: the price screen, a flat line: FRI $12
        { set: "ticker", word: [3, "closed"], trans: "whip", dir: 1, light: NEON, coc: 3, cam: CAM.fit([0, 1.9, -2.0], { w: 3.6, a0: -6, a1: 0, elev: 2, push: 0.08 }), act: (S, u, f) => { tick({ t: 1, curve: flat, label: "FRI $12.06" });
          S.pop("label", wTwelve, 30, { x: 0, y: 3.55, z: -1.6, w: 1.3, h: 0.32, text: "$12", bg: CREAM, col: INK, hold: true }); } },
        // 8 · Monday, it opens at eighty-five.: smash — the line rockets; $85!
        { set: "ticker", word: [4, "Monday,"], trans: "smash", light: NEON, coc: 3, cam: CAM.fit([0, 1.9, -2.0], { w: 3.4, a0: 6, a1: 0, elev: -4, push: 0.1 }), act: (S, u, f) => { tick({ t: E.ss(E.prog(f, S.a, w85 + 4)), curve: jump, ck: "j", label: f > w85 - 4 ? "MON OPEN $85" : "MON" });
          S.kick(w85, 0.18); S.pop("impact", w85, 34, { x: 0.2, y: 3.55, z: -1.5, w: 1.2, h: 0.5, text: "$85!", hold: true }); S.pop("arrow", w85 - 6, 26, { x: 1.9, y: 2.0, z: -1.6, w: 0.4, h: 0.8, dir: "up" }); } },
        // 9 · Twenty-three million shares trade.: paper share certificates flood across the screen
        { set: "ticker", word: [5, "Twenty-three"], light: NEON, coc: 5, cam: CAM.fit([0, 1.6, -1.6], { w: 3.4, a0: -12, a1: -4, elev: 6, push: 0.08 }), act: (S, u, f) => { tick({ t: 1, curve: jump, ck: "j", label: "VOLUME: 23 MILLION" });
          for (let i = 0; i < 6; i++) S.pop("paper", w23 + i * 5, 26, { x: -1.4 + i * 0.55, y: 1.4 + (i % 2) * 0.6, z: -1.2, w: 0.5, h: 0.5, sfx: i ? false : "whoosh" });
          S.pop("label", w23 + 6, 40, { x: 0, y: 0.7, z: -1.2, w: 1.7, h: 0.32, text: "23 MILLION TRADED", bg: GOLD, col: INK, hold: true }); } },
        // 10 · Only twelve million exist.: whip to the dark stage — the TRADED column towers over the EXIST column
        { set: "spot", word: [5, "Only"], trans: "whip", dir: -1, light: LIT, coc: 3, cam: CAM.fit([2.6, 1.4, -0.8], { w: 2.6, a0: -10, a1: -2, elev: 4, push: 0.08 }), act: (S, u, f) => { spot(0, { cols: E.back(E.prog(f, S.a, S.a + 14)), noBox: true });
          S.pop("label", W(5, "exist.") - 4, 30, { x: 3.05, y: 1.65, z: -0.5, w: 0.9, h: 0.26, text: "12 MILLION", bg: "#8ab0d8", col: INK, hold: true }); S.pop("label", wOnly, 40, { x: 2.15, y: 2.75, z: -0.5, w: 0.9, h: 0.26, text: "23 MILLION", bg: RED, col: CREAM, hold: true });
          S.pop("exclaim", W(5, "exist."), 20, { x: 3.4, y: 2.2, z: -0.4, w: 0.3, h: 0.45 }); } },
        // 11 · Hank buys some, still in his slippers.: whip to the kitchen — Hank on the phone in his robe and pink slippers; "Buy! Buy!"
        { set: "kitchen", word: [6, "Hank"], trans: "whip", dir: 1, light: HOME, coc: 4, cam: CAM.fit([-0.9, 0.95, -0.4], { w: 2.4, a0: 16, a1: 8, elev: 8, push: 0.08 }), act: (S, u, f) => {
          S.actor("hank", { x: -0.9, z: -0.2, expr: "laugh", prop: "hold", look: 0.2 }); S.say("Buy! Buy!", W(6, "buys") - 4, 34, { x: -0.3, y: 2.05, z: -0.1, w: 0.8, h: 0.38, tail: "left" });
          S.pop("label", wSlip - 2, 22, { x: -0.9, y: 0.25, z: 0.2, w: 0.9, h: 0.22, text: "SLIPPERS!", bg: "#f2a6c8", col: INK, hold: true }); } },
        // 12 · A week later it's still near thirty-three, almost triple.: dissolve back to the screen — a spike that settles high: $33, ~3X
        { set: "ticker", word: [7, "A"], trans: "dissolve", light: NEON, coc: 3, cam: CAM.fit([0, 1.9, -2.0], { w: 3.6, a0: -4, a1: 4, elev: 2, push: 0.06 }), act: (S, u, f) => { tick({ t: E.ss(E.prog(f, S.a, w33)), curve: week, ck: "w", label: f > w33 - 4 ? "1 WEEK LATER: $33.25" : "" });
          S.pop("label", W(7, "week"), 30, { x: -1.0, y: 3.55, z: -1.6, w: 1.3, h: 0.28, text: "1 WEEK LATER", bg: CREAM, col: INK, hold: true }); S.kick(W(7, "triple."), 0.08);
          S.pop("impact", W(7, "triple."), 26, { x: 0.9, y: 3.55, z: -1.5, w: 0.9, h: 0.42, text: "~3X", hold: true }); } },
        // 13 · What was new? No experiment. No patient.: whip to the empty lab at night: a question, X marks
        { set: "lab", word: [8, "What"], trans: "whip", dir: -1, light: COLD, coc: 4, cam: CAM.fit([0.2, 1.3, -1.4], { w: 3.4, a0: 10, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => { lab(1);
          S.actor("tech", { x: 0.9, z: -1.1, expr: "nervous", prop: "shrug", look: -0.3 }); S.pop("question", W(8, "new?") - 2, 30, { x: 0.9, y: 2.25, z: -1.0, w: 0.3, h: 0.45 });
          S.pop("label", wExp - 2, 50, { x: -0.6, y: 2.35, z: -1.3, w: 1.5, h: 0.26, text: "NO NEW EXPERIMENT", bg: RED, col: CREAM, hold: true }); S.pop("label", wPat - 2, 30, { x: -0.6, y: 2.0, z: -1.25, w: 1.2, h: 0.26, text: "NO PATIENT", bg: RED, col: CREAM, hold: true }); } },
        // 14 · You see, it's like a song you skipped,: whip to the kitchen boombox — Hank yawns and hits SKIP
        { set: "kitchen", word: [9, "You"], trans: "whip", dir: 1, light: HOME, coc: 6, cam: CAM.fit([1.55, 1.35, -1.8], { w: 1.8, a0: -14, a1: -6, elev: 4, push: 0.1 }), act: (S, u, f) => {
          S.actor("hank", { x: 1.2, z: -1.5, expr: f > wSkip ? "dazed" : "neutral", prop: "point", look: 0.5 }); S.pop("label", wSkip - 2, 30, { x: 1.9, y: 1.7, z: -2.0, w: 0.7, h: 0.22, text: "SKIP >>", bg: "#2a2d36", col: CREAM, hold: true });
          S.pop("zz", W(9, "song"), 24, { x: 1.5, y: 2.05, z: -1.4, w: 0.4, h: 0.4, sfx: false }); } },
        // 15 · until a movie plays it and everyone's humming.: whip into the red theatre — the whole audience hums along, Hank too
        { set: "theater", word: [9, "until"], trans: "whip", dir: -1, light: CINE, coc: 4, cam: CAM.fit([0, 1.1, -1.4], { w: 3.4, a0: -6, a1: 2, elev: 6, push: 0.06 }), act: (S, u, f) => {
          const hum = f > W(9, "everyone's") - 4; [["r1", -1.2, -0.4, 0], ["hank", 0, -1.4, 0.25], ["r2", 1.2, -0.4, 0], ["r3", 0.8, -2.4, 0.5], ["boy", -0.8, -2.4, 0.5]].forEach(([id, x, z, y], i) =>
            S.actor(id, { x, y, z, mode: "sit", expr: hum ? (i % 2 ? "whistle" : "smile_closed") : "neutral", look: 0, headTilt: hum ? 0.15 * Math.sin(f * 0.25 + i) : 0, key: "t" + i }));
          [0, 1, 2].forEach((i) => S.pop("word", wHum - 8 + i * 4, 26, { x: -1.0 + i, y: 2.4, z: -1.2, w: 0.4, h: 0.4, text: "HMM", col: GOLD, sfx: false })); } },
        // 16 · Prices don't only move when facts change.: push through the glowing screen onto the dark stage — the same box sits in the dark
        { set: "spot", word: [10, "Prices"], trans: "zoom", light: DARK, coc: 3, cam: CAM.fit([0, 1.2, -0.6], { w: 2.6, a0: -8, a1: 0, elev: 4, push: 0.08 }), act: (S, u, f) => { spot(0);
          S.pop("label", W(10, "facts") - 2, 40, { x: 0, y: 2.1, z: -0.4, w: 1.4, h: 0.28, text: "SAME FACTS", bg: CREAM, col: INK, hold: true }); } },
        // 17 · They move when attention shows up.: the spotlight slams on; readers rush in around the box: ATTENTION
        { set: "spot", word: [10, "They"], light: (u) => K.mixLight(DARK, LIT, E.ss(E.prog(u, 0.25, 0.4))), coc: 3, cam: CAM.fit([0, 1.2, -0.3], { w: 3.6, a0: 6, a1: -2, elev: 6, push: 0.06 }), act: (S, u, f) => { const on = f > wAtt - 6 ? 1 : 0; spot(on * 2.6);
          const k = E.ss(E.prog(f, wAtt - 4, wAtt + 18)); [["r1", -1.0, 0.2], ["r2", 1.0, 0.2], ["hank", 0.55, 0.9], ["r3", -0.55, 0.9]].forEach(([id, x, z], i) => S.actor(id, { x: x * (2.6 - 1.6 * k), z, expr: "grin", prop: "paper", mode: k < 1 ? "march" : "stand", phase: f * 0.05, look: -x * 0.4, key: "a" + i }));
          S.sfx("kick", wAtt - 6); S.pop("label", wAtt, 40, { x: 0, y: 2.55, z: -0.4, w: 1.4, h: 0.3, text: "ATTENTION", bg: GOLD, col: INK, hold: true }); } },
        // 18 · The mouse results were in Nature back in November.: whip to the lab in cold November light, the journal on the bench
        { set: "lab", word: [11, "The"], trans: "whip", dir: 1, light: COLD, coc: 8, cam: CAM.fit([-1.4, 1.4, -1.6], { w: 2.4, a0: 10, a1: 4, elev: 4, push: 0.1 }), act: (S, u, f) => { lab(1);
          S.actor("tech", { x: -1.0, z: -1.3, expr: "smile", prop: "hold", look: -0.4 }); S.say("Same mice.", W(11, "results") - 2, 30, { x: -0.6, y: 2.15, z: -1.1, w: 0.7, h: 0.34, tail: "left" });
          S.pop("label", wNov - 2, 30, { x: -1.9, y: 1.85, z: -1.8, w: 0.9, h: 0.24, text: "NOV 1997", bg: GOLD, col: INK, hold: true }); } },
        // 19 · The stock rose to fifteen dollars, then slid back.: the price screen — a small bump to $15 that slides back to $12
        { set: "ticker", word: [12, "The"], trans: "whip", dir: -1, light: NEON, coc: 3, cam: CAM.fit([0, 1.9, -2.0], { w: 3.6, a0: 8, a1: 0, elev: 2, push: 0.06 }), act: (S, u, f) => { tick({ t: E.ss(E.prog(f, S.a, wBack + 4)), curve: nov, ck: "n", label: f > w15 - 2 ? "NOV 1997: $15 → $12" : "NOV 1997" });
          S.pop("arrow", w15, 20, { x: 1.9, y: 2.2, z: -1.6, w: 0.35, h: 0.6, dir: "up" }); S.pop("arrow", wBack - 4, 24, { x: 1.9, y: 2.2, z: -1.6, w: 0.35, h: 0.6, dir: "down" }); } },
        // 20 · And the Times itself had already: whip into the archive — Hank digs through piles of old papers (music stops)
        { set: "archive", word: [13, "And"], trans: "whip", dir: 1, light: ARCH, coc: 4, cam: CAM.fit([-0.4, 1.2, -1.0], { w: 3.0, a0: -10, a1: -2, elev: 6, push: 0.08 }), act: (S, u, f) => {
          S.actor("hank", { x: -0.5, z: -0.4, expr: "nervous", prop: "paper", look: 0.3 }); S.pop("page", W(13, "itself"), 20, { x: -1.4, y: 1.4, z: -1.6, w: 0.5, h: 0.5 }); } },
        // 21 · covered it, five months earlier.: close on the old paper: THURSDAY, NOV. 27, 1997 — TESTS ON MICE
        { set: "archive", word: [13, "covered"], light: ARCH, steady: true, coc: 11, cam: CAM.fit([-0.2, 0.95, -0.96], { w: 0.75, a0: 0, a1: 0, elev: 55, push: 0.12 }), act: (S, u, f) => {
          S.kick(wEar, 0.08); S.pop("label", wEar - 4, 30, { x: -0.2, y: 1.12, z: -1.25, w: 0.55, h: 0.13, text: "5 MONTHS EARLIER", bg: RED, col: CREAM, hold: true }); } },
        // 22 · The news was old.: whip to the stage — the giant front page under the spotlight, the stamp raised
        { set: "spot", word: [14, "The"], trans: "whip", dir: -1, light: LIT, coc: 3, cam: CAM.fit([-2.0, 1.6, -0.9], { w: 3.0, a0: 10, a1: 4, elev: 4, push: 0.08 }), act: (S, u, f) => { spot(2.6, { big: true, noBox: true }); H.stamp.position.y = 3.2 + 0.08 * Math.sin(f * 0.3);
          S.pop("label", wOldN - 2, 24, { x: -1.0, y: 3.2, z: -0.6, w: 0.8, h: 0.26, text: "OLD.", bg: CREAM, col: INK, hold: true }); } },
        // 23 · Only the readers were new.: readers crowd in front of the page; the stamp slams OLD NEWS onto it on "new."
        { set: "spot", word: [14, "Only"], light: LIT, coc: 3, cam: CAM.fit([-2.0, 1.4, -0.4], { w: 3.8, a0: -8, a1: -2, elev: 6, push: 0.06 }), act: (S, u, f) => { const d = E.easeIn(E.prog(f, wNew - 7, wNew)); spot(2.6, { big: true, noBox: true, ink: f >= wNew });
          H.stamp.position.y = 3.2 - 1.3 * d + (f > wNew ? 0.9 * E.ss(E.prog(f, wNew + 4, wNew + 14)) : 0); H.stamp.position.z = -1.0 + 0.0 * d;
          [["r1", -3.2, 0.4], ["r2", -0.9, 0.4], ["r3", -2.6, 1.1], ["boy", -1.5, 1.1]].forEach(([id, x, z], i) => S.actor(id, { x, z, expr: f > wNew ? "shock" : "grin", prop: "paper", look: 0, key: "n" + i }));
          S.kick(wNew, 0.22); S.pop("impact", wNew, 28, { x: -2.6, y: 3.0, z: -0.8, w: 1.1, h: 0.44, text: "STAMP!", sfx: "kick" }); S.pop("label", W(14, "readers"), 30, { x: -1.4, y: 0.4, z: 0.2, w: 1.4, h: 0.26, text: "NEW READERS", bg: GOLD, col: INK, hold: true, x: -1.7, y: 2.45, z: 0.6 }); } },
        // 24 · Would you have bought on Monday? Yes or no.: calm end shot in the kitchen, Hank faces camera in his robe and points up at the card
        { set: "kitchen", word: [15, "Would"], light: HOME, steady: true, cam: CAM.fit([-1.3, 0.95, 0.4], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          S.actor("hank", { x: -1.3, z: 0.3, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
