// "Too Many Boats" — why published stock-market tricks stop working.
// Banz 1981 (and Reinganum 1981): small NYSE firms out-earned big ones over 1936-75; after publication the small-firm effect
// weakened (Schwert 2003 NBER w9277; Asness et al., "Size Matters if You Control Your Junk"; CBS/Swedroe: it shrank).
// McLean & Pontiff, Journal of Finance 2016: 97 published predictors; returns 26% lower out-of-sample and 58% lower after
// publication; volume and short interest rose; bigger declines for predictors with higher in-sample returns (paper, CFA digest,
// SUFE newsletter, Counterpoint summary).
// Invented for illustration: Copycat Carl, "you" (a young broker), the managers, the fishermen, every set and sign.
// The authors are never shown or named; no living person depicted; no real company or logo.
// Worlds: a night print hall (rollers, flying pages), a 1981 brokerage office (green terminals, a photocopier),
// a 1981 broker street with a SMALL STOCKS shop, a firefly-jar hall (metaphor: 97 glowing jars that dim once "PUBLISHED"),
// a mountain lake (analogy: a secret fishing spot that fills with boats).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#c8322c", GREEN = "#2f8a4e", TEAL = "#2a8a8a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, sub) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    let z = H0 * (sub ? 0.36 : 0.56); const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width; if (m > 930) { z *= 930 / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * (sub ? 0.38 : 0.54));
    if (sub) { let z2 = H0 * 0.22; c.font = `bold ${Math.round(z2)}px Georgia, serif`; const m2 = c.measureText(sub).width; if (m2 > 900) { z2 *= 900 / m2; c.font = `bold ${Math.round(z2)}px Georgia, serif`; } c.fillText(sub, 512, H0 * 0.74); }
    return tex(B, cv); };
  // a journal page: title, a two-bar chart (SMALL tall, BIG short)
  const pageTex = (B) => { const cv = document.createElement("canvas"); cv.width = 512; cv.height = 680; const c = cv.getContext("2d");
    c.fillStyle = "#f6f0e0"; c.fillRect(0, 0, 512, 680); c.fillStyle = INK; c.font = "bold 40px Georgia, serif"; c.textAlign = "center"; c.fillText("FINANCE JOURNAL", 256, 70); c.font = "bold 30px Georgia, serif"; c.fillText("1981", 256, 112);
    c.fillStyle = "#8a8070"; for (let i = 0; i < 6; i++) c.fillRect(50, 140 + i * 22, 412, 8);
    c.fillStyle = GREEN; c.fillRect(110, 330, 120, 250); c.fillStyle = "#9a9aa8"; c.fillRect(290, 470, 120, 110);
    c.fillStyle = INK; c.font = "bold 34px Georgia, serif"; c.fillText("SMALL", 170, 625); c.fillText("BIG", 350, 625); c.fillRect(80, 582, 360, 5);
    return tex(B, cv); };
  // a photocopied sandwich
  const lunchTex = (B) => { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 320; const c = cv.getContext("2d");
    c.fillStyle = "#f4f4ee"; c.fillRect(0, 0, 256, 320); c.fillStyle = "#3a3a3a"; c.beginPath(); c.ellipse(128, 150, 95, 55, 0, 0, 7); c.fill(); c.fillStyle = "#9a9a9a"; c.fillRect(40, 145, 176, 14); c.fillStyle = "#cfcfcf"; c.beginPath(); c.ellipse(128, 132, 92, 40, 0, PI, 0); c.fill();
    c.fillStyle = "#3a3a3a"; c.font = "bold 30px Georgia, serif"; c.textAlign = "center"; c.fillText("LUNCH", 128, 270); return tex(B, cv); };
  const glowMat = (B, col) => new B.THREE.MeshBasicMaterial({ color: col });

  // 97 jars: 7 rows x 14 minus one; in-sample brightness s (top rows brightest); post-publication drop larger for higher s
  const JARS = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 14; c++) { if (JARS.length >= 97) break; const n = (((r * 37 + c * 53) % 19) / 19); JARS.push({ r, c, s: 0.45 + 0.5 * (r / 6) + 0.12 * (n - 0.5) }); }

  return {
    cast: {
      you: { jacket: "#3a6aa8", pants: "#2a2d3a", boots: "#2a1a14", hat: "hair", hair: "#5a3a24", skin: "#f0c8a0", buttons: "#e8e0c8" },
      carl: { jacket: "#d8a03a", pants: "#5a3a2a", boots: "#2a1a14", hat: "hair", hair: "#2a1a14", skin: "#f5c9a0", moustache: "#2a1a14", build: "stout", buttons: "#7a2a2a" },
      m1: { jacket: "#4a4a5a", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#8a8a8a", skin: "#e0b088" },
      m2: { jacket: "#6a2a3a", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#e8c060", skin: "#f5d0b0", dress: "#6a2a3a" },
      m3: { jacket: "#2a5a4a", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#8a5a3a" },
      f1: { jacket: "#c8322c", pants: "#3a3a52", boots: "#2a1a14", hat: "cap", cap: "#2a5a8a", skin: "#c99067" },
      f2: { jacket: "#e0b030", pants: "#3a3a52", boots: "#2a1a14", hat: "beanie", cap: "#2a8a4e", pom: "#ffffff", skin: "#f0c8a0" },
    },
    sets: {
      // night print hall: big rollers, a paper web, stacks of journals
      press: (B) => {
        B.set.room({ style: "factory", w: 12, d: 10, h: 5, door: false });
        H.rollers = [];
        for (const [y, z] of [[0.9, -1.6], [1.75, -1.6], [0.9, -3.0], [1.75, -3.0]]) { const g = B.dyn(B.grp(0, y, z, 0, 1)); B.cyl(0.38, 0.38, 4.6, "metal:#8a8f96", 0, -2.3, 0, { in: g, rz: PI / 2, seg: 24 }); for (const x of [-1.2, 0, 1.2]) B.box(0.08, 0.06, 0.8, "#c8322c", x, -0.03, 0, { in: g }); H.rollers.push(g); }
        for (const x of [-2.5, 2.5]) B.box(0.3, 2.6, 2.4, "metal:#4a5a62", x, 0, -2.3);
        B.box(4.4, 0.02, 3.2, "#f6f0e0", 0, 1.33, 0.2, { rx: -0.08 });
        B.prop.table({ x: 0, z: 1.9, w: 1.8, d: 1.0, h: 0.85, col: "planks:#6a4630" });
        H.page = B.plate(0.6, 0.8, pageTex(B), 0, 0.87, 1.9, { d: 0.01, rx: -PI / 2 });
        for (const [x, z] of [[-3.6, 0.5], [3.5, 1.2], [-3.2, 2.6]]) for (let i = 0; i < 4; i++) B.box(0.7, 0.18, 0.9, i % 2 ? "#e8dcc0" : "#f6f0e0", x, i * 0.18, z);
        B.prop.lamp({ kind: "hang", x: 0, y: 5, z: 0.6, intensity: 3, col: "#2f5f3a" }); B.prop.lamp({ kind: "hang", x: -3, y: 5, z: -1.5, intensity: 1.6 });
        B.plate(3.2, 0.5, fit(B, "FINANCE JOURNAL  1981", INK, GOLD, 3.2, 0.5), 0, 3.4, -4.9, { d: 0.04 });
      },
      // 1981 brokerage office: wood desks, green-screen terminals, a photocopier in the corner
      office: (B) => {
        B.set.room({ style: "office", wall: "panel:#8a6a4a", floor: "carpet:#7a5a3a", w: 10, d: 8, h: 3.4, windows: [-3.2, 3.2], door: false });
        B.prop.desk({ x: -0.6, z: -0.6, w: 1.9 }); B.prop.chair({ x: -0.6, z: 0.2, ry: PI });
        H.term = B.prop.screen({ x: -0.9, y: 0.81, z: -0.85, w: 0.62, h: 0.46, bg: "#0b1a10", line: "#4fd18b", ticker: "SMALL STOCKS", t: 1, frame: "#c8c0a8" });
        B.plate(0.45, 0.6, pageTex(B), -0.2, 0.83, -0.5, { d: 0.01, rx: -PI / 2 + 0.25 });
        B.prop.desk({ x: 2.6, z: -2.0, w: 1.6 }); B.prop.screen({ x: 2.4, y: 0.81, z: -2.25, w: 0.6, h: 0.44, bg: "#0b1a10", line: "#4fd18b", ticker: "BUY", t: 1, frame: "#c8c0a8" });
        // photocopier at the left wall
        B.box(1.1, 0.95, 0.75, "#d8d4c8", -3.4, 0, -2.6); B.box(1.12, 0.06, 0.77, "#5a5e66", -3.4, 0.95, -2.6); H.copyLight = B.dyn(B.box(0.9, 0.02, 0.5, glowMat(B, "#bff0ff"), -3.4, 1.01, -2.6, { cast: false }));
        B.box(0.5, 0.04, 0.45, "#5a5e66", -2.6, 0.6, -2.6);
        H.copies = []; for (let i = 0; i < 8; i++) { const p = B.dyn(B.plate(0.32, 0.4, lunchTex(B), -2.6, 0.64 + i * 0.012, -2.6, { d: 0.005, rx: -PI / 2 })); H.copies.push(p); }
        B.prop.plant({ x: 4.2, z: -3.4 }); B.prop.clock({ x: 0.8, y: 2.6, z: -3.95, r: 0.32 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.4, z: -0.8, intensity: 2.4 });
        B.plate(2.2, 0.42, fit(B, "BROKERAGE  1981", "#3a2418", GOLD, 2.2, 0.42), 1.6, 2.75, -3.95, { d: 0.03 });
      },
      // broker street: a SMALL STOCKS shop with price tags and an EDGE banner
      street: (B) => {
        B.set.street({ style: "modern", signs: ["BROKERS", "FUNDS", "BANK", "BONDS", "TRUST", "CAPITAL", "DELI", "NEWS"], ground: "asphalt", seed: 81, length: 50 });
        B.facade({ style: "shop", w: 5, floors: 2, x: 0, z: -8, sign: "SMALL STOCKS", col: "#3a8a5a", seed: 3 });
        B.prop.counter({ x: 0, z: -5.6, w: 3.0, h: 1.0, col: "planks:#8a5a34" });
        H.tags = ["$2", "$5", "$9"].map((t, i) => { const p = B.dyn(B.plate(0.9, 0.55, fit(B, t, i === 2 ? RED : CREAM, INK, 0.9, 0.55), 0, 1.6, -5.4, { d: 0.02 })); p.visible = i === 0; p.userData.base.v = i === 0; return p; });
        H.edge = B.dyn(B.plate(2.6, 0.6, fit(B, "EDGE", GOLD, INK, 2.6, 0.6), 0, 3.6, -7.4, { d: 0.04 }));
        H.bin = B.prop.crate({ x: 1.9, z: -5.0, size: 0.8, label: "BARGAINS" });
        H.goods = []; for (let i = 0; i < 6; i++) { const g = B.dyn(B.prop.coin({ x: 1.6 + (i % 3) * 0.3, y: 0.86, z: -5.1 + Math.floor(i / 3) * 0.25, r: 0.13 })); H.goods.push(g); }
        for (const z of [4, -2]) for (const x of [-4.5, 4.5]) B.prop.lampPost({ x, z });
        B.prop.car({ x: -3.2, z: 3, ry: 0.1, col: "#f2c14e" });
      },
      // metaphor: dark hall of 97 firefly jars on shelves
      jars: (B) => {
        B.set.stage({ floor: "#2a2a44", back: "#141a33" });
        for (let r = 0; r < 7; r++) B.box(6.9, 0.06, 0.45, "planks:#5a3a24", 0, 0.3 + r * 0.62, -1.6);
        for (const x of [-3.5, 3.5]) B.box(0.1, 4.6, 0.45, "planks:#4a2e1c", x, 0, -1.6);
        H.jm = JARS.map((j) => { const x = -3.05 + j.c * 0.47, y = 0.36 + j.r * 0.62, m = glowMat(B, "#ffe27a");
          B.ball(0.17, m, x, y + 0.19, -1.6, { sy: 1.3, cast: false }); B.cyl(0.12, 0.12, 0.06, "#8a5a34", x, y + 0.4, -1.6, { seg: 12 });
          return { m, x, y }; });
        H.stamp = B.dyn(B.grp(0, 8, -1.2, 0, 1)); B.box(0.8, 0.35, 0.5, "#7a2a2a", 0, 0, 0, { in: H.stamp }); B.cyl(0.08, 0.08, 0.6, "#5a3a24", 0, 0.35, 0, { in: H.stamp });
        B.plate(2.4, 0.42, fit(B, "97 PUBLISHED TRICKS", "#141a33", GOLD, 2.4, 0.42), 0, 4.95, -1.55, { d: 0.02 });
        B.lamp(0, 4, 3, "#c8d0ff", 1.0, 12);
      },
      // analogy: a mountain lake; one boat at dawn, many on Saturday
      lake: (B) => {
        B.set.landscape({ kind: "forest", count: 34, clear: 30, seed: 9 });
        B.box(60, 0.04, 40, "water", 0, 0.0, -22);
        B.prop.dock({ x: 0, z: 0.5, len: 6 });
        H.boats = []; const BP = [[0, -6], [-3.2, -9], [3.4, -8.5], [-1.6, -12], [2.0, -12.5], [-4.8, -13], [5.0, -13.5], [-0.2, -16], [3.6, -17], [-3.4, -17.5]];
        BP.forEach(([x, z], i) => { const g = B.dyn(B.grp(x, 0.05, z, (i % 3 - 1) * 0.3, 1)); B.box(1.9, 0.35, 0.8, ["planks:#8a5a34", "#c8322c", "#3a6aa8", "#e0b030"][i % 4], 0, 0, 0, { in: g }); B.box(1.7, 0.06, 0.7, "#5a3a24", 0, 0.3, 0, { in: g });
          B.cyl(0.015, 0.015, 1.6, "#3a2418", 0.6, 0.35, 0.1, { in: g, rz: -0.5 }); if (i > 0) { g.visible = false; g.userData.base.v = false; } H.boats.push(g); });
        H.fish = []; for (let i = 0; i < 6; i++) { const g = B.dyn(B.grp(0, -2, -6, 0, 1)); B.ball(0.18, "#f08a2c", 0, 0, 0, { in: g, sx: 1.6, sz: 0.6 }); B.cone(0.12, 0.2, "#e2453c", -0.32, -0.1, 0, { in: g, rz: PI / 2 }); H.fish.push(g); }
        H.post = B.dyn(B.prop.sign({ x: -2.2, z: -1.2, text: "BEST FISH HERE!", bg: GOLD, fg: INK, w: 1.8, h: 0.5, post: true })); H.post.visible = false; H.post.userData.base.v = false;
      },
    },
    shots: (() => {
      const PRESS = K.light("lamp", { hemi: 1.9 }), OFF = K.light("office", { hemi: 1.9 }), ST = K.light("day", { hemi: 1.8 }), ST2 = K.light("golden", { hemi: 1.8 });
      const HALL = K.light("night", { hemi: 1.7 }), DAWN = K.light("golden", { hemi: 1.9 }), SAT = K.light("day", { hemi: 1.8 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const spin = (f, k = 1) => H.rollers.forEach((g, i) => (g.rotation.x = (i % 2 ? -1 : 1) * f * 0.25 * k));
      // jar glow: level 0 = in-sample bright; k = 0..1 post-publication dimming (drop proportional to in-sample strength)
      const jars = (k, hi) => H.jm.forEach((j, i) => { const s = JARS[i].s, lv = s * (1 - k * Math.min(0.95, 0.58 * s / 0.7)); const c = j.m.color; const q = Math.max(0, Math.min(1, (lv - 0.12) / 0.85)); c.setRGB(0.14 + 0.86 * q, 0.12 + 0.72 * q, 0.16 - 0.06 * q); });
      const boats = (n, f) => H.boats.forEach((g, i) => { g.visible = i < n; g.position.y = 0.05 + 0.04 * Math.sin(f * 0.12 + i); g.rotation.z = 0.04 * Math.sin(f * 0.1 + i * 2); });
      const fishJump = (f, n, x0, z0) => H.fish.forEach((g, i) => { if (i >= n) return; const ph = ((f * 0.025 + i * 0.37) % 1); g.position.set(x0 + (i - n / 2) * 1.3 + ph * 1.2, -0.3 + 1.4 * Math.sin(ph * PI), z0 - (i % 2) * 1.5); g.rotation.z = 0.9 - 1.8 * ph; });

      const wIt0 = W(0, "it"), wFail = W(0, "fail.");
      const wNine = W(1, "Nineteen"), wSmall1 = W(1, "small"), wBeat = W(1, "beating"), wDec = W(1, "decades.");
      const wCopy = W(2, "Copycat"), wBuy = W(2, "buying"), wEvery = W(2, "every");
      const wPhoto = W(3, "photocopied"), wLunch = W(3, "lunch.");
      const wSoon = W(4, "Soon"), wEvery4 = W(4, "everywhere");
      const wShr = W(5, "shrinks.");
      const wBreak = W(6, "break?");
      const wTwo = W(7, "Two"), w97 = W(7, "ninety-seven"), wPub = W(7, "published");
      const wAfter = W(8, "After"), wFell = W(8, "fell,"), w58 = W(8, "fifty-eight");
      const wSpot = W(9, "spot.");
      const wPost = W(10, "Post"), wSat = W(10, "Saturday"), wBoats10 = W(10, "boats.");
      const wPush = W(11, "pushes"), wUp = W(11, "up,"), wFewer = W(11, "fewer"), wLeft = W(11, "left.");
      const wBest = W(12, "best"), wLost = W(12, "lost"), wMost = W(12, "most.");
      const wBiting = W(13, "biting."), wThere = W(13, "There"), wBoats = W(13, "boats.");

      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, wIt0)); return { p: [0.4 - 0.4 * k, 2.6 - 0.4 * k, 6.0 - 2.4 * k], t: [0, 1.3 - 0.4 * k, -1.6 + 3.5 * k], fov: 50 - 6 * k }; };
      const hallWide = CAM.fit([0, 2.4, -1.6], { w: 7.4, a0: -4, a1: 3, elev: 4, push: 0.04 });
      const lakeWide = CAM.fit([0, 0.8, -10], { w: 13, a0: -6, a1: 2, elev: 10, push: 0.04 });

      return [
        // 0 · The moment Wall Street learns a winning trick,: frame 0 — camera flies off the spinning press along the paper web onto the journal page; title
        { set: "press", f: 0, light: PRESS, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          spin(f, 2); titled(S, hookCam(f), "WHY WINNING TRICKS DIE");
          for (let i = 0; i < 4; i++) S.pop("page", i * 12, 40, { x: -1 + i * 0.6, y: 1.6, z: -0.5 + i * 0.4, w: 0.5, h: 0.6, rise: 1.2, spin: 1.5, pop: false, sfx: i === 0 ? undefined : false });
          S.pop("label", W(0, "winning") - 4, 50, { x: 0, y: 1.15, z: 1.7, w: 0.9, h: 0.2, text: "SMALL STOCKS WIN!", bg: GREEN, col: CREAM, hold: true }); } },
        // 1 · it starts to fail.: whip to the jar hall — one bright jar fades out
        { set: "jars", word: [0, "it"], trans: "whip", dir: 1, light: HALL, coc: 6, cam: CAM.fit([0.23, 4.1, -1.6], { w: 1.6, a0: -6, a1: 2, elev: 4, push: 0.1 }), act: (S, u, f) => {
          jars(E.ss(E.prog(f, S.a + 6, wFail + 8)));
          S.pop("label", wFail - 4, 30, { x: 0.23, y: 4.7, z: -1.2, w: 0.9, h: 0.22, text: "FADING...", bg: RED, col: CREAM, hold: true }); } },
        // 2 · Nineteen eighty-one. A finance study: flash to the print hall — the journal rolls off: 1981
        { set: "press", word: [1, "Nineteen"], trans: "flash", light: PRESS, coc: 3, cam: CAM.fit([0, 1.5, -0.4], { w: 5.2, a0: -14, a1: -6, elev: 8, push: 0.05 }), act: (S, u, f) => {
          spin(f); S.actor("you", { x: 1.2, z: 1.6, expr: "grin", look: -0.5 });
          S.pop("label", wNine - 2, 50, { x: 0, y: 2.9, z: -0.6, w: 1.1, h: 0.42, text: "1981", bg: GOLD, col: INK, hold: true }); } },
        // 3 · shows small companies' stocks beating big ones for decades.: insert on the page — SMALL bar tall, BIG bar short
        { set: "press", word: [1, "small"], lead: 3, light: PRESS, coc: 10, cam: CAM.fit([0, 0.9, 1.9], { w: 0.9, a0: 8, a1: 2, elev: 62, push: 0.08 }), act: (S, u, f) => {
          spin(f, 0.3);
          S.pop("label", wBeat - 2, 50, { x: 0, y: 1.05, z: 1.62, w: 0.6, h: 0.13, text: "SMALL BEAT BIG", bg: GREEN, col: CREAM, hold: true });
          S.pop("label", wDec - 4, 30, { x: 0, y: 1.05, z: 2.2, w: 0.5, h: 0.12, text: "FOR DECADES", bg: INK, col: GOLD, hold: true }); } },
        // 4 · Imagine your boss,: whip to the 1981 office — you at the desk reading the journal
        { set: "office", word: [2, "Imagine"], trans: "whip", dir: -1, light: OFF, coc: 4, cam: CAM.fit([-0.6, 1.3, -0.2], { w: 2.6, a0: 14, a1: 6, elev: 6, push: 0.06 }), act: (S, u, f) => {
          H.term.draw({ ticker: "SMALL STOCKS", t: 1 }); S.actor("you", { x: -0.6, z: 0.15, expr: "smile", prop: "paper", look: 0.2 }); } },
        // 5 · Copycat Carl, buying: Carl bursts in: COPYCAT CARL — "Buy them all!"
        { set: "office", word: [2, "Copycat"], lead: 3, light: OFF, coc: 4, cam: CAM.fit([0.6, 1.35, 0.2], { w: 2.8, a0: -16, a1: -8, elev: 4, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.a + 16); S.actor("carl", { x: E.lerp(2.4, 1.1, k), z: 0.6, mode: k < 1 ? "stroll" : "stand", phase: f * 0.12, expr: "laugh", prop: k < 1 ? undefined : "point", look: -0.4 });
          S.actor("you", { x: -0.4, z: 0.15, expr: "shock", look: 0.5 });
          S.pop("label", W(2, "Carl,") - 4, 40, { x: 1.1, y: 2.35, z: 0.8, w: 1.2, h: 0.28, text: "COPYCAT CARL", bg: "#d8a03a", col: INK, hold: true });
          S.say("Buy them all!", wBuy - 2, 36, { x: 0.3, y: 2.0, z: 0.9, w: 1.1, h: 0.32, tail: "right" }); } },
        // 6 · every small stock in sight.: insert on the green terminal — BUY BUY BUY, dollars fly
        { set: "office", word: [2, "every"], lead: 3, light: OFF, coc: 10, cam: CAM.fit([-0.9, 1.05, -0.85], { w: 0.95, a0: 4, a1: -2, elev: 4, push: 0.1 }), act: (S, u, f) => {
          H.term.draw({ ticker: ["BUY", "BUY BUY", "BUY BUY BUY"][Math.min(2, Math.floor(E.prog(f, S.a, S.b) * 3))], t: 1 });
          for (let i = 0; i < 3; i++) S.pop("dollar", S.a + 4 + i * 6, 20, { x: -1.1 + i * 0.2, y: 1.2, z: -0.7, w: 0.12, h: 0.12, rise: 0.3, sfx: i === 0 ? undefined : false }); } },
        // 7 · Carl copies so much,: dissolve to the photocopier corner — Carl copying everything
        { set: "office", word: [3, "Carl"], trans: "dissolve", light: OFF, coc: 4, cam: CAM.fit([-3.0, 1.3, -2.2], { w: 2.6, a0: 20, a1: 12, elev: 5, push: 0.06 }), act: (S, u, f) => {
          H.copyLight.visible = Math.floor(f / 5) % 2 === 0; S.actor("carl", { x: -3.0, z: -1.7, expr: "grin", prop: "hold", look: -0.4 });
          for (let i = 0; i < 4; i++) S.pop("paper", S.a + i * 6, 18, { x: -2.6, y: 0.9, z: -2.4, w: 0.3, h: 0.3, rise: 0.6, spin: 1, pop: false, sfx: false }); } },
        // 8 · he once photocopied his own lunch.: insert — the tray fills with copies of a sandwich: LUNCH x 8
        { set: "office", word: [3, "photocopied"], lead: 3, light: OFF, coc: 9, cam: CAM.fit([-3.0, 1.15, -2.3], { w: 1.6, a0: 26, a1: 18, elev: 26, push: 0.08 }), act: (S, u, f) => {
          H.copyLight.visible = Math.floor(f / 4) % 2 === 0; const n = Math.floor(8 * E.prog(f, S.a, wLunch)); H.copies.forEach((p, i) => (p.visible = i < n + 1));
          S.actor("carl", { x: -3.25, z: -1.9, expr: f > wLunch ? "laugh" : "grin", prop: "hold", look: 0.4 });
          S.pop("label", wLunch - 2, 30, { x: -2.6, y: 1.55, z: -2.2, w: 0.75, h: 0.2, text: "LUNCH x 8", bg: GOLD, col: INK, hold: true }); } },
        // 9 · Soon money managers everywhere do the same.: whip to the broker street — managers stream to the SMALL STOCKS shop
        { set: "street", word: [4, "Soon"], trans: "whip", dir: 1, light: ST, coc: 3, cam: CAM.fit([0, 1.8, -3], { w: 8, a0: -10, a1: -4, elev: 8, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.b); [["m1", -2.6, 0], ["m2", 2.4, 0.3], ["m3", -1.2, 0.6], ["carl", 1.2, 0.9], ["you", 3.4, 1.2]].forEach(([id, x, o]) =>
            S.actor(id, { x: x * (1 - 0.4 * k), z: E.lerp(4 + o * 2, -3.6 + o * 0.4, k), mode: "march", side: true, flip: x > 0, phase: f * 0.14 + o, expr: "grin" }));
          S.pop("label", wEvery4 - 2, 30, { x: 0, y: 5.2, z: -7.5, w: 2.6, h: 0.55, text: "EVERYONE BUYS", bg: GREEN, col: CREAM, hold: true }); } },
        // 10 · And the small-stock edge shrinks.: insert on the EDGE banner — it shrinks; price tag jumps; SHRINKS!
        { set: "street", word: [5, "And"], light: ST, coc: 6, cam: CAM.fit([0, 2.6, -6.6], { w: 3.4, a0: 8, a1: 2, elev: 2, push: 0.08 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, S.a + 4, wShr + 4)); H.edge.scale.set(1 - 0.7 * k, 1 - 0.7 * k, 1); H.tags[0].visible = k < 0.5; H.tags[1].visible = k >= 0.5;
          S.actor("m1", { x: -1.0, z: -4.6, expr: "smile", look: 0.3 }); S.actor("m2", { x: 1.0, z: -4.6, expr: "smile", look: -0.3 });
          S.kick(wShr, 0.06); S.pop("impact", wShr - 2, 26, { x: 0, y: 4.4, z: -7.2, w: 1.8, h: 0.6, text: "SHRINKS!" }); } },
        // 11 · So did the trick just break?: cut back to the office at dusk — Carl, chin in hand: "Is it broken?"
        { set: "office", word: [6, "So"], trans: "whip", dir: -1, light: K.light("lamp", { hemi: 1.8 }), coc: 5, cam: CAM.fit([-0.3, 1.45, 0.3], { w: 2.0, a0: -8, a1: -2, elev: 3, push: 0.1 }), act: (S, u, f) => {
          H.term.draw({ ticker: "???", t: 1 }); S.actor("carl", { x: -0.2, z: 0.4, expr: "nervous", prop: "chin", look: -0.2 });
          S.say("Is it broken?", W(6, "trick") - 4, 34, { x: -0.55, y: 2.15, z: 0.6, w: 0.85, h: 0.28 });
          S.pop("question", wBreak - 2, 26, { x: 0.35, y: 2.15, z: 0.5, w: 0.3, h: 0.45 }); } },
        // 12 · Two professors later checked ninety-seven: push through the terminal into the firefly-jar hall — all 97 glow
        { set: "jars", word: [7, "Two"], trans: "zoom", light: HALL, coc: 3, cam: CAM.fit([0, 2.0, -0.6], { w: 5.4, a0: -4, a1: 3, elev: 4, push: 0.05 }), act: (S, u, f) => {
          jars(0); S.actor("you", { x: -1.0, z: 1.2, expr: "shock", look: 0.2 }); S.actor("carl", { x: 1.0, z: 1.2, expr: "grin", look: -0.2 });
          S.pop("label", w97 - 2, 50, { x: 0, y: 2.25, z: 1.0, w: 1.5, h: 0.36, text: "97 TRICKS", bg: GOLD, col: INK, hold: true }); } },
        // 13 · published stock tricks.: the big stamp slams down on the shelf: PUBLISHED
        { set: "jars", word: [7, "published"], lead: 3, light: HALL, coc: 7, cam: CAM.fit([0, 3.0, -1.6], { w: 3.0, a0: 10, a1: 4, elev: 6, push: 0.08 }), act: (S, u, f) => {
          jars(0); const k = E.prog(f, S.a, wPub + 6); H.stamp.position.set(0, 8 - 4.6 * k * k, -1.2); S.kick(wPub + 6, 0.12);
          S.pop("impact", wPub + 6, 30, { x: 0, y: 3.4, z: 0.2, w: 1.3, h: 0.42, text: "PUBLISHED" }); } },
        // 14 · After each study came out, the extra returns fell,: dissolve wide — the jars dim row by row
        { set: "jars", word: [8, "After"], trans: "dissolve", light: HALL, coc: 4, cam: CAM.fit([0, 2.2, -1.6], { w: 6.6, a0: -8, a1: -2, elev: 3, push: 0.05 }), act: (S, u, f) => {
          jars(E.ss(E.prog(f, S.a + 10, wFell + 6))); S.actor("you", { x: -0.9, z: 1.2, expr: f > wFell ? "pained" : "neutral", look: 0.2 }); S.actor("carl", { x: 0.9, z: 1.2, expr: f > wFell ? "shock" : "nervous", look: -0.2 });
          S.pop("arrow", wFell - 2, 30, { x: 2.6, y: 2.6, z: -0.8, w: 0.4, h: 0.7, dir: "down" }); } },
        // 15 · on average, fifty-eight percent.: close on Carl in the dim glow: -58%
        { set: "jars", word: [8, "on"], lead: 2, light: HALL, coc: 8, cam: CAM.fit([0.8, 1.45, 1.2], { w: 1.8, a0: -10, a1: -4, elev: 4, push: 0.1 }), act: (S, u, f) => {
          jars(1); S.actor("carl", { x: 0.9, z: 1.2, expr: "shock", prop: "shrug", look: -0.3 });
          S.kick(w58, 0.08); S.pop("impact", w58 - 2, 36, { x: 0.4, y: 2.25, z: 1.4, w: 1.0, h: 0.42, text: "-58%" }); S.pop("sweat", w58 + 4, 24, { x: 1.15, y: 1.95, z: 1.4, w: 0.14, h: 0.14 }); } },
        // 16 · You see, it's like a secret fishing spot.: whip to a quiet mountain lake at dawn — you alone in a boat, fish jumping
        { set: "lake", word: [9, "You"], trans: "whip", dir: 1, light: DAWN, coc: 3, cam: CAM.fit([0, 1.0, -6], { w: 5.0, a0: -10, a1: -4, elev: 8, push: 0.05 }), act: (S, u, f) => {
          boats(1, f); fishJump(f, 3, 0.5, -7.5); S.actor("you", { x: 0, y: 0.35, z: -6, mode: "sit", expr: "grin", look: 0.2 });
          S.pop("label", wSpot - 4, 34, { x: 0, y: 2.4, z: -6, w: 1.6, h: 0.36, text: "SECRET SPOT", bg: GOLD, col: INK, hold: true }); } },
        // 17 · Post it online,: on the dock a sign springs up — BEST FISH HERE! — hearts pop
        { set: "lake", word: [10, "Post"], lead: 2, light: DAWN, coc: 6, cam: CAM.fit([-2.0, 1.6, -1.2], { w: 2.6, a0: 18, a1: 10, elev: 4, push: 0.08 }), act: (S, u, f) => {
          boats(1, f); H.post.visible = true; const k = E.back(E.prog(f, S.a, S.a + 10)); H.post.scale.set(1, Math.max(0.01, k), 1);
          for (let i = 0; i < 4; i++) S.pop("heart", S.a + 8 + i * 5, 24, { x: -2.8 + i * 0.4, y: 3.1, z: -1.0, w: 0.25, h: 0.25, rise: 0.6, sfx: i === 0 ? undefined : false }); } },
        // 18 · and by Saturday the lake is full of boats.: dissolve to Saturday — the lake packed with boats: SATURDAY
        { set: "lake", word: [10, "by"], trans: "dissolve", light: SAT, coc: 3, cam: lakeWide, act: (S, u, f) => {
          H.post.visible = true; boats(10, f); fishJump(f, 2, 0.5, -11);
          S.pop("label", wSat - 2, 44, { x: 0, y: 3.4, z: -9, w: 2.6, h: 0.6, text: "SATURDAY", bg: RED, col: CREAM, hold: true }); } },
        // 19 · Every new buyer pushes prices up,: whip to the broker street, golden — buyers file in, the price tag jumps $2 -> $5 -> $9
        { set: "street", word: [11, "Every"], trans: "whip", dir: -1, light: ST2, coc: 5, cam: CAM.fit([0, 1.6, -4.6], { w: 3.6, a0: -8, a1: -2, elev: 4, push: 0.07 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wUp + 4); H.edge.scale.set(0.3, 0.3, 1); H.tags.forEach((p, i) => (p.visible = i === Math.min(2, Math.floor(k * 3))));
          [["m1", -1.4], ["m3", 1.4], ["m2", -0.5]].forEach(([id, x], i) => S.actor(id, { x, z: -3.9 + i * 0.25, expr: "grin", prop: "point", look: -x * 0.3 }));
          S.pop("arrow", wUp - 4, 30, { x: 0.7, y: 1.7, z: -5.2, w: 0.3, h: 0.55, dir: "up" }); S.kick(wUp, 0.05); } },
        // 20 · so fewer bargains are left.: insert on the BARGAINS crate — coins vanish one by one, you shrug
        { set: "street", word: [11, "so"], lead: 2, light: ST2, coc: 9, cam: CAM.fit([1.7, 1.2, -4.9], { w: 1.8, a0: 20, a1: 14, elev: 16, push: 0.1 }), act: (S, u, f) => {
          H.edge.scale.set(0.3, 0.3, 1); H.tags.forEach((p, i) => (p.visible = i === 2)); const n = 6 - Math.floor(6 * E.prog(f, S.a + 4, wLeft)); H.goods.forEach((g, i) => (g.visible = i < Math.max(1, n)));
          S.actor("you", { x: 2.6, z: -4.4, expr: f > wLeft ? "pained" : "nervous", prop: "shrug", look: -0.5 });
          S.pop("label", wFewer - 2, 40, { x: 1.8, y: 1.75, z: -4.7, w: 0.9, h: 0.22, text: "FEWER BARGAINS", bg: INK, col: GOLD, hold: true }); } },
        // 21 · And the tricks that looked best on paper: whip to the jar hall — the top row glows brightest
        { set: "jars", word: [12, "And"], trans: "whip", dir: 1, light: HALL, coc: 5, cam: CAM.fit([0, 3.8, -1.6], { w: 4.2, a0: -6, a1: 0, elev: 4, push: 0.06 }), act: (S, u, f) => {
          jars(0); S.pop("label", wBest - 2, 40, { x: 0, y: 4.65, z: -1.0, w: 1.4, h: 0.3, text: "LOOKED BEST", bg: GOLD, col: INK, hold: true }); } },
        // 22 · lost the most.: the top row crashes darkest; Carl's jaw drops: LOST MOST
        { set: "jars", word: [12, "lost"], lead: 3, light: HALL, coc: 6, cam: CAM.fit([0.4, 2.8, -0.2], { w: 3.6, a0: 12, a1: 6, elev: 8, push: 0.07 }), act: (S, u, f) => {
          jars(E.ss(E.prog(f, S.a, wMost))); S.actor("carl", { x: 0.6, z: 1.2, expr: f > wMost - 4 ? "shock" : "nervous", look: -0.3 });
          S.kick(wMost, 0.08); S.pop("impact", wMost - 2, 28, { x: 0.3, y: 3.6, z: 0.6, w: 1.4, h: 0.45, text: "LOST MOST" }); } },
        // 23 · The fish never stopped biting.: whip to the lake — a fish leaps at your line, you grin
        { set: "lake", word: [13, "The"], trans: "whip", dir: -1, light: SAT, coc: 5, cam: CAM.fit([0, 1.0, -6], { w: 2.6, a0: -12, a1: -6, elev: 6, push: 0.08 }), act: (S, u, f) => {
          boats(10, f); fishJump(f, 3, 0.2, -6.6); S.actor("you", { x: 0, y: 0.35, z: -6, mode: "sit", expr: "grin", look: 0.3 });
          S.pop("label", wBiting - 4, 26, { x: 0, y: 2.25, z: -5.6, w: 1.3, h: 0.3, text: "STILL BITING", bg: GREEN, col: CREAM, hold: true }); } },
        // 24 · There were just too many boats.: wide — boats jostle in on you; on "boats." they crash together: BONK!
        { set: "lake", word: [13, "There"], lead: 2, light: SAT, coc: 3, cam: CAM.fit([0, 1.0, -6.5], { w: 4.2, a0: 6, a1: 0, elev: 8, push: 0.06 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, S.a, wBoats)); boats(10, f); H.boats.forEach((g, i) => { if (i === 0) return; const b = g.userData.base.p; g.position.x = E.lerp(b.x, b.x * 0.35, k); g.position.z = E.lerp(b.z, -6 + (b.z + 6) * 0.25, k); });
          const hit = f >= wBoats; S.actor("you", { x: 0, y: 0.35, z: -6, mode: hit ? "fall" : "sit", expr: hit ? "dazed" : "nervous", look: 0 });
          S.say("My spot!", W(13, "too") - 4, 30, { x: -0.8, y: 2.1, z: -5.6, w: 0.9, h: 0.3 });
          S.kick(wBoats, 0.35); S.pop("impact", wBoats, 30, { x: 0.2, y: 2.3, z: -5.8, w: 1.4, h: 0.55, text: "BONK!", sfx: "kick" }); S.pop("puff", wBoats, 24, { x: 0, y: 0.4, z: -5.8, w: 2.4, h: 1.0 }); } },
        // 25 · Would you trust a famous strategy?: calm end shot — you on the dock at the crowded lake, smiling, pointing up
        { set: "lake", word: [14, "Would"], light: SAT, steady: true, cam: CAM.fit([0, 1.65, 0.6], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          boats(10, f); S.actor("you", { x: 0, y: 0.7, z: 0.6, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
