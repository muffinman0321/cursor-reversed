function yl(e, t) {
      const r = [],
        n = new Set();
      for (const s of t) {
        n.add(s.serverIdentifier);
        const t = e.get(s.serverIdentifier);
        void 0 !== t && t === s.snapshotGeneration || r.push(s), e.set(s.serverIdentifier, s.snapshotGeneration);
      }
      for (const t of Array.from(e.keys())) n.has(t) || e.delete(t);
      return r;
    }
    var wl = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
      vl = e => {
        throw TypeError(e);
      },
      _l = (e, t, r) => {
        var n, s;
        null != t ? ("object" != typeof t && "function" != typeof t && vl("Object expected"), r && (n = t[wl("asyncDispose")]), void 0 === n && (n = t[wl("dispose")], r && (s = n)), "function" != typeof n && vl("Object not disposable"), s && (n = function () {
          try {
            s.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.push([r, n, t])) : r && e.push([r]);
        return t;
      },
      bl = (e, t, r) => {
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
    const Sl = H.env.remoteName ? `lease_connection:${H.env.remoteName}` : "lease_connection:local";
    let kl = "unknown";
    function xl(e, t, r = "distribution", n) {
      try {
        const s = n?.some(e => e.startsWith("mcp_version:")),
          o = [Sl, ...(s ? [] : ["mcp_version:snapshots"]), ...(n ?? [])];
        "distribution" === r ? H.cursor.metricsDistribution({
          stat: e,
          value: t,
          tags: o
        }) : H.cursor.metricsIncrement({
          stat: e,
          value: t,
          tags: o
        });
      } catch {}
    }
    function El(e, t, r, n) {
      return (0, h.uj)((r ?? (0, f.q6)()).withName(e), async (r, s) => {
        const o = Date.now();
        s.setAttribute("mcp.op.name", e), s.setAttribute("mcp.lease.type", kl), s.setAttribute("mcp.lease.connection", Sl);
        try {
          const r = await Promise.resolve(t()),
            i = Date.now() - o;
          return s.setAttribute("mcp.op.duration_ms", String(i)), s.setAttribute("mcp.op.outcome", "success"), xl("mcp.ipc.duration_ms", i, "distribution", [`name:${e}`, "outcome:success", ...(n ?? [])]), xl("mcp.ipc.count", 1, "increment", [`name:${e}`, "outcome:success", ...(n ?? [])]), r;
        } catch (t) {
          const r = Date.now() - o;
          throw s.setAttribute("mcp.op.duration_ms", String(r)), s.setAttribute("mcp.op.outcome", "error"), xl("mcp.ipc.duration_ms", r, "distribution", [`name:${e}`, "outcome:error", ...(n ?? [])]), xl("mcp.ipc.count", 1, "increment", [`name:${e}`, "outcome:error", ...(n ?? [])]), t;
        }
      });
    }
    const Il = ["mcp_version:vscode_lease"];
    function Tl(e) {
      return void 0 === e ? {
        serverIdentifiers: void 0,
        reason: H.cursor.McpLeaseChangeReason.Unknown
      } : {
        serverIdentifiers: e.serverIdentifiers ? [...e.serverIdentifiers] : void 0,
        reason: e.reason
      };
    }
    class Cl {
      constructor() {
        this.changeListeners = new Set(), this.mainThreadLeaseRegistration = H.cursor.registerMcpLeaseChangeListener(), this.mcpLeasePromise = (async () => {
          const e = H.extensions.getExtension("anysphere.cursor-mcp");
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
          console.error("Error in MCP change listener:", e);
        }
      }
      async getMcpLease() {
        return this.mcpLeasePromise;
      }
      async getClients(e) {
        return El("vscode_lease.get_clients", async () => (await this.getMcpLease()).getClients(e), e, Il);
      }
      async getClient(e, t) {
        return El("vscode_lease.get_client", async () => (await this.getMcpLease()).getClient(e, t), e, Il);
      }
      async getInstructions(e) {
        return El("vscode_lease.get_instructions", async () => (await this.getMcpLease()).getInstructions(e), e, Il);
      }
      async getTools(e) {
        return El("vscode_lease.get_tools", async () => (await this.getMcpLease()).getTools(e), e, Il);
      }
      async getToolsForServers(e, t) {
        return El("vscode_lease.get_tools_for_servers", async () => {
          const r = await this.getMcpLease();
          if ("getToolsForServers" in r && "function" == typeof r.getToolsForServers) return r.getToolsForServers(e, t);
          const n = new Set(t);
          return (await r.getTools(e)).filter(e => n.has(e.clientKey));
        }, e, Il);
      }
      async getToolSet(e) {
        return El("vscode_lease.get_tool_set", async () => (await this.getMcpLease()).getToolSet(e), e, Il);
      }
      dispose() {
        this.leaseChangeDisposable && (this.leaseChangeDisposable.dispose(), this.leaseChangeDisposable = void 0), this.mainThreadLeaseRegistration.dispose(), this.changeListeners.clear();
      }
    }
    function Pl(e) {
      if (e) return e.command ? {
        command: e.command,
        args: e.args
      } : e.url ? {
        url: e.url
      } : void 0;
    }
    class Al {
      constructor(e, t, r) {
        this.tools = e, this.ctx = t, this.extraMetricTags = r ?? [];
      }
      async execute(e, t, r, n) {
        const s = this.tools.find(t => t.name === e);
        if (!s) throw new fl.U$(e, this.tools.map(e => e.name));
        return El("workbench_toolset.execute", async () => {
          const e = n?.createProvider(s.providerIdentifier, s.toolName, r),
            o = e ? async t => await e.elicit({
              message: t.message,
              requestedSchema: t.requestedSchema
            }) : void 0,
            {
              serializableContext: i,
              cancellationTokenSource: a,
              dispose: c
            } = Mo(this.ctx);
          try {
            const e = await H.cursor.callMcpLeaseTool(s.clientKey, s.toolName, t, r, i, a.token, o, i.composerId);
            return {
              content: e.content,
              isError: e.isError,
              structuredContent: e.structuredContent
            };
          } finally {
            c();
          }
        }, this.ctx, this.extraMetricTags);
      }
      getTools() {
        return this.tools;
      }
    }
    class Rl {
      constructor(e, t) {
        this.serverIdentifier = e.serverIdentifier, this.serverName = e.serverName, this.snapshot = e, this.config = Pl(t);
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
        return El("snapshot_client.call_tool", async () => {
          const {
            serializableContext: o,
            cancellationTokenSource: i,
            dispose: a
          } = Mo(e);
          try {
            const e = s ? async e => await s.elicit({
                message: e.message,
                requestedSchema: e.requestedSchema
              }) : void 0,
              a = await H.cursor.callMcpLeaseTool(this.serverIdentifier, t, r, n, o, i.token, e, o.composerId);
            return {
              content: a.content,
              isError: a.isError,
              structuredContent: a.structuredContent
            };
          } finally {
            a();
          }
        }, e, ["mcp_version:snapshots"]);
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
        return El("snapshot_client.read_resource", async () => {
          const {
            serializableContext: r,
            cancellationTokenSource: n,
            dispose: s
          } = Mo(e);
          try {
            return await H.cursor.readMcpLeaseResource(this.serverIdentifier, t.uri, r, n.token);
          } finally {
            s();
          }
        }, e, ["mcp_version:snapshots"]);
      }
      async listPrompts(e) {
        return this.snapshot.prompts;
      }
      async getPrompt(e, t, r) {
        return El("snapshot_client.get_prompt", async () => {
          const {
            serializableContext: n,
            cancellationTokenSource: s,
            dispose: o
          } = Mo(e);
          try {
            return await H.cursor.getMcpLeasePrompt(this.serverIdentifier, t, r, n, s.token);
          } finally {
            o();
          }
        }, e, ["mcp_version:snapshots"]);
      }
    }
    class Ml {
      constructor() {
        this.changeListeners = new Set(), this._mergedNotifyFlush = !1, this._disposed = !1, this._snapshotProvider = new Jl(), this.leaseChangeDisposable = H.cursor.registerMcpLeaseChangeListener();
        const e = H.cursor.onDidChangeMcpLease(e => {
            this.serverConfigsPromise = void 0, this.scheduleMergedNotify(Tl(e));
          }),
          t = H.cursor.onDidChangeMcpSnapshots(e => {
            this.serverConfigsPromise = void 0, this.scheduleMergedNotify({
              serverIdentifiers: e ? [...e] : void 0,
              reason: H.cursor.McpLeaseChangeReason.Snapshots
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
        return this._snapshotProvider;
      }
      scheduleMergedNotify(t) {
        this._disposed || (this._mergedNotifyPending = (0, e.sfj)(this._mergedNotifyPending, t), this._mergedNotifyFlush || (this._mergedNotifyFlush = !0, queueMicrotask(() => {
          if (this._mergedNotifyFlush = !1, this._disposed) return;
          const e = this._mergedNotifyPending;
          this._mergedNotifyPending = void 0, void 0 !== e && this.fireDidChange(e);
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
          console.error("Error in MCP snapshot change listener:", e);
        }
      }
      getServerConfigs(e) {
        if (!this.serverConfigsPromise) {
          let t;
          t = (async () => {
            const r = new Map();
            try {
              const t = await H.cursor.getMcpLeaseServers(e);
              for (const e of t) e.config && r.set(e.identifier, e.config);
            } catch (e) {
              xl("mcp.snapshot.server_config_resolve_error", 1, "increment"), ko({
                subkey: "agent_exec",
                message: "Failed to resolve MCP server configs for hook payloads",
                metadata: {
                  event: "mcp_snapshot_server_config_resolve_error",
                  error: e instanceof Error ? e.message : String(e)
                }
              }), this.serverConfigsPromise === t && (this.serverConfigsPromise = void 0);
            }
            return r;
          })(), this.serverConfigsPromise = t;
        }
        return this.serverConfigsPromise;
      }
      async getClients(e) {
        return El("snapshot_lease.get_clients", async () => {
          const t = Mo(e);
          try {
            const [e, r] = await Promise.all([H.cursor.getMcpSnapshots(t.serializableContext), this.getServerConfigs(t.serializableContext)]),
              n = {};
            for (const t of e) n[t.serverIdentifier] = new Rl(t, r.get(t.serverIdentifier));
            return n;
          } finally {
            t.dispose();
          }
        }, e, ["mcp_version:snapshots"]);
      }
      async getClient(e, t) {
        return El("snapshot_lease.get_client", async () => {
          const r = Mo(e);
          try {
            const [e, n] = await Promise.all([H.cursor.getMcpSnapshot(t, r.serializableContext), this.getServerConfigs(r.serializableContext)]);
            let s = e;
            if (!s) {
              s = (await H.cursor.getMcpSnapshots(r.serializableContext)).find(e => e.serverName === t);
            }
            return s ? new Rl(s, n.get(s.serverIdentifier)) : void 0;
          } finally {
            r.dispose();
          }
        }, e, ["mcp_version:snapshots"]);
      }
      async getInstructions(e) {
        return El("snapshot_lease.get_instructions", async () => {
          const {
            serializableContext: t,
            dispose: r
          } = Mo(e);
          try {
            return (await H.cursor.getMcpSnapshots(t)).filter(e => void 0 !== e.instructions && e.instructions.trim().length > 0).map(e => new gl.I0({
              serverName: e.serverName,
              instructions: e.instructions.trim(),
              serverIdentifier: e.serverIdentifier
            }));
          } finally {
            r();
          }
        }, e, ["mcp_version:snapshots"]);
      }
      async getTools(e) {
        return El("snapshot_lease.get_tools", async () => {
          const {
            serializableContext: t,
            dispose: r
          } = Mo(e);
          try {
            const e = await H.cursor.getMcpSnapshotTools(t),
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
        }, e, ["mcp_version:snapshots"]);
      }
      async getToolsForServers(e, t) {
        const r = new Set(t);
        return (await this.getTools(e)).filter(e => r.has(e.clientKey));
      }
      async getToolSet(e) {
        const t = await this.getTools(e);
        return new Al(t, e, ["mcp_version:snapshots"]);
      }
      dispose() {
        this._disposed || (this._disposed = !0, this.serverConfigsPromise = void 0, this.leaseChangeDisposable && (this.leaseChangeDisposable.dispose(), this.leaseChangeDisposable = void 0), this.changeListeners.clear());
      }
    }
    class Jl {
      constructor() {
        this._knownGenerations = new Map();
      }
      async getSnapshot(e, t) {
        return El("snapshot_provider.get_snapshot", async () => {
          const r = Mo(e);
          try {
            const e = await H.cursor.getMcpSnapshot(t, r.serializableContext);
            return e ? this._knownGenerations.set(e.serverIdentifier, e.snapshotGeneration) : this._knownGenerations.delete(t), e ? Ol(e) : void 0;
          } finally {
            r.dispose();
          }
        }, e, ["mcp_version:snapshots"]);
      }
      async getAllSnapshots(e) {
        return El("snapshot_provider.get_all_snapshots", async () => {
          const t = Mo(e);
          try {
            const e = await H.cursor.getMcpSnapshots(t.serializableContext);
            return yl(this._knownGenerations, e), e.map(Ol);
          } finally {
            t.dispose();
          }
        }, e, ["mcp_version:snapshots"]);
      }
      onDidChange(e) {
        return H.cursor.onDidChangeMcpSnapshots(async t => {
          const r = Date.now(),
            n = await H.cursor.getMcpSnapshots(),
            s = Date.now() - r,
            o = yl(this._knownGenerations, n);
          xl("mcp.ipc.duration_ms", s, "distribution", ["name:snapshot_provider.notify_pull", "outcome:success", "mcp_version:snapshots"]), xl("mcp.ipc.count", 1, "increment", ["name:snapshot_provider.notify_pull", "outcome:success", "mcp_version:snapshots"]), xl("mcp.snapshot.notify_pull_changed_count", o.length, "distribution", ["mcp_version:snapshots"]);
          for (const t of o) e(Ol(t));
        });
      }
    }
    function Ol(e) {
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
    function Bl(e, t, r) {
      ko({
        subkey: "agent_exec",
        message: "MCP agent-exec lease selected",
        metadata: {
          event: "mcp_agent_exec_lease_selected",
          lease_type: e,
          lease_reason: t,
          lease_connection: Sl,
          ...r
        }
      });
    }
    function Dl(e, t) {
      return kl = "snapshot", xl("mcp.agent_exec.lease_selected", 1, "increment", ["lease_type:snapshot", `reason:${e}`]), Bl("snapshot", e, t), new Ml();
    }
    async function ql(e) {
      var t = [];
      try {
        const r = _l(t, (0, h.VI)(e.withName("getVscodeMcpLease"))).span;
        if (void 0 === H.env.remoteName) return r.setAttribute("mcp.lease.type", "snapshot"), r.setAttribute("mcp.lease.reason", "local"), Dl("local");
        try {
          const e = await async function () {
            const e = H.extensions.getExtension("anysphere.cursor-mcp");
            if (!e) return;
            return e.isActive || (await e.activate()), e.exports ? new Cl() : void 0;
          }();
          if (e) return kl = "vscode", r.setAttribute("mcp.lease.type", "vscode"), xl("mcp.agent_exec.lease_selected", 1, "increment", ["lease_type:vscode"]), Bl("vscode", "vscode_lease_available", {
            shared_process_gate_enabled: !1
          }), e;
        } catch {}
        return r.setAttribute("mcp.lease.type", "snapshot"), r.setAttribute("mcp.lease.reason", "vscode_lease_unavailable"), Dl("vscode_lease_unavailable");
      } catch (e) {
        var r = e,
          n = !0;
      } finally {
        bl(t, r, n);
      }
    }
    const Nl = Symbol.for("anysphere.cursor.canvasPeerAgentStoreFilesDirs");
    function Fl() {
      return globalThis[Nl];
    }
    const Ul = "canvas.getHostThemeState";
    class Ll {
      constructor() {
        this._providers = new Map(), this._providerListeners = new Map(), this._changeListeners = [], this._disposed = !1;
      }
      onDidChangeState(e) {
        return this._changeListeners.push(e), {
          dispose: () => {
            const t = this._changeListeners.indexOf(e);
            t >= 0 && this._changeListeners.splice(t, 1);
          }
        };
      }
      registerStateProvider(e) {
        if (this._disposed) return e.dispose(), {
          dispose() {}
        };
        const t = this._providers.get(e.channel);
        t && (this._providerListeners.get(e.channel)?.dispose(), t.dispose()), this._providers.set(e.channel, e);
        const r = e.onDidChange(() => {
          this._emitProvider(e);
        });
        return this._providerListeners.set(e.channel, r), this._emitProvider(e), {
          dispose: () => {
            this._providers.get(e.channel) === e && (this._providerListeners.get(e.channel)?.dispose(), this._providerListeners.delete(e.channel), this._providers.delete(e.channel), e.dispose());
          }
        };
      }
      getAllState() {
        const e = [];
        for (const t of this._providers.values()) {
          const r = $l(t.getState());
          void 0 !== r && e.push({
            channel: t.channel,
            payload: r
          });
        }
        return e;
      }
      dispose() {
        if (!this._disposed) {
          this._disposed = !0;
          for (const e of this._providerListeners.values()) e.dispose();
          this._providerListeners.clear();
          for (const e of this._providers.values()) e.dispose();
          this._providers.clear(), this._changeListeners.length = 0;
        }
      }
      _emitProvider(e) {
        const t = $l(e.getState());
        if (void 0 !== t) for (const r of this._changeListeners) r(e.channel, t);
      }
    }
    function $l(e) {
      try {
        return JSON.stringify(e);
      } catch {
        return;
      }
    }
    const jl = (0, g.h)("canvas-server-provider");
    function Gl(e) {
      H.commands.executeCommand("canvas.handleCanvasError", e.canvasId, e.error, e.errorKind);
    }
    function zl(e) {
      H.commands.executeCommand("canvas.handleCanvasErrorCleared", e);
    }
    const Wl = 1e4,
      Hl = 100;
    function Kl(e, t) {
      let r;
      const n = new Promise(e => {
        r = setTimeout(() => e(void 0), Math.max(0, t));
      });
      return Promise.race([Promise.resolve(e), n]).finally(() => {
        void 0 !== r && clearTimeout(r);
      });
    }