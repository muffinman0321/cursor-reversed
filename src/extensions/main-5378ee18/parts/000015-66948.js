66948(e, t, r) {
      const {
          Readable: n
        } = r(57075),
        {
          NoOpLogger: o,
          normalizeProvider: s
        } = r(42997),
        {
          HttpResponse: i,
          HttpRequest: a
        } = r(73931),
        {
          parseRfc7231DateTime: l,
          v4: c
        } = r(96851),
        {
          hasOwn: u
        } = r(11255),
        d = e => e?.body instanceof n || "undefined" != typeof ReadableStream && e?.body instanceof ReadableStream,
        p = ["AccessDeniedException", "AuthFailure", "InvalidSignatureException", "RequestExpired", "RequestInTheFuture", "RequestTimeTooSkewed", "SignatureDoesNotMatch"],
        h = ["BandwidthLimitExceeded", "EC2ThrottledException", "LimitExceededException", "PriorRequestNotComplete", "ProvisionedThroughputExceededException", "RequestLimitExceeded", "RequestThrottled", "RequestThrottledException", "SlowDown", "ThrottledException", "Throttling", "ThrottlingException", "TooManyRequestsException", "TransactionInProgressException"],
        m = ["TimeoutError", "RequestTimeout", "RequestTimeoutException"],
        f = [500, 502, 503, 504],
        g = ["ECONNRESET", "ECONNREFUSED", "EPIPE", "ETIMEDOUT"],
        y = ["EHOSTUNREACH", "ENETUNREACH", "ENOTFOUND", "EAI_AGAIN"],
        v = e => void 0 !== e?.$retryable,
        w = e => p.includes(e.name),
        b = e => e.$metadata?.clockSkewCorrected,
        _ = e => {
          const t = new Set(["Failed to fetch", "NetworkError when attempting to fetch resource", "The Internet connection appears to be offline", "Load failed", "Network request failed"]);
          return !!(e && e instanceof TypeError) && t.has(e.message);
        },
        S = e => 429 === e.$metadata?.httpStatusCode || h.includes(e.name) || 1 == e.$retryable?.throttling,
        x = (e, t = 0) => v(e) || b(e) || "InvalidSignatureException" === e.name && e.message?.includes("Signature expired") || m.includes(e.name) || g.includes(e?.code || "") || y.includes(e?.code || "") || f.includes(e.$metadata?.httpStatusCode || 0) || _(e) || T(e) || void 0 !== e.cause && t <= 10 && x(e.cause, t + 1),
        k = e => {
          if (void 0 !== e.$metadata?.httpStatusCode) {
            const t = e.$metadata.httpStatusCode;
            return 500 <= t && t <= 599 && !x(e);
          }
          return !1;
        };
      function T(e) {
        return "ERR_HTTP2_STREAM_ERROR" === e.code && e.message.includes("NGHTTP2_REFUSED_STREAM");
      }
      const E = 2e4,
        C = 500,
        I = "amz-sdk-invocation-id",
        A = "amz-sdk-request";
      function P(e, t) {
        if (i.isInstance(e)) for (const r in e.headers) {
          if (!u(e.headers, r)) continue;
          const n = r.toLowerCase();
          if ("retry-after" === n) {
            const n = e.headers[r];
            let o = NaN;
            if (n.endsWith("GMT")) try {
              o = (l(n).getTime() - Date.now()) / 1e3;
            } catch (e) {
              t?.trace?.("Failed to parse retry-after header"), t?.trace?.(e);
            } else n.match(/ GMT, ((\d+)|(\d+\.\d+))$/) ? o = Number(n.match(/ GMT, ([\d.]+)$/)?.[1]) : n.match(/^((\d+)|(\d+\.\d+))$/) ? o = Number(n) : Date.parse(n) >= Date.now() && (o = (Date.parse(n) - Date.now()) / 1e3);
            if (isNaN(o)) return;
            return new Date(Date.now() + 1e3 * o);
          }
          if ("x-amz-retry-after" === n) {
            const n = e.headers[r],
              o = Number(n);
            return isNaN(o) ? void t?.trace?.(`Failed to parse x-amz-retry-after=${n}`) : new Date(Date.now() + o);
          }
        }
      }
      const M = e => e instanceof Error ? e : e instanceof Object ? Object.assign(new Error(), e) : "string" == typeof e ? new Error(e) : new Error(`AWS SDK error wrapper for ${e}`);
      function R(e) {
        return t => (r, n) => async s => {
          let i = await t.retryStrategy();
          const l = await t.maxAttempts();
          if (!D(i)) return i?.mode && (n.userAgent = [...(n.userAgent || []), ["cfg/retry-mode", i.mode]]), i.retry(r, s);
          {
            let u = await i.acquireInitialRetryToken((n.partition_id ?? "") + (n.__retryLongPoll ? ":longpoll" : "")),
              d = new Error(),
              p = 0,
              h = 0;
            const {
                request: m
              } = s,
              f = a.isInstance(m);
            for (f && (m.headers[I] = c());;) try {
              f && (m.headers[A] = `attempt=${p + 1}; max=${l}`);
              const {
                response: e,
                output: t
              } = await r(s);
              return i.recordSuccess(u), t.$metadata.attempts = p + 1, t.$metadata.totalRetryDelay = h, {
                response: e,
                output: t
              };
            } catch (r) {
              const s = N(r, t.logger);
              if (d = M(r), f && e(m)) throw (n.logger instanceof o ? console : n.logger)?.warn("An error was encountered in a non-retryable streaming request."), d;
              try {
                u = await i.refreshRetryTokenForRetry(u, s);
              } catch (e) {
                throw d.$metadata || (d.$metadata = {}), d.$metadata.attempts = p + 1, d.$metadata.totalRetryDelay = h, d;
              }
              p = u.getRetryCount();
              const a = u.getRetryDelay();
              h += (u?.$retryLog?.acquisitionDelay ?? 0) + a, a > 0 && (await O(a));
            }
          }
        };
      }
      const O = e => new Promise(t => setTimeout(t, e)),
        D = e => void 0 !== e.acquireInitialRetryToken && void 0 !== e.refreshRetryTokenForRetry && void 0 !== e.recordSuccess,
        N = (e, t) => {
          const r = {
              error: e,
              errorType: F(e)
            },
            n = P(e.$response, t);
          return n && (r.retryAfterHint = n), r;
        },
        F = e => S(e) ? "THROTTLING" : x(e) ? "TRANSIENT" : k(e) ? "SERVER_ERROR" : "CLIENT_ERROR",
        L = {
          name: "retryMiddleware",
          tags: ["RETRY"],
          step: "finalizeRequest",
          priority: "high",
          override: !0
        };
      class U {
        static setTimeoutFn = (e, t) => setTimeout(e, t);
        beta;
        minCapacity;
        minFillRate;
        scaleConstant;
        smooth;
        enabled = !1;
        availableTokens = 0;
        lastMaxRate = 0;
        measuredTxRate = 0;
        requestCount = 0;
        fillRate;
        lastThrottleTime;
        lastTimestamp = 0;
        lastTxRateBucket;
        maxCapacity;
        timeWindow = 0;
        constructor(e) {
          this.beta = e?.beta ?? .7, this.minCapacity = e?.minCapacity ?? 1, this.minFillRate = e?.minFillRate ?? .5, this.scaleConstant = e?.scaleConstant ?? .4, this.smooth = e?.smooth ?? .8, this.lastThrottleTime = this.getCurrentTimeInSeconds(), this.lastTxRateBucket = Math.floor(this.getCurrentTimeInSeconds()), this.fillRate = this.minFillRate, this.maxCapacity = this.minCapacity;
        }
        async getSendToken() {
          return this.acquireTokenBucket(1);
        }
        updateClientSendingRate(e) {
          let t;
          this.updateMeasuredRate();
          const r = e;
          if ("THROTTLING" === r?.errorType || S(r?.error ?? e)) {
            const e = this.enabled ? Math.min(this.measuredTxRate, this.fillRate) : this.measuredTxRate;
            this.lastMaxRate = e, this.calculateTimeWindow(), this.lastThrottleTime = this.getCurrentTimeInSeconds(), t = this.cubicThrottle(e), this.enableTokenBucket();
          } else this.calculateTimeWindow(), t = this.cubicSuccess(this.getCurrentTimeInSeconds());
          const n = Math.min(t, 2 * this.measuredTxRate);
          this.updateTokenBucketRate(n);
        }
        getCurrentTimeInSeconds() {
          return Date.now() / 1e3;
        }
        async acquireTokenBucket(e) {
          if (this.enabled) {
            for (this.refillTokenBucket(); e > this.availableTokens;) {
              const t = (e - this.availableTokens) / this.fillRate * 1e3;
              await new Promise(e => U.setTimeoutFn(e, t)), this.refillTokenBucket();
            }
            this.availableTokens = this.availableTokens - e;
          }
        }
        refillTokenBucket() {
          const e = this.getCurrentTimeInSeconds();
          if (!this.lastTimestamp) return void (this.lastTimestamp = e);
          const t = (e - this.lastTimestamp) * this.fillRate;
          this.availableTokens = Math.min(this.maxCapacity, this.availableTokens + t), this.lastTimestamp = e;
        }
        calculateTimeWindow() {
          this.timeWindow = this.getPrecise(Math.pow(this.lastMaxRate * (1 - this.beta) / this.scaleConstant, 1 / 3));
        }
        cubicThrottle(e) {
          return this.getPrecise(e * this.beta);
        }
        cubicSuccess(e) {
          return this.getPrecise(this.scaleConstant * Math.pow(e - this.lastThrottleTime - this.timeWindow, 3) + this.lastMaxRate);
        }
        enableTokenBucket() {
          this.enabled = !0;
        }
        updateTokenBucketRate(e) {
          this.refillTokenBucket(), this.fillRate = Math.max(e, this.minFillRate), this.maxCapacity = Math.max(e, this.minCapacity), this.availableTokens = Math.min(this.availableTokens, this.maxCapacity);
        }
        updateMeasuredRate() {
          const e = this.getCurrentTimeInSeconds(),
            t = Math.floor(2 * e) / 2;
          if (this.requestCount++, t > this.lastTxRateBucket) {
            const e = this.requestCount / (t - this.lastTxRateBucket);
            this.measuredTxRate = this.getPrecise(e * this.smooth + this.measuredTxRate * (1 - this.smooth)), this.requestCount = 0, this.lastTxRateBucket = t;
          }
        }
        getPrecise(e) {
          return parseFloat(e.toFixed(8));
        }
      }
      class B {
        static v2026 = "undefined" != typeof process && "true" === process.env?.SMITHY_NEW_RETRIES_2026;
        static delay() {
          return B.v2026 ? 50 : 100;
        }
        static throttlingDelay() {
          return B.v2026 ? 1e3 : 500;
        }
        static cost() {
          return B.v2026 ? 14 : 5;
        }
        static throttlingCost() {
          return B.v2026 ? 5 : 10;
        }
        static modifiedCostType() {
          return B.v2026 ? "THROTTLING" : "TRANSIENT";
        }
      }
      class $ {
        x = B.delay();
        computeNextBackoffDelay(e) {
          const t = Math.random() * Math.min(this.x * 2 ** e, E);
          return Math.floor(t);
        }
        setDelayBase(e) {
          this.x = e;
        }
      }
      class q {
        delay;
        count;
        cost;
        longPoll;
        $retryLog = {
          acquisitionDelay: 0
        };
        constructor(e, t, r, n) {
          this.delay = e, this.count = t, this.cost = r, this.longPoll = n;
        }
        getRetryCount() {
          return this.count;
        }
        getRetryDelay() {
          return Math.min(E, this.delay);
        }
        getRetryCost() {
          return this.cost;
        }
        isLongPoll() {
          return this.longPoll;
        }
      }
      var j;
      !function (e) {
        e.STANDARD = "standard", e.ADAPTIVE = "adaptive";
      }(j || (j = {}));
      const J = 3,
        z = j.STANDARD,
        H = 1,
        W = 2,
        G = 3;
      let Y = class {
          mode = j.STANDARD;
          retryBackoffStrategy;
          capacity = C;
          maxAttemptsProvider;
          baseDelay;
          constructor(e) {
            "number" == typeof e ? this.maxAttemptsProvider = async () => e : "function" == typeof e ? this.maxAttemptsProvider = e : e && "object" == typeof e && (this.maxAttemptsProvider = async () => e.maxAttempts, this.baseDelay = e.baseDelay, this.retryBackoffStrategy = e.backoff), this.maxAttemptsProvider ??= async () => J, this.baseDelay ??= B.delay(), this.retryBackoffStrategy ??= new $();
          }
          async acquireInitialRetryToken(e) {
            return new q(B.delay(), 0, void 0, B.v2026 && e.includes(":longpoll"));
          }
          async refreshRetryTokenForRetry(e, t) {
            const r = await this.getMaxAttempts(),
              n = this.retryCode(e, t, r),
              o = 0 === n,
              s = e.isLongPoll?.();
            if (o || s) {
              const r = t.errorType;
              this.retryBackoffStrategy.setDelayBase("THROTTLING" === r ? B.throttlingDelay() : this.baseDelay);
              const i = this.retryBackoffStrategy.computeNextBackoffDelay(e.getRetryCount());
              let a = i;
              if (t.retryAfterHint instanceof Date && (a = Math.max(i, Math.min(t.retryAfterHint.getTime() - Date.now(), i + 5e3))), o) {
                const t = this.getCapacityCost(r);
                this.capacity -= t;
                const n = new q(0, e.getRetryCount() + 1, t, e.isLongPoll?.() ?? !1);
                return await new Promise(e => setTimeout(e, a)), n.$retryLog.acquisitionDelay = a, n;
              }
              {
                const e = B.v2026 && n === G && s ? a : 0;
                e > 0 && (await new Promise(t => setTimeout(t, e)));
              }
            }
            throw new Error("No retry token available");
          }
          recordSuccess(e) {
            this.capacity = Math.min(C, this.capacity + (e.getRetryCost() ?? 1));
          }
          getCapacity() {
            return this.capacity;
          }
          async maxAttempts() {
            return this.maxAttemptsProvider();
          }
          async getMaxAttempts() {
            try {
              return await this.maxAttemptsProvider();
            } catch (e) {
              return console.warn(`Max attempts provider could not resolve. Using default of ${J}`), J;
            }
          }
          retryCode(e, t, r) {
            const n = e.getRetryCount() + 1,
              o = this.isRetryableError(t.errorType) ? 0 : H,
              s = n < r ? 0 : W,
              i = this.capacity >= this.getCapacityCost(t.errorType) ? 0 : G;
            return o || s || i;
          }
          getCapacityCost(e) {
            return e === B.modifiedCostType() ? B.throttlingCost() : B.cost();
          }
          isRetryableError(e) {
            return "THROTTLING" === e || "TRANSIENT" === e;
          }
        },
        V = class {
          mode = j.ADAPTIVE;
          rateLimiter;
          standardRetryStrategy;
          constructor(e, t) {
            const {
              rateLimiter: r
            } = t ?? {};
            this.rateLimiter = r ?? new U(), this.standardRetryStrategy = new Y(t ? {
              maxAttempts: "number" == typeof e ? e : 3,
              ...t
            } : e);
          }
          async acquireInitialRetryToken(e) {
            const t = await this.standardRetryStrategy.acquireInitialRetryToken(e);
            return await this.rateLimiter.getSendToken(), t;
          }
          async refreshRetryTokenForRetry(e, t) {
            this.rateLimiter.updateClientSendingRate(t);
            const r = await this.standardRetryStrategy.refreshRetryTokenForRetry(e, t);
            return await this.rateLimiter.getSendToken(), r;
          }
          recordSuccess(e) {
            this.rateLimiter.updateClientSendingRate({}), this.standardRetryStrategy.recordSuccess(e);
          }
          async maxAttemptsProvider() {
            return this.standardRetryStrategy.maxAttempts();
          }
        };
      const K = (e, t) => Math.floor(Math.min(E, Math.random() * 2 ** t * e)),
        Z = e => !!e && (v(e) || w(e) || S(e) || x(e));
      class X {
        maxAttemptsProvider;
        retryDecider;
        delayDecider;
        retryQuota;
        mode = j.STANDARD;
        constructor(e, t) {
          this.maxAttemptsProvider = e, this.retryDecider = t?.retryDecider ?? Z, this.delayDecider = t?.delayDecider ?? K, this.retryQuota = t?.retryQuota ?? (e => {
            const t = e;
            let r = e;
            const n = e => "TimeoutError" === e.name ? 10 : 5,
              o = e => n(e) <= r;
            return Object.freeze({
              hasRetryTokens: o,
              retrieveRetryTokens: e => {
                if (!o(e)) throw new Error("No retry token available");
                const t = n(e);
                return r -= t, t;
              },
              releaseRetryTokens: e => {
                r += e ?? 1, r = Math.min(r, t);
              }
            });
          })(C);
        }
        shouldRetry(e, t, r) {
          return t < r && this.retryDecider(e) && this.retryQuota.hasRetryTokens(e);
        }
        async getMaxAttempts() {
          let e;
          try {
            e = await this.maxAttemptsProvider();
          } catch (t) {
            e = J;
          }
          return e;
        }
        async retry(e, t, r) {
          let n,
            o = 0,
            s = 0;
          const i = await this.getMaxAttempts(),
            {
              request: l
            } = t;
          for (a.isInstance(l) && (l.headers[I] = c());;) try {
            a.isInstance(l) && (l.headers[A] = `attempt=${o + 1}; max=${i}`), r?.beforeRequest && (await r.beforeRequest());
            const {
              response: c,
              output: u
            } = await e(t);
            return r?.afterRequest && r.afterRequest(c), this.retryQuota.releaseRetryTokens(n), u.$metadata.attempts = o + 1, u.$metadata.totalRetryDelay = s, {
              response: c,
              output: u
            };
          } catch (e) {
            const t = M(e);
            if (o++, this.shouldRetry(t, o, i)) {
              n = this.retryQuota.retrieveRetryTokens(t);
              const e = this.delayDecider(S(t) ? 500 : 100, o),
                r = Q(t.$response),
                i = Math.max(r || 0, e);
              s += i, await new Promise(e => setTimeout(e, i));
              continue;
            }
            throw t.$metadata || (t.$metadata = {}), t.$metadata.attempts = o, t.$metadata.totalRetryDelay = s, t;
          }
        }
      }
      const Q = e => {
        if (!i.isInstance(e)) return;
        const t = Object.keys(e.headers).find(e => "retry-after" === e.toLowerCase());
        if (!t) return;
        const r = e.headers[t],
          n = Number(r);
        if (!Number.isNaN(n)) return Math.min(1e3 * n, 2e4);
        const o = new Date(r);
        return Math.min(o.getTime() - Date.now(), 2e4);
      };
      const ee = "AWS_MAX_ATTEMPTS",
        te = "max_attempts",
        re = {
          environmentVariableSelector: e => {
            const t = e[ee];
            if (!t) return;
            const r = parseInt(t);
            if (Number.isNaN(r)) throw new Error(`Environment variable ${ee} mast be a number, got "${t}"`);
            return r;
          },
          configFileSelector: e => {
            const t = e[te];
            if (!t) return;
            const r = parseInt(t);
            if (Number.isNaN(r)) throw new Error(`Shared config file entry ${te} mast be a number, got "${t}"`);
            return r;
          },
          default: J
        },
        ne = "AWS_RETRY_MODE",
        oe = "retry_mode",
        se = {
          environmentVariableSelector: e => e[ne],
          configFileSelector: e => e[oe],
          default: z
        },
        ie = () => e => async t => {
          const {
            request: r
          } = t;
          return a.isInstance(r) && (delete r.headers[I], delete r.headers[A]), e(t);
        },
        ae = {
          name: "omitRetryHeadersMiddleware",
          tags: ["RETRY", "HEADERS", "OMIT_RETRY_HEADERS"],
          relation: "before",
          toMiddleware: "awsAuthMiddleware",
          override: !0
        },
        le = R(d),
        ce = function (e) {
          const t = R(e);
          return e => ({
            applyToStack: r => {
              r.add(t(e), L);
            }
          });
        }(d);
      t.RETRY_MODES = j, t.Retry = B;
    },
    93353(e, t, r) {
      const {
          getSmithyContext: n,
          HttpResponse: o,
          toEndpointV1: s
        } = r(11255),
        i = e => "function" == typeof e ? e() : e,
        a = (e, t, r, n, o) => ({
          name: t,
          namespace: e,
          traits: r,
          input: n,
          output: o
        }),
        l = (e, t) => (t.find(([t]) => t.match(e)) || [void 0, void 0])[1],
        c = {
          name: "deserializerMiddleware",
          step: "deserialize",
          tags: ["DESERIALIZER"],
          override: !0
        },
        u = {
          name: "serializerMiddleware",
          step: "serialize",
          tags: ["SERIALIZER"],
          override: !0
        };
      class d {
        name;
        namespace;
        traits;
        static assign(e, t) {
          return Object.assign(e, t);
        }
        static [Symbol.hasInstance](e) {
          const t = this.prototype.isPrototypeOf(e);
          if (!t && "object" == typeof e && null !== e) {
            return e.symbol === this.symbol;
          }
          return t;
        }
        getName() {
          return this.namespace + "#" + this.name;
        }
      }
      class p extends d {
        static symbol = Symbol.for("@smithy/lis");
        valueSchema;
        symbol = p.symbol;
      }
      class h extends d {
        static symbol = Symbol.for("@smithy/map");
        keySchema;
        valueSchema;
        symbol = h.symbol;
      }
      class m extends d {
        static symbol = Symbol.for("@smithy/ope");
        input;
        output;
        symbol = m.symbol;
      }
      class f extends d {
        static symbol = Symbol.for("@smithy/str");
        memberNames;
        memberList;
        symbol = f.symbol;
      }
      class g extends f {
        static symbol = Symbol.for("@smithy/err");
        ctor;
        symbol = g.symbol;
      }
      const y = [];
      function v(e) {
        if ("object" == typeof e) return e;
        if (y[e |= 0]) return y[e];
        const t = {};
        let r = 0;
        for (const n of ["httpLabel", "idempotent", "idempotencyToken", "sensitive", "httpPayload", "httpResponseCode", "httpQueryParams"]) 1 == (e >> r++ & 1) && (t[n] = 1);
        return y[e] = t;
      }
      const w = Symbol.for("@smithy/nor-struct-it"),
        b = Symbol.for("@smithy/ns"),
        _ = [],
        S = {};
      class x {
        ref;
        memberName;
        static symbol = Symbol.for("@smithy/nor");
        symbol = x.symbol;
        name;
        schema;
        _isMemberSchema;
        traits;
        memberTraits;
        normalizedTraits;
        constructor(e, t) {
          this.ref = e, this.memberName = t;
          const r = [];
          let n = e,
            o = e;
          for (this._isMemberSchema = !1; T(n);) r.push(n[1]), n = n[0], o = i(n), this._isMemberSchema = !0;
          if (r.length > 0) {
            this.memberTraits = {};
            for (let e = r.length - 1; e >= 0; --e) {
              const t = r[e];
              Object.assign(this.memberTraits, v(t));
            }
          } else this.memberTraits = 0;
          if (o instanceof x) {
            const e = this.memberTraits;
            return Object.assign(this, o), this.memberTraits = Object.assign({}, e, o.getMemberTraits(), this.getMemberTraits()), this.normalizedTraits = void 0, void (this.memberName = t ?? o.memberName);
          }
          if (this.schema = i(o), E(this.schema) ? (this.name = `${this.schema[1]}#${this.schema[2]}`, this.traits = this.schema[3]) : (this.name = this.memberName ?? String(o), this.traits = 0), this._isMemberSchema && !t) throw new Error(`@smithy/core/schema - NormalizedSchema member init ${this.getName(!0)} missing member name.`);
        }
        static [Symbol.hasInstance](e) {
          const t = this.prototype.isPrototypeOf(e);
          if (!t && "object" == typeof e && null !== e) {
            return e.symbol === this.symbol;
          }
          return t;
        }
        static of(e) {
          const t = "function" == typeof e || "object" == typeof e && null !== e;
          if ("number" == typeof e) {
            if (_[e]) return _[e];
          } else if ("string" == typeof e) {
            if (S[e]) return S[e];
          } else if (t && e[b]) return e[b];
          const r = i(e);
          if (r instanceof x) return r;
          if (T(r)) {
            const [t, n] = r;
            if (t instanceof x) return Object.assign(t.getMergedTraits(), v(n)), t;
            throw new Error(`@smithy/core/schema - may not init unwrapped member schema=${JSON.stringify(e, null, 2)}.`);
          }
          const n = new x(r);
          return t ? e[b] = n : "string" == typeof r ? S[r] = n : "number" == typeof r ? _[r] = n : n;
        }
        getSchema() {
          const e = this.schema;
          return Array.isArray(e) && 0 === e[0] ? e[4] : e;
        }
        getName(e = !1) {
          const {
            name: t
          } = this;
          return !e && t && t.includes("#") ? t.split("#")[1] : t || void 0;
        }
        getMemberName() {
          return this.memberName;
        }
        isMemberSchema() {
          return this._isMemberSchema;
        }
        isListSchema() {
          const e = this.getSchema();
          return "number" == typeof e ? e >= 64 && e < 128 : 1 === e[0];
        }
        isMapSchema() {
          const e = this.getSchema();
          return "number" == typeof e ? e >= 128 && e <= 255 : 2 === e[0];
        }
        isStructSchema() {
          const e = this.getSchema();
          if ("object" != typeof e) return !1;
          const t = e[0];
          return 3 === t || -3 === t || 4 === t;
        }
        isUnionSchema() {
          const e = this.getSchema();
          return "object" == typeof e && 4 === e[0];
        }
        isBlobSchema() {
          const e = this.getSchema();
          return 21 === e || 42 === e;
        }
        isTimestampSchema() {
          const e = this.getSchema();
          return "number" == typeof e && e >= 4 && e <= 7;
        }
        isUnitSchema() {
          return "unit" === this.getSchema();
        }
        isDocumentSchema() {
          return 15 === this.getSchema();
        }
        isStringSchema() {
          return 0 === this.getSchema();
        }
        isBooleanSchema() {
          return 2 === this.getSchema();
        }
        isNumericSchema() {
          return 1 === this.getSchema();
        }
        isBigIntegerSchema() {
          return 17 === this.getSchema();
        }
        isBigDecimalSchema() {
          return 19 === this.getSchema();
        }
        isStreaming() {
          const {
            streaming: e
          } = this.getMergedTraits();
          return !!e || 42 === this.getSchema();
        }
        isIdempotencyToken() {
          return !!this.getMergedTraits().idempotencyToken;
        }
        getMergedTraits() {
          return this.normalizedTraits ?? (this.normalizedTraits = {
            ...this.getOwnTraits(),
            ...this.getMemberTraits()
          });
        }
        getMemberTraits() {
          return v(this.memberTraits);
        }
        getOwnTraits() {
          return v(this.traits);
        }
        getKeySchema() {
          const [e, t] = [this.isDocumentSchema(), this.isMapSchema()];
          if (!e && !t) throw new Error(`@smithy/core/schema - cannot get key for non-map: ${this.getName(!0)}`);
          const r = this.getSchema();
          return k([e ? 15 : r[4] ?? 0, 0], "key");
        }
        getValueSchema() {
          const e = this.getSchema(),
            [t, r, n] = [this.isDocumentSchema(), this.isMapSchema(), this.isListSchema()],
            o = "number" == typeof e ? 63 & e : e && "object" == typeof e && (r || n) ? e[3 + e[0]] : t ? 15 : void 0;
          if (null != o) return k([o, 0], r ? "value" : "member");
          throw new Error(`@smithy/core/schema - ${this.getName(!0)} has no value member.`);
        }
        getMemberSchema(e) {
          const t = this.getSchema();
          if (this.isStructSchema() && t[4].includes(e)) {
            const r = t[4].indexOf(e),
              n = t[5][r];
            return k(T(n) ? n : [n, 0], e);
          }
          if (this.isDocumentSchema()) return k([15, 0], e);
          throw new Error(`@smithy/core/schema - ${this.getName(!0)} has no member=${e}.`);
        }
        getMemberSchemas() {
          const e = {};
          try {
            for (const [t, r] of this.structIterator()) e[t] = r;
          } catch (e) {}
          return e;
        }
        getEventStreamMember() {
          if (this.isStructSchema()) for (const [e, t] of this.structIterator()) if (t.isStreaming() && t.isStructSchema()) return e;
          return "";
        }
        *structIterator() {
          if (this.isUnitSchema()) return;
          if (!this.isStructSchema()) throw new Error("@smithy/core/schema - cannot iterate non-struct schema.");
          const e = this.getSchema(),
            t = e[4].length;
          let r = e[w];
          if (r && t === r.length) yield* r;else {
            r = Array(t);
            for (let n = 0; n < t; ++n) {
              const t = e[4][n],
                o = k([e[5][n], 0], t);
              yield r[n] = [t, o];
            }
            e[w] = r;
          }
        }
      }
      function k(e, t) {
        if (e instanceof x) return Object.assign(e, {
          memberName: t,
          _isMemberSchema: !0
        });
        return new x(e, t);
      }
      const T = e => Array.isArray(e) && 2 === e.length,
        E = e => Array.isArray(e) && e.length >= 5;
      class C extends d {
        static symbol = Symbol.for("@smithy/sim");
        schemaRef;
        symbol = C.symbol;
      }
      class I {
        namespace;
        schemas;
        exceptions;
        static registries = new Map();
        constructor(e, t = new Map(), r = new Map()) {
          this.namespace = e, this.schemas = t, this.exceptions = r;
        }
        static for(e) {
          return I.registries.has(e) || I.registries.set(e, new I(e)), I.registries.get(e);
        }
        copyFrom(e) {
          const {
            schemas: t,
            exceptions: r
          } = this;
          for (const [r, n] of e.schemas) t.has(r) || t.set(r, n);
          for (const [t, n] of e.exceptions) r.has(t) || r.set(t, n);
        }
        register(e, t) {
          const r = this.normalizeShapeId(e);
          for (const e of [this, I.for(r.split("#")[0])]) e.schemas.set(r, t);
        }
        getSchema(e) {
          const t = this.normalizeShapeId(e);
          if (!this.schemas.has(t)) {
            if (!e.includes("#")) {
              const t = "#" + e,
                r = [];
              for (const [e, n] of this.schemas.entries()) e.endsWith(t) && r.push(n);
              if (1 === r.length) return r[0];
            }
            throw new Error(`@smithy/core/schema - schema not found for ${t}`);
          }
          return this.schemas.get(t);
        }
        registerError(e, t) {
          const r = e,
            n = r[1];
          for (const e of [this, I.for(n)]) e.schemas.set(n + "#" + r[2], r), e.exceptions.set(r, t);
        }
        getErrorCtor(e) {
          const t = e;
          if (this.exceptions.has(t)) return this.exceptions.get(t);
          return I.for(t[1]).exceptions.get(t);
        }
        getBaseException() {
          for (const e of this.exceptions.keys()) if (Array.isArray(e)) {
            const [, t, r] = e,
              n = t + "#" + r;
            if (n.startsWith("smithy.ts.sdk.synthetic.") && n.endsWith("ServiceException")) return e;
          }
        }
        find(e) {
          for (const t of this.schemas.values()) if (e(t)) return t;
        }
        clear() {
          this.schemas.clear(), this.exceptions.clear();
        }
        normalizeShapeId(e) {
          return e.includes("#") ? e : this.namespace + "#" + e;
        }
      }
      t.ErrorSchema = g, t.ListSchema = p, t.MapSchema = h, t.NormalizedSchema = x, t.OperationSchema = m, t.SCHEMA = {
        BLOB: 21,
        STREAMING_BLOB: 42,
        BOOLEAN: 2,
        STRING: 0,
        NUMERIC: 1,
        BIG_INTEGER: 17,
        BIG_DECIMAL: 19,
        DOCUMENT: 15,
        TIMESTAMP_DEFAULT: 4,
        TIMESTAMP_DATE_TIME: 5,
        TIMESTAMP_HTTP_DATE: 6,
        TIMESTAMP_EPOCH_SECONDS: 7,
        LIST_MODIFIER: 64,
        MAP_MODIFIER: 128
      }, t.Schema = d, t.SimpleSchema = C, t.StructureSchema = f, t.TypeRegistry = I, t.deref = i, t.deserializerMiddlewareOption = c, t.error = (e, t, r, n, o, s) => d.assign(new g(), {
        name: t,
        namespace: e,
        traits: r,
        memberNames: n,
        memberList: o,
        ctor: null
      }), t.getSchemaSerdePlugin = function (e) {
        return {
          applyToStack: t => {
            t.add((e => (t, r) => async o => {
              const {
                  operationSchema: i
                } = n(r),
                [, l, c, u, d, p] = i ?? [],
                h = r.endpointV2 ? async () => s(r.endpointV2) : e.endpoint,
                m = await e.protocol.serializeRequest(a(l, c, u, d, p), o.input, {
                  ...e,
                  ...r,
                  endpoint: h
                });
              return t({
                ...o,
                request: m
              });
            })(e), u), t.add((e => (t, r) => async s => {
              const {
                  response: i
                } = await t(s),
                {
                  operationSchema: c
                } = n(r),
                [, u, d, p, h, m] = c ?? [];
              try {
                return {
                  response: i,
                  output: await e.protocol.deserializeResponse(a(u, d, p, h, m), {
                    ...e,
                    ...r
                  }, i)
                };
              } catch (e) {
                if (Object.defineProperty(e, "$response", {
                  value: i,
                  enumerable: !1,
                  writable: !1,
                  configurable: !1
                }), !("$metadata" in e)) {
                  const t = "Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.";
                  try {
                    e.message += "\n  " + t;
                  } catch (e) {
                    r.logger && "NoOpLogger" !== r.logger?.constructor?.name ? r.logger?.warn?.(t) : console.warn(t);
                  }
                  void 0 !== e.$responseBodyText && e.$response && (e.$response.body = e.$responseBodyText);
                  try {
                    if (o.isInstance(i)) {
                      const {
                          headers: t = {},
                          statusCode: r
                        } = i,
                        n = Object.entries(t);
                      e.$metadata = {
                        httpStatusCode: r,
                        requestId: l(/^x-[\w-]+-request-?id$/, n),
                        extendedRequestId: l(/^x-[\w-]+-id-2$/, n),
                        cfId: l(/^x-[\w-]+-cf-id$/, n)
                      };
                    }
                  } catch (e) {}
                }
                throw e;
              }
            })(e), c), e.protocol.setSerdeContext(e);
          }
        };
      }, t.isStaticSchema = E, t.list = (e, t, r, n) => d.assign(new p(), {
        name: t,
        namespace: e,
        traits: r,
        valueSchema: n
      }), t.map = (e, t, r, n, o) => d.assign(new h(), {
        name: t,
        namespace: e,
        traits: r,
        keySchema: n,
        valueSchema: o
      }), t.op = (e, t, r, n, o) => d.assign(new m(), {
        name: t,
        namespace: e,
        traits: r,
        input: n,
        output: o
      }), t.operation = a, t.serializerMiddlewareOption = u, t.sim = (e, t, r, n) => d.assign(new C(), {
        name: t,
        namespace: e,
        traits: n,
        schemaRef: r
      }), t.simAdapter = (e, t, r, n) => d.assign(new C(), {
        name: t,
        namespace: e,
        traits: r,
        schemaRef: n
      }), t.simpleSchemaCacheN = _, t.simpleSchemaCacheS = S, t.struct = (e, t, r, n, o) => d.assign(new f(), {
        name: t,
        namespace: e,
        traits: r,
        memberNames: n,
        memberList: o
      }), t.traitsCache = y, t.translateTraits = v;
    }