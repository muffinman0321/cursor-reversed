async function tDS(e, t, n) {
  try {
    await e.waitForGitContextProvider();
    const i = t.getWorkspace().folders[0]?.uri.fsPath;
    if (!i) return;
    const r = await e.getCurrentBranch({
        cwd: i
      }),
      s = zAt(n),
      o = r;
    if (o && o === s) {
      const [a, c] = await Promise.all([e.getBranchDivergenceStatus({
          cwd: i,
          ref: o,
          remoteRef: n
        }).catch(() => "unknown"), e.getGitDiff()]),
        l = c !== void 0 && c.length > 0;
      if (!(a === "diverged" || a === "localAhead") && !l) return;
      const h = Date.now(),
        p = Math.random().toString(36).substring(2, 7),
        g = `cursor/cloud-agent-${h}-${p}`,
        f = await e.createWorktreeWithBranch({
          mode: "createBranch",
          baseBranch: n,
          branchName: g
        });
      if (f) try {
        await e.stageAllChanges(f.worktreePath), await e.commitChanges(f.worktreePath, JMS);
        try {
          await e.pushBranch(f.worktreePath, g);
        } catch (b) {
          const y = Wm(b);
          console.warn(`[backgroundComposer] Failed to push branch ${g}, continuing anyway:`, y);
        }
        const v = f.branchName;
        return await e.removeWorktree(f.worktreePath), v;
      } catch (v) {
        const b = Wm(v);
        console.warn(`[backgroundComposer] Failed to stage/commit changes in worktree, falling back to selected branch: ${n}`, b);
      } else console.warn(`[backgroundComposer] Worktree creation returned no worktree info, falling back to selected branch: ${n}`);
    } else console.log(`[backgroundComposer] User is on branch "${o ?? "unknown"}", selected remote branch is "${s}". Skipping worktree creation, remote will pull branch directly.`);
  } catch (i) {
    const r = Wm(i);
    console.warn(`[backgroundComposer] Failed to create worktree with branch, falling back to selected branch: ${n}`, r);
  }
}
var nDS = Et("<span class=anysphere-button-truncate-text>"),
  iDS = Et('<div class="flex items-center">'),
  rDS = Et("<span class=bg-composer-branch-local-changes-tag>(with local changes)"),
  sDS = 20,
  Gpm = 100,
  Etn = "Not synced with remote";
