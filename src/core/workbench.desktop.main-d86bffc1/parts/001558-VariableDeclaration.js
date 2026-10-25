var hnh,
  pnh,
  mnh,
  gnh,
  bvo,
  fnh,
  vnh,
  _nh,
  yvo,
  bnh,
  aQv = W({
    "NetworkCore.js"() {
      "use strict";

      I(), cnt(), cnt(), Hfo(), Rte(), bYi(), KZv(), onh(), lvo(), JCt(), _vo(), NYi(), unh(), DYi(), o3n(), evo(), hnh = 1e4, pnh = 500, mnh = 3e4, gnh = 1e3, bvo = 50, fnh = bvo / gnh, vnh = new Set([408, 500, 502, 503, 504, 522, 524, 599]), _nh = class {
        constructor(e, t) {
          this._emitter = t, this._errorBoundary = null, this._timeout = hnh, this._netConfig = {}, this._options = {}, this._leakyBucket = {}, this._lastUsedInitUrl = null, e && (this._options = e), this._options.networkConfig && (this._netConfig = this._options.networkConfig), this._netConfig.networkTimeoutMs && (this._timeout = this._netConfig.networkTimeoutMs), this._fallbackResolver = new snh(this._options), this.setLogEventCompressionMode(this._getLogEventCompressionMode(e));
        }
        setLogEventCompressionMode(e) {
          this._options.logEventCompressionMode = e;
        }
        setErrorBoundary(e) {
          this._errorBoundary = e, this._errorBoundary.wrap(this), this._errorBoundary.wrap(this._fallbackResolver), this._fallbackResolver.setErrorBoundary(e);
        }
        isBeaconSupported() {
          return typeof navigator < "u" && typeof navigator.sendBeacon == "function";
        }
        getLastUsedInitUrlAndReset() {
          const e = this._lastUsedInitUrl;
          return this._lastUsedInitUrl = null, e;
        }
        beacon(e) {
          if (!yvo(e)) return !1;
          const t = this._getInternalRequestArgs("POST", e),
            n = this._getPopulatedURL(t),
            i = navigator;
          return i.sendBeacon.bind(i)(n, t.body);
        }
        async post(e) {
          const t = this._getInternalRequestArgs("POST", e);
          return this._tryEncodeBody(t), await this._tryToCompressBody(t), this._sendRequest(t);
        }
        get(e) {
          const t = this._getInternalRequestArgs("GET", e);
          return this._sendRequest(t);
        }
        async _sendRequest(e) {
          if (!yvo(e) || this._netConfig.preventAllNetworkTraffic) return null;
          const {
              method: t,
              body: n,
              retries: i,
              attempt: r
            } = e,
            s = e.urlConfig.endpoint;
          if (this._isRateLimited(s)) return VE.warn(`Request to ${s} was blocked because you are making requests too frequently.`), null;
          const o = r ?? 1,
            a = typeof AbortController < "u" ? new AbortController() : null,
            c = setTimeout(() => {
              a?.abort(`Timeout of ${this._timeout}ms expired.`);
            }, this._timeout),
            l = this._getPopulatedURL(e);
          let u = null;
          const h = c3n();
          try {
            const p = {
              method: t,
              body: n,
              headers: {
                ...e.headers
              },
              signal: a?.signal,
              priority: e.priority,
              keepalive: h
            };
            sQv(e, o);
            const g = this._leakyBucket[s];
            if (g && (g.lastRequestTime = Date.now(), this._leakyBucket[s] = g), u = await (this._netConfig.networkOverrideFunc ?? fetch)(l, p), clearTimeout(c), !u.ok) {
              const b = await u.text().catch(() => "No Text"),
                y = new Error(`NetworkError: ${l} ${b}`);
              throw y.name = "NetworkError", y;
            }
            const v = await u.text();
            return dnh(e, u, o, v), this._fallbackResolver.tryBumpExpiryTime(e.sdkKey, e.urlConfig), {
              body: v,
              code: u.status
            };
          } catch (p) {
            const g = iQv(a, p),
              f = rQv(a);
            if (dnh(e, u, o, "", p), (await this._fallbackResolver.tryFetchUpdatedFallbackInfo(e.sdkKey, e.urlConfig, g, f)) && (e.fallbackUrl = this._fallbackResolver.getActiveFallbackUrl(e.sdkKey, e.urlConfig)), !i || o > i || !vnh.has(u?.status ?? 500)) {
              this._emitter?.({
                name: "error",
                error: p,
                tag: lnh.NetworkError,
                requestArgs: e
              });
              const b = `A networking error occurred during ${t} request to ${l}.`;
              return VE.error(b, g, p), this._errorBoundary?.attachErrorIfNoneExists(b), null;
            }
            return await oQv(o), this._sendRequest({
              ...e,
              retries: i,
              attempt: o + 1
            });
          }
        }
        _getLogEventCompressionMode(e) {
          let t = e?.logEventCompressionMode;
          return !t && e?.disableCompression === !0 && (t = unt.Disabled), t || (t = unt.Enabled), t;
        }
        _isRateLimited(e) {
          const t = Date.now(),
            n = this._leakyBucket[e] ?? {
              count: 0,
              lastRequestTime: t
            },
            i = t - n.lastRequestTime,
            r = Math.floor(i * fnh);
          return n.count = Math.max(0, n.count - r), n.count >= bvo ? !0 : (n.count += 1, n.lastRequestTime = t, this._leakyBucket[e] = n, !1);
        }
        _getPopulatedURL(e) {
          const t = e.fallbackUrl ?? e.urlConfig.getUrl();
          (e.urlConfig.endpoint === Phe._initialize || e.urlConfig.endpoint === Phe._download_config_specs) && (this._lastUsedInitUrl = t);
          const n = {
              [u7e.SdkKey]: e.sdkKey,
              [u7e.SdkType]: d3n._get(e.sdkKey),
              [u7e.SdkVersion]: RYi,
              [u7e.Time]: String(Date.now()),
              [u7e.SessionID]: vvo.get(e.sdkKey),
              ...e.params
            },
            i = Object.keys(n).map(r => `${encodeURIComponent(r)}=${encodeURIComponent(n[r])}`).join("&");
          return `${t}${i ? `?${i}` : ""}`;
        }
        _tryEncodeBody(e) {
          const t = QCt(),
            n = e.body;
          if (!(!e.isStatsigEncodable || this._options.disableStatsigEncoding || typeof n != "string" || Ofo("no-encode") != null || !t?.btoa)) try {
            e.body = t.btoa(n).split("").reverse().join(""), e.params = {
              ...(e.params ?? {}),
              [u7e.StatsigEncoded]: "1"
            };
          } catch (i) {
            VE.warn(`Request encoding failed for ${e.urlConfig.getUrl()}`, i);
          }
        }
        async _tryToCompressBody(e) {
          const t = e.body;
          if (!(typeof t != "string" || !nQv(e, this._options))) try {
            const n = new TextEncoder().encode(t),
              i = new CompressionStream("gzip"),
              r = i.writable.getWriter();
            r.write(n).catch(VE.error), r.close().catch(VE.error);
            const s = i.readable.getReader(),
              o = [];
            let a;
            for (; !(a = await s.read()).done;) o.push(a.value);
            const c = o.reduce((h, p) => h + p.length, 0),
              l = new Uint8Array(c);
            let u = 0;
            for (const h of o) l.set(h, u), u += h.length;
            e.body = l, e.params = {
              ...(e.params ?? {}),
              [u7e.IsGzipped]: "1"
            };
          } catch (n) {
            VE.warn(`Request compression failed for ${e.urlConfig.getUrl()}`, n);
          }
        }
        _getInternalRequestArgs(e, t) {
          const n = this._fallbackResolver.getActiveFallbackUrl(t.sdkKey, t.urlConfig),
            i = {
              ...t,
              method: e,
              fallbackUrl: n
            };
          return "data" in t && bnh(i, t.data), i;
        }
      }, yvo = e => e.sdkKey ? !0 : (VE.warn("Unable to make request without an SDK key"), !1), bnh = (e, t) => {
        const {
            sdkKey: n,
            fallbackUrl: i
          } = e,
          r = zLe.get(n),
          s = vvo.get(n),
          o = d3n._get(n);
        e.body = JSON.stringify({
          ...t,
          statsigMetadata: {
            ...nvo.get(),
            stableID: r,
            sessionID: s,
            sdkType: o,
            fallbackUrl: i
          }
        });
      };
    }
  }),
  cQv = W({
    "OverrideAdapter.js"() {
      "use strict";

      I();
    }
  }),
  lQv = W({
    "ParamStoreTypes.js"() {
      "use strict";

      I();
    }
  }),
  uQv = W({
    "SizeOf.js"() {
      "use strict";

      I();
    }
  });
