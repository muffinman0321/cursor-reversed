function MmT({
  service: t,
  scopeSnapshots: e,
  modelConfigService: n,
  storageService: i,
  isActive: r,
  selectedRepositoryPath: s
}) {
  const {
      workspace: o
    } = _f(),
    a = z8s(),
    l = ji(o, ob),
    c = Qe(ts),
    u = Qe(Pr),
    d = Qe(Lc),
    h = Qe(hEe),
    p = Lht(() => u.checkFeatureGate(T2t, {
      disableExposureLog: !1
    }), [u]),
    f = fmc(t),
    g = ji(o, el),
    {
      alert: _
    } = XGe(),
    {
      busyPaths: b,
      runWithBusy: y
    } = wmT(),
    [S, k] = IBn(() => t.isRefreshing()),
    [w, T] = IBn(V8s),
    I = Q$i(0),
    A = Q$i(0),
    P = Q$i(0),
    M = Q$i(""),
    [N, O] = IBn(() => new Map()),
    {
      activeScope: U,
      activeSnapshot: j,
      unstagedSnapshot: $,
      stagedSnapshot: H,
      committedSnapshot: W
    } = e,
    z = Lht(() => ({
      unstaged: $.filePaths,
      staged: H.filePaths,
      committed: W.filePaths
    }), [$.filePaths, H.filePaths, W.filePaths]),
    K = Lht(() => ({
      unstaged: new Set(z.unstaged),
      staged: new Set(z.staged),
      committed: new Set(z.committed)
    }), [z]),
    G = Lht(() => [...$.filePaths].sort((Ne, tt) => Ne.localeCompare(tt)), [$.filePaths]),
    Y = AmT(t),
    Q = Lht(() => uKv($, H), [$, H]),
    [X, ee] = IBn(Q.filePaths),
    te = X,
    ie = te.length,
    re = W.filePaths.length,
    se = Lht(() => {
      const Ne = new Map();
      for (const tt of te) {
        const ot = K.unstaged.has(tt),
          gt = K.staged.has(tt);
        ot && gt ? Ne.set(tt, "partial") : gt ? Ne.set(tt, "staged") : Ne.set(tt, "unstaged");
      }
      return Ne;
    }, [te, K.unstaged, K.staged]);
  tin(() => {
    if (w.path) return;
    const Ne = ++A.current;
    t.getAllChangesAgainstHeadFilePaths().then(tt => {
      _L_({
        activeRequestId: A.current,
        requestId: Ne,
        currentSubmodulePath: w.path,
        requestedSubmodulePath: null
      }) && ee(tt);
    }).catch(() => {
      _L_({
        activeRequestId: A.current,
        requestId: Ne,
        currentSubmodulePath: w.path,
        requestedSubmodulePath: null
      }) && ee(Q.filePaths);
    });
  }, [t, w.path, Q.filePaths]);
  const oe = w.path ? w.filePaths : te,
    le = oe.length > 0,
    ce = oe.length,
    [ae, de] = IBn(() => new Map()),
    [ue, pe] = IBn(0),
    me = Lht(() => oe.map(Ne => {
      const tt = se.get(Ne) ?? U,
        ot = tt === "partial" ? "unstaged" : tt,
        gt = t.getFileEntry({
          scope: ot,
          filePath: Ne,
          subPath: w.path ?? void 0
        });
      return {
        path: Ne,
        diff: gt,
        status: gt?.status
      };
    }), [U, oe, se, t, w.path]),
    fe = Lht(() => {
      const Ne = new Map(),
        tt = w.path ?? void 0,
        ot = (gt, pt) => {
          const mt = t.getFileEntry({
            scope: pt,
            filePath: gt,
            subPath: tt
          });
          Ne.set(gt, {
            filePath: gt,
            additions: mt?.additions ?? 0,
            deletions: mt?.deletions ?? 0,
            status: mt?.status,
            isBinary: mt?.isBinary === !0,
            isSubmodule: mt?.isSubmodule === !0,
            byteSize: mt?.byteSize
          });
        };
      for (const gt of $.filePaths) ot(gt, "unstaged");
      for (const gt of H.filePaths) ot(gt, "staged");
      for (const gt of W.filePaths) ot(gt, "committed");
      for (const gt of oe) {
        const pt = se.get(gt);
        ot(gt, pt === "partial" ? "unstaged" : pt ?? U);
      }
      return Ne;
    }, [U, W.filePaths, oe, se, ue, t, H.filePaths, w.path, $.filePaths]),
    be = a6(Ne => {
      const tt = w.path ?? void 0;
      (async () => {
        try {
          await t.stagePath({
            filePath: Ne,
            subPath: tt
          });
        } catch (ot) {
          _({
            title: "Failed to Stage File",
            description: ot instanceof Error ? ot.message : "Unknown error"
          });
        }
      })();
    }, [w.path, _, t]),
    ge = a6(Ne => {
      const tt = w.path ?? void 0;
      (async () => {
        try {
          await t.unstagePath({
            filePath: Ne,
            subPath: tt
          });
        } catch (ot) {
          _({
            title: "Failed to Unstage File",
            description: ot instanceof Error ? ot.message : "Unknown error"
          });
        }
      })();
    }, [w.path, _, t]),
    _e = Q$i(!1),
    Ee = a6(() => {
      if (!r || _e.current) return;
      _e.current = !0;
      const Ne = w.path ?? void 0;
      (async () => {
        try {
          await t.stageAll(Ne);
        } catch (tt) {
          _({
            title: "Failed to Stage Files",
            description: tt instanceof Error ? tt.message : "Unknown error"
          });
        } finally {
          _e.current = !1;
        }
      })();
    }, [w.path, _, r, t]),
    ye = a6(() => {
      if (_e.current) return;
      _e.current = !0;
      const Ne = w.path ?? void 0;
      (async () => {
        try {
          await t.unstageAll(Ne);
        } catch (tt) {
          _({
            title: "Failed to Unstage Files",
            description: tt instanceof Error ? tt.message : "Unknown error"
          });
        } finally {
          _e.current = !1;
        }
      })();
    }, [w.path, _, t]),
    Te = a6(Ne => {
      if (!r || Ne.length === 0 || _e.current) return;
      _e.current = !0;
      const tt = w.path ?? void 0;
      (async () => {
        try {
          await t.stagePaths({
            filePaths: [...Ne],
            subPath: tt
          });
        } catch (ot) {
          _({
            title: "Failed to Stage Files",
            description: ot instanceof Error ? ot.message : "Unknown error"
          });
        } finally {
          _e.current = !1;
        }
      })();
    }, [w.path, _, r, t]),
    Ce = a6(Ne => {
      if (Ne.length === 0 || _e.current) return;
      _e.current = !0;
      const tt = w.path ?? void 0;
      (async () => {
        try {
          await t.unstagePaths({
            filePaths: [...Ne],
            subPath: tt
          });
        } catch (ot) {
          _({
            title: "Failed to Unstage Files",
            description: ot instanceof Error ? ot.message : "Unknown error"
          });
        } finally {
          _e.current = !1;
        }
      })();
    }, [w.path, _, t]),
    De = a6(async Ne => {
      if (a.header.source === "draft") return _({
        title: "No Active Agent Conversation",
        description: "Create or select an agent first, then retry this action."
      }), !1;
      if (Ne.shouldStartPullRequestStateBurst && s) {
        const tt = l.getCachedCurrentBranch({
          cwd: s
        })?.trim();
        tt && a.startPullRequestStateBurst(s, tt);
      }
      try {
        const tt = QX(a.composerDataHandle, n);
        return await a.submitMessage(Ne.prompt, {
          modelConfig: tt,
          simulatedMsgReason: Ne.simulatedMsgReason,
          diffTabGitAction: Ne.diffTabGitAction,
          submitEventCtx: {
            entry: "click",
            source: "diff_tab"
          }
        }), !0;
      } catch (tt) {
        const ot = Ne.diffTabGitAction ?? "<no-action>",
          gt = s ?? "<no repo>";
        return d.error(`[DiffTabController] Failed to submit agent prompt (action=${ot}, agentSource=${a.header.source}, repo=${gt}):`, tt), _({
          title: "Failed to Send Prompt to Agent",
          description: tt instanceof Error ? tt.message : "Unknown error"
        }), !1;
      }
    }, [a, _, l, d, n, s]),
    Re = a6(Ne => Rzv({
      action: Ne,
      unstagedFilePaths: z.unstaged,
      stagedFilePaths: z.staged,
      committedFilePaths: z.committed,
      diffService: t,
      storageService: i
    }), [z.committed, z.staged, z.unstaged, t, i]),
    Me = a6(({
      push: Ne,
      createPr: tt
    }) => {
      const ot = w.path;
      return [`${tt ? "Commit, push, and open a pull request for" : Ne ? "Commit and push" : "Create a commit for"} the changes inside submodule "${ot}".`, `- Use \`git -C ${ot} add\` to stage files, then \`git -C ${ot} commit -m "..."\` to commit.`, "- Write a concise commit message.", ...(Ne || tt ? [`- Push with \`git -C ${ot} push\`.`] : ["- Do not push."]), ...(tt ? ["- After pushing, open a pull request for the submodule branch."] : []), "", `Changed files inside submodule "${ot}":`, xzv({
        service: t,
        scope: U,
        filePaths: w.filePaths,
        subPath: ot
      })].join(`
`);
    }, [U, w.path, w.filePaths, t]),
    Fe = a6(Ne => {
      const tt = w.path;
      return [`Create and check out a new branch for the current changes inside submodule "${tt}".`, ...(Ne ? [`- Use the configured branch name prefix "${Ne}" (for example, "${Ne}short-description").`] : []), "- Give the branch a short, informative name based on the work.", `- Run the branch creation command inside the submodule with \`git -C ${tt} switch -c <branch-name>\`.`, "- Do not stage, commit, or push; leave the working tree exactly as it is.", "", `Changed files inside submodule "${tt}":`, xzv({
        service: t,
        scope: U,
        filePaths: w.filePaths,
        subPath: tt
      })].join(`
`);
    }, [U, w.path, w.filePaths, t]),
    we = a6(async () => await De(Re("push")), [Re, De]),
    $e = a6(async () => (NM_(c, g, p ? {
      onConnect: () => {
        h.startGithubConnectFlow({
          source: "diff"
        });
      }
    } : void 0), await De(Re("createPr"))), [c, Re, p, h, g, De]),
    Le = a6(async () => {
      if (w.path) {
        const Ne = Re("commit");
        return await De({
          ...Ne,
          diffTabGitAction: void 0,
          prompt: Me({
            push: !1
          })
        });
      }
      return await De(Re("commit"));
    }, [Re, w.path, Me, De]),
    qe = a6(async () => {
      if (w.path) {
        const Ne = Re("commitAndPush");
        return await De({
          ...Ne,
          diffTabGitAction: void 0,
          prompt: Me({
            push: !0
          })
        });
      }
      return await De(Re("commitAndPush"));
    }, [Re, w.path, Me, De]),
    Ue = a6(async () => {
      const Ne = Re("createBranch");
      return w.path ? await De({
        ...Ne,
        diffTabGitAction: void 0,
        prompt: Fe(Ne.diffTabGitAction.branchContext?.agentBranchPrefix)
      }) : await De(Ne);
    }, [Re, Fe, w.path, De]),
    Pe = a6(async () => {
      if (w.path) {
        const Ne = Re("createBranchAndCommit");
        return await De({
          ...Ne,
          diffTabGitAction: void 0,
          prompt: Me({
            push: !1
          })
        });
      }
      return await De(Re("createBranchAndCommit"));
    }, [Re, w.path, Me, De]),
    Oe = a6(async () => {
      if (w.path) {
        const Ne = Re("createBranchCommitAndPush");
        return await De({
          ...Ne,
          diffTabGitAction: void 0,
          prompt: Me({
            push: !0
          })
        });
      }
      return await De(Re("createBranchCommitAndPush"));
    }, [Re, w.path, Me, De]),
    Je = a6(async () => {
      NM_(c, g, p ? {
        onConnect: () => {
          h.startGithubConnectFlow({
            source: "diff"
          });
        }
      } : void 0);
      const Ne = adc(i);
      if (w.path) {
        const tt = Re("createPrWithChanges");
        return await De({
          ...tt,
          diffTabGitAction: void 0,
          prompt: [Me({
            push: !0,
            createPr: !0
          }), hcC(Ne)].join(`
`)
        });
      }
      return await De(Re("createPrWithChanges"));
    }, [c, Re, Me, p, h, g, i, w.path, De]),
    it = a6(({
      action: Ne
    }) => {
      if (r) switch (Ne) {
        case "stage":
          Ee();
          return;
        case "createBranchAndCommit":
          Pe();
          return;
        case "createBranch":
          Ue();
          return;
        case "commit":
          Le();
          return;
        case "createBranchCommitAndPush":
          Oe();
          return;
        case "commitAndPush":
          qe();
          return;
        case "push":
          we();
          return;
        case "createPr":
          $e();
          return;
        case "createPrWithChanges":
          Je();
          return;
        default:
          return Ne;
      }
    }, [Le, Pe, Ue, qe, Oe, Je, r, $e, we, Ee]);
  du("diffActionRequested", it);
  const rt = a6(() => {
    t.refreshAll();
  }, [t]);
  tin(() => {
    const Ne = t.onDidChangeLoadingState(tt => {
      const ot = tt.isLoading && tt.reason !== IYe.cooldownDeferred && tt.reason !== IYe.immediate;
      k(ot);
    });
    return () => Ne.dispose();
  }, [t]);
  const Ke = a6(Ne => {
      const tt = Ne.scope ?? U,
        ot = vmT({
          scope: tt,
          target: Ne.target,
          precomputeRevert: Gt => t.precomputeRevert(Gt)
        }),
        gt = ot.promptOperation,
        pt = gt.trackedFilePaths.length,
        mt = gt.untrackedFilePaths.length,
        bt = pt === 0 && mt > 0;
      if (pt === 0 && mt === 0) return;
      const It = Gt => {
          const jt = _mT({
              plan: ot,
              deleteUntracked: Gt.deleteUntracked
            }),
            Ft = Gt.deleteUntracked ? [...gt.trackedFilePaths, ...gt.untrackedFilePaths] : gt.trackedFilePaths;
          y(Ft, async () => {
            for (const Wt of jt) await t.revert(Wt);
          });
        },
        Et = pt > 0 && mt > 0;
      if ((Ne.target.kind === "all" || Ne.target.kind === "paths" || Ne.isDirectory) && Et) {
        _({
          title: "Discard Changes?",
          description: kVv({
            scope: gt.scope,
            target: Ne.target,
            trackedCount: pt,
            untrackedCount: mt
          }),
          regretAction: {
            label: "Cancel",
            action: ({
              dismiss: Gt
            }) => {
              Gt();
            }
          },
          destructiveAction: {
            label: "Discard Tracked Only",
            action: ({
              dismiss: Gt
            }) => {
              It({
                deleteUntracked: !1
              }), Gt();
            }
          },
          normalAction: {
            label: bt ? "Move to Trash" : "Discard All",
            action: ({
              dismiss: Gt
            }) => {
              It({
                deleteUntracked: !0
              }), Gt();
            }
          }
        });
        return;
      }
      _({
        title: "Discard Changes?",
        description: kVv({
          scope: gt.scope,
          target: Ne.target,
          trackedCount: pt,
          untrackedCount: mt
        }),
        destructiveAction: {
          label: bt ? "Move to Trash" : "Discard",
          action: ({
            dismiss: Gt
          }) => {
            It({
              deleteUntracked: bt
            }), Gt();
          }
        }
      });
    }, [U, _, y, t]),
    nt = a6((Ne, tt) => {
      if (!w.path || Ne.length === 0) return;
      const ot = w.path,
        gt = Ne.filter(Gt => t.getFileEntry({
          scope: U,
          filePath: Gt,
          subPath: ot
        })?.status !== "untracked"),
        pt = Ne.filter(Gt => t.getFileEntry({
          scope: U,
          filePath: Gt,
          subPath: ot
        })?.status === "untracked"),
        mt = tt.filter(Gt => t.getFileEntry({
          scope: U,
          filePath: Gt,
          subPath: ot
        })?.status !== "untracked"),
        bt = Gt => {
          y(Gt ? tt : mt, async () => {
            gt.length > 0 && (await t.revertFiles({
              filePaths: gt,
              subPath: ot
            })), Gt && pt.length > 0 && (await t.deleteUntrackedFiles({
              filePaths: pt,
              subPath: ot
            }));
          });
        },
        It = Ne.length === 1 ? `Discard changes to "${Ne[0]}"?` : `Discard changes to ${Ne.length} files?`,
        Et = gt.length > 0,
        Tt = pt.length > 0;
      _({
        title: It,
        regretAction: Et && Tt ? {
          label: "Cancel",
          action: ({
            dismiss: Gt
          }) => {
            Gt();
          }
        } : void 0,
        destructiveAction: {
          label: Et && Tt ? "Discard Tracked Only" : Tt ? "Move to Trash" : "Discard",
          action: ({
            dismiss: Gt
          }) => {
            bt(!Et), Gt();
          }
        },
        normalAction: Et && Tt ? {
          label: "Discard All",
          action: ({
            dismiss: Gt
          }) => {
            bt(!0), Gt();
          }
        } : void 0
      });
    }, [U, w.path, _, y, t]),
    ze = a6((Ne, tt, ot) => {
      if (w.path) {
        const pt = Ne.endsWith("/") ? Ne : `${Ne}/`;
        nt([Ne], tt ? w.filePaths.filter(mt => mt.startsWith(pt)) : [Ne]);
        return;
      }
      const gt = ot ?? (tt ? U : lxc({
        fileStageState: se.get(Ne),
        fallbackScope: U
      }));
      Ke({
        scope: gt,
        target: {
          kind: "path",
          filePath: Ne
        },
        isDirectory: tt
      });
    }, [U, se, w.path, w.filePaths, Ke, nt]),
    ct = a6(Ne => {
      if (w.path) {
        nt([...w.filePaths], [...w.filePaths]);
        return;
      }
      Ke({
        scope: Ne,
        target: {
          kind: "all"
        },
        isDirectory: !0
      });
    }, [w.path, w.filePaths, Ke, nt]),
    ht = a6((Ne, tt) => {
      if (Ne.length !== 0) {
        if (w.path) {
          nt([...Ne], [...Ne]);
          return;
        }
        Ke({
          scope: tt,
          target: {
            kind: "paths",
            filePaths: Ne
          },
          isDirectory: Ne.length > 1
        });
      }
    }, [Ke, nt, w.path]),
    xe = a6(Ne => {
      T({
        ...V8s,
        path: Ne,
        isLoading: !0
      });
    }, []),
    lt = a6(() => {
      T(V8s);
    }, []),
    He = a6(Ne => {
      const tt = ++I.current;
      T(ot => ot.path === Ne ? {
        ...ot,
        isLoading: !0,
        error: void 0
      } : ot), Promise.all([t.getSubmoduleDiffSnapshot({
        scope: U,
        subPath: Ne
      }), t.getSubmoduleCommitRange({
        scope: U,
        subPath: Ne
      })]).then(([ot, gt]) => {
        T(pt => vL_({
          activeRequestId: I.current,
          requestId: tt,
          currentSubmodulePath: pt.path,
          subPath: Ne
        }) ? {
          ...pt,
          filePaths: [...ot.filePaths],
          error: ot.error,
          commitInfo: gt,
          isLoading: !1
        } : pt);
      }).catch(ot => {
        T(gt => vL_({
          activeRequestId: I.current,
          requestId: tt,
          currentSubmodulePath: gt.path,
          subPath: Ne
        }) ? {
          ...gt,
          error: ot instanceof Error ? ot.message : "Failed to load submodule diff",
          isLoading: !1
        } : gt);
      });
    }, [U, t]);
  return tin(() => {
    w.path && He(w.path);
  }, [w.path, He]), tin(() => {
    const Ne = t.onDidInvalidateSubmodule(tt => {
      w.path && w.path === tt && He(w.path);
    });
    return () => Ne.dispose();
  }, [w.path, t, He]), tin(() => {
    if (w.path) return;
    const Ne = new Map(),
      tt = (gt, pt) => {
        for (const mt of pt) Ne.has(mt) || t.getFileEntry({
          scope: gt,
          filePath: mt
        })?.isSubmodule && Ne.set(mt, gt);
      };
    if (tt("unstaged", G), tt("staged", H.filePaths), tt("committed", W.filePaths), Ne.size === 0) {
      O(new Map());
      return;
    }
    let ot = !1;
    return Promise.all([...Ne].map(([gt, pt]) => t.getSubmoduleCommitRange({
      scope: pt,
      subPath: gt
    }).then(mt => [gt, mt]).catch(() => null))).then(gt => {
      if (ot) return;
      const pt = new Map();
      for (const mt of gt) mt && pt.set(mt[0], mt[1]);
      O(pt);
    }), () => {
      ot = !0;
    };
  }, [W.filePaths, t, H.filePaths, w.path, G]), tin(() => {
    const Ne = t.onDidRefreshScopeEntries(tt => {
      (tt === "unstaged" || tt === "staged") && pe(ot => ot + 1);
    });
    return () => Ne.dispose();
  }, [t]), tin(() => {
    const Ne = oe,
      tt = w.path ?? void 0;
    if (Ne.length === 0) {
      M.current = "", P.current += 1, de(pt => pt.size === 0 ? pt : new Map());
      return;
    }
    const ot = `${tt ?? ""}
${Ne.join(`
`)}`;
    ot !== M.current && (M.current = ot, P.current += 1);
    const gt = P.current;
    t.getAllChangesAgainstHeadStats({
      filePaths: Ne,
      subPath: tt
    }).then(pt => {
      bL_({
        activeRequestId: P.current,
        requestId: gt
      }) && de(mt => RmT(mt, pt) ? mt : pt);
    }).catch(() => {
      bL_({
        activeRequestId: P.current,
        requestId: gt
      }) && de(pt => pt.size === 0 ? pt : new Map());
    });
  }, [oe, t, w.path, ue]), Lht(() => ({
    activeScope: U,
    activeSnapshot: j,
    effectiveFilePaths: oe,
    effectiveHasFiles: le,
    effectiveFileCount: ce,
    fileTreeEntries: me,
    stagePath: be,
    unstagePath: ge,
    stagePaths: Te,
    unstagePaths: Ce,
    stageAll: Ee,
    unstageAll: ye,
    pushWithAgent: we,
    isRefreshing: S,
    manualRefresh: rt,
    requestDiscard: ze,
    requestDiscardAll: ct,
    requestDiscardPaths: ht,
    localChangesStatsEpoch: ue,
    busyPaths: b,
    activeSubmodulePath: w.path,
    enterSubmodule: xe,
    exitSubmodule: lt,
    submoduleIsLoading: w.isLoading,
    submoduleError: w.error,
    submoduleCommitInfo: w.commitInfo,
    submoduleCommitRanges: N,
    currentBranch: Y.currentBranch,
    baseBranch: Y.baseBranch,
    isOnDefaultBranch: Y.isOnDefaultBranch,
    uncommittedFilePaths: te,
    uncommittedCount: ie,
    committedCount: re,
    hasUnpushedCommits: f,
    fileScopeMap: se,
    allChangesStatsByPath: ae,
    rowHeightFactsSeedByPath: fe,
    commitAllWithAgent: Le,
    createBranchAndCommitWithAgent: Pe,
    createBranchWithAgent: Ue,
    commitAndPushAllWithAgent: qe,
    createBranchCommitAndPushWithAgent: Oe,
    createPrWithAgent: Je,
    pushAndCreatePrWithAgent: $e
  }), [U, j, oe, le, ce, me, be, ge, Te, Ce, Ee, ye, we, S, rt, ze, ct, ht, ue, b, w.path, xe, lt, w.isLoading, w.error, w.commitInfo, N, Y.currentBranch, Y.baseBranch, Y.isOnDefaultBranch, te, ie, re, f, se, ae, fe, Le, Pe, Ue, qe, Oe, Je, $e]);
}
var V8s,
  yL_,
  SL_ = L({
    "use-diff-tab-controller.react.js"() {
      "use strict";

      E(), Rt(), j1(), Rs(), bs(), k1(), OM_(), gmc(), Yn(), w_(), eQ(), bmT(), tPt(), ePt(), CmT(), aYe(), Cu(), xc(), wce(), Xg(), X$i(), X2t(), ldc(), V8s = {
        path: null,
        filePaths: [],
        isLoading: !1,
        error: void 0,
        commitInfo: void 0
      }, yL_ = "unstaged";
    }
  });
