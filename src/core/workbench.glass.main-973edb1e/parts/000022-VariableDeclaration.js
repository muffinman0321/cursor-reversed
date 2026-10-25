var Rvd,
  Pvd,
  Mvd,
  Dvd,
  T3o,
  Nvd,
  Lvd,
  Ovd,
  E3o,
  Fvd,
  yZy = L({
    "NetworkCore.js"() {
      "use strict";

      E(), pbt(), pbt(), VDo(), Bde(), t1r(), aZy(), Cvd(), f3o(), _9t(), C3o(), v1r(), xvd(), m1r(), Vei(), o3o(), Rvd = 1e4, Pvd = 500, Mvd = 3e4, Dvd = 1e3, T3o = 50, Nvd = T3o / Dvd, Lvd = new Set([408, 500, 502, 503, 504, 522, 524, 599]), Ovd = class {
        constructor(t, e) {
          this._emitter = e, this._errorBoundary = null, this._timeout = Rvd, this._netConfig = {}, this._options = {}, this._leakyBucket = {}, this._lastUsedInitUrl = null, t && (this._options = t), this._options.networkConfig && (this._netConfig = this._options.networkConfig), this._netConfig.networkTimeoutMs && (this._timeout = this._netConfig.networkTimeoutMs), this._fallbackResolver = new wvd(this._options), this.setLogEventCompressionMode(this._getLogEventCompressionMode(t));
        }
        setLogEventCompressionMode(t) {
          this._options.logEventCompressionMode = t;
        }
        setErrorBoundary(t) {
          this._errorBoundary = t, this._errorBoundary.wrap(this), this._errorBoundary.wrap(this._fallbackResolver), this._fallbackResolver.setErrorBoundary(t);
        }
        isBeaconSupported() {
          return typeof navigator < "u" && typeof navigator.sendBeacon == "function";
        }
        getLastUsedInitUrlAndReset() {
          const t = this._lastUsedInitUrl;
          return this._lastUsedInitUrl = null, t;
        }
        beacon(t) {
          if (!E3o(t)) return !1;
          const e = this._getInternalRequestArgs("POST", t),
            n = this._getPopulatedURL(e),
            i = navigator;
          return i.sendBeacon.bind(i)(n, e.body);
        }
        async post(t) {
          const e = this._getInternalRequestArgs("POST", t);
          return this._tryEncodeBody(e), await this._tryToCompressBody(e), this._sendRequest(e);
        }
        get(t) {
          const e = this._getInternalRequestArgs("GET", t);
          return this._sendRequest(e);
        }
        async _sendRequest(t) {
          if (!E3o(t) || this._netConfig.preventAllNetworkTraffic) return null;
          const {
              method: e,
              body: n,
              retries: i,
              attempt: r
            } = t,
            s = t.urlConfig.endpoint;
          if (this._isRateLimited(s)) return r2.warn(`Request to ${s} was blocked because you are making requests too frequently.`), null;
          const o = r ?? 1,
            a = typeof AbortController < "u" ? new AbortController() : null,
            l = setTimeout(() => {
              a?.abort(`Timeout of ${this._timeout}ms expired.`);
            }, this._timeout),
            c = this._getPopulatedURL(t);
          let u = null;
          const d = Yei();
          try {
            const h = {
              method: e,
              body: n,
              headers: {
                ...t.headers
              },
              signal: a?.signal,
              priority: t.priority,
              keepalive: d
            };
            _Zy(t, o);
            const p = this._leakyBucket[s];
            if (p && (p.lastRequestTime = Date.now(), this._leakyBucket[s] = p), u = await (this._netConfig.networkOverrideFunc ?? fetch)(c, h), clearTimeout(l), !u.ok) {
              const _ = await u.text().catch(() => "No Text"),
                b = new Error(`NetworkError: ${c} ${_}`);
              throw b.name = "NetworkError", b;
            }
            const g = await u.text();
            return Avd(t, u, o, g), this._fallbackResolver.tryBumpExpiryTime(t.sdkKey, t.urlConfig), {
              body: g,
              code: u.status
            };
          } catch (h) {
            const p = gZy(a, h),
              f = vZy(a);
            if (Avd(t, u, o, "", h), (await this._fallbackResolver.tryFetchUpdatedFallbackInfo(t.sdkKey, t.urlConfig, p, f)) && (t.fallbackUrl = this._fallbackResolver.getActiveFallbackUrl(t.sdkKey, t.urlConfig)), !i || o > i || !Lvd.has(u?.status ?? 500)) {
              this._emitter?.({
                name: "error",
                error: h,
                tag: Ivd.NetworkError,
                requestArgs: t
              });
              const _ = `A networking error occurred during ${e} request to ${c}.`;
              return r2.error(_, p, h), this._errorBoundary?.attachErrorIfNoneExists(_), null;
            }
            return await bZy(o), this._sendRequest({
              ...t,
              retries: i,
              attempt: o + 1
            });
          }
        }
        _getLogEventCompressionMode(t) {
          let e = t?.logEventCompressionMode;
          return !e && t?.disableCompression === !0 && (e = fbt.Disabled), e || (e = fbt.Enabled), e;
        }
        _isRateLimited(t) {
          const e = Date.now(),
            n = this._leakyBucket[t] ?? {
              count: 0,
              lastRequestTime: e
            },
            i = e - n.lastRequestTime,
            r = Math.floor(i * Nvd);
          return n.count = Math.max(0, n.count - r), n.count >= T3o ? !0 : (n.count += 1, n.lastRequestTime = e, this._leakyBucket[t] = n, !1);
        }
        _getPopulatedURL(t) {
          const e = t.fallbackUrl ?? t.urlConfig.getUrl();
          (t.urlConfig.endpoint === Dke._initialize || t.urlConfig.endpoint === Dke._download_config_specs) && (this._lastUsedInitUrl = e);
          const n = {
              [ttt.SdkKey]: t.sdkKey,
              [ttt.SdkType]: Zei._get(t.sdkKey),
              [ttt.SdkVersion]: h1r,
              [ttt.Time]: String(Date.now()),
              [ttt.SessionID]: w3o.get(t.sdkKey),
              ...t.params
            },
            i = Object.keys(n).map(r => `${encodeURIComponent(r)}=${encodeURIComponent(n[r])}`).join("&");
          return `${e}${i ? `?${i}` : ""}`;
        }
        _tryEncodeBody(t) {
          const e = v9t(),
            n = t.body;
          if (!(!t.isStatsigEncodable || this._options.disableStatsigEncoding || typeof n != "string" || HDo("no-encode") != null || !e?.btoa)) try {
            t.body = e.btoa(n).split("").reverse().join(""), t.params = {
              ...(t.params ?? {}),
              [ttt.StatsigEncoded]: "1"
            };
          } catch (i) {
            r2.warn(`Request encoding failed for ${t.urlConfig.getUrl()}`, i);
          }
        }
        async _tryToCompressBody(t) {
          const e = t.body;
          if (!(typeof e != "string" || !fZy(t, this._options))) try {
            const n = new TextEncoder().encode(e),
              i = new CompressionStream("gzip"),
              r = i.writable.getWriter();
            r.write(n).catch(r2.error), r.close().catch(r2.error);
            const s = i.readable.getReader(),
              o = [];
            let a;
            for (; !(a = await s.read()).done;) o.push(a.value);
            const l = o.reduce((d, h) => d + h.length, 0),
              c = new Uint8Array(l);
            let u = 0;
            for (const d of o) c.set(d, u), u += d.length;
            t.body = c, t.params = {
              ...(t.params ?? {}),
              [ttt.IsGzipped]: "1"
            };
          } catch (n) {
            r2.warn(`Request compression failed for ${t.urlConfig.getUrl()}`, n);
          }
        }
        _getInternalRequestArgs(t, e) {
          const n = this._fallbackResolver.getActiveFallbackUrl(e.sdkKey, e.urlConfig),
            i = {
              ...e,
              method: t,
              fallbackUrl: n
            };
          return "data" in e && Fvd(i, e.data), i;
        }
      }, E3o = t => t.sdkKey ? !0 : (r2.warn("Unable to make request without an SDK key"), !1), Fvd = (t, e) => {
        const {
            sdkKey: n,
            fallbackUrl: i
          } = t,
          r = m$e.get(n),
          s = w3o.get(n),
          o = Zei._get(n);
        t.body = JSON.stringify({
          ...e,
          statsigMetadata: {
            ...l3o.get(),
            stableID: r,
            sessionID: s,
            sdkType: o,
            fallbackUrl: i
          }
        });
      };
    }
  }),
  SZy = L({
    "OverrideAdapter.js"() {
      "use strict";

      E();
    }
  }),
  kZy = L({
    "ParamStoreTypes.js"() {
      "use strict";

      E();
    }
  }),
  wZy = L({
    "SizeOf.js"() {
      "use strict";

      E();
    }
  });
