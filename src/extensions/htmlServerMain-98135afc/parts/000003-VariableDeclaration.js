var Wp = ne(le => {
  "use strict";

  var E2 = le && le.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    M2 = le && le.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    T2 = le && le.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && E2(n, e, i[r]);
        return M2(n, e), n;
      };
    })(),
    D2 = le && le.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(le, "__esModule", {
    value: !0
  });
  le.ConnectionOptions = le.MessageStrategy = le.CancellationStrategy = le.CancellationSenderStrategy = le.CancellationReceiverStrategy = le.RequestCancellationReceiverStrategy = le.IdCancellationReceiverStrategy = le.ConnectionStrategy = le.ConnectionError = le.ConnectionErrors = le.LogTraceNotification = le.SetTraceNotification = le.TraceFormat = le.TraceValues = le.TraceValue = le.Trace = le.NullLogger = le.ProgressType = le.ProgressToken = void 0;
  le.createMessageConnection = R2;
  var zp = D2(Hn()),
    Ne = T2(Vi()),
    ue = wc(),
    Np = vc(),
    rs = Gi(),
    qc = fa(),
    os;
  (function (t) {
    t.type = new ue.NotificationType("$/cancelRequest");
  })(os || (os = {}));
  var Hc;
  (function (t) {
    function e(n) {
      return typeof n == "string" || typeof n == "number";
    }
    t.is = e;
  })(Hc || (le.ProgressToken = Hc = {}));
  var ss;
  (function (t) {
    t.type = new ue.NotificationType("$/progress");
  })(ss || (ss = {}));
  var Bc = class {
    __;
    _pr;
    constructor() {}
  };
  le.ProgressType = Bc;
  var jc;
  (function (t) {
    function e(n) {
      return Ne.func(n);
    }
    t.is = e;
  })(jc || (jc = {}));
  le.NullLogger = Object.freeze({
    error: () => {},
    warn: () => {},
    info: () => {},
    log: () => {}
  });
  var _e;
  (function (t) {
    t[t.Off = 0] = "Off", t[t.Messages = 1] = "Messages", t[t.Compact = 2] = "Compact", t[t.Verbose = 3] = "Verbose";
  })(_e || (le.Trace = _e = {}));
  var $c;
  (function (t) {
    t.Off = "off", t.Messages = "messages", t.Compact = "compact", t.Verbose = "verbose";
  })($c || (le.TraceValue = $c = {}));
  le.TraceValues = $c;
  (function (t) {
    function e(i) {
      if (!Ne.string(i)) return t.Off;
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
  })(_e || (le.Trace = _e = {}));
  var kt;
  (function (t) {
    t.Text = "text", t.JSON = "json";
  })(kt || (le.TraceFormat = kt = {}));
  (function (t) {
    function e(n) {
      return Ne.string(n) ? (n = n.toLowerCase(), n === "json" ? t.JSON : t.Text) : t.Text;
    }
    t.fromString = e;
  })(kt || (le.TraceFormat = kt = {}));
  var Vc;
  (function (t) {
    t.type = new ue.NotificationType("$/setTrace");
  })(Vc || (le.SetTraceNotification = Vc = {}));
  var _a;
  (function (t) {
    t.type = new ue.NotificationType("$/logTrace");
  })(_a || (le.LogTraceNotification = _a = {}));
  var as;
  (function (t) {
    t[t.Closed = 1] = "Closed", t[t.Disposed = 2] = "Disposed", t[t.AlreadyListening = 3] = "AlreadyListening";
  })(as || (le.ConnectionErrors = as = {}));
  var Xi = class t extends Error {
    code;
    constructor(e, n) {
      super(n), this.code = e, Object.setPrototypeOf(this, t.prototype);
    }
  };
  le.ConnectionError = Xi;
  var Gc;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Ne.func(i.cancelUndispatched);
    }
    t.is = e;
  })(Gc || (le.ConnectionStrategy = Gc = {}));
  var va;
  (function (t) {
    function e(n) {
      let i = n;
      return i && (i.kind === void 0 || i.kind === "id") && Ne.func(i.createCancellationTokenSource) && (i.dispose === void 0 || Ne.func(i.dispose));
    }
    t.is = e;
  })(va || (le.IdCancellationReceiverStrategy = va = {}));
  var Kc;
  (function (t) {
    function e(n) {
      let i = n;
      return i && i.kind === "request" && Ne.func(i.createCancellationTokenSource) && (i.dispose === void 0 || Ne.func(i.dispose));
    }
    t.is = e;
  })(Kc || (le.RequestCancellationReceiverStrategy = Kc = {}));
  var Sa;
  (function (t) {
    t.Message = Object.freeze({
      createCancellationTokenSource(n) {
        return new qc.CancellationTokenSource();
      }
    });
    function e(n) {
      return va.is(n) || Kc.is(n);
    }
    t.is = e;
  })(Sa || (le.CancellationReceiverStrategy = Sa = {}));
  var ya;
  (function (t) {
    t.Message = Object.freeze({
      sendCancellation(n, i) {
        return n.sendNotification(os.type, {
          id: i
        });
      },
      cleanup(n) {}
    });
    function e(n) {
      let i = n;
      return i && Ne.func(i.sendCancellation) && Ne.func(i.cleanup);
    }
    t.is = e;
  })(ya || (le.CancellationSenderStrategy = ya = {}));
  var Fa;
  (function (t) {
    t.Message = Object.freeze({
      receiver: Sa.Message,
      sender: ya.Message
    });
    function e(n) {
      let i = n;
      return i && Sa.is(i.receiver) && ya.is(i.sender);
    }
    t.is = e;
  })(Fa || (le.CancellationStrategy = Fa = {}));
  var Ca;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Ne.func(i.handleMessage);
    }
    t.is = e;
  })(Ca || (le.MessageStrategy = Ca = {}));
  var Lp;
  (function (t) {
    function e(n) {
      let i = n;
      return i && (Fa.is(i.cancellationStrategy) || Gc.is(i.connectionStrategy) || Ca.is(i.messageStrategy) || Ne.number(i.maxParallelism));
    }
    t.is = e;
  })(Lp || (le.ConnectionOptions = Lp = {}));
  var jt;
  (function (t) {
    t[t.New = 1] = "New", t[t.Listening = 2] = "Listening", t[t.Closed = 3] = "Closed", t[t.Disposed = 4] = "Disposed";
  })(jt || (jt = {}));
  function R2(t, e, n, i) {
    let r = n !== void 0 ? n : le.NullLogger,
      s = 0,
      a = 0,
      l = 0,
      o = "2.0",
      c = i?.maxParallelism ?? -1,
      h = 0,
      d,
      u = new Map(),
      b,
      M = new Map(),
      y = new Map(),
      P,
      T = new Np.LinkedMap(),
      m = new Map(),
      v = new Set(),
      I = new Map(),
      $ = _e.Off,
      k = kt.Text,
      f,
      p = jt.New,
      w = new rs.Emitter(),
      z = new rs.Emitter(),
      x = new rs.Emitter(),
      A = new rs.Emitter(),
      H = new rs.Emitter(),
      B = i && i.cancellationStrategy ? i.cancellationStrategy : Fa.Message;
    function S(F) {}
    function E() {
      return p === jt.Listening;
    }
    function R() {
      return p === jt.Closed;
    }
    function j() {
      return p === jt.Disposed;
    }
    function V() {
      (p === jt.New || p === jt.Listening) && (p = jt.Closed, z.fire(void 0));
    }
    function W(F) {
      w.fire([F, void 0, void 0]);
    }
    function Y(F) {
      w.fire(F);
    }
    t.onClose(V), t.onError(W), e.onClose(V), e.onError(Y);
    function ie(F) {
      if (F === null) throw new Error("Can't send requests with id null since the response can't be correlated.");
      return "req-" + F.toString();
    }
    function he(F) {
      return F === null ? "res-unknown-" + (++l).toString() : "res-" + F.toString();
    }
    function pe() {
      return "not-" + (++a).toString();
    }
    function Ke(F, q) {
      ue.Message.isRequest(q) ? F.set(ie(q.id), q) : ue.Message.isResponse(q) ? c === -1 ? F.set(he(q.id), q) : lp(q) : F.set(pe(), q);
    }
    function mn() {
      P || T.size === 0 || c !== -1 && h >= c || (P = (0, zp.default)().timer.setImmediate(async () => {
        if (P = void 0, T.size === 0 || c !== -1 && h >= c) return;
        let F = T.shift(),
          q;
        try {
          h++;
          let X = i?.messageStrategy;
          Ca.is(X) ? q = X.handleMessage(F, op) : q = op(F);
        } catch (X) {
          r.error(`Processing message queue failed: ${X.toString()}`);
        } finally {
          q instanceof Promise ? q.then(() => {
            h--, mn();
          }).catch(X => {
            r.error(`Processing message queue failed: ${X.toString()}`);
          }) : h--, mn();
        }
      }));
    }
    async function op(F) {
      return ue.Message.isRequest(F) ? f0(F) : ue.Message.isNotification(F) ? g0(F) : ue.Message.isResponse(F) ? lp(F) : b0(F);
    }
    let m0 = F => {
      try {
        if (ue.Message.isNotification(F) && F.method === os.type.method) {
          let q = F.params.id,
            X = ie(q),
            ae = T.get(X);
          if (ue.Message.isRequest(ae)) {
            let ze = i?.connectionStrategy,
              Fe = ze && ze.cancelUndispatched ? ze.cancelUndispatched(ae, S) : void 0;
            if (Fe && (Fe.error !== void 0 || Fe.result !== void 0)) {
              T.delete(X), I.delete(q), Fe.id = ae.id, Bl(Fe, F.method, Date.now()), e.write(Fe).catch(() => r.error("Sending response for canceled message failed."));
              return;
            }
          }
          let we = I.get(q);
          if (we !== void 0) {
            we.cancel(), jl(F);
            return;
          } else v.add(q);
        }
        Ke(T, F);
      } finally {
        mn();
      }
    };
    async function f0(F) {
      if (j()) return Promise.resolve();
      function q(Je, at, We) {
        let Ue = {
          jsonrpc: o,
          id: F.id
        };
        return Je instanceof ue.ResponseError ? Ue.error = Je.toJson() : Ue.result = Je === void 0 ? null : Je, Bl(Ue, at, We), e.write(Ue);
      }
      function X(Je, at, We) {
        let Ue = {
          jsonrpc: o,
          id: F.id,
          error: Je.toJson()
        };
        return Bl(Ue, at, We), e.write(Ue);
      }
      v0(F);
      let ae = u.get(F.method),
        we,
        ze;
      ae && (we = ae.type, ze = ae.handler);
      let Fe = Date.now();
      if (ze || d) {
        let Je = F.id ?? String(Date.now()),
          at = va.is(B.receiver) ? B.receiver.createCancellationTokenSource(Je) : B.receiver.createCancellationTokenSource(F);
        F.id !== null && v.has(F.id) && at.cancel(), F.id !== null && I.set(Je, at);
        try {
          let We;
          if (ze) {
            if (F.params === void 0) {
              if (we !== void 0 && we.numberOfParams !== 0) return X(new ue.ResponseError(ue.ErrorCodes.InvalidParams, `Request ${F.method} defines ${we.numberOfParams} params but received none.`), F.method, Fe);
              We = ze(at.token);
            } else if (Array.isArray(F.params)) {
              if (we !== void 0 && we.parameterStructures === ue.ParameterStructures.byName) return X(new ue.ResponseError(ue.ErrorCodes.InvalidParams, `Request ${F.method} defines parameters by name but received parameters by position`), F.method, Fe);
              We = ze(...F.params, at.token);
            } else {
              if (we !== void 0 && we.parameterStructures === ue.ParameterStructures.byPosition) return X(new ue.ResponseError(ue.ErrorCodes.InvalidParams, `Request ${F.method} defines parameters by position but received parameters by name`), F.method, Fe);
              We = ze(F.params, at.token);
            }
          } else d && (We = d(F.method, F.params, at.token));
          let Ue = await We;
          await q(Ue, F.method, Fe);
        } catch (We) {
          We instanceof ue.ResponseError ? await q(We, F.method, Fe) : We && Ne.string(We.message) ? await X(new ue.ResponseError(ue.ErrorCodes.InternalError, `Request ${F.method} failed with message: ${We.message}`), F.method, Fe) : await X(new ue.ResponseError(ue.ErrorCodes.InternalError, `Request ${F.method} failed unexpectedly without providing any details.`), F.method, Fe);
        } finally {
          I.delete(Je);
        }
      } else await X(new ue.ResponseError(ue.ErrorCodes.MethodNotFound, `Unhandled method ${F.method}`), F.method, Fe);
    }
    function lp(F) {
      if (!j()) if (F.id === null) F.error ? r.error(`Received response message without id: Error is: 
${JSON.stringify(F.error, void 0, 4)}`) : r.error("Received response message without id. No further error information provided.");else {
        let q = F.id,
          X = m.get(q);
        if (S0(F, X), X !== void 0) {
          m.delete(q);
          try {
            if (F.error) {
              let ae = F.error;
              X.reject(new ue.ResponseError(ae.code, ae.message, ae.data));
            } else if (F.result !== void 0) X.resolve(F.result);else throw new Error("Should never happen.");
          } catch (ae) {
            ae.message ? r.error(`Response handler '${X.method}' failed with message: ${ae.message}`) : r.error(`Response handler '${X.method}' failed unexpectedly.`);
          }
        }
      }
    }
    async function g0(F) {
      if (j()) return;
      let q, X;
      if (F.method === os.type.method) {
        let ae = F.params.id;
        v.delete(ae), jl(F);
        return;
      } else {
        let ae = M.get(F.method);
        ae && (X = ae.handler, q = ae.type);
      }
      if (X || b) try {
        if (jl(F), X) {
          if (F.params === void 0) q !== void 0 && q.numberOfParams !== 0 && q.parameterStructures !== ue.ParameterStructures.byName && r.error(`Notification ${F.method} defines ${q.numberOfParams} params but received none.`), await X();else if (Array.isArray(F.params)) {
            let ae = F.params;
            F.method === ss.type.method && ae.length === 2 && Hc.is(ae[0]) ? await X({
              token: ae[0],
              value: ae[1]
            }) : (q !== void 0 && (q.parameterStructures === ue.ParameterStructures.byName && r.error(`Notification ${F.method} defines parameters by name but received parameters by position`), q.numberOfParams !== F.params.length && r.error(`Notification ${F.method} defines ${q.numberOfParams} params but received ${ae.length} arguments`)), await X(...ae));
          } else q !== void 0 && q.parameterStructures === ue.ParameterStructures.byPosition && r.error(`Notification ${F.method} defines parameters by position but received parameters by name`), await X(F.params);
        } else b && (await b(F.method, F.params));
      } catch (ae) {
        ae.message ? r.error(`Notification handler '${F.method}' failed with message: ${ae.message}`) : r.error(`Notification handler '${F.method}' failed unexpectedly.`);
      } else x.fire(F);
    }
    function b0(F) {
      if (!F) {
        r.error("Received empty message.");
        return;
      }
      r.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(F, null, 4)}`);
      let q = F;
      if (Ne.string(q.id) || Ne.number(q.id)) {
        let X = q.id,
          ae = m.get(X);
        ae && ae.reject(new Error("The received response has neither a result nor an error property."));
      }
    }
    function Wn(F) {
      if (F != null) switch ($) {
        case _e.Verbose:
          return JSON.stringify(F, null, 4);
        case _e.Compact:
          return JSON.stringify(F);
        default:
          return;
      }
    }
    function w0(F) {
      if (!($ === _e.Off || !f)) if (k === kt.Text) {
        let q;
        ($ === _e.Verbose || $ === _e.Compact) && F.params && (q = `Params: ${Wn(F.params)}`), f.log(`Sending request '${F.method} - (${F.id})'.`, q);
      } else $i("send-request", F);
    }
    function _0(F) {
      if (!($ === _e.Off || !f)) if (k === kt.Text) {
        let q;
        ($ === _e.Verbose || $ === _e.Compact) && (F.params ? q = `Params: ${Wn(F.params)}` : q = "No parameters provided."), f.log(`Sending notification '${F.method}'.`, q);
      } else $i("send-notification", F);
    }
    function Bl(F, q, X) {
      if (!($ === _e.Off || !f)) if (k === kt.Text) {
        let ae;
        ($ === _e.Verbose || $ === _e.Compact) && (F.error && F.error.data ? ae = `Error data: ${Wn(F.error.data)}` : F.result ? ae = `Result: ${Wn(F.result)}` : F.error === void 0 && (ae = "No result returned.")), f.log(`Sending response '${q} - (${F.id})'. Processing request took ${Date.now() - X}ms`, ae);
      } else $i("send-response", F);
    }
    function v0(F) {
      if (!($ === _e.Off || !f)) if (k === kt.Text) {
        let q;
        ($ === _e.Verbose || $ === _e.Compact) && F.params && (q = `Params: ${Wn(F.params)}`), f.log(`Received request '${F.method} - (${F.id})'.`, q);
      } else $i("receive-request", F);
    }
    function jl(F) {
      if (!($ === _e.Off || !f || F.method === _a.type.method)) if (k === kt.Text) {
        let q;
        ($ === _e.Verbose || $ === _e.Compact) && (F.params ? q = `Params: ${Wn(F.params)}` : q = "No parameters provided."), f.log(`Received notification '${F.method}'.`, q);
      } else $i("receive-notification", F);
    }
    function S0(F, q) {
      if (!($ === _e.Off || !f)) if (k === kt.Text) {
        let X;
        if (($ === _e.Verbose || $ === _e.Compact) && (F.error && F.error.data ? X = `Error data: ${Wn(F.error.data)}` : F.result ? X = `Result: ${Wn(F.result)}` : F.error === void 0 && (X = "No result returned.")), q) {
          let ae = F.error ? ` Request failed: ${F.error.message} (${F.error.code}).` : "";
          f.log(`Received response '${q.method} - (${F.id})' in ${Date.now() - q.timerStart}ms.${ae}`, X);
        } else f.log(`Received response ${F.id} without active response promise.`, X);
      } else $i("receive-response", F);
    }
    function $i(F, q) {
      if (!f || $ === _e.Off) return;
      let X = {
        isLSPMessage: !0,
        type: F,
        message: q,
        timestamp: Date.now()
      };
      f.log(X);
    }
    function Zr() {
      if (R()) throw new Xi(as.Closed, "Connection is closed.");
      if (j()) throw new Xi(as.Disposed, "Connection is disposed.");
    }
    function y0() {
      if (E()) throw new Xi(as.AlreadyListening, "Connection is already listening");
    }
    function F0() {
      if (!E()) throw new Error("Call listen() first.");
    }
    function Qr(F) {
      return F === void 0 ? null : F;
    }
    function cp(F) {
      if (F !== null) return F;
    }
    function hp(F) {
      return F != null && !Array.isArray(F) && typeof F == "object";
    }
    function $l(F, q) {
      switch (F) {
        case ue.ParameterStructures.auto:
          return hp(q) ? cp(q) : [Qr(q)];
        case ue.ParameterStructures.byName:
          if (!hp(q)) throw new Error("Received parameters by name but param is not an object literal.");
          return cp(q);
        case ue.ParameterStructures.byPosition:
          return [Qr(q)];
        default:
          throw new Error(`Unknown parameter structure ${F.toString()}`);
      }
    }
    function dp(F, q) {
      let X,
        ae = F.numberOfParams;
      switch (ae) {
        case 0:
          X = void 0;
          break;
        case 1:
          X = $l(F.parameterStructures, q[0]);
          break;
        default:
          X = [];
          for (let we = 0; we < q.length && we < ae; we++) X.push(Qr(q[we]));
          if (q.length < ae) for (let we = q.length; we < ae; we++) X.push(null);
          break;
      }
      return X;
    }
    let wi = {
      sendNotification: (F, ...q) => {
        Zr();
        let X, ae;
        if (Ne.string(F)) {
          X = F;
          let ze = q[0],
            Fe = 0,
            Je = ue.ParameterStructures.auto;
          ue.ParameterStructures.is(ze) && (Fe = 1, Je = ze);
          let at = q.length,
            We = at - Fe;
          switch (We) {
            case 0:
              ae = void 0;
              break;
            case 1:
              ae = $l(Je, q[Fe]);
              break;
            default:
              if (Je === ue.ParameterStructures.byName) throw new Error(`Received ${We} parameters for 'by Name' notification parameter structure.`);
              ae = q.slice(Fe, at).map(Ue => Qr(Ue));
              break;
          }
        } else {
          let ze = q;
          X = F.method, ae = dp(F, ze);
        }
        let we = {
          jsonrpc: o,
          method: X,
          params: ae
        };
        return _0(we), e.write(we).catch(ze => {
          throw r.error("Sending notification failed."), ze;
        });
      },
      onNotification: (F, q) => {
        Zr();
        let X;
        return Ne.func(F) ? b = F : q && (Ne.string(F) ? (X = F, M.set(F, {
          type: void 0,
          handler: q
        })) : (X = F.method, M.set(F.method, {
          type: F,
          handler: q
        }))), {
          dispose: () => {
            X !== void 0 ? M.get(X)?.handler === q && M.delete(X) : b === F && (b = void 0);
          }
        };
      },
      onProgress: (F, q, X) => {
        if (y.has(q)) throw new Error(`Progress handler for token ${q} already registered`);
        return y.set(q, X), {
          dispose: () => {
            y.get(q) === X && y.delete(q);
          }
        };
      },
      sendProgress: (F, q, X) => wi.sendNotification(ss.type, {
        token: q,
        value: X
      }),
      onUnhandledProgress: A.event,
      sendRequest: (F, ...q) => {
        Zr(), F0();
        function X(Ue, Ht) {
          let fn = B.sender.sendCancellation(Ue, Ht);
          fn === void 0 ? r.log(`Received no promise from cancellation strategy when cancelling id ${Ht}`) : fn.catch(() => {
            r.log(`Sending cancellation messages for id ${Ht} failed.`);
          });
        }
        let ae, we, ze;
        if (Ne.string(F)) {
          ae = F;
          let Ue = q[0],
            Ht = q[q.length - 1],
            fn = 0,
            es = ue.ParameterStructures.auto;
          ue.ParameterStructures.is(Ue) && (fn = 1, es = Ue);
          let _i = q.length;
          qc.CancellationToken.is(Ht) && (_i = _i - 1, ze = Ht);
          let rn = _i - fn;
          switch (rn) {
            case 0:
              we = void 0;
              break;
            case 1:
              we = $l(es, q[fn]);
              break;
            default:
              if (es === ue.ParameterStructures.byName) throw new Error(`Received ${rn} parameters for 'by Name' request parameter structure.`);
              we = q.slice(fn, _i).map(C0 => Qr(C0));
              break;
          }
        } else {
          let Ue = q;
          ae = F.method, we = dp(F, Ue);
          let Ht = F.numberOfParams;
          ze = qc.CancellationToken.is(Ue[Ht]) ? Ue[Ht] : void 0;
        }
        let Fe = s++,
          Je,
          at = !1;
        ze !== void 0 && (ze.isCancellationRequested ? at = !0 : Je = ze.onCancellationRequested(() => {
          X(wi, Fe);
        }));
        let We = {
          jsonrpc: o,
          id: Fe,
          method: ae,
          params: we
        };
        return w0(We), typeof B.sender.enableCancellation == "function" && B.sender.enableCancellation(We), new Promise(async (Ue, Ht) => {
          let fn = rn => {
              Ue(rn), B.sender.cleanup(Fe), Je?.dispose();
            },
            es = rn => {
              Ht(rn), B.sender.cleanup(Fe), Je?.dispose();
            },
            _i = {
              method: ae,
              timerStart: Date.now(),
              resolve: fn,
              reject: es
            };
          try {
            m.set(Fe, _i), await e.write(We), at && X(wi, Fe);
          } catch (rn) {
            throw m.delete(Fe), _i.reject(new ue.ResponseError(ue.ErrorCodes.MessageWriteError, rn.message ? rn.message : "Unknown reason")), r.error("Sending request failed."), rn;
          }
        });
      },
      onRequest: (F, q) => {
        Zr();
        let X = null;
        return jc.is(F) ? (X = void 0, d = F) : Ne.string(F) ? (X = null, q !== void 0 && (X = F, u.set(F, {
          handler: q,
          type: void 0
        }))) : q !== void 0 && (X = F.method, u.set(F.method, {
          type: F,
          handler: q
        })), {
          dispose: () => {
            X !== null && (X !== void 0 ? u.get(X)?.handler === q && u.delete(X) : d === F && (d = void 0));
          }
        };
      },
      hasPendingResponse: () => m.size > 0,
      trace: async (F, q, X) => {
        let ae = !1,
          we = kt.Text;
        X !== void 0 && (Ne.boolean(X) ? ae = X : (ae = X.sendNotification || !1, we = X.traceFormat || kt.Text)), $ = F, k = we, $ === _e.Off ? f = void 0 : f = q, ae && !R() && !j() && (await wi.sendNotification(Vc.type, {
          value: _e.toString(F)
        }));
      },
      onError: w.event,
      onClose: z.event,
      onUnhandledNotification: x.event,
      onDispose: H.event,
      end: () => {
        e.end();
      },
      dispose: () => {
        if (j()) return;
        p = jt.Disposed, H.fire(void 0);
        let F = new ue.ResponseError(ue.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
        for (let q of m.values()) q.reject(F);
        m = new Map(), I = new Map(), v = new Set(), T = new Np.LinkedMap(), Ne.func(e.dispose) && e.dispose(), Ne.func(t.dispose) && t.dispose();
      },
      listen: () => {
        Zr(), y0(), p = jt.Listening, t.listen(m0);
      },
      inspect: () => {
        (0, zp.default)().console.log("inspect");
      }
    };
    return wi.onNotification(_a.type, F => {
      if ($ === _e.Off || !f) return;
      let q = $ === _e.Verbose || $ === _e.Compact;
      f.log(F.message, q ? F.verbose : void 0);
    }), wi.onNotification(ss.type, async F => {
      let q = y.get(F.token);
      q ? await q(F.value) : A.fire(F);
    }), wi;
  }
});