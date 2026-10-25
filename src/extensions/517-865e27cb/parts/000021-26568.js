26568(e, t, r) {
    "use strict";

    r.d(t, {
      Hash: () => a
    });
    var n = r(90443),
      s = r(6846);
    var i = r(20181),
      o = r(76982);
    class a {
      algorithmIdentifier;
      secret;
      hash;
      constructor(e, t) {
        this.algorithmIdentifier = e, this.secret = t, this.reset();
      }
      update(e, t) {
        var r;
        this.hash.update("string" == typeof (r = c(e, t)) ? (0, s.a)(r) : ArrayBuffer.isView(r) ? new Uint8Array(r.buffer, r.byteOffset, r.byteLength / Uint8Array.BYTES_PER_ELEMENT) : new Uint8Array(r));
      }
      digest() {
        return Promise.resolve(this.hash.digest());
      }
      reset() {
        this.hash = this.secret ? (0, o.createHmac)(this.algorithmIdentifier, c(this.secret)) : (0, o.createHash)(this.algorithmIdentifier);
      }
    }
    function c(e, t) {
      return i.Buffer.isBuffer(e) ? e : "string" == typeof e ? (0, n.s)(e, t) : ArrayBuffer.isView(e) ? (0, n.Q)(e.buffer, e.byteOffset, e.byteLength) : (0, n.Q)(e);
    }
  },
  58004(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      contentLengthMiddleware: () => i
    });
    var n = r(50333);
    const s = "content-length";
    function i(e) {
      return t => async r => {
        const i = r.request;
        if (n.K.isInstance(i)) {
          const {
            body: t,
            headers: r
          } = i;
          if (t && -1 === Object.keys(r).map(e => e.toLowerCase()).indexOf(s)) try {
            const r = e(t);
            i.headers = {
              ...i.headers,
              [s]: String(r)
            };
          } catch (e) {}
        }
        return t({
          ...r,
          request: i
        });
      };
    }
    const o = {
      step: "build",
      tags: ["SET_CONTENT_LENGTH", "CONTENT_LENGTH"],
      name: "contentLengthMiddleware",
      override: !0
    };
    r.d(t, ["contentLengthMiddlewareOptions", 0, o, "getContentLengthPlugin", 0, e => ({
      applyToStack: t => {
        t.add(i(e.bodyLengthChecker), o);
      }
    })]);
  },
  53804(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      endpointMiddleware: () => S,
      endpointMiddlewareOptions: () => v,
      getEndpointFromInstructions: () => g,
      getEndpointPlugin: () => E,
      resolveEndpointConfig: () => N,
      resolveEndpointRequiredConfig: () => T,
      resolveParams: () => m,
      toEndpointV1: () => p
    });
    const n = /^[a-z0-9][a-z0-9\.\-]{1,61}[a-z0-9]$/,
      s = /(\d+\.){3}\d+/,
      i = /\.\./,
      o = e => n.test(e) && !s.test(e) && !i.test(e),
      a = e => {
        const [t, r, n,,, s] = e.split(":"),
          i = "arn" === t && e.split(":").length >= 6,
          o = Boolean(i && r && n && s);
        if (i && !o) throw new Error(`Invalid ARN: ${e} was an invalid ARN.`);
        return o;
      },
      c = (e, t, r, n = !1) => {
        const s = async () => {
          let s;
          if (n) {
            const n = r.clientContextParams,
              i = n?.[e];
            s = i ?? r[e] ?? r[t];
          } else s = r[e] ?? r[t];
          return "function" == typeof s ? s() : s;
        };
        return "credentialScope" === e || "CredentialScope" === t ? async () => {
          const e = "function" == typeof r.credentials ? await r.credentials() : r.credentials;
          return e?.credentialScope ?? e?.CredentialScope;
        } : "accountId" === e || "AccountId" === t ? async () => {
          const e = "function" == typeof r.credentials ? await r.credentials() : r.credentials;
          return e?.accountId ?? e?.AccountId;
        } : "endpoint" === e || "endpoint" === t ? async () => {
          if (!1 === r.isCustomEndpoint) return;
          const e = await s();
          if (e && "object" == typeof e) {
            if ("url" in e) return e.url.href;
            if ("hostname" in e) {
              const {
                protocol: t,
                hostname: r,
                port: n,
                path: s
              } = e;
              return `${t}//${r}${n ? ":" + n : ""}${s}`;
            }
          }
          return e;
        } : s;
      };
    var l = r(56508);
    const u = "AWS_ENDPOINT_URL",
      d = "endpoint_url",
      h = async e => (0, l.Z)((e => ({
        environmentVariableSelector: t => {
          const r = e.split(" ").map(e => e.toUpperCase()),
            n = t[[u, ...r].join("_")];
          if (n) return n;
          return t[u] || void 0;
        },
        configFileSelector: (t, r) => {
          if (r && t.services) {
            const n = r[["services", t.services].join(".")];
            if (n) {
              const t = n[[e.split(" ").map(e => e.toLowerCase()).join("_"), d].join(".")];
              if (t) return t;
            }
          }
          const n = t[d];
          if (n) return n;
        },
        default: void 0
      }))(e ?? ""))();
    var f = r(55264);
    const p = e => {
        if ("object" == typeof e) {
          if ("url" in e) {
            const t = (0, f.parseUrl)(e.url);
            if (e.headers) {
              t.headers = {};
              for (const [r, n] of Object.entries(e.headers)) t.headers[r.toLowerCase()] = n.join(", ");
            }
            return t;
          }
          return e;
        }
        return (0, f.parseUrl)(e);
      },
      g = async (e, t, r, n) => {
        if (!r.isCustomEndpoint) {
          let e;
          e = r.serviceConfiguredEndpoint ? await r.serviceConfiguredEndpoint() : await h(r.serviceId), e && (r.endpoint = () => Promise.resolve(p(e)), r.isCustomEndpoint = !0);
        }
        const s = await m(e, t, r);
        if ("function" != typeof r.endpointProvider) throw new Error("config.endpointProvider is not set.");
        const i = r.endpointProvider(s, n);
        if (r.isCustomEndpoint && r.endpoint) {
          const e = await r.endpoint();
          if (e?.headers) {
            i.headers ??= {};
            for (const [t, r] of Object.entries(e.headers)) i.headers[t] = Array.isArray(r) ? r : [r];
          }
        }
        return i;
      },
      m = async (e, t, r) => {
        const n = {},
          s = t?.getEndpointParameterInstructions?.() || {};
        for (const [t, i] of Object.entries(s)) switch (i.type) {
          case "staticContextParams":
            n[t] = i.value;
            break;
          case "contextParams":
            n[t] = e[i.name];
            break;
          case "clientContextParams":
          case "builtInParams":
            n[t] = await c(i.name, t, r, "builtInParams" !== i.type)();
            break;
          case "operationContextParams":
            n[t] = i.get(e);
            break;
          default:
            throw new Error("Unrecognized endpoint parameter instruction: " + JSON.stringify(i));
        }
        return 0 === Object.keys(s).length && Object.assign(n, r), "s3" === String(r.serviceId).toLowerCase() && (await (async e => {
          const t = e?.Bucket || "";
          if ("string" == typeof e.Bucket && (e.Bucket = t.replace(/#/g, encodeURIComponent("#")).replace(/\?/g, encodeURIComponent("?"))), a(t)) {
            if (!0 === e.ForcePathStyle) throw new Error("Path-style addressing cannot be used with ARN buckets");
          } else (!o(t) || -1 !== t.indexOf(".") && !String(e.Endpoint).startsWith("http:") || t.toLowerCase() !== t || t.length < 3) && (e.ForcePathStyle = !0);
          return e.DisableMultiRegionAccessPoints && (e.disableMultiRegionAccessPoints = !0, e.DisableMRAP = !0), e;
        })(n)), n;
      };
    var y = r(55909),
      w = r(85919);
    const S = ({
      config: e,
      instructions: t
    }) => (r, n) => async s => {
      e.isCustomEndpoint && (0, y.setFeature)(n, "ENDPOINT_OVERRIDE", "N");
      const i = await g(s.input, {
        getEndpointParameterInstructions: () => t
      }, {
        ...e
      }, n);
      n.endpointV2 = i, n.authSchemes = i.properties?.authSchemes;
      const o = n.authSchemes?.[0];
      if (o) {
        n.signing_region = o.signingRegion, n.signing_service = o.signingName;
        const e = (0, w.u)(n),
          t = e?.selectedHttpAuthScheme?.httpAuthOption;
        t && (t.signingProperties = Object.assign(t.signingProperties || {}, {
          signing_region: o.signingRegion,
          signingRegion: o.signingRegion,
          signing_service: o.signingName,
          signingName: o.signingName,
          signingRegionSet: o.signingRegionSet
        }, o.properties));
      }
      return r({
        ...s
      });
    };
    const b = {
      name: "serializerMiddleware",
      step: "serialize",
      tags: ["SERIALIZER"],
      override: !0
    };
    const v = {
        step: "serialize",
        tags: ["ENDPOINT_PARAMETERS", "ENDPOINT_V2", "ENDPOINT"],
        name: "endpointV2Middleware",
        override: !0,
        relation: "before",
        toMiddleware: b.name
      },
      E = (e, t) => ({
        applyToStack: r => {
          r.addRelativeTo(S({
            config: e,
            instructions: t
          }), v);
        }
      });
    var x = r(90570);
    const N = e => {
        const t = e.tls ?? !0,
          {
            endpoint: r,
            useDualstackEndpoint: n,
            useFipsEndpoint: s
          } = e,
          i = null != r ? async () => p(await (0, x.t)(r)()) : void 0,
          o = !!r,
          a = Object.assign(e, {
            endpoint: i,
            tls: t,
            isCustomEndpoint: o,
            useDualstackEndpoint: (0, x.t)(n ?? !1),
            useFipsEndpoint: (0, x.t)(s ?? !1)
          });
        let c;
        return a.serviceConfiguredEndpoint = async () => (e.serviceId && !c && (c = h(e.serviceId)), c), a;
      },
      T = e => {
        const {
          endpoint: t
        } = e;
        return void 0 === t && (e.endpoint = async () => {
          throw new Error("@smithy/middleware-endpoint: (default endpointRuleSet) endpoint is not set - you must configure an endpoint.");
        }), e;
      };
  },
  9406(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      AdaptiveRetryStrategy: () => C,
      CONFIG_MAX_ATTEMPTS: () => U,
      CONFIG_RETRY_MODE: () => z,
      ENV_MAX_ATTEMPTS: () => L,
      ENV_RETRY_MODE: () => V,
      NODE_MAX_ATTEMPT_CONFIG_OPTIONS: () => B,
      NODE_RETRY_MODE_CONFIG_OPTIONS: () => q,
      StandardRetryStrategy: () => _,
      defaultDelayDecider: () => N,
      defaultRetryDecider: () => T,
      getOmitRetryHeadersPlugin: () => G,
      getRetryAfterHint: () => Y,
      getRetryPlugin: () => oe,
      omitRetryHeadersMiddleware: () => H,
      omitRetryHeadersMiddlewareOptions: () => W,
      resolveRetryConfig: () => F,
      retryMiddleware: () => ee,
      retryMiddlewareOptions: () => ie
    });
    const n = ["AuthFailure", "InvalidSignatureException", "RequestExpired", "RequestInTheFuture", "RequestTimeTooSkewed", "SignatureDoesNotMatch"],
      s = ["BandwidthLimitExceeded", "EC2ThrottledException", "LimitExceededException", "PriorRequestNotComplete", "ProvisionedThroughputExceededException", "RequestLimitExceeded", "RequestThrottled", "RequestThrottledException", "SlowDown", "ThrottledException", "Throttling", "ThrottlingException", "TooManyRequestsException", "TransactionInProgressException"],
      i = ["TimeoutError", "RequestTimeout", "RequestTimeoutException"],
      o = [500, 502, 503, 504],
      a = ["ECONNRESET", "ECONNREFUSED", "EPIPE", "ETIMEDOUT"],
      c = ["EHOSTUNREACH", "ENETUNREACH", "ENOTFOUND"],
      l = e => void 0 !== e?.$retryable,
      u = e => 429 === e.$metadata?.httpStatusCode || s.includes(e.name) || 1 == e.$retryable?.throttling,
      d = (e, t = 0) => l(e) || (e => e.$metadata?.clockSkewCorrected)(e) || "InvalidSignatureException" === e.name && e.message?.includes("Signature expired") || i.includes(e.name) || a.includes(e?.code || "") || c.includes(e?.code || "") || o.includes(e.$metadata?.httpStatusCode || 0) || (e => {
        const t = new Set(["Failed to fetch", "NetworkError when attempting to fetch resource", "The Internet connection appears to be offline", "Load failed", "Network request failed"]);
        return !!(e && e instanceof TypeError) && t.has(e.message);
      })(e) || function (e) {
        return "ERR_HTTP2_STREAM_ERROR" === e.code && e.message.includes("NGHTTP2_REFUSED_STREAM");
      }(e) || void 0 !== e.cause && t <= 10 && d(e.cause, t + 1);
    class h {
      static setTimeoutFn = setTimeout;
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
        if ("THROTTLING" === r?.errorType || u(r?.error ?? e)) {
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
            await new Promise(e => h.setTimeoutFn(e, t)), this.refillTokenBucket();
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
    var f = r(64972),
      p = r(50333),
      g = r(7369);
    const m = "amz-sdk-invocation-id",
      y = "amz-sdk-request";
    var w = r(76982),
      S = r.n(w);
    const b = S().randomUUID.bind(S()),
      v = Array.from({
        length: 256
      }, (e, t) => t.toString(16).padStart(2, "0")),
      E = () => {
        if (b) return b();
        const e = new Uint8Array(16);
        return crypto.getRandomValues(e), e[6] = 15 & e[6] | 64, e[8] = 63 & e[8] | 128, v[e[0]] + v[e[1]] + v[e[2]] + v[e[3]] + "-" + v[e[4]] + v[e[5]] + "-" + v[e[6]] + v[e[7]] + "-" + v[e[8]] + v[e[9]] + "-" + v[e[10]] + v[e[11]] + v[e[12]] + v[e[13]] + v[e[14]] + v[e[15]];
      },
      x = e => e instanceof Error ? e : e instanceof Object ? Object.assign(new Error(), e) : "string" == typeof e ? new Error(e) : new Error(`AWS SDK error wrapper for ${e}`),
      N = (e, t) => Math.floor(Math.min(2e4, Math.random() * 2 ** t * e)),
      T = e => !!e && (l(e) || (e => n.includes(e.name))(e) || u(e) || d(e));
    class _ {
      maxAttemptsProvider;
      retryDecider;
      delayDecider;
      retryQuota;
      mode = f.c.STANDARD;
      constructor(e, t) {
        this.maxAttemptsProvider = e, this.retryDecider = t?.retryDecider ?? T, this.delayDecider = t?.delayDecider ?? N, this.retryQuota = t?.retryQuota ?? ((e, t) => {
          const r = e,
            n = t?.noRetryIncrement ?? 1,
            s = t?.retryCost ?? 5,
            i = t?.timeoutRetryCost ?? 10;
          let o = e;
          const a = e => "TimeoutError" === e.name ? i : s,
            c = e => a(e) <= o;
          return Object.freeze({
            hasRetryTokens: c,
            retrieveRetryTokens: e => {
              if (!c(e)) throw new Error("No retry token available");
              const t = a(e);
              return o -= t, t;
            },
            releaseRetryTokens: e => {
              o += e ?? n, o = Math.min(o, r);
            }
          });
        })(500);
      }
      shouldRetry(e, t, r) {
        return t < r && this.retryDecider(e) && this.retryQuota.hasRetryTokens(e);
      }
      async getMaxAttempts() {
        let e;
        try {
          e = await this.maxAttemptsProvider();
        } catch (t) {
          e = 3;
        }
        return e;
      }
      async retry(e, t, r) {
        let n,
          s = 0,
          i = 0;
        const o = await this.getMaxAttempts(),
          {
            request: a
          } = t;
        for (p.K.isInstance(a) && (a.headers[m] = E());;) try {
          p.K.isInstance(a) && (a.headers[y] = `attempt=${s + 1}; max=${o}`), r?.beforeRequest && (await r.beforeRequest());
          const {
            response: c,
            output: l
          } = await e(t);
          return r?.afterRequest && r.afterRequest(c), this.retryQuota.releaseRetryTokens(n), l.$metadata.attempts = s + 1, l.$metadata.totalRetryDelay = i, {
            response: c,
            output: l
          };
        } catch (e) {
          const t = x(e);
          if (s++, this.shouldRetry(t, s, o)) {
            n = this.retryQuota.retrieveRetryTokens(t);
            const e = this.delayDecider(u(t) ? 500 : 100, s),
              r = A(t.$response),
              o = Math.max(r || 0, e);
            i += o, await new Promise(e => setTimeout(e, o));
            continue;
          }
          throw t.$metadata || (t.$metadata = {}), t.$metadata.attempts = s, t.$metadata.totalRetryDelay = i, t;
        }
      }
    }
    const A = e => {
      if (!g.c.isInstance(e)) return;
      const t = Object.keys(e.headers).find(e => "retry-after" === e.toLowerCase());
      if (!t) return;
      const r = e.headers[t],
        n = Number(r);
      if (!Number.isNaN(n)) return 1e3 * n;
      return new Date(r).getTime() - Date.now();
    };
    class C extends _ {
      rateLimiter;
      constructor(e, t) {
        const {
          rateLimiter: r,
          ...n
        } = t ?? {};
        super(e, n), this.rateLimiter = r ?? new h(), this.mode = f.c.ADAPTIVE;
      }
      async retry(e, t) {
        return super.retry(e, t, {
          beforeRequest: async () => this.rateLimiter.getSendToken(),
          afterRequest: e => {
            this.rateLimiter.updateClientSendingRate(e);
          }
        });
      }
    }
    var I = r(90570);
    class R {
      static v2026 = "undefined" != typeof process && "true" === process.env?.SMITHY_NEW_RETRIES_2026;
      static delay() {
        return R.v2026 ? 50 : 100;
      }
      static throttlingDelay() {
        return R.v2026 ? 1e3 : 500;
      }
      static cost() {
        return R.v2026 ? 14 : 5;
      }
      static throttlingCost() {
        return R.v2026 ? 5 : 10;
      }
      static modifiedCostType() {
        return R.v2026 ? "THROTTLING" : "TRANSIENT";
      }
    }
    class k {
      x = R.delay();
      computeNextBackoffDelay(e) {
        const t = Math.random() * Math.min(this.x * 2 ** e, 2e4);
        return Math.floor(t);
      }
      setDelayBase(e) {
        this.x = e;
      }
    }
    class O {
      delay;
      count;
      cost;
      longPoll;
      constructor(e, t, r, n) {
        this.delay = e, this.count = t, this.cost = r, this.longPoll = n;
      }
      getRetryCount() {
        return this.count;
      }
      getRetryDelay() {
        return Math.min(2e4, this.delay);
      }
      getRetryCost() {
        return this.cost;
      }
      isLongPoll() {
        return this.longPoll;
      }
    }
    const D = 1,
      M = 2,
      $ = 3;
    class P {
      mode = f.c.STANDARD;
      capacity = 500;
      retryBackoffStrategy;
      maxAttemptsProvider;
      baseDelay;
      constructor(e) {
        "number" == typeof e ? this.maxAttemptsProvider = async () => e : "function" == typeof e ? this.maxAttemptsProvider = e : e && "object" == typeof e && (this.maxAttemptsProvider = async () => e.maxAttempts, this.baseDelay = e.baseDelay, this.retryBackoffStrategy = e.backoff), this.maxAttemptsProvider ??= async () => 3, this.baseDelay ??= R.delay(), this.retryBackoffStrategy ??= new k();
      }
      async acquireInitialRetryToken(e) {
        return new O(R.delay(), 0, void 0, R.v2026 && e.includes(":longpoll"));
      }
      async refreshRetryTokenForRetry(e, t) {
        const r = await this.getMaxAttempts(),
          n = this.retryCode(e, t, r),
          s = 0 === n,
          i = e.isLongPoll?.();
        if (s || i) {
          const r = t.errorType;
          this.retryBackoffStrategy.setDelayBase("THROTTLING" === r ? R.throttlingDelay() : this.baseDelay);
          const o = this.retryBackoffStrategy.computeNextBackoffDelay(e.getRetryCount());
          let a = o;
          if (t.retryAfterHint instanceof Date && (a = Math.max(o, Math.min(t.retryAfterHint.getTime() - Date.now(), o + 5e3))), s) {
            const t = this.getCapacityCost(r);
            return this.capacity -= t, new O(a, e.getRetryCount() + 1, t, e.isLongPoll?.() ?? !1);
          }
          throw Object.assign(new Error("No retry token available"), {
            $backoff: R.v2026 && n === $ && i ? a : 0
          });
        }
        throw new Error("No retry token available");
      }
      recordSuccess(e) {
        this.capacity = Math.min(500, this.capacity + (e.getRetryCost() ?? 1));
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
          return console.warn("Max attempts provider could not resolve. Using default of 3"), 3;
        }
      }
      retryCode(e, t, r) {
        const n = e.getRetryCount() + 1,
          s = this.isRetryableError(t.errorType) ? 0 : D,
          i = n < r ? 0 : M,
          o = this.capacity >= this.getCapacityCost(t.errorType) ? 0 : $;
        return s || i || o;
      }
      getCapacityCost(e) {
        return e === R.modifiedCostType() ? R.throttlingCost() : R.cost();
      }
      isRetryableError(e) {
        return "THROTTLING" === e || "TRANSIENT" === e;
      }
    }
    class j {
      mode = f.c.ADAPTIVE;
      rateLimiter;
      standardRetryStrategy;
      constructor(e, t) {
        const {
          rateLimiter: r
        } = t ?? {};
        this.rateLimiter = r ?? new h(), this.standardRetryStrategy = new P(t ? {
          maxAttempts: "number" == typeof e ? e : 3,
          ...t
        } : e);
      }
      async acquireInitialRetryToken(e) {
        const t = this.standardRetryStrategy.acquireInitialRetryToken(e);
        return await this.rateLimiter.getSendToken(), t;
      }
      async refreshRetryTokenForRetry(e, t) {
        this.rateLimiter.updateClientSendingRate(t);
        const r = this.standardRetryStrategy.refreshRetryTokenForRetry(e, t);
        return await this.rateLimiter.getSendToken(), r;
      }
      recordSuccess(e) {
        this.rateLimiter.updateClientSendingRate({}), this.standardRetryStrategy.recordSuccess(e);
      }
      async maxAttemptsProvider() {
        return this.standardRetryStrategy.maxAttempts();
      }
    }
    const L = "AWS_MAX_ATTEMPTS",
      U = "max_attempts",
      B = {
        environmentVariableSelector: e => {
          const t = e[L];
          if (!t) return;
          const r = parseInt(t);
          if (Number.isNaN(r)) throw new Error(`Environment variable ${L} mast be a number, got "${t}"`);
          return r;
        },
        configFileSelector: e => {
          const t = e[U];
          if (!t) return;
          const r = parseInt(t);
          if (Number.isNaN(r)) throw new Error(`Shared config file entry ${U} mast be a number, got "${t}"`);
          return r;
        },
        default: 3
      },
      F = e => {
        const {
            retryStrategy: t,
            retryMode: r
          } = e,
          n = (0, I.t)(e.maxAttempts ?? 3);
        let s = t ? Promise.resolve(t) : void 0;
        return Object.assign(e, {
          maxAttempts: n,
          retryStrategy: () => s ??= (async () => (await (0, I.t)(r)()) === f.c.ADAPTIVE ? new j(n) : new P(n))()
        });
      },
      V = "AWS_RETRY_MODE",
      z = "retry_mode",
      q = {
        environmentVariableSelector: e => e[V],
        configFileSelector: e => e[z],
        default: f.L
      },
      H = () => e => async t => {
        const {
          request: r
        } = t;
        return p.K.isInstance(r) && (delete r.headers[m], delete r.headers[y]), e(t);
      },
      W = {
        name: "omitRetryHeadersMiddleware",
        tags: ["RETRY", "HEADERS", "OMIT_RETRY_HEADERS"],
        relation: "before",
        toMiddleware: "awsAuthMiddleware",
        override: !0
      },
      G = e => ({
        applyToStack: e => {
          e.addRelativeTo(H(), W);
        }
      });
    var X = r(65844),
      K = r(2203);
    const Q = e => e?.body instanceof K.Readable || "undefined" != typeof ReadableStream && e?.body instanceof ReadableStream;
    var J = r(96851);
    function Z(e, t) {
      if (g.c.isInstance(e)) for (const r of Object.keys(e.headers)) {
        const n = r.toLowerCase();
        if ("retry-after" === n) {
          const n = e.headers[r];
          let s = NaN;
          if (n.endsWith("GMT")) try {
            s = ((0, J.parseRfc7231DateTime)(n).getTime() - Date.now()) / 1e3;
          } catch (e) {
            t?.trace?.("Failed to parse retry-after header"), t?.trace?.(e);
          } else n.match(/ GMT, ((\d+)|(\d+\.\d+))$/) ? s = Number(n.match(/ GMT, ([\d.]+)$/)?.[1]) : n.match(/^((\d+)|(\d+\.\d+))$/) ? s = Number(n) : Date.parse(n) >= Date.now() && (s = (Date.parse(n) - Date.now()) / 1e3);
          if (isNaN(s)) return;
          return new Date(Date.now() + 1e3 * s);
        }
        if ("x-amz-retry-after" === n) {
          const n = e.headers[r],
            s = Number(n);
          return isNaN(s) ? void t?.trace?.(`Failed to parse x-amz-retry-after=${n}`) : new Date(Date.now() + s);
        }
      }
    }
    function Y(e, t) {
      return Z(e, t);
    }
    const ee = e => (t, r) => async n => {
        let s = await e.retryStrategy();
        const i = await e.maxAttempts();
        if (!re(s)) return s?.mode && (r.userAgent = [...(r.userAgent || []), ["cfg/retry-mode", s.mode]]), s.retry(t, n);
        {
          let o = await s.acquireInitialRetryToken((r.partition_id ?? "") + (r.__retryLongPoll ? ":longpoll" : "")),
            a = new Error(),
            c = 0,
            l = 0;
          const {
              request: u
            } = n,
            d = p.K.isInstance(u);
          for (d && (u.headers[m] = E());;) try {
            d && (u.headers[y] = `attempt=${c + 1}; max=${i}`);
            const {
              response: e,
              output: r
            } = await t(n);
            return s.recordSuccess(o), r.$metadata.attempts = c + 1, r.$metadata.totalRetryDelay = l, {
              response: e,
              output: r
            };
          } catch (t) {
            const n = ne(t, e.logger);
            if (a = x(t), d && Q(u)) throw (r.logger instanceof X.N ? console : r.logger)?.warn("An error was encountered in a non-retryable streaming request."), a;
            try {
              o = await s.refreshRetryTokenForRetry(o, n);
            } catch (e) {
              throw "number" == typeof e.$backoff && (await te(e.$backoff)), a.$metadata || (a.$metadata = {}), a.$metadata.attempts = c + 1, a.$metadata.totalRetryDelay = l, a;
            }
            c = o.getRetryCount();
            const i = o.getRetryDelay();
            l += i, await te(i);
          }
        }
      },
      te = e => new Promise(t => setTimeout(t, e)),
      re = e => void 0 !== e.acquireInitialRetryToken && void 0 !== e.refreshRetryTokenForRetry && void 0 !== e.recordSuccess,
      ne = (e, t) => {
        const r = {
            error: e,
            errorType: se(e)
          },
          n = Z(e.$response, t);
        return n && (r.retryAfterHint = n), r;
      },
      se = e => u(e) ? "THROTTLING" : d(e) ? "TRANSIENT" : (e => {
        if (void 0 !== e.$metadata?.httpStatusCode) {
          const t = e.$metadata.httpStatusCode;
          return 500 <= t && t <= 599 && !d(e);
        }
        return !1;
      })(e) ? "SERVER_ERROR" : "CLIENT_ERROR",
      ie = {
        name: "retryMiddleware",
        tags: ["RETRY"],
        step: "finalizeRequest",
        priority: "high",
        override: !0
      },
      oe = e => ({
        applyToStack: t => {
          t.add(ee(e), ie);
        }
      });
  },
  56508(e, t, r) {
    "use strict";

    r.d(t, {
      Z: () => u
    });
    var n = r(4644),
      s = r(34661),
      i = r(63725);
    function o(e) {
      try {
        const t = new Set(Array.from(e.match(/([A-Z_]){3,}/g) ?? []));
        return t.delete("CONFIG"), t.delete("CONFIG_PREFIX_SEPARATOR"), t.delete("ENV"), [...t].join(", ");
      } catch (t) {
        return e;
      }
    }
    var a = r(76964),
      c = r(61247);
    const l = e => {
        return "function" == typeof e ? async () => await e() : (t = e, () => Promise.resolve(t));
        var t;
      },
      u = ({
        environmentVariableSelector: e,
        configFileSelector: t,
        default: r
      }, u = {}) => {
        const {
            signingName: d,
            logger: h
          } = u,
          f = {
            signingName: d,
            logger: h
          };
        return (0, n.B)((0, s.c)((p = e, g = f, async () => {
          try {
            const e = p(process.env, g);
            if (void 0 === e) throw new Error();
            return e;
          } catch (e) {
            throw new i.C(e.message || `Not found in ENV: ${o(p.toString())}`, {
              logger: g?.logger
            });
          }
        }), ((e, {
          preferredFile: t = "config",
          ...r
        } = {}) => async () => {
          const n = (0, a.Bz)(r),
            {
              configFile: s,
              credentialsFile: l
            } = await (0, c.p)(r),
            u = l[n] || {},
            d = s[n] || {},
            h = "config" === t ? {
              ...u,
              ...d
            } : {
              ...d,
              ...u
            };
          try {
            const r = e(h, "config" === t ? s : l);
            if (void 0 === r) throw new Error();
            return r;
          } catch (t) {
            throw new i.C(t.message || `Not found in config files w/ profile [${n}]: ${o(e.toString())}`, {
              logger: r.logger
            });
          }
        })(t, u), l(r)));
        var p, g;
      };
  },
  28311(e, t, r) {
    "use strict";

    r.d(t, {
      loadConfig: () => n.Z
    });
    var n = r(56508);
  },
  66704(e, t, r) {
    "use strict";

    r.d(t, {
      NodeHttpHandler: () => n.$,
      streamCollector: () => s.kv
    });
    var n = r(30043),
      s = r(96851);
  }