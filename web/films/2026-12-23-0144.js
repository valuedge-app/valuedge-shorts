// "Four Letters on the Door" — dot-com name changes. Cooper, Dimitrov & Rau, "A Rose.com by Any Other Name" (Journal of Finance 2001):
// firms that changed to Internet-related dot-com names had abnormal returns of about 74% over the ten days around the announcement,
// whatever their real Internet involvement. Cooper, Khorana, Osobov, Patel & Rau (Journal of Corporate Finance 2005): after the mid-2000 crash,
// firms that removed dot-com from their names rose too. No researcher (living) is shown: the counting is a giant ledger and a magnifier.
// Invented for illustration: Clicky Carl ("you"), the Old Mill Pickle Co., its workers, the sign painter, the bakery and every set and sign.
// Worlds: a brick pickle factory with a painted door sign; Carl's late-90s den with a beige computer; the pickle office (same desks, same coffee);
// a pink street bakery with HOMEMADE on the window (analogy); a violet metaphor stage (bars, ledger, hourglass, giant scale, a .COM price tag, a bubble).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f8a4a", PICK = "#3f6a2a", VIO = "#3a2a6a", PINK = "#f4b6c8";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.74; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  const page = (B, w, h, bg, lines, ticks) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (ticks) { c.strokeStyle = "#3a6ab0"; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const y = H0 * 0.3 + i * H0 * 0.075; c.beginPath(); c.moveTo(60, y); c.lineTo(964, y); c.stroke(); c.fillStyle = "#8a8078"; c.fillRect(90, y - H0 * 0.04, 420 + (i % 3) * 90, H0 * 0.02); c.fillStyle = GREEN; c.font = `bold ${Math.round(H0 * 0.05)}px Georgia, serif`; c.fillText("✓ +", 760, y - H0 * 0.02); } }
    c.textAlign = "center"; c.textBaseline = "middle"; for (const [t, s, col, y] of lines) { let z = 1024 * s; c.font = `bold ${Math.round(z)}px Georgia, serif`; const m = c.measureText(t).width; if (m > 940) { z *= 940 / m; c.font = `bold ${Math.round(z)}px Georgia, serif`; } c.fillStyle = col; c.fillText(t, 512, H0 * y); }
    return tex(B, cv); };
  const LET = [".", "C", "O", "M"], LX = (i) => 1.72 + i * 0.42, LY = 3.35;

  return {
    cast: {
      carl: { jacket: "#2f9a8a", pants: "#c8a878", boots: "#5a3a24", hat: "hair", hair: "#3a2214", skin: "#f2c8a4", buttons: "#f4f0e4" },
      sal: { jacket: "#f0ece0", pants: "#f0ece0", boots: "#3a2a1a", hat: "cap", cap: RED, skin: "#c98a5c", moustache: "#2a1a14", build: "stout" },
      bea: { jacket: "#a85a9a", dress: "#a85a9a", pants: "#4a2a40", boots: "#3a1a2a", hat: "hair", hair: "#c8c0b8", skin: "#f4d0b0" },
      otto: { jacket: "#6a7a4a", pants: "#3a3e30", boots: "#2a1a14", hat: "hair", hair: "#8a5a2a", skin: "#e8b48c", moustache: "#8a5a2a" },
      ann: { jacket: "#e07a3a", dress: "#e07a3a", pants: "#4a2a20", boots: "#5a2a1a", hat: "hair", hair: "#2a1a14", skin: "#c98a5c" },
      raj: { jacket: "#3a5ab0", pants: "#2a3a4a", boots: "#1a1a20", hat: "cap", cap: GOLD, skin: "#a8704a" },
      ted: { jacket: "#5a6070", pants: "#3a3e48", boots: "#1a1a20", hat: "bowler", skin: "#f2c8a8", moustache: "#d8d4cc", build: "stout" },
    },
    sets: {
      // the Old Mill Pickle Co.: a brick factory front, a wooden door, a green sign, a ladder and four gold letters .COM
      factory: (B) => {
        B.ground("grass", 200, 200); B.box(40, 0.05, 5, "concrete:#c8c4bc", 0, 0, -1.2, { cast: false });
        B.box(10, 5.2, 4, "brick:#a5503a", 0, 0, -5); B.box(10.4, 0.3, 4.4, "#5a2a22", 0, 5.2, -5);
        for (const x of [-3.6, 3.8]) { B.cyl(0.4, 0.5, 3.2, "brick:#8a4030", x, 5.2, -5.6); }
        H.smoke = [-3.6, 3.8].map((x) => B.dyn(B.ball(0.6, "#e8e4dc", x, 9.0, -5.6, { cast: false })));
        for (const x of [-3.8, -2.0, 3.6]) B.prop.window({ x, y: 1.3, z: -2.96, w: 1.2, h: 1.3 });
        H.door = B.prop.door({ x: 0, z: -2.94, col: "planks:#6a4a2a", w: 1.4, h: 2.4 });
        B.plate(4.0, 0.7, fit(B, "OLD MILL PICKLE CO", PICK, CREAM, 4.0, 0.7, 1), -0.6, LY, -2.92, { d: 0.06 });
        H.let = LET.map((ch, i) => B.dyn(B.plate(0.38, 0.6, fit(B, ch, GOLD, INK, 0.38, 0.6), LX(i), LY, -2.88, { d: 0.06 })));
        for (const x of [3.05, 3.7]) B.box(0.08, 3.4, 0.08, "#c89a5a", x, 0, -2.75); for (let i = 0; i < 7; i++) B.box(0.7, 0.06, 0.06, "#c89a5a", 3.37, 0.35 + i * 0.45, -2.75);
        for (let i = 0; i < 5; i++) B.cyl(0.18, 0.18, 0.5, "glass:#6a9a3a", -4.4 + i * 0.45, 0, -2.4); B.prop.crate({ x: -2.6, z: -2.4, label: "PICKLES", size: 0.7 });
        B.prop.tree({ x: -8, z: -4 }); B.prop.tree({ x: 8.5, z: -4.5, kind: "pine" });
        H.arrow = B.dyn(B.prop.arrow({ x: -1.6, y: 0, z: -3.6, size: 1.6 }));
        B.lamp(0, 4.2, -1.6, "#ffe8b0", 0.8, 8);
      },
      // Carl's den, late 1990s: wallpaper, a desk with a beige computer, a poster, a window, a desk lamp
      den: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#5a6aa8", w: 6, d: 5, h: 3, windows: [-1.9], door: false });
        B.prop.desk({ x: 0.7, z: -2.0, w: 1.8, col: "floor:#8a5a34" });
        B.box(0.62, 0.52, 0.56, "#e8e0c8", 0.7, 0.78, -2.15); H.crt = B.prop.screen({ x: 0.7, y: 0.83, z: -1.86, w: 0.46, h: 0.36, y0: 0, label: "WWW", curve: (x) => 0.15 + 0.7 * x, frame: "#d8d0b8", bg: "#10204a" });
        B.box(0.5, 0.03, 0.18, "#e8e0c8", 0.7, 0.78, -1.62); B.box(0.36, 0.16, 0.36, "#e8e0c8", 1.4, 0.78, -2.1);
        H.bowl = B.dyn(B.grp(-0.1, 0.78, -1.7, 0, 1)); B.cyl(0.14, 0.09, 0.09, "#f4f0e4", 0, 0, 0, { in: H.bowl }); B.cyl(0.13, 0.13, 0.01, "#f2c14e", 0, 0.08, 0, { in: H.bowl });
        H.poster = B.prop.poster({ x: 0.4, y: 1.55, z: -2.48, w: 0.9, h: 0.7, text: ".COM!", bg: "#f2c14e", fg: INK });
        H.clock = B.prop.clock({ x: -0.8, y: 2.3, z: -2.45, r: 0.28 });
        B.prop.lamp({ x: 1.35, y: 0.78, z: -1.8, kind: "desk", intensity: 4 }); B.prop.plant({ x: -2.4, z: -2.0 }); B.prop.rug({ x: 0, z: -0.6, w: 3, d: 2, col: "#a8443a" });
        B.lamp(0, 2.7, 0, "#fff0d0", 0.9, 8);
      },
      // inside the pickle office: two desks, coffee mugs, a shelf of pickle jars, a dusty old computer with cobwebs
      office: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#8a9a5a", w: 8, d: 6, h: 3.2, windows: [2.6], door: false });
        for (const x of [-1.6, 1.5]) { B.prop.desk({ x, z: -1.7, w: 1.6 }); B.cyl(0.07, 0.06, 0.13, x < 0 ? "#f4f0e4" : RED, x + 0.5, 0.81, -1.5); B.box(0.5, 0.04, 0.36, "#f4f0e4", x - 0.2, 0.81, -1.6); }
        B.box(3.4, 0.08, 0.35, "#6a4630", -1.2, 2.0, -2.82); for (let i = 0; i < 7; i++) B.cyl(0.13, 0.13, 0.36, "glass:#6a9a3a", -2.6 + i * 0.45, 2.08, -2.8);
        H.clock = B.prop.clock({ x: 0, y: 2.55, z: -2.95, r: 0.3 });
        // dusty computer on the right desk
        B.box(0.56, 0.46, 0.5, "#cfc8b0", 1.65, 0.81, -1.95); B.plate(0.4, 0.3, "#2a2e2a", 1.65, 1.06, -1.69, { d: 0.02 });
        for (const r of [0.6, -0.5]) { const w = B.plate(0.5, 0.012, "#f4f4f4", 1.72, 1.18, -1.67, { d: 0.005, cast: false }); w.rotation.z = r; }
        B.plate(0.2, 0.16, fit(B, "OFF", "#ffe680", INK, 0.2, 0.16), 1.4, 1.2, -1.66, { d: 0.005 });
        B.prop.plant({ x: -3.3, z: -2.3 });
        B.lamp(0, 3.0, 0, "#fff6e0", 1.0, 10);
      },
      // a pink street bakery with HOMEMADE on its window, striped awning, loaves in the window, a queue on the cobbles
      bakery: (B) => {
        B.ground("cobble", 200, 200); B.box(9, 4.2, 3, "plaster:#f6c8d8", 0, 0, -5); B.box(9.4, 0.3, 3.4, "#b85a7a", 0, 4.2, -5);
        const aw = B.box(6.4, 0.08, 1.2, "stripes:#d23a3a:#fbf3dc", -0.4, 2.75, -2.95); aw.rotation.x = 0.35;
        B.plate(3.2, 1.6, fit(B, "HOMEMADE", "#fff6e8", RED, 3.2, 1.6, 1), -1.2, 1.55, -3.46, { d: 0.04 });
        for (let i = 0; i < 4; i++) B.ball(0.22, "#c8843a", -2.3 + i * 0.7, 0.85, -3.35, { sx: 1.5, sy: 0.7 });
        B.prop.door({ x: 2.4, z: -3.46, col: "#6a3a5a" }); B.plate(2.6, 0.5, fit(B, "BAKERY", "#6a3a5a", CREAM, 2.6, 0.5, 1), -0.4, 3.55, -3.45, { d: 0.05 });
        for (const x of [-6.5, 6.5]) B.facade({ style: "shop", w: 4, x, z: -5.5, seed: x > 0 ? 3 : 8, sign: "" });
        B.prop.lampPost({ x: -4.2, z: -2.4 }); B.prop.bench({ x: -3.0, z: -2.6 });
      },
      // violet metaphor stage: rising bars, a ledger and magnifier, an hourglass, a giant scale, a .COM price tag, a soap bubble
      stage: (B) => {
        B.set.stage({ floor: "#4a3a7a", back: VIO, r: 24 });
        H.bars = B.prop.bars3d({ x: -6.6, z: -1.6, vals: [0.14, 0.18, 0.16, 1], cols: ["#8a8ab0", "#8a8ab0", "#8a8ab0", "#4fd18b"], h: 3.2, bw: 0.6 });
        H.glass = B.prop.hourglass({ x: -4.6, y: 0.6, z: -0.8, size: 1.3 }); B.prop.pedestal({ x: -4.6, z: -0.8, r: 0.5, h: 0.6 });
        const ed = B.grp(-2.6, 0, -1.8, -0.25, 1); B.box(0.08, 1.6, 0.08, "#8a5a34", -0.8, 0, 0.3, { in: ed }); B.box(0.08, 1.6, 0.08, "#8a5a34", 0.8, 0, 0.3, { in: ed });
        const lp = B.plate(2.0, 2.5, page(B, 2.0, 2.5, "#f6f0dc", [["NAME CHANGES", 0.1, INK, 0.1], ["→ .COM", 0.12, GREEN, 0.2]], true), 0, 2.0, 0.1, { in: ed, d: 0.03 }); lp.rotation.x = -0.12;
        H.mag = B.dyn(B.grp(-2.6, 2.0, -1.2, 0, 1)); const ring = new B.THREE.Mesh(new B.THREE.TorusGeometry(0.42, 0.06, 10, 28), B.mat(GOLD)); H.mag.add(ring); B.cyl(0.05, 0.06, 0.7, "#6a3a1a", 0.45, -0.75, 0, { in: H.mag, rz: 0.6 });
        const ln = new B.THREE.Mesh(new B.THREE.CircleGeometry(0.4, 28), new B.THREE.MeshToonMaterial({ color: "#cfe8f4", transparent: true, opacity: 0.35 })); H.mag.add(ln);
        H.scale = B.prop.scale({ x: 1.6, z: -1.2, s: 2.0 });
        H.letters = B.dyn(B.grp(0, -0.42, 0, 0, 1, H.scale.pans[0])); LET.forEach((ch, i) => B.box(0.16, 0.24, 0.12, GOLD, -0.27 + i * 0.18, 0, 0, { in: H.letters }) && B.plate(0.14, 0.2, fit(B, ch, GOLD, INK, 0.14, 0.2), -0.27 + i * 0.18, 0.12, 0.065, { in: H.letters, d: 0.005 }));
        const mf = B.grp(0, -0.42, 0, 0, 1, H.scale.pans[1]); B.box(0.42, 0.2, 0.26, "brick:#a5503a", 0, 0, 0, { in: mf }); B.cyl(0.04, 0.05, 0.22, "#8a4030", 0.12, 0.2, -0.05, { in: mf }); B.box(0.46, 0.04, 0.3, "#5a2a22", 0, 0.2, 0, { in: mf });
        B.prop.pedestal({ x: 6.6, z: -1.4, r: 1.0, h: 0.6 });
        H.tag = B.dyn(B.grp(6.6, 2.0, -1.4, 0, 1)); B.box(2.0, 1.2, 0.1, GOLD, 0, -0.6, 0, { in: H.tag }); B.plate(1.8, 1.0, fit(B, ".COM", GOLD, INK, 1.8, 1.0, 1), 0, 0, 0.06, { in: H.tag, d: 0.01 }); B.cyl(0.1, 0.1, 0.12, VIO, -0.75, 0.35, 0, { in: H.tag, rx: PI / 2 });
        B.cyl(0.02, 0.02, 1.0, "#f4f0e4", 6.6, 0.6, -1.45);
        H.bub = B.dyn(B.grp(11.6, 2.6, -1.2, 0, 1)); const sp = new B.THREE.Mesh(new B.THREE.SphereGeometry(1.5, 32, 24), new B.THREE.MeshToonMaterial({ color: "#bfe8ff", transparent: true, opacity: 0.38 })); H.bub.add(sp);
        B.plate(1.6, 0.7, fit(B, ".COM", "#9a6ad0", CREAM, 1.6, 0.7, 1), 0, 0, 0, { in: H.bub, d: 0.03 }); B.ball(0.25, "#ffffff", -0.6, 0.7, 1.2, { in: H.bub, cast: false });
        B.lamp(0, 6, 4, "#e8d8ff", 1.0, 30); B.lamp(6.6, 4, 1, "#ffe8b0", 0.9, 8);
      },
    },
    shots: (() => {
      const DAY = K.light("noon", { hemi: 1.5 }), MORN = K.light("golden", { hemi: 1.5 }), STORM = K.light("storm", { hemi: 1.5 }), NIGHT = K.light("lamp", { hemi: 1.6 });
      const OFF = K.light("office", { hemi: 1.55 }), STAGE = K.backdrop(VIO, { hemi: 1.5 }), POP = K.backdrop("#5a2a5a", { hemi: 1.45 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      // factory state: n = number of letters shown, fall = frame the scrape starts (letters drop one by one)
      const fac = (f, o = {}) => { const n = o.n ?? 4; H.let.forEach((l, i) => { l.visible = i < n; if (o.fall !== undefined) { const k = E.easeIn(E.prog(f, o.fall + i * 5, o.fall + i * 5 + 14)); l.position.y = LY - (LY - 0.2) * k; l.position.z = -2.88 + 0.7 * k; l.rotation.z = (i % 2 ? 1 : -1) * 1.4 * k; } });
        H.arrow.visible = o.arrow !== undefined; if (o.arrow !== undefined) H.arrow.position.y = o.arrow; H.smoke.forEach((s, i) => { const t = ((f * 0.02 + i * 0.5) % 1); s.position.y = 8.6 + 2.2 * t; s.scale.setScalar(0.6 + 1.2 * t); }); };
      const sal = (S, o = {}) => S.actor("sal", { x: 3.4, y: o.y ?? 1.25, z: -2.45, expr: o.expr ?? "smile", prop: o.prop ?? "up", look: -0.5 });
      const stage = (o = {}) => { H.bars.grow([1, 1, 1, o.bars ?? 0.15]); H.glass.level(o.sand ?? 0); H.scale.tilt(o.tilt ?? 0); H.mag.position.x = -2.6 + (o.magx ?? 0); H.mag.position.y = 2.0 + (o.magy ?? 0); H.bub.visible = o.bub !== false; H.bub.scale.setScalar(o.bs ?? 1); };
      const hookArrow = (f) => -3.4 + 9.6 * E.ss(E.prog(f, 0, 72)), hookCam = (f) => { const k = E.ss(E.prog(f, 0, 72)); return { p: [3.4, 1.6 + 1.6 * k, 9.6], t: [-0.2, 2.0 + 1.5 * k, -3], fov: 46 }; };
      const wJ0 = W(0, "jumped"), w74 = W(0, "seventy-four"), wDot = W(2, "dot"), wSc = W(11, "scraped"), wAg = W(12, "again."), wBurst = W(10, "burst.");

      return [
        // 0 · Companies added dot com to their names.: a green arrow rockets up past the pickle factory, the gold .COM letters flash on
        { set: "factory", f: 0, light: DAY, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { fac(f, { n: f < W(0, "dot") ? 0 : f < W(0, "com") ? 2 : 4, arrow: hookArrow(f) }); sal(S, { expr: "grin" }); S.actor("otto", { x: -1.4, z: -2.0, expr: f > W(0, "com") ? "laugh" : "smile", prop: f > W(0, "com") ? "up" : null });
          S.sfx("speed", 1); S.pop("sparks", W(0, "dot"), 18, { x: 2.3, y: LY, z: -2.6, w: 1.6, h: 0.9 }); S.pop("stars", W(0, "com"), 20, { x: 2.3, y: LY + 0.4, z: -2.5, w: 1.8, h: 0.8, sfx: false }); titled(S, hookCam(f), "4 LETTERS. +74%?"); } },
        // 1 · Their stocks jumped seventy-four percent.: the green bar shoots up on the violet stage, investors cheer
        { set: "stage", word: [0, "Their"], trans: "whip", dir: 1, light: STAGE, coc: 3, cam: CAM.fit([-6.4, 1.8, -1.0], { w: 4.0, a0: -10, a1: 4, elev: 6, push: 0.08 }), act: (S, u, f) => { stage({ bars: 0.15 + 0.85 * E.back(E.prog(f, wJ0 - 2, wJ0 + 14)) }); [["ann", -7.6], ["raj", -6.6], ["ted", -5.6]].forEach(([id, x], i) => S.actor(id, { x, z: -0.2, y: f > wJ0 ? 0.06 * Math.abs(Math.sin(f * 0.35 + i)) : 0, expr: f > wJ0 ? "laugh" : "smile", prop: f > wJ0 ? "up" : null }));
          S.kick(w74, 0.12); S.pop("impact", w74, 40, { x: -5.9, y: 3.7, z: -1.0, w: 1.4, h: 0.6, text: "+74%", hold: true }); } },
        // 2 · It's the late nineteen-nineties,: Carl's den at night, the beige computer glowing
        { set: "den", word: [1, "It's"], trans: "whip", dir: -1, light: NIGHT, coc: 3, cam: CAM.fit([0.2, 1.3, -1.6], { w: 3.4, a0: -18, a1: -6, elev: 6, push: 0.1 }), act: (S, u, f) => { H.crt.draw({ t: 0.3 + 0.7 * u, label: "WWW" }); H.clock.time(23.2 + u * 0.2); S.actor("carl", { x: -0.45, z: -1.3, expr: "grin", look: 0.6 }); S.pop("label", W(1, "late"), 50, { x: 0.2, y: 2.45, z: -1.6, w: 1.3, h: 0.34, text: "LATE 1990s", bg: CREAM, col: INK, hold: true }); } },
        // 3 · and you're Clicky Carl, glued to the internet craze.
        { set: "den", word: [1, "and"], light: NIGHT, coc: 9, cam: CAM.fit([-0.15, 1.35, -1.5], { w: 1.8, a0: 14, a1: 4, elev: 2, push: 0.14 }), act: (S, u, f) => { H.crt.draw({ t: 1, label: "WWW", curve: (x) => 0.1 + 0.85 * x * x }); S.actor("carl", { x: -0.45, z: -1.3, expr: f > W(1, "glued") ? "laugh" : "grin", prop: "point", look: 0.7 });
          S.pop("label", W(1, "Clicky") - 2, 46, { x: -0.15, y: 2.2, z: -1.1, w: 1.1, h: 0.2, text: "YOU: CLICKY CARL", bg: RED, col: CREAM, hold: true }); S.pop("sparks", W(1, "craze."), 16, { x: 0.7, y: 1.05, z: -1.7, w: 0.6, h: 0.5 }); } },
        // 4 · One morning, a sleepy old company: the factory in morning light, smoke, a yawning worker
        { set: "factory", word: [2, "One"], trans: "dissolve", light: MORN, coc: 2, cam: CAM.move({ p: [-3.5, 2.2, 8.5], t: [0, 2.2, -3], fov: 46 }, { p: [-2.4, 2.0, 7.6], t: [0.2, 2.1, -3], fov: 46 }), act: (S, u, f) => { fac(f, { n: 0 }); S.actor("otto", { x: -1.4, z: -2.0, expr: "dazed", prop: "hold" }); S.pop("zz", W(2, "sleepy"), 40, { x: -1.0, y: 2.0, z: -1.9, w: 0.5, h: 0.5 }); sal(S, { y: 0, expr: "smile", prop: "hold" }); } },
        // 5 · paints dot com onto its door.: the painter on the ladder; the letters appear one by one
        { set: "factory", word: [2, "paints"], light: MORN, coc: 9, cam: CAM.fit([2.6, LY - 0.5, -2.7], { w: 2.4, a0: -16, a1: -6, elev: 0, push: 0.1 }), act: (S, u, f) => { const n = LET.filter((_, i) => f >= wDot + i * 4).length; fac(f, { n }); sal(S, { expr: "grin", prop: "point" });
          for (let i = 0; i < 4; i++) S.pop("sparks", wDot + i * 4, 12, { x: LX(i), y: LY, z: -2.7, w: 0.5, h: 0.5, sfx: i === 0 ? "pop" : false }); S.pop("label", W(2, "door.") - 2, 30, { x: 1.2, y: LY + 0.75, z: -2.6, w: 1.4, h: 0.3, text: "NEW NAME!", bg: GREEN, col: CREAM, hold: true }); } },
        // 6 · Same desks. Same coffee.: inside, nothing has changed
        { set: "office", word: [3, "Same"], trans: "whip", dir: 1, light: OFF, coc: 4, cam: CAM.fit([-0.2, 1.4, -1.2], { w: 3.7, a0: -8, a1: 2, elev: 6, push: 0.08 }), act: (S, u, f) => { H.clock.time(9 + u * 0.2); S.actor("bea", { x: -1.6, z: -1.05, expr: "dazed", prop: "hold" }); S.actor("otto", { x: 1.1, z: -1.05, expr: "neutral", prop: "hold" });
          S.pop("label", W(3, "desks."), 22, { x: -1.2, y: 2.4, z: -1.0, w: 1.2, h: 0.3, text: "SAME DESKS", bg: CREAM, col: INK, hold: true }); S.pop("label", W(3, "coffee."), 20, { x: 0.8, y: 2.4, z: -1.0, w: 1.3, h: 0.3, text: "SAME COFFEE", bg: CREAM, col: INK, hold: true }); S.pop("zz", W(3, "Same", 1), 26, { x: -1.2, y: 2.0, z: -1.0, w: 0.4, h: 0.4, sfx: false }); } },
        // 7 · Shiny new sign.: the gold letters glint outside
        { set: "factory", word: [3, "Shiny"], trans: "dissolve", light: MORN, steady: true, coc: 10, cam: CAM.fit([2.36, LY, -2.9], { w: 2.3, a0: 8, a1: -2, elev: -4, push: 0.12 }), act: (S, u, f) => { fac(f); S.pop("stars", W(3, "Shiny"), 26, { x: 2.3, y: LY + 0.1, z: -2.6, w: 1.6, h: 0.8 }); S.pop("glow", W(3, "sign."), 22, { x: 2.3, y: LY, z: -2.7, w: 1.9, h: 0.9, sfx: false }); } },
        // 8 · Researchers counted:: a magnifier sweeps a giant ledger of name changes
        { set: "stage", word: [4, "Researchers"], trans: "whip", dir: -1, light: STAGE, coc: 6, cam: CAM.fit([-2.6, 1.9, -1.6], { w: 2.9, a0: 14, a1: 4, elev: 4, push: 0.1 }), act: (S, u, f) => { stage({ magx: -0.5 + 1.0 * Math.sin(u * PI * 1.5), magy: 0.5 - 0.9 * u }); S.pop("label", W(4, "counted:"), 34, { x: -2.6, y: 3.6, z: -1.4, w: 1.9, h: 0.38, text: "COUNTED", bg: GOLD, col: INK, hold: true }); } },
        // 9 · shares jumped about seventy-four percent: the green bar towers, +74%
        { set: "stage", word: [4, "shares"], light: STAGE, coc: 4, cam: CAM.fit([-6.6, 2.0, -1.4], { w: 3.4, a0: 12, a1: 2, elev: 8, push: 0.1 }), act: (S, u, f) => { const w = W(4, "seventy-four"); stage({ bars: 0.15 + 0.85 * E.back(E.prog(f, W(4, "jumped") - 2, w + 4)) }); S.kick(w, 0.12); S.pop("impact", w, 34, { x: -5.9, y: 3.8, z: -1.0, w: 1.4, h: 0.6, text: "+74%", hold: true }); S.pop("arrow", W(4, "jumped"), 24, { x: -7.6, y: 2.4, z: -0.8, w: 0.5, h: 0.9, dir: "up" }); } },
        // 10 · in ten days.: the hourglass drains fast
        { set: "stage", word: [4, "in"], light: STAGE, steady: true, coc: 10, cam: CAM.fit([-4.6, 1.5, -0.8], { w: 1.7, a0: -10, a1: 4, elev: 4, push: 0.14 }), act: (S, u, f) => { stage({ bars: 1, sand: E.ss(u) }); S.pop("label", W(4, "ten"), 30, { x: -4.6, y: 2.75, z: -0.6, w: 1.2, h: 0.32, text: "10 DAYS", bg: CREAM, col: INK, hold: true }); } },
        // 11 · Carl hunts for name changes before breakfast.: morning den, cereal, the computer
        { set: "den", word: [5, "Carl"], trans: "whip", dir: 1, light: MORN, coc: 5, cam: CAM.fit([0.1, 1.3, -1.6], { w: 2.6, a0: 16, a1: 6, elev: 4, push: 0.12 }), act: (S, u, f) => { H.clock.time(6.0 + u * 0.1); H.crt.draw({ t: 1, label: "NEW NAMES?" }); S.actor("carl", { x: -0.5, z: -1.3, expr: f > W(5, "breakfast.") ? "laugh" : "grin", prop: "point", look: 0.7 });
          S.say("Another one!", W(5, "before"), 26, { x: -0.9, y: 2.25, z: -1.2, w: 1.0, h: 0.34, tail: "right" }); } },
        // 12 · So how can four letters be worth more than the factory?: push into the stage, the giant scale tips to the letters
        { set: "stage", word: [6, "So"], trans: "zoom", light: STAGE, coc: 4, cam: CAM.fit([1.7, 1.7, -0.9], { w: 5.2, a0: -8, a1: 4, elev: 4, push: 0.08 }), act: (S, u, f) => { stage({ tilt: 0.32 * E.back(E.prog(f, W(6, "letters") - 4, W(6, "worth") + 6)) }); S.actor("carl", { x: 3.5, z: -0.1, expr: "stern", prop: "chin", look: -0.6 });
          S.kick(W(6, "worth"), 0.06); S.pop("question", W(6, "factory?"), 30, { x: 3.8, y: 2.3, z: 0.0, w: 0.35, h: 0.5, hold: true }); } },
        // 13 · It barely mattered how much internet business: the dusty computer in the pickle office, a shrug
        { set: "office", word: [7, "It"], trans: "whip", dir: -1, light: OFF, coc: 6, cam: CAM.fit([1.4, 1.35, -1.6], { w: 2.4, a0: 14, a1: 4, elev: 4, push: 0.1 }), act: (S, u, f) => { S.actor("otto", { x: 0.9, z: -1.05, expr: "nervous", prop: f > W(7, "internet") ? "shrug" : null, look: 0.5 }); S.pop("label", W(7, "internet"), 34, { x: 1.4, y: 2.35, z: -1.2, w: 1.5, h: 0.3, text: "INTERNET?", bg: CREAM, col: INK, hold: true }); } },
        // 14 · the company really did.: close on the cobwebbed screen
        { set: "office", word: [7, "the"], light: OFF, steady: true, coc: 11, cam: CAM.fit([1.65, 1.1, -1.7], { w: 0.95, a0: -8, a1: 2, elev: 2, push: 0.14 }), act: (S, u, f) => { S.pop("question", W(7, "really"), 22, { x: 1.95, y: 1.4, z: -1.55, w: 0.2, h: 0.3 }); S.pop("puff", W(7, "did."), 14, { x: 1.65, y: 1.3, z: -1.55, w: 0.5, h: 0.3 }); } },
        // 15 · You see, it's like a bakery that writes homemade on its window.: a pink street bakery
        { set: "bakery", word: [8, "You"], trans: "whip", dir: 1, light: DAY, coc: 2, cam: CAM.move({ p: [3.2, 1.8, 7.0], t: [-0.6, 1.7, -3.4], fov: 46 }, { p: [2.2, 1.7, 6.2], t: [-0.8, 1.6, -3.4], fov: 46 }), act: (S, u, f) => { S.actor("bea", { x: 1.7, z: -2.4, expr: "smile", look: -0.5 }); S.actor("carl", { x: 0.9, z: -2.0, expr: "grin", look: -0.7 }); S.pop("stars", W(8, "homemade"), 22, { x: -1.2, y: 1.6, z: -3.2, w: 2.6, h: 1.2 }); } },
        // 16 · Same bread,: close on the very same loaves
        { set: "bakery", word: [8, "Same"], light: DAY, steady: true, coc: 10, cam: CAM.fit([-1.3, 1.2, -3.3], { w: 2.8, a0: 6, a1: -2, elev: 6, push: 0.12 }), act: (S, u, f) => { S.pop("label", W(8, "bread,"), 24, { x: -1.3, y: 1.55, z: -3.1, w: 1.2, h: 0.28, text: "SAME BREAD", bg: CREAM, col: INK, hold: true }); } },
        // 17 · longer line.: the queue stretches down the street, Carl at the back
        { set: "bakery", word: [8, "longer"], trans: "dissolve", light: DAY, coc: 3, cam: CAM.fit([4.2, 1.3, -2.4], { w: 4.3, a0: -20, a1: -12, elev: 6, push: 0.06 }), act: (S, u, f) => { const q = [["bea", 2.4], ["ann", 3.05], ["raj", 3.7], ["carl", 4.35]]; q.forEach(([id, x], i) => { const k = E.ss(E.prog(f, S.a + i * 3, S.a + 14 + i * 3)); S.actor(id, { x: x + 2.0 * (1 - k), z: -2.5 + 0.1 * (i % 2), expr: id === "carl" ? "grin" : "smile", look: -0.6 }); });
          S.say("Ooh, homemade!", W(8, "line.") - 4, 28, { x: 4.6, y: 2.2, z: -2.2, w: 1.3, h: 0.38, tail: "right" }); } },
        // 18 · Investors were buying the label,: push into the stage, everyone rushes at a giant gold .COM price tag
        { set: "stage", word: [9, "Investors"], trans: "zoom", light: STAGE, coc: 4, cam: CAM.fit([6.2, 1.7, -1.0], { w: 4.6, a0: 10, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => { stage(); H.tag.rotation.y = 0.25 * Math.sin((f - S.a) * 0.08); [["carl", 0], ["ann", 0.8], ["raj", 1.6]].forEach(([id, o], i) => { const x = 3.6 + o + 1.4 * E.ss(u); S.actor(id, { x, z: -0.4 + i * 0.3, expr: "grin", mode: "march", side: true, phase: f * 0.13 + i }); });
          S.pop("label", W(9, "label,"), 30, { x: 6.6, y: 3.25, z: -1.0, w: 1.4, h: 0.32, text: "THE LABEL", bg: RED, col: CREAM, hold: true }); } },
        // 19 · and the crowd right behind them.: Carl glances back at the crowd pushing in
        { set: "stage", word: [9, "and"], light: STAGE, coc: 7, cam: CAM.fit([5.3, 1.5, -0.4], { w: 2.8, a0: -20, a1: -10, elev: 2, push: 0.1 }), act: (S, u, f) => { stage(); S.actor("carl", { x: 5.6, z: 0.4, expr: "nervous", look: -0.8 }); [["ann", 4.9, -0.3], ["raj", 4.2, -0.1], ["ted", 3.6, -0.4]].forEach(([id, x, z], i) => S.actor(id, { x: x + 0.3 * E.ss(u), z, expr: "grin", prop: "up", y: 0.05 * Math.abs(Math.sin(f * 0.3 + i)) }));
          S.pop("speed", W(9, "crowd"), 20, { x: 4.0, y: 1.0, z: 0.2, w: 0.8, h: 0.8, sfx: false }); } },
        // 20 · Then, in two thousand, the bubble burst.: a .COM soap bubble — POP
        { set: "stage", word: [10, "Then"], trans: "flash", light: (u) => K.mixLight(K.backdrop(VIO, { hemi: 1.5 }), K.backdrop("#5a2a5a", { hemi: 1.45 }), E.clamp(u * 1.5)), coc: 3, cam: CAM.fit([11.6, 2.4, -1.2], { w: 3.8, a0: -6, a1: 4, elev: 2, push: 0.1 }), act: (S, u, f) => { const on = f < wBurst; stage({ bub: on, bs: 1 + 0.12 * E.prog(f, S.a, wBurst) + 0.03 * Math.sin(f * 0.4) }); H.bub.position.y = 2.6 + 0.15 * Math.sin(f * 0.15);
          S.pop("label", W(10, "two"), 40, { x: 11.6, y: 4.45, z: -0.8, w: 1.1, h: 0.36, text: "2000", bg: CREAM, col: INK, hold: true }); S.kick(wBurst, 0.16); S.pop("impact", wBurst, 24, { x: 11.6, y: 2.6, z: -0.6, w: 1.4, h: 0.6, text: "POP!" }); S.pop("confetti", wBurst, 20, { x: 11.6, y: 2.6, z: -0.8, w: 3.0, h: 2.4, sfx: false }); } },
        // 21 · Dot com started to sound like a disease,: storm light over the factory, the sign suddenly embarrassing
        { set: "factory", word: [11, "Dot"], trans: "whip", dir: -1, light: STORM, coc: 4, cam: CAM.fit([1.2, 2.3, -2.6], { w: 4.2, a0: 16, a1: 6, elev: 2, push: 0.08 }), act: (S, u, f) => { fac(f); S.actor("otto", { x: 0.2, z: -2.0, expr: f > W(11, "disease,") ? "shock" : "nervous", prop: f > W(11, "disease,") ? "fists" : null });
          S.pop("label", W(11, "disease,"), 30, { x: 2.3, y: LY + 0.7, z: -2.6, w: 1.0, h: 0.34, text: "EWW!", bg: "#8ad04a", col: INK, hold: true }); S.pop("sweat", W(11, "sound"), 18, { x: 0.55, y: 1.95, z: -1.9, w: 0.22, h: 0.28 }); } },
        // 22 · so companies scraped the letters off.: the painter scrapes, the letters tumble
        { set: "factory", word: [11, "so"], light: STORM, coc: 8, cam: CAM.fit([2.6, 2.3, -2.6], { w: 2.8, a0: -14, a1: -4, elev: 2, push: 0.1 }), act: (S, u, f) => { fac(f, { fall: wSc }); sal(S, { expr: "stern", prop: "point" }); for (let i = 0; i < 4; i++) S.sfx("tap", wSc + i * 5); } },
        // 23 · And their shares jumped again.: the green arrow blasts up again; the letters crash onto the pile — THUD
        { set: "factory", word: [12, "And"], trans: "smash", light: DAY, coc: 2, cam: CAM.fit([0.4, 2.6, -2.5], { w: 6.4, a0: 8, a1: 2, elev: 4, push: 0.06 }), act: (S, u, f) => { fac(f, { fall: S.a - 30, arrow: -3.4 + 9.0 * E.back(E.prog(f, S.a + 4, wAg + 2)) }); sal(S, { y: 0, expr: f >= wAg ? "laugh" : "shock", prop: f >= wAg ? "up" : null }); S.actor("otto", { x: -1.4, z: -2.0, expr: f >= wAg ? "laugh" : "shock", prop: f >= wAg ? "up" : null });
          S.kick(wAg, 0.22); S.pop("impact", wAg, 30, { x: -1.0, y: 4.2, z: -2.2, w: 1.8, h: 0.7, text: "UP AGAIN!", sfx: "kick" }); S.pop("confetti", wAg, 26, { x: 0, y: 3.6, z: -2.2, w: 5, h: 3, sfx: false }); S.pop("puff", wAg, 18, { x: 2.4, y: 0.3, z: -2.1, w: 2.0, h: 0.6, sfx: false }); } },
        // 24 · Would you have bought the new name? Yes or no.: calm question shot in Carl's den
        { set: "den", word: [13, "Would"], light: MORN, steady: true, cam: CAM.fit([-0.2, 1.0, -0.8], { w: 2.9, a0: -4, a1: -1, elev: 2, push: 0.03, dy: 0.7 }), act: (S) => { H.crt.draw({ t: 1, label: "WWW" }); H.poster.visible = false; S.actor("carl", { x: -0.2, z: -0.8, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
