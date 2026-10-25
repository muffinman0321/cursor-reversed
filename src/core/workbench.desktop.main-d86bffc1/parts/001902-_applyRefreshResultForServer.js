_applyRefreshResultForServer(e, t, n) {
          const i = this._getEffectiveOfferingsForRefreshResult(e.identifier, t, n);
          if (i !== t) return this.logMcpFile("info", `[MCPService] Preserving prior offerings for ${e.identifier} during transient degraded refresh`), {
            offerings: i,
            tools: n.previousTools[e.identifier] ?? [],
            prompts: n.previousPrompts[e.identifier],
            resources: n.previousResources[e.identifier]
          };
          const r = {
              type: "object",
              properties: {}
            },
            s = ({
              raw: l,
              fallback: u,
              serverIdentifier: h,
              entityType: p,
              entityName: g,
              fieldName: f
            }) => {
              if (!l) return u;
              try {
                const v = JSON.parse(l);
                if (v && typeof v == "object") return v;
                const b = `[MCPService] Non-object ${p}.${f} for ${h}/${g}; using fallback`;
                return this.logMcpFile("warn", b), VZ(b), u;
              } catch (v) {
                const b = `[MCPService] Failed to parse ${p}.${f} for ${h}/${g}; using fallback`;
                return this.logMcpFile("warn", b, v), VZ(b, v), u;
              }
            },
            o = t.tools.map(l => ({
              name: l.name,
              originalName: l.originalName,
              description: l.description,
              inputSchema: s({
                raw: l.parameters,
                fallback: r,
                serverIdentifier: e.identifier,
                entityType: "tool",
                entityName: l.name,
                fieldName: "parameters"
              }),
              outputSchema: l.outputSchema ? s({
                raw: l.outputSchema,
                fallback: r,
                serverIdentifier: e.identifier,
                entityType: "tool",
                entityName: l.name,
                fieldName: "outputSchema"
              }) : void 0,
              title: l.title,
              meta: l._meta
            }));
          cl(`[MCPService] Found ${o.length} tools on server ${e.identifier}`);
          const a = t.prompts.length > 0 ? t.prompts.map(l => ({
            name: l.name,
            description: l.description,
            inputSchema: s({
              raw: l.parameters,
              fallback: r,
              serverIdentifier: e.identifier,
              entityType: "prompt",
              entityName: l.name,
              fieldName: "parameters"
            })
          })) : void 0;
          a !== void 0 && cl(`[MCPService] Found ${a.length} prompts on server ${e.identifier}`);
          const c = t.resources && t.resources.length > 0 ? t.resources.map(l => ({
            uri: l.uri,
            name: l.name,
            description: l.description,
            mimeType: l.mimeType,
            annotations: l.annotations
          })) : void 0;
          return c !== void 0 && cl(`[MCPService] Found ${c.length} resources on server ${e.identifier}`), {
            offerings: i,
            tools: o,
            prompts: a,
            resources: c
          };
        }
        async _refreshSingleServerCache(e, t) {
          var n = [];
          try {
            const s = HKt(n, qv(Vh().withName("mcp.refreshSingleServerCache")));
            s.span.setAttribute("mcp.ipc.connection_type", this.environmentService.remoteAuthority ? "remote" : "local"), s.span.setAttribute("mcp.ipc.server_identifier", e);
            const o = performance.now(),
              a = (t ?? this.getServers()).find(y => y.identifier === e);
            if (!a || !this._isServerRefreshable(a)) return;
            const c = this.toolsCache(),
              l = this.promptsCache(),
              u = this.resourcesCache(),
              h = this.instructionsCache();
            let p;
            try {
              if (p = await this._listOfferingsForServer(a.identifier, a), p && this._isAbortedOfferingsRefreshResult(p)) this.metricsService.increment({
                stat: "mcp.offering_fetch",
                tags: {
                  version: "v1",
                  result: "aborted"
                }
              });else if (p && this._isAuthoritativeOfferingsRefreshResult(p)) {
                const y = this.statusCache()[a.identifier],
                  w = (p.tools?.length ?? 0) > 0 || (p.prompts?.length ?? 0) > 0 || (p.resources?.length ?? 0) > 0;
                this._shouldMutateStatusDuringRefreshCaches(a) && (y?.type === "error" || y?.type === "needsAuth") && w && (cl(`[MCPService] Server ${a.identifier} was in '${y.type}' but listOfferings succeeded with results, recovering to 'connected'`), this.updateServerStatus(a.identifier, {
                  type: "connected"
                })), this.metricsService.increment({
                  stat: "mcp.offering_fetch",
                  tags: {
                    version: "v1",
                    result: "success"
                  }
                });
              } else this.metricsService.increment({
                stat: "mcp.offering_fetch",
                tags: {
                  version: "v1",
                  result: "success"
                }
              });
            } catch (y) {
              const w = y instanceof Error ? y.message : String(y);
              if (S8h(y)) {
                cl(`[MCPService] Metadata refresh aborted for server ${a.identifier}; preserving prior status and offerings`), this.metricsService.increment({
                  stat: "mcp.offering_fetch",
                  tags: {
                    version: "v1",
                    result: "aborted"
                  }
                });
                return;
              }
              TS(`[MCPService] Error refreshing caches for server ${a.identifier}:`, w), this.metricsService.increment({
                stat: "mcp.offering_fetch",
                tags: {
                  version: "v1",
                  result: "error"
                }
              }), this._shouldMutateStatusDuringRefreshCaches(a) && this.updateServerStatus(a.identifier, {
                type: "error",
                error: w
              });
              return;
            }
            if (!p) return;
            if (this._isAbortedOfferingsRefreshResult(p)) {
              this.logMcpFile("info", `[MCPService] Ignoring aborted metadata refresh for ${a.identifier}; preserving prior status and offerings`);
              return;
            }
            const g = this._applyRefreshResultForServer(a, p, {
                previousTools: c,
                previousPrompts: l,
                previousResources: u
              }),
              f = {
                [a.identifier]: g.offerings
              };
            this.setToolsCache(y => ({
              ...y,
              [a.identifier]: g.tools
            })), this.setPromptsCache(y => {
              const w = {
                ...y
              };
              return g.prompts === void 0 ? delete w[a.identifier] : w[a.identifier] = g.prompts, w;
            }), this.setResourcesCache(y => {
              const w = {
                ...y
              };
              return g.resources === void 0 ? delete w[a.identifier] : w[a.identifier] = g.resources, w;
            }), this.mcpWellKnownDetectionService.preResolveServerIcons([a]);
            let v = h[a.identifier];
            try {
              v = (await this.getInstructionsForWriting([a])).find(w => w.serverIdentifier === a.identifier)?.instructions, this.metricsService.increment({
                stat: "mcp.instructions_fetch",
                tags: {
                  version: "v1",
                  result: "success"
                }
              });
            } catch (y) {
              this.metricsService.increment({
                stat: "mcp.instructions_fetch",
                tags: {
                  version: "v1",
                  result: "error"
                }
              }), this.logMcpFile("warn", "getInstructionsForWriting failed (continuing with previous instructions):", y), TS("[MCPService] Error fetching instructions for MCP index files:", y);
            }
            this.setInstructionsCache(y => {
              const w = {
                ...y
              };
              return v === void 0 || v.length === 0 ? delete w[a.identifier] : w[a.identifier] = v, w;
            }), this._maybeRefreshProviderSnapshot(a, g.offerings, v);
            const b = performance.now() - o;
            s.span.setAttribute("mcp.ipc.duration_ms", String(b)), s.span.setAttribute("mcp.ipc.server_count", "1"), this.metricsService.distribution({
              stat: "mcp.ipc.duration_ms",
              value: b,
              tags: {
                name: "refresh_caches",
                outcome: "success",
                server_count: "1"
              }
            }), this.metricsService.increment({
              stat: "mcp.ipc.count",
              tags: {
                name: "refresh_caches",
                outcome: "success"
              }
            });
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            WKt(n, i, r);
          }
        }
        async refreshMcpProviderCaches() {
          const e = this.getServers().filter(t => this.isMcpProviderServer(t) && this._isServerRefreshable(t)).map(t => t.identifier);
          e.length !== 0 && (await this.refreshCaches({
            serverIdentifiers: e
          }));
        }
        async refreshCaches(e) {
          if (this.refreshCachesPromise) return this.pendingRefreshServerIds = this._mergeRefreshServerIds(this.pendingRefreshServerIds, e?.serverIdentifiers), cl(`[MCPService] Refresh already in progress, queuing for follow-up refresh (scope=${this.pendingRefreshServerIds === "all" || this.pendingRefreshServerIds === void 0 ? "all" : this._refreshScopeSummary(Array.from(this.pendingRefreshServerIds))})`), this._shouldEmitCoalesceMetrics && this.metricsService.increment({
            stat: "mcp.refresh_caches",
            tags: {
              result: "coalesced"
            }
          }), new Promise(t => {
            this.pendingRefreshResolvers.push(t);
          });
          {
            const t = e?.force ?? !1;
            if (this._shouldEmitCoalesceMetrics && this.metricsService.increment({
              stat: "mcp.refresh_caches",
              tags: {
                result: "executed",
                force: t ? "true" : "false"
              }
            }), e?.serverIdentifiers && e.serverIdentifiers.length > 0) {
              const n = this.getServers();
              this.refreshCachesPromise = Promise.all(Array.from(new Set(e.serverIdentifiers)).map(i => this._refreshSingleServerCache(i, n))).then(() => {});
            } else this.refreshCachesPromise = this._doRefreshCaches();
            try {
              await this.refreshCachesPromise, this.metricsService.increment({
                stat: "mcp.settings_changed_fired"
              }), this._onSettingsChanged.fire();
            } finally {
              if (this.refreshCachesPromise = void 0, this.pendingRefreshResolvers.length > 0) {
                const n = this.pendingRefreshServerIds;
                cl(`[MCPService] Refresh was requested during refresh, running again to pick up changes (scope=${n === "all" || n === void 0 ? "all" : this._refreshScopeSummary(Array.from(n))})`);
                const i = this.pendingRefreshResolvers;
                this.pendingRefreshResolvers = [], this.pendingRefreshServerIds = void 0, this.refreshCaches({
                  force: !0,
                  serverIdentifiers: n === "all" || n === void 0 ? void 0 : Array.from(n)
                }).then(() => {
                  for (const r of i) r();
                }).catch(r => {
                  TS("[MCPService] Error during follow-up refresh:", r);
                  for (const s of i) s();
                });
              }
            }
          }
        }
        async _listOfferingsForServer(e, t) {
          var n = [];
          try {
            const s = HKt(n, qv(Vh().withName("mcp.listOfferingsForServer")));
            return s.span.setAttribute("mcp.ipc.connection_type", this.environmentService.remoteAuthority ? "remote" : "local"), s.span.setAttribute("mcp.ipc.server_identifier", e), this.metricsService.increment({
              stat: "mcp.list_offerings_call",
              tags: {
                version: "v1"
              }
            }), await UNo(s.span, "list_offerings", this.metricsService, async () => (await this.getMcpClient(e, void 0, t)).listOfferings());
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            WKt(n, i, r);
          }
        }
        async refreshPluginServersAndWait() {
          await this.refreshPluginServers("refresh_plugin_servers_and_wait"), await this.initializeServers("refresh_plugin_servers_and_wait");
        }
        _shouldPreservePriorOfferingsForRefreshResult(e, t, n) {
          if (t.refreshState !== "transient_degraded") return !1;
          const {
            previousTools: i,
            previousPrompts: r,
            previousResources: s
          } = n;
          return (i[e]?.length ?? 0) > 0 || (r[e]?.length ?? 0) > 0 || (s[e]?.length ?? 0) > 0 ? !(t.tools.length > 0 || t.prompts.length > 0 || (t.resources?.length ?? 0) > 0) : !1;
        }
        _isAuthoritativeOfferingsRefreshResult(e) {
          return e.refreshState !== "transient_degraded" && e.refreshState !== "aborted";
        }
        _isAbortedOfferingsRefreshResult(e) {
          return e.refreshState === "aborted";
        }
        _getEffectiveOfferingsForRefreshResult(e, t, n) {
          if (!this._shouldPreservePriorOfferingsForRefreshResult(e, t, n)) return t;
          const {
            previousTools: i,
            previousPrompts: r,
            previousResources: s
          } = n;
          return {
            tools: (i[e] ?? []).map(o => ({
              name: o.name,
              description: o.description,
              parameters: JSON.stringify(o.inputSchema),
              ...(o.outputSchema ? {
                outputSchema: JSON.stringify(o.outputSchema)
              } : {}),
              ...(o.originalName !== void 0 ? {
                originalName: o.originalName
              } : {}),
              ...(o.meta !== void 0 ? {
                _meta: o.meta
              } : {})
            })),
            prompts: (r[e] ?? []).map(o => ({
              name: o.name,
              description: o.description,
              parameters: JSON.stringify(o.inputSchema)
            })),
            resources: s[e]?.map(o => ({
              uri: o.uri,
              name: o.name,
              description: o.description,
              mimeType: o.mimeType,
              annotations: o.annotations
            })),
            refreshState: t.refreshState
          };
        }
        async _doRefreshCaches() {
          var e = [];
          try {
            const i = HKt(e, qv(Vh().withName("mcp.refreshCaches")));
            i.span.setAttribute("mcp.ipc.connection_type", this.environmentService.remoteAuthority ? "remote" : "local");
            const r = performance.now();
            cl("[MCPService] Refreshing tools");
            const s = this.getServers(),
              o = this.toolsCache(),
              a = this.promptsCache(),
              c = this.resourcesCache(),
              l = this.instructionsCache(),
              u = new Set(),
              h = this._getServersToRefresh();
            if (h.length === 0) return;
            cl(`[MCPService] Refreshing caches for ${h.length} servers in parallel`);
            const p = h.map(async A => {
                try {
                  const M = await this._listOfferingsForServer(A.identifier, A);
                  if (M && this._isAbortedOfferingsRefreshResult(M)) return this.metricsService.increment({
                    stat: "mcp.offering_fetch",
                    tags: {
                      version: "v1",
                      result: "aborted"
                    }
                  }), {
                    server: A,
                    result: M,
                    error: null
                  };
                  if (M && this._isAuthoritativeOfferingsRefreshResult(M)) {
                    const D = this.statusCache()[A.identifier],
                      L = (M.tools?.length ?? 0) > 0 || (M.prompts?.length ?? 0) > 0 || (M.resources?.length ?? 0) > 0;
                    this._shouldMutateStatusDuringRefreshCaches(A) && (D?.type === "error" || D?.type === "needsAuth") && L && (cl(`[MCPService] Server ${A.identifier} was in '${D.type}' but listOfferings succeeded with results, recovering to 'connected'`), this.updateServerStatus(A.identifier, {
                      type: "connected"
                    }));
                  }
                  return this.metricsService.increment({
                    stat: "mcp.offering_fetch",
                    tags: {
                      version: "v1",
                      result: "success"
                    }
                  }), {
                    server: A,
                    result: M,
                    error: null
                  };
                } catch (M) {
                  const D = M instanceof Error ? M.message : String(M);
                  return S8h(M) ? (cl(`[MCPService] Metadata refresh aborted for server ${A.identifier}; preserving prior status and offerings`), this.metricsService.increment({
                    stat: "mcp.offering_fetch",
                    tags: {
                      version: "v1",
                      result: "aborted"
                    }
                  }), u.add(A.identifier), {
                    server: A,
                    result: null,
                    error: M
                  }) : (TS(`[MCPService] Error refreshing caches for server ${A.identifier}:`, D), this.metricsService.increment({
                    stat: "mcp.offering_fetch",
                    tags: {
                      version: "v1",
                      result: "error"
                    }
                  }), this._shouldMutateStatusDuringRefreshCaches(A) && this.updateServerStatus(A.identifier, {
                    type: "error",
                    error: D
                  }), {
                    server: A,
                    result: null,
                    error: M
                  });
                }
              }),
              g = await Promise.allSettled(p),
              f = {},
              v = {},
              b = {},
              y = {};
            for (const A of g) {
              if (A.status === "rejected") continue;
              const {
                server: M,
                result: D
              } = A.value;
              if (!D) continue;
              if (this._isAbortedOfferingsRefreshResult(D)) {
                this.logMcpFile("info", `[MCPService] Ignoring aborted metadata refresh for ${M.identifier}; preserving prior status and offerings`), u.add(M.identifier);
                continue;
              }
              const L = this._applyRefreshResultForServer(M, D, {
                previousTools: o,
                previousPrompts: a,
                previousResources: c
              });
              y[M.identifier] = L.offerings, f[M.identifier] = L.tools, L.prompts !== void 0 && (v[M.identifier] = L.prompts), L.resources !== void 0 && (b[M.identifier] = L.resources);
            }
            for (const A of u) o[A] !== void 0 && (f[A] = o[A]), a[A] !== void 0 && (v[A] = a[A]), c[A] !== void 0 && (b[A] = c[A]);
            this.setToolsCache({
              ...o,
              ...f
            }), this.setPromptsCache({
              ...a,
              ...v
            }), this.setResourcesCache({
              ...c,
              ...b
            }), this.mcpWellKnownDetectionService.preResolveServerIcons(s);
            const w = {};
            for (const A of u) {
              const M = l[A];
              M !== void 0 && (w[A] = M);
            }
            const E = h.filter(A => !u.has(A.identifier));
            try {
              const A = E.length > 0 ? await this.getInstructionsForWriting(E) : [];
              for (const M of A) w[M.serverIdentifier] = M.instructions;
              this.metricsService.increment({
                stat: "mcp.instructions_fetch",
                tags: {
                  version: "v1",
                  result: "success"
                }
              });
            } catch (A) {
              this.metricsService.increment({
                stat: "mcp.instructions_fetch",
                tags: {
                  version: "v1",
                  result: "error"
                }
              }), this.logMcpFile("warn", "getInstructionsForWriting failed (continuing with empty instructions):", A), TS("[MCPService] Error fetching instructions for MCP index files:", A);
            }
            this.setInstructionsCache({
              ...l,
              ...w
            });
            for (const A of h) {
              const M = y[A.identifier];
              M && this._maybeRefreshProviderSnapshot(A, M, w[A.identifier]);
            }
            const x = performance.now() - r;
            i.span.setAttribute("mcp.ipc.duration_ms", String(x)), i.span.setAttribute("mcp.ipc.server_count", String(h.length)), this.metricsService.distribution({
              stat: "mcp.ipc.duration_ms",
              value: x,
              tags: {
                name: "refresh_caches",
                outcome: "success",
                server_count: String(h.length)
              }
            }), this.metricsService.increment({
              stat: "mcp.ipc.count",
              tags: {
                name: "refresh_caches",
                outcome: "success"
              }
            });
          } catch (i) {
            var t = i,
              n = !0;
          } finally {
            WKt(e, t, n);
          }
        }
        async statusOfServer(e) {
          const t = this.getServerBlockMessage(e);
          return t !== void 0 ? {
            type: "error",
            error: t
          } : this.isMcpProviderServer(e) ? {
            type: "connected"
          } : this.statusCache()[e.identifier] || {
            type: "disconnected"
          };
        }
        async getAvailableTools() {
          cl("[MCPService] Getting available tools");
          const e = {},
            t = this.toolsCache(),
            n = (r, s) => {
              const o = t[r];
              if (!o?.length) return;
              const a = this.makeToolDisabledChecker(s);
              e[r] = o.filter(c => !a(c.name, c.annotations));
            },
            i = this.getServers();
          for (const r of i) {
            if (this.getServerBlockMessage(r) !== void 0) {
              cl(`[MCPService] Skipping blocked server ${r.identifier}`);
              continue;
            }
            if (!r || !this.isServerEnabled(r) && !this.isMcpProviderServer(r)) {
              cl(`[MCPService] Skipping disabled server ${r.identifier}`);
              continue;
            }
            if (this.isMcpProviderServer(r) && this.shouldSkipBrowserServer(r)) {
              cl(`[MCPService] Skipping browser server ${r.identifier} during getAvailableTools`);
              continue;
            }
            const s = this._getToolsFromDurableSnapshotLast(r);
            if (s !== void 0) {
              this._warnToolsInCacheMissingFromDurableSnapshot(r, t[r.identifier]);
              const o = this.makeToolDisabledChecker(r);
              e[r.identifier] = s.filter(a => !o(a.name, a.annotations));
              continue;
            }
            n(r.identifier, r);
          }
          return cl("[MCPService] Available tools:", Object.values(e).flat().map(r => r.name)), e;
        }
        async getToolsForComposer(e, t) {
          cl("[MCPService] Getting tools for composer");
          const n = Date.now(),
            i = await this.getAvailableTools(),
            r = [],
            s = l => {
              const u = l.meta?.ui?.visibility;
              return !u || u.length === 0 || u.includes("model");
            },
            o = l => {
              if (!e || e === "agent" || e === "plan") return !0;
              if (e === "chat" || e === "edit") return !1;
              const u = this.composerModesService.getMode(e);
              return u ? u?.enabledMcpServers.includes(l) : !0;
            },
            a = t?.browserIntegrationPreference ?? this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode,
            c = _Ne(a);
          for (const l in i) {
            const u = this.getServers().find(v => v.identifier === l);
            if (!u || !o(l)) continue;
            const h = i[l].filter(s),
              p = u.name;
            if (c === "none" && p === p1t) continue;
            const f = this.isMcpProviderServer(u);
            r.push(...h.map(v => ({
              name: v.name,
              description: v.description,
              parameters: JSON.stringify(v.inputSchema),
              serverName: O1t(p),
              ...(f && v.meta?.transcriptDisplay ? {
                transcriptDisplay: v.meta.transcriptDisplay
              } : {})
            })));
          }
          return this._emitDiscoveryMetrics(Date.now() - n, r.length), r;
        }
        async getInstructionsForComposer(e, t) {
          return this._fetchInstructionsForComposer(e, t);
        }
        async _fetchInstructionsForServerById(e) {
          let t;
          try {
            t = await this.everythingProviderService.waitForCommandEverythingProvider(0, HI.CreateClient);
          } catch {
            return "";
          }
          if (!t) return "";
          const n = new AbortController();
          return ((await xTt(() => t.runCommand(HI.GetInstructions, {
            identifier: e
          }, n.signal), this._getMcpIpcTimeouts().metadataTimeoutMs, `mcp.runCommand.${HI.GetInstructions}`, n))?.instructions ?? "").trim();
        }
        async _getInstructionsForServer(e, t) {
          if (this.isMcpProviderServer(e)) return this.mcpProviderService.getMcpProvider(e.identifier)?.instructions?.trim();
          if (this.statusCache()[e.identifier]?.type === "connected") {
            if (this.metricsService.increment({
              stat: "mcp.get_instructions"
            }), t) {
              const i = new AbortController();
              return ((await xTt(() => t.runCommand(HI.GetInstructions, {
                identifier: e.identifier
              }, i.signal), this._getMcpIpcTimeouts().metadataTimeoutMs, `mcp.runCommand.${HI.GetInstructions}`, i))?.instructions ?? "").trim();
            }
            return this._fetchInstructionsForServerById(e.identifier);
          }
        }
        async _fetchInstructionsForComposer(e, t) {
          cl("[MCPService] Getting instructions for composer");
          const n = this.getServers();
          let i;
          try {
            i = await this.everythingProviderService.waitForCommandEverythingProvider(0, HI.CreateClient);
          } catch {
            return cl("[MCPService] Everything provider not ready yet, returning empty instructions"), [];
          }
          if (!i) return VZ("[MCPService] No everything provider available to fetch instructions"), [];
          const r = c => {
              if (!e || e === "agent" || e === "plan") return !0;
              if (e === "chat" || e === "edit") return !1;
              const l = this.composerModesService.getMode(e);
              return l ? l?.enabledMcpServers.includes(c) : !0;
            },
            s = t?.browserIntegrationPreference ?? this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode,
            o = _Ne(s),
            a = [];
          for (const c of n) {
            if (!this.isServerEnabled(c) && !this.isMcpProviderServer(c) || !r(c.identifier)) continue;
            const l = c.name,
              u = c.identifier;
            if (!(o === "none" && l === p1t)) try {
              const h = await this._getInstructionsForServer(c, i);
              h && h.length > 0 && a.push({
                serverName: l,
                serverIdentifier: u,
                instructions: h
              });
            } catch (h) {
              VZ(`[MCPService] Error getting instructions for server ${c.identifier}:`, h);
            }
          }
          return a;
        }
        async getInstructionsForWriting(e) {
          let t;
          try {
            t = await this.everythingProviderService.waitForCommandEverythingProvider(0, HI.CreateClient);
          } catch {
            return [];
          }
          if (!t) return [];
          const n = [];
          for (const i of e) {
            if (!this.isServerEnabled(i) && !this.isMcpProviderServer(i) || this.isMcpProviderServer(i) && this.shouldSkipBrowserServer(i)) continue;
            const r = i.identifier;
            try {
              const s = await this._getInstructionsForServer(i, t);
              s && s.length > 0 && n.push({
                serverIdentifier: r,
                instructions: s
              });
            } catch (s) {
              VZ(`[MCPService] Error getting instructions for server ${i.identifier}:`, s);
            }
          }
          return n;
        }
        _snapshotContainsTool(e, t) {
          return e?.tools.some(n => n.name === t) ?? !1;
        }
        _getLogicalToolFailure(e) {
          if (!e || typeof e != "object" || !("isError" in e) || e.isError !== !0) return {
            isLogicalError: !1
          };
          let t;
          if ("content" in e && Array.isArray(e.content)) {
            const n = [];
            for (const i of e.content) !i || typeof i != "object" || "type" in i && i.type === "text" && "text" in i && typeof i.text == "string" && n.push(i.text);
            n.length > 0 && (t = n.join(`
`).slice(0, 1e3));
          }
          return {
            isLogicalError: !0,
            logicalErrorMessage: t
          };
        }
        _summarizeServerIdentifiers(e) {
          const t = Array.from(new Set(e));
          if (t.length === 0) return;
          const n = t.slice(0, 5).join(",");
          return t.length > 5 ? `${n},...(${t.length} total)` : n;
        }
        _getToolCallFailureContextMetadata(e) {
          try {
            const t = this.getServers(),
              n = e.server ?? (e.requestedServerIdentifier ? t.find(u => u.identifier === e.requestedServerIdentifier) : void 0),
              i = n ? this.statusCache()[n.identifier] : e.requestedServerIdentifier ? this.statusCache()[e.requestedServerIdentifier] : void 0,
              r = n ? this._durableSnapshots.get(n.identifier) : void 0,
              s = n ? this.getResolvedMcpSnapshot(n.identifier) : void 0,
              o = Object.entries(this.toolsCache()).filter(([, u]) => u.some(h => h.name === e.toolName)).map(([u]) => u),
              a = Array.from(this._durableSnapshots.values()).filter(u => this._snapshotContainsTool(u, e.toolName)).map(u => u.serverIdentifier),
              c = this.getResolvedMcpSnapshots().filter(u => this._snapshotContainsTool(u, e.toolName)).map(u => u.serverIdentifier),
              l = {
                failureKind: e.failureKind,
                toolName: e.toolName,
                toolCallId: e.toolCallId,
                requestedServerIdentifier: e.requestedServerIdentifier,
                logicalErrorMessage: e.logicalErrorMessage,
                snapshotPushEnabled: !0,
                toolCallConnectionType: this.environmentService.remoteAuthority ? "remote_ssh" : "local",
                hasRemoteAuthority: !!this.environmentService.remoteAuthority,
                browserConnectionMode: _Ne(this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode),
                registeredServerCount: t.length,
                enabledServerCount: t.filter(u => this.isServerEnabled(u)).length,
                matchingToolsCacheServerCount: o.length,
                matchingRawSnapshotServerCount: a.length,
                matchingResolvedSnapshotServerCount: c.length,
                matchingToolsCacheServers: this._summarizeServerIdentifiers(o),
                matchingRawSnapshotServers: this._summarizeServerIdentifiers(a),
                matchingResolvedSnapshotServers: this._summarizeServerIdentifiers(c)
              };
            return n && Object.assign(l, {
              serverIdentifier: n.identifier,
              serverName: n.name,
              serverType: n.type,
              serverSource: this._deriveServerSource(n),
              serverProjectManaged: !!n.projectManaged,
              serverDashboardManaged: !!n.dashboardManaged,
              serverPluginManaged: !!n.pluginManaged,
              serverExtensionManaged: !!n.extensionId,
              serverEnabled: this.isServerEnabled(n),
              serverBlocked: this.isServerBlocked(n),
              serverIsProvider: this.isMcpProviderServer(n),
              serverSkippedByBrowserState: this.isMcpProviderServer(n) && this.shouldSkipBrowserServer(n),
              serverStatusType: i?.type ?? "unknown",
              serverAuthenticationState: i?.type === "needsAuth" ? "needs_auth" : i ? "not_needs_auth" : "unknown",
              toolDisabledState: this.isToolDisabled(n, e.toolName) ?? "enabled",
              toolPresentInToolsCache: (this.toolsCache()[n.identifier] ?? []).some(u => u.name === e.toolName),
              latestSnapshotPresent: !!r,
              latestSnapshotEpoch: r?.snapshotEpoch,
              latestSnapshotRevision: r?.snapshotRevision,
              latestSnapshotGeneration: r?.snapshotGeneration,
              latestSnapshotStatus: r?.status,
              latestSnapshotToolCount: r?.tools.length,
              latestSnapshotPromptCount: r?.prompts.length,
              latestSnapshotResourceCount: r?.resources.length,
              latestSnapshotHasInstructions: r?.instructions !== void 0,
              latestSnapshotHasRequestedTool: this._snapshotContainsTool(r, e.toolName),
              resolvedSnapshotPresent: !!s,
              resolvedSnapshotStatus: s?.status,
              resolvedSnapshotToolCount: s?.tools.length,
              resolvedSnapshotHasRequestedTool: this._snapshotContainsTool(s, e.toolName)
            }), {
              mcpErrorMeta: l
            };
          } catch (t) {
            return {
              mcpErrorMeta: {
                toolName: e.toolName,
                toolCallId: e.toolCallId,
                requestedServerIdentifier: e.requestedServerIdentifier,
                failureKind: e.failureKind,
                logicalErrorMessage: e.logicalErrorMessage,
                failureContextBuildErrorMessage: t instanceof Error ? t.message : String(t)
              }
            };
          }
        }