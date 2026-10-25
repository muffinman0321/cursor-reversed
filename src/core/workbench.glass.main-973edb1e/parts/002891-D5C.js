function D5C(t) {
  const e = T5C(163),
    {
      creationKind: n,
      selectedTarget: i,
      projectService: r,
      repoGroup: s,
      compatibleGlassWorktreePrimeFallback: o,
      requirePrivateWorkers: a,
      selfHostedAvailable: l,
      remoteControlAvailable: c,
      myMachineCount: u,
      onSelectTarget: d,
      labelLocationName: h,
      cloudProjects: p,
      originCloudProjects: f,
      logicalEnvironments: g,
      recentProjects: _,
      gitRepoIds: b,
      disableInstanceSelector: y,
      worktreeManagerProjects: S,
      tiledPanelFocused: k
    } = t,
    w = y === void 0 ? !1 : y,
    T = Qe($1),
    I = Qe(tg),
    A = Qe(LP),
    P = zu(A.removedRecentProjects),
    M = Qe(Zr),
    [N, O] = dh_(!1),
    [U, j] = dh_(!1),
    $ = i && ru(i) ? i.id.id : void 0;
  let H;
  if (e[0] !== f || e[1] !== i) {
    const An = pDe(i);
    H = An !== void 0 && !ru(An) && An.type === "gitRepo" ? dDw(An, f) : An, e[0] = f, e[1] = i, e[2] = H;
  } else H = e[2];
  const W = H;
  let z;
  e[3] !== T.data ? (z = A5C(T.data), e[3] = T.data, e[4] = z) : z = e[4];
  let K;
  e[5] !== r || e[6] !== W ? (K = () => r.getProjectSiblingSections({
    selectedTarget: W
  }), e[5] = r, e[6] = W, e[7] = K) : K = e[7];
  let G;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (G = {
    isEqual: R5C
  }, e[8] = G) : G = e[8];
  const Y = Lp(z, K, G);
  let Q;
  e[9] !== o || e[10] !== _ || e[11] !== P || e[12] !== W || e[13] !== s || e[14] !== $ || e[15] !== Y || e[16] !== I ? (Q = P5C({
    siblingSections: Y,
    repoGroup: s,
    repoBackedSelectedTarget: W,
    selectedWorkspaceId: $,
    removedRecentProjects: P,
    recentProjects: _,
    compatibleGlassWorktreePrimeFallback: o,
    workspaceMetadataService: I
  }), e[9] = o, e[10] = _, e[11] = P, e[12] = W, e[13] = s, e[14] = $, e[15] = Y, e[16] = I, e[17] = Q) : Q = e[17];
  const {
      primarySiblings: X,
      suggestedSiblings: ee
    } = Q,
    te = Vie(i),
    ie = WPt();
  let re;
  e[18] !== ie ? (re = HCs(ie), e[18] = ie, e[19] = re) : re = e[19];
  const se = re;
  let oe;
  e[20] !== $ || e[21] !== ee ? (oe = $ === void 0 ? [] : ee.filter(An => An.project.workspaceIdentifier.id === $), e[20] = $, e[21] = ee, e[22] = oe) : oe = e[22];
  const le = oe;
  let ce;
  e[23] !== le ? (ce = le.filter(H5C), e[23] = le, e[24] = ce) : ce = e[24];
  const ae = ce,
    de = $5C;
  let ue;
  e[25] !== ae || e[26] !== ee ? (ue = ae.length === 0 ? ee : (() => {
    const An = new Set(ae.map(j5C));
    return ee.filter(zn => !An.has(zn.project.workspaceIdentifier.id));
  })(), e[25] = ae, e[26] = ee, e[27] = ue) : ue = e[27];
  const pe = ue;
  let me;
  if (e[28] !== pe) {
    let An;
    e[30] === Symbol.for("react.memo_cache_sentinel") ? (An = zn => !de(zn), e[30] = An) : An = e[30], me = pe.filter(An), e[28] = pe, e[29] = me;
  } else me = e[29];
  const fe = me;
  let be;
  e[31] !== ae || e[32] !== ee ? (be = ae.length === 0 ? ee : (() => {
    const An = new Set(ae.map(U5C));
    return ee.filter(zn => !An.has(zn.project.workspaceIdentifier.id));
  })(), e[31] = ae, e[32] = ee, e[33] = be) : be = e[33];
  const ge = be;
  let _e;
  e[34] !== ge ? (_e = ge.filter(de), e[34] = ge, e[35] = _e) : _e = e[35];
  const Ee = _e;
  let ye;
  e[36] !== X || e[37] !== ae ? (ye = [...ae, ...X], e[36] = X, e[37] = ae, e[38] = ye) : ye = e[38];
  const Te = ye;
  let Ce;
  if (e[39] !== Te || e[40] !== _ || e[41] !== ee || e[42] !== S) {
    Ce = [];
    const An = new Set(),
      zn = kn => {
        const Di = kn.workspaceIdentifier.id;
        An.has(Di) || (An.add(Di), Ce.push(kn));
      };
    for (const kn of Te) kn.type === "workspace" && zn(kn.project);
    for (const kn of ee) kn.type === "workspace" && zn(kn.project);
    for (const kn of S) zn(kn);
    for (const kn of _) lS(kn) && zn(kn);
    e[39] = Te, e[40] = _, e[41] = ee, e[42] = S, e[43] = Ce;
  } else Ce = e[43];
  const De = Ce;
  let Re;
  e[44] !== o || e[45] !== Te || e[46] !== i || e[47] !== De ? (Re = T$0({
    compatibleGlassWorktreePrimeFallback: o,
    displayedPrimarySiblings: Te,
    selectedTarget: i,
    workspaceProjects: De
  }), e[44] = o, e[45] = Te, e[46] = i, e[47] = De, e[48] = Re) : Re = e[48];
  const Me = Re;
  let Fe;
  e[49] !== Me ? (Fe = An => m$0(An, Me), e[49] = Me, e[50] = Fe) : Fe = e[50];
  const we = Fe;
  let $e;
  e[51] !== we ? ($e = An => An.type !== "workspace" || !we(An.project), e[51] = we, e[52] = $e) : $e = e[52];
  const Le = $e;
  let qe;
  e[53] !== Te || e[54] !== Le ? (qe = Te.filter(Le), e[53] = Te, e[54] = Le, e[55] = qe) : qe = e[55];
  const Ue = qe;
  let Pe;
  e[56] !== Le || e[57] !== fe ? (Pe = fe.filter(Le), e[56] = Le, e[57] = fe, e[58] = Pe) : Pe = e[58];
  const Oe = Pe;
  let Je;
  e[59] !== Oe ? (Je = Oe.slice(0, gh_), e[59] = Oe, e[60] = Je) : Je = e[60];
  const it = Je;
  let rt;
  e: {
    if (i === void 0 || !ru(i) || i.glassWorktreeMode !== "existing") {
      rt = void 0;
      break e;
    }
    let An;
    e[61] !== i ? (An = Lbc(i), e[61] = i, e[62] = An) : An = e[62];
    const zn = i.glassWorktreeInfo?.rootPath;
    let kn;
    e[63] !== An || e[64] !== zn ? (kn = {
      ...An,
      worktreePath: zn
    }, e[63] = An, e[64] = zn, e[65] = kn) : kn = e[65], rt = kn;
  }
  const Ke = rt;
  let nt;
  e[66] !== Te || e[67] !== we || e[68] !== Ke || e[69] !== fe || e[70] !== S ? (nt = g$0(S, [...[...Te, ...fe].filter(An => An.type === "workspace" && we(An.project)).map(B5C), ...(Ke ? [Ke] : [])]), e[66] = Te, e[67] = we, e[68] = Ke, e[69] = fe, e[70] = S, e[71] = nt) : nt = e[71];
  const ze = nt;
  let ct;
  e[72] !== ze ? (ct = ze.map(F5C), e[72] = ze, e[73] = ct) : ct = e[73];
  const ht = ct;
  let xe;
  e[74] !== Ue ? (xe = Ue.filter(O5C), e[74] = Ue, e[75] = xe) : xe = e[75];
  const lt = xe;
  let He;
  e[76] !== p || e[77] !== g || e[78] !== s || e[79] !== i ? (He = M5C({
    cloudProjects: p,
    logicalEnvironments: g,
    repoGroup: s,
    selectedTarget: i
  }), e[76] = p, e[77] = g, e[78] = s, e[79] = i, e[80] = He) : He = e[80];
  const Ne = He;
  let tt;
  e[81] !== Ne || e[82] !== a || e[83] !== Ue || e[84] !== i ? (tt = ju_({
    primarySiblings: Ue,
    multiRepoCloudTarget: Ne,
    requirePrivateWorkers: a,
    selectedTarget: i
  }), e[81] = Ne, e[82] = a, e[83] = Ue, e[84] = i, e[85] = tt) : tt = e[85];
  const ot = tt;
  let gt;
  e[86] !== U || e[87] !== Ee ? (gt = U ? Ee : Ee.slice(0, vh_), e[86] = U, e[87] = Ee, e[88] = gt) : gt = e[88];
  const pt = gt,
    mt = pt.length < Ee.length;
  let bt;
  e[89] !== Ue || e[90] !== Oe || e[91] !== Ee ? (bt = [...Ue, ...Oe, ...Ee], e[89] = Ue, e[90] = Oe, e[91] = Ee, e[92] = bt) : bt = e[92];
  const It = bt;
  let Et;
  e[93] !== Ue ? (Et = Ue.filter(L5C), e[93] = Ue, e[94] = Et) : Et = e[94];
  const Tt = Et.length;
  let Gt;
  e[95] !== Me || e[96] !== Ue || e[97] !== i ? (Gt = Bu_({
    prime: Me,
    primarySiblings: Ue,
    selectedTarget: i
  }), e[95] = Me, e[96] = Ue, e[97] = i, e[98] = Gt) : Gt = e[98];
  const jt = Gt === void 0;
  let Ft;
  e[99] !== It ? (Ft = It.filter(N5C), e[99] = It, e[100] = Ft) : Ft = e[100];
  let Wt;
  e[101] !== u || e[102] !== Tt || e[103] !== c || e[104] !== a || e[105] !== l || e[106] !== jt || e[107] !== Ft.length ? (Wt = E5C({
    workspaceSiblingCount: Ft.length,
    primaryCloudSiblingCount: Tt,
    requirePrivateWorkers: a,
    selfHostedAvailable: l,
    remoteControlAvailable: c,
    myMachineCount: u,
    showUnavailableLocalOption: jt
  }), e[101] = u, e[102] = Tt, e[103] = c, e[104] = a, e[105] = l, e[106] = jt, e[107] = Ft.length, e[108] = Wt) : Wt = e[108];
  const nn = Wt;
  let tn;
  e[109] !== d ? (tn = An => {
    O(!1), d(An);
  }, e[109] = d, e[110] = tn) : tn = e[110];
  const gn = tn;
  let Tn;
  e[111] === Symbol.for("react.memo_cache_sentinel") ? (Tn = An => {
    O(An), An || j(!1);
  }, e[111] = Tn) : Tn = e[111];
  const In = Tn;
  let en;
  e[112] === Symbol.for("react.memo_cache_sentinel") ? (en = () => {
    j(!0);
  }, e[112] = en) : en = e[112];
  const wn = en;
  let fn;
  e: {
    if (Me === void 0 || lt.some(on => on.project.workspaceIdentifier.id === Me.id.id)) {
      fn = lt;
      break e;
    }
    let An;
    e[113] !== Me ? (An = Lbc(Me), e[113] = Me, e[114] = An) : An = e[114];
    let zn;
    e[115] !== An ? (zn = {
      type: "workspace",
      project: An
    }, e[115] = An, e[116] = zn) : zn = e[116];
    const kn = zn;
    let Di;
    e[117] !== lt || e[118] !== kn ? (Di = [kn, ...lt], e[117] = lt, e[118] = kn, e[119] = Di) : Di = e[119], fn = Di;
  }
  const xn = fn;
  let di;
  e[120] !== b || e[121] !== Me ? (di = Me !== void 0 && b.has(Me.id.id), e[120] = b, e[121] = Me, e[122] = di) : di = e[122];
  const Vn = di,
    Ti = Vn,
    hi = e$0({
      disableInstanceSelector: w,
      isHomeWorkspaceTarget: te,
      hasSiblingOrWorktreeChoices: nn > 1 || ze.length > 0 || Ne !== void 0 || Me !== void 0,
      selfHostedAvailable: l,
      remoteControlAvailable: c
    });
  let Ai;
  e[123] !== ot || e[124] !== Me || e[125] !== Oe || e[126] !== Vn || e[127] !== xn || e[128] !== ht ? (Ai = v$0({
    cloudTarget: ot,
    glassWorktreePrimeForInstanceMenu: Me,
    showNewWorktreeOption: Vn,
    unselectedSuggestedSiblings: [...Oe, ...ht],
    workspaceSiblingsForRender: xn
  }), e[123] = ot, e[124] = Me, e[125] = Oe, e[126] = Vn, e[127] = xn, e[128] = ht, e[129] = Ai) : Ai = e[129];
  const Ci = Ai,
    un = h.length > 0;
  let Ln;
  e[130] !== M || e[131] !== n || e[132] !== h || e[133] !== hi ? (Ln = () => {
    hi && h && (M.trackEvent("glass.new_agent.picker_opened", {
      picker: "runtime",
      ...(n !== void 0 ? {
        creationKind: n
      } : {})
    }), O(!0));
  }, e[130] = M, e[131] = n, e[132] = h, e[133] = hi, e[134] = Ln) : Ln = e[134];
  const Jn = Ln,
    Pi = !w && k !== !1;
  let Mi;
  e[135] !== Pi ? (Mi = {
    enabled: Pi
  }, e[135] = Pi, e[136] = Mi) : Mi = e[136], du("openInstanceSelectorRequested", Jn, Mi);
  let $n;
  e[137] !== gn || e[138] !== Ci || e[139] !== h || e[140] !== i || e[141] !== hi ? ($n = () => {
    if (!hi || !h) return;
    const An = _$0(i, Ci);
    An && gn(An);
  }, e[137] = gn, e[138] = Ci, e[139] = h, e[140] = i, e[141] = hi, e[142] = $n) : $n = e[142];
  const Nn = $n,
    Gn = !w;
  let Ei;
  e[143] !== Gn ? (Ei = {
    enabled: Gn
  }, e[143] = Gn, e[144] = Ei) : Ei = e[144], du("cycleInstanceSelectorRequested", Nn, Ei);
  let Pn;
  return e[145] !== It || e[146] !== Me || e[147] !== In || e[148] !== gn || e[149] !== wn || e[150] !== mt || e[151] !== N || e[152] !== ze || e[153] !== Ne || e[154] !== se || e[155] !== Ue || e[156] !== it || e[157] !== Ti || e[158] !== hi || e[159] !== un || e[160] !== Ee || e[161] !== pt ? (Pn = {
    allSiblings: It,
    displayedPrimarySiblings: Ue,
    glassWorktreePrimeForInstanceMenu: Me,
    handleInstanceMenuOpenChange: In,
    handleInstanceSelect: gn,
    handleShowMoreTemporarySiblings: wn,
    hasHiddenTemporarySuggestedSiblings: mt,
    instanceMenuOpen: N,
    instanceMenuWorktreeProjects: ze,
    newProjectCloudRuntimeAvailable: se,
    showGlassWorktreeInstanceSection: Ti,
    showInstanceSelector: hi,
    showLocationNameInInstanceLabel: un,
    multiRepoCloudTarget: Ne,
    unselectedTemporarySuggestedSiblings: Ee,
    visibleSuggestedSiblings: it,
    visibleTemporarySuggestedSiblings: pt
  }, e[145] = It, e[146] = Me, e[147] = In, e[148] = gn, e[149] = wn, e[150] = mt, e[151] = N, e[152] = ze, e[153] = Ne, e[154] = se, e[155] = Ue, e[156] = it, e[157] = Ti, e[158] = hi, e[159] = un, e[160] = Ee, e[161] = pt, e[162] = Pn) : Pn = e[162], Pn;
}
function N5C(t) {
  return t.type === "workspace";
}
function L5C(t) {
  return t.type === "cloud";
}
function O5C(t) {
  return t.type === "workspace";
}
function F5C(t) {
  return {
    type: "workspace",
    project: t
  };
}
function B5C(t) {
  return t.project;
}
function U5C(t) {
  return t.project.workspaceIdentifier.id;
}
function j5C(t) {
  return t.project.workspaceIdentifier.id;
}
function $5C(t) {
  return t.type === "workspace" && Awl(t.project);
}
function H5C(t) {
  return !KBl(t.project);
}
var gh_,
  vh_,
  Obc,
  W5C = L({
    "use-project-selector-instance-state.react.js"() {
      "use strict";

      E(), xS(), n7(), fV(), O_(), Ss(), Bh(), k1(), GPt(), kd(), $X(), Yn(), w_(), ire(), UE(), VKe(), m7(), BBe(), mm(), SL(), Iye(), wUi(), bT(), gh_ = 3, vh_ = 3, Obc = new WeakMap();
    }
  });