function dQv(e, t) {
  if (s3n()) return;
  const n = ant(),
    i = n.instances ?? {},
    r = t;
  i[e] != null && VE.warn("Creating multiple Statsig clients with the same SDK key can lead to unexpected behavior. Multi-instance support requires different SDK keys."), i[e] = r, n.firstInstance || (n.firstInstance = r), n.instances = i, __STATSIG__ = n;
}
var ynh,
  Snh,
  hQv = W({
    "StatsigClientBase.js"() {
      "use strict";

      I(), cnt(), cnt(), Yth(), Nth(), Rte(), Qth(), JCt(), _vo(), NYi(), o3n(), dnt(), ynh = 3e3, Snh = class {
        constructor(e, t, n, i) {
          this.loadingStatus = "Uninitialized", this._initializePromise = null, this._listeners = {};
          const r = this.$emt.bind(this);
          i?.logLevel != null && (VE.level = i.logLevel), i?.disableStorage && lB._setDisabled(!0), i?.initialSessionID && FYi.overrideInitialSessionID(i.initialSessionID, e), i?.storageProvider && lB._setProvider(i.storageProvider), i?.enableCookies && zLe._setCookiesEnabled(e, i.enableCookies), i?.disableStableID && zLe._setDisabled(e, !0), this._sdkKey = e, this._options = i ?? {}, this._memoCache = new Map(), this.overrideAdapter = i?.overrideAdapter ?? null, this._logger = new Lth(e, r, n, i), this._errorBoundary = new Kth(e, i, r), this._errorBoundary.wrap(this), this._errorBoundary.wrap(t), this._errorBoundary.wrap(this._logger), n.setErrorBoundary(this._errorBoundary), this.dataAdapter = t, this.dataAdapter.attach(e, i, n), this.storageProvider = lB, this.overrideAdapter?.loadFromStorage?.()?.catch(s => this._errorBoundary.logError("OA::loadFromStorage", s)), this._primeReadyRipcord(), dQv(e, this);
        }
        updateRuntimeOptions(e) {
          e.loggingEnabled ? (this._options.loggingEnabled = e.loggingEnabled, this._logger.setLoggingEnabled(e.loggingEnabled)) : e.disableLogging != null && (this._options.disableLogging = e.disableLogging, this._logger.setLoggingEnabled(e.disableLogging ? "disabled" : "browser-only")), e.disableStorage != null && (this._options.disableStorage = e.disableStorage, lB._setDisabled(e.disableStorage)), e.enableCookies != null && (this._options.enableCookies = e.enableCookies, zLe._setCookiesEnabled(this._sdkKey, e.enableCookies)), e.logEventCompressionMode ? this._logger.setLogEventCompressionMode(e.logEventCompressionMode) : e.disableCompression && this._logger.setLogEventCompressionMode(unt.Disabled);
        }
        flush() {
          return this._logger.flush();
        }
        async shutdown() {
          this.$emt({
            name: "pre_shutdown"
          }), this._setStatus("Uninitialized", null), this._initializePromise = null, await this._logger.stop();
        }
        on(e, t) {
          this._listeners[e] || (this._listeners[e] = []), this._listeners[e].push(t);
        }
        off(e, t) {
          if (this._listeners[e]) {
            const n = this._listeners[e].indexOf(t);
            n !== -1 && this._listeners[e].splice(n, 1);
          }
        }
        $on(e, t) {
          t.__isInternal = !0, this.on(e, t);
        }
        $emt(e) {
          const t = n => {
            try {
              n(e);
            } catch (i) {
              if (n.__isInternal === !0) {
                this._errorBoundary.logError(`__emit:${e.name}`, i);
                return;
              }
              VE.error("An error occurred in a StatsigClientEvent listener. This is not an issue with Statsig.", e);
            }
          };
          this._listeners[e.name] && this._listeners[e.name].forEach(n => t(n)), this._listeners["*"]?.forEach(t);
        }
        _setStatus(e, t) {
          this.loadingStatus = e, this._memoCache.clear(), this.$emt({
            name: "values_updated",
            status: e,
            values: t
          });
        }
        _enqueueExposure(e, t, n) {
          if (n?.disableExposureLog === !0) {
            this._logger.incrementNonExposureCount(e);
            return;
          }
          this._logger.enqueue(t);
        }
        _memoize(e, t) {
          return (n, i) => {
            if (this._options.disableEvaluationMemoization) return t(n, i);
            const r = HZv(e, n, i);
            return r ? (this._memoCache.has(r) || (this._memoCache.size >= ynh && this._memoCache.clear(), this._memoCache.set(r, t(n, i))), this._memoCache.get(r)) : t(n, i);
          };
        }
      };
    }
  }),
  knh,
  pQv = W({
    "StatsigDataAdapter.js"() {
      "use strict";

      I(), knh = "statsig.cached";
    }
  }),
  mQv = W({
    "StatsigPlugin.js"() {
      "use strict";

      I();
    }
  });
