function jX(t, e, n, i) {
  if (t.type === "new") {
    const o = jj0(t.environment, n);
    if (o !== void 0) return o;
    const a = $j0(t.environment);
    if (a !== void 0) return a;
    const l = Hj0(t.environment);
    if (l !== void 0) return l;
    const c = t.environment.repoUrls?.length ? t.environment.repoUrls : [t.environment.id],
      u = i?.length ? fG({
        orderedRepoUrls: i,
        preferredTransportUrls: c
      }).map(h => h.transportUrl) : c,
      d = UAt({
        repoUrls: u,
        cloudProjects: e,
        displayName: t.environment.name,
        preferredCloudTargetKey: t.environment.cloudTargetKey
      });
    return d ? {
      ...d,
      usePrivateWorker: t.environment.usePrivateWorker === !0,
      privateWorkspaceIdentifier: t.environment.privateWorkspaceIdentifier,
      ...DHg(t.environment),
      ...NHg(t.environment),
      ...LHg(t.environment),
      ...(t.environment.logicalEnvironmentId !== void 0 ? {
        logicalEnvironmentId: t.environment.logicalEnvironmentId
      } : {}),
      ...(t.environment.logicalEnvironmentName !== void 0 ? {
        logicalEnvironmentName: t.environment.logicalEnvironmentName
      } : {}),
      ...(t.environment.logicalEnvironmentRepoConfig !== void 0 ? {
        logicalEnvironmentRepoConfig: t.environment.logicalEnvironmentRepoConfig
      } : {}),
      ...(t.environment.startTargetSelection !== void 0 ? {
        startTargetSelection: t.environment.startTargetSelection
      } : {})
    } : {
      ...fZt([t.environment.id], e, t.environment.cloudTargetKey),
      usePrivateWorker: t.environment.usePrivateWorker === !0,
      privateWorkspaceIdentifier: t.environment.privateWorkspaceIdentifier,
      ...DHg(t.environment),
      ...NHg(t.environment),
      ...LHg(t.environment)
    };
  }
  const r = i && i.length > 0 ? [...i] : t.repoUrls && t.repoUrls.length > 0 ? [...t.repoUrls] : void 0,
    s = {
      type: "workspace",
      id: t.environment,
      displayName: t.displayName?.trim() === yme ? yme : RF(t.environment),
      repoUrls: r,
      remoteAuthority: N0(n, t.environment)
    };
  return t.glassWorktreePicker?.mode === "fresh" && !ZJ(t.environment) ? {
    ...s,
    glassWorktreeMode: "fresh",
    glassWorktreeInfo: void 0
  } : ZJ(t.environment) ? {
    ...s,
    glassWorktreeMode: "existing",
    glassWorktreeInfo: {
      rootPath: t.environment.uri.fsPath || t.environment.uri.path
    }
  } : s;
}
function gZt(t, e) {
  return jX({
    type: "existing",
    environment: t
  }, _Zt, e, void 0);
}
function Tye(t, e, n) {
  const i = nj0(e, n);
  i && t.trackEvent("client.workspace_open_intent", i);
}
async function Wj0(t, e, n) {
  if (n?.allowWorkspaceFiles && x9t(t)) return e.getWorkspaceIdentifier(t);
  if (n?.allowWorkspaceFiles && n.fileService) try {
    if (!(await n.fileService.stat(t)).isDirectory) return;
  } catch {
    return;
  }
  return e.getSingleFolderWorkspaceIdentifier(t);
}
async function mKe(t, e, n) {
  const i = n?.workspaceFilePicker === !0,
    r = n?.allowWorkspaceFiles === !0 || i,
    s = r ? await t.defaultWorkspacePath() : await t.defaultFolderPath(),
    o = r && (vr || i),
    a = !i || vr,
    c = (await t.showOpenDialog({
      title: n?.title ?? "Open Folder",
      ...(o ? {
        filters: K3o
      } : {}),
      canSelectFiles: o,
      canSelectFolders: a,
      canSelectMany: !1,
      defaultUri: s
    }))?.[0];
  if (c) return Wj0(c, e, {
    allowWorkspaceFiles: r,
    fileService: n?.fileService
  });
}
var OBl,
  vZt,
  $Hg,
  $At,
  HHg,
  _Zt,
  mm = L({
    "workspace-helpers.js"() {
      "use strict";

      E(), mp(), Yi(), Ri(), S_(), Sd(), n7(), vb(), fV(), i1(), $B(), Bh(), iHg(), BX(), qG(), pBe(), hDe(), UE(), m7(), OBl = "ssh-remote+", vZt = "wsl+", $Hg = 512, $At = new Map(), HHg = {}, _Zt = [];
    }
  });
function FBl(t) {
  return t.scheme === Mt.vscodeRemote && t.authority.length > 0 ? t.authority : void 0;
}
function UNn(t) {
  return t.scheme === Mt.file || t.scheme === Mt.vscodeRemote;
}
function Gj0(t, e, n) {
  if (BAt(t.remoteAuthority)) return t.remoteAuthority;
  if (n !== void 0) for (const i of n) {
    const r = FBl(i);
    if (BAt(r)) return r;
  }
  return PHg(t, e);
}
function WHg(t, e) {
  return c_(PHg(t, e)).type !== "dev-container";
}
function qj0(t, e) {
  return BAt(e) ? FBl(t) === e : t.scheme === Mt.file;
}
var _Oi = L({
  "edit-workspace-folder-authority.js"() {
    "use strict";

    E(), Yi(), mm();
  }
});
function BBl(t) {
  return t ? yme : Eye;
}
function GHg(t) {
  return t ? "plus" : "home";
}
function zj0(t) {
  return t ? [yme, ...qHg, ...$Bl] : $Bl;
}
function UBl(t) {
  return t.newProjectAvailable ? t.pendingNewProject !== void 0 : t.emptyWindowTargetSelected;
}
function jBl(t) {
  return bA(t.workspaceIdentifier);
}
function Vie(t) {
  return t !== void 0 && ru(t) && bA(t.id);
}
var Eye,
  $Bl,
  qHg,
  jNn,
  Vj0,
  Iye = L({
    "project-selector-no-repo.js"() {
      "use strict";

      E(), Sd(), UE(), m7(), Eye = "No Repo", $Bl = [Eye, "none", "home"], qHg = ["new repository"], jNn = {
        type: "workspace",
        id: `workspace:${eI.id}`,
        name: Eye,
        workspaceIdentifier: eI
      }, Vj0 = {
        type: "workspace",
        id: `workspace:${eI.id}`,
        name: yme,
        workspaceIdentifier: eI
      };
    }
  });
