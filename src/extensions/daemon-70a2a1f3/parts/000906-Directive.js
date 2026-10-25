"use strict";

    import_node_crypto23 = require("node:crypto");
    import_promises30 = require("node:fs/promises");
    import_node_os16 = require("node:os");
    import_node_path53 = require("node:path");
    init_dist8();
    init_dist();
    init_mcp_tool_annotations();
    init_dist4();
    init_mcp_pb();
    init_mcp7();
    __addDisposableResource36 = function (env, value, async) {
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
    __disposeResources36 = (function (SuppressedError2) {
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
    mcpFilesystemDivergence = createCounter("mcp.filesystem.divergence", {
      description: "Divergence detected between MCP lease state and filesystem state",
      labelNames: ["divergence_type", "mcp_source", "configured_servers", "mcp_version"]
    });
    mcpFilesystemSyncCheck = createCounter("mcp.filesystem.sync_check", {
      description: "MCP filesystem sync check executed",
      labelNames: ["synced", "mcp_source", "configured_servers", "mcp_version"]
    });
    mcpFilesystemSyncExpectedServers = createGauge("mcp.filesystem.sync_check.expected_servers", {
      description: "Number of expected MCP servers at last sync check",
      labelNames: ["mcp_source", "mcp_version"]
    });
    mcpFilesystemSyncActualServers = createGauge("mcp.filesystem.sync_check.actual_servers", {
      description: "Number of actual MCP servers on disk at last sync check",
      labelNames: ["mcp_source", "mcp_version"]
    });
    mcpFilesystemSyncServersMissing = createGauge("mcp.filesystem.sync_check.servers_missing", {
      description: "Number of expected MCP servers missing from disk at last sync check",
      labelNames: ["mcp_source", "mcp_version"]
    });
    mcpFilesystemSyncToolMismatches = createGauge("mcp.filesystem.sync_check.tool_mismatches", {
      description: "Number of MCP servers with tool count mismatches at last sync check",
      labelNames: ["mcp_source", "mcp_version"]
    });
    baseLogger = createLogger("McpFileSystemWriter");
    MCP_FS_STRUCTURED_LOG_OPT_IN_METADATA_KEY = "mcpFsStructuredLogOptIn";
    logger46 = {
      debug(ctx, message, metadata, options2) {
        baseLogger.debug(ctx, message, withStructuredLogOptIn(metadata, options2));
      },
      info(ctx, message, metadata, options2) {
        baseLogger.info(ctx, message, withStructuredLogOptIn(metadata, options2));
      },
      warn(ctx, message, metadata, options2) {
        baseLogger.warn(ctx, message, withStructuredLogOptIn(metadata, options2));
      },
      error(ctx, message, error3, metadata, options2) {
        baseLogger.error(ctx, message, error3, withStructuredLogOptIn(metadata, options2));
      }
    };
    MCPS_SUBDIR = "mcps";
    MCP_TOOLS_SUBDIR = "tools";
    SERVER_METADATA_FILENAME = "SERVER_METADATA.json";
    MCP_RESOURCES_SUBDIR = "resources";
    MCP_PROMPTS_SUBDIR = "prompts";
    STAGING_SUFFIX = "~staging";
    PREV_SUFFIX = "~prev";
    INSTRUCTIONS_FILENAME = "INSTRUCTIONS.md";
    STATUS_FILENAME = "STATUS.md";
    MCP_AUTH_TOOL_NAME2 = "mcp_auth";
    DEFAULT_MCP_AUTH_TOOL_DESCRIPTION = "Authenticate this MCP server so its tools can be used. Call this tool through your MCP tool-calling interface when STATUS.md indicates this server needs authentication.";
    DEFAULT_MCP_ERROR_STATUS_MESSAGE = "The MCP server errored. If this server is important for completing the task, concisely inform the user and ask them to check the MCP status in Cursor's Customize page > MCPs; otherwise continue with a different approach.";
    DEFAULT_MCP_NEEDS_AUTH_STATUS_MESSAGE = 'The MCP server needs authentication. Authenticate it by calling the `{authToolName}` tool for server "{serverIdentifier}" through your MCP tool-calling interface using an empty arguments object. If this server is important for completing the task, authenticate it first; otherwise continue with a different approach.';
    DEFAULT_MCP_NEEDS_AUTH_STATUS_MESSAGE_NO_VIRTUAL_TOOL = "This MCP server requires authentication before its tools can be used. Open Cursor's Customize page > MCPs, select this server, and use Authenticate/Reopen, or refresh credentials in your MCP configuration (for example mcp.json), then restart this environment. If this server is not required for the task, continue without it.";
    CURSOR_DIR_GITIGNORE_MANAGED_START = "# >>> CURSOR MANAGED BLOCK >>>";
    CURSOR_DIR_GITIGNORE_MANAGED_END = "# <<< CURSOR MANAGED BLOCK <<<";
    CURSOR_DIR_GITIGNORE_CONTENT = ["# Ignore everything in .cursor", "*", "# Un-ignore projects so we can descend to allowlisted subdirs", "!projects/", "projects/*", "!projects/*/", "projects/*/*", "# MCP tool descriptors, resources, prompts", "!projects/*/mcps/", "!projects/*/mcps/**", "# Agent transcripts for citation", "!projects/*/agent-transcripts/", "!projects/*/agent-transcripts/**", "# Terminal output files", "!projects/*/terminals/", "!projects/*/terminals/**", "# Conversation notes (shared scratchpad)", "!projects/*/agent-notes/", "!projects/*/agent-notes/**", "# Large tool output files", "!projects/*/agent-tools/", "!projects/*/agent-tools/**", "# Plugin cache (rules, skills, agents)", "!plugins/", "!plugins/**", "# Built-in Cursor skills", "!skills-cursor/", "!skills-cursor/**", "# User's personal skills", "!skills/", "!skills/**", "# User's personal slash commands", "!commands/", "!commands/**", "# User's plan files", "!plans/", "!plans/**", "# Subagent state/transcripts", "!subagents/", "!subagents/**", "# User-level cursor rules", "!rules/", "!rules/**"].join("\n");
    DEFAULT_DEBOUNCE_MS = 100;
    CLIENT_FETCH_TIMEOUT_MS = 15e3;