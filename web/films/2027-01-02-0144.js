// "Nobody Checked the Coat" — Wirecard, 2018-2020.
// Deutsche Boerse (5 Sep 2018): Wirecard joins the DAX on 24 Sep 2018, replacing Commerzbank; worth about $28bn
// (Al Jazeera, Reuters/Malay Mail, RTE). Feb 2019: after FT reports the shares slid; on 18 Feb 2019 BaFin banned new net
// short positions for two months, its first such ban for a single company (BaFin, Securities Finance Times, Economist).
// April 2019: BaFin filed a criminal complaint against the two FT reporters (PYMNTS, CPJ). 18 June 2020: EY refused to
// sign the 2019 accounts over EUR 1.9bn supposedly held in two Philippine banks; both banks said Wirecard was never a
// client and the papers were forged (Inquirer, PYMNTS). 25 June 2020: insolvency, the first DAX member to go bust;
// shares down 97-98% in about a week (Al Jazeera, Reuters).
// Invented for illustration: "you", Fibbing Fritz and his coat, the watchdog drawn as a gate guard, the company drawn
// as a slick "star", the old bank as a grey gentleman, the tellers, the auditor, the two short sellers, every set.
// No real executive, official, auditor or journalist is depicted (the newsroom stays empty); no logos.
// Worlds: a Frankfurt exchange gate with a guard booth and a striped barrier; a gala hall of golden index chairs with a
// giant "$28 BILLION" cake; a rainy London newsroom at night; a tropical bank lobby in the Philippines with a vault;
// Fritz's cosy hallway with a coat rack; inside the coat pocket (metaphor: a giant tweed cavern with one paper slip).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d8362c", GREEN = "#2fae5e", NAVY = "#14213a", PURP = "#6a3ac8";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, sub) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    let z = H0 * (sub ? 0.36 : 0.56); const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width; if (m > 930) { z *= 930 / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * (sub ? 0.38 : 0.54));
    if (sub) { let z2 = H0 * 0.22; c.font = `bold ${Math.round(z2)}px Georgia, serif`; const m2 = c.measureText(sub).width; if (m2 > 900) { z2 *= 900 / m2; c.font = `bold ${Math.round(z2)}px Georgia, serif`; } c.fillText(sub, 512, H0 * 0.74); }
    return tex(B, cv); };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col });
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  // a hanging coat: body, two sleeves, collar; pivot at the hook
  const coat = (B, x, y, z, col) => { const g = B.dyn(B.grp(x, y, z, 0, 1)); B.box(0.5, 1.0, 0.16, col, 0, -1.15, 0, { in: g }); B.box(0.36, 0.1, 0.18, "#2a2230", 0, -0.25, 0, { in: g }); B.box(0.08, 0.2, 0.02, "#2a2230", 0, -0.2, 0, { in: g });
    for (const s of [-1, 1]) B.box(0.1, 0.8, 0.12, col, s * 0.3, -1.05, 0, { in: g }); B.box(0.2, 0.16, 0.02, "#2a2230", 0.15, -0.75, 0.12, { in: g }); return g; };

  return {
    cast: {
      you: { jacket: "#2f6a8a", pants: "#3a3a48", boots: "#2a1a14", hat: "hair", hair: "#5a3a1e", skin: "#f0c8a0", buttons: GOLD },
      star: { jacket: PURP, pants: "#1e1e2a", boots: "#0e0e10", hat: "hair", hair: "#1a1a22", skin: "#f0c8a0", buttons: "#ff5ad8", pins: true },
      bank: { jacket: "#8a8a94", pants: "#5a5a64", boots: "#1a1a1e", hat: "tophat", skin: "#f5c9a0", moustache: "#cfcfcf", build: "stout" },
      dog: { jacket: "#24365a", pants: "#1a2440", boots: "#0e0e10", hat: "shako", skin: "#e8b890", moustache: "#5a3a24", buttons: GOLD },
      s1: { jacket: "#4a4a3a", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#c99067" },
      s2: { jacket: "#7a3a3a", pants: "#2a2a30", boots: "#1a1a1e", hat: "cap", cap: "#2a2a30", skin: "#f5d0b0" },
      fritz: { jacket: "#3f7a4a", pants: "#4a3a2a", boots: "#2a1a14", hat: "beanie", cap: "#e0702c", pom: GOLD, skin: "#f0c0a0", moustache: "#a0602a" },
      t1: { jacket: "#f4efe2", pants: "#2a3a5a", boots: "#1a1a1e", hat: "hair", hair: "#1a1410", skin: "#b07a52", dress: "#2a5a8a" },
      t2: { jacket: "#f4efe2", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#221812", skin: "#a8744c" },
      aud: { jacket: "#3a3a44", pants: "#2a2a30", boots: "#1a1a1e", hat: "cap", cap: "#2f8a5a", skin: "#f0c8a0" },
    },
    sets: {
      // Frankfurt exchange gate: columned facade "BÖRSE", a guard booth, a striped barrier arm
      gate: (B) => {
        B.set.stage({ floor: "cobble", back: "#8ac4e8" });
        B.box(9, 5.2, 1.2, "plaster:#e8dcc4", 0, 0, -5.2); B.box(9.6, 0.5, 1.6, "#d8ccb0", 0, 5.2, -5.0);
        for (let i = 0; i < 6; i++) B.cyl(0.26, 0.3, 4.6, "#f4ecd8", -3.5 + i * 1.4, 0.3, -4.3, { seg: 16 });
        B.box(9.4, 0.3, 2.0, "#d8ccb0", 0, 0, -4.2); B.box(9.4, 0.4, 1.8, "#e8dcc4", 0, 4.9, -4.3);
        B.plate(3.2, 0.6, fit(B, "BÖRSE", "#e8dcc4", NAVY, 3.2, 0.6), 0, 5.75, -4.35, { d: 0.02 });
        // booth
        B.box(1.2, 2.2, 1.2, "stripes:#c0353a:#f4efe2", 2.6, 0, -0.6); B.box(1.4, 0.15, 1.4, NAVY, 2.6, 2.2, -0.6);
        B.plate(1.1, 0.26, fit(B, "WATCHDOG", NAVY, GOLD, 1.1, 0.26), 2.6, 1.85, 0.02, { d: 0.02 });
        H.bar = B.dyn(B.grp(1.95, 1.0, 0.2, 0, 1)); B.box(4.2, 0.14, 0.14, "stripes:#d8362c:#f4efe2", -2.1, 0, 0, { in: H.bar });
        B.box(0.22, 1.0, 0.22, "#3a3a44", 1.95, 0, 0.2);
        H.rule = B.dyn(B.grp(0, 0, 0, 0, 1)); hide(H.rule);
        B.prop.lampPost({ x: -3.8, z: -1.6 }); B.prop.tree({ kind: "oak", x: 4.6, z: -2.8 });
      },
      // gala hall of Germany's top index: a row of golden chairs, a banner, a big chart screen, a giant cake
      hall: (B) => {
        B.set.room({ style: "bank", wall: "wallpaper:#3a2a5a", floor: "marble", w: 12, d: 9, h: 3.8, door: false });
        B.plate(4.2, 0.6, fit(B, "GERMANY'S TOP INDEX", "#2a1a3a", GOLD, 4.2, 0.6), 0, 3.2, -4.4, { d: 0.03 });
        H.chairs = []; for (let i = 0; i < 7; i++) { const x = -3.3 + i * 1.1; const g = B.dyn(B.grp(x, 0, -2.6, 0, 1));
          B.box(0.56, 0.08, 0.5, "#e8b83a", 0, 0.46, 0, { in: g }); B.box(0.56, 0.8, 0.08, "#e8b83a", 0, 0.5, -0.22, { in: g });
          for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.box(0.06, 0.46, 0.06, "#c9a44a", sx * 0.22, 0, sz * 0.2, { in: g }); H.chairs.push(g); }
        H.tagOld = B.dyn(B.plate(0.6, 0.18, fit(B, "OLD BANK", "#8a8a94", CREAM, 0.6, 0.18), -3.3 + 3 * 1.1, 1.42, -2.78, { d: 0.01 }));
        H.tagNew = hide(B.dyn(B.plate(0.66, 0.18, fit(B, "WIRECARD", PURP, CREAM, 0.66, 0.18), -3.3 + 3 * 1.1, 1.42, -2.78, { d: 0.01 })));
        H.scr = B.prop.screen({ x: 4.3, y: 1.2, z: -4.3, w: 2.0, h: 1.2, bg: "#160f24", line: GREEN, ticker: "WDI", t: 1, stand: false });
        // giant cake
        H.cake = B.dyn(B.grp(-3.6, 0, 0.6, 0, 1)); B.cyl(1.0, 1.0, 0.7, "#f4d8e8", 0, 0, 0, { in: H.cake, seg: 28 }); B.cyl(0.75, 0.75, 0.55, "#fbeef4", 0, 0.7, 0, { in: H.cake, seg: 28 }); B.cyl(1.02, 1.02, 0.08, "#d85a8a", 0, 0.66, 0, { in: H.cake, seg: 28 });
        B.plate(1.2, 0.32, fit(B, "$28 BILLION", GOLD, INK, 1.2, 0.32), 0, 0.3, 1.02, { in: H.cake, d: 0.01 });
        H.slice = B.dyn(B.grp(-1.2, 1.05, 0.9, 0, 1)); B.box(0.3, 0.2, 0.22, "#f4d8e8", 0, 0, 0, { in: H.slice }); B.box(0.32, 0.03, 0.24, "#d85a8a", 0, 0.2, 0, { in: H.slice });
        B.prop.lamp({ kind: "hang", x: -2, y: 3.8, z: -1, intensity: 3 }); B.prop.lamp({ kind: "hang", x: 2, y: 3.8, z: -1, intensity: 3 });
        B.prop.rug({ w: 6, d: 2.2, col: "#8a1f3a" });
      },
      // rainy London newsroom at night: desks, a laptop screen, a window with a clock tower outside
      news: (B) => {
        B.set.room({ style: "office", wall: "panel:#3a3f4a", floor: "carpet:#3a3a4a", w: 9, d: 7, h: 3.2, windows: [-2.2, 2.2], door: false });
        B.box(2.0, 3.6, 0.6, "#2a2a36", 2.2, 0, -6.2); B.cone(0.9, 1.2, "#2a2a36", 2.2, 3.6, -6.2, { seg: 4 }); B.ball(0.35, glow(B, "#ffe8a8"), 2.2, 2.8, -5.85, { cast: false });
        B.prop.desk({ x: 0, z: -1.2, w: 2.2, col: "#5a4a3a" }); B.prop.chair({ x: 0, z: -0.4, ry: PI });
        H.lap = B.prop.screen({ x: 0.2, y: 0.81, z: -1.35, w: 0.7, h: 0.44, bg: "#f4f1ea", line: RED, ticker: "", t: 1, stand: false });
        B.prop.lamp({ kind: "desk", x: -0.8, y: 0.81, z: -1.4, intensity: 3 });
        B.cyl(0.06, 0.05, 0.12, "#f4efe2", 0.75, 0.81, -1.0); B.plate(2.2, 0.32, fit(B, "LONDON", "#3a3f4a", CREAM, 2.2, 0.32), -2.2, 2.75, -3.42, { d: 0.02 });
        H.paper = hide(B.dyn(B.grp(-0.35, 0.82, -0.9, 0, 1))); B.plate(0.5, 0.36, fit(B, "NUMBERS", "#f2ede0", INK, 0.5, 0.36, "LOOK WRONG?"), 0, 0.005, 0, { in: H.paper, d: 0.01, rx: -PI / 2 });
        H.folder = hide(B.dyn(B.grp(0.0, 0.83, -0.85, 0, 1))); B.plate(0.56, 0.4, fit(B, "COMPLAINT", "#e8c060", RED, 0.56, 0.4), 0, 0.005, 0, { in: H.folder, d: 0.01, rx: -PI / 2 });
        B.prop.shelf({ x: -3.6, z: -3.2, w: 1.4 }); B.prop.plant({ x: 3.8, z: -2.9 });
      },
      // bank lobby in the Philippines: two counters, palm plants, a ceiling fan, a vault at the back
      bank: (B) => {
        B.set.room({ style: "bank", wall: "plaster:#e8d8b8", floor: "tiles:#e8e0d0:#c8b898", w: 11, d: 8, h: 3.6, windows: [-3.8, 3.8], door: false });
        H.vault = B.prop.vaultDoor({ x: 0, y: 0, z: -3.75, r: 1.2 }); B.box(2.0, 2.4, 0.3, "#2a2a30", 0, 0.1, -3.95);
        for (const [x, t] of [[-2.6, "BANK 1"], [2.6, "BANK 2"]]) { B.prop.counter({ x, z: -1.0, w: 2.2, col: "panel:#8a5a3a" }); B.plate(1.0, 0.28, fit(B, t, NAVY, CREAM, 1.0, 0.28), x, 2.0, -1.3, { d: 0.02 }); }
        B.plate(2.6, 0.4, fit(B, "PHILIPPINES", "#e8d8b8", "#2f6a4a", 2.6, 0.4), 0, 3.05, -3.9, { d: 0.02 });
        H.fan = B.dyn(B.grp(0, 3.4, 0, 0, 1)); for (let i = 0; i < 4; i++) { const b = B.box(1.4, 0.03, 0.18, "#6a4a30", 0, 0, 0, { in: H.fan }); b.rotation.y = (i * PI) / 2; }
        B.prop.plant({ x: -4.8, z: -3.2, col: "#3f8a3a" }); B.prop.plant({ x: 4.8, z: -3.2, col: "#3f8a3a" });
        H.cert = B.dyn(B.grp(-2.6, 1.11, -0.9, 0, 1)); B.plate(0.5, 0.34, fit(B, "DEPOSIT OK", "#f4ecd0", NAVY, 0.5, 0.34, "€1.9 BILLION"), 0, 0.005, 0, { in: H.cert, d: 0.01, rx: -PI / 2, edge: GOLD });
        H.books = [-2.6, 2.6].map((x) => { const g = B.dyn(B.grp(x + 0.5, 1.11, -1.0, 0, 1)); B.box(0.44, 0.1, 0.32, "#6a2a2a", 0, 0, 0, { in: g }); B.box(0.42, 0.02, 0.3, CREAM, 0, 0.1, 0, { in: g }); return g; });
        H.stamp = hide(B.dyn(B.grp(-2.6, 1.13, -0.9, 0, 1))); B.plate(0.46, 0.18, fit(B, "NOT SIGNED", RED, CREAM, 0.46, 0.18), 0, 0.01, 0, { in: H.stamp, d: 0.01, rx: -PI / 2 });
      },
      // Fritz's cosy hallway: wallpaper, a coat rack with two coats, a front door, a lamp
      hall2: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#b8683a", floor: "floor:#9a6b42", w: 8, d: 6, h: 3.0, door: false });
        B.prop.door({ x: -2.4, z: -2.94 }); B.prop.rug({ w: 3, d: 1.4, col: "#2f5a6a" });
        B.cyl(0.04, 0.05, 1.9, "#4a2e1e", 2.0, 0, -2.6); for (const a of [0, 1, 2, 3]) { const p = B.box(0.3, 0.03, 0.03, "#4a2e1e", 2.0 + 0.15 * Math.cos(a * PI / 2), 1.85, -2.6 + 0.15 * Math.sin(a * PI / 2)); p.rotation.y = -a * PI / 2; }
        H.coatA = coat(B, 1.7, 1.9, -2.45, "#8a5a2a"); H.coatB = coat(B, 2.4, 1.88, -2.75, "#2a4a3a");
        H.web = hide(B.dyn(B.plate(0.6, 0.6, fit(B, "✶", "#b8683a", "#f4f4f4", 0.6, 0.6), 2.6, 2.2, -2.9, { d: 0.005 })));
        B.prop.lamp({ kind: "floor", x: -3.4, z: -2.4, intensity: 2.6 }); B.prop.plant({ x: 3.4, z: -2.2 });
        B.prop.poster({ x: 0.2, y: 1.2, z: -2.95, w: 0.9, h: 0.7, text: "HOME" });
      },
      // metaphor: inside the coat pocket — a dark tweed cavern, giant stitches, one paper slip "€1.9 BILLION"
      pocket: (B) => {
        B.set.stage({ floor: "carpet:#3a2e28", back: "#2a2220" });
        for (let i = 0; i < 9; i++) B.box(0.5, 0.08, 0.08, "#e8d8b0", -4 + i * 1.0, 3.2, -3.0);
        for (let i = 0; i < 6; i++) B.box(0.08, 0.5, 0.08, "#e8d8b0", -4.2, 0.3 + i * 0.6, -2.4);
        B.box(12, 6, 0.3, "carpet:#4a3a30", 0, 0, -3.3);
        H.slip = B.dyn(B.grp(0, 0, -0.6, 0, 1)); B.plate(1.2, 1.5, fit(B, "€1.9 BILLION", "#f4ecd0", NAVY, 1.2, 1.5, "(ON PAPER)"), 0, 0.9, 0, { in: H.slip, d: 0.02, edge: "#c9a44a" });
        B.box(0.12, 0.04, 0.5, "#c9a44a", 0, 0, 0.1, { in: H.slip });
        H.beam = B.lamp(0, 2.6, 2.0, "#fff2c8", 0.001, 9);
        B.prop.coin({ x: -1.6, y: 0.05, z: 0.6, flat: true, r: 0.2, col: "#8a7a5a" }); B.prop.rock({ x: 1.8, z: -0.8, r: 0.3, col: "#5a4a3a" });
      },
    },
    shots: (() => {
      const GATE = K.light("golden", { hemi: 2.0 }), GATE2 = K.light("sunset", { hemi: 1.9 }), HALL = K.light("interior", { hemi: 2.0 }), HALLD = K.light("danger", { hemi: 1.9 });
      const NEWS = K.light("night", { hemi: 2.0 }), BANK = K.light("office", { hemi: 2.0 }), HOME = K.light("lamp", { hemi: 2.0 }), POCK = K.light("mind", { hemi: 1.6 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.45, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const chart = (k, down) => H.scr.draw({ ticker: "WDI", curve: down ? (x) => 0.85 - 0.8 * x * x : (x) => 0.15 + 0.7 * x, t: k, down });
      const seatX = -3.3 + 3 * 1.1;

      const wStock0 = W(0, "stock."), wIts = W(0, "Its"), wExist = W(0, "exist.");
      const wWire = W(1, "Wirecard,"), wKick = W(1, "kicked"), wBank1 = W(1, "bank"), wIndex1 = W(1, "index.");
      const wYou2 = W(2, "You"), wSlice = W(2, "slice"), w28 = W(2, "twenty-eight");
      const wNumbers = W(3, "numbers"), wWrong = W(3, "wrong."), wYour3 = W(3, "Your"), wSlides = W(3, "slides.");
      const wBans = W(4, "bans"), wFirst4 = W(4, "first"), wComp4 = W(4, "company.");
      const wReports = W(5, "reports"), wPros = W(5, "prosecutors.");
      const wRight = W(6, "right?");
      const wBillion7 = W(7, "billion"), wSupp = W(7, "supposedly"), wBanks7 = W(7, "banks.");
      const wPaper8 = W(8, "paper"), wFriend = W(8, "friend"), wCoat8 = W(8, "coat.");
      const wCheck9 = W(9, "check"), wCoat9 = W(9, "coat.");
      const wSign = W(10, "sign."), wBooks = W(10, "books.");
      const wNever = W(11, "never"), wCust = W(11, "customer.");
      const wEvery = W(12, "everything,"), wBust = W(12, "bust"), wIndex12 = W(12, "index.");
      const wBets13 = W(13, "bets."), wYears = W(13, "years,"), wCoat13 = W(13, "coat.");

      // frame 0: the camera rushes toward the exchange gate as the barrier slams down
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 44)); return { p: [0.5, 1.7 - 0.15 * k, 10.5 - 3.6 * k], t: [-0.2, 1.2, 0.7], fov: 42 }; };
      const barDown = (f, f0) => { H.bar.rotation.z = f < f0 ? 1.35 : 1.35 * Math.max(0, 1 - E.easeOut(E.prog(f, f0, f0 + 7))) + (f > f0 + 7 ? 0.06 * Math.sin((f - f0) * 0.9) * Math.max(0, 1 - (f - f0 - 7) / 12) : 0); };

      return [
        // 0 · Germany once banned betting against a stock.: rush to the gate, the barrier slams down on two bettors; title
        { set: "gate", f: 0, light: GATE, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          barDown(f, 30); titled(S, hookCam(f), "NO BETS AGAINST THIS STOCK");
          S.actor("dog", { x: 1.25, z: 0.7, expr: f > 30 ? "stern" : "neutral", prop: "point", look: -0.4 });
          const hit = f > 37; S.actor("s1", { x: -0.5, z: 1.0, expr: hit ? "dazed" : "grin", mode: hit ? "fall" : "stand", look: 0.3 });
          S.actor("s2", { x: -1.35, z: 1.3, expr: hit ? "shock" : "grin", prop: hit ? "shrug" : "hold", look: 0.3 });
          S.kick(37, 0.14); S.pop("impact", 36, 26, { x: -0.3, y: 2.05, z: 1.0, w: 0.9, h: 0.35, text: "BANNED!" }); } },
        // 1 · Its billions didn't exist.: whip to the bank vault — the great door swings open on nothing
        { set: "bank", word: [0, "Its"], trans: "whip", dir: 1, light: BANK, coc: 4, cam: CAM.fit([0, 1.3, -3.4], { w: 3.4, a0: -6, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => {
          const k = E.easeOut(E.prog(f, wIts + 4, wExist - 2)); H.vault.door.rotation.y = -1.6 * k; H.vault.wheel.rotation.z = f * 0.15; H.fan.rotation.y = f * 0.12;
          S.pop("puff", wExist - 2, 24, { x: 0, y: 1.2, z: -3.2, w: 1.6, h: 0.8 });
          S.pop("impact", wExist, 26, { x: 0, y: 2.6, z: -3.0, w: 1.0, h: 0.38, text: "EMPTY" }); } },
        // 2 · Wirecard, a Munich payments star,: whip to the gala hall — the purple star struts past the golden chairs
        { set: "hall", word: [1, "Wirecard,"], trans: "whip", dir: -1, light: HALL, coc: 4, cam: CAM.fit([-0.4, 1.3, -1.6], { w: 4.2, a0: -10, a1: -4, elev: 7, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wKick - 2); chart(1, false);
          S.actor("star", { x: E.lerp(-2.6, 0.6, k), z: -1.5, mode: k < 1 ? "stroll" : "stand", phase: f * 0.1, expr: "grin", look: 0.2 });
          S.actor("bank", { x: seatX, y: 0.46, z: -2.55, mode: "sit", expr: "smile_closed", look: 0 });
          S.pop("sparks", S.a + 8, 26, { x: E.lerp(-2.6, 0.6, k), y: 1.9, z: -1.3, w: 0.7, h: 0.5 });
          S.pop("label", wWire - 2, 46, { x: -0.6, y: 2.45, z: -1.3, w: 1.5, h: 0.3, text: "MUNICH PAYMENTS STAR", bg: PURP, col: CREAM, hold: true }); } },
        // 3 · kicked an old bank out of Germany's top index.: smash — the old bank tumbles off the gold chair, the star sits
        { set: "hall", word: [1, "kicked"], lead: 3, trans: "smash", light: HALL, coc: 5, cam: CAM.fit([seatX - 0.2, 1.1, -2.2], { w: 2.6, a0: 8, a1: 2, elev: 6, push: 0.07 }), act: (S, u, f) => {
          const out = f >= wBank1, k = E.easeOut(E.prog(f, wBank1, wBank1 + 14)); chart(1, false);
          H.tagOld.visible = f < wIndex1 - 4; H.tagNew.visible = f >= wIndex1 - 4;
          if (!out) S.actor("bank", { x: seatX, y: 0.46, z: -2.55, mode: "sit", expr: "shock", look: 0.4 });
          else S.actor("bank", { x: seatX + 1.0 * k, z: -2.0 + 0.6 * k, mode: "fall", expr: "dazed", look: 0 });
          S.actor("star", out && f > wIndex1 - 6 ? { x: seatX, y: 0.46, z: -2.55, mode: "sit", expr: "laugh", look: 0 } : { x: seatX - 0.9, z: -2.0, expr: "grin", prop: "point", look: 0.4 });
          S.kick(wBank1, 0.16); S.pop("impact", wBank1, 26, { x: seatX + 0.6, y: 1.8, z: -2.0, w: 0.9, h: 0.34, text: "OUT!" });
          S.pop("stars", wBank1 + 10, 30, { x: seatX + 1.0, y: 0.9, z: -1.5, w: 0.6, h: 0.3 }); } },
        // 4 · You own a slice: you beside the giant cake, holding your slice
        { set: "hall", word: [2, "You"], trans: "dissolve", light: HALL, coc: 4, cam: CAM.fit([-2.4, 1.2, 0.8], { w: 2.9, a0: 14, a1: 8, elev: 6, push: 0.05 }), act: (S, u, f) => {
          chart(1, false); const k = E.ss(E.prog(f, wSlice - 6, wSlice + 6)); H.slice.position.set(-1.2, 1.05 + 0.15 * k, 0.9);
          S.actor("you", { x: -1.35, z: 0.75, expr: "smile", prop: "hold", look: 0.3 });
          S.pop("label", wYou2 + 2, 40, { x: -1.35, y: 2.3, z: 0.8, w: 0.7, h: 0.26, text: "YOU", bg: GOLD, col: INK, hold: true }); } },
        // 5 · of a twenty-eight billion dollar company.: insert on the cake's gold label, coins pop
        { set: "hall", word: [2, "twenty-eight"], lead: 4, light: HALL, coc: 11, cam: CAM.fit([-3.6, 0.55, 1.5], { w: 1.6, a0: -6, a1: 2, elev: 10, push: 0.08 }), act: (S, u, f) => {
          for (let i = 0; i < 4; i++) S.pop("coin", w28 + 4 + i * 5, 24, { x: -4.1 + i * 0.35, y: 1.15, z: 1.6, w: 0.18, h: 0.18, rise: 0.6, spin: 1, sfx: i ? false : undefined }); } },
        // 6 · Then London reporters say the numbers look wrong.: whip to the rainy newsroom — the empty desk, a paper slaps down
        { set: "news", word: [3, "Then"], trans: "whip", dir: 1, light: NEWS, coc: 5, cam: CAM.fit([0, 1.1, -1.2], { w: 2.4, a0: -12, a1: -4, elev: 14, push: 0.07 }), act: (S, u, f) => {
          H.lap.draw({ ticker: "", curve: (x) => 0.5 + 0.2 * Math.sin(x * 30 + f * 0.4), ck: Math.floor(f / 4), t: 1, bg: "#f4f1ea", line: INK });
          H.paper.visible = f >= wNumbers - 6; H.paper.position.y = 0.82 + Math.max(0, 0.6 * (1 - E.prog(f, wNumbers - 6, wNumbers + 2)));
          S.kick(wNumbers + 2, 0.06); S.pop("question", wWrong - 4, 26, { x: 0.5, y: 1.6, z: -1.0, w: 0.3, h: 0.45 });
          S.pop("label", S.a + 4, 40, { x: -0.1, y: 1.95, z: -1.4, w: 1.2, h: 0.26, text: "LONDON REPORTERS", bg: NAVY, col: CREAM, hold: true }); } },
        // 7 · Your stock slides.: back in the hall, the big chart slides, your smile drops
        { set: "hall", word: [3, "Your"], trans: "whip", dir: -1, light: HALL, coc: 5, cam: CAM.fit([3.4, 1.3, -3.2], { w: 2.9, a0: -16, a1: -10, elev: 4, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wSlides + 8); H.scr.draw({ ticker: "WDI", curve: (x) => 0.7 - 0.45 * x, t: 0.3 + 0.7 * k, down: true });
          S.actor("you", { x: 2.6, z: -2.4, expr: f > wSlides ? "nervous" : "smile", look: 0.5 });
          S.pop("arrow", wSlides - 2, 30, { x: 4.3, y: 2.3, z: -4.0, w: 0.5, h: 0.5, dir: "down" }); } },
        // 8 · So the watchdog bans new bets against it,: the guard strides out and drops the barrier on two bettors
        { set: "gate", word: [4, "So"], trans: "whip", dir: 1, light: GATE, coc: 4, cam: CAM.fit([1.0, 1.3, 0.5], { w: 4.6, a0: 12, a1: 6, elev: 6, push: 0.05 }), act: (S, u, f) => {
          barDown(f, wBans); const k = E.prog(f, S.a, wBans - 4);
          S.actor("dog", { x: E.lerp(3.4, 2.5, k), z: 0.5, mode: k < 1 ? "march" : "stand", phase: f * 0.1, expr: "stern", prop: f > wBans - 4 ? "point" : undefined, look: -0.5 });
          const hit = f > wBans + 7; S.actor("s1", { x: 0.2, z: 0.9, expr: hit ? "shock" : "grin", prop: "hold", look: 0.3 }); S.actor("s2", { x: -0.8, z: 1.2, expr: hit ? "nervous" : "grin", look: 0.3 });
          S.pop("label", S.a + 4, 50, { x: 2.5, y: 2.55, z: 0.5, w: 1.0, h: 0.28, text: "WATCHDOG", bg: NAVY, col: GOLD, hold: true });
          S.kick(wBans + 7, 0.1); S.pop("word", wBans + 4, 26, { x: -0.6, y: 2.2, z: 0.9, w: 1.0, h: 0.3, text: "NO BETS!", col: RED }); } },
        // 9 · a first for one company.: insert — the guard's rule board, FIRST TIME: ONE COMPANY
        { set: "gate", word: [4, "a"], lead: 3, light: GATE, coc: 10, cam: CAM.fit([2.55, 1.75, 0.5], { w: 1.2, a0: -8, a1: 0, elev: 2, push: 0.08 }), act: (S, u, f) => {
          H.bar.rotation.z = 0; S.actor("dog", { x: 2.55, z: 0.5, expr: "grin", prop: "up", look: 0 });
          S.pop("label", wFirst4 - 2, 40, { x: 2.55, y: 2.55, z: 0.7, w: 1.0, h: 0.3, text: "FIRST TIME EVER", bg: GOLD, col: INK, hold: true });
          S.pop("label", wComp4 - 4, 30, { x: 2.55, y: 2.25, z: 0.72, w: 0.9, h: 0.2, text: "ONE COMPANY", bg: RED, col: CREAM, hold: true }); } },
        // 10 · Then it reports the reporters to prosecutors.: the guard slaps a COMPLAINT folder on the empty newsroom desk
        { set: "news", word: [5, "Then"], trans: "whip", dir: -1, light: NEWS, coc: 5, cam: CAM.fit([0, 1.2, -1.0], { w: 2.6, a0: 14, a1: 6, elev: 10, push: 0.06 }), act: (S, u, f) => {
          H.lap.draw({ ticker: "", curve: (x) => 0.5, t: 1, bg: "#f4f1ea", line: INK }); H.paper.visible = true;
          H.folder.visible = f >= wReports; H.folder.position.y = 0.83 + Math.max(0, 0.5 * (1 - E.prog(f, wReports, wReports + 6)));
          S.actor("dog", { x: 0.55, z: -0.4, expr: "stern", prop: "point", look: -0.6 });
          S.kick(wReports + 6, 0.08); S.pop("label", wPros - 4, 34, { x: -0.2, y: 1.9, z: -1.0, w: 1.2, h: 0.28, text: "TO PROSECUTORS", bg: RED, col: CREAM, hold: true }); } },
        // 11 · So who's right?: you in the hall between the two, chin in hand
        { set: "hall", word: [6, "So"], trans: "dissolve", light: K.light("interior", { hemi: 1.6 }), coc: 6, cam: CAM.fit([0, 1.45, 0.4], { w: 1.7, a0: -4, a1: 2, elev: 3, push: 0.1 }), act: (S, u, f) => {
          chart(0.6, true); S.actor("you", { x: 0, z: 0.4, expr: "nervous", prop: "chin", look: 0 });
          S.pop("question", wRight - 10, 28, { x: 0.45, y: 2.05, z: 0.6, w: 0.3, h: 0.45 }); } },
        // 12 · The answer: one point nine billion euros,: whip to the bank lobby in the Philippines
        { set: "bank", word: [7, "The"], trans: "whip", dir: 1, light: BANK, coc: 4, cam: CAM.fit([0, 1.4, -1.2], { w: 5.6, a0: 8, a1: 2, elev: 8, push: 0.05 }), act: (S, u, f) => {
          H.fan.rotation.y = f * 0.12; S.actor("t1", { x: -2.6, z: -1.7, expr: "smile", look: 0.2 }); S.actor("t2", { x: 2.6, z: -1.7, expr: "smile", look: -0.2 });
          S.pop("impact", wBillion7 - 4, 40, { x: 0, y: 2.5, z: -1.2, w: 1.6, h: 0.42, text: "€1.9 BILLION?" }); } },
        // 13 · supposedly in two Philippine banks.: insert — the deposit certificate on the counter, a wobbly signature
        { set: "bank", word: [7, "supposedly"], lead: 3, light: BANK, coc: 11, cam: CAM.fit([-2.6, 1.15, -0.9], { w: 0.95, a0: 6, a1: -2, elev: 58, push: 0.08 }), act: (S, u, f) => {
          H.cert.rotation.y = 0.05 * Math.sin(f * 0.2); S.pop("sparks", wBanks7 - 4, 22, { x: -2.6, y: 1.3, z: -0.9, w: 0.4, h: 0.3 }); } },
        // 14 · You see, cash on paper: whip to Fritz's hallway — you, palm up
        { set: "hall2", word: [8, "You"], trans: "whip", dir: -1, light: HOME, coc: 4, cam: CAM.fit([0.4, 1.25, -1.0], { w: 2.6, a0: -10, a1: -4, elev: 5, push: 0.06 }), act: (S, u, f) => {
          S.actor("you", { x: 0.9, z: -1.2, expr: "smile", prop: "shrug", look: -0.4 });
          S.pop("label", wPaper8 - 4, 36, { x: 0.9, y: 2.3, z: -1.1, w: 1.0, h: 0.26, text: "CASH ON PAPER", bg: CREAM, col: INK, hold: true }); } },
        // 15 · is like a friend whose wallet's in his other coat.: Fibbing Fritz pats his pockets
        { set: "hall2", word: [8, "like"], lead: 2, light: HOME, coc: 5, cam: CAM.fit([-0.5, 1.35, -0.8], { w: 2.2, a0: 10, a1: 4, elev: 3, push: 0.07 }), act: (S, u, f) => {
          S.actor("fritz", { x: -0.6, z: -0.9, expr: f > wCoat8 - 10 ? "grin" : "nervous", prop: "shrug", look: 0.3 });
          S.pop("label", wFriend - 2, 40, { x: -0.6, y: 2.3, z: -0.8, w: 1.2, h: 0.26, text: "FIBBING FRITZ", bg: GOLD, col: INK, hold: true });
          S.say("In my other coat!", wCoat8 - 18, 36, { x: 0.3, y: 2.0, z: -0.7, w: 1.2, h: 0.34, tail: "left" }); } },
        // 16 · Somebody has to check the coat.: you reach into the brown coat on the rack
        { set: "hall2", word: [9, "Somebody"], trans: "dissolve", light: HOME, coc: 5, cam: CAM.fit([1.6, 1.3, -1.9], { w: 2.0, a0: -12, a1: -6, elev: 4, push: 0.1 }), act: (S, u, f) => {
          H.coatA.rotation.z = f > wCheck9 ? 0.08 * Math.sin((f - wCheck9) * 0.4) : 0;
          S.actor("you", { x: 1.2, z: -1.9, expr: "stern", prop: "point", look: 0.6 }); } },
        // 17 · (coat.) push through the pocket into the tweed cavern — a flashlight finds one paper slip
        { set: "pocket", word: [9, "coat."], lead: 4, trans: "zoom", light: POCK, coc: 4, cam: CAM.fit([0, 1.0, -0.6], { w: 2.6, a0: 6, a1: -2, elev: 4, push: 0.08 }), act: (S, u, f) => {
          H.beam.intensity = f < wCoat9 + 4 ? 0.2 : 6; H.slip.rotation.y = 0.15 * Math.sin(f * 0.1);
          S.pop("label", wCoat9 + 6, 30, { x: 0, y: 2.4, z: -0.4, w: 1.1, h: 0.26, text: "JUST PAPER", bg: RED, col: CREAM, hold: true }); } },
        // 18 · The auditors refuse to sign.: whip to the bank counter — the auditor folds his arms, NOT SIGNED stamps down
        { set: "bank", word: [10, "The"], trans: "whip", dir: 1, light: BANK, coc: 5, cam: CAM.fit([-2.6, 1.3, -0.4], { w: 2.0, a0: 14, a1: 8, elev: 8, push: 0.07 }), act: (S, u, f) => {
          H.fan.rotation.y = f * 0.12; H.stamp.visible = f >= wSign; H.stamp.position.y = 1.13 + Math.max(0, 0.4 * (1 - E.prog(f, wSign, wSign + 4)));
          S.actor("aud", { x: -2.0, z: -0.3, expr: "stern", prop: "fists", look: -0.4 });
          S.pop("label", S.a + 4, 36, { x: -2.0, y: 2.3, z: -0.2, w: 0.8, h: 0.24, text: "AUDITOR", bg: GREEN, col: CREAM, hold: true });
          S.kick(wSign + 4, 0.1); } },
        // 19 · The banks check their books.: both tellers flip through their ledgers
        { set: "bank", word: [10, "The", 1], lead: 2, light: BANK, coc: 4, cam: CAM.fit([0, 1.35, -1.3], { w: 5.8, a0: -4, a1: 2, elev: 8, push: 0.05 }), act: (S, u, f) => {
          H.fan.rotation.y = f * 0.12; H.books.forEach((b, i) => (b.rotation.z = 0.1 * Math.sin(f * 0.5 + i)));
          S.actor("t1", { x: -2.6, z: -1.7, expr: "neutral", prop: "paper", look: 0.1 }); S.actor("t2", { x: 2.6, z: -1.7, expr: "neutral", prop: "paper", look: -0.1 });
          for (let i = 0; i < 4; i++) S.pop("paper", S.a + 6 + i * 6, 20, { x: i < 2 ? -2.2 : 3.0, y: 1.5, z: -1.0, w: 0.2, h: 0.2, rise: 0.6, spin: 1, pop: false, sfx: i ? false : undefined }); } },
        // 20 · Both say this company was never their customer.: the tellers shake their heads — speech bubble
        { set: "bank", word: [11, "Both"], trans: "cut", light: BANK, coc: 5, cam: CAM.fit([0, 1.5, -1.5], { w: 3.6, a0: 6, a1: 0, elev: 3, push: 0.08 }), act: (S, u, f) => {
          H.fan.rotation.y = f * 0.12; const sh = 0.25 * Math.sin(f * 0.5);
          S.actor("t1", { x: -1.05, z: -1.5, expr: "stern", prop: "shrug", headTilt: sh, look: 0.3 }); S.actor("t2", { x: 1.05, z: -1.5, expr: "stern", prop: "shrug", headTilt: -sh, look: -0.3 });
          S.say("Never our customer!", wNever - 24, 60, { x: 0, y: 2.45, z: -1.2, w: 1.6, h: 0.4 });
          S.pop("exclaim", wCust, 22, { x: 0, y: 2.8, z: -1.4, w: 0.25, h: 0.4 }); } },
        // 21 · In a week your shares lose almost everything,: whip to the hall — the chart crashes, your slice crumbles
        { set: "hall", word: [12, "In"], trans: "whip", dir: -1, light: HALLD, coc: 4, cam: CAM.fit([0.6, 1.3, -1.4], { w: 3.8, a0: -8, a1: -2, elev: 6, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wEvery + 6); H.scr.draw({ ticker: "WDI", curve: (x) => 0.9 - 0.88 * Math.pow(x, 0.5), t: 0.2 + 0.8 * k, down: true });
          H.tagOld.visible = false; H.tagNew.visible = true; S.actor("star", { x: seatX, y: 0.46, z: -2.55, mode: "sit", expr: "nervous", look: 0 });
          S.actor("you", { x: 1.6, z: -1.0, expr: f > wEvery ? "shock" : "nervous", prop: "hold", look: -0.3 });
          S.pop("impact", wEvery - 4, 36, { x: 2.6, y: 2.4, z: -2.8, w: 1.5, h: 0.4, text: "ALMOST ALL GONE" });
          for (let i = 0; i < 5; i++) S.pop("puff", wEvery + i * 3, 16, { x: 1.85, y: 1.2 - i * 0.15, z: -0.8, w: 0.3, h: 0.3, pop: false, sfx: i ? false : undefined }); } },
        // 22 · the first bust ever in Germany's top index.: the gold chair collapses under the star — BUST
        { set: "hall", word: [12, "the"], lead: 2, trans: "smash", light: HALLD, coc: 5, cam: CAM.fit([seatX, 1.0, -2.3], { w: 2.4, a0: 10, a1: 4, elev: 6, push: 0.07 }), act: (S, u, f) => {
          H.tagOld.visible = false; H.tagNew.visible = true; const br = f >= wBust, k = E.easeOut(E.prog(f, wBust, wBust + 8));
          H.chairs[3].rotation.z = br ? 0.5 * k : 0; H.chairs[3].position.y = br ? -0.25 * k : 0;
          S.actor("star", br ? { x: seatX + 0.2, z: -2.2, mode: "fall", expr: "dazed", look: 0 } : { x: seatX, y: 0.46, z: -2.55, mode: "sit", expr: "shock", look: 0 });
          S.kick(wBust, 0.22); S.pop("impact", wBust, 30, { x: seatX, y: 1.9, z: -2.2, w: 0.9, h: 0.36, text: "BUST!" });
          S.pop("label", wIndex12 - 10, 30, { x: seatX, y: 2.35, z: -2.3, w: 1.4, h: 0.24, text: "FIRST EVER IN THE TOP INDEX", bg: INK, col: GOLD, hold: true });
          S.pop("stars", wBust + 8, 30, { x: seatX + 0.2, y: 0.8, z: -1.8, w: 0.6, h: 0.3 }); } },
        // 23 · The watchdog stopped the bets.: sunset gate — the guard proudly holds his barrier down
        { set: "gate", word: [13, "The"], trans: "whip", dir: 1, light: GATE2, coc: 4, cam: CAM.fit([1.6, 1.35, 0.5], { w: 2.6, a0: -14, a1: -8, elev: 4, push: 0.06 }), act: (S, u, f) => {
          H.bar.rotation.z = 0; S.actor("dog", { x: 2.2, z: 0.6, expr: "smile_closed", prop: "fists", look: -0.2 });
          S.pop("label", wBets13 - 6, 30, { x: 1.4, y: 2.5, z: 0.6, w: 1.2, h: 0.26, text: "BETS STOPPED", bg: NAVY, col: GOLD, hold: true }); } },
        // 24 · For years, nobody checked the coat.: the hallway — cobwebs on the old coat; on "coat." it drops off the hook
        { set: "hall2", word: [13, "For"], trans: "whip", dir: -1, light: HOME, coc: 5, cam: CAM.fit([1.95, 1.2, -2.5], { w: 1.9, a0: 8, a1: 2, elev: 4, push: 0.07 }), act: (S, u, f) => {
          H.web.visible = f > wYears; const fall = f >= wCoat13, k = E.easeIn(E.prog(f, wCoat13, wCoat13 + 6));
          H.coatA.position.y = 1.9 - (fall ? 0.8 * k : 0); H.coatA.rotation.z = fall ? -0.6 * k : 0;
          S.pop("zz", wYears - 4, 30, { x: 1.6, y: 2.1, z: -2.3, w: 0.3, h: 0.3, sfx: false });
          S.kick(wCoat13 + 4, 0.26); S.pop("impact", wCoat13 + 3, 26, { x: 1.9, y: 1.7, z: -2.2, w: 0.9, h: 0.36, text: "THUD!", sfx: "kick" });
          for (let i = 0; i < 4; i++) S.pop("paper", wCoat13 + 4 + i * 2, 26, { x: 1.8 + i * 0.1, y: 0.6, z: -2.2, w: 0.22, h: 0.22, rise: 0.9, spin: 1.5, pop: false, sfx: false }); } },
        // 25 · Would you have sold on those reports? Yes or no.: calm end shot — you in the hallway, pointing up
        { set: "hall2", word: [14, "Would"], light: HOME, steady: true, cam: CAM.fit([0.3, 1.65, 0.6], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          H.coatA.position.y = 0.55; H.coatA.rotation.z = -1.4; S.actor("you", { x: 0.3, z: 0.6, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
