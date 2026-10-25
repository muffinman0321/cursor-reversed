function B$s(t) {
  const e = eDc(4),
    {
      enabled: n,
      resolvedAgentReference: i
    } = t,
    r = i5n(),
    s = Gm(i?.header.initiatedEnvSetup) === !0,
    o = i?.header.id ?? "",
    a = n && r && i?.header.source === "cloud";
  let l;
  return e[0] !== s || e[1] !== o || e[2] !== a ? (l = {
    agentId: o,
    hasDerivedWorkspace: s,
    isDerivationEnabled: a
  }, e[0] = s, e[1] = o, e[2] = a, e[3] = l) : l = e[3], YFT(l);
}
function YFT(t) {
  const e = eDc(9),
    {
      agentId: n,
      hasDerivedWorkspace: i,
      isDerivationEnabled: r
    } = t;
  let s, o;
  e[0] !== n || e[1] !== i || e[2] !== r ? (s = () => {
    r && i && Tzw(n);
  }, o = [n, i, r], e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), oW_(s, o);
  let a;
  return e[5] !== n || e[6] !== i || e[7] !== r ? (a = r && (i || d9v(n)), e[5] = n, e[6] = i, e[7] = r, e[8] = a) : a = e[8], a;
}
function XFT(t) {
  const e = eDc(11),
    {
      agentReference: n,
      onReveal: i
    } = t;
  let r;
  e[0] !== n ? (r = n !== void 0 && Ien(n), e[0] = n, e[1] = r) : r = e[1];
  const s = r,
    o = !s;
  let a;
  e[2] !== n || e[3] !== o ? (a = {
    enabled: o,
    resolvedAgentReference: n
  }, e[2] = n, e[3] = o, e[4] = a) : a = e[4];
  const l = B$s(a),
    c = n?.header.id ?? "";
  let u, d;
  e[5] !== c || e[6] !== l || e[7] !== s || e[8] !== i ? (u = () => {
    c.length !== 0 && rW_({
      agentId: c,
      hasGeneralizedEnvironmentSetupWorkspace: l,
      isDedicatedEnvironmentSetupAgent: s,
      onReveal: i
    });
  }, d = [c, l, s, i], e[5] = c, e[6] = l, e[7] = s, e[8] = i, e[9] = u, e[10] = d) : (u = e[9], d = e[10]), oW_(u, d);
}
var U$s = L({
  "use-generalized-environment-setup-workspace.react.js"() {
    "use strict";

    E(), r5n(), kd(), x2t(), sW_();
  }
});
function QFT(t) {
  const e = t.isDedicatedEnvironmentSetupAgent || t.hasGeneralizedEnvironmentSetupWorkspace;
  return {
    blocked: e,
    inProgress: t.isDedicatedEnvironmentSetupAgent,
    saveReady: e
  };
}
var ZFT = L({
  "environment-setup-tray-enablement.js"() {
    "use strict";

    E();
  }
});
import { c as JFT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as e4T } from "./react-runtime/react/esm-index-production.js";
function t4T(t) {
  const e = JFT(59),
    {
      agentReference: n,
      agentWorkspace: i,
      onEnvironmentSetupOpen: r,
      onEnvironmentSetupExternalActionOpen: s,
      onEnvironmentSetupSave: o,
      onEnvironmentSetupTargetOpen: a
    } = t,
    l = Qe(Pr),
    c = Qe(ts),
    u = Qe(el),
    d = Qe(ia);
  let h;
  e[0] !== c ? (h = c.getTeamId(), e[0] = c, e[1] = h) : h = e[1];
  const p = h,
    f = p !== void 0;
  let g;
  e[2] !== d ? (g = Ee => {
    const ye = d.onChangeEffectManuallyDisposed({
      deps: [() => d.applicationUserPersistentStorage.isEnterprise],
      onChange: () => {
        Ee();
      }
    });
    return () => ye.dispose();
  }, e[2] = d, e[3] = g) : g = e[3];
  let _, b;
  e[4] !== d.applicationUserPersistentStorage.isEnterprise ? (_ = () => d.applicationUserPersistentStorage.isEnterprise ?? !1, b = () => d.applicationUserPersistentStorage.isEnterprise ?? !1, e[4] = d.applicationUserPersistentStorage.isEnterprise, e[5] = _, e[6] = b) : (_ = e[5], b = e[6]);
  const y = e4T(g, _, b),
    S = n !== void 0 && Ien(n),
    k = !S;
  let w;
  e[7] !== n || e[8] !== k ? (w = {
    enabled: k,
    resolvedAgentReference: n
  }, e[7] = n, e[8] = k, e[9] = w) : w = e[9];
  const T = B$s(w),
    I = QFT({
      isDedicatedEnvironmentSetupAgent: S,
      hasGeneralizedEnvironmentSetupWorkspace: T
    });
  let A;
  e[10] !== f || e[11] !== p ? (A = {
    enabled: f,
    teamId: p
  }, e[10] = f, e[11] = p, e[12] = A) : A = e[12];
  const P = R2_(A),
    M = (P.data?.lockEgressProtectionMode ?? y) && P.data?.egressProtectionMode !== void 0;
  let N;
  e[13] !== l ? (N = l.getDynamicConfigParam("debug_mode_ui_instructions_config", "proceed_instructions", {
    disableExposureLog: !1
  }) ?? "Issue reproduced, please proceed", e[13] = l, e[14] = N) : N = e[14];
  const O = N;
  let U;
  e[15] !== l ? (U = l.getDynamicConfigParam("debug_mode_ui_instructions_config", "mark_fixed_instructions", {
    disableExposureLog: !1
  }) ?? "The issue has been fixed. Please clean up the instrumentation.", e[15] = l, e[16] = U) : U = e[16];
  const j = U;
  let $;
  e[17] !== n ? ($ = (Ee, ye) => {
    n && n.submitMessage(Ee, {
      messageId: ye
    });
  }, e[17] = n, e[18] = $) : $ = e[18];
  const H = $;
  let W;
  e[19] !== n || e[20] !== H ? (W = {
    agentReference: n,
    onSubmit: H
  }, e[19] = n, e[20] = H, e[21] = W) : W = e[21];
  const z = BFT(W);
  let K;
  e[22] !== n || e[23] !== a ? (K = Ee => {
    if (a !== void 0) {
      a(Ee);
      return;
    }
    n !== void 0 && TsT({
      agentId: n.header.id,
      target: Ee
    });
  }, e[22] = n, e[23] = a, e[24] = K) : K = e[24];
  const G = K;
  let Y;
  e[25] !== u ? (Y = Ee => u.error(Ee), e[25] = u, e[26] = Y) : Y = e[26];
  const Q = r ?? s4T;
  let X;
  e[27] !== n || e[28] !== I.blocked || e[29] !== G || e[30] !== M || e[31] !== s || e[32] !== Y || e[33] !== Q ? (X = {
    agentReference: n,
    enabled: I.blocked,
    isEgressLockedByAdmin: M,
    onOpenExternalAction: s,
    onOpenTarget: G,
    onSubmitError: Y,
    onViewEnvironment: Q
  }, e[27] = n, e[28] = I.blocked, e[29] = G, e[30] = M, e[31] = s, e[32] = Y, e[33] = Q, e[34] = X) : X = e[34];
  const ee = GFT(X),
    te = r ?? r4T;
  let ie;
  e[35] !== n || e[36] !== I.inProgress || e[37] !== te ? (ie = {
    agentReference: n,
    enabled: I.inProgress,
    onViewEnvironment: te
  }, e[35] = n, e[36] = I.inProgress, e[37] = te, e[38] = ie) : ie = e[38];
  const re = qFT(ie),
    se = re.visible && !ee.visible;
  let oe;
  e[39] !== re || e[40] !== se ? (oe = {
    ...re,
    visible: se
  }, e[39] = re, e[40] = se, e[41] = oe) : oe = e[41];
  const le = oe,
    ce = r ?? i4T,
    ae = o ?? n4T;
  let de;
  e[42] !== n || e[43] !== I.saveReady || e[44] !== ce || e[45] !== ae || e[46] !== p ? (de = {
    agentReference: n,
    enabled: I.saveReady,
    onReview: ce,
    onSave: ae,
    teamId: p
  }, e[42] = n, e[43] = I.saveReady, e[44] = ce, e[45] = ae, e[46] = p, e[47] = de) : de = e[47];
  const ue = zFT(de),
    pe = ue.visible && i !== void 0;
  let me;
  e[48] !== ue || e[49] !== pe ? (me = {
    ...ue,
    visible: pe
  }, e[48] = ue, e[49] = pe, e[50] = me) : me = e[50];
  const fe = me,
    be = z.visible ? n?.composerDataHandle?.composerId : void 0,
    ge = NFT(be, i);
  let _e;
  return e[51] !== ge || e[52] !== j || e[53] !== O || e[54] !== z || e[55] !== le || e[56] !== fe || e[57] !== ee ? (_e = {
    debugLogsState: ge,
    debugMarkFixedMessage: j,
    debugProceedMessage: O,
    debugReproTrayState: z,
    environmentSetupBlockedTrayState: ee,
    environmentSetupInProgressTrayState: le,
    environmentSetupSaveReadyTrayState: fe
  }, e[51] = ge, e[52] = j, e[53] = O, e[54] = z, e[55] = le, e[56] = fe, e[57] = ee, e[58] = _e) : _e = e[58], _e;
}
function n4T() {}
function i4T() {}
function r4T() {}
function s4T() {}
var o4T = L({
  "feature-trays.react.js"() {
    "use strict";

    E(), Ja(), Rs(), bs(), LFT(), jFT(), VFT(), P2_(), Yn(), xc(), x2t(), i8s(), U$s(), ZFT();
  }
});
import { c as j$s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as a4T, useSyncExternalStore as tDc } from "./react-runtime/react/esm-index-production.js";
function l4T(t) {
  const e = j$s(6),
    {
      agentReference: n,
      layoutService: i,
      tabPersistenceService: r
    } = t;
  let s;
  e[0] !== i || e[1] !== r ? (s = () => r?.activateEnvironmentSetupTab({
    reviveDismissed: !1
  }) ?? !1 ? (i.setEditorPanelVisibility({
    source: "local-user-intent",
    visible: !0
  }), !0) : !1, e[0] = i, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== n || e[4] !== o ? (a = {
    agentReference: n,
    onReveal: o
  }, e[3] = n, e[4] = o, e[5] = a) : a = e[5], XFT(a);
}
function c4T(t) {
  const e = j$s(2);
  let n;
  return e[0] !== t ? (n = () => {
    t !== void 0 && lFT(t.header.id);
  }, e[0] = t, e[1] = n) : n = e[1], n;
}
function u4T(t) {
  const e = j$s(22),
    {
      agentReference: n,
      isActiveSurface: i,
      selectedAgentId: r
    } = t,
    s = ATc(),
    o = PTc(s.state.eligibleSetupRuns);
  let a;
  e[0] !== r ? (a = () => r !== void 0 && WMc(r), e[0] = r, e[1] = a) : a = e[1];
  const l = tDc(w7n, a, p4T);
  let c;
  e[2] !== r ? (c = () => r !== void 0 && oFT(r), e[2] = r, e[3] = c) : c = e[3];
  const u = tDc(w7n, c, h4T);
  let d;
  e[4] !== r ? (d = () => r !== void 0 && OH_(r), e[4] = r, e[5] = d) : d = e[5];
  const h = tDc(w7n, d, d4T);
  let p;
  e[6] !== u || e[7] !== l ? (p = aFT({
    saveModalOpen: u,
    saveStarted: l
  }), e[6] = u, e[7] = l, e[8] = p) : p = e[8];
  const f = p;
  let g;
  e[9] !== r || e[10] !== s.state.isPromoActive || e[11] !== o || e[12] !== h || e[13] !== l ? (g = g2_({
    eligibleNowRuns: o,
    isPromoActive: s.state.isPromoActive,
    isSidebarDismissed: !0,
    isTrayDismissed: h,
    selectedAgentId: r,
    wasSaveStartedForSelectedRun: l
  }), e[9] = r, e[10] = s.state.isPromoActive, e[11] = o, e[12] = h, e[13] = l, e[14] = g) : g = e[14];
  const _ = g,
    b = i && _.showTray,
    y = c4T(n);
  let S;
  return e[15] !== y || e[16] !== f || e[17] !== s || e[18] !== _ || e[19] !== b || e[20] !== l ? (S = {
    handleEnvironmentSetupPromoDismiss: y,
    offerEnvironmentSetupPromoCancel: f,
    setupPromo: s,
    setupPromoPlacement: _,
    showEnvironmentSetupPromoTray: b,
    wasSaveStartedForSelectedRun: l
  }, e[15] = y, e[16] = f, e[17] = s, e[18] = _, e[19] = b, e[20] = l, e[21] = S) : S = e[21], S;
}
function d4T() {
  return !1;
}
function h4T() {
  return !1;
}
function p4T() {
  return !1;
}
function m4T(t) {
  const e = j$s(22),
    {
      agentReference: n,
      layoutService: i,
      selectedAgentId: r,
      tabPersistenceService: s
    } = t,
    [o, a] = a4T(null),
    l = o !== null && o.agentId === r ? o.target : null,
    c = l !== null && n !== void 0;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    a(null);
  }, e[0] = u) : u = e[0];
  const d = u;
  let h;
  e[1] !== n || e[2] !== i || e[3] !== s ? (h = () => {
    n && (a(null), i.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), s?.activateEnvironmentSetupTab());
  }, e[1] = n, e[2] = i, e[3] = s, e[4] = h) : h = e[4];
  const p = h;
  let f;
  e[5] !== n || e[6] !== i || e[7] !== s ? (f = {
    agentReference: n,
    layoutService: i,
    tabPersistenceService: s
  }, e[5] = n, e[6] = i, e[7] = s, e[8] = f) : f = e[8], l4T(f);
  let g;
  e[9] !== n ? (g = T => {
    n && a({
      agentId: n.header.id,
      target: T
    });
  }, e[9] = n, e[10] = g) : g = e[10];
  const _ = g;
  let b;
  e[11] !== n ? (b = T => {
    n && a({
      agentId: n.header.id,
      target: {
        type: "external_action",
        item: {
          key: T.key,
          label: T.label,
          primaryLabel: T.primaryLabel
        }
      }
    });
  }, e[11] = n, e[12] = b) : b = e[12];
  const y = b;
  let S;
  e[13] !== n ? (S = () => {
    n && a({
      agentId: n.header.id,
      target: "save"
    });
  }, e[13] = n, e[14] = S) : S = e[14];
  const k = S;
  let w;
  return e[15] !== l || e[16] !== c || e[17] !== p || e[18] !== y || e[19] !== _ || e[20] !== k ? (w = {
    activeEnvironmentSetupPopoutTarget: l,
    environmentSetupPopoutVisible: c,
    handleCloseEnvironmentSetupPopout: d,
    handleOpenEnvironmentSetup: p,
    handleOpenEnvironmentSetupExternalAction: y,
    handleOpenEnvironmentSetupTarget: _,
    handleSaveEnvironmentSetup: k
  }, e[15] = l, e[16] = c, e[17] = p, e[18] = y, e[19] = _, e[20] = k, e[21] = w) : w = e[21], w;
}
var f4T = L({
  "use-followup-environment-setup.react.js"() {
    "use strict";

    E(), GMc(), x$i(), U$s(), oBn();
  }
});
function g4T(t) {
  const e = Yhc.findIndex(n => n.endsWith("*") ? t.startsWith(n.slice(0, -1)) : n === t);
  return e === -1 ? Yhc.length : e;
}
function v4T(t) {
  const e = new Map(t.map(n => [n.id, g4T(n.id)]));
  return t.toSorted((n, i) => (e.get(n.id) ?? 0) - (e.get(i.id) ?? 0));
}
var _4T = L({
  "followup-pill-order.js"() {
    "use strict";

    E(), pFn();
  }
});
import { useContext as b4T, useEffect as aW_ } from "./react-runtime/react/esm-index-production.js";
function lW_(t, e) {
  const n = b4T(TYe),
    i = t === null || n1e(t) ? "" : t.announcement ?? "",
    r = t === null || i === "" ? void 0 : `${t.id}:${i}`,
    s = t !== null && Udt(t);
  aW_(() => ($$s++, () => {
    $$s--, queueMicrotask(() => {
      $$s === 0 && (nDc = void 0);
    });
  }), []), aW_(() => {
    !e || n || r === nDc || (nDc = r, r !== void 0 && (s ? R8(i) : nhe(i)));
  }, [i, s, r, n, e]);
}
var nDc,
  $$s,
  cW_ = L({
    "use-followup-tray-announcement.react.js"() {
      "use strict";

      E(), gD(), Ddt(), hFn(), $$s = 0;
    }
  });
