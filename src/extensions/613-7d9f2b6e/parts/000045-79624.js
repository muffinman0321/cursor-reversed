79624(A) {
    "use strict";

    A.exports = {
      getEncoding: function (A) {
        if (!A) return "failure";
        switch (A.trim().toLowerCase()) {
          case "unicode-1-1-utf-8":
          case "unicode11utf8":
          case "unicode20utf8":
          case "utf-8":
          case "utf8":
          case "x-unicode20utf8":
            return "UTF-8";
          case "866":
          case "cp866":
          case "csibm866":
          case "ibm866":
            return "IBM866";
          case "csisolatin2":
          case "iso-8859-2":
          case "iso-ir-101":
          case "iso8859-2":
          case "iso88592":
          case "iso_8859-2":
          case "iso_8859-2:1987":
          case "l2":
          case "latin2":
            return "ISO-8859-2";
          case "csisolatin3":
          case "iso-8859-3":
          case "iso-ir-109":
          case "iso8859-3":
          case "iso88593":
          case "iso_8859-3":
          case "iso_8859-3:1988":
          case "l3":
          case "latin3":
            return "ISO-8859-3";
          case "csisolatin4":
          case "iso-8859-4":
          case "iso-ir-110":
          case "iso8859-4":
          case "iso88594":
          case "iso_8859-4":
          case "iso_8859-4:1988":
          case "l4":
          case "latin4":
            return "ISO-8859-4";
          case "csisolatincyrillic":
          case "cyrillic":
          case "iso-8859-5":
          case "iso-ir-144":
          case "iso8859-5":
          case "iso88595":
          case "iso_8859-5":
          case "iso_8859-5:1988":
            return "ISO-8859-5";
          case "arabic":
          case "asmo-708":
          case "csiso88596e":
          case "csiso88596i":
          case "csisolatinarabic":
          case "ecma-114":
          case "iso-8859-6":
          case "iso-8859-6-e":
          case "iso-8859-6-i":
          case "iso-ir-127":
          case "iso8859-6":
          case "iso88596":
          case "iso_8859-6":
          case "iso_8859-6:1987":
            return "ISO-8859-6";
          case "csisolatingreek":
          case "ecma-118":
          case "elot_928":
          case "greek":
          case "greek8":
          case "iso-8859-7":
          case "iso-ir-126":
          case "iso8859-7":
          case "iso88597":
          case "iso_8859-7":
          case "iso_8859-7:1987":
          case "sun_eu_greek":
            return "ISO-8859-7";
          case "csiso88598e":
          case "csisolatinhebrew":
          case "hebrew":
          case "iso-8859-8":
          case "iso-8859-8-e":
          case "iso-ir-138":
          case "iso8859-8":
          case "iso88598":
          case "iso_8859-8":
          case "iso_8859-8:1988":
          case "visual":
            return "ISO-8859-8";
          case "csiso88598i":
          case "iso-8859-8-i":
          case "logical":
            return "ISO-8859-8-I";
          case "csisolatin6":
          case "iso-8859-10":
          case "iso-ir-157":
          case "iso8859-10":
          case "iso885910":
          case "l6":
          case "latin6":
            return "ISO-8859-10";
          case "iso-8859-13":
          case "iso8859-13":
          case "iso885913":
            return "ISO-8859-13";
          case "iso-8859-14":
          case "iso8859-14":
          case "iso885914":
            return "ISO-8859-14";
          case "csisolatin9":
          case "iso-8859-15":
          case "iso8859-15":
          case "iso885915":
          case "iso_8859-15":
          case "l9":
            return "ISO-8859-15";
          case "iso-8859-16":
            return "ISO-8859-16";
          case "cskoi8r":
          case "koi":
          case "koi8":
          case "koi8-r":
          case "koi8_r":
            return "KOI8-R";
          case "koi8-ru":
          case "koi8-u":
            return "KOI8-U";
          case "csmacintosh":
          case "mac":
          case "macintosh":
          case "x-mac-roman":
            return "macintosh";
          case "iso-8859-11":
          case "iso8859-11":
          case "iso885911":
          case "tis-620":
          case "windows-874":
            return "windows-874";
          case "cp1250":
          case "windows-1250":
          case "x-cp1250":
            return "windows-1250";
          case "cp1251":
          case "windows-1251":
          case "x-cp1251":
            return "windows-1251";
          case "ansi_x3.4-1968":
          case "ascii":
          case "cp1252":
          case "cp819":
          case "csisolatin1":
          case "ibm819":
          case "iso-8859-1":
          case "iso-ir-100":
          case "iso8859-1":
          case "iso88591":
          case "iso_8859-1":
          case "iso_8859-1:1987":
          case "l1":
          case "latin1":
          case "us-ascii":
          case "windows-1252":
          case "x-cp1252":
            return "windows-1252";
          case "cp1253":
          case "windows-1253":
          case "x-cp1253":
            return "windows-1253";
          case "cp1254":
          case "csisolatin5":
          case "iso-8859-9":
          case "iso-ir-148":
          case "iso8859-9":
          case "iso88599":
          case "iso_8859-9":
          case "iso_8859-9:1989":
          case "l5":
          case "latin5":
          case "windows-1254":
          case "x-cp1254":
            return "windows-1254";
          case "cp1255":
          case "windows-1255":
          case "x-cp1255":
            return "windows-1255";
          case "cp1256":
          case "windows-1256":
          case "x-cp1256":
            return "windows-1256";
          case "cp1257":
          case "windows-1257":
          case "x-cp1257":
            return "windows-1257";
          case "cp1258":
          case "windows-1258":
          case "x-cp1258":
            return "windows-1258";
          case "x-mac-cyrillic":
          case "x-mac-ukrainian":
            return "x-mac-cyrillic";
          case "chinese":
          case "csgb2312":
          case "csiso58gb231280":
          case "gb2312":
          case "gb_2312":
          case "gb_2312-80":
          case "gbk":
          case "iso-ir-58":
          case "x-gbk":
            return "GBK";
          case "gb18030":
            return "gb18030";
          case "big5":
          case "big5-hkscs":
          case "cn-big5":
          case "csbig5":
          case "x-x-big5":
            return "Big5";
          case "cseucpkdfmtjapanese":
          case "euc-jp":
          case "x-euc-jp":
            return "EUC-JP";
          case "csiso2022jp":
          case "iso-2022-jp":
            return "ISO-2022-JP";
          case "csshiftjis":
          case "ms932":
          case "ms_kanji":
          case "shift-jis":
          case "shift_jis":
          case "sjis":
          case "windows-31j":
          case "x-sjis":
            return "Shift_JIS";
          case "cseuckr":
          case "csksc56011987":
          case "euc-kr":
          case "iso-ir-149":
          case "korean":
          case "ks_c_5601-1987":
          case "ks_c_5601-1989":
          case "ksc5601":
          case "ksc_5601":
          case "windows-949":
            return "EUC-KR";
          case "csiso2022kr":
          case "hz-gb-2312":
          case "iso-2022-cn":
          case "iso-2022-cn-ext":
          case "iso-2022-kr":
          case "replacement":
            return "replacement";
          case "unicodefffe":
          case "utf-16be":
            return "UTF-16BE";
          case "csunicode":
          case "iso-10646-ucs-2":
          case "ucs-2":
          case "unicode":
          case "unicodefeff":
          case "utf-16":
          case "utf-16le":
            return "UTF-16LE";
          case "x-user-defined":
            return "x-user-defined";
          default:
            return "failure";
        }
      }
    };
  },
  7884(A, e, t) {
    "use strict";

    const {
        staticPropertyDescriptors: r,
        readOperation: s,
        fireAProgressEvent: o
      } = t(21289),
      {
        kState: n,
        kError: i,
        kResult: a,
        kEvents: Q,
        kAborted: g
      } = t(47192),
      {
        webidl: E
      } = t(43290),
      {
        kEnumerableProperty: B
      } = t(55201);
    class c extends EventTarget {
      constructor() {
        super(), this[n] = "empty", this[a] = null, this[i] = null, this[Q] = {
          loadend: null,
          error: null,
          abort: null,
          load: null,
          progress: null,
          loadstart: null
        };
      }
      readAsArrayBuffer(A) {
        E.brandCheck(this, c), E.argumentLengthCheck(arguments, 1, "FileReader.readAsArrayBuffer"), A = E.converters.Blob(A, {
          strict: !1
        }), s(this, A, "ArrayBuffer");
      }
      readAsBinaryString(A) {
        E.brandCheck(this, c), E.argumentLengthCheck(arguments, 1, "FileReader.readAsBinaryString"), A = E.converters.Blob(A, {
          strict: !1
        }), s(this, A, "BinaryString");
      }
      readAsText(A, e = void 0) {
        E.brandCheck(this, c), E.argumentLengthCheck(arguments, 1, "FileReader.readAsText"), A = E.converters.Blob(A, {
          strict: !1
        }), void 0 !== e && (e = E.converters.DOMString(e, "FileReader.readAsText", "encoding")), s(this, A, "Text", e);
      }
      readAsDataURL(A) {
        E.brandCheck(this, c), E.argumentLengthCheck(arguments, 1, "FileReader.readAsDataURL"), A = E.converters.Blob(A, {
          strict: !1
        }), s(this, A, "DataURL");
      }
      abort() {
        "empty" !== this[n] && "done" !== this[n] ? ("loading" === this[n] && (this[n] = "done", this[a] = null), this[g] = !0, o("abort", this), "loading" !== this[n] && o("loadend", this)) : this[a] = null;
      }
      get readyState() {
        switch (E.brandCheck(this, c), this[n]) {
          case "empty":
            return this.EMPTY;
          case "loading":
            return this.LOADING;
          case "done":
            return this.DONE;
        }
      }
      get result() {
        return E.brandCheck(this, c), this[a];
      }
      get error() {
        return E.brandCheck(this, c), this[i];
      }
      get onloadend() {
        return E.brandCheck(this, c), this[Q].loadend;
      }
      set onloadend(A) {
        E.brandCheck(this, c), this[Q].loadend && this.removeEventListener("loadend", this[Q].loadend), "function" == typeof A ? (this[Q].loadend = A, this.addEventListener("loadend", A)) : this[Q].loadend = null;
      }
      get onerror() {
        return E.brandCheck(this, c), this[Q].error;
      }
      set onerror(A) {
        E.brandCheck(this, c), this[Q].error && this.removeEventListener("error", this[Q].error), "function" == typeof A ? (this[Q].error = A, this.addEventListener("error", A)) : this[Q].error = null;
      }
      get onloadstart() {
        return E.brandCheck(this, c), this[Q].loadstart;
      }
      set onloadstart(A) {
        E.brandCheck(this, c), this[Q].loadstart && this.removeEventListener("loadstart", this[Q].loadstart), "function" == typeof A ? (this[Q].loadstart = A, this.addEventListener("loadstart", A)) : this[Q].loadstart = null;
      }
      get onprogress() {
        return E.brandCheck(this, c), this[Q].progress;
      }
      set onprogress(A) {
        E.brandCheck(this, c), this[Q].progress && this.removeEventListener("progress", this[Q].progress), "function" == typeof A ? (this[Q].progress = A, this.addEventListener("progress", A)) : this[Q].progress = null;
      }
      get onload() {
        return E.brandCheck(this, c), this[Q].load;
      }
      set onload(A) {
        E.brandCheck(this, c), this[Q].load && this.removeEventListener("load", this[Q].load), "function" == typeof A ? (this[Q].load = A, this.addEventListener("load", A)) : this[Q].load = null;
      }
      get onabort() {
        return E.brandCheck(this, c), this[Q].abort;
      }
      set onabort(A) {
        E.brandCheck(this, c), this[Q].abort && this.removeEventListener("abort", this[Q].abort), "function" == typeof A ? (this[Q].abort = A, this.addEventListener("abort", A)) : this[Q].abort = null;
      }
    }
    c.EMPTY = c.prototype.EMPTY = 0, c.LOADING = c.prototype.LOADING = 1, c.DONE = c.prototype.DONE = 2, Object.defineProperties(c.prototype, {
      EMPTY: r,
      LOADING: r,
      DONE: r,
      readAsArrayBuffer: B,
      readAsBinaryString: B,
      readAsText: B,
      readAsDataURL: B,
      abort: B,
      readyState: B,
      result: B,
      error: B,
      onloadstart: B,
      onprogress: B,
      onload: B,
      onabort: B,
      onerror: B,
      onloadend: B,
      [Symbol.toStringTag]: {
        value: "FileReader",
        writable: !1,
        enumerable: !1,
        configurable: !0
      }
    }), Object.defineProperties(c, {
      EMPTY: r,
      LOADING: r,
      DONE: r
    }), A.exports = {
      FileReader: c
    };
  },
  2524(A, e, t) {
    "use strict";

    const {
        webidl: r
      } = t(43290),
      s = Symbol("ProgressEvent state");
    class o extends Event {
      constructor(A, e = {}) {
        super(A = r.converters.DOMString(A, "ProgressEvent constructor", "type"), e = r.converters.ProgressEventInit(e ?? {})), this[s] = {
          lengthComputable: e.lengthComputable,
          loaded: e.loaded,
          total: e.total
        };
      }
      get lengthComputable() {
        return r.brandCheck(this, o), this[s].lengthComputable;
      }
      get loaded() {
        return r.brandCheck(this, o), this[s].loaded;
      }
      get total() {
        return r.brandCheck(this, o), this[s].total;
      }
    }
    r.converters.ProgressEventInit = r.dictionaryConverter([{
      key: "lengthComputable",
      converter: r.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "loaded",
      converter: r.converters["unsigned long long"],
      defaultValue: () => 0
    }, {
      key: "total",
      converter: r.converters["unsigned long long"],
      defaultValue: () => 0
    }, {
      key: "bubbles",
      converter: r.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "cancelable",
      converter: r.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "composed",
      converter: r.converters.boolean,
      defaultValue: () => !1
    }]), A.exports = {
      ProgressEvent: o
    };
  },
  47192(A) {
    "use strict";

    A.exports = {
      kState: Symbol("FileReader state"),
      kResult: Symbol("FileReader result"),
      kError: Symbol("FileReader error"),
      kLastProgressEventFired: Symbol("FileReader last progress event fired timestamp"),
      kEvents: Symbol("FileReader events"),
      kAborted: Symbol("FileReader aborted")
    };
  },
  21289(A, e, t) {
    "use strict";

    const {
        kState: r,
        kError: s,
        kResult: o,
        kAborted: n,
        kLastProgressEventFired: i
      } = t(47192),
      {
        ProgressEvent: a
      } = t(2524),
      {
        getEncoding: Q
      } = t(79624),
      {
        serializeAMimeType: g,
        parseMIMEType: E
      } = t(52603),
      {
        types: B
      } = t(57975),
      {
        StringDecoder: c
      } = t(13193),
      {
        btoa: I
      } = t(4573);
    function C(A, e) {
      const t = new a(A, {
        bubbles: !1,
        cancelable: !1
      });
      e.dispatchEvent(t);
    }
    function h(A, e, t, r) {
      switch (e) {
        case "DataURL":
          {
            let e = "data:";
            const r = E(t || "application/octet-stream");
            "failure" !== r && (e += g(r)), e += ";base64,";
            const s = new c("latin1");
            for (const t of A) e += I(s.write(t));
            return e += I(s.end()), e;
          }
        case "Text":
          {
            let e = "failure";
            if (r && (e = Q(r)), "failure" === e && t) {
              const A = E(t);
              "failure" !== A && (e = Q(A.parameters.get("charset")));
            }
            return "failure" === e && (e = "UTF-8"), function (A, e) {
              const t = l(A),
                r = function (A) {
                  const [e, t, r] = A;
                  if (239 === e && 187 === t && 191 === r) return "UTF-8";
                  if (254 === e && 255 === t) return "UTF-16BE";
                  if (255 === e && 254 === t) return "UTF-16LE";
                  return null;
                }(t);
              let s = 0;
              null !== r && (e = r, s = "UTF-8" === r ? 3 : 2);
              const o = t.slice(s);
              return new TextDecoder(e).decode(o);
            }(A, e);
          }
        case "ArrayBuffer":
          return l(A).buffer;
        case "BinaryString":
          {
            let e = "";
            const t = new c("latin1");
            for (const r of A) e += t.write(r);
            return e += t.end(), e;
          }
      }
    }
    function l(A) {
      const e = A.reduce((A, e) => A + e.byteLength, 0);
      let t = 0;
      return A.reduce((A, e) => (A.set(e, t), t += e.byteLength, A), new Uint8Array(e));
    }
    A.exports = {
      staticPropertyDescriptors: {
        enumerable: !0,
        writable: !1,
        configurable: !1
      },
      readOperation: function (A, e, t, a) {
        if ("loading" === A[r]) throw new DOMException("Invalid state", "InvalidStateError");
        A[r] = "loading", A[o] = null, A[s] = null;
        const Q = e.stream().getReader(),
          g = [];
        let E = Q.read(),
          c = !0;
        (async () => {
          for (; !A[n];) try {
            const {
              done: I,
              value: l
            } = await E;
            if (c && !A[n] && queueMicrotask(() => {
              C("loadstart", A);
            }), c = !1, !I && B.isUint8Array(l)) g.push(l), (void 0 === A[i] || Date.now() - A[i] >= 50) && !A[n] && (A[i] = Date.now(), queueMicrotask(() => {
              C("progress", A);
            })), E = Q.read();else if (I) {
              queueMicrotask(() => {
                A[r] = "done";
                try {
                  const r = h(g, t, e.type, a);
                  if (A[n]) return;
                  A[o] = r, C("load", A);
                } catch (e) {
                  A[s] = e, C("error", A);
                }
                "loading" !== A[r] && C("loadend", A);
              });
              break;
            }
          } catch (e) {
            if (A[n]) return;
            queueMicrotask(() => {
              A[r] = "done", A[s] = e, C("error", A), "loading" !== A[r] && C("loadend", A);
            });
            break;
          }
        })();
      },
      fireAProgressEvent: C
    };
  },
  81674(A, e, t) {
    "use strict";

    const {
        uid: r,
        states: s,
        sentCloseFrameState: o,
        emptyBuffer: n,
        opcodes: i
      } = t(30229),
      {
        kReadyState: a,
        kSentClose: Q,
        kByteParser: g,
        kReceivedClose: E,
        kResponse: B
      } = t(47489),
      {
        fireEvent: c,
        failWebsocketConnection: I,
        isClosing: C,
        isClosed: h,
        isEstablished: l,
        parseExtensions: u
      } = t(79946),
      {
        channels: d
      } = t(98565),
      {
        CloseEvent: f
      } = t(63315),
      {
        makeRequest: w
      } = t(78078),
      {
        fetching: y
      } = t(75319),
      {
        Headers: D,
        getHeadersList: p
      } = t(48969),
      {
        getDecodeSplit: k
      } = t(48215),
      {
        WebsocketFrameSend: R
      } = t(35553);
    let F;
    try {
      F = t(77598);
    } catch {}
    function m(A) {
      this.ws[g].write(A) || this.pause();
    }
    function b() {
      const {
          ws: A
        } = this,
        {
          [B]: e
        } = A;
      e.socket.off("data", m), e.socket.off("close", b), e.socket.off("error", N);
      const t = A[Q] === o.SENT && A[E];
      let r = 1005,
        n = "";
      const i = A[g].closingInfo;
      i && !i.error ? (r = i.code ?? 1005, n = i.reason) : A[E] || (r = 1006), A[a] = s.CLOSED, c("close", A, (A, e) => new f(A, e), {
        wasClean: t,
        code: r,
        reason: n
      }), d.close.hasSubscribers && d.close.publish({
        websocket: A,
        code: r,
        reason: n
      });
    }
    function N(A) {
      const {
        ws: e
      } = this;
      e[a] = s.CLOSING, d.socketError.hasSubscribers && d.socketError.publish(A), this.destroy();
    }
    A.exports = {
      establishWebSocketConnection: function (A, e, t, s, o, n) {
        const i = A;
        i.protocol = "ws:" === A.protocol ? "http:" : "https:";
        const a = w({
          urlList: [i],
          client: t,
          serviceWorkers: "none",
          referrer: "no-referrer",
          mode: "websocket",
          credentials: "include",
          cache: "no-store",
          redirect: "error"
        });
        if (n.headers) {
          const A = p(new D(n.headers));
          a.headersList = A;
        }
        const Q = F.randomBytes(16).toString("base64");
        a.headersList.append("sec-websocket-key", Q), a.headersList.append("sec-websocket-version", "13");
        for (const A of e) a.headersList.append("sec-websocket-protocol", A);
        return a.headersList.append("sec-websocket-extensions", "permessage-deflate; client_max_window_bits"), y({
          request: a,
          useParallelQueue: !0,
          dispatcher: n.dispatcher,
          processResponse(A) {
            if ("error" === A.type || 101 !== A.status) return void I(s, "Received network error or non-101 status code.");
            if (0 !== e.length && !A.headersList.get("Sec-WebSocket-Protocol")) return void I(s, "Server did not respond with sent protocols.");
            if ("websocket" !== A.headersList.get("Upgrade")?.toLowerCase()) return void I(s, 'Server did not set Upgrade header to "websocket".');
            if ("upgrade" !== A.headersList.get("Connection")?.toLowerCase()) return void I(s, 'Server did not set Connection header to "upgrade".');
            if (A.headersList.get("Sec-WebSocket-Accept") !== F.createHash("sha1").update(Q + r).digest("base64")) return void I(s, "Incorrect hash received in Sec-WebSocket-Accept header.");
            const t = A.headersList.get("Sec-WebSocket-Extensions");
            let n;
            if (null !== t && (n = u(t), !n.has("permessage-deflate"))) return void I(s, "Sec-WebSocket-Extensions header does not match.");
            const i = A.headersList.get("Sec-WebSocket-Protocol");
            if (null !== i) {
              if (!k("sec-websocket-protocol", a.headersList).includes(i)) return void I(s, "Protocol was not set in the opening handshake.");
            }
            A.socket.on("data", m), A.socket.on("close", b), A.socket.on("error", N), d.open.hasSubscribers && d.open.publish({
              address: A.socket.address(),
              protocol: i,
              extensions: t
            }), o(A, n);
          }
        });
      },
      closeWebSocketConnection: function (A, e, t, r) {
        if (C(A) || h(A)) ;else if (l(A)) {
          if (A[Q] === o.NOT_SENT) {
            A[Q] = o.PROCESSING;
            const g = new R();
            void 0 !== e && void 0 === t ? (g.frameData = Buffer.allocUnsafe(2), g.frameData.writeUInt16BE(e, 0)) : void 0 !== e && void 0 !== t ? (g.frameData = Buffer.allocUnsafe(2 + r), g.frameData.writeUInt16BE(e, 0), g.frameData.write(t, 2, "utf-8")) : g.frameData = n;
            A[B].socket.write(g.createFrame(i.CLOSE)), A[Q] = o.SENT, A[a] = s.CLOSING;
          } else A[a] = s.CLOSING;
        } else I(A, "Connection was closed before it was established."), A[a] = s.CLOSING;
      }
    };
  },
  30229(A) {
    "use strict";

    const e = Buffer.allocUnsafe(0);
    A.exports = {
      uid: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      sentCloseFrameState: {
        NOT_SENT: 0,
        PROCESSING: 1,
        SENT: 2
      },
      staticPropertyDescriptors: {
        enumerable: !0,
        writable: !1,
        configurable: !1
      },
      states: {
        CONNECTING: 0,
        OPEN: 1,
        CLOSING: 2,
        CLOSED: 3
      },
      opcodes: {
        CONTINUATION: 0,
        TEXT: 1,
        BINARY: 2,
        CLOSE: 8,
        PING: 9,
        PONG: 10
      },
      maxUnsigned16Bit: 65535,
      parserStates: {
        INFO: 0,
        PAYLOADLENGTH_16: 2,
        PAYLOADLENGTH_64: 3,
        READ_DATA: 4
      },
      emptyBuffer: e,
      sendHints: {
        string: 1,
        typedArray: 2,
        arrayBuffer: 3,
        blob: 4
      }
    };
  },
  63315(A, e, t) {
    "use strict";

    const {
        webidl: r
      } = t(43290),
      {
        kEnumerableProperty: s
      } = t(55201),
      {
        kConstruct: o
      } = t(76992),
      {
        MessagePort: n
      } = t(75919);
    class i extends Event {
      #K;
      constructor(A, e = {}) {
        if (A === o) return super(arguments[1], arguments[2]), void r.util.markAsUncloneable(this);
        const t = "MessageEvent constructor";
        r.argumentLengthCheck(arguments, 1, t), super(A = r.converters.DOMString(A, t, "type"), e = r.converters.MessageEventInit(e, t, "eventInitDict")), this.#K = e, r.util.markAsUncloneable(this);
      }
      get data() {
        return r.brandCheck(this, i), this.#K.data;
      }
      get origin() {
        return r.brandCheck(this, i), this.#K.origin;
      }
      get lastEventId() {
        return r.brandCheck(this, i), this.#K.lastEventId;
      }
      get source() {
        return r.brandCheck(this, i), this.#K.source;
      }
      get ports() {
        return r.brandCheck(this, i), Object.isFrozen(this.#K.ports) || Object.freeze(this.#K.ports), this.#K.ports;
      }
      initMessageEvent(A, e = !1, t = !1, s = null, o = "", n = "", a = null, Q = []) {
        return r.brandCheck(this, i), r.argumentLengthCheck(arguments, 1, "MessageEvent.initMessageEvent"), new i(A, {
          bubbles: e,
          cancelable: t,
          data: s,
          origin: o,
          lastEventId: n,
          source: a,
          ports: Q
        });
      }
      static createFastMessageEvent(A, e) {
        const t = new i(o, A, e);
        return t.#K = e, t.#K.data ??= null, t.#K.origin ??= "", t.#K.lastEventId ??= "", t.#K.source ??= null, t.#K.ports ??= [], t;
      }
    }
    const {
      createFastMessageEvent: a
    } = i;
    delete i.createFastMessageEvent;
    class Q extends Event {
      #K;
      constructor(A, e = {}) {
        const t = "CloseEvent constructor";
        r.argumentLengthCheck(arguments, 1, t), super(A = r.converters.DOMString(A, t, "type"), e = r.converters.CloseEventInit(e)), this.#K = e, r.util.markAsUncloneable(this);
      }
      get wasClean() {
        return r.brandCheck(this, Q), this.#K.wasClean;
      }
      get code() {
        return r.brandCheck(this, Q), this.#K.code;
      }
      get reason() {
        return r.brandCheck(this, Q), this.#K.reason;
      }
    }
    class g extends Event {
      #K;
      constructor(A, e) {
        const t = "ErrorEvent constructor";
        r.argumentLengthCheck(arguments, 1, t), super(A, e), r.util.markAsUncloneable(this), A = r.converters.DOMString(A, t, "type"), e = r.converters.ErrorEventInit(e ?? {}), this.#K = e;
      }
      get message() {
        return r.brandCheck(this, g), this.#K.message;
      }
      get filename() {
        return r.brandCheck(this, g), this.#K.filename;
      }
      get lineno() {
        return r.brandCheck(this, g), this.#K.lineno;
      }
      get colno() {
        return r.brandCheck(this, g), this.#K.colno;
      }
      get error() {
        return r.brandCheck(this, g), this.#K.error;
      }
    }
    Object.defineProperties(i.prototype, {
      [Symbol.toStringTag]: {
        value: "MessageEvent",
        configurable: !0
      },
      data: s,
      origin: s,
      lastEventId: s,
      source: s,
      ports: s,
      initMessageEvent: s
    }), Object.defineProperties(Q.prototype, {
      [Symbol.toStringTag]: {
        value: "CloseEvent",
        configurable: !0
      },
      reason: s,
      code: s,
      wasClean: s
    }), Object.defineProperties(g.prototype, {
      [Symbol.toStringTag]: {
        value: "ErrorEvent",
        configurable: !0
      },
      message: s,
      filename: s,
      lineno: s,
      colno: s,
      error: s
    }), r.converters.MessagePort = r.interfaceConverter(n), r.converters["sequence<MessagePort>"] = r.sequenceConverter(r.converters.MessagePort);
    const E = [{
      key: "bubbles",
      converter: r.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "cancelable",
      converter: r.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "composed",
      converter: r.converters.boolean,
      defaultValue: () => !1
    }];
    r.converters.MessageEventInit = r.dictionaryConverter([...E, {
      key: "data",
      converter: r.converters.any,
      defaultValue: () => null
    }, {
      key: "origin",
      converter: r.converters.USVString,
      defaultValue: () => ""
    }, {
      key: "lastEventId",
      converter: r.converters.DOMString,
      defaultValue: () => ""
    }, {
      key: "source",
      converter: r.nullableConverter(r.converters.MessagePort),
      defaultValue: () => null
    }, {
      key: "ports",
      converter: r.converters["sequence<MessagePort>"],
      defaultValue: () => new Array(0)
    }]), r.converters.CloseEventInit = r.dictionaryConverter([...E, {
      key: "wasClean",
      converter: r.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "code",
      converter: r.converters["unsigned short"],
      defaultValue: () => 0
    }, {
      key: "reason",
      converter: r.converters.USVString,
      defaultValue: () => ""
    }]), r.converters.ErrorEventInit = r.dictionaryConverter([...E, {
      key: "message",
      converter: r.converters.DOMString,
      defaultValue: () => ""
    }, {
      key: "filename",
      converter: r.converters.USVString,
      defaultValue: () => ""
    }, {
      key: "lineno",
      converter: r.converters["unsigned long"],
      defaultValue: () => 0
    }, {
      key: "colno",
      converter: r.converters["unsigned long"],
      defaultValue: () => 0
    }, {
      key: "error",
      converter: r.converters.any
    }]), A.exports = {
      MessageEvent: i,
      CloseEvent: Q,
      ErrorEvent: g,
      createFastMessageEvent: a
    };
  },
  35553(A, e, t) {
    "use strict";

    const {
        maxUnsigned16Bit: r
      } = t(30229),
      s = 16386;
    let o,
      n = null,
      i = s;
    try {
      o = t(77598);
    } catch {
      o = {
        randomFillSync: function (A, e, t) {
          for (let e = 0; e < A.length; ++e) A[e] = 255 * Math.random() | 0;
          return A;
        }
      };
    }
    function a() {
      return i === s && (i = 0, o.randomFillSync(n ??= Buffer.allocUnsafe(s), 0, s)), [n[i++], n[i++], n[i++], n[i++]];
    }
    A.exports = {
      WebsocketFrameSend: class {
        constructor(A) {
          this.frameData = A;
        }
        createFrame(A) {
          const e = this.frameData,
            t = a(),
            s = e?.byteLength ?? 0;
          let o = s,
            n = 6;
          s > r ? (n += 8, o = 127) : s > 125 && (n += 2, o = 126);
          const i = Buffer.allocUnsafe(s + n);
          i[0] = i[1] = 0, i[0] |= 128, i[0] = (240 & i[0]) + A, i[n - 4] = t[0], i[n - 3] = t[1], i[n - 2] = t[2], i[n - 1] = t[3], i[1] = o, 126 === o ? i.writeUInt16BE(s, 2) : 127 === o && (i[2] = i[3] = 0, i.writeUIntBE(s, 4, 6)), i[1] |= 128;
          for (let A = 0; A < s; ++A) i[n + A] = e[A] ^ t[3 & A];
          return i;
        }
      }
    };
  },
  88774(A, e, t) {
    "use strict";

    const {
        createInflateRaw: r,
        Z_DEFAULT_WINDOWBITS: s
      } = t(38522),
      {
        isValidClientWindowBits: o
      } = t(79946),
      {
        MessageSizeExceededError: n
      } = t(38238),
      i = Buffer.from([0, 0, 255, 255]),
      a = Symbol("kBuffer"),
      Q = Symbol("kLength");
    A.exports = {
      PerMessageDeflate: class {
        #X;
        #c = {};
        #_ = 0;
        constructor(A, e) {
          this.#c.serverNoContextTakeover = A.has("server_no_context_takeover"), this.#c.serverMaxWindowBits = A.get("server_max_window_bits"), this.#_ = e.maxPayloadSize;
        }
        decompress(A, e, t) {
          if (!this.#X) {
            let A = s;
            if (this.#c.serverMaxWindowBits) {
              if (!o(this.#c.serverMaxWindowBits)) return void t(new Error("Invalid server_max_window_bits"));
              A = Number.parseInt(this.#c.serverMaxWindowBits);
            }
            try {
              this.#X = r({
                windowBits: A
              });
            } catch (A) {
              return void t(A);
            }
            this.#X[a] = [], this.#X[Q] = 0, this.#X.on("data", A => {
              if (this.#X[Q] += A.length, this.#_ > 0 && this.#X[Q] > this.#_) return t(new n()), this.#X.removeAllListeners(), void (this.#X = null);
              this.#X[a].push(A);
            }), this.#X.on("error", A => {
              this.#X = null, t(A);
            });
          }
          this.#X.write(A), e && this.#X.write(i), this.#X.flush(() => {
            if (!this.#X) return;
            const A = Buffer.concat(this.#X[a], this.#X[Q]);
            this.#X[a].length = 0, this.#X[Q] = 0, t(null, A);
          });
        }
      }
    };
  }