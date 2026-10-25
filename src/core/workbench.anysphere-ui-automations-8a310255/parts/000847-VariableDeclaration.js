var j0 = {
  fill: {
    kVAEAm: "ui-10l6tqk",
    kY2c9j: "ui-1vjfegm",
    k87sOh: "ui-13vifvy",
    kLqNvP: "ui-1o0tod",
    kzqmXN: "ui-h8yej3",
    kZKoxP: "ui-5yr21d",
    kaIpWk: "ui-1bl94mz",
    k1ekBW: "ui-11xpdln ui-4wkmsb",
    kIyJzY: "ui-1bqoo3p",
    kAMwcw: "ui-6tor67",
    k6sLGO: "ui-1so62im",
    $$css: !0
  },
  fillIndeterminate: {
    kzqmXN: "ui-1bm8l82 ui-ie2s74",
    k1ekBW: "ui-13b0p5u",
    kIyJzY: "ui-1mq3mr6",
    kAMwcw: "ui-wji4o3",
    k6sLGO: "ui-1n5prqt",
    kKVMdj: "ui-nyt1tc ui-1aquc0h",
    k44tkh: "ui-1bg3qbz",
    kyAemX: "ui-12y52ut",
    ko0y90: "ui-a4qsjk",
    kSiTet: "ui-fp8ul4",
    $$css: !0
  },
  fillColorNeutral: {
    kWkggS: "ui-196v5v7",
    $$css: !0
  },
  fillColorForeground: {
    kWkggS: "ui-mak4db",
    $$css: !0
  },
  fillColorSecondary: {
    kWkggS: "ui-12h2ipy",
    $$css: !0
  },
  fillColorPrimary: {
    kWkggS: "ui-1gxx7xa",
    $$css: !0
  },
  fillColorYellow: {
    kWkggS: "ui-4bbodi",
    $$css: !0
  },
  fillColorRed: {
    kWkggS: "ui-16kho9k",
    $$css: !0
  },
  segment: {
    kVAEAm: "ui-1n2onr6",
    kZKoxP: "ui-5yr21d",
    kaIpWk: "ui-13isjzs",
    kmuXW: "ui-2lah0s",
    kCS8Yb: "ui-1r8uery",
    k1ekBW: "ui-16wom5 ui-4wkmsb",
    kIyJzY: "ui-1bqoo3p",
    kAMwcw: "ui-6tor67",
    k6sLGO: "ui-td9dk2",
    $$css: !0
  },
  segmentColorPrimary: {
    kWkggS: "ui-1gxx7xa",
    $$css: !0
  },
  segmentColorBlue: {
    kWkggS: "ui-1umq2ss",
    $$css: !0
  },
  segmentColorYellow: {
    kWkggS: "ui-kl83d3",
    $$css: !0
  },
  segmentColorGreen: {
    kWkggS: "ui-5hnh3p",
    $$css: !0
  },
  segmentColorMagenta: {
    kWkggS: "ui-15l5r52",
    $$css: !0
  },
  segmentColorRed: {
    kWkggS: "ui-16kho9k",
    $$css: !0
  },
  segmentColorCyan: {
    kWkggS: "ui-nqskf",
    $$css: !0
  },
  segmentColorOrange: {
    kWkggS: "ui-1402xq3",
    $$css: !0
  }
};
function AFr(r) {
  switch (r) {
    case "neutral":
      return j0.fillColorNeutral;
    case "foreground":
      return j0.fillColorForeground;
    case "secondary":
      return j0.fillColorSecondary;
    case "primary":
      return j0.fillColorPrimary;
    case "yellow":
      return j0.fillColorYellow;
    case "red":
      return j0.fillColorRed;
  }
}
i(AFr, "fillColorStyleForProps");
function TFr(r) {
  switch (r) {
    case "primary":
      return j0.segmentColorPrimary;
    case "blue":
      return j0.segmentColorBlue;
    case "yellow":
      return j0.segmentColorYellow;
    case "green":
      return j0.segmentColorGreen;
    case "magenta":
      return j0.segmentColorMagenta;
    case "red":
      return j0.segmentColorRed;
    case "cyan":
      return j0.segmentColorCyan;
    case "orange":
      return j0.segmentColorOrange;
  }
}
i(TFr, "segmentColorStyleForProps");
function $Fr({
  value: r = 0,
  color: e = "primary",
  indeterminate: a = !1,
  segments: s,
  fillStyle: l,
  className: u,
  style: p,
  ref: m,
  variant: b,
  size: g,
  ..._
}) {
  if (s && s.length > 0) {
    const E = s.reduce((M, P) => M + P.value, 0),
      A = Math.min(1, Math.max(0, E)),
      $ = {
        className: "ui-h8yej3 ui-wbbb81 ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-1bl94mz ui-1cpjm7i ui-1hmns74 ui-2hztxu ui-1y3wzot ui-1682cnc ui-1rmj1tg ui-szcg87 ui-ytzyjz ui-xyica1 ui-78zum5 ui-1qjc9v5 ui-137clkk ui-59yu97 ui-15ozc13"
      };
    let I = 0;
    const R = s.map(M => {
      const P = Math.min(1, Math.max(0, M.value));
      if (P <= 0) return null;
      const j = `${M.color}-${I}-${P}`;
      I += P;
      const L = _n(j0.segment, TFr(M.color));
      return BTe("div", {
        className: Wr("ui-progress-bar-segment", L.className),
        "data-color": M.color,
        style: {
          ...L.style,
          flexGrow: P
        },
        title: M.label
      }, j);
    });
    return BTe(JQ.Root, {
      ref: m,
      ..._,
      value: Math.round(A * 100),
      className: Wr("ui-progress", $.className, "ui-progress-bar", "ui-progress-bar--segmented", u),
      style: {
        ...$.style,
        ...p
      },
      children: R
    });
  }
  const k = Math.min(1, Math.max(0, r)),
    x = {
      className: "ui-h8yej3 ui-wbbb81 ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-1bl94mz ui-1cpjm7i ui-1hmns74 ui-2hztxu ui-1y3wzot ui-1682cnc ui-1rmj1tg ui-szcg87 ui-ytzyjz ui-xyica1"
    },
    C = _n(j0.fill, a && j0.fillIndeterminate, AFr(e), l);
  return BTe(JQ.Root, {
    ref: m,
    ..._,
    value: a ? null : Math.round(k * 100),
    "data-color": e,
    "aria-busy": a || void 0,
    className: Wr("ui-progress", x.className, "ui-progress-bar", a && "ui-progress-bar--indeterminate", u),
    style: {
      ...x.style,
      ...p
    },
    children: BTe(JQ.Indicator, {
      className: Wr("ui-progress-bar-fill", C.className),
      style: a ? C.style : {
        ...C.style,
        width: "100%",
        transform: `translateX(${(k - 1) * 100}%)`
      }
    })
  });
}
i($Fr, "ProgressBarVariant"), $me(), td();
var IFr = 1.5,
  PAi = 1,
  jAi = {
    xs: 4,
    sm: 5,
    md: 7,
    lg: 10
  };
