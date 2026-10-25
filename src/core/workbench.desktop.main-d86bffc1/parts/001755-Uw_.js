function Uw_(e, t) {
  const n = [],
    i = new Set(),
    r = new Set();
  for (const s of e) switch (s.source) {
    case "user-local":
      {
        if (!t.includeUserLocal) break;
        const o = wIh(s);
        i.add(o), n.push(zIo(s, o));
        break;
      }
    case "extension":
      {
        if (t.includeExtension !== !0) break;
        const o = TIh(s);
        r.add(o), n.push(zIo(s, o));
        break;
      }
    case "claude-plugin":
      {
        const o = s.id.trim() || `claude-plugin:${s.name}`;
        n.push(zIo(s, o));
        break;
      }
    case "cursor-first-party":
    case "cursor-third-party":
      break;
    default:
      return s.source;
  }
  return {
    installedPlugins: n,
    userLocalPluginIds: i,
    extensionPluginIds: r
  };
}
async function EIh(e, t, n = lzt) {
  const i = await Promise.all(e.map(async s => {
      const o = String(s);
      try {
        const a = await op(t(s), n);
        return {
          id: o,
          plugins: a ?? []
        };
      } catch {
        return {
          id: o,
          plugins: []
        };
      }
    })),
    r = new Map();
  for (const {
    id: s,
    plugins: o
  } of i) r.set(s, o);
  return r;
}
async function $w_(e, t = lzt) {
  const i = ((await op(e.listMarketplacePlugins({}), t))?.plugins ?? []).map(PF);
  try {
    const s = (await op(e.listMarketplaces({}), t))?.marketplaces ?? [],
      o = [];
    for (const l of s) {
      const u = _Ih(l);
      u !== void 0 && o.push(u);
    }
    const a = await EIh(s.map(l => l.id), async l => [...(await e.listMarketplacePlugins({
        marketplaceId: l
      })).plugins].map(PF), t),
      c = new Map();
    for (const l of i) c.set(l.id, l);
    for (const l of a.values()) for (const u of l) c.set(u.id, u);
    return {
      allMarketplacePlugins: Array.from(c.values()),
      pluginsByMarketplaceId: a,
      marketplaces: o
    };
  } catch {
    return {
      allMarketplacePlugins: i,
      pluginsByMarketplaceId: new Map(),
      marketplaces: []
    };
  }
}
var mL,
  wtr,
  IIh,
  xIh,
  AIh,
  Ctr,
  Q7e,
  Ttr,
  W2 = W({
    "pluginsProviderService.js"() {
      "use strict";

      I(), $u(), gn(), Ct(), we(), Ya(), Nhe(), bu(), Qt(), eo(), yi(), Mn(), nt(), Xn(), OR(), Lk(), Vn(), di(), Tp(), Cw(), wo(), jr(), Ks(), VIo(), Zoe(), mL = vn("pluginsProviderService"), wtr = 3e4, IIh = 3e4, xIh = 4, AIh = "cursor.plugins.installedIds", Ctr = "user-local:", Q7e = new Map(), Ttr = class extends Ee {
        constructor(e, t, n, i, r, s, o) {
          super(), this._cursorAuthenticationService = e, this._workspaceContextService = t, this._workbenchEnvironmentService = n, this._experimentService = i, this._metricsService = r, this._logService = s, this._storageService = o, this._pluginsProvider = new S8(), this._providerWaitTimer = this._register(new on()), this._onDidPluginsChange = this._register(new be()), this.onDidPluginsChange = this._onDidPluginsChange.event, this._onDidPluginsChangeWithoutRefetch = this._register(new be()), this.onDidPluginsChangeWithoutRefetch = this._onDidPluginsChangeWithoutRefetch.event, this._onDidNewPluginsDetected = this._register(new be()), this.onDidNewPluginsDetected = this._onDidNewPluginsDetected.event, this._cacheByContext = new Map(), this._pluginsCache = Qo("pluginsCache", void 0), this.pluginsCache = this._pluginsCache, this._refreshInstalledPluginsQueued = !1, this._refreshInstalledPluginsPendingUseReplica = !0, this._allowEmptySnapshotByKey = new Set(), this._pluginComponentDataStaleByKey = new Set(), this._installedPluginsConsistencyByKey = new Map(), this._lastEffectiveInstalledPluginsByKey = new Map(), this._installedPluginsConversionByKey = new Map(), this._refreshMarketplacePluginsInFlightByKey = new Map(), this._catalogRefreshSeq = 0, this._lastPublishedCatalogSeq = 0, this._persistedInstalledIdsByKey = new Map(), this._onDidPluginsCacheChange = this._register(new be()), this.onDidPluginsCacheChange = this._onDidPluginsCacheChange.event, this._hydrateInstalledPluginIdsFromStorage(), this._register(t.onDidChangeWorkspaceFolders(() => this._refreshCacheObservable()));
          const a = () => Q7e.clear(),
            c = () => {
              a(), this._refreshCacheObservable();
            };
          e.addLoginChangedListener(c), this._register(en(() => e.removeLoginChangedListener(c))), this._register(en(() => this._resolvePendingProviderWait?.(void 0))), this._register(e.onDidChangeTeamIds(a)), this._maybeWarmMarketplacePluginsForCurrentContext();
        }
        _getCurrentCacheKey() {
          return Lw_(this._cursorAuthenticationService.getTeamId(), this._workspaceContextService.getWorkspace().folders.map(e => e.uri.toString()));
        }
        _refreshCacheObservable() {
          const e = this._getCurrentCacheKey();
          this._cacheByContext.has(e) || this._hydrateInstalledPluginIdsFromStorage(e), this._pluginsCache.set(this._cacheByContext.get(e), void 0, void 0), this._onDidPluginsCacheChange.fire(), this._maybeWarmMarketplacePluginsForCurrentContext();
        }
        _hydrateInstalledPluginIdsFromStorage(e) {
          const t = e ?? this._getCurrentCacheKey(),
            n = kIh(t),
            i = this._storageService.get(n, -1);
          if (i) try {
            const r = JSON.parse(i);
            if (!Array.isArray(r) || r.length === 0) return;
            const s = new Set(r.filter(o => typeof o.id == "string").map(o => o.id));
            s.size > 0 && this._persistedInstalledIdsByKey.set(t, s);
          } catch {}
        }
        _persistInstalledPluginIds(e, t) {
          const n = kIh(e),
            i = t.map(r => ({
              id: r.plugin.id,
              sources: [...r.sources]
            }));
          this._storageService.store(n, JSON.stringify(i), -1, 1);
        }
        _maybeWarmMarketplacePluginsForCurrentContext() {
          const e = this._getCurrentCacheKey();
          if (this._cacheByContext.get(e)?.allMarketplacePlugins !== void 0 || this._refreshMarketplacePluginsInFlightByKey.has(e)) return;
          const n = this._refreshMarketplacePluginsFromDashboardClient(e).finally(() => {
            this._refreshMarketplacePluginsInFlightByKey.delete(e);
          });
          this._refreshMarketplacePluginsInFlightByKey.set(e, n);
        }
        _getSharedMarketplaceSnapshotKey() {
          return String(this._cursorAuthenticationService.getTeamId() ?? "no-team");
        }
        async _getOrFetchSharedMarketplaceSnapshot(e) {
          const t = this._getSharedMarketplaceSnapshotKey();
          e.forceRefetch && Q7e.delete(t);
          let n = Q7e.get(t) ?? this._startSharedMarketplaceSnapshotFetch(t),
            i = await n;
          for (;;) {
            const r = Q7e.get(t);
            if (r === void 0 || r === n) return i;
            n = r;
            try {
              i = await n;
            } catch {}
          }
        }
        _startSharedMarketplaceSnapshotFetch(e) {
          const t = this._fetchMarketplaceSnapshotFromDashboard();
          Q7e.set(e, t);
          const n = () => {
            Q7e.get(e) === t && Q7e.delete(e);
          };
          return t.then(i => {
            i.complete || n();
          }, n), t;
        }
        async _fetchMarketplaceSnapshotFromDashboard() {
          const e = await this._cursorAuthenticationService.dashboardClient(),
            t = jIo(this._experimentService),
            n = await op(e.listMarketplacePlugins(new Ltt({}), {
              headers: od(zn())
            }), t),
            i = (n?.plugins ?? []).map(PF),
            r = await op(e.listMarketplaces(new DOn({}), {
              headers: od(zn())
            }), t),
            s = r?.marketplaces ?? [],
            o = [];
          for (const l of s) {
            const u = _Ih(l);
            u !== void 0 && o.push(u);
          }
          const a = await EIh(s.map(l => l.id), async l => [...(await e.listMarketplacePlugins(new Ltt({
              marketplaceId: l
            }), {
              headers: od(zn())
            })).plugins].map(PF), t),
            c = new Map();
          for (const l of i) c.set(l.id, l);
          for (const l of a.values()) for (const u of l) c.set(u.id, u);
          return {
            snapshot: {
              allMarketplacePlugins: Array.from(c.values()),
              pluginsByMarketplaceId: a,
              marketplaces: o
            },
            complete: n !== void 0 && r !== void 0
          };
        }
        async _refreshMarketplacePluginsFromDashboardClient(e, t = {
          forceRefetch: !1
        }) {
          const n = ++this._catalogRefreshSeq;
          try {
            const {
              snapshot: i
            } = await this._getOrFetchSharedMarketplaceSnapshot(t);
            if (n < this._lastPublishedCatalogSeq) return;
            this._lastPublishedCatalogSeq = n, this.setCachedPlugins({
              allMarketplacePlugins: i.allMarketplacePlugins.slice(),
              pluginsByMarketplaceId: new Map(Array.from(i.pluginsByMarketplaceId, ([r, s]) => [r, s.slice()])),
              marketplaces: i.marketplaces.slice()
            }, e);
          } catch {}
        }
        _shouldWarnAboutProviderWaitTimeout() {
          const e = this._workbenchEnvironmentService.remoteAuthority;
          return e ? Ent(e) !== "background-composer" : !0;
        }
        _warnProviderWaitTimeout() {
          this._shouldWarnAboutProviderWaitTimeout() && console.warn(`[PluginsProviderService] Timed out waiting for plugins provider after ${wtr}ms`);
        }
        _waitForProvider() {
          return this._pluginsProvider.getState().state === "fulfilled" ? zg(this._pluginsProvider) : this._store.isDisposed ? Promise.resolve(void 0) : (this._pendingProviderWait === void 0 && (this._pendingProviderWait = new Promise(e => {
            this._resolvePendingProviderWait = e, this._providerWaitTimer.value = nl(() => {
              this._warnProviderWaitTimeout(), e(void 0);
            }, wtr), zg(this._pluginsProvider).then(e, () => e(void 0));
          }).finally(() => {
            this._providerWaitTimer.clear(), this._resolvePendingProviderWait = void 0, this._pendingProviderWait = void 0;
          })), this._pendingProviderWait);
        }
        getPluginsCacheKey() {
          return this._getCurrentCacheKey();
        }
        setCachedPlugins(e, t) {
          const n = t ?? this._getCurrentCacheKey(),
            r = {
              ...(this._cacheByContext.get(n) ?? {})
            };
          let s = !1;
          const o = (a, c) => {
            c !== void 0 && (Wd(r[a], c) || (r[a] = c, s = !0));
          };
          o("installedPlugins", e.installedPlugins), o("importedExternalPlugins", e.importedExternalPlugins), o("installedCursorThirdPartyPlugins", e.installedCursorThirdPartyPlugins), o("allMarketplacePlugins", e.allMarketplacePlugins), e.pluginsByMarketplaceId !== void 0 && (r.pluginsByMarketplaceId = e.pluginsByMarketplaceId, s = !0), e.marketplaces !== void 0 && (r.marketplaces = e.marketplaces, s = !0), o("installedGitHubPlugins", e.installedGitHubPlugins), o("loadedPlugins", e.loadedPlugins), o("pluginComponentFiles", e.pluginComponentFiles), o("loadFailures", e.loadFailures), s && (this._cacheByContext.set(n, r), e.installedPlugins !== void 0 && r.installedPlugins && this._persistInstalledPluginIds(n, r.installedPlugins), n === this._getCurrentCacheKey() && (this._pluginsCache.set(r, void 0, void 0), this._onDidPluginsCacheChange.fire()));
        }
        async _callWithOutcome(e, t, n) {
          const i = performance.now(),
            r = await this._waitForProvider();
          if (!r) return {
            outcome: "no_provider",
            value: n
          };
          const s = performance.now() - i,
            o = wtr - s;
          if (o <= 0) {
            const l = `[PluginsProviderService] ${e} timed out after ${s.toFixed(1)}ms (waiting for provider)`;
            return Jm(new Error(l), {
              captureContext: {
                tags: {
                  client_error_type: "plugins_provider_timeout"
                },
                extra: {
                  methodName: e,
                  elapsed: s.toFixed(1)
                },
                fingerprint: ["plugins-provider-timeout", e]
              }
            }), console.warn(l), {
              outcome: "timeout",
              value: n
            };
          }
          const a = await op(t(r), o);
          if (a === void 0) {
            const l = (performance.now() - i).toFixed(1),
              u = `[PluginsProviderService] ${e} timed out after ${l}ms`;
            return Jm(new Error(u), {
              captureContext: {
                tags: {
                  client_error_type: "plugins_provider_timeout"
                },
                extra: {
                  methodName: e,
                  elapsed: l
                },
                fingerprint: ["plugins-provider-timeout", e]
              }
            }), console.warn(u), {
              outcome: "timeout",
              value: n
            };
          }
          const c = performance.now() - i;
          return c > 1e3 && this._logService.debug(`[PluginsProviderService] ${e} took ${c.toFixed(1)}ms`), {
            outcome: "ok",
            value: a
          };
        }
        async _callWithTimeout(e, t, n) {
          const {
            value: i
          } = await this._callWithOutcome(e, t, n);
          return i;
        }
        async getPluginMcpServers() {
          return this._callWithTimeout("getPluginMcpServers", e => e.getPluginMcpServers(), []);
        }
        async getPluginMcpServersWithOutcome() {
          const {
            outcome: e,
            value: t
          } = await this._callWithOutcome("getPluginMcpServers", n => n.getPluginMcpServers(), []);
          return {
            outcome: e,
            servers: t
          };
        }
        async getPluginHooks() {
          return this._callWithTimeout("getPluginHooks", e => e.getPluginHooks(), {
            hooks: [],
            errors: []
          });
        }
        async getPluginCommands() {
          return this._callWithTimeout("getPluginCommands", e => e.getPluginCommands(), []);
        }
        async getLoadedPluginsSummary() {
          return this._callWithTimeout("getLoadedPluginsSummary", e => e.getLoadedPluginsSummary(), []);
        }
        async getPluginLoadFailures() {
          return this._callWithTimeout("getPluginLoadFailures", e => e.getPluginLoadFailures(), []);
        }
        async getPluginComponentFiles() {
          return this._callWithTimeout("getPluginComponentFiles", e => e.getPluginComponentFiles(), []);
        }
        isPluginComponentDataStale() {
          return this._pluginComponentDataStaleByKey.has(this._getCurrentCacheKey());
        }
        async getPluginSetIncomplete() {
          return this._callWithTimeout("getPluginSetIncomplete", e => e.getPluginSetIncomplete(), !0);
        }
        async getPrimitiveAuthorship(e) {
          return this._callWithTimeout("getPrimitiveAuthorship", t => t.getPrimitiveAuthorship(e), []);
        }
        async getInstalledGitHubPlugins() {
          return this._callWithTimeout("getInstalledGitHubPlugins", e => e.getInstalledGitHubPlugins(), []);
        }
        async addGitHubPlugin(e) {
          return (await zg(this._pluginsProvider)).addGitHubPlugin(e);
        }
        async removeGitHubPlugin(e) {
          return (await zg(this._pluginsProvider)).removeGitHubPlugin(e);
        }
        async removeLocalPlugin(e) {
          return (await zg(this._pluginsProvider)).removeLocalPlugin(e);
        }
        async saveLocalPluginVariables(e, t) {
          return (await zg(this._pluginsProvider)).saveLocalPluginVariables(e, t);
        }
        async discoverMarketplacePlugins(e, t, n) {
          return this._callWithTimeout("discoverMarketplacePlugins", i => i.discoverMarketplacePlugins(e, t, n), []);
        }
        async parseGitHubRepoForPlugins({
          gitUrl: e,
          gitRef: t,
          signal: n,
          source: i
        }) {
          const r = performance.now();
          let s = !1;
          const o = this._experimentService.checkFeatureGate("enable_local_3p_plugin_imports", {
              disableExposureLog: !1
            }),
            a = {
              source: i,
              imported_locally: String(o)
            };
          this._metricsService.increment({
            stat: "marketplace.parseGitHubRepoForPlugins.count",
            tags: a
          });
          try {
            if (o) {
              const l = await this.parseGitHubRepoForPluginsLocally(e, t);
              return l.marketplaceName && this._persistLocallyParsedMarketplace({
                gitRef: t,
                parseResult: l
              }).catch(u => {
                this._logService.warn("[PluginsProviderService] Failed to persist locally parsed marketplace", u);
              }), l;
            }
            return await (await this._cursorAuthenticationService.dashboardClient()).parseGitHubRepoForPlugins(new _qi({
              gitUrl: e,
              gitRef: t
            }), {
              headers: od(zn()),
              signal: n
            });
          } catch (c) {
            throw s = !0, this._metricsService.increment({
              stat: "marketplace.parseGitHubRepoForPlugins.error",
              tags: a
            }), c;
          } finally {
            this._metricsService.distribution({
              stat: "marketplace.parseGitHubRepoForPlugins.duration",
              value: performance.now() - r,
              tags: {
                ...a,
                errored: String(s)
              }
            });
          }
        }
        async _persistLocallyParsedMarketplace({
          gitRef: e,
          parseResult: t
        }) {
          const n = await this._cursorAuthenticationService.dashboardClient(),
            i = t.commitSha || t.defaultBranch || e || "",
            r = t.plugins.filter(s => !s.parseError).map(s => new kjt({
              name: s.name,
              displayName: s.displayName,
              description: s.description,
              gitPath: s.gitPath,
              gitUrl: s.sourceGitUrl ?? "",
              gitRef: s.sourceGitRef ?? "",
              skills: s.skills,
              subagents: s.subagents,
              hooks: s.hooks,
              rules: s.rules,
              mcpServers: s.mcpServers,
              commands: s.commands,
              logoUrl: s.logoUrl,
              variables: s.variables,
              minClientVersions: s.minClientVersions
            }));
          await n.registerMarketplaceAndPlugins(new fCt({
            gitUrl: t.repositoryUrl,
            gitRef: i,
            marketplaceName: t.marketplaceName,
            plugins: r,
            commitSha: t.commitSha || void 0
          }), {
            headers: od(zn())
          }), this._logService.info(`[PluginsProviderService] Persisted locally parsed marketplace: ${t.marketplaceName} with ${r.length} plugin(s)`);
        }
        async importLocalMarketplace(e) {
          const t = await this.parseGitHubRepoForPluginsLocally(Ae.file(e).toString());
          return await this._persistLocallyParsedMarketplace({
            gitRef: void 0,
            parseResult: t
          }), await this._refreshMarketplacePluginsFromDashboardClient(this._getCurrentCacheKey(), {
            forceRefetch: !0
          }).catch(n => {
            this._logService.warn("[PluginsProviderService] Failed to refresh marketplace cache after local import", n);
          }), t;
        }
        async importClaudeMarketplaces() {
          const e = {
              discovered: 0,
              registered: 0,
              failed: 0
            },
            t = await this._waitForProvider();
          if (!t) return this._logService.warn("[PluginsProviderService] importClaudeMarketplaces: plugins provider not available"), e;
          const n = await this._cursorAuthenticationService.dashboardClient();
          let i = [];
          try {
            i = (await n.listMarketplaces(new DOn({}), {
              headers: od(zn())
            })).marketplaces.filter(h => h.userId !== void 0).map(h => h.name);
          } catch (u) {
            this._logService.warn("[PluginsProviderService] importClaudeMarketplaces: listMarketplaces failed; will assume no existing marketplaces", u);
          }
          let r;
          try {
            r = await t.discoverClaudeMarketplacePayloads(i);
          } catch (u) {
            return this._logService.warn("[PluginsProviderService] importClaudeMarketplaces: discoverClaudeMarketplacePayloads failed", u), e;
          }
          if (r.length === 0) return e;
          const s = new pA(xIh),
            o = r.map(u => s.queue(async () => {
              const h = SIh(u.gitUrl),
                p = new fCt({
                  gitUrl: h,
                  gitRef: u.gitRef,
                  marketplaceName: u.marketplaceName,
                  commitSha: u.commitSha,
                  plugins: u.plugins.map(g => new kjt({
                    name: g.name,
                    displayName: g.displayName,
                    description: g.description,
                    gitPath: g.gitPath,
                    gitUrl: g.gitUrl ? SIh(g.gitUrl) : g.gitUrl,
                    gitRef: g.gitRef,
                    skills: g.skills,
                    subagents: g.subagents,
                    hooks: g.hooks,
                    rules: g.rules,
                    mcpServers: g.mcpServers,
                    commands: g.commands,
                    logoUrl: g.logoUrl,
                    variables: g.variables ? rd.fromJson(g.variables) : void 0
                  }))
                });
              await n.registerMarketplaceAndPlugins(p, {
                headers: od(zn())
              });
            })),
            a = await Promise.allSettled(o);
          let c = 0,
            l = 0;
          return a.forEach((u, h) => {
            if (u.status === "fulfilled") {
              c += 1;
              return;
            }
            l += 1, this._logService.warn(`[PluginsProviderService] Failed to register Claude marketplace ${r[h]?.marketplaceName}`, u.reason);
          }), c > 0 && this._refreshMarketplacePluginsFromDashboardClient(this._getCurrentCacheKey(), {
            forceRefetch: !0
          }).catch(u => {
            this._logService.warn("[PluginsProviderService] Failed to refresh marketplace cache after Claude import", u);
          }), this._logService.info(`[PluginsProviderService] Claude marketplace import complete: discovered=${r.length}, registered=${c}, failed=${l}`), {
            discovered: r.length,
            registered: c,
            failed: l
          };
        }
        async parseGitHubRepoForPluginsLocally(e, t) {
          const n = await this._waitForProvider();
          if (!n) throw new Error("Plugins provider not available");
          const i = await op(n.parseGitHubRepoForPluginsLocally(e, t), IIh);
          if (i === void 0) throw new Error("Timed out while cloning or parsing the plugin repository");
          return new bqi(i);
        }
        async installProjectPlugin(e) {
          return (await zg(this._pluginsProvider)).installProjectPlugin(e);
        }
        async removeProjectPlugin(e) {
          return (await zg(this._pluginsProvider)).removeProjectPlugin(e);
        }
        async getEffectiveInstalledPlugins(e) {
          const t = this._getCurrentCacheKey(),
            n = await this._callWithTimeout("getEffectiveInstalledPlugins", r => r.getEffectiveInstalledPlugins(e), []),
            i = this._lastEffectiveInstalledPluginsByKey.get(t);
          return i !== void 0 && Wd(i, n) ? i : (this._lastEffectiveInstalledPluginsByKey.set(t, n), n);
        }
        async getPluginsSnapshot(e) {
          try {
            return await this._callWithTimeout("getPluginsSnapshot", t => t.getPluginsSnapshot(e), void 0);
          } catch {
            return;
          }
        }
        registerPluginsProvider(e) {
          return this._pluginsProvider.set(e);
        }
        allowNextEmptyInstalledSnapshot() {
          const e = this._getCurrentCacheKey();
          this._allowEmptySnapshotByKey.add(e);
        }
        notifyPluginsChanged() {
          this._onDidPluginsChange.fire();
        }
        notifyPluginsChangedWithoutRefetch() {
          this._onDidPluginsChangeWithoutRefetch.fire();
        }
        notifyProviderReady() {
          this._onDidPluginsChange.fire();
        }
        _convertExtHostPluginsMemoized(e, t) {
          const n = this._installedPluginsConversionByKey.get(e);
          if (n !== void 0 && Wd(n.raw, t)) return n.converted;
          const i = Nw_(t);
          return this._installedPluginsConversionByKey.set(e, {
            raw: t,
            converted: i
          }), i;
        }
        applyPluginsSnapshot(e, t, n) {
          const i = t ?? this._getCurrentCacheKey(),
            r = n?.consistency,
            s = n?.origin === "push" && r === "replica" && this._installedPluginsConsistencyByKey.get(i) === "primary",
            o = this._allowEmptySnapshotByKey.delete(i),
            a = this._convertExtHostPluginsMemoized(i, e.effectiveInstalledPlugins);
          e.pluginSetIncomplete && this._pluginComponentDataStaleByKey.add(i);
          const c = e.pluginSetIncomplete ? void 0 : e.loadedPluginsSummary,
            l = this._cacheByContext.get(i);
          if (!o && a.length === 0 && e.loadedPluginsSummary.length > 0 && (l?.installedPlugins?.length ?? 0) > 0) {
            this.setCachedPlugins({
              importedExternalPlugins: e.importedExternalPlugins,
              installedCursorThirdPartyPlugins: e.installedCursorThirdPartyPlugins,
              installedGitHubPlugins: e.installedGitHubPlugins,
              loadedPlugins: c,
              loadFailures: e.loadFailures ?? []
            }, i);
            return;
          }
          const u = {
            importedExternalPlugins: e.importedExternalPlugins,
            installedCursorThirdPartyPlugins: e.installedCursorThirdPartyPlugins,
            installedGitHubPlugins: e.installedGitHubPlugins,
            loadedPlugins: c,
            loadFailures: e.loadFailures ?? []
          };
          s || (u.installedPlugins = a), this.setCachedPlugins(u, i), !s && r !== void 0 && this._installedPluginsConsistencyByKey.set(i, r);
        }
        async refreshPluginData(e) {
          const [t, n, i, r, s] = await Promise.all([this.getInstalledGitHubPlugins(), this.getLoadedPluginsSummary(), this.getPluginComponentFiles(), this.getPluginLoadFailures(), this.getPluginSetIncomplete()]),
            o = {
              installedGitHubPlugins: t,
              loadFailures: r
            },
            a = e ?? this._getCurrentCacheKey();
          s ? this._pluginComponentDataStaleByKey.add(a) : (this._pluginComponentDataStaleByKey.delete(a), o.loadedPlugins = n, o.pluginComponentFiles = i), this.setCachedPlugins(o, e);
        }
        async refreshInstalledPlugins(e) {
          return this._refreshInstalledPluginsPendingUseReplica = this._refreshInstalledPluginsPendingUseReplica && e.useReplica, this._refreshInstalledPluginsInFlight ? (this._refreshInstalledPluginsQueued = !0, this._refreshInstalledPluginsInFlight) : (this._refreshInstalledPluginsInFlight = (async () => {
            do {
              this._refreshInstalledPluginsQueued = !1;
              const t = this._refreshInstalledPluginsPendingUseReplica;
              this._refreshInstalledPluginsPendingUseReplica = !0, await this._refreshInstalledPluginsInternal(t);
            } while (this._refreshInstalledPluginsQueued);
          })().finally(() => {
            this._refreshInstalledPluginsInFlight = void 0, this._refreshInstalledPluginsQueued = !1, this._refreshInstalledPluginsPendingUseReplica = !0;
          }), this._refreshInstalledPluginsInFlight);
        }
        async _refreshInstalledPluginsInternal(e) {
          const t = this._getCurrentCacheKey();
          try {
            const n = await this.getPluginsSnapshot(e);
            if (n) {
              this.applyPluginsSnapshot(n, t, {
                consistency: e ? "replica" : "primary",
                origin: "refresh"
              });
              return;
            }
            const i = this._allowEmptySnapshotByKey.delete(t),
              [r] = await Promise.all([this.getEffectiveInstalledPlugins(e), this.refreshPluginData(t)]),
              s = this._cacheByContext.get(t);
            let o = this._convertExtHostPluginsMemoized(t, r);
            const a = s?.loadedPlugins?.length ?? 0,
              c = s?.installedPlugins?.length ?? 0;
            if (!i && o.length === 0 && a > 0) {
              const u = await this.getEffectiveInstalledPlugins(e);
              if (u.length > 0 && (o = this._convertExtHostPluginsMemoized(t, u)), o.length === 0 && c > 0) return;
            }
            const l = s?.installedPlugins;
            if (l !== void 0 && l.length > 0) {
              const u = new Set(l.map(p => p.plugin.id)),
                h = o.filter(p => !u.has(p.plugin.id));
              h.length > 0 && (this._logService.info(`[PluginsProviderService] Detected ${h.length} newly installed plugin(s): ${h.map(p => p.plugin.displayName).join(", ")}`), this._onDidNewPluginsDetected.fire(h));
            }
            this.setCachedPlugins({
              installedPlugins: o
            }, t), this._installedPluginsConsistencyByKey.set(t, e ? "replica" : "primary");
          } catch {
            this._cacheByContext.get(t)?.installedPlugins === void 0 && this.setCachedPlugins({
              installedPlugins: []
            }, t);
          }
        }
        async refreshMarketplacePlugins(e) {
          const t = this._getCurrentCacheKey();
          Q7e.delete(this._getSharedMarketplaceSnapshotKey());
          const n = ++this._catalogRefreshSeq;
          try {
            const i = jIo(this._experimentService),
              r = await $w_(e, i);
            if (n < this._lastPublishedCatalogSeq) return;
            this._lastPublishedCatalogSeq = n, this.setCachedPlugins({
              allMarketplacePlugins: r.allMarketplacePlugins,
              pluginsByMarketplaceId: r.pluginsByMarketplaceId,
              marketplaces: r.marketplaces
            }, t);
          } catch {}
        }
        warmMarketplacePlugins() {
          this._maybeWarmMarketplacePluginsForCurrentContext();
        }
        async requestPluginsRefresh() {
          await (await zg(this._pluginsProvider)).requestRefresh();
        }
        async addExtensionPlugin(e) {
          await (await zg(this._pluginsProvider)).addExtensionPlugin(e);
        }
        async removeExtensionPlugin(e) {
          await (await zg(this._pluginsProvider)).removeExtensionPlugin(e);
        }
        getPersistedInstalledPluginIds() {
          const e = this._getCurrentCacheKey();
          return this._persistedInstalledIdsByKey.get(e);
        }
        upsertInstalledPluginInCache(e) {
          const t = this._getCurrentCacheKey(),
            i = this._cacheByContext.get(t)?.installedPlugins ?? [],
            r = i.findIndex(s => s.plugin.id === e.plugin.id);
          if (r !== -1) {
            const s = new Set([...i[r].sources, ...e.sources]);
            if (s.size === i[r].sources.length) return;
            const o = [...i];
            o[r] = {
              ...i[r],
              sources: Array.from(s)
            }, this.setCachedPlugins({
              installedPlugins: o
            }, t);
            return;
          }
          this.setCachedPlugins({
            installedPlugins: [...i, e]
          }, t);
        }
        removeInstalledPluginFromCache(e) {
          const t = this._getCurrentCacheKey(),
            i = this._cacheByContext.get(t)?.installedPlugins;
          i && this.setCachedPlugins({
            installedPlugins: i.filter(r => r.plugin.id !== e)
          }, t);
        }
        removeInstalledPluginSourceFromCache(e, t) {
          const n = this._getCurrentCacheKey(),
            r = this._cacheByContext.get(n)?.installedPlugins;
          if (!r) return;
          const s = r.flatMap(o => {
            if (o.plugin.id !== e) return [o];
            const a = o.sources.filter(c => c !== t);
            return a.length === 0 ? [] : [{
              ...o,
              sources: a
            }];
          });
          this.setCachedPlugins({
            installedPlugins: s
          }, n);
        }
      }, Ttr = re([C(0, Xs), C(1, ei), C(2, nr), C(3, zr), C(4, yp), C(5, Gn), C(6, _n)], Ttr), un(mL, Ttr, 1);
    }
  });
