function Uu0(t) {
  return t.map(e => ({
    serverIdentifier: e.serverIdentifier,
    serverName: e.serverName,
    plugin: e.plugin,
    marketplace: e.marketplace,
    pluginId: e.pluginDbId,
    marketplaceId: e.marketplaceId,
    snapshotEpoch: 0,
    snapshotRevision: 0,
    snapshotGeneration: 0,
    status: "connected",
    tools: e.tools.map(n => {
      let i;
      if (n.inputSchemaJson !== void 0) try {
        i = JSON.parse(n.inputSchemaJson);
      } catch {
        i = void 0;
      }
      const r = n.inputSchema;
      if (i === void 0 && r !== void 0 && typeof r.toJson == "function") try {
        i = r.toJson();
      } catch {
        i = void 0;
      }
      return {
        name: n.toolName,
        description: n.description,
        inputSchema: i
      };
    }),
    resources: [],
    prompts: [],
    instructions: e.serverUseInstructions
  }));
}
function ju0(t, e, n) {
  const i = e.instructionsCache(),
    r = e.allServers(),
    s = new Map(r.map(a => [a.identifier, a])),
    o = t.map(a => {
      const l = s.get(a.serverIdentifier),
        c = i[a.serverIdentifier]?.trim();
      return new hsi({
        serverIdentifier: a.serverIdentifier,
        serverName: l?.name ?? a.serverIdentifier,
        plugin: l?.pluginName,
        marketplace: l?.marketplace,
        pluginDbId: l?.pluginId,
        marketplaceId: l?.marketplaceId,
        folderPath: a.folderPath,
        serverUseInstructions: c || void 0,
        tools: a.tools.map(u => new iTr({
          toolName: u.toolName,
          definitionPath: u.definitionPath
        }))
      });
    });
  return new Lgn({
    enabled: !0,
    workspaceProjectDir: n,
    mcpDescriptors: o
  });
}
var J1l,
  eSl,
  tSl,
  nSl,
  ams,
  $4f,
  H4f,
  $u0 = L({
    "workbenchRequestContextExecutor.js"() {
      "use strict";

      E(), uie(), Ef(), Pyl(), $ii(), Ote(), ryt(), ym(), Gl(), Xn(), Dtt(), UBt(), J1l = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), eSl = t => {
        throw TypeError(t);
      }, tSl = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && eSl("Object expected");
          var i, r;
          n && (i = e[J1l("asyncDispose")]), i === void 0 && (i = e[J1l("dispose")], n && (r = i)), typeof i != "function" && eSl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, nSl = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, ams = "[push_req_context]", $4f = 1e4, H4f = class {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
          this.remoteExecutor = t, this.cursorRulesService = e, this.subagentsService = n, this.pushRequestContextEnabled = i, this.codebaseReferenceService = r, this.mcpService = s, this.mcpMetaToolEnabled = o, this.mcpInputSchemaJsonEnabled = a, this.mcpMetaToolSlimDescriptorsEnabled = l, this.agentSkillsService = c, this.adminSettingsService = u, this.experimentService = d, this.pushRequestContextService = h, this.workspaceContextService = p, this.pinnedWorkspacePaths = f, this.trackedStateSnapshotService = g, this.structuredLogService = _, this.telemetryService = b, this.knowledgeBaseService = y;
        }
        async execute(t, e, n) {
          var i = [];
          try {
            const o = tSl(i, Oy(t.withName("WorkbenchRequestContextExecutor.execute")));
            if (this.pushRequestContextEnabled) return this.buildFromPushedData(o.ctx, e, n);
            const a = await this.remoteExecutor.execute(o.ctx, e, n);
            if (this.mcpMetaToolEnabled && a.result.case === "success") {
              const l = a.result.value.requestContext?.mcpMetaToolOptions;
              l?.enabled && this.mcpService.setMetaMcpFreshnessBaseline(Uu0(l.mcpDescriptors));
            }
            return a.result.case === "success" && a.result.value.requestContext && this.injectLocalModeNonFileRules(a.result.value.requestContext), a;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            nSl(i, r, s);
          }
        }
        injectLocalModeNonFileRules(t) {
          if (!Rl.localMode) return;
          const e = Lu0({
            userRules: this.knowledgeBaseService.items,
            teamRules: this.cursorRulesService.getTeamRules({
              includeDisabled: !0
            })
          });
          e.length > 0 && (t.rules = [...t.rules, ...e]);
          const n = this.cursorRulesService.getTeamRules({
            includeDisabled: !0
          }).filter(i => this.cursorRulesService.isTeamRuleDisabled(i.filename)).map(i => i.filename);
          t.disabledTeamRules = [...new Set([...t.disabledTeamRules, ...n])];
        }
        buildEnv(t) {
          const e = [...this.pinnedWorkspacePaths];
          let n;
          try {
            n = Ou0(new Intl.DateTimeFormat().resolvedOptions().timeZone);
          } catch {
            n = void 0;
          }
          const i = t?.projectDir,
            r = i,
            s = i ? `${i}/terminals` : void 0,
            o = i ? `${i}/agent-transcripts` : void 0,
            a = t?.isWorkingDirHomeDir,
            l = this.pushRequestContextService.getSandboxNetworkFileEntries(),
            c = this.adminSettingsService.getCached().networkAllowlist ?? [],
            u = [...new Set([...c, ...l])];
          let d = !1;
          try {
            const p = this.experimentService.getDynamicConfig("sandbox_default_network_allowlist", {
              disableExposureLog: !1
            })?.allowlist;
            d = Array.isArray(p) && p.length > 0;
          } catch {
            d = !1;
          }
          return new jtt({
            osVersion: t?.osVersion,
            shell: t?.shell,
            workspacePaths: e,
            timeZone: n,
            projectFolder: r,
            terminalsFolder: s,
            agentTranscriptsFolder: o,
            isWorkingDirHomeDir: a,
            computerUseSupported: !1,
            sandboxNetworkHasDefaults: d,
            ...(u.length > 0 && {
              sandboxNetworkExplicitAllowlist: u
            })
          });
        }
        buildGitRepos(t) {
          const e = this.pushRequestContextService.getGitWorkspaceCaches();
          if (!e) return {
            gitRepos: [],
            gitRepoInfoComplete: !1,
            gitStatusInfoComplete: !1
          };
          const n = this.workspaceContextService.getWorkspace().folders.map(c => c.uri.fsPath);
          if (n.length === 0 && this.pinnedWorkspacePaths.length > 0) return {
            gitRepos: [],
            gitRepoInfoComplete: !1,
            gitStatusInfoComplete: !1
          };
          const i = n.filter(c => e.get(c)?.repoPath !== void 0),
            r = [];
          for (const c of n) {
            const u = e.get(c);
            if (!u || u.repoPath === void 0) continue;
            const d = t?.[c];
            r.push(new STr({
              path: u.repoPath,
              remoteUrl: u.remoteUrl,
              status: d?.gitStatus,
              branchName: d?.gitBranchName,
              isOriginBacked: u.isOriginBacked
            }));
          }
          if (t === void 0 && !this.pushRequestContextService.isTrackedStateExpected()) return {
            gitRepos: r,
            gitRepoInfoComplete: !0,
            gitStatusInfoComplete: !1
          };
          const s = t === void 0 ? 0 : i.filter(c => t[c] !== void 0).length,
            o = t === void 0 ? 0 : i.filter(c => t[c]?.gitStatus !== void 0).length,
            a = t !== void 0 && s === i.length,
            l = t !== void 0 && o === i.length;
          return t !== void 0 && !a && this.structuredLogService.debug("agent_exec", `${ams} Tracked state snapshot missing git workspace coverage`, this.getLogMetadata({
            trackedWorkspaceCount: s,
            expectedTrackedWorkspaceCount: i.length
          })), t !== void 0 && a && !l && this.structuredLogService.debug("agent_exec", `${ams} Tracked state snapshot missing git status coverage`, this.getLogMetadata({
            trackedWorkspaceStatusCount: o,
            expectedTrackedWorkspaceStatusCount: i.length
          })), {
            gitRepos: r,
            gitRepoInfoComplete: a,
            gitStatusInfoComplete: l
          };
        }
        getRequestIdMetadata(t) {
          return t ? {
            request: {
              id: t
            }
          } : {};
        }
        getLogMetadata(t = {}, e) {
          return {
            vscodeSessionId: this.telemetryService.sessionId,
            ...this.getRequestIdMetadata(e),
            ...t
          };
        }
        async buildFromPushedData(t, e, n) {
          var i = [];
          try {
            const o = tSl(i, Oy(t.withName("WorkbenchRequestContextExecutor.buildFromPushedData"))),
              a = performance.now(),
              l = n?.execId;
            let c = this.cursorRulesService.peekPushedRulesProto();
            c === void 0 && (c = await Xd(Promise.resolve(this.cursorRulesService.getPushedRulesProto()), $4f));
            const u = this.subagentsService.peekRawSubagents(),
              d = this.trackedStateSnapshotService.getTrackedState(),
              h = this.codebaseReferenceService.getCodebaseReference(),
              p = this.codebaseReferenceService.isFirstRefreshComplete(),
              f = this.pushRequestContextService.getEnvStaticData(),
              g = c ?? [],
              _ = u ?? [],
              b = this.agentSkillsService.getAgentSkills(),
              y = b.filter(Du0).map(Mu0),
              S = this.agentSkillsService.hasAgentSkillsSnapshot(),
              k = this.buildEnv(f),
              w = Fu0(this.mcpService, this.mcpInputSchemaJsonEnabled, this.mcpMetaToolEnabled && this.mcpMetaToolSlimDescriptorsEnabled);
            this.mcpMetaToolEnabled && this.mcpService.setMetaMcpFreshnessBaseline(w.sourceServers);
            const T = this.mcpService.isMcpInfoComplete(),
              I = this.mcpService.getMcpFileSystemDescriptors(),
              A = this.mcpService.getMcpWorkspaceProjectDir(),
              P = this.mcpMetaToolEnabled || I !== void 0 && A !== void 0,
              M = I && A ? ju0(I, this.mcpService, A) : void 0,
              {
                gitRepos: N,
                gitRepoInfoComplete: O,
                gitStatusInfoComplete: U
              } = this.buildGitRepos(d),
              j = g.map(K => Kde.fromJson(K, {
                ignoreUnknownFields: !0
              })).filter(K => K.source !== Mgn.TEAM || !this.cursorRulesService.isTeamRuleDisabled(Yu(K.fullPath))),
              $ = Nu0(j, b),
              H = this.cursorRulesService.getTeamRules({
                includeDisabled: !0
              }).filter(K => this.cursorRulesService.isTeamRuleDisabled(K.filename)).map(K => K.filename),
              W = new hZ({
                rules: $,
                disabledTeamRules: H,
                env: k,
                repositoryInfo: h ? [{
                  relativeWorkspacePath: h.relativeWorkspacePath,
                  repoName: h.repoName,
                  repoOwner: h.repoOwner,
                  isTracked: h.isTracked,
                  isLocal: h.isLocal,
                  orthogonalTransformSeed: h.orthogonalTransformSeed,
                  pathEncryptionKey: h.pathEncryptionKey
                }] : [],
                customSubagents: _,
                tools: w.tools,
                mcpInstructions: w.mcpInstructions,
                mcpMetaToolOptions: this.mcpMetaToolEnabled ? w.mcpMetaToolOptions : void 0,
                mcpFileSystemOptions: M,
                supportsMcpAuth: !0,
                agentSkills: y,
                gitRepos: N,
                gitRepoInfoComplete: O,
                mcpInfoComplete: T,
                rulesInfoComplete: c !== void 0,
                envInfoComplete: f !== void 0,
                repositoryInfoComplete: p,
                customSubagentsInfoComplete: u !== void 0,
                agentSkillsInfoComplete: S,
                mcpFileSystemInfoComplete: P,
                gitStatusInfoComplete: U
              });
            this.injectLocalModeNonFileRules(W);
            const z = new Hsi({
              result: {
                case: "success",
                value: new Wsi({
                  requestContext: W
                })
              }
            });
            return this.structuredLogService.debug("agent_exec", `${ams} buildFromPushedData completed`, this.getLogMetadata({
              cachePeekHit: {
                pushedRulesProto: c !== void 0,
                rawSubagents: u !== void 0,
                trackedState: d !== void 0,
                codebaseReference: h !== void 0,
                envStaticData: f !== void 0
              },
              latencyMs: performance.now() - a
            }, l)), z;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            nSl(i, r, s);
          }
        }
      };
    }
  });
