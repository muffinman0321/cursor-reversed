"use strict";

    import_node_os21 = require("node:os");
    path30 = __toESM(require("node:path"), 1);
    import_node_path67 = require("node:path");
    init_dist7();
    init_dist8();
    init_dist();
    init_admin_mcp_tool_allowlist();
    init_mcp_tool_annotations();
    init_dist4();
    init_shell_exec_pb();
    init_api();
    init_dist3();
    init_libesm();
    init_common7();
    init_internal_paths();
    init_pending_decision_provider();
    init_permissions_path();
    init_read_control();
    init_admin_command_denylist2();
    init_ignore_service();
    __addDisposableResource49 = function (env, value, async) {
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
    __disposeResources49 = (function (SuppressedError2) {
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
    logger52 = createLogger("permissions-service");
    mcpAllowlistCheckResult = createCounter("local_exec.permissions.mcp_allowlist_check.result", {
      description: "Result of MCP allowlist checks at user and team levels per tool call.",
      labelNames: ["allowlist_scope", "outcome"]
    });
    READ_BOUNDARY_STRICTNESS = {
      workspace: 0,
      system: 1
    };
    ApprovableCommand = class {
      constructor(command, requestedPolicy, preapprovedPolicy, matchForms) {
        this.command = command;
        this.requestedPolicy = requestedPolicy;
        const preapproved = preapprovedPolicy !== void 0 && isPolicyStricterOrEqual(requestedPolicy, preapprovedPolicy);
        this.state = preapproved ? "preapproved" : "approvable";
        const fallback3 = [command.fullText.trim()].filter(Boolean);
        this.matchForms = matchForms && matchForms.length > 0 ? [...matchForms] : fallback3;
      }
      approveWithPolicy(policy) {
        if ((this.state === "approvable" || this.state === "preapproved") && isPolicyStricterOrEqual(this.requestedPolicy, policy)) {
          this.state = "allowlisted";
        }
      }
      deny() {
        this.state = "denied";
      }
      isRunnable() {
        return this.state === "preapproved" || this.state === "allowlisted";
      }
    };
    ADMIN_READ_BOUNDARY_REASON = "This reads a file outside your workspace and requires approval under your team's read policy.";
    USER_READ_BOUNDARY_REASON = "This reads a file outside your workspace.";
    CURSOR_SHARED_READ_SUBDIRS = ["skills", "skills-cursor", "rules", "plugins"];