function NFr(r) {
  const e = wEt(31),
    {
      color: a,
      radius: s,
      value: l
    } = r,
    u = a ?? zu["--cursor-text-secondary"],
    p = s + 1,
    m = s - PAi,
    b = p * 2 + IFr + 2,
    g = b / 2,
    _ = (l * 360 - 90) * (Math.PI / 180),
    k = g + m * Math.cos(_),
    x = g + m * Math.sin(_),
    C = l > .5 ? 1 : 0,
    E = `M ${g} ${g} L ${g} ${g - m} A ${m} ${m} 0 ${C} 1 ${k} ${x} Z`;
  let A, $, I, R, M, P, j, L;
  e[0] !== b || e[1] !== l ? (A = {
    className: "ui-1lliihq ui-2lah0s"
  }, $ = b, I = b, R = `0 0 ${b} ${b}`, M = "true", P = "", j = l, L = Wr("ui-progress-pie-svg", A.className), e[0] = b, e[1] = l, e[2] = A, e[3] = $, e[4] = I, e[5] = R, e[6] = M, e[7] = P, e[8] = j, e[9] = L) : (A = e[2], $ = e[3], I = e[4], R = e[5], M = e[6], P = e[7], j = e[8], L = e[9]);
  const z = `color-mix(in srgb, ${u} 60%, transparent)`;
  let B;
  e[10] !== g || e[11] !== p || e[12] !== z ? (B = UX("circle", {
    cx: g,
    cy: g,
    r: p,
    fill: "none",
    stroke: z,
    strokeWidth: IFr
  }), e[10] = g, e[11] = p, e[12] = z, e[13] = B) : B = e[13];
  let F;
  e[14] !== g || e[15] !== u || e[16] !== l || e[17] !== E || e[18] !== m ? (F = l >= 1 ? UX("circle", {
    cx: g,
    cy: g,
    r: m,
    fill: u
  }) : l > 0 ? UX("path", {
    d: E,
    fill: u
  }) : null, e[14] = g, e[15] = u, e[16] = l, e[17] = E, e[18] = m, e[19] = F) : F = e[19];
  let q;
  return e[20] !== A.style || e[21] !== $ || e[22] !== F || e[23] !== I || e[24] !== R || e[25] !== M || e[26] !== P || e[27] !== j || e[28] !== L || e[29] !== B ? (q = s1i("svg", {
    width: $,
    height: I,
    viewBox: R,
    "aria-hidden": M,
    "data-progress-pie-visual": P,
    "data-progress-value": j,
    className: L,
    style: A.style,
    children: [B, F]
  }), e[20] = A.style, e[21] = $, e[22] = F, e[23] = I, e[24] = R, e[25] = M, e[26] = P, e[27] = j, e[28] = L, e[29] = B, e[30] = q) : q = e[30], q;
}
i(NFr, "ProgressPieVisual");
function RFr(r) {
  const e = wEt(35);
  let a, s, l, u, p, m, b;
  e[0] !== r ? ({
    value: m,
    radius: b,
    color: s,
    className: a,
    style: p,
    ref: l,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7]);
  const g = m === void 0 ? 0 : m,
    _ = b === void 0 ? 5 : b,
    k = Math.min(1, Math.max(0, g));
  let x, C, E, A, $, I;
  e[8] !== k || e[9] !== a || e[10] !== l || e[11] !== u ? (C = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, x = JQ.Root, E = l, A = u, e[18] !== k ? ($ = Math.round(k * 100), e[18] = k, e[19] = $) : $ = e[19], I = Wr("ui-progress", C.className, "ui-progress-pie", a), e[8] = k, e[9] = a, e[10] = l, e[11] = u, e[12] = x, e[13] = C, e[14] = E, e[15] = A, e[16] = $, e[17] = I) : (x = e[12], C = e[13], E = e[14], A = e[15], $ = e[16], I = e[17]);
  let R;
  e[20] !== C.style || e[21] !== p ? (R = {
    ...C.style,
    ...p
  }, e[20] = C.style, e[21] = p, e[22] = R) : R = e[22];
  let M;
  e[23] !== k || e[24] !== s || e[25] !== _ ? (M = UX(NFr, {
    color: s,
    radius: _,
    value: k
  }), e[23] = k, e[24] = s, e[25] = _, e[26] = M) : M = e[26];
  let P;
  return e[27] !== x || e[28] !== E || e[29] !== A || e[30] !== $ || e[31] !== I || e[32] !== R || e[33] !== M ? (P = UX(x, {
    ref: E,
    ...A,
    value: $,
    className: I,
    style: R,
    children: M
  }), e[27] = x, e[28] = E, e[29] = A, e[30] = $, e[31] = I, e[32] = R, e[33] = M, e[34] = P) : P = e[34], P;
}
i(RFr, "ProgressPie");
function MFr(r) {
  const e = wEt(12);
  let a, s, l, u, p;
  if (e[0] !== r) {
    const {
      value: k,
      size: x,
      className: C,
      ref: E,
      variant: A,
      color: $,
      indeterminate: I,
      ...R
    } = r;
    u = k, p = x, a = C, s = E, l = R, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p;
  } else a = e[1], s = e[2], l = e[3], u = e[4], p = e[5];
  const m = u === void 0 ? 0 : u,
    g = jAi[p === void 0 ? "sm" : p];
  let _;
  return e[6] !== a || e[7] !== s || e[8] !== l || e[9] !== g || e[10] !== m ? (_ = UX(RFr, {
    ref: s,
    value: m,
    radius: g,
    className: a,
    ...l
  }), e[6] = a, e[7] = s, e[8] = l, e[9] = g, e[10] = m, e[11] = _) : _ = e[11], _;
}
i(MFr, "ProgressPieVariant"), zo();
function PFr(r) {
  let e = 5381;
  for (let a = 0; a < r.length; a++) e = Math.imul(e, 33) ^ r.charCodeAt(a);
  return (e >>> 0).toString(36);
}
i(PFr, "hashString");
var LAi = typeof window < "u" ? d1i : u1i;
function jFr({
  enabled: r,
  durationMs: e,
  syncKey: a,
  timestampMs: s
}) {
  if (!r) return;
  const l = e > 0 && a !== void 0 ? parseInt(PFr(a), 36) % e : 0;
  return `-${e > 0 ? (s + l) % e : 0}ms`;
}
i(jFr, "computeSyncDelay");
var LFr = class {
  constructor() {
    this.subscribers = new Set(), this.emitCurrentSync = i(() => {
      this.emitSharedSync(this.getSharedTimestampMs());
    }, "emitCurrentSync"), this.scheduleResync = i(() => {
      if (this.pendingResyncFrame === void 0) {
        if (typeof requestAnimationFrame != "function") {
          this.emitCurrentSync();
          return;
        }
        this.pendingResyncFrame = requestAnimationFrame(() => {
          this.pendingResyncFrame = void 0, this.emitCurrentSync();
        });
      }
    }, "scheduleResync"), this.handleVisibilityChange = i(() => {
      document.visibilityState === "visible" && this.scheduleResync();
    }, "handleVisibilityChange");
  }
  getSharedTimestampMs() {
    return this.sharedTimestampMs !== void 0 ? this.sharedTimestampMs : (this.sharedTimestampMs = Date.now(), queueMicrotask(() => {
      this.sharedTimestampMs = void 0;
    }), this.sharedTimestampMs);
  }
  subscribeAndSync(e) {
    return this.ensureGlobalSyncListeners(), this.subscribers.add(e), e(this.getSharedTimestampMs()), () => {
      this.subscribers.delete(e), this.subscribers.size === 0 && this.removeGlobalSyncListeners?.();
    };
  }
  emitSharedSync(e) {
    this.subscribers.forEach(a => {
      a(e);
    });
  }
  cancelPendingResync() {
    this.pendingResyncFrame !== void 0 && (cancelAnimationFrame(this.pendingResyncFrame), this.pendingResyncFrame = void 0);
  }
  ensureGlobalSyncListeners() {
    this.removeGlobalSyncListeners !== void 0 || typeof window > "u" || typeof document > "u" || (window.addEventListener("pageshow", this.scheduleResync), document.addEventListener("visibilitychange", this.handleVisibilityChange), this.removeGlobalSyncListeners = () => {
      window.removeEventListener("pageshow", this.scheduleResync), document.removeEventListener("visibilitychange", this.handleVisibilityChange), this.cancelPendingResync(), this.removeGlobalSyncListeners = void 0;
    });
  }
};
i(LFr, "AnimationSyncCoordinator");
var DAi = LFr,
  FAi = new DAi();