import { c as G5C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as R4s } from "./react-runtime/react/esm-index-production.js";
function Fbc(t) {
  const e = G5C(9),
    {
      menuOpen: n,
      onSelectTarget: i,
      selectedTarget: r,
      cloudProjects: s,
      associationCloudProjects: o
    } = t,
    a = o ?? s,
    l = Qe(YPt),
    c = Qe(LP),
    [u, d] = R4s(r),
    [h, p] = R4s(void 0),
    [f, g] = R4s(n),
    [_, b] = R4s(r);
  (f !== n || _ !== r) && (g(n), b(r), n || (h ? (d(h), p(void 0)) : d(r)));
  let y;
  e[0] !== a || e[1] !== l || e[2] !== c || e[3] !== n || e[4] !== i ? (y = w => {
    if (i(w), ru(w)) c.addProject(hC(w.id));else if (m5(w) || z$(w) || p7(w)) m5(w) && w.privateWorkerSource === "cursor-agent-worker-extension" && c.addProject(hC(w.privateWorkspaceIdentifier));else {
      const T = _U(w),
        I = KHg(w);
      c.addProject(l6n([T], zCs(tce(w))));
      const A = (a ?? []).filter(P => I.templateType === void 0 || P.type === I.templateType);
      for (const P of MPn({
        repoUrls: [T],
        githubNodeId: I.githubNodeId
      }, A)) P !== T && c.restoreProjectToRecents(Rle([P]));
      l.addRecentCloudSelection(T, I);
    }
    if (n) {
      p(w);
      return;
    }
    d(w);
  }, e[0] = a, e[1] = l, e[2] = c, e[3] = n, e[4] = i, e[5] = y) : y = e[5];
  const S = y;
  let k;
  return e[6] !== S || e[7] !== u ? (k = {
    recentSortTarget: u,
    handleSelectTargetWithRecents: S
  }, e[6] = S, e[7] = u, e[8] = k) : k = e[8], k;
}
var Bbc = L({
  "use-project-selector-recents.react.js"() {
    "use strict";

    E(), O_(), IIt(), Yn(), Ktn(), ire(), qG(), UE(), BBe(), mm(), bT();
  }
});
import { c as _h_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as bh_, useLayoutEffect as q5C, useRef as yh_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as ZPt, Fragment as z5C, jsxs as Sh_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function V5C({
  environmentAvailability: t,
  target: e
}) {
  return t !== "new-only" || !ru(e);
}
function K5C(t, e) {
  return t.status !== e.status ? !1 : "repoUrl" in t && "repoUrl" in e ? t.repoUrl === e.repoUrl : !0;
}
function Y5C(t, e) {
  let n = Ubc.get(t);
  n === void 0 && (n = new WeakMap(), Ubc.set(t, n));
  const i = n.get(e);
  if (i !== void 0) return i;
  const r = s => {
    const o = t.data.onChange(s),
      a = e.onDidChangeMetadata(s);
    return {
      dispose() {
        o.dispose(), a.dispose();
      }
    };
  };
  return n.set(e, r), r;
}
function X5C(t) {
  if (!t || !ru(t) || ZHg(t) || !Kl(t.id) || t.id.uri.scheme !== Mt.file) return;
  const e = t.id.uri.fsPath || t.id.uri.path;
  return {
    workspaceName: Yu(e),
    sourceRepoRootPath: e
  };
}
function Q5C(t) {
  const e = _h_(6);
  let n, i;
  e[0] !== t ? ({
    projectName: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = n.length > 0 ? `${n}, select project` : "Select a project";
  let s;
  return e[3] !== r || e[4] !== i ? (s = ZPt(gne, {
    ...i,
    "aria-label": r
  }), e[3] = r, e[4] = i, e[5] = s) : s = e[5], s;
}
function P4s(t) {
  const e = _h_(231),
    {
      capabilities: n,
      creationKind: i,
      recentProjects: r,
      selectedTarget: s,
      pendingNewProject: o,
      onSelectPendingNewProject: a,
      onSelectTarget: l,
      onSelectRemoteControl: c,
      onOpenFolder: u,
      onOpenWorkspace: d,
      onCloneRepo: h,
      onConnectSsh: p,
      onConnectWsl: f,
      onConnectGithub: g,
      connectGithubBusy: _,
      menuOpen: b,
      onMenuOpenChange: y,
      cloudProjects: S,
      recentPrivateWorkers: k,
      onRemoveRecentPrivateWorker: w,
      glassWorktreePrimeTarget: T,
      afterRepoSelector: I,
      instanceOnly: A,
      instanceTriggerColor: P,
      hideInstanceSelector: M,
      environmentAvailability: N,
      targetScope: O,
      includeSingleRepoLogicalEnvironments: U,
      menuPlacement: j,
      triggerAppearance: $,
      tiledPanelFocused: H
    } = t,
    W = A === void 0 ? !1 : A,
    z = P === void 0 ? "tertiary" : P,
    K = M === void 0 ? !1 : M,
    G = N === void 0 ? "all" : N,
    Y = O === void 0 ? "all" : O,
    Q = j === void 0 ? "bottom-start" : j,
    X = $ === void 0 ? "ghost" : $,
    ee = Y === "cloud",
    te = Dbc(),
    ie = ch_(),
    re = Op(hJg),
    se = Op(pJg),
    oe = Qe($1),
    le = _l("cloud_agent_origin_repos"),
    ce = _l("glass_search_first_repo_picker"),
    ae = Y !== "workspace",
    de = ce ? YFi + 1 : void 0;
  let ue;
  e[0] !== ae || e[1] !== de ? (ue = {
    enabled: ae,
    browsePageSize: de
  }, e[0] = ae, e[1] = de, e[2] = ue) : ue = e[2];
  const pe = jtn(ue),
    {
      preferredRepoSource: me,
      originRepoUnificationEnabled: fe
    } = B6n();
  let be;
  e[3] !== S || e[4] !== pe.data || e[5] !== le || e[6] !== me ? (be = PPs({
    cloudProjects: S,
    originProjects: pe.data,
    originReposEnabled: le,
    preferredRepoSource: me
  }), e[3] = S, e[4] = pe.data, e[5] = le, e[6] = me, e[7] = be) : be = e[7];
  const ge = be;
  let _e;
  e[8] !== S || e[9] !== pe.data || e[10] !== le || e[11] !== me ? (_e = qec({
    cloudProjects: S,
    originProjects: pe.data,
    originReposEnabled: le,
    preferredRepoSource: me
  }), e[8] = S, e[9] = pe.data, e[10] = le, e[11] = me, e[12] = _e) : _e = e[12];
  const Ee = _e,
    ye = Dc_(),
    Te = Qe(LP),
    Ce = Qe(Qbe),
    De = Qe(tg),
    Re = Qe(Zr),
    Me = Qe(ts),
    Fe = Qe(Vu),
    we = Qe(qh),
    $e = _l(Kdt),
    Le = WPt(!ee);
  let qe;
  e[13] !== Le || e[14] !== o ? (qe = pHg(o, Le), e[13] = Le, e[14] = o, e[15] = qe) : qe = e[15];
  const Ue = qe;
  let Pe;
  e[16] !== oe || e[17] !== De ? (Pe = Y5C(oe, De), e[16] = oe, e[17] = De, e[18] = Pe) : Pe = e[18];
  let Oe;
  e[19] !== Ce || e[20] !== s ? (Oe = () => Ce.getProjectSiblingSections({
    selectedTarget: pDe(s)
  }).cloudAvailability, e[19] = Ce, e[20] = s, e[21] = Oe) : Oe = e[21];
  let Je;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (Je = {
    isEqual: K5C
  }, e[22] = Je) : Je = e[22];
  const it = Lp(Pe, Oe, Je);
  let rt;
  e[23] !== s ? (rt = A$0(s), e[23] = s, e[24] = rt) : rt = e[24];
  const Ke = rt;
  let nt;
  e[25] !== Ee || e[26] !== ge || e[27] !== b || e[28] !== l || e[29] !== s ? (nt = {
    menuOpen: b,
    onSelectTarget: l,
    selectedTarget: s,
    cloudProjects: ge,
    associationCloudProjects: Ee
  }, e[25] = Ee, e[26] = ge, e[27] = b, e[28] = l, e[29] = s, e[30] = nt) : nt = e[30];
  const {
      recentSortTarget: ze,
      handleSelectTargetWithRecents: ct
    } = Fbc(nt),
    ht = yh_(void 0);
  let xe, lt;
  e[31] !== Ke ? (xe = () => {
    const Bs = ht.current;
    Bs !== void 0 && Bs.sourceTargetKey !== Ke && (ht.current = void 0);
  }, lt = [Ke], e[31] = Ke, e[32] = xe, e[33] = lt) : (xe = e[32], lt = e[33]), q5C(xe, lt);
  let He;
  e[34] !== Me || e[35] !== Fe ? (He = () => {
    const Bs = Fe.get("cursorAuth/accessToken", qo.APPLICATION);
    return Bs ? Me.getAuthIdFromToken(Bs) : void 0;
  }, e[34] = Me, e[35] = Fe, e[36] = He) : He = e[36];
  const Ne = He;
  let tt;
  e[37] !== Ne || e[38] !== ct ? (tt = () => {
    HBl({
      currentAuthId: Ne(),
      pendingRef: ht,
      selectTarget: ct
    });
  }, e[37] = Ne, e[38] = ct, e[39] = tt) : tt = e[39];
  let ot;
  e[40] !== it || e[41] !== s || e[42] !== tt ? (ot = {
    cloudAvailability: it,
    onAccessConfirmed: tt,
    reasonWhy: "cloud_runtime_selection",
    selectedTarget: s,
    source: "cloud-agent"
  }, e[40] = it, e[41] = s, e[42] = tt, e[43] = ot) : ot = e[43];
  const {
      ensureCloudGithubAccess: gt
    } = nnn(ot),
    pt = yh_(!1);
  let mt;
  e[44] !== it.status || e[45] !== gt || e[46] !== G || e[47] !== Ne || e[48] !== ct || e[49] !== Ke || e[50] !== we ? (mt = Bs => {
    if (V5C({
      environmentAvailability: G,
      target: Bs
    })) {
      if (!kUi(Bs)) {
        ht.current = void 0, ct(Bs);
        return;
      }
      if (p7(Bs) || it.status === "available") {
        ht.current = void 0, ct(Bs);
        return;
      }
      pt.current || (ht.current = {
        authId: Ne(),
        sourceTargetKey: Ke,
        target: Bs
      }, pt.current = !0, gt().then(Cr => {
        const {
          cloudAvailability: Hr
        } = Cr;
        Qj0(Hr) && HBl({
          currentAuthId: Ne(),
          pendingRef: ht,
          selectTarget: ct
        });
      }).catch(Cr => {
        HBl({
          currentAuthId: Ne(),
          pendingRef: ht,
          selectTarget: ct
        }), we.error("cloud_environment_template", "EnvironmentSelector: Failed to check GitHub access before selecting Cloud", Cr instanceof Error ? Cr : void 0);
      }).finally(() => {
        pt.current = !1;
      }));
    }
  }, e[44] = it.status, e[45] = gt, e[46] = G, e[47] = Ne, e[48] = ct, e[49] = Ke, e[50] = we, e[51] = mt) : mt = e[51];
  const bt = mt;
  let It;
  e[52] !== oe ? (It = {
    cloudEnvService: oe
  }, e[52] = oe, e[53] = It) : It = e[53];
  const {
      environments: Et
    } = dUi(It),
    Tt = s,
    Gt = zu(Te.recentlyOpenedWorkspaceProjects),
    {
      selfHostedAvailable: jt,
      remoteControlAvailable: Ft,
      shouldLoadPrivateWorkers: Wt,
      requirePrivateWorkers: nn
    } = XPt(),
    tn = jt === !0,
    gn = k !== void 0,
    Tn = k ?? Ch_,
    In = w,
    en = PAt(),
    wn = pUi(),
    fn = Nc_();
  let xn;
  e: {
    if (!Tt) {
      xn = void 0;
      break e;
    }
    if (ru(Tt) && Eh(Tt.id) && (!Tt.repoUrls || Tt.repoUrls.length === 0)) {
      xn = void 0;
      break e;
    }
    let Bs;
    e[54] !== Tt || e[55] !== ye ? (Bs = ztn(Tt, ye), e[54] = Tt, e[55] = ye, e[56] = Bs) : Bs = e[56], xn = Bs;
  }
  const di = xn,
    Vn = di?.type === "repo" ? di.repoUrls : Th_;
  let Ti;
  e: {
    const Bs = T ?? ie;
    if (!Bs) {
      Ti = void 0;
      break e;
    }
    if (!di) {
      Ti = Bs;
      break e;
    }
    let Cr;
    if (e[57] !== Bs || e[58] !== ye || e[59] !== di) {
      const Hr = ztn(Bs, ye);
      Cr = VG(Hr) === VG(di) ? Bs : void 0, e[57] = Bs, e[58] = ye, e[59] = di, e[60] = Cr;
    } else Cr = e[60];
    Ti = Cr;
  }
  const hi = Ti;
  let Ai;
  e: {
    const Bs = hi ?? ie;
    if (Bs && Kl(Bs.id) && Bs.id.uri.scheme === Mt.file) {
      const Hr = Bs.id.uri.fsPath || Bs.id.uri.path;
      let Us;
      e[61] !== Hr ? (Us = Yu(Hr), e[61] = Hr, e[62] = Us) : Us = e[62];
      let _o;
      e[63] !== Hr || e[64] !== Us ? (_o = {
        workspaceName: Us,
        sourceRepoRootPath: Hr
      }, e[63] = Hr, e[64] = Us, e[65] = _o) : _o = e[65], Ai = _o;
      break e;
    }
    let Cr;
    e[66] !== s ? (Cr = X5C(s), e[66] = s, e[67] = Cr) : Cr = e[67], Ai = Cr;
  }
  const un = Bc_(Ai);
  let Ln;
  e[68] !== te || e[69] !== un ? (Ln = [...un, ...te], e[68] = te, e[69] = un, e[70] = Ln) : Ln = e[70];
  const Jn = Ln;
  let Pi;
  e[71] !== ge || e[72] !== Et || e[73] !== r || e[74] !== Jn ? (Pi = xu_({
    projects: [...r, ...Jn],
    cloudProjects: ge ?? [],
    logicalEnvironments: Et ?? []
  }), e[71] = ge, e[72] = Et, e[73] = r, e[74] = Jn, e[75] = Pi) : Pi = e[75];
  const Mi = Pi;
  let $n;
  e[76] !== hi || e[77] !== Tt || e[78] !== wn || e[79] !== ye || e[80] !== fe || e[81] !== o || e[82] !== r || e[83] !== Gt || e[84] !== $e || e[85] !== Mi || e[86] !== Jn || e[87] !== Y || e[88] !== en ? ($n = cOC({
    target: Tt,
    pendingNewProject: o,
    originRepoUnificationEnabled: fe,
    recentProjects: r,
    recentlyOpenedWorkspaceProjects: Gt,
    suggestedProjects: Jn,
    userHomePath: en,
    metadataRepoUrls: ye,
    metadataDisplayPaths: wn,
    compatibleGlassWorktreePrimeTarget: hi,
    targetScope: Y,
    shortRepoNames: Mi,
    selfHostedWorkerCopy: $e
  }), e[76] = hi, e[77] = Tt, e[78] = wn, e[79] = ye, e[80] = fe, e[81] = o, e[82] = r, e[83] = Gt, e[84] = $e, e[85] = Mi, e[86] = Jn, e[87] = Y, e[88] = en, e[89] = $n) : $n = e[89];
  const Nn = $n,
    Gn = K || ee,
    Ei = Ft === !0 && gn ? Tn.length : 0;
  let Pn;
  e[90] !== hi || e[91] !== i || e[92] !== ge || e[93] !== fn || e[94] !== bt || e[95] !== Nn.locationName || e[96] !== Et || e[97] !== pe.data || e[98] !== o || e[99] !== Ce || e[100] !== r || e[101] !== Ft || e[102] !== di || e[103] !== nn || e[104] !== s || e[105] !== jt || e[106] !== Gn || e[107] !== Ei || e[108] !== H || e[109] !== un ? (Pn = {
    creationKind: i,
    compatibleGlassWorktreePrimeFallback: hi,
    cloudProjects: ge,
    originCloudProjects: pe.data,
    gitRepoIds: fn,
    labelLocationName: Nn.locationName,
    logicalEnvironments: Et,
    onSelectTarget: bt,
    projectService: Ce,
    recentProjects: r,
    repoGroup: di,
    requirePrivateWorkers: nn,
    selectedTarget: s,
    selfHostedAvailable: jt,
    remoteControlAvailable: Ft,
    disableInstanceSelector: Gn,
    tiledPanelFocused: H,
    pendingNewProject: o,
    worktreeManagerProjects: un,
    myMachineCount: Ei
  }, e[90] = hi, e[91] = i, e[92] = ge, e[93] = fn, e[94] = bt, e[95] = Nn.locationName, e[96] = Et, e[97] = pe.data, e[98] = o, e[99] = Ce, e[100] = r, e[101] = Ft, e[102] = di, e[103] = nn, e[104] = s, e[105] = jt, e[106] = Gn, e[107] = Ei, e[108] = H, e[109] = un, e[110] = Pn) : Pn = e[110];
  const {
    allSiblings: An,
    displayedPrimarySiblings: zn,
    glassWorktreePrimeForInstanceMenu: kn,
    handleInstanceMenuOpenChange: Di,
    handleInstanceSelect: on,
    handleShowMoreTemporarySiblings: Xt,
    hasHiddenTemporarySuggestedSiblings: vn,
    instanceMenuOpen: Hn,
    multiRepoCloudTarget: Rn,
    newProjectCloudRuntimeAvailable: Bn,
    showGlassWorktreeInstanceSection: Hi,
    showInstanceSelector: vi,
    showLocationNameInInstanceLabel: nr,
    unselectedTemporarySuggestedSiblings: $i,
    visibleSuggestedSiblings: mi,
    visibleTemporarySuggestedSiblings: _r,
    instanceMenuWorktreeProjects: rs
  } = D5C(Pn);
  let As;
  e[111] !== Hn || e[112] !== tn ? (As = {
    instanceMenuOpen: Hn,
    selfHostedAvailable: tn
  }, e[111] = Hn, e[112] = tn, e[113] = As) : As = e[113];
  const {
      repos: Wr,
      repoLessPools: Ji,
      isLoading: gs,
      loadError: zs
    } = Pu_(As),
    {
      workers: Jr,
      refetch: mo
    } = dtn(Wt && gn);
  let ml;
  e[114] !== Tn || e[115] !== gn || e[116] !== Jr ? (ml = gn ? pj0(Jr, Tn) : kh_, e[114] = Tn, e[115] = gn, e[116] = Jr, e[117] = ml) : ml = e[117];
  const Pa = ml;
  let Or;
  e[118] !== s ? (Or = nTs(s), e[118] = s, e[119] = Or) : Or = e[119];
  const go = Or;
  let $s;
  e[120] !== s ? ($s = wBl(s), e[120] = s, e[121] = $s) : $s = e[121];
  const ha = $s,
    Jo = W,
    Ol = Jo ? !1 : b,
    Zs = Jo ? wh_ : y;
  let io, Yo;
  e[122] !== oe || e[123] !== Ol || e[124] !== we || e[125] !== Y ? (io = () => {
    !Ol || Y === "workspace" || i$0(oe).catch(Bs => {
      we.error("cloud_environment_template", "EnvironmentSelector: Failed to refresh cloud projects", Bs instanceof Error ? Bs : void 0);
    });
  }, Yo = [oe, Ol, we, Y], e[122] = oe, e[123] = Ol, e[124] = we, e[125] = Y, e[126] = io, e[127] = Yo) : (io = e[126], Yo = e[127]), bh_(io, Yo);
  let nc, wo;
  e[128] !== Jo || e[129] !== b || e[130] !== y ? (nc = () => {
    Jo && b && y(!1);
  }, wo = [Jo, b, y], e[128] = Jo, e[129] = b, e[130] = y, e[131] = nc, e[132] = wo) : (nc = e[131], wo = e[132]), bh_(nc, wo);
  let bl;
  e[133] !== Re || e[134] !== i || e[135] !== Di || e[136] !== gn || e[137] !== mo ? (bl = Bs => {
    Bs && Re.trackEvent("glass.new_agent.picker_opened", {
      picker: "runtime",
      ...(i !== void 0 ? {
        creationKind: i
      } : {})
    }), Di(Bs), Bs && gn && mo();
  }, e[133] = Re, e[134] = i, e[135] = Di, e[136] = gn, e[137] = mo, e[138] = bl) : bl = e[138];
  const hl = bl;
  let Fi;
  e[139] !== I || e[140] !== X ? (Fi = Ma(XYe.row, X === "ghost" && XYe.rowGhost, X === "pill" && XYe.rowFullscreenOverlay, X === "field" && XYe.rowField, X === "field" && I === void 0 && XYe.rowFieldWithoutAfterRepoSelector, X === "field" && I !== void 0 && XYe.rowFieldWithAfterRepoSelector), e[139] = I, e[140] = X, e[141] = Fi) : Fi = e[141];
  let Kn;
  e[142] !== I || e[143] !== n || e[144] !== S || e[145] !== ee || e[146] !== _ || e[147] !== Ol || e[148] !== Zs || e[149] !== ct || e[150] !== Jo || e[151] !== U || e[152] !== Nn.projectName || e[153] !== Nn.tooltip || e[154] !== Q || e[155] !== h || e[156] !== g || e[157] !== p || e[158] !== f || e[159] !== u || e[160] !== d || e[161] !== a || e[162] !== pe || e[163] !== o || e[164] !== re || e[165] !== r || e[166] !== ze || e[167] !== s || e[168] !== Jn || e[169] !== Y || e[170] !== X ? (Kn = !Jo && Sh_(z5C, {
    children: [ZPt(Mbc, {
      capabilities: n,
      cloudProjects: S,
      connectGithubBusy: _,
      includeSingleRepoLogicalEnvironments: U,
      originCloudProjectsQuery: pe,
      onCloneRepo: h,
      onConnectGithub: g,
      onConnectSsh: p,
      onConnectWsl: f,
      onOpenChange: Zs,
      onOpenFolder: u,
      onOpenWorkspace: d,
      onSelectPendingNewProject: a,
      onSelectTarget: ct,
      open: Ol,
      pendingNewProject: o,
      placement: Q,
      recentProjects: r,
      recentSortTarget: ze,
      returnFocusOnSelect: !1,
      selectedTarget: s,
      suggestedProjects: Jn,
      targetScope: Y,
      trigger: ZPt(Cs, {
        content: ZPt(to, {
          shortcut: re,
          subtitle: Nn.tooltip || void 0,
          title: ee ? "Select Repository" : "Select Workspace"
        }),
        placement: "top",
        sameAxisOnly: !0,
        children: ZPt(Q5C, {
          className: "project-selector__trigger",
          hug: X !== "field",
          open: Ol,
          projectName: Nn.projectName,
          rootStyle: [XYe.trigger, X === "pill" && XYe.pillTrigger, X === "field" && XYe.fieldTrigger],
          size: "md",
          variant: "text",
          children: ZPt("span", {
            className: "glass-b3r6kr glass-lyipyv glass-uxw1ft",
            children: Nn.projectName
          })
        })
      })
    }), I]
  }), e[142] = I, e[143] = n, e[144] = S, e[145] = ee, e[146] = _, e[147] = Ol, e[148] = Zs, e[149] = ct, e[150] = Jo, e[151] = U, e[152] = Nn.projectName, e[153] = Nn.tooltip, e[154] = Q, e[155] = h, e[156] = g, e[157] = p, e[158] = f, e[159] = u, e[160] = d, e[161] = a, e[162] = pe, e[163] = o, e[164] = re, e[165] = r, e[166] = ze, e[167] = s, e[168] = Jn, e[169] = Y, e[170] = X, e[171] = Kn) : Kn = e[171];
  let dr;
  e[172] !== An || e[173] !== n || e[174] !== it || e[175] !== ee || e[176] !== zn || e[177] !== ge || e[178] !== In || e[179] !== G || e[180] !== kn || e[181] !== hl || e[182] !== on || e[183] !== bt || e[184] !== Xt || e[185] !== vn || e[186] !== K || e[187] !== Hn || e[188] !== rs || e[189] !== W || e[190] !== se || e[191] !== z || e[192] !== Nn || e[193] !== Q || e[194] !== Rn || e[195] !== ha || e[196] !== Pa || e[197] !== Bn || e[198] !== h || e[199] !== p || e[200] !== f || e[201] !== c || e[202] !== o || e[203] !== Ue || e[204] !== Wr || e[205] !== zs || e[206] !== gs || e[207] !== go || e[208] !== Ft || e[209] !== Ji || e[210] !== nn || e[211] !== Vn || e[212] !== s || e[213] !== jt || e[214] !== Hi || e[215] !== vi || e[216] !== nr || e[217] !== Y || e[218] !== X || e[219] !== $i || e[220] !== mi || e[221] !== _r ? (dr = !K && !ee && ZPt(qLC, {
    allSiblings: An,
    cloudAvailability: it,
    cloudProjects: ge,
    displayedPrimarySiblings: zn,
    environmentAvailability: G,
    glassWorktreePrimeForInstanceMenu: kn,
    hasHiddenTemporarySuggestedSiblings: vn,
    instanceMenuOpen: Hn,
    triggerColor: z,
    label: Nn,
    menuPlacement: Q,
    multiRepoCloudTarget: Rn,
    myMachines: Pa,
    newProjectCloudRuntimeAvailable: Bn,
    pendingNewProject: o,
    onCloneRepo: jc_(n, Y) ? h : void 0,
    onConnectSsh: G === "all" ? p : void 0,
    onConnectWsl: G === "all" ? f : void 0,
    onMenuOpenChange: hl,
    onRemoveRecentPrivateWorker: In,
    onSelectRemoteControl: G === "local-only" ? void 0 : c,
    onSelectTarget: on,
    onSelectTargetKeepMenuOpen: bt,
    onShowMoreTemporarySiblings: Xt,
    poolRepos: Wr,
    repoLessPools: Ji,
    selectedRepoUrls: Vn,
    poolReposLoadError: zs,
    poolReposLoading: gs,
    requirePrivateWorkers: nn,
    selectedTarget: o === void 0 ? s : o.runtime === "cloud" ? pKe() : fOi(),
    selfHostedAvailable: jt,
    remoteControlAvailable: Ft,
    shortcut: se,
    showGlassWorktreeInstanceSection: Hi,
    showInstanceSelector: o !== void 0 || vi,
    staticLabelDisabledTooltip: Ue ? WCs : void 0,
    worktreeProjects: rs,
    showLocationNameInLabel: W || go || ha || nr || o !== void 0,
    triggerAppearance: X,
    unselectedTemporarySuggestedSiblings: $i,
    visibleSuggestedSiblings: mi,
    visibleTemporarySuggestedSiblings: _r
  }), e[172] = An, e[173] = n, e[174] = it, e[175] = ee, e[176] = zn, e[177] = ge, e[178] = In, e[179] = G, e[180] = kn, e[181] = hl, e[182] = on, e[183] = bt, e[184] = Xt, e[185] = vn, e[186] = K, e[187] = Hn, e[188] = rs, e[189] = W, e[190] = se, e[191] = z, e[192] = Nn, e[193] = Q, e[194] = Rn, e[195] = ha, e[196] = Pa, e[197] = Bn, e[198] = h, e[199] = p, e[200] = f, e[201] = c, e[202] = o, e[203] = Ue, e[204] = Wr, e[205] = zs, e[206] = gs, e[207] = go, e[208] = Ft, e[209] = Ji, e[210] = nn, e[211] = Vn, e[212] = s, e[213] = jt, e[214] = Hi, e[215] = vi, e[216] = nr, e[217] = Y, e[218] = X, e[219] = $i, e[220] = mi, e[221] = _r, e[222] = dr) : dr = e[222];
  let Gr;
  e[223] !== Fi || e[224] !== Kn || e[225] !== dr || e[226] !== X ? (Gr = Sh_("span", {
    "data-trigger-appearance": X,
    ...Fi,
    children: [Kn, dr]
  }), e[223] = Fi, e[224] = Kn, e[225] = dr, e[226] = X, e[227] = Gr) : Gr = e[227];
  const es = Gr;
  let Si;
  return e[228] !== es || e[229] !== fe ? (Si = ZPt(mUi.Provider, {
    value: fe,
    children: es
  }), e[228] = es, e[229] = fe, e[230] = Si) : Si = e[230], Si;
}