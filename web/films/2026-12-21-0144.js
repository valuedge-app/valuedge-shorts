// "The Gold Came From a River" — Bre-X / Busang, 1993-97. A small Calgary mining stock (about 30 cents) soared to C$286.50
// (split-adjusted, May 1996) and about C$6 billion of market value on reported gold at Busang in the jungle of Borneo; claims rose
// from 30 to 60 to about 70 million ounces; pension funds (Ontario Teachers', Quebec, OMERS) bought in. In March 1997 partner
// Freeport-McMoRan drilled holes beside Bre-X's and found "insignificant" gold; the stock fell about 80% in a day. Crushed core
// samples went downriver by barge to Samarinda and sat for weeks before the assay lab; the Strathcona audit found the samples had been
// salted, and the gold grains were rounded like river-panned gold (Wikipedia; Canadian Encyclopedia; CNN Money; CS Monitor; MINING.COM;
// North of 60 Mining News; NSSC; Business Standard). Invented for illustration: Lucky Lou ("you"), the geologists, the partner's crew,
// the fund managers, the auditor, the metaphor mine, the shaker and the giant bathroom scale, every sign and prop. No real person is
// drawn; the person who salted the bags is never shown (a giant shaker stands in); no logos.
// Worlds: a metaphor GOLD MINE hillside (timber portal, rails, a cart) for the hook and the pension-fund queue; Lucky Lou's 1990s
// Calgary den (wood panels, snowy window, a boxy TV with the stock price, armchair, CALGARY pennant); a Borneo drill camp (palms,
// a red drill rig, core boxes, the partner's yellow check rig beside the old holes); a brown jungle river with a sample barge and a
// stilted warehouse dock (golden day, blue night) and a gold pan at the bank; an assay lab (white tiles, microscope, wall monitor with
// the grains); a teal stage with a giant bathroom scale (mechanism, push-through).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const PI = Math.PI;
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#e2453c", GRN = "#3fcf7a", NAVY = "#1e2a5a", TEAL = "#1f8a8a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k) => `bold ${Math.round(h * k)}px "Arial Black", Arial, sans-serif`;

  // ---- painters ----
  // the den TV: price chart + big price
  const CURVES = { flat: (x) => 0.12 + 0.03 * Math.sin(x * 9), up: (x) => 0.1 + 0.85 * x ** 2.2, crash: (x) => (x < 0.7 ? 0.1 + 0.85 * (x / 0.7) ** 2.2 : x < 0.78 ? 0.95 - 0.8 * ((x - 0.7) / 0.08) : 0.15 - 0.03 * Math.sin(x * 20)) };
  const tvPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? "#10203a"; c.fillRect(0, 0, w, h); ctr(c);
    c.fillStyle = "#9ad8ff"; c.font = font(h, 0.1); c.fillText(q.label ?? "MINING STOCK", w / 2, h * 0.1);
    const fn = CURVES[q.curve ?? "flat"], t = q.t ?? 1, x0 = w * 0.08, x1 = w * 0.92, y0 = h * 0.86, y1 = h * 0.3;
    c.strokeStyle = "#2a3a5a"; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x0, y1 + (i * (y0 - y1)) / 3); c.lineTo(x1, y1 + (i * (y0 - y1)) / 3); c.stroke(); }
    c.strokeStyle = q.lineCol ?? "#5aff9a"; c.lineWidth = 12; c.lineJoin = "round"; c.beginPath();
    for (let i = 0; i <= 60 * t; i++) { const x = i / 60, px = x0 + (x1 - x0) * x, py = y0 - (y0 - y1) * fn(x); i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
    c.fillStyle = q.col ?? "#ffffff"; c.font = font(h, 0.26); c.lineWidth = 10; c.strokeStyle = "#0a0f1a"; c.strokeText(q.big ?? "$0.30", w / 2, h * 0.52); c.fillText(q.big ?? "$0.30", w / 2, h * 0.52);
    if (q.sub) { c.fillStyle = q.subCol ?? GOLD; c.font = font(h, 0.09); c.fillText(q.sub, w / 2, h * 0.94); } };
  // microscope view: rounded, smooth grains
  const scopePaint = (c, w, h, q) => { c.fillStyle = "#0c0c10"; c.fillRect(0, 0, w, h); const r = h * 0.44; c.save(); c.beginPath(); c.arc(w / 2, h / 2, r, 0, PI * 2); c.clip();
    c.fillStyle = "#cfc8b8"; c.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { c.fillStyle = ["#b8b0a0", "#a89e8c", "#d8d2c4"][i % 3]; const a = i * 2.39, d = (i * 37) % 100 / 100; c.fillRect(w / 2 + Math.cos(a) * r * d, h / 2 + Math.sin(a) * r * d, 14, 10); }
    const G = [[-0.35, -0.2, 0.15], [0.25, -0.3, 0.12], [0.05, 0.15, 0.19], [-0.2, 0.38, 0.1], [0.42, 0.25, 0.11], [-0.48, 0.12, 0.08]], k = q.k ?? 1;
    G.forEach(([gx, gy, gr], i) => { if (k * 6 <= i) return; const x = w / 2 + gx * r, y = h / 2 + gy * r, rr = gr * r; const gd = c.createRadialGradient(x - rr * 0.35, y - rr * 0.35, rr * 0.1, x, y, rr);
      gd.addColorStop(0, "#fff6c0"); gd.addColorStop(0.5, "#f2c14e"); gd.addColorStop(1, "#b8841a"); c.fillStyle = gd; c.beginPath(); c.ellipse(x, y, rr, rr * 0.82, i, 0, PI * 2); c.fill();
      c.strokeStyle = "#7a5410"; c.lineWidth = 5; c.stroke(); });
    c.restore(); c.strokeStyle = "#3a3a44"; c.lineWidth = 26; c.beginPath(); c.arc(w / 2, h / 2, r, 0, PI * 2); c.stroke();
    if (q.tag) { ctr(c); c.fillStyle = GOLD; c.font = font(h, 0.08); c.fillText(q.tag, w / 2, h * 0.96); } };
  // the bathroom-scale dial
  const dialPaint = (c, w, h, q) => { c.fillStyle = "#f8f8f4"; c.fillRect(0, 0, w, h); ctr(c); const cx = w / 2, cy = h * 0.55, r = w * 0.4;
    c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.arc(cx, cy, r, PI * 0.85, PI * 2.15); c.stroke();
    for (let i = 0; i <= 10; i++) { const a = PI * 0.85 + (i / 10) * PI * 1.3; c.lineWidth = i % 5 ? 5 : 10; c.beginPath(); c.moveTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82); c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.stroke(); }
    const a = PI * 0.85 + (q.v ?? 0) * PI * 1.3; c.strokeStyle = RED; c.lineWidth = 14; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.arc(cx, cy, 22, 0, PI * 2); c.fill();
    c.fillStyle = q.col ?? INK; c.font = font(h, 0.13); c.fillText(q.text ?? "", cx, h * 0.86); c.fillStyle = "#5a5a66"; c.font = font(h, 0.08); c.fillText("THE LAB", cx, h * 0.12); };

  // ---- builders ----
  const rig = (B, x, z, col, o = {}) => { const g = B.dyn(B.grp(x, 0, z, o.ry ?? 0, o.s ?? 1)); const hgt = 4.4;
    for (const [lx, lz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) B.cyl(0.06, 0.06, hgt, col, lx, 0, lz, { in: g, seg: 8 });
    for (let y = 0.8; y < hgt; y += 0.9) { B.box(1.25, 0.06, 0.06, col, 0, y, -0.6, { in: g }); B.box(1.25, 0.06, 0.06, col, 0, y, 0.6, { in: g }); B.box(0.06, 0.06, 1.25, col, -0.6, y, 0, { in: g }); B.box(0.06, 0.06, 1.25, col, 0.6, y, 0, { in: g }); }
    B.box(1.5, 0.25, 1.5, "#3a3a40", 0, hgt, 0, { in: g }); B.box(1.1, 0.7, 0.8, "metal:#5a6a7a", 0.9, 0, 0.2, { in: g });
    const bit = B.dyn(B.grp(0, 0, 0, 0, 1, g)); B.cyl(0.09, 0.09, hgt, "metal:#9aa3ad", 0, 0, 0, { in: bit, seg: 10 }); for (let y = 0.4; y < hgt; y += 0.6) B.box(0.2, 0.08, 0.05, RED, 0.05, y, 0.06, { in: bit });
    return { g, bit }; };
  const sack = (B, x, y, z, s = 1, inG) => { const g = B.grp(x, y, z, 0, s, inG); B.ball(0.22, "#d8c49a", 0, 0.2, 0, { in: g, sy: 1.1 }); B.cone(0.08, 0.14, "#c8b088", 0, 0.42, 0, { in: g }); B.cyl(0.07, 0.07, 0.03, "#7a5232", 0, 0.4, 0, { in: g });
    B.plate(0.3, 0.11, B.textTex("SAMPLE", "#f4efe2", INK, 512, 188), 0, 0.22, 0.245, { in: g, d: 0.005 }); return g; };

  return {
    cast: {
      lou: { jacket: "#c8342c", pants: "#2f4a7a", boots: "#5a3a24", hat: "cowboy", skin: "#f2c8a0", moustache: "#7a4a2a" },
      geo1: { jacket: "#b89a5a", pants: "#5a5040", boots: "#3a2a20", hat: "hardhat", cap: "#f4f4f0", capColor: "#f4f4f0", skin: "#c99067" },
      geo2: { jacket: "#8aa05a", pants: "#4a4a3a", boots: "#3a2a20", hat: "hardhat", cap: "#f4f4f0", capColor: "#f4f4f0", skin: "#f0c8a0" },
      crew: { jacket: "#3a5a8a", pants: "#2a2e3a", boots: "#2a2018", hat: "hardhat", cap: "#f2a02a", capColor: "#f2a02a", skin: "#a8704a" },
      fm1: { jacket: "#2a2e3a", pants: "#2a2e3a", boots: "#111114", hat: "hair", hair: "#3a2a1a", skin: "#e8b48a", buttons: "#c8c8d0" },
      fm2: { jacket: "#5a4a6a", dress: "#5a4a6a", pants: "#2a2e3a", boots: "#111114", hat: "hair", hair: "#b8b8b8", skin: "#f2d0b0" },
      aud: { jacket: "#f4f4f0", pants: "#3a4a5a", boots: "#2a2a30", hat: "hair", hair: "#1a1418", skin: "#8a5a3a", buttons: "#9aa3ad" },
    },
    sets: {
      // metaphor gold mine: a rocky hill with a timber portal, rails toward camera, a cart of gold (and the grey rocks under it)
      mine: (B) => {
        B.set.landscape({ kind: "desert", seed: 31, clear: 14, count: 10 });
        B.ball(9, "concrete:#8a6a4a", 0, -3.5, -14, { sy: 0.9, seg: 24 }); B.ball(6, "concrete:#7a5e44", -8, -2, -12, { sy: 0.8, seg: 20 }); B.ball(6, "concrete:#7a5e44", 8, -2.2, -13, { sy: 0.8, seg: 20 });
        B.box(3.0, 3.2, 0.5, "#0a0806", 0, 0, -5.9); // tunnel mouth
        for (const sx of [-1, 1]) B.box(0.35, 3.4, 0.4, "planks:#7a5232", sx * 1.65, 0, -5.6); B.box(3.8, 0.4, 0.45, "planks:#7a5232", 0, 3.3, -5.6);
        B.plate(3.6, 0.7, B.textTex("$6 BILLION GOLD MINE", "#f2c14e", INK, 1024, 199), 0, 4.15, -5.5, { d: 0.06, edge: "#5a3a24" });
        for (const sx of [-0.45, 0.45]) B.box(0.06, 0.06, 22, "metal:#8a8a90", sx, 0, 4.5); for (let z = -6; z < 15; z += 0.6) B.box(1.3, 0.05, 0.16, "planks:#6a4a2a", 0, -0.02, z);
        H.cart = B.dyn(B.grp(0, 0, -4, 0, 1)); B.box(1.1, 0.7, 1.4, "metal:#6a5040", 0, 0.18, 0, { in: H.cart }); for (const sx of [-0.45, 0.45]) for (const sz of [-0.45, 0.45]) B.cyl(0.14, 0.14, 0.08, "#2a2a30", sx + Math.sign(sx) * 0.12, 0.14, sz, { in: H.cart, rz: PI / 2, seg: 14 });
        H.gold = B.dyn(B.grp(0, 0.9, 0, 0, 1, H.cart)); for (let i = 0; i < 9; i++) B.ball(0.2, "#f2c14e", -0.3 + (i % 3) * 0.3, 0.02 * (i % 2), -0.4 + Math.floor(i / 3) * 0.4, { in: H.gold }); B.ball(0.26, "#ffd85a", 0, 0.15, 0, { in: H.gold });
        H.rocks = [...Array(7)].map((_, i) => B.dyn(B.ball(0.2, "concrete:#8a8a8a", 0, 0.9, 0, { in: H.cart })));
        H.bags = [[-2.6, 1.5], [-2.6, 3.0], [-2.6, 4.5]].map(([x, z]) => B.dyn(B.prop.moneyBag({ x, z, size: 0.8 })));
        H.pens = B.dyn(B.prop.sign({ x: -2.6, z: 0.2, w: 1.7, h: 0.45, text: "PENSION FUNDS", bg: NAVY, fg: GOLD, post: true }));
        B.prop.lamp({ x: 2.0, z: -4.8, kind: "floor" }); B.lamp(0, 2.4, -4.4, "#ffd890", 1.2, 8); B.lamp(0, 6, 6, "#fff0d8", 0.8, 24);
      },
      // Lucky Lou's 1990s Calgary den: wood panels, a snowy window, a boxy TV with the stock, armchair, CALGARY pennant, hockey stick
      den: (B) => {
        B.set.room({ style: "cabin", wall: "panel:#8a5a3a", floor: "carpet:#7a5a3a", w: 8, d: 7, h: 3.4, windows: [-2.4], door: false });
        B.box(1.5, 0.6, 0.7, "planks:#5a3a24", 1.2, 0, -3.0); // TV stand
        B.box(1.3, 0.95, 0.85, "#3a3a40", 1.2, 0.6, -3.05);
        H.tv = live(B, 1.12, 0.78, 1.2, 1.08, -2.6, tvPaint, { frame: "#2a2a30" });
        H.pennant = B.dyn(B.plate(1.2, 0.4, B.textTex("CALGARY", RED, CREAM, 1024, 341), -0.3, 2.45, -3.42, { d: 0.02 }));
        B.box(0.06, 1.5, 0.06, "#c8a060", 3.4, 0, -3.1).rotation.z = 0.2; B.box(0.4, 0.06, 0.12, "#1a1a1a", 3.55, 0.02, -3.1);
        const ch = B.grp(-2.6, 0, -1.6, 0.5, 1); B.box(1.0, 0.45, 0.9, "#4a6a3a", 0, 0, 0, { in: ch }); B.box(1.0, 0.8, 0.22, "#4a6a3a", 0, 0.4, -0.34, { in: ch }); for (const sx of [-0.44, 0.44]) B.box(0.18, 0.62, 0.9, "#3a5a2e", sx, 0.0, 0, { in: ch });
        B.prop.rug({ x: 0, z: -0.8, w: 3.2, d: 2.2, col: "#a8402a" }); B.prop.plant({ x: -3.3, z: -3.0 }); B.prop.lamp({ x: -1.7, z: -3.0, kind: "floor" });
        H.paper = B.dyn(B.prop.poster({ x: 2.6, y: 1.5, z: -3.44, w: 0.7, h: 0.9, text: "GOLD!", bg: "#fbf3dc", fg: "#c8942a" }));
        B.lamp(0, 2.9, 0.5, "#ffe0b0", 1.2, 9); B.lamp(1.2, 1.2, -1.8, "#9ad8ff", 0.6, 3);
      },
      // Borneo drill camp: palms, ferns, a red drill rig, core boxes, old hole markers, the partner's yellow check rig
      camp: (B) => {
        B.box(200, 0.2, 200, "grass", 0, -0.2, 0); B.box(14, 0.02, 10, "dirt", 0, -0.01, -1);
        for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 7 + ((i * 37) % 23); B.prop.tree({ x: Math.cos(a) * r, z: Math.sin(a) * r - 6, kind: "palm", s: 1.0 + (i % 3) * 0.25, ry: i }); }
        for (let i = 0; i < 16; i++) { const a = i * 1.7, r = 6 + (i % 5); B.prop.bush({ x: Math.cos(a) * r, z: Math.sin(a) * r - 4 }); }
        for (let i = 0; i < 6; i++) B.prop.mountain({ x: -120 + i * 50, z: -130, r: 30, h: 26, col: "#3a6a4a" });
        H.rig = rig(B, -1.4, -2.4, RED);
        for (let i = 0; i < 4; i++) B.prop.crate({ x: 1.2 + (i % 2) * 0.62, y: Math.floor(i / 2) * 0.5, z: -1.6, size: 0.5, label: "CORE", col: "planks:#b8864a" });
        H.old = [[1.6, 0.6], [3.0, 0.2]].map(([x, z]) => { B.cyl(0.1, 0.1, 0.35, "metal:#7a7a80", x, 0, z); return B.plate(0.6, 0.24, B.textTex("OLD HOLE", "#f4efe2", INK, 512, 205), x, 0.55, z + 0.12, { d: 0.02 }); });
        H.rig2 = rig(B, 2.3, 0.1, "#f2c12e", { s: 0.85 });
        B.plate(2.0, 0.5, B.textTex("BUSANG CAMP", "#2f5a3a", CREAM, 1024, 256), -3.4, 2.2, -3.6, { d: 0.04, edge: "#5a3a24" }); for (const sx of [-0.9, 0.9]) B.box(0.1, 2.0, 0.1, "#5a3a24", -3.4 + sx, 0, -3.62);
        B.lamp(0, 6, 4, "#fff8e0", 0.8, 24);
      },
      // jungle river: brown water, palm banks, a barge of sample sacks, a stilted warehouse dock, a gold pan on a rock at the bank
      river: (B) => {
        B.box(240, 0.2, 40, "grass", 0, -0.2, 21); B.box(240, 0.2, 40, "grass", 0, -0.2, -36);
        B.box(240, 0.06, 16, "water:#7a6a3a", 0, -0.36, -8);
        for (let i = 0; i < 22; i++) B.prop.tree({ x: -40 + i * 3.9 + (i % 3), z: -17 - (i % 4) * 1.6, kind: "palm", s: 1.1 + (i % 3) * 0.3, ry: i });
        for (let i = 0; i < 14; i++) if (Math.abs(-26 + i * 4.3) > 5) B.prop.tree({ x: -26 + i * 4.3, z: 3.5 + (i % 3) * 1.4, kind: "palm", s: 1.0 + (i % 2) * 0.3, ry: i * 2 }); for (let i = 0; i < 10; i++) B.prop.bush({ x: -18 + i * 4, z: 1.6 + (i % 2) });
        H.barge = B.dyn(B.grp(-6, -0.34, -7.5, 0, 1)); B.box(4.4, 0.45, 1.8, "planks:#6a4a2a", 0, 0, 0, { in: H.barge }); B.box(4.5, 0.12, 1.9, "#3a2a1a", 0, 0.45, 0, { in: H.barge });
        for (let i = 0; i < 8; i++) sack(B, -1.6 + (i % 4) * 1.0, 0.55, -0.4 + Math.floor(i / 4) * 0.8, 1.3, H.barge);
        B.plate(1.6, 0.36, B.textTex("CORE SAMPLES", "#f4efe2", INK, 1024, 230), 0.8, 0.22, 0.92, { in: H.barge, d: 0.02 });
        const wh = B.grp(5.5, 0, -1.2, 0, 1); for (const [lx, lz] of [[-1.6, -1], [1.6, -1], [-1.6, 1], [1.6, 1]]) B.cyl(0.1, 0.1, 0.8, "#4a3220", lx, -0.4, lz, { in: wh });
        B.box(3.6, 0.15, 2.6, "planks:#8a6a4a", 0, 0.4, 0, { in: wh }); B.box(3.2, 2.0, 2.0, "planks:#9a7048", 0, 0.55, -0.2, { in: wh }); B.box(3.6, 0.15, 2.5, "metal:#8a9098", 0, 2.55, -0.2, { in: wh, rx: 0.08 });
        B.plate(1.8, 0.4, B.textTex("WAREHOUSE", "#f4efe2", INK, 1024, 228), 0, 1.95, 0.82, { in: wh, d: 0.02 }); B.box(1.0, 1.3, 0.05, "#2a1e14", 0.6, 0.55, 0.81, { in: wh });
        H.dockBags = [...Array(4)].map((_, i) => B.dyn(sack(B, 4.3 + i * 0.6, 0.55, -0.15, 1.4)));
        H.shaker = B.dyn(B.grp(5.2, 2.0, 0.2, 0, 1)); B.cyl(0.32, 0.36, 0.9, "glass:#e8f0f4", 0, -0.45, 0, { in: H.shaker, seg: 18 }); B.cyl(0.33, 0.33, 0.2, "metal:#c8c8d0", 0, 0.45, 0, { in: H.shaker, seg: 18 });
        for (let i = 0; i < 6; i++) B.ball(0.09, "#f2c14e", 0.12 * Math.cos(i), -0.75 + i * 0.12, 0.12 * Math.sin(i), { in: H.shaker }); H.shaker.visible = false;
        H.flakes = [...Array(10)].map(() => B.dyn(B.ball(0.04, "#ffd85a", 0, -9, 0)));
        B.prop.rock({ x: -1.2, z: -0.4, r: 0.6, seed: 3, col: "#8a7a64" });
        H.pan = B.dyn(B.grp(-1.2, 0.45, -0.4, 0, 1)); B.cyl(0.42, 0.3, 0.1, "metal:#4a4a52", 0, 0, 0, { in: H.pan, seg: 24 }); B.cyl(0.3, 0.3, 0.02, "water:#8a7a4a", 0, 0.06, 0, { in: H.pan, seg: 24 });
        for (let i = 0; i < 6; i++) B.ball(0.035, "#ffd85a", 0.15 * Math.cos(i * 1.3), 0.08, 0.15 * Math.sin(i * 1.3), { in: H.pan });
        B.lamp(5.5, 2.6, 1.6, "#ffd8a0", 0.9, 6); B.lamp(0, 8, 6, "#fff4e0", 0.8, 30);
      },
      // assay lab: white tiles, a bench, a microscope, sample bags, a wall monitor with the microscope view
      lab: (B) => {
        B.set.room({ style: "office", wall: "tiles:#eef2f4:#d4dce2", floor: "tiles:#c8d0d8:#aab4be", w: 8, d: 7, h: 3.6, windows: [2.6], door: false });
        B.prop.desk({ x: -0.6, z: -1.6, w: 2.6 });
        const ms = B.grp(-0.3, 0.81, -1.55, -0.4, 1); B.box(0.36, 0.06, 0.3, "#2a2a34", 0, 0, 0, { in: ms }); B.box(0.08, 0.55, 0.08, "#e8e8ec", 0, 0.05, -0.1, { in: ms });
        B.cyl(0.06, 0.06, 0.4, "#2a2a34", 0, 0.38, 0.04, { in: ms, rx: 0.5, seg: 12 }); B.box(0.24, 0.03, 0.2, "#3a3a44", 0, 0.2, 0.05, { in: ms }); B.cyl(0.05, 0.03, 0.12, "#c8c8d0", 0, 0.24, 0.05, { in: ms, seg: 10 });
        for (let i = 0; i < 4; i++) sack(B, -1.6 + i * 0.32, 0.81, -1.75, 0.6);
        H.scope = live(B, 2.0, 1.4, 0.8, 2.15, -3.43, scopePaint, { frame: "#2a2a30" });
        B.prop.shelf({ x: -3.2, z: -3.0, w: 1.2, h: 1.8 }); B.prop.plant({ x: 3.4, z: -2.9 });
        B.lamp(0, 3.2, -0.6, "#f4fbff", 1.3, 9); B.lamp(-0.3, 1.8, -0.8, "#fff0d0", 0.6, 3);
      },
      // teal stage with a giant bathroom scale (the lab), a sack of rock on it, a gold bar that drops
      scale: (B) => {
        B.set.stage({ floor: "#d8f0ec", back: TEAL });
        B.box(2.8, 0.4, 2.2, "#f4f6f8", 0, 0, 0); B.box(2.6, 0.05, 2.0, "#cfd8de", 0, 0.4, 0);
        B.box(0.9, 2.0, 0.3, "#f4f6f8", 0.9, 0.4, -1.0); H.dial = live(B, 1.2, 1.2, 0.9, 2.3, -0.84, dialPaint, { frame: "#9aa3ad" });
        H.bag = B.dyn(sack(B, -0.5, 0.45, 0.2, 2.4));
        H.bar = B.dyn(B.grp(0.45, 0.45, 0.5, 0.3, 1)); B.box(0.8, 0.3, 0.4, "#f2c14e", 0, 0, 0, { in: H.bar }); B.box(0.6, 0.06, 0.3, "#ffe07a", 0, 0.3, 0, { in: H.bar });
        B.lamp(0, 5, 4, "#f0fff8", 1.0, 20); B.lamp(0, 2.4, 2.5, "#ffffff", 0.8, 8);
      },
    },
    shots: (() => {
      const tValued = W(0, "valued"), tBillion = W(0, "billion"), tIt0 = W(0, "It"), tNo0 = W(0, "no"), tGold0 = W(0, "gold."),
        tImagine = W(1, "Imagine"), tLucky = W(1, "Lucky"), tLou = W(1, "Lou,"), tThirty1 = W(1, "thirty"), tCents = W(1, "cents."),
        tIts2 = W(2, "Its"), tDrilling = W(2, "drilling"), tJungle = W(2, "jungle"), tBorneo = W(2, "Borneo."),
        tEvery = W(3, "Every"), tBigger = W(3, "bigger."), tThirty3 = W(3, "Thirty"), tSixty = W(3, "Sixty."), tSeventy = W(3, "Seventy."),
        tYour4 = W(4, "Your"), tRockets = W(4, "rockets"), tTwo = W(4, "two"), tDollars = W(4, "dollars."), tYou4 = W(4, "You"), tYachts = W(4, "yachts."),
        tEven = W(5, "Even"), tPension = W(5, "pension"), tPile = W(5, "pile"),
        tThen6 = W(6, "Then"), tPartner = W(6, "partner"), tBeside = W(6, "beside"), tHoles = W(6, "holes."),
        tAlmost = W(7, "Almost"), tGold7 = W(7, "gold."), tYour7 = W(7, "Your"), tDrops = W(7, "drops"), tEighty = W(7, "eighty"), tDay = W(7, "day."),
        tSo = W(8, "So"), tSeventy8 = W(8, "seventy"), tGo = W(8, "go?"),
        tYou9 = W(9, "You"), tLab = W(9, "lab"), tScale = W(9, "scale."), tIt9 = W(9, "It"), tWhatever = W(9, "whatever's"), tOn9 = W(9, "on"),
        tThe10 = W(10, "The"), tBags10 = W(10, "bags"), tWeeks = W(10, "weeks,"), tGoing = W(10, "going"), tDown = W(10, "downriver."),
        tSome = W(11, "Somewhere"), tSomeone = W(11, "someone"), tSprinkled = W(11, "sprinkled"), tGold11 = W(11, "gold"), tBags11 = W(11, "bags."),
        tAuditors = W(12, "Auditors"), tCloser = W(12, "closer."), tThe12 = W(12, "The"), tSmooth = W(12, "smooth"), tRounded = W(12, "rounded."),
        tThe13 = W(13, "The"), tReal = W(13, "real."), tCame = W(13, "came"), tRiver = W(13, "river."),
        tWould = W(14, "Would");

      const GOLDEN = K.light("golden", { hemi: 1.45 });
      const JUNGLE = K.light("spring", { skyTop: "#4a90c8", skyHor: "#d8eed0", fog: "#c8dcc0", fogNear: 25, fogFar: 140, hemi: 1.4 });
      const NIGHT = K.light("night", { hemi: 1.45 });
      const DEN = K.light("interior", { hemi: 1.35 });
      const LAB = K.light("office", { hemi: 1.3 });
      const STAGE = K.backdrop(TEAL, { hemi: 1.4 });
      const STORMY = K.light("storm", { hemi: 1.35 });

      const mine = (o = {}) => { H.cart.position.z = o.cz ?? -4; H.cart.rotation.z = o.tip ?? 0; H.gold.visible = o.gold !== false;
        H.rocks.forEach((r, i) => { r.visible = !!o.rocks; if (o.rocks) { const k = o.rk ?? 0; r.position.set(-0.3 + (i % 3) * 0.3 + 1.6 * k * (0.5 + (i % 4) * 0.3), 0.9 - 1.3 * k * k + 0.6 * Math.sin(PI * k), -0.4 + (i % 3) * 0.4); } });
        H.bags.forEach((b) => (b.visible = !!o.bags)); H.pens.visible = !!o.bags; };
      const tv = (q, pen = true) => { H.tv.draw(q); H.pennant.visible = pen; };
      const camp = (o = {}) => { H.rig.bit.rotation.y = o.spin ?? 0; H.rig2.g.visible = !!o.rig2; if (o.rig2) H.rig2.bit.rotation.y = o.spin2 ?? 0; };
      const river = (o = {}) => { H.barge.position.x = o.bx ?? -6; H.barge.position.y = -0.34 + 0.03 * Math.sin((o.f ?? 0) * 0.15); H.shaker.visible = !!o.shake; H.shaker.rotation.z = o.tilt ?? 0;
        H.flakes.forEach((fl, i) => { if (o.flake == null) { fl.visible = false; return; } fl.visible = true; const k = ((o.flake + i * 3) % 24) / 24; fl.position.set(4.95 + 0.06 * Math.sin(i * 2.1), 1.3 - 0.6 * k, 0.2 + 0.06 * Math.cos(i * 1.7)); });
        H.pan.rotation.x = o.flip ?? 0; H.pan.position.y = 0.45 + (o.lift ?? 0); };
      const scale = (o = {}) => { H.dial.draw(o.d ?? { v: 0.15, text: "ROCK" }); H.bar.visible = o.bar != null; if (o.bar != null) H.bar.position.y = 0.45 + 3.5 * (1 - E.easeIn(Math.min(1, o.bar))); };
      const P30 = { curve: "flat", t: 1, big: "$0.30", sub: "TINY MINING STOCK" };

      // frame 0: the cart rushes out of the tunnel at the camera, which backs away down the rails
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 75)); return { p: [0.5 - 0.3 * k, 1.6 + 0.5 * k, -1.2 + 6.4 * k], t: [0, 1.0, -4 + 3.2 * k], fov: 46 }; };

      return [
        // 0 · Investors valued a gold mine at...: the gold cart bursts out of the tunnel at the camera; hook title
        { set: "mine", f: 0, light: GOLDEN, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f),
          act: (S, u, f) => { const k = E.easeOut(E.prog(f, 0, 75)); mine({ cz: -4 + 3.2 * k });
            S.sfx("whoosh", 1); S.kick(3, 0.05); S.pop("sparks", 2, 16, { x: 0, y: 0.4, z: -3.2, w: 1.6, h: 0.8 });
            const c = hookCam(f), dl = Math.hypot(c.t[0] - c.p[0], c.t[1] - c.p[1], c.t[2] - c.p[2]), qq = 1.0 / dl;
            S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * qq, y: c.p[1] + (c.t[1] - c.p[1]) * qq + 0.26, z: c.p[2] + (c.t[2] - c.p[2]) * qq, w: 0.4, h: 0.1, text: "THE $6 BILLION EMPTY MINE", bg: GOLD, col: INK, hold: true }); } },
        // 1 · six billion dollars.: low close on the glowing gold heap; $6 BILLION stamps on
        { set: "mine", word: [0, "billion"], lead: 8, light: GOLDEN, coc: 10, cam: CAM.fit([0, 1.1, -0.8], { w: 1.6, a0: -18, a1: -8, elev: 8, push: 0.12 }),
          act: (S, u, f) => { mine({ cz: -0.8 }); S.fx("glow", { x: 0, y: 1.1, z: -0.6, w: 1.6, h: 1.2 }); S.pop("word", tBillion, 34, { x: 0, y: 1.75, z: -0.5, w: 1.2, h: 0.36, text: "$6 BILLION", col: GOLD }); S.kick(tBillion + 2, 0.05); } },
        // 2 · It had no gold.: the cart tips; the gold was a thin crust; grey rocks tumble out; NO GOLD!
        { set: "mine", word: [0, "It"], lead: 2, light: (u) => K.mixLight(GOLDEN, STORMY, E.ss(E.clamp(u * 1.6))), cam: CAM.fit([0.4, 0.9, -0.8], { w: 2.6, a0: 22, a1: 14, elev: 6, push: 0.06 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tNo0 - 4, tGold0 + 2)); mine({ cz: -0.8, tip: -0.9 * k, gold: f < tNo0, rocks: true, rk: E.prog(f, tNo0, tGold0 + 10) });
            S.kick(tGold0, 0.12); S.pop("impact", tGold0, 26, { x: 0.3, y: 1.9, z: -0.6, w: 1.3, h: 0.42, text: "NO GOLD!" }); S.pop("puff", tGold0 + 2, 16, { x: 1.2, y: 0.3, z: -0.6, w: 1.2, h: 0.5, sfx: false }); } },
        // 3 · Imagine you're Lucky Lou,: whip to Lou's Calgary den; Lou by the TV; YOU label
        { set: "den", word: [1, "Imagine"], trans: "whip", dir: 1, light: DEN, cam: CAM.fit([0.3, 1.25, -2.2], { w: 2.4, a0: -16, a1: -8, elev: 3, push: 0.08 }),
          act: (S, u, f) => { tv(P30); S.actor("lou", { x: -0.2, z: -2.0, expr: "grin", prop: f >= tLucky ? "point" : "hold", look: 0.5 });
            S.pop("label", tLucky, 40, { x: -0.2, y: 2.2, z: -1.8, w: 1.0, h: 0.24, text: "YOU: LUCKY LOU", bg: RED, col: CREAM, hold: true }); } },
        // 4 · with a tiny mining stock at thirty cents.: insert on the TV; 30¢; a single coin
        { set: "den", word: [1, "thirty"], lead: 6, light: DEN, coc: 10, steady: true, cam: CAM.fit([1.2, 1.08, -2.6], { w: 1.4, a0: 4, a1: -2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { tv(P30); S.pop("coin", tCents, 24, { x: 1.75, y: 1.4, z: -2.4, w: 0.25, h: 0.25, spin: true }); } },
        // 5 · Its geologists are drilling: whip to the Borneo camp; wide; the red rig spins; two geologists
        { set: "camp", word: [2, "Its"], trans: "whip", dir: -1, light: JUNGLE, cam: CAM.keys([[0, { p: [2.5, 3.2, 8.5], t: [-0.6, 1.8, -2.4], fov: 46 }], [1, { p: [1.6, 2.4, 6.4], t: [-0.6, 1.6, -2.4], fov: 46 }]]),
          act: (S, u, f) => { camp({ spin: f * 0.5 }); S.actor("geo1", { x: 0.2, z: -1.2, expr: "smile", prop: "point", look: -0.4 }); S.actor("geo2", { x: -2.8, z: -1.6, expr: "grin", prop: "hold", look: 0.4 });
            S.pop("smoke", tDrilling, 40, { x: -0.5, y: 0.9, z: -2.2, w: 0.8, h: 0.6, sfx: false }); } },
        // 6 · in the jungle of Borneo.: close on the spinning drill; geologist with a core; BORNEO label
        { set: "camp", word: [2, "jungle"], lead: 8, light: JUNGLE, coc: 9, cam: CAM.fit([-0.6, 1.3, -1.8], { w: 2.2, a0: 20, a1: 12, elev: 3, push: 0.08 }),
          act: (S, u, f) => { camp({ spin: f * 0.5 }); S.actor("geo2", { x: -0.3, z: -1.4, expr: "grin", prop: "hold", look: 0.3 }); S.kick(tBorneo, 0.03);
            S.pop("label", tBorneo - 2, 40, { x: -0.6, y: 2.35, z: -1.4, w: 1.6, h: 0.3, text: "BORNEO · BUSANG", bg: "#2f5a3a", col: CREAM, hold: true }); } },
        // 7 · Every report gets bigger. Thirty million ounces.: geologist raises the report; numbers pop and grow
        { set: "camp", word: [3, "Every"], light: JUNGLE, cam: CAM.fit([0.6, 1.4, -1.2], { w: 2.2, a0: -14, a1: -4, elev: 3, push: 0.12 }),
          act: (S, u, f) => { camp({ spin: f * 0.5 }); S.actor("geo1", { x: 0.6, z: -1.3, expr: f >= tThirty3 ? "laugh" : "grin", prop: "paper", look: 0 });
            S.pop("page", tEvery + 4, 24, { x: 0.2, y: 2.1, z: -1.0, w: 0.4, h: 0.5 }); S.pop("label", tThirty3, 60, { x: 0.6, y: 2.4, z: -1.0, w: 1.3, h: 0.34, text: "30 MILLION OZ", bg: GOLD, col: INK, hold: true }); } },
        // 8 · Sixty. Seventy.: smash closer; the label grows: 60, then a huge 70 MILLION OZ; confetti
        { set: "camp", word: [3, "Sixty."], lead: 3, light: JUNGLE, coc: 8, cam: CAM.fit([0.6, 1.7, -1.2], { w: 1.8, a0: 6, a1: 2, elev: 0, push: 0.15 }),
          act: (S, u, f) => { camp({ spin: f * 0.5 }); S.actor("geo1", { x: 0.6, z: -1.3, expr: "laugh", prop: "up", look: 0 }); const big = f >= tSeventy;
            S.fx("label", { x: 0.6, y: 2.45, z: -1.0, w: big ? 1.6 : 1.3, h: big ? 0.42 : 0.34, text: big ? "70 MILLION OZ" : "60 MILLION OZ", bg: GOLD, col: INK }); S.kick(tSixty, 0.04); S.kick(tSeventy, 0.07);
            S.pop("confetti", tSeventy, 30, { x: 0.6, y: 2.6, z: -1.0, w: 2.0, h: 1.0 }); } },
        // 9 · Your stock rockets past two hundred and eighty dollars.: whip to the den; the TV chart shoots up; Lou jumps
        { set: "den", word: [4, "Your"], trans: "whip", dir: 1, light: DEN, cam: CAM.fit([0.6, 1.25, -2.2], { w: 2.4, a0: 14, a1: 6, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tRockets, tDollars + 6)), v = 0.3 + 286.2 * k ** 2.2;
            tv({ curve: "up", t: 0.1 + 0.9 * k, big: "$" + (v < 10 ? v.toFixed(2) : Math.round(v)), sub: k >= 1 ? "$286.50!" : "TINY MINING STOCK" });
            S.actor("lou", { x: -0.2, y: f >= tDollars ? 0.15 * Math.abs(Math.sin((f - tDollars) * 0.25)) : 0, z: -2.0, expr: f >= tTwo ? "laugh" : "shock", prop: f >= tTwo ? "up" : "fists", look: 0.5 });
            S.pop("arrow", tRockets + 2, 40, { x: 1.95, y: 1.4, z: -2.4, w: 0.35, h: 0.7, dir: "up" }); S.pop("stars", tDollars, 24, { x: -0.2, y: 2.1, z: -1.8, w: 0.8, h: 0.6 }); } },
        // 10 · You price out yachts.: Lou with a yacht brochure; bubble
        { set: "den", word: [4, "You"], lead: 2, light: DEN, coc: 9, cam: CAM.fit([-0.4, 1.35, -1.6], { w: 1.6, a0: -22, a1: -14, elev: 2, push: 0.1 }),
          act: (S, u, f) => { tv({ curve: "up", t: 1, big: "$286", sub: "$286.50!" }); S.actor("lou", { x: -0.4, z: -1.6, expr: "lick", prop: "paper", look: 0.2 });
            S.say("Gold-plated, please!", tYou4, 40, { x: -0.1, y: 2.25, z: -1.4, w: 1.3, h: 0.42, tail: "left" }); S.pop("dollar", tYachts, 22, { x: -0.8, y: 1.9, z: -1.4, w: 0.3, h: 0.3, rise: 0.5 }); } },
        // 11 · Even big pension funds pile in.: dissolve to the mine portal; fund managers march in with money bags
        { set: "mine", word: [5, "Even"], trans: "dissolve", light: GOLDEN, cam: CAM.fit([-1.8, 1.3, 1.4], { w: 4.6, a0: -20, a1: -12, elev: 5, push: 0.05 }),
          act: (S, u, f) => { mine({ cz: -4, bags: true }); const k = E.prog(f, S.a, S.a + 90);
            S.actor("fm1", { x: -1.2, z: 2.6 - 3.0 * k, expr: "grin", prop: "hold", mode: "march", side: true, flip: true, phase: f * 0.06 });
            S.actor("fm2", { x: -1.2, z: 4.2 - 3.0 * k, expr: "smile", prop: "hold", mode: "march", side: true, flip: true, phase: f * 0.06 + 1 });
            S.say("We're in!", tPile - 4, 30, { x: -0.6, y: 2.4, z: 1.6, w: 0.9, h: 0.36, tail: "left" }); for (let i = 0; i < 3; i++) S.pop("dollar", tPension + i * 5, 20, { x: -1.0 + i * 0.4, y: 2.0, z: 1.0, w: 0.25, h: 0.25, rise: 0.5, sfx: i === 0 }); } },
        // 12 · Then a partner drills beside the old holes.: whip to the camp; the yellow check rig rises beside the old hole markers
        { set: "camp", word: [6, "Then"], trans: "whip", dir: -1, light: JUNGLE, cam: CAM.fit([2.3, 1.6, 0.4], { w: 3.4, a0: 24, a1: 14, elev: 5, push: 0.06 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tPartner - 4, tPartner + 10)); camp({ spin: f * 0.5, rig2: true, spin2: f * 0.6 }); H.rig2.g.scale.setScalar(Math.max(0.02, 0.85 * k));
            S.actor("crew", { x: 3.6, z: 1.0, expr: "stern", prop: "point", look: -0.5 }); S.kick(tPartner + 6, 0.06);
            S.pop("label", tBeside, 36, { x: 2.3, y: 4.6, z: 0.4, w: 1.5, h: 0.32, text: "CHECK DRILL", bg: "#f2c12e", col: INK, hold: true }); } },
        // 13 · Almost no gold.: close on the crew member holding a grey core; bubble
        { set: "camp", word: [7, "Almost"], lead: 2, light: (u) => K.mixLight(JUNGLE, STORMY, E.ss(u)), coc: 9, cam: CAM.fit([3.0, 1.4, 1.0], { w: 1.6, a0: -10, a1: -4, elev: 2, push: 0.12 }),
          act: (S, u, f) => { camp({ rig2: true, spin2: 0 }); S.actor("crew", { x: 3.0, z: 1.0, expr: "shock", prop: "shrug", look: 0 });
            S.say("Just rock?", tAlmost, 28, { x: 3.4, y: 2.3, z: 1.2, w: 0.8, h: 0.36, tail: "left" }); S.pop("question", tGold7, 20, { x: 2.5, y: 2.2, z: 1.2, w: 0.3, h: 0.4 }); } },
        // 14 · Your stock drops over eighty percent in a day.: smash to the den; the TV crashes red; Lou falls flat on "day."
        { set: "den", word: [7, "Your"], trans: "smash", light: (u) => K.mixLight(DEN, STORMY, 0.5), cam: CAM.fit([0.5, 1.1, -2.0], { w: 2.8, a0: 10, a1: 4, elev: 4, push: 0.06 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tDrops, tEighty + 10)); tv({ curve: "crash", t: 0.7 + 0.3 * k, big: "-" + Math.max(1, Math.round(80 * k)) + "%", col: "#ff5a5a", lineCol: "#ff5a5a", sub: "ONE DAY", subCol: "#ff9a8a", bg: "#2a1018" });
            const fell = f >= tDay; S.actor("lou", { x: -0.2, z: -1.9, expr: fell ? "dazed" : "shock", prop: fell ? null : "fists", mode: fell ? "fall" : "stand", look: 0.5 });
            S.pop("arrow", tDrops + 2, 34, { x: 1.95, y: 1.2, z: -2.4, w: 0.35, h: 0.7, dir: "down" }); S.kick(tDay, 0.14); S.pop("impact", tDay, 24, { x: 0.0, y: 1.0, z: -1.6, w: 1.0, h: 0.36, text: "THUD!" }); } },
        // 15 · So where did seventy million ounces go?: the empty mine at dusk; Lou peers into the empty cart; question marks
        { set: "mine", word: [8, "So"], trans: "dissolve", light: K.light("dusk", { hemi: 1.45 }), cam: CAM.fit([0.3, 1.2, -2.6], { w: 2.4, a0: 16, a1: 8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { mine({ cz: -3.4, gold: false }); S.actor("lou", { x: 0.9, z: -2.4, expr: "pained", prop: "shrug", look: -0.6 });
            S.pop("question", tSeventy8, 30, { x: 0.0, y: 1.6, z: -3.2, w: 0.35, h: 0.45 }); S.pop("question", tGo, 24, { x: 0.6, y: 2.4, z: -2.2, w: 0.3, h: 0.4, sfx: false }); } },
        // 16 · You see, a lab is like a bathroom scale.: push through into the teal stage; the giant scale with a sack of rock
        { set: "scale", word: [9, "You"], trans: "zoom", light: STAGE, cam: CAM.keys([[0, { p: [0, 2.6, 9.5], t: [0, 1.0, 0], fov: 46 }], [1, { p: [1.4, 2.4, 5.2], t: [0.2, 1.3, 0], fov: 46 }]]),
          act: (S, u, f) => { scale({ d: { v: 0.15, text: "ROCK" } }); S.pop("label", tLab, 50, { x: 0, y: 2.55, z: 0.2, w: 2.0, h: 0.4, text: "LAB = SCALE", bg: GOLD, col: INK, hold: true }); } },
        // 17 · It weighs whatever's on it.: a gold bar drops on; the needle swings to GOLD!
        { set: "scale", word: [9, "It"], lead: 2, light: STAGE, coc: 8, cam: CAM.fit([0.2, 1.4, 0], { w: 3.0, a0: -16, a1: -6, elev: 8, push: 0.08 }),
          act: (S, u, f) => { const drop = E.prog(f, tWhatever - 10, tWhatever), hit = f >= tWhatever; scale({ bar: drop, d: hit ? { v: 0.15 + 0.75 * E.back(E.prog(f, tWhatever, tWhatever + 10)), text: "GOLD!", col: "#c8942a" } : { v: 0.15, text: "ROCK" } });
            S.kick(tWhatever, 0.08); S.pop("sparks", tWhatever, 16, { x: 0.65, y: 0.8, z: 0.4, w: 1.2, h: 0.8 }); } },
        // 18 · The crushed rock sat in bags for weeks,: dissolve to the jungle river; the barge of sample sacks drifts downriver
        { set: "river", word: [10, "The"], trans: "dissolve", light: GOLDEN, cam: CAM.keys([[0, { p: [-7.5, 2.2, 1.2], t: [-5.5, 0.2, -7.5], fov: 46 }], [1, { p: [-3.5, 2.0, 1.0], t: [-2.0, 0.2, -7.5], fov: 46 }]]),
          act: (S, u, f) => { river({ bx: -6 + 4.2 * E.prog(f, tThe10, tGoing + 30), f });
            S.pop("label", tWeeks - 2, 36, { x: -3.6, y: 1.9, z: -6.5, w: 1.3, h: 0.32, text: "WEEKS...", bg: CREAM, col: INK, hold: true }); } },
        // 19 · going downriver.: the barge glides past the stilted warehouse
        { set: "river", word: [10, "going"], lead: 2, light: GOLDEN, cam: CAM.fit([2.4, 1.2, -4.5], { w: 6.0, a0: -30, a1: -22, elev: 6, push: 0.05 }),
          act: (S, u, f) => { river({ bx: 0.2 + 2.2 * E.prog(f, tGoing, tGoing + 50), f }); S.pop("speed", tDown, 20, { x: -0.6, y: 0.2, z: -7.4, w: 1.0, h: 0.4, dir: 1 }); } },
        // 20 · Somewhere along the way, someone sprinkled gold: whip to the dock at night; a giant shaker tilts over a sack
        { set: "river", word: [11, "Somewhere"], trans: "whip", dir: 1, light: NIGHT, cam: CAM.fit([5.0, 1.3, -0.2], { w: 2.6, a0: 18, a1: 10, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const tl = E.ss(E.prog(f, tSomeone, tSprinkled)); river({ bx: 30, shake: true, tilt: 2.3 * tl, flake: f >= tSprinkled ? f - tSprinkled : null });
            H.shaker.position.set(5.2, 2.0, 0.2); S.pop("question", tSomeone - 2, 22, { x: 5.9, y: 2.4, z: 0.2, w: 0.35, h: 0.45 }); } },
        // 21 · gold into the bags.: insert; flakes rain into the sack; sparkle; SPRINKLE!
        { set: "river", word: [11, "gold"], lead: 4, light: NIGHT, coc: 10, steady: true, cam: CAM.fit([4.95, 1.0, -0.15], { w: 1.2, a0: -6, a1: 2, elev: 10, push: 0.1 }),
          act: (S, u, f) => { river({ bx: 30, shake: true, tilt: 2.3, flake: f - tSprinkled }); S.fx("glow", { x: 4.95, y: 0.85, z: 0.0, w: 0.7, h: 0.7 });
            S.pop("sparks", tGold11, 18, { x: 4.95, y: 0.9, z: 0.05, w: 0.6, h: 0.5 }); S.pop("word", tBags11 - 2, 24, { x: 4.95, y: 1.45, z: 0.1, w: 0.9, h: 0.26, text: "SPRINKLE!", col: GOLD }); } },
        // 22 · Auditors looked closer.: whip to the lab; the auditor bends to the microscope; bulb
        { set: "lab", word: [12, "Auditors"], trans: "whip", dir: -1, light: LAB, cam: CAM.fit([-0.2, 1.3, -1.4], { w: 2.2, a0: -14, a1: -6, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.scope.draw({ k: 0 }); S.actor("aud", { x: -0.25, z: -1.15, expr: "stern", prop: "chin", look: 0.3, headTilt: 6 });
            S.pop("bulb", tCloser, 24, { x: -0.25, y: 2.1, z: -1.0, w: 0.35, h: 0.45 }); } },
        // 23 · The grains were smooth and rounded.: on the wall monitor, rounded gold grains appear; labels; music stops (twist)
        { set: "lab", word: [12, "The"], lead: 2, light: LAB, coc: 10, steady: true, cam: CAM.fit([0.8, 2.15, -3.4], { w: 2.3, a0: 4, a1: -2, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.scope.draw({ k: E.prog(f, tThe12, tSmooth + 6), tag: f >= tRounded ? "ROUNDED = RIVER GOLD?" : "" });
            S.pop("label", tSmooth, 50, { x: 0.15, y: 2.95, z: -3.2, w: 0.9, h: 0.26, text: "SMOOTH", bg: CREAM, col: INK, hold: true }); S.pop("label", tRounded, 40, { x: 1.45, y: 1.4, z: -3.2, w: 1.0, h: 0.26, text: "ROUNDED", bg: GOLD, col: INK, hold: true }); } },
        // 24 · The gold was real. It just came from a river.: dissolve to the bank by day; the gold pan on the rock; it flips into the river with a SPLASH on "river."
        { set: "river", word: [13, "The"], trans: "dissolve", light: GOLDEN, cam: CAM.fit([-1.2, 0.8, -0.6], { w: 2.0, a0: 22, a1: 10, elev: 10, push: 0.08 }),
          act: (S, u, f) => { const hit = tRiver + 2, k = E.prog(f, hit - 6, hit + 4); river({ bx: 30, flip: 2.6 * E.easeIn(k), lift: 0.5 * Math.sin(PI * k) - (f >= hit ? 0.3 : 0) });
            S.pop("stars", tReal, 22, { x: -1.2, y: 0.9, z: -0.3, w: 0.6, h: 0.5 }); S.kick(hit, 0.2);
            S.pop("burst", hit, 18, { x: -1.0, y: 0.1, z: -1.4, w: 1.4, h: 1.0, sfx: "splash" }); S.pop("impact", hit, 28, { x: -1.1, y: 1.6, z: -0.6, w: 1.2, h: 0.4, text: "SPLASH!" }); } },
        // 25 · question shot: Lou's den in the evening; Lou in the lower half faces camera and points up at the card
        { set: "den", word: [14, "Would"], light: DEN, steady: true, cam: CAM.fit([-0.6, 1.0, -1.2], { w: 3.0, a0: -6, a1: -4, elev: 2, push: 0.03, dy: 0.7 }),
          act: (S, u, f) => { tv({ curve: "crash", t: 1, big: "PENNIES", col: "#ff5a5a", lineCol: "#ff5a5a", sub: "", bg: "#2a1018" }, false); S.actor("lou", { x: -0.6, z: -1.2, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