import { createElement as zHg, Fragment as Kj0, useCallback as Yj0 } from "./react-runtime/react/esm-index-production.js";
function Xj0({
  currentAuthId: t,
  currentSourceTargetKey: e,
  pendingContext: n
}) {
  if (!(n === void 0 || e !== n.sourceTargetKey || t !== n.authId)) return n.target;
}
function HBl(t) {
  const e = t.pendingRef.current,
    n = Xj0({
      currentAuthId: t.currentAuthId,
      currentSourceTargetKey: e?.sourceTargetKey,
      pendingContext: e
    });
  return n === void 0 ? !1 : (t.pendingRef.current = void 0, t.selectTarget(n), !0);
}
function Qj0(t) {
  switch (t.status) {
    case "available":
    case "checking_github_access":
    case "github_access_check_failed":
      return !0;
    case "needs_github_connect":
    case "repo_not_accessible":
    case "no_repo":
      return !1;
    default:
      return t;
  }
}
function Zj0({
  cloudAvailability: t,
  hasCloudSibling: e,
  selfHostedAvailable: n,
  remoteControlAvailable: i
}) {
  return n !== !0 && i !== !0 && !e && t.status === "no_repo";
}
function Jj0({
  cloudAvailability: t,
  hasCloudSibling: e
}) {
  return !e && t.status === "checking_github_access";
}
function e$0({
  disableInstanceSelector: t,
  isHomeWorkspaceTarget: e,
  hasSiblingOrWorktreeChoices: n,
  selfHostedAvailable: i,
  remoteControlAvailable: r
}) {
  return t ? !1 : i === !0 || r === !0 ? !0 : e ? !1 : n;
}
function XCs(t, e, n) {
  const i = n?.get(t.workspaceIdentifier.id);
  if (i) return i;
  if (t.displayPath) return e ? tbe(t.displayPath, e) : t.displayPath;
  const r = t.workspaceIdentifier;
  let s;
  if (Kl(r) ? s = r.uri : Eh(r) && (s = r.configPath), !s) return "";
  if (s.scheme === Mt.vscodeRemote) return _Ua(s, {
    os: t$0(s)
  });
  const o = s.fsPath || s.path;
  return e ? tbe(o, e) : o;
}
function t$0(t) {
  return /^\/[a-zA-Z]:($|\/)/.test(t.path) ? Ju.Windows : Ju.Linux;
}
function VHg(t) {
  return S2i(t);
}
function _U(t) {
  return VV(t) ? t.url : t.repoUrl;
}
function HAt(t) {
  return LCs(t);
}
function bOi(t) {
  return FFe(n$0(t));
}
function n$0(t) {
  if (VV(t)) return t.mirrorGithubNodeId ?? t.scmRepoNodeId;
}
function KHg(t) {
  const e = bOi(t),
    n = t.type === "personal" || t.type === "gitRepo" ? t.type : void 0;
  return {
    ...(e !== void 0 ? {
      githubNodeId: e
    } : {}),
    ...(n !== void 0 ? {
      templateType: n
    } : {}),
    ...(t.logicalEnvironmentId ? {
      logicalEnvironmentId: t.logicalEnvironmentId
    } : {}),
    ...(t.logicalEnvironmentName !== void 0 ? {
      logicalEnvironmentName: t.logicalEnvironmentName
    } : {}),
    ...(t.repoUrls !== void 0 ? {
      repoUrls: t.repoUrls
    } : {}),
    ...(t.startTargetSelection !== void 0 ? {
      startTargetSelection: t.startTargetSelection
    } : {})
  };
}
function i$0(t) {
  return Promise.all([t.refreshIfStale(dWg), t.refreshGitRepoEnvironmentTemplates()]);
}
function yOi(t) {
  const e = bOi(t);
  return e ? `${t.type}:githubNode:${e}` : HAt(t);
}
function bZt(t) {
  const {
      template: e,
      usePrivateWorker: n = !1,
      poolName: i,
      privateWorker: r,
      privateWorkerSource: s
    } = t,
    o = i?.trim(),
    a = o && o.length > 0 ? o : void 0,
    l = d4e(e),
    c = l === void 0 ? {} : {
      logicalEnvironmentId: l,
      logicalEnvironmentName: e.type === "gitRepo" ? void 0 : e.name ?? ""
    };
  return !n && a === void 0 && r === void 0 ? l === void 0 ? e : {
    ...e,
    ...c
  } : {
    ...e,
    ...c,
    ...(n || a !== void 0 || r !== void 0 ? {
      usePrivateWorker: !0
    } : {}),
    ...(a !== void 0 ? {
      poolName: a
    } : {}),
    ...(r !== void 0 ? {
      privateWorker: r
    } : {}),
    ...(s !== void 0 ? {
      privateWorkerSource: s
    } : {})
  };
}
function r$0(t) {
  const e = t.template.type !== "gitRepo" && d4e(t.template) !== void 0;
  return {
    ...bZt(t),
    startTargetSelection: e ? "environment" : "repos"
  };
}
function WBl(t) {
  const e = _U(t),
    n = cg(e),
    i = EO(e) || (n ? `https://${n}` : e),
    r = VV(t) ? {
      ...t,
      type: "gitRepo",
      url: i
    } : {
      type: "gitRepo",
      url: i,
      name: FC(e)
    };
  return {
    ...bZt({
      template: r
    }),
    ...(n ? {
      repoUrls: [n]
    } : {}),
    startTargetSelection: "repos"
  };
}
function SOi(t) {
  const {
      repoUrl: e,
      poolName: n,
      cloudProjects: i
    } = t,
    r = tf(e),
    o = i?.find(a => tf(_U(a)) === r) ?? {
      type: "gitRepo",
      url: e,
      name: e
    };
  return {
    ...bZt({
      template: o,
      usePrivateWorker: !0,
      poolName: n
    }),
    startTargetSelection: "repos"
  };
}
function s$0(t) {
  const e = t.trim();
  return {
    type: "repoLessPool",
    displayName: e,
    cloudTargetKey: Arl(e),
    repoUrls: [],
    usePrivateWorker: !0,
    poolName: e
  };
}
function GBl(t) {
  const e = t.repoUrl?.trim();
  return e !== void 0 && e.length > 0 ? {
    ...SOi({
      repoUrl: e,
      poolName: t.poolName,
      cloudProjects: t.cloudProjects
    }),
    anyRepoPool: !0
  } : s$0(t.poolName);
}
function o$0(t, e) {
  return !t.repoOwner.trim() || !t.repoName.trim() ? dj0(t) : {
    ...bZt({
      template: mj0(t, e),
      usePrivateWorker: !0,
      privateWorker: mBe(t)
    }),
    startTargetSelection: "repos"
  };
}
function a$0(t, e) {
  const n = oTt(t)?.toLowerCase();
  if (n !== void 0) return e?.find(i => {
    const r = oTt(_U(i))?.toLowerCase();
    return r !== void 0 && r === n;
  });
}
function QCs(t, e, n) {
  if (n === void 0) return;
  const i = n.workerId.trim(),
    r = n.canonicalWorkerName.trim();
  if (!i || !r) return;
  const s = t.repoUrls?.[0];
  if (!s) return;
  const o = oTt(s);
  if (!o) return;
  const a = t.repoUrls ?? [],
    l = hAn(a),
    c = (l ? void 0 : a$0(s, e)) ?? {
      type: "gitRepo",
      url: s,
      name: o
    };
  return {
    ...bZt({
      template: c,
      usePrivateWorker: !0,
      privateWorker: {
        ...n,
        workerId: i,
        repoLabel: o,
        repoUrl: s,
        canonicalWorkerName: r,
        workspaceRootPath: YBl(t, n)
      },
      privateWorkerSource: "cursor-agent-worker-extension"
    }),
    repoUrls: t.repoUrls,
    startTargetSelection: "repos",
    ...(l ? {
      cloudTargetKey: vVt(a)
    } : {}),
    privateWorkspaceIdentifier: t.workspaceIdentifier
  };
}
function l$0(t) {
  const e = t.workspaceIdentifier;
  if (Kl(e) && e.uri.scheme === Mt.file) {
    const n = e.uri.fsPath;
    if (n) return rHg([u$e(n)]);
  }
  return e.id;
}
function c$0(t, e) {
  if (e === void 0) return;
  const n = e.workerId.trim(),
    i = e.canonicalWorkerName.trim();
  if (!n || !i) return;
  const r = l$0(t),
    s = t.name;
  return {
    type: "privateWorkspace",
    displayName: s,
    workspaceBinding: {
      id: r,
      displayName: s
    },
    cloudTargetKey: $ss(r),
    repoUrls: [],
    usePrivateWorker: !0,
    privateWorker: {
      ...e,
      workerId: n,
      repoLabel: "",
      canonicalWorkerName: i,
      workspaceRootPath: YBl(t, e)
    },
    privateWorkerSource: "cursor-agent-worker-extension",
    privateWorkspaceIdentifier: t.workspaceIdentifier
  };
}
function qBl(t) {
  const e = t.workspaceMetadataService.getMetadata(t.project.workspaceIdentifier),
    n = e?.workerId?.trim(),
    i = t.workerIdOverride?.trim() || n;
  if (!i) return;
  const r = pOi({
      privateWorkers: t.connectedPrivateWorkers,
      workerId: i
    }),
    s = r ? bBl(r) : e?.workerName?.trim();
  if (!s) return;
  const o = r ? mBe(r) : {
    workerId: i,
    repoLabel: "",
    canonicalWorkerName: s,
    displayName: s,
    workspaceRootPath: ""
  };
  return c$0(t.project, o);
}
function zBl(t) {
  const e = t.workspaceMetadataService.getMetadata(t.project.workspaceIdentifier),
    n = e?.workerId?.trim(),
    i = t.workerIdOverride?.trim() || n;
  if (!i) return;
  const r = pOi({
      privateWorkers: t.connectedPrivateWorkers,
      workerId: i
    }),
    s = r ? bBl(r) : e?.workerName?.trim();
  if (!s) return;
  const o = r ? mBe(r) : {
    workerId: i,
    repoLabel: "",
    canonicalWorkerName: s,
    displayName: s,
    workspaceRootPath: ""
  };
  return QCs(t.project, t.cloudProjects, o);
}
function ZCs(t) {
  return t.worktreePath !== void 0 && t.worktreePath.length > 0 || hVe(t);
}
function u$0(t, e) {
  return Eh(t.workspaceIdentifier) && t.workspaceIdentifier.configPath.scheme === Mt.file && WHg(t, e);
}
function d$0(t) {
  const e = new Map();
  for (const n of t.getAllMetadata()) e.set(n.workspaceId, n);
  return e;
}
function h$0(t, e) {
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) if (e.get(n)?.paths !== i.paths) return !1;
  return !0;
}
function JCs() {
  const t = Qe(tg),
    e = Lp(t.onDidChangeMetadata, () => d$0(t), {
      isEqual: h$0
    });
  return Yj0(n => u$0(n, e.get(n.workspaceIdentifier.id)), [e]);
}
function kOi(t) {
  if (ZCs(t)) return "fork";
  const e = t.workspaceIdentifier;
  return Kl(e) ? c_(t.remoteAuthority).type === "local" ? "folder" : "server" : Eh(e) ? "folders" : "home";
}
function $Nn(t) {
  return ZCs(t) ? "fork" : c_(t.remoteAuthority).type === "local" ? "laptop" : "server";
}
function p$0(t) {
  return t?.replace(/[/\\]+$/, "").split(/[/\\]/).pop();
}
function YHg(t) {
  const e = t?.replace(/[/\\]+$/, "").split(/[/\\]/).filter(Boolean) ?? [];
  if (!(e.length < 2)) return e[e.length - 2];
}
function XHg(t) {
  return t.repoDisplayName !== void 0 ? t.repoDisplayName : t.workspaceNameFromPath !== void 0 ? t.workspaceNameFromPath : t.fallbackName;
}
function VBl(t) {
  return p$0(t.worktreeRootPath) ?? t.fallbackName ?? "Worktree";
}
function QHg(t) {
  const e = eWg(t);
  return (iGf(t.worktreePath) ? t.worktreePath : void 0) ?? (hVe(t) ? e : void 0);
}
function ZHg(t) {
  return t.glassWorktreeMode === "existing" && iGf(t.glassWorktreeInfo?.rootPath);
}
function WAt(t, e, n) {
  const i = e?.trim();
  if (!i) return t;
  const r = t.toLowerCase(),
    s = i.toLowerCase(),
    o = s.length;
  if (o === 0 || !r.includes(s)) return t;
  const a = [];
  let l = 0,
    c = 0;
  for (; l < t.length;) {
    const u = r.indexOf(s, l);
    if (u === -1) {
      l < t.length && a.push(t.slice(l));
      break;
    }
    u > l && a.push(t.slice(l, u));
    const d = t.slice(u, u + o);
    a.push(zHg("span", {
      className: "glass-1d0l12",
      key: `${n}-match-${c}`
    }, d)), c += 1, l = u + o;
  }
  return zHg(Kj0, null, ...a);
}
function mN(t) {
  const e = QHg(t);
  return {
    type: "workspace",
    id: t.workspaceIdentifier,
    displayName: t.name,
    repoUrls: t.repoUrls,
    remoteAuthority: t.remoteAuthority,
    glassWorktreeMode: e ? "existing" : void 0,
    glassWorktreeInfo: e ? {
      rootPath: e
    } : void 0
  };
}
function eTs(t) {
  return {
    ...t,
    glassWorktreeMode: "fresh",
    glassWorktreeInfo: void 0
  };
}
function JHg(t, e) {
  const n = Kl(e.workspaceIdentifier) ? e.workspaceIdentifier.uri.fsPath || e.workspaceIdentifier.uri.path : void 0;
  return {
    ...t,
    id: e.workspaceIdentifier,
    displayName: e.name,
    repoUrls: t.repoUrls ?? e.repoUrls,
    glassWorktreeMode: "existing",
    glassWorktreeInfo: n ? {
      rootPath: n,
      sourceWorkspaceId: t.id.id
    } : void 0
  };
}
function KBl(t) {
  return hVe(t);
}
function m$0(t, e) {
  return e !== void 0 && t.workspaceIdentifier.id === e.id.id || e !== void 0 && c_(e.remoteAuthority).type !== "local" ? !1 : c_(t.remoteAuthority).type === "local";
}
function f$0(t, e) {
  return t + e > aWg;
}
function g$0(t, e) {
  const n = new Set(),
    i = [],
    r = s => {
      if (jBl(s)) return;
      const o = s.workspaceIdentifier.id;
      n.has(o) || (n.add(o), i.push(s));
    };
  for (const s of t) r(s);
  for (const s of e) r(s);
  return i.sort((s, o) => (o.lastUsedAt ?? 0) - (s.lastUsedAt ?? 0));
}
function v$0({
  workspaceSiblingsForRender: t,
  cloudTarget: e,
  unselectedSuggestedSiblings: n,
  showNewWorktreeOption: i,
  glassWorktreePrimeForInstanceMenu: r
}) {
  const s = [];
  for (const o of t) s.push(mN(o.project));
  i && r !== void 0 && s.push(eTs(r)), e !== void 0 && s.push(e);
  for (const o of n) {
    const a = r && KBl(o.project) ? JHg(r, o.project) : mN(o.project);
    s.push(a);
  }
  return s;
}
function _$0(t, e) {
  if (e.length <= 1) return;
  const n = e.findIndex(i => b$0(i, t));
  return e[(n + 1) % e.length];
}
function b$0(t, e) {
  return e !== void 0 && cut(t, e) && t.usePrivateWorker === !0 == (e.usePrivateWorker === !0);
}
function wOi(t, e) {
  return e !== void 0 && ru(e) && cut(mN(t), e);
}
function y$0(t, e) {
  return e !== void 0 && !ru(e) && e.usePrivateWorker === !0 && e.privateWorkerSource === "cursor-agent-worker-extension" && e.privateWorkspaceIdentifier?.id === t.workspaceIdentifier.id;
}
function uut(t, e) {
  return wOi(t, e) || y$0(t, e);
}
function eWg(t) {
  const e = NPn(t);
  if (!(!e || e.scheme !== Mt.file)) return e.fsPath || e.path;
}
function YBl(t, e) {
  return e.workspaceRootPath.trim() || eWg(t) || "";
}
function S$0(t, e) {
  return e !== void 0 && ru(e) && e.glassWorktreeMode === "fresh" && e.id.id === t;
}
function tWg(t, e, n = !1, i) {
  if (e === void 0 || ru(e)) return !1;
  if (vOi(e)) {
    const r = d4e(t);
    if (r === void 0 || dAn(r) !== zG(e)) return !1;
  } else if (!cut(t, e)) return !1;
  return e.usePrivateWorker === !0 !== n ? !1 : (e.poolName ?? void 0) === (i ?? void 0);
}
function COi(t = !1) {
  return t ? "Self-Hosted Worker" : "Remote Control";
}
function nWg(t = !1) {
  return `${UX()} (${COi(t)})`;
}
function k$0(t, e = !1) {
  return `${w$0(c_(t))} (${COi(e)})`;
}
function w$0(t) {
  switch (t.type) {
    case "local":
      return UX();
    case "remote-ssh":
    case "remote-wsl":
      return t.host;
    case "dev-container":
      return t.name;
    case "background-agent":
      return "Cloud";
    default:
      return t;
  }
}
function C$0(t, e) {
  if (t === void 0 || ru(t) || t.usePrivateWorker !== !0 || t.privateWorkerSource !== "cursor-agent-worker-extension" || t.privateWorkspaceIdentifier === void 0) return;
  const n = t.privateWorkspaceIdentifier.id,
    i = e.find(r => r.workspaceIdentifier.id === n);
  if (i !== void 0) return mN(i);
}
function T$0({
  compatibleGlassWorktreePrimeFallback: t,
  displayedPrimarySiblings: e,
  selectedTarget: n,
  workspaceProjects: i
}) {
  if (n && ru(n) && Kl(n.id) && n.glassWorktreeMode !== "existing" && !ZJ(n.id)) return n;
  const r = C$0(n, i);
  if (r !== void 0) return r;
  for (const s of e) if (!(s.type !== "workspace" || s.project.worktreePath || !Kl(s.project.workspaceIdentifier) || ZJ(s.project.workspaceIdentifier))) return mN(s.project);
  return t;
}
function iWg(t, e = !1) {
  return k$0(t, e);
}
function tTs(t) {
  return t !== void 0 && !ru(t) && t.usePrivateWorker === !0 && t.privateWorkerSource === "cursor-agent-worker-extension" && t.privateWorker !== void 0 && t.privateWorkspaceIdentifier !== void 0;
}
function E$0(t, e, n) {
  return !(!tTs(t) || n !== void 0 && t?.privateWorkspaceIdentifier?.id !== n);
}
function rWg(t, e, n, i) {
  const r = i !== void 0 ? YBl(t, i) : void 0;
  if (e === void 0 || ru(e) || e.usePrivateWorker !== !0 || e.privateWorkerSource !== "cursor-agent-worker-extension" || i === void 0 || e.privateWorker?.workerId !== i.workerId || e.privateWorker.workspaceRootPath !== r) return !1;
  const s = QCs(t, n, i);
  return s !== void 0 && cut(s, e);
}
function nTs(t) {
  return t !== void 0 && !ru(t) && t.usePrivateWorker === !0 && typeof t.poolName == "string" && t.poolName.length > 0;
}
function XBl(t, e, n) {
  return !n || ru(n) || m5(n) || z$(n) || p7(n) || n.anyRepoPool === !0 || n.usePrivateWorker !== !0 || n.poolName !== e ? !1 : FC(_U(n)) === t.displayName;
}
function I$0(t, e) {
  return z$(e) && e.poolName === t;
}
function iTs(t, e) {
  return I$0(t, e) ? !0 : e?.anyRepoPool === !0 && nTs(e) && e.poolName === t;
}
function x$0(t) {
  if (t) return ru(t) || m5(t) || z$(t) || p7(t) ? zG(t) : VV(t) ? t.url : t.id.toString();
}
function A$0(t) {
  return t !== void 0 && !ru(t) && t.usePrivateWorker === !0 && t.privateWorkerSource === "cursor-agent-worker-extension" && t.privateWorkspaceIdentifier !== void 0 ? zG({
    type: "workspace",
    id: t.privateWorkspaceIdentifier,
    displayName: t.privateWorkspaceIdentifier.id,
    repoUrls: t.repoUrls
  }) : x$0(t);
}
function rTs(t) {
  switch (t.type) {
    case "local":
      return "local";
    case "remote-ssh":
      return `ssh:${t.host}`;
    case "remote-wsl":
      return `wsl:${t.host}`;
    case "dev-container":
      return `devcontainer:${t.name}`;
    case "background-agent":
      return `bg:${t.bcId}`;
    default:
      return t;
  }
}
function R$0(t, e) {
  const n = dut(t);
  if (n.type === "repo") return n;
  const i = e?.get(t.workspaceIdentifier.id);
  return i ? {
    type: "repo",
    repoUrls: [i]
  } : n;
}
function P$0(t, e, n, i) {
  const r = VG(t),
    s = rTs(e);
  let o = 0;
  for (const a of n) {
    if (!lS(a) || ZCs(a)) continue;
    const l = R$0(a, i);
    if (l.type !== "repo" || VG(l) !== r) continue;
    const c = c_(a.remoteAuthority);
    rTs(c) === s && o++;
  }
  return o;
}
var fBe,
  QBl,
  sWg,
  ZBl,
  gBe,
  oWg,
  aWg,
  lWg,
  cWg,
  uWg,
  dWg,
  bT = L({
    "project-selector-utils.js"() {
      "use strict";

      E(), zo(), jx(), Yi(), Gl(), Ri(), S_(), n7(), nS(), O_(), fV(), i1(), Bh(), $X(), Yn(), w_(), Sd(), qG(), hDe(), UE(), mm(), sHg(), _Oi(), BX(), Iye(), fBe = "display-waves", QBl = "Remote Machine", sWg = "All Remote Machines", ZBl = "display-waves", gBe = "laptop", oWg = "Not cloned", aWg = 5, lWg = "https://cursor.com/docs/cloud-agent", cWg = "Cloud agents work in secure, isolated VMs with a clone of your repo. Connect your project and git provider to get started.", uWg = "Coming soon", dWg = 5 * 6e4;
    }
  });
