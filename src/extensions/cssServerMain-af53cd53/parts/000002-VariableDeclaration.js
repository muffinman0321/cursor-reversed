var Up = $(et => {
  "use strict";

  var dw = et && et.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    hw = et && et.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    pw = et && et.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && dw(n, e, i[r]);
        return hw(n, e), n;
      };
    })(),
    uw = et && et.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(et, "__esModule", {
    value: !0
  });
  et.ReadableStreamMessageReader = et.AbstractMessageReader = et.MessageReader = void 0;
  var pc = uw(Dn()),
    ki = pw(Ci()),
    hc = xi(),
    mw = dc(),
    $p;
  (function (t) {
    function e(n) {
      let i = n;
      return i && ki.func(i.listen) && ki.func(i.dispose) && ki.func(i.onError) && ki.func(i.onClose) && ki.func(i.onPartialMessage);
    }
    t.is = e;
  })($p || (et.MessageReader = $p = {}));
  var Ws = class {
    errorEmitter;
    closeEmitter;
    partialMessageEmitter;
    constructor() {
      this.errorEmitter = new hc.Emitter(), this.closeEmitter = new hc.Emitter(), this.partialMessageEmitter = new hc.Emitter();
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
      return e instanceof Error ? e : new Error(`Reader received error. Reason: ${ki.string(e.message) ? e.message : "unknown"}`);
    }
  };
  et.AbstractMessageReader = Ws;
  var uc;
  (function (t) {
    function e(n) {
      let i,
        r,
        s,
        a = new Map(),
        o,
        l = new Map();
      if (n === void 0 || typeof n == "string") i = n ?? "utf-8";else {
        if (i = n.charset ?? "utf-8", n.contentDecoder !== void 0 && (s = n.contentDecoder, a.set(s.name, s)), n.contentDecoders !== void 0) for (let c of n.contentDecoders) a.set(c.name, c);
        if (n.contentTypeDecoder !== void 0 && (o = n.contentTypeDecoder, l.set(o.name, o)), n.contentTypeDecoders !== void 0) for (let c of n.contentTypeDecoders) l.set(c.name, c);
      }
      return o === void 0 && (o = (0, pc.default)().applicationJson.decoder, l.set(o.name, o)), {
        charset: i,
        contentDecoder: s,
        contentDecoders: a,
        contentTypeDecoder: o,
        contentTypeDecoders: l
      };
    }
    t.fromOptions = e;
  })(uc || (uc = {}));
  var mc = class extends Ws {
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
      super(), this.readable = e, this.options = uc.fromOptions(n), this.buffer = (0, pc.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new mw.Semaphore(1);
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
      this.clearPartialMessageTimer(), !(this._partialMessageTimeout <= 0) && (this.partialMessageTimer = (0, pc.default)().timer.setTimeout((e, n) => {
        this.partialMessageTimer = void 0, e === this.messageToken && (this.firePartialMessage({
          messageToken: e,
          waitingTime: n
        }), this.setPartialMessageTimer());
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout));
    }
  };
  et.ReadableStreamMessageReader = mc;
});
var Kp = $(tt => {
  "use strict";

  var fw = tt && tt.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    bw = tt && tt.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    gw = tt && tt.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && fw(n, e, i[r]);
        return bw(n, e), n;
      };
    })(),
    ww = tt && tt.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(tt, "__esModule", {
    value: !0
  });
  tt.WriteableStreamMessageWriter = tt.AbstractMessageWriter = tt.MessageWriter = void 0;
  var Bp = ww(Dn()),
    Wr = gw(Ci()),
    _w = dc(),
    Vp = xi(),
    Sw = "Content-Length: ",
    Hp = `\r
`,
    Gp;
  (function (t) {
    function e(n) {
      let i = n;
      return i && Wr.func(i.dispose) && Wr.func(i.onClose) && Wr.func(i.onError) && Wr.func(i.write);
    }
    t.is = e;
  })(Gp || (tt.MessageWriter = Gp = {}));
  var Ls = class {
    errorEmitter;
    closeEmitter;
    constructor() {
      this.errorEmitter = new Vp.Emitter(), this.closeEmitter = new Vp.Emitter();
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
      return e instanceof Error ? e : new Error(`Writer received error. Reason: ${Wr.string(e.message) ? e.message : "unknown"}`);
    }
  };
  tt.AbstractMessageWriter = Ls;
  var fc;
  (function (t) {
    function e(n) {
      return n === void 0 || typeof n == "string" ? {
        charset: n ?? "utf-8",
        contentTypeEncoder: (0, Bp.default)().applicationJson.encoder
      } : {
        charset: n.charset ?? "utf-8",
        contentEncoder: n.contentEncoder,
        contentTypeEncoder: n.contentTypeEncoder ?? (0, Bp.default)().applicationJson.encoder
      };
    }
    t.fromOptions = e;
  })(fc || (fc = {}));
  var bc = class extends Ls {
    writable;
    options;
    errorCount;
    writeSemaphore;
    constructor(e, n) {
      super(), this.writable = e, this.options = fc.fromOptions(n), this.errorCount = 0, this.writeSemaphore = new _w.Semaphore(1), this.writable.onError(i => this.fireError(i)), this.writable.onClose(() => this.fireClose());
    }
    async write(e) {
      return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(e, this.options).then(i => this.options.contentEncoder !== void 0 ? this.options.contentEncoder.encode(i) : i).then(i => {
        let r = [];
        return r.push(Sw, i.byteLength.toString(), Hp), r.push(Hp), this.doWrite(e, r, i);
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
  tt.WriteableStreamMessageWriter = bc;
});
var Jp = $(qs => {
  "use strict";

  Object.defineProperty(qs, "__esModule", {
    value: !0
  });
  qs.AbstractMessageBuffer = void 0;
  var yw = 13,
    vw = 10,
    Fw = `\r
`,
    gc = class {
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
              case yw:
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
              case vw:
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
          o = new Map(),
          l = this.toString(a, "ascii").split(Fw);
        if (l.length < 2) return o;
        for (let c = 0; c < l.length - 2; c++) {
          let h = l[c],
            m = h.indexOf(":");
          if (m === -1) throw new Error(`Message header must separate key and value using ':'
${h}`);
          let w = h.substr(0, m),
            y = h.substr(m + 1).trim();
          o.set(e ? w.toLowerCase() : w, y);
        }
        return o;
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
  qs.AbstractMessageBuffer = gc;
});