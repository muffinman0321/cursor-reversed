var Bs = r(31489),
        Ds = function (e, t, r) {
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
        qs = function (e) {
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
      class Ns {
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Ds(r, (0, I.VI)(e.withName("LocalFetchExecutor.execute")), !1);
            const n = t.url;
            try {
              const e = await fetch(n),
                t = await e.text(),
                r = e.headers.get("content-type") || "text/plain";
              return new Bs.uN({
                result: {
                  case: "success",
                  value: new Bs.Uk({
                    url: n,
                    content: t,
                    statusCode: e.status,
                    contentType: r
                  })
                }
              });
            } catch (e) {
              return new Bs.uN({
                result: {
                  case: "error",
                  value: new Bs.fk({
                    url: n,
                    error: e.message
                  })
                }
              });
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            qs(r);
          }
        }
      }
      "function" == typeof SuppressedError && SuppressedError;
      var Fs = r(59903);
      const Us = -(2 ** 31),
        Ls = 2 ** 31 - 1;
      function $s(e) {
        return Number.isNaN(e) ? 0 : e < Us ? Us : e > Ls ? Ls : e;
      }
      function js(e) {
        if ("number" == typeof e && Number.isFinite(e) && !(e < 0)) return $s(Math.trunc(e));
      }
      const Gs = 0,
        zs = 13,
        Ws = 45,
        Hs = 48,
        Ks = 57,
        Vs = 58;
      class Ys {
        constructor() {
          this.lineEnd = 0, this.nextStart = 0;
        }
      }
      function Qs(e, t, r) {
        const n = e.length;
        if (t >= n) return !1;
        const s = e.indexOf("\n", t);
        if (-1 !== s) {
          const n = s > t && e.charCodeAt(s - 1) === zs;
          return r.lineEnd = n ? s - 1 : s, r.nextStart = s + 1, !0;
        }
        return r.lineEnd = n, r.nextStart = n, !0;
      }
      var Xs = r(27647),
        Zs = r(11197),
        eo = r(48570),
        to = r(80738),
        ro = function (e, t, r) {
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
        no = function (e) {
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
      const so = (0, An.Pu)("mcp.filesystem.divergence", {
          description: "Divergence detected between MCP lease state and filesystem state",
          labelNames: ["divergence_type", "mcp_source", "configured_servers", "mcp_version"]
        }),
        oo = (0, An.Pu)("mcp.filesystem.sync_check", {
          description: "MCP filesystem sync check executed",
          labelNames: ["synced", "mcp_source", "configured_servers", "mcp_version"]
        }),
        io = (0, An.wt)("mcp.filesystem.sync_check.expected_servers", {
          description: "Number of expected MCP servers at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        ao = (0, An.wt)("mcp.filesystem.sync_check.actual_servers", {
          description: "Number of actual MCP servers on disk at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        co = (0, An.wt)("mcp.filesystem.sync_check.servers_missing", {
          description: "Number of expected MCP servers missing from disk at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        lo = (0, An.wt)("mcp.filesystem.sync_check.tool_mismatches", {
          description: "Number of MCP servers with tool count mismatches at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        uo = (0, E.h)("McpFileSystemWriter"),
        po = "mcpFsStructuredLogOptIn";
      function mo(e, t) {
        return t?.includeStructuredLogs ? {
          ...(e ?? {}),
          [po]: !0
        } : e;
      }
      const ho = {
          debug(e, t, r, n) {
            uo.debug(e, t, mo(r, n));
          },
          info(e, t, r, n) {
            uo.info(e, t, mo(r, n));
          },
          warn(e, t, r, n) {
            uo.warn(e, t, mo(r, n));
          },
          error(e, t, r, n, s) {
            uo.error(e, t, r, mo(n, s));
          }
        },
        fo = "mcps",
        go = "tools",
        yo = "~staging",
        wo = "~prev",
        vo = "mcp_auth",
        _o = "Authenticate this MCP server so its tools can be used. Call this tool through your MCP tool-calling interface when STATUS.md indicates this server needs authentication.",
        bo = "# >>> CURSOR MANAGED BLOCK >>>",
        So = "# <<< CURSOR MANAGED BLOCK <<<",
        ko = ["# Ignore everything in .cursor", "*", "# Un-ignore projects so we can descend to allowlisted subdirs", "!projects/", "projects/*", "!projects/*/", "projects/*/*", "# MCP tool descriptors, resources, prompts", "!projects/*/mcps/", "!projects/*/mcps/**", "# Agent transcripts for citation", "!projects/*/agent-transcripts/", "!projects/*/agent-transcripts/**", "# Terminal output files", "!projects/*/terminals/", "!projects/*/terminals/**", "# Conversation notes (shared scratchpad)", "!projects/*/agent-notes/", "!projects/*/agent-notes/**", "# Large tool output files", "!projects/*/agent-tools/", "!projects/*/agent-tools/**", "# Plugin cache (rules, skills, agents)", "!plugins/", "!plugins/**", "# Built-in Cursor skills", "!skills-cursor/", "!skills-cursor/**", "# User's personal skills", "!skills/", "!skills/**", "# User's personal slash commands", "!commands/", "!commands/**", "# User's plan files", "!plans/", "!plans/**", "# Subagent state/transcripts", "!subagents/", "!subagents/**", "# User-level cursor rules", "!rules/", "!rules/**"].join("\n");
      function xo(e, t, r = 15e3) {
        let n;
        return Promise.race([e.catch(() => t), new Promise(e => {
          n = setTimeout(() => e(t), r);
        })]).finally(() => clearTimeout(n));
      }
      function Eo(e) {
        return e.replace(/[^a-zA-Z0-9_-]/g, "_");
      }
      function Io(e) {
        if (void 0 === e) return;
        const t = e.trim();
        return t.length > 0 ? t : void 0;
      }
      function To(e) {
        switch (e.kind) {
          case "loading":
            return "initializing";
          case "requires_authentication":
            return "needsAuth";
          case "ready":
            return "connected";
          case "error":
            return "error";
          default:
            return "disconnected";
        }
      }
      function Co(e) {
        if (Array.isArray(e)) return e.map(e => Co(e));
        if (null !== e && "object" == typeof e) {
          const t = Object.entries(e).filter(([, e]) => void 0 !== e).sort(([e], [t]) => e < t ? -1 : e > t ? 1 : 0).map(([e, t]) => [e, Co(t)]);
          return Object.fromEntries(t);
        }
        return e;
      }
      function Po(e) {
        return JSON.stringify(Co(e));
      }
      function Ao(e) {
        const t = e.map(e => ({
          value: e,
          key: Po(e)
        }));
        return t.sort((e, t) => e.key < t.key ? -1 : e.key > t.key ? 1 : 0), t.map(e => e.value);
      }
      function Ro(e) {
        const t = Ao(e.tools.map(e => ({
            name: e.toolName,
            description: e.description,
            inputSchema: e.inputSchema,
            outputSchema: e.outputSchema
          }))),
          r = Ao(e.resources.map(e => ({
            uri: e.uri,
            name: e.name,
            description: e.description,
            mimeType: e.mimeType
          }))),
          n = Ao(e.prompts.map(e => ({
            name: e.name,
            description: e.description,
            arguments: e.arguments
          })));
        return Po({
          id: e.serverIdentifier,
          name: e.serverName,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          tools: t,
          resources: r,
          prompts: n,
          instructions: e.instructions,
          status: e.status
        });
      }