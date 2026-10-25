function qLC({
  label: t,
  selectedTarget: e,
  showInstanceSelector: n,
  showLocationNameInLabel: i,
  staticLabelDisabledTooltip: r,
  instanceMenuOpen: s,
  onMenuOpenChange: o,
  onSelectTarget: a,
  onSelectTargetKeepMenuOpen: l,
  onSelectRemoteControl: c,
  shortcut: u,
  displayedPrimarySiblings: d,
  visibleSuggestedSiblings: h,
  unselectedTemporarySuggestedSiblings: p,
  visibleTemporarySuggestedSiblings: f,
  allSiblings: g,
  hasHiddenTemporarySuggestedSiblings: _,
  onShowMoreTemporarySiblings: b,
  showGlassWorktreeInstanceSection: y,
  glassWorktreePrimeForInstanceMenu: S,
  worktreeProjects: k,
  requirePrivateWorkers: w,
  selfHostedAvailable: T,
  remoteControlAvailable: I,
  poolRepos: A,
  repoLessPools: P = [],
  selectedRepoUrls: M,
  poolReposLoading: N,
  poolReposLoadError: O,
  cloudProjects: U,
  cloudAvailability: j,
  menuPlacement: $ = "bottom-start",
  triggerAppearance: H = "ghost",
  triggerColor: W = "tertiary",
  myMachines: z,
  onRemoveRecentPrivateWorker: K,
  multiRepoCloudTarget: G,
  pendingNewProject: Y,
  newProjectCloudRuntimeAvailable: Q = !0,
  onConnectSsh: X,
  onConnectWsl: ee,
  onCloneRepo: te,
  environmentAvailability: ie = "all"
}) {
  const re = ie === "local-only",
    se = ie === "new-only",
    {
      isRemoteControlAvailable: oe,
      remoteControlEnabled: le
    } = WOs(),
    ce = _l(Kdt),
    ae = Qe(tg),
    de = Qe(eb),
    ue = _NC(),
    pe = kUi(e) ? ue : null,
    me = ULC(() => {
      de.open(lWg, {
        openExternal: !0
      });
    }, [de]),
    fe = oe && c !== void 0,
    be = !1,
    ge = S?.remoteAuthority,
    _e = c_(ge),
    Ee = c !== void 0 && fe && le && S !== void 0 && _e.type === "local",
    ye = nWg(ce),
    Te = CUi(() => {
      const tn = new Map();
      for (const gn of g) {
        if (gn.type !== "workspace") continue;
        const Tn = rTs(c_(gn.project.remoteAuthority));
        tn.set(Tn, (tn.get(Tn) ?? 0) + 1);
      }
      return tn;
    }, [g]),
    Ce = pLC({
      allSiblings: g,
      onSelectTarget: a,
      requirePrivateWorkers: w,
      selectedTarget: e
    }),
    De = CUi(() => $LC({
      displayedPrimarySiblings: d,
      enabled: be,
      visibleSuggestedSiblings: h,
      temporarySuggestedSiblings: p,
      worktreeProjects: be ? k : void 0
    }), [d, be, p, h, k]),
    Re = HLC({
      projects: De,
      workspaceMetadataService: ae
    }),
    Me = CUi(() => {
      const tn = new Map();
      for (const gn of De) {
        const Tn = Re.get(gn.workspaceIdentifier.id);
        if (Tn === void 0) continue;
        const In = pOi({
          privateWorkers: z.filter(en => en.isConnected),
          workerId: Tn
        });
        In !== void 0 && tn.set(gn.workspaceIdentifier.id, In);
      }
      return tn;
    }, [z, De, Re]),
    Fe = CUi(() => new Set([...Me.values()].map(tn => tn.workerId)), [Me]),
    we = CUi(() => z.filter(tn => !Fe.has(tn.workerId) && !yBl(tn)), [z, Fe]),
    $e = t.locationDetailName ? `${t.locationName}: ${t.locationDetailName}` : t.locationName,
    Le = Lce(f4s, {
      children: [qm("span", {
        className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
        children: t.locationName
      }), t.locationDetailName && qm("span", {
        className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-4b2ntj",
        children: t.locationDetailName
      })]
    }),
    Ue = !w && (QJt(e) || G !== void 0) ? QJt(e) ? e : G : void 0,
    Pe = d.some(tn => tn.type === "cloud") || Ue !== void 0,
    Oe = Y !== void 0,
    Je = !w && !re && Oe && Q,
    it = Je ? qm(bC, {
      ignoreSearch: !0,
      label: "Cloud",
      leading: qm($t, {
        name: "cloud"
      }),
      onSelect: () => a(pKe()),
      trailing: p7(e) ? qm($t, {
        name: "check"
      }) : void 0,
      tooltip: qm(g4s, {}),
      children: qm(Cl.TextItem, {
        inline: !0,
        title: "Cloud"
      })
    }, "no-repo-cloud") : null,
    Ke = !w && !Je && Zj0({
      cloudAvailability: j,
      hasCloudSibling: Pe,
      selfHostedAvailable: T,
      remoteControlAvailable: I
    }) ? qm(bC, {
      disabled: !0,
      ignoreSearch: !0,
      label: "Cloud",
      leading: qm($t, {
        name: "cloud"
      }),
      tooltip: qm(jLC, {
        onLearnMore: me
      }),
      children: qm(Cl.TextItem, {
        inline: !0,
        title: "Cloud"
      })
    }, "cloud-unavailable") : null,
    ze = !w && !Je && Jj0({
      cloudAvailability: j,
      hasCloudSibling: Pe
    }) ? qm(bC, {
      disabled: !0,
      ignoreSearch: !0,
      label: "Cloud",
      leading: qm($t, {
        name: "cloud"
      }),
      trailing: qm($t, {
        modifier: "spin",
        name: "loading"
      }),
      tooltip: qm(g4s, {}),
      children: qm(Cl.TextItem, {
        inline: !0,
        title: "Cloud"
      })
    }, "cloud-pending") : null;
  if (!t.locationName) return null;
  if (!n) {
    const tn = r !== void 0;
    return qm(Cs, {
      content: qm(to, {
        title: r ?? $e
      }),
      placement: "top",
      sameAxisOnly: !0,
      children: Lce("span", {
        ...{
          0: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-exx8yu glass-18d9i69 glass-43mhey glass-g31tg3 glass-4b2ntj glass-11wthnw glass-1ja60sm glass-vu1jfw"
          },
          8: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-43mhey glass-g31tg3 glass-4b2ntj glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1th6cxs glass-exx8yu glass-196pc8s glass-18d9i69 glass-22095l glass-178xt8z glass-1lun4ml glass-so031l glass-pilrb4 glass-13fuv20 glass-18b5jzi glass-1q0q8m5 glass-1t7ytsu glass-1aeic0j glass-5q6521 glass-17fyfba glass-4n2izg glass-1i4c3av glass-1va4qhv glass-shfolx glass-gdialr glass-wji4o3"
          },
          4: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-exx8yu glass-18d9i69 glass-43mhey glass-g31tg3 glass-4b2ntj glass-11wthnw glass-1ja60sm glass-vu1jfw glass-h8yej3 glass-13a6bvl"
          },
          12: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-43mhey glass-g31tg3 glass-4b2ntj glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1th6cxs glass-exx8yu glass-196pc8s glass-18d9i69 glass-22095l glass-178xt8z glass-1lun4ml glass-so031l glass-pilrb4 glass-13fuv20 glass-18b5jzi glass-1q0q8m5 glass-1t7ytsu glass-1aeic0j glass-5q6521 glass-17fyfba glass-4n2izg glass-1i4c3av glass-1va4qhv glass-shfolx glass-gdialr glass-wji4o3 glass-h8yej3 glass-13a6bvl"
          },
          2: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-exx8yu glass-18d9i69 glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-19aaqeu"
          },
          10: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1th6cxs glass-exx8yu glass-196pc8s glass-18d9i69 glass-22095l glass-178xt8z glass-1lun4ml glass-so031l glass-pilrb4 glass-13fuv20 glass-18b5jzi glass-1q0q8m5 glass-1t7ytsu glass-1aeic0j glass-5q6521 glass-17fyfba glass-4n2izg glass-1i4c3av glass-1va4qhv glass-shfolx glass-gdialr glass-wji4o3 glass-19aaqeu"
          },
          6: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-exx8yu glass-18d9i69 glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-h8yej3 glass-13a6bvl glass-19aaqeu"
          },
          14: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1th6cxs glass-exx8yu glass-196pc8s glass-18d9i69 glass-22095l glass-178xt8z glass-1lun4ml glass-so031l glass-pilrb4 glass-13fuv20 glass-18b5jzi glass-1q0q8m5 glass-1t7ytsu glass-1aeic0j glass-5q6521 glass-17fyfba glass-4n2izg glass-1i4c3av glass-1va4qhv glass-shfolx glass-gdialr glass-wji4o3 glass-h8yej3 glass-13a6bvl glass-19aaqeu"
          },
          1: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-exx8yu glass-18d9i69 glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1e4uaio"
          },
          9: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1th6cxs glass-exx8yu glass-196pc8s glass-18d9i69 glass-22095l glass-178xt8z glass-1lun4ml glass-so031l glass-pilrb4 glass-13fuv20 glass-18b5jzi glass-1q0q8m5 glass-1t7ytsu glass-1aeic0j glass-5q6521 glass-17fyfba glass-4n2izg glass-1i4c3av glass-1va4qhv glass-shfolx glass-gdialr glass-wji4o3 glass-1e4uaio"
          },
          5: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-exx8yu glass-18d9i69 glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-h8yej3 glass-13a6bvl glass-1e4uaio"
          },
          13: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1th6cxs glass-exx8yu glass-196pc8s glass-18d9i69 glass-22095l glass-178xt8z glass-1lun4ml glass-so031l glass-pilrb4 glass-13fuv20 glass-18b5jzi glass-1q0q8m5 glass-1t7ytsu glass-1aeic0j glass-5q6521 glass-17fyfba glass-4n2izg glass-1i4c3av glass-1va4qhv glass-shfolx glass-gdialr glass-wji4o3 glass-h8yej3 glass-13a6bvl glass-1e4uaio"
          },
          3: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-exx8yu glass-18d9i69 glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1e4uaio"
          },
          11: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1th6cxs glass-exx8yu glass-196pc8s glass-18d9i69 glass-22095l glass-178xt8z glass-1lun4ml glass-so031l glass-pilrb4 glass-13fuv20 glass-18b5jzi glass-1q0q8m5 glass-1t7ytsu glass-1aeic0j glass-5q6521 glass-17fyfba glass-4n2izg glass-1i4c3av glass-1va4qhv glass-shfolx glass-gdialr glass-wji4o3 glass-1e4uaio"
          },
          7: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-exx8yu glass-18d9i69 glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-h8yej3 glass-13a6bvl glass-1e4uaio"
          },
          15: {
            className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-pkkfsy glass-43mhey glass-g31tg3 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1th6cxs glass-exx8yu glass-196pc8s glass-18d9i69 glass-22095l glass-178xt8z glass-1lun4ml glass-so031l glass-pilrb4 glass-13fuv20 glass-18b5jzi glass-1q0q8m5 glass-1t7ytsu glass-1aeic0j glass-5q6521 glass-17fyfba glass-4n2izg glass-1i4c3av glass-1va4qhv glass-shfolx glass-gdialr glass-wji4o3 glass-h8yej3 glass-13a6bvl glass-1e4uaio"
          }
        }[(H === "pill") << 3 | (H === "field") << 2 | (W === "secondary") << 1 | !!tn << 0],
        children: [qm($t, {
          color: tn ? "quaternary" : W,
          name: t.locationIcon,
          size: 12
        }), i && Le]
      })
    });
  }
  const ct = (nTs(e) || wBl(e)) && !tTs(e),
    ht = !se && !ct && S ? qm(bC, {
      disabled: !y,
      ignoreSearch: !0,
      label: "New Worktree",
      leading: qm($t, {
        name: "plus"
      }),
      onSelect: () => {
        y && a(eTs(S));
      },
      trailing: S$0(S.id.id, e) ? qm($t, {
        name: "check"
      }) : void 0,
      tooltip: y ? void 0 : qm(to, {
        title: "Initialize a git repository to create worktrees."
      }),
      children: qm(Cl.TextItem, {
        inline: !0,
        subtitle: GLC(S),
        title: "New Worktree"
      })
    }, "new-worktree") : null,
    xe = !se && (k.length > 0 || ht !== null || p.length > 0),
    lt = k.length > 0 || p.length > 0,
    He = f$0(k.length, p.length),
    Ne = Bu_({
      prime: S,
      primarySiblings: d,
      selectedTarget: e
    }),
    tt = Uu_(d),
    ot = ju_({
      primarySiblings: d,
      multiRepoCloudTarget: G,
      requirePrivateWorkers: w,
      selectedTarget: e
    }),
    gt = kUi(e),
    pt = gLC(d),
    mt = pt.map(tn => qm(y7e, {
      hasSiblings: v4s(tn.project, Te),
      icon: $Nn(tn.project),
      ignoreSearch: !0,
      instanceView: !0,
      isSelected: wOi(tn.project, e),
      onSelectTarget: a,
      project: tn.project
    }, `redesign-remote-workspace-${tn.project.id}`)),
    bt = e !== void 0 && vLC({
      selectedTarget: e,
      remoteWorkspaceSiblings: pt
    }) ? qm(bC, {
      ignoreSearch: !0,
      leading: qm($t, {
        name: t.locationIcon
      }),
      onSelect: () => a(e),
      trailing: qm($t, {
        name: "check"
      }),
      children: qm(Cl.TextItem, {
        inline: !0,
        subtitle: t.locationName || void 0,
        title: t.projectName
      })
    }, "redesign-remote-workspace") : null,
    It = e !== void 0 && _LC(e, Ne) ? qm(bC, {
      ignoreSearch: !0,
      leading: qm($t, {
        name: gBe
      }),
      onSelect: () => a(e),
      trailing: qm($t, {
        name: "check"
      }),
      children: qm(Cl.TextItem, {
        inline: !0,
        subtitle: t.locationName || void 0,
        title: t.projectName
      })
    }, "redesign-local-workspace") : null,
    Et = ot === void 0 ? null : Ue !== void 0 ? qm(bC, {
      ignoreSearch: !0,
      label: "Cloud",
      leading: qm($t, {
        name: "cloud"
      }),
      onSelect: () => a(ot),
      trailing: QJt(e) ? qm($t, {
        name: "check"
      }) : void 0,
      tooltip: qm(g4s, {}),
      children: qm(Cl.TextItem, {
        inline: !0,
        title: "Cloud"
      })
    }, "redesign-cloud") : tt === void 0 ? null : qm(h4s, {
      icon: "cloud",
      ignoreSearch: !0,
      instanceView: !0,
      isSelected: gt,
      onSelectOverride: () => a(ot),
      onSelectTarget: a,
      project: tt,
      tooltip: qm(g4s, {})
    }),
    Tt = Ee ? qm(bC, {
      ignoreSearch: !0,
      leading: qm($t, {
        name: fBe
      }),
      onSelect: () => {
        o(!1), c?.();
      },
      trailing: E$0(e, S?.remoteAuthority, S?.id.id) ? qm($t, {
        name: "check"
      }) : void 0,
      children: qm(Cl.TextItem, {
        inline: !0,
        title: ye
      })
    }, "redesign-remote-control-this-mac") : null,
    Gt = re && !w ? qm(obc, {
      iconName: "cloud",
      itemKey: "local-only-cloud",
      label: "Cloud"
    }) : null,
    jt = re ? qm(obc, {
      iconName: fBe,
      itemKey: "local-only-remote-control",
      label: ye
    }) : null,
    Ft = re ? qm(obc, {
      iconName: ZBl,
      itemKey: "local-only-remote-machines",
      label: QBl,
      showChevron: !0
    }) : null,
    Wt = w ? null : re ? Gt : Oe ? it : Et ?? it ?? ze ?? Ke,
    nn = ue !== null && Wt !== null && (Wt === Et || Wt === it);
  return Lce(Cl, {
    onOpenChange: o,
    open: s,
    placement: $,
    children: [qm(Cl.Trigger, {
      children: qm(Cs, {
        content: qm(to, {
          shortcut: u,
          subtitle: $e || void 0,
          title: pe?.title ?? "Select Environment"
        }),
        placement: "top",
        sameAxisOnly: !0,
        children: qm(gne, {
          "aria-label": `${$e}, select environment`,
          hug: H !== "field",
          open: s,
          rootStyle: [efe.trigger, H === "pill" && efe.pillSurface, H === "pill" && efe.pillTrigger, H === "field" && efe.fieldSurface],
          size: "md",
          variant: "text",
          children: Lce("span", {
            ...{
              0: {
                className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-4b2ntj"
              },
              1: {
                className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-19aaqeu"
              }
            }[(W === "secondary") << 0],
            children: [qm(bNC, {
              signal: pe,
              children: qm($t, {
                color: W,
                name: t.locationIcon,
                size: 12
              })
            }), i && Le]
          })
        })
      })
    }), qm(Cl.Content, {
      "aria-label": "Select Instance",
      contentStyle: efe.instanceMenuContent,
      layoutStyle: efe.instanceMenuLayout,
      listStyle: [efe.menuList, efe.instanceMenuContent],
      maxHeight: "min(100vh - 24px, 1040px)",
      maxWidth: kI,
      minWidth: GM,
      scrollAreaStyles: {
        root: efe.instanceMenuScrollArea,
        viewport: efe.instanceMenuScrollArea,
        content: efe.instanceMenuScrollArea
      },
      size: "md",
      surfaceStyle: efe.instanceSubmenuSurface,
      children: Lce("div", {
        className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-dt5ytf glass-1x28jm9 glass-2lwn1j glass-euugli",
        children: [qm(zLC, {
          cloudProjects: U,
          cloudRow: Wt,
          localOnlyEnvironments: re,
          localSelectKeepsMenuOpen: lt,
          newOnlyEnvironments: se,
          localOnlyRemoteMachinesRow: Ft,
          myMachines: we,
          onCloneRepo: te,
          onConnectSsh: X,
          onConnectWsl: ee,
          onRemoveRecentPrivateWorker: K,
          onSelectTarget: a,
          onSelectTargetKeepMenuOpen: l,
          poolRepos: A,
          repoLessPools: P,
          selectedRepoUrls: M,
          poolReposLoadError: O,
          poolReposLoading: N,
          remoteControlRow: re ? jt : Tt,
          remoteWorkspaceRows: re || se ? [] : mt,
          selectedLocalWorkspaceRow: It,
          selectedRemoteWorkspaceRow: re || se ? null : bt,
          selectedTarget: e,
          showUnavailableLocalOption: Ne === void 0,
          selfHostedAvailable: re ? !1 : T,
          remoteControlAvailable: re ? !1 : I,
          localTarget: Ne,
          requirePrivateWorkers: w
        }), se ? null : Ce, xe && !(gt && !w && !re) ? Lce(WF, {
          title: lt ? "Worktrees" : void 0,
          children: [lt ? He ? Lce(Cl.SubMenu, {
            placement: "right-start",
            trigger: "hover",
            children: [qm(I4n, {
              label: "Worktree...",
              leading: qm($t, {
                name: "fork"
              }),
              children: "Worktree..."
            }), qm(x4n, {
              "aria-label": "Select worktree",
              maxWidth: kI,
              minWidth: GM,
              size: "md",
              surfaceStyle: efe.instanceSubmenuSurface,
              children: qm(Vu_, {
                cloudProjects: U,
                glassWorktreePrimeForInstanceMenu: S,
                hasHiddenTemporarySuggestedSiblings: _,
                onSelectTarget: a,
                onShowMoreTemporarySiblings: b,
                privateWorkersByWorkspaceId: Me,
                selectedTarget: e,
                showRemoteControlTargets: be,
                siblingLocationCounts: Te,
                unselectedTemporarySuggestedSiblings: p,
                visibleTemporarySuggestedSiblings: f,
                worktreeProjects: k
              })
            })]
          }) : qm(Vu_, {
            cloudProjects: U,
            glassWorktreePrimeForInstanceMenu: S,
            hasHiddenTemporarySuggestedSiblings: _,
            onSelectTarget: a,
            onShowMoreTemporarySiblings: b,
            privateWorkersByWorkspaceId: Me,
            selectedTarget: e,
            showRemoteControlTargets: be,
            siblingLocationCounts: Te,
            unselectedTemporarySuggestedSiblings: p,
            visibleTemporarySuggestedSiblings: f,
            worktreeProjects: k
          }) : null, ht]
        }) : null, nn ? qm(yNC, {}) : null]
      })
    })]
  });
}
function zLC(t) {
  const e = N4n(19),
    {
      cloudProjects: n,
      cloudRow: i,
      localOnlyEnvironments: r,
      localSelectKeepsMenuOpen: s,
      newOnlyEnvironments: o,
      localOnlyRemoteMachinesRow: a,
      myMachines: l,
      onCloneRepo: c,
      onConnectSsh: u,
      onConnectWsl: d,
      onRemoveRecentPrivateWorker: h,
      onSelectTarget: p,
      onSelectTargetKeepMenuOpen: f,
      poolRepos: g,
      repoLessPools: _,
      selectedRepoUrls: b,
      poolReposLoadError: y,
      poolReposLoading: S,
      remoteControlRow: k,
      remoteWorkspaceRows: w,
      selectedLocalWorkspaceRow: T,
      selectedRemoteWorkspaceRow: I,
      selectedTarget: A,
      showUnavailableLocalOption: P,
      selfHostedAvailable: M,
      remoteControlAvailable: N,
      localTarget: O,
      requirePrivateWorkers: U
    } = t,
    j = s === void 0 ? !1 : s,
    $ = _ === void 0 ? [] : _,
    H = Qe(Vu),
    W = ENC({
      selectedRepoUrls: b,
      selectedTarget: A
    }),
    z = lu_({
      poolRepos: g,
      repoLessPools: $,
      selectedRepoUrls: W
    }),
    K = U && !r && M === !0 ? ANC(z) : [];
  let G;
  e[0] !== l ? (G = l.filter(KLC), e[0] = l, e[1] = G) : G = e[1];
  const Y = G,
    Q = w.length > 0 || I != null,
    X = !r && (M === !0 || N === !0 || Q || u !== void 0 || d !== void 0),
    ee = W[0];
  let te;
  e[2] !== A ? (te = De => De.repo === void 0 ? iTs(De.pool.name, A) : XBl(De.repo, De.pool.name, A), e[2] = A, e[3] = te) : te = e[3];
  const ie = K.some(te),
    re = (nTs(A) || wBl(A) || Fu_(A)) && !tTs(A) && !ie,
    se = U && M === !0 ? sWg : QBl;
  let oe;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (oe = UX(), e[4] = oe) : oe = e[4];
  const le = oe,
    ce = j && f !== void 0 ? f : p,
    ae = bLC({
      selectedTarget: A,
      selectedRepoUrls: W
    }),
    de = c !== void 0 && ae !== void 0 ? () => c(ae) : void 0;
  let ue;
  e[5] !== p || e[6] !== H ? (ue = (De, Re) => {
    De !== void 0 && Ru_(H, {
      repoLabel: De.repoLabel,
      repoUrl: De.repoUrl,
      displayName: De.displayName
    }), p(Re);
  }, e[5] = p, e[6] = H, e[7] = ue) : ue = e[7];
  const pe = ue,
    me = r ? a : X && Lce(Cl.SubMenu, {
      placement: "right-start",
      trigger: "hover",
      children: [qm(I4n, {
        label: se,
        leading: qm($t, {
          name: ZBl
        }),
        trailing: Lce("span", {
          className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy",
          children: [re ? qm($t, {
            name: "check"
          }) : null, qm($t, {
            name: "chevron-right",
            color: "tertiary"
          })]
        }),
        children: se
      }), qm(TLC, {
        cloudProjects: n,
        requirePrivateWorkers: U,
        myMachines: Y,
        onConnectSsh: u,
        onConnectWsl: d,
        onRemoveRecentPrivateWorker: h,
        onSelectTarget: p,
        pinRepoUrl: ee,
        poolRepos: M === !0 ? g : [],
        repoLessPools: M === !0 ? $ : [],
        poolReposLoadError: y,
        poolReposLoading: S,
        remoteWorkspaceRows: w,
        selectedRemoteWorkspaceRow: I,
        selectedRepoUrls: W,
        selectedTarget: A,
        children: VLC
      })]
    }),
    fe = !o && O !== void 0 ? qm(bC, {
      closeOnSelect: j ? !1 : void 0,
      ignoreSearch: !0,
      leading: qm($t, {
        name: gBe
      }),
      onSelect: () => ce(O),
      trailing: fLC(A, O) ? qm($t, {
        name: "check"
      }) : void 0,
      children: le
    }, "redesign-local") : !o && P ? qm(bC, {
      disabled: de === void 0,
      ignoreSearch: !0,
      label: le,
      leading: qm($t, {
        name: gBe
      }),
      onSelect: de,
      tooltip: qm(to, {
        title: `Clone this repository locally to run on ${le}`
      }),
      children: qm(Cl.TextItem, {
        inline: !0,
        subtitle: ae === void 0 ? void 0 : oWg,
        title: le
      })
    }, "redesign-local") : null,
    be = o ? null : T;
  let ge;
  e[8] !== i || e[9] !== k || e[10] !== fe || e[11] !== be ? (ge = Lce(f4s, {
    children: [i, fe, k, be]
  }), e[8] = i, e[9] = k, e[10] = fe, e[11] = be, e[12] = ge) : ge = e[12];
  const _e = ge,
    Ee = K.length > 0 ? Lce(WF, {
      trailingDividerVisibility: "hidden",
      children: [K.map(De => {
        const Re = De.repo;
        if (Re === void 0) return qm(p4s, {
          cloudProjects: n,
          icon: "server",
          isRepoLess: !0,
          isSelected: iTs(De.pool.name, A),
          onSelectTarget: Fe => pe(void 0, Fe),
          pinRepoUrl: ee,
          pool: De.pool
        }, `promoted-no-repo::${De.pool.name}`);
        const Me = $.some(Fe => Fe.name === De.pool.name);
        return qm(p4s, {
          cloudProjects: n,
          icon: "server",
          isRepoLess: Me,
          isSelected: Me ? iTs(De.pool.name, A) : XBl(Re, De.pool.name, A),
          onSelectTarget: Fe => pe(Re, Fe),
          pinRepoUrl: Me ? Re.repoUrl : void 0,
          pool: De.pool,
          repo: Re
        }, `promoted::${tf(Re.repoUrl)}::${De.pool.name}`);
      }), me]
    }) : null,
    ye = Ee === null ? me : null;
  let Te;
  e[13] !== _e || e[14] !== ye ? (Te = Lce(WF, {
    noDivider: !0,
    title: "Run on",
    children: [_e, ye]
  }), e[13] = _e, e[14] = ye, e[15] = Te) : Te = e[15];
  let Ce;
  return e[16] !== Te || e[17] !== Ee ? (Ce = Lce(f4s, {
    children: [Te, Ee]
  }), e[16] = Te, e[17] = Ee, e[18] = Ce) : Ce = e[18], Ce;
}
function VLC(t) {
  const {
    search: e,
    body: n,
    footer: i
  } = t;
  return qm(x4n, {
    "aria-label": "Remote machines",
    footer: i,
    header: e,
    maxHeight: kHv,
    maxWidth: ycc,
    minWidth: GM,
    searchFirst: !0,
    size: "md",
    surfaceStyle: efe.instanceSubmenuSurface,
    children: n
  });
}
function KLC(t) {
  return !yBl(t);
}
function Vu_(t) {
  const e = N4n(31),
    {
      worktreeProjects: n,
      unselectedTemporarySuggestedSiblings: i,
      visibleTemporarySuggestedSiblings: r,
      hasHiddenTemporarySuggestedSiblings: s,
      onShowMoreTemporarySiblings: o,
      privateWorkersByWorkspaceId: a,
      showRemoteControlTargets: l,
      cloudProjects: c,
      selectedTarget: u,
      onSelectTarget: d,
      glassWorktreePrimeForInstanceMenu: h,
      siblingLocationCounts: p
    } = t;
  let f;
  if (e[0] !== c || e[1] !== h || e[2] !== d || e[3] !== a || e[4] !== u || e[5] !== l || e[6] !== p || e[7] !== n) {
    let b;
    e[9] !== c || e[10] !== h || e[11] !== d || e[12] !== a || e[13] !== u || e[14] !== l || e[15] !== p ? (b = y => {
      const S = a.get(y.workspaceIdentifier.id),
        k = S !== void 0 ? mBe(S) : void 0,
        w = l ? QCs(y, c, k) : void 0,
        T = [qm(y7e, {
          icon: $Nn(y),
          ignoreSearch: !0,
          instanceView: !0,
          isSelected: wOi(y, u),
          onSelectTarget: d,
          project: y,
          worktreeSubmenuView: !0,
          targetOverride: h && KBl(y) ? JHg(h, y) : void 0
        }, `worktree-${y.id}`)];
      return w !== void 0 && T.push(qm(y7e, {
        hasSiblings: v4s(y, p),
        icon: $Nn(y),
        ignoreSearch: !0,
        instanceView: !0,
        isSelected: rWg(y, u, c, k),
        onSelectTarget: d,
        project: y,
        targetOverride: w,
        titleMeta: "(Remote control)",
        worktreeSubmenuView: !0
      }, `worktree-${y.id}-private-worker`)), T;
    }, e[9] = c, e[10] = h, e[11] = d, e[12] = a, e[13] = u, e[14] = l, e[15] = p, e[16] = b) : b = e[16], f = n.flatMap(b), e[0] = c, e[1] = h, e[2] = d, e[3] = a, e[4] = u, e[5] = l, e[6] = p, e[7] = n, e[8] = f;
  } else f = e[8];
  let g;
  e[17] !== c || e[18] !== s || e[19] !== d || e[20] !== o || e[21] !== a || e[22] !== u || e[23] !== l || e[24] !== p || e[25] !== i.length || e[26] !== r ? (g = i.length > 0 && Lce(WF, {
    title: "Temporary",
    children: [r.flatMap(b => {
      const y = a.get(b.project.workspaceIdentifier.id),
        S = y !== void 0 ? mBe(y) : void 0,
        k = l ? QCs(b.project, c, S) : void 0,
        w = [qm(y7e, {
          hasSiblings: v4s(b.project, p),
          icon: $Nn(b.project),
          ignoreSearch: !0,
          instanceView: !0,
          isSelected: wOi(b.project, u),
          onSelectTarget: d,
          project: b.project,
          worktreeSubmenuView: !0
        }, `temporary-${b.project.id}`)];
      return k !== void 0 && w.push(qm(y7e, {
        hasSiblings: v4s(b.project, p),
        icon: $Nn(b.project),
        ignoreSearch: !0,
        instanceView: !0,
        isSelected: rWg(b.project, u, c, S),
        onSelectTarget: d,
        project: b.project,
        targetOverride: k,
        titleMeta: "(Remote control)",
        worktreeSubmenuView: !0
      }, `temporary-${b.project.id}-private-worker`)), w;
    }), s && qm(bC, {
      closeOnSelect: !1,
      ignoreSearch: !0,
      leading: qm($t, {
        name: "ellipsis"
      }),
      onSelect: o,
      children: "More"
    })]
  }), e[17] = c, e[18] = s, e[19] = d, e[20] = o, e[21] = a, e[22] = u, e[23] = l, e[24] = p, e[25] = i.length, e[26] = r, e[27] = g) : g = e[27];
  let _;
  return e[28] !== f || e[29] !== g ? (_ = Lce(f4s, {
    children: [f, g]
  }), e[28] = f, e[29] = g, e[30] = _) : _ = e[30], _;
}
var efe,
  YLC = L({
    "project-selector-instance-selector.react.js"() {
      "use strict";

      E(), Rt(), zo(), hu(), Ptn(), Bh(), Xx(), pu(), i7e(), Yn(), w_(), Bb(), fu(), qG(), mm(), SNC(), o4s(), BX(), SL(), hu_(), mLC(), Jme(), Jdt(), wUi(), BLC(), bT(), yUi(), efe = {
        pillSurface: {
          kZKoxP: "glass-1th6cxs",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-196pc8s",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-22095l",
          kEafiO: "glass-178xt8z",
          ke9TFa: "glass-1lun4ml",
          kt9PQ7: "glass-so031l",
          k2ei4v: "glass-pilrb4",
          kPef9Z: "glass-13fuv20",
          k8ry5P: "glass-18b5jzi",
          kfdmCh: "glass-1q0q8m5",
          kVhnKS: "glass-1t7ytsu",
          kLZC3w: "glass-1aeic0j",
          kBCPoo: "glass-5q6521",
          kL6WhQ: "glass-17fyfba",
          kGJrpR: "glass-4n2izg",
          kaIpWk: "glass-1i4c3av",
          kWkggS: "glass-1va4qhv",
          k1ekBW: "glass-shfolx",
          kIyJzY: "glass-gdialr",
          kAMwcw: "glass-wji4o3",
          $$css: !0
        },
        pillTrigger: {
          kLZC3w: "glass-1aeic0j glass-1qgbt0p",
          kBCPoo: "glass-5q6521 glass-g91msw",
          kL6WhQ: "glass-17fyfba glass-uxurq",
          kGJrpR: "glass-4n2izg glass-mvleoz",
          $$css: !0
        },
        trigger: {
          k7Eaqz: "glass-euugli",
          kmuXW: "glass-2lah0s",
          $$css: !0
        },
        fieldSurface: {
          kzqmXN: "glass-h8yej3",
          kjj79g: "glass-13a6bvl",
          $$css: !0
        },
        instanceMenuScrollArea: {
          kZKoxP: "glass-5yr21d",
          kAzted: "glass-2lwn1j",
          $$css: !0
        },
        menuList: {
          kAzted: "glass-1us19tq",
          $$css: !0
        },
        instanceMenuLayout: {
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        instanceMenuContent: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kZKoxP: "glass-5yr21d",
          kAzted: "glass-2lwn1j",
          $$css: !0
        },
        instanceSubmenuSurface: {
          kaIpWk: "glass-1m7fhj7",
          $$css: !0
        }
      };
    }
  });
