function VYh(e) {
  if (!e) return;
  const t = a0(e);
  return t.length > 0 ? t : void 0;
}
function qYh(e) {
  return {
    ...e,
    fetchUrl: VYh(e.fetchUrl),
    pushUrl: VYh(e.pushUrl)
  };
}
var mUn,
  MEe,
  Dar = W({
    "explorerOrchestratorService.js"() {
      "use strict";

      I(), ga(), Lr(), we(), A_(), Ui(), Qt(), L1(), Mn(), nt(), Kw(), di(), d0(), FR(), jr(), jYh(), mUn = Zu("explorerOrchestratorService"), MEe = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._explorerOrchestratorCacheService = t, this._workspacesService = n, this._workspaceMetadataService = i, this._workspaceExplorerProviders = new Map(), this._remoteExplorerItems = new zd([]), this._remoteExplorerItemsByWorkspace = new Map(), this.remoteExplorerItems = this._remoteExplorerItems, this._loadedWorkspaceCacheKeys = new Set(), this._workspaceCacheKeysInFlight = new Set(), this._loadedRemoteAuthorityCacheKeys = new Set(), this._remoteAuthorityCacheKeysInFlight = new Set(), this._cacheHydrationPromises = new Map(), this._enabled = e.isGlass === !0;
        }
        registerExplorerProvider(e, t) {
          if (!this._enabled) return en(() => {});
          const n = this._toRemoteAuthorityCacheKey(this._getRemoteAuthority(e));
          return this._workspaceExplorerProviders.set(e, t), this._fetchRemoteAuthorityIfNeeded(e, t), en(() => {
            if (this._workspaceExplorerProviders.get(e) === t) {
              this._workspaceExplorerProviders.delete(e);
              const r = this._toWorkspaceItemsKey(e);
              this._remoteExplorerItemsByWorkspace.delete(r), this._loadedWorkspaceCacheKeys.delete(r), this._workspaceCacheKeysInFlight.delete(r), this._cacheHydrationPromises.delete(r), this._hasExplorerProviderForRemoteAuthority(n) || (this._loadedRemoteAuthorityCacheKeys.delete(n), this._remoteAuthorityCacheKeysInFlight.delete(n)), this._updateRemoteExplorerItems();
            }
          });
        }
        getRemoteExplorerItemsForOrigin(e) {
          const t = a0(e);
          return new yzt([this._remoteExplorerItems], n => !this._enabled || t.length === 0 ? [] : n.flatMap(i => {
            const r = Array.from(i.remotes).filter(s => this._remoteMatchesNormalizedGitOrigin(s, t)).map(s => ({
              ...s
            }));
            return r.length === 0 ? [] : [{
              workspaceId: i.workspaceId,
              remoteAuthority: i.remoteAuthority,
              path: i.path,
              displayPath: i.displayPath,
              remotes: new Set(r)
            }];
          }));
        }
        _remoteMatchesNormalizedGitOrigin(e, t) {
          return (e.fetchUrl ?? "") === t ? !0 : (e.pushUrl ?? "") === t;
        }
        _getRemoteAuthority(e) {
          return Jte(this._workspaceMetadataService, e);
        }
        _getWorkspaceRoot(e) {
          if (hp(e)) return e.uri;
          if (mk(e)) return fl(e.configPath);
        }
        _toWorkspaceItemsKey(e) {
          return e.id;
        }
        _toRemoteAuthorityCacheKey(e) {
          return e && e.length > 0 ? e : "local";
        }
        _toRepositoryUri(e, t, n) {
          if (e) return Dyi(e, n);
          if (t.length === 0) return rw.isAbsolute(n) ? Ae.file(n) : void 0;
          if (n.startsWith("/")) return Ae.from({
            scheme: "vscode-remote",
            authority: t,
            path: n
          });
        }
        async _toRemoteExplorerItems(e, t, n) {
          const i = this._getWorkspaceRoot(e);
          return (await Promise.all(n.map(async s => {
            const o = this._toRepositoryUri(i, t, s.path);
            if (!o) return;
            const a = await this._workspacesService.getSingleFolderWorkspaceIdentifier(o);
            if (a) return {
              workspaceId: a.id,
              remoteAuthority: t,
              path: s.path,
              displayPath: s.displayPath,
              remotes: new Set(s.remotes.map(qYh))
            };
          }))).filter(s => s !== void 0);
        }
        _setWorkspaceItems(e, t) {
          this._remoteExplorerItemsByWorkspace.set(e, t), this._updateRemoteExplorerItems();
        }
        _isProviderRegistrationActive(e, t) {
          return this._workspaceExplorerProviders.get(e) === t;
        }
        _hasExplorerProviderForRemoteAuthority(e) {
          for (const t of this._workspaceExplorerProviders.keys()) if (this._toRemoteAuthorityCacheKey(this._getRemoteAuthority(t)) === e) return !0;
          return !1;
        }
        async _setWorkspaceItemsForRemoteAuthority(e, t, n) {
          for (const i of this._workspaceExplorerProviders.keys()) {
            if (this._toRemoteAuthorityCacheKey(this._getRemoteAuthority(i)) !== e) continue;
            const r = this._toWorkspaceItemsKey(i),
              s = await this._toRemoteExplorerItems(i, t, n);
            this._workspaceExplorerProviders.has(i) && (this._setWorkspaceItems(r, s), this._loadedWorkspaceCacheKeys.add(r));
          }
        }
        _updateRemoteExplorerItems() {
          this._remoteExplorerItems.set(Array.from(this._remoteExplorerItemsByWorkspace.values()).flat());
        }
        _isCachePayloadStale(e) {
          return !Number.isFinite(e) || e <= 0 ? !0 : Date.now() - e > MEe._CACHE_STALE_AFTER_MS;
        }
        async _hydrateWorkspaceCacheIfNeeded(e, t, n) {
          let i = this._cacheHydrationPromises.get(t);
          i || (i = (async () => {
            const r = await this._explorerOrchestratorCacheService.loadWorkspaceRemoteExplorerItems(n);
            r && (this._setWorkspaceItems(t, await this._toRemoteExplorerItems(e, r.remoteAuthority, r.repositories)), this._isCachePayloadStale(r.savedAtMs) || (this._loadedWorkspaceCacheKeys.add(t), this._loadedRemoteAuthorityCacheKeys.add(n)));
          })().catch(r => {
            console.error("[ExplorerOrchestratorService] cache hydration failed", {
              workspaceItemsKey: t,
              cacheStorageKey: n,
              error: r
            });
          }), this._cacheHydrationPromises.set(t, i)), await i;
        }
        _fetchRemoteAuthorityIfNeeded(e, t) {
          if (!this._enabled) return;
          const n = this._getRemoteAuthority(e),
            i = yR(n),
            r = n ?? "",
            s = this._toWorkspaceItemsKey(e),
            o = this._toRemoteAuthorityCacheKey(n);
          i || this._fetchWorkspaceRepositoriesIfNeeded({
            workspaceIdentifier: e,
            providerCallback: t,
            workspaceItemsKey: s,
            cacheStorageKey: o,
            itemRemoteAuthority: r
          }).catch(a => {
            console.error("[ExplorerOrchestratorService] fetch failed", {
              remoteAuthority: n,
              workspaceItemsKey: s,
              cacheStorageKey: o,
              error: a
            });
          });
        }
        async _fetchWorkspaceRepositoriesIfNeeded({
          workspaceIdentifier: e,
          providerCallback: t,
          workspaceItemsKey: n,
          cacheStorageKey: i,
          itemRemoteAuthority: r
        }) {
          if (await this._hydrateWorkspaceCacheIfNeeded(e, n, i), !this._isProviderRegistrationActive(e, t) || this._loadedWorkspaceCacheKeys.has(n) || this._workspaceCacheKeysInFlight.has(n) || this._loadedRemoteAuthorityCacheKeys.has(i) || this._remoteAuthorityCacheKeysInFlight.has(i)) return;
          this._workspaceCacheKeysInFlight.add(n), this._remoteAuthorityCacheKeysInFlight.add(i);
          const s = new So(),
            o = t({
              maxDepth: MEe._SCAN_MAX_DEPTH
            }, s.token);
          let a;
          const c = new Promise((l, u) => {
            a = setTimeout(() => {
              s.cancel(), u(new Error(`Explorer provider warmup timed out after ${MEe._FETCH_TIMEOUT_MS}ms`));
            }, MEe._FETCH_TIMEOUT_MS);
          });
          try {
            const l = await Promise.race([o, c]);
            if (!this._isProviderRegistrationActive(e, t) && !this._hasExplorerProviderForRemoteAuthority(i) || (await this._setWorkspaceItemsForRemoteAuthority(i, r, l), !this._hasExplorerProviderForRemoteAuthority(i))) return;
            this._loadedRemoteAuthorityCacheKeys.add(i), this._explorerOrchestratorCacheService.saveWorkspaceRemoteExplorerItems(i, {
              remoteAuthority: r,
              sourceWorkspaceId: e.id,
              repositories: l.map(u => ({
                path: u.path,
                displayPath: u.displayPath,
                remotes: u.remotes.map(qYh)
              })),
              savedAtMs: Date.now()
            });
          } finally {
            a !== void 0 && clearTimeout(a), s.dispose(!0), this._workspaceCacheKeysInFlight.delete(n), this._remoteAuthorityCacheKeysInFlight.delete(i);
          }
        }
        dispose() {
          super.dispose(), this._workspaceExplorerProviders.clear(), this._remoteExplorerItemsByWorkspace.clear(), this._loadedWorkspaceCacheKeys.clear(), this._workspaceCacheKeysInFlight.clear(), this._loadedRemoteAuthorityCacheKeys.clear(), this._remoteAuthorityCacheKeysInFlight.clear(), this._cacheHydrationPromises.clear();
        }
      }, MEe._FETCH_TIMEOUT_MS = 15e3, MEe._CACHE_STALE_AFTER_MS = 1440 * 60 * 1e3, MEe._SCAN_MAX_DEPTH = 4, MEe = re([C(0, nr), C(1, j3o), C(2, JD), C(3, G2)], MEe), un(mUn, MEe, 1, 1);
    }
  });