function KZt(r) {
  const e = c1i(9),
    {
      enabled: a,
      durationMs: s,
      syncKey: l,
      resyncEpoch: u
    } = r,
    [p, m] = l1i(void 0);
  let b;
  e[0] !== s || e[1] !== a || e[2] !== l ? (b = i(() => {
    const _ = i(k => {
      const x = jFr({
        enabled: a,
        durationMs: s,
        syncKey: l,
        timestampMs: k
      });
      m(C => C === x ? C : x);
    }, "updateSyncDelay");
    if (!a) {
      m(void 0);
      return;
    }
    return FAi.subscribeAndSync(_);
  }, "t1"), e[0] = s, e[1] = a, e[2] = l, e[3] = b) : b = e[3];
  let g;
  return e[4] !== s || e[5] !== a || e[6] !== u || e[7] !== l ? (g = [a, s, l, u], e[4] = s, e[5] = a, e[6] = u, e[7] = l, e[8] = g) : g = e[8], LAi(b, g), p;
}
i(KZt, "useAnimationSyncDelay");
function DFr(r) {
  if (typeof document > "u") return () => {};
  const e = document;
  return e.addEventListener("visibilitychange", r), () => {
    e.removeEventListener("visibilitychange", r);
  };
}
i(DFr, "subscribe");
function FFr() {
  return typeof document > "u" ? !1 : document.hidden;
}
i(FFr, "getSnapshot");
function OFr() {
  return !1;
}
i(OFr, "getServerSnapshot");
function XZt() {
  return p1i(DFr, FFr, OFr);
}
i(XZt, "useDocumentHidden"), td();
function YZt({
  style: r,
  enabled: e,
  durationMs: a,
  syncDelay: s,
  durationVarName: l,
  delayVarName: u
}) {
  const p = {
    ...(r ?? {}),
    [l]: `${a}ms`
  };
  return !e || s === void 0 ? p : {
    ...p,
    [u]: s
  };
}
i(YZt, "mergeAnimationSyncStyle");
var zFr = {
    track: {
      kSiTet: "ui-z5rk10",
      $$css: !0
    },
    fill: {
      kSiTet: "ui-197sbye",
      k1ekBW: "ui-1ib35zr ui-4wkmsb",
      kIyJzY: "ui-1bqoo3p",
      kAMwcw: "ui-6tor67",
      k3aq6I: "ui-9tu13d",
      k3nNDw: "ui-1g0ag68",
      $$css: !0
    }
  },
  OAi = .16,
  ZDe = 1e3,
  JZt = 6,
  BFr = 2 * Math.PI * JZt,
  qFr = 1.5,
  UFr = 2,
  GFr = {
    xs: 11,
    sm: 14,
    md: 18,
    lg: 24
  };
