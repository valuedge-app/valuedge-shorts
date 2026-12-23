// "The Inventor Forgot His Hedge" — Alfred Winslow Jones (1900-1989), sociologist and Fortune writer, started the first "hedged fund",
// A.W. Jones & Co., in 1949 at 48 with $100,000 ($40,000 his own): buy the stocks you like, sell short the ones you don't, borrow to bet
// bigger, keep 20% of profits (Fortune 1966; Wikipedia; Mallaby via CFR). Ten years to May 1966: +670% vs +358% for the best mutual fund.
// After Fortune's 1966 story at least 130 copycats opened; in the bull market the short side shrank ("overleveraged and under-hedged",
// commoncog; "too little, too late", Fortune 1970). Fiscal year to May 1970: Jones lost 35.3% while the S&P 500 fell 23.4% (Wikipedia).
// Invented for illustration: Copycat Cal ("you"), the pressman, the sailboat/keel analogy and every set and sign. Jones is a respectful
// cartoon of a deceased historical figure. No living person, no logo.
// Worlds: Jones's small 1949 Manhattan office (green wallpaper, typewriter, chart board, a window on the skyline); a navy LONG/SHORT stage;
// a sunny sea in cutaway (a sailboat whose keel shows under the waterline) that turns to storm; a 1966 magazine print shop with a
// rolling press; a 1960s office of identical copycat desks.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f9a5a", NAVY = "#1e2a4a", SEA = "#2f7fc0";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.74; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  const cover = (B) => { const cv = document.createElement("canvas"); cv.width = 512; cv.height = 680; const c = cv.getContext("2d");
    c.fillStyle = "#f4ead0"; c.fillRect(0, 0, 512, 680); c.fillStyle = RED; c.fillRect(0, 0, 512, 120); c.fillStyle = CREAM; c.font = "bold 70px Georgia, serif"; c.textAlign = "center"; c.fillText("1966", 256, 86);
    c.fillStyle = INK; c.font = "bold 54px Georgia, serif"; ["THE JONES", "NOBODY", "KEEPS UP", "WITH"].forEach((t, i) => c.fillText(t, 256, 220 + i * 70));
    c.fillStyle = "#2f7fc0"; c.beginPath(); c.moveTo(150, 600); c.lineTo(256, 470); c.lineTo(256, 600); c.fill(); c.fillStyle = "#7a4a2c"; c.fillRect(120, 600, 280, 30); return tex(B, cv); };

  // a sailboat seen side-on: hull, mast, a triangular sail (scalable) and a keel (scalable) hanging under the waterline
  const boat = (B, x, z, s, hullCol) => {
    const g = B.dyn(B.grp(x, 0, z, 0, s));
    B.box(3.2, 0.55, 1.0, hullCol, 0, -0.25, 0, { in: g }); B.box(3.3, 0.08, 1.04, CREAM, 0, 0.26, 0, { in: g }); B.box(0.9, 0.35, 0.9, "#f4efe2", -0.9, 0.3, 0, { in: g });
    B.cyl(0.06, 0.07, 3.4, "#7a4a2c", 0.1, 0.3, 0, { in: g });
    const sail = B.dyn(B.grp(0.18, 0.55, 0.05, 0, 1)); g.add(sail);
    const sh = new B.THREE.Shape([new B.THREE.Vector2(0, 0), new B.THREE.Vector2(0, 2.9), new B.THREE.Vector2(1.5, 0)]);
    const sm = new B.THREE.Mesh(new B.THREE.ShapeGeometry(sh), new B.THREE.MeshToonMaterial({ color: "#fff8e8", side: B.THREE.DoubleSide })); sail.add(sm);
    const keel = B.dyn(B.grp(0.2, -0.25, 0, 0, 1)); g.add(keel); B.box(0.18, 1.5, 0.5, "#ffb21a", 0, -1.5, 0, { in: keel }); B.ball(0.2, "#ff7a1a", 0, -1.5, 0, { in: keel, sx: 2.2 });
    return { g, sail, keel };
  };

  return {
    cast: {
      jones: { jacket: "#5a5e6a", pants: "#3a3d46", boots: "#2a1a14", hat: "hair", hair: "#8a7a6a", skin: "#f0c8a4", buttons: "#f4f0e4" },
      cal: { jacket: "#d8962a", pants: "#4a3a2a", boots: "#2a1a14", hat: "hair", hair: "#3a2414", skin: "#e8b890", buttons: "#2a2a2a" },
      press: { jacket: "#4a6a8a", pants: "#2a2a3a", boots: "#1a1a20", hat: "cap", cap: RED, skin: "#a8704a" },
    },
    sets: {
      // Jones's small 1949 Manhattan office: green wallpaper, desk, typewriter, a wooden chart board, a bookshelf, a skyline window
      office: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#3f6a5a", floor: "floor:#9a6b42", w: 6.4, d: 5, h: 3.0, windows: [-1.9], door: false });
        B.prop.desk({ x: 0.3, z: -1.2, w: 2.0 });
        B.box(0.5, 0.14, 0.36, "#2a2a30", 0.1, 0.81, -1.15); B.cyl(0.05, 0.05, 0.5, "#1a1a20", 0.1, 1.0, -1.28, { rz: PI / 2 }); B.plate(0.4, 0.3, "#f8f2e2", 0.1, 1.14, -1.3, { d: 0.01 });
        B.prop.lamp({ kind: "desk", x: 1.0, y: 0.81, z: -1.35, intensity: 4 });
        H.cash = B.dyn(B.grp(-0.45, 0.81, -1.05, 0, 1)); for (let i = 0; i < 10; i++) B.box(0.26, 0.07, 0.14, "#6aa86a", -0.14 + (i % 2) * 0.28, Math.floor(i / 2) * 0.075, 0, { in: H.cash });
        H.board = B.prop.screen({ x: 1.6, y: 1.05, z: -2.42, w: 1.5, h: 1.0, y0: 0, frame: "#6a4a2a", bg: "#f4ead0", line: GREEN });
        B.prop.shelf({ x: 2.6, z: -2.3, w: 1.0, h: 2.2 }); B.prop.clock({ x: -0.5, y: 2.35, z: -2.45, r: 0.24 });
        H.cal = B.plate(0.5, 0.62, fit(B, "JAN", CREAM, INK, 0.5, 0.62, 1), 0.55, 2.1, -2.46, { d: 0.02 }); H.cal0 = B.plate(0.01, 0.01, fit(B, "1949", CREAM, INK, 0.5, 0.62, 1), 0.55, 2.1, -2.46, { d: 0.02 });
        B.lamp(0, 2.6, 0.4, "#ffe8c0", 1.0, 10);
      },
      // navy LONG/SHORT stage: green bars of the stocks you love, red bars of the ones you hate, a BORROWED money bag
      stage: (B) => {
        B.set.stage({ floor: "#2a3a5e", back: NAVY, r: 24 });
        H.long = B.prop.bars3d({ x: -1.7, z: -1.2, vals: [0.45, 0.6, 0.75], cols: [GREEN], h: 2.2, bw: 0.42, gap: 0.14 });
        H.short = B.prop.bars3d({ x: 1.7, z: -1.2, vals: [0.75, 0.6, 0.45], cols: [RED], h: 2.2, bw: 0.42, gap: 0.14 });
        for (const x of [-1.7, 1.7]) B.box(1.9, 0.1, 0.7, "#e8dcc0", x, 0, -1.2);
        B.plate(1.6, 0.42, fit(B, "LOVE: BUY", GREEN, CREAM, 1.6, 0.42, 1), -1.7, 3.35, -1.2, { d: 0.03 });
        B.plate(1.6, 0.42, fit(B, "HATE: SHORT", RED, CREAM, 1.6, 0.42, 1), 1.7, 3.35, -1.2, { d: 0.03 });
        H.bag = B.dyn(B.prop.moneyBag({ x: -1.7, y: 4, z: -0.4, size: 0.9 }));
        H.bagTag = B.dyn(B.grp(-1.7, 4, -0.0, 0, 1)); B.plate(1.1, 0.26, fit(B, "BORROWED", GOLD, INK, 1.1, 0.26, 1), 0, 0, 0, { in: H.bagTag, d: 0.02 });
        B.lamp(0, 6, 4, "#e0e8ff", 1.0, 30); B.lamp(0, 3, 1, "#ffe8b0", 0.7, 8);
      },
      // the sea in cutaway: a translucent slab of water shows the hero boat's keel; behind it the open ocean and a copycat fleet
      sea: (B) => {
        const T3 = B.THREE;
        const ocean = new T3.Mesh(new T3.PlaneGeometry(600, 300), new T3.MeshToonMaterial({ color: SEA })); ocean.rotation.x = -PI / 2; ocean.position.set(0, -0.02, -151.3); B.G.add(ocean);
        const slab = new T3.Mesh(new T3.BoxGeometry(40, 2.8, 2.6), new T3.MeshToonMaterial({ color: "#4aa0e0", transparent: true, opacity: 0.2, depthWrite: false })); slab.position.set(0, -1.42, 0); slab.renderOrder = 2; B.G.add(slab);
        B.box(40, 2.9, 0.05, "#0f2a52", 0, -2.9, -1.32, { cast: false }); B.box(40, 0.1, 2.6, "sand:#d8c08a", 0, -2.9, 0, { cast: false });
        for (let i = 0; i < 7; i++) B.ball(0.22, "#3a8a5a", -4 + i * 1.4, -2.75, -1.0 + (i % 2) * 0.4, { sy: 1.6 });
        H.hero = boat(B, 0, 0, 1, "#c8402e");
        H.fleet = []; for (let i = 0; i < 5; i++) H.fleet.push(boat(B, -9 + i * 4.4, -9 - (i % 2) * 3, 0.9, ["#2f5fb5", "#e0a030", "#5a9a4a", "#8a3a8a", "#2a8a8a"][i]));
        for (let i = 0; i < 4; i++) B.prop.cloud3d({ x: -14 + i * 9, y: 9 + (i % 2) * 2, z: -40 - i * 6, seed: i });
        H.cloudsDark = []; for (let i = 0; i < 4; i++) { const c = B.dyn(B.grp(-10 + i * 7, 7.5, -16, 0, 1.4)); for (let k = 0; k < 4; k++) B.ball(1.1, "#5a6070", (k - 1.5) * 1.1, (k % 2) * 0.4, 0, { in: c, sy: 0.7 }); H.cloudsDark.push(c); }
      },
      // a 1966 magazine print shop: a long conveyor, a rolling press drum, magazine covers sliding out
      press: (B) => {
        B.set.room({ style: "factory", w: 9, d: 6, h: 3.6, door: false });
        B.box(7, 0.85, 1.0, "metal:#5a6470", 0, 0, -1.4); B.box(7.1, 0.06, 1.05, "#2a2d36", 0, 0.85, -1.4);
        H.drum = B.dyn(B.grp(-2.6, 1.35, -1.4, 0, 1)); B.cyl(0.45, 0.45, 1.1, "metal:#8a929c", 0, 0, 0, { in: H.drum, rx: PI / 2 }); B.box(0.9, 0.1, 0.12, "#2a2d36", 0, 0.42, 0.56, { in: H.drum });
        B.box(1.4, 1.6, 1.4, "metal:#3a4a5a", -3.4, 0, -1.4);
        const ct = cover(B); H.mags = []; for (let i = 0; i < 6; i++) { const g = B.dyn(B.grp(0, 0.9, -1.4, 0, 1)); const p = B.plate(0.6, 0.8, ct, 0, 0, 0, { in: g, d: 0.02 }); p.rotation.x = -1.25; H.mags.push(g); }
        H.stack = B.dyn(B.grp(3.2, 0.9, -1.4, 0, 1)); for (let i = 0; i < 8; i++) B.box(0.62, 0.03, 0.82, i % 2 ? "#f4ead0" : RED, 0, i * 0.035, 0, { in: H.stack });
        B.lamp(0, 3.2, 0, "#fff4dc", 1.1, 12); B.lamp(-2.5, 2.5, -1, "#ffd8a0", 0.6, 6);
      },
      // a 1960s office of identical copycat desks, each with a rising chart and a HEDGE FUND number on the wall
      copy: (B) => {
        B.set.room({ style: "modern", wall: "plaster:#e8dcc0", floor: "tiles:#c8b88a:#a8986a", w: 9, d: 6, h: 3.2, door: false });
        H.scr = []; for (let i = 0; i < 4; i++) { const x = -2.7 + i * 1.8; B.prop.desk({ x, z: -1.5, w: 1.3, col: "floor:#a87a4a" });
          H.scr.push(B.prop.screen({ x, y: 0.81, z: -1.75, w: 0.62, h: 0.44, y0: 0.1, stand: true, frame: "#3a3d46" }));
          B.plate(1.2, 0.34, fit(B, ["HEDGE FUND #47", "HEDGE FUND #88", "HEDGE FUND #112", "HEDGE FUND #130"][i], ["#d8962a", "#2f5fb5", "#5a9a4a", RED][i], CREAM, 1.2, 0.34, 1), x, 2.5, -2.96, { d: 0.02 }); }
        B.lamp(0, 3.0, 0.5, "#f4f8ff", 1.0, 12);
      },
    },
    shots: (() => {
      const LAMP = K.light("lamp", { hemi: 1.6 }), GOLDEN = K.light("golden", { hemi: 1.55 }), NIGHTO = K.light("night", { hemi: 1.5 }), STAGE = K.backdrop(NAVY, { hemi: 1.5 });
      const SUN = K.light("noon", { hemi: 1.5 }), STORM = K.light("storm", { hemi: 1.45 }), PRESS = K.light("interior", { hemi: 1.55 }), OFFICE = K.light("office", { hemi: 1.55 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      // sea helper: hero boat pose; o.sail (scale), o.keel (scale 0..1), o.tilt (rad), o.x, fleet pose, storm clouds
      const sea = (S, f, o = {}) => { const h = H.hero, amp = o.storm ? 0.09 : 0.03;
        h.g.position.x = o.x ?? 0; h.g.position.y = amp * Math.sin(f * (o.storm ? 0.22 : 0.12)); h.g.rotation.z = (o.tilt ?? 0) + amp * 0.8 * Math.sin(f * (o.storm ? 0.18 : 0.1) + 1);
        const sl = o.sail ?? 1; h.sail.scale.set(sl, sl, 1); h.keel.scale.y = Math.max(0.05, o.keel ?? 1);
        H.fleet.forEach((b, i) => { b.g.position.y = amp * Math.sin(f * 0.13 + i); const fs = o.fleetSail ?? 1; b.sail.scale.set(fs, fs, 1); b.keel.scale.y = Math.max(0.05, o.fleetKeel ?? 1);
          b.g.rotation.z = (o.fleetTilt ? o.fleetTilt(i) : 0) + amp * 0.6 * Math.sin(f * 0.11 + i * 2); b.g.position.x = -9 + i * 4.4 + (o.fleetDrift ?? 0) * f * 0.02; });
        H.cloudsDark.forEach((c) => (c.visible = !!o.storm));
        if (o.who !== false) S.actor(o.who ?? "jones", { x: (o.x ?? 0) - 1.05, y: 0.62 + h.g.position.y, z: 0.1, expr: o.expr ?? "smile", prop: o.prop, look: o.look ?? 0.2, tilt: (h.g.rotation.z * 180) / PI * 0.8, key: "boat" }); };
      const mags = (f, run = 1) => H.mags.forEach((g, i) => { const x = -2.1 + (((f * 0.06 * run + i * 0.9) % 5.4)); g.position.x = x; g.visible = x < 2.9; });
      const scr = (o = {}) => H.scr.forEach((s, i) => s.draw({ t: o.t ?? 1, label: o.label ?? "", curve: o.curve ?? ((q) => 0.1 + 0.8 * q), ck: o.ck, down: !!o.down, bg: o.bg }));
      const cals = (S, o = {}) => [0, 1, 2, 3].forEach((i) => S.actor("cal", { x: -2.7 + i * 1.8, z: -0.75, expr: o.expr ?? "grin", prop: o.prop ?? (i % 2 ? "point" : "hold"), look: o.look ?? 0, key: "c" + i, phase: i }));
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 62)), x = -2.4 + 2.6 * k; return { p: [x + 1.2, 1.4, 7.6 - 0.8 * k], t: [x + 0.3, 0.9, 0], fov: 44 }; };
      const wBig = W(4, "bigger."), wOne = W(5, "one."), wThird = W(6, "third"), wKeel = W(7, "keel"), wStorm = W(8, "storm."), wFam = W(9, "famous,"), wHund = W(9, "hundred"),
        wQ = W(11, "quarter."), wT2 = W(12, "third."), wToo = W(13, "too.");

      return [
        // 0 · The man who invented the hedge fund: frame 0, the camera races alongside a red sailboat on a sunny sea; Jones at the helm
        { set: "sea", f: 0, light: SUN, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { const k = E.ss(E.prog(f, 0, 62)); sea(S, f, { x: -2.4 + 2.6 * k, expr: "grin", prop: "point", look: 0.4 });
          S.pop("speed", 2, 40, { x: -3.6 + 2.6 * k, y: 0.6, z: 0.6, w: 1.4, h: 0.6, sfx: "whoosh" }); titled(S, hookCam(f), "HE FORGOT HIS OWN HEDGE"); } },
        // 0b · forgot to hedge.: close under the waterline — the keel is a stub; a question mark pops
        { set: "sea", word: [0, "forgot"], light: SUN, steady: true, coc: 9, cam: CAM.fit([0.3, -0.7, 0], { h: 3.6, a0: 10, a1: 4, elev: 2, push: 0.1 }), act: (S, u, f) => { sea(S, f, { x: 0, keel: 0.25, expr: "nervous", prop: "shrug" });
          S.pop("label", W(0, "hedge.", 1) - 2, 30, { x: 0.2, y: -1.1, z: 1.4, w: 0.9, h: 0.26, text: "HEDGE?", bg: RED, col: CREAM, hold: true }); S.pop("question", W(0, "hedge.", 1), 26, { x: 1.0, y: -0.6, z: 1.4, w: 0.3, h: 0.45 }); } },
        // 1 · Meet Alfred Jones,: whip into his 1949 office — Jones at the desk, his name card pops
        { set: "office", word: [1, "Meet"], trans: "whip", dir: 1, light: LAMP, coc: 3, cam: CAM.fit([-0.3, 1.25, -1.0], { w: 3.0, a0: -14, a1: -4, elev: 6, push: 0.1 }), act: (S, u, f) => { H.board.draw({ t: 0.1, label: "", bg: "#f4ead0" });
          S.actor("jones", { x: -0.85, z: -0.7, expr: "smile", prop: "wave", wave: 0.5 + 0.5 * Math.sin(f * 0.3), look: 0 }); S.pop("label", W(1, "Alfred") - 2, 40, { x: -0.3, y: 2.3, z: -0.9, w: 1.3, h: 0.3, text: "ALFRED W. JONES", bg: GOLD, col: INK, hold: true }); } },
        // 2 · a sociologist: insert at the bookshelf, Jones with a thick book
        { set: "office", word: [1, "a"], light: LAMP, coc: 9, cam: CAM.fit([2.2, 1.4, -1.9], { w: 1.7, a0: -20, a1: -10, elev: 4, push: 0.12 }), act: (S, u, f) => { S.actor("jones", { x: 2.0, z: -1.7, expr: "stern", prop: "paper", look: 0.4 });
          S.pop("label", W(1, "sociologist") - 2, 30, { x: 2.3, y: 2.35, z: -1.6, w: 1.1, h: 0.26, text: "SOCIOLOGIST", bg: CREAM, col: INK, hold: true }); } },
        // 3 · and magazine writer.: close on the typewriter, pages fly
        { set: "office", word: [1, "and"], light: LAMP, steady: true, coc: 11, cam: CAM.fit([-0.25, 1.2, -1.0], { w: 1.7, a0: 18, a1: 10, elev: 10, push: 0.1 }), act: (S, u, f) => { S.actor("jones", { x: -0.6, z: -0.75, expr: "grin", prop: "hold", look: 0.4 });
          S.pop("page", W(1, "magazine"), 22, { x: -0.2, y: 1.5, z: -1.0, w: 0.5, h: 0.5 }); S.pop("label", W(1, "writer.") - 2, 28, { x: 0.4, y: 1.62, z: -0.9, w: 1.0, h: 0.22, text: "MAGAZINE WRITER", bg: RED, col: CREAM, hold: true }); } },
        // 4 · In nineteen forty-nine, at forty-eight,: the office wide, the calendar reads 1949
        { set: "office", word: [2, "In"], trans: "dissolve", light: LAMP, coc: 4, cam: CAM.fit([-0.1, 1.4, -1.3], { w: 3.4, a0: 8, a1: 0, elev: 6, push: 0.08 }), act: (S, u, f) => { H.cash.scale.y = 0.05;
          S.actor("jones", { x: -0.85, z: -0.7, expr: "smile", prop: "chin" }); S.pop("label", W(2, "nineteen"), 40, { x: 0.55, y: 2.65, z: -2.2, w: 0.7, h: 0.3, text: "1949", bg: GOLD, col: INK, hold: true }); S.pop("label", W(2, "forty-eight,"), 34, { x: -0.85, y: 2.15, z: -0.6, w: 0.8, h: 0.26, text: "AGE 48", bg: GOLD, col: INK, hold: true }); } },
        // 5 · he raised a hundred thousand dollars.: insert, the cash pile grows on the desk; $100,000 stamps on "dollars."
        { set: "office", word: [2, "he"], light: LAMP, steady: true, coc: 11, cam: CAM.fit([-0.3, 1.0, -1.1], { w: 1.5, a0: -16, a1: -6, elev: 18, push: 0.12 }), act: (S, u, f) => { H.cash.scale.y = 0.05 + 0.95 * E.back(E.prog(f, S.a, W(2, "dollars."))); S.kick(W(2, "dollars."), 0.08);
          S.pop("impact", W(2, "dollars."), 30, { x: -0.3, y: 1.55, z: -0.9, w: 0.9, h: 0.35, text: "$100,000", hold: true }); S.pop("coin", W(2, "hundred"), 16, { x: 0.1, y: 1.3, z: -0.9, w: 0.3, h: 0.3 }); } },
        // 6 · His trick sounded backwards:: push through the chart board into the navy LONG/SHORT stage
        { set: "stage", word: [3, "His"], trans: "zoom", light: STAGE, coc: 4, cam: CAM.fit([0, 1.4, -0.8], { w: 4.0, a0: -8, a1: 2, elev: 6, push: 0.06 }), act: (S, u, f) => { H.long.grow(0.3); H.short.grow(0.3); H.bag.visible = false; H.bagTag.visible = false;
          S.actor("jones", { x: 0, z: 0.0, expr: "grin", prop: "shrug" }); S.pop("label", W(3, "backwards:"), 30, { x: 0, y: 2.4, z: 0.1, w: 1.3, h: 0.3, text: "BACKWARDS?", bg: GOLD, col: INK, hold: true }); } },
        // 7 · buy the stocks you love,: the green bars rise, hearts pop
        { set: "stage", word: [3, "buy"], light: STAGE, coc: 5, cam: CAM.fit([-1.7, 1.4, -1.2], { w: 2.8, a0: -14, a1: -6, elev: 4, push: 0.1 }), act: (S, u, f) => { H.long.grow(0.3 + 0.7 * E.back(E.prog(f, S.a, S.a + 14))); H.short.grow(0.3); H.bag.visible = false; H.bagTag.visible = false;
          S.pop("heart", W(3, "love,"), 22, { x: -1.7, y: 2.4, z: -0.8, w: 0.5, h: 0.5 }); S.pop("arrow", W(3, "stocks"), 22, { x: -0.7, y: 2.2, z: -0.8, w: 0.4, h: 0.7, dir: "up" }); } },
        // 8 · sell short the ones you hate.: the red bars, an arrow down; Jones points
        { set: "stage", word: [3, "sell"], trans: "whip", dir: 1, light: STAGE, coc: 5, cam: CAM.fit([1.4, 1.4, -1.0], { w: 3.0, a0: 12, a1: 4, elev: 4, push: 0.1 }), act: (S, u, f) => { H.long.grow(1); H.short.grow(1); H.bag.visible = false; H.bagTag.visible = false;
          S.actor("jones", { x: 0.2, z: 0.1, expr: "stern", prop: "point", look: 0.6 }); S.pop("arrow", W(3, "short"), 24, { x: 2.7, y: 2.2, z: -0.8, w: 0.4, h: 0.7, dir: "down" }); S.pop("label", W(3, "hate."), 26, { x: 1.7, y: 2.75, z: -0.8, w: 1.1, h: 0.26, text: "SHORT", bg: RED, col: CREAM, hold: true }); } },
        // 9 · Then borrow, and bet bigger.: a BORROWED money bag drops on the green side, the bars jump; x2
        { set: "stage", word: [4, "Then"], light: STAGE, coc: 3, cam: CAM.fit([-0.6, 1.8, -1.0], { w: 4.6, a0: 6, a1: -2, elev: 6, push: 0.08 }), act: (S, u, f) => { const d = E.easeIn(E.prog(f, W(4, "borrow,") - 4, W(4, "bet"))); H.bag.visible = true; H.bagTag.visible = true;
          H.bag.position.y = 4.2 - 3.0 * d; H.bagTag.position.y = 4.9 - 3.0 * d; H.long.grow(1 + 0.6 * E.back(E.prog(f, wBig - 4, wBig + 6))); H.short.grow(1);
          S.actor("jones", { x: 0.3, z: 0.3, expr: f > wBig ? "laugh" : "grin", prop: "up" }); S.kick(wBig, 0.1); S.pop("impact", wBig, 28, { x: -1.7, y: 3.9, z: -0.6, w: 0.7, h: 0.4, text: "BIGGER!", hold: true }); } },
        // 10 · Over ten years, he beat the best mutual fund: golden years later, the chart board climbs; Jones laughing
        { set: "office", word: [5, "Over"], trans: "whip", dir: -1, light: GOLDEN, coc: 4, cam: CAM.fit([0.6, 1.4, -1.4], { w: 3.3, a0: 12, a1: 4, elev: 4, push: 0.08 }), act: (S, u, f) => { H.cash.scale.y = 1; H.cal.visible = false;
          H.board.draw({ t: E.ss(E.prog(f, S.a, S.a + 50)), label: "JONES +670%", bg: "#f4ead0", curve: (q) => 0.06 + 0.88 * q * q, ck: "j" });
          S.actor("jones", { x: -0.2, z: -0.7, expr: "laugh", prop: "point", look: 0.6 }); S.pop("label", W(5, "ten"), 34, { x: 1.6, y: 2.4, z: -2.2, w: 1.0, h: 0.24, text: "10 YEARS", bg: CREAM, col: INK, hold: true }); } },
        // 11 · almost two to one.: close on the board, two labels and a stamp
        { set: "office", word: [5, "almost"], light: GOLDEN, steady: true, coc: 10, cam: CAM.fit([1.6, 1.55, -2.4], { w: 1.8, a0: -6, a1: 2, elev: 0, push: 0.1 }), act: (S, u, f) => { H.board.draw({ t: 1, label: "JONES +670%", bg: "#f4ead0", curve: (q) => 0.06 + 0.88 * q * q, ck: "j" });
          S.pop("label", W(5, "almost"), 40, { x: 1.6, y: 1.25, z: -2.2, w: 1.1, h: 0.2, text: "BEST FUND +358%", bg: "#cfe0f0", col: INK, hold: true }); S.kick(wOne, 0.1); S.pop("impact", wOne, 26, { x: 2.1, y: 2.25, z: -2.1, w: 0.7, h: 0.36, text: "2 : 1", hold: true }); } },
        // 12 · So how did he lose over a third in one year?: night office, the board line crashes red; Jones stunned
        { set: "office", word: [6, "So"], trans: "whip", dir: 1, light: NIGHTO, coc: 6, cam: CAM.fit([0.5, 1.4, -1.4], { w: 2.6, a0: -10, a1: -2, elev: 4, push: 0.12 }), act: (S, u, f) => { H.cal.visible = false;
          H.board.draw({ t: E.ss(E.prog(f, S.a, wThird + 6)), label: f > wThird ? "-35%" : "", bg: "#f4ead0", curve: (q) => 0.85 - 0.55 * q * q, ck: "c", down: true });
          S.actor("jones", { x: -0.3, z: -0.7, expr: f > wThird ? "shock" : "nervous", prop: "chin", look: 0.5 }); S.pop("question", W(6, "year?") - 4, 30, { x: -0.3, y: 2.35, z: -1.5, w: 0.3, h: 0.45, hold: true }); } },
        // 13 · You see, a hedge is the keel under a sailboat.: whip to the sunny sea in cutaway; the keel lights up
        { set: "sea", word: [7, "You"], trans: "whip", dir: -1, light: SUN, coc: 3, cam: CAM.fit([0.4, 0.5, 0], { h: 6.2, a0: 10, a1: 4, elev: 3, push: 0.05 }), act: (S, u, f) => { sea(S, f, { who: "cal", expr: "smile", prop: "point", look: -0.3 });
          S.pop("label", wKeel - 2, 40, { x: 0.3, y: -1.4, z: 1.4, w: 1.2, h: 0.3, text: "KEEL = HEDGE", bg: GOLD, col: INK, hold: true }); S.pop("glow", wKeel, 20, { x: 0.2, y: -1.4, z: 1.2, w: 0.8, h: 1.6, sfx: false }); } },
        // 14 · Borrowed money is the giant sail.: the sail swells huge
        { set: "sea", word: [8, "Borrowed"], light: SUN, coc: 3, cam: CAM.fit([0.6, 1.9, 0], { w: 4.2, a0: -8, a1: -2, elev: -4, push: 0.06 }), act: (S, u, f) => { const k = E.back(E.prog(f, W(8, "giant") - 6, W(8, "sail."))); sea(S, f, { who: "cal", sail: 1 + 0.45 * k, expr: "laugh", look: 0.3 });
          S.pop("label", W(8, "money"), 36, { x: 0.8, y: 2.4, z: 0.4, w: 1.4, h: 0.3, text: "BORROWED MONEY", bg: CREAM, col: INK, hold: true }); S.pop("puff", W(8, "sail."), 14, { x: 1.4, y: 1.4, z: 0.4, w: 0.8, h: 0.5 }); } },
        // 15 · The keel feels useless: under the waterline, Cal yawns at the stub of wood
        { set: "sea", word: [8, "The"], trans: "dissolve", light: SUN, steady: true, coc: 9, cam: CAM.fit([-0.4, 0.55, 0], { h: 5.4, a0: 12, a1: 6, elev: 4, push: 0.08 }), act: (S, u, f) => { sea(S, f, { who: "cal", sail: 1.45, expr: "dazed", prop: "shrug", look: -0.4 });
          S.pop("label", W(8, "useless"), 26, { x: 0.3, y: -1.3, z: 1.4, w: 1.0, h: 0.26, text: "USELESS?", bg: CREAM, col: INK, hold: true }); S.pop("zz", W(8, "feels"), 26, { x: -0.6, y: 1.9, z: 0.3, w: 0.4, h: 0.4, sfx: false }); } },
        // 16 · until a storm.: smash to storm — the gust hits, the keel holds the boat upright
        { set: "sea", word: [8, "until"], trans: "smash", light: STORM, coc: 3, cam: CAM.fit([0.4, 0.6, 0], { h: 6.0, a0: -6, a1: 2, elev: 3, push: 0.05 }), act: (S, u, f) => { const g = E.back(E.prog(f, wStorm - 4, wStorm + 10)); sea(S, f, { who: "cal", storm: true, sail: 1.45, tilt: 0.35 * g * (1 - E.ss(E.prog(f, wStorm + 8, wStorm + 20))), expr: "shock" });
          S.pop("zap", wStorm, 16, { x: 2.5, y: 4.5, z: -3, w: 1.0, h: 1.6 }); S.flash(Math.max(0, 1 - Math.abs(f - wStorm) / 4) * 0.5); } },
        // 17 · A magazine made him famous,: a print shop — covers roll off the press: THE JONES NOBODY KEEPS UP WITH
        { set: "press", word: [9, "A"], trans: "whip", dir: 1, light: PRESS, coc: 4, cam: CAM.fit([0.2, 1.1, -1.5], { w: 2.5, a0: 10, a1: 2, elev: 16, push: 0.08 }), act: (S, u, f) => { mags(f); H.drum.rotation.z = -f * 0.25;
          S.actor("press", { x: 0.9, z: -2.2, expr: f > wFam ? "laugh" : "grin", prop: "up" }); S.pop("stars", wFam, 22, { x: 0.6, y: 1.6, z: -1.2, w: 1.6, h: 0.8 }); S.pop("label", wFam, 30, { x: 0, y: 2.45, z: -1.4, w: 1.0, h: 0.3, text: "FAMOUS!", bg: GOLD, col: INK, hold: true }); } },
        // 18 · and you're one of over a hundred copycats.: the copycat office — four identical Cals at four identical desks
        { set: "copy", word: [9, "and"], trans: "whip", dir: -1, light: OFFICE, coc: 3, cam: CAM.fit([0, 1.2, -1.2], { w: 5.4, a0: -10, a1: 0, elev: 3, push: 0.06 }), act: (S, u, f) => { scr({ t: 1, label: "", ck: "a" }); cals(S, { expr: "grin" });
          S.pop("label", W(9, "you're") - 2, 40, { x: -1.8, y: 2.05, z: -0.6, w: 1.3, h: 0.26, text: "YOU: COPYCAT CAL", bg: "#d8962a", col: INK, hold: true }); S.pop("impact", wHund, 30, { x: 1.4, y: 2.1, z: -0.6, w: 0.9, h: 0.4, text: "130+", hold: true }); S.kick(wHund, 0.06); } },
        // 19 · The market keeps rising,: back at sea, sunny — a fleet of copycat boats, all sails up
        { set: "sea", word: [10, "The"], trans: "dissolve", light: SUN, coc: 2, cam: CAM.fit([-1, 1.6, -6], { w: 11, a0: 6, a1: -2, elev: 6, push: 0.05 }), act: (S, u, f) => { sea(S, f, { who: "cal", fleetSail: 1.3, expr: "grin", look: -0.2 });
          S.pop("arrow", W(10, "rising,"), 26, { x: 2.5, y: 4.0, z: -4, w: 0.8, h: 1.3, dir: "up" }); } },
        // 20 · so you grow the sail and shrink the keel.: Cal's sail balloons, the keel shrinks to a stub
        { set: "sea", word: [10, "so"], light: SUN, coc: 3, cam: CAM.fit([0.2, 0.9, 0], { h: 7.2, a0: -10, a1: -4, elev: 3, push: 0.05 }), act: (S, u, f) => { const g = E.ss(E.prog(f, W(10, "grow") - 3, W(10, "sail") + 6)), k = E.ss(E.prog(f, W(10, "shrink") - 2, W(10, "keel.") + 6));
          sea(S, f, { who: "cal", sail: 1 + 0.6 * g, keel: 1 - 0.8 * k, fleetSail: 1.6, fleetKeel: 0.2, expr: "laugh", prop: "up" }); S.pop("label", W(10, "shrink"), 30, { x: 0.3, y: -1.5, z: 1.4, w: 1.0, h: 0.26, text: "KEEL ↓", bg: RED, col: CREAM, hold: true }); } },
        // 21 · Then the market falls about a quarter.: smash into the storm, the copycat fleet keels over one by one
        { set: "sea", word: [11, "Then"], trans: "smash", light: STORM, coc: 2, cam: CAM.fit([-1, 1.6, -6], { w: 11, a0: -6, a1: 2, elev: 6, push: 0.05 }), act: (S, u, f) => { sea(S, f, { who: false, storm: true, fleetSail: 1.6, fleetKeel: 0.2, fleetTilt: (i) => 1.5 * E.easeIn(E.prog(f, S.a + 6 + i * 7, S.a + 18 + i * 7)), sail: 1.6, keel: 0.2, tilt: 0.3 });
          S.pop("zap", S.a + 4, 14, { x: -3, y: 6, z: -12, w: 1.4, h: 2.0 }); S.kick(wQ, 0.14); S.pop("label", wQ - 2, 30, { x: 0, y: 4.6, z: -5, w: 2.4, h: 0.6, text: "MARKET -25%", bg: RED, col: CREAM, hold: true }); } },
        // 22 · And Jones loses over a third.: whip to the night office, the chart plunges; Jones shocked; music stops
        { set: "office", word: [12, "And"], trans: "whip", dir: 1, light: NIGHTO, coc: 7, cam: CAM.fit([0.5, 1.4, -1.4], { w: 2.5, a0: 10, a1: 2, elev: 4, push: 0.12 }), act: (S, u, f) => { H.cal.visible = false;
          H.board.draw({ t: E.ss(E.prog(f, S.a, wT2)), label: f > wT2 - 2 ? "-35%" : "", bg: "#f4ead0", curve: (q) => 0.85 - 0.6 * q, ck: "t", down: true });
          S.actor("jones", { x: -0.3, z: -0.7, expr: f > wT2 ? "shock" : "nervous", prop: "fists", look: 0.5 }); S.kick(wT2, 0.1); S.pop("impact", wT2, 30, { x: 1.6, y: 2.3, z: -2.0, w: 0.9, h: 0.4, text: "-35%", hold: true }); } },
        // 23 · He had shrunk his own keel too.: Jones's boat in the storm, keel a stub — it capsizes, SPLASH on "too."
        { set: "sea", word: [13, "He"], trans: "dissolve", light: STORM, coc: 3, cam: CAM.fit([0.2, 0.4, 0], { h: 6.0, a0: 8, a1: 2, elev: 3, push: 0.05 }), act: (S, u, f) => { const c = E.easeIn(E.prog(f, wToo - 10, wToo + 2));
          sea(S, f, { who: c < 0.45 ? "jones" : false, storm: true, sail: 1.5, keel: 0.15, tilt: 1.55 * c, expr: f > W(13, "own") ? "shock" : "nervous" });
          S.pop("label", W(13, "keel") - 2, 22, { x: 0.3, y: -1.2, z: 1.4, w: 0.9, h: 0.24, text: "HIS KEEL", bg: RED, col: CREAM, hold: true, sfx: false }); S.kick(wToo + 2, 0.24); S.pop("impact", wToo + 2, 30, { x: 0.3, y: 1.6, z: 0.8, w: 1.2, h: 0.5, text: "SPLASH!", sfx: "kick" }); S.pop("burst", wToo + 1, 18, { x: 0.8, y: 0.3, z: 0.8, w: 1.6, h: 1.0, sfx: false }); } },
        // 24 · Would you pay for a hedge? Yes or no.: calm end shot in the copycat office, Cal faces camera, points up at the card
        { set: "copy", word: [14, "Would"], light: OFFICE, steady: true, cam: CAM.fit([0.9, 0.95, -0.4], { w: 2.6, a0: -3, a1: -1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => { scr({ t: 1, label: "", ck: "e" }); S.actor("cal", { x: 0.9, z: -0.5, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
