function O3_(e) {
  return e.map(t => ({
    serverIdentifier: t.serverIdentifier,
    serverName: t.serverName,
    plugin: t.plugin,
    marketplace: t.marketplace,
    pluginId: t.pluginDbId,
    marketplaceId: t.marketplaceId,
    snapshotEpoch: 0,
    snapshotRevision: 0,
    snapshotGeneration: 0,
    status: "connected",
    tools: t.tools.map(n => {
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
    instructions: t.serverUseInstructions
  }));
}
function F3_(e, t, n) {
  const i = t.instructionsCache(),
    r = t.allServers(),
    s = new Map(r.map(a => [a.identifier, a])),
    o = e.map(a => {
      const c = s.get(a.serverIdentifier),
        l = i[a.serverIdentifier]?.trim();
      return new bNn({
        serverIdentifier: a.serverIdentifier,
        serverName: c?.name ?? a.serverIdentifier,
        plugin: c?.pluginName,
        marketplace: c?.marketplace,
        pluginDbId: c?.pluginId,
        marketplaceId: c?.marketplaceId,
        folderPath: a.folderPath,
        serverUseInstructions: l || void 0,
        tools: a.tools.map(u => new nGi({
          toolName: u.toolName,
          definitionPath: u.definitionPath
        }))
      });
    });
  return new vGt({
    enabled: !0,
    workspaceProjectDir: n,
    mcpDescriptors: o
  });
}
var G2o,
  j2o,
  V2o,
  q2o,
  nor,
  dHh,
  hHh,
  B3_ = W({
    "workbenchRequestContextExecutor.js"() {
      "use strict";

      I(), _Z(), Np(), xNo(), Cwn(), Mq(), att(), hm(), ga(), gn(), C8e(), Dwt(), G2o = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), j2o = e => {
        throw TypeError(e);
      }, V2o = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && j2o("Object expected");
          var i, r;
          n && (i = t[G2o("asyncDispose")]), i === void 0 && (i = t[G2o("dispose")], n && (r = i)), typeof i != "function" && j2o("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, q2o = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, nor = "[push_req_context]", dHh = 1e4, hHh = class {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
          this.remoteExecutor = e, this.cursorRulesService = t, this.subagentsService = n, this.pushRequestContextEnabled = i, this.codebaseReferenceService = r, this.mcpService = s, this.mcpMetaToolEnabled = o, this.mcpInputSchemaJsonEnabled = a, this.mcpMetaToolSlimDescriptorsEnabled = c, this.agentSkillsService = l, this.adminSettingsService = u, this.experimentService = h, this.pushRequestContextService = p, this.workspaceContextService = g, this.pinnedWorkspacePaths = f, this.trackedStateSnapshotService = v, this.structuredLogService = b, this.telemetryService = y, this.knowledgeBaseService = w;
        }
        async execute(e, t, n) {
          var i = [];
          try {
            const o = V2o(i, qv(e.withName("WorkbenchRequestContextExecutor.execute")));
            if (this.pushRequestContextEnabled) return this.buildFromPushedData(o.ctx, t, n);
            const a = await this.remoteExecutor.execute(o.ctx, t, n);
            if (this.mcpMetaToolEnabled && a.result.case === "success") {
              const c = a.result.value.requestContext?.mcpMetaToolOptions;
              c?.enabled && this.mcpService.setMetaMcpFreshnessBaseline(O3_(c.mcpDescriptors));
            }
            return a.result.case === "success" && a.result.value.requestContext && this.injectLocalModeNonFileRules(a.result.value.requestContext), a;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            q2o(i, r, s);
          }
        }
        injectLocalModeNonFileRules(e) {
          if (!Dc.localMode) return;
          const t = D3_({
            userRules: this.knowledgeBaseService.items,
            teamRules: this.cursorRulesService.getTeamRules({
              includeDisabled: !0
            })
          });
          t.length > 0 && (e.rules = [...e.rules, ...t]);
          const n = this.cursorRulesService.getTeamRules({
            includeDisabled: !0
          }).filter(i => this.cursorRulesService.isTeamRuleDisabled(i.filename)).map(i => i.filename);
          e.disabledTeamRules = [...new Set([...e.disabledTeamRules, ...n])];
        }
        buildEnv(e) {
          const t = [...this.pinnedWorkspacePaths];
          let n;
          try {
            n = P3_(new Intl.DateTimeFormat().resolvedOptions().timeZone);
          } catch {
            n = void 0;
          }
          const i = e?.projectDir,
            r = i,
            s = i ? `${i}/terminals` : void 0,
            o = i ? `${i}/agent-transcripts` : void 0,
            a = e?.isWorkingDirHomeDir,
            c = this.pushRequestContextService.getSandboxNetworkFileEntries(),
            l = this.adminSettingsService.getCached().networkAllowlist ?? [],
            u = [...new Set([...l, ...c])];
          let h = !1;
          try {
            const g = this.experimentService.getDynamicConfig("sandbox_default_network_allowlist", {
              disableExposureLog: !1
            })?.allowlist;
            h = Array.isArray(g) && g.length > 0;
          } catch {
            h = !1;
          }
          return new x8e({
            osVersion: e?.osVersion,
            shell: e?.shell,
            workspacePaths: t,
            timeZone: n,
            projectFolder: r,
            terminalsFolder: s,
            agentTranscriptsFolder: o,
            isWorkingDirHomeDir: a,
            computerUseSupported: !1,
            sandboxNetworkHasDefaults: h,
            ...(u.length > 0 && {
              sandboxNetworkExplicitAllowlist: u
            })
          });
        }
        buildGitRepos(e) {
          const t = this.pushRequestContextService.getGitWorkspaceCaches();
          if (!t) return {
            gitRepos: [],
            gitRepoInfoComplete: !1,
            gitStatusInfoComplete: !1
          };
          const n = this.workspaceContextService.getWorkspace().folders.map(l => l.uri.fsPath);
          if (n.length === 0 && this.pinnedWorkspacePaths.length > 0) return {
            gitRepos: [],
            gitRepoInfoComplete: !1,
            gitStatusInfoComplete: !1
          };
          const i = n.filter(l => t.get(l)?.repoPath !== void 0),
            r = [];
          for (const l of n) {
            const u = t.get(l);
            if (!u || u.repoPath === void 0) continue;
            const h = e?.[l];
            r.push(new kGi({
              path: u.repoPath,
              remoteUrl: u.remoteUrl,
              status: h?.gitStatus,
              branchName: h?.gitBranchName,
              isOriginBacked: u.isOriginBacked
            }));
          }
          if (e === void 0 && !this.pushRequestContextService.isTrackedStateExpected()) return {
            gitRepos: r,
            gitRepoInfoComplete: !0,
            gitStatusInfoComplete: !1
          };
          const s = e === void 0 ? 0 : i.filter(l => e[l] !== void 0).length,
            o = e === void 0 ? 0 : i.filter(l => e[l]?.gitStatus !== void 0).length,
            a = e !== void 0 && s === i.length,
            c = e !== void 0 && o === i.length;
          return e !== void 0 && !a && this.structuredLogService.debug("agent_exec", `${nor} Tracked state snapshot missing git workspace coverage`, this.getLogMetadata({
            trackedWorkspaceCount: s,
            expectedTrackedWorkspaceCount: i.length
          })), e !== void 0 && a && !c && this.structuredLogService.debug("agent_exec", `${nor} Tracked state snapshot missing git status coverage`, this.getLogMetadata({
            trackedWorkspaceStatusCount: o,
            expectedTrackedWorkspaceStatusCount: i.length
          })), {
            gitRepos: r,
            gitRepoInfoComplete: a,
            gitStatusInfoComplete: c
          };
        }
        getRequestIdMetadata(e) {
          return e ? {
            request: {
              id: e
            }
          } : {};
        }
        getLogMetadata(e = {}, t) {
          return {
            vscodeSessionId: this.telemetryService.sessionId,
            ...this.getRequestIdMetadata(t),
            ...e
          };
        }
        async buildFromPushedData(e, t, n) {
          var i = [];
          try {
            const o = V2o(i, qv(e.withName("WorkbenchRequestContextExecutor.buildFromPushedData"))),
              a = performance.now(),
              c = n?.execId;
            let l = this.cursorRulesService.peekPushedRulesProto();
            l === void 0 && (l = await op(Promise.resolve(this.cursorRulesService.getPushedRulesProto()), dHh));
            const u = this.subagentsService.peekRawSubagents(),
              h = this.trackedStateSnapshotService.getTrackedState(),
              p = this.codebaseReferenceService.getCodebaseReference(),
              g = this.codebaseReferenceService.isFirstRefreshComplete(),
              f = this.pushRequestContextService.getEnvStaticData(),
              v = l ?? [],
              b = u ?? [],
              y = this.agentSkillsService.getAgentSkills(),
              w = y.filter(R3_).map(A3_),
              E = this.agentSkillsService.hasAgentSkillsSnapshot(),
              x = this.buildEnv(f),
              A = L3_(this.mcpService, this.mcpInputSchemaJsonEnabled, this.mcpMetaToolEnabled && this.mcpMetaToolSlimDescriptorsEnabled);
            this.mcpMetaToolEnabled && this.mcpService.setMetaMcpFreshnessBaseline(A.sourceServers);
            const M = this.mcpService.isMcpInfoComplete(),
              D = this.mcpService.getMcpFileSystemDescriptors(),
              L = this.mcpService.getMcpWorkspaceProjectDir(),
              O = this.mcpMetaToolEnabled || D !== void 0 && L !== void 0,
              F = D && L ? F3_(D, this.mcpService, L) : void 0,
              {
                gitRepos: H,
                gitRepoInfoComplete: B,
                gitStatusInfoComplete: G
              } = this.buildGitRepos(h),
              j = v.map(X => yte.fromJson(X, {
                ignoreUnknownFields: !0
              })).filter(X => X.source !== hGt.TEAM || !this.cursorRulesService.isTeamRuleDisabled(du(X.fullPath))),
              q = M3_(j, y),
              z = this.cursorRulesService.getTeamRules({
                includeDisabled: !0
              }).filter(X => this.cursorRulesService.isTeamRuleDisabled(X.filename)).map(X => X.filename),
              Y = new DG({
                rules: q,
                disabledTeamRules: z,
                env: x,
                repositoryInfo: p ? [{
                  relativeWorkspacePath: p.relativeWorkspacePath,
                  repoName: p.repoName,
                  repoOwner: p.repoOwner,
                  isTracked: p.isTracked,
                  isLocal: p.isLocal,
                  orthogonalTransformSeed: p.orthogonalTransformSeed,
                  pathEncryptionKey: p.pathEncryptionKey
                }] : [],
                customSubagents: b,
                tools: A.tools,
                mcpInstructions: A.mcpInstructions,
                mcpMetaToolOptions: this.mcpMetaToolEnabled ? A.mcpMetaToolOptions : void 0,
                mcpFileSystemOptions: F,
                supportsMcpAuth: !0,
                agentSkills: w,
                gitRepos: H,
                gitRepoInfoComplete: B,
                mcpInfoComplete: M,
                rulesInfoComplete: l !== void 0,
                envInfoComplete: f !== void 0,
                repositoryInfoComplete: g,
                customSubagentsInfoComplete: u !== void 0,
                agentSkillsInfoComplete: E,
                mcpFileSystemInfoComplete: O,
                gitStatusInfoComplete: G
              });
            this.injectLocalModeNonFileRules(Y);
            const Z = new zNn({
              result: {
                case: "success",
                value: new KNn({
                  requestContext: Y
                })
              }
            });
            return this.structuredLogService.debug("agent_exec", `${nor} buildFromPushedData completed`, this.getLogMetadata({
              cachePeekHit: {
                pushedRulesProto: l !== void 0,
                rawSubagents: u !== void 0,
                trackedState: h !== void 0,
                codebaseReference: p !== void 0,
                envStaticData: f !== void 0
              },
              latencyMs: performance.now() - a
            }, c)), Z;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            q2o(i, r, s);
          }
        }
      };
    }
  });
