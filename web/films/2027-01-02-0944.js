// "They Knew the Value" — lab stock markets with a known, shrinking value still bubbled (Smith, Suchanek & Williams,
// Econometrica 1988; Porter & Smith 1994/2003 summary: 15 periods, value = remaining expected dividends, bubbles then a
// crash to value by the last period; once-experienced traders smaller bubbles, third session near value).
// Invented for illustration: "you" (Rookie Ray), every trader, the desert campus, the lab, the concert street, the coin
// tower and the relay track. The economists are NOT depicted (no experimenter on screen). Charts are shapes, not data.
// Worlds: a sunny desert campus with an adobe ECONOMICS LAB; a beige 1980s computer lab with green-screen terminals and a
// big wall chart; a coin-tower stage (the value, one coin gone per round); a rainy-night concert street with a SOLD OUT
// marquee; metaphor: a relay track where traders hand a glowing SHARE to the next buyer until the line ends.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d8362c", GREEN = "#4fd18b", NAVY = "#14213a", PINK = "#ff5fa2", BEIGE = "#e4d8bc", TEAL = "#2f8a8a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, sub) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    let z = H0 * (sub ? 0.36 : 0.56); const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width; if (m > 930) { z *= 930 / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * (sub ? 0.38 : 0.54));
    if (sub) { let z2 = H0 * 0.22; c.font = `bold ${Math.round(z2)}px Georgia, serif`; const m2 = c.measureText(sub).width; if (m2 > 900) { z2 *= 900 / m2; c.font = `bold ${Math.round(z2)}px Georgia, serif`; } c.fillText(sub, 512, H0 * 0.74); }
    return tex(B, cv); };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col });
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // the wall chart: VALUE steps down over 15 rounds (gold); PRICE (pink) drawn up to round k; mode bubble|small|flat
  const priceAt = (x, mode) => { const v = 1 - x;
    if (mode === "flat") return v + 0.03 * Math.sin(x * 40);
    const A = mode === "small" ? 0.35 : 1.0, peak = mode === "small" ? 0.55 : 0.68;
    const bump = x < peak ? Math.pow(x / peak, 1.4) : Math.max(0, 1 - Math.pow((x - peak) / (0.93 - peak), 0.7));
    return Math.max(0, v * (0.8 + 0.2 * Math.min(1, x * 4)) + A * bump * (0.6 + x)); };
  const chart = (B, w, h, x, y, z) => { const cv = document.createElement("canvas"); cv.width = 768; cv.height = Math.round((768 * h) / w); const t = tex(B, cv);
    const me = B.plate(w, h, glow(B, "#ffffff"), x, y, z, { d: 0.06, edge: "#2a2d36" }); me.material[4] = new B.THREE.MeshBasicMaterial({ map: t }); let key = "";
    const draw = (k, mode, round, danger) => { const kk = [k.toFixed(3), mode, round, danger].join(); if (kk === key) return; key = kk; const c = cv.getContext("2d"), Wd = cv.width, Hd = cv.height;
      c.fillStyle = danger ? "#2a0e14" : "#102018"; c.fillRect(0, 0, Wd, Hd); c.strokeStyle = "rgba(120,255,160,0.12)"; c.lineWidth = 2;
      for (let i = 1; i < 15; i++) { c.beginPath(); c.moveTo((i / 15) * Wd, Hd * 0.18); c.lineTo((i / 15) * Wd, Hd * 0.95); c.stroke(); }
      const X = (u) => 30 + u * (Wd - 60), Y = (v) => Hd * 0.93 - (v / 2.0) * Hd * 0.72;
      c.strokeStyle = GOLD; c.lineWidth = 10; c.beginPath(); for (let i = 0; i < 15; i++) { const v = 1 - i / 15; c.lineTo(X(i / 15), Y(v)); c.lineTo(X((i + 1) / 15), Y(v)); } c.stroke();
      if (k > 0) { c.strokeStyle = PINK; c.lineWidth = 12; c.lineJoin = "round"; c.beginPath(); const n = 120; for (let i = 0; i <= n * k; i++) { const u = i / n; c.lineTo(X(u), Y(priceAt(u, mode))); } c.stroke();
        const u = k, px = X(u), py = Y(priceAt(u, mode)); c.fillStyle = PINK; c.beginPath(); c.arc(px, py, 16, 0, 7); c.fill(); }
      c.font = "bold 44px Arial"; c.fillStyle = GOLD; c.textAlign = "left"; c.fillText("VALUE", 30, Hd * 0.12); c.fillStyle = PINK; c.fillText("PRICE", 200, Hd * 0.12);
      c.font = "bold 36px Arial"; c.fillStyle = "#cfe8d8"; c.textAlign = "right"; c.fillText(`ROUND ${round}/15`, Wd - 24, Hd * 0.12); t.needsUpdate = true; };
    draw(0, "bubble", 1, false); return { draw }; };
  // a beige 1980s terminal with a green screen
  const terminal = (B, x, z, ry) => { const g = B.grp(x, 0.78, z, ry ?? 0, 1); B.box(0.56, 0.46, 0.5, "#d8ccb0", 0, 0, 0, { in: g }); B.plate(0.44, 0.32, glow(B, "#2a6a3a"), 0, 0.24, 0.26, { in: g, d: 0.01 });
    for (let i = 0; i < 3; i++) B.box(0.3 - i * 0.06, 0.02, 0.005, glow(B, "#8aff9a"), -0.04, 0.32 - i * 0.07, 0.275, { in: g, cast: false }); B.box(0.5, 0.04, 0.2, "#cfc2a4", 0, -0.0, 0.42, { in: g }); return g; };

  return {
    cast: {
      you: { jacket: "#c8643a", pants: "#3a4a6a", boots: "#2a1a14", hat: "hair", hair: "#3a2414", skin: "#f0c8a0", buttons: GOLD },
      t1: { jacket: "#3f7ab5", pants: "#2a2a40", boots: "#1a1a1e", hat: "hair", hair: "#e0b060", skin: "#f5d0b0", dress: "#3f7ab5" },
      t2: { jacket: "#6a3ac8", pants: "#2a2a30", boots: "#1a1a1e", hat: "cap", cap: GOLD, skin: "#a8744c" },
      t3: { jacket: "#2f8a5a", pants: "#3a3a48", boots: "#1a1a1e", hat: "hair", hair: "#221812", skin: "#c99067", moustache: "#221812" },
      fan: { jacket: "#e84a6a", pants: "#2a2a40", boots: "#1a1a1e", hat: "beanie", cap: "#2f5fb5", pom: GOLD, skin: "#f0c0a0" },
      fan2: { jacket: "#f2d04e", pants: "#2a2a40", boots: "#1a1a1e", hat: "bowler", skin: "#8a5a3a" },
    },
    sets: {
      // sunny desert campus: an adobe ECONOMICS LAB, palms, cacti, a boxy 1980s car
      campus: (B) => {
        B.set.landscape({ kind: "desert", seed: 7, count: 10, clear: 10 });
        B.facade({ style: "adobe", w: 7, x: 0, z: -6.5, col: "#e0b890" });
        B.plate(3.4, 0.55, fit(B, "ECONOMICS LAB", "#7a3a2a", CREAM, 3.4, 0.55), 0, 2.6, -3.9, { d: 0.05, edge: "#4a2a1a" });
        H.door = B.prop.door({ x: 0, z: -3.95 });
        for (const [x, z] of [[-4.2, -3.2], [4.4, -3.6]]) B.prop.tree({ kind: "palm", x, z });
        B.prop.tree({ kind: "cactus", x: -2.8, z: -1.2 }); B.prop.tree({ kind: "cactus", x: 3.2, z: -0.4 });
        H.car = B.dyn(B.grp(-3.0, 0, 1.2, 0.2, 1)); B.prop.car({ col: "#c8a05a", in: H.car });
        H.cal = B.dyn(B.plate(1.2, 0.5, fit(B, "SESSION 2", GOLD, INK, 1.2, 0.5), 2.0, 1.4, -3.9, { d: 0.04 }));
      },
      // the 1980s computer lab: beige walls, rows of terminals, a big wall chart, clock, a pink bubble above it all
      lab: (B) => {
        B.set.room({ style: "office", wall: "plaster:#e4d8bc", floor: "carpet:#5a6a7a", w: 12, d: 9, h: 3.8, windows: [-4.2, 4.2], door: false });
        H.chart = chart(B, 4.2, 2.2, 0, 1.55, -4.38);
        B.plate(2.0, 0.34, fit(B, "LAB MARKET", NAVY, GOLD, 2.0, 0.34), 0, 3.32, -4.38, { d: 0.03 });
        B.prop.clock({ x: 3.4, y: 2.9, z: -4.4, r: 0.35 });
        for (const [x, z] of [[-2.4, -1.4], [0, -1.4], [2.4, -1.4], [-2.4, 0.8], [0, 0.8], [2.4, 0.8]]) { B.prop.desk({ x, z, w: 1.6, col: "#c8b890" }); terminal(B, x - 0.2, z - 0.1); }
        H.cash = hide(B.dyn(B.grp(0.55, 0.81, 0.65, 0.2, 1))); B.prop.cash({ n: 4, in: H.cash });
        const bm = new B.THREE.MeshBasicMaterial({ color: PINK, transparent: true, opacity: 0.38 });
        H.bubble = hide(B.dyn(B.ball(1.0, bm, 0, 2.7, -2.6, { seg: 32, cast: false })));
        H.shine = hide(B.dyn(B.ball(0.14, glow(B, "#ffffff"), -0.45, 3.1, -1.75, { cast: false })));
        B.prop.lamp({ kind: "hang", x: -2, y: 3.8, z: -0.4, intensity: 3 }); B.prop.lamp({ kind: "hang", x: 2, y: 3.8, z: -0.4, intensity: 3 });
      },
      // the value as a tower of 15 gold coins on a pedestal; one coin disappears per round
      tower: (B) => {
        B.set.stage({ floor: "#3a2a5a", back: "#2a1f48", r: 14 });
        B.prop.pedestal({ x: 0, z: -1.0, r: 0.9, h: 0.6, col: "#f4efe2" });
        H.coins = []; for (let i = 0; i < 15; i++) H.coins.push(B.dyn(B.cyl(0.38, 0.38, 0.09, "#f2c14e", (i % 2) * 0.02, 0.6 + i * 0.1, -1.0, { seg: 28 })));
        H.tlabel = B.plate(1.6, 0.34, fit(B, "VALUE = DIVIDENDS LEFT", GOLD, INK, 1.6, 0.34), 0, 0.3, -0.05, { d: 0.03 });
        H.tlamp = B.lamp(0, 3.6, 1.2, "#ffe8b8", 3, 9);
      },
      // rainy-night concert street: brick facades, a bulb marquee, a ticket booth, a rope line of eager fans
      concert: (B) => {
        B.set.street({ style: "brick", lit: true, seed: 5, signs: ["HOT TICKETS", "CAFE"] });
        B.prop.bulbSign({ x: -0.4, y: 2.6, z: -4.2, w: 1.9, h: 0.7, text: "SOLD OUT", bg: "#2a1a2a", fg: "#ffd84a" });
        B.box(1.4, 2.2, 1.0, "#7a2a3a", -1.8, 0, -3.2); B.plate(1.1, 0.3, fit(B, "TICKETS", GOLD, INK, 1.1, 0.3), -1.8, 1.9, -2.69, { d: 0.02 });
        for (let i = 0; i < 6; i++) B.cyl(0.04, 0.05, 0.9, "#c9a44a", 1.0 + i * 0.7, 0, -1.6); B.box(3.6, 0.05, 0.05, "#c0353a", 2.75, 0.8, -1.6);
        H.ticket = B.dyn(B.grp(0, -5, 0, 0, 1)); B.plate(0.4, 0.2, fit(B, "ADMIT ONE", GOLD, INK, 0.4, 0.2), 0, 0, 0, { in: H.ticket, d: 0.01 });
      },
      // metaphor: a glowing relay track; traders hand a SHARE along, the last lane ends at the edge of the dark
      relay: (B) => {
        B.set.stage({ floor: "stripes:#c0353a:#e8e0d0", back: "#101828", r: 16 });
        for (let i = 0; i < 6; i++) { B.box(0.9, 0.04, 0.9, i === 5 ? "#05060a" : "#f4efe2", -4.5 + i * 1.8, 0, -0.6, { cast: false }); }
        H.share = B.dyn(B.grp(0, -5, 0, 0, 1)); B.box(0.44, 0.32, 0.3, glow(B, "#ffd84a"), 0, 0, 0, { in: H.share, cast: false });
        B.plate(0.4, 0.14, fit(B, "SHARE", GOLD, INK, 0.4, 0.14), 0, 0.16, 0.16, { in: H.share, d: 0.01 });
        B.plate(1.8, 0.4, fit(B, "NEXT BUYER?", NAVY, GOLD, 1.8, 0.4), 4.5, 2.4, -1.4, { d: 0.03 });
        H.rlamp = B.lamp(0, 4, 2, "#ffe8b8", 3, 12);
      },
    },
    shots: (() => {
      const LAB = K.light("office", { hemi: 2.0 }), LABEVE = K.light("lamp", { hemi: 1.9 }), LABRED = K.light("danger", { hemi: 1.9 }), DESERT = K.light("desert", { hemi: 2.1 });
      const STAGE = K.light("dream", { hemi: 1.8 }), RAIN = K.light("night", { hemi: 2.3 }), NEON = K.light("neon", { hemi: 2.3 }), GOLDEN = K.light("golden", { hemi: 2.0 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.45, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const traders = (S, f, expr, pad) => [["t1", -2.4, -0.55], ["t2", 2.4, -0.55], ["t3", -2.4, 1.65]].forEach(([c, x, z], i) =>
        S.actor(c, { x, z, expr: typeof expr === "function" ? expr(i) : expr, prop: pad ? "point" : "hold", look: x > 0 ? -0.5 : 0.5, tilt: pad ? 0.08 * Math.sin(f * 0.3 + i) : 0 }));
      const coinsLeft = (n) => H.coins.forEach((c, i) => (c.visible = i < n));
      const bub = (s) => { H.bubble.visible = s > 0.01; H.shine.visible = s > 0.2; H.bubble.scale.setScalar(Math.max(0.01, s)); H.shine.position.set(-0.45 * s, 2.7 + 0.4 * s, -2.6 + 0.85 * s); };

      const wEvery = W(0, "Everyone"), wKnew = W(0, "knew"), wWorth = W(0, "worth.");
      const wThey = W(1, "They"), wOver = W(1, "overpaid.");
      const wIn2 = W(2, "In"), wEcon = W(2, "economists"), wLab = W(2, "lab,"), wReal = W(2, "real"), wMoney = W(2, "money.");
      const wImag = W(3, "Imagine"), wDiv3 = W(3, "dividend"), wFif = W(3, "fifteen"), wThen = W(3, "then"), wNoth = W(3, "nothing.");
      const wEach = W(4, "Each"), wLess = W(4, "less"), wEvb = W(4, "Everybody"), wKnows = W(4, "knows");
      const wAnd5 = W(5, "And"), wClimb = W(5, "climbs"), wFar = W(5, "far"), wDivs = W(5, "dividends"), wPay5 = W(5, "pay.");
      const wHow = W(6, "How"), wValue6 = W(6, "value"), wMore6 = W(6, "more?");
      const wYou7 = W(7, "You"), wConc = W(7, "concert"), wBec = W(7, "because"), wOut = W(7, "outside"), wMore7 = W(7, "more.");
      const wNot8 = W(8, "not"), wYoure2 = W(8, "You're", 1), wNext8 = W(8, "next"), wBuyer8 = W(8, "buyer.");
      const wNear = W(9, "Near"), wVan = W(9, "vanishes,"), wCrash = W(9, "crashes"), wVal9 = W(9, "value.");
      const wSo10 = W(10, "So"), wBack = W(10, "back."), wSecond = W(10, "Second"), wSmall = W(10, "smaller");
      const wThird = W(11, "Third"), wGone = W(11, "gone.");
      const wKnowing = W(12, "Knowing"), wStop = W(12, "stop"), wLiving = W(12, "Living"), wCrash12 = W(12, "crash"), wDid = W(12, "did.");
      const wWould = W(13, "Would");

      // frame 0: the price line is already racing up the wall chart while traders wave their arms; the camera charges in
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 60)); return { p: [1.2 - 1.2 * k, 2.2 - 0.3 * k, 6.5 - 2.4 * k], t: [0, 1.9, -3.6], fov: 44 }; };
      // the relay: the share hops from runner to runner
      const runners = (S, f, n, endExpr) => { for (let i = 0; i < n; i++) S.actor(["t1", "t2", "t3", "fan", "you"][i % 5], { x: -4.5 + i * 1.8, z: -0.6, expr: i === n - 1 ? endExpr : "grin", prop: "hold", look: 0.5, key: "r" + i }); };
      const shareAt = (x, y, spin) => { H.share.position.set(x, y, -0.3); H.share.rotation.y = spin; };

      return [
        // 0 · Everyone in this market knew what a share was worth.: frame-0 action — price line racing up, traders bidding; title
        { set: "lab", f: 0, light: LAB, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          H.chart.draw(0.15 + 0.45 * E.easeOut(E.prog(f, 0, wWorth)), "bubble", 1 + Math.floor(8 * E.prog(f, 0, wWorth)), false);
          traders(S, f, (i) => (i === 1 ? "laugh" : "grin"), true);
          S.actor("you", { x: 0, z: 1.65, expr: "grin", prop: "point", look: 0 });
          titled(S, hookCam(f), "THEY KNEW THE VALUE");
          S.pop("arrow", 10, 40, { x: 1.4, y: 2.4, z: -4.2, w: 0.5, h: 0.5, dir: "up", sfx: "whoosh" }); } },
        // 1 · knew what a share was worth: Ray at his terminal taps the gold VALUE steps, a bulb pops
        { set: "lab", word: [0, "knew"], lead: 3, light: LAB, coc: 6, cam: CAM.fit([0, 1.5, 1.2], { w: 2.0, a0: -14, a1: -6, elev: 4, push: 0.07 }), act: (S, u, f) => {
          H.chart.draw(0.6, "bubble", 9, false); S.actor("you", { x: 0, z: 1.65, expr: "smile", prop: "point", look: 0.2 });
          S.pop("bulb", wWorth - 4, 26, { x: 0.45, y: 2.35, z: 1.7, w: 0.3, h: 0.4 }); } },
        // 2 · They still overpaid.: smash onto the wall chart — pink price soars far above gold value
        { set: "lab", word: [1, "They"], lead: 2, trans: "smash", light: LAB, coc: 8, cam: CAM.fit([0, 1.65, -4.3], { w: 4.6, a0: 4, a1: 0, elev: 1, push: 0.08 }), act: (S, u, f) => {
          H.chart.draw(0.6 + 0.08 * E.prog(f, S.a, wOver), "bubble", 10, false);
          S.kick(wOver + 2, 0.12); S.pop("impact", wOver, 30, { x: 0.9, y: 3.0, z: -4.2, w: 1.5, h: 0.5, text: "OVERPAID!" }); } },
        // 3 · In the eighties, economists built a tiny stock market: whip to the sunny desert campus
        { set: "campus", word: [2, "In"], trans: "whip", dir: 1, light: DESERT, coc: 4, cam: CAM.fit([0, 1.8, -3.9], { w: 6.2, a0: 10, a1: 3, elev: 6, push: 0.05 }), act: (S, u, f) => {
          H.cal.visible = false; S.pop("label", wIn2 + 4, 54, { x: 0, y: 3.5, z: -3.8, w: 1.6, h: 0.36, text: "THE 1980s", bg: NAVY, col: GOLD, hold: true });
          S.actor("t2", { x: E.lerp(2.6, 0.9, u), z: -1.6, side: true, flip: true, mode: "march", phase: f * 0.12, expr: "grin" }); } },
        // 4 · in a lab,: insert on the ECONOMICS LAB sign as the door swings open
        { set: "campus", word: [2, "tiny"], lead: 2, trans: "dissolve", light: DESERT, coc: 10, cam: CAM.fit([0, 2.1, -3.8], { w: 2.6, a0: -6, a1: 0, elev: 3, push: 0.09 }), act: (S, u, f) => {
          H.cal.visible = false; S.pop("sparks", wLab - 4, 24, { x: 0, y: 2.9, z: -3.7, w: 1.6, h: 0.5 }); } },
        // 5 · with real money.: cut inside — a stack of bills on a desk, dollars fly
        { set: "lab", word: [2, "with"], lead: 2, light: LAB, coc: 11, cam: CAM.fit([0.55, 1.0, 0.7], { w: 1.2, a0: 10, a1: 4, elev: 18, push: 0.08 }), act: (S, u, f) => {
          H.chart.draw(0, "bubble", 1, false); H.cash.visible = true;
          for (let i = 0; i < 4; i++) S.pop("dollar", wReal + i * 4, 22, { x: 0.3 + i * 0.18, y: 1.2, z: 0.8, w: 0.18, h: 0.18, rise: 0.6, spin: 1, sfx: i ? false : undefined });
          S.pop("label", wMoney - 4, 30, { x: 0.55, y: 1.55, z: 0.75, w: 0.7, h: 0.2, text: "REAL CASH", bg: GREEN, col: INK, hold: true }); } },
        // 6 · Imagine you hold shares: Ray at his terminal, labelled, proud
        { set: "lab", word: [3, "Imagine"], trans: "dissolve", light: LAB, coc: 6, cam: CAM.fit([0, 1.35, 1.9], { w: 2.2, a0: 12, a1: 6, elev: 4, push: 0.06 }), act: (S, u, f) => {
          H.chart.draw(0.02, "bubble", 1, false); S.actor("you", { x: 0, z: 1.65, expr: "grin", prop: "hold", look: -0.1 });
          S.pop("label", wImag + 10, 44, { x: 0, y: 2.3, z: 1.8, w: 1.1, h: 0.24, text: "YOU · ROOKIE RAY", bg: GOLD, col: INK, hold: true }); } },
        // 7 · that pay a small dividend for fifteen rounds,: push through the terminal into the coin tower stage
        { set: "tower", word: [3, "dividend"], lead: 3, trans: "zoom", light: STAGE, coc: 5, cam: CAM.fit([0, 1.2, -1.0], { w: 2.8, a0: -10, a1: 4, elev: 8, push: 0.06 }), act: (S, u, f) => {
          coinsLeft(15); S.pop("label", wFif, 50, { x: 0, y: 2.55, z: -1.0, w: 1.2, h: 0.3, text: "15 ROUNDS", bg: NAVY, col: GOLD, hold: true });
          S.pop("coin", wDiv3, 24, { x: 0.8, y: 1.4, z: -0.8, w: 0.2, h: 0.2, rise: 0.6, spin: 1 }); } },
        // 8 · then nothing.: the tower vanishes in a puff — empty pedestal
        { set: "tower", word: [3, "then"], lead: 1, light: STAGE, coc: 6, cam: CAM.fit([0, 1.0, -1.0], { w: 2.4, a0: 6, a1: 0, elev: 6, push: 0.06 }), act: (S, u, f) => {
          coinsLeft(f < wNoth ? 15 : 0); S.pop("puff", wNoth - 1, 24, { x: 0, y: 1.3, z: -0.9, w: 1.2, h: 0.9 });
          S.pop("label", wNoth + 2, 30, { x: 0, y: 2.4, z: -1.0, w: 0.9, h: 0.28, text: "WORTH $0", bg: RED, col: CREAM, hold: true }); } },
        // 9 · Each share is worth less every round.: the tower again, one coin pops off per beat
        { set: "tower", word: [4, "Each"], trans: "dissolve", light: STAGE, coc: 5, cam: CAM.fit([0, 1.3, -1.0], { w: 3.0, a0: -8, a1: 2, elev: 10, push: 0.05 }), act: (S, u, f) => {
          const gone = Math.min(9, Math.max(0, Math.floor((f - wEach) / 7))); coinsLeft(15 - gone);
          for (let i = 0; i < 6; i++) S.pop("coin", wEach + 7 * (i + 1), 14, { x: 0.5, y: 2.0 - i * 0.08, z: -0.9, w: 0.16, h: 0.16, rise: 0.5, spin: 1, pop: false, sfx: i % 2 ? false : undefined });
          S.pop("arrow", wLess - 2, 30, { x: 0.9, y: 1.6, z: -0.8, w: 0.4, h: 0.4, dir: "down" }); } },
        // 10 · Everybody knows it.: back in the lab, all traders nod — "We know!"
        { set: "lab", word: [4, "Everybody"], lead: 2, trans: "whip", dir: -1, light: LAB, coc: 5, cam: CAM.fit([0, 1.4, 0.6], { w: 4.6, a0: 6, a1: 0, elev: 6, push: 0.05 }), act: (S, u, f) => {
          H.chart.draw(0.05, "bubble", 2, false); traders(S, f, "smile", false); S.actor("you", { x: 0, z: 1.65, expr: "smile", prop: "shrug", look: 0 });
          S.say("We know!", wEvb + 2, 36, { x: 1.6, y: 2.45, z: -0.2, w: 1.2, h: 0.42, tail: "right" }); } },
        // 11 · And yet the price climbs: whip to the chart — the pink line climbs over the gold steps
        { set: "lab", word: [5, "And"], trans: "whip", dir: 1, light: LAB, coc: 8, cam: CAM.fit([0, 1.7, -4.3], { w: 4.4, a0: -6, a1: 0, elev: 1, push: 0.08 }), act: (S, u, f) => {
          const k = E.prog(f, wAnd5, wDivs); H.chart.draw(0.08 + 0.52 * k, "bubble", 2 + Math.floor(8 * k), false);
          S.pop("arrow", wClimb, 34, { x: 1.2, y: 2.6, z: -4.2, w: 0.5, h: 0.5, dir: "up" }); } },
        // 12 · far above what the dividends could pay.: traders frantic, arms up, sweat; a tiny coin vs a giant price tag
        { set: "lab", word: [5, "far"], lead: 2, light: LAB, coc: 5, cam: CAM.fit([-1.2, 1.5, 0.6], { w: 4.4, a0: -20, a1: -12, elev: 6, push: 0.06 }), act: (S, u, f) => {
          H.chart.draw(0.62, "bubble", 10, false); traders(S, f, (i) => (i === 0 ? "laugh" : "grin"), true);
          S.actor("you", { x: 0, z: 1.65, expr: "laugh", prop: "fists", look: -0.3 });
          S.pop("sweat", wDivs - 4, 30, { x: -2.2, y: 1.8, z: -0.4, w: 0.3, h: 0.3 }); S.kick(wPay5, 0.08); } },
        // 13 · How can people who know the value pay more?: dissolve — evening lab, Ray alone, chin in hand
        { set: "lab", word: [6, "How"], trans: "dissolve", light: LABEVE, coc: 6, cam: CAM.fit([0, 1.4, 1.7], { w: 1.9, a0: -4, a1: 3, elev: 3, push: 0.1 }), act: (S, u, f) => {
          H.chart.draw(0.62, "bubble", 10, false); S.actor("you", { x: 0, z: 1.65, expr: "nervous", prop: "chin", look: 0 });
          S.pop("question", wValue6 - 4, 30, { x: 0.5, y: 2.3, z: 1.75, w: 0.3, h: 0.45 }); } },
        // 14 · You see, it's like a concert ticket: whip to the rainy-night concert street — Ray holds up his ticket
        { set: "concert", word: [7, "You"], trans: "whip", dir: -1, light: NEON, coc: 4, cam: CAM.fit([-0.6, 1.7, -2.2], { w: 4.2, a0: 8, a1: 2, elev: 6, push: 0.05 }), act: (S, u, f) => {
          S.actor("you", { x: -0.9, z: -1.6, expr: "grin", prop: "up", look: 0.2 }); H.ticket.position.set(-0.62, 2.1, -1.35);
          S.pop("label", wConc, 40, { x: -0.9, y: 2.6, z: -1.4, w: 1.1, h: 0.28, text: "ONE TICKET", bg: GOLD, col: INK, hold: true }); } },
        // 15 · because someone outside will pay more.: fans behind the rope wave cash — "I'll pay double!"
        { set: "concert", word: [7, "because"], lead: 2, light: RAIN, coc: 5, cam: CAM.fit([2.6, 1.4, -1.4], { w: 3.8, a0: -14, a1: -6, elev: 5, push: 0.06 }), act: (S, u, f) => {
          S.actor("fan", { x: 2.0, z: -1.2, expr: "laugh", prop: "up", look: -0.6 }); S.actor("fan2", { x: 3.2, z: -1.1, expr: "grin", prop: "wave", wave: f * 0.2, look: -0.6 });
          for (let i = 0; i < 3; i++) S.pop("dollar", wOut + i * 5, 22, { x: 2.0 + i * 0.5, y: 2.2, z: -1.0, w: 0.18, h: 0.18, rise: 0.4, spin: 1, sfx: i ? false : undefined });
          S.say("I'll pay double!", wOut - 4, 40, { x: 2.5, y: 2.5, z: -0.9, w: 1.5, h: 0.46 }); } },
        // 16 · You're not buying the dividends.: push through the ticket into the relay track — runners pass the SHARE
        { set: "relay", word: [8, "You're"], lead: 2, trans: "zoom", light: STAGE, coc: 4, cam: CAM.fit([-2.0, 1.3, -0.6], { w: 3.6, a0: 10, a1: 2, elev: 3, push: 0.05 }), act: (S, u, f) => {
          runners(S, f, 5, "grin"); const k = E.prog(f, S.a, wYoure2 + 6), p = k * 2; const i0 = Math.floor(p), fr = p - i0;
          shareAt(-4.5 + (i0 + fr) * 1.8, 1.3 + 0.5 * Math.sin(fr * PI), f * 0.1);
          S.pop("label", wNot8 + 4, 40, { x: -2.8, y: 2.6, z: -0.6, w: 1.5, h: 0.3, text: "NOT THE DIVIDENDS", bg: RED, col: CREAM, hold: true }); } },
        // 17 · You're buying the next buyer.: the share hops on down the line toward NEXT BUYER?
        { set: "relay", word: [8, "You're", 1], lead: 2, light: STAGE, coc: 5, cam: CAM.fit([2.6, 1.3, -0.6], { w: 3.6, a0: -8, a1: -2, elev: 3, push: 0.06 }), act: (S, u, f) => {
          runners(S, f, 5, "grin"); const k = E.prog(f, S.a, wBuyer8 + 8), p = 2 + k * 2; const i0 = Math.floor(p), fr = p - i0;
          shareAt(-4.5 + (i0 + fr) * 1.8, 1.3 + 0.5 * Math.sin(fr * PI), f * 0.1);
          S.pop("arrow", wNext8, 30, { x: 4.5, y: 1.6, z: -0.6, w: 0.4, h: 0.4, dir: "down" }); } },
        // 18 · Near the end, the next buyer vanishes,: Ray is last, holding the share; the next lane is empty — puff
        { set: "relay", word: [9, "Near"], trans: "dissolve", light: K.light("night", { hemi: 1.7 }), coc: 5, cam: CAM.fit([3.6, 1.25, -0.6], { w: 3.2, a0: -10, a1: -4, elev: 3, push: 0.07 }), act: (S, u, f) => {
          S.actor("t3", { x: 0.9, z: -0.6, expr: "smile", prop: "hold", look: 0.5 }); S.actor("you", { x: 2.7, z: -0.6, expr: f > wVan ? "shock" : "grin", prop: "hold", look: 0.6 });
          shareAt(2.95, 1.2, 0); if (f < wVan) S.actor("fan", { x: 4.5, z: -0.6, expr: "grin", prop: "up", look: -0.6 });
          S.pop("puff", wVan, 26, { x: 4.5, y: 1.0, z: -0.5, w: 1.0, h: 1.2 }); S.pop("question", wVan + 8, 26, { x: 4.5, y: 2.0, z: -0.5, w: 0.3, h: 0.45 }); } },
        // 19 · and the price crashes back to value.: smash to the red lab — the pink line plunges onto the gold steps
        { set: "lab", word: [9, "crashes"], lead: 4, trans: "smash", light: LABRED, coc: 6, cam: CAM.fit([0, 1.75, -4.3], { w: 4.6, a0: 6, a1: -2, elev: 1, push: 0.08 }), act: (S, u, f) => {
          const k = E.easeIn(E.prog(f, wCrash - 4, wVal9 + 4)); H.chart.draw(0.68 + 0.32 * k, "bubble", 11 + Math.floor(4 * k), true);
          S.kick(wCrash + 4, 0.2); S.pop("impact", wCrash + 2, 30, { x: 1.3, y: 3.0, z: -4.2, w: 1.3, h: 0.5, text: "CRASH!" }); S.pop("arrow", wCrash, 30, { x: 1.6, y: 2.0, z: -4.2, w: 0.5, h: 0.5, dir: "down" }); } },
        // 20 · So they brought the same traders back.: flash — next morning, the same traders walk back into the adobe lab
        { set: "campus", word: [10, "So"], trans: "flash", light: GOLDEN, coc: 4, cam: CAM.fit([0.2, 1.5, -2.2], { w: 5.0, a0: -8, a1: 0, elev: 6, push: 0.05 }), act: (S, u, f) => {
          H.cal.visible = true; ["t1", "t2", "you"].forEach((c, i) => S.actor(c, { x: E.lerp(-2.6 + i * 0.9, -0.6 + i * 0.9, u), z: -2.0 + i * 0.3, side: true, mode: "march", phase: f * 0.12 + i, expr: c === "you" ? "nervous" : "neutral", key: "w" + i }));
          S.pop("label", wBack - 2, 40, { x: 0, y: 3.5, z: -3.8, w: 1.5, h: 0.32, text: "SAME TRADERS", bg: NAVY, col: GOLD, hold: true }); } },
        // 21 · Second time, a smaller bubble.: the lab — a small pink bubble floats over the chart, a small hump
        { set: "lab", word: [10, "Second"], lead: 2, trans: "whip", dir: 1, light: LAB, coc: 6, cam: CAM.fit([0, 2.1, -3.0], { w: 4.4, a0: 8, a1: 2, elev: 4, push: 0.06 }), act: (S, u, f) => {
          H.chart.draw(0.2 + 0.5 * E.prog(f, S.a, wSmall + 20), "small", 2, false); bub(0.5 * E.easeOut(E.prog(f, wSmall - 6, wSmall + 8)));
          S.pop("label", wSecond + 2, 40, { x: 0, y: 3.5, z: -4.2, w: 1.5, h: 0.3, text: "SESSION 2", bg: GOLD, col: INK, hold: true }); } },
        // 22 · Third time, the bubble was gone.: calm — price rides right on the value steps, Ray shrugs, relaxed
        { set: "lab", word: [11, "Third"], trans: "dissolve", light: LAB, coc: 5, cam: CAM.fit([0, 1.7, -1.6], { w: 4.6, a0: -6, a1: 0, elev: 4, push: 0.05 }), act: (S, u, f) => {
          H.chart.draw(0.3 + 0.6 * E.prog(f, S.a, wGone + 10), "flat", 3, false);
          traders(S, f, "neutral", false); S.actor("you", { x: 0, z: 1.65, expr: "smile_closed", prop: "hold", look: 0 });
          S.pop("label", wThird + 2, 40, { x: 0, y: 3.5, z: -4.2, w: 1.5, h: 0.3, text: "SESSION 3", bg: GREEN, col: INK, hold: true });
          S.say("Not again.", wGone - 8, 34, { x: 1.6, y: 2.45, z: -0.2, w: 1.2, h: 0.42, tail: "right" }); } },
        // 23 · Knowing the value didn't stop the bubble.: a fresh group of rookies; a giant pink bubble swells over them
        { set: "lab", word: [12, "Knowing"], trans: "cut", light: LABEVE, coc: 5, cam: CAM.fit([0, 1.9, -1.0], { w: 5.4, a0: 6, a1: 0, elev: 6, push: 0.05 }), act: (S, u, f) => {
          H.chart.draw(0.55, "bubble", 9, false); bub(0.7 + 0.5 * E.prog(f, S.a, wStop + 20));
          S.actor("fan", { x: -2.4, z: -0.55, expr: "laugh", prop: "point", look: 0.5 }); S.actor("fan2", { x: 2.4, z: -0.55, expr: "grin", prop: "point", look: -0.5 });
          S.pop("label", wKnowing + 6, 36, { x: 0, y: 3.55, z: -4.2, w: 1.6, h: 0.3, text: "NEW ROOKIES", bg: PINK, col: CREAM, hold: true }); } },
        // 24 · Living through the crash did.: Ray, the veteran, pokes the bubble with his pencil — POP on "did."
        { set: "lab", word: [12, "Living"], lead: 2, light: LABEVE, coc: 5, cam: CAM.fit([0.5, 1.9, -1.6], { w: 3.4, a0: -8, a1: -2, elev: 4, push: 0.07 }), act: (S, u, f) => {
          const popped = f >= wDid; H.chart.draw(popped ? 0.9 : 0.55, popped ? "flat" : "bubble", 9, false); bub(popped ? 0 : 1.2);
          S.actor("fan", { x: -2.4, z: -0.55, expr: popped ? "shock" : "laugh", prop: "point", look: 0.5 });
          S.actor("you", { x: E.lerp(1.6, 0.9, E.easeOut(E.prog(f, S.a, wDid))), z: -1.2, expr: popped ? "grin" : "stern", prop: "up", look: -0.4 });
          S.pop("label", wLiving + 4, 36, { x: 1.2, y: 2.3, z: -1.1, w: 1.0, h: 0.24, text: "VETERAN", bg: GOLD, col: INK, hold: true });
          S.kick(wDid + 1, 0.3); S.pop("impact", wDid, 30, { x: 0, y: 2.9, z: -2.4, w: 1.2, h: 0.46, text: "POP!", sfx: "kick" });
          for (let i = 0; i < 5; i++) S.pop("sparks", wDid + i * 2, 18, { x: -0.8 + i * 0.4, y: 2.6 + 0.2 * (i % 2), z: -2.5, w: 0.5, h: 0.4, pop: false, sfx: false }); } },
        // 25 · Would you have bought that bubble? Yes or no.: calm end shot — Ray in the lab, pointing up at the card
        { set: "lab", word: [13, "Would"], light: LAB, steady: true, cam: CAM.fit([0, 1.55, 1.65], { w: 2.5, a0: 3, a1: 1, elev: 2, push: 0.03 }), act: (S, u, f) => {
          H.chart.draw(0.9, "flat", 15, false); S.actor("you", { x: 0, z: 1.65, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
