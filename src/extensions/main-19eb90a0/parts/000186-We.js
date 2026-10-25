async function We({
        ctx: e,
        action: t,
        resources: r,
        blobStore: n,
        mode: s,
        maxBlobBytes: o,
        maxInlineDynamicBytes: i = 1048576,
        notesSessionId: c
      }) {
        const l = performance.now(),
          u = ze(t);
        if (void 0 === u) return {
          kind: "not_applicable"
        };
        if ("legacy" === s) return t.requestContextParts = void 0, {
          kind: "legacy"
        };
        if (void 0 !== t.requestContextParts) {
          const e = void 0 === (d = t.requestContextParts) ? [] : [d.rulesBlobId, d.skillsBlobId, d.subagentsBlobId, d.mcpsBlobId],
            r = void 0 !== u.requestContext,
            o = e.length > 0 && n.hasAll(e);
          if (r || o) {
            const e = t.requestContextParts;
            return "ref_only" === s && r && o && void 0 !== e?.dynamicContext && (u.requestContext = void 0), {
              kind: "already_prepared"
            };
          }
        }
        var d;
        t.requestContextParts = void 0;
        const p = void 0 === u.requestContext,
          m = u.requestContext ?? (await async function ({
            ctx: e,
            resources: t,
            notesSessionId: r
          }) {
            const n = t.get(a.MZM),
              s = await n.execute(e, new Ne._K({
                notesSessionId: r
              })),
              o = "success" === s.result.case ? s.result.value.requestContext : void 0;
            if (void 0 === o) throw new Error(`Failed to compute request context: ${s.result.case}`);
            return o;
          }({
            ctx: e,
            resources: r,
            notesSessionId: c
          })),
          h = Math.min(Math.max(0, o), Fe),
          g = await async function ({
            requestContext: e,
            mode: t,
            maxBlobBytes: r,
            maxInlineDynamicBytes: n
          }) {
            const s = (0, a.Nw4)(e);
            let o;
            if ("ref_only" === t && (o = s.dynamicContext.toBinary().byteLength, o > n)) return;
            const i = s.rules.toBinary(),
              c = s.skills.toBinary(),
              l = s.subagents.toBinary(),
              u = s.mcps.toBinary(),
              d = i.byteLength + c.byteLength + l.byteLength + u.byteLength;
            if (d > r) return;
            const [p, m, h, g] = await Promise.all([(0, f.Bk)(i), (0, f.Bk)(c), (0, f.Bk)(l), (0, f.Bk)(u)]),
              y = [{
                blobId: p,
                blobData: i
              }, {
                blobId: m,
                blobData: c
              }, {
                blobId: h,
                blobData: l
              }, {
                blobId: g,
                blobData: u
              }],
              w = new Ne.sG({
                rulesBlobId: p,
                rulesByteLength: i.byteLength,
                skillsBlobId: m,
                skillsByteLength: c.byteLength,
                subagentsBlobId: h,
                subagentsByteLength: l.byteLength,
                mcpsBlobId: g,
                mcpsByteLength: u.byteLength,
                dynamicContext: "ref_only" === t ? s.dynamicContext : void 0
              });
            return "dual" === t ? {
              kind: "dual",
              inlineContext: e,
              byteLength: d,
              parts: w
            } : {
              kind: "ref_only",
              stagedBlobs: y,
              byteLength: d,
              parts: w,
              dynamicByteLength: o
            };
          }({
            requestContext: m,
            mode: s,
            maxBlobBytes: h,
            maxInlineDynamicBytes: Math.min(Math.max(0, i), h)
          });
        if (void 0 === g) return u.requestContext = m, t.requestContextParts = void 0, Le.increment(e, 1, {
          mode: s,
          outcome: "oversized"
        }), {
          kind: "oversized"
        };
        if ("ref_only" === g.kind && !n.seedAll(g.stagedBlobs)) return u.requestContext = m, t.requestContextParts = void 0, Le.increment(e, 1, {
          mode: s,
          outcome: "transient_budget_exceeded"
        }), {
          kind: "transient_budget_exceeded"
        };
        u.requestContext = "dual" === g.kind ? g.inlineContext : void 0, t.requestContextParts = g.parts;
        const y = g.byteLength;
        return Le.increment(e, 1, {
          mode: s,
          outcome: p ? "hydrated" : "inline"
        }), je.histogram(e, y, {
          mode: s
        }), Ge.histogram(e, performance.now() - l, {
          mode: s
        }), {
          kind: "prepared",
          byteLength: y,
          hydrated: p,
          rulesByteLength: g.parts.rulesByteLength,
          skillsByteLength: g.parts.skillsByteLength,
          subagentsByteLength: g.parts.subagentsByteLength,
          mcpsByteLength: g.parts.mcpsByteLength,
          dynamicByteLength: "ref_only" === g.kind ? g.dynamicByteLength : void 0
        };
      }
      function Ke(e) {
        return void 0 !== e && Number.isFinite(e) && Number.isInteger(e);
      }
      function Ve(e, t) {
        const {
            rulesByteLength: r,
            skillsByteLength: n
          } = e,
          {
            subagentsByteLength: s,
            mcpsByteLength: o
          } = e;
        if (!(Ke(r) && Ke(n) && Ke(s) && Ke(o))) return;
        const i = t?.dynamicByteLength;
        return {
          bytes: r + n + s + o + (i ?? 0),
          bytesSource: "blob_parts",
          rulesBytes: r,
          skillsBytes: n,
          mcpBytes: o,
          subagentsBytes: s,
          ...(Ke(i) ? {
            dynamicBytes: i
          } : {})
        };
      }
      const Ye = ["alpn_failure", "poll_seqno_gap", "append_fatal", "http_464", "http_404_unimplemented", "socket_reset", "stream_closed_early", "idle_deadline", "stall", "other"];
      const Ze = /\bHTTP (\d{3})\b/;
      function Qe(e) {
        const t = e.message;
        return "string" == typeof t ? t : "";
      }
      function Xe(e) {
        return e instanceof Error && ("AbortError" === e.name || e.name === ne);
      }
      function et(e, t = {}) {
        const r = function (e) {
          const t = [],
            r = new Set();
          let n = e;
          for (; "object" == typeof n && null !== n && !r.has(n);) r.add(n), t.push(n), n = "cause" in n ? n.cause : void 0;
          return t;
        }(e);
        if (r.some(e => "cursorBidiAppendFatal" in e)) return "append_fatal";
        const n = r.map(Qe),
          s = e => n.some(t => t.includes(e)),
          o = function (e) {
            return de(e)?.code;
          }(e),
          i = void 0 === t.transportMode;
        if (i && o === A.C.Unavailable && s("ALPN protocol failed to negotiate")) return "alpn_failure";
        if ((i || "http1_poll" === t.transportMode) && o === A.C.Unavailable && s("Unexpected seqno")) return "poll_seqno_gap";
        const a = n.map(e => Ze.exec(e)?.[1]).find(e => void 0 !== e);
        return i && o === A.C.Unknown && "464" === a ? "http_464" : i && o === A.C.Unimplemented && "404" === a ? "http_404_unimplemented" : o === A.C.DeadlineExceeded && function (e) {
          const t = ue(e);
          return void 0 === t ? void 0 : ce(t)?.error;
        }(e) === R.yM.TIMEOUT ? "idle_deadline" : i && o === A.C.Unknown && s("unsupported content type null") ? "stream_closed_early" : ve(e) || function (e) {
          return e instanceof Error && !0 === e.isTransport;
        }(e) || r.some(Xe) ? "socket_reset" : "other";
      }
      const tt = {
          serverCap: 3,
          transportCap: 10
        },
        rt = {
          alpn_failure: "server",
          poll_seqno_gap: "server",
          append_fatal: "by_signature",
          http_464: "server",
          http_404_unimplemented: "server",
          socket_reset: "transport",
          stream_closed_early: "server",
          idle_deadline: "server",
          stall: "transport",
          other: "server"
        };
      function nt(e, t, r = tt) {
        return {
          serverCap: r.serverCap,
          transportCap: !0 === e.isRunningInTest ? Math.min(r.transportCap, 2) : r.transportCap,
          endless: t.endlessRetries,
          retryAllInference: !0 === e.retryAllInferenceErrors
        };
      }
      function st(e) {
        return {
          action: "retry",
          countAsServerError: !0,
          countAsTransportError: !1,
          transportFailureKind: e
        };
      }
      function ot(e, t, r) {
        const n = r.attemptRequestId,
          s = !0 === t.endless,
          o = r.retriesEnabled || s;
        let i = e instanceof N ? e : se(e, {
          requestId: n
        });
        const a = i instanceof G && ("owner" === r.abortOrigin || function (e) {
            const t = e.displayInfo?.errorCode;
            return void 0 !== t && V.has(t);
          }(i)),
          c = "stall_detector" === r.abortOrigin && !a && (i instanceof G || i instanceof U),
          l = "owner" === r.abortOrigin && i instanceof U && Ie(i),
          u = function (e, t, r) {
            return t.stalled ? "stall" : t.userStop ? "other" : et(e, r);
          }(e, {
            stalled: c,
            userStop: a || l
          }, {
            transportMode: r.attemptTransportMode
          }),
          d = (e, t = {}) => ({
            action: "throw",
            error: e,
            ...t,
            transportFailureKind: u
          }),
          p = (e, n) => o ? !s && r.transportErrorRetries >= t.transportCap ? d(e(), {
            countAsTransportError: !0
          }) : function (e) {
            return {
              action: "retry",
              countAsServerError: !1,
              countAsTransportError: !0,
              transportFailureKind: e
            };
          }(u) : d(n(), {
            countAsTransportError: !0
          }),
          m = () => ({
            cause: i.cause,
            requestId: n,
            transportErrorRetries: r.transportErrorRetries,
            connectCode: i.displayInfo?.connectCode
          });
        if (c) {
          if (o && void 0 !== r.stallRetryElapsedMs && r.stallRetryElapsedMs >= 18e4) return d(ke(m()), {
            countAsTransportError: !0
          });
          const e = p(() => ke(m()), () => ke({
            ...m(),
            transportErrorRetries: void 0
          }));
          return "retry" === e.action ? {
            ...e,
            stall: !0
          } : e;
        }
        return i instanceof G && !a && Ie(i) && (i = new U(i.message, {
          cause: i.cause,
          requestId: n,
          displayInfo: i.displayInfo,
          isTransport: !0
        })), l ? d(new G(i.message, {
          cause: i.cause,
          requestId: n,
          displayInfo: i.displayInfo
        })) : !0 === t.retryAllInference && (i instanceof F || i instanceof $) && function (e) {
          const t = e.displayInfo?.inferenceRequestErrorType;
          return void 0 !== t && !te.some(e => e === t);
        }(i) ? !s && r.serverErrorRetries >= t.serverCap ? d(i) : st(u) : i instanceof G || i instanceof F || i instanceof $ ? d(i) : i instanceof U && (!0 === i.isTransport || function (e, t) {
          const r = rt[e];
          return "by_signature" === r ? ve(t) : "transport" === r;
        }(u, i) || "owner" !== r.abortOrigin && Ie(i)) ? p(() => function (e) {
          const {
            cause: t,
            requestId: r,
            transportErrorRetries: n,
            connectCode: s
          } = e;
          return _e(n) ? new U("Connection failed repeatedly", {
            cause: t,
            requestId: r,
            displayInfo: {
              title: "Connection failed",
              detail: `The connection failed ${be(n)} times. Please check your network connection and try again.`,
              isRetryable: !0,
              connectCode: s
            }
          }) : new U("Connection failed", {
            cause: t,
            requestId: r,
            displayInfo: {
              title: "Connection failed",
              detail: "The connection was interrupted. Please check your network connection and try again.",
              isRetryable: !0,
              connectCode: s
            }
          });
        }(m()), () => i) : o ? !s && r.serverErrorRetries >= t.serverCap ? d(function (e) {
          const {
              classified: t,
              requestId: r,
              serverErrorRetries: n
            } = e,
            s = t.displayInfo;
          return new U(t.message, {
            cause: t.cause,
            requestId: r,
            displayInfo: {
              ...s,
              title: s?.title || "Server error",
              detail: s?.detail || `The server failed ${be(n)} times. Please try again, or contact support if the issue persists.`,
              isRetryable: !0
            }
          });
        }({
          classified: i,
          requestId: n,
          serverErrorRetries: r.serverErrorRetries
        })) : st(u) : d(i);
      }
      var it = r(34175);
      function at(e) {
        return new it.Or({
          mcpTools: e.map(e => ({
            name: e.name,
            providerIdentifier: e.providerIdentifier,
            toolName: e.toolName,
            description: e.description,
            inputSchema: e.inputSchema ? P.Value.fromJson(e.inputSchema) : void 0,
            outputSchemaJson: void 0 !== e.outputSchema ? JSON.stringify(e.outputSchema) : void 0
          }))
        });
      }
      const ct = (0, y.h)("@anysphere/agent-client:stall-detector"),
        lt = e => "number" == typeof e && Number.isFinite(e) ? e : void 0;
      function ut(e) {
        const t = lt(e);
        if (void 0 !== t) return Math.min(Math.max(Math.round(t), 0), 4294967295);
      }
      function dt(e, t) {
        const r = lt(e?.failTimeoutMs) ?? 3e4,
          n = r > 0 && !0 !== t?.isRunningInTest ? Math.max(r, 2e4) : r,
          s = lt(e?.advisoryTimeoutMs);
        return {
          failThresholdMs: n,
          advisoryThresholdMs: void 0 !== s && s > 0 && (n <= 0 || s < n) ? s : void 0
        };
      }
      const pt = {
          nal: "[NAL client stall detector]",
          local_loop: "[local-loop client stall detector]",
          module: "[module client stall detector]"
        },
        mt = (0, De.Pu)("agent_client.stream.stall.count", {
          description: "Number of bidirectional stream stalls detected",
          labelNames: ["activity_type", "message_type", "loop"]
        }),
        ht = (0, De.v5)("agent_client.stream.stall.duration_ms", {
          description: "Duration of stream stalls in milliseconds",
          labelNames: ["activity_type", "loop"]
        }),
        ft = (0, De.Pu)("agent_client.stream.did_stall", {
          description: "Number of streams that experienced at least one stall",
          labelNames: ["loop"]
        }),
        gt = (0, De.Pu)("agent_client.stream.total", {
          description: "Total number of streams monitored",
          labelNames: ["loop"]
        });
      class yt {
        constructor() {
          this.handlers = new Map();
        }
        track(e, t) {
          return this.handlers.set(e, {
            name: e,
            state: "started",
            startedAt: Date.now()
          }), t.then(t => {
            const r = this.handlers.get(e);
            return r && (r.state = "completed", r.endedAt = Date.now()), t;
          }).catch(t => {
            const r = this.handlers.get(e);
            throw r && (r.state = "errored", r.endedAt = Date.now(), r.error = t instanceof Error ? t.message : String(t)), t;
          });
        }
        getHandlerStates() {
          const e = Date.now(),
            t = {};
          for (const [r, n] of this.handlers) t[r] = {
            state: n.state,
            durationMs: (n.endedAt ?? e) - n.startedAt,
            error: n.error
          };
          return t;
        }
      }
      class wt {
        constructor(e, t, r) {
          this.lastActivityTime = Date.now(), this.lastMeaningfulActivityTime = Date.now(), this.hasLogged = !1, this.hasLoggedAdvisory = !1, this.hasLoggedHeartbeatOnly = !1, this.hasEverStalled = !1, this.paused = !1, this.disposed = !1, this.activityHistory = [], this.ctx = e, "number" == typeof t ? (this.thresholdMs = t, this.advisoryThresholdMs = void 0, this.heartbeatOnlyThresholdMs = 3 * t, this.onStall = r, this.onStallCallback = void 0, this.handlerTracker = void 0, this.loop = "nal") : (this.thresholdMs = t.thresholdMs, this.advisoryThresholdMs = t.advisoryThresholdMs, this.heartbeatOnlyThresholdMs = t.heartbeatOnlyThresholdMs ?? 3 * t.thresholdMs, this.onStall = t.onStall, this.onStallCallback = t.onStallCallback, this.handlerTracker = t.handlerTracker, this.loop = t.loop ?? "nal"), this.logPrefix = pt[this.loop], this.startTimer(), this.startAdvisoryTimer(), this.startHeartbeatOnlyTimer(), gt.increment(this.ctx, 1, {
            loop: this.loop
          }), this.onCtxSignalAbort = () => {
            this.trackActivity("ctx.signal", "abort"), this.abortedAt = Date.now(), this.emitLifecycleLog(`${this.logPrefix} Stream aborted while stall detector active`, "aborted");
          }, e.signal.addEventListener("abort", this.onCtxSignalAbort);
        }
        trackActivity(e, t) {
          const r = {
            type: e,
            messageType: t
          };
          this.lastActivity = r, "inbound_message" === e ? this.lastInboundMessage = r : "outbound_write" === e && (this.lastOutboundMessage = r);
          const n = this.activityHistory.at(-1);
          n?.type === e && n.messageType === t ? n.repeat = (n.repeat ?? 1) + 1 : (this.activityHistory.push(r), this.activityHistory.length > 10 && this.activityHistory.shift());
        }
        reset(e = "inbound_message", t, r = !0) {
          if (this.trackActivity(e, t), "inbound_message" === e) {
            const e = this.hasLogged,
              t = this.hasLoggedAdvisory,
              n = this.hasLoggedHeartbeatOnly;
            e && (this.hasLogged = !1, this.emitLogAndMetric()), n && r && (this.hasLoggedHeartbeatOnly = !1), t && (this.hasLoggedAdvisory = !1), this.lastActivityTime = Date.now(), r && (this.lastMeaningfulActivityTime = Date.now()), void 0 === this.timer && this.startTimer(), void 0 === this.advisoryTimer && this.startAdvisoryTimer(), r && void 0 === this.heartbeatOnlyTimer && this.startHeartbeatOnlyTimer();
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
          if (!this.disposed && e !== this.paused && (this.paused = e, !e)) {
            const e = Date.now();
            this.lastActivityTime = e, this.lastMeaningfulActivityTime = e, void 0 === this.timer && this.startTimer(), void 0 === this.advisoryTimer && this.startAdvisoryTimer(), void 0 === this.heartbeatOnlyTimer && this.startHeartbeatOnlyTimer();
          }
        }
        startTimer() {
          if (this.disposed || this.thresholdMs <= 0 || void 0 !== this.timer) return;
          const e = () => {
            if (this.paused) return void (this.timer = setTimeout(e, this.thresholdMs));
            const t = this.thresholdMs - (Date.now() - this.lastActivityTime);
            if (t <= 0) return this.timer = void 0, void this.onStallDetected("no_activity");
            this.timer = setTimeout(e, t);
          };
          this.timer = setTimeout(e, this.thresholdMs);
        }
        startAdvisoryTimer() {
          if (this.disposed || void 0 === this.advisoryThresholdMs || this.advisoryThresholdMs <= 0 || void 0 !== this.advisoryTimer) return;
          const e = this.advisoryThresholdMs,
            t = () => {
              if (this.paused) return void (this.advisoryTimer = setTimeout(t, e));
              const r = e - (Date.now() - this.lastActivityTime);
              if (r <= 0) return this.advisoryTimer = void 0, void this.onAdvisoryDetected();
              this.advisoryTimer = setTimeout(t, r);
            };
          this.advisoryTimer = setTimeout(t, e);
        }
        startHeartbeatOnlyTimer() {
          if (this.disposed || this.thresholdMs <= 0 || this.heartbeatOnlyThresholdMs <= 0 || void 0 !== this.heartbeatOnlyTimer) return;
          const e = () => {
            if (this.paused) return void (this.heartbeatOnlyTimer = setTimeout(e, this.heartbeatOnlyThresholdMs));
            const t = this.heartbeatOnlyThresholdMs - (Date.now() - this.lastMeaningfulActivityTime);
            if (t <= 0) return this.heartbeatOnlyTimer = void 0, void this.onStallDetected("heartbeat_only");
            this.heartbeatOnlyTimer = setTimeout(e, t);
          };
          this.heartbeatOnlyTimer = setTimeout(e, this.heartbeatOnlyThresholdMs);
        }
        buildLogMetadata(e) {
          const t = this.ctx.get(Jt),
            r = {
              ...e
            };
          t?.modelDetails?.displayName && (r.model_name = t.modelDetails.displayName), this.abortedAt && (r.aborted_ago_ms = Date.now() - this.abortedAt), this.disposedAt && (r.disposed_ago_ms = Date.now() - this.disposedAt), this.lastClientSentHeartbeatAt && (r.last_client_sent_heartbeat_ago_ms = Date.now() - this.lastClientSentHeartbeatAt), this.lastServerSentHeartbeatAt && (r.last_server_sent_heartbeat_ago_ms = Date.now() - this.lastServerSentHeartbeatAt), this.streamEndedAt && (r.stream_ended_ago_ms = Date.now() - this.streamEndedAt), this.lastInboundMessage && (r.last_inbound_message_type = this.lastInboundMessage.messageType), this.lastOutboundMessage && (r.last_outbound_message_type = this.lastOutboundMessage.messageType);
          const n = [];
          let s;
          for (let e = this.activityHistory.length - 1; e >= 0; e--) {
            const {
              type: t,
              messageType: r,
              repeat: o
            } = this.activityHistory[e];
            s !== t && (s ? n.push(`[${t}]`) : n.push(`[${t}] (MOST RECENT)`), s = t), n.push(`${r}${o ? ` (x${o})` : ""}`);
          }
          return r.activities = n.join("\n"), {
            reqId: t?.requestId,
            loop: this.loop,
            stall: r
          };
        }
        onAdvisoryDetected() {
          if (this.hasLogged || this.hasLoggedAdvisory) return;
          if (void 0 === this.advisoryThresholdMs || this.advisoryThresholdMs <= 0) return;
          const e = Date.now() - this.lastActivityTime;
          e < this.advisoryThresholdMs || (this.hasLoggedAdvisory = !0, this.reportAdvisory(e, this.advisoryThresholdMs));
        }
        reportAdvisory(e, t) {
          try {
            const r = this.buildLogMetadata({
              duration_ms: e,
              threshold_ms: t,
              stall_type: "advisory_no_activity"
            });
            ct.warn(this.ctx, `${this.logPrefix} Advisory stall detected - no activity for advisory threshold period`, r);
          } catch (e) {
            console.error("Error logging advisory stall:", e);
          }
        }
        onStallDetected(e) {
          if ("heartbeat_only" === e) {
            const t = Date.now(),
              r = t - this.lastActivityTime,
              n = t - this.lastMeaningfulActivityTime;
            if (r < this.thresholdMs && n >= this.heartbeatOnlyThresholdMs) {
              if (this.hasLoggedHeartbeatOnly) return;
              this.hasLoggedHeartbeatOnly = !0, this.reportStall(e, n);
            }
            return;
          }
          if (this.hasLogged) return;
          this.hasLogged = !0, this.hasLoggedAdvisory = !0;
          const t = Date.now() - this.lastActivityTime;
          this.reportStall(e, t);
        }
        reportStall(e, t) {
          const r = this.lastActivity,
            n = this.lastInboundMessage,
            s = this.lastOutboundMessage,
            o = this.ctx.get(Jt);
          try {
            const i = this.buildLogMetadata({
                duration_ms: t,
                threshold_ms: "heartbeat_only" === e ? this.heartbeatOnlyThresholdMs : this.thresholdMs,
                stall_type: e
              }),
              a = "heartbeat_only" === e ? `${this.logPrefix} Stream receiving heartbeats only - no meaningful data for threshold period` : `${this.logPrefix} Bidirectional stream stall detected - no activity for threshold period`;
            if (ct.warn(this.ctx, a, i), mt.increment(this.ctx, 1, {
              activity_type: r?.type ?? "unknown",
              message_type: r?.messageType ?? "unknown",
              loop: this.loop
            }), this.hasEverStalled || (this.hasEverStalled = !0, ft.increment(this.ctx, 1, {
              loop: this.loop
            })), this.onStallCallback) {
              const t = Date.now(),
                i = {
                  type: e,
                  lastActivityAgoMs: t - this.lastActivityTime,
                  lastMeaningfulActivityAgoMs: t - this.lastMeaningfulActivityTime,
                  lastActivityType: r?.messageType,
                  lastInboundMessageType: n?.messageType,
                  lastOutboundMessageType: s?.messageType,
                  requestId: o?.requestId,
                  modelName: o?.modelDetails?.displayName,
                  streamEnded: void 0 !== this.streamEndedAt,
                  aborted: void 0 !== this.abortedAt,
                  lastServerHeartbeatAgoMs: this.lastServerSentHeartbeatAt ? t - this.lastServerSentHeartbeatAt : void 0,
                  lastClientHeartbeatAgoMs: this.lastClientSentHeartbeatAt ? t - this.lastClientSentHeartbeatAt : void 0,
                  thresholdMs: "heartbeat_only" === e ? this.heartbeatOnlyThresholdMs : this.thresholdMs,
                  handlers: this.handlerTracker?.getHandlerStates(),
                  loop: this.loop
                };
              try {
                this.onStallCallback(i);
              } catch (e) {
                console.error("Error in stall callback:", e);
              }
            }
          } catch (e) {
            console.error("Error in stall detection:", e);
          }
          try {
            this.onStall?.();
          } catch (e) {
            console.error("Error in onStall callback:", e);
          }
        }
        emitLifecycleLog(e, t) {
          const r = Date.now() - this.lastActivityTime;
          try {
            const n = this.buildLogMetadata({
              duration_ms: r,
              event_type: t
            });
            ct.info(this.ctx, e, n);
          } catch (e) {
            console.error("Error logging stream lifecycle:", e);
          }
        }
        emitLogAndMetric() {
          const e = Date.now() - this.lastActivityTime;
          this.emitLifecycleLog(`${this.logPrefix} Stream activity resumed after stall`, "recovered"), ht.histogram(this.ctx, e, {
            activity_type: this.lastActivity?.type ?? "unknown",
            loop: this.loop
          });
        }
        [Symbol.dispose]() {
          this.disposed = !0, this.paused = !1, void 0 !== this.timer && (clearTimeout(this.timer), this.timer = void 0), void 0 !== this.advisoryTimer && (clearTimeout(this.advisoryTimer), this.advisoryTimer = void 0), void 0 !== this.heartbeatOnlyTimer && (clearTimeout(this.heartbeatOnlyTimer), this.heartbeatOnlyTimer = void 0), this.ctx.signal.removeEventListener("abort", this.onCtxSignalAbort), this.trackActivity("disposed", "disposed"), this.disposedAt = Date.now(), this.emitLifecycleLog(`${this.logPrefix} Stream stall detector disposed`, "disposed");
        }
      }
      const vt = (0, g.cF)(Symbol("agentTransportTimingRecorder"), void 0);
      const _t = (0, y.h)("@anysphere/agent-client:turn-runner"),
        bt = 1e3,
        St = 6e4,
        kt = new Set(["textDelta", "thinkingDelta", "thinkingCompleted", "partialToolCall", "toolCallDelta", "toolCallStarted", "toolCallCompleted", "tokenDelta"]);
      function It(e) {
        return kt.has(e.message.case ?? "");
      }
      async function xt(e, t) {
        await new Promise((r, n) => {
          if (t?.aborted) return void n(new G("Cancelled during backoff"));
          const s = setTimeout(() => {
            t?.removeEventListener("abort", o), r();
          }, e);
          function o() {
            clearTimeout(s), n(new G("Cancelled during backoff"));
          }
          t?.addEventListener("abort", o, {
            once: !0
          });
        });
      }
      function Et(e, t, r) {
        const n = t ? 100 : bt,
          s = r ?? Math.min(n * 2 ** e, St);
        return s + (void 0 === r ? .2 * s * Math.random() : 0);
      }
      function Ct(e) {
        const {
          connectCode: t,
          connectCodeName: r,
          ...n
        } = e;
        return void 0 === r ? n : {
          ...n,
          connectCode: r
        };
      }