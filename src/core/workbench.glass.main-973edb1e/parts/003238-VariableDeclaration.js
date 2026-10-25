var x6c,
  Irb,
  AGs,
  RGs,
  _8n,
  b8n,
  LGi,
  xrb,
  OGi,
  KEe,
  Arb,
  FGi,
  Rrb = L({
    "sphere-proof.ts"() {
      "use strict";

      E(), o8n(), x6c = Math.PI / 6, Irb = 1.17, AGs = -1.24, RGs = .79, _8n = 3.24, b8n = 48, LGi = 160, xrb = .001, OGi = .18, KEe = ziE([-.5, .6, .62]), Arb = [...[0, 1, 2, 3, 4, 5].map(t => {
        const e = t * x6c;
        return {
          center: [0, 0, 0],
          a: [Math.sin(e), 0, Math.cos(e)],
          b: [0, 1, 0],
          isEquator: !1
        };
      }), ...[-2, -1, 0, 1, 2].map(t => {
        const e = t * x6c,
          n = Math.cos(e);
        return {
          center: [0, Math.sin(e), 0],
          a: [0, 0, n],
          b: [n, 0, 0],
          isEquator: t === 0
        };
      })], FGi = null;
    }
  });
function ViE(t, e, n, i) {
  const r = viE(t),
    s = KiE(e),
    o = d6c(TGs(t), n),
    a = n / 2,
    l = i.map(h => h + (1 - h) * Mrb),
    c = h => {
      const p = h[0] * KEe[0] + h[1] * KEe[1] + h[2] * KEe[2],
        f = OGi + (1 - OGi) * Math.max(0, p);
      return erE(l.map(g => g * f));
    },
    u = h => [a + o * h[0], a - o * h[1]],
    d = r.kind === "mesh" ? YiE(r, s, u, c) : XiE(r.balls, s, u, o, c);
  return {
    baseFill: c([0, 0, 1]),
    faces: d
  };
}
function KiE(t) {
  const [e, n] = [Math.cos(t.yaw * brn), Math.sin(t.yaw * brn)],
    [i, r] = [Math.cos(t.pitch * brn), Math.sin(t.pitch * brn)],
    [s, o] = [Math.cos(t.roll * brn), Math.sin(t.roll * brn)];
  return ([a, l, c]) => {
    const u = a * e + c * n,
      d = c * e - a * n,
      h = l * i - d * r,
      p = l * r + d * i;
    return [u * s - h * o, u * o + h * s, p];
  };
}
function YiE(t, e, n, i) {
  const r = t.vertices.map(e),
    s = [],
    o = new Map();
  for (const a of t.faces) {
    const [l, c, u] = vrb(r, a.corners),
      d = Math.hypot(l, c, u);
    if (d === 0 || u <= Drb * d) continue;
    const h = i([l / d, c / d, u / d]),
      p = a.corners.flatMap(g => n(r[g]));
    if (a.isBounding) {
      Prb(o, h, p);
      continue;
    }
    const f = a.corners.reduce((g, _) => g + r[_][2], 0) / a.corners.length;
    s.push({
      polygon: p,
      fill: h,
      depth: f
    });
  }
  return s.sort((a, l) => a.depth - l.depth), [...QiE(s), ...[...o].map(([a, l]) => A6c(l, a))];
}
function XiE(t, e, n, i, r) {
  const s = t.map(l => ({
      center: e(l.center),
      radius: l.radius
    })),
    o = s.map((l, c) => c).sort((l, c) => s[l].center[2] + s[l].radius - (s[c].center[2] + s[c].radius)),
    a = PGs / i;
  return o.flatMap(l => {
    const {
        center: c,
        radius: u
      } = s[l],
      d = s.filter((_, b) => b !== l && s[b].radius > a),
      h = _ => d.some(b => _.every(y => JiE(y, b.center) < (b.radius - a) ** 2)),
      p = (_, b) => [c[0] + u * Math.sin(_) * Math.cos(b), c[1] + u * Math.sin(_) * Math.sin(b), c[2] + u * Math.cos(_)],
      f = ZiE(u * i),
      g = new Map();
    for (let _ = 0; _ < BGi; _++) {
      const b = _ / BGi * (Math.PI / 2),
        y = (_ + 1) / BGi * (Math.PI / 2),
        S = _ === BGi - 1 ? f : 1;
      for (let k = 0; k < UGi; k++) {
        const w = k / UGi * 2 * Math.PI,
          T = (k + 1) / UGi * 2 * Math.PI,
          I = [...(_ === 0 ? [p(0, 0)] : [p(b, w)]), ...Array.from({
            length: S + 1
          }, (N, O) => p(y, w + (T - w) * O / S)), ...(_ === 0 ? [] : [p(b, T)])];
        if (h(I)) continue;
        const A = (b + y) / 2,
          P = (w + T) / 2,
          M = r([Math.sin(A) * Math.cos(P), Math.sin(A) * Math.sin(P), Math.cos(A)]);
        Prb(g, M, I.flatMap(n));
      }
    }
    return [...g].map(([_, b]) => A6c(b, _));
  });
}
function QiE(t) {
  const e = [];
  let n = 0;
  for (let i = 1; i <= t.length; i++) i < t.length && t[i].fill === t[n].fill || (e.push(A6c(t.slice(n, i).map(r => r.polygon), t[n].fill)), n = i);
  return e;
}
function Prb(t, e, n) {
  const i = t.get(e);
  i == null ? t.set(e, [n]) : i.push(n);
}
function A6c(t, e) {
  return {
    d: T6c(t),
    fill: e
  };
}
function ZiE(t) {
  if (t <= PGs) return 1;
  const e = 2 * Math.acos(1 - PGs / t);
  return Math.max(1, Math.ceil(2 * Math.PI / UGi / e));
}
function JiE(t, e) {
  return (t[0] - e[0]) ** 2 + (t[1] - e[1]) ** 2 + (t[2] - e[2]) ** 2;
}
function erE(t) {
  const e = n => Math.round(Math.min(1, Math.max(0, n)) * 255).toString(16).padStart(2, "0");
  return `#${t.map(e).join("")}`;
}
var Mrb,
  Drb,
  BGi,
  UGi,
  PGs,
  brn,
  trE = L({
    "flat-proof.ts"() {
      "use strict";

      E(), AiE(), Erb(), u6c(), f6c(), Rrb(), Mrb = .4, Drb = 1e-9, BGi = 6, UGi = 24, PGs = .004, brn = Math.PI / 180;
    }
  });
