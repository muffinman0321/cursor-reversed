var Us = r(31489),
        Fs = function (e, t, r) {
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
        $s = function (e) {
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
      class Ls {
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Fs(r, (0, E.VI)(e.withName("LocalFetchExecutor.execute")), !1);
            const n = t.url;
            try {
              const e = await fetch(n),
                t = await e.text(),
                r = e.headers.get("content-type") || "text/plain";
              return new Us.uN({
                result: {
                  case: "success",
                  value: new Us.Uk({
                    url: n,
                    content: t,
                    statusCode: e.status,
                    contentType: r
                  })
                }
              });
            } catch (e) {
              return new Us.uN({
                result: {
                  case: "error",
                  value: new Us.fk({
                    url: n,
                    error: e.message
                  })
                }
              });
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            $s(r);
          }
        }
      }
      class js {
        constructor(e) {
          this.workspacePath = e, this.changes = new Map(), this.listeners = new Set();
        }
        subscribe(e) {
          return this.listeners.add(e), () => {
            this.listeners.delete(e);
          };
        }
        notify(e) {
          for (const t of this.listeners) t(e);
        }
        async trackChange(e, t, r, n) {
          const s = this.changes.get(e);
          if (s) {
            const t = s.before,
              o = n || s.metadata;
            if (t === r || void 0 === t && void 0 === r) this.changes.delete(e), this.notify();else {
              const n = {
                path: e,
                before: t,
                after: r,
                metadata: o
              };
              this.changes.set(e, n), this.notify(n);
            }
          } else {
            const s = {
              path: e,
              before: t,
              after: r,
              metadata: n
            };
            this.changes.set(e, s), this.notify(s);
          }
        }
        getChanges() {
          return Array.from(this.changes.values());
        }
        getChange(e) {
          return this.changes.get(e);
        }
        hasChange(e) {
          return this.changes.has(e);
        }
        accept(e) {
          const t = this.changes.get(e);
          this.changes.delete(e), this.notify(t);
        }
        acceptAll() {
          this.changes.clear(), this.notify();
        }
        async reject(e) {
          const t = this.changes.get(e);
          if (t) try {
            void 0 === t.before && void 0 !== t.after ? await (0, n.unlink)(e) : (void 0 !== t.before && void 0 === t.after || void 0 !== t.before && void 0 !== t.after) && (await (0, ke.x3)(e, t.before, this.workspacePath));
          } catch {} finally {
            this.changes.delete(e), this.notify(t);
          }
        }
        async rejectAll() {
          const e = Array.from(this.changes.keys());
          await Promise.all(e.map(e => this.reject(e)));
        }
        clear() {
          const e = this.changes.values().next().value;
          this.changes.clear(), this.notify(e);
        }
        get size() {
          return this.changes.size;
        }
        dispose() {
          this.changes.clear(), this.listeners.clear();
        }
      }
      "function" == typeof SuppressedError && SuppressedError;
      var Gs = r(59903);
      const zs = -(2 ** 31),
        Hs = 2 ** 31 - 1;
      function Ws(e) {
        return Number.isNaN(e) ? 0 : e < zs ? zs : e > Hs ? Hs : e;
      }
      function Ks(e) {
        if ("number" == typeof e && Number.isFinite(e) && !(e < 0)) return Ws(Math.trunc(e));
      }
      const Vs = 0,
        Ys = 13,
        Zs = 45,
        Qs = 48,
        Xs = 57,
        eo = 58;
      class to {
        constructor() {
          this.lineEnd = 0, this.nextStart = 0;
        }
      }
      function ro(e, t, r) {
        const n = e.length;
        if (t >= n) return !1;
        const s = e.indexOf("\n", t);
        if (-1 !== s) {
          const n = s > t && e.charCodeAt(s - 1) === Ys;
          return r.lineEnd = n ? s - 1 : s, r.nextStart = s + 1, !0;
        }
        return r.lineEnd = n, r.nextStart = n, !0;
      }
      var no = r(27129),
        so = r(11197),
        oo = r(48570),
        io = r(80738),
        ao = function (e, t, r) {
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
        co = function (e) {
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
      const lo = (0, Jn.Pu)("mcp.filesystem.divergence", {
          description: "Divergence detected between MCP lease state and filesystem state",
          labelNames: ["divergence_type", "mcp_source", "configured_servers", "mcp_version"]
        }),
        uo = (0, Jn.Pu)("mcp.filesystem.sync_check", {
          description: "MCP filesystem sync check executed",
          labelNames: ["synced", "mcp_source", "configured_servers", "mcp_version"]
        }),
        po = (0, Jn.wt)("mcp.filesystem.sync_check.expected_servers", {
          description: "Number of expected MCP servers at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        mo = (0, Jn.wt)("mcp.filesystem.sync_check.actual_servers", {
          description: "Number of actual MCP servers on disk at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        ho = (0, Jn.wt)("mcp.filesystem.sync_check.servers_missing", {
          description: "Number of expected MCP servers missing from disk at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        fo = (0, Jn.wt)("mcp.filesystem.sync_check.tool_mismatches", {
          description: "Number of MCP servers with tool count mismatches at last sync check",
          labelNames: ["mcp_source", "mcp_version"]
        }),
        go = (0, x.h)("McpFileSystemWriter"),
        yo = "mcpFsStructuredLogOptIn";
      function wo(e, t) {
        return t?.includeStructuredLogs ? {
          ...(e ?? {}),
          [yo]: !0
        } : e;
      }
      const vo = {
          debug(e, t, r, n) {
            go.debug(e, t, wo(r, n));
          },
          info(e, t, r, n) {
            go.info(e, t, wo(r, n));
          },
          warn(e, t, r, n) {
            go.warn(e, t, wo(r, n));
          },
          error(e, t, r, n, s) {
            go.error(e, t, r, wo(n, s));
          }
        },
        _o = "mcps",
        bo = "tools",
        So = "~staging",
        ko = "~prev",
        Io = "mcp_auth",
        xo = "Authenticate this MCP server so its tools can be used. Call this tool through your MCP tool-calling interface when STATUS.md indicates this server needs authentication.",
        Eo = "# >>> CURSOR MANAGED BLOCK >>>",
        Co = "# <<< CURSOR MANAGED BLOCK <<<",
        To = ["# Ignore everything in .cursor", "*", "# Un-ignore projects so we can descend to allowlisted subdirs", "!projects/", "projects/*", "!projects/*/", "projects/*/*", "# MCP tool descriptors, resources, prompts", "!projects/*/mcps/", "!projects/*/mcps/**", "# Agent transcripts for citation", "!projects/*/agent-transcripts/", "!projects/*/agent-transcripts/**", "# Terminal output files", "!projects/*/terminals/", "!projects/*/terminals/**", "# Conversation notes (shared scratchpad)", "!projects/*/agent-notes/", "!projects/*/agent-notes/**", "# Large tool output files", "!projects/*/agent-tools/", "!projects/*/agent-tools/**", "# Plugin cache (rules, skills, agents)", "!plugins/", "!plugins/**", "# Built-in Cursor skills", "!skills-cursor/", "!skills-cursor/**", "# User's personal skills", "!skills/", "!skills/**", "# User's personal slash commands", "!commands/", "!commands/**", "# User's plan files", "!plans/", "!plans/**", "# Subagent state/transcripts", "!subagents/", "!subagents/**", "# User-level cursor rules", "!rules/", "!rules/**"].join("\n");
      function Po(e, t, r = 15e3) {
        let n;
        return Promise.race([e.catch(() => t), new Promise(e => {
          n = setTimeout(() => e(t), r);
        })]).finally(() => clearTimeout(n));
      }
      function Ao(e) {
        return e.replace(/[^a-zA-Z0-9_-]/g, "_");
      }
      function Jo(e) {
        if (void 0 === e) return;
        const t = e.trim();
        return t.length > 0 ? t : void 0;
      }
      function Ro(e) {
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
      function Bo(e) {
        if (Array.isArray(e)) return e.map(e => Bo(e));
        if (null !== e && "object" == typeof e) {
          const t = Object.entries(e).filter(([, e]) => void 0 !== e).sort(([e], [t]) => e < t ? -1 : e > t ? 1 : 0).map(([e, t]) => [e, Bo(t)]);
          return Object.fromEntries(t);
        }
        return e;
      }
      function Mo(e) {
        return JSON.stringify(Bo(e));
      }
      function qo(e) {
        const t = e.map(e => ({
          value: e,
          key: Mo(e)
        }));
        return t.sort((e, t) => e.key < t.key ? -1 : e.key > t.key ? 1 : 0), t.map(e => e.value);
      }
      function Oo(e) {
        const t = qo(e.tools.map(e => ({
            name: e.toolName,
            description: e.description,
            inputSchema: e.inputSchema,
            outputSchema: e.outputSchema
          }))),
          r = qo(e.resources.map(e => ({
            uri: e.uri,
            name: e.name,
            description: e.description,
            mimeType: e.mimeType
          }))),
          n = qo(e.prompts.map(e => ({
            name: e.name,
            description: e.description,
            arguments: e.arguments
          })));
        return Mo({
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