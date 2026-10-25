65687(e, t, r) {
      "use strict";

      r.d(t, {
        m: () => l
      });
      var n = r(33002),
        s = r(37949),
        o = r(60525),
        i = r(29346);
      const a = (0, s.h)("agent-host:turn-watchers");
      class c extends Error {
        constructor() {
          super("Turn watch fell more than 1024 events behind"), this.code = "TURN_WATCH_OVERFLOW", this.name = "AgentHostTurnWatchOverflowError";
        }
      }
      class l {
        constructor() {
          this.fanout = new i.W(), this.runningTurnClients = new Map();
        }
        async *subscribe(e, t = {}) {
          const r = {
            events: new i.l(),
            notify: void 0,
            clientInstanceId: t.clientInstanceId?.trim(),
            overflowed: !1
          };
          this.fanout.add(r);
          try {
            for (yield {
              event: {
                case: "ready",
                value: {}
              }
            }; !e.signal.aborted;) {
              const t = r.events.shift();
              if (void 0 === t) {
                if (r.overflowed) throw new c();
                if (this.fanout.isClosed) return;
                await this.fanout.waitForEvent(e, r);
              } else yield t;
            }
          } finally {
            this.fanout.delete(r);
          }
        }
        note(e, t) {
          if (!this.fanout.isClosed) try {
            switch (t.event.case) {
              case "turnStarted":
                return void this.turnStarted(e, t.event.value);
              case "turnSettled":
                return void this.turnSettled(e.sessionId, t.event.value);
              default:
                return;
            }
          } catch (t) {
            a.error((0, n.q6)(), "Turn watchers failed to note a session event", t, {
              sessionId: e.sessionId
            });
          }
        }
        noteSessionClosed(e, t) {
          const r = this.runningTurnClients.get(e.sessionId);
          if (void 0 !== r) for (const n of [...r.keys()]) this.turnSettled(e.sessionId, {
            turnId: n,
            outcome: o.jz.INTERRUPTED,
            detail: t,
            interruptedBy: o.TQ.HOST
          });
        }
        close() {
          this.fanout.close();
        }
        turnStarted(e, t) {
          if (e.deleted) return;
          let r = this.runningTurnClients.get(e.sessionId);
          if (!0 === r?.has(t.turnId)) return;
          const n = this.clientOf(e, t.turnId);
          void 0 === r && (r = new Map(), this.runningTurnClients.set(e.sessionId, r)), r.set(t.turnId, n), this.publish(n, {
            sessionId: e.sessionId,
            event: {
              case: "started",
              value: t
            }
          });
        }
        turnSettled(e, t) {
          const r = this.runningTurnClients.get(e);
          if (void 0 === r || !r.has(t.turnId)) return;
          const n = r.get(t.turnId);
          r.delete(t.turnId), 0 === r.size && this.runningTurnClients.delete(e), this.publish(n, {
            sessionId: e,
            event: {
              case: "settled",
              value: t
            }
          });
        }
        clientOf(e, t) {
          const r = e.turns.get(t);
          return void 0 !== r ? r.clientInstanceId : e.hostedTaskTurnClientInstanceIds.get(t);
        }
        publish(e, t) {
          const r = {
            event: {
              case: "turn",
              value: t
            }
          };
          this.fanout.forEach(t => {
            !t.overflowed && function (e, t) {
              return void 0 === e.clientInstanceId || e.clientInstanceId === t;
            }(t, e) && (t.events.length >= 1024 ? t.overflowed = !0 : t.events.push(r), this.fanout.wake(t));
          });
        }
      }
    },
    98428(e, t, r) {
      "use strict";

      r.d(t, {
        ZS: () => i
      });
      var n = r(76760);
      class s extends Error {
        constructor(e) {
          super(e), this.code = "INVALID_WORKSPACE", this.name = "AgentHostInvalidWorkspaceError";
        }
      }
      function o(e) {
        const t = e.trim();
        return 0 !== t.length && (0, n.isAbsolute)(t) ? (0, n.resolve)(t) : void 0;
      }
      function i(e, t) {
        const r = e.workspacePaths ?? [];
        if (0 === r.length && !0 !== t.allowEmpty) throw new s(`${t.field}.workspace_paths must have at least one absolute path`);
        const n = r.map(e => {
            const r = o(e);
            if (void 0 === r) throw new s(`${t.field}.workspace_paths entries must be absolute: ${e}`);
            return r;
          }),
          i = e.worktreeMainPath ?? "";
        if (0 === i.trim().length) return {
          workspacePaths: n
        };
        const a = o(i);
        if (void 0 === a) throw new s(`${t.field}.worktree_main_path must be absolute: ${i}`);
        return {
          workspacePaths: n,
          worktreeMainPath: a
        };
      }
    },
    95750(e, t, r) {
      "use strict";

      function n(e) {
        return {
          run: (t, r, n) => async function* () {
            const s = e.run(t, r, n);
            n.onNetworkStarted?.(), yield* s;
          }()
        };
      }
      r.d(t, {
        u: () => n
      });
    },
    60666(e, t, r) {
      "use strict";

      r.d(t, ["G", 0, {
        debug: () => {},
        info: () => {},
        warn: () => {},
        error: () => {},
        trace: () => {}
      }]);
    },
    87339(e, t, r) {
      "use strict";

      r.d(t, {
        Z: () => a
      });
      var n = r(60666);
      function s(e, t, r, n) {
        const s = e;
        !0 !== s.header.has?.("x-request-id") && s.header.set("x-request-id", t), s.header.set("x-cursor-client-version", n?.clientVersionHeader ?? function () {
          const e = process.env.AGENT_HOST_CLIENT_VERSION ?? process.env.HEADLESS_CLIENT_VERSION ?? process.env.CURSOR_CLIENT_VERSION;
          if ("string" == typeof e && "" !== e.trim()) {
            const t = e.trim();
            return t.startsWith("cli") ? t : `cli-${t}`;
          }
          const t = process.env.AGENT_CLI_STATIC_VERSION?.trim();
          if (t) return `cli-${t}`;
          const r = new Date();
          return `cli-${r.getUTCFullYear()}.${String(r.getUTCMonth() + 1).padStart(2, "0")}.${String(r.getUTCDate()).padStart(2, "0")}-agent-host`;
        }()), s.header.set("x-cursor-client-type", n?.clientType ?? "cli"), n?.hostAppName && s.header.set("x-cursor-host-app-name", n.hostAppName), n?.hostAppVersion && s.header.set("x-cursor-host-app-version", n.hostAppVersion), r && s.header.set("x-cursor-client-key", r);
      }
      const o = {
        dispose: () => {}
      };
      class i {
        constructor(e, t = {}) {
          this.platform = e, this.options = t, this.log = e.log ?? n.G, this.debugLog = e.debugLog ?? e.log ?? n.G;
        }
        async initialize() {
          await this.platform.initialize?.();
        }
        dispose() {
          this.platform.dispose?.();
        }
        getCursorCreds() {
          return this.platform.getCreds();
        }
        onDidChangeCursorCreds(e) {
          return this.platform.onDidChangeCreds?.(e) ?? o;
        }
        getCursorAuthToken() {
          return this.platform.getAuthToken();
        }
        onDidChangeCursorAuthToken(e) {
          return this.platform.onDidChangeAuthToken?.(e) ?? o;
        }
        triggerTokenRefresh() {
          this.platform.triggerTokenRefresh?.();
        }
        maybeGetSpoofedCppAccessToken(e, t) {
          return void 0 === this.platform.maybeGetSpoofedCppAccessToken ? e : this.platform.maybeGetSpoofedCppAccessToken(e, t);
        }
        getTeamId() {
          return this.platform.getTeamId?.();
        }
        getPrivacyModeEnum() {
          return this.platform.getPrivacyModeEnum?.() ?? 0;
        }
        getPrivateInferenceEnablement() {
          return this.platform.getPrivateInferenceEnablement?.();
        }
        applyRequestHeaders(e, t, r) {
          void 0 === this.platform.applyRequestHeaders ? s(e, t, r, this.options.clientIdentity) : this.platform.applyRequestHeaders(e, t, r);
        }
        runWithNetworkContext(e) {
          return void 0 !== this.platform.runWithNetworkContext ? this.platform.runWithNetworkContext(e) : e();
        }
        async checkFeatureGate(e) {
          return !0 === (await this.platform.checkFeatureGate?.(e));
        }
        onDidChangeGates(e) {
          return this.platform.onDidChangeGates?.(e) ?? o;
        }
        async getDynamicConfigValue(e) {
          return this.platform.getDynamicConfigValue?.(e);
        }
        getDynamicConfigFallbackValues(e) {
          return this.platform.getDynamicConfigFallbackValues?.(e);
        }
        async getCachedServerConfigJson() {
          return this.platform.getCachedServerConfigJson?.();
        }
        isHttp2Disabled() {
          return this.platform.isHttp2Disabled?.() ?? !1;
        }
        async setHttp2Disabled() {
          await this.platform.setHttp2Disabled?.();
        }
        isHttp1SseDisabled() {
          return this.platform.isHttp1SseDisabled?.() ?? !1;
        }
        async setHttp1SseDisabled() {
          await this.platform.setHttp1SseDisabled?.();
        }
        onDidChangeHttpProtocolSettings(e) {
          return this.platform.onDidChangeHttpProtocolSettings?.(e) ?? o;
        }
        getDebugTimeoutPreventionMode() {
          return this.platform.getDebugTimeoutPreventionMode?.() ?? "local_only";
        }
        async loadSystemCertificates() {
          return this.platform.loadSystemCertificates?.();
        }
        isLocalMode() {
          return this.platform.isLocalMode?.() ?? !1;
        }
        isDevelopment() {
          return this.platform.isDevelopment?.() ?? !1;
        }
        metricsIncrement(e) {
          this.platform.metricsIncrement?.(e);
        }
        writePrivacyLog(e, t) {
          this.platform.writePrivacyLog?.(e, t);
        }
        logStructured(e) {
          this.platform.logStructured?.(e);
        }
      }
      function a(e, t) {
        return new i(e, t);
      }
    },
    1025(e, t, r) {
      "use strict";

      r.d(t, {
        B9: () => i,
        H8: () => a,
        ZC: () => c
      });
      var n = r(14123),
        s = r(16090),
        o = r(98106);
      function i(e, t) {
        return void 0 === e || void 0 === t ? e === t : e.authId === t.authId && e.backendUrl === t.backendUrl;
      }
      function a() {
        return new s.T("Private inference account or backend changed", o.C.Canceled);
      }
      class c {
        constructor(e, t) {
          this.host = e, this.client = t, this.identityController = new AbortController(), this.listeners = new Set(), this.disposed = !1, this.identity = this.readIdentity(), this.subscriptions = [e.onDidChangeCursorAuthToken(() => this.updateIdentity()), e.onDidChangeCursorCreds(() => this.updateIdentity())];
        }
        async getIdentity() {
          return this.updateIdentity(), this.identity;
        }
        onDidChangeIdentity(e) {
          return this.disposed || this.listeners.add(e), {
            dispose: () => this.listeners.delete(e)
          };
        }
        async admitRun(e, t, r, {
          headers: n
        } = {}) {
          return r?.throwIfAborted(), await this.call(e, void 0, e => this.client.admitRun(t, void 0 === n ? e : {
            ...e,
            headers: n
          }), {
            abortInFlight: !1,
            fenceAfterResponse: !1
          });
        }
        reportUsage(e, t, r) {
          return this.call(e, r, e => this.client.reportUsage(t, e));
        }
        dispose() {
          if (!this.disposed) {
            this.disposed = !0, this.identity = void 0, this.identityController.abort(a());
            for (const e of this.subscriptions) e.dispose();
            this.listeners.clear();
          }
        }
        readIdentity() {
          const e = function (e) {
              if (void 0 !== e) try {
                const {
                  sub: t
                } = (0, n.iU)(e);
                return "string" == typeof t && "" !== t.trim() ? t : void 0;
              } catch {
                return;
              }
            }(this.host.getCursorAuthToken()),
            t = function (e) {
              if (void 0 !== e) try {
                const t = new URL(e);
                if ("https:" !== t.protocol && "http:" !== t.protocol || "" !== t.username || "" !== t.password || "" !== t.search || "" !== t.hash) return;
                return `${t.origin}${t.pathname.replace(/\/+$/, "")}`;
              } catch {
                return;
              }
            }(this.host.getCursorCreds()?.backendUrl);
          return void 0 === e || void 0 === t ? void 0 : Object.freeze({
            authId: e,
            backendUrl: t
          });
        }
        updateIdentity() {
          if (this.disposed) return;
          const e = this.readIdentity();
          if (i(this.identity, e)) return;
          this.identity = e;
          const t = this.identityController;
          this.identityController = new AbortController(), t.abort(a());
          for (const e of this.listeners) e();
        }
        assertCurrent(e) {
          if (this.updateIdentity(), this.disposed || !i(this.identity, e)) throw a();
        }
        async call(e, t, r, {
          abortInFlight: n = !0,
          fenceAfterResponse: s = !0
        } = {}) {
          const o = {
            ...e
          };
          this.assertCurrent(o);
          const i = void 0 === t ? this.identityController.signal : AbortSignal.any([t, this.identityController.signal]);
          i.throwIfAborted();
          const a = await r(n ? {
            signal: i
          } : {});
          return s && (this.assertCurrent(o), i.throwIfAborted()), a;
        }
      }
    },
    91944(e, t, r) {
      "use strict";

      r.d(t, {
        G5: () => p,
        Gj: () => c,
        J2: () => a,
        Pb: () => y,
        jz: () => f,
        pA: () => l
      });
      var n = r(95981),
        s = r(27322),
        o = r(69584),
        i = r(15493);
      function a(e, t) {
        return new o.QFf({
          action: {
            case: "userMessageAction",
            value: new o.Vtf({
              userMessage: new o.RGk({
                text: e,
                messageId: t
              })
            })
          }
        });
      }
      function c({
        text: e,
        messageId: t,
        expectedRunId: r
      }) {
        const n = void 0 === t || "" === t ? crypto.randomUUID() : t;
        return new o.QFf({
          action: {
            case: "injectContextAction",
            value: new o.hGJ({
              injectionId: n,
              expectedRunId: r,
              payload: {
                case: "userContext",
                value: new o.oW$({
                  userMessage: new o.RGk({
                    text: e,
                    messageId: n
                  })
                })
              }
            })
          }
        });
      }
      function l(e) {
        if (void 0 !== e) return {
          agentSessionId: e.agentSessionId,
          ...u(e.customSystemPrompt, e.systemPromptSpec),
          excludeWorkspaceContext: e.excludeWorkspaceContext,
          enableAgentRetries: e.enableAgentRetries,
          fixedRetryDelayMs: e.fixedRetryDelayMs,
          endlessRetries: !0 === e.endlessRetries ? () => !0 : void 0,
          isRunningInTest: e.isRunningInTest,
          stallDetectorConfig: v(e),
          selectedSubagentModels: e.selectedSubagentModels,
          subagentModelOverrides: e.subagentModelOverrides,
          privateInferenceTurnedOffModelIds: e.privateInferenceTurnedOffModelIds,
          requestContextBlobTransportMode: w(e.requestContextBlobTransportMode),
          requestContextBlobMaxBytes: e.requestContextBlobMaxBytes,
          requestContextDynamicInlineMaxBytes: e.requestContextDynamicInlineMaxBytes,
          headers: y(g(e.requestHeaders), f(e.blobEncryptionKey)),
          clientSupportsInlineImages: e.clientSupportsInlineImages,
          clientSupportsPreviewCard: e.clientSupportsPreviewCard,
          clientSupportsSendToUser: e.clientSupportsSendToUser,
          clientSupportsRoutedModelUpdate: e.clientSupportsRoutedModelUpdate,
          canCreateCloudSubagents: e.canCreateCloudSubagents,
          localLoopGateEnabled: e.localLoopGateEnabled,
          maxSteps: 0 === e.maxSteps ? void 0 : e.maxSteps,
          toolRestriction: p(e),
          startedAsNewProject: e.startedAsNewProject,
          firstProjectOnboarding: e.firstProjectOnboarding,
          harness: (0, i.hq)(e.harness)
        };
      }
      function u(e, t) {
        const r = t?.spec;
        if (void 0 === r || void 0 === r.case || "" === r.value) return {
          customSystemPrompt: (0, i.hq)(e)
        };
        switch (r.case) {
          case "replace":
            return {
              customSystemPrompt: r.value
            };
          case "append":
            return {
              systemPromptSpec: t
            };
          default:
            return r;
        }
      }
      class d extends Error {
        constructor(e, t) {
          super(`${e} must be ToolCall field names such as read_tool_call; no tool is named ${t.join(", ")}`), this.name = "AgentHostUnknownToolError";
        }
      }
      function p(e) {
        const t = m("allowedTools", e?.allowedTools ?? []),
          r = m("excludedTools", e?.excludedTools ?? []);
        if (0 !== t.length || 0 !== r.length) return 0 === t.length ? {
          excluded: r
        } : {
          allowed: t,
          excluded: r
        };
      }
      function m(e, t) {
        const r = [],
          s = [];
        for (const e of t) {
          const t = (0, n._Mz)(e);
          void 0 === t ? s.push(e) : r.push(t);
        }
        if (s.length > 0) throw new d(e, s);
        return r;
      }
      const h = "x-blob-encryption-key";
      function f(e) {
        if ((0, s.TU)(e)) return {
          [h]: e
        };
      }
      function g(e) {
        if (void 0 === e) return;
        const t = Object.entries(e).map(([e, t]) => [e.toLowerCase(), t]).filter(([e]) => e !== h);
        return 0 !== t.length ? Object.fromEntries(t) : void 0;
      }
      function y(e, t) {
        return void 0 === e ? t : void 0 === t ? e : {
          ...e,
          ...t
        };
      }
      function w(e) {
        switch (e) {
          case "legacy":
          case "dual":
          case "ref_only":
            return e;
          default:
            return;
        }
      }
      function v(e) {
        const {
          stallAdvisoryTimeoutMs: t,
          stallFailTimeoutMs: r
        } = e;
        if (void 0 !== t || void 0 !== r) return {
          advisoryTimeoutMs: t,
          failTimeoutMs: r
        };
      }
      r.d(t, ["WI", 0, h]);
    },
    29346(e, t, r) {
      "use strict";

      r.d(t, {
        W: () => s,
        l: () => n
      });
      class n {
        constructor() {
          this.items = [], this.head = 0;
        }
        get length() {
          return this.items.length - this.head;
        }
        push(e) {
          this.items.push(e);
        }
        shift() {
          if (this.head >= this.items.length) return;
          const e = this.items[this.head];
          return this.items[this.head] = void 0, this.head++, this.head > 64 && 2 * this.head >= this.items.length && (this.items = this.items.slice(this.head), this.head = 0), e;
        }
      }
      class s {
        constructor() {
          this.queues = new Set(), this.closed = !1;
        }
        get size() {
          return this.queues.size;
        }
        get isClosed() {
          return this.closed;
        }
        add(e) {
          this.queues.add(e);
        }
        delete(e) {
          this.queues.delete(e), this.wake(e);
        }
        forEach(e) {
          for (const t of this.queues) e(t);
        }
        enqueue(e, t) {
          e.events.push(t), this.wake(e);
        }
        wake(e) {
          e.notify?.(), e.notify = void 0;
        }
        wakeAll() {
          for (const e of this.queues) this.wake(e);
        }
        close() {
          this.closed || (this.closed = !0, this.wakeAll());
        }
        async *drain(e, t) {
          const r = t(),
            {
              queue: n
            } = r;
          try {
            const t = r.initial(),
              s = t instanceof Promise ? await t : t;
            for (const e of s) yield e;
            for (; !e.signal.aborted && !this.closed;) {
              const t = n.events.shift();
              void 0 === t ? await this.waitForEvent(e, n) : yield t;
            }
          } finally {
            this.delete(n);
          }
        }
        waitForEvent(e, t) {
          return new Promise(r => {
            if (e.signal.aborted || this.closed || t.events.length > 0) return void r();
            const n = () => {
              t.notify === n && (t.notify = void 0), e.signal.removeEventListener("abort", n), r();
            };
            t.notify = n, e.signal.addEventListener("abort", n, {
              once: !0
            });
          });
        }
      }
    },
    77377(e, t, r) {
      "use strict";

      r.d(t, {
        d: () => s
      });
      const n = "subagent:";
      function s(e) {
        return e.startsWith(n);
      }
      r.d(t, ["w", 0, n]);
    },
    78069(e, t, r) {
      "use strict";

      r.d(t, {
        c3: () => p,
        sJ: () => h,
        vS: () => m
      });
      var n = r(38812),
        s = r(37949),
        o = r(60525),
        i = r(69584),
        a = r(29346),
        c = r(77377),
        l = r(18071);
      const u = (0, s.h)("agent-host:interactions");
      class d extends Error {
        constructor(e) {
          super(e), this.code = "INTERACTION_RESPONSE_INVALID", this.name = "AgentHostInvalidInteractionResponseError";
        }
      }
      function p(e, t) {
        if ("mcpAuthRequestQuery" !== e.query.case || "mcpAuthRequestResponse" !== t.result.case || "approved" !== t.result.value.result.case) return;
        const r = e.query.value.args?.serverIdentifier.trim() ?? "";
        return r.length > 0 ? r : void 0;
      }
      class m {
        constructor(e, t) {
          this.events = e, this.callbacks = t, this.pending = new Map(), this.resolved = new Map(), this.watchers = new a.W(), this.closed = !1, e.setPendingInteractionsSource(() => this.pendingAwaitingInputs());
        }
        async query(e, t, r, n) {
          const s = await this.hold(e, t, {
            case: "interactionQuery",
            value: r
          }, {
            interactionId: n?.interactionId ?? `${t}:${r.id}`,
            requestId: n?.requestId ?? String(r.id)
          });
          if ("responded" !== s.case) throw new Error(`Agent query ${r.id} settled with a ${s.case} answer`);
          return s.value;
        }
        async askHostQuestion(e, t, r, n) {
          if (this.pending.has(n.interactionId) || this.resolved.has(n.interactionId)) throw new Error(`Host question key ${n.interactionId} is already in use`);
          const s = await this.hold(e, t, r, n);
          if ("responded" === s.case) throw new Error(`Host question ${n.interactionId} settled with an agent response`);
          return s;
        }
        respond(e, t) {
          return this.accept(e, {
            case: "responded",
            value: t
          });
        }
        respondToHostQuestion(e, t) {
          return this.accept(e, t);
        }
        async hold(e, t, r, n) {
          if (this.closed) throw new Error("Agent host interaction registry is closed");
          const s = n.interactionId,
            o = this.keyFor(s, r),
            {
              requestId: i
            } = n,
            a = {
              baseInteractionId: s,
              interactionId: o
            },
            c = this.resolved.get(o);
          if (void 0 !== c) {
            if (this.reportKeyReuse(e, r, "replayed", a), "responded" === c.case) return (0, l.VB)(c.answer);
            throw c.error;
          }
          const u = this.pending.get(o);
          if (void 0 !== u) return this.reportKeyReuse(e, r, "joined", a), u.promise;
          o !== s && this.reportKeyReuse(e, r, "reassigned", a);
          const d = Promise.withResolvers(),
            p = this.events.appendTurnAwaitingInput(t, i, o, r);
          this.pending.set(o, {
            eventId: p,
            turnId: t,
            requestId: i,
            question: (0, l.VB)(r),
            promise: d.promise,
            resolve: d.resolve,
            reject: d.reject
          }), this.callbacks?.onAwaitingInputStarted?.(), this.emitState();
          const m = () => {
            this.rejectInteraction(o, "cancelled", f(e.signal.reason));
          };
          e.signal.aborted ? m() : e.signal.addEventListener("abort", m, {
            once: !0
          });
          try {
            return await d.promise;
          } finally {
            e.signal.removeEventListener("abort", m), this.callbacks?.onAwaitingInputEnded?.();
          }
        }
        accept(e, t) {
          const r = this.pending.get(e);
          if (void 0 === r) return this.resolved.has(e) ? o.Ht.ALREADY_RESOLVED : o.Ht.NOT_FOUND;
          const n = function (e, t) {
            switch (e.case) {
              case "interactionQuery":
                return "responded" !== t.case ? `A ${t.case} answer does not answer an agent query` : function (e, t) {
                  if (t.id !== e.id) return `Interaction response ID ${t.id} does not match query ID ${e.id}`;
                  const r = function (e) {
                    const t = e.query.case;
                    if (void 0 === t) return;
                    const r = i.Pd7.fields.list().find(e => e.localName === t);
                    return void 0 !== r ? i.Y5.fields.find(r.no)?.localName : void 0;
                  }(e);
                  if (t.result.case !== r) return `Interaction response ${t.result.case ?? "<empty>"} does not answer a ${e.query.case ?? "<unknown>"} query (expected ${r ?? "<empty>"})`;
                  if (!function (e) {
                    const t = e.result;
                    switch (t.case) {
                      case "askQuestionInteractionResponse":
                      case "createPlanRequestResponse":
                        return void 0 !== t.value.result?.result.case;
                      case "webSearchRequestResponse":
                      case "webFetchRequestResponse":
                      case "switchModeRequestResponse":
                      case "setupVmEnvironmentResult":
                      case "prManagementResult":
                      case "mcpAuthRequestResponse":
                      case "generateImageRequestResponse":
                      case "replaceEnvResult":
                      case "connectScmRequestResponse":
                        return void 0 !== t.value.result.case;
                      case void 0:
                        return !1;
                      default:
                        return t;
                    }
                  }(t)) return `Interaction response ${t.result.case ?? "<empty>"} carries no answer`;
                  return;
                }(e.value, t.value);
              case "execApproval":
                {
                  if ("execApproval" !== t.case) return `A ${t.case} answer does not answer an exec approval`;
                  const r = new Set(e.value.offeredAllowlistEntries),
                    n = t.value.allowlistEntries.filter(e => !r.has(e));
                  return n.length > 0 ? `Always allow names entries the approval did not offer: ${n.join(", ")}` : void 0;
                }
              case "mcpElicitation":
                return "mcpElicitation" !== t.case ? `A ${t.case} answer does not answer an MCP form` : t.value.action === o.M.UNSPECIFIED ? "MCP form answer carries no action" : void 0;
              default:
                return e;
            }
          }(r.question, t);
          if (void 0 !== n) throw new d(n);
          const s = (0, l.VB)(t);
          return this.pending.delete(e), this.resolved.set(e, {
            question: r.question,
            case: "responded",
            answer: s
          }), this.events.appendInteractionResolved(r.turnId, e, s), this.emitState(), r.resolve(s), "interactionQuery" === r.question.case && "responded" === s.case && this.callbacks?.onInteractionResponded?.(r.question.value, s.value), o.Ht.ACCEPTED;
        }
        cancelTurn(e, t, r) {
          const n = f(t),
            s = r?.bubbledReason;
          for (const [t, r] of [...this.pending]) r.turnId === e && (void 0 !== s && (0, c.d)(r.requestId) ? this.rejectInteraction(t, "cancelled", s) : this.rejectInteraction(t, "cancelled", n));
        }
        settleRejectByRequestId(e) {
          const t = "string" == typeof e.reason && e.reason.length > 0 ? e.reason : "Subagent force-backgrounded; cancelling pending bubbled interaction";
          for (const [r, n] of [...this.pending]) n.requestId === e.requestId && this.settleRejectInteraction(r, t);
        }
        watch(e) {
          return this.watchers.drain(e, () => {
            const e = {
              events: new a.l(),
              notify: void 0
            };
            return this.watchers.add(e), {
              queue: e,
              initial: () => this.closed ? [] : [{
                event: {
                  case: "snapshot",
                  value: {
                    interactions: this.snapshot()
                  }
                }
              }]
            };
          });
        }
        close(e = "Agent host interaction registry closed") {
          if (this.closed) return [];
          this.closed = !0;
          const t = new Set();
          for (const [r, n] of this.pending) t.add(n.turnId), this.rejectInteraction(r, "cancelled", f(e));
          return this.watchers.close(), [...t];
        }
        keyFor(e, t) {
          for (let s = 0;; s++) {
            const o = 0 === s ? e : `${e}#${s}`,
              a = this.pending.get(o)?.question ?? this.resolved.get(o)?.question;
            if (void 0 === a || (n = t, "interactionQuery" === (r = a).case && "interactionQuery" === n.case && i.Pd7.equals(new i.Pd7({
              query: r.value.query
            }), new i.Pd7({
              query: n.value.query
            })))) return o;
          }
          var r, n;
        }
        reportKeyReuse(e, t, r, n) {
          const s = function (e) {
              return "interactionQuery" === e.case ? e.value.query.case : e.case;
            }(t) ?? "unknown",
            o = {
              ...n,
              queryCase: s,
              outcome: r
            };
          "reassigned" === r ? u.warn(e, "Interaction key held by a different question; asking under a new key", o) : u.info(e, "Interaction key reused by the same question", o);
          try {
            this.callbacks?.onInteractionKeyReuse?.({
              outcome: r,
              queryCase: s
            });
          } catch (t) {
            u.warn(e, "Interaction key reuse report failed", {
              error: String(t)
            });
          }
        }
        collectPendingEntries() {
          return [...this.pending].map(([e, t]) => ({
            interactionId: e,
            turnId: t.turnId,
            question: t.question
          }));
        }
        cloneSnapshotEntries(e) {
          return e.map(e => ({
            interactionId: e.interactionId,
            turnId: e.turnId,
            question: (0, l.VB)(e.question)
          }));
        }
        snapshot() {
          return this.cloneSnapshotEntries(this.collectPendingEntries());
        }
        pendingAwaitingInputs() {
          return [...this.pending].map(([e, t]) => ({
            eventId: t.eventId,
            turnId: t.turnId,
            requestId: t.requestId,
            interactionId: e,
            question: (0, l.VB)(t.question)
          }));
        }
        emitState() {
          if (this.closed || 0 === this.watchers.size) return;
          const e = this.collectPendingEntries();
          this.watchers.forEach(t => {
            t.events.push({
              event: {
                case: "state",
                value: {
                  interactions: this.cloneSnapshotEntries(e)
                }
              }
            }), this.watchers.wake(t);
          });
        }
        settleRejectInteraction(e, t) {
          const r = this.pending.get(e);
          if (void 0 === r) return;
          const s = function (e, t) {
            if ("interactionQuery" !== e.case) return h(e, t);
            const r = (0, n.oF)(e.value, t);
            return void 0 === r ? void 0 : {
              case: "responded",
              value: r
            };
          }(r.question, t);
          void 0 === s ? this.rejectInteraction(e, "cancelled", new Error(t)) : this.accept(e, s);
        }
        rejectInteraction(e, t, r) {
          const n = this.pending.get(e);
          void 0 !== n && (this.pending.delete(e), this.resolved.set(e, {
            question: n.question,
            case: t,
            error: r
          }), "cancelled" === t ? this.events.appendInteractionResolved(n.turnId, e, {
            case: "cancelled",
            value: {
              reason: r.message
            }
          }) : this.events.appendInteractionResolved(n.turnId, e, {
            case: "failed",
            value: {
              error: r.message
            }
          }), this.emitState(), n.reject(r));
        }
      }
      function h(e, t) {
        switch (e.case) {
          case "execApproval":
            return {
              case: "execApproval",
              value: new o.k2({
                approved: !1,
                reason: t
              })
            };
          case "mcpElicitation":
            return {
              case: "mcpElicitation",
              value: new o.vG({
                action: o.M.CANCEL
              })
            };
          default:
            return e;
        }
      }
      function f(e) {
        return e instanceof Error ? e : new Error("string" == typeof e && e.length > 0 ? e : "Agent host interaction was cancelled");
      }
      r.d(t, ["zv", 0, "agent_host.interaction.key_reuse"]);
    }