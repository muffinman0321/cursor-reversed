function DUC(t) {
  const e = n1c(110),
    {
      agentReference: n,
      agentWorkspace: i,
      missingWorktree: r,
      annotateTarget: s,
      followupTargetAgentReference: o,
      rootAgentReference: a,
      editorPanelWorkspace: l,
      isActiveSurface: c,
      isReviewSurfaceOpen: u,
      projectCloudSubagent: d,
      cloudHandoff: h
    } = t,
    {
      reviewAgentReference: p,
      reviewFollowsPanelAgent: f
    } = xUC({
      agentReference: n,
      changesTargetWorkerReference: d?.changesTargetWorkerReference
    }),
    g = $y(i, iu),
    _ = JS(),
    b = _l("expose_branch_mismatch_continue_in_cloud_entrypoint"),
    y = hf_(n?.composerDataHandle),
    S = Qyc(i, y),
    k = cFn(),
    w = t9n(n),
    T = t9n(p),
    I = t9n(o),
    A = t9n(a),
    P = zl(n?.composerDataHandle, OUC),
    M = zl(o.composerDataHandle, LUC),
    {
      suppressQuickActions: N
    } = r,
    O = MbC(p),
    U = AyC(n, M),
    j = d?.isChangesTargetWorker ?? !1,
    $ = d?.openWorkerChanges;
  let H;
  e[0] !== g || e[1] !== O || e[2] !== j || e[3] !== u || e[4] !== _ || e[5] !== $ ? (H = () => {
    if (O) {
      if (j && $ !== void 0) {
        $();
        return;
      }
      g !== void 0 && M8C({
        commandService: g,
        isReviewSurfaceOpen: u,
        layoutService: _
      });
    }
  }, e[0] = g, e[1] = O, e[2] = j, e[3] = u, e[4] = _, e[5] = $, e[6] = H) : H = e[6];
  const W = H,
    z = RUC({
      hasReviewDiff: O,
      isReviewSurfaceOpen: j ? d?.isWorkerChangesSurfaceOpen ?? !1 : u,
      reviewAgentOnBaseBranch: AUC({
        reviewFollowsPanelAgent: f,
        panelAgentCreatePrTargetsBaseBranch: U.createPrTargetsBaseBranch
      }),
      reviewAgentIsGenerating: T,
      suppressQuickActions: N
    }),
    K = (U.action !== null || U.isLoading) && (!w || U.isLoading) && !N;
  let G;
  e[7] !== l || e[8] !== o.header.id || e[9] !== N ? (G = {
    workspace: l,
    agentId: o.header.id,
    suppress: N
  }, e[7] = l, e[8] = o.header.id, e[9] = N, e[10] = G) : G = e[10];
  const Y = IJv(G);
  let Q;
  e[11] !== Y ? (Q = () => {
    Y.kind === "open_design_mode" && Y.onClick();
  }, e[11] = Y, e[12] = Q) : Q = e[12];
  const X = Q,
    te = zl(o.composerDataHandle, NUC) ? s : void 0,
    ie = te !== void 0 && !te.isAnnotating;
  let re;
  e[13] !== Y.kind || e[14] !== Y.label || e[15] !== X || e[16] !== te || e[17] !== ie ? (re = te !== void 0 ? ie ? snn(TUC, {
    onClick: te.open
  }) : null : Y.kind === "open_design_mode" ? snn(qF, {
    onClick: X,
    children: Y.label
  }) : null, e[13] = Y.kind, e[14] = Y.label, e[15] = X, e[16] = te, e[17] = ie, e[18] = re) : re = e[18];
  const se = re,
    oe = y1(o.header),
    le = MUC(o),
    ce = UbC(o),
    ae = n?.header.id;
  let de;
  e[19] !== i || e[20] !== o || e[21] !== ae ? (de = {
    panelAgentId: ae,
    panelAgentWorkspace: i,
    followupTargetAgentReference: o
  }, e[19] = i, e[20] = o, e[21] = ae, e[22] = de) : de = e[22];
  const ue = A8C(de);
  let pe;
  e[23] !== ue.dismiss || e[24] !== h.cloudAvailability || e[25] !== h.exposedCloudEntrypointTarget || e[26] !== h.recentProjects || e[27] !== h.selectedTarget || e[28] !== h.startMoveToCloudMigration || e[29] !== o || e[30] !== c ? (pe = {
    agentReference: o,
    cloudAvailability: h.cloudAvailability,
    exposedCloudEntrypointTarget: h.exposedCloudEntrypointTarget,
    isActiveSurface: c,
    onMigrated: ue.dismiss,
    recentProjects: h.recentProjects,
    selectedTarget: h.selectedTarget,
    startExternalMigration: h.startMoveToCloudMigration
  }, e[23] = ue.dismiss, e[24] = h.cloudAvailability, e[25] = h.exposedCloudEntrypointTarget, e[26] = h.recentProjects, e[27] = h.selectedTarget, e[28] = h.startMoveToCloudMigration, e[29] = o, e[30] = c, e[31] = pe) : pe = e[31];
  const me = g8C(pe),
    fe = I || A,
    be = Gpc({
      agentSource: o.header.source,
      trackedRepoCount: le,
      workspaceIdentifier: o.workspaceIdentifier,
      isSideChat: oe
    }),
    ge = N || oe;
  let _e;
  e[32] !== ue || e[33] !== me || e[34] !== ce || e[35] !== o || e[36] !== ge || e[37] !== fe || e[38] !== be ? (_e = {
    agentReference: o,
    branchMismatchDetected: ue,
    branchMismatchTrayState: ce,
    isAgentGenerating: fe,
    moveToCloudController: me,
    suppressCheckoutPill: be,
    suppressQuickActions: ge
  }, e[32] = ue, e[33] = me, e[34] = ce, e[35] = o, e[36] = ge, e[37] = fe, e[38] = be, e[39] = _e) : _e = e[39];
  const Ee = aUC(_e);
  let ye;
  e[40] !== Ee.branchMismatchQuickActionsAvailable || e[41] !== h.cloudAvailability || e[42] !== h.exposedCloudEntrypointTarget || e[43] !== h.hasCloudEntrypointGithubRemote || e[44] !== h.recentProjects || e[45] !== h.selectedTarget || e[46] !== h.startExternalMigration || e[47] !== b || e[48] !== o ? (ye = {
    agentReference: o,
    branchMismatchQuickActionsAvailable: Ee.branchMismatchQuickActionsAvailable,
    cloudAvailability: h.cloudAvailability,
    exposedCloudEntrypointTarget: h.exposedCloudEntrypointTarget,
    hasCloudEntrypointGithubRemote: h.hasCloudEntrypointGithubRemote,
    recentProjects: h.recentProjects,
    selectedTarget: h.selectedTarget,
    shouldExposeBranchMismatchContinueInCloudEntrypoint: b,
    startExternalMigration: h.startExternalMigration
  }, e[40] = Ee.branchMismatchQuickActionsAvailable, e[41] = h.cloudAvailability, e[42] = h.exposedCloudEntrypointTarget, e[43] = h.hasCloudEntrypointGithubRemote, e[44] = h.recentProjects, e[45] = h.selectedTarget, e[46] = h.startExternalMigration, e[47] = b, e[48] = o, e[49] = ye) : ye = e[49];
  const Te = lUC(ye);
  let Ce;
  e[50] !== W || e[51] !== p || e[52] !== z ? (Ce = z ? snn(bUC, {
    agentReference: p,
    onClick: W
  }) : null, e[50] = W, e[51] = p, e[52] = z, e[53] = Ce) : Ce = e[53];
  let De;
  e[54] !== z || e[55] !== Ce ? (De = {
    id: "review",
    content: Ce,
    visible: z
  }, e[54] = z, e[55] = Ce, e[56] = De) : De = e[56];
  let Re;
  e[57] !== d ? (Re = d === void 0 ? null : snn(qF, {
    onClick: d.openDesktop,
    children: "Desktop"
  }), e[57] = d, e[58] = Re) : Re = e[58];
  const Me = d?.desktopPillVisible ?? !1;
  let Fe;
  e[59] !== Re || e[60] !== Me ? (Fe = {
    id: "open-desktop",
    content: Re,
    visible: Me
  }, e[59] = Re, e[60] = Me, e[61] = Fe) : Fe = e[61];
  let we;
  e[62] !== n ? (we = () => void n?.resume(), e[62] = n, e[63] = we) : we = e[63];
  let $e;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? ($e = D("glass.agentPanel.continueWorking", "Resume"), e[64] = $e) : $e = e[64];
  let Le;
  e[65] !== we ? (Le = snn(qF, {
    onClick: we,
    children: $e
  }), e[65] = we, e[66] = Le) : Le = e[66];
  const qe = P === "aborted" && n?.header.source === "local";
  let Ue;
  e[67] !== Le || e[68] !== qe ? (Ue = {
    id: "continue-working",
    content: Le,
    visible: qe
  }, e[67] = Le, e[68] = qe, e[69] = Ue) : Ue = e[69];
  let Pe;
  e[70] !== U.dropdownActions || e[71] !== U.isLoading || e[72] !== U.label || e[73] !== U.loadingLabel || e[74] !== U.onClick || e[75] !== U.onSelectAction || e[76] !== K ? (Pe = K ? snn(e1c, {
    dropdownAriaLabel: "Git Actions",
    dropdownItems: U.dropdownActions,
    label: U.label ?? "",
    loading: U.isLoading,
    loadingLabel: U.loadingLabel,
    onDropdownSelect: U.onSelectAction,
    onPrimaryClick: U.onClick
  }) : null, e[70] = U.dropdownActions, e[71] = U.isLoading, e[72] = U.label, e[73] = U.loadingLabel, e[74] = U.onClick, e[75] = U.onSelectAction, e[76] = K, e[77] = Pe) : Pe = e[77];
  let Oe;
  e[78] !== K || e[79] !== Pe ? (Oe = {
    id: "git-action",
    content: Pe,
    visible: K
  }, e[78] = K, e[79] = Pe, e[80] = Oe) : Oe = e[80];
  const Je = se !== null;
  let it;
  e[81] !== se || e[82] !== Je ? (it = {
    id: "design-mode",
    content: se,
    visible: Je
  }, e[81] = se, e[82] = Je, e[83] = it) : it = e[83];
  let rt;
  e[84] !== Ee.content || e[85] !== Ee.visible ? (rt = {
    id: "branch-mismatch-pill",
    content: Ee.content,
    visible: Ee.visible
  }, e[84] = Ee.content, e[85] = Ee.visible, e[86] = rt) : rt = e[86];
  let Ke;
  e[87] !== Te.content || e[88] !== Te.visible ? (Ke = {
    id: "branch-mismatch-continue-in-cloud",
    content: Te.content,
    visible: Te.visible
  }, e[87] = Te.content, e[88] = Te.visible, e[89] = Ke) : Ke = e[89];
  const nt = y?.reason;
  let ze;
  e[90] !== S || e[91] !== nt ? (ze = snn(Zyc, {
    chrome: S,
    backendRouteReason: nt
  }), e[90] = S, e[91] = nt, e[92] = ze) : ze = e[92];
  const ct = S !== "none" && !k && n?.header.source === "local";
  let ht;
  e[93] !== ze || e[94] !== ct ? (ht = {
    id: "local-loop-indicator",
    content: ze,
    visible: ct
  }, e[93] = ze, e[94] = ct, e[95] = ht) : ht = e[95];
  let xe;
  e[96] !== De || e[97] !== Fe || e[98] !== Ue || e[99] !== Oe || e[100] !== it || e[101] !== rt || e[102] !== Ke || e[103] !== ht ? (xe = {
    review: De,
    openDesktop: Fe,
    continueWorking: Ue,
    gitAction: Oe,
    designMode: it,
    branchMismatchCheckout: rt,
    branchMismatchContinueInCloud: Ke,
    localLoop: ht
  }, e[96] = De, e[97] = Fe, e[98] = Ue, e[99] = Oe, e[100] = it, e[101] = rt, e[102] = Ke, e[103] = ht, e[104] = xe) : xe = e[104];
  let lt;
  return e[105] !== me || e[106] !== ce || e[107] !== xe || e[108] !== ie ? (lt = {
    pills: xe,
    tryAnnotateShowing: ie,
    branchMismatchTrayState: ce,
    branchMismatchMoveToCloudController: me
  }, e[105] = me, e[106] = ce, e[107] = xe, e[108] = ie, e[109] = lt) : lt = e[109], lt;
}
function NUC(t) {
  return (t?.data.context?.selectedImages?.length ?? 0) > 0;
}
function LUC(t) {
  return t?.data.unifiedMode === "multitask";
}
function OUC(t) {
  return t?.data.status;
}
var Ef_,
  If_,
  xf_ = L({
    "use-followup-agent-pills.react.js"() {
      "use strict";

      E(), Lt(), uZt(), Bh(), ZWi(), aJv(), AYe(), Xpc(), gJv(), bJv(), d8i(), pu(), RyC(), GG(), F0(), uFn(), kd(), Yn(), zf(), Dp(), Cu(), Sd(), kme(), RR(), v8C(), P8C(), ef_(), Bpc(), Yyc(), bre(), Jyc(), vf_(), yUC(), EUC(), Ef_ = {
        value: "done",
        onChange: () => ({
          dispose: () => {}
        })
      }, If_ = {
        value: void 0,
        onChange: () => ({
          dispose: () => {}
        })
      };
    }
  });
