class dn extends nn {
      constructor(e, t) {
        super(t), this._clientInfo = e, this._cachedToolOutputValidators = new Map(), this._cachedKnownTaskTools = new Set(), this._cachedRequiredTaskTools = new Set(), this._listChangedDebounceTimers = new Map(), this._capabilities = t?.capabilities ?? {}, this._jsonSchemaValidator = t?.jsonSchemaValidator ?? new cn(), t?.listChanged && (this._pendingListChangedConfig = t.listChanged);
      }
      _setupListChangedHandlers(e) {
        e.tools && this._serverCapabilities?.tools?.listChanged && this._setupListChangedHandler("tools", oe.fH, e.tools, async () => (await this.listTools()).tools), e.prompts && this._serverCapabilities?.prompts?.listChanged && this._setupListChangedHandler("prompts", oe.br, e.prompts, async () => (await this.listPrompts()).prompts), e.resources && this._serverCapabilities?.resources?.listChanged && this._setupListChangedHandler("resources", oe.hh, e.resources, async () => (await this.listResources()).resources);
      }
      get experimental() {
        return this._experimental || (this._experimental = {
          tasks: new un(this)
        }), this._experimental;
      }
      registerCapabilities(e) {
        if (this.transport) throw new Error("Cannot register capabilities after connecting to transport");
        this._capabilities = function (e, t) {
          const r = {
            ...e
          };
          for (const e in t) {
            const n = e,
              s = t[n];
            if (void 0 === s) continue;
            const o = r[n];
            sn(o) && sn(s) ? r[n] = {
              ...o,
              ...s
            } : r[n] = s;
          }
          return r;
        }(this._capabilities, e);
      }
      setRequestHandler(e, t) {
        const r = Qr(e),
          n = r?.method;
        if (!n) throw new Error("Schema is missing a method literal");
        let s;
        if (Gr(n)) {
          const e = n,
            t = e._zod?.def;
          s = t?.value ?? e.value;
        } else {
          const e = n,
            t = e._def;
          s = t?.value ?? e.value;
        }
        if ("string" != typeof s) throw new Error("Schema method literal must be a string");
        const o = s;
        if ("elicitation/create" === o) {
          const r = async (e, r) => {
            const n = Xr(oe.$9, e);
            if (!n.success) {
              const e = n.error instanceof Error ? n.error.message : String(n.error);
              throw new oe.Nh(oe.O4.InvalidParams, `Invalid elicitation request: ${e}`);
            }
            const {
              params: s
            } = n.data;
            s.mode = s.mode ?? "form";
            const {
              supportsFormMode: o,
              supportsUrlMode: i
            } = function (e) {
              if (!e) return {
                supportsFormMode: !1,
                supportsUrlMode: !1
              };
              const t = void 0 !== e.form,
                r = void 0 !== e.url;
              return {
                supportsFormMode: t || !t && !r,
                supportsUrlMode: r
              };
            }(this._capabilities.elicitation);
            if ("form" === s.mode && !o) throw new oe.Nh(oe.O4.InvalidParams, "Client does not support form-mode elicitation requests");
            if ("url" === s.mode && !i) throw new oe.Nh(oe.O4.InvalidParams, "Client does not support URL-mode elicitation requests");
            const a = await Promise.resolve(t(e, r));
            if (s.task) {
              const e = Xr(oe.Mg, a);
              if (!e.success) {
                const t = e.error instanceof Error ? e.error.message : String(e.error);
                throw new oe.Nh(oe.O4.InvalidParams, `Invalid task creation result: ${t}`);
              }
              return e.data;
            }
            const c = Xr(oe.n_, a);
            if (!c.success) {
              const e = c.error instanceof Error ? c.error.message : String(c.error);
              throw new oe.Nh(oe.O4.InvalidParams, `Invalid elicitation result: ${e}`);
            }
            const u = c.data,
              l = "form" === s.mode ? s.requestedSchema : void 0;
            if ("form" === s.mode && "accept" === u.action && u.content && l && this._capabilities.elicitation?.form?.applyDefaults) try {
              ln(l, u.content);
            } catch {}
            return u;
          };
          return super.setRequestHandler(e, r);
        }
        if ("sampling/createMessage" === o) {
          const r = async (e, r) => {
            const n = Xr(oe.u9, e);
            if (!n.success) {
              const e = n.error instanceof Error ? n.error.message : String(n.error);
              throw new oe.Nh(oe.O4.InvalidParams, `Invalid sampling request: ${e}`);
            }
            const {
                params: s
              } = n.data,
              o = await Promise.resolve(t(e, r));
            if (s.task) {
              const e = Xr(oe.Mg, o);
              if (!e.success) {
                const t = e.error instanceof Error ? e.error.message : String(e.error);
                throw new oe.Nh(oe.O4.InvalidParams, `Invalid task creation result: ${t}`);
              }
              return e.data;
            }
            const i = Xr(oe.K1, o);
            if (!i.success) {
              const e = i.error instanceof Error ? i.error.message : String(i.error);
              throw new oe.Nh(oe.O4.InvalidParams, `Invalid sampling result: ${e}`);
            }
            return i.data;
          };
          return super.setRequestHandler(e, r);
        }
        return super.setRequestHandler(e, t);
      }
      assertCapability(e, t) {
        if (!this._serverCapabilities?.[e]) throw new Error(`Server does not support ${e} (required for ${t})`);
      }
      async connect(e, t) {
        if (await super.connect(e), void 0 === e.sessionId) try {
          const r = await this.request({
            method: "initialize",
            params: {
              protocolVersion: oe.aE,
              capabilities: this._capabilities,
              clientInfo: this._clientInfo
            }
          }, oe.Rk, t);
          if (void 0 === r) throw new Error(`Server sent invalid initialize result: ${r}`);
          if (!oe.Iu.includes(r.protocolVersion)) throw new Error(`Server's protocol version is not supported: ${r.protocolVersion}`);
          this._serverCapabilities = r.capabilities, this._serverVersion = r.serverInfo, e.setProtocolVersion && e.setProtocolVersion(r.protocolVersion), this._instructions = r.instructions, await this.notification({
            method: "notifications/initialized"
          }), this._pendingListChangedConfig && (this._setupListChangedHandlers(this._pendingListChangedConfig), this._pendingListChangedConfig = void 0);
        } catch (e) {
          throw this.close(), e;
        }
      }
      getServerCapabilities() {
        return this._serverCapabilities;
      }
      getServerVersion() {
        return this._serverVersion;
      }
      getInstructions() {
        return this._instructions;
      }
      assertCapabilityForMethod(e) {
        switch (e) {
          case "logging/setLevel":
            if (!this._serverCapabilities?.logging) throw new Error(`Server does not support logging (required for ${e})`);
            break;
          case "prompts/get":
          case "prompts/list":
            if (!this._serverCapabilities?.prompts) throw new Error(`Server does not support prompts (required for ${e})`);
            break;
          case "resources/list":
          case "resources/templates/list":
          case "resources/read":
          case "resources/subscribe":
          case "resources/unsubscribe":
            if (!this._serverCapabilities?.resources) throw new Error(`Server does not support resources (required for ${e})`);
            if ("resources/subscribe" === e && !this._serverCapabilities.resources.subscribe) throw new Error(`Server does not support resource subscriptions (required for ${e})`);
            break;
          case "tools/call":
          case "tools/list":
            if (!this._serverCapabilities?.tools) throw new Error(`Server does not support tools (required for ${e})`);
            break;
          case "completion/complete":
            if (!this._serverCapabilities?.completions) throw new Error(`Server does not support completions (required for ${e})`);
        }
      }
      assertNotificationCapability(e) {
        if ("notifications/roots/list_changed" === e) if (!this._capabilities.roots?.listChanged) throw new Error(`Client does not support roots list changed notifications (required for ${e})`);
      }
      assertRequestHandlerCapability(e) {
        if (this._capabilities) switch (e) {
          case "sampling/createMessage":
            if (!this._capabilities.sampling) throw new Error(`Client does not support sampling capability (required for ${e})`);
            break;
          case "elicitation/create":
            if (!this._capabilities.elicitation) throw new Error(`Client does not support elicitation capability (required for ${e})`);
            break;
          case "roots/list":
            if (!this._capabilities.roots) throw new Error(`Client does not support roots capability (required for ${e})`);
            break;
          case "tasks/get":
          case "tasks/list":
          case "tasks/result":
          case "tasks/cancel":
            if (!this._capabilities.tasks) throw new Error(`Client does not support tasks capability (required for ${e})`);
        }
      }
      assertTaskCapability(e) {
        !function (e, t, r) {
          if (!e) throw new Error(`${r} does not support task creation (required for ${t})`);
          if ("tools/call" === t && !e.tools?.call) throw new Error(`${r} does not support task creation for tools/call (required for ${t})`);
        }(this._serverCapabilities?.tasks?.requests, e, "Server");
      }
      assertTaskHandlerCapability(e) {
        this._capabilities && function (e, t, r) {
          if (!e) throw new Error(`${r} does not support task creation (required for ${t})`);
          switch (t) {
            case "sampling/createMessage":
              if (!e.sampling?.createMessage) throw new Error(`${r} does not support task creation for sampling/createMessage (required for ${t})`);
              break;
            case "elicitation/create":
              if (!e.elicitation?.create) throw new Error(`${r} does not support task creation for elicitation/create (required for ${t})`);
          }
        }(this._capabilities.tasks?.requests, e, "Client");
      }
      async ping(e) {
        return this.request({
          method: "ping"
        }, oe.wR, e);
      }
      async complete(e, t) {
        return this.request({
          method: "completion/complete",
          params: e
        }, oe.GU, t);
      }
      async setLoggingLevel(e, t) {
        return this.request({
          method: "logging/setLevel",
          params: {
            level: e
          }
        }, oe.wR, t);
      }
      async getPrompt(e, t) {
        return this.request({
          method: "prompts/get",
          params: e
        }, oe.HM, t);
      }
      async listPrompts(e, t) {
        return this.request({
          method: "prompts/list",
          params: e
        }, oe.Yu, t);
      }
      async listResources(e, t) {
        return this.request({
          method: "resources/list",
          params: e
        }, oe.cv, t);
      }
      async listResourceTemplates(e, t) {
        return this.request({
          method: "resources/templates/list",
          params: e
        }, oe.O$, t);
      }
      async readResource(e, t) {
        return this.request({
          method: "resources/read",
          params: e
        }, oe.ve, t);
      }
      async subscribeResource(e, t) {
        return this.request({
          method: "resources/subscribe",
          params: e
        }, oe.wR, t);
      }
      async unsubscribeResource(e, t) {
        return this.request({
          method: "resources/unsubscribe",
          params: e
        }, oe.wR, t);
      }
      async callTool(e, t = oe.TF, r) {
        if (this.isToolTaskRequired(e.name)) throw new oe.Nh(oe.O4.InvalidRequest, `Tool "${e.name}" requires task-based execution. Use client.experimental.tasks.callToolStream() instead.`);
        const n = await this.request({
            method: "tools/call",
            params: e
          }, t, r),
          s = this.getToolOutputValidator(e.name);
        if (s) {
          if (!n.structuredContent && !n.isError) throw new oe.Nh(oe.O4.InvalidRequest, `Tool ${e.name} has an output schema but did not return structured content`);
          if (n.structuredContent) try {
            const e = s(n.structuredContent);
            if (!e.valid) throw new oe.Nh(oe.O4.InvalidParams, `Structured content does not match the tool's output schema: ${e.errorMessage}`);
          } catch (e) {
            if (e instanceof oe.Nh) throw e;
            throw new oe.Nh(oe.O4.InvalidParams, `Failed to validate structured content: ${e instanceof Error ? e.message : String(e)}`);
          }
        }
        return n;
      }
      isToolTask(e) {
        return !!this._serverCapabilities?.tasks?.requests?.tools?.call && this._cachedKnownTaskTools.has(e);
      }
      isToolTaskRequired(e) {
        return this._cachedRequiredTaskTools.has(e);
      }
      cacheToolMetadata(e) {
        this._cachedToolOutputValidators.clear(), this._cachedKnownTaskTools.clear(), this._cachedRequiredTaskTools.clear();
        for (const t of e) {
          if (t.outputSchema) {
            const e = this._jsonSchemaValidator.getValidator(t.outputSchema);
            this._cachedToolOutputValidators.set(t.name, e);
          }
          const e = t.execution?.taskSupport;
          "required" !== e && "optional" !== e || this._cachedKnownTaskTools.add(t.name), "required" === e && this._cachedRequiredTaskTools.add(t.name);
        }
      }
      getToolOutputValidator(e) {
        return this._cachedToolOutputValidators.get(e);
      }
      async listTools(e, t) {
        const r = await this.request({
          method: "tools/list",
          params: e
        }, oe.WT, t);
        return this.cacheToolMetadata(r.tools), r;
      }
      _setupListChangedHandler(e, t, r, n) {
        const s = oe.xI.safeParse(r);
        if (!s.success) throw new Error(`Invalid ${e} listChanged options: ${s.error.message}`);
        if ("function" != typeof r.onChanged) throw new Error(`Invalid ${e} listChanged options: onChanged must be a function`);
        const {
            autoRefresh: o,
            debounceMs: i
          } = s.data,
          {
            onChanged: a
          } = r,
          c = async () => {
            if (o) try {
              const e = await n();
              a(null, e);
            } catch (e) {
              const t = e instanceof Error ? e : new Error(String(e));
              a(t, null);
            } else a(null, null);
          };
        this.setNotificationHandler(t, () => {
          if (i) {
            const t = this._listChangedDebounceTimers.get(e);
            t && clearTimeout(t);
            const r = setTimeout(c, i);
            this._listChangedDebounceTimers.set(e, r);
          } else c();
        });
      }
      async sendRootsListChanged() {
        return this.notification({
          method: "notifications/roots/list_changed"
        });
      }
    }
    new class {
      constructor({
        maxSchemasPerCompiler: e = 2048,
        createCompiler: t = () => new cn()
      } = {}) {
        this.compiled = new Map(), this.maxSchemasPerCompiler = e, this.createCompiler = t, this.compiler = t();
      }
      get compiledSchemaCount() {
        return this.compiled.size;
      }
      getValidator(e) {
        let t;
        return r => (t ??= this.compile(e), t(r));
      }
      compile(e) {
        const t = JSON.stringify(e),
          r = (0, f.createHash)("sha256").update(t).digest("base64url"),
          n = this.compiled.get(r);
        if (void 0 !== n) return n;
        this.compiled.size >= this.maxSchemasPerCompiler && (this.compiler = this.createCompiler(), this.compiled.clear());
        const s = (t.includes('"$id"') ? this.createCompiler() : this.compiler).getValidator(e);
        return this.compiled.set(r, s), s;
      }
    }();
    var pn = function (e, t, r) {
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
      fn = function (e) {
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
    jr(s.fz, {
      description: "One MCP tools/call dial, split by payload, HTTP, and other dial failures",
      labelNames: ["error_class", "error_code", "transport"]
    });
    new Set();
    class hn extends Error {
      constructor(e, t) {
        super(`Tool ${e} not found, available tools: ${t.join(", ")}`), this.toolName = e, this.availableTools = t, this.name = "McpToolNotFoundError";
      }
    }
    Error;
    Error;
    Error;
    class mn {
      constructor(e) {
        this.tools = e;
      }
      async execute(e, t, r, n) {
        const s = this.tools[e];
        if (!s) throw new hn(e, Object.keys(this.tools));
        return s.execute(t, r, n);
      }
      getTools() {
        return Object.entries(this.tools).map(([e, t]) => ({
          ...t.definition,
          name: e
        }));
      }
    }
    class gn {
      constructor(e, t) {
        this.clients = e, this.elicitationFactory = t, this.changeListeners = new Set(), this.warnedToolNameCollisions = new Set();
      }
      onDidChange(e) {
        return this.changeListeners.add(e), () => {
          this.changeListeners.delete(e);
        };
      }
      fireDidChange() {
        for (const e of this.changeListeners) try {
          e();
        } catch (e) {
          console.error("Error in McpManager change listener:", e);
        }
      }
      getClients() {
        return this.clients;
      }
      getClient(e) {
        return this.clients[e];
      }
      setClient(e, t) {
        this.clients[e] = t, this.fireDidChange();
      }
      deleteClient(e) {
        delete this.clients[e], this.fireDidChange();
      }
      setListingDeadline(e) {
        this.listingDeadlineAt = void 0 === e ? void 0 : performance.now() + e;
      }
      async closeAllClients() {
        const e = Object.values(this.clients);
        await Promise.all(e.map(async e => {
          try {
            await e.close?.();
          } catch {}
        }));
      }
      async getToolSet(e) {
        const t = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const r = pn(t, Rr(e.withName("McpManager.getToolSet")), !1),
            n = pn(t, yn(this.listingDeadlineAt), !1),
            s = await Nr(Object.entries(this.clients), ([e, t]) => n.within(t.getTools(r.ctx)).then(r => (r ?? []).map(r => ({
              ...r,
              clientKey: e,
              clientName: t.serverName,
              client: t
            }))).catch(() => []), {
              max: n.concurrency
            }),
            o = Array.from(s.values()).flat(),
            i = new Map();
          for (const e of o) {
            const t = `${e.clientName}-${e.name}`,
              r = i.get(t);
            void 0 === r ? i.set(t, [e]) : r.push(e);
          }
          const a = {};
          for (const [e, t] of i) {
            const n = t[0];
            if (void 0 === n) continue;
            if (t.some(e => e.clientName !== n.clientName || e.name !== n.name)) {
              if (!this.warnedToolNameCollisions.has(e)) {
                this.warnedToolNameCollisions.add(e);
                const r = t.map(e => `${e.clientName}/${e.name}`).join(", ");
                console.warn("Colliding MCP tool name; exposing neither:", `${e} (${r})`);
              }
              continue;
            }
            const s = t[t.length - 1]?.clientKey,
              o = t.filter(e => e.clientKey === s),
              i = o[0] ?? n;
            o.length > 1 && !this.warnedToolNameCollisions.has(e) && (this.warnedToolNameCollisions.add(e), console.warn("MCP server lists a tool name more than once; using the first:", `${i.clientName}/${i.name}`)), a[e] = {
              definition: {
                ...i,
                clientKey: i.clientKey,
                providerIdentifier: i.clientName,
                toolName: i.name
              },
              execute: async (e, t, n) => {
                const s = n?.createProvider(i.clientName, i.name, t);
                return await i.client.callTool(r.ctx, i.name, e, t, s);
              }
            };
          }
          return new mn(a);
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          fn(t);
        }
      }
      async getInstructions(e) {
        const t = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const r = pn(t, Rr(e.withName("McpManager.getInstructions")), !1),
            n = pn(t, yn(this.listingDeadlineAt), !1),
            s = await Nr(Object.entries(this.clients), ([e, t]) => n.within(t.getInstructions(r.ctx)).then(e => e && 0 !== e.trim().length ? new Kr({
              serverName: t.serverName,
              instructions: e.trim()
            }) : null).catch(() => null), {
              max: n.concurrency
            });
          return Array.from(s.values()).filter(e => null !== e);
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          fn(t);
        }
      }
    }
    function yn(e) {
      if (void 0 === e) return {
        concurrency: 4,
        within: e => e,
        [Symbol.dispose]: () => {}
      };
      let t;
      const r = new Promise(r => {
        t = setTimeout(() => r(void 0), Math.max(0, e - performance.now()));
      });
      return {
        concurrency: Number.POSITIVE_INFINITY,
        within: e => Promise.race([e, r]),
        [Symbol.dispose]: () => clearTimeout(t)
      };
    }
    Error;
    "function" == typeof SuppressedError && SuppressedError;
    (0, mr.h)("DefinitionMcpLoader");
    Error;
    r(2233);
    class _n {
      constructor(e) {
        this.mcpAuthPath = e;
        const t = _n.mcpAuthPromises.get(e);
        if (t) this.mcpAuthPromise = t;else {
          const t = this.loadMcpAuth();
          this.mcpAuthPromise = t, _n.mcpAuthPromises.set(e, t), t.catch(() => {
            _n.mcpAuthPromises.get(e) === t && _n.mcpAuthPromises.delete(e);
          });
        }
        _n.saveLocks.has(e) || _n.saveLocks.set(e, Promise.resolve());
      }
      async loadMcpAuth() {
        try {
          const e = await (0, Pt.readFile)(this.mcpAuthPath, "utf8"),
            t = JSON.parse(e);
          if (t && "object" == typeof t) {
            if (Object.values(t).some(e => e && "object" == typeof e && null !== e && ("access_token" in e || "refresh_token" in e) && !("tokens" in e) && !("clientInfo" in e))) {
              const e = {};
              for (const [r, n] of Object.entries(t)) e[r] = {
                tokens: n
              };
              return e;
            }
            const e = {};
            for (const [r, n] of Object.entries(t)) n && "object" == typeof n && null !== n && (e[r] = {
              tokens: "tokens" in n ? n.tokens : void 0,
              clientInfo: "clientInfo" in n ? n.clientInfo : void 0
            });
            return e;
          }
          return {};
        } catch (e) {
          if (e instanceof Error && e.message.includes("ENOENT")) return {};
          throw e;
        }
      }
      async loadTokens(e) {
        const t = await this.mcpAuthPromise;
        return t[e]?.tokens;
      }
      async saveTokens(e, t) {
        await this.withSaveLock(async () => {
          const r = await this.mcpAuthPromise;
          r[e] || (r[e] = {}), r[e].tokens = t, await this.saveMcpAuth(r);
        });
      }
      async loadClientInformation(e) {
        const t = await this.mcpAuthPromise;
        return t[e]?.clientInfo;
      }
      async withSaveLock(e) {
        const t = _n.saveLocks.get(this.mcpAuthPath) ?? Promise.resolve();
        let r;
        _n.saveLocks.set(this.mcpAuthPath, new Promise(e => {
          r = e;
        }));
        try {
          return await t, await e();
        } finally {
          r();
        }
      }
      async saveClientInformation(e, t) {
        await this.withSaveLock(async () => {
          const r = await this.mcpAuthPromise;
          r[e] || (r[e] = {}), r[e].clientInfo = t, await this.saveMcpAuth(r);
        });
      }
      async deleteCredentials(e) {
        await this.withSaveLock(async () => {
          const t = await this.mcpAuthPromise;
          e in t && (delete t[e], await this.saveMcpAuth(t));
        });
      }
      async saveMcpAuth(e) {
        await (0, Pt.mkdir)(g.dirname(this.mcpAuthPath), {
          recursive: !0
        }), await (0, Pt.writeFile)(this.mcpAuthPath, JSON.stringify(e, null, 2));
      }
    }
    _n.mcpAuthPromises = new Map(), _n.saveLocks = new Map();
    var vn,
      wn,
      bn = r(6982),
      Sn = r(9896),
      kn = r(6928);
    !function (e) {
      e.assertEqual = e => {}, e.assertIs = function (e) {}, e.assertNever = function (e) {
        throw new Error();
      }, e.arrayToEnum = e => {
        const t = {};
        for (const r of e) t[r] = r;
        return t;
      }, e.getValidEnumValues = t => {
        const r = e.objectKeys(t).filter(e => "number" != typeof t[t[e]]),
          n = {};
        for (const e of r) n[e] = t[e];
        return e.objectValues(n);
      }, e.objectValues = t => e.objectKeys(t).map((function (e) {
        return t[e];
      })), e.objectKeys = "function" == typeof Object.keys ? e => Object.keys(e) : e => {
        const t = [];
        for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && t.push(r);
        return t;
      }, e.find = (e, t) => {
        for (const r of e) if (t(r)) return r;
      }, e.isInteger = "function" == typeof Number.isInteger ? e => Number.isInteger(e) : e => "number" == typeof e && Number.isFinite(e) && Math.floor(e) === e, e.joinValues = function (e, t = " | ") {
        return e.map(e => "string" == typeof e ? `'${e}'` : e).join(t);
      }, e.jsonStringifyReplacer = (e, t) => "bigint" == typeof t ? t.toString() : t;
    }(vn || (vn = {})), function (e) {
      e.mergeShapes = (e, t) => ({
        ...e,
        ...t
      });
    }(wn || (wn = {}));
    const En = vn.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      xn = e => {
        switch (typeof e) {
          case "undefined":
            return En.undefined;
          case "string":
            return En.string;
          case "number":
            return Number.isNaN(e) ? En.nan : En.number;
          case "boolean":
            return En.boolean;
          case "function":
            return En.function;
          case "bigint":
            return En.bigint;
          case "symbol":
            return En.symbol;
          case "object":
            return Array.isArray(e) ? En.array : null === e ? En.null : e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch ? En.promise : "undefined" != typeof Map && e instanceof Map ? En.map : "undefined" != typeof Set && e instanceof Set ? En.set : "undefined" != typeof Date && e instanceof Date ? En.date : En.object;
          default:
            return En.unknown;
        }
      },
      Tn = vn.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class In extends Error {
      get errors() {
        return this.issues;
      }
      constructor(e) {
        super(), this.issues = [], this.addIssue = e => {
          this.issues = [...this.issues, e];
        }, this.addIssues = (e = []) => {
          this.issues = [...this.issues, ...e];
        };
        const t = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e;
      }
      format(e) {
        const t = e || function (e) {
            return e.message;
          },
          r = {
            _errors: []
          },
          n = e => {
            for (const s of e.issues) if ("invalid_union" === s.code) s.unionErrors.map(n);else if ("invalid_return_type" === s.code) n(s.returnTypeError);else if ("invalid_arguments" === s.code) n(s.argumentsError);else if (0 === s.path.length) r._errors.push(t(s));else {
              let e = r,
                n = 0;
              for (; n < s.path.length;) {
                const r = s.path[n];
                n === s.path.length - 1 ? (e[r] = e[r] || {
                  _errors: []
                }, e[r]._errors.push(t(s))) : e[r] = e[r] || {
                  _errors: []
                }, e = e[r], n++;
              }
            }
          };
        return n(this), r;
      }
      static assert(e) {
        if (!(e instanceof In)) throw new Error(`Not a ZodError: ${e}`);
      }
      toString() {
        return this.message;
      }
      get message() {
        return JSON.stringify(this.issues, vn.jsonStringifyReplacer, 2);
      }
      get isEmpty() {
        return 0 === this.issues.length;
      }
      flatten(e = e => e.message) {
        const t = Object.create(null),
          r = [];
        for (const n of this.issues) if (n.path.length > 0) {
          const r = n.path[0];
          t[r] = t[r] || [], t[r].push(e(n));
        } else r.push(e(n));
        return {
          formErrors: r,
          fieldErrors: t
        };
      }
      get formErrors() {
        return this.flatten();
      }
    }
    In.create = e => new In(e);
    const Pn = (e, t) => {
      let r;
      switch (e.code) {
        case Tn.invalid_type:
          r = e.received === En.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
          break;
        case Tn.invalid_literal:
          r = `Invalid literal value, expected ${JSON.stringify(e.expected, vn.jsonStringifyReplacer)}`;
          break;
        case Tn.unrecognized_keys:
          r = `Unrecognized key(s) in object: ${vn.joinValues(e.keys, ", ")}`;
          break;
        case Tn.invalid_union:
          r = "Invalid input";
          break;
        case Tn.invalid_union_discriminator:
          r = `Invalid discriminator value. Expected ${vn.joinValues(e.options)}`;
          break;
        case Tn.invalid_enum_value:
          r = `Invalid enum value. Expected ${vn.joinValues(e.options)}, received '${e.received}'`;
          break;
        case Tn.invalid_arguments:
          r = "Invalid function arguments";
          break;
        case Tn.invalid_return_type:
          r = "Invalid function return type";
          break;
        case Tn.invalid_date:
          r = "Invalid date";
          break;
        case Tn.invalid_string:
          "object" == typeof e.validation ? "includes" in e.validation ? (r = `Invalid input: must include "${e.validation.includes}"`, "number" == typeof e.validation.position && (r = `${r} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? r = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? r = `Invalid input: must end with "${e.validation.endsWith}"` : vn.assertNever(e.validation) : r = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid";
          break;
        case Tn.too_small:
          r = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : "number" === e.type || "bigint" === e.type ? `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : "Invalid input";
          break;
        case Tn.too_big:
          r = "array" === e.type ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : "string" === e.type ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : "number" === e.type ? `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "bigint" === e.type ? `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : "date" === e.type ? `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : "Invalid input";
          break;
        case Tn.custom:
          r = "Invalid input";
          break;
        case Tn.invalid_intersection_types:
          r = "Intersection results could not be merged";
          break;
        case Tn.not_multiple_of:
          r = `Number must be a multiple of ${e.multipleOf}`;
          break;
        case Tn.not_finite:
          r = "Number must be finite";
          break;
        default:
          r = t.defaultError, vn.assertNever(e);
      }
      return {
        message: r
      };
    };
    let On = Pn;
    function Cn() {
      return On;
    }
    var An;
    !function (e) {
      e.errToObj = e => "string" == typeof e ? {
        message: e
      } : e || {}, e.toString = e => "string" == typeof e ? e : e?.message;
    }(An || (An = {}));
    const Rn = e => {
      const {
          data: t,
          path: r,
          errorMaps: n,
          issueData: s
        } = e,
        o = [...r, ...(s.path || [])],
        i = {
          ...s,
          path: o
        };
      if (void 0 !== s.message) return {
        ...s,
        path: o,
        message: s.message
      };
      let a = "";
      const c = n.filter(e => !!e).slice().reverse();
      for (const e of c) a = e(i, {
        data: t,
        defaultError: a
      }).message;
      return {
        ...s,
        path: o,
        message: a
      };
    };