var bp = T(Ct => {
  "use strict";

  var RC = Ct && Ct.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    TC = Ct && Ct.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    OC = Ct && Ct.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && RC(t, e, r[i]);
        return TC(t, e), t;
      };
    })(),
    EC = Ct && Ct.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(Ct, "__esModule", {
    value: !0
  });
  Ct.WriteableStreamMessageWriter = Ct.AbstractMessageWriter = Ct.MessageWriter = void 0;
  var mp = EC(Pr()),
    es = OC(hi()),
    qC = Ic(),
    _p = pi(),
    xC = "Content-Length: ",
    yp = `\r
`,
    vp;
  (function (n) {
    function e(t) {
      let r = t;
      return r && es.func(r.dispose) && es.func(r.onClose) && es.func(r.onError) && es.func(r.write);
    }
    n.is = e;
  })(vp || (Ct.MessageWriter = vp = {}));
  var so = class {
    errorEmitter;
    closeEmitter;
    constructor() {
      this.errorEmitter = new _p.Emitter(), this.closeEmitter = new _p.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose(), this.closeEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(e, t, r) {
      this.errorEmitter.fire([this.asError(e), t, r]);
    }
    get onClose() {
      return this.closeEmitter.event;
    }
    fireClose() {
      this.closeEmitter.fire(void 0);
    }
    asError(e) {
      return e instanceof Error ? e : new Error(`Writer received error. Reason: ${es.string(e.message) ? e.message : "unknown"}`);
    }
  };
  Ct.AbstractMessageWriter = so;
  var Ac;
  (function (n) {
    function e(t) {
      return t === void 0 || typeof t == "string" ? {
        charset: t ?? "utf-8",
        contentTypeEncoder: (0, mp.default)().applicationJson.encoder
      } : {
        charset: t.charset ?? "utf-8",
        contentEncoder: t.contentEncoder,
        contentTypeEncoder: t.contentTypeEncoder ?? (0, mp.default)().applicationJson.encoder
      };
    }
    n.fromOptions = e;
  })(Ac || (Ac = {}));
  var kc = class extends so {
    writable;
    options;
    errorCount;
    writeSemaphore;
    constructor(e, t) {
      super(), this.writable = e, this.options = Ac.fromOptions(t), this.errorCount = 0, this.writeSemaphore = new qC.Semaphore(1), this.writable.onError(r => this.fireError(r)), this.writable.onClose(() => this.fireClose());
    }
    async write(e) {
      return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(e, this.options).then(r => this.options.contentEncoder !== void 0 ? this.options.contentEncoder.encode(r) : r).then(r => {
        let i = [];
        return i.push(xC, r.byteLength.toString(), yp), i.push(yp), this.doWrite(e, i, r);
      }, r => {
        throw this.fireError(r), r;
      }));
    }
    async doWrite(e, t, r) {
      try {
        return await this.writable.write(t.join(""), "ascii"), this.writable.write(r);
      } catch (i) {
        return this.handleError(i, e), Promise.reject(i);
      }
    }
    handleError(e, t) {
      this.errorCount++, this.fireError(e, t, this.errorCount);
    }
    end() {
      this.writable.end();
    }
  };
  Ct.WriteableStreamMessageWriter = kc;
});
var Cp = T(oo => {
  "use strict";

  Object.defineProperty(oo, "__esModule", {
    value: !0
  });
  oo.AbstractMessageBuffer = void 0;
  var MC = 13,
    IC = 10,
    NC = `\r
`,
    $c = class {
      _encoding;
      _chunks;
      _totalLength;
      constructor(e = "utf-8") {
        this._encoding = e, this._chunks = [], this._totalLength = 0;
      }
      get encoding() {
        return this._encoding;
      }
      append(e) {
        let t = typeof e == "string" ? this.fromString(e, this._encoding) : e;
        this._chunks.push(t), this._totalLength += t.byteLength;
      }
      tryReadHeaders(e = !1) {
        if (this._chunks.length === 0) return;
        let t = 0,
          r = 0,
          i = 0,
          s = 0;
        e: for (; r < this._chunks.length;) {
          let l = this._chunks[r];
          for (i = 0; i < l.length;) {
            switch (l[i]) {
              case MC:
                switch (t) {
                  case 0:
                    t = 1;
                    break;
                  case 2:
                    t = 3;
                    break;
                  default:
                    t = 0;
                }
                break;
              case IC:
                switch (t) {
                  case 1:
                    t = 2;
                    break;
                  case 3:
                    t = 4, i++;
                    break e;
                  default:
                    t = 0;
                }
                break;
              default:
                t = 0;
            }
            i++;
          }
          s += l.byteLength, r++;
        }
        if (t !== 4) return;
        let o = this._read(s + i),
          a = new Map(),
          u = this.toString(o, "ascii").split(NC);
        if (u.length < 2) return a;
        for (let l = 0; l < u.length - 2; l++) {
          let f = u[l],
            h = f.indexOf(":");
          if (h === -1) throw new Error(`Message header must separate key and value using ':'
${f}`);
          let p = f.substr(0, h),
            g = f.substr(h + 1).trim();
          a.set(e ? p.toLowerCase() : p, g);
        }
        return a;
      }
      tryReadBody(e) {
        if (!(this._totalLength < e)) return this._read(e);
      }
      get numberOfBytes() {
        return this._totalLength;
      }
      _read(e) {
        if (e === 0) return this.emptyBuffer();
        if (e > this._totalLength) throw new Error("Cannot read so many bytes!");
        if (this._chunks[0].byteLength === e) {
          let s = this._chunks[0];
          return this._chunks.shift(), this._totalLength -= e, this.asNative(s);
        }
        if (this._chunks[0].byteLength > e) {
          let s = this._chunks[0],
            o = this.asNative(s, e);
          return this._chunks[0] = s.slice(e), this._totalLength -= e, o;
        }
        let t = this.allocNative(e),
          r = 0,
          i = 0;
        for (; e > 0;) {
          let s = this._chunks[i];
          if (s.byteLength > e) {
            let o = s.slice(0, e);
            t.set(o, r), r += e, this._chunks[i] = s.slice(e), this._totalLength -= e, e -= e;
          } else t.set(s, r), r += s.byteLength, this._chunks.shift(), this._totalLength -= s.byteLength, e -= s.byteLength;
        }
        return t;
      }
    };
  oo.AbstractMessageBuffer = $c;
});
var Pp = T(te => {
  "use strict";

  var jC = te && te.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    FC = te && te.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    LC = te && te.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && jC(t, e, r[i]);
        return FC(t, e), t;
      };
    })(),
    AC = te && te.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(te, "__esModule", {
    value: !0
  });
  te.ConnectionOptions = te.MessageStrategy = te.CancellationStrategy = te.CancellationSenderStrategy = te.CancellationReceiverStrategy = te.RequestCancellationReceiverStrategy = te.IdCancellationReceiverStrategy = te.ConnectionStrategy = te.ConnectionError = te.ConnectionErrors = te.LogTraceNotification = te.SetTraceNotification = te.TraceFormat = te.TraceValues = te.TraceValue = te.Trace = te.NullLogger = te.ProgressType = te.ProgressToken = void 0;
  te.createMessageConnection = kC;
  var wp = AC(Pr()),
    Ke = LC(hi()),
    ce = yc(),
    Dp = bc(),
    ts = pi(),
    Hc = ro(),
    is;
  (function (n) {
    n.type = new ce.NotificationType("$/cancelRequest");
  })(is || (is = {}));
  var Uc;
  (function (n) {
    function e(t) {
      return typeof t == "string" || typeof t == "number";
    }
    n.is = e;
  })(Uc || (te.ProgressToken = Uc = {}));
  var ns;
  (function (n) {
    n.type = new ce.NotificationType("$/progress");
  })(ns || (ns = {}));
  var Wc = class {
    __;
    _pr;
    constructor() {}
  };
  te.ProgressType = Wc;
  var zc;
  (function (n) {
    function e(t) {
      return Ke.func(t);
    }
    n.is = e;
  })(zc || (zc = {}));
  te.NullLogger = Object.freeze({
    error: () => {},
    warn: () => {},
    info: () => {},
    log: () => {}
  });
  var Se;
  (function (n) {
    n[n.Off = 0] = "Off", n[n.Messages = 1] = "Messages", n[n.Compact = 2] = "Compact", n[n.Verbose = 3] = "Verbose";
  })(Se || (te.Trace = Se = {}));
  var Kc;
  (function (n) {
    n.Off = "off", n.Messages = "messages", n.Compact = "compact", n.Verbose = "verbose";
  })(Kc || (te.TraceValue = Kc = {}));
  te.TraceValues = Kc;
  (function (n) {
    function e(r) {
      if (!Ke.string(r)) return n.Off;
      switch (r = r.toLowerCase(), r) {
        case "off":
          return n.Off;
        case "messages":
          return n.Messages;
        case "compact":
          return n.Compact;
        case "verbose":
          return n.Verbose;
        default:
          return n.Off;
      }
    }
    n.fromString = e;
    function t(r) {
      switch (r) {
        case n.Off:
          return "off";
        case n.Messages:
          return "messages";
        case n.Compact:
          return "compact";
        case n.Verbose:
          return "verbose";
        default:
          return "off";
      }
    }
    n.toString = t;
  })(Se || (te.Trace = Se = {}));
  var Wt;
  (function (n) {
    n.Text = "text", n.JSON = "json";
  })(Wt || (te.TraceFormat = Wt = {}));
  (function (n) {
    function e(t) {
      return Ke.string(t) ? (t = t.toLowerCase(), t === "json" ? n.JSON : n.Text) : n.Text;
    }
    n.fromString = e;
  })(Wt || (te.TraceFormat = Wt = {}));
  var Bc;
  (function (n) {
    n.type = new ce.NotificationType("$/setTrace");
  })(Bc || (te.SetTraceNotification = Bc = {}));
  var ao;
  (function (n) {
    n.type = new ce.NotificationType("$/logTrace");
  })(ao || (te.LogTraceNotification = ao = {}));
  var rs;
  (function (n) {
    n[n.Closed = 1] = "Closed", n[n.Disposed = 2] = "Disposed", n[n.AlreadyListening = 3] = "AlreadyListening";
  })(rs || (te.ConnectionErrors = rs = {}));
  var yi = class n extends Error {
    code;
    constructor(e, t) {
      super(t), this.code = e, Object.setPrototypeOf(this, n.prototype);
    }
  };
  te.ConnectionError = yi;
  var Vc;
  (function (n) {
    function e(t) {
      let r = t;
      return r && Ke.func(r.cancelUndispatched);
    }
    n.is = e;
  })(Vc || (te.ConnectionStrategy = Vc = {}));
  var co;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (r.kind === void 0 || r.kind === "id") && Ke.func(r.createCancellationTokenSource) && (r.dispose === void 0 || Ke.func(r.dispose));
    }
    n.is = e;
  })(co || (te.IdCancellationReceiverStrategy = co = {}));
  var Gc;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.kind === "request" && Ke.func(r.createCancellationTokenSource) && (r.dispose === void 0 || Ke.func(r.dispose));
    }
    n.is = e;
  })(Gc || (te.RequestCancellationReceiverStrategy = Gc = {}));
  var uo;
  (function (n) {
    n.Message = Object.freeze({
      createCancellationTokenSource(t) {
        return new Hc.CancellationTokenSource();
      }
    });
    function e(t) {
      return co.is(t) || Gc.is(t);
    }
    n.is = e;
  })(uo || (te.CancellationReceiverStrategy = uo = {}));
  var lo;
  (function (n) {
    n.Message = Object.freeze({
      sendCancellation(t, r) {
        return t.sendNotification(is.type, {
          id: r
        });
      },
      cleanup(t) {}
    });
    function e(t) {
      let r = t;
      return r && Ke.func(r.sendCancellation) && Ke.func(r.cleanup);
    }
    n.is = e;
  })(lo || (te.CancellationSenderStrategy = lo = {}));
  var fo;
  (function (n) {
    n.Message = Object.freeze({
      receiver: uo.Message,
      sender: lo.Message
    });
    function e(t) {
      let r = t;
      return r && uo.is(r.receiver) && lo.is(r.sender);
    }
    n.is = e;
  })(fo || (te.CancellationStrategy = fo = {}));
  var ho;
  (function (n) {
    function e(t) {
      let r = t;
      return r && Ke.func(r.handleMessage);
    }
    n.is = e;
  })(ho || (te.MessageStrategy = ho = {}));
  var Sp;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (fo.is(r.cancellationStrategy) || Vc.is(r.connectionStrategy) || ho.is(r.messageStrategy) || Ke.number(r.maxParallelism));
    }
    n.is = e;
  })(Sp || (te.ConnectionOptions = Sp = {}));
  var on;
  (function (n) {
    n[n.New = 1] = "New", n[n.Listening = 2] = "Listening", n[n.Closed = 3] = "Closed", n[n.Disposed = 4] = "Disposed";
  })(on || (on = {}));
  function kC(n, e, t, r) {
    let i = t !== void 0 ? t : te.NullLogger,
      s = 0,
      o = 0,
      a = 0,
      u = "2.0",
      l = r?.maxParallelism ?? -1,
      f = 0,
      h,
      p = new Map(),
      g,
      _ = new Map(),
      y = new Map(),
      D,
      E = new Dp.LinkedMap(),
      C = new Map(),
      I = new Set(),
      k = new Map(),
      j = Se.Off,
      ne = Wt.Text,
      de,
      ye = on.New,
      qt = new ts.Emitter(),
      _n = new ts.Emitter(),
      $ = new ts.Emitter(),
      O = new ts.Emitter(),
      V = new ts.Emitter(),
      z = r && r.cancellationStrategy ? r.cancellationStrategy : fo.Message;
    function R(v) {}
    function N() {
      return ye === on.Listening;
    }
    function F() {
      return ye === on.Closed;
    }
    function W() {
      return ye === on.Disposed;
    }
    function H() {
      (ye === on.New || ye === on.Listening) && (ye = on.Closed, _n.fire(void 0));
    }
    function B(v) {
      qt.fire([v, void 0, void 0]);
    }
    function re(v) {
      qt.fire(v);
    }
    n.onClose(H), n.onError(B), e.onClose(H), e.onError(re);
    function ae(v) {
      if (v === null) throw new Error("Can't send requests with id null since the response can't be correlated.");
      return "req-" + v.toString();
    }
    function Ue(v) {
      return v === null ? "res-unknown-" + (++a).toString() : "res-" + v.toString();
    }
    function ve() {
      return "not-" + (++o).toString();
    }
    function st(v, M) {
      ce.Message.isRequest(M) ? v.set(ae(M.id), M) : ce.Message.isResponse(M) ? l === -1 ? v.set(Ue(M.id), M) : _r(M) : v.set(ve(), M);
    }
    function $t() {
      D || E.size === 0 || l !== -1 && f >= l || (D = (0, wp.default)().timer.setImmediate(async () => {
        if (D = void 0, E.size === 0 || l !== -1 && f >= l) return;
        let v = E.shift(),
          M;
        try {
          f++;
          let A = r?.messageStrategy;
          ho.is(A) ? M = A.handleMessage(v, ci) : M = ci(v);
        } catch (A) {
          i.error(`Processing message queue failed: ${A.toString()}`);
        } finally {
          M instanceof Promise ? M.then(() => {
            f--, $t();
          }).catch(A => {
            i.error(`Processing message queue failed: ${A.toString()}`);
          }) : f--, $t();
        }
      }));
    }
    async function ci(v) {
      return ce.Message.isRequest(v) ? mr(v) : ce.Message.isNotification(v) ? Xi(v) : ce.Message.isResponse(v) ? _r(v) : ui(v);
    }
    let gr = v => {
      try {
        if (ce.Message.isNotification(v) && v.method === is.type.method) {
          let M = v.params.id,
            A = ae(M),
            Q = E.get(A);
          if (ce.Message.isRequest(Q)) {
            let we = r?.connectionStrategy,
              be = we && we.cancelUndispatched ? we.cancelUndispatched(Q, R) : void 0;
            if (be && (be.error !== void 0 || be.result !== void 0)) {
              E.delete(A), k.delete(M), be.id = Q.id, yr(be, v.method, Date.now()), e.write(be).catch(() => i.error("Sending response for canceled message failed."));
              return;
            }
          }
          let pe = k.get(M);
          if (pe !== void 0) {
            pe.cancel(), Un(v);
            return;
          } else I.add(M);
        }
        st(E, v);
      } finally {
        $t();
      }
    };
    async function mr(v) {
      if (W()) return Promise.resolve();
      function M(We, Ze, Ee) {
        let Ie = {
          jsonrpc: u,
          id: v.id
        };
        return We instanceof ce.ResponseError ? Ie.error = We.toJson() : Ie.result = We === void 0 ? null : We, yr(Ie, Ze, Ee), e.write(Ie);
      }
      function A(We, Ze, Ee) {
        let Ie = {
          jsonrpc: u,
          id: v.id,
          error: We.toJson()
        };
        return yr(Ie, Ze, Ee), e.write(Ie);
      }
      vr(v);
      let Q = p.get(v.method),
        pe,
        we;
      Q && (pe = Q.type, we = Q.handler);
      let be = Date.now();
      if (we || h) {
        let We = v.id ?? String(Date.now()),
          Ze = co.is(z.receiver) ? z.receiver.createCancellationTokenSource(We) : z.receiver.createCancellationTokenSource(v);
        v.id !== null && I.has(v.id) && Ze.cancel(), v.id !== null && k.set(We, Ze);
        try {
          let Ee;
          if (we) {
            if (v.params === void 0) {
              if (pe !== void 0 && pe.numberOfParams !== 0) return A(new ce.ResponseError(ce.ErrorCodes.InvalidParams, `Request ${v.method} defines ${pe.numberOfParams} params but received none.`), v.method, be);
              Ee = we(Ze.token);
            } else if (Array.isArray(v.params)) {
              if (pe !== void 0 && pe.parameterStructures === ce.ParameterStructures.byName) return A(new ce.ResponseError(ce.ErrorCodes.InvalidParams, `Request ${v.method} defines parameters by name but received parameters by position`), v.method, be);
              Ee = we(...v.params, Ze.token);
            } else {
              if (pe !== void 0 && pe.parameterStructures === ce.ParameterStructures.byPosition) return A(new ce.ResponseError(ce.ErrorCodes.InvalidParams, `Request ${v.method} defines parameters by position but received parameters by name`), v.method, be);
              Ee = we(v.params, Ze.token);
            }
          } else h && (Ee = h(v.method, v.params, Ze.token));
          let Ie = await Ee;
          await M(Ie, v.method, be);
        } catch (Ee) {
          Ee instanceof ce.ResponseError ? await M(Ee, v.method, be) : Ee && Ke.string(Ee.message) ? await A(new ce.ResponseError(ce.ErrorCodes.InternalError, `Request ${v.method} failed with message: ${Ee.message}`), v.method, be) : await A(new ce.ResponseError(ce.ErrorCodes.InternalError, `Request ${v.method} failed unexpectedly without providing any details.`), v.method, be);
        } finally {
          k.delete(We);
        }
      } else await A(new ce.ResponseError(ce.ErrorCodes.MethodNotFound, `Unhandled method ${v.method}`), v.method, be);
    }
    function _r(v) {
      if (!W()) if (v.id === null) v.error ? i.error(`Received response message without id: Error is: 
${JSON.stringify(v.error, void 0, 4)}`) : i.error("Received response message without id. No further error information provided.");else {
        let M = v.id,
          A = C.get(M);
        if (li(v, A), A !== void 0) {
          C.delete(M);
          try {
            if (v.error) {
              let Q = v.error;
              A.reject(new ce.ResponseError(Q.code, Q.message, Q.data));
            } else if (v.result !== void 0) A.resolve(v.result);else throw new Error("Should never happen.");
          } catch (Q) {
            Q.message ? i.error(`Response handler '${A.method}' failed with message: ${Q.message}`) : i.error(`Response handler '${A.method}' failed unexpectedly.`);
          }
        }
      }
    }
    async function Xi(v) {
      if (W()) return;
      let M, A;
      if (v.method === is.type.method) {
        let Q = v.params.id;
        I.delete(Q), Un(v);
        return;
      } else {
        let Q = _.get(v.method);
        Q && (A = Q.handler, M = Q.type);
      }
      if (A || g) try {
        if (Un(v), A) {
          if (v.params === void 0) M !== void 0 && M.numberOfParams !== 0 && M.parameterStructures !== ce.ParameterStructures.byName && i.error(`Notification ${v.method} defines ${M.numberOfParams} params but received none.`), await A();else if (Array.isArray(v.params)) {
            let Q = v.params;
            v.method === ns.type.method && Q.length === 2 && Uc.is(Q[0]) ? await A({
              token: Q[0],
              value: Q[1]
            }) : (M !== void 0 && (M.parameterStructures === ce.ParameterStructures.byName && i.error(`Notification ${v.method} defines parameters by name but received parameters by position`), M.numberOfParams !== v.params.length && i.error(`Notification ${v.method} defines ${M.numberOfParams} params but received ${Q.length} arguments`)), await A(...Q));
          } else M !== void 0 && M.parameterStructures === ce.ParameterStructures.byPosition && i.error(`Notification ${v.method} defines parameters by position but received parameters by name`), await A(v.params);
        } else g && (await g(v.method, v.params));
      } catch (Q) {
        Q.message ? i.error(`Notification handler '${v.method}' failed with message: ${Q.message}`) : i.error(`Notification handler '${v.method}' failed unexpectedly.`);
      } else $.fire(v);
    }
    function ui(v) {
      if (!v) {
        i.error("Received empty message.");
        return;
      }
      i.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(v, null, 4)}`);
      let M = v;
      if (Ke.string(M.id) || Ke.number(M.id)) {
        let A = M.id,
          Q = C.get(A);
        Q && Q.reject(new Error("The received response has neither a result nor an error property."));
      }
    }
    function Ht(v) {
      if (v != null) switch (j) {
        case Se.Verbose:
          return JSON.stringify(v, null, 4);
        case Se.Compact:
          return JSON.stringify(v);
        default:
          return;
      }
    }
    function Ji(v) {
      if (!(j === Se.Off || !de)) if (ne === Wt.Text) {
        let M;
        (j === Se.Verbose || j === Se.Compact) && v.params && (M = `Params: ${Ht(v.params)}`), de.log(`Sending request '${v.method} - (${v.id})'.`, M);
      } else mt("send-request", v);
    }
    function yn(v) {
      if (!(j === Se.Off || !de)) if (ne === Wt.Text) {
        let M;
        (j === Se.Verbose || j === Se.Compact) && (v.params ? M = `Params: ${Ht(v.params)}` : M = "No parameters provided."), de.log(`Sending notification '${v.method}'.`, M);
      } else mt("send-notification", v);
    }
    function yr(v, M, A) {
      if (!(j === Se.Off || !de)) if (ne === Wt.Text) {
        let Q;
        (j === Se.Verbose || j === Se.Compact) && (v.error && v.error.data ? Q = `Error data: ${Ht(v.error.data)}` : v.result ? Q = `Result: ${Ht(v.result)}` : v.error === void 0 && (Q = "No result returned.")), de.log(`Sending response '${M} - (${v.id})'. Processing request took ${Date.now() - A}ms`, Q);
      } else mt("send-response", v);
    }
    function vr(v) {
      if (!(j === Se.Off || !de)) if (ne === Wt.Text) {
        let M;
        (j === Se.Verbose || j === Se.Compact) && v.params && (M = `Params: ${Ht(v.params)}`), de.log(`Received request '${v.method} - (${v.id})'.`, M);
      } else mt("receive-request", v);
    }
    function Un(v) {
      if (!(j === Se.Off || !de || v.method === ao.type.method)) if (ne === Wt.Text) {
        let M;
        (j === Se.Verbose || j === Se.Compact) && (v.params ? M = `Params: ${Ht(v.params)}` : M = "No parameters provided."), de.log(`Received notification '${v.method}'.`, M);
      } else mt("receive-notification", v);
    }
    function li(v, M) {
      if (!(j === Se.Off || !de)) if (ne === Wt.Text) {
        let A;
        if ((j === Se.Verbose || j === Se.Compact) && (v.error && v.error.data ? A = `Error data: ${Ht(v.error.data)}` : v.result ? A = `Result: ${Ht(v.result)}` : v.error === void 0 && (A = "No result returned.")), M) {
          let Q = v.error ? ` Request failed: ${v.error.message} (${v.error.code}).` : "";
          de.log(`Received response '${M.method} - (${v.id})' in ${Date.now() - M.timerStart}ms.${Q}`, A);
        } else de.log(`Received response ${v.id} without active response promise.`, A);
      } else mt("receive-response", v);
    }
    function mt(v, M) {
      if (!de || j === Se.Off) return;
      let A = {
        isLSPMessage: !0,
        type: v,
        message: M,
        timestamp: Date.now()
      };
      de.log(A);
    }
    function sn() {
      if (F()) throw new yi(rs.Closed, "Connection is closed.");
      if (W()) throw new yi(rs.Disposed, "Connection is disposed.");
    }
    function _t() {
      if (N()) throw new yi(rs.AlreadyListening, "Connection is already listening");
    }
    function Qi() {
      if (!N()) throw new Error("Call listen() first.");
    }
    function ht(v) {
      return v === void 0 ? null : v;
    }
    function Wn(v) {
      if (v !== null) return v;
    }
    function di(v) {
      return v != null && !Array.isArray(v) && typeof v == "object";
    }
    function zr(v, M) {
      switch (v) {
        case ce.ParameterStructures.auto:
          return di(M) ? Wn(M) : [ht(M)];
        case ce.ParameterStructures.byName:
          if (!di(M)) throw new Error("Received parameters by name but param is not an object literal.");
          return Wn(M);
        case ce.ParameterStructures.byPosition:
          return [ht(M)];
        default:
          throw new Error(`Unknown parameter structure ${v.toString()}`);
      }
    }
    function br(v, M) {
      let A,
        Q = v.numberOfParams;
      switch (Q) {
        case 0:
          A = void 0;
          break;
        case 1:
          A = zr(v.parameterStructures, M[0]);
          break;
        default:
          A = [];
          for (let pe = 0; pe < M.length && pe < Q; pe++) A.push(ht(M[pe]));
          if (M.length < Q) for (let pe = M.length; pe < Q; pe++) A.push(null);
          break;
      }
      return A;
    }
    let Jt = {
      sendNotification: (v, ...M) => {
        sn();
        let A, Q;
        if (Ke.string(v)) {
          A = v;
          let we = M[0],
            be = 0,
            We = ce.ParameterStructures.auto;
          ce.ParameterStructures.is(we) && (be = 1, We = we);
          let Ze = M.length,
            Ee = Ze - be;
          switch (Ee) {
            case 0:
              Q = void 0;
              break;
            case 1:
              Q = zr(We, M[be]);
              break;
            default:
              if (We === ce.ParameterStructures.byName) throw new Error(`Received ${Ee} parameters for 'by Name' notification parameter structure.`);
              Q = M.slice(be, Ze).map(Ie => ht(Ie));
              break;
          }
        } else {
          let we = M;
          A = v.method, Q = br(v, we);
        }
        let pe = {
          jsonrpc: u,
          method: A,
          params: Q
        };
        return yn(pe), e.write(pe).catch(we => {
          throw i.error("Sending notification failed."), we;
        });
      },
      onNotification: (v, M) => {
        sn();
        let A;
        return Ke.func(v) ? g = v : M && (Ke.string(v) ? (A = v, _.set(v, {
          type: void 0,
          handler: M
        })) : (A = v.method, _.set(v.method, {
          type: v,
          handler: M
        }))), {
          dispose: () => {
            A !== void 0 ? _.get(A)?.handler === M && _.delete(A) : g === v && (g = void 0);
          }
        };
      },
      onProgress: (v, M, A) => {
        if (y.has(M)) throw new Error(`Progress handler for token ${M} already registered`);
        return y.set(M, A), {
          dispose: () => {
            y.get(M) === A && y.delete(M);
          }
        };
      },
      sendProgress: (v, M, A) => Jt.sendNotification(ns.type, {
        token: M,
        value: A
      }),
      onUnhandledProgress: O.event,
      sendRequest: (v, ...M) => {
        sn(), Qi();
        function A(Ie, yt) {
          let xt = z.sender.sendCancellation(Ie, yt);
          xt === void 0 ? i.log(`Received no promise from cancellation strategy when cancelling id ${yt}`) : xt.catch(() => {
            i.log(`Sending cancellation messages for id ${yt} failed.`);
          });
        }
        let Q, pe, we;
        if (Ke.string(v)) {
          Q = v;
          let Ie = M[0],
            yt = M[M.length - 1],
            xt = 0,
            zn = ce.ParameterStructures.auto;
          ce.ParameterStructures.is(Ie) && (xt = 1, zn = Ie);
          let Ut = M.length;
          Hc.CancellationToken.is(yt) && (Ut = Ut - 1, we = yt);
          let Mt = Ut - xt;
          switch (Mt) {
            case 0:
              pe = void 0;
              break;
            case 1:
              pe = zr(zn, M[xt]);
              break;
            default:
              if (zn === ce.ParameterStructures.byName) throw new Error(`Received ${Mt} parameters for 'by Name' request parameter structure.`);
              pe = M.slice(xt, Ut).map(fi => ht(fi));
              break;
          }
        } else {
          let Ie = M;
          Q = v.method, pe = br(v, Ie);
          let yt = v.numberOfParams;
          we = Hc.CancellationToken.is(Ie[yt]) ? Ie[yt] : void 0;
        }
        let be = s++,
          We,
          Ze = !1;
        we !== void 0 && (we.isCancellationRequested ? Ze = !0 : We = we.onCancellationRequested(() => {
          A(Jt, be);
        }));
        let Ee = {
          jsonrpc: u,
          id: be,
          method: Q,
          params: pe
        };
        return Ji(Ee), typeof z.sender.enableCancellation == "function" && z.sender.enableCancellation(Ee), new Promise(async (Ie, yt) => {
          let xt = Mt => {
              Ie(Mt), z.sender.cleanup(be), We?.dispose();
            },
            zn = Mt => {
              yt(Mt), z.sender.cleanup(be), We?.dispose();
            },
            Ut = {
              method: Q,
              timerStart: Date.now(),
              resolve: xt,
              reject: zn
            };
          try {
            C.set(be, Ut), await e.write(Ee), Ze && A(Jt, be);
          } catch (Mt) {
            throw C.delete(be), Ut.reject(new ce.ResponseError(ce.ErrorCodes.MessageWriteError, Mt.message ? Mt.message : "Unknown reason")), i.error("Sending request failed."), Mt;
          }
        });
      },
      onRequest: (v, M) => {
        sn();
        let A = null;
        return zc.is(v) ? (A = void 0, h = v) : Ke.string(v) ? (A = null, M !== void 0 && (A = v, p.set(v, {
          handler: M,
          type: void 0
        }))) : M !== void 0 && (A = v.method, p.set(v.method, {
          type: v,
          handler: M
        })), {
          dispose: () => {
            A !== null && (A !== void 0 ? p.get(A)?.handler === M && p.delete(A) : h === v && (h = void 0));
          }
        };
      },
      hasPendingResponse: () => C.size > 0,
      trace: async (v, M, A) => {
        let Q = !1,
          pe = Wt.Text;
        A !== void 0 && (Ke.boolean(A) ? Q = A : (Q = A.sendNotification || !1, pe = A.traceFormat || Wt.Text)), j = v, ne = pe, j === Se.Off ? de = void 0 : de = M, Q && !F() && !W() && (await Jt.sendNotification(Bc.type, {
          value: Se.toString(v)
        }));
      },
      onError: qt.event,
      onClose: _n.event,
      onUnhandledNotification: $.event,
      onDispose: V.event,
      end: () => {
        e.end();
      },
      dispose: () => {
        if (W()) return;
        ye = on.Disposed, V.fire(void 0);
        let v = new ce.ResponseError(ce.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
        for (let M of C.values()) M.reject(v);
        C = new Map(), k = new Map(), I = new Set(), E = new Dp.LinkedMap(), Ke.func(e.dispose) && e.dispose(), Ke.func(n.dispose) && n.dispose();
      },
      listen: () => {
        sn(), _t(), ye = on.Listening, n.listen(gr);
      },
      inspect: () => {
        (0, wp.default)().console.log("inspect");
      }
    };
    return Jt.onNotification(ao.type, v => {
      if (j === Se.Off || !de) return;
      let M = j === Se.Verbose || j === Se.Compact;
      de.log(v.message, M ? v.verbose : void 0);
    }), Jt.onNotification(ns.type, async v => {
      let M = y.get(v.token);
      M ? await M(v.value) : O.fire(v);
    }), Jt;
  }
});