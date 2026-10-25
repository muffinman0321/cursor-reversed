async function vp0(t) {
  const e = new Map();
  for (const [s, o] of Object.entries(t.conversationMap)) {
    const a = o.toolFormerData;
    if (a?.tool !== St.GENERATE_IMAGE) continue;
    const l = a.toolCallId?.trim(),
      c = a.result;
    !l || !(c instanceof Itt) || c.result.case !== "success" || c.result.value.imageData?.trim() || e.set(l, s);
  }
  if (e.size === 0) return t.conversationMap;
  const n = new Map(),
    i = t.ctx ?? Yp();
  for (const s of t.conversationState.turns) {
    let o;
    try {
      const a = I7f.deserialize(await t.blobStore.getBlob(i, s));
      if (a.turn.case !== "agentConversationTurn") continue;
      o = a.turn.value.steps;
    } catch {
      continue;
    }
    for (const a of o) try {
      const l = x7f.deserialize(await t.blobStore.getBlob(i, a));
      if (l.message.case !== "toolCall") continue;
      const c = l.message.value;
      if (c.tool.case !== "generateImageToolCall") continue;
      const u = c.toolCallId?.trim();
      if (!u || !e.has(u)) continue;
      const d = c.tool.value.result?.result,
        h = d?.case === "success" ? d.value.imageData?.trim() : void 0;
      if (!h) continue;
      if (n.set(u, h), n.size === e.size) break;
    } catch {
      continue;
    }
    if (n.size === e.size) break;
  }
  if (n.size === 0) return t.conversationMap;
  const r = {
    ...t.conversationMap
  };
  for (const [s, o] of e) {
    const a = n.get(s),
      l = r[o],
      c = l?.toolFormerData;
    if (!a || !l || !c || c.tool !== St.GENERATE_IMAGE) continue;
    const u = c.result;
    !(u instanceof Itt) || u.result.case !== "success" || (r[o] = {
      ...l,
      toolFormerData: {
        ...c,
        result: new Itt({
          result: {
            case: "success",
            value: new G9o({
              filePath: u.result.value.filePath,
              imageData: a
            })
          }
        })
      }
    });
  }
  return r;
}
var I7f,
  x7f,
  _p0 = L({
    "hydrateGeneratedImageData.js"() {
      "use strict";

      E(), TE(), Ef(), Su(), qbt(), Lu(), I7f = new IO(vW), x7f = new IO(gW);
    }
  }),
  A7f,
  bp0 = L({
    "cloudAgentArtifactsStore.js"() {
      "use strict";

      E(), A7f = class {
        constructor(t, e) {
          this.agentId = t, this.artifactCacheService = e;
        }
        async listArtifacts() {
          try {
            return await this.artifactCacheService.listArtifactsCached(this.agentId);
          } catch {
            return [];
          }
        }
        async getArtifactBytes(t) {
          return this.artifactCacheService.fetchArtifactBytes(this.agentId, t);
        }
      };
    }
  }),
  lkl,
  R7f = L({
    "cursorDevTools.js"() {
      "use strict";

      E(), kt(), lkl = Qn("cursorDevToolsService");
    }
  });