function Uw(t, e, n = []) {
  return {
    tag: t,
    attrs: e,
    children: n
  };
}
function R6c(t, e, n, i) {
  return Uw("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    id: e,
    width: n,
    height: n,
    viewBox: `0 0 ${t} ${t}`
  }, i);
}
function Nrb(t) {
  let e = "";
  for (const [n, i] of Object.entries(t.attrs)) e += ` ${n}="${String(i).replace(Orb, r => Frb[r])}"`;
  return Lrb.has(t.tag) ? `<${t.tag}${e}/>` : `<${t.tag}${e}>${t.children.map(Nrb).join("")}</${t.tag}>`;
}
var Lrb,
  Orb,
  Frb,
  MGs = L({
    "svg-node.ts"() {
      "use strict";

      E(), Lrb = new Set(["path", "use", "rect", "stop", "circle"]), Orb = /[&<>"]/g, Frb = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
      };
    }
  });
function nrE(t, e, n, i = {}) {
  const r = Math.max(8, Math.round(n * t.zoom / M6c)),
    s = Math.max(r, P6c),
    o = Brb(t.quat, Urb(n, t.zoom)),
    {
      body: a,
      eyes: l
    } = $rb(t.body, o, s, t.eyes),
    [c, u, d, h] = Wrb(t, n, r, s),
    p = `matrix(${NGs(c)} 0 0 ${NGs(u)} ${NGs(d)} ${NGs(h)})`,
    f = i.isProof === !0 ? ViE(t.body, o, s, e.ink) : null;
  if (t.glow != null) {
    const b = arE(t.glow, s);
    return {
      size: n,
      sprite: s,
      transform: p,
      body: a,
      bodyFill: b,
      eyes: [],
      eyeFill: null,
      proof: f
    };
  }
  const g = e.cutout ? null : DOc(e),
    _ = t.eyes == null ? [] : l;
  return {
    size: n,
    sprite: s,
    transform: p,
    body: a,
    bodyFill: MOc(e),
    eyes: _,
    eyeFill: g,
    proof: f
  };
}
function irE(t, e) {
  const n = Math.max(8, Math.round(e * t.zoom / M6c)),
    i = Math.max(n, P6c),
    r = Brb(t.quat, Urb(e, t.zoom)),
    {
      body: s,
      eyes: o
    } = $rb(t.body, r, i, t.eyes),
    [a, l, c, u] = Wrb(t, e, n, i),
    d = ([h, p]) => [a * h + c, l * p + u];
  return {
    center: [a * i / 2 + c, l * i / 2 + u],
    radius: t.zoom * e / 2,
    body: s.flatMap(Grb).map(h => h.map(d)),
    eyes: t.eyes == null ? [] : o.flatMap(Grb).map(h => h.map(d))
  };
}
function rrE(t, e, n = t.size) {
  const i = t.sprite,
    r = `${e}-body`,
    s = {
      maskUnits: "userSpaceOnUse",
      x: 0,
      y: 0,
      width: i,
      height: i
    },
    o = h => t.eyes.map(p => Uw("path", {
      d: p,
      fill: h
    })),
    a = t.body.map(h => Uw("path", {
      d: h
    })),
    l = [Uw("g", {
      id: r
    }, a)];
  let c = {};
  const u = [];
  t.eyes.length > 0 && t.eyeFill == null ? (l.push(Uw("mask", {
    id: `${e}-holes`,
    ...s
  }, [Uw("rect", {
    width: i,
    height: i,
    fill: "#fff"
  }), ...o("#000")])), c = {
    mask: `url(#${e}-holes)`
  }) : t.eyes.length > 0 && t.eyeFill != null && (l.push(Uw("mask", {
    id: `${e}-inside`,
    ...s
  }, [Uw("use", {
    href: `#${r}`,
    fill: "#fff"
  })])), u.push(Uw("g", {
    mask: `url(#${e}-inside)`
  }, o(t.eyeFill))));
  let d;
  if (t.proof != null) l.push(Uw("clipPath", {
    id: `${e}-solid`
  }, a)), d = Uw("g", {
    "clip-path": `url(#${e}-solid)`,
    ...c
  }, [Uw("use", {
    href: `#${r}`,
    fill: t.proof.baseFill
  }), ...t.proof.faces.map(h => Uw("path", {
    d: h.d,
    fill: h.fill
  }))]);else if (typeof t.bodyFill == "string") d = Uw("use", {
    href: `#${r}`,
    fill: t.bodyFill,
    ...c
  });else {
    const {
      cx: h,
      cy: p,
      r: f,
      stops: g
    } = t.bodyFill;
    l.push(Uw("radialGradient", {
      id: `${e}-glow`,
      gradientUnits: "userSpaceOnUse",
      cx: h,
      cy: p,
      r: f
    }, g.map(_ => Uw("stop", {
      offset: _.offset,
      "stop-color": _.color
    })))), d = Uw("use", {
      href: `#${r}`,
      fill: `url(#${e}-glow)`,
      ...c
    });
  }
  return R6c(t.size, e, n, [Uw("defs", {}, l), Uw("g", {
    transform: t.transform
  }, [d, ...u])]);
}
function Brb(t, e = 0) {
  const n = s8n(t),
    [i, r, s] = $tb(n[8] >= 0 ? n : [-n[0], n[1], -n[2], -n[3], n[4], -n[5], -n[6], n[7], -n[8]]),
    o = a => e > 0 ? Math.round(a / e) * e : a;
  return {
    yaw: jrb(o(r * jGi)),
    pitch: jrb(o(i * jGi)),
    roll: o(s * jGi)
  };
}
function Urb(t, e) {
  const n = zrb / Math.max(t * e / 2, 1) * jGi;
  return 2 ** Math.floor(Math.log2(n));
}
function jrb(t) {
  const e = (t % 180 + 180) % 180;
  return Math.abs(e - 90) >= .5 ? t : t + (e <= 90 ? 89.5 - e : 90.5 - e);
}
function $rb(t, e, n, i) {
  const r = i == null ? [] : oiE(TGs(t), e, n, OnE(t, i));
  return {
    body: srE(t, e, n),
    eyes: r.map(s => T6c([s]))
  };
}
function srE(t, e, n) {
  const i = `${t} ${n} ${e.yaw} ${e.pitch} ${e.roll}`,
    r = yrn.get(i);
  if (r != null) return yrn.delete(i), yrn.set(i, r), r;
  const s = orE(nrb(TGs(t), e, n));
  yrn.set(i, s), LGs += Hrb(s);
  for (const [o, a] of yrn) {
    if (LGs <= qrb) break;
    yrn.delete(o), LGs -= Hrb(a);
  }
  return s;
}
function Hrb(t) {
  return t.reduce((e, n) => e + n.length, 0);
}
function orE(t) {
  if (t.length === 1) return [T6c(t)];
  const e = RiE(t);
  return e === "" ? [] : [e];
}
function Wrb(t, e, n, i) {
  const r = e / 2,
    s = r + t.offset[0] * t.zoom * r,
    o = r - t.offset[1] * t.zoom * r,
    a = o - t.squashAnchor * t.zoom * r,
    [l, c] = t.squash,
    u = n / i;
  return [l * u, c * u, s - l * n / 2, a + c * (o - n / 2 - a)];
}
function Grb(t) {
  const e = [];
  for (const n of t.split("Z")) {
    const i = n.replace("M", " ").trim().split(/\s+/).filter(s => s !== "").map(Number);
    if (i.length < 6) continue;
    const r = [];
    for (let s = 0; s + 1 < i.length; s += 2) r.push([i[s], i[s + 1]]);
    e.push(r);
  }
  return e;
}
function arE(t, e) {
  const n = e / 2;
  return {
    cx: n,
    cy: n,
    r: n,
    stops: [{
      offset: 0,
      color: DGs(t.inner)
    }, {
      offset: .42 + t.midT * .16,
      color: DGs(t.mid)
    }, {
      offset: .93,
      color: DGs(t.rim)
    }, {
      offset: 1,
      color: DGs(t.rim)
    }]
  };
}
function DGs(t) {
  return `rgb(${Math.round(t[0] * 255)}, ${Math.round(t[1] * 255)}, ${Math.round(t[2] * 255)})`;
}
function NGs(t) {
  return Math.round(t * 1e6) / 1e6;
}
var P6c,
  M6c,
  jGi,
  qrb,
  zrb,
  yrn,
  LGs,
  Vrb = L({
    "flat-svg.ts"() {
      "use strict";

      E(), WnE(), trE(), Erb(), NOc(), o8n(), u6c(), f6c(), MGs(), P6c = 144, M6c = 184 / 256, jGi = 180 / Math.PI, qrb = 16e6, zrb = .6, yrn = new Map(), LGs = 0;
    }
  });
