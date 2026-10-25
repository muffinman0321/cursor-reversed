"use strict";

    init_dist7();
    init_server();
    init_dist8();
    init_dist17();
    init_dist();
    init_dist4();
    init_agent_pb();
    init_subagent_exec_pb();
    init_subagents_pb();
    init_agent_v1();
    init_dist12();
    init_dist3();
    init_esm3();
    init_zod();
    init_dist33();
    init_shim();
    init_error_class_name();
    init_event_tracking();
    init_request_id();
    init_common4();
    init_composer_subagent_resolution();
    init_connect_error2();
    init_remote_hooks();
    init_image_processing();
    init_models();
    init_subagent_config();
    init_subagent_fork();
    init_types7();
    init_core2();
    init_lenient_array();
    init_lenient_boolean();
    init_subagent_forced_model_resolution();
    init_subagent_model_force_policy();
    init_subagent_registry();
    init_subagent_requested_model_resolution();
    init_task_subagent_completion();
    init_task_subagent_preparation();
    init_task_tool_name();
    __addDisposableResource68 = function (env, value, async) {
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
    __disposeResources68 = (function (SuppressedError2) {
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
    logger83 = createLogger("task-tool");
    requestedSubagentModelOutcome = createCounter("agent.task.requested_subagent_model", {
      description: "Explicit Task `model` args by resolution outcome and the model catalog format the parent saw",
      labelNames: ["outcome", "catalog_format"]
    });
    TASK_RESUME_SELF_SENTINEL = "self";
    SUBAGENT_STREAM_CLOSED_ERROR = "The subagent's connection closed before it finished (the run was torn down mid-flight). This is usually transient \u2014 please try again.";
    SubagentBlockedByHookError = class extends Error {
      constructor(message) {
        super(message);
        this.toolCallAuditOutcome = "denied";
        this.name = "SubagentBlockedByHookError";
      }
    };
    SubagentBlockedByHookError.telemetryName = "SubagentBlockedByHookError";
    PROVIDER_ERROR_PREFIX = "Provider error:";
    NOT_FOUND_ERROR_PREFIX = "Not found error:";
    API_ERROR_PREFIX = "API Error:";
    TASK_ERROR_SHAPE_MAX_JSON_CHARS = 4e3;
    TASK_ERROR_SHAPE_MAX_KEYS = 50;
    StreamingTaskInteractionListener = class {
      constructor(interactionHandler, toolCallId) {
        this.interactionHandler = interactionHandler;
        this.toolCallId = toolCallId;
      }
      async sendUpdate(ctx, update) {
        await this.interactionHandler.emitToolCallDelta(ctx, this.toolCallId, new ToolCallDelta({
          delta: {
            case: "taskToolCallDelta",
            value: new TaskToolCallDelta({
              interactionUpdate: update
            })
          }
        }));
      }
      async query(_ctx, query) {
        switch (query.query.case) {
          case "webSearchRequestQuery":
            return Responses.webSearchApproved(query.id);
          case "webFetchRequestQuery":
            return Responses.webFetchApproved(query.id);
          case "generateImageRequestQuery":
            return Responses.generateImageApproved(query.id);
          default:
            {
              throw new Error(`Unhandled interaction query type: ${query.query.case}`);
            }
        }
      }
    };
    modelAlias = defineShim({
      name: "task_model_alias"
    });
    modelCatalogAlias = defineShim({
      name: "task_model_catalog_alias"
    });
    modelCursorPrefix = defineShim({
      name: "task_model_cursor_prefix"
    });
    fastModelIgnored = defineShim({
      name: "task_fast_model_ignored"
    });
    composerModelHint = defineShim({
      name: "task_model_composer_hint"
    });
    fastSuffixDropped = defineShim({
      name: "task_model_fast_suffix_dropped"
    });
    requestedModelRoutes = {
      exact: {
        outcome: "resolved"
      },
      normalized: {
        outcome: "resolved",
        shim: modelAlias
      },
      catalog_alias: {
        outcome: "resolved",
        shim: modelCatalogAlias,
        notifies: true
      },
      cursor_prefix: {
        outcome: "resolved",
        shim: modelCursorPrefix,
        notifies: true
      },
      composer_hint: {
        outcome: "composer_hint",
        shim: composerModelHint,
        notifies: true
      },
      fast_suffix_dropped: {
        outcome: "fast_suffix_dropped",
        shim: fastSuffixDropped,
        notifies: true
      }
    };
    subagentTypeSpelling = defineShim({
      name: "task_subagent_type_spelling"
    });
    blankToUndefined = val => typeof val === "string" && val.trim() === "" ? void 0 : val;
    sameMachineSchema = external_exports.object({
      type: external_exports.literal("same_machine")
    }).strict().describe("Run on this machine, sharing its checkout and branch. The default.");
    selfHostedWorkerSchema = external_exports.object({
      type: external_exports.literal("self_hosted_worker"),
      worker_id: external_exports.string().min(1).describe("Worker to run on, from cursor-cloud-list-self-hosted-workers. Only your own machines can be targeted this way; use self_hosted_pool for a team pool worker. Check that tool's sharedAssignmentAllowed first: a shared worker runs this subagent alongside others, otherwise the subagent waits for the worker to free up.")
    }).strict().describe("Run on one specific self-hosted worker of your own. The subagent uses that machine's existing checkout and branch, so it cannot be given a base branch.");
    selfHostedPoolSchema = external_exports.object({
      type: external_exports.literal("self_hosted_pool"),
      pool: external_exports.string().optional().describe("Pool to draw a worker from. Defaults to the team's default pool."),
      labels: external_exports.record(external_exports.string()).optional().describe("Key/value labels a candidate worker must all match.")
    }).strict().describe("Run on any free worker in a self-hosted pool. Pool workers are claimed exclusively, so the subagent queues until one is free.");
    CATALOG_UPDATE_LOCATION_SUFFIX = ", or in the most recent <user_info_catalog_update> block on a later user turn";