function CZy(t, e) {
  if (zei()) return;
  const n = hbt(),
    i = n.instances ?? {},
    r = e;
  i[t] != null && r2.warn("Creating multiple Statsig clients with the same SDK key can lead to unexpected behavior. Multi-instance support requires different SDK keys."), i[t] = r, n.firstInstance || (n.firstInstance = r), n.instances = i, __STATSIG__ = n;
}
var Bvd,
  Uvd,
  TZy = L({
    "StatsigClientBase.js"() {
      "use strict";

      E(), pbt(), pbt(), pvd(), Jgd(), Bde(), gvd(), _9t(), C3o(), v1r(), Vei(), gbt(), Bvd = 3e3, Uvd = class {
        constructor(t, e, n, i) {
          this.loadingStatus = "Uninitialized", this._initializePromise = null, this._listeners = {};
          const r = this.$emt.bind(this);
          i?.logLevel != null && (r2.level = i.logLevel), i?.disableStorage && y8._setDisabled(!0), i?.initialSessionID && b1r.overrideInitialSessionID(i.initialSessionID, t), i?.storageProvider && y8._setProvider(i.storageProvider), i?.enableCookies && m$e._setCookiesEnabled(t, i.enableCookies), i?.disableStableID && m$e._setDisabled(t, !0), this._sdkKey = t, this._options = i ?? {}, this._memoCache = new Map(), this.overrideAdapter = i?.overrideAdapter ?? null, this._logger = new Zgd(t, r, n, i), this._errorBoundary = new hvd(t, i, r), this._errorBoundary.wrap(this), this._errorBoundary.wrap(e), this._errorBoundary.wrap(this._logger), n.setErrorBoundary(this._errorBoundary), this.dataAdapter = e, this.dataAdapter.attach(t, i, n), this.storageProvider = y8, this.overrideAdapter?.loadFromStorage?.()?.catch(s => this._errorBoundary.logError("OA::loadFromStorage", s)), this._primeReadyRipcord(), CZy(t, this);
        }
        updateRuntimeOptions(t) {
          t.loggingEnabled ? (this._options.loggingEnabled = t.loggingEnabled, this._logger.setLoggingEnabled(t.loggingEnabled)) : t.disableLogging != null && (this._options.disableLogging = t.disableLogging, this._logger.setLoggingEnabled(t.disableLogging ? "disabled" : "browser-only")), t.disableStorage != null && (this._options.disableStorage = t.disableStorage, y8._setDisabled(t.disableStorage)), t.enableCookies != null && (this._options.enableCookies = t.enableCookies, m$e._setCookiesEnabled(this._sdkKey, t.enableCookies)), t.logEventCompressionMode ? this._logger.setLogEventCompressionMode(t.logEventCompressionMode) : t.disableCompression && this._logger.setLogEventCompressionMode(fbt.Disabled);
        }
        flush() {
          return this._logger.flush();
        }
        async shutdown() {
          this.$emt({
            name: "pre_shutdown"
          }), this._setStatus("Uninitialized", null), this._initializePromise = null, await this._logger.stop();
        }
        on(t, e) {
          this._listeners[t] || (this._listeners[t] = []), this._listeners[t].push(e);
        }
        off(t, e) {
          if (this._listeners[t]) {
            const n = this._listeners[t].indexOf(e);
            n !== -1 && this._listeners[t].splice(n, 1);
          }
        }
        $on(t, e) {
          e.__isInternal = !0, this.on(t, e);
        }
        $emt(t) {
          const e = n => {
            try {
              n(t);
            } catch (i) {
              if (n.__isInternal === !0) {
                this._errorBoundary.logError(`__emit:${t.name}`, i);
                return;
              }
              r2.error("An error occurred in a StatsigClientEvent listener. This is not an issue with Statsig.", t);
            }
          };
          this._listeners[t.name] && this._listeners[t.name].forEach(n => e(n)), this._listeners["*"]?.forEach(e);
        }
        _setStatus(t, e) {
          this.loadingStatus = t, this._memoCache.clear(), this.$emt({
            name: "values_updated",
            status: t,
            values: e
          });
        }
        _enqueueExposure(t, e, n) {
          if (n?.disableExposureLog === !0) {
            this._logger.incrementNonExposureCount(t);
            return;
          }
          this._logger.enqueue(e);
        }
        _memoize(t, e) {
          return (n, i) => {
            if (this._options.disableEvaluationMemoization) return e(n, i);
            const r = eZy(t, n, i);
            return r ? (this._memoCache.has(r) || (this._memoCache.size >= Bvd && this._memoCache.clear(), this._memoCache.set(r, e(n, i))), this._memoCache.get(r)) : e(n, i);
          };
        }
      };
    }
  }),
  jvd,
  EZy = L({
    "StatsigDataAdapter.js"() {
      "use strict";

      E(), jvd = "statsig.cached";
    }
  }),
  IZy = L({
    "StatsigPlugin.js"() {
      "use strict";

      E();
    }
  });