function lrE(t) {
  return Array.from({
    length: t
  }, (e, n) => n / t * YEe);
}
function crE(t, e) {
  return t.flatMap(n => n.map(([i, r]) => OGs(e, i, r)));
}
function urE(t) {
  const e = t.flat().sort((n, i) => n - i);
  return e.filter((n, i) => i === 0 || n - e[i - 1] > Zrb);
}
function drE(t, e, n) {
  const i = SrE(t, e),
    r = wrE(n.map(s => krE(i, e, s)));
  return n.map((s, o) => [e[0] + Math.cos(s) * r[o], e[1] + Math.sin(s) * r[o]]);
}
function hrE(t, e, n) {
  const [i, r] = e;
  return Array.from({
    length: n
  }, (s, o) => {
    const a = o / n * YEe,
      l = Math.cos(a),
      c = Math.sin(a),
      u = i === 0 || r === 0 ? 0 : 1 / Math.hypot(l / i, c / r);
    return [t[0] + l * u, t[1] + c * u];
  });
}
function prE(t, e, n) {
  const i = t.map(([r, s]) => ({
    angle: OGs(e, r, s),
    reach: Math.hypot(r - e[0], s - e[1])
  })).sort((r, s) => r.angle - s.angle);
  return n.map(r => {
    const s = CrE(i, r);
    return [e[0] + Math.cos(r) * s, e[1] + Math.sin(r) * s];
  });
}
function mrE(t) {
  const e = yrE(t) < 0 ? [...t].reverse() : t,
    n = TrE(e, Yrb(e)),
    i = n == null ? e : [n.point, ...e.slice(n.edge + 1), ...e.slice(0, n.edge + 1)],
    r = [0];
  for (let o = 0; o < i.length; o++) {
    const [a, l] = i[o],
      [c, u] = i[(o + 1) % i.length];
    r.push(r[o] + Math.hypot(c - a, u - l));
  }
  const s = r[i.length] ?? 0;
  return {
    points: i,
    stations: r.map(o => s === 0 ? 0 : o / s)
  };
}
function frE({
  points: t,
  stations: e
}, n) {
  if (t.length === 0) return [];
  let i = 0;
  return n.map(r => {
    for (; i < t.length - 1 && e[i + 1] < r;) i++;
    const [s, o] = t[i],
      [a, l] = t[(i + 1) % t.length],
      c = e[i + 1] - e[i],
      u = c === 0 ? 0 : (r - e[i]) / c;
    return [s + (a - s) * u, o + (l - o) * u];
  });
}
function grE(t) {
  return Array.from({
    length: t
  }, (e, n) => n / t);
}
function vrE(t) {
  const e = t.flat().filter(n => n < 1).sort((n, i) => n - i);
  return e.filter((n, i) => i === 0 || n - e[i - 1] > Jrb);
}
function Krb(t) {
  const e = t.reduce((i, r) => i + r.weight, 0),
    [n] = t;
  return n == null || e === 0 ? [] : n.outline.map((i, r) => {
    let s = 0,
      o = 0;
    for (const {
      outline: a,
      weight: l
    } of t) s += a[r][0] * l, o += a[r][1] * l;
    return [s / e, o / e];
  });
}
function _rE(t, e, n) {
  return t.map(([i, r], s) => [i + (e[s][0] - i) * n, r + (e[s][1] - r) * n]);
}
function brE(t, e) {
  return Array.from({
    length: e
  }, () => [t[0], t[1]]);
}
function Yrb(t) {
  if (t.length === 0) return [0, 0];
  let e = 0,
    n = 0;
  for (const [i, r] of t) e += i, n += r;
  return [e / t.length, n / t.length];
}
function Xrb(t) {
  return t.length === 0 ? "" : `M${t.map(([e, n]) => `${Qrb(e)} ${Qrb(n)}`).join("L")}Z`;
}
function yrE(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) {
    const [i, r] = t[n],
      [s, o] = t[(n + 1) % t.length];
    e += i * o - s * r;
  }
  return e / 2;
}
function SrE(t, e) {
  const n = Array.from({
    length: hpt
  }, () => []);
  for (const i of t) for (let r = 0; r < i.length; r++) {
    const s = i[r],
      o = i[(r + 1) % i.length],
      a = OGs(e, s[0], s[1]);
    let l = OGs(e, o[0], o[1]) - a;
    l > Math.PI && (l -= YEe), l < -Math.PI && (l += YEe);
    const c = Math.floor((l < 0 ? a + l : a) / YEe * hpt) - 1,
      u = Math.floor((l < 0 ? a : a + l) / YEe * hpt) + 1;
    for (let d = c; d <= u; d++) n[(d % hpt + hpt) % hpt].push([s, o]);
  }
  return n;
}
function krE(t, [e, n], i) {
  const r = Math.cos(i),
    s = Math.sin(i);
  let o = Number.NaN;
  for (const [[a, l], [c, u]] of t[Math.floor(i / YEe * hpt) % hpt]) {
    const d = c - a,
      h = u - l,
      p = r * h - s * d;
    if (Math.abs(p) < 1e-12) continue;
    const f = a - e,
      g = l - n,
      _ = (f * h - g * d) / p,
      b = (f * s - g * r) / p;
    _ >= 0 && b >= -D6c && b <= 1 + D6c && !(_ <= o) && (o = _);
  }
  return o;
}
function OGs(t, e, n) {
  const i = Math.atan2(n - t[1], e - t[0]);
  return i < 0 ? i + YEe : i;
}
function wrE(t) {
  const e = t.length,
    n = t.flatMap((i, r) => Number.isNaN(i) ? [] : [r]);
  return n.length === 0 ? t.map(() => 0) : t.map((i, r) => {
    if (!Number.isNaN(i)) return i;
    const s = n.find(l => l > r) ?? n[0] + e,
      o = [...n].reverse().find(l => l < r) ?? (n.at(-1) ?? 0) - e,
      a = (r - o) / (s - o);
    return t[(o + e) % e] * (1 - a) + t[s % e] * a;
  });
}
function CrE(t, e) {
  const n = t.length;
  if (n === 0) return 0;
  let i = t.findIndex(l => l.angle >= e);
  i < 0 && (i = 0);
  const r = t[i],
    s = t[(i - 1 + n) % n],
    o = (r.angle - s.angle + YEe) % YEe;
  if (o === 0) return r.reach;
  const a = (e - s.angle + YEe) % YEe / o;
  return s.reach + (r.reach - s.reach) * a;
}
function TrE(t, [e, n]) {
  let i = null;
  for (let r = 0; r < t.length; r++) {
    const [s, o] = t[r],
      [a, l] = t[(r + 1) % t.length];
    if (o === l || (o - n) * (l - n) > 0) continue;
    const c = s + (n - o) / (l - o) * (a - s);
    c >= e && (i == null || c > i.point[0]) && (i = {
      edge: r,
      point: [c, n]
    });
  }
  return i;
}
function Qrb(t) {
  return String(Math.round(t * 100) / 100);
}
var YEe,
  D6c,
  Zrb,
  Jrb,
  hpt,
  esb = L({
    "outline.ts"() {
      "use strict";

      E(), YEe = Math.PI * 2, D6c = 1e-9, Zrb = 1e-7, Jrb = 1e-7, hpt = 720;
    }
  });
