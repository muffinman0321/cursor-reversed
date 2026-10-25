function uyv(t, e) {
  const i = `${e?.remoteName ?? "origin"}/`,
    r = t?.filter(o => !o.startsWith(i)) ?? [],
    s = t?.filter(o => o.startsWith(i)).map(o => o.slice(i.length)) ?? [];
  return {
    localBranchNames: r,
    remoteBranchNames: s
  };
}
async function xCw(t, e) {
  try {
    return (await t.executeGitCommand(e.cwd, ["ls-remote", "--heads", e.remoteName, e.branchName], {
      caller: "cloud_agent_remote_branch_existence_check"
    })).trim() === "" ? "missing" : "exists";
  } catch {
    return "unknown";
  }
}
async function dyv(t, e) {
  const n = await t.getAllBranchNames({
      sortBy: "committerdate",
      includeRemotes: !0
    }),
    i = e.remoteName ?? "origin",
    r = RJt(e.branchName),
    s = r.startsWith(`${i}/`) ? r.slice(i.length + 1) : r,
    {
      remoteBranchNames: o
    } = uyv(n, {
      remoteName: i
    });
  if (!o.includes(s)) return !0;
  const l = await xCw(t, {
    cwd: e.cwd,
    remoteName: i,
    branchName: s
  });
  switch (l) {
    case "missing":
      return !0;
    case "exists":
      return !1;
    case "unknown":
      return !1;
    default:
      return l;
  }
}
async function ACw(t, e, n) {
  try {
    await t.waitForGitContextProvider();
    const i = e.getWorkspace().folders[0]?.uri.fsPath;
    if (!i) return;
    const r = await t.getCurrentBranch({
        cwd: i
      }),
      s = RJt(n),
      o = r;
    if (o && o === s) {
      const [a, l] = await Promise.all([t.getBranchDivergenceStatus({
          cwd: i,
          ref: o,
          remoteRef: n
        }).catch(() => "unknown"), t.getGitDiff()]),
        c = l !== void 0 && l.length > 0;
      if (!(a === "diverged" || a === "localAhead") && !c) return;
      const d = Date.now(),
        h = Math.random().toString(36).substring(2, 7),
        p = `cursor/cloud-agent-${d}-${h}`,
        f = await t.createWorktreeWithBranch({
          mode: "createBranch",
          baseBranch: n,
          branchName: p
        });
      if (f) try {
        await t.stageAllChanges(f.worktreePath), await t.commitChanges(f.worktreePath, hyv);
        try {
          await t.pushBranch(f.worktreePath, p);
        } catch (_) {
          const b = sg(_);
          console.warn(`[backgroundComposer] Failed to push branch ${p}, continuing anyway:`, b);
        }
        const g = f.branchName;
        return await t.removeWorktree(f.worktreePath), g;
      } catch (g) {
        const _ = sg(g);
        console.warn(`[backgroundComposer] Failed to stage/commit changes in worktree, falling back to selected branch: ${n}`, _);
      } else console.warn(`[backgroundComposer] Worktree creation returned no worktree info, falling back to selected branch: ${n}`);
    } else console.log(`[backgroundComposer] User is on branch "${o ?? "unknown"}", selected remote branch is "${s}". Skipping worktree creation, remote will pull branch directly.`);
  } catch (i) {
    const r = sg(i);
    console.warn(`[backgroundComposer] Failed to create worktree with branch, falling back to selected branch: ${n}`, r);
  }
}
var hyv,
  KXl = L({
    "worktreeUtils.js"() {
      "use strict";

      E(), bi(), hyv = "Cursor: Apply local changes for cloud agent";
    }
  });
