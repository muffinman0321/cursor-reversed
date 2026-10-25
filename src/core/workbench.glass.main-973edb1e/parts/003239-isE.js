function isE(t, e, n, i) {
  const r = .42 + .16 * t.midT,
    s = [];
  for (let c = 0; c <= j6c; c++) {
    const u = 1 - (1 - c / j6c) ** 2;
    s.push({
      offset: u,
      color: TGi(osE(t, r, u)),
      opacity: 1
    });
  }
  const o = {
    transform: wsb(e, n, i),
    focus: 0,
    stops: s
  };
  if (!(t.halo > 0)) return {
    body: o,
    halo: null
  };
  const a = [];
  for (let c = 0; c <= $6c; c++) {
    const u = y8n * c / $6c,
      d = Math.min(1, t.halo * (1 - U6c(0, y8n, u)));
    a.push({
      offset: (1 + u) / (1 + y8n),
      color: TGi(t.rim),
      opacity: d
    });
  }
  const l = [e[0] * (1 + y8n), e[1] * (1 + y8n)];
  return {
    body: o,
    halo: {
      d: L6c($Gi(l, 1), n, i) + L6c($Gi(e, 1), n, i),
      gradient: {
        transform: wsb(l, n, i),
        focus: 0,
        stops: a
      }
    }
  };
}
function rsE(t, e, n, i, r, s) {
  const o = s8n(t.quat);
  let a = "",
    l = "";
  for (const p of Arb) {
    const f = jiE(p, o);
    f !== null && (p.isEquator ? l += Ssb(f, i, r) : a += Ssb(f, i, r));
  }
  const c = ksb(e.ink, [1, 1, 1], Csb),
    u = HiE(),
    d = .2126 * c[0] + .7152 * c[1] + .0722 * c[2] > .6 ? "#000000" : "#ffffff",
    h = Math.max(Esb, s * Tsb);
  return {
    light: {
      transform: ssE(u, n, i, r),
      focus: u.focus,
      stops: u.stops.map(p => ({
        offset: p.offset,
        color: TGi(ksb([0, 0, 0], c, p.shade)),
        opacity: 1
      }))
    },
    lines: [{
      d: a,
      color: d,
      width: h,
      opacity: Isb
    }, {
      d: l,
      color: d,
      width: h * xsb,
      opacity: Asb
    }]
  };
}
function Ssb(t, e, n) {
  const i = f => [t.center[0] + t.a[0] * Math.cos(f) + t.b[0] * Math.sin(f), t.center[1] + t.a[1] * Math.cos(f) + t.b[1] * Math.sin(f)],
    r = .5 * Math.atan2(2 * F6c(t.a, t.b), F6c(t.a, t.a) - F6c(t.b, t.b)),
    [s, o] = [Math.cos(r), Math.sin(r)],
    a = [t.a[0] * s + t.b[0] * o, t.a[1] * s + t.b[1] * o],
    l = [t.b[0] * s - t.a[0] * o, t.b[1] * s - t.a[1] * o],
    c = `${ppt(Math.hypot(a[0], a[1]) * Math.abs(n))} ${ppt(Math.hypot(l[0], l[1]) * Math.abs(n))}`,
    u = Math.round(Math.atan2(-a[1] * n, a[0] * n) * (180 / Math.PI) * 1e3) / 1e3,
    d = t.a[0] * t.b[1] - t.a[1] * t.b[0] > 0 ? 0 : 1,
    h = Math.ceil((t.to - t.from) / H6c);
  let p = `M${e(i(t.from))}`;
  for (let f = 1; f <= h; f++) p += `A${c} ${u} 0 ${d} ${e(i(t.from + (t.to - t.from) * f / h))}`;
  return p;
}
function ssE(t, e, n, i) {
  const [r, s] = t.axisX,
    [o, a] = t.axisY,
    l = [r * e[0] * i, -s * e[1] * i, o * e[0] * i, -a * e[1] * i],
    c = n([t.origin[0] * e[0], t.origin[1] * e[1]]);
  return `matrix(${l.map(u => Math.round(u * 1e4) / 1e4).join(" ")} ${c})`;
}
function ksb(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n, t[2] + (e[2] - t[2]) * n];
}
function F6c(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function osE(t, e, n) {
  const i = U6c(.12, e, n),
    r = U6c(e, .93, n),
    s = .9 + .1 * Math.max(0, 1 - n * n) ** .225,
    o = a => {
      const l = t.inner[a] + (t.mid[a] - t.inner[a]) * i;
      return (l + (t.rim[a] - l) * r) * s;
    };
  return [o(0), o(1), o(2)];
}
function wsb(t, e, n) {
  return `matrix(${ppt(t[0] * n)} 0 0 ${ppt(t[1] * n)} ${e([0, 0])})`;
}
function B6c(t, e) {
  return Uw("radialGradient", {
    id: t,
    gradientUnits: "userSpaceOnUse",
    cx: 0,
    cy: 0,
    r: 1,
    fx: e.focus,
    fy: 0,
    gradientTransform: e.transform
  }, e.stops.map(n => Uw("stop", {
    offset: n.offset,
    "stop-color": n.color,
    "stop-opacity": n.opacity
  })));
}
function U6c(t, e, n) {
  const i = Math.min(1, Math.max(0, (n - t) / (e - t)));
  return i * i * (3 - 2 * i);
}
function ppt(t) {
  return String(Math.round(t * 100) / 100);
}
var j6c,
  $6c,
  y8n,
  H6c,
  Csb,
  Tsb,
  Esb,
  Isb,
  xsb,
  Asb,
  Rsb,
  Psb,
  Msb,
  Dsb = L({
    "sphere-svg.ts"() {
      "use strict";

      E(), vOc(), NOc(), o8n(), esb(), OrE(), XrE(), MGs(), Rrb(), j6c = 48, $6c = 11, y8n = .055, H6c = Math.PI * .999, Csb = .4, Tsb = .0035, Esb = .75, Isb = .45, xsb = 1.8, Asb = .8, Rsb = gOc.map(nsE), Psb = 192, Msb = Math.PI / 48;
    }
  });
function asE(t, e) {
  const {
      kind: n,
      isReducedMotion: i
    } = t,
    r = mx(t.amount, 0, 1),
    s = mx(t.swap, 0, 1),
    o = s < .999 ? t.outgoing : null,
    a = z => z === n ? r * s : z === o ? r * (1 - s) : 0,
    l = z => z === n ? t.clock : t.outgoingClock,
    c = mx(r / Lsb, 0, 1),
    d = n === "pencil" || o === "pencil" ? s >= .999 ? UGs(n) : uib(UGs(o), UGs(n), SGi(s)) : V6c,
    h = n ? FGs[n] * s + (o ? FGs[o] : FGs[n]) * (1 - s) : 19,
    p = a("dots"),
    f = n === "dots" || o === "dots",
    g = f ? X6c(l("dots"), 1, r, i) : nob;
  let _ = f ? 1 + (g.pop - 1) * (p / Math.max(r, .001)) : 1;
  const b = a("receive");
  if (b > .004) {
    const z = $Xe(l("receive").stateTime * 1e3 / BGs),
      K = mx((z - .58) / .34, 0, 1);
    _ *= 1 + .11 * Math.sin(K * Math.PI) * b;
  }
  const y = a("send");
  if (y > .004) {
    const z = $Xe(l("send").stateTime * 1e3 / z6c),
      K = z < .18 ? -.06 * Math.sin(z / .18 * Math.PI) : 0,
      G = z >= .18 && z < .42 ? .05 * Math.sin((z - .18) / .24 * Math.PI) : 0;
    _ *= 1 + (K + G) * y;
  }
  const S = a("bang");
  S > .004 && (_ *= 1 + .04 * Math.exp(-(l("bang").stateTime % 2.2) * 5.5) * S);
  let k = 0,
    w = 0,
    T = 0;
  const I = a("pencil");
  if (I > .004) {
    const z = jGs(l("pencil").stateTime * 1e3);
    k += z.x * I, w += (z.y + z.wig * .5) * I, T += z.rot * I;
  }
  S > .004 && (w += 58 * S);
  const A = a("ball");
  A > .004 && (w += oob(l("ball").stateTime) * A);
  const P = h / qs * _,
    M = a("standby"),
    N = M > 0 ? (.28 + .2 * Math.sin(l("standby").stateTime * 1e3 * .0016)) * M : 0,
    O = {
      scale: 1 - r + P * r,
      dx: k * r,
      dy: -g.lift * p + w * r,
      rotation: T * r,
      opacity: (1 - (1 - g.tone) * p) * (1 - N),
      round: SGi(c),
      ring: d
    },
    U = 1 - Ltb(mx((e - 44) / 90, 0, 1)),
    j = n == null ? 1 : G6c[n],
    $ = o ? G6c[o] : j,
    H = 1 + (j * s + $ * (1 - s) - 1) * r * U,
    W = [];
  for (const z of [o, n]) {
    if (z == null) continue;
    const K = a(z);
    K > .004 && W.push(...kob(z, K, l(z), h, i));
  }
  return {
    core: O,
    isFaceVisible: r < .5,
    zoom: H,
    parts: W.filter(z => z.opacity > 0)
  };
}
var Nsb,
  Lsb,
  W6c,
  Osb,
  FGs,
  G6c,
  Fsb,
  q6c,
  Bsb,
  Usb,
  jsb,
  $sb,
  Hsb,
  z6c,
  BGs,
  GGi,
  S8n,
  qGi,
  Wsb,
  Gsb,
  qsb,
  zsb,
  Vsb,
  Ksb,
  $Xe,
  Ysb,
  V6c,
  K6c,
  Xsb,
  UGs,
  Qsb,
  Zsb,
  Jsb,
  eob,
  HXe,
  zGi,
  Y6c,
  tob,
  nob,
  X6c,
  iob,
  rob,
  sob,
  oob,
  jGs,
  Q6c,
  aob,
  lob,
  cob,
  uob,
  dob,
  hob,
  pob,
  mob,
  fob,
  gob,
  vob,
  _ob,
  bob,
  yob,
  Sob,
  kob,
  lsE = L({
    "morph-parts.ts"() {
      "use strict";

      E(), xGi(), iGs(), wOc(), $ib(), Nsb = -15 + 259 / 2, Lsb = .62, W6c = 96, Osb = Math.PI * 2, FGs = {
        dots: 22,
        orbit: 19,
        radar: 19,
        progress: 19,
        gather: 19,
        wave: 16,
        send: 20,
        receive: 20,
        dock: 20,
        ball: 18,
        pencil: 17,
        bang: 13,
        standby: 13
      }, G6c = {
        dots: 1.5,
        orbit: 1.14,
        radar: 1.14,
        progress: 1.32,
        gather: 1.15,
        wave: 1.42,
        send: 1.12,
        receive: 1.12,
        dock: 1.3,
        ball: 1.22,
        pencil: 1.18,
        bang: 1.28,
        standby: 1.75
      }, Fsb = 22, q6c = 62, Bsb = .84, Usb = .22, jsb = 1.02, $sb = 9, Hsb = 1400, z6c = 1500, BGs = 1700, GGi = 2500, S8n = .68, qGi = GGi * S8n, Wsb = 2.4, Gsb = 64, qsb = 120, zsb = kOc("progress") * 1e3, Vsb = kOc("spawning") * 1e3, Ksb = [-2, -1, 1, 2], $Xe = t => (t % 1 + 1) % 1, Ysb = (t, e) => {
        const n = t.length,
          i = e / n * Math.PI * 2,
          r = Math.cos(i),
          s = Math.sin(i);
        return Array.from({
          length: n
        }, (o, a) => {
          const [l, c] = t[((a - e) % n + n) % n],
            u = l - qs,
            d = c - qs;
          return [qs + u * r - d * s, qs + u * s + d * r];
        });
      }, V6c = Array.from({
        length: W6c
      }, (t, e) => {
        const n = e / W6c * Osb;
        return [qs + Math.cos(n) * qs, qs + Math.sin(n) * qs];
      }), K6c = ZOc(88, 18).ring, Xsb = Ysb(K6c, K6c.length / 2), UGs = t => t === "pencil" ? Xsb : V6c, Qsb = (t, e) => {
        const n = t / 2,
          i = qs - e / 2 + n,
          r = qs + e / 2 - n;
        return `M${qs - n} ${i}A${n} ${n} 0 0 1 ${qs + n} ${i}L${qs + n} ${r}A${n} ${n} 0 0 1 ${qs - n} ${r}Z`;
      }, Zsb = (t, e, n) => {
        const i = t / 2,
          r = e / 2,
          s = qs - n / 2,
          o = qs + n / 2;
        return `M${qs - i} ${s + i}A${i} ${i} 0 0 1 ${qs + i} ${s + i}L${qs + r} ${o - r}A${r} ${r} 0 0 1 ${qs - r} ${o - r}Z`;
      }, Jsb = Qsb(30, 88), eob = Zsb(30, 17, 96), HXe = (t, e, n, i, r) => ({
        type: "disc",
        key: t,
        cx: e,
        cy: n,
        r: i,
        opacity: r
      }), zGi = (t, e, n, i) => ({
        type: "ring",
        key: t,
        cx: qs,
        cy: qs,
        r: e,
        width: n,
        opacity: i
      }), Y6c = (t, e, n, i) => ({
        type: "shape",
        key: t,
        d: e,
        transform: n,
        opacity: i
      }), tob = (t, e, n, i) => ({
        type: "stroke",
        key: t,
        d: e,
        width: n,
        opacity: i
      }), nob = {
        lift: 0,
        pop: 1,
        tone: 1
      }, X6c = (t, e, n, i) => {
        const r = $Xe(t.stateTime * 1e3 / Hsb + .119),
          s = Math.abs(r - e / 3),
          o = Math.min(s, 1 - s),
          a = i ? 1 : Math.exp(-(o * o) / (2 * .15 * .15)),
          l = i ? 0 : 1;
        return {
          lift: a * $sb * n * l,
          pop: 1 + l * (Bsb + Usb * a - 1),
          tone: 1 - l * .5 * (1 - a)
        };
      }, iob = t => .42 + .29 * Math.sin(t * .0021) * Math.sin(t * .0034) + .29 * Math.sin(t * .0013 + 1.7), rob = (t, e) => iob(t) * (.55 + .45 * Math.sin(t * .012 - Math.abs(e) * 1.05)), sob = t => -Math.PI * 1.25 + SOc(t)() * Math.PI * 1.5, oob = t => {
        const i = 1082.2060353798126,
          r = 40,
          s = Math.sqrt(2 * r / i);
        if (t < s) return .5 * i * t * t;
        const o = $Xe((t - s) / .62);
        return r - 208 * o * (1 - o);
      }, jGs = t => {
        const e = $Xe(t / GGi);
        if (e < S8n) {
          const i = e / S8n,
            r = i * i * (3 - 2 * i),
            s = mx(i / .08, 0, 1) * mx((1 - i) / .08, 0, 1);
          return {
            x: -54 + 118 * r,
            y: 26,
            wig: Math.sin(i * 24) * 3.2 * s,
            rot: 17 + Math.sin(t * 6e-4) * 1
          };
        }
        const n = SGi((e - S8n) / (1 - S8n));
        return {
          x: 64 - 118 * n,
          y: 26 - 20 * Math.sin(n * Math.PI),
          wig: 0,
          rot: 17 - 2 * Math.sin(n * Math.PI) + Math.sin(t * 6e-4) * 1
        };
      }, Q6c = t => {
        const e = jGs(t);
        return [qs + e.x, qs + e.y + e.wig + 19];
      }, aob = (() => {
        const t = [];
        for (let e = 0; e < qGi; e++) {
          const n = Q6c(e),
            i = t[t.length - 1];
          (i === void 0 || Math.hypot(n[0] - i.point[0], n[1] - i.point[1]) > Wsb) && t.push({
            at: e,
            point: n
          });
        }
        return t;
      })(), lob = t => {
        const e = $Xe(t / GGi) * GGi,
          n = Math.min(e, qGi),
          i = aob.filter(a => a.at <= n),
          r = i.length > 0 ? i[i.length - 1].at : n,
          s = n > r ? [Q6c(n)] : [],
          o = [...i.map(a => a.point), ...s].slice(-Gsb);
        return e < qGi ? o : o.slice(Math.floor((e - qGi) / 1e3 * qsb));
      }, cob = t => {
        const e = t.length;
        let n = `M${t[0][0].toFixed(1)} ${t[0][1].toFixed(1)}`;
        if (e === 2) return n + `L${t[1][0].toFixed(1)} ${t[1][1].toFixed(1)}`;
        for (let i = 0; i < e - 1; i++) {
          const r = t[Math.max(i - 1, 0)],
            s = t[i],
            o = t[i + 1],
            a = t[Math.min(i + 2, e - 1)],
            l = s[0] + (o[0] - r[0]) / 6,
            c = s[1] + (o[1] - r[1]) / 6,
            u = o[0] - (a[0] - s[0]) / 6,
            d = o[1] - (a[1] - s[1]) / 6;
          n += `C${l.toFixed(1)} ${c.toFixed(1)} ${u.toFixed(1)} ${d.toFixed(1)} ${o[0].toFixed(1)} ${o[1].toFixed(1)}`;
        }
        return n;
      }, uob = (t, e, n) => {
        const i = [qs - q6c, qs + q6c],
          r = [];
        for (let s = 0; s < 2; s++) {
          const o = mx((t - s * .12) / (1 - s * .12), 0, 1);
          if (o <= .004) continue;
          const a = cfe(o),
            l = kGi(o),
            c = X6c(e, s === 0 ? 0 : 2, t, n);
          r.push(HXe(`dots.${s}`, qs + (i[s] - qs) * l, qs - c.lift, Fsb * a * c.pop * jsb, a * c.tone));
        }
        return r;
      }, dob = (t, e) => {
        const n = cfe(t),
          i = 52 * kGi(t),
          r = 12,
          s = e.stateTime * 1e3 * .0017;
        return Array.from({
          length: 5
        }, (o, a) => {
          const l = s + a * Math.PI * 2 / 5,
            c = Math.cos(l),
            u = .5 + .5 * mx(c, 0, 1);
          return HXe(`orbit.${a}`, qs + i * Math.sin(l), qs - i * .42 * Math.cos(l), Math.max(r * u * n, .3), mx((c + .4) / .6, .18, 1) * n);
        });
      }, hob = (t, e, n) => {
        const i = cfe(t),
          r = 1300,
          s = 104;
        return Array.from({
          length: 3
        }, (o, a) => {
          const l = $Xe(e.stateTime * 1e3 / r + a / 3);
          return zGi(`radar.${a}`, n + (s - n) * l, 3.4 * (1 - l * .55), i * (1 - l) * .9);
        });
      }, pob = (t, e) => {
        const n = cfe(t),
          i = 62 * kGi(t),
          r = mx(e.shotTime * 1e3 / zsb, 0, 1),
          s = mx(r / .85, 0, 1),
          o = zGi("progress.track", i, 5, n * .16);
        return s <= 0 ? [o] : [o, {
          type: "ring",
          key: "progress.arc",
          cx: qs,
          cy: qs,
          r: i,
          width: 5,
          opacity: n,
          arc: {
            fraction: s,
            startDeg: -90
          }
        }];
      }, mob = (t, e) => {
        const n = cfe(t),
          i = [];
        for (let r = 0; r < 5; r++) {
          const s = mx((e.shotTime * 1e3 / Vsb - r * .09) / .62, 0, 1);
          if (s >= 1) continue;
          const o = 1 - Math.pow(1 - s, 3),
            a = r * 2.4 + s * 2.2,
            l = 96 * (1 - o);
          i.push(HXe(`gather.${r}`, qs + l * Math.cos(a), qs + l * Math.sin(a) * .8, 9 * (.5 + .5 * o) * n, n * mx(s * 5, 0, 1) * (1 - o * .25)));
        }
        return i;
      }, fob = (t, e) => {
        const n = e.stateTime * 1e3,
          i = 44,
          r = [];
        for (const s of Ksb) {
          const o = mx((t - Math.abs(s) * .1) / (1 - Math.abs(s) * .1), 0, 1);
          if (o <= .004) continue;
          const a = kGi(o),
            l = rob(n, s),
            c = (7 + 9 * mx(l, .08, 1)) * cfe(o),
            u = 6 * mx(l, 0, 1) * o;
          r.push(HXe(`wave.${s}`, qs + s * i * a, qs - u, c, o));
        }
        return r;
      }, gob = (t, e) => {
        const n = cfe(t),
          i = $Xe(e.stateTime * 1e3 / z6c),
          r = mx((i - .18) / .55, 0, 1),
          s = r * r * (.4 + .6 * r),
          o = .74,
          a = -.62,
          l = [];
        if (r > 0 && r < 1) {
          const h = 108 * s;
          l.push(HXe("send.packet", qs + o * h, qs + a * h, 10 * (1 - s * .55) * n, n * (1 - s * s)));
        }
        const c = mx((i - .26) / .55, 0, 1),
          u = c * c * (.4 + .6 * c);
        if (r > 0 && c > 0 && c < 1) {
          const h = 108 * u;
          l.push(HXe("send.streak", qs + o * h, qs + a * h, 5 * (1 - u * .6) * n, n * .3 * (1 - u)));
        }
        const d = mx((i - .18) / .3, 0, 1);
        return d > 0 && d < 1 && l.push(zGi("send.launch", 20 + 34 * cfe(d), 2.8 * (1 - d), n * (1 - d) * .8)), l;
      }, vob = (t, e) => {
        const n = cfe(t),
          i = e.stateTime * 1e3,
          r = sob(Math.floor(i / BGs)),
          s = $Xe(i / BGs),
          o = mx(s / .6, 0, 1),
          a = 1 - Math.pow(1 - o, 3),
          l = Math.cos(r),
          c = Math.sin(r),
          u = 108 * (1 - a),
          d = [];
        if (o < 1) {
          const p = 18 * Math.sin(o * Math.PI) * (1 - a * .7);
          d.push(HXe("receive.packet", qs + l * u - c * p, qs + c * u + l * p, 3.5 + 6.5 * a, n * mx(o * 3.5, 0, 1) * (.3 + .7 * a)));
        }
        const h = mx((s - .58) / .32, 0, 1);
        return h > 0 && h < 1 && d.push(zGi("receive.absorb", 20 + 26 * cfe(h), 2.8 * (1 - h), n * (1 - h) * .8)), d;
      }, _ob = (t, e) => {
        const n = cfe(t),
          i = e.stateTime * 1e3,
          r = 42,
          s = 1.1,
          o = [];
        for (let a = 0; a < 2; a++) {
          const l = mx((e.stateTime - (.2 + a * 1.3)) / .9, 0, 1);
          if (l <= 0) continue;
          const c = 1 - Math.pow(1 - l, 3),
            u = i * .001 * s + a * Math.PI,
            d = qs + r * Math.sin(u),
            h = qs + r * .5 * Math.cos(u) + Math.sin(i * .003 + a) * 2,
            p = qs - 120 + a * 30,
            f = qs + 95;
          o.push(HXe(`dock.${a}`, p + (d - p) * c, f + (h - f) * c, (7 + 3 * c) * n, n * mx(l * 4, 0, 1)));
        }
        return o;
      }, bob = (t, e) => {
        const n = e.stateTime * 1e3,
          i = jGs(n),
          r = (i.rot - 90) * Math.PI / 180,
          s = 68,
          o = Math.cos(r) * s,
          a = Math.sin(r) * s,
          l = qs + (i.x + o) * t,
          c = qs + (i.y + i.wig * .15 + a) * t,
          u = [Y6c("pencil.shaft", Jsb, `translate(${l.toFixed(1)} ${c.toFixed(1)}) rotate(${(i.rot * t).toFixed(1)}) scale(${cfe(t).toFixed(3)}) translate(${-qs} ${-qs})`, mx(t * 1.6 - .3, 0, 1))],
          d = lob(n);
        return d.length >= 2 && u.push(tob("pencil.ink", cob(d), 6, mx(t * 1.2, 0, 1))), u;
      }, yob = (t, e) => {
        const n = e.stateTime,
          i = cfe(mx(t * 1.1, 0, 1)),
          r = Math.exp(-(n % 2.2) * 5.5),
          s = Math.sin(n * 42) * 2.2 * r;
        return [Y6c("bang.bar", eob, `translate(0 ${(-26 - (1 - i) * 70).toFixed(1)}) rotate(${s.toFixed(2)} ${qs} ${(qs - 74).toFixed(1)}) translate(${qs} ${qs}) scale(${mx(t * 1.2, 0, 1).toFixed(3)}) translate(${-qs} ${-qs})`, mx(t * 1.5 - .2, 0, 1))];
      }, Sob = (t, e) => {
        const n = .5 + .5 * Math.sin(e.stateTime * 1e3 * .0016);
        return [HXe("standby.halo", qs, qs, 26 + 7 * n, cfe(t) * (.06 + .1 * n))];
      }, kob = (t, e, n, i, r) => {
        switch (t) {
          case "dots":
            return uob(e, n, r);
          case "orbit":
            return dob(e, n);
          case "radar":
            return hob(e, n, i);
          case "progress":
            return pob(e, n);
          case "gather":
            return mob(e, n);
          case "wave":
            return fob(e, n);
          case "send":
            return gob(e, n);
          case "receive":
            return vob(e, n);
          case "dock":
            return _ob(e, n);
          case "ball":
            return [];
          case "pencil":
            return bob(e, n);
          case "bang":
            return yob(e, n);
          case "standby":
            return Sob(e, n);
        }
      };
    }
  });
function wob(t, e, n) {
  return e === "sphere" ? ZrE({
    ...t,
    body: e
  }, n) : irE({
    ...t,
    body: e
  }, n);
}
function csE(t, e, n = e) {
  const i = t.bodies.map(({
      body: u,
      weight: d
    }) => ({
      shape: wob(t, u, e),
      weight: d
    })).sort((u, d) => d.weight - u.weight),
    r = i[0]?.shape.center ?? [e / 2, e / 2],
    s = i[0]?.shape.radius ?? 0,
    o = urE([Cob, ...i.map(({
      shape: u
    }) => crE(u.body, u.center))]),
    a = Krb(i.map(({
      shape: u,
      weight: d
    }) => ({
      outline: drE(u.body, u.center, o),
      weight: d
    }))),
    l = t.morph == null ? null : asE(t.morph, n),
    c = mrn * e / 2 / qs;
  return {
    size: e,
    center: r,
    body: l == null || l.core.round === 0 ? a : _rE(a, hsE(l, r, s, o), l.core.round),
    eyes: i.length === 1 ? i[0]?.shape.eyes ?? [] : fsE(i),
    head: l == null || t.morph == null ? null : psE(l, t.morph.amount, t.zoom, c),
    parts: l?.parts ?? [],
    markScale: c,
    zoom: l?.zoom ?? 1
  };
}
function usE(t, e, n, i, r = n, s = n) {
  return dsE(csE(t, n, r), e, i, s);
}
function dsE(t, e, n, i = t.size) {
  const {
      size: r,
      center: s
    } = t,
    o = MOc(e),
    a = Xrb(t.body),
    l = t.eyes.map(Xrb).join(""),
    c = [],
    u = [Uw("path", {
      d: a,
      fill: o
    })];
  l !== "" && e.cutout ? (c.push(Uw("mask", {
    id: `${n}-holes`,
    maskUnits: "userSpaceOnUse",
    x: 0,
    y: 0,
    width: r,
    height: r
  }, [Uw("rect", {
    width: r,
    height: r,
    fill: "#fff"
  }), Uw("path", {
    d: l,
    fill: "#000"
  })])), u[0] = Uw("path", {
    d: a,
    fill: o,
    mask: `url(#${n}-holes)`
  })) : l !== "" && (c.push(Uw("clipPath", {
    id: `${n}-body`
  }, [Uw("path", {
    d: a
  })])), u.push(Uw("path", {
    d: l,
    fill: DOc(e),
    "clip-path": `url(#${n}-body)`
  })));
  const d = t.head,
    h = d == null ? u : [Uw("g", {
      transform: `translate(${A5(s[0] + d.translate[0])} ${A5(s[1] + d.translate[1])}) rotate(${A5(d.rotation)}) scale(${A5(d.scale, 5)}) translate(${A5(-s[0])} ${A5(-s[1])})`,
      ...(d.opacity < 1 ? {
        opacity: A5(d.opacity, 3)
      } : {})
    }, u)],
    p = t.parts.length === 0 ? [] : [Uw("g", {
      transform: `translate(${r / 2} ${r / 2}) scale(${A5(t.markScale, 5)}) translate(${-qs} ${-qs})`
    }, t.parts.map(_ => msE(_, o)))],
    f = r / 2 + (Nsb - qs) * t.markScale,
    g = t.zoom === 1 ? [...p, ...h] : [Uw("g", {
      transform: `translate(${A5(f)} ${A5(f)}) scale(${A5(t.zoom, 5)}) translate(${A5(-f)} ${A5(-f)})`
    }, [...p, ...h])];
  return R6c(r, n, i, [...(c.length === 0 ? [] : [Uw("defs", {}, c)]), ...g]);
}
function hsE(t, e, n, i) {
  const r = n / qs,
    s = t.core.ring.map(([o, a]) => [e[0] + (o - qs) * r, e[1] + (a - qs) * r]);
  return prE(s, e, i);
}
function psE(t, e, n, i) {
  const {
      core: r
    } = t,
    s = 1 - e,
    o = e > 0 ? (r.scale - s) / e : 0;
  return {
    translate: [r.dx * i, r.dy * i],
    rotation: r.rotation,
    scale: s + o * (mrn / n) * e,
    opacity: r.opacity
  };
}
function msE(t, e) {
  const n = t.opacity < 1 ? {
    opacity: A5(t.opacity, 3)
  } : {};
  switch (t.type) {
    case "disc":
      return Uw("circle", {
        cx: A5(t.cx),
        cy: A5(t.cy),
        r: A5(t.r),
        fill: e,
        ...n
      });
    case "ring":
      {
        const i = 2 * Math.PI * t.r,
          r = t.arc == null ? {} : {
            "stroke-dasharray": `${A5(i * t.arc.fraction)} ${A5(i)}`,
            transform: `rotate(${A5(t.arc.startDeg)} ${A5(t.cx)} ${A5(t.cy)})`
          };
        return Uw("circle", {
          cx: A5(t.cx),
          cy: A5(t.cy),
          r: A5(t.r),
          fill: "none",
          stroke: e,
          "stroke-width": A5(t.width),
          ...r,
          ...n
        });
      }
    case "shape":
      return Uw("path", {
        d: t.d,
        transform: t.transform,
        fill: e,
        ...n
      });
    case "stroke":
      return Uw("path", {
        d: t.d,
        fill: "none",
        stroke: e,
        "stroke-width": A5(t.width),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        ...n
      });
  }
}
function fsE(t) {
  const e = (t[0]?.shape.radius ?? 0) * Eob,
    n = [];
  return t.forEach(({
    shape: i
  }, r) => {
    for (const s of i.eyes) {
      const o = Yrb(s),
        a = gsE(n, r, o, e);
      if (a != null) {
        a.loops[r] = s;
        continue;
      }
      const l = t.map(() => null);
      l[r] = s, n.push({
        anchor: o,
        loops: l
      });
    }
  }), n.map(i => {
    const r = i.loops.map(o => o == null ? null : mrE(o)),
      s = vrE([Tob, ...r.map(o => o?.stations ?? [])]);
    return Krb(t.map(({
      weight: o
    }, a) => {
      const l = r[a];
      return {
        outline: l == null ? brE(i.anchor, s.length) : frE(l, s),
        weight: o
      };
    }));
  });
}
function gsE(t, e, n, i) {
  let r = null,
    s = i;
  for (const o of t) {
    if (o.loops[e] != null) continue;
    const a = Math.hypot(o.anchor[0] - n[0], o.anchor[1] - n[1]);
    a < s && (r = o, s = a);
  }
  return r;
}
function A5(t, e = 2) {
  const n = 10 ** e;
  return String(Math.round(t * n) / n);
}
var Cob,
  Tob,
  Eob,
  Iob = L({
    "transition-svg.ts"() {
      "use strict";

      E(), xGi(), Vrb(), lsE(), esb(), NOc(), Dsb(), MGs(), _Gs(), Cob = lrE(192), Tob = grE(96), Eob = .6;
    }
  });
function vsE(t, e, n, i, r = {}) {
  return Nrb(xob(t, e, n, i, r));
}
function xob(t, e, n, i, r = {}) {
  const [s, ...o] = t.bodies;
  return s == null || o.length > 0 || t.morph != null ? usE(t, e, n, i, r.displaySize ?? n, r.extent) : s.body === "sphere" ? esE(QrE({
    ...t,
    body: s.body
  }, e, n, r), e, i, r.extent) : rrE(nrE({
    ...t,
    body: s.body
  }, e, n, r), i, r.extent);
}
var Aob = L({
  "render.ts"() {
    "use strict";

    E(), Vrb(), Dsb(), MGs(), Iob();
  }
});
function _sE(t, e) {
  const n = [],
    i = [];
  Rob(e, n, i);
  const r = Z6c.get(t);
  if (r != null && t.firstChild === r.root && bsE(r.names, n)) {
    for (let a = 0; a < i.length; a++) i[a] !== r.values[a] && (r.slots[a].value = i[a]);
    r.values = i;
    return;
  }
  const s = Pob(t.ownerDocument, e);
  t.replaceChildren(s);
  const o = [s, ...s.querySelectorAll("*")].flatMap(a => [...a.attributes]);
  Z6c.set(t, {
    root: s,
    names: n,
    slots: o,
    values: i
  });
}
function Rob(t, e, n) {
  e.push(t.tag);
  for (const [i, r] of Object.entries(t.attrs)) e.push(i), n.push(String(r));
  for (const i of t.children) Rob(i, e, n);
  e.push(Dob);
}
function Pob(t, e) {
  const n = t.createElementNS(Mob, e.tag);
  for (const [i, r] of Object.entries(e.attrs)) n.setAttribute(i, String(r));
  for (const i of e.children) n.append(Pob(t, i));
  return n;
}
function bsE(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
var Z6c,
  Mob,
  Dob,
  ysE = L({
    "svg-writer.ts"() {
      "use strict";

      E(), Z6c = new WeakMap(), Mob = "http://www.w3.org/2000/svg", Dob = "/";
    }
  });
import { forwardRef as SsE, useEffect as WXe, useId as ksE, useImperativeHandle as wsE, useRef as GXe } from "./react-runtime/react/esm-index-production.js";
import { jsx as CsE, jsxs as TsE } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EsE(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++) e = Math.imul(e ^ t.charCodeAt(n), 16777619);
  return e >>> 0;
}
function IsE() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function xsE(t, e) {
  return {
    display: "inline-block",
    position: "relative",
    flexShrink: 0,
    width: t,
    height: t,
    lineHeight: 0,
    ...e
  };
}
function AsE(t) {
  const e = `${bGs(t) * 100}%`;
  return {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: e,
    height: e,
    transform: "translate(-50%, -50%)",
    pointerEvents: "none"
  };
}
var $Gs,
  Nob,
  Lob,
  Oob,
  RsE = L({
    "MotionMark.tsx"() {
      "use strict";
      "use client";

      E(), qnb(), POc(), yOc(), LnE(), Aob(), ysE(), _Gs(), $Gs = 48, Nob = 60, Lob = .1, Oob = SsE(function ({
        body: e,
        appearance: n,
        size: i,
        fill: r = mrn,
        resolution: s,
        id: o,
        seed: a,
        state: l,
        clip: c = null,
        morph: u = null,
        maxFrameRate: d = 60,
        isPlaying: h = !0,
        isEmphasized: p = !1,
        isFollowingPointer: f = !1,
        isStatic: g = !1,
        isProof: _ = !1,
        className: b,
        style: y,
        children: S
      }, k) {
        const w = `motion-${ksE().replace(/[^a-zA-Z0-9_-]/g, "")}`,
          T = o ?? w,
          I = GXe(null),
          A = GXe(null),
          P = GXe(null);
        P.current ??= Onb({
          body: e
        });
        const M = P.current,
          N = GXe(null);
        N.current ??= IsE();
        const O = g || N.current,
          U = h && !O,
          j = GXe(null);
        j.current == null && l !== void 0 && (j.current = NnE(M, l, {
          seed: EsE(a ?? T),
          isCompact: typeof i == "number" ? i < $Gs : !0,
          isResting: !U
        }));
        const $ = j.current,
          H = GXe(typeof i == "number" ? i : 0),
          W = GXe(null),
          z = GXe(U);
        z.current = U;
        const K = () => {
            const X = A.current,
              ee = H.current,
              te = s ?? Math.round(ee * bGs(r) * 100) / 100;
            if (X == null || te <= 0) return;
            const ie = xob(M.frame(), n, te, T, {
              isProof: _,
              displaySize: ee > 0 ? ee : te,
              extent: "100%"
            });
            _sE(X, ie);
          },
          G = GXe(K);
        G.current = K;
        const Y = () => {
            if (O) {
              M.pause(), M.seek(0);
              for (let X = 0; X < Nob; X++) M.advance(Lob);
              G.current();
              return;
            }
            G.current(), W.current?.wake();
          },
          Q = GXe(Y);
        return Q.current = Y, wsE(k, () => ({
          setExpression: (X, ee) => {
            M.setExpression(X, ee), Q.current();
          },
          blink: () => {
            M.blink(), Q.current();
          },
          look: X => {
            M.look(X), Q.current();
          },
          restart: () => {
            M.seek(0), M.play(), Q.current();
          },
          poke: (X, ee) => {
            N.current !== !0 && (M.poke(X, ee), Q.current());
          },
          gaze: X => {
            N.current !== !0 && (M.setGaze(X), Q.current());
          }
        }), [M]), WXe(() => {
          M.setBody(e, {
            isInstant: O
          }), Q.current();
        }, [M, e]), WXe(() => {
          $ == null && c != null && M.load(c, {
            isPlaying: U
          }), Q.current();
        }, [M, $, c]), WXe(() => {
          $ == null && M.setMorph(u, {
            isInstant: O
          }), Q.current();
        }, [M, $, u]), WXe(() => {
          l !== void 0 && $?.setState(l), Q.current();
        }, [$, l]), WXe(() => {
          $?.setEmphasis(p), Q.current();
        }, [$, p]), WXe(() => {
          $ != null ? $.setResting(!U) : U ? M.play() : M.pause(), Q.current();
        }, [M, $, U]), WXe(() => {
          Q.current();
        }, [n, r, s, _]), WXe(() => {
          const X = I.current;
          if (typeof i == "number") {
            H.current = i, $?.setCompact(i < $Gs), Q.current();
            return;
          }
          if (X == null || typeof ResizeObserver > "u") return;
          const ee = new ResizeObserver(te => {
            const ie = te.at(-1)?.contentRect.width ?? 0;
            ie !== H.current && (H.current = ie, $?.setCompact(ie < $Gs), Q.current());
          });
          return ee.observe(X), () => ee.disconnect();
        }, [$, i]), WXe(() => {
          if (M.setGazeAlways(f), !f) return;
          const X = ee => {
            const te = I.current;
            te != null && (M.setGaze(_nb(te.getBoundingClientRect(), {
              x: ee.clientX,
              y: ee.clientY
            })), W.current?.wake());
          };
          return window.addEventListener("pointermove", X, {
            passive: !0
          }), () => {
            window.removeEventListener("pointermove", X), M.setGaze(null), W.current?.wake();
          };
        }, [M, f]), WXe(() => {
          const X = I.current;
          if (O || X == null) return;
          const ee = 1e3 / Math.max(1, d);
          let te = 0,
            ie = 0,
            re = !1,
            se = !0;
          const oe = ae => {
              if (te = 0, ae - ie < ee - 1) {
                te = requestAnimationFrame(oe);
                return;
              }
              const de = (ae - ie) / 1e3;
              if (ie = ae, document.hidden || (z.current && $?.advance(de), M.advance(de)), G.current(), !z.current && M.isSettled) {
                re = !1;
                return;
              }
              te = requestAnimationFrame(oe);
            },
            le = () => {
              re || !se || (re = !0, ie = performance.now(), te = requestAnimationFrame(oe));
            },
            ce = typeof IntersectionObserver > "u" ? null : new IntersectionObserver(ae => {
              if (se = ae.at(-1)?.isIntersecting ?? !0, se) {
                le();
                return;
              }
              cancelAnimationFrame(te), te = 0, re = !1;
            });
          return ce?.observe(X), W.current = {
            wake: le
          }, le(), () => {
            cancelAnimationFrame(te), ce?.disconnect(), W.current = null;
          };
        }, [M, $, O, d]), TsE("span", {
          "aria-hidden": !0,
          className: b,
          ref: I,
          style: xsE(i, y),
          children: [CsE("span", {
            ref: A,
            style: AsE(r)
          }), S]
        });
      });
    }
  });
function Fob(t) {
  switch (t) {
    case "blob":
      return "sphere";
    case "flower":
      return "starFlower";
    case "heart":
      return "heartChubby";
    case "star":
      return "star6";
    default:
      return t;
  }
}
function Bob(t, e) {
  return e == null ? {
    ink: VGi,
    spot: VGi,
    cutout: !0,
    inkPaint: t
  } : {
    ink: VGi,
    spot: VGi,
    cutout: !1,
    inkPaint: t,
    spotPaint: e
  };
}
var VGi,
  Uob = L({
    "product.ts"() {
      "use strict";

      E(), VGi = [0, 0, 0];
    }
  });
function PsE(t, e = yGs) {
  const n = `${t}:${e}`,
    i = e5c.get(n);
  if (i !== void 0) return i;
  const r = J6c * bGs(e),
    s = r / 2;
  let o = 0;
  for (const c of wob(job(t), t, r).body) for (const [u, d] of c) o = Math.max(o, Math.abs(u - s), Math.abs(d - s));
  const a = J6c / 2,
    l = o <= a ? e : e * a / o;
  return e5c.set(n, l), l;
}
function MsE({
  body: t,
  ink: e,
  size: n,
  fill: i = yGs,
  id: r = "grok-bot-still"
}) {
  const s = PsE(t, i),
    o = n * bGs(s),
    a = NsE((o - n) / 2),
    l = Bob(typeof e == "string" ? e : $ob),
    c = vsE(job(t), l, o, r, {
      displaySize: n
    }),
    u = typeof e == "string" ? "" : `<style>svg{--grok-bot-still-ink:${e.light}}@media (prefers-color-scheme:dark){svg{--grok-bot-still-ink:${e.dark}}}</style>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="${a} ${a} ${n} ${n}">${u}${c}</svg>`;
}
function DsE(t) {
  return `data:image/svg+xml,${encodeURIComponent(MsE(t))}`;
}
function job(t) {
  return Onb({
    body: t
  }).frame();
}
function NsE(t) {
  return Math.round(t * 1e3) / 1e3;
}
var $ob,
  J6c,
  e5c,
  LsE = L({
    "still.ts"() {
      "use strict";

      E(), qnb(), POc(), Uob(), Aob(), Iob(), $ob = "var(--grok-bot-still-ink)", J6c = 1e3, e5c = new Map();
    }
  }),
  Hob = L({
    "index.ts"() {
      E(), POc(), yOc(), RsE(), Uob(), LsE();
    }
  });
import { c as Wob } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { use as OsE, useEffect as FsE, useRef as Gob } from "./react-runtime/react/esm-index-production.js";
import { jsx as qob } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BsE(t) {
  let e = t5c.get(t);
  return e === void 0 && (e = Bob(t), t5c.set(t, e)), e;
}
function UsE(t, e) {
  return t?.[0] === e?.[0] && t?.[1] === e?.[1];
}
function jsE(t, e, n) {
  const i = Wob(5);
  let r, s;
  i[0] !== e || i[1] !== n || i[2] !== t ? (r = () => {
    let o = null;
    const a = () => {
      const {
          point: l
        } = t,
        c = e.current,
        u = l === void 0 || c === null ? null : _nb(c.getBoundingClientRect(), l, Vob);
      UsE(o, u) || (o = u, n.current?.gaze(u), c !== null && (u === null ? delete c.dataset.gaze : c.dataset.gaze = u.map($sE).join(",")));
    };
    return a(), t.subscribe(a);
  }, s = [t, e, n], i[0] = e, i[1] = n, i[2] = t, i[3] = r, i[4] = s) : (r = i[3], s = i[4]), FsE(r, s);
}
function $sE(t) {
  return t.toFixed(2);
}