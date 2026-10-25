async function p9_(e) {
  const t = new Map();
  for (const [s, o] of Object.entries(e.conversationMap)) {
    const a = o.toolFormerData;
    if (a?.tool !== ct.GENERATE_IMAGE) continue;
    const c = a.toolCallId?.trim(),
      l = a.result;
    !c || !(l instanceof KUe) || l.result.case !== "success" || l.result.value.imageData?.trim() || t.set(c, s);
  }
  if (t.size === 0) return e.conversationMap;
  const n = new Map(),
    i = e.ctx ?? Vh();
  for (const s of e.conversationState.turns) {
    let o;
    try {
      const a = JGh.deserialize(await e.blobStore.getBlob(i, s));
      if (a.turn.case !== "agentConversationTurn") continue;
      o = a.turn.value.steps;
    } catch {
      continue;
    }
    for (const a of o) try {
      const c = ejh.deserialize(await e.blobStore.getBlob(i, a));
      if (c.message.case !== "toolCall") continue;
      const l = c.message.value;
      if (l.tool.case !== "generateImageToolCall") continue;
      const u = l.toolCallId?.trim();
      if (!u || !t.has(u)) continue;
      const h = l.tool.value.result?.result,
        p = h?.case === "success" ? h.value.imageData?.trim() : void 0;
      if (!p) continue;
      if (n.set(u, p), n.size === t.size) break;
    } catch {
      continue;
    }
    if (n.size === t.size) break;
  }
  if (n.size === 0) return e.conversationMap;
  const r = {
    ...e.conversationMap
  };
  for (const [s, o] of t) {
    const a = n.get(s),
      c = r[o],
      l = c?.toolFormerData;
    if (!a || !c || !l || l.tool !== ct.GENERATE_IMAGE) continue;
    const u = l.result;
    !(u instanceof KUe) || u.result.case !== "success" || (r[o] = {
      ...c,
      toolFormerData: {
        ...l,
        result: new KUe({
          result: {
            case: "success",
            value: new EHs({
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
var JGh,
  ejh,
  m9_ = W({
    "hydrateGeneratedImageData.js"() {
      "use strict";

      I(), E1(), Np(), Md(), met(), uu(), JGh = new J5(LG), ejh = new J5(Pq);
    }
  }),
  tjh,
  g9_ = W({
    "cloudAgentArtifactsStore.js"() {
      "use strict";

      I(), tjh = class {
        constructor(e, t) {
          this.agentId = e, this.artifactCacheService = t;
        }
        async listArtifacts() {
          try {
            return await this.artifactCacheService.listArtifactsCached(this.agentId);
          } catch {
            return [];
          }
        }
        async getArtifactBytes(e) {
          return this.artifactCacheService.fetchArtifactBytes(this.agentId, e);
        }
      };
    }
  }),
  njh,
  f9_ = W({
    "cursorDevTools.js"() {
      "use strict";

      I(), nt(), njh = vn("cursorDevToolsService");
    }
  });
function v9_(e) {
  return e.experimentService.checkFeatureGate("glass_custom_modes", {
    disableExposureLog: e.disableExposureLog
  }) ? !e.requiresCloudCustomModesGate || e.experimentService.checkFeatureGate("cloud_custom_modes", {
    disableExposureLog: e.disableExposureLog
  }) : !1;
}
var _9_ = W({
  "customModeFeatureGates.js"() {
    "use strict";

    I();
  }
});
function b9_(e, t) {
  if (e?.parentAgentType !== q8e.LOCAL && e?.parentAgentType !== q8e.CLOUD || e.lineage.case === "subscriptionResource" || e.parentSpawnKind !== void 0 && e.parentSpawnKind !== pdo.TASK) return;
  const n = (e.parentAgentId ?? "").trim(),
    i = (e.parentToolCallId ?? "").trim();
  if (n.length === 0 || i.length === 0) return;
  const r = t?.toolCallIdHistory?.map(s => s.trim()).filter(s => s.length > 0) ?? [];
  return r.length === 0 && t?.toolCallId?.trim() && r.push(t.toolCallId.trim()), r.includes(i) || r.push(i), {
    ...t,
    subagentType: _he.TASK,
    additionalData: {},
    parentComposerId: n,
    conversationLengthAtSpawn: t?.conversationLengthAtSpawn ?? 0,
    toolCallId: i,
    toolCallIdHistory: r,
    subagentTypeName: e.subagentTypeName?.trim() || t?.subagentTypeName
  };
}
function ZOo(e, t) {
  const n = e.data.subagentInfo,
    i = b9_(t, n);
  i !== void 0 && (n !== void 0 && n.subagentType === i.subagentType && n.parentComposerId === i.parentComposerId && n.toolCallId === i.toolCallId && n.subagentTypeName === i.subagentTypeName && n.toolCallIdHistory?.length === i.toolCallIdHistory?.length && i.toolCallIdHistory?.every((r, s) => n.toolCallIdHistory?.[s] === r) || e.setData("subagentInfo", i));
}
function ijh(e, t) {
  if (t === void 0) return;
  const n = e.data.subagentInfo;
  if (n !== void 0 && n.parentComposerId === t.parentBcId && n.sideChatSeedTurnCount === t.seedTurnCount && n.subagentTypeName === gN && (n.conversationLengthAtSpawn ?? 0) === 0) return;
  const i = {
    parentComposerId: t.parentBcId,
    conversationLengthAtSpawn: 0,
    sideChatSeedTurnCount: t.seedTurnCount,
    subagentTypeName: gN
  };
  if (n === void 0) {
    e.setData("subagentInfo", {
      subagentType: _he.UNSPECIFIED,
      additionalData: {},
      ...i
    });
    return;
  }
  e.setData("subagentInfo", {
    ...n,
    ...i
  });
}
var rjh = W({
    "cloudSubagentInfo.js"() {
      "use strict";

      I(), Sc(), Rp(), Nu();
    }
  }),
  z4n,
  sjh,
  y9_ = W({
    "cloudSubagentLeases.js"() {
      "use strict";

      I(), gn(), we(), z4n = ["header", "conversation"], sjh = class extends Ee {
        constructor(e) {
          super(), this._onReleased = e, this._leases = {
            header: new Map(),
            conversation: new Map()
          }, this._releaseGrace = {
            header: this._register(new fo()),
            conversation: this._register(new fo())
          };
        }
        retain(e, t) {
          this._releaseGrace[t].deleteAndDispose(e);
          const n = {
              dispose: () => this._release(e, t, n)
            },
            i = this._leases[t];
          let r = i.get(e);
          return r === void 0 && (r = new Set(), i.set(e, r)), r.add(n), n;
        }
        has(e, t) {
          return this._leases[t].has(e);
        }
        hasAny(e) {
          return z4n.some(t => this.has(e, t));
        }
        isReleasing(e) {
          return z4n.some(t => this._releaseGrace[t].has(e));
        }
        idsWith(e) {
          return [...this._leases[e].keys()];
        }
        forget(e) {
          for (const t of z4n) this._leases[t].delete(e), this._releaseGrace[t].deleteAndDispose(e);
        }
        clear() {
          for (const e of z4n) this._leases[e].clear(), this._releaseGrace[e].clearAndDisposeAll();
        }
        dispose() {
          this.clear(), super.dispose();
        }
        _release(e, t, n) {
          const i = this._leases[t].get(e);
          if (i?.delete(n) !== !0 || i.size > 0 || (this._leases[t].delete(e), this._store.isDisposed)) return;
          const r = this._releaseGrace[t];
          r.set(e, nl(() => {
            r.deleteAndDispose(e), this._onReleased(e);
          }, 0));
        }
      };
    }
  });
function S9_(e) {
  const t = [],
    n = new Set();
  for (const i of e ?? []) {
    const r = i.repoUrl ? a0(i.repoUrl) : "";
    !r || n.has(r) || (n.add(r), t.push(r));
  }
  return t;
}
function ojh(e) {
  return S9_(e).length > 1;
}
function k9_(e) {
  const t = new Set();
  for (const n of ajh(e)) {
    const i = n.repoUrl ? a0(n.repoUrl) : "";
    if (t.add(`${i}\0${n.repoPath}\0${n.branchName}`), t.size > 1) return !0;
  }
  return !1;
}
function ajh(e) {
  return (e ?? []).flatMap(t => {
    const n = FC(t.branchName);
    return n ? [{
      ...t,
      branchName: n
    }] : [];
  });
}
function w9_(e) {
  return ojh(e.branchesByRepo) ? ajh(e.branchesByRepo)[0]?.branchName : FC(e.branchName);
}
function C9_(e, t) {
  const n = FC(t);
  if (!(n === void 0 || e.sourceBranchPr === void 0)) return FC(e.sourceBranchPr.branchName) === n ? n : void 0;
}
function T9_(e) {
  if (ojh(e.branchesByRepo)) return {
    branchesByRepo: e.branchesByRepo
  };
  const t = FC(e.branchName) ?? FC(e.branchesByRepo[0]?.branchName),
    n = e.branchesByRepo.find(o => FC(o.branchName) === t) ?? e.branchesByRepo[0],
    i = k0e(n?.commitSha) ?? k0e(e.commitSha),
    r = t !== void 0 && FC(n?.branchName) === t,
    s = r ? FC(n?.defaultBranch) : void 0;
  return {
    ...(t ? {
      branchName: t
    } : {}),
    ...(i ? {
      commitSha: i
    } : {}),
    ...(k9_(e.branchesByRepo) ? {
      branchesByRepo: e.branchesByRepo
    } : {}),
    ...(s ? {
      defaultBranch: s
    } : {}),
    ...(r && n?.prMerged === !0 ? {
      prMerged: !0
    } : {})
  };
}
var cjh = W({
    "agentMigrationHandle.js"() {
      "use strict";

      I(), Kw(), L1(), E6n(), pH();
    }
  }),
  ljh,
  E9_ = W({
    "merge-queue-copy.ts"() {
      "use strict";

      I(), ljh = ["checks_failed", "checks_incomplete", "checks_cancelled", "merge_conflict", "updated_while_queued", "closed", "requirements_not_met", "queue_disabled", "needs_restack", "cancelled"];
    }
  }),
  ujh = W({
    "index.ts"() {
      I(), E9_();
    }
  });
function I9_(e) {
  return djh.some(t => t === e);
}
function x9_(e) {
  return ljh.find(t => t === e);
}
function Dor(e) {
  if (e === void 0) return;
  const t = x9_(e.reason);
  return {
    state: I9_(e.state) ? e.state : "not_queued",
    ...(e.position === void 0 ? {} : {
      position: e.position
    }),
    ...(t === void 0 ? {} : {
      reason: t
    }),
    ...(e.blockingPrNumber === void 0 ? {} : {
      blockingPrNumber: e.blockingPrNumber
    }),
    stackPrNumbers: e.stackPrNumbers
  };
}
function QOo(e, t) {
  const n = Fq(e);
  return n === void 0 || t === void 0 || t.stackPrNumbers.length === 0 ? [e] : t.stackPrNumbers.map(i => String(i) === n.prNumber ? e : n.provider === "origin" ? eYd({
    identityHost: new URL(n.canonicalUrl).hostname,
    owner: n.owner,
    repo: n.repo,
    prNumber: i
  }) : `https://github.com/${n.owner.toLowerCase()}/${n.repo.toLowerCase()}/pull/${i}`);
}
var djh,
  hjh = W({
    "pullRequestMergeQueueStatus.js"() {
      "use strict";

      I(), ujh(), Il(), djh = ["not_queued", "queued", "testing", "merging", "merged", "removed"];
    }
  });
function uYt(e) {
  if (e) switch (e.kind) {
    case "none":
    case "loading":
      return;
    case "known":
    case "stale":
      return e.status;
    default:
      {
        const t = e;
        return;
      }
  }
}
function pjh(e) {
  return typeof e == "string" && Object.prototype.hasOwnProperty.call(Lor, e);
}
function A9_(e, t) {
  return Lor[e] >= Lor[t];
}
function mjh(e) {
  return e === "merged" || e === "closed";
}
function R9_(e) {
  return e === "merged";
}
function Por(e) {
  return e?.kind === "known" && e.source === "scm" && R9_(e.status);
}
function M9_(e) {
  return e?.kind === "known" && e.source === "optimistic" ? !1 : mjh(uYt(e));
}
function K4n(e) {
  if (e.isMerged || e.state === "merged") return "merged";
  if (e.isClosed || e.state === "closed") return "closed";
  if (e.isDraft) return "draft";
  if (e.state === "open") return "open";
}
function D9_(e, t, n) {
  if (!((e?.kind === "known" && e.source === "scm" && e.status === "merged" || e?.kind === "stale" && e.status === "merged") && uYt(t) !== "merged")) {
    if (t.kind === "stale" && t.reason === "cache") {
      if (e !== void 0) return;
    } else if (e?.kind === "known" && e.source === "optimistic" && !(t.kind === "known" && t.source === "optimistic")) {
      const r = n - e.fetchedAt < fjh,
        s = t.kind === "known" || t.kind === "stale" ? t.status : void 0,
        o = s !== void 0 && A9_(s, e.status);
      if (r && !o) return;
    }
    if (!(e !== void 0 && Wd(e, t))) return t;
  }
}
var JOo,
  gjh,
  Lor,
  fjh,
  yye = W({
    "prLifecycle.js"() {
      "use strict";

      I(), bu(), JOo = {
        kind: "none"
      }, gjh = {
        kind: "loading"
      }, Lor = {
        draft: 0,
        open: 1,
        closed: 2,
        merged: 3
      }, fjh = 6e4;
    }
  });
function vjh(e) {
  const t = Math.min(e.length, bjh);
  for (let n = 0; n < t; n++) if (e.charCodeAt(n) === 0) return !0;
  return !1;
}
function _jh(e, t, n, i, r) {
  if (e) {
    let u = 0,
      h = 0;
    for (const p of e.lines) p.type === "added" ? u++ : p.type === "removed" && h++;
    return {
      additions: u,
      deletions: h
    };
  }
  if (t) return P9_(t);
  const s = vjh(n) || vjh(i),
    o = n.length > eFo || i.length > eFo;
  if (s || o) return r?.({
    reason: s ? "binary" : "too_large",
    originalLength: n.length,
    modifiedLength: i.length
  }), {
    additions: 0,
    deletions: 0
  };
  const a = pDs(n.replace(/\r\n?/g, `
`), i.replace(/\r\n?/g, `
`));
  let c = 0,
    l = 0;
  for (const u of a.lines) u.type === "added" ? c++ : u.type === "removed" && l++;
  return {
    additions: c,
    deletions: l
  };
}
function P9_(e) {
  let t = 0,
    n = 0;
  const i = e.split(`
`);
  for (const r of i) r.startsWith("+") && !r.startsWith("+++") ? t++ : r.startsWith("-") && !r.startsWith("---") && n++;
  return {
    additions: t,
    deletions: n
  };
}
var eFo,
  bjh,
  yjh = W({
    "agentEnvironmentTypes.js"() {
      "use strict";

      I(), mi(), eFo = 15e5, bjh = 8192;
    }
  });
function L9_(e) {
  if (!e) return;
  const t = e.trim().toLowerCase();
  if (t.length === 0) return;
  const n = Sjh[t];
  return n || (kjh.has(t) ? t : "blocked");
}
function N9_(e) {
  const t = L9_(e);
  return t !== void 0 && wjh.has(t);
}
function O9_(e) {
  if (!e || e.isMerged === void 0 && e.isClosed === void 0 && e.isDraft === void 0 && e.mergeableState === void 0) return tFo;
  const t = e.isMerged || e.isClosed ? [] : e.mergeabilityBlockers ?? [],
    n = t.filter(s => s.kind === Cjh),
    i = n.length > 0,
    r = t.length > 0 && t.every(s => s.kind === Tjh);
  return {
    canMerge: !e.isMerged && !e.isClosed && !e.isDraft && !i && N9_(e.mergeableState),
    mergeError: n.map(s => s.message.trim()).find(s => s.length > 0),
    mergeBlockedByBase: i || void 0,
    blockedOnlyByConflictCheck: r || void 0
  };
}
var Sjh,
  kjh,
  wjh,
  Cjh,
  Tjh,
  tFo,
  F9_ = W({
    "pullRequestMergeability.js"() {
      "use strict";

      I(), Sjh = {
        cannot_be_merged: "dirty",
        unchecked: "unknown",
        checking: "unknown",
        can_be_merged: "clean"
      }, kjh = new Set(["behind", "blocked", "clean", "dirty", "draft", "has_hooks", "unknown", "unstable"]), wjh = new Set(["clean", "behind", "has_hooks", "unstable"]), Cjh = "needs_restack", Tjh = "conflict_check_pending", tFo = {
        canMerge: void 0,
        mergeError: void 0,
        mergeBlockedByBase: void 0,
        blockedOnlyByConflictCheck: void 0
      };
    }
  });
function Ejh(e) {
  if (!e) return;
  const t = Date.parse(e);
  return Number.isFinite(t) ? t : void 0;
}
function B9_(e) {
  if (!e) return;
  const t = Ejh(e.updatedAt);
  if (t !== void 0) return t;
  let n;
  for (const i of [e.mergedAt, e.closedAt, e.createdAt]) {
    const r = Ejh(i);
    r !== void 0 && (n === void 0 || r > n) && (n = r);
  }
  return n;
}
function U9_(e) {
  if (!e) return [];
  const t = iFo.get(e);
  if (t) return t;
  const n = e.files.map(i => {
    const r = UUi.build({
        patch: i.patch
      }),
      s = i.patch !== void 0,
      a = !!(r && (i.originalContents !== void 0 && s && i.originalContents === i.patch || i.modifiedContents !== void 0 && s && i.modifiedContents === i.patch || i.originalContents === void 0 && i.modifiedContents === void 0)) ? r : void 0,
      c = a ? i.status === "added" ? "" : a.contents.original : i.originalContents ?? "",
      l = a ? i.status === "deleted" ? "" : a.contents.modified : i.modifiedContents ?? "",
      u = a?.diff,
      h = _jh(u, i.patch, c, l);
    return {
      path: i.filename,
      renamedFromPath: i.status === "renamed" ? i.previousFilename : void 0,
      originalContent: c,
      modifiedContent: l,
      precomputedDiff: u,
      additions: h.additions,
      deletions: h.deletions,
      fullPath: i.filename,
      baseRef: e?.baseSha ?? "",
      status: i.status,
      isGenerated: i.isGenerated ?? !1
    };
  });
  return iFo.set(e, n), n;
}
function $9_(e, t) {
  if (Object.is(e, t)) return !0;
  if (!e || !t || !e.baseSha || !e.headSha || !t.baseSha || !t.headSha || e.baseSha !== t.baseSha || e.headSha !== t.headSha || e.files.length !== t.files.length) return !1;
  for (let n = 0; n < e.files.length; n++) {
    const i = e.files[n],
      r = t.files[n];
    if (i.filename !== r.filename || i.status !== r.status || i.previousFilename !== r.previousFilename || i.patch?.length !== r.patch?.length || i.originalContents?.length !== r.originalContents?.length || i.modifiedContents?.length !== r.modifiedContents?.length || i.isGenerated !== r.isGenerated) return !1;
  }
  return !0;
}
function H9_(e, t) {
  return {
    prUrl: t || e.prUrl,
    repoUrl: e.repoUrl,
    branchName: e.branchName,
    baseBranch: e.baseBranch,
    diffs: []
  };
}
function Ijh(e, t) {
  const n = uYt(t);
  if (n === void 0) return e;
  const i = n === "merged",
    r = n === "merged" || n === "closed",
    s = n === "draft",
    o = i ? "merged" : r ? "closed" : "open";
  return e.isMerged === i && e.isClosed === r && e.isDraft === s && e.state === o ? e : {
    ...e,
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
function nFo(e, t, n) {
  if (!e) return;
  const i = U9_(n),
    r = t?.state === "closed" || t?.state === "merged" ? !0 : t?.state === "open" ? !1 : void 0,
    s = t ? O9_({
      isMerged: t.isMerged,
      isClosed: r,
      isDraft: t.isDraft,
      mergeableState: t.mergeStateStatus,
      mergeabilityBlockers: t.mergeabilityBlockers
    }) : tFo;
  return {
    prUrl: e,
    branchName: t?.headRefName ?? "",
    baseBranch: t?.baseRefName ?? "",
    baseSha: n?.baseSha?.trim() || void 0,
    headSha: n?.headSha?.trim() || void 0,
    diffs: i,
    isMerged: t?.isMerged,
    isClosed: r,
    prId: t?.id,
    stackParentId: t?.stackParentId,
    stackId: t?.stackId,
    stackPosition: t?.stackPosition,
    stackSource: t?.stackSource,
    mergeableState: t?.mergeStateStatus,
    state: t?.state === "unknown" ? void 0 : t?.state,
    isDraft: t?.isDraft,
    ciStatus: t?.ciStatus,
    title: t?.title,
    body: t?.body,
    reviewDecision: t?.reviewDecision,
    isAutoMergeEnabled: t?.isAutoMergeEnabled,
    viewerCanEnableAutoMerge: t?.isDraft ? void 0 : t?.viewerCanEnableAutoMerge,
    requiresMergeQueue: t?.requiresMergeQueue,
    isInMergeQueue: t?.isInMergeQueue,
    mergeQueue: t?.mergeQueue,
    mergeStatusDegradedByRateLimit: t?.mergeStatusDegradedByRateLimit,
    commitCount: t?.commitCount,
    reviewCount: t?.reviewCount,
    reviewers: t?.reviewers,
    requestedReviewers: t?.requestedReviewers,
    authorLogin: t?.authorLogin,
    authorAvatarUrl: t?.authorAvatarUrl,
    createdAt: t?.createdAt,
    recencyAtMs: B9_(t),
    canMerge: s.canMerge,
    mergeError: s.mergeError,
    mergeBlockedByBase: s.mergeBlockedByBase,
    blockedOnlyByConflictCheck: s.blockedOnlyByConflictCheck
  };
}
var iFo,
  dYt = W({
    "pullRequestStateConversion.js"() {
      "use strict";

      I(), yye(), yjh(), mi(), F9_(), iFo = new WeakMap();
    }
  });
function W9_(e, t) {
  return `${e}:${t}`;
}
var xjh,
  G9_ = W({
    "cloud-agent-lifecycle.ts"() {
      I(), xjh = "cloud_agent.attempt.lifecycle";
    }
  });
function j9_(e) {
  if (e.numCompletedTurns !== void 0) return e.numCompletedTurns + 1;
}
function V9_(e) {
  return e.terminalReason !== void 0 ? `${e.cloudAttemptId}:${e.stage}:${e.terminalReason}` : `${e.cloudAttemptId}:${e.stage}`;
}
function Nor(e) {
  switch (e) {
    case "user_abort":
      return "user_cancelled";
    default:
      return;
  }
}
function hYt(e, t) {
  return t !== void 0 ? t : e instanceof Error && e.name.length > 0 ? e.name : "non_error_throw";
}
function Ajh(e) {
  switch (e) {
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
function q9_(e) {
  const t = W9_(e.bcId, e.turnNumber),
    n = new Date(e.stageTimestampMs ?? Date.now()).toISOString(),
    i = V9_({
      cloudAttemptId: t,
      stage: e.stage,
      terminalReason: e.terminalReason
    });
  return {
    cloudAttemptId: t,
    cloudAttemptEventId: i,
    stage: e.stage,
    attemptType: e.attemptType,
    source: "GLASS",
    entrypoint: e.entrypoint ?? Djh,
    ...(e.creationKind !== void 0 ? {
      creationKind: e.creationKind
    } : {}),
    ...(e.newRepositoryFlowId !== void 0 ? {
      newRepositoryFlowId: e.newRepositoryFlowId
    } : {}),
    lifecycleStageTimestamp: n,
    bcId: e.bcId,
    ...(e.outcome !== void 0 ? {
      outcome: e.outcome
    } : {}),
    ...(e.terminalReason !== void 0 ? {
      terminalReason: e.terminalReason
    } : {}),
    ...(e.errorType !== void 0 ? {
      errorType: e.errorType
    } : {}),
    ...(e.errorCode !== void 0 ? {
      errorCode: e.errorCode
    } : {}),
    ...(e.submittedAtMs !== void 0 && e.stage === "terminal" ? {
      durationMs: Date.now() - e.submittedAtMs
    } : {})
  };
}
function Rjh(e, t) {
  if (e?.trackRawEvent === void 0) return;
  const n = q9_(t);
  e.trackRawEvent(xjh, n, {
    messageId: n.cloudAttemptEventId
  });
}
function Mjh(e, t) {
  const n = t.turnNumber;
  if (n === void 0) return Oor;
  const i = Date.now();
  let r = !1;
  const s = () => {
    Rjh(e, {
      bcId: t.bcId,
      turnNumber: n,
      stage: "submitted",
      attemptType: t.attemptType,
      entrypoint: t.entrypoint,
      creationKind: t.creationKind,
      newRepositoryFlowId: t.newRepositoryFlowId,
      stageTimestampMs: i
    });
  };
  return {
    close: (o, a, c) => {
      r || (r = !0, s(), Rjh(e, {
        bcId: t.bcId,
        turnNumber: n,
        stage: "terminal",
        attemptType: t.attemptType,
        entrypoint: t.entrypoint,
        creationKind: t.creationKind,
        newRepositoryFlowId: t.newRepositoryFlowId,
        outcome: "failure",
        terminalReason: o,
        submittedAtMs: i,
        errorType: a,
        errorCode: c
      }));
    },
    disarm: () => {
      r || (r = !0, s());
    }
  };
}
var Djh,
  Oor,
  z9_ = W({
    "cloudAgentAttemptLifecycleAnalytics.js"() {
      "use strict";

      I(), G9_(), Djh = "editor", Oor = {
        close: () => {},
        disarm: () => {}
      };
    }
  });
function K9_(e) {
  const t = uo[e];
  return typeof t == "string" && t.length > 0 ? t.toLowerCase() : "unknown";
}
function Y9_(e) {
  const t = e?.details?.title ?? "",
    n = e?.details?.detail ?? "";
  return `${t} ${n}`;
}
function Pjh(e) {
  const t = e.errorDetail ?? (e.error instanceof Wo ? e.error.findDetails(Mb).at(0) : void 0);
  if (t !== void 0 && Njh.has(t.error)) return t.details?.additionalInfo?.limitType === "role_not_allowed" ? {
    terminalReason: "role_not_allowed",
    errorType: "role_not_allowed"
  } : {
    terminalReason: "limit_blocked",
    errorType: "usage_limit_blocked"
  };
  const n = X9_(t);
  if (n !== void 0) return n;
  const i = Z9_(t);
  if (i !== void 0) return i;
  if (e.error instanceof Wo) switch (e.error.code) {
    case ps.Unauthenticated:
    case ps.PermissionDenied:
      return {
        terminalReason: "auth_required",
        errorType: "unauthorized"
      };
    default:
      break;
  }
}
function X9_(e) {
  if (e === void 0 || e.error !== uo.UNAUTHORIZED && e.error !== uo.PRO_USER_ONLY) return;
  const t = e.details?.detail ?? "";
  return t.includes("Please contact your team admin") ? {
    terminalReason: "role_not_allowed",
    errorType: "team_admin_restriction"
  } : t.includes("read-only access to this background composer") ? {
    terminalReason: "role_not_allowed",
    errorType: "read_only_composer"
  } : {
    terminalReason: "auth_required",
    errorType: "unauthorized"
  };
}
function Z9_(e) {
  if (e === void 0) return;
  const t = e.error;
  if (Ljh.has(t)) return {
    terminalReason: "auth_required",
    errorType: K9_(t)
  };
  if (t === uo.NOT_HIGH_ENOUGH_PERMISSIONS) return {
    terminalReason: "role_not_allowed",
    errorType: "protected_scope"
  };
  if (t === uo.MODEL_BLOCKED) return {
    terminalReason: "model_blocked",
    errorType: "model_blocked_by_admin"
  };
  if (t === uo.UNSUPPORTED_REGION) return {
    terminalReason: "model_blocked",
    errorType: "unsupported_region"
  };
  if (t === uo.CUSTOM_MESSAGE || t === uo.BAD_REQUEST) {
    const n = Y9_(e);
    if (e.details?.additionalInfo?.scmFailureReason === "repo_empty" || /repository is empty/i.test(n)) return {
      terminalReason: "repo_not_ready",
      errorType: "empty_repository"
    };
    if (t === uo.CUSTOM_MESSAGE && Ojh.some(r => n.includes(r))) return {
      terminalReason: "model_blocked",
      errorType: "unsupported_region"
    };
    if (t === uo.BAD_REQUEST && n.includes("Private workers are not enabled")) return {
      terminalReason: "private_worker_error",
      errorType: "private_workers_disabled"
    };
  }
}
var Ljh,
  Njh,
  Ojh,
  Q9_ = W({
    "cloudAgentRejectionLifecycleClassification.js"() {
      "use strict";

      I(), fm(), Su(), Ljh = new Set([uo.GITHUB_NO_USER_CREDENTIALS, uo.GITHUB_USER_NO_ACCESS, uo.GITHUB_APP_NO_ACCESS, uo.GITHUB_MULTIPLE_OWNERS]), Njh = new Set([uo.RATE_LIMITED, uo.RATE_LIMITED_CHANGEABLE, uo.FREE_USER_USAGE_LIMIT, uo.PRO_USER_USAGE_LIMIT, uo.USAGE_PRICING_REQUIRED, uo.USAGE_PRICING_REQUIRED_CHANGEABLE]), Ojh = ["not supported in your region", "not available in your region", "inference region required by your team"];
    }
  });
function J9_(e) {
  if (e.isMerged) return Oq.PR_STATUS_MERGED;
  if (e.isClosed) return Oq.PR_STATUS_CLOSED;
  if (e.isDraft) return Oq.PR_STATUS_DRAFT;
  if (e.state === "open") return Oq.PR_STATUS_OPEN;
}
function e6_(e, t) {
  return e ? e.prUrl !== t.prUrl || e.isPrMerged !== t.isPrMerged || e.prStatus !== t.prStatus || e.filesChanged !== t.filesChanged || e.linesAdded !== t.linesAdded || e.linesRemoved !== t.linesRemoved : !1;
}
var t6_ = W({
  "cloudAgentRepositoryPrStatusUtils.js"() {
    "use strict";

    I(), Rp();
  }
});
function n6_(e, t) {
  return Y4n.set(e, t), () => {
    Y4n.get(e) === t && Y4n.delete(e);
  };
}
function i2e() {
  return Date.now();
}
function C$e(e) {
  let t = mYt.get(e);
  return t || (t = {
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
  }, mYt.set(e, t)), t;
}
function For(e) {
  return String(e === !0);
}
function Bor(e) {
  return e < 5e3 ? "lt5s" : e < 15e3 ? "5s-15s" : e < 6e4 ? "15s-60s" : "gte60s";
}
function rFo(e, t) {
  if (t !== void 0) return Math.max(0, e - t);
}
function sFo(e) {
  return e === void 0 ? "unknown" : Bor(e);
}
function pYt(e) {
  return e ?? "unknown";
}
function i6_(e, t) {
  e.reasonCounts[t] = (e.reasonCounts[t] ?? 0) + 1;
}
function Fjh(e) {
  let t,
    n = 0,
    i = !1;
  for (const [r, s] of Object.entries(e)) s > n ? (t = r, n = s, i = !1) : s === n && s > 0 && (i = !0);
  return t === void 0 ? "none" : i ? "mixed" : t;
}
function r6_(e) {
  for (; gYt.length > 0 && e - gYt[0] > Kjh;) gYt.shift();
  return gYt.length >= zjh ? !1 : (gYt.push(e), !0);
}
function fae(e, t, n, i) {
  e?.distribution({
    stat: t,
    value: n,
    tags: i
  });
}
function IEe(e, t, n, i) {
  e?.increment({
    stat: t,
    tags: n,
    value: i
  });
}
function Uor(e, t, n, i) {
  n.length !== 0 && e?.distributionSamples({
    stat: t,
    values: n,
    tags: i
  });
}
function T$e(e, t) {
  t !== void 0 && (e.diagnosticLogger = t);
}
function oFo(e) {
  if (!e.storeProgressTracked) return "unknown";
  const t = e.firstUnobservedUiRelevantStreamProgressAtMs;
  if (t === void 0) return "unknown";
  const n = e.lastStoreProgressAtMs;
  return n === void 0 || n < t ? "store" : "frame";
}
function Bjh(e, t, n, i) {
  const r = t.maxDrainLagMs;
  return {
    reason: Fjh(t.reasonCounts),
    duration_bucket: Bor(n),
    max_drain_lag_bucket: Bor(r),
    is_subagent: For(e.isSubagent),
    bubble_count_bucket: e.bubbleCountBucket ?? "unknown",
    visible_checkpoint_hydration_enabled: For(e.visibleCheckpointHydrationEnabled),
    terminal_state: i,
    host: e.host,
    agent_kind: e.agentKind,
    lag_kind: oFo(e)
  };
}
function aFo(e) {
  e.activeStallHeartbeatTimer !== void 0 && (globalThis.clearTimeout(e.activeStallHeartbeatTimer), e.activeStallHeartbeatTimer = void 0);
}
function Ujh(e, t) {
  const n = e.activeStallHeartbeatBuckets;
  if (n) {
    e.activeStallHeartbeatBuckets = void 0;
    for (const i of n.values()) IEe(t, "glass.cloud_agent.stream_ui.active_stall_heartbeat", i.tags, i.count), Uor(t, "glass.cloud_agent.stream_ui.active_stall_heartbeat.elapsed_ms", i.elapsedMs, i.tags), Uor(t, "glass.cloud_agent.stream_ui.active_stall_heartbeat.stream_progress_age_ms", i.streamProgressAgeMs, i.tags), Uor(t, "glass.cloud_agent.stream_ui.active_stall_heartbeat.adapter_processed_age_ms", i.adapterProcessedAgeMs, i.tags), Uor(t, "glass.cloud_agent.stream_ui.active_stall_heartbeat.ui_progress_age_ms", i.uiProgressAgeMs, i.tags);
  }
}
function $jh(e, t, n, i) {
  const r = t.episode;
  if (!r) return;
  const s = Math.max(0, i - r.startedAtMs);
  if (s < lFo || r.lastActiveStallHeartbeatAtMs !== void 0 && i - r.lastActiveStallHeartbeatAtMs < uFo) return;
  r.lastActiveStallHeartbeatAtMs = i;
  const o = rFo(i, t.lastStreamProgressAtMs),
    a = rFo(i, t.lastAdapterProcessedAtMs),
    c = rFo(i, t.lastUiProgressAtMs),
    l = {
      ...Bjh(t, r, s, "active"),
      last_update_case: pYt(t.lastStreamUpdateCase),
      listener_count_zero: For(t.lastStreamListenerCount === 0),
      stream_progress_age_bucket: sFo(o),
      adapter_processed_age_bucket: sFo(a),
      ui_progress_age_bucket: sFo(c)
    },
    u = r.activeStallHeartbeatBuckets ??= new Map(),
    h = Object.values(l).join("\0");
  let p = u.get(h);
  p || (p = {
    tags: l,
    count: 0,
    elapsedMs: [],
    streamProgressAgeMs: [],
    adapterProcessedAgeMs: [],
    uiProgressAgeMs: []
  }, u.set(h, p)), p.count++, p.elapsedMs.push(s), o !== void 0 && p.streamProgressAgeMs.push(o), a !== void 0 && p.adapterProcessedAgeMs.push(a), c !== void 0 && p.uiProgressAgeMs.push(c), i - (r.lastActiveStallHeartbeatFlushAtMs ?? r.startedAtMs) >= qjh && (r.lastActiveStallHeartbeatFlushAtMs = i, Ujh(r, n)), Y4n.get(e)?.({
    agentId: e,
    stalledForMs: s,
    uiProgressAgeMs: c,
    host: t.host,
    agentKind: t.agentKind,
    lagKind: oFo(t)
  });
}
function Hjh(e, t, n, i) {
  const r = t.episode;
  if (!r || r.activeStallHeartbeatTimer !== void 0) return;
  const s = r.lastActiveStallHeartbeatAtMs !== void 0 ? r.lastActiveStallHeartbeatAtMs + uFo : r.startedAtMs + lFo,
    o = Math.max(0, s - i);
  r.activeStallHeartbeatTimer = globalThis.setTimeout(() => {
    const a = mYt.get(e),
      c = a?.episode;
    if (!a || !c) return;
    c.activeStallHeartbeatTimer = void 0;
    const l = i2e();
    $jh(e, a, n, l), Hjh(e, a, n, l);
  }, o);
}
function lrt(e, t, n, i, r) {
  t.episode && ($jh(e, t, n, i), r && Hjh(e, t, n, i));
}
function BTt(e, t, n, i) {
  if (!e.uiMounted || i === void 0) return;
  const r = e.lastUiProgressAtMs;
  r !== void 0 && i <= r || t - i < Wor || r !== void 0 && t - r < Wor || e.episode || (e.episode = {
    startedAtMs: t,
    streamUpdateCount: 0,
    adapterProcessedCount: 0,
    droppedOrSuppressedCount: 0,
    checkpointHydrationCount: 0,
    uiObservedProgressCount: 0,
    maxDrainLagMs: 0,
    maxQueueDepth: 0,
    reasonCounts: {},
    activeStallHeartbeatTimer: void 0,
    lastActiveStallHeartbeatAtMs: void 0,
    activeStallHeartbeatBuckets: void 0,
    lastActiveStallHeartbeatFlushAtMs: void 0
  }, i6_(e.episode, n));
}
function s6_(e) {
  return e !== void 0 && Vjh.has(e);
}
function o6_(e, t) {
  if (t === void 0 || t <= 0) return !1;
  const n = e.lastUiSnapshot?.headerCount;
  return n === void 0 || t > n;
}
function a6_(e, t, n, i, r) {
  const s = t.episode;
  if (!s) return;
  Ujh(s, n), s.lastActiveStallHeartbeatFlushAtMs = i;
  const o = Math.max(0, i - s.startedAtMs),
    a = s.maxDrainLagMs,
    c = Fjh(s.reasonCounts),
    l = Bjh(t, s, o, r);
  if (!r6_(i)) {
    aFo(s), IEe(n, "glass.cloud_agent.stream_ui.discrepancy_episode.rate_limited", l);
    return;
  }
  aFo(s), t.episode = void 0, IEe(n, "glass.cloud_agent.stream_ui.discrepancy_episode", l), fae(n, "glass.cloud_agent.stream_ui.discrepancy_episode.duration_ms", o, l), fae(n, "glass.cloud_agent.stream_ui.discrepancy_episode.stream_update_count", s.streamUpdateCount, l), fae(n, "glass.cloud_agent.stream_ui.discrepancy_episode.adapter_processed_count", s.adapterProcessedCount, l), fae(n, "glass.cloud_agent.stream_ui.discrepancy_episode.dropped_or_suppressed_count", s.droppedOrSuppressedCount, l), fae(n, "glass.cloud_agent.stream_ui.discrepancy_episode.checkpoint_hydration_count", s.checkpointHydrationCount, l), fae(n, "glass.cloud_agent.stream_ui.discrepancy_episode.ui_observed_progress_count", s.uiObservedProgressCount, l), fae(n, "glass.cloud_agent.stream_ui.discrepancy_episode.max_drain_lag_ms", a, l), fae(n, "glass.cloud_agent.stream_ui.discrepancy_episode.max_queue_depth", s.maxQueueDepth, l), t.diagnosticLogger?.({
    agentId: e,
    durationMs: o,
    terminalState: r,
    dominantReason: c,
    streamUpdateCount: s.streamUpdateCount,
    adapterProcessedCount: s.adapterProcessedCount,
    droppedOrSuppressedCount: s.droppedOrSuppressedCount,
    checkpointHydrationCount: s.checkpointHydrationCount,
    uiObservedProgressCount: s.uiObservedProgressCount,
    maxDrainLagMs: s.maxDrainLagMs,
    maxQueueDepth: s.maxQueueDepth,
    isSubagent: t.isSubagent,
    bubbleCountBucket: t.bubbleCountBucket,
    visibleCheckpointHydrationEnabled: t.visibleCheckpointHydrationEnabled,
    lastStreamUpdateCase: t.lastStreamUpdateCase,
    lastStreamListenerCount: t.lastStreamListenerCount,
    lastCheckpointTurnCount: t.lastCheckpointTurnCount,
    lastUiSnapshot: t.lastUiSnapshot,
    host: t.host,
    agentKind: t.agentKind,
    lagKind: oFo(t)
  });
}
function c6_(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger);
  const n = e.nowMs ?? i2e();
  t.lastStreamUpdateCase = e.updateCase, t.lastStreamListenerCount = e.listenerCount, s6_(e.updateCase) && ((t.firstUnobservedUiRelevantStreamProgressAtMs === void 0 || t.lastUiProgressAtMs !== void 0 && t.firstUnobservedUiRelevantStreamProgressAtMs <= t.lastUiProgressAtMs) && (t.firstUnobservedUiRelevantStreamProgressAtMs = n), BTt(t, n, e.listenerCount === 0 ? "no_listener" : "ui_observation_lag", t.firstUnobservedUiRelevantStreamProgressAtMs)), t.lastStreamProgressAtMs = n, t.episode && t.episode.streamUpdateCount++, lrt(e.agentId, t, e.metricsService, n, e.nowMs === void 0);
  const i = {
    update_case: pYt(e.updateCase)
  };
  IEe(e.metricsService, "glass.cloud_agent.stream_ui.update", i), fae(e.metricsService, "glass.cloud_agent.stream_ui.listener_count", e.listenerCount, i);
}
function Wjh(e) {
  const t = C$e(e.agentId);
  T$e(t, e.diagnosticLogger);
  const n = e.nowMs ?? i2e();
  BTt(t, n, e.reason === "force_submit_gate" ? "force_submit_gate" : "ui_observation_lag", t.firstUnobservedUiRelevantStreamProgressAtMs), t.episode && t.episode.droppedOrSuppressedCount++, lrt(e.agentId, t, e.metricsService, n, e.nowMs === void 0), IEe(e.metricsService, "glass.cloud_agent.stream_ui.suppressed_update", {
    reason: e.reason,
    update_case: pYt(e.updateCase)
  });
}
function l6_(e) {
  const t = {
    stall_bucket: Bor(e.stalledForMs),
    host: e.host ?? "unknown",
    agent_kind: e.agentKind ?? "unknown",
    lag_kind: e.lagKind ?? "unknown"
  };
  IEe(e.metricsService, "glass.cloud_agent.stream_ui.stall_repair.attempted", t), fae(e.metricsService, "glass.cloud_agent.stream_ui.stall_repair.pending_depth", e.pendingDepth, t);
}