function P7f(t) {
  return t.agentSource === "cloud" || t.isSubmittingToCloudMigration;
}
function ckl(t) {
  return t.experimentService.checkFeatureGate("glass_custom_modes", {
    disableExposureLog: t.disableExposureLog
  }) ? !t.requiresCloudCustomModesGate || t.experimentService.checkFeatureGate("cloud_custom_modes", {
    disableExposureLog: t.disableExposureLog
  }) : !1;
}
var Pms = L({
  "customModeFeatureGates.js"() {
    "use strict";

    E();
  }
});
function yp0(t, e) {
  if (t?.parentAgentType !== $ot.LOCAL && t?.parentAgentType !== $ot.CLOUD || t.lineage.case === "subscriptionResource" || t.parentSpawnKind !== void 0 && t.parentSpawnKind !== mVa.TASK) return;
  const n = (t.parentAgentId ?? "").trim(),
    i = (t.parentToolCallId ?? "").trim();
  if (n.length === 0 || i.length === 0) return;
  const r = e?.toolCallIdHistory?.map(s => s.trim()).filter(s => s.length > 0) ?? [];
  return r.length === 0 && e?.toolCallId?.trim() && r.push(e.toolCallId.trim()), r.includes(i) || r.push(i), {
    ...e,
    subagentType: Qse.TASK,
    additionalData: {},
    parentComposerId: n,
    conversationLengthAtSpawn: e?.conversationLengthAtSpawn ?? 0,
    toolCallId: i,
    toolCallIdHistory: r,
    subagentTypeName: t.subagentTypeName?.trim() || e?.subagentTypeName
  };
}
function ukl(t, e) {
  const n = t.data.subagentInfo,
    i = yp0(e, n);
  i !== void 0 && (n !== void 0 && n.subagentType === i.subagentType && n.parentComposerId === i.parentComposerId && n.toolCallId === i.toolCallId && n.subagentTypeName === i.subagentTypeName && n.toolCallIdHistory?.length === i.toolCallIdHistory?.length && i.toolCallIdHistory?.every((r, s) => n.toolCallIdHistory?.[s] === r) || t.setData("subagentInfo", i));
}
function M7f(t, e) {
  if (e === void 0) return;
  const n = t.data.subagentInfo;
  if (n !== void 0 && n.parentComposerId === e.parentBcId && n.sideChatSeedTurnCount === e.seedTurnCount && n.subagentTypeName === tI && (n.conversationLengthAtSpawn ?? 0) === 0) return;
  const i = {
    parentComposerId: e.parentBcId,
    conversationLengthAtSpawn: 0,
    sideChatSeedTurnCount: e.seedTurnCount,
    subagentTypeName: tI
  };
  if (n === void 0) {
    t.setData("subagentInfo", {
      subagentType: Qse.UNSPECIFIED,
      additionalData: {},
      ...i
    });
    return;
  }
  t.setData("subagentInfo", {
    ...n,
    ...i
  });
}
var D7f = L({
    "cloudSubagentInfo.js"() {
      "use strict";

      E(), _a(), Hu(), ju();
    }
  }),
  X2i,
  N7f,
  Sp0 = L({
    "cloudSubagentLeases.js"() {
      "use strict";

      E(), Xn(), Ve(), X2i = ["header", "conversation"], N7f = class extends at {
        constructor(t) {
          super(), this._onReleased = t, this._leases = {
            header: new Map(),
            conversation: new Map()
          }, this._releaseGrace = {
            header: this._register(new ua()),
            conversation: this._register(new ua())
          };
        }
        retain(t, e) {
          this._releaseGrace[e].deleteAndDispose(t);
          const n = {
              dispose: () => this._release(t, e, n)
            },
            i = this._leases[e];
          let r = i.get(t);
          return r === void 0 && (r = new Set(), i.set(t, r)), r.add(n), n;
        }
        has(t, e) {
          return this._leases[e].has(t);
        }
        hasAny(t) {
          return X2i.some(e => this.has(t, e));
        }
        isReleasing(t) {
          return X2i.some(e => this._releaseGrace[e].has(t));
        }
        idsWith(t) {
          return [...this._leases[t].keys()];
        }
        forget(t) {
          for (const e of X2i) this._leases[e].delete(t), this._releaseGrace[e].deleteAndDispose(t);
        }
        clear() {
          for (const t of X2i) this._leases[t].clear(), this._releaseGrace[t].clearAndDisposeAll();
        }
        dispose() {
          this.clear(), super.dispose();
        }
        _release(t, e, n) {
          const i = this._leases[e].get(t);
          if (i?.delete(n) !== !0 || i.size > 0 || (this._leases[e].delete(t), this._store.isDisposed)) return;
          const r = this._releaseGrace[e];
          r.set(t, $l(() => {
            r.deleteAndDispose(t), this._onReleased(t);
          }, 0));
        }
      };
    }
  });
function dkl(t) {
  const e = [],
    n = new Set();
  for (const i of t ?? []) {
    const r = i.repoUrl ? cg(i.repoUrl) : "";
    !r || n.has(r) || (n.add(r), e.push(r));
  }
  return e;
}
function MYt(t) {
  return dkl(t).length > 1;
}
function kp0(t) {
  const e = new Set();
  for (const n of Q2i(t)) {
    const i = n.repoUrl ? cg(n.repoUrl) : "";
    if (e.add(`${i}\0${n.repoPath}\0${n.branchName}`), e.size > 1) return !0;
  }
  return !1;
}
function Q2i(t) {
  return (t ?? []).flatMap(e => {
    const n = n1(e.branchName);
    return n ? [{
      ...e,
      branchName: n
    }] : [];
  });
}
function Mms(t) {
  return MYt(t.branchesByRepo) ? Q2i(t.branchesByRepo)[0]?.branchName : n1(t.branchName);
}
function wp0(t, e) {
  const {
      primaryRepoPath: n
    } = e,
    i = n1(e.primaryBranchName);
  if (i) for (const r of t) {
    if (n !== void 0 && r.repoPath !== n || n1(r.branchName) !== i) continue;
    const s = r.pullRequestState.value;
    if (!Mp.isResolved(s)) continue;
    const o = s.value?.prUrl?.trim(),
      a = s.value?.isMerged === !0 || s.value?.isClosed === !0;
    if (o && !a) return {
      branchName: i,
      prUrl: o
    };
  }
}
function Cp0(t, e) {
  const n = n1(e);
  if (!(n === void 0 || t.sourceBranchPr === void 0)) return n1(t.sourceBranchPr.branchName) === n ? n : void 0;
}
function L7f(t) {
  if (MYt(t.branchesByRepo)) return {
    branchesByRepo: t.branchesByRepo
  };
  const e = n1(t.branchName) ?? n1(t.branchesByRepo[0]?.branchName),
    n = t.branchesByRepo.find(o => n1(o.branchName) === e) ?? t.branchesByRepo[0],
    i = $de(n?.commitSha) ?? $de(t.commitSha),
    r = e !== void 0 && n1(n?.branchName) === e,
    s = r ? n1(n?.defaultBranch) : void 0;
  return {
    ...(e ? {
      branchName: e
    } : {}),
    ...(i ? {
      commitSha: i
    } : {}),
    ...(kp0(t.branchesByRepo) ? {
      branchesByRepo: t.branchesByRepo
    } : {}),
    ...(s ? {
      defaultBranch: s
    } : {}),
    ...(r && n?.prMerged === !0 ? {
      prMerged: !0
    } : {})
  };
}
var Dms = L({
    "agentMigrationHandle.js"() {
      "use strict";

      E(), S_(), Ug(), $Et(), FO();
    }
  }),
  O7f,
  Tp0 = L({
    "merge-popover-copy.ts"() {
      "use strict";

      E(), O7f = {
        notReady: "Not ready to merge",
        checkingMergeability: "Checking mergeability...",
        merging: "Merging",
        addMergeLabel: "Add merge label",
        addToMergeQueue: "Add to merge queue",
        mergePullRequest: "Merge pull request",
        willMergeWhenReady: "Will merge when ready",
        reviewChanges: "Review changes",
        finishReview: "Finish review",
        approveWithComment: "Approve with comment",
        requestChanges: "Request changes",
        leaveComment: "Leave comment",
        submitReview: "Submit review",
        revertPullRequest: "Revert pull request",
        readyForReview: "Ready for review",
        enableAutoMerge: "Enable auto-merge",
        disableAutoMerge: "Disable auto-merge",
        closePullRequest: "Close pull request",
        reopenPr: "Reopen PR",
        convertToDraft: "Convert to draft",
        deleteBranch: "Delete branch",
        updateWithMergeCommit: "Update with merge commit",
        updateWithRebase: "Update with rebase",
        adminMerge: "Admin merge"
      };
    }
  });
