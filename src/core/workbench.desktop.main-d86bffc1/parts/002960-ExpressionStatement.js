cMt.DEV_SCM_ERROR_NOTIFICATION_THROTTLE_MS = 15e3, cMt._DEV_RATE_LIMIT_SIMULATED_READ_OPERATIONS = new Set(["batchGetPullRequests", "batchGetPullRequestStatus", "getPullRequest", "getPullRequestDiff", "getPullRequestFileContents", "getBranchComparison", "getPullRequestChecks", "getPullRequestCheckLogExcerpt", "getSCMPullRequestCommits", "getSCMPullRequestTimelineEvents", "getPullRequestCodeowners"]), cMt = re([C(0, wt), C(1, Exm), C(2, mae), C(3, _n), C(4, pi), C(5, D1), C(6, Gn), C(7, A1)], cMt), un(xxm, cMt, 1, 1), WTt(), I(), vEe(), QG(), Il(), nzt(), _yp(), eh(), sE(), I1(), gst(), wo(), Ks(), I(), A_(), hi(), ga(), Ui(), bQi(), nzt();
function osk({
  tabPersistenceService: e,
  bcId: t,
  label: n,
  ownerAgentId: i,
  uri: r,
  selection: s
}) {
  const o = Axm({
    bcId: t,
    uri: r
  });
  return o === void 0 ? !1 : e.openAgentFilesTab({
    bcId: t,
    label: n,
    ownerAgentId: i,
    file: {
      path: o,
      ...(s ? {
        selection: s
      } : {})
    }
  });
}
function Axm({
  bcId: e,
  uri: t
}) {
  if (t.scheme === ft.vscodeRemote) return aG(t.authority) === e ? t.path : void 0;
  if (t.scheme !== ft.cursorWorker || t.authority !== e) return;
  const n = OEo(t);
  if (n === void 0 || K5n(t)) return n;
  const i = PBn(e);
  return i !== void 0 ? su.join(i, n) : n;
}
function ask(e) {
  return e.scheme === ft.vscodeRemote ? aG(e.authority) : e.scheme === ft.cursorWorker && Im(e.authority) ? e.authority : void 0;
}
I(), Rp(), dYt(), Il(), L1(), I(), N2();
function OCa(e, t) {
  const n = Sw(e),
    i = Sw(t);
  return !!(n && i && n === i);
}
function csk(e) {
  const t = e?.trim();
  if (t) return Sw(t);
}
function lsk(e) {
  if (!AoS(e)) return;
  const t = e.slice(gwr.length);
  if (!t) return;
  const n = t.includes(":") ? t.slice(t.indexOf(":") + 1) : t;
  try {
    return decodeURIComponent(n);
  } catch {
    return;
  }
}
function usk(e) {
  const t = typeof e.props.prUrl == "string" ? e.props.prUrl : void 0;
  return FVn(t ?? lsk(e.id));
}
function dsk(e, t) {
  return e.find(n => {
    if (n.kind !== B1.Pr || !OCa(usk(n), t.prUrl)) return !1;
    const i = {
      kind: B1.Pr,
      props: n.props
    };
    return t.ownerAgentId === void 0 ? !Trm(i) : EoS(i, t.ownerAgentId);
  });
}
function Rxm(e) {
  const t = e.pullRequestState.value;
  if (!(!t || t.type !== "resolved")) return t.value;
}
function Mxm(e) {
  if (!e) return;
  const t = Date.parse(e);
  return Number.isFinite(t) ? t : void 0;
}
function Dxm(e) {
  const t = e.sourceAgentId;
  return t !== void 0 && t !== e.ownerAgentId ? t : void 0;
}
function FCa(e) {
  const t = [],
    n = new Map();
  for (const i of e) {
    const r = csk(i.prUrl),
      s = n.get(r);
    if (s === void 0) {
      n.set(r, t.length), t.push(i);
      continue;
    }
    const o = t[s];
    if (o === void 0) continue;
    const a = Dxm(o) === void 0 ? Dxm(i) : void 0,
      c = o.recencyAtMs,
      l = i.recencyAtMs,
      u = l !== void 0 && Number.isFinite(l) && (c === void 0 || !Number.isFinite(c) || c < l) ? l : void 0,
      h = o.createdAtMs === void 0 ? i.createdAtMs : void 0;
    a === void 0 && u === void 0 && h === void 0 || (t[s] = {
      ...o,
      ...(a !== void 0 ? {
        sourceAgentId: a
      } : {}),
      ...(u !== void 0 ? {
        recencyAtMs: u
      } : {}),
      ...(h !== void 0 ? {
        createdAtMs: h
      } : {})
    });
  }
  return t;
}
var IAC = ["authorLogin", "baseBranch", "ciStatus", "isClosed", "isDraft", "isMerged", "mergeableState", "prId", "reviewDecision", "stackId", "stackParentId", "stackPosition", "stackSource", "state"];
function xAC(e) {
  return e;
}
function Pxm({
  providerState: e,
  projectedState: t
}) {
  return {
    authorLogin: e?.authorLogin?.trim() || void 0,
    baseBranch: e?.baseBranch?.trim() || void 0,
    ciStatus: e?.ciStatus,
    isClosed: t?.isClosed,
    isDraft: t?.isDraft,
    isMerged: t?.isMerged,
    mergeableState: e?.mergeableState,
    prId: e?.prId,
    reviewDecision: e?.reviewDecision,
    stackId: e?.stackId,
    stackParentId: e?.stackParentId,
    stackPosition: e?.stackPosition,
    stackSource: e?.stackSource,
    state: t?.state
  };
}
function hsk(e, t) {
  const n = {
    mergeConflictTarget: psk(e, t),
    ownerAgentId: t,
    prStatusIcon: e.prStatusIcon,
    prTitle: e.prTitle
  };
  return e.kind === "headerSeed" ? {
    ...n,
    prUrl: e.prUrl
  } : {
    ...n,
    branchName: e.branchName,
    ...(e.directPrUrl ? {
      prUrl: e.directPrUrl
    } : {}),
    repoPath: e.repoPath,
    repoUrl: e.repoUrl
  };
}
function psk(e, t) {
  return {
    kind: "agent",
    agentId: e.sourceAgentId ?? t
  };
}
function Lxm(e) {
  return e?.prUrl ? e.isMerged ? "git-merge" : e.isClosed ? "git-pull-request-closed" : e.isDraft ? "git-pull-request-draft" : "git-pull-request" : "git-branch";
}
function msk(e, t) {
  if (!e || !t) return e;
  const n = FVn(e.prUrl) ?? e.prUrl ?? "";
  return Ijh(e, t(n));
}
function gsk(e, t, n, i, r) {
  const s = r?.sourceAgentId ?? n,
    o = [];
  for (const a of e) {
    const c = FVn(bsk(a));
    if (!c) continue;
    const l = xzi(c);
    if (!l) continue;
    const u = a.branchName?.trim() ?? "",
      h = Rxm(a),
      p = msk(h, i);
    o.push({
      kind: "entry",
      branchName: u,
      sourceAgentId: s,
      ownerAgentId: n,
      repoPath: a.repoPath,
      repoUrl: a.repoUrl,
      tabId: Uca(c, n),
      label: `PR #${l}`,
      prTitle: h?.title?.trim() || void 0,
      prStatusIcon: Lxm(p),
      prUrl: c,
      recencyAtMs: p?.recencyAtMs,
      createdAtMs: Mxm(h?.createdAt),
      status: Pxm({
        providerState: h,
        projectedState: p
      })
    });
  }
  return FCa(o);
}
function fsk(e, t, n) {
  const i = [];
  for (const r of e) {
    const s = FVn(r.prUrl);
    if (!s) continue;
    const o = xzi(s);
    if (!o) continue;
    const a = r.workerBcId ?? t,
      c = n?.(s),
      l = vsk(r, s),
      u = c ? Ijh(l, c) : l,
      h = r.richStatus?.title?.trim() || void 0,
      p = (c?.kind === "known" || c?.kind === "stale") && c.title?.trim() || h;
    i.push({
      kind: "entry",
      branchName: r.branchName.trim(),
      directPrUrl: s,
      sourceAgentId: a,
      ownerAgentId: t,
      repoPath: "",
      repoUrl: r.repoUrl,
      tabId: Uca(s, t),
      label: `PR #${o}`,
      prTitle: p,
      prStatusIcon: Lxm(u),
      prUrl: s,
      recencyAtMs: u.recencyAtMs,
      createdAtMs: Mxm(u.createdAt),
      status: Pxm({
        providerState: u,
        projectedState: u
      })
    });
  }
  return FCa(i);
}
function vsk(e, t) {
  return {
    prUrl: t,
    repoUrl: e.repoUrl,
    branchName: e.branchName.trim(),
    baseBranch: "",
    diffs: [],
    ...e.richStatus,
    ..._sk(e.prStatus)
  };
}
function _sk(e) {
  switch (e) {
    case Oq.PR_STATUS_OPEN:
      return {
        isClosed: !1,
        isDraft: !1,
        isMerged: !1,
        state: "open"
      };
    case Oq.PR_STATUS_DRAFT:
      return {
        isClosed: !1,
        isDraft: !0,
        isMerged: !1,
        state: "open"
      };
    case Oq.PR_STATUS_MERGED:
      return {
        isClosed: !0,
        isDraft: !1,
        isMerged: !0,
        state: "merged"
      };
    case Oq.PR_STATUS_CLOSED:
      return {
        isClosed: !0,
        isDraft: !1,
        isMerged: !1,
        state: "closed"
      };
    default:
      return {};
  }
}
function bsk(e) {
  return Rxm(e)?.prUrl?.trim();
}
I(), Il(), A_(), aT(), hi(), Ui(), nt(), L7n(), fDo(), RFh(), wF(), VUo(), $Et(), bNe(), nzt();
var ysk = /^(.*?\.txt)(?::\d+){1,2}$/iu,
  Ssk = new Set(['"', "'", "`"]);
