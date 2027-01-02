// "Less Time to Be Right" — Long-Term Capital Management, 1994-1998 (Federal Reserve History essay; NY Fed testimony
// 1 Oct 1998; CRS report RL30232; Wikipedia; PBS Frontline): two future Nobel winners among the partners, 43% in 1995
// and 41% in 1996, about $30 borrowed per $1 of capital, Russia stops paying in August 1998, about half gone by the end
// of August, a few hundred million left by the rescue, 14 banks put in $3.6 billion for 90% of the fund.
// Invented for illustration: "you" (Clever Clive), the office interior, the Moscow street, the banquet hall, the block
// tower and the yacht. No real person is depicted (the two Nobel winners appear only as two empty chairs with medals).
// Worlds: a glassy 1990s Greenwich trading office with a big wall screen; Greenwich harbour with a white yacht (THE FUND)
// and a village shore; a grey Moscow street in a storm with onion domes and a slamming door; a red-and-marble banquet
// hall where Clive waits tables (the analogy: one glass, then thirty on one tray); metaphor: a neon stage where one gold
// block (YOUR $1) carries a wobbling tower of thirty red BORROWED blocks.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d8362c", GREEN = "#4fd18b", NAVY = "#14213a", SILVER = "#d8dde4";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    let z = H0 * 0.56; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width; if (m > 930) { z *= 930 / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col });
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // screen curves (fixed functions so the screen cache works): a smooth climb, then a cliff
  const CLIMB = (x) => 0.06 + 0.86 * Math.pow(x, 0.9) + 0.03 * Math.sin(x * 30);
  const CLIFF = (x) => (x < 0.7 ? 0.06 + 1.2 * x + 0.03 * Math.sin(x * 30) : Math.max(0.02, 0.9 - 2.9 * (x - 0.7)));

  // the waiter's tray: a silver disc with a 6 x 5 grid of glasses (or a single glass), optional hourglass
  const buildTray = (B) => { H.tray = B.dyn(B.grp(0, -9, 0, 0, 1)); B.cyl(0.5, 0.5, 0.03, "metal:#c9ced6", 0, 0, 0, { in: H.tray, seg: 32 });
    const gm = new B.THREE.MeshBasicMaterial({ color: "#bfe6f7", transparent: true, opacity: 0.8 }), wm = glow(B, "#6fc3ea");
    H.glasses = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const g = B.dyn(B.grp(-0.34 + c * 0.136, 0.03, -0.27 + r * 0.135, 0, 1, H.tray)); B.cyl(0.045, 0.038, 0.17, gm, 0, 0, 0, { in: g, seg: 12, cast: false }); B.cyl(0.04, 0.036, 0.1, wm, 0, 0.005, 0, { in: g, seg: 12, cast: false }); H.glasses.push(g); }
    H.one = B.dyn(B.grp(0, 0.03, 0, 0, 1, H.tray)); B.cyl(0.06, 0.05, 0.22, gm, 0, 0, 0, { in: H.one, seg: 14, cast: false }); B.cyl(0.055, 0.048, 0.14, wm, 0, 0.005, 0, { in: H.one, seg: 14, cast: false });
    H.hg = B.prop.hourglass({ x: 0.0, y: 0.03, z: 0.0, size: 0.42, in: H.tray }); };
  // mode: "one" | "thirty" | "hour"
  const tray = (x, y, z, mode, tilt) => { H.tray.position.set(x, y, z); H.tray.rotation.z = tilt ?? 0;
    H.one.visible = mode === "one"; H.glasses.forEach((g) => (g.visible = mode !== "one")); H.hg.visible = mode === "hour";
    if (mode === "hour") H.glasses.forEach((g, i) => { const c = i % 6, r = Math.floor(i / 6); if (c >= 2 && c <= 3 && r >= 1) g.visible = false; }); };
  // glasses flying off the tray (k 0..1)
  const spill = (k) => H.glasses.forEach((g, i) => { if (!g.visible) return; const a = i * 2.39, v = 0.5 + ((i * 37) % 10) / 14;
    g.position.x += Math.cos(a) * v * k * 1.2; g.position.z += Math.sin(a) * v * k * 0.8; g.position.y += (1.6 * v * k - 3.2 * k * k); g.rotation.z = k * (4 + i % 3) * (i % 2 ? 1 : -1); g.rotation.x = k * 3; });

  return {
    cast: {
      clive: { jacket: "#2b3a5e", pants: "#262a36", boots: "#1a1a1e", hat: "hair", hair: "#5a3a22", skin: "#f1c9a4", buttons: GOLD },
      waiter: { jacket: "#f4f1ea", pants: "#1f1f26", boots: "#141418", hat: "hair", hair: "#5a3a22", skin: "#f1c9a4", buttons: "#c9a44a" },
      guest: { jacket: "#b8344a", pants: "#2a2a36", boots: "#1a1a1e", hat: "hair", hair: "#c8c0b0", skin: "#e8b890", dress: "#b8344a" },
      b1: { jacket: "#2a2e3a", pants: "#22242c", boots: "#141418", hat: "bowler", skin: "#f0c8a0", moustache: "#5a4030" },
      b2: { jacket: "#3a2e2a", pants: "#22242c", boots: "#141418", hat: "tophat", skin: "#c99067" },
      b3: { jacket: "#2e3a34", pants: "#22242c", boots: "#141418", hat: "bowler", skin: "#8a5a3a" },
      b4: { jacket: "#2a2e3a", pants: "#22242c", boots: "#141418", hat: "hair", hair: "#d8d0c0", skin: "#f5d0b0" },
      b5: { jacket: "#3a3a4a", pants: "#22242c", boots: "#141418", hat: "tophat", skin: "#f0c8a0", moustache: "#2a201a" },
    },
    sets: {
      // 1990s Greenwich trading office: pale concrete, big wall screen, desks with monitors, two medal chairs, money bag
      office: (B) => {
        B.set.room({ style: "modern", w: 12, d: 9, h: 3.9, windows: [-4.3, 4.3], door: false });
        H.scr = B.prop.screen({ x: 0.6, y: 0.95, z: -4.32, w: 3.4, h: 1.9, curve: CLIMB, t: 0.2 });
        B.plate(3.0, 0.42, fit(B, "LONG-TERM CAPITAL", NAVY, GOLD, 3.0, 0.42), 0.6, 3.3, -4.38, { d: 0.04 });
        for (const x of [-3.0, 3.6]) { B.prop.desk({ x, z: -1.6, w: 1.8, col: "#e8e4dc" }); B.box(0.62, 0.42, 0.08, "#2a2d36", x + 0.2, 0.81, -1.8); B.plate(0.54, 0.34, glow(B, "#2f6a8a"), x + 0.2, 0.86, -1.75, { d: 0.01 }); B.prop.chair({ x: x + 0.2, z: -0.9, ry: PI, col: "#2a2d36" }); }
        B.prop.plant({ x: -5.2, z: -3.6 }); B.prop.plant({ x: 5.3, z: -3.6 }); B.prop.clock({ x: -3.2, y: 3.0, z: -4.4, r: 0.32 });
        H.medals = B.dyn(B.grp(0, 0, 0, 0, 1)); for (const x of [-0.9, 0.9]) { B.prop.chair({ x, z: -2.6, col: "#7a2a2a", in: H.medals });
          B.box(0.06, 0.34, 0.02, "#c0353a", x, 0.95, -2.78, { in: H.medals }); B.cyl(0.17, 0.17, 0.04, "#f2c14e", x, 0.88, -2.76, { in: H.medals, rx: PI / 2, seg: 28 }); }
        hide(H.medals);
        H.bag = hide(B.prop.moneyBag({ x: 3.5, y: 0.81, z: -1.45, size: 0.8 }));
        B.prop.lamp({ kind: "hang", x: -2, y: 3.9, z: -0.6, intensity: 3, col: "#2a2d36" }); B.prop.lamp({ kind: "hang", x: 2.2, y: 3.9, z: -0.6, intensity: 3, col: "#2a2d36" });
      },
      // Greenwich harbour: water, a dock running left-right, a white yacht, a village shore with trees
      harbor: (B) => {
        B.ground("water", 600, 600, { tile: 10 });
        B.prop.dock({ x: 2, z: 1.2, len: 12, ry: PI / 2 });
        for (let i = 0; i < 6; i++) { B.facade({ style: "village", w: 5.5, x: -16 + i * 6.4, z: -24, seed: 11 + i * 5 }); B.prop.tree({ kind: "oak", x: -13 + i * 6.4, z: -20.5 }); }
        B.box(60, 0.6, 8, "grass", 0, 0, -22);
        H.yacht = B.dyn(B.grp(2.2, -0.35, -4.4, 0, 1.3));
        B.box(5.2, 0.9, 1.8, "#f4f6fa", 0, 0, 0, { in: H.yacht }); B.box(5.25, 0.14, 1.85, "#1f3a6a", 0, 0.6, 0, { in: H.yacht });
        B.box(2.2, 0.7, 1.3, "#e8ecf2", -0.5, 0.9, 0, { in: H.yacht }); B.plate(1.8, 0.3, glow(B, "#2a4a6a"), -0.5, 1.3, 0.66, { in: H.yacht, d: 0.01 });
        B.cyl(0.05, 0.05, 4.2, "#e0e4ea", 0.9, 0.9, 0, { in: H.yacht });
        B.plate(1.7, 0.34, fit(B, "THE FUND", "#f4f6fa", NAVY, 1.7, 0.34), 1.3, 0.25, 0.91, { in: H.yacht, d: 0.01 });
        H.bags = []; for (let i = 0; i < 6; i++) H.bags.push(hide(B.prop.moneyBag({ x: 0.6 + i * 0.7, y: 0.8, z: 0.55, size: 0.5 })));
      },
      // grey Moscow street in a storm: facades, onion domes at the end, a door that slams, RUBLE BONDS office
      moscow: (B) => {
        B.set.street({ style: ["brick", "victorian"], seed: 4, signs: ["BANK", "CAFE", "CURRENCY", "BOOKS", "PHARMACY", "NEWS"], end: false });
        const ch = B.grp(0, 0, -34, 0, 1); B.box(9, 7, 7, "plaster:#e8dcc4", 0, 0, 0, { in: ch });
        for (const [x, h, c] of [[-3.2, 9, "#2f8a5a"], [0, 12, GOLD], [3.2, 9, "#c0353a"]]) { B.cyl(1.0, 1.0, h, "plaster:#f0e6d0", x, 0, 0, { in: ch }); B.ball(1.45, c, x, h + 1.0, 0, { in: ch, sy: 1.2 }); B.cone(0.5, 1.6, c, x, h + 2.1, 0, { in: ch }); }
        B.facade({ style: "brick", w: 6, x: -6.9, z: -6, ry: PI / 2, seed: 8, sign: "RUBLE BONDS" });
        H.door = B.prop.door({ x: -6.82, z: -6, ry: PI / 2, w: 1.2, h: 2.2, col: "planks:#4a3226" });
      },
      // banquet hall: red wallpaper, marble floor, round tables with white cloths, chandeliers
      hall: (B) => {
        B.set.room({ style: "bank", wall: "wallpaper:#7a2a3a", w: 12, d: 9, h: 4.2, door: false, windows: [-4, 4] });
        for (const [x, z] of [[-3.4, -2.4], [3.4, -2.4], [-3.6, 1.2], [3.8, 1.4]]) { B.prop.roundTable({ x, z, felt: "#f4efe2", col: "#e8e0d0", r: 0.9 }); B.prop.chair({ x: x - 0.9, z, ry: PI / 2, col: "#c9a44a" }); B.prop.chair({ x: x + 0.9, z, ry: -PI / 2, col: "#c9a44a" });
          B.cyl(0.05, 0.05, 0.3, "#f4efe2", x, 0.76, z); B.ball(0.06, glow(B, "#ffd88a"), x, 1.1, z); }
        for (const x of [-2.2, 2.2]) { B.prop.lamp({ kind: "hang", x, y: 4.2, z: -0.8, intensity: 4, col: "#c9a44a", glow: "#ffe4a0" }); }
        B.plate(2.6, 0.4, fit(B, "GRAND BALLROOM", "#3a1420", GOLD, 2.6, 0.4), 0, 3.4, -4.38, { d: 0.03 });
        buildTray(B);
      },
      // metaphor: neon stage — one gold block (YOUR $1) under a tower of thirty red BORROWED blocks
      tower: (B) => {
        B.set.stage({ floor: "#1a2438", back: "#0e1628", r: 14 });
        B.prop.pedestal({ x: 0, z: -1, r: 1.1, h: 0.3, col: "#2a3450", trim: GOLD });
        B.box(0.9, 0.5, 0.9, "#f2c14e", 0, 0.3, -1);
        B.plate(0.85, 0.3, fit(B, "YOUR $1", GOLD, INK, 0.85, 0.3), 0, 0.42, -0.53, { d: 0.02 });
        H.tw = B.dyn(B.grp(0, 0.8, -1, 0, 1)); H.blocks = [];
        for (let i = 0; i < 30; i++) H.blocks.push(B.dyn(B.box(0.8, 0.115, 0.8, i % 2 ? "#d8362c" : "#b8283a", 0, i * 0.12, 0, { in: H.tw })));
        H.bl = B.dyn(B.plate(1.1, 0.3, fit(B, "$30 BORROWED", CREAM, RED, 1.1, 0.3), 0, 2.4, -0.55, { d: 0.02 }));
        B.lamp(0, 5, 2.5, "#ffe8b8", 3, 12); B.lamp(-3, 2, 1, "#ff5fa2", 2, 8);
      },
    },
    shots: (() => {
      const OFF = K.light("office", { hemi: 2.0 }), OFFRED = K.light("danger", { hemi: 1.9 }), OFFNIGHT = K.light("lamp", { hemi: 1.9 });
      const GOLDEN = K.light("golden", { hemi: 2.0 }), STORM = K.light("storm", { hemi: 2.2 }), HALL = K.light("interior", { hemi: 2.0 }), NEON = K.light("neon", { hemi: 2.2 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.5, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const bankers = (S, f, expr) => ["b1", "b2", "b3", "b4", "b5"].forEach((c, i) => S.actor(c, { x: 0.9 + i * 0.85, y: 0.8, z: 1.2 + (i % 2) * 0.35, expr: typeof expr === "function" ? expr(i) : expr, prop: "hold", look: -0.5, key: "bk" + i }));
      const towerN = (n, wob) => H.blocks.forEach((b, i) => { b.visible = i < n; b.rotation.z = wob * (i / 30) * 0.12; b.position.x += wob * Math.pow(i / 30, 2) * 0.35; });

      const wLost = W(0, "lost"), wEvery = W(0, "everything"), wSummer = W(0, "summer.");
      const wGreen = W(1, "Greenwich,"), wNine = W(1, "nineteen"), wTwo = W(1, "Two"), wNobel = W(1, "Nobel");
      const wImag = W(2, "Imagine"), wClive = W(2, "Clever"), wYour2 = W(2, "Your"), wMiss = W(2, "miss.");
      const wYou3 = W(3, "You"), wF43 = W(3, "forty-three"), wF41 = W(3, "forty-one");
      const wIn4 = W(4, "In"), wAug4 = W(4, "August"), wStops = W(4, "stops"), wDebts = W(4, "debts.");
      const wBy = W(5, "By"), wHalf = W(5, "half"), wGone = W(5, "gone.");
      const wHow = W(6, "How"), wFast = W(6, "fast?");
      const wYou7 = W(7, "You"), wAcross = W(7, "across"), wEasy = W(7, "easy.");
      const wNow = W(8, "Now"), wThirty8 = W(8, "thirty"), wTray = W(8, "tray.");
      const wOne9 = W(9, "One"), wBump = W(9, "bump,"), wOnce = W(9, "once.");
      const wYour10 = W(10, "Your"), wThirty10 = W(10, "thirty"), wEvery10 = W(10, "every"), wDollar10 = W(10, "dollar");
      const wFourteen = W(11, "Fourteen"), wThree = W(11, "three"), wBillion = W(11, "billion"), wTook = W(11, "took"), wOver = W(11, "over.");
      const wBorrow = W(12, "Borrowing"), wRight = W(12, "right."), wIt = W(12, "It"), wLess = W(12, "less"), wTime = W(12, "time.");
      const wWould = W(13, "Would");

      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 62)); return { p: [1.4 - 1.0 * k, 2.0 - 0.2 * k, 6.6 - 2.4 * k], t: [0.3, 1.8, -3.6], fov: 44 }; };

      return [
        // 0 · The smartest fund on Wall Street: frame-0 action — the green line races up, Clive cheers, dollars fly; title
        { set: "office", f: 0, light: OFF, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          H.scr.draw({ curve: CLIMB, t: 0.2 + 0.78 * E.easeOut(E.prog(f, 0, wLost)), label: "THE FUND" });
          S.actor("clive", { x: -0.2, z: -0.6, expr: "laugh", prop: "fists", look: 0.4 });
          titled(S, hookCam(f), "GENIUS FUND, BORROWED MONEY");
          for (let i = 0; i < 4; i++) S.pop("dollar", 6 + i * 9, 22, { x: -0.6 + i * 0.5, y: 2.2, z: 0.2, w: 0.2, h: 0.2, rise: 0.6, spin: 1, sfx: i ? false : undefined }); } },
        // 1 · lost almost everything in one summer.: smash — the line falls off a cliff, red room, Clive in shock
        { set: "office", word: [0, "lost"], lead: 2, trans: "smash", light: OFFRED, coc: 5, cam: CAM.fit([-0.2, 1.75, -1.6], { w: 4.2, a0: -6, a1: 2, elev: 3, push: 0.07 }), act: (S, u, f) => {
          H.scr.draw({ curve: CLIFF, t: 0.7 + 0.3 * E.prog(f, wLost, wSummer), label: "THE FUND", down: f > wEvery });
          S.actor("clive", { x: -0.9, z: 0.6, expr: "shock", prop: "shrug", look: 0.4 });
          S.kick(wEvery + 2, 0.18); S.pop("impact", wEvery, 34, { x: 1.2, y: 3.0, z: -4.1, w: 1.3, h: 0.5, text: "GONE!" }); S.pop("arrow", wEvery + 4, 30, { x: 2.0, y: 1.9, z: -4.1, w: 0.5, h: 0.5, dir: "down" }); } },
        // 2 · Greenwich, Connecticut, nineteen ninety-four.: whip to the golden harbour, the white yacht, the village shore
        { set: "harbor", word: [1, "Greenwich,"], trans: "whip", dir: 1, light: GOLDEN, coc: 3, cam: CAM.fit([2.2, 1.2, -4.0], { w: 5.6, a0: 14, a1: 4, elev: 7, push: 0.05 }), act: (S, u, f) => {
          H.yacht.position.y = -0.35 + 0.05 * Math.sin(f * 0.08);
          S.pop("label", wGreen + 6, 70, { x: 2.2, y: 3.6, z: -3.0, w: 2.4, h: 0.44, text: "GREENWICH, CT", bg: NAVY, col: GOLD, hold: true });
          S.pop("label", wNine + 4, 40, { x: 2.2, y: 3.0, z: -3.0, w: 1.2, h: 0.36, text: "1994", bg: GOLD, col: INK, hold: true }); } },
        // 3 · Two future Nobel prize winners help run it.: dissolve — two red chairs with gold medals (nobody shown)
        { set: "office", word: [1, "Two"], lead: 2, trans: "dissolve", light: OFF, coc: 9, cam: CAM.fit([0, 1.0, -2.6], { w: 2.9, a0: -8, a1: 4, elev: 8, push: 0.07 }), act: (S, u, f) => {
          H.medals.visible = true; H.scr.draw({ curve: CLIMB, t: 0.35, label: "THE FUND" });
          S.pop("label", wNobel - 4, 60, { x: 0, y: 1.75, z: -2.5, w: 2.0, h: 0.32, text: "2 FUTURE NOBEL WINNERS", bg: GOLD, col: INK, hold: true });
          S.pop("stars", wNobel, 26, { x: -0.9, y: 1.2, z: -2.5, w: 0.5, h: 0.4 }); S.pop("stars", wNobel + 6, 26, { x: 0.9, y: 1.2, z: -2.5, w: 0.5, h: 0.4, sfx: false }); } },
        // 4 · Imagine you're Clever Clive, a trader there.: Clive at the wall screen, labelled
        { set: "office", word: [2, "Imagine"], light: OFF, coc: 6, cam: CAM.fit([-0.6, 1.4, 0.2], { w: 2.2, a0: 10, a1: 4, elev: 3, push: 0.06 }), act: (S, u, f) => {
          H.scr.draw({ curve: CLIMB, t: 0.45, label: "THE FUND" });
          S.actor("clive", { x: -0.9, z: 0.4, expr: "grin", prop: "hold", look: 0.1 });
          S.pop("label", wClive, 50, { x: -0.9, y: 2.2, z: 0.5, w: 1.2, h: 0.24, text: "YOU · CLEVER CLIVE", bg: GOLD, col: INK, hold: true }); } },
        // 5 · Your models never miss.: push toward the screen — MODEL SAYS: SAFE, Clive brags
        { set: "office", word: [2, "Your"], lead: 2, light: OFF, coc: 7, cam: CAM.fit([0.1, 1.7, -1.6], { w: 3.0, a0: -10, a1: -4, elev: 2, push: 0.1 }), act: (S, u, f) => {
          H.scr.draw({ curve: CLIMB, t: 0.6, label: "MODEL SAYS: SAFE" });
          S.actor("clive", { x: -0.9, z: 0.4, expr: "smile_closed", prop: "point", look: 0.5 });
          S.say("Never miss!", wYour2 + 2, 40, { x: -0.3, y: 2.3, z: 0.4, w: 1.1, h: 0.4, tail: "left" });
          S.pop("stars", wMiss, 22, { x: 1.2, y: 2.4, z: -4.1, w: 0.6, h: 0.5 }); } },
        // 6 · You make forty-three percent one year,: cut wide — money rains, Clive punches the air, +43%
        { set: "office", word: [3, "You"], trans: "whip", dir: -1, light: OFF, coc: 4, cam: CAM.fit([-0.4, 1.6, -0.4], { w: 3.6, a0: 8, a1: 2, elev: 5, push: 0.05 }), act: (S, u, f) => {
          H.scr.draw({ curve: CLIMB, t: 0.6 + 0.2 * E.prog(f, wYou3, wF41), label: "THE FUND" });
          S.actor("clive", { x: -1.0, z: 0.5, expr: "laugh", prop: "fists", look: 0.2 });
          for (let i = 0; i < 6; i++) S.pop("bill", wYou3 + i * 6, 26, { x: -2.0 + i * 0.7, y: 3.2, z: 0.0, w: 0.3, h: 0.2, rise: -1.0, spin: 1, sfx: i ? false : undefined });
          S.pop("label", wF43, 44, { x: 1.2, y: 3.2, z: -3.9, w: 1.2, h: 0.5, text: "+43%", bg: GREEN, col: INK, hold: true }); } },
        // 7 · forty-one the next.: insert on the screen, the line still climbing, +41%
        { set: "office", word: [3, "forty-one"], lead: 2, light: OFF, coc: 10, cam: CAM.fit([0.6, 1.95, -4.3], { w: 2.6, a0: 6, a1: 0, elev: 1, push: 0.08 }), act: (S, u, f) => {
          H.scr.draw({ curve: CLIMB, t: 0.82 + 0.16 * E.prog(f, wF41, wIn4), label: "THE FUND" });
          S.pop("label", wF41 + 2, 40, { x: 1.2, y: 2.55, z: -4.1, w: 1.0, h: 0.42, text: "+41%", bg: GREEN, col: INK, hold: true });
          S.pop("coin", wF41 + 6, 22, { x: 0.0, y: 2.0, z: -4.0, w: 0.2, h: 0.2, rise: 0.6, spin: 1 }); } },
        // 8 · In August nineteen ninety-eight, Russia: whip to a stormy Moscow street, onion domes at the end
        { set: "moscow", word: [4, "In"], trans: "whip", dir: 1, light: STORM, coc: 3, cam: (u) => ({ p: [0.8 - 1.2 * u, 2.0 + 0.4 * u, 6 - 3 * u], t: [0, 7.5, -34], fov: 46 }), act: (S, u, f) => {
          S.pop("label", wAug4, 60, { x: 0, y: 5.6, z: -14, w: 4.2, h: 0.7, text: "MOSCOW · AUGUST 1998", bg: NAVY, col: GOLD, hold: true }); } },
        // 9 · stops paying its debts.: smash on the RUBLE BONDS door — it slams, PAYMENTS STOPPED
        { set: "moscow", word: [4, "stops"], lead: 3, trans: "smash", light: STORM, coc: 6, cam: (u) => ({ p: [-2.4 + 0.4 * u, 1.9, -6.6 + 0.5 * u], t: [-6.9, 1.7, -6], fov: 44 }), act: (S, u, f) => {
          H.door.leaf.rotation.y = -1.2 * (1 - E.easeIn(E.prog(f, wStops - 4, wStops + 3)));
          S.kick(wStops + 3, 0.22); S.pop("label", wStops + 4, 50, { x: -6.3, y: 2.7, z: -6, w: 2.4, h: 0.5, text: "PAYMENTS STOPPED", bg: RED, col: CREAM, hold: true });
          S.pop("smoke", wStops + 4, 26, { x: -6.3, y: 0.4, z: -6, w: 1.6, h: 0.6 }); } },
        // 10 · By the end of August,: whip back to the red office — the line dives, Clive grips his head
        { set: "office", word: [5, "By"], trans: "whip", dir: -1, light: OFFRED, coc: 5, cam: CAM.fit([-0.2, 1.7, -1.2], { w: 3.8, a0: 10, a1: 4, elev: 3, push: 0.07 }), act: (S, u, f) => {
          H.scr.draw({ curve: CLIFF, t: 0.7 + 0.18 * E.prog(f, wBy, wHalf), label: "AUGUST 1998", down: true });
          S.actor("clive", { x: -1.0, z: 0.4, expr: "nervous", prop: "shrug", look: 0.5 });
          S.pop("sweat", wBy + 6, 30, { x: -0.7, y: 1.85, z: 0.5, w: 0.3, h: 0.3 }); } },
        // 11 · half your money is gone.: insert — the money bag on the desk shrinks to half with a puff
        { set: "office", word: [5, "half"], lead: 2, light: OFFRED, coc: 11, cam: CAM.fit([3.5, 1.15, -1.45], { w: 1.5, a0: -8, a1: -2, elev: 10, push: 0.08 }), act: (S, u, f) => {
          H.bag.visible = true; const s = 1 - 0.5 * E.easeOut(E.prog(f, wHalf, wGone)); H.bag.scale.setScalar(s);
          S.pop("puff", wHalf + 2, 24, { x: 3.5, y: 1.2, z: -1.3, w: 0.8, h: 0.6 });
          S.pop("label", wGone - 2, 30, { x: 3.5, y: 1.8, z: -1.3, w: 1.0, h: 0.26, text: "HALF GONE", bg: RED, col: CREAM, hold: true }); } },
        // 12 · How do geniuses lose it all that fast?: dissolve — night office, Clive alone, chin in hand
        { set: "office", word: [6, "How"], trans: "dissolve", light: OFFNIGHT, coc: 6, cam: CAM.fit([-0.9, 1.4, 0.4], { w: 1.9, a0: -4, a1: 4, elev: 3, push: 0.1 }), act: (S, u, f) => {
          H.scr.draw({ curve: CLIFF, t: 0.95, label: "THE FUND", down: true });
          S.actor("clive", { x: -0.9, z: 0.4, expr: "nervous", prop: "chin", look: 0 });
          S.pop("question", wFast - 8, 30, { x: -0.4, y: 2.2, z: 0.5, w: 0.3, h: 0.45 }); } },
        // 13 · You see, carrying one glass of water: whip to the banquet hall — Clive the waiter strolls with one glass
        { set: "hall", word: [7, "You"], trans: "whip", dir: 1, light: HALL, coc: 4, cam: CAM.fit([0, 1.5, 0.4], { w: 4.6, a0: 8, a1: 2, elev: 4, push: 0.05 }), act: (S, u, f) => {
          const x = E.lerp(-1.6, 0.4, u); S.actor("waiter", { x, z: 0.5, expr: "smile", prop: "hold", look: 0.2, mode: "stroll", phase: f * 0.05 });
          tray(x + 0.05, 1.08, 0.85, "one"); } },
        // 14 · across a room is easy.: closer — one glass, steady as a rock, EASY
        { set: "hall", word: [7, "across"], lead: 2, light: HALL, coc: 7, cam: CAM.fit([0.5, 1.35, 0.6], { w: 2.0, a0: -8, a1: -2, elev: 3, push: 0.07 }), act: (S, u, f) => {
          S.actor("waiter", { x: 0.5, z: 0.5, expr: "smile_closed", prop: "hold", look: 0 }); tray(0.55, 1.08, 0.85, "one");
          S.pop("label", wEasy - 4, 34, { x: 0.5, y: 2.2, z: 0.6, w: 0.8, h: 0.26, text: "EASY", bg: GREEN, col: INK, hold: true }); } },
        // 15 · Now carry thirty glasses on one tray.: cut — a crowded tray of thirty glasses, Clive sweats
        { set: "hall", word: [8, "Now"], lead: 2, light: HALL, coc: 6, cam: CAM.fit([0.5, 1.35, 0.6], { w: 2.2, a0: 10, a1: 4, elev: 8, push: 0.06 }), act: (S, u, f) => {
          const wob = 0.05 * Math.sin(f * 0.5); S.actor("waiter", { x: 0.5, z: 0.5, expr: "nervous", prop: "hold", look: 0, tilt: wob });
          tray(0.55, 1.08, 0.85, "thirty", wob);
          S.pop("label", wThirty8, 44, { x: 0.5, y: 2.25, z: 0.6, w: 1.1, h: 0.28, text: "30 GLASSES", bg: GOLD, col: INK, hold: true });
          S.pop("sweat", wTray - 6, 26, { x: 0.8, y: 1.85, z: 0.6, w: 0.25, h: 0.25 }); } },
        // 16 · One bump, and everything spills at once.: smash — a guest backs into him, all thirty glasses fly
        { set: "hall", word: [9, "One"], lead: 2, trans: "smash", light: HALL, coc: 5, cam: CAM.fit([0.3, 1.4, 0.6], { w: 3.0, a0: -6, a1: 2, elev: 4, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, wBump, wOnce + 6), hit = f >= wBump;
          S.actor("guest", { x: E.lerp(-1.6, -0.55, E.easeOut(E.prog(f, S.a, wBump))), z: 0.55, expr: hit ? "shock" : "neutral", prop: "hold", look: -0.6 });
          S.actor("waiter", { x: 0.5, z: 0.5, expr: hit ? "shock" : "nervous", prop: "shrug", look: -0.3, tilt: hit ? -0.12 : 0 });
          tray(0.55 + 0.2 * k, 1.08 - 0.2 * k, 0.85, "thirty", -0.7 * Math.min(1, k * 2)); spill(k);
          S.kick(wBump + 1, 0.18); S.pop("impact", wBump, 24, { x: -0.1, y: 2.1, z: 0.6, w: 0.8, h: 0.34, text: "BUMP!" });
          S.pop("impact", wOnce, 30, { x: 0.6, y: 2.3, z: 0.7, w: 1.1, h: 0.42, text: "SPLASH!" }); S.pop("burst", wOnce - 2, 22, { x: 0.8, y: 0.7, z: 0.9, w: 1.2, h: 0.6, sfx: false }); } },
        // 17 · Your fund borrowed about thirty dollars: push through the tray into the neon tower stage — YOUR $1 below
        { set: "tower", word: [10, "Your"], trans: "zoom", light: NEON, coc: 4, cam: CAM.fit([0, 1.6, -1.0], { w: 3.2, a0: -12, a1: 4, elev: 6, push: 0.05 }), act: (S, u, f) => {
          const n = Math.round(30 * E.easeOut(E.prog(f, wThirty10 - 6, wEvery10))); towerN(n, 0); H.bl.visible = n > 10;
          S.pop("arrow", wYour10 + 6, 30, { x: -0.9, y: 0.9, z: -0.5, w: 0.35, h: 0.35, dir: "down" }); } },
        // 18 · for every dollar investors put in.: the full tower, tall in the frame, starts to wobble — 30 : 1
        { set: "tower", word: [10, "every"], lead: 2, light: NEON, coc: 5, cam: CAM.fit([0, 2.35, -1.0], { h: 4.9, a0: 8, a1: -2, elev: -4, push: 0.05 }), act: (S, u, f) => {
          towerN(30, Math.sin(f * 0.35) * E.prog(f, S.a, wDollar10 + 30)); H.bl.visible = true;
          S.pop("label", wDollar10, 44, { x: 0.85, y: 4.2, z: -0.6, w: 0.8, h: 0.34, text: "30 : 1", bg: GOLD, col: INK, hold: true }); } },
        // 19 · Fourteen banks: whip to the harbour in a storm — the yacht lists; five bankers on the dock, 14 BANKS
        { set: "harbor", word: [11, "Fourteen"], trans: "whip", dir: -1, light: STORM, coc: 4, cam: CAM.fit([2.2, 1.6, -1.4], { w: 6.0, a0: 12, a1: 6, elev: 8, push: 0.05 }), act: (S, u, f) => {
          H.yacht.position.y = -0.85; H.yacht.rotation.z = 0.16 + 0.03 * Math.sin(f * 0.1); bankers(S, f, "stern");
          S.pop("label", W(11, "banks") - 2, 50, { x: 2.6, y: 3.2, z: 1.2, w: 1.5, h: 0.42, text: "14 BANKS", bg: NAVY, col: GOLD, hold: true }); } },
        // 20 · put in three point six billion dollars: bags hop onto the dock, $3.6 BILLION
        { set: "harbor", word: [11, "three"], lead: 2, light: STORM, coc: 6, cam: CAM.fit([1.8, 1.4, 0.8], { w: 4.0, a0: -10, a1: -4, elev: 5, push: 0.06 }), act: (S, u, f) => {
          H.yacht.position.y = -0.85; H.yacht.rotation.z = 0.16; bankers(S, f, (i) => (i % 2 ? "grin" : "stern"));
          H.bags.forEach((b, i) => { const t0 = wThree + i * 5; b.visible = f >= t0; b.position.y = 0.8 + Math.max(0, 0.5 * (1 - E.prog(f, t0, t0 + 8))); });
          S.pop("label", wBillion - 2, 50, { x: 2.0, y: 3.2, z: 1.0, w: 1.6, h: 0.42, text: "$3.6 BILLION", bg: GOLD, col: INK, hold: true }); } },
        // 21 · and took it over.: the yacht rights itself under the bankers' flag — "Ours now."
        { set: "harbor", word: [11, "took"], lead: 2, trans: "dissolve", light: GOLDEN, coc: 4, cam: CAM.fit([2.2, 1.6, -1.6], { w: 5.6, a0: 6, a1: 0, elev: 8, push: 0.05 }), act: (S, u, f) => {
          const k = E.easeOut(E.prog(f, S.a, wOver + 6)); H.yacht.position.y = -0.85 + 0.5 * k; H.yacht.rotation.z = 0.16 * (1 - k);
          H.bags.forEach((b) => (b.visible = true)); bankers(S, f, "smile");
          S.say("Ours now.", wTook + 2, 38, { x: 2.0, y: 2.85, z: 1.7, w: 1.6, h: 0.6, tail: "right" }); } },
        // 22 · Borrowing never made them more right.: dissolve — Clive back with the tray of glasses and an hourglass on it
        { set: "hall", word: [12, "Borrowing"], trans: "dissolve", light: K.light("lamp", { hemi: 2.0 }), coc: 6, cam: CAM.fit([0.5, 1.4, 0.6], { w: 2.3, a0: -8, a1: 0, elev: 6, push: 0.06 }), act: (S, u, f) => {
          const wob = 0.04 * Math.sin(f * 0.6); S.actor("waiter", { x: 0.5, z: 0.5, expr: "stern", prop: "hold", look: 0, tilt: wob });
          tray(0.55, 0.8, 0.85, "hour", wob); H.hg.level(0.15 + 0.3 * E.prog(f, S.a, wIt));
          S.pop("label", wRight - 6, 34, { x: 0.5, y: 2.3, z: 0.6, w: 1.3, h: 0.26, text: "NOT MORE RIGHT", bg: NAVY, col: GOLD, hold: true }); } },
        // 23 · It just gave them less time.: insert on the hourglass — the sand drains fast
        { set: "hall", word: [12, "It"], lead: 2, light: K.light("lamp", { hemi: 2.0 }), coc: 11, cam: CAM.fit([0.55, 0.78, 0.9], { w: 0.62, a0: 6, a1: 0, elev: 14, push: 0.06 }), act: (S, u, f) => {
          const wob = 0.06 * Math.sin(f * 0.9); S.actor("waiter", { x: 0.5, z: 0.5, expr: "nervous", prop: "hold", look: 0, tilt: wob });
          tray(0.55, 0.8, 0.85, "hour", wob); H.hg.level(0.45 + 0.55 * E.prog(f, wIt, wTime)); } },
        // 24 · time.: smash — the sand runs out and the whole tray crashes to the floor
        { set: "hall", word: [12, "time."], lead: 0, trans: "smash", light: HALL, coc: 5, cam: CAM.fit([0.4, 1.2, 0.6], { w: 2.8, a0: -4, a1: 0, elev: 5, push: 0.04 }), act: (S, u, f) => {
          const k = E.prog(f, wTime, wTime + 22); S.actor("waiter", { x: 0.5, z: 0.5, expr: "dazed", prop: "shrug", look: 0 });
          tray(0.55 + 0.3 * k, 0.8 - 0.65 * k, 0.85, "hour", 1.2 * k); spill(Math.min(1, k * 1.3)); H.hg.level(1);
          S.kick(wTime + 1, 0.35); S.pop("impact", wTime, 26, { x: 0.5, y: 2.2, z: 0.7, w: 1.1, h: 0.44, text: "CRASH!", sfx: "kick" }); } },
        // 25 · Would you borrow to double your bets? Yes or no.: calm end shot — Clive in the office, pointing up at the card
        { set: "office", word: [13, "Would"], light: OFF, steady: true, cam: CAM.fit([-0.9, 1.8, 0.4], { w: 2.5, a0: 3, a1: 1, elev: 2, push: 0.03 }), act: (S, u, f) => {
          H.scr.draw({ curve: CLIMB, t: 0.5, label: "THE FUND" }); S.actor("clive", { x: -0.9, z: 0.4, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