function I3o(t, e, n, i) {
  return {
    name: t,
    details: e,
    ruleID: n?.rule_id ?? "",
    __evaluation: n,
    value: i
  };
}
function xZy(t, e, n) {
  return {
    ...I3o(t, e, n, n?.value === !0),
    idType: n?.id_type ?? null
  };
}
function $vd(t, e, n) {
  const i = n?.value ?? {};
  return {
    ...I3o(t, e, n, i),
    get: x3o(t, n?.value)
  };
}
function AZy(t, e, n) {
  return {
    ...$vd(t, e, n),
    groupName: n?.group_name ?? null
  };
}
function RZy(t, e, n, i) {
  return {
    ...I3o(t, e, n, void 0),
    get: x3o(t, n?.value, i),
    groupName: n?.group_name ?? null,
    __value: n?.value ?? {}
  };
}
function PZy(t, e, n, i) {
  return {
    ...t,
    ...e,
    get: x3o(t.name, n, i)
  };
}
function x3o(t, e, n) {
  return (i, r) => {
    const s = e?.[i] ?? null;
    return s == null ? r ?? null : r != null && !Pgd(s, r) ? (r2.warn(`Parameter type mismatch. '${t}.${i}' was found to be type '${typeof s}' but fallback/return type is '${typeof r}'. See https://docs.statsig.com/client/javascript-sdk/#typed-getters`), r ?? null) : (n?.(i), s);
  };
}
var MZy = L({
    "StatsigTypeFactories.js"() {
      "use strict";

      E(), Bde(), KDo();
    }
  }),
  DZy = L({
    "StatsigTypes.js"() {
      "use strict";

      E();
    }
  }),
  S9t,
  Hvd,
  NZy = L({
    "StatsigUpdateDetails.js"() {
      "use strict";

      E(), S9t = (t, e, n, i, r, s) => ({
        duration: n,
        source: e,
        success: t,
        error: i,
        sourceUrl: r,
        warnings: s
      }), Hvd = {
        NO_NETWORK_DATA: "No data was returned from the network. This may be due to a network timeout if a timeout value was specified in the options or ad blocker error."
      };
    }
  }),
  vbt = L({
    "index.js"() {
      "use strict";

      E(), pbt(), pbt(), VDo(), Jgd(), Bde(), m1r(), gbt(), pbt(), e1r(), WQy(), zQy(), VDo(), VQy(), pvd(), QQy(), ZQy(), gmn(), JQy(), Bde(), gvd(), t1r(), yZy(), SZy(), kZy(), _9t(), f3o(), C3o(), wZy(), v1r(), TZy(), xvd(), EZy(), $gd(), m1r(), Vei(), IZy(), MZy(), DZy(), rvd(), gbt(), svd(), KDo(), Ggd(), c3o(), o3o(), NZy(), Cvd(), Object.assign(hbt(), {
        Log: r2,
        SDK_VERSION: h1r
      });
    }
  }),
  Wvd,
  LZy = L({
    "EvaluationStore.js"() {
      "use strict";

      E(), vbt(), Wvd = class {
        constructor(t) {
          this._sdkKey = t, this._rawValues = null, this._values = null, this._source = "Uninitialized", this._lcut = 0, this._receivedAt = 0, this._bootstrapMetadata = null, this._warnings = new Set();
        }
        reset() {
          this._values = null, this._rawValues = null, this._source = "Loading", this._lcut = 0, this._receivedAt = 0, this._bootstrapMetadata = null;
        }
        finalize() {
          this._values || (this._source = "NoValues");
        }
        getValues() {
          return this._rawValues ? b9t(this._rawValues, "has_updates", "EvaluationStoreValues") : null;
        }
        setValues(t, e) {
          if (!t) return !1;
          const n = b9t(t.data, "has_updates", "EvaluationResponse");
          return n == null ? !1 : (this._source = t.source, n?.has_updates !== !0 || (this._rawValues = t.data, this._lcut = n.time, this._receivedAt = t.receivedAt, this._values = n, this._bootstrapMetadata = this._extractBootstrapMetadata(t.source, n), t.source && n.user && this._setWarningState(e, n), y3o.setFlags(this._sdkKey, n.sdk_flags ?? {})), !0);
        }
        getWarnings() {
          if (this._warnings.size !== 0) return Array.from(this._warnings);
        }
        getGate(t) {
          return this._getDetailedStoreResult(this._values?.feature_gates, t);
        }
        getConfig(t) {
          return this._getDetailedStoreResult(this._values?.dynamic_configs, t);
        }
        getConfigList() {
          return this._values?.dynamic_configs ? Object.values(this._values.dynamic_configs).map(t => t.name) : [];
        }
        getLayer(t) {
          return this._getDetailedStoreResult(this._values?.layer_configs, t);
        }
        getParamStore(t) {
          return this._getDetailedStoreResult(this._values?.param_stores, t);
        }
        getSource() {
          return this._source;
        }
        getExposureMapping() {
          return this._values?.exposures;
        }
        _extractBootstrapMetadata(t, e) {
          if (t !== "Bootstrap") return null;
          const n = {};
          return e.user && (n.user = e.user), e.sdkInfo && (n.generatorSDKInfo = e.sdkInfo), n.lcut = e.time, n;
        }
        _getDetailedStoreResult(t, e) {
          let n = null;
          return t && (n = t[e] ? t[e] : t[mbt(e)]), {
            result: n,
            details: this._getDetails(n == null)
          };
        }
        _setWarningState(t, e) {
          const n = m$e.get(this._sdkKey);
          if (t.customIDs?.stableID !== n && (t.customIDs?.stableID || n)) {
            this._warnings.add("StableIDMismatch");
            return;
          }
        }
        getCurrentSourceDetails() {
          if (this._source === "Uninitialized" || this._source === "NoValues") return {
            reason: this._source
          };
          const t = {
            reason: this._source,
            lcut: this._lcut,
            receivedAt: this._receivedAt
          };
          return this._warnings.size > 0 && (t.warnings = Array.from(this._warnings)), t;
        }
        _getDetails(t) {
          const e = this.getCurrentSourceDetails();
          let n = e.reason;
          const i = e.warnings ?? [];
          this._source === "Bootstrap" && i.length > 0 && (n = n + i[0]), n !== "Uninitialized" && n !== "NoValues" && (n = `${n}:${t ? "Unrecognized" : "Recognized"}`);
          const r = this._source === "Bootstrap" ? this._bootstrapMetadata ?? void 0 : void 0;
          return r && (e.bootstrapMetadata = r), {
            ...e,
            reason: n
          };
        }
      };
    }
  });
