// Slideshow "5 best s&p years. check the year before" — ranked list of the S&P 500's five best calendar years
// (price index, 1958-2025) with the year before each: 2013 +29.6% (2012 +13.4%), 1997 +31.0% (1996 +20.3%),
// 1975 +31.5% (1974 -29.7%), 1995 +34.1% (1994 -1.5%), 1958 +38.1% (1957 -14.3%). Three of the five followed a red year.
// One set, new for the series: a quiet beach at golden hour — sand, sea, palms, a striped umbrella, a deck chair, a
// cooler — and two bars standing in the sand: the year before (red if it fell, green if it rose) and the best year (gold).
// One character, Rosa, a retiree in a coral shirt and sun hat, by the bars. One shot per slide (beat i).
export default (K, T) => {
  const { CAM } = K; const H = {};
  const S40 = 1 / 40; // bar height: value / 40 of full height
  const rows = [
    // before, best, labels, expression, pose
    { b: null, g: null, lb: "", lg: "", expr: "shock", prop: "fists", fx: null },
    { b: 13.4, g: 29.6, lb: "2012", lg: "2013", expr: "smile", prop: "point", fx: null },
    { b: 20.3, g: 31.0, lb: "1996", lg: "1997", expr: "grin", prop: "point", fx: null },
    { b: -29.7, g: 31.5, lb: "1974", lg: "1975", expr: "shock", prop: "point", fx: "exclaim" },
    { b: -1.5, g: 34.1, lb: "1994", lg: "1995", expr: "nervous", prop: "chin", fx: null },
    { b: -14.3, g: 38.1, lb: "1957", lg: "1958", expr: "laugh", prop: "point", fx: "stars" },
    { b: -20, g: null, lb: "?", lg: "", expr: "smile_closed", prop: "chin", fx: "question" },
  ];
  return {
    cast: {
      rosa: { jacket: "#e8735a", pants: "#f1e6cf", boots: "#8a5a3a", hat: "hair", hair: "#d8d4cc", skin: "#e8b48e", buttons: "#fff4e0", build: "adult" },
    },
    sets: {
      beach: (B) => {
        B.set.landscape({ kind: "beach", count: 14, clear: 12, seed: 33 });
        // striped umbrella: pole + cone canopy
        B.cyl(0.03, 0.03, 2.1, "#e9e2d2", -2.2, 0, -1.6);
        B.cone(1.15, 0.5, "stripes:#e24b3b:#f6efe0", -2.2, 2.05, -1.6);
        // deck chair under it and a cooler
        B.box(0.6, 0.05, 1.1, "stripes:#2f7fb8:#f6efe0", -2.0, 0.32, -1.3);
        B.box(0.04, 0.32, 0.04, "#8a5a3a", -2.25, 0, -0.85); B.box(0.04, 0.32, 0.04, "#8a5a3a", -1.75, 0, -0.85);
        B.box(0.5, 0.36, 0.34, "#2a9a92", -1.25, 0, -1.9); B.box(0.52, 0.06, 0.36, "#f4efe2", -1.25, 0.36, -1.9);
        // the two bars: before (red or green, one shown at a time) and best (gold)
        H.red = B.prop.bars3d({ x: 0.45, z: -0.9, vals: [1], cols: ["#e0443e"], bw: 0.42, h: 1.0 });
        H.grn = B.prop.bars3d({ x: 0.45, z: -0.9, vals: [1], cols: ["#5fbf7a"], bw: 0.42, h: 1.0 });
        H.gold = B.prop.bars3d({ x: 1.0, z: -0.9, vals: [1], cols: ["#f2b632"], bw: 0.42, h: 1.0 });
      },
    },
    shots: rows.map((r, i) => ({
      set: "beach", beat: i, light: "golden", steady: true,
      cam: CAM.fit([0.4, 0.75, -0.8], { w: 2.8, a0: -6 + i * 1.5, a1: -6 + i * 1.5, elev: 5, dy: 0.22 }),
      act: (S, u, f) => {
        const hb = r.b == null ? 0.004 : Math.abs(r.b) * S40, hg = r.g == null ? 0.004 : r.g * S40;
        H.red.grow(r.b != null && r.b < 0 ? hb : 0.004);
        H.grn.grow(r.b != null && r.b >= 0 ? hb : 0.004);
        H.gold.grow(i === 0 ? 0.95 : hg); H.gold.bars[0].visible = r.g != null || i === 0; H.grn.bars[0].visible = r.b != null && r.b >= 0; H.red.bars[0].visible = i === 0 || (r.b != null && r.b < 0);
        if (i === 0) H.red.grow(0.4);
        S.actor("rosa", { x: -0.5, z: -0.6, expr: r.expr, prop: r.prop, look: 0.6 });
        if (r.lb) S.fx("label", { x: 0.45, y: 0.12, z: -0.55, w: 0.42, h: 0.16, text: r.lb, bg: "#1d2430", col: "#ffffff" });
        if (r.lg) S.fx("label", { x: 1.0, y: 0.12, z: -0.55, w: 0.42, h: 0.16, text: r.lg, bg: "#1d2430", col: "#ffffff" });
        if (r.fx) S.fx(r.fx, { x: -0.45, y: 1.85, z: -0.5, w: 0.4, h: 0.4 });
      },
    })),
  };
};