function W8_(e) {
  return e.type === "gitRepo" ? e.url : e.repoUrl;
}
function G8_(e) {
  return eFn(j8_(e));
}
function j8_(e) {
  switch (e.type) {
    case "gitRepo":
      return ICt(e.url) === void 0 ? e.scmRepoNodeId : e.mirrorGithubNodeId ?? e.scmRepoNodeId;
    case "personal":
      return;
    default:
      return e;
  }
}
function gUn(e) {
  return Epo(e) ?? a0(e);
}
function V8_(e) {
  return [e.repoUrl, e.originRepoUrl].filter(t => !!t);
}
function V3o(e) {
  const t = new Map();
  for (const n of e) {
    const i = gUn(n);
    i.length > 0 && !t.has(i) && t.set(i, n);
  }
  return [...t.values()];
}
function zYh(e) {
  const t = q3o.get(e);
  if (t !== void 0) return t;
  const n = new Map(),
    i = new Map();
  for (const s of e) {
    const o = G8_(s);
    if (!o) continue;
    const a = W8_(s),
      c = gUn(a);
    n.has(c) || n.set(c, o);
    const l = i.get(o);
    l === void 0 ? i.set(o, [a]) : l.push(a);
  }
  const r = {
    firstGithubNodeIdByIdentity: n,
    templateRepoUrlsByGithubNodeId: i
  };
  return q3o.set(e, r), r;
}
function Par(e, t) {
  const n = V3o(e.repoUrls),
    i = n.length === 1 ? gUn(n[0]) : void 0,
    r = eFn(e.githubNodeId) || (i === void 0 ? void 0 : zYh(t).firstGithubNodeIdByIdentity.get(i));
  return n.length !== 1 || !r ? n : V3o([...n, ...(zYh(t).templateRepoUrlsByGithubNodeId.get(r) ?? [])]);
}
function q8_(e, t) {
  const n = V3o(e.repoUrls);
  return n.length === 0 ? [] : n.length > 1 ? [[...n].map(gUn).sort().join("|")] : [...new Set(Par(e, t).map(gUn).filter(Boolean))];
}
var q3o,
  z3o = W({
    "repoAssociation.js"() {
      "use strict";

      I(), Il(), Kw(), q3o = new WeakMap();
    }
  });
