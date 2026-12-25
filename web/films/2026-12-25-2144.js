// "Stuck in the Cotton Mud" — Jesse Livermore (1877-1940): short in the Panic of 1907, worth about $3 million afterwards (Time 1934,
// Wikipedia, GuruFocus, FinanceFeeds); then he took cotton trader Teddy Price's advice to buy cotton, kept adding to the losing position and
// lost most of the 1907 profits (Wikipedia, CFI, FinanceFeeds). Reminiscences of a Stock Operator (Lefevre, 1923): "It never was my thinking
// that made the big money for me. It always was my sitting." (paraphrased).
// Invented for illustration: Copycat Carl ("you"), the cotton trader's look, the crowds, the car stuck in mud, every set and sign.
// Livermore (deceased) appears as a plain period cartoon figure with no words put in his mouth. No living person, no real logo.
// Worlds: Edwardian Wall Street in storm light (a run on a trust company, newsboys, bowler hats) and in golden light; Livermore's
// green-walled brokerage office with a ticker-tape machine under a glass dome and a chalk quote board; a marble cotton exchange with
// stacked bales and a falling price board; a cotton field at sunset; a muddy country road with a car stuck to its axles (metaphor);
// a wood-panelled 1923 study with a giant open book on a lectern.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#4fd18b", PAPER = "#f4efe2", MUD = "#5e4026", CHALK = "#2c3a32";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.62; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // chalk quote board: rows of names with falling prices
  const boardTex = (B) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 560; const c = cv.getContext("2d"); c.fillStyle = CHALK; c.fillRect(0, 0, 1024, 560);
    c.strokeStyle = "#c9a44a"; c.lineWidth = 16; c.strokeRect(8, 8, 1008, 544); c.font = "bold 58px Georgia, serif"; c.fillStyle = "#f4f1e8"; c.textAlign = "left";
    [["COPPER", "▼"], ["RAILS", "▼"], ["STEEL", "▼"], ["TRUSTS", "▼"]].forEach(([n, a], i) => { c.fillStyle = "#f4f1e8"; c.fillText(n, 60, 120 + i * 115); c.fillStyle = "#ff8a8a"; c.fillText(a + " " + (12 + i * 7) + "%", 640, 120 + i * 115); });
    return tex(B, cv); };
  // open book pages
  const pageTex = (B, lines, big) => { const cv = document.createElement("canvas"); cv.width = 512; cv.height = 680; const c = cv.getContext("2d"); c.fillStyle = "#f6efd8"; c.fillRect(0, 0, 512, 680);
    c.fillStyle = "#b8ab88"; for (let r = 0; r < 14; r++) if (r < 2 || r > 9) c.fillRect(48, 60 + r * 44, 416 - ((r * 53) % 90), 10);
    c.fillStyle = INK; c.textAlign = "center"; c.font = `bold ${big ?? 54}px Georgia, serif`; lines.forEach((l, i) => c.fillText(l, 256, 210 + i * 78)); return tex(B, cv); };
  const fall = (q) => 0.82 - 0.66 * q + 0.04 * Math.sin(q * 40);
  const cottonDrop = (q) => (q < 0.25 ? 0.6 + 0.15 * q : 0.64 - 0.55 * (q - 0.25) + 0.03 * Math.sin(q * 50));

  return {
    cast: {
      jesse: { jacket: "#2a2f3e", pants: "#2a2f3e", boots: "#111114", hat: "hair", hair: "#c8a86a", skin: "#f2c8a4", buttons: "#c9c9d0" },
      jessehat: { jacket: "#2a2f3e", pants: "#2a2f3e", boots: "#111114", hat: "bowler", hair: "#c8a86a", skin: "#f2c8a4", buttons: "#c9c9d0" },
      carl: { jacket: "#8a5a2a", pants: "#4a3a2e", boots: "#3a2418", hat: "hair", hair: "#c8a86a", skin: "#f0c09a", buttons: GOLD },
      trader: { jacket: "#f0ead8", pants: "#e8e0c8", boots: "#6a4a2a", hat: "tophat", hair: "#7a7a7a", skin: "#f0c4a0", moustache: "#8a8a8a", buttons: "#c9a44a" },
      m1: { jacket: "#4a3a5a", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#f0c4a0", moustache: "#5a3a24" },
      m2: { jacket: "#5a4a32", pants: "#3a3228", boots: "#2a1a14", hat: "bowler", skin: "#d8a07a" },
      m3: { jacket: "#3a4a5a", pants: "#2a2d36", boots: "#1a1a20", hat: "tophat", skin: "#f5d0b0", moustache: "#2a1a14" },
      w1: { jacket: "#7a3a4a", pants: "#3a2a2a", boots: "#2a1a14", hat: "bonnet", dress: "#9a4a5a", skin: "#f5c9a0" },
      boy: { jacket: "#6a6a4a", pants: "#4a4a3a", boots: "#2a1a14", hat: "cap", cap: "#4a4a5a", skin: "#e8b48a", build: "kid" },
    },
    sets: {
      // Edwardian Wall Street: brick and stone fronts, a TRUST CO. with a CLOSED sign, lamp posts, newspapers on the cobbles
      wall: (B) => {
        B.set.street({ style: ["brick", "victorian"], ground: "cobble", seed: 19, signs: ["TRUST CO.", "BANK", "BROKERS", "CAFE", "STOCKS", "BONDS"] });
        H.closed = B.dyn(B.plate(1.6, 0.5, fit(B, "CLOSED", RED, CREAM, 1.6, 0.5, 1), -4.6, 1.9, 2.0, { d: 0.03, ry: PI / 2 }));
        B.prop.lampPost({ x: -3.2, z: -2 }); B.prop.lampPost({ x: 3.2, z: -9 });
        H.papers = B.dyn(B.grp(0, 0, 0, 0, 1)); for (let i = 0; i < 14; i++) B.plate(0.35, 0.45, PAPER, -2 + ((i * 37) % 40) * 0.1, 0.02, -1 - ((i * 17) % 23) * 0.3, { in: H.papers, d: 0.01, rx: -PI / 2, ry: i });
      },
      // Livermore's office: green wallpaper, chalk quote board, ticker machine under a glass dome spilling tape, a desk
      office: (B) => {
        B.set.room({ style: "office", w: 7.4, d: 5.4, h: 3.3, windows: [2.6], door: false });
        B.plate(4.0, 2.2, boardTex(B), -0.8, 2.05, -2.66, { d: 0.04 });
        B.prop.desk({ x: 1.6, z: -1.2 }); B.prop.lamp({ kind: "desk", x: 2.1, y: 0.78, z: -1.3, intensity: 3 });
        // ticker: pedestal + brass body + glass dome + paper tape
        B.cyl(0.08, 0.14, 0.95, "#5a3a24", -1.3, 0, -0.6); B.cyl(0.2, 0.22, 0.14, "#c9a44a", -1.3, 0.95, -0.6, { seg: 20 });
        B.ball(0.2, "glass:#cfe6f0:lit", -1.3, 1.12, -0.6, { sy: 1.1 });
        H.tape = B.dyn(B.grp(-1.3, 1.0, -0.6, 0, 1)); for (let i = 0; i < 8; i++) B.box(0.06, 0.005, 0.2, PAPER, 0.18 + i * 0.03, -0.12 - i * 0.12, 0.1 + i * 0.09, { in: H.tape, rx: -0.6 - i * 0.12 });
        B.box(1.4, 0.02, 0.9, PAPER, -1.0, 0.01, 0.2, { ry: 0.4 }); // tape pile on the floor
        B.plate(2.2, 0.36, fit(B, "J. L. LIVERMORE", "#2a1a14", GOLD, 2.2, 0.36), 1.8, 2.65, -2.66, { d: 0.02 });
        B.lamp(0, 3.0, 0.6, "#ffe8c0", 0.9, 10);
      },
      // cotton exchange: marble hall, price board, white bales stacked with straps
      exch: (B) => {
        B.set.room({ style: "bank", w: 8, d: 6, h: 3.6, door: false });
        H.board = B.prop.screen({ x: 0, y: 0, z: -2.9, w: 3.4, h: 1.7, y0: 1.5, frame: "#3a2a1a", bg: "#1b2a22", line: GREEN });
        B.plate(2.4, 0.4, fit(B, "COTTON", "#3a2a1a", GOLD, 2.4, 0.4), 0, 3.35, -2.88, { d: 0.02 });
        const bale = (x, y, z, ry) => { B.box(1.0, 0.7, 0.7, "#f4f1ea", x, y, z, { ry }); for (const sx of [-0.3, 0.3]) B.box(0.04, 0.72, 0.72, "#8a6a4a", x + sx * Math.cos(ry), y - 0.01, z - sx * Math.sin(ry), { ry }); };
        H.bales = [[-3.0, 0, -2.2, 0.1], [-2.0, 0, -2.3, -0.1], [-2.5, 0.7, -2.25, 0.05], [2.4, 0, -2.2, 0], [3.2, 0, -1.6, 0.5], [2.8, 0.7, -2.0, 0.2]];
        H.bales.forEach((b) => bale(...b));
        H.extra = []; for (let i = 0; i < 5; i++) { const g = B.dyn(B.grp(-1.6 + (i % 3) * 1.05, Math.floor(i / 3) * 0.7, -0.5, 0, 1)); B.box(1.0, 0.7, 0.7, "#f4f1ea", 0, 0, 0, { in: g }); B.box(0.04, 0.72, 0.72, "#8a6a4a", 0.3, -0.01, 0, { in: g }); B.box(0.04, 0.72, 0.72, "#8a6a4a", -0.3, -0.01, 0, { in: g }); H.extra.push(g); }
        B.lamp(0, 3.2, 0.8, "#fff2d8", 0.9, 12);
      },
      // cotton field at sunset: rows of bushes with white bolls, a fence, a barn
      field: (B) => {
        B.set.landscape({ kind: "farm", count: 10, clear: 14, hills: true });
        for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) { const x = -4 + i * 1.0 + (r % 2) * 0.5, z = -1 - r * 1.3;
          B.ball(0.32, "leaves:#4f7a3a", x, 0.3, z, { sy: 0.8 }); for (let k = 0; k < 4; k++) B.ball(0.09, "#fbfaf4", x + Math.cos(k * 1.7 + i) * 0.22, 0.45 + (k % 2) * 0.12, z + Math.sin(k * 1.7 + r) * 0.2); }
        B.box(3, 2.4, 2.4, "planks:#9a3a2a", 6, 0, -9, { ry: -0.4 }); B.cone(2.0, 1.2, "#5a2a20", 6, 2.4, -9, { seg: 4, ry: PI / 4 - 0.4 });
      },
      // muddy country road (metaphor): a brown mud pit, a car sunk to its axles, puddles, a signpost
      mud: (B) => {
        B.set.landscape({ kind: "meadow", count: 14, clear: 12 });
        B.cyl(3.2, 3.2, 0.06, "dirt:#5e4026", 0, 0.01, 0, { seg: 32 }); B.cyl(2.4, 2.4, 0.06, MUD, 0.2, 0.03, 0.1, { seg: 28 });
        H.car = B.prop.car({ x: 0, z: 0, ry: 0.25, col: "#8a2a3a" });
        H.sign = B.prop.sign({ x: -3.4, z: -2.2, text: "MUD ROAD", post: true, w: 1.6, h: 0.45 });
        B.ball(0.6, MUD, 2.6, -0.2, 1.4, { sy: 0.15 }); B.ball(0.5, MUD, -2.4, -0.2, 1.8, { sy: 0.15 });
      },
      // 1923 study: book wall, a lectern with a giant open book, an armchair, a reading lamp
      study: (B) => {
        B.set.room({ style: "library", w: 7, d: 5, h: 3.2, door: false });
        B.box(0.9, 1.0, 0.5, "#5a3a24", 0, 0, -0.8); B.box(1.3, 0.06, 0.8, "#4a2e1c", 0, 1.0, -0.8, { rx: 0.35 });
        H.pL = B.dyn(B.plate(0.6, 0.78, pageTex(B, ["NOT FROM", "THINKING"]), -0.31, 1.18, -0.78, { d: 0.01, rx: -1.22, ry: 0.08 }));
        H.pR = B.dyn(B.plate(0.6, 0.78, pageTex(B, ["FROM", "SITTING"], 66), 0.31, 1.18, -0.78, { d: 0.01, rx: -1.22, ry: -0.08 }));
        B.box(1.0, 0.45, 0.9, "#7a2a2a", 2.0, 0, -1.6); B.box(1.0, 0.85, 0.22, "#7a2a2a", 2.0, 0.45, -2.0); for (const sx of [-0.45, 0.45]) B.box(0.16, 0.3, 0.9, "#7a2a2a", 2.0 + sx, 0.45, -1.6);
        B.prop.lamp({ kind: "floor", x: 3.0, z: -1.8, intensity: 3 }); B.prop.rug({ x: 0.8, z: -0.6, w: 4, d: 2.4, col: "#6a2a3a" });
        B.plate(1.0, 0.3, fit(B, "1923", "#2a1a14", GOLD, 1.0, 0.3), 0, 2.7, -2.46, { d: 0.02 });
        B.lamp(0, 2.8, 0.6, "#ffd8a0", 0.8, 10);
      },
    },
    shots: (() => {
      const STORM = K.light("storm", { hemi: 1.5 }), GOLDEN = K.light("golden", { hemi: 1.6 }), OFF = K.light("interior", { hemi: 1.7 }), EXCH = K.light("office", { hemi: 1.7 });
      const DANGER = (u) => K.mixLight(EXCH, K.light("danger"), 0.5 * u), SUNSET = K.light("sunset", { hemi: 1.6 }), DUSK = K.light("sunset", { hemi: 1.4 }), LAMP = K.light("lamp", { hemi: 1.6 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const crowd = (S, f, scared) => [["m1", -2.4, -4.2], ["m2", -1.5, -3.6], ["w1", -0.6, -4.4], ["m3", 0.4, -3.8]].forEach(([id, x, z], i) => S.actor(id, { x, z, expr: scared ? (i % 2 ? "shock" : "nervous") : "smile", prop: i === 1 ? "paper" : i === 3 ? "fists" : undefined, look: -0.4, key: "c" + i }));
      const board = (t, curve, label, line) => H.board.draw({ t, curve, ck: label, label, line });
      const sink = (k) => { H.car.position.y = -0.55 * k; H.car.rotation.z = -0.06 * k; };
      const spin = (f, sp) => H.car.wheels.forEach((w) => (w.rotation.y = f * sp));
      const spray = (S, f0, n, step) => { for (let i = 0; i < n; i++) S.pop("puff", f0 + i * step, 18, { x: -1.6 + (i % 2) * 0.1, y: 0.6, z: 0.9 - (i % 3) * 0.6, w: 0.9, h: 0.6, col: MUD, sfx: i ? false : undefined }); };
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 70)); return { p: [0.6 - 0.6 * k, 1.3 + 0.5 * k, 12 - 8 * k], t: [-0.8, 1.6, -3], fov: 48 }; };

      const wNY = W(1, "New"), wBanks = W(1, "Banks"), wFail = W(1, "fail,"), wJesse = W(1, "Jesse"), wBets = W(1, "bets"), wFalling = W(1, "falling"),
        wWalks = W(2, "walks"), wThree = W(2, "three"), wDollars = W(2, "dollars."),
        wImag = W(3, "Imagine"), wCopy = W(3, "Copycat"), wCopying = W(3, "copying"), wEven = W(3, "Even"), wHair = W(3, "haircut."),
        wFamous = W(4, "famous"), wTells = W(4, "tells"), wBuy = W(4, "buy"), wYou4 = W(4, "You"), wBuy2 = W(4, "buy."),
        wDrops = W(5, "drops."), wInstead = W(5, "Instead"), wMore = W(5, "more."), wMore2 = W(5, "more.", 1),
        wHow = W(6, "How"), wThree6 = W(6, "three"), wFluffy = W(6, "fluffy"), wPlants = W(6, "plants?"),
        wCar = W(7, "car"), wStuck = W(7, "stuck"), wPress = W(7, "Press"), wSink = W(7, "sink"), wDeeper = W(7, "deeper."),
        wAdding = W(8, "Adding"), wLosing = W(8, "losing"), wGas = W(8, "gas."),
        wMost = W(9, "Most"), wProfits = W(9, "profits"), wSink9 = W(9, "sink"),
        wBook = W(10, "book"), wNever = W(10, "never"), wThink = W(10, "thinking."), wIt = W(10, "It"), wSit = W(10, "sitting."),
        wRight = W(11, "right."), wWrong = W(11, "Wrong,"), wMud = W(11, "mud.");

      return [
        // 0 · He made millions betting on a crash.: frame 0 — the camera rushes up a stormy Wall Street, newspapers fly, a panicked crowd
        { set: "wall", f: 0, light: STORM, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { H.papers.visible = true; crowd(S, f, true);
          titled(S, hookCam(f), "HE BET ON THE CRASH"); for (let i = 0; i < 4; i++) S.pop("paper", 4 + i * 9, 24, { x: -1.6 + i * 0.7, y: 1.6 + (i % 2) * 0.4, z: -2.6, w: 0.4, h: 0.45, sfx: i ? false : "whoosh" });
          S.pop("arrow", W(0, "crash.") - 4, 26, { x: 0.6, y: 2.6, z: -3.2, w: 0.5, h: 0.8, dir: "down" }); } },
        // 1 · Then he took a tip.: cut to the office — the trader in white leans in to whisper in Jesse's ear: "Psst!"
        { set: "office", word: [0, "Then"], lead: 3, light: OFF, coc: 5, cam: CAM.fit([1.0, 1.4, -1.6], { w: 2.4, a0: -14, a1: -6, elev: 4, push: 0.1 }), act: (S, u, f) => {
          S.actor("jesse", { x: 0.6, z: -1.7, expr: "neutral", look: 0.5 }); S.actor("trader", { x: 1.5, z: -1.8, expr: "grin", prop: "point", look: -0.6 });
          S.say("Psst... a tip!", W(0, "took") - 4, 30, { x: 1.6, y: 2.25, z: -1.5, w: 0.85, h: 0.34, tail: "left" }); } },
        // 2 · New York, nineteen oh seven.: whip to a wide of Wall Street under storm clouds: NEW YORK · 1907
        { set: "wall", word: [1, "New"], trans: "whip", dir: 1, light: STORM, coc: 0, cam: CAM.fit([0, 3.0, -8], { w: 10, a0: 14, a1: 6, elev: 8, push: 0.05 }), act: (S, u, f) => { crowd(S, f, true);
          S.pop("label", wNY + 2, 44, { x: 0, y: 5.2, z: -6, w: 4.8, h: 0.95, text: "NEW YORK · 1907", bg: GOLD, col: INK, hold: true }); } },
        // 3 · Banks fail,: the crowd at the TRUST CO. door, the CLOSED sign slams up: PANIC!
        { set: "wall", word: [1, "Banks"], light: STORM, coc: 3, cam: CAM.fit([-2.2, 1.6, -3.4], { w: 4.2, a0: 30, a1: 22, elev: 4, push: 0.06 }), act: (S, u, f) => { crowd(S, f, true);
          H.closed.position.y = 1.9 + 0.6 * (1 - E.back(E.prog(f, wFail - 6, wFail + 4))); S.kick(wFail, 0.12);
          S.pop("impact", wFail, 30, { x: -1.2, y: 2.7, z: -3.0, w: 1.6, h: 0.7, text: "PANIC!" }); } },
        // 4 · and Jesse Livermore: whip into his office — Jesse at the chalk board of falling prices: JESSE LIVERMORE
        { set: "office", word: [1, "and"], trans: "whip", dir: -1, light: OFF, coc: 4, cam: CAM.fit([-0.4, 1.5, -2.0], { w: 2.8, a0: 8, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("jesse", { x: 0.1, z: -1.9, expr: "stern", prop: "point", look: -0.6 });
          S.pop("label", wJesse - 2, 44, { x: 0.1, y: 2.35, z: -1.3, w: 1.5, h: 0.3, text: "JESSE LIVERMORE", bg: GOLD, col: INK, hold: true }); } },
        // 5 · bets on falling stocks.: insert on the board — the red arrows; a big chalk arrow points down: SHORT
        { set: "office", word: [1, "bets"], light: OFF, coc: 9, cam: CAM.fit([-0.8, 2.0, -2.6], { w: 2.4, a0: 0, a1: 0, elev: 2, push: 0.12 }), act: (S, u, f) => {
          S.pop("arrow", wFalling - 2, 30, { x: 0.6, y: 2.0, z: -2.4, w: 0.4, h: 0.7, dir: "down" }); S.pop("label", wBets, 36, { x: -0.8, y: 2.95, z: -2.4, w: 1.1, h: 0.3, text: "SHORT", bg: RED, col: CREAM, hold: true }); } },
        // 6 · He walks out worth about three million dollars.: dissolve to Wall Street in golden light — Jesse strolls, coins rain: $3 MILLION
        { set: "wall", word: [2, "He"], trans: "dissolve", light: GOLDEN, coc: 3, cam: CAM.fit([0, 1.3, -2.8], { w: 3.2, a0: -14, a1: -6, elev: 4, push: 0.06 }), act: (S, u, f) => { H.papers.visible = false;
          const k = E.prog(f, S.a, wDollars + 10); S.actor("jessehat", { x: -0.8 + 1.4 * k, z: -2.8, mode: "stroll", phase: f * 0.05, expr: "grin", look: 0.2 });
          for (let i = 0; i < 6; i++) S.pop("coin", wThree - 4 + i * 4, 20, { x: -1 + i * 0.4, y: 2.2, z: -2.6, w: 0.25, h: 0.25, sfx: i ? false : undefined });
          S.pop("label", wThree - 2, 44, { x: 0, y: 2.6, z: -2.2, w: 1.7, h: 0.38, text: "$3 MILLION", bg: GREEN, col: INK, hold: true }); } },
        // 7 · Imagine you're Copycat Carl, his clerk,: whip to the office — Carl at the ticker, tape in hand: YOU: COPYCAT CARL
        { set: "office", word: [3, "Imagine"], trans: "whip", dir: 1, light: OFF, coc: 5, cam: CAM.fit([-1.1, 1.3, -0.7], { w: 2.2, a0: 16, a1: 8, elev: 4, push: 0.08 }), act: (S, u, f) => {
          H.tape.rotation.y = 0.05 * Math.sin(f * 0.6); S.actor("carl", { x: -0.75, z: -0.5, expr: "grin", prop: "paper", look: -0.4 });
          S.pop("label", wCopy - 2, 44, { x: -0.9, y: 2.25, z: -0.3, w: 1.4, h: 0.3, text: "YOU: COPYCAT CARL", bg: GOLD, col: INK, hold: true }); } },
        // 8 · copying every trade.: Jesse points at the board, Carl beside him points too, mirror pose, both nodding
        { set: "office", word: [3, "copying"], light: OFF, coc: 4, cam: CAM.fit([-0.4, 1.4, -1.8], { w: 2.9, a0: -6, a1: 0, elev: 4, push: 0.08 }), act: (S, u, f) => {
          const p = Math.floor((f - S.a) / 12) % 2 ? "point" : "up"; S.actor("jesse", { x: -0.9, z: -1.8, expr: "stern", prop: p, look: -0.3, key: "j" }); S.actor("carl", { x: 0.3, z: -1.7, expr: "grin", prop: p, look: -0.3, key: "k" });
          S.pop("label", wCopying - 2, 34, { x: -0.3, y: 2.45, z: -1.4, w: 1.2, h: 0.28, text: "SAME TRADE", bg: CREAM, col: INK, hold: true }); } },
        // 9 · Even his haircut.: two-shot close on the identical hair; stars pop: SAME HAIRCUT
        { set: "office", word: [3, "Even"], trans: "whip", dir: -1, light: OFF, coc: 6, cam: CAM.fit([-0.3, 1.5, -1.7], { w: 1.8, a0: 4, a1: 0, elev: 2, push: 0.1 }), act: (S, u, f) => {
          S.actor("jesse", { x: -0.75, z: -1.8, expr: "neutral", look: 0.4, key: "j" }); S.actor("carl", { x: 0.15, z: -1.7, expr: "laugh", look: -0.3, key: "k" });
          S.pop("stars", wHair - 2, 24, { x: -0.3, y: 1.95, z: -1.5, w: 0.6, h: 0.4 }); S.pop("label", wHair, 30, { x: -0.3, y: 2.2, z: -1.4, w: 1.1, h: 0.26, text: "SAME HAIRCUT", bg: GOLD, col: INK, hold: true }); } },
        // 10 · Then a famous cotton trader tells Livermore to buy cotton.: whip to the marble cotton exchange — the trader in white: "Buy cotton!"
        { set: "exch", word: [4, "Then"], trans: "whip", dir: 1, light: EXCH, coc: 4, cam: CAM.fit([0.2, 1.4, -1.6], { w: 3.0, a0: -14, a1: -6, elev: 4, push: 0.08 }), act: (S, u, f) => { board(0.3, cottonDrop, "COTTON", GREEN); H.extra.forEach((g) => (g.visible = false));
          S.actor("trader", { x: 0.9, z: -1.6, expr: "grin", prop: "up", look: -0.5 }); S.actor("jessehat", { x: -0.5, z: -1.5, expr: "neutral", look: 0.5 });
          S.say("Buy cotton!", wTells - 2, 36, { x: 1.0, y: 2.3, z: -1.3, w: 0.9, h: 0.36, tail: "left" }); } },
        // 11 · You both buy.: Jesse and Carl hold up buy slips together; coins pop: BUY
        { set: "exch", word: [4, "You"], light: EXCH, coc: 4, cam: CAM.fit([-0.2, 1.4, -1.5], { w: 2.4, a0: 10, a1: 4, elev: 4, push: 0.08 }), act: (S, u, f) => { board(0.3, cottonDrop, "COTTON", GREEN); H.extra.forEach((g) => (g.visible = false));
          S.actor("jessehat", { x: -0.7, z: -1.5, expr: "grin", prop: "paper", look: 0.2, key: "j" }); S.actor("carl", { x: 0.35, z: -1.4, expr: "grin", prop: "paper", look: -0.2, key: "k" });
          S.pop("label", wBuy2 - 4, 30, { x: -0.2, y: 2.3, z: -1.2, w: 0.8, h: 0.3, text: "BUY", bg: GREEN, col: INK, hold: true }); } },
        // 12 · Cotton drops.: smash to the price board — the line plunges, red light: DROP!
        { set: "exch", word: [5, "Cotton"], trans: "smash", light: DANGER, coc: 2, cam: CAM.fit([0, 2.35, -2.9], { w: 3.8, a0: 0, a1: 0, elev: 2, push: 0.06 }), act: (S, u, f) => { H.extra.forEach((g) => (g.visible = false));
          board(0.3 + 0.7 * E.ss(E.prog(f, S.a, wDrops + 10)), cottonDrop, "COTTON", RED); S.kick(wDrops, 0.14); S.pop("impact", wDrops, 26, { x: 0.9, y: 3.0, z: -2.6, w: 1.4, h: 0.6, text: "DROP!" }); } },
        // 13 · Instead of getting out, he buys more. Then more.: bales pile up in front of Jesse one after another: MORE! MORE!
        { set: "exch", word: [5, "Instead"], trans: "whip", dir: -1, light: DANGER, coc: 4, cam: CAM.fit([-0.6, 1.3, -1.0], { w: 3.4, a0: 12, a1: 6, elev: 6, push: 0.06 }), act: (S, u, f) => { board(1, cottonDrop, "COTTON", RED);
          H.extra.forEach((g, i) => { const t0 = wMore - 14 + i * 7, k = E.prog(f, t0, t0 + 6); g.visible = f > t0; g.position.y = Math.floor(i / 3) * 0.7 + 1.2 * (1 - E.back(k)); });
          S.actor("jessehat", { x: -0.6, z: -1.6, expr: "stern", prop: "fists", look: 0.2 });
          S.pop("word", wMore - 2, 22, { x: -1.5, y: 2.4, z: -0.6, w: 0.8, h: 0.3, text: "MORE!", col: GOLD }); S.pop("word", wMore2 - 2, 22, { x: 0.3, y: 2.6, z: -0.6, w: 0.9, h: 0.34, text: "MORE!", col: RED }); } },
        // 14 · How do you lose three million dollars on fluffy white plants?: dissolve to a cotton field at sunset — Carl scratching his head
        { set: "field", word: [6, "How"], trans: "dissolve", light: K.light("golden", { hemi: 1.8 }), coc: 4, cam: CAM.fit([0, 1.1, -2.0], { w: 3.0, a0: -10, a1: -2, elev: 6, push: 0.08 }), act: (S, u, f) => {
          S.actor("carl", { x: 0, z: -1.8, expr: "nervous", prop: "shrug", look: 0 }); S.pop("question", wThree6 - 2, 30, { x: 0.45, y: 2.0, z: -1.6, w: 0.3, h: 0.45 });
          S.pop("label", wThree6 - 2, 36, { x: 0, y: 2.45, z: -1.4, w: 1.3, h: 0.3, text: "$3 MILLION?", bg: GOLD, col: INK, hold: true });
          for (let i = 0; i < 3; i++) S.pop("puff", wFluffy + i * 4, 18, { x: -0.9 + i * 0.9, y: 0.6, z: -1.2, w: 0.4, h: 0.4, col: "#ffffff", sfx: i ? false : undefined }); } },
        // 15 · You see, it's a car stuck in mud.: push through a cotton boll into the muddy road — a car sunk to its axles: STUCK
        { set: "mud", word: [7, "You"], trans: "zoom", light: DUSK, coc: 2, cam: CAM.fit([0, 1.0, 0], { w: 6.0, a0: -24, a1: -14, elev: 10, push: 0.06 }), act: (S, u, f) => { sink(0.25);
          S.actor("carl", { x: -0.9, y: -0.15, z: 1.5, expr: "nervous", prop: "shrug", look: 0.3 });
          S.pop("label", wStuck - 2, 36, { x: 0, y: 2.6, z: 0.5, w: 1.2, h: 0.32, text: "STUCK", bg: CREAM, col: INK, hold: true }); } },
        // 16 · Press the gas, and you only sink deeper.: low insert at the wheel — it spins, mud sprays, the car drops: VROOM
        { set: "mud", word: [7, "Press"], light: DUSK, coc: 5, cam: CAM.fit([-1.2, 0.4, 0.8], { w: 2.4, a0: -40, a1: -32, elev: 6, push: 0.08 }), act: (S, u, f) => {
          sink(0.25 + 0.25 * E.ss(E.prog(f, wPress, wDeeper + 6))); spin(f, 0.9); spray(S, wPress + 2, 5, 6); S.kick(wDeeper, 0.1);
          S.pop("word", wPress + 2, 24, { x: -0.4, y: 1.6, z: 1.2, w: 0.9, h: 0.34, text: "VROOM!", col: GOLD }); S.pop("arrow", wSink - 2, 26, { x: 0.6, y: 1.4, z: 1.2, w: 0.3, h: 0.5, dir: "down" }); } },
        // 17 · Adding money to a losing trade is pressing the gas.: bills fly into the mud behind the spinning wheels: LOSING TRADE
        { set: "mud", word: [8, "Adding"], trans: "whip", dir: 1, light: DUSK, coc: 3, cam: CAM.fit([0, 1.2, 0.2], { w: 4.2, a0: 22, a1: 14, elev: 8, push: 0.06 }), act: (S, u, f) => {
          sink(0.5 + 0.15 * E.prog(f, S.a, wGas + 6)); spin(f, 0.9); spray(S, wAdding + 4, 4, 7);
          S.actor("carl", { x: 0.9, y: -0.2, z: 1.4, expr: "stern", prop: "fists", look: -0.3 });
          for (let i = 0; i < 5; i++) S.pop("bill", wAdding + i * 5, 22, { x: -1.6, y: 1.0 + i * 0.1, z: 1.0 - i * 0.2, w: 0.35, h: 0.2, sfx: i ? false : undefined });
          S.pop("label", wLosing - 2, 40, { x: 0, y: 2.4, z: 0.6, w: 1.6, h: 0.32, text: "LOSING TRADE", bg: RED, col: CREAM, hold: true }); } },
        // 18 · Most of his panic profits sink with it.: wide — a "$3 MILLION" sign on the roof slides into the mud: GONE
        { set: "mud", word: [9, "Most"], light: DUSK, coc: 2, cam: CAM.fit([0, 0.9, 0], { w: 5.2, a0: -6, a1: 0, elev: 12, push: 0.05 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, wProfits, wSink9 + 14)); sink(0.65 + 0.3 * k); spin(f, 0.3);
          S.pop("label", wMost, 60, { x: 0, y: 1.5 - 1.1 * k, z: 0.4, w: 1.5, h: 0.34, text: "$3 MILLION", bg: GREEN, col: INK, hold: true });
          S.pop("label", wSink9 + 6, 28, { x: 0, y: 2.3, z: 0.6, w: 1.0, h: 0.3, text: "GONE", bg: RED, col: CREAM, hold: true }); } },
        // 19 · Years later, a book about his life: dissolve to a 1923 study — the giant open book on a lectern, lamp light
        { set: "study", word: [10, "Years"], trans: "dissolve", light: LAMP, coc: 4, cam: CAM.fit([0, 1.2, -0.9], { w: 2.6, a0: -12, a1: -4, elev: 10, push: 0.08 }), act: (S, u, f) => {
          S.pop("label", wBook - 2, 36, { x: 0, y: 2.0, z: -0.6, w: 1.2, h: 0.28, text: "THE BOOK", bg: GOLD, col: INK, hold: true }); } },
        // 20 · says his big money never came from thinking.: insert on the left page: NOT FROM THINKING, a red X
        { set: "study", word: [10, "says"], light: LAMP, coc: 10, steady: true, cam: CAM.still([-0.2, 1.9, -0.25], [-0.25, 1.15, -0.8], 40), act: (S, u, f) => {
          S.pop("label", wThink - 2, 30, { x: -0.31, y: 1.32, z: -0.6, w: 0.4, h: 0.14, text: "NOPE", bg: RED, col: CREAM, hold: true }); } },
        // 21 · It came from sitting.: pan to the right page FROM SITTING glowing; a bulb pops
        { set: "study", word: [10, "It"], light: LAMP, coc: 10, steady: true, cam: CAM.still([0.3, 1.9, -0.25], [0.31, 1.15, -0.8], 40), act: (S, u, f) => {
          S.pop("glow", wSit - 4, 30, { x: 0.31, y: 1.22, z: -0.7, w: 0.7, h: 0.6 }); S.pop("bulb", wSit, 24, { x: 0.55, y: 1.5, z: -0.6, w: 0.15, h: 0.2 }); } },
        // 22 · Sitting only pays when you're right.: whip to the armchair — Jesse sits calm, a green check: RIGHT
        { set: "study", word: [11, "Sitting"], trans: "whip", dir: 1, light: LAMP, coc: 4, cam: CAM.fit([2.0, 1.1, -1.6], { w: 2.0, a0: -14, a1: -6, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("jesse", { x: 2.0, y: 0.2, z: -1.6, mode: "sit", expr: "smile_closed", look: 0 });
          S.pop("label", wRight - 4, 30, { x: 2.0, y: 2.0, z: -1.2, w: 0.9, h: 0.28, text: "RIGHT", bg: GREEN, col: INK, hold: true }); } },
        // 23 · Wrong, you're just sitting in mud.: smash to the mud — Carl sits on the roof as the car sinks; SPLAT on "mud."
        { set: "mud", word: [11, "Wrong,"], trans: "smash", light: DUSK, coc: 2, cam: CAM.fit([0, 1.2, 0], { w: 3.6, a0: 8, a1: 2, elev: 12, push: 0.05 }), act: (S, u, f) => {
          const k = E.ss(E.prog(f, wMud - 6, wMud + 6)); sink(0.95 + 0.25 * k);
          S.actor("carl", { x: -0.2, y: 1.65 + H.car.position.y - 0.42, z: 0.0, mode: "sit", expr: f > wMud ? "dazed" : "nervous", look: 0 });
          S.pop("label", wWrong - 2, 30, { x: 0, y: 2.3, z: 0.4, w: 0.9, h: 0.28, text: "WRONG", bg: RED, col: CREAM, hold: true });
          S.kick(wMud + 2, 0.24); S.pop("puff", wMud + 2, 26, { x: 0, y: 0.4, z: 0.4, w: 3.2, h: 1.0, col: MUD }); S.pop("impact", wMud + 2, 32, { x: 0, y: 1.9, z: 0.8, w: 1.8, h: 0.9, text: "SPLAT!", sfx: "kick" }); } },
        // 24 · Would you have bought more cotton? Yes or no.: calm end shot in the office, Carl faces camera and points up at the card
        { set: "office", word: [12, "Would"], light: OFF, steady: true, cam: CAM.fit([-0.4, 0.95, -1.2], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          S.actor("carl", { x: -0.4, z: -1.1, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
