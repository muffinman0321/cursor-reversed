var gE = f(pe => {
  "use strict";

  Object.defineProperty(pe, "__esModule", {
    value: !0
  });
  pe.createMessageConnection = pe.ConnectionOptions = pe.MessageStrategy = pe.CancellationStrategy = pe.CancellationSenderStrategy = pe.CancellationReceiverStrategy = pe.RequestCancellationReceiverStrategy = pe.IdCancellationReceiverStrategy = pe.ConnectionStrategy = pe.ConnectionError = pe.ConnectionErrors = pe.LogTraceNotification = pe.SetTraceNotification = pe.TraceFormat = pe.TraceValues = pe.Trace = pe.NullLogger = pe.ProgressType = pe.ProgressToken = void 0;
  var lE = Dr(),
    gt = Si(),
    he = hd(),
    dE = bd(),
    bo = hi(),
    Yd = Ha(),
    vo;
  (function (t) {
    t.type = new he.NotificationType("$/cancelRequest");
  })(vo || (vo = {}));
  var uE;
  (function (t) {
    function e(n) {
      return typeof n == "string" || typeof n == "number";
    }
    t.is = e;
  })(uE = pe.ProgressToken || (pe.ProgressToken = {}));
  var Co;
  (function (t) {
    t.type = new he.NotificationType("$/progress");
  })(Co || (Co = {}));
  var Hd = class {
    constructor() {}
  };
  pe.ProgressType = Hd;
  var Vd;
  (function (t) {
    function e(n) {
      return gt.func(n);
    }
    t.is = e;
  })(Vd || (Vd = {}));
  pe.NullLogger = Object.freeze({
    error: () => {},
    warn: () => {},
    info: () => {},
    log: () => {}
  });
  var je;
  (function (t) {
    t[t.Off = 0] = "Off", t[t.Messages = 1] = "Messages", t[t.Compact = 2] = "Compact", t[t.Verbose = 3] = "Verbose";
  })(je = pe.Trace || (pe.Trace = {}));
  var eP;
  (function (t) {
    t.Off = "off", t.Messages = "messages", t.Compact = "compact", t.Verbose = "verbose";
  })(eP = pe.TraceValues || (pe.TraceValues = {}));
  (function (t) {
    function e(r) {
      if (!gt.string(r)) return t.Off;
      switch (r = r.toLowerCase(), r) {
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
    function n(r) {
      switch (r) {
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
  })(je = pe.Trace || (pe.Trace = {}));
  var qn;
  (function (t) {
    t.Text = "text", t.JSON = "json";
  })(qn = pe.TraceFormat || (pe.TraceFormat = {}));
  (function (t) {
    function e(n) {
      return gt.string(n) ? (n = n.toLowerCase(), n === "json" ? t.JSON : t.Text) : t.Text;
    }
    t.fromString = e;
  })(qn = pe.TraceFormat || (pe.TraceFormat = {}));
  var _E;
  (function (t) {
    t.type = new he.NotificationType("$/setTrace");
  })(_E = pe.SetTraceNotification || (pe.SetTraceNotification = {}));
  var $d;
  (function (t) {
    t.type = new he.NotificationType("$/logTrace");
  })($d = pe.LogTraceNotification || (pe.LogTraceNotification = {}));
  var Ka;
  (function (t) {
    t[t.Closed = 1] = "Closed", t[t.Disposed = 2] = "Disposed", t[t.AlreadyListening = 3] = "AlreadyListening";
  })(Ka = pe.ConnectionErrors || (pe.ConnectionErrors = {}));
  var Ci = class t extends Error {
    constructor(e, n) {
      super(n), this.code = e, Object.setPrototypeOf(this, t.prototype);
    }
  };
  pe.ConnectionError = Ci;
  var pE;
  (function (t) {
    function e(n) {
      let r = n;
      return r && gt.func(r.cancelUndispatched);
    }
    t.is = e;
  })(pE = pe.ConnectionStrategy || (pe.ConnectionStrategy = {}));
  var Kd;
  (function (t) {
    function e(n) {
      let r = n;
      return r && (r.kind === void 0 || r.kind === "id") && gt.func(r.createCancellationTokenSource) && (r.dispose === void 0 || gt.func(r.dispose));
    }
    t.is = e;
  })(Kd = pe.IdCancellationReceiverStrategy || (pe.IdCancellationReceiverStrategy = {}));
  var mE;
  (function (t) {
    function e(n) {
      let r = n;
      return r && r.kind === "request" && gt.func(r.createCancellationTokenSource) && (r.dispose === void 0 || gt.func(r.dispose));
    }
    t.is = e;
  })(mE = pe.RequestCancellationReceiverStrategy || (pe.RequestCancellationReceiverStrategy = {}));
  var Wd;
  (function (t) {
    t.Message = Object.freeze({
      createCancellationTokenSource(n) {
        return new Yd.CancellationTokenSource();
      }
    });
    function e(n) {
      return Kd.is(n) || mE.is(n);
    }
    t.is = e;
  })(Wd = pe.CancellationReceiverStrategy || (pe.CancellationReceiverStrategy = {}));
  var zd;
  (function (t) {
    t.Message = Object.freeze({
      sendCancellation(n, r) {
        return n.sendNotification(vo.type, {
          id: r
        });
      },
      cleanup(n) {}
    });
    function e(n) {
      let r = n;
      return r && gt.func(r.sendCancellation) && gt.func(r.cleanup);
    }
    t.is = e;
  })(zd = pe.CancellationSenderStrategy || (pe.CancellationSenderStrategy = {}));
  var Qd;
  (function (t) {
    t.Message = Object.freeze({
      receiver: Wd.Message,
      sender: zd.Message
    });
    function e(n) {
      let r = n;
      return r && Wd.is(r.receiver) && zd.is(r.sender);
    }
    t.is = e;
  })(Qd = pe.CancellationStrategy || (pe.CancellationStrategy = {}));
  var Xd;
  (function (t) {
    function e(n) {
      let r = n;
      return r && gt.func(r.handleMessage);
    }
    t.is = e;
  })(Xd = pe.MessageStrategy || (pe.MessageStrategy = {}));
  var tP;
  (function (t) {
    function e(n) {
      let r = n;
      return r && (Qd.is(r.cancellationStrategy) || pE.is(r.connectionStrategy) || Xd.is(r.messageStrategy));
    }
    t.is = e;
  })(tP = pe.ConnectionOptions || (pe.ConnectionOptions = {}));
  var Gn;
  (function (t) {
    t[t.New = 1] = "New", t[t.Listening = 2] = "Listening", t[t.Closed = 3] = "Closed", t[t.Disposed = 4] = "Disposed";
  })(Gn || (Gn = {}));
  function nP(t, e, n, r) {
    let i = n !== void 0 ? n : pe.NullLogger,
      o = 0,
      a = 0,
      s = 0,
      c = "2.0",
      l,
      d = new Map(),
      _,
      u = new Map(),
      p = new Map(),
      g,
      S = new dE.LinkedMap(),
      T = new Map(),
      N = new Set(),
      v = new Map(),
      y = je.Off,
      A = qn.Text,
      P,
      F = Gn.New,
      G = new bo.Emitter(),
      L = new bo.Emitter(),
      K = new bo.Emitter(),
      W = new bo.Emitter(),
      O = new bo.Emitter(),
      M = r && r.cancellationStrategy ? r.cancellationStrategy : Qd.Message;
    function H(R) {
      if (R === null) throw new Error("Can't send requests with id null since the response can't be correlated.");
      return "req-" + R.toString();
    }
    function $(R) {
      return R === null ? "res-unknown-" + (++s).toString() : "res-" + R.toString();
    }
    function b() {
      return "not-" + (++a).toString();
    }
    function C(R, U) {
      he.Message.isRequest(U) ? R.set(H(U.id), U) : he.Message.isResponse(U) ? R.set($(U.id), U) : R.set(b(), U);
    }
    function I(R) {}
    function D() {
      return F === Gn.Listening;
    }
    function q() {
      return F === Gn.Closed;
    }
    function Y() {
      return F === Gn.Disposed;
    }
    function Q() {
      (F === Gn.New || F === Gn.Listening) && (F = Gn.Closed, L.fire(void 0));
    }
    function ee(R) {
      G.fire([R, void 0, void 0]);
    }
    function be(R) {
      G.fire(R);
    }
    t.onClose(Q), t.onError(ee), e.onClose(Q), e.onError(be);
    function Ee() {
      g || S.size === 0 || (g = (0, lE.default)().timer.setImmediate(() => {
        g = void 0, se();
      }));
    }
    function ve(R) {
      he.Message.isRequest(R) ? Kt(R) : he.Message.isNotification(R) ? we(R) : he.Message.isResponse(R) ? Z(R) : j(R);
    }
    function se() {
      if (S.size === 0) return;
      let R = S.shift();
      try {
        let U = r?.messageStrategy;
        Xd.is(U) ? U.handleMessage(R, ve) : ve(R);
      } finally {
        Ee();
      }
    }
    let bt = R => {
      try {
        if (he.Message.isNotification(R) && R.method === vo.type.method) {
          let U = R.params.id,
            X = H(U),
            ie = S.get(X);
          if (he.Message.isRequest(ie)) {
            let Fe = r?.connectionStrategy,
              et = Fe && Fe.cancelUndispatched ? Fe.cancelUndispatched(ie, I) : void 0;
            if (et && (et.error !== void 0 || et.result !== void 0)) {
              S.delete(X), v.delete(U), et.id = ie.id, Ce(et, R.method, Date.now()), e.write(et).catch(() => i.error("Sending response for canceled message failed."));
              return;
            }
          }
          let Be = v.get(U);
          if (Be !== void 0) {
            Be.cancel(), rt(R);
            return;
          } else N.add(U);
        }
        C(S, R);
      } finally {
        Ee();
      }
    };
    function Kt(R) {
      if (Y()) return;
      function U(De, Qe, E) {
        let B = {
          jsonrpc: c,
          id: R.id
        };
        De instanceof he.ResponseError ? B.error = De.toJson() : B.result = De === void 0 ? null : De, Ce(B, Qe, E), e.write(B).catch(() => i.error("Sending response failed."));
      }
      function X(De, Qe, E) {
        let B = {
          jsonrpc: c,
          id: R.id,
          error: De.toJson()
        };
        Ce(B, Qe, E), e.write(B).catch(() => i.error("Sending response failed."));
      }
      function ie(De, Qe, E) {
        De === void 0 && (De = null);
        let B = {
          jsonrpc: c,
          id: R.id,
          result: De
        };
        Ce(B, Qe, E), e.write(B).catch(() => i.error("Sending response failed."));
      }
      He(R);
      let Be = d.get(R.method),
        Fe,
        et;
      Be && (Fe = Be.type, et = Be.handler);
      let at = Date.now();
      if (et || l) {
        let De = R.id ?? String(Date.now()),
          Qe = Kd.is(M.receiver) ? M.receiver.createCancellationTokenSource(De) : M.receiver.createCancellationTokenSource(R);
        R.id !== null && N.has(R.id) && Qe.cancel(), R.id !== null && v.set(De, Qe);
        try {
          let E;
          if (et) {
            if (R.params === void 0) {
              if (Fe !== void 0 && Fe.numberOfParams !== 0) {
                X(new he.ResponseError(he.ErrorCodes.InvalidParams, `Request ${R.method} defines ${Fe.numberOfParams} params but received none.`), R.method, at);
                return;
              }
              E = et(Qe.token);
            } else if (Array.isArray(R.params)) {
              if (Fe !== void 0 && Fe.parameterStructures === he.ParameterStructures.byName) {
                X(new he.ResponseError(he.ErrorCodes.InvalidParams, `Request ${R.method} defines parameters by name but received parameters by position`), R.method, at);
                return;
              }
              E = et(...R.params, Qe.token);
            } else {
              if (Fe !== void 0 && Fe.parameterStructures === he.ParameterStructures.byPosition) {
                X(new he.ResponseError(he.ErrorCodes.InvalidParams, `Request ${R.method} defines parameters by position but received parameters by name`), R.method, at);
                return;
              }
              E = et(R.params, Qe.token);
            }
          } else l && (E = l(R.method, R.params, Qe.token));
          let B = E;
          E ? B.then ? B.then(re => {
            v.delete(De), U(re, R.method, at);
          }, re => {
            v.delete(De), re instanceof he.ResponseError ? X(re, R.method, at) : re && gt.string(re.message) ? X(new he.ResponseError(he.ErrorCodes.InternalError, `Request ${R.method} failed with message: ${re.message}`), R.method, at) : X(new he.ResponseError(he.ErrorCodes.InternalError, `Request ${R.method} failed unexpectedly without providing any details.`), R.method, at);
          }) : (v.delete(De), U(E, R.method, at)) : (v.delete(De), ie(E, R.method, at));
        } catch (E) {
          v.delete(De), E instanceof he.ResponseError ? U(E, R.method, at) : E && gt.string(E.message) ? X(new he.ResponseError(he.ErrorCodes.InternalError, `Request ${R.method} failed with message: ${E.message}`), R.method, at) : X(new he.ResponseError(he.ErrorCodes.InternalError, `Request ${R.method} failed unexpectedly without providing any details.`), R.method, at);
        }
      } else X(new he.ResponseError(he.ErrorCodes.MethodNotFound, `Unhandled method ${R.method}`), R.method, at);
    }
    function Z(R) {
      if (!Y()) if (R.id === null) R.error ? i.error(`Received response message without id: Error is: 
${JSON.stringify(R.error, void 0, 4)}`) : i.error("Received response message without id. No further error information provided.");else {
        let U = R.id,
          X = T.get(U);
        if (In(R, X), X !== void 0) {
          T.delete(U);
          try {
            if (R.error) {
              let ie = R.error;
              X.reject(new he.ResponseError(ie.code, ie.message, ie.data));
            } else if (R.result !== void 0) X.resolve(R.result);else throw new Error("Should never happen.");
          } catch (ie) {
            ie.message ? i.error(`Response handler '${X.method}' failed with message: ${ie.message}`) : i.error(`Response handler '${X.method}' failed unexpectedly.`);
          }
        }
      }
    }
    function we(R) {
      if (Y()) return;
      let U, X;
      if (R.method === vo.type.method) {
        let ie = R.params.id;
        N.delete(ie), rt(R);
        return;
      } else {
        let ie = u.get(R.method);
        ie && (X = ie.handler, U = ie.type);
      }
      if (X || _) try {
        if (rt(R), X) {
          if (R.params === void 0) U !== void 0 && U.numberOfParams !== 0 && U.parameterStructures !== he.ParameterStructures.byName && i.error(`Notification ${R.method} defines ${U.numberOfParams} params but received none.`), X();else if (Array.isArray(R.params)) {
            let ie = R.params;
            R.method === Co.type.method && ie.length === 2 && uE.is(ie[0]) ? X({
              token: ie[0],
              value: ie[1]
            }) : (U !== void 0 && (U.parameterStructures === he.ParameterStructures.byName && i.error(`Notification ${R.method} defines parameters by name but received parameters by position`), U.numberOfParams !== R.params.length && i.error(`Notification ${R.method} defines ${U.numberOfParams} params but received ${ie.length} arguments`)), X(...ie));
          } else U !== void 0 && U.parameterStructures === he.ParameterStructures.byPosition && i.error(`Notification ${R.method} defines parameters by position but received parameters by name`), X(R.params);
        } else _ && _(R.method, R.params);
      } catch (ie) {
        ie.message ? i.error(`Notification handler '${R.method}' failed with message: ${ie.message}`) : i.error(`Notification handler '${R.method}' failed unexpectedly.`);
      } else K.fire(R);
    }
    function j(R) {
      if (!R) {
        i.error("Received empty message.");
        return;
      }
      i.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(R, null, 4)}`);
      let U = R;
      if (gt.string(U.id) || gt.number(U.id)) {
        let X = U.id,
          ie = T.get(X);
        ie && ie.reject(new Error("The received response has neither a result nor an error property."));
      }
    }
    function _e(R) {
      if (R != null) switch (y) {
        case je.Verbose:
          return JSON.stringify(R, null, 4);
        case je.Compact:
          return JSON.stringify(R);
        default:
          return;
      }
    }
    function ue(R) {
      if (!(y === je.Off || !P)) if (A === qn.Text) {
        let U;
        (y === je.Verbose || y === je.Compact) && R.params && (U = `Params: ${_e(R.params)}

`), P.log(`Sending request '${R.method} - (${R.id})'.`, U);
      } else de("send-request", R);
    }
    function Ae(R) {
      if (!(y === je.Off || !P)) if (A === qn.Text) {
        let U;
        (y === je.Verbose || y === je.Compact) && (R.params ? U = `Params: ${_e(R.params)}

` : U = `No parameters provided.

`), P.log(`Sending notification '${R.method}'.`, U);
      } else de("send-notification", R);
    }
    function Ce(R, U, X) {
      if (!(y === je.Off || !P)) if (A === qn.Text) {
        let ie;
        (y === je.Verbose || y === je.Compact) && (R.error && R.error.data ? ie = `Error data: ${_e(R.error.data)}

` : R.result ? ie = `Result: ${_e(R.result)}

` : R.error === void 0 && (ie = `No result returned.

`)), P.log(`Sending response '${U} - (${R.id})'. Processing request took ${Date.now() - X}ms`, ie);
      } else de("send-response", R);
    }
    function He(R) {
      if (!(y === je.Off || !P)) if (A === qn.Text) {
        let U;
        (y === je.Verbose || y === je.Compact) && R.params && (U = `Params: ${_e(R.params)}

`), P.log(`Received request '${R.method} - (${R.id})'.`, U);
      } else de("receive-request", R);
    }
    function rt(R) {
      if (!(y === je.Off || !P || R.method === $d.type.method)) if (A === qn.Text) {
        let U;
        (y === je.Verbose || y === je.Compact) && (R.params ? U = `Params: ${_e(R.params)}

` : U = `No parameters provided.

`), P.log(`Received notification '${R.method}'.`, U);
      } else de("receive-notification", R);
    }
    function In(R, U) {
      if (!(y === je.Off || !P)) if (A === qn.Text) {
        let X;
        if ((y === je.Verbose || y === je.Compact) && (R.error && R.error.data ? X = `Error data: ${_e(R.error.data)}

` : R.result ? X = `Result: ${_e(R.result)}

` : R.error === void 0 && (X = `No result returned.

`)), U) {
          let ie = R.error ? ` Request failed: ${R.error.message} (${R.error.code}).` : "";
          P.log(`Received response '${U.method} - (${R.id})' in ${Date.now() - U.timerStart}ms.${ie}`, X);
        } else P.log(`Received response ${R.id} without active response promise.`, X);
      } else de("receive-response", R);
    }
    function de(R, U) {
      if (!P || y === je.Off) return;
      let X = {
        isLSPMessage: !0,
        type: R,
        message: U,
        timestamp: Date.now()
      };
      P.log(X);
    }
    function bn() {
      if (q()) throw new Ci(Ka.Closed, "Connection is closed.");
      if (Y()) throw new Ci(Ka.Disposed, "Connection is disposed.");
    }
    function Ge() {
      if (D()) throw new Ci(Ka.AlreadyListening, "Connection is already listening");
    }
    function ke() {
      if (!D()) throw new Error("Call listen() first.");
    }
    function tn(R) {
      return R === void 0 ? null : R;
    }
    function Qt(R) {
      if (R !== null) return R;
    }
    function Fn(R) {
      return R != null && !Array.isArray(R) && typeof R == "object";
    }
    function Gt(R, U) {
      switch (R) {
        case he.ParameterStructures.auto:
          return Fn(U) ? Qt(U) : [tn(U)];
        case he.ParameterStructures.byName:
          if (!Fn(U)) throw new Error("Received parameters by name but param is not an object literal.");
          return Qt(U);
        case he.ParameterStructures.byPosition:
          return [tn(U)];
        default:
          throw new Error(`Unknown parameter structure ${R.toString()}`);
      }
    }
    function ne(R, U) {
      let X,
        ie = R.numberOfParams;
      switch (ie) {
        case 0:
          X = void 0;
          break;
        case 1:
          X = Gt(R.parameterStructures, U[0]);
          break;
        default:
          X = [];
          for (let Be = 0; Be < U.length && Be < ie; Be++) X.push(tn(U[Be]));
          if (U.length < ie) for (let Be = U.length; Be < ie; Be++) X.push(null);
          break;
      }
      return X;
    }
    let ae = {
      sendNotification: (R, ...U) => {
        bn();
        let X, ie;
        if (gt.string(R)) {
          X = R;
          let Fe = U[0],
            et = 0,
            at = he.ParameterStructures.auto;
          he.ParameterStructures.is(Fe) && (et = 1, at = Fe);
          let De = U.length,
            Qe = De - et;
          switch (Qe) {
            case 0:
              ie = void 0;
              break;
            case 1:
              ie = Gt(at, U[et]);
              break;
            default:
              if (at === he.ParameterStructures.byName) throw new Error(`Received ${Qe} parameters for 'by Name' notification parameter structure.`);
              ie = U.slice(et, De).map(E => tn(E));
              break;
          }
        } else {
          let Fe = U;
          X = R.method, ie = ne(R, Fe);
        }
        let Be = {
          jsonrpc: c,
          method: X,
          params: ie
        };
        return Ae(Be), e.write(Be).catch(Fe => {
          throw i.error("Sending notification failed."), Fe;
        });
      },
      onNotification: (R, U) => {
        bn();
        let X;
        return gt.func(R) ? _ = R : U && (gt.string(R) ? (X = R, u.set(R, {
          type: void 0,
          handler: U
        })) : (X = R.method, u.set(R.method, {
          type: R,
          handler: U
        }))), {
          dispose: () => {
            X !== void 0 ? u.delete(X) : _ = void 0;
          }
        };
      },
      onProgress: (R, U, X) => {
        if (p.has(U)) throw new Error(`Progress handler for token ${U} already registered`);
        return p.set(U, X), {
          dispose: () => {
            p.delete(U);
          }
        };
      },
      sendProgress: (R, U, X) => ae.sendNotification(Co.type, {
        token: U,
        value: X
      }),
      onUnhandledProgress: W.event,
      sendRequest: (R, ...U) => {
        bn(), ke();
        let X, ie, Be;
        if (gt.string(R)) {
          X = R;
          let De = U[0],
            Qe = U[U.length - 1],
            E = 0,
            B = he.ParameterStructures.auto;
          he.ParameterStructures.is(De) && (E = 1, B = De);
          let re = U.length;
          Yd.CancellationToken.is(Qe) && (re = re - 1, Be = Qe);
          let Ie = re - E;
          switch (Ie) {
            case 0:
              ie = void 0;
              break;
            case 1:
              ie = Gt(B, U[E]);
              break;
            default:
              if (B === he.ParameterStructures.byName) throw new Error(`Received ${Ie} parameters for 'by Name' request parameter structure.`);
              ie = U.slice(E, re).map(Ve => tn(Ve));
              break;
          }
        } else {
          let De = U;
          X = R.method, ie = ne(R, De);
          let Qe = R.numberOfParams;
          Be = Yd.CancellationToken.is(De[Qe]) ? De[Qe] : void 0;
        }
        let Fe = o++,
          et;
        Be && (et = Be.onCancellationRequested(() => {
          let De = M.sender.sendCancellation(ae, Fe);
          return De === void 0 ? (i.log(`Received no promise from cancellation strategy when cancelling id ${Fe}`), Promise.resolve()) : De.catch(() => {
            i.log(`Sending cancellation messages for id ${Fe} failed`);
          });
        }));
        let at = {
          jsonrpc: c,
          id: Fe,
          method: X,
          params: ie
        };
        return ue(at), typeof M.sender.enableCancellation == "function" && M.sender.enableCancellation(at), new Promise(async (De, Qe) => {
          let E = Ie => {
              De(Ie), M.sender.cleanup(Fe), et?.dispose();
            },
            B = Ie => {
              Qe(Ie), M.sender.cleanup(Fe), et?.dispose();
            },
            re = {
              method: X,
              timerStart: Date.now(),
              resolve: E,
              reject: B
            };
          try {
            await e.write(at), T.set(Fe, re);
          } catch (Ie) {
            throw i.error("Sending request failed."), re.reject(new he.ResponseError(he.ErrorCodes.MessageWriteError, Ie.message ? Ie.message : "Unknown reason")), Ie;
          }
        });
      },
      onRequest: (R, U) => {
        bn();
        let X = null;
        return Vd.is(R) ? (X = void 0, l = R) : gt.string(R) ? (X = null, U !== void 0 && (X = R, d.set(R, {
          handler: U,
          type: void 0
        }))) : U !== void 0 && (X = R.method, d.set(R.method, {
          type: R,
          handler: U
        })), {
          dispose: () => {
            X !== null && (X !== void 0 ? d.delete(X) : l = void 0);
          }
        };
      },
      hasPendingResponse: () => T.size > 0,
      trace: async (R, U, X) => {
        let ie = !1,
          Be = qn.Text;
        X !== void 0 && (gt.boolean(X) ? ie = X : (ie = X.sendNotification || !1, Be = X.traceFormat || qn.Text)), y = R, A = Be, y === je.Off ? P = void 0 : P = U, ie && !q() && !Y() && (await ae.sendNotification(_E.type, {
          value: je.toString(R)
        }));
      },
      onError: G.event,
      onClose: L.event,
      onUnhandledNotification: K.event,
      onDispose: O.event,
      end: () => {
        e.end();
      },
      dispose: () => {
        if (Y()) return;
        F = Gn.Disposed, O.fire(void 0);
        let R = new he.ResponseError(he.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
        for (let U of T.values()) U.reject(R);
        T = new Map(), v = new Map(), N = new Set(), S = new dE.LinkedMap(), gt.func(e.dispose) && e.dispose(), gt.func(t.dispose) && t.dispose();
      },
      listen: () => {
        bn(), Ge(), F = Gn.Listening, t.listen(bt);
      },
      inspect: () => {
        (0, lE.default)().console.log("inspect");
      }
    };
    return ae.onNotification($d.type, R => {
      if (y === je.Off || !P) return;
      let U = y === je.Verbose || y === je.Compact;
      P.log(R.message, U ? R.verbose : void 0);
    }), ae.onNotification(Co.type, R => {
      let U = p.get(R.token);
      U ? U(R.value) : W.fire(R);
    }), ae;
  }
  pe.createMessageConnection = nP;
});
var Qa = f(V => {
  "use strict";

  Object.defineProperty(V, "__esModule", {
    value: !0
  });
  V.ProgressType = V.ProgressToken = V.createMessageConnection = V.NullLogger = V.ConnectionOptions = V.ConnectionStrategy = V.AbstractMessageBuffer = V.WriteableStreamMessageWriter = V.AbstractMessageWriter = V.MessageWriter = V.ReadableStreamMessageReader = V.AbstractMessageReader = V.MessageReader = V.SharedArrayReceiverStrategy = V.SharedArraySenderStrategy = V.CancellationToken = V.CancellationTokenSource = V.Emitter = V.Event = V.Disposable = V.LRUCache = V.Touch = V.LinkedMap = V.ParameterStructures = V.NotificationType9 = V.NotificationType8 = V.NotificationType7 = V.NotificationType6 = V.NotificationType5 = V.NotificationType4 = V.NotificationType3 = V.NotificationType2 = V.NotificationType1 = V.NotificationType0 = V.NotificationType = V.ErrorCodes = V.ResponseError = V.RequestType9 = V.RequestType8 = V.RequestType7 = V.RequestType6 = V.RequestType5 = V.RequestType4 = V.RequestType3 = V.RequestType2 = V.RequestType1 = V.RequestType0 = V.RequestType = V.Message = V.RAL = void 0;
  V.MessageStrategy = V.CancellationStrategy = V.CancellationSenderStrategy = V.CancellationReceiverStrategy = V.ConnectionError = V.ConnectionErrors = V.LogTraceNotification = V.SetTraceNotification = V.TraceFormat = V.TraceValues = V.Trace = void 0;
  var st = hd();
  Object.defineProperty(V, "Message", {
    enumerable: !0,
    get: function () {
      return st.Message;
    }
  });
  Object.defineProperty(V, "RequestType", {
    enumerable: !0,
    get: function () {
      return st.RequestType;
    }
  });
  Object.defineProperty(V, "RequestType0", {
    enumerable: !0,
    get: function () {
      return st.RequestType0;
    }
  });
  Object.defineProperty(V, "RequestType1", {
    enumerable: !0,
    get: function () {
      return st.RequestType1;
    }
  });
  Object.defineProperty(V, "RequestType2", {
    enumerable: !0,
    get: function () {
      return st.RequestType2;
    }
  });
  Object.defineProperty(V, "RequestType3", {
    enumerable: !0,
    get: function () {
      return st.RequestType3;
    }
  });
  Object.defineProperty(V, "RequestType4", {
    enumerable: !0,
    get: function () {
      return st.RequestType4;
    }
  });
  Object.defineProperty(V, "RequestType5", {
    enumerable: !0,
    get: function () {
      return st.RequestType5;
    }
  });
  Object.defineProperty(V, "RequestType6", {
    enumerable: !0,
    get: function () {
      return st.RequestType6;
    }
  });
  Object.defineProperty(V, "RequestType7", {
    enumerable: !0,
    get: function () {
      return st.RequestType7;
    }
  });
  Object.defineProperty(V, "RequestType8", {
    enumerable: !0,
    get: function () {
      return st.RequestType8;
    }
  });
  Object.defineProperty(V, "RequestType9", {
    enumerable: !0,
    get: function () {
      return st.RequestType9;
    }
  });
  Object.defineProperty(V, "ResponseError", {
    enumerable: !0,
    get: function () {
      return st.ResponseError;
    }
  });
  Object.defineProperty(V, "ErrorCodes", {
    enumerable: !0,
    get: function () {
      return st.ErrorCodes;
    }
  });
  Object.defineProperty(V, "NotificationType", {
    enumerable: !0,
    get: function () {
      return st.NotificationType;
    }
  });
  Object.defineProperty(V, "NotificationType0", {
    enumerable: !0,
    get: function () {
      return st.NotificationType0;
    }
  });
  Object.defineProperty(V, "NotificationType1", {
    enumerable: !0,
    get: function () {
      return st.NotificationType1;
    }
  });
  Object.defineProperty(V, "NotificationType2", {
    enumerable: !0,
    get: function () {
      return st.NotificationType2;
    }
  });
  Object.defineProperty(V, "NotificationType3", {
    enumerable: !0,
    get: function () {
      return st.NotificationType3;
    }
  });
  Object.defineProperty(V, "NotificationType4", {
    enumerable: !0,
    get: function () {
      return st.NotificationType4;
    }
  });
  Object.defineProperty(V, "NotificationType5", {
    enumerable: !0,
    get: function () {
      return st.NotificationType5;
    }
  });
  Object.defineProperty(V, "NotificationType6", {
    enumerable: !0,
    get: function () {
      return st.NotificationType6;
    }
  });
  Object.defineProperty(V, "NotificationType7", {
    enumerable: !0,
    get: function () {
      return st.NotificationType7;
    }
  });
  Object.defineProperty(V, "NotificationType8", {
    enumerable: !0,
    get: function () {
      return st.NotificationType8;
    }
  });
  Object.defineProperty(V, "NotificationType9", {
    enumerable: !0,
    get: function () {
      return st.NotificationType9;
    }
  });
  Object.defineProperty(V, "ParameterStructures", {
    enumerable: !0,
    get: function () {
      return st.ParameterStructures;
    }
  });
  var Zd = bd();
  Object.defineProperty(V, "LinkedMap", {
    enumerable: !0,
    get: function () {
      return Zd.LinkedMap;
    }
  });
  Object.defineProperty(V, "LRUCache", {
    enumerable: !0,
    get: function () {
      return Zd.LRUCache;
    }
  });
  Object.defineProperty(V, "Touch", {
    enumerable: !0,
    get: function () {
      return Zd.Touch;
    }
  });
  var rP = tE();
  Object.defineProperty(V, "Disposable", {
    enumerable: !0,
    get: function () {
      return rP.Disposable;
    }
  });
  var fE = hi();
  Object.defineProperty(V, "Event", {
    enumerable: !0,
    get: function () {
      return fE.Event;
    }
  });
  Object.defineProperty(V, "Emitter", {
    enumerable: !0,
    get: function () {
      return fE.Emitter;
    }
  });
  var EE = Ha();
  Object.defineProperty(V, "CancellationTokenSource", {
    enumerable: !0,
    get: function () {
      return EE.CancellationTokenSource;
    }
  });
  Object.defineProperty(V, "CancellationToken", {
    enumerable: !0,
    get: function () {
      return EE.CancellationToken;
    }
  });
  var SE = nE();
  Object.defineProperty(V, "SharedArraySenderStrategy", {
    enumerable: !0,
    get: function () {
      return SE.SharedArraySenderStrategy;
    }
  });
  Object.defineProperty(V, "SharedArrayReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return SE.SharedArrayReceiverStrategy;
    }
  });
  var jd = rE();
  Object.defineProperty(V, "MessageReader", {
    enumerable: !0,
    get: function () {
      return jd.MessageReader;
    }
  });
  Object.defineProperty(V, "AbstractMessageReader", {
    enumerable: !0,
    get: function () {
      return jd.AbstractMessageReader;
    }
  });
  Object.defineProperty(V, "ReadableStreamMessageReader", {
    enumerable: !0,
    get: function () {
      return jd.ReadableStreamMessageReader;
    }
  });
  var Jd = sE();
  Object.defineProperty(V, "MessageWriter", {
    enumerable: !0,
    get: function () {
      return Jd.MessageWriter;
    }
  });
  Object.defineProperty(V, "AbstractMessageWriter", {
    enumerable: !0,
    get: function () {
      return Jd.AbstractMessageWriter;
    }
  });
  Object.defineProperty(V, "WriteableStreamMessageWriter", {
    enumerable: !0,
    get: function () {
      return Jd.WriteableStreamMessageWriter;
    }
  });
  var iP = cE();
  Object.defineProperty(V, "AbstractMessageBuffer", {
    enumerable: !0,
    get: function () {
      return iP.AbstractMessageBuffer;
    }
  });
  var Yt = gE();
  Object.defineProperty(V, "ConnectionStrategy", {
    enumerable: !0,
    get: function () {
      return Yt.ConnectionStrategy;
    }
  });
  Object.defineProperty(V, "ConnectionOptions", {
    enumerable: !0,
    get: function () {
      return Yt.ConnectionOptions;
    }
  });
  Object.defineProperty(V, "NullLogger", {
    enumerable: !0,
    get: function () {
      return Yt.NullLogger;
    }
  });
  Object.defineProperty(V, "createMessageConnection", {
    enumerable: !0,
    get: function () {
      return Yt.createMessageConnection;
    }
  });
  Object.defineProperty(V, "ProgressToken", {
    enumerable: !0,
    get: function () {
      return Yt.ProgressToken;
    }
  });
  Object.defineProperty(V, "ProgressType", {
    enumerable: !0,
    get: function () {
      return Yt.ProgressType;
    }
  });
  Object.defineProperty(V, "Trace", {
    enumerable: !0,
    get: function () {
      return Yt.Trace;
    }
  });
  Object.defineProperty(V, "TraceValues", {
    enumerable: !0,
    get: function () {
      return Yt.TraceValues;
    }
  });
  Object.defineProperty(V, "TraceFormat", {
    enumerable: !0,
    get: function () {
      return Yt.TraceFormat;
    }
  });
  Object.defineProperty(V, "SetTraceNotification", {
    enumerable: !0,
    get: function () {
      return Yt.SetTraceNotification;
    }
  });
  Object.defineProperty(V, "LogTraceNotification", {
    enumerable: !0,
    get: function () {
      return Yt.LogTraceNotification;
    }
  });
  Object.defineProperty(V, "ConnectionErrors", {
    enumerable: !0,
    get: function () {
      return Yt.ConnectionErrors;
    }
  });
  Object.defineProperty(V, "ConnectionError", {
    enumerable: !0,
    get: function () {
      return Yt.ConnectionError;
    }
  });
  Object.defineProperty(V, "CancellationReceiverStrategy", {
    enumerable: !0,
    get: function () {
      return Yt.CancellationReceiverStrategy;
    }
  });
  Object.defineProperty(V, "CancellationSenderStrategy", {
    enumerable: !0,
    get: function () {
      return Yt.CancellationSenderStrategy;
    }
  });
  Object.defineProperty(V, "CancellationStrategy", {
    enumerable: !0,
    get: function () {
      return Yt.CancellationStrategy;
    }
  });
  Object.defineProperty(V, "MessageStrategy", {
    enumerable: !0,
    get: function () {
      return Yt.MessageStrategy;
    }
  });
  var oP = Dr();
  V.RAL = oP.default;
});