function ErE(t, e) {
  const n = t.length;
  let i = -1;
  for (let a = 0; a < n && i < 0; a++) t[a][2] <= 0 && t[(a + 1) % n][2] > 0 && (i = a);
  if (i < 0) return n === 0 || t[0][2] <= 0 ? null : t.map(([a, l]) => ({
    kind: "line",
    to: [a, l]
  }));
  const r = [];
  let s = [1, 0],
    o = null;
  for (let a = 0; a < n; a++) {
    const l = t[(i + a) % n],
      c = t[(i + a + 1) % n],
      u = l[2] > 0,
      d = c[2] > 0;
    if (u && d) r.push({
      kind: "line",
      to: [c[0], c[1]]
    });else if (u) o = nsb(l, c), r.push({
      kind: "line",
      to: o
    });else if (d) {
      const h = nsb(l, c);
      o === null ? s = h : r.push(isb(o, h, e)), r.push({
        kind: "line",
        to: [c[0], c[1]]
      });
    }
  }
  return o !== null && r.push(isb(o, s, e)), r;
}
function IrE(t, e) {
  const n = ArE(t, e),
    i = n.length;
  if (n.every(l => l.isInside)) return t;
  let r = -1;
  for (let l = 0; l < i && r < 0; l++) n[l].isInside && !n[(l + i - 1) % i].isInside && (r = l);
  if (r < 0) {
    const l = n.reduce((c, u) => c + u.sweep, 0);
    return Math.abs(l) > Math.PI ? $Gi(e, Math.sign(l)) : null;
  }
  const s = [];
  let o = null,
    a = 0;
  for (let l = 0; l < i; l++) {
    const c = n[(r + l) % i];
    c.isInside ? (o !== null && s.push({
      kind: "arc",
      to: c.from,
      radii: e,
      sweep: a
    }), o = null, s.push(c.segment)) : (o === null && (o = c.from, a = 0), a += c.sweep);
  }
  return o !== null && s.push({
    kind: "arc",
    to: n[r].from,
    radii: e,
    sweep: a
  }), s;
}
function xrE(t, e) {
  const n = a => a.kind === "arc" && a.radii[0] === t[0] && a.radii[1] === t[1],
    i = [],
    r = [],
    s = [],
    o = [];
  for (const a of e) {
    const l = a.findIndex(n);
    if (l < 0) {
      i.push(a);
      continue;
    }
    let c = a[l].to,
      u = [],
      d = c;
    for (let h = 1; h <= a.length; h++) {
      const p = a[(l + h) % a.length];
      n(p) ? (s.push({
        from: d,
        sweep: p.sweep
      }), o.push(d, p.to), u.length > 0 && r.push(MrE(c, u)), u = [], c = p.to) : u.push(p), d = p.to;
    }
  }
  return s.length === 0 ? [$Gi(t, 1), ...i] : [...LrE([...r, ...DrE(t, s, o)]), ...i];
}
function $Gi(t, e) {
  return [{
    kind: "arc",
    to: [-t[0], 0],
    radii: t,
    sweep: e * Math.PI
  }, {
    kind: "arc",
    to: [t[0], 0],
    radii: t,
    sweep: e * Math.PI
  }];
}
function tsb(t, e) {
  const n = Math.cos(e),
    i = Math.sin(e),
    r = 1 / Math.sqrt(n * n / (t[0] * t[0]) + i * i / (t[1] * t[1]));
  return [r * n, r * i];
}
function nsb(t, e) {
  const n = t[2] / (t[2] - e[2]),
    i = t[0] + (e[0] - t[0]) * n,
    r = t[1] + (e[1] - t[1]) * n,
    s = Math.sqrt(i * i + r * r);
  return [i / s, r / s];
}
function isb(t, e, n) {
  const i = ssb(Math.atan2(e[1], e[0]) - n) - ssb(Math.atan2(t[1], t[0]) - n);
  return {
    kind: "arc",
    to: e,
    radii: osb,
    sweep: i
  };
}
function ArE(t, e) {
  const n = 1 / (e[0] * e[0]),
    i = 1 / (e[1] * e[1]),
    r = a => n * a[0] * a[0] + i * a[1] * a[1] - 1,
    s = [];
  let o = t[t.length - 1].to;
  for (const a of t) {
    if (a.kind === "line") {
      const l = RrE(o, a.to, n, i);
      let c = o;
      for (let u = 0; u <= l.length; u++) {
        const d = u === 0 ? 0 : l[u - 1],
          h = u === l.length ? 1 : l[u],
          p = u === l.length ? a.to : rsb(o, a.to, h);
        s.push({
          from: c,
          segment: {
            kind: "line",
            to: p
          },
          sweep: Math.atan2(c[0] * p[1] - c[1] * p[0], c[0] * p[0] + c[1] * p[1]),
          isInside: r(rsb(o, a.to, (d + h) / 2)) < 0
        }), c = p;
      }
    } else {
      const l = a.radii[0],
        c = Math.atan2(o[1], o[0]),
        u = PrE(l, c, a.sweep, n, i);
      let d = o;
      for (let h = 0; h <= u.length; h++) {
        const p = h === 0 ? 0 : u[h - 1],
          f = h === u.length ? 1 : u[h],
          g = c + a.sweep * f,
          _ = h === u.length ? a.to : [l * Math.cos(g), l * Math.sin(g)],
          b = c + a.sweep * (p + f) / 2,
          y = a.sweep * (f - p);
        s.push({
          from: d,
          segment: {
            kind: "arc",
            to: _,
            radii: a.radii,
            sweep: y
          },
          sweep: y,
          isInside: r([l * Math.cos(b), l * Math.sin(b)]) < 0
        }), d = _;
      }
    }
    o = a.to;
  }
  return s;
}
function RrE(t, e, n, i) {
  const r = e[0] - t[0],
    s = e[1] - t[1],
    o = n * r * r + i * s * s,
    a = n * t[0] * r + i * t[1] * s,
    l = n * t[0] * t[0] + i * t[1] * t[1] - 1,
    c = a * a - o * l;
  if (o === 0 || c <= 0) return [];
  const u = Math.sqrt(c),
    d = -(a + (a < 0 ? -u : u));
  return [d / o, l / d].filter(h => h > 0 && h < 1).sort((h, p) => h - p);
}
function PrE(t, e, n, i, r) {
  if (i === r || n === 0) return [];
  const s = (1 / (t * t) - r) / (i - r);
  if (!(s > 0 && s < 1)) return [];
  const o = Math.acos(Math.sqrt(s)),
    a = [];
  for (const l of [o, -o, Math.PI - o, Math.PI + o]) {
    const u = (n > 0 ? HGi(l - e) : HGi(e - l)) / Math.abs(n);
    u > 0 && u < 1 && a.push(u);
  }
  return a.sort((l, c) => l - c);
}
function MrE(t, e) {
  const n = [t, ...e.map(r => r.to)],
    i = e.map((r, s) => r.kind === "line" ? {
      kind: "line",
      to: n[s]
    } : {
      ...r,
      to: n[s],
      sweep: -r.sweep
    }).reverse();
  return {
    from: n[n.length - 1],
    to: t,
    segments: i
  };
}
function DrE(t, e, n) {
  const i = n.map(s => ({
      point: s,
      angle: HGi(Math.atan2(s[1], s[0]))
    })).sort((s, o) => s.angle - o.angle),
    r = [];
  for (let s = 0; s < i.length; s++) {
    const o = i[s],
      a = i[(s + 1) % i.length],
      l = s + 1 < i.length ? a.angle - o.angle : a.angle + 2 * Math.PI - o.angle;
    if (l <= 0) continue;
    const c = o.angle + l / 2;
    e.reduce((u, d) => u + NrE(d, c), 0) === 0 && r.push({
      from: o.point,
      to: a.point,
      segments: [{
        kind: "arc",
        to: a.point,
        radii: t,
        sweep: l
      }]
    });
  }
  return r;
}
function NrE(t, e) {
  const n = Math.atan2(t.from[1], t.from[0]);
  return (t.sweep > 0 ? HGi(e - n) : HGi(n - e)) < Math.abs(t.sweep) ? Math.sign(t.sweep) : 0;
}
function LrE(t) {
  const e = s => `${s[0]} ${s[1]}`,
    n = new Map();
  for (const s of t) {
    const o = n.get(e(s.from));
    o === void 0 ? n.set(e(s.from), [s]) : o.push(s);
  }
  const i = new Set(),
    r = [];
  for (const s of t) {
    const o = [];
    let a = s;
    for (; a !== void 0 && !i.has(a);) i.add(a), o.push(...a.segments), a = n.get(e(a.to))?.find(l => !i.has(l));
    o.length > 0 && r.push(o);
  }
  return r;
}
function rsb(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function ssb(t) {
  return t - 2 * Math.PI * Math.round(t / (2 * Math.PI));
}
function HGi(t) {
  const e = t % (2 * Math.PI);
  return e < 0 ? e + 2 * Math.PI : e;
}
var osb,
  OrE = L({
    "sphere-clip.ts"() {
      "use strict";

      E(), osb = [1, 1];
    }
  });
function FrE(t, e, n) {
  const i = {
      field: t,
      tolerance: n,
      root: n.deviation * .001,
      reach: e.step * Math.hypot(e.nx, e.ny)
    },
    r = [];
  for (const s of BrE(i, e)) {
    const o = $rE(UrE(i, s), n);
    o.length >= 3 && r.push(o);
  }
  return r;
}
function BrE(t, e) {
  const {
      field: n
    } = t,
    {
      x0: i,
      y0: r,
      step: s,
      nx: o,
      ny: a
    } = e,
    l = o + 1,
    c = new Float64Array(l * (a + 1));
  for (let k = 0; k <= a; k++) for (let w = 0; w <= o; w++) c[k * l + w] = n(i + w * s, r + k * s);
  const u = 2 * l * (a + 1),
    d = new Int32Array(u).fill(-1),
    h = new Map(),
    p = k => {
      const w = h.get(k);
      if (w !== void 0) return w;
      const T = k >> 1,
        I = k & 1 ? T + l : T + 1,
        A = i + T % l * s,
        P = r + Math.floor(T / l) * s,
        M = i + I % l * s,
        N = r + Math.floor(I / l) * s,
        O = asb(t, A, P, c[T], M, N, c[I]),
        U = [A + (M - A) * O, P + (N - P) * O];
      return h.set(k, U), U;
    },
    f = [0, 0, 0, 0],
    g = [0, 0, 0, 0],
    _ = [],
    b = [];
  for (let k = 0; k < a; k++) for (let w = 0; w < o; w++) {
    const T = k * l + w;
    f[0] = T, f[1] = T + 1, f[2] = T + 1 + l, f[3] = T + l, g[0] = 2 * T, g[1] = 2 * (T + 1) + 1, g[2] = 2 * (T + l), g[3] = 2 * T + 1, _.length = 0, b.length = 0;
    for (let I = 0; I < 4; I++) {
      const A = c[f[I]] < 0,
        P = c[f[I + 1 & 3]] < 0;
      A !== P && (_.push(g[I]), b.push(A));
    }
    if (_.length === 2) {
      const I = b[0] ? 0 : 1;
      d[_[I]] = _[1 - I];
    } else if (_.length === 4) {
      const I = n(i + (w + .5) * s, r + (k + .5) * s) < 0;
      for (let A = 0; A < 4; A++) b[A] && (d[_[A]] = _[A + (I ? 1 : 3) & 3]);
    }
  }
  const y = [],
    S = new Uint8Array(u);
  for (let k = 0; k < u; k++) {
    if (d[k] < 0 || S[k]) continue;
    const w = [];
    let T = k;
    for (; T >= 0 && !S[T];) S[T] = 1, w.push(p(T)), T = d[T];
    T === k && y.push(w);
  }
  return y;
}
function asb(t, e, n, i, r, s, o) {
  let a = 0,
    l = i,
    c = 1,
    u = o,
    d = 0,
    h = 0;
  for (let p = 0; p < usb; p++) {
    h = (a * u - c * l) / (u - l);
    const f = t.field(e + (r - e) * h, n + (s - n) * h);
    if (Math.abs(f) <= t.root || c - a <= 1e-15) break;
    f < 0 == u < 0 ? (c = h, u = f, d === -1 && (l /= 2), d = -1) : (a = h, l = f, d === 1 && (u /= 2), d = 1);
  }
  return h;
}
function UrE(t, e) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = e[i],
      s = e[(i + 1) % e.length];
    r[0] === s[0] && r[1] === s[1] || (n.push(r), N6c(t, r, s, 0, n));
  }
  return n;
}
function N6c(t, e, n, i, r) {
  const s = n[0] - e[0],
    o = n[1] - e[1],
    a = Math.sqrt(s * s + o * o);
  if (a === 0 || i >= hsb || r.length >= psb) return;
  const l = (e[0] + n[0]) / 2,
    c = (e[1] + n[1]) / 2,
    u = t.field(l, c);
  if (!Number.isFinite(u)) return;
  const d = u > 0 ? 1 : -1,
    h = -o / a * d,
    p = s / a * d,
    f = lsb(t, l, c, u, h, p);
  if (f === null || f <= t.tolerance.deviation / 2 && a <= t.tolerance.edge) return;
  const g = u > 0 ? jrE(t, l, c, u, h, p, f) : [l + h * f, c + p * f];
  N6c(t, e, g, i + 1, r), r.push(g), N6c(t, g, n, i + 1, r);
}
function jrE(t, e, n, i, r, s, o) {
  const a = [e + r * o, n + s * o],
    l = o * .001,
    c = t.field(e + l, n) - t.field(e - l, n),
    u = t.field(e, n + l) - t.field(e, n - l),
    d = Math.sqrt(c * c + u * u);
  if (d === 0) return a;
  const h = c * s - u * r < 0 ? -1 : 1,
    p = -u / d * h,
    f = c / d * h;
  if (p * r + f * s < msb) return a;
  const g = lsb(t, e, n, i, p, f);
  return g === null || g * (p * r + f * s) <= o ? a : [e + p * g, n + f * g];
}
function lsb(t, e, n, i, r, s) {
  if (i === 0) return 0;
  let o = 0,
    a = i;
  for (let l = 0; l < dsb; l++) {
    const c = o + Math.max(Math.abs(a), t.root);
    if (c > t.reach) return null;
    const u = e + r * c,
      d = n + s * c,
      h = t.field(u, d);
    if (h < 0 != i < 0) return o + (c - o) * asb(t, e + r * o, n + s * o, a, u, d, h);
    o = c, a = h;
  }
  return null;
}
function $rE(t, e) {
  const n = t.length;
  if (n < 4) return t;
  const i = new Uint8Array(n);
  let r = 0,
    s = -1;
  for (let a = 1; a < n; a++) {
    const l = csb(t[0], t[a]);
    l > s && (s = l, r = a);
  }
  i[0] = 1, i[r] = 1;
  const o = (a, l) => {
    if (l - a < 2) return;
    const c = t[a],
      u = t[l % n];
    let d = -1,
      h = a;
    for (let f = a + 1; f < l; f++) {
      const g = HrE(t[f], c, u);
      g > d && (d = g, h = f);
    }
    const p = d > e.deviation / 2;
    !p && Math.sqrt(csb(c, u)) <= e.edge || (p || (h = a + l >> 1), i[h] = 1, o(a, h), o(h, l));
  };
  return o(0, r), o(r, n), t.filter((a, l) => i[l] === 1);
}
function csb(t, e) {
  const n = e[0] - t[0],
    i = e[1] - t[1];
  return n * n + i * i;
}
function HrE(t, e, n) {
  const i = n[0] - e[0],
    r = n[1] - e[1],
    s = t[0] - e[0],
    o = t[1] - e[1],
    a = i * i + r * r,
    l = a > 0 ? Math.min(1, Math.max(0, (s * i + o * r) / a)) : 0,
    c = s - i * l,
    u = o - r * l;
  return Math.sqrt(c * c + u * u);
}
var usb,
  dsb,
  hsb,
  psb,
  msb,
  WrE = L({
    "sphere-contour.ts"() {
      "use strict";

      E(), usb = 60, dsb = 256, hsb = 24, psb = 2e4, msb = .2;
    }
  });