function OZy(t, e) {
  const n = b9t(e, "checksum", "DeltasEvaluationResponse");
  if (!n) return {
    hadBadDeltaChecksum: !0
  };
  const i = FZy(t, n),
    r = BZy(i),
    s = YDo({
      feature_gates: r.feature_gates,
      dynamic_configs: r.dynamic_configs,
      layer_configs: r.layer_configs
    }, Gvd);
  return s === n.checksumV2 ? JSON.stringify(r) : {
    hadBadDeltaChecksum: !0,
    badChecksum: s,
    badMergedConfigs: r,
    badFullResponse: n.deltas_full_response
  };
}
function FZy(t, e) {
  return {
    ...t,
    ...e,
    feature_gates: {
      ...t.feature_gates,
      ...e.feature_gates
    },
    layer_configs: {
      ...t.layer_configs,
      ...e.layer_configs
    },
    dynamic_configs: {
      ...t.dynamic_configs,
      ...e.dynamic_configs
    }
  };
}
function BZy(t) {
  const e = t;
  return A3o(t.deleted_gates, e.feature_gates), delete e.deleted_gates, A3o(t.deleted_configs, e.dynamic_configs), delete e.deleted_configs, A3o(t.deleted_layers, e.layer_configs), delete e.deleted_layers, e;
}
function A3o(t, e) {
  t?.forEach(n => {
    delete e[n];
  });
}
var Gvd,
  UZy = L({
    "EvaluationResponseDeltas.js"() {
      "use strict";

      E(), vbt(), Gvd = 2;
    }
  }),
  y1r,
  qvd = L({
    "Network.js"() {
      "use strict";

      E(), vbt(), UZy(), y1r = class extends Ovd {
        constructor(t, e) {
          super(t, e);
          const n = t?.networkConfig;
          this._option = t, this._initializeUrlConfig = new i3o(Dke._initialize, n?.initializeUrl, n?.api, n?.initializeFallbackUrls);
        }
        async fetchEvaluations(t, e, n, i, r) {
          const s = e ? b9t(e, "has_updates", "InitializeResponse") : null;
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
          return this._fetchEvaluations(t, s, o, n);
        }
        async _fetchEvaluations(t, e, n, i) {
          const r = await this.post({
            sdkKey: t,
            urlConfig: this._initializeUrlConfig,
            data: n,
            retries: 2,
            isStatsigEncodable: !0,
            priority: i
          });
          if (r?.code === 204) return '{"has_updates": false}';
          if (r?.code !== 200) return r?.body ?? null;
          if (e?.has_updates !== !0 || r.body?.includes('"is_delta":true') !== !0 || n.deltasResponseRequested !== !0) return r.body;
          const s = OZy(e, r.body);
          return typeof s == "string" ? s : this._fetchEvaluations(t, e, {
            ...n,
            ...s,
            deltasResponseRequested: !1
          }, i);
        }
      };
    }
  });
