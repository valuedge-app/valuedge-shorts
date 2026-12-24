// "The Bubble Expert Missed It" — Charles Mackay and the Railway Mania (Odlyzko 2011/2012; Tim Harford, FT 2023; Wikipedia).
// Mackay's 1841 bestseller (Memoirs of Extraordinary Popular Delusions) told of the South Sea Bubble, the Mississippi scheme and
// tulip mania and made him the authority on manias. As editor of the Glasgow Argus (c. Sept 1844 - mid 1847) he wrote in 1845 that
// those sounding the alarm of a railway crisis exaggerated the danger: "We think the alarmists are in error." Railway shares crashed at
// the end of 1845 and kept falling for about four years; investors lost about GBP 80 million. His revised 1852 edition mentions the
// Railway Mania only in one footnote.
// Invented for illustration: Tam ("you"), his barber, his dog, the crowds, the smell analogy, the bubble metaphor, every set and sign.
// Mackay (1814-1889, deceased) appears respectfully as a period cartoon figure; no words are put in his mouth except his printed
// 1845 line. No living person, no real masthead or logo.
// Worlds: a sunny 1841 London bookseller's street (frame-0 soap bubble); a Glasgow stone viaduct at golden hour with a steam train,
// a RAILWAY SHARES booth and a chalk price board (storm light for the crash); Tam's barber shop; the Argus editor's office by lamplight;
// a tenement parlour (smell analogy); a teal "book stage" with a giant open book and floating bubbles from the past (metaphor).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", PAPER = "#f2ede0", TEAL = "#1f4a5a", NAVY = "#2a2d3a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.7; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // a book page: a chapter title, grey text lines, an optional tiny footnote at the bottom
  const pageTex = (B, title, sub, foot, w, h) => { const cv = document.createElement("canvas"); cv.width = 768; cv.height = Math.round((768 * h) / w); const c = cv.getContext("2d"), Hh = cv.height;
    c.fillStyle = "#f6efdc"; c.fillRect(0, 0, 768, Hh); c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "bold 70px Georgia, serif"; c.fillText(title, 384, Hh * 0.12); c.font = "italic 40px Georgia, serif"; c.fillText(sub, 384, Hh * 0.2);
    c.fillStyle = "#9a948a"; for (let r = 0; r < 15; r++) c.fillRect(60, Hh * 0.28 + r * Hh * 0.04, 648 - ((r * 53) % 90), Hh * 0.016);
    if (foot) { c.fillStyle = INK; c.fillRect(60, Hh * 0.9, 200, 3); c.font = "26px Georgia, serif"; c.textAlign = "left"; c.fillText(foot, 60, Hh * 0.94); }
    return tex(B, cv); };
  // a soap bubble: see-through sphere with a white highlight
  const bubble = (B, r, x, y, z) => { const g = B.dyn(B.grp(x, y, z, 0, 1));
    const m = new B.THREE.MeshBasicMaterial({ color: "#d6f2ff", transparent: true, opacity: 0.26, depthWrite: false });
    g.add(new B.THREE.Mesh(new B.THREE.SphereGeometry(r, 36, 26), m));
    const rim = new B.THREE.Mesh(new B.THREE.TorusGeometry(r * 0.985, r * 0.025, 8, 48), new B.THREE.MeshBasicMaterial({ color: "#f4fbff", transparent: true, opacity: 0.55, depthWrite: false })); g.add(rim);
    B.ball(r * 0.12, "#ffffff", -r * 0.42, r * 0.48, r * 0.72, { in: g, cast: false }); B.ball(r * 0.05, "#ffffff", -r * 0.22, r * 0.62, r * 0.75, { in: g, cast: false }); return g; };
  // a little steam train facing +x: locomotive, tender, two carriages
  const train = (B, x, y, z, s, n = 2) => { const g = B.dyn(B.grp(x, y, z, 0, s));
    B.box(2.6, 0.25, 1.0, "#2a2d36", 0.1, 0.35, 0, { in: g }); B.cyl(0.45, 0.45, 2.0, "#2f6a4a", 0.35, 0.9 - 1.0, 0, { in: g, rz: PI / 2, seg: 20 });
    B.cyl(0.47, 0.47, 0.06, "#c9a44a", 0.9, 0.9 - 0.03, 0, { in: g, rz: PI / 2, seg: 20 }); B.cyl(0.12, 0.17, 0.6, "#1a1a1a", 1.05, 1.25, 0, { in: g }); B.ball(0.16, "#c9a44a", 0.35, 1.38, 0, { in: g });
    B.box(0.9, 1.35, 1.0, "#8a2a2a", -0.95, 0.55, 0, { in: g }); B.box(1.1, 0.1, 1.15, "#2a2d36", -0.95, 1.9, 0, { in: g }); B.box(0.12, 0.5, 1.06, "#2a2d36", 1.38, 0.35, 0, { in: g });
    for (const sz of [-0.53, 0.53]) { for (const [wx, r] of [[0.9, 0.3], [0.1, 0.42], [-0.8, 0.42]]) B.cyl(r, r, 0.12, RED, wx, r - 0.06, sz, { in: g, rx: PI / 2, seg: 18 }); }
    B.box(1.4, 0.8, 1.0, "#2a2d36", -2.2, 0.3, 0, { in: g }); B.box(1.3, 0.25, 0.9, "#1a1a1a", -2.2, 1.1, 0, { in: g });
    for (let c = 0; c < n; c++) { const cx = -3.9 - c * 2.3; B.box(2.1, 1.1, 1.05, c % 2 ? "#8a3a3a" : "#3a5a8a", cx, 0.35, 0, { in: g }); B.box(2.2, 0.08, 1.12, "#2a2d36", cx, 1.45, 0, { in: g });
      for (const wx of [-0.6, 0, 0.6]) for (const sz of [-0.53, 0.53]) B.box(0.4, 0.35, 0.02, "#f4e6b8", cx + wx, 0.85, sz, { in: g }); for (const wx of [-0.7, 0.7]) for (const sz of [-0.53, 0.53]) B.cyl(0.22, 0.22, 0.1, "#2a2d36", cx + wx, 0.16, sz, { in: g, rx: PI / 2, seg: 14 }); }
    return g; };
  // a cartoon terrier from balls, facing +z
  const dog = (B, x, z) => { const g = B.dyn(B.grp(x, 0, z, 0, 1)); B.ball(0.26, "#b8864a", 0, 0.38, -0.1, { in: g, sz: 1.35 });
    for (const [sx, sz] of [[-0.12, 0.12], [0.12, 0.12], [-0.12, -0.3], [0.12, -0.3]]) B.cyl(0.05, 0.05, 0.25, "#9a6a3a", sx, 0, sz, { in: g });
    const head = B.dyn(B.grp(0, 0.66, 0.24, 0, 1, g)); B.ball(0.2, "#b8864a", 0, 0, 0, { in: head }); B.ball(0.09, "#e8d8b8", 0, -0.05, 0.17, { in: head }); B.ball(0.04, INK, 0, -0.02, 0.26, { in: head });
    for (const sx of [-1, 1]) { B.ball(0.03, INK, sx * 0.08, 0.06, 0.17, { in: head }); B.ball(0.08, "#6a4a2a", sx * 0.16, 0.12, -0.02, { in: head, sy: 1.6, sz: 0.5 }); }
    B.plate(0.24, 0.16, fit(B, "SCRIP", CREAM, INK, 0.24, 0.16, 1), 0.12, -0.12, 0.2, { in: head, d: 0.01, ry: 0.5 });
    const tail = B.dyn(B.grp(0, 0.5, -0.45, 0, 1, g)); B.cyl(0.03, 0.04, 0.25, "#9a6a3a", 0, 0, 0, { in: tail }); H.dogHead = head; H.dogTail = tail; return g; };

  return {
    cast: {
      mackay: { jacket: NAVY, pants: "#3a3a44", boots: "#1a1a1a", hat: "tophat", skin: "#f5c9a0", buttons: GOLD },
      tam: { jacket: "#2f6a4a", pants: "#5a4a3a", boots: "#3a2418", hat: "cap", cap: "#5a4a3a", skin: "#f2c29a", moustache: "#a8502a", buttons: CREAM },
      barber: { jacket: "#f4f0e6", pants: "#2a2d36", boots: "#1a1a1a", hat: "hair", hair: "#2a1a14", skin: "#d8a47a", moustache: "#2a1a14", buttons: "#c0353a" },
      r1: { jacket: "#8a3a5a", pants: "#3a3d46", boots: "#2a1a14", hat: "bonnet", dress: "#c25a7a", skin: "#f0c8a4" },
      r2: { jacket: "#5a6aa8", pants: "#2a2d36", boots: "#1a1a20", hat: "bowler", skin: "#f5c9a0", moustache: "#8a6a4a", build: "stout" },
      r3: { jacket: "#c0803a", pants: "#4a3a2a", boots: "#2a1a14", hat: "tophat", skin: "#c8906a" },
      r4: { jacket: "#3a5a3a", pants: "#3a3d46", boots: "#3a2418", hat: "bonnet", dress: "#5a8fc2", skin: "#f5d0b0" },
      wig1: { jacket: "#c25a7a", pants: "#f4efe2", boots: "#1a1a1a", hat: "wig", skin: "#f5c9a0", buttons: GOLD },
      wig2: { jacket: "#5a8fc2", pants: "#f4efe2", boots: "#1a1a1a", hat: "tricorn", skin: "#e8b890", buttons: GOLD },
      wig3: { jacket: "#d9a441", pants: "#3a3a44", boots: "#1a1a1a", hat: "wig", skin: "#f0c8a4", build: "stout" },
    },
    sets: {
      // sunny 1841 London street: brick shops on cobbles, a bookseller's stall heaped with the new bestseller, a floating soap bubble
      london: (B) => {
        B.set.street({ style: ["brick", "shop"], ground: "cobble", length: 50, seed: 41, signs: ["BOOKSELLER", "TEA ROOM", "HATTER", "PRINTER", "BAKERY", "TAILOR"] });
        B.prop.table({ x: -2.6, z: -0.6, w: 1.8, d: 0.8, col: "#7a4a2c" });
        for (let i = 0; i < 5; i++) for (let k = 0; k < 3 + (i % 3); k++) B.box(0.28, 0.07, 0.36, ["#7a2a3a", "#2f4a7a", "#2f6a4a"][(i + k) % 3], -3.3 + i * 0.36, 0.78 + k * 0.07, -0.6 + ((k * 7) % 3) * 0.02, { ry: (k % 2) * 0.1 });
        B.plate(1.8, 0.42, fit(B, "POPULAR DELUSIONS · 1841", "#7a2a3a", GOLD, 1.8, 0.42), -2.6, 1.15, -0.95, { d: 0.03 });
        B.prop.lampPost({ x: 3.2, z: -3 }); B.prop.lampPost({ x: -3.6, z: -9 });
        H.lbub = bubble(B, 0.42, 0, 1.6, 0);
        for (let i = 0; i < 4; i++) B.prop.cloud3d({ x: -12 + i * 8, y: 15 + (i % 2) * 2, z: -40 - i * 4, seed: i + 3 });
      },
      // Glasgow stone viaduct at golden hour: a steam train on top, a RAILWAY SHARES booth and a chalk price board below
      viaduct: (B) => {
        B.set.landscape({ kind: "meadow", hills: true, clear: 12, count: 14, seed: 9 });
        for (let i = -7; i <= 7; i++) B.box(0.9, 4.0, 1.6, "brick:#9a7a5a", i * 3, 0, -9);
        B.box(46, 0.55, 2.0, "brick:#8a6a4a", 0, 4.0, -9); for (const sz of [-0.95, 0.95]) B.box(46, 0.3, 0.12, "brick:#7a5a3a", 0, 4.55, -9 + sz);
        for (const sz of [-0.45, 0.45]) B.box(46, 0.06, 0.08, "metal:#5a5e66", 0, 4.55, -9 + sz);
        H.train = train(B, 0, 4.55, -9, 1, 3);
        B.box(2.2, 2.4, 1.6, "planks:#8a5a34", 2.4, 0, -2.4); B.box(2.5, 0.12, 1.9, "#5a3a24", 2.4, 2.4, -2.3);
        B.plate(2.2, 0.42, fit(B, "RAILWAY SHARES", "#7a2a3a", GOLD, 2.2, 0.42), 2.4, 2.0, -1.58, { d: 0.04 }); B.box(1.2, 0.6, 0.06, "#f4e6b8", 2.4, 1.0, -1.58);
        H.board = B.prop.screen({ x: -2.4, y: 0, z: -2.6, w: 2.0, h: 1.4, y0: 1.0, stand: true, frame: "#5a3a24", bg: "#2f3a30", line: "#f4f0e6" });
        B.plate(2.0, 0.3, fit(B, "SHARE PRICES", "#5a3a24", CREAM, 2.0, 0.3), -2.4, 2.62, -2.55, { d: 0.03 });
        B.prop.sign({ text: "GLASGOW", x: -5.2, z: -3.5, w: 1.6, h: 0.36, post: true, bg: "#2f4a7a", fg: CREAM });
        H.scrips = B.dyn(B.grp(0, 0, 0, 0, 1)); for (let i = 0; i < 14; i++) B.plate(0.3, 0.2, "#f4ead0", -1.2 + ((i * 37) % 25) * 0.1, 0.02, -0.6 + ((i * 17) % 11) * 0.12, { in: H.scrips, d: 0.01, rx: -PI / 2, ry: i });
        H.vbub = bubble(B, 4.2, -1.5, 4.9, -9.2);
        for (let i = 0; i < 4; i++) B.prop.cloud3d({ x: -18 + i * 11, y: 16 + (i % 2) * 2, z: -45 - i * 3, seed: i });
      },
      // Tam's barber shop: striped pole, red barber chair, mirror, bottles, a dog by the chair
      barber: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#3f6a8a", floor: "tiles:#f4efe2:#2a2d36", w: 6.4, d: 5, h: 3.0, door: false });
        B.cyl(0.32, 0.4, 0.5, "#c9c9d0", 0, 0, -1.0); B.box(0.9, 0.18, 0.75, "#c0353a", 0, 0.5, -1.0); B.box(0.9, 0.9, 0.16, "#c0353a", 0, 0.68, -1.42); for (const sx of [-0.5, 0.5]) B.box(0.12, 0.12, 0.7, "#c0353a", sx, 0.82, -1.0);
        B.plate(1.6, 1.1, "#bcd8e8", 0, 1.6, -2.47, { d: 0.04, edge: "#c9a44a" }); B.box(2.6, 0.06, 0.3, "#7a4a2c", 0, 1.0, -2.35);
        for (let i = 0; i < 6; i++) B.prop.bottle({ x: -1.1 + i * 0.44, y: 1.06, z: -2.35, col: ["#3a6a3a", "#8a3a5a", "#3a5a8a"][i % 3] });
        B.cyl(0.1, 0.1, 1.2, "stripes:#c0353a:#f4efe2", 2.5, 0.9, -2.2); B.ball(0.12, "#c9a44a", 2.5, 2.15, -2.2);
        B.plate(1.4, 0.3, fit(B, "SHAVE · 2d", "#2a1a14", GOLD, 1.4, 0.3), -2.2, 2.4, -2.45, { d: 0.02 });
        H.dog = dog(B, 0.95, -0.55); B.lamp(0, 2.7, 0.5, "#fff2d8", 1.0, 10);
      },
      // the Glasgow Argus editor's office: lamplit desk, quill, stacks of papers, a night window, the printed leader on the wall
      argus: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#6a3a2a", w: 6.4, d: 5, h: 3.2, windows: [-2.0], door: false });
        B.prop.desk({ x: 0, z: -1.4 }); B.prop.lamp({ kind: "desk", x: 0.6, y: 0.78, z: -1.5, intensity: 4 }); B.prop.chair({ x: 0, z: -2.0 });
        for (const [x, n] of [[-0.55, 9], [-0.75, 5]]) for (let i = 0; i < n; i++) B.box(0.5, 0.025, 0.36, i % 2 ? PAPER : "#e8e0cc", x, 0.78 + i * 0.025, -1.35, { ry: (i % 3) * 0.05 });
        B.cyl(0.05, 0.06, 0.08, "#1a1a1a", 0.25, 0.78, -1.3); B.cyl(0.006, 0.012, 0.4, "#f4f4f4", 0.25, 0.84, -1.28, { rz: 0.4 });
        B.plate(2.2, 0.36, fit(B, "THE GLASGOW ARGUS · EDITOR", "#2a1a14", GOLD, 2.2, 0.36), 0.6, 2.7, -2.45, { d: 0.02 });
        H.leader = B.dyn(B.plate(1.3, 0.9, fit(B, "THE ALARMISTS ARE IN ERROR", PAPER, INK, 1.3, 0.9, 1), 1.6, 1.75, -2.45, { d: 0.02 }));
        H.edition = B.dyn(B.plate(0.9, 0.6, fit(B, "NEW EDITION · 1852", "#7a2a3a", GOLD, 0.9, 0.6, 1), -1.4, 1.8, -2.45, { d: 0.02 }));
        H.bigbook = B.dyn(B.grp(-0.1, 0.8, -1.25, 0, 1)); B.box(0.6, 0.08, 0.44, "#7a2a3a", 0, 0, 0, { in: H.bigbook }); B.box(0.56, 0.02, 0.4, PAPER, 0, 0.08, 0, { in: H.bigbook });
        B.lamp(0, 2.8, 0.6, "#ffd8a0", 0.7, 10);
      },
      // a Glasgow tenement parlour: a friend's stove with a bubbling pot on the left, Tam's armchair and own pot on the right
      parlour: (B) => {
        B.set.room({ style: "home", wall: "wallpaper:#7a8a4a", w: 7, d: 5, h: 3.0, windows: [0.2], door: false });
        B.box(1.1, 0.9, 0.7, "metal:#2a2d36", -2.2, 0, -2.0); B.cyl(0.1, 0.1, 2.0, "#2a2d36", -2.5, 0.9, -2.2); H.pot = B.cyl(0.32, 0.28, 0.35, "#5a5e66", -2.2, 0.9, -1.95);
        B.box(1.0, 0.45, 0.9, "#8a3a3a", 2.1, 0, -1.6); B.box(1.0, 0.8, 0.22, "#8a3a3a", 2.1, 0.45, -2.0); for (const sx of [-0.45, 0.45]) B.box(0.16, 0.3, 0.9, "#8a3a3a", 2.1 + sx, 0.45, -1.6);
        B.box(0.9, 0.7, 0.6, "metal:#2a2d36", 1.0, 0, -2.1); B.cyl(0.26, 0.22, 0.3, "#5a5e66", 1.0, 0.7, -2.05);
        B.plate(0.9, 0.24, fit(B, "FRIEND'S", CREAM, INK, 0.9, 0.24), -2.2, 2.4, -2.45, { d: 0.02 }); B.plate(0.9, 0.24, fit(B, "YOURS", CREAM, INK, 0.9, 0.24), 1.6, 2.4, -2.45, { d: 0.02 });
        B.box(0.08, 3.0, 2.0, "panel:#f0e8d8", -0.4, 0, -1.6); B.prop.rug({ x: 1.6, z: -0.6, w: 2.2, d: 1.6, col: "#5a3a6a" });
        B.lamp(0, 2.7, 0.4, "#ffe2b8", 1.0, 10);
      },
      // teal book stage (metaphor): a giant open book whose left half can slam shut, bubbles from the past floating above
      book: (B) => {
        B.set.stage({ floor: "#2a5a6a", back: TEAL, r: 24 });
        B.box(4.4, 0.3, 3.2, "#7a2a3a", 1.1, 0, 0); B.plate(2.05, 3.0, pageTex(B, "TULIPS", "the madness of crowds", "* Railway Mania: one footnote", 2.05, 3.0), 1.12, 0.31, 0, { d: 0.01, rx: -PI / 2 });
        H.left = B.dyn(B.grp(0.02, 0.3, 0, 0, 1)); B.box(2.2, 0.3, 3.2, "#7a2a3a", -1.1, -0.3, 0, { in: H.left }); B.plate(2.05, 3.0, pageTex(B, "SOUTH SEA", "Bubble, 1720", "", 2.05, 3.0), -1.06, 0.01, 0, { in: H.left, d: 0.01, rx: -PI / 2 });
        H.mini = train(B, 2.0, 0.33, 0.95, 0.09, 1);
        H.b1 = bubble(B, 0.85, -2.6, 1.9, -1.6); H.b2 = bubble(B, 0.85, 0, 2.3, -2.4); H.b3 = bubble(B, 0.85, 2.6, 1.9, -1.6);
        H.tulip = B.dyn(B.grp(-2.6, 1.6, -1.6, 0, 1)); B.cyl(0.03, 0.03, 0.5, "#3a8a3a", 0, -0.3, 0, { in: H.tulip }); B.cone(0.16, 0.3, RED, 0, 0.15, 0, { in: H.tulip }); B.ball(0.15, RED, 0, 0.18, 0, { in: H.tulip });
        H.gbub = bubble(B, 2.2, 1.2, 2.2, -3.4); H.gtrain = train(B, 2.2, 1.6, -3.4, 0.32, 1);
        B.lamp(0, 5, 4, "#d8f0ff", 0.7, 20); B.lamp(0, 3, -1, "#fff2c8", 0.8, 10);
      },
    },
    shots: (() => {
      const DAY = K.light("spring", { hemi: 1.6 }), GOLDEN = K.light("golden", { hemi: 1.5 }), STORM = K.light("storm", { hemi: 1.4 }), SHOP = K.light("interior", { hemi: 1.7 });
      const LAMP = K.light("lamp", { hemi: 1.5 }), OFFICE = K.light("office", { hemi: 1.7 }), HOME = K.light("interior", { hemi: 1.6 }), STAGE = K.backdrop(TEAL, { hemi: 1.6 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      // frame 0: the soap bubble floats down the street from behind the camera to Mackay, who strolls toward us reading
      const bubAt = (f) => { const k = E.ss(E.prog(f, 0, 64)); return [1.6 - 1.2 * k, 2.7 - 1.4 * k * k * k + 0.08 * Math.sin(f * 0.15), 5.5 - 5.6 * k]; };
      const mackAt = (f) => -3.4 + 2.6 * E.prog(f, 0, 78);
      const hookCam = (f) => { const b = bubAt(f), k = E.ss(E.prog(f, 0, 64)); return { p: [b[0] + 0.2, 1.55 + 0.35 * (1 - k), b[2] + 2.9 + 0.4 * k], t: [b[0] - 0.75, 1.55, b[2] - 3], fov: 46 }; };
      const chalk = (o) => H.board.draw({ t: o.t ?? 1, label: o.label ?? "", curve: o.curve, ck: o.ck ?? "a", bg: "#2f3a30", line: "#f4f0e6" });
      const climb = (q) => 0.12 + 0.72 * q + 0.02 * Math.sin(q * 40);
      const crash = (q) => (q < 0.55 ? 0.12 + 0.75 * (q / 0.55) : q < 0.7 ? 0.87 - 2.2 * (q - 0.55) : 0.54 - 0.25 * (q - 0.7) + 0.02 * Math.sin(q * 50));
      const slide = (q) => (q < 0.3 ? 0.12 + 0.75 * (q / 0.3) : 0.87 - 0.8 * Math.pow((q - 0.3) / 0.7, 0.7) + 0.02 * Math.sin(q * 50));
      const vis = (o = {}) => { H.vbub.visible = !!o.vbub; H.scrips.visible = !!o.scrips; H.train.position.x = o.tx ?? 0; };
      const book = (o = {}) => { H.left.rotation.z = -PI * (o.close ?? 0); [H.b1, H.b2, H.b3].forEach((b, i) => { b.visible = !!o.bubbles; b.position.y = [1.9, 2.3, 1.9][i] + 0.1 * Math.sin((o.f ?? 0) * 0.08 + i * 2); });
        H.tulip.visible = !!o.tulip; H.tulip.position.y = 1.6 + 0.1 * Math.sin((o.f ?? 0) * 0.08); H.gbub.visible = !!o.giant; H.gtrain.visible = !!o.giant; H.mini.visible = o.mini !== false; };
      const wBub = W(0, "bubbles"), wWalk = W(0, "walked"), wInto = W(0, "into"), wOne = W(0, "one."),
        wBest = W(1, "bestseller"), wCrowds = W(1, "crowds"), wTul = W(1, "tulips."), wExpert = W(2, "expert"), wMan = W(2, "manias."),
        wTam = W(3, "Tam"), wGla = W(3, "Glasgow,"), wEvery = W(3, "everyone's"), wBuys = W(4, "buys."), wDog = W(4, "dog"), wInt = W(4, "interested."),
        wEditor = W(5, "editor"), wArgus = W(5, "Argus."), wVerd = W(6, "verdict?"), wAlarm = W(6, "alarmists"), wErr = W(6, "error."),
        wMiss = W(7, "miss"), wBubQ = W(7, "bubble?"), wLate = W(8, "late"), wCrash = W(8, "crashed,"), wThen = W(8, "then"), wYears = W(8, "years."),
        wEighty = W(9, "eighty"), wPounds = W(9, "pounds."), wSmell = W(10, "smell"), wFriend = W(10, "friend's"), wNever = W(10, "never"), wOwn = W(10, "own."),
        wPast = W(11, "past,"), wPow = W(11, "powdered"), wReal = W(12, "Real"), wEng = W(12, "engines?"), wBubble = W(12, "bubble."),
        wSeven = W(13, "Seven"), wUpd = W(13, "updated"), wBook = W(13, "book."), wRail = W(14, "railway"), wFoot = W(14, "footnote.");

      return [
        // 0 · The man who wrote the book on bubbles: frame 0, a soap bubble sails down a sunny 1841 London street toward Mackay, reading as he walks
        { set: "london", f: 0, light: DAY, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { H.lbub.position.set(...bubAt(f));
          S.actor("mackay", { x: -0.6, z: mackAt(f), expr: "smile", prop: "paper", mode: "stroll", phase: f * 0.05, look: 0 });
          S.actor("r1", { x: -3.2, z: -1.4, expr: "smile", look: 0.3, key: "a" }); S.actor("r3", { x: 3.0, z: -5, expr: "neutral", look: -0.3, key: "b" });
          titled(S, hookCam(f), "BUBBLE EXPERT MISSED IT"); S.pop("sparks", wBub, 20, { x: bubAt(wBub)[0], y: bubAt(wBub)[1] + 0.4, z: bubAt(wBub)[2], w: 0.5, h: 0.4 }); } },
        // 1 · walked into one.: medium on Mackay, nose in his book, walking straight into the bubble; POP on "one."
        { set: "london", word: [0, "walked"], light: DAY, coc: 6, cam: CAM.fit([-0.6, 1.45, -0.6], { w: 1.9, a0: 14, a1: 8, elev: 2, push: 0.1 }), act: (S, u, f) => {
          const k = E.prog(f, wWalk, wOne); H.lbub.position.set(0.25 - 0.5 * E.ss(E.prog(f, wWalk, wOne)), 1.05, -0.3); H.lbub.visible = f < wOne; H.lbub.scale.setScalar(1 + 0.12 * Math.sin(E.prog(f, wInto, wOne) * PI));
          S.actor("mackay", { x: -0.6, z: -0.95 + 0.4 * k, expr: f >= wOne ? "shock" : "smile", prop: "paper", mode: f < wOne ? "stroll" : "stand", phase: f * 0.05, look: 0 });
          S.pop("burst", wOne, 20, { x: -0.25, y: 1.1, z: -0.1, w: 1.0, h: 1.0 }); S.pop("impact", wOne, 26, { x: -0.1, y: 2.3, z: 0.1, w: 0.7, h: 0.32, text: "POP!" }); } },
        // 2 · Charles Mackay's eighteen forty-one bestseller: the bookseller's stall; readers grab copies; CHARLES MACKAY, 1841 BESTSELLER
        { set: "london", word: [1, "Charles"], trans: "dissolve", light: DAY, coc: 4, cam: CAM.fit([-2.6, 1.3, -0.6], { w: 3.0, a0: -14, a1: -6, elev: 6, push: 0.08 }), act: (S, u, f) => { H.lbub.visible = false;
          S.actor("mackay", { x: -2.6, z: -1.3, expr: "grin", prop: "hold", look: 0, key: "m" }); S.actor("r1", { x: -3.7, z: -0.1, expr: "laugh", prop: "paper", look: 0.4, key: "a" }); S.actor("r2", { x: -1.5, z: -0.1, expr: "grin", prop: "paper", look: -0.4, key: "b" });
          S.pop("label", W(1, "Charles"), 40, { x: -2.6, y: 2.45, z: -1.0, w: 1.3, h: 0.28, text: "CHARLES MACKAY", bg: GOLD, col: INK, hold: true });
          S.pop("label", wBest - 2, 40, { x: -2.6, y: 2.1, z: -0.9, w: 1.2, h: 0.26, text: "1841 BESTSELLER", bg: RED, col: CREAM, hold: true }); } },
        // 3 · told of crowds gone mad over tulips.: whip onto the teal book stage — wigged crowds chase a floating tulip in a bubble across the open book
        { set: "book", word: [1, "crowds"], trans: "whip", dir: 1, light: STAGE, coc: 2, cam: CAM.fit([-1.6, 1.4, -0.8], { w: 3.8, a0: -10, a1: -2, elev: 10, push: 0.08 }), act: (S, u, f) => { book({ bubbles: false, tulip: true, f }); H.b1.visible = true;
          const k = E.ss(E.prog(f, wCrowds, wTul + 10)); [["wig1", -0.6, 0.2], ["wig2", 0.4, 0.6], ["wig3", 1.3, 0.2]].forEach(([id, x, z], i) => S.actor(id, { x: x - 1.6 * k, z, expr: i === 1 ? "shock" : "laugh", prop: "up", mode: "march", phase: f * 0.06 + i, look: -0.5, key: "c" + i }));
          S.pop("label", wTul - 2, 30, { x: -2.6, y: 3.0, z: -1.4, w: 1.2, h: 0.28, text: "TULIP MANIA", bg: RED, col: CREAM, hold: true }); } },
        // 4 · He became Britain's expert on manias.: back on the London street, the crowd cheers Mackay on the bookseller's step; EXPERT ON MANIAS
        { set: "london", word: [2, "He"], trans: "whip", dir: -1, light: DAY, coc: 4, cam: CAM.fit([-1.2, 1.5, -1.0], { w: 3.2, a0: 10, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => { H.lbub.visible = false;
          S.actor("mackay", { x: -1.2, z: -1.6, expr: "smile_closed", prop: "hold", look: 0, key: "m" });
          [["r1", -2.5, -0.4], ["r2", 0.1, -0.4], ["r3", -0.6, 0.4], ["r4", -1.9, 0.4]].forEach(([id, x, z], i) => S.actor(id, { x, z, expr: "laugh", prop: f > wExpert - 6 ? "up" : "neutral", look: x < -1.2 ? 0.4 : -0.4, key: "e" + i }));
          S.pop("stars", wExpert, 30, { x: -1.2, y: 2.4, z: -1.4, w: 1.2, h: 0.6 }); S.pop("label", wExpert - 2, 40, { x: -1.2, y: 2.85, z: -1.3, w: 1.5, h: 0.3, text: "EXPERT ON MANIAS", bg: GOLD, col: INK, hold: true }); } },
        // 5 · Four years later,: flash (time jump) to a Glasgow viaduct at golden hour; a steam train puffs across: 1845 · GLASGOW
        { set: "viaduct", word: [3, "Four"], trans: "flash", light: GOLDEN, coc: 0, cam: CAM.fit([0, 3.5, -9], { w: 9, a0: -18, a1: -8, elev: 6, push: 0.06 }), act: (S, u, f) => { vis({ tx: -6 + 10 * u }); chalk({ t: 0.5 + 0.2 * u, curve: climb, ck: "c", label: "RAILWAY SHARES" });
          for (let i = 0; i < 4; i++) S.pop("smoke", S.a + i * 10, 26, { x: -6 + 10 * E.prog(S.a + i * 10, S.a, S.a + 140) + 1.05, y: 6.6, z: -9, w: 1.0, h: 1.0, sfx: false });
          S.pop("label", S.a + 4, 50, { x: 0, y: 7.4, z: -8.5, w: 3.6, h: 0.8, text: "1845 · GLASGOW", bg: GOLD, col: INK, hold: true }); } },
        // 6 · you're Tam in Glasgow,: Tam under the viaduct, waving his scrip at the camera: YOU: TAM
        { set: "viaduct", word: [3, "you're"], light: GOLDEN, coc: 6, cam: CAM.fit([0.4, 1.4, 0.2], { w: 1.8, a0: 12, a1: 4, elev: 4, push: 0.1 }), act: (S, u, f) => { vis({ tx: 2 + 4 * u }); chalk({ t: 0.7, curve: climb, ck: "c", label: "RAILWAY SHARES" });
          S.actor("tam", { x: 0.4, z: 0.2, expr: "grin", prop: "paper", look: 0 }); S.pop("label", wTam - 2, 40, { x: 0.4, y: 2.2, z: 0.4, w: 1.0, h: 0.26, text: "YOU: TAM", bg: GOLD, col: INK, hold: true }); } },
        // 7 · and everyone's buying railway shares.: a queue at the RAILWAY SHARES booth, scrip flying, the chalk line climbing
        { set: "viaduct", word: [3, "and"], trans: "whip", dir: 1, light: GOLDEN, coc: 3, cam: CAM.fit([0.6, 1.4, -1.6], { w: 4.6, a0: -16, a1: -8, elev: 6, push: 0.06 }), act: (S, u, f) => { vis({ tx: 6 }); chalk({ t: E.ss(u), curve: climb, ck: "c", label: "RAILWAY SHARES" });
          [["r2", 1.4, -1.1], ["r4", 0.6, -0.6], ["r3", -0.2, -0.2], ["tam", -1.0, 0.3]].forEach(([id, x, z], i) => S.actor(id, { x, z, expr: "grin", prop: i === 3 ? "paper" : "hold", look: 0.6, key: "q" + i }));
          for (let i = 0; i < 4; i++) S.pop("paper", wEvery + i * 5, 24, { x: 2.0 - i * 0.4, y: 2.2 + (i % 2) * 0.4, z: -1.2, w: 0.4, h: 0.4, sfx: i ? false : "whoosh" });
          S.pop("arrow", W(3, "shares."), 24, { x: -2.4, y: 2.9, z: -2.2, w: 0.35, h: 0.6, dir: "up" }); } },
        // 8 · Your barber buys.: whip into the barber shop — the barber waves his own scrip over lathered Tam: "Bought mine too!"
        { set: "barber", word: [4, "Your"], trans: "whip", dir: -1, light: SHOP, coc: 4, cam: CAM.fit([-0.25, 1.35, -1.0], { w: 2.7, a0: 10, a1: 4, elev: 4, push: 0.08 }), act: (S, u, f) => { H.dog.visible = false;
          S.actor("tam", { x: 0, y: 0.25, z: -1.0, mode: "sit", expr: "smile", look: 0.3 }); S.actor("barber", { x: -0.75, z: -0.6, expr: "laugh", prop: "paper", look: 0.3 });
          S.say("Bought mine too!", W(4, "barber") - 2, 34, { x: -0.15, y: 2.3, z: -0.4, w: 0.95, h: 0.38, tail: "left" }); S.pop("puff", wBuys, 18, { x: 0.05, y: 1.25, z: -0.6, w: 0.5, h: 0.4, sfx: false }); } },
        // 9 · Even your dog looks interested.: low insert — the terrier sits up with a scrip in its mouth, head tilted, tail wagging
        { set: "barber", word: [4, "Even"], light: SHOP, coc: 10, cam: CAM.fit([0.95, 0.6, -0.45], { w: 1.1, a0: -10, a1: -2, elev: 4, push: 0.12 }), act: (S, u, f) => {
          H.dogHead.rotation.z = 0.25 * E.ss(E.prog(f, wDog, wDog + 10)); H.dogTail.rotation.z = 0.6 * Math.sin(f * 0.6);
          S.pop("exclaim", wInt - 2, 22, { x: 0.95, y: 1.15, z: -0.3, w: 0.2, h: 0.32 }); S.pop("label", wDog - 2, 34, { x: 0.95, y: 1.4, z: -0.4, w: 0.7, h: 0.18, text: "EVEN THE DOG", bg: GOLD, col: INK, hold: true }); } },
        // 10 · You ask the expert, editor of the Glasgow Argus.: whip to the Argus office by lamplight — Mackay at his desk, Tam at the door with his scrip
        { set: "argus", word: [5, "You"], trans: "whip", dir: 1, light: LAMP, coc: 4, cam: CAM.fit([0.2, 1.3, -1.2], { w: 3.0, a0: 14, a1: 6, elev: 5, push: 0.08 }), act: (S, u, f) => { H.edition.visible = false; H.bigbook.visible = false;
          S.actor("mackay", { x: 0, y: 0.25, z: -2.0, mode: "sit", expr: "smile", prop: "paper", look: 0.2, key: "m" }); S.actor("tam", { x: 1.3, z: -0.6, expr: "nervous", prop: "paper", look: -0.5 });
          S.pop("question", W(5, "expert,") - 2, 22, { x: 1.3, y: 2.05, z: -0.5, w: 0.25, h: 0.4 }); S.pop("label", wEditor - 2, 40, { x: 0, y: 2.25, z: -1.6, w: 1.4, h: 0.28, text: "EDITOR, 1845", bg: GOLD, col: INK, hold: true }); } },
        // 11 · His verdict? The alarmists are in error.: the printed leader on the wall: THE ALARMISTS ARE IN ERROR; Tam relieved
        { set: "argus", word: [6, "His"], light: LAMP, coc: 8, cam: CAM.fit([1.1, 1.6, -1.9], { w: 2.3, a0: -10, a1: -4, elev: 2, push: 0.08 }), act: (S, u, f) => { H.edition.visible = false; H.bigbook.visible = false;
          H.leader.scale.setScalar(1 + 0.06 * E.back(E.prog(f, wAlarm - 4, wAlarm + 8)));
          S.actor("tam", { x: 0.45, z: -1.0, expr: f > wErr ? "relief_open" : "neutral", prop: f > wErr ? "fists" : "paper", look: 0.3 }); S.kick(wErr, 0.06);
          S.pop("label", wVerd - 2, 30, { x: 1.6, y: 2.45, z: -2.3, w: 0.9, h: 0.22, text: "HIS VERDICT", bg: RED, col: CREAM, hold: true }); } },
        // 12 · How could the bubble expert miss a bubble?: whip to the book stage — Mackay reads his own book; behind him a giant bubble swells round a train
        { set: "book", word: [7, "How"], trans: "whip", dir: -1, light: STAGE, coc: 2, cam: CAM.fit([0.2, 1.5, -1.6], { w: 4.4, a0: 10, a1: 2, elev: 6, push: 0.06 }), act: (S, u, f) => { book({ giant: true, f });
          H.gbub.scale.setScalar(0.6 + 0.4 * E.ss(E.prog(f, S.a, wBubQ))); H.gtrain.position.x = 1.2 + 0.6 * Math.sin(f * 0.05);
          S.actor("mackay", { x: -1.2, z: -1.2, expr: "smile_closed", prop: "paper", look: 0.4, key: "m" });
          S.pop("question", wMiss - 2, 30, { x: -1.4, y: 2.25, z: -1.1, w: 0.3, h: 0.45 }); S.pop("question", wBubQ - 2, 26, { x: 1.2, y: 4.6, z: -3.2, w: 0.4, h: 0.6 }); } },
        // 13 · In late eighteen forty-five, railway shares crashed,: smash to the viaduct in storm light — the chalk line rockets then plunges: CRASH!
        { set: "viaduct", word: [8, "In"], trans: "whip", dir: 1, light: STORM, coc: 3, cam: CAM.fit([-2.4, 1.7, -2.6], { w: 2.6, a0: -8, a1: 0, elev: 2, push: 0.1 }), act: (S, u, f) => { vis({ tx: 30 }); chalk({ t: E.ss(E.prog(f, S.a, wCrash + 6)), curve: crash, ck: "k", label: f > wLate - 2 ? "LATE 1845" : "" });
          S.kick(wCrash, 0.2); S.pop("impact", wCrash, 30, { x: -2.4, y: 3.3, z: -2.1, w: 1.1, h: 0.46, text: "CRASH!" }); S.pop("arrow", wCrash - 2, 26, { x: -1.0, y: 2.0, z: -2.1, w: 0.35, h: 0.6, dir: "down" }); } },
        // 14 · then slid for years.: wide in the rain-dark — Tam's scrip blows away, the board keeps sliding: 1846 · 1847 · 1848
        { set: "viaduct", word: [8, "then"], light: STORM, coc: 3, cam: CAM.fit([-0.9, 1.4, -1.4], { w: 4.2, a0: 10, a1: 4, elev: 4, push: 0.06 }), act: (S, u, f) => { vis({ tx: 30, scrips: true }); chalk({ t: 1, curve: slide, ck: "s", label: "1846 · 1847 · 1848" });
          S.actor("tam", { x: 0.2, z: -0.4, expr: "pained", prop: "shrug", look: -0.4 }); for (let i = 0; i < 3; i++) S.pop("paper", wThen + i * 6, 24, { x: 0.5 + i * 0.5, y: 1.6 + i * 0.3, z: -0.2, w: 0.35, h: 0.35, sfx: i ? false : "whoosh" });
          S.pop("arrow", wYears - 4, 24, { x: -1.0, y: 2.0, z: -2.1, w: 0.35, h: 0.6, dir: "down" }); } },
        // 15 · Investors lost about eighty million pounds.: the crowd at the shuttered booth, pockets turned out: £80 MILLION LOST
        { set: "viaduct", word: [9, "Investors"], trans: "whip", dir: -1, light: STORM, coc: 3, cam: CAM.fit([1.8, 1.3, -1.3], { w: 3.6, a0: -12, a1: -4, elev: 6, push: 0.06 }), act: (S, u, f) => { vis({ tx: 30, scrips: true }); chalk({ t: 1, curve: slide, ck: "s", label: "" });
          [["r2", 1.0, -0.8], ["r4", 2.2, -0.6], ["r3", 3.0, -0.2], ["barber", 1.6, 0.2]].forEach(([id, x, z], i) => S.actor(id, { x, z, expr: i % 2 ? "dazed" : "pained", prop: "shrug", look: -0.2, key: "l" + i }));
          S.kick(wPounds, 0.08); S.pop("label", wEighty - 2, 40, { x: 2.0, y: 2.55, z: -0.9, w: 1.6, h: 0.32, text: "£80 MILLION LOST", bg: RED, col: CREAM, hold: true }); } },
        // 16 · You see, you smell every friend's house,: whip into a friend's tenement parlour — Tam walks in sniffing, stink lines curl from the pot
        { set: "parlour", word: [10, "You"], trans: "whip", dir: 1, light: HOME, coc: 4, cam: CAM.fit([-1.6, 1.3, -1.2], { w: 2.6, a0: -14, a1: -6, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("tam", { x: -1.2, z: -0.9, expr: f > wSmell ? "shock" : "smile", prop: "neutral", look: -0.6, mode: f < wSmell ? "stroll" : "stand", phase: f * 0.05 });
          for (let i = 0; i < 4; i++) S.pop("smoke", wSmell - 6 + i * 6, 26, { x: -2.2 + (i % 2) * 0.2, y: 1.6 + i * 0.15, z: -1.8, w: 0.5, h: 0.6, col: "#9ac860", sfx: false });
          S.pop("word", wSmell, 26, { x: -1.0, y: 2.25, z: -0.8, w: 0.6, h: 0.3, text: "SNIFF", col: GOLD }); } },
        // 17 · never your own.: dissolve to the other corner — Tam in his own armchair by his own steaming pot, blissfully smelling nothing
        { set: "parlour", word: [10, "never"], trans: "dissolve", light: HOME, coc: 5, cam: CAM.fit([1.7, 1.1, -1.4], { w: 2.4, a0: 10, a1: 4, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("tam", { x: 2.1, y: 0.2, z: -1.55, mode: "sit", expr: "smile_closed", look: -0.2 });
          for (let i = 0; i < 3; i++) S.pop("smoke", wNever + i * 7, 26, { x: 1.0, y: 1.3 + i * 0.15, z: -1.9, w: 0.45, h: 0.55, col: "#9ac860", sfx: false });
          S.pop("question", wOwn - 2, 24, { x: 2.1, y: 1.95, z: -1.4, w: 0.25, h: 0.4 }); } },
        // 18 · Mackay's bubbles lived in the past,: push through into the book stage — three bubbles float over the open book, each with a past mania inside
        { set: "book", word: [11, "Mackay's"], trans: "zoom", light: STAGE, coc: 0, cam: CAM.fit([0, 1.9, -1.8], { w: 6.2, a0: -8, a1: 0, elev: 8, push: 0.06 }), act: (S, u, f) => { book({ bubbles: true, tulip: true, f });
          S.actor("wig2", { x: 0, z: -1.5, expr: "laugh", prop: "up", look: 0, scale: 0.8, key: "p2" }); S.actor("wig1", { x: 2.6, z: -0.6, expr: "grin", prop: "hold", look: -0.2, scale: 0.8, key: "p3" }); S.actor("wig3", { x: -2.6, z: -0.6, expr: "smile", prop: "up", look: 0.2, scale: 0.8, key: "p1" });
          S.pop("label", wPast - 2, 40, { x: 0, y: 3.65, z: -2.2, w: 1.5, h: 0.3, text: "THE PAST", bg: GOLD, col: INK, hold: true }); } },
        // 19 · in powdered wigs.: close on one bubble — a gentleman in a powdered wig waves from inside
        { set: "book", word: [11, "in", 1], light: STAGE, coc: 0, cam: CAM.fit([2.6, 1.5, -1.0], { w: 2.4, a0: 8, a1: 2, elev: 3, push: 0.1 }), act: (S, u, f) => { book({ bubbles: true, f });
          S.actor("wig1", { x: 2.6, z: -0.6, expr: "laugh", prop: "wave", wave: (f * 0.08) % 1, look: 0, scale: 0.8, key: "p3" });
          S.pop("label", wPow - 2, 34, { x: 2.6, y: 2.95, z: -1.4, w: 1.1, h: 0.24, text: "POWDERED WIGS", bg: CREAM, col: INK, hold: true, x: 2.6, y: 2.75, z: -0.4 }); } },
        // 20 · Real steam engines?: whip to the viaduct at golden hour — Mackay points proudly up at the passing train: REAL IRON
        { set: "viaduct", word: [12, "Real"], trans: "whip", dir: 1, light: GOLDEN, coc: 3, cam: CAM.fit([0.2, 2.2, -2.4], { w: 3.4, a0: -16, a1: -8, elev: -6, push: 0.06 }), act: (S, u, f) => { vis({ tx: -3 + 6 * u }); chalk({ t: 1, curve: climb, ck: "c", label: "1845" });
          S.actor("mackay", { x: 0.3, z: -1.2, expr: "grin", prop: "point", look: 0.4, key: "m" });
          for (let i = 0; i < 3; i++) S.pop("smoke", S.a + i * 8, 24, { x: -3 + 6 * E.prog(S.a + i * 8, S.a, S.a + 85) + 1.05, y: 6.6, z: -9, w: 1.0, h: 1.0, sfx: false });
          S.pop("label", wEng - 4, 34, { x: 0.3, y: 2.45, z: -0.9, w: 1.4, h: 0.34, text: "REAL IRON", bg: GOLD, col: INK, hold: true }); } },
        // 21 · Then it couldn't be a bubble.: pull back wide — a giant soap bubble has swallowed the whole train behind Mackay's back; he shakes his head
        { set: "viaduct", word: [12, "Then"], light: GOLDEN, coc: 0, cam: CAM.fit([-0.6, 3.0, -4.5], { w: 8.5, a0: 6, a1: 12, elev: 4, push: -0.04 }), act: (S, u, f) => { vis({ tx: -1.5, vbub: true }); chalk({ t: 1, curve: climb, ck: "c", label: "1845" });
          H.vbub.scale.setScalar(Math.max(0.01, E.back(E.prog(f, S.a, S.a + 16)))); S.actor("mackay", { x: 0.3, z: -1.2, expr: "smile_closed", prop: "hold", look: 0, headTilt: 0.15 * Math.sin(f * 0.3), key: "m" });
          S.pop("label", wBubble - 4, 30, { x: 0.3, y: 2.55, z: -1.0, w: 1.4, h: 0.3, text: "NOT A BUBBLE", bg: RED, col: CREAM, hold: true }); } },
        // 22 · Seven years later, he updated his famous book.: flash to the office by day — Mackay writes in his big book: NEW EDITION · 1852
        { set: "argus", word: [13, "Seven"], trans: "flash", light: OFFICE, coc: 5, cam: CAM.fit([-0.2, 1.3, -1.6], { w: 2.4, a0: -12, a1: -4, elev: 8, push: 0.08 }), act: (S, u, f) => { H.leader.visible = false;
          S.actor("mackay", { x: 0, y: 0.25, z: -2.0, mode: "sit", expr: "smile", prop: "hold", look: 0, key: "m" }); H.bigbook.position.y = 0.8 + 0.02 * Math.sin(f * 0.4);
          S.pop("label", wSeven, 36, { x: -0.2, y: 2.35, z: -1.6, w: 1.0, h: 0.26, text: "1852", bg: GOLD, col: INK, hold: true }); S.pop("page", wUpd, 22, { x: -0.75, y: 1.15, z: -0.9, w: 0.35, h: 0.35 }); S.pop("bulb", wBook - 4, 22, { x: 0.3, y: 2.2, z: -1.8, w: 0.3, h: 0.4 }); } },
        // 23 · The railway mania got one: whip to the giant book — the camera tilts down the page past TULIPS to a tiny footnote and a tiny train
        { set: "book", word: [14, "The"], trans: "whip", dir: -1, light: STAGE, steady: true, coc: 0, cam: CAM.keys([[0, { p: [1.1, 3.1, 1.9], t: [1.1, 0.3, -0.7], fov: 42 }], [1, { p: [0.8, 2.6, 3.4], t: [0.8, 0.3, 1.25], fov: 40 }]]), act: (S, u, f) => { book({ f });
          S.pop("arrow", wRail, 30, { x: 1.55, y: 0.5, z: 1.35, w: 0.18, h: 0.3, dir: "down" }); } },
        // 24 · footnote.: smash wide — the left half of the giant book slams shut on the page: SLAM! and a dust puff
        { set: "book", word: [14, "footnote."], lead: 5, trans: "smash", light: STAGE, coc: 0, cam: CAM.fit([1.0, 0.9, 0], { w: 5.4, a0: 0, a1: 0, elev: 26, push: 0.03 }), act: (S, u, f) => { book({ close: E.easeIn(E.prog(f, wFoot - 5, wFoot + 2)), f });
          S.kick(wFoot + 2, 0.26); S.pop("puff", wFoot + 2, 26, { x: 1.1, y: 0.8, z: 1.4, w: 2.4, h: 0.9 }); S.pop("impact", wFoot + 2, 30, { x: 1.1, y: 1.9, z: 0.8, w: 2.2, h: 0.95, text: "SLAM!", sfx: "kick" }); } },
        // 25 · Would you have sold your railway shares? Yes or no.: calm end shot under the viaduct at golden hour, Tam faces camera and points up at the card
        { set: "viaduct", word: [15, "Would"], light: GOLDEN, steady: true, cam: CAM.fit([0.4, 0.95, 0.4], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => { vis({ tx: 8 }); chalk({ t: 1, curve: climb, ck: "c", label: "RAILWAY SHARES" });
          S.actor("tam", { x: 0.4, z: 0.3, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
