function c6C(t) {
  const e = Cd_(71),
    {
      anyRepoPool: n,
      repositoryPoolName: i,
      addedRepoKeys: r,
      addedWorkspaceIds: s,
      catalogPending: o,
      searchFirstRepoPicker: a,
      originReposSearchOnly: l,
      createFolderError: c,
      createFolderPending: u,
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
    re = a === void 0 ? !1 : a,
    se = l === void 0 ? !1 : l,
    oe = u === void 0 ? !1 : u,
    le = d === void 0 ? !1 : d,
    ce = k === void 0 ? Cbc : k,
    ae = w === void 0 ? !0 : w;
  let de;
  e[0] !== te || e[1] !== g || e[2] !== y || e[3] !== ae || e[4] !== T || e[5] !== ce || e[6] !== i || e[7] !== X || e[8] !== ee ? (de = ad_({
    anyRepoPool: te,
    localMultiSelectEnabled: g,
    localMultiSelectionMode: y,
    logicalEnvironments: ce,
    multiRepoEnabled: ae,
    multiRepoSelectionMode: T,
    repositoryPoolName: i,
    selectedTarget: X,
    target: ee
  }), e[0] = te, e[1] = g, e[2] = y, e[3] = ae, e[4] = T, e[5] = ce, e[6] = i, e[7] = X, e[8] = ee, e[9] = de) : de = e[9];
  const {
      inCloudMultiSelect: ue,
      inLocalMultiSelect: pe,
      inMultiSelect: me,
      logicalEnvironments: fe,
      supportsLocalMultiSelect: be,
      supportsMultiSelect: ge,
      triggerDisabled: _e
    } = de,
    [Ee, ye] = a6C(!1);
  let Te;
  e[10] !== me || e[11] !== _e ? (Te = Ue => {
    Ue && _e || !Ue && me || ye(Ue);
  }, e[10] = me, e[11] = _e, e[12] = Te) : Te = e[12];
  const Ce = Te;
  let De;
  e[13] !== ee.icon ? (De = Qx($t, {
    name: ee.icon
  }), e[13] = ee.icon, e[14] = De) : De = e[14];
  const Re = De,
    Me = ee.type === "cloud" ? 0 : void 0;
  let Fe;
  e[15] !== ee.name || e[16] !== Re || e[17] !== _e ? (Fe = Qx(I4n, {
    disabled: _e,
    label: ee.name,
    leading: Re,
    children: ee.name
  }), e[15] = ee.name, e[16] = Re, e[17] = _e, e[18] = Fe) : Fe = e[18];
  const we = ee.type === "cloud" || ee.projects.length > 0 || fe.length > 0 || le;
  let $e;
  e[19] !== r || e[20] !== s || e[21] !== te || e[22] !== ie || e[23] !== c || e[24] !== oe || e[25] !== le || e[26] !== ue || e[27] !== pe || e[28] !== me || e[29] !== h || e[30] !== p || e[31] !== f || e[32] !== _ || e[33] !== b || e[34] !== S || e[35] !== fe || e[36] !== Y || e[37] !== I || e[38] !== A || e[39] !== P || e[40] !== M || e[41] !== N || e[42] !== O || e[43] !== U || e[44] !== j || e[45] !== $ || e[46] !== H || e[47] !== W || e[48] !== z || e[49] !== K || e[50] !== G || e[51] !== se || e[52] !== i || e[53] !== re || e[54] !== Q || e[55] !== X || e[56] !== be || e[57] !== ge || e[58] !== ee ? ($e = Qx(l6C, {
    anyRepoPool: te,
    repositoryPoolName: i,
    addedRepoKeys: r,
    addedWorkspaceIds: s,
    catalogPending: ie,
    searchFirstRepoPicker: re,
    originReposSearchOnly: se,
    createFolderError: c,
    createFolderPending: oe,
    environmentsLoading: le,
    inCloudMultiSelect: ue,
    inLocalMultiSelect: pe,
    inMultiSelect: me,
    localCanCreate: h,
    localCreateError: p,
    localFallbackWorkspaceName: f,
    localMultiSelectableIds: _,
    localMultiSelectedIds: b,
    localWorkspaceName: S,
    logicalEnvironments: fe,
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
    supportsLocalMultiSelect: be,
    supportsMultiSelect: ge,
    target: ee
  }), e[19] = r, e[20] = s, e[21] = te, e[22] = ie, e[23] = c, e[24] = oe, e[25] = le, e[26] = ue, e[27] = pe, e[28] = me, e[29] = h, e[30] = p, e[31] = f, e[32] = _, e[33] = b, e[34] = S, e[35] = fe, e[36] = Y, e[37] = I, e[38] = A, e[39] = P, e[40] = M, e[41] = N, e[42] = O, e[43] = U, e[44] = j, e[45] = $, e[46] = H, e[47] = W, e[48] = z, e[49] = K, e[50] = G, e[51] = se, e[52] = i, e[53] = re, e[54] = Q, e[55] = X, e[56] = be, e[57] = ge, e[58] = ee, e[59] = $e) : $e = e[59];
  let Le;
  e[60] !== we || e[61] !== $e || e[62] !== ee.name ? (Le = Qx(x4n, {
    "aria-label": ee.name,
    maxHeight: mLs,
    width: pLs,
    searchFirst: we,
    size: "md",
    surfaceStyle: C4s.submenuSurface,
    children: $e
  }), e[60] = we, e[61] = $e, e[62] = ee.name, e[63] = Le) : Le = e[63];
  let qe;
  return e[64] !== Ce || e[65] !== me || e[66] !== Ee || e[67] !== Me || e[68] !== Fe || e[69] !== Le ? (qe = Vtn(Cl.SubMenu, {
    onOpenChange: Ce,
    open: Ee,
    placement: "right-start",
    suppressSiblingPointerGuard: me,
    trigger: "hover",
    hoverOpenDelay: Me,
    children: [Fe, Le]
  }), e[64] = Ce, e[65] = me, e[66] = Ee, e[67] = Me, e[68] = Fe, e[69] = Le, e[70] = qe) : qe = e[70], qe;
}
var C4s,
  Cbc,
  Ed_,
  u6C = L({
    "project-selector-target-flyout.react.js"() {
      "use strict";

      E(), Rt(), xS(), d2t(), Xx(), y4s(), qPt(), pu(), $tn(), VKe(), Yn(), MAt(), zPt(), EUi(), O4n(), bd_(), SL(), ybc(), gd_(), Jme(), Jdt(), bT(), r6C(), R4n(), Gtn(), C4s = {
        submenuSurface: {
          kaIpWk: "glass-1m7fhj7",
          $$css: !0
        },
        submenuSearchRow: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kB7OPa: "glass-9f619",
          kVAEAm: "glass-1n2onr6",
          k87sOh: "glass-13vifvy",
          kY2c9j: "glass-1vjfegm",
          kZKoxP: "glass-t7dq6l",
          kLKAdn: "glass-13ly8rp",
          kpe85a: "glass-1yxiud8",
          kGO01o: "glass-1rgtt3y",
          kE3dHu: "glass-yab65l",
          kWkggS: "glass-f1vpex",
          k5JduY: "glass-1s928wv",
          kwXMNM: "glass-1j6awrg",
          kLxBhq: "glass-t16qzi",
          k8Iv0R: "glass-1xrz1ek",
          kH8cDV: "glass-kuk3n6",
          k4zj60: "glass-cock1l",
          ks3ayO: "glass-dpb96d",
          kloYau: "glass-2q1x1w",
          $$css: !0
        },
        submenuToggleRow: {
          kVAEAm: "glass-1n2onr6",
          keoZOQ: "glass-1k5org8",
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
        }
      }, Cbc = [], Ed_ = s6C(function ({
        anyRepoPool: e = !1,
        repositoryPoolName: n,
        addedRepoKeys: i,
        addedWorkspaceIds: r,
        catalogPending: s,
        searchFirstRepoPicker: o,
        originReposSearchOnly: a,
        createFolderError: l,
        createFolderPending: c,
        environmentsLoading: u,
        inCloudMultiSelect: d,
        inLocalMultiSelect: h,
        inMultiSelect: p,
        localCanCreate: f,
        localCreateError: g,
        localFallbackWorkspaceName: _,
        localMultiSelectableIds: b,
        localMultiSelectedIds: y,
        localWorkspaceName: S,
        logicalEnvironments: k,
        onCloudMultiSelectDone: w,
        onConnectSsh: T,
        onCreateFolder: I,
        onCreateLocalWorkspace: A,
        onEditMultiRootWorkspace: P,
        onLocalSelectMultipleMode: M,
        onLocalSelectSingleMode: N,
        onLocalWorkspaceNameChange: O,
        onOpenFolder: U,
        onSelectMultipleMode: j,
        onSelectSingleMode: $,
        onSelectTarget: H,
        onToggleCloudProject: W,
        onToggleLocalProject: z,
        maxMultiRepoSelectionCount: K,
        selectedCloudRepoKeys: G,
        selectedTarget: Y,
        supportsLocalMultiSelect: Q,
        supportsMultiSelect: X,
        target: ee,
        searchValue: te
      }) {
        const ie = JCs(),
          re = o6C(),
          se = PAt(),
          oe = pUi(),
          le = te.trim(),
          ce = Qe($1),
          ae = ee.type === "cloud" && n === void 0,
          de = ae && o,
          {
            environments: ue,
            isSearching: pe
          } = dUi({
            cloudEnvService: ce,
            searchQuery: ae ? le : void 0
          }),
          {
            hits: me,
            isSearching: fe,
            catalogIncomplete: be
          } = b4s({
            cloudEnvService: ce,
            searchQuery: de ? le : void 0
          }),
          ge = be || a,
          {
            data: _e,
            isSettled: Ee
          } = jtn({
            enabled: de && le.length > 0,
            search: le
          }),
          ye = de && le.length > 0 && !Ee,
          Te = pe || fe || ye,
          Ce = _l("cloud_agent_origin_repos"),
          {
            preferredRepoSource: De
          } = B6n(),
          {
            flyoutProjects: Re,
            searchHitTemplates: Me
          } = S7e(() => {
            const bt = ee.projects.flatMap(jt => jt.type === "cloud" ? [jt.template] : []),
              {
                listed: It,
                appended: Et
              } = rxv({
                listedProjects: bt,
                providerHits: me,
                originHits: de && le.length > 0 ? _e : [],
                originReposEnabled: Ce,
                preferredRepoSource: De
              });
            if (Et.length === 0 && It.every((jt, Ft) => jt === bt[Ft])) return {
              flyoutProjects: ee.projects,
              searchHitTemplates: Et
            };
            let Tt = 0;
            return {
              flyoutProjects: [...ee.projects.flatMap(jt => {
                if (jt.type !== "cloud") return [jt];
                const Ft = It[Tt++];
                return Ft === void 0 ? [] : [Ft === jt.template ? jt : {
                  type: "cloud",
                  template: Ft
                }];
              }), ...Et.map(jt => ({
                type: "cloud",
                template: jt
              }))],
              searchHitTemplates: Et
            };
          }, [de, Ce, De, le, me, _e, ee.projects]),
          Fe = d4s(),
          we = S7e(() => Me.length === 0 ? Fe : Au_(Fe, Re.flatMap(bt => bt.type === "cloud" ? [bt.template] : [])), [Re, Fe, Me]),
          $e = S7e(() => dd_({
            logicalEnvironments: k,
            searchedEnvironments: n === void 0 ? ue : Cbc,
            query: le
          }), [k, le, n, ue]),
          Le = S7e(() => Re.flatMap(bt => bt.type === "cloud" ? [bt.template] : []), [Re]),
          qe = S7e(() => rdt(Le), [Le]),
          Ue = S7e(() => d ? qe.filter(bt => G.has(Y$(bt))) : [], [d, G, qe]),
          Pe = S7e(() => ud_({
            ...ee,
            projects: Re
          }, n), [Re, n, ee]),
          Oe = S7e(() => ed_(Y, n), [n, Y]),
          Je = Pe.length > 0,
          it = S7e(() => Pe.filter(bt => hd_(bt, le, se, oe)), [Pe, oe, le, se]),
          rt = S7e(() => {
            if (le.length === 0) return $e;
            const bt = le.toLowerCase();
            return $e.filter(It => zec({
              environment: It,
              normalizedSearch: bt
            }));
          }, [$e, le]),
          Ke = de && le.length === 0 && !d,
          nt = S7e(() => Ke ? cxv(rt, it) : {
            environments: rt,
            projects: it
          }, [Ke, rt, it]),
          ze = n === void 0 && (u || Te) && rt.length === 0,
          ct = s && it.length === 0,
          ht = d ? 0 : $e.length,
          xe = d ? 0 : rt.length,
          lt = Je || ht > 0 || ze || ct || de && ge,
          He = le.length > 0 && !ze && !ct && it.length === 0 && xe === 0,
          Ne = (X || Q) && (p || s || it.length >= 2),
          tt = lt ? Vtn(Td_, {
            children: [n !== void 0 && ct ? Qx(Cl.LoadingState, {
              children: "Loading repositories\u2026"
            }) : d ? null : Qx(mbc, {
              environmentsLoading: n === void 0 && (u || Te),
              ignoreSearch: !0,
              loadingLabel: Te ? "Loading environments\u2026" : "Loading repos\u2026",
              logicalEnvironments: nt.environments,
              onSelectTarget: n === void 0 ? H : bt => H(td_(bt, n)),
              selectedTarget: Y
            }), nt.projects.map(bt => {
              if (bt.type === "workspace") {
                if (h) return Qx(Sbc, {
                  localMultiSelectableIds: b,
                  localMultiSelectedIds: y,
                  onSelectTarget: H,
                  onToggleLocalProject: z,
                  project: bt.project
                }, bt.project.id);
                const It = r?.has(bt.project.workspaceIdentifier.id) ?? !1;
                return Qx(y7e, {
                  disabled: It,
                  folderTitle: "truncated-path",
                  hideLocationHost: !0,
                  icon: kOi(bt.project),
                  ignoreSearch: !0,
                  isSelected: uut(bt.project, Y),
                  onSelectTarget: H,
                  project: bt.project,
                  rightAccessory: ie(bt.project) && P ? Qx(_bc, {
                    ariaLabel: `Edit ${bt.project.name}`,
                    onEdit: () => {
                      P(bt.project);
                    }
                  }) : void 0,
                  tooltip: It ? Qx(to, {
                    title: "Already added"
                  }) : void 0
                }, bt.project.id);
              }
              return Qx(_4s, {
                addedRepoKeys: i,
                icon: "folder",
                ignoreSearch: !0,
                inCloudMultiSelect: d,
                isSelected: Oe?.has(Y$(bt.template)),
                onSelectOverride: n === void 0 ? void 0 : () => H(e || F4n(Y) === n ? GBl({
                  poolName: n,
                  repoUrl: _U(bt.template),
                  cloudProjects: [bt.template]
                }) : SOi({
                  poolName: n,
                  repoUrl: _U(bt.template),
                  cloudProjects: [bt.template]
                })),
                onSelectTarget: H,
                onToggleCloudProject: W,
                repoTitleOnly: !0,
                maxMultiRepoSelectionCount: K,
                selectedCloudRepoKeys: G,
                selectedTarget: Y,
                template: bt.template
              }, HAt(bt.template));
            })]
          }) : Qx(a3e, {
            children: n !== void 0 ? "No repositories" : ee.type === "cloud" ? "No repos" : "No projects"
          }),
          ot = He && ee.type === "local" && ee.id === "local" && I !== void 0 && cd_(le),
          gt = l !== void 0 && l.name === le ? l.message : void 0,
          pt = ot ? Vtn(Td_, {
            children: [Qx(bC, {
              closeOnSelect: !1,
              disabled: c,
              ignoreSearch: !0,
              label: `Create New "${le}" Folder`,
              leading: c ? Qx($t, {
                modifier: "spin",
                name: "loading"
              }) : Qx($t, {
                name: "folder-plus"
              }),
              onSelect: () => I(le),
              children: Qx(Cl.TextItem, {
                inline: !0,
                title: `Create New "${le}" Folder`
              })
            }), gt !== void 0 ? Qx(a3e, {
              children: gt
            }) : null]
          }) : Qx(a3e, {
            children: "No results found"
          }),
          mt = He ? pt : tt;
        return Vtn(A4n.Provider, {
          value: we,
          children: [lt ? Qx(Q_c, {
            placeholder: n !== void 0 ? "Search repositories..." : ld_(ee),
            rootStyle: C4s.submenuSearchRow
          }) : null, Ne ? Qx(Z_c, {
            checked: d || h,
            ignoreSearch: !0,
            leading: Qx($t, {
              name: "folders"
            }),
            rootStyle: C4s.submenuToggleRow,
            switchVariant: "primary",
            onChange: bt => {
              bt ? ee.type === "cloud" ? j() : M() : ee.type === "cloud" ? $() : N();
            },
            children: "Select Multiple"
          }) : null, Qx(_d_, {
            hideLeadingDivider: !0,
            inLocalMultiSelect: h,
            localMultiSelectableIds: b,
            localMultiSelectedIds: y,
            onSelectTarget: H,
            onToggleLocalProject: z,
            projects: ee.projects
          }), Qx(fbc, {
            addedRepoKeys: i,
            hideLeadingDivider: !0,
            ignoreSearch: !0,
            inCloudMultiSelect: d,
            onSelectTarget: H,
            onToggleCloudProject: W,
            maxMultiRepoSelectionCount: K,
            selectedCloudRepoKeys: G,
            selectedCloudRows: Ue,
            selectedTarget: Y
          }), lt && !Ne ? Qx("div", {
            className: "glass-uve7l6",
            children: mt
          }) : mt, ee.type === "local" && ee.id === "local" && U ? Qx(WF, {
            noDivider: He && ot,
            trailingDividerVisibility: h && y.size >= 1 ? "hidden" : void 0,
            children: Qx(bC, {
              ignoreSearch: !0,
              leading: Qx($t, {
                name: "folder-open"
              }),
              onSelect: U,
              children: "Open Folder"
            })
          }) : null, ee.sshRemoteAuthority !== void 0 && T ? Qx(WF, {
            children: Qx(bC, {
              ignoreSearch: !0,
              leading: Qx($t, {
                name: "folder-open"
              }),
              onSelect: () => T(ee.sshRemoteAuthority),
              children: "Open Folder"
            })
          }) : null, h && y.size >= 1 ? Vtn("div", {
            className: "glass-7wzq59 glass-1ey2m1c glass-1vjfegm glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-11twubx glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-f1vpex glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-tmfv51 glass-grx6d4 glass-y80zi5 glass-1850n35 glass-kk1bqk",
            children: [Vtn("div", {
              className: "glass-78zum5 glass-dt5ytf glass-11twubx",
              children: [Qx("label", {
                htmlFor: re,
                className: "glass-19aaqeu glass-y5h43f glass-19ji09o",
                children: "Workspace Name"
              }), Vtn("div", {
                className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy",
                children: [Qx(n6C, {
                  id: re,
                  onWorkspaceNameChange: O,
                  placeholder: y.size >= 2 ? _ : "Workspace name",
                  value: S,
                  variant: "default"
                }), Qx(Fn, {
                  disabled: !f,
                  onClick: () => {
                    A();
                  },
                  onMouseDown: bt => {
                    bt.preventDefault();
                  },
                  size: "sm",
                  variant: "primary",
                  children: "Done"
                })]
              })]
            }), g !== void 0 ? Qx("div", {
              className: "glass-1jh5svw glass-y5h43f glass-19ji09o",
              role: "alert",
              children: g
            }) : null]
          }) : null, d && G.size > 0 && w ? Qx("div", {
            className: "glass-7wzq59 glass-1ey2m1c glass-1vjfegm glass-78zum5 glass-dt5ytf glass-11twubx glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-f1vpex glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-tmfv51 glass-grx6d4 glass-y80zi5 glass-1850n35 glass-kk1bqk glass-uk3077",
            children: Qx(Ju_, {
              onDone: w
            })
          }) : null]
        });
      });
    }
  });
import { c as d6C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Oce, jsxs as Tbc, Fragment as h6C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Id_(t, e, n, i, r = !0) {
  const s = (e ?? []).map(h => ({
      type: "cloud",
      template: h
    })),
    o = {
      id: "cloud",
      name: "Remote",
      type: "cloud",
      icon: "cloud",
      projects: s
    },
    a = i !== void 0 ? {
      id: `pool:${i}`,
      name: `On ${i}`,
      type: "cloud",
      icon: "server",
      repositoryPoolName: i,
      projects: s
    } : void 0,
    l = a !== void 0 ? [o, a] : [o];
  if (n === "cloud") return l;
  const c = new Map();
  for (const h of t) {
    const p = c_(h.remoteAuthority);
    let f;
    if (p.type === "local") f = "local";else if (p.type === "remote-ssh") f = `ssh:${p.host}`;else if (p.type === "remote-wsl") f = `wsl:${p.host}`;else if (p.type === "dev-container") f = `devcontainer:${p.name}`;else continue;
    const g = c.get(f) ?? [];
    g.push({
      type: "workspace",
      project: h
    }), c.set(f, g);
  }
  const u = UX(),
    d = [{
      id: "local",
      name: r ? `On ${u}` : u,
      type: "local",
      icon: "laptop",
      projects: c.get("local") ?? []
    }];
  n === "all" && d.push(...l);
  for (const [h, p] of c) if (h !== "local") if (h.startsWith("ssh:") || h.startsWith("wsl:")) {
    const f = h.startsWith("ssh:") ? p.find(g => g.type === "workspace" && FNn(g.project.remoteAuthority) !== void 0) : void 0;
    d.push({
      id: h,
      name: h.substring(4),
      type: "local",
      icon: "server",
      projects: p,
      sshRemoteAuthority: f?.project.remoteAuthority
    });
  } else h.startsWith("devcontainer:") && d.push({
    id: h,
    name: `Dev Container: ${h.substring(13)}`,
    type: "local",
    icon: "server",
    projects: p
  });
  return d;
}
function p6C(t) {
  const e = d6C(147),
    {
      recentEntries: n,
      workspaceProjects: i,
      cloudProjects: r,
      emptyWindowChoice: s,
      addedRepoKeys: o,
      addedWorkspaceIds: a,
      flyoutFolderCreateError: l,
      flyoutFolderCreatePending: c,
      onCreateFlyoutFolder: u,
      localCanCreate: d,
      localCreateError: h,
      localFallbackWorkspaceName: p,
      localMultiSelectEnabled: f,
      localMultiSelectableIds: g,
      localMultiSelectedIds: _,
      localMultiSelectionMode: b,
      localWorkspaceName: y,
      includeSingleRepoLogicalEnvironments: S,
      catalogPending: k,
      searchFirstRepoPicker: w,
      originReposSearchOnly: T,
      environmentsLoading: I,
      logicalEnvironments: A,
      multiRepoEnabled: P,
      multiRepoSelectionMode: M,
      onCloudMultiSelectDone: N,
      onCreateLocalWorkspace: O,
      onEditMultiRootWorkspace: U,
      onLocalSelectMultipleMode: j,
      onLocalSelectSingleMode: $,
      onLocalWorkspaceNameChange: H,
      onConnectSsh: W,
      onOpenFolder: z,
      onSelectTarget: K,
      onSelectMultipleMode: G,
      newProjectAvailable: Y,
      pendingNewProject: Q,
      targetScope: X,
      onSelectSingleMode: ee,
      onToggleCloudProject: te,
      onToggleLocalProject: ie,
      onRemoveRecentCloudProject: re,
      onRemoveRecentLogicalEnvironment: se,
      onRemoveRecentWorkspaceProject: oe,
      maxMultiRepoSelectionCount: le,
      parentSearchRows: ce,
      selectedCloudRepoKeys: ae,
      selectedTarget: de
    } = t,
    ue = c === void 0 ? !1 : c,
    pe = k === void 0 ? !1 : k,
    me = w === void 0 ? !1 : w,
    fe = T === void 0 ? !1 : T,
    be = I === void 0 ? !1 : I;
  let ge;
  e[0] !== A ? (ge = A === void 0 ? [] : A, e[0] = A, e[1] = ge) : ge = e[1];
  const _e = ge,
    Ee = Y === void 0 ? !1 : Y,
    ye = X === void 0 ? "all" : X,
    Te = o1e(),
    Ce = Te === "search",
    De = JCs();
  let Re;
  e[2] !== r || e[3] !== S || e[4] !== _e ? (Re = A4i(_e, {
    includeSingleRepo: S,
    templates: r
  }), e[2] = r, e[3] = S, e[4] = _e, e[5] = Re) : Re = e[5];
  const Me = Re;
  let Fe;
  e[6] !== de ? (Fe = vbc(de), e[6] = de, e[7] = Fe) : Fe = e[7];
  const we = Fe,
    $e = !Ce;
  let Le;
  e[8] !== r || e[9] !== we || e[10] !== $e || e[11] !== ye || e[12] !== i ? (Le = Id_(i, r, ye, we, $e), e[8] = r, e[9] = we, e[10] = $e, e[11] = ye, e[12] = i, e[13] = Le) : Le = e[13];
  const qe = Le;
  let Ue;
  e[14] !== n ? (Ue = RDw(n), e[14] = n, e[15] = Ue) : Ue = e[15];
  const Pe = Ue;
  let Oe;
  e: {
    if (de === void 0 || ru(de) || de.usePrivateWorker !== !0) {
      Oe = void 0;
      break e;
    }
    let Ft;
    e[16] !== de.poolName ? (Ft = de.poolName?.trim(), e[16] = de.poolName, e[17] = Ft) : Ft = e[17];
    const Wt = Ft;
    if (Wt) {
      let wn;
      e[18] === Symbol.for("react.memo_cache_sentinel") ? (wn = Oce($t, {
        color: "quaternary",
        name: "server",
        size: 14
      }), e[18] = wn) : wn = e[18];
      let fn;
      e[19] !== Wt ? (fn = {
        icon: wn,
        label: Wt
      }, e[19] = Wt, e[20] = fn) : fn = e[20], Oe = fn;
      break e;
    }
    const nn = de.privateWorker;
    if (nn === void 0) {
      Oe = void 0;
      break e;
    }
    let tn;
    e[21] !== nn ? (tn = jCs(nn), e[21] = nn, e[22] = tn) : tn = e[22];
    const gn = tn;
    let Tn;
    e[23] === Symbol.for("react.memo_cache_sentinel") ? (Tn = Oce($t, {
      color: "quaternary",
      name: "device-desktop",
      size: 14
    }), e[23] = Tn) : Tn = e[23];
    const In = gn.workerLabel ?? gn.fullLabel;
    let en;
    e[24] !== In ? (en = {
      icon: Tn,
      label: In
    }, e[24] = In, e[25] = en) : en = e[25], Oe = en;
  }
  const Je = Oe,
    it = ye === "cloud" && we === void 0;
  let rt, Ke, nt, ze, ct, ht, xe, lt, He, Ne;
  if (e[26] !== o || e[27] !== a || e[28] !== pe || e[29] !== r || e[30] !== qe || e[31] !== s || e[32] !== be || e[33] !== l || e[34] !== ue || e[35] !== it || e[36] !== Te || e[37] !== d || e[38] !== h || e[39] !== p || e[40] !== f || e[41] !== g || e[42] !== _ || e[43] !== b || e[44] !== y || e[45] !== le || e[46] !== P || e[47] !== M || e[48] !== Ee || e[49] !== N || e[50] !== W || e[51] !== u || e[52] !== O || e[53] !== U || e[54] !== j || e[55] !== $ || e[56] !== H || e[57] !== z || e[58] !== re || e[59] !== se || e[60] !== G || e[61] !== ee || e[62] !== K || e[63] !== te || e[64] !== ie || e[65] !== fe || e[66] !== ce || e[67] !== Q || e[68] !== n || e[69] !== me || e[70] !== ae || e[71] !== we || e[72] !== de || e[73] !== ye || e[74] !== Ce || e[75] !== Me) {
    const Ft = Ce ? Wtn(ce ?? [], "browse") : [],
      Wt = Ft.filter(T6C),
      nn = Ft.filter(C6C),
      tn = Ft.filter(w6C),
      gn = Ft.filter(k6C),
      Tn = Ft.filter(S6C);
    ze = Ft.some(y6C), Ne = Ce ? Wt.map(b6C) : n;
    let In;
    e[86] !== re || e[87] !== se ? (In = xn => {
      const di = xn.folded?.templates ?? (xn.type === "cloud" ? [xn.template] : []),
        Vn = xn.folded?.environments ?? (xn.type === "logical-environment" ? [xn.environment] : []);
      for (const Ti of di) re?.(Ti);
      for (const Ti of Vn) se?.(Ti);
    }, e[86] = re, e[87] = se, e[88] = In) : In = e[88], ct = In, Ke = !Ce && it && M;
    let en;
    e[89] !== Ke || e[90] !== r || e[91] !== ae ? (en = Ke ? rdt(r ?? []).filter(xn => ae.has(Y$(xn))) : [], e[89] = Ke, e[90] = r, e[91] = ae, e[92] = en) : en = e[92], ht = Ce ? gn.map(_6C) : en, nt = (Ce ? Ft.some(v6C) : ye === "all" && s !== "none") ? Oce(bC, {
      label: BBl(Ee),
      leading: Oce($t, {
        name: GHg(Ee)
      }),
      value: $2.emptyWindow,
      onSelect: () => {
        K(mN(jNn));
      },
      trailing: UBl({
        newProjectAvailable: Ee,
        pendingNewProject: Q,
        emptyWindowTargetSelected: uut(jNn, de)
      }) ? Oce($t, {
        name: "check"
      }) : void 0,
      children: BBl(Ee)
    }) : null, rt = WF, xe = ye === "cloud" || !Ce ? "Repos" : "Workspaces", lt = Ee ? null : nt, He = it ? Ce ? Oce(Qu_, {
      addedRepoKeys: o,
      environmentsLoading: be,
      logicalEnvironments: Tn.map(g6C),
      multiRepoSelectionMode: M,
      onSelectTarget: K,
      onToggleCloudProject: te,
      maxMultiRepoSelectionCount: le,
      selectedCloudRepoKeys: ae,
      selectedTarget: de,
      templates: tn.map(f6C)
    }) : Oce(mOC, {
      addedRepoKeys: o,
      cloudProjects: r ?? [],
      environmentsLoading: be,
      logicalEnvironments: Me,
      multiRepoSelectionMode: M,
      onSelectTarget: K,
      onToggleCloudProject: te,
      maxMultiRepoSelectionCount: le,
      selectedCloudRepoKeys: ae,
      selectedTarget: de
    }) : (Ce ? nn.map(xn => qe.find(di => di.id === xn.targetId)).filter(m6C) : qe).map(xn => {
      const di = {
        addedRepoKeys: o,
        addedWorkspaceIds: a,
        createFolderError: l,
        createFolderPending: ue,
        localCanCreate: d,
        localCreateError: h,
        localFallbackWorkspaceName: p,
        localMultiSelectEnabled: f,
        localMultiSelectableIds: g,
        localMultiSelectedIds: _,
        localMultiSelectionMode: b,
        localWorkspaceName: y,
        catalogPending: xn.type === "cloud" ? pe : !1,
        searchFirstRepoPicker: xn.type === "cloud" && me,
        originReposSearchOnly: xn.type === "cloud" && fe,
        environmentsLoading: xn.type === "cloud" ? be : !1,
        logicalEnvironments: xn.type === "cloud" ? Me : void 0,
        multiRepoEnabled: P,
        multiRepoSelectionMode: M,
        onCloudMultiSelectDone: N,
        onCreateFolder: u,
        onCreateLocalWorkspace: O,
        onEditMultiRootWorkspace: U,
        onConnectSsh: W,
        onLocalSelectMultipleMode: j,
        onLocalSelectSingleMode: $,
        onLocalWorkspaceNameChange: H,
        onOpenFolder: z,
        onSelectMultipleMode: G,
        onSelectSingleMode: ee,
        onSelectTarget: K,
        onToggleCloudProject: te,
        onToggleLocalProject: ie,
        maxMultiRepoSelectionCount: le,
        selectedCloudRepoKeys: ae,
        selectedTarget: de,
        target: xn,
        anyRepoPool: we !== void 0 && F4n(de) === we,
        repositoryPoolName: xn.repositoryPoolName
      };
      return Te === "search" ? Oce(QOC, {
        ...di
      }, xn.id) : Oce(c6C, {
        ...di
      }, xn.id);
    }), e[26] = o, e[27] = a, e[28] = pe, e[29] = r, e[30] = qe, e[31] = s, e[32] = be, e[33] = l, e[34] = ue, e[35] = it, e[36] = Te, e[37] = d, e[38] = h, e[39] = p, e[40] = f, e[41] = g, e[42] = _, e[43] = b, e[44] = y, e[45] = le, e[46] = P, e[47] = M, e[48] = Ee, e[49] = N, e[50] = W, e[51] = u, e[52] = O, e[53] = U, e[54] = j, e[55] = $, e[56] = H, e[57] = z, e[58] = re, e[59] = se, e[60] = G, e[61] = ee, e[62] = K, e[63] = te, e[64] = ie, e[65] = fe, e[66] = ce, e[67] = Q, e[68] = n, e[69] = me, e[70] = ae, e[71] = we, e[72] = de, e[73] = ye, e[74] = Ce, e[75] = Me, e[76] = rt, e[77] = Ke, e[78] = nt, e[79] = ze, e[80] = ct, e[81] = ht, e[82] = xe, e[83] = lt, e[84] = He, e[85] = Ne;
  } else rt = e[76], Ke = e[77], nt = e[78], ze = e[79], ct = e[80], ht = e[81], xe = e[82], lt = e[83], He = e[84], Ne = e[85];
  let tt;
  e[93] !== r || e[94] !== ze || e[95] !== it || e[96] !== M || e[97] !== G || e[98] !== ee || e[99] !== Ce ? (tt = Ce && ze && !it ? Oce(Zu_, {
    cloudProjects: r ?? [],
    multiRepoSelectionMode: M,
    noDivider: !0,
    onSelectMultipleMode: G,
    onSelectSingleMode: ee,
    requireTwoRepos: !1
  }) : null, e[93] = r, e[94] = ze, e[95] = it, e[96] = M, e[97] = G, e[98] = ee, e[99] = Ce, e[100] = tt) : tt = e[100];
  const ot = !Ce && Ee ? nt : null;
  let gt;
  e[101] !== rt || e[102] !== xe || e[103] !== lt || e[104] !== He || e[105] !== tt || e[106] !== ot ? (gt = Tbc(rt, {
    title: xe,
    children: [lt, He, tt, ot]
  }), e[101] = rt, e[102] = xe, e[103] = lt, e[104] = He, e[105] = tt, e[106] = ot, e[107] = gt) : gt = e[107];
  const pt = gt,
    mt = Ce ? ze && it : it,
    bt = Ce ? Ne.length > 0 || Ee === !0 && nt !== null : n.length > 0 && !Ke;
  let It;
  e[108] !== r || e[109] !== P || e[110] !== M || e[111] !== G || e[112] !== ee || e[113] !== mt || e[114] !== Ce ? (It = mt ? Oce(Zu_, {
    cloudProjects: r ?? [],
    enabled: P,
    multiRepoSelectionMode: M,
    noDivider: !0,
    onSelectMultipleMode: G,
    onSelectSingleMode: ee,
    requireTwoRepos: !Ce
  }) : null, e[108] = r, e[109] = P, e[110] = M, e[111] = G, e[112] = ee, e[113] = mt, e[114] = Ce, e[115] = It) : It = e[115];
  const Et = Ce ? ht.length > 0 : Ke;
  let Tt;
  e[116] !== o || e[117] !== le || e[118] !== K || e[119] !== te || e[120] !== ae || e[121] !== ht || e[122] !== de || e[123] !== Et ? (Tt = Oce(fbc, {
    addedRepoKeys: o,
    inCloudMultiSelect: Et,
    onSelectTarget: K,
    onToggleCloudProject: te,
    maxMultiRepoSelectionCount: le,
    selectedCloudRepoKeys: ae,
    selectedCloudRows: ht,
    selectedTarget: de
  }), e[116] = o, e[117] = le, e[118] = K, e[119] = te, e[120] = ae, e[121] = ht, e[122] = de, e[123] = Et, e[124] = Tt) : Tt = e[124];
  let Gt;
  e[125] !== De || e[126] !== Pe || e[127] !== nt || e[128] !== Ee || e[129] !== U || e[130] !== re || e[131] !== se || e[132] !== oe || e[133] !== K || e[134] !== Q || e[135] !== ct || e[136] !== Je || e[137] !== de || e[138] !== bt || e[139] !== Ce || e[140] !== Ne ? (Gt = bt && Tbc(WF, {
    title: "Recents",
    children: [Ce && Ee ? nt : null, Ne.map(Ft => Ft.type === "workspace" ? Oce(y7e, {
      searchValue: l4s(Ft),
      icon: Ft.icon,
      isSelected: jBl(Ft.project) ? UBl({
        newProjectAvailable: Ee,
        pendingNewProject: Q,
        emptyWindowTargetSelected: uut(Ft.project, de)
      }) : uut(Ft.project, de),
      onRemoveRecent: oe && !bA(Ft.project.workspaceIdentifier) ? () => oe(Ft.project) : void 0,
      onSelectTarget: K,
      folderTitle: Pe.has(Ft.project.name) ? "path" : "name",
      project: Ft.project,
      rightAccessory: De(Ft.project) && U ? Oce(_bc, {
        ariaLabel: `Edit ${Ft.project.name}`,
        onEdit: () => {
          U(Ft.project);
        }
      }) : void 0
    }, Ft.project.id) : Ft.type === "logical-environment" ? Oce(hbc, {
      environment: Ft.environment,
      searchValue: l4s(Ft),
      leadingIcon: sdt(Ft.environment) ? "folders" : "folder",
      onRemoveRecent: se ? () => ct(Ft) : void 0,
      onSelectTarget: K,
      recentStartTargetSelection: Ft.startTargetSelection,
      selectedRuntimeMeta: Je,
      selectedTarget: de,
      selectedViaFold: Hc_(Ft.folded, de),
      showRepoTitleWithEnvironmentMeta: !sdt(Ft.environment),
      trailingTitleIcon: L4n
    }, Lme(Ft.environment)) : Oce(h4s, {
      searchValue: l4s(Ft),
      icon: qAt(yU(Ft.template)) ? "folders" : "folder",
      isSelected: qAt(yU(Ft.template)) ? tWg(Ft.template, de) : DPs(de, Y$(Ft.template)) || Hc_(Ft.folded, de),
      onRemoveRecent: re ? () => ct(Ft) : void 0,
      onSelectTarget: K,
      project: Ft.template,
      repoTitleOnly: !qAt(yU(Ft.template)),
      selectedTarget: de,
      showRepoTitleWithEnvironmentMeta: !qAt(yU(Ft.template)),
      trailingTitleIcon: L4n
    }, HAt(Ft.template)))]
  }), e[125] = De, e[126] = Pe, e[127] = nt, e[128] = Ee, e[129] = U, e[130] = re, e[131] = se, e[132] = oe, e[133] = K, e[134] = Q, e[135] = ct, e[136] = Je, e[137] = de, e[138] = bt, e[139] = Ce, e[140] = Ne, e[141] = Gt) : Gt = e[141];
  let jt;
  return e[142] !== pt || e[143] !== It || e[144] !== Tt || e[145] !== Gt ? (jt = Tbc(h6C, {
    children: [It, Tt, Gt, pt]
  }), e[142] = pt, e[143] = It, e[144] = Tt, e[145] = Gt, e[146] = jt) : jt = e[146], jt;
}
function m6C(t) {
  return t !== void 0;
}
function f6C(t) {
  return t.template;
}
function g6C(t) {
  return t.environment;
}
function v6C(t) {
  return t.kind === "empty-window";
}
function _6C(t) {
  return t.template;
}
function b6C(t) {
  return t.entry;
}
function y6C(t) {
  return t.kind === "select-multiple";
}
function S6C(t) {
  return t.kind === "cloud-environment";
}
function k6C(t) {
  return t.kind === "selected-cloud-template";
}
function w6C(t) {
  return t.kind === "cloud-template";
}
function C6C(t) {
  return t.kind === "flyout";
}
function T6C(t) {
  return t.kind === "recent";
}
var xd_ = L({
  "project-selector-browse.react.js"() {
    "use strict";

    E(), Rt(), Sd(), UE(), vBe(), mm(), BX(), EUi(), O4n(), pbc(), SL(), ybc(), b7e(), Jme(), Jdt(), Iye(), FPs(), s3e(), e6C(), u6C(), Htn(), bT();
  }
});