function QZt(r) {
  const e = qTe(51),
    {
      fillStyle: a,
      indeterminate: s,
      paused: l,
      size: u,
      trackStyle: p,
      value: m
    } = r,
    g = BFr * (s ? OAi : m);
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    0: {
      className: "ui-3nfvp2 ui-2lah0s"
    },
    2: {
      className: "ui-3nfvp2 ui-2lah0s ui-138fvbv ui-1aquc0h ui-lmf4m6 ui-1esw782 ui-a4qsjk ui-pvocbt ui-1so62im ui-19w4fkz"
    },
    1: {
      className: "ui-3nfvp2 ui-2lah0s ui-orstpt"
    },
    3: {
      className: "ui-3nfvp2 ui-2lah0s ui-138fvbv ui-1aquc0h ui-lmf4m6 ui-1esw782 ui-a4qsjk ui-pvocbt ui-1so62im ui-19w4fkz ui-orstpt"
    }
  }, e[0] = _) : _ = e[0];
  const k = _[!!s << 1 | !!l << 0];
  let x, C, E, A, $, I, R, M, P, j, L, z, B, F, q, H, Z, V;
  if (e[1] !== g || e[2] !== a || e[3] !== u || e[4] !== p || e[5] !== k.className || e[6] !== k.style) {
    const te = _n(zFr.track, p);
    x = _n(zFr.fill, a), M = "true", P = k.className, j = k.style, C = u + UFr, E = u + UFr, A = "0 0 16 16", $ = "none", I = "true";
    const ne = Wr("ui-progress-ring-track", te.className);
    e[25] !== ne || e[26] !== te ? (R = GM("circle", {
      cx: "8",
      cy: "8",
      r: JZt,
      stroke: "currentColor",
      strokeWidth: qFr,
      className: ne,
      style: te.style,
      fill: "none"
    }), e[25] = ne, e[26] = te, e[27] = R) : R = e[27], L = "8", z = "8", B = JZt, F = "currentColor", q = qFr, H = `${g} ${BFr - g}`, Z = "round", V = Wr("ui-progress-ring-fill", x.className), e[1] = g, e[2] = a, e[3] = u, e[4] = p, e[5] = k.className, e[6] = k.style, e[7] = x, e[8] = C, e[9] = E, e[10] = A, e[11] = $, e[12] = I, e[13] = R, e[14] = M, e[15] = P, e[16] = j, e[17] = L, e[18] = z, e[19] = B, e[20] = F, e[21] = q, e[22] = H, e[23] = Z, e[24] = V;
  } else x = e[7], C = e[8], E = e[9], A = e[10], $ = e[11], I = e[12], R = e[13], M = e[14], P = e[15], j = e[16], L = e[17], z = e[18], B = e[19], F = e[20], q = e[21], H = e[22], Z = e[23], V = e[24];
  let K;
  e[28] !== x.style || e[29] !== L || e[30] !== z || e[31] !== B || e[32] !== F || e[33] !== q || e[34] !== H || e[35] !== Z || e[36] !== V ? (K = GM("circle", {
    cx: L,
    cy: z,
    r: B,
    stroke: F,
    strokeWidth: q,
    strokeDasharray: H,
    strokeLinecap: Z,
    className: V,
    fill: "none",
    style: x.style
  }), e[28] = x.style, e[29] = L, e[30] = z, e[31] = B, e[32] = F, e[33] = q, e[34] = H, e[35] = Z, e[36] = V, e[37] = K) : K = e[37];
  let X;
  e[38] !== C || e[39] !== E || e[40] !== A || e[41] !== $ || e[42] !== I || e[43] !== R || e[44] !== K ? (X = m1i("svg", {
    width: C,
    height: E,
    viewBox: A,
    fill: $,
    "aria-hidden": I,
    children: [R, K]
  }), e[38] = C, e[39] = E, e[40] = A, e[41] = $, e[42] = I, e[43] = R, e[44] = K, e[45] = X) : X = e[45];
  let J;
  return e[46] !== M || e[47] !== P || e[48] !== j || e[49] !== X ? (J = GM("span", {
    "aria-hidden": M,
    className: P,
    style: j,
    children: X
  }), e[46] = M, e[47] = P, e[48] = j, e[49] = X, e[50] = J) : J = e[50], J;
}
i(QZt, "ProgressRingVisual");
function WFr(r) {
  const e = qTe(42);
  let a, s, l, u, p, m, b;
  e[0] !== r ? ({
    value: p,
    size: m,
    indeterminate: b,
    style: u,
    className: a,
    ref: s,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7]);
  const g = p === void 0 ? 0 : p,
    _ = m === void 0 ? 14 : m,
    k = b === void 0 ? !1 : b,
    x = Math.min(1, Math.max(0, g)),
    C = XZt(),
    E = k && C;
  let A, $, I, R, M, P, j;
  e[8] !== x || e[9] !== a || e[10] !== k || e[11] !== E || e[12] !== s || e[13] !== l ? ($ = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, A = JQ.Root, I = s, R = l, e[21] !== x || e[22] !== k ? (M = k ? null : Math.round(x * 100), e[21] = x, e[22] = k, e[23] = M) : M = e[23], P = k || void 0, j = Wr("ui-progress", $.className, "ui-progress-ring", k && "ui-progress-indeterminate", E && "ui-progress-paused", a), e[8] = x, e[9] = a, e[10] = k, e[11] = E, e[12] = s, e[13] = l, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P, e[20] = j) : (A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19], j = e[20]);
  let L;
  e[24] !== $.style || e[25] !== _ || e[26] !== u ? (L = {
    ...$.style,
    ...u,
    width: _,
    height: _
  }, e[24] = $.style, e[25] = _, e[26] = u, e[27] = L) : L = e[27];
  let z;
  e[28] !== x || e[29] !== k || e[30] !== E || e[31] !== _ ? (z = GM(QZt, {
    indeterminate: k,
    paused: E,
    size: _,
    value: x
  }), e[28] = x, e[29] = k, e[30] = E, e[31] = _, e[32] = z) : z = e[32];
  let B;
  return e[33] !== A || e[34] !== z || e[35] !== I || e[36] !== R || e[37] !== M || e[38] !== P || e[39] !== j || e[40] !== L ? (B = GM(A, {
    ref: I,
    ...R,
    value: M,
    "aria-busy": P,
    className: j,
    style: L,
    children: z
  }), e[33] = A, e[34] = z, e[35] = I, e[36] = R, e[37] = M, e[38] = P, e[39] = j, e[40] = L, e[41] = B) : B = e[41], B;
}
i(WFr, "ProgressRing");
function HFr(r) {
  const e = qTe(26),
    {
      value: a,
      size: s,
      indeterminate: l,
      trackStyle: u,
      fillStyle: p
    } = r,
    m = a === void 0 ? 0 : a,
    b = s === void 0 ? 14 : s,
    g = l === void 0 ? !1 : l,
    _ = Math.min(1, Math.max(0, m)),
    k = typeof b == "number" ? b : GFr[b],
    x = XZt(),
    C = g && x;
  let E;
  e[0] !== g ? (E = {
    enabled: g,
    durationMs: ZDe
  }, e[0] = g, e[1] = E) : E = e[1];
  const A = KZt(E);
  let $;
  e[2] !== g || e[3] !== A ? ($ = YZt({
    enabled: g,
    durationMs: ZDe,
    syncDelay: A,
    durationVarName: "--cursor-spinner-sync-duration",
    delayVarName: "--cursor-spinner-sync-delay"
  }), e[2] = g, e[3] = A, e[4] = $) : $ = e[4];
  const I = $;
  let R, M, P;
  e[5] !== g || e[6] !== C ? (R = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, M = "true", P = Wr("ui-progress", R.className, "ui-progress-ring", g && "ui-progress-indeterminate", C && "ui-progress-paused"), e[5] = g, e[6] = C, e[7] = R, e[8] = M, e[9] = P) : (R = e[7], M = e[8], P = e[9]);
  let j;
  e[10] !== R.style || e[11] !== k || e[12] !== I ? (j = {
    ...R.style,
    ...I,
    width: k,
    height: k
  }, e[10] = R.style, e[11] = k, e[12] = I, e[13] = j) : j = e[13];
  let L;
  e[14] !== _ || e[15] !== p || e[16] !== g || e[17] !== C || e[18] !== k || e[19] !== u ? (L = GM(QZt, {
    fillStyle: p,
    indeterminate: g,
    paused: C,
    size: k,
    trackStyle: u,
    value: _
  }), e[14] = _, e[15] = p, e[16] = g, e[17] = C, e[18] = k, e[19] = u, e[20] = L) : L = e[20];
  let z;
  return e[21] !== M || e[22] !== P || e[23] !== j || e[24] !== L ? (z = GM("span", {
    "aria-hidden": M,
    className: P,
    style: j,
    children: L
  }), e[21] = M, e[22] = P, e[23] = j, e[24] = L, e[25] = z) : z = e[25], z;
}
i(HFr, "ProgressRingDecorative");
function VFr(r) {
  const e = qTe(22);
  let a, s, l, u, p, m, b;
  if (e[0] !== r) {
    const {
      value: R,
      size: M,
      indeterminate: P,
      className: j,
      style: L,
      ref: z,
      variant: B,
      color: F,
      ...q
    } = r;
    p = R, m = M, b = P, a = j, u = L, s = z, l = q, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b;
  } else a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7];
  const g = p === void 0 ? 0 : p,
    _ = m === void 0 ? "sm" : m,
    k = b === void 0 ? !1 : b;
  let x;
  e[8] !== k ? (x = {
    enabled: k,
    durationMs: ZDe
  }, e[8] = k, e[9] = x) : x = e[9];
  const C = KZt(x);
  let E;
  e[10] !== k || e[11] !== C || e[12] !== u ? (E = YZt({
    style: u,
    enabled: k,
    durationMs: ZDe,
    syncDelay: C,
    durationVarName: "--cursor-spinner-sync-duration",
    delayVarName: "--cursor-spinner-sync-delay"
  }), e[10] = k, e[11] = C, e[12] = u, e[13] = E) : E = e[13];
  const A = E,
    $ = GFr[_];
  let I;
  return e[14] !== a || e[15] !== k || e[16] !== s || e[17] !== l || e[18] !== A || e[19] !== $ || e[20] !== g ? (I = GM(WFr, {
    ref: s,
    value: g,
    size: $,
    indeterminate: k,
    className: a,
    style: A,
    ...l
  }), e[14] = a, e[15] = k, e[16] = s, e[17] = l, e[18] = A, e[19] = $, e[20] = g, e[21] = I) : I = e[21], I;
}
i(VFr, "ProgressRingVariant");
var eAa = t1i(i(function (e, a) {
    const s = e1i(9);
    switch (e.variant) {
      case "bar":
        {
          let l;
          return s[0] !== e || s[1] !== a ? (l = _Et($Fr, {
            ...e,
            ref: a
          }), s[0] = e, s[1] = a, s[2] = l) : l = s[2], l;
        }
      case "pie":
        {
          let l;
          return s[3] !== e || s[4] !== a ? (l = _Et(MFr, {
            ...e,
            ref: a
          }), s[3] = e, s[4] = a, s[5] = l) : l = s[5], l;
        }
      case "ring":
      case void 0:
        {
          let l;
          return s[6] !== e || s[7] !== a ? (l = _Et(VFr, {
            ...e,
            ref: a
          }), s[6] = e, s[7] = a, s[8] = l) : l = s[8], l;
        }
      default:
        return e;
    }
  }, "Progress")),
  ZFr = {
    status: {
      kkrTdU: "ui-t0e3qv",
      kMwMTN: "ui-4b2ntj",
      kSiTet: "ui-1hc1fzr",
      kfzvcC: "ui-47corl",
      $$css: !0
    }
  };
