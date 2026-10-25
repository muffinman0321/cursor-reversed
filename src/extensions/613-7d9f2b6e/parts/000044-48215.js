48215(A, e, t) {
    "use strict";

    const {
        Transform: r
      } = t(57075),
      s = t(38522),
      {
        redirectStatusSet: o,
        referrerPolicySet: n,
        badPortsSet: i
      } = t(99354),
      {
        getGlobalOrigin: a
      } = t(12808),
      {
        collectASequenceOfCodePoints: Q,
        collectAnHTTPQuotedString: g,
        removeChars: E,
        parseMIMEType: B
      } = t(52603),
      {
        performance: c
      } = t(643),
      {
        isBlobLike: I,
        ReadableStreamFrom: C,
        isValidHTTPToken: h,
        normalizedMethodRecordsBase: l
      } = t(55201),
      u = t(56970),
      {
        isUint8Array: d
      } = t(73429),
      {
        webidl: f
      } = t(43290);
    let w,
      y = [];
    try {
      w = t(77598);
      const A = ["sha256", "sha384", "sha512"];
      y = w.getHashes().filter(e => A.includes(e));
    } catch {}
    function D(A) {
      const e = A.urlList,
        t = e.length;
      return 0 === t ? null : e[t - 1].toString();
    }
    function p(A) {
      for (let e = 0; e < A.length; ++e) {
        const t = A.charCodeAt(e);
        if (t > 126 || t < 32) return !1;
      }
      return !0;
    }
    function k(A) {
      return A.urlList[A.urlList.length - 1];
    }
    const R = h;
    function F(A) {
      return !1 === ("\t" === A[0] || " " === A[0] || "\t" === A[A.length - 1] || " " === A[A.length - 1] || A.includes("\n") || A.includes("\r") || A.includes("\0"));
    }
    function m(A, e) {
      return A;
    }
    function b() {
      return {
        referrerPolicy: "strict-origin-when-cross-origin"
      };
    }
    function N(A, e) {
      return u(A instanceof URL), "file:" === (A = new URL(A)).protocol || "about:" === A.protocol || "blank:" === A.protocol ? "no-referrer" : (A.username = "", A.password = "", A.hash = "", e && (A.pathname = "", A.search = ""), A);
    }
    function S(A) {
      return A instanceof URL && ("about:blank" === A.href || "about:srcdoc" === A.href || "data:" === A.protocol || "file:" === A.protocol || function (A) {
        if (null == A || "null" === A) return !1;
        const e = new URL(A);
        if ("https:" === e.protocol || "wss:" === e.protocol) return !0;
        if (/^127(?:\.[0-9]+){0,2}\.[0-9]+$|^\[(?:0*:)*?:?0*1\]$/.test(e.hostname) || "localhost" === e.hostname || e.hostname.includes("localhost.") || e.hostname.endsWith(".localhost")) return !0;
        return !1;
      }(A.origin));
    }
    const M = /(?<algo>sha256|sha384|sha512)-((?<hash>[A-Za-z0-9+/]+|[A-Za-z0-9_-]+)={0,2}(?:\s|$)( +[!-~]*)?)?/i;
    function U(A) {
      const e = [];
      let t = !0;
      for (const r of A.split(" ")) {
        t = !1;
        const A = M.exec(r);
        if (null === A || void 0 === A.groups || void 0 === A.groups.algo) continue;
        const s = A.groups.algo.toLowerCase();
        y.includes(s) && e.push(A.groups);
      }
      return !0 === t ? "no metadata" : e;
    }
    function L(A, e) {
      if (A.length !== e.length) return !1;
      for (let t = 0; t < A.length; ++t) if (A[t] !== e[t]) {
        if ("+" === A[t] && "-" === e[t] || "/" === A[t] && "_" === e[t]) continue;
        return !1;
      }
      return !0;
    }
    function T(A, e) {
      return A.origin === e.origin && "null" === A.origin || A.protocol === e.protocol && A.hostname === e.hostname && A.port === e.port;
    }
    const Y = Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));
    function G(A, e, t = 0, r = 1) {
      class s {
        #q;
        #P;
        #Z;
        constructor(A, e) {
          this.#q = A, this.#P = e, this.#Z = 0;
        }
        next() {
          if ("object" != typeof this || null === this || !(#q in this)) throw new TypeError(`'next' called on an object that does not implement interface ${A} Iterator.`);
          const s = this.#Z,
            o = this.#q[e];
          if (s >= o.length) return {
            value: void 0,
            done: !0
          };
          const {
            [t]: n,
            [r]: i
          } = o[s];
          let a;
          switch (this.#Z = s + 1, this.#P) {
            case "key":
              a = n;
              break;
            case "value":
              a = i;
              break;
            case "key+value":
              a = [n, i];
          }
          return {
            value: a,
            done: !1
          };
        }
      }
      return delete s.prototype.constructor, Object.setPrototypeOf(s.prototype, Y), Object.defineProperties(s.prototype, {
        [Symbol.toStringTag]: {
          writable: !1,
          enumerable: !1,
          configurable: !0,
          value: `${A} Iterator`
        },
        next: {
          writable: !0,
          enumerable: !0,
          configurable: !0
        }
      }), function (A, e) {
        return new s(A, e);
      };
    }
    const J = /[^\x00-\xFF]/;
    function v(A) {
      return u(!J.test(A)), A;
    }
    async function H(A) {
      const e = [];
      let t = 0;
      for (;;) {
        const {
          done: r,
          value: s
        } = await A.read();
        if (r) return Buffer.concat(e, t);
        if (!d(s)) throw new TypeError("Received non-Uint8Array chunk");
        e.push(s), t += s.length;
      }
    }
    function V(A) {
      return "string" == typeof A && ":" === A[5] && "h" === A[0] && "t" === A[1] && "t" === A[2] && "p" === A[3] && "s" === A[4] || "https:" === A.protocol;
    }
    function x(A) {
      u("protocol" in A);
      const e = A.protocol;
      return "http:" === e || "https:" === e;
    }
    class W extends r {
      #z;
      constructor(A) {
        super(), this.#z = A;
      }
      _transform(A, e, t) {
        if (!this._inflateStream) {
          if (0 === A.length) return void t();
          this._inflateStream = 8 == (15 & A[0]) ? s.createInflate(this.#z) : s.createInflateRaw(this.#z), this._inflateStream.on("data", this.push.bind(this)), this._inflateStream.on("end", () => this.push(null)), this._inflateStream.on("error", A => this.destroy(A));
        }
        this._inflateStream.write(A, e, t);
      }
      _final(A) {
        this._inflateStream && (this._inflateStream.end(), this._inflateStream = null), A();
      }
    }
    function O(A, e) {
      const t = e.get(A, !0);
      return null === t ? null : function (A) {
        const e = A,
          t = {
            position: 0
          },
          r = [];
        let s = "";
        for (; t.position < e.length;) {
          if (s += Q(A => '"' !== A && "," !== A, e, t), t.position < e.length) if (34 === e.charCodeAt(t.position)) {
            if (s += g(e, t), t.position < e.length) continue;
          } else u(44 === e.charCodeAt(t.position)), t.position++;
          s = E(s, !0, !0, A => 9 === A || 32 === A), r.push(s), s = "";
        }
        return r;
      }(t);
    }
    const q = new TextDecoder();
    class P {
      get baseUrl() {
        return a();
      }
      get origin() {
        return this.baseUrl?.origin;
      }
      policyContainer = {
        referrerPolicy: "strict-origin-when-cross-origin"
      };
    }
    const Z = new class {
      settingsObject = new P();
    }();
    A.exports = {
      isAborted: function (A) {
        return "aborted" === A.controller.state;
      },
      isCancelled: function (A) {
        return "aborted" === A.controller.state || "terminated" === A.controller.state;
      },
      isValidEncodedURL: p,
      createDeferredPromise: function () {
        let A, e;
        return {
          promise: new Promise((t, r) => {
            A = t, e = r;
          }),
          resolve: A,
          reject: e
        };
      },
      ReadableStreamFrom: C,
      tryUpgradeRequestToAPotentiallyTrustworthyURL: function (A) {},
      clampAndCoarsenConnectionTimingInfo: function (A, e, t) {
        return !A?.startTime || A.startTime < e ? {
          domainLookupStartTime: e,
          domainLookupEndTime: e,
          connectionStartTime: e,
          connectionEndTime: e,
          secureConnectionStartTime: e,
          ALPNNegotiatedProtocol: A?.ALPNNegotiatedProtocol
        } : {
          domainLookupStartTime: m(A.domainLookupStartTime),
          domainLookupEndTime: m(A.domainLookupEndTime),
          connectionStartTime: m(A.connectionStartTime),
          connectionEndTime: m(A.connectionEndTime),
          secureConnectionStartTime: m(A.secureConnectionStartTime),
          ALPNNegotiatedProtocol: A.ALPNNegotiatedProtocol
        };
      },
      coarsenedSharedCurrentTime: function (A) {
        return m(c.now());
      },
      determineRequestsReferrer: function (A) {
        const e = A.referrerPolicy;
        u(e);
        let t = null;
        if ("client" === A.referrer) {
          const A = a();
          if (!A || "null" === A.origin) return "no-referrer";
          t = new URL(A);
        } else A.referrer instanceof URL && (t = A.referrer);
        let r = N(t);
        const s = N(t, !0);
        r.toString().length > 4096 && (r = s);
        const o = T(A, r),
          n = S(r) && !S(A.url);
        switch (e) {
          case "origin":
            return null != s ? s : N(t, !0);
          case "unsafe-url":
            return r;
          case "same-origin":
            return o ? s : "no-referrer";
          case "origin-when-cross-origin":
            return o ? r : s;
          case "strict-origin-when-cross-origin":
            {
              const e = k(A);
              return T(r, e) ? r : S(r) && !S(e) ? "no-referrer" : s;
            }
          default:
            return n ? "no-referrer" : s;
        }
      },
      makePolicyContainer: b,
      clonePolicyContainer: function (A) {
        return {
          referrerPolicy: A.referrerPolicy
        };
      },
      appendFetchMetadata: function (A) {
        let e = null;
        e = A.mode, A.headersList.set("sec-fetch-mode", e, !0);
      },
      appendRequestOriginHeader: function (A) {
        let e = A.origin;
        if ("client" !== e && void 0 !== e) if ("cors" === A.responseTainting || "websocket" === A.mode) A.headersList.append("origin", e, !0);else if ("GET" !== A.method && "HEAD" !== A.method) {
          switch (A.referrerPolicy) {
            case "no-referrer":
              e = null;
              break;
            case "no-referrer-when-downgrade":
            case "strict-origin":
            case "strict-origin-when-cross-origin":
              A.origin && V(A.origin) && !V(k(A)) && (e = null);
              break;
            case "same-origin":
              T(A, k(A)) || (e = null);
          }
          A.headersList.append("origin", e, !0);
        }
      },
      TAOCheck: function () {
        return "success";
      },
      corsCheck: function () {
        return "success";
      },
      crossOriginResourcePolicyCheck: function () {
        return "allowed";
      },
      createOpaqueTimingInfo: function (A) {
        return {
          startTime: A.startTime ?? 0,
          redirectStartTime: 0,
          redirectEndTime: 0,
          postRedirectStartTime: A.startTime ?? 0,
          finalServiceWorkerStartTime: 0,
          finalNetworkResponseStartTime: 0,
          finalNetworkRequestStartTime: 0,
          endTime: 0,
          encodedBodySize: 0,
          decodedBodySize: 0,
          finalConnectionTimingInfo: null
        };
      },
      setRequestReferrerPolicyOnRedirect: function (A, e) {
        const {
            headersList: t
          } = e,
          r = (t.get("referrer-policy", !0) ?? "").split(",");
        let s = "";
        if (r.length > 0) for (let A = r.length; 0 !== A; A--) {
          const e = r[A - 1].trim();
          if (n.has(e)) {
            s = e;
            break;
          }
        }
        "" !== s && (A.referrerPolicy = s);
      },
      isValidHTTPToken: h,
      requestBadPort: function (A) {
        const e = k(A);
        return x(e) && i.has(e.port) ? "blocked" : "allowed";
      },
      requestCurrentURL: k,
      responseURL: D,
      responseLocationURL: function (A, e) {
        if (!o.has(A.status)) return null;
        let t = A.headersList.get("location", !0);
        var r;
        return null !== t && F(t) && (p(t) || (r = t, t = Buffer.from(r, "binary").toString("utf8")), t = new URL(t, D(A))), t && !t.hash && (t.hash = e), t;
      },
      isBlobLike: I,
      isURLPotentiallyTrustworthy: S,
      isValidReasonPhrase: function (A) {
        for (let e = 0; e < A.length; ++e) {
          const t = A.charCodeAt(e);
          if (!(9 === t || t >= 32 && t <= 126 || t >= 128 && t <= 255)) return !1;
        }
        return !0;
      },
      sameOrigin: T,
      normalizeMethod: function (A) {
        return l[A.toLowerCase()] ?? A;
      },
      serializeJavascriptValueToJSONString: function (A) {
        const e = JSON.stringify(A);
        if (void 0 === e) throw new TypeError("Value is not JSON serializable");
        return u("string" == typeof e), e;
      },
      iteratorMixin: function (A, e, t, r = 0, s = 1) {
        const o = G(A, t, r, s),
          n = {
            keys: {
              writable: !0,
              enumerable: !0,
              configurable: !0,
              value: function () {
                return f.brandCheck(this, e), o(this, "key");
              }
            },
            values: {
              writable: !0,
              enumerable: !0,
              configurable: !0,
              value: function () {
                return f.brandCheck(this, e), o(this, "value");
              }
            },
            entries: {
              writable: !0,
              enumerable: !0,
              configurable: !0,
              value: function () {
                return f.brandCheck(this, e), o(this, "key+value");
              }
            },
            forEach: {
              writable: !0,
              enumerable: !0,
              configurable: !0,
              value: function (t, r = globalThis) {
                if (f.brandCheck(this, e), f.argumentLengthCheck(arguments, 1, `${A}.forEach`), "function" != typeof t) throw new TypeError(`Failed to execute 'forEach' on '${A}': parameter 1 is not of type 'Function'.`);
                for (const {
                  0: A,
                  1: e
                } of o(this, "key+value")) t.call(r, e, A, this);
              }
            }
          };
        return Object.defineProperties(e.prototype, {
          ...n,
          [Symbol.iterator]: {
            writable: !0,
            enumerable: !1,
            configurable: !0,
            value: n.entries.value
          }
        });
      },
      createIterator: G,
      isValidHeaderName: R,
      isValidHeaderValue: F,
      isErrorLike: function (A) {
        return A instanceof Error || "Error" === A?.constructor?.name || "DOMException" === A?.constructor?.name;
      },
      fullyReadBody: async function (A, e, t) {
        const r = e,
          s = t;
        let o;
        try {
          o = A.stream.getReader();
        } catch (A) {
          return void s(A);
        }
        try {
          r(await H(o));
        } catch (A) {
          s(A);
        }
      },
      bytesMatch: function (A, e) {
        if (void 0 === w) return !0;
        const t = U(e);
        if ("no metadata" === t) return !0;
        if (0 === t.length) return !0;
        const r = function (A) {
            let e = A[0].algo;
            if ("5" === e[3]) return e;
            for (let t = 1; t < A.length; ++t) {
              const r = A[t];
              if ("5" === r.algo[3]) {
                e = "sha512";
                break;
              }
              "3" !== e[3] && "3" === r.algo[3] && (e = "sha384");
            }
            return e;
          }(t),
          s = function (A, e) {
            if (1 === A.length) return A;
            let t = 0;
            for (let r = 0; r < A.length; ++r) A[r].algo === e && (A[t++] = A[r]);
            return A.length = t, A;
          }(t, r);
        for (const e of s) {
          const t = e.algo,
            r = e.hash;
          let s = w.createHash(t).update(A).digest("base64");
          if ("=" === s[s.length - 1] && (s = "=" === s[s.length - 2] ? s.slice(0, -2) : s.slice(0, -1)), L(s, r)) return !0;
        }
        return !1;
      },
      isReadableStreamLike: function (A) {
        return A instanceof ReadableStream || "ReadableStream" === A[Symbol.toStringTag] && "function" == typeof A.tee;
      },
      readableStreamClose: function (A) {
        try {
          A.close(), A.byobRequest?.respond(0);
        } catch (A) {
          if (!A.message.includes("Controller is already closed") && !A.message.includes("ReadableStream is already closed")) throw A;
        }
      },
      isomorphicEncode: v,
      urlIsLocal: function (A) {
        u("protocol" in A);
        const e = A.protocol;
        return "about:" === e || "blob:" === e || "data:" === e;
      },
      urlHasHttpsScheme: V,
      urlIsHttpHttpsScheme: x,
      readAllBytes: H,
      simpleRangeHeaderValue: function (A, e) {
        const t = A;
        if (!t.startsWith("bytes")) return "failure";
        const r = {
          position: 5
        };
        if (e && Q(A => "\t" === A || " " === A, t, r), 61 !== t.charCodeAt(r.position)) return "failure";
        r.position++, e && Q(A => "\t" === A || " " === A, t, r);
        const s = Q(A => {
            const e = A.charCodeAt(0);
            return e >= 48 && e <= 57;
          }, t, r),
          o = s.length ? Number(s) : null;
        if (e && Q(A => "\t" === A || " " === A, t, r), 45 !== t.charCodeAt(r.position)) return "failure";
        r.position++, e && Q(A => "\t" === A || " " === A, t, r);
        const n = Q(A => {
            const e = A.charCodeAt(0);
            return e >= 48 && e <= 57;
          }, t, r),
          i = n.length ? Number(n) : null;
        return r.position < t.length || null === i && null === o || o > i ? "failure" : {
          rangeStartValue: o,
          rangeEndValue: i
        };
      },
      buildContentRange: function (A, e, t) {
        let r = "bytes ";
        return r += v(`${A}`), r += "-", r += v(`${e}`), r += "/", r += v(`${t}`), r;
      },
      parseMetadata: U,
      createInflate: function (A) {
        return new W(A);
      },
      extractMimeType: function (A) {
        let e = null,
          t = null,
          r = null;
        const s = O("content-type", A);
        if (null === s) return "failure";
        for (const A of s) {
          const s = B(A);
          "failure" !== s && "*/*" !== s.essence && (r = s, r.essence !== t ? (e = null, r.parameters.has("charset") && (e = r.parameters.get("charset")), t = r.essence) : r.parameters.has("charset") || null === e || r.parameters.set("charset", e));
        }
        return r ?? "failure";
      },
      getDecodeSplit: O,
      utf8DecodeBytes: function (A) {
        return 0 === A.length ? "" : (239 === A[0] && 187 === A[1] && 191 === A[2] && (A = A.subarray(3)), q.decode(A));
      },
      environmentSettingsObject: Z
    };
  },
  43290(A, e, t) {
    "use strict";

    const {
        types: r,
        inspect: s
      } = t(57975),
      {
        markAsUncloneable: o
      } = t(75919),
      {
        toUSVString: n
      } = t(55201),
      i = {
        converters: {},
        util: {},
        errors: {}
      };
    i.errors.exception = function (A) {
      return new TypeError(`${A.header}: ${A.message}`);
    }, i.errors.conversionFailed = function (A) {
      const e = 1 === A.types.length ? "" : " one of",
        t = `${A.argument} could not be converted to${e}: ${A.types.join(", ")}.`;
      return i.errors.exception({
        header: A.prefix,
        message: t
      });
    }, i.errors.invalidArgument = function (A) {
      return i.errors.exception({
        header: A.prefix,
        message: `"${A.value}" is an invalid ${A.type}.`
      });
    }, i.brandCheck = function (A, e, t) {
      if (!1 !== t?.strict) {
        if (!(A instanceof e)) {
          const A = new TypeError("Illegal invocation");
          throw A.code = "ERR_INVALID_THIS", A;
        }
      } else if (A?.[Symbol.toStringTag] !== e.prototype[Symbol.toStringTag]) {
        const A = new TypeError("Illegal invocation");
        throw A.code = "ERR_INVALID_THIS", A;
      }
    }, i.argumentLengthCheck = function ({
      length: A
    }, e, t) {
      if (A < e) throw i.errors.exception({
        message: `${e} argument${1 !== e ? "s" : ""} required, but${A ? " only" : ""} ${A} found.`,
        header: t
      });
    }, i.illegalConstructor = function () {
      throw i.errors.exception({
        header: "TypeError",
        message: "Illegal constructor"
      });
    }, i.util.Type = function (A) {
      switch (typeof A) {
        case "undefined":
          return "Undefined";
        case "boolean":
          return "Boolean";
        case "string":
          return "String";
        case "symbol":
          return "Symbol";
        case "number":
          return "Number";
        case "bigint":
          return "BigInt";
        case "function":
        case "object":
          return null === A ? "Null" : "Object";
      }
    }, i.util.markAsUncloneable = o || (() => {}), i.util.ConvertToInt = function (A, e, t, r) {
      let s, o;
      64 === e ? (s = Math.pow(2, 53) - 1, o = "unsigned" === t ? 0 : Math.pow(-2, 53) + 1) : "unsigned" === t ? (o = 0, s = Math.pow(2, e) - 1) : (o = Math.pow(-2, e) - 1, s = Math.pow(2, e - 1) - 1);
      let n = Number(A);
      if (0 === n && (n = 0), !0 === r?.enforceRange) {
        if (Number.isNaN(n) || n === Number.POSITIVE_INFINITY || n === Number.NEGATIVE_INFINITY) throw i.errors.exception({
          header: "Integer conversion",
          message: `Could not convert ${i.util.Stringify(A)} to an integer.`
        });
        if (n = i.util.IntegerPart(n), n < o || n > s) throw i.errors.exception({
          header: "Integer conversion",
          message: `Value must be between ${o}-${s}, got ${n}.`
        });
        return n;
      }
      return Number.isNaN(n) || !0 !== r?.clamp ? Number.isNaN(n) || 0 === n && Object.is(0, n) || n === Number.POSITIVE_INFINITY || n === Number.NEGATIVE_INFINITY ? 0 : (n = i.util.IntegerPart(n), n %= Math.pow(2, e), "signed" === t && n >= Math.pow(2, e) - 1 ? n - Math.pow(2, e) : n) : (n = Math.min(Math.max(n, o), s), n = Math.floor(n) % 2 == 0 ? Math.floor(n) : Math.ceil(n), n);
    }, i.util.IntegerPart = function (A) {
      const e = Math.floor(Math.abs(A));
      return A < 0 ? -1 * e : e;
    }, i.util.Stringify = function (A) {
      switch (i.util.Type(A)) {
        case "Symbol":
          return `Symbol(${A.description})`;
        case "Object":
          return s(A);
        case "String":
          return `"${A}"`;
        default:
          return `${A}`;
      }
    }, i.sequenceConverter = function (A) {
      return (e, t, r, s) => {
        if ("Object" !== i.util.Type(e)) throw i.errors.exception({
          header: t,
          message: `${r} (${i.util.Stringify(e)}) is not iterable.`
        });
        const o = "function" == typeof s ? s() : e?.[Symbol.iterator]?.(),
          n = [];
        let a = 0;
        if (void 0 === o || "function" != typeof o.next) throw i.errors.exception({
          header: t,
          message: `${r} is not iterable.`
        });
        for (;;) {
          const {
            done: e,
            value: s
          } = o.next();
          if (e) break;
          n.push(A(s, t, `${r}[${a++}]`));
        }
        return n;
      };
    }, i.recordConverter = function (A, e) {
      return (t, s, o) => {
        if ("Object" !== i.util.Type(t)) throw i.errors.exception({
          header: s,
          message: `${o} ("${i.util.Type(t)}") is not an Object.`
        });
        const n = {};
        if (!r.isProxy(t)) {
          const r = [...Object.getOwnPropertyNames(t), ...Object.getOwnPropertySymbols(t)];
          for (const i of r) {
            const r = A(i, s, o),
              a = e(t[i], s, o);
            n[r] = a;
          }
          return n;
        }
        const a = Reflect.ownKeys(t);
        for (const r of a) {
          const i = Reflect.getOwnPropertyDescriptor(t, r);
          if (i?.enumerable) {
            const i = A(r, s, o),
              a = e(t[r], s, o);
            n[i] = a;
          }
        }
        return n;
      };
    }, i.interfaceConverter = function (A) {
      return (e, t, r, s) => {
        if (!1 !== s?.strict && !(e instanceof A)) throw i.errors.exception({
          header: t,
          message: `Expected ${r} ("${i.util.Stringify(e)}") to be an instance of ${A.name}.`
        });
        return e;
      };
    }, i.dictionaryConverter = function (A) {
      return (e, t, r) => {
        const s = i.util.Type(e),
          o = {};
        if ("Null" === s || "Undefined" === s) return o;
        if ("Object" !== s) throw i.errors.exception({
          header: t,
          message: `Expected ${e} to be one of: Null, Undefined, Object.`
        });
        for (const s of A) {
          const {
            key: A,
            defaultValue: n,
            required: a,
            converter: Q
          } = s;
          if (!0 === a && !Object.hasOwn(e, A)) throw i.errors.exception({
            header: t,
            message: `Missing required key "${A}".`
          });
          let g = e[A];
          const E = Object.hasOwn(s, "defaultValue");
          if (E && null !== g && (g ??= n()), a || E || void 0 !== g) {
            if (g = Q(g, t, `${r}.${A}`), s.allowedValues && !s.allowedValues.includes(g)) throw i.errors.exception({
              header: t,
              message: `${g} is not an accepted type. Expected one of ${s.allowedValues.join(", ")}.`
            });
            o[A] = g;
          }
        }
        return o;
      };
    }, i.nullableConverter = function (A) {
      return (e, t, r) => null === e ? e : A(e, t, r);
    }, i.converters.DOMString = function (A, e, t, r) {
      if (null === A && r?.legacyNullToEmptyString) return "";
      if ("symbol" == typeof A) throw i.errors.exception({
        header: e,
        message: `${t} is a symbol, which cannot be converted to a DOMString.`
      });
      return String(A);
    }, i.converters.ByteString = function (A, e, t) {
      const r = i.converters.DOMString(A, e, t);
      for (let A = 0; A < r.length; A++) if (r.charCodeAt(A) > 255) throw new TypeError(`Cannot convert argument to a ByteString because the character at index ${A} has a value of ${r.charCodeAt(A)} which is greater than 255.`);
      return r;
    }, i.converters.USVString = n, i.converters.boolean = function (A) {
      return Boolean(A);
    }, i.converters.any = function (A) {
      return A;
    }, i.converters["long long"] = function (A, e, t) {
      return i.util.ConvertToInt(A, 64, "signed", void 0, e, t);
    }, i.converters["unsigned long long"] = function (A, e, t) {
      return i.util.ConvertToInt(A, 64, "unsigned", void 0, e, t);
    }, i.converters["unsigned long"] = function (A, e, t) {
      return i.util.ConvertToInt(A, 32, "unsigned", void 0, e, t);
    }, i.converters["unsigned short"] = function (A, e, t, r) {
      return i.util.ConvertToInt(A, 16, "unsigned", r, e, t);
    }, i.converters.ArrayBuffer = function (A, e, t, s) {
      if ("Object" !== i.util.Type(A) || !r.isAnyArrayBuffer(A)) throw i.errors.conversionFailed({
        prefix: e,
        argument: `${t} ("${i.util.Stringify(A)}")`,
        types: ["ArrayBuffer"]
      });
      if (!1 === s?.allowShared && r.isSharedArrayBuffer(A)) throw i.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
      if (A.resizable || A.growable) throw i.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
      return A;
    }, i.converters.TypedArray = function (A, e, t, s, o) {
      if ("Object" !== i.util.Type(A) || !r.isTypedArray(A) || A.constructor.name !== e.name) throw i.errors.conversionFailed({
        prefix: t,
        argument: `${s} ("${i.util.Stringify(A)}")`,
        types: [e.name]
      });
      if (!1 === o?.allowShared && r.isSharedArrayBuffer(A.buffer)) throw i.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
      if (A.buffer.resizable || A.buffer.growable) throw i.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
      return A;
    }, i.converters.DataView = function (A, e, t, s) {
      if ("Object" !== i.util.Type(A) || !r.isDataView(A)) throw i.errors.exception({
        header: e,
        message: `${t} is not a DataView.`
      });
      if (!1 === s?.allowShared && r.isSharedArrayBuffer(A.buffer)) throw i.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
      if (A.buffer.resizable || A.buffer.growable) throw i.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
      return A;
    }, i.converters.BufferSource = function (A, e, t, s) {
      if (r.isAnyArrayBuffer(A)) return i.converters.ArrayBuffer(A, e, t, {
        ...s,
        allowShared: !1
      });
      if (r.isTypedArray(A)) return i.converters.TypedArray(A, A.constructor, e, t, {
        ...s,
        allowShared: !1
      });
      if (r.isDataView(A)) return i.converters.DataView(A, e, t, {
        ...s,
        allowShared: !1
      });
      throw i.errors.conversionFailed({
        prefix: e,
        argument: `${t} ("${i.util.Stringify(A)}")`,
        types: ["BufferSource"]
      });
    }, i.converters["sequence<ByteString>"] = i.sequenceConverter(i.converters.ByteString), i.converters["sequence<sequence<ByteString>>"] = i.sequenceConverter(i.converters["sequence<ByteString>"]), i.converters["record<ByteString, ByteString>"] = i.recordConverter(i.converters.ByteString, i.converters.ByteString), A.exports = {
      webidl: i
    };
  }