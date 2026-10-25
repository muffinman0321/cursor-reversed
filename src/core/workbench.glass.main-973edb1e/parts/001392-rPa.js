function rPa(t) {
  return typeof t == "number" ? XxS : typeof t == "string" ? nHr(t) ? lHr : JW.test(t) ? iPa : P1p : Array.isArray(t) ? R1p : typeof t == "object" ? JW.test(t) ? iPa : QxS : lHr;
}
function R1p(t, e) {
  const n = [...t],
    i = n.length,
    r = t.map((s, o) => rPa(s)(s, e[o]));
  return s => {
    for (let o = 0; o < i; o++) n[o] = r[o](s);
    return n;
  };
}
function QxS(t, e) {
  const n = {
      ...t,
      ...e
    },
    i = {};
  for (const r in n) t[r] !== void 0 && e[r] !== void 0 && (i[r] = rPa(t[r])(t[r], e[r]));
  return r => {
    for (const s in i) n[s] = i[s](r);
    return n;
  };
}
function ZxS(t, e) {
  const n = [],
    i = {
      color: 0,
      var: 0,
      number: 0
    };
  for (let r = 0; r < e.values.length; r++) {
    const s = e.types[r],
      o = t.indexes[s][i[s]],
      a = t.values[o] ?? 0;
    n[r] = a, i[s]++;
  }
  return n;
}
var P1p,
  JxS = L({
    "complex.mjs"() {
      E(), CA(), mbi(), aHr(), pst(), VxS(), E1p(), gbi(), YxS(), P1p = (t, e) => {
        const n = N2e.createTransformer(e),
          i = Cwn(t),
          r = Cwn(e);
        return i.indexes.var.length === r.indexes.var.length && i.indexes.color.length === r.indexes.color.length && i.indexes.number.length >= r.indexes.number.length ? uHr.has(t) && !r.values.length || uHr.has(e) && !i.values.length ? KxS(t, e) : ubi(R1p(ZxS(i, r), r.values), n) : (lWt(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), lHr(t, e));
      };
    }
  });
function M1p(t, e, n) {
  return typeof t == "number" && typeof e == "number" && typeof n == "number" ? Twn(t, e, n) : rPa(t)(t, e);
}
var D1p = L({
    "index.mjs"() {
      E(), JxS(), gbi();
    }
  }),
  N1p,
  eAS = L({
    "frame.mjs"() {
      E(), bwn(), Q0t(), N1p = t => {
        const e = ({
          timestamp: n
        }) => t(n);
        return {
          start: (n = !0) => Rwe.update(e, n),
          stop: () => eHr(e),
          now: () => pbi.isProcessing ? pbi.timestamp : N_e.now()
        };
      };
    }
  }),
  sPa,
  L1p = L({
    "linear.mjs"() {
      E(), sPa = (t, e, n = 10) => {
        let i = "";
        const r = Math.max(Math.round(e / n), 2);
        for (let s = 0; s < r; s++) i += Math.round(t(s / (r - 1)) * 1e4) / 1e4 + ", ";
        return `linear(${i.substring(0, i.length - 2)})`;
      };
    }
  });
function oPa(t) {
  let e = 0;
  const n = 50;
  let i = t.next(e);
  for (; !i.done && e < vbi;) e += n, i = t.next(e);
  return e >= vbi ? 1 / 0 : e;
}
var vbi,
  aPa = L({
    "calc-duration.mjs"() {
      E(), vbi = 2e4;
    }
  });
