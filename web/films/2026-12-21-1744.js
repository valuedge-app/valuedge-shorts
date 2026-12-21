// "Since When?" — the Beardstown (Illinois) women's investment club. Its bestseller promised 23.4% a year for ten years (1984-93).
// Price Waterhouse recalculated 9.1%; the S&P 500 made 14.9%. The club blamed a computer input error: the 23.4% covered roughly two years
// (1991-92). Sources: TIME; CNNfn 17 Mar 1998; Deseret News/AP; NPR; Publishers Weekly; Motley Fool; CBS/AP; CS Monitor.
// Invented for illustration: Bookworm Bill ("you"), the ladies as drawn, reporter, auditors, parade, bus, the book cover, every set and sign.
// Worlds: a cornfield parade with a water tower; a church-basement club night; a bookshop with a giant book; a night newsroom desk;
// an audit file room with a giant ledger; a seaside promenade with a bus; a coral stage with ten stacked years and an elastic "23%".
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#241726", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", NAVY = "#22305a", GREEN = "#2f8a4a", TEAL = "#1f7f86";

  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.74; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  // a printed page: grey text lines, optional big line
  const page = (B, w, h, big, small) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"); c.fillStyle = "#fffaf0"; c.fillRect(0, 0, 1024, cv.height); c.fillStyle = "#b8b0a8"; const n = 9;
    for (let i = 0; i < n; i++) c.fillRect(90, 90 + (i * (cv.height - 200)) / (n - 1), i % 3 === 2 ? 560 : 840, 24); if (big) { c.fillStyle = "#fffaf0"; c.fillRect(0, 60, 1024, 250); c.fillStyle = RED; c.font = "bold 190px Georgia"; c.textAlign = "center"; c.fillText(big, 512, 250); }
    if (small) { c.fillStyle = "#fffaf0"; c.fillRect(0, cv.height - 170, 1024, 120); c.fillStyle = INK; c.font = "bold 46px Georgia"; c.textAlign = "center"; c.fillText(small, 512, cv.height - 95); } const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };

  return {
    cast: {
      bill: { jacket: "#e0a030", pants: "#3a4a6a", boots: "#4a2e1c", hat: "hair", hair: "#7a3a1c", skin: "#f4cca8", buttons: "#6a3a14" },
      rose: { jacket: "#e0608a", dress: "#e0608a", pants: "#4a2a3a", boots: "#6a2a3a", hat: "hair", hair: "#eceaf0", skin: "#f6d2b4" },
      teal: { jacket: "#2f9a9a", dress: "#2f9a9a", pants: "#1a3a3a", boots: "#1a4a4a", hat: "hair", hair: "#c4c0cc", skin: "#b87a50" },
      lila: { jacket: "#8a6ac8", dress: "#8a6ac8", pants: "#3a2a4a", boots: "#4a2a5a", hat: "bonnet", skin: "#f4ccac" },
      farm: { jacket: "#3f6fb5", pants: "#2f4a7a", boots: "#5a3a1c", hat: "cap", cap: "#4a9a4a", skin: "#e8b48c", moustache: "#d8d4cc" },
      mkt: { jacket: "#6a7078", pants: "#4a4e56", boots: "#1a1a20", hat: "bowler", skin: "#f2c8a8", moustache: "#3a2a20" },
      rep: { jacket: "#c8a878", pants: "#4a4238", boots: "#2a1a14", hat: "cap", cap: "#8a6a44", skin: "#c98a5c", buttons: "#5a3a24" },
      aud1: { jacket: "#2a3a5e", pants: "#22304e", boots: "#14141c", hat: "hair", hair: "#241a1a", skin: "#f0c8a4", buttons: GOLD },
      aud2: { jacket: "#3a5a4a", pants: "#2a4236", boots: "#14141c", hat: "hair", hair: "#c8a060", skin: "#8a5a3a", buttons: GOLD, build: "stout" },
      kid: { jacket: "#4a9ae0", pants: "#5a4030", boots: "#2a1a14", hat: "cap", cap: "#d23a3a", skin: "#d89a6c", build: "kid" },
    },
    sets: {
      // a road between cornfields; a white water tower; a red tractor pulling a parade wagon
      town: (B) => {
        B.set.landscape({ kind: "meadow", seed: 9, clear: 26, count: 18, road: 6.5, hills: true, mountains: false });
        B.box(700, 5, 1, "#a8cc98", 0, -0.5, -118, { cast: false }); for (let i = 0; i < 9; i++) B.ball(16 + (i % 3) * 6, "#94c088", -110 + i * 27, -2, -116, { sy: 0.42, seg: 20, cast: false });
        const rr = B.R(4); for (const sx of [-1, 1]) for (let r = 0; r < 5; r++) for (let k = 0; k < 22; k++) { const x = sx * (4.6 + r * 1.0) + (rr() - 0.5) * 0.3, z = 4 - k * 1.35 + (rr() - 0.5) * 0.4, h = 1.5 + rr() * 0.5; if (sx < 0 && z < -9 && r > 0) continue; B.cone(0.3, h, r % 2 ? "#6f9a34" : "#82ac3c", x, 0, z, { seg: 5 }); if (r === 0) B.cyl(0.07, 0.07, 0.3, "#f0c040", x - sx * 0.18, h * 0.55, z + 0.1, { seg: 6 }); }
        const wt = B.grp(-6.4, 0, -16, 0.12, 1); for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.cyl(0.13, 0.16, 7.6, "#e4e8ee", sx * 1.5, 0, sz * 1.5, { in: wt }); B.cyl(2.5, 2.2, 3.0, "#f6f8fc", 0, 7.4, 0, { in: wt, seg: 28 }); B.cone(2.8, 1.3, "#d25040", 0, 10.4, 0, { in: wt, seg: 28 }); B.cyl(0.3, 0.3, 7.5, "#e4e8ee", 0, 0, 0, { in: wt });
        B.plate(4.5, 0.95, fit(B, "BEARDSTOWN", "#f6f8fc", NAVY, 4.5, 0.95), 0, 9.0, 2.55, { in: wt, d: 0.05, edge: "#f6f8fc" });
        B.facade({ style: "village", w: 5, x: 7.5, z: -28, seed: 4 }); B.facade({ style: "village", w: 5, x: 1.8, z: -34, seed: 7 }); B.facade({ style: "victorian", w: 5, x: -4.8, z: -36, seed: 2 });
        const t = (H.tr = B.dyn(B.grp(0, 0, 0, 0, 1)));
        B.box(0.95, 0.75, 1.5, RED, 0, 0.6, 0.7, { in: t }); B.plate(0.8, 0.55, "stripes:#2a2430:#8a8a92", 0, 0.98, 1.46, { in: t, d: 0.03 }); for (const sx of [-0.32, 0.32]) B.ball(0.11, "#fff4c0", sx, 1.3, 1.45, { in: t }); B.cyl(0.05, 0.05, 0.7, "#5a5e66", 0.3, 1.35, 0.8, { in: t });
        H.wh = []; for (const [x, z, r, w] of [[-0.95, -0.35, 0.72, 0.36], [0.95, -0.35, 0.72, 0.36], [-0.62, 1.1, 0.36, 0.22], [0.62, 1.1, 0.36, 0.22]]) { const g = B.dyn(B.grp(x, r, z, 0, 1, t)); const q = B.cyl(r, r, w, "#2a262e", 0, 0, 0, { in: g, rz: PI / 2, seg: 20 }); q.position.set(0, 0, 0); const q2 = B.cyl(r * 0.5, r * 0.5, w + 0.04, GOLD, 0, 0, 0, { in: g, rz: PI / 2, seg: 12 }); q2.position.set(0, 0, 0); H.wh.push(g); }
        B.box(3.3, 0.22, 2.2, "planks:#b07a44", 0, 1.35, -2.0, { in: t }); B.plate(3.3, 0.5, "stripes:#d23a3a:#fbf3dc", 0, 1.32, -0.88, { in: t, d: 0.04 }); for (const sx of [-1.2, 1.2]) for (const sz of [-1.3, -2.7]) { const q = B.cyl(0.42, 0.42, 0.24, "#2a262e", 0, 0, 0, { in: t, rz: PI / 2, seg: 16 }); q.position.set(sx, 0.42, sz); }
        for (const sx of [-1.6, 1.6]) B.box(0.1, 2.9, 0.1, "#fbf3dc", sx, 1.5, -2.6, { in: t }); H.arch = B.dyn(B.grp(0, 4.35, -2.55, 0, 1, t)); B.plate(3.3, 0.95, fit(B, "23% A YEAR!", GOLD, INK, 3.3, 0.95, 1), 0, 0, 0, { in: H.arch, d: 0.08 });
      },
      // church basement: green linoleum, pine panels, a quilt of ten squares, folding table with a pie, a beige computer
      base: (B) => {
        B.set.room({ style: "cabin", wall: "panel:#d8a868", floor: "tiles:#cfe4c8:#7fae8c", trim: false, w: 8.4, d: 6.6, h: 3.1, door: false, ceil: "plaster:#f0ead8" });
        for (const x of [-3.1, 3.1]) B.plate(1.1, 0.5, "#bfe4ff", x, 2.65, -3.27, { d: 0.04, edge: CREAM });
        const q = B.grp(0, 0, -3.24, 0, 1); B.plate(3.6, 1.62, "#7a3a5a", 0, 2.0, 0, { in: q, d: 0.04 }); H.sq = [];
        for (let i = 0; i < 10; i++) { const x = -1.36 + (i % 5) * 0.68, y = 2.36 - Math.floor(i / 5) * 0.72; B.plate(0.6, 0.62, ["#e8b8c0", "#b8d8c8", "#f0dca0", "#c0c8e8", "#e8c8a0"][(i * 3) % 5], x, y, 0.03, { in: q, d: 0.02 }); H.sq.push(B.dyn(B.plate(0.6, 0.62, fit(B, String(i + 1), GOLD, INK, 0.6, 0.62, 1), x, y, 0.06, { in: q, d: 0.02 }))); }
        B.box(3.4, 0.08, 1.0, "#f4f0e4", 0, 0.78, -1.0); for (const sx of [-1.5, 1.5]) B.box(0.08, 0.78, 0.8, "#8a8e96", sx, 0, -1.0);
        B.cyl(0.3, 0.24, 0.1, "#d8a050", -0.95, 0.86, -0.8, { seg: 24 }); B.cyl(0.27, 0.27, 0.05, "#c04a3a", -0.95, 0.95, -0.8, { seg: 24 }); for (let i = -1; i < 2; i++) { B.box(0.5, 0.03, 0.05, "#e8b868", -0.95, 0.99, -0.8 + i * 0.14); B.box(0.05, 0.03, 0.5, "#e8b868", -0.95 + i * 0.14, 0.99, -0.8); }
        for (const x of [0.2, 1.3]) { B.cyl(0.07, 0.06, 0.13, "#fffaf0", x, 0.86, -0.65); }
        // computer corner
        const pc = B.grp(2.6, 0, -2.3, -0.12, 1); B.box(1.5, 0.08, 0.9, "floor:#8a5a34", 0, 0.78, 0, { in: pc }); for (const sx of [-0.68, 0.68]) B.box(0.07, 0.78, 0.8, "#5a3a24", sx, 0, 0, { in: pc }); B.box(1.0, 0.2, 0.7, "#ddd2b8", 0, 0.86, -0.05, { in: pc }); B.box(0.95, 0.8, 0.65, "#e8dec4", 0, 1.08, -0.08, { in: pc }); B.box(0.8, 0.05, 0.24, "#d2c6aa", 0, 0.86, 0.42, { in: pc });
        H.sc = ["23%", "OOPS!"].map((t, i) => B.dyn(B.plate(0.74, 0.56, fit(B, t, i ? "#5a1420" : "#123a2a", i ? "#ffb0a0" : "#7affa8", 0.74, 0.56), 0, 1.5, 0.26, { in: pc, d: 0.02, edge: "#3a3a3a" }))); H.pc = pc;
        B.prop.table({ x: -3.2, z: -2.6, w: 1.1, d: 0.7 }); B.cyl(0.24, 0.26, 0.6, "metal:#c8ccd4", -3.2, 0.78, -2.6, { seg: 20 }); B.ball(0.08, INK, -3.2, 1.42, -2.6);
        B.lamp(0, 2.8, 0.6, "#fff0c8", 1.2, 9);
      },
      // bookshop: walls of books, a giant copy of the bestseller on a display plinth, a pyramid of copies
      shop: (B) => {
        B.set.room({ style: "library", w: 9, d: 7.4, h: 4.6, door: false, floor: "carpet:#2f6a5a", ceil: "plaster:#e8dcc4", trim: false });
        B.box(9, 0.2, 0.3, "planks:#6a3e20", 0, 3.4, -3.6); H.best = B.dyn(B.plate(3.0, 0.6, fit(B, "BESTSELLERS", RED, CREAM, 3.0, 0.6, 1), 0, 4.0, -3.55, { d: 0.05 }));
        B.box(2.5, 0.5, 1.3, "planks:#8a5a34", 0, 0, -2.2);
        const b = (H.big = B.dyn(B.grp(0, 0.5, -2.2, 0, 1))); B.box(2.0, 2.8, 0.34, TEAL, 0, 0, 0, { in: b }); B.box(1.9, 2.68, 0.3, "#fffaf0", 0.08, 0.06, -0.01, { in: b }); B.box(0.16, 2.8, 0.36, "#145a60", -0.95, 0, 0, { in: b });
        B.plate(1.5, 0.42, fit(B, "HOW WE DID IT", TEAL, CREAM, 1.5, 0.42), 0.08, 2.42, 0.19, { in: b, d: 0.02, edge: TEAL }); B.plate(1.55, 0.85, fit(B, "23%", GOLD, INK, 1.55, 0.85), 0.08, 1.66, 0.19, { in: b, d: 0.03 }); B.plate(1.1, 0.26, fit(B, "A YEAR", TEAL, CREAM, 1.1, 0.26), 0.08, 1.08, 0.19, { in: b, d: 0.02, edge: TEAL });
        H.two = B.dyn(B.plate(1.55, 0.56, fit(B, "FOR 2 YEARS", CREAM, RED, 1.55, 0.56, 1), 0.08, 0.55, 0.19, { in: b, d: 0.02 })); H.ten = B.dyn(B.plate(1.62, 0.62, fit(B, "FOR 10 YEARS", RED, CREAM, 1.62, 0.62, 1), 0.08, 0.55, 0.225, { in: b, d: 0.03 }));
        const bk = (x, y, z, s, g) => { const q = B.dyn(B.grp(x, y, z, 0, s, g)); B.box(0.42, 0.56, 0.1, TEAL, 0, 0, 0, { in: q }); B.box(0.3, 0.18, 0.02, GOLD, 0, 0.26, 0.055, { in: q }); B.box(0.4, 0.54, 0.08, "#fffaf0", 0.03, 0.01, -0.005, { in: q }); return q; };
        H.py = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) for (const sx of [-1, 1]) H.py.push(bk(sx * 2.55 + (i - (3 - r) / 2) * 0.46, 0.5 + r * 0.58, -2.2, 1)); for (const sx of [-1, 1]) B.box(2.0, 0.5, 0.8, "planks:#8a5a34", sx * 2.55, 0, -2.2);
        H.rain = [...Array(18)].map((_, i) => bk(((i * 0.77) % 3.4) - 1.7, 0, -1.6 + ((i * 0.53) % 1.4), 0.9));
        H.st = B.dyn(B.grp(0, 0, 0, 0, 1)); for (let i = 0; i < 3; i++) { const q = B.box(0.56, 0.13, 0.42, i % 2 ? "#2a9098" : TEAL, (i % 2) * 0.04, i * 0.14, 0, { in: H.st }); B.box(0.5, 0.09, 0.4, "#fffaf0", 0.05, i * 0.14 + 0.02, 0.02, { in: H.st }); }
        H.pg = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(1.5, 2.0, page(B, 1.5, 2.0), 0, 0, 0, { in: H.pg, d: 0.05 }); H.ul = [...Array(5)].map((_, i) => B.dyn(B.box(1.2, 0.1, 0.02, "#ffe23a", 0, 0.62 - i * 0.29, 0.035, { in: H.pg }))); H.pen = B.dyn(B.grp(0, 0, 0.12, 0, 1, H.pg)); const p = B.cyl(0.05, 0.05, 0.6, "#ffcf1a", 0, 0, 0, { in: H.pen }); p.rotation.z = -0.6; p.position.set(0.2, 0.26, 0); 
        B.lamp(0, 3.6, 1.2, "#fff0d0", 1.3, 10); B.lamp(-2.5, 2.8, -1, "#ffd8a0", 0.7, 6);
      },
      // magazine newsroom at night
      news: (B) => {
        B.set.room({ style: "office", wall: "plaster:#4a5a86", floor: "floor:#6a4630", trim: false, w: 8, d: 6, h: 3.8, door: false, ceil: "plaster:#3a4668" });
        for (const x of [-2.4, 0, 2.4]) { B.plate(1.9, 1.9, "glass:#2a3a66:lit", x, 2.2, -2.96, { d: 0.05, edge: "#c8b890" }); }
        B.prop.desk({ x: 0, z: -0.8, w: 2.6, col: "floor:#8a5230" }); B.prop.lamp({ x: -1.05, y: 0.81, z: -0.9, kind: "desk", col: "#2f8a5a", intensity: 3, dist: 5 });
        for (let i = 0; i < 6; i++) B.box(0.5, 0.05, 0.36, i % 2 ? "#fffaf0" : "#e0d8c4", 0.95 + (i % 3) * 0.03, 0.81 + i * 0.05, -0.85, { ry: i * 0.1 });
        for (const x of [-3.2, 3.2]) { B.box(0.9, 1.5, 0.6, "metal:#7a8494", x, 0, -2.5); for (let i = 0; i < 3; i++) B.box(0.78, 0.4, 0.04, "#8f9aac", x, 0.08 + i * 0.47, -2.18); }
        H.fp = B.dyn(B.grp(0, 0, 0, 0, 1)); B.plate(1.5, 2.0, page(B, 1.5, 2.0, "23%", "* may be different"), 0, 0, 0, { in: H.fp, d: 0.03 });
        H.mg = B.dyn(B.grp(0, 0, 0, 0, 1)); const rg = new B.THREE.Mesh(new B.THREE.TorusGeometry(0.62, 0.07, 12, 40), B.mat(GOLD)); H.mg.add(rg); const hd = B.cyl(0.08, 0.09, 0.8, "#5a2a1a", 0, 0, 0, { in: H.mg }); hd.rotation.z = 0.7; hd.position.set(0.74, -0.86, 0);
        const lens = new B.THREE.Mesh(new B.THREE.CircleGeometry(0.6, 40), new B.THREE.MeshBasicMaterial({ map: (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 768; const c = cv.getContext("2d"); c.fillStyle = "#f2fbff"; c.fillRect(0, 0, 768, 768); c.fillStyle = INK; c.textAlign = "center"; c.font = "bold 130px Georgia"; c.fillText("* may be", 384, 350); c.fillText("different", 384, 510); const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; })() })); lens.position.z = 0.02; H.mg.add(lens);
        B.lamp(0.3, 2.9, 0.8, "#ffdca8", 1.2, 8);
      },
      // audit room: walls of drawers, a giant ledger on a table
      audit: (B) => {
        B.set.room({ style: "modern", wall: "concrete:#c4d2d8", floor: "tiles:#e4eaee:#b4c4cc", w: 9, d: 7, h: 4.4, door: false, trim: false });
        for (let c = 0; c < 9; c++) for (let r = 0; r < 6; r++) { B.box(0.92, 0.6, 0.12, (c + r) % 2 ? "#5f8896" : "#6f9aa8", -4 + c, 0.1 + r * 0.66, -3.4); B.box(0.26, 0.05, 0.06, "#e8d48a", -4 + c, 0.36 + r * 0.66, -3.32); }
        B.box(3.2, 0.12, 1.7, "planks:#7a4a2c", 0, 0.8, -1.2); for (const sx of [-1.4, 1.4]) B.box(0.14, 0.8, 1.4, "planks:#5a3420", sx, 0, -1.2);
        const L = (H.led = B.dyn(B.grp(0, 0.92, -1.2, 0, 1))); L.rotation.x = 0; B.box(1.25, 0.12, 1.4, "#8a2a34", 0.66, 0, 0, { in: L }); B.box(1.15, 0.1, 1.3, "#fffaf0", 0.64, 0.06, 0, { in: L }); H.cov = B.dyn(B.grp(0, 0.18, 0, 0, 1, L)); B.box(1.25, 0.08, 1.4, "#8a2a34", 0.66, 0, 0, { in: H.cov }); B.box(1.12, 0.03, 1.28, "#fffaf0", 0.64, -0.03, 0, { in: H.cov });
        H.card = B.dyn(B.grp(0, 0, 0, 0, 1)); B.box(2.0, 1.7, 0.12, "#2a2430", 0, -0.85, -0.07, { in: H.card }); H.num = ["23", "19", "16", "12", "10", "9"].map((t) => B.dyn(B.plate(1.8, 1.5, fit(B, t + "%", t === "9" ? "#fff0d0" : CREAM, t === "9" ? RED : INK, 1.8, 1.5), 0, 0, 0.02, { in: H.card, d: 0.03 }))); B.box(1.85, 0.03, 0.05, "#2a2430", 0, -0.015, 0.03, { in: H.card });
        B.lamp(0, 3.6, 0.8, "#fffaf0", 1.0, 10);
      },
      // seaside promenade, everything runs along x: bus stop, yellow bus, podium at x=26, marathon sign at x=52
      run: (B) => {
        B.ground("sand:#f4dca4", 500, 500); const w = new B.THREE.Mesh(new B.THREE.PlaneGeometry(500, 200), B.mat("water")); w.rotation.x = -PI / 2; w.position.set(20, 0.04, -112); B.G.add(w); B.box(700, 4, 1, "#8fc4e4", 30, -0.5, -118, { cast: false }); for (const [x, q] of [[8, 1], [44, 1.3], [80, 1]]) B.ball(16 * q, "#86b8b0", x, -1, -116, { sy: 0.36, seg: 20, cast: false });
        B.box(160, 0.06, 4.2, "asphalt", 30, 0, 0, { cast: false }); for (let i = 0; i < 40; i++) B.box(1.4, 0.02, 0.12, "#fff4d0", -30 + i * 3.4, 0.06, -0.9, { cast: false }); B.box(160, 0.16, 1.4, "tiles:#f0b8a0:#f8dcc8", 30, 0, -3.0, { cast: false });
        for (let i = 0; i < 16; i++) B.prop.tree({ kind: "palm", x: -20 + i * 6.3, z: -4.8, ry: i, s: 0.85 }); for (let i = 0; i < 5; i++) { const x = -8 + i * 17; B.cone(1.5, 0.8, i % 2 ? "#ff7a6a" : "#4ac0c8", x, 1.7, -8, { seg: 10 }); B.cyl(0.05, 0.05, 1.9, "#fff", x, 0, -8); }
        const b = (H.bus = B.dyn(B.grp(0, 0, -1.0, 0, 1))); B.box(6.2, 2.1, 2.0, "#ffc42a", 0, 0.45, 0, { in: b }); B.box(6.3, 0.18, 2.06, RED, 0, 1.1, 0, { in: b }); for (let i = 0; i < 5; i++) B.plate(0.9, 0.75, "#a8dcf0", -2.3 + i * 1.1, 1.85, 1.02, { in: b, d: 0.03 }); B.plate(0.8, 0.3, fit(B, "BUS", INK, GOLD, 0.8, 0.3), 2.5, 2.35, 1.03, { in: b, d: 0.02 }); for (const x of [-2, 2]) { const q = B.cyl(0.45, 0.45, 0.3, "#2a262e", 0, 0, 0, { in: b, rx: PI / 2, seg: 18 }); q.position.set(x, 0.45, 0.95); }
        for (const [x, h, t, z] of [[25.05, 0.45, "2", 0], [26, 0.8, "1", 0.02], [26.95, 0.3, "3", 0]]) { B.box(0.94, h, 0.9, "#fffaf0", x, 0.06, z); B.plate(0.36, Math.min(0.42, h - 0.04), fit(B, t, "#fffaf0", RED, 0.36, 0.42), x, 0.06 + h / 2, z + 0.46, { d: 0.02, edge: "#fffaf0" }); }
        for (const sx of [-1.45, 1.45]) B.cyl(0.07, 0.07, 3.6, "#fff", 52 + sx, 0, -1.6); B.plate(3.1, 0.85, fit(B, "MARATHON", NAVY, CREAM, 3.1, 0.85, 1), 52, 3.3, -1.55, { d: 0.08 }); B.plate(1.9, 0.5, fit(B, "26 MILES", RED, CREAM, 1.9, 0.5), 52, 2.6, -1.55, { d: 0.06 });
        B.plate(1.5, 0.5, fit(B, "MILE 1", CREAM, INK, 1.5, 0.5, 1), 62, 1.7, -1.6, { d: 0.05 }); B.cyl(0.06, 0.06, 1.5, "#8a5a34", 62, 0, -1.62);
      },
      // coral stage: ten stacked years; an elastic "23%" banner that belongs to two of them
      stack: (B) => {
        B.set.stage({ floor: "#ffe2c0", back: "#f0785a", r: 16 }); H.yr = [];
        for (let i = 0; i < 10; i++) { const g = B.dyn(B.grp(0, i * 0.56, 0, 0, 1)), hot = i === 7 || i === 8; B.box(3.0, 0.52, 1.2, hot ? GOLD : "#f6ecd8", 0, 0, 0, { in: g }); B.plate(0.95, 0.4, fit(B, String(1984 + i), hot ? GOLD : "#f6ecd8", INK, 0.95, 0.4), -0.95, 0.26, 0.62, { in: g, d: 0.02, edge: hot ? GOLD : "#f6ecd8" }); H.yr.push(g); }
        H.ban = B.dyn(B.plate(1.8, 1.0, fit(B, "23%", RED, "#fff8e4", 1.8, 1.0), 0.5, 4.46, 0.7, { d: 0.08, edge: "#9a2028" })); H.pin = [0, 1].map(() => B.dyn(B.box(2.0, 0.1, 0.16, "#5a1a20", 0.5, 0, 0.7)));
        for (const x of [-1.0, 2.0]) H["cr" + x] = B.dyn(B.box(0.9, 1.0, 0.9, "planks:#b87a48", x, 0, 1.4)); B.lamp(0, 5, 6, "#fff4e0", 0.8, 16);
      },
    },
    shots: (() => {
      const SUN = K.light("golden", { hemi: 1.45, skyTop: "#5a9ae0", skyHor: "#ffe2a8", fog: "#f4e0b8" }), DAY = K.light("spring", { hemi: 1.45 });
      const GLOOM = K.light("storm", { hemi: 1.4 });
      const BASE = K.light("interior", { hemi: 1.45 }), SPOT = K.light("lamp", { hemi: 0.75 });
      const SHOP = K.light("interior", { hemi: 1.55, tint: [1.02, 1.01, 0.98] }), NEWS = K.light("lamp", { hemi: 1.35, tint: [0.98, 0.98, 1.02] }), AUD = K.light("office", { hemi: 1.6 });
      const SEA = K.light("noon", { hemi: 1.5 }), HOT = K.light("desert", { hemi: 1.45 }), CORAL = K.backdrop("#f0785a", { hemi: 1.45 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      // tractor pose; returns a local->world mapper
      const tractor = (f, x, z, ry = 0, spin = 1) => { H.tr.position.set(x, 0.03 * Math.abs(Math.sin(f * 0.7)) * spin, z); H.tr.rotation.y = ry; H.wh.forEach((w) => (w.rotation.x = f * 0.25 * spin)); const c = Math.cos(ry), s = Math.sin(ry); return (lx, ly, lz) => ({ x: x + lx * c + lz * s, y: ly + H.tr.position.y, z: z - lx * s + lz * c }); };
      const crew = (S, f, P, ex = ["laugh", "grin", "laugh"], pr = ["up", "fists", "up"]) => { const b = (k) => 0.1 * Math.abs(Math.sin(f * 0.32 + k)); [["rose", -1.0], ["teal", 0], ["lila", 1.0]].forEach(([id, lx], i) => { const q = P(lx, 1.58 + b(i * 1.1), -1.7); S.actor(id, { ...q, expr: ex[i], prop: pr[i], tilt: 4 * Math.sin(f * 0.3 + i) }); }); };
      const drv = (S, P, expr = "grin") => S.actor("farm", { ...P(0, 0.62, -0.35), expr, mode: "sit" });
      const hz = (f) => -7 + 7.5 * E.easeOut(E.prog(f, -10, 60)), hookCam = (f) => { const k = E.ss(E.prog(f, 0, 60)); return { p: [2.6 - 1.7 * k, 1.5 + 0.7 * k, 5.4 + 3.4 * k], t: [0, 2.5 + 0.1 * k, hz(f) - 0.8], fov: 44 }; };
      const quilt = (n) => H.sq.forEach((s, i) => (s.visible = i < n)), pc = (i) => H.sc.forEach((s, k) => (s.visible = k === i));
      const base = (n = 0, s = 0) => { quilt(n); pc(s); };
      const shop = (o = {}) => { H.rain.forEach((r) => (r.visible = !!o.rain)); H.st.visible = !!o.st; H.pg.visible = !!o.pg; H.big.visible = o.big !== false; H.ten.visible = o.ten !== false; };
      const news = (o = {}) => { H.fp.visible = !!o.fp; H.mg.visible = !!o.mg; };
      const nums = (k) => H.num.forEach((n, i) => (n.visible = i === k));
      const w23 = W(10, "Twenty-three"), wTwo = W(10, "two"), wStr = W(10, "stretched"), wTen = W(10, "ten.");
      const elastic = (k) => { const top = 4.98, h = 1.0 + 4.0 * k; H.ban.scale.y = h; H.ban.position.y = top - h / 2; H.pin[0].position.y = top; H.pin[1].position.y = top - h - 0.05; };
      const wWhen = W(12, "when?"), wNine = W(6, "nine.");

      return [
        // 0 · Small-town ladies beat the: parade tractor roars at the camera
        { set: "town", f: 0, light: SUN, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { const P = tractor(f, 0, hz(f)); crew(S, f, P); drv(S, P); S.sfx("whoosh", 1); S.kick(4, 0.05); for (let i = 0; i < 3; i++) S.pop("puff", 3 + i * 14, 24, { x: (i - 1) * 1.6, y: 0.5, z: hz(f) + 0.6, w: 1.1, h: 0.7, sfx: false }); S.pop("confetti", 4, 44, { x: 0, y: 3.3, z: hz(f) - 0.6, w: 3.4, h: 2.0 }); titled(S, hookCam(f), "THEY BEAT WALL STREET?"); } },
        // 1 · stock market.: the cheering ladies, close
        { set: "town", word: [0, "stock"], light: SUN, coc: 6, cam: CAM.fit([0, 2.75, -1.2], { w: 3.5, a0: -14, a1: -4, elev: -4, push: 0.1 }), act: (S, u, f) => { const P = tractor(f, 0, 0.5); H.tr.children.length; crew(S, f, P, ["laugh", "laugh", "grin"], ["fists", "up", "fists"]); drv(S, P); S.pop("stars", W(0, "market."), 20, { x: 0, y: 3.5, z: -0.8, w: 3.0, h: 1.0 }); } },
        // 2 · Then somebody: a reporter's hard look over the lamp
        { set: "news", word: [0, "Then"], trans: "smash", light: NEWS, coc: 9, cam: CAM.fit([0, 1.45, -1.3], { w: 1.8, a0: 10, a1: 2, elev: -2, push: 0.15 }), act: (S, u, f) => { news(); S.actor("rep", { x: 0, z: -1.5, expr: "stern", prop: "chin" }); S.pop("exclaim", W(0, "somebody"), 16, { x: 0.55, y: 2.1, z: -1.2, w: 0.25, h: 0.4 }); } },
        // 3 · checked the math.: the sign swings loose, the smiles go
        { set: "town", word: [0, "checked"], light: GLOOM, coc: 5, cam: CAM.fit([0, 3.0, -1.2], { w: 3.8, a0: 12, a1: 4, elev: -2, push: 0.12 }), act: (S, u, f) => { const P = tractor(f, 0, 0.5, 0, 0), m = W(0, "math."); crew(S, f * 0.2, P, ["shock", "nervous", "shock"], [null, "fists", null]); const k = E.spring(E.prog(f, m - 4, m + 14)); H.arch.rotation.z = -0.42 * k; H.arch.position.y = 4.35 - 0.3 * k; S.kick(m, 0.1); S.pop("question", W(0, "checked") + 2, 32, { x: 1.55, y: 3.5, z: -0.6, w: 0.45, h: 0.6 }); S.pop("sweat", m, 18, { x: -0.6, y: 3.5, z: -0.7, w: 0.25, h: 0.3 }); } },
        // 4 · It's the nineteen nineties,: wide over the corn
        { set: "town", word: [1, "It's"], trans: "whip", dir: 1, light: DAY, coc: 0, cam: CAM.move({ p: [3.2, 2.4, 10.5], t: [-1.0, 2.6, -6], fov: 46 }, { p: [1.6, 5.2, 9.5], t: [-2.0, 4.4, -10], fov: 46 }), act: (S, u, f) => { const P = tractor(f, 0.6, -14 + 5 * u); crew(S, f, P); drv(S, P); S.pop("label", W(1, "nineties,") - 3, 40, { x: 0.35, y: 5.3, z: 0, w: 2.6, h: 0.8, text: "1990s", bg: CREAM, col: INK, hold: true }); } },
        // 5 · in Beardstown, Illinois.: the water tower
        { set: "town", word: [1, "in"], light: DAY, coc: 0, cam: CAM.move({ p: [-3.6, 2.0, -4.0], t: [-6.2, 7.6, -16], fov: 50 }, { p: [-4.4, 2.6, -4.2], t: [-6.25, 8.2, -16], fov: 47 }), act: (S) => { tractor(0, 8, 30); S.pop("sparks", W(1, "Beardstown,"), 18, { x: -4.4, y: 9.6, z: -13, w: 1.4, h: 1.4 }); } },
        // 6 · You're Bookworm Bill.
        { set: "shop", word: [1, "You're"], trans: "dissolve", light: SHOP, coc: 9, cam: CAM.fit([0, 1.5, -0.6], { w: 1.9, a0: 12, a1: 2, elev: 1, push: 0.12 }), act: (S, u, f) => { shop({ big: false }); S.actor("bill", { x: 0, z: -0.6, expr: f > W(1, "Bill.") ? "grin" : "smile", prop: "paper" }); S.pop("label", W(1, "Bookworm") - 2, 60, { x: 0, y: 2.3, z: -0.4, w: 1.4, h: 0.24, text: "YOU: BOOKWORM BILL", bg: RED, col: CREAM, hold: true }); } },
        // 7 · An investment club,: church basement, pie night
        { set: "base", word: [2, "An"], trans: "whip", dir: -1, light: BASE, cam: CAM.fit([0, 1.35, -1.4], { w: 3.5, a0: -16, a1: -4, elev: 7, push: 0.1 }), act: (S, u, f) => { base(); [["rose", -1.05, "laugh", "hold"], ["teal", 0.02, "smile", "paper"], ["lila", 1.08, "grin", "chin"]].forEach(([id, x, e, p]) => S.actor(id, { x, z: -1.8, expr: e, prop: p })); S.pop("label", W(2, "investment"), 50, { x: 0, y: 2.62, z: -1.5, w: 2.3, h: 0.34, text: "INVESTMENT CLUB", bg: NAVY, col: GOLD, hold: true }); } },
        // 8 · average age about seventy,: one of them flexes
        { set: "base", word: [2, "average"], light: BASE, coc: 9, cam: CAM.fit([0, 1.45, -1.5], { w: 1.75, a0: 10, a1: 0, elev: 0, push: 0.12 }), act: (S, u, f) => { base(); S.actor("rose", { x: 0, y: 0.06 * Math.abs(Math.sin(f * 0.35)), z: -1.6, expr: "grin", prop: "fists" }); S.pop("label", W(2, "seventy,") - 3, 40, { x: 0, y: 2.2, z: -1.3, w: 1.15, h: 0.28, text: "AVERAGE AGE: 70", bg: "#e0608a", col: CREAM, hold: true }); S.pop("stars", W(2, "about"), 22, { x: 0, y: 1.9, z: -1.9, w: 1.4, h: 0.8 }); } },
        // 9 · says it makes twenty-three percent a year,: the beige computer glows 23%
        { set: "base", word: [2, "says"], light: BASE, coc: 8, cam: CAM.fit([2.35, 1.5, -2.0], { w: 2.3, a0: 4, a1: -8, elev: 3, push: 0.2 }), act: (S, u, f) => { base(); S.actor("teal", { x: 1.65, z: -1.95, expr: f > W(2, "twenty-three") ? "laugh" : "smile", prop: "point", look: 0.6 }); S.pop("impact", W(2, "twenty-three"), 46, { x: 2.65, y: 2.35, z: -1.7, w: 1.3, h: 0.62, text: "23%!", hold: true }); S.pop("sparks", W(2, "percent"), 16, { x: 2.6, y: 1.5, z: -1.8, w: 0.9, h: 0.7 }); } },
        // 10 · for ten years.: the quilt counts to ten
        { set: "base", word: [2, "for"], light: BASE, steady: true, coc: 6, cam: CAM.fit([0, 1.5, -3.2], { w: 3.75, a0: 0, a1: 0, elev: 0, push: 0.05 }), act: (S, u, f) => { const s = S.a + 1, n = E.clamp(Math.floor((f - s) / 2.2) + 1, 0, 10); base(n); for (let i = 0; i < 10; i += 2) S.sfx("pop", s + Math.round(i * 2.2)); S.actor("lila", { x: -0.85, y: -0.55, z: -2.4, expr: "laugh", prop: "up", look: 0.3 }); S.actor("rose", { x: 0.85, y: -0.55, z: -2.4, expr: "grin", prop: "up", look: -0.3 }); } },
        // 11 · The whole market made about fifteen.: the tractor overtakes the market
        { set: "town", word: [3, "The"], trans: "whip", dir: 1, light: DAY, coc: 3, cam: (u, lf, f) => { const x = -2 + 5 * u; return { p: [x + 0.4, 2.2, 10.2], t: [x, 2.1, -1], fov: 46 }; }, act: (S, u, f) => { const mx = -2 + 5 * u, tx = mx - 6 + 8.2 * E.ss(E.prog(f, S.a + 6, W(3, "fifteen.") + 12)); const P = tractor(f, tx, -1.6, PI / 2); [["rose", -1.0], ["teal", -1.9], ["lila", -2.8]].forEach(([id, lz], i) => S.actor(id, { ...P(0.0, 1.58 + 0.08 * Math.abs(Math.sin(f * 0.3 + i)), lz), expr: "laugh", prop: "up" })); S.actor("farm", { ...P(0, 0.62, -0.2), expr: "grin", mode: "sit" });
          S.actor("mkt", { x: mx, z: 0.9, expr: "pained", mode: "march", side: true, phase: f * 0.05 }); S.fx("label", { x: mx, y: 2.35, z: 1.0, w: 2.2, h: 0.42, text: f >= W(3, "fifteen.") - 2 ? "THE MARKET: 15%" : "THE MARKET", bg: "#4a4e56", col: CREAM }); S.sfx("pop", W(3, "fifteen.")); S.fx("label", { x: tx - 1.9, y: 4.25, z: -1.2, w: 1.6, h: 0.6, text: "23%", bg: GOLD, col: INK }); } },
        // 12 · Their book sells: the giant bestseller
        { set: "shop", word: [4, "Their"], trans: "whip", dir: -1, light: SHOP, cam: CAM.fit([0, 1.9, -2.0], { w: 3.0, a0: -18, a1: -4, elev: 3, push: 0.1 }), act: (S, u, f) => { shop(); S.kick(W(4, "book"), 0.05); H.big.scale.setScalar(0.4 + 0.6 * E.back(E.prog(f, S.a, S.a + 12))); S.pop("stars", W(4, "book"), 22, { x: 0, y: 3.3, z: -1.7, w: 2.4, h: 0.9 }); } },
        // 13 · eight hundred thousand copies.: it rains books
        { set: "shop", word: [4, "eight"], light: SHOP, coc: 4, cam: CAM.fit([0, 1.7, -1.2], { w: 3.6, a0: 6, a1: -4, elev: 8, push: 0.05 }), act: (S, u, f) => { shop({ rain: true }); H.rain.forEach((r, i) => { const t = ((f - S.a) * 0.11 + i * 0.41) % 5; r.position.y = 4.8 - t; r.rotation.z = t * 1.3 + i; r.rotation.x = t * 0.8; }); S.actor("bill", { x: -0.75, z: -0.5, expr: "shock", prop: "up" }); S.actor("kid", { x: 0.75, z: -0.4, expr: "laugh", prop: "up" }); S.pop("label", W(4, "hundred"), 50, { x: 0, y: 2.55, z: -0.3, w: 2.3, h: 0.46, text: "800,000 SOLD", bg: RED, col: CREAM, hold: true }); } },
        // 14 · You buy three,
        { set: "shop", word: [4, "You"], light: SHOP, coc: 9, cam: CAM.fit([0, 1.4, -0.4], { w: 1.8, a0: -10, a1: 0, elev: 2, push: 0.1 }), act: (S, u, f) => { shop({ st: true, big: false }); const k = E.back(E.prog(f, S.a, S.a + 8)); H.st.position.set(0.02, 0.5 + 0.28 * k, -0.02); S.actor("bill", { x: 0, z: -0.45, expr: "laugh", prop: "hold" }); S.pop("word", W(4, "three,") - 2, 26, { x: 0.55, y: 2.15, z: -0.1, w: 0.6, h: 0.45, text: "x3", col: GOLD, hold: true }); } },
        // 15 · and underline everything.: highlighter all over the page
        { set: "shop", word: [4, "and"], light: SHOP, steady: true, coc: 10, cam: CAM.fit([0, 1.6, 1.2], { w: 1.75, a0: 8, a1: -2, elev: 4, push: 0.1 }), act: (S, u, f) => { shop({ pg: true }); H.pg.position.set(0, 1.6, 1.2); const k = E.prog(f, S.a, W(4, "everything.") + 14) * 5; H.ul.forEach((q, i) => { const e = E.clamp(k - i); q.visible = e > 0.01; q.scale.x = Math.max(0.01, e); q.position.x = -0.6 + 0.6 * e; }); const i = Math.min(4, Math.floor(k)), e = k >= 5 ? 1 : k - i; H.pen.position.set(-0.6 + 1.2 * e, 0.62 - i * 0.29, 0.1); for (let j = 0; j < 5; j++) S.sfx("whoosh", S.a + 2 + j * 9); } },
        // 16 · Then a magazine reporter
        { set: "news", word: [5, "Then"], trans: "whip", dir: 1, light: NEWS, cam: CAM.fit([0, 1.45, -1.0], { w: 2.9, a0: 20, a1: 6, elev: 5, push: 0.12 }), act: (S, u, f) => { news(); S.actor("rep", { x: 0, z: -1.45, expr: "neutral", prop: "paper" }); S.pop("label", W(5, "reporter") - 3, 40, { x: 0, y: 2.4, z: -1.2, w: 1.35, h: 0.28, text: "REPORTER", bg: NAVY, col: GOLD, hold: true }); } },
        // 17 · reads the small print,: magnifier slides over the footnote
        { set: "news", word: [5, "reads"], light: NEWS, steady: true, coc: 9, cam: CAM.fit([0, 1.1, 1.0], { w: 2.1, a0: -6, a1: 2, elev: 2, push: 0.14 }), act: (S, u, f) => { news({ fp: true, mg: true }); H.fp.position.set(0, 1.55, 0.9); const k = E.ss(E.prog(f, S.a, W(5, "print,") - 2)); H.mg.position.set(0.55 - 0.52 * k, 1.9 - 0.98 * k, 1.15); S.sfx("whoosh", S.a + 3); S.pop("exclaim", W(5, "print,"), 14, { x: 0.6, y: 1.8, z: 1.3, w: 0.25, h: 0.4 }); } },
        // 18 · and raises an eyebrow.
        { set: "news", word: [5, "and"], light: NEWS, coc: 10, cam: CAM.fit([0, 1.5, -1.3], { w: 1.45, a0: -8, a1: 0, elev: 0, push: 0.2 }), act: (S, u, f) => { news(); S.actor("rep", { x: 0, z: -1.4, expr: "stern", prop: "chin", headTilt: 7 * E.ss(E.prog(f, W(5, "raises"), W(5, "eyebrow."))) }); S.say("Hmm...", W(5, "raises"), 40, { x: 0.32, y: 2.2, z: -1.1, w: 0.75, h: 0.36, tail: "left" }); } },
        // 19 · Auditors reopen the books.: a giant ledger flips open
        { set: "audit", word: [6, "Auditors"], trans: "dissolve", light: AUD, cam: CAM.fit([0, 1.5, -1.4], { w: 2.9, a0: 12, a1: -2, elev: 16, push: 0.08 }), act: (S, u, f) => { H.card.visible = false; const k = E.easeIn(E.prog(f, W(6, "reopen") - 2, W(6, "books.") + 2)); H.cov.rotation.z = PI * k; S.actor("aud1", { x: -0.72, z: -2.35, expr: "stern", prop: "point", look: 0.4 }); S.actor("aud2", { x: 0.72, z: -2.35, expr: "stern", prop: "chin", look: -0.4 }); S.kick(W(6, "books.") + 2, 0.09); S.pop("puff", W(6, "books.") + 2, 20, { x: -0.6, y: 1.25, z: -0.4, w: 1.6, h: 0.8 }); } },
        // 20 · The real number is nine.: the flip card rattles down
        { set: "audit", word: [6, "The", 1], light: AUD, steady: true, coc: 8, cam: CAM.fit([0, 1.75, 0.2], { w: 2.5, a0: -8, a1: 0, elev: 2, push: 0.12 }), act: (S, u, f) => { H.card.position.set(0, 1.9, 0.1); const s = S.a + 4, k = f >= wNine ? 5 : Math.min(4, Math.max(0, Math.floor(((f - s) / Math.max(1, wNine - s)) * 5))); nums(k); for (let i = 1; i < 5; i++) S.sfx("tap", s + Math.round((i * (wNine - s)) / 5)); S.kick(wNine, 0.14); S.pop("burst", wNine, 14, { x: 0, y: 1.9, z: 0.02, w: 3.0, h: 2.6, sfx: "kick" }); S.pop("label", wNine + 2, 30, { x: 0, y: 3.0, z: 0.3, w: 1.5, h: 0.36, text: "NOT 23%", bg: RED, col: CREAM, hold: true }); } },
        // 21 · So did the ladies cheat?: the interrogation lamp
        { set: "base", word: [7, "So"], trans: "smash", light: SPOT, coc: 8, cam: CAM.fit([0, 1.45, -1.6], { w: 2.5, a0: -10, a1: 2, elev: 2, push: 0.16 }), act: (S, u, f) => { base(); S.actor("lila", { x: 0.62, z: -1.9, expr: "nervous", prop: "fists", look: -0.2 }); S.actor("rose", { x: -0.62, z: -1.9, expr: "nervous", look: 0.2 }); S.pop("question", W(7, "cheat?") - 3, 24, { x: 0, y: 2.35, z: -1.5, w: 0.5, h: 0.65, hold: true }); S.pop("sweat", W(7, "ladies"), 22, { x: 1.0, y: 1.95, z: -1.6, w: 0.22, h: 0.28, sfx: false }); } },
        // 22 · Nope.
        { set: "base", word: [8, "Nope."], light: BASE, coc: 8, cam: CAM.fit([0, 1.45, -1.6], { w: 2.4, a0: 2, a1: 4, elev: 2, push: 0.06 }), act: (S, u, f) => { base(); S.actor("lila", { x: 0.62, z: -1.9, expr: "relief", prop: "shrug" }); S.actor("rose", { x: -0.62, z: -1.9, expr: "relief_open", prop: "up" }); S.pop("heart", W(8, "Nope."), 16, { x: 0, y: 2.2, z: -1.5, w: 0.35, h: 0.35 }); } },
        // 23 · The club blamed a computer slip.: smoke from the beige box
        { set: "base", word: [8, "The"], light: BASE, coc: 8, cam: CAM.fit([2.4, 1.5, -2.0], { w: 2.3, a0: 6, a1: -4, elev: 3, push: 0.14 }), act: (S, u, f) => { const q = f >= W(8, "computer"); base(0, q ? 1 : 0); if (q) H.pc.children.length; S.actor("teal", { x: 1.62, z: -1.95, expr: q ? "shock" : "nervous", prop: q ? "fists" : "point", look: 0.6 }); S.kick(W(8, "computer"), 0.07); S.pop("zap", W(8, "computer"), 14, { x: 3.0, y: 2.1, z: -1.8, w: 0.35, h: 0.45 }); for (let i = 0; i < 2; i++) S.pop("smoke", W(8, "computer") + 4 + i * 9, 24, { x: 2.5 + i * 0.3, y: 2.2, z: -1.9, w: 0.7, h: 0.6, rise: 0.4, sfx: i === 0 }); } },
        // 24 · You see, you sprint for a bus.
        { set: "run", word: [9, "You"], trans: "zoom", light: SEA, coc: 2, cam: (u) => { const x = 1 + 7 * u; return { p: [x + 0.6, 1.7, 8.2], t: [x + 0.4, 1.7, -1], fov: 46 }; }, act: (S, u, f) => { const x = 1 + 7 * u; H.bus.position.x = x + 4.4 - 1.0 * E.ss(u); H.bus.position.y = 0.03 * Math.sin(f * 0.9); S.actor("bill", { x: x - 0.3, y: 0.06, z: 1.0, expr: "shock", mode: "march", side: true, phase: f * 0.11, tilt: 9 }); S.say("Wait!", W(9, "sprint") - 2, 26, { x: x + 0.05, y: 2.45, z: 1.1, w: 0.8, h: 0.4, tail: "left" }); S.fx("speed", { x: x - 1.15, y: 1.0, z: 0.9, w: 0.7, h: 0.7 }); S.pop("puff", W(9, "bus.") - 6, 18, { x: x - 0.7, y: 0.25, z: 1.2, w: 0.7, h: 0.4 }); } },
        // 25 · For ten seconds,: level with the bus
        { set: "run", word: [9, "For"], light: SEA, coc: 5, cam: (u) => { const x = 10 + 5 * u; return { p: [x + 1.0, 1.5, 5.4], t: [x, 1.55, 0.2], fov: 44 }; }, act: (S, u, f) => { const x = 10 + 5 * u; H.bus.position.x = x + 1.6 - 1.4 * u; S.actor("bill", { x, y: 0.06 + 0.1 * Math.abs(Math.sin(f * 0.5)), z: 1.0, expr: "grin", mode: "march", side: true, phase: f * 0.14, tilt: 10 }); S.fx("speed", { x: x - 0.85, y: 1.1, z: 0.9, w: 0.7, h: 0.8 }); S.pop("label", W(9, "ten"), 40, { x: x + 0.05, y: 2.35, z: 1.1, w: 1.25, h: 0.36, text: "10 SECONDS", bg: RED, col: CREAM, hold: true }); } },
        // 26 · you're an Olympian.: the podium
        { set: "run", word: [9, "you're"], lead: 3, light: SEA, coc: 7, cam: CAM.fit([26, 1.75, 0], { w: 2.5, a0: -12, a1: 4, elev: -4, push: 0.1 }), act: (S, u, f) => { H.bus.visible = false; S.actor("bill", { x: 26, y: 0.86, z: 0.05, expr: "laugh", prop: "up" }); S.fx("glow", { x: 26, y: 1.9, z: -0.5, w: 2.8, h: 2.8 }); S.pop("confetti", W(9, "Olympian."), 24, { x: 26, y: 2.6, z: 0.3, w: 2.6, h: 1.6 }); S.pop("coin", W(9, "an"), 40, { x: 26.0, y: 1.62, z: 0.35, w: 0.26, h: 0.26, hold: true }); } },
        // 27 · Now call that your: at the marathon arch
        { set: "run", word: [9, "Now"], light: HOT, coc: 5, cam: CAM.fit([52, 2.05, -0.8], { w: 3.5, a0: 14, a1: 2, elev: -2, push: 0.08 }), act: (S, u, f) => { H.bus.visible = false; S.actor("bill", { x: 52, y: 0.06, z: 0.2, expr: "grin", prop: "point", tilt: 4 * Math.sin(f * 0.4) }); } },
        // 28 · marathon speed.: flat on the road at mile one
        { set: "run", word: [9, "marathon"], lead: 3, trans: "smash", light: HOT, coc: 6, cam: CAM.fit([62, 1.15, 0], { w: 2.7, a0: -10, a1: -2, elev: 8, push: 0.1 }), act: (S, u, f) => { H.bus.visible = false; const h = W(9, "speed."); S.actor("bill", { x: 62, y: 0.06, z: 0.3, expr: f >= h ? "dazed" : "pained", mode: "sit", tilt: 8 * Math.sin(f * 0.25) }); S.kick(h, 0.08); S.pop("stars", h, 20, { x: 62, y: 1.35, z: 0.5, w: 0.9, h: 0.4 }); S.pop("sweat", S.a + 3, 26, { x: 62.5, y: 1.1, z: 0.5, w: 0.26, h: 0.3 }); S.pop("puff", h, 18, { x: 61.4, y: 0.3, z: 0.7, w: 1.0, h: 0.5, sfx: false }); } },
        // 29 · Twenty-three percent was two good years.: the banner sits on two gold slabs
        { set: "stack", word: [10, "Twenty-three"], trans: "dissolve", light: CORAL, coc: 3, cam: CAM.move({ p: [1.4, 4.5, 8.6], t: [0, 4.2, 0], fov: 44 }, { p: [0.3, 4.6, 7.8], t: [0, 4.2, 0], fov: 44 }), act: (S, u, f) => { elastic(0); H["cr-1"].visible = H.cr2.visible = false; const g = E.back(E.prog(f, wTwo - 2, wTwo + 8)); for (const i of [7, 8]) { H.yr[i].scale.x = 1 + 0.08 * g; } S.kick(wTwo, 0.04); S.pop("label", wTwo, 60, { x: 0, y: 6.35, z: 0.8, w: 2.3, h: 0.5, text: "2 GOOD YEARS", bg: GREEN, col: CREAM, hold: true }); S.pop("sparks", w23 + 2, 20, { x: 0.5, y: 4.5, z: 1.1, w: 2.0, h: 1.2 }); } },
        // 30 · The book stretched it over ten.: the elastic is hauled down over all ten years
        { set: "stack", word: [10, "The"], light: CORAL, coc: 0, cam: CAM.move({ p: [-1.2, 3.8, 12.4], t: [0, 3.2, 0], fov: 46 }, { p: [0.4, 3.5, 11.6], t: [0, 3.2, 0], fov: 46 }), act: (S, u, f) => { const k = E.ss(E.prog(f, wStr - 4, wTen)), q = f > wTen ? 0.02 * Math.sin((f - wTen) * 1.6) * (1 - E.prog(f, wTen, wTen + 18)) : 0; elastic(k * 0.98 + q); S.sfx("whoosh", wStr); S.kick(wTen, 0.1); S.actor("rose", { x: -1.0, y: 1.0, z: 1.5, expr: k > 0.9 ? "nervous" : "neutral", prop: "up", look: 0.4 }); S.actor("bill", { x: 2.0, y: 1.0, z: 1.45, expr: "shock", look: -0.5 }); S.pop("label", wTen, 40, { x: 0, y: 6.3, z: 0.8, w: 3.0, h: 0.62, text: "\"10 YEARS\"", bg: INK, col: GOLD, hold: true }); } },
        // 31 · That number sat right there on the cover.: readers file past the giant book
        { set: "shop", word: [11, "That"], trans: "whip", dir: 1, light: SHOP, coc: 5, cam: CAM.fit([0, 1.4, -1.8], { w: 3.5, a0: -6, a1: 3, elev: 3, push: 0.12 }), act: (S, u, f) => { shop(); const k = (f - S.a) / 60; S.actor("mkt", { x: -1.12 + 0.12 * k, y: -0.42, z: -1.2, expr: "smile", prop: "paper" }); S.actor("lila", { x: 1.14 - 0.1 * k, y: -0.42, z: -1.2, expr: "grin", prop: "paper" }); S.pop("arrow", W(11, "there") - 2, 36, { x: -1.25, y: 2.3, z: -1.6, w: 0.5, h: 0.9, rot: PI / 2, dir: "down" }); } },
        // 32 · Almost nobody asked:: Bill's penny drops
        { set: "shop", word: [12, "Almost"], light: SHOP, coc: 10, cam: CAM.fit([0, 1.5, -0.3], { w: 1.65, a0: 10, a1: 0, elev: 0, push: 0.2 }), act: (S, u, f) => { shop({ big: false }); const q = f >= W(12, "asked:"); S.actor("bill", { x: 0, z: -0.4, expr: q ? "shock" : "stern", prop: q ? "point" : "chin" }); S.pop("bulb", W(12, "asked:"), 20, { x: 0.45, y: 2.15, z: -0.2, w: 0.35, h: 0.45, sfx: "ding" }); } },
        // 33 · since when?: the sticker drops off: FOR 2 YEARS
        { set: "shop", word: [12, "since"], trans: "smash", light: SHOP, steady: true, coc: 5, cam: CAM.fit([0.05, 1.2, -2.0], { w: 2.4, a0: 6, a1: 0, elev: 1, push: 0.08 }), act: (S, u, f) => { shop(); const k = E.prog(f, wWhen - 4, wWhen + 6); H.ten.rotation.z = -0.5 * E.ss(E.prog(f, S.a, wWhen - 2)) * 0.4 - 1.1 * k; H.ten.position.y = 0.55 - 1.7 * E.easeIn(k); H.ten.position.z = 0.24 + 0.5 * k; S.kick(wWhen + 2, 0.16); S.pop("puff", wWhen + 5, 16, { x: 0.4, y: 0.55, z: -1.4, w: 1.6, h: 0.5 }); S.pop("sparks", wWhen + 2, 16, { x: 0.8, y: 1.3, z: -1.7, w: 0.6, h: 0.5, sfx: false }); } },
        // 34 · question shot
        { set: "shop", word: [13, "Would"], light: SHOP, steady: true, cam: CAM.fit([0, 1.0, -0.2], { w: 2.9, a0: -4, a1: -1, elev: 2, push: 0.03, dy: 0.7 }), act: (S) => { shop({ big: false }); H.best.visible = false; S.actor("bill", { x: 0, z: -0.2, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
