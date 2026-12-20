// "The Prize Was Free Photos" — Kodak. A Kodak engineer in Rochester built the first (self-contained) digital camera in 1975:
// toaster-sized, a 100x100 black-and-white image that took 23 seconds to record to a cassette tape; executives asked why anyone
// would want pictures that way (IEEE Spectrum, PetaPixel, Snopes). Kodak shares topped $80 (1996) / $94 (1997) (AP, IndustryWeek).
// Kodak was No. 1 in U.S. digital camera sales in 2005 (IDC via NBC; PetaPixel). Most of its profit came from film (2000: 66% of
// operating income); digital earned far less (PetaPixel, MIT Sloan). Camera phones overtook the camera market. Shares fell below
// $1 and Kodak filed for Chapter 11 on 19 January 2012 (AP, IndustryWeek, MIT Sloan).
// Invented for illustration: Shutter Sam ("you"), the bosses, shoppers, pedestrians, every set, sign, price board and prop.
// The engineer is never shown (no real person); no logos are drawn, the company name appears only as plain text.
// Worlds: a snowy Rochester street (cold 1975 morning; dusk 2012 with a tall EASTMAN KODAK tower); the 1975 apparatus lab with a
// cassette recorder and a TV; a wood-panelled boardroom with film-box trophies; Sam's 1990s 1-HOUR PHOTO shop (teal/purple
// stripes, wall of yellow film boxes, cash register, share price board); a 2005 electronics superstore (#1 IN AMERICA banner,
// camera shelves, a pedestal camera that fires a flash on frame 0); a magenta mechanism stage (giant printer + pricey ink cartridge
// that turns into a film roll, a cash register, a gold WINNER trophy with a prize box that spills free photos).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f8a4a", YEL = "#f4b41a", TEAL = "#2a9a9a", PURP = "#6a3aa0", MAG = "#8a2a6a";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;

  // ---- painters ----
  const pricePaint = (c, w, h, q) => { c.fillStyle = "#14202a"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#cfe8ff"; c.font = font(h, 0.13); c.fillText("KODAK SHARE", w / 2, h * 0.16);
    const v = q.v ?? 20; c.fillStyle = q.col ?? "#4fd18b"; c.font = font(h, 0.36); c.fillText(v < 1 ? "$" + v.toFixed(2) : "$" + Math.round(v) + (q.plus ? "+" : ""), w / 2, h * 0.55);
    c.fillStyle = "#8aa0b4"; c.font = font(h, 0.12); c.fillText(q.yr ?? "", w / 2, h * 0.86); };
  const counterPaint = (c, w, h, q) => { c.fillStyle = "#101418"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#ff5a3a"; c.font = font(h, 0.62); c.fillText(String(q.s ?? 0).padStart(2, "0"), w / 2, h * 0.5); };
  const tvPaint = (c, w, h, q) => { c.fillStyle = "#3a4048"; c.fillRect(0, 0, w, h); const k = q.k ?? 0, n = 10, cw = w / n, ch = h / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const r = Math.abs(Math.sin(i * 12.9898 + j * 78.233 + (q.seed ?? 0)) * 43758.5453) % 1;
      const face = Math.hypot(i - 4.5, j - 4.2) < 3.2 ? 0.85 : 0.25; const g = Math.round(255 * ((1 - k) * r + k * (face + 0.12 * r))); c.fillStyle = `rgb(${g},${g},${g})`; c.fillRect(i * cw, j * ch, cw + 1, ch + 1); } };
  const newsPaint = (c, w, h, q) => { c.fillStyle = "#efe9d8"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.09, true); c.fillText("ROCHESTER DAILY", w / 2, h * 0.1);
    c.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.012); c.font = font(h, 0.105); c.fillText(q.l1 ?? "", w / 2, h * 0.34); c.fillText(q.l2 ?? "", w / 2, h * 0.52);
    c.fillStyle = "#8a8474"; for (let i = 0; i < 5; i++) c.fillRect(w * 0.08, h * (0.66 + i * 0.06), w * (i % 2 ? 0.8 : 0.84), h * 0.025); };
  const tagPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? GOLD; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.col ?? INK; const t = q.t ?? ""; c.font = font(h, Math.min(0.56, (1.5 * w / h) / Math.max(4, t.length))); c.fillText(t, w / 2, h * 0.54); };
  const regPaint = (c, w, h, q) => { c.fillStyle = "#0e1a10"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.col ?? "#7aff8a"; c.font = font(h, 0.5); c.fillText(q.t ?? "$0", w / 2, h * 0.55); };

  // the 1975 camera: grey box, black lens, handle; returns a group
  const camera75 = (B, x, y, z, s = 1) => { const g = B.grp(x, y, z, 0, s); B.box(0.36, 0.22, 0.24, "metal:#a8a49a", 0, 0, 0, { in: g }); B.box(0.37, 0.03, 0.25, "#3a3a40", 0, 0.22, 0, { in: g });
    B.cyl(0.055, 0.06, 0.1, "#1a1a20", 0.08, 0.13, 0.12, { in: g, rx: Math.PI / 2 }); B.box(0.05, 0.12, 0.05, "#2a2a30", -0.15, 0.25, 0, { in: g }); B.box(0.08, 0.04, 0.02, RED, -0.1, 0.15, 0.125, { in: g }); return g; };
  // a 2005 compact digital camera (silver)
  const compact = (B, x, y, z, s = 1, ry = 0, parent) => { const g = B.grp(x, y, z, ry, s, parent); B.box(0.3, 0.18, 0.08, "metal:#c8ccd4", 0, 0, 0, { in: g }); B.cyl(0.05, 0.05, 0.04, "#2a2a32", 0.06, 0.09, 0.04, { in: g, rx: Math.PI / 2 }); B.box(0.05, 0.025, 0.03, YEL, -0.09, 0.18, 0, { in: g }); return g; };
  const filmBox = (B, x, y, z, s = 1, parent) => { B.box(0.16 * s, 0.22 * s, 0.09 * s, YEL, x, y, z, parent ? { in: parent } : {}); B.box(0.161 * s, 0.05 * s, 0.091 * s, RED, x, y + 0.12 * s, z, parent ? { in: parent } : {}); };

  return {
    cast: {
      sam: { jacket: TEAL, pants: "#3b3f52", boots: "#2a2030", hat: "cap", cap: RED, capColor: RED, skin: "#f0c49a", buttons: YEL, pins: true },
      boss1: { jacket: "#2a2a34", pants: "#2a2a34", boots: "#0e0c12", hat: "hair", hair: "#d8d8d8", skin: "#f0c8a8", buttons: CREAM, build: "stout" },
      boss2: { jacket: "#3a3a4a", pants: "#3a3a4a", boots: "#0e0c12", hat: "hair", hair: "#6a4a2a", skin: "#e0a878", moustache: "#6a4a2a", buttons: CREAM },
      boss3: { jacket: "#4a3a2a", pants: "#3a3028", boots: "#0e0c12", hat: "hair", hair: "#9a9a9a", skin: "#f2d0b0", buttons: CREAM },
      shopA: { jacket: "#c85a3a", pants: "#3a4a6a", boots: "#1a1414", hat: "hair", hair: "#3a2418", skin: "#c98a5c" },
      shopB: { jacket: "#5a8a3a", dress: "#7a4a8a", pants: "#3a3a44", boots: "#1a1414", hat: "hair", hair: "#d8a040", skin: "#f2c8a0" },
      walkA: { jacket: "#3a4a7a", pants: "#2a2a34", boots: "#1a1414", hat: "beanie", cap: "#c0353a", capColor: "#c0353a", pom: true, skin: "#e8b48a" },
      walkB: { jacket: "#8a3a5a", dress: "#3a3a5a", pants: "#2a2a34", boots: "#1a1414", hat: "beanie", cap: "#2f8a8a", capColor: "#2f8a8a", skin: "#a8704a" },
      kid: { jacket: "#e8a03a", pants: "#3a4a6a", boots: "#2a1a14", hat: "beanie", cap: "#5a3aa0", capColor: "#5a3aa0", skin: "#f2c8a0", build: "kid" },
    },
    sets: {
      // snowy Rochester street; a tall EASTMAN KODAK tower at the far end; newspaper for 2012
      roch: (B) => {
        B.set.street({ style: ["brick", "modern", "shop"], ground: "snow", signs: ["DINER", "HARDWARE", "BOOKS", "BANK", "PHOTO", "SHOES", "NEWS", "DRUGS"], seed: 12, length: 60, lit: true });
        const tw = B.grp(0, 0, -36, 0, 1); B.box(9, 30, 6, "concrete:#c8c0b0", 0, 0, 0, { in: tw }); B.box(6, 6, 4, "concrete:#b8b0a0", 0, 30, 0, { in: tw });
        for (let r = 0; r < 12; r++) for (let k = 0; k < 4; k++) B.box(1.2, 1.3, 0.1, "glass:#8ab0d0:lit", -3.0 + k * 2, 2 + r * 2.3, 3.02, { in: tw });
        B.plate(7.5, 1.4, B.textTex("EASTMAN KODAK", "#2a2420", YEL, 1400, 260), 0, 33.5, 2.05, { in: tw, d: 0.1, edge: YEL });
        for (const z of [8, -2, -12, -22]) { B.prop.lampPost({ x: -5.2, z }); B.prop.lampPost({ x: 5.2, z: z - 5 }); }
        H.paper = live(B, 0.5, 0.66, -3.6, 1.15, 3.2, newsPaint, { frame: "#8a8474", init: { l1: "KODAK FILES", l2: "BANKRUPTCY" } });
        H.lab75 = B.plate(2.6, 0.45, B.textTex("KODAK RESEARCH · 1975", "#2a2420", CREAM, 1200, 210), 4.6, 3.4, 2, { d: 0.05, ry: -Math.PI / 2, edge: YEL });
      },
      // the 1975 apparatus lab: cold concrete walls, a bench with the camera, a cassette recorder, a TV, a toaster
      lab: (B) => {
        B.set.room({ style: "modern", wall: "concrete:#b8c4c0", floor: "tiles:#d8dcd4:#9aa49c", w: 8, d: 6, h: 3.4, windows: [2.6], door: false });
        B.plate(3.0, 0.42, B.textTex("APPARATUS LAB · ROCHESTER", "#2a3a3a", CREAM, 1300, 180), -0.6, 2.85, -2.93, { d: 0.04 });
        B.prop.desk({ x: 0, z: -1.6, w: 3.2, col: "metal:#7a8a8a" });
        H.cam = B.dyn(camera75(B, -0.2, 0.81, -1.5));
        H.parts = [[-0.9, 0.9, 0.3], [0.8, 1.3, 0.1], [0.1, 1.6, 0.4]].map(([dx, dy, dz], i) => ({ o: [dx, dy, dz], m: B.dyn(B.box(0.12, 0.08, 0.1, i === 1 ? "#1a1a20" : "metal:#9aa0a0", -0.2, 0.9, -1.5)) }));
        const rec = B.grp(0.75, 0.81, -1.55, -0.15, 1); B.box(0.48, 0.16, 0.3, "#2a2a30", 0, 0, 0, { in: rec }); H.reels = [-0.11, 0.11].map((x) => B.dyn(B.cyl(0.07, 0.07, 0.02, "#d8d4c8", x, 0.16, 0.0, { in: rec })));
        H.count = live(B, 0.22, 0.11, 0.78, 1.07, -1.37, counterPaint, { frame: "#3a3a40", init: { s: 0 } }); H.count.p.rotation.y = -0.15;
        const tv = B.grp(-1.15, 0.81, -1.75, 0.2, 1); B.box(0.62, 0.52, 0.46, "westwood:#6a4a2a", 0, 0, 0, { in: tv }); B.box(0.04, 0.2, 0.04, "#2a2a30", 0.15, 0.52, 0, { in: tv });
        H.tv = live(B, 0.44, 0.36, -1.1, 1.07, -1.51, tvPaint, { frame: "#1a1a1e", init: { k: 0 } }); H.tv.p.rotation.y = 0.2;
        H.toaster = B.grp(0.25, 0.81, -1.5, 0, 1); B.box(0.3, 0.2, 0.18, "metal:#d8dce4", 0, 0, 0, { in: H.toaster }); B.box(0.22, 0.012, 0.03, "#1a1a20", 0, 0.2, -0.04, { in: H.toaster }); B.box(0.22, 0.012, 0.03, "#1a1a20", 0, 0.2, 0.04, { in: H.toaster }); B.dyn(H.toaster);
        H.cal = B.plate(0.5, 0.62, B.textTex("DEC 1975", CREAM, RED, 400, 500), 2.0, 1.9, -2.92, { d: 0.02 });
        B.lamp(0, 3.1, 0.5, "#e8f4ff", 1.2, 12); B.lamp(-0.4, 2.2, -1.0, "#f4fbff", 1.2, 6);
      },
      // wood-panelled boardroom: long table, film-box trophies on a shelf, a yellow FILM poster
      board: (B) => {
        B.set.room({ style: "office", wall: "panel:#5a3a26", floor: "carpet:#7a2a2a", w: 9, d: 6, h: 3.6, windows: [-3.0], door: false });
        B.prop.table({ x: 0, z: -0.9, w: 3.4, d: 1.1, col: "floor:#4a2a1a" });
        H.bcam = camera75(B, 0.2, 0.78, -0.75, 1.1);
        for (let i = 0; i < 7; i++) filmBox(B, -1.9 + i * 0.32, 1.6, -2.85, 1.4);
        B.box(2.6, 0.06, 0.3, "panel:#3a2418", -0.9, 1.55, -2.85);
        B.plate(1.1, 1.5, B.textTex("FILM", YEL, RED, 400, 560), 2.4, 1.9, -2.92, { d: 0.03, edge: "#3a2418" });
        B.lamp(0, 3.2, 0.5, "#ffe8c8", 1.2, 12); B.lamp(0, 2.4, -0.9, "#ffd890", 1.4, 5);
      },
      // Sam's 1990s photo shop: teal/purple stripes, 1-HOUR PHOTO sign, wall of yellow film boxes, counter, register, price board
      shop: (B) => {
        B.set.room({ style: "home", wall: "stripes:#3ab0b0:#7a4ab0", floor: "tiles:#f4efe2:#6a3aa0", w: 8, d: 6, h: 3.4, windows: [], door: false });
        B.prop.bulbSign({ x: -1.1, y: 2.45, z: -2.9, w: 2.4, h: 0.6, text: "1-HOUR PHOTO", bg: "#2a1a3a", fg: YEL });
        const wall = B.grp(-1.2, 0, -2.85, 0, 1); for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) filmBox(B, -1.3 + k * 0.32, 0.9 + r * 0.32, 0, 1.2, wall);
        B.prop.counter({ x: -0.4, z: -1.7, w: 3.4, h: 1.0, col: "panel:#e8e0d0", top: PURP });
        const reg = B.grp(-1.4, 1.0, -1.7, 0.3, 1); B.box(0.5, 0.3, 0.4, "#3a3a44", 0, 0, 0, { in: reg }); B.box(0.36, 0.14, 0.04, "#7aff8a", 0, 0.3, -0.1, { in: reg });
        H.price = live(B, 1.5, 1.1, 2.0, 1.95, -2.92, pricePaint, { frame: "#3a3a44", init: { v: 20, yr: "" } });
        H.cert = B.dyn(B.plate(0.42, 0.3, B.textTex("STOCK", "#f4ecd0", GREEN, 600, 430), 0, -5, 0, { d: 0.01, edge: GREEN }));
        B.lamp(0, 3.1, 1.0, "#fff4e0", 1.1, 12); B.lamp(2, 2.6, -1, "#ffe8ff", 1.0, 6);
      },
      // 2005 electronics superstore: blue floor, camera shelves, banners, a pedestal camera, a growing camera pile
      store: (B) => {
        B.set.room({ style: "modern", wall: "concrete:#e4e8ee", floor: "tiles:#2a5aa0:#3a6ab0", w: 12, d: 10, h: 5, windows: [], door: false });
        B.plate(4.6, 0.8, B.textTex("DIGITAL CAMERAS", "#1c2a52", CREAM, 1400, 240), 0, 4.0, -4.9, { d: 0.05, edge: GOLD });
        H.banner = B.plate(3.0, 0.7, B.textTex("#1 IN AMERICA · 2005", RED, CREAM, 1300, 300), 0, 3.1, -4.85, { d: 0.03, edge: GOLD });
        for (const sx of [-1, 1]) { const sh = B.grp(sx * 4.0, 0, -1.0, -sx * Math.PI / 2, 1); B.box(5, 2.0, 0.5, "metal:#d8dce4", 0, 0, 0, { in: sh });
          for (let r = 0; r < 3; r++) { B.box(5, 0.04, 0.55, "#9aa0aa", 0, 0.55 + r * 0.55, 0.02, { in: sh }); for (let k = 0; k < 11; k++) compact(B, -2.2 + k * 0.44, 0.6 + r * 0.55, 0.15, 0.8, 0, sh); } }
        B.prop.pedestal({ x: 0, z: -0.6, r: 0.6, h: 0.9, col: "#f4efe2" });
        H.pcam = B.dyn(compact(B, 0, 0.9, -0.6, 2.2)); H.pcam.position.y = 0.95;
        H.pile = B.dyn(B.grp(1.4, 0, -1.6, 0, 1)); for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.15 + (i % 5) * 0.08; compact(B, r * Math.cos(a), 0.05 + Math.floor(i / 4) * 0.17, r * Math.sin(a), 0.9, a, H.pile); }
        H.stamp = B.dyn(B.grp(0, 7, -0.55, 0, 1)); B.box(1.1, 0.32, 0.8, "#7a3a2a", 0, 0, 0, { in: H.stamp }); B.cyl(0.08, 0.1, 0.7, "#c8945a", 0, 0.32, 0, { in: H.stamp }); B.ball(0.18, "#c8945a", 0, 1.08, 0, { in: H.stamp });
        B.plate(1.0, 0.26, B.textTex("BANKRUPT", RED, CREAM, 800, 210), 0, 0.16, 0.41, { in: H.stamp, d: 0.02 });
        B.lamp(0, 4.6, 1.5, "#f4f8ff", 1.2, 16); B.lamp(0, 3.0, -0.6, "#fff4dc", 1.6, 6);
      },
      // magenta mechanism stage: giant printer + cartridge (-> film roll), cash register, gold trophy + prize box
      stage: (B) => {
        B.set.stage({ floor: "#3a1430", back: MAG });
        const pr = B.grp(-1.0, 0, -1.8, 0.15, 1); B.box(2.2, 0.9, 1.3, "#e8e8ee", 0, 0, 0, { in: pr }); B.box(2.0, 0.08, 0.2, "#2a2a30", 0, 0.62, 0.62, { in: pr }); B.box(1.6, 0.1, 0.5, "#f4f4f8", 0, 0.92, -0.3, { in: pr });
        B.box(1.2, 0.02, 0.5, CREAM, 0, 0.35, 0.85, { in: pr });
        H.ptag = live(B, 0.8, 0.4, -1.75, 1.35, -1.0, tagPaint, { frame: GOLD, init: { t: "$49" } });
        H.cart = B.dyn(B.grp(0.6, 0, -1.4, -0.2, 1)); B.box(0.5, 0.75, 0.32, "#2ab0d8", 0, 0, 0, { in: H.cart }); B.box(0.5, 0.2, 0.33, MAG, 0, 0.55, 0, { in: H.cart }); B.box(0.5, 0.12, 0.33, YEL, 0, 0.4, 0, { in: H.cart });
        H.itag = live(B, 0.8, 0.4, 0.62, 1.15, -1.2, tagPaint, { frame: GOLD, init: { t: "$$$", bg: RED, col: CREAM } });
        H.roll = B.dyn(B.grp(0.6, 0, -1.4, 0, 1)); B.cyl(0.3, 0.3, 0.7, YEL, 0, 0, 0, { in: H.roll, seg: 24 }); B.cyl(0.31, 0.31, 0.12, RED, 0, 0.5, 0, { in: H.roll, seg: 24 }); B.cyl(0.08, 0.08, 0.12, "#2a2a30", 0, 0.7, 0, { in: H.roll });
        B.box(0.6, 0.04, 0.12, "#3a2a20", 0.3, 0.1, 0.3, { in: H.roll });
        const rg = B.grp(2.2, 0, -1.2, -0.35, 1); B.box(0.9, 0.9, 0.7, "#3a3a44", 0, 0, 0, { in: rg }); B.box(0.8, 0.35, 0.5, "#4a4a56", 0, 0.9, -0.05, { in: rg });
        H.drawer = B.dyn(B.box(0.8, 0.22, 0.6, "#5a5a66", 2.2, 0.3, -1.2, { ry: -0.35 })); H.drawerCash = B.dyn(B.box(0.6, 0.06, 0.4, "#7fb86a", 2.2, 0.52, -1.2, { ry: -0.35 }));
        H.reg = live(B, 0.55, 0.22, 2.12, 1.15, -0.95, regPaint, { frame: "#1a1a1e", init: { t: "$0" } }); H.reg.p.rotation.y = -0.35;
        H.troph = B.dyn(B.grp(0, 0, -0.6, 0, 1)); B.cyl(0.6, 0.65, 0.7, "#f4efe2", 0, 0, 0, { in: H.troph, seg: 28 }); B.cyl(0.66, 0.66, 0.05, GOLD, 0, 0.67, 0, { in: H.troph, seg: 28 });
        B.cyl(0.12, 0.16, 0.35, GOLD, 0, 0.72, 0, { in: H.troph }); B.cyl(0.34, 0.14, 0.45, GOLD, 0, 1.07, 0, { in: H.troph, seg: 24 }); B.ball(0.12, GOLD, -0.38, 1.35, 0, { in: H.troph }); B.ball(0.12, GOLD, 0.38, 1.35, 0, { in: H.troph });
        B.plate(1.0, 0.24, B.textTex("WINNER · DIGITAL WAR", INK, GOLD, 900, 210), 0, 0.42, 0.62, { in: H.troph, d: 0.02 });
        H.prize = B.dyn(B.grp(-0.9, 0, -0.2, 0.2, 1)); B.box(0.7, 0.5, 0.6, RED, 0, 0, 0, { in: H.prize }); B.box(0.12, 0.51, 0.61, GOLD, 0, 0, 0, { in: H.prize });
        H.lid = B.dyn(B.grp(-0.9, 0.5, -0.5, 0.2, 1)); B.box(0.76, 0.1, 0.66, RED, 0, 0, 0.3, { in: H.lid }); B.box(0.12, 0.11, 0.67, GOLD, 0, 0, 0.3, { in: H.lid });
        H.prizeTag = B.dyn(B.plate(0.7, 0.2, B.textTex("PRIZE", GOLD, INK, 600, 170), -0.92, 0.28, 0.11, { d: 0.02, ry: 0.2 }));
        B.lamp(0, 6, 4, "#ffe0f4", 1.0, 22); B.lamp(-1, 2.6, 1.5, "#ffd890", 2, 8);
      },
    },
    shots: (() => {
      const tThen0 = W(0, "Then"), tBankrupt0 = W(0, "bankrupt."),
        tRoch = W(1, "Rochester,"), tA1 = W(1, "a"), tBuilds = W(1, "builds"), tFirst = W(1, "first"), tCamera1 = W(1, "camera."),
        tIts2 = W(2, "It's"), tToaster = W(2, "toaster-sized."), tOne2 = W(2, "One"), tTwenty3 = W(2, "twenty-three"), tCassette = W(2, "cassette"), tTape = W(2, "tape."),
        tThe3 = W(3, "The"), tBosses = W(3, "bosses"), tWhod = W(3, "who'd"), tThat3 = W(3, "that?"),
        tBy4 = W(4, "By"), tNineties = W(4, "nineties,"), tShutter = W(4, "Shutter"), tHold = W(4, "hold"), tEighty = W(4, "eighty"), tDollars4 = W(4, "dollars."),
        tBy5 = W(5, "By"), tFive = W(5, "five,"), tSells = W(5, "sells"), tAmerica = W(5, "America."),
        tSo6 = W(6, "So"), tWhy = W(6, "why"), tUnder = W(6, "under"), tDollar6 = W(6, "dollar"), tSeven = W(6, "seven"), tLater = W(6, "later?"),
        tYou7 = W(7, "You"), tPrinter = W(7, "printer:"), tCheap = W(7, "cheap"), tPricey = W(7, "pricey"), tInk7 = W(7, "ink."),
        tFilm8 = W(8, "Film"), tInk8 = W(8, "ink."), tEvery8 = W(8, "Every"), tSnapshot = W(8, "snapshot"), tRoll = W(8, "roll"), tBuy8 = W(8, "buy"), tPrints = W(8, "prints"), tPay = W(8, "pay"),
        tA9 = W(9, "A"), tBuy9 = W(9, "buy"), tOnce = W(9, "once."), tEvery9 = W(9, "Every"), tFree9 = W(9, "free."),
        tThen10 = W(10, "Then"), tPhones = W(10, "phones"), tCameras10 = W(10, "cameras,"), tToo = W(10, "too."),
        tIn11 = W(11, "In"), tTwelve = W(11, "twelve,"), tKodak11 = W(11, "Kodak"), tBankruptcy = W(11, "bankruptcy."),
        tKodak12 = W(12, "Kodak"), tLose = W(12, "lose"), tWar12 = W(12, "war."),
        tIt13 = W(13, "It"), tWon = W(13, "won,"), tPrize = W(13, "prize"), tFree13 = W(13, "free"), tPhotos = W(13, "photos."),
        tWould = W(14, "Would");

      const COLD = K.light("cold", { hemi: 1.5 });
      const DUSK = K.light("dusk", { hemi: 1.4 });
      const ST = K.backdrop(MAG, { hemi: 1.35 });
      const SPOT = (u) => K.mixLight(ST, K.light("danger"), 0.4);
      const roch = (o = {}) => { H.paper.p.visible = !!o.paper; H.lab75.visible = !!o.sign75; };
      const lab = (f, o = {}) => { H.cam.visible = o.cam !== false; H.parts.forEach((p) => (p.m.visible = false)); H.toaster.visible = !!o.toaster; H.reels.forEach((r) => (r.rotation.y = o.spin ? f * 0.35 : 0)); H.count.draw({ s: o.s ?? 0 }); H.tv.draw({ k: o.tv ?? 0, seed: 3 }); };
      const store = (o = {}) => { H.stamp.position.y = o.stampY ?? 7; H.pile.scale.setScalar(o.pile ?? 0.0001); H.pile.visible = (o.pile ?? 0) > 0.01; };
      const shop = (o = {}) => { H.price.draw(o.price ?? { v: 20, yr: "" }); H.cert.position.set(0, -5, 0); };
      const stage = (o = {}) => { H.ptag.p.visible = !!o.ptag; H.itag.p.visible = !!o.itag; H.cart.visible = !!o.cart; H.roll.visible = !!o.roll; H.troph.visible = !!o.troph; H.prize.visible = !!o.prize; H.lid.visible = !!o.prize; H.prizeTag.visible = !!o.prize; H.lid.rotation.x = -(o.lid ?? 0) * 1.9;
        H.drawer.position.z = -1.2 + 0.35 * (o.drawer ?? 0) * Math.cos(0.35); H.drawer.position.x = 2.2 + 0.35 * (o.drawer ?? 0) * Math.sin(-0.35); H.drawerCash.visible = !!o.cash;
        H.drawerCash.position.copy(H.drawer.position); H.drawerCash.position.y = 0.52; H.reg.draw({ t: o.reg ?? "$0", col: o.regCol }); };

      return [
        // 0 · frame 0: the pedestal camera fires its flash at the lens; the camera pulls back past the #1 banner; hook title
        { set: "store", f: 0, light: "office", steady: true, coc: 2,
          cam: (u, lf, f) => { const k = E.easeOut(E.prog(f, 0, 66)); return { p: [0.2 + 0.4 * k, 1.35 + 0.7 * k, 0.6 + 4.0 * k], t: [0, 1.15 + 0.6 * k, -0.6], fov: 44 }; },
          act: (S, u, f) => { store(); S.flash(Math.max(0, 1 - f / 8) * 0.95); S.sfx("whoosh", 1);
            S.pop("burst", 0, 14, { x: 0.12, y: 1.15, z: -0.3, w: 0.8, h: 0.8, col: "#ffffff", sfx: false }); S.pop("confetti", 10, 50, { x: 0, y: 2.6, z: -0.6, w: 2.4, h: 1.6 });
            const kk = E.easeOut(E.prog(f, 0, 66)), cp = [0.2 + 0.4 * kk, 1.35 + 0.7 * kk, 0.6 + 4.0 * kk], ct = [0, 1.15 + 0.6 * kk, -0.6], dl = Math.hypot(ct[0] - cp[0], ct[1] - cp[1], ct[2] - cp[2]), q = 1.7 / dl;
            S.pop("label", 0, 64, { x: cp[0] + (ct[0] - cp[0]) * q, y: cp[1] + (ct[1] - cp[1]) * q + 0.42, z: cp[2] + (ct[2] - cp[2]) * q, w: 0.62, h: 0.17, text: "KODAK WON... THEN BUST?", bg: GOLD, col: INK, hold: true }); } },
        // 1 · Then it went bankrupt.: smash, the store lights go red; a giant BANKRUPT stamp slams onto the pedestal camera
        { set: "store", word: [0, "Then"], trans: "smash", light: (u) => K.mixLight(K.light("office"), K.light("danger"), 0.7), cam: CAM.fit([0, 1.4, -0.6], { w: 2.6, a0: 14, a1: 6, elev: 6, push: 0.08 }),
          act: (S, u, f) => { const hit = tBankrupt0 + 2, k = E.easeIn(E.prog(f, hit - 8, hit)); store({ stampY: 7 - (7 - 1.2) * k }); H.pcam.scale.setScalar(2.2 * (f >= hit ? 0.6 : 1));
            S.kick(hit, 0.22); S.pop("impact", hit, 28, { x: 0.9, y: 2.4, z: -0.2, w: 1.5, h: 0.5, text: "BUST!" }); S.pop("bill", hit + 2, 26, { x: -0.5, y: 1.6, z: -0.3, w: 0.3, h: 0.2, rise: 0.8 }); } },
        // 2 · Rochester, 1975: whip to the snowy street on a cold morning; the research building sign; label
        { set: "roch", word: [1, "Rochester,"], trans: "whip", dir: 1, light: COLD, snow: 0.5, coc: 1, cam: CAM.keys([[0, { p: [-1.5, 6.5, 14], t: [1.5, 3.5, -10], fov: 48 }], [1, { p: [-0.8, 5.6, 11], t: [2.0, 3.2, -10], fov: 46 }]]),
          act: (S, u, f) => { roch({ sign75: true }); S.snow(0.6); S.actor("walkA", { x: -3.4, z: 4 - 1.2 * u, expr: "smile", mode: "stroll", phase: f * 0.05, look: 0.3 });
            S.pop("label", tRoch + 4, 62, { x: 0.2, y: 4.6, z: 4, w: 3.2, h: 0.7, text: "ROCHESTER · 1975", bg: "#2a2420", col: YEL, hold: true }); } },
        // 3 · a Kodak engineer builds the first digital camera: dissolve into the lab; parts fly in and snap together
        { set: "lab", word: [1, "a"], trans: "dissolve", light: "office", cam: CAM.fit([-0.22, 0.98, -1.5], { w: 0.95, a0: 14, a1: 6, elev: 8, push: 0.1 }),
          act: (S, u, f) => { lab(f); const k = E.prog(f, tBuilds - 4, tFirst + 4); H.cam.visible = k >= 1; H.parts.forEach((p, i) => { const q = E.easeOut(E.prog(f, tBuilds - 4 + i * 5, tBuilds + 8 + i * 5)); p.m.visible = k < 1;
              p.m.position.set(-0.2 + p.o[0] * (1 - q), 0.9 + p.o[1] * (1 - q), -1.5 + p.o[2] * (1 - q)); p.m.rotation.y = 4 * (1 - q); });
            if (k >= 1) S.pop("puff", tFirst + 4, 14, { x: -0.2, y: 1.0, z: -1.3, w: 0.6, h: 0.4 });
            S.pop("label", tFirst, 52, { x: -0.1, y: 1.75, z: -1.2, w: 1.4, h: 0.3, text: "FIRST DIGITAL CAMERA", bg: YEL, col: INK, hold: true }); S.pop("sparks", tCamera1 + 2, 18, { x: -0.2, y: 1.2, z: -1.3, w: 0.8, h: 0.6 }); } },
        // 4 · It's toaster-sized.: insert; a chrome toaster slides in beside it, same size; TOASTER-SIZED
        { set: "lab", word: [2, "It's"], lead: 2, light: "office", coc: 11, cam: CAM.fit([0.05, 0.98, -1.5], { w: 1.35, a0: 4, a1: -4, elev: 8, push: 0.1 }),
          act: (S, u, f) => { lab(f, { toaster: true }); H.toaster.position.x = 0.25 + 0.6 * (1 - E.easeOut(E.prog(f, tIts2, tToaster))); S.pop("word", tToaster + 4, 30, { x: 0.05, y: 1.4, z: -1.3, w: 0.8, h: 0.24, text: "TOASTER-SIZED", col: GOLD });
            S.pop("ring", tToaster + 6, 22, { x: 0.25, y: 0.95, z: -1.4, w: 0.5, h: 0.4 }); } },
        // 5 · One black-and-white photo takes twenty-three seconds: the cassette reels spin, a counter runs 00 -> 23
        { set: "lab", word: [2, "One"], lead: 2, light: "office", coc: 10, cam: CAM.fit([0.72, 1.0, -1.5], { w: 1.15, a0: -8, a1: -16, elev: 8, push: 0.1 }),
          act: (S, u, f) => { lab(f, { spin: true, s: Math.round(23 * E.prog(f, tTwenty3 - 6, tCassette)) }); S.pop("label", tTwenty3, 40, { x: 0.78, y: 1.4, z: -1.3, w: 0.9, h: 0.22, text: "23 SECONDS", bg: RED, col: CREAM, hold: true }); } },
        // 6 · to reach a cassette tape.: the TV slowly resolves a blocky black-and-white picture
        { set: "lab", word: [2, "cassette"], lead: 2, light: "office", coc: 10, cam: CAM.fit([-0.95, 1.1, -1.5], { w: 1.25, a0: 18, a1: 10, elev: 4, push: 0.1 }),
          act: (S, u, f) => { lab(f, { spin: true, s: 23, tv: E.ss(E.prog(f, tCassette, tTape + 10)) }); S.pop("word", tTape + 4, 24, { x: -1.0, y: 1.6, z: -1.3, w: 0.8, h: 0.24, text: "100 x 100", col: CREAM }); } },
        // 7 · The bosses ask: dissolve to the boardroom; three bosses around the camera on the long table
        { set: "board", word: [3, "The"], trans: "dissolve", light: "interior", cam: CAM.fit([0, 1.3, -1.2], { w: 3.4, a0: -8, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { S.actor("boss1", { x: -1.0, z: -1.6, expr: "stern", look: 0.4 }); S.actor("boss2", { x: 0.2, z: -1.75, expr: "neutral", prop: "chin", look: 0 }); S.actor("boss3", { x: 1.3, z: -1.6, expr: "stern", look: -0.4 });
            S.pop("ring", tBosses + 2, 20, { x: 0.2, y: 0.95, z: -0.7, w: 0.7, h: 0.5 }); } },
        // 8 · who'd want that?: close on the big boss, a shrug and a laugh; a bubble
        { set: "board", word: [3, "who'd"], lead: 2, light: "interior", cam: CAM.fit([-0.5, 1.45, -1.6], { w: 1.8, a0: 10, a1: 4, elev: 2, push: 0.1 }),
          act: (S, u, f) => { S.actor("boss1", { x: -1.0, z: -1.6, expr: f >= tThat3 ? "laugh" : "grin", prop: "shrug", look: 0.3 }); S.actor("boss2", { x: 0.2, z: -1.75, expr: f >= tThat3 ? "laugh" : "smile", look: -0.3 });
            S.say("Film pays the bills!", tWhod - 2, 34, { x: -0.3, y: 2.3, z: -1.2, w: 1.4, h: 0.44, tail: "left" }); } },
        // 9 · By the nineties: whip to Sam's 1990s photo shop; label
        { set: "shop", word: [4, "By"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([-0.2, 1.4, -1.4], { w: 3.6, a0: -12, a1: -4, elev: 5, push: 0.07 }),
          act: (S, u, f) => { shop(); S.actor("sam", { x: -0.2, z: -0.5, expr: "smile", look: 0.2 }); S.actor("shopB", { x: -2.2, z: -1.0, expr: "smile", prop: "hold", look: 0.5 });
            S.pop("label", tNineties, 40, { x: -0.2, y: 2.75, z: -0.6, w: 1.4, h: 0.34, text: "THE 1990s", bg: PURP, col: CREAM, hold: true }); } },
        // 10 · you, Shutter Sam: close; Sam proudly holds his Kodak share certificate; name label
        { set: "shop", word: [4, "Shutter"], lead: 6, light: "interior", cam: CAM.fit([-0.2, 1.35, -0.5], { w: 1.7, a0: 8, a1: 2, elev: 2, push: 0.1 }),
          act: (S, u, f) => { shop(); S.actor("sam", { x: -0.2, z: -0.5, expr: "grin", prop: "hold", look: 0 }); H.cert.position.set(-0.2, 1.08, -0.2);
            S.pop("label", tShutter, 40, { x: -0.2, y: 2.2, z: -0.3, w: 1.2, h: 0.3, text: "SHUTTER SAM", bg: TEAL, col: CREAM, hold: true }); } },
        // 11 · hold Kodak shares at over eighty dollars: the price board climbs to $80+; arrow and coins
        { set: "shop", word: [4, "hold"], lead: 2, light: "interior", cam: CAM.fit([1.6, 1.6, -1.8], { w: 2.4, a0: -16, a1: -8, elev: 3, push: 0.1 }),
          act: (S, u, f) => { const v = 20 + 60 * E.ss(E.prog(f, tHold, tEighty + 6)); shop({ price: { v, plus: f >= tEighty + 6, yr: "1990s" } }); S.actor("sam", { x: 0.7, z: -1.0, expr: f >= tEighty ? "laugh" : "grin", prop: "up", look: 0.6 });
            S.pop("arrow", tEighty, 26, { x: 2.85, y: 2.0, z: -2.7, w: 0.3, h: 0.6, dir: "up" }); for (let t = tEighty; t < tDollars4 + 14; t += 5) S.pop("coin", t, 16, { x: 1.4, y: 2.2, z: -1.6, w: 0.18, h: 0.18, rise: 0.8, sfx: t === tEighty }); } },
        // 12 · By 2005: whip to the superstore; Sam walks the camera aisle under the banner; label
        { set: "store", word: [5, "By"], trans: "whip", dir: 1, light: "office", cam: CAM.fit([0, 1.6, -0.6], { w: 4.2, a0: 10, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { store(); S.actor("sam", { x: -1.1, z: 0.8 - 0.5 * u, expr: "smile", mode: "stroll", phase: f * 0.05, look: 0.3 }); S.actor("shopA", { x: 1.6, z: 0.4, expr: "grin", prop: "hold", look: -0.4 });
            S.pop("label", tFive - 4, 46, { x: 0, y: 2.25, z: 0.6, w: 1.0, h: 0.4, text: "2005", bg: "#1c2a52", col: CREAM, hold: true }); } },
        // 13 · Kodak sells more digital cameras than anyone in America: the camera pile swells; No. 1
        { set: "store", word: [5, "sells"], lead: 2, light: "office", cam: CAM.fit([0.8, 1.2, -1.2], { w: 2.8, a0: -14, a1: -6, elev: 8, push: 0.08 }),
          act: (S, u, f) => { store({ pile: 0.2 + 1.2 * E.back(E.prog(f, tSells, tAmerica)) }); S.actor("shopA", { x: -0.6, z: -0.2, expr: "grin", prop: "up", look: 0.4 });
            S.pop("word", tAmerica, 34, { x: 1.2, y: 2.4, z: -1.0, w: 1.0, h: 0.42, text: "No. 1", col: GOLD }); S.pop("confetti", tAmerica + 2, 30, { x: 1.2, y: 2.4, z: -1.2, w: 1.6, h: 1.0 }); } },
        // 14 · So why are your shares worth under a dollar seven years later?: smash to the shop at night; the board crashes
        { set: "shop", word: [6, "So"], trans: "smash", light: (u) => K.mixLight(K.light("lamp"), K.light("danger"), 0.45), cam: CAM.fit([0.9, 1.5, -1.6], { w: 2.8, a0: -10, a1: -4, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const k = E.ss(E.prog(f, tWhy, tDollar6 + 4)); const v = f >= tDollar6 + 4 ? 0.37 : 80 * (1 - k) + 0.37; shop({ price: { v, col: v < 30 ? "#ff5a5a" : "#4fd18b", yr: f >= tSeven ? "2012" : "" } });
            S.actor("sam", { x: 0.3, z: -0.9, expr: f >= tDollar6 ? "shock" : "nervous", prop: f >= tDollar6 ? "fists" : "hold", look: 0.6 });
            S.pop("arrow", tUnder, 26, { x: 2.85, y: 2.0, z: -2.7, w: 0.3, h: 0.6, dir: "down" }); S.pop("question", tWhy, 30, { x: -0.1, y: 2.2, z: -0.8, w: 0.35, h: 0.45 }); S.pop("question", tLater, 26, { x: 0.7, y: 2.3, z: -0.8, w: 0.35, h: 0.45, sfx: false });
            S.kick(tDollar6 + 4, 0.08); } },
        // 15 · You see, it's a printer: cheap printer: push through into the magenta stage; the giant printer wears a $49 tag
        { set: "stage", word: [7, "You"], trans: "zoom", light: ST, cam: CAM.fit([-0.6, 1.0, -1.6], { w: 3.6, a0: -10, a1: -2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { stage({ reg: "$" }); H.ptag.p.visible = f >= tCheap - 2; H.itag.p.visible = false; H.ptag.p.scale.setScalar(Math.max(0.01, E.back(E.prog(f, tCheap - 2, tCheap + 8))));
            S.pop("label", tPrinter, 40, { x: -1.0, y: 2.1, z: -1.2, w: 1.0, h: 0.28, text: "PRINTER", bg: CREAM, col: INK, hold: true }); S.pop("word", tCheap + 4, 26, { x: -1.6, y: 1.9, z: -0.9, w: 0.8, h: 0.3, text: "CHEAP", col: "#4fd18b" }); } },
        // 16 · pricey ink.: the ink cartridge drops in with a big red $$$ tag
        { set: "stage", word: [7, "pricey"], lead: 2, light: ST, cam: CAM.fit([0.5, 0.9, -1.4], { w: 2.0, a0: -14, a1: -8, elev: 6, push: 0.1 }),
          act: (S, u, f) => { stage({ cart: true, reg: "$" }); const k = E.back(E.prog(f, tPricey - 4, tPricey + 6)); H.cart.position.y = 2.5 * (1 - k); H.ptag.p.visible = true; H.itag.p.visible = f >= tInk7 - 2;
            S.kick(tPricey + 4, 0.06); S.pop("word", tInk7, 26, { x: 0.6, y: 1.55, z: -1.0, w: 0.8, h: 0.3, text: "INK", col: "#2ab0d8" }); S.pop("coin", tInk7 + 2, 20, { x: 0.9, y: 1.4, z: -1.1, w: 0.2, h: 0.2, rise: 0.8 }); } },
        // 17 · Film was Kodak's ink.: the cartridge spins and becomes a yellow film roll; FILM = INK
        { set: "stage", word: [8, "Film"], lead: 2, light: ST, cam: CAM.fit([0.5, 0.9, -1.4], { w: 1.8, a0: 6, a1: 12, elev: 6, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tFilm8, tFilm8 + 10); stage({ cart: k < 0.5, roll: k >= 0.5, reg: "$" }); H.cart.rotation.y = -0.2 + 6 * k; H.roll.rotation.y = 6 * k; H.ptag.p.visible = false; H.itag.p.visible = false;
            S.pop("puff", tFilm8 + 5, 14, { x: 0.6, y: 0.5, z: -1.2, w: 0.8, h: 0.6 }); S.pop("label", tInk8 - 4, 34, { x: 0.55, y: 1.25, z: -1.0, w: 1.1, h: 0.3, text: "FILM = INK", bg: YEL, col: INK, hold: true }); } },
        // 18 · Every snapshot meant a roll to buy and prints to pay for: Sam snaps a film camera, the register rings each time
        { set: "stage", word: [8, "Every"], lead: 2, light: ST, cam: CAM.fit([1.3, 1.2, -1.0], { w: 2.8, a0: -16, a1: -8, elev: 5, push: 0.08 }),
          act: (S, u, f) => { const rings = [tRoll, tBuy8, tPrints, tPay].filter((t) => f >= t).length; stage({ roll: true, drawer: f >= tRoll ? 1 : 0, cash: true, reg: "$" + 5 * rings + ".00", regCol: "#7aff8a" });
            S.actor("sam", { x: 0.6, z: -0.4, expr: "grin", prop: "hold", look: 0.4 }); S.pop("burst", tSnapshot, 10, { x: 0.65, y: 1.15, z: -0.2, w: 0.5, h: 0.5, col: "#ffffff" });
            for (const [t, txt] of [[tRoll, "ROLL"], [tPrints, "PRINTS"]]) S.pop("label", t, 30, { x: 1.9, y: 2.05, z: -0.9, w: 0.8, h: 0.26, text: txt + " $", bg: GREEN, col: CREAM, hold: true });
            for (const t of [tRoll, tBuy8, tPrints, tPay]) S.pop("coin", t, 18, { x: 2.1, y: 1.4, z: -0.9, w: 0.2, h: 0.2, rise: 0.9 }); } },
        // 19 · A digital camera, you buy once.: Sam with a silver compact; the register rings once
        { set: "stage", word: [9, "A"], lead: 2, light: ST, cam: CAM.fit([1.2, 1.2, -1.0], { w: 2.6, a0: 12, a1: 6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { stage({ drawer: f >= tBuy9 && f < tOnce + 10 ? 1 : 0, cash: false, reg: f >= tBuy9 ? "$199" : "$0", regCol: "#7aff8a" });
            S.actor("sam", { x: 0.5, z: -0.4, expr: "smile", prop: "hold", look: 0.4 }); S.pop("label", W(9, "digital"), 36, { x: 0.5, y: 2.05, z: -0.3, w: 1.3, h: 0.28, text: "DIGITAL CAMERA", bg: "#c8ccd4", col: INK, hold: true });
            S.pop("coin", tBuy9, 18, { x: 2.1, y: 1.4, z: -0.9, w: 0.2, h: 0.2, rise: 0.9 }); S.pop("word", tOnce, 28, { x: 1.6, y: 2.2, z: -0.7, w: 0.9, h: 0.3, text: "ONCE", col: GOLD }); } },
        // 20 · Every photo after that is free.: flashes, photos fly out stamped FREE; the register reads $0
        { set: "stage", word: [9, "Every"], lead: 2, light: ST, cam: CAM.fit([1.0, 1.4, -0.8], { w: 3.0, a0: -6, a1: 2, elev: 4, push: 0.08 }),
          act: (S, u, f) => { stage({ reg: "$0", regCol: "#ff7a6a" }); S.actor("sam", { x: 0.3, z: -0.3, expr: "laugh", prop: "hold", look: 0.2 });
            for (let i = 0, t = tEvery9; t < tFree9 + 16; t += 6, i++) { S.pop("burst", t, 8, { x: 0.35, y: 1.15, z: 0, w: 0.35, h: 0.35, col: "#ffffff", sfx: false }); S.pop("page", t + 2, 22, { x: 0.6 + 0.3 * (i % 3), y: 1.4, z: 0.1, w: 0.3, h: 0.24, rise: 1.0, sfx: i === 0 }); }
            S.pop("word", tFree9, 30, { x: 1.4, y: 2.2, z: -0.5, w: 1.0, h: 0.4, text: "FREE", col: "#4fd18b" }); S.pop("ring", tFree9 + 4, 20, { x: 2.1, y: 1.2, z: -0.95, w: 0.7, h: 0.35 }); } },
        // 21 · Then phones grew cameras, too.: whip to the snowy street at dusk; walkers raise phones, flashes pop
        { set: "roch", word: [10, "Then"], trans: "whip", dir: -1, light: DUSK, snow: 0.4, cam: CAM.fit([-0.6, 1.4, 4.0], { w: 3.6, a0: 18, a1: 10, elev: 4, push: 0.06 }),
          act: (S, u, f) => { roch(); S.snow(0.5); S.actor("walkA", { x: -1.6, z: 3.8, expr: "grin", prop: "up", look: 0.3 }); S.actor("walkB", { x: 0.0, z: 3.4, expr: "smile", prop: "up", look: -0.2 }); S.actor("kid", { x: 0.9, z: 4.4, expr: "laugh", prop: "up", look: -0.4 });
            for (const [i, x, y] of [[0, -1.25, 2.15], [1, 0.35, 2.15], [2, 1.15, 1.55]]) S.pop("burst", tPhones + i * 6, 10, { x, y, z: 3.9, w: 0.4, h: 0.4, col: "#ffffff", sfx: i === 0 });
            S.pop("label", tCameras10, 30, { x: -0.3, y: 2.9, z: 3.8, w: 1.6, h: 0.32, text: "CAMERA PHONES", bg: "#1c2a52", col: CREAM, hold: true }); } },
        // 22 · In 2012: the EASTMAN KODAK tower at dusk in falling snow; label
        { set: "roch", word: [11, "In"], lead: 2, light: DUSK, snow: 0.6, coc: 1, cam: CAM.keys([[0, { p: [1.0, 2.0, 6], t: [0, 14, -36], fov: 46 }], [1, { p: [0.8, 2.2, 4.5], t: [0, 16, -36], fov: 44 }]]),
          act: (S, u, f) => { roch(); S.snow(0.7); S.pop("label", tTwelve - 4, 40, { x: 0.3, y: 4.2, z: 0, w: 2.6, h: 0.6, text: "JANUARY 2012", bg: RED, col: CREAM, hold: true }); } },
        // 23 · Kodak filed for bankruptcy.: a walker holds up the newspaper; KODAK FILES BANKRUPTCY; thump
        { set: "roch", word: [11, "Kodak"], lead: 2, light: DUSK, snow: 0.5, cam: CAM.fit([-3.4, 1.25, 3.0], { w: 2.0, a0: 16, a1: 10, elev: 2, push: 0.1 }),
          act: (S, u, f) => { roch({ paper: true }); H.paper.p.position.set(-3.15, 0.95, 3.4); H.paper.p.rotation.y = 0.25; S.snow(0.5);
            S.actor("walkB", { x: -3.6, z: 3.0, expr: f >= tBankruptcy ? "shock" : "nervous", prop: "hold", look: 0.2 }); S.kick(tBankruptcy + 2, 0.08); S.pop("exclaim", tBankruptcy + 2, 24, { x: -3.0, y: 2.2, z: 3.2, w: 0.3, h: 0.45 }); } },
        // 24 · Kodak didn't lose the digital war. (music stops): the magenta stage in spotlight; the gold WINNER trophy; Sam looks up
        { set: "stage", word: [12, "Kodak"], lead: 2, light: SPOT, cam: CAM.fit([0.3, 1.2, -0.2], { w: 3.0, a0: -10, a1: -4, elev: 4, push: 0.1 }),
          act: (S, u, f) => { stage({ troph: true, prize: true }); H.ptag.p.visible = false; H.itag.p.visible = false; S.actor("sam", { x: 1.0, z: 0.4, expr: "neutral", look: -0.5 });
            S.pop("glow", tLose, 40, { x: 0, y: 1.3, z: -0.5, w: 1.4, h: 1.4 }); } },
        // 25 · It won, and the prize: confetti over the trophy on "won,"; the prize box lid creaks open on "prize"
        { set: "stage", word: [13, "It"], lead: 2, light: SPOT, cam: CAM.fit([-0.5, 1.0, -0.3], { w: 2.4, a0: 12, a1: 6, elev: 5, push: 0.1 }),
          act: (S, u, f) => { stage({ troph: true, prize: true, lid: E.back(E.prog(f, tPrize - 2, tPrize + 10)) }); H.ptag.p.visible = false; H.itag.p.visible = false; S.actor("sam", { x: 0.45, z: 0.4, expr: "grin", look: -0.5 });
            S.pop("confetti", tWon, 30, { x: 0, y: 2.0, z: -0.4, w: 1.8, h: 1.2 }); S.pop("word", tWon + 2, 26, { x: 0.2, y: 2.15, z: -0.3, w: 0.9, h: 0.35, text: "WON!", col: GOLD }); } },
        // 26 · was free photos.: the box erupts in a fountain of free photos burying Sam; the register drawer slams shut on $0
        { set: "stage", word: [13, "free"], lead: 2, light: SPOT, cam: CAM.fit([0.4, 1.1, -0.4], { w: 3.6, a0: -8, a1: -2, elev: 5, push: 0.06 }),
          act: (S, u, f) => { const hit = tPhotos + 4; stage({ troph: true, prize: true, lid: 1, drawer: f >= hit ? 0 : 1, reg: "$0", regCol: "#ff5a5a" }); H.ptag.p.visible = false; H.itag.p.visible = false;
            S.actor("sam", { x: 0.4, z: 0.3, expr: f >= hit ? "dazed" : "shock", prop: f >= hit ? null : "fists", mode: f >= hit ? "fall" : "stand", look: -0.3 });
            for (let i = 0, t = tFree13 - 2; t < hit + 18; t += 2, i++) S.pop("page", t, 24, { x: -0.9 + 0.5 * Math.sin(i * 1.7), y: 0.8, z: -0.1, w: 0.28, h: 0.22, rise: 1.3, sfx: i === 0 });
            S.kick(hit, 0.22); S.pop("impact", hit, 26, { x: 1.6, y: 2.2, z: -0.6, w: 1.2, h: 0.45, text: "SLAM!" }); S.pop("word", hit + 2, 30, { x: 1.9, y: 1.7, z: -0.7, w: 0.6, h: 0.32, text: "$0", col: "#ff5a5a" }); } },
        // 27 · question shot: Sam's photo shop on a calm morning; Sam in the lower half faces camera and points up at the card
        { set: "shop", word: [14, "Would"], light: "interior", steady: true, cam: CAM.fit([-2.3, 1.0, 0.6], { w: 3.0, a0: 50, a1: 52, elev: 2, push: 0.03, dy: 0.7 }),
          act: (S, u, f) => { shop({ price: { v: 20, yr: "" } }); S.actor("sam", { x: -2.3, z: 0.6, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
