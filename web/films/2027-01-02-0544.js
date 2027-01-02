// "The Busier It Got" — Pets.com, 2000 (negative gross margin: the more it sold, the more it lost).
// SEC 10-K/A (IPET Holdings, FY2000): IPO commenced 11 Feb 2000, 7.5M shares at $11; 1999 (17 Feb-31 Dec) net sales
// $5.787M, cost of sales $13.412M; 2000 (to 4 Nov) net sales $28.648M, cost $36.741M; net loss $61.8M -> $94.5M.
// 10-K FY2000: high $14 (Q1 2000). CNN 7 Nov 2000: wind-down, shares 19 cents; CBS: closed at 22 cents. Super Bowl ad
// (CNN Feb 2000, Wikipedia). Second sources: whatjobs.com article, Wikipedia.
// Invented for illustration: "you" (Penny), Barkley the warehouse boss, Lulu and her lemonade stand, every customer, every
// set. No real person depicted; no logos or mascots (the company's sock puppet is NOT shown).
// Worlds: a sunny dot-com street of 2000 with a stock billboard and an orange delivery van; a night football stadium with a
// giant screen; a pet-food warehouse (conveyor, 40 LB bags, charts); a suburban lemonade stand; metaphor: a shop on the
// edge of a growing pit, where every customer arrives with a shovel.
export default (K, T) => {
  const { CAM, E } = K;
  const W = (i, w, n) => T.word(i, w, n ?? 0);
  const H = {}, PI = Math.PI;
  const INK = "#1d1a2a", CREAM = "#fbf3dc", GOLD = "#f2c14e", RED = "#d8362c", GREEN = "#2fae5e", NAVY = "#14213a", ORANGE = "#e8762c", TEAL = "#2f8a8a";

  const tex = (B, cv) => { const t = new B.THREE.CanvasTexture(cv); t.colorSpace = B.THREE.SRGBColorSpace; return t; };
  const fit = (B, text, bg, fg, w, h, sub) => { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext("2d"), H0 = cv.height; c.fillStyle = bg; c.fillRect(0, 0, 1024, H0);
    let z = H0 * (sub ? 0.36 : 0.56); const F = () => (c.font = `bold ${Math.round(z)}px Georgia, serif`); F(); const m = c.measureText(text).width; if (m > 930) { z *= 930 / m; F(); }
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fg; c.fillText(text, 512, H0 * (sub ? 0.38 : 0.54));
    if (sub) { let z2 = H0 * 0.22; c.font = `bold ${Math.round(z2)}px Georgia, serif`; const m2 = c.measureText(sub).width; if (m2 > 900) { z2 *= 900 / m2; c.font = `bold ${Math.round(z2)}px Georgia, serif`; } c.fillText(sub, 512, H0 * 0.74); }
    return tex(B, cv); };
  const glow = (B, col) => new B.THREE.MeshBasicMaterial({ color: col });
  const hide = (o) => { o.visible = false; o.userData.base.v = false; return o; };
  // a cardboard parcel
  const parcel = (B, x, y, z, s, inG) => { const g = B.dyn(B.grp(x, y, z, 0, s, inG)); B.box(0.5, 0.36, 0.4, "#c8965a", 0, 0, 0, { in: g }); B.box(0.08, 0.37, 0.41, "#e8d8a8", 0, 0, 0, { in: g }); return g; };
  // a giant pet-food bag
  const bag = (B, x, z, col, ry) => { const g = B.dyn(B.grp(x, 0, z, ry ?? 0, 1)); B.box(0.7, 1.0, 0.36, col, 0, 0, 0, { in: g }); B.box(0.72, 0.08, 0.2, col, 0, 1.0, 0, { in: g });
    B.plate(0.56, 0.5, fit(B, "DOG FOOD", CREAM, INK, 0.56, 0.5, "40 LB"), 0, 0.5, 0.19, { in: g, d: 0.01 }); return g; };

  return {
    cast: {
      you: { jacket: ORANGE, pants: "#2a3a5a", boots: "#2a1a14", hat: "hair", hair: "#6a3a1e", skin: "#f0c8a0", dress: TEAL, buttons: GOLD },
      bark: { jacket: "#3a5a8a", pants: "#2a2a30", boots: "#1a1a1e", hat: "cap", cap: RED, skin: "#e8b890", moustache: "#5a3a24", build: "stout" },
      lulu: { jacket: "#f2d04e", pants: "#3a6ab5", boots: "#c0353a", hat: "hair", hair: "#3a2414", skin: "#c99067", dress: "#f2d04e", build: "kid" },
      k1: { jacket: "#2fae5e", pants: "#2a2a40", boots: "#1a1a1e", hat: "cap", cap: "#2f5fb5", skin: "#f5d0b0", build: "kid" },
      k2: { jacket: "#c0353a", pants: "#2a2a40", boots: "#1a1a1e", hat: "beanie", cap: "#6a3ac8", pom: GOLD, skin: "#a8744c", build: "kid" },
      k3: { jacket: "#6a3ac8", pants: "#3a3a48", boots: "#1a1a1e", hat: "hair", hair: "#e0b060", skin: "#f0c8a0", build: "kid" },
      a1: { jacket: "#8a5a3a", pants: "#2a2a30", boots: "#1a1a1e", hat: "bowler", skin: "#c99067" },
      a2: { jacket: "#4a7a4a", pants: "#2a2a30", boots: "#1a1a1e", hat: "hair", hair: "#221812", skin: "#f0c0a0" },
    },
    sets: {
      // sunny dot-com street of 2000: glass towers, a teal storefront "ONLINE PET SHOP", a stock billboard, an orange van
      street: (B) => {
        B.set.stage({ floor: "asphalt", back: "#8ac4e8", r: 16 });
        B.facade({ style: "modern", w: 6, x: -6.2, z: -6.5, col: "#5f8fb8", floors: 9 }); B.facade({ style: "modern", w: 6, x: 6.4, z: -6.8, col: "#6a7aa8", floors: 12 });
        B.box(5.0, 3.6, 2.0, "plaster:#e8e0d0", 0, 0, -5.4); B.box(5.2, 0.3, 2.2, "#d8ccb0", 0, 3.6, -5.4);
        B.plate(4.2, 0.6, fit(B, "ONLINE PET SHOP", TEAL, CREAM, 4.2, 0.6), 0, 2.95, -4.38, { d: 0.03 });
        B.plate(3.6, 2.0, fit(B, "", "#9cc4e8", "#fff", 3.6, 2.0), 0, 1.3, -4.39, { d: 0.02 });
        H.shut = hide(B.dyn(B.grp(0, 0, -4.3, 0, 1))); B.box(3.8, 2.4, 0.06, "stripes:#8a8a94:#6a6a74", 0, 0, 0, { in: H.shut });
        B.plate(1.6, 0.4, fit(B, "CLOSED", RED, CREAM, 1.6, 0.4), 0, 1.2, 0.04, { in: H.shut, d: 0.01 });
        // billboard on two posts
        H.bill = B.prop.screen({ x: -3.0, y: 2.3, z: -3.4, w: 2.4, h: 1.4, bg: "#13202b", line: GREEN, ticker: "PET SHOP", t: 0.05, stand: false });
        for (const sx of [-0.9, 0.9]) B.box(0.12, 2.3, 0.12, "#3a3a44", -3.0 + sx, 0, -3.5);
        // orange delivery van
        H.van = B.dyn(B.grp(0, 0, 0, 0, 1)); const car = B.prop.car({ col: ORANGE, in: H.van }); H.wheels = car.wheels;
        B.box(2.6, 1.3, 1.66, "#f4efe2", -0.5, 0.7, 0, { in: H.van }); B.plate(2.0, 0.5, fit(B, "PET DELIVERY", "#f4efe2", ORANGE, 2.0, 0.5), -0.5, 1.35, 0.85, { in: H.van, d: 0.01 });
        H.flyBoxes = [0, 1, 2, 3].map((i) => parcel(B, 0, -5, 0, 1));
        B.prop.lampPost({ x: 3.6, z: -2.6 }); B.prop.bush({ x: -5.2, z: -2.6 }); B.prop.tree({ kind: "palm", x: 4.8, z: -4.0 });
        B.prop.bench({ x: 2.4, z: -3.2 });
      },
      // night football stadium: green stripes, stands full of crowd, a giant screen
      stadium: (B) => {
        B.set.stage({ floor: "stripes:#2f8a3a:#3a9a44", back: "#141a36", r: 16 });
        for (let r = 0; r < 4; r++) { B.box(16, 0.6, 1.0, "#3a3f52", 0, r * 0.6, -6 - r * 1.0);
          for (let i = 0; i < 22; i++) B.ball(0.18, ["#e8b890", "#c99067", "#f0c8a0", "#a8744c"][(i + r) % 4], -7.5 + i * 0.72 + (r % 2) * 0.3, r * 0.6 + 0.78, -6 - r * 1.0, { cast: false }); }
        H.jumbo = B.prop.screen({ x: 0, y: 3.2, z: -8.8, w: 4.6, h: 2.6, bg: "#0e1424", line: GOLD, ticker: "", t: 0, stand: false });
        for (const sx of [-2.0, 2.0]) B.box(0.2, 3.3, 0.2, "#3a3a44", sx, 0, -8.9);
        for (const x of [-6, 6]) { B.cyl(0.08, 0.08, 7, "#c8ccd4", x, 0, -4); B.ball(0.45, glow(B, "#fff6d8"), x, 7, -4, { cast: false }); }
        B.box(0.1, 0.1, 10, "#f4f4f4", 0, 0.01, -1);
      },
      // pet-food warehouse: conveyor of parcels, stacks of 40 LB bags, a wall chart, sales bars, a cost scale
      ware: (B) => {
        B.set.room({ style: "factory", wall: "concrete:#a8a8a0", floor: "concrete:#8a8a84", w: 12, d: 9, h: 4.2, door: false });
        B.box(8, 0.8, 0.9, "#3a3a44", 0, 0, -1.6); B.box(8, 0.06, 0.95, "stripes:#2a2a30:#4a4a54", 0, 0.8, -1.6);
        H.belt = [0, 1, 2, 3, 4, 5, 6].map((i) => parcel(B, 0, 1.0, -1.6, 1));
        H.bags = []; for (let i = 0; i < 5; i++) H.bags.push(bag(B, -4.8 + (i % 3) * 0.78, -3.6 + Math.floor(i / 3) * 0.5, ["#c0353a", "#2f5fb5", "#2fae5e"][i % 3], 0.1 * i));
        for (let i = 0; i < 3; i++) bag(B, 4.2 + i * 0.78, -3.7, ["#2f5fb5", "#c0353a", "#d08a2a"][i]);
        H.wscr = B.prop.screen({ x: 0, y: 1.9, z: -4.35, w: 3.0, h: 1.7, bg: "#13202b", line: GREEN, ticker: "SALES", t: 1, stand: false });
        H.bars = B.prop.bars3d({ x: 3.0, z: 0.4, vals: [0.2, 1.0], cols: ["#4fd18b", "#2fae5e"], bw: 0.55, gap: 0.3, h: 2.0 });
        H.barLbl = B.plate(1.6, 0.3, fit(B, "1999      2000", "#a8a8a0", INK, 1.6, 0.3), 3.0, 0.02, 0.9, { d: 0.01, rx: -PI / 2 });
        B.prop.table({ x: -2.6, z: 0.6, w: 1.6, d: 0.9 });
        H.scale = B.prop.scale({ x: -2.6, y: 0.78, z: 0.6 });
        H.cost = B.dyn(B.plate(0.6, 0.34, fit(B, "PAID", RED, CREAM, 0.6, 0.34, "$13 MILLION"), -3.38, 1.45, 0.6, { d: 0.02 }));
        H.sold = B.dyn(B.plate(0.6, 0.34, fit(B, "SOLD FOR", GREEN, CREAM, 0.6, 0.34, "UNDER $6M"), -1.82, 1.45, 0.6, { d: 0.02 }));
        B.prop.lamp({ kind: "hang", x: -2, y: 4.2, z: -0.5, intensity: 3 }); B.prop.lamp({ kind: "hang", x: 2, y: 4.2, z: -0.5, intensity: 3 });
      },
      // suburban lemonade stand: grass, picket fence, a little house, the stand with signs and a coin jar
      stand: (B) => {
        B.set.landscape({ kind: "meadow", seed: 12, count: 14, clear: 9 });
        B.facade({ style: "village", w: 6, x: 0, z: -7, col: "#f4d8a8" }); B.prop.fence({ x: -5, z: -3.5, len: 10 });
        B.prop.table({ x: 0, z: -0.8, w: 1.8, d: 0.8, col: "planks:#d8b07a" });
        B.plate(1.6, 0.5, fit(B, "LEMONADE $1", "#fbe88a", "#3a2418", 1.6, 0.5), 0, 1.05, -1.15, { d: 0.06, edge: "#5a3a24" });
        H.costSign = B.dyn(B.grp(-1.6, 0, -0.6, 0.3, 1)); B.box(0.06, 1.2, 0.06, "#5a3a24", 0, 0, 0, { in: H.costSign });
        B.plate(0.9, 0.5, fit(B, "LEMONS", CREAM, RED, 0.9, 0.5, "$2 A CUP"), 0, 1.35, 0.04, { in: H.costSign, d: 0.02, edge: "#5a3a24" });
        H.jar = B.dyn(B.grp(0.55, 0.78, -0.7, 0, 1)); B.cyl(0.14, 0.14, 0.3, "glass:#cfe8f4", 0, 0, 0, { in: H.jar }); H.jarCoins = B.dyn(B.cyl(0.12, 0.12, 0.2, GOLD, 0, 0.02, 0, { in: H.jar }));
        for (let i = 0; i < 4; i++) B.ball(0.08, "#f2e04e", -0.5 + i * 0.12, 0.86, -0.75, { cast: false });
        B.cyl(0.05, 0.05, 0.16, "#f4efe2", -0.1, 0.78, -0.6); B.prop.tree({ kind: "oak", x: 3.6, z: -2.6 });
      },
      // metaphor: a little shop on the edge of a pit that grows with every customer
      pit: (B) => {
        B.set.stage({ floor: "dirt", back: "#3a2a4a", r: 14 });
        H.hole = B.dyn(B.grp(0, 0.012, -0.4, 0, 1)); B.cyl(1.0, 1.0, 0.02, "#120c10", 0, 0, 0, { in: H.hole, seg: 40, cast: false }); B.cyl(1.08, 1.08, 0.015, "#5a3a28", 0, -0.004, 0, { in: H.hole, seg: 40, cast: false });
        H.shop = B.dyn(B.grp(0, 0, -2.0, 0, 1)); B.box(1.6, 1.3, 1.0, "plaster:#e8e0d0", 0, 0, 0, { in: H.shop }); B.box(1.7, 0.08, 0.7, "stripes:#2f8a8a:#f4efe2", 0, 1.25, 0.55, { in: H.shop });
        B.plate(1.2, 0.3, fit(B, "PET SHOP", TEAL, CREAM, 1.2, 0.3), 0, 1.5, 0.51, { in: H.shop, d: 0.02 }); B.plate(0.9, 0.6, fit(B, "", "#9cc4e8", "#fff", 0.9, 0.6), 0, 0.55, 0.51, { in: H.shop, d: 0.01 });
        H.dirt = [0, 1, 2, 3, 4].map((i) => B.dyn(B.ball(0.35 + 0.1 * (i % 2), "#6a4a30", -2.6 + i * 1.3, 0, -1.2 - (i % 2) * 1.6, { sy: 0.5 })));
        H.beam = B.lamp(0, 3.4, 1.5, "#ffe8b8", 3, 10);
      },
    },
    shots: (() => {
      const DAY = K.light("golden", { hemi: 2.0 }), NIGHT = K.light("night", { hemi: 1.9 }), STAD = K.light("neon", { hemi: 1.8 });
      const WARE = K.light("office", { hemi: 2.0 }), WARED = K.light("danger", { hemi: 1.9 }), SUN = K.light("golden", { hemi: 2.1 }), PIT = K.light("dream", { hemi: 1.7 }), DUSK = K.light("sunset", { hemi: 1.9 });
      const titled = (S, c, text) => { const dl = Math.hypot(...c.t.map((v, i) => v - c.p[i])), q = 1 / dl; S.pop("label", 0, 64, { x: c.p[0] + (c.t[0] - c.p[0]) * q, y: c.p[1] + (c.t[1] - c.p[1]) * q + 0.285, z: c.p[2] + (c.t[2] - c.p[2]) * q, w: 0.45, h: 0.1, text, bg: GOLD, col: INK, hold: true }); };
      const bill = (k, down) => H.bill.draw({ ticker: "PET SHOP", curve: down ? (x) => 0.75 - 0.72 * Math.pow(x, 0.6) : (x) => 0.2 + 0.6 * x - 0.15 * x * x, t: k, down });
      const belt = (f, spd) => H.belt.forEach((b, i) => { const x = ((i * 1.2 + f * spd) % 8.4) - 4.2; b.position.set(x, 1.0, -1.6); b.rotation.y = 0.2 * i; });
      const van = (x, f) => { H.van.position.set(x, 0, 0.6); H.wheels.forEach((w) => (w.rotation.y = f * 0.6)); };

      const wMoney = W(0, "money"), wLost = W(0, "lost.");
      const wFeb = W(1, "February"), wPublic = W(1, "public"), wEleven = W(1, "eleven"), wShare1 = W(1, "share.");
      const wImag = W(2, "Imagine"), wSuper = W(2, "Super"), wPrice = W(2, "price"), w14 = W(2, "fourteen.");
      const wSales = W(3, "Sales"), wFive = W(3, "five"), wOver = W(3, "over.");
      const wWare = W(4, "warehouse"), wBeagle = W(4, "beagle"), wSaus = W(4, "sausage.");
      const wLoss = W(5, "losses"), wBig = W(5, "bigger,"), wSmall = W(5, "smaller.");
      const wHow = W(6, "How"), wBusy = W(6, "busier"), wGets = W(6, "gets?");
      const wYou7 = W(7, "You"), wLemon7 = W(7, "Lemons"), wTwo7 = W(7, "two"), wShe7 = W(7, "She"), wOne7 = W(7, "one.");
      const wTen = W(8, "Ten"), wDown1 = W(8, "down"), wHund = W(8, "hundred,"), wHund2 = W(8, "hundred.");
      const wIn9 = W(9, "In"), wPaid = W(9, "paid"), wThirt = W(9, "thirteen"), wSold9 = W(9, "sold"), wSix = W(9, "six.");
      const wNine = W(10, "Nine"), wShut = W(10, "shut"), wYour10 = W(10, "Your"), wUnder = W(10, "Under"), wQuart = W(10, "quarter.");
      const wMore11 = W(11, "More"), wSave = W(11, "save");
      const wEach = W(12, "Each"), wDug = W(12, "dug"), wDeep = W(12, "deeper.");

      // frame 0: the delivery van roars toward the camera, parcels bouncing off its roof
      const hookCam = (f) => { const k = E.ss(E.prog(f, 0, 46)); return { p: [4.2 - 1.0 * k, 1.9, 11.5 - 2.4 * k], t: [0.0, 1.2, 0.6], fov: 42 }; };

      return [
        // 0 · The more this company sold,: the van rushes in, parcels fly; hook title
        { set: "street", f: 0, light: DAY, steady: true, coc: 0, cam: (u, lf, f) => hookCam(f), act: (S, u, f) => {
          van(E.lerp(-8, -0.8, E.easeOut(E.prog(f, 0, 40))), f); bill(0.5, false);
          H.flyBoxes.forEach((b, i) => { const t = Math.max(0, f - 8 - i * 7) / 30; b.position.set(E.lerp(-7.8, -0.6, E.easeOut(E.prog(f, 0, 40))) - 0.8 - i * 0.3 + t * 0.6, 1.5 + 2.2 * t - 3.4 * t * t + 0.35, 0.6 + i * 0.12); b.rotation.set(t * 3, t * 2 + i, 0); if (b.position.y < 0.2) b.position.y = 0.2; });
          titled(S, hookCam(f), "MORE SALES, MORE LOSSES");
          S.actor("you", { x: 1.5, z: 2.8, expr: f > 30 ? "grin" : "smile", prop: "wave", wave: f * 0.2, look: -0.4 });
          S.pop("speed", 6, 30, { x: -1.5, y: 1.1, z: 0.7, w: 1.2, h: 0.6, sfx: "whoosh" }); } },
        // 1 · the more money it lost.: smash to the warehouse — money pours out of a torn money bag? coins fly out of the screen chart falling
        { set: "ware", word: [0, "money"], lead: 4, trans: "smash", light: WARED, coc: 4, cam: CAM.fit([0, 1.9, -4.0], { w: 3.6, a0: -6, a1: 2, elev: 2, push: 0.08 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wLost + 14); H.wscr.draw({ ticker: "PROFIT", curve: (x) => 0.8 - 0.75 * x, t: 0.2 + 0.8 * k, down: true }); belt(f, 0.06);
          S.pop("impact", wLost, 28, { x: 0, y: 3.2, z: -3.9, w: 1.2, h: 0.42, text: "LOST!" });
          for (let i = 0; i < 5; i++) S.pop("dollar", wMoney + 2 + i * 4, 24, { x: -1.0 + i * 0.5, y: 2.2, z: -3.8, w: 0.22, h: 0.22, rise: -0.8, spin: 1, sfx: i ? false : undefined }); } },
        // 2 · February two thousand. An online pet shop: whip to the street — wide, the storefront and the billboard
        { set: "street", word: [1, "February"], trans: "whip", dir: 1, light: DAY, coc: 4, cam: CAM.fit([-0.8, 1.9, -3.8], { w: 6.6, a0: 8, a1: 2, elev: 6, push: 0.04 }), act: (S, u, f) => {
          van(4.8, 0); bill(0.08, false);
          S.pop("label", wFeb + 2, 56, { x: 0, y: 3.9, z: -4.2, w: 1.6, h: 0.36, text: "FEBRUARY 2000", bg: NAVY, col: GOLD, hold: true });
          S.actor("a1", { x: 1.6, z: -2.6, expr: "smile", mode: "stroll", phase: f * 0.08, look: -0.3 }); } },
        // 3 · goes public at eleven dollars a share.: insert — the billboard lights up $11
        { set: "street", word: [1, "public"], lead: 3, light: DAY, coc: 10, cam: CAM.fit([-3.0, 3.0, -3.4], { w: 2.8, a0: 10, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => {
          van(9, 0); bill(0.1 + 0.15 * E.prog(f, wEleven, wShare1), false);
          S.pop("label", wEleven - 2, 60, { x: -3.0, y: 4.1, z: -3.3, w: 1.4, h: 0.4, text: "$11 A SHARE", bg: GOLD, col: INK, hold: true });
          S.pop("sparks", wPublic, 24, { x: -3.0, y: 3.0, z: -3.2, w: 1.2, h: 0.6 }); } },
        // 4 · Imagine you bought in.: Penny on the pavement, beaming, a share slip in hand
        { set: "street", word: [2, "Imagine"], trans: "dissolve", light: DAY, coc: 5, cam: CAM.fit([0.6, 1.35, 0.4], { w: 2.2, a0: -10, a1: -4, elev: 4, push: 0.06 }), act: (S, u, f) => {
          van(5.5, 0); bill(0.3, false);
          S.actor("you", { x: 0.6, z: 0.4, expr: "grin", prop: "paper", look: 0.1 });
          S.pop("label", wImag + 6, 40, { x: 0.6, y: 2.2, z: 0.5, w: 0.7, h: 0.24, text: "YOU", bg: GOLD, col: INK, hold: true }); } },
        // 5 · Super Bowl ads,: whip to the stadium — the giant screen flashes the pet shop ad, the crowd cheers
        { set: "stadium", word: [2, "Super"], trans: "whip", dir: -1, light: STAD, coc: 4, cam: CAM.fit([0, 3.0, -6.5], { w: 6.4, a0: -6, a1: 4, elev: 8, push: 0.05 }), act: (S, u, f) => {
          H.jumbo.draw({ ticker: "", label: "PET SHOP AD", curve: (x) => 0.5 + 0.3 * Math.sin(x * 12 + f * 0.3), ck: Math.floor(f / 3), t: 1, bg: (Math.floor(f / 6) % 2) ? "#2f8a8a" : "#e8762c", line: CREAM });
          S.pop("confetti", wSuper + 4, 36, { x: 0, y: 3.5, z: -6.5, w: 4, h: 2 }); S.pop("label", wSuper + 2, 40, { x: 0, y: 5.0, z: -8.0, w: 2.2, h: 0.5, text: "SUPER BOWL AD", bg: GOLD, col: INK, hold: true }); } },
        // 6 · and the price hits fourteen.: whip to the billboard — the line climbs to $14, Penny cheers below
        { set: "street", word: [2, "the"], lead: 2, trans: "whip", dir: 1, light: DAY, coc: 5, cam: CAM.fit([-2.4, 2.4, -2.6], { w: 3.4, a0: 14, a1: 8, elev: 2, push: 0.07 }), act: (S, u, f) => {
          const k = E.easeOut(E.prog(f, wPrice, w14 + 6)); bill(0.3 + 0.7 * k, false);
          van(9, 0); S.actor("you", { x: -1.6, z: -1.4, expr: f > w14 ? "laugh" : "grin", prop: "fists", look: -0.4 });
          S.kick(w14 + 2, 0.1); S.pop("impact", w14, 32, { x: -3.0, y: 3.8, z: -3.2, w: 1.0, h: 0.42, text: "$14!" }); } },
        // 7 · Sales grow almost five times over.: whip to the warehouse — the 2000 sales bar shoots up
        { set: "ware", word: [3, "Sales"], trans: "whip", dir: -1, light: WARE, coc: 4, cam: CAM.fit([2.4, 1.2, 0.2], { w: 3.2, a0: -14, a1: -6, elev: 8, push: 0.06 }), act: (S, u, f) => {
          belt(f, 0.08); const k = E.easeOut(E.prog(f, wFive - 4, wOver + 4)); H.bars.grow([1, Math.max(0.2, k)]);
          S.actor("bark", { x: 1.6, z: 0.9, expr: f > wFive ? "laugh" : "grin", prop: "point", look: 0.5 });
          S.pop("label", wFive, 40, { x: 3.3, y: 2.6, z: 0.4, w: 1.0, h: 0.3, text: "SALES ×5", bg: GREEN, col: CREAM, hold: true }); } },
        // 8 · The warehouse ships boxes: wide — parcels race along the conveyor, Barkley labelled
        { set: "ware", word: [4, "The"], trans: "dissolve", light: WARE, coc: 4, cam: CAM.fit([0, 1.3, -1.6], { w: 5.6, a0: 8, a1: 2, elev: 10, push: 0.05 }), act: (S, u, f) => {
          belt(f, 0.14); S.actor("bark", { x: -1.8, z: -0.6, expr: "grin", prop: "hold", look: 0.3 });
          S.pop("label", wWare - 2, 40, { x: -1.8, y: 2.3, z: -0.5, w: 1.3, h: 0.26, text: "BARKLEY, THE BOSS", bg: NAVY, col: GOLD, hold: true }); } },
        // 9 · faster than a beagle chases a sausage.: Barkley sprints after a flying parcel — speech bubble
        { set: "ware", word: [4, "faster"], lead: 2, light: WARE, coc: 5, cam: CAM.fit([0.4, 1.3, -0.4], { w: 3.0, a0: -6, a1: 6, elev: 4, push: 0.07 }), act: (S, u, f) => {
          belt(f, 0.24); const k = E.prog(f, S.a, wSaus + 10);
          S.actor("bark", { x: E.lerp(-1.4, 1.6, k), z: -0.5, side: true, mode: "march", phase: f * 0.2, expr: "laugh" });
          S.pop("speed", S.a + 2, 40, { x: E.lerp(-1.4, 1.6, k) - 0.6, y: 1.0, z: -0.4, w: 0.9, h: 0.5 });
          S.say("Faster! Faster!", wBeagle - 8, 36, { x: 0.3, y: 2.2, z: -0.3, w: 1.2, h: 0.34 }); } },
        // 10 · But the losses get bigger, not smaller.: smash — the wall chart flips red and dives, Barkley's face drops
        { set: "ware", word: [5, "But"], trans: "smash", light: WARED, coc: 5, cam: CAM.fit([0, 1.7, -3.2], { w: 3.6, a0: 6, a1: 0, elev: 2, push: 0.07 }), act: (S, u, f) => {
          belt(f, 0.1); const k = E.prog(f, S.a, wSmall + 8); H.wscr.draw({ ticker: "LOSSES", curve: (x) => 0.2 + 0.7 * x, t: 0.2 + 0.8 * k, down: true, line: RED });
          S.actor("bark", { x: 0.8, z: -0.7, expr: f > wBig ? "shock" : "nervous", prop: "shrug", look: -0.4 });
          S.pop("arrow", wBig - 2, 30, { x: -1.9, y: 2.8, z: -3.8, w: 0.5, h: 0.5, dir: "up" }); S.pop("label", wLoss - 2, 44, { x: 0, y: 3.2, z: -3.7, w: 1.3, h: 0.32, text: "LOSSES ↑", bg: RED, col: CREAM, hold: true }); } },
        // 11 · How can a shop lose more the busier it gets?: dusk street — Penny, chin in hand, the van idles
        { set: "street", word: [6, "How"], trans: "dissolve", light: DUSK, coc: 6, cam: CAM.fit([0.2, 1.45, 0.6], { w: 1.8, a0: -4, a1: 2, elev: 3, push: 0.1 }), act: (S, u, f) => {
          van(9, 0); bill(0.6, true); S.actor("you", { x: 0.2, z: 0.6, expr: "nervous", prop: "chin", look: 0 });
          S.pop("question", wBusy - 6, 30, { x: 0.65, y: 2.1, z: 0.7, w: 0.3, h: 0.45 }); } },
        // 12 · You see, picture a lemonade stand.: whip to the sunny lemonade stand — Lulu waves
        { set: "stand", word: [7, "You"], trans: "whip", dir: 1, light: SUN, coc: 4, cam: CAM.fit([0.2, 1.0, -0.6], { w: 4.2, a0: 10, a1: 4, elev: 8, push: 0.05 }), act: (S, u, f) => {
          S.actor("lulu", { x: 1.2, z: -0.5, expr: "grin", prop: "wave", wave: f * 0.2, look: 0 });
          S.pop("label", wYou7 + 10, 44, { x: 1.2, y: 1.65, z: -0.4, w: 0.8, h: 0.26, text: "LULU", bg: GOLD, col: INK, hold: true }); } },
        // 13 · Lemons cost two dollars a cup.: insert on the cost sign
        { set: "stand", word: [7, "Lemons"], lead: 3, light: SUN, coc: 10, cam: CAM.fit([-1.6, 1.3, -0.5], { w: 1.4, a0: -6, a1: 2, elev: 4, push: 0.08 }), act: (S, u, f) => {
          S.pop("impact", wTwo7, 28, { x: -1.5, y: 1.95, z: -0.4, w: 0.8, h: 0.3, text: "COST $2" }); } },
        // 14 · She charges one.: Lulu taps her LEMONADE $1 sign, proud
        { set: "stand", word: [7, "She"], lead: 2, light: SUN, coc: 5, cam: CAM.fit([0.3, 1.0, -0.7], { w: 3.5, a0: -6, a1: 0, elev: 5, push: 0.07 }), act: (S, u, f) => {
          S.actor("lulu", { x: 1.2, z: -0.5, expr: "smile", prop: "point", look: -0.5 });
          S.pop("label", wOne7 - 2, 30, { x: 0, y: 1.75, z: -1.0, w: 0.9, h: 0.26, text: "PRICE $1", bg: GREEN, col: CREAM, hold: true }); } },
        // 15 · Ten customers, she's down ten dollars.: a line of kids; coins leave the jar
        { set: "stand", word: [8, "Ten"], trans: "cut", light: SUN, coc: 4, cam: CAM.fit([1.5, 0.9, -0.3], { w: 4.0, a0: -14, a1: -8, elev: 6, push: 0.05 }), act: (S, u, f) => {
          const k = E.prog(f, wDown1, wDown1 + 24); H.jarCoins.scale.y = 1 - 0.5 * k;
          S.actor("lulu", { x: 1.2, z: -0.5, expr: f > wDown1 ? "nervous" : "smile", prop: "hold", look: 0.4 });
          ["k1", "k2", "k3"].forEach((c, i) => S.actor(c, { x: 2.0 + i * 0.6, z: -0.2 + i * 0.45, expr: "grin", look: -0.5 }));
          S.pop("label", wDown1, 40, { x: 0.55, y: 1.7, z: -0.6, w: 0.7, h: 0.26, text: "−$10", bg: RED, col: CREAM, hold: true });
          for (let i = 0; i < 3; i++) S.pop("coin", wDown1 + 2 + i * 5, 20, { x: 0.55, y: 1.1, z: -0.6, w: 0.14, h: 0.14, rise: 0.5, spin: 1, sfx: i ? false : undefined }); } },
        // 16 · A hundred, she's down a hundred.: smash — the line stretches to the horizon, the jar is empty, Lulu shocked
        { set: "stand", word: [8, "A"], lead: 2, trans: "smash", light: SUN, coc: 4, cam: CAM.fit([1.8, 1.0, 0.6], { w: 5.2, a0: -24, a1: -18, elev: 8, push: 0.05 }), act: (S, u, f) => {
          H.jarCoins.scale.y = 0.05; S.actor("lulu", { x: 1.2, z: -0.5, expr: "shock", prop: "shrug", look: 0.4 });
          for (let i = 0; i < 9; i++) S.actor(["k1", "k2", "k3"][i % 3], { x: 2.0 + i * 0.55, z: -0.2 + i * 0.6, expr: "grin", look: -0.5, key: "q" + i });
          S.kick(wHund2, 0.12); S.pop("impact", wHund2 - 2, 32, { x: 1.2, y: 1.8, z: -0.4, w: 1.0, h: 0.38, text: "−$100" }); } },
        // 17 · In its first year, this shop paid thirteen million dollars: whip to the warehouse scale — the PAID side slams down
        { set: "ware", word: [9, "In"], trans: "whip", dir: -1, light: WARE, coc: 5, cam: CAM.fit([-2.6, 1.5, 0.6], { w: 2.4, a0: 8, a1: 2, elev: 6, push: 0.07 }), act: (S, u, f) => {
          const k = E.easeOut(E.prog(f, wThirt, wThirt + 10)); H.scale.tilt(0.32 * k); H.cost.position.y = 1.45 - 0.25 * k; H.sold.position.y = 1.45 + 0.25 * k;
          S.kick(wThirt + 8, 0.08); S.pop("label", S.a + 4, 40, { x: -2.6, y: 2.5, z: 0.7, w: 1.0, h: 0.26, text: "FIRST YEAR", bg: NAVY, col: GOLD, hold: true }); } },
        // 18 · for goods it sold for under six.: insert on the light SOLD side
        { set: "ware", word: [9, "for"], lead: 2, light: WARE, coc: 11, cam: CAM.fit([-2.0, 1.65, 0.6], { w: 1.3, a0: -10, a1: -4, elev: 4, push: 0.08 }), act: (S, u, f) => {
          H.scale.tilt(0.32); H.cost.position.y = 1.2; H.sold.position.y = 1.7;
          S.pop("sparks", wSix - 2, 22, { x: -1.82, y: 1.95, z: 0.7, w: 0.5, h: 0.3 }); } },
        // 19 · Nine months after listing, it shut down.: whip to the night street — the shutter slams down, CLOSED
        { set: "street", word: [10, "Nine"], trans: "whip", dir: 1, light: NIGHT, coc: 4, cam: CAM.fit([0, 1.6, -3.6], { w: 4.6, a0: -6, a1: 2, elev: 4, push: 0.06 }), act: (S, u, f) => {
          const k = E.easeIn(E.prog(f, wShut - 4, wShut + 4)); H.shut.visible = f >= wShut - 4; H.shut.position.y = 2.4 - 2.4 * k; van(9, 0); bill(1, true);
          S.kick(wShut + 4, 0.16); S.pop("label", wNine + 2, 40, { x: 0, y: 3.9, z: -4.2, w: 1.5, h: 0.32, text: "9 MONTHS LATER", bg: NAVY, col: GOLD, hold: true }); } },
        // 20 · Your eleven-dollar share? Under a quarter.: Penny under the billboard, the slip in her hand, a tiny coin pops
        { set: "street", word: [10, "Your"], trans: "cut", light: NIGHT, coc: 5, cam: CAM.fit([-1.6, 1.6, -1.6], { w: 2.6, a0: 12, a1: 6, elev: 3, push: 0.07 }), act: (S, u, f) => {
          H.shut.visible = true; van(9, 0); bill(1, true); S.actor("you", { x: -1.2, z: -1.5, expr: f > wUnder ? "shock" : "nervous", prop: "paper", look: 0.2 });
          S.pop("label", wYour10 + 4, 30, { x: -1.2, y: 2.35, z: -1.4, w: 0.8, h: 0.26, text: "$11 …", bg: GOLD, col: INK, hold: true });
          S.pop("impact", wUnder, 36, { x: -2.2, y: 2.5, z: -2.4, w: 1.2, h: 0.42, text: "UNDER 25¢" }); } },
        // 21 · More customers couldn't save it.: push through into the pit — the little shop at the edge, customers with shovels
        { set: "pit", word: [11, "More"], trans: "zoom", light: PIT, coc: 4, cam: CAM.fit([0, 1.0, -1.2], { w: 4.6, a0: 8, a1: 2, elev: 12, push: 0.06 }), act: (S, u, f) => {
          const k = E.prog(f, S.a, wSave + 10); H.hole.scale.set(1 + 0.4 * k, 1, 1 + 0.4 * k);
          S.actor("a1", { x: -1.7, z: 0.3, expr: "grin", prop: ["shovel", (f * 0.08) % 1], look: 0.4 }); S.actor("a2", { x: 1.7, z: 0.2, expr: "grin", prop: ["shovel", (f * 0.08 + 0.5) % 1], look: -0.4 });
          S.pop("label", wMore11 + 4, 40, { x: 0, y: 2.6, z: -1.6, w: 1.5, h: 0.3, text: "MORE CUSTOMERS", bg: GOLD, col: INK, hold: true }); } },
        // 22 · Each one just dug the hole deeper.: the hole swallows the shop on "deeper." — THUD
        { set: "pit", word: [12, "Each"], trans: "cut", light: PIT, coc: 5, cam: CAM.fit([0, 0.9, -1.4], { w: 3.6, a0: -8, a1: -2, elev: 10, push: 0.07 }), act: (S, u, f) => {
          const g = E.prog(f, S.a, wDeep); H.hole.scale.set(1.4 + 0.8 * g, 1, 1.4 + 0.8 * g);
          const fall = f >= wDeep, k = E.easeIn(E.prog(f, wDeep, wDeep + 7)); H.shop.position.set(0, fall ? -2.2 * k : 0, -2.0 + (fall ? 1.0 * k : 0)); H.shop.rotation.x = fall ? 0.5 * k : 0;
          for (let i = 0; i < 3; i++) S.actor(["a1", "a2", "k1"][i], { x: [-1.25, 1.25, -2.0][i], z: [0.3, 0.3, -0.8][i], expr: fall ? "shock" : "grin", prop: ["shovel", (f * 0.09 + i * 0.33) % 1], look: 0, key: "d" + i });
          S.pop("puff", wDug, 18, { x: -1.2, y: 0.4, z: 0.2, w: 0.6, h: 0.4, sfx: false });
          S.kick(wDeep + 6, 0.28); S.pop("impact", wDeep + 5, 28, { x: 0, y: 1.9, z: -1.4, w: 1.0, h: 0.38, text: "THUD!", sfx: "kick" });
          for (let i = 0; i < 4; i++) S.pop("puff", wDeep + 6 + i * 2, 20, { x: -0.6 + i * 0.4, y: 0.3, z: -1.4, w: 0.5, h: 0.4, pop: false, sfx: false }); } },
        // 23 · Would you buy growth that loses money? Yes or no.: calm end shot — Penny on the dusk street, pointing up
        { set: "street", word: [13, "Would"], light: DUSK, steady: true, cam: CAM.fit([0.3, 1.65, 0.6], { w: 2.6, a0: 3, a1: 1, elev: 2, push: 0.03, dy: 1.15 }), act: (S, u, f) => {
          H.shut.visible = true; van(9, 0); bill(1, true); S.actor("you", { x: 0.3, z: 0.6, expr: "smile", prop: "up", look: 0, key: "end" }); } },
      ];
    })(),
  };
};
