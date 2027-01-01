// "The Switch Nobody Deleted" — Knight Capital, August 1, 2012.
// SEC order (Oct 16, 2013, File 3-15570): new RLP code was not copied to one of the eight SMARS servers; the new code
// repurposed a flag that used to activate Power Peg (unused since 2003); in ~45 minutes after the open Knight sent more
// than 4 million orders (4 million executions in 154 stocks, 397M+ shares), took several billion dollars of unwanted
// positions and lost $460M (company said $440M). Shares fell ~75% in two days (NYT); a $400M rescue gave investors
// a little more than 70% of the company (NBC/Reuters, HuffPost).
// Invented for illustration: Sleepy Sam (the real technician is unnamed and not depicted), "you", the toddler,
// the rescuers, the house with the light switch, the basement machine, every set. No living person, no real logo.
// Worlds: a blue-lit server room (eight numbered racks), a 2012 trading floor (desks of screens, 9:30 wall clock),
// your living room (sofa, share certificate, TV, a relabeled wall switch), a toy-shop stage (toddler with a credit card),
// a dusty brick basement (metaphor: the old POWER PEG machine under a sheet), a rainy-night boardroom (rescuers slice
// the company pie).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d8362c", GREEN = "#2fae5e", BLUE = "#3f8fe0", NAVY = "#14213a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, sub) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    let z = H0 * (sub ? 0.36 : 0.56); const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width; if (m > 930) { z *= 930 / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * (sub ? 0.38 : 0.54));
    if (sub) { let z2 = H0 * 0.22; c.font = `bold ${Math.round(z2)}px Georgia, serif`; const m2 = c.measureText(sub).width; if (m2 > 900) { z2 *= 900 / m2; c.font = `bold ${Math.round(z2)}px Georgia, serif`; } c.fillText(sub, 512, H0 * 0.74); }
    return tex(B, cv); };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col });
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };

  // server room geometry: eight racks on the left of the aisle, rack 1 nearest the door, rack 8 at the far end
  const RX = -1.3, rz = (i) => 3 - (i - 1) * 1.0; // i = 1..8
  const FX = RX + 0.46; // front face of the racks (facing +x, the aisle)

  return {
    cast: {
      you: { jacket: "#2f6a8a", pants: "#3a3a48", boots: "#2a1a14", hat: "hair", hair: "#3a2416", skin: "#f0c8a0", buttons: "#f2c14e" },
      sam: { jacket: "#6a6a78", pants: "#2a2a34", boots: "#1a1a1e", hat: "beanie", cap: "#e0702c", pom: "#f2c14e", skin: "#e8b890", moustache: "#6a4a2a" },
      tot: { jacket: "#f2c14e", pants: "#3f8fe0", boots: "#f4f1ea", hat: "hair", hair: "#c8843a", skin: "#f5d0b0", build: "kid" },
      t1: { jacket: "#2a3a5a", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#1a1410", skin: "#c99067" },
      t2: { jacket: "#e8e4dc", pants: "#3a3a48", boots: "#1a1a1e", hat: "hair", hair: "#e8c060", skin: "#f5d0b0", dress: "#3a5a8a" },
      r1: { jacket: "#1e1e26", pants: "#1e1e26", boots: "#0e0e10", hat: "bowler", skin: "#f0c8a0", moustache: "#2a1a10" },
      r2: { jacket: "#3a2a4a", pants: "#1e1e26", boots: "#0e0e10", hat: "hair", hair: "#8a8a90", skin: "#8a5a3a" },
      r3: { jacket: "#4a3a1e", pants: "#1e1e26", boots: "#0e0e10", hat: "tophat", skin: "#f5c9a0" },
    },
    sets: {
      // blue-lit server room: eight numbered racks with LED strips, a toggle switch on rack 8
      servers: (B) => {
        B.set.room({ style: "modern", wall: "panel:#2a3242", floor: "tiles:#3a4252:#2a303c", w: 7, d: 11, h: 3.2, door: false });
        H.grn = []; H.red = []; H.blu = [];
        for (let i = 1; i <= 8; i++) { const z = rz(i);
          B.box(0.9, 2.1, 0.86, "metal:#2a2e38", RX, 0, z); B.box(0.02, 1.9, 0.78, "#11141c", FX, 0.1, z);
          B.plate(0.34, 0.3, fit(B, String(i), i === 8 ? RED : CREAM, INK, 0.34, 0.3), FX + 0.02, 1.85, z, { d: 0.01, ry: PI / 2 });
          const mk = (col) => { const g = B.dyn(B.grp(FX + 0.03, 0, z, 0, 1)); for (let r = 0; r < 7; r++) for (let c = 0; c < 3; c++) B.box(0.01, 0.05, 0.1, glow(B, col), 0, 0.3 + r * 0.21, -0.22 + c * 0.22, { in: g, cast: false }); return g; };
          H.blu[i] = mk("#5a8aff"); H.grn[i] = hide(mk("#4cff8a")); H.red[i] = hide(mk("#ff3a2a")); }
        // right-hand racks (generic)
        for (let j = 0; j < 8; j++) { const z = 3 - j; B.box(0.9, 2.1, 0.86, "metal:#2a2e38", 1.3, 0, z); for (let r = 0; r < 6; r++) B.box(0.01, 0.05, 0.5, glow(B, r % 2 ? "#5a8aff" : "#3a5acc"), 0.84, 0.4 + r * 0.24, z, { cast: false }); }
        // the switch on rack 8
        B.box(0.04, 0.26, 0.18, "#d8d4cc", FX + 0.04, 1.05, rz(8) + 0.2);
        H.lever = B.dyn(B.grp(FX + 0.07, 1.18, rz(8) + 0.2, 0, 1)); B.box(0.05, 0.13, 0.05, RED, 0.02, 0.05, 0, { in: H.lever });
        B.lamp(0, 2.9, 1, "#8ab0ff", 4, 12); B.lamp(0, 2.9, -3, "#8ab0ff", 4, 10); H.alarm = B.lamp(RX + 1, 2.2, rz(8), "#ff3a2a", 0.001, 6);
      },
      // 2012 trading floor: rows of desks with two screens each, a wall clock, a name sign
      floor: (B) => {
        B.set.room({ style: "modern", w: 12, d: 9, h: 3.4, windows: [-3.6, 3.6], lit: true, door: false });
        H.scrs = [];
        for (const [x, z] of [[-2.2, -1.6], [0, -1.6], [2.2, -1.6], [-2.2, 0.4], [2.2, 0.4]]) { B.prop.desk({ x, z, w: 1.9, col: "#e8e6e2" });
          for (const dx of [-0.45, 0.45]) H.scrs.push(B.prop.screen({ x: x + dx, y: 0.81, z: z - 0.2, w: 0.78, h: 0.5, bg: "#0e1a2a", line: GREEN, ticker: "KCG", t: 1, stand: false }));
          B.prop.chair({ x, z: z + 0.7, ry: PI }); }
        H.clock = B.prop.clock({ x: 0, y: 2.65, z: -4.42, r: 0.36 });
        B.plate(2.6, 0.4, fit(B, "KNIGHT CAPITAL", NAVY, CREAM, 2.6, 0.4), -3.0, 2.7, -4.42, { d: 0.03 });
        B.plate(1.6, 0.4, fit(B, "JERSEY CITY", "#e8e6e2", NAVY, 1.6, 0.4), 3.0, 2.7, -4.42, { d: 0.03 });
        B.prop.plant({ x: -5.2, z: -3.6 }); B.prop.plant({ x: 5.2, z: -3.6 });
      },
      // your living room: sofa, coffee table with a share certificate, TV, a wall switch by the hallway
      home: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#6a8a7a", floor: "floor:#9a6b42", w: 10, d: 7, h: 3.0, windows: [-3.0], door: false });
        B.box(2.4, 0.45, 0.9, "#c8603a", 0, 0, -0.9); B.box(2.4, 0.55, 0.25, "#c8603a", 0, 0.45, -1.3); for (const x of [-1.25, 1.25]) B.box(0.2, 0.7, 0.9, "#b0502e", x, 0, -0.9);
        B.prop.table({ x: 0, z: 0.35, w: 1.3, d: 0.6, h: 0.42, col: "planks:#7a5030" });
        H.cert = B.dyn(B.grp(0, 0.43, 0.35, 0, 1)); B.plate(0.62, 0.42, fit(B, "KNIGHT CAPITAL", "#f4ecd0", "#2a5a3a", 0.62, 0.42, "100 SHARES"), 0, 0.005, 0, { in: H.cert, d: 0.01, rx: -PI / 2, edge: "#3a7a4a" });
        H.tv = B.prop.screen({ x: 0, y: 0.75, z: -3.2, w: 1.6, h: 0.95, bg: "#0e1a2a", line: GREEN, ticker: "KCG", t: 1, stand: false });
        B.box(1.9, 0.75, 0.45, "planks:#5a3a24", 0, 0, -3.2);
        // the wall switch (hallway side)
        B.box(0.18, 0.28, 0.03, "#f4efe2", 3.2, 1.25, -3.46);
        H.sw = B.dyn(B.grp(3.2, 1.25, -3.43, 0, 1)); B.box(0.05, 0.1, 0.04, "#d8d0c0", 0, 0, 0, { in: H.sw });
        H.tagNew = B.dyn(B.plate(0.34, 0.12, fit(B, "PORCH", GOLD, INK, 0.34, 0.12), 3.2, 1.5, -3.44, { d: 0.005 }));
        B.prop.lamp({ kind: "floor", x: -4.2, z: -2.8, intensity: 2.4 }); B.prop.plant({ x: 4.3, z: -3.0 });
      },
      // metaphor: dusty brick basement — the old POWER PEG machine under a sheet, a 2003 calendar, an empty DELETE bin
      cellar: (B) => {
        B.set.room({ style: "factory", wall: "brick:#6a4a3a", floor: "concrete:#5a5a58", w: 8, d: 6, h: 2.6, door: false });
        H.mach = B.dyn(B.grp(0, 0, -1.6, 0, 1));
        B.box(1.6, 1.5, 0.9, "metal:#8a7a5a", 0, 0, 0, { in: H.mach }); B.box(1.2, 0.36, 0.02, "#f4efe2", 0, 1.0, 0.46, { in: H.mach });
        B.plate(1.1, 0.3, fit(B, "POWER PEG", "#f4efe2", RED, 1.1, 0.3), 0, 1.03, 0.48, { in: H.mach, d: 0.005 });
        for (let i = 0; i < 4; i++) B.cyl(0.08, 0.08, 0.04, ["#e2453c", "#ffd84a", "#4fd18b", "#3f8fe0"][i], -0.5 + i * 0.33, 0.6, 0.46, { in: H.mach, rx: PI / 2 });
        B.box(0.5, 0.06, 0.2, "#2a2a2a", 0, 0.3, 0.46, { in: H.mach });
        H.eyes = [-0.35, 0.35].map((x) => hide(B.dyn(B.ball(0.11, glow(B, "#ffe24a"), x, 0.62, 0.5, { in: H.mach, cast: false }))));
        H.sheet = B.dyn(B.box(1.75, 1.6, 1.0, "#e8e2d4", 0, -0.02, -1.6));
        B.plate(0.5, 0.6, fit(B, "2003", "#f4efe2", RED, 0.5, 0.6, "CALENDAR"), -2.4, 1.4, -2.95, { d: 0.01 });
        B.cyl(0.25, 0.2, 0.55, "metal:#8a8a90", 2.0, 0, -1.2, { seg: 16 }); B.plate(0.4, 0.14, fit(B, "DELETE", "#8a8a90", INK, 0.4, 0.14), 2.0, 0.35, -0.94, { d: 0.005 });
        for (const [x, z] of [[-3, -2.4], [3.1, -2.6], [-3.2, 1]]) B.prop.crate({ x, z, size: 0.6, label: "OLD" });
        B.cyl(0.02, 0.02, 0.6, "#2a2a2a", 0, 2.0, -0.4); H.bulb = B.lamp(0, 2.0, -0.4, "#ffd89a", 3, 8); B.ball(0.08, glow(B, "#ffe8a8"), 0, 1.98, -0.4, { cast: false });
      },
      // toy-shop stage: shelves of coloured boxes, a toddler with a credit card
      toys: (B) => {
        B.set.stage({ floor: "#f0b83a", back: "#e86a9a" });
        for (let r = 0; r < 3; r++) { B.box(5, 0.05, 0.5, "planks:#8a5a34", 0, 0.5 + r * 0.7, -2.2); for (let i = 0; i < 9; i++) B.box(0.4, 0.45, 0.35, ["#3f8fe0", "#e2453c", "#4fd18b", "#f4efe2", "#8a4ac8"][(i + r) % 5], -2.1 + i * 0.52, 0.55 + r * 0.7, -2.2); }
        H.card = B.dyn(B.grp(0.32, 0.72, 0.35, 0, 1)); B.plate(0.36, 0.23, fit(B, "CREDIT CARD", "#2a4a8a", GOLD, 0.36, 0.23), 0, 0, 0, { in: H.card, d: 0.01, edge: GOLD });
        H.cart = B.dyn(B.grp(-0.9, 0, 0.2, 0.3, 1)); B.box(0.7, 0.45, 0.5, "metal:#c8c8d0", 0, 0.25, 0, { in: H.cart }); for (const x of [-0.28, 0.28]) B.ball(0.06, "#2a2a2a", x, 0.06, 0, { in: H.cart });
        H.boxes = []; for (let i = 0; i < 6; i++) H.boxes.push(hide(B.dyn(B.box(0.28, 0.28, 0.28, ["#3f8fe0", "#e2453c", "#4fd18b", "#8a4ac8", "#f4efe2", "#ffd84a"][i], -0.9, 0.7, 0.2))));
        B.lamp(0, 3.5, 2, "#fff0d8", 7, 10);
      },
      // rainy-night boardroom: long table, a big company pie, three rescuers
      board: (B) => {
        B.set.room({ style: "office", w: 10, d: 7, h: 3.2, windows: [-2.6, 0, 2.6], door: false });
        B.box(3.4, 0.08, 1.3, "planks:#4a2e1e", 0, 0.74, -0.6); for (const x of [-1.5, 1.5]) B.box(0.1, 0.74, 1.0, "#3a2414", x, 0, -0.6);
        H.pie = []; const N = 10; for (let i = 0; i < N; i++) { const g = B.dyn(B.grp(0, 0.82, -0.6, 0, 1));
          const m = new B.THREE.Mesh(new B.THREE.CylinderGeometry(0.62, 0.62, 0.18, 8, 1, false, (i / N) * PI * 2, (PI * 2) / N), B.mat(i < 7 ? "#e8b83a" : "#c8603a")); m.position.y = 0.09; m.castShadow = true; g.add(m); H.pie.push(g); }
        B.plate(0.9, 0.24, fit(B, "KNIGHT", NAVY, CREAM, 0.9, 0.24), 0, 1.25, -1.4, { d: 0.01 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.2, z: -0.6, intensity: 2.8 });
        for (let i = 0; i < 5; i++) B.prop.chair({ x: -1.6 + i * 0.8, z: -1.6, ry: 0 });
      },
    },
    shots: (() => {
      const SRV = K.light("night", { hemi: 2.1 }), DANGER = K.light("danger", { hemi: 1.9 }), FLR = K.light("office", { hemi: 1.8 });
      const HOME = K.light("interior", { hemi: 1.9 }), HOME2 = K.light("lamp", { hemi: 1.8 }), CEL = K.light("lamp", { hemi: 1.5 });
      const TOY = K.backdrop("#e86a9a", { hemi: 1.9 }), BRD = K.light("storm", { hemi: 1.9 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const racks = (f, mode) => { for (let i = 1; i <= 8; i++) { const g = mode === "green" ? i < 8 : mode === "new" ? i < 8 : false, r = i === 8 && (mode === "wild" || mode === "new");
        H.grn[i].visible = g; H.red[i].visible = r && Math.floor(f / 3) % 2 === 0; H.blu[i].visible = !g && !H.red[i].visible; } };
      const scrWild = (f) => H.scrs.forEach((s, i) => s.draw({ ticker: ["BUY", "SELL", "BUY BUY", "SELL!", "BUY!!"][(i + Math.floor(f / 6)) % 5], curve: (x) => 0.5 + 0.35 * Math.sin(x * 20 + i), ck: Math.floor(f / 6) + i, t: 1, down: i % 2 === 1 }));
      const scrCalm = () => H.scrs.forEach((s, i) => s.draw({ ticker: "KCG", curve: (x) => 0.3 + 0.3 * x + 0.05 * Math.sin(x * 9 + i), t: 1 }));

      const wSwitch = W(0, "switch"), wHalf = W(0, "half"), wForty = W(0, "forty-five"), wMin = W(0, "minutes.");
      const w12 = W(1, "Twenty-twelve."), wKnight = W(1, "Knight"), wGiant = W(1, "giant");
      const wSleepy = W(2, "Sleepy"), wEight2 = W(2, "eight"), wHe = W(2, "He"), wOne2 = W(2, "one.");
      const wOpens = W(3, "opens,"), wServer3 = W(3, "server"), wHungry = W(3, "hungry.");
      const wMillion = W(4, "million"), wLike = W(4, "like"), wCard = W(4, "card.");
      const wHow = W(5, "How"), wCrazy = W(5, "crazy?");
      const wSee = W(6, "You"), wSw6 = W(6, "switch.");
      const wBut = W(7, "But"), wWiring = W(7, "wiring.");
      const wKn8 = W(8, "Knight"), wPower = W(8, "Power");
      const wNob = W(9, "Nobody"), wNine = W(9, "nine"), wNob2 = W(9, "Nobody", 1), wDel = W(9, "deleted");
      const wOn = W(10, "On"), wWoke = W(10, "woke"), wStop = W(10, "stop.");
      const wIn = W(11, "In"), wThree = W(11, "three"), wValue = W(11, "value.");
      const wResc = W(12, "Rescuers"), wSev = W(12, "seventy"), wComp = W(12, "company.");
      const wThe = W(13, "The"), wPerf = W(13, "perfect."), wThe2 = W(13, "The", 1), wSank = W(13, "sank"), wYou = W(13, "you.");
      const wWould = W(14, "Would");

      // frame 0: the camera rushes down the server aisle toward rack 8
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 40)); return { p: [0.25, 1.55 - 0.15 * k, 6.5 - 6.2 * k], t: [RX + 0.4, 1.2, rz(8) + 0.2], fov: 46 }; };

      return [
        // 0 · One forgotten: rush down the aisle, rack 8 flashing red; title
        { set: "servers", f: 0, light: SRV, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          racks(f, "wild"); titled(S, hookCam(f), "ONE SWITCH. HALF A BILLION.");
          S.pop("speed", 4, 34, { x: 0, y: 1.4, z: 2.0, w: 1.6, h: 0.8, pop: false, sfx: false }); } },
        // 1 · switch burned: insert — the toggle flips on rack 8, sparks
        { set: "servers", word: [0, "switch"], lead: 6, light: DANGER, coc: 11, cam: CAM.fit([FX + 0.05, 1.15, rz(8) + 0.2], { w: 0.75, a0: 52, a1: 44, elev: 4, push: 0.1 }), act: (S, u, f) => {
          racks(f, "wild"); H.lever.rotation.z = f < wSwitch ? 0.6 : -0.6; S.kick(wSwitch, 0.08);
          S.pop("sparks", wSwitch, 24, { x: FX + 0.15, y: 1.25, z: rz(8) + 0.2, w: 0.5, h: 0.5 }); } },
        // 2 · nearly half a billion dollars in forty-five minutes.: whip to the trading floor — screens go wild, money burns
        { set: "floor", word: [0, "nearly"], trans: "whip", dir: 1, light: FLR, coc: 4, cam: CAM.fit([0, 1.3, -1.4], { w: 3.6, a0: -8, a1: -2, elev: 8, push: 0.06 }), act: (S, u, f) => {
          scrWild(f); H.clock.time(9.5 + 0.75 * E.prog(f, wForty - 10, wMin + 10));
          S.actor("t1", { x: -1.0, z: -0.8, expr: "shock", prop: "shrug", look: 0.3 }); S.actor("t2", { x: 1.0, z: -0.7, expr: "nervous", look: -0.3 });
          S.pop("impact", wHalf - 2, 40, { x: 0, y: 2.35, z: -1.0, w: 1.6, h: 0.5, text: "≈ $0.5 BILLION" });
          for (let i = 0; i < 4; i++) S.pop("bill", wHalf + i * 6, 26, { x: -0.8 + i * 0.5, y: 1.9, z: -0.6, w: 0.24, h: 0.13, rise: -0.5, spin: 1, sfx: i === 0 ? undefined : false });
          S.pop("label", wForty - 2, 36, { x: 0, y: 2.85, z: -1.4, w: 1.2, h: 0.3, text: "45 MINUTES", bg: INK, col: GOLD, hold: true }); } },
        // 3 · Twenty-twelve. You own shares: flash to your living room, 2012
        { set: "home", word: [1, "Twenty-twelve."], trans: "flash", light: HOME, coc: 3, cam: CAM.fit([0, 1.1, -0.5], { w: 3.4, a0: -10, a1: -4, elev: 6, push: 0.05 }), act: (S, u, f) => {
          scrCalm(); H.tv.draw({ ticker: "KCG  $10", curve: (x) => 0.35 + 0.3 * x, t: 1 });
          S.actor("you", { x: 0, y: 0.45, z: -0.85, mode: "sit", expr: "smile", look: 0 });
          S.pop("label", w12, 50, { x: 1.2, y: 2.2, z: 0.4, w: 0.9, h: 0.36, text: "2012", bg: GOLD, col: INK, hold: true }); } },
        // 4 · of Knight Capital,: insert — the share certificate on the coffee table
        { set: "home", word: [1, "Knight"], lead: 4, light: HOME, coc: 11, cam: CAM.fit([0, 0.45, 0.35], { w: 0.95, a0: 4, a1: -2, elev: 60, push: 0.08 }), act: (S, u, f) => {
          S.pop("stars", wKnight + 4, 22, { x: 0, y: 0.6, z: 0.35, w: 0.6, h: 0.3 }); } },
        // 5 · a giant stock trader.: whip to the busy trading floor, calm screens
        { set: "floor", word: [1, "a"], lead: 2, trans: "whip", dir: -1, light: FLR, coc: 3, cam: CAM.fit([0, 1.4, -0.8], { w: 4.6, a0: 14, a1: 8, elev: 10, push: 0.05 }), act: (S, u, f) => {
          scrCalm(); H.clock.time(9.2);
          S.actor("t1", { x: -2.2, z: -0.9, expr: "smile", look: 0.2 }); S.actor("t2", { x: 0, z: -0.9, expr: "grin", prop: "point", look: 0 }); S.actor("r2", { x: 2.2, z: 1.1, expr: "smile", look: -0.2 });
          S.pop("label", wGiant - 2, 40, { x: 0, y: 2.6, z: -1.0, w: 1.9, h: 0.34, text: "GIANT STOCK TRADER", bg: NAVY, col: CREAM, hold: true }); } },
        // 6 · Sleepy Sam loads new code onto: whip to the server room — Sam yawns down the aisle
        { set: "servers", word: [2, "Sleepy"], trans: "whip", dir: 1, light: SRV, coc: 4, cam: CAM.fit([0, 1.3, 1.2], { w: 2.2, a0: 2, a1: -3, elev: 5, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wEight2); racks(f, "blue"); for (let i = 1; i < 8; i++) H.grn[i].visible = false;
          S.actor("sam", { x: 0.1, z: E.lerp(2.6, 0.8, k), mode: k < 1 ? "stroll" : "stand", phase: f * 0.1, expr: "smile_closed", prop: "hold", look: -0.6 });
          S.pop("zz", S.a + 8, 40, { x: 0.5, y: 2.1, z: E.lerp(2.6, 0.8, k) + 0.2, w: 0.3, h: 0.3 });
          S.pop("label", wSleepy - 2, 44, { x: 0.1, y: 2.45, z: 1.0, w: 1.2, h: 0.28, text: "SLEEPY SAM", bg: GOLD, col: INK, hold: true }); } },
        // 7 · eight servers.: the rack lights turn green one after another — 1 to 7
        { set: "servers", word: [2, "eight"], lead: 3, light: SRV, coc: 5, cam: { p: [0.5, 1.6, 4.6], t: [RX, 1.1, -0.6], fov: 40 }, steady: false, act: (S, u, f) => {
          const n = Math.floor(8 * E.prog(f, S.a + 2, wHe - 2)); for (let i = 1; i <= 8; i++) { H.grn[i].visible = i < 8 && i <= n; H.red[i].visible = false; H.blu[i].visible = !H.grn[i].visible; }
          for (let i = 1; i < 8; i++) S.pop("label", S.a + 2 + (i - 1) * ((wHe - S.a - 4) / 8), 30, { x: FX + 0.1, y: 2.25, z: rz(i), w: 0.22, h: 0.18, text: "✓", bg: GREEN, col: CREAM, hold: true, sfx: i === 1 ? undefined : false }); } },
        // 8 · He misses one.: Sam walks off happy; rack 8 stays blue: "All done!"
        { set: "servers", word: [2, "He"], lead: 2, light: SRV, coc: 5, cam: { p: [0.35, 1.6, rz(3)], t: [RX + 0.5, 1.2, rz(8)], fov: 42 }, act: (S, u, f) => {
          racks(f, "green"); const k = E.prog(f, S.a + 6, S.a + 40);
          S.actor("sam", { x: -0.2, z: E.lerp(rz(8) + 0.4, rz(6), k), mode: k > 0 && k < 1 ? "stroll" : "stand", phase: f * 0.1, expr: "grin", look: 0.2 });
          S.say("All done!", S.a, 30, { x: 0.6, y: 2.2, z: rz(6.5), w: 0.9, h: 0.3 });
          S.pop("exclaim", wOne2, 24, { x: FX + 0.1, y: 2.3, z: rz(8), w: 0.25, h: 0.4 }); } },
        // 9 · The market opens,: dissolve to the floor — the clock hits 9:30
        { set: "floor", word: [3, "The"], trans: "dissolve", light: FLR, coc: 6, cam: CAM.fit([0, 2.4, -4.2], { w: 2.2, a0: 4, a1: -2, elev: -6, push: 0.08 }), act: (S, u, f) => {
          scrCalm(); H.clock.time(9.4 + 0.1 * E.prog(f, S.a, wOpens));
          S.pop("label", wOpens - 2, 30, { x: 0, y: 3.15, z: -4.2, w: 0.9, h: 0.3, text: "9:30", bg: GOLD, col: INK, hold: true }); } },
        // 10 · and server eight wakes up hungry.: smash to rack 8 — red lights strobe
        { set: "servers", word: [3, "server"], lead: 2, trans: "smash", light: DANGER, coc: 6, cam: CAM.move({ p: [0.5, 1.5, rz(8) + 2.6], t: [FX, 1.25, rz(8)], fov: 42 }, { p: [0.4, 1.4, rz(8) + 1.9], t: [FX, 1.25, rz(8)], fov: 42 }), act: (S, u, f) => {
          racks(f, "new"); H.lever.rotation.z = -0.6; H.alarm.intensity = f % 10 < 5 ? 4 : 1;
          S.kick(wHungry, 0.12); S.pop("impact", wHungry - 2, 30, { x: FX + 0.3, y: 2.35, z: rz(8), w: 1.0, h: 0.4, text: "HUNGRY!" }); } },
        // 11 · It fires four million orders,: the floor — every screen flashing BUY / SELL, paper flying
        { set: "floor", word: [4, "It"], trans: "whip", dir: -1, light: FLR, coc: 4, cam: CAM.fit([0, 1.2, -1.6], { w: 2.8, a0: 6, a1: 0, elev: 8, push: 0.07 }), act: (S, u, f) => {
          scrWild(f); H.clock.time(9.55);
          S.actor("t2", { x: 0.2, z: -0.8, expr: "shock", prop: "shrug", look: 0 });
          for (let i = 0; i < 6; i++) S.pop("paper", S.a + 2 + i * 5, 22, { x: -1.2 + i * 0.5, y: 1.2, z: -1.6, w: 0.3, h: 0.3, rise: 0.9, spin: 1, pop: false, sfx: i === 0 ? undefined : false });
          S.pop("impact", wMillion - 4, 30, { x: 0, y: 2.3, z: -1.2, w: 1.6, h: 0.5, text: "4,000,000 ORDERS" }); } },
        // 12 · like a toddler with a credit card.: whip to the toy stage — the toddler waves the card, boxes fly into the cart
        { set: "toys", word: [4, "like"], trans: "whip", dir: 1, light: TOY, coc: 3, cam: CAM.fit([-0.2, 0.9, 0.2], { w: 2.6, a0: -6, a1: 2, elev: 8, push: 0.06 }), act: (S, u, f) => {
          H.card.position.y = 0.72 + 0.08 * Math.sin(f * 0.5); H.card.rotation.z = 0.2 * Math.sin(f * 0.4);
          S.actor("tot", { x: 0.15, z: 0.3, expr: f > wCard ? "laugh" : "grin", prop: "up", look: 0 });
          H.boxes.forEach((b, i) => { const t0 = S.a + 4 + i * 6, k = E.prog(f, t0, t0 + 14); b.visible = f >= t0; b.position.set(E.lerp(-0.3 - (i % 3) * 0.6, -0.9, k), 0.6 + 1.6 * Math.sin(PI * k) + 0.2 * k, E.lerp(-2.0, 0.2, k)); b.rotation.x = f * 0.2; });
          S.kick(wCard, 0.1); S.pop("word", wCard - 2, 24, { x: 0.3, y: 1.6, z: 0.5, w: 0.7, h: 0.24, text: "BUY IT ALL!", col: RED }); } },
        // 13 · How does one machine go that crazy?: your living room at lamp light, chin in hand, the TV ticking red
        { set: "home", word: [5, "How"], trans: "whip", dir: -1, light: HOME2, coc: 6, cam: CAM.fit([0, 1.15, -0.8], { w: 1.8, a0: -6, a1: 0, elev: 3, push: 0.1 }), act: (S, u, f) => {
          H.tv.draw({ ticker: "KCG", curve: (x) => 0.7 - 0.5 * x, t: 1, down: true });
          S.actor("you", { x: 0, y: 0.45, z: -0.85, mode: "sit", expr: "nervous", prop: "chin", look: 0 });
          S.pop("question", wCrazy - 6, 26, { x: 0.45, y: 1.95, z: -0.6, w: 0.3, h: 0.45 }); } },
        // 14 · You see, it's like relabeling an old light switch.: whip to the hallway switch — a new PORCH sticker goes on
        { set: "home", word: [6, "You"], trans: "whip", dir: 1, light: HOME, coc: 4, cam: CAM.fit([2.9, 1.4, -3.2], { w: 2.3, a0: -14, a1: -8, elev: 3, push: 0.07 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, wSw6 - 12, wSw6)); H.tagNew.position.y = 1.5 + 0.5 * (1 - k); H.tagNew.visible = f >= wSw6 - 12;
          S.actor("you", { x: 2.6, z: -2.7, expr: "smile", prop: "point", look: 0.4 });
          S.pop("label", wSw6 - 2, 30, { x: 3.2, y: 1.95, z: -3.2, w: 0.9, h: 0.22, text: "NEW LABEL", bg: INK, col: GOLD, hold: true }); } },
        // 15 · But one room still has the old wiring.: push through the switch into the dusty basement — the bulb flickers on
        { set: "cellar", word: [7, "But"], trans: "zoom", light: CEL, coc: 4, cam: CAM.fit([0, 1.1, -1.4], { w: 3.0, a0: 8, a1: 2, elev: 6, push: 0.06 }), act: (S, u, f) => {
          H.bulb.intensity = f < wBut + 10 ? ((f % 4) < 2 ? 3 : 0.4) : 3;
          S.pop("label", wWiring - 3, 30, { x: 0, y: 2.1, z: -1.0, w: 1.2, h: 0.26, text: "OLD WIRING", bg: RED, col: CREAM, hold: true }); } },
        // 16 · Knight reused a switch that once started: dissolve to rack 8's switch — the new-code label over an old one
        { set: "servers", word: [8, "Knight"], trans: "dissolve", light: SRV, coc: 9, cam: CAM.fit([FX + 0.05, 1.2, rz(8) + 0.2], { w: 1.0, a0: 46, a1: 40, elev: 6, push: 0.08 }), act: (S, u, f) => {
          racks(f, "blue"); H.lever.rotation.z = 0.6;
          S.pop("label", S.a + 4, 60, { x: FX + 0.12, y: 1.5, z: rz(8) + 0.2, w: 0.38, h: 0.11, text: "NEW CODE", bg: GREEN, col: CREAM, hold: true });
          S.pop("label", wPower - 3, 40, { x: FX + 0.12, y: 0.82, z: rz(8) + 0.2, w: 0.55, h: 0.14, text: "POWER PEG", bg: RED, col: CREAM, hold: true }); } },
        // 17 · Nobody had used it in nine years.: the basement — the machine under its dusty sheet, the 2003 calendar
        { set: "cellar", word: [9, "Nobody"], trans: "whip", dir: -1, light: CEL, coc: 5, cam: CAM.fit([-1.0, 1.3, -2.2], { w: 3.8, a0: -10, a1: -4, elev: 6, push: 0.05 }), act: (S, u, f) => {
          S.pop("zz", S.a + 6, 40, { x: 0.5, y: 1.9, z: -1.2, w: 0.3, h: 0.3 });
          S.pop("label", wNine - 2, 40, { x: -1.4, y: 2.1, z: -2.4, w: 1.2, h: 0.26, text: "UNUSED SINCE 2003", bg: GOLD, col: INK, hold: true }); } },
        // 18 · Nobody deleted it.: Sam whistles past the empty DELETE bin
        { set: "cellar", word: [9, "Nobody", 1], lead: 2, light: CEL, coc: 5, cam: CAM.fit([1.6, 1.2, -0.8], { w: 2.4, a0: 16, a1: 10, elev: 5, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.a + 46); S.actor("sam", { x: E.lerp(0.6, 2.6, k), z: -0.3, mode: "stroll", phase: f * 0.1, expr: "whistle", look: -0.4 });
          S.pop("label", wDel - 2, 30, { x: 2.0, y: 1.05, z: -0.8, w: 0.9, h: 0.22, text: "EMPTY", bg: INK, col: CREAM, hold: true }); } },
        // 19 · On server eight, it woke up: the sheet flies off, the machine's eyes blaze
        { set: "cellar", word: [10, "On"], trans: "smash", light: DANGER, coc: 5, cam: CAM.fit([0, 1.0, -1.6], { w: 2.4, a0: 6, a1: -2, elev: 4, push: 0.1 }), act: (S, u, f) => {
          const k = E.easeOut(E.prog(f, wWoke - 4, wWoke + 10)); H.sheet.position.y = -0.02 + 3 * k; H.sheet.rotation.z = 0.8 * k; H.sheet.visible = k < 0.95;
          H.eyes.forEach((e) => (e.visible = f > wWoke)); H.mach.position.y = f > wWoke ? 0.02 * Math.sin(f * 2) : 0;
          S.pop("puff", wWoke, 24, { x: 0, y: 1.3, z: -1.2, w: 2.0, h: 0.8 }); S.kick(wWoke, 0.1); } },
        // 20 · and never knew when to stop.: order tickets pour out of the machine, nonstop
        { set: "cellar", word: [10, "and"], lead: 2, light: DANGER, coc: 6, cam: CAM.fit([0, 0.9, -1.1], { w: 1.8, a0: -10, a1: 4, elev: 8, push: 0.08 }), act: (S, u, f) => {
          H.sheet.visible = false; H.eyes.forEach((e) => (e.visible = true)); H.mach.position.y = 0.02 * Math.sin(f * 2);
          for (let i = 0; i < 9; i++) S.pop("paper", S.a + i * 4, 22, { x: -0.2 + (i % 3) * 0.2, y: 0.4, z: -1.0, w: 0.28, h: 0.28, rise: 1.2, spin: 1.5, pop: false, sfx: i === 0 ? undefined : false });
          S.kick(wStop, 0.1); S.pop("word", wStop - 2, 24, { x: 0, y: 1.9, z: -0.8, w: 0.9, h: 0.26, text: "NO BRAKES!", col: GOLD }); } },
        // 21 · In two days, your shares lose: whip to your living room — the TV chart dives
        { set: "home", word: [11, "In"], trans: "whip", dir: 1, light: HOME2, coc: 4, cam: CAM.fit([0.5, 1.2, -2.8], { w: 2.8, a0: -10, a1: -4, elev: 6, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wValue); H.tv.draw({ ticker: "KCG", curve: (x) => 0.85 - 0.75 * x * x, t: 0.2 + 0.8 * k, down: true });
          S.actor("you", { x: 1.35, z: -2.75, expr: f > wThree ? "shock" : "nervous", look: -0.3 });
          S.pop("impact", wThree - 2, 40, { x: 0.35, y: 2.0, z: -2.9, w: 1.0, h: 0.42, text: "-75%" });
          S.pop("sweat", wValue, 24, { x: 1.65, y: 1.95, z: -2.5, w: 0.14, h: 0.14 }); } },
        // 22 · Rescuers take over seventy percent of the company.: rainy boardroom — three rescuers pull seven slices of the pie
        { set: "board", word: [12, "Rescuers"], trans: "whip", dir: -1, light: BRD, coc: 4, cam: CAM.fit([0, 1.25, -0.4], { w: 3.2, a0: -8, a1: -2, elev: 14, push: 0.05 }), act: (S, u, f) => {
          H.pie.forEach((g, i) => { if (i >= 7) return; const k = E.ss(E.prog(f, wSev - 8 + i * 2, wSev + 10 + i * 2)), a = ((i + 0.5) / 10) * PI * 2; g.position.x = 0.5 * k * Math.sin(a); g.position.z = -0.6 + 0.5 * k * Math.cos(a); });
          S.actor("r1", { x: -1.0, z: 0.35, expr: "grin", prop: "hold", look: 0.3 }); S.actor("r3", { x: 0, z: 0.55, expr: "grin", prop: "hold", look: 0 }); S.actor("r2", { x: 1.0, z: 0.35, expr: "grin", prop: "hold", look: -0.3 });
          S.pop("impact", wSev - 2, 40, { x: 0, y: 2.35, z: -0.6, w: 1.1, h: 0.42, text: "70%+" }); } },
        // 23 · The new code was perfect.: dissolve to the server room — racks 1 to 7 glow calm green: PERFECT
        { set: "servers", word: [13, "The"], trans: "dissolve", light: SRV, coc: 4, cam: { p: [0.5, 1.6, 4.6], t: [RX, 1.1, -0.6], fov: 40 }, act: (S, u, f) => {
          racks(f, "green"); S.pop("label", wPerf - 3, 30, { x: FX + 0.1, y: 2.4, z: rz(3), w: 0.9, h: 0.26, text: "PERFECT", bg: GREEN, col: CREAM, hold: true }); } },
        // 24 · The old code sank you.: whip to the basement — you face the machine; it slams its hatch on "you." KA-CHUNK
        { set: "cellar", word: [13, "The", 1], trans: "whip", dir: 1, light: DANGER, coc: 5, cam: CAM.fit([0.25, 1.15, -0.6], { w: 2.8, a0: 10, a1: 4, elev: 5, push: 0.06 }), act: (S, u, f) => {
          H.sheet.visible = false; H.eyes.forEach((e) => (e.visible = true)); const hit = f >= wYou;
          H.mach.position.y = hit ? 0.06 * Math.max(0, 1 - (f - wYou) / 10) * Math.sin(f * 3) : 0.02 * Math.sin(f * 2);
          S.actor("you", { x: 0.6, z: 0.2, expr: hit ? "dazed" : "shock", prop: hit ? "shrug" : "hold", look: -0.5 });
          S.kick(wYou, 0.3); S.pop("impact", wYou, 30, { x: 0.3, y: 2.1, z: -0.6, w: 1.2, h: 0.45, text: "SUNK!", sfx: "kick" });
          for (let i = 0; i < 5; i++) S.pop("paper", wYou + i * 2, 24, { x: 0.9, y: 1.2, z: 0.2, w: 0.24, h: 0.24, rise: 0.8, spin: 2, pop: false, sfx: false }); } },
        // 25 · Would you own just one stock? Yes or no.: calm end shot — you in the living room, pointing up
        { set: "home", word: [14, "Would"], light: HOME, steady: true, cam: CAM.fit([0.55, 1.65, 1.6], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          H.tv.draw({ ticker: "KCG", curve: (x) => 0.5, t: 1 }); S.actor("you", { x: 0.55, z: 1.6, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
