var Qp = $(Q => {
  "use strict";

  var Cw = Q && Q.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    xw = Q && Q.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Aw = Q && Q.__importStar || (function () {
      var t = function (e) {
        return t = Object.getOwnPropertyNames || function (n) {
          var i = [];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (i[i.length] = r);
          return i;
        }, t(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Cw(n, e, i[r]);
        return xw(n, e), n;
      };
    })(),
    Ew = Q && Q.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(Q, "__esModule", {
    value: !0
  });
  Q.ConnectionOptions = Q.MessageStrategy = Q.CancellationStrategy = Q.CancellationSenderStrategy = Q.CancellationReceiverStrategy = Q.RequestCancellationReceiverStrategy = Q.IdCancellationReceiverStrategy = Q.ConnectionStrategy = Q.ConnectionError = Q.ConnectionErrors = Q.LogTraceNotification = Q.SetTraceNotification = Q.TraceFormat = Q.TraceValues = Q.TraceValue = Q.Trace = Q.NullLogger = Q.ProgressType = Q.ProgressToken = void 0;
  Q.createMessageConnection = kw;
  var Yp = Ew(Dn()),
    Ae = Aw(Ci()),
    ie = Jl(),
    Xp = Xl(),
    Lr = xi(),
    wc = Ns(),
    $r;
  (function (t) {
    t.type = new ie.NotificationType("$/cancelRequest");
  })($r || ($r = {}));
  var _c;
  (function (t) {
    function e(n) {
      return typeof n == "string" || typeof n == "number";
    }
    t.is = e;
  })(_c || (Q.ProgressToken = _c = {}));
  var qr;
  (function (t) {
    t.type = new ie.NotificationType("$/progress");
  })(qr || (qr = {}));
  var Sc = class {
    __;
    _pr;
    constructor() {}
  };
  Q.ProgressType = Sc;
  var yc;
  (function (t) {
    function e(n) {
      return Ae.func(n);
    }
    t.is = e;
  })(yc || (yc = {}));
  Q.NullLogger = Object.freeze({
    error: () => {},
    warn: () => {},
    info: () => {},
    log: () => {}
  });
  var ue;
  (function (t) {
    t[t.Off = 0] = "Off", t[t.Messages = 1] = "Messages", t[t.Compact = 2] = "Compact", t[t.Verbose = 3] = "Verbose";
  })(ue || (Q.Trace = ue = {}));
  var vc;
  (function (t) {
    t.Off = "off", t.Messages = "messages", t.Compact = "compact", t.Verbose = "verbose";
  })(vc || (Q.TraceValue = vc = {}));
  Q.TraceValues = vc;
  (function (t) {
    function e(i) {
      if (!Ae.string(i)) return t.Off;
      switch (i = i.toLowerCase(), i) {
        case "off":
          return t.Off;
        case "messages":
          return t.Messages;
        case "compact":
          return t.Compact;
        case "verbose":
          return t.Verbose;
        default:
          return t.Off;
      }
    }
    t.fromString = e;
    function n(i) {
      switch (i) {
        case t.Off:
          return "off";
        case t.Messages:
          return "messages";
        case t.Compact:
          return "compact";
        case t.Verbose:
          return "verbose";
        default:
          return "off";
      }
    }
    t.toString = n;
  })(ue || (Q.Trace = ue = {}));
  var wt;
  (function (t) {
    t.Text = "text", t.JSON = "json";
  })(wt || (Q.TraceFormat = wt = {}));
  (function (t) {
    function e(n) {
      return Ae.string(n) ? (n = n.toLowerCase(), n === "json" ? t.JSON : t.Text) : t.Text;
    }
    t.fromString = e;
  })(wt || (Q.TraceFormat = wt = {}));
  var Fc;
  (function (t) {
    t.type = new ie.NotificationType("$/setTrace");
  })(Fc || (Q.SetTraceNotification = Fc = {}));
  var js;
  (function (t) {
    t.type = new ie.NotificationType("$/logTrace");
  })(js || (Q.LogTraceNotification = js = {}));
  var jr;
  (function (t) {
    t[t.Closed = 1] = "Closed", t[t.Disposed = 2] = "Disposed", t[t.AlreadyListening = 3] = "AlreadyListening";
  })(jr || (Q.ConnectionErrors = jr = {}));
  var Mi = class t extends Error {
    code;
    constructor(e, n) {
      super(n), this.code = e, Object.setPrototypeOf(this, t.prototype);
    }
  };
  Q.ConnectionError = Mi;
  var Cc;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Ae.func(i.cancelUndispatched);
    }
    t.is = e;
  })(Cc || (Q.ConnectionStrategy = Cc = {}));
  var $s;
  (function (t) {
    function e(n) {
      let i = n;
      return i && (i.kind === void 0 || i.kind === "id") && Ae.func(i.createCancellationTokenSource) && (i.dispose === void 0 || Ae.func(i.dispose));
    }
    t.is = e;
  })($s || (Q.IdCancellationReceiverStrategy = $s = {}));
  var xc;
  (function (t) {
    function e(n) {
      let i = n;
      return i && i.kind === "request" && Ae.func(i.createCancellationTokenSource) && (i.dispose === void 0 || Ae.func(i.dispose));
    }
    t.is = e;
  })(xc || (Q.RequestCancellationReceiverStrategy = xc = {}));
  var Us;
  (function (t) {
    t.Message = Object.freeze({
      createCancellationTokenSource(n) {
        return new wc.CancellationTokenSource();
      }
    });
    function e(n) {
      return $s.is(n) || xc.is(n);
    }
    t.is = e;
  })(Us || (Q.CancellationReceiverStrategy = Us = {}));
  var Bs;
  (function (t) {
    t.Message = Object.freeze({
      sendCancellation(n, i) {
        return n.sendNotification($r.type, {
          id: i
        });
      },
      cleanup(n) {}
    });
    function e(n) {
      let i = n;
      return i && Ae.func(i.sendCancellation) && Ae.func(i.cleanup);
    }
    t.is = e;
  })(Bs || (Q.CancellationSenderStrategy = Bs = {}));
  var Vs;
  (function (t) {
    t.Message = Object.freeze({
      receiver: Us.Message,
      sender: Bs.Message
    });
    function e(n) {
      let i = n;
      return i && Us.is(i.receiver) && Bs.is(i.sender);
    }
    t.is = e;
  })(Vs || (Q.CancellationStrategy = Vs = {}));
  var Hs;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Ae.func(i.handleMessage);
    }
    t.is = e;
  })(Hs || (Q.MessageStrategy = Hs = {}));
  var Zp;
  (function (t) {
    function e(n) {
      let i = n;
      return i && (Vs.is(i.cancellationStrategy) || Cc.is(i.connectionStrategy) || Hs.is(i.messageStrategy) || Ae.number(i.maxParallelism));
    }
    t.is = e;
  })(Zp || (Q.ConnectionOptions = Zp = {}));
  var Wt;
  (function (t) {
    t[t.New = 1] = "New", t[t.Listening = 2] = "Listening", t[t.Closed = 3] = "Closed", t[t.Disposed = 4] = "Disposed";
  })(Wt || (Wt = {}));
  function kw(t, e, n, i) {
    let r = n !== void 0 ? n : Q.NullLogger,
      s = 0,
      a = 0,
      o = 0,
      l = "2.0",
      c = i?.maxParallelism ?? -1,
      h = 0,
      m,
      w = new Map(),
      y,
      O = new Map(),
      H = new Map(),
      oe,
      X = new Xp.LinkedMap(),
      S = new Map(),
      _ = new Set(),
      b = new Map(),
      R = ue.Off,
      E = wt.Text,
      U,
      se = Wt.New,
      Ne = new Lr.Emitter(),
      ht = new Lr.Emitter(),
      I = new Lr.Emitter(),
      C = new Lr.Emitter(),
      W = new Lr.Emitter(),
      N = i && i.cancellationStrategy ? i.cancellationStrategy : Vs.Message;
    function x(f) {}
    function k() {
      return se === Wt.Listening;
    }
    function D() {
      return se === Wt.Closed;
    }
    function L() {
      return se === Wt.Disposed;
    }
    function B() {
      (se === Wt.New || se === Wt.Listening) && (se = Wt.Closed, ht.fire(void 0));
    }
    function j(f) {
      Ne.fire([f, void 0, void 0]);
    }
    function te(f) {
      Ne.fire(f);
    }
    t.onClose(B), t.onError(j), e.onClose(B), e.onError(te);
    function ae(f) {
      if (f === null) throw new Error("Can't send requests with id null since the response can't be correlated.");
      return "req-" + f.toString();
    }
    function De(f) {
      return f === null ? "res-unknown-" + (++o).toString() : "res-" + f.toString();
    }
    function fe() {
      return "not-" + (++a).toString();
    }
    function kt(f, M) {
      ie.Message.isRequest(M) ? f.set(ae(M.id), M) : ie.Message.isResponse(M) ? c === -1 ? f.set(De(M.id), M) : Fp(M) : f.set(fe(), M);
    }
    function an() {
      oe || X.size === 0 || c !== -1 && h >= c || (oe = (0, Yp.default)().timer.setImmediate(async () => {
        if (oe = void 0, X.size === 0 || c !== -1 && h >= c) return;
        let f = X.shift(),
          M;
        try {
          h++;
          let T = i?.messageStrategy;
          Hs.is(T) ? M = T.handleMessage(f, vp) : M = vp(f);
        } catch (T) {
          r.error(`Processing message queue failed: ${T.toString()}`);
        } finally {
          M instanceof Promise ? M.then(() => {
            h--, an();
          }).catch(T => {
            r.error(`Processing message queue failed: ${T.toString()}`);
          }) : h--, an();
        }
      }));
    }
    async function vp(f) {
      return ie.Message.isRequest(f) ? d0(f) : ie.Message.isNotification(f) ? h0(f) : ie.Message.isResponse(f) ? Fp(f) : p0(f);
    }
    let c0 = f => {
      try {
        if (ie.Message.isNotification(f) && f.method === $r.type.method) {
          let M = f.params.id,
            T = ae(M),
            K = X.get(T);
          if (ie.Message.isRequest(K)) {
            let xe = i?.connectionStrategy,
              be = xe && xe.cancelUndispatched ? xe.cancelUndispatched(K, x) : void 0;
            if (be && (be.error !== void 0 || be.result !== void 0)) {
              X.delete(T), b.delete(M), be.id = K.id, Sl(be, f.method, Date.now()), e.write(be).catch(() => r.error("Sending response for canceled message failed."));
              return;
            }
          }
          let pe = b.get(M);
          if (pe !== void 0) {
            pe.cancel(), yl(f);
            return;
          } else _.add(M);
        }
        kt(X, f);
      } finally {
        an();
      }
    };
    async function d0(f) {
      if (L()) return Promise.resolve();
      function M(We, Ze, ke) {
        let Me = {
          jsonrpc: l,
          id: f.id
        };
        return We instanceof ie.ResponseError ? Me.error = We.toJson() : Me.result = We === void 0 ? null : We, Sl(Me, Ze, ke), e.write(Me);
      }
      function T(We, Ze, ke) {
        let Me = {
          jsonrpc: l,
          id: f.id,
          error: We.toJson()
        };
        return Sl(Me, Ze, ke), e.write(Me);
      }
      f0(f);
      let K = w.get(f.method),
        pe,
        xe;
      K && (pe = K.type, xe = K.handler);
      let be = Date.now();
      if (xe || m) {
        let We = f.id ?? String(Date.now()),
          Ze = $s.is(N.receiver) ? N.receiver.createCancellationTokenSource(We) : N.receiver.createCancellationTokenSource(f);
        f.id !== null && _.has(f.id) && Ze.cancel(), f.id !== null && b.set(We, Ze);
        try {
          let ke;
          if (xe) {
            if (f.params === void 0) {
              if (pe !== void 0 && pe.numberOfParams !== 0) return T(new ie.ResponseError(ie.ErrorCodes.InvalidParams, `Request ${f.method} defines ${pe.numberOfParams} params but received none.`), f.method, be);
              ke = xe(Ze.token);
            } else if (Array.isArray(f.params)) {
              if (pe !== void 0 && pe.parameterStructures === ie.ParameterStructures.byName) return T(new ie.ResponseError(ie.ErrorCodes.InvalidParams, `Request ${f.method} defines parameters by name but received parameters by position`), f.method, be);
              ke = xe(...f.params, Ze.token);
            } else {
              if (pe !== void 0 && pe.parameterStructures === ie.ParameterStructures.byPosition) return T(new ie.ResponseError(ie.ErrorCodes.InvalidParams, `Request ${f.method} defines parameters by position but received parameters by name`), f.method, be);
              ke = xe(f.params, Ze.token);
            }
          } else m && (ke = m(f.method, f.params, Ze.token));
          let Me = await ke;
          await M(Me, f.method, be);
        } catch (ke) {
          ke instanceof ie.ResponseError ? await M(ke, f.method, be) : ke && Ae.string(ke.message) ? await T(new ie.ResponseError(ie.ErrorCodes.InternalError, `Request ${f.method} failed with message: ${ke.message}`), f.method, be) : await T(new ie.ResponseError(ie.ErrorCodes.InternalError, `Request ${f.method} failed unexpectedly without providing any details.`), f.method, be);
        } finally {
          b.delete(We);
        }
      } else await T(new ie.ResponseError(ie.ErrorCodes.MethodNotFound, `Unhandled method ${f.method}`), f.method, be);
    }
    function Fp(f) {
      if (!L()) if (f.id === null) f.error ? r.error(`Received response message without id: Error is: 
${JSON.stringify(f.error, void 0, 4)}`) : r.error("Received response message without id. No further error information provided.");else {
        let M = f.id,
          T = S.get(M);
        if (b0(f, T), T !== void 0) {
          S.delete(M);
          try {
            if (f.error) {
              let K = f.error;
              T.reject(new ie.ResponseError(K.code, K.message, K.data));
            } else if (f.result !== void 0) T.resolve(f.result);else throw new Error("Should never happen.");
          } catch (K) {
            K.message ? r.error(`Response handler '${T.method}' failed with message: ${K.message}`) : r.error(`Response handler '${T.method}' failed unexpectedly.`);
          }
        }
      }
    }
    async function h0(f) {
      if (L()) return;
      let M, T;
      if (f.method === $r.type.method) {
        let K = f.params.id;
        _.delete(K), yl(f);
        return;
      } else {
        let K = O.get(f.method);
        K && (T = K.handler, M = K.type);
      }
      if (T || y) try {
        if (yl(f), T) {
          if (f.params === void 0) M !== void 0 && M.numberOfParams !== 0 && M.parameterStructures !== ie.ParameterStructures.byName && r.error(`Notification ${f.method} defines ${M.numberOfParams} params but received none.`), await T();else if (Array.isArray(f.params)) {
            let K = f.params;
            f.method === qr.type.method && K.length === 2 && _c.is(K[0]) ? await T({
              token: K[0],
              value: K[1]
            }) : (M !== void 0 && (M.parameterStructures === ie.ParameterStructures.byName && r.error(`Notification ${f.method} defines parameters by name but received parameters by position`), M.numberOfParams !== f.params.length && r.error(`Notification ${f.method} defines ${M.numberOfParams} params but received ${K.length} arguments`)), await T(...K));
          } else M !== void 0 && M.parameterStructures === ie.ParameterStructures.byPosition && r.error(`Notification ${f.method} defines parameters by position but received parameters by name`), await T(f.params);
        } else y && (await y(f.method, f.params));
      } catch (K) {
        K.message ? r.error(`Notification handler '${f.method}' failed with message: ${K.message}`) : r.error(`Notification handler '${f.method}' failed unexpectedly.`);
      } else I.fire(f);
    }
    function p0(f) {
      if (!f) {
        r.error("Received empty message.");
        return;
      }
      r.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(f, null, 4)}`);
      let M = f;
      if (Ae.string(M.id) || Ae.number(M.id)) {
        let T = M.id,
          K = S.get(T);
        K && K.reject(new Error("The received response has neither a result nor an error property."));
      }
    }
    function kn(f) {
      if (f != null) switch (R) {
        case ue.Verbose:
          return JSON.stringify(f, null, 4);
        case ue.Compact:
          return JSON.stringify(f);
        default:
          return;
      }
    }
    function u0(f) {
      if (!(R === ue.Off || !U)) if (E === wt.Text) {
        let M;
        (R === ue.Verbose || R === ue.Compact) && f.params && (M = `Params: ${kn(f.params)}`), U.log(`Sending request '${f.method} - (${f.id})'.`, M);
      } else Fi("send-request", f);
    }
    function m0(f) {
      if (!(R === ue.Off || !U)) if (E === wt.Text) {
        let M;
        (R === ue.Verbose || R === ue.Compact) && (f.params ? M = `Params: ${kn(f.params)}` : M = "No parameters provided."), U.log(`Sending notification '${f.method}'.`, M);
      } else Fi("send-notification", f);
    }
    function Sl(f, M, T) {
      if (!(R === ue.Off || !U)) if (E === wt.Text) {
        let K;
        (R === ue.Verbose || R === ue.Compact) && (f.error && f.error.data ? K = `Error data: ${kn(f.error.data)}` : f.result ? K = `Result: ${kn(f.result)}` : f.error === void 0 && (K = "No result returned.")), U.log(`Sending response '${M} - (${f.id})'. Processing request took ${Date.now() - T}ms`, K);
      } else Fi("send-response", f);
    }
    function f0(f) {
      if (!(R === ue.Off || !U)) if (E === wt.Text) {
        let M;
        (R === ue.Verbose || R === ue.Compact) && f.params && (M = `Params: ${kn(f.params)}`), U.log(`Received request '${f.method} - (${f.id})'.`, M);
      } else Fi("receive-request", f);
    }
    function yl(f) {
      if (!(R === ue.Off || !U || f.method === js.type.method)) if (E === wt.Text) {
        let M;
        (R === ue.Verbose || R === ue.Compact) && (f.params ? M = `Params: ${kn(f.params)}` : M = "No parameters provided."), U.log(`Received notification '${f.method}'.`, M);
      } else Fi("receive-notification", f);
    }
    function b0(f, M) {
      if (!(R === ue.Off || !U)) if (E === wt.Text) {
        let T;
        if ((R === ue.Verbose || R === ue.Compact) && (f.error && f.error.data ? T = `Error data: ${kn(f.error.data)}` : f.result ? T = `Result: ${kn(f.result)}` : f.error === void 0 && (T = "No result returned.")), M) {
          let K = f.error ? ` Request failed: ${f.error.message} (${f.error.code}).` : "";
          U.log(`Received response '${M.method} - (${f.id})' in ${Date.now() - M.timerStart}ms.${K}`, T);
        } else U.log(`Received response ${f.id} without active response promise.`, T);
      } else Fi("receive-response", f);
    }
    function Fi(f, M) {
      if (!U || R === ue.Off) return;
      let T = {
        isLSPMessage: !0,
        type: f,
        message: M,
        timestamp: Date.now()
      };
      U.log(T);
    }
    function Or() {
      if (D()) throw new Mi(jr.Closed, "Connection is closed.");
      if (L()) throw new Mi(jr.Disposed, "Connection is disposed.");
    }
    function g0() {
      if (k()) throw new Mi(jr.AlreadyListening, "Connection is already listening");
    }
    function w0() {
      if (!k()) throw new Error("Call listen() first.");
    }
    function Ir(f) {
      return f === void 0 ? null : f;
    }
    function Cp(f) {
      if (f !== null) return f;
    }
    function xp(f) {
      return f != null && !Array.isArray(f) && typeof f == "object";
    }
    function vl(f, M) {
      switch (f) {
        case ie.ParameterStructures.auto:
          return xp(M) ? Cp(M) : [Ir(M)];
        case ie.ParameterStructures.byName:
          if (!xp(M)) throw new Error("Received parameters by name but param is not an object literal.");
          return Cp(M);
        case ie.ParameterStructures.byPosition:
          return [Ir(M)];
        default:
          throw new Error(`Unknown parameter structure ${f.toString()}`);
      }
    }
    function Ap(f, M) {
      let T,
        K = f.numberOfParams;
      switch (K) {
        case 0:
          T = void 0;
          break;
        case 1:
          T = vl(f.parameterStructures, M[0]);
          break;
        default:
          T = [];
          for (let pe = 0; pe < M.length && pe < K; pe++) T.push(Ir(M[pe]));
          if (M.length < K) for (let pe = M.length; pe < K; pe++) T.push(null);
          break;
      }
      return T;
    }
    let ni = {
      sendNotification: (f, ...M) => {
        Or();
        let T, K;
        if (Ae.string(f)) {
          T = f;
          let xe = M[0],
            be = 0,
            We = ie.ParameterStructures.auto;
          ie.ParameterStructures.is(xe) && (be = 1, We = xe);
          let Ze = M.length,
            ke = Ze - be;
          switch (ke) {
            case 0:
              K = void 0;
              break;
            case 1:
              K = vl(We, M[be]);
              break;
            default:
              if (We === ie.ParameterStructures.byName) throw new Error(`Received ${ke} parameters for 'by Name' notification parameter structure.`);
              K = M.slice(be, Ze).map(Me => Ir(Me));
              break;
          }
        } else {
          let xe = M;
          T = f.method, K = Ap(f, xe);
        }
        let pe = {
          jsonrpc: l,
          method: T,
          params: K
        };
        return m0(pe), e.write(pe).catch(xe => {
          throw r.error("Sending notification failed."), xe;
        });
      },
      onNotification: (f, M) => {
        Or();
        let T;
        return Ae.func(f) ? y = f : M && (Ae.string(f) ? (T = f, O.set(f, {
          type: void 0,
          handler: M
        })) : (T = f.method, O.set(f.method, {
          type: f,
          handler: M
        }))), {
          dispose: () => {
            T !== void 0 ? O.get(T)?.handler === M && O.delete(T) : y === f && (y = void 0);
          }
        };
      },
      onProgress: (f, M, T) => {
        if (H.has(M)) throw new Error(`Progress handler for token ${M} already registered`);
        return H.set(M, T), {
          dispose: () => {
            H.get(M) === T && H.delete(M);
          }
        };
      },
      sendProgress: (f, M, T) => ni.sendNotification(qr.type, {
        token: M,
        value: T
      }),
      onUnhandledProgress: C.event,
      sendRequest: (f, ...M) => {
        Or(), w0();
        function T(Me, zt) {
          let on = N.sender.sendCancellation(Me, zt);
          on === void 0 ? r.log(`Received no promise from cancellation strategy when cancelling id ${zt}`) : on.catch(() => {
            r.log(`Sending cancellation messages for id ${zt} failed.`);
          });
        }
        let K, pe, xe;
        if (Ae.string(f)) {
          K = f;
          let Me = M[0],
            zt = M[M.length - 1],
            on = 0,
            Tr = ie.ParameterStructures.auto;
          ie.ParameterStructures.is(Me) && (on = 1, Tr = Me);
          let ii = M.length;
          wc.CancellationToken.is(zt) && (ii = ii - 1, xe = zt);
          let Gt = ii - on;
          switch (Gt) {
            case 0:
              pe = void 0;
              break;
            case 1:
              pe = vl(Tr, M[on]);
              break;
            default:
              if (Tr === ie.ParameterStructures.byName) throw new Error(`Received ${Gt} parameters for 'by Name' request parameter structure.`);
              pe = M.slice(on, ii).map(_0 => Ir(_0));
              break;
          }
        } else {
          let Me = M;
          K = f.method, pe = Ap(f, Me);
          let zt = f.numberOfParams;
          xe = wc.CancellationToken.is(Me[zt]) ? Me[zt] : void 0;
        }
        let be = s++,
          We,
          Ze = !1;
        xe !== void 0 && (xe.isCancellationRequested ? Ze = !0 : We = xe.onCancellationRequested(() => {
          T(ni, be);
        }));
        let ke = {
          jsonrpc: l,
          id: be,
          method: K,
          params: pe
        };
        return u0(ke), typeof N.sender.enableCancellation == "function" && N.sender.enableCancellation(ke), new Promise(async (Me, zt) => {
          let on = Gt => {
              Me(Gt), N.sender.cleanup(be), We?.dispose();
            },
            Tr = Gt => {
              zt(Gt), N.sender.cleanup(be), We?.dispose();
            },
            ii = {
              method: K,
              timerStart: Date.now(),
              resolve: on,
              reject: Tr
            };
          try {
            S.set(be, ii), await e.write(ke), Ze && T(ni, be);
          } catch (Gt) {
            throw S.delete(be), ii.reject(new ie.ResponseError(ie.ErrorCodes.MessageWriteError, Gt.message ? Gt.message : "Unknown reason")), r.error("Sending request failed."), Gt;
          }
        });
      },
      onRequest: (f, M) => {
        Or();
        let T = null;
        return yc.is(f) ? (T = void 0, m = f) : Ae.string(f) ? (T = null, M !== void 0 && (T = f, w.set(f, {
          handler: M,
          type: void 0
        }))) : M !== void 0 && (T = f.method, w.set(f.method, {
          type: f,
          handler: M
        })), {
          dispose: () => {
            T !== null && (T !== void 0 ? w.get(T)?.handler === M && w.delete(T) : m === f && (m = void 0));
          }
        };
      },
      hasPendingResponse: () => S.size > 0,
      trace: async (f, M, T) => {
        let K = !1,
          pe = wt.Text;
        T !== void 0 && (Ae.boolean(T) ? K = T : (K = T.sendNotification || !1, pe = T.traceFormat || wt.Text)), R = f, E = pe, R === ue.Off ? U = void 0 : U = M, K && !D() && !L() && (await ni.sendNotification(Fc.type, {
          value: ue.toString(f)
        }));
      },
      onError: Ne.event,
      onClose: ht.event,
      onUnhandledNotification: I.event,
      onDispose: W.event,
      end: () => {
        e.end();
      },
      dispose: () => {
        if (L()) return;
        se = Wt.Disposed, W.fire(void 0);
        let f = new ie.ResponseError(ie.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
        for (let M of S.values()) M.reject(f);
        S = new Map(), b = new Map(), _ = new Set(), X = new Xp.LinkedMap(), Ae.func(e.dispose) && e.dispose(), Ae.func(t.dispose) && t.dispose();
      },
      listen: () => {
        Or(), g0(), se = Wt.Listening, t.listen(c0);
      },
      inspect: () => {
        (0, Yp.default)().console.log("inspect");
      }
    };
    return ni.onNotification(js.type, f => {
      if (R === ue.Off || !U) return;
      let M = R === ue.Verbose || R === ue.Compact;
      U.log(f.message, M ? f.verbose : void 0);
    }), ni.onNotification(qr.type, async f => {
      let M = H.get(f.token);
      M ? await M(f.value) : C.fire(f);
    }), ni;
  }
});