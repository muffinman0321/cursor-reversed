90996(A, e, t) {
    "use strict";

    const r = t(56970),
      s = t(77030),
      o = t(37067),
      n = t(55201),
      {
        channels: i
      } = t(98565),
      a = t(52588),
      Q = t(27110),
      {
        InvalidArgumentError: g,
        InformationalError: E,
        ClientDestroyedError: B
      } = t(38238),
      c = t(60039),
      {
        kUrl: I,
        kServerName: C,
        kClient: h,
        kBusy: l,
        kConnect: u,
        kResuming: d,
        kRunning: f,
        kPending: w,
        kSize: y,
        kQueue: D,
        kConnected: p,
        kConnecting: k,
        kNeedDrain: R,
        kKeepAliveDefaultTimeout: F,
        kHostHeader: m,
        kPendingIdx: b,
        kRunningIdx: N,
        kError: S,
        kPipelining: M,
        kKeepAliveTimeoutValue: U,
        kMaxHeadersSize: L,
        kKeepAliveMaxTimeout: T,
        kKeepAliveTimeoutThreshold: Y,
        kHeadersTimeout: G,
        kBodyTimeout: J,
        kStrictContentLength: v,
        kConnector: H,
        kMaxRedirections: V,
        kMaxRequests: x,
        kCounter: W,
        kClose: O,
        kDestroy: q,
        kDispatch: P,
        kInterceptors: Z,
        kLocalAddress: z,
        kMaxResponseSize: K,
        kOnError: X,
        kHTTPContext: _,
        kMaxConcurrentStreams: j,
        kResume: $
      } = t(76992),
      AA = t(62322),
      eA = t(63231);
    let tA = !1;
    const rA = Symbol("kClosedResolve"),
      sA = () => {};
    function oA(A) {
      return A[M] ?? A[_]?.defaultPipelining ?? 1;
    }
    const nA = t(39935);
    function iA(A, e) {
      if (0 === A[f] && "UND_ERR_INFO" !== e.code && "UND_ERR_SOCKET" !== e.code) {
        r(A[b] === A[N]);
        const t = A[D].splice(A[N]);
        for (let r = 0; r < t.length; r++) {
          const s = t[r];
          n.errorRequest(A, s, e);
        }
        r(0 === A[y]);
      }
    }
    async function aA(A) {
      r(!A[k]), r(!A[_]);
      let {
        host: e,
        hostname: t,
        protocol: o,
        port: a
      } = A[I];
      if ("[" === t[0]) {
        const A = t.indexOf("]");
        r(-1 !== A);
        const e = t.substring(1, A);
        r(s.isIP(e)), t = e;
      }
      A[k] = !0, i.beforeConnect.hasSubscribers && i.beforeConnect.publish({
        connectParams: {
          host: e,
          hostname: t,
          protocol: o,
          port: a,
          version: A[_]?.version,
          servername: A[C],
          localAddress: A[z]
        },
        connector: A[H]
      });
      try {
        const s = await new Promise((r, s) => {
          A[H]({
            host: e,
            hostname: t,
            protocol: o,
            port: a,
            servername: A[C],
            localAddress: A[z]
          }, (A, e) => {
            A ? s(A) : r(e);
          });
        });
        if (A.destroyed) return void n.destroy(s.on("error", sA), new B());
        r(s);
        try {
          A[_] = "h2" === s.alpnProtocol ? await eA(A, s) : await AA(A, s);
        } catch (A) {
          throw s.destroy().on("error", sA), A;
        }
        A[k] = !1, s[W] = 0, s[x] = A[x], s[h] = A, s[S] = null, i.connected.hasSubscribers && i.connected.publish({
          connectParams: {
            host: e,
            hostname: t,
            protocol: o,
            port: a,
            version: A[_]?.version,
            servername: A[C],
            localAddress: A[z]
          },
          connector: A[H],
          socket: s
        }), A.emit("connect", A[I], [A]);
      } catch (s) {
        if (A.destroyed) return;
        if (A[k] = !1, i.connectError.hasSubscribers && i.connectError.publish({
          connectParams: {
            host: e,
            hostname: t,
            protocol: o,
            port: a,
            version: A[_]?.version,
            servername: A[C],
            localAddress: A[z]
          },
          connector: A[H],
          error: s
        }), "ERR_TLS_CERT_ALTNAME_INVALID" === s.code) for (r(0 === A[f]); A[w] > 0 && A[D][A[b]].servername === A[C];) {
          const e = A[D][A[b]++];
          n.errorRequest(A, e, s);
        } else iA(A, s);
        A.emit("connectionError", A[I], [A], s);
      }
      A[$]();
    }
    function QA(A) {
      A[R] = 0, A.emit("drain", A[I], [A]);
    }
    function gA(A, e) {
      2 !== A[d] && (A[d] = 2, function (A, e) {
        for (;;) {
          if (A.destroyed) return void r(0 === A[w]);
          if (A[rA] && !A[y]) return A[rA](), void (A[rA] = null);
          if (A[_] && A[_].resume(), A[l]) A[R] = 2;else if (2 === A[R]) {
            e ? (A[R] = 1, queueMicrotask(() => QA(A))) : QA(A);
            continue;
          }
          if (0 === A[w]) return;
          if (A[f] >= (oA(A) || 1)) return;
          const t = A[D][A[b]];
          if ("https:" === A[I].protocol && A[C] !== t.servername) {
            if (A[f] > 0) return;
            A[C] = t.servername, A[_]?.destroy(new E("servername changed"), () => {
              A[_] = null, gA(A);
            });
          }
          if (A[k]) return;
          if (!A[_]) return void aA(A);
          if (A[_].destroyed) return;
          if (A[_].busy(t)) return;
          !t.aborted && A[_].write(t) ? A[b]++ : A[D].splice(A[b], 1);
        }
      }(A, e), A[d] = 0, A[N] > 256 && (A[D].splice(0, A[N]), A[b] -= A[N], A[N] = 0));
    }
    A.exports = class extends Q {
      constructor(A, {
        interceptors: e,
        maxHeaderSize: t,
        headersTimeout: r,
        socketTimeout: i,
        requestTimeout: a,
        connectTimeout: Q,
        bodyTimeout: E,
        idleTimeout: B,
        keepAlive: h,
        keepAliveTimeout: l,
        maxKeepAliveTimeout: u,
        keepAliveMaxTimeout: f,
        keepAliveTimeoutThreshold: w,
        socketPath: y,
        pipelining: p,
        tls: k,
        strictContentLength: S,
        maxCachedSessions: W,
        maxRedirections: O,
        connect: q,
        maxRequestsPerClient: P,
        localAddress: AA,
        maxResponseSize: eA,
        autoSelectFamily: sA,
        autoSelectFamilyAttemptTimeout: oA,
        maxConcurrentStreams: aA,
        allowH2: QA,
        webSocket: EA
      } = {}) {
        if (super({
          webSocket: EA
        }), void 0 !== h) throw new g("unsupported keepAlive, use pipelining=0 instead");
        if (void 0 !== i) throw new g("unsupported socketTimeout, use headersTimeout & bodyTimeout instead");
        if (void 0 !== a) throw new g("unsupported requestTimeout, use headersTimeout & bodyTimeout instead");
        if (void 0 !== B) throw new g("unsupported idleTimeout, use keepAliveTimeout instead");
        if (void 0 !== u) throw new g("unsupported maxKeepAliveTimeout, use keepAliveMaxTimeout instead");
        if (null != t && !Number.isFinite(t)) throw new g("invalid maxHeaderSize");
        if (null != y && "string" != typeof y) throw new g("invalid socketPath");
        if (null != Q && (!Number.isFinite(Q) || Q < 0)) throw new g("invalid connectTimeout");
        if (null != l && (!Number.isFinite(l) || l <= 0)) throw new g("invalid keepAliveTimeout");
        if (null != f && (!Number.isFinite(f) || f <= 0)) throw new g("invalid keepAliveMaxTimeout");
        if (null != w && !Number.isFinite(w)) throw new g("invalid keepAliveTimeoutThreshold");
        if (null != r && (!Number.isInteger(r) || r < 0)) throw new g("headersTimeout must be a positive integer or zero");
        if (null != E && (!Number.isInteger(E) || E < 0)) throw new g("bodyTimeout must be a positive integer or zero");
        if (null != q && "function" != typeof q && "object" != typeof q) throw new g("connect must be a function or an object");
        if (null != O && (!Number.isInteger(O) || O < 0)) throw new g("maxRedirections must be a positive number");
        if (null != P && (!Number.isInteger(P) || P < 0)) throw new g("maxRequestsPerClient must be a positive number");
        if (null != AA && ("string" != typeof AA || 0 === s.isIP(AA))) throw new g("localAddress must be valid string IP address");
        if (null != eA && (!Number.isInteger(eA) || eA < -1)) throw new g("maxResponseSize must be a positive number");
        if (null != oA && (!Number.isInteger(oA) || oA < -1)) throw new g("autoSelectFamilyAttemptTimeout must be a positive number");
        if (null != QA && "boolean" != typeof QA) throw new g("allowH2 must be a valid boolean value");
        if (null != aA && ("number" != typeof aA || aA < 1)) throw new g("maxConcurrentStreams must be a positive integer, greater than 0");
        "function" != typeof q && (q = c({
          ...k,
          maxCachedSessions: W,
          allowH2: QA,
          socketPath: y,
          timeout: Q,
          ...(sA ? {
            autoSelectFamily: sA,
            autoSelectFamilyAttemptTimeout: oA
          } : void 0),
          ...q
        })), e?.Client && Array.isArray(e.Client) ? (this[Z] = e.Client, tA || (tA = !0, process.emitWarning("Client.Options#interceptor is deprecated. Use Dispatcher#compose instead.", {
          code: "UNDICI-CLIENT-INTERCEPTOR-DEPRECATED"
        }))) : this[Z] = [nA({
          maxRedirections: O
        })], this[I] = n.parseOrigin(A), this[H] = q, this[M] = null != p ? p : 1, this[L] = t || o.maxHeaderSize, this[F] = l ?? 4e3, this[T] = f ?? 6e5, this[Y] = w ?? 2e3, this[U] = this[F], this[C] = null, this[z] = null != AA ? AA : null, this[d] = 0, this[R] = 0, this[m] = `host: ${this[I].hostname}${this[I].port ? `:${this[I].port}` : ""}\r\n`, this[J] = null != E ? E : 3e5, this[G] = null != r ? r : 3e5, this[v] = S ?? !0, this[V] = O, this[x] = P, this[rA] = null, this[K] = eA > -1 ? eA : -1, this[j] = null != aA ? aA : 100, this[_] = null, this[D] = [], this[N] = 0, this[b] = 0, this[$] = A => gA(this, A), this[X] = A => iA(this, A);
      }
      get pipelining() {
        return this[M];
      }
      set pipelining(A) {
        this[M] = A, this[$](!0);
      }
      get [w]() {
        return this[D].length - this[b];
      }
      get [f]() {
        return this[b] - this[N];
      }
      get [y]() {
        return this[D].length - this[N];
      }
      get [p]() {
        return !!this[_] && !this[k] && !this[_].destroyed;
      }
      get [l]() {
        return Boolean(this[_]?.busy(null) || this[y] >= (oA(this) || 1) || this[w] > 0);
      }
      [u](A) {
        aA(this), this.once("connect", A);
      }
      [P](A, e) {
        const t = A.origin || this[I].origin,
          r = new a(t, A, e);
        return this[D].push(r), this[d] || (null == n.bodyLength(r.body) && n.isIterable(r.body) ? (this[d] = 1, queueMicrotask(() => gA(this))) : this[$](!0)), this[d] && 2 !== this[R] && this[l] && (this[R] = 2), this[R] < 2;
      }
      async [O]() {
        return new Promise(A => {
          this[y] ? this[rA] = A : A(null);
        });
      }
      async [q](A) {
        return new Promise(e => {
          const t = this[D].splice(this[b]);
          for (let e = 0; e < t.length; e++) {
            const r = t[e];
            n.errorRequest(this, r, A);
          }
          const r = () => {
            this[rA] && (this[rA](), this[rA] = null), e(null);
          };
          this[_] ? (this[_].destroy(A, r), this[_] = null) : queueMicrotask(r), this[$]();
        });
      }
    };
  },
  27110(A, e, t) {
    "use strict";

    const r = t(47510),
      {
        ClientDestroyedError: s,
        ClientClosedError: o,
        InvalidArgumentError: n
      } = t(38238),
      {
        kDestroy: i,
        kClose: a,
        kClosed: Q,
        kDestroyed: g,
        kDispatch: E,
        kInterceptors: B
      } = t(76992),
      c = Symbol("onDestroyed"),
      I = Symbol("onClosed"),
      C = Symbol("Intercepted Dispatch"),
      h = Symbol("webSocketOptions");
    A.exports = class extends r {
      constructor(A) {
        super(), this[g] = !1, this[c] = null, this[Q] = !1, this[I] = [], this[h] = A?.webSocket ?? {};
      }
      get webSocketOptions() {
        return {
          maxFragments: this[h].maxFragments ?? 131072,
          maxPayloadSize: this[h].maxPayloadSize ?? 134217728
        };
      }
      get destroyed() {
        return this[g];
      }
      get closed() {
        return this[Q];
      }
      get interceptors() {
        return this[B];
      }
      set interceptors(A) {
        if (A) for (let e = A.length - 1; e >= 0; e--) {
          if ("function" != typeof this[B][e]) throw new n("interceptor must be an function");
        }
        this[B] = A;
      }
      close(A) {
        if (void 0 === A) return new Promise((A, e) => {
          this.close((t, r) => t ? e(t) : A(r));
        });
        if ("function" != typeof A) throw new n("invalid callback");
        if (this[g]) return void queueMicrotask(() => A(new s(), null));
        if (this[Q]) return void (this[I] ? this[I].push(A) : queueMicrotask(() => A(null, null)));
        this[Q] = !0, this[I].push(A);
        const e = () => {
          const A = this[I];
          this[I] = null;
          for (let e = 0; e < A.length; e++) A[e](null, null);
        };
        this[a]().then(() => this.destroy()).then(() => {
          queueMicrotask(e);
        });
      }
      destroy(A, e) {
        if ("function" == typeof A && (e = A, A = null), void 0 === e) return new Promise((e, t) => {
          this.destroy(A, (A, r) => A ? t(A) : e(r));
        });
        if ("function" != typeof e) throw new n("invalid callback");
        if (this[g]) return void (this[c] ? this[c].push(e) : queueMicrotask(() => e(null, null)));
        A || (A = new s()), this[g] = !0, this[c] = this[c] || [], this[c].push(e);
        const t = () => {
          const A = this[c];
          this[c] = null;
          for (let e = 0; e < A.length; e++) A[e](null, null);
        };
        this[i](A).then(() => {
          queueMicrotask(t);
        });
      }
      [C](A, e) {
        if (!this[B] || 0 === this[B].length) return this[C] = this[E], this[E](A, e);
        let t = this[E].bind(this);
        for (let A = this[B].length - 1; A >= 0; A--) t = this[B][A](t);
        return this[C] = t, t(A, e);
      }
      dispatch(A, e) {
        if (!e || "object" != typeof e) throw new n("handler must be an object");
        try {
          if (!A || "object" != typeof A) throw new n("opts must be an object.");
          if (this[g] || this[c]) throw new s();
          if (this[Q]) throw new o();
          return this[C](A, e);
        } catch (A) {
          if ("function" != typeof e.onError) throw new n("invalid onError method");
          return e.onError(A), !1;
        }
      }
    };
  },
  47510(A, e, t) {
    "use strict";

    const r = t(78474);
    class s extends r {
      dispatch() {
        throw new Error("not implemented");
      }
      close() {
        throw new Error("not implemented");
      }
      destroy() {
        throw new Error("not implemented");
      }
      compose(...A) {
        const e = Array.isArray(A[0]) ? A[0] : A;
        let t = this.dispatch.bind(this);
        for (const A of e) if (null != A) {
          if ("function" != typeof A) throw new TypeError("invalid interceptor, expected function received " + typeof A);
          if (t = A(t), null == t || "function" != typeof t || 2 !== t.length) throw new TypeError("invalid interceptor");
        }
        return new o(this, t);
      }
    }
    class o extends s {
      #A = null;
      #e = null;
      constructor(A, e) {
        super(), this.#A = A, this.#e = e;
      }
      dispatch(...A) {
        this.#e(...A);
      }
      close(...A) {
        return this.#A.close(...A);
      }
      destroy(...A) {
        return this.#A.destroy(...A);
      }
    }
    A.exports = s;
  },
  8440(A, e, t) {
    "use strict";

    const r = t(27110),
      {
        kClose: s,
        kDestroy: o,
        kClosed: n,
        kDestroyed: i,
        kDispatch: a,
        kNoProxyAgent: Q,
        kHttpProxyAgent: g,
        kHttpsProxyAgent: E
      } = t(76992),
      B = t(31939),
      c = t(16618),
      I = {
        "http:": 80,
        "https:": 443
      };
    let C = !1;
    A.exports = class extends r {
      #t = null;
      #r = null;
      #s = null;
      constructor(A = {}) {
        super(), this.#s = A, C || (C = !0, process.emitWarning("EnvHttpProxyAgent is experimental, expect them to change at any time.", {
          code: "UNDICI-EHPA"
        }));
        const {
          httpProxy: e,
          httpsProxy: t,
          noProxy: r,
          ...s
        } = A;
        this[Q] = new c(s);
        const o = e ?? process.env.http_proxy ?? process.env.HTTP_PROXY;
        this[g] = o ? new B({
          ...s,
          uri: o
        }) : this[Q];
        const n = t ?? process.env.https_proxy ?? process.env.HTTPS_PROXY;
        this[E] = n ? new B({
          ...s,
          uri: n
        }) : this[g], this.#o();
      }
      [a](A, e) {
        const t = new URL(A.origin);
        return this.#n(t).dispatch(A, e);
      }
      async [s]() {
        await this[Q].close(), this[g][n] || (await this[g].close()), this[E][n] || (await this[E].close());
      }
      async [o](A) {
        await this[Q].destroy(A), this[g][i] || (await this[g].destroy(A)), this[E][i] || (await this[E].destroy(A));
      }
      #n(A) {
        let {
          protocol: e,
          host: t,
          port: r
        } = A;
        return t = t.replace(/:\d*$/, "").toLowerCase(), r = Number.parseInt(r, 10) || I[e] || 0, this.#i(t, r) ? "https:" === e ? this[E] : this[g] : this[Q];
      }
      #i(A, e) {
        if (this.#a && this.#o(), 0 === this.#r.length) return !0;
        if ("*" === this.#t) return !1;
        for (let t = 0; t < this.#r.length; t++) {
          const r = this.#r[t];
          if (!r.port || r.port === e) if (/^[.*]/.test(r.hostname)) {
            if (A.endsWith(r.hostname.replace(/^\*/, ""))) return !1;
          } else if (A === r.hostname) return !1;
        }
        return !0;
      }
      #o() {
        const A = this.#s.noProxy ?? this.#Q,
          e = A.split(/[,\s]/),
          t = [];
        for (let A = 0; A < e.length; A++) {
          const r = e[A];
          if (!r) continue;
          const s = r.match(/^(.+):(\d+)$/);
          t.push({
            hostname: (s ? s[1] : r).toLowerCase(),
            port: s ? Number.parseInt(s[2], 10) : 0
          });
        }
        this.#t = A, this.#r = t;
      }
      get #a() {
        return void 0 === this.#s.noProxy && this.#t !== this.#Q;
      }
      get #Q() {
        return process.env.no_proxy ?? process.env.NO_PROXY ?? "";
      }
    };
  },
  50423(A) {
    "use strict";

    const e = 2047;
    class t {
      constructor() {
        this.bottom = 0, this.top = 0, this.list = new Array(2048), this.next = null;
      }
      isEmpty() {
        return this.top === this.bottom;
      }
      isFull() {
        return (this.top + 1 & e) === this.bottom;
      }
      push(A) {
        this.list[this.top] = A, this.top = this.top + 1 & e;
      }
      shift() {
        const A = this.list[this.bottom];
        return void 0 === A ? null : (this.list[this.bottom] = void 0, this.bottom = this.bottom + 1 & e, A);
      }
    }
    A.exports = class {
      constructor() {
        this.head = this.tail = new t();
      }
      isEmpty() {
        return this.head.isEmpty();
      }
      push(A) {
        this.head.isFull() && (this.head = this.head.next = new t()), this.head.push(A);
      }
      shift() {
        const A = this.tail,
          e = A.shift();
        return A.isEmpty() && null !== A.next && (this.tail = A.next), e;
      }
    };
  },
  10787(A, e, t) {
    "use strict";

    const r = t(27110),
      s = t(50423),
      {
        kConnected: o,
        kSize: n,
        kRunning: i,
        kPending: a,
        kQueued: Q,
        kBusy: g,
        kFree: E,
        kUrl: B,
        kClose: c,
        kDestroy: I,
        kDispatch: C
      } = t(76992),
      h = t(33103),
      l = Symbol("clients"),
      u = Symbol("needDrain"),
      d = Symbol("queue"),
      f = Symbol("closed resolve"),
      w = Symbol("onDrain"),
      y = Symbol("onConnect"),
      D = Symbol("onDisconnect"),
      p = Symbol("onConnectionError"),
      k = Symbol("get dispatcher"),
      R = Symbol("add client"),
      F = Symbol("remove client"),
      m = Symbol("stats");
    A.exports = {
      PoolBase: class extends r {
        constructor(A) {
          super(A), this[d] = new s(), this[l] = [], this[Q] = 0;
          const e = this;
          this[w] = function (A, t) {
            const r = e[d];
            let s = !1;
            for (; !s;) {
              const A = r.shift();
              if (!A) break;
              e[Q]--, s = !this.dispatch(A.opts, A.handler);
            }
            this[u] = s, !this[u] && e[u] && (e[u] = !1, e.emit("drain", A, [e, ...t])), e[f] && r.isEmpty() && Promise.all(e[l].map(A => A.close())).then(e[f]);
          }, this[y] = (A, t) => {
            e.emit("connect", A, [e, ...t]);
          }, this[D] = (A, t, r) => {
            e.emit("disconnect", A, [e, ...t], r);
          }, this[p] = (A, t, r) => {
            e.emit("connectionError", A, [e, ...t], r);
          }, this[m] = new h(this);
        }
        get [g]() {
          return this[u];
        }
        get [o]() {
          return this[l].filter(A => A[o]).length;
        }
        get [E]() {
          return this[l].filter(A => A[o] && !A[u]).length;
        }
        get [a]() {
          let A = this[Q];
          for (const {
            [a]: e
          } of this[l]) A += e;
          return A;
        }
        get [i]() {
          let A = 0;
          for (const {
            [i]: e
          } of this[l]) A += e;
          return A;
        }
        get [n]() {
          let A = this[Q];
          for (const {
            [n]: e
          } of this[l]) A += e;
          return A;
        }
        get stats() {
          return this[m];
        }
        async [c]() {
          this[d].isEmpty() ? await Promise.all(this[l].map(A => A.close())) : await new Promise(A => {
            this[f] = A;
          });
        }
        async [I](A) {
          for (;;) {
            const e = this[d].shift();
            if (!e) break;
            e.handler.onError(A);
          }
          await Promise.all(this[l].map(e => e.destroy(A)));
        }
        [C](A, e) {
          const t = this[k]();
          return t ? t.dispatch(A, e) || (t[u] = !0, this[u] = !this[k]()) : (this[u] = !0, this[d].push({
            opts: A,
            handler: e
          }), this[Q]++), !this[u];
        }
        [R](A) {
          return A.on("drain", this[w]).on("connect", this[y]).on("disconnect", this[D]).on("connectionError", this[p]), this[l].push(A), this[u] && queueMicrotask(() => {
            this[u] && this[w](A[B], [this, A]);
          }), this;
        }
        [F](A) {
          A.close(() => {
            const e = this[l].indexOf(A);
            -1 !== e && this[l].splice(e, 1);
          }), this[u] = this[l].some(A => !A[u] && !0 !== A.closed && !0 !== A.destroyed);
        }
      },
      kClients: l,
      kNeedDrain: u,
      kAddClient: R,
      kRemoveClient: F,
      kGetDispatcher: k
    };
  },
  33103(A, e, t) {
    const {
        kFree: r,
        kConnected: s,
        kPending: o,
        kQueued: n,
        kRunning: i,
        kSize: a
      } = t(76992),
      Q = Symbol("pool");
    A.exports = class {
      constructor(A) {
        this[Q] = A;
      }
      get connected() {
        return this[Q][s];
      }
      get free() {
        return this[Q][r];
      }
      get pending() {
        return this[Q][o];
      }
      get queued() {
        return this[Q][n];
      }
      get running() {
        return this[Q][i];
      }
      get size() {
        return this[Q][a];
      }
    };
  },
  3817(A, e, t) {
    "use strict";

    const {
        PoolBase: r,
        kClients: s,
        kNeedDrain: o,
        kAddClient: n,
        kGetDispatcher: i
      } = t(10787),
      a = t(90996),
      {
        InvalidArgumentError: Q
      } = t(38238),
      g = t(55201),
      {
        kUrl: E,
        kInterceptors: B
      } = t(76992),
      c = t(60039),
      I = Symbol("options"),
      C = Symbol("connections"),
      h = Symbol("factory");
    function l(A, e) {
      return new a(A, e);
    }
    A.exports = class extends r {
      constructor(A, {
        connections: e,
        factory: t = l,
        connect: r,
        connectTimeout: o,
        tls: n,
        maxCachedSessions: i,
        socketPath: a,
        autoSelectFamily: u,
        autoSelectFamilyAttemptTimeout: d,
        allowH2: f,
        ...w
      } = {}) {
        if (null != e && (!Number.isFinite(e) || e < 0)) throw new Q("invalid connections");
        if ("function" != typeof t) throw new Q("factory must be a function.");
        if (null != r && "function" != typeof r && "object" != typeof r) throw new Q("connect must be a function or an object");
        "function" != typeof r && (r = c({
          ...n,
          maxCachedSessions: i,
          allowH2: f,
          socketPath: a,
          timeout: o,
          ...(u ? {
            autoSelectFamily: u,
            autoSelectFamilyAttemptTimeout: d
          } : void 0),
          ...r
        })), super(w), this[B] = w.interceptors?.Pool && Array.isArray(w.interceptors.Pool) ? w.interceptors.Pool : [], this[C] = e || null, this[E] = g.parseOrigin(A), this[I] = {
          ...g.deepClone(w),
          connect: r,
          allowH2: f
        }, this[I].interceptors = w.interceptors ? {
          ...w.interceptors
        } : void 0, this[h] = t, this.on("connectionError", (A, e, t) => {
          for (const A of e) {
            const e = this[s].indexOf(A);
            -1 !== e && this[s].splice(e, 1);
          }
        });
      }
      [i]() {
        for (const A of this[s]) if (!A[o]) return A;
        if (!this[C] || this[s].length < this[C]) {
          const A = this[h](this[E], this[I]);
          return this[n](A), A;
        }
      }
    };
  },
  31939(A, e, t) {
    "use strict";

    const {
        kProxy: r,
        kClose: s,
        kDestroy: o,
        kDispatch: n,
        kInterceptors: i
      } = t(76992),
      {
        URL: a
      } = t(73136),
      Q = t(16618),
      g = t(3817),
      E = t(27110),
      {
        InvalidArgumentError: B,
        RequestAbortedError: c,
        SecureProxyConnectionError: I
      } = t(38238),
      C = t(60039),
      h = t(90996),
      l = Symbol("proxy agent"),
      u = Symbol("proxy client"),
      d = Symbol("proxy headers"),
      f = Symbol("request tls settings"),
      w = Symbol("proxy tls settings"),
      y = Symbol("connect endpoint function"),
      D = Symbol("tunnel proxy");
    function p(A, e) {
      return new g(A, e);
    }
    const k = () => {};
    function R(A, e) {
      return 1 === e.connections ? new h(A, e) : new g(A, e);
    }
    class F extends E {
      #g;
      constructor(A, {
        headers: e = {},
        connect: t,
        factory: r
      }) {
        if (super(), !A) throw new B("Proxy URL is mandatory");
        this[d] = e, this.#g = r ? r(A, {
          connect: t
        }) : new h(A, {
          connect: t
        });
      }
      [n](A, e) {
        const t = e.onHeaders;
        e.onHeaders = function (A, r, s) {
          407 !== A ? t && t.call(this, A, r, s) : "function" == typeof e.onError && e.onError(new B("Proxy Authentication Required (407)"));
        };
        const {
          origin: r,
          path: s = "/",
          headers: o = {}
        } = A;
        if (A.path = r + s, !("host" in o) && !("Host" in o)) {
          const {
            host: A
          } = new a(r);
          o.host = A;
        }
        return A.headers = {
          ...this[d],
          ...o
        }, this.#g[n](A, e);
      }
      async [s]() {
        return this.#g.close();
      }
      async [o](A) {
        return this.#g.destroy(A);
      }
    }
    A.exports = class extends E {
      constructor(A) {
        if (super(), !A || "object" == typeof A && !(A instanceof a) && !A.uri) throw new B("Proxy uri is mandatory");
        const {
          clientFactory: e = p
        } = A;
        if ("function" != typeof e) throw new B("Proxy opts.clientFactory must be a function.");
        const {
            proxyTunnel: t = !0
          } = A,
          s = this.#E(A),
          {
            href: o,
            origin: n,
            port: g,
            protocol: E,
            username: h,
            password: m,
            hostname: b
          } = s;
        if (this[r] = {
          uri: o,
          protocol: E
        }, this[i] = A.interceptors?.ProxyAgent && Array.isArray(A.interceptors.ProxyAgent) ? A.interceptors.ProxyAgent : [], this[f] = A.requestTls, this[w] = A.proxyTls, this[d] = A.headers || {}, this[D] = t, A.auth && A.token) throw new B("opts.auth cannot be used in combination with opts.token");
        A.auth ? this[d]["proxy-authorization"] = `Basic ${A.auth}` : A.token ? this[d]["proxy-authorization"] = A.token : h && m && (this[d]["proxy-authorization"] = `Basic ${Buffer.from(`${decodeURIComponent(h)}:${decodeURIComponent(m)}`).toString("base64")}`);
        const N = C({
          ...A.proxyTls
        });
        this[y] = C({
          ...A.requestTls
        });
        const S = A.factory || R;
        this[u] = e(s, {
          connect: N
        }), this[l] = new Q({
          ...A,
          factory: (A, e) => {
            const {
              protocol: t
            } = new a(A);
            return this[D] || "http:" !== t || "http:" !== this[r].protocol ? S(A, e) : new F(this[r].uri, {
              headers: this[d],
              connect: N,
              factory: S
            });
          },
          connect: async (A, e) => {
            let t = A.host;
            A.port || (t += `:${function (A) {
              return "https:" === A ? 443 : 80;
            }(A.protocol)}`);
            try {
              const {
                socket: r,
                statusCode: s
              } = await this[u].connect({
                origin: n,
                port: g,
                path: t,
                signal: A.signal,
                headers: {
                  ...this[d],
                  host: A.host
                },
                servername: this[w]?.servername || b
              });
              if (200 !== s && (r.on("error", k).destroy(), e(new c(`Proxy response (${s}) !== 200 when HTTP Tunneling`))), "https:" !== A.protocol) return void e(null, r);
              let o;
              o = this[f] ? this[f].servername : A.servername, this[y]({
                ...A,
                servername: o,
                httpSocket: r
              }, e);
            } catch (A) {
              "ERR_TLS_CERT_ALTNAME_INVALID" === A.code ? e(new I(A)) : e(A);
            }
          }
        });
      }
      dispatch(A, e) {
        const t = function (A) {
          if (Array.isArray(A)) {
            const e = {};
            for (let t = 0; t < A.length; t += 2) e[A[t]] = A[t + 1];
            return e;
          }
          return A;
        }(A.headers);
        if (function (A) {
          const e = A && Object.keys(A).find(A => "proxy-authorization" === A.toLowerCase());
          if (e) throw new B("Proxy-Authorization should be sent in ProxyAgent constructor");
        }(t), t && !("host" in t) && !("Host" in t)) {
          const {
            host: e
          } = new a(A.origin);
          t.host = e;
        }
        return this[l].dispatch({
          ...A,
          headers: t
        }, e);
      }
      #E(A) {
        return "string" == typeof A ? new a(A) : A instanceof a ? A : new a(A.uri);
      }
      async [s]() {
        await this[l].close(), await this[u].close();
      }
      async [o]() {
        await this[l].destroy(), await this[u].destroy();
      }
    };
  },
  37921(A, e, t) {
    "use strict";

    const r = t(47510),
      s = t(3685);
    A.exports = class extends r {
      #B = null;
      #c = null;
      constructor(A, e = {}) {
        super(e), this.#B = A, this.#c = e;
      }
      dispatch(A, e) {
        const t = new s({
          ...A,
          retryOptions: this.#c
        }, {
          dispatch: this.#B.dispatch.bind(this.#B),
          handler: e
        });
        return this.#B.dispatch(A, t);
      }
      close() {
        return this.#B.close();
      }
      destroy() {
        return this.#B.destroy();
      }
    };
  },
  37922(A, e, t) {
    "use strict";

    const r = Symbol.for("undici.globalDispatcher.1"),
      {
        InvalidArgumentError: s
      } = t(38238),
      o = t(16618);
    function n(A) {
      if (!A || "function" != typeof A.dispatch) throw new s("Argument agent must implement Agent");
      Object.defineProperty(globalThis, r, {
        value: A,
        writable: !0,
        enumerable: !1,
        configurable: !1
      });
    }
    function i() {
      return globalThis[r];
    }
    void 0 === i() && n(new o()), A.exports = {
      setGlobalDispatcher: n,
      getGlobalDispatcher: i
    };
  },
  31646(A) {
    "use strict";

    A.exports = class {
      #I;
      constructor(A) {
        if ("object" != typeof A || null === A) throw new TypeError("handler must be an object");
        this.#I = A;
      }
      onConnect(...A) {
        return this.#I.onConnect?.(...A);
      }
      onError(...A) {
        return this.#I.onError?.(...A);
      }
      onUpgrade(...A) {
        return this.#I.onUpgrade?.(...A);
      }
      onResponseStarted(...A) {
        return this.#I.onResponseStarted?.(...A);
      }
      onHeaders(...A) {
        return this.#I.onHeaders?.(...A);
      }
      onData(...A) {
        return this.#I.onData?.(...A);
      }
      onComplete(...A) {
        return this.#I.onComplete?.(...A);
      }
      onBodySent(...A) {
        return this.#I.onBodySent?.(...A);
      }
    };
  }