function KDw(t) {
  if (t.agentLoadState === "error") return {
    kind: "unavailable",
    reason: "load-error"
  };
  if (t.agentLoadState === "loading") return {
    kind: "loading"
  };
  switch (t.machineReachabilityStatus) {
    case "private-worker":
      return {
        kind: "file-only"
      };
    case "unreachable":
    case "forbidden":
      return {
        kind: "unavailable",
        reason: t.machineReachabilityStatus
      };
    case "loading":
      return {
        kind: "loading"
      };
    case "reachable":
    case "preparing":
      return t.hasAgentWorkspace ? {
        kind: "live"
      } : {
        kind: "loading"
      };
    default:
      return t.machineReachabilityStatus;
  }
}
function YDw({
  requestId: t,
  deletion: e,
  reachability: n
}) {
  return t === void 0 || e?.requestId !== t || e.reachability !== n ? "read" : n === "preparing" ? "awaiting-machine" : "missing";
}
function XDw({
  bcId: t,
  path: e,
  folders: n
}) {
  if (!Cd.isAbsolute(e)) {
    const s = tdl({
      bcId: t,
      relativePath: e
    });
    if (s === void 0) return;
    const o = ndl({
      bcId: t,
      folders: n
    });
    return {
      uri: s,
      treeUri: o.length === 1 ? js(o[0], s.path) : void 0
    };
  }
  const i = Dls({
    bcId: t,
    absolutePath: e
  });
  if (i === void 0) return;
  const r = idl({
    bcId: t,
    folders: n,
    containingPath: e
  });
  return {
    uri: i,
    treeUri: r?.with({
      path: e
    })
  };
}
function QDw(t) {
  return t.treeUri ?? t.uri;
}
function iAv({
  tabPersistenceService: t,
  bcId: e,
  label: n,
  ownerAgentId: i,
  uri: r,
  selection: s
}) {
  const o = rAv({
    bcId: e,
    uri: r
  });
  return o === void 0 ? !1 : t.openAgentFilesTab({
    bcId: e,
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
function ZDw(t, e) {
  if (!(t?.requestId !== e || t.selection === void 0)) return {
    path: t.path,
    requestId: e
  };
}
function rAv({
  bcId: t,
  uri: e
}) {
  if (e.scheme === Mt.vscodeRemote) return pF(e.authority) === t ? e.path : void 0;
  if (e.scheme !== Mt.cursorWorker || e.authority !== t) return;
  const n = Rxi(e);
  if (n === void 0 || Axi(e)) return n;
  const i = tIi(t);
  return i !== void 0 ? Cd.join(i, n) : n;
}
function sAv(t) {
  return t.scheme === Mt.vscodeRemote ? pF(t.authority) : t.scheme === Mt.cursorWorker && wc(t.authority) ? t.authority : void 0;
}
var ptc = L({
  "agent-files-tab-state.js"() {
    "use strict";

    E(), mp(), Yi(), Gl(), Rr(), fVt(), tKt();
  }
});
function zRt(t, e) {
  const n = ap(t),
    i = ap(e);
  return !!(n && i && n === i);
}
function Wye(t) {
  const e = t?.trim();
  if (e) return ap(e);
}
function aEe(t) {
  if (!d1s(t)) return;
  const e = t.slice(Rct.length);
  if (!e) return;
  const n = e.includes(":") ? e.slice(e.indexOf(":") + 1) : e;
  try {
    return decodeURIComponent(n);
  } catch {
    return;
  }
}
function mtc(t) {
  if (!d1s(t)) return;
  const e = t.slice(Rct.length),
    n = e.indexOf(":");
  if (n !== -1) try {
    return decodeURIComponent(e.slice(0, n));
  } catch {
    return;
  }
}
function VRt(t) {
  const e = typeof t.props.prUrl == "string" ? t.props.prUrl : void 0;
  return dN(e ?? aEe(t.id));
}
function O4i(t, e) {
  return t.find(n => {
    if (n.kind !== Ot.Pr || !zRt(VRt(n), e.prUrl)) return !1;
    const i = {
      kind: Ot.Pr,
      props: n.props
    };
    return e.ownerAgentId === void 0 ? !ORl(i) : u1s(i, e.ownerAgentId);
  });
}
var JJt = L({
  "pr-tab-identity.js"() {
    "use strict";

    E(), nS(), rx(), l_(), DX();
  }
});
function JDw(t) {
  const e = t.repoPath?.trim(),
    n = t.branchName?.trim();
  return !e || !n || !t.trackedGitRepos?.length ? !1 : !!t.trackedGitRepos.find(r => r.repoPath === e)?.branches.some(r => r.branchName.trim() === n);
}
function e3w(t) {
  return !t.isCloudAgent && t.hasLinkedPr && t.isAlreadyLinked && !!t.repoPath?.trim() && !!t.branchName?.trim();
}
function t3w(t) {
  return !t.isCloudAgent && t.hasLinkedPr && !t.isAlreadyLinked && !!t.repoPath?.trim() && !!t.branchName?.trim();
}
function n3w(t) {
  const e = t.displayedPrUrl?.trim();
  return !t.isCloudAgent || !e ? !1 : !zRt(e, t.cloudAgentPrUrl);
}
function i3w(t) {
  return !t.prUrl?.trim() || t.mutationDisabledReason?.trim() ? {
    canClose: !1,
    canReopen: !1
  } : t.isMerged === void 0 || t.isClosed === void 0 ? {
    canClose: !1,
    canReopen: !1
  } : t.isMerged ? {
    canClose: !1,
    canReopen: !1
  } : t.isClosed ? {
    canClose: !1,
    canReopen: !0
  } : {
    canClose: !0,
    canReopen: !1
  };
}
function ftc(t) {
  return t.isActive && t.isEditorPanelVisible && t.shouldFetch;
}
function oAv(t) {
  return ftc({
    isActive: t.isActive,
    isEditorPanelVisible: t.isEditorPanelVisible,
    shouldFetch: t.shouldShowCiTab
  });
}
function r3w(t) {
  const e = aEe(t.closedTabId);
  if (!e) return;
  const n = dN(e);
  return n ? t.remainingPrTabs.some(r => r.tabId !== t.closedTabId && zRt(r.identityUrl, n)) ? void 0 : e : void 0;
}
function aAv(t) {
  const e = dN(t.prState?.prUrl);
  return e || dN(t.directPrUrl);
}
function s3w(t) {
  return VRt({
    id: t.tabId,
    props: {
      prUrl: t.propsPrUrl
    }
  }) || dN(t.branchPrUrl);
}
function gtc(t) {
  const e = t.pullRequestState.value;
  if (!(!e || e.type !== "resolved")) return e.value;
}
function lAv(t) {
  const e = t?.value;
  if (!(!e || e.type !== "resolved")) return e.value;
}
function o3w(t) {
  const e = t.branchName?.trim();
  if (!e) return;
  const n = t.repoPath?.trim(),
    i = t.pullRequestStatesSnapshot.filter(r => r.entry.branchName.trim() === e);
  return n ? i.find(r => r.entry.repoPath.trim() === n) ?? i[0] : i[0];
}
function vtc(t) {
  return t.pullRequestStatesSnapshot.length < 2 || !t.branchName?.trim() ? t.primaryState : o3w({
    pullRequestStatesSnapshot: t.pullRequestStatesSnapshot,
    branchName: t.branchName,
    repoPath: t.repoPath
  })?.value ?? Mp.resolved(void 0);
}
function a3w(t, e) {
  return t.ownerAgentId === void 0 || t.ownerAgentId === e || t.sourceAgentId === e;
}
function cAv(t) {
  if (!t) return;
  const e = Date.parse(t);
  return Number.isFinite(e) ? e : void 0;
}
function uAv(t) {
  const e = t.sourceAgentId;
  return e !== void 0 && e !== t.ownerAgentId ? e : void 0;
}
function F4i(t) {
  const e = [],
    n = new Map();
  for (const i of t) {
    const r = Wye(i.prUrl),
      s = n.get(r);
    if (s === void 0) {
      n.set(r, e.length), e.push(i);
      continue;
    }
    const o = e[s];
    if (o === void 0) continue;
    const a = uAv(o) === void 0 ? uAv(i) : void 0,
      l = o.recencyAtMs,
      c = i.recencyAtMs,
      u = c !== void 0 && Number.isFinite(c) && (l === void 0 || !Number.isFinite(l) || l < c) ? c : void 0,
      d = o.createdAtMs === void 0 ? i.createdAtMs : void 0;
    a === void 0 && u === void 0 && d === void 0 || (e[s] = {
      ...o,
      ...(a !== void 0 ? {
        sourceAgentId: a
      } : {}),
      ...(u !== void 0 ? {
        recencyAtMs: u
      } : {}),
      ...(d !== void 0 ? {
        createdAtMs: d
      } : {})
    });
  }
  return e;
}
function SsR(t) {
  return t;
}
function _tc({
  providerState: t,
  projectedState: e
}) {
  return {
    authorLogin: t?.authorLogin?.trim() || void 0,
    baseBranch: t?.baseBranch?.trim() || void 0,
    ciStatus: t?.ciStatus,
    isClosed: e?.isClosed,
    isDraft: e?.isDraft,
    isMerged: e?.isMerged,
    mergeableState: t?.mergeableState,
    prId: t?.prId,
    reviewDecision: t?.reviewDecision,
    stackId: t?.stackId,
    stackParentId: t?.stackParentId,
    stackPosition: t?.stackPosition,
    stackSource: t?.stackSource,
    state: e?.state
  };
}
function d6n(t, e) {
  const n = {
    mergeConflictTarget: btc(t, e),
    ownerAgentId: e,
    prStatusIcon: t.prStatusIcon,
    prTitle: t.prTitle
  };
  return t.kind === "headerSeed" ? {
    ...n,
    prUrl: t.prUrl
  } : {
    ...n,
    branchName: t.branchName,
    ...(t.directPrUrl ? {
      prUrl: t.directPrUrl
    } : {}),
    repoPath: t.repoPath,
    repoUrl: t.repoUrl
  };
}
function btc(t, e) {
  return {
    kind: "agent",
    agentId: t.sourceAgentId ?? e
  };
}
function dAv(t, e) {
  return typeof t != "object" || t === null || !("kind" in t) ? !1 : e.kind === "focused" ? t.kind === "focused" : t.kind === "agent" && "agentId" in t && t.agentId === e.agentId;
}
function hAv(t) {
  return typeof t == "string" && ktc.includes(t);
}
function een(t) {
  return t?.prUrl ? t.isMerged ? "git-merge" : t.isClosed ? "git-pull-request-closed" : t.isDraft ? "git-pull-request-draft" : "git-pull-request" : "git-branch";
}
function B4i(t) {
  switch (t) {
    case "git-pull-request":
      return "git-added";
    case "git-merge":
      return "purple";
    case "git-pull-request-closed":
      return "git-removed";
    case "git-pull-request-draft":
    case "git-branch":
      return;
    default:
      return t;
  }
}
function qPs(t, e) {
  if (!t || !e) return t;
  const n = dN(t.prUrl) ?? t.prUrl ?? "";
  return J2i(t, e(n));
}
function ytc(t, e, n, i, r) {
  const s = r?.sourceAgentId ?? n,
    o = [];
  for (const a of t) {
    const l = dN(d3w(a));
    if (!l) continue;
    const c = sV(l);
    if (!c) continue;
    const u = a.branchName?.trim() ?? "",
      d = gtc(a),
      h = qPs(d, i);
    o.push({
      kind: "entry",
      branchName: u,
      sourceAgentId: s,
      ownerAgentId: n,
      repoPath: a.repoPath,
      repoUrl: a.repoUrl,
      tabId: ZXt(l, n),
      label: `PR #${c}`,
      prTitle: d?.title?.trim() || void 0,
      prStatusIcon: een(h),
      prUrl: l,
      recencyAtMs: h?.recencyAtMs,
      createdAtMs: cAv(d?.createdAt),
      status: _tc({
        providerState: d,
        projectedState: h
      })
    });
  }
  return F4i(o);
}
function pAv(t, e, n) {
  const i = [];
  for (const r of t) {
    const s = dN(r.prUrl);
    if (!s) continue;
    const o = sV(s);
    if (!o) continue;
    const a = r.workerBcId ?? e,
      l = n?.(s),
      c = l3w(r, s),
      u = l ? J2i(c, l) : c,
      d = r.richStatus?.title?.trim() || void 0,
      h = (l?.kind === "known" || l?.kind === "stale") && l.title?.trim() || d;
    i.push({
      kind: "entry",
      branchName: r.branchName.trim(),
      directPrUrl: s,
      sourceAgentId: a,
      ownerAgentId: e,
      repoPath: "",
      repoUrl: r.repoUrl,
      tabId: ZXt(s, e),
      label: `PR #${o}`,
      prTitle: h,
      prStatusIcon: een(u),
      prUrl: s,
      recencyAtMs: u.recencyAtMs,
      createdAtMs: cAv(u.createdAt),
      status: _tc({
        providerState: u,
        projectedState: u
      })
    });
  }
  return F4i(i);
}
function l3w(t, e) {
  return {
    prUrl: e,
    repoUrl: t.repoUrl,
    branchName: t.branchName.trim(),
    baseBranch: "",
    diffs: [],
    ...t.richStatus,
    ...c3w(t.prStatus)
  };
}
function c3w(t) {
  switch (t) {
    case nie.PR_STATUS_OPEN:
      return {
        isClosed: !1,
        isDraft: !1,
        isMerged: !1,
        state: "open"
      };
    case nie.PR_STATUS_DRAFT:
      return {
        isClosed: !1,
        isDraft: !0,
        isMerged: !1,
        state: "open"
      };
    case nie.PR_STATUS_MERGED:
      return {
        isClosed: !0,
        isDraft: !1,
        isMerged: !0,
        state: "merged"
      };
    case nie.PR_STATUS_CLOSED:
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
function u3w(t) {
  const {
    previous: e,
    fresh: n,
    pullRequestEntries: i,
    forceAcceptFresh: r
  } = t;
  if (r || e.length === 0) return {
    descriptors: n,
    pendingStaleDrop: !1
  };
  const s = h => Wye(h.prUrl),
    o = new Set(n.map(s));
  if (e.filter(h => !o.has(s(h))).length === 0) return {
    descriptors: n,
    pendingStaleDrop: !1
  };
  if (!(i.some(h => {
    const p = h.pullRequestState.value;
    return !p || p.type !== "resolved";
  }) || n.length < e.length)) return {
    descriptors: n,
    pendingStaleDrop: !1
  };
  const u = new Set(e.map(s)),
    d = new Map(n.map(h => [s(h), h]));
  return {
    descriptors: [...e.map(h => d.get(s(h)) ?? h), ...n.filter(h => !u.has(s(h)))],
    pendingStaleDrop: !0
  };
}
function d3w(t) {
  return gtc(t)?.prUrl?.trim();
}
function mAv(t) {
  const e = [];
  for (const n of t) {
    const i = dN(gtc(n)?.prUrl);
    i && e.push(i);
  }
  return e;
}
function h3w(t) {
  const e = [];
  for (const n of t) {
    const i = dN(lAv(n)?.prUrl);
    i && e.push(i);
  }
  return e;
}
function p3w(t) {
  const e = dN(t.headerPrUrl);
  if (!e) return;
  const n = sV(e);
  if (!n) return;
  const i = t.getLifecycle?.(e),
    r = (i?.kind === "known" || i?.kind === "stale") && i.title?.trim() || void 0;
  return {
    kind: "headerSeed",
    tabId: ZXt(e, t.ownerAgentId),
    label: `PR #${n}`,
    sourceAgentId: t.ownerAgentId,
    ownerAgentId: t.ownerAgentId,
    prTitle: r,
    prStatusIcon: eZt(i)?.name ?? "git-pull-request",
    prUrl: e
  };
}
var Stc,
  ktc,
  tK = L({
    "per-branch-pr-tabs.js"() {
      "use strict";

      E(), Hu(), xlt(), zo(), Ug(), wKe(), rx(), JJt(), JJt(), Stc = ["authorLogin", "baseBranch", "ciStatus", "isClosed", "isDraft", "isMerged", "mergeableState", "prId", "reviewDecision", "stackId", "stackParentId", "stackPosition", "stackSource", "state"], ktc = ["git-branch", "git-merge", "git-pull-request", "git-pull-request-closed", "git-pull-request-draft"];
    }
  });
function fAv(t) {
  const e = t.trim();
  if (e.length < 2) return e;
  const n = e[0],
    i = e[e.length - 1];
  return n === i && kAv.has(n) ? e.slice(1, -1).trim() : e;
}
function gAv(t) {
  const e = SAv.exec(t);
  return e ? e[1] : t;
}
function m3w(t) {
  return fAv(t.trim());
}
function vAv(t) {
  const e = gAv(fAv(t));
  return JCt(e)?.id;
}
function f3w(t) {
  if (t.scheme === Mt.vscodeTerminal) try {
    return dDn(t).instanceId;
  } catch {
    return;
  }
  return vAv(t.path);
}
function _Av(t) {
  return {
    agentStorePathResolutionService: t.get(kxi),
    pathService: t.get(r9),
    composerPlanService: t.get(o2n),
    planStorageService: t.get(vRi),
    workspaceFilePathResolution: T3n(t)
  };
}
function g3w(t) {
  return {
    agentStorePathResolutionService: HO(kxi),
    pathService: dg(t, r9),
    composerPlanService: dg(t, o2n),
    planStorageService: dg(t, vRi),
    workspaceFilePathResolution: {
      fileService: dg(t, a_),
      workspaceContextService: dg(t, J_),
      instantiationService: dg(t, _n)
    }
  };
}
async function zPs(t, e, n) {
  const {
      agentStorePathResolutionService: i,
      pathService: r,
      composerPlanService: s,
      planStorageService: o,
      workspaceFilePathResolution: a
    } = e,
    l = a.workspaceContextService.getWorkspace(),
    c = n?.ownerAgentId,
    u = n?.syncCitedStoreFile !== !1,
    d = c !== void 0 && wc(c) ? S4l({
      ownerAgentId: c,
      workspaceRootPath: l.folders[0]?.uri.path
    }) : void 0;
  let h,
    p = !1,
    f;
  if ("uri" in t) {
    if (t.missingFile === !0) return v3w(t, r.defaultUriScheme);
    const b = f3w(t.uri);
    if (b !== void 0) return bAv(b, t.uri.scheme === Mt.vscodeTerminal ? void 0 : t.uri, a);
    const y = await _3w(t.uri, l.folders, a.fileService);
    if (Axi(y)) {
      const S = await dAt(a.fileService, y);
      if (S === void 0) return {
        kind: "noop"
      };
      if (S === "directory") return U4i(y, a);
      h = y, p = !0;
    } else {
      const S = await i.resolveFileUri({
        path: y.path,
        ownerAgentId: c,
        sync: u
      });
      if (S.status === "ready") h = S.uri;else if (S.status === "unmapped") {
        const k = await dAt(a.fileService, y);
        if (k === "directory") return U4i(y, a);
        if (k === void 0) return yAv(y.path);
        h = y, p = !0;
      } else h = y, p = t.verifiedFile === !0;
    }
  } else {
    const b = m3w(t.path);
    if (!b) return {
      kind: "noop"
    };
    const y = vAv(b);
    if (y !== void 0) return bAv(y, a.workspaceContextService.resolveRelativePath(gAv(b)), a);
    const S = await i.resolveFileUri({
      path: b,
      ownerAgentId: c,
      sync: u
    });
    if (S.status === "ready") return {
      kind: "file",
      uri: S.uri,
      selection: t.selection,
      editorType: t.editorType,
      targetIndex: t.targetIndex
    };
    S.status === "unmapped" && (f = b);
    const k = a.workspaceContextService.resolveRelativePath(b),
      w = await Dws(k, a.workspaceContextService, r, {
        sourceDirectory: d
      });
    if (w?.kind === "bundle") return {
      kind: "canvas",
      canvasPath: w.canvasPath,
      sourceResource: w.sourceResource,
      scopeToActiveAgent: !0
    };
    const T = /[\\/]$/u.test(b) ? void 0 : await dAt(a.fileService, k);
    if (T === "directory" && k.path !== "/") return U4i(k, a);
    if (T === "file") h = k, p = !0;else {
      const I = await b3w(b, r, a);
      if (I && I.path !== "/") return U4i(I, a);
      h = await vOl(b, a), p = h !== void 0;
    }
  }
  if (!h || h.path === "/") return f === void 0 ? {
    kind: "noop"
  } : yAv(f);
  const g = await y3w(h, r, s, o, n?.registerExistingPlan !== !1);
  if (g === "unregistered") return {
    kind: "noop"
  };
  if (g !== void 0) return {
    kind: "plan",
    planRedirect: g
  };
  const _ = await Dws(h, a.workspaceContextService, r, {
    sourceDirectory: d
  });
  return _ !== void 0 ? {
    kind: "canvas",
    canvasPath: _.canvasPath,
    sourceResource: _.sourceResource,
    ...(_.kind === "bundle" ? {
      scopeToActiveAgent: !0
    } : {})
  } : !p && (await gOl(a.fileService, h)) ? U4i(h, a) : {
    kind: "file",
    uri: h,
    selection: t.selection,
    editorType: t.editorType,
    targetIndex: t.targetIndex
  };
}
function v3w(t, e) {
  return t.uri.scheme !== e ? {
    kind: "noop"
  } : {
    kind: "file",
    uri: t.uri.with({
      scheme: Mt.untitled
    }),
    selection: t.selection,
    editorType: t.editorType,
    targetIndex: t.targetIndex
  };
}
async function bAv(t, e, n) {
  const i = e !== void 0 && (await dAt(n.fileService, e)) === "file" ? e : void 0;
  return {
    kind: "terminal",
    terminalId: t,
    ...(i ? {
      transcriptUri: i
    } : {})
  };
}
async function _3w(t, e, n) {
  const i = t.scheme === Mt.cursorWorker ? Rxi(t) : void 0;
  if (i === void 0) return t;
  const r = Axi(t),
    s = ndl({
      bcId: t.authority,
      folders: e.map(c => c.uri)
    }),
    o = r ? idl({
      bcId: t.authority,
      folders: s,
      containingPath: i
    }) : s.length === 1 ? s[0] : void 0;
  if (!o) return t;
  const a = r ? o.with({
    path: i
  }) : js(o, i);
  return (await dAt(n, a)) === void 0 ? t : a;
}
function yAv(t) {
  return Kyf(t) ? {
    kind: "unavailable-store-file",
    path: t
  } : {
    kind: "noop"
  };
}
function U4i(t, e) {
  return {
    kind: "directory",
    uri: t,
    insideWorkspace: e.workspaceContextService.isInsideWorkspace(t)
  };
}
async function b3w(t, e, n) {
  const i = await kMg(t, n);
  if (i) return i;
  const r = await e.userHome(),
    s = r.scheme === Mt.file ? r.fsPath : r.path,
    o = S0i(t, s);
  if (o !== t) return kMg(o, n);
}
async function y3w(t, e, n, i, r) {
  const s = await e.userHome(),
    o = fbe(s);
  if (!hX(t, o)) return;
  let l = await n.getRegistryEntry(t);
  if (!l) {
    if (!r) return "unregistered";
    try {
      l = await i.registerExistingPlan(t);
    } catch {
      return;
    }
  }
  return {
    planId: l.id,
    title: l.name
  };
}
var SAv,
  kAv,
  VPs = L({
    "openFileInStableTabRouting.js"() {
      "use strict";

      E(), q$(), zo(), mp(), jx(), Yi(), Rr(), kt(), YQt(), vds(), fvl(), BB(), zNi(), Ixt(), Bbe(), tKt(), vv(), Sd(), WO(), SAv = /^(.*?\.txt)(?::\d+){1,2}$/iu, kAv = new Set(['"', "'", "`"]);
    }
  });
function wAv(t) {
  return t in TAv;
}
function CAv(t) {
  return t.type === "activateCloudAgentRequested" || t.type === "editorPanelNewTabMenuRequested" || t.type === "newProjectSubagentRequested" || t.type === "newProjectRequested" || t.type === "newAgentWithCloudTargetRequested" || t.type === "newAgentWithWorkspaceTargetRequested" || t.type === "newAgentRequested" || t.type === "revealFolderInFileTreeRequested" ? !0 : t.type === "sidebarActionRequested" && t.payload?.actionId === "automations" && t.payload.automationsNavigation !== void 0;
}
var TAv,
  EAv = L({
    "glass-command-bridge-service.types.js"() {
      "use strict";

      E(), TAv = {
        workspaceSearchRequested: !0,
        workspaceSearchNextResultRequested: !0,
        workspaceSearchPreviousResultRequested: !0,
        fileTreeSidebarModeToggleRequested: !0
      };
    }
  });
function IAv(t, e, n) {
  const i = t.getActiveAgentId(),
    r = i ? e.getAgentHeader(i)?.environment.value.id : void 0,
    s = n.getWorkspace().id;
  return r ?? (s !== eI.id ? s : void 0);
}
var xAv,
  AAv,
  ll,
  KPs,
  Dw = L({
    "glass-command-bridge-service.js"() {
      "use strict";

      E(), Ns(), qt(), Ve(), Un(), kt(), glt(), ul(), gv(), Sd(), EAv(), xAv = 10, AAv = 300, ll = nTe, KPs = class extends at {
        constructor(t, e, n) {
          super(), this._activeAgentService = t, this._agentRepositoryService = e, this._workspaceContextService = n, this._onEmitted = this._register(new Ze({
            leakWarningThreshold: AAv,
            leakWarningName: "glassCommandBridge"
          })), this._deferredEnvelopes = new Map(), this._deferredEvents = new Map();
        }
        emit(t) {
          if (wAv(t.type)) {
            const e = this._resolveTargetEnvelope();
            this._deferredEnvelopes.set(t.type, e), this._onEmitted.fire({
              event: t,
              envelope: e
            });
            return;
          }
          CAv(t) && this._addDeferredEvent(t), this._onEmitted.fire({
            event: t
          });
        }
        onEmitted(t, e) {
          return this._onEmitted.event(({
            event: n
          }) => {
            this._isEventOfType(n, t) && e(n.payload);
          });
        }
        getDeferredEnvelope(t) {
          return this._deferredEnvelopes.get(t);
        }
        clearDeferred(t) {
          this._deferredEnvelopes.delete(t);
        }
        getDeferredEvent(t, e) {
          const n = this._deferredEvents.get(t);
          if (!(n === void 0 || n.length === 0)) return e === void 0 ? n[0] : n.find(e);
        }
        clearDeferredEvent(t, e) {
          if (e === void 0) {
            this._deferredEvents.delete(t);
            return;
          }
          const n = this._deferredEvents.get(t);
          if (n === void 0) return;
          const i = n.filter(r => r !== e);
          if (i.length === 0) {
            this._deferredEvents.delete(t);
            return;
          }
          this._deferredEvents.set(t, i);
        }
        onEmittedInternal(t) {
          return this._onEmitted.event(t);
        }
        _resolveTargetEnvelope() {
          const e = this._activeAgentService.getActiveAgentId() ?? void 0,
            n = IAv(this._activeAgentService, this._agentRepositoryService, this._workspaceContextService);
          return {
            requestId: Ut.crypto.randomUUID(),
            targetWorkspaceId: n,
            targetAgentId: e
          };
        }
        _isEventOfType(t, e) {
          return t.type === e;
        }
        _addDeferredEvent(t) {
          const e = this._deferredEvents.get(t.type) ?? [];
          if (e.push(t), e.length > xAv) {
            const n = e.shift();
            this._resolveDeferredEventAsUnhandled(n);
          }
          this._deferredEvents.set(t.type, e);
        }
        _resolveDeferredEventAsUnhandled(t) {
          t?.type === "sidebarActionRequested" && t.payload.actionId === "automations" && t.payload.onAutomationsNavigationHandled?.(!1);
        }
      }, KPs = Ae([F(0, Jp), F(1, oa), F(2, J_)], KPs), Cn(ll, KPs, 1, 1);
    }
  }),
  FDe = L({
    "pr-query-keys.js"() {
      "use strict";

      E(), h$g();
    }
  });
function S3w({
  prRepositoryService: t,
  prUrl: e
}) {
  const n = e.trim();
  n && (t.getPullRequestMetadataBatch([n]).catch(() => {}), G1.prefetchQuery({
    queryKey: Bk.commits(n),
    queryFn: () => t.getPullRequestCommits(n),
    retry: !1
  }).catch(() => {}));
}
var k3w = L({
  "pr-query-prefetch.js"() {
    "use strict";

    E(), Ame(), FDe();
  }
});
function wtc(t) {
  return t.userPrivacyModeRawEnum() === uu.NO_STORAGE;
}
function w3w(t, e) {
  return (t ?? !1) || wtc(e);
}
var Ctc = L({
  "browser-tab-privacy.js"() {
    "use strict";

    E(), aI();
  }
});
function C3w(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return !1;
  }
  return QXa(e.hostname) && lI(t) !== void 0;
}
function T3w(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return !1;
  }
  return e.protocol === "https:" && e.port === "" && e.username === "" && e.password === "" && ZXa(e.hostname) && lI(t) !== void 0;
}
function YPs(t) {
  const e = t ? cg(t) : void 0;
  return dQa(e || t)?.toLowerCase();
}
function E3w(t) {
  const e = new Set();
  if (!t) return e;
  const n = lI(t);
  if (n) {
    for (const r of JXa(n)) {
      const s = YPs(r);
      s && e.add(s);
    }
    return e;
  }
  const i = YPs(rTt(t));
  return i && e.add(i), e;
}
function I3w(t) {
  const e = new Set();
  for (const n of t.pullRequestEntries) {
    const i = YPs(n.repoUrl);
    i && e.add(i);
  }
  return e;
}
function x3w(t) {
  return t.hasFetchedInitial && t.gitRepoFetchedAuthEpoch !== null && t.gitRepoFetchedAuthEpoch === t.gitRepoAuthEpoch ? "complete" : "partial";
}
function A3w(t) {
  const e = x3w(t.data),
    n = new Set();
  for (const i of pMe(t.data, {
    includeGitRepoProjects: e === "complete"
  })) {
    const r = YPs(wYt(i));
    r && n.add(r);
  }
  return {
    repoKeys: n,
    coverage: e
  };
}
function R3w(t) {
  if (t.forceExternal) return {
    intercept: !1,
    reason: "force_external",
    requestConnectedRepoWarmup: !1
  };
  const e = E3w(t.canonicalPrUrl);
  if (e.size === 0) return {
    intercept: !1,
    reason: "not_canonical_pr_url",
    requestConnectedRepoWarmup: !1
  };
  for (const n of e) if (t.agentRepoKeys.has(n)) return {
    intercept: !0,
    reason: "agent_repo_match"
  };
  for (const n of e) if (t.connectedRepoKeys.has(n)) return {
    intercept: !0,
    reason: "connected_repo_match"
  };
  return t.arrivedOnCursorReviewHost ? {
    intercept: !0,
    reason: "cursor_review_host"
  } : t.arrivedOnCursorPortalPullRequest === !0 && t.connectedCoverage === "partial" ? {
    intercept: !0,
    reason: "cursor_portal_pull_request"
  } : t.connectedCoverage === "partial" ? {
    intercept: !1,
    reason: "connected_repo_index_partial",
    requestConnectedRepoWarmup: !0
  } : {
    intercept: !1,
    reason: "unsupported_repo",
    requestConnectedRepoWarmup: !1
  };
}
var P3w = L({
  "pr-link-routing-policy.js"() {
    "use strict";

    E(), S_(), n7(), nS(), zo();
  }
});
function Ttc(t, e) {
  try {
    return t.get(e);
  } catch {
    return;
  }
}
function RAv(t, e) {
  let n = [];
  try {
    var i = [];
    try {
      n = DAv(i, t.agentRepositoryService?.getAgent(e.ownerAgentId))?.pullRequestStates.value ?? [];
    } catch (l) {
      var r = l,
        s = !0;
    } finally {
      NAv(i, r, s);
    }
  } catch {}
  const o = t.cloudEnvironmentTemplateService;
  let a = {
    repoKeys: new Set(),
    coverage: "partial"
  };
  try {
    o !== void 0 && (a = A3w({
      data: o.data.value
    }));
  } catch {}
  return {
    decision: R3w({
      canonicalPrUrl: lI(e.prHref)?.canonicalUrl,
      forceExternal: e.forceExternal,
      arrivedOnCursorReviewHost: C3w(e.prHref),
      arrivedOnCursorPortalPullRequest: T3w(e.prHref),
      agentRepoKeys: I3w({
        pullRequestEntries: n
      }),
      connectedRepoKeys: a.repoKeys,
      connectedCoverage: a.coverage
    }),
    cloudEnvironmentTemplateService: o
  };
}
function PAv(t, e, n) {
  if (e.intercept) return;
  if (e.requestConnectedRepoWarmup) {
    t?.refreshGitRepoEnvironmentTemplates().catch(() => {});
    return;
  }
  const i = lI(n);
  e.reason === "unsupported_repo" && i?.provider === "github" && t?.lookUpGitReposMissingFromCatalog([`github.com/${i.owner}/${i.repo}`]);
}
function MAv(t, e) {
  if (lI(e.href)?.canonicalUrl === void 0) return !1;
  let i = e.ownerAgentId;
  try {
    const o = t.glassActiveAgentService?.getActiveAgentId();
    if (i === void 0) {
      if (t.glassActiveAgentService === void 0) return !1;
      i = o ?? uh;
    }
    const a = t.agentRepositoryService;
    a !== void 0 && (i = L9e(i, l => a.getAgentHeader(l), {
      activeAgentId: o
    }));
  } catch {
    if (i === void 0) return !1;
  }
  const {
    decision: r,
    cloudEnvironmentTemplateService: s
  } = RAv(t, {
    ownerAgentId: i,
    prHref: e.href,
    forceExternal: !1
  });
  return PAv(s, r, e.href), r.intercept;
}
function M3w(t, e) {
  return MAv({
    agentRepositoryService: Ttc(t, oa),
    glassActiveAgentService: Ttc(t, Jp),
    cloudEnvironmentTemplateService: Ttc(t, $1)
  }, e);
}
var Etc,
  Itc,
  DAv,
  NAv,
  xtc = L({
    "pr-link-intercept-query.js"() {
      "use strict";

      E(), xS(), ul(), GPs(), gv(), zo(), DX(), P3w(), Etc = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), Itc = t => {
        throw TypeError(t);
      }, DAv = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && Itc("Object expected");
          var i, r;
          n && (i = e[Etc("asyncDispose")]), i === void 0 && (i = e[Etc("dispose")], n && (r = i)), typeof i != "function" && Itc("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, NAv = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      };
    }
  });
function j4i(t) {
  return t.checkFeatureGate("glass_temporary_pr_tabs", {
    disableExposureLog: !1
  });
}
function Atc(t) {
  if (t.tabs.some(t.isTarget)) return {
    kind: "reveal-existing"
  };
  const e = t.tabs.find(t.isTemporary);
  return e === void 0 ? {
    kind: "append"
  } : {
    kind: "replace",
    evictTabId: e.id
  };
}
function D3w(t, e) {
  const n = t.subscribe("tabMoved", ({
      tabId: r
    }) => {
      e.isUserMove() && e.pin(r);
    }),
    i = t.subscribe("tabTransferred", ({
      tabId: r,
      sourceGroupId: s,
      targetGroupId: o
    }) => {
      s !== o && e.isUserMove() && e.pin(r);
    });
  return () => {
    n(), i();
  };
}
function LAv(t, e) {
  return t ? {
    preview: !0,
    onDoubleClick: e
  } : void 0;
}
var h6n = L({
  "temporary-tabs.js"() {
    "use strict";

    E();
  }
});
function N3w(t) {
  const e = sV(t);
  return e ? `PR #${e}` : "Pull Request";
}
function $4i(t, e) {
  t.setEditorPanelVisibilityForAgent(e, !0);
}
function Rtc(t, e) {
  const n = t.getAgentHeader(e)?.name.value.trim();
  return n && n !== wG ? n : void 0;
}
function L3w(t) {
  if (!t) return;
  const e = t.startLineNumber,
    n = t.startColumn,
    i = t.endLineNumber ?? t.startLineNumber,
    r = t.endColumn ?? t.startColumn;
  return {
    startLineNumber: e,
    startColumn: n,
    endLineNumber: i,
    endColumn: r
  };
}
function O3w(t) {
  if (!Otc.has(t.scheme)) return {
    uri: t
  };
  const e = A8t(t);
  return {
    uri: e.uri,
    selection: L3w(e.selection)
  };
}
function F3w(t) {
  return {
    layoutService: t.get(Mw),
    tabPersistenceService: t.get($Ve),
    commandBridgeService: t.get(ll),
    workspacesService: t.get(SU),
    cursorAuthenticationService: t.get(ts),
    commandService: t.get(iu),
    agentRepositoryService: t.get(oa)
  };
}
function B3w(t) {
  return {
    layoutService: HO(Mw),
    tabPersistenceService: dg(t, $Ve),
    commandBridgeService: HO(ll),
    workspacesService: dg(t, SU),
    cursorAuthenticationService: HO(ts),
    commandService: dg(t, iu),
    agentRepositoryService: HO(oa)
  };
}
function U3w(t) {
  return t.scheme === Mt.file || t.scheme === Mt.vscodeRemote;
}
function H4i(t, e) {
  const n = sAv(t);
  return n !== void 0 && n !== e && e !== uh ? n : void 0;
}
function Ptc(t, e) {
  return {
    path: Rxi(t) ?? t.path,
    agentName: e ?? "the agent"
  };
}
async function OAv(t, e, n, i) {
  if (e.kind !== "file" || t.layoutService.getSnapshot().editorPanelDisallowed) return;
  const r = H4i(e.uri, n),
    s = r === void 0 ? void 0 : rAv({
      bcId: r,
      uri: e.uri
    });
  if (r === void 0 || s === void 0) return;
  await new Promise(a => sT(Ut, a));
  const {
    tabPersistenceService: o
  } = t;
  if (o.isLatestEditorPanelOpen(n, i)) return o.isAgentFileShown({
    bcId: r,
    ownerAgentId: n,
    path: s
  }) ? void 0 : Ptc(e.uri, Rtc(t.agentRepositoryService, r));
}
function FAv(t, e, n, i, r) {
  return ("uri" in e && H4i(e.uri, i) !== void 0 || n.kind === "file" && H4i(n.uri, i) !== void 0) && !t.tabPersistenceService.isLatestEditorPanelOpen(i, r);
}
async function BAv(t, e, n, i) {
  let r;
  const s = $l(() => {
      r = t.notify({
        severity: ii.Info,
        message: e,
        progress: {
          infinite: !0
        }
      });
    }, qAv),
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
function UAv(t, e, n) {
  return {
    onDidBeginOpen: t.onDidBeginEditorPanelOpen,
    isOvertaken: () => !t.isLatestEditorPanelOpen(e, n)
  };
}
function jAv(t, e, n) {
  if ("path" in e) return `Opening ${e.path}\u2026`;
  const i = n === void 0 ? void 0 : H4i(e.uri, n);
  return i === void 0 ? `Opening ${e.uri.scheme === Mt.file ? e.uri.fsPath : e.uri.path}\u2026` : T0w(Ptc(e.uri, Rtc(t.agentRepositoryService, i)));
}