function eKt(r) {
  const e = yEt(6),
    {
      clearHighlight: a
    } = F$("StatusRow"),
    s = Ybi(bZt),
    l = Qbi(null);
  let u, p;
  e[0] !== a || e[1] !== s ? (u = i(() => {
    const b = l.current;
    return () => {
      b === null || b.ownerDocument.activeElement !== b || (a(), s?.current?.focus({
        preventScroll: !0
      }));
    };
  }, "t0"), p = [a, s], e[0] = a, e[1] = s, e[2] = u, e[3] = p) : (u = e[2], p = e[3]), Jbi(u, p);
  let m;
  return e[4] !== r ? (m = i(b => {
    l.current = b, KFr(r, b);
  }, "t2"), e[4] = r, e[5] = m) : m = e[5], m;
}
i(eKt, "useStatusRowRef");
function KFr(r, e) {
  typeof r == "function" ? r(e) : r && (r.current = e);
}
i(KFr, "setForwardedRef");
function XFr(r) {
  const e = yEt(8),
    {
      children: a,
      description: s,
      ref: l
    } = r,
    u = eKt(l),
    p = s != null || void 0;
  let m;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (m = _n(XP, ZFr.status), e[0] = m) : m = e[0];
  let b;
  e[1] !== a || e[2] !== s ? (b = Bpe(HC, {
    description: s,
    children: a
  }), e[1] = a, e[2] = s, e[3] = b) : b = e[3];
  let g;
  return e[4] !== u || e[5] !== p || e[6] !== b ? (g = Bpe(gh.Item, {
    ref: u,
    closeOnClick: !1,
    "data-component": "menu-empty",
    "data-has-description": p,
    disabled: !0,
    ...m,
    children: b
  }), e[4] = u, e[5] = p, e[6] = b, e[7] = g) : g = e[7], g;
}
i(XFr, "MenuEmptyState");
function YFr(r) {
  const e = yEt(7),
    {
      children: a,
      ref: s
    } = r,
    l = a === void 0 ? "Loading\u2026" : a,
    u = eKt(s);
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = _n(XP, ZFr.status), e[0] = p) : p = e[0];
  let m;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (m = Bpe(HFr, {
    indeterminate: !0,
    size: "sm"
  }), e[1] = m) : m = e[1];
  let b;
  e[2] !== l ? (b = Bpe(HC, {
    leading: m,
    children: l
  }), e[2] = l, e[3] = b) : b = e[3];
  let g;
  return e[4] !== u || e[5] !== b ? (g = Bpe(gh.Item, {
    ref: u,
    "aria-busy": !0,
    closeOnClick: !1,
    "data-component": "menu-loading",
    disabled: !0,
    ...p,
    children: b
  }), e[4] = u, e[5] = b, e[6] = g) : g = e[6], g;
}
i(YFr, "MenuLoadingState"), e3(), zo(), Aa(), s3(), DY(), K_();
var KDe = -4,
  tKt = {
    ltr: "right-start",
    rtl: "left-start"
  },
  zAi = 12,
  JFr = $Kn(null),
  QFr = $Kn(null);