function z8_(e) {
  if (e.remoteAuthority.length === 0) return Ae.file(e.path);
  const t = e.path.startsWith("/") ? e.path : `/${e.path}`;
  return Ae.from({
    scheme: "vscode-remote",
    authority: e.remoteAuthority,
    path: t
  });
}
function K8_(e) {
  const t = new Set();
  for (const n of e.remotes) n.fetchUrl && t.add(a0(n.fetchUrl)), n.pushUrl && t.add(a0(n.pushUrl));
  return t.size > 0 ? [...t] : void 0;
}
function Y8_(e) {
  return `${e.remoteAuthority}
${e.path}`;
}
function X8_(e) {
  if (e.length === 0) return [];
  const t = [...new Map(e.map(i => [Y8_(i), i])).values()],
    n = new Map();
  for (const i of t) {
    const r = {
        id: i.workspaceId,
        uri: z8_(i)
      },
      s = K8_(i),
      o = {
        type: "workspace",
        id: `workspace:${r.id}`,
        name: bDo(r),
        workspaceIdentifier: r,
        remoteAuthority: i.remoteAuthority || void 0,
        repoUrls: s,
        displayPath: i.displayPath || void 0
      };
    n.set(o.workspaceIdentifier.id, o);
  }
  return [...n.values()];
}
var Z8_ = W({
  "explorerSuggestedProjects.js"() {
    "use strict";

    I(), Qt(), Kw(), fB();
  }
});
function K3o(e) {
  return XYh.test(e);
}
function xYt(e) {
  return e.replace(/\\/g, "/").replace(ZYh, "");
}
function Q8_(e) {
  const t = hp(e) ? e.uri : mk(e) ? e.configPath : void 0;
  return t?.scheme === ft.file && xYt(t.fsPath || t.path).startsWith("/tmp/");
}
function J8_(e, {
  localPathsIgnoreCase: t = !ff
} = {}) {
  const n = xYt(e.fsPath || e.path);
  return t && !e.authority ? n.toLowerCase() : n;
}
function KYh(e, t = {}) {
  const n = hp(e) ? e.uri : mk(e) ? e.configPath : void 0;
  return n ? n.scheme === ft.file ? `uri:${J8_(n, t)}` : `uri:${n.toString()}` : `id:${e.id}`;
}
function e7_(e, t) {
  if (!hp(e)) return e;
  const n = t.findCanonicalIdByFolderUri(e.uri);
  return n === void 0 ? e : {
    id: n,
    uri: e.uri
  };
}
function YYh(e) {
  try {
    if (e.folderUri) return {
      id: e.workspaceId,
      uri: Ae.parse(e.folderUri, !0)
    };
    if (e.configPath) return {
      id: e.workspaceId,
      configPath: Ae.parse(e.configPath, !0)
    };
    const t = e.paths.length === 1 ? e.paths[0]?.uri : void 0;
    return t ? {
      id: e.workspaceId,
      uri: t
    } : void 0;
  } catch {
    return;
  }
}
var XYh,
  ZYh,
  AYt = W({
    "canonicalWorkspaceIdentifier.js"() {
      "use strict";

      I(), hi(), qn(), di(), Qt(), j5n(), d0(), XYh = /^[0-9a-f]{32}$/, ZYh = /^\/private(?=\/(?:tmp|var|etc)(?:\/|$))/;
    }
  });