function Hu0(t) {
  return t.startsWith("-");
}
async function iSl(t, e, n) {
  if (!t) return {
    isBlocked: !1
  };
  const r = e.getWorkspace().folders[0]?.uri,
    s = d => Aj(d) || !r ? d : st.joinPath(r, d).fsPath,
    o = d => {
      const h = st.file(s(d));
      return n.shouldIgnoreUriSync(h)?.type === "adminBlock";
    },
    a = d => n.getBlockedChildPatternForListingPath(st.file(s(d))),
    l = W4f.some(d => new RegExp(`(?:^|[;&|]\\s*)${d}(?:\\s|$)`, "i").test(t)),
    c = [/(?:ls|stat|cat|head|tail|less|more|vi|vim|nano|rm|cp|mv|mkdir|rmdir|touch|chmod|chown|cd|pushd)\s+(?:[-\w]+\s+)*["']?([^\s"'|&;><]+)/gi, /(?:^|\s)(\.\/[^\s"'|&;><]+|[^\s"'|&;><]*\/[^\s"'|&;><]+)/g],
    u = [];
  for (const d of c) {
    let h;
    const p = new RegExp(d.source, d.flags);
    for (; (h = p.exec(t)) !== null;) {
      const g = (h[1] || h[0]).trim().replace(/^["']|["']$/g, "");
      if (!(!g || Hu0(g))) {
        if (u.push(g), g && o(g)) return {
          isBlocked: !0,
          blockedPath: g
        };
        if (g && l) {
          const _ = await a(g);
          if (_) return {
            isBlocked: !0,
            blockedPath: `${g} (contains blocked path: ${_})`
          };
        }
      }
    }
  }
  return {
    isBlocked: !1
  };
}
var W4f,
  G4f,
  q4f,
  z4f,
  Wu0 = L({
    "shellExecutor.js"() {
      "use strict";

      E(), Mte(), Wbt(), Gl(), Sn(), W4f = ["ls", "find", "tree", "dir", "stat"], G4f = class {
        constructor(t, e, n) {
          this.remoteShellExecutor = t, this.workspaceContextService = e, this.cursorIgnoreService = n;
        }
        async execute(t, e, n) {
          const i = await iSl(e.command, this.workspaceContextService, this.cursorIgnoreService);
          return i.isBlocked ? new Fj({
            result: {
              case: "rejected",
              value: new dBt({
                command: e.command,
                workingDirectory: e.workingDirectory,
                reason: `Command blocked: access to "${i.blockedPath}" is restricted by admin policy`,
                isReadonly: !1
              })
            }
          }) : this.remoteShellExecutor.execute(t, e, n);
        }
      }, q4f = class {
        constructor(t, e, n) {
          this.remoteShellStreamExecutor = t, this.workspaceContextService = e, this.cursorIgnoreService = n;
        }
        async *execute(t, e, n) {
          const i = await iSl(e.command, this.workspaceContextService, this.cursorIgnoreService);
          if (i.isBlocked) {
            yield new U9o({
              event: {
                case: "rejected",
                value: new dBt({
                  command: e.command,
                  workingDirectory: e.workingDirectory,
                  reason: `Command blocked: access to "${i.blockedPath}" is restricted by admin policy`,
                  isReadonly: !1
                })
              }
            });
            return;
          }
          yield* this.remoteShellStreamExecutor.execute(t, e, n);
        }
      }, z4f = class {
        constructor(t, e, n) {
          this.remoteBackgroundShellExecutor = t, this.workspaceContextService = e, this.cursorIgnoreService = n;
        }
        async execute(t, e, n) {
          const i = await iSl(e.command, this.workspaceContextService, this.cursorIgnoreService);
          return i.isBlocked ? new j9o({
            result: {
              case: "rejected",
              value: new dBt({
                command: e.command,
                workingDirectory: e.workingDirectory,
                reason: `Command blocked: access to "${i.blockedPath}" is restricted by admin policy`,
                isReadonly: !1
              })
            }
          }) : this.remoteBackgroundShellExecutor.execute(t, e, n);
        }
      };
    }
  });
function rSl(t, e, n) {
  return {
    toolCallId: t.toolCallId,
    parentConversationId: t.parentConversationId ?? "",
    rootParentConversationId: t.rootParentConversationId,
    subagentType: t.subagentType,
    modelId: t.modelId,
    modelParameters: (t.modelParameters ?? []).length > 0 ? t.modelParameters.map(i => ({
      id: i.id,
      value: i.value
    })) : void 0,
    credentials: t.credentials,
    prompt: t.prompt,
    readonly: t.readonly,
    mode: t.mode,
    resumeAgentId: t.resumeAgentId,
    forkAgentId: t.forkAgentId,
    runInBackground: t.runInBackground,
    continuationConfig: t.continuationConfig,
    selectedContext: t.selectedContext,
    environment: t.environment,
    cloudBaseBranch: t.cloudBaseBranch,
    interrupt: t.interrupt === !0 ? !0 : void 0,
    idempotentReplayResume: n?.idempotentReplayResume,
    context: e.withDetached(),
    abortSignal: e.signal
  };
}
function V4f(t) {
  return t.success ? {
    status: "completed",
    finalMessage: t.finalMessage,
    toolCallCount: t.toolCallCount ?? 0
  } : t.terminationReason === "aborted" ? {
    status: "aborted",
    error: t.error ?? "Cloud subagent was aborted"
  } : {
    status: "error",
    error: t.error ?? "Unknown cloud subagent error"
  };
}
function Gu0(t) {
  const {
    result: e,
    launch: n
  } = t;
  return {
    parentComposerId: t.parentComposerId,
    toolCallId: t.toolCallId,
    childComposerId: t.agentId,
    status: e.success ? "completed" : e.terminationReason === "aborted" || t.aborted ? "aborted" : "error",
    startTimeMs: n.startTimeMs,
    summary: e.success ? e.finalMessage : void 0,
    errorMessage: e.success ? void 0 : e.error,
    toolCallCount: e.toolCallCount,
    subagentType: n.args.subagentType,
    model: n.args.modelId,
    task: n.args.prompt
  };
}
function qu0(t) {
  switch (t.dataOrBlobId?.case) {
    case "data":
      return t.dataOrBlobId.value.length;
    case "blobIdWithData":
      return t.dataOrBlobId.value.data.length;
    default:
      return 0;
  }
}
function zu0(t) {
  let e = 0;
  for (const n of t.selectedVideos ?? []) e += qu0(n);
  return e;
}
function K4f(t) {
  return {
    execute: async (e, n) => t.forceBackgroundByToolCallId(n.toolCallId)
  };
}
function Y4f(t) {
  return {
    execute: async (e, n) => {
      try {
        const i = await t.awaitBackgroundSubagentBounded({
          composerId: n.agentId,
          timeoutMs: n.timeoutMs,
          abortSignal: e.signal
        });
        switch (i.status) {
          case "completed":
            return i.result.success ? new _yt({
              result: {
                case: "complete",
                value: new mGo({
                  agentId: i.result.composerId || n.agentId,
                  transcriptPath: i.transcriptPath,
                  finalMessage: i.result.finalMessage,
                  toolCallCount: i.result.toolCallCount ?? 0
                })
              }
            }) : new _yt({
              result: {
                case: "error",
                value: new foi({
                  agentId: i.result.composerId || n.agentId,
                  error: i.result.error ?? "Unknown subagent error"
                })
              }
            });
          case "stillRunning":
            return new _yt({
              result: {
                case: "stillRunning",
                value: new fGo({
                  agentId: i.agentId,
                  transcriptPath: i.transcriptPath
                })
              }
            });
          case "notFound":
            return new _yt({
              result: {
                case: "notFound",
                value: new gGo({
                  agentId: i.agentId
                })
              }
            });
        }
      } catch (i) {
        return new _yt({
          result: {
            case: "error",
            value: new foi({
              agentId: n.agentId,
              error: Gg(i)
            })
          }
        });
      }
    }
  };
}