function GrE(t, e) {
  const n = Math.min(gsb, Math.max(0, Math.ceil(Math.log2(Math.max(e, 1))))),
    i = `${n}|${t.wid}|${t.oval.join()}|${t.ovalMix}|${t.pts.join()}`,
    r = jDt.get(i);
  if (r !== void 0) return jDt.delete(i), jDt.set(i, r), r;
  const s = KrE(qrE(t), fsb / 2 ** n);
  if (jDt.set(i, s), jDt.size > bsb) {
    const o = jDt.keys().next();
    o.done !== !0 && jDt.delete(o.value);
  }
  return s;
}
function qrE(t) {
  const [e, n] = t.oval,
    r = e > 1e-5 && n > 1e-5 ? t.ovalMix > 1e-4 ? Math.min(1, t.ovalMix) : YrE(0, .08, Math.min(e, n)) : 0,
    s = Math.max(0, t.pts.length - 1),
    o = new Float64Array(s * WGi);
  for (let a = 0; a < s; a++) {
    const [l, c] = t.pts[a],
      u = t.pts[a + 1][0] - l,
      d = t.pts[a + 1][1] - c,
      h = u * u + d * d;
    o.set([l, c, u, d, h > 0 ? 1 / h : 0], a * WGi);
  }
  return {
    segments: o,
    halfWidth: t.wid > 0 ? t.wid : -1,
    rx: e,
    ry: n,
    ellipseMix: r
  };
}
function zrE(t, e, n) {
  const i = VrE(t.segments, e, n) - t.halfWidth;
  if (t.ellipseMix === 0) return i;
  const r = e / t.rx,
    s = n / t.ry,
    o = (Math.sqrt(r * r + s * s) - 1) * Math.min(t.rx, t.ry);
  return i * (1 - t.ellipseMix) + o * t.ellipseMix;
}
function VrE(t, e, n) {
  let i = 1e6;
  for (let r = 0; r < t.length; r += WGi) {
    const s = e - t[r],
      o = n - t[r + 1],
      a = t[r + 2],
      l = t[r + 3],
      c = (s * a + o * l) * t[r + 4],
      u = c < 0 ? 0 : c > 1 ? 1 : c,
      d = s - a * u,
      h = o - l * u,
      p = d * d + h * h;
    p < i && (i = p);
  }
  return Math.sqrt(i);
}
function KrE(t, e) {
  let n = 1 / 0,
    i = 1 / 0,
    r = -1 / 0,
    s = -1 / 0,
    o = 1 / 0;
  const {
    segments: a,
    halfWidth: l
  } = t;
  if (l > 0 && t.ellipseMix < 1 && a.length > 0) {
    for (let d = 0; d < a.length; d += WGi) for (const [h, p] of [[a[d], a[d + 1]], [a[d] + a[d + 2], a[d + 1] + a[d + 3]]]) n = Math.min(n, h - l), i = Math.min(i, p - l), r = Math.max(r, h + l), s = Math.max(s, p + l);
    o = l;
  }
  if (t.ellipseMix > 0 && (n = Math.min(n, -t.rx), i = Math.min(i, -t.ry), r = Math.max(r, t.rx), s = Math.max(s, t.ry), o = Math.min(o, t.rx, t.ry)), !(r > n && s > i)) return [];
  const c = Math.max(Math.min(vsb, o / 3), Math.max(r - n, s - i) / _sb),
    u = {
      x0: n - 2 * c,
      y0: i - 2 * c,
      step: c,
      nx: Math.ceil((r - n) / c) + 4,
      ny: Math.ceil((s - i) / c) + 4
    };
  return FrE((d, h) => zrE(t, d, h), u, {
    deviation: e,
    edge: Math.sqrt(4 * e)
  });
}
function YrE(t, e, n) {
  const i = Math.min(1, Math.max(0, (n - t) / (e - t)));
  return i * i * (3 - 2 * i);
}
var fsb,
  gsb,
  vsb,
  _sb,
  bsb,
  WGi,
  jDt,
  XrE = L({
    "sphere-eye-shape.ts"() {
      "use strict";

      E(), WrE(), fsb = .02, gsb = 16, vsb = .015, _sb = 400, bsb = 512, WGi = 5, jDt = new Map();
    }
  });