function Svo(e, t, n, i) {
  return {
    name: e,
    details: t,
    ruleID: n?.rule_id ?? "",
    __evaluation: n,
    value: i
  };
}
function gQv(e, t, n) {
  return {
    ...Svo(e, t, n, n?.value === !0),
    idType: n?.id_type ?? null
  };
}
function wnh(e, t, n) {
  const i = n?.value ?? {};
  return {
    ...Svo(e, t, n, i),
    get: kvo(e, n?.value)
  };
}
function fQv(e, t, n) {
  return {
    ...wnh(e, t, n),
    groupName: n?.group_name ?? null
  };
}
function vQv(e, t, n, i) {
  return {
    ...Svo(e, t, n, void 0),
    get: kvo(e, n?.value, i),
    groupName: n?.group_name ?? null,
    __value: n?.value ?? {}
  };
}
function _Qv(e, t, n, i) {
  return {
    ...e,
    ...t,
    get: kvo(e.name, n, i)
  };
}
function kvo(e, t, n) {
  return (i, r) => {
    const s = t?.[i] ?? null;
    return s == null ? r ?? null : r != null && !pth(s, r) ? (VE.warn(`Parameter type mismatch. '${e}.${i}' was found to be type '${typeof s}' but fallback/return type is '${typeof r}'. See https://docs.statsig.com/client/javascript-sdk/#typed-getters`), r ?? null) : (n?.(i), s);
  };
}
var bQv = W({
    "StatsigTypeFactories.js"() {
      "use strict";

      I(), Rte(), Wfo();
    }
  }),
  yQv = W({
    "StatsigTypes.js"() {
      "use strict";

      I();
    }
  }),
  n0t,
  Cnh,
  SQv = W({
    "StatsigUpdateDetails.js"() {
      "use strict";

      I(), n0t = (e, t, n, i, r, s) => ({
        duration: n,
        source: t,
        success: e,
        error: i,
        sourceUrl: r,
        warnings: s
      }), Cnh = {
        NO_NETWORK_DATA: "No data was returned from the network. This may be due to a network timeout if a timeout value was specified in the options or ad blocker error."
      };
    }
  }),
  hnt = W({
    "index.js"() {
      "use strict";

      I(), cnt(), cnt(), Hfo(), Nth(), Rte(), DYi(), dnt(), cnt(), _Yi(), RZv(), PZv(), Hfo(), LZv(), Yth(), BZv(), UZv(), vVt(), $Zv(), Rte(), Qth(), bYi(), aQv(), cQv(), lQv(), JCt(), lvo(), _vo(), uQv(), NYi(), hQv(), unh(), pQv(), wth(), DYi(), o3n(), mQv(), bQv(), yQv(), $th(), dnt(), Hth(), Wfo(), Eth(), ivo(), evo(), SQv(), onh(), Object.assign(ant(), {
        Log: VE,
        SDK_VERSION: RYi
      });
    }
  }),
  Tnh,
  kQv = W({
    "EvaluationStore.js"() {
      "use strict";

      I(), hnt(), Tnh = class {
        constructor(e) {
          this._sdkKey = e, this._rawValues = null, this._values = null, this._source = "Uninitialized", this._lcut = 0, this._receivedAt = 0, this._bootstrapMetadata = null, this._warnings = new Set();
        }
        reset() {
          this._values = null, this._rawValues = null, this._source = "Loading", this._lcut = 0, this._receivedAt = 0, this._bootstrapMetadata = null;
        }
        finalize() {
          this._values || (this._source = "NoValues");
        }
        getValues() {
          return this._rawValues ? e0t(this._rawValues, "has_updates", "EvaluationStoreValues") : null;
        }
        setValues(e, t) {
          if (!e) return !1;
          const n = e0t(e.data, "has_updates", "EvaluationResponse");
          return n == null ? !1 : (this._source = e.source, n?.has_updates !== !0 || (this._rawValues = e.data, this._lcut = n.time, this._receivedAt = e.receivedAt, this._values = n, this._bootstrapMetadata = this._extractBootstrapMetadata(e.source, n), e.source && n.user && this._setWarningState(t, n), mvo.setFlags(this._sdkKey, n.sdk_flags ?? {})), !0);
        }
        getWarnings() {
          if (this._warnings.size !== 0) return Array.from(this._warnings);
        }
        getGate(e) {
          return this._getDetailedStoreResult(this._values?.feature_gates, e);
        }
        getConfig(e) {
          return this._getDetailedStoreResult(this._values?.dynamic_configs, e);
        }
        getConfigList() {
          return this._values?.dynamic_configs ? Object.values(this._values.dynamic_configs).map(e => e.name) : [];
        }
        getLayer(e) {
          return this._getDetailedStoreResult(this._values?.layer_configs, e);
        }
        getParamStore(e) {
          return this._getDetailedStoreResult(this._values?.param_stores, e);
        }
        getSource() {
          return this._source;
        }
        getExposureMapping() {
          return this._values?.exposures;
        }
        _extractBootstrapMetadata(e, t) {
          if (e !== "Bootstrap") return null;
          const n = {};
          return t.user && (n.user = t.user), t.sdkInfo && (n.generatorSDKInfo = t.sdkInfo), n.lcut = t.time, n;
        }
        _getDetailedStoreResult(e, t) {
          let n = null;
          return e && (n = e[t] ? e[t] : e[lnt(t)]), {
            result: n,
            details: this._getDetails(n == null)
          };
        }
        _setWarningState(e, t) {
          const n = zLe.get(this._sdkKey);
          if (e.customIDs?.stableID !== n && (e.customIDs?.stableID || n)) {
            this._warnings.add("StableIDMismatch");
            return;
          }
        }
        getCurrentSourceDetails() {
          if (this._source === "Uninitialized" || this._source === "NoValues") return {
            reason: this._source
          };
          const e = {
            reason: this._source,
            lcut: this._lcut,
            receivedAt: this._receivedAt
          };
          return this._warnings.size > 0 && (e.warnings = Array.from(this._warnings)), e;
        }
        _getDetails(e) {
          const t = this.getCurrentSourceDetails();
          let n = t.reason;
          const i = t.warnings ?? [];
          this._source === "Bootstrap" && i.length > 0 && (n = n + i[0]), n !== "Uninitialized" && n !== "NoValues" && (n = `${n}:${e ? "Unrecognized" : "Recognized"}`);
          const r = this._source === "Bootstrap" ? this._bootstrapMetadata ?? void 0 : void 0;
          return r && (t.bootstrapMetadata = r), {
            ...t,
            reason: n
          };
        }
      };
    }
  });
