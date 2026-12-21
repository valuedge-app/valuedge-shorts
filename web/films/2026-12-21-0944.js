// "Right About Radio" — RCA, the hot technology stock of the 1920s. It rose about 200-fold in the decade, sold for over 70 times earnings,
// had never paid a dividend on its common stock, peaked at 114.75 (after a 5-for-1 split) in September 1929 and touched about 2.50 in 1932 (-98%).
// Radio itself won: 40% of U.S. homes had a set in 1930, about 83% in 1940. The share price got back to its 1929 high only in the 1960s.
// The first common dividend, declared November 1937: 20 cents a share. Sources: Global Financial Data; TIME (15 Nov 1937); RCA annual reports 1929
// and 1937; NBER w3612; Bubbles and Crashes (Stanford UP); U.S. Census Bureau; APM Reports.
// Invented for illustration: Tune-In Tony ("you", a barber), the neighbours, the scalper, the band, every set, sign and ticket price. No logos.
// Worlds: a pink sky with a radio-set rocket (hook); Tony's checkerboard barber shop (1929 / 1937); a red-white radio mast that IS the share price;
// a terraced hill of five toy houses at night in 1940; a crimson theatre front with a ticket scalper (evening, then snow); an indigo bandstand.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", NAVY = "#22305a", MINT = "#8fcbb0", GREEN = "#2f8a4a";
  const WOOD = "planks:#9a5a2c";

  // sign texture whose text always fits
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 10; c.strokeRect(26, 26, 972, H0 - 52); } let z = H0 * 0.7; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 860 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.53); const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };

  // cathedral radio: 0.8 wide, ~0.95 tall, origin at its base
  const radio = (B, x, y, z, s = 1, inG) => { const g = B.grp(x, y, z, 0, s, inG);
    B.box(0.8, 0.5, 0.36, WOOD, 0, 0.04, 0, { in: g }); B.box(0.9, 0.06, 0.44, "#5a3218", 0, 0, 0, { in: g });
    const top = B.cyl(0.4, 0.4, 0.36, WOOD, 0, 0.36, 0, { in: g, rx: PI / 2, seg: 32 }); top.position.set(0, 0.54, 0);
    const gr = B.cyl(0.29, 0.29, 0.02, "#e8c888", 0, 0, 0, { in: g, rx: PI / 2, seg: 28 }); gr.position.set(0, 0.58, 0.19);
    for (const bx of [-0.16, 0, 0.16]) B.box(0.04, 0.5 - Math.abs(bx) * 0.7, 0.03, "#6a3a1c", bx, 0.34 + Math.abs(bx) * 0.35, 0.2, { in: g });
    const dial = B.dyn(B.box(0.26, 0.1, 0.03, new B.THREE.MeshBasicMaterial({ color: "#ffd86a", fog: false }), 0, 0.17, 0.18, { in: g, cast: false }));
    for (const kx of [-0.25, 0.25]) { const k = B.cyl(0.055, 0.055, 0.05, "#3a2214", 0, 0, 0, { in: g, rx: PI / 2, seg: 14 }); k.position.set(kx, 0.21, 0.2); }
    return Object.assign(B.dyn(g), { dial }); };

  return {
    cast: {
      tony: { jacket: "#f6f4ee", pants: "#2f3a5a", boots: "#2a1a14", hat: "hair", hair: "#2a1a18", moustache: "#2a1a18", skin: "#f0c096", buttons: RED },
      old: { jacket: "#f6f4ee", pants: "#2f3a5a", boots: "#2a1a14", hat: "hair", hair: "#d8d8dc", moustache: "#d8d8dc", skin: "#f0c096", buttons: RED },
      stout: { jacket: "#7a5a2a", pants: "#4a3a2a", boots: "#2a1a14", hat: "bowler", skin: "#f2c8a8", moustache: "#8a4a2a", build: "stout" },
      lady: { jacket: "#d85a8a", dress: "#d85a8a", pants: "#3a2a3a", boots: "#5a2a3a", hat: "bonnet", skin: "#f6d0b0" },
      kid: { jacket: "#3f8fe0", pants: "#5a4030", boots: "#2a1a14", hat: "cap", cap: "#6a5a4a", skin: "#c98a5c", build: "kid" },
      post: { jacket: "#3a5a9a", pants: "#2a3a6a", boots: "#1a1a20", hat: "cap", cap: "#2a3a6a", skin: "#a8704a", buttons: GOLD },
      scalp: { jacket: "#6a9a3a", pants: "#3a2a4a", boots: "#1a1418", hat: "bowler", skin: "#e8b890", moustache: "#1a1418", buttons: GOLD },
      singer: { jacket: "#e23a5a", dress: "#e23a5a", pants: "#2a1a2a", boots: "#e23a5a", hat: "hair", hair: "#3a1a14", skin: "#a8683e" },
      bass: { jacket: "#f4f4f0", pants: "#1a1a24", boots: "#0a0a10", hat: "hair", hair: "#1a1418", skin: "#8a5232", buttons: INK },
      drum: { jacket: "#f4f4f0", pants: "#1a1a24", boots: "#0a0a10", hat: "hair", hair: "#a8602a", skin: "#f4cca8", buttons: INK },
    },
    sets: {
      // the hook sky: a giant radio set flying like a rocket through clouds that stream past
      sky: (B) => {
        H.rk = B.dyn(B.grp(0, 0, 0, 0, 1)); H.rkR = radio(B, 0, 0, 0, 2.6, H.rk);
        for (const sx of [-1, 1]) { const fin = B.box(0.7, 0.9, 0.14, RED, sx * 1.25, 0.0, -0.1, { in: H.rk }); fin.rotation.z = sx * 0.5; }
        H.flame = B.dyn(B.grp(0, 0, 0, 0, 1, H.rk)); const fl = B.cone(0.6, 1.7, new B.THREE.MeshBasicMaterial({ color: "#ff9a2a" }), 0, 0, 0, { in: H.flame, cast: false }); fl.rotation.x = PI; fl.position.y = -0.85;
        const f2 = B.cone(0.34, 1.1, new B.THREE.MeshBasicMaterial({ color: "#ffe88a" }), 0, 0, 0, { in: H.flame, cast: false }); f2.rotation.x = PI; f2.position.set(0, -0.55, 0.3);
        H.cl = [...Array(12)].map((_, i) => { const g = B.prop.cloud3d({ x: (i % 2 ? 1 : -1) * (2.6 + (i * 1.7) % 4), y: 0, z: -4 - (i * 2.3) % 8, s: 0.6 + (i % 3) * 0.25, seed: i, col: i % 3 ? "#fff4f0" : "#ffdce4" }); return g; });
      },
      // Tony's barber shop: checkerboard floor, mint tiles, gilt mirrors, two red chairs, a striped pole, the radio on the marble counter
      shop: (B) => {
        B.set.room({ style: "kitchen", wall: "tiles:#c8ead8:#a4d4bc", floor: "tiles:#f4efe2:#2a2430", w: 8.6, d: 7, h: 3.8, trim: false, door: false });
        B.box(5.0, 0.9, 0.7, "panel:#7a2a2a", -0.9, 0, -3.1); B.box(5.2, 0.08, 0.85, "marble", -0.9, 0.9, -3.05);
        for (const mx of [-2.6, 0.8]) { B.plate(1.3, 1.5, "#a8d4ec", mx, 2.05, -3.45, { d: 0.04, edge: GOLD }); B.box(1.45, 0.08, 0.1, GOLD, mx, 2.8, -3.44); }
        for (let i = 0; i < 7; i++) B.prop.bottle({ x: -3.2 + i * 0.2, y: 0.98, z: -3.15, col: ["#3a8ad0", "#c84a5a", "#e8b83a", "#4a9a5a"][i % 4] });
        H.radio = radio(B, -0.9, 0.98, -3.0, 1.0);
        for (const cx of [-2.9, 1.5]) { const c = B.dyn(B.grp(cx, 0, -1.7, cx < 0 ? 0.35 : -0.35, 1)); if (cx > 0) H.chR = c; B.cyl(0.3, 0.36, 0.1, "metal:#b8bcc4", 0, 0, 0, { in: c, seg: 20 }); B.cyl(0.09, 0.09, 0.4, "metal:#b8bcc4", 0, 0.1, 0, { in: c });
          B.box(0.7, 0.16, 0.65, RED, 0, 0.5, 0, { in: c }); B.box(0.66, 0.85, 0.14, RED, 0, 0.66, -0.3, { in: c }); B.box(0.36, 0.2, 0.12, RED, 0, 1.52, -0.3, { in: c }); for (const sx of [-0.38, 0.38]) B.box(0.08, 0.28, 0.6, "metal:#c8ccd4", sx, 0.62, 0, { in: c }); }
        H.door = B.prop.door({ x: 3.0, z: -3.42, col: "planks:#3a6a8a", frame: "#f4efe2" });
        H.pole = B.dyn(B.grp(2.05, 1.5, -3.2, 0, 1)); B.cyl(0.13, 0.13, 1.0, "#f8f8f4", 0, 0, 0, { in: H.pole, seg: 18 }); for (let i = 0; i < 6; i++) { const r = B.cyl(0.136, 0.136, 0.07, i % 2 ? "#2f5fb5" : RED, 0, 0.1 + i * 0.15, 0, { in: H.pole, seg: 18 }); r.rotation.z = 0.35; }
        for (const y of [-0.08, 1.0]) B.ball(0.15, GOLD, 0, y, 0, { in: H.pole });
        B.plate(2.6, 0.5, fit(B, "TONY'S BARBER SHOP", RED, CREAM, 2.6, 0.5), -0.9, 3.3, -3.42, { d: 0.05, edge: GOLD });
        const cal = (t) => { const g = B.dyn(B.grp(-0.9, 2.5, -3.42, 0, 1)); B.plate(0.85, 0.72, B.textTex(t, "#fffaf0", INK, 512, 434), 0, 0, 0, { in: g, d: 0.03 }); B.box(0.87, 0.14, 0.05, RED, 0, 0.32, 0, { in: g }); return g; };
        H.c29 = cal("1929"); H.c37 = cal("1937");
        H.dimes = [0, 1].map((i) => { const g = B.dyn(B.grp(0.24 + i * 0.36, 1.0, -2.82, 0, 1)); B.cyl(0.15, 0.15, 0.035, "#8a98a8", 0, 0, 0, { in: g, seg: 26 }); B.cyl(0.115, 0.115, 0.008, "#c4d0dc", 0, 0.035, 0, { in: g, seg: 26 }); return g; });
        H.env = B.dyn(B.plate(0.5, 0.32, fit(B, "DIVIDEND", "#fff8e4", GREEN, 0.5, 0.32, 1), 0.42, 1.2, -3.2, { d: 0.02, rx: -0.2 }));
        B.lamp(-0.9, 3.1, -1.0, "#fff2d8", 1.3, 9); B.lamp(-0.9, 1.5, -2.2, "#ffd88a", 0.7, 3);
      },
      // the share price as a red-and-white radio mast in a meadow; telescoping sections; a dividend mailbox at its foot
      mast: (B) => {
        B.set.landscape({ kind: "meadow", seed: 12, clear: 9, count: 20, hills: true });
        for (const [x, z, s] of [[-7, -12, 3], [6.5, -14, 5], [0.5, -20, 8]]) B.facade({ style: "village", w: 5, x, z, seed: s, h: 3.4 });
        H.m = B.dyn(B.grp(0, 0, 0, 0, 1)); H.sec = [];
        for (let i = 0; i < 8; i++) { const g = B.dyn(B.grp(0, i * 1.5, 0, 0, 1, H.m)), w = 2.1 - i * 0.2, w2 = w - 0.12, c = i % 2 ? "#f4f2ea" : RED; H.sec.push(g);
          for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.box(0.11, 1.5, 0.11, c, (sx * w2) / 2, 0, (sz * w2) / 2, { in: g });
          for (const y of [0.05, 1.4]) { for (const sz of [-1, 1]) B.box(w, 0.09, 0.09, c, 0, y, (sz * w2) / 2, { in: g }); for (const sx of [-1, 1]) B.box(0.09, 0.09, w, c, (sx * w2) / 2, y, 0, { in: g }); }
          for (const q of [1, -1]) { const d = B.box(Math.hypot(w2, 1.35), 0.06, 0.06, c, 0, 0.72, w2 / 2, { in: g }); d.rotation.z = q * Math.atan2(1.35, w2); } }
        H.plat = B.dyn(B.grp(0, 12, 0, 0, 1, H.m)); B.box(1.5, 0.12, 1.2, "planks:#8a5a34", 0, 0, 0, { in: H.plat }); B.ball(0.12, "#ff4a4a", -0.68, 0.2, 0.5, { in: H.plat });
        B.cyl(0.03, 0.04, 2.6, "metal:#c8ccd4", 0, 0.1, -0.45, { in: H.plat }); B.ball(0.12, "#ff4a4a", 0, 2.75, -0.45, { in: H.plat });
        const mb = B.grp(1.9, 0, 3.2, -0.1, 1); B.box(0.1, 0.95, 0.1, "planks:#7a5232", 0, 0, 0, { in: mb }); B.box(0.62, 0.32, 0.5, "#4a78b8", 0, 0.95, 0, { in: mb }); const ar = B.cyl(0.31, 0.31, 0.5, "#4a78b8", 0, 0, 0, { in: mb, rx: PI / 2, seg: 24 }); ar.position.set(0, 1.27, 0);
        const hole = B.cyl(0.25, 0.25, 0.02, "#141420", 0, 0, 0, { in: mb, rx: PI / 2, seg: 24 }); hole.position.set(0, 1.27, 0.26); B.box(0.5, 0.26, 0.02, "#141420", 0, 1.0, 0.255, { in: mb });
        B.plate(0.95, 0.24, fit(B, "DIVIDENDS", CREAM, INK, 0.95, 0.24), 0, 0.72, 0.1, { in: mb, d: 0.03 });
        B.lamp(0, 8, 7, "#fff2d8", 0.7, 26);
      },
      // five toy houses on a terraced hill, 1940, night: windows that light up one by one
      hill: (B) => {
        B.ground("grass", 300, 300); H.win = []; H.top = [];
        for (let t = 1; t <= 2; t++) B.box(26, t * 2.9, 6, "grass", 0, 0, -6.2 * t - 0.4);
        B.box(26, 2.2, 0.3, "brick:#8a7a6a", 0, 0.05, -3.5); B.box(26, 2.2, 0.3, "brick:#8a7a6a", 0, 2.95, -9.7);
        const P0 = [[-2.2, 0, 0, "#e8c890", "#a8483a"], [2.2, 0, 0, "#9ac4d8", "#4a5a7a"], [0, 2.9, -6.4, "#e8a0a0", "#6a3a4a"], [-2.6, 5.8, -12.6, "#b8d49a", "#5a4a3a"], [2.6, 5.8, -12.6, "#c8b0dc", "#4a4a5a"]];
        P0.forEach(([x, y, z, c, rc], i) => { const g = B.grp(x, y, z, 0, i > 2 ? 1.25 : i > 1 ? 1.12 : 1); B.box(3.2, 2.2, 2.4, "siding:" + c, 0, 0, -1.2, { in: g });
          for (const sd of [-1, 1]) { const r = B.box(2.2, 0.14, 2.8, "shingles:" + rc, 0, 0, -1.2, { in: g }); r.position.set(sd * 0.86, 2.72, -1.2); r.rotation.z = -sd * 0.62; }
          const gb = new B.THREE.Mesh(new B.THREE.ExtrudeGeometry(new B.THREE.Shape([new B.THREE.Vector2(-1.55, 0), new B.THREE.Vector2(1.55, 0), new B.THREE.Vector2(0, 1.12)]), { depth: 2.3, bevelEnabled: false }), B.mat("siding:" + c)); gb.position.set(0, 2.18, -2.35); g.add(gb);
          B.box(0.7, 1.35, 0.06, "planks:#5a3422", 0, 0, 0.02, { in: g }); B.cyl(0.02, 0.02, 1.4, "#c8c8d0", 0.7, 3.0, -1.2, { in: g }); B.box(0.6, 0.03, 0.03, "#c8c8d0", 0.7, 4.2, -1.2, { in: g });
          const lit = B.dyn(B.grp(0, 0, 0, 0, 1, g)), dark = B.grp(0, 0, 0, 0, 1, g); for (const sx of [-1, 1]) { B.box(0.72, 0.8, 0.05, "#1a2238", sx * 0.98, 0.75, 0.01, { in: dark });
            B.box(0.72, 0.8, 0.06, new B.THREE.MeshBasicMaterial({ color: "#ffd870", fog: false }), sx * 0.98, 0.75, 0.03, { in: lit, cast: false }); for (const q of [0, 1]) B.box(q ? 0.72 : 0.05, q ? 0.05 : 0.8, 0.03, "#5a3422", sx * 0.98, q ? 1.12 : 0.75, 0.07, { in: g }); }
          H.win.push(lit); H.top.push([x, y + (i > 2 ? 5.4 : i > 1 ? 4.9 : 4.4), z + 0.4]); });
        H.lawnR = radio(B, 0.0, 0.5, 3.0, 1.1); B.prop.crate({ x: 0, z: 3.0, size: 0.5 });
        for (const x of [-5.2, 5.2]) B.prop.tree({ x, z: 0.5, kind: "pine", s: 0.9 }); B.prop.lampPost({ x: -4.2, z: 3.2, light: true });
        B.lamp(0, 3.4, 5, "#ffe0a8", 1.2, 14); B.lamp(0, 8, -4, "#ffd8a0", 0.9, 18); B.lamp(0, 11, -9, "#ffd8a0", 0.8, 16);
      },
      // a crimson theatre front with a bulb marquee; the scalper's corner
      thea: (B) => {
        B.ground("cobble", 200, 200); B.box(9, 9.5, 5, "plaster:#a83248", 0, 0, -4.6); B.facade({ style: "brick", w: 6, x: -7.7, z: -2.2, seed: 5, lit: true, sign: "CAFE" }); B.facade({ style: "brick", w: 6, x: 7.7, z: -2.2, seed: 8, lit: true, sign: "HATS" });
        for (const sx of [-3.9, -1.6, 1.6, 3.9]) B.box(0.4, 9.0, 0.25, "#e8c878", sx, 0, -2.05); B.box(9.4, 0.5, 5.4, "#e8c878", 0, 9.5, -4.6);
        H.doors = [-0.62, 0.62].map((x) => B.dyn(B.box(1.2, 2.5, 0.08, "planks:#5a1e2a", x, 0, -2.06))); for (const x of [-0.15, 0.15]) B.ball(0.06, GOLD, x, 1.2, -1.98);
        [["THE FUTURE", 3.3], ["SOLD OUT", 2.4]].forEach(([t, w], i) => { H["mt" + i] = B.dyn(B.plate(w - 0.1, 0.72, fit(B, t, i ? RED : "#fff6dc", i ? CREAM : INK, w - 0.1, 0.72), 0, 4.175 + i * 1.05, -0.5, { d: 0.02 })); });
        B.box(5.4, 0.35, 1.8, "#7a1e34", 0, 3.35, -1.3); H.mq = [["", 0], ["SOLD OUT", 1]].map(([t, i]) => B.dyn(B.prop.bulbSign({ x: 0, y: 3.75 + i * 1.05, z: -0.6, w: i ? 2.4 : 3.3, h: 0.85, text: "", bg: i ? RED : "#fff6dc", fg: i ? CREAM : INK })));
        H.closed = B.dyn(B.plate(1.5, 0.62, fit(B, "OPENS 1960s", CREAM, RED, 1.5, 0.62, 1), 0, 1.75, -1.95, { d: 0.04 })); H.closed.visible = false;
        H.ch = B.dyn(B.grp(0.0, 0, 0.0, 0, 1)); B.box(0.6, 0.06, 0.5, "stripes:#d08a2a:#f4efe2", 0, 0.46, 0, { in: H.ch }); B.box(0.6, 0.6, 0.05, "stripes:#d08a2a:#f4efe2", 0, 0.5, -0.24, { in: H.ch }); for (const sx of [-0.27, 0.27]) for (const sz of [-0.2, 0.2]) B.box(0.05, 0.46, 0.05, "#7a5232", sx, 0, sz, { in: H.ch }); H.ch.visible = false;
        for (const sx of [-3.3, 3.3]) B.prop.lampPost({ x: sx, z: 0.6, light: true, intensity: 5 });
        H.tick = B.dyn(B.grp(0, -8, 0, 0, 1)); B.box(1.5, 0.74, 0.03, "#ffe9a8", 0, -0.37, 0, { in: H.tick }); B.plate(1.36, 0.6, fit(B, "ADMIT ONE", "#ffe9a8", RED, 1.36, 0.6, 1), 0, 0.0, 0.02, { in: H.tick, d: 0.01 });
        B.lamp(0, 3.0, 0.6, "#ffe2a8", 1.3, 9);
      },
      // indigo bandstand: gold half-ring shell, steps, footlights, big microphone, drum and bass; the front-row seats face it
      band: (B) => {
        B.set.stage({ floor: "#5a3a8a", back: "#33287a", r: 16 }); B.cyl(4.2, 4.4, 0.5, "#e8c060", 0, 0, -3, { seg: 40 }); B.cyl(4.0, 4.0, 0.06, "floor:#c8843a", 0, 0.5, -3, { seg: 40 });
        for (let i = 0; i < 4; i++) { const t = new B.THREE.Mesh(new B.THREE.TorusGeometry(4.0 - i * 0.55, 0.24, 10, 40, PI), B.mat(i % 2 ? "#ff8a5a" : GOLD)); t.position.set(0, 0.5, -3.6 - i * 0.6); B.G.add(t); }
        for (let i = 0; i < 9; i++) B.ball(0.1, new B.THREE.MeshBasicMaterial({ color: "#fff2b0" }), -2.8 + i * 0.7, 0.6, -0.05 - Math.abs(i - 4) * 0.13 , { cast: false });
        B.cyl(0.03, 0.03, 1.25, "metal:#c8ccd4", 0.28, 0.56, -1.4); B.box(0.2, 0.28, 0.12, "metal:#e8ecf4", 0.28, 1.78, -1.4); // microphone
        H.bs = B.dyn(B.grp(-1.75, 0.56, -2.2, 0, 1)); B.ball(0.42, "#a85a24", 0, 0.45, 0, { in: H.bs, sz: 0.4 }); B.ball(0.32, "#a85a24", 0, 1.0, 0, { in: H.bs, sz: 0.4 }); B.box(0.09, 1.1, 0.07, "#4a2814", 0, 1.1, 0.05, { in: H.bs });
        H.dr = B.dyn(B.grp(1.7, 0.56, -2.0, 0, 1)); const d = B.cyl(0.5, 0.5, 0.4, RED, 0, 0, 0, { in: H.dr, rx: PI / 2, seg: 28 }); d.position.set(0, 0.5, 0); const d2 = B.cyl(0.45, 0.45, 0.02, "#fbf6e8", 0, 0, 0, { in: H.dr, rx: PI / 2, seg: 28 }); d2.position.set(0, 0.5, 0.21); B.cyl(0.36, 0.36, 0.03, GOLD, 0.62, 1.15, 0, { in: H.dr, seg: 24 }); B.cyl(0.02, 0.02, 1.15, "#c8c8d0", 0.62, 0, 0, { in: H.dr });
        for (const x of [-1.6, -0.55, 0.5, 1.55]) { B.box(0.8, 0.5, 0.6, "#a82a44", x, 0, 3.4); B.box(0.8, 0.9, 0.16, "#a82a44", x, 0.3, 3.12); }
        B.lamp(0, 4.5, 0.5, "#fff0c8", 1.4, 12); B.lamp(0, 2.6, 5.5, "#c8b8ff", 1.0, 7);
      },
    },
    shots: (() => {
      const LIFT = K.light("dream", { skyTop: "#e86a9a", skyHor: "#ffd0a0", fog: "#ffc8b0", hemi: 1.45 });
      const FALL = K.light("storm", { skyTop: "#3a3a5a", skyHor: "#8a7a9a", fog: "#7a7090", hemi: 1.3 });
      const SHOP = K.light("interior", { hemi: 1.4, tint: [1.02, 1, 0.97] });
      const EVE = K.light("lamp", { hemi: 1.35, tint: [0.98, 0.98, 1.0] });
      const SUN = K.light("spring", { hemi: 1.45 });
      const STORM = K.light("storm", { hemi: 1.35 });
      const NIGHT = K.light("night", { hemi: 1.45 });
      const THEA = K.light("dusk", { hemi: 1.35 });
      const COLD = K.light("night", { hemi: 1.6, skyTop: "#2a3a62", skyHor: "#6a80a8", fog: "#5a7098" });
      const BAND = K.backdrop("#33287a", { hemi: 1.35 });

      const wLost = W(0, "They"), w98 = W(0, "ninety-eight"), wPct = W(0, "percent.");
      // rise = accumulated cloud travel
      const sky = (f) => { const v = f < w98 ? f * 0.3 : w98 * 0.3 - (f - w98) * 0.55; H.cl.forEach((c, i) => { const y = i * 1.5 - v; c.position.y = ((y % 18) + 18) % 18 - 7; }); };
      const titled = (S, cam, text) => { const c = cam, dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 70)); return { p: [1.6 - 1.4 * k, -0.6 + 2.6 * k, 6.4 + 3.6 * k], t: [0, 3.0 - 0.3 * k, 0], fov: 44 }; };

      const shop = (o = {}) => { H.c29.visible = !o.y37; H.c37.visible = !!o.y37; H.dimes.forEach((d) => (d.visible = !!o.dimes)); H.env.visible = !!o.env; H.pole.rotation.y = (o.f ?? 0) * 0.08; H.radio.dial.visible = o.on !== false; H.door.leaf.rotation.y = o.door ?? 0; };
      const buzz = (f) => { H.radio.scale.set(1 + 0.03 * Math.sin(f * 1.3), 1 + 0.05 * Math.sin(f * 1.3 + 1.6), 1); };
      // mast: k = 0 (stub) .. 1 (full); returns the platform height
      const mastH = (k) => 1.5 + 10.5 * k - 1.25 * (1 - k);
      const mast = (k, sway = 0) => { H.m.position.y = -1.25 * (1 - k); H.sec.forEach((s, i) => (s.position.y = i * 1.5 * k)); H.plat.position.y = 1.5 + 10.5 * k; H.m.rotation.z = sway; return mastH(k); };
      const theater = (o = {}) => { H.closed.visible = !!o.wait; H.ch.visible = !!o.wait; H.mq[1].visible = H.mt1.visible = !o.wait; };

      const tUp = W(3, "up"), tFold = W(3, "hundredfold."), tTop = W(4, "top."), tCrash = W(5, "crash."), tA = W(5, "A"), tThree = W(5, "three."), tLess = W(5, "less");
      const growK = (f) => 0.12 + 0.88 * E.ss(E.prog(f, tUp - 4, tFold + 8));
      const fallK = (f) => 1 - E.easeIn(E.prog(f, tA, tLess + 4) ** 0.75);
      const backK = (f) => 0.04 + 0.96 * E.ss(E.prog(f, W(10, "Your"), W(10, "nineteen") + 10));
      const price = (f) => { const p = 114 - 111.5 * (1 - fallK(f)); return "$" + Math.max(3, Math.round(p / 6) * 6); };
      const tCents = W(12, "cents.");

      return [
        // 0 · Investors were right about radio.: a radio-set rocket blasts up through pink clouds, Tony surfing on top
        { set: "sky", f: 0, light: LIFT, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { sky(f); H.rk.rotation.z = 0.05 * Math.sin(f * 0.2); H.flame.scale.set(1, 1 + 0.25 * Math.sin(f * 1.7), 1);
          S.sfx("whoosh", 1); S.kick(3, 0.06); S.actor("tony", { x: 0, y: 2.42, z: 0.1, expr: "laugh", prop: "up" }); S.pop("sparks", 2, 20, { x: 0, y: -1.2, z: 0.5, w: 2, h: 1.4 });
          for (let i = 0; i < 3; i++) S.pop("smoke", 6 + i * 16, 30, { x: (i - 1) * 0.5, y: -1.6, z: 0.4, w: 1.6, h: 1.1, sfx: false }); titled(S, hookCam(f), "RIGHT TECH, WRONG PRICE"); } },
        // 1 · They still lost: the flame dies; close on Tony's face
        { set: "sky", word: [0, "They"], light: (u) => K.mixLight(LIFT, FALL, 0.5 * E.ss(u)), cam: CAM.fit([0, 3.75, 0.1], { w: 2.3, a0: -12, a1: -4, elev: -4, push: 0.12 }), act: (S, u, f) => { sky(f); H.flame.visible = (f >> 1) % 3 === 0; S.actor("tony", { x: 0, y: 2.42, z: 0.1, expr: "shock", prop: "fists" });
          S.pop("sweat", wLost + 6, 26, { x: 0.5, y: 4.3, z: 0.3, w: 0.35, h: 0.35 }); S.pop("smoke", wLost + 3, 24, { x: 0.8, y: 2.6, z: 0.6, w: 0.9, h: 0.6 }); } },
        // 2 · ninety-eight percent.: nose-dive, clouds stream up, -98%
        { set: "sky", word: [0, "ninety-eight"], trans: "smash", light: FALL, cam: CAM.fit([0, 2.2, 0], { w: 4.6, a0: 14, a1: 4, elev: 14, push: 0.06 }), act: (S, u, f) => { sky(f); H.flame.visible = false; const a = 0.35 + 0.25 * Math.sin(f * 0.3); H.rk.rotation.z = a; S.actor("tony", { x: -0.9, y: 2.7 + 0.12 * Math.sin(f * 0.6), z: 0.8, expr: "pained", prop: "up", tilt: 24 });
          S.pop("impact", wPct, 34, { x: 0.4, y: 4.7, z: 1.2, w: 2.6, h: 0.95, text: "-98%" }); S.kick(wPct, 0.12); S.pop("arrow", w98, 40, { x: 1.7, y: 1.6, z: 1.2, w: 0.7, h: 1.3, dir: "down" }); } },
        // 3 · It's nineteen twenty-nine.: whip into the barber shop
        { set: "shop", word: [1, "It's"], trans: "whip", dir: 1, light: SHOP, cam: CAM.move({ p: [2.0, 2.3, 3.6], t: [-0.5, 1.7, -3], fov: 46 }, { p: [0.9, 1.9, 2.4], t: [-0.7, 1.75, -3], fov: 46 }), act: (S, u, f) => { shop({ f }); S.actor("tony", { x: 0.1, z: -2.3, expr: "smile", prop: "hold", look: -0.4 }); S.pop("stars", W(1, "twenty-nine."), 22, { x: -0.9, y: 2.5, z: -3.2, w: 1.1, h: 0.9 }); } },
        // 4 · You're Tune-In Tony.
        { set: "shop", word: [1, "You're"], light: SHOP, coc: 9, cam: CAM.fit([0, 1.5, -2.2], { w: 1.75, a0: -10, a1: -2, elev: 1, push: 0.12 }), act: (S, u, f) => { shop({ f }); S.actor("tony", { x: 0, z: -2.2, expr: "grin", prop: "point", look: 0.1 }); S.pop("label", W(1, "Tune-In") - 2, 60, { x: 0, y: 2.28, z: -2.0, w: 1.3, h: 0.24, text: "YOU: TUNE-IN TONY", bg: RED, col: CREAM, hold: true }); } },
        // 5 · A wooden box starts talking,
        { set: "shop", word: [2, "A"], light: SHOP, steady: true, coc: 10, cam: CAM.fit([-0.85, 1.6, -3.0], { w: 1.45, a0: 16, a1: 2, elev: 4, push: 0.12 }), act: (S, u, f) => { const on = f >= W(2, "starts"); shop({ f, on }); if (on) { buzz(f); }
          S.say("Hello, America!", W(2, "talking,") - 4, 40, { x: -0.8, y: 2.35, z: -2.5, w: 1.1, h: 0.42 }); S.pop("zap", W(2, "starts"), 16, { x: -1.35, y: 1.9, z: -2.7, w: 0.35, h: 0.35 }); } },
        // 6 · and the whole street: the door flies open, neighbours pour in
        { set: "shop", word: [2, "and"], light: SHOP, cam: CAM.fit([1.55, 1.4, -2.2], { w: 3.3, a0: 12, a1: 4, elev: 5, push: 0.06 }), act: (S, u, f) => { const s = S.a, k = E.prog(f, s, s + 34); shop({ f, door: -1.5 * E.back(E.prog(f, s, s + 8)) }); S.kick(s + 5, 0.05); S.sfx("thunk", s + 4); H.chR.visible = false; H.pole.visible = false;
          S.actor("kid", { x: E.lerp(2.9, 0.6, k), z: -1.5, expr: "laugh", mode: "march", side: true, flip: true, phase: f * 0.08 }); S.actor("lady", { x: E.lerp(3.0, 1.5, k), z: -2.1, expr: "grin", prop: "up" }); S.actor("stout", { x: E.lerp(3.1, 2.45, k), z: -1.7, expr: "laugh", prop: "point" }); } },
        // 7 · squeezes in.: everyone jammed round the radio
        { set: "shop", word: [2, "squeezes"], lead: 3, light: SHOP, cam: CAM.fit([-0.85, 1.45, -2.4], { w: 2.95, a0: 6, a1: -4, elev: 3, push: 0.1 }), act: (S, u, f) => { shop({ f }); buzz(f); const q = 1 - 0.18 * E.back(E.prog(f, S.a, W(2, "in.") + 2)), j = 0.03 * Math.sin(f * 0.9);
          S.actor("stout", { x: -0.9 - 1.2 * q - j, z: -2.5, expr: "grin", look: 0.6, tilt: 5 }); S.actor("lady", { x: -0.9 + 1.25 * q + j, z: -2.5, expr: "laugh", look: -0.6, tilt: -5 }); S.actor("kid", { x: -1.25, z: -1.95, y: -0.12, expr: "laugh", look: 0.2 }); S.actor("tony", { x: -0.38 + j, z: -2.1, y: -0.4, expr: "pained", tilt: -6, look: -0.3 });
          S.pop("heart", W(2, "in."), 22, { x: -0.9, y: 2.45, z: -2.2, w: 0.4, h: 0.4, rise: 0.3 }); } },
        // 8 · Radio's hottest stock, RCA,: the mast
        { set: "mast", word: [3, "Radio's"], trans: "whip", dir: -1, light: SUN, cam: CAM.fit([0, 1.9, 1.0], { w: 3.4, a0: -24, a1: -12, elev: 3, push: 0.08 }), act: (S, u, f) => { const y = mast(0.12); S.actor("tony", { x: -0.95, z: 1.8, expr: "grin", look: 0.4, prop: "point" });
          S.fx("ring", { x: 0, y: y + 2.6, z: 0, w: 0.6 + (f % 20) * 0.08, h: 0.6 + (f % 20) * 0.08 }); S.pop("label", W(3, "RCA,") - 2, 60, { x: 0.35, y: 3.4, z: 1.6, w: 1.5, h: 0.5, text: "RCA", bg: NAVY, col: GOLD, hold: true }); S.pop("sparks", W(3, "hottest"), 18, { x: 0, y: 2.6, z: 1.0, w: 1.2, h: 1.0 }); } },
        // 9 · is up about two hundredfold.: the mast telescopes into the sky, the camera races up with it
        { set: "mast", word: [3, "is"], light: SUN, coc: 3, cam: (u, lf, f) => { const y = mastH(growK(f)); return { p: [2.6 - 1.2 * u, Math.max(1.0, y * 0.55), 11.5], t: [0, y * 0.72 + 0.6, 0], fov: 46 }; }, act: (S, u, f) => { const y = mast(growK(f), 0.012 * Math.sin(f * 0.5)); S.sfx("whoosh", tUp - 3);
          S.pop("arrow", tUp, 40, { x: 1.9, y: y * 0.75, z: 1, w: 0.9, h: 1.7, dir: "up" }); S.pop("word", W(3, "two"), 44, { x: -0.3, y: y * 0.82 + 1.4, z: 1.4, w: 2.8, h: 1.2, text: "x200", col: GOLD, hold: true }); S.kick(tFold, 0.06); } },
        // 10 · It's never paid a dividend.: the empty dividend mailbox
        { set: "mast", word: [4, "It's"], light: SUN, coc: 9, cam: CAM.fit([1.5, 1.35, 3.2], { w: 2.15, a0: -10, a1: 2, elev: 3, push: 0.1 }), act: (S, u, f) => { mast(1); S.actor("tony", { x: 1.0, z: 2.9, expr: f >= W(4, "dividend.") ? "whistle" : "neutral", look: 0.6, prop: f >= W(4, "dividend.") ? "shrug" : null });
          S.pop("puff", W(4, "never"), 24, { x: 1.95, y: 1.35, z: 3.7, w: 0.6, h: 0.5 }); S.pop("label", W(4, "dividend.") - 3, 40, { x: 1.55, y: 2.25, z: 3.5, w: 1.2, h: 0.26, text: "PAID SO FAR: $0", bg: RED, col: CREAM, hold: true }); } },
        // 11 · You buy the very top.: Tony at the summit
        { set: "mast", word: [4, "You"], light: SUN, coc: 4, cam: CAM.move({ p: [2.2, 11.2, 5.4], t: [0, 13.2, 0], fov: 46 }, { p: [-0.6, 13.8, 5.0], t: [0, 13.0, 0], fov: 46 }), act: (S, u, f) => { const y = mast(1, 0.01 * Math.sin(f * 0.3)); S.actor("tony", { x: 0, y: y + 0.12, z: 0.1, expr: "laugh", prop: "paper" });
          S.say("I'll take it!", W(4, "buy") - 2, 30, { x: 0.55, y: y + 2.55, z: 0.5, w: 1.15, h: 0.42, tail: "left" }); S.pop("label", W(4, "very"), 50, { x: 0, y: y - 0.25, z: 1.0, w: 1.2, h: 0.4, text: "$114", bg: GOLD, col: INK, hold: true }); S.pop("confetti", tTop, 24, { x: 0, y: y + 1.8, z: 0.6, w: 2.4, h: 1.4 }); } },
        // 12 · Then the crash.: storm, the mast whips from side to side
        { set: "mast", word: [5, "Then"], trans: "smash", light: STORM, coc: 4, cam: CAM.fit([0, 13.1, 0], { w: 2.8, a0: 10, a1: -6, elev: -6, push: 0.1 }), act: (S, u, f) => { const s = 0.035 * Math.sin(f * 0.55) * E.prog(f, S.a, S.a + 14), y = mast(1, s); S.actor("tony", { x: -s * y, y: y + 0.12, z: 0.1, expr: "shock", prop: "fists", tilt: -s * 260 });
          S.pop("zap", tCrash, 18, { x: 0.8, y: y + 2.1, z: 0.5, w: 0.8, h: 1.1 }); S.kick(tCrash, 0.14); S.pop("exclaim", S.a + 6, 22, { x: -0.8, y: y + 2.1, z: 0.5, w: 0.35, h: 0.55 }); } },
        // 13 · A hundred and fourteen dollars becomes: the mast telescopes into the ground, the camera falls with Tony
        { set: "mast", word: [5, "A"], light: STORM, coc: 3, cam: (u, lf, f) => { const y = mastH(fallK(f)); return { p: [1.7, y + 2.6 - 0.8 * u, 6.2], t: [0, y + 1.1, 0], fov: 46 }; }, act: (S, u, f) => { const y = mast(fallK(f), 0.01 * Math.sin(f)); const air = 0.35 * E.prog(f, S.a, S.a + 14); S.actor("tony", { x: 0, y: y + 0.12 + air, z: 0.1, expr: "shock", prop: "up", tilt: 6 * Math.sin(f * 0.7) });
          S.fx("label", { x: 0, y: y - 0.15, z: 1.0, w: 1.25, h: 0.42, text: price(f), bg: RED, col: CREAM }); S.fx("speed", { x: -1.0, y: y + 1.2, z: 0.6, w: 0.6, h: 1.4, rot: PI / 2 }); S.sfx("whoosh", tA + 6); } },
        // 14 · less than three.: thud
        { set: "mast", word: [5, "less"], lead: 3, light: STORM, cam: CAM.fit([0, 1.25, 0.6], { w: 2.9, a0: -10, a1: -4, elev: 5, push: 0.08 }), act: (S, u, f) => { const hit = tThree, y = mast(0); const d = f >= hit; S.actor("tony", { x: 0, y: d ? y : y + 1.4 * (1 - E.easeIn(E.prog(f, S.a, hit))), z: 0.9, expr: d ? "dazed" : "pained", prop: d ? null : "up", mode: d ? "sit" : "stand" });
          S.kick(hit, 0.18); S.pop("impact", hit, 26, { x: 0.75, y: 1.15, z: 1.5, w: 1.0, h: 0.5, text: "THUD!" }); S.pop("label", hit, 40, { x: 0, y: 2.55, z: 1.2, w: 1.7, h: 0.42, text: "UNDER $3", bg: RED, col: CREAM, hold: true }); S.pop("puff", hit, 20, { x: 0, y: 0.4, z: 1.4, w: 2.4, h: 0.9 }); S.pop("stars", hit + 6, 24, { x: 0, y: 1.75, z: 1.2, w: 0.8, h: 0.5, sfx: false }); } },
        // 15 · So was radio just a fad?
        { set: "shop", word: [6, "So"], trans: "dissolve", light: EVE, cam: CAM.fit([-0.4, 1.5, -2.6], { w: 2.2, a0: 14, a1: 4, elev: 3, push: 0.14 }), act: (S, u, f) => { shop({ f }); S.actor("tony", { x: -0.05, z: -2.3, expr: "stern", prop: "chin", look: -0.7 }); S.pop("question", W(6, "fad?") - 2, 30, { x: -0.95, y: 2.45, z: -2.6, w: 0.5, h: 0.65, hold: true }); S.pop("question", W(6, "radio"), 26, { x: 0.45, y: 2.45, z: -2.2, w: 0.3, h: 0.4, sfx: false }); } },
        // 16 · Nope. By nineteen forty,
        { set: "hill", word: [7, "Nope."], trans: "whip", dir: 1, light: NIGHT, coc: 3, cam: CAM.move({ p: [3.2, 2.4, 11], t: [0.3, 2.4, -3], fov: 46 }, { p: [1.2, 4.6, 16], t: [0, 4.4, -5], fov: 46 }), act: (S, u, f) => { const t0 = W(7, "nineteen"); H.win.forEach((w, i) => (w.visible = i < 2 && f >= t0)); S.pop("label", t0, 60, { x: 0, y: 5.6, z: 1.0, w: 3.0, h: 1.0, text: "1940", bg: CREAM, col: INK, hold: true }); } },
        // 17 · four in five homes had one.: windows pop on, radio waves ring out; the fifth stays dark
        { set: "hill", word: [7, "four"], lead: 3, light: NIGHT, coc: 2, cam: CAM.move({ p: [-1.6, 5.4, 18.5], t: [0, 5.0, -5], fov: 46 }, { p: [0.6, 5.6, 17.2], t: [0, 5.0, -5], fov: 46 }), act: (S, u, f) => { const t0 = S.a; H.win.forEach((w, i) => { const on = i < 4 && f >= t0 + i * 6; w.visible = on; if (i < 4) { S.sfx("pop", t0 + i * 6); if (on) { const r = ((f - t0 + i * 5) % 22) / 22, q = H.top[i]; S.fx("ring", { x: q[0], y: q[1] - 0.2, z: q[2], w: 1.6 + 3.4 * r, h: 1.6 + 3.4 * r }); } } });
          S.pop("label", W(7, "five"), 60, { x: 0, y: 10.6, z: 1, w: 5.0, h: 1.5, text: "4 IN 5 HOMES", bg: GOLD, col: INK, hold: true }); } },
        // 18 · You see, it's a scalped: push through to the theatre; the scalper
        { set: "thea", word: [8, "You"], trans: "zoom", light: THEA, cam: CAM.keys([[0, { p: [0.4, 1.7, 9.5], t: [0, 2.7, -1], fov: 46 }], [1, { p: [0.2, 1.6, 5.6], t: [0, 1.75, 0], fov: 46 }]]), act: (S, u, f) => { theater(); S.actor("scalp", { x: 0.75, z: 0.4, expr: "grin", prop: "hold", look: -0.5 }); S.actor("tony", { x: -0.75, z: 0.4, expr: "nervous", prop: "paper", look: 0.5 });
          S.say("Last one, pal!", W(8, "scalped") - 6, 26, { x: 0.65, y: 2.45, z: 0.7, w: 1.25, h: 0.42, tail: "right" }); } },
        // 19 · concert ticket.: insert on the ticket, price tag slams on
        { set: "thea", word: [8, "concert"], light: THEA, steady: true, coc: 11, cam: CAM.fit([0, 1.6, 1.6], { w: 2.1, a0: 8, a1: -4, elev: 0, push: 0.12 }), act: (S, u, f) => { theater(); H.tick.position.set(0, 1.55, 1.6); H.tick.rotation.z = 0.08 * Math.sin(f * 0.2); const h = W(8, "ticket."); S.pop("label", h - 14, 50, { x: -0.2, y: 2.2, z: 1.75, w: 0.95, h: 0.26, text: "PRICE: $2", bg: CREAM, col: INK, hold: true });
          S.pop("impact", h, 40, { x: 0.15, y: 0.95, z: 1.85, w: 1.4, h: 0.6, text: "$70!", hold: true }); S.kick(h, 0.06); } },
        // 20 · The band's brilliant.
        { set: "band", word: [8, "The"], trans: "dissolve", light: BAND, cam: CAM.fit([0, 1.9, -1.8], { w: 4.3, a0: -16, a1: 8, elev: 1, push: 0.1 }), act: (S, u, f) => { const b = Math.abs(Math.sin(f * 0.28)); H.bs.rotation.z = 0.08 * Math.sin(f * 0.28); H.dr.scale.set(1, 1 + 0.05 * b, 1);
          S.actor("bass", { x: -1.4, y: 0.56 + 0.05 * b, z: -2.6, expr: "smile_closed", tilt: 5 * Math.sin(f * 0.28), look: 0.3 }); S.actor("drum", { x: 1.6, y: 0.56 + 0.06 * b, z: -2.6, expr: "laugh", prop: "fists" }); S.actor("singer", { x: -0.12, y: 0.56 + 0.05 * b, z: -1.7, expr: "whistle", prop: "up", tilt: 5 * Math.sin(f * 0.28 + 1) });
          for (let i = 0; i < 2; i++) S.pop("stars", W(8, "band's") + i * 12, 22, { x: -1.0 + i * 2, y: 3.3, z: -1.0, w: 0.9, h: 0.8, sfx: i === 0 }); S.pop("confetti", W(8, "brilliant."), 24, { x: 0, y: 3.4, z: -0.8, w: 3.4, h: 2.0 }); } },
        // 21 · You still overpaid.: front row, reverse angle; Tony with empty pockets
        { set: "band", word: [8, "You", 1], light: BAND, coc: 9, cam: CAM.fit([-0.05, 1.35, 3.9], { w: 2.55, a0: 6, a1: 0, elev: 2, push: 0.06 }), act: (S, u, f) => { S.actor("tony", { x: 0, z: 3.95, expr: f >= W(8, "overpaid.") ? "pained" : "nervous", prop: "shrug" }); S.actor("lady", { x: -0.85, z: 3.5, expr: "laugh", look: 0.2 }); S.actor("stout", { x: 0.88, z: 3.5, expr: "laugh", look: -0.2 });
          for (let i = 0; i < 3; i++) S.pop("bill", W(8, "still") + i * 5, 26, { x: -0.4 + i * 0.4, y: 0.75, z: 4.4, w: 0.36, h: 0.24, rise: 0.35, spin: 1, sfx: i === 0 }); S.pop("label", W(8, "overpaid.") - 2, 40, { x: 0, y: 2.35, z: 4.3, w: 1.3, h: 0.3, text: "OVERPAID", bg: RED, col: CREAM, hold: true }); } },
        // 22 · The future came.: the 1940 lawn party round a radio
        { set: "hill", word: [9, "The"], trans: "whip", dir: -1, light: NIGHT, cam: CAM.fit([0, 1.5, 3.0], { w: 3.0, a0: -12, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => { H.win.forEach((w, i) => (w.visible = i < 4)); const b = Math.abs(Math.sin(f * 0.3)); H.lawnR.scale.set(1.1, 1.1 * (1 + 0.06 * b), 1.1); S.actor("lady", { x: -0.95, y: 0.12 * b, z: 3.1, expr: "laugh", prop: "up", tilt: 6 * Math.sin(f * 0.3) }); S.actor("post", { x: 0.95, y: 0.12 * (1 - b), z: 3.1, expr: "laugh", prop: "up", tilt: -6 * Math.sin(f * 0.3) });
          S.pop("confetti", W(9, "came."), 24, { x: 0, y: 2.7, z: 3.3, w: 2.8, h: 1.4 }); S.fx("ring", { x: 0, y: 1.15, z: 3.4, w: 0.8 + (f % 20) * 0.07, h: 0.8 + (f % 20) * 0.07 }); } },
        // 23 · You'd just paid for it decades early.: alone outside locked doors, in the snow, first in line
        { set: "thea", word: [9, "You'd"], trans: "dissolve", light: COLD, snow: 0.8, cam: CAM.fit([0, 1.45, -0.6], { w: 2.9, a0: 14, a1: 2, elev: 4, push: 0.14 }), act: (S, u, f) => { theater({ wait: true }); S.snow(0.8); S.actor("tony", { x: 0, z: 0.18, expr: "nervous", prop: "paper", mode: "sit", tilt: 1.5 * Math.sin(f * 1.4) });
          S.pop("label", W(9, "decades") - 2, 60, { x: 0, y: 2.55, z: 0.2, w: 1.75, h: 0.34, text: "FIRST IN LINE: 1929", bg: NAVY, col: GOLD, hold: true }); S.pop("zz", W(9, "early."), 20, { x: 0.65, y: 1.75, z: 0.5, w: 0.4, h: 0.4 }); } },
        // 24 · Your shares broke even: the mast slowly grows back under an older Tony
        { set: "mast", word: [10, "Your"], trans: "whip", dir: 1, light: (u) => K.mixLight(STORM, SUN, E.ss(u)), coc: 3, cam: (u, lf, f) => { const y = mastH(backK(f)); return { p: [2.0, y + 1.4, 7.2], t: [0, y + 0.9, 0], fov: 46 }; }, act: (S, u, f) => { const k = backK(f), y = mast(k); S.actor(k > 0.45 ? "old" : "tony", { key: "t", x: 0, y: y + 0.12, z: 0.1, expr: "neutral", prop: "chin" });
          S.fx("label", { x: 0, y: y - 0.2, z: 1.0, w: 1.2, h: 0.42, text: String(1932 + 3 * Math.round(((k - 0.04) / 0.96) * 11)), bg: CREAM, col: INK }); } },
        // 25 · nineteen sixties.: even at last, grey and unimpressed
        { set: "mast", word: [10, "nineteen"], light: K.light("golden", { hemi: 1.4 }), coc: 6, cam: CAM.fit([0, 13.3, 0.1], { w: 2.1, a0: -10, a1: 2, elev: 2, push: 0.1 }), act: (S, u, f) => { const y = mast(1); S.actor("old", { x: 0, y: y + 0.12, z: 0.1, expr: "stern", prop: "shrug" }); S.pop("label", W(10, "sixties."), 40, { x: 0, y: y + 2.3, z: 0.4, w: 1.55, h: 0.34, text: "1960s: EVEN", bg: GREEN, col: CREAM, hold: true }); } },
        // 26 · But in nineteen thirty-seven,: back to the shop, the postman with an envelope
        { set: "shop", word: [11, "But"], trans: "whip", dir: -1, light: SHOP, cam: CAM.fit([-0.45, 1.7, -2.4], { w: 3.0, a0: 6, a1: 0, elev: 3, push: 0.1 }), act: (S, u, f) => { shop({ f, y37: true }); S.actor("post", { x: 0.55, z: -2.2, expr: "smile", prop: "hold", look: -0.4 }); S.actor("tony", { x: -1.35, z: -2.2, expr: f >= W(11, "shareholders") ? "shock" : "neutral", look: 0.5 });
          S.pop("page", W(11, "thirty-seven,"), 60, { x: 0.05, y: 1.45, z: -1.9, w: 0.5, h: 0.6, hold: true }); S.pop("exclaim", W(11, "shareholders"), 20, { x: -1.35, y: 2.2, z: -2.0, w: 0.3, h: 0.45 }); } },
        // 27 · got their first dividend.: Tony ecstatic
        { set: "shop", word: [11, "got"], light: (u) => K.mixLight(SHOP, K.light("golden"), 0.5), coc: 9, cam: CAM.fit([-0.4, 1.5, -2.1], { w: 1.75, a0: -8, a1: 0, elev: -2, push: 0.18 }), act: (S, u, f) => { shop({ f, y37: true }); S.actor("tony", { x: -0.4, y: 0.1 * Math.abs(Math.sin(f * 0.3)), z: -2.1, expr: "laugh", prop: "paper" });
          S.say("I'm rich!", W(11, "first"), 34, { x: -0.15, y: 2.28, z: -1.8, w: 0.9, h: 0.4, tail: "left" }); S.pop("stars", W(11, "got"), 24, { x: -0.4, y: 2.0, z: -2.3, w: 1.5, h: 1.0 }); } },
        // 28 · Twenty cents.: two dimes clink onto the marble
        { set: "shop", word: [12, "Twenty"], trans: "smash", light: SHOP, steady: true, coc: 10, cam: CAM.fit([0.42, 1.16, -2.85], { w: 1.15, a0: 6, a1: 0, elev: 26, push: 0.1 }), act: (S, u, f) => { shop({ f, y37: true, dimes: true, env: true }); H.dimes.forEach((d, i) => { const t1 = i ? tCents : W(12, "Twenty") + 4, k = E.prog(f, t1 - 7, t1); d.position.y = 0.98 + 0.9 * (1 - E.easeIn(k)); d.rotation.x = 5 * (1 - k); S.sfx("ding", t1); S.kick(t1, i ? 0.05 : 0.02); });
          S.pop("impact", tCents, 26, { x: 0.42, y: 1.72, z: -2.75, w: 0.9, h: 0.4, text: "20¢", hold: true }); S.pop("sparks", tCents, 14, { x: 0.6, y: 1.1, z: -2.6, w: 0.5, h: 0.35, sfx: false }); } },
        // 29 · question shot: Tony in the lower half, pointing up
        { set: "shop", word: [13, "Would"], light: SHOP, steady: true, cam: CAM.fit([-0.4, 1.0, -1.6], { w: 2.9, a0: -5, a1: -2, elev: 2, push: 0.03, dy: 0.7 }), act: (S, u, f) => { shop({ f, y37: true }); H.c37.visible = false; S.actor("tony", { x: -0.4, z: -1.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
