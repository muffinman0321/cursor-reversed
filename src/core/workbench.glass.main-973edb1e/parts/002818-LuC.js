function LuC(t) {
  return t.agentSource === "cloud" && c_(t.remoteAuthority).type === "background-agent";
}
function KVv(t) {
  const e = t.associatedBranchName?.trim(),
    n = t.currentWorkspaceBranchName?.trim();
  return t.isViewingCurrentGitState ? {
    isUsingAgentBranch: !1,
    shouldShowCurrentGitStateCta: !1
  } : e ? n ? {
    isUsingAgentBranch: n === e,
    shouldShowCurrentGitStateCta: n !== e
  } : {
    isUsingAgentBranch: !0,
    shouldShowCurrentGitStateCta: !1
  } : {
    isUsingAgentBranch: !0,
    shouldShowCurrentGitStateCta: !1
  };
}
function Hdc(t) {
  const e = t.currentBranch?.trim() || void 0;
  return t.preferLiveCheckout ? e : t.associatedBranchName?.trim() || e;
}
function OuC(t) {
  return t.preferAssociatedBranch && t.associatedBranchName?.trim() || t.contextBranch;
}
function FuC(t) {
  if (!t.isActive || t.isGithubView || t.fileCount === 0 || !t.topVisibleFilePath) return;
  const e = !t.getCardOpenState(t.topVisibleFilePath);
  t.setCardOpen({
    filePath: t.topVisibleFilePath,
    open: e,
    revealHeaderIfOutsideViewport: e ? void 0 : !0
  });
}
var Wdc = L({
  "diff-tab-view-utils.js"() {
    "use strict";

    E(), mm();
  }
});
function BuC(t) {
  return {
    pendingCount: t?.pendingCount ?? 0,
    failureCount: t?.failureCount ?? 0
  };
}
function UuC({
  mergeableStateUpper: t,
  canMerge: e,
  checksBlockingState: n,
  effectiveReviewDecision: i,
  hasFresherCheckStatus: r
}) {
  return !(!r || e || t !== "BLOCKED" || n !== void 0 || i === "CHANGES_REQUESTED" || i === "REVIEW_REQUIRED");
}
function juC({
  mergeableStateUpper: t,
  pendingCount: e,
  failureCount: n
}) {
  if (n > 0) return "failing";
  if (e > 0) return "pending";
  if (t === "UNSTABLE") return "pending";
}
function YVv({
  reviewDecision: t,
  isDraft: e,
  canMerge: n,
  normalizedMergeableState: i
}) {
  if (!(!t || e)) return t !== "REVIEW_REQUIRED" || !n && i === "blocked" ? t : void 0;
}
function XVv(t) {
  const e = t.slice(0, 2),
    n = t.length - e.length;
  return e.length === 0 ? "" : n === 0 ? e.join(" and ") : `${e.join(", ")}, and ${n} more`;
}
function DOs({
  mergeableStateUpper: t,
  effectiveReviewDecision: e,
  checksBlockingState: n,
  reviewContext: i,
  mergeBlockedByBase: r,
  blockedOnlyByConflictCheck: s
}) {
  if (t === "DIRTY") return {
    label: "Conflicts with base",
    description: "Merge blocked: conflicts with base"
  };
  if (r) return {
    label: "Needs restack",
    description: "Merge blocked: restack onto the base branch first"
  };
  if (e === "CHANGES_REQUESTED") {
    const o = XVv(i?.changesRequestedBy ?? []);
    return {
      label: "Changes requested",
      description: o ? `Merge blocked: changes requested by ${o}` : "Merge blocked: changes requested"
    };
  }
  if (e === "REVIEW_REQUIRED") {
    const o = XVv(i?.requestedFrom ?? []);
    return {
      label: "Review required",
      description: o ? `Merge blocked: review required from ${o}` : "Merge blocked: review required"
    };
  }
  if (n === "failing") return {
    label: "Status checks failing",
    description: "Merge blocked: required status checks are failing"
  };
  if (n === "pending") return {
    label: "Checks still running",
    description: "Merge blocked: required status checks are still running"
  };
  if (s) return {
    label: "Checking for conflicts\u2026",
    description: "Merge blocked: checking for conflicts with base."
  };
  if (t && t !== "CLEAN") switch (t) {
    case "BLOCKED":
      return {
        label: "Blocked by branch rules",
        description: "Merging is blocked by branch protection rules"
      };
    case "BEHIND":
      return {
        label: "Merge status pending",
        description: "Merge status is being determined..."
      };
    case "UNKNOWN":
      return {
        label: "Merge status pending",
        description: "Merge status is being calculated. Refresh if it does not resolve."
      };
    default:
      return {
        label: "Cannot be merged",
        description: "This pull request cannot be merged"
      };
  }
  return {
    label: "Cannot be merged",
    description: "This pull request cannot be merged"
  };
}
function QVv(t) {
  return {
    label: "Merge status unavailable",
    description: t === "degraded" ? "Merge status may be outdated due to GitHub API instability. Refresh or open this pull request on GitHub." : "Merge and auto-merge availability are unknown. Refresh or open this pull request on GitHub."
  };
}
var ZVv = L({
  "pullRequestMergeBlockedCopy.js"() {
    "use strict";

    E();
  }
});
function $uC({
  prUrl: t,
  canMerge: e,
  isMerged: n,
  isClosed: i,
  isDraft: r,
  isAutoMergeEnabled: s,
  viewerCanEnableAutoMerge: o,
  requiresMergeQueue: a,
  isInMergeQueue: l,
  mergeableStateUpper: c,
  effectiveReviewDecision: u,
  checksBlockingState: d,
  reviewContext: h,
  dataQuality: p = "fresh",
  mergeError: f,
  mergeBlockedByBase: g,
  blockedOnlyByConflictCheck: _
}) {
  if (!t || n || i) return {
    primaryAction: "none",
    disabled: !0,
    label: ""
  };
  if (p === "degraded") {
    const w = QVv("degraded");
    return {
      primaryAction: "merge",
      disabled: !0,
      label: w.label,
      mergeBlockedLabel: w.label,
      tooltip: f?.trim() || w.description,
      secondaryAction: "refresh"
    };
  }
  if (r) return {
    primaryAction: "markAsReady",
    disabled: !1,
    label: "Mark as Ready"
  };
  if (l) return {
    primaryAction: "removeFromMergeQueue",
    disabled: !1,
    label: pkl.remove,
    tooltip: pkl.title
  };
  const b = e && !g,
    y = g && c === "UNKNOWN" ? void 0 : c,
    S = f?.trim() || void 0;
  if (s) return {
    primaryAction: "disableAutoMerge",
    disabled: !1,
    label: "Disable Auto-Merge",
    ...(S ? {
      tooltip: S
    } : {})
  };
  if (b) return a ? {
    primaryAction: "mergeWhenReady",
    disabled: !1,
    label: "Merge when ready"
  } : {
    primaryAction: "merge",
    disabled: !1,
    label: "Merge"
  };
  if (y === "DIRTY") return {
    primaryAction: "resolveMergeConflicts",
    disabled: !1,
    label: "Fix Merge Conflicts"
  };
  if (o === !0) {
    const T = u !== void 0 || d !== void 0 || g === !0 || _ === !0 || y !== void 0 && y !== "CLEAN" ? DOs({
      mergeableStateUpper: y,
      effectiveReviewDecision: u,
      checksBlockingState: d,
      reviewContext: h,
      mergeBlockedByBase: g,
      blockedOnlyByConflictCheck: _
    }).description : "Merge requirements have not been met";
    return {
      primaryAction: "enableAutoMerge",
      disabled: !1,
      label: "Enable Auto-Merge",
      tooltip: S ?? T
    };
  }
  if (y === "UNKNOWN" && !_) {
    const w = DOs({
      mergeableStateUpper: y
    });
    return {
      primaryAction: "merge",
      disabled: !0,
      label: w.label,
      mergeBlockedLabel: w.label,
      tooltip: S ?? w.description
    };
  }
  if (o === void 0) {
    const w = QVv("unknown");
    return {
      primaryAction: "merge",
      disabled: !0,
      label: w.label,
      mergeBlockedLabel: w.label,
      tooltip: S ?? w.description,
      secondaryAction: "refresh"
    };
  }
  const k = DOs({
    mergeableStateUpper: y,
    effectiveReviewDecision: u,
    checksBlockingState: d,
    reviewContext: h,
    mergeBlockedByBase: g,
    blockedOnlyByConflictCheck: _
  });
  return {
    primaryAction: "merge",
    disabled: !0,
    label: k.label,
    mergeBlockedLabel: k.label,
    tooltip: S ?? k.description
  };
}
var HuC = L({
  "pullRequestMergePrimaryAction.js"() {
    "use strict";

    E(), fPn(), ZVv();
  }
});
function WuC(t) {
  const e = !t.allowMergeCommit && !t.allowSquashMerge;
  return {
    mergeCommitAllowed: t.allowMergeCommit || e,
    squashMergeAllowed: t.allowSquashMerge || e
  };
}
function JVv(t) {
  return !!t?.create;
}
async function eKv(t) {
  const e = t.pullRequestActions?.create;
  return t.isCloudAgent ? e ? (await e(void 0, t.options), {
    waitsForAgentCompletion: !1
  }) : t.createPrFallbackUrl && t.openerService ? (await t.openerService.open(t.createPrFallbackUrl, {
    openExternal: !0
  }), {
    waitsForAgentCompletion: !1
  }) : {
    waitsForAgentCompletion: await t.submitAgentCreatePr()
  } : e && t.selectedRepositoryPath ? (await e(t.selectedRepositoryPath, t.options), {
    waitsForAgentCompletion: !0
  }) : {
    waitsForAgentCompletion: await t.submitAgentCreatePr()
  };
}
function GuC(t) {
  const e = new Set(t.reviewers?.filter(n => n.state === "APPROVED" || n.state === "CHANGES_REQUESTED").map(n => n.login) ?? []);
  return {
    requestedFrom: t.requestedReviewers?.filter(n => !e.has(n.login)).map(n => n.login),
    changesRequestedBy: t.reviewers?.filter(n => n.state === "CHANGES_REQUESTED").map(n => n.login)
  };
}
function quC(t) {
  try {
    return new URL(t).hostname.toLowerCase().endsWith("github.com");
  } catch {
    return !1;
  }
}
function zuC(t, e) {
  switch (t) {
    case "merge":
      return e.mergeCommitAllowed;
    case "squash":
      return e.squashMergeAllowed;
    default:
      return !1;
  }
}
function tKv(t, e, n) {
  if (lI(t)?.provider === "origin") {
    if (n === !0) return {
      mergeOptions: [],
      mergeMethodPick: "providerDefault"
    };
    const i = r => e === void 0 ? [] : r.filter(s => zuC(s.value, e));
    return {
      mergeOptions: i(sKv),
      mergeMethodPick: "providerDefault",
      stackMergeOptions: i(oKv)
    };
  }
  return quC(t) ? {
    mergeOptions: rKv,
    autoMergeOptions: Gdc
  } : {
    mergeOptions: aKv,
    autoMergeOptions: Gdc
  };
}
function VuC(t) {
  return t.mergeMethodPick === void 0 ? Uh.DIFF_TAB_MERGE_METHOD : Uh.DIFF_TAB_ORIGIN_MERGE_METHOD;
}
function KuC(t, e) {
  const n = t.dropdownOptions;
  if (!(!n || n.length === 0)) {
    if (e !== "auto") {
      const i = n.find(r => r.value === e);
      if (i) return i.value;
    }
    if (t.mergeMethodPick === void 0) return n[0]?.value;
  }
}
function YuC(t, e) {
  return t.type === "enableAutoMerge" || t.mergeMethodPick === "stack" || e === "auto" ? t.label : t.dropdownOptions?.find(n => n.value === e)?.label ?? t.label;
}
function nKv(t) {
  if (t === void 0) return 1;
  switch (t.kind) {
    case "pending":
    case "failed":
      return t;
    case "counted":
      return t.prCount;
  }
}
function XuC(t, e) {
  if (t === void 0) return {
    kind: "single"
  };
  const n = nKv(e);
  return typeof n != "number" ? n : n > 1 ? {
    kind: "stack",
    prCount: n,
    methodOptions: t
  } : {
    kind: "single"
  };
}
function iKv(t, e) {
  const n = t.kind === "pending" ? zdc : lKv;
  return {
    ...n,
    tooltip: e ?? n.tooltip
  };
}
function QuC(t, {
  mergeOptions: e,
  mergeMethodPick: n,
  singlePrLabel: i,
  optionalChecksOutstanding: r
}) {
  const s = r ? "Required checks complete" : void 0;
  if (t.kind === "stack") {
    const o = `Lands ${t.prCount} pull requests as one commit.`;
    return {
      label: `Merge ${t.prCount} PRs`,
      ...(t.methodOptions.length > 0 ? {
        dropdownOptions: t.methodOptions
      } : {}),
      mergeMethodPick: "stack",
      note: s === void 0 ? o : `${o} ${s}.`
    };
  }
  return {
    label: e[0]?.label ?? i,
    ...(e.length > 0 ? {
      dropdownOptions: e
    } : {}),
    ...(n ? {
      mergeMethodPick: n
    } : {}),
    note: s
  };
}
function ZuC(t, e, n) {
  const {
      pullRequestActions: i,
      newPullRequest: r
    } = e,
    s = e.mutationDisabledReason?.trim(),
    o = !!s,
    a = s ? {
      tooltip: s
    } : {};
  if (!t.prUrl) {
    if (r === void 0) return null;
    const b = r.browserCompareUrl?.trim();
    return !!i?.create || !!b ? {
      type: "createPr",
      label: "Create PR",
      disabled: !1,
      ...(JVv(i) ? {
        dropdownOptions: [{
          value: "ready",
          label: "Create PR"
        }, {
          value: "draft",
          label: "Create Draft PR"
        }]
      } : {})
    } : null;
  }
  const l = Fms(t.mergeableState),
    c = l?.toUpperCase(),
    {
      pendingCount: u,
      failureCount: d
    } = BuC(n?.checkStatusOverride);
  let h = t.canMerge === !0;
  const p = juC({
    mergeableStateUpper: c,
    pendingCount: u,
    failureCount: d
  });
  let f = YVv({
    reviewDecision: t.reviewDecision,
    isDraft: t.isDraft,
    canMerge: h,
    normalizedMergeableState: l
  });
  UuC({
    mergeableStateUpper: c,
    canMerge: h,
    checksBlockingState: p,
    effectiveReviewDecision: f,
    hasFresherCheckStatus: n?.checkStatusOverride !== void 0
  }) && (h = !0, f = YVv({
    reviewDecision: t.reviewDecision,
    isDraft: t.isDraft,
    canMerge: !0,
    normalizedMergeableState: l
  }));
  const g = $uC({
    prUrl: t.prUrl,
    canMerge: h,
    isMerged: t.isMerged,
    isClosed: t.isClosed,
    isDraft: t.isDraft,
    isAutoMergeEnabled: t.isAutoMergeEnabled,
    viewerCanEnableAutoMerge: t.viewerCanEnableAutoMerge,
    requiresMergeQueue: t.requiresMergeQueue,
    isInMergeQueue: t.isInMergeQueue,
    mergeableStateUpper: c,
    effectiveReviewDecision: f,
    checksBlockingState: p,
    reviewContext: GuC(t),
    mergeError: t.mergeError,
    mergeBlockedByBase: t.mergeBlockedByBase,
    blockedOnlyByConflictCheck: t.blockedOnlyByConflictCheck,
    dataQuality: t.mergeStatusDegradedByRateLimit ? "degraded" : "fresh"
  });
  if (g.primaryAction === "none") return null;
  const _ = $p0(t.prUrl, t.mergeQueue) ?? {};
  switch (g.primaryAction) {
    case "markAsReady":
      return {
        type: "markAsReady",
        label: g.label,
        disabled: o || !i?.markAsReady,
        ...a
      };
    case "disableAutoMerge":
      {
        const b = s ?? g.tooltip;
        return {
          type: "disableAutoMerge",
          label: g.label,
          disabled: o || !i?.disableAutoMerge,
          ...(b ? {
            tooltip: b
          } : {})
        };
      }
    case "removeFromMergeQueue":
      return {
        type: "removeFromMergeQueue",
        label: g.label,
        disabled: o,
        tooltip: s ?? g.tooltip,
        ...jp0(t.prUrl, t.mergeQueue)
      };
    case "merge":
      {
        const {
          mergeOptions: b,
          mergeMethodPick: y,
          stackMergeOptions: S
        } = tKv(t.prUrl, n?.originRepoMergeMethods, t.requiresMergeQueue);
        if (g.disabled && g.secondaryAction === "refresh") return {
          type: "mergeUnavailable",
          label: g.label,
          disabled: !0,
          tooltip: s ?? g.tooltip
        };
        const k = XuC(S, n?.stackMerge);
        if (k.kind === "pending" || k.kind === "failed") return iKv(k, s);
        const w = !g.disabled && c === "UNSTABLE",
          {
            note: T,
            ...I
          } = QuC(k, {
            mergeOptions: b,
            mergeMethodPick: y,
            singlePrLabel: g.label,
            optionalChecksOutstanding: w
          });
        return {
          type: "merge",
          ...I,
          disabled: o || (g.disabled ? !0 : !i?.merge),
          tooltip: s ?? g.tooltip ?? T,
          ...(w ? {
            optionalChecksOutstanding: !0
          } : {}),
          ..._
        };
      }
    case "mergeWhenReady":
      {
        const b = {
          type: "mergeWhenReady",
          disabled: o || g.disabled || !i?.merge,
          tooltip: s ?? g.tooltip,
          ..._
        };
        if (lI(t.prUrl)?.provider !== "origin") return {
          ...b,
          label: g.label
        };
        const y = nKv(n?.stackMerge);
        return typeof y != "number" ? iKv(y, s) : {
          ...b,
          label: Ip0({
            mergePrCount: y
          }),
          tooltip: b.tooltip ?? xp0({
            mergePrCount: y
          })
        };
      }
    case "enableAutoMerge":
      {
        const {
          autoMergeOptions: b
        } = tKv(t.prUrl, n?.originRepoMergeMethods, t.requiresMergeQueue);
        return {
          type: "enableAutoMerge",
          label: g.label,
          disabled: o || !i?.enableAutoMerge,
          ...(b ? {
            dropdownOptions: b
          } : {}),
          tooltip: s ?? g.tooltip
        };
      }
    case "resolveMergeConflicts":
      return {
        type: "resolveMergeConflicts",
        label: g.label,
        disabled: !1
      };
    default:
      return null;
  }
}
var rKv,
  sKv,
  oKv,
  aKv,
  Gdc,
  qdc,
  zdc,
  lKv,
  ltn = L({
    "github-header-action.js"() {
      "use strict";

      E(), Bms(), ZVv(), HuC(), fkl(), fPn(), zo(), F_(), rKv = [{
        value: "squash",
        label: "Squash & Merge"
      }, {
        value: "merge",
        label: "Merge"
      }, {
        value: "rebase",
        label: "Rebase Merge"
      }], sKv = [{
        value: "merge",
        label: "Merge"
      }, {
        value: "squash",
        label: "Squash & Merge"
      }], oKv = [{
        value: "merge",
        label: "Create a Merge Commit",
        description: "All commits in each PR will be added to the base branch via a merge commit."
      }, {
        value: "squash",
        label: "Squash and Merge",
        description: "The entire stack will be squashed into a single commit in the base branch."
      }], aKv = [{
        value: "merge",
        label: "Merge"
      }, {
        value: "rebase",
        label: "Rebase Merge"
      }], Gdc = [{
        value: "squash",
        label: "Squash"
      }, {
        value: "merge",
        label: "Merge"
      }, {
        value: "rebase",
        label: "Rebase"
      }], qdc = DOs({
        mergeableStateUpper: "UNKNOWN"
      }), zdc = {
        type: "mergeUnavailable",
        label: qdc.label,
        disabled: !0,
        tooltip: qdc.description
      }, lKv = {
        type: "mergeUnavailable",
        label: "Merge status unavailable",
        disabled: !0,
        tooltip: "Couldn't read this pull request's stack. Refresh to try again."
      };
    }
  });
