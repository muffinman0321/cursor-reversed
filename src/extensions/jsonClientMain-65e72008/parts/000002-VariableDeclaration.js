var bp = I(wt => {
  "use strict";

  var NC = wt && wt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    FC = wt && wt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    LC = wt && wt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && NC(t, e, r[i]);
        return FC(t, e), t;
      };
    })(),
    AC = wt && wt.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(wt, "__esModule", {
    value: !0
  });
  wt.WriteableStreamMessageWriter = wt.AbstractMessageWriter = wt.MessageWriter = void 0;
  var mp = AC(Pr()),
    ts = LC(hi()),
    kC = Nc(),
    yp = pi(),
    $C = "Content-Length: ",
    _p = `\r
`,
    vp;
  (function (n) {
    function e(t) {
      let r = t;
      return r && ts.func(r.dispose) && ts.func(r.onClose) && ts.func(r.onError) && ts.func(r.write);
    }
    n.is = e;
  })(vp || (wt.MessageWriter = vp = {}));
  var ao = class {
    errorEmitter;
    closeEmitter;
    constructor() {
      this.errorEmitter = new yp.Emitter(), this.closeEmitter = new yp.Emitter();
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
      return e instanceof Error ? e : new Error(`Writer received error. Reason: ${ts.string(e.message) ? e.message : "unknown"}`);
    }
  };
  wt.AbstractMessageWriter = ao;
  var $c;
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
  })($c || ($c = {}));
  var Hc = class extends ao {
    writable;
    options;
    errorCount;
    writeSemaphore;
    constructor(e, t) {
      super(), this.writable = e, this.options = $c.fromOptions(t), this.errorCount = 0, this.writeSemaphore = new kC.Semaphore(1), this.writable.onError(r => this.fireError(r)), this.writable.onClose(() => this.fireClose());
    }
    async write(e) {
      return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(e, this.options).then(r => this.options.contentEncoder !== void 0 ? this.options.contentEncoder.encode(r) : r).then(r => {
        let i = [];
        return i.push($C, r.byteLength.toString(), _p), i.push(_p), this.doWrite(e, i, r);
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
  wt.WriteableStreamMessageWriter = Hc;
});
var Cp = I(co => {
  "use strict";

  Object.defineProperty(co, "__esModule", {
    value: !0
  });
  co.AbstractMessageBuffer = void 0;
  var HC = 13,
    UC = 10,
    WC = `\r
`,
    Uc = class {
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
              case HC:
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
              case UC:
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
          c = this.toString(o, "ascii").split(WC);
        if (c.length < 2) return a;
        for (let l = 0; l < c.length - 2; l++) {
          let d = c[l],
            h = d.indexOf(":");
          if (h === -1) throw new Error(`Message header must separate key and value using ':'
${d}`);
          let p = d.substr(0, h),
            m = d.substr(h + 1).trim();
          a.set(e ? p.toLowerCase() : p, m);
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
  co.AbstractMessageBuffer = Uc;
});
var Pp = I(re => {
  "use strict";

  var zC = re && re.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    KC = re && re.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    BC = re && re.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && zC(t, e, r[i]);
        return KC(t, e), t;
      };
    })(),
    GC = re && re.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(re, "__esModule", {
    value: !0
  });
  re.ConnectionOptions = re.MessageStrategy = re.CancellationStrategy = re.CancellationSenderStrategy = re.CancellationReceiverStrategy = re.RequestCancellationReceiverStrategy = re.IdCancellationReceiverStrategy = re.ConnectionStrategy = re.ConnectionError = re.ConnectionErrors = re.LogTraceNotification = re.SetTraceNotification = re.TraceFormat = re.TraceValues = re.TraceValue = re.Trace = re.NullLogger = re.ProgressType = re.ProgressToken = void 0;
  re.createMessageConnection = VC;
  var wp = GC(Pr()),
    We = BC(hi()),
    le = bc(),
    Sp = wc(),
    ns = pi(),
    Wc = so(),
    ss;
  (function (n) {
    n.type = new le.NotificationType("$/cancelRequest");
  })(ss || (ss = {}));
  var zc;
  (function (n) {
    function e(t) {
      return typeof t == "string" || typeof t == "number";
    }
    n.is = e;
  })(zc || (re.ProgressToken = zc = {}));
  var rs;
  (function (n) {
    n.type = new le.NotificationType("$/progress");
  })(rs || (rs = {}));
  var Kc = class {
    __;
    _pr;
    constructor() {}
  };
  re.ProgressType = Kc;
  var Bc;
  (function (n) {
    function e(t) {
      return We.func(t);
    }
    n.is = e;
  })(Bc || (Bc = {}));
  re.NullLogger = Object.freeze({
    error: () => {},
    warn: () => {},
    info: () => {},
    log: () => {}
  });
  var Se;
  (function (n) {
    n[n.Off = 0] = "Off", n[n.Messages = 1] = "Messages", n[n.Compact = 2] = "Compact", n[n.Verbose = 3] = "Verbose";
  })(Se || (re.Trace = Se = {}));
  var Gc;
  (function (n) {
    n.Off = "off", n.Messages = "messages", n.Compact = "compact", n.Verbose = "verbose";
  })(Gc || (re.TraceValue = Gc = {}));
  re.TraceValues = Gc;
  (function (n) {
    function e(r) {
      if (!We.string(r)) return n.Off;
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
  })(Se || (re.Trace = Se = {}));
  var Ht;
  (function (n) {
    n.Text = "text", n.JSON = "json";
  })(Ht || (re.TraceFormat = Ht = {}));
  (function (n) {
    function e(t) {
      return We.string(t) ? (t = t.toLowerCase(), t === "json" ? n.JSON : n.Text) : n.Text;
    }
    n.fromString = e;
  })(Ht || (re.TraceFormat = Ht = {}));
  var Vc;
  (function (n) {
    n.type = new le.NotificationType("$/setTrace");
  })(Vc || (re.SetTraceNotification = Vc = {}));
  var uo;
  (function (n) {
    n.type = new le.NotificationType("$/logTrace");
  })(uo || (re.LogTraceNotification = uo = {}));
  var is;
  (function (n) {
    n[n.Closed = 1] = "Closed", n[n.Disposed = 2] = "Disposed", n[n.AlreadyListening = 3] = "AlreadyListening";
  })(is || (re.ConnectionErrors = is = {}));
  var _i = class n extends Error {
    code;
    constructor(e, t) {
      super(t), this.code = e, Object.setPrototypeOf(this, n.prototype);
    }
  };
  re.ConnectionError = _i;
  var Xc;
  (function (n) {
    function e(t) {
      let r = t;
      return r && We.func(r.cancelUndispatched);
    }
    n.is = e;
  })(Xc || (re.ConnectionStrategy = Xc = {}));
  var lo;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (r.kind === void 0 || r.kind === "id") && We.func(r.createCancellationTokenSource) && (r.dispose === void 0 || We.func(r.dispose));
    }
    n.is = e;
  })(lo || (re.IdCancellationReceiverStrategy = lo = {}));
  var Jc;
  (function (n) {
    function e(t) {
      let r = t;
      return r && r.kind === "request" && We.func(r.createCancellationTokenSource) && (r.dispose === void 0 || We.func(r.dispose));
    }
    n.is = e;
  })(Jc || (re.RequestCancellationReceiverStrategy = Jc = {}));
  var fo;
  (function (n) {
    n.Message = Object.freeze({
      createCancellationTokenSource(t) {
        return new Wc.CancellationTokenSource();
      }
    });
    function e(t) {
      return lo.is(t) || Jc.is(t);
    }
    n.is = e;
  })(fo || (re.CancellationReceiverStrategy = fo = {}));
  var ho;
  (function (n) {
    n.Message = Object.freeze({
      sendCancellation(t, r) {
        return t.sendNotification(ss.type, {
          id: r
        });
      },
      cleanup(t) {}
    });
    function e(t) {
      let r = t;
      return r && We.func(r.sendCancellation) && We.func(r.cleanup);
    }
    n.is = e;
  })(ho || (re.CancellationSenderStrategy = ho = {}));
  var po;
  (function (n) {
    n.Message = Object.freeze({
      receiver: fo.Message,
      sender: ho.Message
    });
    function e(t) {
      let r = t;
      return r && fo.is(r.receiver) && ho.is(r.sender);
    }
    n.is = e;
  })(po || (re.CancellationStrategy = po = {}));
  var go;
  (function (n) {
    function e(t) {
      let r = t;
      return r && We.func(r.handleMessage);
    }
    n.is = e;
  })(go || (re.MessageStrategy = go = {}));
  var Dp;
  (function (n) {
    function e(t) {
      let r = t;
      return r && (po.is(r.cancellationStrategy) || Xc.is(r.connectionStrategy) || go.is(r.messageStrategy) || We.number(r.maxParallelism));
    }
    n.is = e;
  })(Dp || (re.ConnectionOptions = Dp = {}));
  var rn;
  (function (n) {
    n[n.New = 1] = "New", n[n.Listening = 2] = "Listening", n[n.Closed = 3] = "Closed", n[n.Disposed = 4] = "Disposed";
  })(rn || (rn = {}));
  function VC(n, e, t, r) {
    let i = t !== void 0 ? t : re.NullLogger,
      s = 0,
      o = 0,
      a = 0,
      c = "2.0",
      l = r?.maxParallelism ?? -1,
      d = 0,
      h,
      p = new Map(),
      m,
      g = new Map(),
      y = new Map(),
      R,
      T = new Sp.LinkedMap(),
      v = new Map(),
      D = new Set(),
      A = new Map(),
      E = Se.Off,
      w = Ht.Text,
      S,
      x = rn.New,
      H = new ns.Emitter(),
      O = new ns.Emitter(),
      F = new ns.Emitter(),
      $ = new ns.Emitter(),
      K = new ns.Emitter(),
      ee = r && r.cancellationStrategy ? r.cancellationStrategy : po.Message;
    function ce(b) {}
    function ue() {
      return x === rn.Listening;
    }
    function te() {
      return x === rn.Closed;
    }
    function pe() {
      return x === rn.Disposed;
    }
    function ie() {
      (x === rn.New || x === rn.Listening) && (x = rn.Closed, O.fire(void 0));
    }
    function ft(b) {
      H.fire([b, void 0, void 0]);
    }
    function ht(b) {
      H.fire(b);
    }
    n.onClose(ie), n.onError(ft), e.onClose(ie), e.onError(ht);
    function pn(b) {
      if (b === null) throw new Error("Can't send requests with id null since the response can't be correlated.");
      return "req-" + b.toString();
    }
    function Hn(b) {
      return b === null ? "res-unknown-" + (++a).toString() : "res-" + b.toString();
    }
    function gn() {
      return "not-" + (++o).toString();
    }
    function mn(b, L) {
      le.Message.isRequest(L) ? b.set(pn(L.id), L) : le.Message.isResponse(L) ? l === -1 ? b.set(Hn(L.id), L) : _r(L) : b.set(gn(), L);
    }
    function Wr() {
      R || T.size === 0 || l !== -1 && d >= l || (R = (0, wp.default)().timer.setImmediate(async () => {
        if (R = void 0, T.size === 0 || l !== -1 && d >= l) return;
        let b = T.shift(),
          L;
        try {
          d++;
          let U = r?.messageStrategy;
          go.is(U) ? L = U.handleMessage(b, ci) : L = ci(b);
        } catch (U) {
          i.error(`Processing message queue failed: ${U.toString()}`);
        } finally {
          L instanceof Promise ? L.then(() => {
            d--, Wr();
          }).catch(U => {
            i.error(`Processing message queue failed: ${U.toString()}`);
          }) : d--, Wr();
        }
      }));
    }
    async function ci(b) {
      return le.Message.isRequest(b) ? yr(b) : le.Message.isNotification(b) ? Xi(b) : le.Message.isResponse(b) ? _r(b) : ui(b);
    }
    let mr = b => {
      try {
        if (le.Message.isNotification(b) && b.method === ss.type.method) {
          let L = b.params.id,
            U = pn(L),
            Q = T.get(U);
          if (le.Message.isRequest(Q)) {
            let Ce = r?.connectionStrategy,
              ve = Ce && Ce.cancelUndispatched ? Ce.cancelUndispatched(Q, ce) : void 0;
            if (ve && (ve.error !== void 0 || ve.result !== void 0)) {
              T.delete(U), A.delete(L), ve.id = Q.id, vr(ve, b.method, Date.now()), e.write(ve).catch(() => i.error("Sending response for canceled message failed."));
              return;
            }
          }
          let ge = A.get(L);
          if (ge !== void 0) {
            ge.cancel(), Un(b);
            return;
          } else D.add(L);
        }
        mn(T, b);
      } finally {
        Wr();
      }
    };
    async function yr(b) {
      if (pe()) return Promise.resolve();
      function L(He, Ye, Oe) {
        let Me = {
          jsonrpc: c,
          id: b.id
        };
        return He instanceof le.ResponseError ? Me.error = He.toJson() : Me.result = He === void 0 ? null : He, vr(Me, Ye, Oe), e.write(Me);
      }
      function U(He, Ye, Oe) {
        let Me = {
          jsonrpc: c,
          id: b.id,
          error: He.toJson()
        };
        return vr(Me, Ye, Oe), e.write(Me);
      }
      br(b);
      let Q = p.get(b.method),
        ge,
        Ce;
      Q && (ge = Q.type, Ce = Q.handler);
      let ve = Date.now();
      if (Ce || h) {
        let He = b.id ?? String(Date.now()),
          Ye = lo.is(ee.receiver) ? ee.receiver.createCancellationTokenSource(He) : ee.receiver.createCancellationTokenSource(b);
        b.id !== null && D.has(b.id) && Ye.cancel(), b.id !== null && A.set(He, Ye);
        try {
          let Oe;
          if (Ce) {
            if (b.params === void 0) {
              if (ge !== void 0 && ge.numberOfParams !== 0) return U(new le.ResponseError(le.ErrorCodes.InvalidParams, `Request ${b.method} defines ${ge.numberOfParams} params but received none.`), b.method, ve);
              Oe = Ce(Ye.token);
            } else if (Array.isArray(b.params)) {
              if (ge !== void 0 && ge.parameterStructures === le.ParameterStructures.byName) return U(new le.ResponseError(le.ErrorCodes.InvalidParams, `Request ${b.method} defines parameters by name but received parameters by position`), b.method, ve);
              Oe = Ce(...b.params, Ye.token);
            } else {
              if (ge !== void 0 && ge.parameterStructures === le.ParameterStructures.byPosition) return U(new le.ResponseError(le.ErrorCodes.InvalidParams, `Request ${b.method} defines parameters by position but received parameters by name`), b.method, ve);
              Oe = Ce(b.params, Ye.token);
            }
          } else h && (Oe = h(b.method, b.params, Ye.token));
          let Me = await Oe;
          await L(Me, b.method, ve);
        } catch (Oe) {
          Oe instanceof le.ResponseError ? await L(Oe, b.method, ve) : Oe && We.string(Oe.message) ? await U(new le.ResponseError(le.ErrorCodes.InternalError, `Request ${b.method} failed with message: ${Oe.message}`), b.method, ve) : await U(new le.ResponseError(le.ErrorCodes.InternalError, `Request ${b.method} failed unexpectedly without providing any details.`), b.method, ve);
        } finally {
          A.delete(He);
        }
      } else await U(new le.ResponseError(le.ErrorCodes.MethodNotFound, `Unhandled method ${b.method}`), b.method, ve);
    }
    function _r(b) {
      if (!pe()) if (b.id === null) b.error ? i.error(`Received response message without id: Error is: 
${JSON.stringify(b.error, void 0, 4)}`) : i.error("Received response message without id. No further error information provided.");else {
        let L = b.id,
          U = v.get(L);
        if (li(b, U), U !== void 0) {
          v.delete(L);
          try {
            if (b.error) {
              let Q = b.error;
              U.reject(new le.ResponseError(Q.code, Q.message, Q.data));
            } else if (b.result !== void 0) U.resolve(b.result);else throw new Error("Should never happen.");
          } catch (Q) {
            Q.message ? i.error(`Response handler '${U.method}' failed with message: ${Q.message}`) : i.error(`Response handler '${U.method}' failed unexpectedly.`);
          }
        }
      }
    }
    async function Xi(b) {
      if (pe()) return;
      let L, U;
      if (b.method === ss.type.method) {
        let Q = b.params.id;
        D.delete(Q), Un(b);
        return;
      } else {
        let Q = g.get(b.method);
        Q && (U = Q.handler, L = Q.type);
      }
      if (U || m) try {
        if (Un(b), U) {
          if (b.params === void 0) L !== void 0 && L.numberOfParams !== 0 && L.parameterStructures !== le.ParameterStructures.byName && i.error(`Notification ${b.method} defines ${L.numberOfParams} params but received none.`), await U();else if (Array.isArray(b.params)) {
            let Q = b.params;
            b.method === rs.type.method && Q.length === 2 && zc.is(Q[0]) ? await U({
              token: Q[0],
              value: Q[1]
            }) : (L !== void 0 && (L.parameterStructures === le.ParameterStructures.byName && i.error(`Notification ${b.method} defines parameters by name but received parameters by position`), L.numberOfParams !== b.params.length && i.error(`Notification ${b.method} defines ${L.numberOfParams} params but received ${Q.length} arguments`)), await U(...Q));
          } else L !== void 0 && L.parameterStructures === le.ParameterStructures.byPosition && i.error(`Notification ${b.method} defines parameters by position but received parameters by name`), await U(b.params);
        } else m && (await m(b.method, b.params));
      } catch (Q) {
        Q.message ? i.error(`Notification handler '${b.method}' failed with message: ${Q.message}`) : i.error(`Notification handler '${b.method}' failed unexpectedly.`);
      } else F.fire(b);
    }
    function ui(b) {
      if (!b) {
        i.error("Received empty message.");
        return;
      }
      i.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(b, null, 4)}`);
      let L = b;
      if (We.string(L.id) || We.number(L.id)) {
        let U = L.id,
          Q = v.get(U);
        Q && Q.reject(new Error("The received response has neither a result nor an error property."));
      }
    }
    function kt(b) {
      if (b != null) switch (E) {
        case Se.Verbose:
          return JSON.stringify(b, null, 4);
        case Se.Compact:
          return JSON.stringify(b);
        default:
          return;
      }
    }
    function Ji(b) {
      if (!(E === Se.Off || !S)) if (w === Ht.Text) {
        let L;
        (E === Se.Verbose || E === Se.Compact) && b.params && (L = `Params: ${kt(b.params)}`), S.log(`Sending request '${b.method} - (${b.id})'.`, L);
      } else yt("send-request", b);
    }
    function yn(b) {
      if (!(E === Se.Off || !S)) if (w === Ht.Text) {
        let L;
        (E === Se.Verbose || E === Se.Compact) && (b.params ? L = `Params: ${kt(b.params)}` : L = "No parameters provided."), S.log(`Sending notification '${b.method}'.`, L);
      } else yt("send-notification", b);
    }
    function vr(b, L, U) {
      if (!(E === Se.Off || !S)) if (w === Ht.Text) {
        let Q;
        (E === Se.Verbose || E === Se.Compact) && (b.error && b.error.data ? Q = `Error data: ${kt(b.error.data)}` : b.result ? Q = `Result: ${kt(b.result)}` : b.error === void 0 && (Q = "No result returned.")), S.log(`Sending response '${L} - (${b.id})'. Processing request took ${Date.now() - U}ms`, Q);
      } else yt("send-response", b);
    }
    function br(b) {
      if (!(E === Se.Off || !S)) if (w === Ht.Text) {
        let L;
        (E === Se.Verbose || E === Se.Compact) && b.params && (L = `Params: ${kt(b.params)}`), S.log(`Received request '${b.method} - (${b.id})'.`, L);
      } else yt("receive-request", b);
    }
    function Un(b) {
      if (!(E === Se.Off || !S || b.method === uo.type.method)) if (w === Ht.Text) {
        let L;
        (E === Se.Verbose || E === Se.Compact) && (b.params ? L = `Params: ${kt(b.params)}` : L = "No parameters provided."), S.log(`Received notification '${b.method}'.`, L);
      } else yt("receive-notification", b);
    }
    function li(b, L) {
      if (!(E === Se.Off || !S)) if (w === Ht.Text) {
        let U;
        if ((E === Se.Verbose || E === Se.Compact) && (b.error && b.error.data ? U = `Error data: ${kt(b.error.data)}` : b.result ? U = `Result: ${kt(b.result)}` : b.error === void 0 && (U = "No result returned.")), L) {
          let Q = b.error ? ` Request failed: ${b.error.message} (${b.error.code}).` : "";
          S.log(`Received response '${L.method} - (${b.id})' in ${Date.now() - L.timerStart}ms.${Q}`, U);
        } else S.log(`Received response ${b.id} without active response promise.`, U);
      } else yt("receive-response", b);
    }
    function yt(b, L) {
      if (!S || E === Se.Off) return;
      let U = {
        isLSPMessage: !0,
        type: b,
        message: L,
        timestamp: Date.now()
      };
      S.log(U);
    }
    function nn() {
      if (te()) throw new _i(is.Closed, "Connection is closed.");
      if (pe()) throw new _i(is.Disposed, "Connection is disposed.");
    }
    function _t() {
      if (ue()) throw new _i(is.AlreadyListening, "Connection is already listening");
    }
    function Qi() {
      if (!ue()) throw new Error("Call listen() first.");
    }
    function pt(b) {
      return b === void 0 ? null : b;
    }
    function Wn(b) {
      if (b !== null) return b;
    }
    function di(b) {
      return b != null && !Array.isArray(b) && typeof b == "object";
    }
    function zr(b, L) {
      switch (b) {
        case le.ParameterStructures.auto:
          return di(L) ? Wn(L) : [pt(L)];
        case le.ParameterStructures.byName:
          if (!di(L)) throw new Error("Received parameters by name but param is not an object literal.");
          return Wn(L);
        case le.ParameterStructures.byPosition:
          return [pt(L)];
        default:
          throw new Error(`Unknown parameter structure ${b.toString()}`);
      }
    }
    function Cr(b, L) {
      let U,
        Q = b.numberOfParams;
      switch (Q) {
        case 0:
          U = void 0;
          break;
        case 1:
          U = zr(b.parameterStructures, L[0]);
          break;
        default:
          U = [];
          for (let ge = 0; ge < L.length && ge < Q; ge++) U.push(pt(L[ge]));
          if (L.length < Q) for (let ge = L.length; ge < Q; ge++) U.push(null);
          break;
      }
      return U;
    }
    let Vt = {
      sendNotification: (b, ...L) => {
        nn();
        let U, Q;
        if (We.string(b)) {
          U = b;
          let Ce = L[0],
            ve = 0,
            He = le.ParameterStructures.auto;
          le.ParameterStructures.is(Ce) && (ve = 1, He = Ce);
          let Ye = L.length,
            Oe = Ye - ve;
          switch (Oe) {
            case 0:
              Q = void 0;
              break;
            case 1:
              Q = zr(He, L[ve]);
              break;
            default:
              if (He === le.ParameterStructures.byName) throw new Error(`Received ${Oe} parameters for 'by Name' notification parameter structure.`);
              Q = L.slice(ve, Ye).map(Me => pt(Me));
              break;
          }
        } else {
          let Ce = L;
          U = b.method, Q = Cr(b, Ce);
        }
        let ge = {
          jsonrpc: c,
          method: U,
          params: Q
        };
        return yn(ge), e.write(ge).catch(Ce => {
          throw i.error("Sending notification failed."), Ce;
        });
      },
      onNotification: (b, L) => {
        nn();
        let U;
        return We.func(b) ? m = b : L && (We.string(b) ? (U = b, g.set(b, {
          type: void 0,
          handler: L
        })) : (U = b.method, g.set(b.method, {
          type: b,
          handler: L
        }))), {
          dispose: () => {
            U !== void 0 ? g.get(U)?.handler === L && g.delete(U) : m === b && (m = void 0);
          }
        };
      },
      onProgress: (b, L, U) => {
        if (y.has(L)) throw new Error(`Progress handler for token ${L} already registered`);
        return y.set(L, U), {
          dispose: () => {
            y.get(L) === U && y.delete(L);
          }
        };
      },
      sendProgress: (b, L, U) => Vt.sendNotification(rs.type, {
        token: L,
        value: U
      }),
      onUnhandledProgress: $.event,
      sendRequest: (b, ...L) => {
        nn(), Qi();
        function U(Me, vt) {
          let qt = ee.sender.sendCancellation(Me, vt);
          qt === void 0 ? i.log(`Received no promise from cancellation strategy when cancelling id ${vt}`) : qt.catch(() => {
            i.log(`Sending cancellation messages for id ${vt} failed.`);
          });
        }
        let Q, ge, Ce;
        if (We.string(b)) {
          Q = b;
          let Me = L[0],
            vt = L[L.length - 1],
            qt = 0,
            zn = le.ParameterStructures.auto;
          le.ParameterStructures.is(Me) && (qt = 1, zn = Me);
          let $t = L.length;
          Wc.CancellationToken.is(vt) && ($t = $t - 1, Ce = vt);
          let Mt = $t - qt;
          switch (Mt) {
            case 0:
              ge = void 0;
              break;
            case 1:
              ge = zr(zn, L[qt]);
              break;
            default:
              if (zn === le.ParameterStructures.byName) throw new Error(`Received ${Mt} parameters for 'by Name' request parameter structure.`);
              ge = L.slice(qt, $t).map(fi => pt(fi));
              break;
          }
        } else {
          let Me = L;
          Q = b.method, ge = Cr(b, Me);
          let vt = b.numberOfParams;
          Ce = Wc.CancellationToken.is(Me[vt]) ? Me[vt] : void 0;
        }
        let ve = s++,
          He,
          Ye = !1;
        Ce !== void 0 && (Ce.isCancellationRequested ? Ye = !0 : He = Ce.onCancellationRequested(() => {
          U(Vt, ve);
        }));
        let Oe = {
          jsonrpc: c,
          id: ve,
          method: Q,
          params: ge
        };
        return Ji(Oe), typeof ee.sender.enableCancellation == "function" && ee.sender.enableCancellation(Oe), new Promise(async (Me, vt) => {
          let qt = Mt => {
              Me(Mt), ee.sender.cleanup(ve), He?.dispose();
            },
            zn = Mt => {
              vt(Mt), ee.sender.cleanup(ve), He?.dispose();
            },
            $t = {
              method: Q,
              timerStart: Date.now(),
              resolve: qt,
              reject: zn
            };
          try {
            v.set(ve, $t), await e.write(Oe), Ye && U(Vt, ve);
          } catch (Mt) {
            throw v.delete(ve), $t.reject(new le.ResponseError(le.ErrorCodes.MessageWriteError, Mt.message ? Mt.message : "Unknown reason")), i.error("Sending request failed."), Mt;
          }
        });
      },
      onRequest: (b, L) => {
        nn();
        let U = null;
        return Bc.is(b) ? (U = void 0, h = b) : We.string(b) ? (U = null, L !== void 0 && (U = b, p.set(b, {
          handler: L,
          type: void 0
        }))) : L !== void 0 && (U = b.method, p.set(b.method, {
          type: b,
          handler: L
        })), {
          dispose: () => {
            U !== null && (U !== void 0 ? p.get(U)?.handler === L && p.delete(U) : h === b && (h = void 0));
          }
        };
      },
      hasPendingResponse: () => v.size > 0,
      trace: async (b, L, U) => {
        let Q = !1,
          ge = Ht.Text;
        U !== void 0 && (We.boolean(U) ? Q = U : (Q = U.sendNotification || !1, ge = U.traceFormat || Ht.Text)), E = b, w = ge, E === Se.Off ? S = void 0 : S = L, Q && !te() && !pe() && (await Vt.sendNotification(Vc.type, {
          value: Se.toString(b)
        }));
      },
      onError: H.event,
      onClose: O.event,
      onUnhandledNotification: F.event,
      onDispose: K.event,
      end: () => {
        e.end();
      },
      dispose: () => {
        if (pe()) return;
        x = rn.Disposed, K.fire(void 0);
        let b = new le.ResponseError(le.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
        for (let L of v.values()) L.reject(b);
        v = new Map(), A = new Map(), D = new Set(), T = new Sp.LinkedMap(), We.func(e.dispose) && e.dispose(), We.func(n.dispose) && n.dispose();
      },
      listen: () => {
        nn(), _t(), x = rn.Listening, n.listen(mr);
      },
      inspect: () => {
        (0, wp.default)().console.log("inspect");
      }
    };
    return Vt.onNotification(uo.type, b => {
      if (E === Se.Off || !S) return;
      let L = E === Se.Verbose || E === Se.Compact;
      S.log(b.message, L ? b.verbose : void 0);
    }), Vt.onNotification(rs.type, async b => {
      let L = y.get(b.token);
      L ? await L(b.value) : $.fire(b);
    }), Vt;
  }
});