function Nxm(e) {
  const t = e.trim();
  if (t.length < 2) return t;
  const n = t[0],
    i = t[t.length - 1];
  return n === i && Ssk.has(n) ? t.slice(1, -1).trim() : t;
}
function Oxm(e) {
  const t = ysk.exec(e);
  return t ? t[1] : e;
}
function ksk(e) {
  return Nxm(e.trim());
}
function Fxm(e) {
  const t = Oxm(Nxm(e));
  return Wtt(t)?.id;
}
function wsk(e) {
  if (e.scheme === ft.vscodeTerminal) try {
    return U8n(e).instanceId;
  } catch {
    return;
  }
  return Fxm(e.path);
}
function Csk(e) {
  return {
    agentStorePathResolutionService: Wye(cEo),
    pathService: dj(e, Poa),
    composerPlanService: dj(e, Air),
    planStorageService: dj(e, mDo),
    workspaceFilePathResolution: {
      fileService: dj(e, Lca),
      workspaceContextService: dj(e, pkr),
      instantiationService: dj(e, wt)
    }
  };
}
async function Tsk(e, t, n) {
  const {
      agentStorePathResolutionService: i,
      pathService: r,
      composerPlanService: s,
      planStorageService: o,
      workspaceFilePathResolution: a
    } = t,
    c = a.workspaceContextService.getWorkspace(),
    l = n?.ownerAgentId,
    u = n?.syncCitedStoreFile !== !1,
    h = l !== void 0 && Im(l) ? B7o({
      ownerAgentId: l,
      workspaceRootPath: c.folders[0]?.uri.path
    }) : void 0;
  let p,
    g = !1,
    f;
  if ("uri" in e) {
    if (e.missingFile === !0) return Esk(e, r.defaultUriScheme);
    const y = wsk(e.uri);
    if (y !== void 0) return Bxm(y, e.uri.scheme === ft.vscodeTerminal ? void 0 : e.uri, a);
    const w = await Isk(e.uri, c.folders, a.fileService);
    if (K5n(w)) {
      const E = await cst(a.fileService, w);
      if (E === void 0) return {
        kind: "noop"
      };
      if (E === "directory") return fXn(w, a);
      p = w, g = !0;
    } else {
      const E = await i.resolveFileUri({
        path: w.path,
        ownerAgentId: l,
        sync: u
      });
      if (E.status === "ready") p = E.uri;else if (E.status === "unmapped") {
        const x = await cst(a.fileService, w);
        if (x === "directory") return fXn(w, a);
        if (x === void 0) return Uxm(w.path);
        p = w, g = !0;
      } else p = w, g = e.verifiedFile === !0;
    }
  } else {
    const y = ksk(e.path);
    if (!y) return {
      kind: "noop"
    };
    const w = Fxm(y);
    if (w !== void 0) return Bxm(w, a.workspaceContextService.resolveRelativePath(Oxm(y)), a);
    const E = await i.resolveFileUri({
      path: y,
      ownerAgentId: l,
      sync: u
    });
    if (E.status === "ready") return {
      kind: "file",
      uri: E.uri,
      selection: e.selection,
      editorType: e.editorType,
      targetIndex: e.targetIndex
    };
    E.status === "unmapped" && (f = y);
    const x = a.workspaceContextService.resolveRelativePath(y),
      A = await Lhr(x, a.workspaceContextService, r, {
        sourceDirectory: h
      });
    if (A?.kind === "bundle") return {
      kind: "canvas",
      canvasPath: A.canvasPath,
      sourceResource: A.sourceResource,
      scopeToActiveAgent: !0
    };
    const M = /[\\/]$/u.test(y) ? void 0 : await cst(a.fileService, x);
    if (M === "directory" && x.path !== "/") return fXn(x, a);
    if (M === "file") p = x, g = !0;else {
      const D = await xsk(y, r, a);
      if (D && D.path !== "/") return fXn(D, a);
      p = await Mup(y, a), g = p !== void 0;
    }
  }
  if (!p || p.path === "/") return f === void 0 ? {
    kind: "noop"
  } : Uxm(f);
  const v = await Ask(p, r, s, o, n?.registerExistingPlan !== !1);
  if (v === "unregistered") return {
    kind: "noop"
  };
  if (v !== void 0) return {
    kind: "plan",
    planRedirect: v
  };
  const b = await Lhr(p, a.workspaceContextService, r, {
    sourceDirectory: h
  });
  return b !== void 0 ? {
    kind: "canvas",
    canvasPath: b.canvasPath,
    sourceResource: b.sourceResource,
    ...(b.kind === "bundle" ? {
      scopeToActiveAgent: !0
    } : {})
  } : !g && (await $Uo(a.fileService, p)) ? fXn(p, a) : {
    kind: "file",
    uri: p,
    selection: e.selection,
    editorType: e.editorType,
    targetIndex: e.targetIndex
  };
}
function Esk(e, t) {
  return e.uri.scheme !== t ? {
    kind: "noop"
  } : {
    kind: "file",
    uri: e.uri.with({
      scheme: ft.untitled
    }),
    selection: e.selection,
    editorType: e.editorType,
    targetIndex: e.targetIndex
  };
}
async function Bxm(e, t, n) {
  const i = t !== void 0 && (await cst(n.fileService, t)) === "file" ? t : void 0;
  return {
    kind: "terminal",
    terminalId: e,
    ...(i ? {
      transcriptUri: i
    } : {})
  };
}
async function Isk(e, t, n) {
  const i = e.scheme === ft.cursorWorker ? OEo(e) : void 0;
  if (i === void 0) return e;
  const r = K5n(e),
    s = YTh({
      bcId: e.authority,
      folders: t.map(l => l.uri)
    }),
    o = r ? XTh({
      bcId: e.authority,
      folders: s,
      containingPath: i
    }) : s.length === 1 ? s[0] : void 0;
  if (!o) return e;
  const a = r ? o.with({
    path: i
  }) : Zr(o, i);
  return (await cst(n, a)) === void 0 ? e : a;
}
function Uxm(e) {
  return eTh(e) ? {
    kind: "unavailable-store-file",
    path: e
  } : {
    kind: "noop"
  };
}
function fXn(e, t) {
  return {
    kind: "directory",
    uri: e,
    insideWorkspace: t.workspaceContextService.isInsideWorkspace(e)
  };
}
async function xsk(e, t, n) {
  const i = await Pup(e, n);
  if (i) return i;
  const r = await t.userHome(),
    s = r.scheme === ft.file ? r.fsPath : r.path,
    o = OXs(e, s);
  if (o !== e) return Pup(o, n);
}
async function Ask(e, t, n, i, r) {
  const s = await t.userHome(),
    o = Loe(s);
  if (!jq(e, o)) return;
  let c = await n.getRegistryEntry(e);
  if (!c) {
    if (!r) return "unregistered";
    try {
      c = await i.registerExistingPlan(e);
    } catch {
      return;
    }
  }
  return {
    planId: c.id,
    title: c.name
  };
}
I(), ro(), Ct(), we(), Mn(), nt(), VNe(), N_(), QG(), I();
var Rsk = {
  workspaceSearchRequested: !0,
  workspaceSearchNextResultRequested: !0,
  workspaceSearchPreviousResultRequested: !0,
  fileTreeSidebarModeToggleRequested: !0
};
function Msk(e) {
  return e in Rsk;
}
function Dsk(e) {
  return e.type === "activateCloudAgentRequested" || e.type === "editorPanelNewTabMenuRequested" || e.type === "newProjectSubagentRequested" || e.type === "newProjectRequested" || e.type === "newAgentWithCloudTargetRequested" || e.type === "newAgentWithWorkspaceTargetRequested" || e.type === "newAgentRequested" || e.type === "revealFolderInFileTreeRequested" ? !0 : e.type === "sidebarActionRequested" && e.payload?.actionId === "automations" && e.payload.automationsNavigation !== void 0;
}
var Psk = 10,
  Lsk = 300;
