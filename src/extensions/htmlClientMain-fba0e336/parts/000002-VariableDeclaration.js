var fp = E(Pt => {
  "use strict";

  var RC = Pt && Pt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    TC = Pt && Pt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    OC = Pt && Pt.__importStar || (function () {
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
    EC = Pt && Pt.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(Pt, "__esModule", {
    value: !0
  });
  Pt.WriteableStreamMessageWriter = Pt.AbstractMessageWriter = Pt.MessageWriter = void 0;
  var cp = EC(Pr()),
    Zi = OC(fi()),
    xC = Oc(),
    up = hi(),
    qC = "Content-Length: ",
    lp = `\r
`,
    dp;
  (function (n) {
    function e(t) {
      let r = t;
      return r && Zi.func(r.dispose) && Zi.func(r.onClose) && Zi.func(r.onError) && Zi.func(r.write);
    }
    n.is = e;
  })(dp || (Pt.MessageWriter = dp = {}));
  var ro = class {
    errorEmitter;
    closeEmitter;
    constructor() {
      this.errorEmitter = new up.Emitter(), this.closeEmitter = new up.Emitter();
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
      return e instanceof Error ? e : new Error(`Writer received error. Reason: ${Zi.string(e.message) ? e.message : "unknown"}`);
    }
  };
  Pt.AbstractMessageWriter = ro;
  var Ic;
  (function (n) {
    function e(t) {
      return t === void 0 || typeof t == "string" ? {
        charset: t ?? "utf-8",
        contentTypeEncoder: (0, cp.default)().applicationJson.encoder
      } : {
        charset: t.charset ?? "utf-8",
        contentEncoder: t.contentEncoder,
        contentTypeEncoder: t.contentTypeEncoder ?? (0, cp.default)().applicationJson.encoder
      };
    }
    n.fromOptions = e;
  })(Ic || (Ic = {}));
  var Nc = class extends ro {
    writable;
    options;
    errorCount;
    writeSemaphore;
    constructor(e, t) {
      super(), this.writable = e, this.options = Ic.fromOptions(t), this.errorCount = 0, this.writeSemaphore = new xC.Semaphore(1), this.writable.onError(r => this.fireError(r)), this.writable.onClose(() => this.fireClose());
    }
    async write(e) {
      return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(e, this.options).then(r => this.options.contentEncoder !== void 0 ? this.options.contentEncoder.encode(r) : r).then(r => {
        let i = [];
        return i.push(qC, r.byteLength.toString(), lp), i.push(lp), this.doWrite(e, i, r);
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
  Pt.WriteableStreamMessageWriter = Nc;
});
var hp = E(io => {
  "use strict";

  Object.defineProperty(io, "__esModule", {
    value: !0
  });
  io.AbstractMessageBuffer = void 0;
  var MC = 13,
    IC = 10,
    NC = `\r
`,
    jc = class {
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
          let u = this._chunks[r];
          for (i = 0; i < u.length;) {
            switch (u[i]) {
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
          s += u.byteLength, r++;
        }
        if (t !== 4) return;
        let o = this._read(s + i),
          a = new Map(),
          c = this.toString(o, "ascii").split(NC);
        if (c.length < 2) return a;
        for (let u = 0; u < c.length - 2; u++) {
          let f = c[u],
            p = f.indexOf(":");
          if (p === -1) throw new Error(`Message header must separate key and value using ':'
${f}`);
          let h = f.substr(0, p),
            g = f.substr(p + 1).trim();
          a.set(e ? h.toLowerCase() : h, g);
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
  io.AbstractMessageBuffer = jc;
});
var yp = E(se => {
  "use strict";

  var jC = se && se.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    FC = se && se.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    LC = se && se.__importStar || (function () {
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
    AC = se && se.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(se, "__esModule", {
    value: !0
  });
  se.ConnectionOptions = se.MessageStrategy = se.CancellationStrategy = se.CancellationSenderStrategy = se.CancellationReceiverStrategy = se.RequestCancellationReceiverStrategy = se.IdCancellationReceiverStrategy = se.ConnectionStrategy = se.ConnectionError = se.ConnectionErrors = se.LogTraceNotification = se.SetTraceNotification = se.TraceFormat = se.TraceValues = se.TraceValue = se.Trace = se.NullLogger = se.ProgressType = se.ProgressToken = void 0;
  se.createMessageConnection = kC;
  var pp = AC(Pr()),
    Be = LC(fi()),
    de = hc(),
    gp = gc(),
    es = hi(),
    Fc = to(),
    rs;
  (function (n) {
    n.type = new de.NotificationType("$/cancelRequest");
  })(rs || (rs = {}));
  var Lc;
  (function (n) {
    function e(t) {
      return typeof t == "string" || typeof t == "number";
    }
    n.is = e;
  })(Lc || (se.ProgressToken = Lc = {}));
  var ts;
  (function (n) {
    n.type = new de.NotificationType("$/progress");
  })(ts || (ts = {}));
  var Ac = class {
    __;
    _pr;
    constructor() {}
  };
  se.ProgressType = Ac;
  var kc;
  (function (n) {
    function e(t) {
      return Be.func(t);
    }
    n.is = e;
  })(kc || (kc = {}));
  se.NullLogger = Object.freeze({
    error: () => {},
    warn: () => {},
    info: () => {},
    log: () => {}
  });
  var Se;
  (function (n) {
    n[n.Off = 0] = "Off", n[n.Messages = 1] = "Messages", n[n.Compact = 2] = "Compact", n[n.Verbose = 3] = "Verbose";
  })(Se || (se.Trace = Se = {}));
  var $c;
  (function (n) {
    n.Off = "off", n.Messages = "messages", n.Compact = "compact", n.Verbose = "verbose";
  })($c || (se.TraceValue = $c = {}));
  se.TraceValues = $c;
  (function (n) {
    function e(r) {
      if (!Be.string(r)) return n.Off;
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
  })(Se || (se.Trace = Se = {}));
  var Kt;
  (function (n) {
    n.Text = "text", n.JSON = "json";
  })(Kt || (se.TraceFormat = Kt = {}));
  (function (n) {
    function e(t) {
      return Be.string(t) ? (t = t.toLowerCase(), t === "json" ? n.JSON : n.Text) : n.Text;
    }
    n.fromString = e;
  })(Kt || (se.TraceFormat = Kt = {}));
  var Hc;
  (function (n) {
    n.type = new de.NotificationType("$/setTrace");
  })(Hc || (se.SetTraceNotification = Hc = {}));
  var so;
  (function (n) {
    n.type = new de.NotificationType("$/logTrace");
  })(so || (se.LogTraceNotification = so = {}));
  var ns;
  (function (n) {
    n[n.Closed = 1] = "Closed", n[n.Disposed = 2] = "Disposed", n[n.AlreadyListening = 3] = "AlreadyListening";
  })(ns || (se.ConnectionErrors = ns = {}));
  var yi = class n extends Error {
    code;
    constructor(e, t) {
      super(t), this.code = e, Object.setPrototypeOf(this, n.prototype);
    }
  };
  se.ConnectionError = yi;
  var Uc;
  (function (n) {
    function e(t) {
      let r = t;
      return r && Be.func(r.cancelUndispatched);
    }
    n.is = e;
  })(Uc || (se.ConnectionStrategy = Uc = {}));
  var oo;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (r.kind === void 0 || r.kind === "id") && Be.func(r.createCancellationTokenSource) && (r.dispose === void 0 || Be.func(r.dispose));
    }
    n.is = e;
  })(oo || (se.IdCancellationReceiverStrategy = oo = {}));
  var Wc;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.kind === "request" && Be.func(r.createCancellationTokenSource) && (r.dispose === void 0 || Be.func(r.dispose));
    }
    n.is = e;
  })(Wc || (se.RequestCancellationReceiverStrategy = Wc = {}));
  var ao;
  (function (n) {
    n.Message = Object.freeze({
      createCancellationTokenSource(t) {
        return new Fc.CancellationTokenSource();
      }
    });
    function e(t) {
      return oo.is(t) || Wc.is(t);
    }
    n.is = e;
  })(ao || (se.CancellationReceiverStrategy = ao = {}));
  var co;
  (function (n) {
    n.Message = Object.freeze({
      sendCancellation(t, r) {
        return t.sendNotification(rs.type, {
          id: r
        });
      },
      cleanup(t) {}
    });
    function e(t) {
      let r = t;
      return r && Be.func(r.sendCancellation) && Be.func(r.cleanup);
    }
    n.is = e;
  })(co || (se.CancellationSenderStrategy = co = {}));
  var uo;
  (function (n) {
    n.Message = Object.freeze({
      receiver: ao.Message,
      sender: co.Message
    });
    function e(t) {
      let r = t;
      return r && ao.is(r.receiver) && co.is(r.sender);
    }
    n.is = e;
  })(uo || (se.CancellationStrategy = uo = {}));
  var lo;
  (function (n) {
    function e(t) {
      let r = t;
      return r && Be.func(r.handleMessage);
    }
    n.is = e;
  })(lo || (se.MessageStrategy = lo = {}));
  var mp;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (uo.is(r.cancellationStrategy) || Uc.is(r.connectionStrategy) || lo.is(r.messageStrategy) || Be.number(r.maxParallelism));
    }
    n.is = e;
  })(mp || (se.ConnectionOptions = mp = {}));
  var cn;
  (function (n) {
    n[n.New = 1] = "New", n[n.Listening = 2] = "Listening", n[n.Closed = 3] = "Closed", n[n.Disposed = 4] = "Disposed";
  })(cn || (cn = {}));
  function kC(n, e, t, r) {
    let i = t !== void 0 ? t : se.NullLogger,
      s = 0,
      o = 0,
      a = 0,
      c = "2.0",
      u = r?.maxParallelism ?? -1,
      f = 0,
      p,
      h = new Map(),
      g,
      y = new Map(),
      _ = new Map(),
      D,
      S = new gp.LinkedMap(),
      C = new Map(),
      R = new Set(),
      A = new Map(),
      F = Se.Off,
      ee = Kt.Text,
      re,
      ie = cn.New,
      Re = new es.Emitter(),
      Qe = new es.Emitter(),
      k = new es.Emitter(),
      x = new es.Emitter(),
      V = new es.Emitter(),
      z = r && r.cancellationStrategy ? r.cancellationStrategy : uo.Message;
    function O(v) {}
    function N() {
      return ie === cn.Listening;
    }
    function j() {
      return ie === cn.Closed;
    }
    function W() {
      return ie === cn.Disposed;
    }
    function H() {
      (ie === cn.New || ie === cn.Listening) && (ie = cn.Closed, Qe.fire(void 0));
    }
    function B(v) {
      Re.fire([v, void 0, void 0]);
    }
    function oe(v) {
      Re.fire(v);
    }
    n.onClose(H), n.onError(B), e.onClose(H), e.onError(oe);
    function le(v) {
      if (v === null) throw new Error("Can't send requests with id null since the response can't be correlated.");
      return "req-" + v.toString();
    }
    function We(v) {
      return v === null ? "res-unknown-" + (++a).toString() : "res-" + v.toString();
    }
    function ve() {
      return "not-" + (++o).toString();
    }
    function at(v, I) {
      de.Message.isRequest(I) ? v.set(le(I.id), I) : de.Message.isResponse(I) ? u === -1 ? v.set(We(I.id), I) : _r(I) : v.set(ve(), I);
    }
    function Ut() {
      D || S.size === 0 || u !== -1 && f >= u || (D = (0, pp.default)().timer.setImmediate(async () => {
        if (D = void 0, S.size === 0 || u !== -1 && f >= u) return;
        let v = S.shift(),
          I;
        try {
          f++;
          let $ = r?.messageStrategy;
          lo.is($) ? I = $.handleMessage(v, ai) : I = ai(v);
        } catch ($) {
          i.error(`Processing message queue failed: ${$.toString()}`);
        } finally {
          I instanceof Promise ? I.then(() => {
            f--, Ut();
          }).catch($ => {
            i.error(`Processing message queue failed: ${$.toString()}`);
          }) : f--, Ut();
        }
      }));
    }
    async function ai(v) {
      return de.Message.isRequest(v) ? yr(v) : de.Message.isNotification(v) ? Vi(v) : de.Message.isResponse(v) ? _r(v) : ci(v);
    }
    let mr = v => {
      try {
        if (de.Message.isNotification(v) && v.method === rs.type.method) {
          let I = v.params.id,
            $ = le(I),
            Q = S.get($);
          if (de.Message.isRequest(Q)) {
            let we = r?.connectionStrategy,
              be = we && we.cancelUndispatched ? we.cancelUndispatched(Q, O) : void 0;
            if (be && (be.error !== void 0 || be.result !== void 0)) {
              S.delete($), A.delete(I), be.id = Q.id, vr(be, v.method, Date.now()), e.write(be).catch(() => i.error("Sending response for canceled message failed."));
              return;
            }
          }
          let ge = A.get(I);
          if (ge !== void 0) {
            ge.cancel(), Wn(v);
            return;
          } else R.add(I);
        }
        at(S, v);
      } finally {
        Ut();
      }
    };
    async function yr(v) {
      if (W()) return Promise.resolve();
      function I(ze, tt, xe) {
        let Ne = {
          jsonrpc: c,
          id: v.id
        };
        return ze instanceof de.ResponseError ? Ne.error = ze.toJson() : Ne.result = ze === void 0 ? null : ze, vr(Ne, tt, xe), e.write(Ne);
      }
      function $(ze, tt, xe) {
        let Ne = {
          jsonrpc: c,
          id: v.id,
          error: ze.toJson()
        };
        return vr(Ne, tt, xe), e.write(Ne);
      }
      br(v);
      let Q = h.get(v.method),
        ge,
        we;
      Q && (ge = Q.type, we = Q.handler);
      let be = Date.now();
      if (we || p) {
        let ze = v.id ?? String(Date.now()),
          tt = oo.is(z.receiver) ? z.receiver.createCancellationTokenSource(ze) : z.receiver.createCancellationTokenSource(v);
        v.id !== null && R.has(v.id) && tt.cancel(), v.id !== null && A.set(ze, tt);
        try {
          let xe;
          if (we) {
            if (v.params === void 0) {
              if (ge !== void 0 && ge.numberOfParams !== 0) return $(new de.ResponseError(de.ErrorCodes.InvalidParams, `Request ${v.method} defines ${ge.numberOfParams} params but received none.`), v.method, be);
              xe = we(tt.token);
            } else if (Array.isArray(v.params)) {
              if (ge !== void 0 && ge.parameterStructures === de.ParameterStructures.byName) return $(new de.ResponseError(de.ErrorCodes.InvalidParams, `Request ${v.method} defines parameters by name but received parameters by position`), v.method, be);
              xe = we(...v.params, tt.token);
            } else {
              if (ge !== void 0 && ge.parameterStructures === de.ParameterStructures.byPosition) return $(new de.ResponseError(de.ErrorCodes.InvalidParams, `Request ${v.method} defines parameters by position but received parameters by name`), v.method, be);
              xe = we(v.params, tt.token);
            }
          } else p && (xe = p(v.method, v.params, tt.token));
          let Ne = await xe;
          await I(Ne, v.method, be);
        } catch (xe) {
          xe instanceof de.ResponseError ? await I(xe, v.method, be) : xe && Be.string(xe.message) ? await $(new de.ResponseError(de.ErrorCodes.InternalError, `Request ${v.method} failed with message: ${xe.message}`), v.method, be) : await $(new de.ResponseError(de.ErrorCodes.InternalError, `Request ${v.method} failed unexpectedly without providing any details.`), v.method, be);
        } finally {
          A.delete(ze);
        }
      } else await $(new de.ResponseError(de.ErrorCodes.MethodNotFound, `Unhandled method ${v.method}`), v.method, be);
    }
    function _r(v) {
      if (!W()) if (v.id === null) v.error ? i.error(`Received response message without id: Error is: 
${JSON.stringify(v.error, void 0, 4)}`) : i.error("Received response message without id. No further error information provided.");else {
        let I = v.id,
          $ = C.get(I);
        if (ui(v, $), $ !== void 0) {
          C.delete(I);
          try {
            if (v.error) {
              let Q = v.error;
              $.reject(new de.ResponseError(Q.code, Q.message, Q.data));
            } else if (v.result !== void 0) $.resolve(v.result);else throw new Error("Should never happen.");
          } catch (Q) {
            Q.message ? i.error(`Response handler '${$.method}' failed with message: ${Q.message}`) : i.error(`Response handler '${$.method}' failed unexpectedly.`);
          }
        }
      }
    }
    async function Vi(v) {
      if (W()) return;
      let I, $;
      if (v.method === rs.type.method) {
        let Q = v.params.id;
        R.delete(Q), Wn(v);
        return;
      } else {
        let Q = y.get(v.method);
        Q && ($ = Q.handler, I = Q.type);
      }
      if ($ || g) try {
        if (Wn(v), $) {
          if (v.params === void 0) I !== void 0 && I.numberOfParams !== 0 && I.parameterStructures !== de.ParameterStructures.byName && i.error(`Notification ${v.method} defines ${I.numberOfParams} params but received none.`), await $();else if (Array.isArray(v.params)) {
            let Q = v.params;
            v.method === ts.type.method && Q.length === 2 && Lc.is(Q[0]) ? await $({
              token: Q[0],
              value: Q[1]
            }) : (I !== void 0 && (I.parameterStructures === de.ParameterStructures.byName && i.error(`Notification ${v.method} defines parameters by name but received parameters by position`), I.numberOfParams !== v.params.length && i.error(`Notification ${v.method} defines ${I.numberOfParams} params but received ${Q.length} arguments`)), await $(...Q));
          } else I !== void 0 && I.parameterStructures === de.ParameterStructures.byPosition && i.error(`Notification ${v.method} defines parameters by position but received parameters by name`), await $(v.params);
        } else g && (await g(v.method, v.params));
      } catch (Q) {
        Q.message ? i.error(`Notification handler '${v.method}' failed with message: ${Q.message}`) : i.error(`Notification handler '${v.method}' failed unexpectedly.`);
      } else k.fire(v);
    }
    function ci(v) {
      if (!v) {
        i.error("Received empty message.");
        return;
      }
      i.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(v, null, 4)}`);
      let I = v;
      if (Be.string(I.id) || Be.number(I.id)) {
        let $ = I.id,
          Q = C.get($);
        Q && Q.reject(new Error("The received response has neither a result nor an error property."));
      }
    }
    function Wt(v) {
      if (v != null) switch (F) {
        case Se.Verbose:
          return JSON.stringify(v, null, 4);
        case Se.Compact:
          return JSON.stringify(v);
        default:
          return;
      }
    }
    function Gi(v) {
      if (!(F === Se.Off || !re)) if (ee === Kt.Text) {
        let I;
        (F === Se.Verbose || F === Se.Compact) && v.params && (I = `Params: ${Wt(v.params)}`), re.log(`Sending request '${v.method} - (${v.id})'.`, I);
      } else bt("send-request", v);
    }
    function vn(v) {
      if (!(F === Se.Off || !re)) if (ee === Kt.Text) {
        let I;
        (F === Se.Verbose || F === Se.Compact) && (v.params ? I = `Params: ${Wt(v.params)}` : I = "No parameters provided."), re.log(`Sending notification '${v.method}'.`, I);
      } else bt("send-notification", v);
    }
    function vr(v, I, $) {
      if (!(F === Se.Off || !re)) if (ee === Kt.Text) {
        let Q;
        (F === Se.Verbose || F === Se.Compact) && (v.error && v.error.data ? Q = `Error data: ${Wt(v.error.data)}` : v.result ? Q = `Result: ${Wt(v.result)}` : v.error === void 0 && (Q = "No result returned.")), re.log(`Sending response '${I} - (${v.id})'. Processing request took ${Date.now() - $}ms`, Q);
      } else bt("send-response", v);
    }
    function br(v) {
      if (!(F === Se.Off || !re)) if (ee === Kt.Text) {
        let I;
        (F === Se.Verbose || F === Se.Compact) && v.params && (I = `Params: ${Wt(v.params)}`), re.log(`Received request '${v.method} - (${v.id})'.`, I);
      } else bt("receive-request", v);
    }
    function Wn(v) {
      if (!(F === Se.Off || !re || v.method === so.type.method)) if (ee === Kt.Text) {
        let I;
        (F === Se.Verbose || F === Se.Compact) && (v.params ? I = `Params: ${Wt(v.params)}` : I = "No parameters provided."), re.log(`Received notification '${v.method}'.`, I);
      } else bt("receive-notification", v);
    }
    function ui(v, I) {
      if (!(F === Se.Off || !re)) if (ee === Kt.Text) {
        let $;
        if ((F === Se.Verbose || F === Se.Compact) && (v.error && v.error.data ? $ = `Error data: ${Wt(v.error.data)}` : v.result ? $ = `Result: ${Wt(v.result)}` : v.error === void 0 && ($ = "No result returned.")), I) {
          let Q = v.error ? ` Request failed: ${v.error.message} (${v.error.code}).` : "";
          re.log(`Received response '${I.method} - (${v.id})' in ${Date.now() - I.timerStart}ms.${Q}`, $);
        } else re.log(`Received response ${v.id} without active response promise.`, $);
      } else bt("receive-response", v);
    }
    function bt(v, I) {
      if (!re || F === Se.Off) return;
      let $ = {
        isLSPMessage: !0,
        type: v,
        message: I,
        timestamp: Date.now()
      };
      re.log($);
    }
    function an() {
      if (j()) throw new yi(ns.Closed, "Connection is closed.");
      if (W()) throw new yi(ns.Disposed, "Connection is disposed.");
    }
    function Ct() {
      if (N()) throw new yi(ns.AlreadyListening, "Connection is already listening");
    }
    function Xi() {
      if (!N()) throw new Error("Call listen() first.");
    }
    function mt(v) {
      return v === void 0 ? null : v;
    }
    function zn(v) {
      if (v !== null) return v;
    }
    function li(v) {
      return v != null && !Array.isArray(v) && typeof v == "object";
    }
    function Wr(v, I) {
      switch (v) {
        case de.ParameterStructures.auto:
          return li(I) ? zn(I) : [mt(I)];
        case de.ParameterStructures.byName:
          if (!li(I)) throw new Error("Received parameters by name but param is not an object literal.");
          return zn(I);
        case de.ParameterStructures.byPosition:
          return [mt(I)];
        default:
          throw new Error(`Unknown parameter structure ${v.toString()}`);
      }
    }
    function Cr(v, I) {
      let $,
        Q = v.numberOfParams;
      switch (Q) {
        case 0:
          $ = void 0;
          break;
        case 1:
          $ = Wr(v.parameterStructures, I[0]);
          break;
        default:
          $ = [];
          for (let ge = 0; ge < I.length && ge < Q; ge++) $.push(mt(I[ge]));
          if (I.length < Q) for (let ge = I.length; ge < Q; ge++) $.push(null);
          break;
      }
      return $;
    }
    let Yt = {
      sendNotification: (v, ...I) => {
        an();
        let $, Q;
        if (Be.string(v)) {
          $ = v;
          let we = I[0],
            be = 0,
            ze = de.ParameterStructures.auto;
          de.ParameterStructures.is(we) && (be = 1, ze = we);
          let tt = I.length,
            xe = tt - be;
          switch (xe) {
            case 0:
              Q = void 0;
              break;
            case 1:
              Q = Wr(ze, I[be]);
              break;
            default:
              if (ze === de.ParameterStructures.byName) throw new Error(`Received ${xe} parameters for 'by Name' notification parameter structure.`);
              Q = I.slice(be, tt).map(Ne => mt(Ne));
              break;
          }
        } else {
          let we = I;
          $ = v.method, Q = Cr(v, we);
        }
        let ge = {
          jsonrpc: c,
          method: $,
          params: Q
        };
        return vn(ge), e.write(ge).catch(we => {
          throw i.error("Sending notification failed."), we;
        });
      },
      onNotification: (v, I) => {
        an();
        let $;
        return Be.func(v) ? g = v : I && (Be.string(v) ? ($ = v, y.set(v, {
          type: void 0,
          handler: I
        })) : ($ = v.method, y.set(v.method, {
          type: v,
          handler: I
        }))), {
          dispose: () => {
            $ !== void 0 ? y.get($)?.handler === I && y.delete($) : g === v && (g = void 0);
          }
        };
      },
      onProgress: (v, I, $) => {
        if (_.has(I)) throw new Error(`Progress handler for token ${I} already registered`);
        return _.set(I, $), {
          dispose: () => {
            _.get(I) === $ && _.delete(I);
          }
        };
      },
      sendProgress: (v, I, $) => Yt.sendNotification(ts.type, {
        token: I,
        value: $
      }),
      onUnhandledProgress: x.event,
      sendRequest: (v, ...I) => {
        an(), Xi();
        function $(Ne, wt) {
          let Nt = z.sender.sendCancellation(Ne, wt);
          Nt === void 0 ? i.log(`Received no promise from cancellation strategy when cancelling id ${wt}`) : Nt.catch(() => {
            i.log(`Sending cancellation messages for id ${wt} failed.`);
          });
        }
        let Q, ge, we;
        if (Be.string(v)) {
          Q = v;
          let Ne = I[0],
            wt = I[I.length - 1],
            Nt = 0,
            Kn = de.ParameterStructures.auto;
          de.ParameterStructures.is(Ne) && (Nt = 1, Kn = Ne);
          let zt = I.length;
          Fc.CancellationToken.is(wt) && (zt = zt - 1, we = wt);
          let jt = zt - Nt;
          switch (jt) {
            case 0:
              ge = void 0;
              break;
            case 1:
              ge = Wr(Kn, I[Nt]);
              break;
            default:
              if (Kn === de.ParameterStructures.byName) throw new Error(`Received ${jt} parameters for 'by Name' request parameter structure.`);
              ge = I.slice(Nt, zt).map(di => mt(di));
              break;
          }
        } else {
          let Ne = I;
          Q = v.method, ge = Cr(v, Ne);
          let wt = v.numberOfParams;
          we = Fc.CancellationToken.is(Ne[wt]) ? Ne[wt] : void 0;
        }
        let be = s++,
          ze,
          tt = !1;
        we !== void 0 && (we.isCancellationRequested ? tt = !0 : ze = we.onCancellationRequested(() => {
          $(Yt, be);
        }));
        let xe = {
          jsonrpc: c,
          id: be,
          method: Q,
          params: ge
        };
        return Gi(xe), typeof z.sender.enableCancellation == "function" && z.sender.enableCancellation(xe), new Promise(async (Ne, wt) => {
          let Nt = jt => {
              Ne(jt), z.sender.cleanup(be), ze?.dispose();
            },
            Kn = jt => {
              wt(jt), z.sender.cleanup(be), ze?.dispose();
            },
            zt = {
              method: Q,
              timerStart: Date.now(),
              resolve: Nt,
              reject: Kn
            };
          try {
            C.set(be, zt), await e.write(xe), tt && $(Yt, be);
          } catch (jt) {
            throw C.delete(be), zt.reject(new de.ResponseError(de.ErrorCodes.MessageWriteError, jt.message ? jt.message : "Unknown reason")), i.error("Sending request failed."), jt;
          }
        });
      },
      onRequest: (v, I) => {
        an();
        let $ = null;
        return kc.is(v) ? ($ = void 0, p = v) : Be.string(v) ? ($ = null, I !== void 0 && ($ = v, h.set(v, {
          handler: I,
          type: void 0
        }))) : I !== void 0 && ($ = v.method, h.set(v.method, {
          type: v,
          handler: I
        })), {
          dispose: () => {
            $ !== null && ($ !== void 0 ? h.get($)?.handler === I && h.delete($) : p === v && (p = void 0));
          }
        };
      },
      hasPendingResponse: () => C.size > 0,
      trace: async (v, I, $) => {
        let Q = !1,
          ge = Kt.Text;
        $ !== void 0 && (Be.boolean($) ? Q = $ : (Q = $.sendNotification || !1, ge = $.traceFormat || Kt.Text)), F = v, ee = ge, F === Se.Off ? re = void 0 : re = I, Q && !j() && !W() && (await Yt.sendNotification(Hc.type, {
          value: Se.toString(v)
        }));
      },
      onError: Re.event,
      onClose: Qe.event,
      onUnhandledNotification: k.event,
      onDispose: V.event,
      end: () => {
        e.end();
      },
      dispose: () => {
        if (W()) return;
        ie = cn.Disposed, V.fire(void 0);
        let v = new de.ResponseError(de.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
        for (let I of C.values()) I.reject(v);
        C = new Map(), A = new Map(), R = new Set(), S = new gp.LinkedMap(), Be.func(e.dispose) && e.dispose(), Be.func(n.dispose) && n.dispose();
      },
      listen: () => {
        an(), Ct(), ie = cn.Listening, n.listen(mr);
      },
      inspect: () => {
        (0, pp.default)().console.log("inspect");
      }
    };
    return Yt.onNotification(so.type, v => {
      if (F === Se.Off || !re) return;
      let I = F === Se.Verbose || F === Se.Compact;
      re.log(v.message, I ? v.verbose : void 0);
    }), Yt.onNotification(ts.type, async v => {
      let I = _.get(v.token);
      I ? await I(v.value) : x.fire(v);
    }), Yt;
  }
});