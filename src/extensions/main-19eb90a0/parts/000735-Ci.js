class Ci {
      constructor(e, t) {
        this.snapshot = e, this.serverIdentifier = e.serverIdentifier, this.serverName = e.serverName, this.config = function (e) {
          if (e) return e.command ? {
            command: e.command,
            args: e.args
          } : e.url ? {
            url: e.url
          } : void 0;
        }(t);
      }
      async getTools(e) {
        return this.snapshot.tools.map(e => ({
          name: e.name,
          description: e.description,
          inputSchema: e.inputSchema,
          outputSchema: e.outputSchema,
          annotations: e.annotations
        }));
      }
      async callTool(e, t, r, n, s) {
        return vi("snapshot_client.call_tool", async () => {
          const {
            serializableContext: o,
            cancellationTokenSource: i,
            dispose: a
          } = (0, ki.A)(e);
          try {
            const e = s ? async e => s.elicit({
                message: e.message,
                requestedSchema: e.requestedSchema
              }) : void 0,
              a = await c.cursor.callMcpLeaseTool(this.serverIdentifier, t, r, n, o, i.token, e, o.composerId);
            return {
              content: a.content,
              isError: a.isError,
              structuredContent: a.structuredContent
            };
          } finally {
            a();
          }
        }, e, Ei);
      }
      async getInstructions(e) {
        return this.snapshot.instructions ?? void 0;
      }
      async getState(e) {
        switch (this.snapshot.status) {
          case "connected":
          case "degraded":
            return {
              kind: "ready"
            };
          case "needsAuth":
            return {
              kind: "requires_authentication",
              url: this.snapshot.statusDetail ?? "",
              callback: async () => {}
            };
          case "error":
            return {
              kind: "error",
              message: this.snapshot.statusDetail
            };
          default:
            return {
              kind: "loading"
            };
        }
      }
      async listResources(e) {
        return {
          resources: this.snapshot.resources
        };
      }
      async readResource(e, t) {
        return vi("snapshot_client.read_resource", async () => {
          const {
            serializableContext: r,
            cancellationTokenSource: n,
            dispose: s
          } = (0, ki.A)(e);
          try {
            return c.cursor.readMcpLeaseResource(this.serverIdentifier, t.uri, r, n.token);
          } finally {
            s();
          }
        }, e, Ei);
      }
      async listPrompts(e) {
        return this.snapshot.prompts;
      }
      async getPrompt(e, t, r) {
        return vi("snapshot_client.get_prompt", async () => {
          const {
            serializableContext: n,
            cancellationTokenSource: s,
            dispose: o
          } = (0, ki.A)(e);
          try {
            return c.cursor.getMcpLeasePrompt(this.serverIdentifier, t, r, n, s.token);
          } finally {
            o();
          }
        }, e, Ei);
      }
    }
    class Ti {
      constructor() {
        this.changeListeners = new Set(), this.snapshotLeaseProvider = new Pi(), this.mergedNotifyFlush = !1, this.disposed = !1, this.leaseChangeDisposable = c.cursor.registerMcpLeaseChangeListener();
        const e = c.cursor.onDidChangeMcpLease(e => {
            this.serverConfigsPromise = void 0, this.scheduleMergedNotify(function (e) {
              return void 0 === e ? {
                serverIdentifiers: void 0,
                reason: c.cursor.McpLeaseChangeReason.Unknown
              } : {
                serverIdentifiers: e.serverIdentifiers ? [...e.serverIdentifiers] : void 0,
                reason: e.reason
              };
            }(e));
          }),
          t = c.cursor.onDidChangeMcpSnapshots(e => {
            this.serverConfigsPromise = void 0, this.scheduleMergedNotify({
              serverIdentifiers: e ? [...e] : void 0,
              reason: c.cursor.McpLeaseChangeReason.Snapshots
            });
          }),
          r = this.leaseChangeDisposable.dispose.bind(this.leaseChangeDisposable);
        this.leaseChangeDisposable = {
          dispose: () => {
            r(), e.dispose(), t.dispose();
          }
        };
      }
      get snapshotProvider() {
        return this.snapshotLeaseProvider;
      }
      scheduleMergedNotify(e) {
        this.disposed || (this.mergedNotifyPending = (0, l.sfj)(this.mergedNotifyPending, e), this.mergedNotifyFlush || (this.mergedNotifyFlush = !0, queueMicrotask(() => {
          if (this.mergedNotifyFlush = !1, this.disposed) return;
          const e = this.mergedNotifyPending;
          this.mergedNotifyPending = void 0, void 0 !== e && this.fireDidChange(e);
        })));
      }
      onDidChange(e) {
        return this.changeListeners.add(e), {
          dispose: () => {
            this.changeListeners.delete(e);
          }
        };
      }
      fireDidChange(e) {
        for (const t of this.changeListeners) try {
          t(e);
        } catch (e) {
          oi.gW.error("Error in MCP snapshot change listener", e);
        }
      }
      getServerConfigs(e) {
        if (!this.serverConfigsPromise) {
          let t;
          t = (async () => {
            const r = new Map();
            try {
              const t = await c.cursor.getMcpLeaseServers(e);
              for (const e of t) e.config && r.set(e.identifier, e.config);
            } catch (e) {
              wi("mcp.snapshot.server_config_resolve_error", 1, "increment"), oi.gW.error("Failed to resolve MCP server configs for hook payloads", e), this.serverConfigsPromise === t && (this.serverConfigsPromise = void 0);
            }
            return r;
          })(), this.serverConfigsPromise = t;
        }
        return this.serverConfigsPromise;
      }
      async getClients(e) {
        return vi("snapshot_lease.get_clients", async () => {
          const t = (0, ki.A)(e);
          try {
            const [e, r] = await Promise.all([c.cursor.getMcpSnapshots(t.serializableContext), this.getServerConfigs(t.serializableContext)]),
              n = {};
            for (const t of e) n[t.serverIdentifier] = new Ci(t, r.get(t.serverIdentifier));
            return n;
          } finally {
            t.dispose();
          }
        }, e, Ei);
      }
      async getClient(e, t) {
        return vi("snapshot_lease.get_client", async () => {
          const r = (0, ki.A)(e);
          try {
            const [e, n] = await Promise.all([c.cursor.getMcpSnapshot(t, r.serializableContext), this.getServerConfigs(r.serializableContext)]);
            let s = e;
            if (!s) {
              s = (await c.cursor.getMcpSnapshots(r.serializableContext)).find(e => e.serverName === t);
            }
            return s ? new Ci(s, n.get(s.serverIdentifier)) : void 0;
          } finally {
            r.dispose();
          }
        }, e, Ei);
      }
      async getInstructions(e) {
        return vi("snapshot_lease.get_instructions", async () => {
          const {
            serializableContext: t,
            dispose: r
          } = (0, ki.A)(e);
          try {
            return (await c.cursor.getMcpSnapshots(t)).filter(e => void 0 !== e.instructions && e.instructions.trim().length > 0).map(e => new bi.I0({
              serverName: e.serverName,
              instructions: e.instructions.trim(),
              serverIdentifier: e.serverIdentifier
            }));
          } finally {
            r();
          }
        }, e, Ei);
      }
      async getTools(e) {
        return vi("snapshot_lease.get_tools", async () => {
          const {
            serializableContext: t,
            dispose: r
          } = (0, ki.A)(e);
          try {
            const e = await c.cursor.getMcpSnapshotTools(t),
              r = [];
            for (const t of e) for (const e of t.tools) r.push({
              name: `${t.serverIdentifier}-${e.name}`,
              description: e.description,
              inputSchema: e.inputSchema,
              outputSchema: e.outputSchema,
              clientKey: t.serverIdentifier,
              providerIdentifier: t.serverName,
              plugin: t.plugin,
              marketplace: t.marketplace,
              pluginId: t.pluginId,
              marketplaceId: t.marketplaceId,
              toolName: e.name,
              ...("internal" === t.source ? {
                source: "internal"
              } : {})
            });
            return r;
          } finally {
            r();
          }
        }, e, Ei);
      }
      async getToolsForServers(e, t) {
        const r = new Set(t);
        return (await this.getTools(e)).filter(e => r.has(e.clientKey));
      }
      async getToolSet(e) {
        const t = await this.getTools(e);
        return new xi(t, e, Ei);
      }
      dispose() {
        this.disposed || (this.disposed = !0, this.serverConfigsPromise = void 0, this.leaseChangeDisposable && (this.leaseChangeDisposable.dispose(), this.leaseChangeDisposable = void 0), this.changeListeners.clear());
      }
    }
    class Pi {
      constructor() {
        this.knownGenerations = new Map();
      }
      async getSnapshot(e, t) {
        return vi("snapshot_provider.get_snapshot", async () => {
          const r = (0, ki.A)(e);
          try {
            const e = await c.cursor.getMcpSnapshot(t, r.serializableContext);
            return e ? this.knownGenerations.set(e.serverIdentifier, e.snapshotGeneration) : this.knownGenerations.delete(t), e ? Ai(e) : void 0;
          } finally {
            r.dispose();
          }
        }, e, Ei);
      }
      async getAllSnapshots(e) {
        return vi("snapshot_provider.get_all_snapshots", async () => {
          const t = (0, ki.A)(e);
          try {
            const e = await c.cursor.getMcpSnapshots(t.serializableContext);
            return Si(this.knownGenerations, e), e.map(Ai);
          } finally {
            t.dispose();
          }
        }, e, Ei);
      }
      onDidChange(e) {
        return c.cursor.onDidChangeMcpSnapshots(async () => {
          const t = Date.now(),
            r = await c.cursor.getMcpSnapshots(),
            n = Date.now() - t,
            s = Si(this.knownGenerations, r);
          wi("mcp.ipc.duration_ms", n, "distribution", ["name:snapshot_provider.notify_pull", "outcome:success", "mcp_version:snapshots"]), wi("mcp.ipc.count", 1, "increment", ["name:snapshot_provider.notify_pull", "outcome:success", "mcp_version:snapshots"]), wi("mcp.snapshot.notify_pull_changed_count", s.length, "distribution", Ei);
          for (const t of s) e(Ai(t));
        });
      }
    }
    function Ai(e) {
      return {
        serverIdentifier: e.serverIdentifier,
        serverName: e.serverName,
        plugin: e.plugin,
        marketplace: e.marketplace,
        pluginId: e.pluginId,
        marketplaceId: e.marketplaceId,
        status: e.status,
        statusDetail: e.statusDetail,
        tools: e.tools.map(e => ({
          name: e.name,
          description: e.description,
          inputSchema: e.inputSchema,
          outputSchema: e.outputSchema,
          annotations: e.annotations
        })),
        resources: e.resources,
        prompts: e.prompts,
        instructions: e.instructions,
        snapshotGeneration: e.snapshotGeneration
      };
    }
    const Ji = ["mcp_version:vscode_lease"];
    class Ri {
      constructor() {
        this.changeListeners = new Set(), this.mainThreadLeaseRegistration = c.cursor.registerMcpLeaseChangeListener(), this.mcpLeasePromise = (async () => {
          const e = c.extensions.getExtension("anysphere.cursor-mcp");
          if (!e) throw new Error("cursor-mcp extension is not installed or not available");
          e.isActive || (await e.activate());
          const t = e.exports;
          if (!t) throw new Error("cursor-mcp extension API is not available");
          const r = t.getMcpLease();
          return this.leaseChangeDisposable = r.onDidChange(e => {
            this.fireDidChange(e);
          }), r;
        })();
      }
      onDidChange(e) {
        return this.changeListeners.add(e), {
          dispose: () => {
            this.changeListeners.delete(e);
          }
        };
      }
      fireDidChange(e) {
        for (const t of this.changeListeners) try {
          t(e);
        } catch (e) {
          oi.gW.error("Error in MCP change listener", e);
        }
      }
      async getMcpLease() {
        return this.mcpLeasePromise;
      }
      async getClients(e) {
        return vi("vscode_lease.get_clients", async () => (await this.getMcpLease()).getClients(e), e, Ji);
      }
      async getClient(e, t) {
        return vi("vscode_lease.get_client", async () => (await this.getMcpLease()).getClient(e, t), e, Ji);
      }
      async getInstructions(e) {
        return vi("vscode_lease.get_instructions", async () => (await this.getMcpLease()).getInstructions(e), e, Ji);
      }
      async getTools(e) {
        return vi("vscode_lease.get_tools", async () => (await this.getMcpLease()).getTools(e), e, Ji);
      }
      async getToolsForServers(e, t) {
        return vi("vscode_lease.get_tools_for_servers", async () => {
          const r = await this.getMcpLease();
          if ("getToolsForServers" in r && "function" == typeof r.getToolsForServers) return r.getToolsForServers(e, t);
          const n = new Set(t);
          return (await r.getTools(e)).filter(e => n.has(e.clientKey));
        }, e, Ji);
      }
      async getToolSet(e) {
        return vi("vscode_lease.get_tool_set", async () => (await this.getMcpLease()).getToolSet(e), e, Ji);
      }
      dispose() {
        this.leaseChangeDisposable && (this.leaseChangeDisposable.dispose(), this.leaseChangeDisposable = void 0), this.mainThreadLeaseRegistration.dispose(), this.changeListeners.clear();
      }
    }
    function Bi(e) {
      if (!(0, l.anv)(e)) return !1;
      const t = e;
      return "function" == typeof t.dispose && (void 0 === t.snapshotProvider || (0, l.Yg2)(t.snapshotProvider));
    }
    var Mi = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
      qi = e => {
        throw TypeError(e);
      },
      Oi = (e, t, r) => {
        var n, s;
        null != t ? ("object" != typeof t && "function" != typeof t && qi("Object expected"), r && (n = t[Mi("asyncDispose")]), void 0 === n && (n = t[Mi("dispose")], r && (s = n)), "function" != typeof n && qi("Object not disposable"), s && (n = function () {
          try {
            s.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.push([r, n, t])) : r && e.push([r]);
        return t;
      },
      Di = (e, t, r) => {
        var n = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r, n) {
            return (n = Error(r)).name = "SuppressedError", n.error = e, n.suppressed = t, n;
          },
          s = e => t = r ? new n(e, t, "An error was suppressed during disposal") : (r = !0, e),
          o = n => {
            for (; n = e.pop();) try {
              var i = n[1] && n[1].call(n[2]);
              if (n[0]) return Promise.resolve(i).then(o, e => (s(e), o()));
            } catch (e) {
              s(e);
            }
            if (r) throw t;
          };
        return o();
      };
    function Ni(e) {
      return yi("snapshot"), wi("mcp.agent_exec.lease_selected", 1, "increment", ["lease_type:snapshot", `reason:${e}`]), _i("snapshot", e), new Ti();
    }
    async function Ui(e) {
      var t = [];
      try {
        const r = Oi(t, (0, m.VI)(e.withName("getVscodeMcpLease"))).span;
        if (void 0 === c.env.remoteName) return r.setAttribute("mcp.lease.type", "snapshot"), r.setAttribute("mcp.lease.reason", "local"), Ni("local");
        try {
          const e = await async function () {
            const e = c.extensions.getExtension("anysphere.cursor-mcp");
            if (e && (e.isActive || (await e.activate()), e.exports)) return new Ri();
          }();
          if (e) return yi("vscode"), r.setAttribute("mcp.lease.type", "vscode"), wi("mcp.agent_exec.lease_selected", 1, "increment", ["lease_type:vscode"]), _i("vscode", "vscode_lease_available", {
            shared_process_gate_enabled: !1
          }), e;
        } catch {}
        return r.setAttribute("mcp.lease.type", "snapshot"), r.setAttribute("mcp.lease.reason", "vscode_lease_unavailable"), Ni("vscode_lease_unavailable");
      } catch (e) {
        var r = e,
          n = !0;
      } finally {
        Di(t, r, n);
      }
    }
    var Fi = __webpack_require__(71385);
    const $i = "cursorAgentHost.durableTaskInvocation.v1.";
    function Li(e, t) {
      const r = new Map(),
        n = async (e, t) => {
          const n = r.get(e) ?? Promise.resolve();
          let s;
          const o = new Promise(e => {
            s = e;
          });
          r.set(e, o), await n;
          try {
            return await t();
          } finally {
            s(), r.get(e) === o && r.delete(e);
          }
        },
        s = t => function (e) {
          if ("object" != typeof e || null === e || !("kind" in e) || !("childSessionId" in e) || "string" != typeof e.childSessionId) return;
          if ("started" === e.kind || "checkpointed" === e.kind) return {
            kind: e.kind,
            childSessionId: e.childSessionId
          };
          if ("completed" === e.kind && "outcome" in e && "object" == typeof e.outcome && null !== e.outcome && "status" in e.outcome && ("completed" === e.outcome.status || "background" === e.outcome.status)) return {
            kind: "completed",
            childSessionId: e.childSessionId,
            outcome: e.outcome
          };
          return;
        }(e.get(t));
      return {
        async claim(r) {
          const o = ji(r);
          return n(o, async () => {
            const n = s(o);
            if (void 0 !== n) {
              if (!1 !== ("started" === n.kind || void 0 === t || (await t({
                parentSessionId: r.parentSessionId,
                rootSessionId: r.rootSessionId,
                parentToolCallId: r.parentToolCallId,
                childSessionId: n.childSessionId
              })))) return {
                kind: "existing",
                invocation: n
              };
            }
            const i = {
              kind: "started",
              childSessionId: r.proposedChildSessionId
            };
            return await e.update(o, i), {
              kind: "claimed",
              invocation: i
            };
          });
        },
        async markCheckpointed(t) {
          const r = ji(t);
          await n(r, async () => {
            const n = s(r);
            "started" === n?.kind && n.childSessionId === t.childSessionId && (await e.update(r, {
              kind: "checkpointed",
              childSessionId: n.childSessionId
            }));
          });
        },
        async markCompleted(t) {
          const r = ji(t);
          await n(r, async () => {
            const n = s(r);
            void 0 !== n && "completed" !== n.kind && n.childSessionId === t.childSessionId && (await e.update(r, {
              kind: "completed",
              childSessionId: n.childSessionId,
              outcome: t.outcome
            }));
          });
        }
      };
    }
    function ji(e) {
      const t = (0, o.createHash)("sha256").update(e.parentSessionId).update("\0").update(e.parentToolCallId).digest("hex");
      return `${$i}${t}`;
    }
    function Gi(e) {
      return {
        remoteName: e.remoteName
      };
    }
    function zi(e) {
      return "string" == typeof e && e.length > 0;
    }
    function Hi(e) {
      return {
        kind: "external",
        agentTransport: e.createExternal(e.connectTransport),
        ...(void 0 === e.agentBackendUrl ? {} : {
          agentBackendUrl: e.agentBackendUrl
        })
      };
    }
    const Wi = "remoteInferenceRoute",
      Ki = "cursorAgentHost.remoteInferenceRoute",
      Vi = "auto";
    const Yi = "agent_host.remote_agent_service_route";
    const Zi = 6048e5,
      Qi = 36e5,
      Xi = 2592e6;
    var ea = __webpack_require__(61933);
    const ta = {
      autoTitle: "Cursor Models",
      autoDescription: "Includes Cursor Grok and Composer",
      apiTitle: "Other Models",
      apiDescription: "Consumed by named models.",
      autoBeyondLimitDescription: "Additional usage beyond limits consumes Other Models quota or on-demand spend.",
      autoUsageBarLabel: "your included total usage",
      apiUsageBarLabel: "your included API usage"
    };
    new Set(["Auto + Composer", "Composer + Auto", "First-party models", "First-Party Models"]);
    new Set(["API", "Other API"]);
    new Set(["Consumed by Auto. Additional usage consumes API quota.", "Additional usage beyond limits consumes API quota or on-demand spend.", "Includes Auto, Grok 4.5 and Composer 2.5", "Includes Auto, Cursor Grok 4.5 and Composer 2.5", "Includes Cursor Grok 4.5 and Composer 2.5"]);
    new Set(["Consumed by Auto. Additional usage consumes API quota.", "Additional usage beyond limits consumes API quota or on-demand spend.", "Additional usage beyond limits consumes API quota or on-demand usage."]);
    Object.freeze({
      status: "aborted"
    });
    function ra(e, t, r) {
      function n(r, n) {
        if (r._zod || Object.defineProperty(r, "_zod", {
          value: {
            def: n,
            constr: i,
            traits: new Set()
          },
          enumerable: !1
        }), r._zod.traits.has(e)) return;
        r._zod.traits.add(e), t(r, n);
        const s = i.prototype,
          o = Object.keys(s);
        for (let e = 0; e < o.length; e++) {
          const t = o[e];
          t in r || (r[t] = s[t].bind(r));
        }
      }
      const s = r?.Parent ?? Object;
      class o extends s {}
      function i(e) {
        var t;
        const s = r?.Parent ? new o() : this;
        n(s, e), (t = s._zod).deferred ?? (t.deferred = []);
        for (const e of s._zod.deferred) e();
        return s;
      }
      return Object.defineProperty(o, "name", {
        value: e
      }), Object.defineProperty(i, "init", {
        value: n
      }), Object.defineProperty(i, Symbol.hasInstance, {
        value: t => !!(r?.Parent && t instanceof r.Parent) || t?._zod?.traits?.has(e)
      }), Object.defineProperty(i, "name", {
        value: e
      }), i;
    }
    Symbol("zod_brand");
    class na extends Error {
      constructor() {
        super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
      }
    }
    class sa extends Error {
      constructor(e) {
        super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
      }
    }
    const oa = {};
    function ia(e) {
      return e && Object.assign(oa, e), oa;
    }
    function aa(e) {
      const t = Object.values(e).filter(e => "number" == typeof e);
      return Object.entries(e).filter(([e, r]) => -1 === t.indexOf(+e)).map(([e, t]) => t);
    }
    function ca(e, t = "|") {
      return e.map(e => Ta(e)).join(t);
    }
    function la(e, t) {
      return "bigint" == typeof t ? t.toString() : t;
    }
    function ua(e) {
      return {
        get value() {
          {
            const t = e();
            return Object.defineProperty(this, "value", {
              value: t
            }), t;
          }
        }
      };
    }
    function da(e) {
      return null == e;
    }
    function pa(e) {
      const t = e.startsWith("^") ? 1 : 0,
        r = e.endsWith("$") ? e.length - 1 : e.length;
      return e.slice(t, r);
    }
    const ma = Symbol("evaluating");
    function ha(e, t, r) {
      let n;
      Object.defineProperty(e, t, {
        get() {
          if (n !== ma) return void 0 === n && (n = ma, n = r()), n;
        },
        set(r) {
          Object.defineProperty(e, t, {
            value: r
          });
        },
        configurable: !0
      });
    }
    function fa(e, t, r) {
      Object.defineProperty(e, t, {
        value: r,
        writable: !0,
        enumerable: !0,
        configurable: !0
      });
    }
    function ga(...e) {
      const t = {};
      for (const r of e) {
        const e = Object.getOwnPropertyDescriptors(r);
        Object.assign(t, e);
      }
      return Object.defineProperties({}, t);
    }
    function ya(e) {
      return JSON.stringify(e);
    }
    const wa = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
    function va(e) {
      return "object" == typeof e && null !== e && !Array.isArray(e);
    }
    const _a = ua(() => {
      if ("undefined" != typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
      try {
        return new Function(""), !0;
      } catch (e) {
        return !1;
      }
    });
    function ba(e) {
      if (!1 === va(e)) return !1;
      const t = e.constructor;
      if (void 0 === t) return !0;
      if ("function" != typeof t) return !0;
      const r = t.prototype;
      return !1 !== va(r) && !1 !== Object.prototype.hasOwnProperty.call(r, "isPrototypeOf");
    }
    function Sa(e) {
      return ba(e) ? {
        ...e
      } : Array.isArray(e) ? [...e] : e;
    }
    const ka = new Set(["string", "number", "symbol"]),
      Ia = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
    function xa(e) {
      return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    function Ea(e, t, r) {
      const n = new e._zod.constr(t ?? e._zod.def);
      return t && !r?.parent || (n._zod.parent = e), n;
    }
    function Ca(e) {
      const t = e;
      if (!t) return {};
      if ("string" == typeof t) return {
        error: () => t
      };
      if (void 0 !== t?.message) {
        if (void 0 !== t?.error) throw new Error("Cannot specify both `message` and `error` params");
        t.error = t.message;
      }
      return delete t.message, "string" == typeof t.error ? {
        ...t,
        error: () => t.error
      } : t;
    }
    function Ta(e) {
      return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`;
    }
    const Pa = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
      },
      Aa = {
        int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
        uint64: [BigInt(0), BigInt("18446744073709551615")]
      };
    function Ja(e, t = 0) {
      if (!0 === e.aborted) return !0;
      for (let r = t; r < e.issues.length; r++) if (!0 !== e.issues[r]?.continue) return !0;
      return !1;
    }
    function Ra(e, t) {
      return t.map(t => {
        var r;
        return (r = t).path ?? (r.path = []), t.path.unshift(e), t;
      });
    }
    function Ba(e) {
      return "string" == typeof e ? e : e?.message;
    }
    function Ma(e, t, r) {
      const n = {
        ...e,
        path: e.path ?? []
      };
      if (!e.message) {
        const s = Ba(e.inst?._zod.def?.error?.(e)) ?? Ba(t?.error?.(e)) ?? Ba(r.customError?.(e)) ?? Ba(r.localeError?.(e)) ?? "Invalid input";
        n.message = s;
      }
      return delete n.inst, delete n.continue, t?.reportInput || delete n.input, n;
    }
    function qa(e) {
      return e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof File ? "file" : "unknown";
    }
    function Oa(e) {
      return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown";
    }
    function Da(...e) {
      const [t, r, n] = e;
      return "string" == typeof t ? {
        message: t,
        code: "custom",
        input: r,
        inst: n
      } : {
        ...t
      };
    }
    const Na = (e, t) => {
        e.name = "$ZodError", Object.defineProperty(e, "_zod", {
          value: e._zod,
          enumerable: !1
        }), Object.defineProperty(e, "issues", {
          value: t,
          enumerable: !1
        }), e.message = JSON.stringify(t, la, 2), Object.defineProperty(e, "toString", {
          value: () => e.message,
          enumerable: !1
        });
      },
      Ua = ra("$ZodError", Na),
      Fa = ra("$ZodError", Na, {
        Parent: Error
      });
    const $a = e => (t, r, n, s) => {
        const o = n ? Object.assign(n, {
            async: !1
          }) : {
            async: !1
          },
          i = t._zod.run({
            value: r,
            issues: []
          }, o);
        if (i instanceof Promise) throw new na();
        if (i.issues.length) {
          const t = new (s?.Err ?? e)(i.issues.map(e => Ma(e, o, ia())));
          throw wa(t, s?.callee), t;
        }
        return i.value;
      },
      La = $a(Fa),
      ja = e => async (t, r, n, s) => {
        const o = n ? Object.assign(n, {
          async: !0
        }) : {
          async: !0
        };
        let i = t._zod.run({
          value: r,
          issues: []
        }, o);
        if (i instanceof Promise && (i = await i), i.issues.length) {
          const t = new (s?.Err ?? e)(i.issues.map(e => Ma(e, o, ia())));
          throw wa(t, s?.callee), t;
        }
        return i.value;
      },
      Ga = ja(Fa),
      za = e => (t, r, n) => {
        const s = n ? {
            ...n,
            async: !1
          } : {
            async: !1
          },
          o = t._zod.run({
            value: r,
            issues: []
          }, s);
        if (o instanceof Promise) throw new na();
        return o.issues.length ? {
          success: !1,
          error: new (e ?? Ua)(o.issues.map(e => Ma(e, s, ia())))
        } : {
          success: !0,
          data: o.value
        };
      },
      Ha = za(Fa),
      Wa = e => async (t, r, n) => {
        const s = n ? Object.assign(n, {
          async: !0
        }) : {
          async: !0
        };
        let o = t._zod.run({
          value: r,
          issues: []
        }, s);
        return o instanceof Promise && (o = await o), o.issues.length ? {
          success: !1,
          error: new e(o.issues.map(e => Ma(e, s, ia())))
        } : {
          success: !0,
          data: o.value
        };
      },
      Ka = Wa(Fa),
      Va = e => (t, r, n) => {
        const s = n ? Object.assign(n, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return $a(e)(t, r, s);
      },
      Ya = e => (t, r, n) => $a(e)(t, r, n),
      Za = e => async (t, r, n) => {
        const s = n ? Object.assign(n, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return ja(e)(t, r, s);
      },
      Qa = e => async (t, r, n) => ja(e)(t, r, n),
      Xa = e => (t, r, n) => {
        const s = n ? Object.assign(n, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return za(e)(t, r, s);
      },
      ec = e => (t, r, n) => za(e)(t, r, n),
      tc = e => async (t, r, n) => {
        const s = n ? Object.assign(n, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return Wa(e)(t, r, s);
      },
      rc = e => async (t, r, n) => Wa(e)(t, r, n),
      nc = /^[cC][^\s-]{8,}$/,
      sc = /^[0-9a-z]+$/,
      oc = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
      ic = /^[0-9a-vA-V]{20}$/,
      ac = /^[A-Za-z0-9]{27}$/,
      cc = /^[a-zA-Z0-9_-]{21}$/,
      lc = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      uc = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      dc = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      pc = e => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      mc = pc(4),
      hc = pc(6),
      fc = pc(7),
      gc = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      yc = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
      wc = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      vc = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u,
      _c = vc,
      bc = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
      Sc = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
    function kc() {
      return new RegExp(Sc, "u");
    }
    const Ic = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      xc = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
      Ec = e => {
        const t = xa(e ?? ":");
        return new RegExp(`^(?:[0-9A-F]{2}${t}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t}){5}[0-9a-f]{2}$`);
      },
      Cc = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
      Tc = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
      Pc = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
      Ac = /^[A-Za-z0-9_-]*$/,
      Jc = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      Rc = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,
      Bc = /^\+[1-9]\d{6,14}$/,
      Mc = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
      qc = new RegExp(`^${Mc}$`);
    function Oc(e) {
      const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
      return "number" == typeof e.precision ? -1 === e.precision ? `${t}` : 0 === e.precision ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
    }
    function Dc(e) {
      return new RegExp(`^${Oc(e)}$`);
    }
    function Nc(e) {
      const t = Oc({
          precision: e.precision
        }),
        r = ["Z"];
      e.local && r.push(""), e.offset && r.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
      const n = `${t}(?:${r.join("|")})`;
      return new RegExp(`^${Mc}T(?:${n})$`);
    }
    const Uc = e => new RegExp(`^${e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*"}$`),
      Fc = /^-?\d+n?$/,
      $c = /^-?\d+$/,
      Lc = /^-?\d+(?:\.\d+)?$/,
      jc = /^(?:true|false)$/i,
      Gc = /^null$/i,
      zc = /^undefined$/i,
      Hc = /^[^A-Z]*$/,
      Wc = /^[^a-z]*$/,
      Kc = /^[0-9a-fA-F]*$/;
    function Vc(e, t) {
      return new RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`);
    }
    function Yc(e) {
      return new RegExp(`^[A-Za-z0-9_-]{${e}}$`);
    }