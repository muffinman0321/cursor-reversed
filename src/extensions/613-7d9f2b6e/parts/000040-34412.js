34412(A, e, t) {
    "use strict";

    const {
        parseSetCookie: r
      } = t(85055),
      {
        stringify: s
      } = t(41230),
      {
        webidl: o
      } = t(43290),
      {
        Headers: n
      } = t(48969);
    function i(A, e) {
      o.argumentLengthCheck(arguments, 2, "setCookie"), o.brandCheck(A, n, {
        strict: !1
      }), e = o.converters.Cookie(e);
      const t = s(e);
      t && A.append("Set-Cookie", t);
    }
    o.converters.DeleteCookieAttributes = o.dictionaryConverter([{
      converter: o.nullableConverter(o.converters.DOMString),
      key: "path",
      defaultValue: () => null
    }, {
      converter: o.nullableConverter(o.converters.DOMString),
      key: "domain",
      defaultValue: () => null
    }]), o.converters.Cookie = o.dictionaryConverter([{
      converter: o.converters.DOMString,
      key: "name"
    }, {
      converter: o.converters.DOMString,
      key: "value"
    }, {
      converter: o.nullableConverter(A => "number" == typeof A ? o.converters["unsigned long long"](A) : new Date(A)),
      key: "expires",
      defaultValue: () => null
    }, {
      converter: o.nullableConverter(o.converters["long long"]),
      key: "maxAge",
      defaultValue: () => null
    }, {
      converter: o.nullableConverter(o.converters.DOMString),
      key: "domain",
      defaultValue: () => null
    }, {
      converter: o.nullableConverter(o.converters.DOMString),
      key: "path",
      defaultValue: () => null
    }, {
      converter: o.nullableConverter(o.converters.boolean),
      key: "secure",
      defaultValue: () => null
    }, {
      converter: o.nullableConverter(o.converters.boolean),
      key: "httpOnly",
      defaultValue: () => null
    }, {
      converter: o.converters.USVString,
      key: "sameSite",
      allowedValues: ["Strict", "Lax", "None"]
    }, {
      converter: o.sequenceConverter(o.converters.DOMString),
      key: "unparsed",
      defaultValue: () => new Array(0)
    }]), A.exports = {
      getCookies: function (A) {
        o.argumentLengthCheck(arguments, 1, "getCookies"), o.brandCheck(A, n, {
          strict: !1
        });
        const e = A.get("cookie"),
          t = {};
        if (!e) return t;
        for (const A of e.split(";")) {
          const [e, ...r] = A.split("=");
          t[e.trim()] = r.join("=");
        }
        return t;
      },
      deleteCookie: function (A, e, t) {
        o.brandCheck(A, n, {
          strict: !1
        });
        const r = "deleteCookie";
        o.argumentLengthCheck(arguments, 2, r), e = o.converters.DOMString(e, r, "name"), t = o.converters.DeleteCookieAttributes(t), i(A, {
          name: e,
          value: "",
          expires: new Date(0),
          ...t
        });
      },
      getSetCookies: function (A) {
        o.argumentLengthCheck(arguments, 1, "getSetCookies"), o.brandCheck(A, n, {
          strict: !1
        });
        const e = A.getSetCookie();
        return e ? e.map(A => r(A)) : [];
      },
      setCookie: i
    };
  },
  85055(A, e, t) {
    "use strict";

    const {
        maxNameValuePairSize: r,
        maxAttributeValueSize: s
      } = t(5873),
      {
        isCTLExcludingHtab: o
      } = t(41230),
      {
        collectASequenceOfCodePointsFast: n
      } = t(52603),
      i = t(56970);
    function a(A, e = {}) {
      if (0 === A.length) return e;
      i(";" === A[0]);
      let t = "";
      (A = A.slice(1)).includes(";") ? (t = n(";", A, {
        position: 0
      }), A = A.slice(t.length)) : (t = A, A = "");
      let r = "",
        o = "";
      if (t.includes("=")) {
        const A = {
          position: 0
        };
        r = n("=", t, A), o = t.slice(A.position + 1);
      } else r = t;
      if (r = r.trim(), o = o.trim(), o.length > s) return a(A, e);
      const Q = r.toLowerCase();
      if ("expires" === Q) {
        const A = new Date(o);
        e.expires = A;
      } else if ("max-age" === Q) {
        const t = o.charCodeAt(0);
        if ((t < 48 || t > 57) && "-" !== o[0]) return a(A, e);
        if (!/^\d+$/.test(o)) return a(A, e);
        const r = Number(o);
        e.maxAge = r;
      } else if ("domain" === Q) {
        let A = o;
        "." === A[0] && (A = A.slice(1)), A = A.toLowerCase(), e.domain = A;
      } else if ("path" === Q) {
        let A = "";
        A = 0 === o.length || "/" !== o[0] ? "/" : o, e.path = A;
      } else if ("secure" === Q) e.secure = !0;else if ("httponly" === Q) e.httpOnly = !0;else if ("samesite" === Q) {
        const A = o.toLowerCase();
        "none" === A ? e.sameSite = "None" : "strict" === A ? e.sameSite = "Strict" : "lax" === A && (e.sameSite = "Lax");
      } else e.unparsed ??= [], e.unparsed.push(`${r}=${o}`);
      return a(A, e);
    }
    A.exports = {
      parseSetCookie: function (A) {
        if (o(A)) return null;
        let e = "",
          t = "",
          s = "",
          i = "";
        if (A.includes(";")) {
          const r = {
            position: 0
          };
          e = n(";", A, r), t = A.slice(r.position);
        } else e = A;
        if (e.includes("=")) {
          const A = {
            position: 0
          };
          s = n("=", e, A), i = e.slice(A.position + 1);
        } else i = e;
        return s = s.trim(), i = i.trim(), s.length + i.length > r ? null : {
          name: s,
          value: i,
          ...a(t)
        };
      },
      parseUnparsedAttributes: a
    };
  },
  41230(A) {
    "use strict";

    function e(A) {
      for (let e = 0; e < A.length; ++e) {
        const t = A.charCodeAt(e);
        if (t < 33 || t > 126 || 34 === t || 40 === t || 41 === t || 60 === t || 62 === t || 64 === t || 44 === t || 59 === t || 58 === t || 92 === t || 47 === t || 91 === t || 93 === t || 63 === t || 61 === t || 123 === t || 125 === t) throw new Error("Invalid cookie name");
      }
    }
    function t(A) {
      let e = A.length,
        t = 0;
      if ('"' === A[0]) {
        if (1 === e || '"' !== A[e - 1]) throw new Error("Invalid cookie value");
        --e, ++t;
      }
      for (; t < e;) {
        const e = A.charCodeAt(t++);
        if (e < 33 || e > 126 || 34 === e || 44 === e || 59 === e || 92 === e) throw new Error("Invalid cookie value");
      }
    }
    function r(A) {
      for (let e = 0; e < A.length; ++e) {
        const t = A.charCodeAt(e);
        if (t < 32 || t > 126 || 59 === t) throw new Error("Invalid cookie path");
      }
    }
    function s(A) {
      return A >= 48 && A <= 57 || A >= 65 && A <= 90 || A >= 97 && A <= 122;
    }
    const o = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      n = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      i = Array(61).fill(0).map((A, e) => e.toString().padStart(2, "0"));
    function a(A) {
      return "number" == typeof A && (A = new Date(A)), `${o[A.getUTCDay()]}, ${i[A.getUTCDate()]} ${n[A.getUTCMonth()]} ${A.getUTCFullYear()} ${i[A.getUTCHours()]}:${i[A.getUTCMinutes()]}:${i[A.getUTCSeconds()]} GMT`;
    }
    A.exports = {
      isCTLExcludingHtab: function (A) {
        for (let e = 0; e < A.length; ++e) {
          const t = A.charCodeAt(e);
          if (t >= 0 && t <= 8 || t >= 10 && t <= 31 || 127 === t) return !0;
        }
        return !1;
      },
      validateCookieName: e,
      validateCookiePath: r,
      validateCookieValue: t,
      toIMFDate: a,
      stringify: function (A) {
        if (0 === A.name.length) return null;
        e(A.name), t(A.value);
        const o = [`${A.name}=${A.value}`];
        A.name.startsWith("__Secure-") && (A.secure = !0), A.name.startsWith("__Host-") && (A.secure = !0, A.domain = null, A.path = "/"), A.secure && o.push("Secure"), A.httpOnly && o.push("HttpOnly"), "number" == typeof A.maxAge && (!function (A) {
          if (A < 0) throw new Error("Invalid cookie max-age");
        }(A.maxAge), o.push(`Max-Age=${A.maxAge}`)), A.domain && (!function (A) {
          if (" " === A) return;
          if (A.length > 255) throw new Error("Invalid cookie domain");
          let e = 0;
          for (let t = 0; t < A.length; ++t) {
            const r = A.charCodeAt(t);
            if (46 !== r) {
              if (0 === e && !s(r)) throw new Error("Invalid cookie domain");
              if (!s(r) && 45 !== r) throw new Error("Invalid cookie domain");
              if (++e > 63) throw new Error("Invalid cookie domain");
            } else {
              if (0 === e) throw new Error("Invalid cookie domain");
              if (45 === A.charCodeAt(t - 1)) throw new Error("Invalid cookie domain");
              e = 0;
            }
          }
          if (0 === e || 45 === A.charCodeAt(A.length - 1)) throw new Error("Invalid cookie domain");
        }(A.domain), o.push(`Domain=${A.domain}`)), A.path && (r(A.path), o.push(`Path=${A.path}`)), A.expires && "Invalid Date" !== A.expires.toString() && o.push(`Expires=${a(A.expires)}`), A.sameSite && o.push(`SameSite=${A.sameSite}`);
        for (const r of A.unparsed) {
          if (!r.includes("=")) throw new Error("Invalid unparsed");
          const [A, ...s] = r.split("="),
            n = A.trim(),
            i = s.join("=");
          e(n), t(i), o.push(`${n}=${i}`);
        }
        return o.join("; ");
      }
    };
  },
  51364(A, e, t) {
    "use strict";

    const {
        Transform: r
      } = t(57075),
      {
        isASCIINumber: s,
        isValidLastEventId: o
      } = t(42136),
      n = [239, 187, 191];
    A.exports = {
      EventSourceStream: class extends r {
        state = null;
        checkBOM = !0;
        crlfCheck = !1;
        eventEndCheck = !1;
        buffer = null;
        pos = 0;
        event = {
          data: void 0,
          event: void 0,
          id: void 0,
          retry: void 0
        };
        constructor(A = {}) {
          A.readableObjectMode = !0, super(A), this.state = A.eventSourceSettings || {}, A.push && (this.push = A.push);
        }
        _transform(A, e, t) {
          if (0 !== A.length) {
            if (this.buffer ? this.buffer = Buffer.concat([this.buffer, A]) : this.buffer = A, this.checkBOM) switch (this.buffer.length) {
              case 1:
                return this.buffer[0] === n[0] || (this.checkBOM = !1), void t();
              case 2:
                if (this.buffer[0] === n[0] && this.buffer[1] === n[1]) return void t();
                this.checkBOM = !1;
                break;
              case 3:
                if (this.buffer[0] === n[0] && this.buffer[1] === n[1] && this.buffer[2] === n[2]) return this.buffer = Buffer.alloc(0), this.checkBOM = !1, void t();
                this.checkBOM = !1;
                break;
              default:
                this.buffer[0] === n[0] && this.buffer[1] === n[1] && this.buffer[2] === n[2] && (this.buffer = this.buffer.subarray(3)), this.checkBOM = !1;
            }
            for (; this.pos < this.buffer.length;) if (this.eventEndCheck) {
              if (this.crlfCheck) {
                if (10 === this.buffer[this.pos]) {
                  this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.crlfCheck = !1;
                  continue;
                }
                this.crlfCheck = !1;
              }
              if (10 === this.buffer[this.pos] || 13 === this.buffer[this.pos]) {
                13 === this.buffer[this.pos] && (this.crlfCheck = !0), this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, (void 0 !== this.event.data || this.event.event || this.event.id || this.event.retry) && this.processEvent(this.event), this.clearEvent();
                continue;
              }
              this.eventEndCheck = !1;
            } else 10 !== this.buffer[this.pos] && 13 !== this.buffer[this.pos] ? this.pos++ : (13 === this.buffer[this.pos] && (this.crlfCheck = !0), this.parseLine(this.buffer.subarray(0, this.pos), this.event), this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.eventEndCheck = !0);
            t();
          } else t();
        }
        parseLine(A, e) {
          if (0 === A.length) return;
          const t = A.indexOf(58);
          if (0 === t) return;
          let r = "",
            n = "";
          if (-1 !== t) {
            r = A.subarray(0, t).toString("utf8");
            let e = t + 1;
            32 === A[e] && ++e, n = A.subarray(e).toString("utf8");
          } else r = A.toString("utf8"), n = "";
          switch (r) {
            case "data":
              void 0 === e[r] ? e[r] = n : e[r] += `\n${n}`;
              break;
            case "retry":
              s(n) && (e[r] = n);
              break;
            case "id":
              o(n) && (e[r] = n);
              break;
            case "event":
              n.length > 0 && (e[r] = n);
          }
        }
        processEvent(A) {
          A.retry && s(A.retry) && (this.state.reconnectionTime = parseInt(A.retry, 10)), A.id && o(A.id) && (this.state.lastEventId = A.id), void 0 !== A.data && this.push({
            type: A.event || "message",
            options: {
              data: A.data,
              lastEventId: this.state.lastEventId,
              origin: this.state.origin
            }
          });
        }
        clearEvent() {
          this.event = {
            data: void 0,
            event: void 0,
            id: void 0,
            retry: void 0
          };
        }
      }
    };
  },
  85399(A, e, t) {
    "use strict";

    const {
        pipeline: r
      } = t(57075),
      {
        fetching: s
      } = t(75319),
      {
        makeRequest: o
      } = t(78078),
      {
        webidl: n
      } = t(43290),
      {
        EventSourceStream: i
      } = t(51364),
      {
        parseMIMEType: a
      } = t(52603),
      {
        createFastMessageEvent: Q
      } = t(63315),
      {
        isNetworkError: g
      } = t(54768),
      {
        delay: E
      } = t(42136),
      {
        kEnumerableProperty: B
      } = t(55201),
      {
        environmentSettingsObject: c
      } = t(48215);
    let I = !1;
    class C extends EventTarget {
      #T = {
        open: null,
        error: null,
        message: null
      };
      #Y = null;
      #G = !1;
      #J = 0;
      #v = null;
      #H = null;
      #A;
      #f;
      constructor(A, e = {}) {
        super(), n.util.markAsUncloneable(this);
        const t = "EventSource constructor";
        n.argumentLengthCheck(arguments, 1, t), I || (I = !0, process.emitWarning("EventSource is experimental, expect them to change at any time.", {
          code: "UNDICI-ES"
        })), A = n.converters.USVString(A, t, "url"), e = n.converters.EventSourceInitDict(e, t, "eventSourceInitDict"), this.#A = e.dispatcher, this.#f = {
          lastEventId: "",
          reconnectionTime: 3e3
        };
        const r = c;
        let s;
        try {
          s = new URL(A, r.settingsObject.baseUrl), this.#f.origin = s.origin;
        } catch (A) {
          throw new DOMException(A, "SyntaxError");
        }
        this.#Y = s.href;
        let i = "anonymous";
        e.withCredentials && (i = "use-credentials", this.#G = !0);
        const a = {
          redirect: "follow",
          keepalive: !0,
          mode: "cors",
          credentials: "anonymous" === i ? "same-origin" : "omit",
          referrer: "no-referrer"
        };
        a.client = c.settingsObject, a.headersList = [["accept", {
          name: "accept",
          value: "text/event-stream"
        }]], a.cache = "no-store", a.initiator = "other", a.urlList = [new URL(this.#Y)], this.#v = o(a), this.#V();
      }
      get readyState() {
        return this.#J;
      }
      get url() {
        return this.#Y;
      }
      get withCredentials() {
        return this.#G;
      }
      #V() {
        if (2 === this.#J) return;
        this.#J = 0;
        const A = {
          request: this.#v,
          dispatcher: this.#A
        };
        A.processResponseEndOfBody = A => {
          g(A) && (this.dispatchEvent(new Event("error")), this.close()), this.#x();
        }, A.processResponse = A => {
          if (g(A)) return A.aborted ? (this.close(), void this.dispatchEvent(new Event("error"))) : void this.#x();
          const e = A.headersList.get("content-type", !0),
            t = null !== e ? a(e) : "failure",
            s = "failure" !== t && "text/event-stream" === t.essence;
          if (200 !== A.status || !1 === s) return this.close(), void this.dispatchEvent(new Event("error"));
          this.#J = 1, this.dispatchEvent(new Event("open")), this.#f.origin = A.urlList[A.urlList.length - 1].origin;
          const o = new i({
            eventSourceSettings: this.#f,
            push: A => {
              this.dispatchEvent(Q(A.type, A.options));
            }
          });
          r(A.body.stream, o, A => {
            !1 === A?.aborted && (this.close(), this.dispatchEvent(new Event("error")));
          });
        }, this.#H = s(A);
      }
      async #x() {
        2 !== this.#J && (this.#J = 0, this.dispatchEvent(new Event("error")), await E(this.#f.reconnectionTime), 0 === this.#J && (this.#f.lastEventId.length && this.#v.headersList.set("last-event-id", this.#f.lastEventId, !0), this.#V()));
      }
      close() {
        n.brandCheck(this, C), 2 !== this.#J && (this.#J = 2, this.#H.abort(), this.#v = null);
      }
      get onopen() {
        return this.#T.open;
      }
      set onopen(A) {
        this.#T.open && this.removeEventListener("open", this.#T.open), "function" == typeof A ? (this.#T.open = A, this.addEventListener("open", A)) : this.#T.open = null;
      }
      get onmessage() {
        return this.#T.message;
      }
      set onmessage(A) {
        this.#T.message && this.removeEventListener("message", this.#T.message), "function" == typeof A ? (this.#T.message = A, this.addEventListener("message", A)) : this.#T.message = null;
      }
      get onerror() {
        return this.#T.error;
      }
      set onerror(A) {
        this.#T.error && this.removeEventListener("error", this.#T.error), "function" == typeof A ? (this.#T.error = A, this.addEventListener("error", A)) : this.#T.error = null;
      }
    }
    const h = {
      CONNECTING: {
        __proto__: null,
        configurable: !1,
        enumerable: !0,
        value: 0,
        writable: !1
      },
      OPEN: {
        __proto__: null,
        configurable: !1,
        enumerable: !0,
        value: 1,
        writable: !1
      },
      CLOSED: {
        __proto__: null,
        configurable: !1,
        enumerable: !0,
        value: 2,
        writable: !1
      }
    };
    Object.defineProperties(C, h), Object.defineProperties(C.prototype, h), Object.defineProperties(C.prototype, {
      close: B,
      onerror: B,
      onmessage: B,
      onopen: B,
      readyState: B,
      url: B,
      withCredentials: B
    }), n.converters.EventSourceInitDict = n.dictionaryConverter([{
      key: "withCredentials",
      converter: n.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "dispatcher",
      converter: n.converters.any
    }]), A.exports = {
      EventSource: C,
      defaultReconnectionTime: 3e3
    };
  },
  42136(A) {
    "use strict";

    A.exports = {
      isValidLastEventId: function (A) {
        return -1 === A.indexOf("\0");
      },
      isASCIINumber: function (A) {
        if (0 === A.length) return !1;
        for (let e = 0; e < A.length; e++) if (A.charCodeAt(e) < 48 || A.charCodeAt(e) > 57) return !1;
        return !0;
      },
      delay: function (A) {
        return new Promise(e => {
          setTimeout(e, A).unref();
        });
      }
    };
  },
  33095(A, e, t) {
    "use strict";

    const r = t(55201),
      {
        ReadableStreamFrom: s,
        isBlobLike: o,
        isReadableStreamLike: n,
        readableStreamClose: i,
        createDeferredPromise: a,
        fullyReadBody: Q,
        extractMimeType: g,
        utf8DecodeBytes: E
      } = t(48215),
      {
        FormData: B
      } = t(41445),
      {
        kState: c
      } = t(15978),
      {
        webidl: I
      } = t(43290),
      {
        Blob: C
      } = t(4573),
      h = t(56970),
      {
        isErrored: l,
        isDisturbed: u
      } = t(57075),
      {
        isArrayBuffer: d
      } = t(73429),
      {
        serializeAMimeType: f
      } = t(52603),
      {
        multipartFormDataParser: w
      } = t(72893);
    let y;
    try {
      const A = t(77598);
      y = e => A.randomInt(0, e);
    } catch {
      y = A => Math.floor(Math.random(A));
    }
    const D = new TextEncoder();
    function p() {}
    const k = globalThis.FinalizationRegistry && 0 !== process.version.indexOf("v18");
    let R;
    function F(A, e = !1) {
      let t = null;
      t = A instanceof ReadableStream ? A : o(A) ? A.stream() : new ReadableStream({
        async pull(A) {
          const e = "string" == typeof Q ? D.encode(Q) : Q;
          e.byteLength && A.enqueue(e), queueMicrotask(() => i(A));
        },
        start() {},
        type: "bytes"
      }), h(n(t));
      let a = null,
        Q = null,
        g = null,
        E = null;
      if ("string" == typeof A) Q = A, E = "text/plain;charset=UTF-8";else if (A instanceof URLSearchParams) Q = A.toString(), E = "application/x-www-form-urlencoded;charset=UTF-8";else if (d(A)) Q = new Uint8Array(A.slice());else if (ArrayBuffer.isView(A)) Q = new Uint8Array(A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength));else if (r.isFormDataLike(A)) {
        const e = `----formdata-undici-0${`${y(1e11)}`.padStart(11, "0")}`,
          t = `--${e}\r\nContent-Disposition: form-data`,
          r = A => A.replace(/\n/g, "%0A").replace(/\r/g, "%0D").replace(/"/g, "%22"),
          s = A => A.replace(/\r?\n|\r/g, "\r\n"),
          o = [],
          n = new Uint8Array([13, 10]);
        g = 0;
        let i = !1;
        for (const [e, a] of A) if ("string" == typeof a) {
          const A = D.encode(t + `; name="${r(s(e))}"` + `\r\n\r\n${s(a)}\r\n`);
          o.push(A), g += A.byteLength;
        } else {
          const A = D.encode(`${t}; name="${r(s(e))}"` + (a.name ? `; filename="${r(a.name)}"` : "") + "\r\n" + `Content-Type: ${a.type || "application/octet-stream"}\r\n\r\n`);
          o.push(A, a, n), "number" == typeof a.size ? g += A.byteLength + a.size + n.byteLength : i = !0;
        }
        const B = D.encode(`--${e}--\r\n`);
        o.push(B), g += B.byteLength, i && (g = null), Q = A, a = async function* () {
          for (const A of o) A.stream ? yield* A.stream() : yield A;
        }, E = `multipart/form-data; boundary=${e}`;
      } else if (o(A)) Q = A, g = A.size, A.type && (E = A.type);else if ("function" == typeof A[Symbol.asyncIterator]) {
        if (e) throw new TypeError("keepalive");
        if (r.isDisturbed(A) || A.locked) throw new TypeError("Response body object should not be disturbed or locked");
        t = A instanceof ReadableStream ? A : s(A);
      }
      if (("string" == typeof Q || r.isBuffer(Q)) && (g = Buffer.byteLength(Q)), null != a) {
        let e;
        t = new ReadableStream({
          async start() {
            e = a(A)[Symbol.asyncIterator]();
          },
          async pull(A) {
            const {
              value: r,
              done: s
            } = await e.next();
            if (s) queueMicrotask(() => {
              A.close(), A.byobRequest?.respond(0);
            });else if (!l(t)) {
              const e = new Uint8Array(r);
              e.byteLength && A.enqueue(e);
            }
            return A.desiredSize > 0;
          },
          async cancel(A) {
            await e.return();
          },
          type: "bytes"
        });
      }
      return [{
        stream: t,
        source: Q,
        length: g
      }, E];
    }
    async function m(A, e, t) {
      if (I.brandCheck(A, t), b(A)) throw new TypeError("Body is unusable: Body has already been read");
      !function (A) {
        if (A.aborted) throw new DOMException("The operation was aborted.", "AbortError");
      }(A[c]);
      const r = a(),
        s = A => r.reject(A),
        o = A => {
          try {
            r.resolve(e(A));
          } catch (A) {
            s(A);
          }
        };
      return null == A[c].body ? (o(Buffer.allocUnsafe(0)), r.promise) : (await Q(A[c].body, o, s), r.promise);
    }
    function b(A) {
      const e = A[c].body;
      return null != e && (e.stream.locked || r.isDisturbed(e.stream));
    }
    function N(A) {
      return JSON.parse(E(A));
    }
    function S(A) {
      const e = A[c].headersList,
        t = g(e);
      return "failure" === t ? null : t;
    }
    k && (R = new FinalizationRegistry(A => {
      const e = A.deref();
      !e || e.locked || u(e) || l(e) || e.cancel("Response object has been garbage collected").catch(p);
    })), A.exports = {
      extractBody: F,
      safelyExtractBody: function (A, e = !1) {
        return A instanceof ReadableStream && (h(!r.isDisturbed(A), "The body has already been consumed."), h(!A.locked, "The stream is locked.")), F(A, e);
      },
      cloneBody: function (A, e) {
        const [t, r] = e.stream.tee();
        return e.stream = t, {
          stream: r,
          length: e.length,
          source: e.source
        };
      },
      mixinBody: function (A) {
        var e;
        Object.assign(A.prototype, (e = A, {
          blob() {
            return m(this, A => {
              let e = S(this);
              return null === e ? e = "" : e && (e = f(e)), new C([A], {
                type: e
              });
            }, e);
          },
          arrayBuffer() {
            return m(this, A => new Uint8Array(A).buffer, e);
          },
          text() {
            return m(this, E, e);
          },
          json() {
            return m(this, N, e);
          },
          formData() {
            return m(this, A => {
              const e = S(this);
              if (null !== e) switch (e.essence) {
                case "multipart/form-data":
                  {
                    const t = w(A, e);
                    if ("failure" === t) throw new TypeError("Failed to parse body as FormData.");
                    const r = new B();
                    return r[c] = t, r;
                  }
                case "application/x-www-form-urlencoded":
                  {
                    const e = new URLSearchParams(A.toString()),
                      t = new B();
                    for (const [A, r] of e) t.append(A, r);
                    return t;
                  }
              }
              throw new TypeError('Content-Type was not one of "multipart/form-data" or "application/x-www-form-urlencoded".');
            }, e);
          },
          bytes() {
            return m(this, A => new Uint8Array(A), e);
          }
        }));
      },
      streamRegistry: R,
      hasFinalizationRegistry: k,
      bodyUnusable: b
    };
  },
  99354(A) {
    "use strict";

    const e = ["GET", "HEAD", "POST"],
      t = new Set(e),
      r = [301, 302, 303, 307, 308],
      s = new Set(r),
      o = ["1", "7", "9", "11", "13", "15", "17", "19", "20", "21", "22", "23", "25", "37", "42", "43", "53", "69", "77", "79", "87", "95", "101", "102", "103", "104", "109", "110", "111", "113", "115", "117", "119", "123", "135", "137", "139", "143", "161", "179", "389", "427", "465", "512", "513", "514", "515", "526", "530", "531", "532", "540", "548", "554", "556", "563", "587", "601", "636", "989", "990", "993", "995", "1719", "1720", "1723", "2049", "3659", "4045", "4190", "5060", "5061", "6000", "6566", "6665", "6666", "6667", "6668", "6669", "6679", "6697", "10080"],
      n = new Set(o),
      i = ["", "no-referrer", "no-referrer-when-downgrade", "same-origin", "origin", "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"],
      a = new Set(i),
      Q = ["GET", "HEAD", "OPTIONS", "TRACE"],
      g = new Set(Q),
      E = ["CONNECT", "TRACE", "TRACK"],
      B = new Set(E),
      c = ["audio", "audioworklet", "font", "image", "manifest", "paintworklet", "script", "style", "track", "video", "xslt", ""],
      I = new Set(c);
    A.exports = {
      subresource: c,
      forbiddenMethods: E,
      requestBodyHeader: ["content-encoding", "content-language", "content-location", "content-type", "content-length"],
      referrerPolicy: i,
      requestRedirect: ["follow", "manual", "error"],
      requestMode: ["navigate", "same-origin", "no-cors", "cors"],
      requestCredentials: ["omit", "same-origin", "include"],
      requestCache: ["default", "no-store", "reload", "no-cache", "force-cache", "only-if-cached"],
      redirectStatus: r,
      corsSafeListedMethods: e,
      nullBodyStatus: [101, 204, 205, 304],
      safeMethods: Q,
      badPorts: o,
      requestDuplex: ["half"],
      subresourceSet: I,
      badPortsSet: n,
      redirectStatusSet: s,
      corsSafeListedMethodsSet: t,
      safeMethodsSet: g,
      forbiddenMethodsSet: B,
      referrerPolicySet: a
    };
  },
  52603(A, e, t) {
    "use strict";

    const r = t(56970),
      s = new TextEncoder(),
      o = /^[!#$%&'*+\-.^_|~A-Za-z0-9]+$/,
      n = /[\u000A\u000D\u0009\u0020]/,
      i = /[\u0009\u000A\u000C\u000D\u0020]/g,
      a = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
    function Q(A, e = !1) {
      if (!e) return A.href;
      const t = A.href,
        r = A.hash.length,
        s = 0 === r ? t : t.substring(0, t.length - r);
      return !r && t.endsWith("#") ? s.slice(0, -1) : s;
    }
    function g(A, e, t) {
      let r = "";
      for (; t.position < e.length && A(e[t.position]);) r += e[t.position], t.position++;
      return r;
    }
    function E(A, e, t) {
      const r = e.indexOf(A, t.position),
        s = t.position;
      return -1 === r ? (t.position = e.length, e.slice(s)) : (t.position = r, e.slice(s, t.position));
    }
    function B(A) {
      return function (A) {
        const e = A.length,
          t = new Uint8Array(e);
        let r = 0;
        for (let s = 0; s < e; ++s) {
          const e = A[s];
          37 !== e ? t[r++] = e : 37 !== e || c(A[s + 1]) && c(A[s + 2]) ? (t[r++] = I(A[s + 1]) << 4 | I(A[s + 2]), s += 2) : t[r++] = 37;
        }
        return e === r ? t : t.subarray(0, r);
      }(s.encode(A));
    }
    function c(A) {
      return A >= 48 && A <= 57 || A >= 65 && A <= 70 || A >= 97 && A <= 102;
    }
    function I(A) {
      return A >= 48 && A <= 57 ? A - 48 : (223 & A) - 55;
    }
    function C(A) {
      const e = {
          position: 0
        },
        t = E("/", A = u(A, !0, !0), e);
      if (0 === t.length || !o.test(t)) return "failure";
      if (e.position > A.length) return "failure";
      e.position++;
      let r = E(";", A, e);
      if (r = u(r, !1, !0), 0 === r.length || !o.test(r)) return "failure";
      const s = t.toLowerCase(),
        i = r.toLowerCase(),
        Q = {
          type: s,
          subtype: i,
          parameters: new Map(),
          essence: `${s}/${i}`
        };
      for (; e.position < A.length;) {
        e.position++, g(A => n.test(A), A, e);
        let t = g(A => ";" !== A && "=" !== A, A, e);
        if (t = t.toLowerCase(), e.position < A.length) {
          if (";" === A[e.position]) continue;
          e.position++;
        }
        if (e.position > A.length) break;
        let r = null;
        if ('"' === A[e.position]) r = h(A, e, !0), E(";", A, e);else if (r = E(";", A, e), r = u(r, !1, !0), 0 === r.length) continue;
        0 === t.length || !o.test(t) || 0 !== r.length && !a.test(r) || Q.parameters.has(t) || Q.parameters.set(t, r);
      }
      return Q;
    }
    function h(A, e, t) {
      const s = e.position;
      let o = "";
      for (r('"' === A[e.position]), e.position++; o += g(A => '"' !== A && "\\" !== A, A, e), !(e.position >= A.length);) {
        const t = A[e.position];
        if (e.position++, "\\" !== t) {
          r('"' === t);
          break;
        }
        if (e.position >= A.length) {
          o += "\\";
          break;
        }
        o += A[e.position], e.position++;
      }
      return t ? o : A.slice(s, e.position);
    }
    function l(A) {
      return 13 === A || 10 === A || 9 === A || 32 === A;
    }
    function u(A, e = !0, t = !0) {
      return f(A, e, t, l);
    }
    function d(A) {
      return 13 === A || 10 === A || 9 === A || 12 === A || 32 === A;
    }
    function f(A, e, t, r) {
      let s = 0,
        o = A.length - 1;
      if (e) for (; s < A.length && r(A.charCodeAt(s));) s++;
      if (t) for (; o > 0 && r(A.charCodeAt(o));) o--;
      return 0 === s && o === A.length - 1 ? A : A.slice(s, o + 1);
    }
    function w(A) {
      const e = A.length;
      if (65535 > e) return String.fromCharCode.apply(null, A);
      let t = "",
        r = 0,
        s = 65535;
      for (; r < e;) r + s > e && (s = e - r), t += String.fromCharCode.apply(null, A.subarray(r, r += s));
      return t;
    }
    A.exports = {
      dataURLProcessor: function (A) {
        r("data:" === A.protocol);
        let e = Q(A, !0);
        e = e.slice(5);
        const t = {
          position: 0
        };
        let s = E(",", e, t);
        const o = s.length;
        if (s = function (A, e = !0, t = !0) {
          return f(A, e, t, d);
        }(s, !0, !0), t.position >= e.length) return "failure";
        t.position++;
        let n = B(e.slice(o + 1));
        if (/;(\u0020){0,}base64$/i.test(s)) {
          if (n = function (A) {
            let e = (A = A.replace(i, "")).length;
            e % 4 == 0 && 61 === A.charCodeAt(e - 1) && (--e, 61 === A.charCodeAt(e - 1) && --e);
            if (e % 4 == 1) return "failure";
            if (/[^+/0-9A-Za-z]/.test(A.length === e ? A : A.substring(0, e))) return "failure";
            const t = Buffer.from(A, "base64");
            return new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
          }(w(n)), "failure" === n) return "failure";
          s = s.slice(0, -6), s = s.replace(/(\u0020)+$/, ""), s = s.slice(0, -1);
        }
        s.startsWith(";") && (s = "text/plain" + s);
        let a = C(s);
        return "failure" === a && (a = C("text/plain;charset=US-ASCII")), {
          mimeType: a,
          body: n
        };
      },
      URLSerializer: Q,
      collectASequenceOfCodePoints: g,
      collectASequenceOfCodePointsFast: E,
      stringPercentDecode: B,
      parseMIMEType: C,
      collectAnHTTPQuotedString: h,
      serializeAMimeType: function (A) {
        r("failure" !== A);
        const {
          parameters: e,
          essence: t
        } = A;
        let s = t;
        for (let [A, t] of e.entries()) s += ";", s += A, s += "=", o.test(t) || (t = t.replace(/(\\|")/g, "\\$1"), t = '"' + t, t += '"'), s += t;
        return s;
      },
      removeChars: f,
      removeHTTPWhitespace: u,
      minimizeSupportedMimeType: function (A) {
        switch (A.essence) {
          case "application/ecmascript":
          case "application/javascript":
          case "application/x-ecmascript":
          case "application/x-javascript":
          case "text/ecmascript":
          case "text/javascript":
          case "text/javascript1.0":
          case "text/javascript1.1":
          case "text/javascript1.2":
          case "text/javascript1.3":
          case "text/javascript1.4":
          case "text/javascript1.5":
          case "text/jscript":
          case "text/livescript":
          case "text/x-ecmascript":
          case "text/x-javascript":
            return "text/javascript";
          case "application/json":
          case "text/json":
            return "application/json";
          case "image/svg+xml":
            return "image/svg+xml";
          case "text/xml":
          case "application/xml":
            return "application/xml";
        }
        return A.subtype.endsWith("+json") ? "application/json" : A.subtype.endsWith("+xml") ? "application/xml" : "";
      },
      HTTP_TOKEN_CODEPOINTS: o,
      isomorphicDecode: w
    };
  }