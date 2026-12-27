// "The Price Lifted the Split" — stock splits myth. Fama, Fisher, Jensen and Roll (International Economic Review 1969;
// summarised in Fama 1970) studied all 940 NYSE stock splits 1927-1959 with Chicago's CRSP price data: the abnormal gains came
// in the ~29-30 months BEFORE the split; after the split month there was almost no further net movement (Fama 1970, MPRA
// survey, Gow's replication). A split gives more shares at a proportionally lower price, same total (Notre Dame / Clements
// 2000 pizza analogy, Schwab). Small investors tend to buy at splits (Schultz 2000 via MPRA and Notre Dame).
// Invented for illustration: "you", Hasty Hal, the broker, the small buyers, Dot the computer operator and every set and sign.
// The economists are only mentioned, never shown; no living person depicted; no real company or logo.
// Worlds: a 1950s brokerage branch with a chalk quote board and benches; a sunny 1950s suburb (your white house, Hal's house,
// picket fences); a 1960s computer room with tape drives, punch cards and a console screen; a red pizzeria stage with a giant
// pizza, a giant share certificate and a giant pizza-cutter wheel (metaphor); a dark-blue chart stage with a giant price screen,
// the split marker and a green price bar that lifts the pizza (payoff).
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#c8322c", GREEN = "#2f8a4e", TEAL = "#2a7a8a", NAVY = "#1f3a5a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame, sub) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 14; c.strokeRect(26, 26, 972, H0 - 52); c.lineWidth = 4; c.strokeRect(48, 48, 928, H0 - 96); }
    let z = H0 * (sub ? 0.36 : 0.56); const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 840 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * (sub ? 0.4 : 0.54));
    if (sub) { let z2 = H0 * 0.24; c.font = `bold ${Math.round(z2)}px Georgia, serif`; const m2 = c.measureText(sub).width; if (m2 > 840) { z2 *= 840 / m2; c.font = `bold ${Math.round(z2)}px Georgia, serif`; } c.fillText(sub, 512, H0 * 0.72); }
    return tex(B, cv); };
  // pizza top: sauce, cheese, pepperoni
  const pizzaTex = (B) => { const cv = document.createElement("canvas"); cv.width = cv.height = 512; const c = cv.getContext("2d");
    c.fillStyle = "#d8963e"; c.fillRect(0, 0, 512, 512); c.fillStyle = "#c8402a"; c.beginPath(); c.arc(256, 256, 226, 0, 7); c.fill();
    c.fillStyle = "#f6d266"; c.beginPath(); c.arc(256, 256, 214, 0, 7); c.fill(); c.fillStyle = "#f9e08a"; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc(256 + 190 * Math.cos(i * 2.4) * ((i * 37) % 100) / 100, 256 + 190 * Math.sin(i * 2.4) * ((i * 37) % 100) / 100, 14, 0, 7); c.fill(); }
    c.fillStyle = "#b8322a"; for (let i = 0; i < 16; i++) { const r = 60 + ((i * 53) % 130), a = i * 2.1; c.beginPath(); c.arc(256 + r * Math.cos(a), 256 + r * Math.sin(a), 24, 0, 7); c.fill(); }
    return tex(B, cv); };
  // a pizza made of n wedges, each its own animatable group (lying flat, radius r)
  const pizza = (B, n, x, y, z, r) => { const T3 = B.THREE, map = pizzaTex(B), mat = new T3.MeshBasicMaterial({ map }), root = B.dyn(B.grp(x, y, z, 0, 1)); const wedges = [];
    B.cyl(r * 1.02, r * 1.02, 0.06, "#c8823a", 0, -0.06, 0, { in: root, seg: 40 });
    for (let i = 0; i < n; i++) { const g = B.dyn(B.grp(0, 0.002, 0, 0, 1, root)); const a0 = (i / n) * PI * 2 + 0.02, al = (PI * 2) / n - 0.04;
      const m = new T3.Mesh(new T3.CircleGeometry(r, 24, a0, al), mat); m.rotation.x = -PI / 2; g.add(m); g.userData.mid = a0 + al / 2; wedges.push(g); }
    return { root, wedges }; };
  // spread wedges outwards by d (metres)
  const spread = (p, d) => p.wedges.forEach((g) => { g.position.x = Math.cos(g.userData.mid) * d; g.position.z = -Math.sin(g.userData.mid) * d; });
  const quoteBoard = (B) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 400; const c = cv.getContext("2d");
    c.fillStyle = "#24332c"; c.fillRect(0, 0, 1024, 400); c.strokeStyle = "#c9a44a"; c.lineWidth = 16; c.strokeRect(8, 8, 1008, 384);
    c.font = "bold 58px Georgia, serif"; c.fillStyle = "#f4efe2"; const rows = [["STEEL", "54", "+"], ["RAILS", "31", "-"], ["MOTORS", "88", "+"], ["UTILITY", "42", "+"]];
    rows.forEach(([n, p, s], i) => { const y = 82 + i * 62; c.textAlign = "left"; c.fillText(n, 60, y); c.textAlign = "right"; c.fillText(p, 700, y); c.fillStyle = s === "+" ? "#7ad88a" : "#ff7a6a"; c.fillText(s === "+" ? "▲" : "▼", 790, y); c.fillStyle = "#f4efe2"; });
    c.fillStyle = GOLD; c.fillRect(40, 330, 944, 56); c.fillStyle = INK; c.textAlign = "center"; c.font = "bold 50px Georgia, serif"; c.fillText("SPLIT 2-FOR-1 !", 512, 372);
    return tex(B, cv); };

  return {
    cast: {
      you: { jacket: TEAL, pants: "#2a2d3a", boots: "#2a1a14", hat: "hair", hair: "#3a2418", skin: "#f0c8a0", buttons: "#e8e0c8" },
      hal: { jacket: "#d8452e", pants: "#4a4a3a", boots: "#2a1a14", hat: "cap", cap: GOLD, skin: "#f5c9a0", build: "stout", moustache: "#7a4a24", buttons: CREAM },
      broker: { jacket: "#2a3a52", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#e0b088", moustache: "#3a2a1a", buttons: GOLD },
      b1: { jacket: "#5d7a3a", pants: "#3b3f52", boots: "#2a1a14", hat: "cap", cap: "#3a5a8a", skin: "#c99067" },
      b2: { jacket: "#d86a8a", pants: "#3a3a52", boots: "#1a1a1e", hat: "hair", hair: "#e8c060", skin: "#f5d0b0", dress: "#d86a8a" },
      b3: { jacket: "#8a5a34", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#e8b890", moustache: "#5a3a24" },
      dot: { jacket: "#f4f4f0", pants: "#3b4a6a", boots: "#2a2d38", hat: "hair", hair: "#2a1a10", dress: "#5a8fc2", skin: "#c99067", buttons: "#9aa3ad" },
    },
    sets: {
      // 1950s brokerage branch: marble, a chalk quote board, a counter and benches for small customers
      broker: (B) => {
        B.set.room({ style: "bank", w: 9, d: 7, h: 4.0, wall: "wallpaper:#5a7a6a", door: false });
        B.plate(4.2, 1.64, quoteBoard(B), 0, 2.55, -3.46, { d: 0.04 });
        B.plate(3.0, 0.42, fit(B, "BROKERS", INK, GOLD, 3.0, 0.42), 0, 3.6, -3.46, { d: 0.03 });
        B.prop.counter({ x: 1.6, z: -1.3, w: 3.0, h: 1.05, col: "panel:#6a4630" });
        for (const x of [-2.4, -0.4]) B.prop.bench({ x, z: 0.4 });
        H.paper = B.dyn(B.prop.newspaper({ x: 1.25, y: 1.0, z: -1.05, text: "SPLIT!" }));
        H.bag = B.dyn(B.prop.moneyBag({ x: 0.9, y: 1.05, z: -1.15, size: 0.55 }));
        B.prop.door({ x: -3.4, z: -3.44, col: "planks:#4a3226" });
        B.prop.lamp({ kind: "hang", x: 0, y: 4.0, z: -1.0, intensity: 2.4, col: "#c9a44a" }); B.prop.plant({ x: 4.0, z: -2.9 });
      },
      // a sunny 1950s suburb: your white house, Hal's yellow one, picket fences, an oak
      yard: (B) => {
        B.set.landscape({ kind: "meadow", count: 18, clear: 12, seed: 21 });
        B.facade({ style: "victorian", w: 6, x: 0, z: -4.5, col: "#f4f1e8", seed: 4 });
        B.facade({ style: "victorian", w: 6, x: 8, z: -6, ry: -0.35, col: "#f2d27a", seed: 9 });
        for (const x of [-3.6, 3.6]) B.prop.fence({ x, z: 1.2, len: 4.8 });
        B.prop.tree({ kind: "oak", x: -4.6, z: -2.2 }); B.prop.bush({ x: 2.6, z: -1.3 }); B.prop.bush({ x: -2.4, z: -1.4 });
        B.box(1.2, 0.02, 6, "concrete:#d8d2c4", 0, 0, -1.4);
      },
      // 1960s computer room: tape drives with spinning reels, a punch-card stack, a console screen
      lab: (B) => {
        B.set.room({ style: "modern", w: 9, d: 7, h: 3.4, wall: "plaster:#dfe6e2", floor: "tiles:#e8e6e2:#a8b8c0", door: false });
        B.plate(3.0, 0.42, fit(B, "COMPUTER CENTER", INK, CREAM, 3.0, 0.42), 0.4, 2.9, -3.46, { d: 0.03 });
        H.reels = [];
        for (let i = 0; i < 4; i++) { const x = -3.4 + i * 0.85; B.box(0.72, 1.95, 0.6, "#d8d4c8", x, 0, -3.0); B.box(0.6, 0.5, 0.02, "#2a2d36", x, 0.2, -2.69);
          for (const y of [1.55, 1.05]) { const g = B.dyn(B.grp(x, y, -2.68, 0, 1)); B.cyl(0.2, 0.2, 0.03, "#3a3a44", 0, 0, 0, { in: g, rx: PI / 2, seg: 24 }); B.box(0.36, 0.05, 0.035, "#c8ccd4", 0, -0.025, 0, { in: g }); H.reels.push(g); } }
        B.prop.table({ x: -0.6, z: -0.9, w: 1.2, d: 0.7, h: 0.78, col: "#8a9aa0" });
        H.cards = []; for (let i = 0; i < 18; i++) H.cards.push(B.dyn(B.box(0.42, 0.045, 0.2, i % 2 ? "#f2e6c0" : "#e8d8a8", -0.6 + ((i * 37) % 7 - 3) * 0.01, 0.78 + i * 0.046, -0.9, { ry: ((i * 53) % 9 - 4) * 0.02 })));
        B.prop.desk({ x: 1.6, z: -1.6, w: 1.8, col: "#8a9aa0" });
        H.scr = B.prop.screen({ x: 1.6, z: -2.1, w: 1.5, h: 0.95, y0: 0.95, bg: "#10261c", line: "#5af08a", label: "940 SPLITS", curve: (x) => (x < 0.62 ? 0.12 + 0.7 * Math.pow(x / 0.62, 1.4) : 0.82), frame: "#5a6470" });
        B.box(0.9, 0.5, 0.6, "#c8ccd4", 3.4, 0, -2.6); B.box(0.5, 0.02, 0.9, CREAM, 3.4, 0.5, -2.2, { rx: -0.3 });
        B.prop.lamp({ kind: "hang", x: 0, y: 3.4, z: -1.0, intensity: 2.0 });
      },
      // metaphor: a red pizzeria stage — giant pizza, giant share certificate, giant pizza-cutter wheel
      pizza: (B) => {
        B.set.stage({ floor: "#f4e2c0", back: "#c8402a" });
        B.box(3.6, 0.7, 2.6, "tiles:#c8322c:#f4efe2", 0, 0, -0.6);
        H.p6 = pizza(B, 6, 0, 0.76, -0.6, 1.0); H.p8 = pizza(B, 8, 0, 0.761, -0.6, 1.0);
        H.cert = B.dyn(B.plate(1.6, 1.0, fit(B, "ONE SHARE", CREAM, GREEN, 1.6, 1.0, 1, "$200"), 0, 0.72, -0.6, { d: 0.01, rx: -PI / 2 }));
        H.half = [-1, 1].map((s) => B.dyn(B.plate(0.78, 1.0, fit(B, "$100", CREAM, GREEN, 0.78, 1.0, 1, "SHARE"), s * 0.4, 0.721, -0.6, { d: 0.01, rx: -PI / 2 })));
        H.quart = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => B.dyn(B.plate(0.78, 0.49, fit(B, "SHARE", CREAM, GREEN, 0.78, 0.49, 1), sx * 0.4, 0.722, -0.6 + sz * 0.25, { d: 0.01, rx: -PI / 2 })));
        H.cut = B.dyn(B.grp(0, 0.72, -0.6, 0, 1)); const wh = B.grp(0, 0.5, 0, 0, 1, H.cut); B.cyl(0.5, 0.5, 0.05, "metal:#c8ccd4", 0, -0.025, 0, { in: wh, rx: PI / 2, seg: 32 }); B.box(0.16, 0.16, 0.12, "#3a3a44", 0, -0.08, 0, { in: wh });
        B.box(0.1, 0.9, 0.08, "#8a3a24", 0, 0.5, 0.08, { in: H.cut, rz: -0.5 }); H.wheel = B.dyn(wh);
        B.lamp(0, 4.2, 1.8, "#fff0e0", 1.4, 14); B.lamp(-2.4, 2.5, 0.6, "#ffd0a0", 0.8, 10);
      },
      // the chart stage: a giant price screen, a split marker, and a green price bar that will lift a pizza
      chart: (B) => {
        B.set.stage({ floor: "#2a3a52", back: NAVY });
        H.big = B.prop.screen({ x: 0, z: -2.0, w: 3.6, h: 2.2, y0: 0.7, bg: "#0e1c28", line: "#5af08a", label: "PRICE", curve: (x) => (x < 0.62 ? 0.1 + 0.72 * Math.pow(x / 0.62, 1.5) : 0.82 + 0.015 * Math.sin(x * 40)), frame: "#c9a44a" });
        H.mark = B.dyn(B.box(0.05, 2.2, 0.03, RED, -1.8 + 3.6 * 0.62, 0.7, -1.94));
        H.bar = B.prop.bars3d({ x: 0, z: 0.4, vals: [1], cols: ["#4fd18b"], bw: 0.8, h: 2.0 });
        H.cp = pizza(B, 8, 0, 0.0, 0.4, 0.62);
        B.lamp(0, 4.5, 2.2, "#ffffff", 1.3, 14); B.lamp(-2.5, 2.5, 1.0, "#a0c8ff", 0.8, 10);
      },
    },
    shots: (() => {
      const IN = K.light("interior", { hemi: 1.8 }), DAY = K.light("day", { hemi: 1.7 }), GOLDEN = K.light("golden", { hemi: 1.8 }), LAB = K.light("office", { hemi: 1.8 });
      const PZ = K.light("interior", { hemi: 1.9 }), CH = K.light("neon", { hemi: 1.7 }), LATE = K.light("sunset", { hemi: 1.7 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      // pizza-stage state: which of cert / halves / quarters / 6 / 8 pizzas are visible
      const pz = (m) => { H.cert.visible = m === "cert"; H.half.forEach((h) => (h.visible = m === "half")); H.quart.forEach((h) => (h.visible = m === "quart"));
        H.p6.root.visible = m === "p6"; H.p8.root.visible = m === "p8"; H.cut.visible = m !== "empty" && m !== "p6"; };
      const cutAt = (x) => { H.cut.position.x = x; H.wheel.rotation.z = -x / 0.5; };
      const reels = (f) => H.reels.forEach((g, i) => (g.rotation.z = f * (0.12 + (i % 3) * 0.05) * (i % 2 ? 1 : -1)));
      const cardsN = (n) => H.cards.forEach((c, i) => (c.visible = i < n));
      const chartT = (t, lbl) => H.big.draw({ t, label: lbl ?? "PRICE" });
      const barK = (k) => { H.bar.grow(k); H.cp.root.position.y = 2.0 * Math.max(0.004, k) + 0.02; };

      const wSlices = W(0, "slices"), wPieces = W(0, "pieces.");
      const wTwo1 = W(1, "two"), wSplits = W(1, "splits"), wTwo1b = W(1, "two", 1), wOne1 = W(1, "one.");
      const wHund = W(2, "hundred."), wTotal = W(2, "total.");
      const wNews = W(3, "news"), wCheers = W(3, "cheers,"), wSmall = W(3, "small"), wRush = W(3, "rush");
      const wHal = W(4, "Hal,"), wBecause = W(4, "because"), wCheap = W(4, "cheap.");
      const wUp = W(5, "up?");
      const wChicago = W(6, "Chicago"), wNine = W(6, "nine"), wSplits6 = W(6, "splits,"), wNineteen = W(6, "nineteen"), wFifty = W(6, "fifty-nine.");
      const wPizza = W(7, "pizza"), wEight = W(7, "eight"), wSix = W(7, "six.");
      const wRise = W(8, "rise"), wFirst = W(8, "first,"), wTwo8 = W(8, "two"), wIt8 = W(8, "it.");
      const wComp = W(9, "Companies"), wPrice9 = W(9, "price"), wClimbed = W(9, "climbed.");
      const wAfter = W(10, "After"), wGains = W(10, "gains"), wStopped = W(10, "stopped.");
      const wShowed = W(11, "showed"), wSlices11 = W(11, "slices"), wClimb = W(11, "climb"), wOver = W(11, "over.");
      const wNever = W(12, "never"), wLifted = W(12, "lifted"), wPrice2 = W(12, "price", 1), wLifted2 = W(12, "lifted", 1), wSplitEnd = W(12, "split.");

      // hook camera: swoops down over the cheering brokerage onto the quote board
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, wSlices)); return { p: [-0.6 + 0.6 * k, 2.6 - 0.6 * k, 4.2 - 0.8 * k], t: [0.2, 1.9 + 0.3 * k, -2.6], fov: 50 }; };

      return [
        // 0 · Wall Street cheers when a company: frame 0 — confetti bursts over the cheering brokerage, the board flashes SPLIT 2-FOR-1
        { set: "broker", f: 0, light: IN, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          titled(S, hookCam(f), "DO SPLITS MAKE YOU RICHER?");
          S.actor("broker", { x: 1.6, z: -2.0, expr: "laugh", prop: "up", look: -0.2 });
          S.actor("b1", { x: -2.6, y: 0, z: 0.1, expr: "laugh", prop: "up" }); S.actor("b2", { x: -1.8, z: 0.1, expr: "grin", wave: (Math.sin(f * 0.4) + 1) / 2 }); S.actor("b3", { x: -0.6, z: 0.1, expr: "laugh", prop: "fists" });
          S.pop("confetti", 0, 70, { x: -0.6, y: 2.6, z: -0.6, w: 4.5, h: 3.0, pop: false }); S.pop("sparks", 2, 14, { x: 0, y: 2.0, z: -3.2, w: 3.0, h: 1.4 }); } },
        // 1 · slices its stock into smaller pieces.: whip to the pizza stage — the giant cutter rolls through the share certificate
        { set: "pizza", word: [0, "slices"], lead: 4, trans: "whip", dir: 1, light: PZ, coc: 4, cam: CAM.fit([0, 0.8, -0.6], { w: 2.6, a0: -12, a1: 4, elev: 38, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, wSlices - 2, wPieces); pz(f < wPieces ? "cert" : "quart"); cutAt(-1.4 + 2.8 * k); if (f >= wPieces) { H.cut.visible = false; const d = E.back(E.prog(f, wPieces, wPieces + 10));
            H.quart.forEach((q, i) => { q.position.x += [-1, 1, -1, 1][i] * 0.12 * d; q.position.z += [-1, -1, 1, 1][i] * 0.1 * d; }); }
          S.pop("impact", wPieces, 20, { x: 0, y: 1.4, z: -0.4, w: 0.9, h: 0.4, text: "SLICE!" }); } },
        // 2 · Imagine you own one share at two hundred dollars.: whip to the sunny suburb — you on the path, proudly holding one share
        { set: "yard", word: [1, "Imagine"], trans: "whip", dir: -1, light: DAY, coc: 4, cam: CAM.fit([0, 1.2, 0], { w: 2.2, a0: -14, a1: -4, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("you", { x: 0, z: 0, expr: "grin", prop: "paper", look: 0.1 });
          S.pop("label", S.a + 10, 40, { x: -0.55, y: 2.1, z: 0.2, w: 0.6, h: 0.26, text: "YOU", bg: GOLD, col: INK, hold: true });
          S.pop("label", wTwo1 - 2, 40, { x: 0.35, y: 2.05, z: 0.2, w: 1.1, h: 0.28, text: "1 SHARE = $200", bg: GREEN, col: CREAM, hold: true }); } },
        // 3 · It splits two for one.: smash to the pizza stage — the cutter rolls down the middle, two halves slide apart: 2-FOR-1
        { set: "pizza", word: [1, "splits"], lead: 3, trans: "smash", light: PZ, coc: 4, cam: CAM.fit([0, 0.8, -0.6], { w: 2.4, a0: 10, a1: 2, elev: 42, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, wSplits, wTwo1b + 4); const done = f >= wTwo1b + 4; pz(done ? "half" : "cert"); cutAt(0); H.cut.position.z = 0.9 - 1.5 * k; H.wheel.rotation.z = 0; H.wheel.rotation.x = -3 * k;
          if (done) { H.cut.visible = false; const d = E.back(E.prog(f, wTwo1b + 4, wTwo1b + 14)); H.half.forEach((h, i) => (h.position.x += (i ? 1 : -1) * 0.2 * d)); }
          S.pop("label", wOne1 - 2, 40, { x: 0, y: 1.35, z: -0.3, w: 0.9, h: 0.3, text: "2-FOR-1", bg: RED, col: CREAM, hold: true }); } },
        // 4 · Now you hold two shares at a hundred. Same total.: dissolve to the yard — you hold up two certificates: $100 + $100 = $200
        { set: "yard", word: [2, "Now"], trans: "dissolve", light: DAY, coc: 5, cam: CAM.fit([0, 1.25, 0], { w: 1.9, a0: 10, a1: 4, elev: 3, push: 0.08 }), act: (S, u, f) => {
          S.actor("you", { x: 0, z: 0, expr: f > wTotal ? "smile_closed" : "smile", prop: "hold", look: -0.1 });
          S.pop("label", wHund - 6, 50, { x: -0.5, y: 1.95, z: 0.25, w: 0.55, h: 0.26, text: "$100", bg: GREEN, col: CREAM, hold: true });
          S.pop("label", wHund - 2, 46, { x: 0.5, y: 1.95, z: 0.25, w: 0.55, h: 0.26, text: "$100", bg: GREEN, col: CREAM, hold: true });
          S.pop("label", wTotal - 2, 24, { x: 0, y: 2.3, z: 0.25, w: 1.0, h: 0.28, text: "= SAME $200", bg: INK, col: GOLD, hold: true }); } },
        // 5 · Yet the news cheers,: whip to the brokerage — the broker waves the newspaper: SPLIT!
        { set: "broker", word: [3, "Yet"], trans: "whip", dir: 1, light: IN, coc: 6, cam: CAM.fit([1.35, 1.45, -1.6], { w: 2.2, a0: -12, a1: -4, elev: 3, push: 0.08 }), act: (S, u, f) => {
          H.paper.position.set(0.75, 1.3 + 0.08 * Math.sin(f * 0.5), -1.4); S.actor("broker", { x: 1.75, z: -2.0, expr: "laugh", prop: "hold", look: -0.2 });
          S.pop("label", wNews, 34, { x: 1.35, y: 2.5, z: -1.4, w: 1.3, h: 0.3, text: "HOORAY! A SPLIT!", bg: GOLD, col: INK, hold: true }); } },
        // 6 · and small buyers rush in.: the small buyers hurry through the brokerage, speed lines: RUSH!
        { set: "broker", word: [3, "small"], lead: 3, light: IN, coc: 3, cam: CAM.fit([-1.2, 1.25, -0.4], { w: 3.0, a0: 18, a1: 10, elev: 6, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.a + 40);
          [["b1", 0], ["b2", 0.7], ["b3", 1.4]].forEach(([id, o]) => S.actor(id, { x: E.lerp(-1.6 - o * 0.6, 0.3 - o, k), z: -0.6 + o * 0.3, mode: "march", side: true, phase: f * 0.12, expr: "grin" }));
          S.pop("speed", wRush - 2, 24, { x: -2.0, y: 1.2, z: -0.4, w: 1.4, h: 0.8 });
          S.pop("label", wRush, 26, { x: -1.2, y: 2.35, z: -0.4, w: 0.8, h: 0.3, text: "RUSH!", bg: RED, col: CREAM, hold: true }); } },
        // 7 · Your neighbor, Hasty Hal,: whip to the suburb — Hal bustles down the sidewalk past the picket fence: HASTY HAL
        { set: "yard", word: [4, "Your"], trans: "whip", dir: -1, light: DAY, coc: 3, cam: CAM.fit([2.5, 1.2, 1.9], { w: 2.6, a0: -24, a1: -14, elev: 5, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, S.a + 44); S.actor("hal", { x: E.lerp(3.3, 2.3, k), z: 1.9, mode: k < 1 ? "stroll" : "stand", phase: f * 0.09, expr: "grin", look: 0.2 });
          S.pop("label", wHal - 4, 40, { x: 2.4, y: 2.3, z: 2.0, w: 1.1, h: 0.3, text: "HASTY HAL", bg: "#d8452e", col: CREAM, hold: true }); } },
        // 8 · buys because it finally looks cheap.: cut to the brokerage counter — Hal slaps down his money: "So cheap now!"
        { set: "broker", word: [4, "buys"], lead: 3, trans: "cut", light: IN, coc: 6, cam: CAM.fit([1.1, 1.45, -1.2], { w: 2.1, a0: 16, a1: 8, elev: 3, push: 0.08 }), act: (S, u, f) => {
          H.paper.visible = false; S.actor("broker", { x: 1.8, z: -2.0, expr: "grin", look: -0.4 }); S.actor("hal", { x: 0.75, z: -0.5, expr: "laugh", prop: "point", look: 0.5 });
          S.kick(wBecause, 0.05); S.pop("dollar", wBecause, 26, { x: 0.9, y: 1.4, z: -1.1, w: 0.3, h: 0.3, rise: 0.4 });
          S.say("So cheap now!", wBecause + 2, 40, { x: 1.05, y: 2.35, z: -0.3, w: 1.0, h: 0.32 }); } },
        // 9 · So do splits make stocks go up?: whip back to the yard — you, chin in hand, puzzled: ?
        { set: "yard", word: [5, "So"], trans: "whip", dir: 1, light: GOLDEN, coc: 6, cam: CAM.fit([0, 1.4, 0], { w: 1.6, a0: 6, a1: 2, elev: 2, push: 0.1 }), act: (S, u, f) => {
          S.actor("you", { x: 0, z: 0, expr: "nervous", prop: "chin", look: -0.2 });
          S.pop("question", wUp - 8, 30, { x: 0.45, y: 2.05, z: 0.2, w: 0.3, h: 0.45 }); } },
        // 10 · Economists in Chicago: flash (time jump) to the 1960s computer room — tape reels spin, Dot at the console: CHICAGO
        { set: "lab", word: [6, "Economists"], trans: "flash", light: LAB, coc: 3, cam: CAM.fit([-0.2, 1.4, -1.6], { w: 5.0, a0: -10, a1: -2, elev: 8, push: 0.05 }), act: (S, u, f) => {
          reels(f); cardsN(8); H.scr.draw({ t: 0.05, label: "940 SPLITS" }); S.actor("dot", { x: 1.6, z: -0.9, expr: "smile", look: -0.3 });
          S.pop("label", wChicago - 2, 40, { x: -0.6, y: 2.6, z: -1.2, w: 1.3, h: 0.32, text: "CHICAGO, 1960s", bg: GOLD, col: INK, hold: true }); } },
        // 11 · checked nine hundred forty splits,: insert on the punch-card stack climbing, cards flying: 940 SPLITS
        { set: "lab", word: [6, "nine"], lead: 4, light: LAB, coc: 9, cam: CAM.fit([-0.6, 1.15, -0.9], { w: 1.3, a0: -18, a1: -8, elev: 12, push: 0.1 }), act: (S, u, f) => {
          reels(f); cardsN(6 + Math.floor(12 * E.prog(f, S.a, wSplits6)));
          for (let i = 0; i < 5; i++) S.pop("page", S.a + i * 6, 30, { x: -0.9 + i * 0.15, y: 1.9, z: -0.8, w: 0.18, h: 0.18, rise: -0.5, spin: 2, pop: false, sfx: false });
          S.pop("label", wSplits6 - 4, 40, { x: -0.6, y: 1.95, z: -0.7, w: 0.9, h: 0.26, text: "940 SPLITS", bg: INK, col: GOLD, hold: true }); } },
        // 12 · from nineteen twenty-seven to fifty-nine.: dissolve to the console — Dot types, the screen fills: 1927–1959
        { set: "lab", word: [6, "from"], trans: "dissolve", light: LAB, coc: 6, cam: CAM.fit([1.35, 1.35, -1.5], { w: 2.3, a0: 14, a1: 6, elev: 3, push: 0.08 }), act: (S, u, f) => {
          reels(f); cardsN(18); H.scr.draw({ t: 0.1 + 0.25 * E.prog(f, S.a, S.b), label: "1927 - 1959" }); S.actor("dot", { x: 0.95, z: -0.7, expr: "smile", prop: "point", look: 0.6 });
          S.pop("label", wNineteen - 2, 46, { x: 1.5, y: 2.35, z: -1.4, w: 1.1, h: 0.3, text: "1927 - 1959", bg: CREAM, col: INK, hold: true }); } },
        // 13 · You see, nobody pays more for a pizza: push through the console screen onto the pizza stage — one whole pizza: 6 SLICES
        { set: "pizza", word: [7, "You"], trans: "zoom", light: PZ, coc: 4, cam: CAM.fit([0, 0.8, -0.6], { w: 2.8, a0: -18, a1: -8, elev: 40, push: 0.08 }), act: (S, u, f) => {
          pz("p6"); spread(H.p6, 0.04);
          S.pop("label", wPizza - 2, 46, { x: 0, y: 1.45, z: -0.3, w: 0.9, h: 0.3, text: "6 SLICES", bg: GOLD, col: INK, hold: true }); } },
        // 14 · cut into eight slices instead of six.: the cutter whizzes, now eight slices: 8 SLICES — SAME PIZZA
        { set: "pizza", word: [7, "cut"], lead: 3, light: PZ, coc: 4, cam: CAM.fit([0, 0.8, -0.6], { w: 2.6, a0: 8, a1: 0, elev: 44, push: 0.06 }), act: (S, u, f) => {
          const sw = f < wEight; pz(sw ? "p6" : "p8"); H.cut.visible = sw; cutAt(-1.3 + 2.6 * E.prog(f, S.a, wEight)); spread(sw ? H.p6 : H.p8, 0.04 + (sw ? 0 : 0.06 * E.back(E.prog(f, wEight, wEight + 8))));
          S.pop("label", wEight, 30, { x: 0, y: 1.45, z: -0.3, w: 0.9, h: 0.3, text: "8 SLICES", bg: GOLD, col: INK, hold: true });
          S.pop("label", wSix - 4, 26, { x: 0, y: 1.15, z: -0.1, w: 1.1, h: 0.3, text: "SAME PIZZA", bg: RED, col: CREAM, hold: true }); } },
        // 15 · The rise came first, two and a half years of it.: whip to the chart stage — the price line climbs: 2½ YEARS BEFORE
        { set: "chart", word: [8, "The"], trans: "whip", dir: 1, light: CH, coc: 3, cam: CAM.fit([0, 1.7, -1.6], { w: 4.0, a0: -10, a1: -2, elev: 4, push: 0.06 }), act: (S, u, f) => {
          chartT(0.04 + 0.58 * E.ss(E.prog(f, S.a, wIt8))); H.mark.visible = false; H.bar.grow(0.004); H.cp.root.visible = false;
          S.pop("arrow", wRise - 2, 40, { x: 0.1, y: 2.4, z: -1.6, w: 0.35, h: 0.6, dir: "up" });
          S.pop("label", wTwo8 - 2, 40, { x: -0.6, y: 3.25, z: -1.6, w: 1.6, h: 0.32, text: "2½ YEARS BEFORE", bg: GOLD, col: INK, hold: true }); } },
        // 16 · Companies split: whip to the computer room — Dot points at the climbing curve: "Up first. Then split."
        { set: "lab", word: [9, "Companies"], trans: "whip", dir: -1, light: LAB, coc: 6, cam: CAM.fit([1.4, 1.35, -1.5], { w: 2.1, a0: -14, a1: -6, elev: 3, push: 0.08 }), act: (S, u, f) => {
          reels(f); cardsN(18); H.scr.draw({ t: 0.62, label: "BEFORE THE SPLIT" }); S.actor("dot", { x: 0.85, z: -0.7, expr: "grin", prop: "point", look: 0.6 });
          S.say("Up first. Then split.", S.a + 4, 40, { x: 1.35, y: 2.4, z: -0.6, w: 1.2, h: 0.34 }); } },
        // 17 · because their price had already climbed.: back on the chart stage — the red SPLIT marker drops at the top of the climb
        { set: "chart", word: [9, "price"], lead: 3, trans: "cut", light: CH, coc: 5, cam: CAM.fit([0.4, 2.2, -1.8], { w: 2.4, a0: 10, a1: 4, elev: 2, push: 0.08 }), act: (S, u, f) => {
          chartT(0.62); H.bar.grow(0.004); H.cp.root.visible = false; const k = E.ss(E.prog(f, wClimbed - 8, wClimbed)); H.mark.visible = f > wClimbed - 8; H.mark.position.y = 0.7 + 2.4 * (1 - k);
          S.kick(wClimbed, 0.06); S.pop("label", wClimbed, 30, { x: 0.41, y: 3.1, z: -1.7, w: 0.8, h: 0.28, text: "SPLIT", bg: RED, col: CREAM, hold: true }); } },
        // 18 · After the split, the extra gains mostly stopped.: dissolve to the wide chart — the line runs on flat after the marker: THEN FLAT
        { set: "chart", word: [10, "After"], trans: "dissolve", light: CH, coc: 3, cam: CAM.fit([0, 1.75, -1.6], { w: 4.0, a0: 6, a1: 0, elev: 4, push: 0.05 }), act: (S, u, f) => {
          chartT(0.62 + 0.38 * E.ss(E.prog(f, S.a, wStopped)), "AFTER THE SPLIT"); H.bar.grow(0.004); H.cp.root.visible = false;
          S.pop("label", wStopped - 4, 34, { x: 1.1, y: 3.25, z: -1.6, w: 1.2, h: 0.3, text: "THEN FLAT", bg: INK, col: CREAM, hold: true }); } },
        // 19 · Hal showed up for the slices: whip to the pizza stage — Hal arrives with a plate; only one sad slice is left
        { set: "pizza", word: [11, "Hal"], trans: "whip", dir: 1, light: PZ, coc: 4, cam: CAM.fit([0.45, 1.1, -0.1], { w: 2.8, a0: -16, a1: -8, elev: 14, push: 0.06 }), act: (S, u, f) => {
          pz("p8"); H.cut.visible = false; spread(H.p8, 0.1); H.p8.wedges.forEach((w, i) => (w.visible = i === 3));
          const k = E.prog(f, S.a, S.a + 30); S.actor("hal", { x: E.lerp(1.6, 1.05, k), z: 1.25, mode: k < 1 ? "stroll" : "stand", phase: f * 0.09, expr: "grin", prop: "hold", look: -0.4 }); } },
        // 20 · after the climb was over.: close on Hal — the grin drops: "All gone?"
        { set: "pizza", word: [11, "after"], lead: 2, light: LATE, coc: 8, cam: CAM.fit([1.4, 1.55, 0.8], { w: 1.2, a0: -6, a1: 0, elev: 2, push: 0.12 }), act: (S, u, f) => {
          pz("p8"); H.cut.visible = false; H.p8.wedges.forEach((w, i) => (w.visible = i === 3));
          S.actor("hal", { x: 1.4, z: 0.8, expr: f > wClimb ? "shock" : "nervous", prop: "shrug", look: -0.3 });
          S.pop("sweat", wClimb, 30, { x: 1.7, y: 1.85, z: 1.0, w: 0.16, h: 0.16 });
          S.say("All gone?", wClimb - 2, 36, { x: 1.6, y: 2.2, z: 1.0, w: 0.7, h: 0.3 }); } },
        // 21 · The split never lifted the price.: whip to the chart stage — the pizza sits on a stub of a bar; nothing moves: NO LIFT
        { set: "chart", word: [12, "The"], trans: "whip", dir: -1, light: CH, coc: 4, cam: CAM.fit([0, 1.2, 0.2], { w: 2.6, a0: -10, a1: -4, elev: 6, push: 0.06 }), act: (S, u, f) => {
          chartT(1, "PRICE"); H.mark.visible = true; barK(0.12); spread(H.cp, 0.03);
          S.pop("label", wLifted - 2, 40, { x: 0, y: 1.25, z: 0.6, w: 1.4, h: 0.3, text: "SPLIT ≠ RISE", bg: INK, col: GOLD, hold: true }); } },
        // 22 · The price lifted the split.: smash — the green price bar shoots up and hurls the pizza high: LIFTED! on "split."
        { set: "chart", word: [12, "The", 1], trans: "smash", light: CH, coc: 3, cam: CAM.fit([0, 1.8, 0.3], { w: 3.4, a0: 6, a1: 0, elev: 2, push: 0.04 }), act: (S, u, f) => {
          chartT(1, "PRICE"); H.mark.visible = true; const k = 0.12 + 0.88 * E.back(E.prog(f, wPrice2 - 2, wSplitEnd)); barK(k); spread(H.cp, 0.03);
          if (f > wSplitEnd) H.cp.root.position.y += 0.6 * Math.sin(Math.min(PI, (f - wSplitEnd) * 0.16));
          S.pop("label", wPrice2 - 2, 60, { x: 0, y: 0.5, z: 0.85, w: 0.75, h: 0.26, text: "PRICE", bg: GREEN, col: CREAM, hold: true });
          S.kick(wSplitEnd, 0.4); S.pop("impact", wSplitEnd, 30, { x: 0, y: 2.95, z: 0.6, w: 1.4, h: 0.55, text: "LIFTED!", sfx: "kick" }); S.pop("confetti", wSplitEnd, 36, { x: 0, y: 2.6, z: 0.4, w: 3.0, h: 2.0, pop: false }); } },
        // 23 · Would you buy just because it split?: calm end shot in the yard — you face camera, smile, point up at the card
        { set: "yard", word: [13, "Would"], light: GOLDEN, steady: true, cam: CAM.fit([0, 0.95, 0], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          S.actor("you", { x: 0, z: 0, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
