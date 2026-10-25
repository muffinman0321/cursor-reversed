function SLT(t, e, n, i) {
  let r = t;
  return {
    transition: s => {
      if (i.current === null) return {
        type: "stale"
      };
      const o = yLT(r, e, n, s);
      return o.type === "accepted" && (r = o.value.record), o;
    }
  };
}
function E$_(t) {
  t.current?.focus({
    preventScroll: !0
  });
}
function kLT({
  activeAgentSessionId: t,
  queueItems: e,
  queueShown: n,
  focusPromptInput: i
}) {
  const r = pLT(() => e.map(T => T.id), [e]),
    s = n ? r : I$_,
    o = s.length,
    [a, l] = mLT(() => S$s(t)),
    c = C$_(a, t, s);
  c !== a && l(c);
  const u = c.focus === "queue" ? c.activeId : void 0,
    d = c.focus === "queue",
    h = dLT(),
    p = SLT(c, t, s, h),
    f = _Dt(T => {
      const I = p.transition(T);
      if (I.type !== "stale") return l(I.value.record), I.value.destination;
    }, [p]),
    g = _Dt(() => f(I => ({
      record: fMc(I),
      destination: {
        type: "prompt"
      }
    })) === void 0 ? !1 : (i(), !0), [i, f]),
    _ = _Dt(T => {
      if (o <= 0) return !1;
      const I = s.indexOf(T);
      return I < 0 || f(P => ({
        record: T$_(P, T, I),
        destination: {
          type: "queue",
          index: I
        }
      })) === void 0 ? !1 : (E$_(h), !0);
    }, [h, f, o, s]),
    b = _Dt(T => {
      switch (T.type) {
        case "queue":
          return E$_(h), !0;
        case "prompt":
          return i(), !0;
        case "none":
          return !1;
        default:
          {
            const I = T;
            return !1;
          }
      }
    }, [i, h]),
    y = _Dt(() => {
      const T = f(I => {
        const A = fLT(s);
        return {
          record: gMc(I, A, s),
          destination: A
        };
      });
      return T === void 0 ? !1 : b(T);
    }, [b, f, s]),
    S = _Dt(() => {
      const T = f(I => {
        const A = gLT(s);
        return {
          record: gMc(I, A, s),
          destination: A
        };
      });
      return T === void 0 ? !1 : b(T);
    }, [b, f, s]),
    k = _Dt(T => {
      const I = f(A => {
        const P = A.focus === "queue" ? A.activeId : void 0,
          M = T < 0 ? vLT(s, P) : _LT(s, P);
        return {
          record: gMc(A, M, s),
          destination: M
        };
      });
      return I === void 0 ? !1 : b(I);
    }, [b, f, s]),
    w = _Dt(T => {
      T || f(I => ({
        record: fMc(I),
        destination: {
          type: "none"
        }
      }));
    }, [f]);
  return hLT(() => {
    o > 0 || y$s(h.current) && i();
  }, [i, o]), {
    activeQueueItemId: u,
    enterQueueFromPrompt: y,
    enterQueueFromPromptDown: S,
    exitQueue: g,
    focusQueueItem: _,
    focusRelativeQueueItem: k,
    handleQueueFocusChange: w,
    queueContainerRef: h,
    queueHasFocus: d
  };
}
var I$_,
  wLT = L({
    "use-followup-tray-keyboard-navigation.react.js"() {
      "use strict";

      E(), cWi(), I$_ = [];
    }
  });