function FUC(t, e) {
  if (t.published && t.slug !== "") return {
    kind: "app",
    slug: t.slug,
    apex: t.apex
  };
  if (!t.published && t.pending?.kind === "create" && e !== void 0) return {
    kind: "draft",
    ...e
  };
}
function Af_(t) {
  return t.kind === "app" ? `app:${t.slug}.${t.apex}` : `draft:${t.bcId}/${t.projectDir}`;
}
var Rf_ = L({
  "apps-publish-secrets-model.js"() {
    "use strict";

    E();
  }
});
import { c as BUC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Pf_, useRef as UUC, useState as jUC, useSyncExternalStore as $UC } from "./react-runtime/react/esm-index-production.js";
function HUC(t, e) {
  const n = Af_(t);
  if (t.kind === "draft") {
    const {
      bcId: s,
      projectDir: o
    } = t;
    return Jbk(n, {
      resolve: () => e.resolveDraftApp({
        bcId: s,
        projectDir: o
      }),
      list: a => e.listAppSecrets({
        appId: a
      }),
      set: (a, l) => e.setAppSecrets({
        appId: a,
        secrets: [l]
      }),
      remove: (a, {
        name: l
      }) => e.deleteAppSecrets({
        appId: a,
        names: [l]
      })
    });
  }
  const {
    slug: i,
    apex: r
  } = t;
  return {
    openingKey: n,
    list: () => e.listAppSecrets({
      slug: i,
      apex: r
    }),
    sync: () => e.syncAppSecrets({
      slug: i,
      apex: r
    }),
    apply: () => e.applyAppSecrets({
      slug: i,
      apex: r
    }),
    set: s => e.setAppSecrets({
      slug: i,
      apex: r,
      secrets: [s]
    }),
    remove: s => e.deleteAppSecrets({
      slug: i,
      apex: r,
      names: [s]
    })
  };
}
function WUC(t, e) {
  const n = BUC(23),
    {
      publishing: i
    } = e,
    r = Qe(OJt),
    s = Qe(zX);
  let o;
  n[0] !== r || n[1] !== t ? (o = () => Fyk(HUC(t, r)), n[0] = r, n[1] = t, n[2] = o) : o = n[2];
  const [a] = jUC(o),
    l = $UC(a.subscribe, a.getState),
    c = UUC(i);
  let u, d;
  n[3] !== a || n[4] !== i ? (u = () => {
    !i && c.current && a.publishEnded(), c.current = i;
  }, d = [a, i], n[3] = a, n[4] = i, n[5] = u, n[6] = d) : (u = n[5], d = n[6]), Pf_(u, d);
  let h, p;
  n[7] !== r || n[8] !== a ? (h = () => {
    const y = r.onDidWriteAppSecrets(() => a.publishEnded());
    return () => y.dispose();
  }, p = [r, a], n[7] = r, n[8] = a, n[9] = h, n[10] = p) : (h = n[9], p = n[10]), Pf_(h, p);
  let f;
  n[11] !== s || n[12] !== a ? (f = y => {
    const {
      title: S,
      description: k,
      confirmLabel: w
    } = y9k(y);
    s.confirm({
      title: S,
      description: k,
      primaryLabel: w,
      destructive: !0
    }).then(T => {
      T && a.deleteSecret(y);
    }, GUC);
  }, n[11] = s, n[12] = a, n[13] = f) : f = n[13];
  let g;
  n[14] !== a.apply || n[15] !== a.refresh || n[16] !== a.setSecret || n[17] !== a.sync || n[18] !== f ? (g = {
    setSecret: a.setSecret,
    deleteSecret: f,
    sync: a.sync,
    apply: a.apply,
    refresh: a.refresh
  }, n[14] = a.apply, n[15] = a.refresh, n[16] = a.setSecret, n[17] = a.sync, n[18] = f, n[19] = g) : g = n[19];
  const _ = g;
  let b;
  return n[20] !== _ || n[21] !== l ? (b = {
    state: l,
    actions: _
  }, n[20] = _, n[21] = l, n[22] = b) : b = n[22], b;
}
function GUC() {}
var qUC = L({
  "use-apps-publish-secrets.react.js"() {
    "use strict";

    E(), lp(), zo(), P2s(), Yn(), ree(), Rf_();
  }
});
import { c as Mf_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as i1c } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Df_(t) {
  const e = Mf_(13),
    {
      actions: n,
      view: i,
      open: r,
      onOpenChange: s,
      runScope: o,
      visitHref: a
    } = t;
  let l;
  e[0] !== o || e[1] !== i ? (l = FUC(i, o), e[0] = o, e[1] = i, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== c || e[4] !== i ? (u = c === void 0 ? void 0 : h => {
    const {
      busy: p
    } = h;
    return i1c(zUC, {
      disabled: p,
      publishing: i.status === "publishing",
      scope: c
    }, Af_(c));
  }, e[3] = c, e[4] = i, e[5] = u) : u = e[5];
  let d;
  return e[6] !== n || e[7] !== s || e[8] !== r || e[9] !== u || e[10] !== i || e[11] !== a ? (d = i1c(e9k, {
    actions: n,
    onOpenChange: s,
    open: r,
    renderSection: u,
    view: i,
    visitHref: a
  }), e[6] = n, e[7] = s, e[8] = r, e[9] = u, e[10] = i, e[11] = a, e[12] = d) : d = e[12], d;
}
function zUC(t) {
  const e = Mf_(7),
    {
      scope: n,
      disabled: i,
      publishing: r
    } = t;
  let s;
  e[0] !== r ? (s = {
    publishing: r
  }, e[0] = r, e[1] = s) : s = e[1];
  const {
      state: o,
      actions: a
    } = WUC(n, s),
    l = n.kind === "app";
  let c;
  return e[2] !== a || e[3] !== i || e[4] !== o || e[5] !== l ? (c = i1c(T9k, {
    actions: a,
    disabled: i,
    hosted: l,
    state: o
  }), e[2] = a, e[3] = i, e[4] = o, e[5] = l, e[6] = c) : c = e[6], c;
}
var Nf_ = L({
  "apps-publish-dialog.react.js"() {
    "use strict";

    E(), lp(), Rf_(), qUC();
  }
});
function Lf_(t) {
  const e = VUC(t);
  return e === void 0 ? void 0 : R4k(e);
}
function VUC(t) {
  if (t.kind !== "listed") return;
  const e = new Set(t.unpublishedSlugs ?? []),
    n = Of_(t, e),
    i = t.app !== void 0 && e.has(t.app.slug) ? void 0 : t.app,
    r = Ff_(n),
    s = r ?? n[0],
    o = XUC(r),
    a = o?.kind === "create" ? void 0 : i,
    l = r?.status === "published" ? r : void 0,
    c = l?.publish?.phase === "failed" || o === void 0 && a?.phase === "failed",
    u = n.some(d => d.status === "confirming" || d.windowDecision?.kind === "submitting" && d.windowDecision.action === "publish" || d.status === "published" && d.publishId !== "" && !JFi(d.publish));
  return {
    app: i === void 0 ? void 0 : QUC(i),
    pending: o === void 0 ? void 0 : Bf_(o),
    latest: s === void 0 ? void 0 : Bf_(s),
    publishedUrl: l !== void 0 && JFi(l.publish) && !e.has(l.publish?.currentSlug ?? l.slug) && !t0v(l, t.ownerSlugs) ? UIw(l) : "",
    publishing: u || a?.phase === "building",
    failure: c ? {
      message: l?.publish?.errorMessage ?? ""
    } : void 0,
    dirty: i !== void 0 && i.unpublishedCommitSha !== ""
  };
}
function KUC(t, e) {
  if (t.kind !== "listed") return;
  const n = Of_(t, new Set(t.unpublishedSlugs ?? [])),
    i = Ff_(n);
  return i === void 0 ? void 0 : {
    bcId: e,
    projectDir: wes(i.projectDir)
  };
}
function Of_(t, e) {
  return t.proposals.filter(n => !YUC(n, t.ownerSlugs, e));
}
function YUC(t, e, n) {
  return t.status === "pending" && t.kind !== "create" && (n.has(t.slug) || e?.includes(t.slug) === !1);
}
function Ff_(t) {
  return t.find(e => e.status === "pending" || e.status === "published");
}
function XUC(t) {
  return t?.status === "pending" ? t : void 0;
}
function QUC(t) {
  return {
    slug: t.slug,
    apex: t.apex,
    url: t.url,
    visibility: t.visibility,
    behindAppsGate: t.behindAppsGate,
    teamName: t.teamName,
    autoPublish: t.autoPublish
  };
}
function Bf_(t) {
  return {
    proposalId: t.proposalId,
    kind: t.kind,
    slug: t.slug,
    apex: t.apex,
    visibility: t.visibility,
    targetUrl: t.targetUrl,
    changeSummary: t.changeSummary,
    declaresDatabase: t.declaresDatabase,
    behindAppsGate: t.behindAppsGate,
    teamName: t.teamName,
    ...(t.autoPublish === void 0 ? {} : {
      autoPublish: t.autoPublish
    }),
    ...(t.previewImageArtifactPath === void 0 ? {} : {
      previewImageArtifactPath: t.previewImageArtifactPath
    })
  };
}
function ZUC(t) {
  return {
    text: t,
    simulatedMsgReason: Ou.USER_QUICK_ACTION,
    simulatedMessageMetadata: {
      title: wNo
    }
  };
}
var Uf_ = L({
  "apps-publish-model.js"() {
    "use strict";

    E(), lp(), _a(), zo(), Su(), s0v();
  }
});
import { c as r1c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as JUC, useRef as jf_, useSyncExternalStore as ejC } from "./react-runtime/react/esm-index-production.js";
function $f_(t, e) {
  const n = r1c(8),
    i = Qe(OJt);
  let r;
  n[0] !== t || n[1] !== e ? (r = {
    bcId: t,
    turnActive: e
  }, n[0] = t, n[1] = e, n[2] = r) : r = n[2];
  const s = jf_(r);
  let o, a;
  n[3] !== i || n[4] !== t || n[5] !== e ? (o = () => {
    const l = s.current;
    s.current = {
      bcId: t,
      turnActive: e
    }, t !== void 0 && l.bcId === t && l.turnActive && !e && i.agentTurnEnded(t);
  }, a = [i, t, e], n[3] = i, n[4] = t, n[5] = e, n[6] = o, n[7] = a) : (o = n[6], a = n[7]), JUC(o, a);
}
function Hf_(t, e) {
  const n = r1c(11),
    i = Qe(OJt);
  let r, s;
  n[0] !== i || n[1] !== t || n[2] !== e ? (r = c => {
    t !== void 0 && c.add(i.watchRun(t, {
      startedAtMs: e
    }));
  }, s = [i, t, e], n[0] = i, n[1] = t, n[2] = e, n[3] = r, n[4] = s) : (r = n[3], s = n[4]), cx(r, s);
  let o;
  n[5] !== i || n[6] !== t ? (o = c => {
    const u = i.onDidChangeRun(d => {
      d === t && c();
    });
    return () => u.dispose();
  }, n[5] = i, n[6] = t, n[7] = o) : o = n[7];
  const a = o;
  let l;
  return n[8] !== i || n[9] !== t ? (l = () => t === void 0 ? void 0 : i.getRunState(t), n[8] = i, n[9] = t, n[10] = l) : l = n[10], ejC(a, l);
}
function Wf_(t, e) {
  const n = r1c(9),
    i = Hf_(t, e);
  let r;
  n[0] !== i ? (r = i === void 0 ? void 0 : Lf_(i), n[0] = i, n[1] = r) : r = n[1];
  const s = r;
  let o;
  n[2] !== t || n[3] !== i ? (o = i === void 0 || t === void 0 ? void 0 : KUC(i, t), n[2] = t, n[3] = i, n[4] = o) : o = n[4];
  const a = o,
    l = i?.kind === "loading" || i?.kind === "listed" && i.refreshing === !0;
  let c;
  return n[5] !== s || n[6] !== a || n[7] !== l ? (c = {
    app: s,
    settling: l,
    runScope: a
  }, n[5] = s, n[6] = a, n[7] = l, n[8] = c) : c = n[8], c;
}
function Gf_({
  agentReference: t,
  app: e,
  bcId: n,
  services: {
    openerService: i,
    modelConfigService: r,
    logService: s,
    analyticsService: o,
    notificationService: a
  }
}) {
  const l = Qe(OJt),
    c = Qe(Sb),
    u = Qe(zX),
    d = DR(s1c, "failedPrompt"),
    h = DR(s1c, "publishAgainPrompt"),
    p = jf_(!1),
    f = async ({
      kind: g,
      analyticsState: _
    }) => {
      if (t === void 0) return o1c;
      if (p.current) return {
        kind: "decided"
      };
      p.current = !0, o.trackEvent("glass.apps_publish_pill_clicked", {
        state: _
      });
      const b = ZUC(g === "failed" ? d : h);
      try {
        return await t.submitMessage(b.text, {
          modelConfig: QX(t.composerDataHandle, r),
          simulatedMsgReason: b.simulatedMsgReason,
          simulatedMessageMetadata: b.simulatedMessageMetadata
        }), {
          kind: "decided"
        };
      } catch (y) {
        return s.error("[apps-publish] Failed to ask the agent to publish", y), o1c;
      } finally {
        p.current = !1;
      }
    };
  return {
    confirm: g => n === void 0 || e?.pending === void 0 ? Promise.resolve(r9s) : (o.trackEvent("glass.apps_publish_pill_clicked", {
      state: "review"
    }), l.confirmProposal({
      bcId: n,
      proposalId: e.pending.proposalId,
      edits: g
    })),
    askAgent: g => f({
      kind: g,
      analyticsState: g
    }),
    redeploy: () => f({
      kind: "publish-again",
      analyticsState: "live"
    }),
    updateApp: g => n === void 0 || e === void 0 ? Promise.resolve(r9s) : l.updateApp({
      bcId: n,
      slug: e.slug,
      apex: e.apex,
      edits: g
    }),
    confirmUnpublish: async () => {
      if (e === void 0) return !1;
      try {
        const {
          title: g,
          description: _,
          confirmLabel: b
        } = F4k(e);
        return await u.confirm({
          title: g,
          description: _,
          primaryLabel: b,
          destructive: !0
        });
      } catch (g) {
        return s.error("[apps-publish] Failed to confirm unpublish", g), !1;
      }
    },
    unpublish: () => n === void 0 || e === void 0 ? Promise.resolve(r9s) : l.unpublishApp({
      bcId: n,
      slug: e.slug,
      apex: e.apex
    }),
    visit: () => {
      e !== void 0 && e.url !== "" && (o.trackEvent("glass.apps_publish_pill_clicked", {
        state: "live"
      }), i.open(e.url, {
        openExternal: !0
      }));
    },
    reportRefusal: g => a.error(g),
    copyLink: () => {
      e !== void 0 && e.url !== "" && c.writeText(e.url);
    }
  };
}
var s1c,
  r9s,
  o1c,
  a1c = L({
    "use-apps-publish.react.js"() {
      "use strict";

      E(), WA(), lp(), P2s(), y7(), Yn(), ree(), S1(), wce(), Uf_(), s1c = "glass_apps_publish_followup_config", r9s = {
        kind: "refused",
        message: "Ask the agent to publish this app again."
      }, o1c = {
        kind: "refused",
        message: "Couldn't reach the agent. Try again."
      };
    }
  });
import { c as tjC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as njC } from "./react-runtime/react/esm-index-production.js";
function l1c(t) {
  const e = tjC(8),
    n = _l("glass_apps_publish"),
    i = Nic(),
    r = Qe(Pr),
    s = t?.composerDataHandle.composerId,
    o = s !== void 0 && wc(s) ? s : void 0;
  let a, l;
  e[0] !== o || e[1] !== r || e[2] !== i ? (a = () => {
    o !== void 0 && i && r.checkFeatureGate("glass_apps_publish", {
      disableExposureLog: !1
    });
  }, l = [r, o, i], e[0] = o, e[1] = r, e[2] = i, e[3] = a, e[4] = l) : (a = e[3], l = e[4]), njC(a, l);
  const c = n ? o : void 0,
    u = o !== void 0 && !n && !i;
  let d;
  return e[5] !== c || e[6] !== u ? (d = {
    gatedBcId: c,
    gatePending: u
  }, e[5] = c, e[6] = u, e[7] = d) : d = e[7], d;
}
var c1c = L({
  "use-apps-publish-gate.react.js"() {
    "use strict";

    E(), mp(), bs(), Lic(), pu(), Yn();
  }
});
import { c as ijC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as rjC } from "./react-runtime/react/esm-index-production.js";
import { jsx as KUi, Fragment as sjC, jsxs as ojC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ajC(t) {
  switch (t.status) {
    case "unpublished":
      return "Publish";
    case "live":
      return KUi(CAn, {
        tone: "live",
        children: "Published"
      });
    case "changes":
      return KUi(CAn, {
        tone: "changes",
        children: "Republish"
      });
    case "publishing":
      return "Publishing";
    case "failed":
      return KUi(CAn, {
        tone: "failed",
        children: "Publish failed"
      });
  }
}
function ljC(t) {
  const e = ijC(26),
    {
      agentReference: n,
      editorPanelWorkspace: i
    } = t,
    r = ji(i, eb),
    s = ji(i, Om),
    o = ji(i, Lc),
    a = ji(i, Zr),
    l = ji(i, el);
  let c;
  e[0] !== r || e[1] !== s || e[2] !== o || e[3] !== a || e[4] !== l ? (c = {
    openerService: r,
    modelConfigService: s,
    logService: o,
    analyticsService: a,
    notificationService: l
  }, e[0] = r, e[1] = s, e[2] = o, e[3] = a, e[4] = l, e[5] = c) : c = e[5];
  const u = c,
    {
      gatedBcId: d
    } = l1c(n),
    {
      app: h,
      runScope: p
    } = Wf_(d, n?.header.createdAt);
  $f_(d, t9n(n));
  let f;
  e[6] !== n || e[7] !== h || e[8] !== d || e[9] !== u ? (f = {
    agentReference: n,
    app: h,
    bcId: d,
    services: u
  }, e[6] = n, e[7] = h, e[8] = d, e[9] = u, e[10] = f) : f = e[10];
  const g = Gf_(f),
    [_, b] = rjC(!1);
  if (h === void 0) return null;
  const y = h.status === "publishing",
    S = h.status === "unpublished" ? "rocket" : void 0;
  let k;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (k = () => b(!0), e[11] = k) : k = e[11];
  let w;
  e[12] !== h ? (w = ajC(h), e[12] = h, e[13] = w) : w = e[13];
  let T;
  e[14] !== w || e[15] !== y || e[16] !== S ? (T = KUi(Fn, {
    "data-component": "apps-publish-browser-button",
    disabled: y,
    leadingIcon: S,
    onClick: k,
    variant: "ghost",
    children: w
  }), e[14] = w, e[15] = y, e[16] = S, e[17] = T) : T = e[17];
  let I;
  e[18] !== g || e[19] !== h || e[20] !== _ || e[21] !== p ? (I = KUi(Df_, {
    actions: g,
    onOpenChange: b,
    open: _,
    runScope: p,
    view: h
  }), e[18] = g, e[19] = h, e[20] = _, e[21] = p, e[22] = I) : I = e[22];
  let A;
  return e[23] !== T || e[24] !== I ? (A = ojC(sjC, {
    children: [T, I]
  }), e[23] = T, e[24] = I, e[25] = A) : A = e[25], A;
}
var cjC = L({
  "apps-publish-browser-button.react.js"() {
    "use strict";

    E(), lp(), Rt(), Ss(), qf(), Yn(), Cu(), xc(), Bb(), xf_(), Nf_(), a1c(), c1c();
  }
});
function qf_(t) {
  return t.closest(Vf_) !== null;
}
function ujC(t) {
  return t instanceof Element && t.closest(zf_) !== null && !qf_(t);
}
function djC(t, e) {
  const n = t.closest(Kf_);
  return e !== null && n !== null && n.getAttribute(o9s) !== e;
}
function hjC(t, e) {
  const n = t.ownerDocument.activeElement;
  if (!Vc(n) || !t.contains(n)) return;
  const i = n.getAttribute("role") === "tab" && qf_(n);
  !(i && n.getAttribute("aria-selected") !== "true") && !djC(n, e) || (i ? t.focus() : n.blur());
}
var n9n,
  s9s,
  o9s,
  zf_,
  Vf_,
  Kf_,
  oMt = L({
    "editor-panel-dom.js"() {
      "use strict";

      E(), qn(), n9n = "editor-panel-container", s9s = "editor-panel-tab-bar", o9s = "data-editor-panel-pane-id", zf_ = `.${n9n}`, Vf_ = `.${s9s}`, Kf_ = `[${o9s}]`;
    }
  });
import { c as pjC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Yf_, useState as u1c } from "./react-runtime/react/esm-index-production.js";
import { jsx as a9s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mjC() {
  const t = [1, .5, .25],
    e = t.reduce((r, s) => r + s, 0),
    n = [];
  let i = 0;
  for (const r of t) {
    for (let s = 0; s < 8; s++) {
      const o = s / 8,
        a = r * r * 4 * o * (1 - o);
      n.push(`${a.toFixed(3)} ${((i + o * r) / e * 100).toFixed(1)}%`);
    }
    i += r;
  }
  return `linear(${n.join(", ")}, 0 100%)`;
}
function Xf_(t, e) {
  const n = t ? e.map(i => t.animate(Qf_, {
    ...Zf_,
    delay: i
  })) : [];
  return () => {
    for (const i of n) i.cancel();
  };
}
function fjC(t) {
  const e = pjC(20),
    {
      count: n,
      hops: i,
      remind: r
    } = t,
    s = i === void 0 ? 0 : i,
    o = r === void 0 ? !1 : r,
    a = SMa();
  let l;
  e[0] !== n ? (l = {
    count: n,
    direction: 1
  }, e[0] = n, e[1] = l) : l = e[1];
  const [c, u] = u1c(l);
  c.count !== n && u({
    count: n,
    direction: n > c.count ? 1 : -1
  });
  const [d, h] = u1c(null),
    [p] = u1c(s);
  let f, g;
  e[2] !== s || e[3] !== a || e[4] !== p || e[5] !== d ? (f = () => Xf_(d, s > p && !a ? [d1c] : []), g = [s, a, p, d], e[2] = s, e[3] = a, e[4] = p, e[5] = d, e[6] = f, e[7] = g) : (f = e[6], g = e[7]), Yf_(f, g);
  let _, b;
  e[8] !== a || e[9] !== o || e[10] !== d ? (_ = () => Xf_(d, o && !a ? Jf_ : []), b = [a, o, d], e[8] = a, e[9] = o, e[10] = d, e[11] = _, e[12] = b) : (_ = e[11], b = e[12]), Yf_(_, b);
  const y = d?.ownerDocument.head;
  let S;
  e[13] !== n || e[14] !== c.direction ? (S = a9s(iwt.span, {
    animate: "shown",
    custom: c.direction,
    exit: "exit",
    initial: "enter",
    transition: eg_,
    variants: tg_,
    children: n
  }, n), e[13] = n, e[14] = c.direction, e[15] = S) : S = e[15];
  let k;
  return e[16] !== c.direction || e[17] !== y || e[18] !== S ? (k = a9s("span", {
    "aria-hidden": "true",
    "data-design-annotation-count": "badge",
    ref: h,
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-9f619 glass-15kz4h8 glass-lup9mm glass-fn1xvj glass-1i4c3av glass-tp5tyh",
    children: a9s("span", {
      className: "glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-5yr21d glass-1k6wstc glass-k50ysn glass-ss6m8b glass-o5v014 glass-b3r6kr",
      children: a9s(nwt, {
        custom: c.direction,
        initial: !1,
        mode: "popLayout",
        root: y,
        children: S
      })
    })
  }), e[16] = c.direction, e[17] = y, e[18] = S, e[19] = k) : k = e[19], k;
}
var Qf_,
  Zf_,
  d1c,
  Jf_,
  eg_,
  tg_,
  gjC = L({
    "design-annotation-count-badge.react.js"() {
      "use strict";

      E(), Y5n(), Qf_ = [{
        transform: "translateY(0)"
      }, {
        transform: "translateY(-5px)"
      }], Zf_ = {
        duration: 600,
        easing: mjC()
      }, d1c = 100, Jf_ = [3e4, 6e4, 9e4].map(t => t + d1c), eg_ = {
        duration: .2,
        ease: [.23, 1, .32, 1]
      }, tg_ = {
        enter: t => ({
          y: `${t * 100}%`,
          opacity: 0
        }),
        shown: {
          y: "0%",
          opacity: 1
        },
        exit: t => ({
          y: `${t * -100}%`,
          opacity: 0
        })
      };
    }
  });
import { c as l9s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as vjC } from "./react-runtime/react/esm-index-production.js";
import { jsx as IEe, jsxs as aMt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _jC(t) {
  const e = l9s(38),
    {
      annotation: n,
      onOpen: i,
      openBlockedReason: r,
      onRemove: s
    } = t,
    o = n.kind === "element" ? n.elements.length - 1 : 0,
    a = n.kind === "region" ? n.images[0]?.file : void 0,
    l = r === void 0 ? void 0 : !0,
    c = `${n.number}. ${n.comment}${o > 0 ? ` +${o}` : ""}`;
  let u;
  e[0] !== n.id || e[1] !== i || e[2] !== r ? (u = () => {
    r === void 0 && i(n.id);
  }, e[0] = n.id, e[1] = i, e[2] = r, e[3] = u) : u = e[3];
  const d = r === void 0 ? "Open annotation" : void 0;
  let h;
  e[4] !== n.number ? (h = IEe("span", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-1e1y6u3 glass-1pj7kjj glass-fungia glass-1k6wstc glass-1s688f glass-o5v014 glass-ss6m8b",
    children: n.number
  }), e[4] = n.number, e[5] = h) : h = e[5];
  let p;
  e[6] !== a ? (p = a && IEe(Auc, {
    "aria-hidden": "true",
    "data-design-annotation-crop": "",
    file: a,
    rootStyle: lMt.rowCrop,
    title: "Screenshot region"
  }), e[6] = a, e[7] = p) : p = e[7];
  let f;
  e[8] !== h || e[9] !== p ? (f = aMt("span", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-pkkfsy",
    children: [h, p]
  }), e[8] = h, e[9] = p, e[10] = f) : f = e[10];
  let g;
  e[11] !== n.comment ? (g = IEe(Jt, {
    as: "span",
    rootStyle: lMt.comment,
    size: "md",
    truncate: !0,
    children: n.comment
  }), e[11] = n.comment, e[12] = g) : g = e[12];
  let _;
  e[13] !== o ? (_ = o > 0 && aMt("span", {
    className: "glass-2lah0s glass-4p5aij glass-1nx2rwh glass-1j85h84 glass-cpk43y glass-12oqio5 glass-1lcnpwe glass-14gx42f glass-k50ysn glass-ss6m8b",
    children: ["+", o]
  }), e[13] = o, e[14] = _) : _ = e[14];
  let b;
  e[15] !== r || e[16] !== l || e[17] !== c || e[18] !== u || e[19] !== d || e[20] !== f || e[21] !== g || e[22] !== _ ? (b = aMt("button", {
    "aria-description": r,
    "aria-disabled": l,
    "aria-label": c,
    onClick: u,
    title: d,
    type: "button",
    className: "glass-78zum5 glass-1iyjqo2 glass-6s0dn4 glass-kh2ocl glass-ehausa glass-euugli glass-exx8yu glass-yri2b glass-18d9i69 glass-1c1uobl glass-c342km glass-ng3xce glass-1043rbw glass-jbqb8w glass-1wd3ewq glass-1yc453h glass-1ypdohk glass-1v6m32a glass-1a2a7pz",
    children: [f, g, _]
  }), e[15] = r, e[16] = l, e[17] = c, e[18] = u, e[19] = d, e[20] = f, e[21] = g, e[22] = _, e[23] = b) : b = e[23];
  const y = b,
    S = n.number;
  let k;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (k = Ma(ng_, gee.row, gee.offscreenRow), e[24] = k) : k = e[24];
  let w;
  e[25] !== r || e[26] !== y ? (w = r === void 0 ? y : IEe(Cs, {
    content: r,
    children: y
  }), e[25] = r, e[26] = y, e[27] = w) : w = e[27];
  const T = `Remove annotation ${n.number}`;
  let I;
  e[28] !== n.id || e[29] !== s ? (I = () => s(n.id), e[28] = n.id, e[29] = s, e[30] = I) : I = e[30];
  let A;
  e[31] !== T || e[32] !== I ? (A = IEe(co, {
    "aria-label": T,
    icon: "close",
    onClick: I,
    rootStyle: lMt.remove,
    size: "sm",
    title: "Remove annotation"
  }), e[31] = T, e[32] = I, e[33] = A) : A = e[33];
  let P;
  return e[34] !== n.number || e[35] !== w || e[36] !== A ? (P = aMt("div", {
    "data-design-annotation-row": S,
    ...k,
    children: [w, A]
  }), e[34] = n.number, e[35] = w, e[36] = A, e[37] = P) : P = e[37], P;
}