function Ep0({
  mergePrCount: t
}) {
  return t > 1 ? `Merge ${t} PRs` : O7f.mergePullRequest;
}
function Ip0({
  mergePrCount: t
}) {
  return Ep0({
    mergePrCount: t
  });
}
function xp0({
  mergePrCount: t
}) {
  return t > 1 ? `${t} PRs will be added to the merge queue.` : "PR will be added to the merge queue.";
}
var F7f,
  Ap0 = L({
    "merge-button.ts"() {
      "use strict";

      E(), Tp0(), F7f = {
        calculating: "Calculating",
        merged: "Merged",
        mergeFailed: "Merge failed",
        forceMergeAdmin: "Force-merge (admin)",
        useAdminRightsToMerge: "Use admin rights to merge",
        pullRequestUpdated: "The pull request was updated. Reload to see the latest changes.",
        mergeDirectly: "Merge directly, skipping the merge queue",
        inMergeQueue: "Queued",
        enqueuing: "Queuing...",
        enqueued: "Queued",
        enqueueFailed: "Couldn't add to queue",
        markAsReady: "Mark as ready"
      };
    }
  });
function Rp0({
  reason: t,
  blockingPrNumber: e,
  hasWordedCause: n = !1
}) {
  if (t === void 0 || t === "cancelled" || n) return null;
  const i = W7f[t];
  return e !== void 0 && i !== void 0 ? `because #${e} ${i}` : H7f[t];
}
function B7f(t) {
  return t === null ? {
    meta: "Waiting for its turn",
    short: "Waiting for its turn in the queue"
  } : t === 0 ? {
    meta: "Up next",
    short: "Up next to merge"
  } : t === 1 ? {
    meta: "1 PR ahead",
    short: "1 pull request ahead in the queue"
  } : {
    meta: `${t} PRs ahead`,
    short: `${t} pull requests ahead in the queue`
  };
}
function hkl(t) {
  return t === 1 ? "PR" : "PRs";
}
function U7f({
  members: t,
  prNumber: e
}) {
  if (t === void 0 || t.length < 2) return null;
  const n = t.indexOf(e);
  if (n === -1) return `${t.length} other ${hkl(t.length)}`;
  const i = n,
    r = t.length - 1 - n;
  return i > 0 && r > 0 ? `${i} downstack and ${r} upstack PRs` : i > 0 ? `${i} downstack ${hkl(i)}` : `${r} upstack ${hkl(r)}`;
}
function Pp0({
  members: t,
  prNumber: e
}) {
  return t === void 0 || t.length < 2 ? null : `Root to top: ${t.map(i => i === e ? `#${i} (this PR)` : `#${i}`).join(", ")}`;
}
function Mp0({
  ahead: t,
  members: e,
  prNumber: n
}) {
  const i = B7f(t),
    r = U7f({
      members: e,
      prNumber: n
    });
  return r === null ? i : {
    meta: `${i.meta} \xB7 with ${r}`,
    short: `${i.short}, with ${r}`
  };
}
function j7f({
  members: t,
  prNumber: e,
  reason: n,
  blockingPrNumber: i
}) {
  const r = U7f({
      members: t,
      prNumber: e
    }),
    s = r === null ? "Removed from queue" : `Removed from queue with ${r}`,
    o = Rp0({
      reason: n,
      blockingPrNumber: i === e ? void 0 : i
    });
  return o === null ? s : `${s} ${o}`;
}
var $7f,
  H7f,
  W7f,
  Dp0 = L({
    "merge-queue-copy.ts"() {
      "use strict";

      E(), $7f = ["checks_failed", "checks_incomplete", "checks_cancelled", "merge_conflict", "updated_while_queued", "closed", "requirements_not_met", "queue_disabled", "needs_restack", "cancelled"], H7f = {
        checks_failed: "due to failed checks",
        checks_incomplete: "due to timed out checks",
        checks_cancelled: "because its checks were cancelled",
        merge_conflict: "due to merge conflicts",
        updated_while_queued: "because new commits were pushed",
        closed: "because the PR was closed",
        requirements_not_met: "due to branch protection requirements",
        queue_disabled: "because the merge queue was turned off",
        needs_restack: "because it must be restacked",
        cancelled: null
      }, W7f = {
        updated_while_queued: "changed while queued",
        closed: "was closed",
        requirements_not_met: "no longer met its merge requirements"
      };
    }
  }),
  pkl,
  Np0 = L({
    "merge-queue-box-copy.ts"() {
      "use strict";

      E(), pkl = {
        title: "Queued to merge",
        checks: {
          waiting: "Waiting for merge queue to run checks",
          running: "Checks are running",
          passed: "All checks have passed"
        },
        checksFailed: "Some checks were not successful",
        remove: "Remove from Queue",
        viewQueue: "View Queue"
      };
    }
  });
