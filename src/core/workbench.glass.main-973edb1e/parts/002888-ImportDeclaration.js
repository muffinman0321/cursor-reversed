import { c as T4s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as E6C } from "./react-runtime/react/esm-index-production.js";
import { jsx as H2, Fragment as I6C, jsxs as E4s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ad_(t) {
  const e = T4s(13),
    {
      disabled: n,
      match: i,
      onCloneRepo: r
    } = t;
  let s;
  e[0] !== i.repositoryUrl || e[1] !== r ? (s = () => {
    r?.(i.repositoryUrl);
  }, e[0] = i.repositoryUrl, e[1] = r, e[2] = s) : s = e[2];
  const o = s,
    a = n || r === void 0;
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = H2($t, {
    name: "book"
  }), e[3] = l) : l = e[3];
  let c;
  e[4] !== i.repositoryUrl ? (c = $2.gitClone(i.repositoryUrl), e[4] = i.repositoryUrl, e[5] = c) : c = e[5];
  let u;
  e[6] !== i.repositoryLabel ? (u = H2(Cl.TextItem, {
    subtitle: i.repositoryLabel,
    title: "Clone Repository"
  }), e[6] = i.repositoryLabel, e[7] = u) : u = e[7];
  let d;
  return e[8] !== o || e[9] !== a || e[10] !== c || e[11] !== u ? (d = H2(bC, {
    disabled: a,
    ignoreSearch: !0,
    label: "Clone Repository",
    leading: l,
    onSelect: o,
    value: c,
    children: u
  }), e[8] = o, e[9] = a, e[10] = c, e[11] = u, e[12] = d) : d = e[12], d;
}
function Rd_(t) {
  const e = T4s(21),
    {
      disabled: n,
      match: i,
      onSelectTarget: r,
      selectedTarget: s
    } = t,
    o = n === void 0 ? !1 : n;
  let a;
  e[0] !== o || e[1] !== i.target || e[2] !== r ? (a = () => {
    o || r(i.target);
  }, e[0] = o, e[1] = i.target, e[2] = r, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== i.project || e[5] !== s ? (c = uut(i.project, s), e[4] = i.project, e[5] = s, e[6] = c) : c = e[6];
  const u = c,
    d = i.displayPath;
  let h;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = H2($t, {
    name: "folder"
  }), e[7] = h) : h = e[7];
  let p;
  e[8] !== u ? (p = u ? H2($t, {
    name: "check"
  }) : void 0, e[8] = u, e[9] = p) : p = e[9];
  let f;
  e[10] !== i.project.id ? (f = $2.localFolder(i.project.id), e[10] = i.project.id, e[11] = f) : f = e[11];
  let g;
  e[12] !== i.displayPath ? (g = H2(Cl.TextItem, {
    inline: !0,
    title: i.displayPath
  }), e[12] = i.displayPath, e[13] = g) : g = e[13];
  let _;
  return e[14] !== o || e[15] !== l || e[16] !== i.displayPath || e[17] !== p || e[18] !== f || e[19] !== g ? (_ = H2(bC, {
    disabled: o,
    ignoreSearch: !0,
    label: d,
    leading: h,
    onSelect: l,
    trailing: p,
    value: f,
    children: g
  }), e[14] = o, e[15] = l, e[16] = i.displayPath, e[17] = p, e[18] = f, e[19] = g, e[20] = _) : _ = e[20], _;
}
function x6C(t) {
  const e = T4s(15),
    {
      busy: n,
      disabled: i,
      creatable: r,
      onCreate: s
    } = t,
    o = i === void 0 ? !1 : i;
  let a;
  e[0] !== n || e[1] !== r || e[2] !== o || e[3] !== s ? (a = () => {
    o || n || s === void 0 || s(r);
  }, e[0] = n, e[1] = r, e[2] = o, e[3] = s, e[4] = a) : a = e[4];
  const l = a,
    c = o || n || s === void 0;
  let u;
  e[5] !== n ? (u = n ? H2($t, {
    modifier: "spin",
    name: "loading"
  }) : H2($t, {
    name: "folder-plus"
  }), e[5] = n, e[6] = u) : u = e[6];
  let d;
  e[7] !== r.uri ? (d = $2.createFolder(r.uri.toString()), e[7] = r.uri, e[8] = d) : d = e[8];
  let h;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (h = H2(Cl.TextItem, {
    inline: !0,
    title: "Create and initialize git repo"
  }), e[9] = h) : h = e[9];
  let p;
  return e[10] !== l || e[11] !== c || e[12] !== u || e[13] !== d ? (p = H2(bC, {
    closeOnSelect: !1,
    disabled: c,
    ignoreSearch: !0,
    label: "Create and initialize git repo",
    leading: u,
    onSelect: l,
    value: d,
    children: h
  }), e[10] = l, e[11] = c, e[12] = u, e[13] = d, e[14] = p) : p = e[14], p;
}
function A6C(t) {
  const e = T4s(81),
    {
      searchResults: n,
      hasAnyResults: i,
      searchPending: r,
      gitCloneUrlMatch: s,
      highlightQuery: o,
      multiRepoSelectionMode: a,
      localMultiSelectionMode: l,
      onCloneRepo: c,
      onToggleCloudProject: u,
      maxMultiRepoSelectionCount: d,
      selectedCloudRepoKeys: h,
      onSelectTarget: p,
      newProjectAvailable: f,
      pendingNewProject: g,
      selectedTarget: _,
      localFolderMatchState: b,
      onCreateLocalFolder: y,
      pendingCreateUri: S,
      createError: k,
      creatableHiddenUri: w,
      parentSearchRows: T
    } = t,
    I = r === void 0 ? !1 : r,
    A = f === void 0 ? !1 : f,
    P = o1e(),
    M = a || l;
  let N;
  e[0] !== a || e[1] !== h || e[2] !== _ ? (N = a ? h : Xec(_), e[0] = a, e[1] = h, e[2] = _, e[3] = N) : N = e[3];
  const O = N;
  let U;
  e[4] !== k || e[5] !== M || e[6] !== y || e[7] !== S ? (U = X => {
    const ee = X.uri.toString(),
      te = S === ee,
      ie = S !== void 0 && !te,
      re = k?.uri === ee ? k.message : void 0;
    return E4s(I6C, {
      children: [H2(x6C, {
        busy: te,
        creatable: X,
        disabled: M || ie,
        onCreate: y
      }), re !== void 0 ? H2(a3e, {
        children: re
      }) : null]
    });
  }, e[4] = k, e[5] = M, e[6] = y, e[7] = S, e[8] = U) : U = e[8];
  const j = U;
  let $;
  e[9] !== o || e[10] !== M || e[11] !== l || e[12] !== d || e[13] !== a || e[14] !== A || e[15] !== p || e[16] !== u || e[17] !== g || e[18] !== O || e[19] !== _ ? ($ = X => {
    if (X.type === "no-repo") return H2(bC, {
      disabled: M,
      ignoreSearch: !0,
      leading: H2($t, {
        name: GHg(A)
      }),
      value: $2.noRepo,
      onSelect: () => {
        p(mN(jNn));
      },
      trailing: UBl({
        newProjectAvailable: A,
        pendingNewProject: g,
        emptyWindowTargetSelected: uut(jNn, _)
      }) ? H2($t, {
        name: "check"
      }) : void 0,
      children: BBl(A)
    }, "no-repo");
    if (X.type === "workspace") return H2(y7e, {
      disabled: M,
      highlightQuery: o,
      icon: kOi(X.project),
      ignoreSearch: !0,
      isSelected: uut(X.project, _),
      onSelectTarget: p,
      project: X.project
    }, X.project.id);
    if (X.type === "logical-environment") return H2(hbc, {
      disabled: M,
      environment: X.environment,
      highlightQuery: o,
      ignoreSearch: !0,
      leadingIcon: sdt(X.environment) ? "folders" : "folder",
      onSelectTarget: p,
      selectedTarget: _,
      showRepoTitleWithEnvironmentMeta: !sdt(X.environment),
      trailingTitleIcon: L4n
    }, Lme(X.environment));
    const ee = a ? Yec({
      selectedRepoKeys: O,
      template: X.template,
      maxMultiRepoSelectionCount: d
    }) : void 0;
    return H2(h4s, {
      closeOnSelect: a ? !1 : void 0,
      disabled: l || ee !== void 0,
      highlightQuery: o,
      icon: "folder",
      ignoreSearch: !0,
      isSelected: a ? O.has(Y$(X.template)) : DPs(_, Y$(X.template)),
      checkboxChecked: a ? O.has(Y$(X.template)) : void 0,
      leftAccessory: a ? H2("span", {
        "aria-hidden": "true",
        "data-checked": O.has(Y$(X.template)) ? "true" : void 0,
        "data-project-selector-checkbox": !0,
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-mkeg23 glass-1y0btm7 glass-1tjqsyf glass-1llxcgh glass-1bl94mz glass-70xvah glass-1qvfhqs glass-223p9e glass-71ewef glass-13hfx74 glass-83cp3h",
        children: O.has(Y$(X.template)) ? H2($t, {
          name: "check",
          size: 10
        }) : null
      }) : void 0,
      onSelectOverride: a ? () => u(X.template) : void 0,
      onSelectTarget: p,
      project: X.template,
      repoTitleOnly: !0,
      selectedTarget: _,
      showCheckmark: !a,
      tooltip: ee !== void 0 ? H2(to, {
        title: ee
      }) : void 0,
      trailingTitleIcon: L4n,
      wideLeftSection: a
    }, HAt(X.template));
  }, e[9] = o, e[10] = M, e[11] = l, e[12] = d, e[13] = a, e[14] = A, e[15] = p, e[16] = u, e[17] = g, e[18] = O, e[19] = _, e[20] = $) : $ = e[20];
  const H = $;
  if (T !== void 0) {
    let X, ee, te, ie;
    if (e[21] !== M || e[22] !== P || e[23] !== b || e[24] !== c || e[25] !== p || e[26] !== T || e[27] !== j || e[28] !== H || e[29] !== _) {
      ie = Symbol.for("react.early_return_sentinel");
      e: {
        const se = Wtn(T, "search");
        if (se.length === 0) {
          if (b.status === "checking") {
            ie = null;
            break e;
          }
          if (P === "search" && Wtn(T, "pinned").length === 0) {
            ie = null;
            break e;
          }
          let le;
          e[34] === Symbol.for("react.memo_cache_sentinel") ? (le = H2(a3e, {
            children: "No results found"
          }), e[34] = le) : le = e[34], ie = le;
          break e;
        }
        X = WF, ee = !0;
        let oe;
        e[35] !== M || e[36] !== c || e[37] !== p || e[38] !== j || e[39] !== H || e[40] !== _ ? (oe = le => {
          switch (le.kind) {
            case "git-clone":
              return H2(Ad_, {
                disabled: M,
                match: le.match,
                onCloneRepo: c
              }, le.value);
            case "local-folder":
              return H2(Rd_, {
                disabled: M,
                match: le.match,
                onSelectTarget: p,
                selectedTarget: _
              }, le.value);
            case "create-folder":
              return H2(E6C, {
                children: j(le.creatable)
              }, le.value);
            case "search-result":
              return H(le.result);
            default:
              return le;
          }
        }, e[35] = M, e[36] = c, e[37] = p, e[38] = j, e[39] = H, e[40] = _, e[41] = oe) : oe = e[41], te = se.map(oe);
      }
      e[21] = M, e[22] = P, e[23] = b, e[24] = c, e[25] = p, e[26] = T, e[27] = j, e[28] = H, e[29] = _, e[30] = X, e[31] = ee, e[32] = te, e[33] = ie;
    } else X = e[30], ee = e[31], te = e[32], ie = e[33];
    if (ie !== Symbol.for("react.early_return_sentinel")) return ie;
    let re;
    return e[42] !== X || e[43] !== ee || e[44] !== te ? (re = H2(X, {
      noDivider: ee,
      children: te
    }), e[42] = X, e[43] = ee, e[44] = te, e[45] = re) : re = e[45], re;
  }
  let W;
  e[46] !== s || e[47] !== M || e[48] !== c ? (W = s !== void 0 && c !== void 0 ? H2(Ad_, {
    disabled: M,
    match: s,
    onCloneRepo: c
  }) : null, e[46] = s, e[47] = M, e[48] = c, e[49] = W) : W = e[49];
  const z = W;
  let K;
  e[50] !== w || e[51] !== b.creatable || e[52] !== b.status || e[53] !== y || e[54] !== j ? (K = b.status === "creatable" && y !== void 0 && w !== b.creatable.uri.toString() ? j(b.creatable) : null, e[50] = w, e[51] = b.creatable, e[52] = b.status, e[53] = y, e[54] = j, e[55] = K) : K = e[55];
  const G = K;
  if (!i) {
    if (I && s === void 0 && b.status !== "matched" && b.status !== "creatable") {
      let X;
      return e[56] === Symbol.for("react.memo_cache_sentinel") ? (X = H2(Cl.LoadingState, {
        children: "Loading environments\u2026"
      }), e[56] = X) : X = e[56], X;
    }
    switch (b.status) {
      case "matched":
        {
          let X;
          e[57] !== M || e[58] !== b.match || e[59] !== p || e[60] !== _ ? (X = H2(Rd_, {
            disabled: M,
            match: b.match,
            onSelectTarget: p,
            selectedTarget: _
          }), e[57] = M, e[58] = b.match, e[59] = p, e[60] = _, e[61] = X) : X = e[61];
          let ee;
          return e[62] !== z || e[63] !== X ? (ee = E4s(WF, {
            noDivider: !0,
            children: [z, X]
          }), e[62] = z, e[63] = X, e[64] = ee) : ee = e[64], ee;
        }
      case "creatable":
        {
          let X;
          return e[65] !== z || e[66] !== G ? (X = z !== null || G !== null ? E4s(WF, {
            noDivider: !0,
            children: [z, G]
          }) : H2(a3e, {
            children: "No results found"
          }), e[65] = z, e[66] = G, e[67] = X) : X = e[67], X;
        }
      case "checking":
        {
          let X;
          return e[68] !== z ? (X = z !== null ? H2(WF, {
            noDivider: !0,
            children: z
          }) : null, e[68] = z, e[69] = X) : X = e[69], X;
        }
      case "idle":
      case "no-match":
        {
          let X;
          return e[70] !== z ? (X = z !== null ? H2(WF, {
            noDivider: !0,
            children: z
          }) : H2(a3e, {
            children: "No results found"
          }), e[70] = z, e[71] = X) : X = e[71], X;
        }
      default:
        return b;
    }
  }
  let Y;
  if (e[72] !== H || e[73] !== n) {
    let X;
    e[75] !== H ? (X = ee => H(ee), e[75] = H, e[76] = X) : X = e[76], Y = n.map(X), e[72] = H, e[73] = n, e[74] = Y;
  } else Y = e[74];
  let Q;
  return e[77] !== z || e[78] !== G || e[79] !== Y ? (Q = E4s(WF, {
    noDivider: !0,
    children: [z, Y, G]
  }), e[77] = z, e[78] = G, e[79] = Y, e[80] = Q) : Q = e[80], Q;
}
var R6C = L({
  "project-selector-search-results.react.js"() {
    "use strict";

    E(), Rt(), O4n(), pbc(), SL(), b7e(), Jme(), Jdt(), Iye(), s3e(), bT();
  }
});
import { c as P6C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Pd_, Fragment as M6C, jsxs as D6C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Md_(t) {
  const e = P6C(66),
    {
      model: n,
      topContent: i,
      addedRepoKeys: r,
      addedWorkspaceIds: s,
      includeSingleRepoLogicalEnvironments: o,
      onCloneRepo: a,
      onConnectSsh: l,
      onOpenFolder: c,
      pendingNewProject: u,
      targetScope: d
    } = t,
    p = o1e() === "search" ? n.parentSearchRows : void 0;
  let f;
  e[0] !== r || e[1] !== s || e[2] !== o || e[3] !== n.creatableHiddenUri || e[4] !== n.createError || e[5] !== n.effectiveCloudProjects || e[6] !== n.effectiveLocalMultiSelectionMode || e[7] !== n.emptyWindowChoice || e[8] !== n.environmentsLoading || e[9] !== n.environmentsSearching || e[10] !== n.flyoutFolderCreateError || e[11] !== n.flyoutFolderCreatePending || e[12] !== n.gitCloneUrlMatch || e[13] !== n.handleCloudMultiSelectDone || e[14] !== n.handleCreateFlyoutFolderVoid || e[15] !== n.handleCreateLocalFolder || e[16] !== n.handleCreateLocalWorkspace || e[17] !== n.handleEnterEditWorkspacePicker || e[18] !== n.handleLocalSelectMultipleMode || e[19] !== n.handleLocalSelectSingleMode || e[20] !== n.handleLocalWorkspaceNameChange || e[21] !== n.handleRemoveRecentCloudProject || e[22] !== n.handleRemoveRecentLogicalEnvironment || e[23] !== n.handleRemoveRecentWorkspaceProject || e[24] !== n.handleSelectMultipleMode || e[25] !== n.handleSelectSingleMode || e[26] !== n.handleSelectTargetFromMenu || e[27] !== n.handleToggleCloudProject || e[28] !== n.handleToggleLocalProject || e[29] !== n.hasAnyResults || e[30] !== n.hasSearchQuery || e[31] !== n.highlightQuery || e[32] !== n.isLoadingGitRepoProjects || e[33] !== n.localCanCreate || e[34] !== n.localCreateError || e[35] !== n.localFallbackWorkspaceName || e[36] !== n.localFolderCreationEnabled || e[37] !== n.localFolderMatchState || e[38] !== n.localFolderProjectIds || e[39] !== n.localMultiSelectEnabled || e[40] !== n.localMultiSelectedIds || e[41] !== n.localSourcesEnabled || e[42] !== n.localWorkspaceName || e[43] !== n.logicalEnvironments || e[44] !== n.maxMultiRepoSelectionCount || e[45] !== n.multiRepoEnabled || e[46] !== n.multiRepoSelectedRepoKeys || e[47] !== n.multiRepoSelectionMode || e[48] !== n.newProjectAvailable || e[49] !== n.originReposSearchOnly || e[50] !== n.pendingCreateUri || e[51] !== n.recentEntries || e[52] !== n.searchFirstRepoPickerEnabled || e[53] !== n.searchResults || e[54] !== n.selectedTargetForMenuSelection || e[55] !== n.workspaceProjects || e[56] !== a || e[57] !== l || e[58] !== c || e[59] !== p || e[60] !== u || e[61] !== d ? (f = n.hasSearchQuery ? Pd_(A6C, {
    creatableHiddenUri: n.creatableHiddenUri,
    createError: n.createError,
    gitCloneUrlMatch: n.gitCloneUrlMatch,
    hasAnyResults: n.hasAnyResults,
    highlightQuery: n.highlightQuery,
    searchPending: n.environmentsSearching,
    localFolderMatchState: n.localFolderMatchState,
    localMultiSelectionMode: n.effectiveLocalMultiSelectionMode,
    multiRepoSelectionMode: n.multiRepoSelectionMode,
    newProjectAvailable: n.newProjectAvailable,
    onCloneRepo: n.localSourcesEnabled ? a : void 0,
    onCreateLocalFolder: n.localFolderCreationEnabled ? n.handleCreateLocalFolder : void 0,
    onSelectTarget: n.handleSelectTargetFromMenu,
    onToggleCloudProject: n.handleToggleCloudProject,
    pendingCreateUri: n.pendingCreateUri,
    parentSearchRows: p,
    pendingNewProject: u,
    searchResults: n.searchResults,
    maxMultiRepoSelectionCount: n.maxMultiRepoSelectionCount,
    selectedCloudRepoKeys: n.multiRepoSelectedRepoKeys,
    selectedTarget: n.selectedTargetForMenuSelection
  }) : Pd_(p6C, {
    addedRepoKeys: r,
    addedWorkspaceIds: s,
    cloudProjects: n.effectiveCloudProjects,
    emptyWindowChoice: n.emptyWindowChoice,
    flyoutFolderCreateError: n.flyoutFolderCreateError,
    flyoutFolderCreatePending: n.flyoutFolderCreatePending,
    localCanCreate: n.localCanCreate,
    localCreateError: n.localCreateError,
    localFallbackWorkspaceName: n.localFallbackWorkspaceName,
    localMultiSelectEnabled: n.localMultiSelectEnabled,
    localMultiSelectableIds: n.localFolderProjectIds,
    localMultiSelectedIds: n.localMultiSelectedIds,
    localMultiSelectionMode: n.effectiveLocalMultiSelectionMode,
    localWorkspaceName: n.localWorkspaceName,
    includeSingleRepoLogicalEnvironments: o,
    catalogPending: n.isLoadingGitRepoProjects,
    searchFirstRepoPicker: n.searchFirstRepoPickerEnabled,
    originReposSearchOnly: n.originReposSearchOnly,
    environmentsLoading: n.environmentsLoading,
    logicalEnvironments: n.logicalEnvironments,
    multiRepoEnabled: n.multiRepoEnabled,
    multiRepoSelectionMode: n.multiRepoSelectionMode,
    onCloudMultiSelectDone: n.handleCloudMultiSelectDone,
    onCreateLocalWorkspace: n.handleCreateLocalWorkspace,
    onEditMultiRootWorkspace: n.localMultiSelectEnabled ? n.handleEnterEditWorkspacePicker : void 0,
    onConnectSsh: n.localSourcesEnabled ? l : void 0,
    onCreateFlyoutFolder: n.localFolderCreationEnabled ? n.handleCreateFlyoutFolderVoid : void 0,
    onLocalSelectMultipleMode: n.handleLocalSelectMultipleMode,
    onLocalSelectSingleMode: n.handleLocalSelectSingleMode,
    onLocalWorkspaceNameChange: n.handleLocalWorkspaceNameChange,
    onOpenFolder: n.localSourcesEnabled ? c : void 0,
    onSelectMultipleMode: n.handleSelectMultipleMode,
    onSelectSingleMode: n.handleSelectSingleMode,
    onSelectTarget: n.handleSelectTargetFromMenu,
    onRemoveRecentCloudProject: n.handleRemoveRecentCloudProject,
    onRemoveRecentLogicalEnvironment: n.handleRemoveRecentLogicalEnvironment,
    onRemoveRecentWorkspaceProject: n.handleRemoveRecentWorkspaceProject,
    onToggleCloudProject: n.handleToggleCloudProject,
    onToggleLocalProject: n.handleToggleLocalProject,
    parentSearchRows: p,
    newProjectAvailable: n.newProjectAvailable,
    pendingNewProject: u,
    recentEntries: n.recentEntries,
    maxMultiRepoSelectionCount: n.maxMultiRepoSelectionCount,
    selectedCloudRepoKeys: n.multiRepoSelectedRepoKeys,
    selectedTarget: n.selectedTargetForMenuSelection,
    targetScope: d,
    workspaceProjects: n.workspaceProjects
  }), e[0] = r, e[1] = s, e[2] = o, e[3] = n.creatableHiddenUri, e[4] = n.createError, e[5] = n.effectiveCloudProjects, e[6] = n.effectiveLocalMultiSelectionMode, e[7] = n.emptyWindowChoice, e[8] = n.environmentsLoading, e[9] = n.environmentsSearching, e[10] = n.flyoutFolderCreateError, e[11] = n.flyoutFolderCreatePending, e[12] = n.gitCloneUrlMatch, e[13] = n.handleCloudMultiSelectDone, e[14] = n.handleCreateFlyoutFolderVoid, e[15] = n.handleCreateLocalFolder, e[16] = n.handleCreateLocalWorkspace, e[17] = n.handleEnterEditWorkspacePicker, e[18] = n.handleLocalSelectMultipleMode, e[19] = n.handleLocalSelectSingleMode, e[20] = n.handleLocalWorkspaceNameChange, e[21] = n.handleRemoveRecentCloudProject, e[22] = n.handleRemoveRecentLogicalEnvironment, e[23] = n.handleRemoveRecentWorkspaceProject, e[24] = n.handleSelectMultipleMode, e[25] = n.handleSelectSingleMode, e[26] = n.handleSelectTargetFromMenu, e[27] = n.handleToggleCloudProject, e[28] = n.handleToggleLocalProject, e[29] = n.hasAnyResults, e[30] = n.hasSearchQuery, e[31] = n.highlightQuery, e[32] = n.isLoadingGitRepoProjects, e[33] = n.localCanCreate, e[34] = n.localCreateError, e[35] = n.localFallbackWorkspaceName, e[36] = n.localFolderCreationEnabled, e[37] = n.localFolderMatchState, e[38] = n.localFolderProjectIds, e[39] = n.localMultiSelectEnabled, e[40] = n.localMultiSelectedIds, e[41] = n.localSourcesEnabled, e[42] = n.localWorkspaceName, e[43] = n.logicalEnvironments, e[44] = n.maxMultiRepoSelectionCount, e[45] = n.multiRepoEnabled, e[46] = n.multiRepoSelectedRepoKeys, e[47] = n.multiRepoSelectionMode, e[48] = n.newProjectAvailable, e[49] = n.originReposSearchOnly, e[50] = n.pendingCreateUri, e[51] = n.recentEntries, e[52] = n.searchFirstRepoPickerEnabled, e[53] = n.searchResults, e[54] = n.selectedTargetForMenuSelection, e[55] = n.workspaceProjects, e[56] = a, e[57] = l, e[58] = c, e[59] = p, e[60] = u, e[61] = d, e[62] = f) : f = e[62];
  let g;
  return e[63] !== f || e[64] !== i ? (g = D6C(M6C, {
    children: [i, f]
  }), e[63] = f, e[64] = i, e[65] = g) : g = e[65], g;
}
var Dd_ = L({
  "project-selector-menu-rows.react.js"() {
    "use strict";

    E(), xd_(), b7e(), R6C();
  }
});
import { c as N6C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ebc() {
  const t = N6C(2),
    e = Qe(Fy);
  let n;
  t[0] !== e.cachedServerConfig.backgroundComposerConfig?.maxMultiRepoEnvironmentRepos ? (n = () => {
    const r = e.cachedServerConfig.backgroundComposerConfig?.maxMultiRepoEnvironmentRepos;
    return r !== void 0 && r > 0 ? r : void 0;
  }, t[0] = e.cachedServerConfig.backgroundComposerConfig?.maxMultiRepoEnvironmentRepos, t[1] = n) : n = t[1];
  const i = n;
  return Lp(e.onDidRefreshServerConfig, i);
}
var Ibc = L({
  "use-max-multi-repo-environment-repos.react.js"() {
    "use strict";

    E(), Lk(), vme(), Nc();
  }
});
import { useCallback as L6C } from "./react-runtime/react/esm-index-production.js";
function PUi(t) {
  const e = Qe(XS),
    n = Qe(hEe),
    i = zu(n.busy),
    r = _l(T2t),
    s = L6C(async () => {
      if (t.onStarted?.(), r) {
        await n.startGithubConnectFlow({
          source: t.source,
          githubRepo: t.githubRepo,
          gheApplication: t.gheApplication,
          forceOauth: t.forceOauth
        });
        return;
      }
      await e.openGithubConnectUrl();
    }, [e, r, n, t.forceOauth, t.gheApplication, t.githubRepo, t.onStarted, t.source]);
  return {
    busy: i,
    directEnabled: r,
    connect: s
  };
}
var MUi = L({
    "use-glass-github-connect-action.react.js"() {
      "use strict";

      E(), mI(), aYe(), pu(), kd(), Yn();
    }
  }),
  YPt,
  Ktn = L({
    "glass-cloud-recents-service.contract.js"() {
      "use strict";

      E(), kt(), YPt = gl("glassCloudRecentsService");
    }
  });
async function I4s({
  uri: t,
  displayPath: e,
  fileService: n,
  gitContextService: i,
  workspacesService: r
}) {
  let s;
  try {
    const a = await n.stat(t);
    s = {
      isDirectory: a.isDirectory,
      isFile: a.isFile
    };
  } catch (a) {
    if (yAe(a) !== sk.FileNotFound) return {
      ok: !1,
      kind: "error",
      step: "stat",
      message: `Couldn't access ${e}.`
    };
  }
  if (s?.isFile) return {
    ok: !1,
    kind: "pathIsFile"
  };
  if (!s?.isDirectory) try {
    await n.createFolder(t);
  } catch {
    return {
      ok: !1,
      kind: "error",
      step: "createFolder",
      message: `Couldn't create folder at ${e}.`
    };
  }
  try {
    await i.executeGitCommand(t.fsPath, ["init"], {
      caller: "createLocalWorkspaceProject"
    });
  } catch {
    return {
      ok: !1,
      kind: "error",
      step: "gitInit",
      message: `\`git init\` failed in ${e}.`
    };
  }
  let o;
  try {
    o = await r.getSingleFolderWorkspaceIdentifier(t);
  } catch {
    o = void 0;
  }
  return o ? {
    ok: !0,
    project: hC(o)
  } : {
    ok: !1,
    kind: "error",
    step: "resolveWorkspace",
    message: `Couldn't open ${e} as a workspace.`
  };
}
var Nd_ = L({
  "create-local-workspace-project.js"() {
    "use strict";

    E(), vv(), O_();
  }
});
function O6C(t) {
  if (!(!lS(t) || !Kl(t.workspaceIdentifier))) return t.workspaceIdentifier.uri.toString();
}
function F6C(t, e) {
  const n = new Map();
  for (const r of e) {
    const s = O6C(r);
    s !== void 0 && !n.has(s) && n.set(s, r.id);
  }
  const i = new Set();
  for (const r of t) {
    const s = n.get(r.uri.toString());
    if (s === void 0) return new Set();
    i.add(s);
  }
  return i;
}
var B6C = L({
  "multi-root-workspace-picker-utils.js"() {
    "use strict";

    E(), Sd(), O_();
  }
});
function U6C() {
  let t = 0,
    e;
  return {
    advance() {
      t += 1, e = void 0;
    },
    begin(n) {
      if (e !== void 0) return;
      const i = {
        sessionId: t,
        uri: n
      };
      return e = i, i;
    },
    isCurrent(n) {
      return e === n && n.sessionId === t;
    },
    finish(n) {
      return e !== n || n.sessionId !== t ? !1 : (e = void 0, !0);
    }
  };
}
var j6C = L({
  "project-selector-menu-session.js"() {
    "use strict";

    E();
  }
});
function $6C(t) {
  const {
      allowLocalWorkspaceChanges: e,
      canCreateLocalGitRepo: n,
      cloudMultiSelectActive: i,
      cloudScope: r,
      creatableHiddenUri: s,
      emptyWindowAvailable: o,
      extraSearchValues: a,
      gitCloneUrlMatch: l,
      hasSearchQuery: c,
      hasUseExistingActions: u,
      inlineCloudScope: d,
      listedCloudCatalogTemplates: h,
      localFolderMatchState: p,
      localSourcesEnabled: f,
      multiRepoEnabled: g,
      multiRepoSelectedRepoKeys: _,
      multiRepoSelectionMode: b,
      newProjectAvailable: y,
      onCloneRepo: S,
      recentEntries: k,
      searchResults: w,
      selectedCloudCatalogTemplates: T,
      showConnectGithubFooter: I,
      showNewProjectFooter: A,
      targetIds: P,
      targetScope: M,
      unselectedCloudCatalogTemplates: N,
      visibleLogicalEnvironments: O
    } = t,
    U = [];
  for (const H of a ?? []) U.push({
    kind: "extra",
    section: "pinned",
    value: H
  });
  if (c) {
    for (const H of w) U.push({
      kind: "search-result",
      result: H,
      section: "search",
      value: LNC(H)
    });
    if (l !== void 0 && S !== void 0 && U.push({
      kind: "git-clone",
      match: l,
      section: "search",
      value: $2.gitClone(l.repositoryUrl)
    }), p.status === "matched" && w.length === 0 && U.push({
      kind: "local-folder",
      match: p.match,
      section: "search",
      value: $2.localFolder(p.match.project.id)
    }), p.status === "creatable") {
      const H = p.creatable.uri.toString();
      f && e && s !== H && U.push({
        creatable: p.creatable,
        kind: "create-folder",
        section: "search",
        value: $2.createFolder(H)
      });
    }
    return U;
  }
  if (d) {
    g && (i || h.length > 0) && U.push({
      kind: "select-multiple",
      section: "browse",
      value: $2.selectMultiple
    });
    for (const H of T) U.push({
      kind: "selected-cloud-template",
      section: "browse",
      template: H,
      value: E4n(H)
    });
  }
  const j = M === "all" && o;
  if (j && y && U.push({
    kind: "empty-window",
    section: "browse",
    value: $2.emptyWindow
  }), !i) for (const H of k) U.push({
    entry: H,
    kind: "recent",
    section: "browse",
    value: l4s(H)
  });
  if (j && !y && U.push({
    kind: "empty-window",
    section: "browse",
    value: $2.emptyWindow
  }), d) {
    if (!i) for (const H of O.filter(sdt)) U.push({
      environment: H,
      kind: "cloud-environment",
      section: "browse",
      value: gUi(H)
    });
    for (const H of N) U.push({
      kind: "cloud-template",
      section: "browse",
      template: H,
      value: E4n(H)
    });
  } else for (const H of P) U.push({
    kind: "flyout",
    section: "browse",
    targetId: H,
    value: Y_c(H)
  });
  return r && b && _.size > 0 || (A && U.push({
    kind: "new-project",
    section: "footer",
    value: $2.newProject
  }), I && U.push({
    kind: "connect-github",
    section: "footer",
    value: $2.connectGithub
  }), u && U.push({
    kind: "use-existing",
    section: "footer",
    value: $2.useExisting
  }), n && !y && U.push({
    kind: "new-folder",
    section: "footer",
    value: $2.newFolder
  })), U;
}
var Ld_,
  H6C = L({
    "project-selector-parent-search-rows.js"() {
      "use strict";

      E(), s3e(), SL(), Ld_ = [];
    }
  });
import { useEffect as W6C, useRef as G6C, useState as q6C } from "./react-runtime/react/esm-index-production.js";
function Od_(t) {
  const e = t.trim();
  return e.length === 0 || La && (e.startsWith("\\\\") || e.startsWith("//")) ? !1 : !!(e.startsWith("/") || e.startsWith("~/") || e === "~" || /^[a-zA-Z]:[/\\]/.test(e));
}
function z6C(t) {
  const e = Qe(a_),
    n = Qe(SU),
    i = PAt(),
    [r, s] = q6C(void 0),
    o = G6C(null),
    a = Mye(Fd_),
    l = t.trim(),
    c = Od_(l),
    u = c ? r?.key === l ? r.value : {
      status: "checking"
    } : {
      status: "idle"
    };
  return W6C(() => {
    if (o.current?.abort(), o.current = null, !c) {
      a.cancel();
      return;
    }
    const d = new AbortController();
    return o.current = d, a.trigger(() => {
      (async () => {
        try {
          const h = i ? S0i(l, i) : l,
            p = st.file(h);
          if (La && p.authority) {
            s({
              key: l,
              value: {
                status: "no-match"
              }
            });
            return;
          }
          let f;
          try {
            f = await e.stat(p);
          } catch (y) {
            if (d.signal.aborted) return;
            yAe(y) === sk.FileNotFound ? s({
              key: l,
              value: {
                status: "creatable",
                creatable: {
                  uri: p,
                  displayPath: h
                }
              }
            }) : s({
              key: l,
              value: {
                status: "no-match"
              }
            });
            return;
          }
          if (d.signal.aborted) return;
          if (!f.isDirectory) {
            s({
              key: l,
              value: {
                status: "no-match"
              }
            });
            return;
          }
          const g = await n.getSingleFolderWorkspaceIdentifier(p);
          if (d.signal.aborted) return;
          if (!g) {
            s({
              key: l,
              value: {
                status: "no-match"
              }
            });
            return;
          }
          const _ = hC(g),
            b = mN(_);
          s({
            key: l,
            value: {
              status: "matched",
              match: {
                project: _,
                target: b,
                displayPath: h
              }
            }
          });
        } catch {
          d.signal.aborted || s({
            key: l,
            value: {
              status: "no-match"
            }
          });
        }
      })();
    }), () => {
      d.abort();
    };
  }, [l, c, e, n, i, a]), u;
}
var Fd_,
  Bd_ = L({
    "use-local-folder-match.react.js"() {
      "use strict";

      E(), JG(), jx(), Ri(), Sn(), vv(), O_(), YTe(), Yn(), MAt(), bT(), Fd_ = 200;
    }
  });
function YYe(t, e) {
  const n = t.trim().toLowerCase(),
    i = e.trim().toLowerCase();
  if (n.length === 0 || i.length === 0) return 0;
  const r = n.indexOf(i);
  if (r === -1) return 0;
  const s = Math.round(i.length / n.length * 1e3),
    o = Math.max(0, 200 - r * 5),
    a = s * 10 + o;
  return n === i ? 3e4 + a : r === 0 ? 2e4 + a : 1e4 + a;
}
function DUi(t, e) {
  return t.trim().toLowerCase() === e.trim().toLowerCase() ? Ud_ : 0;
}
function NUi(t, e) {
  const n = FC(t),
    i = YYe(n.slice(n.lastIndexOf("/") + 1), e);
  return i > 0 ? i : YYe(t, e) > 0 ? jd_ : 0;
}
var Ud_,
  jd_,
  V6C = L({
    "project-selector-search-score.js"() {
      "use strict";

      E(), i1(), Ud_ = 4e4, jd_ = 1e4;
    }
  });
import { c as K6C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Y6C(t, e, n) {
  const i = [t.repoUrl, ...(t.additionalRepoUrls ?? [])];
  if (t.logicalEnvironmentId?.trim() || !n && i.some(ube) || e.some(s => zKe(Rle(i), s))) return;
  const r = Kec(i);
  return r?.type === "gitRepo" ? r : void 0;
}
function $d_(t, e, n, i) {
  const r = cg(t);
  if (!(r === "" || !i && ube(r) || n.some(s => zKe(Rle([r]), s)))) return {
    type: "gitRepo",
    name: FC(r),
    url: r,
    ...(e === void 0 ? {} : {
      scmRepoNodeId: e
    })
  };
}
function X6C(t) {
  return t.length > xbc ? t.slice(0, xbc) : t;
}