function Ku_(t) {
  if (!(!ru(t) || !Vie(t))) return pZt(t) ? yme : Eye;
}
function XLC({
  repoGroup: t,
  target: e
}) {
  return Ku_(e) ?? xye(t);
}
function abc(t, e, n, i) {
  for (const r of e) if (lS(r) && r.workspaceIdentifier.id === t) return r;
  for (const r of n) if (r.workspaceIdentifier.id === t) return r;
  return i.find(r => r.workspaceIdentifier.id === t);
}
function lbc(t, e, n, i, r, s) {
  const o = abc(t.id.id, e, n, i);
  return o ? XCs(o, r, s) || void 0 : t.displayName?.trim() || void 0;
}
function Yu_(t, e, n, i, r, s, o, a) {
  const l = Ku_(t);
  if (l !== void 0) return l;
  if (Eh(t.id)) return xye({
    type: "workspace",
    workspaceIdentifier: t.id
  });
  const c = ztn(t, o);
  if (c.type === "workspace") return t.displayName || "Home";
  const u = c_(t.remoteAuthority);
  return P$0(c, u, e, o) <= 1 ? xye(c) : lbc(t, n, i, r, s, a) ?? t.displayName ?? "Home";
}
function QLC(t, e, n, i, r) {
  const s = t.glassWorktreeInfo?.sourceWorkspaceId;
  if (r && (!s || r.id.id === s) || !s) return r;
  const o = abc(s, e, n, i);
  return !o || o.worktreePath ? r : mN(o);
}
function ZLC(t) {
  switch (t.type) {
    case "local":
      return "laptop";
    case "remote-ssh":
    case "remote-wsl":
    case "dev-container":
      return "server";
    case "background-agent":
      return "cloud";
    default:
      return t;
  }
}
function cbc(t) {
  switch (t.type) {
    case "local":
      return UX();
    case "remote-ssh":
    case "remote-wsl":
      return t.host;
    case "dev-container":
      return t.name;
    case "background-agent":
      return "Cloud";
    default:
      return t;
  }
}
function JLC(t, e = !1) {
  if (t.type === "local") return nWg(e);
  const n = e ? "Self-Hosted Worker" : "Remote Control";
  return `${cbc(t)} (${n})`;
}
function eOC(t, e = !1) {
  const n = e ? "Self-Hosted Worker" : "Remote Control";
  return t.type === "local" ? `${n} (${UX()})` : `${n} (${cbc(t)})`;
}
function tOC(t, e, n, i, r, s) {
  const o = t.privateWorkspaceIdentifier;
  if (o !== void 0) return lbc({
    type: "workspace",
    id: o,
    displayName: RF(o),
    repoUrls: t.repoUrls
  }, e, n, i, r, s);
}
function nOC(t, e, n, i) {
  return fBe;
}
function iOC(t, e, n, i) {
  const r = t.privateWorkspaceIdentifier;
  if (r === void 0) return c_();
  const s = abc(r.id, e, n, i);
  return c_(s?.remoteAuthority);
}
function rOC(t, e, n) {
  const i = [...t],
    r = new Set();
  for (const s of t) lS(s) && r.add(s.workspaceIdentifier.id);
  for (const s of e) r.has(s.workspaceIdentifier.id) || (r.add(s.workspaceIdentifier.id), i.push(s));
  for (const s of n) r.has(s.workspaceIdentifier.id) || (r.add(s.workspaceIdentifier.id), i.push(s));
  return i;
}
function sOC(t, e) {
  const n = xye(t),
    i = _Ui(n);
  for (const r of e) {
    const s = dut(r);
    if (s.type !== "repo") continue;
    const o = xye(s);
    if (o !== n && _Ui(o) === i) return !0;
  }
  return !1;
}
function ubc(t, e, n) {
  const i = xye(t);
  return n !== void 0 ? bUi(n, i) : sOC(t, e) ? i : _Ui(i);
}
function oOC(t, e, n, i) {
  return t.type === "repo" && t.repoUrls.length > 1 ? aOC(t) : t.type === "repo" ? ubc(t, e, i) : n;
}
function aOC(t) {
  const [e, ...n] = t.repoUrls;
  return n.length === 0 ? xye(t) : `${xye({
    type: "repo",
    repoUrls: [e]
  })} +${n.length}`;
}
function lOC(t, e, n) {
  for (const i of n) if (lS(i) && i.workspaceIdentifier.id !== e && RF(i.workspaceIdentifier) === t) return !0;
  return !1;
}