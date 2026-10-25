async function fu(e, t, r = {}) {
        const {
            projectDir: n,
            notesSessionId: s,
            metaAgentNotesEnabled: o,
            getSmartModeClassifierAutoModeEnabled: i,
            devForceNextSmartModeClassifierBlockToken: a,
            isWorkingDirHomeDir: c,
            getSandboxEnabled: l,
            getSandboxSupported: u,
            getNetworkAllowlistInfo: d,
            userTerminalHint: p,
            artifactsFolder: m,
            secretRedactionEnabled: h,
            getComputerUseSupported: f,
            getMockPromptTime: g
          } = r,
          y = `${fe.platform()} ${fe.release()}`,
          w = (0, P.G6)(p),
          v = g?.(),
          _ = (() => {
            try {
              return new Intl.DateTimeFormat().resolvedOptions().timeZone ?? void 0;
            } catch {
              return;
            }
          })(),
          b = n,
          S = n ? `${n}/terminals` : void 0,
          k = n && !0 !== o ? `${n}/agent-notes/shared` : void 0,
          x = n && s ? `${n}/agent-notes/${s}` : void 0,
          E = n ? `${n}/agent-transcripts` : void 0,
          I = !!l && l(),
          T = u?.(),
          C = i?.();
        let A;
        if (d) try {
          A = await d();
        } catch {
          A = void 0;
        }
        return new ru.GE({
          osVersion: y,
          workspacePaths: t,
          shell: w,
          sandboxEnabled: I,
          projectFolder: b,
          terminalsFolder: S,
          agentSharedNotesFolder: k,
          agentConversationNotesFolder: x,
          agentTranscriptsFolder: E,
          timeZone: _,
          processWorkingDirectory: process.cwd(),
          artifactsFolder: m,
          ...(void 0 !== C && {
            smartModeClassifierAutoModeEnabled: C
          }),
          ...(void 0 !== a && {
            devForceNextSmartModeClassifierBlockToken: a
          }),
          ...(void 0 !== v && {
            devMockPromptTime: jn.Timestamp.fromDate(v)
          }),
          ...(void 0 !== h && {
            secretRedactionEnabled: h
          }),
          ...(void 0 !== T && {
            sandboxSupported: T
          }),
          ...(void 0 !== A?.hasDefaults && {
            sandboxNetworkHasDefaults: A.hasDefaults
          }),
          ...(A?.explicitEntries && A.explicitEntries.length > 0 && {
            sandboxNetworkExplicitAllowlist: A.explicitEntries
          }),
          ...(void 0 !== f && {
            computerUseSupported: f()
          }),
          ...(void 0 !== c && {
            isWorkingDirHomeDir: c
          })
        });
      }
      const gu = {
        type: "object",
        properties: {},
        additionalProperties: !1
      };
      function yu(e, t) {
        return {
          tools: (!0 === t?.internalBrowserProvidersOnly ? e.servers.filter(e => d.rFE.has(e.serverIdentifier)) : e.servers).flatMap(e => e.tools).map(e => new Os.gd({
            name: e.name,
            providerIdentifier: e.providerIdentifier,
            toolName: e.toolName,
            description: e.description,
            ...(!0 === t?.inputSchemaJson ? {
              inputSchemaJson: void 0 === e.inputSchema ? void 0 : JSON.stringify(e.inputSchema)
            } : {
              inputSchema: e.inputSchema ? jn.Value.fromJson(e.inputSchema) : void 0
            })
          })),
          mcpInstructions: e.servers.flatMap(e => e.instructions)
        };
      }
      function wu(e, t) {
        const r = !0 === t?.slimDescriptors,
          n = e.servers.map(e => {
            const n = e.instructions.map(e => e.instructions).filter(Boolean).join("\n"),
              s = e.tools.map(e => new Os.E$({
                toolName: e.toolName,
                ...(0, to.hT)(e.annotations),
                ...(r ? {} : {
                  description: e.description,
                  ...(!0 === t?.inputSchemaJson ? {
                    inputSchemaJson: void 0 === e.inputSchema ? void 0 : JSON.stringify(e.inputSchema)
                  } : {
                    inputSchema: void 0 !== e.inputSchema ? jn.Value.fromJson(e.inputSchema) : void 0
                  })
                })
              }));
            return !(0, d.N1y)(e.serverIdentifier) || !0 !== t?.alwaysExposeVirtualMcpAuthTool && "needsAuth" !== e.status || s.some(e => e.toolName === vo) || s.push(new Os.E$({
              toolName: vo,
              ...(r ? {} : {
                description: _o,
                ...(!0 === t?.inputSchemaJson ? {
                  inputSchemaJson: JSON.stringify(gu)
                } : {
                  inputSchema: jn.Value.fromJson(gu)
                })
              })
            })), new Os.UC({
              serverIdentifier: e.serverIdentifier,
              serverName: e.serverName,
              plugin: e.plugin,
              marketplace: e.marketplace,
              pluginDbId: e.pluginId,
              marketplaceId: e.marketplaceId,
              serverUseInstructions: n || void 0,
              tools: s
            });
          });
        return new Os.U_({
          enabled: !0,
          mcpDescriptors: n
        });
      }
      function vu(e) {
        const t = e?.trim();
        return t || void 0;
      }
      function _u(e, t) {
        const r = function (e) {
          return vu(e.serverIdentifier);
        }(e);
        if (r) return r;
        const n = vu(e.serverName);
        return n ? t.get(n) ?? n : void 0;
      }
      function bu(e, t, r) {
        const n = new Map();
        for (const t of e) n.has(t.providerIdentifier) || n.set(t.providerIdentifier, t.clientKey);
        const s = t.map(e => _u(e, n)).filter(e => Boolean(e));
        return {
          servers: [...new Set([...e.map(e => e.clientKey), ...s, ...Array.from(r?.entries() ?? []).filter(([, e]) => "connected" !== e.status).map(([e]) => e)])].map(s => {
            const o = e.filter(e => e.clientKey === s);
            return {
              serverName: o[0]?.providerIdentifier ?? s,
              serverIdentifier: s,
              plugin: o[0]?.plugin,
              marketplace: o[0]?.marketplace,
              tools: o,
              instructions: t.filter(e => _u(e, n) === s),
              status: r?.get(s)?.status,
              errorMessage: r?.get(s)?.errorMessage
            };
          })
        };
      }
      async function Su(e, t) {
        const r = await t.getClients(e).catch(t => (uu.warn(e, "Error fetching MCP clients", {
            error: t
          }), {})),
          n = await Promise.all(Object.entries(r).map(async ([t, r]) => {
            const n = await r.getState(e).catch(() => ({
              kind: "error",
              message: "Failed to fetch MCP client state"
            }));
            return [t, {
              status: (0, d.Lxn)(n),
              errorMessage: "error" === n.kind && void 0 !== n.message ? n.message : void 0
            }];
          }));
        return new Map(n);
      }
      class ku {
        constructor(e) {
          this.mcpLease = e;
        }
        async getState(e) {
          const [t, r] = await Promise.all([this.mcpLease.getTools(e).catch(t => (uu.warn(e, "Error fetching MCP tools", {
            error: t
          }), [])), this.mcpLease.getInstructions(e).catch(t => (uu.warn(e, "Error fetching MCP instructions", {
            error: t
          }), []))]);
          return bu(t, r, await Su(e, this.mcpLease));
        }
      }
      class xu {
        constructor(e) {
          this.mcpLease = e, this.pendingRefreshRequested = !1, this.nextRefreshId = 0, this.disposed = !1, this.listeners = new Set();
          const t = this.mcpLease.onDidChange(e => {
            this.onLeaseChanged(e);
          });
          this.disposeSubscription = () => t.dispose(), this.onLeaseChanged(void 0);
        }
        startRefresh(e) {
          const t = {
            id: ++this.nextRefreshId,
            promise: this.computeState(e)
          };
          return this.currentRefresh = t, t.promise.then(e => {
            this.disposed || this.currentRefresh?.id !== t.id || (this.cachedState = e, this.currentRefresh = void 0, this.emitChange(), this.pendingRefreshRequested && (this.pendingRefreshRequested = !1, this.startRefresh((0, ge.q6)())));
          }, e => {
            this.currentRefresh?.id === t.id && (this.currentRefresh = void 0, !this.disposed && this.pendingRefreshRequested && (this.pendingRefreshRequested = !1, this.startRefresh((0, ge.q6)())));
          }), t.promise;
        }
        onDidChange(e) {
          return this.listeners.add(e), {
            dispose: () => {
              this.listeners.delete(e);
            }
          };
        }
        emitChange() {
          for (const e of this.listeners) try {
            e();
          } catch (e) {
            console.error("Error in MCP state change listener:", e);
          }
        }
        onLeaseChanged(e) {
          const t = (0, ge.q6)();
          void 0 === this.currentRefresh ? this.startRefresh(t) : this.pendingRefreshRequested = !0;
        }
        async awaitRefreshResultBounded(e) {
          try {
            return await Promise.race([e, new Promise(e => setTimeout(() => e(void 0), 150))]);
          } catch {
            return;
          }
        }
        async refreshNow(e) {
          const t = this.demandRefresh;
          if (void 0 !== t) {
            try {
              await t;
            } catch {}
            return;
          }
          const r = this.runDemandRefresh(e);
          this.demandRefresh = r;
          try {
            await r;
          } finally {
            this.demandRefresh === r && (this.demandRefresh = void 0);
          }
        }
        async runDemandRefresh(e) {
          const t = this.currentRefresh;
          if (void 0 !== t) try {
            await t.promise;
          } catch {}
          if (this.disposed) return;
          const r = this.currentRefresh;
          if (void 0 === r || r.id === t?.id) {
            this.pendingRefreshRequested = !1;
            try {
              await this.startRefresh(e);
            } catch {}
          } else try {
            await r.promise;
          } catch {}
        }
        async getState(e) {
          if (this.disposed) throw new Error("ObservableMcpStateAccessor has been disposed");
          if (void 0 !== this.cachedState) return this.cachedState;
          const t = this.currentRefresh;
          if (t) {
            const e = await this.awaitRefreshResultBounded(t.promise);
            if (void 0 !== e) return e;
            if (void 0 !== this.cachedState) return this.cachedState;
            if (this.currentRefresh?.id === t.id) return {
              servers: []
            };
          }
          const r = this.startRefresh(e),
            n = await this.awaitRefreshResultBounded(r);
          return void 0 !== n ? n : void 0 !== this.cachedState ? this.cachedState : {
            servers: []
          };
        }
        async computeState(e) {
          const [t, r] = await Promise.all([this.mcpLease.getTools(e).catch(e => (console.error("Error fetching MCP tools:", e), [])), this.mcpLease.getInstructions(e).catch(e => (console.error("Error fetching MCP instructions:", e), []))]);
          return bu(t, r, await Su(e, this.mcpLease));
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.disposeSubscription(), this.listeners.clear(), this.cachedState = void 0, this.currentRefresh = void 0);
        }
      }
      function Eu(e) {
        return new Zs._W({
          result: {
            case: "success",
            value: new Zs.pv({
              servers: e.servers.map(e => new Zs.XE({
                serverName: e.serverName,
                serverIdentifier: e.serverIdentifier,
                plugin: e.plugin,
                marketplace: e.marketplace,
                tools: e.tools.map(e => new Os.gd({
                  name: e.name,
                  providerIdentifier: e.providerIdentifier,
                  toolName: e.toolName,
                  description: e.description,
                  inputSchema: e.inputSchema ? jn.Value.fromJson(e.inputSchema) : void 0,
                  metaJson: (0, d.Qw5)(e._meta),
                  ...(0, to.hT)(e.annotations)
                })),
                instructions: e.instructions,
                status: e.status,
                errorMessage: e.errorMessage
              }))
            })
          }
        });
      }
      class Iu {
        constructor(e, t, r) {
          this.mcpStateAccessor = e, this.ensureMcpServersLoaded = t, this.options = r;
        }
        async execute(e, t) {
          try {
            await this.ensureMcpServersLoaded?.(e, t.serverIdentifiers, {
              wait: !t.kickOnly
            });
          } catch {}
          t.refreshPolicy !== Zs.ew.FORCE_IF_MISSING && t.refreshPolicy !== Zs.ew.FORCE || (await this.mcpStateAccessor.refreshNow?.(e));
          const r = await this.mcpStateAccessor.getState(e);
          if (!0 === this.options?.filterToRequestedServers && t.serverIdentifiers.length > 0) {
            const e = new Set(t.serverIdentifiers),
              n = r.servers.filter(t => e.has(t.serverIdentifier));
            if (n.length > 0) return Eu({
              ...r,
              servers: n
            });
          }
          return Eu(r);
        }
      }
      class Tu {
        constructor(e, t, r, n, s, o, i, a, c = {}) {
          this.cursorRulesService = e, this.cloudRulesService = t, this.subagentsService = r, this.repositoryProvider = n, this.grepProvider = s, this.mcpStateAccessor = o, this.gitExecutor = i, this.workspacePaths = a, this.cachedWorkspaces = new Map(), this.inFlightWorkspaceWarms = new Map();
          const {
            projectDir: l,
            getSmartModeClassifierAutoModeEnabled: u,
            getAdminCommandDenylist: d,
            devForceNextSmartModeClassifierBlockToken: p,
            isWorkingDirHomeDir: m,
            createFileWatcher: h,
            getSandboxEnabled: f,
            getSandboxSupported: g,
            getNetworkAllowlistInfo: y,
            userTerminalHint: w,
            getMcpFileSystemOptions: v,
            mcpMetaToolEnabled: _,
            mcpMetaToolSlimDescriptors: b,
            mcpInputSchemaJson: S,
            alwaysExposeVirtualMcpAuthTool: k,
            getArtifactsFolder: x,
            secretRedactionEnabled: E,
            attributionConfigProvider: I,
            isAttributionDisabledByAdmin: T,
            getAgentSkills: C,
            additionalRules: P,
            getComputerUseSupported: A,
            getMockPromptTime: R
          } = c;
          this.projectDir = l, this.isWorkingDirHomeDir = m, this.getSandboxEnabled = f, this.getSandboxSupported = g, this.getNetworkAllowlistInfo = y, this.getSmartModeClassifierAutoModeEnabled = u, this.getAdminCommandDenylist = d, this.devForceNextSmartModeClassifierBlockToken = p, this.getMockPromptTime = R, this.userTerminalHint = w, this.getMcpFileSystemOptions = v, this.mcpMetaToolEnabled = _ ?? !1, this.mcpMetaToolSlimDescriptors = b ?? !1, this.mcpInputSchemaJson = S ?? !1, this.alwaysExposeVirtualMcpAuthTool = k ?? !1, this.getArtifactsFolder = x, this.secretRedactionEnabled = E, this.attributionConfigProvider = I, this.isAttributionDisabledByAdmin = T, this.getAgentSkills = C, this.additionalRules = P ?? [], this.getComputerUseSupported = A, this.reduceContextHotPath = c.reduceContextHotPath ?? !1, this.warmWorkspaceCaches(), this.rebuildGlobalCache(), void 0 !== h && (this.fileWatcher = h(), this.fileWatcher.onDidChange(e => {
            this.onWorkspacePathChanged(e);
          }), this.fileWatcher.onDidCreate(e => {
            this.onWorkspacePathChanged(e);
          }), this.fileWatcher.onDidDelete(e => {
            this.onWorkspacePathChanged(e);
          }));
        }
        onWorkspacePathChanged(e) {
          this.rebuildAllCaches();
        }
        getWorkspaceCache(e) {
          return this.cachedWorkspaces.get(e);
        }
        warmWorkspaceCaches() {
          const e = (0, ge.q6)();
          Promise.all(this.workspacePaths.map(t => this.ensureWorkspaceCacheWarm(e, t)));
        }
        ensureWorkspaceCacheWarm(e, t) {
          if (this.cachedWorkspaces.has(t)) return Promise.resolve();
          const r = this.inFlightWorkspaceWarms.get(t);
          if (void 0 !== r) return r;
          const n = this.warmWorkspaceCache(e, t).finally(() => {
            this.inFlightWorkspaceWarms.delete(t);
          });
          return this.inFlightWorkspaceWarms.set(t, n), n;
        }
        async warmWorkspaceCache(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = cu(r, (0, I.VI)(e.withName("LocalRequestContextExecutor.warmWorkspaceCache")), !1),
              s = await async function (e, t, r) {
                try {
                  return (await t.exec(e, r, ["rev-parse", "--show-toplevel"], {
                    caller: "getGitRepoPathForWorkspacePath"
                  })).stdout.trim();
                } catch {
                  return null;
                }
              }(n.ctx, this.gitExecutor, t),
              o = s ? await $e(n.ctx, this.gitExecutor, s) : void 0,
              i = {
                repoPath: s ?? void 0,
                remoteUrl: void 0 !== o ? je(o) : void 0
              };
            this.cachedWorkspaces.set(t, i);
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            lu(r);
          }
        }
        rebuildAllCaches() {
          this.cacheDebounceTimeout && clearTimeout(this.cacheDebounceTimeout), this.cacheDebounceTimeout = setTimeout(() => {
            this.cacheDebounceTimeout = void 0, this.rebuildGlobalCache();
          }, 5e3);
        }
        invalidateGlobalCache() {
          this.globalCache = void 0, this.lastGoodGlobalCache = void 0, this.globalCacheTraceId = void 0;
        }
        rebuildGlobalCache() {
          const e = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const t = (0, ge.q6)(),
              r = cu(e, (0, I.VI)(t.withName("LocalRequestContextExecutor.rebuildGlobalCache")), !1);
            this.globalCacheTraceId = r.span.spanContext().traceId;
            const n = this.computeGlobalCache(r.ctx);
            return this.globalCache = n, this.reduceContextHotPath && n.then(e => {
              this.globalCache === n && (this.lastGoodGlobalCache = e);
            }, () => {
              this.globalCache === n && (this.globalCache = void 0);
            }), n;
          } catch (t) {
            e.error = t, e.hasError = !0;
          } finally {
            lu(e);
          }
        }
        async computeGlobalCache(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = cu(t, (0, I.VI)(e.withName("LocalRequestContextExecutor.computeGlobalCache")), !1),
              n = AbortSignal.timeout(1e3),
              s = performance.now(),
              o = {},
              i = (e, t) => {
                const r = performance.now();
                return t.finally(() => {
                  o[e] = Math.round(performance.now() - r);
                });
              },
              [a, c, l, u] = await Promise.all([i("cursorRules", this.cursorRulesService.getAllCursorRules(r.ctx)), i("cloudRule", this.cloudRulesService ? this.cloudRulesService.getCloudRule(r.ctx) : Promise.resolve(null)), i("codebaseRef", this.repositoryProvider.getCodebaseReference(r.ctx, n).catch(() => {})), i("subagents", this.subagentsService ? this.subagentsService.getAllSubagents().catch(() => []) : Promise.resolve([]))]),
              d = Math.round(performance.now() - s);
            d > 1e3 && uu.warn(r.ctx, "computeGlobalCache: slow", {
              totalMs: d,
              ...o,
              ruleCount: a.length
            });
            return {
              rules: [...this.additionalRules, ...a],
              cloudRule: c,
              codebaseReference: l,
              customSubagents: u
            };
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            lu(t);
          }
        }
        dispose() {
          this.cacheDebounceTimeout && (clearTimeout(this.cacheDebounceTimeout), this.cacheDebounceTimeout = void 0), this.fileWatcher && (this.fileWatcher.dispose(), this.fileWatcher = void 0), this.globalCache = void 0, this.lastGoodGlobalCache = void 0;
        }
        async collectWorkspaceCaches(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = cu(r, (0, I.VI)(e.withName("LocalRequestContextExecutor.collectWorkspaceCaches")), !1);
            let s;
            if (this.grepProvider.getTrackedState) try {
              s = await this.grepProvider.getTrackedState(this.workspacePaths);
            } catch {
              s = void 0;
            }
            let o = !0;
            const i = (await Promise.all(this.workspacePaths.map(async e => {
              let r = this.getWorkspaceCache(e);
              if (void 0 === r) {
                if (!t.waitForWorkspaceCache) return o = !1, void this.ensureWorkspaceCacheWarm(n.ctx, e);
                if (await this.ensureWorkspaceCacheWarm(n.ctx, e), r = this.getWorkspaceCache(e), void 0 === r) return void (o = !1);
              }
              const i = s?.[e];
              if (void 0 !== i) return new ru.DS({
                path: r.repoPath,
                status: i.gitStatus,
                branchName: i.gitBranchName,
                remoteUrl: r.remoteUrl,
                isOriginBacked: (0, Ue.a8)(r.remoteUrl)
              });
              if (void 0 === r.repoPath) return;
              const {
                status: a,
                branchName: c
              } = await async function (e, t, r, n) {
                const s = e => {
                    let t;
                    const r = new Promise(e => {
                      t = setTimeout(() => {
                        e(void 0);
                      }, n);
                    });
                    return Promise.race([e.catch(() => {}), r]).finally(() => {
                      void 0 !== t && clearTimeout(t);
                    });
                  },
                  [o, i] = await Promise.all([s(du(e, t, r, n)), s(pu(e, t, r, n))]);
                return {
                  status: o,
                  branchName: i
                };
              }(n.ctx, this.gitExecutor, r.repoPath, 3e3);
              return new ru.DS({
                path: r.repoPath,
                status: a,
                branchName: c,
                remoteUrl: r.remoteUrl,
                isOriginBacked: (0, Ue.a8)(r.remoteUrl)
              });
            }))).filter(e => void 0 !== e);
            return {
              gitRepos: i,
              gitRepoInfoComplete: o
            };
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            lu(r);
          }
        }
        async computeCachedRequestContext(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = cu(r, (0, I.VI)(e.withName("LocalRequestContextExecutor.computeCachedRequestContext")), !1),
              s = this.projectDir,
              o = async () => {
                const e = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const t = cu(e, (0, I.VI)(n.ctx.withName("LocalRequestContextExecutor.computeCachedRequestContext.getGlobalData")), !1);
                  if (this.globalCacheTraceId && t.span.setAttribute("cacheTraceId", this.globalCacheTraceId), !this.reduceContextHotPath) {
                    if (void 0 === this.globalCache) {
                      const e = this.computeGlobalCache(n.ctx);
                      this.globalCache = e, e.catch(() => {
                        this.globalCache === e && (this.globalCache = void 0);
                      });
                    }
                    return this.globalCache;
                  }
                  return void 0 !== this.lastGoodGlobalCache ? this.lastGoodGlobalCache : this.globalCache ?? this.rebuildGlobalCache();
                } catch (t) {
                  e.error = t, e.hasError = !0;
                } finally {
                  lu(e);
                }
              },
              i = performance.now(),
              a = {},
              c = (e, t) => {
                const r = performance.now();
                return t.finally(() => {
                  a[e] = Math.round(performance.now() - r);
                });
              },
              [l, u, d, {
                gitRepos: p,
                gitRepoInfoComplete: m
              }, h, f, g, y, w, v] = await Promise.all([c("globalCache", o()), c("mcpState", this.mcpStateAccessor.getState(n.ctx)), c("env", fu(n.ctx, this.workspacePaths, {
                projectDir: s,
                notesSessionId: t.notesSessionId,
                metaAgentNotesEnabled: !1,
                getSmartModeClassifierAutoModeEnabled: this.getSmartModeClassifierAutoModeEnabled,
                devForceNextSmartModeClassifierBlockToken: this.devForceNextSmartModeClassifierBlockToken,
                getMockPromptTime: this.getMockPromptTime,
                isWorkingDirHomeDir: this.isWorkingDirHomeDir,
                getSandboxEnabled: this.getSandboxEnabled,
                getSandboxSupported: this.getSandboxSupported,
                getNetworkAllowlistInfo: this.getNetworkAllowlistInfo,
                userTerminalHint: this.userTerminalHint,
                artifactsFolder: this.getArtifactsFolder?.(n.ctx),
                secretRedactionEnabled: this.secretRedactionEnabled,
                getComputerUseSupported: this.getComputerUseSupported
              })), c("git", this.collectWorkspaceCaches(n.ctx, {
                waitForWorkspaceCache: !0 === t.waitForWorkspaceCache
              })), c("conversationNotes", s && t.notesSessionId ? iu(s, t.notesSessionId) : Promise.resolve(void 0)), c("sharedNotes", s ? au(s) : Promise.resolve(void 0)), c("mcpFileSystemOptions", this.getMcpFileSystemOptions ? this.getMcpFileSystemOptions(n.ctx, {
                timeoutMs: 3e3
              }) : Promise.resolve(void 0)), c("attribution", this.isAttributionDisabledByAdmin ? this.isAttributionDisabledByAdmin().catch(() => !0) : Promise.resolve(!1)), c("agentSkills", this.getAgentSkills ? this.getAgentSkills(n.ctx) : Promise.resolve([])), c("adminCommandDenylist", this.getAdminCommandDenylist ? this.getAdminCommandDenylist() : Promise.resolve(void 0))]),
              _ = performance.now() - i;
            for (const [e, t] of Object.entries(a)) n.span.setAttribute(`requestContext.timing.${e}Ms`, t);
            n.span.setAttribute("requestContext.timing.totalMs", Math.round(_)), _ > 1e3 && uu.warn(n.ctx, "computeCachedRequestContext: slow parallel data collection", {
              durationMs: Math.round(_),
              ...a
            });
            const b = this.mcpMetaToolEnabled ? wu(u, {
                alwaysExposeVirtualMcpAuthTool: this.alwaysExposeVirtualMcpAuthTool,
                slimDescriptors: this.mcpMetaToolSlimDescriptors,
                inputSchemaJson: this.mcpInputSchemaJson
              }) : void 0,
              S = this.attributionConfigProvider?.get(),
              k = !y && (S?.attribution?.attributeCommitsToAgent ?? !0),
              x = !y && (S?.attribution?.attributePRsToAgent ?? !0),
              E = new ru.bb({
                rules: l.rules,
                env: d,
                gitRepos: p,
                gitRepoInfoComplete: m,
                repositoryInfo: l.codebaseReference ? [{
                  relativeWorkspacePath: l.codebaseReference.relativeWorkspacePath,
                  repoName: l.codebaseReference.repoName,
                  repoOwner: l.codebaseReference.repoOwner,
                  isTracked: l.codebaseReference.isTracked,
                  isLocal: l.codebaseReference.isLocal,
                  orthogonalTransformSeed: l.codebaseReference.orthogonalTransformSeed,
                  pathEncryptionKey: l.codebaseReference.pathEncryptionKey
                }] : [],
                ...yu(u, {
                  internalBrowserProvidersOnly: this.mcpMetaToolEnabled && this.mcpMetaToolSlimDescriptors,
                  inputSchemaJson: this.mcpInputSchemaJson
                }),
                conversationNotesListing: h,
                sharedNotesListing: f,
                customSubagents: l.customSubagents,
                mcpFileSystemOptions: g,
                mcpMetaToolOptions: b,
                supportsMcpAuth: !0,
                commitAttributionMessage: k ? "enabled" : void 0,
                prAttributionMessage: x ? "enabled" : void 0,
                agentSkills: w,
                adminCommandDenylist: v?.rules ?? []
              });
            return null !== l.cloudRule && void 0 !== l.cloudRule && (E.cloudRule = l.cloudRule), E;
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            lu(r);
          }
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = cu(r, (0, I.VI)(e.withName("LocalRequestContextExecutor.execute")), !1);
            n.span.setAttribute("enableCaching", void 0 !== this.fileWatcher), n.span.setAttribute("hasGlobalCache", !!this.globalCache);
            try {
              const e = await this.computeCachedRequestContext(n.ctx, t);
              return new ru._G({
                result: {
                  case: "success",
                  value: new ru.yW({
                    requestContext: e
                  })
                }
              });
            } catch (e) {
              return n.span.recordException(e), new ru._G({
                result: {
                  case: "error",
                  value: new ru.nf({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              });
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            lu(r);
          }
        }
      }
      function Cu(e) {
        return 0 !== e.timeout ? e.timeout : e.isBackground || e.timeoutBehavior === C._d.BACKGROUND || void 0 !== e.hardTimeout && e.hardTimeout > 0 ? 0 : 3e4;
      }
      var Pu = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Au = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });