function tHg(t, e = bPn) {
  const n = gBl(t, e),
    i = aZt.indexOf(n);
  return i >= 0 ? i : aZt.length;
}
var vBl = L({
    "agent-status-sort.js"() {
      "use strict";

      E(), Alt(), zO(), eHg();
    }
  }),
  dZt,
  hZt = L({
    "formatters.js"() {
      "use strict";

      E(), i1(), dZt = bds;
    }
  });
function m5(t) {
  return t.type === "privateWorkspace";
}
function z$(t) {
  return t?.type === "repoLessPool";
}
function p7(t) {
  return t?.type === "noRepoCloud";
}
var qG = L({
  "index.js"() {
    "use strict";

    E();
  }
});
function LCs(t) {
  return t.cloudTargetKey ? t.cloudTargetKey : lIi(t);
}
function zG(t) {
  if (t.type !== "workspace" && t.logicalEnvironmentId !== void 0) {
    const e = t.logicalEnvironmentId.trim();
    return /^\d+$/.test(e) ? dAn(`internal:${e}`) : dAn(e);
  }
  if (t.cloudTargetKey) return t.cloudTargetKey;
  if (t.type === "workspace" && t.glassWorktreeMode === "fresh") return `workspace:${t.id.id}:glass-worktree:fresh`;
  if (t.type === "workspace" && t.glassWorktreeMode === "existing" && t.glassWorktreeInfo?.rootPath) return `workspace:${t.id.id}:glass-worktree:existing:${t.glassWorktreeInfo.rootPath}`;
  switch (t.type) {
    case "workspace":
      {
        const e = t.glassWorktreeMode;
        return e === "fresh" ? `workspace:${t.id.id}:worktree:fresh` : e === "existing" && t.glassWorktreeInfo?.rootPath ? `workspace:${t.id.id}:worktree:existing:${t.glassWorktreeInfo.rootPath}` : `workspace:${t.id.id}`;
      }
    case "gitRepo":
      return MCe(t.url);
    case "personal":
      return `${t.type}:${t.id.toString()}`;
    case "privateWorkspace":
      return t.cloudTargetKey;
    case "repoLessPool":
      return t.cloudTargetKey;
    case "noRepoCloud":
      return t.cloudTargetKey;
    default:
      return t;
  }
}
function nHg(t) {
  switch (t.type) {
    case "workspace":
      if (t.glassWorktreeMode === "fresh") return "New work tree";
      if (t.glassWorktreeMode === "existing" && t.glassWorktreeInfo?.rootPath) {
        const e = t.glassWorktreeInfo.rootPath.replace(/[/\\]+$/, "").split(/[/\\]/);
        return e[e.length - 1] ?? t.displayName;
      }
      return t.displayName;
    case "privateWorkspace":
    case "repoLessPool":
    case "noRepoCloud":
      return t.displayName;
    case "gitRepo":
    case "personal":
      return S2i(t);
    default:
      return t;
  }
}
var hDe = L({
  "cloud-target-utils.js"() {
    "use strict";

    E(), n7(), fV();
  }
});
function ru(t) {
  return t.type === "workspace";
}
function VV(t) {
  return t.type === "gitRepo";
}
var UE = L({
  "compute-target-guards.js"() {
    "use strict";

    E();
  }
});
function OCs(t) {
  return AEn(t) !== void 0;
}
function FCs(t, e) {
  return t.scheme === Mt.vscodeRemote && v2(t.authority) ? "cloud" : e;
}
function ej0(t, e) {
  const n = e?.cursorOpenSource ?? "window_open";
  if (Aof(t)) return e?.removeMode ? void 0 : {
    action: e?.addMode ? "add_folder" : "open_folder",
    source: n,
    workspaceKind: FCs(t.folderUri, "single_folder"),
    isRemote: OCs(t.folderUri)
  };
  if (!e?.addMode && !e?.removeMode && dss(t)) return {
    action: "open_workspace",
    source: n,
    workspaceKind: FCs(t.workspaceUri, "workspace_file"),
    isRemote: OCs(t.workspaceUri)
  };
}
function tj0(t, e, n) {
  try {
    for (const i of t) {
      const r = ej0(i, e);
      r && n(r);
    }
  } catch {}
}
function nj0(t, e) {
  if (Kl(t)) return {
    action: "open_folder",
    source: e,
    workspaceKind: FCs(t.uri, "single_folder"),
    isRemote: OCs(t.uri)
  };
  if (Eh(t)) return {
    action: "open_workspace",
    source: e,
    workspaceKind: FCs(t.configPath, "workspace_file"),
    isRemote: OCs(t.configPath)
  };
}
var iHg = L({
  "workspaceOpenIntent.js"() {
    "use strict";

    E(), mp(), Yi(), ape(), zB(), wr();
  }
});
function rHg(t) {
  const e = [...t].sort(),
    n = new Bse();
  return n.update(e.join("\0")), `cursor-agent-worker-${n.digest().slice(0, 10)}`;
}
var sHg = L({
  "workspace-key.js"() {
    "use strict";

    E(), yy();
  }
});
function _Bl(t) {
  return `${t.owner}/${t.repo}`.toLowerCase();
}
function ij0(t, e) {
  return t?.trim() || `https://github.com/${e}`;
}
function BCs(t) {
  return `${t.workerId}:${t.workspaceRootPath ?? ""}`;
}
function OAt(t) {
  return t.toLowerCase();
}
function pOi(t) {
  return t.privateWorkers.find(e => e.workerId === t.workerId);
}
function FAt(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function mOi(t) {
  return FAt(t.displayName) || FAt(t.labels?.find(e => e.key === "name")?.value) || t.workerId;
}
function bBl(t) {
  return FAt(t.labels?.find(e => e.key === "name")?.value) || t.workerId;
}
function rj0(t) {
  const e = FAt(t.labels?.find(n => n.key === "name")?.value) ?? FAt(t.displayName);
  return e !== void 0 && TBl.test(e);
}
function UCs(t) {
  const e = t.lastIndexOf(EBl);
  if (e <= 0) return;
  const n = t.slice(0, e).trim(),
    i = t.slice(e + EBl.length).trim();
  if (!(n === "" || i === "" || !uHg.test(n))) return {
    directory: n,
    machine: i
  };
}
function sj0(t) {
  return UCs(t)?.machine ?? oHg(t);
}
function oHg(t) {
  return t.split("#")[0] || t;
}
function yBl(t) {
  if (rj0(t)) return !0;
  const e = FAt(t.labels?.find(n => n.key === "name")?.value) ?? FAt(t.displayName);
  return e !== void 0 && UCs(e) !== void 0;
}
function SBl(t) {
  const e = FAt(t);
  return e !== void 0 && (TBl.test(e) || UCs(e) !== void 0);
}
function oj0(t) {
  return oHg(mOi(t));
}
function aHg(t) {
  return t.split(/[\\/]/).filter(Boolean).at(-1) ?? t;
}
function jCs(t) {
  const e = mOi(t),
    n = oj0(t),
    i = t.workspaceRootPath;
  if (!i) return {
    directoryLabel: e,
    workerLabel: void 0,
    fullLabel: e
  };
  const r = aHg(i);
  return {
    directoryLabel: r,
    workerLabel: n,
    fullLabel: `${r} \xB7 ${n}`
  };
}
function kBl(t) {
  return t === void 0 || !Kl(t) || t.uri.scheme === Mt.vscodeRemote && t.uri.authority.startsWith("background-composer+") ? !1 : t.uri.scheme === Mt.file || t.uri.scheme === Mt.vscodeRemote;
}
function aj0(t, e) {
  if (ru(t) || t.usePrivateWorker !== !0 || t.privateWorkspaceIdentifier !== void 0) return t;
  const n = e.environment.value;
  return kBl(n) ? {
    ...t,
    privateWorkspaceIdentifier: n
  } : t;
}
function lj0(t, e) {
  if (t === void 0 || ru(t) || t.usePrivateWorker !== !0) return;
  const n = [t.privateWorkspaceIdentifier, e].find(kBl);
  if (n !== void 0) return {
    type: "existing",
    environment: n
  };
}
function cj0(t, e) {
  if (e === void 0 || e.length === 0 || ru(t) || t.usePrivateWorker !== !0 || t.privateWorker === void 0) return t;
  const n = pOi({
    privateWorkers: e,
    workerId: t.privateWorker.workerId
  });
  if (n === void 0) return t;
  const i = mBe(n),
    r = i.repoUrl ?? t.privateWorker.repoUrl;
  return {
    ...t,
    privateWorker: r !== void 0 ? {
      ...i,
      repoUrl: r
    } : i
  };
}
function uj0(t, e, n) {
  if (ru(t) || t.usePrivateWorker !== !0 || t.privateWorker !== void 0 || t.poolName !== void 0) return t;
  const i = e.privateWorkerDisplayName?.value?.trim(),
    r = $Cs(t);
  if (!i || !r) return t;
  const s = _Bl({
      owner: r.owner,
      repo: r.name
    }),
    o = n.filter(a => !yBl(a) && mOi(a) === i && _Bl({
      owner: a.repoOwner,
      repo: a.repoName
    }) === s);
  return o.length === 1 ? {
    ...t,
    privateWorker: mBe(o[0])
  } : t;
}
function mBe(t) {
  return {
    workerId: t.workerId,
    repoLabel: `${t.repoOwner}/${t.repoName}`,
    canonicalWorkerName: bBl(t),
    displayName: mOi(t),
    workspaceRootPath: t.workspaceRootPath ?? "",
    ...(t.repoUrl ? {
      repoUrl: t.repoUrl
    } : {})
  };
}
function dj0(t) {
  const e = t.workspaceRootPath;
  if (!e?.trim()) return;
  const n = rHg([u$e(e)]),
    i = aHg(e);
  return {
    type: "privateWorkspace",
    displayName: i,
    workspaceBinding: {
      id: n,
      displayName: i
    },
    cloudTargetKey: $ss(n),
    repoUrls: [],
    usePrivateWorker: !0,
    privateWorker: {
      ...mBe(t),
      repoLabel: ""
    },
    privateWorkspaceIdentifier: {
      id: n,
      uri: st.file(e)
    }
  };
}
function hj0(t) {
  if (ru(t)) return t.repoUrls?.[0];
  switch (t.type) {
    case "gitRepo":
      return t.url;
    case "personal":
      return t.repoUrl;
    case "privateWorkspace":
      return;
    case "repoLessPool":
      return;
    case "noRepoCloud":
      return;
    default:
      return t;
  }
}
function $Cs(t) {
  if (!t) return;
  const e = hj0(t);
  if (!e) return;
  const n = cwk(e),
    i = oTt(e);
  if (!(!n || !i)) return {
    owner: n.owner,
    name: n.repo,
    repoLabel: i,
    repoUrl: e
  };
}
function wBl(t) {
  if (!t || ru(t) || t.usePrivateWorker !== !0 || t.privateWorker === void 0) return !1;
  if (m5(t)) return t.privateWorkerSource !== "cursor-agent-worker-extension";
  const e = $Cs(t);
  return e !== void 0 && OAt(t.privateWorker.repoLabel) === OAt(e.repoLabel);
}
function lHg(t) {
  return [...t].sort((e, n) => (n.connectedAtMs ?? 0) - (e.connectedAtMs ?? 0));
}
function pj0(t, e) {
  const n = new Map();
  for (const a of t) n.set(BCs(a), a);
  const i = new Set(e.map(a => BCs(a))),
    r = [],
    s = [];
  for (const a of e) {
    const l = n.get(BCs(a));
    if (l) {
      r.push({
        ...l,
        isConnected: !0
      });
      continue;
    }
    const c = a.repoLabel.indexOf("/");
    if (c < 0) continue;
    const u = a.repoLabel.slice(0, c),
      d = a.repoLabel.slice(c + 1);
    u.length === 0 || d.length === 0 || s.push({
      workerId: a.workerId,
      repoOwner: u,
      repoName: d,
      repoUrl: a.repoUrl,
      workspaceRootPath: a.workspaceRootPath,
      displayName: a.displayName,
      labels: [{
        key: "name",
        value: a.canonicalWorkerName
      }],
      isConnected: !1
    });
  }
  const o = t.filter(a => !i.has(BCs(a))).map(a => ({
    ...a,
    isConnected: !0
  }));
  return [...r, ...o, ...s];
}
function mj0(t, e) {
  const n = `${t.repoOwner}/${t.repoName}`,
    i = _Bl({
      owner: t.repoOwner,
      repo: t.repoName
    }),
    r = e?.find(s => {
      const o = VV(s) ? s.url : s.repoUrl,
        a = oTt(o)?.toLowerCase();
      return a !== void 0 && a === i;
    });
  return r || {
    type: "gitRepo",
    url: ij0(t.repoUrl, n),
    name: n
  };
}
function CBl(t) {
  if (!t || ru(t) || t.usePrivateWorker !== !0) return;
  if (m5(t)) {
    const r = t.privateWorker.canonicalWorkerName.trim();
    return r ? pQa({
      selectedMachineName: r
    }).map(s => ({
      key: s.key,
      value: s.value
    })) : void 0;
  }
  if (z$(t) || t.anyRepoPool === !0) {
    const r = t.poolName?.trim();
    return r ? [{
      key: "pool",
      value: r
    }] : void 0;
  }
  const e = $Cs(t);
  if (!e) return;
  const n = t.privateWorker?.repoLabel !== void 0 && OAt(t.privateWorker.repoLabel) === OAt(e.repoLabel) ? t.privateWorker : void 0;
  return hQa({
    repoUrl: e.repoUrl,
    selectedMachineName: n?.canonicalWorkerName,
    poolName: t.poolName,
    includeSharedAssignmentAllowedLabel: n !== void 0
  }).map(r => ({
    key: r.key,
    value: r.value
  }));
}
function cHg(t) {
  return {
    target: {
      ...t,
      usePrivateWorker: !1,
      poolName: void 0,
      privateWorker: void 0,
      privateWorkerSource: void 0
    },
    usePrivateWorker: !1,
    privateWorkerLabels: void 0
  };
}
function fj0(t) {
  const {
    target: e,
    selfHostedAvailable: n,
    remoteControlAvailable: i
  } = t;
  if (e !== void 0 && m5(e)) {
    if (i !== !0) return {
      target: e,
      usePrivateWorker: !1,
      privateWorkerLabels: void 0
    };
    const a = CBl(e);
    return a === void 0 ? {
      target: e,
      usePrivateWorker: !1,
      privateWorkerLabels: void 0
    } : {
      target: e,
      usePrivateWorker: !0,
      privateWorkerLabels: a
    };
  }
  if (e !== void 0 && z$(e)) {
    if (n !== !0) return {
      target: e,
      usePrivateWorker: !1,
      privateWorkerLabels: void 0
    };
    const a = CBl(e);
    return a === void 0 ? {
      target: e,
      usePrivateWorker: !1,
      privateWorkerLabels: void 0
    } : {
      target: e,
      usePrivateWorker: !0,
      privateWorkerLabels: a
    };
  }
  const r = e !== void 0 && !ru(e) && e.usePrivateWorker === !0,
    s = r && (e.privateWorker !== void 0 || e.privateWorkerSource === "cursor-agent-worker-extension");
  if (r && !(s ? i === !0 : n === !0)) return cHg(e);
  const o = CBl(e);
  return r && o === void 0 ? cHg(e) : {
    target: e,
    usePrivateWorker: r,
    privateWorkerLabels: o
  };
}
var TBl,
  EBl,
  uHg,
  BX = L({
    "private-worker-utils.js"() {
      "use strict";

      E(), Yi(), Gl(), Sn(), Sd(), nS(), fV(), qG(), UE(), sHg(), TBl = /^cursor-agent-worker-[0-9a-f]{10}$/, EBl = " @ ", uHg = /^(?:~|\/|[A-Za-z]:\\|workspace)/;
    }
  });
function dHg(t) {
  if (!(t instanceof Ts)) return NNn;
  const e = t.findDetails(Mb).map(n => n.details?.detail.trim() ?? "").find(n => n.length > 0) ?? t.rawMessage.trim();
  return e.length === 0 || e === "Error" ? NNn : `Couldn\u2019t create the project. ${e}`;
}
function gj0(t) {
  return new URL(wHg, t).toString();
}
function hHg(t) {
  switch (t.kind) {
    case "originUnavailable":
      return t.reason === "fetchFailed";
    case "noNamespace":
      return !t.canProvisionJitNamespace;
    case "hidden":
    case "loading":
    case "cloudReady":
      return !1;
    default:
      return t;
  }
}
function pHg(t, e) {
  return t !== void 0 && t.runtime === "cloud" && hHg(e);
}
function vj0(t) {
  return t.pendingNewProject === void 0 ? {
    sawOriginUnavailable: !1,
    shouldNotify: !1
  } : t.originSetupRequired ? {
    sawOriginUnavailable: !0,
    shouldNotify: !1
  } : t.availabilityKind === "cloudReady" && t.sawOriginUnavailable ? {
    sawOriginUnavailable: !1,
    shouldNotify: !0
  } : {
    sawOriginUnavailable: t.sawOriginUnavailable,
    shouldNotify: !1
  };
}
function mHg(t) {
  return t !== void 0 && ru(t) && bA(t.id);
}
function _j0(t) {
  return t?.some(fHg) === !0;
}
function fHg(t) {
  return t !== void 0 && t.trim().length > 0;
}
function bj0(t, e) {
  return pZt(t) ? !0 : fHg(e?.lastUsedRepoUrl) ? !1 : t === void 0 || p7(t) ? !0 : mHg(t) ? !_j0(t.repoUrls) : !1;
}
function fOi() {
  return {
    type: "workspace",
    id: eI,
    displayName: yme
  };
}
function pZt(t) {
  return mHg(t) && t.displayName.trim() === yme;
}
function gHg(t) {
  return t.startedAsNewProject?.value === !0;
}
function yj0(t) {
  return t.kind !== "hidden";
}
function vHg(t) {
  return t.kind === "originUnavailable" && t.reason === "storageDisabled";
}
function HCs(t) {
  switch (t.kind) {
    case "hidden":
      return !1;
    case "originUnavailable":
      return t.reason !== "planWithoutOrigin" && t.reason !== "storageDisabled";
    case "loading":
    case "cloudReady":
    case "noNamespace":
      return !0;
    default:
      return t;
  }
}
function _Hg(t, e) {
  return t === "cloud" && !HCs(e) ? "local" : t;
}
function Sj0(t) {
  switch (t.kind) {
    case "cloudReady":
      return {
        namespace: t.namespace
      };
    case "loading":
    case "noNamespace":
      return t.canProvisionJitNamespace ? {
        namespace: ""
      } : void 0;
    case "hidden":
    case "originUnavailable":
      return;
    default:
      return t;
  }
}
function bHg(t, e) {
  if (t.runtime === "local" || !HCs(e)) return {
    kind: "ogNoRepoLocal"
  };
  const n = Sj0(e);
  return n !== void 0 ? {
    kind: "originMint",
    namespace: n.namespace
  } : e.kind === "noNamespace" && !e.canProvisionJitNamespace || e.kind === "originUnavailable" && e.reason === "ineligible" ? {
    kind: "ogNoRepoCloud"
  } : {
    kind: "blocked",
    message: WCs
  };
}
function kj0(t) {
  if (!(t.availability.kind === "hidden" || t.targetScope === "workspace")) {
    if (t.explicit !== void 0) return {
      runtime: _Hg(t.explicit.runtime, t.availability)
    };
    if (bj0(t.selectedTarget, {
      lastUsedRepoUrl: t.lastUsedRepoUrl
    })) return {
      runtime: _Hg(t.defaultRuntime ?? ABl, t.availability)
    };
  }
}
var yme,
  WCs,
  IBl,
  NNn,
  xBl,
  yHg,
  SHg,
  kHg,
  wHg,
  GCs,
  ABl,
  m7 = L({
    "pending-new-project.js"() {
      "use strict";

      E(), Gd(), qu(), Sd(), qG(), UE(), yme = "Start from scratch", WCs = "Create a namespace at cursor.com/codebase to start a new project.", IBl = "Couldn't create the project. Cloud agents require code storage, which your privacy mode doesn't allow.", NNn = "Couldn\u2019t create the project. Please try again.", xBl = "Set Up Origin", yHg = "Create an Origin namespace to save and publish your work easily", SHg = "Get Started", kHg = "Origin is set up. You can start a new project.", wHg = "/codebase/get-started", GCs = "main", ABl = "cloud";
    }
  });
function UX() {
  return La ? "This PC" : vr ? "This Mac" : "This Computer";
}
function LNn(t) {
  if (t.source !== "cloud") return !1;
  const e = t.targetEnvironment;
  if (e?.type !== "new") return !1;
  const n = e.environment;
  return n.usePrivateWorker === !0 || n.privateWorkspaceIdentifier !== void 0 || n.workspaceBinding !== void 0;
}
function wj0({
  path: t,
  ownerAgentId: e,
  getAgentHeader: n,
  workspace: i
}) {
  if (!t.startsWith("/") || e === void 0 || !wc(e)) return;
  const r = n(e);
  if (r?.source !== "cloud" || LNn(r)) return;
  const s = r.subagentParentId?.trim(),
    o = s ? [e, s] : [e];
  return i.folders.some(l => l.uri.scheme === Mt.vscodeRemote && o.includes(v2(l.uri.authority) ?? "")) ? void 0 : e;
}
function CHg(t, e, n) {
  if (n === !0) return !0;
  if (!e || !_b(t)) return !1;
  const i = hKt(e);
  return pF(i) !== void 0;
}
function ZJ(t) {
  return Kl(t) && bPe(t.uri);
}
function Cj0(t, e) {
  if (e !== void 0) {
    const i = t.find(r => r.isLocal && r.workspace.id === e.id);
    if (i !== void 0) return i.workspace;
  }
  const n = t.find(i => i.isLocal);
  return n !== void 0 ? n.workspace : t.find(i => !i.isLocal)?.workspace;
}
function Tj0(t, e) {
  const n = _b(t) || ZJ(t),
    i = hBe(e);
  if (n && i.length > 0 && i[0]) {
    const r = FC(i[0]).trim();
    if (r.length > 0) return r;
  }
  return RF(t).trim();
}
function Ej0(t) {
  return typeof t == "object" && t !== null;
}
function qCs(t, e) {
  const n = t[e];
  return typeof n == "string" ? n : void 0;
}
function Ij0(t, e) {
  const n = t[e];
  return typeof n == "boolean" ? n : void 0;
}
function gOi(t) {
  if (t === void 0) return;
  if (t.type === "new") return t.environment;
  const e = t.environment;
  if (!Ej0(e)) return;
  const n = qCs(e, "logicalEnvironmentId"),
    i = qCs(e, "logicalEnvironmentName"),
    r = qCs(e, "name"),
    s = qCs(e, "cloudTargetKey"),
    o = Ij0(e, "noRepoCloud");
  if (!(n === void 0 && i === void 0 && r === void 0 && s === void 0 && o === void 0)) return {
    ...(n !== void 0 ? {
      logicalEnvironmentId: n
    } : {}),
    ...(i !== void 0 ? {
      logicalEnvironmentName: i
    } : {}),
    ...(r !== void 0 ? {
      name: r
    } : {}),
    ...(s !== void 0 ? {
      cloudTargetKey: s
    } : {}),
    ...(o !== void 0 ? {
      noRepoCloud: o
    } : {})
  };
}
function THg(t) {
  const e = t.logicalEnvironmentName?.trim() || t.name?.trim() || void 0;
  if (!(e !== void 0 && dOi(e))) return e;
}
function ONn(t) {
  const e = gOi(t);
  if (e !== void 0) return THg(e);
}
function EHg(t) {
  return gOi(t)?.cloudTargetKey?.trim();
}
function IHg(t, e) {
  return e.some(n => MCe(n) === t);
}
function RBl(t) {
  return t.startsWith(`${_Vt}:`);
}
function vOi(t) {
  return t.type === "workspace" ? !1 : t.logicalEnvironmentName !== void 0 || Eat(t.logicalEnvironmentId) || t.cloudTargetKey !== void 0 && RBl(t.cloudTargetKey);
}
function PBl(t) {
  const e = gOi(t);
  if (e === void 0) return;
  const n = e.logicalEnvironmentId?.trim();
  if (n) return dAn(n);
  const i = e.cloudTargetKey?.trim();
  if (i !== void 0 && RBl(i)) return i;
  const r = e.logicalEnvironmentName?.trim();
  if (!(!r || dOi(r))) return dAn(`name:${encodeURIComponent(r)}`);
}
function zCs(t) {
  const e = gOi(t);
  if (e === void 0) return;
  const n = e.logicalEnvironmentName?.trim();
  if (n && !dOi(n)) return PBl(t);
}
function VCs(t, e) {
  if (hBe(e).length > 0) return !1;
  const n = gOi(t);
  return n === void 0 ? !1 : n.noRepoCloud === !0 || n.cloudTargetKey === eze || THg(n) === Wss;
}
function xHg(t) {
  return RBl(t);
}
function MBl(t) {
  return t.startsWith(`${_Vt}:name:`);
}
function DBl(t, e, n) {
  return ONn(t) ?? Tj0(e, n);
}
function KCs(t, e) {
  return !t || !e ? !1 : Kl(t) && Kl(e) ? t.uri.toString() === e.uri.toString() : Eh(t) && Eh(e) ? t.configPath.toString() === e.configPath.toString() : t.id === e.id;
}
function mZt(t, e) {
  return $At.size >= $Hg && $At.delete($At.keys().next().value), $At.set(t, e), e;
}
function xj0(t) {
  if (!(!/^[0-9a-fA-F]+$/.test(t) || t.length % 2 !== 0)) try {
    const e = [];
    for (let n = 0; n < t.length; n += 2) e.push(parseInt(t.substring(n, n + 2), 16));
    return String.fromCharCode(...e);
  } catch {
    return;
  }
}
function AHg(t) {
  const e = i => {
      try {
        const r = JSON.parse(i);
        return typeof r == "object" && r !== null ? r : void 0;
      } catch {
        return;
      }
    },
    n = xj0(t);
  return e(t) ?? (n ? e(n) : void 0);
}
function Aj0(t, e) {
  const n = AHg(t);
  if (n) for (const i of e) {
    const r = n[i];
    if (typeof r == "string" && r) return r;
  }
}
function Rj0(t) {
  const e = AHg(t);
  if (!e) return;
  const n = typeof e.hostName == "string" && e.hostName || typeof e.host == "string" && e.host;
  if (!n) return;
  const i = e.port,
    r = typeof i == "string" ? i.trim() : void 0,
    s = typeof i == "number" && Number.isInteger(i) && i > 0 ? String(i) : r !== void 0 && /^[0-9]+$/.test(r) && Number(r) > 0 ? r : void 0,
    o = s ? `${n}:${s}` : n,
    a = typeof e.user == "string" ? e.user : void 0;
  return a ? `${a}@${o}` : o;
}
function Pj0(t) {
  if (!t.includes("%")) return t;
  try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
}
function RHg(t) {
  const e = Pj0(t);
  return (Rj0(e) ?? e).trim() || void 0;
}
function FNn(t) {
  if (!t) return;
  const e = t.indexOf(OBl);
  if (e < 0) return;
  const n = t.slice(e + OBl.length);
  if (n) return RHg(n);
}
function Mj0(t) {
  if (!t.startsWith(vZt) && !t.includes(`@${vZt}`)) return;
  const e = t.indexOf(vZt);
  if (e < 0) return;
  const n = t.slice(e + vZt.length),
    i = n.indexOf("@");
  return (i >= 0 ? n.slice(0, i) : n).trim() || void 0;
}
function Dj0(t) {
  const e = RHg(t) ?? t,
    n = e.lastIndexOf("@");
  return n >= 0 ? e.substring(n + 1) : e;
}
function Nj0(t) {
  const e = Aj0(t, ["containerName", "localDocker", "volumeName"]);
  if (e) {
    if (e.startsWith("/") || e.includes("/")) {
      const n = e.split("/").filter(Boolean);
      return n[n.length - 1] || e;
    }
    return e;
  }
  return t.length > 20 ? `${t.substring(0, 20)}...` : t;
}
function c_(t) {
  const e = t?.trim() ?? "",
    n = $At.get(e);
  if (n !== void 0) return $At.delete(e), $At.set(e, n), n;
  if (!e) return mZt(e, {
    type: "local"
  });
  const i = v2(e);
  if (i) return mZt(e, {
    type: "background-agent",
    bcId: i
  });
  if (e.startsWith("dev-container+")) {
    const o = e.substring(14),
      a = Nj0(o);
    return mZt(e, {
      type: "dev-container",
      name: a
    });
  }
  const r = Mj0(e);
  if (r !== void 0) return mZt(e, {
    type: "remote-wsl",
    host: r
  });
  if (e.startsWith(vZt) || e.includes(`@${vZt}`)) return mZt(e, {
    type: "remote-wsl",
    host: "WSL"
  });
  const s = FNn(e);
  if (s) {
    const o = Dj0(s);
    return mZt(e, {
      type: "remote-ssh",
      host: o
    });
  }
  return mZt(e, {
    type: "remote-ssh",
    host: e
  });
}
function PHg(t, e) {
  const n = e?.paths?.find(i => i.uri?.scheme === Mt.vscodeRemote && i.uri.authority.length > 0)?.uri?.authority;
  return t.remoteAuthority ?? n ?? hKt(t.workspaceIdentifier);
}
function BAt(t) {
  const e = c_(t);
  switch (e.type) {
    case "remote-ssh":
    case "remote-wsl":
    case "dev-container":
      return !0;
    case "local":
    case "background-agent":
      return !1;
    default:
      return e;
  }
}
function Lj0(t) {
  const e = c_(t);
  switch (e.type) {
    case "remote-ssh":
    case "remote-wsl":
      return !0;
    case "dev-container":
    case "local":
    case "background-agent":
      return !1;
    default:
      return e;
  }
}
function YCs(t) {
  let e;
  if (Kl(t) ? e = t.uri : Eh(t) && (e = t.configPath), !e || e.scheme !== Mt.vscodeRemote) return !1;
  const n = e.authority;
  return v2(n) || n.startsWith("dev-container+") ? !1 : FNn(n) !== void 0;
}
function cut(t, e) {
  if (ru(t) && ru(e)) {
    if (t.id.id !== e.id.id) return !1;
    const n = t.glassWorktreeMode,
      i = e.glassWorktreeMode;
    return n !== i ? !1 : n === "existing" || i === "existing" ? t.glassWorktreeInfo?.rootPath === e.glassWorktreeInfo?.rootPath : !0;
  }
  return !ru(t) && !ru(e) ? zG(t) === zG(e) : !1;
}
function BNn(t, e) {
  const n = fG({
      orderedRepoUrls: [t]
    })[0],
    i = n?.identity ?? "",
    r = e ?? MCe(t),
    s = i.split("/").pop() ?? "Cloud Agent";
  return {
    type: "new",
    environment: {
      id: n?.transportUrl ?? "",
      name: s,
      cloudTargetKey: r
    }
  };
}
function MHg(t) {
  const e = fG({
      orderedRepoUrls: t
    }),
    n = e.map(s => s.transportUrl),
    i = n[0] ?? "";
  if (e.length <= 1) return BNn(i);
  const r = e.map(s => s.identity);
  return {
    type: "new",
    environment: {
      id: i,
      name: UHg(r),
      cloudTargetKey: vVt(r),
      repoUrls: n
    }
  };
}
function tce(t) {
  if (ru(t)) {
    const r = bA(t.id) && t.displayName?.trim() === yme ? yme : void 0;
    return t.glassWorktreeMode === "fresh" ? {
      type: "existing",
      environment: t.id,
      glassWorktreePicker: {
        mode: "fresh"
      },
      ...(r !== void 0 ? {
        displayName: r
      } : {}),
      ...(t.repoUrls && t.repoUrls.length > 0 ? {
        repoUrls: [...t.repoUrls]
      } : {})
    } : {
      type: "existing",
      environment: t.id,
      ...(r !== void 0 ? {
        displayName: r
      } : {}),
      ...(t.repoUrls && t.repoUrls.length > 0 ? {
        repoUrls: [...t.repoUrls]
      } : {})
    };
  }
  if (m5(t)) return {
    type: "new",
    environment: {
      id: t.cloudTargetKey,
      name: t.displayName,
      cloudTargetKey: t.cloudTargetKey,
      ...NBl(t)
    }
  };
  if (z$(t)) return {
    type: "new",
    environment: {
      id: t.cloudTargetKey,
      name: t.displayName,
      cloudTargetKey: t.cloudTargetKey,
      ...NBl(t)
    }
  };
  if (p7(t)) return {
    type: "new",
    environment: {
      id: t.cloudTargetKey,
      name: t.displayName,
      cloudTargetKey: t.cloudTargetKey,
      noRepoCloud: !0,
      ...(t.logicalEnvironmentId !== void 0 ? {
        logicalEnvironmentId: t.logicalEnvironmentId
      } : {})
    }
  };
  const e = NBl(t);
  if (VV(t)) {
    const r = zG(t),
      s = r === MCe(t.url) ? void 0 : r,
      o = BNn(t.url, s),
      a = e.logicalEnvironmentName !== void 0 ? e.logicalEnvironmentName : t.name;
    return {
      type: "new",
      environment: {
        id: o.environment.id,
        name: a,
        cloudTargetKey: r,
        ...e
      }
    };
  }
  const n = BNn(t.repoUrl, zG(t)),
    i = e.logicalEnvironmentName !== void 0 ? e.logicalEnvironmentName : n.environment.name;
  return {
    type: "new",
    environment: {
      ...n.environment,
      name: i,
      ...e
    }
  };
}
function Oj0(t) {
  const e = t.selectedPrivateWorkerId?.trim();
  if (!e) return;
  const n = t.selectedPrivateWorkerCanonicalName?.trim() || e,
    i = t.repoUrls?.map(s => cg(s)).find(s => s.length > 0) ?? cg(t.id),
    r = i ? FC(i) : "";
  return {
    workerId: e,
    canonicalWorkerName: n,
    repoLabel: r,
    displayName: t.selectedPrivateWorkerDisplayName?.trim() || n,
    workspaceRootPath: ""
  };
}
function DHg(t) {
  if (t.usePrivateWorker !== !0) return {};
  const e = tlt(t);
  return e === void 0 ? {} : {
    poolName: e
  };
}
function NHg(t) {
  return t.usePrivateWorker !== !0 || t.anyRepoPool !== !0 ? {} : {
    anyRepoPool: !0
  };
}
function LHg(t) {
  const e = Oj0(t);
  if (e === void 0) return {};
  const n = t.selectedPrivateWorkerIsExtension ?? SBl(e.canonicalWorkerName);
  return {
    privateWorker: e,
    ...(n ? {
      privateWorkerSource: "cursor-agent-worker-extension"
    } : {})
  };
}
function NBl(t) {
  const e = m5(t) || z$(t) || p7(t) ? void 0 : VV(t) ? t.url : t.repoUrl,
    n = t.transportRepoUrls ?? fG({
      orderedRepoUrls: t.repoUrls ?? [],
      preferredTransportUrls: e ? [e] : []
    }).map(s => s.transportUrl),
    i = Eat(t.logicalEnvironmentId) ? t.logicalEnvironmentId.trim() : m5(t) || z$(t) || p7(t) ? void 0 : d4e(t),
    r = t.logicalEnvironmentName !== void 0 ? t.logicalEnvironmentName : i !== void 0 && t.type === "personal" ? t.name ?? "" : void 0;
  return {
    ...(m5(t) ? {
      workspaceBinding: {
        id: t.workspaceBinding.id,
        displayName: t.workspaceBinding.displayName
      }
    } : {}),
    ...(t.usePrivateWorker === !0 ? {
      usePrivateWorker: !0
    } : {}),
    ...(t.usePrivateWorker === !0 && t.privateWorkspaceIdentifier !== void 0 ? {
      privateWorkspaceIdentifier: t.privateWorkspaceIdentifier
    } : {}),
    ...(n.length > 0 ? {
      repoUrls: n
    } : {}),
    ...(i !== void 0 ? {
      logicalEnvironmentId: i
    } : {}),
    ...(r !== void 0 ? {
      logicalEnvironmentName: r
    } : {}),
    ...(t.logicalEnvironmentRepoConfig !== void 0 ? {
      logicalEnvironmentRepoConfig: t.logicalEnvironmentRepoConfig
    } : {}),
    ...(t.startTargetSelection !== void 0 ? {
      startTargetSelection: t.startTargetSelection
    } : {}),
    ...(t.usePrivateWorker === !0 && t.privateWorker !== void 0 ? {
      selectedPrivateWorkerId: t.privateWorker.workerId,
      selectedPrivateWorkerCanonicalName: t.privateWorker.canonicalWorkerName,
      selectedPrivateWorkerDisplayName: t.privateWorker.displayName,
      selectedPrivateWorkerIsExtension: t.privateWorkerSource === "cursor-agent-worker-extension"
    } : {}),
    ...(t.usePrivateWorker === !0 && typeof t.poolName == "string" && t.poolName.length > 0 ? {
      selectedPoolName: t.poolName
    } : {}),
    ...(t.anyRepoPool === !0 ? {
      anyRepoPool: !0
    } : {})
  };
}
function pDe(t) {
  if (!(t === void 0 || m5(t) || z$(t) || p7(t))) return t;
}
function pKe() {
  return {
    type: "noRepoCloud",
    displayName: Wss,
    cloudTargetKey: eze,
    repoUrls: []
  };
}
function Fj0(t) {
  if (ru(t) || m5(t) || z$(t) || p7(t)) return [];
  const e = t.repoUrls?.map(n => cg(n)).filter(n => n.length > 0) ?? [];
  return e.length > 0 ? e : [cg(VV(t) ? t.url : t.repoUrl)];
}
function LBl(t) {
  if (!ru(t) || t.glassWorktreeMode === void 0 && t.glassWorktreeInfo === void 0) return t;
  const e = {
    ...t
  };
  return delete e.glassWorktreeMode, delete e.glassWorktreeInfo, e;
}
function OHg(t) {
  return ru(t) ? `branch-workspace:${t.id.id}` : t.usePrivateWorker === !0 && t.privateWorkspaceIdentifier !== void 0 ? `branch-workspace:${t.privateWorkspaceIdentifier.id}` : zG(LBl(t));
}
function Bj0(t, e) {
  return e === void 0 || t?.targetKey !== e ? HHg : t.overrides;
}
function Uj0(t, e, n, i) {
  const r = t?.targetKey === e ? t.overrides : {};
  return {
    targetKey: e,
    overrides: {
      ...r,
      [n]: i
    }
  };
}
function FHg(t, e) {
  const n = fG({
    orderedRepoUrls: t.transportRepoUrls ?? t.repoUrls ?? [],
    preferredTransportUrls: e.map(i => i.transportUrl)
  }).map(i => i.transportUrl);
  return VV(t) ? {
    ...t,
    url: n[0] ?? t.url,
    transportRepoUrls: n
  } : {
    ...t,
    transportRepoUrls: n
  };
}
function BHg(t) {
  const e = VV(t) ? t.url : t.repoUrl,
    n = fG({
      orderedRepoUrls: [e]
    }),
    i = n[0],
    r = n.map(a => a.identity),
    s = n.map(a => a.transportUrl),
    o = i?.identity ?? "";
  return VV(t) ? {
    ...t,
    url: i?.transportUrl ?? "",
    repoUrls: r,
    transportRepoUrls: s
  } : {
    ...t,
    repoUrl: o,
    repoUrls: r,
    transportRepoUrls: s
  };
}
function fZt(t, e, n) {
  const i = fG({
    orderedRepoUrls: t
  });
  if (i.length > 1) return jHg(i, {
    preferredCloudTargetKey: n
  });
  const r = i[0],
    s = i.map(d => d.identity),
    o = n ?? MCe(r?.identity ?? ""),
    a = n ? Z5f(e, n) : void 0;
  if (a) return FHg(BHg(a), i);
  const l = n ? void 0 : g1l(t, e);
  if (l) {
    const d = VV(l) ? l : {
      type: "gitRepo",
      url: l.repoUrl,
      name: FC(l.repoUrl)
    };
    return FHg(BHg(d), i);
  }
  const c = r?.identity ?? "",
    u = i.map(d => d.transportUrl);
  return {
    type: "gitRepo",
    url: r?.transportUrl ?? "",
    name: FC(c),
    repoUrls: s,
    transportRepoUrls: u,
    cloudTargetKey: o
  };
}
function UHg(t) {
  const e = FC(t[0] ?? "").trim();
  return t.length <= 1 ? e || "Cloud Agent" : `${e || "Cloud Agent"} +${t.length - 1}`;
}
function UAt({
  repoUrls: t,
  cloudProjects: e,
  displayName: n,
  preferredCloudTargetKey: i
}) {
  const r = fG({
      orderedRepoUrls: t
    }),
    s = r[0];
  if (!s) return;
  if (r.length > 1) return jHg(r, {
    displayName: n,
    preferredCloudTargetKey: i
  });
  const o = {
      ...fZt([s.transportUrl], e, i),
      repoUrls: [s.identity]
    },
    a = n?.trim();
  return a && VV(o) ? {
    ...o,
    name: a
  } : o;
}
function jHg(t, e) {
  const n = t.map(r => r.identity),
    i = e.displayName?.trim();
  return {
    type: "gitRepo",
    url: t[0]?.transportUrl ?? "",
    name: i && i.length > 0 ? i : UHg(n),
    repoUrls: n,
    transportRepoUrls: t.map(r => r.transportUrl),
    cloudTargetKey: e.preferredCloudTargetKey ?? vVt(n)
  };
}
function jj0(t, e) {
  if (!Dwf(t)) return;
  const n = t.workspaceBinding,
    i = n.id.trim(),
    r = n.displayName.trim() || i;
  let s = t.selectedPrivateWorkerId?.trim() ?? "",
    o = t.selectedPrivateWorkerCanonicalName?.trim() || s;
  if (!o) {
    const l = e.getMetadata(t.privateWorkspaceIdentifier),
      c = l?.workerId?.trim();
    !s && c && (s = c), o = l?.workerName?.trim() || s;
  }
  const a = t.selectedPrivateWorkerIsExtension ?? SBl(o);
  return {
    type: "privateWorkspace",
    displayName: r,
    workspaceBinding: {
      id: i,
      displayName: r
    },
    cloudTargetKey: t.cloudTargetKey?.trim() || $ss(i),
    repoUrls: [],
    usePrivateWorker: !0,
    privateWorker: {
      workerId: s,
      canonicalWorkerName: o,
      repoLabel: "",
      displayName: t.selectedPrivateWorkerDisplayName?.trim() || o,
      workspaceRootPath: ""
    },
    ...(a ? {
      privateWorkerSource: "cursor-agent-worker-extension"
    } : {}),
    privateWorkspaceIdentifier: t.privateWorkspaceIdentifier
  };
}
function $j0(t) {
  const e = tlt(t);
  if (e === void 0 || !vpl(t)) return;
  const n = t.cloudTargetKey?.trim() || (t.id.startsWith(`${cIi}:`) ? t.id : Arl(e));
  return {
    type: "repoLessPool",
    displayName: t.name?.trim() || e,
    cloudTargetKey: n,
    repoUrls: [],
    usePrivateWorker: !0,
    poolName: e
  };
}
function Hj0(t) {
  if (Nwf(t)) return pKe();
}
function jAt(t, e) {
  return e.source === "draft" || ru(t) ? t : {
    ...t,
    startTargetSelection: "existingAgent"
  };
}