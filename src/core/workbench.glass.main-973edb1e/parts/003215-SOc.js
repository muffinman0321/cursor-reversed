function SOc(t) {
  let e = t | 0;
  return () => {
    e = e + 1831565813 | 0;
    let n = Math.imul(e ^ e >>> 15, e | 1);
    return n ^= n + Math.imul(n ^ n >>> 7, n | 61), ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
}
function kOc(t) {
  return Anb[t] ?? 2.5;
}
function bnE(t = {}) {
  const e = t.isReducedMotion ?? !1,
    n = SOc(t.seed ?? Inb),
    i = bGi(0),
    r = bGi(1),
    s = bGi(0);
  let o = null,
    a = null,
    l = null,
    c = null,
    u = !1,
    d = 0,
    h = 0,
    p = 1,
    f = !1,
    g = 0,
    _ = 0,
    b = 0,
    y = 0,
    S = 0;
  const k = () => {
    const w = o == null ? null : Cnb[o],
      T = b;
    o !== a && (a = o, o != null && (b = g, u = !1));
    let I = w != null;
    o != null && xnb.has(o) && (!u && g - b > kOc(o) ? (u = !0, d = g) : u && g - d > Rnb && (u = !1, b = g), I = !u), i.t = I ? 1 : 0, w != null && w !== l && (l != null && i.x > .02 ? (c = l, y = _, S = T, r.x = e ? 1 : 0) : (c = null, r.x = 1), r.v = 0, r.t = 1, l = w, _ = g), w == null && i.x < .004 && (l = null, c = null), r.x > .996 && (c = null), I !== f && (I && !e && (p = n() < .5 ? 1 : -1), e || (h += Tnb * p, s.t = h), f = I);
  };
  return {
    get target() {
      return o;
    },
    set(w) {
      o = w;
    },
    advance(w) {
      const T = w > 0 ? Math.min(w, Enb) : 0;
      g += T, k();
      const I = uOc(T),
        A = T / I;
      for (let P = 0; P < I; P++) yGi(i, 14, 1, A), yGi(r, 11, 1, A), yGi(s, 14, 1, A);
      e && (r.x = 1, s.x = s.t, i.x = i.t);
    },
    settle() {
      k();
      for (const w of [i, r, s]) w.x = w.t, w.v = 0;
      k();
    },
    snapshot() {
      return {
        amount: mx(i.x, 0, 1),
        spin: s.x,
        kind: l,
        outgoing: c,
        swap: mx(r.x, 0, 1),
        clock: {
          stateTime: g - _,
          shotTime: g - b
        },
        outgoingClock: {
          stateTime: g - y,
          shotTime: g - S
        },
        isReducedMotion: e,
        isSettled: Math.abs(i.x - i.t) < .001 && Math.abs(s.t - s.x) < .01 && r.x > .996
      };
    }
  };
}
var Cnb,
  Tnb,
  Enb,
  Inb,
  xnb,
  Anb,
  Rnb,
  wOc = L({
    "morph.ts"() {
      "use strict";

      E(), iGs(), Cnb = {
        thinking: "dots",
        orbit: "orbit",
        radar: "radar",
        progress: "progress",
        spawning: "gather",
        dictating: "wave",
        sending: "send",
        receiving: "receive",
        uploading: "dock",
        bouncing: "ball",
        writing: "pencil",
        alerting: "bang",
        "powering-down": "standby"
      }, Tnb = Math.PI, Enb = .1, Inb = 2654435769, xnb = new Set(["progress", "spawning"]), Anb = {
        progress: 2.5,
        spawning: 2
      }, Rnb = 1.5;
    }
  });
function ynE(t) {
  return qtb.some(e => e === t);
}
function SnE(t) {
  const e = Dnb.get(t) ?? t;
  return ynE(e) ? e : "sphere";
}
function knE(t) {
  return t != null && t.length === 4;
}
function wnE({
  t,
  v: e,
  ease: n
}) {
  return {
    t,
    v: typeof e == "string" ? [] : e,
    ease: knE(n) ? n : prn
  };
}
function CnE(t) {
  return [{
    t,
    v: [0],
    ease: prn
  }, {
    t: t + oGs * .45,
    v: [1],
    ease: prn
  }, {
    t: t + oGs,
    v: [0],
    ease: prn
  }];
}
function TnE({
  inspect: t
}) {
  const e = t?.bias;
  return {
    bias: e !== void 0 && Number.isFinite(e) ? Math.min(1, Math.max(-1, e)) : void 0,
    isFollowingTurn: t?.follow
  };
}
function EnE(t) {
  const e = new Map();
  for (const [o, a] of Object.entries(t.tracks)) {
    const l = Mnb.get(o);
    l !== void 0 && e.set(l, a);
  }
  const n = o => (e.get(o) ?? []).map(wnE),
    i = n("lids"),
    r = [];
  let s = !1;
  for (const o of e.get("expression") ?? []) {
    if (o.v === "blink") {
      s = !0, i.push(...CnE(o.t));
      continue;
    }
    r.push({
      t: o.t,
      name: typeof o.v == "string" ? enE(o.v) : "neutral",
      isThroughBlink: o.cut === !1
    });
  }
  return s && i.sort((o, a) => o.t - a.t), {
    duration: t.duration,
    body: SnE(t.body ?? "sphere"),
    squashAnchor: t.squashAnchor ?? 0,
    restTime: t.workArea ? t.workArea.start : 0,
    inspect: TnE(t),
    position: n("position"),
    rotation: n("rotation"),
    squash: n("squash"),
    zoom: n("zoom"),
    lids: i,
    expression: r
  };
}
function jXe(t, e) {
  if (t.length === 0) return null;
  if (e <= t[0].t) return t[0].v;
  const n = t[t.length - 1];
  if (e >= n.t) return n.v;
  let i = 0;
  for (; i < t.length - 2 && t[i + 1].t <= e;) i++;
  const r = t[i],
    s = t[i + 1],
    o = (e - r.t) / Math.max(s.t - r.t, 1e-9),
    a = dOc(o, r.ease);
  return r.v.map((l, c) => l + (s.v[c] - l) * a);
}
function Pnb(t) {
  const e = t.restTime,
    n = jXe(t.rotation, e),
    i = jXe(t.position, e),
    r = jXe(t.squash, e),
    s = jXe(t.zoom, e),
    o = jXe(t.lids, e);
  let a = "neutral",
    l = !1;
  for (const c of t.expression) l || (a = c.name, l = !0), c.t <= e + 1e-9 && (a = c.name);
  return {
    rot: n ? [n[0], n[1], n[2]] : [0, 0, 0],
    pos: i ? [i[0], i[1]] : [0, 0],
    scl: r ? [r[0], r[1]] : [1, 1],
    zoom: s ? s[0] : mrn,
    lids: o ? Math.min(1, Math.max(0, o[0])) : 0,
    expr: a,
    squashAnchor: t.squashAnchor
  };
}
function COc(t, e) {
  return t + 360 * Math.round((e - t) / 360);
}
function TOc(t, e) {
  return Math.abs(((t - e) % 360 + 540) % 360 - 180);
}
function InE(t, e) {
  return TOc(t.rot[0], e.rot[0]) < 4 && TOc(t.rot[1], e.rot[1]) < 4 && TOc(t.rot[2], e.rot[2]) < 4 && Math.abs(t.pos[0] - e.pos[0]) < .015 && Math.abs(t.pos[1] - e.pos[1]) < .015 && Math.abs(t.scl[0] - e.scl[0]) < .02 && Math.abs(t.scl[1] - e.scl[1]) < .02 && Math.abs(t.zoom - e.zoom) < .02 && Math.abs(t.lids - e.lids) < .05;
}
function xnE(t, e) {
  const n = (r, s) => [{
      t: 0,
      v: r,
      ease: Nnb
    }, {
      t: sGs,
      v: s,
      ease: prn
    }],
    i = [COc(e.rot[0], t.rot[0]), COc(e.rot[1], t.rot[1]), COc(e.rot[2], t.rot[2])];
  return {
    ...IOc,
    duration: sGs,
    squashAnchor: t.squashAnchor,
    position: n(t.pos, e.pos),
    rotation: n(t.rot, i),
    squash: n(t.scl, e.scl),
    zoom: n([t.zoom], [e.zoom]),
    lids: t.lids === 0 && e.lids === 0 ? [] : n([t.lids], [e.lids])
  };
}
var Mnb,
  Dnb,
  Nnb,
  mrn,
  EOc,
  IOc,
  xOc,
  _Gs = L({
    "timeline.ts"() {
      "use strict";

      E(), vOc(), pOc(), mGs(), o8n(), Vtb(), Mnb = new Map([["position", "position"], ["rotation", "rotation"], ["squash", "squash"], ["scale", "zoom"], ["lids", "lids"], ["expression", "expression"], ["pos", "position"], ["rot", "rotation"], ["scl", "squash"], ["zoom", "zoom"], ["expr", "expression"]]), Dnb = new Map([["blob", "sphere"], ["sphereWide", "sphere"], ["arch", "horseshoe"], ["spark", "sparkle"], ["star", "star6"], ["heart", "heartChubby"], ["hexagon", "hex"]]), Nnb = [.4, 0, .2, 1], mrn = .6, EOc = (() => {
        const [t, e, n] = XtE(Gtb);
        return [t / LDt, e / LDt, n / LDt];
      })(), IOc = {
        duration: 10,
        body: null,
        squashAnchor: 0,
        restTime: 0,
        inspect: {},
        position: [],
        rotation: [],
        squash: [],
        zoom: [],
        lids: [],
        expression: []
      }, xOc = {
        ...IOc,
        rotation: [{
          t: 0,
          v: EOc,
          ease: prn
        }]
      };
    }
  });
function AOc(t) {
  return 360 * Math.round(t / 360);
}
function Lnb(t, e) {
  let n = "neutral";
  for (const i of t) {
    if (i.t > e + 1e-9) break;
    n = i.name;
  }
  return n;
}
function Onb(t = {}) {
  const e = Math.min(3, Math.max(.2, t.zoomMul || 1)),
    n = mnE();
  let i = t.body ?? "sphere",
    r = t.body !== void 0,
    s = [];
  const o = bGi(1),
    a = bnE();
  let l = null,
    c = EOc,
    u = [0, 0],
    d = [1, 1],
    h = 0,
    p = mrn * e,
    f = {
      bias: -1,
      isFollowingTurn: !0
    },
    g = null,
    _ = {
      isHeld: !1,
      isAlways: t.isGazeAlways ?? !1,
      x: 0,
      y: 0,
      cx: 0,
      cy: 0,
      hold: 0
    },
    b = xOc,
    y = 0,
    S = !1,
    k = !0,
    w = !1,
    T = null,
    I = null,
    A = null,
    P = 0,
    M = 0,
    N = null,
    O = null,
    U = !1,
    j = [];
  const $ = () => {
      const me = jXe(b.position, y);
      u = me ? [me[0], me[1]] : [0, 0];
      const fe = jXe(b.rotation, y);
      c = fe ? [fe[0], fe[1], fe[2]] : [0, 0, 0];
      const be = jXe(b.squash, y);
      d = be ? [be[0], be[1]] : [1, 1];
      const ge = jXe(b.zoom, y);
      ge && (p = Math.min(2.5, Math.max(.25, ge[0])) * e);
    },
    H = me => {
      if ((n.blinkAmount() ?? G()) > 0) {
        O = me;
        return;
      }
      me(), Y();
    },
    W = (me, fe) => {
      if (N == null) for (const be of b.expression) be.t <= me || be.t > fe || H(() => n.play(be));
    },
    z = me => {
      y = me, g = null, O = null, $(), n.seek(b.expression, me), N != null && n.seek([{
        t: 0,
        name: N,
        isThroughBlink: !1
      }], 0);
    },
    K = () => {
      const me = jXe(b.lids, y);
      return me ? Math.min(1, Math.max(0, me[0])) : 0;
    },
    G = () => U ? 0 : K(),
    Y = () => {
      !tnE(n.name) || n.isMorphing ? U = !0 : U && K() === 0 && (U = !1);
    },
    Q = () => ({
      rot: c,
      pos: u,
      scl: d,
      zoom: p / e,
      lids: G(),
      expr: n.name,
      squashAnchor: h
    }),
    X = me => {
      S = !1, b = me, y = 0, h = me.squashAnchor, me.body != null && !r && (i = me.body), f = {
        bias: me.inspect.bias ?? f.bias,
        isFollowingTurn: me.inspect.isFollowingTurn ?? f.isFollowingTurn
      };
    },
    ee = me => {
      if (I = null, X(me.clip), T = {
        clip: me.clip,
        name: me.name
      }, k = !0, !me.isPlaying) {
        z(0), me.isRest && (_ = {
          ..._,
          hold: 0
        });
        return;
      }
      S = !0, me.phase > 0 && z(me.phase * me.clip.duration), n.release(), me.phase <= 0 && W(-1e-9, 0);
    },
    te = me => {
      const fe = Q(),
        be = Pnb(me.clip);
      I = me, X(xnE(fe, be)), k = !1, S = !0, N == null && fe.expr !== be.expr && H(() => n.morph(be.expr));
    },
    ie = () => I != null || T == null || InE(Q(), Pnb(T.clip)) ? !1 : (te({
      ...T,
      isPlaying: !0,
      phase: 0,
      isRest: !1
    }), !0),
    re = me => {
      const fe = y;
      let be = fe + me;
      if (be >= b.duration) {
        if (W(fe, b.duration), k) {
          if (M += 1, ie()) return;
          be = be - b.duration, be >= b.duration && (be = 0), W(-1e-9, be), y = be;
        } else y = b.duration, S = !1, I != null && ee(I);
      } else W(fe, be), y = be;
      g = null, $();
    },
    se = (me, fe, be) => {
      const ge = me + (fe - me) * be;
      return Math.abs(fe - ge) < Gnb ? fe : ge;
    },
    oe = me => {
      if (w || !_.isHeld && _.hold === 0) return;
      const fe = _nE(me);
      if (_ = {
        ..._,
        cx: se(_.cx, _.x, fe),
        cy: se(_.cy, _.y, fe),
        hold: se(_.hold, _.isHeld ? 1 : 0, fe)
      }, S) return;
      $();
      const be = vnb(i, _.cx, _.cy),
        {
          hold: ge
        } = _;
      c = [c[0] + (be.rx - c[0]) * ge, c[1] + (be.ry - c[1]) * ge, c[2] * (1 - ge)], u = [u[0] + (be.px - u[0]) * ge, u[1] + (be.py - u[1]) * ge];
    },
    le = me => {
      if (g == null) return;
      const fe = g.t + me,
        be = Math.min(fe / Unb, 1),
        ge = dOc(be, Bnb),
        {
          fromRot: _e,
          toRot: Ee,
          fromPos: ye,
          toPos: Te
        } = g;
      c = [_e[0] + (Ee[0] - _e[0]) * ge, _e[1] + (Ee[1] - _e[1]) * ge, _e[2] + (Ee[2] - _e[2]) * ge], u = [ye[0] + (Te[0] - ye[0]) * ge, ye[1] + (Te[1] - ye[1]) * ge], be >= 1 ? (c = Ee, u = Te, g = null) : g = {
        ...g,
        t: fe
      };
    },
    ce = () => {
      if (s.length === 0) return [{
        body: i,
        weight: 1
      }];
      const me = SGi(mx(o.x, 0, 1)),
        fe = new Map();
      for (const _e of s) fe.set(_e.body, (fe.get(_e.body) ?? 0) + _e.weight * (1 - me));
      fe.set(i, (fe.get(i) ?? 0) + me);
      const be = [...fe].filter(([, _e]) => _e > Hnb),
        ge = be.reduce((_e, [, Ee]) => _e + Ee, 0);
      return be.map(([_e, Ee]) => ({
        body: _e,
        weight: Ee / ge
      }));
    },
    ae = me => {
      me !== i && (s = ce(), i = me, o.x = 0, o.v = 0, o.t = 1);
    },
    de = me => {
      if (s.length === 0) return;
      const fe = uOc(me);
      for (let be = 0; be < fe; be++) yGi(o, $nb, 1, me / fe);
      Math.abs(o.x - 1) < .001 && Math.abs(o.v) < .01 && (o.x = 1, o.v = 0, s = []);
    },
    ue = () => n.blinkAmount() ?? G(),
    pe = (me, fe) => {
      const be = hnE(n.eyes(), fe, f, me),
        ge = ue();
      return ge <= 1e-4 ? be : [tnb(be[0], ge), tnb(be[1], ge)];
    };
  return {
    get isPlaying() {
      return S;
    },
    get time() {
      return y;
    },
    get duration() {
      return b.duration;
    },
    get loopCount() {
      return M;
    },
    get face() {
      return n.name;
    },
    get isSettled() {
      const me = w || _.hold === (_.isHeld ? 1 : 0) && (!_.isHeld || _.cx === _.x && _.cy === _.y);
      return !S && j.length === 0 && s.length === 0 && g == null && O == null && !n.isMorphing && n.blinkAmount() == null && a.snapshot().isSettled && me;
    },
    load(me, {
      isPlaying: fe = !0,
      transition: be = "bridge",
      phase: ge = 0
    } = {}) {
      const _e = me.name || T?.name || "recipe",
        Ee = {
          clip: EnE(me),
          name: _e,
          isPlaying: fe,
          phase: mx(ge, 0, 1) % 1,
          isRest: !1
        };
      be === "bridge" && T != null && (I != null || T.name !== _e) ? te(Ee) : ee(Ee);
    },
    play() {
      w = !1, S = !0;
    },
    pause() {
      w = !0, S = !1;
    },
    stop() {
      S = !1, z(0);
    },
    rest() {
      w = !1;
      const me = {
        clip: xOc,
        name: ROc,
        isPlaying: !1,
        phase: 0,
        isRest: !0
      };
      if (I == null && (T == null || T.name === ROc)) {
        T == null && ee(me);
        return;
      }
      te(me);
    },
    seek: z,
    setBody(me, {
      isInstant: fe = !1
    } = {}) {
      if (r = !0, !fe) {
        ae(me);
        return;
      }
      i = me, s = [], o.x = 1, o.v = 0;
    },
    setMorph(me, {
      isInstant: fe = !1
    } = {}) {
      a.set(me), fe && a.settle();
    },
    setExpression(me, {
      isThroughBlink: fe = !1
    } = {}) {
      H(() => {
        fe && !CGi(me) && !CGi(n.name) ? n.lidMorph(me) : n.morph(me);
      });
    },
    holdFace(me) {
      me !== N && (N = me, H(() => {
        const fe = N ?? (I == null ? Lnb(b.expression, y) : Lnb(I.clip.expression, 0));
        fe !== n.name && n.morph(fe);
      }));
    },
    poke(me, {
      turns: fe = 1
    } = {}) {
      j = [...j, {
        poke: me,
        t: 0,
        turns: Math.max(1, Math.round(fe))
      }];
    },
    blink() {
      n.blink();
    },
    setInspect({
      bias: me,
      isFollowingTurn: fe
    }) {
      f = {
        bias: me === void 0 ? f.bias : Math.min(1, Math.max(-1, me)),
        isFollowingTurn: fe ?? f.isFollowingTurn
      };
    },
    setGaze(me) {
      if (me == null) {
        _ = {
          ..._,
          isHeld: !1
        };
        return;
      }
      const fe = mx(me[0] || 0, -1, 1),
        be = mx(me[1] || 0, -1, 1);
      _ = _.hold === 0 ? {
        ..._,
        isHeld: !0,
        x: fe,
        y: be,
        cx: fe,
        cy: be
      } : {
        ..._,
        isHeld: !0,
        x: fe,
        y: be
      };
    },
    setGazeAlways(me) {
      _ = {
        ..._,
        isAlways: me
      };
    },
    look(me) {
      const fe = Fnb[me];
      g = {
        t: 0,
        fromRot: c,
        toRot: fe.rot,
        fromPos: u,
        toPos: fe.pos
      };
    },
    setGlow(me) {
      A = me;
    },
    advance(me) {
      const fe = Math.min(me, jnb);
      oe(fe);
      const be = 1 - a.snapshot().amount;
      if (S && re(fe * be), le(fe), n.step(fe), O != null && (n.blinkAmount() ?? G()) === 0) {
        const _e = O;
        O = null, _e();
      }
      Y(), de(fe), j = j.map(_e => ({
        ..._e,
        t: _e.t + fe
      })).filter(_e => _e.t < unb(_e)), a.advance(fe);
      const ge = a.snapshot();
      ge.amount > 0 || !ge.isSettled ? l ??= [AOc(c[0]), AOc(c[1]), AOc(c[2])] : l = null, P += me;
    },
    frame() {
      const me = _.isAlways && S && !w ? vnb(i, _.cx, _.cy) : null,
        fe = Snb * _.hold,
        be = gnE(j),
        ge = [c[0] + (me ? me.rx * fe : 0) + be.pitch, c[1] + (me ? me.ry * fe : 0) + be.yaw, c[2]],
        _e = [u[0] + (me ? me.px * fe : 0), u[1] + (me ? me.py * fe : 0) + be.lift],
        Ee = [d[0] * be.squash[0], d[1] * be.squash[1]],
        ye = n.inspectWeight(),
        Te = a.snapshot(),
        Ce = 1 - Te.amount,
        De = Te.spin % (2 * Math.PI) / LDt,
        Re = l ?? [0, 0, 0],
        Me = we => Re[we] + (ge[we] - Re[we]) * Ce,
        Fe = Me(1);
      return {
        body: i,
        quat: YtE(Me(0) * LDt, (Fe + De) * LDt, Me(2) * LDt),
        zoom: p,
        offset: Ce === 1 ? _e : [_e[0] * Ce, _e[1] * Ce],
        squash: Ce === 1 ? Ee : [1 + (Ee[0] - 1) * Ce, 1 + (Ee[1] - 1) * Ce],
        squashAnchor: h,
        eyes: Te.amount >= Wnb ? null : pe(Fe, ye),
        glow: A && {
          ...A,
          midT: .5 + .5 * Math.sin(P * 1e3 / 860)
        },
        inspectWeight: ye,
        bodies: ce(),
        morph: Te.kind === null && Te.isSettled ? null : Te
      };
    }
  };
}
var Fnb,
  Bnb,
  Unb,
  jnb,
  $nb,
  Hnb,
  Wnb,
  Gnb,
  ROc,
  qnb = L({
    "character.ts"() {
      "use strict";

      E(), iGs(), pOc(), mGs(), fnE(), anb(), vnE(), yOc(), o8n(), wOc(), _Gs(), Fnb = {
        left: {
          rot: [0, -20, 0],
          pos: [-.1, 0]
        },
        right: {
          rot: [0, 20, 0],
          pos: [.1, 0]
        },
        up: {
          rot: [-20, 0, 0],
          pos: [0, .1]
        },
        down: {
          rot: [20, 0, 0],
          pos: [0, -.1]
        },
        center: {
          rot: [0, 0, 0],
          pos: [0, 0]
        }
      }, Bnb = [.42, 0, .58, 1], Unb = .5, jnb = .1, $nb = 10, Hnb = 1e-4, Wnb = .5, Gnb = .001, ROc = "rest";
    }
  });
function bGs(t) {
  return t / mrn;
}
var yGs,
  POc = L({
    "framing.ts"() {
      "use strict";

      E(), _Gs(), yGs = .92;
    }
  });
function TGi(t) {
  const e = n => Math.round(Math.min(1, Math.max(0, n)) * 255).toString(16).padStart(2, "0");
  return `#${e(t[0])}${e(t[1])}${e(t[2])}`;
}
function MOc(t) {
  return t.inkPaint ?? TGi(t.ink);
}
function DOc(t) {
  return t.spotPaint ?? TGi(t.spot);
}