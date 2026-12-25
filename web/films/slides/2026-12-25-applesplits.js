// Slideshow "one apple share from 1980 is now 224" — then vs. now: Apple's IPO (Dec 12, 1980, $22 a share) and its five
// splits (2-for-1 in 1987, 2000, 2005; 7-for-1 in 2014; 4-for-1 in 2020) turn one share into 224; at the Dec 24, 2026
// close ($345.67) that is about $77,400 before dividends.
// One set, new for the series: a wood-panelled cabin study under a lamp — a desk with a framed "1 SHARE" certificate on
// the wall, a growing stack of gold coins (the share count), a money bag for the value slide. One character, Nora, who
// ages from 1980 (brown hair) to grey to white. One shot per slide (beat i); faces and props kept in the lower half.
export default (K, T) => {
  const { CAM } = K; const H = {};
  const rows = [
    // coins shown, bag, who, expression, pose, fx, light
    { n: 24, bag: false, who: "noraOld", expr: "grin", prop: "point", fx: "stars", light: "lamp" },
    { n: 1, bag: false, who: "nora", expr: "smile", prop: "hold", fx: null, light: "interior" },
    { n: 8, bag: false, who: "noraGrey", expr: "shock", prop: "point", fx: "exclaim", light: "interior" },
    { n: 24, bag: false, who: "noraOld", expr: "laugh", prop: "up", fx: "sparks", light: "lamp" },
    { n: 24, bag: true, who: "noraOld", expr: "relief_open", prop: "shrug", fx: "dollar", light: "lamp" },
    { n: 24, bag: true, who: "noraOld", expr: "smile_closed", prop: "chin", fx: "question", light: "lamp" },
  ];
  const base = { jacket: "#2f7a6a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", skin: "#efc4a0", buttons: "#f4e6c8", build: "adult" };
  return {
    cast: {
      nora: { ...base, hair: "#5a3420" },
      noraGrey: { ...base, hair: "#9a9aa2" },
      noraOld: { ...base, hair: "#f0f0f0", skin: "#e9bd98" },
    },
    sets: {
      study: (B) => {
        B.set.room({ style: "cabin", w: 8, d: 6, h: 3.4, windows: [-2.6], door: false });
        B.prop.desk({ x: -0.9, z: -2.4, w: 1.9 });
        H.cert = B.prop.poster({ x: -0.9, y: 1.25, z: -2.95, w: 1.5, h: 0.5, text: "1 SHARE", bg: "#f4e6c8", fg: "#2f5a4a" });
        B.prop.lamp({ x: -1.6, y: 0.78, z: -2.5, kind: "desk", intensity: 3 });
        B.prop.lamp({ x: 2.4, z: -1.6, kind: "floor", intensity: 4 });
        B.prop.rug({ x: 0.2, z: -0.4, w: 3.4, d: 2.4, col: "#7a3b4a" });
        B.prop.chair({ x: -0.1, z: -0.95, ry: 0, col: "#8a5a3a" });
        B.prop.shelf({ x: 3.1, z: -2.7, w: 1.2, h: 1.8 });
        B.prop.plant({ x: -3.2, z: -2.4 });
        H.coins = B.prop.coinStack({ x: -0.5, y: 0.78, z: -2.25, r: 0.11, n: 24 });
        H.bag = B.prop.moneyBag({ x: -1.15, y: 0.78, z: -2.2, size: 0.45 });
      },
    },
    shots: rows.map((r, i) => ({
      set: "study", beat: i, light: r.light, steady: true,
      cam: CAM.fit([-0.4, 0.95, -1.6], { w: 2.7, a0: -4 + i * 1.5, a1: -4 + i * 1.5, elev: 7, dy: 0.7 }),
      act: (S) => {
        H.coins.coins.forEach((c, k) => (c.visible = k < r.n));
        H.bag.visible = r.bag;
        S.actor(r.who, { x: -0.1, z: -0.9, mode: "sit", expr: r.expr, prop: r.prop, look: -0.7 });
        if (r.fx) S.fx(r.fx, { x: 0.25, y: 1.8, z: -0.65, w: 0.4, h: 0.45 });
      },
    })),
  };
};