function Lp0({
  prNumbers: t,
  fromPullRequest: e
}) {
  const n = t.map(r => `#${r}`).join(", "),
    i = t.length === 0 || e && t.length === 1 ? "this pull request" : n;
  return {
    triggerLabel: `Remove ${n} from merge queue`,
    title: "Remove from queue?",
    description: `Removing ${i} from the merge queue could impact other pull requests in the queue.`,
    confirmLabel: "Remove",
    cancelLabel: "Cancel"
  };
}
var Op0 = L({
    "merge-queue-remove-confirm-copy.ts"() {
      "use strict";

      E();
    }
  }),
  mPn,
  Fp0 = L({
    "merge-queue-toast-copy.ts"() {
      "use strict";

      E(), mPn = {
        queued: "Queued",
        addFailed: "Couldn't add to queue",
        removed: "Removed from queue",
        removeFailed: "Couldn't remove from queue",
        tryAgain: "Something went wrong. Try again.",
        updatedTryAgain: "The pull request was updated. Try again."
      };
    }
  }),
  fPn = L({
    "index.ts"() {
      E(), Ap0(), Dp0(), Np0(), Op0(), Fp0();
    }
  });
function Bp0(t) {
  return z7f.some(e => e === t);
}
function Up0(t) {
  return $7f.find(e => e === t);
}
function Nms(t) {
  if (t === void 0) return;
  const e = Up0(t.reason);
  return {
    state: Bp0(t.state) ? t.state : "not_queued",
    ...(t.position === void 0 ? {} : {
      position: t.position
    }),
    ...(e === void 0 ? {} : {
      reason: e
    }),
    ...(t.blockingPrNumber === void 0 ? {} : {
      blockingPrNumber: t.blockingPrNumber
    }),
    stackPrNumbers: t.stackPrNumbers
  };
}
function mkl(t, e) {
  const n = lI(t);
  return n === void 0 || e === void 0 || e.stackPrNumbers.length === 0 ? [t] : e.stackPrNumbers.map(i => String(i) === n.prNumber ? t : n.provider === "origin" ? XXa({
    identityHost: new URL(n.canonicalUrl).hostname,
    owner: n.owner,
    repo: n.repo,
    prNumber: i
  }) : `https://github.com/${n.owner.toLowerCase()}/${n.repo.toLowerCase()}/pull/${i}`);
}
function G7f(t, e) {
  const n = Number(lI(t)?.prNumber);
  return Number.isInteger(n) ? {
    members: e.stackPrNumbers,
    prNumber: n
  } : {
    members: void 0,
    prNumber: n
  };
}
function q7f({
  queueStatus: t,
  withStack: e
}, n) {
  const i = Pp0(n);
  return i === null ? {
    queueStatus: t
  } : {
    queueStatus: t,
    queueStatusTooltip: e,
    queueStatusDetail: i
  };
}
function jp0(t, e) {
  if (e?.position === void 0 || e.state !== "queued" && e.state !== "testing") return;
  const n = G7f(t, e),
    i = e.position - 1;
  return q7f({
    queueStatus: B7f(i).meta,
    withStack: Mp0({
      ahead: i,
      ...n
    }).meta
  }, n);
}
function $p0(t, e) {
  if (e?.state !== "removed" || e.reason === "cancelled") return;
  const n = G7f(t, e),
    i = {
      reason: e.reason,
      blockingPrNumber: e.blockingPrNumber
    };
  return q7f({
    queueStatus: j7f({
      members: void 0,
      prNumber: n.prNumber,
      ...i
    }),
    withStack: j7f({
      ...n,
      ...i
    })
  }, n);
}
var z7f,
  fkl = L({
    "pullRequestMergeQueueStatus.js"() {
      "use strict";

      E(), fPn(), zo(), z7f = ["not_queued", "queued", "testing", "merging", "merged", "removed"];
    }
  });
function sme(t) {
  if (t) switch (t.kind) {
    case "none":
    case "loading":
      return;
    case "known":
    case "stale":
      return t.status;
    default:
      {
        const e = t;
        return;
      }
  }
}
function gkl(t) {
  return typeof t == "string" && Object.prototype.hasOwnProperty.call(Oms, t);
}
function Hp0(t, e) {
  return Oms[t] >= Oms[e];
}
function Z2i(t) {
  return t === "merged" || t === "closed";
}
function Wp0(t) {
  return t === "merged";
}
function Lms(t) {
  return t?.kind === "known" && t.source === "scm" && Wp0(t.status);
}
function Gp0(t) {
  return t?.kind === "known" && t.source === "optimistic" ? !1 : Z2i(sme(t));
}
function lVe(t) {
  if (t.isMerged || t.state === "merged") return "merged";
  if (t.isClosed || t.state === "closed") return "closed";
  if (t.isDraft) return "draft";
  if (t.state === "open") return "open";
}
function qp0(t, e, n) {
  if (!((t?.kind === "known" && t.source === "scm" && t.status === "merged" || t?.kind === "stale" && t.status === "merged") && sme(e) !== "merged")) {
    if (e.kind === "stale" && e.reason === "cache") {
      if (t !== void 0) return;
    } else if (t?.kind === "known" && t.source === "optimistic" && !(e.kind === "known" && e.source === "optimistic")) {
      const r = n - t.fetchedAt < V7f,
        s = e.kind === "known" || e.kind === "stale" ? e.status : void 0,
        o = s !== void 0 && Hp0(s, t.status);
      if (r && !o) return;
    }
    if (!(t !== void 0 && Jh(t, e))) return e;
  }
}
var vkl,
  _kl,
  Oms,
  V7f,
  i7 = L({
    "prLifecycle.js"() {
      "use strict";

      E(), sp(), vkl = {
        kind: "none"
      }, _kl = {
        kind: "loading"
      }, Oms = {
        draft: 0,
        open: 1,
        closed: 2,
        merged: 3
      }, V7f = 6e4;
    }
  });