function Hw_(e, t) {
  if (t.pluginId) return String(e.id) === t.pluginId;
  const n = e.marketplace?.id ?? e.marketplaceId;
  return e.name === t.name && (!t.marketplaceId || String(n) === t.marketplaceId);
}
function Ww_(e, t) {
  if (!e) return [];
  if (t.marketplaceId && !t.pluginId) {
    const r = (e.pluginsByMarketplaceId?.get(t.marketplaceId) ?? []).filter(o => o.name === t.name),
      s = new Set(r.map(o => String(o.id)));
    return [...r, ...(e.installedPlugins ?? []).map(o => o.plugin).filter(o => s.has(String(o.id)))];
  }
  if (!t.pluginId) return (e.installedPlugins ?? []).map(r => r.plugin).filter(r => r.name === t.name);
  const n = [],
    i = r => {
      Hw_(r, t) && n.push(r);
    };
  for (const r of e.installedPlugins ?? []) i(r.plugin);
  for (const r of e.allMarketplacePlugins ?? []) i(r);
  for (const r of e.pluginsByMarketplaceId?.values() ?? []) for (const s of r) i(s);
  return n;
}
var Gw_ = W({
  "pluginLogoLookup.js"() {
    "use strict";

    I();
  }
});
function jw_(e) {
  const t = e.trim().toLowerCase();
  if (t) try {
    return new URL(t.includes("://") ? t : `https://${t}`).hostname.replace(/^\.+|\.+$/g, "") || void 0;
  } catch {
    return;
  }
}
function Vw_(e) {
  const t = [],
    n = new Map();
  for (const i of e) {
    if (!i.info) continue;
    const r = i.domains.map(jw_).filter(s => s !== void 0);
    t.push({
      info: i.info,
      domains: r
    }), i.info.name && n.set(i.info.name.toLowerCase(), i.info);
  }
  return {
    entries: t,
    byName: n
  };
}
function RIh(e, t) {
  let n;
  try {
    n = new URL(t).hostname.toLowerCase().replace(/\.$/, "");
  } catch {
    return;
  }
  return e.entries.find(i => i.domains.some(r => n === r || n.endsWith(`.${r}`)))?.info;
}
function qw_(e, t) {
  return t.url ? RIh(e, t.url) : e.byName.get(t.name.toLowerCase());
}
var zw_ = W({
  "mcpKnownServerCatalog.js"() {
    "use strict";

    I();
  }
});
function MIh(e) {
  return e.trim().toLowerCase().replace(/[-_\s]+/g, "");
}
function Kw_(e) {
  const t = FIh[e];
  return t !== void 0 ? t : /[a-z]/.test(e) && /\d/.test(e) && (e.match(/[a-z]+/g) ?? []).every(i => i.length <= 2) ? e.replace(/[a-z]+/g, i => i.toUpperCase()) : e.charAt(0).toUpperCase() + e.slice(1);
}
function DIh(e) {
  const t = e.trim();
  if (!t || !BIh.test(t)) return;
  const n = t.split(/[-_\s]+/).filter(i => i.length > 0).map(Kw_).join(" ");
  if (!(!n || n === t)) return n;
}
function PIh(e) {
  return e.trim().split(UIh).filter(t => t.length > 0);
}
function LIh(e) {
  const t = e.join(" ");
  return DIh(t) ?? t;
}
function NIh(e) {
  const t = e[0] ?? [],
    n = [];
  for (let i = 0; i < t.length; i++) {
    const r = t[i];
    if (!e.every(o => o[i]?.toLowerCase() === r.toLowerCase())) break;
    n.push(r);
  }
  return n;
}
function Yw_(e) {
  const t = e.map(PIh),
    n = NIh(t),
    i = n.length > 0 && t.every(r => r.length > n.length);
  return t.map((r, s) => {
    const o = i ? r.slice(n.length) : r;
    return o.length > 0 ? LIh(o) : e[s].trim();
  });
}
function OIh(e) {
  if (e.length < 2) return;
  const t = NIh(e.map(PIh));
  if (t.length !== 0) return LIh(t);
}
function Xw_(e) {
  const t = e.rawName.trim();
  if (!t) return;
  const n = e.knownServerName?.trim();
  if (n && n !== t) return n;
  const i = e.plugin?.displayName?.trim();
  if (i && i !== t) {
    const s = (e.plugin?.mcpServerNames ?? []).length === 1,
      o = MIh(i) === MIh(t);
    if (s || o) return i;
  }
  return DIh(t);
}