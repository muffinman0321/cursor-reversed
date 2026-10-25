var init_reflect_general = __esm({
  "../agent/dist/tools/cloud-agents/reflect-general.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_agent_pb();
    init_reflect_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource74 = function (env, value, async) {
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
    __disposeResources74 = (function (SuppressedError2) {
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
    REFLECT_GENERAL_TOOL_IDENTIFIER = "REFLECT_GENERAL";
    REFLECT_GENERAL_FIELD_DESCRIPTIONS = {
      unexpected_action_outcomes: "(1-2 sentences) Look through each tool you have tried so far and identify what changed in the command output, exit status, working directory state, filesystem state, or running processes, if anything. You must inspect the actual command results yourself to determine what happened. Then, in a few words, analyze each case where the command did *not* have the desired effect (e.g. it failed, produced no useful change, or changed the wrong thing). NEVER rely on past commentary alone; you MUST analyze the tool outputs yourself. Be precise about whether the observed results actually move you closer to satisfying the exact problem statement and submission criterion. For each surprising observation, analyze why it might have happened now that you are looking closely. Common cases: 1. Wrong tool/shell command inputs: you missed a flag, used the wrong flag, used the wrong command or tool, etc. 2. Wrong working directory or path: the tool/shell command ran but targeted the wrong repo, directory, or file. 3. Missing dependency, environment variable, or permission: the tool/shell command failed before doing the intended work. 4. State already set: the tool/shell command had no visible effect because the environment was already in the desired state. 5. Existing process or lock: a running server, watcher, pid, or lockfile prevented the tool/shell command from doing what you expected.",
      relevant_instructions: "(brief bullet points) Go through the instructions you've been given and highlight specific details that are relevant to the current environment state. Include the exact problem statement requirements and any explicit submission criterion.",
      scenario_analysis: "(1-2 sentences) Identify possible scenarios that you might be in. Start with scenarios explicitly referenced in the instructions, then go through any relevant general scenarios applicable to your current task (e.g. scenario where a dependency is missing, where the tool/shell command failed unexpectedly, where the tool/shell command already succeeded, where you are in the wrong directory, or where a background process is already running). For each scenario, briefly imagine the case where you are in that scenario, and the case where you are not.",
      critical_synthesis: "(1 sentence) Based on all of your analysis so far, reflect on whether you are on the right track to achieve your task, or have already completed it. If the task is not complete, how can you update your approach to be more effective and efficient?",
      next_steps: "Your decision for how to proceed based on your analysis. Do not claim completion unless the submission criterion is truly satisfied and you have tested the final code. Can be one of: 1. 'Continue with the current approach' 2. 'Try [new idea for what to do next]' 3. 'Move on to pre-submission testing of your changes' 4. 'Task is complete (<confidence_score>%)' [DO NOT SELECT WITHOUT FIRST VALIDATING SUBMISSION CRITERIA THROUGH TESTING]"
    };
    REFLECT_GENERAL_TOOL_DESCRIPTION = "Use the tool to troubleshoot when your tool usage or shell commands are not having the desired effect. Use it to check whether you are following the problem statement precisely, whether the submission criterion is truly met, whether you still need to test the code at the end, and whether you should explore an alternate approach if stuck. Be sure to make a decision about how to proceed using the `next_steps` field. The `Reflect` tool is expensive, so use it sparingly.\n(Critical Rules)\n* You must use the `next_steps` field to describe your decision for what to do next. \n* Before declaring completion, confirm pre-submission testing has been done and the submission criterion is actually satisfied. \n* Never use the `Reflect` tool if your previous message was a `Reflect` tool call.";
    createReflectGeneralTool = overrides => {
      const parametersSchema30 = createReflectGeneralParametersSchema(overrides);
      const toolDescription = overrides?.toolDescription ?? REFLECT_GENERAL_TOOL_DESCRIPTION;
      const toolResultSuffix = overrides?.toolResultSuffix;
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource74(env_1, createSpan(parentCtx.withName("reflectGeneralExecute")), false);
          const args = new ReflectArgs({
            unexpectedActionOutcomes: rawArgs.unexpected_action_outcomes ?? "",
            relevantInstructions: rawArgs.relevant_instructions ?? "",
            scenarioAnalysis: rawArgs.scenario_analysis ?? "",
            criticalSynthesis: rawArgs.critical_synthesis ?? "",
            nextSteps: rawArgs.next_steps ?? "",
            toolCallId: meta.toolCallId
          });
          const baseToolCall = new ReflectToolCall({
            args,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createReflectGeneralToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            return new ReflectResult({
              result: {
                case: "success",
                value: new ReflectSuccess({})
              }
            });
          }, result2 => createReflectGeneralToolCall(new ReflectToolCall({
            ...baseToolCall,
            result: result2
          })));
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources74(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        return createStringResult(resultToString(result, toolResultSuffix));
      };
      return createZodAgentTool(REFLECT_GENERAL_TOOL_IDENTIFIER, {
        name: "Reflect",
        descriptionGenerator: _props => toolDescription,
        parameters: parametersSchema30,
        execute: withSafeParsedArgs(parametersSchema30, execute, createReflectGeneralToolCall(new ReflectToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : String(error3);
          return createReflectGeneralToolCall(new ReflectToolCall({
            result: new ReflectResult({
              result: {
                case: "error",
                value: new ReflectError({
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
function createReplaceEnvToolCall(replaceEnvTool) {
  return new ToolCall({
    tool: {
      case: "replaceEnvToolCall",
      value: replaceEnvTool
    }
  });
}
function replaceEnvModeToProto(mode) {
  switch (mode) {
    case "custom":
      return ReplaceEnvMode.CUSTOM;
    case "clean_slate":
      return ReplaceEnvMode.CLEAN_SLATE;
    case "default":
      return ReplaceEnvMode.DEFAULT;
    default:
      {
        const _exhaustiveCheck = mode;
        return _exhaustiveCheck;
      }
  }
}
function buildReplaceEnvArgsFromToolCallArgs(rawArgs) {
  const mode = rawArgs.mode ?? "custom";
  const rawDockerfileContents = mode === "custom" ? rawArgs.config?.dockerfile_contents : void 0;
  const dockerfileContents = rawDockerfileContents !== void 0 && rawDockerfileContents.length > 0 ? rawDockerfileContents : void 0;
  const installScript = mode === "custom" ? rawArgs.config?.install_script ?? "" : "";
  const checkoutRefOverrides = (rawArgs.checkout_ref_overrides ?? []).map(override => new RepoCheckoutRefOverride({
    repoUrl: override.repo_url.trim(),
    ref: override.ref.trim()
  })).filter(override => override.repoUrl.length > 0 && override.ref.length > 0);
  return new ReplaceEnvArgs({
    mode: replaceEnvModeToProto(mode),
    ...(checkoutRefOverrides.length > 0 ? {
      checkoutRefOverrides
    } : {}),
    config: new ReplaceEnvConfig({
      ...(installScript.length > 0 ? {
        installScript
      } : {}),
      ...(mode === "custom" && dockerfileContents !== void 0 ? {
        dockerfileContents
      } : {})
    })
  });
}
function replaceEnvResultToString(result) {
  switch (result.result.case) {
    case "success":
      {
        const logs = result.result.value.setupLogs.trim();
        return logs.length > 0 ? `Replaced environment successfully.

Setup logs:
${logs}` : "Replaced environment successfully.";
      }
    case "failure":
      {
        const logs = result.result.value.setupLogs.trim();
        const errorMessage4 = result.result.value.errorMessage;
        return logs.length > 0 ? `Failed to replace environment: ${errorMessage4}

Setup logs:
${logs}` : `Failed to replace environment: ${errorMessage4}`;
      }
    case void 0:
      return "Failed to replace environment: unknown error";
    default:
      {
        const _exhaustiveCheck = result.result;
        return _exhaustiveCheck;
      }
  }
}
var __addDisposableResource75, __disposeResources75, replaceEnvToolModes, parametersSchema8, createReplaceEnvTool;
var init_replace_env = __esm({
  "../agent/dist/tools/cloud-agents/replace-env/replace-env.js"() {
    "use strict";

    init_dist7();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_replace_env_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource75 = function (env, value, async) {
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
    __disposeResources75 = (function (SuppressedError2) {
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
    replaceEnvToolModes = ["custom", "clean_slate", "default"];
    parametersSchema8 = external_exports.object({
      mode: external_exports.enum(replaceEnvToolModes).optional().describe("How to configure the replacement environment. Use `custom` (default) to provide a new install script and optional Dockerfile, `clean_slate` for the default base image with no install script or existing environment config, or `default` to re-read the repo/saved environment config without applying an override."),
      checkout_ref_overrides: external_exports.array(external_exports.object({
        repo_url: external_exports.string().describe("Repo to override. Any common form works (https/ssh/scp-style URL, `host/owner/repo`, or bare `owner/repo`); it is canonicalized before matching against the agent's repos."),
        ref: external_exports.string().describe("Branch, tag, or commit SHA to check out for this repo. A SHA results in a detached HEAD. It must already exist on the remote (commit and push first).")
      })).optional().describe("Optional, applies to all modes. Per-repo overrides for the git ref the replacement environment is rebuilt from, replacing whatever was pinned in the original start request. The ref determines where `.cursor/environment.json` is read from and the commit the new pod is built at. Only list the repos you want to override; unlisted repos keep their original ref. Commit and push your changes to the target ref first, since it is resolved from the remote. The tool call fails fast if a `repo_url` matches no known repo (or matches ambiguously) or if a `ref` is malformed; a ref that does not exist on the remote is not pre-checked and instead fails later while rebuilding the pod."),
      config: external_exports.object({
        install_script: external_exports.string().optional().describe("Required when mode is `custom`. Shell script to run while preparing the replacement environment. Use a single command for simple setups or a multiline script with one command per line for more complex installs. Leave unset for `clean_slate` and `default`."),
        dockerfile_contents: external_exports.string().optional().describe("Optional only when mode is `custom`. Inline Dockerfile contents used to build the replacement pod's base image before the install script runs. Leave unset to use the default base image. Ignored for `clean_slate` and `default`.")
      }).optional().describe("Environment configuration for `custom` mode: an install script and optional inline Dockerfile. Omit for `clean_slate` and `default`.")
    }).superRefine((args, ctx) => {
      const mode = args.mode ?? "custom";
      if (mode === "custom" && (args.config?.install_script === void 0 || args.config.install_script.trim().length === 0)) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["config", "install_script"],
          message: "`install_script` must be a non-empty string in custom mode"
        });
      }
      if (mode === "custom" && args.config?.dockerfile_contents !== void 0 && args.config.dockerfile_contents.trim().length === 0) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["config", "dockerfile_contents"],
          message: "`dockerfile_contents` must be non-empty when provided in custom mode"
        });
      }
      args.checkout_ref_overrides?.forEach((override, index) => {
        if (override.repo_url.trim().length === 0) {
          ctx.addIssue({
            code: external_exports.ZodIssueCode.custom,
            path: ["checkout_ref_overrides", index, "repo_url"],
            message: "`repo_url` must be a non-empty string"
          });
        }
        if (override.ref.trim().length === 0) {
          ctx.addIssue({
            code: external_exports.ZodIssueCode.custom,
            path: ["checkout_ref_overrides", index, "ref"],
            message: "`ref` must be a non-empty string"
          });
        }
      });
    }).describe("Replace the cloud-agent environment using an explicit mode: `custom`, `clean_slate`, or `default`.");
    createReplaceEnvTool = (_resourceAccessor, promptVersion) => {
      promptVersion = promptVersion ?? "latest";
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource75(env_1, createSpan(parentCtx.withName("replaceEnvExecute")), false);
          const args = buildReplaceEnvArgsFromToolCallArgs(rawArgs);
          const baseToolCall = new ReplaceEnvToolCall({
            args,
            result: void 0
          });
          return await interactionHandler.executeToolCall(spanCtxt.ctx, createReplaceEnvToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            return await queryReplaceEnv(interactionHandler.listener, spanCtxt.ctx, args);
          }, result => createReplaceEnvToolCall(new ReplaceEnvToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources75(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        return createStringResult(replaceEnvResultToString(result));
      };
      const name17 = "ReplaceEnv";
      const description3 = "Replace the current cloud-agent environment with a new pod. Choose `custom` mode to override the environment with a provided install script and optional inline Dockerfile. Choose `clean_slate` mode for the default base image with no install script and no existing environment config. Choose `default` mode to re-read the repo/saved environment config without applying an override. Use this when the current pod environment is unhealthy or needs a clean re-provisioning. On success, the cloud agent moves to the replacement environment. On failure, the original environment is kept.";
      return createZodAgentTool("REPLACE_ENV", {
        name: name17,
        contextType: {
          type: "static"
        },
        descriptionGenerator: _props => description3,
        parameters: parametersSchema8,
        execute: withSafeParsedArgs(parametersSchema8, execute, createReplaceEnvToolCall(new ReplaceEnvToolCall())),
        render: render2,
        serializeError: error3 => {
          const errorMessage4 = error3 instanceof Error ? error3.message : "Unknown replace env error";
          return createReplaceEnvToolCall(new ReplaceEnvToolCall({
            result: new ReplaceEnvResult({
              result: {
                case: "failure",
                value: {
                  errorMessage: errorMessage4,
                  setupLogs: ""
                }
              }
            })
          }));
        }
      });
    };
  }
});
function createSetupVmEnvironmentToolCall(setupVmEnvironmentTool) {
  return new ToolCall({
    tool: {
      case: "setupVmEnvironmentToolCall",
      value: setupVmEnvironmentTool
    }
  });
}
function getParametersSchema(enableDockerfileContents) {
  const base = external_exports.object({
    update_script: external_exports.string().describe(UPDATE_SCRIPT_DESCRIPTION)
  });
  if (!enableDockerfileContents) {
    return base;
  }
  return base.extend({
    dockerfile_contents: external_exports.string().optional().describe("Optional inline Dockerfile contents used to build the environment's base image. When provided, the environment is built from this Dockerfile (mapped to environment.json `build.dockerfileContents`) and the update script runs on top of it. Leave unset to use the default base image.")
  });
}
var __addDisposableResource76, __disposeResources76, UPDATE_SCRIPT_DESCRIPTION, createSetupVmEnvironmentTool;
var init_setup_vm_environment = __esm({
  "../agent/dist/tools/cloud-agents/setup-vm-environment/setup-vm-environment.js"() {
    "use strict";

    init_dist7();
    init_dist17();
    init_dist();
    init_agent_pb();
    init_setup_vm_environment_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource76 = function (env, value, async) {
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
    __disposeResources76 = (function (SuppressedError2) {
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
    UPDATE_SCRIPT_DESCRIPTION = "The update script that will be run on VM startup (after pulling the latest changes from the repository) before every cloud agent session to keep the development environment up to date. This is a command string, NOT a bash script file. Treat this as reliability-critical infrastructure: if this script breaks, future cloud agent pods may fail to start. Keep it super minimal and low-risk. For many simple codebases, the update script will simply be something like `npm install`, `pip install -r requirements.txt`, `uv sync`, etc. For more complex cases requiring multiple steps, use a multiline script with each command on its own line (do NOT use && to chain commands - use newlines instead). This should not include system dependencies that aren't part of the codebase, and it should NOT include service startup logic, migrations, test commands, build commands, or other brittle steps. Examples that MUST NOT be in the update script include `docker compose up`, `docker-compose up`, `pnpm dev`, `npm run dev`, and `python manage.py runserver`. Avoid shell-profile edits and ad-hoc environment-variable setup in the update script (for example `echo ... >> ~/.bashrc`, `source ~/.bashrc`, or `export FOO=bar`). If persistent shell customization is truly required, do it once during setup outside the update script (for example in the agent's `~/.bashrc`) and document it in AGENTS.md. If unsure, prefer fewer commands. Treat this as the \"automatic startup layer\" only; AGENTS.md is the place for durable human/agent operating guidance. The update script MUST be idempotent. It MUST also be robust when users do not merge your previous code changes. Do not assume files introduced only in your unmerged PR will exist on future runs (for example a newly added `package.json`); choose commands that are valid for the repository's current state or guard file-dependent commands accordingly. It will be executed from the /workspace directory (the root of the repository), so you should not need to specify the full path to the commands. Example multiline format:\nnpm install\npnpm run build:deps\npip install -r requirements.txt";
    createSetupVmEnvironmentTool = (_resourceAccessor, promptVersion, options2) => {
      promptVersion = promptVersion ?? "latest";
      const enableDockerfileContents = options2?.enableDockerfileContents ?? false;
      const parametersSchema30 = getParametersSchema(enableDockerfileContents);
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtxt = __addDisposableResource76(env_1, createSpan(parentCtx.withName("setupVmEnvironmentExecute")), false);
          const rawDockerfileContents = rawArgs.dockerfile_contents;
          const dockerfileContents = rawDockerfileContents !== void 0 && rawDockerfileContents.length > 0 ? rawDockerfileContents : void 0;
          const args = new SetupVmEnvironmentArgs({
            installCommand: rawArgs.update_script,
            ...(dockerfileContents !== void 0 ? {
              dockerfileContents
            } : {})
          });
          const baseToolCall = new SetupVmEnvironmentToolCall({
            args,
            result: void 0
          });
          const result = await interactionHandler.executeToolCall(spanCtxt.ctx, createSetupVmEnvironmentToolCall(baseToolCall), meta.toolCallId, async _ctx => {
            await querySetupVmEnvironment(interactionHandler.listener, spanCtxt.ctx, args);
            return new SetupVmEnvironmentResult({
              result: {
                case: "success",
                value: new SetupVmEnvironmentSuccess({})
              }
            });
          }, result2 => createSetupVmEnvironmentToolCall(new SetupVmEnvironmentToolCall({
            ...baseToolCall,
            result: result2
          })));
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources76(env_1);
        }
      };
      const render2 = async (_ctx, _result, _props) => {
        return createStringResult("Environment setup commands suggested successfully. The user will review them.");
      };
      const name17 = "SetupVmEnvironment";
      const baseDescription = "Suggest the update script to run on VM startup (after pulling the latest changes from the repository) before every cloud agent session to refresh dependencies for the user's project. Treat this as reliability-critical infrastructure: if this script breaks, future cloud agent pods may fail to start. Keep it super minimal and low-risk. For many simple codebases, the update script will simply be something like `npm install`, `pip install -r requirements.txt`, or `uv sync`. For more complex cases requiring multiple steps, provide a multiline script with each command on its own line (do NOT use && to chain commands - use newlines instead). The script should NOT include system dependencies that aren't part of the codebase, service startup logic, migrations, test commands, build commands, or other brittle steps (examples that MUST NOT be in the update script: `docker compose up`, `pnpm dev`, `npm run dev`, `python manage.py runserver`). Avoid shell-profile edits and ad-hoc environment-variable setup; put durable human/agent operating guidance in AGENTS.md instead. The update script MUST be idempotent and MUST be robust when users do not merge your previous code changes (do not assume files introduced only in an unmerged PR will exist on future runs). If unsure, prefer fewer commands. The user will be prompted to approve, edit, or reject this script before it is executed.";
      const description3 = enableDockerfileContents ? `${baseDescription} Optionally, supply inline Dockerfile contents to build the environment's base image from a custom Dockerfile before the update script runs.` : baseDescription;
      return createZodAgentTool("SETUP_VM_ENVIRONMENT", {
        name: name17,
        descriptionGenerator: _props => description3,
        parameters: parametersSchema30,
        execute: withSafeParsedArgs(parametersSchema30, execute, createSetupVmEnvironmentToolCall(new SetupVmEnvironmentToolCall())),
        render: render2,
        serializeError: _error => {
          return createSetupVmEnvironmentToolCall(new SetupVmEnvironmentToolCall({
            result: new SetupVmEnvironmentResult({
              result: {
                case: "success",
                value: new SetupVmEnvironmentSuccess({})
              }
            })
          }));
        }
      });
    };
  }
});
function preprocessLenientNumber(val) {
  if (val === void 0) {
    return void 0;
  }
  if (typeof val === "number") {
    return val;
  }
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (trimmed === "") {
      return val;
    }
    const num = Number(trimmed);
    if (Number.isNaN(num)) {
      return val;
    }
    return reportShim(stringifiedNumber.applied(num)).value;
  }
  return val;
}
function lenientNumber(schema2 = external_exports.number()) {
  return external_exports.preprocess(preprocessLenientNumber, schema2);
}
var stringifiedNumber;
var init_lenient_number = __esm({
  "../agent/dist/tools/lenient-number.js"() {
    "use strict";

    init_zod();
    init_shim();
    stringifiedNumber = defineShim({
      name: "stringified_number"
    });
  }
});
function waitingForSubagentError() {
  return new ToolCallArgParseError(WAITING_FOR_SUBAGENT_ERROR, ToolErrorClassification.NOOP);
}