function cOC({
  target: t,
  originRepoUnificationEnabled: e = !1,
  recentProjects: n,
  recentlyOpenedWorkspaceProjects: i,
  suggestedProjects: r,
  userHomePath: s,
  metadataRepoUrls: o,
  metadataDisplayPaths: a,
  compatibleGlassWorktreePrimeTarget: l,
  pendingNewProject: c,
  targetScope: u = "all",
  shortRepoNames: d,
  selfHostedWorkerCopy: h = !1
}) {
  if (c !== void 0) return {
    projectName: yme,
    tooltip: yme,
    locationName: c.runtime === "cloud" ? "Cloud" : UX(),
    locationIcon: c.runtime === "cloud" ? "cloud" : "laptop"
  };
  if (!t) {
    const T = u === "cloud";
    return {
      projectName: T ? "Select Repository" : "Select Workspace",
      tooltip: "",
      locationName: "",
      locationIcon: T ? "cloud" : "laptop"
    };
  }
  const p = rOC(n, i, r);
  if (!ru(t)) {
    if (z$(t)) return {
      projectName: Eye,
      tooltip: `${Eye} \xB7 ${t.poolName}`,
      locationName: t.poolName,
      locationIcon: "server"
    };
    if (p7(t)) return {
      projectName: Eye,
      tooltip: `${Eye} \xB7 Cloud`,
      locationName: "Cloud",
      locationIcon: "cloud"
    };
    const T = ztn(t, o),
      I = bDw(t);
    if (T.type === "repo" && hBe(T.repoUrls).length === 0) return t.usePrivateWorker !== !0 && I !== void 0 && !dOi(I) ? {
      projectName: I,
      tooltip: `${I} \xB7 Cloud`,
      locationName: "Cloud",
      locationIcon: "cloud"
    } : {
      projectName: Eye,
      tooltip: `${Eye} \xB7 Cloud`,
      locationName: "Cloud",
      locationIcon: "cloud"
    };
    const A = xye(T),
      P = oOC(T, p, A, d);
    if (t.usePrivateWorker === !0) {
      const j = tOC(t, n, i, r, s, a),
        $ = t.anyRepoPool === !0 && t.startTargetSelection === "environment" && I !== void 0 ? I : T.type === "repo" ? P : j ?? P;
      if (t.privateWorkerSource === "cursor-agent-worker-extension" && t.privateWorkspaceIdentifier !== void 0 && t.privateWorker !== void 0) {
        const Y = iOC(t, n, i, r),
          Q = JLC(Y, h),
          X = eOC(Y, h);
        return {
          projectName: $,
          tooltip: `${A} \xB7 ${X}`,
          locationName: Q,
          locationIcon: nOC(t, n, i, r)
        };
      }
      const H = t.privateWorker,
        W = H ? $Cs(t) : void 0,
        z = m5(t) || H?.repoLabel !== void 0 && W !== void 0 && OAt(H.repoLabel) === OAt(W.repoLabel),
        K = H && z ? jCs(H) : void 0;
      if (K) {
        const Y = K.workerLabel;
        return {
          projectName: $,
          tooltip: Y ? `${A} \xB7 ${Y}` : `${A} \xB7 ${K.fullLabel}`,
          locationName: Y ?? K.directoryLabel,
          locationIcon: "device-desktop"
        };
      }
      return typeof t.poolName == "string" && t.poolName.length > 0 ? {
        projectName: $,
        tooltip: `${A} \xB7 pool ${t.poolName}`,
        locationName: t.poolName,
        locationIcon: "server"
      } : {
        projectName: $,
        tooltip: `${A} \xB7 Shared`,
        locationName: "Pool",
        locationDetailName: "Shared",
        locationIcon: "server"
      };
    }
    const M = m5(t) || vOi(t),
      N = Gec(t, P, e),
      O = M || N === A ? P : N,
      U = M ? A : Gec(t, A, e);
    return I !== void 0 && T.type === "repo" ? {
      projectName: I,
      tooltip: `${I} \xB7 ${A}`,
      locationName: "Cloud",
      locationIcon: "cloud"
    } : {
      projectName: O,
      tooltip: U,
      locationName: "Cloud",
      locationIcon: "cloud"
    };
  }
  const f = ztn(t, o),
    g = f.type === "repo" ? xye(f) : void 0,
    _ = Vie(t) ? void 0 : lbc(t, n, i, r, s, a),
    b = c_(t.remoteAuthority),
    y = t.glassWorktreeMode === "fresh";
  if (ZHg(t)) {
    const T = QLC(t, n, i, r, l) ?? t,
      I = T !== t ? Yu_(T, p, n, i, r, s, o, a) : t.displayName || "Home",
      A = ztn(T, o),
      P = A.type === "repo" ? xye(A) : void 0,
      M = XHg({
        repoDisplayName: A.type === "repo" ? ubc(A, p, d) : void 0,
        workspaceNameFromPath: YHg(t.glassWorktreeInfo?.rootPath),
        fallbackName: I
      }),
      N = VBl({
        worktreeRootPath: t.glassWorktreeInfo?.rootPath,
        fallbackName: t.displayName
      });
    return {
      projectName: M,
      tooltip: P ?? _ ?? M,
      locationName: "Worktree",
      locationDetailName: N !== "Worktree" ? N : void 0,
      locationIcon: "fork"
    };
  }
  const S = y ? "fork" : ZLC(b),
    k = y ? "New Worktree" : cbc(b);
  if (t.glassWorktreeMode === "existing") {
    const T = _ ?? t.displayName ?? "Home";
    return {
      projectName: T,
      tooltip: g ?? _ ?? T,
      locationName: k,
      locationIcon: S
    };
  }
  let w = Yu_(t, p, n, i, r, s, o, a);
  return g && w === g && f.type === "repo" && (w = ubc(f, p, d)), f.type === "workspace" && _ && w !== _ && lOC(w, t.id.id, p) && (w = _), {
    projectName: w,
    tooltip: g ?? _ ?? w,
    locationName: k,
    locationIcon: S
  };
}
function ztn(t, e) {
  if (t.repoUrls && t.repoUrls.length > 0) {
    const i = t.repoUrls.map(cg).filter(Boolean);
    if (i.length > 0) {
      const [r, ...s] = i;
      return {
        type: "repo",
        repoUrls: [r, ...s]
      };
    }
  }
  if (!ru(t)) return hut(t);
  const n = e?.get(t.id.id);
  return n ? {
    type: "repo",
    repoUrls: [n]
  } : {
    type: "workspace",
    workspaceIdentifier: t.id
  };
}
var dbc = L({
  "project-selector-labels.js"() {
    "use strict";

    E(), S_(), Sd(), O_(), $X(), qG(), pBe(), UE(), VKe(), m7(), mm(), BX(), SL(), Iye(), bT(), Gtn();
  }
});
import { c as uOC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as TUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hbc(t) {
  const e = uOC(74),
    {
      disabled: n,
      environment: i,
      highlightQuery: r,
      ignoreSearch: s,
      indent: o,
      leadingIcon: a,
      onRemoveRecent: l,
      onSelectTarget: c,
      recentStartTargetSelection: u,
      selectedRuntimeMeta: d,
      searchValue: h,
      selectedTarget: p,
      selectedViaFold: f,
      showRepoTitleWithEnvironmentMeta: g,
      trailingTitleIcon: _
    } = t,
    b = n === void 0 ? !1 : n,
    y = s === void 0 ? !1 : s,
    S = o === void 0 ? !1 : o,
    k = a === void 0 ? "book" : a,
    w = f === void 0 ? !1 : f,
    T = g === void 0 ? !1 : g;
  let I;
  e[0] !== i ? (I = t4s({
    type: "environment",
    environment: i
  }), e[0] = i, e[1] = I) : I = e[1];
  const A = I;
  let P;
  e[2] !== A || e[3] !== u ? (P = A === void 0 || u !== "repos" ? A : {
    ...A,
    startTargetSelection: "repos"
  }, e[2] = A, e[3] = u, e[4] = P) : P = e[4];
  const M = P,
    N = d4s();
  let O;
  e[5] !== i || e[6] !== p || e[7] !== w ? (O = w || $c_(i, p), e[5] = i, e[6] = p, e[7] = w, e[8] = O) : O = e[8];
  const U = O;
  let j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se;
  if (e[9] !== b || e[10] !== i || e[11] !== r || e[12] !== y || e[13] !== S || e[14] !== k || e[15] !== l || e[16] !== c || e[17] !== h || e[18] !== U || e[19] !== d || e[20] !== N || e[21] !== T || e[22] !== M || e[23] !== _) {
    const ce = bUi(N, MPs(i)),
      ae = iee(i),
      de = R4i(i) ?? void 0,
      ue = T && de !== void 0 && ae.length > 0,
      pe = ue ? bUi(N, iVe(ae)) : void 0,
      me = U && d !== void 0 ? d : void 0,
      fe = ce;
    $ = WAt(fe, r, `${fe}-title`), re = me?.icon ?? _;
    const be = ue ? pe : void 0;
    se = me !== void 0 ? me.label : void 0;
    const ge = be !== void 0 ? `${fe} ${be}` : se !== void 0 ? `${fe} ${se}` : fe;
    let _e;
    e[39] !== b || e[40] !== c || e[41] !== M ? (_e = () => {
      !M || b || c(M);
    }, e[39] = b, e[40] = c, e[41] = M, e[42] = _e) : _e = e[42];
    const Ee = _e;
    let ye;
    e[43] !== ce || e[44] !== l || e[45] !== U ? (ye = l !== void 0 && !U ? TUi(c4s, {
      ariaLabel: `Remove ${ce} from recents`,
      onRemove: l
    }) : void 0, e[43] = ce, e[44] = l, e[45] = U, e[46] = ye) : ye = e[46];
    const Te = ye;
    let Ce;
    e[47] !== Te || e[48] !== U ? (Ce = Te !== void 0 || U ? TUi(Tu_, {
      removeButton: Te,
      showSelectedCheck: U
    }) : void 0, e[47] = Te, e[48] = U, e[49] = Ce) : Ce = e[49];
    const De = Ce;
    j = bC, H = be !== void 0 ? WAt(be, r, `${be}-subtitle`) : void 0, W = b || M === void 0, z = y, K = S, G = ge, e[50] !== k ? (Y = TUi($t, {
      name: k
    }), e[50] = k, e[51] = Y) : Y = e[51], Q = Ee, e[52] === Symbol.for("react.memo_cache_sentinel") ? (X = {
      "glass--default-marker": "glass--default-marker",
      $$css: !0
    }, e[52] = X) : X = e[52], ee = De, e[53] !== i || e[54] !== h ? (te = h ?? gUi(i), e[53] = i, e[54] = h, e[55] = te) : te = e[55], ie = b ? "Switch to single-select mode to choose an environment" : ue ? yu_({
      environmentName: de,
      fullRepoLabel: iVe(ae),
      repoUrls: ae
    }) : bu_(ae), e[9] = b, e[10] = i, e[11] = r, e[12] = y, e[13] = S, e[14] = k, e[15] = l, e[16] = c, e[17] = h, e[18] = U, e[19] = d, e[20] = N, e[21] = T, e[22] = M, e[23] = _, e[24] = j, e[25] = $, e[26] = H, e[27] = W, e[28] = z, e[29] = K, e[30] = G, e[31] = Y, e[32] = Q, e[33] = X, e[34] = ee, e[35] = te, e[36] = ie, e[37] = re, e[38] = se;
  } else j = e[24], $ = e[25], H = e[26], W = e[27], z = e[28], K = e[29], G = e[30], Y = e[31], Q = e[32], X = e[33], ee = e[34], te = e[35], ie = e[36], re = e[37], se = e[38];
  let oe;
  e[56] !== $ || e[57] !== re || e[58] !== se ? (oe = re !== void 0 || se !== void 0 ? TUi(X_c, {
    title: $,
    trailingIcon: re,
    trailingMeta: se
  }) : $, e[56] = $, e[57] = re, e[58] = se, e[59] = oe) : oe = e[59];
  let le;
  return e[60] !== j || e[61] !== H || e[62] !== W || e[63] !== z || e[64] !== K || e[65] !== G || e[66] !== Y || e[67] !== Q || e[68] !== X || e[69] !== ee || e[70] !== te || e[71] !== ie || e[72] !== oe ? (le = TUi(j, {
    description: H,
    disabled: W,
    ignoreSearch: z,
    indent: K,
    label: G,
    leading: Y,
    onSelect: Q,
    rootStyle: X,
    trailing: ee,
    value: te,
    tooltip: ie,
    children: oe
  }), e[60] = j, e[61] = H, e[62] = W, e[63] = z, e[64] = K, e[65] = G, e[66] = Y, e[67] = Q, e[68] = X, e[69] = ee, e[70] = te, e[71] = ie, e[72] = oe, e[73] = le) : le = e[73], le;
}
var pbc = L({
  "logical-environment-menu-item.react.js"() {
    "use strict";

    E(), Rt(), n7(), SL(), Htn(), Jme(), u4s(), s3e(), bT(), Gtn(), R4n();
  }
});
import { c as KPt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as yee, Fragment as dOC, jsxs as hOC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Xu_(t) {
  const e = KPt(5),
    {
      checked: n
    } = t,
    i = n ? "true" : void 0;
  let r;
  e[0] !== n ? (r = n ? yee($t, {
    name: "check",
    size: 10
  }) : null, e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = yee("span", {
    "aria-hidden": "true",
    "data-checked": i,
    "data-project-selector-checkbox": !0,
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-mkeg23 glass-1y0btm7 glass-1tjqsyf glass-1llxcgh glass-1bl94mz glass-70xvah glass-1qvfhqs glass-223p9e glass-71ewef glass-13hfx74 glass-83cp3h",
    children: r
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function _4s(t) {
  const e = KPt(57),
    {
      addedRepoKeys: n,
      icon: i,
      ignoreSearch: r,
      indent: s,
      inCloudMultiSelect: o,
      isSelected: a,
      onSelectOverride: l,
      onSelectTarget: c,
      onToggleCloudProject: u,
      repoTitleOnly: d,
      maxMultiRepoSelectionCount: h,
      selectedCloudRepoKeys: p,
      selectedTarget: f,
      template: g
    } = t,
    _ = i === void 0 ? "book" : i,
    b = r === void 0 ? !1 : r,
    y = s === void 0 ? !1 : s,
    S = d === void 0 ? !1 : d;
  let k, w, T, I, A, P, M, N, O, U, j;
  if (e[0] !== n || e[1] !== _ || e[2] !== b || e[3] !== o || e[4] !== y || e[5] !== a || e[6] !== h || e[7] !== S || e[8] !== p || e[9] !== f || e[10] !== g) {
    const Q = Y$(g);
    I = p.has(Q);
    let X;
    e[22] !== o || e[23] !== h || e[24] !== p || e[25] !== g ? (X = o ? Yec({
      selectedRepoKeys: p,
      template: g,
      maxMultiRepoSelectionCount: h
    }) : void 0, e[22] = o, e[23] = h, e[24] = p, e[25] = g, e[26] = X) : X = e[26], T = X, w = !o && (n?.has(Q) ?? !1), k = h4s, M = w, N = o ? !1 : void 0, O = w || T !== void 0, U = _, j = b, A = y, P = o ? I : a ?? (S ? DPs(f, Q) : tWg(g, f)), e[0] = n, e[1] = _, e[2] = b, e[3] = o, e[4] = y, e[5] = a, e[6] = h, e[7] = S, e[8] = p, e[9] = f, e[10] = g, e[11] = k, e[12] = w, e[13] = T, e[14] = I, e[15] = A, e[16] = P, e[17] = M, e[18] = N, e[19] = O, e[20] = U, e[21] = j;
  } else k = e[11], w = e[12], T = e[13], I = e[14], A = e[15], P = e[16], M = e[17], N = e[18], O = e[19], U = e[20], j = e[21];
  const $ = o ? I : void 0;
  let H;
  e[27] !== o || e[28] !== I ? (H = o ? yee(Xu_, {
    checked: I
  }) : void 0, e[27] = o, e[28] = I, e[29] = H) : H = e[29];
  let W;
  e[30] !== o || e[31] !== l || e[32] !== u || e[33] !== g ? (W = o ? () => u(g) : l, e[30] = o, e[31] = l, e[32] = u, e[33] = g, e[34] = W) : W = e[34];
  const z = !o;
  let K;
  e[35] !== w || e[36] !== T ? (K = T !== void 0 ? yee(to, {
    title: T
  }) : w ? yee(to, {
    title: "Already added"
  }) : void 0, e[35] = w, e[36] = T, e[37] = K) : K = e[37];
  const G = o && !y;
  let Y;
  return e[38] !== k || e[39] !== c || e[40] !== S || e[41] !== f || e[42] !== A || e[43] !== P || e[44] !== $ || e[45] !== H || e[46] !== W || e[47] !== z || e[48] !== K || e[49] !== G || e[50] !== M || e[51] !== N || e[52] !== O || e[53] !== U || e[54] !== j || e[55] !== g ? (Y = yee(k, {
    alreadyAdded: M,
    closeOnSelect: N,
    disabled: O,
    icon: U,
    ignoreSearch: j,
    indent: A,
    isSelected: P,
    checkboxChecked: $,
    leftAccessory: H,
    onSelectOverride: W,
    onSelectTarget: c,
    project: g,
    repoTitleOnly: S,
    selectedTarget: f,
    showCheckmark: z,
    tooltip: K,
    wideLeftSection: G
  }), e[38] = k, e[39] = c, e[40] = S, e[41] = f, e[42] = A, e[43] = P, e[44] = $, e[45] = H, e[46] = W, e[47] = z, e[48] = K, e[49] = G, e[50] = M, e[51] = N, e[52] = O, e[53] = U, e[54] = j, e[55] = g, e[56] = Y) : Y = e[56], Y;
}
function mbc(t) {
  const e = KPt(13),
    {
      environmentsLoading: n,
      ignoreSearch: i,
      indent: r,
      loadingLabel: s,
      logicalEnvironments: o,
      onSelectTarget: a,
      selectedTarget: l
    } = t,
    c = i === void 0 ? !1 : i,
    u = r === void 0 ? !1 : r,
    d = s === void 0 ? "Loading environments\u2026" : s;
  if (n && o.length === 0) {
    let p;
    return e[0] !== d ? (p = yee(Cl.LoadingState, {
      children: d
    }), e[0] = d, e[1] = p) : p = e[1], p;
  }
  let h;
  if (e[2] !== c || e[3] !== u || e[4] !== o || e[5] !== a || e[6] !== l) {
    let p;
    e[8] !== c || e[9] !== u || e[10] !== a || e[11] !== l ? (p = f => {
      const g = sdt(f);
      return yee(hbc, {
        environment: f,
        ignoreSearch: c,
        indent: u,
        leadingIcon: g ? "folders" : "folder",
        onSelectTarget: a,
        selectedTarget: l,
        showRepoTitleWithEnvironmentMeta: !g,
        trailingTitleIcon: g ? void 0 : L4n
      }, Lme(f));
    }, e[8] = c, e[9] = u, e[10] = a, e[11] = l, e[12] = p) : p = e[12], h = o.map(p), e[2] = c, e[3] = u, e[4] = o, e[5] = a, e[6] = l, e[7] = h;
  } else h = e[7];
  return h;
}
function Qu_(t) {
  const e = KPt(36),
    {
      addedRepoKeys: n,
      environmentsLoading: i,
      indent: r,
      ignoreSearch: s,
      logicalEnvironments: o,
      multiRepoSelectionMode: a,
      onSelectTarget: l,
      onToggleCloudProject: c,
      maxMultiRepoSelectionCount: u,
      selectedCloudRepoKeys: d,
      selectedTarget: h,
      templates: p
    } = t,
    f = r === void 0 ? !1 : r,
    g = s === void 0 ? !1 : s,
    _ = o1e() === "search",
    b = i && o.length === 0,
    y = _ && a && d.size > 0;
  if (!(p.length > 0 || y || !a && o.length > 0 || b)) {
    let I;
    return e[0] !== f ? (I = yee(a3e, {
      indent: f,
      children: "No repos"
    }), e[0] = f, e[1] = I) : I = e[1], I;
  }
  let k;
  e[2] !== i || e[3] !== g || e[4] !== f || e[5] !== o || e[6] !== a || e[7] !== l || e[8] !== _ || e[9] !== h || e[10] !== p.length ? (k = a ? null : yee(mbc, {
    environmentsLoading: i && (!_ || p.length === 0),
    ignoreSearch: g,
    indent: f,
    loadingLabel: "Loading repos\u2026",
    logicalEnvironments: o,
    onSelectTarget: l,
    selectedTarget: h
  }), e[2] = i, e[3] = g, e[4] = f, e[5] = o, e[6] = a, e[7] = l, e[8] = _, e[9] = h, e[10] = p.length, e[11] = k) : k = e[11];
  let w;
  if (e[12] !== n || e[13] !== g || e[14] !== f || e[15] !== u || e[16] !== a || e[17] !== l || e[18] !== c || e[19] !== d || e[20] !== h || e[21] !== p) {
    let I;
    e[23] !== n || e[24] !== g || e[25] !== f || e[26] !== u || e[27] !== a || e[28] !== l || e[29] !== c || e[30] !== d || e[31] !== h ? (I = A => yee(_4s, {
      addedRepoKeys: n,
      icon: "folder",
      ignoreSearch: g,
      indent: f,
      inCloudMultiSelect: a,
      onSelectTarget: l,
      onToggleCloudProject: c,
      repoTitleOnly: !0,
      maxMultiRepoSelectionCount: u,
      selectedCloudRepoKeys: d,
      selectedTarget: h,
      template: A
    }, HAt(A)), e[23] = n, e[24] = g, e[25] = f, e[26] = u, e[27] = a, e[28] = l, e[29] = c, e[30] = d, e[31] = h, e[32] = I) : I = e[32], w = p.map(I), e[12] = n, e[13] = g, e[14] = f, e[15] = u, e[16] = a, e[17] = l, e[18] = c, e[19] = d, e[20] = h, e[21] = p, e[22] = w;
  } else w = e[22];
  let T;
  return e[33] !== k || e[34] !== w ? (T = hOC(dOC, {
    children: [k, w]
  }), e[33] = k, e[34] = w, e[35] = T) : T = e[35], T;
}
function Zu_(t) {
  const e = KPt(9),
    {
      cloudProjects: n,
      enabled: i,
      multiRepoSelectionMode: r,
      noDivider: s,
      onSelectMultipleMode: o,
      onSelectSingleMode: a,
      requireTwoRepos: l
    } = t,
    c = i === void 0 ? !0 : i,
    u = s === void 0 ? !1 : s;
  if (!(c && (r || !(l === void 0 ? !0 : l) || rdt(n).length >= 2))) return null;
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = yee($t, {
    name: "folders"
  }), e[0] = p) : p = e[0];
  const f = u ? gbc.catalogToggleRowNoDivider : gbc.catalogToggleRow;
  let g;
  e[1] !== o || e[2] !== a ? (g = b => {
    b ? o() : a();
  }, e[1] = o, e[2] = a, e[3] = g) : g = e[3];
  let _;
  return e[4] !== r || e[5] !== u || e[6] !== f || e[7] !== g ? (_ = yee(Z_c, {
    checked: r,
    ignoreSearch: !0,
    leading: p,
    noDivider: u,
    value: $2.selectMultiple,
    rootStyle: f,
    switchVariant: "primary",
    onChange: g,
    children: "Select Multiple"
  }), e[4] = r, e[5] = u, e[6] = f, e[7] = g, e[8] = _) : _ = e[8], _;
}
function Ju_(t) {
  const e = KPt(2),
    {
      onDone: n
    } = t;
  let i;
  return e[0] !== n ? (i = yee(Fn, {
    onClick: n,
    onMouseDown: pOC,
    size: "sm",
    variant: "primary",
    children: "Done"
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function pOC(t) {
  t.preventDefault();
}
function fbc(t) {
  const e = KPt(23),
    {
      addedRepoKeys: n,
      hideLeadingDivider: i,
      ignoreSearch: r,
      inCloudMultiSelect: s,
      onSelectTarget: o,
      onToggleCloudProject: a,
      maxMultiRepoSelectionCount: l,
      selectedCloudRepoKeys: c,
      selectedCloudRows: u,
      selectedTarget: d
    } = t,
    h = i === void 0 ? !1 : i,
    p = r === void 0 ? !1 : r,
    f = u.length > 0;
  let g;
  if (e[0] !== n || e[1] !== p || e[2] !== l || e[3] !== o || e[4] !== a || e[5] !== c || e[6] !== u || e[7] !== d) {
    let b;
    e[9] !== n || e[10] !== p || e[11] !== l || e[12] !== o || e[13] !== a || e[14] !== c || e[15] !== d ? (b = y => yee(_4s, {
      addedRepoKeys: n,
      icon: "folder",
      ignoreSearch: p,
      inCloudMultiSelect: !0,
      onSelectTarget: o,
      onToggleCloudProject: a,
      repoTitleOnly: !0,
      maxMultiRepoSelectionCount: l,
      selectedCloudRepoKeys: c,
      selectedTarget: d,
      template: y
    }, HAt(y)), e[9] = n, e[10] = p, e[11] = l, e[12] = o, e[13] = a, e[14] = c, e[15] = d, e[16] = b) : b = e[16], g = u.map(b), e[0] = n, e[1] = p, e[2] = l, e[3] = o, e[4] = a, e[5] = c, e[6] = u, e[7] = d, e[8] = g;
  } else g = e[8];
  let _;
  return e[17] !== h || e[18] !== p || e[19] !== s || e[20] !== f || e[21] !== g ? (_ = yee(Su_, {
    emptyLabel: "No repos selected",
    hasRows: f,
    hideLeadingDivider: h,
    ignoreSearch: p,
    inMultiSelect: s,
    children: g
  }), e[17] = h, e[18] = p, e[19] = s, e[20] = f, e[21] = g, e[22] = _) : _ = e[22], _;
}
function mOC(t) {
  const e = KPt(15),
    {
      addedRepoKeys: n,
      cloudProjects: i,
      environmentsLoading: r,
      logicalEnvironments: s,
      multiRepoSelectionMode: o,
      onSelectTarget: a,
      onToggleCloudProject: l,
      maxMultiRepoSelectionCount: c,
      selectedCloudRepoKeys: u,
      selectedTarget: d
    } = t;
  let h;
  e[0] !== s ? (h = s.filter(sdt), e[0] = s, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== i ? (f = rdt(i), e[2] = i, e[3] = f) : f = e[3];
  const g = f;
  let _;
  return e[4] !== n || e[5] !== r || e[6] !== g || e[7] !== p || e[8] !== c || e[9] !== o || e[10] !== a || e[11] !== l || e[12] !== u || e[13] !== d ? (_ = yee(Qu_, {
    addedRepoKeys: n,
    environmentsLoading: r,
    logicalEnvironments: p,
    multiRepoSelectionMode: o,
    onSelectTarget: a,
    onToggleCloudProject: l,
    maxMultiRepoSelectionCount: c,
    selectedCloudRepoKeys: u,
    selectedTarget: d,
    templates: g
  }), e[4] = n, e[5] = r, e[6] = g, e[7] = p, e[8] = c, e[9] = o, e[10] = a, e[11] = l, e[12] = u, e[13] = d, e[14] = _) : _ = e[14], _;
}
var gbc,
  L4n,
  O4n = L({
    "cloud-catalog-list.react.js"() {
      "use strict";

      E(), Rt(), pbc(), SL(), Jme(), b7e(), Jdt(), s3e(), bT(), gbc = {
        catalogToggleRow: {
          kVAEAm: "glass-1n2onr6",
          k1K539: "glass-1vnbkiq",
          k5JduY: "glass-1s928wv",
          kwXMNM: "glass-1j6awrg",
          kLxBhq: "glass-t16qzi",
          k8Iv0R: "glass-j1y78o",
          kH8cDV: "glass-kuk3n6",
          k4zj60: "glass-cock1l",
          ks3ayO: "glass-dpb96d",
          kloYau: "glass-2q1x1w",
          $$css: !0
        },
        catalogToggleRowNoDivider: {
          kVAEAm: "glass-1n2onr6",
          k1K539: "glass-fynt6u",
          $$css: !0
        }
      }, L4n = yee($t, {
        color: "quaternary",
        name: "cloud",
        size: 14
      });
    }
  });
import { c as fOC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as gOC } from "./react-runtime/react/esm-index-production.js";
import { jsx as vOC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _OC(t) {
  const e = fOC(6),
    {
      blocked: n,
      children: i
    } = t,
    [r, s] = gOC(!1);
  r && n && s(!1);
  let o;
  e[0] !== n ? (o = c => {
    c && n || s(c);
  }, e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  return e[2] !== i || e[3] !== a || e[4] !== r ? (l = vOC(Cl.SubMenu, {
    onOpenChange: a,
    open: r,
    placement: "right-start",
    trigger: "hover",
    children: i
  }), e[2] = i, e[3] = a, e[4] = r, e[5] = l) : l = e[5], l;
}
var bOC = L({
  "project-selector-use-existing-submenu.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function vbc(t) {
  if (!(t === void 0 || t.type === "workspace" || t.usePrivateWorker !== !0 || t.privateWorker !== void 0)) return t.poolName?.trim() || void 0;
}
function ed_(t, e) {
  if (!(e === void 0 || vbc(t) !== e || t?.startTargetSelection === "environment")) return Xec(t);
}
function F4n(t) {
  if (!(t?.usePrivateWorker !== !0 || t.type !== "repoLessPool" && t.anyRepoPool !== !0)) return t.poolName?.trim() || void 0;
}
function td_(t, e) {
  return {
    ...t,
    usePrivateWorker: !0,
    poolName: e,
    anyRepoPool: !0
  };
}
function nd_(t, e) {
  return {
    ...yOC(t),
    usePrivateWorker: !0,
    poolName: e,
    anyRepoPool: !0
  };
}
function yOC(t) {
  if (t.type === "personal") {
    const o = t.repoUrl;
    return {
      type: "gitRepo",
      url: o,
      name: FC(o),
      ...(t.repoUrls !== void 0 ? {
        repoUrls: t.repoUrls
      } : {}),
      ...(t.transportRepoUrls !== void 0 ? {
        transportRepoUrls: t.transportRepoUrls
      } : {})
    };
  }
  if (t.type !== "workspace" && t.type !== "gitRepo") return t;
  const {
    logicalEnvironmentId: e,
    logicalEnvironmentName: n,
    logicalEnvironmentRepoConfig: i,
    cloudTargetKey: r,
    ...s
  } = t;
  return r === void 0 || r.startsWith(`${_Vt}:`) ? s : {
    ...s,
    cloudTargetKey: r
  };
}
function SOC(t) {
  return rdt(t).flatMap(e => {
    const n = c6n(e);
    return n.trim() ? [e.type === "gitRepo" ? e : {
      type: "gitRepo",
      url: n,
      name: FC(n)
    }] : [];
  });
}
var EUi = L({
  "any-repo-pool-repositories.js"() {
    "use strict";

    E(), fV(), i1(), SL();
  }
});
import { c as kOC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wOC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _bc(t) {
  const e = kOC(8),
    {
      ariaLabel: n,
      onEdit: i
    } = t,
    r = o1e() === "search";
  let s;
  e[0] !== i ? (s = d => {
    d.preventDefault(), d.stopPropagation(), i();
  }, e[0] = i, e[1] = s) : s = e[1];
  const o = s,
    a = COC,
    l = r && bbc.searchRoot;
  let c;
  e[2] !== l ? (c = [bbc.root, l], e[2] = l, e[3] = c) : c = e[3];
  let u;
  return e[4] !== n || e[5] !== o || e[6] !== c ? (u = wOC(Fn, {
    "aria-label": n,
    "data-project-selector-row-action": "edit",
    frame: "content",
    onClick: o,
    onMouseDown: a,
    rootStyle: c,
    size: "sm",
    variant: "text",
    children: "Edit"
  }), e[4] = n, e[5] = o, e[6] = c, e[7] = u) : u = e[7], u;
}
function COC(t) {
  t.preventDefault(), t.stopPropagation();
}
var bbc,
  ybc = L({
    "project-selector-edit-button.react.js"() {
      "use strict";

      E(), Rt(), b7e(), bbc = {
        root: {
          k1xSpc: "glass-3nfvp2",
          kmuXW: "glass-2lah0s",
          kLKAdn: "glass-493x5y",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-b6dno7",
          kZCmMZ: "glass-1c1uobl",
          kGuDYH: "glass-1wm8ruf",
          kLWn49: "glass-spwq11",
          kb6lSQ: "glass-14s4slr",
          k1ekBW: "glass-13b0p5u",
          kIyJzY: "glass-1mq3mr6 glass-12w9bfk",
          kIr0Dl: "glass-1ahifba glass-hj7x8a",
          kAMwcw: "glass-wji4o3",
          k33iCy: "glass-lshs6z glass-zebmpb",
          kSiTet: "glass-g01cxk glass-1wmkiqq glass-1szrgyu",
          kfzvcC: "glass-47corl glass-1rqw9uo",
          kMwMTN: "glass-19aaqeu glass-1dsx48b",
          $$css: !0
        },
        searchRoot: {
          k33iCy: "glass-lshs6z glass-9aocif",
          kSiTet: "glass-g01cxk glass-5lqhvd glass-1szrgyu",
          kfzvcC: "glass-47corl glass-1zpn3j",
          $$css: !0
        }
      };
    }
  });
import { c as TOC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as EOC, useState as IOC, useSyncExternalStore as xOC } from "./react-runtime/react/esm-index-production.js";
function id_(t, e) {
  if (e.length === 0) return t;
  const n = new Set(t.map(r => tf(wYt(r)))),
    i = [];
  for (const r of e) {
    const s = tf(r.url);
    n.has(s) || (n.add(s), i.push(r));
  }
  return i.length === 0 ? t : [...t, ...i];
}
function b4s(t) {
  const e = TOC(29),
    {
      cloudEnvService: n,
      searchQuery: i,
      enabled: r
    } = t,
    s = r === void 0 ? !0 : r;
  let o;
  e[0] !== n.data ? (o = N => {
    const O = n.data.onChange(N);
    return () => O.dispose();
  }, e[0] = n.data, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n.data.value ? (l = () => n.data.value, e[2] = n.data.value, e[3] = l) : l = e[3];
  const u = xOC(a, l);
  let d;
  e[4] !== s || e[5] !== i ? (d = s ? i?.trim() ?? "" : "", e[4] = s, e[5] = i, e[6] = d) : d = e[6];
  const h = d,
    [p, f] = IOC("");
  h.length === 0 && p.length > 0 && f("");
  let g, _;
  e[7] !== h ? (g = () => {
    if (h.length === 0) return;
    const N = setTimeout(() => f(h), JFs);
    return () => clearTimeout(N);
  }, _ = [h], e[7] = h, e[8] = g, e[9] = _) : (g = e[8], _ = e[9]), EOC(g, _);
  let b;
  e[10] !== u.gitRepoAuthEpoch || e[11] !== u.gitRepoCatalogGeneration || e[12] !== p ? (b = od_.search(p, u.gitRepoAuthEpoch, u.gitRepoCatalogGeneration), e[10] = u.gitRepoAuthEpoch, e[11] = u.gitRepoCatalogGeneration, e[12] = p, e[13] = b) : b = e[13];
  let y;
  e[14] !== n || e[15] !== p ? (y = N => {
    const {
      signal: O
    } = N;
    return n.listGitRepoEnvironmentTemplatesBySearch(p, {
      signal: O
    });
  }, e[14] = n, e[15] = p, e[16] = y) : y = e[16];
  const S = p.length > 0;
  let k;
  e[17] !== b || e[18] !== y || e[19] !== S ? (k = {
    queryKey: b,
    queryFn: y,
    enabled: S,
    staleTime: rd_
  }, e[17] = b, e[18] = y, e[19] = S, e[20] = k) : k = e[20];
  const {
      data: w,
      isPending: T
    } = em(k, b7),
    I = w === void 0 ? sd_ : w,
    A = u.gitRepoCatalogIncomplete;
  let P;
  e[21] !== p || e[22] !== T || e[23] !== h ? (P = D_c({
    liveSearchQuery: h,
    debouncedSearchQuery: p,
    searchPending: T
  }), e[21] = p, e[22] = T, e[23] = h, e[24] = P) : P = e[24];
  let M;
  return e[25] !== A || e[26] !== I || e[27] !== P ? (M = {
    hits: I,
    isSearching: P,
    catalogIncomplete: A
  }, e[25] = A, e[26] = I, e[27] = P, e[28] = M) : M = e[28], M;
}
var rd_,
  sd_,
  od_,
  y4s = L({
    "use-cloud-git-repo-search.react.js"() {
      "use strict";

      E(), xh(), S_(), n7(), t5n(), qPt(), rd_ = 3e4, sd_ = [], od_ = {
        search: (t, e, n) => ["cloud-git-repo-search", t, e, n]
      };
    }
  });
function AOC(t, e) {
  return rdt(t.flatMap(n => n.type === "cloud" ? [n.template] : [])).filter(n => e.has(Y$(n)));
}
function ad_({
  anyRepoPool: t = !1,
  localMultiSelectEnabled: e,
  localMultiSelectionMode: n,
  logicalEnvironments: i = S4s,
  multiRepoEnabled: r = !0,
  multiRepoSelectionMode: s,
  repositoryPoolName: o,
  selectedTarget: a,
  target: l
}) {
  const c = o !== void 0 && (t || F4n(a) === o),
    u = o === void 0 || c ? i : S4s,
    d = r && l.type === "cloud" && (o === void 0 || c),
    h = e && l.type === "local" && l.id === "local",
    p = d && s,
    f = h && n,
    g = p || f;
  return {
    inCloudMultiSelect: p,
    inLocalMultiSelect: f,
    inMultiSelect: g,
    logicalEnvironments: u,
    supportsLocalMultiSelect: h,
    supportsMultiSelect: d,
    triggerDisabled: (s || n) && !g
  };
}
function ld_(t) {
  return t.type === "cloud" ? "Search remote repos..." : t.id === "local" ? `Search ${UX()}...` : `Search ${t.name}...`;
}
function cd_(t) {
  return t.length > 0 && !/[\\/:]/.test(t);
}
function ud_(t, e) {
  const n = t.projects.flatMap(r => r.type === "cloud" ? [r.template] : []);
  if (e !== void 0) return SOC(n).map(r => ({
    type: "cloud",
    template: r
  }));
  const i = new Set(rdt(n));
  return t.projects.filter(r => r.type !== "cloud" || i.has(r.template));
}
function ROC(t, e, n) {
  return t.type === "local" && e && n.length === 0 ? 1 : 2;
}
function POC({
  projects: t,
  providerHits: e,
  originHits: n,
  originReposEnabled: i,
  preferredRepoSource: r
}) {
  const s = t.flatMap(u => u.type === "cloud" ? [u.template] : []),
    {
      listed: o,
      appended: a
    } = rxv({
      listedProjects: s,
      providerHits: e,
      originHits: n,
      originReposEnabled: i,
      preferredRepoSource: r
    });
  if (a.length === 0 && o.every((u, d) => u === s[d])) return {
    projects: t,
    searchHitTemplates: a
  };
  let l = 0;
  return {
    projects: [...t.flatMap(u => {
      if (u.type !== "cloud") return [u];
      const d = o[l++];
      return d === void 0 ? [] : [d === u.template ? u : {
        type: "cloud",
        template: d
      }];
    }), ...a.map(u => ({
      type: "cloud",
      template: u
    }))],
    searchHitTemplates: a
  };
}
function dd_({
  logicalEnvironments: t,
  searchedEnvironments: e,
  query: n
}) {
  if (n.length === 0 || e.length === 0) return lxv(t, n);
  const i = new Set(t.map(Lme)),
    r = t.slice();
  for (const s of e) {
    const o = Lme(s);
    i.has(o) || (i.add(o), r.push(s));
  }
  return lxv(r, n);
}
function MOC(t) {
  const e = t.listedProjectCount === 0 && t.listedEnvironmentCount === 0;
  return t.reposSearching === !0 || t.environmentsSearching === !0 && (e || t.environmentsLoading !== !0) || t.environmentsLoading === !0 && e || t.catalogPending === !0 && t.listedProjectCount === 0;
}
function hd_(t, e, n, i) {
  if (e.length === 0) return !0;
  const r = t.type === "cloud" ? [iVe(yU(t.template)), VHg(t.template), ...yU(t.template)] : [Eh(t.project.workspaceIdentifier) ? RF(t.project.workspaceIdentifier) : XCs(t.project, n, i) ?? t.project.name];
  return dxv(r.map(s => s.toLowerCase()), e.toLowerCase());
}
function IUi(t) {
  switch (t.kind) {
    case "select-multiple":
      return $2.selectMultiple;
    case "selected-cloud":
    case "cloud":
      return E4n(t.template);
    case "selected-local":
    case "workspace":
      return a4s(t.project);
    case "environment":
      return gUi(t.environment);
    case "create-folder":
      return $2.createFolder(t.name);
    case "open-folder":
      return $2.openFolder;
    case "open-ssh-folder":
      return $2.openSshFolder;
    case "local-done":
      return $2.localMultiSelectDone;
    case "cloud-done":
      return $2.cloudMultiSelectDone;
    default:
      return t;
  }
}
function pd_(t) {
  return t.kind === "open-folder" || t.kind === "open-ssh-folder" || t.kind === "local-done" || t.kind === "cloud-done";
}