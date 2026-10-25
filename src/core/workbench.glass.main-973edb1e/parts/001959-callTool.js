async callTool(t, e, n, i, r, s) {
          i?.throwIfAborted(), vu("[MCPService] Calling tool:", t, "with toolCallId:", n);
          const o = Date.now(),
            a = this.getServers(),
            l = await this.getAvailableTools(),
            c = mze(this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode);
          let u = !1,
            d,
            h;
          for (const p in l) {
            if (s && p !== s) continue;
            const f = a.filter(w => this.isServerEnabled(w)).find(w => w.identifier === p);
            if (!f) continue;
            const g = f.name,
              _ = f.identifier,
              b = g === YVt,
              y = _ === bX || g === KVt;
            if (c === "editor") {
              if (y) continue;
            } else if ((c === "none" || c === void 0) && (b || y)) continue;
            if (l[p].find(w => w.name === t)) {
              u = !0, d = f;
              try {
                const w = await this.getMcpClient(f.identifier);
                let T = e;
                if (f.name === YVt || f.identifier === bX) {
                  const A = this.experimentsService.getDynamicConfig("playwright_log_configs", {
                    disableExposureLog: !1
                  });
                  T = {
                    ...e,
                    __playwrightLogConfigs: A
                  }, vu("[MCPService] Added Playwright log configs to tool call:", T.__playwrightLogConfigs);
                }
                const I = await w.callTool(t, T, {
                  useLeaseElicitation: !1,
                  toolCallId: n,
                  abortSignal: i,
                  composerId: r
                });
                if (I) {
                  const A = Date.now() - o,
                    P = this._deriveServerSource(f),
                    M = this._getLogicalToolFailure(I);
                  return M.isLogicalError ? (Ok(this.structuredLogService, "error", `[MCPService] Tool ${t} on server ${p} returned isError`, void 0, {
                    subkey: "tool_call",
                    toolName: t,
                    serverIdentifier: p,
                    toolCallId: n,
                    failureKind: "direct_call_logical_error",
                    ...this._getToolCallFailureContextMetadata({
                      toolName: t,
                      toolCallId: n,
                      failureKind: "direct_call_logical_error",
                      server: f,
                      requestedServerIdentifier: s,
                      logicalErrorMessage: M.logicalErrorMessage
                    })
                  }), this._emitToolCallMetrics({
                    durationMs: A,
                    status: "error",
                    source: P,
                    transport: V4e(f),
                    providerHost: tVe(f)
                  })) : this._emitToolCallMetrics({
                    durationMs: A,
                    status: "success",
                    source: P,
                    transport: V4e(f),
                    providerHost: tVe(f)
                  }), this.clearProgressForTool(n), n && this.clearElicitationRequestsForToolCall(n), I;
                }
              } catch (w) {
                tw(`[MCPService] Error calling tool ${t} on server ${p}:`, w), Ok(this.structuredLogService, "error", `[MCPService] Error calling tool ${t} on server ${p}`, w instanceof Error ? w : void 0, {
                  subkey: "tool_call",
                  toolName: t,
                  serverIdentifier: p,
                  toolCallId: n,
                  failureKind: "direct_call_error",
                  ...this._getToolCallFailureContextMetadata({
                    toolName: t,
                    toolCallId: n,
                    failureKind: "direct_call_error",
                    server: f,
                    requestedServerIdentifier: s
                  })
                }), h = w, this.clearProgressForTool(n), n && this.clearElicitationRequestsForToolCall(n);
              }
            }
          }
          if (u) {
            const p = h instanceof Error && h.message === "Tool call was cancelled" ? "cancelled" : "error";
            throw this._emitToolCallMetrics({
              durationMs: Date.now() - o,
              status: p,
              source: d !== void 0 ? this._deriveServerSource(d) : "unknown",
              transport: d !== void 0 ? V4e(d) : void 0,
              providerHost: d !== void 0 ? tVe(d) : void 0
            }), h instanceof Error ? new Error(`Tool execution failed: ${h.message}`, {
              cause: h
            }) : new Error(`Tool execution failed: ${String(h)}`);
          }
          throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: "unknown"
          }), Ok(this.structuredLogService, "error", `[MCPService] No server found with tool: ${t}`, void 0, {
            subkey: "tool_call",
            toolName: t,
            toolCallId: n,
            failureKind: "tool_lookup_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: t,
              toolCallId: n,
              failureKind: "tool_lookup_failure",
              requestedServerIdentifier: s
            })
          }), new Error(`No server found with tool: ${t}`);
        }
        async callToolForLease(t, e, n, i) {
          const {
            abortSignal: r,
            toolCallId: s
          } = i;
          r?.throwIfAborted(), vu("[MCPService] Calling tool for lease:", e, "on server:", t, "with toolCallId:", s);
          const o = Date.now();
          let l = this.getServers().find(h => h.identifier === t);
          if (!l) {
            const h = this._durableSnapshots.get(t);
            l = h ? this._synthesizeMissingBrowserProviderServer(h) : void 0;
          }
          if (!l) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: "unknown"
          }), Ok(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${e}: server not found ${t}`, void 0, {
            subkey: "tool_call",
            toolName: e,
            serverIdentifier: t,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: e,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              requestedServerIdentifier: t
            })
          }), new Error(`Server not found: ${t}`);
          const c = this.getServerBlockMessage(l);
          if (c !== void 0) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: this._deriveServerSource(l),
            transport: V4e(l),
            providerHost: tVe(l)
          }), Ok(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${e}: server ${t} is blocked`, void 0, {
            subkey: "tool_call",
            toolName: e,
            serverIdentifier: t,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: e,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              server: l,
              requestedServerIdentifier: t
            })
          }), new Error(c);
          if (!this.isServerEnabled(l) && !this.isMcpProviderServer(l)) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: this._deriveServerSource(l),
            transport: V4e(l),
            providerHost: tVe(l)
          }), Ok(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${e}: server ${t} is disabled`, void 0, {
            subkey: "tool_call",
            toolName: e,
            serverIdentifier: t,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: e,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              server: l,
              requestedServerIdentifier: t
            })
          }), new Error(`Server is disabled: ${t}`);
          if (this.isToolDisabled(l, e) !== void 0) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: this._deriveServerSource(l),
            transport: V4e(l),
            providerHost: tVe(l)
          }), Ok(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${e}: tool is disabled`, void 0, {
            subkey: "tool_call",
            toolName: e,
            serverIdentifier: t,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: e,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              server: l,
              requestedServerIdentifier: t
            })
          }), new Error(`Tool is disabled: ${e}`);
          if (this.isMcpProviderServer(l) && this.shouldSkipBrowserServer(l)) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: this._deriveServerSource(l),
            transport: V4e(l),
            providerHost: tVe(l)
          }), Ok(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${e}: server ${t} is skipped by browser state`, void 0, {
            subkey: "tool_call",
            toolName: e,
            serverIdentifier: t,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: e,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              server: l,
              requestedServerIdentifier: t
            })
          }), new Error(`Server is disabled: ${t}`);
          const d = this._deriveServerSource(l);
          try {
            this.isMcpProviderServer(l) && (await this._waitForMcpProviderRegistration(l.identifier, r));
            const h = await this.getMcpClient(l.identifier, l.name, l);
            let p = n;
            if (l.name === YVt || l.identifier === bX) {
              const b = this.experimentsService.getDynamicConfig("playwright_log_configs", {
                disableExposureLog: !1
              });
              p = {
                ...n,
                __playwrightLogConfigs: b
              }, vu("[MCPService] Added Playwright log configs to lease tool call:", p.__playwrightLogConfigs);
            }
            const f = await h.callTool(e, p, i),
              g = Date.now() - o,
              _ = this._getLogicalToolFailure(f);
            return _.isLogicalError ? (Ok(this.structuredLogService, "error", `[MCPService] Lease tool ${e} on server ${t} returned isError`, void 0, {
              subkey: "tool_call",
              toolName: e,
              serverIdentifier: t,
              toolCallId: s,
              failureKind: "lease_call_logical_error",
              ...this._getToolCallFailureContextMetadata({
                toolName: e,
                toolCallId: s,
                failureKind: "lease_call_logical_error",
                server: l,
                requestedServerIdentifier: t,
                logicalErrorMessage: _.logicalErrorMessage
              })
            }), this._emitToolCallMetrics({
              durationMs: g,
              status: "error",
              source: d,
              transport: V4e(l),
              providerHost: tVe(l)
            })) : this._emitToolCallMetrics({
              durationMs: g,
              status: "success",
              source: d,
              transport: V4e(l),
              providerHost: tVe(l)
            }), this.clearProgressForTool(s), s && this.clearElicitationRequestsForToolCall(s), f;
          } catch (h) {
            tw(`[MCPService] Error calling lease tool ${e} on server ${t}:`, h), Ok(this.structuredLogService, "error", `[MCPService] Error calling lease tool ${e} on server ${t}`, h instanceof Error ? h : void 0, {
              subkey: "tool_call",
              toolName: e,
              serverIdentifier: t,
              toolCallId: s,
              failureKind: "lease_call_error",
              ...this._getToolCallFailureContextMetadata({
                toolName: e,
                toolCallId: s,
                failureKind: "lease_call_error",
                server: l,
                requestedServerIdentifier: t
              })
            }), this.clearProgressForTool(s), s && this.clearElicitationRequestsForToolCall(s);
            const p = h instanceof Error && h.message === "Tool call was cancelled" ? "cancelled" : "error";
            throw this._emitToolCallMetrics({
              durationMs: Date.now() - o,
              status: p,
              source: d,
              transport: V4e(l),
              providerHost: tVe(l)
            }), h;
          }
        }
        async getPrompt(t, e) {
          vu("[MCPService] Getting prompt:", t);
          const n = this.getServers();
          for (const i in this.promptsCache()) {
            const r = n.find(a => a.identifier === i);
            if (!(!r || !this.isServerEnabled(r) && !this.isMcpProviderServer(r) || this.isMcpProviderServer(r) && this.shouldSkipBrowserServer(r) || !this.promptsCache()[i].find(a => a.name === t))) try {
              const l = await (await this.getMcpClient(r.identifier)).getPrompt(t, e);
              if (l) return l;
            } catch (a) {
              tw(`[MCPService] Error getting prompt ${t} on server ${i}:`, a);
            }
          }
          throw new Error(`No server found with prompt: ${t}`);
        }
        async getPromptForServer(t, e, n) {
          vu("[MCPService] Getting prompt for server:", t, "prompt:", e);
          const r = this.getServers().find(s => s.identifier === t);
          if (!r) throw new Error(`Server not found: ${t}`);
          if (!this.isServerEnabled(r) && !this.isMcpProviderServer(r)) throw new Error(`Server is disabled: ${t}`);
          if (this.isMcpProviderServer(r) && this.shouldSkipBrowserServer(r)) throw new Error(`Server is disabled: ${t}`);
          if (!this.isMcpProviderServer(r)) try {
            return await (await this.getMcpClient(r.identifier)).getPrompt(e, n);
          } catch (s) {
            throw tw(`[MCPService] Error getting prompt ${e} on server ${t}:`, s), s;
          }
        }
        getToolsRawFromCache(t) {
          const e = this.toolsCache()[t];
          if (e && e.length > 0) return e.map(n => ({
            name: n.name,
            description: n.description,
            inputSchema: n.inputSchema,
            outputSchema: n.outputSchema,
            annotations: n.annotations
          }));
        }
        async getToolsRawForServer(t) {
          const e = this.getServers().find(r => r.identifier === t);
          if (e) {
            const r = this._getToolsRawFromDurableSnapshot(e);
            if (r !== void 0) return r;
          }
          const n = this.getToolsRawFromCache(t);
          return n || (await this.getMcpClient(t)).listToolsRaw();
        }
        async readResource(t, e) {
          vu("[MCPService] Reading resource:", t, "from server:", e);
          const n = this.getServers();
          if (e) {
            let i = n.find(r => r.identifier === e || r.name === e);
            if (!i) {
              const r = wKt(e);
              i = n.find(s => {
                const o = wKt(s.name);
                return s.identifier === r || s.name === r || o === r || s.identifier.includes(r) || s.name.includes(r);
              });
            }
            if (!i) throw new Error(`Server not found: ${e}`);
            if (!this.isServerEnabled(i) && !this.isMcpProviderServer(i)) throw new Error(`Server is disabled: ${e}`);
            if (this.isMcpProviderServer(i) && this.shouldSkipBrowserServer(i)) throw new Error(`Server is disabled: ${e}`);
            try {
              const s = await (await this.getMcpClient(i.identifier)).readResource(t);
              if (s) return s;
            } catch (r) {
              throw tw(`[MCPService] Error reading resource ${t} on server ${i.identifier}:`, r), r;
            }
          }
          for (const i of n) if (!(!this.isServerEnabled(i) && !this.isMcpProviderServer(i)) && !(this.isMcpProviderServer(i) && this.shouldSkipBrowserServer(i))) try {
            const s = await (await this.getMcpClient(i.identifier)).readResource(t);
            if (s) return s;
          } catch (r) {
            tw(`[MCPService] Error reading resource ${t} on server ${i.identifier}:`, r);
          }
          throw new Error(`No server found that can read resource: ${t}`);
        }
        clearProgressForTool(t) {
          t && this.setProgressCache(e => {
            const {
              [t]: n,
              ...i
            } = e;
            return i;
          });
        }
        getElicitationRequestForToolCall(t) {
          const e = this.elicitationRequestsCache();
          return Object.values(e).find(n => n.toolCallId === t);
        }
        resolveElicitationRequest(t, e) {
          const i = this.elicitationRequestsCache()[t];
          i ? (vu(`[MCPService] Resolving elicitation request ${t} with action: ${e.action}`), i.resolve(e), this.setElicitationRequestsCache(r => {
            const {
              [t]: s,
              ...o
            } = r;
            return o;
          }), this.ownedElicitationRequestIds.delete(t)) : Cle(`[MCPService] No elicitation request found for ID: ${t}`);
        }
        clearElicitationRequestsForToolCall(t) {
          this.cancelSharedElicitationRequests(e => e.toolCallId === t);
        }
        registerLeaseElicitationHandler(t, e) {
          vu(`[MCPService] Registering lease elicitation handler for toolCallId: ${t}`), this.leaseElicitationHandlers.set(t, e), this.ownedLeaseElicitationToolCallIds.add(t);
        }
        unregisterLeaseElicitationHandler(t) {
          vu(`[MCPService] Unregistering lease elicitation handler for toolCallId: ${t}`), this.leaseElicitationHandlers.delete(t), this.ownedLeaseElicitationToolCallIds.delete(t);
        }
        async handleElicitationRequest(t, e, n, i) {
          const r = `${t}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          return new Promise(s => {
            const o = {
              id: r,
              message: i.message,
              requestedSchema: i.requestedSchema,
              serverIdentifier: t,
              toolCallId: n,
              resolve: a => {
                s(a);
              }
            };
            this.storeOwnedElicitationRequest(r, o);
          });
        }
        async deleteClient(t, e) {
          this.createClientPromises.delete(t.identifier), this.lastDeleteReasons.set(t.identifier, e ?? "unknown"), this._nextServerIncarnationId(t.identifier), this._clearSnapshotWatchdog(t.identifier, "delete_client"), this._cursorMcpDegradedServers.delete(t.identifier);
          try {
            await (await this.getMcpClient(t.identifier, t.name, t)).deleteClient(e);
          } catch (n) {
            tw("[MCPService] Error deleting client:", n), Ok(this.structuredLogService, "error", "[MCPService] Error deleting client", n instanceof Error ? n : void 0, {
              subkey: "delete_client",
              identifier: t.identifier
            });
          } finally {
            this._durableSnapshots.delete(t.identifier), this.clearServerStatus(t.identifier), this.clearElicitationRequestsForServer(t.identifier), this.successfullyInitializedServers.delete(t.identifier), this.mcpWorkbenchServerLoggers.deleteAndDispose(t.identifier), this.loggerService.deregisterLogger(this.mcpWorkbenchServerLoggerId(t.identifier));
          }
        }
        clearElicitationRequestsForServer(t) {
          this.cancelOwnedElicitationRequests(e => e.serverIdentifier === t);
        }
        storeOwnedElicitationRequest(t, e) {
          this.ownedElicitationRequestIds.add(t), this.setElicitationRequestsCache(n => ({
            ...n,
            [t]: e
          }));
        }
        cancelOwnedElicitationRequests(t) {
          const e = this.ownedElicitationRequestIds;
          e === void 0 || e.size === 0 || this.setElicitationRequestsCache(n => {
            const i = {
              ...n
            };
            for (const r of [...e]) {
              const s = n[r];
              if (s === void 0) {
                e.delete(r);
                continue;
              }
              t(s) && (s.resolve({
                action: "cancel"
              }), delete i[r], e.delete(r));
            }
            return i;
          });
        }
        cancelSharedElicitationRequests(t) {
          this.setElicitationRequestsCache(e => {
            const n = {
              ...e
            };
            let i = !1;
            for (const [r, s] of Object.entries(e)) t(s) && (s.resolve({
              action: "cancel"
            }), delete n[r], this.ownedElicitationRequestIds?.delete(r), i = !0);
            return i ? n : e;
          });
        }
        clearOwnedElicitationState() {
          this.cancelOwnedElicitationRequests(() => !0);
          for (const t of [...this.ownedLeaseElicitationToolCallIds]) this.leaseElicitationHandlers.delete(t), this.ownedLeaseElicitationToolCallIds.delete(t);
        }
        async createClient(t) {
          this.metricsService.increment({
            stat: "mcp.create_client"
          });
          const e = t.identifier,
            n = this.createClientPromises.get(e);
          if (n) return n;
          this._armSnapshotWatchdog(t, "create");
          const i = this.createClientInternal(t).finally(() => {
            this.createClientPromises.delete(e);
          });
          return this.createClientPromises.set(e, i), i;
        }
        async createClientIfNotExists(t) {
          const e = this.statusCache()[t.identifier];
          return e?.type === "connected" ? (this.logMcpServerFile(t.identifier, "debug", `[MCPService] Skipping createClient for already-connected server: ${t.identifier}`), !0) : e?.type === "needsAuth" ? (this.logMcpServerFile(t.identifier, "debug", `[MCPService] Skipping createClient for needsAuth server: ${t.identifier}`), !1) : e?.type === "error" && e.isRetryable === !1 ? (this.logMcpServerFile(t.identifier, "debug", `[MCPService] Skipping automatic createClient for non-retryable error server: ${t.identifier}`), !1) : this._shouldSkipPassiveCreateForDurableSnapshot(t, e) ? (this.logMcpServerFile(t.identifier, "debug", `[MCPService] Skipping passive createClient for snapshot-backed OAuth HTTP server: ${t.identifier}`), Ok(this.structuredLogService, "info", "[MCPService] Skipping passive createClient for snapshot-backed OAuth HTTP server", void 0, {
            subkey: "create_client",
            identifier: t.identifier,
            serverName: t.name,
            reason: "snapshot_backed_passive_create"
          }), !0) : this.createClient(t);
        }
        async createClientInternal(t) {
          if (this.refuseUserDisabledServer(t, "create")) return !1;
          const e = this.getServerBlockMessage(t);
          if (e) return this.updateServerStatus(t.identifier, {
            type: "error",
            error: e
          }), !1;
          if (this.isMcpProviderServer(t)) return this.updateServerStatus(t.identifier, {
            type: "connected"
          }), !0;
          try {
            const n = await this.resolveServerVariables(t),
              i = this.getResolvedServerBlockMessage(n);
            if (i) return this._logAllowlist("warn", `[MCPService] Blocking remote MCP server before connect: ${t.identifier} (${i})`, {
              identifier: t.identifier,
              serverName: t.name,
              serverUrl: n.url
            }), this.updateServerStatus(t.identifier, {
              type: "error",
              error: i
            }), !1;
            this._logAllowlist("info", `[MCPService] createClient: identifier="${n.identifier}", serverName="${t.name}"`, {
              identifier: n.identifier,
              serverName: t.name
            }), this.logMcpServerFile(n.identifier, "info", `[MCPService] createClient: identifier="${n.identifier}", serverName="${t.name}"`);
            const r = await this.getMcpClient(n.identifier, t.name, t),
              s = this._serverInfoFromResolvedServer(n),
              a = await r.createClient(s);
            return a === void 0 ? (this.logMcpServerFile(n.identifier, "warn", `[MCPService] createClient returned undefined for server: ${n.identifier}`), !1) : a.statusType === "initializing" ? (this.logMcpServerFile(n.identifier, "info", `[MCPService] createClient completed for server: ${n.identifier}, statusType=initializing, success=${a.success}`), a.success) : typeof a.connected == "boolean" ? (this.logMcpServerFile(n.identifier, a.error ? "error" : "info", `[MCPService] createClient completed for server: ${n.identifier}, connected=${a.connected}, statusType=${a.statusType}${a.error ? `, error=${a.error}` : ""}`), a.connected) : typeof a.statusType == "string" ? (this.logMcpServerFile(n.identifier, "info", `[MCPService] createClient completed for server: ${n.identifier}, statusType=${a.statusType}`), a.statusType === "connected") : (this.logMcpServerFile(n.identifier, "info", `[MCPService] createClient completed for server: ${n.identifier}, success=${a.success}`), a.success);
          } catch (n) {
            throw tw("[MCPService] Error creating client:", n), this.logMcpServerFile(t.identifier, "error", "[MCPService] Error creating client:", n), Ok(this.structuredLogService, "error", "[MCPService] Error creating client", n instanceof Error ? n : void 0, {
              subkey: "create_client",
              identifier: t.identifier,
              serverName: t.name
            }), n;
          }
          return !1;
        }
        getMcpAdminBlockMessage(t) {
          const n = this.adminSettingsService.getCached().allowedMcpConfiguration;
          if (n?.disableAll === !0) return V2n;
          const i = t.identifier === jpe || t.identifier === bX,
            r = this.reactiveStorageService.applicationUserPersistentStorage.isEnterprise;
          if (i) return r !== !1 ? this.adminSettingsService.getBrowserFeaturesForCurrentIdentity() === !0 ? void 0 : V2n : void 0;
          if (!n) return;
          const o = this.experimentsService.checkFeatureGate(kYt, {
            disableExposureLog: !0
          }) ? n : {
            ...n,
            allowUserOverrideMcpServers: !1,
            deniedMcpServers: []
          };
          return gl0(t, o, {
            useCorePolicy: !0
          }) ? V2n : void 0;
        }
        getTeamNetworkAllowlistBlockMessage(t, e) {
          const n = t.identifier === jpe || t.identifier === bX;
          if (t.type !== "streamableHttp" || !t.url || this.isMcpProviderServer(t) || n) return;
          const i = this.adminSettingsService.getCached().allowedMcpConfiguration,
            r = this.experimentsService.checkFeatureGate(kYt, {
              disableExposureLog: !0
            }),
            s = this.experimentsService.checkFeatureGate(a1l, {
              disableExposureLog: !1
            });
          if (!r && !s || i?.requireMcpServersInTeamNetworkAllowlist !== !0 || e?.skipUnresolvedUrls && t.url.includes("${")) return;
          const o = (this.adminSettingsService.getCached().networkAllowlist ?? []).map(a => a.trim()).filter(a => a.length > 0);
          return r ? fel(t.url, o) ? void 0 : K2n : o.length === 0 || fel(t.url, o) ? void 0 : K2n;
        }
        getMcpNetworkControlsBlockMessage(t, e) {
          const n = t.identifier === jpe || t.identifier === bX;
          if (t.type !== "streamableHttp" || !t.url || this.isMcpProviderServer(t) || n) return;
          const i = this.adminSettingsService.getCached(),
            r = i.allowedMcpConfiguration;
          if (!this.experimentsService.checkFeatureGate(kYt, {
            disableExposureLog: !0
          }) || e?.skipUnresolvedUrls && t.url.includes("${")) return;
          const o = vl0(t, r?.allowedMcpServers ?? []),
            a = {
              enabled: o !== void 0,
              mcpNetworkAllowlist: _l0(o, t),
              localAgentNetworkAllowlist: i.networkAllowlist,
              blockMessage: K2n
            };
          return iQk(t.url, a);
        }
        getEffectiveEnabledTools(t) {
          const e = this.adminSettingsService.getCached().allowedMcpConfiguration,
            n = m2i(t, e?.allowedMcpServers ?? []);
          if (!(n === void 0 || qyl(n).mode !== "custom")) return (n.toolAllowlist ?? []).map(r => r.trim()).filter(r => r.length > 0);
        }
        getAdminToolPolicy(t) {
          const e = m2i(t, this.adminSettingsService.getCached().allowedMcpConfiguration?.allowedMcpServers ?? []);
          if (e !== void 0) return qyl(e);
        }
        getUserToolGroupPolicy(t) {
          const e = this.reactiveStorageService.applicationUserPersistentStorage;
          return vps(t.identifier, e.mcpToolGroupPolicy, e.mcpDisabledTools ?? []);
        }
        getServerBlockMessage(t) {
          return this.getMcpAdminBlockMessage(t) ?? this.getMcpNetworkControlsBlockMessage(t, {
            skipUnresolvedUrls: !0
          }) ?? this.getTeamNetworkAllowlistBlockMessage(t, {
            skipUnresolvedUrls: !0
          }) ?? this.getHostedMcpWithholdMessage(t, {
            skipUnresolvedUrls: !0
          });
        }
        getResolvedServerBlockMessage(t) {
          return this.getMcpAdminBlockMessage(t) ?? this.getMcpNetworkControlsBlockMessage(t) ?? this.getTeamNetworkAllowlistBlockMessage(t) ?? this.getHostedMcpWithholdMessage(t);
        }
        isServerBlocked(t) {
          return this.getServerBlockMessage(t) !== void 0;
        }
        isServerBlockRetryable(t) {
          return this.getServerBlockMessage(t) === RAi;
        }
        getAdminMcpRuntimePolicyFingerprint() {
          const t = this.adminSettingsService.getCached(),
            e = t.allowedMcpConfiguration,
            n = this.experimentsService.checkFeatureGate(kYt, {
              disableExposureLog: !0
            });
          return JSON.stringify({
            mcpSettingsOverhaulEnabled: n,
            allowedMcpConfiguration: e === void 0 ? void 0 : n ? {
              disableAll: e.disableAll,
              allowUserOverrideMcpServers: e.allowUserOverrideMcpServers,
              requireMcpServersInTeamNetworkAllowlist: e.requireMcpServersInTeamNetworkAllowlist,
              allowedMcpServers: (e.allowedMcpServers ?? []).map(i => ({
                command: i.command,
                serverUrl: i.serverUrl,
                networkMode: i.networkMode,
                networkAllowlist: i.networkAllowlist,
                toolAllowlist: i.toolAllowlist,
                toolAllowlistMode: i.toolAllowlistMode
              })),
              deniedMcpServers: (e.deniedMcpServers ?? []).map(i => ({
                command: i.command,
                serverUrl: i.serverUrl
              }))
            } : {
              disableAll: e.disableAll,
              requireMcpServersInTeamNetworkAllowlist: e.requireMcpServersInTeamNetworkAllowlist
            },
            networkAllowlist: t.networkAllowlist,
            browserFeatures: this.adminSettingsService.getBrowserFeaturesForCurrentIdentity()
          });
        }
        getAdminMcpRuntimePolicyLogMetadata() {
          const t = this.adminSettingsService.getCached(),
            e = t.allowedMcpConfiguration,
            n = e?.allowedMcpServers ?? [],
            i = e?.deniedMcpServers ?? [];
          return {
            mcpSettingsOverhaulEnabled: this.experimentsService.checkFeatureGate(kYt, {
              disableExposureLog: !0
            }),
            allowedMcpServerCount: n.length,
            deniedMcpServerCount: i.length,
            networkAllowlistCount: t.networkAllowlist?.length ?? 0,
            perServerNetworkAllowlistCounts: n.map(r => ({
              command: r.command,
              serverUrl: r.serverUrl,
              networkAllowlistCount: r.networkAllowlist?.length ?? 0,
              toolAllowlistCount: r.toolAllowlist?.length ?? 0
            }))
          };
        }
        async handleAdminMcpRuntimePolicyChange() {
          const t = this.adminMcpRuntimePolicyFingerprint;
          this._logAllowlist("info", "[MCPService] Admin MCP settings changed; evaluating MCP runtime policy", {
            ...this.getAdminMcpRuntimePolicyLogMetadata(),
            previousPolicyFingerprint: t === void 0 ? void 0 : sR(t).toString(16)
          }), await this.reEvaluateBlockedServers();
          const e = this.getAdminMcpRuntimePolicyFingerprint();
          if (e === t) {
            this._logAllowlist("info", "[MCPService] Admin MCP runtime policy unchanged; skipping MCP respawn pass", {
              ...this.getAdminMcpRuntimePolicyLogMetadata(),
              policyFingerprint: sR(e).toString(16)
            });
            return;
          }
          this.adminMcpRuntimePolicyFingerprint = e, this._logAllowlist("info", "[MCPService] Admin MCP runtime policy changed; checking connected MCP servers for respawn", {
            ...this.getAdminMcpRuntimePolicyLogMetadata(),
            previousPolicyFingerprint: t === void 0 ? void 0 : sR(t).toString(16),
            nextPolicyFingerprint: sR(e).toString(16)
          });
          const n = this.allServers(),
            i = this.statusCache();
          for (const r of n) try {
            const s = i[r.identifier];
            if (s?.type !== "connected" && s?.type !== "degraded" || this.isMcpProviderServer(r)) continue;
            const o = await this.resolveServerVariables(r);
            if (this.getResolvedServerBlockMessage(o) !== void 0) continue;
            this._logAllowlist("info", `[MCPService] Admin MCP runtime policy changed; restarting MCP server ${r.identifier}`, {
              identifier: r.identifier,
              serverName: r.name,
              serverType: o.type,
              serverUrl: o.url,
              statusType: s.type
            }), await this.deleteClient(r, "admin_mcp_runtime_policy_changed"), this.isServerEnabled(r) && (await this.createClientIfNotExists(r));
          } catch (s) {
            this._logAllowlist("error", `[MCPService] Error restarting MCP server ${r.identifier} after admin policy change`, {
              identifier: r.identifier,
              serverName: r.name,
              error: s instanceof Error ? s.message : String(s)
            });
          }
        }
        reEvaluateBlockedServers() {
          const t = (this.reEvaluateBlockedServersTail ?? Promise.resolve()).then(() => this.doReEvaluateBlockedServers(), () => this.doReEvaluateBlockedServers());
          return this.reEvaluateBlockedServersTail = t.then(() => {}, () => {}), t;
        }