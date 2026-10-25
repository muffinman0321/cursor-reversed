function RnE(t) {
  const e = Ynb.get(t);
  if (e == null) throw new Error(`No motion recipe named ${t}`);
  return e;
}
var Vnb,
  PnE,
  Knb,
  frn,
  LOc,
  Ynb,
  MnE = L({
    "state.ts"() {
      "use strict";

      E(), AnE(), Vnb = [{
        label: "Lifecycle",
        states: ["idle", "listening", "thinking", "streaming", "searching", "reading", "working", "coding", "running", "computing", "controlling", "waiting", "blocked", "finished", "failed", "sleeping", "waking"]
      }, {
        label: "Reactions",
        states: ["happy", "excited", "laughing", "proud", "curious", "playful", "shy", "surprised", "suspicious", "angry", "confused", "sad", "drowsy", "bored", "scared", "celebrate", "approving"]
      }, {
        label: "Morphs",
        states: ["orbit", "radar", "progress", "spawning", "loading", "dictating", "sending", "receiving", "uploading", "writing", "alerting", "bouncing", "powering-down"]
      }, {
        label: "Product",
        states: ["humming", "notifying", "dragging"]
      }, {
        label: "Brand",
        states: ["logo", "showcase", "turntable"]
      }], PnE = Vnb.flatMap(t => t.states), Knb = 120, frn = {
        clips: ["Working_A", "Working_B", "Working_C", "Working_D", "Working_E", "Working_F"]
      }, LOc = {
        idle: {
          clips: ["Idle_B", "Idle_B", "Idle_D", "Idle_B", "Idle_A"],
          compactClips: ["Idle_B"]
        },
        listening: {
          clips: ["Idle_D"],
          face: "calm"
        },
        thinking: {
          clips: ["Idle_B"],
          morph: "thinking"
        },
        streaming: {
          clips: ["Streaming_A", "Streaming_B", "Streaming_C"]
        },
        searching: {
          clips: ["Idle_B"],
          morph: "radar"
        },
        reading: frn,
        working: frn,
        coding: frn,
        running: frn,
        computing: frn,
        controlling: frn,
        waiting: {
          clips: ["Idle_B"],
          morph: "orbit"
        },
        blocked: {
          clips: ["Blocked_A"],
          next: "drowsy",
          holdSeconds: Knb
        },
        finished: {
          clips: ["Done_B", "Done_A"],
          face: "happy",
          next: "idle"
        },
        failed: {
          clips: ["Blocked_B"],
          next: "idle"
        },
        sleeping: {
          clips: ["Idle_B"],
          face: "sleepy"
        },
        waking: {
          clips: ["Idle_B"],
          face: "surprised",
          next: "idle",
          holdSeconds: 1.6
        },
        happy: {
          clips: ["Done_A"]
        },
        excited: {
          clips: ["Done_C"]
        },
        laughing: {
          clips: ["Done_B"]
        },
        proud: {
          clips: ["Marketing_B"]
        },
        curious: {
          clips: ["Working_B"],
          face: "inspecting"
        },
        playful: {
          clips: ["Bodymoves_A"]
        },
        shy: {
          clips: ["Idle_D"],
          face: "calm"
        },
        surprised: {
          clips: ["Idle_B"],
          face: "surprised"
        },
        suspicious: {
          clips: ["Idle_D"],
          face: "squinted"
        },
        angry: {
          clips: ["Blocked_A"],
          face: "squinted"
        },
        confused: {
          clips: ["Blocked_A"]
        },
        sad: {
          clips: ["Blocked_B"]
        },
        drowsy: {
          clips: ["Blocked_C"]
        },
        bored: {
          clips: ["Idle_B"],
          face: "sleepy"
        },
        scared: {
          clips: ["Idle_D"],
          face: "surprised"
        },
        celebrate: {
          clips: ["Rotation_A"],
          face: "happy"
        },
        approving: {
          clips: ["Rotation_C"],
          next: "idle"
        },
        orbit: {
          clips: ["Idle_B"],
          morph: "orbit"
        },
        radar: {
          clips: ["Idle_B"],
          morph: "radar"
        },
        progress: {
          clips: ["Idle_B"],
          morph: "progress"
        },
        spawning: {
          clips: ["Idle_B"],
          morph: "spawning"
        },
        loading: {
          clips: ["Idle_B"],
          morph: "progress"
        },
        dictating: {
          clips: ["Idle_B"],
          morph: "dictating"
        },
        sending: {
          clips: ["Idle_B"],
          morph: "sending"
        },
        receiving: {
          clips: ["Idle_B"],
          morph: "receiving"
        },
        uploading: {
          clips: ["Idle_B"],
          morph: "uploading"
        },
        writing: {
          clips: ["Idle_B"],
          morph: "writing"
        },
        alerting: {
          clips: ["Idle_B"],
          morph: "alerting"
        },
        bouncing: {
          clips: ["Idle_B"],
          morph: "bouncing"
        },
        "powering-down": {
          clips: ["Idle_B"],
          morph: "powering-down"
        },
        humming: {
          clips: ["Idle_B"],
          face: "calm"
        },
        notifying: {
          clips: ["Done_B"],
          face: "surprised"
        },
        dragging: {
          clips: ["Idle_B"],
          face: "surprised"
        },
        logo: {
          clips: ["Logo_A", "Logo_B"]
        },
        showcase: {
          clips: ["Marketing_A", "Marketing_B", "Marketing_C", "Marketing_D"]
        },
        turntable: {
          clips: ["Rotation_B"]
        }
      }, Ynb = new Map(znb.map(t => [t.name, t]));
    }
  });
