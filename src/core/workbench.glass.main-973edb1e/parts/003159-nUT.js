function nUT(t) {
  const e = tUT(48),
    {
      agentReference: n,
      agentWorkspace: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = {
    agentReference: n,
    agentWorkspace: i
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  const {
      activeCanvas: s,
      openActiveCanvas: o
    } = JPc(r),
    a = Np(i, a5),
    l = s?.path,
    c = ADc(null),
    u = ADc(void 0),
    d = ADc(void 0);
  let h;
  e[3] !== a || e[4] !== l ? (h = {
    path: l,
    canvasService: a,
    generation: 0
  }, e[3] = a, e[4] = l, e[5] = h) : h = e[5];
  const [p, f] = Uin(h);
  (p.path !== l || p.canvasService !== a) && f({
    path: l,
    canvasService: a,
    generation: p.generation + 1
  });
  const [g, _] = Uin(void 0),
    [b, y] = Uin(void 0),
    [S, k] = Uin(void 0),
    [w, T] = Uin(iUT),
    [I, A] = Uin(0),
    [P, M] = Uin(null),
    N = g?.generation === p.generation ? g.url : void 0,
    O = b === p.generation,
    U = S?.generation === p.generation ? S.count : 0,
    j = l === void 0 ? void 0 : w.get(l),
    $ = (j?.height ?? 0) > 0,
    H = j?.width ?? 0;
  let W;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (W = () => {
    u.current !== void 0 && (clearTimeout(u.current), u.current = void 0), d.current !== void 0 && (clearTimeout(d.current), d.current = void 0);
  }, e[6] = W) : W = e[6];
  const z = W;
  let K, G;
  e[7] !== a || e[8] !== p.generation || e[9] !== l ? (K = () => {
    if (!l || !a) return;
    const Re = p.generation;
    let Me = !1;
    return (async () => {
      const Fe = await a.getInlinePreviewUrl(l);
      if (!Me) {
        if (!Fe) {
          y(Re);
          return;
        }
        _({
          generation: Re,
          url: Fe
        });
      }
    })(), u.current = setTimeout(() => {
      y(Re);
    }, Eq_), () => {
      Me = !0, z();
    };
  }, G = [l, a, z, p.generation], e[7] = a, e[8] = p.generation, e[9] = l, e[10] = K, e[11] = G) : (K = e[10], G = e[11]), RWi(K, G);
  let Y, Q;
  e[12] !== l ? (Y = () => {
    if (!l) return;
    const Re = Me => {
      if (!Q8T(Me.data) || Me.source !== c.current?.contentWindow) return;
      const Fe = Math.max(0, Me.data.height),
        we = Math.max(0, Me.data.width);
      T($e => {
        const Le = $e.get(l),
          qe = {
            height: Z8T(Fe) ? Fe : Le?.height ?? 0,
            width: we > 0 ? we : Le?.width ?? 0
          };
        return Le?.height === qe.height && Le.width === qe.width ? $e : new Map($e).set(l, qe);
      });
    };
    return window.addEventListener("message", Re), () => {
      window.removeEventListener("message", Re);
    };
  }, Q = [l], e[12] = l, e[13] = Y, e[14] = Q) : (Y = e[13], Q = e[14]), RWi(Y, Q);
  let X, ee;
  e[15] !== P ? (X = () => {
    if (!P || typeof ResizeObserver > "u") return;
    const Re = new ResizeObserver(Me => {
      const Fe = Me[0];
      !Fe || !yDe(Fe.target) || A(Fe.contentRect.width);
    });
    return Re.observe(P), () => {
      Re.disconnect();
    };
  }, ee = [P], e[15] = P, e[16] = X, e[17] = ee) : (X = e[16], ee = e[17]), RWi(X, ee);
  let te, ie;
  e[18] !== $ || e[19] !== U || e[20] !== p.generation ? (te = () => {
    if (U === 0 || $) return;
    const Re = p.generation;
    return d.current = setTimeout(() => {
      y(Re);
    }, Iq_), () => {
      d.current !== void 0 && (clearTimeout(d.current), d.current = void 0);
    };
  }, ie = [$, U, p.generation], e[18] = $, e[19] = U, e[20] = p.generation, e[21] = te, e[22] = ie) : (te = e[21], ie = e[22]), RWi(te, ie);
  let re, se;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (re = () => z, se = [z], e[23] = re, e[24] = se) : (re = e[23], se = e[24]), RWi(re, se);
  let oe;
  e[25] !== p.generation ? (oe = () => {
    z();
    const Re = p.generation;
    k(Me => ({
      generation: Re,
      count: Me?.generation === Re ? Me.count + 1 : 1
    }));
  }, e[25] = p.generation, e[26] = oe) : oe = e[26];
  const le = oe;
  let ce;
  e[27] !== p.generation ? (ce = () => {
    y(p.generation);
  }, e[27] = p.generation, e[28] = ce) : ce = e[28];
  const ae = ce,
    de = G7i();
  let ue;
  e[29] !== de || e[30] !== o ? (ue = () => {
    o(), de?.();
  }, e[29] = de, e[30] = o, e[31] = ue) : ue = e[31];
  const pe = ue,
    me = O ? void 0 : N,
    fe = J8T(H, I);
  let be;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (be = R3e(gi.HeaderContent, {
    children: R3e(gi.HeaderTitle, {
      tone: "muted",
      children: D("glass.agentPanel.canvasPreview.label", "Canvas")
    })
  }), e[32] = be) : be = e[32];
  let ge;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (ge = Rq_(gi.Header, {
    children: [be, R3e(gi.HeaderTrailing, {
      children: R3e(yEe, {})
    })]
  }), e[33] = ge) : ge = e[33];
  const _e = !$ || void 0;
  let Ee;
  e[34] !== ae || e[35] !== le || e[36] !== fe || e[37] !== me ? (Ee = R3e("div", {
    className: "glass-9f619 glass-h8yej3 glass-1o7kk3e glass-1jkygx",
    children: me ? R3e("div", {
      ref: M,
      className: "glass-1n2onr6 glass-h8yej3 glass-9f619 glass-7h7u1a glass-b3r6kr glass-47corl glass-jbqb8w",
      style: {
        height: `${Cq_}px`,
        "--preview-scale": `${fe}`
      },
      children: R3e("div", {
        className: "glass-10l6tqk glass-10a8y8t glass-b3r6kr glass-yyombv glass-lszbla glass-qh64yu glass-yo8xb9",
        children: R3e("iframe", {
          "aria-hidden": "true",
          className: "glass-1lliihq glass-160e10n glass-1ilgpfg glass-mj9umw glass-1al4vs7 glass-c342km glass-ng3xce glass-1r7ld26 glass-jbqb8w glass-8przhd",
          onError: ae,
          onLoad: le,
          ref: c,
          sandbox: "allow-scripts allow-same-origin",
          scrolling: "no",
          src: me,
          title: "Canvas preview"
        })
      })
    }) : R3e("div", {
      className: "glass-x2hvbr"
    })
  }), e[34] = ae, e[35] = le, e[36] = fe, e[37] = me, e[38] = Ee) : Ee = e[38];
  let ye;
  e[39] !== _e || e[40] !== Ee ? (ye = R3e(gi.Fill, {
    "data-empty": _e,
    children: Ee
  }), e[39] = _e, e[40] = Ee, e[41] = ye) : ye = e[41];
  let Te;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (Te = D("glass.agentPanel.canvasPreview.open", "Open Canvas"), e[42] = Te) : Te = e[42];
  let Ce;
  e[43] !== pe ? (Ce = R3e(gi.Footer, {
    primaryAction: R3e(Fn, {
      onClick: pe,
      variant: "primary",
      children: Te
    })
  }), e[43] = pe, e[44] = Ce) : Ce = e[44];
  let De;
  return e[45] !== ye || e[46] !== Ce ? (De = Rq_(gi.Root, {
    placement: "top",
    size: "content",
    surface: "editor",
    children: [ge, ye, Ce]
  }), e[45] = ye, e[46] = Ce, e[47] = De) : De = e[47], De;
}
function iUT() {
  return new Map();
}
var rUT = L({
  "canvas-preview-tray.react.js"() {
    "use strict";

    E(), Rt(), Ace(), Lt(), Mle(), eUT(), KTe(), eMc(), Yn();
  }
});
import { c as sUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Pq_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oUT(t) {
  const e = sUT(28),
    {
      agentReference: n,
      agentWorkspace: i,
      canvasState: r,
      canvasSurfaceOpen: s,
      headerTrayRenderKey: o,
      scopeKey: a
    } = t,
    {
      activeCanvas: l,
      collapsedToPill: c,
      collapseToPill: u
    } = r,
    d = l === void 0 ? void 0 : `${l.path}:${l.firstMentionPairIndex}`;
  let h;
  e[0] !== d || e[1] !== c ? (h = d !== void 0 && !c ? ["expanded"] : [], e[0] = d, e[1] = c, e[2] = h) : h = e[2];
  let p;
  e[3] !== d ? (p = d === void 0 ? [] : [d], e[3] = d, e[4] = p) : p = e[4];
  let f;
  e[5] !== a || e[6] !== h || e[7] !== p ? (f = {
    edgeIds: h,
    prefix: "canvas",
    scopeKey: a,
    stableIds: p
  }, e[5] = a, e[6] = h, e[7] = p, e[8] = f) : f = e[8];
  const g = tE(f);
  let _;
  e[9] !== u ? (_ = {
    cancel: {
      run: u
    }
  }, e[9] = u, e[10] = _) : _ = e[10];
  const b = l !== void 0 && !s,
    y = `canvas-preview-${o}`;
  let S;
  e[11] !== n || e[12] !== i || e[13] !== y ? (S = Pq_(nUT, {
    agentReference: n,
    agentWorkspace: i
  }, y), e[11] = n, e[12] = i, e[13] = y, e[14] = S) : S = e[14];
  let k;
  e[15] !== n || e[16] !== i || e[17] !== u ? (k = A => {
    const {
      expanded: P,
      toggle: M
    } = A;
    return Pq_(Y8T, {
      agentReference: n,
      agentWorkspace: i,
      expanded: P,
      onToggle: () => {
        P && u(), M();
      }
    });
  }, e[15] = n, e[16] = i, e[17] = u, e[18] = k) : k = e[18];
  const w = !c;
  let T;
  e[19] !== k || e[20] !== w ? (T = {
    anchor: k,
    autoOpen: w,
    type: "anchored"
  }, e[19] = k, e[20] = w, e[21] = T) : T = e[21];
  let I;
  return e[22] !== g || e[23] !== T || e[24] !== _ || e[25] !== b || e[26] !== S ? (I = {
    actions: _,
    available: b,
    content: S,
    eventKey: g,
    id: "canvas-preview",
    presentation: T
  }, e[22] = g, e[23] = T, e[24] = _, e[25] = b, e[26] = S, e[27] = I) : I = e[27], I;
}
var aUT = L({
  "use-canvas-preview-followup-surface.react.js"() {
    "use strict";

    E(), tQ(), X8T(), rUT();
  }
});
function Mq_(t, e) {
  return `${t ?? Dq_}:${e}`;
}
function lUT(t, e, n) {
  return t.has(Mq_(e, n));
}
function cUT(t, e, n) {
  const i = new Set(t);
  return i.add(Mq_(e, n)), i;
}
function uUT({
  hasPendingPlan: t,
  isPlanMode: e,
  isStreaming: n
}) {
  return t && e && !n;
}
var Dq_,
  Nq_ = L({
    "pending-plan-tray-utils.js"() {
      "use strict";

      E(), Dq_ = "__unknown_agent__";
    }
  });
function Lq_(t, e) {
  t.openPlanTab({
    ownerAgentId: e.agentId,
    planId: e.plan.planId,
    title: e.plan.title,
    openTrigger: e.openTrigger
  });
}
async function dUT(t, e) {
  const n = Oq_.safeParse(e);
  if (!n.success) return;
  const {
      agentId: i,
      planUri: r
    } = n.data,
    s = t.get(dh),
    o = await fle(t.get(oa), i, a => r ? a.getPlanForUri(st.parse(r)) : a.getLatestPlan());
  o && Lq_(s, {
    agentId: i,
    plan: o
  });
}
var Oq_,
  Fq_ = L({
    "open-agent-plan.js"() {
      "use strict";

      E(), Ng(), Sn(), OM(), ul(), dx(), Oq_ = Ge.object({
        agentId: Ge.string().min(1),
        planUri: Ge.string().min(1).optional()
      });
    }
  });
import { c as hUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function pUT(t, e) {
  return t.kind !== "resolved" ? null : {
    id: t.plan.planId,
    value: t.plan,
    eligible: t.status === vle.PENDING && !e
  };
}
function mUT(t) {
  const e = hUT(12),
    {
      agentReference: n,
      canOpen: i,
      isDismissed: r,
      openPlanTab: s,
      resolution: o
    } = t,
    a = o.kind === "resolved" ? o.plan.planId : void 0;
  let l;
  e[0] !== a ? (l = a ? [a] : Uq_, e[0] = a, e[1] = l) : l = e[1];
  const c = l,
    u = n?.composerDataHandle,
    d = o.kind === "resolved" || o.kind === "absent";
  let h;
  e[2] !== r || e[3] !== o ? (h = pUT(o, r), e[2] = r, e[3] = o, e[4] = h) : h = e[4];
  let p;
  return e[5] !== i || e[6] !== c || e[7] !== s || e[8] !== u || e[9] !== d || e[10] !== h ? (p = {
    consumer: Bq_,
    owner: u,
    isReady: d,
    initialArtifactIds: c,
    artifact: h,
    canOpen: i,
    openArtifact: s
  }, e[5] = i, e[6] = c, e[7] = s, e[8] = u, e[9] = d, e[10] = h, e[11] = p) : p = e[11], Sj_(p);
}
var Bq_,
  Uq_,
  fUT = L({
    "use-auto-open-plan-tab.react.js"() {
      "use strict";

      E(), sMe(), kj_(), Bq_ = bj_(), Uq_ = [];
    }
  });
import { c as gUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as vUT, useState as _UT } from "./react-runtime/react/esm-index-production.js";
function bUT(t, e, n) {
  switch (n.buildStatus) {
    case JI.NONE:
    case JI.ACTIVE:
    case JI.COMPLETE:
      break;
    default:
      {
        const i = n.buildStatus;
        return Promise.reject(i);
      }
  }
  return n.isStreaming !== !0 && n.isStreaming !== !1 ? Promise.reject(new Error("invalid stream epoch")) : t.getPlanDerivedStatus(e);
}
function yUT(t) {
  const e = gUT(29),
    {
      agentReference: n,
      agentWorkspace: i,
      buildStatus: r,
      isStreaming: s,
      latestPlanResolution: o
    } = t,
    a = n?.header.id,
    l = o.kind === "resolved" ? o.plan : null,
    c = l?.planId;
  let u;
  e[0] !== a || e[1] !== c ? (u = {
    agentId: a,
    planId: c
  }, e[0] = a, e[1] = c, e[2] = u) : u = e[2];
  const d = u,
    [h, p] = _UT(null);
  let f;
  e[3] !== a || e[4] !== n || e[5] !== i || e[6] !== r || e[7] !== s || e[8] !== o.kind || e[9] !== l || e[10] !== d ? (f = () => {
    if (o.kind === "loading" || !l || !a || !n || !i) return;
    let y = !1;
    const S = k => {
      y || p({
        request: d,
        result: k
      });
    };
    return bUT(n, l.planId, {
      buildStatus: r,
      isStreaming: s
    }).then(k => S({
      kind: "resolved",
      status: k
    })).catch(() => S({
      kind: "error"
    })), () => {
      y = !0;
    };
  }, e[3] = a, e[4] = n, e[5] = i, e[6] = r, e[7] = s, e[8] = o.kind, e[9] = l, e[10] = d, e[11] = f) : f = e[11];
  let g;
  if (e[12] !== a || e[13] !== n || e[14] !== i || e[15] !== r || e[16] !== s || e[17] !== o || e[18] !== l || e[19] !== d ? (g = [a, n, i, r, s, o, l, d], e[12] = a, e[13] = n, e[14] = i, e[15] = r, e[16] = s, e[17] = o, e[18] = l, e[19] = d, e[20] = g) : g = e[20], vUT(f, g), o.kind === "loading") {
    let y;
    return e[21] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      kind: "loading"
    }, e[21] = y) : y = e[21], y;
  }
  if (l === null) {
    let y;
    return e[22] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      kind: "absent"
    }, e[22] = y) : y = e[22], y;
  }
  if (!h) {
    let y;
    return e[23] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      kind: "loading"
    }, e[23] = y) : y = e[23], y;
  }
  const _ = h.request === d;
  if (!n || !i || !_) {
    let y;
    return e[24] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      kind: "loading"
    }, e[24] = y) : y = e[24], y;
  }
  if (h.result.kind === "error") {
    let y;
    return e[25] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      kind: "error"
    }, e[25] = y) : y = e[25], y;
  }
  let b;
  return e[26] !== l || e[27] !== h.result.status ? (b = {
    kind: "resolved",
    plan: l,
    status: h.result.status
  }, e[26] = l, e[27] = h.result.status, e[28] = b) : b = e[28], b;
}
var SUT = L({
  "use-pending-plan-resolution.react.js"() {
    "use strict";

    E(), AF();
  }
});
import { c as kUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as wUT, useRef as CUT, useState as RDc } from "./react-runtime/react/esm-index-production.js";
async function TUT({
  agentReference: t,
  analyticsService: e,
  logService: n,
  onBuildStarted: i,
  pendingPlan: r,
  setOptimisticActive: s,
  buildPlanInParallelFn: o = n2_
}) {
  s(!0), i?.(), _Fi({
    agentReference: t,
    analyticsService: e,
    entrypoint: "build_in_parallel"
  });
  try {
    await o({
      agentReference: t,
      onBuild: () => t.executePlan({
        planId: r.planId,
        unifiedMode: "multitask",
        skipSubmission: !0
      }),
      submitEventCtx: {
        entry: "click",
        source: "unknown"
      }
    });
  } catch (a) {
    s(!1), n.error("[usePendingPlanTray] Failed to start multitasking for parallel build:", a);
  }
}
function EUT(t) {
  const e = kUT(75),
    {
      agentReference: n,
      autoOpenPlanTab: i,
      editorPanelWorkspace: r,
      isPlanMode: s,
      onBuildStarted: o
    } = t,
    a = i === void 0 ? !0 : i,
    {
      latestPlanResolution: l,
      buildStatus: c,
      isStreaming: u
    } = bTc(n),
    d = n?.header.id,
    h = Qe(Zr),
    p = Qe(Lc),
    f = Qe(el),
    g = Qe(Kce),
    _ = Qe(Pr),
    b = s6(n, Oc.Editor),
    y = $y(r, dh),
    {
      canUseCloud: S,
      cloudAvailability: k,
      selectedTarget: w
    } = hp_(n);
  let T;
  e[0] !== _ ? (T = _.checkFeatureGate("expose_plan_build_in_cloud_entrypoint", {
    disableExposureLog: !0
  }), e[0] = _, e[1] = T) : T = e[1];
  const I = !!T;
  let A;
  e[2] !== k || e[3] !== I ? (A = I && poc(k), e[2] = k, e[3] = I, e[4] = A) : A = e[4];
  const P = A,
    M = n?.header.source === "local",
    N = n?.composerDataHandle;
  let O;
  e[5] !== N ? (O = KAs(N), e[5] = N, e[6] = O) : O = e[6];
  const U = O;
  let j;
  e[7] !== d || e[8] !== y ? (j = (it, rt) => {
    !y || !d || Lq_(y, {
      agentId: d,
      plan: it,
      openTrigger: rt
    });
  }, e[7] = d, e[8] = y, e[9] = j) : j = e[9];
  const $ = j;
  let H;
  e[10] !== $ ? (H = it => $(it, "automatic"), e[10] = $, e[11] = H) : H = e[11];
  const W = H,
    [z, K] = RDc(AUT);
  let G;
  e[12] !== n || e[13] !== b || e[14] !== c || e[15] !== u || e[16] !== l ? (G = {
    agentReference: n,
    agentWorkspace: b,
    buildStatus: c,
    isStreaming: u,
    latestPlanResolution: l
  }, e[12] = n, e[13] = b, e[14] = c, e[15] = u, e[16] = l, e[17] = G) : G = e[17];
  const Y = yUT(G),
    Q = Y.kind === "resolved" ? Y.plan : null;
  let X;
  e[18] !== d || e[19] !== z || e[20] !== Q ? (X = Q !== null && lUT(z, d, Q.planId), e[18] = d, e[19] = z, e[20] = Q, e[21] = X) : X = e[21];
  const ee = X,
    te = Y.kind === "resolved" && Y.status === vle.PENDING && !ee ? Y.plan : null,
    [ie, re] = RDc(!1),
    [se, oe] = RDc(d);
  se !== d && (oe(d), re(!1)), ie && c === JI.ACTIVE && re(!1);
  const le = CUT(null);
  let ce;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (ce = () => {
    le.current?.dispose(), le.current = null;
  }, e[22] = ce) : ce = e[22];
  const ae = ce,
    de = ie ? JI.ACTIVE : c,
    ue = te !== null && s && !u && de !== JI.ACTIVE && n?.header.source === "local",
    pe = QWi(n?.header, ue);
  let me;
  e[23] !== pe ? (me = pe.some(xUT), e[23] = pe, e[24] = me) : me = e[24];
  const fe = me,
    be = fe && (S || P),
    ge = ue && fe,
    _e = be || ge;
  let Ee;
  e[25] !== k || e[26] !== w || e[27] !== ge ? (Ee = {
    cloudAvailability: k,
    openConnectModalForNoRepo: ge,
    selectedTarget: w,
    source: "cloud-agent"
  }, e[25] = k, e[26] = w, e[27] = ge, e[28] = Ee) : Ee = e[28];
  const {
    ensureCloudGithubAccess: ye
  } = nnn(Ee);
  let Te, Ce;
  e[29] !== d ? (Te = () => (d === void 0 && ae(), () => {
    ae();
  }), Ce = [d, ae], e[29] = d, e[30] = Te, e[31] = Ce) : (Te = e[30], Ce = e[31]), wUT(Te, Ce);
  const De = a && s && !u;
  let Re;
  e[32] !== n || e[33] !== W || e[34] !== ee || e[35] !== Y || e[36] !== De ? (Re = {
    agentReference: n,
    canOpen: De,
    isDismissed: ee,
    openPlanTab: W,
    resolution: Y
  }, e[32] = n, e[33] = W, e[34] = ee, e[35] = Y, e[36] = De, e[37] = Re) : Re = e[37];
  const Me = mUT(Re);
  let Fe;
  e[38] !== d || e[39] !== Me || e[40] !== $ || e[41] !== te ? (Fe = () => {
    !te || !d || ($(te), Me(te.planId));
  }, e[38] = d, e[39] = Me, e[40] = $, e[41] = te, e[42] = Fe) : Fe = e[42];
  const we = Fe;
  let $e;
  e[43] !== n || e[44] !== h || e[45] !== ye || e[46] !== g || e[47] !== p || e[48] !== f || e[49] !== o || e[50] !== te || e[51] !== P || e[52] !== ge ? ($e = async it => {
    if (!(!te || !n)) {
      if (ae(), re(!0), o?.(), it === "background" && n.header.source === "local") {
        const rt = () => g.getMigrationTargetsForAgent(n.header).find(IUT);
        let Ke = rt();
        if (Ke || (await g.whenMigrationTargetInputsReady(), Ke = rt()), !Ke) {
          p.error("[usePendingPlanTray] No cloud migration target available for plan build"), CQ_(f), re(!1);
          return;
        }
        if (!h7l(Ke.environment) && (P || ge) && !(await ye()).isAvailable) {
          re(!1);
          return;
        }
        h.trackEvent("glass.cloud_agent.submitted", {
          entrypoint: "pending_plan_tray_build_in_cloud"
        });
        try {
          const nt = g.migrateAgent({
              sourceAgentId: n.header.id,
              targetEnvironment: Ke.environment,
              targetLabel: Ke.label,
              planBuild: {
                planId: te.planId
              },
              entrypoint: "pending_plan_tray_build_in_cloud"
            }),
            ze = ht => ht === "error" || ht === "idle" ? (re(!1), !0) : ht === "complete";
          if (ze(nt.value.phase)) return;
          let ct;
          ct = nt.onChange(ht => {
            ze(ht.phase) && (ct?.dispose(), le.current === ct && (le.current = null));
          }), le.current = ct;
        } catch (nt) {
          const ze = nt;
          p.error("[usePendingPlanTray] Failed to start plan build migration:", ze), re(!1);
        }
        return;
      }
      n.executePlan({
        planId: te.planId,
        unifiedMode: it === "agent" ? "agent" : void 0
      }).catch(rt => {
        p.error("[usePendingPlanTray] Failed to execute plan:", rt), re(!1);
      });
    }
  }, e[43] = n, e[44] = h, e[45] = ye, e[46] = g, e[47] = p, e[48] = f, e[49] = o, e[50] = te, e[51] = P, e[52] = ge, e[53] = $e) : $e = e[53];
  const Le = $e;
  let qe;
  e[54] !== d || e[55] !== te ? (qe = () => {
    te && K(it => cUT(it, d, te.planId));
  }, e[54] = d, e[55] = te, e[56] = qe) : qe = e[56];
  const Ue = qe;
  let Pe;
  e[57] !== n || e[58] !== h || e[59] !== p || e[60] !== o || e[61] !== te ? (Pe = () => {
    !n || !te || TUT({
      agentReference: n,
      analyticsService: h,
      logService: p,
      onBuildStarted: o,
      pendingPlan: te,
      setOptimisticActive: re
    });
  }, e[57] = n, e[58] = h, e[59] = p, e[60] = o, e[61] = te, e[62] = Pe) : Pe = e[62];
  const Oe = Pe;
  let Je;
  return e[63] !== de || e[64] !== u || e[65] !== Le || e[66] !== Oe || e[67] !== Ue || e[68] !== we || e[69] !== U || e[70] !== te || e[71] !== _e || e[72] !== M || e[73] !== ge ? (Je = {
    pendingPlan: te,
    buildStatus: de,
    isStreaming: u,
    onViewPlan: we,
    onBuild: Le,
    onBuildParallel: Oe,
    onDismiss: Ue,
    showCloudBuild: _e,
    showSeparateCloudBuildButton: ge,
    showParallelBuild: M,
    parallelBuildUsesMultitask: U
  }, e[63] = de, e[64] = u, e[65] = Le, e[66] = Oe, e[67] = Ue, e[68] = we, e[69] = U, e[70] = te, e[71] = _e, e[72] = M, e[73] = ge, e[74] = Je) : Je = e[74], Je;
}
function IUT(t) {
  return t.targetType === "cloud";
}
function xUT(t) {
  return t.targetType === "cloud";
}
function AUT() {
  return new Set();
}
var RUT = L({
  "use-pending-plan-tray.react.js"() {
    "use strict";

    E(), AF(), sMe(), IRt(), Ss(), bs(), zd(), C1e(), Cu(), xc(), dx(), kme(), i2_(), k2t(), Nq_(), Fq_(), ZWi(), $7s(), o6(), fUT(), FUi(), inn(), SUT(), Yn();
  }
});
import { c as PUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as e8e, jsxs as PDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function MUT(t) {
  const e = PUT(69);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k;
  e[0] !== t ? ({
    title: y,
    label: d,
    description: r,
    onBuild: o,
    onBuildParallel: a,
    onViewPlan: c,
    buildLabel: h,
    isBuilding: p,
    showCloudBuild: f,
    showSeparateCloudBuildButton: g,
    showParallelBuild: _,
    parallelBuildUsesMultitask: b,
    ctaMenuOpen: i,
    onCtaMenuOpenChange: l,
    modelPicker: s,
    buildKbs: n,
    viewPlanKbs: k,
    style: u,
    ...S
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19]);
  const w = d === void 0 ? "Review Plan" : d,
    T = h === void 0 ? "Build" : h,
    I = p === void 0 ? !1 : p,
    A = f === void 0 ? !1 : f,
    P = g === void 0 ? !1 : g,
    M = _ === void 0 ? !1 : _,
    N = b === void 0 ? !0 : b,
    O = I ? "active" : "none";
  let U, j, $, H, W;
  if (e[20] !== r || e[21] !== S) {
    j = {};
    let se;
    e[27] !== r ? (se = r?.trim() ?? "", e[27] = r, e[28] = se) : se = e[28], W = se, U = gi.Root, $ = S, H = pi("ui-plan-tray", j.className, "plan-tray"), e[20] = r, e[21] = S, e[22] = U, e[23] = j, e[24] = $, e[25] = H, e[26] = W;
  } else U = e[22], j = e[23], $ = e[24], H = e[25], W = e[26];
  const z = S.placement ?? "bottom";
  let K;
  e[29] !== j.style || e[30] !== u ? (K = {
    ...j.style,
    ...u
  }, e[29] = j.style, e[30] = u, e[31] = K) : K = e[31];
  let G;
  e[32] !== w ? (G = e8e(gi.HeaderTitle, {
    tone: "muted",
    children: w
  }), e[32] = w, e[33] = G) : G = e[33];
  let Y;
  e[34] !== y ? (Y = e8e(gi.HeaderTitle, {
    size: "lg",
    children: y
  }), e[34] = y, e[35] = Y) : Y = e[35];
  let Q;
  e[36] !== W ? (Q = W.length > 0 ? e8e(gi.HeaderDescription, {
    children: e8e(hT, {
      size: "sm",
      children: W
    })
  }) : null, e[36] = W, e[37] = Q) : Q = e[37];
  let X;
  e[38] !== G || e[39] !== Y || e[40] !== Q ? (X = PDc(gi.HeaderContent, {
    children: [G, Y, Q]
  }), e[38] = G, e[39] = Y, e[40] = Q, e[41] = X) : X = e[41];
  let ee;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (ee = e8e(gi.HeaderTrailing, {
    children: e8e(yEe, {})
  }), e[42] = ee) : ee = e[42];
  let te;
  e[43] !== X ? (te = PDc(gi.Header, {
    children: [X, ee]
  }), e[43] = X, e[44] = te) : te = e[44];
  let ie;
  e[45] !== n || e[46] !== T || e[47] !== O || e[48] !== i || e[49] !== I || e[50] !== s || e[51] !== o || e[52] !== a || e[53] !== l || e[54] !== c || e[55] !== N || e[56] !== A || e[57] !== M || e[58] !== P || e[59] !== k ? (ie = (s || c || o) && e8e(gi.Footer, {
    secondaryAction: c ? e8e(Cs, {
      content: e8e(to, {
        shortcut: k,
        title: "View plan"
      }),
      children: e8e(Fn, {
        onClick: c,
        children: "View Plan"
      })
    }) : void 0,
    tertiaryAction: s,
    primaryAction: o ? e8e(eYl, {
      ctaMenuOpen: i,
      disabled: I,
      kbs: n,
      label: T,
      menuPlacement: "top-end",
      onBuild: o,
      onBuildParallel: a,
      onCtaMenuOpenChange: l,
      showCloudBuild: A,
      showSeparateCloudBuildButton: P,
      showParallelBuild: M,
      parallelBuildUsesMultitask: N,
      buildStatus: O
    }) : void 0
  }), e[45] = n, e[46] = T, e[47] = O, e[48] = i, e[49] = I, e[50] = s, e[51] = o, e[52] = a, e[53] = l, e[54] = c, e[55] = N, e[56] = A, e[57] = M, e[58] = P, e[59] = k, e[60] = ie) : ie = e[60];
  let re;
  return e[61] !== U || e[62] !== z || e[63] !== K || e[64] !== te || e[65] !== ie || e[66] !== $ || e[67] !== H ? (re = PDc(U, {
    ...$,
    className: H,
    "data-testid": "plan-tray",
    placement: z,
    style: K,
    children: [te, ie]
  }), e[61] = U, e[62] = z, e[63] = K, e[64] = te, e[65] = ie, e[66] = $, e[67] = H, e[68] = re) : re = e[68], re;
}
var DUT = L({
  "plan-tray-view.react.js"() {
    "use strict";

    E(), Rt(), tYl(), Ace();
  }
});
import { c as NUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as MDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LUT(t) {
  const e = NUT(9),
    {
      expanded: n,
      onRemove: i,
      onToggle: r,
      title: s
    } = t;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = D("glass.agentPanel.planPill.actions", "Plan actions"), e[0] = o) : o = e[0];
  let a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = MDc("span", {
    children: D("glass.agentPanel.planPill.label", "Plan")
  }), e[1] = a) : a = e[1];
  let l;
  e[2] !== n || e[3] !== r || e[4] !== s ? (l = MDc(qF, {
    "aria-expanded": n,
    "data-component": "glass-plan-pill",
    onClick: r,
    selected: n,
    title: s,
    children: a
  }), e[2] = n, e[3] = r, e[4] = s, e[5] = l) : l = e[5];
  let c;
  return e[6] !== i || e[7] !== l ? (c = MDc(kq_, {
    "aria-label": o,
    onRemove: i,
    children: l
  }), e[6] = i, e[7] = l, e[8] = c) : c = e[8], c;
}
var OUT = L({
  "plan-pill.react.js"() {
    "use strict";

    E(), Lt(), bre(), wq_();
  }
});
import { c as FUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as BUT } from "./react-runtime/react/esm-index-production.js";
import { jsx as DDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UUT({
  autoOpen: t,
  eventKey: e,
  isPlanSurfaceOpen: n,
  planTrayState: i
}) {
  const {
    onDismiss: r,
    pendingPlan: s
  } = i;
  return {
    available: s !== null,
    content: ({
      active: o
    }) => DDc(jUT, {
      isPlanSurfaceOpen: n,
      isTopActionableTray: o,
      planTrayState: i
    }),
    eventKey: e,
    id: "plan",
    shortcuts: !0,
    presentation: {
      anchor: ({
        expanded: o,
        toggle: a
      }) => DDc(LUT, {
        expanded: o,
        onRemove: r,
        onToggle: a,
        title: s?.title ?? D("glass.agentPanel.planPill.label", "Plan")
      }),
      autoOpen: t,
      type: "anchored"
    }
  };
}
function jUT(t) {
  const e = FUT(26),
    {
      isPlanSurfaceOpen: n,
      isTopActionableTray: i,
      planTrayState: r
    } = t,
    s = n === void 0 ? !1 : n,
    o = i === void 0 ? !1 : i,
    {
      pendingPlan: a,
      buildStatus: l,
      isStreaming: c,
      onViewPlan: u,
      onBuild: d,
      onBuildParallel: h,
      showCloudBuild: p,
      showSeparateCloudBuildButton: f,
      showParallelBuild: g,
      parallelBuildUsesMultitask: _
    } = r,
    [b, y] = BUT(!1),
    S = c || l === "active",
    k = !s,
    w = Op(Hev),
    T = Op(Wev);
  let I;
  e[0] !== S || e[1] !== o || e[2] !== d ? (I = () => {
    !o || S || d("agent");
  }, e[0] = S, e[1] = o, e[2] = d, e[3] = I) : I = e[3], du("trayPrimaryActionRequested", I);
  let P;
  e[4] !== k || e[5] !== o || e[6] !== u ? (P = () => {
    !o || !k || u();
  }, e[4] = k, e[5] = o, e[6] = u, e[7] = P) : P = e[7], du("traySecondaryActionRequested", P);
  let N;
  e[8] !== o ? (N = () => {
    o && y($UT);
  }, e[8] = o, e[9] = N) : N = e[9], du("trayCtaMenuRequested", N);
  const U = a?.overview,
    j = k ? u : void 0;
  let $;
  e[10] !== a?.title ? ($ = a?.title ?? D("glass.agentPanel.planPill.label", "Plan"), e[10] = a?.title, e[11] = $) : $ = e[11];
  const H = k ? T : void 0;
  let W;
  return e[12] !== w || e[13] !== b || e[14] !== S || e[15] !== d || e[16] !== h || e[17] !== _ || e[18] !== p || e[19] !== g || e[20] !== f || e[21] !== U || e[22] !== j || e[23] !== $ || e[24] !== H ? (W = DDc(MUT, {
    buildKbs: w,
    buildLabel: "Build",
    ctaMenuOpen: b,
    description: U,
    isBuilding: S,
    label: "Review Plan",
    onBuild: d,
    onBuildParallel: h,
    onCtaMenuOpenChange: y,
    onViewPlan: j,
    parallelBuildUsesMultitask: _,
    showCloudBuild: p,
    showParallelBuild: g,
    showSeparateCloudBuildButton: f,
    title: $,
    viewPlanKbs: H
  }), e[12] = w, e[13] = b, e[14] = S, e[15] = d, e[16] = h, e[17] = _, e[18] = p, e[19] = g, e[20] = f, e[21] = U, e[22] = j, e[23] = $, e[24] = H, e[25] = W) : W = e[25], W;
}
function $UT(t) {
  return !t;
}
var HUT = L({
  "plan-tray.react.js"() {
    "use strict";

    E(), Lt(), DUT(), Bm(), k1(), Uk(), OUT();
  }
});
import { c as WUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GUT(t) {
  const e = WUT(12),
    {
      agentReference: n,
      autoOpenPlanTab: i,
      editorPanelWorkspace: r,
      isPlanSurfaceOpen: s,
      onBuildStarted: o,
      scopeKey: a
    } = t,
    c = zl(n?.composerDataHandle, qUT) === "plan";
  let u;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== c || e[4] !== o ? (u = {
    agentReference: n,
    autoOpenPlanTab: i,
    editorPanelWorkspace: r,
    isPlanMode: c,
    onBuildStarted: o
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = c, e[4] = o, e[5] = u) : u = e[5];
  const d = EUT(u),
    h = d.pendingPlan,
    p = uUT({
      hasPendingPlan: h !== null,
      isPlanMode: c,
      isStreaming: d.isStreaming
    }),
    f = p ? ["ready"] : [];
  let g;
  e[6] !== h ? (g = h === null ? [] : [h.planId], e[6] = h, e[7] = g) : g = e[7];
  let _;
  e[8] !== a || e[9] !== f || e[10] !== g ? (_ = {
    edgeIds: f,
    prefix: "plan",
    scopeKey: a,
    stableIds: g
  }, e[8] = a, e[9] = f, e[10] = g, e[11] = _) : _ = e[11];
  const b = tE(_);
  return UUT({
    autoOpen: p,
    eventKey: b,
    isPlanSurfaceOpen: s,
    planTrayState: d
  });
}
function qUT(t) {
  return t?.data.unifiedMode ?? "agent";
}
var zUT = L({
  "use-plan-followup-surface.react.js"() {
    "use strict";

    E(), RUT(), zf(), Nq_(), tQ(), HUT();
  }
});
function VUT(t) {
  if (t.requestedAgentId === void 0) return;
  const e = t.getAgentHeader(t.requestedAgentId),
    n = e?.subagentParentId?.trim();
  if (!(e === void 0 || !n || e.id === t.activeAgentId)) return {
    agentHeader: e,
    ownerAgentId: n
  };
}
function jq_(t) {
  t.tabPersistenceService.openAgentChangesTab({
    bcId: t.agentHeader.id,
    label: t.agentHeader.name.value,
    ownerAgentId: t.ownerAgentId,
    ...t.presentation
  }) || t.notificationService?.error("Failed to open agent changes");
}
var $q_ = L({
  "agent-changes-tab.js"() {
    "use strict";

    E();
  }
});
function KUT(t) {
  return !t.isActiveSurface || !t.hostOpensProjectPanelTabs || t.agentHeader.source !== "cloud" ? !1 : oH0({
    glassProjectsEnabled: t.glassProjectsEnabled,
    parentHeader: t.projectRootHeader,
    viewedSubagentId: t.agentHeader.id
  }) === t.agentHeader.id;
}
function Hq_(t, e, n) {
  for (const i of t) {
    if (i.kind !== Ot.AgentVnc || i.props.bcId !== e) continue;
    const r = typeof i.props.ownerAgentId == "string" && i.props.ownerAgentId.trim() || void 0;
    if (r === void 0 || r === n) return {
      id: i.id,
      ownerAgentId: r
    };
  }
}
function YUT(t, e, n) {
  return Hq_(t, e, n) !== void 0;
}
var Wq_ = L({
  "cloud-subagent-quick-actions.js"() {
    "use strict";

    E(), l_(), Fb();
  }
});
import { c as XUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Gq_ } from "./react-runtime/react/esm-index-production.js";