import { c as CLT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as TLT } from "./react-runtime/react/esm-index-production.js";
function ELT({
  isTreatment: t,
  stage: e,
  isInSlowPool: n,
  inRequestLimitBubbleActive: i,
  weeklyLimitClearing: r = !1
}) {
  return i ? !1 : XEi(e) ? !r : t && Qil(e) || n;
}
function x$_(t) {
  const e = CLT(10),
    {
      inRequestLimitBubbleActive: n
    } = t,
    i = n === void 0 ? !1 : n,
    r = Qe(v$),
    s = Qe(ts);
  let o, a;
  e[0] !== r ? (o = () => (r.addConsumer(), r.refetch(), () => {
    r.removeConsumer();
  }), a = [r], e[0] = r, e[1] = o, e[2] = a) : (o = e[1], a = e[2]), TLT(o, a);
  const l = zl(r, PLT),
    c = zl(r, RLT),
    u = zl(r, ALT),
    d = zl(r, xLT),
    h = c === Nk.AUTO_SWITCH && u,
    p = c === Nk.AUTO_SWITCH && d !== void 0,
    f = zl(s, ILT);
  let g;
  e[3] !== h || e[4] !== i || e[5] !== p || e[6] !== f || e[7] !== l || e[8] !== c ? (g = saf({
    stage: c,
    isInSlowPool: l,
    isEnterprise: f,
    inRequestLimitBubbleActive: i
  }) && !h && !p, e[3] = h, e[4] = i, e[5] = p, e[6] = f, e[7] = l, e[8] = c, e[9] = g) : g = e[9];
  const b = LKe(Mpe, "group", g),
    y = _l("limit_hit_ui_kill_switch"),
    S = PCe({
      group: b,
      killSwitch: y,
      isEnterprise: f
    }),
    k = tB_();
  return ELT({
    isTreatment: S,
    stage: c,
    isInSlowPool: l,
    inRequestLimitBubbleActive: i,
    weeklyLimitClearing: k
  });
}
function ILT(t) {
  return t.reactiveMembershipType() === Ur.ENTERPRISE;
}
function xLT(t) {
  return t.autoSwitchNoticeComposerId();
}
function ALT(t) {
  return t.isCurrentAutoSwitchStatusDismissed() === !0;
}
function RLT(t) {
  return t.status()?.stage;
}
function PLT(t) {
  return t.status()?.isInSlowPool === !0;
}
var A$_ = L({
  "use-glass-usage-limit-policy-tray-visible.react.js"() {
    "use strict";

    E(), Mu(), Hm(), Ebe(), pG(), Rs(), y7(), pu(), Yn(), zf(), nB_();
  }
});
import { c as MLT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as DLT, useState as R$_ } from "./react-runtime/react/esm-index-production.js";
function NLT(t) {
  const e = t?.data.conversationState?.goalState;
  if (e === void 0) return;
  const n = e.status === yel;
  if (!(!VTi(e) && !n)) return {
    id: e.goalId,
    objective: e.objective,
    workedMs: e.activeDurationMs === void 0 ? void 0 : vel(e),
    accrualAnchorMs: n || e.lastAccruedAtMs === void 0 ? void 0 : Number(e.lastAccruedAtMs),
    isPaused: n
  };
}
function LLT(t) {
  const e = MLT(28),
    {
      agentReference: n,
      agentWorkspace: i,
      onStartGoalEdit: r
    } = t,
    s = Qe(el),
    o = Np(i, s5);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = new Set(), e[0] = a) : a = e[0];
  const l = DLT(a),
    [c, u] = R$_();
  let d;
  e[1] !== n?.composerDataHandle.composerId ? (d = () => n?.composerDataHandle.composerId, e[1] = n?.composerDataHandle.composerId, e[2] = d) : d = e[2];
  const [h, p] = R$_(d),
    f = zl(n?.composerDataHandle, NLT),
    g = zl(n?.composerDataHandle, ULT),
    _ = n?.header.source === "local",
    b = n?.composerDataHandle.composerId,
    y = _ === !0 && o !== void 0,
    S = yb("agent_goal_continuation", f !== void 0);
  h !== b && (p(b), u(void 0));
  const k = c !== void 0 && c.composerId === b ? c.goal : void 0;
  k !== void 0 && (f === void 0 || f.isPaused === k.isPaused) && u(void 0);
  const w = S && f !== void 0 ? k ?? f : void 0;
  let T;
  e[3] !== y || e[4] !== o || e[5] !== b || e[6] !== s ? (T = (K, G, Y) => {
    b === void 0 || !y || o === void 0 || l.current.has(b) || (l.current.add(b), u(Y === void 0 ? void 0 : {
      composerId: b,
      goal: Y
    }), K(o, b).catch(Q => {
      u(X => X?.composerId === b ? void 0 : X), console.error("[useGoalTray] goal mutation failed:", Q), s.notify({
        severity: ii.Error,
        message: G,
        id: lm.goalUpdateFailed
      });
    }).finally(() => {
      l.current.delete(b);
    }));
  }, e[3] = y, e[4] = o, e[5] = b, e[6] = s, e[7] = T) : T = e[7];
  const I = T;
  let A;
  e[8] !== y || e[9] !== w || e[10] !== r ? (A = () => {
    y && w !== void 0 && r?.(w);
  }, e[8] = y, e[9] = w, e[10] = r, e[11] = A) : A = e[11];
  const P = A;
  let M;
  e[12] !== w || e[13] !== I ? (M = () => {
    const K = Date.now(),
      G = w === void 0 ? void 0 : {
        ...w,
        workedMs: w.workedMs === void 0 ? void 0 : KTi(w.workedMs, w.accrualAnchorMs, K),
        accrualAnchorMs: void 0,
        isPaused: !0
      };
    I(BLT, D("glass.goalTray.pauseFailed", "Failed to pause the goal."), G);
  }, e[12] = w, e[13] = I, e[14] = M) : M = e[14];
  const N = M;
  let O;
  e[15] !== w || e[16] !== I ? (O = () => {
    const K = w === void 0 ? void 0 : {
      ...w,
      accrualAnchorMs: Date.now(),
      isPaused: !1
    };
    I(FLT, D("glass.goalTray.resumeFailed", "Failed to resume the goal."), K);
  }, e[15] = w, e[16] = I, e[17] = O) : O = e[17];
  const U = O;
  let j;
  e[18] !== I ? (j = () => {
    I(OLT, D("glass.goalTray.clearFailed", "Failed to clear the goal."));
  }, e[18] = I, e[19] = j) : j = e[19];
  const $ = j,
    H = w !== void 0 && g !== void 0 && g.targetId === w.id,
    W = w !== void 0 && y;
  let z;
  return e[20] !== w || e[21] !== $ || e[22] !== N || e[23] !== U || e[24] !== P || e[25] !== H || e[26] !== W ? (z = {
    goal: w,
    isEditing: H,
    canMutate: W,
    onStartEdit: P,
    onPause: N,
    onResume: U,
    onClear: $
  }, e[20] = w, e[21] = $, e[22] = N, e[23] = U, e[24] = P, e[25] = H, e[26] = W, e[27] = z) : z = e[27], z;
}
function OLT(t, e) {
  return t.clearGoal(e);
}
function FLT(t, e) {
  return t.resumeGoal(e);
}
function BLT(t, e) {
  return t.pauseGoal(e);
}
function ULT(t) {
  return t ? lAt(t.data) : void 0;
}
var jLT = L({
  "use-goal-tray.react.js"() {
    "use strict";

    E(), TP(), Lt(), C$(), Bie(), xc(), dy(), pu(), Yn(), zf();
  }
});
import { c as $LT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as HLT, useSyncExternalStore as WLT } from "./react-runtime/react/esm-index-production.js";
function GLT(t) {
  const e = $LT(23),
    {
      composerKey: n,
      enabled: i
    } = t,
    r = Qe(Vu),
    s = Qe(Zr),
    o = Qe(eb);
  let a;
  e[0] !== n ? (a = () => e3f(n), e[0] = n, e[1] = a) : a = e[1];
  const l = a,
    c = WLT(JDf, l, l),
    u = qO(r, aLi) ?? !1,
    d = DR(lYt, "title"),
    h = DR(lYt, "downloadCtaLabel"),
    p = DR(lYt, "downloadUrl"),
    f = DR(lYt, "openCtaLabel"),
    g = DR(lYt, "openUrl");
  let _;
  e[2] !== s || e[3] !== o ? (_ = {
    analyticsService: s,
    openerService: o
  }, e[2] = s, e[3] = o, e[4] = _) : _ = e[4];
  const b = _;
  let y;
  e[5] !== h || e[6] !== p || e[7] !== f || e[8] !== g || e[9] !== d ? (y = {
    title: d,
    downloadCtaLabel: h,
    downloadUrl: p,
    openCtaLabel: f,
    openUrl: g
  }, e[5] = h, e[6] = p, e[7] = f, e[8] = g, e[9] = d, e[10] = y) : y = e[10];
  let S;
  e[11] !== n || e[12] !== i || e[13] !== c || e[14] !== u || e[15] !== y ? (S = {
    surface: "glass",
    composerKey: n,
    entry: c,
    enabled: i,
    copy: y,
    isInstalled: u
  }, e[11] = n, e[12] = i, e[13] = c, e[14] = u, e[15] = y, e[16] = S) : S = e[16];
  const k = S;
  let w;
  e[17] !== k || e[18] !== b ? (w = () => {
    n3g(b, k);
  }, e[17] = k, e[18] = b, e[19] = w) : w = e[19], HLT(w);
  let T;
  return e[20] !== k || e[21] !== b ? (T = t3g(b, k), e[20] = k, e[21] = b, e[22] = T) : T = e[22], T;
}
var qLT = L({
  "use-grok-bot-contextual-banner.react.js"() {
    "use strict";

    E(), VJ(), vhs(), i3g(), bhs(), n6l(), Ss(), Bb(), fu(), y7(), Yn();
  }
});
function P$_(t) {
  return t.isLocalAgent && t.isRunActive && t.isSingleRootWorkspace && t.hasCloudRepo && t.interruptionReason !== null && t.isFirstImpression;
}
function zLT(t) {
  return t.isLocalAgent && t.isSingleRootWorkspace && t.hasCloudRepo && t.isFirstImpression;
}
function VLT(t) {
  return P$_(t) && !t.hasLocalOnlyMcpTools && t.hasNeverUsedCloudAgents;
}
function KLT(t) {
  return !Number.isFinite(t) || t <= 0;
}
function YLT(t) {
  return t.onLine === !1;
}
function XLT({
  pending: t,
  agentId: e,
  isLocalAgent: n,
  cloudIsAvailable: i,
  nowMs: r,
  ttlMs: s
}) {
  if (t === null) return {
    kind: "idle"
  };
  if (t.agentId !== e || !n) return {
    kind: "idle"
  };
  const o = s - (r - t.atMs);
  return o <= 0 ? {
    kind: "expire"
  } : i ? {
    kind: "move"
  } : {
    kind: "wait",
    remainingMs: o
  };
}
var vMc,
  M$_,
  D$_,
  N$_ = L({
    "local-agent-interruption.js"() {
      "use strict";

      E(), vMc = "Run without interruptions", M$_ = "Cloud agents keep running even when your Wi-Fi drops or your laptop closes. Move to cloud and keep working there.", D$_ = 180 * 1e3;
    }
  });
