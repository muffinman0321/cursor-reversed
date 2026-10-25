function je(e) {
      const t = qe(e);
      function r(e) {
        const r = function (e, t) {
          const r = (0, Te.Qg)(t.method, e.binaryOptions, e.jsonOptions, e);
          return async function (n) {
            Pe(n);
            const s = (0, Fe.xk)(n.header.get(le.Z_));
            if (null == s) return Je;
            if (n.method !== Le) return Re;
            const o = me(n.header.get(le.hR), e.maxTimeoutMs),
              i = oe(Object.assign(Object.assign({}, t), {
                requestMethod: n.method,
                protocolName: $e,
                timeoutMs: o.timeoutMs,
                shutdownSignal: e.shutdownSignal,
                requestSignal: n.signal,
                requestHeader: n.header,
                url: n.url,
                responseHeader: {
                  [le.Z_]: s.binary ? Fe.y : Fe.q2
                },
                responseTrailer: {
                  [le.OJ]: "0"
                },
                contextValues: n.contextValues
              })),
              a = ge(e.acceptCompression, n.header.get(le.LB), n.header.get(le.JA), le.JA);
            a.response && i.responseHeader.set(le.LB, a.response.name);
            const c = (0, fe.Fs)(n.body, (0, fe.p_)(() => {
                if (a.error) throw a.error;
                if (o.error) throw o.error;
              }), (0, fe.pY)(e.readMaxBytes), (0, fe.ew)(a.request, e.readMaxBytes), (0, fe.uv)(r.getI(s.binary))),
              l = Ee(t, i, e.interceptors)(c)[Symbol.asyncIterator](),
              u = (0, fe.Fs)({
                [Symbol.asyncIterator]: () => ({
                  next: () => l.next(),
                  throw: e => {
                    var t, r;
                    return i.abort(e), null !== (r = null === (t = l.throw) || void 0 === t ? void 0 : t.call(l, e)) && void 0 !== r ? r : Promise.reject({
                      done: !0
                    });
                  },
                  return: e => {
                    var t, r;
                    return i.abort(), null !== (r = null === (t = l.return) || void 0 === t ? void 0 : t.call(l, e)) && void 0 !== r ? r : Promise.resolve({
                      done: !0,
                      value: e
                    });
                  }
                })
              }, (0, fe.XO)(r.getO(s.binary)), (0, fe.fM)(a.response, e.compressMinBytes), (0, fe.yQ)(), (0, fe.du)(e => {
                i.abort(), e instanceof ee.T ? (0, he.u)(i.responseTrailer, e) : void 0 !== e && (0, he.u)(i.responseTrailer, new ee.T("internal error", re.C.Internal, void 0, void 0, e));
              }), {
                propagateDownStreamError: !0
              });
            return Object.assign(Object.assign({}, Ae), {
              body: await (0, fe.zm)(u),
              header: i.responseHeader,
              trailer: i.responseTrailer
            });
          };
        }(t, e);
        return Object.assign(r, {
          protocolNames: [$e],
          allowedMethods: [Le],
          supportedContentType: we(Fe.Bp),
          requestPath: (0, ve.j)("/", e.service, e.method),
          service: e.service,
          method: e.method
        });
      }
      return r.protocolName = $e, r;
    }
    var Ge = __webpack_require__(82371),
      ze = __webpack_require__(63323),
      He = __webpack_require__(90448),
      We = __webpack_require__(24457),
      Ke = __webpack_require__(98238);
    function Ve(e, t) {
      if (null === e) return {};
      const r = /^\d{1,10}$/.exec(e);
      if (null === r) return {
        error: new ee.T(`protocol error: invalid connect timeout value: ${e}`, re.C.InvalidArgument)
      };
      const n = parseInt(r[0]);
      return n > t ? {
        timeoutMs: n,
        error: new ee.T(`timeout ${n}ms must be <= ${t}`, re.C.InvalidArgument)
      } : {
        timeoutMs: parseInt(r[0])
      };
    }
    const Ye = "connect",
      Ze = "encoding",
      Qe = "compression",
      Xe = "message";
    var et = __webpack_require__(68451);
    const tt = "1";
    function rt(e) {
      const t = e.get(We._U);
      if (null === t) throw new ee.T(`missing required header: set ${We._U} to "${tt}"`, re.C.InvalidArgument);
      if (t !== tt) throw new ee.T(`${We._U} must be "${tt}": got "${t}"`, re.C.InvalidArgument);
    }
    const nt = "connect",
      st = "POST",
      ot = "GET";
    function it(e) {
      const t = qe(e),
        r = (0, ze.Q8)(t.jsonOptions);
      function n(e) {
        let n, s;
        const o = (0, Te.Qg)(e.method, t.binaryOptions, t.jsonOptions, t);
        if (e.kind === y.MethodKind.Unary) s = Ge.aq, n = function (e, t, r) {
          return async function (n) {
            const s = n.method == ot;
            if (s && t.method.idempotency != y.MethodIdempotency.NoSideEffects) return Re;
            const o = new URL(n.url).searchParams,
              i = s ? o.get(Qe) : n.header.get(We.kq),
              a = s ? (0, Ge.lZ)(o.get(Ze)) : (0, Ge.xk)(n.header.get(We.Z_));
            if (null == a || a.stream) return Je;
            const c = Ve(n.header.get(We.hR), e.maxTimeoutMs),
              l = oe(Object.assign(Object.assign({}, t), {
                requestMethod: n.method,
                protocolName: nt,
                timeoutMs: c.timeoutMs,
                shutdownSignal: e.shutdownSignal,
                requestSignal: n.signal,
                requestHeader: n.header,
                url: n.url,
                responseHeader: {
                  [We.Z_]: a.binary ? Ge.Vs : Ge.Br
                },
                contextValues: n.contextValues
              })),
              u = ge(e.acceptCompression, i, n.header.get(We.Eu), We.Eu);
            let d,
              p = Ae.status;
            try {
              if (e.requireConnectProtocolHeader && (s ? function (e) {
                const t = e.get(Ye);
                if (null === t) throw new ee.T(`missing required parameter: set ${Ye} to "v${tt}"`, re.C.InvalidArgument);
                if (t !== `v${tt}`) throw new ee.T(`${Ye} must be "v${tt}": got "${t}"`, re.C.InvalidArgument);
              }(o) : rt(n.header)), u.error) throw u.error;
              if (c.error) throw c.error;
              let i;
              i = s ? await async function (e, t, r) {
                var n;
                const s = r.get("base64"),
                  o = null !== (n = r.get(Xe)) && void 0 !== n ? n : "";
                let i;
                i = "1" === s ? y.protoBase64.dec(o) : new TextEncoder().encode(o);
                t && (i = await t.decompress(i, e));
                return i;
              }(e.readMaxBytes, u.request, o) : await async function (e, t, r) {
                if ("object" == typeof r.body && null !== r.body && Symbol.asyncIterator in r.body) {
                  let n = await (0, fe.Xw)(r.body, e, r.header.get(We.qs));
                  return t && (n = await t.decompress(n, e)), n;
                }
                return r.body;
              }(e.readMaxBytes, u.request, n);
              const p = function (e, t, r, n) {
                  if (n instanceof Uint8Array) return r.getI(t).parse(n);
                  if (t) throw new ee.T("received parsed JSON request body, but content-type indicates binary format", re.C.Internal);
                  try {
                    return e.I.fromJson(n);
                  } catch (e) {
                    throw ee.T.from(e, re.C.InvalidArgument);
                  }
                }(t.method, a.binary, r, i),
                m = await async function (e, t, r, n) {
                  const s = (0, be.$)(async r => ({
                      message: (0, _e.S)(e.method.O, await e.impl(r.message, Object.assign(Object.assign({}, t), {
                        service: r.service,
                        method: r.method,
                        requestHeader: r.header,
                        values: r.contextValues,
                        signal: r.signal
                      }))),
                      stream: !1,
                      service: r.service,
                      method: r.method,
                      header: t.responseHeader,
                      trailer: t.responseTrailer
                    }), n),
                    {
                      message: o
                    } = await s({
                      init: {
                        method: t.requestMethod
                      },
                      message: r,
                      url: t.url,
                      signal: t.signal,
                      service: e.service,
                      method: e.method,
                      header: t.requestHeader,
                      contextValues: t.values,
                      stream: !1
                    });
                  return o;
                }(t, l, p, e.interceptors);
              d = r.getO(a.binary).serialize(m);
            } catch (t) {
              let r;
              r = t instanceof ee.T ? t : new ee.T("internal error", re.C.Internal, void 0, void 0, t), p = (0, Ke.r)(r.code), l.responseHeader.set(We.Z_, Ge.Br), r.metadata.forEach((e, t) => {
                l.responseHeader.set(t, e);
              }), d = (0, He.Bm)(r, e.jsonOptions);
            } finally {
              l.abort();
            }
            u.response && d.byteLength >= e.compressMinBytes && (d = await u.response.compress(d), l.responseHeader.set(We.kq, u.response.name));
            const m = (0, et.E)(l.responseHeader, l.responseTrailer);
            return m.set(We.qs, d.byteLength.toString(10)), {
              status: p,
              body: (0, fe.T$)([d]),
              header: m
            };
          };
        }(t, e, o);else s = Ge.jE, n = function (e, t, r, n) {
          return async function (s) {
            Pe(s);
            const o = (0, Ge.xk)(s.header.get(We.Z_));
            if (null == o || !o.stream) return Je;
            if (s.method !== st) return Re;
            const i = Ve(s.header.get(We.hR), e.maxTimeoutMs),
              a = oe(Object.assign(Object.assign({}, t), {
                requestMethod: s.method,
                protocolName: nt,
                timeoutMs: i.timeoutMs,
                shutdownSignal: e.shutdownSignal,
                requestSignal: s.signal,
                requestHeader: s.header,
                url: s.url,
                responseHeader: {
                  [We.Z_]: o.binary ? Ge.Sg : Ge.yU
                },
                contextValues: s.contextValues
              })),
              c = ge(e.acceptCompression, s.header.get(We.jL), s.header.get(We.dk), We.dk);
            c.response && a.responseHeader.set(We.jL, c.response.name);
            const l = (0, fe.Fs)(s.body, (0, fe.p_)(() => {
                if (e.requireConnectProtocolHeader && rt(s.header), c.error) throw c.error;
                if (i.error) throw i.error;
              }), (0, fe.pY)(e.readMaxBytes), (0, fe.ew)(c.request, e.readMaxBytes), (0, fe.uv)(r.getI(o.binary), 2)),
              u = Ee(t, a, e.interceptors)(l)[Symbol.asyncIterator](),
              d = (0, fe.Fs)({
                [Symbol.asyncIterator]: () => ({
                  next: () => u.next(),
                  throw: e => {
                    var t, r;
                    return a.abort(e), null !== (r = null === (t = u.throw) || void 0 === t ? void 0 : t.call(u, e)) && void 0 !== r ? r : Promise.reject({
                      done: !0
                    });
                  },
                  return: e => {
                    var t, r;
                    return a.abort(), null !== (r = null === (t = u.return) || void 0 === t ? void 0 : t.call(u, e)) && void 0 !== r ? r : Promise.resolve({
                      done: !0,
                      value: e
                    });
                  }
                })
              }, (0, fe.XO)(r.getO(o.binary)), (0, fe.du)(e => {
                a.abort();
                const t = {
                  metadata: a.responseTrailer
                };
                return e instanceof ee.T ? t.error = e : void 0 !== e && (t.error = new ee.T("internal error", re.C.Internal, void 0, void 0, e)), {
                  flags: 2,
                  data: n.serialize(t)
                };
              }), (0, fe.fM)(c.response, e.compressMinBytes), (0, fe.yQ)(), {
                propagateDownStreamError: !0
              });
            return Object.assign(Object.assign({}, Ae), {
              body: await (0, fe.zm)(d),
              header: a.responseHeader
            });
          };
        }(t, e, o, r);
        const i = [st];
        return e.method.idempotency === y.MethodIdempotency.NoSideEffects && i.push(ot), Object.assign(n, {
          protocolNames: [nt],
          supportedContentType: we(s),
          allowedMethods: i,
          requestPath: (0, ve.j)("/", e.service, e.method),
          service: e.service,
          method: e.method
        });
      }
      return n.protocolName = nt, n;
    }
    function at(e) {
      const t = ct(e),
        r = [];
      return {
        handlers: r,
        service(e, n, s) {
          const {
            protocols: o
          } = ct(s, t);
          return r.push(...function (e, t) {
            return Object.entries(e.methods).map(([, e]) => Oe(e, t));
          }(function (e, t) {
            const r = {
              service: e,
              methods: {}
            };
            for (const [n, s] of Object.entries(e.methods)) {
              let o = t[n];
              if ("function" == typeof o) o = o.bind(t);else {
                const t = `${e.typeName}.${s.name} is not implemented`;
                o = function () {
                  throw new ee.T(t, re.C.Unimplemented);
                };
              }
              r.methods[n] = ie(e, s, o);
            }
            return r;
          }(e, n), o)), this;
        },
        rpc(e, n, s, o) {
          let i, a, c, l;
          "typeName" in e ? (i = e, a = n, c = s, l = o) : (i = Object.assign(Object.assign({}, e.service), {
            methods: {}
          }), a = e, c = n, l = s);
          const {
            protocols: u
          } = ct(l, t);
          return r.push(Oe(ie(i, a, c), u)), this;
        }
      };
    }
    function ct(e, t) {
      if (t && !e) return t;
      const r = t ? Object.assign(Object.assign({}, qe(t.options)), e) : Object.assign(Object.assign({}, e), qe(null != e ? e : {})),
        n = [];
      if (!1 !== (null == e ? void 0 : e.grpc) && n.push(je(r)), !1 !== (null == e ? void 0 : e.grpcWeb) && n.push(Ue(r)), !1 !== (null == e ? void 0 : e.connect) && n.push(it(r)), 0 === n.length) throw new ee.T("cannot create handler, all protocols are disabled", re.C.InvalidArgument);
      return {
        options: r,
        protocols: n
      };
    }
    function lt(e, t) {
      let r;
      const n = new Promise((t, n) => {
        const s = () => n((0, ne.xz)(e));
        if (e.aborted) return s();
        e.addEventListener("abort", s), r = () => e.removeEventListener("abort", s);
      });
      return Promise.race([n, t]).finally(r);
    }
    var ut = __webpack_require__(94831),
      dt = __webpack_require__(67963),
      pt = __webpack_require__(17479);
    const mt = {
        service: "aiserver.v1.InferenceService",
        method: "RunInference"
      },
      ht = "agent_host.module.backend_response_redecoded";
    function ft(e, t, r) {
      return t instanceof e.O ? t : (r(), e.O.fromBinary(t.toBinary()));
    }
    function gt(e, t, r, n = () => {}) {
      const s = e => {
          let r = !1;
          return () => {
            if (!r) {
              r = !0, t(`${e.name}: response decoded by the host's ${e.O.typeName} class; decoded again with this generation's`);
              try {
                n(e.name);
              } catch (r) {
                t(`${e.name}: foreign response not counted: ${(0, pt.g)(r)}`);
              }
            }
          };
        },
        o = (e, t) => ({
          async *[Symbol.asyncIterator]() {
            const r = s(e);
            for await (const n of t) yield ft(e, n, r);
          }
        }),
        i = e => {
          const t = function (e, t) {
            if (e instanceof t || !(e instanceof Error) || "ConnectError" !== e.name) return;
            const r = "code" in e ? e.code : void 0;
            if ("number" != typeof r) return;
            const n = "rawMessage" in e ? e.rawMessage : void 0,
              s = "metadata" in e ? e.metadata : void 0,
              o = "details" in e ? e.details : void 0;
            return {
              message: e.message,
              rawMessage: "string" == typeof n ? n : void 0,
              code: r,
              metadata: s instanceof Headers ? s : void 0,
              details: Array.isArray(o) ? o.filter(yt) : [],
              cause: e.cause
            };
          }(e, r);
          if (void 0 === t) return e;
          const n = new r(t.rawMessage ?? t.message, t.code, t.metadata, void 0, t.cause ?? e);
          return n.details = t.details, n;
        },
        a = {
          async unary(...t) {
            const r = t[1];
            try {
              const n = await e.unary(...t);
              return {
                ...n,
                message: ft(r, n.message, s(r))
              };
            } catch (e) {
              throw i(e);
            }
          },
          async stream(...r) {
            const [n, s] = r;
            n.typeName === mt.service && s.name === mt.method && (r[5] = function (e, t) {
              return {
                async *[Symbol.asyncIterator]() {
                  for await (const r of e) r instanceof I.jR && "invokeModel" === r.message.case && t(`RunInference invocation=${r.message.value.invocationId}`), yield r;
                }
              };
            }(r[5], t));
            try {
              const t = await e.stream(...r);
              return {
                ...t,
                message: o(s, (a = t.message, {
                  async *[Symbol.asyncIterator]() {
                    try {
                      yield* a;
                    } catch (e) {
                      throw i(e);
                    }
                  }
                }))
              };
            } catch (e) {
              throw i(e);
            }
            var a;
          }
        };
      return a;
    }
    function yt(e) {
      return "object" == typeof e && null !== e && "type" in e && "string" == typeof e.type && "value" in e && e.value instanceof Uint8Array;
    }
    var wt = __webpack_require__(95981),
      vt = __webpack_require__(95226),
      _t = __webpack_require__(3411),
      bt = __webpack_require__(90991),
      St = __webpack_require__(24725),
      kt = __webpack_require__(55094),
      It = __webpack_require__(91434);
    const xt = (0, p.h)("SimpleExecManager");
    Error;
    class Et {
      constructor(e, t, r, n = 0, s = new Map()) {
        this.ctx = e, this.client = t, this.server = r, this.nextId = n, this.streamMap = s, this.heartbeatTimers = new Map(), this.run(), this.ctx.signal.addEventListener("abort", () => {
          const e = Array.from(this.streamMap.keys());
          for (const t of e) this.clearHeartbeatTimer(t), this.writeAbort(t);
        }, {
          once: !0
        });
      }
      async writeAbort(e) {
        try {
          await this.client.write((0, bt.eJ8)(new kt.Nv({
            message: {
              case: "abort",
              value: new kt.dX({
                id: e
              })
            }
          }), X.Y.UNSPECIFIED));
        } catch (t) {
          xt.debug(this.ctx, "exec abort not delivered; client stream closed", {
            id: e,
            error: t
          });
        }
      }
      startHeartbeatTimer(e) {
        this.clearHeartbeatTimer(e), this.heartbeatTimers.set(e, setTimeout(() => {
          this.heartbeatTimers.delete(e);
          this.streamMap.get(e);
        }, 1e4));
      }
      clearHeartbeatTimer(e) {
        const t = this.heartbeatTimers.get(e);
        t && (clearTimeout(t), this.heartbeatTimers.delete(e));
      }
      async run() {
        for await (const e of this.server) if ((0, bt.EYX)(e)) {
          this.startHeartbeatTimer(e.id);
          const t = this.streamMap.get(e.id);
          if (t) try {
            await t.write(e);
          } catch (e) {
            if (!(e instanceof It.W2)) throw e;
          } else xt.error(this.ctx, "no resolver found for message", {
            message: (0, bt.qhh)(e, St.P$.STORAGE_FOR_LOGGING, {
              enforcing: !0,
              redactUnallowedFieldsInsteadOfThrowing: !0
            })
          });
        } else if ("heartbeat" === e.message.case) this.startHeartbeatTimer(e.message.value.id);else if ("streamClose" === e.message.case) {
          this.clearHeartbeatTimer(e.message.value.id);
          const t = e.message.value.id,
            r = this.streamMap.get(t);
          r && (r.close(), this.streamMap.delete(t));
        } else if ("throw" === e.message.case) {
          this.clearHeartbeatTimer(e.message.value.id);
          const t = e.message.value.id,
            r = this.streamMap.get(t);
          if (r) {
            const n = new Error(e.message.value.error.unwrap(St.P$.UNSAFE_ALWAYS_ALLOWED));
            e.message.value.stackTrace && (n.stack = e.message.value.stackTrace.unwrap(St.P$.UNSAFE_ALWAYS_ALLOWED)), "EXEC_BACKEND_UNAVAILABLE" === e.message.value.errorCode ? n.name = "ExecBackendUnavailableError" : "AGENT_EXEC_STREAM_START_TIMEOUT" === e.message.value.errorCode && (n.name = "AgentExecStreamStartTimeoutError"), r.throw(n), this.streamMap.delete(t);
          }
        }
      }
      async *createExecInstance(e, t) {
        const r = this.nextId++,
          n = t(r),
          s = (0, It.Jt)();
        this.streamMap.set(r, s), e.signal && (e.signal.aborted ? (s.close(), this.streamMap.delete(r)) : e.signal.addEventListener("abort", () => {
          this.clearHeartbeatTimer(r), this.writeAbort(r);
        }, {
          once: !0
        })), await this.client.write(n), this.startHeartbeatTimer(r);
        try {
          for await (const e of s) yield e;
        } finally {
          this.clearHeartbeatTimer(r), this.streamMap.delete(r);
        }
      }
    }
    class Ct {
      constructor(e, t = X.Y.UNSPECIFIED) {
        this.redacted = e, this.privacyMode = t;
      }
      async *createExecInstance(e, t) {
        const r = e => (0, bt.nJ0)(t(e), this.privacyMode);
        for await (const t of this.redacted.createExecInstance(e, r)) yield (0, bt.qhh)(t, St.P$.UNSAFE_ALWAYS_ALLOWED);
      }
    }
    var Tt = __webpack_require__(54386),
      Pt = __webpack_require__(47030);
    class At {
      constructor() {
        this.sealedEligibleRemoteGetCount = 0, this.sealedBatchWidthMax = 0, this.sealedProjectedPostCount = 0, this.openBatchWidth = 0, this.sealScheduled = !1;
      }
      observe() {
        this.openBatchWidth++, this.sealScheduled || (this.sealScheduled = !0, queueMicrotask(() => {
          this.sealOpenBatch();
        }));
      }
      getSnapshot() {
        const e = this.sealedEligibleRemoteGetCount + this.openBatchWidth,
          t = this.sealedProjectedPostCount + (this.openBatchWidth > 0 ? Math.ceil(this.openBatchWidth / 32) : 0);
        return {
          eligibleRemoteGetCount: e,
          batchWidthMax: Math.max(this.sealedBatchWidthMax, this.openBatchWidth),
          projectedPostCount: t
        };
      }
      sealOpenBatch() {
        const e = this.openBatchWidth;
        this.openBatchWidth = 0, this.sealScheduled = !1, 0 !== e && (this.sealedEligibleRemoteGetCount += e, this.sealedBatchWidthMax = Math.max(this.sealedBatchWidthMax, e), this.sealedProjectedPostCount += Math.ceil(e / 32));
      }
    }
    var Jt = function (e, t, r) {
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
      Rt = function (e) {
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
    const Bt = (0, p.h)("RemoteKvManager"),
      Mt = (0, Y.v5)("agent_kv.remote.get_blob.duration_ms", {
        description: "Duration of getBlob operations in milliseconds"
      }),
      qt = (0, Y.v5)("agent_kv.remote.set_blob.duration_ms", {
        description: "Duration of setBlob operations in milliseconds"
      });
    class Ot {
      constructor(e, t, r, n = {}) {
        this.serverStream = t, this.clientStream = r, this.pendingRequests = new Map(), this.nextId = 0, this.getBlobShadowCoalescer = !0 === n.observeGetBlobShadowBatches ? new At() : void 0, this.startListening(e);
      }
      getBlobShadowSnapshot() {
        return this.getBlobShadowCoalescer?.getSnapshot();
      }
      rejectPendingRequests(e) {
        for (const [t, {
          reject: r
        }] of this.pendingRequests) r(e);
        this.pendingRequests.clear();
      }
      async startListening(e) {
        try {
          for await (const t of this.clientStream) this.handleClientMessage(e, t);
          this.rejectPendingRequests(new Error("KV stream closed"));
        } catch (t) {
          Bt.error(e, "Error in KV manager listener:", t), this.rejectPendingRequests(new Error("KV stream closed"));
        }
      }
      handleClientMessage(e, t) {
        const r = t.id,
          n = this.pendingRequests.get(r);
        n ? (this.pendingRequests.delete(r), n.resolve(t)) : Bt.warn(e, "Received KV response for unknown request ID", {
          id: r
        });
      }
      async getBlob(e, t) {
        const r = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const n = Jt(r, (0, m.VI)(e.withName("RemoteKvManager.getBlob")), !1),
            s = performance.now();
          try {
            const e = this.nextId++;
            let r, s;
            const o = new Promise((e, t) => {
              r = e, s = t;
            });
            this.pendingRequests.set(e, {
              resolve: r,
              reject: s
            }), this.getBlobShadowCoalescer?.observe();
            const i = (0, m.mJ)(n.ctx);
            await this.serverStream.write((0, bt.xch)(new Tt.km({
              id: e,
              message: {
                case: "getBlobArgs",
                value: {
                  blobId: (0, Pt.Fo)(t)
                }
              },
              spanContext: i ? new kt.Kg(i) : void 0
            }), X.Y.UNSPECIFIED));
            const a = await o;
            if ("getBlobResult" !== a.message.case) throw new Error(`Unexpected response type: ${a.message.case}`);
            if (a.message.value.error) throw new Error(a.message.value.error.message.unwrap(St.P$.UNSAFE_ALWAYS_ALLOWED));
            return n.span.setAttribute("blobLength", a.message.value.blobData?.length ?? 0), a.message.value.blobData?.unwrap(St.P$.UNSAFE_ALWAYS_ALLOWED);
          } finally {
            const t = performance.now() - s;
            Mt.histogram(e, t);
          }
        } catch (e) {
          r.error = e, r.hasError = !0;
        } finally {
          Rt(r);
        }
      }
      async setBlob(e, t, r) {
        const n = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const s = Jt(n, (0, m.VI)(e.withName("RemoteKvManager.setBlob")), !1);
          s.span.setAttribute("blobLength", r.length);
          const o = performance.now();
          try {
            const e = this.nextId++;
            let n, o;
            const i = new Promise((e, t) => {
              n = e, o = t;
            });
            this.pendingRequests.set(e, {
              resolve: n,
              reject: o
            });
            const a = (0, m.mJ)(s.ctx);
            await this.serverStream.write((0, bt.xch)(new Tt.km({
              id: e,
              message: {
                case: "setBlobArgs",
                value: {
                  blobId: (0, Pt.Fo)(t),
                  blobData: (0, Pt.Fo)(r)
                }
              },
              spanContext: a ? new kt.Kg(a) : void 0
            }), X.Y.UNSPECIFIED));
            const c = await i;
            if ("setBlobResult" !== c.message.case) throw new Error(`Unexpected response type: ${c.message.case}`);
            if (c.message.value.error) throw new Error(c.message.value.error.message.unwrap(St.P$.UNSAFE_ALWAYS_ALLOWED));
          } finally {
            const t = performance.now() - o;
            qt.histogram(e, t);
          }
        } catch (e) {
          n.error = e, n.hasError = !0;
        } finally {
          Rt(n);
        }
      }
      async setBlobLocallyOnly(e, t, r) {
        return Promise.resolve();
      }
      flush(e) {
        return Promise.resolve();
      }
    }
    var Dt,
      Nt,
      Ut,
      Ft = __webpack_require__(60431),
      $t = __webpack_require__(69584),
      Lt = __webpack_require__(67918),
      jt = __webpack_require__(69745),
      Gt = __webpack_require__(56151),
      zt = __webpack_require__(49273),
      Ht = __webpack_require__(70656),
      Wt = __webpack_require__(36781),
      Kt = __webpack_require__(48826),
      Vt = function (e, t, r, n) {
        if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
        if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
        return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
      },
      Yt = function (e, t, r, n, s) {
        if ("m" === n) throw new TypeError("Private method is not writable");
        if ("a" === n && !s) throw new TypeError("Private accessor was defined without a setter");
        if ("function" == typeof t ? e !== t || !s : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
        return "a" === n ? s.call(e, r) : s ? s.value = r : t.set(e, r), r;
      };
    class Zt {
      constructor() {
        Dt.set(this, (0, It.Jt)()), Nt.set(this, new Set()), Ut.set(this, !1);
      }
      write(e) {
        if (Vt(this, Ut, "f")) return Promise.resolve();
        const t = Vt(this, Dt, "f").write(e).catch(e => {
          if (!Vt(this, Ut, "f")) throw e;
        });
        Vt(this, Nt, "f").add(t);
        const r = () => {
          Vt(this, Nt, "f").delete(t);
        };
        return t.then(r, r), t;
      }
      closeWhenRead() {
        Yt(this, Ut, !0, "f"), Promise.allSettled(Vt(this, Nt, "f")).then(() => Vt(this, Dt, "f").close());
      }
      close() {
        Yt(this, Ut, !0, "f"), Vt(this, Dt, "f").close();
      }
      [(Dt = new WeakMap(), Nt = new WeakMap(), Ut = new WeakMap(), Symbol.asyncIterator)]() {
        return Vt(this, Dt, "f")[Symbol.asyncIterator]();
      }
    }
    var Qt = __webpack_require__(38812);
    class Xt {
      constructor(e, t) {
        this.out = e, this.log = t, this.pending = new Map(), this.postTurnEndedWork = [], this.closed = !1;
      }
      handleResponse(e) {
        const t = this.pending.get(e.id);
        void 0 !== t ? (this.pending.delete(e.id), t.resolve(e)) : this.log(`interaction response for unknown query id ${e.id} dropped`);
      }
      close() {
        if (!this.closed) {
          this.closed = !0;
          for (const [e, t] of this.pending) t.held && (this.pending.delete(e), t.reject(er()));
        }
      }
      async sendUpdate(e, t) {
        try {
          await this.out.write(t);
        } catch (e) {
          throw new Qt.Lm(e instanceof Error ? e.message : "response stream write failed", {
            cause: e
          });
        }
      }
      async query(e, t) {
        if (this.closed) throw new Qt.Lm("agent harness: client stream already closed");
        const {
            promise: r,
            resolve: n,
            reject: s
          } = Promise.withResolvers(),
          o = {
            resolve: n,
            reject: s,
            held: !1
          };
        this.pending.set(t.id, o);
        try {
          await this.out.write(t);
        } catch (e) {
          throw this.pending.delete(t.id), new Qt.Lm(e instanceof Error ? e.message : "response stream write failed", {
            cause: e
          });
        }
        if (this.closed && this.pending.delete(t.id)) throw er();
        return o.held = !0, r;
      }
      enqueuePostTurnEndedWork(e) {
        this.postTurnEndedWork.push(e);
      }
      async flushPostTurnEndedWork(e) {
        const t = this.postTurnEndedWork;
        this.postTurnEndedWork = [], await Promise.all(t.map(async e => {
          try {
            await e();
          } catch (e) {
            this.log(`post-turn-ended work failed: ${(0, pt.g)(e)}`);
          }
        }));
      }
    }
    function er() {
      return new Qt.Lm("agent harness: client stream closed before the query was answered");
    }
    const tr = 5e3,
      rr = 5e3,
      nr = 50;
    function sr() {
      return new J.Oy({
        message: {
          case: "interactionUpdate",
          value: {
            message: {
              case: "heartbeat",
              value: new $t.ih1()
            }
          }
        }
      });
    }
    function or(e, t) {
      const r = e.get(t);
      return null === r || "" === r ? void 0 : r;
    }
    function ir(e) {
      return (e.mcpTools?.mcpTools ?? []).map(e => {
        const t = (0, l.mku)(e.outputSchemaJson),
          r = function (e) {
            return void 0 === e || "" === e ? void 0 : (0, Wt.d)(e);
          }(e.annotationsJson);
        return {
          clientKey: e.providerIdentifier,
          name: e.name,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          description: e.description,
          inputSchema: (0, l.Hvh)(e) ?? {},
          ...(void 0 === t ? {} : {
            outputSchema: t
          }),
          ...(void 0 === r ? {} : {
            annotations: r
          })
        };
      });
    }