function K7f(t) {
  const e = Math.min(t.length, X7f);
  for (let n = 0; n < e; n++) if (t.charCodeAt(n) === 0) return !0;
  return !1;
}
function Y7f(t, e, n, i, r) {
  if (t) {
    let u = 0,
      d = 0;
    for (const h of t.lines) h.type === "added" ? u++ : h.type === "removed" && d++;
    return {
      additions: u,
      deletions: d
    };
  }
  if (e) return zp0(e);
  const s = K7f(n) || K7f(i),
    o = n.length > bkl || i.length > bkl;
  if (s || o) return r?.({
    reason: s ? "binary" : "too_large",
    originalLength: n.length,
    modifiedLength: i.length
  }), {
    additions: 0,
    deletions: 0
  };
  const a = p2e(n.replace(/\r\n?/g, `
`), i.replace(/\r\n?/g, `
`));
  let l = 0,
    c = 0;
  for (const u of a.lines) u.type === "added" ? l++ : u.type === "removed" && c++;
  return {
    additions: l,
    deletions: c
  };
}
function zp0(t) {
  let e = 0,
    n = 0;
  const i = t.split(`
`);
  for (const r of i) r.startsWith("+") && !r.startsWith("+++") ? e++ : r.startsWith("-") && !r.startsWith("---") && n++;
  return {
    additions: e,
    deletions: n
  };
}
var bkl,
  X7f,
  Q7f = L({
    "agentEnvironmentTypes.js"() {
      "use strict";

      E(), Rt(), bkl = 15e5, X7f = 8192;
    }
  });
function Fms(t) {
  if (!t) return;
  const e = t.trim().toLowerCase();
  if (e.length === 0) return;
  const n = J7f[e];
  return n || (e8f.has(e) ? e : "blocked");
}
function Z7f(t) {
  const e = Fms(t);
  return e !== void 0 && t8f.has(e);
}
function Vp0(t) {
  if (!t || t.isMerged === void 0 && t.isClosed === void 0 && t.isDraft === void 0 && t.mergeableState === void 0) return ykl;
  const e = t.isMerged || t.isClosed ? [] : t.mergeabilityBlockers ?? [],
    n = e.filter(s => s.kind === n8f),
    i = n.length > 0,
    r = e.length > 0 && e.every(s => s.kind === i8f);
  return {
    canMerge: !t.isMerged && !t.isClosed && !t.isDraft && !i && Z7f(t.mergeableState),
    mergeError: n.map(s => s.message.trim()).find(s => s.length > 0),
    mergeBlockedByBase: i || void 0,
    blockedOnlyByConflictCheck: r || void 0
  };
}
var J7f,
  e8f,
  t8f,
  n8f,
  i8f,
  ykl,
  Bms = L({
    "pullRequestMergeability.js"() {
      "use strict";

      E(), J7f = {
        cannot_be_merged: "dirty",
        unchecked: "unknown",
        checking: "unknown",
        can_be_merged: "clean"
      }, e8f = new Set(["behind", "blocked", "clean", "dirty", "draft", "has_hooks", "unknown", "unstable"]), t8f = new Set(["clean", "behind", "has_hooks", "unstable"]), n8f = "needs_restack", i8f = "conflict_check_pending", ykl = {
        canMerge: void 0,
        mergeError: void 0,
        mergeBlockedByBase: void 0,
        blockedOnlyByConflictCheck: void 0
      };
    }
  });