function Nsk(e, t, n) {
  const i = e.getActiveAgentId(),
    r = i ? t.getAgentHeader(i)?.environment.value.id : void 0,
    s = n.getWorkspace().id;
  return r ?? (s !== p$.id ? s : void 0);
}
var $xm = dae,
  BCa = class extends Ee {
    constructor(e, t, n) {
      super(), this._activeAgentService = e, this._agentRepositoryService = t, this._workspaceContextService = n, this._onEmitted = this._register(new be({
        leakWarningThreshold: Lsk,
        leakWarningName: "glassCommandBridge"
      })), this._deferredEnvelopes = new Map(), this._deferredEvents = new Map();
    }
    emit(e) {
      if (Msk(e.type)) {
        const t = this._resolveTargetEnvelope();
        this._deferredEnvelopes.set(e.type, t), this._onEmitted.fire({
          event: e,
          envelope: t
        });
        return;
      }
      Dsk(e) && this._addDeferredEvent(e), this._onEmitted.fire({
        event: e
      });
    }
    onEmitted(e, t) {
      return this._onEmitted.event(({
        event: n
      }) => {
        this._isEventOfType(n, e) && t(n.payload);
      });
    }
    getDeferredEnvelope(e) {
      return this._deferredEnvelopes.get(e);
    }
    clearDeferred(e) {
      this._deferredEnvelopes.delete(e);
    }
    getDeferredEvent(e, t) {
      const n = this._deferredEvents.get(e);
      if (!(n === void 0 || n.length === 0)) return t === void 0 ? n[0] : n.find(t);
    }
    clearDeferredEvent(e, t) {
      if (t === void 0) {
        this._deferredEvents.delete(e);
        return;
      }
      const n = this._deferredEvents.get(e);
      if (n === void 0) return;
      const i = n.filter(r => r !== t);
      if (i.length === 0) {
        this._deferredEvents.delete(e);
        return;
      }
      this._deferredEvents.set(e, i);
    }
    onEmittedInternal(e) {
      return this._onEmitted.event(e);
    }
    _resolveTargetEnvelope() {
      const t = this._activeAgentService.getActiveAgentId() ?? void 0,
        n = Nsk(this._activeAgentService, this._agentRepositoryService, this._workspaceContextService);
      return {
        requestId: rn.crypto.randomUUID(),
        targetWorkspaceId: n,
        targetAgentId: t
      };
    }
    _isEventOfType(e, t) {
      return e.type === t;
    }
    _addDeferredEvent(e) {
      const t = this._deferredEvents.get(e.type) ?? [];
      if (t.push(e), t.length > Psk) {
        const n = t.shift();
        this._resolveDeferredEventAsUnhandled(n);
      }
      this._deferredEvents.set(e.type, t);
    }
    _resolveDeferredEventAsUnhandled(e) {
      e?.type === "sidebarActionRequested" && e.payload.actionId === "automations" && e.payload.onAutomationsNavigationHandled?.(!1);
    }
  };