import { c as QLT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as L$_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZLT(t) {
  const e = QLT(12),
    {
      isMoving: n,
      onMoveToCloud: i,
      onDismiss: r
    } = t;
  let s;
  e[0] !== r ? (s = {
    onClick: r,
    "aria-label": "Dismiss local agent interruption"
  }, e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== n ? (o = n ? {
    name: "loading",
    modifier: "spin"
  } : "cloud", e[2] = n, e[3] = o) : o = e[3];
  const a = n ? "Moving to Cloud\u2026" : "Move to Cloud";
  let l;
  e[4] !== n || e[5] !== i || e[6] !== o || e[7] !== a ? (l = L$_(Fn, {
    disabled: n,
    onClick: i,
    rounded: !0,
    variant: "primary",
    leadingIcon: o,
    children: a
  }), e[4] = n, e[5] = i, e[6] = o, e[7] = a, e[8] = l) : l = e[8];
  let c;
  return e[9] !== s || e[10] !== l ? (c = L$_(bCn, {
    body: M$_,
    "data-component": "local-agent-interruption-tray",
    dismissAction: s,
    maxHeight: 200,
    submitAction: l,
    title: vMc
  }), e[9] = s, e[10] = l, e[11] = c) : c = e[11], c;
}
function JLT({
  available: t,
  content: e,
  eventKey: n,
  onDismiss: i
}) {
  return {
    actions: {
      cancel: {
        run: i
      }
    },
    announcement: vMc,
    available: t,
    content: e,
    eventKey: n,
    id: "local-agent-interruption",
    presentation: {
      type: "informative"
    }
  };
}
var O$_ = L({
  "local-agent-interruption-tray.react.js"() {
    "use strict";

    E(), Rt(), N$_();
  }
});
import { c as eOT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as tOT, useState as nOT } from "./react-runtime/react/esm-index-production.js";
function iOT(t) {
  const e = eOT(2),
    n = Np(t, J_);
  let i;
  e[0] !== n ? (i = () => n?.getWorkspace().folders.length ?? 0, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  return Lp(n?.onDidChangeWorkspaceFolders, r) === 1;
}
function rOT(t) {
  if (t === void 0) return "";
  const e = t.data.fullConversationHeadersOnly;
  return e[g4], FPf(Jc(e), xds).join(",");
}
function sOT({
  agentReference: t,
  enabled: e
}) {
  const n = Qe(Ql),
    i = Qe(no),
    r = Qe(Lc),
    s = O2(t?.composerDataHandle, rOT),
    o = s.length > 0,
    [a, l] = nOT(void 0);
  return tOT(() => {
    if (!e || !o || !t) return;
    const c = t.composerDataHandle,
      u = UB(c)?.fullConversationHeadersOnly;
    if (u === void 0) return;
    let d = !1;
    return (async () => {
      try {
        const p = await (await n.dashboardClient()).getAvailableMcpServers({}),
          f = new Set((p.servers ?? []).filter(b => b.enabled).map(b => b.name)),
          g = await L20(u, b => oYt(i, c, b));
        let _ = !1;
        for (const b of g) if (!f.has(b)) {
          _ = !0;
          break;
        }
        d || l({
          key: s,
          hasLocalOnly: _
        });
      } catch (h) {
        r.warn("[useConversationHasLocalOnlyMcpTools] Failed to resolve local-only MCP tools", h), d || l({
          key: s,
          hasLocalOnly: !0
        });
      }
    })(), () => {
      d = !0;
    };
  }, [t, n, i, e, o, r, s]), o ? a?.key === s ? a.hasLocalOnly : !0 : !1;
}
var oOT = L({
  "use-cloud-handoff-eligibility.react.js"() {
    "use strict";

    E(), _i(), D1(), Sd(), Hl(), pJ(), ZEt(), Wze(), mPg(), jc(), Cu(), Yn(), w_(), zf();
  }
});
import { c as uWi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Y7e, useEffectEvent as aOT, useRef as y7n, useState as Ain } from "./react-runtime/react/esm-index-production.js";
import { jsx as lOT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cOT(t) {
  const e = uWi(79),
    {
      agentReference: n,
      agentWorkspace: i,
      isAgentGenerating: r,
      cloudAvailability: s,
      hasCloudGithubRemote: o,
      exposedCloudEntrypointTarget: a,
      selectedTarget: l,
      recentProjects: c,
      startExternalMigration: u
    } = t,
    d = Qe(URi),
    h = Qe(Zr),
    p = Qe(BC),
    f = n?.header.id,
    g = n?.composerDataHandle.composerId,
    _ = n?.header.source === "local",
    b = iOT(i);
  let y;
  e[0] !== r || e[1] !== d ? (y = {
    powerMainService: d,
    isGenerating: r
  }, e[0] = r, e[1] = d, e[2] = y) : y = e[2];
  const {
      suspendInterruption: S,
      clearSuspendInterruption: k
    } = dOT(y),
    w = hOT(),
    T = mOT(w, r, f),
    I = S ? "suspend" : T ? "bad_connection" : null,
    A = I === "suspend" ? !0 : r;
  let P;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    key: Uh.LOCAL_AGENT_INTERRUPTION_LAST_SHOWN_AT_MS,
    defaultValue: 0
  }, e[3] = P) : P = e[3];
  const [M, N] = bN(P);
  let O;
  e[4] !== M ? (O = KLT(M), e[4] = M, e[5] = O) : O = e[5];
  const U = O;
  let j;
  e[6] !== I || e[7] !== o || e[8] !== U || e[9] !== _ || e[10] !== A || e[11] !== b ? (j = {
    isLocalAgent: _,
    isRunActive: A,
    isSingleRootWorkspace: b,
    hasCloudRepo: o,
    interruptionReason: I,
    isFirstImpression: U
  }, e[6] = I, e[7] = o, e[8] = U, e[9] = _, e[10] = A, e[11] = b, e[12] = j) : j = e[12];
  const $ = j;
  let H;
  e[13] !== $ ? (H = P$_($), e[13] = $, e[14] = H) : H = e[14];
  let W;
  e[15] !== n || e[16] !== H ? (W = {
    agentReference: n,
    enabled: H
  }, e[15] = n, e[16] = H, e[17] = W) : W = e[17];
  const z = sOT(W);
  let K;
  e[18] !== $ ? (K = zLT($), e[18] = $, e[19] = K) : K = e[19];
  let G;
  e[20] !== p || e[21] !== K ? (G = {
    cloudAgentRepositoryService: p,
    enabled: K
  }, e[20] = p, e[21] = K, e[22] = G) : G = e[22];
  const Y = uOT(G),
    [Q, X] = Ain(null),
    [ee, te] = Ain(!1),
    [ie, re] = Ain(null);
  let se;
  e: {
    if (Q !== null) {
      se = null;
      break e;
    }
    se = VLT({
      ...$,
      hasLocalOnlyMcpTools: z,
      hasNeverUsedCloudAgents: Y
    }) ? I : null;
  }
  const oe = se;
  let le, ce;
  e[23] !== oe || e[24] !== k || e[25] !== N ? (ce = () => {
    oe !== null && (X(oe), N(Date.now()), te(!1), k());
  }, le = [oe, k, N], e[23] = oe, e[24] = k, e[25] = N, e[26] = le, e[27] = ce) : (le = e[26], ce = e[27]), Y7e(ce, le);
  const ae = y7n(f),
    de = y7n(r);
  let ue, pe;
  e[28] !== Q || e[29] !== f || e[30] !== k || e[31] !== r ? (ue = () => {
    const it = !de.current && r;
    if (de.current = r, ae.current !== f) {
      ae.current = f, X(null), te(!1), re(null), k();
      return;
    }
    if (it && Q !== null) {
      X(null), te(!1), re(null), k();
      return;
    }
    !r && Q === "bad_connection" && (X(null), te(!1), re(null));
  }, pe = [f, r, Q, k], e[28] = Q, e[29] = f, e[30] = k, e[31] = r, e[32] = ue, e[33] = pe) : (ue = e[32], pe = e[33]), Y7e(ue, pe);
  const me = Q !== null && !ee && Y,
    fe = y7n(!1);
  let be, ge;
  e[34] !== Q || e[35] !== h || e[36] !== g || e[37] !== me ? (be = () => {
    if (!me || Q === null) {
      fe.current = !1;
      return;
    }
    fe.current || (fe.current = !0, h.trackEvent("composer.local_agent_interruption.shown", {
      composerId: g,
      reason: Q
    }));
  }, ge = [h, g, me, Q], e[34] = Q, e[35] = h, e[36] = g, e[37] = me, e[38] = be, e[39] = ge) : (be = e[38], ge = e[39]), Y7e(be, ge);
  let _e;
  e[40] !== n || e[41] !== s || e[42] !== a || e[43] !== c || e[44] !== l || e[45] !== u ? (_e = {
    agentReference: n,
    cloudAvailability: s,
    exposedCloudEntrypointTarget: a,
    selectedTarget: l,
    recentProjects: c,
    startExternalMigration: u,
    entrypoint: "local_agent_interruption_tray"
  }, e[40] = n, e[41] = s, e[42] = a, e[43] = c, e[44] = l, e[45] = u, e[46] = _e) : _e = e[46];
  const {
    isMoving: Ee,
    moveToCloud: ye
  } = Byc(_e);
  let Te;
  e[47] !== f ? (Te = (it, rt) => {
    switch (it) {
      case "migrated":
        {
          re(null), X(null);
          return;
        }
      case "blocked_github_connect":
        {
          rt ? (re(null), X(null), te(!0)) : re({
            agentId: f,
            atMs: Date.now()
          });
          return;
        }
      case "error":
      case "no_target":
        {
          re(null), X(null), te(!0);
          return;
        }
      case "noop":
        return;
    }
  }, e[47] = f, e[48] = Te) : Te = e[48];
  const Ce = Te;
  let De;
  e[49] !== Q || e[50] !== Ce || e[51] !== ye ? (De = async it => {
    if (Q === null) return;
    const rt = await ye();
    Ce(rt, it);
  }, e[49] = Q, e[50] = Ce, e[51] = ye, e[52] = De) : De = e[52];
  const Re = De;
  let Me;
  e[53] !== Q || e[54] !== h || e[55] !== g || e[56] !== Re ? (Me = () => {
    Q !== null && (h.trackEvent("composer.local_agent_interruption.move_clicked", {
      composerId: g,
      reason: Q
    }), Re(!1));
  }, e[53] = Q, e[54] = h, e[55] = g, e[56] = Re, e[57] = Me) : Me = e[57];
  const Fe = Me;
  let we, $e;
  e[58] !== f || e[59] !== s.status || e[60] !== _ || e[61] !== ie || e[62] !== Re ? (we = () => {
    const it = XLT({
      pending: ie,
      agentId: f,
      isLocalAgent: _,
      cloudIsAvailable: s.status === "available",
      nowMs: Date.now(),
      ttlMs: D$_
    });
    switch (it.kind) {
      case "idle":
        return;
      case "move":
        {
          Re(!0);
          return;
        }
      case "expire":
        {
          re(null), te(!0);
          return;
        }
      case "wait":
        {
          const rt = Ut.setTimeout(() => {
            re(null), te(!0);
          }, it.remainingMs);
          return () => Ut.clearTimeout(rt);
        }
    }
  }, $e = [ie, f, _, s.status, Re], e[58] = f, e[59] = s.status, e[60] = _, e[61] = ie, e[62] = Re, e[63] = we, e[64] = $e) : (we = e[63], $e = e[64]), Y7e(we, $e);
  let Le;
  e[65] !== Q || e[66] !== h || e[67] !== g ? (Le = () => {
    Q !== null && h.trackEvent("composer.local_agent_interruption.dismissed", {
      composerId: g,
      reason: Q
    }), re(null), te(!0);
  }, e[65] = Q, e[66] = h, e[67] = g, e[68] = Le) : Le = e[68];
  const qe = Le;
  let Ue;
  e[69] !== qe || e[70] !== Fe || e[71] !== Ee || e[72] !== me ? (Ue = me ? lOT(ZLT, {
    isMoving: Ee,
    onDismiss: qe,
    onMoveToCloud: Fe
  }) : null, e[69] = qe, e[70] = Fe, e[71] = Ee, e[72] = me, e[73] = Ue) : Ue = e[73];
  const Pe = Ue,
    Oe = me && M > 0 ? String(M) : null;
  let Je;
  return e[74] !== Pe || e[75] !== qe || e[76] !== Oe || e[77] !== me ? (Je = {
    available: me,
    content: Pe,
    eventEdgeId: Oe,
    onDismiss: qe
  }, e[74] = Pe, e[75] = qe, e[76] = Oe, e[77] = me, e[78] = Je) : Je = e[78], Je;
}
function uOT(t) {
  const e = uWi(5),
    {
      cloudAgentRepositoryService: n,
      enabled: i
    } = t,
    [r, s] = Ain("unresolved");
  let o, a;
  return e[0] !== n || e[1] !== i || e[2] !== r ? (o = () => {
    if (!i || r !== "unresolved") return;
    let l = !1;
    return n.hasAccountEverUsedCloudAgents().then(c => {
      l || s(c ? "has_used" : "never_used");
    }).catch(() => {
      l || s("has_used");
    }), () => {
      l = !0;
    };
  }, a = [n, i, r], e[0] = n, e[1] = i, e[2] = r, e[3] = o, e[4] = a) : (o = e[3], a = e[4]), Y7e(o, a), r === "never_used";
}
function dOT(t) {
  const e = uWi(16),
    {
      powerMainService: n,
      isGenerating: i
    } = t,
    [r, s] = Ain(!1);
  let o;
  e[0] !== i ? (o = () => i, e[0] = i, e[1] = o) : o = e[1];
  const a = aOT(o),
    l = y7n(0);
  let c, u;
  e[2] !== i ? (c = () => {
    i ? l.current === 0 && (l.current = Date.now()) : l.current = 0;
  }, u = [i], e[2] = i, e[3] = c, e[4] = u) : (c = e[3], u = e[4]), Y7e(c, u);
  const d = y7n(!1),
    h = y7n(0);
  let p;
  e[5] !== n || e[6] !== a ? (p = () => {
    const k = n.onDidSuspend(() => {
        d.current = a();
      }),
      w = n.onDidResume(() => {
        (async () => {
          const T = await n.getLastSuspendAtMs(),
            I = d.current;
          if (d.current = !1, T <= h.current) return;
          h.current = T, (I || a() && l.current > 0 && l.current <= T) && s(!0);
        })();
      });
    return () => {
      k.dispose(), w.dispose();
    };
  }, e[5] = n, e[6] = a, e[7] = p) : p = e[7];
  let f;
  e[8] !== n ? (f = [n], e[8] = n, e[9] = f) : f = e[9], Y7e(p, f);
  let g, _;
  e[10] !== r ? (g = () => {
    if (!r) return;
    const k = Ut.setTimeout(() => s(!1), F$_);
    return () => Ut.clearTimeout(k);
  }, _ = [r], e[10] = r, e[11] = g, e[12] = _) : (g = e[11], _ = e[12]), Y7e(g, _);
  let b;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (b = () => s(!1), e[13] = b) : b = e[13];
  const y = b;
  let S;
  return e[14] !== r ? (S = {
    suspendInterruption: r,
    clearSuspendInterruption: y
  }, e[14] = r, e[15] = S) : S = e[15], S;
}
function hOT() {
  const t = uWi(2),
    e = pOT,
    [n, i] = Ain(e);
  let r, s;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = () => {
    const o = () => i(e());
    o();
    const l = Ut.navigator.connection;
    return Ut.addEventListener("online", o), Ut.addEventListener("offline", o), l?.addEventListener?.("change", o), () => {
      Ut.removeEventListener("online", o), Ut.removeEventListener("offline", o), l?.removeEventListener?.("change", o);
    };
  }, s = [e], t[0] = r, t[1] = s) : (r = t[0], s = t[1]), Y7e(r, s), n;
}
function pOT() {
  return YLT(Ut.navigator);
}
function mOT(t, e, n) {
  const i = uWi(7),
    [r, s] = Ain(!1);
  let o;
  i[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    s(!1);
  }, i[0] = o) : o = i[0];
  let a;
  i[1] !== n ? (a = [n], i[1] = n, i[2] = a) : a = i[2], Y7e(o, a);
  let l, c;
  return i[3] !== t || i[4] !== e ? (l = () => {
    if (!e) {
      s(!1);
      return;
    }
    if (!t) return;
    const u = Ut.setTimeout(() => s(!0), B$_);
    return () => Ut.clearTimeout(u);
  }, c = [t, e], i[3] = t, i[4] = e, i[5] = l, i[6] = c) : (l = i[5], c = i[6]), Y7e(l, c), r;
}
var F$_,
  B$_,
  fOT = L({
    "use-local-agent-interruption-tray.react.js"() {
      "use strict";

      E(), Ns(), ahs(), Ss(), vT(), O$_(), F_(), N$_(), oOT(), HF(), Uyc(), Yn(), F$_ = 120 * 1e3, B$_ = 5 * 1e3;
    }
  });
