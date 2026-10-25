class vu {
      constructor(e, t, r, n, s, o) {
        this.factory = e, this.teamSettingsService = t, this.createTerminalExecutor = r, this.workspacePaths = n, this.loggerBackend = s, this.metricsBackend = o, this.sessions = new Map(), this.sessionConflictNoticeKeys = new Map(), this.sessionComposerIds = new Map(), this.localRunsWithLiveShells = new Set();
      }
      invalidateTeamSettingsCache() {
        this.teamSettingsService.invalidateCache();
      }
      async spawn(e, t) {
        const r = t.cwd ?? this.workspacePaths[0] ?? ho.homedir(),
          n = this.createTerminalExecutor().clone(r);
        try {
          const t = (0, f.q6)().with(g._O, this.loggerBackend).with($.Fm, this.metricsBackend),
            s = await n.execute(t, e, {
              workingDirectory: r,
              env: {
                CURSOR_AGENT: "1"
              }
            });
          let o = "",
            i = "",
            a = 0,
            c = 0,
            l = 0;
          for await (const e of s) if ("stdout" === e.type) {
            const t = e.data.toString("utf8");
            a += t.length, o.length < hu && (o += t.slice(0, hu - o.length));
          } else if ("stderr" === e.type) {
            const t = e.data.toString("utf8");
            c += t.length, i.length < hu && (i += t.slice(0, hu - i.length));
          } else "exit" === e.type && (l = e.code ?? 0);
          return {
            stdout: fu(o, a),
            stderr: fu(i, c),
            code: l
          };
        } catch (e) {
          const t = e.message ?? String(e);
          return {
            stdout: "",
            stderr: fu(t, t.length),
            code: e.exitCode ?? 1
          };
        }
      }
      createSession(e, t, r, n, s, o) {
        const i = crypto.randomUUID(),
          {
            manager: a,
            baseResources: c,
            unsubscribe: l,
            terminalExecutor: u
          } = this.factory.createSessionExecManager(i, e, t, r, n.workspacePaths, n.worktreeMainPath, s, o, n.isGlassRoot),
          d = this.loggerBackend,
          p = this.metricsBackend,
          m = this.factory,
          y = this.sessions,
          w = new Set();
        this.sessionConflictNoticeKeys.set(i, w), m.stampConflictNoticeFloor(i);
        const v = {
          createStream(e, t, r) {
            const n = e.conversationId?.trim();
            void 0 !== n && n.length > 0 && (m.inheritConflictNoticeFloor({
              fromKey: i,
              toKey: n
            }), w.has(n) || (w.add(n), m.acquireConflictNoticeKey(n)), m.bindConflictNoticeConversation({
              sessionKey: i,
              conversationId: n
            }), m.claimConflictNoticeKey(n));
            return async function* () {
              var n,
                s,
                o,
                i,
                c,
                l,
                u = [];
              try {
                const n = ru.Ye.fromBinary(t);
                let s, o;
                if (n.spanContext) {
                  const e = n.spanContext;
                  s = (0, h.V5)({
                    traceId: e.traceId,
                    spanId: e.spanId,
                    traceFlags: e.traceFlags ?? 1
                  }, "exec.handle").with(g._O, d).with($.Fm, p), o = (0, h.fU)(s);
                } else s = (0, f.q6)().with(g._O, d).with($.Fm, p);
                s = s.with(te, e), e.requestId && (s = (0, h.Mf)(s, "requestId", e.requestId)), e.composerId && (s = (0, h.Mf)(s, "composerId", e.composerId));
                const [i, c] = s.withCancel();
                r.aborted ? c() : r.addEventListener("abort", () => {
                  c();
                }, {
                  once: !0
                });
                au(u, o ? new h.r2(i, o) : void 0);
                const l = au(u, (0, h.VI)(i.withName("controlledExecManager.handle"))),
                  m = a.handle(l.ctx, n);
                for await (const e of m) {
                  const t = (() => {
                      if (e instanceof ru.yT) return "M";
                      if (e instanceof ru.$Y) return "C";
                      throw new Error("Invalid message type");
                    })(),
                    r = e.toBinary(),
                    n = new Uint8Array(r.length + 1);
                  n[0] = t.charCodeAt(0), n.set(r, 1), yield n;
                }
              } catch (e) {
                var m = e,
                  y = !0;
              } finally {
                n = u, s = m, o = y, i = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r, n) {
                  return (n = Error(r)).name = "SuppressedError", n.error = e, n.suppressed = t, n;
                }, c = e => s = o ? new i(e, s, "An error was suppressed during disposal") : (o = !0, e), (l = e => {
                  for (; e = n.pop();) try {
                    var t = e[1] && e[1].call(e[2]);
                    if (e[0]) return Promise.resolve(t).then(l, e => (c(e), l()));
                  } catch (e) {
                    c(e);
                  }
                  if (o) throw s;
                })();
              }
            }();
          },
          dispose: () => {
            try {
              l(), c.dispose(), u.dispose();
            } finally {
              m.clearConflictDrain(i);
              for (const e of w) m.releaseConflictNoticeKey(e);
              this.sessionConflictNoticeKeys.delete(i), y.delete(i), this.sessionComposerIds.delete(i), this.releaseLocalRunsOfClosedComposer(n.composerId);
            }
          }
        };
        return this.sessions.set(i, v), void 0 !== n.composerId && this.sessionComposerIds.set(i, n.composerId), v;
      }
      holdLocalRunWhileShellsRun(e, t, r) {
        const n = {
          composerId: t,
          release: () => {
            this.localRunsWithLiveShells.delete(n) && r();
          }
        };
        this.localRunsWithLiveShells.add(n), e.onLastShellEnded = n.release;
      }
      releaseLocalRunsOfClosedComposer(e) {
        if (void 0 !== e) {
          for (const t of this.sessionComposerIds.values()) if (t === e) return;
          for (const t of [...this.localRunsWithLiveShells]) t.composerId === e && t.release();
        }
      }
      async runLocalAgent(t, r, n) {
        const s = crypto.randomUUID(),
          o = new H.EventEmitter();
        let i, a, c, l;
        void 0 !== r.getPermissions || lu.warn((0, f.q6)().with(g._O, this.loggerBackend), "runLocalAgent: no bridged exec session for local run; failing closed (tools require approval and are denied)", {
          conversationId: t.runOptions.conversationId,
          conversationGroupId: t.runOptions.conversationGroupId
        });
        const u = r.requestApproval ?? (async () => ({
            approved: !1,
            reason: "No exec session is available for this local agent run, so the tool call was denied."
          })),
          d = r.requestElicitation ?? (async () => ({
            action: "cancel"
          })),
          p = r.notifyFileChange ?? (async () => {}),
          m = r.getPermissions ?? (async () => ({
            allow: [],
            deny: [],
            approvalMode: "ask-every-time",
            userConfiguredPolicy: {
              type: "insecure_none"
            }
          })),
          h = r.onDidChangePermissions ?? o.event,
          y = new wu();
        try {
          ({
            resources: i,
            baseResources: a,
            unsubscribe: c,
            terminalExecutor: l
          } = this.factory.createSessionExecManager(s, u, d, p, t.agentExecOptions.workspacePaths, t.agentExecOptions.worktreeMainPath, m, h, t.agentExecOptions.isGlassRoot, {
            mcpMetaToolEnabled: !0,
            mcpTools: t.mcpTools,
            conflictNoticeSessionKey: t.runOptions.conversationId,
            backgroundWorkRegistry: y
          }));
        } catch (e) {
          throw o.dispose(), e;
        }
        const w = t.runOptions.conversationId?.trim();
        if (void 0 !== w && w.length > 0) {
          for (const e of this.sessionConflictNoticeKeys.keys()) this.factory.inheritConflictNoticeFloor({
            fromKey: e,
            toKey: w
          });
          let e = !1;
          for (const t of this.sessionConflictNoticeKeys.values()) if (t.has(w)) {
            e = !0;
            break;
          }
          e ? this.factory.claimConflictNoticeKey(w) : this.factory.retainConflictNoticeKey(w);
        }
        if (void 0 !== r.executeSubagent) {
          const t = r.executeSubagent,
            n = {
              execute: async (e, r) => {
                uu.info(e, "subagent proxy: delegating to renderer", {
                  subagentType: r.subagentType,
                  toolCallId: r.toolCallId,
                  runInBackground: !0 === r.runInBackground
                });
                try {
                  const n = await t(r.toBinary(), e.signal),
                    s = su.vS.fromBinary(n);
                  return uu.info(e, "subagent proxy: renderer settled", {
                    toolCallId: r.toolCallId,
                    resultCase: s.result.case
                  }), s;
                } catch (t) {
                  const n = t instanceof Error ? t.message : String(t);
                  return uu.error(e, "subagent proxy: RPC failed", void 0, {
                    toolCallId: r.toolCallId,
                    errorType: t instanceof Error ? t.name : "unknown"
                  }), new su.vS({
                    result: {
                      case: "error",
                      value: new su.od({
                        error: n
                      })
                    }
                  });
                }
              }
            };
          a.register(e.ZnQ, n);
        }
        if (void 0 !== r.forceBackgroundSubagent) {
          const t = r.forceBackgroundSubagent,
            n = {
              execute: async (e, r) => {
                uu.info(e, "forceBackground subagent proxy: delegating to renderer", {
                  toolCallId: r.toolCallId
                });
                try {
                  const e = await t(r.toBinary());
                  return su.a3.fromBinary(e);
                } catch (t) {
                  return uu.error(e, "forceBackground subagent proxy: RPC failed", void 0, {
                    toolCallId: r.toolCallId,
                    errorType: t instanceof Error ? t.name : "unknown"
                  }), new su.a3({
                    status: su.jh.NOT_FOUND
                  });
                }
              }
            };
          a.register(e.I2x, n);
        }
        if (void 0 !== r.awaitSubagent) {
          const t = r.awaitSubagent,
            n = {
              execute: async (e, r) => {
                uu.info(e, "subagent await proxy: delegating to renderer", {
                  agentId: r.agentId,
                  timeoutMs: r.timeoutMs
                });
                try {
                  const n = await t(r.toBinary(), e.signal),
                    s = su.zJ.fromBinary(n);
                  return uu.info(e, "subagent await proxy: renderer settled", {
                    agentId: r.agentId,
                    resultCase: s.result.case
                  }), s;
                } catch (t) {
                  const n = t instanceof Error ? t.message : String(t);
                  return uu.error(e, "subagent await proxy: RPC failed", void 0, {
                    agentId: r.agentId,
                    errorType: t instanceof Error ? t.name : "unknown"
                  }), new su.zJ({
                    result: {
                      case: "error",
                      value: new su.Y({
                        agentId: r.agentId,
                        error: n
                      })
                    }
                  });
                }
              }
            };
          a.register(e.rz0, n);
        }
        let v, _, b;
        try {
          v = t.modelDetails ? Xl.Gmx.fromBinary(t.modelDetails) : void 0, _ = Xl.Gmx.fromBinary(t.defaultModel), b = {
            ...t.runOptions,
            requestedModel: t.runOptions.requestedModel ? nu.G4.fromBinary(t.runOptions.requestedModel) : void 0,
            subagentModelOverrides: t.runOptions.subagentModelOverrides?.map(e => Xl.Bjv.fromBinary(e))
          };
        } catch (e) {
          throw o.dispose(), c(), a.dispose(), l.dispose(), e;
        }
        const S = {
            conversationId: t.runOptions.conversationId,
            composerId: t.runOptions.conversationGroupId ?? t.runOptions.conversationId,
            requestId: t.runOptions.generationUUID ?? crypto.randomUUID(),
            modelName: v?.modelId ?? _.modelId ?? ""
          },
          k = (0, f.q6)().with(g._O, this.loggerBackend).with($.Fm, this.metricsBackend).with(te, S),
          [x, E] = k.withCancel();
        void 0 !== n && (n.aborted ? E() : n.addEventListener("abort", () => {
          uu.info(x, "runLocalAgent: abort signal fired -> cancelling local run ctx"), E();
        }, {
          once: !0
        }));
        try {
          const {
              LocalAgentClient: n
            } = await mu(),
            s = "cursor-dev" === t.urlProtocol ? r.uploadPromptQualitySnapshot : void 0,
            o = new n({
              localProvider: {
                kind: "http",
                endpoints: [{
                  baseUrl: t.baseUrl,
                  ...(void 0 !== t.apiKey ? {
                    apiKey: t.apiKey
                  } : {})
                }]
              },
              userAgent: t.userAgent,
              customHeaders: t.customHeaders,
              urlProtocol: t.urlProtocol,
              onPromptQualitySnapshot: void 0 === s ? void 0 : e => {
                s(e.generationUUID, e.capabilityNonce).catch(e => {
                  du.error(x, "Automatic Prompt Quality upload failed", e);
                });
              },
              defaultModel: _,
              availableModels: () => t.availableModelIds.map(e => new Xl.Gmx({
                modelId: e
              })),
              privacyMode: t.privacyMode,
              maxRetries: 10,
              enableSmartModeClassifier: !0,
              enableAgentStoreConflictNotices: !0,
              getWriteBarrierTimeoutMs: hs(),
              recordAgentStoreWriteBarrier: fs()
            }),
            a = e => {
              pu.info(x, "Gateway request settled", {
                ...e
              }), void 0 !== r.reportGatewayRequest && r.reportGatewayRequest(e).catch(e => {
                pu.warn(x, "Failed to report gateway request to the renderer", {
                  errorType: e instanceof Error ? e.name : "unknown"
                });
              });
            },
            c = Xl.QFf.fromBinary(t.action),
            l = Xl.Y9z.fromBinary(t.conversationState),
            u = "userMessageAction" === c.action.case ? c.action.value.userMessage?.mode : void 0,
            d = void 0 !== u && u !== Xl.xyI.UNSPECIFIED ? u : l.mode,
            p = d === Xl.xyI.ASK ? (0, e.uaw)(i) : i;
          (0, pt.notifyAgentStoreConversationTurn)(t.runOptions.conversationId, "start");
          try {
            await o.run(x, l, c, v, new yu(r), p, new gu(r), new tu(), {
              async handleCheckpoint(e, t) {
                await r.handleCheckpoint(t.toBinary());
              },
              getLatestCheckpoint() {}
            }, t.mcpTools, {
              ...b,
              onGatewayRequest: a
            });
          } finally {
            (0, pt.notifyAgentStoreConversationTurn)(t.runOptions.conversationId, "end");
          }
        } finally {
          const e = () => {
            o.dispose(), c(), a.dispose(), l.dispose();
          };
          y.hasRunningWork({
            kind: "shell"
          }) ? this.holdLocalRunWhileShellsRun(y, t.agentExecOptions.composerId, e) : e();
        }
      }
      async runLocalInference(e) {
        const t = await mu();
        switch (e.kind) {
          case "agentName":
            return t.generateLocalAgentName({
              modelId: e.modelId,
              baseUrl: e.baseUrl,
              apiKey: e.apiKey,
              userAgent: e.userAgent,
              customHeaders: e.customHeaders,
              userMessage: e.userMessage ?? ""
            });
          case "commitMessage":
            return t.generateLocalCommitMessage({
              modelId: e.modelId,
              baseUrl: e.baseUrl,
              apiKey: e.apiKey,
              userAgent: e.userAgent,
              customHeaders: e.customHeaders,
              diffs: e.diffs ?? [],
              previousCommitMessages: e.previousCommitMessages,
              explicitContext: e.explicitContext
            });
          case "branchName":
            return t.generateLocalBranchName({
              modelId: e.modelId,
              baseUrl: e.baseUrl,
              apiKey: e.apiKey,
              userAgent: e.userAgent,
              customHeaders: e.customHeaders,
              diffs: e.diff ?? e.diffs?.join("\n\n") ?? "",
              context: e.context
            });
          default:
            {
              const t = e.kind;
              throw new Error(`Unknown local inference kind: ${t}`);
            }
        }
      }
      async fetchLocalProviderModels(e) {
        const t = await mu(),
          r = await t.fetchLocalProviderModels({
            baseUrl: e.baseUrl,
            apiKey: e.apiKey,
            userAgent: e.userAgent,
            customHeaders: e.customHeaders
          }),
          n = t.buildBottlerocketPickerModels(r.models, {
            defaultEffortTier: "curated"
          }).map(e => e.toJson()),
          s = t.findUnsupportedReasoningModelIds(r.models);
        return {
          allProviderModelIds: r.allModelIds,
          pickerModels: n,
          unsupportedReasoningModelIds: s
        };
      }
      dispose() {
        for (const e of this.sessions.values()) e.dispose();
        for (const e of [...this.localRunsWithLiveShells]) e.release();
        this.sessions.clear(), this.sessionConflictNoticeKeys.clear(), this.factory.clearRetainedConflictNoticeKeys();
      }
    }
    var _u = __webpack_require__(43081);
    function bu(e = {}) {
      return !1 !== e.registerAgentExecProvider;
    }
    function Su(e, t, r) {
      const n = function (e = {}) {
        return bu(e) ? "agent-exec-provider" : "noop";
      }(t);
      let s;
      const o = r.registerAgentExecProvider ?? (e => H.cursor.registerAgentExecProvider(e));
      var i;
      return {
        registered: !!bu((i = {
          options: t,
          register: () => {
            s = new vu(r.factory, r.teamSettingsService, r.createTerminalExecutor, r.workspacePaths, r.loggerBackend, r.metricsBackend), e.subscriptions.push(s);
            const t = o(s);
            e.subscriptions.push(t);
          }
        }).options) && (i.register(), !0),
        invalidateChannel: n,
        provider: s
      };
    }
    var ku = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
      xu = e => {
        throw TypeError(e);
      },
      Eu = (e, t, r) => {
        var n, s;
        null != t ? ("object" != typeof t && "function" != typeof t && xu("Object expected"), r && (n = t[ku("asyncDispose")]), void 0 === n && (n = t[ku("dispose")], r && (s = n)), "function" != typeof n && xu("Object not disposable"), s && (n = function () {
          try {
            s.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.push([r, n, t])) : r && e.push([r]);
        return t;
      },
      Iu = (e, t, r) => {
        var n = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r, n) {
            return (n = Error(r)).name = "SuppressedError", n.error = e, n.suppressed = t, n;
          },
          s = e => t = r ? new n(e, t, "An error was suppressed during disposal") : (r = !0, e),
          o = n => {
            for (; n = e.pop();) try {
              var i = n[1] && n[1].call(n[2]);
              if (n[0]) return Promise.resolve(i).then(o, e => (s(e), o()));
            } catch (e) {
              s(e);
            }
            if (r) throw t;
          };
        return o();
      };
    const Tu = "mcp_always_expose_auth_tool";
    let Cu, Pu;
    const Au = "mcp_access_network_allowlist",
      Ru = "mcp_settings_overhaul",
      Mu = "mcp_user_extension_stdio_unsandboxed_win32",
      Ju = "admin_command_denylist_enforcement_killswitch",
      Ou = "cursor_rules_batch_update",
      Bu = "cursor_agent_host_move_exec",
      Du = "agent_host_local_loop",
      qu = "reduce_context_hot_path",
      Nu = "skill_catalog_ide_cache";
    function Fu(e) {
      if ("string" != typeof e) return;
      const t = e.trim();
      return t.length > 0 ? t : void 0;
    }
    const Uu = (0, $.Pu)("vscode.agent_exec.activate_calls", {}),
      Lu = {
        sessionExecManagerFactory: void 0,
        activeGitExecutor: void 0,
        activeMcpProvider: void 0
      };
    class $u {
      constructor(e) {
        this.vscodeGitExtension = e;
      }
      async exec(t, r, n, s) {
        var o = [];
        try {
          if (!this.vscodeGitExtension) throw new e.YH2("Failed to execute git command because there is no available Git API. Ensure there is a reachable git installation on the workspace system.");
          Eu(o, (0, h.VI)(t.withName("VscodeGitExecutor.exec"), {
            attributes: {
              "git.cwd": r,
              "git.args": n,
              "git.caller": s?.caller
            }
          }));
          return await this.vscodeGitExtension.rawGit.exec(r, n, s);
        } catch (e) {
          var i = e,
            a = !0;
        } finally {
          Iu(o, i, a);
        }
      }
    }
    class ju {
      constructor(e) {
        this.spawnerPromise = e;
      }
      async exec(t, r, n, s) {
        var o = [];
        try {
          let l;
          var i = [];
          try {
            Eu(i, (0, h.VI)(t.withName("GitCoreVscodeGitExecutor await git spawner")));
            l = await this.spawnerPromise;
          } catch (e) {
            var a = e,
              c = !0;
          } finally {
            Iu(i, a, c);
          }
          if (void 0 === l) throw new e.YH2("Failed to execute git command because there is no available GitSpawner. Ensure there is a reachable git installation on the workspace system.");
          Eu(o, (0, h.VI)(t.withName("VscodeGitExecutor.exec"), {
            attributes: {
              "git.cwd": r,
              "git.args": n,
              "git.caller": s?.caller
            }
          }));
          return await l.exec(r, n, s);
        } catch (e) {
          var l = e,
            u = !0;
        } finally {
          Iu(o, l, u);
        }
      }
    }
    const Gu = [];
    class zu {
      async open(e, t) {}
      async getDiagnostics(e, t) {
        return [];
      }
    }
    class Wu {
      constructor(e) {
        this.disposables = [], this.watcher = H.workspace.createFileSystemWatcher(e ?? "**");
      }
      onDidChange(e) {
        const t = this.watcher.onDidChange(t => {
          e(t.fsPath);
        });
        this.disposables.push(t);
      }
      onDidCreate(e) {
        const t = this.watcher.onDidCreate(t => {
          e(t.fsPath);
        });
        this.disposables.push(t);
      }
      onDidDelete(e) {
        const t = this.watcher.onDidDelete(t => {
          e(t.fsPath);
        });
        this.disposables.push(t);
      }
      dispose() {
        this.disposables.forEach(e => e.dispose()), this.watcher.dispose();
      }
    }
    class Hu {
      async getCodebaseReference(e, t) {
        const [r, n] = await Promise.all([H.cursor.getRepoInfo(), H.cursor.getPathEncryptionKey()]);
        if (r && n) return {
          relativeWorkspacePath: r.relativeWorkspacePath,
          repoName: r.repoName,
          repoOwner: r.repoOwner,
          isTracked: !1,
          isLocal: !0,
          numFiles: 0,
          orthogonalTransformSeed: r.orthogonalTransformSeed ?? 0,
          pathEncryptionKey: n
        };
      }
    }