import { useCallback as ZBe, useEffect as NOs, useMemo as LOs, useRef as JuC, useState as k7i, useSyncExternalStore as w7i } from "./react-runtime/react/esm-index-production.js";
function edC(t) {
  return t ? t.getCommittedBranchModel() : gKv;
}
function cKv(t) {
  const e = ZBe(i => {
      if (!t) return () => {};
      const r = t.onDidChangeCommittedBranchModel(() => {
        i();
      });
      return () => r.dispose();
    }, [t]),
    n = ZBe(() => edC(t), [t]);
  return w7i(e, n, n);
}
function tdC(t) {
  return t === "unstaged" || t === "staged";
}
function ndC(t) {
  return t === "unstaged" || t === "staged" || t === "committed";
}
function idC(t) {
  return t.isLoaded ? t : {
    filePaths: oFn.filePaths,
    statsByPath: oFn.statsByPath,
    additions: 0,
    deletions: 0,
    isLoaded: !0
  };
}
function ctn(t) {
  let e = 0,
    n = 0;
  for (const i of t.filePaths) {
    const r = t.allChangesStatsByPath.get(i);
    r && (e += r.additions, n += r.deletions);
  }
  return {
    additions: e,
    deletions: n
  };
}
function uKv(t, e) {
  const n = new Set();
  for (const r of t.filePaths) n.add(r);
  for (const r of e.filePaths) n.add(r);
  const i = [...n];
  return {
    filePaths: i,
    fileCount: i.length,
    additions: 0,
    deletions: 0
  };
}
function Vdc(t) {
  const e = FOs({
      service: t,
      scope: "unstaged"
    }),
    n = FOs({
      service: t,
      scope: "staged"
    }),
    i = LOs(() => uKv(e, n), [e, n]),
    [r, s] = k7i(0),
    [o, a] = k7i(() => ({
      forFilePaths: [],
      forEpoch: 0,
      byPath: BOs
    }));
  return i.filePaths.length === 0 && (o.forFilePaths !== i.filePaths || o.forEpoch !== r) && a({
    forFilePaths: i.filePaths,
    forEpoch: r,
    byPath: BOs
  }), NOs(() => {
    if (!t) return;
    const l = t.onDidRefreshScopeEntries(c => {
      tdC(c) && s(u => u + 1);
    });
    return () => l.dispose();
  }, [t]), NOs(() => {
    if (!t) return;
    const l = i.filePaths,
      c = r;
    if (l.length === 0) return;
    let u = !1;
    return t.getAllChangesAgainstHeadStats({
      filePaths: l
    }).then(d => {
      u || a({
        forFilePaths: l,
        forEpoch: c,
        byPath: d
      });
    }).catch(() => {
      u || a({
        forFilePaths: l,
        forEpoch: c,
        byPath: BOs
      });
    }), () => {
      u = !0;
    };
  }, [t, i.filePaths, r]), LOs(() => {
    if (!t) return;
    const l = ctn({
      filePaths: i.filePaths,
      allChangesStatsByPath: o.byPath
    });
    return {
      ...i,
      additions: l.additions,
      deletions: l.deletions,
      hasSettledTotals: i.filePaths.length === 0 || o.forFilePaths === i.filePaths && o.forEpoch === r
    };
  }, [o, r, t, i]);
}
function dKv({
  service: t,
  enabled: e
}) {
  const [n, i] = k7i(0),
    [r, s] = k7i(0),
    [o, a] = k7i(vKv),
    l = JuC(0);
  return NOs(() => {
    if (!t) return;
    const c = t.onDidRefreshScopeEntries(d => {
        ndC(d) && i(h => h + 1);
      }),
      u = t.onDidChangeWorkspaceRootRepositories(() => {
        l.current += 1, s(d => d + 1), i(d => d + 1);
      });
    return () => {
      c.dispose(), u.dispose();
    };
  }, [t]), NOs(() => {
    if (!t || !e) return;
    let c = !1;
    const u = r,
      d = n,
      h = ++l.current;
    return t.getAllChangesAgainstMergeBaseFilePaths().then(async p => {
      if (c || l.current !== h) return;
      const f = p.length === 0 ? new Map() : await t.getAllChangesAgainstMergeBaseStats({
        filePaths: p
      });
      if (c || l.current !== h) return;
      const g = ctn({
        filePaths: p,
        allChangesStatsByPath: f
      });
      a({
        repoEpoch: u,
        refreshEpoch: d,
        scope: {
          filePaths: p,
          statsByPath: f,
          additions: g.additions,
          deletions: g.deletions,
          isLoaded: !0
        }
      });
    }).catch(() => {
      !c && l.current === h && a(p => ({
        repoEpoch: u,
        refreshEpoch: d,
        scope: idC(p.repoEpoch === u ? p.scope : oFn)
      }));
    }), () => {
      c = !0;
    };
  }, [e, n, r, t]), t && e && o.repoEpoch === r ? o.scope : oFn;
}
function OOs(t, e, n) {
  const i = t.subscribe(e, r => {
    r.type === "scopeSnapshotUpdated" && n();
  });
  return () => i.dispose();
}
function Kdc(t) {
  return t.filePaths.length > 0;
}
function FOs({
  service: t,
  scope: e
}) {
  const n = ZBe(r => t ? OOs(t, e, r) : () => {}, [t, e]),
    i = ZBe(() => t ? t.getSnapshot(e) : fKv, [t, e]);
  return w7i(n, i);
}
function rFn({
  service: t,
  scope: e
}) {
  return FOs({
    service: t,
    scope: e
  });
}
function Ydc({
  service: t,
  scope: e,
  filePath: n,
  subPath: i
}) {
  const r = ZBe(o => {
      if (i) {
        const l = t.onDidInvalidateSubmodule(c => {
          c === i && o();
        });
        return () => l.dispose();
      }
      const a = t.subscribe(e, l => {
        l.type === "scopeSnapshotUpdated" && o(), l.type === "fileContentUpdated" && l.payload.path === n && o(), l.type === "fileGitStatusUpdated" && l.payload.path === n && o();
      });
      return () => a.dispose();
    }, [t, e, n, i]),
    s = ZBe(() => t.getFileEntry({
      scope: e,
      filePath: n,
      subPath: i
    }), [t, e, n, i]);
  return w7i(r, s);
}
function hKv(t) {
  return t ? {
    repositories: t.getWorkspaceRootRepositories(),
    activeRepositoryId: t.getActiveWorkspaceRootRepositoryId(),
    selectedRepositoryId: t.getSelectedWorkspaceRootRepositoryId()
  } : _Kv;
}
function rdC(t) {
  if (!t) return "";
  const n = t.getWorkspaceRootRepositories().map(i => `${i.id}:${i.label}:${i.rootUri.toString()}`).join("|");
  return `${t.getActiveWorkspaceRootRepositoryId() ?? ""}::${t.getSelectedWorkspaceRootRepositoryId() ?? ""}::${n}`;
}
function utn(t) {
  const e = ZBe(s => {
      if (!t) return () => {};
      const o = t.onDidChangeWorkspaceRootRepositories(() => {
        s();
      });
      return () => o.dispose();
    }, [t]),
    n = ZBe(() => rdC(t), [t]);
  w7i(e, n, n);
  const i = hKv(t),
    r = ZBe(s => {
      t && t.setSelectedWorkspaceRootRepositoryId(s);
    }, [t]);
  return LOs(() => ({
    repositories: i.repositories,
    activeRepositoryId: i.activeRepositoryId,
    selectedRepositoryId: i.selectedRepositoryId,
    isMultiRootRepoMode: i.repositories.length > 1,
    selectRepository: r
  }), [r, i.activeRepositoryId, i.repositories, i.selectedRepositoryId]);
}
function Xdc(t, e) {
  const {
    repositories: n,
    activeRepositoryId: i,
    selectedRepositoryId: r
  } = t;
  if (n.length === 0) return;
  const s = r ?? i,
    o = s ? n.find(a => a.id === s) : void 0;
  if (o) return o;
  if (!(e.fallback === "onlyRepository" && n.length !== 1)) return n[0];
}
function C7i(t) {
  return dKt(t.rootUri);
}
function sFn(t) {
  const e = Xdc(t, {
    fallback: "first"
  });
  return e ? C7i(e) : void 0;
}
function pKv(t) {
  const e = utn(t);
  return LOs(() => sFn(e), [e]);
}
function mKv(t) {
  const e = ZBe(i => {
      if (!t) return () => {};
      const r = t.onDidChangeBranchContext(i);
      return () => r.dispose();
    }, [t]),
    n = ZBe(() => t?.getCurrentBranch() ?? "", [t]);
  return w7i(e, n, n);
}
var fKv,
  gKv,
  oFn,
  BOs,
  vKv,
  _Kv,
  eQ = L({
    "glass-diff-hooks.js"() {
      "use strict";

      E(), Bh(), fKv = {
        filePaths: [],
        isLoading: !1,
        error: void 0
      }, gKv = Object.freeze({
        commits: Object.freeze([]),
        selection: {
          kind: "allCommits"
        },
        configuredTargetRefName: "HEAD",
        effectiveTargetRefName: "HEAD",
        mergeBaseRefName: "",
        hasEnumeratedCommits: !1
      }), oFn = Object.freeze({
        filePaths: Object.freeze([]),
        statsByPath: new Map(),
        additions: 0,
        deletions: 0,
        isLoaded: !1
      }), BOs = new Map(), vKv = Object.freeze({
        repoEpoch: 0,
        refreshEpoch: 0,
        scope: oFn
      }), _Kv = {
        repositories: Object.freeze([]),
        activeRepositoryId: void 0,
        selectedRepositoryId: void 0
      };
    }
  });
