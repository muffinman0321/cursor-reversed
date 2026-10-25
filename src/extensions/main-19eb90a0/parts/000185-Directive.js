"use strict";

      r.d(t, {
        ao: () => F,
        PW: () => $t,
        Yv: () => N,
        cc: () => G,
        i6: () => L,
        SK: () => $,
        DN: () => U,
        r0: () => wt,
        rS: () => Jt,
        PL: () => u,
        IQ: () => Lt,
        gZ: () => ot,
        T8: () => jt,
        EF: () => Ft,
        tK: () => ze,
        wq: () => lr,
        qi: () => It,
        Xs: () => c,
        yM: () => we,
        W7: () => at,
        RN: () => Sr,
        vX: () => br,
        dI: () => _r,
        uu: () => nt,
        By: () => dt,
        fZ: () => Tt,
        Wt: () => ut,
        P_: () => Ct,
        oo: () => or,
        yp: () => O
      });
      var n = r(98875),
        s = function (e, t, r) {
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
        o = function (e) {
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
      class i {
        constructor(e, t, r) {
          this.checkpointStream = e, this.checkpointHandler = t, this.ctx = r;
        }
        async run() {
          const e = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const t = s(e, (0, n.VI)(this.ctx.withName("CheckpointController.run")), !1).ctx,
              r = [];
            for await (const e of this.checkpointStream) r.push(this.checkpointHandler.handleCheckpoint(t, e.checkpoint, e.metadata));
            await Promise.all(r);
          } catch (t) {
            e.error = t, e.hasError = !0;
          } finally {
            o(e);
          }
        }
      }
      var a = r(57736);
      function c(e) {
        return void 0 !== e.subagentTypeName && "" !== e.subagentTypeName;
      }
      const l = e => String(e).replace(/[\r\n]/g, "");
      function u(e) {
        return {
          ...(void 0 !== e.parentRequestId ? {
            "x-parent-request-id": l(e.parentRequestId)
          } : {}),
          ...(void 0 !== e.rootParentRequestId ? {
            "x-root-parent-request-id": l(e.rootParentRequestId)
          } : {}),
          ...(void 0 !== e.parentAgentToolCallId ? {
            "x-parent-agent-tool-call-id": l(e.parentAgentToolCallId)
          } : {}),
          ...(!0 === e.directMetaParentChildSubagent ? {
            "x-direct-meta-parent-child-subagent": "true"
          } : {})
        };
      }
      const d = "x-inference-authentication-jwt";
      function p() {
        const e = globalThis.process?.env,
          t = e?.INFERENCE_PROXY_JWT?.trim();
        return void 0 === t || "" === t || t.startsWith("$") ? {} : {
          [d]: t
        };
      }
      var m = r(57124),
        h = r(14101),
        f = r(27322),
        g = r(33002),
        y = r(37949),
        w = r(70144),
        v = r(69584),
        _ = r(68100),
        b = r(55094),
        S = r(62671),
        k = r(77598),
        I = r(73024);
      let x,
        E = !1;
      function C() {
        const e = function (e) {
          if (!E) try {
            void 0 === x && (x = (0, I.openSync)("/dev/urandom", "r"));
            const t = Buffer.alloc(e);
            let r = 0;
            for (; r < e;) {
              const n = (0, I.readSync)(x, t, r, e - r, null);
              if (n <= 0) return;
              r += n;
            }
            return t;
          } catch {
            if (E = !0, void 0 !== x) {
              try {
                (0, I.closeSync)(x);
              } catch {}
              x = void 0;
            }
            return;
          }
        }(16);
        return void 0 === e ? (0, k.randomUUID)({
          disableEntropyCache: !0
        }) : function (e) {
          const t = e[6] ?? 0,
            r = e[8] ?? 0;
          e[6] = 15 & t | 64, e[8] = 63 & r | 128;
          const n = e.toString("hex");
          return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
        }(e);
      }
      var T = r(91434),
        P = r(13342),
        A = r(98106),
        J = r(50081),
        R = r(67918),
        B = r(81958);
      const M = "relayedAttemptFailure",
        q = B.Ik({
          transport: B.zM(),
          stallAborted: B.zM(),
          errorName: B.Yj(),
          connectCode: B.ai().optional(),
          connectCodeName: B.Yj().optional(),
          connectCause: B.Ik({
            code: B.KC([B.Yj(), B.ai()]).optional(),
            name: B.Yj().optional()
          }).optional(),
          transportFailureKind: B.Yj().optional(),
          loop: B.Yj().optional(),
          transportMode: B.Yj().optional()
        });
      function O(e, t) {
        const r = e.clone();
        return r.details ??= new R.ej(), r.details.additionalInfo[M] = JSON.stringify(t), r;
      }
      function D(e) {
        const t = e?.details?.additionalInfo[M];
        if (void 0 !== t) try {
          const e = q.safeParse(JSON.parse(t));
          return e.success ? e.data : void 0;
        } catch {
          return;
        }
      }
      class N extends Error {
        constructor(e, t = {}) {
          super(e), Object.setPrototypeOf(this, new.target.prototype), this.cause = t.cause, this.requestId = t.requestId, this.displayInfo = t.displayInfo, this.isTransport = t.isTransport;
        }
        get name() {
          return this.kind;
        }
      }
      class U extends N {
        get kind() {
          return "RetriableError";
        }
      }
      class F extends N {
        constructor(e, t, r = {}) {
          super(e, r), this.action = t;
        }
        get kind() {
          return "ActionRequiredError";
        }
      }
      class $ extends N {
        get kind() {
          return "NonRetriableError";
        }
      }
      class L extends $ {
        constructor(e, t = {}) {
          const r = `Stopped at this turn's step limit (${e}).`;
          super(r, {
            ...t,
            displayInfo: {
              ...t.displayInfo,
              title: "Maximum steps reached",
              detail: r,
              isRetryable: !1
            }
          }), this.maxSteps = e;
        }
        get kind() {
          return "MaxStepsReachedError";
        }
      }
      class j extends $ {
        constructor(e) {
          const t = `This turn's step limit (${e}) needs an in-process agent loop; the network client cannot send it.`;
          super(t, {
            displayInfo: {
              title: "Step limit not supported",
              detail: t,
              isRetryable: !1
            }
          }), this.maxSteps = e;
        }
      }
      class G extends N {
        get kind() {
          return "CancelledError";
        }
      }
      const z = new Set([R.yM.NOT_LOGGED_IN, R.yM.AGENT_REQUIRES_LOGIN, R.yM.AUTH_TOKEN_NOT_FOUND, R.yM.AUTH_TOKEN_EXPIRED, R.yM.INVALID_AUTH_ID, R.yM.UNAUTHORIZED, R.yM.GITHUB_NO_USER_CREDENTIALS, R.yM.GITHUB_USER_NO_ACCESS]),
        H = new Set([R.yM.FREE_USER_USAGE_LIMIT, R.yM.FREE_USER_RATE_LIMIT_EXCEEDED, R.yM.PRO_USER_ONLY, R.yM.PRO_USER_USAGE_LIMIT, R.yM.PRO_USER_RATE_LIMIT_EXCEEDED, R.yM.RATE_LIMITED, R.yM.RATE_LIMITED_CHANGEABLE, R.yM.GENERIC_RATE_LIMIT_EXCEEDED]),
        W = new Set([R.yM.USAGE_PRICING_REQUIRED, R.yM.USAGE_PRICING_REQUIRED_CHANGEABLE]),
        K = new Set([R.yM.BAD_API_KEY, R.yM.BAD_USER_API_KEY, R.yM.OUTDATED_CLIENT]),
        V = new Set([R.yM.USER_ABORTED_REQUEST, R.yM.DEBOUNCED]),
        Y = new Set([R.yM.CUSTOM_MESSAGE]),
        Z = new Map([[A.C.PermissionDenied, "Permission Denied"]]),
        Q = ["NGHTTP2", "ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EPIPE", "socket hang up", "Premature close", "UND_ERR_SOCKET", "ERR_STREAM", "protocol error", "http/2 stream", "ERR_HTTP2_SESSION_ERROR", "Session closed with error code", "connection aborted"],
        X = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_FAIL", "ENODATA", "ESERVFAIL", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ECONNABORTED"]),
        ee = new RegExp(`\\b(${[...X].join("|")})\\b`),
        te = ["IMAGE_TOO_LARGE", "MAX_TOKENS", "CONVERSATION_TOO_LONG", "CONTENT_POLICY", "DEPRECATED", "MAX_MODE_REQUIRED", "MODEL_NO_LONGER_SUPPORTED", "UNSUPPORTED_REGION", "OUTDATED_CLIENT"],
        re = "x-cursor-inference-request-error-type",
        ne = "AgentWebSocketDeliveryAmbiguousError";
      function se(e, t = {}) {
        const {
          requestId: r
        } = t;
        if (e instanceof N) return e;
        if (oe(e)) return function (e, t) {
          const r = ae(e),
            n = r.code,
            s = ce(e),
            o = void 0 === s ? void 0 : function (e) {
              if (void 0 === e.details?.additionalInfo[M]) return e;
              const t = e.clone();
              return void 0 !== t.details && (delete t.details.additionalInfo[M], t.details.equals(new R.ej()) && (t.details = void 0)), t;
            }(s),
            i = {
              title: o?.details?.title,
              detail: o?.details?.detail,
              isRetryable: o?.details?.isRetryable,
              connectCode: n,
              errorCode: o?.error,
              inferenceRequestErrorType: le(r, re) ?? le(e, re),
              errorDetails: o
            },
            a = {
              cause: e,
              requestId: t,
              displayInfo: i,
              ...(!0 === D(s)?.transport ? {
                isTransport: !0
              } : {})
            };
          if (n === A.C.Canceled || n === A.C.Aborted) return ge(e) ? new U(e.message, a) : new G(e.message, a);
          if (void 0 !== o?.error) {
            const t = o.error;
            if (V.has(t)) return new G(me(e, o), a);
            const r = o.details?.analyticsMetadata?.actionRequired;
            if (void 0 !== r && "" !== r) return new F(me(e, o), r, a);
            if (z.has(t)) return new F(me(e, o), "login", a);
            if (H.has(t)) return new F(me(e, o), "upgrade", a);
            if (W.has(t)) return new F(me(e, o), "payment", a);
            if (K.has(t)) return new F(me(e, o), "config", a);
            if (Y.has(t) && !0 !== o.details?.isRetryable) return new $(me(e, o), a);
            if (!1 === o.details?.isRetryable) return new $(me(e, o), a);
          }
          if (n === A.C.Unauthenticated) return new F(e.message, "login", {
            ...a,
            displayInfo: ie(i, "Sign in required", r)
          });
          const c = Z.get(n);
          if (void 0 !== c && !0 !== o?.details?.isRetryable && !ge(e)) return new $(me(e, o), {
            ...a,
            displayInfo: ie(i, c, r)
          });
          return new U(e.message, a);
        }(e, r);
        const n = (0, f.y_)(e);
        if (void 0 !== n) return new $(n.message, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Conversation data missing",
            detail: n.message,
            isRetryable: !1
          }
        });
        const s = function (e) {
          const t = new Set();
          let r = e;
          for (; r instanceof Error && !t.has(r);) {
            if (r.name === he) return r;
            t.add(r), r = r.cause;
          }
          return;
        }(e);
        if (void 0 !== s) return new $(s.message, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Context summarization failed",
            detail: s.message,
            isRetryable: !1
          }
        });
        if (function (e) {
          const t = new Set();
          let r = e;
          for (; r instanceof Error && !t.has(r);) {
            const {
              code: e,
              errcode: n
            } = r;
            if ("ENOSPC" === e || "ERR_SQLITE_ERROR" === e && "number" == typeof n && 13 == (255 & n)) return !0;
            t.add(r), r = r.cause;
          }
          return !1;
        }(e)) return new $(fe, {
          cause: e instanceof Error ? e : void 0,
          requestId: r,
          displayInfo: {
            title: "Out of disk space",
            detail: fe,
            isRetryable: !1
          }
        });
        if (e instanceof Error) {
          if ("AbortError" === e.name) return new G(e.message, {
            cause: e,
            requestId: r
          });
          if (e.name === ne) return new U(e.message, {
            cause: e,
            requestId: r,
            isTransport: !0
          });
          if (ge(e)) return new U(e.message, {
            cause: e,
            requestId: r
          });
        }
        const o = e instanceof Error ? e.message : String(e);
        return new U(o, {
          cause: e instanceof Error ? e : void 0,
          requestId: r
        });
      }
      function oe(e) {
        if (null === e || "object" != typeof e || !("code" in e) || !("name" in e)) return !1;
        if ("ConnectError" === e.name) return !0;
        const t = e;
        return "string" == typeof t.rawMessage && Array.isArray(t.details) && "function" == typeof t.findDetails;
      }
      function ie(e, t, r) {
        return {
          ...e,
          title: e.title || t,
          detail: e.detail || pe(r),
          isRetryable: e.isRetryable ?? !1
        };
      }
      function ae(e) {
        let t = e;
        for (let e = 0; e < 10 && t.code === A.C.Unknown; e++) {
          const e = t.cause;
          if (!oe(e)) break;
          t = e;
        }
        return t;
      }
      function ce(e) {
        let t = e;
        for (let e = 0; e < 10 && oe(t); e++) {
          try {
            const e = t.findDetails?.(R.vj);
            if (void 0 !== e && e.length > 0) return e[0];
          } catch {}
          t = t.cause;
        }
      }
      function le(e, t) {
        const r = e.metadata;
        if (null !== r && "object" == typeof r && "function" == typeof r.get) return r.get(t) ?? void 0;
      }
      function ue(e) {
        let t = e;
        for (let e = 0; e < 10 && "object" == typeof t && null !== t; e++) {
          if (oe(t)) return t;
          t = "cause" in t ? t.cause : void 0;
        }
      }
      function de(e) {
        const t = ue(e);
        return void 0 === t ? void 0 : ae(t);
      }
      function pe(e) {
        const t = e.rawMessage;
        return "string" == typeof t ? t : e.message.replace(/^\[[a-z_]+\] /, "");
      }
      function me(e, t) {
        if (t?.details) {
          const {
            title: r,
            detail: n
          } = t.details;
          return r && n ? `${r} ${n}` : r || n || e.message;
        }
        return e.message;
      }
      const he = "SummaryPlaceholderRejectedError";
      const fe = "Out of disk space. Free some space and try again.";
      function ge(e) {
        const t = new Set();
        let r = e;
        for (; r instanceof Error && !t.has(r);) {
          t.add(r);
          const e = `${r.name}: ${r.message}`;
          if (Q.some(t => e.includes(t)) || ee.test(e)) return !0;
          const n = r.code;
          if ("string" == typeof n && (Q.some(e => n.includes(e)) || X.has(n))) return !0;
          r = r.cause;
        }
        return !1;
      }
      function ye(e) {
        return Q.some(t => e.includes(t)) || ee.test(e);
      }
      function we(e) {
        return !0 === e.isTransport || (e.cause instanceof Error ? ge(e.cause) : ye(e.message));
      }
      function ve(e) {
        return e instanceof N && e.cause instanceof Error ? ge(e.cause) : e instanceof Error ? ge(e) : "string" == typeof e && ye(e);
      }
      function _e(e) {
        return void 0 !== e && e > 0;
      }
      function be(e) {
        return e + 1;
      }
      function Se(e) {
        return Object.defineProperty(e, "code", {
          value: "connection_stalled",
          enumerable: !0,
          configurable: !0
        }), e;
      }
      function ke(e) {
        const {
          cause: t,
          requestId: r,
          transportErrorRetries: n,
          connectCode: s
        } = e;
        return _e(n) ? Se(new U("Connection stalled repeatedly", {
          cause: t,
          requestId: r,
          displayInfo: {
            title: "Connection stalled",
            detail: `The connection stalled ${be(n)} times. Please check your network connection and try again.`,
            isRetryable: !0,
            connectCode: s
          }
        })) : Se(new U("Connection stalled", {
          cause: t,
          requestId: r,
          displayInfo: {
            title: "Connection stalled",
            detail: "The connection stalled. Please try again.",
            isRetryable: !0,
            connectCode: s
          }
        }));
      }
      function Ie(e) {
        let t = e.cause;
        for (let e = 0; e < 10 && void 0 !== t; e++) {
          if (t instanceof Error && "AbortError" === t.name) return !0;
          if (oe(t) && (t.code === A.C.Canceled || t.code === A.C.Aborted)) return !0;
          t = null !== t && "object" == typeof t && "cause" in t ? t.cause : void 0;
        }
        return !1;
      }
      var xe = r(16090),
        Ee = function (e, t, r) {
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
        Ce = function (e) {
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
      class Te extends Error {
        constructor(e) {
          super(e), this.name = "LostConnection";
        }
      }
      class Pe {
        constructor(e, t, r) {
          this.serverStream = e, this.clientStream = t, this.controlledExecManager = r;
        }
        async run(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Ee(t, (0, n.VI)(e.withName("ClientExecController.run")), !1);
            const r = [];
            try {
              for await (const t of this.serverStream) {
                if ((0, P.isMessage)(t, b.Nv)) {
                  this.controlledExecManager.handleControlMessage(t);
                  continue;
                }
                const s = (async () => {
                  const r = {
                    stack: [],
                    error: void 0,
                    hasError: !1
                  };
                  try {
                    let s, o;
                    if (t.spanContext) {
                      const r = t.spanContext;
                      s = (0, n.V5)({
                        traceId: r.traceId,
                        spanId: r.spanId,
                        traceFlags: r.traceFlags ?? 1
                      }, "exec.handle", e), o = (0, n.fU)(s);
                    } else s = e;
                    Ee(r, o ? new n.r2(s, o) : void 0, !1);
                    const i = this.controlledExecManager.handle(s, t);
                    for await (const e of i) await this.clientStream.write(e);
                  } catch (e) {
                    r.error = e, r.hasError = !0;
                  } finally {
                    Ce(r);
                  }
                })();
                r.push(s);
              }
              await Promise.all(r);
            } catch (e) {
              if (e instanceof xe.T && "protocol error: missing EndStreamResponse" === e.rawMessage) throw new Te(e.message);
              if (e instanceof xe.T && e.code === A.C.Aborted) {
                const t = e.cause;
                if (t instanceof Error && "code" in t && "string" == typeof t.code && t.code.includes("ERR_STREAM_WRITE_AFTER_END")) throw new Te(e.message);
              } else {
                if (e instanceof T.W2) throw new Te(e.message);
                if (e instanceof xe.T && e.code === A.C.Internal) {
                  const t = e.cause;
                  if (t instanceof Error && t.message.includes("NGHTTP2_PROTOCOL_ERROR")) throw new Te(e.message);
                }
              }
              throw e;
            }
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            Ce(t);
          }
        }
      }
      var Ae = r(38812),
        Je = function (e, t, r) {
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
        Re = function (e) {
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
      const Be = (0, y.h)("ClientInteractionController"),
        Me = new Set(["askQuestionInteractionQuery", "switchModeRequestQuery", "mcpAuthRequestQuery", "connectScmRequestQuery"]);
      class qe {
        constructor(e, t, r, n) {
          this.interactionStream = e, this.interactionListener = t, this.queryResponseStream = r, this.stallSuspender = n, this.pendingHumanQueries = 0;
        }
        async run(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = Je(t, (0, n.VI)(e.withName("ClientInteractionController.run")), !1);
            e = r.ctx;
            let s,
              o = Promise.resolve();
            for await (const t of this.interactionStream) {
              const r = () => "interactionQuery" === t.case ? this.handleInteractionQuery(e, t.value) : this.handleInteractionUpdate(e, t.value);
              o = o.then(r).catch(r => {
                Be.error(e, "Error handling interaction message", r, {
                  messageCase: t.case
                }), s ??= r;
              });
            }
            if (await o, void 0 !== s) throw s;
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            Re(t);
          }
        }
        async handleInteractionUpdate(e, t) {
          await this.interactionListener.sendUpdate(e, t);
        }
        handleInteractionQuery(e, t) {
          const r = void 0 !== t.query.case && Me.has(t.query.case);
          let n = !1;
          const s = () => {
            r && !n && (n = !0, this.pendingHumanQueries--, 0 === this.pendingHumanQueries && this.stallSuspender?.setPaused(!1));
          };
          r && (this.pendingHumanQueries++, 1 === this.pendingHumanQueries && this.stallSuspender?.setPaused(!0)), (async () => this.interactionListener.query(e, t))().catch(r => {
            const n = (0, Ae.oF)(t, "The client could not show this request to the user");
            if (!(n instanceof v.Y5)) throw r;
            return Be.error(e, "Error handling interaction query; answering with a fail-closed response", {
              queryCase: t.query.case,
              error: r
            }), n;
          }).then(e => (s(), this.queryResponseStream.write(e))).catch(t => {
            Be.error(e, "Error handling interaction query", t);
          }).finally(s);
        }
      }
      async function Oe(e, t) {
        let r;
        try {
          r = await e(t.signal);
        } catch (e) {
          if (t.isCanceled()) throw new G("User aborted request");
          throw new $("Failed to mint LLM Gateway credential", {
            cause: e instanceof Error ? e : void 0,
            requestId: t.requestId
          });
        }
        if (void 0 === r) throw new $("LLM Gateway credential minter returned no credential", {
          requestId: t.requestId
        });
        if ("" === r.bearerToken.trim()) throw new $("LLM Gateway credential minter returned an empty bearer token", {
          requestId: t.requestId
        });
        return new v.Ibo({
          bearerToken: r.bearerToken
        });
      }
      var De = r(46144),
        Ne = r(89396),
        Ue = r(65716);
      const Fe = 15728640,
        $e = 1048576,
        Le = (0, De.Pu)("agent_client.request_context_blob.prepared", {
          description: "Prepared RequestContext blob references"
        }),
        je = (0, De.v5)("agent_client.request_context_blob.bytes", {
          description: "Serialized RequestContext bytes staged by the client"
        }),
        Ge = (0, De.v5)("agent_client.request_context_blob.preparation_ms", {
          description: "Time to hydrate, serialize, and hash RequestContext"
        });
      function ze(e) {
        switch (e.action.case) {
          case "userMessageAction":
          case "subscriptionNotificationAction":
          case "resumeAction":
          case "executePlanAction":
            return e.action.value;
          default:
            return;
        }
      }
      class He {
        constructor(e, t = 62914560) {
          this.parent = e, this.maxTransientBytes = t, this.transientBlobs = new Map(), this.persistedBlobIds = new Set(), this.transientBytes = 0;
        }
        seed(e, t) {
          return this.seedAll([{
            blobId: e,
            blobData: t
          }]);
        }
        seedAll(e) {
          const t = new Map();
          for (const {
            blobId: r,
            blobData: n
          } of e) t.set((0, f.nj)(r), n.byteLength);
          let r = this.transientBytes;
          for (const [e, n] of t) r -= this.transientBlobs.get(e)?.byteLength ?? 0, r += n;
          if (r > this.maxTransientBytes) return !1;
          for (const {
            blobId: t,
            blobData: r
          } of e) this.transientBlobs.set((0, f.nj)(t), r);
          return this.transientBytes = r, !0;
        }
        has(e) {
          return this.transientBlobs.has((0, f.nj)(e));
        }
        hasAll(e) {
          return e.every(e => this.has(e));
        }
        async getBlob(e, t) {
          const r = (0, f.nj)(t),
            n = this.transientBlobs.get(r);
          return void 0 === n ? await this.parent.getBlob(e, t) : n;
        }
        async persistForRemoteRead(e, t) {
          const r = (0, f.nj)(t),
            n = this.transientBlobs.get(r);
          void 0 === n || this.persistedBlobIds.has(r) || (await (0, Ue.O$)(() => this.parent.setBlob(e, t, n), 2), this.persistedBlobIds.add(r));
        }
        async setBlob(e, t, r) {
          await this.parent.setBlob(e, t, r);
        }
        async setBlobLocallyOnly(e, t, r) {
          await this.parent.setBlobLocallyOnly(e, t, r);
        }
        async flush(e) {
          await this.parent.flush(e);
        }
      }