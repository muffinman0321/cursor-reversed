function aUC({
  agentReference: t,
  branchMismatchDetected: e,
  branchMismatchTrayState: n,
  isAgentGenerating: i,
  moveToCloudController: r,
  suppressCheckoutPill: s = !1,
  suppressQuickActions: o = !1
}) {
  const a = rUC(!1),
    l = nUC(async () => {
      const f = t?.branchActions,
        g = f?.directCheckout;
      if (!(a.current || r.isMoving || f === void 0 || g === void 0)) {
        a.current = !0;
        try {
          const _ = await g({
            moveToCloud: r.offer
          });
          switch (_.status) {
            case "checkedOut":
              e.dismiss();
              return;
            case "movedToCloud":
              await r.moveToCloud();
              return;
            case "busy":
            case "failed":
            case "handledFailure":
              return;
            default:
              return _;
          }
        } finally {
          a.current = !1;
        }
      }
    }, [t, e, r]),
    c = n.checkoutInProgressOperation,
    u = c !== null,
    {
      available: d,
      checkoutPillVisible: h
    } = i8C({
      hasMismatch: e.hasMismatch,
      isAgentGenerating: i,
      isCheckoutInProgress: u,
      isTrayVisible: n.visible,
      suppressCheckoutPill: s || !BJv(t),
      suppressQuickActions: o
    }),
    p = h ? C7e(oUC, {
      agentBranch: e.agentBranch || n.agentBranch,
      checkoutInProgressOperation: c,
      onCheckout: l
    }) : null;
  return {
    branchMismatchQuickActionsAvailable: d,
    content: p,
    visible: h
  };
}
function lUC(t) {
  const e = n9s(20),
    {
      agentReference: n,
      branchMismatchQuickActionsAvailable: i,
      cloudAvailability: r,
      exposedCloudEntrypointTarget: s,
      hasCloudEntrypointGithubRemote: o,
      recentProjects: a,
      selectedTarget: l,
      shouldExposeBranchMismatchContinueInCloudEntrypoint: c,
      startExternalMigration: u
    } = t;
  let d;
  e[0] !== n || e[1] !== r || e[2] !== s || e[3] !== a || e[4] !== l || e[5] !== u ? (d = {
    agentReference: n,
    cloudAvailability: r,
    exposedCloudEntrypointTarget: s,
    selectedTarget: l,
    recentProjects: a,
    startExternalMigration: u,
    entrypoint: "move_to_cloud_pill"
  }, e[0] = n, e[1] = r, e[2] = s, e[3] = a, e[4] = l, e[5] = u, e[6] = d) : d = e[6];
  const {
      isMoving: h,
      moveToCloud: p
    } = Byc(d),
    f = n !== void 0 && n.header.subagentParentId === void 0 && i && c && o && s !== void 0;
  let g;
  e[7] !== n || e[8] !== s || e[9] !== h || e[10] !== p ? (g = async () => {
    !n || !s || h || (await p());
  }, e[7] = n, e[8] = s, e[9] = h, e[10] = p, e[11] = g) : g = e[11];
  const _ = g;
  let b;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (b = D("glass.agentPanel.branchMismatch.continueInCloud", "Continue in Cloud"), e[12] = b) : b = e[12];
  const y = b;
  let S;
  e[13] !== _ || e[14] !== h || e[15] !== f ? (S = f ? C7e(qF, {
    className: "agent-panel-continue-in-cloud-pill",
    loading: h,
    loadingProgressLabel: y,
    onClick: _,
    children: y
  }) : null, e[13] = _, e[14] = h, e[15] = f, e[16] = S) : S = e[16];
  const k = S;
  let w;
  return e[17] !== k || e[18] !== f ? (w = {
    content: k,
    visible: f
  }, e[17] = k, e[18] = f, e[19] = w) : w = e[19], w;
}
function lf_(t, e) {
  return t.moveToCloud.kind === "eligible" && t.moveToCloud.offered && (e === void 0 || e.kind === "eligible" && e.offered);
}
function cf_(t, e) {
  return if_({
    ...t,
    moveToCloudOffered: lf_(t, e)
  });
}
function uf_({
  announcement: t,
  available: e,
  content: n,
  eventKey: i
}) {
  return {
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "branch-mismatch",
    shortcuts: !0,
    presentation: {
      closeBehavior: {
        type: "locked"
      },
      keepMountedWhileDisplaced: !0,
      type: "blocking"
    }
  };
}
function df_(t) {
  const e = n9s(70),
    {
      state: n,
      liveMoveToCloudOffer: i,
      switchIsPrimary: r,
      showFullBranchNamesInDescription: s,
      isTopActionableTray: o,
      placement: a,
      agentWorkspace: l
    } = t,
    c = o === void 0 ? !1 : o,
    u = a === void 0 ? "header" : a,
    d = Qe(ia),
    h = Qe(Mw),
    p = WM(h, cUC),
    f = Np(l, dh),
    g = Np(l, lht),
    _ = n.phase === "conflict" && !!f && !p;
  let b;
  e[0] !== h || e[1] !== f ? (b = () => {
    if (!f) return;
    const De = h.getSnapshot();
    De.editorPanelDisallowed || (De.editorPanelVisible || h.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), f.activateDiffTab({
      filterScope: "uncommitted"
    }));
  }, e[0] = h, e[1] = f, e[2] = b) : b = e[2];
  const y = b;
  let S, k;
  e[3] !== c || e[4] !== g || e[5] !== _ ? (S = () => {
    if (!(!g || !c)) return g.setContext(Jys.key, _), () => {
      g.deleteContext(Jys.key);
    };
  }, k = [g, c, _], e[3] = c, e[4] = g, e[5] = _, e[6] = S, e[7] = k) : (S = e[6], k = e[7]), iUC(S, k);
  let w;
  e[8] !== y || e[9] !== c || e[10] !== _ ? (w = () => {
    !c || !_ || y();
  }, e[8] = y, e[9] = c, e[10] = _, e[11] = w) : w = e[11], du("trayViewChangesRequested", w);
  let I;
  e[12] !== d || e[13] !== n ? (I = () => {
    const De = d.applicationUserPersistentStorage.dialogDontAskAgainPreferences ?? {};
    d.setApplicationUserPersistentStorage("dialogDontAskAgainPreferences", {
      ...De,
      [e0l]: !0
    }), n.onDontAskAgain();
  }, e[12] = d, e[13] = n, e[14] = I) : I = e[14];
  const A = I,
    P = Op(Bev),
    M = Op(Uev),
    N = Op(jev),
    O = Op($ev),
    U = n.phase === "decision" && n.agentBranchExistsLocally ? P : M ?? P;
  let j;
  e[15] !== i || e[16] !== n ? (j = lf_(n, i), e[15] = i, e[16] = n, e[17] = j) : j = e[17];
  const $ = j,
    H = $ ? "cloud" : "commit",
    [W, z] = af_(H),
    K = W === "cloud" && !$ ? "commit" : W,
    [G, Y] = af_(n.phase);
  G !== n.phase && (Y(n.phase), n.phase === "conflict" && z(H));
  let Q;
  e[18] !== n || e[19] !== K ? (Q = () => {
    n.onConflictResolve(K);
  }, e[18] = n, e[19] = K, e[20] = Q) : Q = e[20];
  const X = Q;
  let ee;
  e[21] !== c || e[22] !== n || e[23] !== X ? (ee = () => {
    c && (n.phase === "conflict" ? X() : n.agentBranchExistsLocally ? n.onCheckout() : n.onUseCurrentBranch());
  }, e[21] = c, e[22] = n, e[23] = X, e[24] = ee) : ee = e[24], du("trayPrimaryActionRequested", ee);
  let ie;
  e[25] !== c || e[26] !== $ || e[27] !== n ? (ie = () => {
    !c || n.phase !== "decision" || !n.agentBranchExistsLocally || ($ ? n.onMoveToCloud() : n.onUseCurrentBranch());
  }, e[25] = c, e[26] = $, e[27] = n, e[28] = ie) : ie = e[28], du("traySecondaryActionRequested", ie);
  let se;
  e[29] !== $ || e[30] !== n ? (se = () => {
    n.phase === "conflict" ? n.onConflictResolve("abort") : n.phase === "decision" && ($ && n.agentBranchExistsLocally ? n.onUseCurrentBranch() : n.onDismiss());
  }, e[29] = $, e[30] = n, e[31] = se) : se = e[31];
  const oe = se;
  let le;
  e[32] !== oe || e[33] !== c ? (le = () => {
    c && oe();
  }, e[32] = oe, e[33] = c, e[34] = le) : le = e[34], du("trayCancelRequested", le);
  let ae;
  e[35] !== n ? (ae = () => n.onCheckout(), e[35] = n, e[36] = ae) : ae = e[36];
  const de = ae;
  let ue;
  e[37] !== n ? (ue = () => n.onUseCurrentBranch(), e[37] = n, e[38] = ue) : ue = e[38];
  const pe = ue;
  let me;
  e[39] !== n ? (me = () => n.onMoveToCloud(), e[39] = n, e[40] = me) : me = e[40];
  const fe = me;
  let be;
  e[41] !== n ? (be = () => n.onConflictResolve("abort"), e[41] = n, e[42] = be) : be = e[42];
  const ge = be,
    _e = n.showDontAskAgain ? A : void 0,
    Ee = $ ? fe : void 0,
    ye = _ ? y : void 0,
    Te = u === "footer" ? "top" : "bottom";
  let Ce;
  return e[43] !== oe || e[44] !== N || e[45] !== M || e[46] !== de || e[47] !== ge || e[48] !== pe || e[49] !== c || e[50] !== $ || e[51] !== s || e[52] !== n.agentBranch || e[53] !== n.agentBranchExistsLocally || e[54] !== n.currentBranch || e[55] !== n.description || e[56] !== n.phase || e[57] !== n.repoLabel || e[58] !== n.title || e[59] !== n.visible || e[60] !== X || e[61] !== r || e[62] !== _e || e[63] !== Ee || e[64] !== ye || e[65] !== Te || e[66] !== U || e[67] !== O || e[68] !== K ? (Ce = C7e(H8C, {
    agentBranch: n.agentBranch,
    agentBranchExistsLocally: n.agentBranchExistsLocally,
    cancelKbs: N,
    checkoutKbs: M,
    conflictChoice: K,
    currentBranch: n.currentBranch,
    description: n.description,
    isTopActionableTray: c,
    onCheckout: de,
    onConflictCancel: ge,
    onConflictChoiceChange: z,
    onConflictSubmit: X,
    onCancel: oe,
    onDontAskAgain: _e,
    onMoveToCloud: Ee,
    onUseCurrentBranch: pe,
    onViewUncommittedChanges: ye,
    phase: n.phase,
    placement: Te,
    repoLabel: n.repoLabel,
    showCloudConflictOption: $,
    showFullBranchNamesInDescription: s,
    switchIsPrimary: r,
    title: n.title,
    useCurrentBranchKbs: U,
    viewChangesKbs: O,
    visible: n.visible
  }), e[43] = oe, e[44] = N, e[45] = M, e[46] = de, e[47] = ge, e[48] = pe, e[49] = c, e[50] = $, e[51] = s, e[52] = n.agentBranch, e[53] = n.agentBranchExistsLocally, e[54] = n.currentBranch, e[55] = n.description, e[56] = n.phase, e[57] = n.repoLabel, e[58] = n.title, e[59] = n.visible, e[60] = X, e[61] = r, e[62] = _e, e[63] = Ee, e[64] = ye, e[65] = Te, e[66] = U, e[67] = O, e[68] = K, e[69] = Ce) : Ce = e[69], Ce;
}
function cUC(t) {
  return t.editorPanelDisallowed;
}
function uUC(t) {
  const e = n9s(14);
  let n, i, r, s;
  e[0] !== t ? ({
    onTrayOverflow: i,
    placement: s,
    state: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? "header" : s;
  let a;
  e[5] !== n || e[6] !== o || e[7] !== r ? (a = C7e(df_, {
    ...n,
    placement: o,
    state: r
  }), e[5] = n, e[6] = o, e[7] = r, e[8] = a) : a = e[8];
  let l;
  return e[9] !== i || e[10] !== o || e[11] !== r.visible || e[12] !== a ? (l = C7e(uk.HeaderTray, {
    onTrayOverflow: i,
    placement: o,
    trigger: null,
    visible: r.visible,
    children: a
  }), e[9] = i, e[10] = o, e[11] = r.visible, e[12] = a, e[13] = l) : l = e[13], l;
}
var Yyc = L({
  "branch-mismatch-tray.react.js"() {
    "use strict";

    E(), Rt(), Lt(), Ja(), pfs(), Av(), Bm(), k1(), Uk(), F0(), Uyc(), Yn(), rnn(), Oie(), a3(), pmc(), Q8C(), bre(), e9n();
  }
});
import { c as Xyc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as dUC } from "./react-runtime/react/esm-index-production.js";
import { jsx as cht } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hUC(t) {
  const e = t?.data.lastTurnRuntime;
  return e === void 0 ? void 0 : {
    runtime: e.runtime,
    reason: e.reason
  };
}
function hf_(t) {
  return zl(t, hUC);
}
function pUC(t) {
  const e = Xyc(2),
    n = $y(t, AV);
  let i;
  e[0] !== n ? (i = () => n?.providerLoop(), e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  return Lp(n?.onDidChangeRegistration, r);
}
function Qyc(t, e) {
  const n = Xyc(5),
    i = _l("cursor_agent_host"),
    r = _l("agent_host_local_loop"),
    s = pUC(t),
    o = e?.runtime;
  let a;
  return n[0] !== r || n[1] !== i || n[2] !== s || n[3] !== o ? (a = hNg({
    developmentTooling: Rl.developmentTooling,
    cursorAgentHostEnabled: i,
    agentHostLocalLoopEnabled: r,
    hostLoop: s,
    lastTurnRuntime: o
  }), n[0] = r, n[1] = i, n[2] = s, n[3] = o, n[4] = a) : a = n[4], a;
}
function pf_(t) {
  return t.privateInference ? "default" : t.showLocalLoop ? "orange" : "default";
}
var Zyc,
  Jyc = L({
    "local-loop-pill.react.js"() {
      "use strict";

      E(), Rt(), Lt(), ym(), k6l(), Iie(), pu(), uFn(), w_(), Yn(), zf(), Zyc = dUC(function (e) {
        const n = Xyc(11),
          {
            chrome: i,
            backendRouteReason: r
          } = e;
        if (cFn() || i === "none") return null;
        if (i === "backend-routed") {
          let l;
          n[0] !== r ? (l = D("glass.agentPanel.localLoopBackendRoutedPillTooltip", "This chat's latest turn ran on the backend loop ({0}), not the local agent loop.", r ?? "unknown reason"), n[0] = r, n[1] = l) : l = n[1];
          let c;
          n[2] !== l ? (c = cht(to, {
            title: l
          }), n[2] = l, n[3] = c) : c = n[3];
          let u;
          n[4] === Symbol.for("react.memo_cache_sentinel") ? (u = cht("span", {
            "data-turn-runtime": "backend-routed",
            className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-9f619 glass-1th6cxs glass-o7x2bt glass-16b7oty glass-c8ce4q glass-j5toj7 glass-16ti9za glass-11hym3f glass-jbqb8w glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-11wthnw glass-spwq11 glass-uxw1ft glass-87ps6o glass-lya59e glass-cti19x glass-pvcztv glass-sxj2vf glass-3hr5w9 glass-z1fsty glass-da3f4l glass-13rk1g9 glass-19aaqeu",
            children: D("glass.agentPanel.localLoopBackendRoutedPill", "Backend")
          }), n[4] = u) : u = n[4];
          let d;
          return n[5] !== c ? (d = cht(Cs, {
            content: c,
            children: u
          }), n[5] = c, n[6] = d) : d = n[6], d;
        }
        if (i === "local-reload-required") {
          let l;
          n[7] === Symbol.for("react.memo_cache_sentinel") ? (l = cht(to, {
            title: D("glass.agentPanel.localLoopReloadPillTooltip", "The local agent loop was enabled after this window started. Turns run on the backend loop until the window reloads.")
          }), n[7] = l) : l = n[7];
          let c;
          return n[8] === Symbol.for("react.memo_cache_sentinel") ? (c = cht(Cs, {
            content: l,
            children: cht("span", {
              "data-turn-runtime": "local-reload-required",
              className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-9f619 glass-1th6cxs glass-o7x2bt glass-16b7oty glass-c8ce4q glass-j5toj7 glass-16ti9za glass-11hym3f glass-jbqb8w glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-11wthnw glass-spwq11 glass-uxw1ft glass-87ps6o glass-lya59e glass-cti19x glass-pvcztv glass-sxj2vf glass-3hr5w9 glass-z1fsty glass-da3f4l glass-13rk1g9 glass-19aaqeu",
              children: D("glass.agentPanel.localLoopReloadPill", "Reload for Local")
            })
          }), n[8] = c) : c = n[8], c;
        }
        let o;
        n[9] === Symbol.for("react.memo_cache_sentinel") ? (o = cht(to, {
          title: D("glass.agentPanel.localLoopPillTooltip", "Turns run on the local agent loop")
        }), n[9] = o) : o = n[9];
        let a;
        return n[10] === Symbol.for("react.memo_cache_sentinel") ? (a = cht(Cs, {
          content: o,
          children: cht("span", {
            "data-turn-runtime": "local",
            className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-9f619 glass-1th6cxs glass-o7x2bt glass-16b7oty glass-c8ce4q glass-j5toj7 glass-16ti9za glass-11hym3f glass-jbqb8w glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-11wthnw glass-spwq11 glass-uxw1ft glass-87ps6o glass-1uaialz glass-128tvsh glass-1lhkms3 glass-1hx69yn glass-11pqmr",
            children: D("glass.agentPanel.localLoopPill", "Local")
          })
        }), n[10] = a) : a = n[10], a;
      });
    }
  });
import { jsx as mf_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ff_(t) {
  t.stopPropagation();
}
function mUC({
  "aria-label": t,
  children: e,
  className: n,
  disabled: i,
  "data-git-pill-chevron": r
}) {
  return mf_(mn.Trigger, {
    children: mf_("button", {
      "aria-label": t,
      className: n,
      "data-git-pill-chevron": r || void 0,
      disabled: i,
      onClick: ff_,
      onMouseDown: ff_,
      type: "button",
      children: e
    })
  });
}
var fUC = L({
  "chevron-only-menu-trigger.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as gf_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as gUC } from "./react-runtime/react/esm-index-production.js";
import { jsxs as i9s, jsx as sMt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vUC(t) {
  const e = gf_(27),
    {
      label: n,
      labelLeading: i,
      expanded: r,
      hasDropdown: s,
      loading: o,
      loadingLabel: a,
      onPrimaryClick: l
    } = t;
  let c;
  e[0] !== o || e[1] !== l ? (c = () => {
    o || l();
  }, e[0] = o, e[1] = l, e[2] = c) : c = e[2];
  const u = c,
    d = o || void 0,
    h = o || void 0;
  let p;
  e[3] !== u ? (p = T => {
    T.target === T.currentTarget && (T.key === "Enter" || T.key === " ") && (T.preventDefault(), u());
  }, e[3] = u, e[4] = p) : p = e[4];
  const f = o ? -1 : 0;
  let g;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    0: {
      className: "glass-3nfvp2 glass-1ypdohk glass-1a2a7pz"
    },
    1: {
      className: "glass-3nfvp2 glass-1a2a7pz glass-1h6gzvc"
    }
  }, e[5] = g) : g = e[5];
  const _ = g[!!o << 0];
  let b;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "glass-emwmzb glass-ny8xz"
  }, e[6] = b) : b = e[6];
  let y;
  e[7] !== n || e[8] !== i ? (y = i === void 0 ? n : i9s("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-17d4w8g",
    children: [i, n]
  }), e[7] = n, e[8] = i, e[9] = y) : y = e[9];
  let S;
  e[10] !== s ? (S = s ? sMt(mUC, {
    "aria-label": "Change action",
    className: "glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-jbqb8w glass-1iuyybk glass-10meh72 glass-yqdw3p glass-mzs88n glass-g8j3zb glass-6wrskw glass-1kgmq87 glass-1f5jaxz glass-mgb6t1 glass-h9i6ac glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-4b2ntj glass-7gh5u8 glass-1yqz6nd glass-1ypdohk glass-1i4c3av glass-15406qy glass-gdialr glass-wji4o3",
    "data-git-pill-chevron": !0,
    children: sMt($t, {
      name: "chevron-down",
      size: "sm"
    })
  }) : null, e[10] = s, e[11] = S) : S = e[11];
  let k;
  e[12] !== r || e[13] !== o || e[14] !== a || e[15] !== S || e[16] !== y ? (k = i9s(qF, {
    className: b.className,
    disabled: o,
    loading: o,
    loadingLabel: a,
    selected: r,
    children: [y, S]
  }), e[12] = r, e[13] = o, e[14] = a, e[15] = S, e[16] = y, e[17] = k) : k = e[17];
  let w;
  return e[18] !== r || e[19] !== u || e[20] !== k || e[21] !== d || e[22] !== h || e[23] !== p || e[24] !== f || e[25] !== _ ? (w = sMt("div", {
    "aria-busy": d,
    "aria-disabled": h,
    "aria-expanded": r,
    onClick: u,
    onKeyDown: p,
    role: "button",
    tabIndex: f,
    ..._,
    children: k
  }), e[18] = r, e[19] = u, e[20] = k, e[21] = d, e[22] = h, e[23] = p, e[24] = f, e[25] = _, e[26] = w) : w = e[26], w;
}
function e1c(t) {
  const e = gf_(16),
    {
      label: n,
      dropdownItems: i,
      onPrimaryClick: r,
      onDropdownSelect: s,
      dropdownAriaLabel: o,
      loading: a,
      loadingLabel: l,
      labelLeading: c,
      expanded: u
    } = t,
    d = o === void 0 ? "Actions" : o,
    h = a === void 0 ? !1 : a,
    p = !h && i.length > 0;
  let f;
  e[0] !== u || e[1] !== p || e[2] !== n || e[3] !== c || e[4] !== h || e[5] !== l || e[6] !== r ? (f = sMt(vUC, {
    expanded: u,
    hasDropdown: p,
    label: n,
    labelLeading: c,
    loading: h,
    loadingLabel: l,
    onPrimaryClick: r
  }), e[0] = u, e[1] = p, e[2] = n, e[3] = c, e[4] = h, e[5] = l, e[6] = r, e[7] = f) : f = e[7];
  let g;
  e[8] !== d || e[9] !== i || e[10] !== p || e[11] !== s ? (g = p ? sMt(mn.Content, {
    "aria-label": d,
    placement: "top-end",
    width: "max-content",
    children: i.map(b => i9s(gUC, {
      children: [b.separatorBefore === !0 ? sMt(mn.Separator, {}) : null, sMt(mn.Item, {
        label: b.label,
        leading: b.icon,
        onSelect: () => {
          s(b.value);
        },
        children: b.destructive === !0 ? sMt(Jt, {
          color: "red",
          children: b.label
        }) : b.label
      })]
    }, b.value))
  }) : null, e[8] = d, e[9] = i, e[10] = p, e[11] = s, e[12] = g) : g = e[12];
  let _;
  return e[13] !== f || e[14] !== g ? (_ = i9s(mn, {
    closeOnSelect: !0,
    children: [f, g]
  }), e[13] = f, e[14] = g, e[15] = _) : _ = e[15], _;
}
var vf_ = L({
  "quick-action-pill-with-dropdown.react.js"() {
    "use strict";

    E(), Rt(), fUC(), bre();
  }
});
import { c as _UC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as _f_, jsxs as t1c } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bUC(t) {
  const e = _UC(7),
    {
      agentReference: n,
      onClick: i
    } = t,
    {
      hasReviewDiff: r,
      reviewPillCounts: s
    } = AbC(n);
  let o;
  e[0] !== r || e[1] !== s ? (o = !r || !s ? "Changes" : t1c("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-1jnr06f",
    children: [_f_("span", {
      children: "Changes"
    }), s.added !== void 0 ? t1c("span", {
      className: "glass-fsyd26",
      children: ["+", s.added]
    }) : null, s.removed !== void 0 ? t1c("span", {
      className: "glass-dmszc7",
      children: ["-", s.removed]
    }) : null]
  }), e[0] = r, e[1] = s, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "glass-9f619 glass-l56j7k"
  }, e[3] = l) : l = e[3];
  let c;
  return e[4] !== a || e[5] !== i ? (c = _f_(qF, {
    className: l.className,
    onClick: i,
    children: a
  }), e[4] = a, e[5] = i, e[6] = c) : c = e[6], c;
}
var yUC = L({
  "review-changes-pill.react.js"() {
    "use strict";

    E(), aJv(), bre();
  }
});
import { c as SUC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as bf_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yf_(t) {
  const e = SUC(4),
    {
      host: n
    } = t,
    i = n === void 0 ? "control" : n;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "glass-19zch2s glass-ius3t glass-fjzax6 glass-a4qsjk glass-1esw782 glass-10l6tqk glass-x6tl7t glass-1sn7kk0 glass-1u86gm1 glass-1q8txuh glass-1lliihq glass-kio4u3 glass-b3r6kr glass-1k7wse1 glass-1ffv37p glass-k35gh9 glass-1hc3xsq glass-1d20nd glass-13bagxo glass-19wp0b7 glass-g01cxk glass-47corl glass-56ktuj glass-1imz9uu glass-w42uyg glass-lwhyqc"
    },
    1: {
      className: "glass-19zch2s glass-ius3t glass-fjzax6 glass-a4qsjk glass-1esw782 glass-10l6tqk glass-1lliihq glass-kio4u3 glass-b3r6kr glass-1k7wse1 glass-1ffv37p glass-k35gh9 glass-1hc3xsq glass-1d20nd glass-13bagxo glass-19wp0b7 glass-g01cxk glass-47corl glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-c8ce4q glass-j5toj7 glass-16ti9za glass-11hym3f"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(i === "pill") << 0];
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = bf_("span", {
    className: "glass-1mnhbn3 glass-ius3t glass-fjzax6 glass-a4qsjk glass-1esw782 glass-10l6tqk glass-wa60dl glass-1nrll8i glass-w90zxv glass-1plog1 glass-2n14i8 glass-lis9j4"
  }), e[1] = o) : o = e[1];
  let a;
  return e[2] !== s ? (a = bf_("span", {
    "aria-hidden": !0,
    "data-gradient-sweep": !0,
    ...s,
    children: o
  }), e[2] = s, e[3] = a) : a = e[3], a;
}
var Sf_ = L({
  "gradient-sweep.react.js"() {
    "use strict";

    E();
  }
});
function kf_() {
  const t = _7("annotateEntered") ?? !1,
    e = _7("annotateUseCount") ?? 0;
  return e === 0 ? t ? "few" : "never" : e <= wf_ ? "few" : "many";
}
var wf_,
  Cf_ = L({
    "use-annotate-familiarity.react.js"() {
      "use strict";

      E(), uee(), wf_ = 5;
    }
  });
