var RXi,
  Ybo,
  iuh,
  ruh,
  suh,
  MXi,
  Xbo,
  ouh,
  auh,
  cuh,
  luh,
  uuh,
  duh,
  huh,
  puh,
  muh = W({
    "stall-detector.ts"() {
      "use strict";

      I(), Np(), Mhe(), Euh(), RXi = $q("@anysphere/agent-client:stall-detector"), Ybo = 1e4, iuh = 3 * Ybo, ruh = 2 * Ybo, suh = 4294967295, MXi = e => typeof e == "number" && Number.isFinite(e) ? e : void 0, Xbo = "nal", ouh = {
        nal: "[NAL client stall detector]",
        local_loop: "[local-loop client stall detector]",
        module: "[module client stall detector]"
      }, auh = Ete("agent_client.stream.stall.count", {
        description: "Number of bidirectional stream stalls detected",
        labelNames: ["activity_type", "message_type", "loop"]
      }), cuh = O2("agent_client.stream.stall.duration_ms", {
        description: "Duration of stream stalls in milliseconds",
        labelNames: ["activity_type", "loop"]
      }), luh = Ete("agent_client.stream.did_stall", {
        description: "Number of streams that experienced at least one stall",
        labelNames: ["loop"]
      }), uuh = Ete("agent_client.stream.total", {
        description: "Total number of streams monitored",
        labelNames: ["loop"]
      }), duh = 10, huh = class {
        constructor() {
          this.handlers = new Map();
        }
        track(e, t) {
          return this.handlers.set(e, {
            name: e,
            state: "started",
            startedAt: Date.now()
          }), t.then(n => {
            const i = this.handlers.get(e);
            return i && (i.state = "completed", i.endedAt = Date.now()), n;
          }).catch(n => {
            const i = this.handlers.get(e);
            throw i && (i.state = "errored", i.endedAt = Date.now(), i.error = n instanceof Error ? n.message : String(n)), n;
          });
        }
        getHandlerStates() {
          const e = Date.now(),
            t = {};
          for (const [n, i] of this.handlers) t[n] = {
            state: i.state,
            durationMs: (i.endedAt ?? e) - i.startedAt,
            error: i.error
          };
          return t;
        }
      }, puh = class {
        constructor(e, t, n) {
          this.lastActivityTime = Date.now(), this.lastMeaningfulActivityTime = Date.now(), this.hasLogged = !1, this.hasLoggedAdvisory = !1, this.hasLoggedHeartbeatOnly = !1, this.hasEverStalled = !1, this.paused = !1, this.disposed = !1, this.activityHistory = [], this.ctx = e, typeof t == "number" ? (this.thresholdMs = t, this.advisoryThresholdMs = void 0, this.heartbeatOnlyThresholdMs = t * 3, this.onStall = n, this.onStallCallback = void 0, this.handlerTracker = void 0, this.loop = Xbo) : (this.thresholdMs = t.thresholdMs, this.advisoryThresholdMs = t.advisoryThresholdMs, this.heartbeatOnlyThresholdMs = t.heartbeatOnlyThresholdMs ?? t.thresholdMs * 3, this.onStall = t.onStall, this.onStallCallback = t.onStallCallback, this.handlerTracker = t.handlerTracker, this.loop = t.loop ?? Xbo), this.logPrefix = ouh[this.loop], this.startTimer(), this.startAdvisoryTimer(), this.startHeartbeatOnlyTimer(), uuh.increment(this.ctx, 1, {
            loop: this.loop
          }), this.onCtxSignalAbort = () => {
            this.trackActivity("ctx.signal", "abort"), this.abortedAt = Date.now(), this.emitLifecycleLog(`${this.logPrefix} Stream aborted while stall detector active`, "aborted");
          }, e.signal.addEventListener("abort", this.onCtxSignalAbort);
        }
        trackActivity(e, t) {
          const n = {
            type: e,
            messageType: t
          };
          this.lastActivity = n, e === "inbound_message" ? this.lastInboundMessage = n : e === "outbound_write" && (this.lastOutboundMessage = n);
          const i = this.activityHistory.at(-1);
          i?.type === e && i.messageType === t ? i.repeat = (i.repeat ?? 1) + 1 : (this.activityHistory.push(n), this.activityHistory.length > duh && this.activityHistory.shift());
        }
        reset(e = "inbound_message", t, n = !0) {
          if (this.trackActivity(e, t), e === "inbound_message") {
            const i = this.hasLogged,
              r = this.hasLoggedAdvisory,
              s = this.hasLoggedHeartbeatOnly;
            i && (this.hasLogged = !1, this.emitLogAndMetric()), s && n && (this.hasLoggedHeartbeatOnly = !1), r && (this.hasLoggedAdvisory = !1), this.lastActivityTime = Date.now(), n && (this.lastMeaningfulActivityTime = Date.now()), this.timer === void 0 && this.startTimer(), this.advisoryTimer === void 0 && this.startAdvisoryTimer(), n && this.heartbeatOnlyTimer === void 0 && this.startHeartbeatOnlyTimer();
          }
        }
        onStreamEnded() {
          this.trackActivity("stream", "ended"), this.streamEndedAt = Date.now();
        }
        onClientSentHeartbeat() {
          this.lastClientSentHeartbeatAt = Date.now();
        }
        onServerSentHeartbeat() {
          this.lastServerSentHeartbeatAt = Date.now();
        }
        setPaused(e) {
          if (!(this.disposed || e === this.paused) && (this.paused = e, !e)) {
            const t = Date.now();
            this.lastActivityTime = t, this.lastMeaningfulActivityTime = t, this.timer === void 0 && this.startTimer(), this.advisoryTimer === void 0 && this.startAdvisoryTimer(), this.heartbeatOnlyTimer === void 0 && this.startHeartbeatOnlyTimer();
          }
        }
        startTimer() {
          if (this.disposed || this.thresholdMs <= 0 || this.timer !== void 0) return;
          const e = () => {
            if (this.paused) {
              this.timer = setTimeout(e, this.thresholdMs);
              return;
            }
            const t = this.thresholdMs - (Date.now() - this.lastActivityTime);
            if (t <= 0) {
              this.timer = void 0, this.onStallDetected("no_activity");
              return;
            }
            this.timer = setTimeout(e, t);
          };
          this.timer = setTimeout(e, this.thresholdMs);
        }
        startAdvisoryTimer() {
          if (this.disposed || this.advisoryThresholdMs === void 0 || this.advisoryThresholdMs <= 0 || this.advisoryTimer !== void 0) return;
          const e = this.advisoryThresholdMs,
            t = () => {
              if (this.paused) {
                this.advisoryTimer = setTimeout(t, e);
                return;
              }
              const n = e - (Date.now() - this.lastActivityTime);
              if (n <= 0) {
                this.advisoryTimer = void 0, this.onAdvisoryDetected();
                return;
              }
              this.advisoryTimer = setTimeout(t, n);
            };
          this.advisoryTimer = setTimeout(t, e);
        }
        startHeartbeatOnlyTimer() {
          if (this.disposed || this.thresholdMs <= 0 || this.heartbeatOnlyThresholdMs <= 0 || this.heartbeatOnlyTimer !== void 0) return;
          const e = () => {
            if (this.paused) {
              this.heartbeatOnlyTimer = setTimeout(e, this.heartbeatOnlyThresholdMs);
              return;
            }
            const t = this.heartbeatOnlyThresholdMs - (Date.now() - this.lastMeaningfulActivityTime);
            if (t <= 0) {
              this.heartbeatOnlyTimer = void 0, this.onStallDetected("heartbeat_only");
              return;
            }
            this.heartbeatOnlyTimer = setTimeout(e, t);
          };
          this.heartbeatOnlyTimer = setTimeout(e, this.heartbeatOnlyThresholdMs);
        }
        buildLogMetadata(e) {
          const t = this.ctx.get(PXi),
            n = {
              ...e
            };
          t?.modelDetails?.displayName && (n.model_name = t.modelDetails.displayName), this.abortedAt && (n.aborted_ago_ms = Date.now() - this.abortedAt), this.disposedAt && (n.disposed_ago_ms = Date.now() - this.disposedAt), this.lastClientSentHeartbeatAt && (n.last_client_sent_heartbeat_ago_ms = Date.now() - this.lastClientSentHeartbeatAt), this.lastServerSentHeartbeatAt && (n.last_server_sent_heartbeat_ago_ms = Date.now() - this.lastServerSentHeartbeatAt), this.streamEndedAt && (n.stream_ended_ago_ms = Date.now() - this.streamEndedAt), this.lastInboundMessage && (n.last_inbound_message_type = this.lastInboundMessage.messageType), this.lastOutboundMessage && (n.last_outbound_message_type = this.lastOutboundMessage.messageType);
          const i = [];
          let r;
          for (let s = this.activityHistory.length - 1; s >= 0; s--) {
            const {
              type: o,
              messageType: a,
              repeat: c
            } = this.activityHistory[s];
            r !== o && (r ? i.push(`[${o}]`) : i.push(`[${o}] (MOST RECENT)`), r = o), i.push(`${a}${c ? ` (x${c})` : ""}`);
          }
          return n.activities = i.join(`
`), {
            reqId: t?.requestId,
            loop: this.loop,
            stall: n
          };
        }
        onAdvisoryDetected() {
          if (this.hasLogged || this.hasLoggedAdvisory || this.advisoryThresholdMs === void 0 || this.advisoryThresholdMs <= 0) return;
          const t = Date.now() - this.lastActivityTime;
          t < this.advisoryThresholdMs || (this.hasLoggedAdvisory = !0, this.reportAdvisory(t, this.advisoryThresholdMs));
        }
        reportAdvisory(e, t) {
          try {
            const n = this.buildLogMetadata({
              duration_ms: e,
              threshold_ms: t,
              stall_type: "advisory_no_activity"
            });
            RXi.warn(this.ctx, `${this.logPrefix} Advisory stall detected - no activity for advisory threshold period`, n);
          } catch (n) {
            console.error("Error logging advisory stall:", n);
          }
        }
        onStallDetected(e) {
          if (e === "heartbeat_only") {
            const i = Date.now(),
              r = i - this.lastActivityTime,
              s = i - this.lastMeaningfulActivityTime;
            if (r < this.thresholdMs && s >= this.heartbeatOnlyThresholdMs) {
              if (this.hasLoggedHeartbeatOnly) return;
              this.hasLoggedHeartbeatOnly = !0, this.reportStall(e, s);
            }
            return;
          }
          if (this.hasLogged) return;
          this.hasLogged = !0, this.hasLoggedAdvisory = !0;
          const n = Date.now() - this.lastActivityTime;
          this.reportStall(e, n);
        }
        reportStall(e, t) {
          const n = this.lastActivity,
            i = this.lastInboundMessage,
            r = this.lastOutboundMessage,
            s = this.ctx.get(PXi);
          try {
            const o = this.buildLogMetadata({
                duration_ms: t,
                threshold_ms: e === "heartbeat_only" ? this.heartbeatOnlyThresholdMs : this.thresholdMs,
                stall_type: e
              }),
              a = e === "heartbeat_only" ? `${this.logPrefix} Stream receiving heartbeats only - no meaningful data for threshold period` : `${this.logPrefix} Bidirectional stream stall detected - no activity for threshold period`;
            if (RXi.warn(this.ctx, a, o), auh.increment(this.ctx, 1, {
              activity_type: n?.type ?? "unknown",
              message_type: n?.messageType ?? "unknown",
              loop: this.loop
            }), this.hasEverStalled || (this.hasEverStalled = !0, luh.increment(this.ctx, 1, {
              loop: this.loop
            })), this.onStallCallback) {
              const c = Date.now(),
                l = {
                  type: e,
                  lastActivityAgoMs: c - this.lastActivityTime,
                  lastMeaningfulActivityAgoMs: c - this.lastMeaningfulActivityTime,
                  lastActivityType: n?.messageType,
                  lastInboundMessageType: i?.messageType,
                  lastOutboundMessageType: r?.messageType,
                  requestId: s?.requestId,
                  modelName: s?.modelDetails?.displayName,
                  streamEnded: this.streamEndedAt !== void 0,
                  aborted: this.abortedAt !== void 0,
                  lastServerHeartbeatAgoMs: this.lastServerSentHeartbeatAt ? c - this.lastServerSentHeartbeatAt : void 0,
                  lastClientHeartbeatAgoMs: this.lastClientSentHeartbeatAt ? c - this.lastClientSentHeartbeatAt : void 0,
                  thresholdMs: e === "heartbeat_only" ? this.heartbeatOnlyThresholdMs : this.thresholdMs,
                  handlers: this.handlerTracker?.getHandlerStates(),
                  loop: this.loop
                };
              try {
                this.onStallCallback(l);
              } catch (u) {
                console.error("Error in stall callback:", u);
              }
            }
          } catch (o) {
            console.error("Error in stall detection:", o);
          }
          try {
            this.onStall?.();
          } catch (o) {
            console.error("Error in onStall callback:", o);
          }
        }
        emitLifecycleLog(e, t) {
          const n = Date.now() - this.lastActivityTime;
          try {
            const i = this.buildLogMetadata({
              duration_ms: n,
              event_type: t
            });
            RXi.info(this.ctx, e, i);
          } catch (i) {
            console.error("Error logging stream lifecycle:", i);
          }
        }
        emitLogAndMetric() {
          const e = Date.now() - this.lastActivityTime;
          this.emitLifecycleLog(`${this.logPrefix} Stream activity resumed after stall`, "recovered"), cuh.histogram(this.ctx, e, {
            activity_type: this.lastActivity?.type ?? "unknown",
            loop: this.loop
          });
        }
        [Symbol.dispose]() {
          this.disposed = !0, this.paused = !1, this.timer !== void 0 && (clearTimeout(this.timer), this.timer = void 0), this.advisoryTimer !== void 0 && (clearTimeout(this.advisoryTimer), this.advisoryTimer = void 0), this.heartbeatOnlyTimer !== void 0 && (clearTimeout(this.heartbeatOnlyTimer), this.heartbeatOnlyTimer = void 0), this.ctx.signal.removeEventListener("abort", this.onCtxSignalAbort), this.trackActivity("disposed", "disposed"), this.disposedAt = Date.now(), this.emitLifecycleLog(`${this.logPrefix} Stream stall detector disposed`, "disposed");
        }
      };
    }
  });