function r8f(t) {
  if (!t) return;
  const e = Date.parse(t);
  return Number.isFinite(e) ? e : void 0;
}
function Kp0(t) {
  if (!t) return;
  const e = r8f(t.updatedAt);
  if (e !== void 0) return e;
  let n;
  for (const i of [t.mergedAt, t.closedAt, t.createdAt]) {
    const r = r8f(i);
    r !== void 0 && (n === void 0 || r > n) && (n = r);
  }
  return n;
}
function s8f(t) {
  if (!t) return [];
  const e = kkl.get(t);
  if (e) return e;
  const n = t.files.map(i => {
    const r = rEn.build({
        patch: i.patch
      }),
      s = i.patch !== void 0,
      a = !!(r && (i.originalContents !== void 0 && s && i.originalContents === i.patch || i.modifiedContents !== void 0 && s && i.modifiedContents === i.patch || i.originalContents === void 0 && i.modifiedContents === void 0)) ? r : void 0,
      l = a ? i.status === "added" ? "" : a.contents.original : i.originalContents ?? "",
      c = a ? i.status === "deleted" ? "" : a.contents.modified : i.modifiedContents ?? "",
      u = a?.diff,
      d = Y7f(u, i.patch, l, c);
    return {
      path: i.filename,
      renamedFromPath: i.status === "renamed" ? i.previousFilename : void 0,
      originalContent: l,
      modifiedContent: c,
      precomputedDiff: u,
      additions: d.additions,
      deletions: d.deletions,
      fullPath: i.filename,
      baseRef: t?.baseSha ?? "",
      status: i.status,
      isGenerated: i.isGenerated ?? !1
    };
  });
  return kkl.set(t, n), n;
}
function Skl(t, e) {
  if (Object.is(t, e)) return !0;
  if (!t || !e || !t.baseSha || !t.headSha || !e.baseSha || !e.headSha || t.baseSha !== e.baseSha || t.headSha !== e.headSha || t.files.length !== e.files.length) return !1;
  for (let n = 0; n < t.files.length; n++) {
    const i = t.files[n],
      r = e.files[n];
    if (i.filename !== r.filename || i.status !== r.status || i.previousFilename !== r.previousFilename || i.patch?.length !== r.patch?.length || i.originalContents?.length !== r.originalContents?.length || i.modifiedContents?.length !== r.modifiedContents?.length || i.isGenerated !== r.isGenerated) return !1;
  }
  return !0;
}
function Yp0(t, e) {
  return {
    prUrl: e || t.prUrl,
    repoUrl: t.repoUrl,
    branchName: t.branchName,
    baseBranch: t.baseBranch,
    diffs: []
  };
}
function Xp0(t, e) {
  return {
    ...t,
    diffs: s8f(e),
    baseSha: e?.baseSha?.trim() || t.baseSha,
    headSha: e?.headSha?.trim() || t.headSha
  };
}
function J2i(t, e) {
  const n = sme(e);
  if (n === void 0) return t;
  const i = n === "merged",
    r = n === "merged" || n === "closed",
    s = n === "draft",
    o = i ? "merged" : r ? "closed" : "open";
  return t.isMerged === i && t.isClosed === r && t.isDraft === s && t.state === o ? t : {
    ...t,
    isMerged: i,
    isClosed: r,
    isDraft: s,
    state: o,
    ...(r ? {
      canMerge: !1,
      mergeError: void 0,
      mergeBlockedByBase: void 0,
      blockedOnlyByConflictCheck: void 0
    } : {})
  };
}
function Ums(t, e, n) {
  if (!t) return;
  const i = s8f(n),
    r = e?.state === "closed" || e?.state === "merged" ? !0 : e?.state === "open" ? !1 : void 0,
    s = e ? Vp0({
      isMerged: e.isMerged,
      isClosed: r,
      isDraft: e.isDraft,
      mergeableState: e.mergeStateStatus,
      mergeabilityBlockers: e.mergeabilityBlockers
    }) : ykl;
  return {
    prUrl: t,
    branchName: e?.headRefName ?? "",
    baseBranch: e?.baseRefName ?? "",
    baseSha: n?.baseSha?.trim() || void 0,
    headSha: n?.headSha?.trim() || void 0,
    diffs: i,
    isMerged: e?.isMerged,
    isClosed: r,
    prId: e?.id,
    stackParentId: e?.stackParentId,
    stackId: e?.stackId,
    stackPosition: e?.stackPosition,
    stackSource: e?.stackSource,
    mergeableState: e?.mergeStateStatus,
    state: e?.state === "unknown" ? void 0 : e?.state,
    isDraft: e?.isDraft,
    ciStatus: e?.ciStatus,
    title: e?.title,
    body: e?.body,
    reviewDecision: e?.reviewDecision,
    isAutoMergeEnabled: e?.isAutoMergeEnabled,
    viewerCanEnableAutoMerge: e?.isDraft ? void 0 : e?.viewerCanEnableAutoMerge,
    requiresMergeQueue: e?.requiresMergeQueue,
    isInMergeQueue: e?.isInMergeQueue,
    mergeQueue: e?.mergeQueue,
    mergeStatusDegradedByRateLimit: e?.mergeStatusDegradedByRateLimit,
    commitCount: e?.commitCount,
    reviewCount: e?.reviewCount,
    reviewers: e?.reviewers,
    requestedReviewers: e?.requestedReviewers,
    authorLogin: e?.authorLogin,
    authorAvatarUrl: e?.authorAvatarUrl,
    createdAt: e?.createdAt,
    recencyAtMs: Kp0(e),
    canMerge: s.canMerge,
    mergeError: s.mergeError,
    mergeBlockedByBase: s.mergeBlockedByBase,
    blockedOnlyByConflictCheck: s.blockedOnlyByConflictCheck
  };
}
var kkl,
  xlt = L({
    "pullRequestStateConversion.js"() {
      "use strict";

      E(), i7(), Q7f(), Rt(), Bms(), kkl = new WeakMap();
    }
  });
function Qp0(t, e) {
  return `${t}:${e}`;
}
var o8f,
  Zp0 = L({
    "cloud-agent-lifecycle.ts"() {
      E(), o8f = "cloud_agent.attempt.lifecycle";
    }
  });
function Jp0(t) {
  if (t.numCompletedTurns !== void 0) return t.numCompletedTurns + 1;
}
function em0(t) {
  return t.terminalReason !== void 0 ? `${t.cloudAttemptId}:${t.stage}:${t.terminalReason}` : `${t.cloudAttemptId}:${t.stage}`;
}
function jms(t) {
  switch (t) {
    case "user_abort":
      return "user_cancelled";
    default:
      return;
  }
}
function gPn(t, e) {
  return e !== void 0 ? e : t instanceof Error && t.name.length > 0 ? t.name : "non_error_throw";
}
function a8f(t) {
  switch (t) {
    case "client_cancel":
    case "backend_cancel":
    case "unavailable":
    case "timeout":
    case "aborted":
    case "rpc_unknown":
    case "unknown":
      return !0;
    default:
      return !1;
  }
}
function tm0(t) {
  const e = Qp0(t.bcId, t.turnNumber),
    n = new Date(t.stageTimestampMs ?? Date.now()).toISOString(),
    i = em0({
      cloudAttemptId: e,
      stage: t.stage,
      terminalReason: t.terminalReason
    });
  return {
    cloudAttemptId: e,
    cloudAttemptEventId: i,
    stage: t.stage,
    attemptType: t.attemptType,
    source: "GLASS",
    entrypoint: t.entrypoint ?? u8f,
    ...(t.creationKind !== void 0 ? {
      creationKind: t.creationKind
    } : {}),
    ...(t.newRepositoryFlowId !== void 0 ? {
      newRepositoryFlowId: t.newRepositoryFlowId
    } : {}),
    lifecycleStageTimestamp: n,
    bcId: t.bcId,
    ...(t.outcome !== void 0 ? {
      outcome: t.outcome
    } : {}),
    ...(t.terminalReason !== void 0 ? {
      terminalReason: t.terminalReason
    } : {}),
    ...(t.errorType !== void 0 ? {
      errorType: t.errorType
    } : {}),
    ...(t.errorCode !== void 0 ? {
      errorCode: t.errorCode
    } : {}),
    ...(t.submittedAtMs !== void 0 && t.stage === "terminal" ? {
      durationMs: Date.now() - t.submittedAtMs
    } : {})
  };
}
function l8f(t, e) {
  if (t?.trackRawEvent === void 0) return;
  const n = tm0(e);
  t.trackRawEvent(o8f, n, {
    messageId: n.cloudAttemptEventId
  });
}
function c8f(t, e) {
  const n = e.turnNumber;
  if (n === void 0) return $ms;
  const i = Date.now();
  let r = !1;
  const s = () => {
    l8f(t, {
      bcId: e.bcId,
      turnNumber: n,
      stage: "submitted",
      attemptType: e.attemptType,
      entrypoint: e.entrypoint,
      creationKind: e.creationKind,
      newRepositoryFlowId: e.newRepositoryFlowId,
      stageTimestampMs: i
    });
  };
  return {
    close: (o, a, l) => {
      r || (r = !0, s(), l8f(t, {
        bcId: e.bcId,
        turnNumber: n,
        stage: "terminal",
        attemptType: e.attemptType,
        entrypoint: e.entrypoint,
        creationKind: e.creationKind,
        newRepositoryFlowId: e.newRepositoryFlowId,
        outcome: "failure",
        terminalReason: o,
        submittedAtMs: i,
        errorType: a,
        errorCode: l
      }));
    },
    disarm: () => {
      r || (r = !0, s());
    }
  };
}
var u8f,
  $ms,
  nm0 = L({
    "cloudAgentAttemptLifecycleAnalytics.js"() {
      "use strict";

      E(), Zp0(), u8f = "editor", $ms = {
        close: () => {},
        disarm: () => {}
      };
    }
  });
function im0(t) {
  const e = ko[t];
  return typeof e == "string" && e.length > 0 ? e.toLowerCase() : "unknown";
}
function rm0(t) {
  const e = t?.details?.title ?? "",
    n = t?.details?.detail ?? "";
  return `${e} ${n}`;
}
function d8f(t) {
  const e = t.errorDetail ?? (t.error instanceof Ts ? t.error.findDetails(Mb).at(0) : void 0);
  if (e !== void 0 && p8f.has(e.error)) return e.details?.additionalInfo?.limitType === "role_not_allowed" ? {
    terminalReason: "role_not_allowed",
    errorType: "role_not_allowed"
  } : {
    terminalReason: "limit_blocked",
    errorType: "usage_limit_blocked"
  };
  const n = sm0(e);
  if (n !== void 0) return n;
  const i = om0(e);
  if (i !== void 0) return i;
  if (t.error instanceof Ts) switch (t.error.code) {
    case tr.Unauthenticated:
    case tr.PermissionDenied:
      return {
        terminalReason: "auth_required",
        errorType: "unauthorized"
      };
    default:
      break;
  }
}
function sm0(t) {
  if (t === void 0 || t.error !== ko.UNAUTHORIZED && t.error !== ko.PRO_USER_ONLY) return;
  const e = t.details?.detail ?? "";
  return e.includes("Please contact your team admin") ? {
    terminalReason: "role_not_allowed",
    errorType: "team_admin_restriction"
  } : e.includes("read-only access to this background composer") ? {
    terminalReason: "role_not_allowed",
    errorType: "read_only_composer"
  } : {
    terminalReason: "auth_required",
    errorType: "unauthorized"
  };
}
function om0(t) {
  if (t === void 0) return;
  const e = t.error;
  if (h8f.has(e)) return {
    terminalReason: "auth_required",
    errorType: im0(e)
  };
  if (e === ko.NOT_HIGH_ENOUGH_PERMISSIONS) return {
    terminalReason: "role_not_allowed",
    errorType: "protected_scope"
  };
  if (e === ko.MODEL_BLOCKED) return {
    terminalReason: "model_blocked",
    errorType: "model_blocked_by_admin"
  };
  if (e === ko.UNSUPPORTED_REGION) return {
    terminalReason: "model_blocked",
    errorType: "unsupported_region"
  };
  if (e === ko.CUSTOM_MESSAGE || e === ko.BAD_REQUEST) {
    const n = rm0(t);
    if (t.details?.additionalInfo?.scmFailureReason === "repo_empty" || /repository is empty/i.test(n)) return {
      terminalReason: "repo_not_ready",
      errorType: "empty_repository"
    };
    if (e === ko.CUSTOM_MESSAGE && m8f.some(r => n.includes(r))) return {
      terminalReason: "model_blocked",
      errorType: "unsupported_region"
    };
    if (e === ko.BAD_REQUEST && n.includes("Private workers are not enabled")) return {
      terminalReason: "private_worker_error",
      errorType: "private_workers_disabled"
    };
  }
}
var h8f,
  p8f,
  m8f,
  am0 = L({
    "cloudAgentRejectionLifecycleClassification.js"() {
      "use strict";

      E(), Gd(), qu(), h8f = new Set([ko.GITHUB_NO_USER_CREDENTIALS, ko.GITHUB_USER_NO_ACCESS, ko.GITHUB_APP_NO_ACCESS, ko.GITHUB_MULTIPLE_OWNERS]), p8f = new Set([ko.RATE_LIMITED, ko.RATE_LIMITED_CHANGEABLE, ko.FREE_USER_USAGE_LIMIT, ko.PRO_USER_USAGE_LIMIT, ko.USAGE_PRICING_REQUIRED, ko.USAGE_PRICING_REQUIRED_CHANGEABLE]), m8f = ["not supported in your region", "not available in your region", "inference region required by your team"];
    }
  });
function lm0(t) {
  if (t.isMerged) return nie.PR_STATUS_MERGED;
  if (t.isClosed) return nie.PR_STATUS_CLOSED;
  if (t.isDraft) return nie.PR_STATUS_DRAFT;
  if (t.state === "open") return nie.PR_STATUS_OPEN;
}
function cm0(t, e) {
  return t ? t.prUrl !== e.prUrl || t.isPrMerged !== e.isPrMerged || t.prStatus !== e.prStatus || t.filesChanged !== e.filesChanged || t.linesAdded !== e.linesAdded || t.linesRemoved !== e.linesRemoved : !1;
}
var um0 = L({
  "cloudAgentRepositoryPrStatusUtils.js"() {
    "use strict";

    E(), Hu();
  }
});
function dm0(t, e) {
  return ePi.set(t, e), () => {
    ePi.get(t) === e && ePi.delete(t);
  };
}
function Xbe() {
  return Date.now();
}
function gMe(t) {
  let e = NYt.get(t);
  return e || (e = {
    uiMounted: !1,
    lastStreamProgressAtMs: void 0,
    lastAdapterProcessedAtMs: void 0,
    firstUnobservedUiRelevantStreamProgressAtMs: void 0,
    firstUnobservedCheckpointProgressAtMs: void 0,
    lastUiProgressAtMs: void 0,
    lastStoreProgressAtMs: void 0,
    storeProgressTracked: !1,
    lastUiProgressMetricsEmittedAtMs: void 0,
    host: "unknown",
    agentKind: "unknown",
    isSubagent: void 0,
    bubbleCountBucket: void 0,
    visibleCheckpointHydrationEnabled: void 0,
    lastStreamUpdateCase: void 0,
    lastStreamListenerCount: void 0,
    lastCheckpointTurnCount: void 0,
    lastUiSnapshot: void 0,
    diagnosticLogger: void 0,
    episode: void 0
  }, NYt.set(t, e)), e;
}
function Hms(t) {
  return String(t === !0);
}
function Wms(t) {
  return t < 5e3 ? "lt5s" : t < 15e3 ? "5s-15s" : t < 6e4 ? "15s-60s" : "gte60s";
}
function wkl(t, e) {
  if (e !== void 0) return Math.max(0, t - e);
}
function Ckl(t) {
  return t === void 0 ? "unknown" : Wms(t);
}
function vPn(t) {
  return t ?? "unknown";
}
function hm0(t, e) {
  t.reasonCounts[e] = (t.reasonCounts[e] ?? 0) + 1;
}
function f8f(t) {
  let e,
    n = 0,
    i = !1;
  for (const [r, s] of Object.entries(t)) s > n ? (e = r, n = s, i = !1) : s === n && s > 0 && (i = !0);
  return e === void 0 ? "none" : i ? "mixed" : e;
}
function pm0(t) {
  for (; _Pn.length > 0 && t - _Pn[0] > x8f;) _Pn.shift();
  return _Pn.length >= I8f ? !1 : (_Pn.push(t), !0);
}
function NJ(t, e, n, i) {
  t?.distribution({
    stat: e,
    value: n,
    tags: i
  });
}
function uTe(t, e, n, i) {
  t?.increment({
    stat: e,
    tags: n,
    value: i
  });
}
function Gms(t, e, n, i) {
  n.length !== 0 && t?.distributionSamples({
    stat: e,
    values: n,
    tags: i
  });
}
function vMe(t, e) {
  e !== void 0 && (t.diagnosticLogger = e);
}
function Tkl(t) {
  if (!t.storeProgressTracked) return "unknown";
  const e = t.firstUnobservedUiRelevantStreamProgressAtMs;
  if (e === void 0) return "unknown";
  const n = t.lastStoreProgressAtMs;
  return n === void 0 || n < e ? "store" : "frame";
}