import { c as kUC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wUC, jsxs as CUC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TUC(t) {
  const e = kUC(5),
    {
      onClick: n
    } = t,
    i = kf_() === "never";
  let r;
  e[0] !== i ? (r = i && wUC(yf_, {
    host: "pill"
  }), e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== r ? (s = CUC(qF, {
    icon: "window-pointer-arrow",
    onClick: n,
    rootStyle: Tf_.root,
    children: ["Annotate", r]
  }), e[2] = n, e[3] = r, e[4] = s) : s = e[4], s;
}
var Tf_,
  EUC = L({
    "try-annotate-pill.react.js"() {
      "use strict";

      E(), Sf_(), Cf_(), bre(), Tf_ = {
        root: {
          kVAEAm: "glass-1n2onr6",
          $$css: !0
        }
      };
    }
  });
import { c as n1c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as IUC } from "./react-runtime/react/esm-index-production.js";
import { jsx as snn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xUC({
  agentReference: t,
  changesTargetWorkerReference: e
}) {
  const n = e ?? t;
  return {
    panelAgentReference: t,
    reviewAgentReference: n,
    reviewFollowsPanelAgent: n === t
  };
}
function AUC({
  reviewFollowsPanelAgent: t,
  panelAgentCreatePrTargetsBaseBranch: e
}) {
  return t && e;
}
function RUC({
  hasReviewDiff: t,
  isReviewSurfaceOpen: e,
  reviewAgentOnBaseBranch: n,
  reviewAgentIsGenerating: i,
  suppressQuickActions: r
}) {
  return bbC({
    hasReviewDiff: t,
    isReviewSurfaceOpen: e,
    isCloudAgentOnBaseBranch: n
  }) && !r && !i;
}
function t9n(t) {
  const e = zu(t?.header.status ?? Ef_);
  return fYv(t) ?? e === "in_progress";
}
function PUC(t, e, n) {
  const i = n1c(28),
    r = $y(e, Lc),
    {
      activeBranchLabels: s
    } = G$(t?.header),
    o = zu(t?.header.location ?? If_),
    a = t?.composerDataHandle,
    l = t?.header.location;
  let c;
  i[0] !== r || i[1] !== a || i[2] !== l || i[3] !== n ? (c = {
    composerDataHandle: a,
    agentLocation: l,
    worktreeManagerService: n,
    logService: r
  }, i[0] = r, i[1] = a, i[2] = l, i[3] = n, i[4] = c) : c = i[4];
  const u = _Jv(c),
    d = QWi(t?.header, u.isMissing),
    h = Qe(tg);
  Gm(t?.header.privateWorkerId);
  let p;
  i[5] !== t || i[6] !== h ? (p = t !== void 0 && lut(t.header, h), i[5] = t, i[6] = h, i[7] = p) : p = i[7];
  const f = p;
  let g;
  i[8] !== t || i[9] !== f ? (g = t ? uH0(t.header, {
    isOnThisComputersWorker: f
  }) : "none", i[8] = t, i[9] = f, i[10] = g) : g = i[10];
  const _ = g;
  let b;
  i[11] !== _ || i[12] !== d ? (b = dH0(_, d), i[11] = _, i[12] = d, i[13] = b) : b = i[13];
  const y = b;
  let S;
  e: {
    const I = o?.type === "worktree" ? o : void 0;
    if (!u.isMissing || !I?.sourceRepoRootPath || s.trim().length === 0) {
      S = void 0;
      break e;
    }
    const A = I.sourceEnvironment ? `local:${I.sourceEnvironment.id}` : void 0;
    if (A) {
      let M;
      if (i[14] !== y || i[15] !== A) {
        let O;
        i[17] !== A ? (O = U => U.id === A, i[17] = A, i[18] = O) : O = i[18], M = y.find(O), i[14] = y, i[15] = A, i[16] = M;
      } else M = i[16];
      const N = M;
      if (N) {
        S = N;
        break e;
      }
    }
    let P;
    if (i[19] !== y || i[20] !== I.sourceRepoRootPath) {
      let M;
      i[22] !== I.sourceRepoRootPath ? (M = N => N.targetType !== "local" || N.environment.type !== "existing" || !Kl(N.environment.environment) ? !1 : N.environment.environment.uri.fsPath === I.sourceRepoRootPath, i[22] = I.sourceRepoRootPath, i[23] = M) : M = i[23], P = y.find(M), i[19] = y, i[20] = I.sourceRepoRootPath, i[21] = P;
    } else P = i[21];
    S = P;
  }
  const k = S,
    w = u.isMissing && k !== void 0;
  let T;
  return i[24] !== k || i[25] !== u || i[26] !== w ? (T = {
    state: u,
    moveToLocalTarget: k,
    suppressQuickActions: w
  }, i[24] = k, i[25] = u, i[26] = w, i[27] = T) : T = i[27], T;
}
function MUC(t) {
  const e = n1c(4),
    n = t.header.trackedGitRepos;
  let i;
  e[0] !== n ? (i = a => {
    const l = n.onChange(a);
    return () => l.dispose();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n.value.length ? (s = () => n.value.length, e[2] = n.value.length, e[3] = s) : s = e[3];
  const o = s;
  return IUC(r, o, o);
}