function U3_(e) {
  return e.startsWith("-");
}
async function z2o(e, t, n) {
  if (!e) return {
    isBlocked: !1
  };
  const r = t.getWorkspace().folders[0]?.uri,
    s = h => nN(h) || !r ? h : Ae.joinPath(r, h).fsPath,
    o = h => {
      const p = Ae.file(s(h));
      return n.shouldIgnoreUriSync(p)?.type === "adminBlock";
    },
    a = h => n.getBlockedChildPatternForListingPath(Ae.file(s(h))),
    c = pHh.some(h => new RegExp(`(?:^|[;&|]\\s*)${h}(?:\\s|$)`, "i").test(e)),
    l = [/(?:ls|stat|cat|head|tail|less|more|vi|vim|nano|rm|cp|mv|mkdir|rmdir|touch|chmod|chown|cd|pushd)\s+(?:[-\w]+\s+)*["']?([^\s"'|&;><]+)/gi, /(?:^|\s)(\.\/[^\s"'|&;><]+|[^\s"'|&;><]*\/[^\s"'|&;><]+)/g],
    u = [];
  for (const h of l) {
    let p;
    const g = new RegExp(h.source, h.flags);
    for (; (p = g.exec(e)) !== null;) {
      const v = (p[1] || p[0]).trim().replace(/^["']|["']$/g, "");
      if (!(!v || U3_(v))) {
        if (u.push(v), v && o(v)) return {
          isBlocked: !0,
          blockedPath: v
        };
        if (v && c) {
          const b = await a(v);
          if (b) return {
            isBlocked: !0,
            blockedPath: `${v} (contains blocked path: ${b})`
          };
        }
      }
    }
  }
  return {
    isBlocked: !1
  };
}
var pHh,
  mHh,
  gHh,
  fHh,
  $3_ = W({
    "shellExecutor.js"() {
      "use strict";

      I(), lte(), het(), ga(), Qt(), pHh = ["ls", "find", "tree", "dir", "stat"], mHh = class {
        constructor(e, t, n) {
          this.remoteShellExecutor = e, this.workspaceContextService = t, this.cursorIgnoreService = n;
        }
        async execute(e, t, n) {
          const i = await z2o(t.command, this.workspaceContextService, this.cursorIgnoreService);
          return i.isBlocked ? new z$({
            result: {
              case: "rejected",
              value: new _kt({
                command: t.command,
                workingDirectory: t.workingDirectory,
                reason: `Command blocked: access to "${i.blockedPath}" is restricted by admin policy`,
                isReadonly: !1
              })
            }
          }) : this.remoteShellExecutor.execute(e, t, n);
        }
      }, gHh = class {
        constructor(e, t, n) {
          this.remoteShellStreamExecutor = e, this.workspaceContextService = t, this.cursorIgnoreService = n;
        }
        async *execute(e, t, n) {
          const i = await z2o(t.command, this.workspaceContextService, this.cursorIgnoreService);
          if (i.isBlocked) {
            yield new SHs({
              event: {
                case: "rejected",
                value: new _kt({
                  command: t.command,
                  workingDirectory: t.workingDirectory,
                  reason: `Command blocked: access to "${i.blockedPath}" is restricted by admin policy`,
                  isReadonly: !1
                })
              }
            });
            return;
          }
          yield* this.remoteShellStreamExecutor.execute(e, t, n);
        }
      }, fHh = class {
        constructor(e, t, n) {
          this.remoteBackgroundShellExecutor = e, this.workspaceContextService = t, this.cursorIgnoreService = n;
        }
        async execute(e, t, n) {
          const i = await z2o(t.command, this.workspaceContextService, this.cursorIgnoreService);
          return i.isBlocked ? new kHs({
            result: {
              case: "rejected",
              value: new _kt({
                command: t.command,
                workingDirectory: t.workingDirectory,
                reason: `Command blocked: access to "${i.blockedPath}" is restricted by admin policy`,
                isReadonly: !1
              })
            }
          }) : this.remoteBackgroundShellExecutor.execute(e, t, n);
        }
      };
    }
  });
function K2o(e, t, n) {
  return {
    toolCallId: e.toolCallId,
    parentConversationId: e.parentConversationId ?? "",
    rootParentConversationId: e.rootParentConversationId,
    subagentType: e.subagentType,
    modelId: e.modelId,
    modelParameters: (e.modelParameters ?? []).length > 0 ? e.modelParameters.map(i => ({
      id: i.id,
      value: i.value
    })) : void 0,
    credentials: e.credentials,
    prompt: e.prompt,
    readonly: e.readonly,
    mode: e.mode,
    resumeAgentId: e.resumeAgentId,
    forkAgentId: e.forkAgentId,
    runInBackground: e.runInBackground,
    continuationConfig: e.continuationConfig,
    selectedContext: e.selectedContext,
    environment: e.environment,
    cloudBaseBranch: e.cloudBaseBranch,
    interrupt: e.interrupt === !0 ? !0 : void 0,
    idempotentReplayResume: n?.idempotentReplayResume,
    context: t.withDetached(),
    abortSignal: t.signal
  };
}
function vHh(e) {
  return e.success ? {
    status: "completed",
    finalMessage: e.finalMessage,
    toolCallCount: e.toolCallCount ?? 0
  } : e.terminationReason === "aborted" ? {
    status: "aborted",
    error: e.error ?? "Cloud subagent was aborted"
  } : {
    status: "error",
    error: e.error ?? "Unknown cloud subagent error"
  };
}
function H3_(e) {
  const {
    result: t,
    launch: n
  } = e;
  return {
    parentComposerId: e.parentComposerId,
    toolCallId: e.toolCallId,
    childComposerId: e.agentId,
    status: t.success ? "completed" : t.terminationReason === "aborted" || e.aborted ? "aborted" : "error",
    startTimeMs: n.startTimeMs,
    summary: t.success ? t.finalMessage : void 0,
    errorMessage: t.success ? void 0 : t.error,
    toolCallCount: t.toolCallCount,
    subagentType: n.args.subagentType,
    model: n.args.modelId,
    task: n.args.prompt
  };
}
function W3_(e) {
  switch (e.dataOrBlobId?.case) {
    case "data":
      return e.dataOrBlobId.value.length;
    case "blobIdWithData":
      return e.dataOrBlobId.value.data.length;
    default:
      return 0;
  }
}
function G3_(e) {
  let t = 0;
  for (const n of e.selectedVideos ?? []) t += W3_(n);
  return t;
}
function _Hh(e) {
  return {
    execute: async (t, n) => e.forceBackgroundByToolCallId(n.toolCallId)
  };
}
function bHh(e) {
  return {
    execute: async (t, n) => {
      try {
        const i = await e.awaitBackgroundSubagentBounded({
          composerId: n.agentId,
          timeoutMs: n.timeoutMs,
          abortSignal: t.signal
        });
        switch (i.status) {
          case "completed":
            return i.result.success ? new ytt({
              result: {
                case: "complete",
                value: new nio({
                  agentId: i.result.composerId || n.agentId,
                  transcriptPath: i.transcriptPath,
                  finalMessage: i.result.finalMessage,
                  toolCallCount: i.result.toolCallCount ?? 0
                })
              }
            }) : new ytt({
              result: {
                case: "error",
                value: new k2n({
                  agentId: i.result.composerId || n.agentId,
                  error: i.result.error ?? "Unknown subagent error"
                })
              }
            });
          case "stillRunning":
            return new ytt({
              result: {
                case: "stillRunning",
                value: new iio({
                  agentId: i.agentId,
                  transcriptPath: i.transcriptPath
                })
              }
            });
          case "notFound":
            return new ytt({
              result: {
                case: "notFound",
                value: new rio({
                  agentId: i.agentId
                })
              }
            });
        }
      } catch (i) {
        return new ytt({
          result: {
            case: "error",
            value: new k2n({
              agentId: n.agentId,
              error: Rg(i)
            })
          }
        });
      }
    }
  };
}