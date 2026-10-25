var B4n,
  eh_,
  th_ = L({
    "project-selector-menu-content.react.js"() {
      "use strict";

      E(), Rt(), Xx(), m7(), O4n(), n4s(), Jme(), bOC(), R4n(), Dd_(), Zd_(), B4n = {
        menuSurface: {
          kaIpWk: "glass-1m7fhj7",
          $$css: !0
        },
        menuList: {
          kAzted: "glass-1us19tq",
          $$css: !0
        },
        menuLayout: {
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        headerSearchRow: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kB7OPa: "glass-9f619",
          kZKoxP: "glass-1e94bgo",
          kVAEAm: "glass-7wzq59",
          k87sOh: "glass-13vifvy",
          kY2c9j: "glass-1vjfegm",
          kWkggS: "glass-f1vpex",
          $$css: !0
        }
      }, eh_ = i5C(function (e) {
        const n = Jd_(86),
          {
            addedRepoKeys: i,
            addedWorkspaceIds: r,
            allowLocalWorkspaceChanges: s,
            capabilities: o,
            cloudProjects: a,
            connectGithubBusy: l,
            extraSearchValues: c,
            onConnectGithub: u,
            onConnectSsh: d,
            onConnectWsl: h,
            onCloneRepo: p,
            onOpenFolder: f,
            onOpenWorkspace: g,
            onSelectPendingNewProject: _,
            onSelectTarget: b,
            pendingNewProject: y,
            originCloudProjectsQuery: S,
            recentProjects: k,
            recentSortTarget: w,
            selectedTarget: T,
            suggestedProjects: I,
            includeSingleRepoLogicalEnvironments: A,
            targetScope: P,
            topContent: M,
            workspaceProjectFilter: N,
            isOpen: O,
            searchValue: U,
            setIsOpen: j,
            setSearchValue: $
          } = e,
          H = s === void 0 ? !0 : s,
          W = P === void 0 ? "all" : P;
        let z;
        n[0] !== i || n[1] !== r || n[2] !== H || n[3] !== o || n[4] !== a || n[5] !== l || n[6] !== c || n[7] !== A || n[8] !== O || n[9] !== p || n[10] !== u || n[11] !== d || n[12] !== h || n[13] !== f || n[14] !== g || n[15] !== _ || n[16] !== b || n[17] !== y || n[18] !== S || n[19] !== k || n[20] !== w || n[21] !== U || n[22] !== T || n[23] !== j || n[24] !== $ || n[25] !== I || n[26] !== W || n[27] !== M || n[28] !== N ? (z = {
          addedRepoKeys: i,
          addedWorkspaceIds: r,
          allowLocalWorkspaceChanges: H,
          capabilities: o,
          cloudProjects: a,
          connectGithubBusy: l,
          extraSearchValues: c,
          isOpen: O,
          onConnectGithub: u,
          onConnectSsh: d,
          onConnectWsl: h,
          onCloneRepo: p,
          onOpenFolder: f,
          onOpenWorkspace: g,
          onSelectPendingNewProject: _,
          onSelectTarget: b,
          pendingNewProject: y,
          originCloudProjectsQuery: S,
          recentProjects: k,
          recentSortTarget: w,
          searchValue: U,
          selectedTarget: T,
          setIsOpen: j,
          setSearchValue: $,
          suggestedProjects: I,
          includeSingleRepoLogicalEnvironments: A,
          targetScope: W,
          topContent: M,
          workspaceProjectFilter: N
        }, n[0] = i, n[1] = r, n[2] = H, n[3] = o, n[4] = a, n[5] = l, n[6] = c, n[7] = A, n[8] = O, n[9] = p, n[10] = u, n[11] = d, n[12] = h, n[13] = f, n[14] = g, n[15] = _, n[16] = b, n[17] = y, n[18] = S, n[19] = k, n[20] = w, n[21] = U, n[22] = T, n[23] = j, n[24] = $, n[25] = I, n[26] = W, n[27] = M, n[28] = N, n[29] = z) : z = n[29];
        const K = Gd_(z),
          {
            cloudScope: G,
            effectiveTargetScope: Y,
            localSourcesEnabled: Q,
            githubConnect: X,
            isCreatingLocalGitRepo: ee,
            localGitRepoCreateError: te,
            newProjectAvailable: ie,
            multiRepoSelectionMode: re,
            localMultiSelectEnabled: se,
            multiRepoSelectedRepoKeys: oe,
            shortRepoNames: le,
            hasSearchQuery: ce,
            effectiveMultiSelectionMode: ae,
            handleCloneRepositoryPrompt: de,
            handleConnectGitProvider: ue,
            handleCreateLocalGitRepo: pe,
            handleCloudMultiSelectDone: me,
            handleSelectNewProject: fe,
            originRepoUnificationEnabled: be
          } = K,
          ge = Q && !!(f || g || p || d || h),
          _e = se,
          Ee = G && ie,
          ye = G && u !== void 0,
          Te = Ee || ye || ge || _e;
        let Ce;
        n[30] !== _e || n[31] !== l || n[32] !== ae || n[33] !== Y || n[34] !== X || n[35] !== de || n[36] !== ue || n[37] !== pe || n[38] !== fe || n[39] !== Te || n[40] !== ce || n[41] !== ge || n[42] !== ee || n[43] !== te || n[44] !== p || n[45] !== u || n[46] !== d || n[47] !== h || n[48] !== f || n[49] !== g || n[50] !== ye || n[51] !== Ee ? (Ce = !ce && Te ? x4s(WF, {
          children: [Ee ? FP(bC, {
            leading: FP($t, {
              name: "plus"
            }),
            onSelect: fe,
            children: yme
          }) : null, ye ? FP(bC, {
            disabled: l,
            leading: l ? FP($t, {
              modifier: "spin",
              name: "loading"
            }) : FP($t, {
              name: "logo-github"
            }),
            onSelect: u,
            children: "Connect GitHub"
          }) : null, ge && x4s(_OC, {
            blocked: ae,
            children: [FP(I4n, {
              disabled: ae,
              label: "Use Existing...",
              leading: FP($t, {
                name: "folder-open"
              }),
              children: "Use Existing..."
            }), x4s(x4n, {
              "aria-label": "Use Existing",
              maxHeight: jBi,
              maxWidth: kI,
              minWidth: UBi,
              size: "md",
              surfaceStyle: B4n.menuSurface,
              children: [f && FP(bC, {
                disabled: ae,
                leading: FP($t, {
                  name: "folder-open"
                }),
                onSelect: f,
                children: "Open Folder"
              }), g && FP(bC, {
                disabled: ae,
                leading: FP($t, {
                  name: "folders"
                }),
                onSelect: g,
                children: "Add Workspace"
              }), p && FP(bC, {
                disabled: ae,
                leading: FP($t, {
                  name: "book"
                }),
                onSelect: de,
                children: "Clone Repository"
              }), d && FP(bC, {
                disabled: ae,
                leading: FP($t, {
                  name: "terminal-rectangle"
                }),
                onSelect: () => d(),
                children: "Connect via SSH"
              }), h && FP(bC, {
                disabled: ae,
                leading: FP($t, {
                  name: "server"
                }),
                onSelect: h,
                children: "WSL"
              }), Y === "all" ? FP(WF, {
                title: "Connect",
                children: Abc.map(rt => FP(bC, {
                  disabled: ae,
                  leading: FP($t, {
                    name: rt.icon
                  }),
                  onSelect: rt.id === "github" ? () => void X.connect() : ue,
                  trailing: FP($t, {
                    color: "tertiary",
                    name: "arrow-right-up"
                  }),
                  children: rt.label
                }, rt.id))
              }) : null]
            })]
          }), _e ? x4s(r5C, {
            children: [FP(bC, {
              closeOnSelect: !1,
              disabled: ee,
              leading: ee ? FP($t, {
                modifier: "spin",
                name: "loading"
              }) : FP($t, {
                name: "folder-plus"
              }),
              onSelect: () => {
                pe();
              },
              children: "New Folder"
            }), te !== void 0 ? FP(a3e, {
              children: te
            }) : null]
          }) : null]
        }) : void 0, n[30] = _e, n[31] = l, n[32] = ae, n[33] = Y, n[34] = X, n[35] = de, n[36] = ue, n[37] = pe, n[38] = fe, n[39] = Te, n[40] = ce, n[41] = ge, n[42] = ee, n[43] = te, n[44] = p, n[45] = u, n[46] = d, n[47] = h, n[48] = f, n[49] = g, n[50] = ye, n[51] = Ee, n[52] = Ce) : Ce = n[52];
        const De = Ce;
        let Re;
        n[53] !== G || n[54] !== me || n[55] !== ce || n[56] !== oe || n[57] !== re ? (Re = (G || ce) && re && oe.size > 0 ? FP("div", {
          className: "glass-78zum5 glass-13a6bvl glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l",
          children: FP(Ju_, {
            onDone: me
          })
        }) : void 0, n[53] = G, n[54] = me, n[55] = ce, n[56] = oe, n[57] = re, n[58] = Re) : Re = n[58];
        const Me = Re,
          Fe = G ? "Select a repository" : Y === "workspace" ? "Select a workspace" : "Select a project",
          we = Me ?? De,
          $e = G ? "Search remote repos, cloud environments..." : Y === "workspace" ? "Search workspaces..." : "Search repos, cloud environments...";
        let Le;
        n[59] !== $e ? (Le = FP(Q_c, {
          placeholder: $e,
          rootStyle: B4n.headerSearchRow
        }), n[59] = $e, n[60] = Le) : Le = n[60];
        let qe;
        n[61] !== i || n[62] !== r || n[63] !== Y || n[64] !== A || n[65] !== K || n[66] !== p || n[67] !== d || n[68] !== f || n[69] !== y || n[70] !== M ? (qe = FP(Md_, {
          addedRepoKeys: i,
          addedWorkspaceIds: r,
          includeSingleRepoLogicalEnvironments: A,
          model: K,
          onCloneRepo: p,
          onConnectSsh: d,
          onOpenFolder: f,
          pendingNewProject: y,
          targetScope: Y,
          topContent: M
        }), n[61] = i, n[62] = r, n[63] = Y, n[64] = A, n[65] = K, n[66] = p, n[67] = d, n[68] = f, n[69] = y, n[70] = M, n[71] = qe) : qe = n[71];
        let Ue;
        n[72] !== qe || n[73] !== Fe || n[74] !== we || n[75] !== Le ? (Ue = FP(Cl.Content, {
          "aria-label": Fe,
          footer: we,
          header: Le,
          layoutStyle: B4n.menuLayout,
          listStyle: B4n.menuList,
          maxHeight: jBi,
          maxWidth: kI,
          minWidth: UBi,
          size: "md",
          surfaceStyle: B4n.menuSurface,
          children: qe
        }), n[72] = qe, n[73] = Fe, n[74] = we, n[75] = Le, n[76] = Ue) : Ue = n[76];
        const Pe = Ue;
        let Oe;
        n[77] !== U || n[78] !== le ? (Oe = U.trim().length > 0 ? void 0 : le, n[77] = U, n[78] = le, n[79] = Oe) : Oe = n[79];
        let Je;
        n[80] !== Pe || n[81] !== Oe ? (Je = FP(A4n.Provider, {
          value: Oe,
          children: Pe
        }), n[80] = Pe, n[81] = Oe, n[82] = Je) : Je = n[82];
        let it;
        return n[83] !== be || n[84] !== Je ? (it = FP(mUi.Provider, {
          value: be,
          children: Je
        }), n[83] = be, n[84] = Je, n[85] = it) : it = n[85], it;
      });
    }
  });
