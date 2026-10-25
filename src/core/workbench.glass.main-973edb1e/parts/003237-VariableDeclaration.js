var m8n,
  Qib,
  Zib,
  f8n,
  n6c,
  i6c,
  r6c,
  Jib,
  s6c,
  o6c,
  a6c,
  vrn,
  EGs,
  PGi,
  erb,
  l6c,
  c6c,
  u6c = L({
    "bodies.ts"() {
      "use strict";

      E(), xGi(), YnE(), $ib(), m8n = Math.PI * 2, Qib = .36, Zib = .22, f8n = 4, n6c = 96, i6c = 64, r6c = 33, Jib = 40, s6c = .72, o6c = 16, a6c = 160, vrn = 180, EGs = 64, PGi = 1e-5, erb = {
        pebble: () => h8n(1.2167999999999999, "pebble"),
        bean: () => {
          const t = tiE("bean");
          return {
            size: 1.17,
            silhouette: {
              kind: "solid",
              samples: [],
              balls: t,
              isLoop: !1
            },
            seat: qib("bean", t)
          };
        },
        egg: () => h8n(1.17, "egg"),
        squircle: () => ({
          size: 1.17,
          silhouette: d8n(ZnE("squircle", .28, .11)),
          seat: {
            kind: "front",
            faceZ: .28
          }
        }),
        tablet: () => {
          const {
              x0: t,
              x1: e,
              y0: n,
              y1: i
            } = JOc("tablet"),
            r = (e - t) / 2 / qs,
            s = (i - n) / 2 / qs,
            o = Math.max(0, r - s);
          return {
            size: 1.3922999999999999,
            silhouette: {
              kind: "solid",
              samples: [],
              balls: Xib("tablet", "x"),
              isLoop: !1
            },
            seat: {
              kind: "wrapX",
              wrapR: s,
              wrapX0: -r + .02,
              wrapX1: r - .02,
              radiusAtX: a => {
                const l = Math.abs(a) - o;
                return l <= 0 ? s : Math.sqrt(Math.max(0, s * s - l * l));
              }
            }
          };
        },
        capsule: () => {
          const t = Xib("capsule", "y"),
            {
              y0: e,
              y1: n
            } = JOc("capsule"),
            i = -(n - qs) / qs,
            r = -(e - qs) / qs,
            {
              hx: s,
              hz: o
            } = eiE(t);
          return {
            size: 1.17,
            silhouette: {
              kind: "solid",
              samples: [],
              balls: t,
              isLoop: !1
            },
            seat: {
              kind: "wrap",
              wrapR: Math.max(.35, (s + o) * .5),
              wrapY0: i,
              wrapY1: r,
              eyeY: (i + r) * .5
            }
          };
        },
        cylinder: () => Hib("cylinder", (t, e) => (e + t) * .5),
        hex: () => p8n(1.2519, BDt(N3e("hex"))),
        gem: () => h8n(1.17, "gem"),
        crystal: () => ({
          size: 1.3805999999999998,
          silhouette: d8n(JnE()),
          seat: {
            kind: "front",
            faceZ: .64 * (Math.sqrt(3) / 2)
          }
        }),
        wedge: () => {
          const t = jib(60, 80),
            e = QOc(t.path),
            [n, i] = t.spanAt(t.top + (t.bottom - t.top) * .5),
            r = -(t.top - qs) / qs,
            s = -(t.bottom - qs) / qs;
          return {
            size: 1.3590719999999998,
            silhouette: d8n(e6c(e)),
            seat: {
              kind: "wrap",
              wrapR: Math.max(.2, (i - n) / 2 / qs),
              wrapY0: s,
              wrapY1: r,
              eyeY: r + (s - r) * .5,
              radiusAt: t6c(e)
            }
          };
        },
        shield: () => h8n(1.17, "shield"),
        dome: () => h8n(1.17, "dome"),
        arch: () => Hib("arch", (t, e) => t + (e - t) * .42),
        cloud: () => Gib(1.3455, BDt(N3e("cloud", 1)), .72),
        teardrop: () => {
          const t = ZOc(88, 48),
            e = QOc(t.path),
            [n, i] = t.spanAt(t.top + (t.bottom - t.top) * .62),
            r = -(t.bottom - qs) / qs,
            s = -(t.top - qs) / qs;
          return {
            size: 1.318122,
            silhouette: d8n(e6c(e)),
            seat: {
              kind: "wrap",
              wrapR: Math.max(.2, (i - n) / 2 / qs),
              wrapY0: r,
              wrapY1: s,
              eyeY: (r + s) * .5,
              radiusAt: t6c(e)
            }
          };
        },
        leaf: () => h8n(1.17, "leaf"),
        square: () => p8n(1.0413, BDt(N3e("square"))),
        starFlower: () => p8n(1.3922999999999999, iiE()),
        sparkle: () => p8n(1.521, BDt(N3e("sparkle"))),
        clover: () => p8n(1.0881, BDt(N3e("clover"))),
        heartChubby: () => Gib(1.3571999999999997, mib, .62),
        house: () => p8n(1.17, BDt(N3e("house"))),
        star6: () => Wib(1.4976, BDt(N3e("star6")), .3, .18)
      }, l6c = new Map(), c6c = null;
    }
  });
