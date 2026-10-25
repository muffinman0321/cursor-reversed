async _rehydrateEverythingProviderServers() {
          const t = this._getEverythingProviderRehydrateCandidates();
          if (t.length !== 0) for (let e = 0; e < t.length; e += t1l) {
            const n = t.slice(e, e + t1l);
            await Promise.all(n.map(async i => {
              try {
                (await this.createClient(i)) && (this.successfullyInitializedServers.add(i.identifier), this._cursorMcpDegradedServers.delete(i.identifier), this.updateServerStatus(i.identifier, {
                  type: "connected"
                }));
              } catch (r) {
                Ok(this.structuredLogService, "warn", `[MCPService] Failed to rehydrate server after EverythingProvider re-registration: ${i.identifier}`, r instanceof Error ? r : void 0, {
                  subkey: "rehydrate_after_provider_register",
                  identifier: i.identifier,
                  serverName: i.name
                });
              }
            }));
          }
        }
        logMcpFile(t, e, ...n) {
          this.mcpFilesLogger[t](e, ...n), Ok(this.structuredLogService, t, e, n[0] instanceof Error ? n[0] : void 0, {
            subkey: "mcp_files"
          });
        }
        mcpWorkbenchServerLoggerId(t) {
          return `${kfl(t)}.workbench`;
        }
        getMcpWorkbenchServerLogger(t) {
          const e = t,
            n = this.mcpWorkbenchServerLoggers.get(e);
          if (n) return n;
          if (this._store.isDisposed) return new FDo();
          const i = this.loggerService.createLogger(this.mcpWorkbenchServerLoggerId(t), {
            name: "MCPService",
            hidden: !1,
            group: uJk(t)
          });
          return this.mcpWorkbenchServerLoggers.set(e, i), i;
        }
        logMcpServerFile(t, e, n, ...i) {
          this.logMcpFile(e, n, ...i), this.getMcpWorkbenchServerLogger(t)[e](n, ...i);
        }
        _logOAuth(t, e, n, i) {
          t === "error" ? this.mcpOAuthLogger.error(e, n) : this.mcpOAuthLogger[t](e), Ok(this.structuredLogService, t, e, n, {
            subkey: "mcp_oauth",
            ...i
          });
        }
        _logAllowlist(t, e, n) {
          this._mcpAllowlistLogger[t](e), Ok(this.structuredLogService, t, e, void 0, {
            subkey: "mcp_allowlist",
            ...n
          });
        }
        updateServerStatus(t, e) {
          const n = this.allServers().find(o => o.identifier === t) ?? this.getServers().find(o => o.identifier === t);
          if (!n) {
            tw(`[MCPService] Cannot update status: server ${t} not found`), Ok(this.structuredLogService, "error", "[MCPService] Cannot update status: server not found", void 0, {
              subkey: "status_update",
              identifier: t
            });
            return;
          }
          const i = this.statusCache()[t],
            r = JSON.stringify(i) !== JSON.stringify(e),
            s = i?.type !== e.type;
          if (this.setStatusCache(o => ({
            ...o,
            [t]: e
          })), this._isCursorMcpExthostDegradedStatus(e) || this._cursorMcpDegradedServers.delete(t), r && (this._onDidChangeServerStatus.fire({
            identifier: t,
            status: e
          }), this._emitStatusTransitionMetrics(n, i, e), s)) {
            const o = e.type === "error" ? "error" : e.type === "degraded" ? "warn" : "info";
            Ok(this.structuredLogService, o, `[MCPService] Server status update: ${t} -> ${e.type}`, void 0, {
              subkey: "status_update",
              identifier: t,
              serverName: n.name,
              newStatus: e.type,
              oldStatus: i?.type ?? "unknown"
            });
            const a = i?.type ?? "none",
              l = e.type,
              c = this.statusEnteredAtMs.get(t),
              u = c !== void 0 ? Date.now() - c : void 0;
            this.statusEnteredAtMs.set(t, Date.now());
            const d = (() => {
              try {
                return typeof n.url == "string" ? new URL(n.url).host : void 0;
              } catch {
                return;
              }
            })();
            this._logOAuth("info", `[MCPService] State transition: ${t} ${a} \u2192 ${l}`, void 0, {
              event: "mcp_oauth_state_transition",
              serverIdentifier: t,
              from: a,
              to: l,
              serverUrlHost: d,
              serverType: n.type,
              previousStateDurationMs: u,
              ...(e.type === "error" ? {
                errorDetail: cl0(e.error)
              } : {})
            });
          }
        }
        clearServerStatus(t) {
          this.setStatusCache(e => {
            const {
              [t]: n,
              ...i
            } = e;
            return i;
          });
        }
        _isIncomingSnapshotNewer(t, e) {
          return e.snapshotEpoch !== t.snapshotEpoch ? e.snapshotEpoch > t.snapshotEpoch : e.snapshotRevision > t.snapshotRevision;
        }
        _isExactDuplicateSnapshot(t, e) {
          return t.snapshotEpoch === e.snapshotEpoch && t.snapshotRevision === e.snapshotRevision && this._providerSnapshotMatches(t, e);
        }
        receiveMcpSnapshots(t, e) {
          this._hasReceivedAnySnapshots = !0;
          const n = performance.now(),
            i = [];
          let r = 0;
          for (const f of t) {
            const g = this._durableSnapshots.get(f.serverIdentifier);
            if (g && !this._isIncomingSnapshotNewer(g, f)) {
              r++, this._isExactDuplicateSnapshot(g, f) || Ok(this.structuredLogService, "warn", `[MCPService] Dropping stale snapshot for ${f.serverIdentifier}`, void 0, {
                subkey: "snapshot",
                identifier: f.serverIdentifier,
                incomingEpoch: f.snapshotEpoch,
                incomingRevision: f.snapshotRevision,
                existingEpoch: g.snapshotEpoch,
                existingRevision: g.snapshotRevision
              });
              continue;
            }
            this._durableSnapshotGeneration++;
            const _ = {
              ...f,
              snapshotGeneration: this._durableSnapshotGeneration
            };
            this._durableSnapshots.set(_.serverIdentifier, _), this._clearSnapshotWatchdogOnFreshSnapshot(_), i.push(_), Ok(this.structuredLogService, "info", `[MCPService] Received snapshot for ${f.serverIdentifier}`, void 0, {
              subkey: "snapshot",
              identifier: f.serverIdentifier,
              serverName: f.serverName,
              snapshotEpoch: f.snapshotEpoch,
              snapshotRevision: f.snapshotRevision,
              status: f.status,
              toolCount: f.tools.length,
              resourceCount: f.resources.length,
              promptCount: f.prompts.length,
              hasInstructions: f.instructions !== void 0,
              generation: this._durableSnapshotGeneration
            });
          }
          if (i.length === 0) {
            const f = performance.now() - n,
              g = {
                mcp_version: "snapshots"
              };
            this.metricsService.distribution({
              stat: "mcp.snapshot.receive_duration_ms",
              value: f,
              tags: g
            }), this.metricsService.distribution({
              stat: "mcp.snapshot.receive_tool_count",
              value: 0,
              tags: g
            }), this.metricsService.increment({
              stat: "mcp.snapshot.receive_count",
              value: t.length,
              tags: g
            }), this.metricsService.increment({
              stat: "mcp.snapshot.receive_stale_count",
              value: r,
              tags: g
            });
            return;
          }
          const s = {},
            o = {},
            a = {},
            l = {},
            c = {};
          let u = 0;
          for (const f of i) s[f.serverIdentifier] = F6f(f), o[f.serverIdentifier] = za0(f), a[f.serverIdentifier] = f.prompts.map(g => ({
            name: g.name,
            description: g.description ?? "",
            inputSchema: {}
          })), l[f.serverIdentifier] = Va0(f), f.instructions !== void 0 && (c[f.serverIdentifier] = f.instructions), u += f.tools.length;
          const d = this.statusCache();
          this.setToolsCache(f => ({
            ...f,
            ...s
          })), this.setStatusCache(f => ({
            ...f,
            ...o
          })), this.setPromptsCache(f => ({
            ...f,
            ...a
          })), this.setResourcesCache(f => ({
            ...f,
            ...l
          })), this.setInstructionsCache(f => {
            const g = {
              ...f,
              ...c
            };
            for (const _ of i) _.instructions === void 0 && delete g[_.serverIdentifier];
            return g;
          });
          for (const f of i) {
            const g = o[f.serverIdentifier],
              _ = d[f.serverIdentifier];
            g && _?.type !== g.type && this._onDidChangeServerStatus.fire({
              identifier: f.serverIdentifier,
              status: g
            });
          }
          this._onDidChangeMcpSnapshots.fire(i.map(f => f.serverIdentifier));
          const h = performance.now() - n,
            p = {
              mcp_version: "snapshots"
            };
          this.metricsService.distribution({
            stat: "mcp.snapshot.receive_duration_ms",
            value: h,
            tags: p
          }), this.metricsService.distribution({
            stat: "mcp.snapshot.receive_tool_count",
            value: u,
            tags: p
          }), this.metricsService.increment({
            stat: "mcp.snapshot.receive_count",
            value: t.length,
            tags: p
          }), this.metricsService.increment({
            stat: "mcp.snapshot.receive_stale_count",
            value: r,
            tags: p
          });
        }
        receiveMcpFileSystemDescriptors(t) {
          this._mcpFileSystemDescriptors = Object.freeze(t);
        }
        receiveMcpWorkspaceProjectDir(t) {
          this._mcpWorkspaceProjectDir = t;
        }
        getMcpWorkspaceProjectDir() {
          return this._mcpWorkspaceProjectDir;
        }
        getMcpFileSystemDescriptors() {
          return this._mcpFileSystemDescriptors;
        }
        _getRawMcpSnapshots() {
          return Array.from(this._durableSnapshots.values());
        }
        getResolvedMcpSnapshots() {
          const t = this.allServers(),
            e = new Map(t.map(o => [o.identifier, o])),
            n = this.statusCache(),
            i = this._getRawMcpSnapshots(),
            r = this._withSyntheticSnapshots(i, t, n),
            s = [];
          for (const o of r) {
            const a = e.get(o.serverIdentifier) ?? this._synthesizeMissingBrowserProviderServer(o);
            a && (!this.isServerEnabled(a) && !this.isMcpProviderServer(a) || this.isMcpProviderServer(a) && this.shouldSkipBrowserServer(a) || s.push(this._resolveSnapshot(o, a, n)));
          }
          return s;
        }
        _synthesizeMissingBrowserProviderServer(t) {
          if (t.serverIdentifier === jpe && this._durableSnapshots.has(t.serverIdentifier)) return {
            identifier: t.serverIdentifier,
            name: t.serverName,
            type: "streamableHttp",
            url: "mcp-provider://" + t.serverIdentifier,
            projectManaged: !1
          };
        }
        getResolvedMcpSnapshot(t) {
          const e = this.statusCache();
          let n = this._durableSnapshots.get(t);
          const i = this.allServers().find(r => r.identifier === t) ?? (n ? this._synthesizeMissingBrowserProviderServer(n) : void 0);
          if (!(!i || !this.isServerEnabled(i) && !this.isMcpProviderServer(i)) && !(this.isMcpProviderServer(i) && this.shouldSkipBrowserServer(i))) {
            if (!n) {
              const r = e[t];
              if (r?.type === "needsAuth" || r?.type === "error") n = this._makeSyntheticSnapshot(i, r);else return;
            }
            return this._resolveSnapshot(n, i, e);
          }
        }
        getResolvedMcpSnapshotTools() {
          const t = new Map(this.allServers().map(e => [e.identifier, e]));
          return this.getResolvedMcpSnapshots().map(e => {
            const n = t.get(e.serverIdentifier) ?? this._synthesizeMissingBrowserProviderServer(e),
              i = n !== void 0 && this.isMcpProviderServer(n);
            return {
              serverIdentifier: e.serverIdentifier,
              serverName: e.serverName,
              plugin: e.plugin,
              marketplace: e.marketplace,
              pluginId: e.pluginId,
              marketplaceId: e.marketplaceId,
              ...(i ? {
                source: "internal"
              } : {}),
              tools: e.tools
            };
          });
        }
        recordGetMcpToolsDiscoveryFreshness() {
          const t = this._lastObservedMetaMcpSnapshots;
          if (t === void 0 || t.length === 0) return;
          const e = new Map(this.getResolvedMcpSnapshots().map(n => [n.serverIdentifier, n]));
          for (const n of t) {
            const i = e.get(n.serverIdentifier);
            i !== void 0 && this._emitMcpDiscoveryFreshnessMetrics("meta_mcp", n.serverIdentifier, this._normalizeMetaMcpToolNames(i), this._normalizeMetaMcpToolNames(n));
          }
        }
        setMetaMcpFreshnessBaseline(t) {
          this._lastObservedMetaMcpSnapshots = t.map(e => ({
            ...e,
            tools: e.tools.map(n => ({
              name: n.name,
              description: n.description,
              inputSchema: n.inputSchema,
              outputSchema: n.outputSchema
            })),
            resources: [],
            prompts: []
          }));
        }
        _normalizeMetaMcpToolNames(t) {
          return t ? t.tools.map(e => e.name).filter(e => e.length > 0).sort((e, n) => e.localeCompare(n)) : [];
        }
        _emitMcpDiscoveryFreshnessMetrics(t, e, n, i) {
          const r = new Set(i),
            s = new Set(n),
            o = n.filter(u => !r.has(u)),
            a = i.filter(u => !s.has(u)),
            l = o.length === 0 && a.length === 0 ? "match" : "mismatch",
            c = {
              surface: t
            };
          this.metricsService.increment({
            stat: "mcp.discovery_freshness.check",
            value: 1,
            tags: {
              ...c,
              outcome: l
            }
          }), this.metricsService.distribution({
            stat: "mcp.discovery_freshness.missing_tools",
            value: o.length,
            tags: c
          }), this.metricsService.distribution({
            stat: "mcp.discovery_freshness.extra_tools",
            value: a.length,
            tags: c
          }), this.metricsService.distribution({
            stat: "mcp.discovery_freshness.symmetric_difference",
            value: o.length + a.length,
            tags: c
          });
        }
        _withSyntheticSnapshots(t, e, n) {
          const i = new Set(t.map(s => s.serverIdentifier)),
            r = [...t];
          for (const s of e) {
            if (i.has(s.identifier)) continue;
            const o = n[s.identifier];
            (o?.type === "needsAuth" || o?.type === "error") && r.push(this._makeSyntheticSnapshot(s, o));
          }
          return r;
        }
        _makeSyntheticSnapshot(t, e) {
          return {
            serverIdentifier: t.identifier,
            serverName: t.name,
            plugin: t.pluginName,
            marketplace: t.marketplace,
            pluginId: t.pluginId,
            marketplaceId: t.marketplaceId,
            snapshotEpoch: 0,
            snapshotRevision: 0,
            status: e.type,
            statusDetail: this._mcpStatusDetail(e),
            statusRetryable: e.type === "error" ? e.isRetryable : void 0,
            tools: [],
            resources: [],
            prompts: [],
            instructions: void 0,
            snapshotGeneration: 0
          };
        }
        _buildProviderSnapshotPush(t, e, n) {
          const i = this._durableSnapshots.get(t.identifier),
            r = this.statusCache()[t.identifier];
          return {
            serverIdentifier: t.identifier,
            serverName: t.name,
            plugin: t.pluginName,
            marketplace: t.marketplace,
            pluginId: t.pluginId,
            marketplaceId: t.marketplaceId,
            snapshotEpoch: i?.snapshotEpoch ?? Date.now(),
            snapshotRevision: i?.snapshotRevision !== void 0 ? i.snapshotRevision + 1 : 1,
            status: r?.type ?? "connected",
            statusDetail: r ? this._mcpStatusDetail(r) : void 0,
            statusRetryable: r?.type === "error" ? r.isRetryable : void 0,
            tools: e.tools.map(s => ({
              name: s.name,
              description: s.description,
              inputSchema: Wyl(s.parameters),
              outputSchema: s.outputSchema ? Wyl(s.outputSchema) : void 0,
              _meta: s._meta
            })),
            resources: e.resources?.map(s => ({
              uri: s.uri,
              name: s.name,
              description: s.description,
              mimeType: s.mimeType
            })) ?? [],
            prompts: e.prompts.map(s => ({
              name: s.name,
              description: s.description,
              arguments: ul0(s.parameters)
            })),
            instructions: n
          };
        }
        _normalizeProviderSnapshot(t) {
          return {
            serverIdentifier: t.serverIdentifier,
            serverName: t.serverName,
            plugin: t.plugin,
            marketplace: t.marketplace,
            pluginId: t.pluginId,
            marketplaceId: t.marketplaceId,
            status: t.status,
            statusDetail: t.statusDetail,
            statusRetryable: t.statusRetryable,
            tools: t.tools.map(e => ({
              name: e.name,
              description: e.description,
              inputSchema: e.inputSchema,
              outputSchema: e.outputSchema,
              _meta: e._meta
            })).sort((e, n) => e.name.localeCompare(n.name)),
            resources: t.resources.map(e => ({
              uri: e.uri,
              name: e.name,
              description: e.description,
              mimeType: e.mimeType
            })).sort((e, n) => e.uri.localeCompare(n.uri)),
            prompts: t.prompts.map(e => ({
              name: e.name,
              description: e.description,
              arguments: (e.arguments ?? []).map(n => ({
                name: n.name,
                description: n.description,
                required: n.required
              })).sort((n, i) => n.name.localeCompare(i.name))
            })).sort((e, n) => e.name.localeCompare(n.name)),
            instructions: t.instructions
          };
        }
        _providerSnapshotMatches(t, e) {
          return Jh(this._normalizeProviderSnapshot(t), this._normalizeProviderSnapshot(e));
        }
        _maybeRefreshProviderSnapshot(t, e, n) {
          if (!this.isMcpProviderServer(t)) return;
          const i = this._buildProviderSnapshotPush(t, e, n),
            r = this._durableSnapshots.get(t.identifier);
          r && this._providerSnapshotMatches(r, i) || this.receiveMcpSnapshots([i]);
        }
        _resolveSnapshot(t, e, n) {
          const i = n[t.serverIdentifier],
            r = i?.type ?? t.status,
            s = i ? this._mcpStatusDetail(i) ?? t.statusDetail : t.statusDetail,
            o = i?.type === "error" ? i.isRetryable : t.statusRetryable,
            a = this.makeToolDisabledChecker(e),
            l = t.tools.filter(c => !a(c.name, c.annotations));
          return {
            ...t,
            serverName: e.name,
            plugin: e.pluginName,
            marketplace: e.marketplace,
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId,
            tools: l,
            status: r,
            statusDetail: s,
            statusRetryable: o
          };
        }
        _getToolsFromDurableSnapshotLast(t) {
          const e = this._durableSnapshots.get(t.identifier);
          if (!e) return;
          const n = this.makeToolDisabledChecker(t);
          return F6f(e).filter(i => !n(i.name, i.annotations));
        }
        _getToolsRawFromDurableSnapshot(t) {
          const e = this._durableSnapshots.get(t.identifier);
          if (!e) return;
          const n = this.makeToolDisabledChecker(t);
          return e.tools.filter(i => !n(i.name, i.annotations)).map(i => ({
            name: i.name,
            description: i.description,
            inputSchema: i.inputSchema,
            outputSchema: i.outputSchema,
            annotations: i.annotations
          }));
        }
        _warnToolsInCacheMissingFromDurableSnapshot(t, e) {
          const n = this._durableSnapshots.get(t.identifier);
          if (!n || !e?.length) return;
          const i = this.makeToolDisabledChecker(t),
            r = new Set(n.tools.filter(s => !i(s.name, s.annotations)).map(s => s.name));
          for (const s of e) i(s.name, s.annotations) || r.has(s.name) || Ok(this.structuredLogService, "warn", `[MCPService] Tool "${s.name}" is in tools cache but not in durable snapshot for server ${t.identifier}`, void 0, {
            subkey: "snapshot",
            identifier: t.identifier,
            serverName: t.name,
            toolName: s.name
          });
        }
        _serverHasDurableSnapshotTools(t) {
          const e = this._durableSnapshots.get(t);
          return e !== void 0 && e.tools.length > 0;
        }
        _shouldSkipPassiveCreateForDurableSnapshot(t, e) {
          return e?.type === "degraded" || e?.type === "error" && e.isRetryable !== !1 ? !1 : t.type === "streamableHttp" && t.auth !== void 0 && this.shouldUseMcpProcessClient(t.identifier, t) && this._serverHasDurableSnapshotTools(t.identifier);
        }
        _shouldAttemptSnapshotRefreshForMcpStatus(t) {
          return !(!t || t.type === "needsAuth" || t.type === "error" && t.isRetryable === !1);
        }
        _serverInfoFromResolvedServer(t) {
          const e = t.type === "streamableHttp" && t.url ? this.ensureUrlHasProtocol(t.url) : t.url || "";
          return t.type === "stdio" ? {
            type: "stdio",
            command: t.command ?? "",
            args: t.args,
            env: t.env ?? {},
            cwd: t.cwd,
            projectPath: t.projectPath
          } : {
            type: "streamableHttp",
            serverUrl: e,
            headers: t.headers,
            auth: t.auth,
            ...(t.placement !== void 0 ? {
              placement: t.placement
            } : {}),
            projectPath: t.projectPath
          };
        }
        async _reloadClientWithResolvedServer(t, e, n = "user_requested") {
          const i = this.mcpClientProviders.get(t.identifier) ?? (await this.getMcpClient(t.identifier, t.name, t)),
            r = i instanceof g2i ? i.getUnderlyingClient() : i,
            s = this._serverInfoFromResolvedServer(e);
          try {
            return await r.reloadClient(s, n);
          } catch (o) {
            return tw(`[MCPService] Error reloading client (underlying) for ${t.identifier}:`, o), {
              success: !1,
              connected: !1,
              statusType: "error",
              error: o instanceof Error ? o.message : String(o)
            };
          }
        }
        async _ensureConnectedWithResolvedServer(t, e, n) {
          const i = this.mcpClientProviders.get(t.identifier) ?? (await this.getMcpClient(t.identifier, t.name, t)),
            r = i instanceof g2i ? i.getUnderlyingClient() : i,
            s = this._serverInfoFromResolvedServer(e);
          try {
            return gps(r) ? await r.ensureConnected(s, n) : await r.createClient(s);
          } catch (o) {
            return tw(`[MCPService] Error ensuring client (underlying) for ${t.identifier}:`, o), {
              success: !1,
              connected: !1,
              statusType: "error",
              error: o instanceof Error ? o.message : String(o)
            };
          }
        }
        _nextServerIncarnationId(t) {
          const e = (this.serverIncarnationIds.get(t) ?? 0) + 1;
          return this.serverIncarnationIds.set(t, e), e;
        }
        _clearSnapshotWatchdog(t, e) {
          this.snapshotWatchdogs.deleteAndDispose(t);
        }
        _clearAllSnapshotWatchdogs(t) {
          for (const e of Array.from(this.snapshotWatchdogs.keys())) this._clearSnapshotWatchdog(e, t);
        }
        _clearSnapshotWatchdogOnFreshSnapshot(t) {
          const e = this.snapshotWatchdogs.get(t.serverIdentifier);
          !e || t.snapshotGeneration <= e.baselineSnapshotGeneration || (this.metricsService.distribution({
            stat: "mcp.create_to_first_snapshot_ms",
            value: Date.now() - e.startedAtMs
          }), this._clearSnapshotWatchdog(t.serverIdentifier, "snapshot_received"));
        }
        _armSnapshotWatchdog(t, e) {
          if (this.isMcpProviderServer(t) || this._store.isDisposed) return;
          const n = this._nextServerIncarnationId(t.identifier),
            i = this._durableSnapshots.get(t.identifier)?.snapshotGeneration ?? 0,
            r = Date.now();
          this._clearSnapshotWatchdog(t.identifier, "replaced"), ((o, a) => {
            const l = $l(() => {
              this._runSnapshotWatchdog(t.identifier, n, i, o);
            }, a, this._store);
            this.snapshotWatchdogs.set(t.identifier, new Qyl({
              timer: l,
              serverIncarnationId: n,
              baselineSnapshotGeneration: i,
              attempt: o,
              startedAtMs: r,
              reason: e
            }));
          })(0, Aie._SNAPSHOT_WATCHDOG_INITIAL_DELAY_MS);
        }
        _shouldSkipPassiveSnapshotRecovery(t, e) {
          return e.reason !== "reload" && e.baselineSnapshotGeneration > 0 && t.type === "streamableHttp" && t.auth !== void 0 && this.shouldUseMcpProcessClient(t.identifier, t);
        }
        async _requestSnapshotRefresh(t) {
          if (this.shouldUseMcpProcessClient(t.identifier, t)) {
            const e = await this.getMcpClient(t.identifier, t.name, t),
              n = e instanceof g2i ? e.getUnderlyingClient() : e;
            if (gps(n) && n.probeServer) {
              await n.probeServer("snapshot_recovery");
              return;
            }
          }
          if (!this.workbenchCommandRegistry.getCommand(yps)) {
            Ok(this.structuredLogService, "info", `[MCPService] Skipping snapshot refresh for ${t.identifier}: refresh command is not registered`, void 0, {
              subkey: "snapshot_watchdog",
              identifier: t.identifier,
              reconcileReason: "refresh_command_unregistered"
            });
            return;
          }
          await this.commandService.executeCommand(yps, {
            identifier: t.identifier
          });
        }
        async _runSnapshotWatchdog(t, e, n, i) {
          const r = this.snapshotWatchdogs.get(t);
          if (!r || r.serverIncarnationId !== e || r.attempt !== i) return;
          const s = this._durableSnapshots.get(t);
          if (s && s.snapshotGeneration > n) {
            this._clearSnapshotWatchdog(t, "snapshot_received");
            return;
          }
          const o = this.resolveEffectiveServers().find(l => l.identifier === t);
          if (!o) {
            this._clearSnapshotWatchdog(t, "server_missing");
            return;
          }
          const a = this.statusCache()[t];
          if (!this._shouldAttemptSnapshotRefreshForMcpStatus(a)) {
            this._clearSnapshotWatchdog(t, "server_not_ready");
            return;
          }
          if (this._shouldSkipPassiveSnapshotRecovery(o, r)) {
            Ok(this.structuredLogService, "info", `[MCPService] Snapshot watchdog preserving existing durable snapshot for ${t}`, void 0, {
              subkey: "snapshot_watchdog",
              identifier: t,
              serverIncarnationId: e,
              reconcileReason: r.reason,
              baselineSnapshotGeneration: n
            }), this._clearSnapshotWatchdog(t, "snapshot_not_required");
            return;
          }
          if (i === 0) {
            Ok(this.structuredLogService, "warn", `[MCPService] Snapshot watchdog retrying refresh for ${t}`, void 0, {
              subkey: "snapshot_watchdog",
              identifier: t,
              serverIncarnationId: e,
              reconcileReason: "missing_durable_snapshot",
              lastDeleteReason: this.lastDeleteReasons.get(t) ?? "none"
            });
            try {
              await this._requestSnapshotRefresh(o);
            } catch (u) {
              const d = u instanceof Error && u.message === `command '${yps}' not found`;
              Ok(this.structuredLogService, d ? "warn" : "error", `[MCPService] Snapshot watchdog failed to request refresh for ${t}`, u instanceof Error ? u : void 0, {
                subkey: "snapshot_watchdog",
                identifier: t,
                serverIncarnationId: e,
                reconcileReason: "missing_durable_snapshot",
                lastDeleteReason: this.lastDeleteReasons.get(t) ?? "none"
              });
            }
            const l = this.snapshotWatchdogs.get(t);
            if (!l || l.serverIncarnationId !== e || l.attempt !== 0) return;
            const c = $l(() => {
              this._runSnapshotWatchdog(t, e, n, 1);
            }, Aie._SNAPSHOT_WATCHDOG_RETRY_DELAY_MS, this._store);
            this.snapshotWatchdogs.set(t, new Qyl({
              ...l,
              timer: c,
              attempt: 1
            }));
            return;
          }
          this.metricsService.increment({
            stat: "mcp.snapshot.watchdog_timed_out_without_snapshot"
          }), Ok(this.structuredLogService, "warn", `[MCPService] Snapshot watchdog timed out without a fresh snapshot for ${t}`, void 0, {
            subkey: "snapshot_watchdog",
            identifier: t,
            serverIncarnationId: e,
            reconcileReason: "missing_durable_snapshot",
            lastDeleteReason: this.lastDeleteReasons.get(t) ?? "none"
          }), this._clearSnapshotWatchdog(t, "attempts_exhausted");
        }
        async _reconcileMissingDurableSnapshots(t) {
          const e = this.getServers().filter(n => {
            if (this.isMcpProviderServer(n) || !this.isServerEnabled(n)) return !1;
            const i = this.statusCache()[n.identifier];
            return this._shouldAttemptSnapshotRefreshForMcpStatus(i) ? !this._durableSnapshots.has(n.identifier) : !1;
          });
          e.length !== 0 && (Ok(this.structuredLogService, "info", "[MCPService] Reconciling servers missing durable snapshots", void 0, {
            subkey: "snapshot_reconcile",
            reconcileReason: t,
            serverCount: e.length
          }), await Promise.allSettled(e.map(async n => {
            this.snapshotWatchdogs.has(n.identifier) || this._armSnapshotWatchdog(n, "reconcile_sweep"), Ok(this.structuredLogService, "info", `[MCPService] Requesting snapshot refresh for ${n.identifier} from reconcile sweep`, void 0, {
              subkey: "snapshot_reconcile",
              identifier: n.identifier,
              serverName: n.name,
              reconcileReason: t,
              lastDeleteReason: this.lastDeleteReasons.get(n.identifier) ?? "none"
            }), await this._requestSnapshotRefresh(n);
          })));
        }
        _mcpStatusDetail(t) {
          switch (t.type) {
            case "needsAuth":
              return t.authorizationUrl;
            case "error":
              return t.error;
            case "degraded":
              return t.reason;
            case "connected":
            case "disconnected":
            case "initializing":
              return;
            default:
              return t;
          }
        }
        isMcpInfoComplete() {
          return this._hasReceivedAnySnapshots;
        }
        drainWindowedCounters() {
          const t = {
            mcpVersion: "snapshots",
            ...this._windowedCounters
          };
          return this._windowedCounters = Aie._freshWindowedCounters(), t;
        }
        ensureUrlHasProtocol(t) {
          let e = t;
          t.match(/^[a-z]{1,8}:\/\//) || (vu(`[MCPService] Adding http:// protocol to URL: ${t}`), e = `http://${t}`);
          try {
            const n = new URL(e);
            if (n.protocol === "http:" && Aie.GOOGLE_WORKSPACE_MCP_HOSTS.has(n.hostname.toLowerCase())) return vu(`[MCPService] Upgrading https-only MCP host to https: ${n.hostname}`), n.protocol = "https:", n.toString();
          } catch {}
          return e;
        }
        async resolveDefaultAuth(t, e) {
          let n;
          try {
            n = new URL(t);
          } catch {
            return e;
          }
          if (Aie.GOOGLE_WORKSPACE_MCP_HOSTS.has(n.hostname)) {
            if (n.protocol === "https:" && Myl(e?.CLIENT_ID) === void 0) {
              const i = this.aiServerConfigService.cachedServerConfig.googleWorkspaceMcpOauthClient;
              if (i !== void 0 && i.clientId.length > 0) {
                const r = tt1(n.hostname)?.scopes,
                  s = {
                    ...(e ?? {}),
                    CLIENT_ID: i.clientId,
                    ...((e?.scopes === void 0 || e.scopes.length === 0) && r !== void 0 ? {
                      scopes: [...r]
                    } : {})
                  };
                return i.clientSecret.length > 0 ? s.CLIENT_SECRET = i.clientSecret : delete s.CLIENT_SECRET, s;
              }
            }
            return e;
          }
          return ja0(t, e, this.defaultAuthResolver);
        }
        async reloadClient(t, e = "user_requested") {
          vu(`[MCPService] Reloading client for server ${t}`);
          try {
            const n = this.resolveEffectiveServers().find(s => s.identifier === t);
            if (!n) throw new Error("Server not found");
            if (this.refuseUserDisabledServer(n, "reload")) return {
              success: !1,
              connected: !1,
              statusType: "disconnected",
              error: "Server is disabled"
            };
            this._armSnapshotWatchdog(n, "reload"), await this.refreshHostedMcpPlacementForReload(n);
            const i = await this.resolveServerVariables(n),
              r = this.getResolvedServerBlockMessage(i);
            return r ? (this._logAllowlist("warn", `[MCPService] Blocking MCP reload for ${t}: ${r}`, {
              identifier: t,
              serverName: n.name,
              serverUrl: i.url
            }), this.updateServerStatus(t, {
              type: "error",
              error: r
            }), {
              success: !1,
              connected: !1,
              statusType: "error",
              error: r
            }) : await this._reloadClientWithResolvedServer(n, i, e);
          } catch (n) {
            tw(`[MCPService] Error reloading client for server ${t}:`, n);
            return;
          }
        }
        _mergeRefreshServerIds(t, e) {
          if (t === "all") return t;
          if (!e || e.length === 0) return "all";
          const n = new Set(t ?? []);
          for (const i of e) n.add(i);
          return n;
        }
        _refreshScopeSummary(t) {
          if (!t || t.length === 0) return "all";
          const e = Array.from(new Set(t)),
            n = e.slice(0, 5).join(",");
          return e.length > 5 ? `${n},...(${e.length} total)` : n;
        }
        _isServerRefreshable(t) {
          if (t.type === "stdio" && !t.command) return Cle(`[MCPService] Missing command for stdio server ${t.identifier}`), !1;
          const e = this.isServerEnabled(t),
            n = this.isMcpProviderServer(t);
          return !e && !n ? (vu(`[MCPService] Skipping disabled server ${t.identifier} during refreshCaches`), !1) : !(this.isMcpSharedProcessTransportEnabled() && this.shouldUseMcpProcessClient(t.identifier, t));
        }
        _getServersToRefresh(t) {
          const e = this.getServers();
          return (!t || t.length === 0 ? e : e.filter(i => t.includes(i.identifier))).filter(i => this._isServerRefreshable(i));
        }