function guh(e, t) {
  return e.with(Qbo, t);
}
function Zbo(e) {
  return e?.get(Qbo);
}
function Ir_(e, t) {
  return {
    [Symbol.asyncIterator]() {
      const n = e[Symbol.asyncIterator]();
      let i = !1;
      const r = {
        next: () => (i || (i = !0, t()), n.next())
      };
      return n.return !== void 0 && (r.return = s => n.return(s)), n.throw !== void 0 && (r.throw = s => n.throw(s)), r;
    }
  };
}
var fuh,
  Qbo,
  vuh = W({
    "transport-timings.ts"() {
      "use strict";

      I(), Np(), fuh = class {
        constructor() {
          this._runCount = 0, this._liveRun = 0;
        }
        get firstTransportRunStartedAt() {
          return this._firstTransportRunStartedAt;
        }
        get transportRunStartedAt() {
          return this._transportRunStartedAt;
        }
        get firstRequestSentAt() {
          return this._firstRequestSentAt;
        }
        get authReadyWaitMs() {
          return this._authReadyWaitMs;
        }
        get headerInjectionMs() {
          return this._headerInjectionMs;
        }
        get headerInjectionTimedOut() {
          return this._headerInjectionTimedOut;
        }
        startTransportRun(e = performance.now()) {
          const t = ++this._runCount;
          this._firstTransportRunStartedAt ??= e, this._firstRequestSentAt === void 0 && (this._liveRun = t, this._transportRunStartedAt = e, this._authReadyWaitMs = void 0, this._headerInjectionMs = void 0, this._headerInjectionTimedOut = void 0);
          const n = () => t === this._liveRun;
          return {
            startTransportRun: i => this.startTransportRun(i),
            markFirstRequestSent: i => {
              n() && this.markFirstRequestSent(i);
            },
            reportAuthReadyWait: i => {
              n() && this.reportAuthReadyWait(i);
            },
            reportHeaderInjection: (i, r) => {
              n() && this.reportHeaderInjection(i, r);
            }
          };
        }
        markFirstRequestSent(e = performance.now()) {
          this._firstRequestSentAt ??= e;
        }
        reportAuthReadyWait(e) {
          this._authReadyWaitMs ??= e;
        }
        reportHeaderInjection(e, t) {
          this._headerInjectionMs === void 0 && (this._headerInjectionMs = e, this._headerInjectionTimedOut = t);
        }
      }, Qbo = b8(Symbol("agentTransportTimingRecorder"), void 0);
    }
  });
