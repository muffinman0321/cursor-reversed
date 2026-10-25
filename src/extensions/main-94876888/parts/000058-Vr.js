class Vr extends Lr {
      constructor(e) {
        super(), this.name = "", this.providerIdentifier = "", this.toolName = "", this.description = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Vr().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Vr().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Vr().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Vr, e, t);
      }
      static $() {
        return ["McpToolDefinition|1 name 9|4 provider_identifier 9|5 tool_name 9|2 description 9|3 input_schema #0|6 input_schema_json 9?|7 output_schema_json 9?|8 annotations_json 9?|9 meta_json 9?", Fr.Value];
      }
    }
    class Kr extends Lr {
      constructor(e) {
        super(), this.serverName = "", this.instructions = "", this.serverIdentifier = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Kr().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Kr().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Kr().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Kr, e, t);
      }
      static $() {
        return ["McpInstructions|1 server_name 9|2 instructions 9|3 server_identifier 9"];
      }
    }
    class Wr extends Lr {
      constructor(e) {
        super(), this.serverName = "", this.serverIdentifier = "", this.tools = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Wr().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Wr().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Wr().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Wr, e, t);
      }
      static $() {
        return ["McpDescriptor|1 server_name 9|2 server_identifier 9|3 folder_path 9?|4 server_use_instructions 9?|5 tools #0*|7 plugin 9?|8 marketplace 9?|9 plugin_db_id 9?|10 marketplace_id 9?", Hr];
      }
    }
    class Hr extends Lr {
      constructor(e) {
        super(), this.toolName = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Hr().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Hr().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Hr().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Hr, e, t);
      }
      static $() {
        return ["McpToolDescriptor|1 tool_name 9|2 definition_path 9?|3 description 9?|4 input_schema #0?|5 input_schema_json 9?|6 annotations_json 9?", Fr.Value];
      }
    }
    class Yr extends Lr {
      constructor(e) {
        super(), this.enabled = !1, this.workspaceProjectDir = "", this.mcpDescriptors = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Yr().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Yr().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Yr().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Yr, e, t);
      }
      static $() {
        return ["McpFileSystemOptions|1 enabled 8|2 workspace_project_dir 9|3 mcp_descriptors #0*", Wr];
      }
    }
    class Zr extends Lr {
      constructor(e) {
        super(), this.enabled = !1, this.mcpDescriptors = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Zr().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Zr().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Zr().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Zr, e, t);
      }
      static $() {
        return ["McpMetaToolOptions|1 enabled 8|2 mcp_descriptors #0*", Wr];
      }
    }
    r(3015);
    function Gr(e) {
      return !!e._zod;
    }
    function Xr(e, t) {
      if (Gr(e)) {
        return $t.xL(e, t);
      }
      return e.safeParse(t);
    }
    function Qr(e) {
      if (!e) return;
      let t;
      if (Gr(e)) {
        const r = e;
        t = r._zod?.def?.shape;
      } else {
        t = e.shape;
      }
      if (t) {
        if ("function" == typeof t) try {
          return t();
        } catch {
          return;
        }
        return t;
      }
    }
    function en(e) {
      return "completed" === e || "failed" === e || "cancelled" === e;
    }
    Symbol("Let zodToJsonSchema decide on which parser to use");
    new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
    function tn(e) {
      const t = Qr(e),
        r = t?.method;
      if (!r) throw new Error("Schema is missing a method literal");
      const n = function (e) {
        if (Gr(e)) {
          const t = e,
            r = t._zod?.def;
          if (r) {
            if (void 0 !== r.value) return r.value;
            if (Array.isArray(r.values) && r.values.length > 0) return r.values[0];
          }
        }
        const t = e._def;
        if (t) {
          if (void 0 !== t.value) return t.value;
          if (Array.isArray(t.values) && t.values.length > 0) return t.values[0];
        }
        const r = e.value;
        if (void 0 !== r) return r;
      }(r);
      if ("string" != typeof n) throw new Error("Schema method literal must be a string");
      return n;
    }
    function rn(e, t) {
      const r = Xr(e, t);
      if (!r.success) throw r.error;
      return r.data;
    }
    class nn {
      constructor(e) {
        this._options = e, this._requestMessageId = 0, this._requestHandlers = new Map(), this._requestHandlerAbortControllers = new Map(), this._notificationHandlers = new Map(), this._responseHandlers = new Map(), this._progressHandlers = new Map(), this._timeoutInfo = new Map(), this._pendingDebouncedNotifications = new Set(), this._taskProgressTokens = new Map(), this._requestResolvers = new Map(), this.setNotificationHandler(oe.Sq, e => {
          this._oncancel(e);
        }), this.setNotificationHandler(oe._r, e => {
          this._onprogress(e);
        }), this.setRequestHandler(oe.tC, e => ({})), this._taskStore = e?.taskStore, this._taskMessageQueue = e?.taskMessageQueue, this._taskStore && (this.setRequestHandler(oe.Ql, async (e, t) => {
          const r = await this._taskStore.getTask(e.params.taskId, t.sessionId);
          if (!r) throw new oe.Nh(oe.O4.InvalidParams, "Failed to retrieve task: Task not found");
          return {
            ...r
          };
        }), this.setRequestHandler(oe.oQ, async (e, t) => {
          const r = async () => {
            const n = e.params.taskId;
            if (this._taskMessageQueue) {
              let e;
              for (; e = await this._taskMessageQueue.dequeue(n, t.sessionId);) if ("response" !== e.type && "error" !== e.type) await this._transport?.send(e.message, {
                relatedRequestId: t.requestId
              });else {
                const t = e.message,
                  r = t.id,
                  n = this._requestResolvers.get(r);
                if (n) {
                  if (this._requestResolvers.delete(r), "response" === e.type) n(t);else {
                    const e = t;
                    n(new oe.Nh(e.error.code, e.error.message, e.error.data));
                  }
                } else {
                  const t = "response" === e.type ? "Response" : "Error";
                  this._onerror(new Error(`${t} handler missing for request ${r}`));
                }
              }
            }
            const s = await this._taskStore.getTask(n, t.sessionId);
            if (!s) throw new oe.Nh(oe.O4.InvalidParams, `Task not found: ${n}`);
            if (!en(s.status)) return await this._waitForTaskUpdate(n, t.signal), await r();
            if (en(s.status)) {
              const e = await this._taskStore.getTaskResult(n, t.sessionId);
              return this._clearTaskQueue(n), {
                ...e,
                _meta: {
                  ...e._meta,
                  [oe.EV]: {
                    taskId: n
                  }
                }
              };
            }
            return await r();
          };
          return await r();
        }), this.setRequestHandler(oe.zR, async (e, t) => {
          try {
            const {
              tasks: r,
              nextCursor: n
            } = await this._taskStore.listTasks(e.params?.cursor, t.sessionId);
            return {
              tasks: r,
              nextCursor: n,
              _meta: {}
            };
          } catch (e) {
            throw new oe.Nh(oe.O4.InvalidParams, `Failed to list tasks: ${e instanceof Error ? e.message : String(e)}`);
          }
        }), this.setRequestHandler(oe.gd, async (e, t) => {
          try {
            const r = await this._taskStore.getTask(e.params.taskId, t.sessionId);
            if (!r) throw new oe.Nh(oe.O4.InvalidParams, `Task not found: ${e.params.taskId}`);
            if (en(r.status)) throw new oe.Nh(oe.O4.InvalidParams, `Cannot cancel task in terminal status: ${r.status}`);
            await this._taskStore.updateTaskStatus(e.params.taskId, "cancelled", "Client cancelled task execution.", t.sessionId), this._clearTaskQueue(e.params.taskId);
            const n = await this._taskStore.getTask(e.params.taskId, t.sessionId);
            if (!n) throw new oe.Nh(oe.O4.InvalidParams, `Task not found after cancellation: ${e.params.taskId}`);
            return {
              _meta: {},
              ...n
            };
          } catch (e) {
            if (e instanceof oe.Nh) throw e;
            throw new oe.Nh(oe.O4.InvalidRequest, `Failed to cancel task: ${e instanceof Error ? e.message : String(e)}`);
          }
        }));
      }
      async _oncancel(e) {
        if (!e.params.requestId) return;
        const t = this._requestHandlerAbortControllers.get(e.params.requestId);
        t?.abort(e.params.reason);
      }
      _setupTimeout(e, t, r, n, s = !1) {
        this._timeoutInfo.set(e, {
          timeoutId: setTimeout(n, t),
          startTime: Date.now(),
          timeout: t,
          maxTotalTimeout: r,
          resetTimeoutOnProgress: s,
          onTimeout: n
        });
      }
      _resetTimeout(e) {
        const t = this._timeoutInfo.get(e);
        if (!t) return !1;
        const r = Date.now() - t.startTime;
        if (t.maxTotalTimeout && r >= t.maxTotalTimeout) throw this._timeoutInfo.delete(e), oe.Nh.fromError(oe.O4.RequestTimeout, "Maximum total timeout exceeded", {
          maxTotalTimeout: t.maxTotalTimeout,
          totalElapsed: r
        });
        return clearTimeout(t.timeoutId), t.timeoutId = setTimeout(t.onTimeout, t.timeout), !0;
      }
      _cleanupTimeout(e) {
        const t = this._timeoutInfo.get(e);
        t && (clearTimeout(t.timeoutId), this._timeoutInfo.delete(e));
      }
      async connect(e) {
        this._transport = e;
        const t = this.transport?.onclose;
        this._transport.onclose = () => {
          t?.(), this._onclose();
        };
        const r = this.transport?.onerror;
        this._transport.onerror = e => {
          r?.(e), this._onerror(e);
        };
        const n = this._transport?.onmessage;
        this._transport.onmessage = (e, t) => {
          n?.(e, t), (0, oe.ig)(e) || (0, oe.LW)(e) ? this._onresponse(e) : (0, oe.vo)(e) ? this._onrequest(e, t) : (0, oe.lg)(e) ? this._onnotification(e) : this._onerror(new Error(`Unknown message type: ${JSON.stringify(e)}`));
        }, await this._transport.start();
      }
      _onclose() {
        const e = this._responseHandlers;
        this._responseHandlers = new Map(), this._progressHandlers.clear(), this._taskProgressTokens.clear(), this._pendingDebouncedNotifications.clear();
        const t = oe.Nh.fromError(oe.O4.ConnectionClosed, "Connection closed");
        this._transport = void 0, this.onclose?.();
        for (const r of e.values()) r(t);
      }
      _onerror(e) {
        this.onerror?.(e);
      }
      _onnotification(e) {
        const t = this._notificationHandlers.get(e.method) ?? this.fallbackNotificationHandler;
        void 0 !== t && Promise.resolve().then(() => t(e)).catch(e => this._onerror(new Error(`Uncaught error in notification handler: ${e}`)));
      }
      _onrequest(e, t) {
        const r = this._requestHandlers.get(e.method) ?? this.fallbackRequestHandler,
          n = this._transport,
          s = e.params?._meta?.[oe.EV]?.taskId;
        if (void 0 === r) {
          const t = {
            jsonrpc: "2.0",
            id: e.id,
            error: {
              code: oe.O4.MethodNotFound,
              message: "Method not found"
            }
          };
          return void (s && this._taskMessageQueue ? this._enqueueTaskMessage(s, {
            type: "error",
            message: t,
            timestamp: Date.now()
          }, n?.sessionId).catch(e => this._onerror(new Error(`Failed to enqueue error response: ${e}`))) : n?.send(t).catch(e => this._onerror(new Error(`Failed to send an error response: ${e}`))));
        }
        const o = new AbortController();
        this._requestHandlerAbortControllers.set(e.id, o);
        const i = (0, oe.bZ)(e.params) ? e.params.task : void 0,
          a = this._taskStore ? this.requestTaskStore(e, n?.sessionId) : void 0,
          c = {
            signal: o.signal,
            sessionId: n?.sessionId,
            _meta: e.params?._meta,
            sendNotification: async t => {
              const r = {
                relatedRequestId: e.id
              };
              s && (r.relatedTask = {
                taskId: s
              }), await this.notification(t, r);
            },
            sendRequest: async (t, r, n) => {
              const o = {
                ...n,
                relatedRequestId: e.id
              };
              s && !o.relatedTask && (o.relatedTask = {
                taskId: s
              });
              const i = o.relatedTask?.taskId ?? s;
              return i && a && (await a.updateTaskStatus(i, "input_required")), await this.request(t, r, o);
            },
            authInfo: t?.authInfo,
            requestId: e.id,
            requestInfo: t?.requestInfo,
            taskId: s,
            taskStore: a,
            taskRequestedTtl: i?.ttl,
            closeSSEStream: t?.closeSSEStream,
            closeStandaloneSSEStream: t?.closeStandaloneSSEStream
          };
        Promise.resolve().then(() => {
          i && this.assertTaskHandlerCapability(e.method);
        }).then(() => r(e, c)).then(async t => {
          if (o.signal.aborted) return;
          const r = {
            result: t,
            jsonrpc: "2.0",
            id: e.id
          };
          s && this._taskMessageQueue ? await this._enqueueTaskMessage(s, {
            type: "response",
            message: r,
            timestamp: Date.now()
          }, n?.sessionId) : await n?.send(r);
        }, async t => {
          if (o.signal.aborted) return;
          const r = {
            jsonrpc: "2.0",
            id: e.id,
            error: {
              code: Number.isSafeInteger(t.code) ? t.code : oe.O4.InternalError,
              message: t.message ?? "Internal error",
              ...(void 0 !== t.data && {
                data: t.data
              })
            }
          };
          s && this._taskMessageQueue ? await this._enqueueTaskMessage(s, {
            type: "error",
            message: r,
            timestamp: Date.now()
          }, n?.sessionId) : await n?.send(r);
        }).catch(e => this._onerror(new Error(`Failed to send response: ${e}`))).finally(() => {
          this._requestHandlerAbortControllers.delete(e.id);
        });
      }
      _onprogress(e) {
        const {
            progressToken: t,
            ...r
          } = e.params,
          n = Number(t),
          s = this._progressHandlers.get(n);
        if (!s) return void this._onerror(new Error(`Received a progress notification for an unknown token: ${JSON.stringify(e)}`));
        const o = this._responseHandlers.get(n),
          i = this._timeoutInfo.get(n);
        if (i && o && i.resetTimeoutOnProgress) try {
          this._resetTimeout(n);
        } catch (e) {
          return this._responseHandlers.delete(n), this._progressHandlers.delete(n), this._cleanupTimeout(n), void o(e);
        }
        s(r);
      }
      _onresponse(e) {
        const t = Number(e.id),
          r = this._requestResolvers.get(t);
        if (r) {
          if (this._requestResolvers.delete(t), (0, oe.ig)(e)) r(e);else {
            r(new oe.Nh(e.error.code, e.error.message, e.error.data));
          }
          return;
        }
        const n = this._responseHandlers.get(t);
        if (void 0 === n) return void this._onerror(new Error(`Received a response for an unknown message ID: ${JSON.stringify(e)}`));
        this._responseHandlers.delete(t), this._cleanupTimeout(t);
        let s = !1;
        if ((0, oe.ig)(e) && e.result && "object" == typeof e.result) {
          const r = e.result;
          if (r.task && "object" == typeof r.task) {
            const e = r.task;
            "string" == typeof e.taskId && (s = !0, this._taskProgressTokens.set(e.taskId, t));
          }
        }
        if (s || this._progressHandlers.delete(t), (0, oe.ig)(e)) n(e);else {
          n(oe.Nh.fromError(e.error.code, e.error.message, e.error.data));
        }
      }
      get transport() {
        return this._transport;
      }
      async close() {
        await this._transport?.close();
      }
      async *requestStream(e, t, r) {
        const {
          task: n
        } = r ?? {};
        if (!n) {
          try {
            const n = await this.request(e, t, r);
            yield {
              type: "result",
              result: n
            };
          } catch (e) {
            yield {
              type: "error",
              error: e instanceof oe.Nh ? e : new oe.Nh(oe.O4.InternalError, String(e))
            };
          }
          return;
        }
        let s;
        try {
          const n = await this.request(e, oe.Mg, r);
          if (!n.task) throw new oe.Nh(oe.O4.InternalError, "Task creation did not return a task");
          for (s = n.task.taskId, yield {
            type: "taskCreated",
            task: n.task
          };;) {
            const e = await this.getTask({
              taskId: s
            }, r);
            if (yield {
              type: "taskStatus",
              task: e
            }, en(e.status)) {
              if ("completed" === e.status) {
                const e = await this.getTaskResult({
                  taskId: s
                }, t, r);
                yield {
                  type: "result",
                  result: e
                };
              } else "failed" === e.status ? yield {
                type: "error",
                error: new oe.Nh(oe.O4.InternalError, `Task ${s} failed`)
              } : "cancelled" === e.status && (yield {
                type: "error",
                error: new oe.Nh(oe.O4.InternalError, `Task ${s} was cancelled`)
              });
              return;
            }
            if ("input_required" === e.status) {
              const e = await this.getTaskResult({
                taskId: s
              }, t, r);
              return void (yield {
                type: "result",
                result: e
              });
            }
            const n = e.pollInterval ?? this._options?.defaultTaskPollInterval ?? 1e3;
            await new Promise(e => setTimeout(e, n)), r?.signal?.throwIfAborted();
          }
        } catch (e) {
          yield {
            type: "error",
            error: e instanceof oe.Nh ? e : new oe.Nh(oe.O4.InternalError, String(e))
          };
        }
      }
      request(e, t, r) {
        const {
          relatedRequestId: n,
          resumptionToken: s,
          onresumptiontoken: o,
          task: i,
          relatedTask: a
        } = r ?? {};
        return new Promise((c, u) => {
          const l = e => {
            u(e);
          };
          if (!this._transport) return void l(new Error("Not connected"));
          if (!0 === this._options?.enforceStrictCapabilities) try {
            this.assertCapabilityForMethod(e.method), i && this.assertTaskCapability(e.method);
          } catch (e) {
            return void l(e);
          }
          r?.signal?.throwIfAborted();
          const d = this._requestMessageId++,
            p = {
              ...e,
              jsonrpc: "2.0",
              id: d
            };
          r?.onprogress && (this._progressHandlers.set(d, r.onprogress), p.params = {
            ...e.params,
            _meta: {
              ...(e.params?._meta || {}),
              progressToken: d
            }
          }), i && (p.params = {
            ...p.params,
            task: i
          }), a && (p.params = {
            ...p.params,
            _meta: {
              ...(p.params?._meta || {}),
              [oe.EV]: a
            }
          });
          const f = e => {
            this._responseHandlers.delete(d), this._progressHandlers.delete(d), this._cleanupTimeout(d), this._transport?.send({
              jsonrpc: "2.0",
              method: "notifications/cancelled",
              params: {
                requestId: d,
                reason: String(e)
              }
            }, {
              relatedRequestId: n,
              resumptionToken: s,
              onresumptiontoken: o
            }).catch(e => this._onerror(new Error(`Failed to send cancellation: ${e}`)));
            const t = e instanceof oe.Nh ? e : new oe.Nh(oe.O4.RequestTimeout, String(e));
            u(t);
          };
          this._responseHandlers.set(d, e => {
            if (!r?.signal?.aborted) {
              if (e instanceof Error) return u(e);
              try {
                const r = Xr(t, e.result);
                r.success ? c(r.data) : u(r.error);
              } catch (e) {
                u(e);
              }
            }
          }), r?.signal?.addEventListener("abort", () => {
            f(r?.signal?.reason);
          });
          const h = r?.timeout ?? 6e4;
          this._setupTimeout(d, h, r?.maxTotalTimeout, () => f(oe.Nh.fromError(oe.O4.RequestTimeout, "Request timed out", {
            timeout: h
          })), r?.resetTimeoutOnProgress ?? !1);
          const m = a?.taskId;
          if (m) {
            const e = e => {
              const t = this._responseHandlers.get(d);
              t ? t(e) : this._onerror(new Error(`Response handler missing for side-channeled request ${d}`));
            };
            this._requestResolvers.set(d, e), this._enqueueTaskMessage(m, {
              type: "request",
              message: p,
              timestamp: Date.now()
            }).catch(e => {
              this._cleanupTimeout(d), u(e);
            });
          } else this._transport.send(p, {
            relatedRequestId: n,
            resumptionToken: s,
            onresumptiontoken: o
          }).catch(e => {
            this._cleanupTimeout(d), u(e);
          });
        });
      }
      async getTask(e, t) {
        return this.request({
          method: "tasks/get",
          params: e
        }, oe.Sc, t);
      }
      async getTaskResult(e, t, r) {
        return this.request({
          method: "tasks/result",
          params: e
        }, t, r);
      }
      async listTasks(e, t) {
        return this.request({
          method: "tasks/list",
          params: e
        }, oe.a5, t);
      }
      async cancelTask(e, t) {
        return this.request({
          method: "tasks/cancel",
          params: e
        }, oe.gH, t);
      }
      async notification(e, t) {
        if (!this._transport) throw new Error("Not connected");
        this.assertNotificationCapability(e.method);
        const r = t?.relatedTask?.taskId;
        if (r) {
          const n = {
            ...e,
            jsonrpc: "2.0",
            params: {
              ...e.params,
              _meta: {
                ...(e.params?._meta || {}),
                [oe.EV]: t.relatedTask
              }
            }
          };
          return void (await this._enqueueTaskMessage(r, {
            type: "notification",
            message: n,
            timestamp: Date.now()
          }));
        }
        if ((this._options?.debouncedNotificationMethods ?? []).includes(e.method) && !e.params && !t?.relatedRequestId && !t?.relatedTask) {
          if (this._pendingDebouncedNotifications.has(e.method)) return;
          return this._pendingDebouncedNotifications.add(e.method), void Promise.resolve().then(() => {
            if (this._pendingDebouncedNotifications.delete(e.method), !this._transport) return;
            let r = {
              ...e,
              jsonrpc: "2.0"
            };
            t?.relatedTask && (r = {
              ...r,
              params: {
                ...r.params,
                _meta: {
                  ...(r.params?._meta || {}),
                  [oe.EV]: t.relatedTask
                }
              }
            }), this._transport?.send(r, t).catch(e => this._onerror(e));
          });
        }
        let n = {
          ...e,
          jsonrpc: "2.0"
        };
        t?.relatedTask && (n = {
          ...n,
          params: {
            ...n.params,
            _meta: {
              ...(n.params?._meta || {}),
              [oe.EV]: t.relatedTask
            }
          }
        }), await this._transport.send(n, t);
      }
      setRequestHandler(e, t) {
        const r = tn(e);
        this.assertRequestHandlerCapability(r), this._requestHandlers.set(r, (r, n) => {
          const s = rn(e, r);
          return Promise.resolve(t(s, n));
        });
      }
      removeRequestHandler(e) {
        this._requestHandlers.delete(e);
      }
      assertCanSetRequestHandler(e) {
        if (this._requestHandlers.has(e)) throw new Error(`A request handler for ${e} already exists, which would be overridden`);
      }
      setNotificationHandler(e, t) {
        const r = tn(e);
        this._notificationHandlers.set(r, r => {
          const n = rn(e, r);
          return Promise.resolve(t(n));
        });
      }
      removeNotificationHandler(e) {
        this._notificationHandlers.delete(e);
      }
      _cleanupTaskProgressHandler(e) {
        const t = this._taskProgressTokens.get(e);
        void 0 !== t && (this._progressHandlers.delete(t), this._taskProgressTokens.delete(e));
      }
      async _enqueueTaskMessage(e, t, r) {
        if (!this._taskStore || !this._taskMessageQueue) throw new Error("Cannot enqueue task message: taskStore and taskMessageQueue are not configured");
        const n = this._options?.maxTaskQueueSize;
        await this._taskMessageQueue.enqueue(e, t, r, n);
      }
      async _clearTaskQueue(e, t) {
        if (this._taskMessageQueue) {
          const r = await this._taskMessageQueue.dequeueAll(e, t);
          for (const t of r) if ("request" === t.type && (0, oe.vo)(t.message)) {
            const r = t.message.id,
              n = this._requestResolvers.get(r);
            n ? (n(new oe.Nh(oe.O4.InternalError, "Task cancelled or completed")), this._requestResolvers.delete(r)) : this._onerror(new Error(`Resolver missing for request ${r} during task ${e} cleanup`));
          }
        }
      }
      async _waitForTaskUpdate(e, t) {
        let r = this._options?.defaultTaskPollInterval ?? 1e3;
        try {
          const t = await this._taskStore?.getTask(e);
          t?.pollInterval && (r = t.pollInterval);
        } catch {}
        return new Promise((e, n) => {
          if (t.aborted) return void n(new oe.Nh(oe.O4.InvalidRequest, "Request cancelled"));
          const s = setTimeout(e, r);
          t.addEventListener("abort", () => {
            clearTimeout(s), n(new oe.Nh(oe.O4.InvalidRequest, "Request cancelled"));
          }, {
            once: !0
          });
        });
      }
      requestTaskStore(e, t) {
        const r = this._taskStore;
        if (!r) throw new Error("No task store configured");
        return {
          createTask: async n => {
            if (!e) throw new Error("No request provided");
            return await r.createTask(n, e.id, {
              method: e.method,
              params: e.params
            }, t);
          },
          getTask: async e => {
            const n = await r.getTask(e, t);
            if (!n) throw new oe.Nh(oe.O4.InvalidParams, "Failed to retrieve task: Task not found");
            return n;
          },
          storeTaskResult: async (e, n, s) => {
            await r.storeTaskResult(e, n, s, t);
            const o = await r.getTask(e, t);
            if (o) {
              const t = oe.ki.parse({
                method: "notifications/tasks/status",
                params: o
              });
              await this.notification(t), en(o.status) && this._cleanupTaskProgressHandler(e);
            }
          },
          getTaskResult: e => r.getTaskResult(e, t),
          updateTaskStatus: async (e, n, s) => {
            const o = await r.getTask(e, t);
            if (!o) throw new oe.Nh(oe.O4.InvalidParams, `Task "${e}" not found - it may have been cleaned up`);
            if (en(o.status)) throw new oe.Nh(oe.O4.InvalidParams, `Cannot update task "${e}" from terminal status "${o.status}" to "${n}". Terminal states (completed, failed, cancelled) cannot transition to other states.`);
            await r.updateTaskStatus(e, n, s, t);
            const i = await r.getTask(e, t);
            if (i) {
              const t = oe.ki.parse({
                method: "notifications/tasks/status",
                params: i
              });
              await this.notification(t), en(i.status) && this._cleanupTaskProgressHandler(e);
            }
          },
          listTasks: e => r.listTasks(e, t)
        };
      }
    }
    function sn(e) {
      return null !== e && "object" == typeof e && !Array.isArray(e);
    }
    var on = r(7712),
      an = r(545);
    class cn {
      constructor(e) {
        this._ajv = e ?? function () {
          const e = new on({
            strict: !1,
            validateFormats: !0,
            validateSchema: !1,
            allErrors: !0
          });
          return an(e), e;
        }();
      }
      getValidator(e) {
        const t = "$id" in e && "string" == typeof e.$id ? this._ajv.getSchema(e.$id) ?? this._ajv.compile(e) : this._ajv.compile(e);
        return e => t(e) ? {
          valid: !0,
          data: e,
          errorMessage: void 0
        } : {
          valid: !1,
          data: void 0,
          errorMessage: this._ajv.errorsText(t.errors)
        };
      }
    }
    class un {
      constructor(e) {
        this._client = e;
      }
      async *callToolStream(e, t = oe.TF, r) {
        const n = this._client,
          s = {
            ...r,
            task: r?.task ?? (n.isToolTask(e.name) ? {} : void 0)
          },
          o = n.requestStream({
            method: "tools/call",
            params: e
          }, t, s),
          i = n.getToolOutputValidator(e.name);
        for await (const t of o) {
          if ("result" === t.type && i) {
            const r = t.result;
            if (!r.structuredContent && !r.isError) return void (yield {
              type: "error",
              error: new oe.Nh(oe.O4.InvalidRequest, `Tool ${e.name} has an output schema but did not return structured content`)
            });
            if (r.structuredContent) try {
              const e = i(r.structuredContent);
              if (!e.valid) return void (yield {
                type: "error",
                error: new oe.Nh(oe.O4.InvalidParams, `Structured content does not match the tool's output schema: ${e.errorMessage}`)
              });
            } catch (e) {
              return e instanceof oe.Nh ? void (yield {
                type: "error",
                error: e
              }) : void (yield {
                type: "error",
                error: new oe.Nh(oe.O4.InvalidParams, `Failed to validate structured content: ${e instanceof Error ? e.message : String(e)}`)
              });
            }
          }
          yield t;
        }
      }
      async getTask(e, t) {
        return this._client.getTask({
          taskId: e
        }, t);
      }
      async getTaskResult(e, t, r) {
        return this._client.getTaskResult({
          taskId: e
        }, t, r);
      }
      async listTasks(e, t) {
        return this._client.listTasks(e ? {
          cursor: e
        } : void 0, t);
      }
      async cancelTask(e, t) {
        return this._client.cancelTask({
          taskId: e
        }, t);
      }
      requestStream(e, t, r) {
        return this._client.requestStream(e, t, r);
      }
    }
    function ln(e, t) {
      if (e && null !== t && "object" == typeof t) {
        if ("object" === e.type && e.properties && "object" == typeof e.properties) {
          const r = t,
            n = e.properties;
          for (const e of Object.keys(n)) {
            const t = n[e];
            void 0 === r[e] && Object.prototype.hasOwnProperty.call(t, "default") && (r[e] = t.default), void 0 !== r[e] && ln(t, r[e]);
          }
        }
        if (Array.isArray(e.anyOf)) for (const r of e.anyOf) "boolean" != typeof r && ln(r, t);
        if (Array.isArray(e.oneOf)) for (const r of e.oneOf) "boolean" != typeof r && ln(r, t);
      }
    }