function sTs(t) {
  return bA(t) ? EOi : `workspace:${P$(t)}`;
}
function M$0(t) {
  const e = bpe(t);
  return e === void 0 ? t : `github.com/${e.owner}/${e.name}`;
}
function JBl(t) {
  const e = [...new Set(t.map(n => LIn(n) ?? cg(n)).filter(n => n.length > 0))].sort();
  return e.length > 0 ? e : [...t].sort();
}
function GAt(t) {
  return `repo:${JBl(t).join("|")}`;
}
function TOi(t) {
  return JBl(t.map(M$0));
}
function JJ(t) {
  return `repo:${TOi(t).join("|")}`;
}
function qAt(t) {
  return TOi(t).length > 1;
}
var EOi,
  vBe = L({
    "repo-group-key.js"() {
      "use strict";

      E(), zo(), S_(), Ale(), Sd(), EOi = "workspace:home";
    }
  });
function e7l(t, e) {
  if (e?.scheme === Mt.vscodeRemote) {
    const n = t.replace(/\\/g, "/");
    return st.from({
      scheme: Mt.vscodeRemote,
      authority: e.authority,
      path: n.startsWith("/") ? n : `/${n}`
    });
  }
  return st.file(t);
}
function oTs(t, e) {
  return ZJ(t) || e?.type === "worktree";
}
function Sme(t) {
  return oTs(t.environment.value, t.location?.value);
}
function fKe(t) {
  const e = t.environment.value;
  if (!Sme(t)) return e;
  const n = t.location?.value;
  if (n?.type === "worktree") {
    if (n.retentionPolicy === "permanent") return e;
    if (n.sourceEnvironment) return n.sourceEnvironment;
    const r = n.sourceRepoRootPath;
    if (typeof r == "string" && r.length > 0) {
      if (t.targetEnvironment.type === "existing" && t.targetEnvironment.environment.id !== e.id) return t.targetEnvironment.environment;
      const s = Kl(e) ? e.uri : Kl(n.environment) ? n.environment.uri : void 0;
      if (s !== void 0) return ZVt(e7l(r, s));
    }
    if (t.targetEnvironment.type === "existing") return t.targetEnvironment.environment;
  }
  const i = t.targetEnvironment;
  return i.type === "existing" ? i.environment : e;
}
var eee = L({
  "resolved-project-source.js"() {
    "use strict";

    E(), Yi(), Sn(), Sd(), JVt(), mm();
  }
});
function dut(t) {
  return RPi(t) ? {
    type: "repo",
    repoUrls: t.repoUrls
  } : lS(t) && Eh(t.workspaceIdentifier) ? {
    type: "workspace",
    workspaceIdentifier: t.workspaceIdentifier
  } : t.repoUrls && t.repoUrls.length > 0 ? {
    type: "repo",
    repoUrls: [t.repoUrls[0], ...t.repoUrls.slice(1)]
  } : {
    type: "workspace",
    workspaceIdentifier: t.workspaceIdentifier
  };
}
function VG(t) {
  return t.type === "repo" ? GAt(t.repoUrls) : sTs(t.workspaceIdentifier);
}
function HNn(t) {
  const e = fKe(t);
  if (Eh(e)) return {
    type: "workspace",
    workspaceIdentifier: e
  };
  const n = Fk(t.trackedGitRepos.value),
    i = hBe(n);
  if (i.length > 0) return {
    type: "repo",
    repoUrls: i
  };
  if (VCs(t.targetEnvironment, n)) return {
    type: "workspace",
    workspaceIdentifier: eI
  };
  const r = n.length > 0 && _b(e) || z$g(e),
    s = t.targetEnvironment.type === "existing" || vpl(t.targetEnvironment.environment);
  return r || s && _b(e) ? {
    type: "workspace",
    workspaceIdentifier: eI
  } : {
    type: "workspace",
    workspaceIdentifier: e
  };
}
function WNn(t) {
  return t.type === "repo";
}
function xye(t) {
  return t.type === "repo" ? JBl(t.repoUrls).map(FC).join(", ") : RF(t.workspaceIdentifier);
}
function hut(t) {
  if (ru(t)) return {
    type: "workspace",
    workspaceIdentifier: t.id
  };
  if (m5(t)) return {
    type: "workspace",
    workspaceIdentifier: t.privateWorkspaceIdentifier
  };
  if (z$(t)) return {
    type: "workspace",
    workspaceIdentifier: eI
  };
  if (p7(t)) return {
    type: "workspace",
    workspaceIdentifier: eI
  };
  const [e, ...n] = t.repoUrls ?? [];
  return e !== void 0 ? {
    type: "repo",
    repoUrls: [e, ...n]
  } : {
    type: "repo",
    repoUrls: [_U(t)]
  };
}
function zAt() {
  const t = Qe(Qbe);
  return zu(t.projects);
}
var $X = L({
  "use-recent-projects.react.js"() {
    "use strict";

    E(), Sd(), O_(), vb(), bT(), hZt(), qG(), pBe(), UE(), vBe(), eee(), mm(), kd(), Yn();
  }
});
function D$0(t) {
  const e = t.subagentParentId?.trim();
  return e && e.length > 0 ? e : void 0;
}
function N$0(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function hWg(t) {
  const e = D$0(t.header) ?? N$0(t.subagentInfoParentComposerId);
  return qV({
    composerId: t.header.id,
    subagentInfo: e ? {
      parentComposerId: e
    } : void 0
  });
}
function GNn(t) {
  return hWg({
    header: t
  });
}
function t7l(t) {
  return t.filter(e => !GNn(e));
}
var put = L({
  "agent-header-subagents.js"() {
    "use strict";

    E(), tDe();
  }
});
function n7l(t, e) {
  const n = e.lastUpdatedAt.value - t.lastUpdatedAt.value;
  return n !== 0 ? n : t.id.localeCompare(e.id);
}
function pWg(t, e, n, i) {
  if (n === "status") {
    const r = tHg(t, i) - tHg(e, i);
    if (r !== 0) return r;
  }
  return n7l(t, e);
}
function aTs(t, e = "updated", n) {
  return [...t].sort((i, r) => pWg(i, r, e, n));
}
function L$0(t, e, n) {
  return t.map(i => ({
    ...i,
    headers: aTs(i.headers, e, n)
  }));
}
function mut(t) {
  return t.source === "cloud" && t.cloudSource === Ll.AUTOMATIONS && Fk(t.trackedGitRepos.value).length === 0;
}
function mWg(t) {
  if (t.id === VAt || t.headers.length > 0 && t.headers.every(mut)) return VAt;
}
function qNn(t) {
  return wWg(t) === EOi;
}
function O$0(t) {
  return lS(t) && bA(t.workspaceIdentifier);
}
function fWg(t) {
  return t.headers.length > 0 ? t.headers.every(qNn) : t.projects.length > 0 && t.projects.every(O$0);
}
function gWg(t) {
  if (mut(t)) return cTs;
  const e = HNn(t);
  return WNn(e) ? vWg(e) : RF(e.workspaceIdentifier);
}
function i7l(t) {
  return WNn(t) ? JJ(t.repoUrls) : VG(t);
}
function vWg(t) {
  return WNn(t) ? TOi(t.repoUrls).map(FC).join(", ") : bA(t.workspaceIdentifier) ? SZt : xye(t);
}
function IOi(t) {
  return Kl(t) ? RNn : Eh(t) ? uOi : RNn;
}
function _Wg(t) {
  return qAt(t) ? uOi : RNn;
}
function F$0(t) {
  return WNn(t) ? _Wg(t.repoUrls) : bA(t.workspaceIdentifier) ? o7l : IOi(t.workspaceIdentifier);
}
function B$0(t) {
  if (mut(t)) return "cloud";
  if (qNn(t)) return o7l;
  const e = HNn(t);
  return WNn(e) ? _Wg(e.repoUrls) : IOi(e.workspaceIdentifier);
}
function U$0(t) {
  const e = t[0];
  if (e === void 0) return "Unknown";
  if (mut(e)) return cTs;
  const n = HNn(e);
  if (n.type === "workspace" && bA(n.workspaceIdentifier)) return SZt;
  const i = gWg(e);
  let r, s;
  for (const o of t) {
    const a = ONn(o.targetEnvironment);
    if (a && (r ??= a, s === void 0 && zCs(o.targetEnvironment) !== void 0 && (s = a), a !== r)) return s ?? i;
  }
  return r ?? i;
}
function lTs(t) {
  return mut(t) ? VAt : VG(HNn(t));
}
function bWg(t) {
  const e = ONn(t.targetEnvironment)?.trim();
  if (e) return {
    name: e,
    repoKey: i7l(HNn(t))
  };
}
function yWg(t, e) {
  const n = new Map();
  for (const i of t) {
    const r = e(i),
      s = bWg(i);
    r === void 0 || s === void 0 || MBl(r) || n.set(`${s.name}\0${s.repoKey}`, r);
  }
  return i => {
    const r = e(i);
    if (r === void 0) return;
    if (!MBl(r)) return r;
    const s = bWg(i);
    return s === void 0 ? r : n.get(`${s.name}\0${s.repoKey}`) ?? r;
  };
}
function SWg(t) {
  return yWg(t, yZt);
}
function kWg(t) {
  return yWg(t, j$0);
}
function wWg(t, e = yZt) {
  if (mut(t)) return VAt;
  const n = e(t);
  return n !== void 0 ? n : i7l(HNn(t));
}
function CWg(t, e) {
  return e.size === 0 ? t : t.map(n => {
    const i = n.headers.filter(r => !e.has(r.id));
    return {
      ...n,
      headers: i
    };
  }).filter(n => n.headers.length > 0 || n.projects.length > 0);
}
function j$0(t) {
  if (!mut(t) && !VCs(t.targetEnvironment, Fk(t.trackedGitRepos.value))) return PBl(t.targetEnvironment);
}
function yZt(t) {
  if (!mut(t) && !VCs(t.targetEnvironment, Fk(t.trackedGitRepos.value))) return zCs(t.targetEnvironment);
}
function r7l(t) {
  let e = 0;
  for (const n of t.headers) e = Math.max(e, n.lastUpdatedAt.value);
  return e;
}
function $$0(t) {
  return t.map(e => ({
    section: e,
    lastUpdatedAt: r7l(e)
  })).sort((e, n) => {
    const i = n.lastUpdatedAt - e.lastUpdatedAt;
    return i !== 0 ? i : e.section.id.localeCompare(n.section.id);
  }).map(({
    section: e
  }) => e);
}
function s7l(t) {
  const e = t7l(t);
  if (e.length === 0) return [];
  const n = new Map(),
    i = SWg(e);
  for (const r of e) {
    const s = wWg(r, i),
      o = n.get(s);
    o ? o.push(r) : n.set(s, [r]);
  }
  return $$0([...n.entries()].map(([r, s]) => {
    const o = aTs(s, "updated"),
      a = U$0(o),
      l = B$0(o[0]);
    return {
      id: r,
      displayName: a,
      isOpen: !1,
      kind: "project",
      headers: o,
      projects: [],
      sectionIcon: l
    };
  }));
}
function H$0(t) {
  const e = dut(t);
  if (!WNn(e)) return e;
  const [n, ...i] = hBe(e.repoUrls);
  if (n !== void 0) return {
    type: "repo",
    repoUrls: [n, ...i]
  };
  if (lS(t)) return {
    type: "workspace",
    workspaceIdentifier: t.workspaceIdentifier
  };
}
function W$0(t, e) {
  const n = t.map(r => ({
      ...r,
      projects: [...r.projects]
    })),
    i = new Map(n.map(r => [r.id, r]));
  for (const r of e) {
    const s = H$0(r);
    if (s === void 0) continue;
    const o = i7l(s);
    let a = i.get(o);
    a || (a = {
      id: o,
      displayName: vWg(s),
      isOpen: !1,
      kind: "project",
      headers: [],
      projects: [],
      sectionIcon: F$0(s)
    }, i.set(o, a), n.push(a)), !a.projects.some(l => l.id === r.id) && (a.projects = [...a.projects, r]);
  }
  return n;
}
var VAt,
  cTs,
  SZt,
  o7l,
  HX = L({
    "group-agents.js"() {
      "use strict";

      E(), Hu(), Sd(), O_(), vb(), zO(), vBl(), hZt(), $X(), put(), pBe(), vBe(), mm(), VAt = "source:automations:no-repo", cTs = "No-repo Automations", SZt = "No Repo", o7l = "home";
    }
  });
function G$0(t) {
  return rxi(t.conversationState.value);
}
function q$0(t) {
  const e = t.subagentParentId;
  return e && e.length > 0 ? e : void 0;
}
function uTs(t) {
  return Array.from(t).sort();
}
function z$0(t, e) {
  const i = new Map(e.map(s => [s.id, s])).get(t),
    r = new Set();
  if (i) for (const s of G$0(i)) r.add(s);
  for (const s of e) q$0(s) === t && !y1(s) && r.add(s.id);
  return uTs(r);
}
function TWg(t) {
  const e = t?.pendingToolCalls;
  if (!e?.length) return [];
  const n = new Set();
  for (const i of e) {
    let r;
    try {
      r = JSON.parse(i);
    } catch {
      continue;
    }
    tH0(r, n);
  }
  return uTs(n);
}
function dTs(t) {
  const e = TWg(t);
  return e.length === 0 ? [] : uTs(hEt(t, e).values());
}
function V$0(t, e) {
  const n = t?.pendingToolCalls,
    i = Uvf(t, e),
    r = AWg(e, n) ?? (i !== void 0 ? AWg(i, n) : void 0);
  if (r) return r;
  const s = Ias(t, e);
  return xWg(s);
}
function K$0(t, e) {
  const n = {};
  if (e.length === 0) return n;
  const i = Y$0(t?.pendingToolCalls),
    r = Bvf(t),
    s = jvf(t);
  for (const o of e) {
    const a = r.get(o),
      l = i.get(o) ?? (a !== void 0 ? i.get(a) : void 0) ?? xWg(s.get(o));
    l && (n[o] = l);
  }
  return n;
}
function Y$0(t) {
  const e = new Map();
  if (!t?.length) return e;
  for (const n of t) {
    let i;
    try {
      i = JSON.parse(n);
    } catch {
      continue;
    }
    l7l(i, r => {
      const s = IWg(r);
      if (s) for (const o of a7l(r)) e.has(o) || e.set(o, s);
    });
  }
  return e;
}
function X$0(t) {
  const e = t.tool;
  if (!e || typeof e != "object") return;
  const n = e;
  if (!(n.case !== "taskToolCall" || !n.value || typeof n.value != "object")) return n.value.args;
}
function EWg(t) {
  const e = t?.trim(),
    n = e?.toLowerCase();
  if (!(!e || e.length === 0 || n === "unspecified" || n === "self")) return e;
}
function a7l(t) {
  const e = new Set(),
    n = EWg(t.agentId);
  n && e.add(n);
  const i = EWg(t.resume);
  return i && e.add(i), uTs(e);
}
function l7l(t, e) {
  if (!t || typeof t != "object") return;
  const n = [t],
    i = new WeakSet();
  for (; n.length > 0;) {
    const r = n.pop();
    if (!r || typeof r != "object" || i.has(r)) continue;
    i.add(r);
    const s = r,
      o = X$0(s);
    if (o && e(o) === !0) return;
    for (const a of Object.values(s)) a && typeof a == "object" && n.push(a);
  }
}
function Q$0(t, e) {
  if (a7l(t).includes(e)) return IWg(t);
}
function IWg(t) {
  const e = t.description?.trim();
  if (e) return e;
  const n = t.prompt?.trim();
  if (n) return nH0(n, 80);
}
function xWg(t) {
  if (!t || typeof t != "object") return;
  const e = t.subagentType;
  return Z$0(e);
}
function Z$0(t) {
  if (!t || typeof t != "object") return;
  const e = t,
    n = e.type?.case;
  if (n === "custom" && e.type?.value?.name) {
    const i = e.type.value.name.trim();
    return i.length > 0 ? i : void 0;
  }
  if (n && n !== "unspecified") return J$0(n);
}
function J$0(t) {
  if (t.length === 0) return t;
  const n = t.replace(/([A-Z])/g, " $1").replace(/_/g, " ").trim().replace(/\s+/g, " ");
  return n.charAt(0).toUpperCase() + n.slice(1);
}
function AWg(t, e) {
  if (e?.length) for (const n of e) {
    let i;
    try {
      i = JSON.parse(n);
    } catch {
      continue;
    }
    const r = eH0(i, t);
    if (r) return r;
  }
}
function eH0(t, e) {
  let n;
  return l7l(t, i => {
    const r = Q$0(i, e);
    return r ? (n = r, !0) : !1;
  }), n;
}
function tH0(t, e) {
  l7l(t, n => {
    for (const i of a7l(n)) e.add(i);
  });
}
function nH0(t, e) {
  const n = t.replace(/\s+/g, " ").trim();
  return n.length <= e ? n : `${n.slice(0, e - 1)}\u2026`;
}