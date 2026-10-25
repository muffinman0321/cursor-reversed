function WWf(t) {
  if (!t) return;
  const e = cg(t);
  return e.length > 0 ? e : void 0;
}
function GWf(t) {
  return {
    ...t,
    fetchUrl: WWf(t.fetchUrl),
    pushUrl: WWf(t.pushUrl)
  };
}
var RPn,
  e9e,
  CPi = L({
    "explorerOrchestratorService.js"() {
      "use strict";

      E(), Gl(), fo(), Ve(), mp(), Rr(), Sn(), Ug(), Un(), kt(), S_(), wr(), Bh(), HD(), ao(), kwl(), RPn = gl("explorerOrchestratorService"), e9e = class extends at {
        constructor(t, e, n, i) {
          super(), this._explorerOrchestratorCacheService = e, this._workspacesService = n, this._workspaceMetadataService = i, this._workspaceExplorerProviders = new Map(), this._remoteExplorerItems = new aa([]), this._remoteExplorerItemsByWorkspace = new Map(), this.remoteExplorerItems = this._remoteExplorerItems, this._loadedWorkspaceCacheKeys = new Set(), this._workspaceCacheKeysInFlight = new Set(), this._loadedRemoteAuthorityCacheKeys = new Set(), this._remoteAuthorityCacheKeysInFlight = new Set(), this._cacheHydrationPromises = new Map(), this._enabled = t.isGlass === !0;
        }
        registerExplorerProvider(t, e) {
          if (!this._enabled) return On(() => {});
          const n = this._toRemoteAuthorityCacheKey(this._getRemoteAuthority(t));
          return this._workspaceExplorerProviders.set(t, e), this._fetchRemoteAuthorityIfNeeded(t, e), On(() => {
            if (this._workspaceExplorerProviders.get(t) === e) {
              this._workspaceExplorerProviders.delete(t);
              const r = this._toWorkspaceItemsKey(t);
              this._remoteExplorerItemsByWorkspace.delete(r), this._loadedWorkspaceCacheKeys.delete(r), this._workspaceCacheKeysInFlight.delete(r), this._cacheHydrationPromises.delete(r), this._hasExplorerProviderForRemoteAuthority(n) || (this._loadedRemoteAuthorityCacheKeys.delete(n), this._remoteAuthorityCacheKeysInFlight.delete(n)), this._updateRemoteExplorerItems();
            }
          });
        }
        getRemoteExplorerItemsForOrigin(t) {
          const e = cg(t);
          return new I4e([this._remoteExplorerItems], n => !this._enabled || e.length === 0 ? [] : n.flatMap(i => {
            const r = Array.from(i.remotes).filter(s => this._remoteMatchesNormalizedGitOrigin(s, e)).map(s => ({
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
        _remoteMatchesNormalizedGitOrigin(t, e) {
          return (t.fetchUrl ?? "") === e ? !0 : (t.pushUrl ?? "") === e;
        }
        _getRemoteAuthority(t) {
          return N0(this._workspaceMetadataService, t);
        }
        _getWorkspaceRoot(t) {
          if (Kl(t)) return t.uri;
          if (Eh(t)) return Dc(t.configPath);
        }
        _toWorkspaceItemsKey(t) {
          return t.id;
        }
        _toRemoteAuthorityCacheKey(t) {
          return t && t.length > 0 ? t : "local";
        }
        _toRepositoryUri(t, e, n) {
          if (t) return byr(t, n);
          if (e.length === 0) return Xw.isAbsolute(n) ? st.file(n) : void 0;
          if (n.startsWith("/")) return st.from({
            scheme: "vscode-remote",
            authority: e,
            path: n
          });
        }
        async _toRemoteExplorerItems(t, e, n) {
          const i = this._getWorkspaceRoot(t);
          return (await Promise.all(n.map(async s => {
            const o = this._toRepositoryUri(i, e, s.path);
            if (!o) return;
            const a = await this._workspacesService.getSingleFolderWorkspaceIdentifier(o);
            if (a) return {
              workspaceId: a.id,
              remoteAuthority: e,
              path: s.path,
              displayPath: s.displayPath,
              remotes: new Set(s.remotes.map(GWf))
            };
          }))).filter(s => s !== void 0);
        }
        _setWorkspaceItems(t, e) {
          this._remoteExplorerItemsByWorkspace.set(t, e), this._updateRemoteExplorerItems();
        }
        _isProviderRegistrationActive(t, e) {
          return this._workspaceExplorerProviders.get(t) === e;
        }
        _hasExplorerProviderForRemoteAuthority(t) {
          for (const e of this._workspaceExplorerProviders.keys()) if (this._toRemoteAuthorityCacheKey(this._getRemoteAuthority(e)) === t) return !0;
          return !1;
        }
        async _setWorkspaceItemsForRemoteAuthority(t, e, n) {
          for (const i of this._workspaceExplorerProviders.keys()) {
            if (this._toRemoteAuthorityCacheKey(this._getRemoteAuthority(i)) !== t) continue;
            const r = this._toWorkspaceItemsKey(i),
              s = await this._toRemoteExplorerItems(i, e, n);
            this._workspaceExplorerProviders.has(i) && (this._setWorkspaceItems(r, s), this._loadedWorkspaceCacheKeys.add(r));
          }
        }
        _updateRemoteExplorerItems() {
          this._remoteExplorerItems.set(Array.from(this._remoteExplorerItemsByWorkspace.values()).flat());
        }
        _isCachePayloadStale(t) {
          return !Number.isFinite(t) || t <= 0 ? !0 : Date.now() - t > e9e._CACHE_STALE_AFTER_MS;
        }
        async _hydrateWorkspaceCacheIfNeeded(t, e, n) {
          let i = this._cacheHydrationPromises.get(e);
          i || (i = (async () => {
            const r = await this._explorerOrchestratorCacheService.loadWorkspaceRemoteExplorerItems(n);
            r && (this._setWorkspaceItems(e, await this._toRemoteExplorerItems(t, r.remoteAuthority, r.repositories)), this._isCachePayloadStale(r.savedAtMs) || (this._loadedWorkspaceCacheKeys.add(e), this._loadedRemoteAuthorityCacheKeys.add(n)));
          })().catch(r => {
            console.error("[ExplorerOrchestratorService] cache hydration failed", {
              workspaceItemsKey: e,
              cacheStorageKey: n,
              error: r
            });
          }), this._cacheHydrationPromises.set(e, i)), await i;
        }
        _fetchRemoteAuthorityIfNeeded(t, e) {
          if (!this._enabled) return;
          const n = this._getRemoteAuthority(t),
            i = v2(n),
            r = n ?? "",
            s = this._toWorkspaceItemsKey(t),
            o = this._toRemoteAuthorityCacheKey(n);
          i || this._fetchWorkspaceRepositoriesIfNeeded({
            workspaceIdentifier: t,
            providerCallback: e,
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
          workspaceIdentifier: t,
          providerCallback: e,
          workspaceItemsKey: n,
          cacheStorageKey: i,
          itemRemoteAuthority: r
        }) {
          if (await this._hydrateWorkspaceCacheIfNeeded(t, n, i), !this._isProviderRegistrationActive(t, e) || this._loadedWorkspaceCacheKeys.has(n) || this._workspaceCacheKeysInFlight.has(n) || this._loadedRemoteAuthorityCacheKeys.has(i) || this._remoteAuthorityCacheKeysInFlight.has(i)) return;
          this._workspaceCacheKeysInFlight.add(n), this._remoteAuthorityCacheKeysInFlight.add(i);
          const s = new Al(),
            o = e({
              maxDepth: e9e._SCAN_MAX_DEPTH
            }, s.token);
          let a;
          const l = new Promise((c, u) => {
            a = setTimeout(() => {
              s.cancel(), u(new Error(`Explorer provider warmup timed out after ${e9e._FETCH_TIMEOUT_MS}ms`));
            }, e9e._FETCH_TIMEOUT_MS);
          });
          try {
            const c = await Promise.race([o, l]);
            if (!this._isProviderRegistrationActive(t, e) && !this._hasExplorerProviderForRemoteAuthority(i) || (await this._setWorkspaceItemsForRemoteAuthority(i, r, c), !this._hasExplorerProviderForRemoteAuthority(i))) return;
            this._loadedRemoteAuthorityCacheKeys.add(i), this._explorerOrchestratorCacheService.saveWorkspaceRemoteExplorerItems(i, {
              remoteAuthority: r,
              sourceWorkspaceId: t.id,
              repositories: c.map(u => ({
                path: u.path,
                displayPath: u.displayPath,
                remotes: u.remotes.map(GWf)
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
      }, e9e._FETCH_TIMEOUT_MS = 15e3, e9e._CACHE_STALE_AFTER_MS = 1440 * 60 * 1e3, e9e._SCAN_MAX_DEPTH = 4, e9e = Ae([F(0, cs), F(1, qfs), F(2, sN), F(3, tg)], e9e), Cn(RPn, e9e, 1, 1);
    }
  });
function Mv0(t) {
  return t.type === "gitRepo" ? t.url : t.repoUrl;
}
function Dv0(t) {
  return FFe(Nv0(t));
}
function Nv0(t) {
  switch (t.type) {
    case "gitRepo":
      return bpe(t.url) === void 0 ? t.scmRepoNodeId : t.mirrorGithubNodeId ?? t.scmRepoNodeId;
    case "personal":
      return;
    default:
      return t;
  }
}
function PG(t) {
  return LIn(t) ?? cg(t);
}
function PPn(t) {
  return [t.repoUrl, t.originRepoUrl].filter(e => !!e);
}
function Lv0(t) {
  const e = new Set();
  for (const n of t) {
    const i = PPn(n),
      r = i.find(ube),
      s = i.some(o => !ube(o));
    r !== void 0 && s && e.add(r);
  }
  return [...e];
}
function Ov0({
  githubRepoUrl: t,
  originRepoUrl: e,
  mirrorSourceForge: n,
  checkoutProven: i = !1,
  preferOriginOverride: r = !1
}) {
  if (r || n === "origin") return PG(e);
  if (n === "github" || i) return PG(t);
}
function wwl(t) {
  const e = new Map();
  for (const n of t) {
    const i = PG(n);
    i.length > 0 && !e.has(i) && e.set(i, n);
  }
  return [...e.values()];
}
function qWf(t) {
  const e = Cwl.get(t);
  if (e !== void 0) return e;
  const n = new Map(),
    i = new Map();
  for (const s of t) {
    const o = Dv0(s);
    if (!o) continue;
    const a = Mv0(s),
      l = PG(a);
    n.has(l) || n.set(l, o);
    const c = i.get(o);
    c === void 0 ? i.set(o, [a]) : c.push(a);
  }
  const r = {
    firstGithubNodeIdByIdentity: n,
    templateRepoUrlsByGithubNodeId: i
  };
  return Cwl.set(t, r), r;
}
function MPn(t, e) {
  const n = wwl(t.repoUrls),
    i = n.length === 1 ? PG(n[0]) : void 0,
    r = FFe(t.githubNodeId) || (i === void 0 ? void 0 : qWf(e).firstGithubNodeIdByIdentity.get(i));
  return n.length !== 1 || !r ? n : wwl([...n, ...(qWf(e).templateRepoUrlsByGithubNodeId.get(r) ?? [])]);
}
function TPi(t, e) {
  const n = wwl(t.repoUrls);
  return n.length === 0 ? [] : n.length > 1 ? [[...n].map(PG).sort().join("|")] : [...new Set(MPn(t, e).map(PG).filter(Boolean))];
}
var Cwl,
  IIt = L({
    "repoAssociation.js"() {
      "use strict";

      E(), zo(), S_(), Cwl = new WeakMap();
    }
  });
function Fv0(t) {
  if (t.remoteAuthority.length === 0) return st.file(t.path);
  const e = t.path.startsWith("/") ? t.path : `/${t.path}`;
  return st.from({
    scheme: "vscode-remote",
    authority: t.remoteAuthority,
    path: e
  });
}
function Bv0(t) {
  const e = new Set();
  for (const n of t.remotes) n.fetchUrl && e.add(cg(n.fetchUrl)), n.pushUrl && e.add(cg(n.pushUrl));
  return e.size > 0 ? [...e] : void 0;
}
function Uv0(t) {
  return `${t.remoteAuthority}
${t.path}`;
}
function zWf(t) {
  if (t.length === 0) return [];
  const e = [...new Map(t.map(i => [Uv0(i), i])).values()],
    n = new Map();
  for (const i of e) {
    const r = {
        id: i.workspaceId,
        uri: Fv0(i)
      },
      s = Bv0(i),
      o = {
        type: "workspace",
        id: `workspace:${r.id}`,
        name: RF(r),
        workspaceIdentifier: r,
        remoteAuthority: i.remoteAuthority || void 0,
        repoUrls: s,
        displayPath: i.displayPath || void 0
      };
    n.set(o.workspaceIdentifier.id, o);
  }
  return [...n.values()];
}
var VWf = L({
  "explorerSuggestedProjects.js"() {
    "use strict";

    E(), Sn(), S_(), i1();
  }
});
function Twl(t) {
  return XWf.test(t);
}
function DPn(t) {
  return t.replace(/\\/g, "/").replace(QWf, "");
}
function EPi(t) {
  const e = Kl(t) ? t.uri : Eh(t) ? t.configPath : void 0;
  return e?.scheme === Mt.file && DPn(e.fsPath || e.path).startsWith("/tmp/");
}
function KWf(t, {
  localPathsIgnoreCase: e = !n_
} = {}) {
  const n = DPn(t.fsPath || t.path);
  return e && !t.authority ? n.toLowerCase() : n;
}
function P$(t, e = {}) {
  const n = Kl(t) ? t.uri : Eh(t) ? t.configPath : void 0;
  return n ? n.scheme === Mt.file ? `uri:${KWf(n, e)}` : `uri:${n.toString()}` : `id:${t.id}`;
}
function Ewl(t, e) {
  if (!Kl(t)) return t;
  const n = e.findCanonicalIdByFolderUri(t.uri);
  return n === void 0 ? t : {
    id: n,
    uri: t.uri
  };
}
function IPi(t, e) {
  const n = e.findCanonicalIdByFolderUri(t);
  return n !== void 0 ? {
    id: n,
    uri: t
  } : ZVt(t);
}
function xPi(t) {
  try {
    if (t.folderUri) return {
      id: t.workspaceId,
      uri: st.parse(t.folderUri, !0)
    };
    if (t.configPath) return {
      id: t.workspaceId,
      configPath: st.parse(t.configPath, !0)
    };
    const e = t.paths.length === 1 ? t.paths[0]?.uri : void 0;
    return e ? {
      id: t.workspaceId,
      uri: e
    } : void 0;
  } catch {
    return;
  }
}
function YWf(t, e) {
  if (e.length === 0) return;
  const n = new Set(e);
  for (const i of t.getAllMetadata()) {
    const r = xPi(i);
    if (r === void 0 || N0(t, r) !== void 0) continue;
    const s = Ecs(t, r, !1);
    if (s !== void 0 && s.length === n.size && s.every(a => n.has(a))) return Ewl(r, t);
  }
}
var XWf,
  QWf,
  Ale = L({
    "canonicalWorkspaceIdentifier.js"() {
      "use strict";

      E(), Yi(), Ri(), wr(), Sn(), JVt(), Bh(), XWf = /^[0-9a-f]{32}$/, QWf = /^\/private(?=\/(?:tmp|var|etc)(?:\/|$))/;
    }
  });
function Iwl(t) {
  const e = new Map();
  for (const n of t.getAllMetadata()) e.set(n.workspaceId, n);
  return e;
}
function jv0(t) {
  if (!t) return;
  const e = wpl(t);
  return e.length > 0 ? e : void 0;
}
function $v0(t, e) {
  if (!(e?.worktreeInfo?.isWorktree !== !0 || !Kl(t))) return t.uri.fsPath || t.uri.path;
}
function xwl(t, e, n) {
  if (!_b(t)) return hC(t, {
    remoteAuthority: e,
    repoUrls: jv0(n),
    displayPath: n?.displayPath,
    worktreePath: $v0(t, n)
  });
}
function zfs(t) {
  const e = xPi(t);
  if (e) return ZWf(t, e);
}
function ZWf(t, e) {
  const n = Kl(e) && e.uri.authority || void 0;
  return xwl(e, n, t);
}
async function Hv0(t, e, n) {
  if (jEi(e)) {
    const {
      workspace: r
    } = e;
    return xwl(r, e.remoteAuthority, n.get(r.id));
  }
  if (!zqe(e)) return;
  const i = await t.getSingleFolderWorkspaceIdentifier(e.folderUri);
  if (i) return xwl(i, e.remoteAuthority ?? e.folderUri.authority, n.get(i.id));
}
async function JWf(t, e, n, i) {
  const r = Math.max(1, i?.concurrency ?? eGf),
    s = new Rx(r),
    o = await Promise.all(e.workspaces.map(l => s.queue(async () => {
      try {
        return await Hv0(t, l, n);
      } catch {
        return;
      }
    }))),
    a = new Map();
  for (const l of o) !l || !Nlt(l) || a.has(l.workspaceIdentifier.id) || a.set(l.workspaceIdentifier.id, l);
  return a;
}
var eGf,
  APi = L({
    "recentlyOpenedWorkspaceProjects.js"() {
      "use strict";

      E(), HD(), Xn(), wr(), i1(), Ale(), Bh(), O_(), eGf = 12;
    }
  });
function tGf(t, e) {
  const n = Ize(e);
  if (n.length === 0) return [];
  const i = new Map();
  for (const r of t.getAllMetadata()) {
    if (!Cpl(n, wpl(r))) continue;
    const s = xPi(r);
    if (!s) continue;
    const o = Ewl(s, t),
      a = P$(o),
      l = {
        metadata: r,
        workspaceIdentifier: o
      },
      c = i.get(a);
    c ? c.push(l) : i.set(a, [l]);
  }
  return [...i].map(([r, s]) => ({
    canonicalKey: r,
    candidates: s.sort((o, a) => Number(Twl(a.metadata.workspaceId)) - Number(Twl(o.metadata.workspaceId)))
  }));
}
var nGf = L({
  "workspaceMetadataCandidates.js"() {
    "use strict";

    E(), Ale(), Bh();
  }
});
function lS(t) {
  return t.type === "workspace";
}
function RPi(t) {
  return t.type === "repo";
}
function Wv0(t) {
  return `workspace:${t.id}`;
}
function hC(t, e = {}) {
  return {
    type: "workspace",
    id: Wv0(t),
    workspaceIdentifier: t,
    name: RF(t),
    remoteAuthority: e.remoteAuthority ?? hKt(t),
    repoUrls: e.repoUrls && e.repoUrls.length > 0 ? e.repoUrls : void 0,
    displayPath: e.displayPath,
    worktreePath: e.worktreePath,
    worktreeBranchName: e.worktreeBranchName,
    worktreeRetentionPolicy: e.worktreeRetentionPolicy,
    sourceRepoRootPath: e.sourceRepoRootPath,
    lastUsedAt: e.lastUsedAt
  };
}
function iGf(t) {
  return typeof t == "string" && t.length > 0 && bPe(st.file(t));
}
function NPn(t) {
  if (t.worktreePath) return st.file(t.worktreePath);
  const {
    workspaceIdentifier: e
  } = t;
  if (Kl(e)) return e.uri;
  if (Eh(e)) return e.configPath;
}
function rGf(t, e) {
  const n = [],
    i = NPn(t);
  if (i && n.push(i), Eh(t.workspaceIdentifier)) for (const s of e?.paths ?? []) n.push(s.uri);
  Kl(t.workspaceIdentifier) && n.push(t.workspaceIdentifier.uri);
  const r = new Set();
  return n.filter(s => {
    const o = s.toString();
    return r.has(o) ? !1 : (r.add(o), !0);
  });
}
function sGf(t, e, n, i) {
  let r;
  for (const s of e) {
    const o = n.get(s.workspaceIdentifier.id);
    for (const a of rGf(s, o)) {
      if (!t2(t, a)) continue;
      const l = a.fsPath.length;
      (!r || (i ? l > r.rootLength : l < r.rootLength)) && (r = {
        project: s,
        rootLength: l
      });
    }
  }
  return r;
}
function Gv0(t, e, n, i) {
  let r;
  for (const [o, a] of (i?.preferProjectTiers ?? []).entries()) {
    if (a.length === 0) continue;
    const l = sGf(t, a, n, o === 0);
    if (l) {
      r = {
        ...l,
        tierIndex: o
      };
      break;
    }
  }
  const s = sGf(t, e, n, !0);
  return r?.project ?? s?.project;
}
function qv0(t, e, n) {
  for (const i of rGf(e, n)) {
    const r = eDo.relativePath(i, t);
    if (r && r.length > 0 && !r.startsWith("..")) return r;
  }
}
function hVe(t) {
  return bPe(NPn(t));
}
function zv0(t) {
  return t.worktreeRetentionPolicy === "permanent" ? !1 : t.worktreeRetentionPolicy === "taskScoped" ? !0 : hVe(t);
}
function Nlt(t) {
  return !zv0(t);
}
function Vv0(t) {
  return t.filter(e => Nlt(e));
}
function Kv0(t, e) {
  const n = [],
    i = new Set(),
    r = s => {
      i.has(s.workspaceIdentifier.id) || !Nlt(s) || (i.add(s.workspaceIdentifier.id), n.push(s));
    };
  for (const s of t) lS(s) && r(s);
  for (const s of e) r(s);
  return n;
}
function Yv0(t, e) {
  return t.worktreePath ? !0 : e.getMetadata(t.workspaceIdentifier)?.worktreeInfo?.isWorktree === !0;
}
function Xv0(t) {
  return `repo:${[...t].sort().join(",")}`;
}
function Rle(t, e, n) {
  const i = Vfs(t),
    r = i[0] ?? t[0] ?? "",
    s = n?.trim();
  return {
    type: "repo",
    id: Xv0(i),
    repoUrls: i,
    name: s && s.length > 0 ? s : FC(r),
    lastUsedAt: e
  };
}
function oGf(t) {
  const e = t.targetEnvironment.type === "existing" ? t.targetEnvironment.environment : t.environment.value,
    n = Fk(t.trackedGitRepos.value);
  if (Eh(e)) return hC(e, {
    lastUsedAt: t.createdAt,
    repoUrls: n.length > 0 ? n : void 0
  });
  if (n.length > 0) {
    const i = n.length > 1 && t.targetEnvironment.type === "new" ? t.targetEnvironment.environment.name.trim() || "Untitled" : void 0,
      r = t.targetEnvironment.type === "new" ? t.targetEnvironment.environment.logicalEnvironmentId?.trim() : void 0,
      s = Rle(n, t.createdAt, i);
    return r ? {
      ...s,
      logicalEnvironmentId: r
    } : s;
  }
  return hC(e, {
    lastUsedAt: t.createdAt
  });
}
function Qv0(t, e) {
  return t.type === "repo" && e.type === "repo" ? t.repoUrls.length !== e.repoUrls.length ? !1 : t.repoUrls.every(n => e.repoUrls.includes(n)) : t.type === "workspace" && e.type === "workspace" ? t.workspaceIdentifier.id === e.workspaceIdentifier.id : !1;
}
function aGf(t, e, n) {
  const i = new Set(),
    r = [];
  for (const s of t) {
    if (s.createdAt < e || _b(s.environment.value)) continue;
    const o = s.targetEnvironment,
      a = o?.type === "existing" ? o.environment : s.environment.value;
    if (_b(a) || !Kl(a) && !Eh(a)) continue;
    const l = hC(a, {
      lastUsedAt: s.createdAt,
      repoUrls: Fk(s.trackedGitRepos.value)
    });
    Nlt(l) && (i.has(l.id) || (i.add(l.id), r.push(l), n?.push(s)));
  }
  return r;
}
function Vfs(t) {
  return [...Ize(t)].sort();
}
function HYt(t) {
  const e = [...new Set((t ?? []).map(n => tf(n)).filter(Boolean))].sort();
  if (e.length !== 0) return e.join("|");
}
function LPn(t, e) {
  if (!t) return [];
  const n = Vfs(t.repoUrls);
  if (n.length > 0) return n;
  if (!Ues(t)) return Vfs([wYt(t)]);
  const i = e.getMetadata(t.id);
  return i ? Vfs(wpl(i)) : [];
}
function lGf(t) {
  return t.map(e => cg(e)).find(e => e.startsWith("github.com/"));
}
function Zv0(t) {
  return HYt(t.repoUrls);
}
function Jv0(t) {
  const e = bpe(t);
  if (e !== void 0) return `${e.owner}/${e.name}`.toLowerCase();
  const n = cg(t),
    i = n.indexOf("/");
  return i === -1 ? "" : n.slice(i + 1);
}
function e_0(t) {
  const e = new Set();
  for (const n of t) {
    const i = Jv0(n);
    i.length > 0 && e.add(i);
  }
  return e.size <= 1;
}
function t_0(t, e) {
  let n;
  for (const i of e) {
    const r = EM(i);
    if (r.length === 0 || n !== void 0 && r !== n) return [];
    n = r;
  }
  return n === void 0 ? [] : X5f(t, n);
}
function n_0(t) {
  const e = Dwl.get(t);
  if (e !== void 0) return e;
  const n = t.filter(i => lXa(wYt(i)) !== "github");
  return Dwl.set(t, n), n;
}
function Awl(t) {
  return EPi(t.workspaceIdentifier);
}
function i_0(t) {
  const n = DPn(t).split("/").filter(i => i.length > 0);
  for (let i = 0; i < n.length - 1; i++) if (n[i].endsWith("-worktrees")) return !0;
  return !1;
}
function r_0(t, e, n) {
  const i = NPn(t);
  if (!i || i.scheme !== Mt.file) return !1;
  const r = i.fsPath || i.path,
    s = DPn(r);
  if (Yv0(t, n) && !hVe(t) || i_0(s)) return !0;
  if (s.startsWith("/tmp/")) {
    if (!e || !Ues(e)) return !0;
    const c = e.id;
    if (!Kl(c) || c.uri.scheme !== Mt.file) return !0;
    const u = c.uri.fsPath || c.uri.path;
    if (!u) return !0;
    const d = DPn(u);
    return s !== d;
  }
  if (!e || !Ues(e)) return !1;
  const o = e.id;
  if (!Kl(o) || o.uri.scheme !== Mt.file) return !1;
  const a = o.uri.fsPath || o.uri.path;
  if (!a) return !1;
  const l = DPn(a);
  return s === l || m4(s) !== m4(l) ? !1 : Yu(s) !== Yu(l);
}
function Rwl(t) {
  return P$(t.workspaceIdentifier);
}
function cGf(t, e) {
  const n = Rwl(e);
  return t.some(i => i.type === "workspace" && Rwl(i.project) === n);
}
function Pwl(t, e, n) {
  return Nlt(t) ? r_0(t, e, n) ? "suggested" : "primary" : "skip";
}
function s_0(t, e, n, i) {
  return e === "primary" ? Pwl(t, n, i) : Nlt(t) ? "suggested" : "skip";
}
function uGf(t, e, n) {
  const i = new Set(),
    r = [];
  for (const s of t) {
    if (s.createdAt < e || !_b(s.environment.value)) continue;
    if (Fk(s.trackedGitRepos.value).length === 0) {
      s.trackedGitRepos.value.length > 0 && n?.push(s);
      continue;
    }
    const o = oGf(s);
    !RPi(o) || i.has(o.id) || (i.add(o.id), r.push(o), n?.push(s));
  }
  return r;
}
function o_0(t, e) {
  return t === e ? !0 : !t || !e || t.length !== e.length ? !1 : t.every((n, i) => n === e[i]);
}
function dGf(t) {
  return t.type === "repo" ? t.logicalEnvironmentId : void 0;
}
function a_0(t, e) {
  const n = new Map(t.map(s => [s.id, s]));
  let i = t.length !== e.length;
  const r = e.map((s, o) => {
    const a = n.get(s.id);
    return a && a.lastUsedAt === s.lastUsedAt && a.name === s.name && o_0(a.repoUrls, s.repoUrls) && dGf(a) === dGf(s) ? (t[o] !== a && (i = !0), a) : (i = !0, s);
  });
  return i ? r : t;
}