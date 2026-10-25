function uCT({
  stackMerge: t
}) {
  const {
      workspace: e,
      resolvedAgentReference: n
    } = _f(),
    i = z8s(),
    {
      prState: r,
      ciChecks: s,
      editorPanelAnalytics: o,
      branchName: a,
      repoPath: l,
      mergeConflictTarget: c
    } = _Hi(),
    u = Qe(oa),
    d = Qe(eb),
    h = Qe(Lc),
    p = Qe(xle),
    f = Qe(el),
    g = Qe(Zr),
    _ = Qe(r0),
    b = ji(e, iq),
    y = Qe(mce),
    S = ji(e, Vu),
    k = ji(e, Om),
    w = Np(e, ob),
    T = utn(b),
    I = hin(() => sFn(T), [T]),
    A = n.header.source === "cloud",
    {
      repoUrls: P
    } = G$(n.header),
    M = zu(n.header.prUrl),
    N = r?.baseBranch?.trim() || "",
    O = hin(() => {
      if (r?.prUrl) return;
      const Te = N,
        Ce = r?.branchName?.trim();
      if (!(!Te || !Ce)) for (const De of P) {
        const Re = hzm({
          repoUrl: De,
          baseBranch: Te,
          headBranch: Ce
        });
        if (Re) return Re;
      }
    }, [r?.branchName, r?.prUrl, P, N]),
    U = hin(() => Z6s({
      localUncommittedCount: 0,
      localCommittedCount: 0,
      pullRequestState: r
    }), [r]),
    j = n3w({
      isCloudAgent: A,
      displayedPrUrl: r?.prUrl,
      cloudAgentPrUrl: M
    }),
    $ = hin(() => {
      const Te = n.pullRequestActions;
      return j ? {
        create: Te?.create,
        markAsReady: Ce => y.markPullRequestReady(Ce),
        merge: (Ce, De, Re) => y.mergePullRequest(Ce, De, Re),
        enableAutoMerge: (Ce, De) => y.enablePullRequestAutoMerge(Ce, De),
        disableAutoMerge: Ce => y.disablePullRequestAutoMerge(Ce)
      } : Te;
    }, [y, n.pullRequestActions, j]),
    H = cCT(cDt(Te => {
      const Ce = b.onDidChangeBranchContext(() => {
        Te();
      });
      return () => Ce.dispose();
    }, [b]), cDt(() => b.getBaseBranch() ?? "", [b]), cDt(() => b.getBaseBranch() ?? "", [b])),
    W = dmc({
      isCloudAgent: A,
      createPrTargetBranch: r?.branchName,
      pullRequestState: r,
      fallbackBaseBranch: H
    }),
    z = hin(() => !U.hasWorkForPullRequest || W ? {
      pullRequestActions: $
    } : {
      pullRequestActions: $,
      newPullRequest: O ? {
        browserCompareUrl: O
      } : {}
    }, [O, W, $, U.hasWorkForPullRequest]),
    K = JwT(r?.prUrl),
    G = hin(() => r ? ZuC(r, z, {
      checkStatusOverride: s.checkStatus,
      originRepoMergeMethods: K,
      stackMerge: t
    }) : null, [s.checkStatus, z, K, r, t]),
    [Y, Q] = ORc(!1),
    [X, ee] = ORc(!1),
    [te, ie] = ORc(null),
    re = lCT(!1),
    {
      ongoingGitActionReason: se,
      pinComposerId: oe
    } = hdC({
      fallbackComposerId: c.kind === "focused" ? i.composerDataHandle.composerId : c.agentId,
      prUrl: r?.prUrl
    }),
    le = se === Ou.DIFF_TAB_FIX_MERGE_CONFLICTS,
    ce = cDt(() => {
      (A || l && a) && n.refreshPullRequestStateNow(l ?? "", a ?? "");
    }, [a, A, l, n]),
    ae = cDt(() => {
      const Te = r?.prUrl;
      iCT({
        prUrl: Te,
        prRepositoryService: y,
        refreshBranchState: () => {
          l && a && n.refreshPullRequestStateNow(l, a);
        },
        refreshChecks: s.refresh,
        refreshFiles: () => {
          Te?.trim() && y.refreshPullRequestFiles(Te, {
            skipCachedValue: !0
          });
        },
        refreshLifecycleStore: () => {
          Te?.trim() && p.startBurst(Te, {
            skipCache: !0
          });
        }
      });
    }, [a, s.refresh, p, r?.prUrl, y, l, n]),
    de = cDt((Te, Ce, De = Re => b7l(f, Te, Re)) => {
      re.current || (re.current = !0, Q(!0), t9_({
        action: Ce,
        onFailure: ae,
        surfaceFailure: Re => {
          h.error("[PrTabHeader] Pull request action failed", Re), De(Re);
        }
      }).finally(() => {
        re.current = !1, Q(!1);
      }));
    }, [h, f, ae]),
    ue = cDt((Te, Ce, De = "Updating...") => {
      re.current || (re.current = !0, ee(!0), ie(De), Q(!0), t9_({
        action: Ce,
        onFailure: ae,
        surfaceFailure: Re => {
          h.error("[PrTabHeader] Pull request action failed", Re), b7l(f, Te, Re);
        }
      }).finally(() => {
        re.current = !1, ee(!1), ie(null), Q(!1);
      }));
    }, [h, f, ae]),
    pe = cDt((Te, Ce) => {
      de("merge", async () => {
        if (!r?.prUrl) {
          NU(o, {
            action: "merge",
            githubActionType: "merge",
            mergeMethod: Te,
            operationKind: "github_mutation",
            outcome: "skipped",
            failureReason: "missing_pr_url"
          });
          return;
        }
        const De = r.prUrl,
          Re = $;
        if (!Re?.merge) {
          NU(o, {
            action: "merge",
            githubActionType: "merge",
            mergeMethod: Te,
            operationKind: "github_mutation",
            outcome: "skipped",
            failureReason: "missing_handler"
          });
          return;
        }
        const Me = await Nht(o, {
          action: "merge",
          githubActionType: "merge",
          mergeMethod: Te,
          operationKind: "github_mutation"
        }, () => Re.merge(De, Te, {
          useMergeQueue: Ce
        }));
        if (!nCT({
          useMergeQueue: Ce,
          result: Me
        })) {
          p.applyOptimistic(De, "merged"), p.startBurst(De, {
            skipCache: !0
          }), oDt(De);
          return;
        }
        const Fe = Me?.wasEnqueued === !0 ? Me.queuedPrUrls : [De],
          we = Me?.wasEnqueued === !0 ? Me.mergeQueue : void 0;
        for (const $e of Fe) GBn($e, we === void 0 ? {
          isInMergeQueue: !0
        } : {
          isInMergeQueue: !0,
          mergeQueue: we
        }), oDt($e);
        p.startBurst(Fe, {
          skipCache: !0
        }), ce(), nGg(f, "enqueue");
      }, Ce ? De => tGg(f, {
        action: "enqueue",
        error: De
      }) : void 0);
    }, [o, f, p, r, $, ce, de]),
    me = hin(() => ({
      onCreatePr: Te => {
        const Ce = Te?.draft === !0 ? "create_draft_pr" : "create_pr";
        de(Ce, async () => {
          const De = $;
          if (De?.create && (A || I)) {
            await Nht(o, {
              action: Ce,
              githubActionType: "createPr",
              operationKind: "github_mutation"
            }, async () => {
              await De.create(A ? void 0 : I, Te);
            });
            return;
          }
          if (O) {
            await Nht(o, {
              action: Ce,
              githubActionType: "createPr",
              operationKind: "browser_open",
              usedFallback: !0
            }, async () => {
              await d.open(O, {
                openExternal: !0
              });
            });
            return;
          }
          NU(o, {
            action: Ce,
            githubActionType: "createPr",
            operationKind: "browser_open",
            outcome: "skipped",
            failureReason: "missing_fallback_url"
          });
        });
      },
      onMarkAsReady: () => {
        de("mark_ready", async () => {
          if (!r?.prUrl) {
            NU(o, {
              action: "mark_ready",
              githubActionType: "markAsReady",
              operationKind: "github_mutation",
              outcome: "skipped",
              failureReason: "missing_pr_url"
            });
            return;
          }
          const Te = r.prUrl,
            Ce = $;
          if (!Ce?.markAsReady) {
            NU(o, {
              action: "mark_ready",
              githubActionType: "markAsReady",
              operationKind: "github_mutation",
              outcome: "skipped",
              failureReason: "missing_handler"
            });
            return;
          }
          await Nht(o, {
            action: "mark_ready",
            githubActionType: "markAsReady",
            operationKind: "github_mutation"
          }, async () => {
            await Ce.markAsReady(Te);
          }), p.applyOptimistic(Te, "open"), p.startBurst(Te, {
            skipCache: !0
          }), oDt(Te);
        });
      },
      onMerge: Te => pe(Te, !1),
      onMergeWhenReady: () => pe(void 0, !0),
      onEnableAutoMerge: Te => {
        de("enable_auto_merge", async () => {
          if (!r?.prUrl) {
            NU(o, {
              action: "enable_auto_merge",
              githubActionType: "enableAutoMerge",
              mergeMethod: Te,
              operationKind: "github_mutation",
              outcome: "skipped",
              failureReason: "missing_pr_url"
            });
            return;
          }
          const Ce = r.prUrl,
            De = $;
          if (!De?.enableAutoMerge) {
            NU(o, {
              action: "enable_auto_merge",
              githubActionType: "enableAutoMerge",
              mergeMethod: Te,
              operationKind: "github_mutation",
              outcome: "skipped",
              failureReason: "missing_handler"
            });
            return;
          }
          await Nht(o, {
            action: "enable_auto_merge",
            githubActionType: "enableAutoMerge",
            mergeMethod: Te,
            operationKind: "github_mutation"
          }, async () => {
            await De.enableAutoMerge(Ce, Te);
          }), y.markPendingAutoMergeIntent(Ce, !0), GBn(Ce, {
            isAutoMergeEnabled: !0,
            viewerCanEnableAutoMerge: !1
          }), oDt(Ce);
        });
      },
      onDisableAutoMerge: () => {
        de("disable_auto_merge", async () => {
          if (!r?.prUrl) {
            NU(o, {
              action: "disable_auto_merge",
              githubActionType: "disableAutoMerge",
              operationKind: "github_mutation",
              outcome: "skipped",
              failureReason: "missing_pr_url"
            });
            return;
          }
          const Te = r.prUrl,
            Ce = $;
          if (!Ce?.disableAutoMerge) {
            NU(o, {
              action: "disable_auto_merge",
              githubActionType: "disableAutoMerge",
              operationKind: "github_mutation",
              outcome: "skipped",
              failureReason: "missing_handler"
            });
            return;
          }
          await Nht(o, {
            action: "disable_auto_merge",
            githubActionType: "disableAutoMerge",
            operationKind: "github_mutation"
          }, async () => {
            await Ce.disableAutoMerge(Te);
          }), y.markPendingAutoMergeIntent(Te, !1), GBn(Te, {
            isAutoMergeEnabled: !1,
            viewerCanEnableAutoMerge: !0
          }), oDt(Te);
        });
      },
      onRemoveFromMergeQueue: () => {
        const Te = r?.prUrl;
        Te && oCT(_, r?.mergeQueue?.stackPrNumbers ?? []).then(Ce => {
          if (!Ce) {
            NU(o, {
              action: "remove_from_merge_queue",
              githubActionType: "removeFromMergeQueue",
              operationKind: "github_mutation",
              outcome: "cancelled",
              failureReason: "user_cancelled"
            });
            return;
          }
          de("remove_from_merge_queue", async () => {
            const De = await Nht(o, {
              action: "remove_from_merge_queue",
              githubActionType: "removeFromMergeQueue",
              operationKind: "github_mutation"
            }, () => y.removePullRequestFromMergeQueue(Te));
            for (const Re of De) GBn(Re, {
              isInMergeQueue: !1
            }), oDt(Re);
            p.startBurst(De, {
              skipCache: !0
            }), ce(), nGg(f, "remove");
          }, De => tGg(f, {
            action: "remove",
            error: De
          }));
        });
      },
      onResolveMergeConflicts: () => {
        de(void 0, async () => {
          await tCT({
            target: c,
            focusedAgentReference: i,
            agentRepository: u,
            action: async Te => {
              const Ce = Te.composerDataHandle.composerId,
                De = r?.prUrl;
              oe(Ce), await bKv({
                agentReference: Te,
                source: "pr_tab_primary_action",
                baseBranch: r?.baseBranch,
                prUrl: De,
                selectedRepoPath: Te.header.source === "cloud" ? void 0 : I,
                currentBranch: r?.branchName,
                modelConfigService: k,
                diffService: b,
                storageService: S,
                analyticsService: g,
                gitContextService: w
              }), oe(Ce, {
                reason: Ou.DIFF_TAB_FIX_MERGE_CONFLICTS,
                prUrl: De
              });
            }
          });
        });
      }
    }), [g, u, O, b, o, w, A, c, i, k, f, d, oe, r?.baseBranch, r?.branchName, r?.mergeQueue?.stackPrNumbers, r?.prUrl, _, $, y, ce, pe, I, S, de]),
    fe = !!(!r?.prUrl && r?.branchName?.trim()),
    be = !!r?.prUrl && r?.isClosed === !1 && r?.isMerged !== !0,
    ge = !!(G && (be || G.type === "createPr") && (umc(r) || fe)),
    _e = !!(X || Y && !ge),
    Ee = !!(le && G?.type === "resolveMergeConflicts");
  return {
    githubHeaderAction: G,
    prActionHandlers: me,
    isPrActionLoading: Y,
    blockGithubActions: Y || Ee,
    isLifecycleMenuMutationPending: X,
    lifecycleMenuMutationLoadingLabel: te,
    isGithubHeaderActionLoading: !!((Y || Ee) && !X),
    showLifecyclePrActionLoading: _e,
    shouldShowGithubPrAction: ge,
    wrapLifecycleMenuPrAction: ue
  };
}
var dCT = L({
  "use-pr-tab-github-actions.react.js"() {
    "use strict";

    E(), Su(), OE(), ul(), nS(), Ome(), dTe(), Ss(), j1(), qf(), GG(), UOs(), kd(), Yn(), eQ(), JX(), Q6s(), J6s(), Cu(), xc(), dy(), Bb(), FUs(), fu(), yKv(), ltn(), eCT(), Xg(), L7e(), X$i(), tK(), sCT(), bHi(), aCT();
  }
});
async function hCT(t) {
  wN(t.editorPanelAnalytics, {
    controlGroup: "kebab_menu",
    actionSource: "menu_item",
    action: "close_pr"
  }), t.runMutation("close_pr", async () => {
    await Nht(t.editorPanelAnalytics, {
      action: "close_pr",
      operationKind: "github_mutation"
    }, async () => {
      await t.pullRequestRepositoryService.closePullRequest(t.prUrl);
    }), t.onAfterMutation();
  }, "Closing...");
}
async function pCT(t) {
  wN(t.editorPanelAnalytics, {
    controlGroup: "kebab_menu",
    actionSource: "menu_item",
    action: "reopen_pr"
  }), t.runMutation("reopen_pr", async () => {
    await Nht(t.editorPanelAnalytics, {
      action: "reopen_pr",
      operationKind: "github_mutation"
    }, async () => {
      await t.pullRequestRepositoryService.reopenPullRequest(t.prUrl);
    }), t.onAfterMutation();
  }, "Reopening...");
}
var mCT = L({
  "pr-tab-pull-request-lifecycle.js"() {
    "use strict";

    E(), L7e();
  }
});
import { c as fCT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function gCT(t) {
  const e = fCT(24),
    n = Qe(mce),
    i = t.prState?.prUrl,
    r = t.prState?.isClosed,
    s = t.prState?.isMerged;
  let o;
  e[0] !== t.mutationDisabledReason || e[1] !== i || e[2] !== r || e[3] !== s ? (o = i3w({
    prUrl: i,
    isClosed: r,
    isMerged: s,
    mutationDisabledReason: t.mutationDisabledReason
  }), e[0] = t.mutationDisabledReason, e[1] = i, e[2] = r, e[3] = s, e[4] = o) : o = e[4];
  const {
    canClose: a,
    canReopen: l
  } = o;
  let c;
  e[5] !== t.editorPanelAnalytics || e[6] !== t.onAfterMutation || e[7] !== t.prState?.prUrl || e[8] !== t.wrapPrAction || e[9] !== a || e[10] !== n ? (c = () => {
    const f = t.prState?.prUrl?.trim();
    !f || !a || hCT({
      prUrl: f,
      pullRequestRepositoryService: n,
      editorPanelAnalytics: t.editorPanelAnalytics,
      runMutation: t.wrapPrAction,
      onAfterMutation: t.onAfterMutation
    });
  }, e[5] = t.editorPanelAnalytics, e[6] = t.onAfterMutation, e[7] = t.prState?.prUrl, e[8] = t.wrapPrAction, e[9] = a, e[10] = n, e[11] = c) : c = e[11], t.prState?.prUrl;
  const u = c;
  let d;
  e[12] !== t.editorPanelAnalytics || e[13] !== t.onAfterMutation || e[14] !== t.prState?.prUrl || e[15] !== t.wrapPrAction || e[16] !== l || e[17] !== n ? (d = () => {
    const f = t.prState?.prUrl?.trim();
    !f || !l || pCT({
      prUrl: f,
      pullRequestRepositoryService: n,
      editorPanelAnalytics: t.editorPanelAnalytics,
      runMutation: t.wrapPrAction,
      onAfterMutation: t.onAfterMutation
    });
  }, e[12] = t.editorPanelAnalytics, e[13] = t.onAfterMutation, e[14] = t.prState?.prUrl, e[15] = t.wrapPrAction, e[16] = l, e[17] = n, e[18] = d) : d = e[18], t.prState?.prUrl;
  const h = d;
  let p;
  return e[19] !== a || e[20] !== l || e[21] !== u || e[22] !== h ? (p = {
    canClosePr: a,
    canReopenPr: l,
    handleClosePr: u,
    handleReopenPr: h
  }, e[19] = a, e[20] = l, e[21] = u, e[22] = h, e[23] = p) : p = e[23], p;
}
var vCT = L({
  "use-pr-tab-pull-request-lifecycle-actions.react.js"() {
    "use strict";

    E(), Ome(), Yn(), tK(), mCT();
  }
});
function n9_(t) {
  const e = [],
    n = new Map();
  for (const d of t) {
    const h = d.membership;
    if (h?.kind !== "member" || d.key === "" || n.has(d.key)) continue;
    const p = {
      index: e.length,
      membership: h,
      record: d
    };
    e.push(p), n.set(d.key, p);
  }
  if (e.length < 2) return [];
  const {
      parentKeyByChildKey: i,
      gapByChildKey: r,
      familyByKey: s
    } = yCT(e, n),
    o = new Map(),
    a = (d, h) => {
      for (const [p, f] of [[d, h], [h, d]]) {
        const g = o.get(p);
        g === void 0 ? o.set(p, [f]) : g.push(f);
      }
    };
  for (const [d, h] of i) a(d, h);
  for (const [d, h] of r) h.parentKey !== void 0 && a(d, h.parentKey);
  const l = new Map();
  for (const [d, h] of s) {
    const p = l.get(h);
    p === void 0 ? l.set(h, d) : a(d, p);
  }
  const c = [],
    u = new Set();
  for (const d of e) {
    if (u.has(d.record.key)) continue;
    const h = [],
      p = [d.record.key];
    for (; p.length > 0;) {
      const S = p.pop();
      if (S === void 0 || u.has(S)) continue;
      const k = n.get(S);
      k !== void 0 && (u.add(S), h.push(k), p.push(...(o.get(S) ?? [])));
    }
    if (h.length < 2) continue;
    h.sort((S, k) => S.index - k.index);
    const f = new Set(h.map(S => S.record.key)),
      g = [],
      _ = [];
    for (const S of h) {
      const k = i.get(S.record.key),
        w = k === void 0 ? void 0 : n.get(k);
      w !== void 0 && f.has(k ?? "") && g.push({
        childPrUrl: S.record.prUrl,
        parentPrUrl: w.record.prUrl
      });
      const T = r.get(S.record.key);
      if (T !== void 0) {
        const I = T.parentKey === void 0 ? void 0 : n.get(T.parentKey);
        _.push({
          childPrUrl: S.record.prUrl,
          count: T.count,
          parentPrUrl: I?.record.prUrl
        });
      }
    }
    const b = h.find(S => !i.has(S.record.key) && r.get(S.record.key)?.parentKey === void 0),
      y = b !== void 0 && !r.has(b.record.key) ? b.membership.baseRefName ?? b.record.baseRefName : void 0;
    c.push({
      ...(y === void 0 ? {} : {
        baseRefName: y
      }),
      edges: g,
      ...(_.length === 0 ? {} : {
        gaps: _,
        membersKnownIncomplete: !0
      }),
      members: h.map(TCT),
      source: d.membership.source
    });
  }
  return c;
}
function _CT(t) {
  const e = new Map();
  for (const n of t) for (const i of n.members) e.set(i.pullRequest.prUrl, n);
  return e;
}
function bCT(t, e) {
  const n = ap(e);
  if (n !== "") return t.find(i => i.members.some(r => ap(r.pullRequest.prUrl) === n));
}
function yCT(t, e) {
  const n = new Map();
  for (const c of t) {
    const u = c.record.id;
    u !== void 0 && !n.has(u) && n.set(u, c.record.key);
  }
  const i = new Map(),
    r = new Set();
  for (const c of t) {
    const {
        membership: u,
        record: d
      } = c,
      h = u.probe?.parentPrUrl,
      p = u.descriptor?.parentId;
    if (h === void 0 && p === void 0) continue;
    const f = h !== void 0 ? ap(h) : p !== void 0 ? n.get(p) : void 0,
      g = f === void 0 ? void 0 : e.get(f);
    if (g === void 0 || g.membership.source !== u.source) {
      r.add(d.key);
      continue;
    }
    g.record.key !== d.key && i.set(d.key, g.record.key);
  }
  const s = new Map();
  for (const c of t) {
    const u = c.membership.descriptor?.stackId.trim();
    if (u === void 0 || u.length === 0) continue;
    const d = `${c.membership.source}\0${u}`,
      h = s.get(d);
    h === void 0 ? s.set(d, [c]) : h.push(c);
  }
  const o = new Set(i.values()),
    a = new Map(),
    l = new Map();
  for (const [c, u] of s) {
    const h = u.some(g => i.has(g.record.key) || o.has(g.record.key)) ? [] : kCT(u);
    if (h.length > 0) {
      if (wCT(h)) continue;
      for (const [, _] of h) l.set(_, c);
      let g;
      for (const _ of h) {
        const [b, y] = _;
        g === void 0 ? b > VUs && a.set(y, {
          count: b - VUs,
          parentKey: void 0
        }) : b - g[0] === 1 ? i.set(y, g[1]) : a.set(y, {
          count: b - g[0] - 1,
          parentKey: g[1]
        }), g = _;
      }
      continue;
    }
    if (u[0]?.membership.source === "github_native") continue;
    const f = [...u].sort((g, _) => g.record.number - _.record.number);
    f.forEach((g, _) => {
      l.set(g.record.key, c);
      const b = r.has(g.record.key),
        y = f[_ - 1];
      !b || y === void 0 || SCT(y.record.key, g.record.key, i) || a.set(g.record.key, {
        count: void 0,
        parentKey: y.record.key
      });
    });
  }
  for (const c of r) a.has(c) || a.set(c, {
    count: void 0,
    parentKey: void 0
  });
  return {
    familyByKey: l,
    gapByChildKey: a,
    parentKeyByChildKey: i
  };
}
function SCT(t, e, n) {
  let i = t;
  for (let r = 0; i !== void 0 && r <= n.size; r++) {
    if (i === e) return !0;
    i = n.get(i);
  }
  return !1;
}
function kCT(t) {
  const e = [];
  for (const n of t) {
    const i = n.membership.position;
    CCT(i) && e.push([i, n.record.key]);
  }
  return e.sort(([n], [i]) => n - i);
}
function wCT(t) {
  return new Set(t.map(([e]) => e)).size !== t.length;
}
function CCT(t) {
  return t !== void 0 && Number.isInteger(t) && t >= VUs;
}
function TCT({
  membership: t,
  record: e
}) {
  const n = t.position;
  return {
    ...(n === void 0 ? {} : {
      position: n
    }),
    pullRequest: e
  };
}
var VUs,
  i9_ = L({
    "pull-request-record-stacks.js"() {
      "use strict";

      E(), nS(), VUs = 1;
    }
  });
function uH(t) {
  const e = t?.trim();
  return e === void 0 || e.length === 0 ? void 0 : e;
}
function ECT(t, e) {
  return t.kind !== e.kind ? !1 : t.kind !== "member" || e.kind !== "member" ? !0 : r9_(t, e) && t.baseRefName === e.baseRefName;
}
function r9_(t, e) {
  return t.source === e.source && t.descriptor === void 0 == (e.descriptor === void 0) && t.descriptor?.stackId === e.descriptor?.stackId && t.descriptor?.parentId === e.descriptor?.parentId && t.probe === void 0 == (e.probe === void 0) && t.probe?.parentPrUrl === e.probe?.parentPrUrl && t.position === e.position;
}
function KUs(t, e) {
  return t !== void 0 && e !== void 0 && t !== e;
}
function ICT(t, e, n) {
  const i = c => {
      const u = c.probe?.parentPrUrl;
      if (u !== void 0) return ap(u);
      const d = c.descriptor?.parentId;
      return d === void 0 ? void 0 : n(d);
    },
    r = t.source !== e.source,
    s = KUs(t.descriptor?.stackId, e.descriptor?.stackId),
    o = KUs(t.position, e.position),
    a = KUs(t.descriptor?.parentId, e.descriptor?.parentId),
    l = KUs(i(t), i(e));
  return r || s || o || a || l;
}
function xCT(t, e, n) {
  if (t === void 0) return e;
  if (e.observedAt < t.observedAt || e.observedAt === t.observedAt && jRc[e.origin] < jRc[t.origin]) return t;
  let i = e;
  return t.kind === "member" && e.kind === "member" && t.origin !== "seed" && !ICT(t, e, n) && (i = {
    ...e,
    baseRefName: e.baseRefName ?? t.baseRefName,
    descriptor: e.descriptor ?? t.descriptor,
    position: e.position ?? t.position,
    probe: e.probe ?? t.probe
  }), ECT(t, i) && t.origin === i.origin ? t : i;
}
function ACT(t) {
  const e = lI(t),
    n = e !== void 0 ? Number(e.prNumber) : $In(t)?.prNumber;
  return n !== void 0 && Number.isFinite(n) ? n : void 0;
}
function FRc(t, e) {
  const n = ACT(e);
  if (n !== void 0) return {
    authorLogin: void 0,
    baseRefName: void 0,
    headRefName: void 0,
    id: void 0,
    isDraft: void 0,
    isMerged: void 0,
    key: t,
    membership: void 0,
    number: n,
    prUrl: e,
    repository: void 0,
    state: void 0,
    title: void 0,
    updatedAt: void 0
  };
}
function s9_(t, e) {
  return t.authorLogin === e.authorLogin && t.baseRefName === e.baseRefName && t.headRefName === e.headRefName && t.id === e.id && t.isDraft === e.isDraft && t.isMerged === e.isMerged && t.number === e.number && t.repository === e.repository && t.state === e.state && t.title === e.title && t.updatedAt === e.updatedAt;
}
function o9_(t, e) {
  const n = {
    ...t,
    authorLogin: e.authorLogin ?? t.authorLogin,
    baseRefName: e.baseRefName ?? t.baseRefName,
    headRefName: e.headRefName ?? t.headRefName,
    id: e.id ?? t.id,
    isDraft: e.isDraft ?? t.isDraft,
    isMerged: e.isMerged ?? t.isMerged,
    number: e.number ?? t.number,
    repository: e.repository ?? t.repository,
    state: e.state ?? t.state,
    title: e.title ?? t.title,
    updatedAt: e.updatedAt ?? t.updatedAt
  };
  return s9_(t, n) ? t : n;
}
function RCT(t, e) {
  const n = {
    ...t,
    authorLogin: t.authorLogin ?? e.authorLogin,
    baseRefName: t.baseRefName ?? e.baseRefName,
    headRefName: t.headRefName ?? e.headRefName,
    id: t.id ?? e.id,
    isDraft: t.isDraft ?? e.isDraft,
    isMerged: t.isMerged ?? e.isMerged,
    number: t.number,
    repository: t.repository ?? e.repository,
    state: t.state ?? e.state,
    title: t.title ?? e.title,
    updatedAt: t.updatedAt ?? e.updatedAt
  };
  return s9_(t, n) ? t : n;
}
function PCT(t) {
  return t !== void 0 && Number.isFinite(t) ? new Date(t).toISOString() : void 0;
}
function BRc(t, e, n) {
  const i = xCT(t.membership, e, n);
  return i === t.membership ? t : {
    ...t,
    membership: i
  };
}
function a9_(t, e, n, i) {
  if (t.source === void 0) return;
  const r = uH(t.stackId);
  return r === void 0 ? {
    kind: "none",
    observedAt: n,
    origin: i
  } : {
    baseRefName: uH(e),
    descriptor: {
      parentId: uH(t.parentId),
      stackId: r
    },
    kind: "member",
    observedAt: n,
    origin: i,
    position: t.position,
    probe: void 0,
    source: t.source
  };
}
function MCT(t) {
  return t.isMerged === !0 ? "merged" : t.isClosed === !0 ? "closed" : t.isMerged === !1 || t.isClosed === !1 ? "open" : void 0;
}
function l9_(t, e, n) {
  const i = ap(e.prUrl);
  if (i === "") return t;
  const r = t ?? FRc(i, e.prUrl.trim());
  if (r === void 0) return t;
  const s = RCT(r, {
      authorLogin: uH(e.authorLogin),
      baseRefName: uH(e.baseBranch),
      headRefName: uH(e.branchName),
      id: uH(e.membership?.prId),
      isDraft: e.isDraft,
      isMerged: e.isMerged,
      state: MCT(e),
      title: uH(e.prTitle),
      updatedAt: PCT(e.updatedAtMs)
    }),
    o = e.membership === void 0 ? void 0 : a9_(e.membership, e.baseBranch, n, "seed");
  if (o === void 0) return s;
  const a = s.membership;
  return a === void 0 || a.origin === "seed" && !DCT(a, o) ? {
    ...s,
    membership: o
  } : s;
}
function DCT(t, e) {
  return t.kind !== e.kind ? !1 : t.kind !== "member" || e.kind !== "member" || r9_(t, e);
}
function NCT(t, e) {
  const n = new Map(t.map(i => [i.key, i]));
  for (const i of e) {
    const r = ap(i.prUrl),
      s = l9_(n.get(r), i, 0);
    s !== void 0 && n.set(r, s);
  }
  return [...n.values()];
}
function LCT(t, e) {
  return a9_({
    parentId: t.stackParentId,
    position: t.stackPosition,
    prId: t.id,
    source: t.stackSource,
    stackId: t.stackId
  }, t.baseRefName, e, "projection");
}
function OCT(t) {
  return typeof t == "object" && t !== null && "members" in t && Array.isArray(t.members) && "edges" in t && Array.isArray(t.edges) && "source" in t && typeof t.source == "string";
}
var URc,
  jRc,
  YUs,
  c9_ = L({
    "pull-request-record-store.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), nS(), zo(), Q4e(), Ame(), FDe(), URc = gl("glassPullRequestRecordStore"), jRc = {
        seed: 0,
        probe: 1,
        projection: 2
      }, YUs = class extends at {
        constructor(t) {
          super(), this._records = new Map(), this._notifyScheduled = !1, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._keyOfProviderId = n => {
            for (const i of this._records.values()) if (i.id === n) return i.key;
          }, this._register(t.onDidApplyPullRequestMetadata(({
            prUrl: n,
            metadata: i
          }) => this._ingestMetadata(n, i)));
          const e = G1.getQueryCache();
          for (const n of e.findAll({
            queryKey: Bk.all
          })) this._ingestStackQuery(n.queryKey, n.state);
          this._register(On(e.subscribe(n => {
            n.type === "updated" && this._ingestStackQuery(n.query.queryKey, n.query.state);
          })));
        }
        snapshot() {
          return this._snapshot ??= [...this._records.values()], this._snapshot;
        }
        get(t) {
          return this._records.get(ap(t));
        }
        seed(t) {
          const e = Date.now();
          let n = !1;
          for (const i of t) {
            const r = ap(i.prUrl),
              s = this._records.get(r),
              o = l9_(s, i, e);
            o !== void 0 && o !== s && (this._records.set(r, o), n = !0);
          }
          n && this._didChange();
        }
        _ingestMetadata(t, e) {
          const n = ap(t);
          if (n === "") return;
          const i = this._records.get(n) ?? FRc(n, t.trim());
          if (i === void 0) return;
          let r = o9_(i, {
            authorLogin: uH(e.authorLogin),
            baseRefName: uH(e.baseRefName),
            headRefName: uH(e.headRefName),
            id: uH(e.id),
            isDraft: e.isDraft,
            isMerged: e.isMerged,
            number: e.number,
            repository: uH(e.repository),
            state: e.state,
            title: uH(e.title),
            updatedAt: uH(e.updatedAt)
          });
          const s = LCT(e, Date.now());
          s !== void 0 && (r = BRc(r, s, this._keyOfProviderId)), this._commit(n, i, r);
        }
        _ingestStackQuery(t, e) {
          const n = X80(t);
          if (n === void 0) return;
          const i = e?.data;
          if (i === void 0) {
            this._clearProbe(n);
            return;
          }
          const r = e?.dataUpdatedAt ?? Date.now();
          if (i === null) {
            const s = this._records.get(n);
            s !== void 0 && this._commit(n, s, BRc(s, {
              kind: "none",
              observedAt: r,
              origin: "probe"
            }, this._keyOfProviderId));
            return;
          }
          OCT(i) && this._ingestStack(i, r);
        }
        _ingestStack(t, e) {
          const n = new Map();
          for (const r of t.edges) {
            const s = ap(r.childPrUrl);
            s !== "" && !n.has(s) && n.set(s, r.parentPrUrl);
          }
          let i = !1;
          for (const r of t.members) {
            const {
                pullRequest: s
              } = r,
              o = ap(s.prUrl);
            if (o === "") continue;
            const a = this._records.get(o) ?? FRc(o, s.prUrl.trim());
            if (a === void 0) continue;
            const l = BRc(o9_(a, {
              authorLogin: uH(s.authorLogin),
              baseRefName: uH(s.baseRefName),
              headRefName: uH(s.headRefName),
              isDraft: s.isDraft,
              isMerged: s.isMerged,
              number: s.number,
              repository: uH(s.repository),
              state: s.state,
              title: uH(s.title),
              updatedAt: uH(s.updatedAt)
            }), {
              baseRefName: uH(t.baseRefName),
              descriptor: void 0,
              kind: "member",
              observedAt: e,
              origin: "probe",
              position: r.position,
              probe: {
                parentPrUrl: n.get(o)
              },
              source: t.source
            }, this._keyOfProviderId);
            l !== a && (this._records.set(o, l), i = !0);
          }
          i && this._didChange();
        }
        _clearProbe(t) {
          const e = this._records.get(t),
            n = e?.membership;
          if (!(e === void 0 || n === void 0 || n.kind === "withdrawn")) {
            if (n.kind === "member" && n.descriptor !== void 0) {
              n.probe !== void 0 && this._commit(t, e, {
                ...e,
                membership: {
                  ...n,
                  probe: void 0
                }
              });
              return;
            }
            n.origin === "probe" && this._commit(t, e, {
              ...e,
              membership: {
                kind: "withdrawn",
                observedAt: Date.now(),
                origin: "probe"
              }
            });
          }
        }
        _commit(t, e, n) {
          n !== e && (this._records.set(t, n), this._didChange());
        }
        _didChange() {
          this._snapshot = void 0, !this._notifyScheduled && (this._notifyScheduled = !0, queueMicrotask(() => {
            this._notifyScheduled = !1, this._store.isDisposed || this._onDidChange.fire();
          }));
        }
      }, YUs = Ae([F(0, _Me)], YUs), Cn(URc, YUs, 1, 1);
    }
  });