import { c as cxc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as uxc } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ree, jsxs as dxc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hxc(t) {
  const e = cxc(16),
    {
      disabled: n,
      disabledReason: i,
      isSidebarExpanded: r,
      onToggleSidebar: s,
      side: o
    } = t,
    a = r ? `layout-sidebar-${o}-dock` : `layout-sidebar-${o}-undock`;
  let l;
  e[0] !== n || e[1] !== r || e[2] !== s || e[3] !== a ? (l = Ree(co, {
    "aria-expanded": r,
    "aria-label": "Changes Sidebar",
    tone: "tertiary",
    disabled: n,
    icon: a,
    onClick: s,
    rootStyle: pxc.toggle,
    size: "md",
    iconSize: "base"
  }), e[0] = n, e[1] = r, e[2] = s, e[3] = a, e[4] = l) : l = e[4];
  const c = l;
  if (!n) {
    let u;
    e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = Ree(to, {
      title: "Changes Sidebar"
    }), e[5] = u) : u = e[5];
    let d;
    return e[6] !== c ? (d = Ree(Cs, {
      content: u,
      placement: "bottom",
      children: c
    }), e[6] = c, e[7] = d) : d = e[7], d;
  }
  if (i) {
    let u;
    e[8] !== i ? (u = Ree(to, {
      title: i
    }), e[8] = i, e[9] = u) : u = e[9];
    let d;
    e[10] !== i || e[11] !== c ? (d = Ree("span", {
      "aria-disabled": "true",
      "aria-label": i,
      "data-component": "diff-file-tree-menu-toggle-wrap",
      role: "button",
      tabIndex: 0,
      className: "glass-3nfvp2",
      children: c
    }), e[10] = i, e[11] = c, e[12] = d) : d = e[12];
    let h;
    return e[13] !== u || e[14] !== d ? (h = Ree(Cs, {
      content: u,
      placement: "bottom",
      children: d
    }), e[13] = u, e[14] = d, e[15] = h) : h = e[15], h;
  }
  return c;
}
function DmT(t) {
  if (t.clientX !== 0 || t.clientY !== 0) return {
    x: t.clientX,
    y: t.clientY
  };
  const e = t.currentTarget.getBoundingClientRect();
  return {
    x: e.left,
    y: e.bottom
  };
}
function NmT(t, e) {
  const n = e.endsWith("/") ? e : `${e}/`;
  return t.filter(i => i === e || i.startsWith(n));
}
function LmT(t) {
  return t === "staged" ? "included" : t === "partial" ? "partial" : "excluded";
}
function OmT(t) {
  return t.entries.map(e => {
    const n = e.status ?? "modified",
      i = t.fileScopeMap?.get(e.path) ?? t.fallbackScope,
      r = t.diffStatsByPath?.get(e.path) ?? e.diff,
      s = r !== void 0 ? {
        diff: r
      } : {};
    return !t.mutable || i === "committed" ? {
      kind: "read-only",
      path: e.path,
      status: n,
      ...s
    } : {
      kind: "mutable",
      path: e.path,
      status: n,
      inclusion: LmT(i),
      ...s
    };
  });
}
function FmT(t) {
  const e = cxc(98),
    {
      controller: n,
      filters: i,
      filePaths: r,
      diffStatsByPath: s,
      scope: o,
      fallbackScope: a,
      discardScope: l,
      fileScopeMap: c,
      providedFileChangesByPath: u,
      onStageAllToggle: d,
      onFileStageChange: h,
      readOnly: p
    } = t,
    {
      workspace: f,
      resolvedAgentReference: g
    } = _f(),
    _ = g.header?.id,
    b = ji(f, iq),
    y = Qe(iu),
    S = Qe(Jp),
    k = ji(f, J_),
    w = G8s(),
    {
      activeScope: T,
      activeSubmodulePath: I,
      fileTreeEntries: A
    } = n,
    P = o ?? T;
  let M;
  e[0] !== a || e[1] !== c || e[2] !== P ? (M = Ke => {
    const nt = c?.get(Ke);
    return nt === "staged" ? "staged" : nt === "unstaged" || nt === "partial" ? "unstaged" : a ?? P;
  }, e[0] = a, e[1] = c, e[2] = P, e[3] = M) : M = e[3];
  const N = M;
  let O;
  e: {
    if (!r) {
      O = A;
      break e;
    }
    let Ke;
    if (e[4] !== I || e[5] !== N || e[6] !== r || e[7] !== u || e[8] !== b) {
      let nt;
      e[10] !== I || e[11] !== N || e[12] !== u || e[13] !== b ? (nt = ze => {
        const ct = N(ze),
          ht = u?.get(ze)?.entry ?? b.getFileEntry({
            scope: ct,
            filePath: ze,
            subPath: I ?? void 0
          });
        return {
          path: ze,
          diff: ht,
          status: ht?.status
        };
      }, e[10] = I, e[11] = N, e[12] = u, e[13] = b, e[14] = nt) : nt = e[14], Ke = r.map(nt), e[4] = I, e[5] = N, e[6] = r, e[7] = u, e[8] = b, e[9] = Ke;
    } else Ke = e[9];
    O = Ke;
  }
  const U = O,
    [j, $] = uxc(null),
    [H, W] = uxc(),
    z = a ?? P,
    K = h !== void 0;
  let G;
  e[15] !== s || e[16] !== c || e[17] !== U || e[18] !== z || e[19] !== K ? (G = OmT({
    entries: U,
    diffStatsByPath: s,
    fileScopeMap: c,
    fallbackScope: z,
    mutable: K
  }), e[15] = s, e[16] = c, e[17] = U, e[18] = z, e[19] = K, e[20] = G) : G = e[20];
  const Y = G;
  let Q;
  e[21] !== Y ? (Q = Y.some(UmT), e[21] = Y, e[22] = Q) : Q = e[22];
  const X = Q,
    ee = `${Y.length} ${Y.length === 1 ? "File" : "Files"} Changed`,
    te = !p && P !== "committed" && u === void 0,
    ie = te && P !== "staged";
  let re;
  e[23] !== w ? (re = Ke => {
    W(Ke), w.scrollToFile(Ke);
  }, e[23] = w, e[24] = re) : re = e[24];
  const se = re;
  let oe;
  e[25] !== Y ? (oe = Y.map(BmT), e[25] = Y, e[26] = oe) : oe = e[26];
  const le = oe;
  let ce;
  e[27] !== n || e[28] !== l || e[29] !== i?.hiddenCount || e[30] !== P || e[31] !== le ? (ce = Ke => {
    const nt = Ke.path === void 0,
      ze = Ke.isDirectory ? l : lxc({
        fileStageState: Ke.fileStageState,
        fallbackScope: l ?? P
      }),
      ct = Ke.path !== void 0 && Ke.isDirectory ? NmT(le, Ke.path) : le,
      ht = P3_({
        hiddenCount: i?.hiddenCount ?? 0,
        visiblePaths: ct
      });
    if (ht !== void 0 && (nt || Ke.isDirectory)) {
      n.requestDiscardPaths(ht, ze ?? P);
      return;
    }
    if (nt) {
      n.requestDiscardAll(ze ?? P);
      return;
    }
    n.requestDiscard(Ke.path, Ke.isDirectory, ze);
  }, e[27] = n, e[28] = l, e[29] = i?.hiddenCount, e[30] = P, e[31] = le, e[32] = ce) : ce = e[32], i?.hiddenCount;
  const ae = ce;
  let de;
  e[33] !== ae ? (de = Ke => {
    ae({
      path: Ke.path,
      isDirectory: Ke.isDirectory,
      fileStageState: Ke.stageState
    });
  }, e[33] = ae, e[34] = de) : de = e[34];
  const ue = de;
  let pe;
  e[35] !== I || e[36] !== f || e[37] !== ie || e[38] !== te || e[39] !== n.stagePath || e[40] !== n.unstagePath || e[41] !== c || e[42] !== N || e[43] !== ue || e[44] !== u || e[45] !== P || e[46] !== b || e[47] !== k ? (pe = (Ke, nt, ze) => {
    Ke.preventDefault();
    const ct = ze ? void 0 : u?.get(nt)?.entry ?? b.getFileEntry({
        scope: N(nt),
        filePath: nt,
        subPath: I ?? void 0
      }),
      ht = {
        path: nt,
        isDirectory: ze,
        status: ct?.status,
        stageState: ze ? void 0 : c?.get(nt) ?? P
      },
      xe = BpT({
        path: nt,
        isDirectory: ze,
        submodulePath: I,
        activeWorkspace: f,
        editorPanelWorkspace: f,
        workspaceContextService: k
      });
    $({
      point: DmT(Ke),
      context: xe,
      sections: OpT({
        context: xe,
        target: ht,
        actions: {
          stage: n.stagePath,
          unstage: n.unstagePath,
          discard: ue
        },
        capabilities: {
          canModify: te,
          canDiscard: ie
        }
      })
    });
  }, e[35] = I, e[36] = f, e[37] = ie, e[38] = te, e[39] = n.stagePath, e[40] = n.unstagePath, e[41] = c, e[42] = N, e[43] = ue, e[44] = u, e[45] = P, e[46] = b, e[47] = k, e[48] = pe) : pe = e[48];
  const me = pe;
  let fe;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (fe = Ke => {
    Ke || $(null);
  }, e[49] = fe) : fe = e[49];
  const be = fe;
  let ge;
  e[50] !== y || e[51] !== j || e[52] !== _ || e[53] !== S ? (ge = Ke => {
    !j || _ === void 0 || mnn(Ke, j.context, y, S, _);
  }, e[50] = y, e[51] = j, e[52] = _, e[53] = S, e[54] = ge) : ge = e[54];
  const _e = ge;
  let Ee;
  e[55] !== ae || e[56] !== c ? (Ee = Ke => {
    ae({
      path: Ke.path,
      isDirectory: Ke.kind === "folder",
      fileStageState: c?.get(Ke.path)
    });
  }, e[55] = ae, e[56] = c, e[57] = Ee) : Ee = e[57];
  const ye = Ee;
  let Te;
  e[58] !== ae ? (Te = () => {
    ae({
      isDirectory: !0
    });
  }, e[58] = ae, e[59] = Te) : Te = e[59];
  const Ce = Te;
  let De;
  e[60] === Symbol.for("react.memo_cache_sentinel") ? (De = {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-g31tg3 glass-cnij5n glass-43mhey glass-exx8yu"
  }, e[60] = De) : De = e[60];
  const Re = De;
  let Me;
  e[61] !== Y.length || e[62] !== i || e[63] !== ye || e[64] !== se || e[65] !== me || e[66] !== X || e[67] !== H ? (Me = Y.length === 0 && i !== void 0 && i.hiddenCount > 0 ? Ree(N8s, {
    hiddenCount: i.hiddenCount,
    onReset: i.onReset
  }) : Ree(W8s.Tree, {
    activeFilePath: H,
    onDiscard: X ? ye : void 0,
    onFileClick: se,
    onItemContextMenu: me,
    stylexStyles: wL_,
    tone: "muted"
  }), e[61] = Y.length, e[62] = i, e[63] = ye, e[64] = se, e[65] = me, e[66] = X, e[67] = H, e[68] = Me) : Me = e[68];
  const Fe = Me;
  let we;
  e[69] !== i ? (we = i !== void 0 ? Ree(O3_, {
    ...i
  }) : null, e[69] = i, e[70] = we) : we = e[70];
  let $e;
  e[71] === Symbol.for("react.memo_cache_sentinel") ? ($e = {
    flexShrink: 0,
    height: 36,
    marginBottom: "var(--cursor-spacing-ne-1)"
  }, e[71] = $e) : $e = e[71];
  let Le;
  e[72] !== ie || e[73] !== n.busyPaths || e[74] !== Ce || e[75] !== X ? (Le = X && ie ? Ree(Cs, {
    content: "Discard All Changes",
    placement: "bottom",
    children: Ree(co, {
      "aria-label": "Discard All Changes",
      tone: "secondary",
      disabled: n.busyPaths.size > 0,
      icon: "arrow-u-up-left",
      onClick: Ce,
      size: "sm",
      variant: "text"
    })
  }) : void 0, e[72] = ie, e[73] = n.busyPaths, e[74] = Ce, e[75] = X, e[76] = Le) : Le = e[76];
  let qe;
  e[77] !== ee || e[78] !== Le ? (qe = Ree(W8s.ScopeRow, {
    label: ee,
    style: $e,
    trailingAction: Le
  }), e[77] = ee, e[78] = Le, e[79] = qe) : qe = e[79];
  let Ue;
  e[80] !== Y || e[81] !== n.busyPaths || e[82] !== h || e[83] !== d || e[84] !== qe || e[85] !== Fe ? (Ue = Ree("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli",
    children: dxc(W8s.Root, {
      busyPaths: n.busyPaths,
      files: Y,
      onAllFilesInclusionChange: d,
      onFileInclusionChange: h,
      children: [qe, Fe]
    })
  }), e[80] = Y, e[81] = n.busyPaths, e[82] = h, e[83] = d, e[84] = qe, e[85] = Fe, e[86] = Ue) : Ue = e[86];
  const Pe = j?.context,
    Oe = j?.point ?? null;
  let Je;
  e[87] !== j?.sections ? (Je = j?.sections ?? [], e[87] = j?.sections, e[88] = Je) : Je = e[88];
  let it;
  e[89] !== _e || e[90] !== Pe || e[91] !== Oe || e[92] !== Je ? (it = Ree(Lkc, {
    context: Pe,
    onOpenChange: be,
    onSelectEntry: _e,
    open: Oe,
    sections: Je
  }), e[89] = _e, e[90] = Pe, e[91] = Oe, e[92] = Je, e[93] = it) : it = e[93];
  let rt;
  return e[94] !== we || e[95] !== Ue || e[96] !== it ? (rt = dxc("div", {
    ...Re,
    "data-component": "diff-file-tree",
    "data-changes-sidebar": !0,
    children: [we, Ue, it]
  }), e[94] = we, e[95] = Ue, e[96] = it, e[97] = rt) : rt = e[97], rt;
}
function BmT(t) {
  return t.path;
}
function UmT(t) {
  return t.kind === "mutable";
}
function kL_(t) {
  const e = cxc(18),
    {
      diffs: n,
      fileViewState: i,
      filters: r,
      model: s
    } = t,
    o = dmT(n);
  let a;
  e[0] !== o ? (a = new Map(o.map(jmT)), e[0] = o, e[1] = a) : a = e[1];
  const l = a,
    [c, u] = uxc();
  let d;
  e[2] !== l || e[3] !== s ? (d = y => {
    u(y);
    const S = l.get(y);
    S !== void 0 && s.scrollToFile(S);
  }, e[2] = l, e[3] = s, e[4] = d) : d = e[4];
  const h = d;
  let p;
  e[5] !== o || e[6] !== i || e[7] !== r || e[8] !== h || e[9] !== c ? (p = o.length === 0 && r !== void 0 && r.hiddenCount > 0 ? Ree(N8s, {
    hiddenCount: r.hiddenCount,
    onReset: r.onReset
  }) : Ree(lmT, {
    activeFilePath: c,
    files: o,
    onFileClick: h,
    viewState: i
  }), e[5] = o, e[6] = i, e[7] = r, e[8] = h, e[9] = c, e[10] = p) : p = e[10];
  const f = p;
  if (r === void 0) return f;
  let g;
  e[11] !== r ? (g = Ree(O3_, {
    ...r
  }), e[11] = r, e[12] = g) : g = e[12];
  let _;
  e[13] !== f ? (_ = Ree("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli",
    children: f
  }), e[13] = f, e[14] = _) : _ = e[14];
  let b;
  return e[15] !== g || e[16] !== _ ? (b = dxc("div", {
    "data-component": "pr-file-tree-sidebar",
    className: "glass-78zum5 glass-dt5ytf glass-5yr21d glass-2lwn1j glass-euugli",
    children: [g, _]
  }), e[15] = g, e[16] = _, e[17] = b) : b = e[17], b;
}
function jmT(t) {
  return [t.path, t.diffKey];
}
var pxc,
  wL_,
  CL_ = L({
    "diff-file-tree-menu.react.js"() {
      "use strict";

      E(), Rt(), gv(), Yn(), Dp(), JX(), UpT(), uXe(), Sd(), cL_(), Xg(), Okc(), hmT(), kBn(), $Ic(), q8s(), SL_(), pxc = {
        compactTree: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kAzted: "glass-2lwn1j",
          kZKoxP: "glass-5yr21d",
          $$css: !0
        },
        toggle: {
          kSiTet: "glass-1hc1fzr glass-1fzehxr",
          $$css: !0
        }
      }, wL_ = {
        root: pxc.compactTree
      };
    }
  });
import { c as $mT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as TL_, jsxs as EL_ } from "./react-runtime/react/esm-jsx-runtime-production.js";