function S1r(t) {
  return t == null || t.disableExposureLog === !1;
}
function R3o(t, e) {
  return e != null && !Pgd(t, e);
}
function jZy(t, e) {
  return t.value;
}
function $Zy(t, e, n) {
  return t.getFeatureGate(e.gate_name, S1r(n) ? void 0 : eti).value ? e.pass_value : e.fail_value;
}
function HZy(t, e, n, i) {
  const s = t.getDynamicConfig(e.config_name, S1r(i) ? void 0 : eti).get(e.param_name);
  return R3o(s, n) ? n : s;
}
function WZy(t, e, n, i) {
  const s = t.getExperiment(e.experiment_name, S1r(i) ? void 0 : eti).get(e.param_name);
  return R3o(s, n) ? n : s;
}
function GZy(t, e, n, i) {
  const s = t.getLayer(e.layer_name, S1r(i) ? void 0 : eti).get(e.param_name);
  return R3o(s, n) ? n : s;
}
function zvd(t, e, n) {
  return (i, r) => {
    if (e == null) return r;
    const s = e[i];
    if (s == null || r != null && Rgd(r) !== s.param_type) return r;
    switch (s.ref_type) {
      case "static":
        return jZy(s, n);
      case "gate":
        return $Zy(t, s, n);
      case "dynamic_config":
        return HZy(t, s, r, n);
      case "experiment":
        return WZy(t, s, r, n);
      case "layer":
        return GZy(t, s, r, n);
      default:
        return r;
    }
  };
}
var eti,
  qZy = L({
    "ParamStoreGetterFactory.js"() {
      "use strict";

      E(), vbt(), eti = {
        disableExposureLog: !0
      };
    }
  }),
  P3o,
  Vvd = L({
    "StatsigEvaluationsDataAdapter.js"() {
      "use strict";

      E(), vbt(), qvd(), P3o = class extends avd {
        constructor() {
          super("EvaluationsDataAdapter", "evaluations"), this._network = null, this._options = null;
        }
        attach(t, e, n) {
          super.attach(t, e, n), n !== null && n instanceof y1r ? this._network = n : this._network = new y1r(e ?? {});
        }
        getDataAsync(t, e, n) {
          return this._getDataAsyncImpl(t, Qei(e, this._options), n);
        }
        prefetchData(t, e) {
          return this._prefetchDataImpl(t, e);
        }
        setData(t) {
          const e = b9t(t, "has_updates", "data");
          e && "user" in e ? super.setData(t, e.user) : r2.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.");
        }
        setDataLegacy(t, e) {
          super.setData(t, e);
        }
        async _fetchFromNetwork(t, e, n, i) {
          return (await this._network?.fetchEvaluations(this._getSdkKey(), t, n?.priority, e, i)) ?? null;
        }
        _getCacheKey(t) {
          const e = Jyr(this._getSdkKey(), t, this._options?.customUserCacheKeyFunc);
          return `${jvd}.${this._cacheSuffix}.${e}`;
        }
        _isCachedResultValidFor204(t, e) {
          return t.fullUserHash != null && t.fullUserHash === ivd(e);
        }
      };
    }
  }),
  M3o,
  zZy = L({
    "StatsigClient.js"() {
      "use strict";

      E(), vbt(), LZy(), qvd(), qZy(), Vvd(), M3o = class _gu extends Uvd {
        constructor(e, n, i = null) {
          Zei._setClientType(e, "javascript-client");
          const r = new y1r(i, o => {
            this.$emt(o);
          });
          super(e, i?.dataAdapter ?? new P3o(), r, i), this._possibleFirstTouchMetadata = {}, this.getFeatureGate = this._memoize(y9t._gate, this._getFeatureGateImpl.bind(this)), this.getDynamicConfig = this._memoize(y9t._dynamicConfig, this._getDynamicConfigImpl.bind(this)), this.getExperiment = this._memoize(y9t._experiment, this._getExperimentImpl.bind(this)), this.getConfigList = this._memoize(y9t._configList, this._getConfigListImpl.bind(this)), this.getLayer = this._memoize(y9t._layer, this._getLayerImpl.bind(this)), this.getParameterStore = this._memoize(y9t._paramStore, this._getParameterStoreImpl.bind(this)), this._store = new Wvd(e), this._network = r, this._user = this._configureUser(n, i), this._sdkInstanceID = f1r();
          const s = i?.plugins ?? [];
          for (const o of s) o.bind(this);
        }
        static instance(e) {
          const n = hbt().instance(e);
          return n instanceof _gu ? n : (r2.warn(zei() ? "StatsigClient.instance is not supported in server environments" : "Unable to find StatsigClient instance"), new _gu(e ?? "", {}));
        }
        initializeSync(e) {
          return this.loadingStatus !== "Uninitialized" ? S9t(!0, this._store.getSource(), -1, null, null, ["MultipleInitializations", ...(this._store.getWarnings() ?? [])]) : (this._logger.start(), this.updateUserSync(this._user, e));
        }
        async initializeAsync(e) {
          return this._initializePromise ? this._initializePromise : (this._initializePromise = this._initializeAsyncImpl(e), this._initializePromise);
        }
        updateUserSync(e, n) {
          const i = performance.now();
          try {
            return this._updateUserSyncImpl(e, n, i);
          } catch (r) {
            const s = r instanceof Error ? r : new Error(String(r));
            return this._createErrorUpdateDetails(s, i);
          }
        }
        _updateUserSyncImpl(e, n, i) {
          const r = [...(this._store.getWarnings() ?? [])];
          this._resetForUser(e);
          const s = this.dataAdapter.getDataSync(this._user);
          s == null && r.push("NoCachedValues"), this._store.setValues(s, this._user), this._finalizeUpdate(s);
          const o = n?.disableBackgroundCacheRefresh;
          return o === !0 || o == null && s?.source === "Bootstrap" ? S9t(!0, this._store.getSource(), performance.now() - i, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), r) : (this._runPostUpdate(s ?? null, this._user), S9t(!0, this._store.getSource(), performance.now() - i, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), r));
        }
        async updateUserAsync(e, n) {
          const i = performance.now();
          try {
            return await this._updateUserAsyncImpl(e, n);
          } catch (r) {
            const s = r instanceof Error ? r : new Error(String(r));
            return this._createErrorUpdateDetails(s, i);
          }
        }
        async _updateUserAsyncImpl(e, n) {
          this._resetForUser(e);
          const i = this._user;
          bAe._markInitOverallStart(this._sdkKey);
          let r = this.dataAdapter.getDataSync(i);
          if (this._store.setValues(r, this._user), this._setStatus("Loading", r), r = await this.dataAdapter.getDataAsync(r, i, n), i !== this._user) return S9t(!1, this._store.getSource(), -1, new Error("User changed during update"), this._network.getLastUsedInitUrlAndReset());
          let s = !1;
          r != null && (bAe._markInitProcessStart(this._sdkKey), s = this._store.setValues(r, this._user), bAe._markInitProcessEnd(this._sdkKey, {
            success: s
          })), this._finalizeUpdate(r), s || (this._errorBoundary.attachErrorIfNoneExists(Hvd.NO_NETWORK_DATA), this.$emt({
            name: "initialization_failure"
          })), bAe._markInitOverallEnd(this._sdkKey, s, this._store.getCurrentSourceDetails());
          const o = bAe._enqueueDiagnosticsEvent(this._user, this._logger, this._sdkKey, this._options);
          return S9t(s, this._store.getSource(), o, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), this._store.getWarnings());
        }
        getContext() {
          return {
            sdkKey: this._sdkKey,
            options: this._options,
            values: this._store.getValues(),
            user: JSON.parse(JSON.stringify(this._user)),
            errorBoundary: this._errorBoundary,
            session: b1r.get(this._sdkKey),
            stableID: m$e.get(this._sdkKey),
            sdkInstanceID: this._sdkInstanceID
          };
        }
        checkGate(e, n) {
          return this.getFeatureGate(e, n).value;
        }
        logEvent(e, n, i) {
          const r = typeof e == "string" ? {
            eventName: e,
            value: n,
            metadata: i
          } : e;
          this.$emt({
            name: "log_event_called",
            event: r
          }), this._logger.enqueue({
            ...r,
            user: this._user,
            time: Date.now()
          });
        }
        updateUserWithAnalyticsOnlyMetadata(e) {
          this._user = this._configureUser({
            ...this._user,
            analyticsOnlyMetadata: e
          }, this._options);
        }
        _primeReadyRipcord() {
          this.$on("error", () => {
            this.loadingStatus === "Loading" && this._finalizeUpdate(null);
          });
        }
        async _initializeAsyncImpl(e) {
          return y8.isReady() || (await y8.isReadyResolver()), this._logger.start(), this.updateUserAsync(this._user, e);
        }
        _createErrorUpdateDetails(e, n) {
          return S9t(!1, this._store.getSource(), performance.now() - n, e, null, [...(this._store.getWarnings() ?? [])]);
        }
        _finalizeUpdate(e) {
          this._store.finalize(), this._setStatus("Ready", e);
        }
        _runPostUpdate(e, n) {
          this.dataAdapter.getDataAsync(e, n, {
            priority: "low"
          }).catch(i => {
            r2.error("An error occurred after update.", i);
          });
        }
        _resetForUser(e) {
          this._logger.reset(), this._store.reset(), this._user = this._configureUser(e, this._options);
        }
        _configureUser(e, n) {
          const i = Qei(e, n),
            r = i.customIDs?.stableID;
          return r && m$e.setOverride(r, this._sdkKey), i.analyticsOnlyMetadata = {
            ...i.analyticsOnlyMetadata,
            ...this._possibleFirstTouchMetadata
          }, i;
        }
        _getFeatureGateImpl(e, n) {
          const {
              result: i,
              details: r
            } = this._store.getGate(e),
            s = xZy(e, r, i),
            a = this.overrideAdapter?.getGateOverride?.(s, this._user, n) ?? s;
          return this._enqueueExposure(e, Bgd(this._user, a, this._store.getExposureMapping()), n), this.$emt({
            name: "gate_evaluation",
            gate: a
          }), a;
        }
        _getDynamicConfigImpl(e, n) {
          const {
              result: i,
              details: r
            } = this._store.getConfig(e),
            s = $vd(e, r, i),
            a = this.overrideAdapter?.getDynamicConfigOverride?.(s, this._user, n) ?? s;
          return this._enqueueExposure(e, e3o(this._user, a, this._store.getExposureMapping()), n), this.$emt({
            name: "dynamic_config_evaluation",
            dynamicConfig: a
          }), a;
        }
        _getExperimentImpl(e, n) {
          const {
              result: i,
              details: r
            } = this._store.getConfig(e),
            s = AZy(e, r, i);
          s.__evaluation != null && (s.__evaluation.secondary_exposures = r1r(s.__evaluation?.secondary_exposures ?? [], this._store.getExposureMapping()));
          const a = this.overrideAdapter?.getExperimentOverride?.(s, this._user, n) ?? s;
          return this._enqueueExposure(e, e3o(this._user, a, this._store.getExposureMapping()), n), this.$emt({
            name: "experiment_evaluation",
            experiment: a
          }), a;
        }
        _getConfigListImpl() {
          return this._store.getConfigList();
        }
        _getLayerImpl(e, n) {
          const {
              result: i,
              details: r
            } = this._store.getLayer(e),
            s = RZy(e, r, i),
            o = this.overrideAdapter?.getLayerOverride?.(s, this._user, n);
          n?.disableExposureLog && this._logger.incrementNonExposureCount(e);
          const a = PZy(s, o, o?.__value ?? s.__value, l => {
            n?.disableExposureLog || this._enqueueExposure(e, Ugd(this._user, a, l, this._store.getExposureMapping()), n);
          });
          return this.$emt({
            name: "layer_evaluation",
            layer: a
          }), a;
        }
        _getParameterStoreImpl(e, n) {
          const {
            result: i,
            details: r
          } = this._store.getParamStore(e);
          this._logger.incrementNonExposureCount(e);
          const s = {
              name: e,
              details: r,
              __configuration: i,
              get: zvd(this, i, n)
            },
            o = this.overrideAdapter?.getParamStoreOverride?.(s, n);
          return o != null && (s.__configuration = o.config, s.details = o.details, s.get = zvd(this, o.config, n)), s;
        }
      };
    }
  }),
  VZy,
  KZy = L({
    "index.js"() {
      "use strict";

      E(), vbt(), zZy(), vbt(), VZy = Object.assign(hbt(), {
        StatsigClient: M3o
      });
    }
  });