async function xr_(e, t) {
  await new Promise((n, i) => {
    if (t?.aborted) {
      i(new vb("Cancelled during backoff"));
      return;
    }
    const r = setTimeout(() => {
      t?.removeEventListener("abort", s), n();
    }, e);
    function s() {
      clearTimeout(r), i(new vb("Cancelled during backoff"));
    }
    t?.addEventListener("abort", s, {
      once: !0
    });
  });
}
function Ar_(e, t, n) {
  const r = n ?? Math.min((t ? _uh : RVt) * 2 ** e, DXi),
    s = n === void 0 ? r * .2 * Math.random() : 0;
  return r + s;
}
function Rr_(e, t) {
  const n = Math.min(buh, e * 3);
  return t ?? RVt + (n - RVt) * Math.random();
}
function Mr_(e, t) {
  if (t === void 0 || t <= e) return e;
  const n = Math.min(t, DXi),
    i = Math.min(n + n * .2 * Math.random(), DXi);
  return Math.max(e, i);
}
function Dr_(e) {
  const {
    connectCode: t,
    connectCodeName: n,
    ...i
  } = e;
  return n === void 0 ? i : {
    ...i,
    connectCode: n
  };
}
async function Pr_(e) {
  const {
      ctx: t,
      checkpointHandler: n,
      runOptions: i,
      requestId: r,
      hooks: s,
      cancellation: o
    } = e,
    a = e.originalRequestId ?? r;
  let c = RVt;
  const l = async (O, F, H, B) => {
    if (H || (c = RVt), e.backoff !== void 0) {
      await e.backoff(O, F, B.retryAfterMs);
      return;
    }
    const G = H ? Rr_(c, i.fixedRetryDelayMs) : Ar_(O, i.isRunningInTest, i.fixedRetryDelayMs),
      j = Mr_(G, B.retryAfterMs);
    j !== G && e.logging && Uhe.info(t, `[${e.logging.tag}] Waiting for Retry-After`, {
      attempt: O,
      retryAfterMs: B.retryAfterMs,
      computedDelayMs: G,
      selectedDelayMs: j,
      endlessRetries: H
    }), H && (c = G, e.logging && Uhe.info(t, `[${e.logging.tag}] Endless retry delay selected`, {
      selectedDelayMs: j,
      attempt: O,
      retryCategory: B.countAsServerError ? "server" : "transport",
      endlessRetries: H
    })), await xr_(j, F);
  };
  let u = e.state,
    h = e.action,
    p = 0,
    g = r,
    f = 0,
    v = 0,
    b,
    y,
    w = !1,
    E = 0,
    x,
    A = !1;
  const M = () => {
      w && (i.onConnectionStateChange?.({
        state: "connected"
      }), w = !1);
    },
    D = () => {
      A = !0, M();
    },
    L = O => ({
      handleCheckpoint: async (F, H, B) => {
        O === p && (A = !0), await n.handleCheckpoint(F, H, B), O === p && (b = H, y = B?.resumeEligibility ?? "eligible", M());
      },
      getLatestCheckpoint: () => n.getLatestCheckpoint()
    });
  for (;;) {
    if (t.canceled || (b = void 0, y = void 0, A = !1, s.beginAttempt?.({
      attempt: p,
      originalRequestId: a
    }), p > 0 ? (g = Yzd(), await i.onRetryStarting?.(p, {
      actionCase: h.action.case,
      conversationState: u,
      isResume: h.action.case === "resumeAction",
      attemptRequestId: g
    }), e.logging && Uhe.info(t, `[${e.logging.tag}] Retrying attempt ${p}`, {
      attempt: p,
      actionCase: h.action.case,
      requestId: g,
      originalRequestId: a
    }), h.action.case === "resumeAction" && (await i.onRetryResuming?.({
      checkpointState: u,
      nextAttempt: p,
      reason: "resume_action"
    }), e.logging && Uhe.info(t, `[${e.logging.tag}] Resuming from checkpoint`, {
      nextAttempt: p,
      reason: "resume_action"
    }))) : (e.logging && Uhe.info(t, `[${e.logging.tag}] Initial request`, {
      attempt: p,
      actionCase: h.action.case,
      requestId: g
    }), e.notifyInitialResume === !0 && h.action.case === "resumeAction" && (await i.onRetryResuming?.({
      checkpointState: u,
      nextAttempt: p,
      reason: "resume_action"
    }), e.logging && Uhe.info(t, `[${e.logging.tag}] Resuming from checkpoint`, {
      nextAttempt: p,
      reason: "resume_action"
    }))), t.canceled)) throw o.toCancelledError(void 0, g);
    try {
      await s.runAttempt({
        state: u,
        action: h,
        checkpointHandler: L(p),
        attempt: p,
        attemptRequestId: g,
        notifyConnected: M,
        notifyApplicationProgress: D
      }), M(), e.logging && Uhe.info(t, `[${e.logging.tag}] Request successful`, {
        attempt: p,
        actionCase: h.action.case,
        requestId: g,
        originalRequestId: a
      });
      return;
    } catch (O) {
      if (o.shortCircuit?.(O) === !0) throw o.toCancelledError(O, g);
      const F = i.endlessRetries?.() === !0,
        H = e.nowMs?.() ?? Date.now(),
        B = x === void 0 ? void 0 : H - x;
      let G = s.classify(O, {
        attempt: p,
        attemptRequestId: g,
        originalRequestId: a,
        serverErrorRetries: f,
        transportErrorRetries: v,
        stallRetryElapsedMs: B,
        endlessRetries: F
      });
      G.action === "retry" && (b !== void 0 ? E = 0 : h.action.case === "resumeAction" && A && (E++, E >= yuh && (e.logging && Uhe.warn(t, `[${e.logging.tag}] Resume attempts are streaming but not producing checkpoints; stopping automatic resume`, {
        noProgressResumeFailures: E,
        attempt: p,
        requestId: g,
        originalRequestId: a,
        errorName: O instanceof Error ? O.name : typeof O
      }), G = {
        action: "throw",
        error: new HM("Agent turn stopped after repeated resume attempts made no progress", {
          cause: O instanceof Error ? O : void 0,
          requestId: g,
          displayInfo: {
            title: "Agent stopped retrying",
            detail: "The connection was interrupted repeatedly without saving progress, so the agent stopped to avoid repeating the same work. Retry to continue from the last saved state.",
            isRetryable: !0
          }
        }),
        transportFailureKind: G.transportFailureKind
      })));
      const j = {
          ...(G.transportFailureKind === void 0 ? {} : {
            transportFailureKind: G.transportFailureKind
          }),
          ...(e.loop === void 0 ? {} : {
            loop: e.loop
          })
        },
        q = e.logging?.diagnostics?.(O);
      if (e.logging) {
        const Y = G.action === "retry" ? `RETRY (countAsServerError=${G.countAsServerError}, countAsTransportError=${G.countAsTransportError})` : `THROW ${G.error.kind}`;
        Uhe.warn(t, `[AGENT_ERROR_DIAGNOSTICS] requestId=${g} originalRequestId=${a} decision=${Y}`, {
          decision: Y,
          willRetry: G.action === "retry",
          enableAgentRetries: i.enableAgentRetries ?? !1,
          endlessRetries: F,
          isRunningInTest: i.isRunningInTest ?? !1,
          serverErrorRetries: f,
          transportErrorRetries: v,
          attempt: p,
          requestId: g,
          originalRequestId: a,
          ...j,
          ...q
        });
      }
      if (G.action === "throw") {
        if (p === 0) {
          const Y = {
            attempt: 0,
            actionCase: h.action.case,
            error: G.error,
            requestId: g,
            originalRequestId: a,
            enableAgentRetries: i.enableAgentRetries === !0,
            endlessRetries: F,
            stallAborted: !1,
            abortSources: []
          };
          try {
            await i.onErrorNotRetried?.(s.buildNonRetriedErrorInfo?.(Y) ?? Y);
          } catch (Z) {
            e.logging && Uhe.warn(t, `[${e.logging.tag}] onErrorNotRetried callback failed`, {
              error: String(Z),
              requestId: g,
              originalRequestId: a
            });
          }
        }
        throw e.logging && Uhe.warn(t, `[${e.logging.tag}] Error not retryable`, {
          ...j,
          ...q,
          attempt: p,
          actionCase: h.action.case,
          requestId: g,
          originalRequestId: a,
          errorName: G.error.name,
          ...(e.logging.includeErrorObjects === !0 ? {
            error: G.error
          } : {}),
          serverErrorRetries: f,
          transportErrorRetries: v
        }), G.error;
      }
      const z = p + 1;
      if (y === "ineligible_terminal_turn") {
        e.logging && Uhe.warn(t, `[${e.logging.tag}] Terminal checkpoint received before retryable error; completing without automatic resume`, {
          errorName: O instanceof Error ? O.name : typeof O,
          errorMessage: O instanceof Error ? O.message : String(O)
        });
        return;
      }
      i.onConnectionStateChange?.({
        state: "reconnecting",
        attempt: z,
        trigger: {
          ...j,
          ...(s.reconnectTrigger?.(O, G, {
            originalRequestId: a,
            failedAttemptRequestId: g,
            nextAttempt: z
          }) ?? {
            originatingRequestId: a,
            attemptRequestId: g
          })
        }
      }), w = !0, G.countAsServerError && f++, G.countAsTransportError && v++, G.stall === !0 ? x ??= H : x = void 0, p = z, b !== void 0 && (u = b, h = new T1({
        action: {
          case: "resumeAction",
          value: new NGt()
        }
      })), s.onRetryCommitted?.(), await l(p, t.signal, F, G);
    }
  }
}
var Uhe,
  RVt,
  _uh,
  DXi,
  buh,
  yuh,
  Jbo = W({
    "turn-runner.ts"() {
      "use strict";

      I(), Np(), Il(), Md(), AVt(), Uhe = $q("@anysphere/agent-client:turn-runner"), RVt = 1e3, _uh = 100, DXi = 6e4, buh = 300 * 1e3, yuh = 2;
    }
  });