function wQv(e, t) {
  const n = e0t(t, "checksum", "DeltasEvaluationResponse");
  if (!n) return {
    hadBadDeltaChecksum: !0
  };
  const i = CQv(e, n),
    r = TQv(i),
    s = Gfo({
      feature_gates: r.feature_gates,
      dynamic_configs: r.dynamic_configs,
      layer_configs: r.layer_configs
    }, Enh);
  return s === n.checksumV2 ? JSON.stringify(r) : {
    hadBadDeltaChecksum: !0,
    badChecksum: s,
    badMergedConfigs: r,
    badFullResponse: n.deltas_full_response
  };
}
function CQv(e, t) {
  return {
    ...e,
    ...t,
    feature_gates: {
      ...e.feature_gates,
      ...t.feature_gates
    },
    layer_configs: {
      ...e.layer_configs,
      ...t.layer_configs
    },
    dynamic_configs: {
      ...e.dynamic_configs,
      ...t.dynamic_configs
    }
  };
}
function TQv(e) {
  const t = e;
  return wvo(e.deleted_gates, t.feature_gates), delete t.deleted_gates, wvo(e.deleted_configs, t.dynamic_configs), delete t.deleted_configs, wvo(e.deleted_layers, t.layer_configs), delete t.deleted_layers, t;
}
function wvo(e, t) {
  e?.forEach(n => {
    delete t[n];
  });
}
var Enh,
  EQv = W({
    "EvaluationResponseDeltas.js"() {
      "use strict";

      I(), hnt(), Enh = 2;
    }
  }),
  BYi,
  Inh = W({
    "Network.js"() {
      "use strict";

      I(), hnt(), EQv(), BYi = class extends _nh {
        constructor(e, t) {
          super(e, t);
          const n = e?.networkConfig;
          this._option = e, this._initializeUrlConfig = new Zfo(Phe._initialize, n?.initializeUrl, n?.api, n?.initializeFallbackUrls);
        }
        async fetchEvaluations(e, t, n, i, r) {
          const s = t ? e0t(t, "has_updates", "InitializeResponse") : null;
          let o = {
            user: i,
            hash: this._option?.networkConfig?.initializeHashAlgorithm ?? "djb2",
            deltasResponseRequested: !1,
            full_checksum: null
          };
          if (s?.has_updates) {
            const a = s?.hash_used !== (this._option?.networkConfig?.initializeHashAlgorithm ?? "djb2");
            o = {
              ...o,
              sinceTime: r && !a ? s.time : 0,
              previousDerivedFields: "derived_fields" in s && r ? s.derived_fields : {},
              deltasResponseRequested: !0,
              full_checksum: s.full_checksum,
              partialUserMatchSinceTime: a ? 0 : s.time
            };
          }
          return this._fetchEvaluations(e, s, o, n);
        }
        async _fetchEvaluations(e, t, n, i) {
          const r = await this.post({
            sdkKey: e,
            urlConfig: this._initializeUrlConfig,
            data: n,
            retries: 2,
            isStatsigEncodable: !0,
            priority: i
          });
          if (r?.code === 204) return '{"has_updates": false}';
          if (r?.code !== 200) return r?.body ?? null;
          if (t?.has_updates !== !0 || r.body?.includes('"is_delta":true') !== !0 || n.deltasResponseRequested !== !0) return r.body;
          const s = wQv(t, r.body);
          return typeof s == "string" ? s : this._fetchEvaluations(e, t, {
            ...n,
            ...s,
            deltasResponseRequested: !1
          }, i);
        }
      };
    }
  });
