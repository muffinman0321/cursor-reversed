var init_connect_scm = __esm({
  "../agent/dist/tools/scm/connect-scm.js"() {
    "use strict";

    init_dist7();
    init_dist2();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_connect_scm_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource111 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources111 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    CONNECT_SCM_PROVIDERS = ["github", "gitlab", "bitbucket", "azure_devops"];
    githubRepoSchema = external_exports.string().regex(/^[^\s/]+\/[^\s/]+$/, "Expected repository in 'owner/name' form").optional().describe("Optional repository in 'owner/name' form that the user wants connected. Provide it when the user named a specific repo so the connect flow can also prompt to install the app there.");
    parametersSchema28 = external_exports.object({
      github_repo: githubRepoSchema
    });
    projectCoordinatorParametersSchema = external_exports.object({
      provider: external_exports.enum(CONNECT_SCM_PROVIDERS).optional().describe("Source control provider to connect. Defaults to github."),
      github_repo: githubRepoSchema,
      instance_id: external_exports.string().optional().describe("GitHub Enterprise or self-hosted instance id. Prefer repo_url, whose host names the instance; pass this only with an id you were given."),
      repo_url: external_exports.string().optional().describe("URL of the repository the user wants changed, when you know it. Required for a repository that is not on github.com: its host decides the provider and the GitHub Enterprise or self-hosted instance."),
      reconnect: external_exports.boolean().optional().describe("True when a worker start refusal says to reconnect the integration.")
    });
    connectScmArgsByError = new WeakMap();
    createConnectScmTool = (options2 = {}) => {
      const {
        gheApplication,
        projectCoordinator
      } = options2;
      const schema2 = projectCoordinator === true ? projectCoordinatorParametersSchema : parametersSchema28;
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource111(env_1, createSpan(parentCtx.withName("connectScmExecute")), false);
          const repoUrl = rawArgs.repo_url?.trim() || void 0;
          const args = new ConnectScmArgs({
            toolCallId: meta.toolCallId,
            target: createTarget(rawArgs, gheApplication),
            ...(rawArgs.reconnect === true ? {
              reconnect: true
            } : {}),
            ...(repoUrl === void 0 ? {} : {
              repoUrl
            })
          });
          const label = connectScmTargetLabel(args.target.case);
          const argsWithoutRepoUrl = new ConnectScmArgs({
            ...args,
            repoUrl: void 0
          });
          const response = await queryConnectScm(interactionHandler.listener, spanCtxt.ctx, args);
          if (response.result.case === "rejected") {
            const recordedArgs = response.result.value.recordedArgs;
            const shownArgs = recordedArgs === void 0 ? argsWithoutRepoUrl : new ConnectScmArgs({
              ...recordedArgs,
              toolCallId: args.toolCallId
            });
            throw withConnectScmArgs(new ToolCallRejectedError(response.result.value.reason || `User skipped connecting ${connectScmTargetLabel(shownArgs.target.case)}`), shownArgs);
          }
          if (response.result.case === "failed") {
            const error3 = response.result.value.error || `Failed to connect ${label}`;
            throw withConnectScmArgs(new ToolCallError({
              clientVisibleErrorMessage: error3,
              modelVisibleErrorMessage: error3,
              error: error3
            }), argsWithoutRepoUrl);
          }
          const baseToolCall = new ConnectScmToolCall({
            args: argsWithoutRepoUrl,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createConnectScmToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            return withScmTarget(new ConnectScmResult({
              result: {
                case: "success",
                value: new ConnectScmSuccess()
              }
            }), args);
          }, result2 => createConnectScmToolCall(new ConnectScmToolCall({
            ...baseToolCall,
            result: result2
          })));
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources111(env_1);
        }
      };
      const render2 = async (_ctx, result, props) => {
        return createStringResult(resultToString13(result, getConnectScmToolName(props.allTools), connectScmTargetLabel(result.scmTarget)));
      };
      const description3 = allTools => {
        const toolName = getConnectScmToolName(allTools);
        if (projectCoordinator === true) {
          return `Show the user a Connect card when source control access is what blocks a code request: a worker start was refused because GitHub, GitLab, Bitbucket or Azure DevOps isn't connected or GitHub can't see the repository, or no environment holds the repository the user wants changed. Use it instead of asking how to proceed or sending the user elsewhere. Say in one line why the connection is needed, then call it. Pass repo_url whenever you know the repository's URL, always for one that is not on github.com (a GitHub Enterprise Server, self-hosted GitLab or Bitbucket Data Center host): its host picks the provider and instance. Otherwise pass provider for any host but GitHub and github_repo when you know the GitHub repository. Pass reconnect when a refusal says to reconnect. Never call it upfront, before you've hit that wall. The card stays in the chat and your turn ends; the user's answer arrives as a message. Call ${toolName} at most once per request.`;
        }
        return `Offer the user a Connect GitHub prompt when source-control access would unblock the task, such as reviewing pull requests, opening pull requests, or acting on a repository. The user may connect, skip, or the attempt may fail. Offer this on your own initiative at most once per conversation; after a skip or failure, don't re-offer it unless the user explicitly asks to use ${toolName}. Otherwise report what happened and continue without GitHub.`;
      };
      return createZodAgentTool("CONNECT_SCM", {
        name: "ConnectScm",
        contextType: {
          type: "dynamic",
          conciseStaticContext: projectCoordinator === true ? "When source control blocks a worker start or no env has the repo. Pass repo_url (always off github.com), provider, github_repo. Never upfront." : "When user is blocked on connecting to GitHub."
        },
        descriptionGenerator: props => description3(props.allTools),
        parameters: schema2,
        execute: withSafeParsedArgs(schema2, execute, createConnectScmToolCall(new ConnectScmToolCall())),
        render: render2,
        serializeError: error3 => {
          const args = error3 instanceof Error ? connectScmArgsByError.get(error3) : void 0;
          if (error3 instanceof ToolCallRejectedError) {
            const toolCall2 = new ConnectScmToolCall({
              args,
              result: withScmTarget(new ConnectScmResult({
                result: {
                  case: "rejected",
                  value: new ConnectScmRejected({
                    reason: error3.message
                  })
                }
              }), args)
            });
            return createConnectScmToolCall(toolCall2);
          }
          const errorMessage4 = error3 instanceof ToolCallError ? error3.clientVisibleErrorMessage : error3 instanceof Error ? error3.message : String(error3);
          const toolCall = new ConnectScmToolCall({
            args,
            result: withScmTarget(new ConnectScmResult({
              result: {
                case: "error",
                value: new ConnectScmError({
                  error: errorMessage4
                })
              }
            }), args)
          });
          return createConnectScmToolCall(toolCall);
        }
      });
    };
  }
});
function createSetActiveBranchToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "setActiveBranchToolCall",
      value: toolCall
    }
  });
}
var __addDisposableResource112, __disposeResources112, parametersSchema29, createSetActiveBranchTool;
var init_set_active_branch = __esm({
  "../agent/dist/tools/set-active-branch.js"() {
    "use strict";

    init_dist7();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_zod();
    init_common4();
    __addDisposableResource112 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources112 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    parametersSchema29 = external_exports.object({
      path: external_exports.string().describe("Absolute repository path for this branch update."),
      branchName: external_exports.string().describe("New active branch name.")
    });
    createSetActiveBranchTool = (_resourceAccessor, stateHandler) => {
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource112(env_1, createSpan(parentCtx.withName("setActiveBranchExecute")), false);
          const args = new SetActiveBranchArgs({
            path: rawArgs.path,
            branchName: rawArgs.branchName
          });
          const baseToolCall = new SetActiveBranchToolCall({
            args,
            result: void 0
          });
          return interactionHandler.executeToolCall(spanCtxt.ctx, createSetActiveBranchToolCall(baseToolCall), meta.toolCallId, async ctx => {
            stateHandler.setActiveBranchName(rawArgs.branchName);
            await interactionHandler.listener.sendUpdate(ctx, Updates.activeBranchChange(rawArgs.path, rawArgs.branchName));
            return new SetActiveBranchResult({
              result: {
                case: "success",
                value: new SetActiveBranchSuccess()
              }
            });
          }, result => createSetActiveBranchToolCall(new SetActiveBranchToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources112(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        switch (result.result.case) {
          case "success":
            return createStringResult("Active branch updated.");
          case "error":
            return createStringResult(`Error: ${result.result.value.error}`);
          case void 0:
            return createStringResult("Unknown error");
          default:
            {
              const _exhaustiveCheck = result.result;
              throw new Error(`Unhandled result case: ${String(_exhaustiveCheck)}`);
            }
        }
      };
      return createZodAgentTool("SET_ACTIVE_BRANCH", {
        name: "SetActiveBranch",
        descriptionGenerator: _props => "Set active git branch metadata for the current conversation and client UI. This directly controls which merge-base diff and related pull requests are shown to the user. Call this tool immediately when you are making changes on an existing feature branch, and call it immediately after committing changes to a new branch.",
        parameters: parametersSchema29,
        execute: withSafeParsedArgs(parametersSchema29, execute, createSetActiveBranchToolCall(new SetActiveBranchToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createSetActiveBranchToolCall(new SetActiveBranchToolCall({
            result: new SetActiveBranchResult({
              result: {
                case: "error",
                value: new SetActiveBranchError({
                  error: errorMessage4
                })
              }
            })
          }));
        }
      });
    };
  }
});
var init_tools = __esm({
  "../agent/dist/tools/index.js"() {
    "use strict";

    init_common14();
    init_report_bugfix_results();
    init_blame_by_file_path_bugbot();
    init_grep_bugbot();
    init_ls_bugbot();
    init_read_bugbot();
    init_computer_use3();
    init_record_screen4();
    init_reflect2();
    init_reflect_general();
    init_replace_env();
    init_setup_vm_environment();
    init_computer_use_subagent();
    init_common4();
    init_ask_question2();
    init_await();
    init_code_lineage();
    init_create_plan2();
    init_delete4();
    init_apply_patch();
    init_edit_notebook();
    init_multi_str_replace();
    init_str_replace();
    init_write5();
    init_fetch4();
    init_formatting();
    init_generate_image();
    init_generate_video();
    init_get_pr_code_tour();
    init_glob();
    init_goals();
    init_grep5();
    init_formatters();
    init_ls5();
    init_mini_swe_agent_bash3();
    init_mock_read_lints();
    init_pr_code_tour_edit_command();
    init_common17();
    init_image_utils();
    init_notebook_format();
    init_read5();
    init_read_lints();
    init_record_ci_investigation_findings();
    init_remote_hooks();
    init_search_conversations();
    init_semantic_search();
    init_target_directories_glob();
    init_prompts();
    init_sandbox_shared();
    init_shell5();
    init_shell_parser3();
    init_browser_use_subagent();
    init_bugbot_subagent();
    init_explore_subagent();
    init_fsd_subagent();
    init_models();
    init_security_review_subagent();
    init_subagent_config();
    init_subagent_fork();
    init_types7();
    init_switch_mode();
    init_todo();
    init_update_pr_code_tour();
    init_web_fetch2();
    init_web_search();
    init_x_search();
    init_core2();
    init_tool_result_system_reminders();
    init_clamp_advertised_tools();
    init_clamp_direct_mcp_tools();
    init_fetch_mcp_resource();
    init_get_mcp_tools();
    init_list_mcp_resources();
    init_mcp5();
    init_create_agent();
    init_meta_parent_task_common();
    init_send_final_summary();
    init_send_message();
    init_send_message_to_agent();
    init_send_to_user();
    init_update_current_step();
    init_pi2();
    init_reference_resolver();
    init_connect_scm();
    init_set_active_branch();
    init_subagent_forced_model_resolution();
    init_subagent_model_force_policy();
    init_subagent_registry();
    init_task();
    init_task_subagent_completion();
    init_task_subagent_preparation();
  }
});
function finalizeToolSet(props, tools, dynamicToolRegistry) {
  const filteredTools = filterAllowedProtoTools(filterExcludedProtoTools(tools, new Set(props.featureFlags?.excludedTools ?? [])), props.featureFlags?.allowedTools !== void 0 ? new Set(props.featureFlags.allowedTools) : void 0);
  if (dynamicToolRegistry === void 0) {
    return ToolSetHandle.fromTools(clampAdvertisedTools(filteredTools, props.maxAdvertisedTools, props.loggingContext).tools);
  }
  const {
    staticTools,
    dynamicTools
  } = partitionDynamicTools(filteredTools, getEffectiveDynamicToolProfile(props.featureFlags?.dynamicToolProfile, props.isCloudMetaAgentParent !== true && props.subagentConfig?.permissionMode !== CustomSubagentPermissionMode.READONLY));
  return ToolSetHandle.fromTools({
    staticTools: clampAdvertisedTools(staticTools, props.maxAdvertisedTools, props.loggingContext).tools,
    dynamicTools,
    dynamicToolRegistry
  });
}
var init_tool_set_finalization = __esm({
  "../agent/dist/configs/tool-set-finalization.js"() {
    "use strict";

    init_subagents_pb();
    init_core2();
    init_exclude_tools();
    init_clamp_advertised_tools();
  }
});
function assertNever2(value) {
  throw new Error(`Unreachable case: ${value}`);
}
function isCloudMetaAgentParentToolSession(props) {
  return props.isCloudMetaAgentParent === true;
}
function filterCloudMetaAgentParentTools(tools) {
  return tools.filter(tool => CLOUD_META_AGENT_PARENT_TOOL_IDENTIFIERS.has(tool.toolIdentifier) || CLOUD_META_AGENT_PARENT_STORE_MEMORY_TOOL_IDENTIFIERS.has(tool.toolIdentifier) || tool.dynamicToolMetaRole === "invocation");
}
function shouldUseGlassMetaParentAgentMode(props) {
  return props.featureFlags?.glassMetaParentAgent === true && props.featureFlags?.useClientSideSubagent === true;
}
function createGlassMetaParentToolSet(props) {
  if (props.taskToolProps === void 0) {
    return ToolSetHandle.fromTools([]);
  }
  return ToolSetHandle.fromTools([createMetaCreateTaskTool(props.resourceAccessor, props.modelInfo, {
    parentRequestedModelName: props.taskToolProps.parentRequestedModelName,
    parentModelParameters: props.taskToolProps.parentModelParameters,
    subagentCredentials: props.taskToolProps.subagentCredentials,
    useClientSideSubagent: props.featureFlags?.useClientSideSubagent,
    attachedMediaUrlProvider: props.taskToolProps.attachedMediaUrlProvider,
    stateHandler: props.stateHandler
  }), createMetaSendToTaskTool(props.resourceAccessor, props.modelInfo, {
    parentRequestedModelName: props.taskToolProps.parentRequestedModelName,
    parentModelParameters: props.taskToolProps.parentModelParameters,
    subagentCredentials: props.taskToolProps.subagentCredentials,
    useClientSideSubagent: props.featureFlags?.useClientSideSubagent,
    attachedMediaUrlProvider: props.taskToolProps.attachedMediaUrlProvider,
    stateHandler: props.stateHandler
  })]);
}
function shouldIncludeBrowserUseSubagent(props, options2) {
  const {
    enableBrowserSubagentGating,
    includeBrowserUseSubagent
  } = options2;
  const browserMcpProviderIdentifiers = props.mcpTools.filter(tool => BROWSER_MCP_PROVIDER_IDS.has(tool.providerIdentifier)).map(tool => tool.providerIdentifier);
  const hasBrowserMcpTools = props.mcpTools.some(tool => tool.providerIdentifier === CURSOR_IDE_BROWSER_PROVIDER_ID);
  const wouldBeBlocked = includeBrowserUseSubagent && !hasBrowserMcpTools;
  if (wouldBeBlocked && props.loggingContext !== void 0) {
    logger106.info(props.loggingContext, "Browser subagent would be blocked because browser MCP tools are unavailable", {
      blocked: enableBrowserSubagentGating,
      dryRun: !enableBrowserSubagentGating,
      includeBrowserUseSubagent,
      enableBrowserSubagentGating,
      hasBrowserMcpTools,
      browserMcpProviderIdentifiers
    });
  }
  return includeBrowserUseSubagent && (!enableBrowserSubagentGating || hasBrowserMcpTools);
}
function shouldIncludeTaskToolForSubagentDepth(props, toolset) {
  if (props.featureFlags?.cloudCoordinatorToolsEnabled === true && props.featureFlags?.cloudCoordinatorTaskEnabled !== true) {
    return false;
  }
  if (!(props.featureFlags?.enableSubagentTaskDepthLimit ?? false)) {
    return true;
  }
  if (props.loggingContext === void 0) {
    return true;
  }
  if (canSpawnSubagentsFromContext(props.loggingContext)) {
    return true;
  }
  logger106.info(props.loggingContext, "xcxc Task tool omitted for nested subagent depth limit", {
    toolset,
    requestId: getRequestId(props.loggingContext),
    parentRequestId: getParentRequestId(props.loggingContext),
    rootParentRequestId: getRootParentRequestId(props.loggingContext)
  });
  return false;
}
function shouldPreserveTaskToolForNestedSubagents(featureFlags, requireServerSideSubagent) {
  if (!(featureFlags?.enableNestedSubagents ?? false)) {
    return false;
  }
  if (featureFlags?.enableCloudAsyncSubagents === true) {
    return true;
  }
  return !requireServerSideSubagent;
}
function isGrindSwarmSubagentModelAllowed(modelInfo) {
  return modelInfo.isGpt52 || modelInfo.isGpt52Codex || modelInfo.isGpt53Codex || modelInfo.isOpus45 || modelInfo.isOpus46;
}
function isDsv3PromptVersion(promptVersion) {
  return promptVersion === "dsv3-1018" || promptVersion === "dsv3-1205" || promptVersion === "cursor-0226";
}
function shouldIncludeCliReflectGeneralTool(props) {
  return props.agentType === AgentType.CLI && props.featureFlags?.enableCliReflectGeneralTool === true;
}
function shouldIncludeConnectScmTool(props) {
  return props.agentType === AgentType.IDE && props.featureFlags?.enableConnectScm === true && props.featureFlags?.scmAlreadyConnected !== true;
}
function shouldDisableTerminalOutputUiStreaming(props) {
  return props.agentType === AgentType.IDE && props.featureFlags?.disableTerminalOutputUiStreaming === true;
}
function mcpRemoteHookFields(props) {
  return {
    enableExecuteHookExec: props.enableExecuteHookExec === true,
    model: props.modelInfo?.modelName
  };
}
function registerMcpMetaTools(tools, params) {
  const dynamicToolRegistry = params.useDynamicToolNamespaces ? new DynamicToolRegistry({
    directToolRecoveryEnabled: params.directToolRecoveryEnabled
  }) : void 0;
  const getToolsName = params.useDynamicToolNamespaces ? "GetDynamicTools" : "GetMcpTools";
  const callToolName = params.useDynamicToolNamespaces ? "CallDynamicTool" : "CallMcpTool";
  tools.push(createGetMcpToolsTool(params.mcpMetaToolOptions, {
    resourceAccessor: params.resourceAccessor,
    projectDir: params.projectDir,
    allowInteractiveMcpAuth: params.allowInteractiveMcpAuth,
    ...(dynamicToolRegistry ? {
      dynamicToolRegistry
    } : {}),
    omitBuiltinToolNamesFromDescription: params.omitBuiltinToolNamesFromDescription,
    toolName: getToolsName,
    callMcpToolName: callToolName,
    isMcpToolBlocked: params.isMcpToolBlocked
  }));
  tools.push(createCallMcpTool({
    createReviewGate: createSmartModeMcpReviewGate({
      smartModeClassifierMode: params.smartModeClassifierMode,
      smartModeClassifierShadowMode: params.smartModeClassifierShadowMode,
      devSmartModeClassifierBlockState: params.devSmartModeClassifierBlockState,
      devSmartModeClassifierDelayState: params.devSmartModeClassifierDelayState
    }),
    resourceAccessor: params.resourceAccessor,
    name: callToolName,
    mcpMetaToolOptions: params.mcpMetaToolOptions,
    getMcpToolsToolName: getToolsName,
    allowInteractiveMcpAuth: params.allowInteractiveMcpAuth,
    agentType: params.agentType,
    requestContext: params.requestContext,
    ...(dynamicToolRegistry ? {
      dynamicToolRegistry
    } : {}),
    isMcpToolBlocked: params.isMcpToolBlocked,
    steerReleaseReadOnlyTools: params.steerReleaseReadOnlyTools,
    enableExecuteHookExec: params.enableExecuteHookExec,
    model: params.model
  }));
  tools.push(createFetchMcpResourceTool(params.resourceAccessor, {
    createReviewGate: createSmartModeFetchMcpResourceReviewGate({
      smartModeClassifierMode: params.smartModeClassifierMode,
      smartModeClassifierShadowMode: params.smartModeClassifierShadowMode,
      devSmartModeClassifierBlockState: params.devSmartModeClassifierBlockState,
      devSmartModeClassifierDelayState: params.devSmartModeClassifierDelayState
    }),
    name: "FetchMcpResource",
    mcpMode: "meta_tool",
    agentType: params.agentType,
    requestContext: params.requestContext
  }));
  return dynamicToolRegistry;
}
function addHarnessTools(tools, resourceAccessor) {
  tools.push(createPiReadTool(resourceAccessor), createPiBashTool(resourceAccessor), createPiEditTool(resourceAccessor), createPiWriteTool(resourceAccessor), createPiGrepTool(resourceAccessor), createPiFindTool(resourceAccessor), createPiLsTool(resourceAccessor));
}
function isCiInvestigatorSubagent(props) {
  return props.subagentConfig !== void 0 && getSubagentTypeName(props.subagentConfig.subagent_type) === CI_INVESTIGATOR_SUBAGENT_TYPE;
}
function defaultAgentEditToolGenerator(props) {
  const result = [];
  const writeTool = () => createWriteTool(props.resourceAccessor, props.fileOperationLockManager, props.stateHandler, props.promptVersion, props.modelInfo, props.featureFlags);
  const strReplaceTool = () => createStrReplaceTool(props.resourceAccessor, props.formattingOptions, props.fileOperationLockManager, props.stateHandler, props.promptVersion, props.modelInfo, props.featureFlags);
  const applyPatchTool = () => createApplyPatchTool(props.resourceAccessor, props.formattingOptions, props.fileOperationLockManager, props.stateHandler, props.featureFlags);
  switch (props.modelInfo.vendor) {
    case "anthropic":
    case "google":
    case "xai":
    case "zai":
    case "unknown":
      {
        result.push(strReplaceTool());
        result.push(writeTool());
        break;
      }
    case "openai":
      {
        if (props.modelInfo.isGpt5Family) {
          result.push(applyPatchTool());
        } else {
          result.push(strReplaceTool());
          result.push(writeTool());
        }
        break;
      }
    case "cursor":
      {
        if (props.modelInfo.isGpt5Family) {
          result.push(applyPatchTool());
        } else {
          result.push(strReplaceTool());
          result.push(writeTool());
        }
        break;
      }
    default:
      {
        assertNever2(props.modelInfo.vendor);
      }
  }
  if (!props.modelInfo.isGemini3) {
    result.push(createEditNotebookTool(props.resourceAccessor, props.formattingOptions, props.fileOperationLockManager, props.stateHandler, props.promptVersion, props.modelInfo, props.featureFlags));
  }
  return result;
}
var logger106, CLOUD_META_AGENT_PARENT_TOOL_IDENTIFIERS, CLOUD_META_AGENT_PARENT_STORE_MEMORY_TOOL_IDENTIFIERS, defaultAgentToolsGenerator;