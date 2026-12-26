// "The Time to Sell Is Almost Never" — Philip A. Fisher (1907-2004) bought Motorola in 1955, when it was still a radio maker, and held it
// until his death in 2004 at 96 (NYT obituary 2004, Wikipedia, FinNotes). His "scuttlebutt" method: talk to competitors, suppliers and
// customers (NYT, hedgefundalpha, Wikipedia). Common Stocks and Uncommon Profits (1958): "If the job has been correctly done when a common
// stock is purchased, the time to sell it is almost never." A scuttlebutt was a ship's drinking-water cask where sailors gossiped
// (Merriam-Webster, World Wide Words). Motorola demonstrated the first handheld cellphone call in New York on April 3, 1973
// (Motorola Solutions, Guinness). Invented for illustration: Rookie Ray ("you"), the rival, supplier, customer, sailors and fishmonger,
// every set and sign. Fisher (deceased) appears as a plain period cartoon figure and speaks no invented words. No living person, no logo;
// the 1973 call is shown with the phone alone.
// Worlds: a 1955 radio factory with a conveyor of wooden car radios; Fisher's 1950s wood-panelled office with a red SELL drawer;
// a chrome-and-tile 1950s diner; a sailing ship's deck at night around the water barrel (metaphor); a brick restaurant alley at dawn
// with fish crates (analogy); a 1973 New York sidewalk with a giant brick cellphone.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d23a3a", GREEN = "#4fd18b", TEAL = "#5ac8c8";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, frame) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    if (frame) { c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(24, 24, 976, H0 - 48); } let z = H0 * 0.62; const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width, mx = frame ? 870 : 930; if (m > mx) { z *= mx / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * 0.54); return tex(B, cv); };
  // stock certificate: ornate green border, title, a seal
  const certTex = (B) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 700; const c = cv.getContext("2d"); c.fillStyle = "#f6f0dc"; c.fillRect(0, 0, 1024, 700);
    c.strokeStyle = "#2f7a4a"; c.lineWidth = 26; c.strokeRect(20, 20, 984, 660); c.lineWidth = 6; c.strokeRect(60, 60, 904, 580);
    c.fillStyle = "#2f7a4a"; c.textAlign = "center"; c.font = "bold 96px Georgia, serif"; c.fillText("MOTOROLA", 512, 230); c.font = "bold 64px Georgia, serif"; c.fillText("100 SHARES", 512, 340);
    c.font = "italic 44px Georgia, serif"; c.fillText("Common Stock · 1955", 512, 430); c.fillStyle = "#c9a44a"; c.beginPath(); c.arc(820, 560, 62, 0, 7); c.fill(); return tex(B, cv); };
  // book cover
  const bookTex = (B) => { const cv = document.createElement("canvas"); cv.width = 512; cv.height = 720; const c = cv.getContext("2d"); c.fillStyle = "#1f4a6a"; c.fillRect(0, 0, 512, 720);
    c.fillStyle = GOLD; c.fillRect(30, 30, 452, 10); c.fillRect(30, 680, 452, 10); c.textAlign = "center"; c.font = "bold 62px Georgia, serif";
    ["COMMON", "STOCKS", "AND", "UNCOMMON", "PROFITS"].forEach((l, i) => c.fillText(l, 256, 170 + i * 82)); c.font = "bold 50px Georgia, serif"; c.fillStyle = CREAM; c.fillText("1958", 256, 640); return tex(B, cv); };
  // a car radio front: wood box with a cream dial and two knobs
  const radio = (B, g, x, y, z) => { B.box(0.5, 0.3, 0.3, "planks:#9a5a2e", x, y, z, { in: g }); B.box(0.3, 0.12, 0.02, "#f4e6c0", x - 0.05, y + 0.16, z + 0.16, { in: g });
    B.box(0.02, 0.1, 0.03, RED, x - 0.05, y + 0.16, z + 0.17, { in: g }); for (const sx of [0.16, -0.2]) B.cyl(0.035, 0.035, 0.04, "#2a1a14", x + sx, y + 0.08, z + 0.17, { in: g, rx: PI / 2, seg: 10 }); };

  return {
    cast: {
      fisher: { jacket: "#4f5562", pants: "#4f5562", boots: "#1a1a1e", hat: "hair", hair: "#5a5048", skin: "#f2c8a4", buttons: "#c9c9d0" },
      fisherhat: { jacket: "#4f5562", pants: "#4f5562", boots: "#1a1a1e", hat: "bowler", hair: "#5a5048", skin: "#f2c8a4", buttons: "#c9c9d0" },
      ray: { jacket: "#3f6fb5", pants: "#4a4a52", boots: "#2a1a14", hat: "hair", hair: "#c0662a", skin: "#f5cfa8", buttons: GOLD },
      rival: { jacket: "#8a2a2a", pants: "#3a3030", boots: "#1a1a1e", hat: "cap", cap: "#2a2a3a", skin: "#e8b48a", moustache: "#3a2418" },
      supplier: { jacket: "#6a7a3a", pants: "#3a3a2e", boots: "#3a2418", hat: "hardhat", skin: "#d8a07a" },
      customer: { jacket: "#e07a9a", pants: "#3a2a3a", boots: "#2a1a14", hat: "hair", hair: "#3a2418", dress: "#e07a9a", skin: "#f5c9a0" },
      sailor1: { jacket: "#2a3a6a", pants: "#2a3a6a", boots: "#1a1a1e", hat: "cap", cap: "#f4f4f4", skin: "#f0c09a", moustache: "#6a4a2a" },
      sailor2: { jacket: "#f0f0ea", pants: "#2a3a6a", boots: "#1a1a1e", hat: "beanie", cap: "#c83a3a", skin: "#c88a60" },
      fishman: { jacket: "#e8e8e0", pants: "#4a5a6a", boots: "#2a3a4a", hat: "beanie", cap: "#3a6a8a", skin: "#f0c4a0", moustache: "#8a6a4a" },
    },
    sets: {
      // 1955 radio factory: brick walls, a long conveyor of wooden car radios, a RADIOS sign
      factory: (B) => {
        B.set.room({ style: "factory", w: 10, d: 7, h: 4, windows: [-3, 3], door: false });
        B.box(9, 0.1, 0.8, "metal:#5a5e66", 0, 0.75, -1.2); for (let x = -4; x <= 4; x += 2) B.box(0.1, 0.75, 0.6, "#3a3e46", x, 0, -1.2);
        H.radios = B.dyn(B.grp(0, 0, 0, 0, 1)); for (let i = 0; i < 10; i++) radio(B, H.radios, -4.5 + i * 1.0, 0.8, -1.2);
        B.plate(3.2, 0.7, fit(B, "RADIOS", "#2a1a14", GOLD, 3.2, 0.7, 1), 0, 3.0, -3.46, { d: 0.03 });
        for (let i = 0; i < 4; i++) B.prop.crate({ x: -3.6 + (i % 2) * 0.85, y: Math.floor(i / 2) * 0.8, z: -2.6, label: "RADIO" });
        B.lamp(0, 3.6, 0, "#fff2d8", 1.0, 14);
      },
      // Fisher's 1950s office: wood panels, desk with a red SELL drawer, pencil cup, the book, a framed certificate, a coat rack
      office: (B) => {
        B.set.room({ style: "office", w: 7, d: 5.4, h: 3.2, wall: "panel:#8a5a34", windows: [2.4], door: false });
        B.prop.desk({ x: 0.8, z: -1.4 }); B.prop.chair({ x: 0.8, z: -2.1, ry: PI });
        H.drawer = B.dyn(B.grp(0.17, 0.42, -0.96, 0, 1)); B.box(0.46, 0.22, 0.06, RED, 0, 0, 0, { in: H.drawer });
        B.plate(0.34, 0.12, fit(B, "SELL", RED, CREAM, 0.34, 0.12), 0, 0.02, 0.04, { in: H.drawer, d: 0.01 });
        B.cyl(0.07, 0.07, 0.16, "#2f7a4a", 1.35, 0.78, -1.45, { seg: 14 }); for (let i = 0; i < 12; i++) B.box(0.015, 0.26, 0.015, "#f2c14e", 1.35 + Math.cos(i * 0.52) * 0.04, 0.82, -1.45 + Math.sin(i * 0.52) * 0.04, { rx: Math.sin(i) * 0.15 });
        B.plate(0.3, 0.42, bookTex(B), 0.55, 0.79, -1.3, { d: 0.05, rx: -PI / 2, ry: 0.2 });
        B.plate(1.3, 0.9, certTex(B), -1.5, 1.95, -2.66, { d: 0.04, edge: "#6a4a2a" });
        B.cyl(0.03, 0.03, 1.8, "#3a2418", -2.7, 0, -2.2, { seg: 8 }); B.ball(0.2, "#2a2a30", -2.6, 1.82, -2.2, { sy: 0.6 });
        B.plate(1.1, 0.3, fit(B, "P. A. FISHER", "#2a1a14", GOLD, 1.1, 0.3), 0.9, 2.65, -2.66, { d: 0.02 });
        B.prop.lamp({ kind: "desk", x: 1.5, y: 0.78, z: -1.7, intensity: 3 }); B.prop.rug({ x: 0, z: -0.4, w: 3.6, d: 2.2, col: "#2f5a4a" });
        B.lamp(0, 3.0, 0.6, "#ffe8c0", 0.9, 10);
      },
      // 1950s diner: tiles, chrome counter with red stools, a pie case, a DINER sign
      diner: (B) => {
        B.set.room({ style: "kitchen", w: 7, d: 5, h: 3.2, door: false });
        B.prop.counter({ x: 0, z: -1.9, w: 5.2, col: "metal:#c8ccd2", top: "#d23a3a" });
        for (let i = 0; i < 5; i++) B.prop.stool({ x: -2 + i * 1.0, z: -1.2 });
        B.box(0.9, 0.5, 0.5, "glass:#e8f4f8:lit", 1.9, 1.1, -1.9); B.cyl(0.18, 0.18, 0.08, "#e8b86a", 1.8, 1.15, -1.9, { seg: 16 });
        B.plate(2.0, 0.55, fit(B, "DINER", "#d23a3a", CREAM, 2.0, 0.55, 1), 0, 2.6, -2.46, { d: 0.03 });
        B.cyl(0.06, 0.08, 0.12, "#f4f4f0", -0.8, 1.12, -1.9, { seg: 10 }); B.cyl(0.06, 0.08, 0.12, "#f4f4f0", 0.5, 1.12, -1.9, { seg: 10 });
        B.lamp(0, 3.0, 0.4, "#fff2d8", 0.9, 10);
      },
      // ship's deck at night: plank deck on dark water, a mast, rails, the big water barrel with a dipper, a lantern
      ship: (B) => {
        B.ground("water", 300, 300, { y: -0.35, tile: 10 });
        B.box(7, 0.3, 4.6, "planks:#8a6a44", 0, -0.3, -0.6); for (const sx of [-3.4, 3.4]) B.box(0.12, 0.6, 4.6, "planks:#6a4a2c", sx, 0, -0.6);
        B.box(7, 0.6, 0.12, "planks:#6a4a2c", 0, 0, -2.9); B.cyl(0.14, 0.18, 7, "planks:#7a5a3a", 2.2, 0, -2.2, { seg: 12 });
        B.box(0.1, 0.1, 3, "planks:#7a5a3a", 2.2, 4.8, -2.2, { rz: PI / 2 });
        H.barrel = B.prop.barrel({ x: 0, z: -1.1, s: 1.35 }); B.cyl(0.04, 0.04, 0.5, "#c9a44a", 0.35, 1.3, -1.0, { rz: 0.6, seg: 8 });
        B.plate(1.8, 0.45, fit(B, "FRESH WATER", "#2a1a14", CREAM, 1.8, 0.45), 0, 1.55, -2.8, { d: 0.03 });
        B.box(0.18, 0.26, 0.18, "glass:#ffd890:lit", -1.2, 1.5, -2.8); B.lamp(-1.2, 1.6, -2.3, "#ffc870", 1.4, 8);
      },
      // restaurant back alley at dawn: brick fronts, a RESTAURANT sign, fish crates on ice
      alley: (B) => {
        B.set.street({ style: ["brick", "shop"], ground: "cobble", seed: 7, signs: ["RESTAURANT", "FISH", "BAKERY", "CAFE", "HOTEL", "BOOKS"] });
        for (let i = 0; i < 3; i++) { const x = 0.6 + (i % 2) * 0.9, y = Math.floor(i / 2) * 0.8, z = -2.2; B.prop.crate({ x, y, z, label: "FISH" });
          if (i !== 0) for (let k = 0; k < 3; k++) { B.ball(0.12, "#9ab8c8", x - 0.22 + k * 0.22, y + 0.84, z, { sx: 2.2, sy: 0.7 }); B.cone(0.08, 0.12, "#7a98a8", x - 0.4 + k * 0.22, y + 0.84, z, { rz: PI / 2 }); } }
        B.prop.lampPost({ x: -2.6, z: -3 });
      },
      // 1973 New York sidewalk: modern and brick fronts, a newsstand pedestal with a giant brick cellphone
      ny: (B) => {
        B.set.street({ style: ["modern", "brick"], seed: 23, signs: ["NEW YORK", "DELI", "SHOES", "RADIO CITY TV", "BANK", "HOTEL"] });
        B.box(1.2, 1.0, 0.8, "#2f7a4a", 0, 0, -2.2); B.plate(1.1, 0.3, fit(B, "NEWS", "#2f7a4a", CREAM, 1.1, 0.3), 0, 0.8, -1.79, { d: 0.02 });
        H.phone = B.dyn(B.grp(0, 1.0, -2.2, 0, 1)); B.box(0.36, 1.0, 0.24, "#efe6d0", 0, 0, 0, { in: H.phone }); B.box(0.22, 0.12, 0.02, "#3a4a3a", 0, 0.72, 0.13, { in: H.phone });
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) B.box(0.05, 0.05, 0.02, "#3a3a40", -0.07 + c * 0.07, 0.22 + r * 0.08, 0.135, { in: H.phone });
        B.cyl(0.03, 0.03, 0.35, "#2a2a30", 0.1, 1.0, 0, { in: H.phone, seg: 8 }); B.box(0.2, 0.06, 0.02, "#2a2a30", 0, 0.88, 0.13, { in: H.phone });
        B.prop.lampPost({ x: 2.6, z: -4 });
      },
    },
    shots: (() => {
      const FAC = K.light("interior", { hemi: 1.8 }), OFF = K.light("interior", { hemi: 1.75 }), DIN = K.light("office", { hemi: 1.8 }), NIGHT = K.light("night", { hemi: 1.6 });
      const DAWN = K.light("golden", { hemi: 1.6 }), NY = K.light("day", { hemi: 1.6 }), LAMP = K.light("lamp", { hemi: 1.6 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.43, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const belt = (f) => { H.radios.position.x = ((f * 0.03) % 1.0); };
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 48)); return { p: [-3.6 + 5.4 * k, 1.35 + 0.15 * k, 2.6 - 0.7 * k], t: [-1.2 + 3.6 * k, 1.25, -1.0 + 0.6 * k], fov: 46 }; };
      const wDidnt = W(0, "didn't"), wFifty = W(0, "fifty"),
        wNine = W(1, "Nineteen"), wPhilip = W(1, "Philip"), wMoto = W(1, "Motorola,"), wRadio = W(1, "radio"),
        wImag = W(2, "Imagine"), wRookie = W(2, "Rookie"), wTwelve = W(2, "twelve"),
        wBut = W(3, "But"), wHat = W(3, "hat"), wChat = W(3, "chat"), wRivals = W(3, "rivals,"), wSupp = W(3, "suppliers"), wCust = W(3, "customers."),
        wCalls = W(4, "calls"), wScut = W(4, "scuttlebutt."),
        wWhy = W(5, "Why"), wGossip = W(5, "gossip"), wBal = W(5, "balance"),
        wSee = W(6, "You"), wBarrel = W(6, "barrel"), wSailors = W(6, "sailors"),
        wWant = W(7, "Want"), wRest = W(7, "restaurant?"), wAsk = W(7, "Ask"), wFish = W(7, "fish."),
        wRivals8 = W(8, "Rivals"), wFear = W(8, "fear."), wSupp8 = W(8, "Suppliers"), wPays = W(8, "pays."),
        wSo = W(9, "So"), wHolds = W(9, "holds."), wNine9 = W(9, "Nineteen"), wCell = W(9, "cellphone."),
        wKeeps = W(10, "He"), wNinety = W(10, "ninety-six."),
        wHis = W(11, "His"), wBook = W(11, "book"), wSell11 = W(11, "sell"),
        wIf = W(12, "If"), wTime = W(12, "time"), wAlmost = W(12, "almost"), wNever = W(12, "never."),
        wWould = W(13, "Would");
      const drawerOpen = (k) => { H.drawer.position.z = -0.96 + 0.32 * k; };

      return [
        // 0 · He bought a radio maker's stock: frame 0 — the camera races down a conveyor of radios to Fisher holding a certificate
        { set: "factory", f: 0, light: FAC, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => { belt(f);
          S.actor("fisher", { x: 2.5, z: -0.3, expr: "smile", prop: "paper", look: -0.4 }); titled(S, hookCam(f), "HE NEVER SOLD");
          for (let i = 0; i < 3; i++) S.pop("speed", 2 + i * 10, 18, { x: -1.5 + i * 1.2, y: 1.2, z: -0.6, w: 0.8, h: 0.3, sfx: i ? false : "whoosh" }); } },
        // 1 · and didn't sell for almost fifty years.: whip to the office — the framed certificate, calendar pages fly: 49 YEARS
        { set: "office", word: [0, "and"], trans: "whip", dir: 1, light: OFF, coc: 4, cam: CAM.fit([-1.5, 1.8, -2.4], { w: 2.4, a0: 12, a1: 4, elev: 2, push: 0.1 }), act: (S, u, f) => { drawerOpen(0);
          for (let i = 0; i < 7; i++) S.pop("page", wDidnt + i * 6, 22, { x: -2.2 + i * 0.25, y: 1.4 + (i % 3) * 0.35, z: -2.0, w: 0.3, h: 0.36, sfx: i ? false : undefined });
          S.pop("label", wFifty - 2, 40, { x: -1.5, y: 2.75, z: -2.3, w: 1.3, h: 0.32, text: "49 YEARS", bg: GOLD, col: INK, hold: true }); } },
        // 2 · Nineteen fifty-five.: wide of the office — Fisher at his desk: 1955
        { set: "office", word: [1, "Nineteen"], light: OFF, coc: 3, cam: CAM.fit([0.4, 1.4, -1.6], { w: 4.0, a0: -14, a1: -6, elev: 6, push: 0.06 }), act: (S, u, f) => { drawerOpen(0);
          S.actor("fisher", { x: 0.8, z: -2.0, expr: "neutral", look: 0.2 });
          S.pop("label", wNine + 2, 40, { x: 0.4, y: 2.7, z: -1.6, w: 1.2, h: 0.4, text: "1955", bg: GOLD, col: INK, hold: true }); } },
        // 3 · Money manager Philip Fisher buys Motorola,: close on Fisher, certificate in hand: PHILIP FISHER
        { set: "office", word: [1, "Money"], light: OFF, coc: 6, cam: CAM.fit([0.8, 1.45, -1.9], { w: 1.7, a0: 6, a1: 0, elev: 2, push: 0.08 }), act: (S, u, f) => { drawerOpen(0);
          S.actor("fisher", { x: 0.8, z: -2.0, expr: "smile", prop: "paper", look: 0 });
          S.pop("label", wPhilip - 2, 40, { x: 0.8, y: 2.2, z: -1.6, w: 1.2, h: 0.26, text: "PHILIP FISHER", bg: GOLD, col: INK, hold: true }); } },
        // 4 · then a radio maker.: whip to the factory — radios slide down the belt: MOTOROLA = RADIOS
        { set: "factory", word: [1, "then"], trans: "whip", dir: -1, light: FAC, coc: 5, cam: CAM.fit([0, 1.0, -1.2], { w: 2.6, a0: -20, a1: -10, elev: 8, push: 0.08 }), act: (S, u, f) => { belt(f);
          S.pop("label", wRadio - 4, 40, { x: 0, y: 1.75, z: -0.9, w: 1.6, h: 0.3, text: "MOTOROLA: RADIOS", bg: CREAM, col: INK, hold: true }); } },
        // 5 · Imagine you're Rookie Ray, his assistant,: whip to the office — Ray at the desk, grinning: YOU: ROOKIE RAY
        { set: "office", word: [2, "Imagine"], trans: "whip", dir: 1, light: OFF, coc: 5, cam: CAM.fit([0.4, 1.3, -1.0], { w: 2.2, a0: -10, a1: -4, elev: 4, push: 0.08 }), act: (S, u, f) => { drawerOpen(0);
          S.actor("ray", { x: 0.2, z: -0.7, expr: "grin", look: 0.1 });
          S.pop("label", wRookie - 2, 44, { x: 0.25, y: 2.2, z: -0.5, w: 1.3, h: 0.28, text: "YOU: ROOKIE RAY", bg: GOLD, col: INK, hold: true }); } },
        // 6 · with twelve sharpened pencils.: insert on the pencil cup; stars pop: x12
        { set: "office", word: [2, "with"], light: OFF, coc: 10, steady: true, cam: CAM.still([1.05, 1.35, -0.2], [1.3, 0.9, -1.45], 40), act: (S, u, f) => {
          S.pop("stars", wTwelve, 24, { x: 1.35, y: 1.15, z: -1.35, w: 0.3, h: 0.2 }); S.pop("label", wTwelve - 2, 40, { x: 1.35, y: 1.2, z: -1.2, w: 0.3, h: 0.1, text: "x12", bg: GOLD, col: INK, hold: true }); } },
        // 7 · But Fisher grabs his hat and goes: Fisher in his hat strides past, Ray gapes: "Back later!"
        { set: "office", word: [3, "But"], trans: "whip", dir: -1, light: OFF, coc: 4, cam: CAM.fit([-0.6, 1.3, -1.0], { w: 3.0, a0: 14, a1: 6, elev: 4, push: 0.06 }), act: (S, u, f) => { drawerOpen(0);
          const k = E.prog(f, S.a, wChat); S.actor("fisherhat", { x: -0.2 - 1.8 * k, z: -1.0, mode: "stroll", phase: f * 0.05, expr: "grin", look: -0.4 });
          S.actor("ray", { x: 0.3, z: -0.4, expr: "shock", prop: "shrug", look: -0.4 }); S.pop("label", wHat - 2, 30, { x: -0.6, y: 2.1, z: -0.8, w: 0.8, h: 0.26, text: "HAT ON", bg: CREAM, col: INK, hold: true }); } },
        // 8 · to chat with rivals,: dissolve to the diner — Fisher at the counter with a rival in a cap: RIVAL
        { set: "diner", word: [3, "chat"], lead: 4, trans: "dissolve", light: DIN, coc: 4, cam: CAM.fit([-0.2, 1.4, -1.0], { w: 2.4, a0: -12, a1: -4, elev: 4, push: 0.06 }), act: (S, u, f) => {
          S.actor("fisher", { x: -0.7, z: -1.0, expr: "smile", look: 0.5 }); S.actor("rival", { x: 0.35, z: -0.9, expr: "grin", look: -0.5 });
          S.pop("label", wRivals - 2, 30, { x: 0.35, y: 2.2, z: -0.7, w: 0.8, h: 0.26, text: "RIVAL", bg: RED, col: CREAM, hold: true }); } },
        // 9 · suppliers and customers.: the counter — a supplier in a hardhat and a customer chatting: SUPPLIER / CUSTOMER
        { set: "diner", word: [3, "suppliers"], light: DIN, coc: 4, cam: CAM.fit([0.6, 1.4, -1.0], { w: 2.5, a0: 10, a1: 4, elev: 4, push: 0.06 }), act: (S, u, f) => {
          S.actor("supplier", { x: 0.05, z: -1.0, expr: "laugh", prop: "point", look: 0.4 }); S.actor("customer", { x: 1.15, z: -0.9, expr: "smile", look: -0.4 });
          S.pop("label", wSupp, 40, { x: 0.05, y: 2.25, z: -0.7, w: 0.95, h: 0.24, text: "SUPPLIER", bg: GOLD, col: INK, hold: true });
          S.pop("label", wCust - 2, 30, { x: 1.15, y: 2.05, z: -0.6, w: 0.95, h: 0.24, text: "CUSTOMER", bg: TEAL, col: INK, hold: true }); } },
        // 10 · He calls it scuttlebutt.: close on Fisher listening, chin in hand: SCUTTLEBUTT
        { set: "diner", word: [4, "He"], trans: "whip", dir: 1, light: DIN, coc: 6, cam: CAM.fit([-0.6, 1.5, -1.0], { w: 1.6, a0: -6, a1: 0, elev: 2, push: 0.1 }), act: (S, u, f) => {
          S.actor("fisher", { x: -0.6, z: -1.0, expr: "grin", prop: "chin", look: 0.3 });
          S.pop("label", wScut - 2, 30, { x: -0.6, y: 2.12, z: -0.7, w: 1.25, h: 0.26, text: "SCUTTLEBUTT", bg: GOLD, col: INK, hold: true }); } },
        // 11 · Why trust gossip over balance sheets?: whip back to the office — Ray with the sheets, a big question mark
        { set: "office", word: [5, "Why"], trans: "whip", dir: -1, light: OFF, coc: 4, cam: CAM.fit([0.3, 1.35, -0.9], { w: 2.0, a0: 8, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => { drawerOpen(0);
          S.actor("ray", { x: 0.3, z: -0.6, expr: "nervous", prop: "paper", look: 0 }); S.pop("question", wGossip - 2, 34, { x: 0.8, y: 1.95, z: -0.5, w: 0.3, h: 0.45 });
          S.pop("label", wBal - 2, 30, { x: 0.25, y: 2.2, z: -0.4, w: 1.2, h: 0.26, text: "GOSSIP?!", bg: CREAM, col: INK, hold: true }); } },
        // 12 · You see, a scuttlebutt was a ship's water barrel: push through the certificate seal to a ship's deck at night: the barrel
        { set: "ship", word: [6, "You"], trans: "zoom", light: NIGHT, coc: 2, cam: CAM.fit([0, 1.1, -1.1], { w: 3.2, a0: -16, a1: -6, elev: 8, push: 0.06 }), act: (S, u, f) => {
          S.pop("label", wBarrel - 4, 44, { x: 0, y: 2.3, z: -0.8, w: 1.8, h: 0.34, text: "SCUTTLEBUTT", bg: GOLD, col: INK, hold: true });
          S.pop("glow", wBarrel - 2, 30, { x: 0, y: 0.9, z: -0.9, w: 1.4, h: 1.4 }); } },
        // 13 · where sailors gossiped.: two sailors at the barrel, one whispers: "Heard the news?"
        { set: "ship", word: [6, "where"], light: NIGHT, coc: 4, cam: CAM.fit([0, 1.3, -1.0], { w: 2.8, a0: 12, a1: 6, elev: 4, push: 0.06 }), act: (S, u, f) => {
          S.actor("sailor1", { x: -0.85, z: -0.8, expr: "grin", prop: "point", look: 0.5 }); S.actor("sailor2", { x: 0.85, z: -0.8, expr: "shock", look: -0.5 });
          S.say("Heard the news?", wSailors - 4, 34, { x: -0.5, y: 2.3, z: -0.6, w: 1.0, h: 0.34, tail: "left" }); } },
        // 14 · Want the truth about a restaurant?: whip to a brick alley at dawn — Ray outside the RESTAURANT, shrugging
        { set: "alley", word: [7, "Want"], trans: "whip", dir: 1, light: DAWN, coc: 3, cam: CAM.fit([-0.4, 1.4, -1.6], { w: 3.0, a0: -18, a1: -10, elev: 4, push: 0.06 }), act: (S, u, f) => {
          S.actor("ray", { x: -0.6, z: -1.4, expr: "nervous", prop: "shrug", look: 0.3 }); S.pop("question", wRest - 2, 30, { x: -0.1, y: 2.0, z: -1.3, w: 0.3, h: 0.45 }); } },
        // 15 · Ask the man who sells it fish.: the fishmonger by his crates leans in: "They buy the best."
        { set: "alley", word: [7, "Ask"], light: DAWN, coc: 4, cam: CAM.fit([0.6, 1.3, -1.6], { w: 2.6, a0: 12, a1: 6, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("fishman", { x: 0.2, z: -1.4, expr: "grin", prop: "point", look: -0.2 });
          S.say("They buy the best!", wFish - 8, 34, { x: 0.6, y: 2.3, z: -1.2, w: 1.1, h: 0.34, tail: "left" }); } },
        // 16 · Rivals know who they fear.: smash to the diner — the rival sweats: WHO THEY FEAR
        { set: "diner", word: [8, "Rivals"], trans: "smash", light: DIN, coc: 5, cam: CAM.fit([0.35, 1.45, -0.9], { w: 1.7, a0: 8, a1: 2, elev: 2, push: 0.08 }), act: (S, u, f) => {
          S.actor("rival", { x: 0.35, z: -0.9, expr: "nervous", look: -0.3 }); S.pop("sweat", wFear - 6, 26, { x: 0.6, y: 1.75, z: -0.7, w: 0.2, h: 0.2 });
          S.pop("label", wFear - 4, 26, { x: 0.35, y: 2.15, z: -0.6, w: 1.2, h: 0.24, text: "WHO THEY FEAR", bg: RED, col: CREAM, hold: true }); } },
        // 17 · Suppliers know who pays.: the supplier taps a coin stack on the counter: WHO PAYS
        { set: "diner", word: [8, "Suppliers"], trans: "whip", dir: 1, light: DIN, coc: 5, cam: CAM.fit([0.1, 1.4, -1.0], { w: 1.9, a0: -8, a1: -2, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.actor("supplier", { x: 0.05, z: -1.0, expr: "grin", prop: "hold", look: 0.2 });
          for (let i = 0; i < 4; i++) S.pop("coin", wPays - 10 + i * 4, 20, { x: -0.3 + i * 0.22, y: 1.9, z: -0.8, w: 0.18, h: 0.18, sfx: i ? false : undefined });
          S.pop("label", wPays - 4, 28, { x: 0.05, y: 2.2, z: -0.7, w: 1.0, h: 0.24, text: "WHO PAYS", bg: GREEN, col: INK, hold: true }); } },
        // 18 · So Fisher holds.: dissolve to the office — Fisher holds the certificate to his chest: HOLD
        { set: "office", word: [9, "So"], trans: "dissolve", light: OFF, coc: 5, cam: CAM.fit([0.8, 1.4, -1.8], { w: 2.0, a0: -6, a1: 0, elev: 4, push: 0.08 }), act: (S, u, f) => { drawerOpen(0);
          S.actor("fisher", { x: 0.8, z: -2.0, expr: "smile_closed", prop: "paper", look: 0 });
          S.pop("label", wHolds - 4, 26, { x: 0.8, y: 2.25, z: -1.6, w: 0.7, h: 0.26, text: "HOLD", bg: GREEN, col: INK, hold: true }); } },
        // 19 · Nineteen seventy-three: Motorola shows the first handheld cellphone.: whip to a 1973 New York sidewalk — the giant brick phone rings
        { set: "ny", word: [9, "Nineteen"], trans: "whip", dir: -1, light: NY, coc: 3, cam: CAM.fit([0, 1.7, -2.2], { w: 2.8, a0: -14, a1: -6, elev: 6, push: 0.06 }), act: (S, u, f) => {
          const ring = f > wCell - 10 ? Math.sin(f * 2.2) * 0.06 : 0; H.phone.rotation.z = ring;
          S.pop("label", wNine9 + 2, 40, { x: -0.5, y: 2.7, z: -2.0, w: 0.9, h: 0.32, text: "1973", bg: GOLD, col: INK, hold: true });
          S.pop("label", W(9, "first") - 2, 40, { x: 0, y: 0.75, z: -1.5, w: 1.5, h: 0.24, text: "FIRST HANDHELD CELLPHONE", bg: CREAM, col: INK, hold: true });
          S.pop("word", wCell - 6, 26, { x: 0.65, y: 2.35, z: -2.0, w: 0.8, h: 0.3, text: "RING!", col: GOLD }); } },
        // 20 · He keeps the shares until he dies at ninety-six.: dissolve to the office by lamplight — the certificate still framed: HELD TO 2004
        { set: "office", word: [10, "He"], trans: "dissolve", light: LAMP, coc: 4, cam: CAM.fit([-1.5, 1.9, -2.5], { w: 1.9, a0: -6, a1: 0, elev: 2, push: 0.06 }), act: (S, u, f) => { drawerOpen(0);
          S.pop("glow", wKeeps + 4, 40, { x: -1.5, y: 1.95, z: -2.5, w: 1.6, h: 1.2 });
          S.pop("label", W(10, "until") - 2, 40, { x: -1.5, y: 2.65, z: -2.4, w: 1.3, h: 0.28, text: "HELD TO 2004", bg: GOLD, col: INK, hold: true }); } },
        // 21 · His nineteen fifty-eight book: insert on the blue book on the desk: 1958
        { set: "office", word: [11, "His"], light: OFF, coc: 10, steady: true, cam: CAM.still([0.45, 1.45, -0.75], [0.55, 0.8, -1.3], 40), act: (S, u, f) => { drawerOpen(0);
          S.pop("glow", wBook - 4, 30, { x: 0.55, y: 0.85, z: -1.25, w: 0.6, h: 0.6 }); } },
        // 22 · said when to sell a great company.: Ray eyes the red SELL drawer, hand out
        { set: "office", word: [11, "said"], trans: "whip", dir: 1, light: OFF, coc: 5, cam: CAM.fit([0.2, 0.95, -0.8], { w: 1.9, a0: -14, a1: -8, elev: 6, push: 0.08 }), act: (S, u, f) => { drawerOpen(0);
          S.actor("ray", { x: -0.25, z: -0.55, expr: "grin", prop: "point", look: 0.4 });
          S.pop("arrow", wSell11 - 2, 28, { x: 0.17, y: 0.85, z: -0.85, w: 0.2, h: 0.32, dir: "down" }); } },
        // 23 · If the job was done right when you bought it,: Fisher behind the desk, calm, eyes closed in a smile
        { set: "office", word: [12, "If"], light: OFF, coc: 5, cam: CAM.fit([0.8, 1.4, -1.9], { w: 1.8, a0: 8, a1: 2, elev: 2, push: 0.06 }), act: (S, u, f) => { drawerOpen(0);
          S.actor("fisher", { x: 0.8, z: -2.0, expr: "smile_closed", look: 0 }); S.pop("label", W(12, "right") - 2, 30, { x: 0.8, y: 2.2, z: -1.6, w: 1.1, h: 0.26, text: "DONE RIGHT", bg: GREEN, col: INK, hold: true }); } },
        // 24 · the time to sell is almost: Ray tugs the SELL drawer open
        { set: "office", word: [12, "the", 1], light: OFF, coc: 5, cam: CAM.fit([0.1, 0.9, -0.8], { w: 1.8, a0: 16, a1: 10, elev: 6, push: 0.08 }), act: (S, u, f) => {
          drawerOpen(E.ss(E.prog(f, wTime, wAlmost + 4))); S.actor("ray", { x: -0.3, z: -0.5, expr: "grin", prop: "hold", look: 0.4 }); } },
        // 25 · never.: smash — the drawer slams shut: NEVER!
        { set: "office", word: [12, "never."], lead: 3, trans: "smash", light: OFF, coc: 3, cam: CAM.fit([0.2, 1.0, -0.8], { w: 2.2, a0: 4, a1: 0, elev: 4, push: 0.04 }), act: (S, u, f) => {
          drawerOpen(1 - E.ss(E.prog(f, wNever - 2, wNever + 3))); S.actor("ray", { x: -0.35, z: -0.5, expr: f > wNever + 2 ? "dazed" : "shock", look: 0.3 });
          S.kick(wNever + 3, 0.22); S.pop("impact", wNever + 3, 32, { x: 0.25, y: 1.55, z: -0.6, w: 1.4, h: 0.7, text: "NEVER!", sfx: "kick" }); } },
        // 26 · Would you hold one stock for fifty years? Yes or no.: calm end shot — Ray faces camera and points up at the card
        { set: "office", word: [13, "Would"], light: OFF, steady: true, cam: CAM.fit([0.1, 0.95, -0.8], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => { drawerOpen(0);
          S.actor("ray", { x: 0.1, z: -0.6, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