function RCw(t) {
  return t.trim().replace(/\s+/g, "-").replace(/[~^:?*\[\]\\]/g, "").replace(/-+/g, "-").replace(/^[-.]|[-.]$/g, "") || "branch";
}
var pyv,
  myv,
  fyv,
  gyv,
  YXl,
  PJt,
  vyv,
  PCw = L({
    "BackgroundComposerBranchSelector.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), x0(), Xn(), vs(), VXl(), f9e(), Vo(), W1(), ITe(), FF(), nye(), KIn(), KXl(), pyv = Ct("<span class=anysphere-button-truncate-text>"), myv = Ct('<div class="flex items-center">'), fyv = Ct("<span class=bg-composer-branch-local-changes-tag>(with local changes)"), gyv = 20, YXl = 100, PJt = "Not synced with remote", vyv = t => {
        const e = as(),
          [n, i] = Yt([]),
          [r, s] = Yt([]),
          [o, a] = Yt(new Set()),
          [l, c] = Yt(""),
          [u, d] = Yt(""),
          [h, p] = Yt(!1),
          [f, g] = Yt(!1),
          _ = vt(() => f()),
          [b, y] = Yt(!1),
          [S, k] = Yt(!1),
          w = vt(() => l() === "HEAD"),
          [T, I] = Yt(0),
          [A, P, M] = tye();
        let N = !1;
        const O = new ZE();
        Zn(() => {
          N = !0, O.dispose(), A() && e.backgroundComposerDataService.setData("isBranchSelectorOpen", !1);
        });
        const U = vt(() => e.backgroundComposerDataService.workspacePersistentData.cachedBranchSelectionMode ?? bCe.DEFAULT),
          j = vt(() => {
            const ce = U();
            return w() ? bCe.DEFAULT : ce === bCe.CURRENT_WITH_CHANGES && !b() && !S() ? bCe.CURRENT : ce;
          });
        jn(() => {
          t.onEffectiveBranchModeChange?.(j());
        }), jn(() => {
          let ce = !0;
          t.gitState?.ref && (te(() => !ce), Zn(() => {
            ce = !1;
          }));
        });
        const [$, H] = Yt(null),
          W = vt(() => (t.isBranchLoading ?? !1) || h() && !_()),
          z = () => {
            M(), e.backgroundComposerDataService.setData("isBranchSelectorOpen", !1), t.onPickerClose?.();
          },
          K = () => {
            const ce = $();
            if (ce) {
              const ae = (de = 0) => {
                de > 20 || requestAnimationFrame(() => {
                  ce.focus(), document.activeElement !== ce && setTimeout(() => ae(de + 1), 10);
                });
              };
              ae();
            }
          },
          G = `bg-composer-branch-selector-${Math.random().toString(36).substring(2, 15)}`,
          Y = vt(() => e.composerDataService.selectedComposerId);
        jn(() => {
          const ce = e.composerEventService,
            ae = Y();
          if (!ae) return;
          const de = ce.onDidRequestOpenBranchMenu(({
            composerId: ue
          }) => {
            if (ue === ae) {
              const pe = document.getElementById(G)?.getBoundingClientRect();
              pe && (P({
                x: pe.left - 5,
                y: pe.bottom + 3
              }), setTimeout(() => K(), 50), e.backgroundComposerDataService.setData("isBranchSelectorOpen", !0));
            }
          });
          Zn(() => {
            de.dispose();
          });
        });
        const Q = Z4(WXl),
          X = vt(() => {
            const ce = Q();
            if (!(!ce || A())) return `Switch base branch (${ce})`;
          }),
          ee = vt(() => o().has(l())),
          te = async ce => {
            const ae = () => N || (ce?.() ?? !1);
            await ws(async () => {
              try {
                const de = await e.gitContextService.getGitDiff();
                if (ae()) return;
                y((de?.length ?? 0) > 0);
                const ue = await e.gitContextService.getCurrentBranch();
                if (ae()) return;
                if (ue) try {
                  const pe = e.workspaceContextService.getWorkspace().folders[0];
                  if (pe) {
                    const me = await e.gitContextService.executeGitCommand(pe.uri.fsPath, ["rev-list", "@{u}..HEAD", "--count"]);
                    if (ae()) return;
                    const fe = parseInt(me.trim(), 10);
                    k(!isNaN(fe) && fe > 0);
                  }
                } catch {
                  if (ae()) return;
                  k(!1);
                }
              } catch (de) {
                if (ae()) return;
                console.error("Error checking git status:", de), y(!1), k(!1);
              }
            });
          },
          ie = async (ce = !1) => {
            I(Date.now()), await ws(async () => {
              for (let ue = 0; ue < 5; ue++) {
                if (N) return;
                try {
                  const pe = Date.now(),
                    me = async () => {
                      try {
                        return await e.gitContextService.getDefaultBranch({
                          withoutOrigin: !0
                        });
                      } catch {
                        const $e = await e.gitContextService.getAllBranchNames({
                          sortBy: "committerdate",
                          includeRemotes: !0
                        });
                        return $e?.includes("main") ? "main" : $e?.includes("master") ? "master" : $e?.[0] || "main";
                      }
                    },
                    [fe, be, ge] = await Promise.all([e.gitContextService.getAllBranchNames({
                      sortBy: "committerdate",
                      includeRemotes: !0
                    }).then($e => $e ?? []), e.gitContextService.getCurrentBranch(), me()]);
                  if (N) return;
                  const {
                      localBranchNames: _e,
                      remoteBranchNames: Ee
                    } = uyv(fe),
                    ye = new Set(_e),
                    Te = new Set(Ee),
                    Ce = _e.filter($e => !Ee.includes($e)),
                    De = _e?.filter($e => Te.has($e)),
                    Re = Ee?.filter($e => !ye.has($e)),
                    Me = [...De, ...Re, ...Ce],
                    Fe = [...De, ...Re, ...Ce].slice(0, gyv),
                    we = Date.now();
                  if (console.log(`BackgroundComposerBranchSelector: Time taken to fetch branches: ${we - pe}ms`), !Fe) return;
                  if (i(Fe), s(Me), a(new Set(Ce)), c(be || "main"), d(ge || "main"), ce && t.onGitStateChange) {
                    const $e = ws(() => t.gitState?.ref);
                    if (!($e && $e !== "" && $e !== "Loading\u2026")) {
                      const qe = e.backgroundComposerDataService.workspacePersistentData.cachedBranchSelectionMode ?? bCe.DEFAULT,
                        Ue = mVm({
                          cachedMode: qe,
                          currentBranch: be,
                          defaultBranch: ge
                        });
                      t.onGitStateChange?.({
                        ref: Ue,
                        autoBranch: !0,
                        baseRef: void 0,
                        continueRef: Ue
                      });
                    }
                  }
                  break;
                } catch (pe) {
                  console.error(`Error fetching branch data (attempt ${ue + 1}/5):`, pe), ue === 4 ? console.error("Failed to load branches after all retry attempts") : await pd(500 * (ue + 1));
                }
              }
              ce && !N && g(!0);
            });
          };
        jn(() => {
          if (r().length > 0) {
            const ce = ws(() => t.gitState?.ref);
            if (!ce || ce === "" || ce === "Loading\u2026") return;
            if (!r().some(de => de === ce || de === `origin/${ce}` || ce === `origin/${de}`) && (l() || u())) {
              const ue = l() || u() || u();
              t.onGitStateChange?.({
                ref: ue,
                autoBranch: !0,
                baseRef: void 0,
                continueRef: ue
              });
            }
          }
        }), tu(() => {
          ie(!0), te();
          const ce = e.gitContextService.onDidRunGitStatus(() => {
            te();
          });
          Zn(() => {
            ce.dispose();
          });
        }), jn(() => {
          if (A()) {
            const ae = Date.now();
            ae - T() >= 1e4 && (I(ae), ie(), te());
          }
        });
        const [re, se] = Yt(null),
          oe = () => {
            const ce = t.menuPosition;
            if (ce) return typeof ce == "function" ? ce() ?? null : ce;
            const ae = document.getElementById(G);
            if (!ae) return null;
            const de = ae.getBoundingClientRect();
            return {
              x: de.left - 5,
              y: de.bottom + 3
            };
          };
        jn(q_(() => t.requestOpen, ce => {
          if (ce) {
            const ae = oe();
            if (!ae) return;
            _() ? (e.backgroundComposerDataService.setData("isBranchSelectorOpen", !0), P(ae), setTimeout(() => K(), 50)) : se(ae);
          } else se(null), A() && z();
        }, {
          defer: !0
        })), jn(() => {
          const ce = re();
          _() && ce && (se(null), e.backgroundComposerDataService.setData("isBranchSelectorOpen", !0), P(ce), setTimeout(() => K(), 50));
        }), jn(() => {
          t.onPendingOpenChange?.(re() !== null);
        });
        const le = vt(() => W() ? "Loading\u2026" : w() ? u() : t.gitState?.ref || "Loading\u2026");
        return [(() => {
          var ce = myv();
          return je(ce, Ie(dl, {
            id: G,
            get codicon() {
              return yt.branch;
            },
            get rightCodicon() {
              return yt.chevronDown;
            },
            variant: "text",
            class: "!items-center !px-0 !opacity-100 !py-0 box-border !justify-start !text-[12px] !text-[var(--cursor-text-secondary)] anysphere-button-truncate-flex",
            style: {
              color: "var(--cursor-text-secondary)"
            },
            get iconClass() {
              return `!text-[13px] ${j() === bCe.CURRENT_WITH_CHANGES ? "bg-composer-branch-dot-with-colored-dot" : void 0}`;
            },
            iconWrapperStyle: {
              width: "16px",
              height: "16px",
              display: "flex",
              "align-items": "center",
              "justify-content": "center",
              "line-height": "1"
            },
            get isLoading() {
              return W();
            },
            onClick: ae => {
              const de = ae.currentTarget.getBoundingClientRect();
              if (!_()) {
                p(!0);
                const ue = () => {
                  _() ? (O.cancel(), p(!1), e.backgroundComposerDataService.setData("isBranchSelectorOpen", !0), P({
                    x: de.left - 5,
                    y: de.bottom + 3
                  }), setTimeout(() => K(), 50)) : O.cancelAndSet(ue, 50);
                };
                ue();
                return;
              }
              e.backgroundComposerDataService.setData("isBranchSelectorOpen", !0), P({
                x: de.left - 5,
                y: de.bottom + 3
              }), setTimeout(() => K(), 50);
            },
            get hintText() {
              return X();
            },
            rightIconClass: "!text-[14px]",
            get children() {
              var ae = pyv();
              return ae.style.setProperty("display", "inline-block"), ae.style.setProperty("max-width", "125px"), ae.style.setProperty("overflow", "hidden"), ae.style.setProperty("text-overflow", "ellipsis"), je(ae, le), ae;
            }
          })), ce;
        })(), Ie(Bt, {
          get when() {
            return A();
          },
          children: ce => {
            const {
                showHover: ae,
                hideHover: de
              } = OF(300),
              [ue, pe] = Yt(""),
              [me, fe] = Yt(!1),
              [be, ge] = Yt(null),
              _e = Te => /^[0-9a-f]+$/i.test(Te) && Te.length >= 7,
              Ee = async Te => {
                if (!_e(Te)) return ge(null), !1;
                const Ce = setTimeout(() => {
                  ge(!1);
                }, 5e3);
                try {
                  const Re = !!(await e.gitContextService.getCommitRawByCommitHash(Te));
                  return ge(Re), Re;
                } catch (De) {
                  return console.error("Error validating commit hash:", De), ge(!1), !1;
                } finally {
                  clearTimeout(Ce);
                }
              },
              ye = vt(() => {
                const Te = ue().toLowerCase(),
                  Ce = Ke => Te === "" || Ke.toLowerCase().includes(Te),
                  De = (Ke, nt) => {
                    const ze = ee(),
                      ct = nt === bCe.CURRENT_WITH_CHANGES;
                    return {
                      title: Ke,
                      customSubTitle: ct ? fyv() : void 0,
                      icon: yt.branch,
                      iconClass: ct ? "bg-composer-branch-dot-with-colored-dot" : void 0,
                      id: `bg-composer-branch-${nt}-${Ke}`,
                      hintText: ze ? PJt : void 0,
                      onFocus: ze ? ht => {
                        const xe = ht.currentTarget.closest(".composer-unified-context-menu-item");
                        ae({
                          content: PJt,
                          target: xe || ht.currentTarget,
                          appearance: {
                            compact: !0,
                            showPointer: !0,
                            skipFadeInAnimation: !0
                          },
                          position: {
                            hoverPosition: $u.LEFT
                          },
                          persistence: {
                            hideOnHover: !1
                          },
                          additionalClasses: ["chat-hover-tooltip"]
                        });
                      } : void 0,
                      onBlur: ze ? de : void 0,
                      onClick: () => {
                        t.onGitStateChange?.({
                          ref: Ke,
                          autoBranch: !0,
                          baseRef: void 0,
                          continueRef: Ke
                        }), e.backgroundComposerDataService.setWorkspacePersistentData("cachedStickyRef", !0), e.backgroundComposerDataService.setWorkspacePersistentData("cachedBranchSelectionMode", nt), z();
                      }
                    };
                  },
                  Re = [];
                if (Ce(u())) {
                  const Ke = o().has(u());
                  Re.push({
                    title: u(),
                    subTitle: void 0,
                    icon: yt.branch,
                    id: `bg-composer-branch-${u()}`,
                    hintText: Ke ? PJt : void 0,
                    onFocus: Ke ? nt => {
                      const ze = nt.currentTarget.closest(".composer-unified-context-menu-item");
                      ae({
                        content: PJt,
                        target: ze || nt.currentTarget,
                        appearance: {
                          compact: !0,
                          showPointer: !0,
                          skipFadeInAnimation: !0
                        },
                        position: {
                          hoverPosition: $u.LEFT
                        },
                        persistence: {
                          hideOnHover: !1
                        },
                        additionalClasses: ["chat-hover-tooltip"]
                      });
                    } : void 0,
                    onBlur: Ke ? de : void 0,
                    onClick: () => {
                      t.onGitStateChange?.({
                        ref: u(),
                        autoBranch: !0,
                        baseRef: void 0,
                        continueRef: u()
                      }), e.backgroundComposerDataService.setWorkspacePersistentData("cachedStickyRef", u() === l()), e.backgroundComposerDataService.setWorkspacePersistentData("cachedBranchSelectionMode", bCe.DEFAULT), z();
                    }
                  });
                }
                l() !== u() && Ce(l()) && !w() && Re.push(De(l(), bCe.CURRENT)), (b() || S()) && !w() && Re.push(De(l(), bCe.CURRENT_WITH_CHANGES));
                const Me = Re.length > 0 ? {
                    type: "items",
                    title: "Your branches",
                    items: Re
                  } : void 0,
                  we = (Te !== "" ? r() : n()).filter(Ke => Ke !== u() && Ke !== l()).filter(Ce),
                  $e = Te !== "" ? we.slice(0, YXl) : we;
                Te !== "" && we.length > YXl && console.log(`BackgroundComposerBranchSelector: Search "${Te}" found ${we.length} results, showing ${$e.length}`);
                const Le = $e.filter(Ke => !Ke.startsWith("cursor/")),
                  qe = $e.filter(Ke => Ke.startsWith("cursor/")),
                  Ue = h(),
                  Pe = Ke => {
                    const nt = o().has(Ke);
                    return {
                      title: Ke,
                      subTitle: void 0,
                      icon: yt.branch,
                      id: `bg-composer-branch-${Ke}`,
                      hintText: nt ? PJt : void 0,
                      onFocus: nt ? ze => {
                        const ct = ze.currentTarget.closest(".composer-unified-context-menu-item");
                        ae({
                          content: PJt,
                          target: ct || ze.currentTarget,
                          appearance: {
                            compact: !0,
                            showPointer: !0,
                            skipFadeInAnimation: !0
                          },
                          position: {
                            hoverPosition: $u.LEFT
                          },
                          persistence: {
                            hideOnHover: !1
                          },
                          additionalClasses: ["chat-hover-tooltip"]
                        });
                      } : void 0,
                      onBlur: nt ? de : void 0,
                      onClick: async () => {
                        t.onGitStateChange?.({
                          ref: Ke,
                          autoBranch: !0,
                          baseRef: void 0,
                          continueRef: Ke
                        }), e.backgroundComposerDataService.setWorkspacePersistentData("cachedStickyRef", !1);
                        try {
                          const ze = e.composerDataService.selectedComposerIds[0];
                          if (ze) {
                            const ht = (await e.composerDataService.getComposerHandleById(ze))?.data.gitWorktree?.worktreePath;
                            if (ht) {
                              const {
                                  IWorktreeManagerService: xe
                                } = await Promise.resolve().then(() => (FO(), Rdl)),
                                He = await e.instantiationService.invokeFunction(Ne => Ne.get(xe)).getWorktree(ht);
                              if (He) try {
                                await He.checkoutBranch(Ke);
                              } catch (Ne) {
                                console.error(`Could not checkout branch ${Ke}, creating new branch:`, Ne), await He.createBranch(Ke);
                              }
                            }
                          }
                        } catch (ze) {
                          console.error("Error switching branch:", ze);
                        }
                        z();
                      }
                    };
                  },
                  Oe = [...(me() && ue().trim() !== "" && be() === !0 ? [{
                    type: "items",
                    items: [{
                      title: "Use commit hash",
                      subTitle: ue(),
                      icon: yt.gitCommit,
                      id: `bg-composer-commit-${ue()}`,
                      onClick: () => {
                        t.onGitStateChange?.({
                          ref: ue(),
                          autoBranch: !0,
                          baseRef: void 0,
                          continueRef: ue()
                        }), e.backgroundComposerDataService.setWorkspacePersistentData("cachedStickyRef", !1), z();
                      }
                    }]
                  }, {
                    type: "divider"
                  }] : []), ...(Me ? [Me, ...($e.length > 0 || Ue ? [{
                    type: "divider"
                  }] : [])] : []), ...(Ue ? [{
                    type: "items",
                    items: [{
                      title: "Loading",
                      subTitle: void 0,
                      icon: yt.loading,
                      id: "bg-composer-loading-branches",
                      onClick: () => {}
                    }]
                  }] : Le.length > 0 || qe.length > 0 ? [...(Le.length > 0 ? [{
                    type: "items",
                    title: Me ? "Other branches" : "Your branches",
                    items: Le.map(Pe)
                  }] : []), ...(Le.length > 0 && qe.length > 0 ? [{
                    type: "divider"
                  }] : []), ...(qe.length > 0 ? [{
                    type: "items",
                    title: "Created by Cursor",
                    items: qe.map(Pe)
                  }] : [])] : [])],
                  Je = ue().trim(),
                  it = RCw(Je),
                  rt = r().some(Ke => Ke.toLowerCase() === it.toLowerCase()) || u().toLowerCase() === it.toLowerCase() || l().toLowerCase() === it.toLowerCase();
                return Je !== "" && !me() && !rt && Oe.unshift({
                  type: "items",
                  items: [{
                    id: `bg-composer-create-branch-${it}`,
                    title: "New worktree",
                    subTitle: it,
                    icon: yt.add,
                    onClick: async () => {
                      try {
                        const Ke = e.composerDataService.selectedComposerIds[0];
                        if (!Ke) {
                          t.onGitStateChange?.({
                            ref: it,
                            autoBranch: !0,
                            baseRef: void 0,
                            continueRef: it
                          }), z();
                          return;
                        }
                        const nt = await e.composerDataService.getComposerHandleById(Ke);
                        let ze = nt?.data.gitWorktree?.worktreePath;
                        const {
                            IWorktreeManagerService: ct
                          } = await Promise.resolve().then(() => (FO(), Rdl)),
                          ht = e.instantiationService.invokeFunction(lt => lt.get(ct));
                        let xe;
                        if (ze) {
                          const lt = await ht.getWorktree(ze);
                          lt && (xe = lt);
                        } else {
                          const lt = await ht.createWorktree({
                            composerId: Ke
                          });
                          lt && (xe = lt, ze = lt.path, e.composerDataService.updateComposerDataSetStore(nt, He => He("gitWorktree", {
                            worktreePath: lt.path,
                            commitHash: lt.commitHash
                          })));
                        }
                        xe && (await xe.createBranch(it), xe.setBranchName(it), e.composerDataService.updateComposerDataSetStore(nt, lt => lt("gitWorktree", He => ({
                          ...He,
                          branchName: it
                        })))), t.onGitStateChange?.({
                          ref: it,
                          autoBranch: !0,
                          baseRef: void 0,
                          continueRef: it
                        });
                      } catch (Ke) {
                        console.error("Error creating branch:", Ke);
                      } finally {
                        z();
                      }
                    }
                  }]
                }), Oe.length === 0 && Oe.push({
                  type: "message",
                  message: "No branch or commit hash found"
                }), Oe;
              });
            return Ie(RMe, {
              shouldMountInPortal: !0,
              get position() {
                return ce();
              },
              get anchor() {
                return t.menuAnchor;
              },
              onClose: z,
              shouldShowInput: !0,
              inputPlaceholder: "Branch or commit hash",
              width: 300,
              get allowedOutsideClickElements() {
                return t.allowedOutsideClickSelectors;
              },
              get searchTerm() {
                return ue();
              },
              onSearchTermChange: Te => {
                pe(Te);
                const Ce = _e(Te);
                fe(Ce), Ce ? Ee(Te) : ge(null);
              },
              maxHeight: 130,
              get sections() {
                return ye();
              },
              nonBlockingRoot: `#${G}`,
              nonBlockingDirection: "vertical",
              setInputDomRef: H
            });
          }
        })];
      };
    }
  }),
  _yv,
  byv,
  yyv,
  Syv,
  kyv,
  MCw = L({
    "BackgroundComposerBottomBar.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), HNi(), Bg(), A3g(), R3g(), Vo(), LJ(), W1(), BF(), ITe(), BMn(), _yv = Ct('<div class="flex items-center gap-1">'), byv = Ct("<div class=button-container><div><input type=file accept=image/* multiple>"), yyv = Ct("<div>"), Syv = Ct('<div class="flex items-center gap-4 ml-auto">'), kyv = t => {
        const e = as(),
          {
            signedIn: n
          } = $Ni(),
          i = o6l(() => t.composerDataHandle.data.isNAL === !0),
          r = s6l(() => t.composerDataHandle, i),
          s = vt(() => {
            if (t.bcId) return e.backgroundComposerDataService.data.backgroundComposers.find(b => b.bcId === t.bcId);
          }),
          o = vt(() => t.bcId && s()?.branchName ? `Running in cloud:
${s()?.branchName}` : "Running in cloud"),
          a = Z4(pot);
        jn(() => {
          const b = y => {
            y && (e.aiService.refreshDefaultModels(), e.aiService.performDefaultModelRequest(), e.backgroundComposerDataService.data.isBranchSelectorOpen || t.inputBoxDelegate.focus());
          };
          e.cursorAuthenticationService.addLoginChangedListener(b), Zn(() => {
            e.cursorAuthenticationService.removeLoginChangedListener(b);
          });
        });
        const l = b => {
          const S = b.target.files;
          if (!S || S.length === 0) return;
          const k = Array.from(S);
          k.some(w => Rlt(w)) && (sPi(k, e, w => {
            r().addImage(w);
          }), e.backgroundComposerDataService.data.isBranchSelectorOpen || t.inputBoxDelegate.focus());
        };
        let c = null;
        const u = () => !t.hasText(),
          d = vt(() => t.isGenerating?.() ?? !1),
          h = vt(() => t.isCreating?.() ?? !1),
          p = vt(() => h() || d() ? `Stop ${a()}` : "Send \u23CE"),
          f = vt(() => h() || d()),
          g = vt(() => h() || d() ? yt.debugStop : yt.arrowUpTwo),
          _ = () => {
            if (!n()) {
              e.cursorAuthenticationService.login();
              return;
            }
            h() || d() ? t.onStop?.() : t.handleSubmit();
          };
        return (() => {
          var b = yyv();
          return b.style.setProperty("display", "flex"), b.style.setProperty("justify-content", "space-between"), b.style.setProperty("align-items", "center"), b.style.setProperty("gap", "4px"), b.style.setProperty("width", "100%"), b.style.setProperty("box-sizing", "border-box"), b.style.setProperty("height", "28px"), je(b, Ie(Bt, {
            get when() {
              return n();
            },
            get fallback() {
              return (() => {
                var y = Syv();
                return je(y, Ie(dl, {
                  keybinding: " \u23CE",
                  onClick: _,
                  hintText: "Log in to use Cloud Agents",
                  variant: "secondary",
                  children: "Log in"
                })), y;
              })();
            },
            get children() {
              return [(() => {
                var y = _yv();
                return je(y, Ie(V_s, {
                  get modelDetails() {
                    return t.modelDetails;
                  },
                  get baseModelId() {
                    return s()?.selectedModel?.modelId;
                  },
                  hideMaxBadge: !0
                }), null), je(y, Ie(Z_, {
                  get codicon() {
                    return yt.cloudTwo;
                  },
                  get hintText() {
                    return o();
                  },
                  style: {
                    cursor: "default"
                  },
                  class: "icon-button-no-hover"
                }), null), y;
              })(), (() => {
                var y = byv(),
                  S = y.firstChild,
                  k = S.firstChild;
                return y.style.setProperty("display", "flex"), y.style.setProperty("align-items", "center"), y.style.setProperty("gap", "4px"), y.style.setProperty("justify-content", "flex-end"), je(y, () => t.contextUsageRing, S), S.style.setProperty("position", "relative"), td(w => {
                  w && (c = w);
                }, k), k.addEventListener("change", w => l(w)), k.style.setProperty("display", "none"), k.style.setProperty("position", "absolute"), k.style.setProperty("top", "0"), k.style.setProperty("left", "0"), je(S, Ie(Z_, {
                  get codicon() {
                    return yt.imageTwo;
                  },
                  size: 20,
                  hintText: "Add image",
                  onClick: () => {
                    c && c.click();
                  }
                }), null), je(y, Ie(Z_, {
                  get codicon() {
                    return g();
                  },
                  size: 20,
                  variant: "background",
                  get outlined() {
                    return Kr(() => !u())() && t.isInputFocused();
                  },
                  get disabled() {
                    return Kr(() => !!(u() && !h()))() && !d();
                  },
                  dataMode: "background",
                  get dataStopButton() {
                    return f();
                  },
                  style: {
                    "margin-left": "4px"
                  },
                  onClick: _,
                  get hintText() {
                    return p();
                  },
                  isLoading: !1,
                  get class() {
                    return t.submitButtonClass;
                  }
                }), null), y;
              })()];
            }
          })), b;
        })();
      };
    }
  }),
  Xut,
  XXl,
  wyv,
  Cyv,
  QXl = L({
    "backgroundComposerContextKeys.js"() {
      "use strict";

      E(), Vi(), Xut = new pn("isInBackgroundComposerWindow", !1), XXl = new pn("isBackgroundComposerPeekContentActive", !1), wyv = new pn("isBackgroundComposerPeekContentDiffTab", !1), Cyv = new pn("hasFetchedInitialBackgroundComposers", !1);
    }
  });
async function Tyv(t, e, n) {
  let i;
  for (let r = 0; r < e; r++) try {
    return await t();
  } catch (s) {
    if (Tat(s)) throw s;
    i = s, r < e - 1 && (await new Promise(o => setTimeout(o, n)));
  }
  throw i;
}
function Eyv(t) {
  return t.localStateBranch || t.baseBranch || t.startingCommit;
}
function ZXl(t) {
  let e = t;
  if (e.match(/^[A-Za-z]:[\\/]?/)) {
    const n = e.indexOf(":\\") !== -1 || e.indexOf(":/") !== -1 ? 3 : 2;
    e = e.substring(n);
  }
  return e = e.replace(/\\/g, "/"), e.startsWith("/") && (e = e.substring(1)), e;
}
var Iyv = L({
  "utils.js"() {
    "use strict";

    E(), pf();
  }
});
function JXl(t, e, n) {
  const i = [];
  let r;
  for (const o of t.repositories) for (const a of o.provider.remotes ?? []) if (a.fetchUrl && !i.some(l => l.remoteUrl === a.fetchUrl) && o.provider.rootUri !== void 0) {
    if (n?.rootPath && !Iu.isEqual(n.rootPath, o.provider.rootUri)) continue;
    i.push({
      name: a.name,
      remoteUrl: a.fetchUrl,
      rootUri: o.provider.rootUri
    });
    const l = e.asRelativePath(o.provider.rootUri);
    (r === void 0 || r.relativeWorkspacePath.length > l.length || r.relativeWorkspacePath.length == l.length && a.name === "origin" && r.name !== "origin") && (r = {
      relativeWorkspacePath: l,
      rootUri: o.provider.rootUri,
      remoteUrl: a.fetchUrl,
      name: a.name
    });
  }
  const s = r ?? i.at(0);
  return {
    all: i.map(o => ({
      name: o.name,
      url: sCl(o.remoteUrl),
      rootUri: o.rootUri
    })),
    preferred: s !== void 0 ? {
      name: s.name,
      url: sCl(s.remoteUrl),
      rootUri: s.rootUri
    } : void 0
  };
}