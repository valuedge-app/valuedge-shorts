// "The Next Investor" — Charles Ponzi, Boston 1920. He promised 50% profit in 45 days, claiming he bought international postal
// reply coupons cheaply abroad and exchanged them in the U.S. for pricier stamps. Crowds lined School Street, traffic stopped,
// clerks stuffed cash into (waste)baskets and closets. A newspaper analysis (Boston Post / Clarence Barron): about 160 million
// coupons would have been needed to cover the money, but only about 27,000 were in circulation. Early investors were paid with
// later investors' money. On 26 July 1920 the critical articles began and Ponzi stopped taking new money; he was arrested in
// August 1920. Sources: Smithsonian, National Archives (Prologue), Smithsonian Postal Museum, Wikipedia, American Heritage,
// EBSCO, Mental Floss, New England Historical Society, TIME.
// Invented for illustration: Lucky Lou (the neighbour), "you", the clerks, the reporter, the policeman, the crowd, every set,
// sign, the bathtub, the tank and the props. Ponzi is a generic cartoon man in a bowler hat, not a likeness.
// Worlds: School Street at noon with a queue that stops traffic; Ponzi's cash-stuffed office (wastebaskets, a bursting
// closet, a DAY 1-45 calendar); a marble post office with a giant reply coupon and a globe; a night newsroom with a tally board
// (160,000,000 NEEDED vs 27,000 EXISTED); Lou's tiled bathroom with a claw-foot tub and an open drain; an indigo stage with a
// glass money tank, a funnel for new deposits and a tap for old investors (the mechanism; finale: SOLD stamp on the next investor).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {};
  const INK = "#1d1a26", CREAM = "#f6f1e4", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#2f8a4a", NAVY = "#1c2a52", INDIGO = "#2a2f6a", BLUE = "#5aa8e0";

  const live = (B, w, h, x, y, z, paint, o = {}) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w);
    const tex = new B.THREE.CanvasTexture(cv); tex.colorSpace = B.THREE.SRGBColorSpace; const p = B.dyn(B.plate(w, h, tex, x, y, z, { d: 0.04, edge: o.frame ?? "#1a1a22", ...o }));
    let key = ""; const draw = (q = {}) => { const k = JSON.stringify(q); if (k === key) return; key = k; paint(cv.getContext("2d"), cv.width, cv.height, q); tex.needsUpdate = true; };
    draw(o.init ?? {}); return { p, draw }; };
  const ctr = (c) => { c.textAlign = "center"; c.textBaseline = "middle"; };
  const font = (h, k, serif) => `bold ${Math.round(h * k)}px ${serif ? "Georgia, serif" : '"Arial Black", sans-serif'}`;
  const glowM = (B, c) => new B.THREE.MeshBasicMaterial({ color: c, fog: false });
  const fmt = (n) => Math.round(n).toLocaleString("en-US");

  // ---- painters ----
  const couponPaint = (c, w, h, q) => {
    if (q.stamps) { c.fillStyle = "#f4efe2"; c.fillRect(0, 0, w, h); for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { const x = w * (0.06 + k * 0.31), y = h * (0.08 + r * 0.46), sw = w * 0.27, sh = h * 0.38;
        c.fillStyle = "#c0353a"; c.fillRect(x, y, sw, sh); c.strokeStyle = "#f4efe2"; c.setLineDash([8, 8]); c.lineWidth = 6; c.strokeRect(x + 6, y + 6, sw - 12, sh - 12); c.setLineDash([]);
        ctr(c); c.fillStyle = "#f4efe2"; c.font = font(sh, 0.3); c.fillText("U.S.", x + sw / 2, y + sh * 0.4); c.font = font(sh, 0.18); c.fillText("STAMP", x + sw / 2, y + sh * 0.72); } return; }
    c.fillStyle = "#dceaf0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2a5a7a"; c.lineWidth = h * 0.05; c.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
    c.lineWidth = h * 0.012; c.strokeRect(h * 0.12, h * 0.12, w - h * 0.24, h - h * 0.24); ctr(c); c.fillStyle = "#1f3a52";
    c.font = font(h, 0.13, true); c.fillText("INTERNATIONAL", w / 2, h * 0.32); c.fillText("REPLY COUPON", w / 2, h * 0.5);
    c.font = font(h, 0.09, true); c.fillText("POSTAL UNION · 1920", w / 2, h * 0.72);
    if (q.tag) { c.save(); c.translate(w * 0.8, h * 0.2); c.rotate(0.25); c.fillStyle = GOLD; c.fillRect(-w * 0.16, -h * 0.1, w * 0.32, h * 0.2); c.fillStyle = INK; c.font = font(h, 0.11); c.fillText(q.tag, 0, h * 0.01); c.restore(); } };
  const calPaint = (c, w, h, q) => { c.fillStyle = "#f4efe2"; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, h * 0.24); ctr(c);
    c.fillStyle = CREAM; c.font = font(h, 0.14); c.fillText("DAY", w / 2, h * 0.12); c.fillStyle = INK; c.font = font(h, 0.42); c.fillText(String(q.d ?? 1), w / 2, h * 0.55);
    c.font = font(h, 0.11); c.fillStyle = "#6a5a4a"; c.fillText("OF 45", w / 2, h * 0.88); };
  const tallyPaint = (c, w, h, q) => { c.fillStyle = "#24302a"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = "#e8e4d0"; c.font = font(h, 0.06, true); c.fillText("COUPONS", w / 2, h * 0.07);
    const n = q.n ?? 0, base = h * 0.8, top = h * 0.2;
    const bh = (base - top) * Math.min(1, n / 160e6); c.fillStyle = GOLD; c.fillRect(w * 0.1, base - bh, w * 0.34, bh);
    c.fillStyle = "#e8e4d0"; c.font = font(h, 0.05); c.fillText(fmt(n), w * 0.27, Math.min(base - bh - h * 0.04, base - h * 0.05)); c.font = font(h, 0.055); c.fillText("NEEDED", w * 0.27, h * 0.88);
    if (q.e) { const eh = Math.max(3, (base - top) * (27000 / 160e6)); c.fillStyle = RED; c.fillRect(w * 0.56, base - eh, w * 0.34, eh);
      c.fillStyle = "#ff8a7a"; c.font = font(h, 0.07); c.fillText("27,000", w * 0.73, base - h * 0.08); c.fillStyle = "#e8e4d0"; c.font = font(h, 0.055); c.fillText("EXISTED", w * 0.73, h * 0.88); }
    c.strokeStyle = "#e8e4d0"; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.05, base); c.lineTo(w * 0.95, base); c.stroke(); };
  const newsPaint = (c, w, h, q) => { c.fillStyle = "#efe9d8"; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = INK; c.font = font(h, 0.1, true); c.fillText("THE EVENING NEWS", w / 2, h * 0.1);
    c.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.012); c.font = font(h, q.small ? 0.13 : 0.17); c.fillText(q.l1 ?? "", w / 2, h * 0.36); c.fillText(q.l2 ?? "", w / 2, h * 0.56);
    c.fillStyle = "#8a8474"; for (let i = 0; i < 5; i++) c.fillRect(w * 0.08, h * (0.7 + i * 0.05), w * (i % 2 ? 0.8 : 0.84), h * 0.02); };
  const tagPaint = (c, w, h, q) => { c.fillStyle = q.bg ?? GOLD; c.fillRect(0, 0, w, h); ctr(c); c.fillStyle = q.col ?? INK; const t = q.t ?? "";
    c.font = font(h, Math.min(0.5, (1.5 * w / h) / Math.max(5, t.length))); c.fillText(t, w / 2, h * 0.54); };

  // a paper bill (thin green plate) as a dyn object
  const bill = (B, x, y, z, ry = 0) => B.dyn(B.plate(0.36, 0.16, B.textTex("$", "#9fd18a", "#2f6a3a", 256, 128), x, y, z, { d: 0.01, ry }));

  return {
    cast: {
      lou: { jacket: "#4a7a3a", pants: "#5a4a3a", boots: "#2a1a14", hat: "cap", cap: "#8a6a3a", capColor: "#8a6a3a", skin: "#f0c49a", moustache: "#7a4a24", buttons: CREAM },
      you: { jacket: "#c87a3a", dress: "#3a6a9a", pants: "#3b3f52", boots: "#3a2418", hat: "hair", hair: "#3a2418", skin: "#e8b48a", buttons: CREAM },
      ponzi: { jacket: "#2a2a34", pants: "#3a3a44", boots: "#0e0c12", hat: "bowler", skin: "#e8b890", moustache: "#2a1a14", buttons: GOLD },
      clerk: { jacket: "#e8e4d8", pants: "#3a3a44", boots: "#1a1414", hat: "cap", cap: "#2f8a4a", capColor: "#2f8a4a", skin: "#f2c8a0", buttons: INK },
      mac: { jacket: "#6a6a72", pants: "#3a3a44", boots: "#1a1414", hat: "hair", hair: "#a87a4a", skin: "#f2c8a0", moustache: "#a87a4a", buttons: CREAM },
      cop: { jacket: "#1c2a52", pants: "#1c2a52", boots: "#0e0c12", hat: "cap", cap: "#1c2a52", capColor: "#1c2a52", skin: "#d8a078", buttons: GOLD, build: "stout" },
      crowdA: { jacket: "#8a3a3a", pants: "#3a3a44", boots: "#1a1414", hat: "bowler", skin: "#f0c8a8", buttons: CREAM },
      crowdB: { jacket: "#5a6a8a", dress: "#8a5a7a", pants: "#3a3a44", boots: "#1a1414", hat: "hair", hair: "#6a3a1a", skin: "#d8a070" },
      crowdC: { jacket: "#7a6a3a", pants: "#4a3a2a", boots: "#1a1414", hat: "cap", cap: "#5a5a62", capColor: "#5a5a62", skin: "#c98a5c", buttons: CREAM },
      kid: { jacket: "#d8a03a", pants: "#3a4a6a", boots: "#2a1a14", hat: "cap", cap: "#c0353a", capColor: "#c0353a", skin: "#f2c8a0", build: "kid" },
    },
    sets: {
      // School Street, Boston, at noon: victorian and shop facades, the office sign, a long queue on the right sidewalk, a car
      school: (B) => {
        B.set.street({ style: ["victorian", "shop", "brick"], signs: ["TAILOR", "CIGARS", "DRUGS", "HATS", "LUNCH", "BOOKS", "BANK", "SHOES", "NEWS", "HOTEL"], seed: 20, length: 70 });
        B.plate(3.6, 0.7, B.textTex("SECURITIES EXCHANGE CO.", "#1c2a52", GOLD, 1400, 270), 7.35, 3.3, -1.2, { d: 0.06, ry: -Math.PI / 2, edge: GOLD });
        H.car = B.prop.car({ x: 1.2, z: 6.5, ry: Math.PI / 2 + 0.2, col: "#2a2a30" });
        for (const z of [10, 0, -10, -20]) B.prop.lampPost({ x: -5.2, z });
        H.coupon0 = live(B, 1.0, 0.62, 2.0, 2.4, -14, couponPaint, { frame: "#2a5a7a" }).p;
        H.paper = live(B, 0.5, 0.66, -4.0, 1.05, 3.3, newsPaint, { frame: "#8a8474", init: { l1: "PONZI", l2: "ARRESTED" } });
      },
      // Ponzi's office: brown wallpaper, a long counter, wastebaskets of cash, a bursting closet, the DAY 1-45 calendar
      office: (B) => {
        B.set.room({ style: "office", wall: "wallpaper:#7a5a3a", floor: "floor:#8a5a3a", w: 8, d: 6, h: 3.6, windows: [-2.6], door: false });
        B.plate(3.4, 0.5, B.textTex("SECURITIES EXCHANGE CO.", NAVY, GOLD, 1400, 210), 0, 2.95, -2.93, { d: 0.04, edge: GOLD });
        B.prop.counter({ x: -0.4, z: -1.3, w: 4.4, col: "westwood:#6a3a24" });
        H.cal = live(B, 0.8, 1.0, -2.6, 1.95, -2.92, calPaint, { frame: "#5a3a24", init: { d: 1 } });
        H.baskets = [-1.6, -0.4, 0.8].map((x) => { B.cyl(0.26, 0.2, 0.55, "#8a6a3a", x, 0, -0.55); const fill = B.dyn(B.cyl(0.25, 0.25, 0.08, "#7fb86a", x, 0.46, -0.55)); return { x, fill }; });
        H.closet = B.prop.door({ x: 2.8, z: -2.94, w: 1.1, h: 2.3, col: "planks:#5a3a24" });
        B.box(1.0, 2.2, 0.3, "#7fb86a", 2.8, 0, -3.0); // cash packed behind the closet door
        B.prop.cash({ x: -0.6, y: 1.1, z: -1.4, n: 4 });
        B.lamp(0, 3.2, 1.2, "#ffe8c8", 1.0, 12); B.lamp(-1, 2.6, -1, "#ffd890", 1.6, 6);
      },
      // a marble post office: brass grille counter, U.S. POST OFFICE sign, a globe, the giant reply coupon
      post: (B) => {
        B.set.room({ style: "bank", w: 8, d: 6, h: 4, windows: [2.6], door: false });
        B.plate(3.0, 0.5, B.textTex("U.S. POST OFFICE", "#2a3a5a", CREAM, 1200, 200), 0, 3.3, -2.93, { d: 0.04, edge: GOLD });
        B.prop.counter({ x: 0, z: -1.5, w: 5, col: "marble:#b8a888", top: "#3a2a20" });
        for (let i = 0; i < 11; i++) B.cyl(0.02, 0.02, 1.1, "#c9a44a", -2.4 + i * 0.48, 1.1, -1.75);
        B.box(5, 0.05, 0.05, "#c9a44a", 0, 2.2, -1.75);
        H.globe = B.prop.globe({ x: -1.3, y: 1.1, z: -1.4, s: 1.3 });
        H.coupon = live(B, 0.9, 0.56, 0.5, 1.5, -1.25, couponPaint, { frame: "#2a5a7a" });
        B.lamp(0, 3.4, 1.2, "#fff2dc", 1.0, 12);
      },
      // night newsroom: desks, a typewriter, a green-shaded lamp, the coupon tally board on the back wall
      news: (B) => {
        B.set.room({ style: "office", wall: "plaster:#b8ae94", floor: "floor:#6a4630", w: 8, d: 6, h: 3.6, windows: [2.7], door: false });
        B.plate(2.4, 0.42, B.textTex("CITY DESK", INK, CREAM, 1000, 180), -1.6, 3.0, -2.93, { d: 0.04 });
        H.tally = live(B, 1.7, 1.9, 0.9, 1.9, -2.92, tallyPaint, { frame: "#5a3a24", init: { n: 0 } });
        B.prop.desk({ x: -0.9, z: -1.2, w: 1.8 }); B.box(0.5, 0.25, 0.4, "#2a2a30", -0.9, 0.81, -1.2); B.box(0.46, 0.05, 0.12, "#e8e4d8", -0.9, 1.08, -1.32);
        B.prop.lamp({ kind: "desk", x: -1.6, y: 0.81, z: -1.35 });
        H.cstack = B.dyn(B.box(0.3, 0.18, 0.2, "#dceaf0", -0.3, 0.81, -1.0));
        B.prop.desk({ x: 2.2, z: 0.2, w: 1.6, ry: -0.5 });
        B.lamp(-1.6, 1.4, -1.0, "#ffe0a0", 3, 6); B.lamp(0.9, 3.0, 0, "#c8d8ff", 0.5, 10);
      },
      // Lou's bathroom: tiles, a claw-foot tub with an open drain, buckets
      bath: (B) => {
        B.set.room({ style: "kitchen", wall: "tiles:#f4f0e6:#bfe0d8", floor: "tiles:#f4efe2:#2a5a6a", w: 6, d: 5, h: 3.2, windows: [1.8], door: false });
        const tub = B.grp(0, 0, -1.5, 0, 1); B.box(2.0, 0.62, 0.85, "#f6f4ee", 0, 0.16, 0, { in: tub }); B.box(2.08, 0.06, 0.93, "#e8e4da", 0, 0.78, 0, { in: tub });
        for (const sx of [-0.85, 0.85]) for (const sz of [-0.32, 0.32]) B.ball(0.1, GOLD, sx, 0.1, sz, { in: tub });
        B.cyl(0.04, 0.04, 0.5, "#c8ccd2", -0.92, 0.8, -0.3); B.box(0.25, 0.05, 0.05, "#c8ccd2", -0.82, 1.28, -0.3);
        H.water = B.dyn(B.box(1.86, 0.04, 0.72, "water", 0, 0.55, -1.5));
        H.swirl = B.dyn(B.cyl(0.14, 0.02, 0.03, "#1a4a6a", -0.6, 0.58, -1.5));
        H.stream = B.dyn(B.box(0.08, 0.3, 0.08, BLUE, 0.6, 0.88, -1.4, { cast: false }));
        H.bucket = B.dyn(B.cyl(0.14, 0.11, 0.24, "metal:#9aa2aa", 0.75, 1.15, -1.25));
        B.lamp(0, 2.8, 1.0, "#fff4e0", 1.0, 10);
      },
      // indigo stage: a glass money tank on a base, a funnel for new deposits (left, on a platform), a tap for old investors (right)
      tank: (B) => {
        B.set.stage({ floor: "#1c2048", back: INDIGO });
        const glass = new B.THREE.MeshToonMaterial({ color: "#cfeaff", transparent: true, opacity: 0.28 });
        B.box(2.0, 0.5, 1.4, "metal:#5a5e7a", 0, 0, -1.6);
        B.box(1.6, 2.2, 1.2, glass, 0, 0.5, -1.6, { cast: false });
        H.level = B.dyn(B.box(1.5, 1, 1.1, "#e8b84a", 0, 0.52, -1.6));
        B.box(1.66, 0.06, 1.26, "metal:#9aa2c8", 0, 2.7, -1.6);
        B.plate(1.4, 0.32, B.textTex("PONZI'S TANK", INK, GOLD, 900, 200), 0, 0.25, -0.88, { d: 0.03 });
        // left: platform + funnel + pipe into the top of the tank
        B.box(1.3, 1.1, 1.3, "panel:#3a3a5a", -2.3, 0, -1.6); for (let i = 0; i < 3; i++) B.box(0.5, 0.36 * (i + 1), 1.0, "panel:#3a3a5a", -3.2 + i * 0.0 - (2 - i) * 0.5, 0, -1.6);
        B.cone(0.42, 0.6, "metal:#9aa2c8", -2.0, 1.95, -1.6, { seg: 20 }).rotation.x = Math.PI; B.box(0.1, 0.1, 0.1, "#000", -2.0, 1.9, -1.6);
        B.box(1.5, 0.12, 0.12, "metal:#9aa2c8", -1.25, 2.6, -1.6); B.cyl(0.06, 0.06, 0.7, "metal:#9aa2c8", -2.0, 1.9, -1.6);
        // right: pipe out of the bottom + tap
        B.box(1.0, 0.12, 0.12, "metal:#9aa2c8", 1.3, 0.75, -1.6); B.cyl(0.06, 0.06, 0.25, "metal:#9aa2c8", 1.78, 0.52, -1.6);
        H.tap = B.dyn(B.box(0.24, 0.05, 0.05, RED, 1.78, 0.86, -1.6));
        H.tag = live(B, 1.1, 0.4, -2.3, 2.95, -1.3, tagPaint, { frame: GOLD, init: { t: "NEXT INVESTOR" } });
        H.stamp = B.dyn(B.grp(-1.6, 6, -1.4, 0, 1)); B.box(0.9, 0.3, 0.7, "#7a3a2a", 0, 0, 0, { in: H.stamp }); B.cyl(0.08, 0.1, 0.7, "#c8945a", 0, 0.3, 0, { in: H.stamp }); B.ball(0.18, "#c8945a", 0, 1.05, 0, { in: H.stamp });
        B.plate(0.8, 0.26, B.textTex("SOLD", RED, CREAM, 600, 200), 0, 0.15, 0.36, { in: H.stamp, d: 0.02 });
        H.coupon2 = live(B, 0.7, 0.44, 0.3, 1.1, 0.3, couponPaint, { frame: "#2a5a7a" }).p;
        B.lamp(0, 6, 4, "#e8e0ff", 1.0, 22); B.lamp(-2, 2.5, 1.5, "#ffd890", 2, 8);
      },
    },
    shots: (() => {
      const tSomebody = W(0, "somebody"), tCounted = W(0, "counted"), tCoupons0 = W(0, "coupons."),
        tBoston = W(1, "Boston,"), tTwenty = W(1, "twenty."), tLucky = W(1, "Lucky"), tFifty = W(1, "fifty"), tIn1 = W(1, "in"), tDays = W(1, "days."),
        tCharles = W(2, "Charles"), tPonzi2 = W(2, "Ponzi"), tPostal = W(2, "postal"), tBought = W(2, "bought"), tAbroad = W(2, "abroad,"), tSwapped = W(2, "swapped"), tStamps = W(2, "stamps."),
        tSo = W(3, "So"), tLine3 = W(3, "line."), tTraffic = W(3, "Traffic"), tStops = W(3, "stops."),
        tClerks = W(4, "Clerks"), tCash4 = W(4, "cash"), tBaskets = W(4, "baskets"), tAnd4 = W(4, "and"), tClosets = W(4, "closets."),
        tBut = W(5, "But"), tLittle = W(5, "little"), tMillions = W(5, "millions?"),
        tA6 = W(6, "A"), tMath = W(6, "math:"), tOne6 = W(6, "one"), tSixty = W(6, "sixty"), tNeeded = W(6, "needed."),
        tAbout7 = W(7, "About"), tTwSeven = W(7, "twenty-seven"), tExisted = W(7, "existed."),
        tYou8 = W(8, "You"), tBathtub = W(8, "bathtub"), tDrain = W(8, "drain"), tOpen = W(8, "open."), tIts8 = W(8, "It's", 1), tPours = W(8, "pours."),
        tLous = W(9, "Lou's"), tCoupons9 = W(9, "coupons."), tIt9 = W(9, "It"), tYour9 = W(9, "your"), tDeposit = W(9, "deposit."),
        tThen = W(10, "Then"), tQuestions = W(10, "questions"), tAnd10 = W(10, "and"), tPouring = W(10, "pouring"), tStopped = W(10, "stopped."),
        tIn11 = W(11, "In"), tAugust = W(11, "August,"), tArrested = W(11, "arrested."),
        tHe12 = W(12, "He"), tTrading = W(12, "trading"), tCoupons12 = W(12, "coupons."),
        tThe13 = W(13, "The"), tTraded = W(13, "traded"), tWas13 = W(13, "was"), tNext = W(13, "next"), tInvestor = W(13, "investor."),
        tWould = W(14, "Would");

      // ---- helpers ----
      const QZ = [0.2, 1.1, 2.0, 2.9, 3.8, 4.7, 5.6, 6.5, 7.4, 8.3]; // queue on the right sidewalk, x = 5.6
      const QC = ["crowdA", "crowdB", "crowdC", "kid", "crowdA", "crowdC", "crowdB", "crowdA", "crowdC", "crowdB"];
      const queue = (S, f, n = 10, o = {}) => { for (let i = 0; i < n; i++) S.actor(QC[i], { key: "q" + i, x: 5.6 + 0.12 * Math.sin(i * 2.1), z: QZ[i], expr: o.expr ?? (i % 3 ? "smile" : "grin"), look: -0.6, prop: i % 4 === 1 ? "hold" : null }); };
      const school = (f, o = {}) => { H.car.visible = !!o.car; H.coupon0.visible = !!o.coupon; H.paper.p.visible = !!o.paper; H.car.wheels.forEach((w) => (w.rotation.y = 0)); };
      const NOON = K.light("noon", { hemi: 1.3 });
      const PT = K.backdrop(INDIGO, { hemi: 1.3 });
      const tank = (lv = 1, o = {}) => { H.level.scale.y = Math.max(0.02, 1.9 * lv); H.level.position.y = 0.52; H.tag.p.visible = !!o.tag; H.stamp.visible = !!o.stamp; H.coupon2.visible = !!o.coupon; };
      const baskets = (k) => H.baskets.forEach((b, i) => { const q = E.ss(E.prog(k, i * 0.2, i * 0.2 + 0.6)); b.fill.position.y = 0.2 + 0.36 * q; });

      return [
        // 0 · frame 0: a reply coupon flutters down School Street over the queue toward camera; bills fly; hook title
        { set: "school", f: 0, light: NOON, steady: true,
          cam: (u, lf, f) => { const z = -14 + 16 * E.easeOut(E.prog(f, 0, 66)); return { p: [1.0, 2.9, z + 5.6], t: [2.6, 2.2, z - 2.5], fov: 46 }; },
          act: (S, u, f) => { const z = -14 + 16 * E.easeOut(E.prog(f, 0, 66)); school(f, { coupon: true }); H.coupon0.position.set(2.0 + 0.3 * Math.sin(f * 0.2), 2.4 + 0.15 * Math.sin(f * 0.33), z); H.coupon0.rotation.z = 0.4 * Math.sin(f * 0.17); H.coupon0.rotation.y = 0.5 * Math.sin(f * 0.11);
            for (let i = 0; i < 10; i++) S.actor(QC[i], { key: "q" + i, x: 5.6, z: -10 + i * 1.3, expr: "grin", look: -0.5, prop: i % 3 === 0 ? "up" : null });
            S.sfx("whoosh", 1); for (let t = 4; t < 66; t += 9) S.pop("bill", t, 22, { x: 4.4, y: 2.0, z: z - 1.5 + ((t * 3) % 4) * 0.4, w: 0.3, h: 0.2, rise: 1.0, sfx: t === 4 });
            S.pop("label", 0, 64, { x: 1.85, y: 3.55, z: z + 1.2, w: 1.7, h: 0.4, text: "50% IN 45 DAYS?", bg: GOLD, col: INK, hold: true }); } },
        // 1 · until somebody counted the coupons: night newsroom, the reporter counts a stack of coupons, ticks pop
        { set: "news", word: [0, "somebody"], lead: 2, light: "lamp", cam: CAM.fit([-0.6, 1.25, -1.1], { w: 1.9, a0: 12, a1: 4, elev: 6, push: 0.1 }),
          act: (S, u, f) => { H.tally.draw({ n: 0 }); S.actor("mac", { x: -0.6, z: -0.55, expr: "stern", prop: "hold", look: 0.2 });
            for (let k = 0; k < 3; k++) S.pop("word", tCounted + k * 8, 10, { x: -0.1 + k * 0.25, y: 1.85, z: -0.8, w: 0.3, h: 0.3, text: String(k + 1), col: CREAM, sfx: k === 0 });
            S.pop("ring", tCoupons0, 20, { x: -0.3, y: 0.95, z: -1.0, w: 0.6, h: 0.4 }); } },
        // 2 · Imagine Boston, 1920: whip to a high crane over School Street at noon; the queue stretches along the sidewalk
        { set: "school", word: [1, "Imagine"], trans: "whip", dir: 1, light: NOON, coc: 1, cam: CAM.keys([[0, { p: [-1.5, 9.5, 16], t: [3, 1.5, -6], fov: 46 }], [1, { p: [-0.5, 8.5, 13], t: [3.5, 1.2, -6], fov: 44 }]]),
          act: (S, u, f) => { school(f); queue(S, f); S.pop("label", tBoston + 4, 64, { x: 0.5, y: 6.0, z: 4, w: 3.4, h: 0.75, text: "BOSTON · 1920", bg: NAVY, col: CREAM, hold: true }); } },
        // 3 · Lucky Lou next door made fifty percent: Lou outside the office fanning his cash; +50%; "Easy money!"
        { set: "school", word: [1, "Lucky"], lead: 2, light: NOON, cam: CAM.fit([4.6, 1.35, -1.4], { w: 2.3, a0: -70, a1: -60, elev: 4, push: 0.1 }),
          act: (S, u, f) => { school(f); S.actor("lou", { x: 4.6, z: -1.4, expr: f >= tFifty ? "laugh" : "grin", prop: "up", look: 0.4 });
            S.pop("label", tLucky, 40, { x: 4.6, y: 2.35, z: -1.2, w: 1.3, h: 0.3, text: "LUCKY LOU", bg: NAVY, col: CREAM, hold: true });
            S.pop("word", tFifty, 34, { x: 4.3, y: 2.0, z: -0.4, w: 0.9, h: 0.45, text: "+50%", col: "#4fd18b" });
            for (let t = tFifty; t < tIn1 + 6; t += 6) S.pop("bill", t, 18, { x: 4.6, y: 2.0, z: -1.1, w: 0.3, h: 0.2, rise: 1.0, sfx: t === tFifty });
            S.say("Easy money!", tLucky + 14, 34, { x: 4.6, y: 2.55, z: -1.0, w: 1.2, h: 0.4, tail: "left" }); } },
        // 4 · in forty-five days: the office calendar flips DAY 1 -> 45
        { set: "office", word: [1, "in"], lead: 2, light: "interior", coc: 10, cam: CAM.fit([-2.6, 1.95, -2.9], { w: 1.4, a0: 8, a1: 2, elev: 0, push: 0.12 }),
          act: (S, u, f) => { H.cal.draw({ d: 1 + Math.round(44 * E.ss(E.prog(f, tIn1 + 4, tDays))) }); baskets(1); S.pop("sparks", tDays + 4, 18, { x: -2.6, y: 2.0, z: -2.8, w: 1.0, h: 1.0 }); } },
        // 5 · Charles Ponzi says it's postal coupons: dissolve to the post office, Ponzi at the counter beside the giant coupon
        { set: "post", word: [2, "Charles"], trans: "dissolve", light: "office", cam: CAM.fit([-0.1, 1.3, -0.9], { w: 2.4, a0: 12, a1: 4, elev: 4, push: 0.08 }),
          act: (S, u, f) => { H.coupon.draw({}); S.actor("ponzi", { x: -0.6, z: -0.7, expr: "grin", prop: "point", look: 0.6 });
            S.pop("label", tPonzi2, 46, { x: -0.6, y: 2.35, z: -0.5, w: 1.7, h: 0.32, text: "CHARLES PONZI", bg: NAVY, col: CREAM, hold: true, w: 1.3, x: -0.3 });
            S.pop("ring", tPostal, 22, { x: 0.5, y: 1.5, z: -1.1, w: 1.1, h: 0.75 }); } },
        // 6 · bought cheap abroad: insert on the spinning globe; the coupon gets a CHEAP tag; ABROAD
        { set: "post", word: [2, "bought"], lead: 2, light: "office", coc: 10, cam: CAM.fit([-0.6, 1.6, -1.3], { w: 2.5, a0: -10, a1: -2, elev: 4, push: 0.1 }),
          act: (S, u, f) => { H.globe.sph.rotation.y = f * 0.12; H.coupon.draw({ tag: f >= W(2, "cheap") ? "CHEAP" : null });
            S.pop("label", tAbroad - 2, 30, { x: -0.8, y: 2.35, z: -1.2, w: 0.9, h: 0.3, text: "ABROAD", bg: GOLD, col: INK, hold: true }); S.pop("arrow", tAbroad, 20, { x: -0.4, y: 1.6, z: -1.1, w: 0.25, h: 0.5, dir: "down" }); } },
        // 7 · swapped here for pricier stamps: the coupon flips into a sheet of U.S. stamps; coins
        { set: "post", word: [2, "swapped"], lead: 2, light: "office", coc: 9, cam: CAM.fit([0.5, 1.5, -1.25], { w: 1.5, a0: 6, a1: 12, elev: 2, push: 0.1 }),
          act: (S, u, f) => { const k = E.prog(f, tSwapped, tSwapped + 10); H.coupon.p.rotation.y = Math.PI * 2 * E.ss(k); H.coupon.draw({ stamps: k > 0.5 });
            S.pop("puff", tSwapped + 5, 14, { x: 0.5, y: 1.5, z: -1.1, w: 1.0, h: 0.6 }); S.pop("coin", tStamps, 20, { x: 0.9, y: 1.9, z: -1.0, w: 0.25, h: 0.25, rise: 1.0 });
            S.pop("word", W(2, "pricier"), 26, { x: 0.5, y: 2.15, z: -1.0, w: 1.0, h: 0.35, text: "PROFIT?", col: GOLD }); } },
        // 8 · So you join the School Street line: whip to the end of the queue; YOU at the back
        { set: "school", word: [3, "So"], trans: "whip", dir: -1, light: NOON, cam: CAM.fit([5.5, 1.3, 7.6], { w: 2.8, a0: -34, a1: -26, elev: 5, push: 0.08 }),
          act: (S, u, f) => { school(f); queue(S, f, 9); S.actor("you", { x: 5.55, z: 9.0, expr: "smile", look: -0.4, prop: "hold" });
            S.pop("label", W(3, "you"), 40, { x: 5.55, y: 2.35, z: 9.2, w: 0.8, h: 0.3, text: "YOU", bg: GOLD, col: INK, hold: true }); S.pop("ring", tLine3, 22, { x: 5.6, y: 1.0, z: 3, w: 1.4, h: 2.2 }); } },
        // 9 · Traffic stops.: a black car brakes in a crowd spilling onto the road; HONK!
        { set: "school", word: [3, "Traffic"], lead: 2, light: NOON, cam: CAM.fit([2.2, 1.2, 6.2], { w: 4.2, a0: 26, a1: 20, elev: 6, push: 0.06 }),
          act: (S, u, f) => { school(f, { car: true }); const k = E.easeOut(E.prog(f, tTraffic - 4, tStops)); H.car.body.position.x = -1.2 * (1 - k); H.car.body.rotation.z = 0.04 * Math.sin(f * 0.8) * (1 - E.prog(f, tStops, tStops + 12));
            for (let i = 0; i < 4; i++) S.actor(QC[i], { key: "r" + i, x: 3.2 - i * 0.7, z: 4.6 + (i % 2) * 0.5, expr: "grin", look: -0.3 });
            S.kick(tStops, 0.08); S.pop("impact", tStops, 24, { x: 1.4, y: 2.0, z: 7.0, w: 1.3, h: 0.45, text: "HONK!" }); } },
        // 10 · Clerks stuff cash into baskets: the office, clerks behind the counter; wastebaskets fill with bills
        { set: "office", word: [4, "Clerks"], lead: 2, light: "interior", cam: CAM.fit([-0.4, 1.3, -0.9], { w: 3.4, a0: -10, a1: -2, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.cal.draw({ d: 45 }); baskets(E.prog(f, tCash4, tAnd4)); S.actor("clerk", { key: "c1", x: -1.2, z: -2.0, expr: "grin", prop: "hold", look: 0.2 }); S.actor("clerk", { key: "c2", x: 0.4, z: -2.0, expr: "laugh", prop: "up", look: -0.2 });
            for (let t = tCash4; t < tAnd4; t += 5) S.pop("bill", t, 16, { x: -1.6 + ((t * 7) % 3) * 1.2, y: 1.3, z: -0.6, w: 0.3, h: 0.2, rise: -0.6, sfx: t === tCash4 });
            S.pop("label", tBaskets, 28, { x: -0.4, y: 2.6, z: -0.6, w: 1.2, h: 0.3, text: "BASKETS", bg: GREEN, col: CREAM, hold: true }); } },
        // 11 · and closets.: the closet door bursts open, cash spills out; STUFFED!
        { set: "office", word: [4, "and"], lead: 0, light: "interior", cam: CAM.fit([2.6, 1.3, -2.3], { w: 2.4, a0: -22, a1: -14, elev: 4, push: 0.1 }),
          act: (S, u, f) => { const k = E.back(E.prog(f, tClosets - 2, tClosets + 6)); H.closet.leaf.rotation.y = -1.6 * k; S.actor("clerk", { key: "c3", x: 1.5, z: -1.7, expr: f >= tClosets ? "shock" : "smile", prop: f >= tClosets ? "fists" : null, look: 0.6 });
            S.kick(tClosets, 0.08); for (let t = tClosets; t < tClosets + 24; t += 3) S.pop("bill", t, 20, { x: 2.8 + ((t * 5) % 3) * 0.2 - 0.2, y: 1.3, z: -2.3, w: 0.3, h: 0.2, rise: 0.8, sfx: t === tClosets });
            S.pop("impact", tClosets + 2, 24, { x: 2.6, y: 2.6, z: -2.0, w: 1.3, h: 0.45, text: "STUFFED!" }); } },
        // 12 · But how do little coupons pay millions?: YOU in the office holding one tiny coupon before the cash counter; ? marks
        { set: "office", word: [5, "But"], lead: 2, light: "interior", cam: CAM.fit([0.2, 1.3, -0.4], { w: 2.4, a0: 14, a1: 6, elev: 3, push: 0.1 }),
          act: (S, u, f) => { H.cal.draw({ d: 45 }); baskets(1); H.closet.leaf.rotation.y = -1.6; S.actor("you", { x: 0.3, z: -0.3, expr: "nervous", prop: "hold", look: -0.4 });
            S.pop("label", tLittle, 22, { x: 0.3, y: 1.05, z: 0.1, w: 0.36, h: 0.2, text: "COUPON", bg: "#dceaf0", col: INK, hold: true, pop: false });
            S.pop("word", tMillions, 30, { x: -0.7, y: 2.4, z: -0.6, w: 1.4, h: 0.45, text: "MILLIONS?", col: GOLD });
            S.pop("question", W(5, "how"), 30, { x: 0.8, y: 2.0, z: -0.3, w: 0.35, h: 0.45 }); S.pop("question", tMillions, 26, { x: -0.1, y: 2.1, z: -0.3, w: 0.35, h: 0.45, sfx: false }); } },
        // 13 · A newspaper did the math: whip to the newsroom wide; the reporter rolls paper into the typewriter; "Let's count."
        { set: "news", word: [6, "A"], trans: "whip", dir: 1, light: "lamp", cam: CAM.fit([0, 1.5, -1.0], { w: 3.6, a0: -14, a1: -6, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.tally.draw({ n: 0 }); S.actor("mac", { x: -0.9, z: -0.6, expr: "stern", prop: "point", look: 0.6 });
            S.say("Let's count.", tA6 + 4, 36, { x: -0.3, y: 2.3, z: -0.4, w: 1.3, h: 0.44, tail: "left" }); S.pop("ring", tMath, 20, { x: 0.9, y: 1.9, z: -2.8, w: 1.9, h: 2.1 }); } },
        // 14 · about 160 million coupons needed: the tally board, the NEEDED bar races up to 160,000,000
        { set: "news", word: [6, "one"], lead: 6, light: "lamp", coc: 10, cam: CAM.fit([0.9, 1.9, -2.9], { w: 1.95, a0: 6, a1: 0, elev: 0, push: 0.1 }),
          act: (S, u, f) => { H.tally.draw({ n: 160e6 * E.ss(E.prog(f, tOne6, tNeeded)) }); S.pop("arrow", tSixty, 24, { x: 0.15, y: 1.9, z: -2.7, w: 0.25, h: 0.6, dir: "up" }); S.pop("sparks", tNeeded + 2, 18, { x: 0.6, y: 2.6, z: -2.7, w: 0.8, h: 0.6 }); } },
        // 15 · About 27,000 existed.: smash; the EXISTED bar is a sliver; the reporter is shocked
        { set: "news", word: [7, "About"], trans: "smash", light: (u) => K.mixLight(K.light("lamp"), K.light("danger"), 0.3), cam: CAM.fit([0.4, 1.6, -2.0], { w: 2.9, a0: -12, a1: -6, elev: 3, push: 0.08 }),
          act: (S, u, f) => { H.tally.draw({ n: 160e6, e: f >= tTwSeven }); S.actor("mac", { x: -0.6, z: -1.4, expr: f >= tExisted ? "shock" : "stern", prop: f >= tExisted ? "fists" : null, look: 0.6 });
            S.pop("exclaim", tExisted, 26, { x: -0.3, y: 2.25, z: -1.3, w: 0.3, h: 0.45 }); S.pop("ring", tTwSeven + 4, 22, { x: 1.35, y: 1.25, z: -2.8, w: 0.8, h: 0.5 }); } },
        // 16 · You see, it's a bathtub: whip to Lou's bathroom; Lou with a bucket beside the claw-foot tub
        { set: "bath", word: [8, "You"], trans: "whip", dir: -1, light: "interior", cam: CAM.fit([0.3, 1.1, -1.2], { w: 3.2, a0: -12, a1: -4, elev: 6, push: 0.08 }),
          act: (S, u, f) => { H.water.position.y = 0.86; H.stream.visible = false; H.bucket.position.set(1.25, 0.85, -0.7); S.actor("lou", { x: 1.4, z: -0.7, expr: "smile", prop: "hold", look: -0.5 });
            S.pop("ring", tBathtub, 22, { x: 0, y: 0.6, z: -1.4, w: 2.4, h: 1.1 }); } },
        // 17 · with the drain open.: top-down insert, the drain swirls; GLUG
        { set: "bath", word: [8, "drain"], lead: 4, light: "interior", coc: 10, cam: CAM.keys([[0, { p: [-0.4, 2.5, -0.3], t: [-0.6, 0.6, -1.5], fov: 40 }], [1, { p: [-0.45, 2.3, -0.45], t: [-0.6, 0.6, -1.5], fov: 38 }]]),
          act: (S, u, f) => { H.water.position.y = 0.86 - 0.03 * E.prog(f, tDrain, tIts8); H.stream.visible = false; H.swirl.rotation.y = f * 0.4; H.swirl.position.y = H.water.position.y + 0.025; H.bucket.visible = false;
            S.fx("ring", { x: -0.6, y: H.water.position.y + 0.05, z: -1.5, w: 0.5 + 0.08 * Math.sin(f * 0.5), h: 0.5 }); S.pop("word", tOpen, 26, { x: -0.6, y: 1.05, z: -1.2, w: 0.6, h: 0.28, text: "GLUG", col: BLUE }); } },
        // 18 · It's full only while someone pours.: the family queue with buckets; Lou pours, the level holds
        { set: "bath", word: [8, "It's", 1], lead: 2, light: "interior", cam: CAM.fit([0.6, 1.2, -1.0], { w: 3.4, a0: 18, a1: 10, elev: 5, push: 0.08 }),
          act: (S, u, f) => { H.water.position.y = 0.86 + 0.01 * Math.sin(f * 0.3); H.swirl.rotation.y = f * 0.4; H.swirl.position.y = H.water.position.y + 0.025; H.stream.visible = true; H.stream.scale.y = 1 + 0.1 * Math.sin(f * 0.9); H.bucket.position.set(0.75, 1.15, -1.25); H.bucket.rotation.z = 1.2;
            S.actor("lou", { x: 1.15, z: -0.95, expr: "grin", prop: "up", look: -0.6 }); S.actor("crowdB", { key: "b1", x: 1.9, z: -0.4, expr: "smile", prop: "hold", look: -0.6 }); S.actor("kid", { key: "b2", x: 2.4, z: 0.1, expr: "grin", prop: "hold", look: -0.6 });
            S.pop("word", tPours, 26, { x: 0.3, y: 1.9, z: -1.2, w: 0.9, h: 0.32, text: "POUR!", col: BLUE }); S.pop("puff", tPours, 14, { x: 0.6, y: 0.7, z: -1.4, w: 0.6, h: 0.3, col: "#bfe8ff" }); } },
        // 19 · Lou's profit wasn't coupons.: push through into the indigo stage; Lou at the tap catching coins; LOU'S PROFIT
        { set: "tank", word: [9, "Lou's"], trans: "zoom", light: PT, cam: CAM.fit([0.8, 1.4, -1.5], { w: 4.2, a0: -8, a1: 2, elev: 6, push: 0.06 }),
          act: (S, u, f) => { tank(0.7); S.actor("lou", { x: 2.25, z: -1.1, expr: "laugh", prop: "hold", look: -0.6 });
            for (let t = S.a + 4; t < tIt9; t += 6) S.pop("coin", t, 14, { x: 1.85, y: 0.75, z: -1.3, w: 0.18, h: 0.18, rise: -0.4, sfx: t === S.a + 4 });
            S.pop("label", tLous + 4, 40, { x: 2.1, y: 2.4, z: -1.0, w: 1.3, h: 0.3, text: "LOU'S PROFIT", bg: GREEN, col: CREAM, hold: true, x: 1.7, w: 1.2 });
            S.pop("label", tCoupons9, 24, { x: 0, y: 3.2, z: -1.2, w: 1.5, h: 0.32, text: "COUPONS: NONE", bg: RED, col: CREAM, hold: true }); } },
        // 20 · It was your deposit.: YOU on the platform drop coins into the funnel; they run through the tank and out of Lou's tap
        { set: "tank", word: [9, "It"], lead: 2, light: PT, cam: CAM.fit([-1.4, 1.8, -1.5], { w: 3.4, a0: 10, a1: 4, elev: 5, push: 0.08 }),
          act: (S, u, f) => { tank(0.7); S.actor("you", { x: -2.65, y: 1.1, z: -1.4, expr: "smile", prop: "hold", look: 0.6 }); S.actor("lou", { x: 2.25, z: -1.1, expr: "grin", prop: "hold", look: -0.6 });
            for (let t = tYour9 - 4; t < tDeposit + 14; t += 5) S.pop("coin", t, 14, { x: -2.0, y: 2.55, z: -1.4, w: 0.18, h: 0.18, rise: -0.5, sfx: t === tYour9 - 4 });
            S.pop("label", tDeposit - 4, 34, { x: -2.3, y: 3.35, z: -1.2, w: 1.3, h: 0.3, text: "YOUR DEPOSIT", bg: GOLD, col: INK, hold: true }); S.pop("arrow", tDeposit, 24, { x: 0.2, y: 3.0, z: -1.2, w: 0.25, h: 0.55, dir: "down" }); } },
        // 21 · Then the questions started: dissolve to School Street; a newsboy waves the paper, question marks rain over the queue
        { set: "school", word: [10, "Then"], trans: "dissolve", light: NOON, cam: CAM.fit([4.4, 1.4, 2.6], { w: 3.4, a0: -34, a1: -26, elev: 5, push: 0.08 }),
          act: (S, u, f) => { school(f, { paper: true }); H.paper.draw({ l1: "QUESTIONS", l2: "FOR PONZI", small: true }); H.paper.p.position.set(3.6, 1.15, 2.7); H.paper.p.rotation.y = -0.5;
            S.actor("kid", { key: "nb", x: 3.6, z: 2.4, expr: "laugh", prop: "hold", look: 0.5 }); queue(S, f, 5, { expr: "nervous" });
            for (let i = 0; i < 4; i++) S.pop("question", tQuestions + i * 5, 26, { x: 5.0 + (i % 2) * 0.6, y: 2.1, z: 0.4 + i * 0.8, w: 0.3, h: 0.4, sfx: i === 0 }); } },
        // 22 · and the pouring stopped.: the tank stage; the funnel is empty, the gold level sinks, Lou's tap drips; uh-oh
        { set: "tank", word: [10, "and"], lead: 0, light: PT, cam: CAM.fit([0.8, 1.3, -1.5], { w: 3.8, a0: 10, a1: 16, elev: 5, push: 0.08 }),
          act: (S, u, f) => { tank(0.7 - 0.62 * E.ss(E.prog(f, tPouring, tStopped + 20))); S.actor("lou", { x: 2.25, z: -1.1, expr: f >= tStopped ? "nervous" : "smile", prop: "hold", look: -0.6 });
            S.pop("word", tStopped + 2, 26, { x: 1.85, y: 1.2, z: -1.2, w: 0.6, h: 0.3, text: "drip", col: "#cfeaff" }); S.pop("sweat", tStopped + 6, 24, { x: 2.5, y: 1.9, z: -1.0, w: 0.25, h: 0.25, pop: false }); } },
        // 23 · In August, Ponzi was arrested.: whip to School Street at sunset; a policeman leads Ponzi; PONZI ARRESTED paper
        { set: "school", word: [11, "In"], trans: "whip", dir: 1, light: "sunset", cam: CAM.fit([-3.4, 1.3, 3.0], { w: 3.4, a0: 22, a1: 14, elev: 4, push: 0.08 }),
          act: (S, u, f) => { school(f, { paper: true }); H.paper.draw({ l1: "PONZI", l2: "ARRESTED" }); H.paper.p.position.set(-4.4, 1.15, 3.6); H.paper.p.rotation.y = 0.4;
            const z = 2.2 + 0.6 * E.prog(f, S.a, S.b); S.actor("cop", { x: -2.6, z, expr: "stern", prop: "point", mode: "stroll", phase: f * 0.05, look: 0.2 }); S.actor("ponzi", { x: -3.4, z: z - 0.3, expr: "nervous", mode: "stroll", phase: f * 0.05 + 0.5, look: 0.2 });
            S.pop("label", tAugust, 46, { x: -3.0, y: 2.6, z: 2.6, w: 1.5, h: 0.34, text: "AUGUST 1920", bg: RED, col: CREAM, hold: true }); S.kick(tArrested + 4, 0.05); } },
        // 24 · He promised profits from trading coupons.: the tank stage in spotlight; Ponzi alone holding a reply coupon (music stops)
        { set: "tank", word: [12, "He"], lead: 2, light: (u) => K.mixLight(PT, K.light("danger"), 0.35), cam: CAM.fit([0.3, 1.3, 0.2], { w: 2.4, a0: -10, a1: -4, elev: 3, push: 0.1 }),
          act: (S, u, f) => { tank(0.08, { coupon: true }); H.coupon2.position.set(0.7, 1.15, 0.55); H.coupon2.rotation.z = 0.15 * Math.sin(f * 0.1);
            S.actor("ponzi", { x: 0.3, z: 0.3, expr: "grin", prop: "hold", look: 0 }); S.pop("label", tTrading, 34, { x: 0.3, y: 2.4, z: 0.4, w: 1.6, h: 0.3, text: "COUPON TRADING", bg: GOLD, col: INK, hold: true }); } },
        // 25 · The only thing he ever traded: he flicks the coupon away and points at the line of people
        { set: "tank", word: [13, "The"], lead: 2, light: (u) => K.mixLight(PT, K.light("danger"), 0.35), cam: CAM.fit([-0.9, 1.4, -0.4], { w: 3.6, a0: 14, a1: 8, elev: 4, push: 0.08 }),
          act: (S, u, f) => { tank(0.08, { coupon: true }); const k = E.easeOut(E.prog(f, tTraded - 4, tTraded + 12)); H.coupon2.position.set(0.7 + 2.5 * k, 1.15 + 1.6 * k, 0.55); H.coupon2.rotation.z = 6 * k;
            S.actor("ponzi", { x: 0.3, z: 0.3, expr: "grin", prop: "point", look: -0.6 }); S.actor("you", { x: -2.65, y: 1.1, z: -1.4, expr: "smile", prop: "hold", look: 0.4 });
            S.pop("puff", tTraded, 14, { x: 1.2, y: 1.4, z: 0.5, w: 0.5, h: 0.3 }); } },
        // 26 · was the next investor.: YOU on the platform; NEXT INVESTOR tag pops on "next"; a giant SOLD stamp slams down on "investor."
        { set: "tank", word: [13, "was"], lead: 2, light: (u) => K.mixLight(PT, K.light("danger"), 0.35), cam: CAM.fit([-2.2, 2.0, -1.4], { w: 2.6, a0: 10, a1: 16, elev: 3, push: 0.08 }),
          act: (S, u, f) => { const hit = tInvestor + 4; tank(0.08, { tag: f >= tNext - 2, stamp: true }); const k = E.easeIn(E.prog(f, hit - 6, hit)); H.stamp.position.y = 6 - (6 - 1.15) * k;
            H.tag.p.scale.setScalar(Math.max(0.01, E.back(E.prog(f, tNext - 2, tNext + 6))));
            S.actor("you", { x: -2.65, y: 1.1, z: -1.6, expr: f >= hit ? "dazed" : "shock", prop: f >= hit ? null : "fists", mode: f >= hit ? "fall" : "stand", look: 0.2 });
            S.kick(hit, 0.22); S.pop("impact", hit, 26, { x: -1.6, y: 2.6, z: -1.0, w: 1.3, h: 0.5, text: "THUD!" }); S.pop("stars", hit + 6, 24, { x: -2.3, y: 1.6, z: -1.2, w: 0.7, h: 0.4 }); } },
        // 27 · question shot: calm School Street at noon, the queue gone; YOU face camera in the lower half and point up
        { set: "school", word: [14, "Would"], light: NOON, steady: true, cam: CAM.fit([4.2, 1.0, 2.0], { w: 3.0, a0: -24, a1: -26, elev: 2, push: 0.03, dy: 0.7 }),
          act: (S, u, f) => { school(f); S.actor("you", { x: 4.2, z: 2.0, expr: "smile", prop: "up", look: 0 }); } },
      ];
    })(),
  };
};
