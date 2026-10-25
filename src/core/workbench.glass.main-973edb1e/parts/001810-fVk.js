function fVk(t, e) {
  const n = [],
    i = new Set(),
    r = new Set();
  for (const s of t) switch (s.source) {
    case "user-local":
      {
        if (!e.includeUserLocal) break;
        const o = gkf(s);
        i.add(o), n.push(phl(s, o));
        break;
      }
    case "extension":
      {
        if (e.includeExtension !== !0) break;
        const o = _kf(s);
        r.add(o), n.push(phl(s, o));
        break;
      }
    case "claude-plugin":
      {
        const o = s.id.trim() || `claude-plugin:${s.name}`;
        n.push(phl(s, o));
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
async function bkf(t, e, n = dRn) {
  const i = await Promise.all(t.map(async s => {
      const o = String(s);
      try {
        const a = await Xd(e(s), n);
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
async function gVk(t, e = dRn) {
  const i = ((await Xd(t.listMarketplacePlugins({}), e))?.plugins ?? []).map(xF);
  try {
    const s = (await Xd(t.listMarketplaces({}), e))?.marketplaces ?? [],
      o = [];
    for (const c of s) {
      const u = dkf(c);
      u !== void 0 && o.push(u);
    }
    const a = await bkf(s.map(c => c.id), async c => [...(await t.listMarketplacePlugins({
        marketplaceId: c
      })).plugins].map(xF), e),
      l = new Map();
    for (const c of i) l.set(c.id, c);
    for (const c of a.values()) for (const u of c) l.set(u.id, u);
    return {
      allMarketplacePlugins: Array.from(l.values()),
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
var Gx,
  ics,
  ykf,
  Skf,
  kkf,
  rcs,
  Xat,
  scs,
  yR = L({
    "pluginsProviderService.js"() {
      "use strict";

      E(), Mu(), Xn(), qt(), Ve(), Qc(), kCe(), sp(), Sn(), ta(), hr(), Un(), kt(), Xi(), AM(), Zw(), er(), wr(), rp(), fT(), Rs(), ao(), bs(), dhl(), jbe(), Gx = Qn("pluginsProviderService"), ics = 3e4, ykf = 3e4, Skf = 4, kkf = "cursor.plugins.installedIds", rcs = "user-local:", Xat = new Map(), scs = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this._cursorAuthenticationService = t, this._workspaceContextService = e, this._workbenchEnvironmentService = n, this._experimentService = i, this._metricsService = r, this._logService = s, this._storageService = o, this._pluginsProvider = new lV(), this._providerWaitTimer = this._register(new ei()), this._onDidPluginsChange = this._register(new Ze()), this.onDidPluginsChange = this._onDidPluginsChange.event, this._onDidPluginsChangeWithoutRefetch = this._register(new Ze()), this.onDidPluginsChangeWithoutRefetch = this._onDidPluginsChangeWithoutRefetch.event, this._onDidNewPluginsDetected = this._register(new Ze()), this.onDidNewPluginsDetected = this._onDidNewPluginsDetected.event, this._cacheByContext = new Map(), this._pluginsCache = Sc("pluginsCache", void 0), this.pluginsCache = this._pluginsCache, this._refreshInstalledPluginsQueued = !1, this._refreshInstalledPluginsPendingUseReplica = !0, this._allowEmptySnapshotByKey = new Set(), this._pluginComponentDataStaleByKey = new Set(), this._installedPluginsConsistencyByKey = new Map(), this._lastEffectiveInstalledPluginsByKey = new Map(), this._installedPluginsConversionByKey = new Map(), this._refreshMarketplacePluginsInFlightByKey = new Map(), this._catalogRefreshSeq = 0, this._lastPublishedCatalogSeq = 0, this._persistedInstalledIdsByKey = new Map(), this._onDidPluginsCacheChange = this._register(new Ze()), this.onDidPluginsCacheChange = this._onDidPluginsCacheChange.event, this._hydrateInstalledPluginIdsFromStorage(), this._register(e.onDidChangeWorkspaceFolders(() => this._refreshCacheObservable()));
          const a = () => Xat.clear(),
            l = () => {
              a(), this._refreshCacheObservable();
            };
          t.addLoginChangedListener(l), this._register(On(() => t.removeLoginChangedListener(l))), this._register(On(() => this._resolvePendingProviderWait?.(void 0))), this._register(t.onDidChangeTeamIds(a)), this._maybeWarmMarketplacePluginsForCurrentContext();
        }
        _getCurrentCacheKey() {
          return uVk(this._cursorAuthenticationService.getTeamId(), this._workspaceContextService.getWorkspace().folders.map(t => t.uri.toString()));
        }
        _refreshCacheObservable() {
          const t = this._getCurrentCacheKey();
          this._cacheByContext.has(t) || this._hydrateInstalledPluginIdsFromStorage(t), this._pluginsCache.set(this._cacheByContext.get(t), void 0, void 0), this._onDidPluginsCacheChange.fire(), this._maybeWarmMarketplacePluginsForCurrentContext();
        }
        _hydrateInstalledPluginIdsFromStorage(t) {
          const e = t ?? this._getCurrentCacheKey(),
            n = fkf(e),
            i = this._storageService.get(n, -1);
          if (i) try {
            const r = JSON.parse(i);
            if (!Array.isArray(r) || r.length === 0) return;
            const s = new Set(r.filter(o => typeof o.id == "string").map(o => o.id));
            s.size > 0 && this._persistedInstalledIdsByKey.set(e, s);
          } catch {}
        }
        _persistInstalledPluginIds(t, e) {
          const n = fkf(t),
            i = e.map(r => ({
              id: r.plugin.id,
              sources: [...r.sources]
            }));
          this._storageService.store(n, JSON.stringify(i), -1, 1);
        }
        _maybeWarmMarketplacePluginsForCurrentContext() {
          const t = this._getCurrentCacheKey();
          if (this._cacheByContext.get(t)?.allMarketplacePlugins !== void 0 || this._refreshMarketplacePluginsInFlightByKey.has(t)) return;
          const n = this._refreshMarketplacePluginsFromDashboardClient(t).finally(() => {
            this._refreshMarketplacePluginsInFlightByKey.delete(t);
          });
          this._refreshMarketplacePluginsInFlightByKey.set(t, n);
        }
        _getSharedMarketplaceSnapshotKey() {
          return String(this._cursorAuthenticationService.getTeamId() ?? "no-team");
        }
        async _getOrFetchSharedMarketplaceSnapshot(t) {
          const e = this._getSharedMarketplaceSnapshotKey();
          t.forceRefetch && Xat.delete(e);
          let n = Xat.get(e) ?? this._startSharedMarketplaceSnapshotFetch(e),
            i = await n;
          for (;;) {
            const r = Xat.get(e);
            if (r === void 0 || r === n) return i;
            n = r;
            try {
              i = await n;
            } catch {}
          }
        }
        _startSharedMarketplaceSnapshotFetch(t) {
          const e = this._fetchMarketplaceSnapshotFromDashboard();
          Xat.set(t, e);
          const n = () => {
            Xat.get(t) === e && Xat.delete(t);
          };
          return e.then(i => {
            i.complete || n();
          }, n), e;
        }
        async _fetchMarketplaceSnapshotFromDashboard() {
          const t = await this._cursorAuthenticationService.dashboardClient(),
            e = uhl(this._experimentService),
            n = await Xd(t.listMarketplacePlugins(new VCt({}), {
              headers: bh(xi())
            }), e),
            i = (n?.plugins ?? []).map(xF),
            r = await Xd(t.listMarketplaces(new Qwi({}), {
              headers: bh(xi())
            }), e),
            s = r?.marketplaces ?? [],
            o = [];
          for (const c of s) {
            const u = dkf(c);
            u !== void 0 && o.push(u);
          }
          const a = await bkf(s.map(c => c.id), async c => [...(await t.listMarketplacePlugins(new VCt({
              marketplaceId: c
            }), {
              headers: bh(xi())
            })).plugins].map(xF), e),
            l = new Map();
          for (const c of i) l.set(c.id, c);
          for (const c of a.values()) for (const u of c) l.set(u.id, u);
          return {
            snapshot: {
              allMarketplacePlugins: Array.from(l.values()),
              pluginsByMarketplaceId: a,
              marketplaces: o
            },
            complete: n !== void 0 && r !== void 0
          };
        }
        async _refreshMarketplacePluginsFromDashboardClient(t, e = {
          forceRefetch: !1
        }) {
          const n = ++this._catalogRefreshSeq;
          try {
            const {
              snapshot: i
            } = await this._getOrFetchSharedMarketplaceSnapshot(e);
            if (n < this._lastPublishedCatalogSeq) return;
            this._lastPublishedCatalogSeq = n, this.setCachedPlugins({
              allMarketplacePlugins: i.allMarketplacePlugins.slice(),
              pluginsByMarketplaceId: new Map(Array.from(i.pluginsByMarketplaceId, ([r, s]) => [r, s.slice()])),
              marketplaces: i.marketplaces.slice()
            }, t);
          } catch {}
        }
        _shouldWarnAboutProviderWaitTimeout() {
          const t = this._workbenchEnvironmentService.remoteAuthority;
          return t ? e4e(t) !== "background-composer" : !0;
        }
        _warnProviderWaitTimeout() {
          this._shouldWarnAboutProviderWaitTimeout() && console.warn(`[PluginsProviderService] Timed out waiting for plugins provider after ${ics}ms`);
        }
        _waitForProvider() {
          return this._pluginsProvider.getState().state === "fulfilled" ? b_(this._pluginsProvider) : this._store.isDisposed ? Promise.resolve(void 0) : (this._pendingProviderWait === void 0 && (this._pendingProviderWait = new Promise(t => {
            this._resolvePendingProviderWait = t, this._providerWaitTimer.value = $l(() => {
              this._warnProviderWaitTimeout(), t(void 0);
            }, ics), b_(this._pluginsProvider).then(t, () => t(void 0));
          }).finally(() => {
            this._providerWaitTimer.clear(), this._resolvePendingProviderWait = void 0, this._pendingProviderWait = void 0;
          })), this._pendingProviderWait);
        }
        getPluginsCacheKey() {
          return this._getCurrentCacheKey();
        }
        setCachedPlugins(t, e) {
          const n = e ?? this._getCurrentCacheKey(),
            r = {
              ...(this._cacheByContext.get(n) ?? {})
            };
          let s = !1;
          const o = (a, l) => {
            l !== void 0 && (Jh(r[a], l) || (r[a] = l, s = !0));
          };
          o("installedPlugins", t.installedPlugins), o("importedExternalPlugins", t.importedExternalPlugins), o("installedCursorThirdPartyPlugins", t.installedCursorThirdPartyPlugins), o("allMarketplacePlugins", t.allMarketplacePlugins), t.pluginsByMarketplaceId !== void 0 && (r.pluginsByMarketplaceId = t.pluginsByMarketplaceId, s = !0), t.marketplaces !== void 0 && (r.marketplaces = t.marketplaces, s = !0), o("installedGitHubPlugins", t.installedGitHubPlugins), o("loadedPlugins", t.loadedPlugins), o("pluginComponentFiles", t.pluginComponentFiles), o("loadFailures", t.loadFailures), s && (this._cacheByContext.set(n, r), t.installedPlugins !== void 0 && r.installedPlugins && this._persistInstalledPluginIds(n, r.installedPlugins), n === this._getCurrentCacheKey() && (this._pluginsCache.set(r, void 0, void 0), this._onDidPluginsCacheChange.fire()));
        }
        async _callWithOutcome(t, e, n) {
          const i = performance.now(),
            r = await this._waitForProvider();
          if (!r) return {
            outcome: "no_provider",
            value: n
          };
          const s = performance.now() - i,
            o = ics - s;
          if (o <= 0) {
            const c = `[PluginsProviderService] ${t} timed out after ${s.toFixed(1)}ms (waiting for provider)`;
            return mv(new Error(c), {
              captureContext: {
                tags: {
                  client_error_type: "plugins_provider_timeout"
                },
                extra: {
                  methodName: t,
                  elapsed: s.toFixed(1)
                },
                fingerprint: ["plugins-provider-timeout", t]
              }
            }), console.warn(c), {
              outcome: "timeout",
              value: n
            };
          }
          const a = await Xd(e(r), o);
          if (a === void 0) {
            const c = (performance.now() - i).toFixed(1),
              u = `[PluginsProviderService] ${t} timed out after ${c}ms`;
            return mv(new Error(u), {
              captureContext: {
                tags: {
                  client_error_type: "plugins_provider_timeout"
                },
                extra: {
                  methodName: t,
                  elapsed: c
                },
                fingerprint: ["plugins-provider-timeout", t]
              }
            }), console.warn(u), {
              outcome: "timeout",
              value: n
            };
          }
          const l = performance.now() - i;
          return l > 1e3 && this._logService.debug(`[PluginsProviderService] ${t} took ${l.toFixed(1)}ms`), {
            outcome: "ok",
            value: a
          };
        }
        async _callWithTimeout(t, e, n) {
          const {
            value: i
          } = await this._callWithOutcome(t, e, n);
          return i;
        }
        async getPluginMcpServers() {
          return this._callWithTimeout("getPluginMcpServers", t => t.getPluginMcpServers(), []);
        }
        async getPluginMcpServersWithOutcome() {
          const {
            outcome: t,
            value: e
          } = await this._callWithOutcome("getPluginMcpServers", n => n.getPluginMcpServers(), []);
          return {
            outcome: t,
            servers: e
          };
        }
        async getPluginHooks() {
          return this._callWithTimeout("getPluginHooks", t => t.getPluginHooks(), {
            hooks: [],
            errors: []
          });
        }
        async getPluginCommands() {
          return this._callWithTimeout("getPluginCommands", t => t.getPluginCommands(), []);
        }
        async getLoadedPluginsSummary() {
          return this._callWithTimeout("getLoadedPluginsSummary", t => t.getLoadedPluginsSummary(), []);
        }
        async getPluginLoadFailures() {
          return this._callWithTimeout("getPluginLoadFailures", t => t.getPluginLoadFailures(), []);
        }
        async getPluginComponentFiles() {
          return this._callWithTimeout("getPluginComponentFiles", t => t.getPluginComponentFiles(), []);
        }
        isPluginComponentDataStale() {
          return this._pluginComponentDataStaleByKey.has(this._getCurrentCacheKey());
        }
        async getPluginSetIncomplete() {
          return this._callWithTimeout("getPluginSetIncomplete", t => t.getPluginSetIncomplete(), !0);
        }
        async getPrimitiveAuthorship(t) {
          return this._callWithTimeout("getPrimitiveAuthorship", e => e.getPrimitiveAuthorship(t), []);
        }
        async getInstalledGitHubPlugins() {
          return this._callWithTimeout("getInstalledGitHubPlugins", t => t.getInstalledGitHubPlugins(), []);
        }
        async addGitHubPlugin(t) {
          return (await b_(this._pluginsProvider)).addGitHubPlugin(t);
        }
        async removeGitHubPlugin(t) {
          return (await b_(this._pluginsProvider)).removeGitHubPlugin(t);
        }
        async removeLocalPlugin(t) {
          return (await b_(this._pluginsProvider)).removeLocalPlugin(t);
        }
        async saveLocalPluginVariables(t, e) {
          return (await b_(this._pluginsProvider)).saveLocalPluginVariables(t, e);
        }
        async discoverMarketplacePlugins(t, e, n) {
          return this._callWithTimeout("discoverMarketplacePlugins", i => i.discoverMarketplacePlugins(t, e, n), []);
        }
        async parseGitHubRepoForPlugins({
          gitUrl: t,
          gitRef: e,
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
              const c = await this.parseGitHubRepoForPluginsLocally(t, e);
              return c.marketplaceName && this._persistLocallyParsedMarketplace({
                gitRef: e,
                parseResult: c
              }).catch(u => {
                this._logService.warn("[PluginsProviderService] Failed to persist locally parsed marketplace", u);
              }), c;
            }
            return await (await this._cursorAuthenticationService.dashboardClient()).parseGitHubRepoForPlugins(new kJr({
              gitUrl: t,
              gitRef: e
            }), {
              headers: bh(xi()),
              signal: n
            });
          } catch (l) {
            throw s = !0, this._metricsService.increment({
              stat: "marketplace.parseGitHubRepoForPlugins.error",
              tags: a
            }), l;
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
          gitRef: t,
          parseResult: e
        }) {
          const n = await this._cursorAuthenticationService.dashboardClient(),
            i = e.commitSha || e.defaultBranch || t || "",
            r = e.plugins.filter(s => !s.parseError).map(s => new _In({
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
          await n.registerMarketplaceAndPlugins(new Xqt({
            gitUrl: e.repositoryUrl,
            gitRef: i,
            marketplaceName: e.marketplaceName,
            plugins: r,
            commitSha: e.commitSha || void 0
          }), {
            headers: bh(xi())
          }), this._logService.info(`[PluginsProviderService] Persisted locally parsed marketplace: ${e.marketplaceName} with ${r.length} plugin(s)`);
        }
        async importLocalMarketplace(t) {
          const e = await this.parseGitHubRepoForPluginsLocally(st.file(t).toString());
          return await this._persistLocallyParsedMarketplace({
            gitRef: void 0,
            parseResult: e
          }), await this._refreshMarketplacePluginsFromDashboardClient(this._getCurrentCacheKey(), {
            forceRefetch: !0
          }).catch(n => {
            this._logService.warn("[PluginsProviderService] Failed to refresh marketplace cache after local import", n);
          }), e;
        }
        async importClaudeMarketplaces() {
          const t = {
              discovered: 0,
              registered: 0,
              failed: 0
            },
            e = await this._waitForProvider();
          if (!e) return this._logService.warn("[PluginsProviderService] importClaudeMarketplaces: plugins provider not available"), t;
          const n = await this._cursorAuthenticationService.dashboardClient();
          let i = [];
          try {
            i = (await n.listMarketplaces(new Qwi({}), {
              headers: bh(xi())
            })).marketplaces.filter(d => d.userId !== void 0).map(d => d.name);
          } catch (u) {
            this._logService.warn("[PluginsProviderService] importClaudeMarketplaces: listMarketplaces failed; will assume no existing marketplaces", u);
          }
          let r;
          try {
            r = await e.discoverClaudeMarketplacePayloads(i);
          } catch (u) {
            return this._logService.warn("[PluginsProviderService] importClaudeMarketplaces: discoverClaudeMarketplacePayloads failed", u), t;
          }
          if (r.length === 0) return t;
          const s = new Rx(Skf),
            o = r.map(u => s.queue(async () => {
              const d = mkf(u.gitUrl),
                h = new Xqt({
                  gitUrl: d,
                  gitRef: u.gitRef,
                  marketplaceName: u.marketplaceName,
                  commitSha: u.commitSha,
                  plugins: u.plugins.map(p => new _In({
                    name: p.name,
                    displayName: p.displayName,
                    description: p.description,
                    gitPath: p.gitPath,
                    gitUrl: p.gitUrl ? mkf(p.gitUrl) : p.gitUrl,
                    gitRef: p.gitRef,
                    skills: p.skills,
                    subagents: p.subagents,
                    hooks: p.hooks,
                    rules: p.rules,
                    mcpServers: p.mcpServers,
                    commands: p.commands,
                    logoUrl: p.logoUrl,
                    variables: p.variables ? _h.fromJson(p.variables) : void 0
                  }))
                });
              await n.registerMarketplaceAndPlugins(h, {
                headers: bh(xi())
              });
            })),
            a = await Promise.allSettled(o);
          let l = 0,
            c = 0;
          return a.forEach((u, d) => {
            if (u.status === "fulfilled") {
              l += 1;
              return;
            }
            c += 1, this._logService.warn(`[PluginsProviderService] Failed to register Claude marketplace ${r[d]?.marketplaceName}`, u.reason);
          }), l > 0 && this._refreshMarketplacePluginsFromDashboardClient(this._getCurrentCacheKey(), {
            forceRefetch: !0
          }).catch(u => {
            this._logService.warn("[PluginsProviderService] Failed to refresh marketplace cache after Claude import", u);
          }), this._logService.info(`[PluginsProviderService] Claude marketplace import complete: discovered=${r.length}, registered=${l}, failed=${c}`), {
            discovered: r.length,
            registered: l,
            failed: c
          };
        }
        async parseGitHubRepoForPluginsLocally(t, e) {
          const n = await this._waitForProvider();
          if (!n) throw new Error("Plugins provider not available");
          const i = await Xd(n.parseGitHubRepoForPluginsLocally(t, e), ykf);
          if (i === void 0) throw new Error("Timed out while cloning or parsing the plugin repository");
          return new wJr(i);
        }
        async installProjectPlugin(t) {
          return (await b_(this._pluginsProvider)).installProjectPlugin(t);
        }
        async removeProjectPlugin(t) {
          return (await b_(this._pluginsProvider)).removeProjectPlugin(t);
        }
        async getEffectiveInstalledPlugins(t) {
          const e = this._getCurrentCacheKey(),
            n = await this._callWithTimeout("getEffectiveInstalledPlugins", r => r.getEffectiveInstalledPlugins(t), []),
            i = this._lastEffectiveInstalledPluginsByKey.get(e);
          return i !== void 0 && Jh(i, n) ? i : (this._lastEffectiveInstalledPluginsByKey.set(e, n), n);
        }
        async getPluginsSnapshot(t) {
          try {
            return await this._callWithTimeout("getPluginsSnapshot", e => e.getPluginsSnapshot(t), void 0);
          } catch {
            return;
          }
        }
        registerPluginsProvider(t) {
          return this._pluginsProvider.set(t);
        }
        allowNextEmptyInstalledSnapshot() {
          const t = this._getCurrentCacheKey();
          this._allowEmptySnapshotByKey.add(t);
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
        _convertExtHostPluginsMemoized(t, e) {
          const n = this._installedPluginsConversionByKey.get(t);
          if (n !== void 0 && Jh(n.raw, e)) return n.converted;
          const i = dVk(e);
          return this._installedPluginsConversionByKey.set(t, {
            raw: e,
            converted: i
          }), i;
        }
        applyPluginsSnapshot(t, e, n) {
          const i = e ?? this._getCurrentCacheKey(),
            r = n?.consistency,
            s = n?.origin === "push" && r === "replica" && this._installedPluginsConsistencyByKey.get(i) === "primary",
            o = this._allowEmptySnapshotByKey.delete(i),
            a = this._convertExtHostPluginsMemoized(i, t.effectiveInstalledPlugins);
          t.pluginSetIncomplete && this._pluginComponentDataStaleByKey.add(i);
          const l = t.pluginSetIncomplete ? void 0 : t.loadedPluginsSummary,
            c = this._cacheByContext.get(i);
          if (!o && a.length === 0 && t.loadedPluginsSummary.length > 0 && (c?.installedPlugins?.length ?? 0) > 0) {
            this.setCachedPlugins({
              importedExternalPlugins: t.importedExternalPlugins,
              installedCursorThirdPartyPlugins: t.installedCursorThirdPartyPlugins,
              installedGitHubPlugins: t.installedGitHubPlugins,
              loadedPlugins: l,
              loadFailures: t.loadFailures ?? []
            }, i);
            return;
          }
          const u = {
            importedExternalPlugins: t.importedExternalPlugins,
            installedCursorThirdPartyPlugins: t.installedCursorThirdPartyPlugins,
            installedGitHubPlugins: t.installedGitHubPlugins,
            loadedPlugins: l,
            loadFailures: t.loadFailures ?? []
          };
          s || (u.installedPlugins = a), this.setCachedPlugins(u, i), !s && r !== void 0 && this._installedPluginsConsistencyByKey.set(i, r);
        }
        async refreshPluginData(t) {
          const [e, n, i, r, s] = await Promise.all([this.getInstalledGitHubPlugins(), this.getLoadedPluginsSummary(), this.getPluginComponentFiles(), this.getPluginLoadFailures(), this.getPluginSetIncomplete()]),
            o = {
              installedGitHubPlugins: e,
              loadFailures: r
            },
            a = t ?? this._getCurrentCacheKey();
          s ? this._pluginComponentDataStaleByKey.add(a) : (this._pluginComponentDataStaleByKey.delete(a), o.loadedPlugins = n, o.pluginComponentFiles = i), this.setCachedPlugins(o, t);
        }
        async refreshInstalledPlugins(t) {
          return this._refreshInstalledPluginsPendingUseReplica = this._refreshInstalledPluginsPendingUseReplica && t.useReplica, this._refreshInstalledPluginsInFlight ? (this._refreshInstalledPluginsQueued = !0, this._refreshInstalledPluginsInFlight) : (this._refreshInstalledPluginsInFlight = (async () => {
            do {
              this._refreshInstalledPluginsQueued = !1;
              const e = this._refreshInstalledPluginsPendingUseReplica;
              this._refreshInstalledPluginsPendingUseReplica = !0, await this._refreshInstalledPluginsInternal(e);
            } while (this._refreshInstalledPluginsQueued);
          })().finally(() => {
            this._refreshInstalledPluginsInFlight = void 0, this._refreshInstalledPluginsQueued = !1, this._refreshInstalledPluginsPendingUseReplica = !0;
          }), this._refreshInstalledPluginsInFlight);
        }
        async _refreshInstalledPluginsInternal(t) {
          const e = this._getCurrentCacheKey();
          try {
            const n = await this.getPluginsSnapshot(t);
            if (n) {
              this.applyPluginsSnapshot(n, e, {
                consistency: t ? "replica" : "primary",
                origin: "refresh"
              });
              return;
            }
            const i = this._allowEmptySnapshotByKey.delete(e),
              [r] = await Promise.all([this.getEffectiveInstalledPlugins(t), this.refreshPluginData(e)]),
              s = this._cacheByContext.get(e);
            let o = this._convertExtHostPluginsMemoized(e, r);
            const a = s?.loadedPlugins?.length ?? 0,
              l = s?.installedPlugins?.length ?? 0;
            if (!i && o.length === 0 && a > 0) {
              const u = await this.getEffectiveInstalledPlugins(t);
              if (u.length > 0 && (o = this._convertExtHostPluginsMemoized(e, u)), o.length === 0 && l > 0) return;
            }
            const c = s?.installedPlugins;
            if (c !== void 0 && c.length > 0) {
              const u = new Set(c.map(h => h.plugin.id)),
                d = o.filter(h => !u.has(h.plugin.id));
              d.length > 0 && (this._logService.info(`[PluginsProviderService] Detected ${d.length} newly installed plugin(s): ${d.map(h => h.plugin.displayName).join(", ")}`), this._onDidNewPluginsDetected.fire(d));
            }
            this.setCachedPlugins({
              installedPlugins: o
            }, e), this._installedPluginsConsistencyByKey.set(e, t ? "replica" : "primary");
          } catch {
            this._cacheByContext.get(e)?.installedPlugins === void 0 && this.setCachedPlugins({
              installedPlugins: []
            }, e);
          }
        }
        async refreshMarketplacePlugins(t) {
          const e = this._getCurrentCacheKey();
          Xat.delete(this._getSharedMarketplaceSnapshotKey());
          const n = ++this._catalogRefreshSeq;
          try {
            const i = uhl(this._experimentService),
              r = await gVk(t, i);
            if (n < this._lastPublishedCatalogSeq) return;
            this._lastPublishedCatalogSeq = n, this.setCachedPlugins({
              allMarketplacePlugins: r.allMarketplacePlugins,
              pluginsByMarketplaceId: r.pluginsByMarketplaceId,
              marketplaces: r.marketplaces
            }, e);
          } catch {}
        }
        warmMarketplacePlugins() {
          this._maybeWarmMarketplacePluginsForCurrentContext();
        }
        async requestPluginsRefresh() {
          await (await b_(this._pluginsProvider)).requestRefresh();
        }
        async addExtensionPlugin(t) {
          await (await b_(this._pluginsProvider)).addExtensionPlugin(t);
        }
        async removeExtensionPlugin(t) {
          await (await b_(this._pluginsProvider)).removeExtensionPlugin(t);
        }
        getPersistedInstalledPluginIds() {
          const t = this._getCurrentCacheKey();
          return this._persistedInstalledIdsByKey.get(t);
        }
        upsertInstalledPluginInCache(t) {
          const e = this._getCurrentCacheKey(),
            i = this._cacheByContext.get(e)?.installedPlugins ?? [],
            r = i.findIndex(s => s.plugin.id === t.plugin.id);
          if (r !== -1) {
            const s = new Set([...i[r].sources, ...t.sources]);
            if (s.size === i[r].sources.length) return;
            const o = [...i];
            o[r] = {
              ...i[r],
              sources: Array.from(s)
            }, this.setCachedPlugins({
              installedPlugins: o
            }, e);
            return;
          }
          this.setCachedPlugins({
            installedPlugins: [...i, t]
          }, e);
        }
        removeInstalledPluginFromCache(t) {
          const e = this._getCurrentCacheKey(),
            i = this._cacheByContext.get(e)?.installedPlugins;
          i && this.setCachedPlugins({
            installedPlugins: i.filter(r => r.plugin.id !== t)
          }, e);
        }
        removeInstalledPluginSourceFromCache(t, e) {
          const n = this._getCurrentCacheKey(),
            r = this._cacheByContext.get(n)?.installedPlugins;
          if (!r) return;
          const s = r.flatMap(o => {
            if (o.plugin.id !== t) return [o];
            const a = o.sources.filter(l => l !== e);
            return a.length === 0 ? [] : [{
              ...o,
              sources: a
            }];
          });
          this.setCachedPlugins({
            installedPlugins: s
          }, n);
        }
      }, scs = Ae([F(0, ts), F(1, kr), F(2, cs), F(3, Pr), F(4, Mh), F(5, Ni), F(6, yi)], scs), Cn(Gx, scs, 1);
    }
  });
function vVk(t, e) {
  if (e.pluginId) return String(t.id) === e.pluginId;
  const n = t.marketplace?.id ?? t.marketplaceId;
  return t.name === e.name && (!e.marketplaceId || String(n) === e.marketplaceId);
}
function _Vk(t, e) {
  if (!t) return [];
  if (e.marketplaceId && !e.pluginId) {
    const r = (t.pluginsByMarketplaceId?.get(e.marketplaceId) ?? []).filter(o => o.name === e.name),
      s = new Set(r.map(o => String(o.id)));
    return [...r, ...(t.installedPlugins ?? []).map(o => o.plugin).filter(o => s.has(String(o.id)))];
  }
  if (!e.pluginId) return (t.installedPlugins ?? []).map(r => r.plugin).filter(r => r.name === e.name);
  const n = [],
    i = r => {
      vVk(r, e) && n.push(r);
    };
  for (const r of t.installedPlugins ?? []) i(r.plugin);
  for (const r of t.allMarketplacePlugins ?? []) i(r);
  for (const r of t.pluginsByMarketplaceId?.values() ?? []) for (const s of r) i(s);
  return n;
}
var bVk = L({
  "pluginLogoLookup.js"() {
    "use strict";

    E();
  }
});
function yVk(t) {
  const e = t.trim().toLowerCase();
  if (e) try {
    return new URL(e.includes("://") ? e : `https://${e}`).hostname.replace(/^\.+|\.+$/g, "") || void 0;
  } catch {
    return;
  }
}
function SVk(t) {
  const e = [],
    n = new Map();
  for (const i of t) {
    if (!i.info) continue;
    const r = i.domains.map(yVk).filter(s => s !== void 0);
    e.push({
      info: i.info,
      domains: r
    }), i.info.name && n.set(i.info.name.toLowerCase(), i.info);
  }
  return {
    entries: e,
    byName: n
  };
}
function wkf(t, e) {
  let n;
  try {
    n = new URL(e).hostname.toLowerCase().replace(/\.$/, "");
  } catch {
    return;
  }
  return t.entries.find(i => i.domains.some(r => n === r || n.endsWith(`.${r}`)))?.info;
}
function kVk(t, e) {
  return e.url ? wkf(t, e.url) : t.byName.get(e.name.toLowerCase());
}
var wVk = L({
  "mcpKnownServerCatalog.js"() {
    "use strict";

    E();
  }
});
function Ckf(t) {
  return t.trim().toLowerCase().replace(/[-_\s]+/g, "");
}
function CVk(t) {
  const e = Rkf[t];
  return e !== void 0 ? e : /[a-z]/.test(t) && /\d/.test(t) && (t.match(/[a-z]+/g) ?? []).every(i => i.length <= 2) ? t.replace(/[a-z]+/g, i => i.toUpperCase()) : t.charAt(0).toUpperCase() + t.slice(1);
}
function Tkf(t) {
  const e = t.trim();
  if (!e || !Pkf.test(e)) return;
  const n = e.split(/[-_\s]+/).filter(i => i.length > 0).map(CVk).join(" ");
  if (!(!n || n === e)) return n;
}
function Ekf(t) {
  return t.trim().split(Mkf).filter(e => e.length > 0);
}
function Ikf(t) {
  const e = t.join(" ");
  return Tkf(e) ?? e;
}
function xkf(t) {
  const e = t[0] ?? [],
    n = [];
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    if (!t.every(o => o[i]?.toLowerCase() === r.toLowerCase())) break;
    n.push(r);
  }
  return n;
}
function TVk(t) {
  const e = t.map(Ekf),
    n = xkf(e),
    i = n.length > 0 && e.every(r => r.length > n.length);
  return e.map((r, s) => {
    const o = i ? r.slice(n.length) : r;
    return o.length > 0 ? Ikf(o) : t[s].trim();
  });
}
function Akf(t) {
  if (t.length < 2) return;
  const e = xkf(t.map(Ekf));
  if (e.length !== 0) return Ikf(e);
}
function EVk(t) {
  const e = t.rawName.trim();
  if (!e) return;
  const n = t.knownServerName?.trim();
  if (n && n !== e) return n;
  const i = t.plugin?.displayName?.trim();
  if (i && i !== e) {
    const s = (t.plugin?.mcpServerNames ?? []).length === 1,
      o = Ckf(i) === Ckf(e);
    if (s || o) return i;
  }
  return Tkf(e);
}