function trb(t) {
  return Array.from({
    length: t
  }, (e, n) => {
    const i = n / t * g8n;
    return {
      x: Math.cos(i),
      y: Math.sin(i)
    };
  });
}
function d6c(t, e) {
  return Math.max(srb, t.size) * (orb * e / arb);
}
function nrb(t, e, n) {
  return liE(t.silhouette, irb(t, e, n)).flatMap(rrb);
}
function oiE(t, e, n, i) {
  return t.seat == null ? [] : hiE(t.seat, i, irb(t, e, n)).flatMap(rrb);
}
function irb(t, e, n) {
  const i = n / 2,
    r = d6c(t, n),
    s = aiE(e.yaw * Math.PI / 180, e.pitch * Math.PI / 180, e.roll * Math.PI / 180);
  return {
    rotate: s,
    project: o => {
      const a = s(o);
      return {
        x: i + r * a.x,
        y: i - r * a.y
      };
    },
    origin: {
      x: i,
      y: i
    },
    radius: r
  };
}
function aiE(t, e, n) {
  const [i, r, s] = h6c(t),
    [o, a, l] = h6c(e),
    [c, u, d] = h6c(n);
  return ({
    x: h,
    y: p,
    z: f
  }) => {
    const g = h * i + f * r,
      _ = p * i + p * s,
      b = f * i - h * r,
      y = g * o + g * l,
      S = _ * o - b * a,
      k = b * o + _ * a;
    return {
      x: y * c - S * u,
      y: S * c + y * u,
      z: k * c + k * d
    };
  };
}
function h6c(t) {
  const e = Math.cos(t);
  return [e, Math.sin(t), 1 - e];
}
function rrb(t) {
  const [e] = t;
  if (t.length < 2 || !Number.isFinite(e.x) || !Number.isFinite(e.y)) return [];
  const n = [];
  for (const i of t) Number.isFinite(i.x) && Number.isFinite(i.y) && n.push(i.x, i.y);
  return n.length >= 6 ? [n] : [];
}
function liE(t, e) {
  if (t.kind === "loft") return [diE(t.rings, e)];
  if (t.kind === "solid") return [ciE(t, e)];
  const n = t.rings.map(o => o.map(e.project)),
    i = n[0],
    r = n[n.length - 1],
    s = [r, i];
  for (let o = 1; o < n.length; o++) {
    const a = n[o - 1],
      l = n[o];
    for (let c = 0; c < l.length; c++) {
      const u = (c + 1) % r.length;
      s.push([a[c], a[u], l[u], l[c]]);
    }
  }
  return s;
}
function ciE(t, {
  project: e,
  origin: n,
  radius: i
}) {
  const r = [];
  for (const l of t.samples) {
    const c = e(l);
    Number.isFinite(c.x) && Number.isFinite(c.y) && r.push(c);
  }
  if (t.isLoop) return r;
  if (t.balls.length === 0) return p6c(r);
  const s = t.balls.map(([l, c, u, d]) => ({
    ...e({
      x: l,
      y: c,
      z: u
    }),
    r: d * i
  })).filter(l => Number.isFinite(l.x) && Number.isFinite(l.y) && l.r > 1e-6);
  let o = n.x,
    a = n.y;
  if (s.length > 0) {
    o = 0, a = 0;
    for (const l of s) o += l.x, a += l.y;
    o /= s.length, a /= s.length;
  }
  for (const {
    x: l,
    y: c
  } of crb) {
    let u = 0;
    for (const d of s) {
      const h = d.x - o,
        p = d.y - a,
        f = l * h + c * p,
        g = f * f - (h * h + p * p) + d.r * d.r;
      if (g <= 0) continue;
      const _ = f + Math.sqrt(g);
      _ > u && (u = _);
    }
    u > 0 && r.push({
      x: o + l * u,
      y: a + c * u
    });
  }
  if (t.samples.length > 0) return p6c(r);
  if (r.length >= 3) return r;
  for (const l of s) for (let c = 0; c < 48; c++) {
    const u = c / 48 * g8n;
    r.push({
      x: l.x + l.r * Math.cos(u),
      y: l.y + l.r * Math.sin(u)
    });
  }
  return r.length >= 3 ? p6c(r) : r;
}
function p6c(t) {
  const e = uiE(t.filter(s => Number.isFinite(s.x) && Number.isFinite(s.y)));
  if (e.length < 3) return e;
  const n = (s, o, a) => (o.x - s.x) * (a.y - s.y) - (o.y - s.y) * (a.x - s.x),
    i = [];
  for (const s of e) {
    for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], s) <= 0;) i.pop();
    i.push(s);
  }
  const r = [];
  for (let s = e.length - 1; s >= 0; s--) {
    const o = e[s];
    for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], o) <= 0;) r.pop();
    r.push(o);
  }
  return i.pop(), r.pop(), [...i, ...r];
}
function uiE(t) {
  let e = 1 / 0,
    n = -1 / 0;
  for (const {
    x: c
  } of t) c < e && (e = c), c > n && (n = c);
  const i = Math.ceil(t.length / prb),
    r = n > e ? i / (n - e) : 0,
    s = c => Math.min(i - 1, Math.floor((c - e) * r)),
    o = new Int32Array(i + 1);
  for (const {
    x: c
  } of t) o[s(c) + 1]++;
  for (let c = 0; c < i; c++) o[c + 1] += o[c];
  const a = o.slice(0, i),
    l = new Array(t.length);
  for (const c of t) l[a[s(c.x)]++] = c;
  for (let c = 0; c < i; c++) for (let u = o[c] + 1; u < o[c + 1]; u++) {
    const d = l[u];
    let h = u - 1;
    for (; h >= o[c] && (l[h].x > d.x || l[h].x === d.x && l[h].y > d.y); h--) l[h + 1] = l[h];
    l[h + 1] = d;
  }
  return l;
}
function diE(t, {
  project: e,
  origin: n
}) {
  const i = t.map(_ => _.map(e)),
    r = _ => {
      let b = 0,
        y = 0;
      for (const S of _) b += S.x, y += S.y;
      return {
        x: b / _.length,
        y: y / _.length
      };
    },
    s = r(i[0]),
    o = r(i[i.length - 1]);
  if (Math.hypot(o.x - s.x, o.y - s.y) < 1e-4) {
    let _ = i[0],
      b = 0;
    for (const y of i) {
      let S = 0;
      for (let k = 0; k < y.length; k++) {
        const w = y[k],
          T = y[(k + 1) % y.length];
        S += w.x * T.y - T.x * w.y;
      }
      Math.abs(S) > b && (_ = y, b = Math.abs(S));
    }
    return _;
  }
  const a = i.map(_ => _.map(({
      x: b,
      y
    }) => (b - n.x) * (b - n.x) + (y - n.y) * (y - n.y))),
    l = a.map(_ => Math.max(..._)),
    c = drb * Math.max(...l) + hrb,
    u = (_, b) => {
      const y = (b - c) / urb;
      return y > 0 && _ < y * y;
    },
    d = i.map(_ => _.map(b => {
      const y = (Math.atan2(b.y - n.y, b.x - n.x) + g8n) % g8n;
      return Math.floor(y / g8n * VEe) % VEe;
    })),
    h = new Float64Array(VEe);
  let p = 0;
  const f = (_, b, y, S, k) => {
      if (u(k, p)) return;
      let w = S - y;
      w > VEe / 2 ? w -= VEe : w < -VEe / 2 && (w += VEe);
      const T = w < 0 ? -1 : 1,
        I = Math.abs(w);
      let A = 1 / 0;
      for (let U = -1; U <= I + 1; U++) {
        const j = (y + T * U + VEe) % VEe;
        h[j] < A && (A = h[j]);
      }
      if (u(k, A)) return;
      const P = b.x - _.x,
        M = b.y - _.y,
        N = _.x - n.x,
        O = _.y - n.y;
      for (let U = -1; U <= I + 1; U++) {
        const j = (y + T * U + VEe) % VEe,
          {
            x: $,
            y: H
          } = m6c[j],
          W = $ * M - H * P;
        if (Math.abs(W) < 1e-9) continue;
        const z = (N * M - O * P) / W,
          K = (N * H - O * $) / W;
        z > h[j] && K >= 0 && K <= 1 && (h[j] = z);
      }
    },
    g = l.map((_, b) => b).sort((_, b) => l[b] - l[_]);
  for (const _ of g) {
    const b = i[_];
    for (let y = 0; y < b.length; y++) {
      const S = (y + 1) % b.length;
      f(b[y], b[S], d[_][y], d[_][S], Math.max(a[_][y], a[_][S]));
    }
    p = Math.min(...h);
  }
  for (let _ = 0; _ < i.length - 1; _++) {
    const b = i[_],
      y = i[_ + 1];
    for (let S = 0; S < Math.min(b.length, y.length); S++) f(b[S], y[S], d[_][S], d[_ + 1][S], Math.max(a[_][S], a[_ + 1][S]));
  }
  return m6c.flatMap(({
    x: _,
    y: b
  }, y) => h[y] > 0 ? [{
    x: n.x + _ * h[y],
    y: n.y + b * h[y]
  }] : []);
}
function hiE(t, e, n) {
  switch (t.kind) {
    case "front":
      return piE(t.faceZ, e, n);
    case "loft":
      return miE(t.surfaceZ, e, n);
    case "wrap":
      return fiE(t, e, n);
    case "wrapX":
      return giE(t, e, n);
  }
}
function piE(t, {
  loops: e,
  shiftY: n
}, i) {
  if (!(i.rotate({
    x: 0,
    y: 0,
    z: 1
  }).z > .03)) return [];
  const s = Math.sin(n);
  return e.filter(o => o.length >= 3).map(o => o.map(a => i.project({
    x: a.x,
    y: a.y - s,
    z: t
  })));
}
function miE(t, {
  loops: e,
  shiftY: n
}, {
  rotate: i,
  project: r
}) {
  if (!(i({
    x: 0,
    y: 0,
    z: 1
  }).z >= .05)) return [];
  const o = Math.sin(n),
    a = [];
  for (const l of e) {
    if (l.length < 3) continue;
    const c = l.map(b => ({
      x: b.x,
      y: b.y - o
    }));
    let u = 0,
      d = 0;
    for (const b of c) u += b.x, d += b.y;
    u /= c.length, d /= c.length;
    const h = .004,
      p = (t(u + h, d) - t(u - h, d)) / (2 * h),
      f = (t(u, d + h) - t(u, d - h)) / (2 * h),
      g = Math.hypot(p, f, 1);
    if (i({
      x: -p / g,
      y: -f / g,
      z: 1 / g
    }).z < .12) continue;
    const _ = t(u, d);
    a.push(c.map(b => r({
      x: b.x,
      y: b.y,
      z: _ + (b.x - u) * p + (b.y - d) * f
    })));
  }
  return a;
}
function fiE(t, {
  loops: e,
  shiftY: n
}, {
  rotate: i,
  project: r
}) {
  const {
      wrapR: s,
      wrapY0: o,
      wrapY1: a,
      radiusAt: l,
      puffAt: c
    } = t,
    u = l ? .02 : .06,
    d = Math.min(a - u, Math.max(o + u, t.eyeY - n)),
    h = k => Math.min(a, Math.max(o, k)),
    p = k => {
      const w = [];
      for (const T of k) {
        const I = h(d + T.y),
          A = l ? l(I) : s,
          P = Math.max(-2.6, Math.min(2.6, T.x / Math.max(.12, A)));
        let M = 0;
        l && (M = -(l(Math.min(a, I + .012)) - l(Math.max(o, I - .012))) / (2 * .012)), i({
          x: Math.sin(P),
          y: M,
          z: Math.cos(P)
        }).z >= .05 && w.push(r({
          x: A * Math.sin(P),
          y: I,
          z: A * Math.cos(P)
        }));
      }
      return w;
    },
    f = k => {
      if (!c || k.length === 0) return [];
      let w = 0,
        T = 0;
      for (const M of k) w += M.x, T += M.y;
      const I = c(w / k.length, h(d + T / k.length)),
        A = i({
          x: 0,
          y: 0,
          z: 1
        }).z,
        P = [];
      for (const M of k) {
        const N = M.x - I.x,
          O = h(d + M.y) - I.y,
          U = Math.hypot(N, O);
        let j = Math.min(U / I.r, Math.PI - .02);
        const $ = U > 1e-9 ? N / U : 1,
          H = U > 1e-9 ? O / U : 0,
          W = i({
            x: $,
            y: H,
            z: 0
          }).z,
          z = Y => W * Math.sin(Y) + A * Math.cos(Y);
        if (z(j) < .06 && A > .06) {
          let Y = 0,
            Q = j;
          for (let X = 0; X < 20; X++) {
            const ee = (Y + Q) / 2;
            z(ee) >= .06 ? Y = ee : Q = ee;
          }
          j = Y;
        }
        const K = I.r * Math.sin(j),
          G = {
            x: $ * Math.sin(j),
            y: H * Math.sin(j),
            z: Math.cos(j)
          };
        i(G).z >= .05 && P.push(r({
          x: I.x + $ * K,
          y: I.y + H * K,
          z: I.z + I.r * Math.cos(j)
        }));
      }
      return P;
    };
  let g = 1 / 0,
    _ = -1 / 0;
  for (const k of e) for (const w of k) w.y < g && (g = w.y), w.y > _ && (_ = w.y);
  let b = 0;
  _ - g <= a - o && (d + g < o ? b = o - (d + g) : d + _ > a && (b = a - (d + _)));
  const y = b === 0 ? e : e.map(k => k.map(w => ({
      x: w.x,
      y: w.y + b
    }))),
    S = c ? f : p;
  return y.map(S).filter(k => k.length > 2);
}
function giE(t, {
  loops: e,
  shiftY: n
}, {
  rotate: i,
  project: r
}) {
  const {
      wrapR: s,
      wrapX0: o,
      wrapX1: a,
      radiusAtX: l
    } = t,
    c = Math.max(-2.4, Math.min(2.4, -n / s));
  let u = 1 / 0,
    d = -1 / 0;
  for (const f of e) for (const g of f) g.x < u && (u = g.x), g.x > d && (d = g.x);
  let h = 0;
  return d - u <= a - o && (u < o ? h = o - u : d > a && (h = a - d)), (h === 0 ? e : e.map(f => f.map(g => ({
    x: g.x + h,
    y: g.y
  })))).map(f => {
    const g = [];
    for (const _ of f) {
      const b = Math.min(a, Math.max(o, _.x)),
        y = l(b),
        S = c + Math.max(-2.6, Math.min(2.6, _.y / Math.max(.12, s))),
        k = .012,
        w = -(l(Math.min(a, b + k)) - l(Math.max(o, b - k))) / (2 * k);
      i({
        x: w,
        y: Math.sin(S),
        z: Math.cos(S)
      }).z >= .05 && g.push(r({
        x: b,
        y: y * Math.sin(S),
        z: y * Math.cos(S)
      }));
    }
    return g;
  }).filter(f => f.length > 2);
}
var g8n,
  srb,
  orb,
  arb,
  lrb,
  VEe,
  crb,
  m6c,
  urb,
  drb,
  hrb,
  prb,
  f6c = L({
    "draw.ts"() {
      "use strict";

      E(), g8n = Math.PI * 2, srb = .2, orb = .36, arb = 1.18, lrb = 160, VEe = 480, crb = trb(lrb), m6c = trb(VEe), urb = 1.01, drb = 1e-5, hrb = .01, prb = 8;
    }
  });
