// Slideshow "nasdaq top buyers waited 15 years to break even" — step story: one investor buys the Nasdaq Composite
// at its March 10, 2000 record close (5,048.62), sees 1,114.11 on Oct 9, 2002 (-78%), 1,268.64 on Mar 9, 2009,
// and gets back to a record close only on April 23, 2015 (5,056.06). Price index, before dividends and inflation.
// One set, new for the series: a small home study under the eaves with a chunky 2000-era computer whose screen draws
// the Nasdaq path up to that slide's date, a wall calendar, and a potted fig that grows as the years pass.
// One character, Dana, in a mustard cardigan, her hair greying a little by 2015.
// One shot per slide (beat i); face, screen and plant in the lower half, the upper third left calm for the text.
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // Nasdaq Composite, rough yearly shape 1998.0 -> 2015.5 (only the labelled points are exact closes)
  const pts = [[1998.0, 1570], [1998.8, 1500], [1999.5, 2600], [1999.95, 4069], [2000.19, 5048], [2000.6, 3800], [2001.0, 2470], [2001.7, 1450],
    [2002.0, 1950], [2002.77, 1114], [2004.0, 2000], [2005.5, 2150], [2007.83, 2859], [2008.5, 2300], [2009.18, 1268], [2010.5, 2300],
    [2012.0, 2700], [2013.5, 3500], [2014.5, 4400], [2015.31, 5056], [2015.5, 5000]];
  const Y0 = 1998.0, Y1 = 2015.5, xOf = (yr) => (yr - Y0) / (Y1 - Y0);
  const curve = (x) => { const yr = Y0 + x * (Y1 - Y0); let i = 0; while (i < pts.length - 2 && pts[i + 1][0] < yr) i++;
    const [a, va] = pts[i], [b, vb] = pts[i + 1], k = Math.min(1, Math.max(0, (yr - a) / (b - a))); return (va + (vb - va) * k) / 5400; };
  const rows = [
    // screen up to year, label, line colour down?, expression, pose, fx, plant scale, hair, light
    { yr: 2015.5, label: "15 YEARS", down: false, expr: "dazed", prop: "chin", fx: "question", plant: 1.0, hair: "#6a5a52", light: "interior" },
    { yr: 2000.19, label: "5,048", down: false, expr: "grin", prop: "point", fx: "bulb", plant: 0.35, hair: "#2e1d14", light: "interior" },
    { yr: 2002.77, label: "1,114", down: true, expr: "shock", prop: "fists", fx: "exclaim", plant: 0.5, hair: "#2e1d14", light: "lamp" },
    { yr: 2009.18, label: "1,268", down: true, expr: "pained", prop: "chin", fx: "sweat", plant: 0.78, hair: "#4a3a30", light: "lamp" },
    { yr: 2015.31, label: "5,056", down: false, expr: "relief_open", prop: "up", fx: "confetti", plant: 1.0, hair: "#6a5a52", light: "interior" },
    { yr: 2015.31, label: "HOLD?", down: false, expr: "smile_closed", prop: "chin", fx: "question", plant: 1.0, hair: "#6a5a52", light: "interior" },
  ];
  const cast = {};
  rows.forEach((r, i) => { cast["dana" + i] = { jacket: "#d4a23a", pants: "#3a4258", boots: "#3a2418", hat: "hair", hair: r.hair, skin: "#eab892", buttons: "#7a4a20", build: "adult" }; });
  return {
    cast,
    sets: {
      study: (B) => {
        B.set.room({ style: "home", w: 7, d: 5.6, h: 3.0, wall: "wallpaper:#5a6f8a", windows: [2.2], door: false });
        B.prop.desk({ x: -0.55, z: -2.2, w: 2.0 });
        // chunky 2000-era monitor: a beige box behind the live screen
        B.box(1.2, 0.95, 0.7, "#d8d0bc", -0.55, 0.82 + 0.47, -2.55);
        H.tv = B.prop.screen({ x: -0.55, z: -2.18, w: 0.98, h: 0.72, y0: 0.93, label: "", frame: "#cfc6b0" });
        B.box(0.7, 0.04, 0.24, "#e8e0cc", -0.55, 0.8, -1.82); // keyboard
        B.prop.lamp({ x: -1.35, y: 0.78, z: -2.3, kind: "desk", intensity: 3 });
        B.prop.lamp({ x: 0.2, y: 2.9, z: -1.0, kind: "hang", intensity: 3.5 });
        B.prop.shelf({ x: 2.4, z: -2.5 });
        B.prop.rug({ x: 0.2, z: -0.6, w: 3.0, d: 2.0, col: "#7a3a3a" });
        H.fig = B.prop.plant({ x: 1.05, z: -1.9 });
      },
    },
    shots: rows.map((r, i) => ({
      set: "study", beat: i, light: r.light, steady: true,
      cam: CAM.fit([0.05, 0.95, -1.5], { w: 2.9, a0: -6 + i * 1.5, a1: -6 + i * 1.5, elev: 7, dy: 0.75 }),
      act: (S) => {
        H.tv.draw({ curve, t: xOf(r.yr), label: r.label, down: r.down, ck: i });
        H.fig.scale.setScalar(r.plant);
        S.actor("dana" + i, { x: 0.3, z: -1.0, mode: "stand", expr: r.expr, prop: r.prop, look: -0.6 });
        if (r.fx) S.fx(r.fx, { x: 0.72, y: 1.75, z: -0.75, w: 0.4, h: 0.45 });
      },
    })),
  };
};