function QrE(t, e, n, i = {}) {
  const r = t.zoom * n / 2,
    [s, o] = t.squash;
  if (r === 0 || s === 0 || o === 0) return {
    size: n,
    body: "",
    eyes: "",
    glow: null,
    proof: null
  };
  const a = [Math.abs(s), Math.abs(o)],
    l = n / 2 + r * t.offset[0],
    c = n / 2 - r * (t.squashAnchor * (1 - o) + t.offset[1]),
    u = p => `${ppt(l + p[0] * r)} ${ppt(c - p[1] * r)}`,
    d = p => p.map(f => L6c(f, u, Math.abs(r))).join(""),
    h = ysb(t, Math.abs(r));
  return {
    size: n,
    body: d(e.cutout ? xrE(a, h) : [$Gi(a, 1)]),
    eyes: e.cutout ? "" : d(h),
    glow: t.glow === null ? null : isE(t.glow, a, u, Math.abs(r)),
    proof: i.isProof === !0 ? rsE(t, e, a, u, r, n) : null
  };
}
function ysb(t, e) {
  if (t.eyes === null) return [];
  const n = s8n(t.quat),
    i = [Math.abs(t.squash[0]), Math.abs(t.squash[1])],
    r = i[0] < 1 || i[1] < 1,
    s = [];
  return t.eyes.forEach((o, a) => {
    for (const l of tsE(o, gOc[a], Rsb[a], n, e)) {
      const c = r ? IrE(l, i) : l;
      c !== null && s.push(c);
    }
  }), s;
}
function ZrE(t, e) {
  const n = t.zoom * e / 2,
    [i, r] = t.squash,
    s = [e / 2 + n * t.offset[0], e / 2 - n * (t.squashAnchor * (1 - r) + t.offset[1])],
    o = Math.abs(n),
    a = ([l, c]) => [s[0] + l * n, s[1] - c * n];
  return {
    center: s,
    radius: o,
    body: [hrE(s, [Math.abs(i) * o, Math.abs(r) * o], Psb)],
    eyes: ysb(t, o).map(l => JrE(l).map(a))
  };
}
function JrE(t) {
  const e = [];
  let n = t[t.length - 1]?.to ?? [0, 0];
  for (const i of t) {
    if (i.kind === "arc") {
      const r = Math.atan2(n[1], n[0]),
        s = Math.max(1, Math.ceil(Math.abs(i.sweep) / Msb));
      for (let o = 1; o < s; o++) e.push(tsb(i.radii, r + i.sweep * o / s));
    }
    e.push(i.to), n = i.to;
  }
  return e;
}
function esE(t, e, n = "grok-sphere", i = t.size) {
  const r = [],
    s = [];
  let o = MOc(e);
  if (t.glow?.halo != null && (r.push(B6c(`${n}-halo`, t.glow.halo.gradient)), s.push(Uw("path", {
    d: t.glow.halo.d,
    fill: `url(#${n}-halo)`,
    "fill-rule": "evenodd"
  }))), t.proof !== null ? (o = `url(#${n}-light)`, r.push(B6c(`${n}-light`, t.proof.light), Uw("clipPath", {
    id: `${n}-proof`
  }, [Uw("path", {
    d: t.body,
    "clip-rule": "evenodd"
  })]))) : t.glow !== null && (o = `url(#${n}-body)`, r.push(B6c(`${n}-body`, t.glow.body))), s.push(Uw("path", {
    d: t.body,
    fill: o,
    "fill-rule": "evenodd"
  })), t.eyes !== "" && s.push(Uw("path", {
    d: t.eyes,
    fill: DOc(e)
  })), t.proof !== null) {
    const a = t.proof.lines.filter(l => l.d !== "").map(l => Uw("path", {
      d: l.d,
      fill: "none",
      stroke: l.color,
      "stroke-width": ppt(l.width),
      "stroke-opacity": l.opacity
    }));
    s.push(Uw("g", {
      "clip-path": `url(#${n}-proof)`
    }, a));
  }
  return R6c(t.size, n, i, [...(r.length > 0 ? [Uw("defs", {}, r)] : []), ...s]);
}
function tsE(t, e, n, i, r) {
  const s = GrE(t, r * Math.max(1, t.lidY));
  if (s.length === 0) return [];
  const o = BXe(i, e.M),
    a = BXe(i, e.C),
    l = BXe(i, e.T),
    c = Math.atan2(o[1], o[0]),
    u = Math.cos(t.tilt),
    d = Math.sin(t.tilt),
    [h, p] = t.off,
    f = ([_, b]) => {
      const y = b * t.lidY,
        S = h + u * _ + d * y,
        k = p - d * _ + u * y,
        w = Math.sqrt(S * S + k * k),
        T = w > 1e-12 ? Math.sin(w) / w : 1,
        I = Math.cos(w);
      return [I * o[0] + T * (S * a[0] + k * l[0]), I * o[1] + T * (S * a[1] + k * l[1]), I * o[2] + T * (S * a[2] + k * l[2])];
    },
    g = [];
  for (const _ of s) {
    const b = _.map(f);
    n && b.reverse();
    const y = ErE(b, c);
    y !== null && g.push(y);
  }
  return g;
}
function nsE({
  M: t,
  T: e,
  C: n
}) {
  const i = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]];
  return i[0] * t[0] + i[1] * t[1] + i[2] * t[2] < 0;
}
function L6c(t, e, n) {
  let i = t[t.length - 1].to,
    r = `M${e(i)}`;
  for (const s of t) r += s.kind === "line" ? `L${e(s.to)}` : O6c(i, s, e, n), i = s.to;
  return `${r}Z`;
}
function O6c(t, e, n, i) {
  if (e.sweep === 0) return "";
  if (Math.abs(e.sweep) > H6c) {
    const s = e.sweep / 2,
      o = tsb(e.radii, Math.atan2(t[1], t[0]) + s);
    return O6c(t, {
      ...e,
      to: o,
      sweep: s
    }, n, i) + O6c(o, {
      ...e,
      sweep: s
    }, n, i);
  }
  return `A${`${ppt(e.radii[0] * i)} ${ppt(e.radii[1] * i)}`} 0 0 ${e.sweep > 0 ? 0 : 1} ${n(e.to)}`;
}