function t7_(e) {
  const t = new Map();
  for (const n of e.getAllMetadata()) t.set(n.workspaceId, n);
  return t;
}
function n7_(e) {
  if (!e) return;
  const t = Qxo(e);
  return t.length > 0 ? t : void 0;
}
function i7_(e, t) {
  if (!(t?.worktreeInfo?.isWorktree !== !0 || !hp(e))) return e.uri.fsPath || e.uri.path;
}
function Y3o(e, t, n) {
  if (!F8(e)) return fUn(e, {
    remoteAuthority: t,
    repoUrls: n7_(n),
    displayPath: n?.displayPath,
    worktreePath: i7_(e, n)
  });
}
function QYh(e) {
  const t = YYh(e);
  if (t) return JYh(e, t);
}
function JYh(e, t) {
  const n = hp(t) && t.uri.authority || void 0;
  return Y3o(t, n, e);
}
async function r7_(e, t, n) {
  if (N0t(t)) {
    const {
      workspace: r
    } = t;
    return Y3o(r, t.remoteAuthority, n.get(r.id));
  }
  if (!WTe(t)) return;
  const i = await e.getSingleFolderWorkspaceIdentifier(t.folderUri);
  if (i) return Y3o(i, t.remoteAuthority ?? t.folderUri.authority, n.get(i.id));
}
async function s7_(e, t, n, i) {
  const r = Math.max(1, i?.concurrency ?? eXh),
    s = new pA(r),
    o = await Promise.all(t.workspaces.map(c => s.queue(async () => {
      try {
        return await r7_(e, c, n);
      } catch {
        return;
      }
    }))),
    a = new Map();
  for (const c of o) !c || !RYt(c) || a.has(c.workspaceIdentifier.id) || a.set(c.workspaceIdentifier.id, c);
  return a;
}
var eXh,
  tXh = W({
    "recentlyOpenedWorkspaceProjects.js"() {
      "use strict";

      I(), FR(), gn(), di(), fB(), AYt(), d0(), M$e(), eXh = 12;
    }
  });
