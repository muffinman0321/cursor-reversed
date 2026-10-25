78078(A, e, t) {
    "use strict";

    const {
        extractBody: r,
        mixinBody: s,
        cloneBody: o,
        bodyUnusable: n
      } = t(33095),
      {
        Headers: i,
        fill: a,
        HeadersList: Q,
        setHeadersGuard: g,
        getHeadersGuard: E,
        setHeadersList: B,
        getHeadersList: c
      } = t(48969),
      {
        FinalizationRegistry: I
      } = t(59362)(),
      C = t(55201),
      h = t(57975),
      {
        isValidHTTPToken: l,
        sameOrigin: u,
        environmentSettingsObject: d
      } = t(48215),
      {
        forbiddenMethodsSet: f,
        corsSafeListedMethodsSet: w,
        referrerPolicy: y,
        requestRedirect: D,
        requestMode: p,
        requestCredentials: k,
        requestCache: R,
        requestDuplex: F
      } = t(99354),
      {
        kEnumerableProperty: m,
        normalizedMethodRecordsBase: b,
        normalizedMethodRecords: N
      } = C,
      {
        kHeaders: S,
        kSignal: M,
        kState: U,
        kDispatcher: L
      } = t(15978),
      {
        webidl: T
      } = t(43290),
      {
        URLSerializer: Y
      } = t(52603),
      {
        kConstruct: G
      } = t(76992),
      J = t(56970),
      {
        getMaxListeners: v,
        setMaxListeners: H,
        getEventListeners: V,
        defaultMaxListeners: x
      } = t(78474),
      W = Symbol("abortController"),
      O = new I(({
        signal: A,
        abort: e
      }) => {
        A.removeEventListener("abort", e);
      }),
      q = new WeakMap();
    function P(A) {
      return function e() {
        const t = A.deref();
        if (void 0 !== t) {
          O.unregister(e), this.removeEventListener("abort", e), t.abort(this.reason);
          const A = q.get(t.signal);
          if (void 0 !== A) {
            if (0 !== A.size) {
              for (const e of A) {
                const A = e.deref();
                void 0 !== A && A.abort(this.reason);
              }
              A.clear();
            }
            q.delete(t.signal);
          }
        }
      };
    }
    let Z = !1;
    class z {
      constructor(A, e = {}) {
        if (T.util.markAsUncloneable(this), A === G) return;
        const t = "Request constructor";
        T.argumentLengthCheck(arguments, 1, t), A = T.converters.RequestInfo(A, t, "input"), e = T.converters.RequestInit(e, t, "init");
        let s = null,
          o = null;
        const E = d.settingsObject.baseUrl;
        let I = null;
        if ("string" == typeof A) {
          let t;
          this[L] = e.dispatcher;
          try {
            t = new URL(A, E);
          } catch (e) {
            throw new TypeError("Failed to parse URL from " + A, {
              cause: e
            });
          }
          if (t.username || t.password) throw new TypeError("Request cannot be constructed from a URL that includes credentials: " + A);
          s = K({
            urlList: [t]
          }), o = "cors";
        } else this[L] = e.dispatcher || A[L], J(A instanceof z), s = A[U], I = A[M];
        const h = d.settingsObject.origin;
        let y = "client";
        if ("EnvironmentSettingsObject" === s.window?.constructor?.name && u(s.window, h) && (y = s.window), null != e.window) throw new TypeError(`'window' option '${y}' must be null`);
        "window" in e && (y = "no-window"), s = K({
          method: s.method,
          headersList: s.headersList,
          unsafeRequest: s.unsafeRequest,
          client: d.settingsObject,
          window: y,
          priority: s.priority,
          origin: s.origin,
          referrer: s.referrer,
          referrerPolicy: s.referrerPolicy,
          mode: s.mode,
          credentials: s.credentials,
          cache: s.cache,
          redirect: s.redirect,
          integrity: s.integrity,
          keepalive: s.keepalive,
          reloadNavigation: s.reloadNavigation,
          historyNavigation: s.historyNavigation,
          urlList: [...s.urlList]
        });
        const D = 0 !== Object.keys(e).length;
        if (D && ("navigate" === s.mode && (s.mode = "same-origin"), s.reloadNavigation = !1, s.historyNavigation = !1, s.origin = "client", s.referrer = "client", s.referrerPolicy = "", s.url = s.urlList[s.urlList.length - 1], s.urlList = [s.url]), void 0 !== e.referrer) {
          const A = e.referrer;
          if ("" === A) s.referrer = "no-referrer";else {
            let e;
            try {
              e = new URL(A, E);
            } catch (e) {
              throw new TypeError(`Referrer "${A}" is not a valid URL.`, {
                cause: e
              });
            }
            "about:" === e.protocol && "client" === e.hostname || h && !u(e, d.settingsObject.baseUrl) ? s.referrer = "client" : s.referrer = e;
          }
        }
        let p;
        if (void 0 !== e.referrerPolicy && (s.referrerPolicy = e.referrerPolicy), p = void 0 !== e.mode ? e.mode : o, "navigate" === p) throw T.errors.exception({
          header: "Request constructor",
          message: "invalid request mode navigate."
        });
        if (null != p && (s.mode = p), void 0 !== e.credentials && (s.credentials = e.credentials), void 0 !== e.cache && (s.cache = e.cache), "only-if-cached" === s.cache && "same-origin" !== s.mode) throw new TypeError("'only-if-cached' can be set only with 'same-origin' mode");
        if (void 0 !== e.redirect && (s.redirect = e.redirect), null != e.integrity && (s.integrity = String(e.integrity)), void 0 !== e.keepalive && (s.keepalive = Boolean(e.keepalive)), void 0 !== e.method) {
          let A = e.method;
          const t = N[A];
          if (void 0 !== t) s.method = t;else {
            if (!l(A)) throw new TypeError(`'${A}' is not a valid HTTP method.`);
            const e = A.toUpperCase();
            if (f.has(e)) throw new TypeError(`'${A}' HTTP method is unsupported.`);
            A = b[e] ?? A, s.method = A;
          }
          Z || "patch" !== s.method || (process.emitWarning("Using `patch` is highly likely to result in a `405 Method Not Allowed`. `PATCH` is much more likely to succeed.", {
            code: "UNDICI-FETCH-patch"
          }), Z = !0);
        }
        void 0 !== e.signal && (I = e.signal), this[U] = s;
        const k = new AbortController();
        if (this[M] = k.signal, null != I) {
          if (!I || "boolean" != typeof I.aborted || "function" != typeof I.addEventListener) throw new TypeError("Failed to construct 'Request': member signal is not of type AbortSignal.");
          if (I.aborted) k.abort(I.reason);else {
            this[W] = k;
            const A = P(new WeakRef(k));
            try {
              ("function" == typeof v && v(I) === x || V(I, "abort").length >= x) && H(1500, I);
            } catch {}
            C.addAbortListener(I, A), O.register(k, {
              signal: I,
              abort: A
            }, A);
          }
        }
        if (this[S] = new i(G), B(this[S], s.headersList), g(this[S], "request"), "no-cors" === p) {
          if (!w.has(s.method)) throw new TypeError(`'${s.method} is unsupported in no-cors mode.`);
          g(this[S], "request-no-cors");
        }
        if (D) {
          const A = c(this[S]),
            t = void 0 !== e.headers ? e.headers : new Q(A);
          if (A.clear(), t instanceof Q) {
            for (const {
              name: e,
              value: r
            } of t.rawValues()) A.append(e, r, !1);
            A.cookies = t.cookies;
          } else a(this[S], t);
        }
        const R = A instanceof z ? A[U].body : null;
        if (!(null == e.body && null == R || "GET" !== s.method && "HEAD" !== s.method)) throw new TypeError("Request with GET/HEAD method cannot have body.");
        let F = null;
        if (null != e.body) {
          const [A, t] = r(e.body, s.keepalive);
          F = A, t && !c(this[S]).contains("content-type", !0) && this[S].append("content-type", t);
        }
        const m = F ?? R;
        if (null != m && null == m.source) {
          if (null != F && null == e.duplex) throw new TypeError("RequestInit: duplex option is required when sending a body.");
          if ("same-origin" !== s.mode && "cors" !== s.mode) throw new TypeError('If request is made from ReadableStream, mode should be "same-origin" or "cors"');
          s.useCORSPreflightFlag = !0;
        }
        let Y = m;
        if (null == F && null != R) {
          if (n(A)) throw new TypeError("Cannot construct a Request with a Request object that has already been used.");
          const e = new TransformStream();
          R.stream.pipeThrough(e), Y = {
            source: R.source,
            length: R.length,
            stream: e.readable
          };
        }
        this[U].body = Y;
      }
      get method() {
        return T.brandCheck(this, z), this[U].method;
      }
      get url() {
        return T.brandCheck(this, z), Y(this[U].url);
      }
      get headers() {
        return T.brandCheck(this, z), this[S];
      }
      get destination() {
        return T.brandCheck(this, z), this[U].destination;
      }
      get referrer() {
        return T.brandCheck(this, z), "no-referrer" === this[U].referrer ? "" : "client" === this[U].referrer ? "about:client" : this[U].referrer.toString();
      }
      get referrerPolicy() {
        return T.brandCheck(this, z), this[U].referrerPolicy;
      }
      get mode() {
        return T.brandCheck(this, z), this[U].mode;
      }
      get credentials() {
        return this[U].credentials;
      }
      get cache() {
        return T.brandCheck(this, z), this[U].cache;
      }
      get redirect() {
        return T.brandCheck(this, z), this[U].redirect;
      }
      get integrity() {
        return T.brandCheck(this, z), this[U].integrity;
      }
      get keepalive() {
        return T.brandCheck(this, z), this[U].keepalive;
      }
      get isReloadNavigation() {
        return T.brandCheck(this, z), this[U].reloadNavigation;
      }
      get isHistoryNavigation() {
        return T.brandCheck(this, z), this[U].historyNavigation;
      }
      get signal() {
        return T.brandCheck(this, z), this[M];
      }
      get body() {
        return T.brandCheck(this, z), this[U].body ? this[U].body.stream : null;
      }
      get bodyUsed() {
        return T.brandCheck(this, z), !!this[U].body && C.isDisturbed(this[U].body.stream);
      }
      get duplex() {
        return T.brandCheck(this, z), "half";
      }
      clone() {
        if (T.brandCheck(this, z), n(this)) throw new TypeError("unusable");
        const A = X(this[U]),
          e = new AbortController();
        if (this.signal.aborted) e.abort(this.signal.reason);else {
          let A = q.get(this.signal);
          void 0 === A && (A = new Set(), q.set(this.signal, A));
          const t = new WeakRef(e);
          A.add(t), C.addAbortListener(e.signal, P(t));
        }
        return _(A, e.signal, E(this[S]));
      }
      [h.inspect.custom](A, e) {
        null === e.depth && (e.depth = 2), e.colors ??= !0;
        const t = {
          method: this.method,
          url: this.url,
          headers: this.headers,
          destination: this.destination,
          referrer: this.referrer,
          referrerPolicy: this.referrerPolicy,
          mode: this.mode,
          credentials: this.credentials,
          cache: this.cache,
          redirect: this.redirect,
          integrity: this.integrity,
          keepalive: this.keepalive,
          isReloadNavigation: this.isReloadNavigation,
          isHistoryNavigation: this.isHistoryNavigation,
          signal: this.signal
        };
        return `Request ${h.formatWithOptions(e, t)}`;
      }
    }
    function K(A) {
      return {
        method: A.method ?? "GET",
        localURLsOnly: A.localURLsOnly ?? !1,
        unsafeRequest: A.unsafeRequest ?? !1,
        body: A.body ?? null,
        client: A.client ?? null,
        reservedClient: A.reservedClient ?? null,
        replacesClientId: A.replacesClientId ?? "",
        window: A.window ?? "client",
        keepalive: A.keepalive ?? !1,
        serviceWorkers: A.serviceWorkers ?? "all",
        initiator: A.initiator ?? "",
        destination: A.destination ?? "",
        priority: A.priority ?? null,
        origin: A.origin ?? "client",
        policyContainer: A.policyContainer ?? "client",
        referrer: A.referrer ?? "client",
        referrerPolicy: A.referrerPolicy ?? "",
        mode: A.mode ?? "no-cors",
        useCORSPreflightFlag: A.useCORSPreflightFlag ?? !1,
        credentials: A.credentials ?? "same-origin",
        useCredentials: A.useCredentials ?? !1,
        cache: A.cache ?? "default",
        redirect: A.redirect ?? "follow",
        integrity: A.integrity ?? "",
        cryptoGraphicsNonceMetadata: A.cryptoGraphicsNonceMetadata ?? "",
        parserMetadata: A.parserMetadata ?? "",
        reloadNavigation: A.reloadNavigation ?? !1,
        historyNavigation: A.historyNavigation ?? !1,
        userActivation: A.userActivation ?? !1,
        taintedOrigin: A.taintedOrigin ?? !1,
        redirectCount: A.redirectCount ?? 0,
        responseTainting: A.responseTainting ?? "basic",
        preventNoCacheCacheControlHeaderModification: A.preventNoCacheCacheControlHeaderModification ?? !1,
        done: A.done ?? !1,
        timingAllowFailed: A.timingAllowFailed ?? !1,
        urlList: A.urlList,
        url: A.urlList[0],
        headersList: A.headersList ? new Q(A.headersList) : new Q()
      };
    }
    function X(A) {
      const e = K({
        ...A,
        body: null
      });
      return null != A.body && (e.body = o(e, A.body)), e;
    }
    function _(A, e, t) {
      const r = new z(G);
      return r[U] = A, r[M] = e, r[S] = new i(G), B(r[S], A.headersList), g(r[S], t), r;
    }
    s(z), Object.defineProperties(z.prototype, {
      method: m,
      url: m,
      headers: m,
      redirect: m,
      clone: m,
      signal: m,
      duplex: m,
      destination: m,
      body: m,
      bodyUsed: m,
      isHistoryNavigation: m,
      isReloadNavigation: m,
      keepalive: m,
      integrity: m,
      cache: m,
      credentials: m,
      attribute: m,
      referrerPolicy: m,
      referrer: m,
      mode: m,
      [Symbol.toStringTag]: {
        value: "Request",
        configurable: !0
      }
    }), T.converters.Request = T.interfaceConverter(z), T.converters.RequestInfo = function (A, e, t) {
      return "string" == typeof A ? T.converters.USVString(A, e, t) : A instanceof z ? T.converters.Request(A, e, t) : T.converters.USVString(A, e, t);
    }, T.converters.AbortSignal = T.interfaceConverter(AbortSignal), T.converters.RequestInit = T.dictionaryConverter([{
      key: "method",
      converter: T.converters.ByteString
    }, {
      key: "headers",
      converter: T.converters.HeadersInit
    }, {
      key: "body",
      converter: T.nullableConverter(T.converters.BodyInit)
    }, {
      key: "referrer",
      converter: T.converters.USVString
    }, {
      key: "referrerPolicy",
      converter: T.converters.DOMString,
      allowedValues: y
    }, {
      key: "mode",
      converter: T.converters.DOMString,
      allowedValues: p
    }, {
      key: "credentials",
      converter: T.converters.DOMString,
      allowedValues: k
    }, {
      key: "cache",
      converter: T.converters.DOMString,
      allowedValues: R
    }, {
      key: "redirect",
      converter: T.converters.DOMString,
      allowedValues: D
    }, {
      key: "integrity",
      converter: T.converters.DOMString
    }, {
      key: "keepalive",
      converter: T.converters.boolean
    }, {
      key: "signal",
      converter: T.nullableConverter(A => T.converters.AbortSignal(A, "RequestInit", "signal", {
        strict: !1
      }))
    }, {
      key: "window",
      converter: T.converters.any
    }, {
      key: "duplex",
      converter: T.converters.DOMString,
      allowedValues: F
    }, {
      key: "dispatcher",
      converter: T.converters.any
    }]), A.exports = {
      Request: z,
      makeRequest: K,
      fromInnerRequest: _,
      cloneRequest: X
    };
  },
  54768(A, e, t) {
    "use strict";

    const {
        Headers: r,
        HeadersList: s,
        fill: o,
        getHeadersGuard: n,
        setHeadersGuard: i,
        setHeadersList: a
      } = t(48969),
      {
        extractBody: Q,
        cloneBody: g,
        mixinBody: E,
        hasFinalizationRegistry: B,
        streamRegistry: c,
        bodyUnusable: I
      } = t(33095),
      C = t(55201),
      h = t(57975),
      {
        kEnumerableProperty: l
      } = C,
      {
        isValidReasonPhrase: u,
        isCancelled: d,
        isAborted: f,
        isBlobLike: w,
        serializeJavascriptValueToJSONString: y,
        isErrorLike: D,
        isomorphicEncode: p,
        environmentSettingsObject: k
      } = t(48215),
      {
        redirectStatusSet: R,
        nullBodyStatus: F
      } = t(99354),
      {
        kState: m,
        kHeaders: b
      } = t(15978),
      {
        webidl: N
      } = t(43290),
      {
        FormData: S
      } = t(41445),
      {
        URLSerializer: M
      } = t(52603),
      {
        kConstruct: U
      } = t(76992),
      L = t(56970),
      {
        types: T
      } = t(57975),
      Y = new TextEncoder("utf-8");
    class G {
      static error() {
        return O(H(), "immutable");
      }
      static json(A, e = {}) {
        N.argumentLengthCheck(arguments, 1, "Response.json"), null !== e && (e = N.converters.ResponseInit(e));
        const t = Y.encode(y(A)),
          r = Q(t),
          s = O(v({}), "response");
        return W(s, e, {
          body: r[0],
          type: "application/json"
        }), s;
      }
      static redirect(A, e = 302) {
        let t;
        N.argumentLengthCheck(arguments, 1, "Response.redirect"), A = N.converters.USVString(A), e = N.converters["unsigned short"](e);
        try {
          t = new URL(A, k.settingsObject.baseUrl);
        } catch (e) {
          throw new TypeError(`Failed to parse URL from ${A}`, {
            cause: e
          });
        }
        if (!R.has(e)) throw new RangeError(`Invalid status code ${e}`);
        const r = O(v({}), "immutable");
        r[m].status = e;
        const s = p(M(t));
        return r[m].headersList.append("location", s, !0), r;
      }
      constructor(A = null, e = {}) {
        if (N.util.markAsUncloneable(this), A === U) return;
        null !== A && (A = N.converters.BodyInit(A)), e = N.converters.ResponseInit(e), this[m] = v({}), this[b] = new r(U), i(this[b], "response"), a(this[b], this[m].headersList);
        let t = null;
        if (null != A) {
          const [e, r] = Q(A);
          t = {
            body: e,
            type: r
          };
        }
        W(this, e, t);
      }
      get type() {
        return N.brandCheck(this, G), this[m].type;
      }
      get url() {
        N.brandCheck(this, G);
        const A = this[m].urlList,
          e = A[A.length - 1] ?? null;
        return null === e ? "" : M(e, !0);
      }
      get redirected() {
        return N.brandCheck(this, G), this[m].urlList.length > 1;
      }
      get status() {
        return N.brandCheck(this, G), this[m].status;
      }
      get ok() {
        return N.brandCheck(this, G), this[m].status >= 200 && this[m].status <= 299;
      }
      get statusText() {
        return N.brandCheck(this, G), this[m].statusText;
      }
      get headers() {
        return N.brandCheck(this, G), this[b];
      }
      get body() {
        return N.brandCheck(this, G), this[m].body ? this[m].body.stream : null;
      }
      get bodyUsed() {
        return N.brandCheck(this, G), !!this[m].body && C.isDisturbed(this[m].body.stream);
      }
      clone() {
        if (N.brandCheck(this, G), I(this)) throw N.errors.exception({
          header: "Response.clone",
          message: "Body has already been consumed."
        });
        const A = J(this[m]);
        return B && this[m].body?.stream && c.register(this, new WeakRef(this[m].body.stream)), O(A, n(this[b]));
      }
      [h.inspect.custom](A, e) {
        null === e.depth && (e.depth = 2), e.colors ??= !0;
        const t = {
          status: this.status,
          statusText: this.statusText,
          headers: this.headers,
          body: this.body,
          bodyUsed: this.bodyUsed,
          ok: this.ok,
          redirected: this.redirected,
          type: this.type,
          url: this.url
        };
        return `Response ${h.formatWithOptions(e, t)}`;
      }
    }
    function J(A) {
      if (A.internalResponse) return x(J(A.internalResponse), A.type);
      const e = v({
        ...A,
        body: null
      });
      return null != A.body && (e.body = g(e, A.body)), e;
    }
    function v(A) {
      return {
        aborted: !1,
        rangeRequested: !1,
        timingAllowPassed: !1,
        requestIncludesCredentials: !1,
        type: "default",
        status: 200,
        timingInfo: null,
        cacheState: "",
        statusText: "",
        ...A,
        headersList: A?.headersList ? new s(A?.headersList) : new s(),
        urlList: A?.urlList ? [...A.urlList] : []
      };
    }
    function H(A) {
      return v({
        type: "error",
        status: 0,
        error: D(A) ? A : new Error(A ? String(A) : A),
        aborted: A && "AbortError" === A.name
      });
    }
    function V(A, e) {
      return e = {
        internalResponse: A,
        ...e
      }, new Proxy(A, {
        get: (A, t) => t in e ? e[t] : A[t],
        set: (A, t, r) => (L(!(t in e)), A[t] = r, !0)
      });
    }
    function x(A, e) {
      return "basic" === e ? V(A, {
        type: "basic",
        headersList: A.headersList
      }) : "cors" === e ? V(A, {
        type: "cors",
        headersList: A.headersList
      }) : "opaque" === e ? V(A, {
        type: "opaque",
        urlList: Object.freeze([]),
        status: 0,
        statusText: "",
        body: null
      }) : "opaqueredirect" === e ? V(A, {
        type: "opaqueredirect",
        status: 0,
        statusText: "",
        headersList: [],
        body: null
      }) : void L(!1);
    }
    function W(A, e, t) {
      if (null !== e.status && (e.status < 200 || e.status > 599)) throw new RangeError('init["status"] must be in the range of 200 to 599, inclusive.');
      if ("statusText" in e && null != e.statusText && !u(String(e.statusText))) throw new TypeError("Invalid statusText");
      if ("status" in e && null != e.status && (A[m].status = e.status), "statusText" in e && null != e.statusText && (A[m].statusText = e.statusText), "headers" in e && null != e.headers && o(A[b], e.headers), t) {
        if (F.includes(A.status)) throw N.errors.exception({
          header: "Response constructor",
          message: `Invalid response status code ${A.status}`
        });
        A[m].body = t.body, null == t.type || A[m].headersList.contains("content-type", !0) || A[m].headersList.append("content-type", t.type, !0);
      }
    }
    function O(A, e) {
      const t = new G(U);
      return t[m] = A, t[b] = new r(U), a(t[b], A.headersList), i(t[b], e), B && A.body?.stream && c.register(t, new WeakRef(A.body.stream)), t;
    }
    E(G), Object.defineProperties(G.prototype, {
      type: l,
      url: l,
      status: l,
      ok: l,
      redirected: l,
      statusText: l,
      headers: l,
      clone: l,
      body: l,
      bodyUsed: l,
      [Symbol.toStringTag]: {
        value: "Response",
        configurable: !0
      }
    }), Object.defineProperties(G, {
      json: l,
      redirect: l,
      error: l
    }), N.converters.ReadableStream = N.interfaceConverter(ReadableStream), N.converters.FormData = N.interfaceConverter(S), N.converters.URLSearchParams = N.interfaceConverter(URLSearchParams), N.converters.XMLHttpRequestBodyInit = function (A, e, t) {
      return "string" == typeof A ? N.converters.USVString(A, e, t) : w(A) ? N.converters.Blob(A, e, t, {
        strict: !1
      }) : ArrayBuffer.isView(A) || T.isArrayBuffer(A) ? N.converters.BufferSource(A, e, t) : C.isFormDataLike(A) ? N.converters.FormData(A, e, t, {
        strict: !1
      }) : A instanceof URLSearchParams ? N.converters.URLSearchParams(A, e, t) : N.converters.DOMString(A, e, t);
    }, N.converters.BodyInit = function (A, e, t) {
      return A instanceof ReadableStream ? N.converters.ReadableStream(A, e, t) : A?.[Symbol.asyncIterator] ? A : N.converters.XMLHttpRequestBodyInit(A, e, t);
    }, N.converters.ResponseInit = N.dictionaryConverter([{
      key: "status",
      converter: N.converters["unsigned short"],
      defaultValue: () => 200
    }, {
      key: "statusText",
      converter: N.converters.ByteString,
      defaultValue: () => ""
    }, {
      key: "headers",
      converter: N.converters.HeadersInit
    }]), A.exports = {
      isNetworkError: function (A) {
        return "error" === A.type && 0 === A.status;
      },
      makeNetworkError: H,
      makeResponse: v,
      makeAppropriateNetworkError: function (A, e = null) {
        return L(d(A)), f(A) ? H(Object.assign(new DOMException("The operation was aborted.", "AbortError"), {
          cause: e
        })) : H(Object.assign(new DOMException("Request was cancelled."), {
          cause: e
        }));
      },
      filterResponse: x,
      Response: G,
      cloneResponse: J,
      fromInnerResponse: O
    };
  },
  15978(A) {
    "use strict";

    A.exports = {
      kUrl: Symbol("url"),
      kHeaders: Symbol("headers"),
      kSignal: Symbol("signal"),
      kState: Symbol("state"),
      kDispatcher: Symbol("dispatcher")
    };
  }