import { c as FCT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as BCT } from "./react-runtime/react/esm-index-production.js";
function u9_() {
  const t = FCT(7),
    e = Qe(URc);
  let n;
  t[0] !== e ? (n = l => {
    const c = e.onDidChange(l);
    return () => c.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e ? (r = () => e.snapshot(), t[2] = e, t[3] = r) : r = t[3];
  const s = r,
    o = BCT(i, s, s);
  let a;
  return t[4] !== o || t[5] !== e ? (a = {
    records: o,
    store: e
  }, t[4] = o, t[5] = e, t[6] = a) : a = t[6], a;
}
var d9_ = L({
  "use-pull-request-records.react.js"() {
    "use strict";

    E(), c9_(), Yn();
  }
});
import { c as UCT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function h9_({
  prUrl: t,
  repositoryService: e
}) {
  return {
    gcTime: $Rc,
    queryKey: Bk.stack(t),
    queryFn: ({
      signal: n
    }) => $CT({
      prUrl: t,
      repositoryService: e,
      signal: n
    }),
    retry: rS(2, xP)
  };
}
function jCT(t, e) {
  const n = Bk.stack(t);
  G1.getQueryCache().build(G1, {
    gcTime: $Rc,
    queryKey: n
  }), G1.setQueryData(n, e);
}
async function $CT({
  prUrl: t,
  repositoryService: e,
  signal: n
}) {
  const i = Bk.stack(t),
    r = ap(t),
    s = G1.getQueryData(i),
    o = await e.getPullRequestStack(t, {
      signal: n
    }),
    a = new Set(o?.members.map(l => ap(l.pullRequest.prUrl)) ?? []);
  for (const l of s?.members ?? []) {
    const c = ap(l.pullRequest.prUrl);
    c !== r && !a.has(c) && G1.resetQueries({
      exact: !0,
      queryKey: Bk.stack(l.pullRequest.prUrl)
    });
  }
  if (n.aborted) throw xde("Pull request stack fetch aborted");
  if (o !== null) for (const l of o.members) {
    if (n.aborted) throw xde("Pull request stack sibling cache write aborted");
    ap(l.pullRequest.prUrl) !== r && jCT(l.pullRequest.prUrl, o);
  }
  return o;
}