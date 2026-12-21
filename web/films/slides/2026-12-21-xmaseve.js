// Slideshow "the worst christmas eve wall street ever had" — step story: Dec 24 2018 (Dow -653 points), the rebound of
// Dec 26 (+1,086), the S&P 500 record of Apr 23 2019, and Christmas Eve 2019.
// One set, new for the series: a log-cabin living room with a brick fireplace, stockings, a TV over the mantel and a
// decorated tree. One character, Otto, a home investor with a grey moustache, in a green cardigan and a wool hat.
// The tree and the stockings are gone in April (slide 5) and back a year later (slide 6). One shot per slide (beat i).
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  const wob = (x, a = 0.012) => a * Math.sin(x * 52) + a * 0.7 * Math.sin(x * 23);
  const fall = (x) => 0.8 - 0.62 * E.ss(x) + wob(x, 0.02);
  const cliff = (x) => (x < 0.45 ? 0.76 : E.lerp(0.76, 0.12, E.ss((x - 0.45) / 0.55))) + wob(x);
  const jump = (x) => (x < 0.5 ? E.lerp(0.55, 0.14, E.ss(x / 0.5)) : E.lerp(0.14, 0.62, E.ss((x - 0.5) / 0.5))) + wob(x);
  const vee = (x) => (x < 0.4 ? E.lerp(0.78, 0.16, E.ss(x / 0.4)) : E.lerp(0.16, 0.82, E.ss((x - 0.4) / 0.6))) + wob(x);
  const year = (x) => (x < 0.25 ? E.lerp(0.62, 0.14, E.ss(x / 0.25)) : E.lerp(0.14, 0.88, (x - 0.25) / 0.75)) + wob(x);
  const S7 = [
    { c: fall, label: "", down: true, expr: "shock", prop: "fists", look: -0.6, light: "lamp", fx: "exclaim" },
    { c: cliff, label: "-653", down: true, expr: "pained", prop: "shrug", look: -0.6, light: "lamp", fx: "sweat" },
    { c: fall, label: "$8,000", down: true, expr: "nervous", prop: "chin", look: -0.6, light: "lamp", fx: "question" },
    { c: jump, label: "+1,086", down: false, expr: "relief_open", prop: "point", look: -0.6, light: "interior", fx: "exclaim" },
    { c: vee, label: "RECORD", down: false, expr: "grin", prop: "up", look: -0.6, light: "interior", fx: "stars", spring: true },
    { c: year, label: "$11,000", down: false, expr: "smile", prop: "point", look: -0.6, light: "interior", fx: "stars" },
    { c: fall, label: "$8,000", down: true, expr: "smile_closed", prop: "chin", look: 0.15, light: "lamp", fx: "question" },
  ];
  return {
    cast: {
      otto: { jacket: "#2f7a4f", pants: "#4a3f38", boots: "#8a4a2a", hat: "beanie", cap: "#c23a34", pom: "#fbf6ea", hair: "#b8b2a8", moustache: "#b8b2a8", skin: "#f0c6a0", buttons: "#f2d9a0", build: "adult" },
    },
    sets: {
      den: (B) => {
        B.set.room({ style: "cabin", w: 8, d: 6, h: 3.6, windows: [], door: false });
        // brick fireplace with a TV over the mantel
        B.box(1.45, 0.86, 0.5, "brick:#a5503a", -0.5, 0, -2.7);
        B.box(0.78, 0.6, 0.06, "#1c1412", -0.5, 0.05, -2.44);
        B.box(1.6, 0.09, 0.66, "planks:#7a4a2a", -0.5, 0.86, -2.68);
        B.box(1.6, 0.05, 0.6, "concrete:#77726c", -0.5, 0, -2.2);
        B.box(0.64, 0.1, 0.1, "#5a3620", -0.5, 0.06, -2.3);
        for (const [x, h, c] of [[-0.72, 0.3, "#f0702a"], [-0.5, 0.42, "#f59a2e"], [-0.28, 0.28, "#f0702a"], [-0.61, 0.22, "#ffd35a"], [-0.39, 0.24, "#ffd35a"]])
          B.cone(0.1, h, c, x, 0.16, -2.37);
        B.lamp(-0.5, 0.5, -1.9, "#ff9a4a", 3);
        H.screen = B.prop.screen({ x: -0.5, z: -2.72, y0: 1.02, w: 1.32, h: 0.86, label: "", stand: false, frame: "#15171c", bg: "#0e1418" });
        // stockings on the mantel
        H.xmas = [];
        for (const [x, c] of [[-1.1, "#fbf6ea"], [0.05, "#2f7a4f"]]) {
          const g = B.grp(x, 0.45, -2.4, 0, 1);
          B.box(0.15, 0.32, 0.05, c, 0, 0.06, 0, { in: g }); B.box(0.24, 0.12, 0.05, c, 0.05, 0, 0, { in: g }); B.box(0.18, 0.08, 0.07, "#fbf6ea", 0, 0.34, 0, { in: g });
          H.xmas.push(B.dyn(g));
        }
        // the tree
        const t = B.grp(1.3, 0, -2.25, 0, 1);
        B.cyl(0.07, 0.08, 0.3, "#5a3620", 0, 0, 0, { in: t });
        for (const [r, h, y] of [[0.62, 0.75, 0.25], [0.5, 0.65, 0.65], [0.36, 0.55, 1.05]]) B.cone(r, h, "#2f6b42", 0, y, 0, { in: t });
        const cols = ["#e8504a", "#ffd36a", "#6ac2ff", "#fbf6ea"];
        for (let k = 0; k < 14; k++) { const y = 0.36 + k * 0.078, a = -1.2 + ((k * 0.83) % 2.4), r = 0.6 * (1 - (y - 0.25) / 1.55) + 0.02; B.ball(0.05, cols[k % 4], Math.sin(a) * r, y, Math.cos(a) * r, { in: t }); }
        B.ball(0.09, "#ffd35a", 0, 1.62, 0, { in: t });
        H.xmas.push(B.dyn(t));
        const p = B.grp(1.15, 0, -1.65, 0.2, 1);
        B.box(0.34, 0.26, 0.3, "#c23a34", 0, 0, 0, { in: p }); B.box(0.06, 0.27, 0.31, "#ffd36a", 0, 0, 0, { in: p });
        H.xmas.push(B.dyn(p));
        // April: a potted plant where the tree stood
        H.plant = B.dyn(B.prop.plant({ x: 1.2, z: -2.1, s: 0.7 }));
        B.prop.rug({ x: 0.4, z: -0.4, w: 3.4, d: 2.1, col: "#8a3a3a" });
        B.prop.chair({ x: 0.6, z: -1.0, ry: 0, col: "#c8944a" });
      },
    },
    shots: S7.map((q, i) => ({
      set: "den", beat: i, light: q.light, steady: true,
      cam: CAM.fit([0.15, 0.95, -1.6], { w: 2.9, a0: -5 + i * 1.5, a1: -5 + i * 1.5, elev: 7, dy: 0.7 }),
      act: (S, u, f) => {
        H.screen.draw({ curve: q.c, t: 1, label: q.label, down: q.down, ck: i, line: q.down ? "#e0443e" : "#5fd38a" });
        for (const g of H.xmas) g.visible = !q.spring;
        H.plant.visible = !!q.spring;
        S.actor("otto", { x: 0.6, z: -0.7, mode: "sit", expr: q.expr, prop: q.prop, look: q.look });
        S.fx(q.fx, { x: 0.68, y: 1.85, z: -0.5, w: q.fx === "stars" ? 0.5 : 0.4, h: 0.45 });
      },
    })),
  };
};