function tAS(t, e = 100, n) {
  const i = n({
      ...t,
      keyframes: [0, e]
    }),
    r = Math.min(oPa(i), vbi);
  return {
    type: "keyframes",
    ease: s => i.next(r * s).value / e,
    duration: D2e(r)
  };
}
var nAS = L({
  "create-generator-easing.mjs"() {
    E(), CA(), aPa();
  }
});
function lPa(t, e) {
  return t * Math.sqrt(1 - e * e);
}
function iAS(t, e, n) {
  let i = n;
  for (let r = 1; r < F1p; r++) i = i - t(i) / e(i);
  return i;
}
function rAS({
  duration: t = IB.duration,
  bounce: e = IB.bounce,
  velocity: n = IB.velocity,
  mass: i = IB.mass
}) {
  let r, s;
  lWt(t <= Awe(IB.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let o = 1 - e;
  o = dst(IB.minDamping, IB.maxDamping, o), t = dst(IB.minDuration, IB.maxDuration, D2e(t)), o < 1 ? (r = c => {
    const u = c * o,
      d = u * t,
      h = u - n,
      p = lPa(c, o),
      f = Math.exp(-d);
    return hHr - h / p * f;
  }, s = c => {
    const d = c * o * t,
      h = d * n + n,
      p = Math.pow(o, 2) * Math.pow(c, 2) * t,
      f = Math.exp(-d),
      g = lPa(Math.pow(c, 2), o);
    return (-r(c) + hHr > 0 ? -1 : 1) * ((h - p) * f) / g;
  }) : (r = c => {
    const u = Math.exp(-c * t),
      d = (c - n) * t + 1;
    return -hHr + u * d;
  }, s = c => {
    const u = Math.exp(-c * t),
      d = (n - c) * (t * t);
    return u * d;
  });
  const a = 5 / t,
    l = iAS(r, s, a);
  if (t = Awe(t), isNaN(l)) return {
    stiffness: IB.stiffness,
    damping: IB.damping,
    duration: t
  };
  {
    const c = Math.pow(l, 2) * i;
    return {
      stiffness: c,
      damping: o * 2 * Math.sqrt(i * c),
      duration: t
    };
  }
}
function O1p(t, e) {
  return e.some(n => t[n] !== void 0);
}
function sAS(t) {
  let e = {
    velocity: IB.velocity,
    stiffness: IB.stiffness,
    damping: IB.damping,
    mass: IB.mass,
    isResolvedFromDuration: !1,
    ...t
  };
  if (!O1p(t, U1p) && O1p(t, B1p)) if (e.velocity = 0, t.visualDuration) {
    const n = t.visualDuration,
      i = 2 * Math.PI / (n * 1.2),
      r = i * i,
      s = 2 * dst(.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(r);
    e = {
      ...e,
      mass: IB.mass,
      stiffness: r,
      damping: s
    };
  } else {
    const n = rAS({
      ...t,
      velocity: 0
    });
    e = {
      ...e,
      ...n,
      mass: IB.mass
    }, e.isResolvedFromDuration = !0;
  }
  return e;
}
function dHr(t = IB.visualDuration, e = IB.bounce) {
  const n = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: e
  } : t;
  let {
    restSpeed: i,
    restDelta: r
  } = n;
  const s = n.keyframes[0],
    o = n.keyframes[n.keyframes.length - 1],
    a = {
      done: !1,
      value: s
    },
    {
      stiffness: l,
      damping: c,
      mass: u,
      duration: d,
      velocity: h,
      isResolvedFromDuration: p
    } = sAS({
      ...n,
      velocity: -D2e(n.velocity || 0)
    }),
    f = h || 0,
    g = c / (2 * Math.sqrt(l * u)),
    _ = o - s,
    b = D2e(Math.sqrt(l / u)),
    y = Math.abs(_) < 5;
  i || (i = y ? IB.restSpeed.granular : IB.restSpeed.default), r || (r = y ? IB.restDelta.granular : IB.restDelta.default);
  let S, k, w, T, I, A;
  if (g < 1) w = lPa(b, g), T = (f + g * b * _) / w, S = M => {
    const N = Math.exp(-g * b * M);
    return o - N * (T * Math.sin(w * M) + _ * Math.cos(w * M));
  }, I = g * b * T + _ * w, A = g * b * _ - T * w, k = M => Math.exp(-g * b * M) * (I * Math.sin(w * M) + A * Math.cos(w * M));else if (g === 1) {
    S = N => o - Math.exp(-b * N) * (_ + (f + b * _) * N);
    const M = f + b * _;
    k = N => Math.exp(-b * N) * (b * M * N - f);
  } else {
    const M = b * Math.sqrt(g * g - 1);
    S = j => {
      const $ = Math.exp(-g * b * j),
        H = Math.min(M * j, 300);
      return o - $ * ((f + g * b * _) * Math.sinh(H) + M * _ * Math.cosh(H)) / M;
    };
    const N = (f + g * b * _) / M,
      O = g * b * N - _ * M,
      U = g * b * _ - N * M;
    k = j => {
      const $ = Math.exp(-g * b * j),
        H = Math.min(M * j, 300);
      return $ * (O * Math.sinh(H) + U * Math.cosh(H));
    };
  }
  const P = {
    calculatedDuration: p && d || null,
    velocity: M => Awe(k(M)),
    next: M => {
      if (!p && g < 1) {
        const O = Math.exp(-g * b * M),
          U = Math.sin(w * M),
          j = Math.cos(w * M),
          $ = o - O * (T * U + _ * j),
          H = Awe(O * (I * U + A * j));
        return a.done = Math.abs(H) <= i && Math.abs(o - $) <= r, a.value = a.done ? o : $, a;
      }
      const N = S(M);
      if (p) a.done = M >= d;else {
        const O = Awe(k(M));
        a.done = Math.abs(O) <= i && Math.abs(o - N) <= r;
      }
      return a.value = a.done ? o : N, a;
    },
    toString: () => {
      const M = Math.min(oPa(P), vbi),
        N = sPa(O => P.next(M * O).value, M, 30);
      return M + "ms " + N;
    },
    toTransition: () => {}
  };
  return P;
}
var IB,
  F1p,
  hHr,
  B1p,
  U1p,
  j1p = L({
    "spring.mjs"() {
      E(), CA(), L1p(), aPa(), nAS(), IB = {
        stiffness: 100,
        damping: 10,
        mass: 1,
        velocity: 0,
        duration: 800,
        bounce: .3,
        visualDuration: .3,
        restSpeed: {
          granular: .01,
          default: 2
        },
        restDelta: {
          granular: .005,
          default: .5
        },
        minDuration: .01,
        maxDuration: 10,
        minDamping: .05,
        maxDamping: 1
      }, F1p = 12, hHr = .001, B1p = ["duration", "bounce"], U1p = ["stiffness", "damping", "mass"], dHr.applyToOptions = t => {
        const e = tAS(t, 100, dHr);
        return t.ease = e.ease, t.duration = Awe(e.duration), t.type = "keyframes", t;
      };
    }
  });
function $1p(t, e, n) {
  const i = Math.max(e - H1p, 0);
  return R2a(n - t(i), e - i);
}
var H1p,
  W1p = L({
    "velocity.mjs"() {
      E(), CA(), H1p = 5;
    }
  });
function cPa({
  keyframes: t,
  velocity: e = 0,
  power: n = .8,
  timeConstant: i = 325,
  bounceDamping: r = 10,
  bounceStiffness: s = 500,
  modifyTarget: o,
  min: a,
  max: l,
  restDelta: c = .5,
  restSpeed: u
}) {
  const d = t[0],
    h = {
      done: !1,
      value: d
    },
    p = A => a !== void 0 && A < a || l !== void 0 && A > l,
    f = A => a === void 0 ? l : l === void 0 || Math.abs(a - A) < Math.abs(l - A) ? a : l;
  let g = n * e;
  const _ = d + g,
    b = o === void 0 ? _ : o(_);
  b !== _ && (g = b - d);
  const y = A => -g * Math.exp(-A / i),
    S = A => b + y(A),
    k = A => {
      const P = y(A),
        M = S(A);
      h.done = Math.abs(P) <= c, h.value = h.done ? b : M;
    };
  let w, T;
  const I = A => {
    p(h.value) && (w = A, T = dHr({
      keyframes: [h.value, f(h.value)],
      velocity: $1p(S, A, h.value),
      damping: r,
      stiffness: s,
      restDelta: c,
      restSpeed: u
    }));
  };
  return I(0), {
    calculatedDuration: null,
    next: A => {
      let P = !1;
      return !T && w === void 0 && (P = !0, k(A), I(A)), w !== void 0 && A >= w ? T.next(A - w) : (!P && k(A), h);
    }
  };
}
var G1p = L({
  "inertia.mjs"() {
    E(), j1p(), W1p();
  }
});
function oAS(t, e, n) {
  const i = [],
    r = n || hst.mix || M1p,
    s = t.length - 1;
  for (let o = 0; o < s; o++) {
    let a = r(t[o], t[o + 1]);
    if (e) {
      const l = Array.isArray(e) ? e[o] || cWt : e;
      a = ubi(l, a);
    }
    i.push(a);
  }
  return i;
}
function aAS(t, e, {
  clamp: n = !0,
  ease: i,
  mixer: r
} = {}) {
  const s = t.length;
  if (wGe(s === e.length, "Both input and output ranges must be the same length", "range-length"), s === 1) return () => e[0];
  if (s === 2 && e[0] === e[1]) return () => e[1];
  const o = t[0] === t[1];
  t[0] > t[s - 1] && (t = [...t].reverse(), e = [...e].reverse());
  const a = oAS(e, i, r),
    l = a.length,
    c = u => {
      if (o && u < t[0]) return e[0];
      let d = 0;
      if (l > 1) for (; d < t.length - 2 && !(u < t[d + 1]); d++);
      const h = x2a(t[d], t[d + 1], u);
      return a[d](h);
    };
  return n ? u => c(dst(t[0], t[s - 1], u)) : c;
}
var lAS = L({
  "interpolate.mjs"() {
    E(), CA(), D1p();
  }
});
function cAS(t, e) {
  const n = t[t.length - 1];
  for (let i = 1; i <= e; i++) {
    const r = x2a(0, e, i);
    t.push(Twn(n, 1, r));
  }
}
var uAS = L({
  "fill.mjs"() {
    E(), CA(), gbi();
  }
});
function dAS(t) {
  const e = [0];
  return cAS(e, t.length - 1), e;
}
var hAS = L({
  "default.mjs"() {
    E(), uAS();
  }
});
function pAS(t, e) {
  return t.map(n => n * e);
}
var mAS = L({
  "time.mjs"() {
    E();
  }
});
function fAS(t, e) {
  return t.map(() => e || $2a).splice(0, t.length - 1);
}
function Ewn({
  duration: t = 300,
  keyframes: e,
  times: n,
  ease: i = "easeInOut"
}) {
  const r = r1p(i) ? i.map(G2a) : G2a(i),
    s = {
      done: !1,
      value: e[0]
    },
    o = pAS(n && n.length === e.length ? n : dAS(e), t),
    a = aAS(o, e, {
      ease: Array.isArray(r) ? r : fAS(e, r)
    });
  return {
    calculatedDuration: t,
    next: l => (s.value = a(l), s.done = l >= t, s)
  };
}
var q1p = L({
  "keyframes.mjs"() {
    E(), CA(), lAS(), hAS(), mAS();
  }
});
function pHr(t, {
  repeat: e,
  repeatType: n = "loop"
}, i, r = 1) {
  const s = t.filter(z1p),
    a = r < 0 || e && n !== "loop" && e % 2 === 1 ? 0 : s.length - 1;
  return !a || i === void 0 ? s[a] : i;
}
var z1p,
  mHr = L({
    "get-final.mjs"() {
      E(), z1p = t => t !== null;
    }
  });
function V1p(t) {
  typeof t.type == "string" && (t.type = K1p[t.type]);
}
var K1p,
  Y1p = L({
    "replace-transition-type.mjs"() {
      E(), G1p(), q1p(), j1p(), K1p = {
        decay: cPa,
        inertia: cPa,
        tween: Ewn,
        keyframes: Ewn,
        spring: dHr
      };
    }
  }),
  fHr,
  uPa = L({
    "WithPromise.mjs"() {
      E(), fHr = class {
        constructor() {
          this.updateFinished();
        }
        get finished() {
          return this._finished;
        }
        updateFinished() {
          this._finished = new Promise(t => {
            this.resolve = t;
          });
        }
        notifyFinished() {
          this.resolve();
        }
        then(t, e) {
          return this.finished.then(t, e);
        }
      };
    }
  }),
  X1p,
  _bi,
  dPa = L({
    "JSAnimation.mjs"() {
      E(), CA(), bwn(), D1p(), eAS(), G1p(), q1p(), aPa(), W1p(), mHr(), Y1p(), uPa(), X1p = t => t / 100, _bi = class extends fHr {
        constructor(t) {
          super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
            done: !1,
            value: void 0
          }, this.stop = () => {
            const {
              motionValue: e
            } = this.options;
            e && e.updatedAt !== N_e.now() && this.tick(N_e.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
          }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause();
        }
        initAnimation() {
          const {
            options: t
          } = this;
          V1p(t);
          const {
            type: e = Ewn,
            repeat: n = 0,
            repeatDelay: i = 0,
            repeatType: r,
            velocity: s = 0
          } = t;
          let {
            keyframes: o
          } = t;
          const a = e || Ewn;
          process.env.NODE_ENV !== "production" && a !== Ewn && wGe(o.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${o}`, "spring-two-frames"), a !== Ewn && typeof o[0] != "number" && (this.mixKeyframes = ubi(X1p, M1p(o[0], o[1])), o = [0, 100]);
          const l = a({
            ...t,
            keyframes: o
          });
          r === "mirror" && (this.mirroredGenerator = a({
            ...t,
            keyframes: [...o].reverse(),
            velocity: -s
          })), l.calculatedDuration === null && (l.calculatedDuration = oPa(l));
          const {
            calculatedDuration: c
          } = l;
          this.calculatedDuration = c, this.resolvedDuration = c + i, this.totalDuration = this.resolvedDuration * (n + 1) - i, this.generator = l;
        }
        updateTime(t) {
          const e = Math.round(t - this.startTime) * this.playbackSpeed;
          this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = e;
        }
        tick(t, e = !1) {
          const {
            generator: n,
            totalDuration: i,
            mixKeyframes: r,
            mirroredGenerator: s,
            resolvedDuration: o,
            calculatedDuration: a
          } = this;
          if (this.startTime === null) return n.next(0);
          const {
            delay: l = 0,
            keyframes: c,
            repeat: u,
            repeatType: d,
            repeatDelay: h,
            type: p,
            onUpdate: f,
            finalKeyframe: g
          } = this.options;
          this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), e ? this.currentTime = t : this.updateTime(t);
          const _ = this.currentTime - l * (this.playbackSpeed >= 0 ? 1 : -1),
            b = this.playbackSpeed >= 0 ? _ < 0 : _ > i;
          this.currentTime = Math.max(_, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
          let y = this.currentTime,
            S = n;
          if (u) {
            const I = Math.min(this.currentTime, i) / o;
            let A = Math.floor(I),
              P = I % 1;
            !P && I >= 1 && (P = 1), P === 1 && A--, A = Math.min(A, u + 1), !!(A % 2) && (d === "reverse" ? (P = 1 - P, h && (P -= h / o)) : d === "mirror" && (S = s)), y = dst(0, 1, P) * o;
          }
          let k;
          b ? (this.delayState.value = c[0], k = this.delayState) : k = S.next(y), r && !b && (k.value = r(k.value));
          let {
            done: w
          } = k;
          !b && a !== null && (w = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
          const T = this.holdTime === null && (this.state === "finished" || this.state === "running" && w);
          return T && p !== cPa && (k.value = pHr(c, this.options, g, this.speed)), f && f(k.value), T && this.finish(), k;
        }
        then(t, e) {
          return this.finished.then(t, e);
        }
        get duration() {
          return D2e(this.calculatedDuration);
        }
        get iterationDuration() {
          const {
            delay: t = 0
          } = this.options || {};
          return this.duration + D2e(t);
        }
        get time() {
          return D2e(this.currentTime);
        }
        set time(t) {
          t = Awe(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t));
        }
        getGeneratorVelocity() {
          const t = this.currentTime;
          if (t <= 0) return this.options.velocity || 0;
          if (this.generator.velocity) return this.generator.velocity(t);
          const e = this.generator.next(t).value;
          return $1p(n => this.generator.next(n).value, t, e);
        }
        get speed() {
          return this.playbackSpeed;
        }
        set speed(t) {
          const e = this.playbackSpeed !== t;
          e && this.driver && this.updateTime(N_e.now()), this.playbackSpeed = t, e && this.driver && (this.time = D2e(this.currentTime));
        }
        play() {
          if (this.isStopped) return;
          const {
            driver: t = N1p,
            startTime: e
          } = this.options;
          this.driver || (this.driver = t(i => this.tick(i))), this.options.onPlay?.();
          const n = this.driver.now();
          this.state === "finished" ? (this.updateFinished(), this.startTime = n) : this.holdTime !== null ? this.startTime = n - this.holdTime : this.startTime || (this.startTime = e ?? n), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
        }
        pause() {
          this.state = "paused", this.updateTime(N_e.now()), this.holdTime = this.currentTime;
        }
        complete() {
          this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
        }
        finish() {
          this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
        }
        cancel() {
          this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
        }
        teardown() {
          this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
        }
        stopDriver() {
          this.driver && (this.driver.stop(), this.driver = void 0);
        }
        sample(t) {
          return this.startTime = 0, this.tick(t, !0);
        }
        attachTimeline(t) {
          return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), t.observe(this);
        }
      };
    }
  });
function gAS(t) {
  for (let e = 1; e < t.length; e++) t[e] ?? (t[e] = t[e - 1]);
}
var vAS = L({
  "fill-wildcards.mjs"() {
    E();
  }
});
function hPa(t) {
  return t.includes("scale") ? 1 : 0;
}
function pPa(t, e) {
  if (!t || t === "none") return hPa(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let i, r;
  if (n) i = Z1p, r = n;else {
    const a = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    i = Q1p, r = a;
  }
  if (!r) return hPa(e);
  const s = i[e],
    o = r[1].split(",").map(_AS);
  return typeof s == "function" ? s(o) : o[s];
}
function _AS(t) {
  return parseFloat(t.trim());
}
var J0t,
  gHr,
  Q1p,
  vHr,
  mPa,
  fPa,
  gPa,
  Z1p,
  J1p,
  eSp = L({
    "parse-transform.mjs"() {
      E(), J0t = t => t * 180 / Math.PI, gHr = t => {
        const e = J0t(Math.atan2(t[1], t[0]));
        return vHr(e);
      }, Q1p = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: t => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
        rotate: gHr,
        rotateZ: gHr,
        skewX: t => J0t(Math.atan(t[1])),
        skewY: t => J0t(Math.atan(t[2])),
        skew: t => (Math.abs(t[1]) + Math.abs(t[2])) / 2
      }, vHr = t => (t = t % 360, t < 0 && (t += 360), t), mPa = gHr, fPa = t => Math.sqrt(t[0] * t[0] + t[1] * t[1]), gPa = t => Math.sqrt(t[4] * t[4] + t[5] * t[5]), Z1p = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: fPa,
        scaleY: gPa,
        scale: t => (fPa(t) + gPa(t)) / 2,
        rotateX: t => vHr(J0t(Math.atan2(t[6], t[5]))),
        rotateY: t => vHr(J0t(Math.atan2(-t[2], t[0]))),
        rotateZ: mPa,
        rotate: mPa,
        skewX: t => J0t(Math.atan(t[4])),
        skewY: t => J0t(Math.atan(t[1])),
        skew: t => (Math.abs(t[1]) + Math.abs(t[4])) / 2
      }, J1p = (t, e) => {
        const {
          transform: n = "none"
        } = getComputedStyle(t);
        return pPa(n, e);
      };
    }
  }),
  mWt,
  fWt,
  TGe = L({
    "keys-transform.mjs"() {
      E(), mWt = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"], fWt = new Set([...mWt, "pathRotation"]);
    }
  });
function bAS(t) {
  const e = [];
  return nSp.forEach(n => {
    const i = t.getValue(n);
    i !== void 0 && (e.push([n, i.get()]), i.set(n.startsWith("scale") ? 1 : 0));
  }), e;
}
var vPa,
  tSp,
  nSp,
  mst,
  iSp = L({
    "unit-conversion.mjs"() {
      E(), eSp(), TGe(), dWt(), wwn(), vPa = t => t === uWt || t === X_, tSp = new Set(["x", "y", "z"]), nSp = mWt.filter(t => !tSp.has(t)), mst = {
        width: ({
          x: t
        }, {
          paddingLeft: e = "0",
          paddingRight: n = "0",
          boxSizing: i
        }) => {
          const r = t.max - t.min;
          return i === "border-box" ? r : r - parseFloat(e) - parseFloat(n);
        },
        height: ({
          y: t
        }, {
          paddingTop: e = "0",
          paddingBottom: n = "0",
          boxSizing: i
        }) => {
          const r = t.max - t.min;
          return i === "border-box" ? r : r - parseFloat(e) - parseFloat(n);
        },
        top: (t, {
          top: e
        }) => parseFloat(e),
        left: (t, {
          left: e
        }) => parseFloat(e),
        bottom: ({
          y: t
        }, {
          top: e
        }) => parseFloat(e) + (t.max - t.min),
        right: ({
          x: t
        }, {
          left: e
        }) => parseFloat(e) + (t.max - t.min),
        x: (t, {
          transform: e
        }) => pPa(e, "x"),
        y: (t, {
          transform: e
        }) => pPa(e, "y")
      }, mst.translateX = mst.x, mst.translateY = mst.y;
    }
  });
function rSp() {
  if (bHr) {
    const t = Array.from(ewt).filter(i => i.needsMeasurement),
      e = new Set(t.map(i => i.element)),
      n = new Map();
    e.forEach(i => {
      const r = bAS(i);
      r.length && (n.set(i, r), i.render());
    }), t.forEach(i => i.measureInitialState()), e.forEach(i => {
      i.render();
      const r = n.get(i);
      r && r.forEach(([s, o]) => {
        i.getValue(s)?.set(o);
      });
    }), t.forEach(i => i.measureEndState()), t.forEach(i => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  bHr = !1, _Hr = !1, ewt.forEach(t => t.complete(yHr)), ewt.clear();
}
function sSp() {
  ewt.forEach(t => {
    t.readKeyframes(), t.needsMeasurement && (bHr = !0);
  });
}
function yAS() {
  yHr = !0, sSp(), rSp(), yHr = !1;
}
var ewt,
  _Hr,
  bHr,
  yHr,
  SHr,
  _Pa = L({
    "KeyframesResolver.mjs"() {
      E(), vAS(), iSp(), Q0t(), ewt = new Set(), _Hr = !1, bHr = !1, yHr = !1, SHr = class {
        constructor(t, e, n, i, r, s = !1) {
          this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = e, this.name = n, this.motionValue = i, this.element = r, this.isAsync = s;
        }
        scheduleResolve() {
          this.state = "scheduled", this.isAsync ? (ewt.add(this), _Hr || (_Hr = !0, Rwe.read(sSp), Rwe.resolveKeyframes(rSp))) : (this.readKeyframes(), this.complete());
        }
        readKeyframes() {
          const {
            unresolvedKeyframes: t,
            name: e,
            element: n,
            motionValue: i
          } = this;
          if (t[0] === null) {
            const r = i?.get(),
              s = t[t.length - 1];
            if (r !== void 0) t[0] = r;else if (n && e) {
              const o = n.readValue(e, s);
              o != null && (t[0] = o);
            }
            t[0] === void 0 && (t[0] = s), i && r === void 0 && i.set(t[0]);
          }
          gAS(t);
        }
        setFinalKeyframe() {}
        measureInitialState() {}
        renderEndStyles() {}
        measureEndState() {}
        complete(t = !1) {
          this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), ewt.delete(this);
        }
        cancel() {
          this.state === "scheduled" && (ewt.delete(this), this.state = "pending");
        }
        resume() {
          this.state === "pending" && this.scheduleResolve();
        }
      };
    }
  }),
  oSp,
  SAS = L({
    "is-css-var.mjs"() {
      E(), oSp = t => t.startsWith("--");
    }
  });
function aSp(t, e, n) {
  oSp(e) ? t.style.setProperty(e, n) : t.style[e] = n;
}
var lSp = L({
    "style-set.mjs"() {
      E(), SAS();
    }
  }),
  cSp,
  kAS = L({
    "flags.mjs"() {
      E(), cSp = {};
    }
  });
function uSp(t, e) {
  const n = Vyp(t);
  return () => cSp[e] ?? n();
}
var dSp = L({
    "memo.mjs"() {
      E(), CA(), kAS();
    }
  }),
  hSp,
  wAS = L({
    "scroll-timeline.mjs"() {
      E(), dSp(), hSp = uSp(() => window.ScrollTimeline !== void 0, "scrollTimeline");
    }
  }),
  bPa,
  pSp = L({
    "linear-easing.mjs"() {
      E(), dSp(), bPa = uSp(() => {
        try {
          document.createElement("div").animate({
            opacity: 0
          }, {
            easing: "linear(0, 1)"
          });
        } catch {
          return !1;
        }
        return !0;
      }, "linearEasing");
    }
  }),
  Iwn,
  mSp = L({
    "cubic-bezier.mjs"() {
      E(), Iwn = ([t, e, n, i]) => `cubic-bezier(${t}, ${e}, ${n}, ${i})`;
    }
  }),
  yPa,
  CAS = L({
    "supported.mjs"() {
      E(), mSp(), yPa = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: Iwn([0, .65, .55, 1]),
        circOut: Iwn([.55, 0, 1, .45]),
        backIn: Iwn([.31, .01, .66, -.59]),
        backOut: Iwn([.33, 1.53, .69, .99])
      };
    }
  });
function fSp(t, e) {
  if (t) return typeof t == "function" ? bPa() ? sPa(t, e) : "ease-out" : H2a(t) ? Iwn(t) : Array.isArray(t) ? t.map(n => fSp(n, e) || yPa.easeOut) : yPa[t];
}
var TAS = L({
  "map-easing.mjs"() {
    E(), CA(), pSp(), L1p(), mSp(), CAS();
  }
});
function EAS(t, e, n, {
  delay: i = 0,
  duration: r = 300,
  repeat: s = 0,
  repeatType: o = "loop",
  ease: a = "easeOut",
  times: l
} = {}, c = void 0) {
  const u = {
    [e]: n
  };
  l && (u.offset = l);
  const d = fSp(a, r);
  Array.isArray(d) && (u.easing = d);
  const h = {
    delay: i,
    duration: r,
    easing: Array.isArray(d) ? "linear" : d,
    fill: "both",
    iterations: s + 1,
    direction: o === "reverse" ? "alternate" : "normal"
  };
  return c && (h.pseudoElement = c), t.animate(u, h);
}
var IAS = L({
  "start-waapi-animation.mjs"() {
    E(), TAS();
  }
});
function gSp(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
var vSp = L({
  "is-generator.mjs"() {
    E();
  }
});
function xAS({
  type: t,
  ...e
}) {
  return gSp(t) && bPa() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e);
}
var AAS = L({
    "apply-generator.mjs"() {
      E(), pSp(), vSp();
    }
  }),
  SPa,
  _Sp = L({
    "NativeAnimation.mjs"() {
      E(), CA(), lSp(), wAS(), mHr(), uPa(), IAS(), AAS(), SPa = class extends fHr {
        constructor(t) {
          if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t) return;
          const {
            element: e,
            name: n,
            keyframes: i,
            pseudoElement: r,
            allowFlatten: s = !1,
            finalKeyframe: o,
            onComplete: a
          } = t;
          this.isPseudoElement = !!r, this.allowFlatten = s, this.options = t, wGe(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
          const l = xAS(t);
          this.animation = EAS(e, n, i, l, r), l.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
            if (this.finishedTime = this.time, !r) {
              const c = pHr(i, this.options, o, this.speed);
              this.updateMotionValue && this.updateMotionValue(c), aSp(e, n, c), this.animation.cancel();
            }
            a?.(), this.notifyFinished();
          };
        }
        play() {
          this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
        }
        pause() {
          this.animation.pause();
        }
        complete() {
          this.animation.finish?.();
        }
        cancel() {
          try {
            this.animation.cancel();
          } catch {}
        }
        stop() {
          if (this.isStopped) return;
          this.isStopped = !0;
          const {
            state: t
          } = this;
          t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
        }
        commitStyles() {
          const t = this.options?.element;
          !this.isPseudoElement && t?.isConnected && this.animation.commitStyles?.();
        }
        get duration() {
          const t = this.animation.effect?.getComputedTiming?.().duration || 0;
          return D2e(Number(t));
        }
        get iterationDuration() {
          const {
            delay: t = 0
          } = this.options || {};
          return this.duration + D2e(t);
        }
        get time() {
          return D2e(Number(this.animation.currentTime) || 0);
        }
        set time(t) {
          const e = this.finishedTime !== null;
          this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = Awe(t), e && this.animation.pause();
        }
        get speed() {
          return this.animation.playbackRate;
        }
        set speed(t) {
          t < 0 && (this.finishedTime = null), this.animation.playbackRate = t;
        }
        get state() {
          return this.finishedTime !== null ? "finished" : this.animation.playState;
        }
        get startTime() {
          return this.manualStartTime ?? Number(this.animation.startTime);
        }
        set startTime(t) {
          this.manualStartTime = this.animation.startTime = t;
        }
        attachTimeline({
          timeline: t,
          rangeStart: e,
          rangeEnd: n,
          observe: i
        }) {
          return this.allowFlatten && this.animation.effect?.updateTiming({
            easing: "linear"
          }), this.animation.onfinish = null, t && hSp() ? (this.animation.timeline = t, e && (this.animation.rangeStart = e), n && (this.animation.rangeEnd = n), cWt) : i(this);
        }
      };
    }
  });
function RAS(t) {
  return t in kPa;
}
function PAS(t) {
  typeof t.ease == "string" && RAS(t.ease) && (t.ease = kPa[t.ease]);
}
var kPa,
  MAS = L({
    "unsupported-easing.mjs"() {
      E(), CA(), kPa = {
        anticipate: U2a,
        backInOut: F2a,
        circInOut: j2a
      };
    }
  }),
  kHr,
  bSp,
  DAS = L({
    "NativeAnimationExtended.mjs"() {
      E(), CA(), bwn(), lSp(), dPa(), _Sp(), Y1p(), MAS(), kHr = 10, bSp = class extends SPa {
        constructor(t) {
          PAS(t), V1p(t), super(t), t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime), this.options = t;
        }
        updateMotionValue(t) {
          const {
            motionValue: e,
            onUpdate: n,
            onComplete: i,
            element: r,
            ...s
          } = this.options;
          if (!e) return;
          if (t !== void 0) {
            e.set(t);
            return;
          }
          const o = new _bi({
              ...s,
              autoplay: !1
            }),
            a = Math.max(kHr, N_e.now() - this.startTime),
            l = dst(0, kHr, a - kHr),
            c = o.sample(a).value,
            {
              name: u
            } = this.options;
          r && u && aSp(r, u, c), e.setWithVelocity(o.sample(Math.max(0, a - l)).value, c, l), o.stop();
        }
      };
    }
  }),
  wPa,
  NAS = L({
    "is-animatable.mjs"() {
      E(), pst(), wPa = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && (N2e.test(t) || t === "0") && !t.startsWith("url("));
    }
  });
function LAS(t) {
  const e = t[0];
  if (t.length === 1) return !0;
  for (let n = 0; n < t.length; n++) if (t[n] !== e) return !0;
}
function OAS(t, e, n, i) {
  const r = t[0];
  if (r === null) return !1;
  if (e === "display" || e === "visibility") return !0;
  const s = t[t.length - 1],
    o = wPa(r, e),
    a = wPa(s, e);
  return lWt(o === a, `You are trying to animate ${e} from "${r}" to "${s}". "${o ? s : r}" is not an animatable value.`, "value-not-animatable"), !o || !a ? !1 : LAS(t) || (n === "spring" || gSp(n)) && i;
}
var FAS = L({
  "can-animate.mjs"() {
    E(), CA(), vSp(), NAS();
  }
});
function CPa(t) {
  t.duration = 0, t.type = "keyframes";
}
var ySp = L({
    "make-animation-instant.mjs"() {
      E();
    }
  }),
  TPa,
  SSp = L({
    "accelerated-values.mjs"() {
      E(), TPa = new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"]);
    }
  });
function BAS(t) {
  for (let e = 0; e < t.length; e++) if (typeof t[e] == "string" && kSp.test(t[e])) return !0;
  return !1;
}
var kSp,
  UAS = L({
    "is-browser-color.mjs"() {
      E(), kSp = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
    }
  });
function jAS(t) {
  const {
      motionValue: e,
      name: n,
      repeatDelay: i,
      repeatType: r,
      damping: s,
      type: o,
      keyframes: a
    } = t,
    l = e?.owner?.current;
  if (!(l instanceof HTMLElement) && !(l instanceof SVGElement)) return !1;
  const {
    onUpdate: c,
    transformTemplate: u
  } = e.owner.getProps();
  return CSp() && n && (TPa.has(n) || wSp.has(n) && BAS(a)) && (n !== "transform" || !u) && !c && !i && r !== "mirror" && s !== 0 && o !== "inertia";
}