function UYi(e) {
  return e == null || e.disableExposureLog === !1;
}
function Cvo(e, t) {
  return t != null && !pth(e, t);
}
function IQv(e, t) {
  return e.value;
}
function xQv(e, t, n) {
  return e.getFeatureGate(t.gate_name, UYi(n) ? void 0 : p3n).value ? t.pass_value : t.fail_value;
}
function AQv(e, t, n, i) {
  const s = e.getDynamicConfig(t.config_name, UYi(i) ? void 0 : p3n).get(t.param_name);
  return Cvo(s, n) ? n : s;
}
function RQv(e, t, n, i) {
  const s = e.getExperiment(t.experiment_name, UYi(i) ? void 0 : p3n).get(t.param_name);
  return Cvo(s, n) ? n : s;
}
function MQv(e, t, n, i) {
  const s = e.getLayer(t.layer_name, UYi(i) ? void 0 : p3n).get(t.param_name);
  return Cvo(s, n) ? n : s;
}
function xnh(e, t, n) {
  return (i, r) => {
    if (t == null) return r;
    const s = t[i];
    if (s == null || r != null && hth(r) !== s.param_type) return r;
    switch (s.ref_type) {
      case "static":
        return IQv(s, n);
      case "gate":
        return xQv(e, s, n);
      case "dynamic_config":
        return AQv(e, s, r, n);
      case "experiment":
        return RQv(e, s, r, n);
      case "layer":
        return MQv(e, s, r, n);
      default:
        return r;
    }
  };
}
var p3n,
  DQv = W({
    "ParamStoreGetterFactory.js"() {
      "use strict";

      I(), hnt(), p3n = {
        disableExposureLog: !0
      };
    }
  }),
  Tvo,
  Anh = W({
    "StatsigEvaluationsDataAdapter.js"() {
      "use strict";

      I(), hnt(), Inh(), Tvo = class extends Gth {
        constructor() {
          super("EvaluationsDataAdapter", "evaluations"), this._network = null, this._options = null;
        }
        attach(e, t, n) {
          super.attach(e, t, n), n !== null && n instanceof BYi ? this._network = n : this._network = new BYi(t ?? {});
        }
        getDataAsync(e, t, n) {
          return this._getDataAsyncImpl(e, u3n(t, this._options), n);
        }
        prefetchData(e, t) {
          return this._prefetchDataImpl(e, t);
        }
        setData(e) {
          const t = e0t(e, "has_updates", "data");
          t && "user" in t ? super.setData(e, t.user) : VE.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.");
        }
        setDataLegacy(e, t) {
          super.setData(e, t);
        }
        async _fetchFromNetwork(e, t, n, i) {
          return (await this._network?.fetchEvaluations(this._getSdkKey(), e, n?.priority, t, i)) ?? null;
        }
        _getCacheKey(e) {
          const t = vYi(this._getSdkKey(), e, this._options?.customUserCacheKeyFunc);
          return `${knh}.${this._cacheSuffix}.${t}`;
        }
        _isCachedResultValidFor204(e, t) {
          return e.fullUserHash != null && e.fullUserHash === Uth(t);
        }
      };
    }
  }),
  Evo,
  PQv = W({
    "StatsigClient.js"() {
      "use strict";

      I(), hnt(), kQv(), Inh(), DQv(), Anh(), Evo = class PUa extends Snh {
        constructor(t, n, i = null) {
          d3n._setClientType(t, "javascript-client");
          const r = new BYi(i, o => {
            this.$emt(o);
          });
          super(t, i?.dataAdapter ?? new Tvo(), r, i), this._possibleFirstTouchMetadata = {}, this.getFeatureGate = this._memoize(t0t._gate, this._getFeatureGateImpl.bind(this)), this.getDynamicConfig = this._memoize(t0t._dynamicConfig, this._getDynamicConfigImpl.bind(this)), this.getExperiment = this._memoize(t0t._experiment, this._getExperimentImpl.bind(this)), this.getConfigList = this._memoize(t0t._configList, this._getConfigListImpl.bind(this)), this.getLayer = this._memoize(t0t._layer, this._getLayerImpl.bind(this)), this.getParameterStore = this._memoize(t0t._paramStore, this._getParameterStoreImpl.bind(this)), this._store = new Tnh(t), this._network = r, this._user = this._configureUser(n, i), this._sdkInstanceID = PYi();
          const s = i?.plugins ?? [];
          for (const o of s) o.bind(this);
        }
        static instance(t) {
          const n = ant().instance(t);
          return n instanceof PUa ? n : (VE.warn(s3n() ? "StatsigClient.instance is not supported in server environments" : "Unable to find StatsigClient instance"), new PUa(t ?? "", {}));
        }
        initializeSync(t) {
          return this.loadingStatus !== "Uninitialized" ? n0t(!0, this._store.getSource(), -1, null, null, ["MultipleInitializations", ...(this._store.getWarnings() ?? [])]) : (this._logger.start(), this.updateUserSync(this._user, t));
        }
        async initializeAsync(t) {
          return this._initializePromise ? this._initializePromise : (this._initializePromise = this._initializeAsyncImpl(t), this._initializePromise);
        }
        updateUserSync(t, n) {
          const i = performance.now();
          try {
            return this._updateUserSyncImpl(t, n, i);
          } catch (r) {
            const s = r instanceof Error ? r : new Error(String(r));
            return this._createErrorUpdateDetails(s, i);
          }
        }
        _updateUserSyncImpl(t, n, i) {
          const r = [...(this._store.getWarnings() ?? [])];
          this._resetForUser(t);
          const s = this.dataAdapter.getDataSync(this._user);
          s == null && r.push("NoCachedValues"), this._store.setValues(s, this._user), this._finalizeUpdate(s);
          const o = n?.disableBackgroundCacheRefresh;
          return o === !0 || o == null && s?.source === "Bootstrap" ? n0t(!0, this._store.getSource(), performance.now() - i, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), r) : (this._runPostUpdate(s ?? null, this._user), n0t(!0, this._store.getSource(), performance.now() - i, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), r));
        }
        async updateUserAsync(t, n) {
          const i = performance.now();
          try {
            return await this._updateUserAsyncImpl(t, n);
          } catch (r) {
            const s = r instanceof Error ? r : new Error(String(r));
            return this._createErrorUpdateDetails(s, i);
          }
        }
        async _updateUserAsyncImpl(t, n) {
          this._resetForUser(t);
          const i = this._user;
          Cbe._markInitOverallStart(this._sdkKey);
          let r = this.dataAdapter.getDataSync(i);
          if (this._store.setValues(r, this._user), this._setStatus("Loading", r), r = await this.dataAdapter.getDataAsync(r, i, n), i !== this._user) return n0t(!1, this._store.getSource(), -1, new Error("User changed during update"), this._network.getLastUsedInitUrlAndReset());
          let s = !1;
          r != null && (Cbe._markInitProcessStart(this._sdkKey), s = this._store.setValues(r, this._user), Cbe._markInitProcessEnd(this._sdkKey, {
            success: s
          })), this._finalizeUpdate(r), s || (this._errorBoundary.attachErrorIfNoneExists(Cnh.NO_NETWORK_DATA), this.$emt({
            name: "initialization_failure"
          })), Cbe._markInitOverallEnd(this._sdkKey, s, this._store.getCurrentSourceDetails());
          const o = Cbe._enqueueDiagnosticsEvent(this._user, this._logger, this._sdkKey, this._options);
          return n0t(s, this._store.getSource(), o, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), this._store.getWarnings());
        }
        getContext() {
          return {
            sdkKey: this._sdkKey,
            options: this._options,
            values: this._store.getValues(),
            user: JSON.parse(JSON.stringify(this._user)),
            errorBoundary: this._errorBoundary,
            session: FYi.get(this._sdkKey),
            stableID: zLe.get(this._sdkKey),
            sdkInstanceID: this._sdkInstanceID
          };
        }
        checkGate(t, n) {
          return this.getFeatureGate(t, n).value;
        }
        logEvent(t, n, i) {
          const r = typeof t == "string" ? {
            eventName: t,
            value: n,
            metadata: i
          } : t;
          this.$emt({
            name: "log_event_called",
            event: r
          }), this._logger.enqueue({
            ...r,
            user: this._user,
            time: Date.now()
          });
        }
        updateUserWithAnalyticsOnlyMetadata(t) {
          this._user = this._configureUser({
            ...this._user,
            analyticsOnlyMetadata: t
          }, this._options);
        }
        _primeReadyRipcord() {
          this.$on("error", () => {
            this.loadingStatus === "Loading" && this._finalizeUpdate(null);
          });
        }
        async _initializeAsyncImpl(t) {
          return lB.isReady() || (await lB.isReadyResolver()), this._logger.start(), this.updateUserAsync(this._user, t);
        }
        _createErrorUpdateDetails(t, n) {
          return n0t(!1, this._store.getSource(), performance.now() - n, t, null, [...(this._store.getWarnings() ?? [])]);
        }
        _finalizeUpdate(t) {
          this._store.finalize(), this._setStatus("Ready", t);
        }
        _runPostUpdate(t, n) {
          this.dataAdapter.getDataAsync(t, n, {
            priority: "low"
          }).catch(i => {
            VE.error("An error occurred after update.", i);
          });
        }
        _resetForUser(t) {
          this._logger.reset(), this._store.reset(), this._user = this._configureUser(t, this._options);
        }
        _configureUser(t, n) {
          const i = u3n(t, n),
            r = i.customIDs?.stableID;
          return r && zLe.setOverride(r, this._sdkKey), i.analyticsOnlyMetadata = {
            ...i.analyticsOnlyMetadata,
            ...this._possibleFirstTouchMetadata
          }, i;
        }
        _getFeatureGateImpl(t, n) {
          const {
              result: i,
              details: r
            } = this._store.getGate(t),
            s = gQv(t, r, i),
            a = this.overrideAdapter?.getGateOverride?.(s, this._user, n) ?? s;
          return this._enqueueExposure(t, yth(this._user, a, this._store.getExposureMapping()), n), this.$emt({
            name: "gate_evaluation",
            gate: a
          }), a;
        }
        _getDynamicConfigImpl(t, n) {
          const {
              result: i,
              details: r
            } = this._store.getConfig(t),
            s = wnh(t, r, i),
            a = this.overrideAdapter?.getDynamicConfigOverride?.(s, this._user, n) ?? s;
          return this._enqueueExposure(t, Kfo(this._user, a, this._store.getExposureMapping()), n), this.$emt({
            name: "dynamic_config_evaluation",
            dynamicConfig: a
          }), a;
        }
        _getExperimentImpl(t, n) {
          const {
              result: i,
              details: r
            } = this._store.getConfig(t),
            s = fQv(t, r, i);
          s.__evaluation != null && (s.__evaluation.secondary_exposures = kYi(s.__evaluation?.secondary_exposures ?? [], this._store.getExposureMapping()));
          const a = this.overrideAdapter?.getExperimentOverride?.(s, this._user, n) ?? s;
          return this._enqueueExposure(t, Kfo(this._user, a, this._store.getExposureMapping()), n), this.$emt({
            name: "experiment_evaluation",
            experiment: a
          }), a;
        }
        _getConfigListImpl() {
          return this._store.getConfigList();
        }
        _getLayerImpl(t, n) {
          const {
              result: i,
              details: r
            } = this._store.getLayer(t),
            s = vQv(t, r, i),
            o = this.overrideAdapter?.getLayerOverride?.(s, this._user, n);
          n?.disableExposureLog && this._logger.incrementNonExposureCount(t);
          const a = _Qv(s, o, o?.__value ?? s.__value, c => {
            n?.disableExposureLog || this._enqueueExposure(t, Sth(this._user, a, c, this._store.getExposureMapping()), n);
          });
          return this.$emt({
            name: "layer_evaluation",
            layer: a
          }), a;
        }
        _getParameterStoreImpl(t, n) {
          const {
            result: i,
            details: r
          } = this._store.getParamStore(t);
          this._logger.incrementNonExposureCount(t);
          const s = {
              name: t,
              details: r,
              __configuration: i,
              get: xnh(this, i, n)
            },
            o = this.overrideAdapter?.getParamStoreOverride?.(s, n);
          return o != null && (s.__configuration = o.config, s.details = o.details, s.get = xnh(this, o.config, n)), s;
        }
      };
    }
  }),
  LQv,
  NQv = W({
    "index.js"() {
      "use strict";

      I(), hnt(), PQv(), hnt(), LQv = Object.assign(ant(), {
        StatsigClient: Evo
      });
    }
  }),
  Ko,
  Rnh,
  Xa = W({
    "productService.js"() {
      "use strict";

      I(), Qt(), nt(), Ko = vn("productService"), Rnh = "vscode://schemas/vscode-product";
    }
  });
function z_(e) {
  return Object.assign(n => {
    if (e.findIndex(i => i === n) === -1) throw new Error(`Invalid value for enum: ${n}, expected one of: ${e.join(", ")}`);
    return n;
  }, {
    enumValues: e
  });
}
function f_(e) {
  if (typeof e != "boolean") throw new Error(`Invalid value for boolean: ${e}`);
  return e;
}
function $Yi(e) {
  if (typeof e != "string") throw new Error(`Invalid value for string: ${e}`);
  return e;
}
function kVt(e) {
  if (typeof e != "number") throw new Error(`Invalid value for number: ${e}`);
  return e;
}
function OQv(e) {
  if (!Array.isArray(e)) throw new Error(`Invalid value for string array: ${e}`);
  return e.map($Yi);
}