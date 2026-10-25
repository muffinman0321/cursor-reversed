async _rehydrateEverythingProviderServers() {
          const e = this._getEverythingProviderRehydrateCandidates();
          if (e.length !== 0) for (let t = 0; t < e.length; t += QNo) {
            const n = e.slice(t, t + QNo);
            await Promise.all(n.map(async i => {
              try {
                (await this.createClient(i)) && (this.successfullyInitializedServers.add(i.identifier), this._cursorMcpDegradedServers.delete(i.identifier), this.updateServerStatus(i.identifier, {
                  type: "connected"
                }));
              } catch (r) {
                hy(this.structuredLogService, "warn", `[MCPService] Failed to rehydrate server after EverythingProvider re-registration: ${i.identifier}`, r instanceof Error ? r : void 0, {
                  subkey: "rehydrate_after_provider_register",
                  identifier: i.identifier,
                  serverName: i.name
                });
              }
            }));
          }
        }
        logMcpFile(e, t, ...n) {
          this.mcpFilesLogger[e](t, ...n), hy(this.structuredLogService, e, t, n[0] instanceof Error ? n[0] : void 0, {
            subkey: "mcp_files"
          });
        }
        mcpWorkbenchServerLoggerId(e) {
          return `${URo(e)}.workbench`;
        }
        getMcpWorkbenchServerLogger(e) {
          const t = e,
            n = this.mcpWorkbenchServerLoggers.get(t);
          if (n) return n;
          if (this._store.isDisposed) return new Vrs();
          const i = this.loggerService.createLogger(this.mcpWorkbenchServerLoggerId(e), {
            name: "MCPService",
            hidden: !1,
            group: NI_(e)
          });
          return this.mcpWorkbenchServerLoggers.set(t, i), i;
        }
        logMcpServerFile(e, t, n, ...i) {
          this.logMcpFile(t, n, ...i), this.getMcpWorkbenchServerLogger(e)[t](n, ...i);
        }
        _logOAuth(e, t, n, i) {
          e === "error" ? this.mcpOAuthLogger.error(t, n) : this.mcpOAuthLogger[e](t), hy(this.structuredLogService, e, t, n, {
            subkey: "mcp_oauth",
            ...i
          });
        }
        _logAllowlist(e, t, n) {
          this._mcpAllowlistLogger[e](t), hy(this.structuredLogService, e, t, void 0, {
            subkey: "mcp_allowlist",
            ...n
          });
        }
        updateServerStatus(e, t) {
          const n = this.allServers().find(o => o.identifier === e) ?? this.getServers().find(o => o.identifier === e);
          if (!n) {
            TS(`[MCPService] Cannot update status: server ${e} not found`), hy(this.structuredLogService, "error", "[MCPService] Cannot update status: server not found", void 0, {
              subkey: "status_update",
              identifier: e
            });
            return;
          }
          const i = this.statusCache()[e],
            r = JSON.stringify(i) !== JSON.stringify(t),
            s = i?.type !== t.type;
          if (this.setStatusCache(o => ({
            ...o,
            [e]: t
          })), this._isCursorMcpExthostDegradedStatus(t) || this._cursorMcpDegradedServers.delete(e), r && (this._onDidChangeServerStatus.fire({
            identifier: e,
            status: t
          }), this._emitStatusTransitionMetrics(n, i, t), s)) {
            const o = t.type === "error" ? "error" : t.type === "degraded" ? "warn" : "info";
            hy(this.structuredLogService, o, `[MCPService] Server status update: ${e} -> ${t.type}`, void 0, {
              subkey: "status_update",
              identifier: e,
              serverName: n.name,
              newStatus: t.type,
              oldStatus: i?.type ?? "unknown"
            });
            const a = i?.type ?? "none",
              c = t.type,
              l = this.statusEnteredAtMs.get(e),
              u = l !== void 0 ? Date.now() - l : void 0;
            this.statusEnteredAtMs.set(e, Date.now());
            const h = (() => {
              try {
                return typeof n.url == "string" ? new URL(n.url).host : void 0;
              } catch {
                return;
              }
            })();
            this._logOAuth("info", `[MCPService] State transition: ${e} ${a} \u2192 ${c}`, void 0, {
              event: "mcp_oauth_state_transition",
              serverIdentifier: e,
              from: a,
              to: c,
              serverUrlHost: h,
              serverType: n.type,
              previousStateDurationMs: u,
              ...(t.type === "error" ? {
                errorDetail: q2_(t.error)
              } : {})
            });
          }
        }
        clearServerStatus(e) {
          this.setStatusCache(t => {
            const {
              [e]: n,
              ...i
            } = t;
            return i;
          });
        }
        _isIncomingSnapshotNewer(e, t) {
          return t.snapshotEpoch !== e.snapshotEpoch ? t.snapshotEpoch > e.snapshotEpoch : t.snapshotRevision > e.snapshotRevision;
        }
        _isExactDuplicateSnapshot(e, t) {
          return e.snapshotEpoch === t.snapshotEpoch && e.snapshotRevision === t.snapshotRevision && this._providerSnapshotMatches(e, t);
        }
        receiveMcpSnapshots(e, t) {
          this._hasReceivedAnySnapshots = !0;
          const n = performance.now(),
            i = [];
          let r = 0;
          for (const f of e) {
            const v = this._durableSnapshots.get(f.serverIdentifier);
            if (v && !this._isIncomingSnapshotNewer(v, f)) {
              r++, this._isExactDuplicateSnapshot(v, f) || hy(this.structuredLogService, "warn", `[MCPService] Dropping stale snapshot for ${f.serverIdentifier}`, void 0, {
                subkey: "snapshot",
                identifier: f.serverIdentifier,
                incomingEpoch: f.snapshotEpoch,
                incomingRevision: f.snapshotRevision,
                existingEpoch: v.snapshotEpoch,
                existingRevision: v.snapshotRevision
              });
              continue;
            }
            this._durableSnapshotGeneration++;
            const b = {
              ...f,
              snapshotGeneration: this._durableSnapshotGeneration
            };
            this._durableSnapshots.set(b.serverIdentifier, b), this._clearSnapshotWatchdogOnFreshSnapshot(b), i.push(b), hy(this.structuredLogService, "info", `[MCPService] Received snapshot for ${f.serverIdentifier}`, void 0, {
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
              v = {
                mcp_version: "snapshots"
              };
            this.metricsService.distribution({
              stat: "mcp.snapshot.receive_duration_ms",
              value: f,
              tags: v
            }), this.metricsService.distribution({
              stat: "mcp.snapshot.receive_tool_count",
              value: 0,
              tags: v
            }), this.metricsService.increment({
              stat: "mcp.snapshot.receive_count",
              value: e.length,
              tags: v
            }), this.metricsService.increment({
              stat: "mcp.snapshot.receive_stale_count",
              value: r,
              tags: v
            });
            return;
          }
          const s = {},
            o = {},
            a = {},
            c = {},
            l = {};
          let u = 0;
          for (const f of i) s[f.serverIdentifier] = h8h(f), o[f.serverIdentifier] = A2_(f), a[f.serverIdentifier] = f.prompts.map(v => ({
            name: v.name,
            description: v.description ?? "",
            inputSchema: {}
          })), c[f.serverIdentifier] = R2_(f), f.instructions !== void 0 && (l[f.serverIdentifier] = f.instructions), u += f.tools.length;
          const h = this.statusCache();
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
            ...c
          })), this.setInstructionsCache(f => {
            const v = {
              ...f,
              ...l
            };
            for (const b of i) b.instructions === void 0 && delete v[b.serverIdentifier];
            return v;
          });
          for (const f of i) {
            const v = o[f.serverIdentifier],
              b = h[f.serverIdentifier];
            v && b?.type !== v.type && this._onDidChangeServerStatus.fire({
              identifier: f.serverIdentifier,
              status: v
            });
          }
          this._onDidChangeMcpSnapshots.fire(i.map(f => f.serverIdentifier));
          const p = performance.now() - n,
            g = {
              mcp_version: "snapshots"
            };
          this.metricsService.distribution({
            stat: "mcp.snapshot.receive_duration_ms",
            value: p,
            tags: g
          }), this.metricsService.distribution({
            stat: "mcp.snapshot.receive_tool_count",
            value: u,
            tags: g
          }), this.metricsService.increment({
            stat: "mcp.snapshot.receive_count",
            value: e.length,
            tags: g
          }), this.metricsService.increment({
            stat: "mcp.snapshot.receive_stale_count",
            value: r,
            tags: g
          });
        }
        receiveMcpFileSystemDescriptors(e) {
          this._mcpFileSystemDescriptors = Object.freeze(e);
        }
        receiveMcpWorkspaceProjectDir(e) {
          this._mcpWorkspaceProjectDir = e;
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
          const e = this.allServers(),
            t = new Map(e.map(o => [o.identifier, o])),
            n = this.statusCache(),
            i = this._getRawMcpSnapshots(),
            r = this._withSyntheticSnapshots(i, e, n),
            s = [];
          for (const o of r) {
            const a = t.get(o.serverIdentifier) ?? this._synthesizeMissingBrowserProviderServer(o);
            a && (!this.isServerEnabled(a) && !this.isMcpProviderServer(a) || this.isMcpProviderServer(a) && this.shouldSkipBrowserServer(a) || s.push(this._resolveSnapshot(o, a, n)));
          }
          return s;
        }
        _synthesizeMissingBrowserProviderServer(e) {
          if (e.serverIdentifier === qte && this._durableSnapshots.has(e.serverIdentifier)) return {
            identifier: e.serverIdentifier,
            name: e.serverName,
            type: "streamableHttp",
            url: "mcp-provider://" + e.serverIdentifier,
            projectManaged: !1
          };
        }
        getResolvedMcpSnapshot(e) {
          const t = this.statusCache();
          let n = this._durableSnapshots.get(e);
          const i = this.allServers().find(r => r.identifier === e) ?? (n ? this._synthesizeMissingBrowserProviderServer(n) : void 0);
          if (!(!i || !this.isServerEnabled(i) && !this.isMcpProviderServer(i)) && !(this.isMcpProviderServer(i) && this.shouldSkipBrowserServer(i))) {
            if (!n) {
              const r = t[e];
              if (r?.type === "needsAuth" || r?.type === "error") n = this._makeSyntheticSnapshot(i, r);else return;
            }
            return this._resolveSnapshot(n, i, t);
          }
        }
        getResolvedMcpSnapshotTools() {
          const e = new Map(this.allServers().map(t => [t.identifier, t]));
          return this.getResolvedMcpSnapshots().map(t => {
            const n = e.get(t.serverIdentifier) ?? this._synthesizeMissingBrowserProviderServer(t),
              i = n !== void 0 && this.isMcpProviderServer(n);
            return {
              serverIdentifier: t.serverIdentifier,
              serverName: t.serverName,
              plugin: t.plugin,
              marketplace: t.marketplace,
              pluginId: t.pluginId,
              marketplaceId: t.marketplaceId,
              ...(i ? {
                source: "internal"
              } : {}),
              tools: t.tools
            };
          });
        }
        recordGetMcpToolsDiscoveryFreshness() {
          const e = this._lastObservedMetaMcpSnapshots;
          if (e === void 0 || e.length === 0) return;
          const t = new Map(this.getResolvedMcpSnapshots().map(n => [n.serverIdentifier, n]));
          for (const n of e) {
            const i = t.get(n.serverIdentifier);
            i !== void 0 && this._emitMcpDiscoveryFreshnessMetrics("meta_mcp", n.serverIdentifier, this._normalizeMetaMcpToolNames(i), this._normalizeMetaMcpToolNames(n));
          }
        }
        setMetaMcpFreshnessBaseline(e) {
          this._lastObservedMetaMcpSnapshots = e.map(t => ({
            ...t,
            tools: t.tools.map(n => ({
              name: n.name,
              description: n.description,
              inputSchema: n.inputSchema,
              outputSchema: n.outputSchema
            })),
            resources: [],
            prompts: []
          }));
        }
        _normalizeMetaMcpToolNames(e) {
          return e ? e.tools.map(t => t.name).filter(t => t.length > 0).sort((t, n) => t.localeCompare(n)) : [];
        }
        _emitMcpDiscoveryFreshnessMetrics(e, t, n, i) {
          const r = new Set(i),
            s = new Set(n),
            o = n.filter(u => !r.has(u)),
            a = i.filter(u => !s.has(u)),
            c = o.length === 0 && a.length === 0 ? "match" : "mismatch",
            l = {
              surface: e
            };
          this.metricsService.increment({
            stat: "mcp.discovery_freshness.check",
            value: 1,
            tags: {
              ...l,
              outcome: c
            }
          }), this.metricsService.distribution({
            stat: "mcp.discovery_freshness.missing_tools",
            value: o.length,
            tags: l
          }), this.metricsService.distribution({
            stat: "mcp.discovery_freshness.extra_tools",
            value: a.length,
            tags: l
          }), this.metricsService.distribution({
            stat: "mcp.discovery_freshness.symmetric_difference",
            value: o.length + a.length,
            tags: l
          });
        }
        _withSyntheticSnapshots(e, t, n) {
          const i = new Set(e.map(s => s.serverIdentifier)),
            r = [...e];
          for (const s of t) {
            if (i.has(s.identifier)) continue;
            const o = n[s.identifier];
            (o?.type === "needsAuth" || o?.type === "error") && r.push(this._makeSyntheticSnapshot(s, o));
          }
          return r;
        }
        _makeSyntheticSnapshot(e, t) {
          return {
            serverIdentifier: e.identifier,
            serverName: e.name,
            plugin: e.pluginName,
            marketplace: e.marketplace,
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId,
            snapshotEpoch: 0,
            snapshotRevision: 0,
            status: t.type,
            statusDetail: this._mcpStatusDetail(t),
            statusRetryable: t.type === "error" ? t.isRetryable : void 0,
            tools: [],
            resources: [],
            prompts: [],
            instructions: void 0,
            snapshotGeneration: 0
          };
        }
        _buildProviderSnapshotPush(e, t, n) {
          const i = this._durableSnapshots.get(e.identifier),
            r = this.statusCache()[e.identifier];
          return {
            serverIdentifier: e.identifier,
            serverName: e.name,
            plugin: e.pluginName,
            marketplace: e.marketplace,
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId,
            snapshotEpoch: i?.snapshotEpoch ?? Date.now(),
            snapshotRevision: i?.snapshotRevision !== void 0 ? i.snapshotRevision + 1 : 1,
            status: r?.type ?? "connected",
            statusDetail: r ? this._mcpStatusDetail(r) : void 0,
            statusRetryable: r?.type === "error" ? r.isRetryable : void 0,
            tools: t.tools.map(s => ({
              name: s.name,
              description: s.description,
              inputSchema: $No(s.parameters),
              outputSchema: s.outputSchema ? $No(s.outputSchema) : void 0,
              _meta: s._meta
            })),
            resources: t.resources?.map(s => ({
              uri: s.uri,
              name: s.name,
              description: s.description,
              mimeType: s.mimeType
            })) ?? [],
            prompts: t.prompts.map(s => ({
              name: s.name,
              description: s.description,
              arguments: z2_(s.parameters)
            })),
            instructions: n
          };
        }
        _normalizeProviderSnapshot(e) {
          return {
            serverIdentifier: e.serverIdentifier,
            serverName: e.serverName,
            plugin: e.plugin,
            marketplace: e.marketplace,
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId,
            status: e.status,
            statusDetail: e.statusDetail,
            statusRetryable: e.statusRetryable,
            tools: e.tools.map(t => ({
              name: t.name,
              description: t.description,
              inputSchema: t.inputSchema,
              outputSchema: t.outputSchema,
              _meta: t._meta
            })).sort((t, n) => t.name.localeCompare(n.name)),
            resources: e.resources.map(t => ({
              uri: t.uri,
              name: t.name,
              description: t.description,
              mimeType: t.mimeType
            })).sort((t, n) => t.uri.localeCompare(n.uri)),
            prompts: e.prompts.map(t => ({
              name: t.name,
              description: t.description,
              arguments: (t.arguments ?? []).map(n => ({
                name: n.name,
                description: n.description,
                required: n.required
              })).sort((n, i) => n.name.localeCompare(i.name))
            })).sort((t, n) => t.name.localeCompare(n.name)),
            instructions: e.instructions
          };
        }
        _providerSnapshotMatches(e, t) {
          return Wd(this._normalizeProviderSnapshot(e), this._normalizeProviderSnapshot(t));
        }
        _maybeRefreshProviderSnapshot(e, t, n) {
          if (!this.isMcpProviderServer(e)) return;
          const i = this._buildProviderSnapshotPush(e, t, n),
            r = this._durableSnapshots.get(e.identifier);
          r && this._providerSnapshotMatches(r, i) || this.receiveMcpSnapshots([i]);
        }
        _resolveSnapshot(e, t, n) {
          const i = n[e.serverIdentifier],
            r = i?.type ?? e.status,
            s = i ? this._mcpStatusDetail(i) ?? e.statusDetail : e.statusDetail,
            o = i?.type === "error" ? i.isRetryable : e.statusRetryable,
            a = this.makeToolDisabledChecker(t),
            c = e.tools.filter(l => !a(l.name, l.annotations));
          return {
            ...e,
            serverName: t.name,
            plugin: t.pluginName,
            marketplace: t.marketplace,
            pluginId: t.pluginId,
            marketplaceId: t.marketplaceId,
            tools: c,
            status: r,
            statusDetail: s,
            statusRetryable: o
          };
        }
        _getToolsFromDurableSnapshotLast(e) {
          const t = this._durableSnapshots.get(e.identifier);
          if (!t) return;
          const n = this.makeToolDisabledChecker(e);
          return h8h(t).filter(i => !n(i.name, i.annotations));
        }
        _getToolsRawFromDurableSnapshot(e) {
          const t = this._durableSnapshots.get(e.identifier);
          if (!t) return;
          const n = this.makeToolDisabledChecker(e);
          return t.tools.filter(i => !n(i.name, i.annotations)).map(i => ({
            name: i.name,
            description: i.description,
            inputSchema: i.inputSchema,
            outputSchema: i.outputSchema,
            annotations: i.annotations
          }));
        }
        _warnToolsInCacheMissingFromDurableSnapshot(e, t) {
          const n = this._durableSnapshots.get(e.identifier);
          if (!n || !t?.length) return;
          const i = this.makeToolDisabledChecker(e),
            r = new Set(n.tools.filter(s => !i(s.name, s.annotations)).map(s => s.name));
          for (const s of t) i(s.name, s.annotations) || r.has(s.name) || hy(this.structuredLogService, "warn", `[MCPService] Tool "${s.name}" is in tools cache but not in durable snapshot for server ${e.identifier}`, void 0, {
            subkey: "snapshot",
            identifier: e.identifier,
            serverName: e.name,
            toolName: s.name
          });
        }
        _serverHasDurableSnapshotTools(e) {
          const t = this._durableSnapshots.get(e);
          return t !== void 0 && t.tools.length > 0;
        }
        _shouldSkipPassiveCreateForDurableSnapshot(e, t) {
          return t?.type === "degraded" || t?.type === "error" && t.isRetryable !== !1 ? !1 : e.type === "streamableHttp" && e.auth !== void 0 && this.shouldUseMcpProcessClient(e.identifier, e) && this._serverHasDurableSnapshotTools(e.identifier);
        }
        _shouldAttemptSnapshotRefreshForMcpStatus(e) {
          return !(!e || e.type === "needsAuth" || e.type === "error" && e.isRetryable === !1);
        }
        _serverInfoFromResolvedServer(e) {
          const t = e.type === "streamableHttp" && e.url ? this.ensureUrlHasProtocol(e.url) : e.url || "";
          return e.type === "stdio" ? {
            type: "stdio",
            command: e.command ?? "",
            args: e.args,
            env: e.env ?? {},
            cwd: e.cwd,
            projectPath: e.projectPath
          } : {
            type: "streamableHttp",
            serverUrl: t,
            headers: e.headers,
            auth: e.auth,
            ...(e.placement !== void 0 ? {
              placement: e.placement
            } : {}),
            projectPath: e.projectPath
          };
        }
        async _reloadClientWithResolvedServer(e, t, n = "user_requested") {
          const i = this.mcpClientProviders.get(e.identifier) ?? (await this.getMcpClient(e.identifier, e.name, e)),
            r = i instanceof b4n ? i.getUnderlyingClient() : i,
            s = this._serverInfoFromResolvedServer(t);
          try {
            return await r.reloadClient(s, n);
          } catch (o) {
            return TS(`[MCPService] Error reloading client (underlying) for ${e.identifier}:`, o), {
              success: !1,
              connected: !1,
              statusType: "error",
              error: o instanceof Error ? o.message : String(o)
            };
          }
        }
        async _ensureConnectedWithResolvedServer(e, t, n) {
          const i = this.mcpClientProviders.get(e.identifier) ?? (await this.getMcpClient(e.identifier, e.name, e)),
            r = i instanceof b4n ? i.getUnderlyingClient() : i,
            s = this._serverInfoFromResolvedServer(t);
          try {
            return gsr(r) ? await r.ensureConnected(s, n) : await r.createClient(s);
          } catch (o) {
            return TS(`[MCPService] Error ensuring client (underlying) for ${e.identifier}:`, o), {
              success: !1,
              connected: !1,
              statusType: "error",
              error: o instanceof Error ? o.message : String(o)
            };
          }
        }
        _nextServerIncarnationId(e) {
          const t = (this.serverIncarnationIds.get(e) ?? 0) + 1;
          return this.serverIncarnationIds.set(e, t), t;
        }
        _clearSnapshotWatchdog(e, t) {
          this.snapshotWatchdogs.deleteAndDispose(e);
        }
        _clearAllSnapshotWatchdogs(e) {
          for (const t of Array.from(this.snapshotWatchdogs.keys())) this._clearSnapshotWatchdog(t, e);
        }
        _clearSnapshotWatchdogOnFreshSnapshot(e) {
          const t = this.snapshotWatchdogs.get(e.serverIdentifier);
          !t || e.snapshotGeneration <= t.baselineSnapshotGeneration || (this.metricsService.distribution({
            stat: "mcp.create_to_first_snapshot_ms",
            value: Date.now() - t.startedAtMs
          }), this._clearSnapshotWatchdog(e.serverIdentifier, "snapshot_received"));
        }
        _armSnapshotWatchdog(e, t) {
          if (this.isMcpProviderServer(e) || this._store.isDisposed) return;
          const n = this._nextServerIncarnationId(e.identifier),
            i = this._durableSnapshots.get(e.identifier)?.snapshotGeneration ?? 0,
            r = Date.now();
          this._clearSnapshotWatchdog(e.identifier, "replaced"), ((o, a) => {
            const c = nl(() => {
              this._runSnapshotWatchdog(e.identifier, n, i, o);
            }, a, this._store);
            this.snapshotWatchdogs.set(e.identifier, new KNo({
              timer: c,
              serverIncarnationId: n,
              baselineSnapshotGeneration: i,
              attempt: o,
              startedAtMs: r,
              reason: t
            }));
          })(0, bz._SNAPSHOT_WATCHDOG_INITIAL_DELAY_MS);
        }
        _shouldSkipPassiveSnapshotRecovery(e, t) {
          return t.reason !== "reload" && t.baselineSnapshotGeneration > 0 && e.type === "streamableHttp" && e.auth !== void 0 && this.shouldUseMcpProcessClient(e.identifier, e);
        }
        async _requestSnapshotRefresh(e) {
          if (this.shouldUseMcpProcessClient(e.identifier, e)) {
            const t = await this.getMcpClient(e.identifier, e.name, e),
              n = t instanceof b4n ? t.getUnderlyingClient() : t;
            if (gsr(n) && n.probeServer) {
              await n.probeServer("snapshot_recovery");
              return;
            }
          }
          if (!this.workbenchCommandRegistry.getCommand(bsr)) {
            hy(this.structuredLogService, "info", `[MCPService] Skipping snapshot refresh for ${e.identifier}: refresh command is not registered`, void 0, {
              subkey: "snapshot_watchdog",
              identifier: e.identifier,
              reconcileReason: "refresh_command_unregistered"
            });
            return;
          }
          await this.commandService.executeCommand(bsr, {
            identifier: e.identifier
          });
        }
        async _runSnapshotWatchdog(e, t, n, i) {
          const r = this.snapshotWatchdogs.get(e);
          if (!r || r.serverIncarnationId !== t || r.attempt !== i) return;
          const s = this._durableSnapshots.get(e);
          if (s && s.snapshotGeneration > n) {
            this._clearSnapshotWatchdog(e, "snapshot_received");
            return;
          }
          const o = this.resolveEffectiveServers().find(c => c.identifier === e);
          if (!o) {
            this._clearSnapshotWatchdog(e, "server_missing");
            return;
          }
          const a = this.statusCache()[e];
          if (!this._shouldAttemptSnapshotRefreshForMcpStatus(a)) {
            this._clearSnapshotWatchdog(e, "server_not_ready");
            return;
          }
          if (this._shouldSkipPassiveSnapshotRecovery(o, r)) {
            hy(this.structuredLogService, "info", `[MCPService] Snapshot watchdog preserving existing durable snapshot for ${e}`, void 0, {
              subkey: "snapshot_watchdog",
              identifier: e,
              serverIncarnationId: t,
              reconcileReason: r.reason,
              baselineSnapshotGeneration: n
            }), this._clearSnapshotWatchdog(e, "snapshot_not_required");
            return;
          }
          if (i === 0) {
            hy(this.structuredLogService, "warn", `[MCPService] Snapshot watchdog retrying refresh for ${e}`, void 0, {
              subkey: "snapshot_watchdog",
              identifier: e,
              serverIncarnationId: t,
              reconcileReason: "missing_durable_snapshot",
              lastDeleteReason: this.lastDeleteReasons.get(e) ?? "none"
            });
            try {
              await this._requestSnapshotRefresh(o);
            } catch (u) {
              const h = u instanceof Error && u.message === `command '${bsr}' not found`;
              hy(this.structuredLogService, h ? "warn" : "error", `[MCPService] Snapshot watchdog failed to request refresh for ${e}`, u instanceof Error ? u : void 0, {
                subkey: "snapshot_watchdog",
                identifier: e,
                serverIncarnationId: t,
                reconcileReason: "missing_durable_snapshot",
                lastDeleteReason: this.lastDeleteReasons.get(e) ?? "none"
              });
            }
            const c = this.snapshotWatchdogs.get(e);
            if (!c || c.serverIncarnationId !== t || c.attempt !== 0) return;
            const l = nl(() => {
              this._runSnapshotWatchdog(e, t, n, 1);
            }, bz._SNAPSHOT_WATCHDOG_RETRY_DELAY_MS, this._store);
            this.snapshotWatchdogs.set(e, new KNo({
              ...c,
              timer: l,
              attempt: 1
            }));
            return;
          }
          this.metricsService.increment({
            stat: "mcp.snapshot.watchdog_timed_out_without_snapshot"
          }), hy(this.structuredLogService, "warn", `[MCPService] Snapshot watchdog timed out without a fresh snapshot for ${e}`, void 0, {
            subkey: "snapshot_watchdog",
            identifier: e,
            serverIncarnationId: t,
            reconcileReason: "missing_durable_snapshot",
            lastDeleteReason: this.lastDeleteReasons.get(e) ?? "none"
          }), this._clearSnapshotWatchdog(e, "attempts_exhausted");
        }
        async _reconcileMissingDurableSnapshots(e) {
          const t = this.getServers().filter(n => {
            if (this.isMcpProviderServer(n) || !this.isServerEnabled(n)) return !1;
            const i = this.statusCache()[n.identifier];
            return this._shouldAttemptSnapshotRefreshForMcpStatus(i) ? !this._durableSnapshots.has(n.identifier) : !1;
          });
          t.length !== 0 && (hy(this.structuredLogService, "info", "[MCPService] Reconciling servers missing durable snapshots", void 0, {
            subkey: "snapshot_reconcile",
            reconcileReason: e,
            serverCount: t.length
          }), await Promise.allSettled(t.map(async n => {
            this.snapshotWatchdogs.has(n.identifier) || this._armSnapshotWatchdog(n, "reconcile_sweep"), hy(this.structuredLogService, "info", `[MCPService] Requesting snapshot refresh for ${n.identifier} from reconcile sweep`, void 0, {
              subkey: "snapshot_reconcile",
              identifier: n.identifier,
              serverName: n.name,
              reconcileReason: e,
              lastDeleteReason: this.lastDeleteReasons.get(n.identifier) ?? "none"
            }), await this._requestSnapshotRefresh(n);
          })));
        }
        _mcpStatusDetail(e) {
          switch (e.type) {
            case "needsAuth":
              return e.authorizationUrl;
            case "error":
              return e.error;
            case "degraded":
              return e.reason;
            case "connected":
            case "disconnected":
            case "initializing":
              return;
            default:
              return e;
          }
        }
        isMcpInfoComplete() {
          return this._hasReceivedAnySnapshots;
        }
        drainWindowedCounters() {
          const e = {
            mcpVersion: "snapshots",
            ...this._windowedCounters
          };
          return this._windowedCounters = bz._freshWindowedCounters(), e;
        }
        ensureUrlHasProtocol(e) {
          let t = e;
          e.match(/^[a-z]{1,8}:\/\//) || (cl(`[MCPService] Adding http:// protocol to URL: ${e}`), t = `http://${e}`);
          try {
            const n = new URL(t);
            if (n.protocol === "http:" && bz.GOOGLE_WORKSPACE_MCP_HOSTS.has(n.hostname.toLowerCase())) return cl(`[MCPService] Upgrading https-only MCP host to https: ${n.hostname}`), n.protocol = "https:", n.toString();
          } catch {}
          return t;
        }
        async resolveDefaultAuth(e, t) {
          let n;
          try {
            n = new URL(e);
          } catch {
            return t;
          }
          if (bz.GOOGLE_WORKSPACE_MCP_HOSTS.has(n.hostname)) {
            if (n.protocol === "https:" && ANo(t?.CLIENT_ID) === void 0) {
              const i = this.aiServerConfigService.cachedServerConfig.googleWorkspaceMcpOauthClient;
              if (i !== void 0 && i.clientId.length > 0) {
                const r = YZg(n.hostname)?.scopes,
                  s = {
                    ...(t ?? {}),
                    CLIENT_ID: i.clientId,
                    ...((t?.scopes === void 0 || t.scopes.length === 0) && r !== void 0 ? {
                      scopes: [...r]
                    } : {})
                  };
                return i.clientSecret.length > 0 ? s.CLIENT_SECRET = i.clientSecret : delete s.CLIENT_SECRET, s;
              }
            }
            return t;
          }
          return w2_(e, t, this.defaultAuthResolver);
        }
        async reloadClient(e, t = "user_requested") {
          cl(`[MCPService] Reloading client for server ${e}`);
          try {
            const n = this.resolveEffectiveServers().find(s => s.identifier === e);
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
            return r ? (this._logAllowlist("warn", `[MCPService] Blocking MCP reload for ${e}: ${r}`, {
              identifier: e,
              serverName: n.name,
              serverUrl: i.url
            }), this.updateServerStatus(e, {
              type: "error",
              error: r
            }), {
              success: !1,
              connected: !1,
              statusType: "error",
              error: r
            }) : await this._reloadClientWithResolvedServer(n, i, t);
          } catch (n) {
            TS(`[MCPService] Error reloading client for server ${e}:`, n);
            return;
          }
        }
        _mergeRefreshServerIds(e, t) {
          if (e === "all") return e;
          if (!t || t.length === 0) return "all";
          const n = new Set(e ?? []);
          for (const i of t) n.add(i);
          return n;
        }
        _refreshScopeSummary(e) {
          if (!e || e.length === 0) return "all";
          const t = Array.from(new Set(e)),
            n = t.slice(0, 5).join(",");
          return t.length > 5 ? `${n},...(${t.length} total)` : n;
        }
        _isServerRefreshable(e) {
          if (e.type === "stdio" && !e.command) return VZ(`[MCPService] Missing command for stdio server ${e.identifier}`), !1;
          const t = this.isServerEnabled(e),
            n = this.isMcpProviderServer(e);
          return !t && !n ? (cl(`[MCPService] Skipping disabled server ${e.identifier} during refreshCaches`), !1) : !(this.isMcpSharedProcessTransportEnabled() && this.shouldUseMcpProcessClient(e.identifier, e));
        }
        _getServersToRefresh(e) {
          const t = this.getServers();
          return (!e || e.length === 0 ? t : t.filter(i => e.includes(i.identifier))).filter(i => this._isServerRefreshable(i));
        }