function viE(t) {
  const e = C6c.get(t);
  if (e != null) return e;
  const n = _iE(t, brb[t]);
  return C6c.set(t, n), n;
}
function _iE(t, e) {
  if (e.kind === "inscribedBalls") return {
    kind: "balls",
    balls: TiE(mrb(XnE())[0])
  };
  const n = mrb(TGs(t));
  switch (e.kind) {
    case "extrusion":
      return biE(n, e.halfDepth, e.bevel);
    case "revolve":
      return yiE(MGi(n[0]));
    case "roundedSlab":
      return SiE(EiE(MGi(n[0])), e.halfDepth, e.edge);
    case "pill":
      return {
        kind: "balls",
        balls: kiE(MGi(n[0]), e.axis)
      };
    case "crystal":
      return wiE();
    case "loft":
      return CiE(MGi(n[0]), e.depth);
  }
}
function mrb(t) {
  const e = d6c(t, IGs),
    n = IGs / 2;
  return nrb(t, yrb, IGs).map(i => i.map((r, s) => s % 2 === 0 ? (r - n) / e : (n - r) / e));
}
function biE(t, e, n) {
  const i = t[0].length / 2,
    r = Array.from({
      length: i
    }, (w, T) => {
      const I = t[2 + xGs * i + T];
      return [I[0], I[1]];
    }),
    s = _rb(r),
    {
      x0: o,
      x1: a,
      y0: l,
      y1: c
    } = g6c(s),
    u = (o + a) / 2,
    d = (l + c) / 2,
    h = Math.max(1e-4, Math.min((a - o) / 2, (c - l) / 2)),
    p = Math.min(e * .8, n),
    f = w => {
      const T = w / xGs * (Math.PI / 2);
      return {
        z: e - p + p * Math.sin(T),
        scale: 1 - p / h * (1 - Math.cos(T))
      };
    },
    g = Array.from({
      length: xGs + 1
    }, (w, T) => f(T)),
    b = [...g.map(({
      z: w,
      scale: T
    }) => ({
      z: -w,
      scale: T
    })).reverse(), ...g].map(({
      z: w,
      scale: T
    }) => s.map(([I, A]) => [u + (I - u) * T, d + (A - d) * T, w])),
    {
      vertices: y,
      faces: S
    } = frb(b, !0),
    k = S.length - 1;
  return {
    kind: "mesh",
    vertices: y,
    faces: S.map((w, T) => ({
      corners: w,
      isBounding: T === 0 || T === k
    }))
  };
}
function yiE(t) {
  const e = new Map();
  for (const [a, l] of t) a > -k6c && e.set(l, Math.max(e.get(l) ?? 0, a));
  const n = [],
    i = a => n.push(a) - 1,
    r = [...e].sort((a, l) => l[0] - a[0]).map(([a, l]) => l <= k6c ? [i([0, a, 0])] : Array.from({
      length: v6c
    }, (c, u) => {
      const d = u / v6c * DGi;
      return i([l * Math.sin(d), a, l * Math.cos(d)]);
    })),
    s = [r[0], r[r.length - 1]].filter(a => a.length > 1),
    o = r.slice(1).flatMap((a, l) => IiE(r[l], a));
  return xiE(n, [...s, ...o]);
}
function SiE(t, e, n) {
  const i = t.length,
    r = t.map((o, a) => {
      const l = t[(a - 1 + i) % i],
        c = t[(a + 1) % i];
      let u = c[1] - l[1],
        d = -(c[0] - l[0]);
      const h = Math.hypot(u, d) || 1;
      return u /= h, d /= h, u * o[0] + d * o[1] < 0 ? [-u, -d] : [u, d];
    }),
    s = [];
  return t.forEach(([o, a], l) => {
    for (let c = 0; c <= b6c; c++) {
      const u = c / b6c * (Math.PI / 2),
        d = n * (1 - Math.cos(u)),
        h = e - n + n * Math.sin(u),
        p = o - r[l][0] * d,
        f = a - r[l][1] * d;
      s.push([p, f, h], [p, f, -h]);
    }
  }), grb(s);
}
function kiE(t, e) {
  const n = Math.max(...t.map(r => Math.abs(r[1 - e]))),
    i = Math.max(...t.map(r => Math.abs(r[e]))) - n;
  return Array.from({
    length: S6c
  }, (r, s) => {
    const o = -i + 2 * i * (s / (S6c - 1));
    return {
      center: e === 0 ? [o, 0, 0] : [0, o, 0],
      radius: n
    };
  });
}
function wiE() {
  const t = 1.1600000000000001,
    e = .12,
    n = [[0, t - e, 0], [0, -t + e, 0]],
    i = .54 - e * .25,
    r = .64 - e;
  for (const o of [-1, 1]) for (let a = 0; a < 6; a++) {
    const l = a / 6 * DGi;
    n.push([r * Math.cos(l), o * i, r * Math.sin(l)]);
  }
  const s = [];
  for (const [o, a, l] of n) for (let c = 0; c <= 8; c++) {
    const u = c / 8 * Math.PI,
      d = Math.sin(u),
      h = c === 0 || c === 8 ? 1 : 14;
    for (let p = 0; p < h; p++) {
      const f = p / h * DGi;
      s.push([o + e * d * Math.sin(f), a + e * Math.cos(u), l + e * d * Math.cos(f)]);
    }
  }
  return grb(s);
}
function CiE(t, e) {
  const n = _rb(t),
    {
      x0: i,
      x1: r,
      y0: s,
      y1: o
    } = g6c(n),
    a = (i + r) / 2,
    l = (s + o) / 2,
    c = Array.from({
      length: y6c + 1
    }, (h, p) => {
      const f = -Math.PI / 2 + Math.PI * p / y6c,
        g = Math.pow(Math.max(0, Math.cos(f)), Srb),
        _ = e * Math.sin(f);
      return n.map(([b, y]) => [a + (b - a) * g, l + (y - l) * g, _]);
    }),
    {
      vertices: u,
      faces: d
    } = frb(c, !1);
  return {
    kind: "mesh",
    vertices: u,
    faces: d.map(h => ({
      corners: h,
      isBounding: !1
    }))
  };
}
function TiE(t) {
  const e = MGi(t).map(([u, d]) => [qs + qs * u, qs - qs * d]),
    {
      x0: n,
      x1: i,
      y0: r,
      y1: s
    } = g6c(e),
    o = (u, d) => {
      let h = !1;
      for (let p = 0, f = e.length - 1; p < e.length; f = p++) {
        const [g, _] = e[p],
          [b, y] = e[f];
        _ > d != y > d && u < g + (b - g) * (d - _) / (y - _) && (h = !h);
      }
      return h;
    },
    a = Math.max(i - n, s - r) / krb,
    l = [];
  for (let u = r + a / 2; u < s; u += a) for (let d = n + a / 2; d < i; d += a) {
    if (!o(d, u)) continue;
    let h = 1 / 0;
    for (const [f, g] of e) h = Math.min(h, (f - d) ** 2 + (g - u) ** 2);
    const p = Math.sqrt(h);
    p > a && l.push({
      x: d,
      y: u,
      r: p
    });
  }
  l.sort((u, d) => d.r - u.r);
  const c = [];
  for (const u of l) c.some(d => Math.hypot(u.x - d.x, u.y - d.y) + u.r <= d.r + a * .25) || c.push(u);
  return c.map(u => ({
    center: [(u.x - qs) / qs, -(u.y - qs) / qs, 0],
    radius: u.r / qs
  }));
}
function EiE(t) {
  return Array.from({
    length: _6c
  }, (e, n) => {
    const i = n / _6c * DGi,
      r = Math.cos(i),
      s = -Math.sin(i);
    let o = 0;
    return t.forEach((a, l) => {
      const c = t[(l + 1) % t.length],
        u = c[0] - a[0],
        d = c[1] - a[1],
        h = r * d - s * u;
      if (Math.abs(h) < wrb) return;
      const p = (a[0] * d - a[1] * u) / h,
        f = (a[0] * s - a[1] * r) / h;
      p > o && f >= -w6c && f <= 1 + w6c && (o = p);
    }), [r * o, s * o];
  });
}
function frb(t, e) {
  const n = t[0].length,
    i = t.flat(),
    r = [],
    s = (o, a) => o * n + a % n;
  e && r.push(Array.from({
    length: n
  }, (o, a) => s(0, n - 1 - a)));
  for (let o = 1; o < t.length; o++) for (let a = 0; a < n; a++) r.push([s(o - 1, a), s(o - 1, a + 1), s(o, a + 1), s(o, a)]);
  return e && r.push(Array.from({
    length: n
  }, (o, a) => s(t.length - 1, a))), {
    vertices: i,
    faces: r
  };
}
function grb(t) {
  return {
    kind: "mesh",
    vertices: t,
    faces: qnE(t).map(e => ({
      corners: e,
      isBounding: !0
    }))
  };
}
function IiE(t, e) {
  return t.length === 1 && e.length === 1 ? [] : t.length === 1 ? e.map((n, i) => [t[0], n, e[(i + 1) % e.length]]) : e.length === 1 ? t.map((n, i) => [n, e[0], t[(i + 1) % t.length]]) : t.map((n, i) => [n, e[i], e[(i + 1) % e.length], t[(i + 1) % t.length]]);
}
function xiE(t, e) {
  const n = t.length,
    i = [t.reduce((s, o) => s + o[0], 0) / n, t.reduce((s, o) => s + o[1], 0) / n, t.reduce((s, o) => s + o[2], 0) / n],
    r = e.map(s => {
      const [o, a, l] = vrb(t, s),
        c = s.reduce((h, p) => [h[0] + t[p][0], h[1] + t[p][1], h[2] + t[p][2]], [0, 0, 0]),
        u = s.length;
      return {
        corners: o * (c[0] / u - i[0]) + a * (c[1] / u - i[1]) + l * (c[2] / u - i[2]) < 0 ? [...s].reverse() : s,
        isBounding: !0
      };
    });
  return {
    kind: "mesh",
    vertices: t,
    faces: r
  };
}
function vrb(t, e) {
  let n = 0,
    i = 0,
    r = 0;
  for (let s = 0; s < e.length; s++) {
    const o = t[e[s]],
      a = t[e[(s + 1) % e.length]];
    n += (o[1] - a[1]) * (o[2] + a[2]), i += (o[2] - a[2]) * (o[0] + a[0]), r += (o[0] - a[0]) * (o[1] + a[1]);
  }
  return [n, i, r];
}
function _rb(t) {
  let e = 0;
  return t.forEach((n, i) => {
    const r = t[(i + 1) % t.length];
    e += n[0] * r[1] - r[0] * n[1];
  }), e < 0 ? [...t].reverse() : t;
}
function g6c(t) {
  let e = 1 / 0,
    n = -1 / 0,
    i = 1 / 0,
    r = -1 / 0;
  for (const [s, o] of t) e = Math.min(e, s), n = Math.max(n, s), i = Math.min(i, o), r = Math.max(r, o);
  return {
    x0: e,
    x1: n,
    y0: i,
    y1: r
  };
}
function MGi(t) {
  return Array.from({
    length: t.length / 2
  }, (e, n) => [t[2 * n], t[2 * n + 1]]);
}
var _rn,
  brb,
  DGi,
  IGs,
  yrb,
  xGs,
  v6c,
  _6c,
  b6c,
  Srb,
  y6c,
  S6c,
  krb,
  k6c,
  w6c,
  wrb,
  C6c,
  AiE = L({
    "flat-solid.ts"() {
      "use strict";

      E(), xGi(), KnE(), u6c(), f6c(), _rn = {
        kind: "extrusion",
        halfDepth: .36,
        bevel: .22
      }, brb = {
        cloud: {
          kind: "loft",
          depth: .72
        },
        square: _rn,
        sparkle: _rn,
        clover: _rn,
        heartChubby: {
          kind: "loft",
          depth: .62
        },
        starFlower: _rn,
        teardrop: {
          kind: "revolve"
        },
        tablet: {
          kind: "pill",
          axis: 0
        },
        wedge: {
          kind: "revolve"
        },
        house: _rn,
        star6: {
          kind: "extrusion",
          halfDepth: .3,
          bevel: .18
        },
        pebble: {
          kind: "revolve"
        },
        bean: {
          kind: "inscribedBalls"
        },
        egg: {
          kind: "revolve"
        },
        squircle: {
          kind: "roundedSlab",
          halfDepth: .28,
          edge: .11
        },
        capsule: {
          kind: "pill",
          axis: 1
        },
        cylinder: {
          kind: "revolve"
        },
        hex: _rn,
        gem: {
          kind: "revolve"
        },
        crystal: {
          kind: "crystal"
        },
        shield: {
          kind: "revolve"
        },
        dome: {
          kind: "revolve"
        },
        arch: {
          kind: "revolve"
        },
        leaf: {
          kind: "revolve"
        }
      }, DGi = Math.PI * 2, IGs = 1024, yrb = {
        yaw: 0,
        pitch: 0,
        roll: 0
      }, xGs = 4, v6c = 64, _6c = 96, b6c = 4, Srb = .72, y6c = 16, S6c = 33, krb = 40, k6c = 1e-9, w6c = 1e-9, wrb = 1e-15, C6c = new Map();
    }
  });
