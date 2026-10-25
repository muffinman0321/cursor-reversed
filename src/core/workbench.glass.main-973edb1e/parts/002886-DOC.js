function DOC(t) {
  const e = t.searchValue.trim(),
    n = t.repositoryPoolName !== void 0,
    i = ud_({
      ...t.target,
      projects: t.projects
    }, t.repositoryPoolName),
    r = i.filter(k => hd_(k, e, t.userHomePath, t.metadataDisplayPaths)),
    s = dd_({
      logicalEnvironments: t.logicalEnvironments,
      searchedEnvironments: n ? S4s : t.searchedEnvironments,
      query: e
    }),
    o = t.inCloudMultiSelect ? [] : s.filter(k => e.length === 0 || zec({
      environment: k,
      normalizedSearch: e.toLowerCase()
    })),
    a = t.inCloudMultiSelect ? AOC(t.projects, t.selectedCloudRepoKeys) : [],
    l = t.inLocalMultiSelect ? t.target.projects.flatMap(k => k.type === "workspace" && t.localMultiSelectedIds.has(k.project.id) ? [k.project] : []) : [],
    c = n ? t.catalogPending && i.length === 0 : MOC({
      catalogPending: t.catalogPending,
      environmentsLoading: t.environmentsLoading,
      environmentsSearching: t.environmentsSearching,
      reposSearching: t.reposSearching,
      listedEnvironmentCount: s.length,
      listedProjectCount: i.length
    }),
    u = e.length > 0 && !c && r.length === 0 && o.length === 0,
    d = u && t.showCreateFolder === !0 && cd_(e),
    h = i.length > 0 || !t.inCloudMultiSelect && s.length > 0 || c || t.searchReachesUnlistedRepos,
    p = t.inCloudMultiSelect || t.inLocalMultiSelect,
    f = (t.supportsMultiSelect || t.supportsLocalMultiSelect) && (p || t.catalogPending || r.length >= ROC(t.target, t.supportsLocalMultiSelect, e)),
    g = r.filter(k => k.type === "workspace" ? !(t.inLocalMultiSelect && t.localMultiSelectedIds.has(k.project.id)) : !(t.inCloudMultiSelect && t.selectedCloudRepoKeys.has(Y$(k.template)))),
    _ = t.flyoutRepoSearch && e.length === 0 && !t.inCloudMultiSelect ? cxv(o, g) : {
      environments: o,
      projects: g
    },
    b = [];
  f && b.push({
    kind: "select-multiple"
  }), b.push(...l.map(k => ({
    kind: "selected-local",
    project: k
  }))), b.push(...a.map(k => ({
    kind: "selected-cloud",
    template: k
  })));
  for (const k of _.environments) b.push({
    kind: "environment",
    environment: k
  });
  for (const k of _.projects) b.push(k.type === "workspace" ? {
    kind: "workspace",
    project: k.project
  } : {
    kind: "cloud",
    template: k.template
  });
  d && b.push({
    kind: "create-folder",
    name: e
  }), t.showOpenFolder && b.push({
    kind: "open-folder"
  }), t.showOpenSshFolder && b.push({
    kind: "open-ssh-folder"
  }), t.inLocalMultiSelect ? b.push({
    kind: "local-done"
  }) : t.showCloudDone && b.push({
    kind: "cloud-done"
  });
  const y = b.some(k => k.kind === "selected-cloud" || k.kind === "selected-local" || k.kind === "environment" || k.kind === "cloud" || k.kind === "workspace"),
    S = n ? "Loading repositories\u2026" : t.environmentsSearching || t.reposSearching ? "Loading environments\u2026" : "Loading repos\u2026";
  return {
    rows: b,
    status: c ? y ? null : S : u && !d ? "No results found" : null,
    emptyLabel: !h && !p && !u ? n ? "No repositories" : t.target.type === "cloud" ? "No repos" : "No projects" : void 0,
    hasContent: h,
    closeSelectedSection: a.length + l.length > 0 && g.length > 0
  };
}
function NOC(t) {
  const e = {
      id: md_,
      items: t.filter(r => !pd_(r)).map(IUi)
    },
    n = t.filter(pd_).map(IUi),
    i = n.length > 0 ? {
      id: fd_,
      items: n
    } : void 0;
  return {
    footerGroup: i,
    groups: i === void 0 ? [e] : [e, i]
  };
}
var S4s,
  md_,
  fd_,
  gd_ = L({
    "project-selector-flyout-catalog.js"() {
      "use strict";

      E(), Sd(), n7(), i1(), VKe(), EUi(), SL(), s3e(), bT(), S4s = [], md_ = "results", fd_ = "footer";
    }
  });
