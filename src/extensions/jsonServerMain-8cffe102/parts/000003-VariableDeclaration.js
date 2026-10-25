var el = B(Z => {
  "use strict";

  var Fg = Z && Z.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    $g = Z && Z.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    Vg = Z && Z.__importStar || (function () {
      var e = function (t) {
        return e = Object.getOwnPropertyNames || function (n) {
          var r = [];
          for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[r.length] = i);
          return r;
        }, e(t);
      };
      return function (t) {
        if (t && t.__esModule) return t;
        var n = {};
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && Fg(n, t, r[i]);
        return $g(n, t), n;
      };
    })(),
    Wg = Z && Z.__importDefault || function (e) {
      return e && e.__esModule ? e : {
        default: e
      };
    };
  Object.defineProperty(Z, "__esModule", {
    value: !0
  });
  Z.ConnectionOptions = Z.MessageStrategy = Z.CancellationStrategy = Z.CancellationSenderStrategy = Z.CancellationReceiverStrategy = Z.RequestCancellationReceiverStrategy = Z.IdCancellationReceiverStrategy = Z.ConnectionStrategy = Z.ConnectionError = Z.ConnectionErrors = Z.LogTraceNotification = Z.SetTraceNotification = Z.TraceFormat = Z.TraceValues = Z.TraceValue = Z.Trace = Z.NullLogger = Z.ProgressType = Z.ProgressToken = void 0;
  Z.createMessageConnection = Ug;
  var Qu = Wg(Jt()),
    ye = Vg(kn()),
    te = Ds(),
    Yu = Ps(),
    vr = On(),
    Bs = ni(),
    Dr;
  (function (e) {
    e.type = new te.NotificationType("$/cancelRequest");
  })(Dr || (Dr = {}));
  var zs;
  (function (e) {
    function t(n) {
      return typeof n == "string" || typeof n == "number";
    }
    e.is = t;
  })(zs || (Z.ProgressToken = zs = {}));
  var _r;
  (function (e) {
    e.type = new te.NotificationType("$/progress");
  })(_r || (_r = {}));
  var Js = class {
    __;
    _pr;
    constructor() {}
  };
  Z.ProgressType = Js;
  var Gs;
  (function (e) {
    function t(n) {
      return ye.func(n);
    }
    e.is = t;
  })(Gs || (Gs = {}));
  Z.NullLogger = Object.freeze({
    error: () => {},
    warn: () => {},
    info: () => {},
    log: () => {}
  });
  var se;
  (function (e) {
    e[e.Off = 0] = "Off", e[e.Messages = 1] = "Messages", e[e.Compact = 2] = "Compact", e[e.Verbose = 3] = "Verbose";
  })(se || (Z.Trace = se = {}));
  var Xs;
  (function (e) {
    e.Off = "off", e.Messages = "messages", e.Compact = "compact", e.Verbose = "verbose";
  })(Xs || (Z.TraceValue = Xs = {}));
  Z.TraceValues = Xs;
  (function (e) {
    function t(r) {
      if (!ye.string(r)) return e.Off;
      switch (r = r.toLowerCase(), r) {
        case "off":
          return e.Off;
        case "messages":
          return e.Messages;
        case "compact":
          return e.Compact;
        case "verbose":
          return e.Verbose;
        default:
          return e.Off;
      }
    }
    e.fromString = t;
    function n(r) {
      switch (r) {
        case e.Off:
          return "off";
        case e.Messages:
          return "messages";
        case e.Compact:
          return "compact";
        case e.Verbose:
          return "verbose";
        default:
          return "off";
      }
    }
    e.toString = n;
  })(se || (Z.Trace = se = {}));
  var et;
  (function (e) {
    e.Text = "text", e.JSON = "json";
  })(et || (Z.TraceFormat = et = {}));
  (function (e) {
    function t(n) {
      return ye.string(n) ? (n = n.toLowerCase(), n === "json" ? e.JSON : e.Text) : e.Text;
    }
    e.fromString = t;
  })(et || (Z.TraceFormat = et = {}));
  var Zs;
  (function (e) {
    e.type = new te.NotificationType("$/setTrace");
  })(Zs || (Z.SetTraceNotification = Zs = {}));
  var si;
  (function (e) {
    e.type = new te.NotificationType("$/logTrace");
  })(si || (Z.LogTraceNotification = si = {}));
  var wr;
  (function (e) {
    e[e.Closed = 1] = "Closed", e[e.Disposed = 2] = "Disposed", e[e.AlreadyListening = 3] = "AlreadyListening";
  })(wr || (Z.ConnectionErrors = wr = {}));
  var Cn = class e extends Error {
    code;
    constructor(t, n) {
      super(n), this.code = t, Object.setPrototypeOf(this, e.prototype);
    }
  };
  Z.ConnectionError = Cn;
  var Qs;
  (function (e) {
    function t(n) {
      let r = n;
      return r && ye.func(r.cancelUndispatched);
    }
    e.is = t;
  })(Qs || (Z.ConnectionStrategy = Qs = {}));
  var ai;
  (function (e) {
    function t(n) {
      let r = n;
      return r && (r.kind === void 0 || r.kind === "id") && ye.func(r.createCancellationTokenSource) && (r.dispose === void 0 || ye.func(r.dispose));
    }
    e.is = t;
  })(ai || (Z.IdCancellationReceiverStrategy = ai = {}));
  var Ys;
  (function (e) {
    function t(n) {
      let r = n;
      return r && r.kind === "request" && ye.func(r.createCancellationTokenSource) && (r.dispose === void 0 || ye.func(r.dispose));
    }
    e.is = t;
  })(Ys || (Z.RequestCancellationReceiverStrategy = Ys = {}));
  var ci;
  (function (e) {
    e.Message = Object.freeze({
      createCancellationTokenSource(n) {
        return new Bs.CancellationTokenSource();
      }
    });
    function t(n) {
      return ai.is(n) || Ys.is(n);
    }
    e.is = t;
  })(ci || (Z.CancellationReceiverStrategy = ci = {}));
  var ui;
  (function (e) {
    e.Message = Object.freeze({
      sendCancellation(n, r) {
        return n.sendNotification(Dr.type, {
          id: r
        });
      },
      cleanup(n) {}
    });
    function t(n) {
      let r = n;
      return r && ye.func(r.sendCancellation) && ye.func(r.cleanup);
    }
    e.is = t;
  })(ui || (Z.CancellationSenderStrategy = ui = {}));
  var li;
  (function (e) {
    e.Message = Object.freeze({
      receiver: ci.Message,
      sender: ui.Message
    });
    function t(n) {
      let r = n;
      return r && ci.is(r.receiver) && ui.is(r.sender);
    }
    e.is = t;
  })(li || (Z.CancellationStrategy = li = {}));
  var fi;
  (function (e) {
    function t(n) {
      let r = n;
      return r && ye.func(r.handleMessage);
    }
    e.is = t;
  })(fi || (Z.MessageStrategy = fi = {}));
  var Ku;
  (function (e) {
    function t(n) {
      let r = n;
      return r && (li.is(r.cancellationStrategy) || Qs.is(r.connectionStrategy) || fi.is(r.messageStrategy) || ye.number(r.maxParallelism));
    }
    e.is = t;
  })(Ku || (Z.ConnectionOptions = Ku = {}));
  var ht;
  (function (e) {
    e[e.New = 1] = "New", e[e.Listening = 2] = "Listening", e[e.Closed = 3] = "Closed", e[e.Disposed = 4] = "Disposed";
  })(ht || (ht = {}));
  function Ug(e, t, n, r) {
    let i = n !== void 0 ? n : Z.NullLogger,
      o = 0,
      s = 0,
      a = 0,
      p = "2.0",
      c = r?.maxParallelism ?? -1,
      l = 0,
      x,
      f = new Map(),
      _,
      y = new Map(),
      w = new Map(),
      S,
      T = new Yu.LinkedMap(),
      m = new Map(),
      u = new Set(),
      v = new Map(),
      D = se.Off,
      h = et.Text,
      d,
      R = ht.New,
      E = new vr.Emitter(),
      O = new vr.Emitter(),
      P = new vr.Emitter(),
      g = new vr.Emitter(),
      C = new vr.Emitter(),
      j = r && r.cancellationStrategy ? r.cancellationStrategy : li.Message;
    function N(k) {}
    function q() {
      return R === ht.Listening;
    }
    function L() {
      return R === ht.Closed;
    }
    function $() {
      return R === ht.Disposed;
    }
    function W() {
      (R === ht.New || R === ht.Listening) && (R = ht.Closed, O.fire(void 0));
    }
    function V(k) {
      E.fire([k, void 0, void 0]);
    }
    function Q(k) {
      E.fire(k);
    }
    e.onClose(W), e.onError(V), t.onClose(W), t.onError(Q);
    function ne(k) {
      if (k === null) throw new Error("Can't send requests with id null since the response can't be correlated.");
      return "req-" + k.toString();
    }
    function Se(k) {
      return k === null ? "res-unknown-" + (++a).toString() : "res-" + k.toString();
    }
    function ae() {
      return "not-" + (++s).toString();
    }
    function vt(k, F) {
      te.Message.isRequest(F) ? k.set(ne(F.id), F) : te.Message.isResponse(F) ? c === -1 ? k.set(Se(F.id), F) : Pu(F) : k.set(ae(), F);
    }
    function Mt() {
      S || T.size === 0 || c !== -1 && l >= c || (S = (0, Qu.default)().timer.setImmediate(async () => {
        if (S = void 0, T.size === 0 || c !== -1 && l >= c) return;
        let k = T.shift(),
          F;
        try {
          l++;
          let U = r?.messageStrategy;
          fi.is(U) ? F = U.handleMessage(k, Su) : F = Su(k);
        } catch (U) {
          i.error(`Processing message queue failed: ${U.toString()}`);
        } finally {
          F instanceof Promise ? F.then(() => {
            l--, Mt();
          }).catch(U => {
            i.error(`Processing message queue failed: ${U.toString()}`);
          }) : l--, Mt();
        }
      }));
    }
    async function Su(k) {
      return te.Message.isRequest(k) ? xm(k) : te.Message.isNotification(k) ? Tm(k) : te.Message.isResponse(k) ? Pu(k) : km(k);
    }
    let Pm = k => {
      try {
        if (te.Message.isNotification(k) && k.method === Dr.type.method) {
          let F = k.params.id,
            U = ne(F),
            G = T.get(U);
          if (te.Message.isRequest(G)) {
            let me = r?.connectionStrategy,
              ue = me && me.cancelUndispatched ? me.cancelUndispatched(G, N) : void 0;
            if (ue && (ue.error !== void 0 || ue.result !== void 0)) {
              T.delete(U), v.delete(F), ue.id = G.id, Jo(ue, k.method, Date.now()), t.write(ue).catch(() => i.error("Sending response for canceled message failed."));
              return;
            }
          }
          let oe = v.get(F);
          if (oe !== void 0) {
            oe.cancel(), Go(k);
            return;
          } else u.add(F);
        }
        vt(T, k);
      } finally {
        Mt();
      }
    };
    async function xm(k) {
      if ($()) return Promise.resolve();
      function F(Oe, Fe, _e) {
        let we = {
          jsonrpc: p,
          id: k.id
        };
        return Oe instanceof te.ResponseError ? we.error = Oe.toJson() : we.result = Oe === void 0 ? null : Oe, Jo(we, Fe, _e), t.write(we);
      }
      function U(Oe, Fe, _e) {
        let we = {
          jsonrpc: p,
          id: k.id,
          error: Oe.toJson()
        };
        return Jo(we, Fe, _e), t.write(we);
      }
      Mm(k);
      let G = f.get(k.method),
        oe,
        me;
      G && (oe = G.type, me = G.handler);
      let ue = Date.now();
      if (me || x) {
        let Oe = k.id ?? String(Date.now()),
          Fe = ai.is(j.receiver) ? j.receiver.createCancellationTokenSource(Oe) : j.receiver.createCancellationTokenSource(k);
        k.id !== null && u.has(k.id) && Fe.cancel(), k.id !== null && v.set(Oe, Fe);
        try {
          let _e;
          if (me) {
            if (k.params === void 0) {
              if (oe !== void 0 && oe.numberOfParams !== 0) return U(new te.ResponseError(te.ErrorCodes.InvalidParams, `Request ${k.method} defines ${oe.numberOfParams} params but received none.`), k.method, ue);
              _e = me(Fe.token);
            } else if (Array.isArray(k.params)) {
              if (oe !== void 0 && oe.parameterStructures === te.ParameterStructures.byName) return U(new te.ResponseError(te.ErrorCodes.InvalidParams, `Request ${k.method} defines parameters by name but received parameters by position`), k.method, ue);
              _e = me(...k.params, Fe.token);
            } else {
              if (oe !== void 0 && oe.parameterStructures === te.ParameterStructures.byPosition) return U(new te.ResponseError(te.ErrorCodes.InvalidParams, `Request ${k.method} defines parameters by position but received parameters by name`), k.method, ue);
              _e = me(k.params, Fe.token);
            }
          } else x && (_e = x(k.method, k.params, Fe.token));
          let we = await _e;
          await F(we, k.method, ue);
        } catch (_e) {
          _e instanceof te.ResponseError ? await F(_e, k.method, ue) : _e && ye.string(_e.message) ? await U(new te.ResponseError(te.ErrorCodes.InternalError, `Request ${k.method} failed with message: ${_e.message}`), k.method, ue) : await U(new te.ResponseError(te.ErrorCodes.InternalError, `Request ${k.method} failed unexpectedly without providing any details.`), k.method, ue);
        } finally {
          v.delete(Oe);
        }
      } else await U(new te.ResponseError(te.ErrorCodes.MethodNotFound, `Unhandled method ${k.method}`), k.method, ue);
    }
    function Pu(k) {
      if (!$()) if (k.id === null) k.error ? i.error(`Received response message without id: Error is: 
${JSON.stringify(k.error, void 0, 4)}`) : i.error("Received response message without id. No further error information provided.");else {
        let F = k.id,
          U = m.get(F);
        if (Nm(k, U), U !== void 0) {
          m.delete(F);
          try {
            if (k.error) {
              let G = k.error;
              U.reject(new te.ResponseError(G.code, G.message, G.data));
            } else if (k.result !== void 0) U.resolve(k.result);else throw new Error("Should never happen.");
          } catch (G) {
            G.message ? i.error(`Response handler '${U.method}' failed with message: ${G.message}`) : i.error(`Response handler '${U.method}' failed unexpectedly.`);
          }
        }
      }
    }
    async function Tm(k) {
      if ($()) return;
      let F, U;
      if (k.method === Dr.type.method) {
        let G = k.params.id;
        u.delete(G), Go(k);
        return;
      } else {
        let G = y.get(k.method);
        G && (U = G.handler, F = G.type);
      }
      if (U || _) try {
        if (Go(k), U) {
          if (k.params === void 0) F !== void 0 && F.numberOfParams !== 0 && F.parameterStructures !== te.ParameterStructures.byName && i.error(`Notification ${k.method} defines ${F.numberOfParams} params but received none.`), await U();else if (Array.isArray(k.params)) {
            let G = k.params;
            k.method === _r.type.method && G.length === 2 && zs.is(G[0]) ? await U({
              token: G[0],
              value: G[1]
            }) : (F !== void 0 && (F.parameterStructures === te.ParameterStructures.byName && i.error(`Notification ${k.method} defines parameters by name but received parameters by position`), F.numberOfParams !== k.params.length && i.error(`Notification ${k.method} defines ${F.numberOfParams} params but received ${G.length} arguments`)), await U(...G));
          } else F !== void 0 && F.parameterStructures === te.ParameterStructures.byPosition && i.error(`Notification ${k.method} defines parameters by position but received parameters by name`), await U(k.params);
        } else _ && (await _(k.method, k.params));
      } catch (G) {
        G.message ? i.error(`Notification handler '${k.method}' failed with message: ${G.message}`) : i.error(`Notification handler '${k.method}' failed unexpectedly.`);
      } else P.fire(k);
    }
    function km(k) {
      if (!k) {
        i.error("Received empty message.");
        return;
      }
      i.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(k, null, 4)}`);
      let F = k;
      if (ye.string(F.id) || ye.number(F.id)) {
        let U = F.id,
          G = m.get(U);
        G && G.reject(new Error("The received response has neither a result nor an error property."));
      }
    }
    function Ht(k) {
      if (k != null) switch (D) {
        case se.Verbose:
          return JSON.stringify(k, null, 4);
        case se.Compact:
          return JSON.stringify(k);
        default:
          return;
      }
    }
    function Om(k) {
      if (!(D === se.Off || !d)) if (h === et.Text) {
        let F;
        (D === se.Verbose || D === se.Compact) && k.params && (F = `Params: ${Ht(k.params)}`), d.log(`Sending request '${k.method} - (${k.id})'.`, F);
      } else Tn("send-request", k);
    }
    function Rm(k) {
      if (!(D === se.Off || !d)) if (h === et.Text) {
        let F;
        (D === se.Verbose || D === se.Compact) && (k.params ? F = `Params: ${Ht(k.params)}` : F = "No parameters provided."), d.log(`Sending notification '${k.method}'.`, F);
      } else Tn("send-notification", k);
    }
    function Jo(k, F, U) {
      if (!(D === se.Off || !d)) if (h === et.Text) {
        let G;
        (D === se.Verbose || D === se.Compact) && (k.error && k.error.data ? G = `Error data: ${Ht(k.error.data)}` : k.result ? G = `Result: ${Ht(k.result)}` : k.error === void 0 && (G = "No result returned.")), d.log(`Sending response '${F} - (${k.id})'. Processing request took ${Date.now() - U}ms`, G);
      } else Tn("send-response", k);
    }
    function Mm(k) {
      if (!(D === se.Off || !d)) if (h === et.Text) {
        let F;
        (D === se.Verbose || D === se.Compact) && k.params && (F = `Params: ${Ht(k.params)}`), d.log(`Received request '${k.method} - (${k.id})'.`, F);
      } else Tn("receive-request", k);
    }
    function Go(k) {
      if (!(D === se.Off || !d || k.method === si.type.method)) if (h === et.Text) {
        let F;
        (D === se.Verbose || D === se.Compact) && (k.params ? F = `Params: ${Ht(k.params)}` : F = "No parameters provided."), d.log(`Received notification '${k.method}'.`, F);
      } else Tn("receive-notification", k);
    }
    function Nm(k, F) {
      if (!(D === se.Off || !d)) if (h === et.Text) {
        let U;
        if ((D === se.Verbose || D === se.Compact) && (k.error && k.error.data ? U = `Error data: ${Ht(k.error.data)}` : k.result ? U = `Result: ${Ht(k.result)}` : k.error === void 0 && (U = "No result returned.")), F) {
          let G = k.error ? ` Request failed: ${k.error.message} (${k.error.code}).` : "";
          d.log(`Received response '${F.method} - (${k.id})' in ${Date.now() - F.timerStart}ms.${G}`, U);
        } else d.log(`Received response ${k.id} without active response promise.`, U);
      } else Tn("receive-response", k);
    }
    function Tn(k, F) {
      if (!d || D === se.Off) return;
      let U = {
        isLSPMessage: !0,
        type: k,
        message: F,
        timestamp: Date.now()
      };
      d.log(U);
    }
    function pr() {
      if (L()) throw new Cn(wr.Closed, "Connection is closed.");
      if ($()) throw new Cn(wr.Disposed, "Connection is disposed.");
    }
    function Cm() {
      if (q()) throw new Cn(wr.AlreadyListening, "Connection is already listening");
    }
    function jm() {
      if (!q()) throw new Error("Call listen() first.");
    }
    function hr(k) {
      return k === void 0 ? null : k;
    }
    function xu(k) {
      if (k !== null) return k;
    }
    function Tu(k) {
      return k != null && !Array.isArray(k) && typeof k == "object";
    }
    function Xo(k, F) {
      switch (k) {
        case te.ParameterStructures.auto:
          return Tu(F) ? xu(F) : [hr(F)];
        case te.ParameterStructures.byName:
          if (!Tu(F)) throw new Error("Received parameters by name but param is not an object literal.");
          return xu(F);
        case te.ParameterStructures.byPosition:
          return [hr(F)];
        default:
          throw new Error(`Unknown parameter structure ${k.toString()}`);
      }
    }
    function ku(k, F) {
      let U,
        G = k.numberOfParams;
      switch (G) {
        case 0:
          U = void 0;
          break;
        case 1:
          U = Xo(k.parameterStructures, F[0]);
          break;
        default:
          U = [];
          for (let oe = 0; oe < F.length && oe < G; oe++) U.push(hr(F[oe]));
          if (F.length < G) for (let oe = F.length; oe < G; oe++) U.push(null);
          break;
      }
      return U;
    }
    let fn = {
      sendNotification: (k, ...F) => {
        pr();
        let U, G;
        if (ye.string(k)) {
          U = k;
          let me = F[0],
            ue = 0,
            Oe = te.ParameterStructures.auto;
          te.ParameterStructures.is(me) && (ue = 1, Oe = me);
          let Fe = F.length,
            _e = Fe - ue;
          switch (_e) {
            case 0:
              G = void 0;
              break;
            case 1:
              G = Xo(Oe, F[ue]);
              break;
            default:
              if (Oe === te.ParameterStructures.byName) throw new Error(`Received ${_e} parameters for 'by Name' notification parameter structure.`);
              G = F.slice(ue, Fe).map(we => hr(we));
              break;
          }
        } else {
          let me = F;
          U = k.method, G = ku(k, me);
        }
        let oe = {
          jsonrpc: p,
          method: U,
          params: G
        };
        return Rm(oe), t.write(oe).catch(me => {
          throw i.error("Sending notification failed."), me;
        });
      },
      onNotification: (k, F) => {
        pr();
        let U;
        return ye.func(k) ? _ = k : F && (ye.string(k) ? (U = k, y.set(k, {
          type: void 0,
          handler: F
        })) : (U = k.method, y.set(k.method, {
          type: k,
          handler: F
        }))), {
          dispose: () => {
            U !== void 0 ? y.get(U)?.handler === F && y.delete(U) : _ === k && (_ = void 0);
          }
        };
      },
      onProgress: (k, F, U) => {
        if (w.has(F)) throw new Error(`Progress handler for token ${F} already registered`);
        return w.set(F, U), {
          dispose: () => {
            w.get(F) === U && w.delete(F);
          }
        };
      },
      sendProgress: (k, F, U) => fn.sendNotification(_r.type, {
        token: F,
        value: U
      }),
      onUnhandledProgress: g.event,
      sendRequest: (k, ...F) => {
        pr(), jm();
        function U(we, dt) {
          let Nt = j.sender.sendCancellation(we, dt);
          Nt === void 0 ? i.log(`Received no promise from cancellation strategy when cancelling id ${dt}`) : Nt.catch(() => {
            i.log(`Sending cancellation messages for id ${dt} failed.`);
          });
        }
        let G, oe, me;
        if (ye.string(k)) {
          G = k;
          let we = F[0],
            dt = F[F.length - 1],
            Nt = 0,
            mr = te.ParameterStructures.auto;
          te.ParameterStructures.is(we) && (Nt = 1, mr = we);
          let dn = F.length;
          Bs.CancellationToken.is(dt) && (dn = dn - 1, me = dt);
          let _t = dn - Nt;
          switch (_t) {
            case 0:
              oe = void 0;
              break;
            case 1:
              oe = Xo(mr, F[Nt]);
              break;
            default:
              if (mr === te.ParameterStructures.byName) throw new Error(`Received ${_t} parameters for 'by Name' request parameter structure.`);
              oe = F.slice(Nt, dn).map(Em => hr(Em));
              break;
          }
        } else {
          let we = F;
          G = k.method, oe = ku(k, we);
          let dt = k.numberOfParams;
          me = Bs.CancellationToken.is(we[dt]) ? we[dt] : void 0;
        }
        let ue = o++,
          Oe,
          Fe = !1;
        me !== void 0 && (me.isCancellationRequested ? Fe = !0 : Oe = me.onCancellationRequested(() => {
          U(fn, ue);
        }));
        let _e = {
          jsonrpc: p,
          id: ue,
          method: G,
          params: oe
        };
        return Om(_e), typeof j.sender.enableCancellation == "function" && j.sender.enableCancellation(_e), new Promise(async (we, dt) => {
          let Nt = _t => {
              we(_t), j.sender.cleanup(ue), Oe?.dispose();
            },
            mr = _t => {
              dt(_t), j.sender.cleanup(ue), Oe?.dispose();
            },
            dn = {
              method: G,
              timerStart: Date.now(),
              resolve: Nt,
              reject: mr
            };
          try {
            m.set(ue, dn), await t.write(_e), Fe && U(fn, ue);
          } catch (_t) {
            throw m.delete(ue), dn.reject(new te.ResponseError(te.ErrorCodes.MessageWriteError, _t.message ? _t.message : "Unknown reason")), i.error("Sending request failed."), _t;
          }
        });
      },
      onRequest: (k, F) => {
        pr();
        let U = null;
        return Gs.is(k) ? (U = void 0, x = k) : ye.string(k) ? (U = null, F !== void 0 && (U = k, f.set(k, {
          handler: F,
          type: void 0
        }))) : F !== void 0 && (U = k.method, f.set(k.method, {
          type: k,
          handler: F
        })), {
          dispose: () => {
            U !== null && (U !== void 0 ? f.get(U)?.handler === F && f.delete(U) : x === k && (x = void 0));
          }
        };
      },
      hasPendingResponse: () => m.size > 0,
      trace: async (k, F, U) => {
        let G = !1,
          oe = et.Text;
        U !== void 0 && (ye.boolean(U) ? G = U : (G = U.sendNotification || !1, oe = U.traceFormat || et.Text)), D = k, h = oe, D === se.Off ? d = void 0 : d = F, G && !L() && !$() && (await fn.sendNotification(Zs.type, {
          value: se.toString(k)
        }));
      },
      onError: E.event,
      onClose: O.event,
      onUnhandledNotification: P.event,
      onDispose: C.event,
      end: () => {
        t.end();
      },
      dispose: () => {
        if ($()) return;
        R = ht.Disposed, C.fire(void 0);
        let k = new te.ResponseError(te.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
        for (let F of m.values()) F.reject(k);
        m = new Map(), v = new Map(), u = new Set(), T = new Yu.LinkedMap(), ye.func(t.dispose) && t.dispose(), ye.func(e.dispose) && e.dispose();
      },
      listen: () => {
        pr(), Cm(), R = ht.Listening, e.listen(Pm);
      },
      inspect: () => {
        (0, Qu.default)().console.log("inspect");
      }
    };
    return fn.onNotification(si.type, k => {
      if (D === se.Off || !d) return;
      let F = D === se.Verbose || D === se.Compact;
      d.log(k.message, F ? k.verbose : void 0);
    }), fn.onNotification(_r.type, async k => {
      let F = w.get(k.token);
      F ? await F(k.value) : g.fire(k);
    }), fn;
  }
});