BCa = re([C(0, B8), C(1, $f), C(2, pkr)], BCa), un($xm, BCa, 1, 1), I(), I();
function Osk({
  prRepositoryService: e,
  prUrl: t
}) {
  const n = t.trim();
  n && (e.getPullRequestMetadataBatch([n]).catch(() => {}), hAt.prefetchQuery({
    queryKey: ice.commits(n),
    queryFn: () => e.getPullRequestCommits(n),
    retry: !1
  }).catch(() => {}));
}
I(), $I();
function Fsk(e) {
  return e.userPrivacyModeRawEnum() === bl.NO_STORAGE;
}
I(), JNe(), N_(), QG(), Il(), I(), Kw(), RTt(), N2(), Il();
function Bsk(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return nYd(t.hostname) && Fq(e) !== void 0;
}
function Usk(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.protocol === "https:" && t.port === "" && t.username === "" && t.password === "" && Kpo(t.hostname) && Fq(e) !== void 0;
}
function PEr(e) {
  const t = e ? a0(e) : void 0;
  return omo(t || e)?.toLowerCase();
}
function $sk(e) {
  const t = new Set();
  if (!e) return t;
  const n = Fq(e);
  if (n) {
    for (const r of Ypo(n)) {
      const s = PEr(r);
      s && t.add(s);
    }
    return t;
  }
  const i = PEr(RCt(e));
  return i && t.add(i), t;
}
function Hsk(e) {
  const t = new Set();
  for (const n of e.pullRequestEntries) {
    const i = PEr(n.repoUrl);
    i && t.add(i);
  }
  return t;
}
function Wsk(e) {
  return e.hasFetchedInitial && e.gitRepoFetchedAuthEpoch !== null && e.gitRepoFetchedAuthEpoch === e.gitRepoAuthEpoch ? "complete" : "partial";
}
function Gsk(e) {
  const t = Wsk(e.data),
    n = new Set();
  for (const i of xsr(e.data, {
    includeGitRepoProjects: t === "complete"
  })) {
    const r = PEr(k4n(i));
    r && n.add(r);
  }
  return {
    repoKeys: n,
    coverage: t
  };
}
function jsk(e) {
  if (e.forceExternal) return {
    intercept: !1,
    reason: "force_external",
    requestConnectedRepoWarmup: !1
  };
  const t = $sk(e.canonicalPrUrl);
  if (t.size === 0) return {
    intercept: !1,
    reason: "not_canonical_pr_url",
    requestConnectedRepoWarmup: !1
  };
  for (const n of t) if (e.agentRepoKeys.has(n)) return {
    intercept: !0,
    reason: "agent_repo_match"
  };
  for (const n of t) if (e.connectedRepoKeys.has(n)) return {
    intercept: !0,
    reason: "connected_repo_match"
  };
  return e.arrivedOnCursorReviewHost ? {
    intercept: !0,
    reason: "cursor_review_host"
  } : e.arrivedOnCursorPortalPullRequest === !0 && e.connectedCoverage === "partial" ? {
    intercept: !0,
    reason: "cursor_portal_pull_request"
  } : e.connectedCoverage === "partial" ? {
    intercept: !1,
    reason: "connected_repo_index_partial",
    requestConnectedRepoWarmup: !0
  } : {
    intercept: !1,
    reason: "unsupported_repo",
    requestConnectedRepoWarmup: !1
  };
}
var Hxm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Wxm = e => {
    throw TypeError(e);
  },
  Vsk = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Wxm("Object expected");
      var i, r;
      n && (i = t[Hxm("asyncDispose")]), i === void 0 && (i = t[Hxm("dispose")], n && (r = i)), typeof i != "function" && Wxm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  qsk = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  };