import { c as A4s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as o5C, useState as nh_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as HE, jsxs as LUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function a5C(t) {
  const e = t?.target;
  return e !== null && typeof e == "object" && "closest" in e ? e : null;
}
function l5C(t) {
  if (t === void 0 || !("key" in t)) return !1;
  const e = t;
  return e.key === "Tab" && !e.ctrlKey && !e.metaKey && !e.altKey && a5C(t)?.closest(ih_) != null;
}
function c5C(t) {
  const e = A4s(6),
    {
      blocked: n,
      children: i
    } = t,
    [r, s] = nh_(!1);
  r && n && s(!1);
  let o;
  e[0] !== n ? (o = l => {
    l && n || s(l);
  }, e[0] = n, e[1] = o) : o = e[1];
  let a;
  return e[2] !== i || e[3] !== r || e[4] !== o ? (a = HE(Ua.SubMenu, {
    onOpenChange: o,
    open: r,
    children: i
  }), e[2] = i, e[3] = r, e[4] = o, e[5] = a) : a = e[5], a;
}
function u5C(t) {
  const e = A4s(10),
    {
      createError: n,
      isCreating: i,
      onCreate: r,
      value: s
    } = t;
  let o;
  e[0] !== i ? (o = i ? HE($t, {
    modifier: "spin",
    name: "loading"
  }) : HE($t, {
    name: "folder-plus"
  }), e[0] = i, e[1] = o) : o = e[1];
  let a;
  e[2] !== r ? (a = () => {
    r();
  }, e[2] = r, e[3] = a) : a = e[3];
  let l;
  return e[4] !== n || e[5] !== i || e[6] !== o || e[7] !== a || e[8] !== s ? (l = HE(bC, {
    closeOnSelect: !1,
    description: n,
    disabled: i,
    leading: o,
    onSelect: a,
    value: s,
    children: "New Folder"
  }), e[4] = n, e[5] = i, e[6] = o, e[7] = a, e[8] = s, e[9] = l) : l = e[9], l;
}
function d5C(t, e) {
  switch (t.kind) {
    case "new-project":
      return HE(bC, {
        leading: HE($t, {
          name: "plus"
        }),
        onSelect: e.handleSelectNewProject,
        value: t.value,
        children: yme
      }, t.value);
    case "connect-github":
      return HE(bC, {
        disabled: e.connectGithubBusy,
        leading: e.connectGithubBusy ? HE($t, {
          modifier: "spin",
          name: "loading"
        }) : HE($t, {
          name: "logo-github"
        }),
        onSelect: e.onConnectGithub,
        value: t.value,
        children: "Connect GitHub"
      }, t.value);
    case "use-existing":
      return LUi(c5C, {
        blocked: e.effectiveMultiSelectionMode,
        children: [HE(Ua.SubMenuTrigger, {
          "data-parent-search-value": t.value,
          disabled: e.effectiveMultiSelectionMode,
          leading: HE($t, {
            name: "folder-open"
          }),
          value: t.value,
          children: "Use Existing..."
        }), LUi(Ua.SubMenuContent, {
          "aria-label": Rbc,
          maxHeight: jBi,
          maxWidth: kI,
          minWidth: UBi,
          children: [e.onOpenFolder && HE(mn.Item, {
            disabled: e.effectiveMultiSelectionMode,
            leading: HE($t, {
              name: "folder-open"
            }),
            onSelect: e.onOpenFolder,
            children: "Open Folder"
          }), e.onOpenWorkspace && HE(mn.Item, {
            disabled: e.effectiveMultiSelectionMode,
            leading: HE($t, {
              name: "folders"
            }),
            onSelect: e.onOpenWorkspace,
            children: "Add Workspace"
          }), e.onCloneRepo && HE(mn.Item, {
            disabled: e.effectiveMultiSelectionMode,
            leading: HE($t, {
              name: "book"
            }),
            onSelect: e.handleCloneRepositoryPrompt,
            children: "Clone Repository"
          }), e.onConnectSsh && HE(mn.Item, {
            disabled: e.effectiveMultiSelectionMode,
            leading: HE($t, {
              name: "terminal-rectangle"
            }),
            onSelect: () => e.onConnectSsh?.(),
            children: "Connect via SSH"
          }), e.onConnectWsl && HE(mn.Item, {
            disabled: e.effectiveMultiSelectionMode,
            leading: HE($t, {
              name: "server"
            }),
            onSelect: e.onConnectWsl,
            children: "WSL"
          }), e.targetScope === "all" ? HE(mn.Section, {
            title: "Connect",
            children: Abc.map(n => HE(mn.Item, {
              disabled: e.effectiveMultiSelectionMode,
              leading: HE($t, {
                name: n.icon
              }),
              onSelect: n.id === "github" ? () => void e.githubConnect.connect() : e.handleConnectGitProvider,
              trailing: HE($t, {
                color: "tertiary",
                name: "arrow-right-up"
              }),
              children: n.label
            }, n.id))
          }) : null]
        })]
      }, t.value);
    case "new-folder":
      return HE(u5C, {
        createError: e.localGitRepoCreateError,
        isCreating: e.isCreatingLocalGitRepo,
        onCreate: () => {
          e.handleCreateLocalGitRepo();
        },
        value: t.value
      });
    default:
      return t;
  }
}
function h5C(t) {
  const e = A4s(24);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    trigger: a,
    open: r,
    onOpenChange: i,
    placement: o,
    extraSearchValues: n,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = o === void 0 ? "bottom-start" : o,
    [c, u] = nh_("");
  r === !1 && c !== "" && u("");
  let d;
  e[7] !== i ? (d = b => {
    b || u(""), i?.(b);
  }, e[7] = i, e[8] = d) : d = e[8];
  const h = d,
    p = r ?? !1;
  let f;
  e[9] !== p || e[10] !== c || e[11] !== h ? (f = {
    isOpen: p,
    kit: "search",
    searchValue: c,
    setIsOpen: h,
    setSearchValue: u
  }, e[9] = p, e[10] = c, e[11] = h, e[12] = f) : f = e[12];
  let g;
  e[13] !== n || e[14] !== p || e[15] !== l || e[16] !== s || e[17] !== c || e[18] !== h || e[19] !== a ? (g = HE(p5C, {
    ...s,
    extraSearchValues: n,
    isOpen: p,
    placement: l,
    searchValue: c,
    setIsOpen: h,
    setSearchValue: u,
    trigger: a
  }), e[13] = n, e[14] = p, e[15] = l, e[16] = s, e[17] = c, e[18] = h, e[19] = a, e[20] = g) : g = e[20];
  let _;
  return e[21] !== f || e[22] !== g ? (_ = HE(NNC, {
    value: f,
    children: g
  }), e[21] = f, e[22] = g, e[23] = _) : _ = e[23], _;
}
function p5C(t) {
  const e = A4s(74);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    isOpen: n,
    placement: i,
    searchValue: s,
    setIsOpen: o,
    setSearchValue: a,
    trigger: l,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  let c;
  e[8] !== n || e[9] !== r || e[10] !== s || e[11] !== o || e[12] !== a ? (c = {
    ...r,
    isOpen: n,
    keepPendingTicksOnClose: !0,
    searchValue: s,
    setIsOpen: o,
    setSearchValue: a
  }, e[8] = n, e[9] = r, e[10] = s, e[11] = o, e[12] = a, e[13] = c) : c = e[13];
  const u = Gd_(c),
    d = r.returnFocusOnSelect ?? !0;
  let h;
  e[14] !== o ? (h = (X, ee) => {
    if (!X && l5C(ee.event)) {
      ee.cancel();
      return;
    }
    o(X);
  }, e[14] = o, e[15] = h) : h = e[15];
  const p = h,
    f = u.cloudScope && u.multiRepoSelectionMode && u.multiRepoSelectedRepoKeys.size > 0;
  let g, _;
  if (e[16] !== f || e[17] !== u.parentSearchRows) {
    const X = FNC(u.parentSearchRows);
    g = f ? [...X.filter(g5C), {
      id: "footer",
      items: [$2.cloudMultiSelectDone]
    }] : X, _ = g.find(f5C), e[16] = f, e[17] = u.parentSearchRows, e[18] = g, e[19] = _;
  } else g = e[18], _ = e[19];
  const b = _;
  let y;
  e[20] !== u.parentSearchRows ? (y = new Map(Wtn(u.parentSearchRows, "footer").map(m5C)), e[20] = u.parentSearchRows, e[21] = y) : y = e[21];
  const S = y,
    k = Wtn(u.parentSearchRows, "search"),
    w = Wtn(u.parentSearchRows, "pinned"),
    T = u.hasSearchQuery && k.length === 0 && w.length === 0 && u.localFolderMatchState.status !== "checking" ? u.environmentsSearching ? "Loading environments\u2026" : "No results found" : null,
    I = u.originRepoUnificationEnabled;
  let A;
  e[22] !== u.shortRepoNames || e[23] !== s ? (A = s.trim().length > 0 ? void 0 : u.shortRepoNames, e[22] = u.shortRepoNames, e[23] = s, e[24] = A) : A = e[24];
  let P;
  e[25] !== l ? (P = HE(Ua.Trigger, {
    children: l
  }), e[25] = l, e[26] = P) : P = e[26];
  const M = u.menuAriaLabel,
    N = i === "bottom-end" ? "bottom-start" : i;
  let O;
  e[27] !== u.searchCatalog ? (O = u.searchCatalog.join(`
`), e[27] = u.searchCatalog, e[28] = O) : O = e[28];
  let U;
  e[29] !== O ? (U = HE("span", {
    "data-parent-search-catalog": O,
    hidden: !0
  }), e[29] = O, e[30] = U) : U = e[30];
  let j;
  e[31] !== u.searchPlaceholder ? (j = HE(Ua.Input, {
    ref: Cu_,
    "aria-label": u.searchPlaceholder,
    placeholder: u.searchPlaceholder
  }), e[31] = u.searchPlaceholder, e[32] = j) : j = e[32];
  let $;
  e[33] !== T ? ($ = HE(Ua.Status, {
    children: T
  }), e[33] = T, e[34] = $) : $ = e[34];
  let H;
  e[35] !== b || e[36] !== S || e[37] !== u ? (H = b !== void 0 ? HE(Ua.Footer, {
    group: b,
    children: (X, ee) => {
      if (X === $2.cloudMultiSelectDone) return HE(kbc, {
        canCommit: !0,
        fallbackWorkspaceName: "",
        onCommit: u.handleCloudMultiSelectDone,
        showWorkspaceName: !1,
        value: X,
        workspaceName: ""
      }, X);
      const te = S.get(X);
      if (te === void 0) return null;
      const ie = b.items[ee - 1],
        re = ie !== void 0 ? S.get(ie) : void 0;
      return LUi(o5C, {
        children: [te.kind === "use-existing" && re?.kind === "new-project" ? HE(Ua.SectionDivider, {}) : null, d5C(te, u)]
      }, X);
    }
  }) : void 0, e[35] = b, e[36] = S, e[37] = u, e[38] = H) : H = e[38];
  let W;
  e[39] !== u || e[40] !== r.addedRepoKeys || e[41] !== r.addedWorkspaceIds || e[42] !== r.includeSingleRepoLogicalEnvironments || e[43] !== r.onCloneRepo || e[44] !== r.onConnectSsh || e[45] !== r.onOpenFolder || e[46] !== r.pendingNewProject || e[47] !== r.topContent ? (W = HE(Ua.ScrollArea, {
    children: HE(Md_, {
      addedRepoKeys: r.addedRepoKeys,
      addedWorkspaceIds: r.addedWorkspaceIds,
      includeSingleRepoLogicalEnvironments: r.includeSingleRepoLogicalEnvironments,
      model: u,
      onCloneRepo: r.onCloneRepo,
      onConnectSsh: r.onConnectSsh,
      onOpenFolder: r.onOpenFolder,
      pendingNewProject: r.pendingNewProject,
      targetScope: u.effectiveTargetScope,
      topContent: r.topContent
    })
  }), e[39] = u, e[40] = r.addedRepoKeys, e[41] = r.addedWorkspaceIds, e[42] = r.includeSingleRepoLogicalEnvironments, e[43] = r.onCloneRepo, e[44] = r.onConnectSsh, e[45] = r.onOpenFolder, e[46] = r.pendingNewProject, e[47] = r.topContent, e[48] = W) : W = e[48];
  let z;
  e[49] !== H || e[50] !== W ? (z = HE(Ua.List, {
    footer: H,
    children: W
  }), e[49] = H, e[50] = W, e[51] = z) : z = e[51];
  let K;
  e[52] !== u.menuAriaLabel || e[53] !== U || e[54] !== j || e[55] !== $ || e[56] !== z || e[57] !== N ? (K = LUi(Ua.Content, {
    "aria-label": M,
    maxHeight: jBi,
    maxWidth: kI,
    minWidth: UBi,
    placement: N,
    children: [U, j, $, z]
  }), e[52] = u.menuAriaLabel, e[53] = U, e[54] = j, e[55] = $, e[56] = z, e[57] = N, e[58] = K) : K = e[58];
  let G;
  e[59] !== g || e[60] !== p || e[61] !== n || e[62] !== d || e[63] !== s || e[64] !== a || e[65] !== K || e[66] !== P ? (G = LUi(Ua.Root, {
    filteredItems: g,
    groups: g,
    inputValue: s,
    onInputValueChange: a,
    onOpenChange: p,
    open: n,
    mode: "action",
    returnFocusOnSelect: d,
    children: [P, K]
  }), e[59] = g, e[60] = p, e[61] = n, e[62] = d, e[63] = s, e[64] = a, e[65] = K, e[66] = P, e[67] = G) : G = e[67];
  let Y;
  e[68] !== G || e[69] !== A ? (Y = HE(A4n.Provider, {
    value: A,
    children: G
  }), e[68] = G, e[69] = A, e[70] = Y) : Y = e[70];
  let Q;
  return e[71] !== u.originRepoUnificationEnabled || e[72] !== Y ? (Q = HE(mUi.Provider, {
    value: I,
    children: Y
  }), e[71] = u.originRepoUnificationEnabled, e[72] = Y, e[73] = Q) : Q = e[73], Q;
}
function m5C(t) {
  return [t.value, t];
}
function f5C(t) {
  return t.id === "footer";
}
function g5C(t) {
  return t.id !== "footer";
}
var Rbc,
  ih_,
  v5C = L({
    "project-selector-search-menu-content.react.js"() {
      "use strict";

      E(), Rt(), Xx(), m7(), Sd_(), n4s(), Jme(), b7e(), Dd_(), u4s(), s3e(), R4n(), Zd_(), Rbc = "Use Existing", ih_ = `[data-component="search-menu-popup"], [data-component="menu-popup"][aria-label="${Rbc}"]`;
    }
  });
function rh_(t) {
  return yb("glass_project_picker_new_menu", t);
}
var sh_ = L({
  "use-project-picker-new-menu.react.js"() {
    "use strict";

    E(), pu();
  }
});
import { c as _5C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Pbc, jsxs as b5C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Mbc(t) {
  const e = _5C(18);
  if (rh_(t.open === !0)) {
    let d;
    return e[0] !== t ? (d = Pbc(h5C, {
      ...t
    }), e[0] = t, e[1] = d) : d = e[1], d;
  }
  let i, r, s, o, a;
  e[2] !== t ? ({
    onOpenChange: r,
    open: s,
    placement: o,
    trigger: a,
    ...i
  } = t, e[2] = t, e[3] = i, e[4] = r, e[5] = s, e[6] = o, e[7] = a) : (i = e[3], r = e[4], s = e[5], o = e[6], a = e[7]);
  let l;
  e[8] !== a ? (l = Pbc(Cl.Trigger, {
    children: a
  }), e[8] = a, e[9] = l) : l = e[9];
  let c;
  e[10] !== i ? (c = Pbc(s5C, {
    ...i
  }), e[10] = i, e[11] = c) : c = e[11];
  let u;
  return e[12] !== r || e[13] !== s || e[14] !== o || e[15] !== l || e[16] !== c ? (u = b5C(Cl, {
    onOpenChange: r,
    open: s,
    placement: o,
    children: [l, c]
  }), e[12] = r, e[13] = s, e[14] = o, e[15] = l, e[16] = c, e[17] = u) : u = e[17], u;
}
var oh_ = L({
  "project-selector-menu.react.js"() {
    "use strict";

    E(), Rt(), th_(), v5C(), sh_();
  }
});
import { c as y5C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Dbc() {
  const t = y5C(2),
    e = Qe(RPn),
    n = zu(e.remoteExplorerItems);
  let i;
  return t[0] !== n ? (i = zWf(n), t[0] = n, t[1] = i) : i = t[1], i;
}
var Nbc = L({
  "use-explorer-suggested-projects.react.js"() {
    "use strict";

    E(), CPi(), VWf(), kd(), Yn();
  }
});
import { useEffect as S5C, useState as k5C } from "./react-runtime/react/esm-index-production.js";
function ah_(t) {
  return Kl(t) && !ZJ(t);
}
function lh_(t) {
  const e = t.workspaceIdentifier;
  if (!ah_(e)) return;
  const n = {
    type: "workspace",
    id: `workspace:${e.id}`,
    name: t.displayName,
    workspaceIdentifier: e,
    remoteAuthority: e.uri.authority || void 0
  };
  return mN(n);
}
function ch_() {
  const {
      workspace: t
    } = ox(),
    e = Qe(J_),
    n = Qe(SU),
    [i, r] = k5C(() => lh_(t));
  return S5C(() => {
    let s = !1,
      o = 0;
    const a = () => {
      const c = ++o,
        u = lh_(t);
      u && r(u);
      const h = e.getWorkspace().folders[0];
      if (!h) {
        r(u);
        return;
      }
      const p = h.uri;
      n.getSingleFolderWorkspaceIdentifier(p).then(f => {
        if (s || c !== o) return;
        if (!f || !ah_(f)) {
          r(u);
          return;
        }
        const g = {
          type: "workspace",
          id: `workspace:${f.id}`,
          name: h.name,
          workspaceIdentifier: f,
          remoteAuthority: f.uri.authority || void 0
        };
        r(mN(g));
      }).catch(() => {
        s || c !== o || r(u);
      });
    };
    a();
    const l = e.onDidChangeWorkspaceFolders(a);
    return () => {
      s = !0, l.dispose();
    };
  }, [t, e, n]), i;
}
var uh_ = L({
  "use-glass-worktree-prime-workspace-target.react.js"() {
    "use strict";

    E(), JG(), Sd(), Yn(), r6(), mm(), bT();
  }
});
import { c as w5C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as C5C } from "./react-runtime/react/esm-index-production.js";
function XPt() {
  const t = w5C(6),
    e = Qe(uBi);
  let n;
  t[0] !== e ? (n = s => {
    const o = e.onDidChange(s);
    return () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  let i;
  t[2] !== e ? (i = () => e.getSnapshot(), t[2] = e, t[3] = i) : i = t[3];
  let r;
  return t[4] !== e ? (r = () => e.getSnapshot(), t[4] = e, t[5] = r) : r = t[5], C5C(n, i, r);
}
var QPt = L({
  "use-private-worker-gating.react.js"() {
    "use strict";

    E(), Yn(), R3s();
  }
});
import { c as T5C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as dh_ } from "./react-runtime/react/esm-index-production.js";
function Lbc(t) {
  return {
    type: "workspace",
    id: `workspace:${t.id.id}`,
    name: t.displayName,
    workspaceIdentifier: t.id,
    repoUrls: t.repoUrls,
    remoteAuthority: t.remoteAuthority
  };
}
function E5C(t) {
  const {
      workspaceSiblingCount: e,
      primaryCloudSiblingCount: n,
      requirePrivateWorkers: i,
      selfHostedAvailable: r,
      remoteControlAvailable: s,
      myMachineCount: o,
      showUnavailableLocalOption: a = !1
    } = t,
    l = i ? 0 : 1,
    c = r === !0 ? 1 : 0,
    u = s === !0 && o > 0 ? 1 : 0;
  return e + n * l + c + u + (a ? 1 : 0);
}
function hh_(t) {
  switch (t.type) {
    case "local":
      return 0;
    case "remote-ssh":
    case "remote-wsl":
    case "dev-container":
      return 1;
    case "background-agent":
      return 2;
    default:
      return t;
  }
}
function ph_(t, e) {
  const n = hh_(c_(t.project.remoteAuthority)) - hh_(c_(e.project.remoteAuthority));
  return n !== 0 ? n : t.project.worktreePath && !e.project.worktreePath ? 1 : !t.project.worktreePath && e.project.worktreePath ? -1 : 0;
}
function I5C(t, e) {
  return t.type === "cloud" ? e.type === "cloud" ? 0 : 1 : e.type === "cloud" ? -1 : ph_(t, e);
}
function x5C(t, e) {
  return t.type === "workspace" && t.project.workspaceIdentifier.id === e;
}
function A5C(t) {
  const e = Obc.get(t);
  if (e !== void 0) return e;
  const n = i => t.onChange(() => i());
  return Obc.set(t, n), n;
}
function mh_(t) {
  if (t.type === "workspace") return ["workspace", t.project.workspaceIdentifier.id, t.project.worktreePath ?? "", t.project.name, t.project.remoteAuthority ?? "", (t.project.repoUrls ?? []).slice().sort().join("\0")].join("\0");
  const e = t.template;
  return ["cloud", lIi(e), S2i(e), d4e(e) ?? "", e.type === "gitRepo" ? e.mirrorGithubNodeId ?? e.scmRepoNodeId ?? "" : ""].join("\0");
}
function fh_(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      r = e[n];
    if (i === void 0 || r === void 0 || mh_(i) !== mh_(r)) return !1;
  }
  return !0;
}
function R5C(t, e) {
  return fh_(t.primarySiblings, e.primarySiblings) && fh_(t.suggestedSiblings, e.suggestedSiblings);
}
function P5C(t) {
  const {
    siblingSections: e,
    repoGroup: n,
    repoBackedSelectedTarget: i,
    selectedWorkspaceId: r,
    removedRecentProjects: s,
    recentProjects: o,
    compatibleGlassWorktreePrimeFallback: a,
    workspaceMetadataService: l
  } = t;
  if (!n) return {
    primarySiblings: [],
    suggestedSiblings: []
  };
  const c = b => b.type === "workspace" && !x5C(b, r) && HRt(b.project.workspaceIdentifier, s),
    u = [...e.primarySiblings].filter(b => !c(b)).sort(I5C),
    d = [...e.suggestedSiblings].filter(b => !c(b)).sort(ph_),
    h = VG(n),
    p = [];
  for (const b of o) {
    if (!lS(b)) continue;
    const y = VG(dut(b)),
      S = cGf([...u, ...d, ...p], b),
      k = Pwl(b, i, l);
    c({
      type: "workspace",
      project: b
    }) || y !== h || S || k !== "primary" || p.push({
      type: "workspace",
      project: b
    });
  }
  p.length > 0 && u.unshift(...p);
  const f = a === void 0 ? void 0 : Lbc(a),
    g = f?.workspaceIdentifier;
  return f !== void 0 && g !== void 0 && !ZJ(g) && !c({
    type: "workspace",
    project: f
  }) && !cGf([...u, ...d], f) && u.unshift({
    type: "workspace",
    project: f
  }), {
    primarySiblings: u,
    suggestedSiblings: d
  };
}
function M5C({
  cloudProjects: t,
  logicalEnvironments: e,
  repoGroup: n,
  selectedTarget: i
}) {
  if (i === void 0 || !ru(i) || n?.type !== "repo" || n.repoUrls.length <= 1) return;
  const r = fxv({
    displayName: i.displayName,
    logicalEnvironments: e,
    repoUrls: n.repoUrls
  }) ?? UAt({
    repoUrls: n.repoUrls,
    cloudProjects: t ?? []
  });
  return r === void 0 ? void 0 : {
    ...r,
    startTargetSelection: "repos"
  };
}