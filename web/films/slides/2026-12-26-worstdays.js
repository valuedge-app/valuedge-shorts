// Slideshow "the dow's 5 worst days. what $10,000 became" — ranked list: the Dow Jones Industrial Average's five
// largest one-day percentage drops (#5 Mar 12 2020 -9.99%, #4 Oct 29 1929 -11.73%, #3 Oct 28 1929 -12.82%,
// #2 Mar 16 2020 -12.93%, #1 Oct 19 1987 -22.61%) and what each did to $10,000 in a single day.
// One set, new for the series: a steel bank vault — round vault door, a desk with green cash stacks (the $10,000),
// a wall monitor that draws that day's one-day plunge. One character, Hal the night clerk, more alarmed each slide.
// One shot per slide (beat i); faces and props kept in the lower half, the upper third left calm for the text.
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // one trading day on the monitor: flat, then a drop of `d` in the last part of the day
  const day = (d) => (x) => { const top = 0.8, low = top * (1 - d * 2.4);
    if (x < 0.25) return top + 0.015 * Math.sin(x * 50);
    return E.lerp(top, low, E.ss((x - 0.25) / 0.75)) + 0.012 * Math.sin(x * 70); };
  const rows = [
    // drop on screen, label, cash stacks left (of 10), expression, pose, fx, light
    { d: 0.2261, label: "DOW", n: 10, expr: "shock", prop: "fists", fx: "exclaim", light: "vault" },
    { d: 0.0999, label: "-9.99%", n: 9, expr: "nervous", prop: "chin", fx: "sweat", light: "vault" },
    { d: 0.1173, label: "-11.73%", n: 9, expr: "nervous", prop: "shrug", fx: "sweat", light: "vault" },
    { d: 0.1282, label: "-12.82%", n: 9, expr: "pained", prop: "chin", fx: "question", light: "vault" },
    { d: 0.1293, label: "-12.93%", n: 9, expr: "shock", prop: "fists", fx: "exclaim", light: "vault" },
    { d: 0.2261, label: "-22.61%", n: 8, expr: "dazed", prop: "shrug", fx: "zz", light: "danger" },
    { d: 0.2261, label: "BUY?", n: 8, expr: "smile_closed", prop: "chin", fx: "question", light: "vault" },
  ];
  return {
    cast: {
      hal: { jacket: "#7a2f3a", pants: "#33384a", boots: "#3a2418", hat: "hair", hair: "#3a2a1e", moustache: "#3a2a1e", skin: "#f0c6a0", buttons: "#e8d8b0", build: "adult" },
    },
    sets: {
      vault: (B) => {
        B.set.room({ style: "vault", w: 8, d: 6, h: 3.4, windows: [], door: false });
        H.vd = B.prop.vaultDoor({ x: 1.9, z: -2.85, r: 0.95 });
        B.prop.desk({ x: -0.9, z: -2.35, w: 1.9 });
        H.tv = B.prop.screen({ x: -0.9, z: -2.92, w: 1.6, h: 0.9, y0: 1.02, label: "", frame: "#1c1e24" });
        H.cash = []; for (let k = 0; k < 10; k++) { const b = B.box(0.26, 0.07, 0.13, "#7fb86a", -1.55 + (k % 5) * 0.29, 0.82 + Math.floor(k / 5) * 0.075, -2.15); B.box(0.05, 0.072, 0.132, "#e8e0c4", 0, -0.036, 0, { in: b }); H.cash.push(B.dyn(b)); }
        B.prop.lamp({ x: -0.15, y: 0.78, z: -2.5, kind: "desk", intensity: 3 });
        B.prop.lamp({ x: 0.4, y: 3.1, z: -1.2, kind: "hang", intensity: 4 });
        B.prop.chair({ x: 0.15, z: -0.95, ry: 0, col: "#5a4a3a" });
        B.prop.safe({ x: 3.0, z: -2.4, size: 0.8 });
        B.prop.rug({ x: 0.1, z: -0.5, w: 3.2, d: 2.2, col: "#3a4a6a" });
      },
    },
    shots: rows.map((r, i) => ({
      set: "vault", beat: i, light: r.light, steady: true,
      cam: CAM.fit([-0.2, 0.95, -1.6], { w: 2.8, a0: -4 + i * 1.5, a1: -4 + i * 1.5, elev: 7, dy: 0.7 }),
      act: (S) => {
        H.tv.draw({ curve: day(r.d), t: 1, label: r.label, down: true, ck: i });
        H.cash.forEach((c, k) => (c.visible = k < r.n));
        S.actor("hal", { x: 0.15, z: -0.9, mode: "sit", expr: r.expr, prop: r.prop, look: -0.7 });
        if (r.fx) S.fx(r.fx, { x: 0.55, y: 1.8, z: -0.65, w: 0.4, h: 0.45 });
      },
    })),
  };
};