import { c as vd_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as k4s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Sbc(t) {
  const e = vd_(26),
    {
      localMultiSelectableIds: n,
      localMultiSelectedIds: i,
      onSelectTarget: r,
      onToggleLocalProject: s,
      project: o
    } = t;
  let a;
  e[0] !== n || e[1] !== o.id ? (a = n.has(o.id), e[0] = n, e[1] = o.id, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== l || e[4] !== i || e[5] !== o.id ? (c = l && i.has(o.id), e[3] = l, e[4] = i, e[5] = o.id, e[6] = c) : c = e[6];
  const u = c,
    d = !l;
  let h;
  e[7] !== o ? (h = kOi(o), e[7] = o, e[8] = h) : h = e[8];
  const p = l ? u : void 0;
  let f;
  e[9] !== l || e[10] !== u ? (f = l ? k4s(Xu_, {
    checked: u
  }) : void 0, e[9] = l, e[10] = u, e[11] = f) : f = e[11];
  let g;
  e[12] !== l || e[13] !== s || e[14] !== o ? (g = l ? () => s(o) : void 0, e[12] = l, e[13] = s, e[14] = o, e[15] = g) : g = e[15];
  let _;
  return e[16] !== l || e[17] !== r || e[18] !== o || e[19] !== u || e[20] !== d || e[21] !== h || e[22] !== p || e[23] !== f || e[24] !== g ? (_ = k4s(y7e, {
    closeOnSelect: !1,
    disabled: d,
    folderTitle: "truncated-path",
    hideLocationHost: !0,
    icon: h,
    ignoreSearch: !0,
    isSelected: u,
    checkboxChecked: p,
    leftAccessory: f,
    onSelectOverride: g,
    onSelectTarget: r,
    project: o,
    showCheckmark: !1,
    wideLeftSection: l
  }), e[16] = l, e[17] = r, e[18] = o, e[19] = u, e[20] = d, e[21] = h, e[22] = p, e[23] = f, e[24] = g, e[25] = _) : _ = e[25], _;
}
function _d_(t) {
  const e = vd_(31),
    {
      hideLeadingDivider: n,
      inLocalMultiSelect: i,
      listedIds: r,
      localMultiSelectableIds: s,
      localMultiSelectedIds: o,
      onSelectTarget: a,
      onToggleLocalProject: l,
      projects: c
    } = t,
    u = n === void 0 ? !1 : n;
  if (!i) return null;
  let d, h, p, f, g, _, b;
  if (e[0] !== u || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a || e[6] !== l || e[7] !== c) {
    let S;
    e[15] !== r || e[16] !== o ? (S = T => T.type === "workspace" && (r ?? o).has(T.project.id) ? [T.project] : [], e[15] = r, e[16] = o, e[17] = S) : S = e[17];
    const k = c.flatMap(S);
    d = Su_, h = "No folders selected", p = k.length > 0, f = u, g = !0, _ = i;
    let w;
    e[18] !== s || e[19] !== o || e[20] !== a || e[21] !== l ? (w = T => k4s(Sbc, {
      localMultiSelectableIds: s,
      localMultiSelectedIds: o,
      onSelectTarget: a,
      onToggleLocalProject: l,
      project: T
    }, T.id), e[18] = s, e[19] = o, e[20] = a, e[21] = l, e[22] = w) : w = e[22], b = k.map(w), e[0] = u, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = d, e[9] = h, e[10] = p, e[11] = f, e[12] = g, e[13] = _, e[14] = b;
  } else d = e[8], h = e[9], p = e[10], f = e[11], g = e[12], _ = e[13], b = e[14];
  let y;
  return e[23] !== d || e[24] !== h || e[25] !== p || e[26] !== f || e[27] !== g || e[28] !== _ || e[29] !== b ? (y = k4s(d, {
    emptyLabel: h,
    hasRows: p,
    hideLeadingDivider: f,
    ignoreSearch: g,
    inMultiSelect: _,
    children: b
  }), e[23] = d, e[24] = h, e[25] = p, e[26] = f, e[27] = g, e[28] = _, e[29] = b, e[30] = y) : y = e[30], y;
}
var bd_ = L({
  "project-selector-local-multi-select.react.js"() {
    "use strict";

    E(), O4n(), Jme(), Jdt(), bT();
  }
});
import { c as LOC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as xUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function OOC(t) {
  t.closest('[data-component="search-menu-popup"]')?.querySelector('[data-component="search-menu-input"] input')?.focus();
}
function kbc(t) {
  const e = LOC(26),
    {
      canCommit: n,
      error: i,
      fallbackWorkspaceName: r,
      onCommit: s,
      onWorkspaceNameChange: o,
      showWorkspaceName: a,
      value: l,
      workspaceName: c,
      workspaceNameInputId: u
    } = t;
  let d;
  e[0] !== a ? (d = a ? xUi($t, {
    name: "pencil"
  }) : xUi("span", {
    "aria-hidden": !0
  }), e[0] = a, e[1] = d) : d = e[1];
  let h;
  e[2] !== n || e[3] !== s ? (h = y => {
    y.preventDefault(), n && s();
  }, e[2] = n, e[3] = s, e[4] = h) : h = e[4];
  const p = !n;
  let f;
  e[5] !== n || e[6] !== s ? (f = y => {
    y.stopPropagation(), n && s();
  }, e[5] = n, e[6] = s, e[7] = f) : f = e[7];
  let g;
  e[8] !== p || e[9] !== f ? (g = xUi(Fn, {
    disabled: p,
    onClick: f,
    onMouseDown: jOC,
    size: "md",
    tone: "monochrome",
    variant: "primary",
    children: "Save"
  }), e[8] = p, e[9] = f, e[10] = g) : g = e[10];
  let _;
  e[11] !== n || e[12] !== r || e[13] !== s || e[14] !== o || e[15] !== a || e[16] !== c || e[17] !== u ? (_ = a ? xUi(ww, {
    "aria-label": "Workspace name",
    id: u,
    inputGroupRootStyle: yd_.input,
    onChange: y => {
      o?.(y.target.value);
    },
    onClick: UOC,
    onKeyDown: y => {
      if (!(y.key === "Tab" && !y.shiftKey)) {
        if (y.stopPropagation(), y.key === "Enter") {
          y.preventDefault(), n && s();
          return;
        }
        (y.key === "Escape" || y.key === "Tab") && (y.preventDefault(), OOC(y.currentTarget));
      }
    },
    onMouseDown: BOC,
    onPointerDown: FOC,
    placeholder: r || "Workspace name",
    size: "lg",
    value: c,
    variant: "unfilled"
  }) : null, e[11] = n, e[12] = r, e[13] = s, e[14] = o, e[15] = a, e[16] = c, e[17] = u, e[18] = _) : _ = e[18];
  let b;
  return e[19] !== i || e[20] !== d || e[21] !== h || e[22] !== g || e[23] !== _ || e[24] !== l ? (b = xUi(Ua.Item, {
    description: i,
    leading: d,
    onSelect: h,
    trailing: g,
    value: l,
    children: _
  }), e[19] = i, e[20] = d, e[21] = h, e[22] = g, e[23] = _, e[24] = l, e[25] = b) : b = e[25], b;
}
function FOC(t) {
  t.stopPropagation();
}
function BOC(t) {
  t.stopPropagation();
}
function UOC(t) {
  t.stopPropagation();
}
function jOC(t) {
  t.preventDefault();
}
var yd_,
  Sd_ = L({
    "project-selector-multi-select-footer.react.js"() {
      "use strict";

      E(), Rt(), yd_ = {
        input: {
          k1xSpc: "glass-1lliihq",
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          $$css: !0
        }
      };
    }
  });
import { c as wbc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as $OC, useId as HOC, useState as AUi } from "./react-runtime/react/esm-index-production.js";
import { jsx as LR, Fragment as kd_, jsxs as RUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function WOC(t) {
  const e = wbc(118),
    {
      addedRepoKeys: n,
      addedWorkspaceIds: i,
      anyRepoPool: r,
      createFolderError: s,
      createFolderPending: o,
      flyoutRows: a,
      inCloudMultiSelect: l,
      inLocalMultiSelect: c,
      localMultiSelectableIds: u,
      localMultiSelectedIds: d,
      maxMultiRepoSelectionCount: h,
      onCreateFolder: p,
      onEditMultiRootWorkspace: f,
      onLocalSelectMultipleMode: g,
      onLocalSelectSingleMode: _,
      onSelectMultipleMode: b,
      onSelectSingleMode: y,
      onSelectTarget: S,
      onToggleCloudProject: k,
      onToggleLocalProject: w,
      repositoryPoolName: T,
      selectedCloudRepoKeys: I,
      selectedTarget: A,
      target: P
    } = t,
    M = JCs(),
    {
      rows: N
    } = a;
  let O;
  e[0] !== N ? (O = N.some(KOC), e[0] = N, e[1] = O) : O = e[1];
  const U = O;
  let j, $, H, W, z, K, G, Y;
  if (e[2] !== n || e[3] !== i || e[4] !== r || e[5] !== M || e[6] !== s || e[7] !== o || e[8] !== a.emptyLabel || e[9] !== l || e[10] !== c || e[11] !== u || e[12] !== d || e[13] !== h || e[14] !== p || e[15] !== f || e[16] !== g || e[17] !== _ || e[18] !== b || e[19] !== y || e[20] !== S || e[21] !== k || e[22] !== w || e[23] !== T || e[24] !== N || e[25] !== I || e[26] !== A || e[27] !== U || e[28] !== P) {
    W = N.flatMap(VOC);
    let se;
    e[37] !== N ? (se = N.flatMap(zOC), e[37] = N, e[38] = se) : se = e[38], H = se;
    let oe;
    e[39] !== N ? (oe = N.flatMap(qOC), e[39] = N, e[40] = oe) : oe = e[40];
    const le = oe;
    let ce, ae;
    if (e[41] !== n || e[42] !== i || e[43] !== r || e[44] !== M || e[45] !== s || e[46] !== o || e[47] !== le || e[48] !== l || e[49] !== c || e[50] !== u || e[51] !== d || e[52] !== h || e[53] !== p || e[54] !== f || e[55] !== S || e[56] !== k || e[57] !== w || e[58] !== T || e[59] !== N || e[60] !== I || e[61] !== A) {
      const pe = ed_(A, T);
      let me;
      e[64] !== r || e[65] !== A ? (me = (be, ge) => {
        const _e = {
          poolName: ge,
          repoUrl: _U(be),
          cloudProjects: [be]
        };
        return r || F4n(A) === ge ? GBl(_e) : SOi(_e);
      }, e[64] = r, e[65] = A, e[66] = me) : me = e[66];
      const fe = me;
      e[67] !== le || e[68] !== S || e[69] !== T || e[70] !== A ? (ce = le.length > 0 ? LR(mbc, {
        environmentsLoading: !1,
        ignoreSearch: !0,
        loadingLabel: "",
        logicalEnvironments: le,
        onSelectTarget: T === void 0 ? S : be => S(td_(be, T)),
        selectedTarget: A
      }) : null, e[67] = le, e[68] = S, e[69] = T, e[70] = A, e[71] = ce) : ce = e[71], ae = N.map(be => {
        if (be.kind === "workspace") {
          if (c) return LR(Sbc, {
            localMultiSelectableIds: u,
            localMultiSelectedIds: d,
            onSelectTarget: S,
            onToggleLocalProject: w,
            project: be.project
          }, be.project.id);
          const ge = i?.has(be.project.workspaceIdentifier.id) ?? !1;
          return LR(y7e, {
            alreadyAdded: ge,
            disabled: ge,
            folderTitle: "truncated-path",
            hideLocationHost: !0,
            icon: kOi(be.project),
            ignoreSearch: !0,
            isSelected: uut(be.project, A),
            onSelectTarget: S,
            project: be.project,
            rightAccessory: Eh(be.project.workspaceIdentifier) && M(be.project) && f ? LR(_bc, {
              ariaLabel: `Edit ${be.project.name}`,
              onEdit: () => {
                f(be.project);
              }
            }) : void 0,
            tooltip: ge ? LR(to, {
              title: "Already added"
            }) : void 0
          }, be.project.id);
        }
        return be.kind === "cloud" ? LR(_4s, {
          addedRepoKeys: n,
          icon: "folder",
          ignoreSearch: !0,
          inCloudMultiSelect: l,
          isSelected: pe?.has(Y$(be.template)),
          onSelectOverride: T === void 0 ? void 0 : () => S(fe(be.template, T)),
          onSelectTarget: S,
          onToggleCloudProject: k,
          repoTitleOnly: !0,
          maxMultiRepoSelectionCount: h,
          selectedCloudRepoKeys: I,
          selectedTarget: A,
          template: be.template
        }, HAt(be.template)) : be.kind === "create-folder" ? LR(bC, {
          closeOnSelect: !1,
          description: s?.name === be.name ? s.message : void 0,
          disabled: o,
          leading: o ? LR($t, {
            modifier: "spin",
            name: "loading"
          }) : LR($t, {
            name: "folder-plus"
          }),
          onSelect: () => p?.(be.name),
          value: IUi(be),
          children: `Create New "${be.name}" Folder`
        }, IUi(be)) : null;
      }), e[41] = n, e[42] = i, e[43] = r, e[44] = M, e[45] = s, e[46] = o, e[47] = le, e[48] = l, e[49] = c, e[50] = u, e[51] = d, e[52] = h, e[53] = p, e[54] = f, e[55] = S, e[56] = k, e[57] = w, e[58] = T, e[59] = N, e[60] = I, e[61] = A, e[62] = ce, e[63] = ae;
    } else ce = e[62], ae = e[63];
    let de;
    e[72] !== a.emptyLabel ? (de = a.emptyLabel !== void 0 ? LR(a3e, {
      children: a.emptyLabel
    }) : null, e[72] = a.emptyLabel, e[73] = de) : de = e[73];
    let ue;
    e[74] !== de || e[75] !== ce || e[76] !== ae ? (ue = RUi(kd_, {
      children: [ce, ae, de]
    }), e[74] = de, e[75] = ce, e[76] = ae, e[77] = ue) : ue = e[77], $ = ue, e[78] !== l || e[79] !== c || e[80] !== g || e[81] !== _ || e[82] !== b || e[83] !== y || e[84] !== U || e[85] !== P ? (Y = U ? LR(Z_c, {
      checked: l || c,
      ignoreSearch: !0,
      leading: LR($t, {
        name: "folders"
      }),
      value: $2.selectMultiple,
      switchVariant: "primary",
      onChange: pe => {
        const me = P.type === "cloud";
        pe ? (me ? b : g)() : (me ? y : _)();
      },
      children: "Select Multiple"
    }) : null, e[78] = l, e[79] = c, e[80] = g, e[81] = _, e[82] = b, e[83] = y, e[84] = U, e[85] = P, e[86] = Y) : Y = e[86], j = _d_, z = !0, K = c && W.length > 0, G = new Set(W.map(GOC)), e[2] = n, e[3] = i, e[4] = r, e[5] = M, e[6] = s, e[7] = o, e[8] = a.emptyLabel, e[9] = l, e[10] = c, e[11] = u, e[12] = d, e[13] = h, e[14] = p, e[15] = f, e[16] = g, e[17] = _, e[18] = b, e[19] = y, e[20] = S, e[21] = k, e[22] = w, e[23] = T, e[24] = N, e[25] = I, e[26] = A, e[27] = U, e[28] = P, e[29] = j, e[30] = $, e[31] = H, e[32] = W, e[33] = z, e[34] = K, e[35] = G, e[36] = Y;
  } else j = e[29], $ = e[30], H = e[31], W = e[32], z = e[33], K = e[34], G = e[35], Y = e[36];
  let Q;
  e[87] !== j || e[88] !== u || e[89] !== d || e[90] !== S || e[91] !== w || e[92] !== W || e[93] !== z || e[94] !== K || e[95] !== G ? (Q = LR(j, {
    hideLeadingDivider: z,
    inLocalMultiSelect: K,
    listedIds: G,
    localMultiSelectableIds: u,
    localMultiSelectedIds: d,
    onSelectTarget: S,
    onToggleLocalProject: w,
    projects: W
  }), e[87] = j, e[88] = u, e[89] = d, e[90] = S, e[91] = w, e[92] = W, e[93] = z, e[94] = K, e[95] = G, e[96] = Q) : Q = e[96];
  const X = l && H.length > 0;
  let ee;
  e[97] !== n || e[98] !== h || e[99] !== S || e[100] !== k || e[101] !== H || e[102] !== I || e[103] !== A || e[104] !== X ? (ee = LR(fbc, {
    addedRepoKeys: n,
    hideLeadingDivider: !0,
    ignoreSearch: !0,
    inCloudMultiSelect: X,
    onSelectTarget: S,
    onToggleCloudProject: k,
    maxMultiRepoSelectionCount: h,
    selectedCloudRepoKeys: I,
    selectedCloudRows: H,
    selectedTarget: A
  }), e[97] = n, e[98] = h, e[99] = S, e[100] = k, e[101] = H, e[102] = I, e[103] = A, e[104] = X, e[105] = ee) : ee = e[105];
  let te;
  e[106] !== a.closeSelectedSection ? (te = a.closeSelectedSection ? LR(Ua.SectionDivider, {}) : null, e[106] = a.closeSelectedSection, e[107] = te) : te = e[107];
  let ie;
  e[108] !== $ || e[109] !== a.hasContent || e[110] !== U ? (ie = a.hasContent && !U ? LR("div", {
    className: "glass-uve7l6",
    children: $
  }) : $, e[108] = $, e[109] = a.hasContent, e[110] = U, e[111] = ie) : ie = e[111];
  let re;
  return e[112] !== ie || e[113] !== Y || e[114] !== Q || e[115] !== ee || e[116] !== te ? (re = RUi(kd_, {
    children: [Y, Q, ee, te, ie]
  }), e[112] = ie, e[113] = Y, e[114] = Q, e[115] = ee, e[116] = te, e[117] = re) : re = e[117], re;
}
function GOC(t) {
  return t.project.id;
}
function qOC(t) {
  return t.kind === "environment" ? [t.environment] : [];
}
function zOC(t) {
  return t.kind === "selected-cloud" ? [t.template] : [];
}
function VOC(t) {
  return t.kind === "selected-local" ? [{
    type: "workspace",
    project: t.project
  }] : [];
}
function KOC(t) {
  return t.kind === "select-multiple";
}
function YOC(t) {
  const e = wbc(3),
    {
      bound: n,
      children: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = n ? LR(HNC, {
    children: i
  }) : i, e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function XOC(t, e) {
  if (e === void 0 || e.size === 0) return t;
  const n = i => i.type === "workspace" && e.has(i.project.workspaceIdentifier.id);
  return [...t.filter(i => !n(i)), ...t.filter(n)];
}
function QOC(t) {
  const e = wbc(122),
    {
      anyRepoPool: n,
      repositoryPoolName: i,
      addedRepoKeys: r,
      addedWorkspaceIds: s,
      catalogPending: o,
      createFolderError: a,
      createFolderPending: l,
      searchFirstRepoPicker: c,
      originReposSearchOnly: u,
      environmentsLoading: d,
      localCanCreate: h,
      localCreateError: p,
      localFallbackWorkspaceName: f,
      localMultiSelectEnabled: g,
      localMultiSelectableIds: _,
      localMultiSelectedIds: b,
      localMultiSelectionMode: y,
      localWorkspaceName: S,
      logicalEnvironments: k,
      multiRepoEnabled: w,
      multiRepoSelectionMode: T,
      onCloudMultiSelectDone: I,
      onConnectSsh: A,
      onCreateFolder: P,
      onCreateLocalWorkspace: M,
      onEditMultiRootWorkspace: N,
      onLocalSelectMultipleMode: O,
      onLocalSelectSingleMode: U,
      onLocalWorkspaceNameChange: j,
      onOpenFolder: $,
      onSelectMultipleMode: H,
      onSelectSingleMode: W,
      onSelectTarget: z,
      onToggleCloudProject: K,
      onToggleLocalProject: G,
      maxMultiRepoSelectionCount: Y,
      selectedCloudRepoKeys: Q,
      selectedTarget: X,
      target: ee
    } = t,
    te = n === void 0 ? !1 : n,
    ie = o === void 0 ? !1 : o,
    re = c === void 0 ? !1 : c,
    se = u === void 0 ? !1 : u,
    oe = d === void 0 ? !1 : d,
    le = w === void 0 ? !0 : w,
    {
      inCloudMultiSelect: ce,
      inLocalMultiSelect: ae,
      inMultiSelect: de,
      logicalEnvironments: ue,
      supportsLocalMultiSelect: pe,
      supportsMultiSelect: me,
      triggerDisabled: fe
    } = ad_({
      anyRepoPool: te,
      localMultiSelectEnabled: g,
      localMultiSelectionMode: y,
      logicalEnvironments: k,
      multiRepoEnabled: le,
      multiRepoSelectionMode: T,
      repositoryPoolName: i,
      selectedTarget: X,
      target: ee
    }),
    [be, ge] = AUi(!1),
    _e = be && de;
  let Ee;
  e[0] !== b || e[1] !== Q ? (Ee = {
    cloud: Q,
    local: b
  }, e[0] = b, e[1] = Q, e[2] = Ee) : Ee = e[2];
  const [ye, Te] = AUi(Ee),
    [Ce, De] = AUi(_e);
  Ce !== _e && (De(_e), Te({
    cloud: Q,
    local: b
  }));
  const [Re, Me] = AUi(""),
    [Fe, we] = AUi(l);
  Fe !== l && (we(l), Fe === !0 && a === void 0 && ge(!1));
  const $e = HOC(),
    Le = Qe($1),
    qe = ee.type === "cloud" && i === void 0;
  let Ue;
  e[3] !== qe || e[4] !== Re ? (Ue = qe ? Re.trim() : void 0, e[3] = qe, e[4] = Re, e[5] = Ue) : Ue = e[5];
  let Pe;
  e[6] !== Le || e[7] !== Ue ? (Pe = {
    cloudEnvService: Le,
    searchQuery: Ue
  }, e[6] = Le, e[7] = Ue, e[8] = Pe) : Pe = e[8];
  const {
      environments: Oe,
      isSearching: Je
    } = dUi(Pe),
    it = qe && re;
  let rt;
  e[9] !== Re ? (rt = Re.trim(), e[9] = Re, e[10] = rt) : rt = e[10];
  const Ke = rt,
    nt = it ? Ke : void 0;
  let ze;
  e[11] !== Le || e[12] !== nt ? (ze = {
    cloudEnvService: Le,
    searchQuery: nt
  }, e[11] = Le, e[12] = nt, e[13] = ze) : ze = e[13];
  const {
      hits: ct,
      isSearching: ht,
      catalogIncomplete: xe
    } = b4s(ze),
    lt = xe || se,
    He = it && Ke.length > 0;
  let Ne;
  e[14] !== He || e[15] !== Ke ? (Ne = {
    enabled: He,
    search: Ke
  }, e[14] = He, e[15] = Ke, e[16] = Ne) : Ne = e[16];
  const {
      data: tt,
      isSettled: ot
    } = jtn(Ne),
    gt = ht || He && !ot,
    pt = _l("cloud_agent_origin_repos"),
    {
      preferredRepoSource: mt
    } = B6n();
  let bt;
  e[17] !== He || e[18] !== pt || e[19] !== mt || e[20] !== ct || e[21] !== tt || e[22] !== ee.projects ? (bt = POC({
    projects: ee.projects,
    providerHits: ct,
    originHits: He ? tt : [],
    originReposEnabled: pt,
    preferredRepoSource: mt
  }), e[17] = He, e[18] = pt, e[19] = mt, e[20] = ct, e[21] = tt, e[22] = ee.projects, e[23] = bt) : bt = e[23];
  const {
      projects: It,
      searchHitTemplates: Et
    } = bt,
    Tt = d4s();
  let Gt;
  e[24] !== It || e[25] !== Tt || e[26] !== Et.length ? (Gt = Et.length === 0 ? Tt : Au_(Tt, It.flatMap(JOC)), e[24] = It, e[25] = Tt, e[26] = Et.length, e[27] = Gt) : Gt = e[27];
  const jt = Gt,
    Ft = kn => {
      if (kn === null || !ae) return;
      const Di = on => {
        if (on.key !== "Tab" || on.shiftKey || on.altKey || on.ctrlKey || on.metaKey) return;
        const Xt = kn.ownerDocument.getElementById($e);
        Xt !== null && (on.preventDefault(), on.stopPropagation(), Xt.focus());
      };
      return kn.addEventListener("keydown", Di), () => {
        kn.removeEventListener("keydown", Di);
      };
    };
  let Wt;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (Wt = kn => {
    ge(!1), kn();
  }, e[28] = Wt) : Wt = e[28];
  const nn = Wt,
    tn = (kn, Di) => {
      if (kn && fe) {
        Di.cancel();
        return;
      }
      if (!kn && de && Di.reason !== "escape-key") {
        Di.cancel();
        return;
      }
      kn || Me(""), ge(kn);
    },
    gn = PAt(),
    Tn = pUi(),
    In = DOC({
      catalogPending: ie,
      environmentsLoading: oe,
      environmentsSearching: Je,
      reposSearching: gt,
      searchReachesUnlistedRepos: it && lt,
      flyoutRepoSearch: it,
      inCloudMultiSelect: ce,
      inLocalMultiSelect: ae,
      localMultiSelectedIds: ye.local,
      logicalEnvironments: ue,
      metadataDisplayPaths: Tn,
      projects: XOC(It, s),
      repositoryPoolName: i,
      searchedEnvironments: Oe,
      searchValue: Re,
      selectedCloudRepoKeys: ye.cloud,
      showCloudDone: ce && Q.size > 0 && I !== void 0,
      showCreateFolder: ee.type === "local" && ee.id === "local" && P !== void 0,
      showOpenFolder: ee.type === "local" && ee.id === "local" && $ !== void 0,
      showOpenSshFolder: ee.sshRemoteAuthority !== void 0 && A !== void 0,
      supportsLocalMultiSelect: pe,
      supportsMultiSelect: me,
      target: ee,
      userHomePath: gn
    }),
    en = NOC(In.rows);
  let wn;
  e[29] !== b || e[30] !== Q ? (wn = kn => (kn.kind === "selected-cloud" || kn.kind === "cloud") && Q.has(Y$(kn.template)) || (kn.kind === "selected-local" || kn.kind === "workspace") && b.has(kn.project.id) ? [IUi(kn)] : [], e[29] = b, e[30] = Q, e[31] = wn) : wn = e[31];
  const fn = In.rows.flatMap(wn);
  let xn;
  e[32] !== i || e[33] !== ee ? (xn = i !== void 0 ? "Search repositories..." : ld_(ee), e[32] = i, e[33] = ee, e[34] = xn) : xn = e[34];
  const di = xn;
  let Vn;
  e[35] !== de || e[36] !== fn ? (Vn = de ? {
    mode: "multiple",
    value: fn
  } : {
    mode: "action"
  }, e[35] = de, e[36] = fn, e[37] = Vn) : Vn = e[37];
  const Ti = Vn;
  let hi;
  e[38] !== ee.id ? (hi = Y_c(ee.id), e[38] = ee.id, e[39] = hi) : hi = e[39];
  let Ai;
  e[40] !== ee.icon ? (Ai = LR($t, {
    name: ee.icon
  }), e[40] = ee.icon, e[41] = Ai) : Ai = e[41];
  let Ci;
  e[42] !== ee.id ? (Ci = Y_c(ee.id), e[42] = ee.id, e[43] = Ci) : Ci = e[43];
  let un;
  e[44] !== hi || e[45] !== Ai || e[46] !== Ci || e[47] !== ee.name || e[48] !== fe ? (un = LR(Ua.SubMenuTrigger, {
    "data-parent-search-value": hi,
    delay: 0,
    disabled: fe,
    leading: Ai,
    value: Ci,
    children: ee.name
  }), e[44] = hi, e[45] = Ai, e[46] = Ci, e[47] = ee.name, e[48] = fe, e[49] = un) : un = e[49];
  let Ln;
  e[50] !== Ft ? (Ln = kn => {
    const Di = Ft(kn),
      on = Cu_(kn);
    return () => {
      Di?.(), on?.();
    };
  }, e[50] = Ft, e[51] = Ln) : Ln = e[51];
  let Jn;
  e[52] !== di || e[53] !== Ln ? (Jn = LR(Ua.Input, {
    ref: Ln,
    "aria-label": di,
    placeholder: di
  }), e[52] = di, e[53] = Ln, e[54] = Jn) : Jn = e[54];
  let Pi;
  e[55] !== In.status ? (Pi = LR(Ua.Status, {
    children: In.status
  }), e[55] = In.status, e[56] = Pi) : Pi = e[56];
  let Mi;
  e[57] !== nn || e[58] !== en.footerGroup || e[59] !== h || e[60] !== p || e[61] !== f || e[62] !== b || e[63] !== S || e[64] !== I || e[65] !== A || e[66] !== M || e[67] !== j || e[68] !== $ || e[69] !== ee.sshRemoteAuthority || e[70] !== $e ? (Mi = en.footerGroup !== void 0 ? LR(Ua.Footer, {
    group: en.footerGroup,
    children: (kn, Di) => {
      if (kn === $2.openFolder && $) return LR(Ua.Item, {
        leading: LR($t, {
          name: "folder-open"
        }),
        onSelect: $,
        value: kn,
        children: "Open Folder"
      }, kn);
      if (kn === $2.openSshFolder && A !== void 0 && ee.sshRemoteAuthority !== void 0) {
        const on = ee.sshRemoteAuthority;
        return LR(Ua.Item, {
          leading: LR($t, {
            name: "folder-open"
          }),
          onSelect: () => A(on),
          value: kn,
          children: "Open Folder"
        }, kn);
      }
      return kn === $2.localMultiSelectDone ? RUi($OC, {
        children: [Di > 0 ? LR(Ua.SectionDivider, {}) : null, LR(kbc, {
          canCommit: h,
          error: p,
          fallbackWorkspaceName: b.size >= 2 ? f : "Workspace name",
          onCommit: () => {
            M();
          },
          onWorkspaceNameChange: j,
          showWorkspaceName: !0,
          value: kn,
          workspaceName: S,
          workspaceNameInputId: $e
        })]
      }, kn) : kn === $2.cloudMultiSelectDone && I !== void 0 ? LR(kbc, {
        canCommit: !0,
        fallbackWorkspaceName: "",
        onCommit: () => nn(I),
        showWorkspaceName: !1,
        value: kn,
        workspaceName: ""
      }, kn) : null;
    }
  }) : void 0, e[57] = nn, e[58] = en.footerGroup, e[59] = h, e[60] = p, e[61] = f, e[62] = b, e[63] = S, e[64] = I, e[65] = A, e[66] = M, e[67] = j, e[68] = $, e[69] = ee.sshRemoteAuthority, e[70] = $e, e[71] = Mi) : Mi = e[71];
  let $n;
  e[72] !== r || e[73] !== s || e[74] !== te || e[75] !== a || e[76] !== l || e[77] !== In || e[78] !== ce || e[79] !== ae || e[80] !== _ || e[81] !== b || e[82] !== Y || e[83] !== P || e[84] !== N || e[85] !== O || e[86] !== U || e[87] !== H || e[88] !== W || e[89] !== z || e[90] !== K || e[91] !== G || e[92] !== i || e[93] !== Q || e[94] !== X || e[95] !== ee ? ($n = LR(WOC, {
    addedRepoKeys: r,
    addedWorkspaceIds: s,
    anyRepoPool: te,
    createFolderError: a,
    createFolderPending: l,
    flyoutRows: In,
    inCloudMultiSelect: ce,
    inLocalMultiSelect: ae,
    localMultiSelectableIds: _,
    localMultiSelectedIds: b,
    maxMultiRepoSelectionCount: Y,
    onCreateFolder: P,
    onEditMultiRootWorkspace: N,
    onLocalSelectMultipleMode: O,
    onLocalSelectSingleMode: U,
    onSelectMultipleMode: H,
    onSelectSingleMode: W,
    onSelectTarget: z,
    onToggleCloudProject: K,
    onToggleLocalProject: G,
    repositoryPoolName: i,
    selectedCloudRepoKeys: Q,
    selectedTarget: X,
    target: ee
  }), e[72] = r, e[73] = s, e[74] = te, e[75] = a, e[76] = l, e[77] = In, e[78] = ce, e[79] = ae, e[80] = _, e[81] = b, e[82] = Y, e[83] = P, e[84] = N, e[85] = O, e[86] = U, e[87] = H, e[88] = W, e[89] = z, e[90] = K, e[91] = G, e[92] = i, e[93] = Q, e[94] = X, e[95] = ee, e[96] = $n) : $n = e[96];
  let Nn;
  e[97] !== de || e[98] !== $n ? (Nn = LR(Ua.ScrollArea, {
    children: LR(YOC, {
      bound: de,
      children: $n
    })
  }), e[97] = de, e[98] = $n, e[99] = Nn) : Nn = e[99];
  let Gn;
  e[100] !== Mi || e[101] !== Nn ? (Gn = LR(Ua.List, {
    footer: Mi,
    children: Nn
  }), e[100] = Mi, e[101] = Nn, e[102] = Gn) : Gn = e[102];
  let Ei;
  e[103] !== Jn || e[104] !== Pi || e[105] !== Gn || e[106] !== ee.name ? (Ei = RUi(Ua.SubMenuSearchContent, {
    "aria-label": ee.name,
    maxHeight: mLs,
    maxWidth: pLs,
    width: pLs,
    children: [Jn, Pi, Gn]
  }), e[103] = Jn, e[104] = Pi, e[105] = Gn, e[106] = ee.name, e[107] = Ei) : Ei = e[107];
  let Pn;
  e[108] !== en.groups || e[109] !== Ti || e[110] !== Re || e[111] !== Me || e[112] !== Ei ? (Pn = LR(Ua.Root, {
    filteredItems: en.groups,
    groups: en.groups,
    inputValue: Re,
    itemToStringLabel: ZOC,
    onInputValueChange: Me,
    returnFocusOnSelect: !1,
    ...Ti,
    children: Ei
  }), e[108] = en.groups, e[109] = Ti, e[110] = Re, e[111] = Me, e[112] = Ei, e[113] = Pn) : Pn = e[113];
  let An;
  e[114] !== tn || e[115] !== be || e[116] !== un || e[117] !== Pn ? (An = RUi(Ua.SubMenu, {
    contentType: "search",
    onOpenChange: tn,
    open: be,
    children: [un, Pn]
  }), e[114] = tn, e[115] = be, e[116] = un, e[117] = Pn, e[118] = An) : An = e[118];
  let zn;
  return e[119] !== jt || e[120] !== An ? (zn = LR(A4n.Provider, {
    value: jt,
    children: An
  }), e[119] = jt, e[120] = An, e[121] = zn) : zn = e[121], zn;
}
function ZOC(t) {
  return t;
}
function JOC(t) {
  return t.type === "cloud" ? [t.template] : [];
}
var e6C = L({
  "project-selector-search-target-flyout.react.js"() {
    "use strict";

    E(), Rt(), Sd(), xS(), y4s(), qPt(), pu(), $tn(), d2t(), Yn(), Xx(), MAt(), zPt(), EUi(), O4n(), SL(), ybc(), gd_(), bd_(), Jme(), Jdt(), Sd_(), u4s(), s3e(), bT(), R4n(), Gtn();
  }
});
import { c as t6C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wd_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function n6C(t) {
  const e = t6C(12),
    {
      id: n,
      onWorkspaceNameChange: i,
      placeholder: r,
      value: s,
      variant: o
    } = t,
    a = o === void 0 ? "unfilled" : o,
    l = a === "default" ? w4s.fieldRoot : w4s.root;
  let c;
  e[0] !== i ? (c = p => {
    i(p.target.value);
  }, e[0] = i, e[1] = c) : c = e[1];
  const u = a === "unfilled" ? w4s.input : void 0;
  let d;
  e[2] !== n || e[3] !== r || e[4] !== c || e[5] !== u || e[6] !== s ? (d = wd_(Fu.Input, {
    "aria-label": "Workspace name",
    id: n,
    onChange: c,
    onKeyDown: i6C,
    placeholder: r,
    rootStyle: u,
    value: s
  }), e[2] = n, e[3] = r, e[4] = c, e[5] = u, e[6] = s, e[7] = d) : d = e[7];
  let h;
  return e[8] !== l || e[9] !== d || e[10] !== a ? (h = wd_(Fu.Root, {
    rootStyle: l,
    size: "md",
    variant: a,
    children: d
  }), e[8] = l, e[9] = d, e[10] = a, e[11] = h) : h = e[11], h;
}
function i6C(t) {
  t.stopPropagation();
}
var w4s,
  r6C = L({
    "project-selector-workspace-name-input.react.js"() {
      "use strict";

      E(), Rt(), w4s = {
        fieldRoot: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        root: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kAzted: "glass-2lwn1j",
          keoZOQ: "glass-dj266r",
          k71WvV: "glass-14z9mp",
          k1K539: "glass-at24cr",
          keTefX: "glass-1lziwak",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          kWkggS: "glass-jbqb8w",
          kEafiO: "glass-972fbf",
          kPef9Z: "glass-1ejq31n",
          kLZC3w: "glass-1b4hy2t",
          ke9TFa: "glass-10w94by",
          k8ry5P: "glass-18oe1m7",
          kBCPoo: "glass-1273586",
          kt9PQ7: "glass-1qhh985",
          kfdmCh: "glass-1sy0etr",
          kL6WhQ: "glass-1tnzt7h",
          k2ei4v: "glass-14e42zd",
          kVhnKS: "glass-stzfhl",
          kGJrpR: "glass-1mi4oqr",
          kGVxlE: "glass-1gnnqk1",
          $$css: !0
        },
        input: {
          kAzted: "glass-2lwn1j",
          keoZOQ: "glass-dj266r",
          k71WvV: "glass-14z9mp",
          k1K539: "glass-at24cr",
          keTefX: "glass-1lziwak",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          kLWn49: "glass-1ja60sm",
          $$css: !0
        }
      };
    }
  });
import { c as Cd_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as s6C, useId as o6C, useMemo as S7e, useState as a6C } from "./react-runtime/react/esm-index-production.js";
import { jsx as Qx, Fragment as Td_, jsxs as Vtn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function l6C(t) {
  const e = Cd_(3),
    {
      searchValue: n
    } = Cl.useLayerContext();
  let i;
  return e[0] !== t || e[1] !== n ? (i = Qx(Ed_, {
    ...t,
    searchValue: n
  }), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}