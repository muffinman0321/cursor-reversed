var Uis,
  Ltl,
  Xnf,
  Qnf,
  Znf,
  jis,
  Otl,
  Jnf,
  eif,
  tif,
  nif,
  iif,
  rif,
  sif,
  oif,
  aif = L({
    "stall-detector.ts"() {
      "use strict";

      E(), Ef(), SCe(), bif(), Uis = sie("@anysphere/agent-client:stall-detector"), Ltl = 1e4, Xnf = 3 * Ltl, Qnf = 2 * Ltl, Znf = 4294967295, jis = t => typeof t == "number" && Number.isFinite(t) ? t : void 0, Otl = "nal", Jnf = {
        nal: "[NAL client stall detector]",
        local_loop: "[local-loop client stall detector]",
        module: "[module client stall detector]"
      }, eif = ype("agent_client.stream.stall.count", {
        description: "Number of bidirectional stream stalls detected",
        labelNames: ["activity_type", "message_type", "loop"]
      }), tif = O4("agent_client.stream.stall.duration_ms", {
        description: "Duration of stream stalls in milliseconds",
        labelNames: ["activity_type", "loop"]
      }), nif = ype("agent_client.stream.did_stall", {
        description: "Number of streams that experienced at least one stall",
        labelNames: ["loop"]
      }), iif = ype("agent_client.stream.total", {
        description: "Total number of streams monitored",
        labelNames: ["loop"]
      }), rif = 10, sif = class {
        constructor() {
          this.handlers = new Map();
        }
        track(t, e) {
          return this.handlers.set(t, {
            name: t,
            state: "started",
            startedAt: Date.now()
          }), e.then(n => {
            const i = this.handlers.get(t);
            return i && (i.state = "completed", i.endedAt = Date.now()), n;
          }).catch(n => {
            const i = this.handlers.get(t);
            throw i && (i.state = "errored", i.endedAt = Date.now(), i.error = n instanceof Error ? n.message : String(n)), n;
          });
        }
        getHandlerStates() {
          const t = Date.now(),
            e = {};
          for (const [n, i] of this.handlers) e[n] = {
            state: i.state,
            durationMs: (i.endedAt ?? t) - i.startedAt,
            error: i.error
          };
          return e;
        }
      }, oif = class {
        constructor(t, e, n) {
          this.lastActivityTime = Date.now(), this.lastMeaningfulActivityTime = Date.now(), this.hasLogged = !1, this.hasLoggedAdvisory = !1, this.hasLoggedHeartbeatOnly = !1, this.hasEverStalled = !1, this.paused = !1, this.disposed = !1, this.activityHistory = [], this.ctx = t, typeof e == "number" ? (this.thresholdMs = e, this.advisoryThresholdMs = void 0, this.heartbeatOnlyThresholdMs = e * 3, this.onStall = n, this.onStallCallback = void 0, this.handlerTracker = void 0, this.loop = Otl) : (this.thresholdMs = e.thresholdMs, this.advisoryThresholdMs = e.advisoryThresholdMs, this.heartbeatOnlyThresholdMs = e.heartbeatOnlyThresholdMs ?? e.thresholdMs * 3, this.onStall = e.onStall, this.onStallCallback = e.onStallCallback, this.handlerTracker = e.handlerTracker, this.loop = e.loop ?? Otl), this.logPrefix = Jnf[this.loop], this.startTimer(), this.startAdvisoryTimer(), this.startHeartbeatOnlyTimer(), iif.increment(this.ctx, 1, {
            loop: this.loop
          }), this.onCtxSignalAbort = () => {
            this.trackActivity("ctx.signal", "abort"), this.abortedAt = Date.now(), this.emitLifecycleLog(`${this.logPrefix} Stream aborted while stall detector active`, "aborted");
          }, t.signal.addEventListener("abort", this.onCtxSignalAbort);
        }
        trackActivity(t, e) {
          const n = {
            type: t,
            messageType: e
          };
          this.lastActivity = n, t === "inbound_message" ? this.lastInboundMessage = n : t === "outbound_write" && (this.lastOutboundMessage = n);
          const i = this.activityHistory.at(-1);
          i?.type === t && i.messageType === e ? i.repeat = (i.repeat ?? 1) + 1 : (this.activityHistory.push(n), this.activityHistory.length > rif && this.activityHistory.shift());
        }
        reset(t = "inbound_message", e, n = !0) {
          if (this.trackActivity(t, e), t === "inbound_message") {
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
        setPaused(t) {
          if (!(this.disposed || t === this.paused) && (this.paused = t, !t)) {
            const e = Date.now();
            this.lastActivityTime = e, this.lastMeaningfulActivityTime = e, this.timer === void 0 && this.startTimer(), this.advisoryTimer === void 0 && this.startAdvisoryTimer(), this.heartbeatOnlyTimer === void 0 && this.startHeartbeatOnlyTimer();
          }
        }
        startTimer() {
          if (this.disposed || this.thresholdMs <= 0 || this.timer !== void 0) return;
          const t = () => {
            if (this.paused) {
              this.timer = setTimeout(t, this.thresholdMs);
              return;
            }
            const e = this.thresholdMs - (Date.now() - this.lastActivityTime);
            if (e <= 0) {
              this.timer = void 0, this.onStallDetected("no_activity");
              return;
            }
            this.timer = setTimeout(t, e);
          };
          this.timer = setTimeout(t, this.thresholdMs);
        }
        startAdvisoryTimer() {
          if (this.disposed || this.advisoryThresholdMs === void 0 || this.advisoryThresholdMs <= 0 || this.advisoryTimer !== void 0) return;
          const t = this.advisoryThresholdMs,
            e = () => {
              if (this.paused) {
                this.advisoryTimer = setTimeout(e, t);
                return;
              }
              const n = t - (Date.now() - this.lastActivityTime);
              if (n <= 0) {
                this.advisoryTimer = void 0, this.onAdvisoryDetected();
                return;
              }
              this.advisoryTimer = setTimeout(e, n);
            };
          this.advisoryTimer = setTimeout(e, t);
        }
        startHeartbeatOnlyTimer() {
          if (this.disposed || this.thresholdMs <= 0 || this.heartbeatOnlyThresholdMs <= 0 || this.heartbeatOnlyTimer !== void 0) return;
          const t = () => {
            if (this.paused) {
              this.heartbeatOnlyTimer = setTimeout(t, this.heartbeatOnlyThresholdMs);
              return;
            }
            const e = this.heartbeatOnlyThresholdMs - (Date.now() - this.lastMeaningfulActivityTime);
            if (e <= 0) {
              this.heartbeatOnlyTimer = void 0, this.onStallDetected("heartbeat_only");
              return;
            }
            this.heartbeatOnlyTimer = setTimeout(t, e);
          };
          this.heartbeatOnlyTimer = setTimeout(t, this.heartbeatOnlyThresholdMs);
        }
        buildLogMetadata(t) {
          const e = this.ctx.get(His),
            n = {
              ...t
            };
          e?.modelDetails?.displayName && (n.model_name = e.modelDetails.displayName), this.abortedAt && (n.aborted_ago_ms = Date.now() - this.abortedAt), this.disposedAt && (n.disposed_ago_ms = Date.now() - this.disposedAt), this.lastClientSentHeartbeatAt && (n.last_client_sent_heartbeat_ago_ms = Date.now() - this.lastClientSentHeartbeatAt), this.lastServerSentHeartbeatAt && (n.last_server_sent_heartbeat_ago_ms = Date.now() - this.lastServerSentHeartbeatAt), this.streamEndedAt && (n.stream_ended_ago_ms = Date.now() - this.streamEndedAt), this.lastInboundMessage && (n.last_inbound_message_type = this.lastInboundMessage.messageType), this.lastOutboundMessage && (n.last_outbound_message_type = this.lastOutboundMessage.messageType);
          const i = [];
          let r;
          for (let s = this.activityHistory.length - 1; s >= 0; s--) {
            const {
              type: o,
              messageType: a,
              repeat: l
            } = this.activityHistory[s];
            r !== o && (r ? i.push(`[${o}]`) : i.push(`[${o}] (MOST RECENT)`), r = o), i.push(`${a}${l ? ` (x${l})` : ""}`);
          }
          return n.activities = i.join(`
`), {
            reqId: e?.requestId,
            loop: this.loop,
            stall: n
          };
        }
        onAdvisoryDetected() {
          if (this.hasLogged || this.hasLoggedAdvisory || this.advisoryThresholdMs === void 0 || this.advisoryThresholdMs <= 0) return;
          const e = Date.now() - this.lastActivityTime;
          e < this.advisoryThresholdMs || (this.hasLoggedAdvisory = !0, this.reportAdvisory(e, this.advisoryThresholdMs));
        }
        reportAdvisory(t, e) {
          try {
            const n = this.buildLogMetadata({
              duration_ms: t,
              threshold_ms: e,
              stall_type: "advisory_no_activity"
            });
            Uis.warn(this.ctx, `${this.logPrefix} Advisory stall detected - no activity for advisory threshold period`, n);
          } catch (n) {
            console.error("Error logging advisory stall:", n);
          }
        }
        onStallDetected(t) {
          if (t === "heartbeat_only") {
            const i = Date.now(),
              r = i - this.lastActivityTime,
              s = i - this.lastMeaningfulActivityTime;
            if (r < this.thresholdMs && s >= this.heartbeatOnlyThresholdMs) {
              if (this.hasLoggedHeartbeatOnly) return;
              this.hasLoggedHeartbeatOnly = !0, this.reportStall(t, s);
            }
            return;
          }
          if (this.hasLogged) return;
          this.hasLogged = !0, this.hasLoggedAdvisory = !0;
          const n = Date.now() - this.lastActivityTime;
          this.reportStall(t, n);
        }
        reportStall(t, e) {
          const n = this.lastActivity,
            i = this.lastInboundMessage,
            r = this.lastOutboundMessage,
            s = this.ctx.get(His);
          try {
            const o = this.buildLogMetadata({
                duration_ms: e,
                threshold_ms: t === "heartbeat_only" ? this.heartbeatOnlyThresholdMs : this.thresholdMs,
                stall_type: t
              }),
              a = t === "heartbeat_only" ? `${this.logPrefix} Stream receiving heartbeats only - no meaningful data for threshold period` : `${this.logPrefix} Bidirectional stream stall detected - no activity for threshold period`;
            if (Uis.warn(this.ctx, a, o), eif.increment(this.ctx, 1, {
              activity_type: n?.type ?? "unknown",
              message_type: n?.messageType ?? "unknown",
              loop: this.loop
            }), this.hasEverStalled || (this.hasEverStalled = !0, nif.increment(this.ctx, 1, {
              loop: this.loop
            })), this.onStallCallback) {
              const l = Date.now(),
                c = {
                  type: t,
                  lastActivityAgoMs: l - this.lastActivityTime,
                  lastMeaningfulActivityAgoMs: l - this.lastMeaningfulActivityTime,
                  lastActivityType: n?.messageType,
                  lastInboundMessageType: i?.messageType,
                  lastOutboundMessageType: r?.messageType,
                  requestId: s?.requestId,
                  modelName: s?.modelDetails?.displayName,
                  streamEnded: this.streamEndedAt !== void 0,
                  aborted: this.abortedAt !== void 0,
                  lastServerHeartbeatAgoMs: this.lastServerSentHeartbeatAt ? l - this.lastServerSentHeartbeatAt : void 0,
                  lastClientHeartbeatAgoMs: this.lastClientSentHeartbeatAt ? l - this.lastClientSentHeartbeatAt : void 0,
                  thresholdMs: t === "heartbeat_only" ? this.heartbeatOnlyThresholdMs : this.thresholdMs,
                  handlers: this.handlerTracker?.getHandlerStates(),
                  loop: this.loop
                };
              try {
                this.onStallCallback(c);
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
        emitLifecycleLog(t, e) {
          const n = Date.now() - this.lastActivityTime;
          try {
            const i = this.buildLogMetadata({
              duration_ms: n,
              event_type: e
            });
            Uis.info(this.ctx, t, i);
          } catch (i) {
            console.error("Error logging stream lifecycle:", i);
          }
        }
        emitLogAndMetric() {
          const t = Date.now() - this.lastActivityTime;
          this.emitLifecycleLog(`${this.logPrefix} Stream activity resumed after stall`, "recovered"), tif.histogram(this.ctx, t, {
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
function lif(t, e) {
  return t.with(Btl, e);
}
function Ftl(t) {
  return t?.get(Btl);
}
function mDk(t, e) {
  return {
    [Symbol.asyncIterator]() {
      const n = t[Symbol.asyncIterator]();
      let i = !1;
      const r = {
        next: () => (i || (i = !0, e()), n.next())
      };
      return n.return !== void 0 && (r.return = s => n.return(s)), n.throw !== void 0 && (r.throw = s => n.throw(s)), r;
    }
  };
}
var cif,
  Btl,
  uif = L({
    "transport-timings.ts"() {
      "use strict";

      E(), Ef(), cif = class {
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
        startTransportRun(t = performance.now()) {
          const e = ++this._runCount;
          this._firstTransportRunStartedAt ??= t, this._firstRequestSentAt === void 0 && (this._liveRun = e, this._transportRunStartedAt = t, this._authReadyWaitMs = void 0, this._headerInjectionMs = void 0, this._headerInjectionTimedOut = void 0);
          const n = () => e === this._liveRun;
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
        markFirstRequestSent(t = performance.now()) {
          this._firstRequestSentAt ??= t;
        }
        reportAuthReadyWait(t) {
          this._authReadyWaitMs ??= t;
        }
        reportHeaderInjection(t, e) {
          this._headerInjectionMs === void 0 && (this._headerInjectionMs = t, this._headerInjectionTimedOut = e);
        }
      }, Btl = oV(Symbol("agentTransportTimingRecorder"), void 0);
    }
  });
async function fDk(t, e) {
  await new Promise((n, i) => {
    if (e?.aborted) {
      i(new IS("Cancelled during backoff"));
      return;
    }
    const r = setTimeout(() => {
      e?.removeEventListener("abort", s), n();
    }, t);
    function s() {
      clearTimeout(r), i(new IS("Cancelled during backoff"));
    }
    e?.addEventListener("abort", s, {
      once: !0
    });
  });
}
function gDk(t, e, n) {
  const r = n ?? Math.min((e ? dif : kxn) * 2 ** t, $is),
    s = n === void 0 ? r * .2 * Math.random() : 0;
  return r + s;
}
function vDk(t, e) {
  const n = Math.min(hif, t * 3);
  return e ?? kxn + (n - kxn) * Math.random();
}
function _Dk(t, e) {
  if (e === void 0 || e <= t) return t;
  const n = Math.min(e, $is),
    i = Math.min(n + n * .2 * Math.random(), $is);
  return Math.max(t, i);
}
function bDk(t) {
  const {
    connectCode: e,
    connectCodeName: n,
    ...i
  } = t;
  return n === void 0 ? i : {
    ...i,
    connectCode: n
  };
}
async function yDk(t) {
  const {
      ctx: e,
      checkpointHandler: n,
      runOptions: i,
      requestId: r,
      hooks: s,
      cancellation: o
    } = t,
    a = t.originalRequestId ?? r;
  let l = kxn;
  const c = async (P, M, N, O) => {
    if (N || (l = kxn), t.backoff !== void 0) {
      await t.backoff(P, M, O.retryAfterMs);
      return;
    }
    const U = N ? vDk(l, i.fixedRetryDelayMs) : gDk(P, i.isRunningInTest, i.fixedRetryDelayMs),
      j = _Dk(U, O.retryAfterMs);
    j !== U && t.logging && TCe.info(e, `[${t.logging.tag}] Waiting for Retry-After`, {
      attempt: P,
      retryAfterMs: O.retryAfterMs,
      computedDelayMs: U,
      selectedDelayMs: j,
      endlessRetries: N
    }), N && (l = U, t.logging && TCe.info(e, `[${t.logging.tag}] Endless retry delay selected`, {
      selectedDelayMs: j,
      attempt: P,
      retryCategory: O.countAsServerError ? "server" : "transport",
      endlessRetries: N
    })), await fDk(j, M);
  };
  let u = t.state,
    d = t.action,
    h = 0,
    p = r,
    f = 0,
    g = 0,
    _,
    b,
    y = !1,
    S = 0,
    k,
    w = !1;
  const T = () => {
      y && (i.onConnectionStateChange?.({
        state: "connected"
      }), y = !1);
    },
    I = () => {
      w = !0, T();
    },
    A = P => ({
      handleCheckpoint: async (M, N, O) => {
        P === h && (w = !0), await n.handleCheckpoint(M, N, O), P === h && (_ = N, b = O?.resumeEligibility ?? "eligible", T());
      },
      getLatestCheckpoint: () => n.getLatestCheckpoint()
    });
  for (;;) {
    if (e.canceled || (_ = void 0, b = void 0, w = !1, s.beginAttempt?.({
      attempt: h,
      originalRequestId: a
    }), h > 0 ? (p = PWm(), await i.onRetryStarting?.(h, {
      actionCase: d.action.case,
      conversationState: u,
      isResume: d.action.case === "resumeAction",
      attemptRequestId: p
    }), t.logging && TCe.info(e, `[${t.logging.tag}] Retrying attempt ${h}`, {
      attempt: h,
      actionCase: d.action.case,
      requestId: p,
      originalRequestId: a
    }), d.action.case === "resumeAction" && (await i.onRetryResuming?.({
      checkpointState: u,
      nextAttempt: h,
      reason: "resume_action"
    }), t.logging && TCe.info(e, `[${t.logging.tag}] Resuming from checkpoint`, {
      nextAttempt: h,
      reason: "resume_action"
    }))) : (t.logging && TCe.info(e, `[${t.logging.tag}] Initial request`, {
      attempt: h,
      actionCase: d.action.case,
      requestId: p
    }), t.notifyInitialResume === !0 && d.action.case === "resumeAction" && (await i.onRetryResuming?.({
      checkpointState: u,
      nextAttempt: h,
      reason: "resume_action"
    }), t.logging && TCe.info(e, `[${t.logging.tag}] Resuming from checkpoint`, {
      nextAttempt: h,
      reason: "resume_action"
    }))), e.canceled)) throw o.toCancelledError(void 0, p);
    try {
      await s.runAttempt({
        state: u,
        action: d,
        checkpointHandler: A(h),
        attempt: h,
        attemptRequestId: p,
        notifyConnected: T,
        notifyApplicationProgress: I
      }), T(), t.logging && TCe.info(e, `[${t.logging.tag}] Request successful`, {
        attempt: h,
        actionCase: d.action.case,
        requestId: p,
        originalRequestId: a
      });
      return;
    } catch (P) {
      if (o.shortCircuit?.(P) === !0) throw o.toCancelledError(P, p);
      const M = i.endlessRetries?.() === !0,
        N = t.nowMs?.() ?? Date.now(),
        O = k === void 0 ? void 0 : N - k;
      let U = s.classify(P, {
        attempt: h,
        attemptRequestId: p,
        originalRequestId: a,
        serverErrorRetries: f,
        transportErrorRetries: g,
        stallRetryElapsedMs: O,
        endlessRetries: M
      });
      U.action === "retry" && (_ !== void 0 ? S = 0 : d.action.case === "resumeAction" && w && (S++, S >= pif && (t.logging && TCe.warn(e, `[${t.logging.tag}] Resume attempts are streaming but not producing checkpoints; stopping automatic resume`, {
        noProgressResumeFailures: S,
        attempt: h,
        requestId: p,
        originalRequestId: a,
        errorName: P instanceof Error ? P.name : typeof P
      }), U = {
        action: "throw",
        error: new uL("Agent turn stopped after repeated resume attempts made no progress", {
          cause: P instanceof Error ? P : void 0,
          requestId: p,
          displayInfo: {
            title: "Agent stopped retrying",
            detail: "The connection was interrupted repeatedly without saving progress, so the agent stopped to avoid repeating the same work. Retry to continue from the last saved state.",
            isRetryable: !0
          }
        }),
        transportFailureKind: U.transportFailureKind
      })));
      const j = {
          ...(U.transportFailureKind === void 0 ? {} : {
            transportFailureKind: U.transportFailureKind
          }),
          ...(t.loop === void 0 ? {} : {
            loop: t.loop
          })
        },
        $ = t.logging?.diagnostics?.(P);
      if (t.logging) {
        const W = U.action === "retry" ? `RETRY (countAsServerError=${U.countAsServerError}, countAsTransportError=${U.countAsTransportError})` : `THROW ${U.error.kind}`;
        TCe.warn(e, `[AGENT_ERROR_DIAGNOSTICS] requestId=${p} originalRequestId=${a} decision=${W}`, {
          decision: W,
          willRetry: U.action === "retry",
          enableAgentRetries: i.enableAgentRetries ?? !1,
          endlessRetries: M,
          isRunningInTest: i.isRunningInTest ?? !1,
          serverErrorRetries: f,
          transportErrorRetries: g,
          attempt: h,
          requestId: p,
          originalRequestId: a,
          ...j,
          ...$
        });
      }
      if (U.action === "throw") {
        if (h === 0) {
          const W = {
            attempt: 0,
            actionCase: d.action.case,
            error: U.error,
            requestId: p,
            originalRequestId: a,
            enableAgentRetries: i.enableAgentRetries === !0,
            endlessRetries: M,
            stallAborted: !1,
            abortSources: []
          };
          try {
            await i.onErrorNotRetried?.(s.buildNonRetriedErrorInfo?.(W) ?? W);
          } catch (z) {
            t.logging && TCe.warn(e, `[${t.logging.tag}] onErrorNotRetried callback failed`, {
              error: String(z),
              requestId: p,
              originalRequestId: a
            });
          }
        }
        throw t.logging && TCe.warn(e, `[${t.logging.tag}] Error not retryable`, {
          ...j,
          ...$,
          attempt: h,
          actionCase: d.action.case,
          requestId: p,
          originalRequestId: a,
          errorName: U.error.name,
          ...(t.logging.includeErrorObjects === !0 ? {
            error: U.error
          } : {}),
          serverErrorRetries: f,
          transportErrorRetries: g
        }), U.error;
      }
      const H = h + 1;
      if (b === "ineligible_terminal_turn") {
        t.logging && TCe.warn(e, `[${t.logging.tag}] Terminal checkpoint received before retryable error; completing without automatic resume`, {
          errorName: P instanceof Error ? P.name : typeof P,
          errorMessage: P instanceof Error ? P.message : String(P)
        });
        return;
      }
      i.onConnectionStateChange?.({
        state: "reconnecting",
        attempt: H,
        trigger: {
          ...j,
          ...(s.reconnectTrigger?.(P, U, {
            originalRequestId: a,
            failedAttemptRequestId: p,
            nextAttempt: H
          }) ?? {
            originatingRequestId: a,
            attemptRequestId: p
          })
        }
      }), y = !0, U.countAsServerError && f++, U.countAsTransportError && g++, U.stall === !0 ? k ??= N : k = void 0, h = H, _ !== void 0 && (u = _, d = new FI({
        action: {
          case: "resumeAction",
          value: new nvn()
        }
      })), s.onRetryCommitted?.(), await c(h, e.signal, M, U);
    }
  }
}
var TCe,
  kxn,
  dif,
  $is,
  hif,
  pif,
  Utl = L({
    "turn-runner.ts"() {
      "use strict";

      E(), Ef(), zo(), Su(), Sxn(), TCe = sie("@anysphere/agent-client:turn-runner"), kxn = 1e3, dif = 100, $is = 6e4, hif = 300 * 1e3, pif = 2;
    }
  });
async function mif({
  ctx: t,
  action: e,
  resources: n,
  blobStore: i,
  options: r,
  source: s,
  transportMode: o,
  notifyBytes: a
}) {
  try {
    const l = await YMk({
      ctx: t,
      action: e,
      resources: n,
      blobStore: i,
      mode: o ?? r.requestContextBlobTransportMode ?? "legacy",
      maxBlobBytes: r.requestContextBlobMaxBytes ?? Hzt,
      maxInlineDynamicBytes: r.requestContextDynamicInlineMaxBytes ?? rEi,
      notesSessionId: r.conversationId
    });
    if (a === !0) {
      const c = QMk({
        prepared: l,
        parts: e.requestContextParts
      });
      c !== void 0 && r.onRequestContextBytes?.(c);
    }
  } catch (l) {
    e.requestContextParts = void 0, vif.warn(t, "Failed to prepare request context blob; using legacy fallback", {
      actionCase: e.action.case,
      errorName: l instanceof Error ? l.name : typeof l,
      source: s
    });
  }
}
function SDk(t, e, n, i, r, s, o, a) {
  const l = Rzt(),
    c = Rzt(),
    u = Rzt(),
    d = Rzt();
  let h = !1,
    p = !1;
  async function f() {
    let g = !1,
      _ = !1,
      b,
      y;
    try {
      for await (const S of e) {
        if (S.ttftBreakdown !== void 0) {
          const w = S.ttftBreakdown;
          try {
            a?.({
              serverFirstTokenMs: w.serverFirstTokenMs,
              preStreamSetupMs: w.preStreamSetupMs,
              waitForFirstEventMs: w.waitForFirstEventMs,
              providerTtftMs: w.providerTtftMs,
              slowPoolWaitMs: w.slowPoolWaitMs,
              ...(w.clientPrepMs === void 0 ? {} : {
                clientPrepMs: w.clientPrepMs
              }),
              clock: w.clientClock ? "client" : "server"
            });
          } catch (T) {
            _Pe.warn(t, "onTtftBreakdown callback failed", {
              error: String(T)
            });
          }
        }
        const k = S.message.case === "interactionUpdate" && S.message.value.message.case === "heartbeat";
        if (h || (h = !0, i(k)), k) n.onServerSentHeartbeat(), n.reset("inbound_message", "heartbeat");else {
          if (!p) {
            p = !0;
            try {
              o?.();
            } catch (w) {
              _Pe.warn(t, "onFirstNonHeartbeatMessage callback failed", {
                error: String(w)
              });
            }
          }
          n.reset("inbound_message", jtl(S));
        }
        if (S.message.case === "interactionUpdate" && S.message.value.message.case === "turnEnded" && (g = !0), (S.message.case === "interactionUpdate" || S.message.case === "interactionQuery") && (await l.write(S.message).catch(() => {})), (S.message.case === "execServerMessage" || S.message.case === "execServerControlMessage") && (await c.write(S.message.value)), S.message.case === "conversationCheckpointUpdate") {
          const w = g ? "ineligible_terminal_turn" : "eligible";
          w === "ineligible_terminal_turn" && (_ = !0), await u.write({
            checkpoint: S.message.value,
            metadata: {
              resumeEligibility: w
            }
          });
        }
        S.message.case === "kvServerMessage" && (await d.write(S.message.value));
      }
      n.onStreamEnded();
    } catch (S) {
      b = S;
    } finally {
      if (y = b, g && _ && b !== void 0 && !r?.aborted && !s?.aborted && BMk(b) && (_Pe.debug(t, "Ignoring transport close after terminal agent stream", {
        caughtError: b instanceof Error ? `${b.name}: ${b.message}` : String(b)
      }), n.onStreamEnded(), y = void 0), !g && !r?.aborted && !s?.aborted) {
        const w = "Stream ended without turnEnded \u2014 connection likely dropped mid-stream";
        b === void 0 ? (_Pe.warn(t, w), y = new uL(w, {
          isTransport: !0
        })) : b instanceof Error && b.message === "[aborted] aborted" ? (_Pe.warn(t, `${w}; retrying caught [aborted] aborted error`), y = new uL(w, {
          cause: b,
          isTransport: !0
        })) : _Pe.warn(t, `${w}; caught non-retriable stream error, rethrowing as-is`, {
          caughtError: b instanceof Error ? `${b.name}: ${b.message}` : String(b)
        });
      } else if (!g && !r?.aborted) {
        const w = `Stream ended without turnEnded, abort signals: signal.aborted=${r?.aborted}, parentSignal.aborted=${s?.aborted}; firstMessageFired=${h}`;
        _Pe.warn(t, w);
      }
      l.close(), c.close(), u.close(), d.close();
    }
    if (y !== void 0) throw y;
  }
  return {
    interactionStream: l,
    execStream: c,
    checkpointStream: u,
    kvStream: d,
    done: f()
  };
}
async function kDk(t, e, n) {
  for await (const i of e) switch (i.event.case) {
    case "stdout":
      await n.sendUpdate(t, Eis.shellOutputDelta({
        case: "stdout",
        value: new Owr({
          data: i.event.value.data
        })
      }));
      break;
    case "stderr":
      await n.sendUpdate(t, Eis.shellOutputDelta({
        case: "stderr",
        value: new Fwr({
          data: i.event.value.data
        })
      }));
      break;
    case "exit":
      await n.sendUpdate(t, Eis.shellOutputDelta({
        case: "exit",
        value: new Bwr({
          code: i.event.value.code,
          aborted: i.event.value.aborted
        })
      }));
      break;
  }
}
function wDk(t, e, n) {
  return {
    sendUpdate: async (i, r) => {
      if (e !== n()) {
        r.message?.case === "toolCallCompleted" && _Pe.warn(i, "nal.await_stall.stale_completion_dropped", {
          attemptGen: e,
          currentGen: n()
        });
        return;
      }
      return t.sendUpdate(i, r);
    },
    query: async (i, r) => {
      if (e !== n()) throw new IS("Stale query from previous attempt");
      return t.query(i, r);
    },
    enqueuePostTurnEndedWork: t.enqueuePostTurnEndedWork ? i => t.enqueuePostTurnEndedWork(i) : void 0,
    flushPostTurnEndedWork: t.flushPostTurnEndedWork ? i => t.flushPostTurnEndedWork(i) : void 0
  };
}
function CDk(t) {
  if (!(t === null || typeof t != "object" || !("cause" in t))) return t.cause;
}
function TDk(t) {
  if (t === null || typeof t != "object" || !("code" in t)) return;
  const e = t.code;
  return typeof e == "string" || typeof e == "number" ? e : void 0;
}
function fif(t) {
  return t instanceof Error ? t.name : void 0;
}
function EDk(t) {
  const e = {
      errorName: fif(t)
    },
    n = tnf(t);
  if (n === void 0) return e;
  const i = CDk(n),
    r = TDk(i),
    s = fif(i);
  return {
    ...e,
    underlyingConnectError: {
      code: n.code,
      codeName: tr[n.code],
      cause: r !== void 0 || s !== void 0 ? {
        code: r,
        name: s
      } : void 0
    }
  };
}