function DnE(t, e, n) {
  const i = [...t];
  for (let s = i.length - 1; s > 0; s -= 1) Xnb(i, s, Math.floor(e() * (s + 1)));
  const r = i.findIndex(s => s !== n);
  return r > 0 && Xnb(i, 0, r), i;
}
function Xnb(t, e, n) {
  const i = t[e],
    r = t[n];
  i === void 0 || r === void 0 || (t[e] = r, t[n] = i);
}
function NnE(t, e, n = {}) {
  const i = SOc(n.seed ?? 1),
    r = new Map();
  let s = n.isCompact ?? !1,
    o = n.isResting ?? !1,
    a = !1,
    l = o,
    c = e,
    u = LOc[e],
    d = 0,
    h = 0,
    p = t.loopCount,
    f = null;
  const g = () => s && u.compactClips != null ? u.compactClips : u.clips,
    _ = () => u.next != null && u.holdSeconds == null,
    b = () => {
      const w = g(),
        T = r.get(w) ?? [];
      return T.length === 0 && T.push(...DnE(w, i, f)), r.set(w, T), T.shift();
    },
    y = () => {
      const w = _() ? g()[h] : b();
      if (p = t.loopCount, w === void 0 || w === f) return;
      const T = l || _();
      t.load(RnE(w), {
        phase: T ? 0 : n.firstPhase ?? i()
      }), l = !0, f = w, p = t.loopCount;
    },
    S = () => {
      t.holdFace(u.face ?? (a ? Qnb : null));
    },
    k = w => {
      c = w, u = LOc[w], d = 0, h = 0, t.setMorph(u.morph ?? null), S(), o || y();
    };
  return o && t.rest(), k(e), {
    get state() {
      return c;
    },
    get clip() {
      return f;
    },
    setState(w) {
      w !== c && k(w);
    },
    setCompact(w) {
      s = w;
    },
    setEmphasis(w) {
      w !== a && (a = w, S());
    },
    setResting(w) {
      if (w !== o) {
        if (o = w, !o) {
          y();
          return;
        }
        t.rest(), f = null;
      }
    },
    advance(w) {
      if (o) return;
      d += w;
      const T = u.next;
      if (T != null && u.holdSeconds != null && d >= u.holdSeconds) {
        k(T);
        return;
      }
      if (t.loopCount !== p) {
        if (T != null && u.holdSeconds == null && (h += 1, h >= g().length)) {
          k(T);
          return;
        }
        y();
      }
    }
  };
}
var Qnb,
  LnE = L({
    "performer.ts"() {
      "use strict";

      E(), wOc(), MnE(), Qnb = "surprised";
    }
  });