import { c as gOT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as vOT } from "./react-runtime/react/esm-index-production.js";
function U$_() {
  const t = gOT(11),
    e = Qe(RV),
    n = Qe(ia),
    i = Qe(ts);
  let r, s;
  t[0] !== e ? (r = () => (e.addConsumer(), e.hasCachedData() ? e.refetch(!1) : e.refetch(!0), () => {
    e.removeConsumer();
  }), s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), vOT(r, s);
  const o = zl(e, bOT),
    a = zl(n, _OT);
  let l;
  t[3] !== i || t[4] !== a.storageMembershipType ? (l = a.storageMembershipType ?? i.membershipType(), t[3] = i, t[4] = a.storageMembershipType, t[5] = l) : l = t[5];
  let c;
  return t[6] !== a.hasAutoSpillover || t[7] !== a.hasTieredSelfServeTeamSpillover || t[8] !== l || t[9] !== o ? (c = {
    ...o,
    hasAutoSpillover: a.hasAutoSpillover,
    hasTieredSelfServeTeamSpillover: a.hasTieredSelfServeTeamSpillover,
    membershipType: l
  }, t[6] = a.hasAutoSpillover, t[7] = a.hasTieredSelfServeTeamSpillover, t[8] = l, t[9] = o, t[10] = c) : c = t[10], c;
}
function _OT(t) {
  return {
    hasAutoSpillover: t.applicationUserPersistentStorage.hasAutoSpillover === !0,
    hasTieredSelfServeTeamSpillover: t.applicationUserPersistentStorage.hasTieredSelfServeTeamSpillover === !0,
    storageMembershipType: t.applicationUserPersistentStorage.membershipType
  };
}
function bOT(t) {
  return {
    planUsage: t.planUsage(),
    spendLimitUsage: t.spendLimitUsage(),
    planName: t.planInfo()?.planName ?? null,
    autoBucketModels: t.autoBucketModels(),
    usageDisplayEnabled: t.usageDisplayEnabled()
  };
}
var j$_ = L({
  "use-monthly-usage.react.js"() {
    "use strict";

    E(), Ja(), xie(), Rs(), Yn(), zf();
  }
});
function $$_() {
  const t = Op(Yev),
    e = Op(Xev);
  return t ?? e;
}
var H$_ = L({
  "use-plugin-tray-primary-shortcut.react.js"() {
    "use strict";

    E(), Bm(), Uk();
  }
});
import { c as yOT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function SOT(t) {
  const e = yOT(3),
    n = Qe(zT);
  let i;
  return e[0] !== n || e[1] !== t ? (i = dL(n, t), e[0] = n, e[1] = t, e[2] = i) : i = e[2], i;
}
var kOT = L({
  "use-private-inference-feature-available.react.js"() {
    "use strict";

    E(), uI(), sU(), Yn();
  }
});
import { c as wOT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as COT, useRef as _Mc } from "./react-runtime/react/esm-index-production.js";
function bMc(t) {
  return Jrg(JAi(t));
}
function W$_(t) {
  const e = wOT(20),
    {
      agentReference: n,
      analyticsService: i,
      availableSkillCount: r,
      pinnedCount: s,
      pinnedSkillsForPills: o
    } = t,
    a = _Mc(null),
    l = _Mc(void 0),
    c = _Mc(0),
    u = n?.composerDataHandle?.composerId ?? "";
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = () => (c.current = c.current + 1, `quick-action-skill-${Date.now()}-${c.current}`), e[0] = d) : d = e[0];
  const h = d;
  let p, f;
  e[1] !== i || e[2] !== r || e[3] !== u || e[4] !== s || e[5] !== o ? (p = () => {
    if (o.length === 0) {
      l.current = void 0;
      return;
    }
    const T = o.map(EOT),
      I = ["pinned_skill", u, ...T].join("|");
    l.current !== I && (l.current = I, i.trackEvent("quick_action_skill.impression", {
      source: "pinned_skill",
      skills: T.map(TOT),
      totalSkills: T.length,
      pinnedCount: s,
      availableSkillCount: r,
      ...(u ? {
        conversationId: u
      } : {})
    }));
  }, f = [i, r, u, s, o], e[1] = i, e[2] = r, e[3] = u, e[4] = s, e[5] = o, e[6] = p, e[7] = f) : (p = e[6], f = e[7]), COT(p, f);
  let g;
  e[8] !== i || e[9] !== u ? (g = T => {
    const I = h(),
      A = bMc(T);
    i.trackEvent("quick_action_skill.clicked", {
      source: "pinned_skill",
      skillId: A,
      interactionId: I,
      ...(u ? {
        conversationId: u
      } : {})
    }), a.current = {
      source: "pinned_skill",
      commandSkillId: T,
      telemetrySkillId: A,
      interactionId: I
    };
  }, e[8] = i, e[9] = u, e[10] = g) : g = e[10];
  const _ = g;
  let b;
  e[11] !== i || e[12] !== u ? (b = T => {
    const I = a.current;
    I && (a.current = null, T.commands.some(A => A.type === "skill" && A.id === I.commandSkillId) && i.trackEvent("quick_action_skill.submitted", {
      source: I.source,
      skillId: I.telemetrySkillId,
      interactionId: I.interactionId,
      submitEntry: T.submitEntry ?? "keyboard",
      ...(u ? {
        conversationId: u
      } : {})
    }));
  }, e[11] = i, e[12] = u, e[13] = b) : b = e[13];
  const y = b;
  let S;
  e[14] !== i ? (S = T => {
    const {
      skillId: I,
      source: A,
      pinnedCountBefore: P
    } = T;
    i.trackEvent("quick_action_skill.unpinned", {
      source: A,
      skillId: bMc(I),
      pinnedCountBefore: P
    });
  }, e[14] = i, e[15] = S) : S = e[15];
  const k = S;
  let w;
  return e[16] !== _ || e[17] !== y || e[18] !== k ? (w = {
    trackPinnedSkillClick: _,
    trackSubmission: y,
    trackUnpin: k
  }, e[16] = _, e[17] = y, e[18] = k, e[19] = w) : w = e[19], w;
}
function TOT(t, e) {
  return {
    skillId: bMc(t),
    positionIndex: e
  };
}
function EOT(t) {
  return t.id;
}
var G$_ = L({
  "use-quick-action-skill-analytics.react.js"() {
    "use strict";

    E(), esg(), $us();
  }
});
import { c as IOT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as xOT } from "./react-runtime/react/esm-index-production.js";
function AOT(t, e) {
  const n = IOT(4);
  let i, r;
  n[0] !== t || n[1] !== e ? (i = () => {
    const s = t.setForegroundCloudAgentIdProvider(() => e);
    return () => s.dispose();
  }, r = [t, e], n[0] = t, n[1] = e, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), xOT(i, r);
}
var ROT = L({
  "use-report-foreground-cloud-agent-id.react.js"() {
    "use strict";

    E();
  }
});
import { c as POT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function q$_() {
  return yMc;
}
function MOT({
  reference: t,
  select: e
}) {
  return e(t);
}
function DOT(t, e) {
  const n = POT(11),
    i = jh(no),
    r = jh(Pr);
  let s;
  if (n[0] !== t || n[1] !== i || n[2] !== r) {
    e: {
      if (!t || i === void 0 || r === void 0) {
        s = q$_;
        break e;
      }
      let c;
      try {
        let u;
        n[4] !== t ? (u = t9(t, hk), n[4] = t, n[5] = u) : u = n[5];
        let d;
        n[6] !== t ? (d = t9(t, TX), n[6] = t, n[7] = d) : d = n[7], c = {
          composerDataService: i,
          composerModesService: u,
          experimentService: r,
          toolCallHumanReviewService: d
        };
      } catch {
        s = q$_;
        break e;
      }
      s = u => {
        if (!u) return yMc;
        const d = V1v(c, u.composerDataHandle);
        return {
          pending: d.pendingActive,
          allowlist: d.allowlistActive
        };
      };
    }
    n[0] = t, n[1] = i, n[2] = r, n[3] = s;
  } else s = n[3];
  const o = s;
  let a;
  return n[8] !== e || n[9] !== o ? (a = {
    reference: e,
    select: o
  }, n[8] = e, n[9] = o, n[10] = a) : a = n[10], zl(a, MOT);
}
var yMc,
  NOT = L({
    "use-shell-tool-pending.react.js"() {
      "use strict";

      E(), Hl(), ME(), K1v(), Pie(), bs(), Yn(), zf(), yMc = {
        pending: !1,
        allowlist: !1
      };
    }
  });
function k$s(t) {
  return t.kind === "cloud" ? t.bcId : t.conversationId;
}
var SMc = L({
  "event-subscriptions-scope.js"() {
    "use strict";

    E();
  }
});
function LOT(t, e) {
  const n = e?.suffixText?.trim(),
    i = n ? `/${t.name} ${n}` : `/${t.name}`,
    r = {
      id: t.id,
      name: t.name,
      ...(t.displayName !== void 0 ? {
        displayName: t.displayName
      } : {}),
      content: t.content ?? "",
      type: t.type,
      ...(t.badgeAppearance !== void 0 ? {
        badgeAppearance: t.badgeAppearance
      } : {})
    },
    s = {
      id: t.id,
      name: t.name,
      content: t.content ?? "",
      type: t.type,
      position: 0
    };
  return {
    text: i,
    richText: JSON.stringify({
      type: "doc",
      content: [{
        type: "paragraph",
        content: [{
          type: Ghe,
          attrs: r
        }, ...(n ? [{
          type: "text",
          text: ` ${n}`
        }] : [])]
      }]
    }),
    commands: [s],
    mentions: [],
    hasText: !!n,
    hasCommands: !0,
    hasMentions: !1,
    submitEntry: "click"
  };
}
var OOT = L({
  "prompt-input-submit-data.js"() {
    "use strict";

    E(), Rt();
  }
});
function FOT({
  skillsItems: t,
  skillId: e,
  resolveSkillCommandContent: n
}) {
  const i = t?.find(r => r.id === e);
  if (i) return {
    id: e,
    name: i.commandName ?? i.label,
    displayName: i.commandName && i.commandName !== i.label ? i.label : void 0,
    description: i.description,
    content: n?.(e) ?? i.content ?? "",
    type: "skill",
    ...(i.sourceUri ? {
      sourceUri: i.sourceUri
    } : {}),
    badgeAppearance: i.badgeAppearance
  };
}
var BOT,
  z$_,
  UOT,
  jOT = L({
    "skill-dispatch.js"() {
      "use strict";

      E(), Rt(), BOT = String.raw`[\s_./-]+`, z$_ = String.raw`(^|[^a-zA-Z0-9_])\/\S+`, UOT = new RegExp(z$_, "g");
    }
  });
import { c as V$_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Rin, jsxs as K$_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function w$s(t) {
  const e = V$_(2);
  let n;
  return e[0] !== t ? (n = Rin(vB, {
    ...t,
    contentStyle: kMc.previewCardContent
  }), e[0] = t, e[1] = n) : n = e[1], n;
}