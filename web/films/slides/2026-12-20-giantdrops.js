// Slideshow "amazon and nvidia: the crashes nobody remembers" — ranked list of the deepest falls of two famous
// stocks before their records: Nvidia 2007-08 -85% (record back May 2016), Nvidia 2002 -90% in 9 months (record
// back Nov 2006), Amazon 1999-2001 -94% ($113 -> about $6), Amazon's Dec 1999 record not beaten until Oct 23 2009.
// One set, new for the series: a tinkerer's garage workshop at night — concrete floor, grey block walls, a pegboard,
// a long workbench with a monitor showing the price path, cardboard boxes, a hanging work lamp, a bike on the wall.
// One character, Dee, a home investor in a red flannel shirt and teal beanie, on a stool-height chair by the bench.
// One shot per slide (beat i).
export default (K, T) => {
  const { CAM, E } = K; const H = {};
  // price path on the monitor: a climb to the record, a fall of `d`, then a recovery of `r` (0..1.2 of the record)
  const path = (d, r) => (x) => {
    const top = 0.8, low = top * (1 - d), xp = 0.22, xl = 0.42;
    if (x < xp) return E.lerp(0.35, top, E.ss(x / xp)) + 0.01 * Math.sin(x * 55);
    if (x < xl) return E.lerp(top, low, E.ss((x - xp) / (xl - xp))) + 0.008 * Math.sin(x * 70);
    return E.lerp(low, top * r, E.ss((x - xl) / (1 - xl))) + 0.01 * Math.sin(x * 47);
  };
  return {
    cast: {
      dee: { jacket: "#b8322a", pants: "#34405a", boots: "#3a2a1e", hat: "beanie", cap: "#2a9a92", pom: "#f4efe2", hair: "#3a2414", skin: "#f0c6a0", buttons: "#f2e6d0", build: "adult" },
    },
    sets: {
      garage: (B) => {
        B.set.room({ style: "factory", wall: "concrete:#8d9096", floor: "concrete:#6d7076", w: 8, d: 6, h: 3.4, windows: [], door: false });
        H.screen = B.prop.screen({ x: -0.35, z: -2.9, y0: 0.95, w: 1.8, h: 1.15, label: "", stand: false, frame: "#15171c", bg: "#0e1418", line: "#5fd38a" });
        // long workbench under the monitor
        B.box(2.8, 0.08, 0.7, "planks:#9a6b42", -0.35, 0.86, -2.6);
        B.box(0.08, 0.86, 0.6, "#4a3424", -1.65, 0, -2.6); B.box(0.08, 0.86, 0.6, "#4a3424", 0.95, 0, -2.6);
        // pegboard with tools on the right of the back wall
        B.box(1.3, 1.0, 0.04, "#c49a62", 2.3, 1.2, -2.96);
        B.box(0.06, 0.4, 0.04, "#2a2c30", 2.0, 1.5, -2.92); B.box(0.06, 0.32, 0.04, "#b83a2a", 2.3, 1.45, -2.92);
        B.box(0.32, 0.06, 0.04, "#2a2c30", 2.6, 1.6, -2.92);
        // cardboard boxes stacked on the left
        B.prop.crate({ x: -2.9, z: -2.3, s: 0.9, label: "" }); B.prop.crate({ x: -2.9, y: 0.8, z: -2.3, s: 0.65, label: "" });
        B.prop.crate({ x: -2.2, z: -2.55, s: 0.7, label: "" });
        // Dee's chair, the hanging work lamp, a rug-sized rubber mat
        B.prop.chair({ x: 0.6, z: -1.0, ry: 0, col: "#3a6ea8" });
        B.prop.lamp({ x: -0.3, y: 2.6, z: -2.0, kind: "hang", intensity: 4 });
        B.prop.rug({ x: 0.3, z: 0.1, w: 3.6, d: 2.3, col: "#2e3036" });
        H.glass = B.prop.hourglass({ x: -1.1, y: 0.94, z: -2.5, size: 0.3 });
      },
    },
    shots: [0, 1, 2, 3, 4, 5].map((i) => {
      const spec = [
        { d: 0.9, r: 1.25, label: "?", down: false, expr: "shock", prop: "fists", look: -0.6, light: "interior", fx: "exclaim", lv: 0.8 },
        { d: 0.85, r: 0.2, label: "-85%", down: true, expr: "nervous", prop: "chin", look: -0.6, light: "lamp", fx: "sweat", lv: 0.6 },
        { d: 0.9, r: 0.12, label: "-90%", down: true, expr: "pained", prop: "shrug", look: -0.6, light: "lamp", fx: "question", lv: 0.45 },
        { d: 0.94, r: 0.08, label: "$6", down: true, expr: "shock", prop: "fists", look: -0.6, light: "lamp", fx: "exclaim", lv: 0.3 },
        { d: 0.94, r: 1.1, label: "2009", down: false, expr: "relief_open", prop: "point", look: -0.6, light: "interior", fx: "stars", lv: 0.05 },
        { d: 0.9, r: 0.12, label: "-90%", down: true, expr: "smile_closed", prop: "chin", look: 0.15, light: "lamp", fx: "question", lv: 0.5 },
      ][i];
      return {
        set: "garage", beat: i, light: spec.light, steady: true,
        cam: CAM.fit([0.15, 0.95, -1.6], { w: 2.9, a0: -7 + i * 2, a1: -7 + i * 2, elev: 7, dy: 0.7 }),
        act: (S, u, f) => {
          H.screen.draw({ curve: path(spec.d, spec.r), t: 1, label: spec.label, down: spec.down, ck: i, line: spec.down ? "#e0443e" : "#5fd38a" });
          H.glass.level(spec.lv);
          S.actor("dee", { x: 0.6, z: -0.7, mode: "sit", expr: spec.expr, prop: spec.prop, look: spec.look });
          if (spec.fx === "stars") S.fx("stars", { x: 0.68, y: 1.8, z: -0.5, w: 0.5, h: 0.45 });
          else S.fx(spec.fx, { x: 0.68, y: 1.8, z: -0.5, w: 0.4, h: 0.45 });
        },
      };
    }),
  };
};