function OnE(t, e) {
  const n = cib[t],
    i = n.width / oib,
    r = n.height / aib,
    s = n.gap / EGi;
  return e.every(a => OOc(a) && !(a.fillRing != null && a.fillRing.length > 0)) ? FnE(Jnb(e[0]), Jnb(e[1]), n, i, r, s) : {
    loops: BnE(e, i, s, r, n.shiftY),
    shiftY: 0
  };
}
function FnE(t, e, n, i, r, s) {
  const o = gH(t.width * i),
    a = gH(t.height * i),
    l = gH(e.width * i),
    c = gH(e.height * i),
    u = Math.max(0, gH(Math.min(o, a))),
    d = Math.max(0, gH(Math.max(o, a))),
    h = Math.max(0, gH(Math.min(l, c))),
    p = Math.max(0, gH(Math.max(l, c))),
    f = Math.max(0, gH((EGi + (t.on ? gH(t.cx) : 0) + (e.on ? gH(e.cx) : 0)) * s, EGi * s)),
    g = Math.max(.05, Math.min(1.8, f));
  return {
    loops: [Znb(-1, u, d, -gH(gH(t.tilt) + (o >= a ? 0 : 90)), g), Znb(1, h, p, gH(gH(e.tilt) + (l >= c ? 0 : 90)), g)],
    shiftY: gH(n.shiftY + (gH(t.cy) + gH(e.cy)) / 2 * r, n.shiftY)
  };
}
function Znb(t, e, n, i, r) {
  const s = Math.max(.01, Math.min(1, e)) / 2,
    o = Math.max(.02, Math.min(1.8, Math.max(n, e))) / 2,
    a = -i * Math.PI / 180,
    l = Math.cos(a),
    c = Math.sin(a);
  return Array.from({
    length: UOc
  }, (u, d) => {
    const h = 2 * Math.PI * d / UOc,
      p = t * o * Math.cos(h),
      f = s * Math.sin(h);
    return {
      x: p * l - f * c + t * r / 2,
      y: p * c + f * l
    };
  });
}
function Jnb(t) {
  const e = OOc(t);
  if (!(t.wid > 0) && !e) return jOc;
  const n = t.lidY || 1,
    i = (t.tilt || 0) * (180 / Math.PI);
  if (e) return {
    on: !0,
    oval: !0,
    width: 2 * t.oval[0],
    height: 2 * t.oval[1] * n,
    tilt: i,
    cx: t.off[0],
    cy: t.off[1]
  };
  const r = t.pts;
  if (r.length < 2) return {
    ...jOc,
    cx: t.off[0],
    cy: t.off[1]
  };
  const s = r[0],
    o = r[r.length - 1],
    a = o[0] - s[0],
    l = o[1] - s[1],
    c = Math.hypot(a, l),
    u = 2 * t.wid;
  return {
    on: !0,
    oval: !1,
    width: u,
    height: (c + u) * n,
    tilt: Math.atan2(a, l) * (180 / Math.PI) + i,
    cx: t.off[0] + (s[0] + o[0]) / 2,
    cy: t.off[1] + (s[1] + o[1]) / 2 * n
  };
}
function BnE(t, e, n, i, r) {
  const s = [],
    o = -Math.sin(r);
  return t.forEach((a, l) => {
    const c = OOc(a);
    if (!(a.wid > 0) && !c || !c && a.pts.length < 2) return;
    const u = l === 0 ? -1 : 1,
      d = a.lidY || 1,
      h = Math.cos(a.tilt || 0),
      p = Math.sin(a.tilt || 0),
      f = u * ((EGi / 2 + gH(a.off[0])) * n),
      g = o + gH(a.off[1]) * i,
      _ = (S, k) => {
        const w = S * h - k * p,
          T = S * p + k * h;
        return {
          x: f + u * w * e,
          y: g + T * e * d
        };
      };
    if (a.fillRing != null && a.fillRing.length >= 3) {
      const S = gH(a.off[0]),
        k = gH(a.off[1]);
      s.push(a.fillRing.map(([w, T]) => _(w - S, (T - k) * d)));
      return;
    }
    if (c) {
      const S = [];
      for (let k = 0; k < IGi; k++) {
        const w = 2 * Math.PI * k / IGi;
        S.push(_(a.oval[0] * Math.cos(w), a.oval[1] * d * Math.sin(w)));
      }
      s.push(S);
      return;
    }
    const b = a.wid * e,
      y = a.path != null && a.path.length === lib ? jnE(a.path, _, b) : UnE(a.pts.map(S => _(S[0], S[1])), b);
    y.length > 0 && s.push(y);
  }), s;
}
function UnE(t, e) {
  const n = [];
  for (const c of t) {
    const u = n.at(-1);
    (u == null || Math.hypot(c.x - u.x, c.y - u.y) > 1e-6) && n.push(c);
  }
  if (n.length === 0 || e <= 0) return [];
  const i = nib(n, e);
  if (i != null) return i;
  const r = n.length;
  if (r < 2) return [];
  const s = [],
    o = [];
  for (let c = 0; c < r; c++) {
    const u = n[Math.max(0, c - 1)],
      d = n[Math.min(r - 1, c + 1)],
      h = Math.hypot(d.x - u.x, d.y - u.y) || 1;
    let p = -(d.y - u.y) / h,
      f = (d.x - u.x) / h;
    c > 0 && p * s[c - 1] + f * o[c - 1] < 0 && (p = -p, f = -f), s.push(p), o.push(f);
  }
  const a = sib(n[1].x - n[0].x, n[1].y - n[0].y),
    l = sib(n[r - 1].x - n[r - 2].x, n[r - 1].y - n[r - 2].y);
  return eib(n, s, o, e, a, l);
}
function jnE(t, e, n) {
  if (n <= 0) return [];
  const i = [];
  for (let h = 0; h < 2; h++) {
    const p = iib(t, h),
      f = rib(t, h, 4),
      g = rib(t, h + 1, 2),
      _ = iib(t, h + 1);
    for (let b = h === 0 ? 0 : 1; b < FOc; b++) {
      const y = b / (FOc - 1),
        S = $nE(p, f, g, _, y),
        k = HnE(p, f, g, _, y),
        w = e(S[0], S[1]),
        T = e(S[0] + k[0], S[1] + k[1]);
      i.push({
        x: w.x,
        y: w.y,
        tx: T.x - w.x,
        ty: T.y - w.y
      });
    }
  }
  const r = nib(i, n);
  if (r != null) return r;
  const s = i.length,
    o = [],
    a = [];
  for (let h = 0; h < s; h++) {
    const p = Math.hypot(i[h].tx, i[h].ty) || 1;
    let f = -i[h].ty / p,
      g = i[h].tx / p;
    h > 0 && f * o[h - 1] + g * a[h - 1] < 0 && (f = -f, g = -g), o.push(f), a.push(g);
  }
  const l = i[0],
    c = i[s - 1],
    u = Math.hypot(l.tx, l.ty) || 1,
    d = Math.hypot(c.tx, c.ty) || 1;
  return eib(i, o, a, n, {
    x: l.tx / u,
    y: l.ty / u
  }, {
    x: c.tx / d,
    y: c.ty / d
  });
}
function eib(t, e, n, i, r, s) {
  const o = t.length,
    a = t.map((d, h) => ({
      x: d.x + e[h] * i,
      y: d.y + n[h] * i
    })),
    l = t.map((d, h) => ({
      x: d.x - e[h] * i,
      y: d.y - n[h] * i
    })),
    c = {
      x: t[0].x - r.x * i,
      y: t[0].y - r.y * i
    },
    u = {
      x: t[o - 1].x + s.x * i,
      y: t[o - 1].y + s.y * i
    };
  return [...a, ...tib(t[o - 1], a[o - 1], u, i), ...[...l].reverse(), ...tib(t[0], l[0], c, i)];
}
function tib(t, e, n, i) {
  const r = [],
    s = Math.atan2(e.y - t.y, e.x - t.x);
  let a = Math.atan2(n.y - t.y, n.x - t.x) - s;
  for (; a > Math.PI;) a -= 2 * Math.PI;
  for (; a < -Math.PI;) a += 2 * Math.PI;
  const l = a >= 0 ? 1 : -1;
  for (let c = 1; c < BOc; c++) {
    const u = s + l * (c / BOc) * Math.PI;
    r.push({
      x: t.x + i * Math.cos(u),
      y: t.y + i * Math.sin(u)
    });
  }
  return r;
}
function nib(t, e) {
  let n = 0,
    i = 0;
  for (const o of t) n += o.x, i += o.y;
  n /= t.length, i /= t.length;
  let r = 0;
  for (const o of t) r = Math.max(r, Math.hypot(o.x - n, o.y - i));
  if (e <= r * 1.05) return null;
  const s = [];
  for (let o = 0; o < IGi; o++) {
    const a = 2 * Math.PI * o / IGi,
      l = Math.cos(a),
      c = Math.sin(a);
    let u = -1 / 0,
      d = 0,
      h = 0;
    for (const p of t) {
      const f = p.x * l + p.y * c;
      f > u && (u = f, d = p.x, h = p.y);
    }
    s.push({
      x: d + l * e,
      y: h + c * e
    });
  }
  return s;
}
function iib(t, e) {
  return [t[e * 6], t[e * 6 + 1]];
}
function rib(t, e, n) {
  return [t[e * 6] + t[e * 6 + n], t[e * 6 + 1] + t[e * 6 + n + 1]];
}
function $nE(t, e, n, i, r) {
  const s = 1 - r;
  return [s * s * s * t[0] + 3 * s * s * r * e[0] + 3 * s * r * r * n[0] + r * r * r * i[0], s * s * s * t[1] + 3 * s * s * r * e[1] + 3 * s * r * r * n[1] + r * r * r * i[1]];
}
function HnE(t, e, n, i, r) {
  const s = 1 - r;
  return [3 * s * s * (e[0] - t[0]) + 6 * s * r * (n[0] - e[0]) + 3 * r * r * (i[0] - n[0]), 3 * s * s * (e[1] - t[1]) + 6 * s * r * (n[1] - e[1]) + 3 * r * r * (i[1] - n[1])];
}
function sib(t, e) {
  const n = Math.hypot(t, e) || 1;
  return {
    x: t / n,
    y: e / n
  };
}
function OOc(t) {
  return t.oval[0] > 1e-4 && t.oval[1] > 1e-4;
}
function gH(t, e = 0) {
  return Number.isFinite(t) ? t : e;
}
var oib,
  aib,
  EGi,
  FOc,
  lib,
  IGi,
  BOc,
  UOc,
  jOc,
  cib,
  WnE = L({
    "flat-eyes.ts"() {
      "use strict";

      E(), oib = .26, aib = .57, EGi = .64, FOc = 11, lib = 18, IGi = 48, BOc = 10, UOc = 64, jOc = {
        on: !1,
        oval: !1,
        width: 0,
        height: 0,
        tilt: 0,
        cx: 0,
        cy: 0
      }, cib = {
        cloud: {
          width: .21294,
          height: .4668299999999999,
          gap: .47001600000000004,
          shiftY: .06999999999999999
        },
        square: {
          width: .2553258426966292,
          height: .559752808988764,
          gap: .529408,
          shiftY: .12
        },
        sparkle: {
          width: .18381999999999998,
          height: .40298999999999996,
          gap: .41215999999999997,
          shiftY: 0
        },
        clover: {
          width: .23296,
          height: .51072,
          gap: .559104,
          shiftY: -.020000000000000018
        },
        heartChubby: {
          width: .18657600000000002,
          height: .409032,
          gap: .44620799999999994,
          shiftY: .051999999999999935
        },
        starFlower: {
          width: .19292,
          height: .42294,
          gap: .38297600000000004,
          shiftY: .12
        },
        teardrop: {
          width: .20779200000000003,
          height: .455544,
          gap: .45260800000000007,
          shiftY: .18
        },
        tablet: {
          width: .2132,
          height: .4673999999999999,
          gap: .587776,
          shiftY: .01999999999999999
        },
        wedge: {
          width: .2132,
          height: .4673999999999999,
          gap: .46771199999999996,
          shiftY: .18
        },
        house: {
          width: .2295124,
          height: .5031617999999999,
          gap: .5125120000000001,
          shiftY: .18499534000463813
        },
        star6: {
          width: .184782,
          height: .44965988999999995,
          gap: .41913343999999997,
          shiftY: .12
        },
        pebble: {
          width: .23920000000000002,
          height: .5244,
          gap: .546304,
          shiftY: .12
        },
        bean: {
          width: .2028,
          height: .4446,
          gap: .4608,
          shiftY: .12
        },
        egg: {
          width: .23920000000000002,
          height: .5244,
          gap: .433664,
          shiftY: .11299906800092761
        },
        squircle: {
          width: .23920000000000002,
          height: .5244,
          gap: .5632,
          shiftY: .12
        },
        capsule: {
          width: .2106,
          height: .4617,
          gap: .36044800000000005,
          shiftY: .12
        },
        cylinder: {
          width: .23920000000000002,
          height: .5244,
          gap: .47872000000000003,
          shiftY: .12
        },
        hex: {
          width: .26,
          height: .57,
          gap: .64,
          shiftY: .12
        },
        gem: {
          width: .23920000000000002,
          height: .5244,
          gap: .501248,
          shiftY: .12
        },
        crystal: {
          width: .1612,
          height: .3534,
          gap: .3712,
          shiftY: .12
        },
        shield: {
          width: .26790400000000003,
          height: .5873280000000001,
          gap: .44492800000000005,
          shiftY: .12
        },
        dome: {
          width: .2132,
          height: .4673999999999999,
          gap: .47872000000000003,
          shiftY: .10599813600185524
        },
        arch: {
          width: .19240000000000002,
          height: .42179999999999995,
          gap: .44799999999999995,
          shiftY: .16
        },
        leaf: {
          width: .1872,
          height: .41039999999999993,
          gap: .44799999999999995,
          shiftY: .039999999999999994
        }
      };
    }
  }),
  qs,
  GnE,
  uib,
  xGi = L({
    "geometry.ts"() {
      "use strict";

      E(), qs = 114.2705, GnE = (() => {
        const t = [];
        for (let e = 0; e < 10; e++) {
          const n = -Math.PI / 2 + e * Math.PI / 5,
            i = e % 2 === 0 ? 1 : .42;
          t.push(`${(Math.cos(n) * i).toFixed(3)} ${(Math.sin(n) * i).toFixed(3)}`);
        }
        return "M" + t.join("L") + "Z";
      })(), uib = (t, e, n) => t.map(([i, r], s) => [i + (e[s][0] - i) * n, r + (e[s][1] - r) * n]);
    }
  });
