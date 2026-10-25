function $Ze(e) {
        const t = e.githubRepo ? (() => {
          const [t, r] = e.githubRepo.split("/");
          return new ze.xy({
            owner: t,
            repo: r
          });
        })() : void 0;
        return new ze.D3({
          repository: t,
          gheApplication: e.gheApplication
        });
      }
      function qZe(e, t) {
        const r = e.instance_id?.trim() || void 0;
        switch (e.provider ?? "github") {
          case "gitlab":
            return {
              case: "gitlab",
              value: new ze.tg({
                instanceId: r
              })
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: new ze.zO({
                instanceId: r
              })
            };
          case "azure_devops":
            return {
              case: "azureDevops",
              value: new ze.yk()
            };
          case "github":
            return {
              case: "github",
              value: $Ze({
                githubRepo: e.github_repo,
                gheApplication: r ?? t
              })
            };
        }
      }
      const jZe = new WeakMap();
      function JZe(e, t) {
        return jZe.set(e, t), e;
      }
      function zZe(e, t) {
        const r = t?.target;
        return void 0 !== r?.case && (e.scmTarget = function (e) {
          return e.instanceId ? `${e.targetCase}:${e.instanceId}` : e.targetCase;
        }({
          targetCase: r.case,
          instanceId: "github" === r.case ? r.value.gheApplication : "azureDevops" === r.case ? void 0 : r.value.instanceId
        })), e;
      }
      function HZe(e) {
        return e.CONNECT_SCM?.name ?? "ConnectScm";
      }
      const WZe = (e = {}) => {
        const {
            gheApplication: t,
            projectCoordinator: r
          } = e,
          n = !0 === r ? BZe : UZe;
        return OY("CONNECT_SCM", {
          name: "ConnectScm",
          contextType: {
            type: "dynamic",
            conciseStaticContext: !0 === r ? "When source control blocks a worker start or no env has the repo. Pass repo_url (always off github.com), provider, github_repo. Never upfront." : "When user is blocked on connecting to GitHub."
          },
          descriptionGenerator: e => (e => {
            const t = HZe(e);
            return !0 === r ? `Show the user a Connect card when source control access is what blocks a code request: a worker start was refused because GitHub, GitLab, Bitbucket or Azure DevOps isn't connected or GitHub can't see the repository, or no environment holds the repository the user wants changed. Use it instead of asking how to proceed or sending the user elsewhere. Say in one line why the connection is needed, then call it. Pass repo_url whenever you know the repository's URL, always for one that is not on github.com (a GitHub Enterprise Server, self-hosted GitLab or Bitbucket Data Center host): its host picks the provider and instance. Otherwise pass provider for any host but GitHub and github_repo when you know the GitHub repository. Pass reconnect when a refusal says to reconnect. Never call it upfront, before you've hit that wall. The card stays in the chat and your turn ends; the user's answer arrives as a message. Call ${t} at most once per request.` : `Offer the user a Connect GitHub prompt when source-control access would unblock the task, such as reviewing pull requests, opening pull requests, or acting on a repository. The user may connect, skip, or the attempt may fail. Offer this on your own initiative at most once per conversation; after a skip or failure, don't re-offer it unless the user explicitly asks to use ${t}. Otherwise report what happened and continue without GitHub.`;
          })(e.allTools),
          parameters: n,
          execute: zY(n, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = DZe(s, (0, ph.VI)(e.withName("connectScmExecute")), !1),
                a = n.repo_url?.trim() || void 0,
                l = new ze.fW({
                  toolCallId: o.toolCallId,
                  target: qZe(n, t),
                  ...(!0 === n.reconnect ? {
                    reconnect: !0
                  } : {}),
                  ...(void 0 === a ? {} : {
                    repoUrl: a
                  })
                }),
                c = OZe(l.target.case),
                u = new ze.fW({
                  ...l,
                  repoUrl: void 0
                }),
                d = await async function (e, t, r) {
                  const n = await e.query(t, new X.Pd7({
                    query: {
                      case: "connectScmRequestQuery",
                      value: new ze.$1({
                        args: r
                      })
                    }
                  }));
                  if ("connectScmRequestResponse" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for connect SCM query: ${n.result.case}`);
                  return n.result.value;
                }(r.listener, i.ctx, l);
              if ("rejected" === d.result.case) {
                const e = d.result.value.recordedArgs,
                  t = void 0 === e ? u : new ze.fW({
                    ...e,
                    toolCallId: l.toolCallId
                  });
                throw JZe(new UY(d.result.value.reason || `User skipped connecting ${OZe(t.target.case)}`), t);
              }
              if ("failed" === d.result.case) {
                const e = d.result.value.error || `Failed to connect ${c}`;
                throw JZe(new DY({
                  clientVisibleErrorMessage: e,
                  modelVisibleErrorMessage: e,
                  error: e
                }), u);
              }
              const p = new ze.iO({
                args: u,
                result: void 0
              });
              return await r.executeToolCall(i.ctx, FZe(p), o.toolCallId, async e => zZe(new ze.TK({
                result: {
                  case: "success",
                  value: new ze.Lz()
                }
              }), l), e => FZe(new ze.iO({
                ...p,
                result: e
              })));
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              NZe(s);
            }
          }, FZe(new ze.iO())),
          render: async (e, t, r) => $c(function (e, t, r) {
            switch (e.result.case) {
              case "success":
                return `Successfully connected the user's ${r} account. Source-control-dependent features (such as PR review) are now available.`;
              case "error":
                {
                  const n = e.result.value.error,
                    o = n.includes(`Connecting ${r} timed out`) || n.includes(`Connecting ${r} was canceled`);
                  return `${r} could not be connected: ${n}. Report the failure and continue without ${r} for this conversation.${o ? ` The user may still be completing authorization in their browser; if they later say they finished connecting, call ${t} again to re-check (it completes instantly when the connection exists).` : ` If the user says they have connected ${r} since, call ${t} again to re-check (it completes instantly when the connection exists).`}`;
                }
              case "rejected":
                return MZe(e.result.value.reason) ? `The Connect ${r} card is now in this chat. If the request reached you from another agent, tell that agent in one line that the user needs to open this chat to connect ${r}, since it cannot see the card. If you have not said why ${r} is needed, say it in one line. End your turn without asking anything else. When the user connects, a "Connected ${r}" message arrives: then retry what was blocked once, and if it fails again (including a worker that cannot reach the repository), tell the user what still blocks it instead of retrying. If they skip, "Skipped connecting ${r}" arrives: then continue without ${r} and don't offer again.` : `The user chose to skip connecting ${r}. Don't offer again on your own; only call ${t} again if the user explicitly asks. Continue without ${r} for now.`;
              case void 0:
                return `Unknown error while connecting ${r}`;
              default:
                {
                  const t = e.result;
                  throw new Error(`Unhandled result case: ${String(t)}`);
                }
            }
          }(t, HZe(r.allTools), OZe(t.scmTarget))),
          serializeError: e => {
            const t = e instanceof Error ? jZe.get(e) : void 0;
            if (e instanceof UY) {
              return FZe(new ze.iO({
                args: t,
                result: zZe(new ze.TK({
                  result: {
                    case: "rejected",
                    value: new ze.Uf({
                      reason: e.message
                    })
                  }
                }), t)
              }));
            }
            const r = e instanceof DY ? e.clientVisibleErrorMessage : e instanceof Error ? e.message : String(e);
            return FZe(new ze.iO({
              args: t,
              result: zZe(new ze.TK({
                result: {
                  case: "error",
                  value: new ze.sr({
                    error: r
                  })
                }
              }), t)
            }));
          }
        });
      };
      var GZe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        YZe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const VZe = ys.Ik({
        path: ys.Yj().describe("Absolute repository path for this branch update."),
        branchName: ys.Yj().describe("New active branch name.")
      });
      function KZe(e) {
        return new X.Dm_({
          tool: {
            case: "setActiveBranchToolCall",
            value: e
          }
        });
      }
      const ZZe = (e, t) => OY("SET_ACTIVE_BRANCH", {
        name: "SetActiveBranch",
        descriptionGenerator: e => "Set active git branch metadata for the current conversation and client UI. This directly controls which merge-base diff and related pull requests are shown to the user. Call this tool immediately when you are making changes on an existing feature branch, and call it immediately after committing changes to a new branch.",
        parameters: VZe,
        execute: zY(VZe, async (e, r, n, o) => {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = GZe(s, (0, ph.VI)(e.withName("setActiveBranchExecute")), !1),
              a = new X.eus({
                path: n.path,
                branchName: n.branchName
              }),
              l = new X.bct({
                args: a,
                result: void 0
              });
            return r.executeToolCall(i.ctx, KZe(l), o.toolCallId, async e => (t.setActiveBranchName(n.branchName), await r.listener.sendUpdate(e, je.activeBranchChange(n.path, n.branchName)), new X.kxJ({
              result: {
                case: "success",
                value: new X.wBg()
              }
            })), e => KZe(new X.bct({
              ...l,
              result: e
            })));
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            YZe(s);
          }
        }, KZe(new X.bct())),
        render: async (e, t, r) => {
          switch (t.result.case) {
            case "success":
              return $c("Active branch updated.");
            case "error":
              return $c(`Error: ${t.result.value.error}`);
            case void 0:
              return $c("Unknown error");
            default:
              {
                const e = t.result;
                throw new Error(`Unhandled result case: ${String(e)}`);
              }
          }
        },
        serializeError: e => {
          const t = e instanceof Error ? e.message : String(e);
          return KZe(new X.bct({
            result: new X.kxJ({
              result: {
                case: "error",
                value: new X.ZKF({
                  error: t
                })
              }
            })
          }));
        }
      });
      function XZe(e, t, r) {
        const n = function (e, t) {
          return void 0 === t ? e : e.filter(e => {
            const r = Cme[e.toolIdentifier];
            return void 0 !== r && t.has(r);
          });
        }(function (e, t) {
          return 0 === t.size ? e : e.filter(e => {
            const r = Cme[e.toolIdentifier];
            return void 0 === r || !t.has(r);
          });
        }(t, new Set(e.featureFlags?.excludedTools ?? [])), void 0 !== e.featureFlags?.allowedTools ? new Set(e.featureFlags.allowedTools) : void 0);
        if (void 0 === r) return lY.fromTools(UVe(n, e.maxAdvertisedTools, e.loggingContext).tools);
        const {
          staticTools: o,
          dynamicTools: s
        } = function (e, t) {
          const r = [],
            n = [];
          for (const s of e) void 0 !== s.dynamicToolMetaRole || "customToolFormat" in s && void 0 !== s.customToolFormat || (o = s.contextType, "static" === o?.type) || "PLATFORM_ACTION" === s.toolIdentifier && DX(s.name) ? r.push(s) : Rme(t, s.toolIdentifier) ? n.push(s) : r.push(s);
          var o;
          return {
            staticTools: r,
            dynamicTools: n
          };
        }(n, Ame(e.featureFlags?.dynamicToolProfile, !0 !== e.isCloudMetaAgentParent && e.subagentConfig?.permissionMode !== q.b$.READONLY));
        return lY.fromTools({
          staticTools: UVe(o, e.maxAdvertisedTools, e.loggingContext).tools,
          dynamicTools: s,
          dynamicToolRegistry: r
        });
      }
      const QZe = (0, dt.h)("@anysphere/agent:tool-config"),
        eXe = new Set(["TASK", "GET_MCP_TOOLS", "FETCH_MCP_RESOURCE", "LIST_MCP_RESOURCES"]),
        tXe = new Set(["READ", "WRITE", "STR_REPLACE", "LS"]);
      function rXe(e) {
        return e.filter(e => eXe.has(e.toolIdentifier) || tXe.has(e.toolIdentifier) || "invocation" === e.dynamicToolMetaRole);
      }
      function nXe(e) {
        return void 0 === e.taskToolProps ? lY.fromTools([]) : lY.fromTools([vKe(e.resourceAccessor, e.modelInfo, {
          parentRequestedModelName: e.taskToolProps.parentRequestedModelName,
          parentModelParameters: e.taskToolProps.parentModelParameters,
          subagentCredentials: e.taskToolProps.subagentCredentials,
          useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
          attachedMediaUrlProvider: e.taskToolProps.attachedMediaUrlProvider,
          stateHandler: e.stateHandler
        }), XKe(e.resourceAccessor, e.modelInfo, {
          parentRequestedModelName: e.taskToolProps.parentRequestedModelName,
          parentModelParameters: e.taskToolProps.parentModelParameters,
          subagentCredentials: e.taskToolProps.subagentCredentials,
          useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
          attachedMediaUrlProvider: e.taskToolProps.attachedMediaUrlProvider,
          stateHandler: e.stateHandler
        })]);
      }
      function oXe(e, t) {
        const {
            enableBrowserSubagentGating: r,
            includeBrowserUseSubagent: n
          } = t,
          o = e.mcpTools.filter(e => GW.rFE.has(e.providerIdentifier)).map(e => e.providerIdentifier),
          s = e.mcpTools.some(e => e.providerIdentifier === GW.riQ);
        return n && !s && void 0 !== e.loggingContext && QZe.info(e.loggingContext, "Browser subagent would be blocked because browser MCP tools are unavailable", {
          blocked: r,
          dryRun: !r,
          includeBrowserUseSubagent: n,
          enableBrowserSubagentGating: r,
          hasBrowserMcpTools: s,
          browserMcpProviderIdentifiers: o
        }), n && (!r || s);
      }
      function sXe(e, t) {
        return !!e?.enableNestedSubagents && (!0 === e?.enableCloudAsyncSubagents || !t);
      }
      function iXe(e) {
        return e.isGpt52 || e.isGpt52Codex || e.isGpt53Codex || e.isOpus45 || e.isOpus46;
      }
      function aXe(e) {
        return "dsv3-1018" === e || "dsv3-1205" === e || "cursor-0226" === e;
      }
      function lXe(e) {
        return e.agentType === $X.CLI && !0 === e.featureFlags?.enableCliReflectGeneralTool;
      }
      function cXe(e) {
        return e.agentType === $X.IDE && !0 === e.featureFlags?.disableTerminalOutputUiStreaming;
      }
      function uXe(e) {
        return {
          enableExecuteHookExec: !0 === e.enableExecuteHookExec,
          model: e.modelInfo?.modelName
        };
      }
      function dXe(e, t) {
        const r = t.useDynamicToolNamespaces ? new l1({
            directToolRecoveryEnabled: t.directToolRecoveryEnabled
          }) : void 0,
          n = t.useDynamicToolNamespaces ? "GetDynamicTools" : "GetMcpTools",
          o = t.useDynamicToolNamespaces ? "CallDynamicTool" : "CallMcpTool";
        return e.push(e3(t.mcpMetaToolOptions, {
          resourceAccessor: t.resourceAccessor,
          projectDir: t.projectDir,
          allowInteractiveMcpAuth: t.allowInteractiveMcpAuth,
          ...(r ? {
            dynamicToolRegistry: r
          } : {}),
          omitBuiltinToolNamesFromDescription: t.omitBuiltinToolNamesFromDescription,
          toolName: n,
          callMcpToolName: o,
          isMcpToolBlocked: t.isMcpToolBlocked
        })), e.push(C5({
          createReviewGate: TLe({
            smartModeClassifierMode: t.smartModeClassifierMode,
            smartModeClassifierShadowMode: t.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: t.devSmartModeClassifierBlockState,
            devSmartModeClassifierDelayState: t.devSmartModeClassifierDelayState
          }),
          resourceAccessor: t.resourceAccessor,
          name: o,
          mcpMetaToolOptions: t.mcpMetaToolOptions,
          getMcpToolsToolName: n,
          allowInteractiveMcpAuth: t.allowInteractiveMcpAuth,
          agentType: t.agentType,
          requestContext: t.requestContext,
          ...(r ? {
            dynamicToolRegistry: r
          } : {}),
          isMcpToolBlocked: t.isMcpToolBlocked,
          steerReleaseReadOnlyTools: t.steerReleaseReadOnlyTools,
          enableExecuteHookExec: t.enableExecuteHookExec,
          model: t.model
        })), e.push(XVe(t.resourceAccessor, {
          createReviewGate: sLe({
            smartModeClassifierMode: t.smartModeClassifierMode,
            smartModeClassifierShadowMode: t.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: t.devSmartModeClassifierBlockState,
            devSmartModeClassifierDelayState: t.devSmartModeClassifierDelayState
          }),
          name: "FetchMcpResource",
          mcpMode: "meta_tool",
          agentType: t.agentType,
          requestContext: t.requestContext
        })), r;
      }
      function pXe(e) {
        const t = [],
          r = () => pje(e.resourceAccessor, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags),
          n = () => sje(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags),
          o = () => Fqe(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.featureFlags);
        switch (e.modelInfo.vendor) {
          case "anthropic":
          case "google":
          case "xai":
          case "zai":
          case "unknown":
            t.push(n()), t.push(r());
            break;
          case "openai":
          case "cursor":
            e.modelInfo.isGpt5Family ? t.push(o()) : (t.push(n()), t.push(r()));
            break;
          default:
            !function (e) {
              throw new Error(`Unreachable case: ${e}`);
            }(e.modelInfo.vendor);
        }
        return e.modelInfo.isGemini3 || t.push(Gqe(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags)), t;
      }