function UCa(e, t) {
  try {
    return e.get(t);
  } catch {
    return;
  }
}
function Gxm(e, t) {
  let n = [];
  try {
    var i = [];
    try {
      n = Vsk(i, e.agentRepositoryService?.getAgent(t.ownerAgentId))?.pullRequestStates.value ?? [];
    } catch (c) {
      var r = c,
        s = !0;
    } finally {
      qsk(i, r, s);
    }
  } catch {}
  const o = e.cloudEnvironmentTemplateService;
  let a = {
    repoKeys: new Set(),
    coverage: "partial"
  };
  try {
    o !== void 0 && (a = Gsk({
      data: o.data.value
    }));
  } catch {}
  return {
    decision: jsk({
      canonicalPrUrl: Fq(t.prHref)?.canonicalUrl,
      forceExternal: t.forceExternal,
      arrivedOnCursorReviewHost: Bsk(t.prHref),
      arrivedOnCursorPortalPullRequest: Usk(t.prHref),
      agentRepoKeys: Hsk({
        pullRequestEntries: n
      }),
      connectedRepoKeys: a.repoKeys,
      connectedCoverage: a.coverage
    }),
    cloudEnvironmentTemplateService: o
  };
}
function jxm(e, t, n) {
  if (t.intercept) return;
  if (t.requestConnectedRepoWarmup) {
    e?.refreshGitRepoEnvironmentTemplates().catch(() => {});
    return;
  }
  const i = Fq(n);
  t.reason === "unsupported_repo" && i?.provider === "github" && e?.lookUpGitReposMissingFromCatalog([`github.com/${i.owner}/${i.repo}`]);
}
function zsk(e, t) {
  if (Fq(t.href)?.canonicalUrl === void 0) return !1;
  let i = t.ownerAgentId;
  try {
    const o = e.glassActiveAgentService?.getActiveAgentId();
    if (i === void 0) {
      if (e.glassActiveAgentService === void 0) return !1;
      i = o ?? sne;
    }
    const a = e.agentRepositoryService;
    a !== void 0 && (i = Crm(i, c => a.getAgentHeader(c), {
      activeAgentId: o
    }));
  } catch {
    if (i === void 0) return !1;
  }
  const {
    decision: r,
    cloudEnvironmentTemplateService: s
  } = Gxm(e, {
    ownerAgentId: i,
    prHref: t.href,
    forceExternal: !1
  });
  return jxm(s, r, t.href), r.intercept;
}
function Ksk(e, t) {
  return zsk({
    agentRepositoryService: UCa(e, $f),
    glassActiveAgentService: UCa(e, B8),
    cloudEnvironmentTemplateService: UCa(e, TEe)
  }, t);
}
I();
function Ysk(e) {
  return e.checkFeatureGate("glass_temporary_pr_tabs", {
    disableExposureLog: !1
  });
}
var Vxm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  qxm = e => {
    throw TypeError(e);
  },
  Xsk = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && qxm("Object expected");
      var i, r;
      n && (i = t[Vxm("asyncDispose")]), i === void 0 && (i = t[Vxm("dispose")], n && (r = i)), typeof i != "function" && qxm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  Zsk = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  zxm = new Set([ft.file, ft.untitled, ft.vscodeFileResource, ft.vscodeRemote, ft.vscodeRemoteResource, ft.cursorWorker]),
  Qsk = new Set([...zxm, ft.vscodeTerminal]),
  Jsk = new Set([ft.http, ft.https]);