function bKv(t) {
  const {
    agentReference: e,
    source: n,
    baseBranch: i,
    prUrl: r,
    selectedRepoPath: s,
    currentBranch: o,
    modelConfigService: a,
    diffService: l,
    storageService: c,
    analyticsService: u,
    gitContextService: d,
    userContext: h
  } = t;
  u?.trackEvent("glass.git_action.submitted", {
    action: "fixMergeConflicts",
    source: n
  });
  const p = (o ?? d?.getCachedCurrentBranch({
    cwd: s
  }))?.trim();
  p && s && e.startPullRequestStateBurst(s, p);
  const f = l ? mOs({
      diffService: l,
      storageService: c
    }) : void 0,
    g = _cC({
      baseBranch: i,
      branchContext: f,
      prUrl: r
    }),
    _ = QX(e.composerDataHandle, a);
  return e.submitMessage(Pzv({
    prompt: p7i("fixMergeConflicts"),
    userInstructions: h?.instructions
  }), {
    modelConfig: _,
    simulatedMsgReason: Ou.DIFF_TAB_FIX_MERGE_CONFLICTS,
    diffTabGitAction: g.diffTabGitAction,
    ...(h !== void 0 ? {
      richText: h.richText
    } : {})
  });
}
var yKv = L({
  "trigger-fix-merge-conflicts.js"() {
    "use strict";

    E(), Su(), X2t(), wce();
  }
});
function sdC(t) {
  const {
      agentReference: e,
      diffService: n,
      selectedRepoPath: i
    } = t,
    r = e.header,
    s = r.source === "draft",
    o = oTs(r.environment.value, r.location?.value),
    a = !!e.composerDataHandle.data.glassDiffPreferViewCurrentGitState,
    l = Hdc({
      associatedBranchName: Ccs(r.trackedGitRepos.value, i),
      currentBranch: n?.getCurrentBranch() ?? "",
      preferLiveCheckout: s || o || a
    }),
    c = e.pullRequestState.value,
    u = vtc({
      primaryState: c,
      pullRequestStatesSnapshot: Inv(e.pullRequestStates.value),
      branchName: l,
      repoPath: i
    });
  return Mp.isResolved(u) ? u.value : c?.value;
}
async function SKv(t) {
  const {
      action: e,
      source: n,
      agentReference: i,
      modelConfigService: r,
      diffService: s,
      storageService: o,
      analyticsService: a,
      gitContextService: l,
      logService: c,
      notificationService: u,
      holdCloudGitAction: d,
      userContext: h
    } = t,
    p = s ? sFn(hKv(s)) : void 0;
  if (e === "fixMergeConflicts") {
    let _;
    try {
      const b = sdC({
        agentReference: i,
        diffService: s,
        selectedRepoPath: p
      });
      _ = b?.prUrl, await bKv({
        agentReference: i,
        source: n,
        baseBranch: b?.baseBranch,
        prUrl: _,
        selectedRepoPath: p,
        currentBranch: void 0,
        modelConfigService: r,
        diffService: s,
        storageService: o,
        analyticsService: a,
        gitContextService: l,
        userContext: h
      });
    } catch (b) {
      c?.error("[GitActionSubmit] Failed to submit agent prompt:", b);
      return;
    }
    d(i.header.id, {
      reason: Ou.DIFF_TAB_FIX_MERGE_CONFLICTS,
      prUrl: _
    });
    return;
  }
  const f = e === "createPr" && i.header.source === "cloud" && h === void 0 && i.pullRequestActions?.create !== void 0;
  if (!s && !f) return;
  if (a?.trackEvent("glass.git_action.submitted", {
    action: e,
    source: n
  }), cdc(e)) {
    const _ = l?.getCachedCurrentBranch({
      cwd: p
    })?.trim();
    _ && p && i.startPullRequestStateBurst(p, _);
  }
  const g = async () => {
    if (!s) return !1;
    const _ = e === "multitaskSplitPrs" ? vcC({
        diffService: s,
        storageService: o
      }) : Rzv({
        action: e,
        unstagedFilePaths: s.getSnapshot("unstaged").filePaths,
        stagedFilePaths: s.getSnapshot("staged").filePaths,
        committedFilePaths: s.getSnapshot("committed").filePaths,
        diffService: s,
        storageService: o
      }),
      b = QX(i.composerDataHandle, r);
    try {
      return await i.submitMessage(Pzv({
        prompt: _.prompt,
        userInstructions: h?.instructions
      }), {
        modelConfig: b,
        simulatedMsgReason: _.simulatedMsgReason,
        diffTabGitAction: _.diffTabGitAction,
        ...(h !== void 0 ? {
          richText: h.richText
        } : {})
      }), !0;
    } catch (y) {
      return c?.error("[GitActionSubmit] Failed to submit agent prompt:", y), !1;
    }
  };
  if (e === "createPr" && h === void 0) {
    try {
      await eKv({
        pullRequestActions: i.pullRequestActions,
        isCloudAgent: i.header.source === "cloud",
        createPrFallbackUrl: void 0,
        options: {
          draft: o ? adc(o) : void 0
        },
        selectedRepositoryPath: p,
        submitAgentCreatePr: g
      });
    } catch (_) {
      c?.error("[GitActionSubmit] Failed to create PR:", _), u.notify({
        id: lm.prActionFailed,
        severity: ii.Error,
        message: `Failed to create pull request: ${Gg(_)}`
      });
    }
    return;
  }
  await g();
}
var kKv = L({
  "git-action-submit.js"() {
    "use strict";

    E(), Su(), nT(), vb(), Ug(), X2t(), ldc(), Wdc(), ltn(), tK(), WLn(), eQ(), xc(), dy(), wce(), eee(), yKv();
  }
});
function odC(t, e) {
  const n = ap(e.prUrl),
    i = t.queueItems?.findLast(s => s.simulatedMsgReason === e.reason && (!n || ap(Kls(s.diffTabGitAction)) === n));
  if (i !== void 0) return {
    kind: "queued",
    id: i.id
  };
  const r = t.fullConversationHeadersOnly.findLast(s => s.type === qr.HUMAN);
  return {
    kind: "sent",
    id: r !== void 0 && t.conversationMap[r.bubbleId]?.simulatedMsgReason === e.reason ? r.bubbleId : void 0
  };
}
function adC(t, e, n, i) {
  const r = new Pt(),
    s = () => {
      r.isDisposed || (r.dispose(), i());
    },
    o = ldC(t.agentRepository, e);
  if (o === void 0) return r.add(tBi(t.agentRepository, [e], () => {
    const c = t.agentRepository.getAgentHeader(e)?.status.value;
    (c === "done" || c === "error") && s();
  })), r;
  r.add(o);
  const a = () => n.id === void 0 ? "unknown" : wKv(o.composerDataHandle.data, n.id);
  let l = !1;
  if (r.add(t.cloudAgentRepository.onDidEndCloudAgentTurn(c => {
    if (c !== e) return;
    const u = o.composerDataHandle.data,
      d = a();
    d === "queued" ? l ||= u.queueItems?.[0]?.id === n.id : d === "missing" && u.status === "generating" ? l = !0 : d !== "sent" && s();
  })), r.add(tBi(t.agentRepository, [e], () => {
    const c = t.agentRepository.getAgentHeader(e)?.status.value,
      u = a();
    (c === "error" && (u === "sent" || u === "replied" || u === "unknown") || c === "done" && (u === "replied" || u === "unknown")) && s();
  })), n.kind === "queued") {
    const c = n.id;
    let u = !1;
    const d = () => {
        if (u = !1, r.isDisposed) return;
        const p = o.composerDataHandle.data,
          f = wKv(p, c);
        f === "missing" ? (!l || p.status !== "generating") && s() : f !== "queued" && h.dispose();
      },
      h = Mx(p => (jn(q_(() => {
        const f = o.composerDataHandle.data;
        return [f.queueItems, f.fullConversationHeadersOnly.length, f.status];
      }, () => {
        u || (u = !0, queueMicrotask(d));
      }, {
        defer: !0
      })), r.add(On(p))));
  }
  return r;
}
function ldC(t, e) {
  return t.getAgent(e);
}
function wKv(t, e) {
  if (t.queueItems?.some(r => r.id === e)) return "queued";
  const n = t.fullConversationHeadersOnly,
    i = n.findIndex(r => r.bubbleId === e || r.serverBubbleId === e);
  return i === -1 ? "missing" : n.slice(i + 1).some(r => r.type === qr.AI) ? "replied" : "sent";
}
var cdC = L({
  "cloud-git-action-message.js"() {
    "use strict";

    E(), _i(), ju(), Ve(), Vdl(), nS(), nBi();
  }
});
import { c as Qdc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as udC, useSyncExternalStore as ddC } from "./react-runtime/react/esm-index-production.js";
function Zdc(t, e) {
  const n = Qdc(7),
    i = Qe(HIn),
    r = e?.prUrl;
  let s;
  n[0] !== t || n[1] !== i ? (s = a => {
    const l = i.onDidChangeOngoingGitAction(c => {
      c.composerId === t && a();
    });
    return () => l.dispose();
  }, n[0] = t, n[1] = i, n[2] = s) : s = n[2];
  let o;
  return n[3] !== t || n[4] !== r || n[5] !== i ? (o = () => t === void 0 ? void 0 : i.getOngoingGitAction(t, {
    prUrl: r
  }), n[3] = t, n[4] = r, n[5] = i, n[6] = o) : o = n[6], ddC(s, o);
}
function Jdc() {
  const t = Qdc(4),
    e = Qe(HIn),
    n = Qe(oa),
    i = Qe(BC);
  let r;
  return t[0] !== n || t[1] !== i || t[2] !== e ? (r = (s, o) => {
    const a = n.getAgentHeader(s);
    if (a?.source !== "cloud") return;
    const l = FKt(n, s, u => odC(u.data, o)) ?? {
        kind: "sent",
        id: void 0
      },
      c = a.status.value;
    l.kind !== "queued" && c !== "in_progress" && c !== "needs_attention" || e.setOngoingGitAction(s, o.reason, {
      prUrl: o.prUrl,
      releaseWhen: u => adC({
        agentRepository: n,
        cloudAgentRepository: i
      }, s, l, u)
    });
  }, t[0] = n, t[1] = i, t[2] = e, t[3] = r) : r = t[3], r;
}
function hdC(t) {
  const e = Qdc(7),
    {
      fallbackComposerId: n,
      prUrl: i
    } = t,
    [r, s] = udC(void 0);
  let o;
  e[0] !== i ? (o = {
    prUrl: i
  }, e[0] = i, e[1] = o) : o = e[1];
  const a = Zdc(r ?? n, o),
    l = Jdc();
  let c;
  e[2] !== l ? (c = (h, p) => {
    s(h), p !== void 0 && l(h, p);
  }, e[2] = l, e[3] = c) : c = e[3];
  const u = c;
  let d;
  return e[4] !== a || e[5] !== u ? (d = {
    ongoingGitActionReason: a,
    pinComposerId: u
  }, e[4] = a, e[5] = u, e[6] = d) : d = e[6], d;
}
var UOs = L({
  "use-ongoing-git-action.react.js"() {
    "use strict";

    E(), WIn(), OM(), ul(), vT(), cdC(), Yn();
  }
});
import { c as pdC } from "./react-runtime/react/esm-compiler-runtime-production.js";