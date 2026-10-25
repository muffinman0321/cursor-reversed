function SX(e) {
        const t = e.githubRepo ? (() => {
          const [t, r] = e.githubRepo.split("/");
          return new fX.xy({
            owner: t,
            repo: r
          });
        })() : void 0;
        return new fX.D3({
          repository: t,
          gheApplication: e.gheApplication
        });
      }
      function kX(e, t) {
        const r = e.instance_id?.trim() || void 0;
        switch (e.provider ?? "github") {
          case "gitlab":
            return {
              case: "gitlab",
              value: new fX.tg({
                instanceId: r
              })
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: new fX.zO({
                instanceId: r
              })
            };
          case "azure_devops":
            return {
              case: "azureDevops",
              value: new fX.yk()
            };
          case "github":
            return {
              case: "github",
              value: SX({
                githubRepo: e.github_repo,
                gheApplication: r ?? t
              })
            };
        }
      }
      const IX = new WeakMap();
      function xX(e, t) {
        return IX.set(e, t), e;
      }
      function EX(e, t) {
        const r = t?.target;
        return void 0 !== r?.case && (e.scmTarget = function (e) {
          return e.instanceId ? `${e.targetCase}:${e.instanceId}` : e.targetCase;
        }({
          targetCase: r.case,
          instanceId: "github" === r.case ? r.value.gheApplication : "azureDevops" === r.case ? void 0 : r.value.instanceId
        })), e;
      }
      function CX(e) {
        return e.CONNECT_SCM?.name ?? "ConnectScm";
      }
      const TX = (e = {}) => {
        const {
            gheApplication: t,
            projectCoordinator: r
          } = e,
          n = !0 === r ? bX : _X;
        return Ar("CONNECT_SCM", {
          name: "ConnectScm",
          contextType: {
            type: "dynamic",
            conciseStaticContext: !0 === r ? "When source control blocks a worker start or no env has the repo. Pass repo_url (always off github.com), provider, github_repo. Never upfront." : "When user is blocked on connecting to GitHub."
          },
          descriptionGenerator: e => (e => {
            const t = CX(e);
            return !0 === r ? `Show the user a Connect card when source control access is what blocks a code request: a worker start was refused because GitHub, GitLab, Bitbucket or Azure DevOps isn't connected or GitHub can't see the repository, or no environment holds the repository the user wants changed. Use it instead of asking how to proceed or sending the user elsewhere. Say in one line why the connection is needed, then call it. Pass repo_url whenever you know the repository's URL, always for one that is not on github.com (a GitHub Enterprise Server, self-hosted GitLab or Bitbucket Data Center host): its host picks the provider and instance. Otherwise pass provider for any host but GitHub and github_repo when you know the GitHub repository. Pass reconnect when a refusal says to reconnect. Never call it upfront, before you've hit that wall. The card stays in the chat and your turn ends; the user's answer arrives as a message. Call ${t} at most once per request.` : `Offer the user a Connect GitHub prompt when source-control access would unblock the task, such as reviewing pull requests, opening pull requests, or acting on a repository. The user may connect, skip, or the attempt may fail. Offer this on your own initiative at most once per conversation; after a skip or failure, don't re-offer it unless the user explicitly asks to use ${t}. Otherwise report what happened and continue without GitHub.`;
          })(e.allTools),
          parameters: n,
          execute: $r(n, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = gX(o, (0, d.VI)(e.withName("connectScmExecute")), !1),
                c = n.repo_url?.trim() || void 0,
                l = new fX.fW({
                  toolCallId: s.toolCallId,
                  target: kX(n, t),
                  ...(!0 === n.reconnect ? {
                    reconnect: !0
                  } : {}),
                  ...(void 0 === c ? {} : {
                    repoUrl: c
                  })
                }),
                u = hX(l.target.case),
                p = new fX.fW({
                  ...l,
                  repoUrl: void 0
                }),
                m = await (0, i.Wy)(r.listener, a.ctx, l);
              if ("rejected" === m.result.case) {
                const e = m.result.value.recordedArgs,
                  t = void 0 === e ? p : new fX.fW({
                    ...e,
                    toolCallId: l.toolCallId
                  });
                throw xX(new qr(m.result.value.reason || `User skipped connecting ${hX(t.target.case)}`), t);
              }
              if ("failed" === m.result.case) {
                const e = m.result.value.error || `Failed to connect ${u}`;
                throw xX(new Jr({
                  clientVisibleErrorMessage: e,
                  modelVisibleErrorMessage: e,
                  error: e
                }), p);
              }
              const h = new fX.iO({
                args: p,
                result: void 0
              });
              return await r.executeToolCall(a.ctx, wX(h), s.toolCallId, async e => EX(new fX.TK({
                result: {
                  case: "success",
                  value: new fX.Lz()
                }
              }), l), e => wX(new fX.iO({
                ...h,
                result: e
              })));
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              yX(o);
            }
          }, wX(new fX.iO())),
          render: async (e, t, r) => (0, l.hU)(function (e, t, r) {
            switch (e.result.case) {
              case "success":
                return `Successfully connected the user's ${r} account. Source-control-dependent features (such as PR review) are now available.`;
              case "error":
                {
                  const n = e.result.value.error,
                    s = n.includes(`Connecting ${r} timed out`) || n.includes(`Connecting ${r} was canceled`);
                  return `${r} could not be connected: ${n}. Report the failure and continue without ${r} for this conversation.${s ? ` The user may still be completing authorization in their browser; if they later say they finished connecting, call ${t} again to re-check (it completes instantly when the connection exists).` : ` If the user says they have connected ${r} since, call ${t} again to re-check (it completes instantly when the connection exists).`}`;
                }
              case "rejected":
                return pX(e.result.value.reason) ? `The Connect ${r} card is now in this chat. If the request reached you from another agent, tell that agent in one line that the user needs to open this chat to connect ${r}, since it cannot see the card. If you have not said why ${r} is needed, say it in one line. End your turn without asking anything else. When the user connects, a "Connected ${r}" message arrives: then retry what was blocked once, and if it fails again (including a worker that cannot reach the repository), tell the user what still blocks it instead of retrying. If they skip, "Skipped connecting ${r}" arrives: then continue without ${r} and don't offer again.` : `The user chose to skip connecting ${r}. Don't offer again on your own; only call ${t} again if the user explicitly asks. Continue without ${r} for now.`;
              case void 0:
                return `Unknown error while connecting ${r}`;
              default:
                {
                  const t = e.result;
                  throw new Error(`Unhandled result case: ${String(t)}`);
                }
            }
          }(t, CX(r.allTools), hX(t.scmTarget))),
          serializeError: e => {
            const t = e instanceof Error ? IX.get(e) : void 0;
            if (e instanceof qr) {
              return wX(new fX.iO({
                args: t,
                result: EX(new fX.TK({
                  result: {
                    case: "rejected",
                    value: new fX.Uf({
                      reason: e.message
                    })
                  }
                }), t)
              }));
            }
            const r = e instanceof Jr ? e.clientVisibleErrorMessage : e instanceof Error ? e.message : String(e);
            return wX(new fX.iO({
              args: t,
              result: EX(new fX.TK({
                result: {
                  case: "error",
                  value: new fX.sr({
                    error: r
                  })
                }
              }), t)
            }));
          }
        });
      };
      var PX = function (e, t, r) {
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
        AX = function (e) {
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
      const JX = nt.Ik({
        path: nt.Yj().describe("Absolute repository path for this branch update."),
        branchName: nt.Yj().describe("New active branch name.")
      });
      function RX(e) {
        return new ts.Dm_({
          tool: {
            case: "setActiveBranchToolCall",
            value: e
          }
        });
      }
      const BX = (e, t) => Ar("SET_ACTIVE_BRANCH", {
        name: "SetActiveBranch",
        descriptionGenerator: e => "Set active git branch metadata for the current conversation and client UI. This directly controls which merge-base diff and related pull requests are shown to the user. Call this tool immediately when you are making changes on an existing feature branch, and call it immediately after committing changes to a new branch.",
        parameters: JX,
        execute: $r(JX, async (e, r, n, o) => {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = PX(i, (0, d.VI)(e.withName("setActiveBranchExecute")), !1),
              c = new ts.eus({
                path: n.path,
                branchName: n.branchName
              }),
              l = new ts.bct({
                args: c,
                result: void 0
              });
            return r.executeToolCall(a.ctx, RX(l), o.toolCallId, async e => (t.setActiveBranchName(n.branchName), await r.listener.sendUpdate(e, s.L.activeBranchChange(n.path, n.branchName)), new ts.kxJ({
              result: {
                case: "success",
                value: new ts.wBg()
              }
            })), e => RX(new ts.bct({
              ...l,
              result: e
            })));
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            AX(i);
          }
        }, RX(new ts.bct())),
        render: async (e, t, r) => {
          switch (t.result.case) {
            case "success":
              return (0, l.hU)("Active branch updated.");
            case "error":
              return (0, l.hU)(`Error: ${t.result.value.error}`);
            case void 0:
              return (0, l.hU)("Unknown error");
            default:
              {
                const e = t.result;
                throw new Error(`Unhandled result case: ${String(e)}`);
              }
          }
        },
        serializeError: e => {
          const t = e instanceof Error ? e.message : String(e);
          return RX(new ts.bct({
            result: new ts.kxJ({
              result: {
                case: "error",
                value: new ts.ZKF({
                  error: t
                })
              }
            })
          }));
        }
      });
      function MX(e, t, r) {
        const n = function (e, t) {
          return void 0 === t ? e : e.filter(e => {
            const r = th[e.toolIdentifier];
            return void 0 !== r && t.has(r);
          });
        }(function (e, t) {
          return 0 === t.size ? e : e.filter(e => {
            const r = th[e.toolIdentifier];
            return void 0 === r || !t.has(r);
          });
        }(t, new Set(e.featureFlags?.excludedTools ?? [])), void 0 !== e.featureFlags?.allowedTools ? new Set(e.featureFlags.allowedTools) : void 0);
        if (void 0 === r) return or.fromTools(rZ(n, e.maxAdvertisedTools, e.loggingContext).tools);
        const {
          staticTools: s,
          dynamicTools: o
        } = function (e, t) {
          const r = [],
            n = [];
          for (const o of e) void 0 !== o.dynamicToolMetaRole || "customToolFormat" in o && void 0 !== o.customToolFormat || (s = o.contextType, "static" === s?.type) || "PLATFORM_ACTION" === o.toolIdentifier && di(o.name) ? r.push(o) : ah(t, o.toolIdentifier) ? n.push(o) : r.push(o);
          var s;
          return {
            staticTools: r,
            dynamicTools: n
          };
        }(n, nh(e.featureFlags?.dynamicToolProfile, !0 !== e.isCloudMetaAgentParent && e.subagentConfig?.permissionMode !== ns.b$.READONLY));
        return or.fromTools({
          staticTools: rZ(s, e.maxAdvertisedTools, e.loggingContext).tools,
          dynamicTools: o,
          dynamicToolRegistry: r
        });
      }
      const qX = (0, u.h)("@anysphere/agent:tool-config"),
        OX = new Set(["TASK", "GET_MCP_TOOLS", "FETCH_MCP_RESOURCE", "LIST_MCP_RESOURCES"]),
        DX = new Set(["READ", "WRITE", "STR_REPLACE", "LS"]);
      function NX(e) {
        return e.filter(e => OX.has(e.toolIdentifier) || DX.has(e.toolIdentifier) || "invocation" === e.dynamicToolMetaRole);
      }
      function UX(e) {
        return void 0 === e.taskToolProps ? or.fromTools([]) : or.fromTools([DZ(e.resourceAccessor, e.modelInfo, {
          parentRequestedModelName: e.taskToolProps.parentRequestedModelName,
          parentModelParameters: e.taskToolProps.parentModelParameters,
          subagentCredentials: e.taskToolProps.subagentCredentials,
          useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
          attachedMediaUrlProvider: e.taskToolProps.attachedMediaUrlProvider,
          stateHandler: e.stateHandler
        }), wQ(e.resourceAccessor, e.modelInfo, {
          parentRequestedModelName: e.taskToolProps.parentRequestedModelName,
          parentModelParameters: e.taskToolProps.parentModelParameters,
          subagentCredentials: e.taskToolProps.subagentCredentials,
          useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
          attachedMediaUrlProvider: e.taskToolProps.attachedMediaUrlProvider,
          stateHandler: e.stateHandler
        })]);
      }
      function FX(e, t) {
        const {
            enableBrowserSubagentGating: r,
            includeBrowserUseSubagent: n
          } = t,
          s = e.mcpTools.filter(e => gt.rFE.has(e.providerIdentifier)).map(e => e.providerIdentifier),
          o = e.mcpTools.some(e => e.providerIdentifier === gt.riQ);
        return n && !o && void 0 !== e.loggingContext && qX.info(e.loggingContext, "Browser subagent would be blocked because browser MCP tools are unavailable", {
          blocked: r,
          dryRun: !r,
          includeBrowserUseSubagent: n,
          enableBrowserSubagentGating: r,
          hasBrowserMcpTools: o,
          browserMcpProviderIdentifiers: s
        }), n && (!r || o);
      }
      function $X(e, t) {
        return !!e?.enableNestedSubagents && (!0 === e?.enableCloudAsyncSubagents || !t);
      }
      function LX(e) {
        return e.isGpt52 || e.isGpt52Codex || e.isGpt53Codex || e.isOpus45 || e.isOpus46;
      }
      function jX(e) {
        return "dsv3-1018" === e || "dsv3-1205" === e || "cursor-0226" === e;
      }
      function GX(e) {
        return e.agentType === yi.CLI && !0 === e.featureFlags?.enableCliReflectGeneralTool;
      }
      function zX(e) {
        return e.agentType === yi.IDE && !0 === e.featureFlags?.disableTerminalOutputUiStreaming;
      }
      function HX(e) {
        return {
          enableExecuteHookExec: !0 === e.enableExecuteHookExec,
          model: e.modelInfo?.modelName
        };
      }
      function WX(e, t) {
        const r = t.useDynamicToolNamespaces ? new jc({
            directToolRecoveryEnabled: t.directToolRecoveryEnabled
          }) : void 0,
          n = t.useDynamicToolNamespaces ? "GetDynamicTools" : "GetMcpTools",
          s = t.useDynamicToolNamespaces ? "CallDynamicTool" : "CallMcpTool";
        return e.push(Ml(t.mcpMetaToolOptions, {
          resourceAccessor: t.resourceAccessor,
          projectDir: t.projectDir,
          allowInteractiveMcpAuth: t.allowInteractiveMcpAuth,
          ...(r ? {
            dynamicToolRegistry: r
          } : {}),
          omitBuiltinToolNamesFromDescription: t.omitBuiltinToolNamesFromDescription,
          toolName: n,
          callMcpToolName: s,
          isMcpToolBlocked: t.isMcpToolBlocked
        })), e.push(cp({
          createReviewGate: YD({
            smartModeClassifierMode: t.smartModeClassifierMode,
            smartModeClassifierShadowMode: t.smartModeClassifierShadowMode,
            devSmartModeClassifierBlockState: t.devSmartModeClassifierBlockState,
            devSmartModeClassifierDelayState: t.devSmartModeClassifierDelayState
          }),
          resourceAccessor: t.resourceAccessor,
          name: s,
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
        })), e.push(yZ(t.resourceAccessor, {
          createReviewGate: TD({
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
      function KX(e) {
        const t = [],
          r = () => tj(e.resourceAccessor, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags),
          n = () => KL(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags),
          s = () => xL(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.featureFlags);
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
            e.modelInfo.isGpt5Family ? t.push(s()) : (t.push(n()), t.push(r()));
            break;
          default:
            !function (e) {
              throw new Error(`Unreachable case: ${e}`);
            }(e.modelInfo.vendor);
        }
        return e.modelInfo.isGemini3 || t.push(OL(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags)), t;
      }