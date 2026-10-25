async callTool(e, t, n, i, r, s) {
          i?.throwIfAborted(), cl("[MCPService] Calling tool:", e, "with toolCallId:", n);
          const o = Date.now(),
            a = this.getServers(),
            c = await this.getAvailableTools(),
            l = _Ne(this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode);
          let u = !1,
            h,
            p;
          for (const g in c) {
            if (s && g !== s) continue;
            const f = a.filter(A => this.isServerEnabled(A)).find(A => A.identifier === g);
            if (!f) continue;
            const v = f.name,
              b = f.identifier,
              y = v === p1t,
              w = b === uH || v === h1t;
            if (l === "editor") {
              if (w) continue;
            } else if ((l === "none" || l === void 0) && (y || w)) continue;
            if (c[g].find(A => A.name === e)) {
              u = !0, h = f;
              try {
                const A = await this.getMcpClient(f.identifier);
                let M = t;
                if (f.name === p1t || f.identifier === uH) {
                  const L = this.experimentsService.getDynamicConfig("playwright_log_configs", {
                    disableExposureLog: !1
                  });
                  M = {
                    ...t,
                    __playwrightLogConfigs: L
                  }, cl("[MCPService] Added Playwright log configs to tool call:", M.__playwrightLogConfigs);
                }
                const D = await A.callTool(e, M, {
                  useLeaseElicitation: !1,
                  toolCallId: n,
                  abortSignal: i,
                  composerId: r
                });
                if (D) {
                  const L = Date.now() - o,
                    O = this._deriveServerSource(f),
                    F = this._getLogicalToolFailure(D);
                  return F.isLogicalError ? (hy(this.structuredLogService, "error", `[MCPService] Tool ${e} on server ${g} returned isError`, void 0, {
                    subkey: "tool_call",
                    toolName: e,
                    serverIdentifier: g,
                    toolCallId: n,
                    failureKind: "direct_call_logical_error",
                    ...this._getToolCallFailureContextMetadata({
                      toolName: e,
                      toolCallId: n,
                      failureKind: "direct_call_logical_error",
                      server: f,
                      requestedServerIdentifier: s,
                      logicalErrorMessage: F.logicalErrorMessage
                    })
                  }), this._emitToolCallMetrics({
                    durationMs: L,
                    status: "error",
                    source: O,
                    transport: CEe(f),
                    providerHost: QNe(f)
                  })) : this._emitToolCallMetrics({
                    durationMs: L,
                    status: "success",
                    source: O,
                    transport: CEe(f),
                    providerHost: QNe(f)
                  }), this.clearProgressForTool(n), n && this.clearElicitationRequestsForToolCall(n), D;
                }
              } catch (A) {
                TS(`[MCPService] Error calling tool ${e} on server ${g}:`, A), hy(this.structuredLogService, "error", `[MCPService] Error calling tool ${e} on server ${g}`, A instanceof Error ? A : void 0, {
                  subkey: "tool_call",
                  toolName: e,
                  serverIdentifier: g,
                  toolCallId: n,
                  failureKind: "direct_call_error",
                  ...this._getToolCallFailureContextMetadata({
                    toolName: e,
                    toolCallId: n,
                    failureKind: "direct_call_error",
                    server: f,
                    requestedServerIdentifier: s
                  })
                }), p = A, this.clearProgressForTool(n), n && this.clearElicitationRequestsForToolCall(n);
              }
            }
          }
          if (u) {
            const g = p instanceof Error && p.message === "Tool call was cancelled" ? "cancelled" : "error";
            throw this._emitToolCallMetrics({
              durationMs: Date.now() - o,
              status: g,
              source: h !== void 0 ? this._deriveServerSource(h) : "unknown",
              transport: h !== void 0 ? CEe(h) : void 0,
              providerHost: h !== void 0 ? QNe(h) : void 0
            }), p instanceof Error ? new Error(`Tool execution failed: ${p.message}`, {
              cause: p
            }) : new Error(`Tool execution failed: ${String(p)}`);
          }
          throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: "unknown"
          }), hy(this.structuredLogService, "error", `[MCPService] No server found with tool: ${e}`, void 0, {
            subkey: "tool_call",
            toolName: e,
            toolCallId: n,
            failureKind: "tool_lookup_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: e,
              toolCallId: n,
              failureKind: "tool_lookup_failure",
              requestedServerIdentifier: s
            })
          }), new Error(`No server found with tool: ${e}`);
        }
        async callToolForLease(e, t, n, i) {
          const {
            abortSignal: r,
            toolCallId: s
          } = i;
          r?.throwIfAborted(), cl("[MCPService] Calling tool for lease:", t, "on server:", e, "with toolCallId:", s);
          const o = Date.now();
          let c = this.getServers().find(p => p.identifier === e);
          if (!c) {
            const p = this._durableSnapshots.get(e);
            c = p ? this._synthesizeMissingBrowserProviderServer(p) : void 0;
          }
          if (!c) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: "unknown"
          }), hy(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${t}: server not found ${e}`, void 0, {
            subkey: "tool_call",
            toolName: t,
            serverIdentifier: e,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: t,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              requestedServerIdentifier: e
            })
          }), new Error(`Server not found: ${e}`);
          const l = this.getServerBlockMessage(c);
          if (l !== void 0) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: this._deriveServerSource(c),
            transport: CEe(c),
            providerHost: QNe(c)
          }), hy(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${t}: server ${e} is blocked`, void 0, {
            subkey: "tool_call",
            toolName: t,
            serverIdentifier: e,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: t,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              server: c,
              requestedServerIdentifier: e
            })
          }), new Error(l);
          if (!this.isServerEnabled(c) && !this.isMcpProviderServer(c)) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: this._deriveServerSource(c),
            transport: CEe(c),
            providerHost: QNe(c)
          }), hy(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${t}: server ${e} is disabled`, void 0, {
            subkey: "tool_call",
            toolName: t,
            serverIdentifier: e,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: t,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              server: c,
              requestedServerIdentifier: e
            })
          }), new Error(`Server is disabled: ${e}`);
          if (this.isToolDisabled(c, t) !== void 0) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: this._deriveServerSource(c),
            transport: CEe(c),
            providerHost: QNe(c)
          }), hy(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${t}: tool is disabled`, void 0, {
            subkey: "tool_call",
            toolName: t,
            serverIdentifier: e,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: t,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              server: c,
              requestedServerIdentifier: e
            })
          }), new Error(`Tool is disabled: ${t}`);
          if (this.isMcpProviderServer(c) && this.shouldSkipBrowserServer(c)) throw this._emitToolCallMetrics({
            durationMs: Date.now() - o,
            status: "error",
            source: this._deriveServerSource(c),
            transport: CEe(c),
            providerHost: QNe(c)
          }), hy(this.structuredLogService, "error", `[MCPService] Cannot call lease tool ${t}: server ${e} is skipped by browser state`, void 0, {
            subkey: "tool_call",
            toolName: t,
            serverIdentifier: e,
            toolCallId: s,
            failureKind: "lease_precondition_failure",
            ...this._getToolCallFailureContextMetadata({
              toolName: t,
              toolCallId: s,
              failureKind: "lease_precondition_failure",
              server: c,
              requestedServerIdentifier: e
            })
          }), new Error(`Server is disabled: ${e}`);
          const h = this._deriveServerSource(c);
          try {
            this.isMcpProviderServer(c) && (await this._waitForMcpProviderRegistration(c.identifier, r));
            const p = await this.getMcpClient(c.identifier, c.name, c);
            let g = n;
            if (c.name === p1t || c.identifier === uH) {
              const y = this.experimentsService.getDynamicConfig("playwright_log_configs", {
                disableExposureLog: !1
              });
              g = {
                ...n,
                __playwrightLogConfigs: y
              }, cl("[MCPService] Added Playwright log configs to lease tool call:", g.__playwrightLogConfigs);
            }
            const f = await p.callTool(t, g, i),
              v = Date.now() - o,
              b = this._getLogicalToolFailure(f);
            return b.isLogicalError ? (hy(this.structuredLogService, "error", `[MCPService] Lease tool ${t} on server ${e} returned isError`, void 0, {
              subkey: "tool_call",
              toolName: t,
              serverIdentifier: e,
              toolCallId: s,
              failureKind: "lease_call_logical_error",
              ...this._getToolCallFailureContextMetadata({
                toolName: t,
                toolCallId: s,
                failureKind: "lease_call_logical_error",
                server: c,
                requestedServerIdentifier: e,
                logicalErrorMessage: b.logicalErrorMessage
              })
            }), this._emitToolCallMetrics({
              durationMs: v,
              status: "error",
              source: h,
              transport: CEe(c),
              providerHost: QNe(c)
            })) : this._emitToolCallMetrics({
              durationMs: v,
              status: "success",
              source: h,
              transport: CEe(c),
              providerHost: QNe(c)
            }), this.clearProgressForTool(s), s && this.clearElicitationRequestsForToolCall(s), f;
          } catch (p) {
            TS(`[MCPService] Error calling lease tool ${t} on server ${e}:`, p), hy(this.structuredLogService, "error", `[MCPService] Error calling lease tool ${t} on server ${e}`, p instanceof Error ? p : void 0, {
              subkey: "tool_call",
              toolName: t,
              serverIdentifier: e,
              toolCallId: s,
              failureKind: "lease_call_error",
              ...this._getToolCallFailureContextMetadata({
                toolName: t,
                toolCallId: s,
                failureKind: "lease_call_error",
                server: c,
                requestedServerIdentifier: e
              })
            }), this.clearProgressForTool(s), s && this.clearElicitationRequestsForToolCall(s);
            const g = p instanceof Error && p.message === "Tool call was cancelled" ? "cancelled" : "error";
            throw this._emitToolCallMetrics({
              durationMs: Date.now() - o,
              status: g,
              source: h,
              transport: CEe(c),
              providerHost: QNe(c)
            }), p;
          }
        }
        async getPrompt(e, t) {
          cl("[MCPService] Getting prompt:", e);
          const n = this.getServers();
          for (const i in this.promptsCache()) {
            const r = n.find(a => a.identifier === i);
            if (!(!r || !this.isServerEnabled(r) && !this.isMcpProviderServer(r) || this.isMcpProviderServer(r) && this.shouldSkipBrowserServer(r) || !this.promptsCache()[i].find(a => a.name === e))) try {
              const c = await (await this.getMcpClient(r.identifier)).getPrompt(e, t);
              if (c) return c;
            } catch (a) {
              TS(`[MCPService] Error getting prompt ${e} on server ${i}:`, a);
            }
          }
          throw new Error(`No server found with prompt: ${e}`);
        }
        async getPromptForServer(e, t, n) {
          cl("[MCPService] Getting prompt for server:", e, "prompt:", t);
          const r = this.getServers().find(s => s.identifier === e);
          if (!r) throw new Error(`Server not found: ${e}`);
          if (!this.isServerEnabled(r) && !this.isMcpProviderServer(r)) throw new Error(`Server is disabled: ${e}`);
          if (this.isMcpProviderServer(r) && this.shouldSkipBrowserServer(r)) throw new Error(`Server is disabled: ${e}`);
          if (!this.isMcpProviderServer(r)) try {
            return await (await this.getMcpClient(r.identifier)).getPrompt(t, n);
          } catch (s) {
            throw TS(`[MCPService] Error getting prompt ${t} on server ${e}:`, s), s;
          }
        }
        getToolsRawFromCache(e) {
          const t = this.toolsCache()[e];
          if (t && t.length > 0) return t.map(n => ({
            name: n.name,
            description: n.description,
            inputSchema: n.inputSchema,
            outputSchema: n.outputSchema,
            annotations: n.annotations
          }));
        }
        async getToolsRawForServer(e) {
          const t = this.getServers().find(r => r.identifier === e);
          if (t) {
            const r = this._getToolsRawFromDurableSnapshot(t);
            if (r !== void 0) return r;
          }
          const n = this.getToolsRawFromCache(e);
          return n || (await this.getMcpClient(e)).listToolsRaw();
        }
        async readResource(e, t) {
          cl("[MCPService] Reading resource:", e, "from server:", t);
          const n = this.getServers();
          if (t) {
            let i = n.find(r => r.identifier === t || r.name === t);
            if (!i) {
              const r = O1t(t);
              i = n.find(s => {
                const o = O1t(s.name);
                return s.identifier === r || s.name === r || o === r || s.identifier.includes(r) || s.name.includes(r);
              });
            }
            if (!i) throw new Error(`Server not found: ${t}`);
            if (!this.isServerEnabled(i) && !this.isMcpProviderServer(i)) throw new Error(`Server is disabled: ${t}`);
            if (this.isMcpProviderServer(i) && this.shouldSkipBrowserServer(i)) throw new Error(`Server is disabled: ${t}`);
            try {
              const s = await (await this.getMcpClient(i.identifier)).readResource(e);
              if (s) return s;
            } catch (r) {
              throw TS(`[MCPService] Error reading resource ${e} on server ${i.identifier}:`, r), r;
            }
          }
          for (const i of n) if (!(!this.isServerEnabled(i) && !this.isMcpProviderServer(i)) && !(this.isMcpProviderServer(i) && this.shouldSkipBrowserServer(i))) try {
            const s = await (await this.getMcpClient(i.identifier)).readResource(e);
            if (s) return s;
          } catch (r) {
            TS(`[MCPService] Error reading resource ${e} on server ${i.identifier}:`, r);
          }
          throw new Error(`No server found that can read resource: ${e}`);
        }
        clearProgressForTool(e) {
          e && this.setProgressCache(t => {
            const {
              [e]: n,
              ...i
            } = t;
            return i;
          });
        }
        getElicitationRequestForToolCall(e) {
          const t = this.elicitationRequestsCache();
          return Object.values(t).find(n => n.toolCallId === e);
        }
        resolveElicitationRequest(e, t) {
          const i = this.elicitationRequestsCache()[e];
          i ? (cl(`[MCPService] Resolving elicitation request ${e} with action: ${t.action}`), i.resolve(t), this.setElicitationRequestsCache(r => {
            const {
              [e]: s,
              ...o
            } = r;
            return o;
          }), this.ownedElicitationRequestIds.delete(e)) : VZ(`[MCPService] No elicitation request found for ID: ${e}`);
        }
        clearElicitationRequestsForToolCall(e) {
          this.cancelSharedElicitationRequests(t => t.toolCallId === e);
        }
        registerLeaseElicitationHandler(e, t) {
          cl(`[MCPService] Registering lease elicitation handler for toolCallId: ${e}`), this.leaseElicitationHandlers.set(e, t), this.ownedLeaseElicitationToolCallIds.add(e);
        }
        unregisterLeaseElicitationHandler(e) {
          cl(`[MCPService] Unregistering lease elicitation handler for toolCallId: ${e}`), this.leaseElicitationHandlers.delete(e), this.ownedLeaseElicitationToolCallIds.delete(e);
        }
        async handleElicitationRequest(e, t, n, i) {
          const r = `${e}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          return new Promise(s => {
            const o = {
              id: r,
              message: i.message,
              requestedSchema: i.requestedSchema,
              serverIdentifier: e,
              toolCallId: n,
              resolve: a => {
                s(a);
              }
            };
            this.storeOwnedElicitationRequest(r, o);
          });
        }
        async deleteClient(e, t) {
          this.createClientPromises.delete(e.identifier), this.lastDeleteReasons.set(e.identifier, t ?? "unknown"), this._nextServerIncarnationId(e.identifier), this._clearSnapshotWatchdog(e.identifier, "delete_client"), this._cursorMcpDegradedServers.delete(e.identifier);
          try {
            await (await this.getMcpClient(e.identifier, e.name, e)).deleteClient(t);
          } catch (n) {
            TS("[MCPService] Error deleting client:", n), hy(this.structuredLogService, "error", "[MCPService] Error deleting client", n instanceof Error ? n : void 0, {
              subkey: "delete_client",
              identifier: e.identifier
            });
          } finally {
            this._durableSnapshots.delete(e.identifier), this.clearServerStatus(e.identifier), this.clearElicitationRequestsForServer(e.identifier), this.successfullyInitializedServers.delete(e.identifier), this.mcpWorkbenchServerLoggers.deleteAndDispose(e.identifier), this.loggerService.deregisterLogger(this.mcpWorkbenchServerLoggerId(e.identifier));
          }
        }
        clearElicitationRequestsForServer(e) {
          this.cancelOwnedElicitationRequests(t => t.serverIdentifier === e);
        }
        storeOwnedElicitationRequest(e, t) {
          this.ownedElicitationRequestIds.add(e), this.setElicitationRequestsCache(n => ({
            ...n,
            [e]: t
          }));
        }
        cancelOwnedElicitationRequests(e) {
          const t = this.ownedElicitationRequestIds;
          t === void 0 || t.size === 0 || this.setElicitationRequestsCache(n => {
            const i = {
              ...n
            };
            for (const r of [...t]) {
              const s = n[r];
              if (s === void 0) {
                t.delete(r);
                continue;
              }
              e(s) && (s.resolve({
                action: "cancel"
              }), delete i[r], t.delete(r));
            }
            return i;
          });
        }
        cancelSharedElicitationRequests(e) {
          this.setElicitationRequestsCache(t => {
            const n = {
              ...t
            };
            let i = !1;
            for (const [r, s] of Object.entries(t)) e(s) && (s.resolve({
              action: "cancel"
            }), delete n[r], this.ownedElicitationRequestIds?.delete(r), i = !0);
            return i ? n : t;
          });
        }
        clearOwnedElicitationState() {
          this.cancelOwnedElicitationRequests(() => !0);
          for (const e of [...this.ownedLeaseElicitationToolCallIds]) this.leaseElicitationHandlers.delete(e), this.ownedLeaseElicitationToolCallIds.delete(e);
        }
        async createClient(e) {
          this.metricsService.increment({
            stat: "mcp.create_client"
          });
          const t = e.identifier,
            n = this.createClientPromises.get(t);
          if (n) return n;
          this._armSnapshotWatchdog(e, "create");
          const i = this.createClientInternal(e).finally(() => {
            this.createClientPromises.delete(t);
          });
          return this.createClientPromises.set(t, i), i;
        }
        async createClientIfNotExists(e) {
          const t = this.statusCache()[e.identifier];
          return t?.type === "connected" ? (this.logMcpServerFile(e.identifier, "debug", `[MCPService] Skipping createClient for already-connected server: ${e.identifier}`), !0) : t?.type === "needsAuth" ? (this.logMcpServerFile(e.identifier, "debug", `[MCPService] Skipping createClient for needsAuth server: ${e.identifier}`), !1) : t?.type === "error" && t.isRetryable === !1 ? (this.logMcpServerFile(e.identifier, "debug", `[MCPService] Skipping automatic createClient for non-retryable error server: ${e.identifier}`), !1) : this._shouldSkipPassiveCreateForDurableSnapshot(e, t) ? (this.logMcpServerFile(e.identifier, "debug", `[MCPService] Skipping passive createClient for snapshot-backed OAuth HTTP server: ${e.identifier}`), hy(this.structuredLogService, "info", "[MCPService] Skipping passive createClient for snapshot-backed OAuth HTTP server", void 0, {
            subkey: "create_client",
            identifier: e.identifier,
            serverName: e.name,
            reason: "snapshot_backed_passive_create"
          }), !0) : this.createClient(e);
        }
        async createClientInternal(e) {
          if (this.refuseUserDisabledServer(e, "create")) return !1;
          const t = this.getServerBlockMessage(e);
          if (t) return this.updateServerStatus(e.identifier, {
            type: "error",
            error: t
          }), !1;
          if (this.isMcpProviderServer(e)) return this.updateServerStatus(e.identifier, {
            type: "connected"
          }), !0;
          try {
            const n = await this.resolveServerVariables(e),
              i = this.getResolvedServerBlockMessage(n);
            if (i) return this._logAllowlist("warn", `[MCPService] Blocking remote MCP server before connect: ${e.identifier} (${i})`, {
              identifier: e.identifier,
              serverName: e.name,
              serverUrl: n.url
            }), this.updateServerStatus(e.identifier, {
              type: "error",
              error: i
            }), !1;
            this._logAllowlist("info", `[MCPService] createClient: identifier="${n.identifier}", serverName="${e.name}"`, {
              identifier: n.identifier,
              serverName: e.name
            }), this.logMcpServerFile(n.identifier, "info", `[MCPService] createClient: identifier="${n.identifier}", serverName="${e.name}"`);
            const r = await this.getMcpClient(n.identifier, e.name, e),
              s = this._serverInfoFromResolvedServer(n),
              a = await r.createClient(s);
            return a === void 0 ? (this.logMcpServerFile(n.identifier, "warn", `[MCPService] createClient returned undefined for server: ${n.identifier}`), !1) : a.statusType === "initializing" ? (this.logMcpServerFile(n.identifier, "info", `[MCPService] createClient completed for server: ${n.identifier}, statusType=initializing, success=${a.success}`), a.success) : typeof a.connected == "boolean" ? (this.logMcpServerFile(n.identifier, a.error ? "error" : "info", `[MCPService] createClient completed for server: ${n.identifier}, connected=${a.connected}, statusType=${a.statusType}${a.error ? `, error=${a.error}` : ""}`), a.connected) : typeof a.statusType == "string" ? (this.logMcpServerFile(n.identifier, "info", `[MCPService] createClient completed for server: ${n.identifier}, statusType=${a.statusType}`), a.statusType === "connected") : (this.logMcpServerFile(n.identifier, "info", `[MCPService] createClient completed for server: ${n.identifier}, success=${a.success}`), a.success);
          } catch (n) {
            throw TS("[MCPService] Error creating client:", n), this.logMcpServerFile(e.identifier, "error", "[MCPService] Error creating client:", n), hy(this.structuredLogService, "error", "[MCPService] Error creating client", n instanceof Error ? n : void 0, {
              subkey: "create_client",
              identifier: e.identifier,
              serverName: e.name
            }), n;
          }
          return !1;
        }
        getMcpAdminBlockMessage(e) {
          const n = this.adminSettingsService.getCached().allowedMcpConfiguration;
          if (n?.disableAll === !0) return GKt;
          const i = e.identifier === qte || e.identifier === uH,
            r = this.reactiveStorageService.applicationUserPersistentStorage.isEnterprise;
          if (i) return r !== !1 ? this.adminSettingsService.getBrowserFeaturesForCurrentIdentity() === !0 ? void 0 : GKt : void 0;
          if (!n) return;
          const o = this.experimentsService.checkFeatureGate(ATt, {
            disableExposureLog: !0
          }) ? n : {
            ...n,
            allowUserOverrideMcpServers: !1,
            deniedMcpServers: []
          };
          return J2_(e, o, {
            useCorePolicy: !0
          }) ? GKt : void 0;
        }
        getTeamNetworkAllowlistBlockMessage(e, t) {
          const n = e.identifier === qte || e.identifier === uH;
          if (e.type !== "streamableHttp" || !e.url || this.isMcpProviderServer(e) || n) return;
          const i = this.adminSettingsService.getCached().allowedMcpConfiguration,
            r = this.experimentsService.checkFeatureGate(ATt, {
              disableExposureLog: !0
            }),
            s = this.experimentsService.checkFeatureGate(r2o, {
              disableExposureLog: !1
            });
          if (!r && !s || i?.requireMcpServersInTeamNetworkAllowlist !== !0 || t?.skipUnresolvedUrls && e.url.includes("${")) return;
          const o = (this.adminSettingsService.getCached().networkAllowlist ?? []).map(a => a.trim()).filter(a => a.length > 0);
          return r ? N_o(e.url, o) ? void 0 : jKt : o.length === 0 || N_o(e.url, o) ? void 0 : jKt;
        }
        getMcpNetworkControlsBlockMessage(e, t) {
          const n = e.identifier === qte || e.identifier === uH;
          if (e.type !== "streamableHttp" || !e.url || this.isMcpProviderServer(e) || n) return;
          const i = this.adminSettingsService.getCached(),
            r = i.allowedMcpConfiguration;
          if (!this.experimentsService.checkFeatureGate(ATt, {
            disableExposureLog: !0
          }) || t?.skipUnresolvedUrls && e.url.includes("${")) return;
          const o = eO_(e, r?.allowedMcpServers ?? []),
            a = {
              enabled: o !== void 0,
              mcpNetworkAllowlist: tO_(o, e),
              localAgentNetworkAllowlist: i.networkAllowlist,
              blockMessage: jKt
            };
          return RT_(e.url, a);
        }
        getEffectiveEnabledTools(e) {
          const t = this.adminSettingsService.getCached().allowedMcpConfiguration,
            n = v4n(e, t?.allowedMcpServers ?? []);
          if (!(n === void 0 || WNo(n).mode !== "custom")) return (n.toolAllowlist ?? []).map(r => r.trim()).filter(r => r.length > 0);
        }
        getAdminToolPolicy(e) {
          const t = v4n(e, this.adminSettingsService.getCached().allowedMcpConfiguration?.allowedMcpServers ?? []);
          if (t !== void 0) return WNo(t);
        }
        getUserToolGroupPolicy(e) {
          const t = this.reactiveStorageService.applicationUserPersistentStorage;
          return fsr(e.identifier, t.mcpToolGroupPolicy, t.mcpDisabledTools ?? []);
        }
        getServerBlockMessage(e) {
          return this.getMcpAdminBlockMessage(e) ?? this.getMcpNetworkControlsBlockMessage(e, {
            skipUnresolvedUrls: !0
          }) ?? this.getTeamNetworkAllowlistBlockMessage(e, {
            skipUnresolvedUrls: !0
          }) ?? this.getHostedMcpWithholdMessage(e, {
            skipUnresolvedUrls: !0
          });
        }
        getResolvedServerBlockMessage(e) {
          return this.getMcpAdminBlockMessage(e) ?? this.getMcpNetworkControlsBlockMessage(e) ?? this.getTeamNetworkAllowlistBlockMessage(e) ?? this.getHostedMcpWithholdMessage(e);
        }
        isServerBlocked(e) {
          return this.getServerBlockMessage(e) !== void 0;
        }
        isServerBlockRetryable(e) {
          return this.getServerBlockMessage(e) === V9n;
        }
        getAdminMcpRuntimePolicyFingerprint() {
          const e = this.adminSettingsService.getCached(),
            t = e.allowedMcpConfiguration,
            n = this.experimentsService.checkFeatureGate(ATt, {
              disableExposureLog: !0
            });
          return JSON.stringify({
            mcpSettingsOverhaulEnabled: n,
            allowedMcpConfiguration: t === void 0 ? void 0 : n ? {
              disableAll: t.disableAll,
              allowUserOverrideMcpServers: t.allowUserOverrideMcpServers,
              requireMcpServersInTeamNetworkAllowlist: t.requireMcpServersInTeamNetworkAllowlist,
              allowedMcpServers: (t.allowedMcpServers ?? []).map(i => ({
                command: i.command,
                serverUrl: i.serverUrl,
                networkMode: i.networkMode,
                networkAllowlist: i.networkAllowlist,
                toolAllowlist: i.toolAllowlist,
                toolAllowlistMode: i.toolAllowlistMode
              })),
              deniedMcpServers: (t.deniedMcpServers ?? []).map(i => ({
                command: i.command,
                serverUrl: i.serverUrl
              }))
            } : {
              disableAll: t.disableAll,
              requireMcpServersInTeamNetworkAllowlist: t.requireMcpServersInTeamNetworkAllowlist
            },
            networkAllowlist: e.networkAllowlist,
            browserFeatures: this.adminSettingsService.getBrowserFeaturesForCurrentIdentity()
          });
        }
        getAdminMcpRuntimePolicyLogMetadata() {
          const e = this.adminSettingsService.getCached(),
            t = e.allowedMcpConfiguration,
            n = t?.allowedMcpServers ?? [],
            i = t?.deniedMcpServers ?? [];
          return {
            mcpSettingsOverhaulEnabled: this.experimentsService.checkFeatureGate(ATt, {
              disableExposureLog: !0
            }),
            allowedMcpServerCount: n.length,
            deniedMcpServerCount: i.length,
            networkAllowlistCount: e.networkAllowlist?.length ?? 0,
            perServerNetworkAllowlistCounts: n.map(r => ({
              command: r.command,
              serverUrl: r.serverUrl,
              networkAllowlistCount: r.networkAllowlist?.length ?? 0,
              toolAllowlistCount: r.toolAllowlist?.length ?? 0
            }))
          };
        }
        async handleAdminMcpRuntimePolicyChange() {
          const e = this.adminMcpRuntimePolicyFingerprint;
          this._logAllowlist("info", "[MCPService] Admin MCP settings changed; evaluating MCP runtime policy", {
            ...this.getAdminMcpRuntimePolicyLogMetadata(),
            previousPolicyFingerprint: e === void 0 ? void 0 : vC(e).toString(16)
          }), await this.reEvaluateBlockedServers();
          const t = this.getAdminMcpRuntimePolicyFingerprint();
          if (t === e) {
            this._logAllowlist("info", "[MCPService] Admin MCP runtime policy unchanged; skipping MCP respawn pass", {
              ...this.getAdminMcpRuntimePolicyLogMetadata(),
              policyFingerprint: vC(t).toString(16)
            });
            return;
          }
          this.adminMcpRuntimePolicyFingerprint = t, this._logAllowlist("info", "[MCPService] Admin MCP runtime policy changed; checking connected MCP servers for respawn", {
            ...this.getAdminMcpRuntimePolicyLogMetadata(),
            previousPolicyFingerprint: e === void 0 ? void 0 : vC(e).toString(16),
            nextPolicyFingerprint: vC(t).toString(16)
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
          const e = (this.reEvaluateBlockedServersTail ?? Promise.resolve()).then(() => this.doReEvaluateBlockedServers(), () => this.doReEvaluateBlockedServers());
          return this.reEvaluateBlockedServersTail = e.then(() => {}, () => {}), e;
        }