import { c as y4T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffectEvent as S4T, useLayoutEffect as k4T, useRef as uW_ } from "./react-runtime/react/esm-index-production.js";
function w4T(t) {
  const e = y4T(8),
    {
      focusPromptInput: n,
      trayKey: i
    } = t,
    r = uW_(null),
    s = uW_(null);
  let o;
  e[0] !== n ? (o = () => {
    n?.();
  }, e[0] = n, e[1] = o) : o = e[1];
  const a = S4T(o);
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = h => {
    h === null && (s.current = r.current), r.current = h;
  }, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== a || e[4] !== i ? (u = () => {
    if (i !== void 0) return;
    const h = s.current;
    if (s.current = null, h === null || !h.isConnected || h.closest("[inert], [hidden]") === null) return;
    const p = h.ownerDocument,
      f = p.activeElement;
    (f === null || f === p.body || !f.isConnected || h.contains(f)) && a();
  }, e[3] = a, e[4] = i, e[5] = u) : u = e[5];
  let d;
  return e[6] !== i ? (d = [i], e[6] = i, e[7] = d) : d = e[7], k4T(u, d), c;
}
var C4T = L({
  "use-followup-tray-focus-lifecycle.react.js"() {
    "use strict";

    E();
  }
});
import { c as T4T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function E4T(t) {
  const e = T4T(5),
    n = jh(fC),
    i = jh(Mw);
  let r, s;
  e[0] !== t || e[1] !== n || e[2] !== i ? (r = o => {
    !t || n === void 0 || i === void 0 || o.add(n.pushUnclaimedEscapeHandler(() => !i.getSnapshot().editorPanelVisible));
  }, s = [t, n, i], e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (r = e[3], s = e[4]), cx(r, s);
}
var I4T = L({
  "use-take-unclaimed-tray-escape.react.js"() {
    "use strict";

    E(), WA(), Yn(), ax(), Oie();
  }
});
import { c as x4T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as A4T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dW_(t) {
  const e = x4T(8);
  let n, i;
  e[0] !== t ? ({
    rootStyle: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] !== i ? (r = [hW_.root, i], e[3] = i, e[4] = r) : r = e[4];
  let s;
  return e[5] !== n || e[6] !== r ? (s = A4T(eXe, {
    ...n,
    iconOnly: !0,
    rootStyle: r
  }), e[5] = n, e[6] = r, e[7] = s) : s = e[7], s;
}
var hW_,
  pW_ = L({
    "followup-circle-icon-button.react.js"() {
      "use strict";

      E(), tXe(), hW_ = {
        root: {
          kmuXW: "glass-2lah0s",
          kfzvcC: "glass-67bb7w",
          $$css: !0
        }
      };
    }
  }),
  yWi,
  SWi,
  iDc,
  kWi,
  rDc,
  sDc = L({
    "followup-header-motion.js"() {
      "use strict";

      E(), yWi = {
        duration: .15,
        ease: [.19, 1, .22, 1]
      }, SWi = {
        opacity: 0,
        transform: "translate3d(0px, 6px, 0px)"
      }, iDc = {
        opacity: 1,
        transform: "translate3d(0px, 0px, 0px)"
      }, kWi = {
        opacity: 0
      }, rDc = {
        opacity: 1
      };
    }
  });
import { c as R4T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Component as mW_, useLayoutEffect as P4T, useRef as fW_, useState as M4T } from "./react-runtime/react/esm-index-production.js";
import { jsx as oDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gW_(t) {
  return (t.offsetParent?.getBoundingClientRect().top ?? 0) + t.offsetTop;
}
function D4T(t) {
  const e = R4T(40),
    {
      attributes: n,
      children: i,
      className: r,
      displaced: s,
      onConcealed: o,
      onFocusExit: a
    } = t,
    l = LHr(),
    c = SMa() === !0,
    u = !s && l,
    d = fW_(null),
    [h, p] = M4T(u ? "visible" : "concealed");
  u && h !== "visible" ? p("visible") : !u && h === "visible" && p(c ? "concealed" : "exiting");
  let f;
  e[0] !== u ? (f = () => {
    u || p("concealed");
  }, e[0] = u, e[1] = f) : f = e[1];
  const g = f,
    _ = fW_(h === "concealed");
  let b, y;
  e[2] !== o || e[3] !== h ? (b = () => {
    const G = h === "concealed";
    G && !_.current && o?.(), _.current = G;
  }, y = [o, h], e[2] = o, e[3] = h, e[4] = b, e[5] = y) : (b = e[4], y = e[5]), P4T(b, y);
  const S = u ? "visible" : h;
  let k, w, T, I, A, P, M, N;
  if (e[6] !== n || e[7] !== r || e[8] !== h || e[9] !== u || e[10] !== S) {
    const G = {
      phase: S
    };
    w = vW_, N = d, T = !u && h === "exiting", k = iwt.div, I = typeof n == "function" ? n(G) : n, A = u ? iDc : SWi, P = u ? void 0 : !0, M = typeof r == "function" ? r(G) : r, e[6] = n, e[7] = r, e[8] = h, e[9] = u, e[10] = S, e[11] = k, e[12] = w, e[13] = T, e[14] = I, e[15] = A, e[16] = P, e[17] = M, e[18] = N;
  } else k = e[11], w = e[12], T = e[13], I = e[14], A = e[15], P = e[16], M = e[17], N = e[18];
  const O = u ? void 0 : h,
    U = !u && h === "concealed",
    j = u ? void 0 : !0,
    $ = u ? SWi : !1,
    H = !u;
  let W;
  e[19] !== i || e[20] !== a || e[21] !== H ? (W = oDc(_W_, {
    layerRef: d,
    leaving: H,
    onFocusExit: a,
    children: i
  }), e[19] = i, e[20] = a, e[21] = H, e[22] = W) : W = e[22];
  let z;
  e[23] !== k || e[24] !== g || e[25] !== O || e[26] !== U || e[27] !== j || e[28] !== $ || e[29] !== W || e[30] !== I || e[31] !== A || e[32] !== P || e[33] !== M ? (z = oDc(k, {
    ...I,
    animate: A,
    "aria-hidden": P,
    className: M,
    "data-followup-displaced": O,
    exit: SWi,
    hidden: U,
    inert: j,
    initial: $,
    onAnimationComplete: g,
    ref: d,
    transition: yWi,
    children: W
  }), e[23] = k, e[24] = g, e[25] = O, e[26] = U, e[27] = j, e[28] = $, e[29] = W, e[30] = I, e[31] = A, e[32] = P, e[33] = M, e[34] = z) : z = e[34];
  let K;
  return e[35] !== w || e[36] !== T || e[37] !== z || e[38] !== N ? (K = oDc(w, {
    layerRef: N,
    pinned: T,
    children: z
  }), e[35] = w, e[36] = T, e[37] = z, e[38] = N, e[39] = K) : K = e[39], K;
}
var vW_,
  _W_,
  N4T = L({
    "followup-displaced-layer.react.js"() {
      "use strict";

      E(), Awn(), qn(), Y5n(), sDc(), vW_ = class extends mW_ {
        constructor() {
          super(...arguments), this.pinnedTop = null, this.frame = null, this.hold = () => {
            const t = this.props.layerRef.current;
            if (t === null || this.pinnedTop === null) return;
            const e = this.pinnedTop - gW_(t);
            t.style.translate = e === 0 ? "" : `0 ${e}px`;
          }, this.follow = () => {
            const t = this.props.layerRef.current;
            if (t === null || this.pinnedTop === null) return;
            this.hold();
            const e = Qr(t),
              n = e.requestAnimationFrame(this.follow);
            this.frame = {
              cancel: () => e.cancelAnimationFrame(n)
            };
          };
        }
        getSnapshotBeforeUpdate(t) {
          const e = this.props.layerRef.current;
          return t.pinned || !this.props.pinned || e === null ? null : gW_(e);
        }
        componentDidUpdate(t, e, n) {
          n !== null ? (this.pinnedTop = n, this.follow(), queueMicrotask(this.hold)) : t.pinned && !this.props.pinned && this.release();
        }
        componentWillUnmount() {
          this.frame?.cancel();
        }
        release() {
          this.frame?.cancel(), this.frame = null, this.pinnedTop = null;
          const t = this.props.layerRef.current;
          t !== null && (t.style.translate = "");
        }
        render() {
          return this.props.children;
        }
      }, _W_ = class extends mW_ {
        getSnapshotBeforeUpdate(t) {
          const e = this.props.layerRef.current;
          return t.leaving || !this.props.leaving || e === null ? !1 : e.contains(e.ownerDocument.activeElement);
        }
        componentDidUpdate(t, e, n) {
          if (!n) return;
          const i = this.props.layerRef.current,
            r = this.props.onFocusExit;
          if (i === null || r === void 0) return;
          const s = i.ownerDocument.activeElement;
          (s === null || s === i.ownerDocument.body || !s.isConnected || i.contains(s)) && r();
        }
        render() {
          return this.props.children;
        }
      };
    }
  });
function aDc(t, e) {
  for (let n = t?.parentElement; n; n = n.parentElement) {
    const i = n.querySelectorAll("[data-followup-anchored-tray-slot]");
    if (i.length !== 0) {
      for (const r of i) if (!r.hidden && r.dataset.followupDisplaced === void 0) return Fyp(r, e);
      return !1;
    }
  }
  return !1;
}
var bW_ = L({
  "followup-list-tray-entry.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as L4T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as O4T, useRef as yW_, useState as SW_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as T7n, Fragment as F4T, jsxs as B4T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function U4T(t) {
  t.key !== "ArrowDown" && t.key !== "ArrowUp" || t.altKey || t.ctrlKey || t.metaKey || t.shiftKey || !Vc(t.target) || t.target.getAttribute("aria-expanded") !== "true" || aDc(t.target, t.key === "ArrowDown" ? "first" : "last") && t.preventDefault();
}
function kW_(t) {
  const e = L4T(43),
    {
      children: n,
      className: i,
      presenceFade: r,
      trailing: s
    } = t,
    o = r === void 0 ? !1 : r,
    a = yW_(null),
    l = yW_(null),
    [c, u] = SW_(!1),
    [d, h] = SW_(!1);
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    onlyWhenOverflowing: !0,
    skipWhenHorizontalDominates: !0,
    skipZoomKeyModifiers: !0
  }, e[0] = p) : p = e[0], Ozr(a, p);
  const {
    props: f
  } = rjp(a);
  let g, _;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (g = () => {
    const W = a.current;
    if (!W) return;
    const z = l.current,
      K = new ei(),
      G = () => {
        if (!yDe(W)) return;
        u(W.scrollLeft > 1);
        const X = z?.offsetWidth ?? 0;
        h(W.scrollLeft + W.clientWidth < X - 1);
      },
      Y = () => {
        K.value = H1(() => {
          G();
        });
      };
    Y();
    const Q = new ResizeObserver(Y);
    return Q.observe(W), z && Q.observe(z), W.addEventListener("scroll", Y, {
      passive: !0
    }), () => {
      K.dispose(), Q.disconnect(), W.removeEventListener("scroll", Y);
    };
  }, _ = [], e[1] = g, e[2] = _) : (g = e[1], _ = e[2]), O4T(g, _);
  let b, y, S, k, w, T, I, A, P;
  if (e[3] !== i || e[4] !== f || e[5] !== d || e[6] !== c) {
    const W = {
        className: "glass-78zum5 glass-6s0dn4 glass-1nhvcw1 glass-148jkk7 glass-11twubx glass-h8yej3 glass-euugli glass-47corl"
      },
      z = {
        className: "glass-78zum5 glass-ozqiw3 glass-6s0dn4 glass-11twubx glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-13qp9f6 glass-ezivpi glass-1x1rfll glass-67bb7w"
      };
    let K;
    e[16] === Symbol.for("react.memo_cache_sentinel") ? (K = {
      0: {
        className: "glass-1n2onr6 glass-1lliihq glass-xbxatf glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr"
      },
      4: {
        className: "glass-1n2onr6 glass-1lliihq glass-xbxatf glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-164pzg7 glass-3b2oae glass-16fucec glass-ft8ya7"
      },
      2: {
        className: "glass-1n2onr6 glass-1lliihq glass-xbxatf glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-1gecif7 glass-3b2oae glass-16fucec glass-ft8ya7"
      },
      6: {
        className: "glass-1n2onr6 glass-1lliihq glass-xbxatf glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-1gecif7 glass-3b2oae glass-16fucec glass-ft8ya7"
      },
      1: {
        className: "glass-1n2onr6 glass-1lliihq glass-xbxatf glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-14t3wll glass-3b2oae glass-16fucec glass-ft8ya7"
      },
      5: {
        className: "glass-1n2onr6 glass-1lliihq glass-xbxatf glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-14t3wll glass-3b2oae glass-16fucec glass-ft8ya7"
      },
      3: {
        className: "glass-1n2onr6 glass-1lliihq glass-xbxatf glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-14t3wll glass-3b2oae glass-16fucec glass-ft8ya7"
      },
      7: {
        className: "glass-1n2onr6 glass-1lliihq glass-xbxatf glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-14t3wll glass-3b2oae glass-16fucec glass-ft8ya7"
      }
    }, e[16] = K) : K = e[16];
    const G = K[!!(c && d) << 2 | !!(c && !d) << 1 | !!(!c && d) << 0],
      Y = pi(W.className, i);
    let Q;
    e[17] !== W || e[18] !== Y ? (Q = {
      ...W,
      className: Y
    }, e[17] = W, e[18] = Y, e[19] = Q) : Q = e[19], b = Q, y = G, S = !0, k = d || void 0, I = a, A = f, P = "glass-78zum5 glass-6s0dn4 glass-1nhvcw1 glass-11twubx glass-h8yej3 glass-euugli glass-14aock7 glass-10wlt62 glass-1qnesny glass-47corl glass-mujgwx glass-bxrbkg glass-1or25b1", w = z, T = pi("agent-panel-followup-header-pills", z.className), e[3] = i, e[4] = f, e[5] = d, e[6] = c, e[7] = b, e[8] = y, e[9] = S, e[10] = k, e[11] = w, e[12] = T, e[13] = I, e[14] = A, e[15] = P;
  } else b = e[7], y = e[8], S = e[9], k = e[10], w = e[11], T = e[12], I = e[13], A = e[14], P = e[15];
  let M;
  e[20] !== n || e[21] !== w || e[22] !== T ? (M = T7n("div", {
    ...w,
    className: T,
    "data-glide": "start",
    onKeyDown: U4T,
    ref: l,
    children: n
  }), e[20] = n, e[21] = w, e[22] = T, e[23] = M) : M = e[23];
  let N;
  e[24] !== M || e[25] !== I || e[26] !== A || e[27] !== P ? (N = T7n("div", {
    ref: I,
    ...A,
    className: P,
    children: M
  }), e[24] = M, e[25] = I, e[26] = A, e[27] = P, e[28] = N) : N = e[28];
  let O;
  e[29] !== y || e[30] !== S || e[31] !== k || e[32] !== N ? (O = T7n("div", {
    ...y,
    "data-followup-pills-clip": S,
    "data-scroll-fade-end": k,
    children: N
  }), e[29] = y, e[30] = S, e[31] = k, e[32] = N, e[33] = O) : O = e[33];
  let U;
  e[34] !== s ? (U = s ? T7n("div", {
    className: "glass-78zum5 glass-2lah0s glass-67bb7w glass-jl7jj",
    "data-followup-header-trailing": !0,
    children: s
  }) : null, e[34] = s, e[35] = U) : U = e[35];
  let j;
  e[36] !== O || e[37] !== U ? (j = B4T(F4T, {
    children: [O, U]
  }), e[36] = O, e[37] = U, e[38] = j) : j = e[38];
  const $ = j;
  let H;
  return e[39] !== $ || e[40] !== o || e[41] !== b ? (H = o ? T7n(iwt.div, {
    ...b,
    animate: rDc,
    "data-followup-pills-motion-layer": !0,
    exit: kWi,
    initial: kWi,
    transition: yWi,
    children: $
  }) : T7n("div", {
    ...b,
    children: $
  }), e[39] = $, e[40] = o, e[41] = b, e[42] = H) : H = e[42], H;
}
var wW_ = L({
  "followup-header-actions-row.react.js"() {
    "use strict";

    E(), Rt(), CR(), qn(), Ve(), KTe(), Y5n(), sDc(), bW_();
  }
});
import { c as Nin } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as j4T, useContext as CW_, useRef as $4T, useState as TW_, createElement as H4T } from "./react-runtime/react/esm-index-production.js";
import { jsx as UU, jsxs as EW_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function W4T(t) {
  const e = Nin(6),
    {
      content: n
    } = t,
    i = LHr(),
    r = _Xv();
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "glass-h8yej3 glass-svhbaq"
  }, e[0] = s) : s = e[0];
  const o = s,
    a = i ? void 0 : !0,
    l = i ? void 0 : !0;
  let c;
  return e[1] !== n || e[2] !== r || e[3] !== a || e[4] !== l ? (c = UU(iwt.div, {
    ...o,
    animate: iDc,
    "aria-hidden": a,
    className: `agent-panel-followup-header-full-width-tray ${o.className ?? ""}`,
    "data-followup-voice-call-bar": !0,
    exit: SWi,
    inert: l,
    initial: !1,
    ref: r,
    transition: yWi,
    children: n
  }), e[1] = n, e[2] = r, e[3] = a, e[4] = l, e[5] = c) : c = e[5], c;
}
function G4T({
  phase: t
}) {
  return {
    0: {
      className: "glass-175mniq glass-h8yej3 glass-euugli glass-47corl"
    },
    1: {
      className: "glass-175mniq glass-h8yej3 glass-euugli glass-47corl glass-10l6tqk glass-1ey2m1c glass-u96u03 glass-3m8u43"
    }
  }[(t === "exiting") << 0].className;
}
function H$s(t, {
  layerKey: e,
  retained: n,
  shown: i
}) {
  const r = `${t.id}:${t.eventKey}`;
  return {
    bodyKey: r,
    descriptor: t,
    layerKey: e ?? r,
    retained: n,
    shown: i
  };
}
function q4T(t) {
  const e = Nin(22),
    {
      close: n,
      descriptor: i,
      escape: r,
      focusRef: s,
      placement: o,
      shown: a
    } = t,
    l = LHr(),
    c = CW_(mFn),
    u = _Xv(),
    d = o === "floating" || a && l ? u : void 0;
  let h;
  e[0] !== d || e[1] !== s ? (h = [d, s], e[0] = d, e[1] = s, e[2] = h) : h = e[2];
  const p = H6(h),
    f = l ? void 0 : !0,
    g = l ? void 0 : !0;
  let _;
  e[3] !== n || e[4] !== i || e[5] !== l || e[6] !== a || e[7] !== c ? (_ = typeof i.content == "function" ? i.content({
    active: a && l && c,
    close: n
  }) : i.content, e[3] = n, e[4] = i, e[5] = l, e[6] = a, e[7] = c, e[8] = _) : _ = e[8];
  let b;
  e[9] !== i || e[10] !== r || e[11] !== _ ? (b = UU(BXv, {
    run: r,
    tray: i,
    children: _
  }), e[9] = i, e[10] = r, e[11] = _, e[12] = b) : b = e[12];
  let y;
  e[13] !== i.id || e[14] !== p || e[15] !== f || e[16] !== g || e[17] !== b ? (y = UU("div", {
    "aria-hidden": f,
    "data-followup-managed-surface-id": i.id,
    "data-followup-tray-body-content": !0,
    "data-followup-tray-body-slot": !0,
    inert: g,
    ref: p,
    children: b
  }), e[13] = i.id, e[14] = p, e[15] = f, e[16] = g, e[17] = b, e[18] = y) : y = e[18];
  const S = y;
  let k;
  return e[19] !== S || e[20] !== o ? (k = o === "floating" ? UU(gi.MotionBoundary, {
    children: S
  }) : S, e[19] = S, e[20] = o, e[21] = k) : k = e[21], k;
}
function IW_(t) {
  const e = Nin(13),
    {
      activeBodyRef: n,
      entries: i,
      onFocusExit: r,
      placement: s,
      trayController: o
    } = t;
  let a;
  if (e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o) {
    let c;
    e[6] !== n || e[7] !== r || e[8] !== s || e[9] !== o ? (c = u => UU(D4T, {
      attributes: s === "floating" ? RW_ : u.retained ? AW_ : void 0,
      className: s === "floating" ? PW_ : G4T,
      displaced: !u.shown,
      onFocusExit: s === "floating" ? r : void 0,
      children: UU(q4T, {
        close: () => o.close(u.descriptor.id),
        descriptor: u.descriptor,
        escape: u.shown ? o.handleEscape : void 0,
        focusRef: s === "cell" && u.shown ? n : void 0,
        placement: s,
        shown: u.shown
      }, u.bodyKey)
    }, u.layerKey), e[6] = n, e[7] = r, e[8] = s, e[9] = o, e[10] = c) : c = e[10], a = i.map(c), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a;
  } else a = e[5];
  let l;
  return e[11] !== a ? (l = UU(nwt, {
    initial: !1,
    children: a
  }), e[11] = a, e[12] = l) : l = e[12], l;
}
function z4T(t) {
  return t?.visible ? UU(Cs, {
    content: UU(to, {
      title: "Scroll to bottom"
    }),
    children: UU(dW_, {
      "aria-label": "Scroll to bottom",
      icon: "arrow-down",
      onClick: t.onClick
    })
  }) : null;
}
function V4T(t) {
  const e = Nin(5),
    {
      button: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "glass-78zum5"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  e[1] !== n ? (s = n ? H4T(iwt.div, {
    ...r,
    animate: rDc,
    "data-followup-scroll-button-fade": "",
    exit: kWi,
    initial: kWi,
    key: "scroll-to-bottom",
    transition: yWi
  }, n) : null, e[1] = n, e[2] = s) : s = e[2];
  let o;
  return e[3] !== s ? (o = UU(nwt, {
    initial: !1,
    children: s
  }), e[3] = s, e[4] = o) : o = e[4], o;
}
function K4T(t) {
  const e = Nin(3),
    [n, i] = TW_(!1),
    [r, s] = TW_(t);
  r !== t && (s(t), i(!t));
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => i(!1), e[0] = o) : o = e[0];
  const a = o,
    l = t || n;
  let c;
  return e[1] !== l ? (c = {
    inFlow: l,
    onExitComplete: a
  }, e[1] = l, e[2] = c) : c = e[2], c;
}
function Y4T(t) {
  const e = Nin(3),
    {
      children: n,
      surfaceId: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = UU("span", {
    "data-followup-managed-surface-id": i,
    className: "glass-jp7ctv",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}