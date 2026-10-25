45035(A, e) {
    "use strict";

    e.enumToMap = void 0, e.enumToMap = function (A) {
      const e = {};
      return Object.keys(A).forEach(t => {
        const r = A[t];
        "number" == typeof r && (e[t] = r);
      }), e;
    };
  },
  86140(A, e, t) {
    "use strict";

    const {
        kClients: r
      } = t(76992),
      s = t(16618),
      {
        kAgent: o,
        kMockAgentSet: n,
        kMockAgentGet: i,
        kDispatches: a,
        kIsMockActive: Q,
        kNetConnect: g,
        kGetNetConnect: E,
        kOptions: B,
        kFactory: c
      } = t(53304),
      I = t(8026),
      C = t(76599),
      {
        matchValue: h,
        buildMockOptions: l
      } = t(61452),
      {
        InvalidArgumentError: u,
        UndiciError: d
      } = t(38238),
      f = t(47510),
      w = t(20060),
      y = t(94651);
    A.exports = class extends f {
      constructor(A) {
        if (super(A), this[g] = !0, this[Q] = !0, A?.agent && "function" != typeof A.agent.dispatch) throw new u("Argument opts.agent must implement Agent");
        const e = A?.agent ? A.agent : new s(A);
        this[o] = e, this[r] = e[r], this[B] = l(A);
      }
      get(A) {
        let e = this[i](A);
        return e || (e = this[c](A), this[n](A, e)), e;
      }
      dispatch(A, e) {
        return this.get(A.origin), this[o].dispatch(A, e);
      }
      async close() {
        await this[o].close(), this[r].clear();
      }
      deactivate() {
        this[Q] = !1;
      }
      activate() {
        this[Q] = !0;
      }
      enableNetConnect(A) {
        if ("string" == typeof A || "function" == typeof A || A instanceof RegExp) Array.isArray(this[g]) ? this[g].push(A) : this[g] = [A];else {
          if (void 0 !== A) throw new u("Unsupported matcher. Must be one of String|Function|RegExp.");
          this[g] = !0;
        }
      }
      disableNetConnect() {
        this[g] = !1;
      }
      get isMockActive() {
        return this[Q];
      }
      [n](A, e) {
        this[r].set(A, e);
      }
      [c](A) {
        const e = Object.assign({
          agent: this
        }, this[B]);
        return this[B] && 1 === this[B].connections ? new I(A, e) : new C(A, e);
      }
      [i](A) {
        const e = this[r].get(A);
        if (e) return e;
        if ("string" != typeof A) {
          const e = this[c]("http://localhost:9999");
          return this[n](A, e), e;
        }
        for (const [e, t] of Array.from(this[r])) if (t && "string" != typeof e && h(e, A)) {
          const e = this[c](A);
          return this[n](A, e), e[a] = t[a], e;
        }
      }
      [E]() {
        return this[g];
      }
      pendingInterceptors() {
        const A = this[r];
        return Array.from(A.entries()).flatMap(([A, e]) => e[a].map(e => ({
          ...e,
          origin: A
        }))).filter(({
          pending: A
        }) => A);
      }
      assertNoPendingInterceptors({
        pendingInterceptorsFormatter: A = new y()
      } = {}) {
        const e = this.pendingInterceptors();
        if (0 === e.length) return;
        const t = new w("interceptor", "interceptors").pluralize(e.length);
        throw new d(`\n${t.count} ${t.noun} ${t.is} pending:\n\n${A.format(e)}\n`.trim());
      }
    };
  },
  8026(A, e, t) {
    "use strict";

    const {
        promisify: r
      } = t(57975),
      s = t(90996),
      {
        buildMockDispatch: o
      } = t(61452),
      {
        kDispatches: n,
        kMockAgent: i,
        kClose: a,
        kOriginalClose: Q,
        kOrigin: g,
        kOriginalDispatch: E,
        kConnected: B
      } = t(53304),
      {
        MockInterceptor: c
      } = t(678),
      I = t(76992),
      {
        InvalidArgumentError: C
      } = t(38238);
    class h extends s {
      constructor(A, e) {
        if (super(A, e), !e || !e.agent || "function" != typeof e.agent.dispatch) throw new C("Argument opts.agent must implement Agent");
        this[i] = e.agent, this[g] = A, this[n] = [], this[B] = 1, this[E] = this.dispatch, this[Q] = this.close.bind(this), this.dispatch = o.call(this), this.close = this[a];
      }
      get [I.kConnected]() {
        return this[B];
      }
      intercept(A) {
        return new c(A, this[n]);
      }
      async [a]() {
        await r(this[Q])(), this[B] = 0, this[i][I.kClients].delete(this[g]);
      }
    }
    A.exports = h;
  },
  33078(A, e, t) {
    "use strict";

    const {
        UndiciError: r
      } = t(38238),
      s = Symbol.for("undici.error.UND_MOCK_ERR_MOCK_NOT_MATCHED");
    class o extends r {
      constructor(A) {
        super(A), Error.captureStackTrace(this, o), this.name = "MockNotMatchedError", this.message = A || "The request does not match any registered mock dispatches", this.code = "UND_MOCK_ERR_MOCK_NOT_MATCHED";
      }
      static [Symbol.hasInstance](A) {
        return A && !0 === A[s];
      }
      [s] = !0;
    }
    A.exports = {
      MockNotMatchedError: o
    };
  },
  678(A, e, t) {
    "use strict";

    const {
        getResponseData: r,
        buildKey: s,
        addMockDispatch: o
      } = t(61452),
      {
        kDispatches: n,
        kDispatchKey: i,
        kDefaultHeaders: a,
        kDefaultTrailers: Q,
        kContentLength: g,
        kMockDispatch: E
      } = t(53304),
      {
        InvalidArgumentError: B
      } = t(38238),
      {
        buildURL: c
      } = t(55201);
    class I {
      constructor(A) {
        this[E] = A;
      }
      delay(A) {
        if ("number" != typeof A || !Number.isInteger(A) || A <= 0) throw new B("waitInMs must be a valid integer > 0");
        return this[E].delay = A, this;
      }
      persist() {
        return this[E].persist = !0, this;
      }
      times(A) {
        if ("number" != typeof A || !Number.isInteger(A) || A <= 0) throw new B("repeatTimes must be a valid integer > 0");
        return this[E].times = A, this;
      }
    }
    A.exports.MockInterceptor = class {
      constructor(A, e) {
        if ("object" != typeof A) throw new B("opts must be an object");
        if (void 0 === A.path) throw new B("opts.path must be defined");
        if (void 0 === A.method && (A.method = "GET"), "string" == typeof A.path) if (A.query) A.path = c(A.path, A.query);else {
          const e = new URL(A.path, "data://");
          A.path = e.pathname + e.search;
        }
        "string" == typeof A.method && (A.method = A.method.toUpperCase()), this[i] = s(A), this[n] = e, this[a] = {}, this[Q] = {}, this[g] = !1;
      }
      createMockScopeDispatchData({
        statusCode: A,
        data: e,
        responseOptions: t
      }) {
        const s = r(e),
          o = this[g] ? {
            "content-length": s.length
          } : {};
        return {
          statusCode: A,
          data: e,
          headers: {
            ...this[a],
            ...o,
            ...t.headers
          },
          trailers: {
            ...this[Q],
            ...t.trailers
          }
        };
      }
      validateReplyParameters(A) {
        if (void 0 === A.statusCode) throw new B("statusCode must be defined");
        if ("object" != typeof A.responseOptions || null === A.responseOptions) throw new B("responseOptions must be an object");
      }
      reply(A) {
        if ("function" == typeof A) {
          const e = e => {
              const t = A(e);
              if ("object" != typeof t || null === t) throw new B("reply options callback must return an object");
              const r = {
                data: "",
                responseOptions: {},
                ...t
              };
              return this.validateReplyParameters(r), {
                ...this.createMockScopeDispatchData(r)
              };
            },
            t = o(this[n], this[i], e);
          return new I(t);
        }
        const e = {
          statusCode: A,
          data: void 0 === arguments[1] ? "" : arguments[1],
          responseOptions: void 0 === arguments[2] ? {} : arguments[2]
        };
        this.validateReplyParameters(e);
        const t = this.createMockScopeDispatchData(e),
          r = o(this[n], this[i], t);
        return new I(r);
      }
      replyWithError(A) {
        if (void 0 === A) throw new B("error must be defined");
        const e = o(this[n], this[i], {
          error: A
        });
        return new I(e);
      }
      defaultReplyHeaders(A) {
        if (void 0 === A) throw new B("headers must be defined");
        return this[a] = A, this;
      }
      defaultReplyTrailers(A) {
        if (void 0 === A) throw new B("trailers must be defined");
        return this[Q] = A, this;
      }
      replyContentLength() {
        return this[g] = !0, this;
      }
    };
  },
  76599(A, e, t) {
    "use strict";

    const {
        promisify: r
      } = t(57975),
      s = t(3817),
      {
        buildMockDispatch: o
      } = t(61452),
      {
        kDispatches: n,
        kMockAgent: i,
        kClose: a,
        kOriginalClose: Q,
        kOrigin: g,
        kOriginalDispatch: E,
        kConnected: B
      } = t(53304),
      {
        MockInterceptor: c
      } = t(678),
      I = t(76992),
      {
        InvalidArgumentError: C
      } = t(38238);
    class h extends s {
      constructor(A, e) {
        if (super(A, e), !e || !e.agent || "function" != typeof e.agent.dispatch) throw new C("Argument opts.agent must implement Agent");
        this[i] = e.agent, this[g] = A, this[n] = [], this[B] = 1, this[E] = this.dispatch, this[Q] = this.close.bind(this), this.dispatch = o.call(this), this.close = this[a];
      }
      get [I.kConnected]() {
        return this[B];
      }
      intercept(A) {
        return new c(A, this[n]);
      }
      async [a]() {
        await r(this[Q])(), this[B] = 0, this[i][I.kClients].delete(this[g]);
      }
    }
    A.exports = h;
  },
  53304(A) {
    "use strict";

    A.exports = {
      kAgent: Symbol("agent"),
      kOptions: Symbol("options"),
      kFactory: Symbol("factory"),
      kDispatches: Symbol("dispatches"),
      kDispatchKey: Symbol("dispatch key"),
      kDefaultHeaders: Symbol("default headers"),
      kDefaultTrailers: Symbol("default trailers"),
      kContentLength: Symbol("content length"),
      kMockAgent: Symbol("mock agent"),
      kMockAgentSet: Symbol("mock agent set"),
      kMockAgentGet: Symbol("mock agent get"),
      kMockDispatch: Symbol("mock dispatch"),
      kClose: Symbol("close"),
      kOriginalClose: Symbol("original agent close"),
      kOrigin: Symbol("origin"),
      kIsMockActive: Symbol("is mock active"),
      kNetConnect: Symbol("net connect"),
      kGetNetConnect: Symbol("get net connect"),
      kConnected: Symbol("connected")
    };
  },
  61452(A, e, t) {
    "use strict";

    const {
        MockNotMatchedError: r
      } = t(33078),
      {
        kDispatches: s,
        kMockAgent: o,
        kOriginalDispatch: n,
        kOrigin: i,
        kGetNetConnect: a
      } = t(53304),
      {
        buildURL: Q
      } = t(55201),
      {
        STATUS_CODES: g
      } = t(37067),
      {
        types: {
          isPromise: E
        }
      } = t(57975);
    function B(A, e) {
      return "string" == typeof A ? A === e : A instanceof RegExp ? A.test(e) : "function" == typeof A && !0 === A(e);
    }
    function c(A) {
      return Object.fromEntries(Object.entries(A).map(([A, e]) => [A.toLocaleLowerCase(), e]));
    }
    function I(A, e) {
      if (!Array.isArray(A)) return "function" == typeof A.get ? A.get(e) : c(A)[e.toLocaleLowerCase()];
      for (let t = 0; t < A.length; t += 2) if (A[t].toLocaleLowerCase() === e.toLocaleLowerCase()) return A[t + 1];
    }
    function C(A) {
      const e = A.slice(),
        t = [];
      for (let A = 0; A < e.length; A += 2) t.push([e[A], e[A + 1]]);
      return Object.fromEntries(t);
    }
    function h(A, e) {
      if ("function" == typeof A.headers) return Array.isArray(e) && (e = C(e)), A.headers(e ? c(e) : {});
      if (void 0 === A.headers) return !0;
      if ("object" != typeof e || "object" != typeof A.headers) return !1;
      for (const [t, r] of Object.entries(A.headers)) {
        if (!B(r, I(e, t))) return !1;
      }
      return !0;
    }
    function l(A) {
      if ("string" != typeof A) return A;
      const e = A.split("?");
      if (2 !== e.length) return A;
      const t = new URLSearchParams(e.pop());
      return t.sort(), [...e, t.toString()].join("?");
    }
    function u(A) {
      return Buffer.isBuffer(A) || A instanceof Uint8Array || A instanceof ArrayBuffer ? A : "object" == typeof A ? JSON.stringify(A) : A.toString();
    }
    function d(A, e) {
      const t = e.query ? Q(e.path, e.query) : e.path,
        s = "string" == typeof t ? l(t) : t;
      let o = A.filter(({
        consumed: A
      }) => !A).filter(({
        path: A
      }) => B(l(A), s));
      if (0 === o.length) throw new r(`Mock dispatch not matched for path '${s}'`);
      if (o = o.filter(({
        method: A
      }) => B(A, e.method)), 0 === o.length) throw new r(`Mock dispatch not matched for method '${e.method}' on path '${s}'`);
      if (o = o.filter(({
        body: A
      }) => void 0 === A || B(A, e.body)), 0 === o.length) throw new r(`Mock dispatch not matched for body '${e.body}' on path '${s}'`);
      if (o = o.filter(A => h(A, e.headers)), 0 === o.length) {
        const A = "object" == typeof e.headers ? JSON.stringify(e.headers) : e.headers;
        throw new r(`Mock dispatch not matched for headers '${A}' on path '${s}'`);
      }
      return o[0];
    }
    function f(A, e) {
      const t = A.findIndex(A => !!A.consumed && function (A, {
        path: e,
        method: t,
        body: r,
        headers: s
      }) {
        const o = B(A.path, e),
          n = B(A.method, t),
          i = void 0 === A.body || B(A.body, r),
          a = h(A, s);
        return o && n && i && a;
      }(A, e));
      -1 !== t && A.splice(t, 1);
    }
    function w(A) {
      const {
        path: e,
        method: t,
        body: r,
        headers: s,
        query: o
      } = A;
      return {
        path: e,
        method: t,
        body: r,
        headers: s,
        query: o
      };
    }
    function y(A) {
      const e = Object.keys(A),
        t = [];
      for (let r = 0; r < e.length; ++r) {
        const s = e[r],
          o = A[s],
          n = Buffer.from(`${s}`);
        if (Array.isArray(o)) for (let A = 0; A < o.length; ++A) t.push(n, Buffer.from(`${o[A]}`));else t.push(n, Buffer.from(`${o}`));
      }
      return t;
    }
    function D(A) {
      return g[A] || "unknown";
    }
    function p(A, e) {
      const t = w(A),
        r = d(this[s], t);
      r.timesInvoked++, r.data.callback && (r.data = {
        ...r.data,
        ...r.data.callback(A)
      });
      const {
          data: {
            statusCode: o,
            data: n,
            headers: i,
            trailers: a,
            error: Q
          },
          delay: g,
          persist: B
        } = r,
        {
          timesInvoked: c,
          times: I
        } = r;
      if (r.consumed = !B && c >= I, r.pending = c < I, null !== Q) return f(this[s], t), e.onError(Q), !0;
      function h(r, s = n) {
        const Q = Array.isArray(A.headers) ? C(A.headers) : A.headers,
          g = "function" == typeof s ? s({
            ...A,
            headers: Q
          }) : s;
        if (E(g)) return void g.then(A => h(r, A));
        const B = u(g),
          c = y(i),
          I = y(a);
        e.onConnect?.(A => e.onError(A), null), e.onHeaders?.(o, c, l, D(o)), e.onData?.(Buffer.from(B)), e.onComplete?.(I), f(r, t);
      }
      function l() {}
      return "number" == typeof g && g > 0 ? setTimeout(() => {
        h(this[s]);
      }, g) : h(this[s]), !0;
    }
    function k(A, e) {
      const t = new URL(e);
      return !0 === A || !(!Array.isArray(A) || !A.some(A => B(A, t.host)));
    }
    A.exports = {
      getResponseData: u,
      getMockDispatch: d,
      addMockDispatch: function (A, e, t) {
        const r = {
          timesInvoked: 0,
          times: 1,
          persist: !1,
          consumed: !1,
          ...e,
          pending: !0,
          data: {
            error: null,
            ...("function" == typeof t ? {
              callback: t
            } : {
              ...t
            })
          }
        };
        return A.push(r), r;
      },
      deleteMockDispatch: f,
      buildKey: w,
      generateKeyValues: y,
      matchValue: B,
      getResponse: async function (A) {
        const e = [];
        for await (const t of A) e.push(t);
        return Buffer.concat(e).toString("utf8");
      },
      getStatusText: D,
      mockDispatch: p,
      buildMockDispatch: function () {
        const A = this[o],
          e = this[i],
          t = this[n];
        return function (s, o) {
          if (A.isMockActive) try {
            p.call(this, s, o);
          } catch (n) {
            if (!(n instanceof r)) throw n;
            {
              const i = A[a]();
              if (!1 === i) throw new r(`${n.message}: subsequent request to origin ${e} was not allowed (net.connect disabled)`);
              if (!k(i, e)) throw new r(`${n.message}: subsequent request to origin ${e} was not allowed (net.connect is not enabled for this origin)`);
              t.call(this, s, o);
            }
          } else t.call(this, s, o);
        };
      },
      checkNetConnect: k,
      buildMockOptions: function (A) {
        if (A) {
          const {
            agent: e,
            ...t
          } = A;
          return t;
        }
      },
      getHeaderByName: I,
      buildHeadersFromArray: C
    };
  },
  94651(A, e, t) {
    "use strict";

    const {
        Transform: r
      } = t(57075),
      {
        Console: s
      } = t(37540),
      o = process.versions.icu ? "✅" : "Y ",
      n = process.versions.icu ? "❌" : "N ";
    A.exports = class {
      constructor({
        disableColors: A
      } = {}) {
        this.transform = new r({
          transform(A, e, t) {
            t(null, A);
          }
        }), this.logger = new s({
          stdout: this.transform,
          inspectOptions: {
            colors: !A && !process.env.CI
          }
        });
      }
      format(A) {
        const e = A.map(({
          method: A,
          path: e,
          data: {
            statusCode: t
          },
          persist: r,
          times: s,
          timesInvoked: i,
          origin: a
        }) => ({
          Method: A,
          Origin: a,
          Path: e,
          "Status code": t,
          Persistent: r ? o : n,
          Invocations: i,
          Remaining: r ? 1 / 0 : s - i
        }));
        return this.logger.table(e), this.transform.read().toString();
      }
    };
  },
  20060(A) {
    "use strict";

    const e = {
        pronoun: "it",
        is: "is",
        was: "was",
        this: "this"
      },
      t = {
        pronoun: "they",
        is: "are",
        was: "were",
        this: "these"
      };
    A.exports = class {
      constructor(A, e) {
        this.singular = A, this.plural = e;
      }
      pluralize(A) {
        const r = 1 === A;
        return {
          ...(r ? e : t),
          count: A,
          noun: r ? this.singular : this.plural
        };
      }
    };
  },
  29254(A) {
    "use strict";

    let e = 0;
    const t = 1e3;
    let r;
    const s = Symbol("kFastTimer"),
      o = [];
    function n() {
      e += 499;
      let A = 0,
        t = o.length;
      for (; A < t;) {
        const r = o[A];
        0 === r._state ? (r._idleStart = e - 499, r._state = 1) : 1 === r._state && e >= r._idleStart + r._idleTimeout && (r._state = -1, r._idleStart = -1, r._onTimeout(r._timerArg)), -1 === r._state ? (r._state = -2, 0 != --t && (o[A] = o[t])) : ++A;
      }
      o.length = t, 0 !== o.length && i();
    }
    function i() {
      r ? r.refresh() : (clearTimeout(r), r = setTimeout(n, 499), r.unref && r.unref());
    }
    class a {
      [s] = !0;
      _state = -2;
      _idleTimeout = -1;
      _idleStart = -1;
      _onTimeout;
      _timerArg;
      constructor(A, e, t) {
        this._onTimeout = A, this._idleTimeout = e, this._timerArg = t, this.refresh();
      }
      refresh() {
        -2 === this._state && o.push(this), r && 1 !== o.length || i(), this._state = 0;
      }
      clear() {
        this._state = -1, this._idleStart = -1;
      }
    }
    A.exports = {
      setTimeout: (A, e, r) => e <= t ? setTimeout(A, e, r) : new a(A, e, r),
      clearTimeout(A) {
        A[s] ? A.clear() : clearTimeout(A);
      },
      setFastTimeout: (A, e, t) => new a(A, e, t),
      clearFastTimeout(A) {
        A.clear();
      },
      now: () => e,
      tick(A = 0) {
        e += A - t + 1, n(), n();
      },
      reset() {
        e = 0, o.length = 0, clearTimeout(r), r = null;
      },
      kFastTimer: s
    };
  },
  91947(A, e, t) {
    "use strict";

    const {
        kConstruct: r
      } = t(71716),
      {
        urlEquals: s,
        getFieldValues: o
      } = t(13709),
      {
        kEnumerableProperty: n,
        isDisturbed: i
      } = t(55201),
      {
        webidl: a
      } = t(43290),
      {
        Response: Q,
        cloneResponse: g,
        fromInnerResponse: E
      } = t(54768),
      {
        Request: B,
        fromInnerRequest: c
      } = t(78078),
      {
        kState: I
      } = t(15978),
      {
        fetching: C
      } = t(75319),
      {
        urlIsHttpHttpsScheme: h,
        createDeferredPromise: l,
        readAllBytes: u
      } = t(48215),
      d = t(56970);
    class f {
      #b;
      constructor() {
        arguments[0] !== r && a.illegalConstructor(), a.util.markAsUncloneable(this), this.#b = arguments[1];
      }
      async match(A, e = {}) {
        a.brandCheck(this, f);
        const t = "Cache.match";
        a.argumentLengthCheck(arguments, 1, t), A = a.converters.RequestInfo(A, t, "request"), e = a.converters.CacheQueryOptions(e, t, "options");
        const r = this.#N(A, e, 1);
        if (0 !== r.length) return r[0];
      }
      async matchAll(A = void 0, e = {}) {
        a.brandCheck(this, f);
        const t = "Cache.matchAll";
        return void 0 !== A && (A = a.converters.RequestInfo(A, t, "request")), e = a.converters.CacheQueryOptions(e, t, "options"), this.#N(A, e);
      }
      async add(A) {
        a.brandCheck(this, f);
        const e = "Cache.add";
        a.argumentLengthCheck(arguments, 1, e);
        const t = [A = a.converters.RequestInfo(A, e, "request")],
          r = this.addAll(t);
        return await r;
      }
      async addAll(A) {
        a.brandCheck(this, f);
        const e = "Cache.addAll";
        a.argumentLengthCheck(arguments, 1, e);
        const t = [],
          r = [];
        for (let t of A) {
          if (void 0 === t) throw a.errors.conversionFailed({
            prefix: e,
            argument: "Argument 1",
            types: ["undefined is not allowed"]
          });
          if (t = a.converters.RequestInfo(t), "string" == typeof t) continue;
          const A = t[I];
          if (!h(A.url) || "GET" !== A.method) throw a.errors.exception({
            header: e,
            message: "Expected http/s scheme when method is not GET."
          });
        }
        const s = [];
        for (const n of A) {
          const A = new B(n)[I];
          if (!h(A.url)) throw a.errors.exception({
            header: e,
            message: "Expected http/s scheme."
          });
          A.initiator = "fetch", A.destination = "subresource", r.push(A);
          const i = l();
          s.push(C({
            request: A,
            processResponse(A) {
              if ("error" === A.type || 206 === A.status || A.status < 200 || A.status > 299) i.reject(a.errors.exception({
                header: "Cache.addAll",
                message: "Received an invalid status code or the request failed."
              }));else if (A.headersList.contains("vary")) {
                const e = o(A.headersList.get("vary"));
                for (const A of e) if ("*" === A) {
                  i.reject(a.errors.exception({
                    header: "Cache.addAll",
                    message: "invalid vary field value"
                  }));
                  for (const A of s) A.abort();
                  return;
                }
              }
            },
            processResponseEndOfBody(A) {
              A.aborted ? i.reject(new DOMException("aborted", "AbortError")) : i.resolve(A);
            }
          })), t.push(i.promise);
        }
        const n = Promise.all(t),
          i = await n,
          Q = [];
        let g = 0;
        for (const A of i) {
          const e = {
            type: "put",
            request: r[g],
            response: A
          };
          Q.push(e), g++;
        }
        const E = l();
        let c = null;
        try {
          this.#S(Q);
        } catch (A) {
          c = A;
        }
        return queueMicrotask(() => {
          null === c ? E.resolve(void 0) : E.reject(c);
        }), E.promise;
      }
      async put(A, e) {
        a.brandCheck(this, f);
        const t = "Cache.put";
        a.argumentLengthCheck(arguments, 2, t), A = a.converters.RequestInfo(A, t, "request"), e = a.converters.Response(e, t, "response");
        let r = null;
        if (r = A instanceof B ? A[I] : new B(A)[I], !h(r.url) || "GET" !== r.method) throw a.errors.exception({
          header: t,
          message: "Expected an http/s scheme when method is not GET"
        });
        const s = e[I];
        if (206 === s.status) throw a.errors.exception({
          header: t,
          message: "Got 206 status"
        });
        if (s.headersList.contains("vary")) {
          const A = o(s.headersList.get("vary"));
          for (const e of A) if ("*" === e) throw a.errors.exception({
            header: t,
            message: "Got * vary field value"
          });
        }
        if (s.body && (i(s.body.stream) || s.body.stream.locked)) throw a.errors.exception({
          header: t,
          message: "Response body is locked or disturbed"
        });
        const n = g(s),
          Q = l();
        if (null != s.body) {
          const A = s.body.stream.getReader();
          u(A).then(Q.resolve, Q.reject);
        } else Q.resolve(void 0);
        const E = [],
          c = {
            type: "put",
            request: r,
            response: n
          };
        E.push(c);
        const C = await Q.promise;
        null != n.body && (n.body.source = C);
        const d = l();
        let w = null;
        try {
          this.#S(E);
        } catch (A) {
          w = A;
        }
        return queueMicrotask(() => {
          null === w ? d.resolve() : d.reject(w);
        }), d.promise;
      }
      async delete(A, e = {}) {
        a.brandCheck(this, f);
        const t = "Cache.delete";
        a.argumentLengthCheck(arguments, 1, t), A = a.converters.RequestInfo(A, t, "request"), e = a.converters.CacheQueryOptions(e, t, "options");
        let r = null;
        if (A instanceof B) {
          if (r = A[I], "GET" !== r.method && !e.ignoreMethod) return !1;
        } else d("string" == typeof A), r = new B(A)[I];
        const s = [],
          o = {
            type: "delete",
            request: r,
            options: e
          };
        s.push(o);
        const n = l();
        let i,
          Q = null;
        try {
          i = this.#S(s);
        } catch (A) {
          Q = A;
        }
        return queueMicrotask(() => {
          null === Q ? n.resolve(!!i?.length) : n.reject(Q);
        }), n.promise;
      }
      async keys(A = void 0, e = {}) {
        a.brandCheck(this, f);
        const t = "Cache.keys";
        void 0 !== A && (A = a.converters.RequestInfo(A, t, "request")), e = a.converters.CacheQueryOptions(e, t, "options");
        let r = null;
        if (void 0 !== A) if (A instanceof B) {
          if (r = A[I], "GET" !== r.method && !e.ignoreMethod) return [];
        } else "string" == typeof A && (r = new B(A)[I]);
        const s = l(),
          o = [];
        if (void 0 === A) for (const A of this.#b) o.push(A[0]);else {
          const A = this.#M(r, e);
          for (const e of A) o.push(e[0]);
        }
        return queueMicrotask(() => {
          const A = [];
          for (const e of o) {
            const t = c(e, new AbortController().signal, "immutable");
            A.push(t);
          }
          s.resolve(Object.freeze(A));
        }), s.promise;
      }
      #S(A) {
        const e = this.#b,
          t = [...e],
          r = [],
          s = [];
        try {
          for (const t of A) {
            if ("delete" !== t.type && "put" !== t.type) throw a.errors.exception({
              header: "Cache.#batchCacheOperations",
              message: 'operation type does not match "delete" or "put"'
            });
            if ("delete" === t.type && null != t.response) throw a.errors.exception({
              header: "Cache.#batchCacheOperations",
              message: "delete operation should not have an associated response"
            });
            if (this.#M(t.request, t.options, r).length) throw new DOMException("???", "InvalidStateError");
            let A;
            if ("delete" === t.type) {
              if (A = this.#M(t.request, t.options), 0 === A.length) return [];
              for (const t of A) {
                const A = e.indexOf(t);
                d(-1 !== A), e.splice(A, 1);
              }
            } else if ("put" === t.type) {
              if (null == t.response) throw a.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "put operation should have an associated response"
              });
              const s = t.request;
              if (!h(s.url)) throw a.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "expected http or https scheme"
              });
              if ("GET" !== s.method) throw a.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "not get method"
              });
              if (null != t.options) throw a.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "options must not be defined"
              });
              A = this.#M(t.request);
              for (const t of A) {
                const A = e.indexOf(t);
                d(-1 !== A), e.splice(A, 1);
              }
              e.push([t.request, t.response]), r.push([t.request, t.response]);
            }
            s.push([t.request, t.response]);
          }
          return s;
        } catch (A) {
          throw this.#b.length = 0, this.#b = t, A;
        }
      }
      #M(A, e, t) {
        const r = [],
          s = t ?? this.#b;
        for (const t of s) {
          const [s, o] = t;
          this.#U(A, s, o, e) && r.push(t);
        }
        return r;
      }
      #U(A, e, t = null, r) {
        const n = new URL(A.url),
          i = new URL(e.url);
        if (r?.ignoreSearch && (i.search = "", n.search = ""), !s(n, i, !0)) return !1;
        if (null == t || r?.ignoreVary || !t.headersList.contains("vary")) return !0;
        const a = o(t.headersList.get("vary"));
        for (const t of a) {
          if ("*" === t) return !1;
          if (e.headersList.get(t) !== A.headersList.get(t)) return !1;
        }
        return !0;
      }
      #N(A, e, t = 1 / 0) {
        let r = null;
        if (void 0 !== A) if (A instanceof B) {
          if (r = A[I], "GET" !== r.method && !e.ignoreMethod) return [];
        } else "string" == typeof A && (r = new B(A)[I]);
        const s = [];
        if (void 0 === A) for (const A of this.#b) s.push(A[1]);else {
          const A = this.#M(r, e);
          for (const e of A) s.push(e[1]);
        }
        const o = [];
        for (const A of s) {
          const e = E(A, "immutable");
          if (o.push(e.clone()), o.length >= t) break;
        }
        return Object.freeze(o);
      }
    }
    Object.defineProperties(f.prototype, {
      [Symbol.toStringTag]: {
        value: "Cache",
        configurable: !0
      },
      match: n,
      matchAll: n,
      add: n,
      addAll: n,
      put: n,
      delete: n,
      keys: n
    });
    const w = [{
      key: "ignoreSearch",
      converter: a.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "ignoreMethod",
      converter: a.converters.boolean,
      defaultValue: () => !1
    }, {
      key: "ignoreVary",
      converter: a.converters.boolean,
      defaultValue: () => !1
    }];
    a.converters.CacheQueryOptions = a.dictionaryConverter(w), a.converters.MultiCacheQueryOptions = a.dictionaryConverter([...w, {
      key: "cacheName",
      converter: a.converters.DOMString
    }]), a.converters.Response = a.interfaceConverter(Q), a.converters["sequence<RequestInfo>"] = a.sequenceConverter(a.converters.RequestInfo), A.exports = {
      Cache: f
    };
  },
  41974(A, e, t) {
    "use strict";

    const {
        kConstruct: r
      } = t(71716),
      {
        Cache: s
      } = t(91947),
      {
        webidl: o
      } = t(43290),
      {
        kEnumerableProperty: n
      } = t(55201);
    class i {
      #L = new Map();
      constructor() {
        arguments[0] !== r && o.illegalConstructor(), o.util.markAsUncloneable(this);
      }
      async match(A, e = {}) {
        if (o.brandCheck(this, i), o.argumentLengthCheck(arguments, 1, "CacheStorage.match"), A = o.converters.RequestInfo(A), null != (e = o.converters.MultiCacheQueryOptions(e)).cacheName) {
          if (this.#L.has(e.cacheName)) {
            const t = this.#L.get(e.cacheName),
              o = new s(r, t);
            return await o.match(A, e);
          }
        } else for (const t of this.#L.values()) {
          const o = new s(r, t),
            n = await o.match(A, e);
          if (void 0 !== n) return n;
        }
      }
      async has(A) {
        o.brandCheck(this, i);
        const e = "CacheStorage.has";
        return o.argumentLengthCheck(arguments, 1, e), A = o.converters.DOMString(A, e, "cacheName"), this.#L.has(A);
      }
      async open(A) {
        o.brandCheck(this, i);
        const e = "CacheStorage.open";
        if (o.argumentLengthCheck(arguments, 1, e), A = o.converters.DOMString(A, e, "cacheName"), this.#L.has(A)) {
          const e = this.#L.get(A);
          return new s(r, e);
        }
        const t = [];
        return this.#L.set(A, t), new s(r, t);
      }
      async delete(A) {
        o.brandCheck(this, i);
        const e = "CacheStorage.delete";
        return o.argumentLengthCheck(arguments, 1, e), A = o.converters.DOMString(A, e, "cacheName"), this.#L.delete(A);
      }
      async keys() {
        o.brandCheck(this, i);
        return [...this.#L.keys()];
      }
    }
    Object.defineProperties(i.prototype, {
      [Symbol.toStringTag]: {
        value: "CacheStorage",
        configurable: !0
      },
      match: n,
      has: n,
      open: n,
      delete: n,
      keys: n
    }), A.exports = {
      CacheStorage: i
    };
  },
  71716(A, e, t) {
    "use strict";

    A.exports = {
      kConstruct: t(76992).kConstruct
    };
  },
  13709(A, e, t) {
    "use strict";

    const r = t(56970),
      {
        URLSerializer: s
      } = t(52603),
      {
        isValidHeaderName: o
      } = t(48215);
    A.exports = {
      urlEquals: function (A, e, t = !1) {
        return s(A, t) === s(e, t);
      },
      getFieldValues: function (A) {
        r(null !== A);
        const e = [];
        for (let t of A.split(",")) t = t.trim(), o(t) && e.push(t);
        return e;
      }
    };
  },
  5873(A) {
    "use strict";

    A.exports = {
      maxAttributeValueSize: 1024,
      maxNameValuePairSize: 4096
    };
  }