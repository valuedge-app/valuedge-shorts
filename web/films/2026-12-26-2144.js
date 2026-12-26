// "One Bigger Boat" — on February 1, 1968 the Pennsylvania Railroad and its old rival the New York Central merged into Penn Central,
// America's sixth-largest corporation (Wikipedia, Goldman Sachs history, Trains). The managements kept fighting ("red team" vs "green
// team", Trains; "red hats and green hats", American-Rails), incompatible computers made clerks lose track of train movements
// (Wikipedia, City Journal), losses mounted, and the board kept paying dividends with no cash earnings (SEC staff report 1972,
// Wikipedia). On June 21, 1970, after 871 days, it filed the largest bankruptcy in US history at the time; shareholders were nearly
// wiped out (SEC, Wikipedia, Benzinga, Forbes, SEC Historical Society).
// Invented for illustration: Hank ("you"), the red-cap and green-cap railroad men, the clerk, the rowers and every set and sign.
// No real executive, no living person, no logo (railroad names only as plain painted words).
// Worlds: a 1968 railyard (two locomotives, red and green, couple on frame 0; later the same yard in a storm for the stamp and the
// wreck); a 1968 boardroom with a long table, champagne and a PENN CENTRAL banner (by night for the losses chart); a humming
// computer room with two mismatched mainframes and a map board whose trains vanish; a pond stage where two leaky rowboats are tied
// together (metaphor); Hank's 1960s living room (dividend envelope, share certificate, the end shot).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#c8322c", GREEN = "#2f8a4e", BLUE = "#3a7aa8";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.62; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // a 1960s diesel locomotive, built along +x (front at +1.75), with its name painted on both sides
  const loco = (B, x, z, ry, col, name) => { const g = B.dyn(B.grp(x, 0, z, ry, 1));
    B.box(3.4, 0.22, 1.1, "#2a2a30", 0, 0.32, 0, { in: g });
    for (const wx of [-1.2, -0.75, 0.75, 1.2]) for (const wz of [-0.5, 0.5]) B.cyl(0.24, 0.24, 0.1, "#1a1a1e", wx, 0.04, wz - 0.05 * Math.sign(wz), { in: g, rx: PI / 2, seg: 16 });
    B.box(3.0, 0.95, 1.0, col, -0.1, 0.54, 0, { in: g }); B.box(0.8, 0.5, 1.02, col, -1.1, 1.49, 0, { in: g });
    B.box(3.02, 0.12, 1.04, CREAM, -0.1, 0.9, 0, { in: g });
    B.ball(0.5, col, 1.4, 0.98, 0, { in: g, sx: 0.7, sy: 0.9, sz: 1.0 }); B.ball(0.12, "#fff4b0", 1.72, 1.2, 0, { in: g });
    for (const s of [-1, 1]) { B.plate(0.5, 0.3, "#9ad0ea", -1.1, 1.78, s * 0.52, { in: g, d: 0.02, ry: s > 0 ? 0 : PI });
      B.plate(2.1, 0.34, fit(B, name, col, CREAM, 2.1, 0.34), 0.1, 1.2, s * 0.515, { in: g, d: 0.02, ry: s > 0 ? 0 : PI }); }
    B.plate(0.36, 0.3, "#9ad0ea", 1.58, 1.4, 0, { in: g, d: 0.02, ry: PI / 2 });
    return g; };
  const track = (B, z, len) => { B.box(len, 0.08, 0.06, "metal:#7a7a80", 0, 0.02, z - 0.42); B.box(len, 0.08, 0.06, "metal:#7a7a80", 0, 0.02, z + 0.42);
    for (let x = -len / 2; x < len / 2; x += 0.7) B.box(0.22, 0.05, 1.2, "#4a3626", x, 0, z); };
  const boxcar = (B, x, z, col) => { B.box(2.6, 1.3, 1.0, "planks:" + col, x, 0.42, z); B.box(2.7, 0.08, 1.06, "#3a2a24", x, 1.72, z);
    for (const wx of [-0.9, 0.9]) B.cyl(0.22, 0.22, 1.06, "#1a1a1e", x + wx, 0.0, z, { rx: PI / 2, seg: 14 }); };
  // a leaky rowboat: hull, dark floor, coloured stripe, spouts of water (returned for animation)
  const rowboat = (B, x, z, col) => { const g = B.dyn(B.grp(x, -0.12, z, 0, 1)); B.box(2.0, 0.45, 0.85, "planks:#9a6a3e", 0, 0, 0, { in: g });
    B.box(1.84, 0.06, 0.7, "#5a3a24", 0, 0.36, 0, { in: g }); B.box(0.25, 0.04, 0.72, "#7a5030", 0.4, 0.42, 0, { in: g });
    B.plate(1.9, 0.1, col, 0, 0.36, 0.43, { in: g, d: 0.02 }); B.ball(0.18, "#9a6a3e", 1.0, 0.22, 0, { in: g, sx: 1.4, sy: 1.0, sz: 2.3 });
    const jets = []; for (let i = 0; i < 4; i++) { const j = B.dyn(B.grp(-0.6 + i * 0.38, 0.38, (i % 2 ? -0.18 : 0.18), 0, 1, g)); B.cyl(0.035, 0.07, 0.5, "#bfe8ff", 0, 0, 0, { in: j, seg: 8 }); B.ball(0.08, "#e8f8ff", 0, 0.5, 0, { in: j }); jets.push(j); }
    g.jets = jets; return g; };

  return {
    cast: {
      hank: { jacket: "#3a5a7a", pants: "#2a2e3a", boots: "#1a1a1e", hat: "hair", hair: "#5a3a22", skin: "#f5cfa8", buttons: "#d8d8de" },
      redcap: { jacket: RED, pants: "#2e3442", boots: "#1a1a1e", hat: "cap", cap: RED, skin: "#f0c09a", moustache: "#4a2e1c" },
      greencap: { jacket: GREEN, pants: "#2e3442", boots: "#1a1a1e", hat: "cap", cap: GREEN, skin: "#c8906a" },
      clerk: { jacket: "#e8e4d8", pants: "#3a3a42", boots: "#1a1a1e", hat: "hair", hair: "#2a2a2a", skin: "#a8724e", buttons: "#8a8a92" },
      boss: { jacket: "#4a4a52", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#c8c8c8", skin: "#f2c8a4", buttons: "#d8d8de" },
    },
    sets: {
      // 1968 railyard: two tracks, warehouses behind, parked boxcars, the red and the green locomotive, a signal post, a giant stamp
      yard: (B) => {
        B.ground("concrete:#a49c8e", 300, 300, { tile: 8 }); B.ground("dirt", 300, 2.4, { y: 0.005 }); B.ground("dirt", 300, 2.4, { y: 0.005, z: -3.2 });
        track(B, 0, 80); track(B, -3.2, 80);
        for (let i = 0; i < 5; i++) boxcar(B, -9 + i * 2.9, -3.2, ["#8a3a2a", "#6a5a3a", "#7a4a2a", "#5a4a3a", "#8a5a2a"][i]);
        for (let i = 0; i < 5; i++) B.facade({ style: "brick", w: 7, x: -14 + i * 7, z: -9, ry: 0, seed: 20 + i * 7, sign: i === 2 ? "FREIGHT" : undefined });
        B.cyl(0.08, 0.08, 3.2, "#3a3a40", 4.2, 0, 1.4, { seg: 8 }); B.box(0.4, 0.8, 0.3, "#2a2a30", 4.2, 3.1, 1.4); B.ball(0.1, RED, 4.2, 3.7, 1.56); B.ball(0.1, GREEN, 4.2, 3.35, 1.56);
        H.red = loco(B, -1.5, 0, 0, RED, "PENNSYLVANIA");
        H.green = loco(B, 2.0, 0, PI, GREEN, "NEW YORK CENTRAL");
        H.pc = B.dyn(B.plate(2.4, 0.5, fit(B, "PENN CENTRAL", INK, GOLD, 2.4, 0.5, 1), 0.25, 2.5, 0.0, { d: 0.04 }));
        H.bk = B.dyn(B.plate(2.2, 0.5, fit(B, "BANKRUPT", RED, CREAM, 2.2, 0.5, 1), 0.25, 1.2, 0.56, { d: 0.03 }));
        H.stamp = B.dyn(B.grp(0.25, 6, 0.6, 0, 1)); B.box(2.4, 0.4, 0.7, "#5a3420", 0, 0, 0, { in: H.stamp }); B.cyl(0.14, 0.14, 1.2, "planks:#7a4a2a", 0, 0.4, 0, { in: H.stamp, seg: 10 }); B.ball(0.3, "#7a4a2a", 0, 1.7, 0, { in: H.stamp });
        B.prop.lampPost({ x: -4.5, z: 1.6 });
      },
      // 1968 boardroom: long table, chairs, champagne, PENN CENTRAL banner, a wall calendar, a losses chart screen
      board: (B) => {
        B.set.room({ style: "office", w: 9, d: 6, h: 3.6, windows: [-3.2, 3.2], door: false });
        B.prop.table({ x: 0, z: -1.2, w: 3.8, d: 1.2, col: "floor:#5a3420" });
        for (let i = 0; i < 4; i++) B.prop.chair({ x: -1.5 + i, z: -2.0, ry: 0 });
        B.plate(3.4, 0.5, fit(B, "PENN CENTRAL", INK, GOLD, 3.4, 0.5, 1), 0, 2.85, -2.96, { d: 0.03 });
        H.cal = B.plate(0.8, 0.9, fit(B, "FEB 1968", CREAM, RED, 0.8, 0.4, 0), -2.4, 1.9, -2.96, { d: 0.02 });
        for (let i = 0; i < 5; i++) { B.cyl(0.04, 0.03, 0.2, "#e8f4f0", -1.2 + i * 0.6, 0.78, -1.0, { seg: 8 }); B.cyl(0.008, 0.008, 0.08, "#e8f4f0", -1.2 + i * 0.6, 0.7, -1.0, { seg: 6 }); }
        B.cyl(0.07, 0.08, 0.42, "#2a5a3a", 1.4, 0.78, -1.3, { seg: 10 }); B.cyl(0.02, 0.03, 0.12, GOLD, 1.4, 1.2, -1.3, { seg: 8 });
        H.loss = B.prop.screen({ x: 2.4, z: -2.9, w: 1.8, h: 1.1, y0: 1.4, bg: "#1a2a30", line: "#ff6a5a", label: "PROFIT", curve: (x) => 0.75 - 0.65 * x ** 1.2 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.6, z: -1.2, intensity: 2.5 }); B.prop.rug({ x: 0, z: -0.6, w: 5, d: 3, col: "#3a3a5a" });
      },
      // computer room: two mismatched mainframes (red trim / green trim) with tape reels, a cut cable, a map board with train dots
      comp: (B) => {
        B.set.room({ style: "modern", w: 8, d: 6, h: 3.4, door: false });
        H.reels = [];
        for (const [x, col] of [[-1.7, RED], [1.7, GREEN]]) { B.box(1.3, 2.0, 0.7, "#e4e0d4", x, 0, -2.4); B.box(1.32, 0.16, 0.72, col, x, 1.84, -2.4);
          for (const rx of [-0.3, 0.3]) { const r = B.dyn(B.grp(x + rx, 1.35, -2.03, 0, 1)); B.cyl(0.24, 0.24, 0.04, "#3a3a44", 0, 0, 0, { in: r, rx: PI / 2, seg: 20 }); B.box(0.36, 0.06, 0.06, "#c8c8d0", 0, -0.03, 0.03, { in: r }); H.reels.push(r); }
          for (let i = 0; i < 6; i++) B.ball(0.035, i % 2 ? "#ffd84a" : col, x - 0.4 + i * 0.16, 0.75, -2.04); }
        B.cyl(0.04, 0.04, 1.1, "#2a2a30", -0.9, 0.08, -2.2, { rx: 0, rz: PI / 2, seg: 8 }); B.cyl(0.04, 0.04, 1.1, "#2a2a30", 0.9, 0.08, -2.2, { rz: PI / 2, seg: 8 });
        const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512; const c = cv.getContext("2d"); c.fillStyle = "#e8e2cc"; c.fillRect(0, 0, 1024, 512);
        c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(60, 380); c.lineTo(500, 260); c.lineTo(960, 120); c.moveTo(60, 140); c.lineTo(500, 260); c.lineTo(960, 400); c.moveTo(300, 470); c.lineTo(500, 260); c.stroke();
        c.font = "bold 46px Georgia, serif"; c.fillStyle = INK; c.fillText("TRAIN MAP", 380, 70);
        B.plate(2.4, 1.2, tex(B, cv), 0, 2.4, -2.96, { d: 0.03, edge: "#5a3a24" });
        H.dots = []; for (const [dx, dy] of [[-0.8, 2.05], [-0.4, 2.5], [0.5, 2.5], [0.85, 2.15], [-0.15, 1.95]]) H.dots.push(B.dyn(B.ball(0.07, RED, dx, dy, -2.9)));
        B.prop.desk({ x: 0, z: -0.9 }); for (let i = 0; i < 6; i++) B.box(0.3, 0.02, 0.22, "#f4f0e4", -0.5 + (i % 3) * 0.34, 0.81 + Math.floor(i / 3) * 0.02, -0.9, { ry: i * 0.3 });
        B.lamp(0, 3.0, 0.5, "#e8f4ff", 1.0, 12);
      },
      // pond stage (metaphor): calm water, two leaky rowboats tied together with a rope
      pond: (B) => {
        B.set.stage({ floor: "#3a7aa8", back: "#bfe3f2" });
        B.box(40, 0.04, 40, "water", 0, 0, 0);
        H.boats = B.dyn(B.grp(0, 0, -1.6, 0, 1));
        H.b1 = rowboat(B, 0, 0.55, RED); H.boats.add(H.b1); H.b2 = rowboat(B, 0, -0.55, GREEN); H.boats.add(H.b2);
        H.rope = B.dyn(B.grp(0, 0.25, 0, 0, 1, H.boats)); for (const x of [-0.7, 0.7]) B.cyl(0.03, 0.03, 0.4, "#d8c08a", x, 0, -0.2, { in: H.rope, rx: PI / 2, seg: 8 });
        B.ball(0.08, "#c8a86a", -0.7, 0.25, 0, { in: H.boats }); B.ball(0.08, "#c8a86a", 0.7, 0.25, 0, { in: H.boats });
        B.lamp(0, 4, 2, "#fff6e0", 1.0, 14);
      },
      // Hank's 1960s living room: armchair, side table with the share certificate, the dividend envelope, a floor lamp, a window
      home: (B) => {
        B.set.room({ style: "home", w: 7, d: 5, h: 3.2, windows: [2.2], door: false });
        B.box(1.0, 0.45, 0.9, "#c86a3a", -1.0, 0, -1.6); B.box(1.0, 0.8, 0.2, "#c86a3a", -1.0, 0.45, -2.0); for (const s of [-1, 1]) B.box(0.16, 0.65, 0.9, "#b85a2e", -1.0 + s * 0.5, 0, -1.6);
        B.prop.table({ x: 0.6, z: -1.4, w: 1.0, d: 0.6, h: 0.6, col: "floor:#7a4a2a" });
        H.cert = B.dyn(B.plate(0.62, 0.42, fit(B, "100 SHARES", CREAM, GREEN, 0.62, 0.42, 1), 0.6, 0.62, -1.4, { d: 0.01, rx: -PI / 2 }));
        H.cert2 = B.dyn(B.plate(0.62, 0.42, fit(B, "100 SHARES", "#8a8a86", "#4a4a4a", 0.62, 0.42, 1), 0.6, 0.625, -1.4, { d: 0.01, rx: -PI / 2 }));
        B.prop.lamp({ kind: "floor", x: -2.2, z: -1.9 }); B.prop.rug({ x: 0, z: -0.8, w: 3.4, d: 2.2, col: "#4a7a6a" });
        B.prop.clock({ x: -0.2, y: 2.3, z: -2.45, r: 0.3 });
      },
    },
    shots: (() => {
      const YARD = K.light("day", { hemi: 1.7 }), STORM = K.light("storm", { hemi: 1.6 }), BOARD = K.light("office", { hemi: 1.8 }), BNIGHT = K.light("night", { hemi: 1.7 });
      const COMP = K.light("interior", { hemi: 1.8 }), POND = K.light("day", { hemi: 1.7 }), POND2 = K.light("sunset", { hemi: 1.6 }), HOME = K.light("lamp", { hemi: 1.8 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const wMerged = W(0, "merged"), wSeventy = W(0, "seventy-one"),
        wFeb = W(1, "February"), wPenn1 = W(1, "Pennsylvania"), wNew = W(1, "New"), wBecome = W(1, "become"),
        wHank = W(2, "Hank,"), wSixth = W(2, "sixth-largest"),
        wNever = W(3, "never"), wFight = W(3, "fighting."),
        wRed = W(4, "red"), wCentral4 = W(4, "Central"), wGreen = W(4, "green"),
        wCant = W(5, "can't"), wTalk = W(5, "talk,"), wSo5 = W(5, "so"), wTrack = W(5, "track"),
        wWhy = W(6, "Why"), wMoney = W(6, "money?"),
        wYou7 = W(7, "You"), wTie = W(7, "tie"), wTogether = W(7, "together"), wShip = W(7, "ship."),
        wBigger = W(8, "bigger"), wTwice = W(8, "twice"), wLeaks = W(8, "leaks."),
        wMean = W(9, "Meanwhile"), wDiv = W(9, "dividends"), wIsnt = W(9, "isn't"),
        wSo10 = W(10, "So"), wSafe = W(10, "safe."),
        wJune = W(11, "June"), wFiles = W(11, "files"), wBank = W(11, "bankruptcy."),
        wAm = W(12, "America's"), wYet = W(12, "yet."),
        wYour = W(13, "Your"), wWiped = W(13, "wiped"),
        wTwo14 = W(14, "Two"), wStrong = W(14, "strong"), wThey14 = W(14, "They"), wWreck = W(14, "wreck.");
      // hook: the red locomotive rushes in and couples with the green one on "merged"
      const redX = (f) => -14 + 12.5 * E.ss(E.prog(f, 0, wMerged)) ** 0.8;
      const hookCam = (f) => { const x = redX(f); return { p: [x - 2.2, 1.7, 5.6], t: [x + 1.4, 1.2, 0], fov: 46 }; };
      const yardPlain = () => { H.pc.visible = false; H.bk.visible = false; H.stamp.visible = false; };
      const reelsSpin = (f, k) => H.reels.forEach((r, i) => (r.rotation.z = f * (i % 2 ? 0.12 : -0.09) * k));
      const leak = (b, f, amp) => b.jets.forEach((j, i) => j.scale.set(1, Math.max(0.001, amp * (0.6 + 0.4 * Math.sin(f * 0.5 + i * 1.7))), 1));
      const bob = (f) => { H.boats.position.y = Math.sin(f * 0.08) * 0.03; H.boats.rotation.z = Math.sin(f * 0.06) * 0.03; };
      const cert = (dark) => { H.cert.visible = !dark; H.cert2.visible = dark; };

      return [
        // 0 · Two giant rival railroads merged: frame 0 — camera races alongside the red locomotive until it slams into the green one: CLANK!
        { set: "yard", f: 0, light: YARD, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          yardPlain(); H.red.position.x = redX(f); titled(S, hookCam(f), "TWO GIANTS. 871 DAYS.");
          S.pop("speed", 4, wMerged - 6, { x: redX(f) - 2.2, y: 1.0, z: 0.4, w: 1.4, h: 0.8, pop: false, sfx: false });
          S.kick(wMerged + 1, 0.3); S.pop("impact", wMerged + 1, 34, { x: 0.25, y: 2.2, z: 0.5, w: 1.4, h: 0.6, text: "CLANK!", sfx: "kick" });
          S.pop("sparks", wMerged + 1, 22, { x: 0.25, y: 1.0, z: 0.6, w: 1.2, h: 0.6 }); } },
        // 1 · They lasted eight hundred seventy-one days.: whip to the boardroom calendar — a day counter pops: 871 DAYS
        { set: "board", word: [0, "They"], trans: "whip", dir: 1, light: BOARD, coc: 5, cam: CAM.fit([-2.0, 1.8, -2.6], { w: 3.0, a0: -10, a1: -2, elev: 2, push: 0.08 }), act: (S, u, f) => {
          S.pop("label", wSeventy - 4, 50, { x: -2.4, y: 2.65, z: -2.6, w: 1.3, h: 0.36, text: "871 DAYS", bg: RED, col: CREAM, hold: true }); } },
        // 2 · February nineteen sixty-eight.: dissolve to the boardroom wide — banner, champagne glasses: FEB 1968
        { set: "board", word: [1, "February"], trans: "dissolve", light: BOARD, coc: 3, cam: CAM.fit([0, 1.6, -1.6], { w: 4.6, a0: -12, a1: -5, elev: 6, push: 0.05 }), act: (S, u, f) => {
          S.actor("boss", { x: -0.6, z: -2.0, expr: "smile", look: 0.3 }); S.actor("boss", { key: "b2", x: 0.8, z: -2.0, expr: "grin", look: -0.3 }); } },
        // 3 · The Pennsylvania and New York Central: whip to the yard — the camera pans from the red locomotive to the green one
        { set: "yard", word: [1, "The"], trans: "whip", dir: -1, light: YARD, coc: 4, cam: CAM.keys([[0, { p: [-1.2, 1.5, 7.0], t: [-1.4, 1.2, 0], fov: 40 }], [0.45, { p: [-0.8, 1.5, 7.0], t: [-1.2, 1.2, 0], fov: 40 }], [1, { p: [2.4, 1.5, 7.0], t: [2.2, 1.2, 0], fov: 40 }]]), act: (S, u, f) => {
          yardPlain(); S.actor("redcap", { x: -1.3, z: 1.1, expr: "stern", look: 0.3 }); S.actor("greencap", { x: 2.6, z: 1.1, expr: "stern", look: -0.3 }); } },
        // 4 · become Penn Central.: the new sign drops onto the coupled train: PENN CENTRAL
        { set: "yard", word: [1, "become"], light: YARD, coc: 3, cam: CAM.fit([0.25, 1.6, 0], { w: 5.0, a0: 8, a1: 2, elev: 8, push: 0.05 }), act: (S, u, f) => {
          H.bk.visible = false; H.stamp.visible = false; H.pc.position.y = 2.5 + 3 * (1 - E.ss(E.prog(f, wBecome, wBecome + 14)));
          S.pop("confetti", W(1, "Penn") + 4, 40, { x: 0.25, y: 3.0, z: 0.4, w: 2.4, h: 1.2 }); } },
        // 5 · Imagine you're Hank, a shareholder: whip to the boardroom — Hank raises a glass: YOU: HANK
        { set: "board", word: [2, "Imagine"], trans: "whip", dir: 1, light: BOARD, coc: 5, cam: CAM.fit([0.2, 1.45, -0.6], { w: 2.2, a0: -10, a1: -3, elev: 3, push: 0.08 }), act: (S, u, f) => {
          S.actor("hank", { x: 0.2, z: -0.5, expr: "grin", prop: "up", look: 0.1 });
          S.pop("label", wHank - 2, 50, { x: 0.2, y: 2.3, z: -0.3, w: 1.1, h: 0.28, text: "YOU: HANK", bg: GOLD, col: INK, hold: true }); } },
        // 6 · of America's sixth-largest company.: closer — Hank laughs as confetti falls: No. 6 IN AMERICA
        { set: "board", word: [2, "sixth-largest"], light: BOARD, coc: 7, cam: CAM.fit([0.2, 1.5, -0.6], { w: 1.5, a0: 6, a1: 0, elev: 2, push: 0.08 }), act: (S, u, f) => {
          S.actor("hank", { x: 0.2, z: -0.5, expr: "laugh", prop: "up", look: 0 });
          S.pop("label", wSixth - 2, 44, { x: 0.2, y: 2.2, z: -0.3, w: 1.15, h: 0.26, text: "No. 6 IN USA", bg: GREEN, col: CREAM, hold: true });
          S.pop("confetti", wSixth + 4, 36, { x: 0.2, y: 2.4, z: -0.2, w: 1.6, h: 1.0, sfx: false }); } },
        // 7 · But the two old rivals never stop fighting.: whip to the yard — red cap and green cap nose to nose: "My train!"
        { set: "yard", word: [3, "But"], trans: "whip", dir: -1, light: YARD, coc: 5, cam: CAM.fit([0.3, 1.45, 1.2], { w: 2.4, a0: -8, a1: -2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          yardPlain(); S.actor("redcap", { x: -0.3, z: 1.2, expr: "stern", prop: "fists", look: 0.8 }); S.actor("greencap", { x: 0.9, z: 1.2, expr: "stern", prop: "fists", look: -0.8 });
          S.say("My railroad!", wNever - 6, 36, { x: -0.5, y: 2.2, z: 1.4, w: 1.0, h: 0.32, tail: "left" });
          S.pop("zap", wFight - 2, 24, { x: 0.3, y: 1.55, z: 1.4, w: 0.4, h: 0.4 }); } },
        // 8 · The Pennsylvania men are the red team.: close on the red cap: RED TEAM
        { set: "yard", word: [4, "The"], light: YARD, coc: 8, cam: CAM.fit([-0.3, 1.5, 1.2], { w: 1.4, a0: -14, a1: -8, elev: 2, push: 0.08 }), act: (S, u, f) => {
          yardPlain(); S.actor("redcap", { x: -0.3, z: 1.2, expr: "grin", prop: "point", look: 0.2 });
          S.pop("label", wRed - 2, 40, { x: -0.3, y: 2.15, z: 1.4, w: 0.95, h: 0.26, text: "RED TEAM", bg: RED, col: CREAM, hold: true }); } },
        // 9 · The Central men, the green team.: hard cut to the green cap: GREEN TEAM
        { set: "yard", word: [4, "The", 1], light: YARD, coc: 8, cam: CAM.fit([0.9, 1.5, 1.2], { w: 1.4, a0: 14, a1: 8, elev: 2, push: 0.08 }), act: (S, u, f) => {
          yardPlain(); S.actor("greencap", { x: 0.9, z: 1.2, expr: "smile", prop: "chin", look: -0.2 });
          S.pop("label", wGreen - 2, 40, { x: 0.9, y: 2.15, z: 1.4, w: 1.05, h: 0.26, text: "GREEN TEAM", bg: GREEN, col: CREAM, hold: true }); } },
        // 10 · Their computers can't even talk,: whip to the computer room — two mainframes, a cut cable sparks: NO MATCH
        { set: "comp", word: [5, "Their"], trans: "whip", dir: 1, light: COMP, coc: 3, cam: CAM.fit([0, 1.2, -2.3], { w: 4.6, a0: -8, a1: -2, elev: 6, push: 0.05 }), act: (S, u, f) => {
          reelsSpin(f, 1); S.pop("zap", wCant - 2, 30, { x: 0, y: 0.4, z: -2.0, w: 0.5, h: 0.5 });
          S.pop("label", wTalk - 4, 34, { x: 0, y: 1.5, z: -1.9, w: 1.0, h: 0.26, text: "NO MATCH", bg: RED, col: CREAM, hold: true }); } },
        // 11 · so clerks keep losing track of trains.: the clerk at the map board — train dots vanish one by one: "Where's train nine?"
        { set: "comp", word: [5, "so"], light: COMP, coc: 5, cam: CAM.fit([0, 1.75, -1.5], { w: 2.8, a0: 8, a1: 2, elev: 2, push: 0.06 }), act: (S, u, f) => {
          reelsSpin(f, 1); H.dots.forEach((d, i) => (d.visible = f < wTrack - 6 + i * 4));
          S.actor("clerk", { x: 0.55, z: -1.4, expr: f > wTrack ? "shock" : "nervous", prop: "paper", look: -0.4 });
          S.say("Where's train nine?", wSo5 + 6, 40, { x: 0.2, y: 2.25, z: -1.2, w: 1.2, h: 0.32, tail: "right" });
          S.pop("question", wTrack, 30, { x: -0.3, y: 2.3, z: -2.8, w: 0.3, h: 0.45 }); } },
        // 12 · Why does the biggest railroad keep losing money?: dissolve to the boardroom at night — the profit line dives
        { set: "board", word: [6, "Why"], trans: "dissolve", light: BNIGHT, coc: 4, cam: CAM.fit([2.0, 1.45, -2.4], { w: 2.6, a0: 12, a1: 6, elev: 3, push: 0.08 }), act: (S, u, f) => {
          H.loss.draw({ t: E.prog(f, S.a + 6, wMoney + 4), down: true }); S.actor("hank", { x: 1.45, z: -1.9, expr: "nervous", look: 0.5 });
          S.pop("arrow", W(6, "losing") - 2, 34, { x: 3.0, y: 1.7, z: -2.6, w: 0.35, h: 0.55, dir: "down" });
          S.pop("question", wMoney - 2, 30, { x: 1.45, y: 2.25, z: -1.7, w: 0.3, h: 0.45 }); } },
        // 13 · You see, tie two leaky rowboats: push through the screen onto the pond — two rowboats side by side
        { set: "pond", word: [7, "You"], trans: "zoom", light: POND, coc: 3, cam: CAM.fit([0, 0.6, -1.6], { w: 3.4, a0: -16, a1: -8, elev: 22, push: 0.05 }), act: (S, u, f) => {
          bob(f); leak(H.b1, f, 0.001); leak(H.b2, f, 0.001); H.rope.visible = f > wTie + 6;
          S.actor("redcap", { x: -0.4, y: 0.25, z: -1.05, expr: "smile", look: 0.3, scale: 0.85 }); S.actor("greencap", { x: 0.4, y: 0.25, z: -2.15, expr: "smile", look: -0.3, scale: 0.85 });
          S.pop("label", wTie - 2, 30, { x: 0, y: 1.9, z: -1.6, w: 0.9, h: 0.26, text: "TIE THEM", bg: GOLD, col: INK, hold: true }); } },
        // 14 · together and you don't get a ship.: insert on the knot — the leaks start: NOT A SHIP
        { set: "pond", word: [7, "together"], light: POND, coc: 9, cam: CAM.fit([0.7, 0.5, -1.6], { w: 1.6, a0: 20, a1: 12, elev: 14, push: 0.08 }), act: (S, u, f) => {
          bob(f); leak(H.b1, f, E.ss(E.prog(f, W(7, "don't"), wShip))); leak(H.b2, f, 0.001);
          S.pop("label", wShip - 2, 30, { x: 0.7, y: 1.25, z: -1.3, w: 0.95, h: 0.26, text: "NOT A SHIP", bg: RED, col: CREAM, hold: true }); } },
        // 15 · You get one bigger boat with twice the leaks.: wide — both boats spout water, the rowers bail and sweat: 2x LEAKS
        { set: "pond", word: [8, "You"], trans: "whip", dir: 1, light: POND, coc: 3, cam: CAM.fit([0, 0.7, -1.6], { w: 3.2, a0: 10, a1: 4, elev: 18, push: 0.05 }), act: (S, u, f) => {
          bob(f); leak(H.b1, f, 1); leak(H.b2, f, E.ss(E.prog(f, wTwice - 6, wTwice + 6)));
          S.actor("redcap", { x: -0.4, y: 0.25, z: -1.05, expr: "nervous", prop: "hold", look: 0.3, scale: 0.85 }); S.actor("greencap", { x: 0.4, y: 0.25, z: -2.15, expr: "shock", prop: "hold", look: -0.3, scale: 0.85 });
          S.pop("sweat", wBigger, 30, { x: -0.2, y: 1.5, z: -0.95, w: 0.14, h: 0.14 });
          S.pop("label", wLeaks - 4, 30, { x: 0, y: 2.0, z: -1.4, w: 0.9, h: 0.28, text: "2x LEAKS", bg: CREAM, col: INK, hold: true }); } },
        // 16 · Meanwhile the board keeps paying dividends: whip to Hank's living room — he opens an envelope, bills fly: DIVIDEND
        { set: "home", word: [9, "Meanwhile"], trans: "whip", dir: -1, light: HOME, coc: 4, cam: CAM.fit([0.1, 1.45, -1.2], { w: 2.2, a0: -8, a1: -2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          cert(false); S.actor("hank", { x: 0.1, z: -1.0, expr: "grin", prop: "paper", look: 0.2 });
          for (let i = 0; i < 5; i++) S.pop("bill", wDiv - 6 + i * 3, 26, { x: -0.3 + i * 0.2, y: 1.9, z: -0.8, w: 0.22, h: 0.12, rise: 0.4, sfx: i ? false : undefined });
          S.pop("label", wDiv - 2, 34, { x: 0.1, y: 2.3, z: -0.8, w: 1.0, h: 0.26, text: "DIVIDEND", bg: GREEN, col: CREAM, hold: true }); } },
        // 17 · it isn't earning.: smash to the night boardroom — the old boss pours cash from an empty strongbox... the line keeps falling: NOT EARNED
        { set: "board", word: [9, "it"], light: BNIGHT, coc: 6, cam: CAM.fit([2.2, 1.6, -2.6], { w: 1.8, a0: 8, a1: 2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          H.loss.draw({ t: 1, down: true }); S.actor("boss", { x: 1.2, z: -2.0, expr: "nervous", look: 0.4 });
          S.pop("label", wIsnt - 2, 34, { x: 2.4, y: 2.25, z: -2.5, w: 1.1, h: 0.26, text: "NOT EARNED", bg: RED, col: CREAM, hold: true }); } },
        // 18 · So the shares look safe.: Hank leans back in his armchair, eyes closed: SAFE?
        { set: "home", word: [10, "So"], trans: "dissolve", light: HOME, coc: 5, cam: CAM.fit([-0.6, 1.1, -1.5], { w: 2.4, a0: -10, a1: -4, elev: 4, push: 0.06 }), act: (S, u, f) => {
          cert(false); S.actor("hank", { x: -1.0, y: 0.1, z: -1.55, expr: "smile_closed", mode: "sit", look: 0.2 });
          S.pop("label", wSafe - 4, 30, { x: -0.6, y: 1.95, z: -1.2, w: 0.7, h: 0.26, text: "SAFE?", bg: GOLD, col: INK, hold: true }); } },
        // 19 · June nineteen seventy.: flash — the yard under storm clouds: JUNE 1970
        { set: "yard", word: [11, "June"], trans: "flash", light: STORM, coc: 3, cam: CAM.fit([0.25, 1.5, 0], { w: 5.4, a0: -10, a1: -4, elev: 8, push: 0.04 }), act: (S, u, f) => {
          H.bk.visible = false; H.stamp.visible = false;
          S.pop("label", W(11, "nineteen") - 2, 50, { x: -1.6, y: 3.0, z: 0.4, w: 1.2, h: 0.34, text: "JUNE 1970", bg: CREAM, col: INK, hold: true, w: 1.8, h: 0.5, x: 0.25, y: 3.1 }); } },
        // 20 · Penn Central files for bankruptcy.: a giant rubber stamp slams onto the train: BANKRUPT
        { set: "yard", word: [11, "files"], lead: 4, trans: "smash", light: STORM, coc: 4, cam: CAM.fit([0.25, 1.6, 0.5], { w: 3.4, a0: 6, a1: 2, elev: 6, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, wBank - 10, wBank); H.stamp.position.y = f < wBank ? 6 - 4.6 * k * k : 1.4 + Math.min(3, (f - wBank - 8) * 0.25) * (f > wBank + 8 ? 1 : 0);
          H.bk.visible = f >= wBank; S.kick(wBank, 0.32); S.pop("impact", wBank, 30, { x: 0.25, y: 2.6, z: 0.8, w: 1.4, h: 0.6, text: "STAMP!", sfx: "kick" }); } },
        // 21 · America's biggest bankruptcy yet.: whip to the living room — Hank reads the paper, shocked: BIGGEST EVER
        { set: "home", word: [12, "America's"], trans: "whip", dir: 1, light: HOME, coc: 5, cam: CAM.fit([0.1, 1.45, -1.2], { w: 2.0, a0: 8, a1: 2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          cert(false); S.actor("hank", { x: 0.1, z: -1.0, expr: "shock", prop: "paper", look: 0 });
          S.pop("label", W(12, "biggest") - 2, 44, { x: 0.1, y: 2.25, z: -0.8, w: 1.3, h: 0.3, text: "BIGGEST YET", bg: RED, col: CREAM, hold: true }); } },
        // 22 · Your shares are nearly wiped out.: insert on the certificate on the side table — it greys out with a puff
        { set: "home", word: [13, "Your"], light: HOME, coc: 10, steady: true, cam: CAM.still([0.6, 2.0, -0.2], [0.6, 0.62, -1.4], 40), act: (S, u, f) => {
          cert(f > wWiped + 2); S.pop("puff", wWiped, 26, { x: 0.6, y: 0.75, z: -1.3, w: 0.7, h: 0.5 });
          S.pop("label", wWiped + 4, 40, { x: 0.6, y: 0.95, z: -1.25, w: 0.5, h: 0.13, text: "NEARLY ZERO", bg: INK, col: CREAM, hold: true }); } },
        // 23 · Two weak railroads didn't make one strong one.: whip to the pond at sunset — the tied boats sink, the rowers wave
        { set: "pond", word: [14, "Two"], trans: "whip", dir: -1, light: POND2, coc: 3, cam: CAM.fit([0, 0.6, -1.6], { w: 3.2, a0: -6, a1: 0, elev: 16, push: 0.05 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, S.a, wThey14)); H.boats.position.y = -0.38 * k; H.boats.rotation.z = 0.08 * k; leak(H.b1, f, 1); leak(H.b2, f, 1);
          S.actor("redcap", { x: -0.4, y: 0.25 - 0.38 * k, z: -1.05, expr: "shock", prop: "wave", wave: (f * 0.15) % 1, look: 0.3, scale: 0.85 }); S.actor("greencap", { x: 0.4, y: 0.25 - 0.38 * k, z: -2.15, expr: "pained", look: -0.3, scale: 0.85 });
          S.pop("sweat", wStrong, 26, { x: 0.6, y: 1.4 - 0.38 * k, z: -2.0, w: 0.14, h: 0.14 }); } },
        // 24 · They made one giant wreck.: smash to the stormy yard — the locomotives buckle and leap off the rails on "wreck.": CRASH!
        { set: "yard", word: [14, "They"], trans: "smash", light: STORM, coc: 3, cam: CAM.fit([0.25, 1.4, 0], { w: 4.6, a0: 8, a1: -2, elev: 8, push: 0.06 }), act: (S, u, f) => {
          H.pc.visible = false; H.stamp.visible = false; H.bk.visible = true;
          const k = E.prog(f, wThey14, wWreck), j = E.ss(E.prog(f, wWreck, wWreck + 10));
          H.red.position.x = -1.5 - 0.6 * (1 - k) + 0.4 * k; H.green.position.x = 2.0 + 0.6 * (1 - k) - 0.4 * k; H.bk.position.x = 0.25;
          H.red.rotation.z = 0.5 * j; H.red.position.y = 0.7 * j; H.green.rotation.z = -0.5 * j; H.green.position.y = 0.7 * j; H.red.rotation.x = 0.25 * j; H.green.rotation.x = -0.2 * j;
          S.kick(wWreck + 1, 0.4); S.pop("impact", wWreck + 1, 34, { x: 0.25, y: 3.0, z: 0.6, w: 1.6, h: 0.7, text: "CRASH!", sfx: "kick" });
          S.pop("smoke", wWreck + 2, 40, { x: 0.25, y: 2.0, z: 0.4, w: 2.2, h: 1.4 }); S.pop("sparks", wWreck + 1, 24, { x: 0.25, y: 1.6, z: 0.6, w: 1.6, h: 0.8 }); } },
        // 25 · Would you have kept your shares? Yes or no.: calm end shot in the living room — Hank faces camera and points up at the card
        { set: "home", word: [15, "Would"], light: HOME, steady: true, cam: CAM.fit([0.1, 0.95, -1.0], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          cert(true); S.actor("hank", { x: 0.1, z: -1.0, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