async function Suh({
  ctx: e,
  action: t,
  resources: n,
  blobStore: i,
  options: r,
  source: s,
  transportMode: o,
  notifyBytes: a
}) {
  try {
    const c = await cr_({
      ctx: e,
      action: t,
      resources: n,
      blobStore: i,
      mode: o ?? r.requestContextBlobTransportMode ?? "legacy",
      maxBlobBytes: r.requestContextBlobMaxBytes ?? g0t,
      maxInlineDynamicBytes: r.requestContextDynamicInlineMaxBytes ?? O3n,
      notesSessionId: r.conversationId
    });
    if (a === !0) {
      const l = ur_({
        prepared: c,
        parts: t.requestContextParts
      });
      l !== void 0 && r.onRequestContextBytes?.(l);
    }
  } catch (c) {
    t.requestContextParts = void 0, Cuh.warn(e, "Failed to prepare request context blob; using legacy fallback", {
      actionCase: t.action.case,
      errorName: c instanceof Error ? c.name : typeof c,
      source: s
    });
  }
}
function Lr_(e, t, n, i, r, s, o, a) {
  const c = KFn(),
    l = KFn(),
    u = KFn(),
    h = KFn();
  let p = !1,
    g = !1;
  async function f() {
    let v = !1,
      b = !1,
      y,
      w;
    try {
      for await (const E of t) {
        if (E.ttftBreakdown !== void 0) {
          const A = E.ttftBreakdown;
          try {
            a?.({
              serverFirstTokenMs: A.serverFirstTokenMs,
              preStreamSetupMs: A.preStreamSetupMs,
              waitForFirstEventMs: A.waitForFirstEventMs,
              providerTtftMs: A.providerTtftMs,
              slowPoolWaitMs: A.slowPoolWaitMs,
              ...(A.clientPrepMs === void 0 ? {} : {
                clientPrepMs: A.clientPrepMs
              }),
              clock: A.clientClock ? "client" : "server"
            });
          } catch (M) {
            Abe.warn(e, "onTtftBreakdown callback failed", {
              error: String(M)
            });
          }
        }
        const x = E.message.case === "interactionUpdate" && E.message.value.message.case === "heartbeat";
        if (p || (p = !0, i(x)), x) n.onServerSentHeartbeat(), n.reset("inbound_message", "heartbeat");else {
          if (!g) {
            g = !0;
            try {
              o?.();
            } catch (A) {
              Abe.warn(e, "onFirstNonHeartbeatMessage callback failed", {
                error: String(A)
              });
            }
          }
          n.reset("inbound_message", eyo(E));
        }
        if (E.message.case === "interactionUpdate" && E.message.value.message.case === "turnEnded" && (v = !0), (E.message.case === "interactionUpdate" || E.message.case === "interactionQuery") && (await c.write(E.message).catch(() => {})), (E.message.case === "execServerMessage" || E.message.case === "execServerControlMessage") && (await l.write(E.message.value)), E.message.case === "conversationCheckpointUpdate") {
          const A = v ? "ineligible_terminal_turn" : "eligible";
          A === "ineligible_terminal_turn" && (b = !0), await u.write({
            checkpoint: E.message.value,
            metadata: {
              resumeEligibility: A
            }
          });
        }
        E.message.case === "kvServerMessage" && (await h.write(E.message.value));
      }
      n.onStreamEnded();
    } catch (E) {
      y = E;
    } finally {
      if (w = y, v && b && y !== void 0 && !r?.aborted && !s?.aborted && Zi_(y) && (Abe.debug(e, "Ignoring transport close after terminal agent stream", {
        caughtError: y instanceof Error ? `${y.name}: ${y.message}` : String(y)
      }), n.onStreamEnded(), w = void 0), !v && !r?.aborted && !s?.aborted) {
        const A = "Stream ended without turnEnded \u2014 connection likely dropped mid-stream";
        y === void 0 ? (Abe.warn(e, A), w = new HM(A, {
          isTransport: !0
        })) : y instanceof Error && y.message === "[aborted] aborted" ? (Abe.warn(e, `${A}; retrying caught [aborted] aborted error`), w = new HM(A, {
          cause: y,
          isTransport: !0
        })) : Abe.warn(e, `${A}; caught non-retriable stream error, rethrowing as-is`, {
          caughtError: y instanceof Error ? `${y.name}: ${y.message}` : String(y)
        });
      } else if (!v && !r?.aborted) {
        const A = `Stream ended without turnEnded, abort signals: signal.aborted=${r?.aborted}, parentSignal.aborted=${s?.aborted}; firstMessageFired=${p}`;
        Abe.warn(e, A);
      }
      c.close(), l.close(), u.close(), h.close();
    }
    if (w !== void 0) throw w;
  }
  return {
    interactionStream: c,
    execStream: l,
    checkpointStream: u,
    kvStream: h,
    done: f()
  };
}
async function Nr_(e, t, n) {
  for await (const i of t) switch (i.event.case) {
    case "stdout":
      await n.sendUpdate(e, vXi.shellOutputDelta({
        case: "stdout",
        value: new WUi({
          data: i.event.value.data
        })
      }));
      break;
    case "stderr":
      await n.sendUpdate(e, vXi.shellOutputDelta({
        case: "stderr",
        value: new GUi({
          data: i.event.value.data
        })
      }));
      break;
    case "exit":
      await n.sendUpdate(e, vXi.shellOutputDelta({
        case: "exit",
        value: new jUi({
          code: i.event.value.code,
          aborted: i.event.value.aborted
        })
      }));
      break;
  }
}
function Or_(e, t, n) {
  return {
    sendUpdate: async (i, r) => {
      if (t !== n()) {
        r.message?.case === "toolCallCompleted" && Abe.warn(i, "nal.await_stall.stale_completion_dropped", {
          attemptGen: t,
          currentGen: n()
        });
        return;
      }
      return e.sendUpdate(i, r);
    },
    query: async (i, r) => {
      if (t !== n()) throw new vb("Stale query from previous attempt");
      return e.query(i, r);
    },
    enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork ? i => e.enqueuePostTurnEndedWork(i) : void 0,
    flushPostTurnEndedWork: e.flushPostTurnEndedWork ? i => e.flushPostTurnEndedWork(i) : void 0
  };
}
function Fr_(e) {
  if (!(e === null || typeof e != "object" || !("cause" in e))) return e.cause;
}
function Br_(e) {
  if (e === null || typeof e != "object" || !("code" in e)) return;
  const t = e.code;
  return typeof t == "string" || typeof t == "number" ? t : void 0;
}
function kuh(e) {
  return e instanceof Error ? e.name : void 0;
}
function Ur_(e) {
  const t = {
      errorName: kuh(e)
    },
    n = clh(e);
  if (n === void 0) return t;
  const i = Fr_(n),
    r = Br_(i),
    s = kuh(i);
  return {
    ...t,
    underlyingConnectError: {
      code: n.code,
      codeName: ps[n.code],
      cause: r !== void 0 || s !== void 0 ? {
        code: r,
        name: s
      } : void 0
    }
  };
}