function qnE(t) {
  const e = znE(t);
  if (e == null) return [];
  const n = VnE(e.map(l => t[l])),
    [i, r, s, o] = e;
  let a = [[i, r, s], [i, r, o], [i, s, o], [r, s, o]].map(([l, c, u]) => {
    const d = $Oc(t, [l, c, u]);
    return dib(d, n) > 0 ? $Oc(t, [l, u, c]) : d;
  });
  return t.forEach((l, c) => {
    if (e.includes(c)) return;
    const u = a.map(p => dib(p, l) > qOc);
    if (!u.includes(!0)) return;
    const d = new Set();
    a.forEach((p, f) => {
      if (!u[f]) for (let g = 0; g < 3; g++) d.add(hib(p.corners[g], p.corners[(g + 1) % 3]));
    });
    const h = [];
    a.forEach((p, f) => {
      if (!u[f]) {
        h.push(p);
        return;
      }
      for (let g = 0; g < 3; g++) {
        const _ = p.corners[g],
          b = p.corners[(g + 1) % 3];
        d.has(hib(b, _)) && h.push($Oc(t, [_, b, c]));
      }
    }), a = h;
  }), a.map(l => l.corners);
}
function znE(t) {
  if (t.length < 4) return null;
  let e = 0;
  t.forEach((o, a) => {
    o[0] < t[e][0] && (e = a);
  });
  const n = HOc(t, o => GOc(cpt(o, t[e]))),
    i = HOc(t, o => GOc(WOc(cpt(t[n], t[e]), cpt(o, t[e])))),
    r = WOc(cpt(t[n], t[e]), cpt(t[i], t[e])),
    s = HOc(t, o => Math.abs(SGs(r, cpt(o, t[e]))));
  return Math.abs(SGs(r, cpt(t[s], t[e]))) < qOc ? null : [e, n, i, s];
}
function $Oc(t, e) {
  const n = t[e[0]],
    i = WOc(cpt(t[e[1]], n), cpt(t[e[2]], n)),
    r = GOc(i) || 1,
    s = [i[0] / r, i[1] / r, i[2] / r];
  return {
    corners: e,
    normal: s,
    offset: SGs(s, n)
  };
}
function dib(t, e) {
  return SGs(t.normal, e) - t.offset;
}
function hib(t, e) {
  return t * pib + e;
}
function HOc(t, e) {
  let n = 0,
    i = -1 / 0;
  return t.forEach((r, s) => {
    const o = e(r);
    o > i && (i = o, n = s);
  }), n;
}
function VnE(t) {
  const e = t.length;
  return [t.reduce((n, i) => n + i[0], 0) / e, t.reduce((n, i) => n + i[1], 0) / e, t.reduce((n, i) => n + i[2], 0) / e];
}
function cpt(t, e) {
  return [t[0] - e[0], t[1] - e[1], t[2] - e[2]];
}
function WOc(t, e) {
  return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
}
function SGs(t, e) {
  return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
}
function GOc(t) {
  return Math.hypot(t[0], t[1], t[2]);
}
var qOc,
  pib,
  KnE = L({
    "flat-hull3.ts"() {
      "use strict";

      E(), qOc = 1e-10, pib = 2 ** 26;
    }
  }),
  mib,
  YnE = L({
    "heart-ring.ts"() {
      "use strict";

      E(), mib = [{
        x: .934475052698969,
        y: .004363180216799212
      }, {
        x: .948891570423846,
        y: .039714756021395174
      }, {
        x: .9608728659762679,
        y: .07607039935952659
      }, {
        x: .9703302557200477,
        y: .11326502451357987
      }, {
        x: .977189539605176,
        y: .15112675873557632
      }, {
        x: .9813908922405818,
        y: .18947802927479046
      }, {
        x: .9828887074578869,
        y: .2281365499571005
      }, {
        x: .9816519990958227,
        y: .2669163757988432
      }, {
        x: .9776625497902636,
        y: .30562830330137525
      }, {
        x: .9709166586711733,
        y: .3440810419322467
      }, {
        x: .9614266573440594,
        y: .3820827122339433
      }, {
        x: .949221424670692,
        y: .41944230284893746
      }, {
        x: .9343467338379507,
        y: .45597122804302315
      }, {
        x: .9168643128164508,
        y: .49148439126889626
      }, {
        x: .8968538338085426,
        y: .5258027955519334
      }, {
        x: .8744135590875667,
        y: .5587560766363049
      }, {
        x: .8496605481016927,
        y: .5901852347689388
      }, {
        x: .8227287687893752,
        y: .6199442885313702
      }, {
        x: .7937617531488526,
        y: .6478973166280976
      }, {
        x: .762905919754175,
        y: .6739136951531549
      }, {
        x: .7303134746505421,
        y: .6978700569784003
      }, {
        x: .6961411032024281,
        y: .7196491755310737
      }, {
        x: .6605596057818293,
        y: .7391502303914683
      }, {
        x: .6237513457393834,
        y: .7562897143525837
      }, {
        x: .5859073404691287,
        y: .7710015652906158
      }, {
        x: .5472248974285161,
        y: .7832374824769789
      }, {
        x: .507904865265839,
        y: .7929662862613107
      }, {
        x: .4681494646643414,
        y: .8001734773422571
      }, {
        x: .4281602030115182,
        y: .8048604074486263
      }, {
        x: .38813613170852307,
        y: .8070434681543606
      }, {
        x: .34827256966973696,
        y: .8067537475134688
      }, {
        x: .3087597745583025,
        y: .8040363403785654
      }, {
        x: .26978201344672026,
        y: .7989504065912386
      }, {
        x: .23151662960878241,
        y: .7915694823366872
      }, {
        x: .19413194481287305,
        y: .7819778247879767
      }, {
        x: .1577852845947917,
        y: .7702630818507747
      }, {
        x: .12262733079593371,
        y: .7565354795442158
      }, {
        x: .08880015313138229,
        y: .7409422361214794
      }, {
        x: .05642586889159421,
        y: .7236017950683938
      }, {
        x: .02561647598492663,
        y: .704659966051552
      }, {
        x: -.0036037810305528913,
        y: .6895105233164277
      }, {
        x: -.03317542334906984,
        y: .7095400285365243
      }, {
        x: -.06438496917371282,
        y: .7280864309789705
      }, {
        x: -.0971349646590295,
        y: .7450166000084965
      }, {
        x: -.13130575647382275,
        y: .7601465770772312
      }, {
        x: -.16677330012669841,
        y: .7733777436363767
      }, {
        x: -.20339569964825052,
        y: .7845796245158417
      }, {
        x: -.24101725346433553,
        y: .7936313321637897
      }, {
        x: -.27947704857143557,
        y: .8004456020397803
      }, {
        x: -.3186049196302664,
        y: .8049436403918587
      }, {
        x: -.35822225014656567,
        y: .8070572252942809
      }, {
        x: -.398143514039767,
        y: .8067313311007664
      }, {
        x: -.438177182680152,
        y: .8039242993502419
      }, {
        x: -.478126841210925,
        y: .7986084072202804
      }, {
        x: -.5177925726656645,
        y: .7907706714017452
      }, {
        x: -.5569723963185897,
        y: .7804134068929688
      }, {
        x: -.5954640748960385,
        y: .7675550146764192
      }, {
        x: -.6330671972405764,
        y: .7522306880298593
      }, {
        x: -.6695855487964426,
        y: .734492987733704
      }, {
        x: -.7048299443180804,
        y: .714412410733904
      }, {
        x: -.7386209319309059,
        y: .6920772477931056
      }, {
        x: -.7707921245520308,
        y: .6675935661866239
      }, {
        x: -.8011924150225685,
        y: .641083697347949
      }, {
        x: -.8296683466506882,
        y: .612669941116809
      }, {
        x: -.8560711521836232,
        y: .5824818706921402
      }, {
        x: -.8802586099360401,
        y: .550657644865542
      }, {
        x: -.9021016261853626,
        y: .5173474030319016
      }, {
        x: -.921488351217944,
        y: .48271361643050537
      }, {
        x: -.9383250626073236,
        y: .44692900756649523
      }, {
        x: -.9525363976829352,
        y: .4101742582574272
      }, {
        x: -.9640652637601566,
        y: .37263580242597466
      }, {
        x: -.9728702117174652,
        y: .3345029815392968
      }, {
        x: -.9789264673905609,
        y: .2959671170672982
      }, {
        x: -.9822255348467005,
        y: .25722000690078245
      }, {
        x: -.982774894246464,
        y: .21845258628445002
      }, {
        x: -.9805967489497907,
        y: .17985349925722946
      }, {
        x: -.9757258679433654,
        y: .1416078138454962
      }, {
        x: -.9682107746348935,
        y: .1038965717106635
      }, {
        x: -.9581143826889033,
        y: .06689596974801386
      }, {
        x: -.9455146116784895,
        y: .03077634172969411
      }, {
        x: -.9305051553319804,
        y: -.004299067407576291
      }, {
        x: -.9131952327192244,
        y: -.038175545674491246
      }, {
        x: -.8937019647378253,
        y: -.07070785611844921
      }, {
        x: -.8721591451869681,
        y: -.10176130887451734
      }, {
        x: -.8487362913086253,
        y: -.1312168064224554
      }, {
        x: -.8236207468105732,
        y: -.15897343836917888
      }, {
        x: -.7970979502287641,
        y: -.18497038865757742
      }, {
        x: -.7710541733734617,
        y: -.2096139557882936
      }, {
        x: -.7461193861529073,
        y: -.23320814197562353
      }, {
        x: -.7221519248227056,
        y: -.2558870618710858
      }, {
        x: -.6990265515010246,
        y: -.27776911859221876
      }, {
        x: -.6766318459161248,
        y: -.29895980890191903
      }, {
        x: -.6548676461286994,
        y: -.31955389248594185
      }, {
        x: -.6336431338424889,
        y: -.3396372581810514
      }, {
        x: -.6128753135059731,
        y: -.359288557412959
      }, {
        x: -.5924873537443393,
        y: -.3785803988633805
      }, {
        x: -.5724075923763201,
        y: -.3975806113171165
      }, {
        x: -.5525683653066091,
        y: -.4163531831687479
      }, {
        x: -.5329051623123328,
        y: -.43495923867716463
      }, {
        x: -.5133556323648999,
        y: -.45345775659418885
      }, {
        x: -.49385881021048816,
        y: -.47190633957419137
      }, {
        x: -.4743544952965227,
        y: -.4903620705111528
      }, {
        x: -.4547822689301765,
        y: -.5088820023697915
      }, {
        x: -.43508096787875605,
        y: -.5275240823754965
      }, {
        x: -.41518776564532156,
        y: -.5463477370262614
      }, {
        x: -.39503744073179237,
        y: -.565414738403984
      }, {
        x: -.37456138068841166,
        y: -.584789881188713
      }, {
        x: -.3536868090571391,
        y: -.6045421927475639
      }, {
        x: -.33233545822868515,
        y: -.6247456276706727
      }, {
        x: -.31042247776931897,
        y: -.6454805113116225
      }, {
        x: -.28785488995869934,
        y: -.6668347728530055
      }, {
        x: -.26452992996104363,
        y: -.6889057008744045
      }, {
        x: -.24032737271767535,
        y: -.7117848186103969
      }, {
        x: -.21465925160321186,
        y: -.7340046463187382
      }, {
        x: -.18703495679704094,
        y: -.7534714425430167
      }, {
        x: -.15772553428835867,
        y: -.7700652053068575
      }, {
        x: -.1270070450444056,
        y: -.7836711911119708
      }, {
        x: -.0951684130469074,
        y: -.7942311382405959
      }, {
        x: -.062495032850901626,
        y: -.8016579582061256
      }, {
        x: -.02928242470209217,
        y: -.8059763869703366
      }, {
        x: .00418250025635626,
        y: -.8071603933705995
      }, {
        x: .03761179305139532,
        y: -.8051997052887491
      }, {
        x: .07071763099568142,
        y: -.8001090083866196
      }, {
        x: .10320959245128111,
        y: -.7918885098432591
      }, {
        x: .134798677354145,
        y: -.7805799374564395
      }, {
        x: .16519657722647352,
        y: -.7662371932046725
      }, {
        x: .1941137081486192,
        y: -.748919054724023
      }, {
        x: .22126182274327255,
        y: -.7287044591356419
      }, {
        x: .24646172395988103,
        y: -.705992917688509
      }, {
        x: .27042811605651085,
        y: -.6833113574191189
      }, {
        x: .2935522498121435,
        y: -.6614269249128338
      }, {
        x: .31594558408750634,
        y: -.6402340573221494
      }, {
        x: .33770831010282365,
        y: -.6196380408622824
      }, {
        x: .3589311734375708,
        y: -.5995528607013482
      }, {
        x: .3796973337781967,
        y: -.579900027393222
      }, {
        x: .40008347985475634,
        y: -.5606067493570983
      }, {
        x: .4201613352275292,
        y: -.5416052696177914
      }, {
        x: .4399985323371352,
        y: -.5228315569692281
      }, {
        x: .4596595725296922,
        y: -.504224454308306
      }, {
        x: .47920690986264164,
        y: -.4857251046289992
      }, {
        x: .4987013585100146,
        y: -.46727574968264535
      }, {
        x: .5182031792984406,
        y: -.44881937116377135
      }, {
        x: .5377727619439542,
        y: -.4302988919363394
      }, {
        x: .5574712942997964,
        y: -.41165639717445024
      }, {
        x: .5773615598171413,
        y: -.39283243400856016
      }, {
        x: .5975088031531646,
        y: -.3737652763272414
      }, {
        x: .6179815681468954,
        y: -.3543900575947271
      }, {
        x: .6388526754619042,
        y: -.3346378544777047
      }, {
        x: .6602003073706015,
        y: -.3144346462096216
      }, {
        x: .6821093031111911,
        y: -.2937001458611249
      }, {
        x: .7046726622334125,
        y: -.2723464324690267
      }, {
        x: .7279930725720649,
        y: -.25027624068777876
      }, {
        x: .752199978996238,
        y: -.22738555814564856
      }, {
        x: .7774207173704459,
        y: -.20355017023582161
      }, {
        x: .8037647094696927,
        y: -.17862206250636986
      }, {
        x: .8300422031017065,
        y: -.15219910918500412
      }, {
        x: .8547554784773178,
        y: -.1240094996536292
      }, {
        x: .8777124848745345,
        y: -.09414272665900433
      }, {
        x: .8987592287763329,
        y: -.06270816362882596
      }, {
        x: .9177264967761565,
        y: -.029827205842901418
      }];
    }
  });
function AGi(t) {
  const e = XOc.get(t);
  if (e != null) return e;
  const n = CGs(Uib[t]());
  return XOc.set(t, n), n;
}