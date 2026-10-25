var Hu = B(Ve => {
  "use strict";

  var xg = Ve && Ve.__createBinding || (Object.create ? (function (e, t, n, r) {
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
    Tg = Ve && Ve.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    kg = Ve && Ve.__importStar || (function () {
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
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && xg(n, t, r[i]);
        return Tg(n, t), n;
      };
    })(),
    Og = Ve && Ve.__importDefault || function (e) {
      return e && e.__esModule ? e : {
        default: e
      };
    };
  Object.defineProperty(Ve, "__esModule", {
    value: !0
  });
  Ve.ReadableStreamMessageReader = Ve.AbstractMessageReader = Ve.MessageReader = void 0;
  var Fs = Og(Jt()),
    Nn = kg(kn()),
    Ls = On(),
    Rg = Is(),
    Uu;
  (function (e) {
    function t(n) {
      let r = n;
      return r && Nn.func(r.listen) && Nn.func(r.dispose) && Nn.func(r.onError) && Nn.func(r.onClose) && Nn.func(r.onPartialMessage);
    }
    e.is = t;
  })(Uu || (Ve.MessageReader = Uu = {}));
  var ri = class {
    errorEmitter;
    closeEmitter;
    partialMessageEmitter;
    constructor() {
      this.errorEmitter = new Ls.Emitter(), this.closeEmitter = new Ls.Emitter(), this.partialMessageEmitter = new Ls.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose(), this.closeEmitter.dispose(), this.partialMessageEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(t) {
      this.errorEmitter.fire(this.asError(t));
    }
    get onClose() {
      return this.closeEmitter.event;
    }
    fireClose() {
      this.closeEmitter.fire(void 0);
    }
    get onPartialMessage() {
      return this.partialMessageEmitter.event;
    }
    firePartialMessage(t) {
      this.partialMessageEmitter.fire(t);
    }
    asError(t) {
      return t instanceof Error ? t : new Error(`Reader received error. Reason: ${Nn.string(t.message) ? t.message : "unknown"}`);
    }
  };
  Ve.AbstractMessageReader = ri;
  var $s;
  (function (e) {
    function t(n) {
      let r,
        i,
        o,
        s = new Map(),
        a,
        p = new Map();
      if (n === void 0 || typeof n == "string") r = n ?? "utf-8";else {
        if (r = n.charset ?? "utf-8", n.contentDecoder !== void 0 && (o = n.contentDecoder, s.set(o.name, o)), n.contentDecoders !== void 0) for (let c of n.contentDecoders) s.set(c.name, c);
        if (n.contentTypeDecoder !== void 0 && (a = n.contentTypeDecoder, p.set(a.name, a)), n.contentTypeDecoders !== void 0) for (let c of n.contentTypeDecoders) p.set(c.name, c);
      }
      return a === void 0 && (a = (0, Fs.default)().applicationJson.decoder, p.set(a.name, a)), {
        charset: r,
        contentDecoder: o,
        contentDecoders: s,
        contentTypeDecoder: a,
        contentTypeDecoders: p
      };
    }
    e.fromOptions = t;
  })($s || ($s = {}));
  var Vs = class extends ri {
    readable;
    options;
    callback;
    nextMessageLength;
    messageToken;
    buffer;
    partialMessageTimer;
    _partialMessageTimeout;
    readSemaphore;
    constructor(t, n) {
      super(), this.readable = t, this.options = $s.fromOptions(n), this.buffer = (0, Fs.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new Rg.Semaphore(1);
    }
    set partialMessageTimeout(t) {
      this._partialMessageTimeout = t;
    }
    get partialMessageTimeout() {
      return this._partialMessageTimeout;
    }
    listen(t) {
      this.nextMessageLength = -1, this.messageToken = 0, this.partialMessageTimer = void 0, this.callback = t;
      let n = this.readable.onData(r => {
        this.onData(r);
      });
      return this.readable.onError(r => this.fireError(r)), this.readable.onClose(() => this.fireClose()), n;
    }
    onData(t) {
      try {
        for (this.buffer.append(t);;) {
          if (this.nextMessageLength === -1) {
            let r = this.buffer.tryReadHeaders(!0);
            if (!r) return;
            let i = r.get("content-length");
            if (!i) {
              this.fireError(new Error(`Header must provide a Content-Length property.
${JSON.stringify(Object.fromEntries(r))}`));
              return;
            }
            let o = parseInt(i);
            if (isNaN(o)) {
              this.fireError(new Error(`Content-Length value must be a number. Got ${i}`));
              return;
            }
            this.nextMessageLength = o;
          }
          let n = this.buffer.tryReadBody(this.nextMessageLength);
          if (n === void 0) {
            this.setPartialMessageTimer();
            return;
          }
          this.clearPartialMessageTimer(), this.nextMessageLength = -1, this.readSemaphore.lock(async () => {
            let r = this.options.contentDecoder !== void 0 ? await this.options.contentDecoder.decode(n) : n,
              i = await this.options.contentTypeDecoder.decode(r, this.options);
            this.callback(i);
          }).catch(r => {
            this.fireError(r);
          });
        }
      } catch (n) {
        this.fireError(n);
      }
    }
    clearPartialMessageTimer() {
      this.partialMessageTimer && (this.partialMessageTimer.dispose(), this.partialMessageTimer = void 0);
    }
    setPartialMessageTimer() {
      this.clearPartialMessageTimer(), !(this._partialMessageTimeout <= 0) && (this.partialMessageTimer = (0, Fs.default)().timer.setTimeout((t, n) => {
        this.partialMessageTimer = void 0, t === this.messageToken && (this.firePartialMessage({
          messageToken: t,
          waitingTime: n
        }), this.setPartialMessageTimer());
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout));
    }
  };
  Ve.ReadableStreamMessageReader = Vs;
});
var Xu = B(We => {
  "use strict";

  var Mg = We && We.__createBinding || (Object.create ? (function (e, t, n, r) {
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
    Ng = We && We.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    Cg = We && We.__importStar || (function () {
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
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && Mg(n, t, r[i]);
        return Ng(n, t), n;
      };
    })(),
    jg = We && We.__importDefault || function (e) {
      return e && e.__esModule ? e : {
        default: e
      };
    };
  Object.defineProperty(We, "__esModule", {
    value: !0
  });
  We.WriteableStreamMessageWriter = We.AbstractMessageWriter = We.MessageWriter = void 0;
  var Bu = jg(Jt()),
    br = Cg(kn()),
    Eg = Is(),
    zu = On(),
    Ag = "Content-Length: ",
    Ju = `\r
`,
    Gu;
  (function (e) {
    function t(n) {
      let r = n;
      return r && br.func(r.dispose) && br.func(r.onClose) && br.func(r.onError) && br.func(r.write);
    }
    e.is = t;
  })(Gu || (We.MessageWriter = Gu = {}));
  var ii = class {
    errorEmitter;
    closeEmitter;
    constructor() {
      this.errorEmitter = new zu.Emitter(), this.closeEmitter = new zu.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose(), this.closeEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(t, n, r) {
      this.errorEmitter.fire([this.asError(t), n, r]);
    }
    get onClose() {
      return this.closeEmitter.event;
    }
    fireClose() {
      this.closeEmitter.fire(void 0);
    }
    asError(t) {
      return t instanceof Error ? t : new Error(`Writer received error. Reason: ${br.string(t.message) ? t.message : "unknown"}`);
    }
  };
  We.AbstractMessageWriter = ii;
  var Ws;
  (function (e) {
    function t(n) {
      return n === void 0 || typeof n == "string" ? {
        charset: n ?? "utf-8",
        contentTypeEncoder: (0, Bu.default)().applicationJson.encoder
      } : {
        charset: n.charset ?? "utf-8",
        contentEncoder: n.contentEncoder,
        contentTypeEncoder: n.contentTypeEncoder ?? (0, Bu.default)().applicationJson.encoder
      };
    }
    e.fromOptions = t;
  })(Ws || (Ws = {}));
  var Us = class extends ii {
    writable;
    options;
    errorCount;
    writeSemaphore;
    constructor(t, n) {
      super(), this.writable = t, this.options = Ws.fromOptions(n), this.errorCount = 0, this.writeSemaphore = new Eg.Semaphore(1), this.writable.onError(r => this.fireError(r)), this.writable.onClose(() => this.fireClose());
    }
    async write(t) {
      return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(t, this.options).then(r => this.options.contentEncoder !== void 0 ? this.options.contentEncoder.encode(r) : r).then(r => {
        let i = [];
        return i.push(Ag, r.byteLength.toString(), Ju), i.push(Ju), this.doWrite(t, i, r);
      }, r => {
        throw this.fireError(r), r;
      }));
    }
    async doWrite(t, n, r) {
      try {
        return await this.writable.write(n.join(""), "ascii"), this.writable.write(r);
      } catch (i) {
        return this.handleError(i, t), Promise.reject(i);
      }
    }
    handleError(t, n) {
      this.errorCount++, this.fireError(t, n, this.errorCount);
    }
    end() {
      this.writable.end();
    }
  };
  We.WriteableStreamMessageWriter = Us;
});
var Zu = B(oi => {
  "use strict";

  Object.defineProperty(oi, "__esModule", {
    value: !0
  });
  oi.AbstractMessageBuffer = void 0;
  var qg = 13,
    Ig = 10,
    Lg = `\r
`,
    Hs = class {
      _encoding;
      _chunks;
      _totalLength;
      constructor(t = "utf-8") {
        this._encoding = t, this._chunks = [], this._totalLength = 0;
      }
      get encoding() {
        return this._encoding;
      }
      append(t) {
        let n = typeof t == "string" ? this.fromString(t, this._encoding) : t;
        this._chunks.push(n), this._totalLength += n.byteLength;
      }
      tryReadHeaders(t = !1) {
        if (this._chunks.length === 0) return;
        let n = 0,
          r = 0,
          i = 0,
          o = 0;
        e: for (; r < this._chunks.length;) {
          let c = this._chunks[r];
          for (i = 0; i < c.length;) {
            switch (c[i]) {
              case qg:
                switch (n) {
                  case 0:
                    n = 1;
                    break;
                  case 2:
                    n = 3;
                    break;
                  default:
                    n = 0;
                }
                break;
              case Ig:
                switch (n) {
                  case 1:
                    n = 2;
                    break;
                  case 3:
                    n = 4, i++;
                    break e;
                  default:
                    n = 0;
                }
                break;
              default:
                n = 0;
            }
            i++;
          }
          o += c.byteLength, r++;
        }
        if (n !== 4) return;
        let s = this._read(o + i),
          a = new Map(),
          p = this.toString(s, "ascii").split(Lg);
        if (p.length < 2) return a;
        for (let c = 0; c < p.length - 2; c++) {
          let l = p[c],
            x = l.indexOf(":");
          if (x === -1) throw new Error(`Message header must separate key and value using ':'
${l}`);
          let f = l.substr(0, x),
            _ = l.substr(x + 1).trim();
          a.set(t ? f.toLowerCase() : f, _);
        }
        return a;
      }
      tryReadBody(t) {
        if (!(this._totalLength < t)) return this._read(t);
      }
      get numberOfBytes() {
        return this._totalLength;
      }
      _read(t) {
        if (t === 0) return this.emptyBuffer();
        if (t > this._totalLength) throw new Error("Cannot read so many bytes!");
        if (this._chunks[0].byteLength === t) {
          let o = this._chunks[0];
          return this._chunks.shift(), this._totalLength -= t, this.asNative(o);
        }
        if (this._chunks[0].byteLength > t) {
          let o = this._chunks[0],
            s = this.asNative(o, t);
          return this._chunks[0] = o.slice(t), this._totalLength -= t, s;
        }
        let n = this.allocNative(t),
          r = 0,
          i = 0;
        for (; t > 0;) {
          let o = this._chunks[i];
          if (o.byteLength > t) {
            let s = o.slice(0, t);
            n.set(s, r), r += t, this._chunks[i] = o.slice(t), this._totalLength -= t, t -= t;
          } else n.set(o, r), r += o.byteLength, this._chunks.shift(), this._totalLength -= o.byteLength, t -= o.byteLength;
        }
        return n;
      }
    };
  oi.AbstractMessageBuffer = Hs;
});