function o7_(e, t) {
  const n = y9n(t);
  if (n.length === 0) return [];
  const i = new Map();
  for (const r of e.getAllMetadata()) {
    if (!n1_(n, Qxo(r))) continue;
    const s = YYh(r);
    if (!s) continue;
    const o = e7_(s, e),
      a = KYh(o),
      c = {
        metadata: r,
        workspaceIdentifier: o
      },
      l = i.get(a);
    l ? l.push(c) : i.set(a, [c]);
  }
  return [...i].map(([r, s]) => ({
    canonicalKey: r,
    candidates: s.sort((o, a) => Number(K3o(a.metadata.workspaceId)) - Number(K3o(o.metadata.workspaceId)))
  }));
}
var nXh = W({
  "workspaceMetadataCandidates.js"() {
    "use strict";

    I(), AYt(), d0();
  }
});
function iXh(e) {
  return e.type === "workspace";
}
function a7_(e) {
  return e.type === "repo";
}
function c7_(e) {
  return `workspace:${e.id}`;
}
function fUn(e, t = {}) {
  return {
    type: "workspace",
    id: c7_(e),
    workspaceIdentifier: e,
    name: bDo(e),
    remoteAuthority: t.remoteAuthority ?? jAh(e),
    repoUrls: t.repoUrls && t.repoUrls.length > 0 ? t.repoUrls : void 0,
    displayPath: t.displayPath,
    worktreePath: t.worktreePath,
    worktreeBranchName: t.worktreeBranchName,
    worktreeRetentionPolicy: t.worktreeRetentionPolicy,
    sourceRepoRootPath: t.sourceRepoRootPath,
    lastUsedAt: t.lastUsedAt
  };
}
function rXh(e) {
  if (e.worktreePath) return Ae.file(e.worktreePath);
  const {
    workspaceIdentifier: t
  } = e;
  if (hp(t)) return t.uri;
  if (mk(t)) return t.configPath;
}
function sXh(e) {
  return QLe(rXh(e));
}
function l7_(e) {
  return e.worktreeRetentionPolicy === "permanent" ? !1 : e.worktreeRetentionPolicy === "taskScoped" ? !0 : sXh(e);
}
function RYt(e) {
  return !l7_(e);
}
function u7_(e) {
  return e.filter(t => RYt(t));
}
function d7_(e, t) {
  const n = [],
    i = new Set(),
    r = s => {
      i.has(s.workspaceIdentifier.id) || !RYt(s) || (i.add(s.workspaceIdentifier.id), n.push(s));
    };
  for (const s of e) iXh(s) && r(s);
  for (const s of t) r(s);
  return n;
}
function h7_(e, t) {
  return e.worktreePath ? !0 : t.getMetadata(e.workspaceIdentifier)?.worktreeInfo?.isWorktree === !0;
}
function p7_(e) {
  return `repo:${[...e].sort().join(",")}`;
}
function m7_(e, t, n) {
  const i = Lar(e),
    r = i[0] ?? e[0] ?? "",
    s = n?.trim();
  return {
    type: "repo",
    id: p7_(i),
    repoUrls: i,
    name: s && s.length > 0 ? s : iTt(r),
    lastUsedAt: t
  };
}
function g7_(e) {
  const t = e.targetEnvironment.type === "existing" ? e.targetEnvironment.environment : e.environment.value,
    n = RNe(e.trackedGitRepos.value);
  if (mk(t)) return fUn(t, {
    lastUsedAt: e.createdAt,
    repoUrls: n.length > 0 ? n : void 0
  });
  if (n.length > 0) {
    const i = n.length > 1 && e.targetEnvironment.type === "new" ? e.targetEnvironment.environment.name.trim() || "Untitled" : void 0,
      r = e.targetEnvironment.type === "new" ? e.targetEnvironment.environment.logicalEnvironmentId?.trim() : void 0,
      s = m7_(n, e.createdAt, i);
    return r ? {
      ...s,
      logicalEnvironmentId: r
    } : s;
  }
  return fUn(t, {
    lastUsedAt: e.createdAt
  });
}
function f7_(e, t, n) {
  const i = new Set(),
    r = [];
  for (const s of e) {
    if (s.createdAt < t || F8(s.environment.value)) continue;
    const o = s.targetEnvironment,
      a = o?.type === "existing" ? o.environment : s.environment.value;
    if (F8(a) || !hp(a) && !mk(a)) continue;
    const c = fUn(a, {
      lastUsedAt: s.createdAt,
      repoUrls: RNe(s.trackedGitRepos.value)
    });
    RYt(c) && (i.has(c.id) || (i.add(c.id), r.push(c), n?.push(s)));
  }
  return r;
}
function Lar(e) {
  return [...y9n(e)].sort();
}
function qTt(e) {
  const t = [...new Set((e ?? []).map(n => BM(n)).filter(Boolean))].sort();
  if (t.length !== 0) return t.join("|");
}
function v7_(e, t) {
  if (!e) return [];
  const n = Lar(e.repoUrls);
  if (n.length > 0) return n;
  if (!bzi(e)) return Lar([k4n(e)]);
  const i = t.getMetadata(e.id);
  return i ? Lar(Qxo(i)) : [];
}
function _7_(e) {
  return e.map(t => a0(t)).find(t => t.startsWith("github.com/"));
}
function b7_(e) {
  return qTt(e.repoUrls);
}
function y7_(e) {
  const t = ICt(e);
  if (t !== void 0) return `${t.owner}/${t.name}`.toLowerCase();
  const n = a0(e),
    i = n.indexOf("/");
  return i === -1 ? "" : n.slice(i + 1);
}
function S7_(e) {
  const t = new Set();
  for (const n of e) {
    const i = y7_(n);
    i.length > 0 && t.add(i);
  }
  return t.size <= 1;
}
function k7_(e, t) {
  let n;
  for (const i of t) {
    const r = Fjt(i);
    if (r.length === 0 || n !== void 0 && r !== n) return [];
    n = r;
  }
  return n === void 0 ? [] : S7h(e, n);
}
function w7_(e) {
  const t = X3o.get(e);
  if (t !== void 0) return t;
  const n = e.filter(i => Ipo(k4n(i)) !== "github");
  return X3o.set(e, n), n;
}
function C7_(e) {
  return Q8_(e.workspaceIdentifier);
}
function T7_(e) {
  const n = xYt(e).split("/").filter(i => i.length > 0);
  for (let i = 0; i < n.length - 1; i++) if (n[i].endsWith("-worktrees")) return !0;
  return !1;
}
function E7_(e, t, n) {
  const i = rXh(e);
  if (!i || i.scheme !== ft.file) return !1;
  const r = i.fsPath || i.path,
    s = xYt(r);
  if (h7_(e, n) && !sXh(e) || T7_(s)) return !0;
  if (s.startsWith("/tmp/")) {
    if (!t || !bzi(t)) return !0;
    const l = t.id;
    if (!hp(l) || l.uri.scheme !== ft.file) return !0;
    const u = l.uri.fsPath || l.uri.path;
    if (!u) return !0;
    const h = xYt(u);
    return s !== h;
  }
  if (!t || !bzi(t)) return !1;
  const o = t.id;
  if (!hp(o) || o.uri.scheme !== ft.file) return !1;
  const a = o.uri.fsPath || o.uri.path;
  if (!a) return !1;
  const c = xYt(a);
  return s === c || WO(s) !== WO(c) ? !1 : du(s) !== du(c);
}
function I7_(e) {
  return KYh(e.workspaceIdentifier);
}
function oXh(e, t, n) {
  return RYt(e) ? E7_(e, t, n) ? "suggested" : "primary" : "skip";
}
function x7_(e, t, n, i) {
  return t === "primary" ? oXh(e, n, i) : RYt(e) ? "suggested" : "skip";
}
function A7_(e, t, n) {
  const i = new Set(),
    r = [];
  for (const s of e) {
    if (s.createdAt < t || !F8(s.environment.value)) continue;
    if (RNe(s.trackedGitRepos.value).length === 0) {
      s.trackedGitRepos.value.length > 0 && n?.push(s);
      continue;
    }
    const o = g7_(s);
    !a7_(o) || i.has(o.id) || (i.add(o.id), r.push(o), n?.push(s));
  }
  return r;
}
function R7_(e, t) {
  return e === t ? !0 : !e || !t || e.length !== t.length ? !1 : e.every((n, i) => n === t[i]);
}
function aXh(e) {
  return e.type === "repo" ? e.logicalEnvironmentId : void 0;
}
function M7_(e, t) {
  const n = new Map(e.map(s => [s.id, s]));
  let i = e.length !== t.length;
  const r = t.map((s, o) => {
    const a = n.get(s.id);
    return a && a.lastUsedAt === s.lastUsedAt && a.name === s.name && R7_(a.repoUrls, s.repoUrls) && aXh(a) === aXh(s) ? (e[o] !== a && (i = !0), a) : (i = !0, s);
  });
  return i ? r : e;
}