function Kvd(t) {
  return JSON.stringify(t, YZy);
}
function _bt(t) {
  let e = JSON.parse(t);
  return e = _Y(e), e;
}
function YZy(t, e) {
  return e instanceof RegExp ? {
    $mid: 2,
    source: e.source,
    flags: e.flags
  } : e;
}
function _Y(t, e = 0) {
  if (typeof t != "object" || t === null || e > 200) return t;
  switch (t.$mid) {
    case 1:
      return st.revive(t);
    case 2:
      return new RegExp(t.source, t.flags);
    case 17:
      return new Date(t.source);
  }
  if (Array.isArray(t)) for (let n = 0; n < t.length; ++n) {
    const i = t[n];
    if (i !== null && typeof i == "object") {
      const r = _Y(i, e + 1);
      r !== i && (t[n] = r);
    }
  } else {
    if (t instanceof Ar || t instanceof Uint8Array) return t;
    for (const n in t) if (Yvd.call(t, n)) {
      const i = t[n];
      if (i !== null && typeof i == "object") {
        const r = _Y(i, e + 1);
        r !== i && (t[n] = r);
      }
    }
  }
  return t;
}
var Yvd,
  uz = L({
    "marshalling.js"() {
      "use strict";

      E(), za(), Sn(), Yvd = Object.prototype.hasOwnProperty;
    }
  });
function XZy(t, e = Date.now(), n = t_d) {
  return t !== void 0 && e - t.at < n;
}
function k1r() {
  return {
    fileBytes: 0,
    walBytes: 0,
    freeBytes: 0,
    categories: []
  };
}
function Xvd(t) {
  return Object.prototype.hasOwnProperty.call(w9t, t);
}
function D3o(t, e) {
  const n = new Map();
  for (const r of t.categories) n.set(r.id, r);
  const i = e.fileBytes > 0;
  i && (n.delete("wal"), n.delete("sqliteFree"), n.delete("sqliteOverhead"));
  for (const r of e.categories) n.set(r.id, r);
  return {
    fileBytes: i ? e.fileBytes : t.fileBytes,
    walBytes: i ? e.walBytes : t.walBytes,
    freeBytes: i ? e.freeBytes : t.freeBytes,
    categories: [...n.values()]
  };
}