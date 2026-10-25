_applyRefreshResultForServer(t, e, n) {
          const i = this._getEffectiveOfferingsForRefreshResult(t.identifier, e, n);
          if (i !== e) return this.logMcpFile("info", `[MCPService] Preserving prior offerings for ${t.identifier} during transient degraded refresh`), {
            offerings: i,
            tools: n.previousTools[t.identifier] ?? [],
            prompts: n.previousPrompts[t.identifier],
            resources: n.previousResources[t.identifier]
          };
          const r = {
              type: "object",
              properties: {}
            },
            s = ({
              raw: c,
              fallback: u,
              serverIdentifier: d,
              entityType: h,
              entityName: p,
              fieldName: f
            }) => {
              if (!c) return u;
              try {
                const g = JSON.parse(c);
                if (g && typeof g == "object") return g;
                const _ = `[MCPService] Non-object ${h}.${f} for ${d}/${p}; using fallback`;
                return this.logMcpFile("warn", _), Cle(_), u;
              } catch (g) {
                const _ = `[MCPService] Failed to parse ${h}.${f} for ${d}/${p}; using fallback`;
                return this.logMcpFile("warn", _, g), Cle(_, g), u;
              }
            },
            o = e.tools.map(c => ({
              name: c.name,
              originalName: c.originalName,
              description: c.description,
              inputSchema: s({
                raw: c.parameters,
                fallback: r,
                serverIdentifier: t.identifier,
                entityType: "tool",
                entityName: c.name,
                fieldName: "parameters"
              }),
              outputSchema: c.outputSchema ? s({
                raw: c.outputSchema,
                fallback: r,
                serverIdentifier: t.identifier,
                entityType: "tool",
                entityName: c.name,
                fieldName: "outputSchema"
              }) : void 0,
              title: c.title,
              meta: c._meta
            }));
          vu(`[MCPService] Found ${o.length} tools on server ${t.identifier}`);
          const a = e.prompts.length > 0 ? e.prompts.map(c => ({
            name: c.name,
            description: c.description,
            inputSchema: s({
              raw: c.parameters,
              fallback: r,
              serverIdentifier: t.identifier,
              entityType: "prompt",
              entityName: c.name,
              fieldName: "parameters"
            })
          })) : void 0;
          a !== void 0 && vu(`[MCPService] Found ${a.length} prompts on server ${t.identifier}`);
          const l = e.resources && e.resources.length > 0 ? e.resources.map(c => ({
            uri: c.uri,
            name: c.name,
            description: c.description,
            mimeType: c.mimeType,
            annotations: c.annotations
          })) : void 0;
          return l !== void 0 && vu(`[MCPService] Found ${l.length} resources on server ${t.identifier}`), {
            offerings: i,
            tools: o,
            prompts: a,
            resources: l
          };
        }
        async _refreshSingleServerCache(t, e) {
          var n = [];
          try {
            const s = q2n(n, Oy(Yp().withName("mcp.refreshSingleServerCache")));
            s.span.setAttribute("mcp.ipc.connection_type", this.environmentService.remoteAuthority ? "remote" : "local"), s.span.setAttribute("mcp.ipc.server_identifier", t);
            const o = performance.now(),
              a = (e ?? this.getServers()).find(b => b.identifier === t);
            if (!a || !this._isServerRefreshable(a)) return;
            const l = this.toolsCache(),
              c = this.promptsCache(),
              u = this.resourcesCache(),
              d = this.instructionsCache();
            let h;
            try {
              if (h = await this._listOfferingsForServer(a.identifier, a), h && this._isAbortedOfferingsRefreshResult(h)) this.metricsService.increment({
                stat: "mcp.offering_fetch",
                tags: {
                  version: "v1",
                  result: "aborted"
                }
              });else if (h && this._isAuthoritativeOfferingsRefreshResult(h)) {
                const b = this.statusCache()[a.identifier],
                  y = (h.tools?.length ?? 0) > 0 || (h.prompts?.length ?? 0) > 0 || (h.resources?.length ?? 0) > 0;
                this._shouldMutateStatusDuringRefreshCaches(a) && (b?.type === "error" || b?.type === "needsAuth") && y && (vu(`[MCPService] Server ${a.identifier} was in '${b.type}' but listOfferings succeeded with results, recovering to 'connected'`), this.updateServerStatus(a.identifier, {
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
            } catch (b) {
              const y = b instanceof Error ? b.message : String(b);
              if (z6f(b)) {
                vu(`[MCPService] Metadata refresh aborted for server ${a.identifier}; preserving prior status and offerings`), this.metricsService.increment({
                  stat: "mcp.offering_fetch",
                  tags: {
                    version: "v1",
                    result: "aborted"
                  }
                });
                return;
              }
              tw(`[MCPService] Error refreshing caches for server ${a.identifier}:`, y), this.metricsService.increment({
                stat: "mcp.offering_fetch",
                tags: {
                  version: "v1",
                  result: "error"
                }
              }), this._shouldMutateStatusDuringRefreshCaches(a) && this.updateServerStatus(a.identifier, {
                type: "error",
                error: y
              });
              return;
            }
            if (!h) return;
            if (this._isAbortedOfferingsRefreshResult(h)) {
              this.logMcpFile("info", `[MCPService] Ignoring aborted metadata refresh for ${a.identifier}; preserving prior status and offerings`);
              return;
            }
            const p = this._applyRefreshResultForServer(a, h, {
                previousTools: l,
                previousPrompts: c,
                previousResources: u
              }),
              f = {
                [a.identifier]: p.offerings
              };
            this.setToolsCache(b => ({
              ...b,
              [a.identifier]: p.tools
            })), this.setPromptsCache(b => {
              const y = {
                ...b
              };
              return p.prompts === void 0 ? delete y[a.identifier] : y[a.identifier] = p.prompts, y;
            }), this.setResourcesCache(b => {
              const y = {
                ...b
              };
              return p.resources === void 0 ? delete y[a.identifier] : y[a.identifier] = p.resources, y;
            }), this.mcpWellKnownDetectionService.preResolveServerIcons([a]);
            let g = d[a.identifier];
            try {
              g = (await this.getInstructionsForWriting([a])).find(y => y.serverIdentifier === a.identifier)?.instructions, this.metricsService.increment({
                stat: "mcp.instructions_fetch",
                tags: {
                  version: "v1",
                  result: "success"
                }
              });
            } catch (b) {
              this.metricsService.increment({
                stat: "mcp.instructions_fetch",
                tags: {
                  version: "v1",
                  result: "error"
                }
              }), this.logMcpFile("warn", "getInstructionsForWriting failed (continuing with previous instructions):", b), tw("[MCPService] Error fetching instructions for MCP index files:", b);
            }
            this.setInstructionsCache(b => {
              const y = {
                ...b
              };
              return g === void 0 || g.length === 0 ? delete y[a.identifier] : y[a.identifier] = g, y;
            }), this._maybeRefreshProviderSnapshot(a, p.offerings, g);
            const _ = performance.now() - o;
            s.span.setAttribute("mcp.ipc.duration_ms", String(_)), s.span.setAttribute("mcp.ipc.server_count", "1"), this.metricsService.distribution({
              stat: "mcp.ipc.duration_ms",
              value: _,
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
            z2n(n, i, r);
          }
        }
        async refreshMcpProviderCaches() {
          const t = this.getServers().filter(e => this.isMcpProviderServer(e) && this._isServerRefreshable(e)).map(e => e.identifier);
          t.length !== 0 && (await this.refreshCaches({
            serverIdentifiers: t
          }));
        }
        async refreshCaches(t) {
          if (this.refreshCachesPromise) return this.pendingRefreshServerIds = this._mergeRefreshServerIds(this.pendingRefreshServerIds, t?.serverIdentifiers), vu(`[MCPService] Refresh already in progress, queuing for follow-up refresh (scope=${this.pendingRefreshServerIds === "all" || this.pendingRefreshServerIds === void 0 ? "all" : this._refreshScopeSummary(Array.from(this.pendingRefreshServerIds))})`), this._shouldEmitCoalesceMetrics && this.metricsService.increment({
            stat: "mcp.refresh_caches",
            tags: {
              result: "coalesced"
            }
          }), new Promise(e => {
            this.pendingRefreshResolvers.push(e);
          });
          {
            const e = t?.force ?? !1;
            if (this._shouldEmitCoalesceMetrics && this.metricsService.increment({
              stat: "mcp.refresh_caches",
              tags: {
                result: "executed",
                force: e ? "true" : "false"
              }
            }), t?.serverIdentifiers && t.serverIdentifiers.length > 0) {
              const n = this.getServers();
              this.refreshCachesPromise = Promise.all(Array.from(new Set(t.serverIdentifiers)).map(i => this._refreshSingleServerCache(i, n))).then(() => {});
            } else this.refreshCachesPromise = this._doRefreshCaches();
            try {
              await this.refreshCachesPromise, this.metricsService.increment({
                stat: "mcp.settings_changed_fired"
              }), this._onSettingsChanged.fire();
            } finally {
              if (this.refreshCachesPromise = void 0, this.pendingRefreshResolvers.length > 0) {
                const n = this.pendingRefreshServerIds;
                vu(`[MCPService] Refresh was requested during refresh, running again to pick up changes (scope=${n === "all" || n === void 0 ? "all" : this._refreshScopeSummary(Array.from(n))})`);
                const i = this.pendingRefreshResolvers;
                this.pendingRefreshResolvers = [], this.pendingRefreshServerIds = void 0, this.refreshCaches({
                  force: !0,
                  serverIdentifiers: n === "all" || n === void 0 ? void 0 : Array.from(n)
                }).then(() => {
                  for (const r of i) r();
                }).catch(r => {
                  tw("[MCPService] Error during follow-up refresh:", r);
                  for (const s of i) s();
                });
              }
            }
          }
        }
        async _listOfferingsForServer(t, e) {
          var n = [];
          try {
            const s = q2n(n, Oy(Yp().withName("mcp.listOfferingsForServer")));
            return s.span.setAttribute("mcp.ipc.connection_type", this.environmentService.remoteAuthority ? "remote" : "local"), s.span.setAttribute("mcp.ipc.server_identifier", t), this.metricsService.increment({
              stat: "mcp.list_offerings_call",
              tags: {
                version: "v1"
              }
            }), await Hyl(s.span, "list_offerings", this.metricsService, async () => (await this.getMcpClient(t, void 0, e)).listOfferings());
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            z2n(n, i, r);
          }
        }
        async refreshPluginServersAndWait() {
          await this.refreshPluginServers("refresh_plugin_servers_and_wait"), await this.initializeServers("refresh_plugin_servers_and_wait");
        }
        _shouldPreservePriorOfferingsForRefreshResult(t, e, n) {
          if (e.refreshState !== "transient_degraded") return !1;
          const {
            previousTools: i,
            previousPrompts: r,
            previousResources: s
          } = n;
          return (i[t]?.length ?? 0) > 0 || (r[t]?.length ?? 0) > 0 || (s[t]?.length ?? 0) > 0 ? !(e.tools.length > 0 || e.prompts.length > 0 || (e.resources?.length ?? 0) > 0) : !1;
        }
        _isAuthoritativeOfferingsRefreshResult(t) {
          return t.refreshState !== "transient_degraded" && t.refreshState !== "aborted";
        }
        _isAbortedOfferingsRefreshResult(t) {
          return t.refreshState === "aborted";
        }
        _getEffectiveOfferingsForRefreshResult(t, e, n) {
          if (!this._shouldPreservePriorOfferingsForRefreshResult(t, e, n)) return e;
          const {
            previousTools: i,
            previousPrompts: r,
            previousResources: s
          } = n;
          return {
            tools: (i[t] ?? []).map(o => ({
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
            prompts: (r[t] ?? []).map(o => ({
              name: o.name,
              description: o.description,
              parameters: JSON.stringify(o.inputSchema)
            })),
            resources: s[t]?.map(o => ({
              uri: o.uri,
              name: o.name,
              description: o.description,
              mimeType: o.mimeType,
              annotations: o.annotations
            })),
            refreshState: e.refreshState
          };
        }
        async _doRefreshCaches() {
          var t = [];
          try {
            const i = q2n(t, Oy(Yp().withName("mcp.refreshCaches")));
            i.span.setAttribute("mcp.ipc.connection_type", this.environmentService.remoteAuthority ? "remote" : "local");
            const r = performance.now();
            vu("[MCPService] Refreshing tools");
            const s = this.getServers(),
              o = this.toolsCache(),
              a = this.promptsCache(),
              l = this.resourcesCache(),
              c = this.instructionsCache(),
              u = new Set(),
              d = this._getServersToRefresh();
            if (d.length === 0) return;
            vu(`[MCPService] Refreshing caches for ${d.length} servers in parallel`);
            const h = d.map(async w => {
                try {
                  const T = await this._listOfferingsForServer(w.identifier, w);
                  if (T && this._isAbortedOfferingsRefreshResult(T)) return this.metricsService.increment({
                    stat: "mcp.offering_fetch",
                    tags: {
                      version: "v1",
                      result: "aborted"
                    }
                  }), {
                    server: w,
                    result: T,
                    error: null
                  };
                  if (T && this._isAuthoritativeOfferingsRefreshResult(T)) {
                    const I = this.statusCache()[w.identifier],
                      A = (T.tools?.length ?? 0) > 0 || (T.prompts?.length ?? 0) > 0 || (T.resources?.length ?? 0) > 0;
                    this._shouldMutateStatusDuringRefreshCaches(w) && (I?.type === "error" || I?.type === "needsAuth") && A && (vu(`[MCPService] Server ${w.identifier} was in '${I.type}' but listOfferings succeeded with results, recovering to 'connected'`), this.updateServerStatus(w.identifier, {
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
                    server: w,
                    result: T,
                    error: null
                  };
                } catch (T) {
                  const I = T instanceof Error ? T.message : String(T);
                  return z6f(T) ? (vu(`[MCPService] Metadata refresh aborted for server ${w.identifier}; preserving prior status and offerings`), this.metricsService.increment({
                    stat: "mcp.offering_fetch",
                    tags: {
                      version: "v1",
                      result: "aborted"
                    }
                  }), u.add(w.identifier), {
                    server: w,
                    result: null,
                    error: T
                  }) : (tw(`[MCPService] Error refreshing caches for server ${w.identifier}:`, I), this.metricsService.increment({
                    stat: "mcp.offering_fetch",
                    tags: {
                      version: "v1",
                      result: "error"
                    }
                  }), this._shouldMutateStatusDuringRefreshCaches(w) && this.updateServerStatus(w.identifier, {
                    type: "error",
                    error: I
                  }), {
                    server: w,
                    result: null,
                    error: T
                  });
                }
              }),
              p = await Promise.allSettled(h),
              f = {},
              g = {},
              _ = {},
              b = {};
            for (const w of p) {
              if (w.status === "rejected") continue;
              const {
                server: T,
                result: I
              } = w.value;
              if (!I) continue;
              if (this._isAbortedOfferingsRefreshResult(I)) {
                this.logMcpFile("info", `[MCPService] Ignoring aborted metadata refresh for ${T.identifier}; preserving prior status and offerings`), u.add(T.identifier);
                continue;
              }
              const A = this._applyRefreshResultForServer(T, I, {
                previousTools: o,
                previousPrompts: a,
                previousResources: l
              });
              b[T.identifier] = A.offerings, f[T.identifier] = A.tools, A.prompts !== void 0 && (g[T.identifier] = A.prompts), A.resources !== void 0 && (_[T.identifier] = A.resources);
            }
            for (const w of u) o[w] !== void 0 && (f[w] = o[w]), a[w] !== void 0 && (g[w] = a[w]), l[w] !== void 0 && (_[w] = l[w]);
            this.setToolsCache({
              ...o,
              ...f
            }), this.setPromptsCache({
              ...a,
              ...g
            }), this.setResourcesCache({
              ...l,
              ..._
            }), this.mcpWellKnownDetectionService.preResolveServerIcons(s);
            const y = {};
            for (const w of u) {
              const T = c[w];
              T !== void 0 && (y[w] = T);
            }
            const S = d.filter(w => !u.has(w.identifier));
            try {
              const w = S.length > 0 ? await this.getInstructionsForWriting(S) : [];
              for (const T of w) y[T.serverIdentifier] = T.instructions;
              this.metricsService.increment({
                stat: "mcp.instructions_fetch",
                tags: {
                  version: "v1",
                  result: "success"
                }
              });
            } catch (w) {
              this.metricsService.increment({
                stat: "mcp.instructions_fetch",
                tags: {
                  version: "v1",
                  result: "error"
                }
              }), this.logMcpFile("warn", "getInstructionsForWriting failed (continuing with empty instructions):", w), tw("[MCPService] Error fetching instructions for MCP index files:", w);
            }
            this.setInstructionsCache({
              ...c,
              ...y
            });
            for (const w of d) {
              const T = b[w.identifier];
              T && this._maybeRefreshProviderSnapshot(w, T, y[w.identifier]);
            }
            const k = performance.now() - r;
            i.span.setAttribute("mcp.ipc.duration_ms", String(k)), i.span.setAttribute("mcp.ipc.server_count", String(d.length)), this.metricsService.distribution({
              stat: "mcp.ipc.duration_ms",
              value: k,
              tags: {
                name: "refresh_caches",
                outcome: "success",
                server_count: String(d.length)
              }
            }), this.metricsService.increment({
              stat: "mcp.ipc.count",
              tags: {
                name: "refresh_caches",
                outcome: "success"
              }
            });
          } catch (i) {
            var e = i,
              n = !0;
          } finally {
            z2n(t, e, n);
          }
        }
        async statusOfServer(t) {
          const e = this.getServerBlockMessage(t);
          return e !== void 0 ? {
            type: "error",
            error: e
          } : this.isMcpProviderServer(t) ? {
            type: "connected"
          } : this.statusCache()[t.identifier] || {
            type: "disconnected"
          };
        }
        async getAvailableTools() {
          vu("[MCPService] Getting available tools");
          const t = {},
            e = this.toolsCache(),
            n = (r, s) => {
              const o = e[r];
              if (!o?.length) return;
              const a = this.makeToolDisabledChecker(s);
              t[r] = o.filter(l => !a(l.name, l.annotations));
            },
            i = this.getServers();
          for (const r of i) {
            if (this.getServerBlockMessage(r) !== void 0) {
              vu(`[MCPService] Skipping blocked server ${r.identifier}`);
              continue;
            }
            if (!r || !this.isServerEnabled(r) && !this.isMcpProviderServer(r)) {
              vu(`[MCPService] Skipping disabled server ${r.identifier}`);
              continue;
            }
            if (this.isMcpProviderServer(r) && this.shouldSkipBrowserServer(r)) {
              vu(`[MCPService] Skipping browser server ${r.identifier} during getAvailableTools`);
              continue;
            }
            const s = this._getToolsFromDurableSnapshotLast(r);
            if (s !== void 0) {
              this._warnToolsInCacheMissingFromDurableSnapshot(r, e[r.identifier]);
              const o = this.makeToolDisabledChecker(r);
              t[r.identifier] = s.filter(a => !o(a.name, a.annotations));
              continue;
            }
            n(r.identifier, r);
          }
          return vu("[MCPService] Available tools:", Object.values(t).flat().map(r => r.name)), t;
        }
        async getToolsForComposer(t, e) {
          vu("[MCPService] Getting tools for composer");
          const n = Date.now(),
            i = await this.getAvailableTools(),
            r = [],
            s = c => {
              const u = c.meta?.ui?.visibility;
              return !u || u.length === 0 || u.includes("model");
            },
            o = c => {
              if (!t || t === "agent" || t === "plan") return !0;
              if (t === "chat" || t === "edit") return !1;
              const u = this.composerModesService.getMode(t);
              return u ? u?.enabledMcpServers.includes(c) : !0;
            },
            a = e?.browserIntegrationPreference ?? this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode,
            l = mze(a);
          for (const c in i) {
            const u = this.getServers().find(g => g.identifier === c);
            if (!u || !o(c)) continue;
            const d = i[c].filter(s),
              h = u.name;
            if (l === "none" && h === YVt) continue;
            const f = this.isMcpProviderServer(u);
            r.push(...d.map(g => ({
              name: g.name,
              description: g.description,
              parameters: JSON.stringify(g.inputSchema),
              serverName: wKt(h),
              ...(f && g.meta?.transcriptDisplay ? {
                transcriptDisplay: g.meta.transcriptDisplay
              } : {})
            })));
          }
          return this._emitDiscoveryMetrics(Date.now() - n, r.length), r;
        }
        async getInstructionsForComposer(t, e) {
          return this._fetchInstructionsForComposer(t, e);
        }
        async _fetchInstructionsForServerById(t) {
          let e;
          try {
            e = await this.everythingProviderService.waitForCommandEverythingProvider(0, CP.CreateClient);
          } catch {
            return "";
          }
          if (!e) return "";
          const n = new AbortController();
          return ((await SYt(() => e.runCommand(CP.GetInstructions, {
            identifier: t
          }, n.signal), this._getMcpIpcTimeouts().metadataTimeoutMs, `mcp.runCommand.${CP.GetInstructions}`, n))?.instructions ?? "").trim();
        }
        async _getInstructionsForServer(t, e) {
          if (this.isMcpProviderServer(t)) return this.mcpProviderService.getMcpProvider(t.identifier)?.instructions?.trim();
          if (this.statusCache()[t.identifier]?.type === "connected") {
            if (this.metricsService.increment({
              stat: "mcp.get_instructions"
            }), e) {
              const i = new AbortController();
              return ((await SYt(() => e.runCommand(CP.GetInstructions, {
                identifier: t.identifier
              }, i.signal), this._getMcpIpcTimeouts().metadataTimeoutMs, `mcp.runCommand.${CP.GetInstructions}`, i))?.instructions ?? "").trim();
            }
            return this._fetchInstructionsForServerById(t.identifier);
          }
        }
        async _fetchInstructionsForComposer(t, e) {
          vu("[MCPService] Getting instructions for composer");
          const n = this.getServers();
          let i;
          try {
            i = await this.everythingProviderService.waitForCommandEverythingProvider(0, CP.CreateClient);
          } catch {
            return vu("[MCPService] Everything provider not ready yet, returning empty instructions"), [];
          }
          if (!i) return Cle("[MCPService] No everything provider available to fetch instructions"), [];
          const r = l => {
              if (!t || t === "agent" || t === "plan") return !0;
              if (t === "chat" || t === "edit") return !1;
              const c = this.composerModesService.getMode(t);
              return c ? c?.enabledMcpServers.includes(l) : !0;
            },
            s = e?.browserIntegrationPreference ?? this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode,
            o = mze(s),
            a = [];
          for (const l of n) {
            if (!this.isServerEnabled(l) && !this.isMcpProviderServer(l) || !r(l.identifier)) continue;
            const c = l.name,
              u = l.identifier;
            if (!(o === "none" && c === YVt)) try {
              const d = await this._getInstructionsForServer(l, i);
              d && d.length > 0 && a.push({
                serverName: c,
                serverIdentifier: u,
                instructions: d
              });
            } catch (d) {
              Cle(`[MCPService] Error getting instructions for server ${l.identifier}:`, d);
            }
          }
          return a;
        }
        async getInstructionsForWriting(t) {
          let e;
          try {
            e = await this.everythingProviderService.waitForCommandEverythingProvider(0, CP.CreateClient);
          } catch {
            return [];
          }
          if (!e) return [];
          const n = [];
          for (const i of t) {
            if (!this.isServerEnabled(i) && !this.isMcpProviderServer(i) || this.isMcpProviderServer(i) && this.shouldSkipBrowserServer(i)) continue;
            const r = i.identifier;
            try {
              const s = await this._getInstructionsForServer(i, e);
              s && s.length > 0 && n.push({
                serverIdentifier: r,
                instructions: s
              });
            } catch (s) {
              Cle(`[MCPService] Error getting instructions for server ${i.identifier}:`, s);
            }
          }
          return n;
        }
        _snapshotContainsTool(t, e) {
          return t?.tools.some(n => n.name === e) ?? !1;
        }
        _getLogicalToolFailure(t) {
          if (!t || typeof t != "object" || !("isError" in t) || t.isError !== !0) return {
            isLogicalError: !1
          };
          let e;
          if ("content" in t && Array.isArray(t.content)) {
            const n = [];
            for (const i of t.content) !i || typeof i != "object" || "type" in i && i.type === "text" && "text" in i && typeof i.text == "string" && n.push(i.text);
            n.length > 0 && (e = n.join(`
`).slice(0, 1e3));
          }
          return {
            isLogicalError: !0,
            logicalErrorMessage: e
          };
        }
        _summarizeServerIdentifiers(t) {
          const e = Array.from(new Set(t));
          if (e.length === 0) return;
          const n = e.slice(0, 5).join(",");
          return e.length > 5 ? `${n},...(${e.length} total)` : n;
        }
        _getToolCallFailureContextMetadata(t) {
          try {
            const e = this.getServers(),
              n = t.server ?? (t.requestedServerIdentifier ? e.find(u => u.identifier === t.requestedServerIdentifier) : void 0),
              i = n ? this.statusCache()[n.identifier] : t.requestedServerIdentifier ? this.statusCache()[t.requestedServerIdentifier] : void 0,
              r = n ? this._durableSnapshots.get(n.identifier) : void 0,
              s = n ? this.getResolvedMcpSnapshot(n.identifier) : void 0,
              o = Object.entries(this.toolsCache()).filter(([, u]) => u.some(d => d.name === t.toolName)).map(([u]) => u),
              a = Array.from(this._durableSnapshots.values()).filter(u => this._snapshotContainsTool(u, t.toolName)).map(u => u.serverIdentifier),
              l = this.getResolvedMcpSnapshots().filter(u => this._snapshotContainsTool(u, t.toolName)).map(u => u.serverIdentifier),
              c = {
                failureKind: t.failureKind,
                toolName: t.toolName,
                toolCallId: t.toolCallId,
                requestedServerIdentifier: t.requestedServerIdentifier,
                logicalErrorMessage: t.logicalErrorMessage,
                snapshotPushEnabled: !0,
                toolCallConnectionType: this.environmentService.remoteAuthority ? "remote_ssh" : "local",
                hasRemoteAuthority: !!this.environmentService.remoteAuthority,
                browserConnectionMode: mze(this.reactiveStorageService.applicationUserPersistentStorage.lastBrowserConnectionMode),
                registeredServerCount: e.length,
                enabledServerCount: e.filter(u => this.isServerEnabled(u)).length,
                matchingToolsCacheServerCount: o.length,
                matchingRawSnapshotServerCount: a.length,
                matchingResolvedSnapshotServerCount: l.length,
                matchingToolsCacheServers: this._summarizeServerIdentifiers(o),
                matchingRawSnapshotServers: this._summarizeServerIdentifiers(a),
                matchingResolvedSnapshotServers: this._summarizeServerIdentifiers(l)
              };
            return n && Object.assign(c, {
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
              toolDisabledState: this.isToolDisabled(n, t.toolName) ?? "enabled",
              toolPresentInToolsCache: (this.toolsCache()[n.identifier] ?? []).some(u => u.name === t.toolName),
              latestSnapshotPresent: !!r,
              latestSnapshotEpoch: r?.snapshotEpoch,
              latestSnapshotRevision: r?.snapshotRevision,
              latestSnapshotGeneration: r?.snapshotGeneration,
              latestSnapshotStatus: r?.status,
              latestSnapshotToolCount: r?.tools.length,
              latestSnapshotPromptCount: r?.prompts.length,
              latestSnapshotResourceCount: r?.resources.length,
              latestSnapshotHasInstructions: r?.instructions !== void 0,
              latestSnapshotHasRequestedTool: this._snapshotContainsTool(r, t.toolName),
              resolvedSnapshotPresent: !!s,
              resolvedSnapshotStatus: s?.status,
              resolvedSnapshotToolCount: s?.tools.length,
              resolvedSnapshotHasRequestedTool: this._snapshotContainsTool(s, t.toolName)
            }), {
              mcpErrorMeta: c
            };
          } catch (e) {
            return {
              mcpErrorMeta: {
                toolName: t.toolName,
                toolCallId: t.toolCallId,
                requestedServerIdentifier: t.requestedServerIdentifier,
                failureKind: t.failureKind,
                logicalErrorMessage: t.logicalErrorMessage,
                failureContextBuildErrorMessage: e instanceof Error ? e.message : String(e)
              }
            };
          }
        }