function T6c(t) {
  let e = "";
  for (const n of t) {
    e += `M${UDt(n[0])} ${UDt(n[1])}`;
    for (let i = 2; i < n.length; i += 2) e += ` ${UDt(n[i])} ${UDt(n[i + 1])}`;
    e += "Z";
  }
  return e;
}
function RiE(t) {
  const e = PiE(t),
    n = MiE(e);
  return FiE(OiE(LiE(e.flatMap(i => DiE(i, n)))));
}
function PiE(t) {
  const e = new NGi(),
    n = new Map(),
    i = [],
    r = [],
    s = l => {
      const c = UiE(l);
      if (c === 0) return;
      const u = l.length / 2;
      r.length = 0;
      for (let d = 0; d < u; d++) {
        const h = c > 0 ? d : u - 1 - d;
        r.push(e.id(l[2 * h], l[2 * h + 1]));
      }
      for (let d = 0; d < u; d++) {
        const h = r[d],
          p = r[(d + 1) % u];
        if (h === p) continue;
        const f = p * dpt + h,
          g = n.get(f) ?? 0;
        g > 1 ? n.set(f, g - 1) : g === 1 ? n.delete(f) : n.set(h * dpt + p, (n.get(h * dpt + p) ?? 0) + 1);
      }
    };
  for (const l of t) {
    i.length = l.length;
    for (let u = 0; u < l.length; u++) i[u] = Math.round(l[u] * v8n);
    const c = i.length === 8 ? BiE(i) : null;
    if (c == null) s(i);else for (const u of c) s(u);
  }
  const {
    xs: o,
    ys: a
  } = e;
  return [...n].map(([l, c]) => {
    const u = Math.floor(l / dpt),
      d = l - u * dpt;
    return {
      ax: o[u],
      ay: a[u],
      bx: o[d],
      by: a[d],
      count: c
    };
  });
}
function MiE(t) {
  const e = new NGi();
  for (const s of t) e.id(s.ax, s.ay), e.id(s.bx, s.by);
  const n = t.map((s, o) => o).sort((s, o) => E6c(t[s]) - E6c(t[o]));
  n.forEach((s, o) => {
    const a = t[s],
      l = Math.max(a.ax, a.bx);
    for (let c = o + 1; c < n.length; c++) {
      const u = t[n[c]];
      if (E6c(u) > l) break;
      if (Math.min(u.ay, u.by) > Math.max(a.ay, a.by) || Math.max(u.ay, u.by) < Math.min(a.ay, a.by)) continue;
      const d = Math.sign(s8e(a.ax, a.ay, a.bx, a.by, u.ax, u.ay)),
        h = Math.sign(s8e(a.ax, a.ay, a.bx, a.by, u.bx, u.by)),
        p = s8e(u.ax, u.ay, u.bx, u.by, a.ax, a.ay),
        f = s8e(u.ax, u.ay, u.bx, u.by, a.bx, a.by);
      if (d * h >= 0 || Math.sign(p) * Math.sign(f) >= 0) continue;
      const g = p / (p - f);
      e.id(Math.round(a.ax + (a.bx - a.ax) * g), Math.round(a.ay + (a.by - a.ay) * g));
    }
  });
  const {
    xs: i,
    ys: r
  } = e;
  return i.map((s, o) => ({
    x: s,
    y: r[o]
  })).sort((s, o) => s.x - o.x);
}
function DiE(t, e) {
  const n = t.bx - t.ax,
    i = t.by - t.ay,
    r = Math.abs(n) + Math.abs(i),
    s = Math.min(t.ay, t.by) - .5,
    o = Math.max(t.ay, t.by) + .5,
    a = Math.max(t.ax, t.bx) + .5,
    l = [];
  for (let u = NiE(e, Math.min(t.ax, t.bx) - .5); u < e.length && e[u].x <= a; u++) {
    const {
      x: d,
      y: h
    } = e[u];
    h < s || h > o || 2 * Math.abs(s8e(t.ax, t.ay, t.bx, t.by, d, h)) > r || l.push({
      t: ((d - t.ax) * n + (h - t.ay) * i) / (n * n + i * i),
      x: d,
      y: h
    });
  }
  l.sort((u, d) => u.t - d.t);
  const c = [];
  for (let u = 1; u < l.length; u++) {
    const d = l[u - 1],
      h = l[u];
    (d.x !== h.x || d.y !== h.y) && c.push({
      ax: d.x,
      ay: d.y,
      bx: h.x,
      by: h.y,
      count: t.count
    });
  }
  return c;
}
function NiE(t, e) {
  let n = 0,
    i = t.length;
  for (; n < i;) {
    const r = n + i >> 1;
    t[r].x < e ? n = r + 1 : i = r;
  }
  return n;
}
function LiE(t) {
  const e = new NGi(),
    n = new Map();
  for (const o of t) {
    const a = e.id(o.ax, o.ay),
      l = e.id(o.bx, o.by),
      c = Math.min(a, l) * dpt + Math.max(a, l);
    n.set(c, (n.get(c) ?? 0) + (a < l ? o.count : -o.count));
  }
  const {
      xs: i,
      ys: r
    } = e,
    s = [];
  for (const [o, a] of n) {
    if (a === 0) continue;
    const l = Math.floor(o / dpt),
      c = o - l * dpt;
    s.push({
      ax: i[l],
      ay: r[l],
      bx: i[c],
      by: r[c],
      count: a
    });
  }
  return s;
}
function OiE(t) {
  const e = [];
  for (const n of t) {
    const i = n.ax + n.bx,
      r = n.ay + n.by;
    let s = 0;
    for (const c of t) {
      if (c === n) continue;
      const u = 2 * c.ay,
        d = 2 * c.by;
      u <= r ? d > r && s8e(2 * c.ax, u, 2 * c.bx, d, i, r) > 0 && (s += c.count) : d <= r && s8e(2 * c.ax, u, 2 * c.bx, d, i, r) < 0 && (s -= c.count);
    }
    const a = n.ay < n.by || n.ay === n.by && n.ax > n.bx ? s + n.count : s,
      l = a - n.count;
    a !== 0 != (l !== 0) && e.push(a !== 0 ? {
      ...n,
      count: 1
    } : {
      ax: n.bx,
      ay: n.by,
      bx: n.ax,
      by: n.ay,
      count: 1
    });
  }
  return e;
}
function FiE(t) {
  const e = new NGi(),
    n = [];
  for (const o of t) {
    const a = e.id(o.ax, o.ay),
      l = e.id(o.bx, o.by);
    for (; n.length <= Math.max(a, l);) n.push([]);
    for (let c = 0; c < Math.abs(o.count); c++) o.count > 0 ? n[a].push(l) : n[l].push(a);
  }
  const {
    xs: i,
    ys: r
  } = e;
  let s = "";
  return n.forEach((o, a) => {
    for (; o.length > 0;) {
      s += `M${UDt(i[a] / v8n)} ${UDt(r[a] / v8n)}`;
      let l = o.pop();
      for (; l != null && l !== a;) s += ` ${UDt(i[l] / v8n)} ${UDt(r[l] / v8n)}`, l = n[l].pop();
      s += "Z";
    }
  }), s;
}
function BiE(t) {
  const [e, n, i, r, s, o, a, l] = t,
    c = Crb(e, n, i, r, s, o, a, l);
  if (c != null) return [[e, n, c[0], c[1], a, l], [c[0], c[1], i, r, s, o]];
  const u = Crb(i, r, s, o, a, l, e, n);
  return u != null ? [[i, r, u[0], u[1], e, n], [u[0], u[1], s, o, a, l]] : null;
}
function Crb(t, e, n, i, r, s, o, a) {
  const l = Math.sign(s8e(t, e, n, i, r, s)),
    c = Math.sign(s8e(t, e, n, i, o, a)),
    u = s8e(r, s, o, a, t, e),
    d = s8e(r, s, o, a, n, i);
  if (!(l * c < 0 && Math.sign(u) * Math.sign(d) < 0)) return null;
  const h = u / (u - d);
  return [Math.round(t + (n - t) * h), Math.round(e + (i - e) * h)];
}
function s8e(t, e, n, i, r, s) {
  return (n - t) * (s - e) - (i - e) * (r - t);
}
function UiE(t) {
  let e = 0;
  for (let n = 0; n < t.length; n += 2) {
    const i = (n + 2) % t.length;
    e += t[n] * t[i + 1] - t[i] * t[n + 1];
  }
  return e;
}
function E6c(t) {
  return Math.min(t.ax, t.bx);
}
function UDt(t) {
  return String(Math.round(t * 100) / 100);
}
var v8n,
  I6c,
  Trb,
  dpt,
  NGi,
  Erb = L({
    "flat-union.ts"() {
      "use strict";

      E(), v8n = 1024, I6c = 2 ** 23, Trb = 2 ** 25, dpt = 2 ** 26, NGi = class {
        constructor() {
          this.xs = [], this.ys = [], this.#e = new Map();
        }
        #e;
        id(t, e) {
          const n = (t + I6c) * Trb + (e + I6c);
          let i = this.#e.get(n);
          return i == null && (i = this.xs.length, this.xs.push(t), this.ys.push(e), this.#e.set(n, i)), i;
        }
      };
    }
  });
function jiE(t, e) {
  const n = BXe(e, t.center),
    i = BXe(e, t.a),
    r = BXe(e, t.b),
    s = Math.hypot(i[2], r[2]);
  let o = 0,
    a = 2 * Math.PI;
  if (s > Math.abs(n[2])) {
    const l = Math.atan2(r[2], i[2]),
      c = Math.acos(-n[2] / s);
    o = l - c, a = l + c;
  } else if (n[2] <= 0) return null;
  return {
    center: [n[0], n[1]],
    a: [i[0], i[1]],
    b: [r[0], r[1]],
    from: o,
    to: a
  };
}
function $iE(t, e) {
  const n = Math.sqrt(Math.max(0, 1 - t * t - e * e)),
    i = KEe[0] * t + KEe[1] * e + KEe[2] * n;
  return OGi + (1 - OGi) * Math.max(0, i);
}
function HiE() {
  if (FGi !== null) return FGi;
  const t = Math.hypot(KEe[0], KEe[1]),
    e = [KEe[0] / t, KEe[1] / t],
    n = {
      origin: [AGs * KEe[0], AGs * KEe[1]],
      axisX: [RGs * _8n * e[0], RGs * _8n * e[1]],
      axisY: [-_8n * e[1], _8n * e[0]],
      focus: (Irb - AGs) * t / (RGs * _8n)
    };
  return FGi = {
    ...n,
    stops: GiE(n)
  }, FGi;
}
function WiE(t, e, n) {
  const i = e - t.origin[0],
    r = n - t.origin[1],
    s = (i * t.axisX[0] + r * t.axisX[1]) / (t.axisX[0] ** 2 + t.axisX[1] ** 2),
    o = (i * t.axisY[0] + r * t.axisY[1]) / (t.axisY[0] ** 2 + t.axisY[1] ** 2),
    a = t.focus,
    l = a * a - 1,
    c = 2 * a * (s - a),
    u = (s - a) ** 2 + o * o;
  return (-c - Math.sqrt(c * c - 4 * l * u)) / (2 * l);
}
function GiE(t) {
  const e = b8n + 1,
    n = new Float64Array(e),
    i = new Float64Array(e),
    r = new Float64Array(e);
  let s = 0;
  for (let l = 0; l < LGi; l++) for (let c = 0; c < LGi; c++) {
    const u = (l + .5) / LGi * 2 - 1,
      d = (c + .5) / LGi * 2 - 1;
    if (u * u + d * d >= 1) continue;
    const h = Math.min(1, WiE(t, u, d)) * b8n,
      p = Math.min(b8n - 1, Math.floor(h)),
      f = h - p,
      g = $iE(u, d);
    n[p] += (1 - f) ** 2, n[p + 1] += f * f, i[p] += (1 - f) * f, r[p] += (1 - f) * g, r[p + 1] += f * g, s++;
  }
  const o = xrb * s / e;
  for (let l = 0; l < b8n; l++) n[l] += o, n[l + 1] += o, i[l] -= o;
  const a = qiE(n, i, r);
  return Array.from(a, (l, c) => ({
    offset: c / b8n,
    shade: l
  }));
}
function qiE(t, e, n) {
  const i = t.length,
    r = new Float64Array(i),
    s = new Float64Array(i);
  r[0] = e[0] / t[0], s[0] = n[0] / t[0];
  for (let a = 1; a < i; a++) {
    const l = t[a] - e[a - 1] * r[a - 1];
    r[a] = e[a] / l, s[a] = (n[a] - e[a - 1] * s[a - 1]) / l;
  }
  const o = new Float64Array(i);
  o[i - 1] = s[i - 1];
  for (let a = i - 2; a >= 0; a--) o[a] = s[a] - r[a] * o[a + 1];
  return o;
}
function ziE(t) {
  const e = Math.hypot(t[0], t[1], t[2]);
  return [t[0] / e, t[1] / e, t[2] / e];
}