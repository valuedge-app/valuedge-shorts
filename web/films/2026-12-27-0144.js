// "Customers Who Were Never Born" — Equity Funding Corporation of America (Los Angeles, founded 1960, public 1964) sold life
// insurance policies on to reinsurers for cash; tens of thousands of the policyholders were invented (names, ages, medical
// histories), kept in a computer; it invented new fake policies to pay the premiums owed on the old ones and sometimes claimed
// fake policyholders had died to collect death benefits (Wikipedia, MoneyWeek, Fortune 1973, Sage). About $2 billion of its
// insurance in force was fiction (Fortune 1973, BRG). In March 1973 a former employee told a securities analyst; trading was
// halted and the company filed for bankruptcy on April 5, 1973; investors lost about $300 million (Wikipedia, MoneyWeek, Fortune).
// Invented for illustration: Walt ("you"), the clerks, the paper people, the reinsurance teller and every set and sign.
// No real executive, employee or analyst depicted; no living person; no logo (the company name only as plain painted words).
// Worlds: a sunny 1970s Los Angeles boulevard with palm trees (by night with a phone booth); a mustard-and-orange 1970s
// insurance office floor with typewriters and a growing tower of policy folders; a marble reinsurance hall where a teller trades
// cash for folders; a white "paper-people ward" (metaphor: invented customers kept alive by a computer with heart monitors);
// a purple stage where a tower of credit cards grows card on card and collapses (analogy + payoff); Walt's 1970s kitchen.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#c8322c", GREEN = "#2f8a4e", ORANGE = "#e07a2e", TEAL = "#2a8a8a", MANILA = "#e8c98a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.62; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // a giant credit card face: colour, chip, number dots and a label
  const cardTex = (B, col, label) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 640; const c = cv.getContext("2d");
    c.fillStyle = col; c.fillRect(0, 0, 1024, 640); c.fillStyle = "rgba(255,255,255,0.18)"; c.beginPath(); c.arc(860, 120, 260, 0, 7); c.fill();
    c.fillStyle = GOLD; c.fillRect(90, 200, 150, 115); c.strokeStyle = "#a8862a"; c.lineWidth = 6; c.strokeRect(90, 200, 150, 115);
    c.fillStyle = CREAM; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(110 + i * 52 + Math.floor(i / 4) * 24, 420, 13, 0, 7); c.fill(); }
    c.font = "bold 92px Georgia, serif"; c.fillText(label, 90, 560); return tex(B, cv); };
  // a paper person's face on the heart monitor: a green pulse line (flat when "dead")
  const pulse = (x, k) => 0.5 + (Math.abs(((x * 3 + k) % 1) - 0.5) < 0.06 ? 0.38 * Math.sin(((x * 3 + k) % 1) * 60) : 0);

  return {
    cast: {
      walt: { jacket: "#b8742e", pants: "#4a3a2a", boots: "#2a1a14", hat: "hair", hair: "#6a3a1a", skin: "#f2c8a0", buttons: "#f0e0b0", moustache: "#5a3418" },
      clerk: { jacket: TEAL, pants: "#3a3a42", boots: "#1a1a1e", hat: "hair", hair: "#2a1a10", skin: "#c8906a", buttons: "#e8e8e8" },
      clerk2: { jacket: "#d86a8a", pants: "#3a3a52", boots: "#1a1a1e", hat: "hair", hair: "#e8c060", skin: "#f5d0b0", dress: "#d86a8a" },
      paper: { jacket: "#f4f1e8", pants: "#e4e0d6", boots: "#d8d4ca", hat: "hair", hair: "#d0ccc0", skin: "#fbf8f0", buttons: "#c8c4ba" },
      teller: { jacket: "#3a3a52", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#e8b890", moustache: "#3a2a1a", buttons: GOLD },
      caller: { jacket: "#5a6a3a", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#3a2a1a", skin: "#dcae88", buttons: "#e8e8e8" },
    },
    sets: {
      // 1970s Los Angeles boulevard: palm trees, glass towers, the company's sign, a phone booth (lit by night)
      blvd: (B) => {
        B.set.street({ style: ["modern", "shop"], signs: ["EQUITY FUNDING", "DINER", "MOTEL", "RECORDS"], seed: 17, length: 60, road: 10 });
        for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) B.prop.tree({ kind: "palm", x: sx * 6.6, z: 10 - i * 8, s: 1.1 });
        H.booth = B.grp(4.2, 0, 3.0, -PI / 2, 1); B.box(1.0, 2.3, 1.0, "glass:#9ad0ea", 0, 0, 0, { in: H.booth }); B.box(1.06, 0.2, 1.06, RED, 0, 2.3, 0, { in: H.booth });
        B.plate(0.8, 0.18, fit(B, "PHONE", RED, CREAM, 0.8, 0.18), 0, 2.4, 0.54, { in: H.booth, d: 0.02 });
        B.prop.lampPost({ x: 5.2, z: 1.6 }); B.lamp(4.2, 2.2, 3.0, "#fff0c0", 2.2, 6);
      },
      // 1970s insurance office: mustard walls, orange carpet, rows of desks with typewriters, a tower of policy folders
      office: (B) => {
        B.set.room({ style: "office", w: 10, d: 7, h: 3.4, wall: "plaster:#e2b860", floor: "carpet:#c8692e", windows: [-3.4], door: false });
        B.plate(3.6, 0.55, fit(B, "EQUITY FUNDING", INK, GOLD, 3.6, 0.55, 1), -0.6, 2.75, -3.46, { d: 0.03 });
        for (const [x, z] of [[-2.4, -1.6], [0, -1.6], [-2.4, 0.2], [0, 0.2]]) { B.prop.desk({ x, z, w: 1.6, col: "floor:#8a5a30" });
          B.box(0.5, 0.18, 0.4, "#5a7a8a", x + 0.2, 0.81, z, {}); B.box(0.5, 0.12, 0.08, "#2a2d36", x + 0.2, 0.99, z - 0.14, {}); B.box(0.3, 0.05, 0.22, CREAM, x - 0.4, 0.81, z, { ry: 0.3 }); }
        for (let i = 0; i < 3; i++) B.box(0.6, 1.4, 0.6, "metal:#8a9aa0", -4.4 + i * 0.66, 0, -3.0);
        H.tower = []; for (let i = 0; i < 22; i++) H.tower.push(B.dyn(B.box(0.7, 0.13, 0.5, i % 3 ? MANILA : "#d8b070", 2.9 + ((i * 37) % 7 - 3) * 0.015, i * 0.135, -2.4, { ry: ((i * 53) % 9 - 4) * 0.03 })));
        H.bk = B.dyn(B.plate(2.4, 0.55, fit(B, "BANKRUPT", RED, CREAM, 2.4, 0.55, 1), -0.6, 2.75, -3.4, { d: 0.03 }));
        B.prop.lamp({ kind: "hang", x: -1.2, y: 3.4, z: -0.7, intensity: 2.2 }); B.prop.plant({ x: 4.3, z: -2.9 });
      },
      // marble reinsurance hall: a long counter, the teller, a pile of policy folders and a money bag
      hall: (B) => {
        B.set.room({ style: "bank", w: 9, d: 7, h: 4.2, door: false });
        B.plate(3.4, 0.5, fit(B, "REINSURANCE", "#2a3a5a", GOLD, 3.4, 0.5, 1), 0, 3.3, -3.46, { d: 0.03 });
        for (const x of [-3.2, 3.2]) B.cyl(0.3, 0.3, 4.2, "marble", x, 0, -2.8, { seg: 16 });
        B.prop.counter({ x: 0, z: -1.0, w: 4.4, h: 1.1 });
        H.folders = []; for (let i = 0; i < 6; i++) H.folders.push(B.dyn(B.box(0.6, 0.11, 0.42, MANILA, -0.9, 1.1 + i * 0.115, -0.95, { ry: (i % 3 - 1) * 0.08 })));
        H.bag = B.dyn(B.prop.moneyBag({ x: 0.9, y: 1.1, z: -0.95, size: 0.7 }));
        B.prop.lamp({ kind: "hang", x: 0, y: 4.2, z: -1.0, intensity: 2.4, col: "#c9a44a" });
      },
      // metaphor: the paper-people ward — white beds, pale paper customers, heart monitors wired to one big computer
      ward: (B) => {
        B.set.stage({ floor: "#e8eef2", back: "#cfe0ea" });
        H.mon = [];
        for (let i = 0; i < 4; i++) { const x = -2.4 + i * 1.6; B.box(1.2, 0.45, 2.0, "#f8f8f8", x, 0, -1.2); B.box(1.24, 0.6, 0.08, "metal:#9aa8b0", x, 0, -2.2); B.box(0.6, 0.12, 0.4, "#ffffff", x, 0.45, -1.9);
          H.mon.push(B.prop.screen({ x, z: -2.5, w: 0.8, h: 0.5, y0: 1.7, bg: "#0e2a22", line: "#5af08a", label: "", curve: (u) => pulse(u, i * 0.3) }));
          B.cyl(0.02, 0.02, 1.7, "#7a8a92", x, 0, -2.5, { seg: 6 }); }
        H.comp = B.grp(4.6, 0, -2.0, -0.5, 1); B.box(1.4, 2.2, 0.9, "#e4e0d4", 0, 0, 0, { in: H.comp }); B.box(1.42, 0.2, 0.92, ORANGE, 0, 2.0, 0, { in: H.comp });
        B.plate(1.2, 0.26, fit(B, "COMPUTER", INK, CREAM, 1.2, 0.26), 0, 1.75, 0.46, { in: H.comp, d: 0.02 });
        H.blink = []; for (let i = 0; i < 12; i++) H.blink.push(B.dyn(B.ball(0.045, i % 3 ? "#ffd84a" : "#ff5a4a", -0.5 + (i % 6) * 0.2, 0.9 + Math.floor(i / 6) * 0.25, 0.46, { in: H.comp })));
        for (let i = 0; i < 4; i++) B.cyl(0.025, 0.025, 2.2 + i * 1.4, "#3a3a44", 2.6 - i * 0.8, 0.03, -2.6, { rz: PI / 2, seg: 6 });
        B.lamp(0, 4, 1.5, "#ffffff", 1.2, 14);
      },
      // analogy + payoff: a purple stage where credit cards stack into a tower
      cards: (B) => {
        B.set.stage({ floor: "#3a2a5a", back: "#2a1e46" });
        const cols = [RED, TEAL, GOLD, GREEN, ORANGE, "#6a5ac8", "#d86a8a", "#3a7aa8"];
        H.cards = []; for (let i = 0; i < 16; i++) { const g = B.dyn(B.grp(((i * 41) % 7 - 3) * 0.03, 0.06 + i * 0.13, -1.0, ((i * 29) % 9 - 4) * 0.06, 1));
          B.box(1.5, 0.1, 0.95, cols[i % 8], 0, 0, 0, { in: g }); B.plate(1.46, 0.92, cardTex(B, cols[i % 8], i === 0 ? "THIS MONTH" : i === 1 ? "NEW CARD" : "CARD " + (i + 1)), 0, 0.106, 0, { in: g, d: 0.005, rx: -PI / 2 });
          H.cards.push(g); }
        B.box(3.4, 0.06, 2.6, "#4a3a6a", 0, 0, -1.0); B.lamp(0, 4.5, 1.8, "#fff0e0", 1.4, 14); B.lamp(-2.5, 2.5, 0, "#c8a0ff", 0.8, 10);
      },
      // Walt's 1970s kitchen: orange table, a TV with the share price, the newspaper, the share certificate
      kitchen: (B) => {
        B.set.room({ style: "kitchen", w: 7, d: 5, h: 3.0, windows: [1.8], door: false });
        B.box(2.6, 0.9, 0.6, "#e08a3a", -1.6, 0, -2.15); B.box(2.6, 0.06, 0.62, "#f4efe2", -1.6, 0.9, -2.15);
        B.prop.table({ x: 0.3, z: -0.9, w: 1.3, d: 0.8, h: 0.75, col: "#e07a2e" }); B.prop.chair({ x: 0.3, z: -1.55, col: "#8a5a30" });
        H.tv = B.prop.screen({ x: 2.4, z: -2.2, w: 0.9, h: 0.65, y0: 1.0, bg: "#14202a", line: "#5af08a", label: "EQUITY FUNDING", curve: (x) => 0.2 + 0.6 * x, stand: true });
        H.cert = B.dyn(B.plate(0.6, 0.4, fit(B, "100 SHARES", CREAM, TEAL, 0.6, 0.4, 1), 0.15, 0.76, -0.85, { d: 0.01, rx: -PI / 2 }));
        H.cert2 = B.dyn(B.plate(0.6, 0.4, fit(B, "100 SHARES", "#8a8a86", "#4a4a4a", 0.6, 0.4, 1), 0.15, 0.765, -0.85, { d: 0.01, rx: -PI / 2 }));
        B.cyl(0.05, 0.04, 0.1, "#f4efe2", 0.6, 0.75, -0.8, { seg: 10 }); B.prop.clock({ x: -1.4, y: 2.2, z: -2.45, r: 0.28 });
      },
    },
    shots: (() => {
      const DAY = K.light("day", { hemi: 1.7 }), NIGHT = K.light("night", { hemi: 1.7 }), OFFICE = K.light("office", { hemi: 1.8 }), ONIGHT = K.light("lamp", { hemi: 1.6 });
      const HALL = K.light("interior", { hemi: 1.8 }), WARD = K.light("day", { hemi: 1.9 }), WDARK = K.light("cold", { hemi: 1.7 }), CARDS = K.light("neon", { hemi: 1.7 }), KIT = K.light("golden", { hemi: 1.8 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const tower = (n) => H.tower.forEach((b, i) => (b.visible = i < n));
      const cards = (n) => H.cards.forEach((c, i) => (c.visible = i < n));
      const blink = (f) => H.blink.forEach((b, i) => (b.visible = ((f >> 3) + i * 5) % 3 !== 0));
      const beat = (f, dead) => H.mon.forEach((m, i) => m.draw({ curve: dead === i ? () => 0.5 : (u) => pulse(u, i * 0.3 + f * 0.02), ck: dead === i ? "d" : "" + (f >> 1) + i, t: 1 }));
      const cert = (dark) => { H.cert.visible = !dark; H.cert2.visible = dark; };
      const wSoar = W(0, "soar"), wNever = W(0, "never"), wBorn = W(0, "born.");
      const wEarly = W(1, "early"), wYou1 = W(1, "You"), wFast = W(1, "fast-growing");
      const wSecret = W(2, "secret:"), wSold = W(2, "sold"), wCash = W(2, "cash.");
      const wInv = W(3, "invented:"), wNames = W(3, "names,"), wAges = W(3, "ages,"), wMed = W(3, "medical");
      const wComp = W(4, "computer"), wAlive = W(4, "alive.");
      const wFake = W(5, "Fake"), wNo = W(5, "no"), wSo5 = W(5, "So"), wPaid = W(5, "paid?");
      const wSee = W(6, "see,"), wCard = W(6, "card"), wNew6 = W(6, "new");
      const wEvery = W(7, "every"), wMore = W(7, "more"), wCover = W(7, "cover"), wBatch = W(7, "batch.");
      const wDied = W(8, "died,"), wDeath = W(8, "death");
      const wTwo = W(9, "two"), wFiction = W(9, "fiction.");
      const wMarch = W(10, "March"), wFormer = W(10, "former"), wCalled = W(10, "called"), wAnalyst = W(10, "analyst.");
      const wWithin = W(11, "Within"), wBank = W(11, "bankrupt,"), wShare = W(11, "shareholders"), wDollars = W(11, "dollars.");
      const wEveryT = W(12, "every"), wBill = W(12, "bill.");
      const wLie = W(13, "lie"), wGrow = W(13, "growing."), wUntil = W(13, "Until"), wCant = W(13, "can't.");
      // hook camera: falls from above the office through a blizzard of policies to the folder tower
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, wNever - 4)); return { p: [1.0 + 0.6 * k, 3.0 - 1.0 * k, 3.6 - 0.2 * k], t: [2.7, 0.7 + 0.9 * k, -2.4], fov: 48 }; };

      return [
        // 0 · The customers who made this stock soar: frame 0 — the camera falls through a blizzard of policies onto the folder tower; arrow up
        { set: "office", f: 0, light: OFFICE, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          tower(Math.min(22, 8 + Math.floor(f / 4))); H.bk.visible = false; titled(S, hookCam(f), "CUSTOMERS NEVER BORN");
          for (let i = 0; i < 7; i++) S.pop("page", i * 6, 50, { x: 0.8 + (i % 4) * 0.7, y: 3.2 - (i % 3) * 0.4, z: -1.6 + (i % 2) * 0.8, w: 0.3, h: 0.3, rise: -1.2, spin: 2, pop: false, sfx: false });
          S.pop("arrow", wSoar - 4, 40, { x: 2.0, y: 2.6, z: -2.0, w: 0.45, h: 0.7, dir: "up" }); } },
        // 1 · had never been born.: cut to the white ward — a pale paper person sits up on a bed: NEVER BORN
        { set: "ward", word: [0, "never"], lead: 6, trans: "whip", dir: 1, light: WARD, coc: 6, cam: CAM.fit([-0.8, 1.15, -1.3], { w: 1.8, a0: -12, a1: -4, elev: 3, push: 0.08 }), act: (S, u, f) => {
          beat(f); S.actor("paper", { x: -0.8, y: 0.45, z: -1.4, expr: "smile", mode: "sit", look: 0.2 });
          S.pop("label", wNever, 44, { x: -0.8, y: 2.0, z: -1.1, w: 1.15, h: 0.28, text: "NEVER BORN", bg: INK, col: CREAM, hold: true }); } },
        // 2 · The early seventies.: whip to the sunny palm-lined Los Angeles boulevard: LOS ANGELES, 1970s
        { set: "blvd", word: [1, "The"], trans: "whip", dir: -1, light: DAY, coc: 3, cam: CAM.keys([[0, { p: [0, 1.6, 14], t: [-1.2, 2.4, 2], fov: 46 }], [1, { p: [0.3, 1.6, 12.0], t: [-1.2, 2.5, 2], fov: 46 }]]), act: (S, u, f) => {
          S.actor("walt", { x: -0.8, z: 8.5, expr: "smile", mode: "stroll", phase: f * 0.05, look: 0.3 });
          S.pop("label", wEarly - 2, 50, { x: -0.5, y: 2.75, z: 8.0, w: 1.5, h: 0.32, text: "LOS ANGELES, 1970s", bg: GOLD, col: INK, hold: true }); } },
        // 3 · You own Equity Funding,: whip to the kitchen — Walt proudly holds the share certificate: YOU: WALT
        { set: "kitchen", word: [1, "You"], trans: "whip", dir: 1, light: KIT, coc: 5, cam: CAM.fit([0.3, 1.45, -0.6], { w: 2.0, a0: -8, a1: -2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          cert(false); H.tv.draw({ t: 0.6 }); S.actor("walt", { x: 0.3, z: -0.5, expr: "grin", prop: "paper", look: 0.1 });
          S.pop("label", wYou1 + 2, 50, { x: 0.3, y: 2.3, z: -0.3, w: 1.0, h: 0.28, text: "YOU: WALT", bg: GOLD, col: INK, hold: true }); } },
        // 4 · a fast-growing life insurer.: dissolve to the busy office — clerks type, the folder tower grows: GROWING!
        { set: "office", word: [1, "a"], trans: "dissolve", light: OFFICE, coc: 3, cam: CAM.fit([-0.6, 1.4, -1.2], { w: 3.6, a0: -10, a1: -3, elev: 7, push: 0.05 }), act: (S, u, f) => {
          H.bk.visible = false; tower(12 + Math.floor(u * 8)); S.actor("clerk", { x: -2.4, z: -1.0, expr: "smile", look: 0.3 }); S.actor("clerk2", { x: 0, z: -1.0, expr: "grin", look: -0.2 });
          S.pop("arrow", wFast, 40, { x: 2.9, y: 3.0, z: -2.2, w: 0.4, h: 0.6, dir: "up" });
          S.pop("label", wFast + 4, 40, { x: -0.9, y: 2.15, z: -0.6, w: 0.9, h: 0.26, text: "GROWING!", bg: GREEN, col: CREAM, hold: true }); } },
        // 5 · Its secret: new policies,: push in on a clerk stamping a policy folder: "Another one!"
        { set: "office", word: [2, "Its"], light: OFFICE, coc: 8, cam: CAM.fit([0, 1.4, -1.2], { w: 1.6, a0: 10, a1: 4, elev: 3, push: 0.1 }), act: (S, u, f) => {
          H.bk.visible = false; tower(20); S.actor("clerk2", { x: 0, z: -1.0, expr: "grin", prop: "paper", look: 0.2 });
          S.say("Another one!", wSecret + 4, 34, { x: -0.3, y: 2.15, z: -0.8, w: 1.0, h: 0.32, tail: "right" }); } },
        // 6 · sold on to bigger insurers for cash.: whip to the marble reinsurance hall — folders in, money bag out: CASH
        { set: "hall", word: [2, "sold"], trans: "whip", dir: 1, light: HALL, coc: 4, cam: CAM.fit([0, 1.5, -1.2], { w: 3.0, a0: -8, a1: -2, elev: 4, push: 0.06 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, wCash - 10, wCash + 4)); H.bag.position.x = 0.9 - 1.0 * k;
          S.actor("teller", { x: 0.3, z: -1.7, expr: "smile", look: -0.2 }); S.actor("clerk", { x: -1.0, z: -0.2, expr: "grin", prop: "hold", look: 0.4 });
          S.pop("coin", wCash - 2, 30, { x: 0.2, y: 1.9, z: -0.8, w: 0.3, h: 0.3, rise: 0.4 });
          S.pop("label", wCash, 34, { x: 0, y: 2.6, z: -1.0, w: 0.8, h: 0.3, text: "CASH", bg: GREEN, col: CREAM, hold: true }); } },
        // 7 · The people on them were invented:: dissolve to the ward — a row of pale paper people on their beds
        { set: "ward", word: [3, "The"], trans: "dissolve", light: WARD, coc: 3, cam: CAM.fit([0.0, 1.0, -1.3], { w: 4.8, a0: -10, a1: -4, elev: 8, push: 0.05 }), act: (S, u, f) => {
          beat(f); blink(f); for (let i = 0; i < 4; i++) S.actor("paper", { key: "p" + i, x: -2.4 + i * 1.6, y: 0.45, z: -1.4, expr: ["smile", "neutral", "smile_closed", "grin"][i], mode: "sit", look: 0 });
          S.pop("label", wInv - 2, 40, { x: -0.1, y: 2.3, z: -1.0, w: 1.4, h: 0.34, text: "INVENTED", bg: RED, col: CREAM, hold: true }); } },
        // 8 · names, ages, medical files.: insert in the office at night — a clerk types a made-up name: "Name? Anything."
        { set: "office", word: [3, "names,"], lead: 4, light: ONIGHT, coc: 9, cam: CAM.fit([-2.3, 1.3, -1.4], { w: 1.5, a0: -14, a1: -6, elev: 4, push: 0.1 }), act: (S, u, f) => {
          H.bk.visible = false; tower(20); S.actor("clerk", { x: -2.4, z: -1.0, expr: "whistle", look: 0.3 });
          S.say("Name? Anything.", wNames - 2, 40, { x: -2.6, y: 2.1, z: -0.8, w: 1.1, h: 0.32, tail: "right" });
          S.pop("page", wAges, 26, { x: -2.0, y: 1.3, z: -0.9, w: 0.3, h: 0.3, rise: 0.5, spin: 1 }); S.pop("page", wMed, 26, { x: -1.8, y: 1.4, z: -0.9, w: 0.3, h: 0.3, rise: 0.5, spin: -1, sfx: false }); } },
        // 9 · A computer kept them alive.: push-through into the ward's big computer — lights blink, every monitor beats: ALIVE
        { set: "ward", word: [4, "A"], trans: "zoom", light: WARD, coc: 4, cam: CAM.fit([3.2, 1.3, -1.8], { w: 3.4, a0: -24, a1: -16, elev: 5, push: 0.08 }), act: (S, u, f) => {
          beat(f); blink(f); S.actor("paper", { key: "p3", x: 2.4, y: 0.45, z: -1.4, expr: "grin", mode: "sit", look: 0.4 });
          S.pop("zap", wComp, 24, { x: 4.4, y: 1.6, z: -1.4, w: 0.5, h: 0.5 });
          S.pop("label", wAlive - 2, 34, { x: 3.0, y: 2.5, z: -1.6, w: 0.8, h: 0.3, text: "ALIVE", bg: GREEN, col: CREAM, hold: true }); } },
        // 10 · Fake customers pay no premiums.: close on two paper people turning out empty pockets: $0
        { set: "ward", word: [5, "Fake"], light: WARD, coc: 7, cam: CAM.fit([-1.6, 1.15, -1.3], { w: 2.4, a0: 8, a1: 2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          beat(f); S.actor("paper", { key: "p0", x: -2.4, y: 0.45, z: -1.4, expr: "nervous", prop: "shrug", mode: "sit" }); S.actor("paper", { key: "p1", x: -0.8, y: 0.45, z: -1.4, expr: "smile", prop: "shrug", mode: "sit" });
          S.pop("label", wNo - 2, 40, { x: -1.6, y: 2.05, z: -1.0, w: 0.6, h: 0.32, text: "$0", bg: INK, col: GOLD, hold: true }); } },
        // 11 · So who paid?: whip to the kitchen — Walt looks up from his paper, puzzled
        { set: "kitchen", word: [5, "So"], trans: "whip", dir: -1, light: KIT, coc: 6, cam: CAM.fit([0.3, 1.45, -0.6], { w: 1.6, a0: 10, a1: 4, elev: 2, push: 0.08 }), act: (S, u, f) => {
          cert(false); H.tv.draw({ t: 0.8 }); S.actor("walt", { x: 0.3, z: -0.5, expr: "nervous", prop: "chin", look: -0.2 });
          S.pop("question", wPaid - 4, 34, { x: 0.75, y: 2.15, z: -0.3, w: 0.3, h: 0.45 }); } },
        // 12 · You see, it's paying this month's card: dissolve to the purple stage — one giant credit card lands: THIS MONTH
        { set: "cards", word: [6, "You"], trans: "dissolve", light: CARDS, coc: 3, cam: CAM.fit([0, 0.7, -1.0], { w: 2.6, a0: -16, a1: -8, elev: 22, push: 0.05 }), act: (S, u, f) => {
          cards(1); const k = E.ss(E.prog(f, wSee - 4, wSee + 8)); H.cards[0].position.y = 0.06 + 2.5 * (1 - k); if (f > wSee + 8) S.kick(wSee + 8, 0.12);
          S.pop("label", W(6, "this") - 2, 40, { x: 0, y: 1.25, z: -0.8, w: 1.1, h: 0.3, text: "THIS MONTH", bg: GOLD, col: INK, hold: true }); } },
        // 13 · with a new card.: a second card slaps down on top: NEW CARD
        { set: "cards", word: [6, "with"], light: CARDS, coc: 5, cam: CAM.fit([0, 0.8, -1.0], { w: 2.2, a0: 10, a1: 4, elev: 26, push: 0.06 }), act: (S, u, f) => {
          cards(2); const k = E.ss(E.prog(f, wNew6 - 6, wNew6 + 4)); H.cards[1].position.y = 0.19 + 2.5 * (1 - k);
          S.kick(wNew6 + 4, 0.15); S.pop("impact", wNew6 + 4, 26, { x: 0, y: 1.3, z: -0.8, w: 0.9, h: 0.4, text: "SLAP!", sfx: "kick" });
          S.pop("label", wNew6 + 6, 18, { x: 0, y: 1.0, z: -0.6, w: 1.0, h: 0.28, text: "NEW CARD", bg: RED, col: CREAM, hold: true }); } },
        // 14 · So every year, it invented more people: whip to the office by lamplight — clerks churn out folders, the tower climbs: MORE PEOPLE
        { set: "office", word: [7, "So"], trans: "whip", dir: 1, light: ONIGHT, coc: 4, cam: CAM.fit([1.6, 1.6, -1.8], { w: 3.6, a0: 12, a1: 4, elev: 6, push: 0.05 }), act: (S, u, f) => {
          H.bk.visible = false; tower(10 + Math.floor(12 * E.prog(f, S.a, wCover))); S.actor("clerk", { x: 0, z: -1.0, expr: "nervous", prop: "paper", look: 0.3 }); S.actor("clerk2", { x: 1.4, z: -1.6, expr: "nervous", prop: "hold", look: 0.4 });
          S.pop("sweat", wMore, 26, { x: 0.25, y: 1.85, z: -0.8, w: 0.14, h: 0.14 });
          S.pop("label", wMore - 2, 40, { x: 1.4, y: 2.8, z: -1.5, w: 1.4, h: 0.3, text: "MORE PEOPLE", bg: RED, col: CREAM, hold: true }); } },
        // 15 · to cover the last batch.: cut to the card stage — cards keep piling on: CARD 3, 4, 5…
        { set: "cards", word: [7, "to"], trans: "whip", dir: -1, light: CARDS, coc: 3, cam: CAM.fit([0, 1.0, -1.0], { w: 2.8, a0: -6, a1: 2, elev: 14, push: 0.05 }), act: (S, u, f) => {
          const n = 2 + Math.min(5, Math.floor(E.prog(f, S.a, wBatch + 6) * 6)); cards(n); S.pop("arrow", wBatch - 2, 30, { x: 1.2, y: 1.6, z: -0.8, w: 0.3, h: 0.5, dir: "up" }); } },
        // 16 · Some fake people even died,: dissolve to the cold-lit ward — one monitor goes flat, a tiny halo
        { set: "ward", word: [8, "Some"], trans: "dissolve", light: WDARK, coc: 6, cam: CAM.fit([0.8, 1.3, -1.6], { w: 2.4, a0: -6, a1: 2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          const dead = f > wDied - 4; beat(f, dead ? 2 : -1); S.actor("paper", { key: "p2", x: 0.8, y: 0.45, z: -1.4, expr: dead ? "smile_closed" : "smile", mode: "sit" });
          S.pop("ring", wDied - 2, 40, { x: 0.8, y: 2.0, z: -1.3, w: 0.4, h: 0.14, col: GOLD, hold: true }); } },
        // 17 · for the death benefits.: whip to the reinsurance hall — the teller pays a bag for a "dead" folder: PAID OUT
        { set: "hall", word: [8, "for"], trans: "whip", dir: 1, light: HALL, coc: 6, cam: CAM.fit([0.2, 1.5, -1.3], { w: 2.2, a0: 8, a1: 2, elev: 3, push: 0.08 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, wDeath, wDeath + 12)); H.bag.position.x = 0.9 - 1.0 * k; H.folders.forEach((b, i) => (b.visible = i < 2));
          S.actor("teller", { x: 0.3, z: -1.7, expr: "nervous", look: -0.2 }); S.actor("clerk", { x: -1.0, z: -0.2, expr: "grin", prop: "hold", look: 0.4 });
          for (let i = 0; i < 3; i++) S.pop("coin", wDeath + i * 4, 26, { x: -0.1 + i * 0.2, y: 1.8, z: -0.8, w: 0.25, h: 0.25, rise: 0.4, sfx: i ? false : undefined });
          S.pop("label", wDeath + 4, 36, { x: 0.2, y: 2.65, z: -1.0, w: 1.1, h: 0.3, text: "PAID OUT", bg: GREEN, col: CREAM, hold: true }); } },
        // 18 · By the end, two billion dollars of it was fiction.: crane up the giant folder tower in the empty night office: $2 BILLION FICTION
        { set: "office", word: [9, "By"], trans: "dissolve", light: ONIGHT, coc: 3, cam: CAM.keys([[0, { p: [0.6, 1.0, 2.6], t: [2.8, 0.9, -2.4], fov: 46 }], [1, { p: [0.6, 2.4, 2.4], t: [2.8, 2.4, -2.4], fov: 46 }]]), act: (S, u, f) => {
          H.bk.visible = false; tower(22);
          S.pop("label", wTwo - 2, 50, { x: 1.9, y: 2.3 + 1.0 * u, z: -1.6, w: 1.4, h: 0.3, text: "$2 BILLION", bg: GOLD, col: INK, hold: true });
          S.pop("label", wFiction - 2, 26, { x: 1.9, y: 2.0 + 1.0 * u, z: -1.6, w: 1.2, h: 0.28, text: "FICTION", bg: RED, col: CREAM, hold: true }); } },
        // 19 · In March nineteen seventy-three,: flash to the boulevard at night, the red phone booth glowing: MARCH 1973
        { set: "blvd", word: [10, "In"], trans: "flash", light: NIGHT, coc: 3, cam: CAM.fit([4.2, 1.5, 3.0], { w: 4.0, a0: -30, a1: -22, elev: 5, push: 0.05 }), act: (S, u, f) => {
          S.pop("label", wMarch - 2, 60, { x: 3.4, y: 3.2, z: 3.2, w: 1.5, h: 0.4, text: "MARCH 1973", bg: CREAM, col: INK, hold: true }); } },
        // 20 · a former employee called an analyst.: closer on the booth — the ex-employee on the phone: "It's all fake."
        { set: "blvd", word: [10, "a"], light: NIGHT, coc: 6, cam: CAM.fit([3.6, 1.45, 3.7], { w: 2.0, a0: -14, a1: -8, elev: 2, push: 0.08 }), act: (S, u, f) => {
          S.actor("caller", { x: 3.4, z: 3.8, expr: "nervous", prop: "hold", look: 0.3 });
          S.say("It's all fake.", wCalled, 44, { x: 3.0, y: 2.25, z: 4.0, w: 1.0, h: 0.32, tail: "right" }); S.pop("exclaim", wAnalyst, 24, { x: 3.9, y: 2.1, z: 3.9, w: 0.25, h: 0.4 }); } },
        // 21 · Within weeks it went bankrupt,: smash to the dark office — the BANKRUPT sign drops over the company name, the tower slumps
        { set: "office", word: [11, "Within"], trans: "smash", light: ONIGHT, coc: 3, cam: CAM.fit([-0.3, 2.0, -2.4], { w: 4.6, a0: -6, a1: 0, elev: 4, push: 0.05 }), act: (S, u, f) => {
          tower(22); H.bk.visible = f >= wBank - 6; H.bk.position.y = 2.75 + 2.5 * (1 - E.ss(E.prog(f, wBank - 6, wBank + 2)));
          S.kick(wBank + 2, 0.3); S.pop("impact", wBank + 2, 28, { x: -0.6, y: 1.9, z: -3.0, w: 1.3, h: 0.5, text: "BANKRUPT!", sfx: "kick" }); } },
        // 22 · and shareholders lost about three hundred million dollars.: whip to the kitchen — the TV line dives, Walt's certificate greys: $300 MILLION LOST
        { set: "kitchen", word: [11, "and"], trans: "whip", dir: 1, light: KIT, coc: 5, cam: CAM.fit([1.1, 1.4, -1.0], { w: 2.6, a0: 14, a1: 6, elev: 4, push: 0.06 }), act: (S, u, f) => {
          cert(f > wShare + 10); H.tv.draw({ curve: (x) => (x < 0.6 ? 0.2 + x : 0.8 - 2.0 * (x - 0.6)), t: E.prog(f, S.a, wDollars), ck: "crash" });
          S.actor("walt", { x: 0.4, z: -0.5, expr: f > wShare ? "shock" : "nervous", look: 0.5 });
          S.pop("label", W(11, "three") - 2, 50, { x: 0.9, y: 2.25, z: -0.5, w: 1.5, h: 0.3, text: "$300 MILLION LOST", bg: RED, col: CREAM, hold: true }); } },
        // 23 · Because every new customer was really a new bill.: dissolve to the ward — every paper person holds up a bill: NEW BILL
        { set: "ward", word: [12, "Because"], trans: "dissolve", light: WDARK, coc: 3, cam: CAM.fit([0.0, 1.1, -1.3], { w: 4.6, a0: 6, a1: 0, elev: 6, push: 0.05 }), act: (S, u, f) => {
          beat(f, 2); for (let i = 0; i < 4; i++) S.actor("paper", { key: "p" + i, x: -2.4 + i * 1.6, y: 0.45, z: -1.4, expr: "grin", prop: "paper", mode: "sit" });
          for (let i = 0; i < 4; i++) S.pop("bill", wEveryT + i * 5, 40, { x: -2.4 + i * 1.6, y: 1.9, z: -1.1, w: 0.3, h: 0.16, rise: 0.3, sfx: i ? false : undefined });
          S.pop("label", wBill - 4, 30, { x: 0, y: 2.55, z: -1.0, w: 1.2, h: 0.32, text: "NEW BILL", bg: INK, col: GOLD, hold: true }); } },
        // 24 · A lie that pays its own bills must keep growing.: whip to the card stage — the tower is huge now, swaying
        { set: "cards", word: [13, "A"], trans: "whip", dir: -1, light: CARDS, coc: 3, cam: CAM.keys([[0, { p: [0.4, 0.8, 4.2], t: [0, 0.9, -1.0], fov: 44 }], [1, { p: [0.6, 1.3, 4.6], t: [0, 1.3, -1.0], fov: 44 }]]), act: (S, u, f) => {
          const n = Math.min(16, 7 + Math.floor(E.prog(f, S.a, wGrow) * 9)); cards(n);
          H.cards.forEach((c, i) => (c.rotation.z = Math.sin(f * 0.12) * 0.004 * i * E.prog(f, S.a, wUntil)));
          S.pop("arrow", wGrow - 4, 30, { x: 1.3, y: 2.4, z: -0.8, w: 0.35, h: 0.55, dir: "up" }); } },
        // 25 · Until it can't.: the tower buckles and crashes on "can't.": CRASH!
        { set: "cards", word: [13, "Until"], trans: "smash", light: CARDS, coc: 3, cam: CAM.fit([0, 1.1, -1.0], { w: 3.2, a0: 6, a1: 0, elev: 10, push: 0.05 }), act: (S, u, f) => {
          cards(16); const j = E.prog(f, wCant, wCant + 14);
          H.cards.forEach((c, i) => { const s = (i * 37 % 11 - 5) / 5; c.rotation.z = Math.sin(f * 0.3) * 0.006 * i * (1 - j) + s * 1.2 * j; c.position.x = s * 1.6 * j * (i / 16 + 0.3); c.position.y = Math.max(0.06, 0.06 + i * 0.13 - i * 0.13 * j * j); c.rotation.x = s * 0.8 * j; });
          S.kick(wCant + 1, 0.42); S.pop("impact", wCant + 1, 34, { x: 0, y: 1.9, z: -0.6, w: 1.5, h: 0.6, text: "CRASH!", sfx: "kick" }); S.pop("stars", wCant + 3, 30, { x: 0, y: 0.8, z: -0.6, w: 2.0, h: 0.8 }); } },
        // 26 · Would you have checked the customers first? Yes or no.: calm end shot in the kitchen — Walt faces camera, points up at the card
        { set: "kitchen", word: [14, "Would"], light: KIT, steady: true, cam: CAM.fit([0.3, 0.95, -0.6], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          cert(true); H.tv.draw({ t: 0 }); S.actor("walt", { x: 0.3, z: -0.5, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