function eok(e) {
  const t = xzi(e);
  return t ? `PR #${t}` : "Pull Request";
}
function LEr(e, t) {
  e.setEditorPanelVisibilityForAgent(t, !0);
}
function $Ca(e, t) {
  const n = e.getAgentHeader(t)?.name.value.trim();
  return n && n !== n$e ? n : void 0;
}
function tok(e) {
  if (!e) return;
  const t = e.startLineNumber,
    n = e.startColumn,
    i = e.endLineNumber ?? e.startLineNumber,
    r = e.endColumn ?? e.startColumn;
  return {
    startLineNumber: t,
    startColumn: n,
    endLineNumber: i,
    endColumn: r
  };
}
function nok(e) {
  if (!zxm.has(e.scheme)) return {
    uri: e
  };
  const t = avt(e);
  return {
    uri: t.uri,
    selection: tok(t.selection)
  };
}
function iok(e) {
  return {
    layoutService: Wye(koS),
    tabPersistenceService: dj(e, N7n),
    commandBridgeService: Wye($xm),
    workspacesService: dj(e, Cxm),
    cursorAuthenticationService: Wye(Xs),
    commandService: dj(e, mwr),
    agentRepositoryService: Wye($f)
  };
}
function rok(e) {
  return e.scheme === ft.file || e.scheme === ft.vscodeRemote;
}
var sok = 3e3;
function vXn(e, t) {
  const n = ask(e);
  return n !== void 0 && n !== t && t !== sne ? n : void 0;
}
function HCa(e, t) {
  return {
    path: OEo(e) ?? e.path,
    agentName: t ?? "the agent"
  };
}
async function ook(e, t, n, i) {
  if (t.kind !== "file" || e.layoutService.getSnapshot().editorPanelDisallowed) return;
  const r = vXn(t.uri, n),
    s = r === void 0 ? void 0 : Axm({
      bcId: r,
      uri: t.uri
    });
  if (r === void 0 || s === void 0) return;
  await new Promise(a => E_(rn, a));
  const {
    tabPersistenceService: o
  } = e;
  if (o.isLatestEditorPanelOpen(n, i)) return o.isAgentFileShown({
    bcId: r,
    ownerAgentId: n,
    path: s
  }) ? void 0 : HCa(t.uri, $Ca(e.agentRepositoryService, r));
}
function aok(e, t, n, i, r) {
  return ("uri" in t && vXn(t.uri, i) !== void 0 || n.kind === "file" && vXn(n.uri, i) !== void 0) && !e.tabPersistenceService.isLatestEditorPanelOpen(i, r);
}
async function cok(e, t, n, i) {
  let r;
  const s = nl(() => {
      r = e.notify({
        severity: _i.Info,
        message: t,
        progress: {
          infinite: !0
        }
      });
    }, sok),
    o = () => {
      s.dispose(), r?.close(), r = void 0;
    };
  let a;
  try {
    return a = i?.onDidBeginOpen(() => {
      i.isOvertaken() && o();
    }), await n;
  } finally {
    a?.dispose(), o();
  }
}
function lok(e, t, n) {
  return {
    onDidBeginOpen: e.onDidBeginEditorPanelOpen,
    isOvertaken: () => !e.isLatestEditorPanelOpen(t, n)
  };
}
function uok(e, t, n) {
  if ("path" in t) return `Opening ${t.path}\u2026`;
  const i = n === void 0 ? void 0 : vXn(t.uri, n);
  return i === void 0 ? `Opening ${t.uri.scheme === ft.file ? t.uri.fsPath : t.uri.path}\u2026` : Lnb(HCa(t.uri, $Ca(e.agentRepositoryService, i)));
}
function Kxm(e, t, n, i) {
  const {
    layoutService: r,
    tabPersistenceService: s,
    commandBridgeService: o,
    workspacesService: a,
    cursorAuthenticationService: c,
    commandService: l
  } = e;
  switch (t.kind) {
    case "noop":
    case "unavailable-store-file":
      return;
    case "plan":
      s.openPlanTab({
        ...t.planRedirect,
        ownerAgentId: n
      });
      return;
    case "terminal":
      return !s.activateTerminalResource({
        terminalId: t.terminalId
      }) && t.transcriptUri !== void 0 ? Kxm(e, {
        kind: "file",
        uri: t.transcriptUri
      }, n, i) : void 0;
    case "canvas":
      s.createCanvasTab({
        canvasPath: t.canvasPath,
        ...(t.scopeToActiveAgent ? {
          ownerAgentId: n,
          sourceAgentId: n,
          sourceResource: t.sourceResource.toString()
        } : {}),
        ...(i?.splitRightInFullscreen === !0 ? {
          splitRightInFullscreen: !0
        } : {})
      });
      return;
    case "directory":
      if (!t.insideWorkspace) {
        ilm(t.uri) && l.executeCommand(nlm, t.uri);
        return;
      }
      r.getSnapshot().editorPanelDisallowed || (r.setEditorPanelVisibilityForAgent(n, !0), s.activateApp("file", {
        agentId: n
      })), o.emit({
        type: "revealFolderInFileTreeRequested",
        payload: {
          uriString: t.uri.toString(),
          ownerAgentId: n
        }
      });
      return;
    case "file":
      {
        if (r.getSnapshot().editorPanelDisallowed) {
          o.emit({
            type: "openExternalFileInEmptyWorkspaceRequested",
            payload: {
              workspaceIdentifier: p$,
              uri: t.uri.toString(),
              selection: t.selection
            }
          });
          return;
        }
        const u = vXn(t.uri, n);
        if (u !== void 0) {
          const h = $Ca(e.agentRepositoryService, u);
          return osk({
            tabPersistenceService: s,
            bcId: u,
            label: h,
            ownerAgentId: n,
            uri: t.uri,
            selection: t.selection
          }) ? void 0 : HCa(t.uri, h);
        }
        if (s.activateFileTab({
          uriString: t.uri.toString(),
          selection: t.selection,
          editorType: t.editorType,
          ownerAgentId: n,
          ...(t.targetIndex !== void 0 ? {
            targetIndex: t.targetIndex
          } : {}),
          ...(i?.preserveFileTreeSidebar ? {
            preserveFileTreeSidebar: !0
          } : {})
        }), rok(t.uri) && c.userPrivacyModeRawEnum() !== bl.NO_STORAGE) try {
          a.addRecentlyOpened([{
            fileUri: t.uri
          }]).catch(() => {});
        } catch {}
        return;
      }
    default:
      throw new Error("Unexpected Glass open route kind");
  }
}
function dok(e, t) {
  if (e !== void 0) try {
    Osk({
      prRepositoryService: e,
      prUrl: t
    });
  } catch {}
}
function hok(e, t, n, i) {
  const {
      agentRepositoryService: r,
      prLifecycleStore: s
    } = e,
    o = {
      branchName: "",
      mergeConflictTarget: {
        kind: "focused"
      },
      ownerAgentId: t,
      prUrl: i,
      repoPath: ""
    };
  try {
    const u = v => s.getLifecycle(v),
      h = [],
      p = n === t ? [t] : [t, n];
    for (const v of p) {
      var a = [];
      try {
        const b = Xsk(a, r.getAgent(v));
        if (!b) continue;
        h.push(...gsk(b.pullRequestStates.value, 0, t, u, {
          sourceAgentId: v
        }));
      } catch (b) {
        var c = b,
          l = !0;
      } finally {
        Zsk(a, c, l);
      }
    }
    const g = r.getManagerPrs(t);
    g.kind === "ok" && h.push(...fsk(g.rows, t, u));
    const f = FCa(h).find(v => OCa(v.prUrl, i));
    return f ? {
      ...hsk(f, t),
      prUrl: i
    } : o;
  } catch {
    return o;
  }
}