function nKt(r) {
  const e = UTe(19);
  let a, s, l, u, p;
  e[0] !== r ? ({
    children: a,
    defaultOpen: p,
    open: l,
    onOpenChange: s,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = p === void 0 ? !1 : p,
    {
      allowOutsidePress: b
    } = F$("SubMenu"),
    [g, _] = k3(l, m, void 0, "Menu.SubMenu");
  oZt(g);
  let k;
  e[6] !== b || e[7] !== s || e[8] !== _ ? (k = i((A, $) => {
    if (!A && $.reason === "outside-press" && $.event instanceof Event && !b($.event)) {
      $.cancel();
      return;
    }
    s?.(A, $), $.isCanceled || _(A);
  }, "t2"), e[6] = b, e[7] = s, e[8] = _, e[9] = k) : k = e[9];
  const x = k;
  let C;
  e[10] !== a || e[11] !== g ? (C = Ry(JFr.Provider, {
    value: g,
    children: a
  }), e[10] = a, e[11] = g, e[12] = C) : C = e[12];
  let E;
  return e[13] !== m || e[14] !== x || e[15] !== l || e[16] !== u || e[17] !== C ? (E = Ry(gh.SubmenuRoot, {
    ...u,
    defaultOpen: m,
    loopFocus: !1,
    onOpenChange: x,
    open: l,
    children: C
  }), e[13] = m, e[14] = x, e[15] = l, e[16] = u, e[17] = C, e[18] = E) : E = e[18], E;
}
i(nKt, "MenuSubMenu");
function eOr(r) {
  const e = UTe(31),
    {
      children: a,
      leading: s,
      trailing: l,
      priority: u,
      label: p,
      openOnHover: m,
      delay: b,
      closeDelay: g,
      onMouseDown: _,
      ref: k
    } = r,
    x = u === void 0 ? "primary" : u,
    C = m === void 0 ? !0 : m,
    E = b === void 0 ? 0 : b,
    A = Bd();
  let $;
  e[0] !== _ ? ($ = {
    onMouseDown: _
  }, e[0] = _, e[1] = $) : $ = e[1];
  const {
    allowActivation: I,
    handleMouseDown: R
  } = Jbe("SubMenuTrigger", $);
  let M;
  e[2] !== I ? (M = i(ie => {
    I(ie.currentTarget.ownerDocument) || ie.preventBaseUIHandler();
  }, "t5"), e[2] = I, e[3] = M) : M = e[3];
  const P = M,
    j = IKn(QFr);
  let L;
  e[4] !== j ? (L = i(ie => {
    j?.() === !0 && ie.preventBaseUIHandler();
  }, "t6"), e[4] = j, e[5] = L) : L = e[5];
  const z = L,
    B = x === "tertiary" ? x : void 0,
    F = j === null ? void 0 : z,
    q = j === null ? void 0 : z;
  let H;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (H = _n(XP), e[6] = H) : H = e[6];
  const Z = l != null ? "value" : void 0;
  let V;
  e[7] !== l ? (V = l != null ? Ry("span", {
    "data-component": "menu-submenu-trailing-metadata",
    className: "ui-3nfvp2 ui-6s0dn4 ui-euugli",
    children: typeof l == "string" || typeof l == "number" ? Ry(xo, {
      color: "tertiary",
      size: "md",
      title: String(l),
      truncate: !0,
      children: l
    }) : l
  }) : null, e[7] = l, e[8] = V) : V = e[8];
  const K = A === "rtl" ? "chevron-left" : "chevron-right";
  let X;
  e[9] !== K ? (X = Ry(Mn, {
    color: "tertiary",
    name: K
  }), e[9] = K, e[10] = X) : X = e[10];
  let J;
  e[11] !== V || e[12] !== X ? (J = NKn("span", {
    "data-component": "menu-submenu-trailing",
    className: "ui-3nfvp2 ui-6s0dn4 ui-5tgm6f ui-euugli",
    children: [V, X]
  }), e[11] = V, e[12] = X, e[13] = J) : J = e[13];
  let te;
  e[14] !== a || e[15] !== s || e[16] !== Z || e[17] !== J ? (te = Ry(HC, {
    leading: s,
    trailingKind: Z,
    trailing: J,
    children: a
  }), e[14] = a, e[15] = s, e[16] = Z, e[17] = J, e[18] = te) : te = e[18];
  let ne;
  return e[19] !== g || e[20] !== E || e[21] !== P || e[22] !== R || e[23] !== p || e[24] !== C || e[25] !== k || e[26] !== te || e[27] !== B || e[28] !== F || e[29] !== q ? (ne = Ry(gh.SubmenuTrigger, {
    ref: k,
    "data-component": "menu-submenu-trigger",
    "data-priority": B,
    closeDelay: g,
    delay: E,
    label: p,
    onClick: P,
    onMouseDown: R,
    onMouseEnter: F,
    onMouseMove: q,
    openOnHover: C,
    ...H,
    children: te
  }), e[19] = g, e[20] = E, e[21] = P, e[22] = R, e[23] = p, e[24] = C, e[25] = k, e[26] = te, e[27] = B, e[28] = F, e[29] = q, e[30] = ne) : ne = e[30], ne;
}
i(eOr, "MenuSubMenuTrigger");
function tOr(r) {
  const e = UTe(5),
    s = a3() ?? void 0;
  let l;
  e[0] !== r ? (l = Ry(nOr, {
    ...r
  }), e[0] = r, e[1] = l) : l = e[1];
  let u;
  return e[2] !== s || e[3] !== l ? (u = Ry(gh.Portal, {
    container: s,
    children: l
  }), e[2] = s, e[3] = l, e[4] = u) : u = e[4], u;
}
i(tOr, "MenuSubMenuContent");
function nOr(r) {
  const e = UTe(33),
    {
      children: a,
      header: s,
      "aria-label": l,
      minWidth: u,
      maxWidth: p,
      maxHeight: m,
      surfaceStyle: b,
      ref: g
    } = r,
    _ = IKn(JFr),
    {
      portalLayerStyles: k
    } = o3("popover", !0),
    x = Bd(),
    C = tKt[x],
    E = KP(C, KDe, !1);
  let A;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (A = _n(Obe, LDe, Ybe), e[0] = A) : A = e[0];
  const $ = A;
  if (_ === null) throw new Error("Menu.SubMenuContent must be used within Menu.SubMenu");
  let I;
  e[1] !== k ? (I = {
    ...$.style,
    ...k
  }, e[1] = k, e[2] = I) : I = e[2];
  const R = !_;
  let M;
  e[3] !== s ? (M = s != null && s !== !1 ? Ry(_Zt, {
    children: s
  }) : null, e[3] = s, e[4] = M) : M = e[4];
  let P;
  e[5] !== a ? (P = Ry(vZt, {
    children: Ry(xZt, {
      children: a
    })
  }), e[5] = a, e[6] = P) : P = e[6];
  let j;
  e[7] !== M || e[8] !== P ? (j = NKn(t3, {
    children: [M, P]
  }), e[7] = M, e[8] = P, e[9] = j) : j = e[9];
  let L;
  e[10] !== C || e[11] !== j ? (L = Ry(PDe, {
    placement: C,
    children: j
  }), e[10] = C, e[11] = j, e[12] = L) : L = e[12];
  let z;
  e[13] !== R || e[14] !== L ? (z = Ry(WQ, {
    dismiss: R,
    children: L
  }), e[13] = R, e[14] = L, e[15] = z) : z = e[15];
  let B;
  e[16] !== l || e[17] !== x || e[18] !== m || e[19] !== p || e[20] !== u || e[21] !== g || e[22] !== b || e[23] !== z ? (B = Ry(kZt, {
    ref: g,
    "aria-label": l,
    "data-submenu": "",
    dir: x,
    minWidth: u,
    maxWidth: p,
    maxHeight: m,
    surfaceStyle: b,
    children: z
  }), e[16] = l, e[17] = x, e[18] = m, e[19] = p, e[20] = u, e[21] = g, e[22] = b, e[23] = z, e[24] = B) : B = e[24];
  let F;
  return e[25] !== E.align || e[26] !== E.alignOffset || e[27] !== E.collisionAvoidance || e[28] !== E.positionMethod || e[29] !== E.side || e[30] !== I || e[31] !== B ? (F = Ry(gh.Positioner, {
    align: E.align,
    alignOffset: E.alignOffset,
    className: $.className,
    collisionAvoidance: E.collisionAvoidance,
    collisionPadding: zAi,
    "data-component": "menu-positioner",
    positionMethod: E.positionMethod,
    side: E.side,
    sideOffset: KDe,
    style: I,
    children: B
  }), e[25] = E.align, e[26] = E.alignOffset, e[27] = E.collisionAvoidance, e[28] = E.positionMethod, e[29] = E.side, e[30] = I, e[31] = B, e[32] = F) : F = e[32], F;
}
i(nOr, "MenuSubMenuContentPortal"), zo();
function rOr(r, e, a, s = {}) {
  const {
      onAuxClick: l,
      onAuxClickCapture: u,
      onMouseDown: p
    } = s,
    {
      allowActivation: m,
      handleAuxClick: b,
      handleAuxClickCapture: g,
      handleMouseDown: _
    } = Jbe(a, {
      onAuxClick: l,
      onAuxClickCapture: u,
      onMouseDown: p
    }),
    [k, x] = k3(r, !1, void 0, `Menu.${a}`),
    C = f1i(null),
    E = RKn($ => {
      if (!m($.currentTarget.ownerDocument)) {
        C.current = null, $.preventBaseUIHandler();
        return;
      }
      C.current = $;
    }, [m]),
    A = RKn(($, I) => {
      const R = C.current;
      C.current = null;
      const M = i(() => {
          R !== null && R.nativeEvent === I.event && R.preventBaseUIHandler();
        }, "preventClose"),
        P = I.trigger?.ownerDocument ?? VVt(I.event);
      if (P === null || !m(P)) {
        I.cancel(), M();
        return;
      }
      let j = I.isCanceled;
      const L = {
        ...I,
        cancel: i(() => {
          j = !0, I.cancel();
        }, "cancel"),
        get isCanceled() {
          return j || I.isCanceled;
        }
      };
      e?.($, L), L.isCanceled ? M() : x($);
    }, [m, x, e]);
  return {
    isChecked: k,
    handleAuxClick: b,
    handleAuxClickCapture: g,
    handleClick: E,
    handleChange: A,
    handleMouseDown: _
  };
}
i(rOr, "useMenuCheckedState");
function iOr(r) {
  return r.indicatorPosition === "leading" ? {
    indicatorPosition: "leading",
    trailing: r.trailing
  } : {
    indicatorPosition: "trailing",
    leading: r.leading
  };
}
i(iOr, "readIndicatorSlots");