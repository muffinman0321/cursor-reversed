var Mp = ne(ct => {
  "use strict";

  var m2 = ct && ct.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    f2 = ct && ct.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    g2 = ct && ct.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && m2(n, e, i[r]);
        return f2(n, e), n;
      };
    })(),
    b2 = ct && ct.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(ct, "__esModule", {
    value: !0
  });
  ct.ReadableStreamMessageReader = ct.AbstractMessageReader = ct.MessageReader = void 0;
  var Oc = b2(Hn()),
    Yi = g2(Vi()),
    Pc = Gi(),
    w2 = Ic(),
    Ep;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Yi.func(i.listen) && Yi.func(i.dispose) && Yi.func(i.onError) && Yi.func(i.onClose) && Yi.func(i.onPartialMessage);
    }
    t.is = e;
  })(Ep || (ct.MessageReader = Ep = {}));
  var ga = class {
    errorEmitter;
    closeEmitter;
    partialMessageEmitter;
    constructor() {
      this.errorEmitter = new Pc.Emitter(), this.closeEmitter = new Pc.Emitter(), this.partialMessageEmitter = new Pc.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose(), this.closeEmitter.dispose(), this.partialMessageEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(e) {
      this.errorEmitter.fire(this.asError(e));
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
    firePartialMessage(e) {
      this.partialMessageEmitter.fire(e);
    }
    asError(e) {
      return e instanceof Error ? e : new Error(`Reader received error. Reason: ${Yi.string(e.message) ? e.message : "unknown"}`);
    }
  };
  ct.AbstractMessageReader = ga;
  var zc;
  (function (t) {
    function e(n) {
      let i,
        r,
        s,
        a = new Map(),
        l,
        o = new Map();
      if (n === void 0 || typeof n == "string") i = n ?? "utf-8";else {
        if (i = n.charset ?? "utf-8", n.contentDecoder !== void 0 && (s = n.contentDecoder, a.set(s.name, s)), n.contentDecoders !== void 0) for (let c of n.contentDecoders) a.set(c.name, c);
        if (n.contentTypeDecoder !== void 0 && (l = n.contentTypeDecoder, o.set(l.name, l)), n.contentTypeDecoders !== void 0) for (let c of n.contentTypeDecoders) o.set(c.name, c);
      }
      return l === void 0 && (l = (0, Oc.default)().applicationJson.decoder, o.set(l.name, l)), {
        charset: i,
        contentDecoder: s,
        contentDecoders: a,
        contentTypeDecoder: l,
        contentTypeDecoders: o
      };
    }
    t.fromOptions = e;
  })(zc || (zc = {}));
  var Nc = class extends ga {
    readable;
    options;
    callback;
    nextMessageLength;
    messageToken;
    buffer;
    partialMessageTimer;
    _partialMessageTimeout;
    readSemaphore;
    constructor(e, n) {
      super(), this.readable = e, this.options = zc.fromOptions(n), this.buffer = (0, Oc.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new w2.Semaphore(1);
    }
    set partialMessageTimeout(e) {
      this._partialMessageTimeout = e;
    }
    get partialMessageTimeout() {
      return this._partialMessageTimeout;
    }
    listen(e) {
      this.nextMessageLength = -1, this.messageToken = 0, this.partialMessageTimer = void 0, this.callback = e;
      let n = this.readable.onData(i => {
        this.onData(i);
      });
      return this.readable.onError(i => this.fireError(i)), this.readable.onClose(() => this.fireClose()), n;
    }
    onData(e) {
      try {
        for (this.buffer.append(e);;) {
          if (this.nextMessageLength === -1) {
            let i = this.buffer.tryReadHeaders(!0);
            if (!i) return;
            let r = i.get("content-length");
            if (!r) {
              this.fireError(new Error(`Header must provide a Content-Length property.
${JSON.stringify(Object.fromEntries(i))}`));
              return;
            }
            let s = parseInt(r);
            if (isNaN(s)) {
              this.fireError(new Error(`Content-Length value must be a number. Got ${r}`));
              return;
            }
            this.nextMessageLength = s;
          }
          let n = this.buffer.tryReadBody(this.nextMessageLength);
          if (n === void 0) {
            this.setPartialMessageTimer();
            return;
          }
          this.clearPartialMessageTimer(), this.nextMessageLength = -1, this.readSemaphore.lock(async () => {
            let i = this.options.contentDecoder !== void 0 ? await this.options.contentDecoder.decode(n) : n,
              r = await this.options.contentTypeDecoder.decode(i, this.options);
            this.callback(r);
          }).catch(i => {
            this.fireError(i);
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
      this.clearPartialMessageTimer(), !(this._partialMessageTimeout <= 0) && (this.partialMessageTimer = (0, Oc.default)().timer.setTimeout((e, n) => {
        this.partialMessageTimer = void 0, e === this.messageToken && (this.firePartialMessage({
          messageToken: e,
          waitingTime: n
        }), this.setPartialMessageTimer());
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout));
    }
  };
  ct.ReadableStreamMessageReader = Nc;
});
var Pp = ne(ht => {
  "use strict";

  var _2 = ht && ht.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    v2 = ht && ht.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    S2 = ht && ht.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && _2(n, e, i[r]);
        return v2(n, e), n;
      };
    })(),
    y2 = ht && ht.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(ht, "__esModule", {
    value: !0
  });
  ht.WriteableStreamMessageWriter = ht.AbstractMessageWriter = ht.MessageWriter = void 0;
  var Tp = y2(Hn()),
    is = S2(Vi()),
    F2 = Ic(),
    Dp = Gi(),
    C2 = "Content-Length: ",
    Rp = `\r
`,
    Ip;
  (function (t) {
    function e(n) {
      let i = n;
      return i && is.func(i.dispose) && is.func(i.onClose) && is.func(i.onError) && is.func(i.write);
    }
    t.is = e;
  })(Ip || (ht.MessageWriter = Ip = {}));
  var ba = class {
    errorEmitter;
    closeEmitter;
    constructor() {
      this.errorEmitter = new Dp.Emitter(), this.closeEmitter = new Dp.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose(), this.closeEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(e, n, i) {
      this.errorEmitter.fire([this.asError(e), n, i]);
    }
    get onClose() {
      return this.closeEmitter.event;
    }
    fireClose() {
      this.closeEmitter.fire(void 0);
    }
    asError(e) {
      return e instanceof Error ? e : new Error(`Writer received error. Reason: ${is.string(e.message) ? e.message : "unknown"}`);
    }
  };
  ht.AbstractMessageWriter = ba;
  var Lc;
  (function (t) {
    function e(n) {
      return n === void 0 || typeof n == "string" ? {
        charset: n ?? "utf-8",
        contentTypeEncoder: (0, Tp.default)().applicationJson.encoder
      } : {
        charset: n.charset ?? "utf-8",
        contentEncoder: n.contentEncoder,
        contentTypeEncoder: n.contentTypeEncoder ?? (0, Tp.default)().applicationJson.encoder
      };
    }
    t.fromOptions = e;
  })(Lc || (Lc = {}));
  var Wc = class extends ba {
    writable;
    options;
    errorCount;
    writeSemaphore;
    constructor(e, n) {
      super(), this.writable = e, this.options = Lc.fromOptions(n), this.errorCount = 0, this.writeSemaphore = new F2.Semaphore(1), this.writable.onError(i => this.fireError(i)), this.writable.onClose(() => this.fireClose());
    }
    async write(e) {
      return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(e, this.options).then(i => this.options.contentEncoder !== void 0 ? this.options.contentEncoder.encode(i) : i).then(i => {
        let r = [];
        return r.push(C2, i.byteLength.toString(), Rp), r.push(Rp), this.doWrite(e, r, i);
      }, i => {
        throw this.fireError(i), i;
      }));
    }
    async doWrite(e, n, i) {
      try {
        return await this.writable.write(n.join(""), "ascii"), this.writable.write(i);
      } catch (r) {
        return this.handleError(r, e), Promise.reject(r);
      }
    }
    handleError(e, n) {
      this.errorCount++, this.fireError(e, n, this.errorCount);
    }
    end() {
      this.writable.end();
    }
  };
  ht.WriteableStreamMessageWriter = Wc;
});
var Op = ne(wa => {
  "use strict";

  Object.defineProperty(wa, "__esModule", {
    value: !0
  });
  wa.AbstractMessageBuffer = void 0;
  var A2 = 13,
    x2 = 10,
    k2 = `\r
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
        let n = typeof e == "string" ? this.fromString(e, this._encoding) : e;
        this._chunks.push(n), this._totalLength += n.byteLength;
      }
      tryReadHeaders(e = !1) {
        if (this._chunks.length === 0) return;
        let n = 0,
          i = 0,
          r = 0,
          s = 0;
        e: for (; i < this._chunks.length;) {
          let c = this._chunks[i];
          for (r = 0; r < c.length;) {
            switch (c[r]) {
              case A2:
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
              case x2:
                switch (n) {
                  case 1:
                    n = 2;
                    break;
                  case 3:
                    n = 4, r++;
                    break e;
                  default:
                    n = 0;
                }
                break;
              default:
                n = 0;
            }
            r++;
          }
          s += c.byteLength, i++;
        }
        if (n !== 4) return;
        let a = this._read(s + r),
          l = new Map(),
          o = this.toString(a, "ascii").split(k2);
        if (o.length < 2) return l;
        for (let c = 0; c < o.length - 2; c++) {
          let h = o[c],
            d = h.indexOf(":");
          if (d === -1) throw new Error(`Message header must separate key and value using ':'
${h}`);
          let u = h.substr(0, d),
            b = h.substr(d + 1).trim();
          l.set(e ? u.toLowerCase() : u, b);
        }
        return l;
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
            a = this.asNative(s, e);
          return this._chunks[0] = s.slice(e), this._totalLength -= e, a;
        }
        let n = this.allocNative(e),
          i = 0,
          r = 0;
        for (; e > 0;) {
          let s = this._chunks[r];
          if (s.byteLength > e) {
            let a = s.slice(0, e);
            n.set(a, i), i += e, this._chunks[r] = s.slice(e), this._totalLength -= e, e -= e;
          } else n.set(s, i), i += s.byteLength, this._chunks.shift(), this._totalLength -= s.byteLength, e -= s.byteLength;
        }
        return n;
      }
    };
  wa.AbstractMessageBuffer = Uc;
});