function oDS(e) {
  return e.trim().replace(/\s+/g, "-").replace(/[~^:?*\[\]\\]/g, "").replace(/-+/g, "-").replace(/^[-.]|[-.]$/g, "") || "branch";
}
var aDS = e => {
  const t = xr(),
    [n, i] = $t([]),
    [r, s] = $t([]),
    [o, a] = $t(new Set()),
    [c, l] = $t(""),
    [u, h] = $t(""),
    [p, g] = $t(!1),
    [f, v] = $t(!1),
    b = He(() => f()),
    [y, w] = $t(!1),
    [E, x] = $t(!1),
    A = He(() => c() === "HEAD"),
    [M, D] = $t(0),
    [L, O, F] = yae();
  let H = !1;
  const B = new IE();
  Rn(() => {
    H = !0, B.dispose(), L() && t.backgroundComposerDataService.setData("isBranchSelectorOpen", !1);
  });
  const G = He(() => t.backgroundComposerDataService.workspacePersistentData.cachedBranchSelectionMode ?? Ahe.DEFAULT),
    j = He(() => {
      const fe = G();
      return A() ? Ahe.DEFAULT : fe === Ahe.CURRENT_WITH_CHANGES && !y() && !E() ? Ahe.CURRENT : fe;
    });
  sn(() => {
    e.onEffectiveBranchModeChange?.(j());
  }), sn(() => {
    let fe = !0;
    e.gitState?.ref && (oe(() => !fe), Rn(() => {
      fe = !1;
    }));
  });
  const [q, z] = $t(null),
    Y = He(() => (e.isBranchLoading ?? !1) || p() && !b()),
    Z = () => {
      F(), t.backgroundComposerDataService.setData("isBranchSelectorOpen", !1), e.onPickerClose?.();
    },
    X = () => {
      const fe = q();
      if (fe) {
        const me = (Ce = 0) => {
          Ce > 20 || requestAnimationFrame(() => {
            fe.focus(), document.activeElement !== fe && setTimeout(() => me(Ce + 1), 10);
          });
        };
        me();
      }
    },
    K = `bg-composer-branch-selector-${Math.random().toString(36).substring(2, 15)}`,
    Q = He(() => t.composerDataService.selectedComposerId);
  sn(() => {
    const fe = t.composerEventService,
      me = Q();
    if (!me) return;
    const Ce = fe.onDidRequestOpenBranchMenu(({
      composerId: ye
    }) => {
      if (ye === me) {
        const ke = document.getElementById(K)?.getBoundingClientRect();
        ke && (O({
          x: ke.left - 5,
          y: ke.bottom + 3
        }), setTimeout(() => X(), 50), t.backgroundComposerDataService.setData("isBranchSelectorOpen", !0));
      }
    });
    Rn(() => {
      Ce.dispose();
    });
  });
  const te = UN(Fpm),
    ee = He(() => {
      const fe = te();
      if (!(!fe || L())) return `Switch base branch (${fe})`;
    }),
    ne = He(() => o().has(c())),
    oe = async fe => {
      const me = () => H || (fe?.() ?? !1);
      await yr(async () => {
        try {
          const Ce = await t.gitContextService.getGitDiff();
          if (me()) return;
          w((Ce?.length ?? 0) > 0);
          const ye = await t.gitContextService.getCurrentBranch();
          if (me()) return;
          if (ye) try {
            const ke = t.workspaceContextService.getWorkspace().folders[0];
            if (ke) {
              const Re = await t.gitContextService.executeGitCommand(ke.uri.fsPath, ["rev-list", "@{u}..HEAD", "--count"]);
              if (me()) return;
              const Ne = parseInt(Re.trim(), 10);
              x(!isNaN(Ne) && Ne > 0);
            }
          } catch {
            if (me()) return;
            x(!1);
          }
        } catch (Ce) {
          if (me()) return;
          console.error("Error checking git status:", Ce), w(!1), x(!1);
        }
      });
    },
    ce = async (fe = !1) => {
      D(Date.now()), await yr(async () => {
        for (let ye = 0; ye < 5; ye++) {
          if (H) return;
          try {
            const ke = Date.now(),
              Re = async () => {
                try {
                  return await t.gitContextService.getDefaultBranch({
                    withoutOrigin: !0
                  });
                } catch {
                  const rt = await t.gitContextService.getAllBranchNames({
                    sortBy: "committerdate",
                    includeRemotes: !0
                  });
                  return rt?.includes("main") ? "main" : rt?.includes("master") ? "master" : rt?.[0] || "main";
                }
              },
              [Ne, Ke, qe] = await Promise.all([t.gitContextService.getAllBranchNames({
                sortBy: "committerdate",
                includeRemotes: !0
              }).then(rt => rt ?? []), t.gitContextService.getCurrentBranch(), Re()]);
            if (H) return;
            const {
                localBranchNames: je,
                remoteBranchNames: it
              } = Hpm(Ne),
              Ge = new Set(je),
              Xe = new Set(it),
              Be = je.filter(rt => !it.includes(rt)),
              dt = je?.filter(rt => Xe.has(rt)),
              et = it?.filter(rt => !Ge.has(rt)),
              Qe = [...dt, ...et, ...Be],
              lt = [...dt, ...et, ...Be].slice(0, sDS),
              xe = Date.now();
            if (console.log(`BackgroundComposerBranchSelector: Time taken to fetch branches: ${xe - ke}ms`), !lt) return;
            if (i(lt), s(Qe), a(new Set(Be)), l(Ke || "main"), h(qe || "main"), fe && e.onGitStateChange) {
              const rt = yr(() => e.gitState?.ref);
              if (!(rt && rt !== "" && rt !== "Loading\u2026")) {
                const mt = t.backgroundComposerDataService.workspacePersistentData.cachedBranchSelectionMode ?? Ahe.DEFAULT,
                  at = OXd({
                    cachedMode: mt,
                    currentBranch: Ke,
                    defaultBranch: qe
                  });
                e.onGitStateChange?.({
                  ref: at,
                  autoBranch: !0,
                  baseRef: void 0,
                  continueRef: at
                });
              }
            }
            break;
          } catch (ke) {
            console.error(`Error fetching branch data (attempt ${ye + 1}/5):`, ke), ye === 4 ? console.error("Failed to load branches after all retry attempts") : await $l(500 * (ye + 1));
          }
        }
        fe && !H && v(!0);
      });
    };
  sn(() => {
    if (r().length > 0) {
      const fe = yr(() => e.gitState?.ref);
      if (!fe || fe === "" || fe === "Loading\u2026") return;
      if (!r().some(Ce => Ce === fe || Ce === `origin/${fe}` || fe === `origin/${Ce}`) && (c() || u())) {
        const ye = c() || u() || u();
        e.onGitStateChange?.({
          ref: ye,
          autoBranch: !0,
          baseRef: void 0,
          continueRef: ye
        });
      }
    }
  }), il(() => {
    ce(!0), oe();
    const fe = t.gitContextService.onDidRunGitStatus(() => {
      oe();
    });
    Rn(() => {
      fe.dispose();
    });
  }), sn(() => {
    if (L()) {
      const me = Date.now();
      me - M() >= 1e4 && (D(me), ce(), oe());
    }
  });
  const [le, ue] = $t(null),
    de = () => {
      const fe = e.menuPosition;
      if (fe) return typeof fe == "function" ? fe() ?? null : fe;
      const me = document.getElementById(K);
      if (!me) return null;
      const Ce = me.getBoundingClientRect();
      return {
        x: Ce.left - 5,
        y: Ce.bottom + 3
      };
    };
  sn(xv(() => e.requestOpen, fe => {
    if (fe) {
      const me = de();
      if (!me) return;
      b() ? (t.backgroundComposerDataService.setData("isBranchSelectorOpen", !0), O(me), setTimeout(() => X(), 50)) : ue(me);
    } else ue(null), L() && Z();
  }, {
    defer: !0
  })), sn(() => {
    const fe = le();
    b() && fe && (ue(null), t.backgroundComposerDataService.setData("isBranchSelectorOpen", !0), O(fe), setTimeout(() => X(), 50));
  }), sn(() => {
    e.onPendingOpenChange?.(le() !== null);
  });
  const pe = He(() => Y() ? "Loading\u2026" : A() ? u() : e.gitState?.ref || "Loading\u2026");
  return [(() => {
    var fe = iDS();
    return Fe(fe, _e(Od, {
      id: K,
      get codicon() {
        return Oe.branch;
      },
      get rightCodicon() {
        return Oe.chevronDown;
      },
      variant: "text",
      class: "!items-center !px-0 !opacity-100 !py-0 box-border !justify-start !text-[12px] !text-[var(--cursor-text-secondary)] anysphere-button-truncate-flex",
      style: {
        color: "var(--cursor-text-secondary)"
      },
      get iconClass() {
        return `!text-[13px] ${j() === Ahe.CURRENT_WITH_CHANGES ? "bg-composer-branch-dot-with-colored-dot" : void 0}`;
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
        return Y();
      },
      onClick: me => {
        const Ce = me.currentTarget.getBoundingClientRect();
        if (!b()) {
          g(!0);
          const ye = () => {
            b() ? (B.cancel(), g(!1), t.backgroundComposerDataService.setData("isBranchSelectorOpen", !0), O({
              x: Ce.left - 5,
              y: Ce.bottom + 3
            }), setTimeout(() => X(), 50)) : B.cancelAndSet(ye, 50);
          };
          ye();
          return;
        }
        t.backgroundComposerDataService.setData("isBranchSelectorOpen", !0), O({
          x: Ce.left - 5,
          y: Ce.bottom + 3
        }), setTimeout(() => X(), 50);
      },
      get hintText() {
        return ee();
      },
      rightIconClass: "!text-[14px]",
      get children() {
        var me = nDS();
        return me.style.setProperty("display", "inline-block"), me.style.setProperty("max-width", "125px"), me.style.setProperty("overflow", "hidden"), me.style.setProperty("text-overflow", "ellipsis"), Fe(me, pe), me;
      }
    })), fe;
  })(), _e(Dt, {
    get when() {
      return L();
    },
    children: fe => {
      const {
          showHover: me,
          hideHover: Ce
        } = SB(300),
        [ye, ke] = $t(""),
        [Re, Ne] = $t(!1),
        [Ke, qe] = $t(null),
        je = Xe => /^[0-9a-f]+$/i.test(Xe) && Xe.length >= 7,
        it = async Xe => {
          if (!je(Xe)) return qe(null), !1;
          const Be = setTimeout(() => {
            qe(!1);
          }, 5e3);
          try {
            const et = !!(await t.gitContextService.getCommitRawByCommitHash(Xe));
            return qe(et), et;
          } catch (dt) {
            return console.error("Error validating commit hash:", dt), qe(!1), !1;
          } finally {
            clearTimeout(Be);
          }
        },
        Ge = He(() => {
          const Xe = ye().toLowerCase(),
            Be = Ht => Xe === "" || Ht.toLowerCase().includes(Xe),
            dt = (Ht, Pt) => {
              const Kt = ne(),
                gt = Pt === Ahe.CURRENT_WITH_CHANGES;
              return {
                title: Ht,
                customSubTitle: gt ? rDS() : void 0,
                icon: Oe.branch,
                iconClass: gt ? "bg-composer-branch-dot-with-colored-dot" : void 0,
                id: `bg-composer-branch-${Pt}-${Ht}`,
                hintText: Kt ? Etn : void 0,
                onFocus: Kt ? st => {
                  const tt = st.currentTarget.closest(".composer-unified-context-menu-item");
                  me({
                    content: Etn,
                    target: tt || st.currentTarget,
                    appearance: {
                      compact: !0,
                      showPointer: !0,
                      skipFadeInAnimation: !0
                    },
                    position: {
                      hoverPosition: Al.LEFT
                    },
                    persistence: {
                      hideOnHover: !1
                    },
                    additionalClasses: ["chat-hover-tooltip"]
                  });
                } : void 0,
                onBlur: Kt ? Ce : void 0,
                onClick: () => {
                  e.onGitStateChange?.({
                    ref: Ht,
                    autoBranch: !0,
                    baseRef: void 0,
                    continueRef: Ht
                  }), t.backgroundComposerDataService.setWorkspacePersistentData("cachedStickyRef", !0), t.backgroundComposerDataService.setWorkspacePersistentData("cachedBranchSelectionMode", Pt), Z();
                }
              };
            },
            et = [];
          if (Be(u())) {
            const Ht = o().has(u());
            et.push({
              title: u(),
              subTitle: void 0,
              icon: Oe.branch,
              id: `bg-composer-branch-${u()}`,
              hintText: Ht ? Etn : void 0,
              onFocus: Ht ? Pt => {
                const Kt = Pt.currentTarget.closest(".composer-unified-context-menu-item");
                me({
                  content: Etn,
                  target: Kt || Pt.currentTarget,
                  appearance: {
                    compact: !0,
                    showPointer: !0,
                    skipFadeInAnimation: !0
                  },
                  position: {
                    hoverPosition: Al.LEFT
                  },
                  persistence: {
                    hideOnHover: !1
                  },
                  additionalClasses: ["chat-hover-tooltip"]
                });
              } : void 0,
              onBlur: Ht ? Ce : void 0,
              onClick: () => {
                e.onGitStateChange?.({
                  ref: u(),
                  autoBranch: !0,
                  baseRef: void 0,
                  continueRef: u()
                }), t.backgroundComposerDataService.setWorkspacePersistentData("cachedStickyRef", u() === c()), t.backgroundComposerDataService.setWorkspacePersistentData("cachedBranchSelectionMode", Ahe.DEFAULT), Z();
              }
            });
          }
          c() !== u() && Be(c()) && !A() && et.push(dt(c(), Ahe.CURRENT)), (y() || E()) && !A() && et.push(dt(c(), Ahe.CURRENT_WITH_CHANGES));
          const Qe = et.length > 0 ? {
              type: "items",
              title: "Your branches",
              items: et
            } : void 0,
            xe = (Xe !== "" ? r() : n()).filter(Ht => Ht !== u() && Ht !== c()).filter(Be),
            rt = Xe !== "" ? xe.slice(0, Gpm) : xe;
          Xe !== "" && xe.length > Gpm && console.log(`BackgroundComposerBranchSelector: Search "${Xe}" found ${xe.length} results, showing ${rt.length}`);
          const Ue = rt.filter(Ht => !Ht.startsWith("cursor/")),
            mt = rt.filter(Ht => Ht.startsWith("cursor/")),
            at = p(),
            Je = Ht => {
              const Pt = o().has(Ht);
              return {
                title: Ht,
                subTitle: void 0,
                icon: Oe.branch,
                id: `bg-composer-branch-${Ht}`,
                hintText: Pt ? Etn : void 0,
                onFocus: Pt ? Kt => {
                  const gt = Kt.currentTarget.closest(".composer-unified-context-menu-item");
                  me({
                    content: Etn,
                    target: gt || Kt.currentTarget,
                    appearance: {
                      compact: !0,
                      showPointer: !0,
                      skipFadeInAnimation: !0
                    },
                    position: {
                      hoverPosition: Al.LEFT
                    },
                    persistence: {
                      hideOnHover: !1
                    },
                    additionalClasses: ["chat-hover-tooltip"]
                  });
                } : void 0,
                onBlur: Pt ? Ce : void 0,
                onClick: async () => {
                  e.onGitStateChange?.({
                    ref: Ht,
                    autoBranch: !0,
                    baseRef: void 0,
                    continueRef: Ht
                  }), t.backgroundComposerDataService.setWorkspacePersistentData("cachedStickyRef", !1);
                  try {
                    const Kt = t.composerDataService.selectedComposerIds[0];
                    if (Kt) {
                      const st = (await t.composerDataService.getComposerHandleById(Kt))?.data.gitWorktree?.worktreePath;
                      if (st) {
                        const {
                            IWorktreeManagerService: tt
                          } = await Promise.resolve().then(() => (pH(), oIo)),
                          kt = await t.instantiationService.invokeFunction(bt => bt.get(tt)).getWorktree(st);
                        if (kt) try {
                          await kt.checkoutBranch(Ht);
                        } catch (bt) {
                          console.error(`Could not checkout branch ${Ht}, creating new branch:`, bt), await kt.createBranch(Ht);
                        }
                      }
                    }
                  } catch (Kt) {
                    console.error("Error switching branch:", Kt);
                  }
                  Z();
                }
              };
            },
            ht = [...(Re() && ye().trim() !== "" && Ke() === !0 ? [{
              type: "items",
              items: [{
                title: "Use commit hash",
                subTitle: ye(),
                icon: Oe.gitCommit,
                id: `bg-composer-commit-${ye()}`,
                onClick: () => {
                  e.onGitStateChange?.({
                    ref: ye(),
                    autoBranch: !0,
                    baseRef: void 0,
                    continueRef: ye()
                  }), t.backgroundComposerDataService.setWorkspacePersistentData("cachedStickyRef", !1), Z();
                }
              }]
            }, {
              type: "divider"
            }] : []), ...(Qe ? [Qe, ...(rt.length > 0 || at ? [{
              type: "divider"
            }] : [])] : []), ...(at ? [{
              type: "items",
              items: [{
                title: "Loading",
                subTitle: void 0,
                icon: Oe.loading,
                id: "bg-composer-loading-branches",
                onClick: () => {}
              }]
            }] : Ue.length > 0 || mt.length > 0 ? [...(Ue.length > 0 ? [{
              type: "items",
              title: Qe ? "Other branches" : "Your branches",
              items: Ue.map(Je)
            }] : []), ...(Ue.length > 0 && mt.length > 0 ? [{
              type: "divider"
            }] : []), ...(mt.length > 0 ? [{
              type: "items",
              title: "Created by Cursor",
              items: mt.map(Je)
            }] : [])] : [])],
            Ot = ye().trim(),
            Tt = oDS(Ot),
            Wt = r().some(Ht => Ht.toLowerCase() === Tt.toLowerCase()) || u().toLowerCase() === Tt.toLowerCase() || c().toLowerCase() === Tt.toLowerCase();
          return Ot !== "" && !Re() && !Wt && ht.unshift({
            type: "items",
            items: [{
              id: `bg-composer-create-branch-${Tt}`,
              title: "New worktree",
              subTitle: Tt,
              icon: Oe.add,
              onClick: async () => {
                try {
                  const Ht = t.composerDataService.selectedComposerIds[0];
                  if (!Ht) {
                    e.onGitStateChange?.({
                      ref: Tt,
                      autoBranch: !0,
                      baseRef: void 0,
                      continueRef: Tt
                    }), Z();
                    return;
                  }
                  const Pt = await t.composerDataService.getComposerHandleById(Ht);
                  let Kt = Pt?.data.gitWorktree?.worktreePath;
                  const {
                      IWorktreeManagerService: gt
                    } = await Promise.resolve().then(() => (pH(), oIo)),
                    st = t.instantiationService.invokeFunction(St => St.get(gt));
                  let tt;
                  if (Kt) {
                    const St = await st.getWorktree(Kt);
                    St && (tt = St);
                  } else {
                    const St = await st.createWorktree({
                      composerId: Ht
                    });
                    St && (tt = St, Kt = St.path, t.composerDataService.updateComposerDataSetStore(Pt, kt => kt("gitWorktree", {
                      worktreePath: St.path,
                      commitHash: St.commitHash
                    })));
                  }
                  tt && (await tt.createBranch(Tt), tt.setBranchName(Tt), t.composerDataService.updateComposerDataSetStore(Pt, St => St("gitWorktree", kt => ({
                    ...kt,
                    branchName: Tt
                  })))), e.onGitStateChange?.({
                    ref: Tt,
                    autoBranch: !0,
                    baseRef: void 0,
                    continueRef: Tt
                  });
                } catch (Ht) {
                  console.error("Error creating branch:", Ht);
                } finally {
                  Z();
                }
              }
            }]
          }), ht.length === 0 && ht.push({
            type: "message",
            message: "No branch or commit hash found"
          }), ht;
        });
      return _e(iSe, {
        shouldMountInPortal: !0,
        get position() {
          return fe();
        },
        get anchor() {
          return e.menuAnchor;
        },
        onClose: Z,
        shouldShowInput: !0,
        inputPlaceholder: "Branch or commit hash",
        width: 300,
        get allowedOutsideClickElements() {
          return e.allowedOutsideClickSelectors;
        },
        get searchTerm() {
          return ye();
        },
        onSearchTermChange: Xe => {
          ke(Xe);
          const Be = je(Xe);
          Ne(Be), Be ? it(Xe) : qe(null);
        },
        maxHeight: 130,
        get sections() {
          return Ge();
        },
        nonBlockingRoot: `#${K}`,
        nonBlockingDirection: "vertical",
        setInputDomRef: z
      });
    }
  })];
};
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Rp(), Si(), ga(), Ar(), eo(), lL(), iT(), xy(), Md(), PG(), Su(), If(), FCt(), Tg(), CC(), ho(), qEe(), Jw(), kEt(), wae(), vEt(), S2e(), SH(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Tg(), ho(), vae(), Jw(), bL(), wae(), v8n();
var cDS = Et('<div class="flex items-center gap-1">'),
  lDS = Et("<div class=button-container><div><input type=file accept=image/* multiple>"),
  uDS = Et("<div>"),
  dDS = Et('<div class="flex items-center gap-4 ml-auto">'),
  hDS = e => {
    const t = xr(),
      {
        signedIn: n
      } = xjn(),
      i = EXp(() => e.composerDataHandle.data.isNAL === !0),
      r = TXp(() => e.composerDataHandle, i),
      s = He(() => {
        if (e.bcId) return t.backgroundComposerDataService.data.backgroundComposers.find(y => y.bcId === e.bcId);
      }),
      o = He(() => e.bcId && s()?.branchName ? `Running in cloud:
${s()?.branchName}` : "Running in cloud"),
      a = UN(r8e);
    sn(() => {
      const y = w => {
        w && (t.aiService.refreshDefaultModels(), t.aiService.performDefaultModelRequest(), t.backgroundComposerDataService.data.isBranchSelectorOpen || e.inputBoxDelegate.focus());
      };
      t.cursorAuthenticationService.addLoginChangedListener(y), Rn(() => {
        t.cursorAuthenticationService.removeLoginChangedListener(y);
      });
    });
    const c = y => {
      const E = y.target.files;
      if (!E || E.length === 0) return;
      const x = Array.from(E);
      x.some(A => E$e(A)) && (Q4n(x, t, A => {
        r().addImage(A);
      }), t.backgroundComposerDataService.data.isBranchSelectorOpen || e.inputBoxDelegate.focus());
    };
    let l = null;
    const u = () => !e.hasText(),
      h = He(() => e.isGenerating?.() ?? !1),
      p = He(() => e.isCreating?.() ?? !1),
      g = He(() => p() || h() ? `Stop ${a()}` : "Send \u23CE"),
      f = He(() => p() || h()),
      v = He(() => p() || h() ? Oe.debugStop : Oe.arrowUpTwo),
      b = () => {
        if (!n()) {
          t.cursorAuthenticationService.login();
          return;
        }
        p() || h() ? e.onStop?.() : e.handleSubmit();
      };
    return (() => {
      var y = uDS();
      return y.style.setProperty("display", "flex"), y.style.setProperty("justify-content", "space-between"), y.style.setProperty("align-items", "center"), y.style.setProperty("gap", "4px"), y.style.setProperty("width", "100%"), y.style.setProperty("box-sizing", "border-box"), y.style.setProperty("height", "28px"), Fe(y, _e(Dt, {
        get when() {
          return n();
        },
        get fallback() {
          return (() => {
            var w = dDS();
            return Fe(w, _e(Od, {
              keybinding: " \u23CE",
              onClick: b,
              hintText: "Log in to use Cloud Agents",
              variant: "secondary",
              children: "Log in"
            })), w;
          })();
        },
        get children() {
          return [(() => {
            var w = cDS();
            return Fe(w, _e(o6o, {
              get modelDetails() {
                return e.modelDetails;
              },
              get baseModelId() {
                return s()?.selectedModel?.modelId;
              },
              hideMaxBadge: !0
            }), null), Fe(w, _e(bv, {
              get codicon() {
                return Oe.cloudTwo;
              },
              get hintText() {
                return o();
              },
              style: {
                cursor: "default"
              },
              class: "icon-button-no-hover"
            }), null), w;
          })(), (() => {
            var w = lDS(),
              E = w.firstChild,
              x = E.firstChild;
            return w.style.setProperty("display", "flex"), w.style.setProperty("align-items", "center"), w.style.setProperty("gap", "4px"), w.style.setProperty("justify-content", "flex-end"), Fe(w, () => e.contextUsageRing, E), E.style.setProperty("position", "relative"), ou(A => {
              A && (l = A);
            }, x), x.addEventListener("change", A => c(A)), x.style.setProperty("display", "none"), x.style.setProperty("position", "absolute"), x.style.setProperty("top", "0"), x.style.setProperty("left", "0"), Fe(E, _e(bv, {
              get codicon() {
                return Oe.imageTwo;
              },
              size: 20,
              hintText: "Add image",
              onClick: () => {
                l && l.click();
              }
            }), null), Fe(w, _e(bv, {
              get codicon() {
                return v();
              },
              size: 20,
              variant: "background",
              get outlined() {
                return Wr(() => !u())() && e.isInputFocused();
              },
              get disabled() {
                return Wr(() => !!(u() && !p()))() && !h();
              },
              dataMode: "background",
              get dataStopButton() {
                return f();
              },
              style: {
                "margin-left": "4px"
              },
              onClick: b,
              get hintText() {
                return g();
              },
              isLoading: !1,
              get class() {
                return e.submitButtonClass;
              }
            }), null), w;
          })()];
        }
      })), y;
    })();
  };
I(), ni(), tc(), $i(), BN(), wi(), Qt(), Na(), xo(), e9(), Hr(), Wi(), di(), xD(), Lp(), dn(), tr(), Si(), B0(), Uu(), kyo(), I(), dn();
var lGe = new Mt("isInBackgroundComposerWindow", !1),
  jpm = new Mt("isBackgroundComposerPeekContentActive", !1),
  pDS = new Mt("isBackgroundComposerPeekContentDiffTab", !1),
  mDS = new Mt("hasFetchedInitialBackgroundComposers", !1);
eh(), WR(), lo(), I(), Bv();
async function Vpm(e, t, n) {
  let i;
  for (let r = 0; r < t; r++) try {
    return await e();
  } catch (s) {
    if (W0t(s)) throw s;
    i = s, r < t - 1 && (await new Promise(o => setTimeout(o, n)));
  }
  throw i;
}
function qpm(e) {
  return e.localStateBranch || e.baseBranch || e.startingCommit;
}
function Hha(e) {
  let t = e;
  if (t.match(/^[A-Za-z]:[\\/]?/)) {
    const n = t.indexOf(":\\") !== -1 || t.indexOf(":/") !== -1 ? 3 : 2;
    t = t.substring(n);
  }
  return t = t.replace(/\\/g, "/"), t.startsWith("/") && (t = t.substring(1)), t;
}
ro(), WI(), rl(), cE(), I(), Ui(), BN();
function Wha(e, t, n) {
  const i = [];
  let r;
  for (const o of e.repositories) for (const a of o.provider.remotes ?? []) if (a.fetchUrl && !i.some(c => c.remoteUrl === a.fetchUrl) && o.provider.rootUri !== void 0) {
    if (n?.rootPath && !Sl.isEqual(n.rootPath, o.provider.rootUri)) continue;
    i.push({
      name: a.name,
      remoteUrl: a.fetchUrl,
      rootUri: o.provider.rootUri
    });
    const c = t.asRelativePath(o.provider.rootUri);
    (r === void 0 || r.relativeWorkspacePath.length > c.length || r.relativeWorkspacePath.length == c.length && a.name === "origin" && r.name !== "origin") && (r = {
      relativeWorkspacePath: c,
      rootUri: o.provider.rootUri,
      remoteUrl: a.fetchUrl,
      name: a.name
    });
  }
  const s = r ?? i.at(0);
  return {
    all: i.map(o => ({
      name: o.name,
      url: EBo(o.remoteUrl),
      rootUri: o.rootUri
    })),
    preferred: s !== void 0 ? {
      name: s.name,
      url: EBo(s.remoteUrl),
      rootUri: s.rootUri
    } : void 0
  };
}
var zpm = class C8a extends vt {
  constructor() {
    super({
      id: C8a.ID,
      title: {
        value: C8a.LABEL,
        original: "Switch Cloud Agent Environment"
      },
      precondition: Fz.isEqualTo(!0),
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(Vs),
      i = t.get(Co),
      r = [{
        label: "Development",
        description: "Use development environment",
        picked: i.applicationUserPersistentStorage.backgroundComposerEnv === "dev"
      }, {
        label: "Production",
        description: "Use production environment",
        picked: i.applicationUserPersistentStorage.backgroundComposerEnv === "prod"
      }, {
        label: "Full Local",
        description: "Use full local environment (non-VM running locally)",
        picked: i.applicationUserPersistentStorage.backgroundComposerEnv === "fullLocal"
      }],
      s = n.createQuickPick();
    s.items = r, s.placeholder = "Select background composer environment", s.onDidAccept(async () => {
      const o = s.selectedItems[0];
      o && (s.hide(), i.setApplicationUserPersistentStorage("backgroundComposerEnv", o.label === "Production" ? "prod" : o.label === "Full Local" ? "fullLocal" : "dev"));
    }), s.show();
  }
};
zpm.ID = "workbench.action.switchBackgroundComposerEnvironment", zpm.LABEL = "Switch Cloud Agent Environment";
var gDS = class extends vt {
  constructor() {
    super({
      id: "workbench.action.backgroundComposer.openFileDiff",
      title: {
        value: "Open File Diff",
        original: "Open File Diff"
      },
      f1: !1,
      precondition: Fz.isEqualTo(!0)
    });
  }
  run(e, t, n, i, r = !1) {
    const s = t.to === "/dev/null",
      o = t.from === "/dev/null",
      a = M => M === "/dev/null" ? "" : M,
      c = e.get(Mi),
      l = e.get(hn),
      u = e.get(ei),
      h = r ? cb : void 0,
      p = a(t.from) || a(t.to),
      g = a(t.to) || a(t.from),
      f = M => !i || !M || M.startsWith(i + "/") ? M : `${i}/${M}`,
      v = f(p),
      b = f(g);
    let y = u.resolveRelativePath(v),
      w = u.resolveRelativePath(b);
    if (s) {
      const M = u.asRelativePath(y),
        D = Hha(M),
        L = y.with({
          scheme: "git",
          path: `/${D}`,
          query: JSON.stringify({
            path: y.scheme === "vscode-remote" ? y.path : y.fsPath,
            ref: i ? "HEAD" : `merge-base-anysphere:${n}...HEAD`
          })
        }),
        O = `${y.path.split("/").pop() ?? ""} (deleted)`;
      l.openEditor({
        resource: L,
        options: {
          revealIfVisible: !0,
          revealIfOpened: !0,
          source: SR.USER,
          preserveFocus: !1
        },
        label: O
      }, h);
      return;
    }
    if (o) {
      const M = `${w.path.split("/").pop() ?? ""} (new)`;
      l.openEditor({
        resource: w,
        options: {
          revealIfVisible: !0,
          revealIfOpened: !0,
          source: SR.USER,
          preserveFocus: !1
        },
        label: M
      }, h);
      return;
    }
    const E = u.asRelativePath(y),
      x = Hha(E);
    y = y.with({
      scheme: "git",
      path: `/${x}`,
      query: JSON.stringify({
        path: y.scheme === "vscode-remote" ? y.path : y.fsPath,
        ref: i ? "HEAD" : `merge-base-anysphere:${n}...HEAD`
      })
    });
    const A = `${y.path.split("/").pop() ?? ""} (modified)`;
    c.canHandleResource(y).then(M => {
      M && l.openEditor({
        original: {
          resource: y
        },
        modified: {
          resource: w
        },
        options: {
          revealIfVisible: !0,
          revealIfOpened: !0,
          source: SR.USER,
          preserveFocus: !1
        },
        label: A
      }, h);
    });
  }
};
Ye(gDS);
var fDS = class extends vt {
  constructor() {
    super({
      id: "workbench.action.backgroundComposer.showDeletedFileNotification",
      title: {
        value: "Show Deleted File Notification",
        original: "Show Deleted File Notification"
      },
      f1: !1,
      precondition: Fz.isEqualTo(!0)
    });
  }
  run(e, t) {
    e.get(pi).info(`File "${t}" has been deleted. This file no longer exists in the workspace.`);
  }
};
Ye(fDS);
var vDS = class extends vt {
  constructor() {
    super({
      id: "workbench.action.backgroundComposer.openFile",
      title: {
        value: "Open File",
        original: "Open File"
      },
      icon: Oe.goToFile,
      f1: !1,
      menu: {
        id: Le.ViewItemContext,
        when: he.equals("viewItem", "backgroundComposerFile"),
        group: "inline"
      },
      precondition: Fz.isEqualTo(!0)
    });
  }
  async run(e, t) {
    const n = e.get(ei),
      i = e.get(hn),
      r = e.get(pi);
    try {
      let s;
      if (typeof t == "string") s = t;else if ("$treeItemHandle" in t) s = t.$treeItemHandle;else if ("handle" in t) s = t.handle;else {
        r.error("Unable to open file: Invalid context");
        return;
      }
      const o = n.resolveRelativePath(s);
      await i.openEditor({
        resource: o,
        options: {
          revealIfVisible: !0,
          revealIfOpened: !0
        }
      });
    } catch (s) {
      r.error(`Failed to open file: ${s instanceof Error ? s.message : String(s)}`);
    }
  }
};
Ye(vDS);