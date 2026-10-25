function VAe(e) {
        const t = e.githubRepo ? (() => {
          const [t, r] = e.githubRepo.split("/");
          return new G.xy({
            owner: t,
            repo: r
          });
        })() : void 0;
        return new G.D3({
          repository: t,
          gheApplication: e.gheApplication
        });
      }
      function YAe(e, t) {
        const r = e.instance_id?.trim() || void 0;
        switch (e.provider ?? "github") {
          case "gitlab":
            return {
              case: "gitlab",
              value: new G.tg({
                instanceId: r
              })
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: new G.zO({
                instanceId: r
              })
            };
          case "azure_devops":
            return {
              case: "azureDevops",
              value: new G.yk()
            };
          case "github":
            return {
              case: "github",
              value: VAe({
                githubRepo: e.github_repo,
                gheApplication: r ?? t
              })
            };
        }
      }
      const QAe = new WeakMap();
      function XAe(e, t) {
        return QAe.set(e, t), e;
      }
      function ZAe(e, t) {
        const r = t?.target;
        return void 0 !== r?.case && (e.scmTarget = function (e) {
          return e.instanceId ? `${e.targetCase}:${e.instanceId}` : e.targetCase;
        }({
          targetCase: r.case,
          instanceId: "github" === r.case ? r.value.gheApplication : "azureDevops" === r.case ? void 0 : r.value.instanceId
        })), e;
      }
      function eRe(e) {
        return e.CONNECT_SCM?.name ?? "ConnectScm";
      }
      const tRe = (e = {}) => {
        const {
            gheApplication: t,
            projectCoordinator: r
          } = e,
          n = !0 === r ? KAe : HAe;
        return Vz("CONNECT_SCM", {
          name: "ConnectScm",
          contextType: {
            type: "dynamic",
            conciseStaticContext: !0 === r ? "When source control blocks a worker start or no env has the repo. Pass repo_url (always off github.com), provider, github_repo. Never upfront." : "When user is blocked on connecting to GitHub."
          },
          descriptionGenerator: e => (e => {
            const t = eRe(e);
            return !0 === r ? `Show the user a Connect card when source control access is what blocks a code request: a worker start was refused because GitHub, GitLab, Bitbucket or Azure DevOps isn't connected or GitHub can't see the repository, or no environment holds the repository the user wants changed. Use it instead of asking how to proceed or sending the user elsewhere. Say in one line why the connection is needed, then call it. Pass repo_url whenever you know the repository's URL, always for one that is not on github.com (a GitHub Enterprise Server, self-hosted GitLab or Bitbucket Data Center host): its host picks the provider and instance. Otherwise pass provider for any host but GitHub and github_repo when you know the GitHub repository. Pass reconnect when a refusal says to reconnect. Never call it upfront, before you've hit that wall. The card stays in the chat and your turn ends; the user's answer arrives as a message. Call ${t} at most once per request.` : `Offer the user a Connect GitHub prompt when source-control access would unblock the task, such as reviewing pull requests, opening pull requests, or acting on a repository. The user may connect, skip, or the attempt may fail. Offer this on your own initiative at most once per conversation; after a skip or failure, don't re-offer it unless the user explicitly asks to use ${t}. Otherwise report what happened and continue without GitHub.`;
          })(e.allTools),
          parameters: n,
          execute: iW(n, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = jAe(o, (0, Ju.VI)(e.withName("connectScmExecute")), !1),
                a = n.repo_url?.trim() || void 0,
                c = new G.fW({
                  toolCallId: s.toolCallId,
                  target: YAe(n, t),
                  ...(!0 === n.reconnect ? {
                    reconnect: !0
                  } : {}),
                  ...(void 0 === a ? {} : {
                    repoUrl: a
                  })
                }),
                l = $Ae(c.target.case),
                u = new G.fW({
                  ...c,
                  repoUrl: void 0
                }),
                d = await async function (e, t, r) {
                  const n = await e.query(t, new L.Pd7({
                    query: {
                      case: "connectScmRequestQuery",
                      value: new G.$1({
                        args: r
                      })
                    }
                  }));
                  if ("connectScmRequestResponse" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for connect SCM query: ${n.result.case}`);
                  return n.result.value;
                }(r.listener, i.ctx, c);
              if ("rejected" === d.result.case) {
                const e = d.result.value.recordedArgs,
                  t = void 0 === e ? u : new G.fW({
                    ...e,
                    toolCallId: c.toolCallId
                  });
                throw XAe(new eW(d.result.value.reason || `User skipped connecting ${$Ae(t.target.case)}`), t);
              }
              if ("failed" === d.result.case) {
                const e = d.result.value.error || `Failed to connect ${l}`;
                throw XAe(new Yz({
                  clientVisibleErrorMessage: e,
                  modelVisibleErrorMessage: e,
                  error: e
                }), u);
              }
              const p = new G.iO({
                args: u,
                result: void 0
              });
              return await r.executeToolCall(i.ctx, zAe(p), s.toolCallId, async e => ZAe(new G.TK({
                result: {
                  case: "success",
                  value: new G.Lz()
                }
              }), c), e => zAe(new G.iO({
                ...p,
                result: e
              })));
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              GAe(o);
            }
          }, zAe(new G.iO())),
          render: async (e, t, r) => sc(function (e, t, r) {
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
                return UAe(e.result.value.reason) ? `The Connect ${r} card is now in this chat. If the request reached you from another agent, tell that agent in one line that the user needs to open this chat to connect ${r}, since it cannot see the card. If you have not said why ${r} is needed, say it in one line. End your turn without asking anything else. When the user connects, a "Connected ${r}" message arrives: then retry what was blocked once, and if it fails again (including a worker that cannot reach the repository), tell the user what still blocks it instead of retrying. If they skip, "Skipped connecting ${r}" arrives: then continue without ${r} and don't offer again.` : `The user chose to skip connecting ${r}. Don't offer again on your own; only call ${t} again if the user explicitly asks. Continue without ${r} for now.`;
              case void 0:
                return `Unknown error while connecting ${r}`;
              default:
                {
                  const t = e.result;
                  throw new Error(`Unhandled result case: ${String(t)}`);
                }
            }
          }(t, eRe(r.allTools), $Ae(t.scmTarget))),
          serializeError: e => {
            const t = e instanceof Error ? QAe.get(e) : void 0;
            if (e instanceof eW) {
              return zAe(new G.iO({
                args: t,
                result: ZAe(new G.TK({
                  result: {
                    case: "rejected",
                    value: new G.Uf({
                      reason: e.message
                    })
                  }
                }), t)
              }));
            }
            const r = e instanceof Yz ? e.clientVisibleErrorMessage : e instanceof Error ? e.message : String(e);
            return zAe(new G.iO({
              args: t,
              result: ZAe(new G.TK({
                result: {
                  case: "error",
                  value: new G.sr({
                    error: r
                  })
                }
              }), t)
            }));
          }
        });
      };
      var rRe = function (e, t, r) {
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
        nRe = function (e) {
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
      const sRe = ys.Ik({
        path: ys.Yj().describe("Absolute repository path for this branch update."),
        branchName: ys.Yj().describe("New active branch name.")
      });
      function oRe(e) {
        return new L.Dm_({
          tool: {
            case: "setActiveBranchToolCall",
            value: e
          }
        });
      }
      const iRe = (e, t) => Vz("SET_ACTIVE_BRANCH", {
        name: "SetActiveBranch",
        descriptionGenerator: e => "Set active git branch metadata for the current conversation and client UI. This directly controls which merge-base diff and related pull requests are shown to the user. Call this tool immediately when you are making changes on an existing feature branch, and call it immediately after committing changes to a new branch.",
        parameters: sRe,
        execute: iW(sRe, async (e, r, n, s) => {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = rRe(o, (0, Ju.VI)(e.withName("setActiveBranchExecute")), !1),
              a = new L.eus({
                path: n.path,
                branchName: n.branchName
              }),
              c = new L.bct({
                args: a,
                result: void 0
              });
            return r.executeToolCall(i.ctx, oRe(c), s.toolCallId, async e => (t.setActiveBranchName(n.branchName), await r.listener.sendUpdate(e, $.activeBranchChange(n.path, n.branchName)), new L.kxJ({
              result: {
                case: "success",
                value: new L.wBg()
              }
            })), e => oRe(new L.bct({
              ...c,
              result: e
            })));
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            nRe(o);
          }
        }, oRe(new L.bct())),
        render: async (e, t, r) => {
          switch (t.result.case) {
            case "success":
              return sc("Active branch updated.");
            case "error":
              return sc(`Error: ${t.result.value.error}`);
            case void 0:
              return sc("Unknown error");
            default:
              {
                const e = t.result;
                throw new Error(`Unhandled result case: ${String(e)}`);
              }
          }
        },
        serializeError: e => {
          const t = e instanceof Error ? e.message : String(e);
          return oRe(new L.bct({
            result: new L.kxJ({
              result: {
                case: "error",
                value: new L.ZKF({
                  error: t
                })
              }
            })
          }));
        }
      });
      function aRe(e, t, r) {
        const n = function (e, t) {
          return void 0 === t ? e : e.filter(e => {
            const r = l2[e.toolIdentifier];
            return void 0 !== r && t.has(r);
          });
        }(function (e, t) {
          return 0 === t.size ? e : e.filter(e => {
            const r = l2[e.toolIdentifier];
            return void 0 === r || !t.has(r);
          });
        }(t, new Set(e.featureFlags?.excludedTools ?? [])), void 0 !== e.featureFlags?.allowedTools ? new Set(e.featureFlags.allowedTools) : void 0);
        if (void 0 === r) return xz.fromTools(UCe(n, e.maxAdvertisedTools, e.loggingContext).tools);
        const {
          staticTools: s,
          dynamicTools: o
        } = function (e, t) {
          const r = [],
            n = [];
          for (const o of e) void 0 !== o.dynamicToolMetaRole || "customToolFormat" in o && void 0 !== o.customToolFormat || (s = o.contextType, "static" === s?.type) || "PLATFORM_ACTION" === o.toolIdentifier && bV(o.name) ? r.push(o) : h2(t, o.toolIdentifier) ? n.push(o) : r.push(o);
          var s;
          return {
            staticTools: r,
            dynamicTools: n
          };
        }(n, d2(e.featureFlags?.dynamicToolProfile, !0 !== e.isCloudMetaAgentParent && e.subagentConfig?.permissionMode !== CR.b$.READONLY));
        return xz.fromTools({
          staticTools: UCe(s, e.maxAdvertisedTools, e.loggingContext).tools,
          dynamicTools: o,
          dynamicToolRegistry: r
        });
      }
      const cRe = (0, pe.h)("@anysphere/agent:tool-config"),
        lRe = new Set(["TASK", "GET_MCP_TOOLS", "FETCH_MCP_RESOURCE", "LIST_MCP_RESOURCES"]),
        uRe = new Set(["READ", "WRITE", "STR_REPLACE", "LS"]);
      function dRe(e) {
        return e.filter(e => lRe.has(e.toolIdentifier) || uRe.has(e.toolIdentifier) || "invocation" === e.dynamicToolMetaRole);
      }
      function pRe(e) {
        return void 0 === e.taskToolProps ? xz.fromTools([]) : xz.fromTools([_Pe(e.resourceAccessor, e.modelInfo, {
          parentRequestedModelName: e.taskToolProps.parentRequestedModelName,
          parentModelParameters: e.taskToolProps.parentModelParameters,
          subagentCredentials: e.taskToolProps.subagentCredentials,
          useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
          attachedMediaUrlProvider: e.taskToolProps.attachedMediaUrlProvider,
          stateHandler: e.stateHandler
        }), eAe(e.resourceAccessor, e.modelInfo, {
          parentRequestedModelName: e.taskToolProps.parentRequestedModelName,
          parentModelParameters: e.taskToolProps.parentModelParameters,
          subagentCredentials: e.taskToolProps.subagentCredentials,
          useClientSideSubagent: e.featureFlags?.useClientSideSubagent,
          attachedMediaUrlProvider: e.taskToolProps.attachedMediaUrlProvider,
          stateHandler: e.stateHandler
        })]);
      }
      function mRe(e, t) {
        const {
            enableBrowserSubagentGating: r,
            includeBrowserUseSubagent: n
          } = t,
          s = e.mcpTools.filter(e => DG.rFE.has(e.providerIdentifier)).map(e => e.providerIdentifier),
          o = e.mcpTools.some(e => e.providerIdentifier === DG.riQ);
        return n && !o && void 0 !== e.loggingContext && cRe.info(e.loggingContext, "Browser subagent would be blocked because browser MCP tools are unavailable", {
          blocked: r,
          dryRun: !r,
          includeBrowserUseSubagent: n,
          enableBrowserSubagentGating: r,
          hasBrowserMcpTools: o,
          browserMcpProviderIdentifiers: s
        }), n && (!r || o);
      }
      function hRe(e, t) {
        return !!e?.enableNestedSubagents && (!0 === e?.enableCloudAsyncSubagents || !t);
      }
      function fRe(e) {
        return e.isGpt52 || e.isGpt52Codex || e.isGpt53Codex || e.isOpus45 || e.isOpus46;
      }
      function gRe(e) {
        return "dsv3-1018" === e || "dsv3-1205" === e || "cursor-0226" === e;
      }
      function yRe(e) {
        return e.agentType === TV.CLI && !0 === e.featureFlags?.enableCliReflectGeneralTool;
      }
      function wRe(e) {
        return e.agentType === TV.IDE && !0 === e.featureFlags?.disableTerminalOutputUiStreaming;
      }
      function vRe(e) {
        return {
          enableExecuteHookExec: !0 === e.enableExecuteHookExec,
          model: e.modelInfo?.modelName
        };
      }
      function _Re(e, t) {
        const r = t.useDynamicToolNamespaces ? new HQ({
            directToolRecoveryEnabled: t.directToolRecoveryEnabled
          }) : void 0,
          n = t.useDynamicToolNamespaces ? "GetDynamicTools" : "GetMcpTools",
          s = t.useDynamicToolNamespaces ? "CallDynamicTool" : "CallMcpTool";
        return e.push(qX(t.mcpMetaToolOptions, {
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
        })), e.push(d1({
          createReviewGate: _ge({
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
        })), e.push(ePe(t.resourceAccessor, {
          createReviewGate: ege({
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
      function bRe(e) {
        const t = [],
          r = () => dbe(e.resourceAccessor, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags),
          n = () => sbe(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags),
          s = () => B_e(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.featureFlags);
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
        return e.modelInfo.isGemini3 || t.push(W_e(e.resourceAccessor, e.formattingOptions, e.fileOperationLockManager, e.stateHandler, e.promptVersion, e.modelInfo, e.featureFlags)), t;
      }