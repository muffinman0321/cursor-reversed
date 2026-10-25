var vmn,
  a1r,
  n3o,
  l1r,
  qOe,
  y8,
  gbt = L({
    "StorageProvider.js"() {
      "use strict";

      E(), Bde(), _9t(), vmn = {}, a1r = {
        isReady: () => !0,
        isReadyResolver: () => null,
        getProviderName: () => "InMemory",
        getItem: t => vmn[t] ? vmn[t] : null,
        setItem: (t, e) => {
          vmn[t] = e;
        },
        removeItem: t => {
          delete vmn[t];
        },
        getAllKeys: () => Object.keys(vmn)
      }, n3o = null;
      try {
        const t = v9t();
        t && t.localStorage && typeof t.localStorage.getItem == "function" && (n3o = {
          isReady: () => !0,
          isReadyResolver: () => null,
          getProviderName: () => "LocalStorage",
          getItem: e => t.localStorage.getItem(e),
          setItem: (e, n) => t.localStorage.setItem(e, n),
          removeItem: e => t.localStorage.removeItem(e),
          getAllKeys: () => Object.keys(t.localStorage)
        });
      } catch {
        r2.warn("Failed to setup localStorageProvider.");
      }
      l1r = n3o ?? a1r, qOe = l1r, y8 = {
        isReady: () => qOe.isReady(),
        isReadyResolver: () => qOe.isReadyResolver(),
        getProviderName: () => qOe.getProviderName(),
        getItem: t => Hgd(() => qOe.getItem(t)),
        setItem: (t, e) => Hgd(() => qOe.setItem(t, e)),
        removeItem: t => qOe.removeItem(t),
        getAllKeys: () => qOe.getAllKeys(),
        _setProvider: t => {
          l1r = t, qOe = t;
        },
        _setDisabled: t => {
          t ? qOe = a1r : qOe = l1r;
        }
      };
    }
  }),
  Wgd,
  i3o,
  Ggd = L({
    "UrlConfiguration.js"() {
      "use strict";

      E(), gmn(), t1r(), Wgd = {
        [Dke._initialize]: "i",
        [Dke._rgstr]: "e",
        [Dke._download_config_specs]: "d"
      }, i3o = class {
        constructor(t, e, n, i) {
          this.customUrl = null, this.fallbackUrls = null, this.endpoint = t, this.endpointDnsKey = Wgd[t], e && (this.customUrl = e), !e && n && (this.customUrl = n.endsWith("/") ? `${n}${t}` : `${n}/${t}`), i && (this.fallbackUrls = i);
          const r = Dgd[t];
          this.defaultUrl = `${r}/${t}`;
        }
        getUrl() {
          return this.customUrl ?? this.defaultUrl;
        }
        getChecksum() {
          const t = (this.fallbackUrls ?? []).sort().join(",");
          return mbt(this.customUrl + t);
        }
      };
    }
  }),
  c1r,
  u1r,
  r3o,
  s3o,
  d1r,
  Yei,
  qgd,
  Xei,
  o3o = L({
    "VisibilityObserving.js"() {
      "use strict";

      E(), _9t(), c1r = "foreground", u1r = "background", r3o = [], s3o = c1r, d1r = !1, Yei = () => d1r, qgd = t => {
        r3o.unshift(t);
      }, Xei = t => {
        t !== s3o && (s3o = t, r3o.forEach(e => e(t)));
      }, i1r("focus", () => {
        d1r = !1, Xei(c1r);
      }), i1r("blur", () => Xei(u1r)), Ngd("visibilitychange", () => {
        Xei(document.visibilityState === "visible" ? c1r : u1r);
      }), i1r(Ogd(), () => {
        d1r = !0, Xei(u1r);
      });
    }
  }),
  zgd,
  Vgd,
  Kgd,
  Ygd,
  Xgd,
  Qgd,
  a3o,
  _mn,
  bmn,
  Zgd,
  Jgd = L({
    "EventLogger.js"() {
      "use strict";

      E(), e1r(), gmn(), Bde(), t1r(), _9t(), $gd(), Vei(), gbt(), Ggd(), o3o(), zgd = 100, Vgd = 100, Kgd = 1e4, Ygd = 1e3, Xgd = 6e5, Qgd = 500, a3o = 200, _mn = {}, bmn = {
        Startup: "startup",
        GainedFocus: "gained_focus"
      }, Zgd = class cGn {
        constructor(e, n, i, r) {
          this._sdkKey = e, this._emitter = n, this._network = i, this._options = r, this._queue = [], this._lastExposureTimeMap = {}, this._lastExposureTimeMapSize = 0, this._nonExposedChecks = {}, this._hasRunQuickFlush = !1, this._creationTime = Date.now(), this._loggingEnabled = r?.loggingEnabled ?? (r?.disableLogging === !0 ? t3o.disabled : t3o.browserOnly), r?.loggingEnabled && r.disableLogging !== void 0 && r2.warn("Detected both loggingEnabled and disableLogging options. loggingEnabled takes precedence - please remove disableLogging."), this._maxQueueSize = r?.loggingBufferMaxSize ?? zgd;
          const s = r?.networkConfig;
          this._logEventUrlConfig = new i3o(Dke._rgstr, s?.logEventUrl, s?.api, s?.logEventFallbackUrls);
        }
        static _safeFlushAndForget(e) {
          _mn[e]?.flush().catch(() => {});
        }
        static _safeRetryFailedLogs(e) {
          _mn[e]?._retryFailedLogs(bmn.GainedFocus);
        }
        setLogEventCompressionMode(e) {
          this._network.setLogEventCompressionMode(e);
        }
        setLoggingEnabled(e) {
          this._loggingEnabled = e;
        }
        enqueue(e) {
          this._shouldLogEvent(e) && (this._normalizeAndAppendEvent(e), this._quickFlushIfNeeded(), this._queue.length > this._maxQueueSize && cGn._safeFlushAndForget(this._sdkKey));
        }
        incrementNonExposureCount(e) {
          const n = this._nonExposedChecks[e] ?? 0;
          this._nonExposedChecks[e] = n + 1;
        }
        reset() {
          this.flush().catch(() => {}), this._lastExposureTimeMap = {}, this._lastExposureTimeMapSize = 0;
        }
        start() {
          const e = zei();
          e && this._options?.loggingEnabled !== "always" || (_mn[this._sdkKey] = this, e || qgd(n => {
            n === "background" ? cGn._safeFlushAndForget(this._sdkKey) : n === "foreground" && cGn._safeRetryFailedLogs(this._sdkKey);
          }), this._retryFailedLogs(bmn.Startup), this._startBackgroundFlushInterval());
        }
        async stop() {
          this._flushIntervalId && (clearInterval(this._flushIntervalId), this._flushIntervalId = null), delete _mn[this._sdkKey], await this.flush();
        }
        async flush() {
          for (this._appendAndResetNonExposedChecks(); this._queue.length > 0;) {
            if (Yei() || (await new Promise(n => setTimeout(n, 0))), Yei()) {
              const n = this._queue;
              this._queue = [], n.length > 0 && (await this._sendEvents(n));
              return;
            }
            const e = this._queue.splice(0, Vgd);
            if (e.length === 0) return;
            await this._sendEvents(e);
          }
        }
        _quickFlushIfNeeded() {
          this._hasRunQuickFlush || (this._hasRunQuickFlush = !0, !(Date.now() - this._creationTime > a3o) && setTimeout(() => cGn._safeFlushAndForget(this._sdkKey), a3o));
        }
        _shouldLogEvent(e) {
          if (this._options?.loggingEnabled !== "always" && zei()) return !1;
          if (!Fgd(e)) return !0;
          const n = e.user ? e.user : {
              statsigEnvironment: void 0
            },
            i = Mgd(this._sdkKey, n),
            r = e.metadata ? e.metadata : {},
            s = [e.eventName, i, r.gate, r.config, r.ruleID, r.allocatedExperiment, r.parameterName, String(r.isExplicitParameter), r.reason].join("|"),
            o = this._lastExposureTimeMap[s],
            a = Date.now();
          return o && a - o < Xgd ? !1 : (this._lastExposureTimeMapSize > Ygd && (this._lastExposureTimeMap = {}, this._lastExposureTimeMapSize = 0), this._lastExposureTimeMap[s] === void 0 && this._lastExposureTimeMapSize++, this._lastExposureTimeMap[s] = a, !0);
        }
        async _sendEvents(e, n = !0) {
          if (this._loggingEnabled === "disabled") return n && this._saveFailedLogsToStorage(e), !1;
          try {
            const r = Yei() && this._network.isBeaconSupported() && this._options?.networkConfig?.networkOverrideFunc == null;
            return this._emitter({
              name: "pre_logs_flushed",
              events: e
            }), (r ? this._sendEventsViaBeacon(e) : await this._sendEventsViaPost(e)).success ? (this._emitter({
              name: "logs_flushed",
              events: e
            }), !0) : (r2.warn("Failed to flush events."), n && this._saveFailedLogsToStorage(e), !1);
          } catch {
            return r2.warn("Failed to flush events."), !1;
          }
        }
        async _sendEventsViaPost(e) {
          const i = (await this._network.post(this._getRequestData(e)))?.code ?? -1;
          return {
            success: i >= 200 && i < 300
          };
        }
        _sendEventsViaBeacon(e) {
          return {
            success: this._network.beacon(this._getRequestData(e))
          };
        }
        _getRequestData(e) {
          return {
            sdkKey: this._sdkKey,
            data: {
              events: e
            },
            urlConfig: this._logEventUrlConfig,
            retries: 3,
            isCompressable: !0,
            params: {
              [ttt.EventCount]: String(e.length)
            },
            credentials: "same-origin"
          };
        }
        _saveFailedLogsToStorage(e) {
          const n = this._getStorageKey();
          try {
            const i = Kei(n);
            for (i && i.length > 0 && (e = i.concat(e)); e.length > Qgd;) e.shift();
            o1r(n, e);
          } catch {
            r2.warn("Unable to save failed logs to storage");
          }
        }
        _retryFailedLogs(e) {
          const n = this._getStorageKey();
          (async () => {
            y8.isReady() || (await y8.isReadyResolver());
            const i = Kei(n);
            if (!i) return;
            e === bmn.Startup && y8.removeItem(n), (await this._sendEvents(i, e === bmn.Startup)) && e === bmn.GainedFocus && y8.removeItem(n);
          })().catch(() => {
            r2.warn("Failed to flush stored logs");
          });
        }
        _getStorageKey() {
          return `statsig.failed_logs.${mbt(this._sdkKey)}`;
        }
        _normalizeAndAppendEvent(e) {
          e.user && (e.user = {
            ...e.user
          }, delete e.user.privateAttributes);
          const n = {},
            i = this._getCurrentPageUrl();
          i && (n.statsigMetadata = {
            currentPage: i
          });
          const r = {
            ...e,
            ...n
          };
          r2.debug("Enqueued Event:", r), this._queue.push(r);
        }
        _appendAndResetNonExposedChecks() {
          Object.keys(this._nonExposedChecks).length !== 0 && (this._normalizeAndAppendEvent({
            eventName: "statsig::non_exposed_checks",
            user: null,
            time: Date.now(),
            metadata: {
              checks: {
                ...this._nonExposedChecks
              }
            }
          }), this._nonExposedChecks = {});
        }
        _getCurrentPageUrl() {
          if (this._options?.includeCurrentPageUrlWithEvents !== !1) return Lgd();
        }
        _startBackgroundFlushInterval() {
          const e = this._options?.loggingIntervalMs ?? Kgd,
            n = setInterval(() => {
              const i = _mn[this._sdkKey];
              !i || i._flushIntervalId !== n ? clearInterval(n) : cGn._safeFlushAndForget(this._sdkKey);
            }, e);
          this._flushIntervalId = n;
        }
      };
    }
  }),
  h1r,
  p1r,
  l3o,
  m1r = L({
    "StatsigMetadata.js"() {
      "use strict";

      E(), h1r = "3.20.2", p1r = {
        sdkVersion: h1r,
        sdkType: "js-mono"
      }, l3o = {
        get: () => p1r,
        add: t => {
          p1r = {
            ...p1r,
            ...t
          };
        }
      };
    }
  }),
  WQy = L({
    "ClientInterfaces.js"() {
      "use strict";

      E();
    }
  });
function f1r() {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function") return crypto.randomUUID();
  let t = new Date().getTime(),
    e = typeof performance < "u" && performance.now && performance.now() * 1e3 || 0;
  return `xxxxxxxx-xxxx-4xxx-${"89ab"[Math.floor(Math.random() * 4)]}xxx-xxxxxxxxxxxx`.replace(/[xy]/g, i => {
    let r = Math.random() * 16;
    return t > 0 ? (r = (t + r) % 16 | 0, t = Math.floor(t / 16)) : (r = (e + r) % 16 | 0, e = Math.floor(e / 16)), (i === "x" ? r : r & 7 | 8).toString(16);
  });
}
var c3o = L({
  "UUID.js"() {
    "use strict";

    E();
  }
});
function evd(t) {
  return `statsig.stable_id.${Jyr(t)}`;
}
function u3o(t, e) {
  const n = evd(e);
  try {
    o1r(n, t);
  } catch {
    r2.warn("Failed to save StableID to storage");
  }
}
function GQy(t) {
  const e = evd(t);
  return Kei(e);
}
function qQy(t) {
  if (!g1r[t] || n1r() == null) return null;
  const e = document.cookie.split(";");
  for (const n of e) {
    const [i, r] = n.trim().split("=");
    if (i === nvd(t)) return decodeURIComponent(r);
  }
  return null;
}
function tvd(t, e) {
  if (!g1r[e] || !document) return;
  const n = new Date();
  n.setFullYear(n.getFullYear() + 1), document.cookie = `${nvd(e)}=${encodeURIComponent(t)}; expires=${n.toUTCString()}; path=/`;
}
function nvd(t) {
  return `statsig.stable_id.${Jyr(t)}`;
}
var ymn,
  g1r,
  d3o,
  m$e,
  v1r = L({
    "StableID.js"() {
      "use strict";

      E(), e1r(), Bde(), _9t(), gbt(), c3o(), ymn = {}, g1r = {}, d3o = {}, m$e = {
        cookiesEnabled: !1,
        randomID: Math.random().toString(36),
        get: t => {
          if (d3o[t]) return null;
          if (ymn[t] != null) return ymn[t];
          let e = null;
          return e = qQy(t), e != null ? (ymn[t] = e, u3o(e, t), e) : (e = GQy(t), e == null && (e = f1r()), u3o(e, t), tvd(e, t), ymn[t] = e, e);
        },
        setOverride: (t, e) => {
          ymn[e] = t, u3o(t, e), tvd(t, e);
        },
        _setCookiesEnabled: (t, e) => {
          g1r[t] = e;
        },
        _setDisabled: (t, e) => {
          d3o[t] = e;
        }
      };
    }
  });
function Qei(t, e, n) {
  try {
    const i = JSON.parse(JSON.stringify(t));
    return e != null && e.environment != null ? i.statsigEnvironment = e.environment : n != null && (i.statsigEnvironment = {
      tier: n
    }), i;
  } catch {
    return r2.error("Failed to JSON.stringify user"), {
      statsigEnvironment: void 0
    };
  }
}
function ivd(t) {
  return t ? YDo(t) : null;
}
var rvd = L({
  "StatsigUser.js"() {
    "use strict";

    E(), gmn(), Bde();
  }
});
function b9t(t, e, n) {
  try {
    const i = JSON.parse(t);
    if (i && typeof i == "object" && e in i) return i;
  } catch {}
  return r2.error(`Failed to parse ${n}`), null;
}
var svd = L({
  "TypedJsonParse.js"() {
    "use strict";

    E(), Bde();
  }
});
function h3o(t, e, n, i) {
  return {
    source: t,
    data: e,
    receivedAt: Date.now(),
    stableID: n,
    fullUserHash: ivd(i)
  };
}
function ovd(t, e) {
  const n = Object.keys(t);
  return n.length <= e ? null : n.reduce((i, r) => {
    const s = t[i],
      o = t[r];
    return typeof s == "object" && typeof o == "object" ? o.receivedAt < s.receivedAt ? r : i : o < s ? r : i;
  });
}
var p3o,
  avd,
  lvd,
  zQy = L({
    "DataAdapterCore.js"() {
      "use strict";

      E(), Bde(), v1r(), rvd(), gbt(), svd(), p3o = 10, avd = class {
        constructor(t, e) {
          this._adapterName = t, this._cacheSuffix = e, this._options = null, this._sdkKey = null, this._lastModifiedStoreKey = `statsig.last_modified_time.${e}`, this._inMemoryCache = new lvd();
        }
        attach(t, e, n) {
          this._sdkKey = t, this._options = e;
        }
        getDataSync(t) {
          const e = t && Qei(t, this._options),
            n = this._getCacheKey(e),
            i = this._inMemoryCache.get(n, e);
          if (i && this._getIsCacheValueValid(i)) return i;
          const r = this._loadFromCache(n);
          return r && this._getIsCacheValueValid(r) ? (this._inMemoryCache.add(n, r), this._inMemoryCache.get(n, e)) : null;
        }
        setData(t, e) {
          const n = e && Qei(e, this._options),
            i = this._getCacheKey(n);
          this._inMemoryCache.add(i, h3o("Bootstrap", t, null, n));
        }
        _getIsCacheValueValid(t) {
          return t.stableID == null || t.stableID === m$e.get(this._getSdkKey());
        }
        async _getDataAsyncImpl(t, e, n) {
          y8.isReady() || (await y8.isReadyResolver());
          const i = t ?? this.getDataSync(e),
            r = [this._fetchAndPrepFromNetwork(i, e, n)];
          return n?.timeoutMs && r.push(new Promise(s => setTimeout(s, n.timeoutMs)).then(() => (r2.debug("Fetching latest value timed out"), null))), await Promise.race(r);
        }
        async _prefetchDataImpl(t, e) {
          const n = t && Qei(t, this._options),
            i = this._getCacheKey(n),
            r = await this._getDataAsyncImpl(null, n, e);
          r && this._inMemoryCache.add(i, {
            ...r,
            source: "Prefetch"
          });
        }
        async _fetchAndPrepFromNetwork(t, e, n) {
          const i = t?.data ?? null,
            r = t != null && this._isCachedResultValidFor204(t, e),
            s = await this._fetchFromNetwork(i, e, n, r);
          if (!s) return r2.debug("No response returned for latest value"), null;
          const o = b9t(s, "has_updates", "Response"),
            a = this._getSdkKey(),
            l = m$e.get(a);
          let c = null;
          if (o?.has_updates === !0) c = h3o("Network", s, l, e);else if (i && o?.has_updates === !1) c = h3o("NetworkNotModified", i, l, e);else return null;
          const u = this._getCacheKey(e);
          return this._inMemoryCache.add(u, c), this._writeToCache(u, c), c;
        }
        _getSdkKey() {
          return this._sdkKey != null ? this._sdkKey : (r2.error(`${this._adapterName} is not attached to a Client`), "");
        }
        _loadFromCache(t) {
          const e = y8.getItem?.(t);
          if (e == null) return null;
          const n = b9t(e, "source", "Cached Result");
          return n ? {
            ...n,
            source: "Cache"
          } : null;
        }
        _writeToCache(t, e) {
          y8.setItem(t, JSON.stringify(e)), this._runLocalStorageCacheEviction(t);
        }
        _runLocalStorageCacheEviction(t) {
          const e = Kei(this._lastModifiedStoreKey) ?? {};
          e[t] = Date.now();
          const n = ovd(e, p3o);
          n && (delete e[n], y8.removeItem(n)), o1r(this._lastModifiedStoreKey, e);
        }
      }, lvd = class {
        constructor() {
          this._data = {};
        }
        get(t, e) {
          const n = this._data[t],
            i = n?.stableID,
            r = e?.customIDs?.stableID;
          return r && i && r !== i ? (r2.warn("'StatsigUser.customIDs.stableID' mismatch"), null) : n;
        }
        add(t, e) {
          const n = ovd(this._data, p3o - 1);
          n && delete this._data[n], this._data[t] = e;
        }
        merge(t) {
          this._data = {
            ...this._data,
            ...t
          };
        }
      };
    }
  }),
  VQy = L({
    "DownloadConfigSpecsResponse.js"() {
      "use strict";

      E();
    }
  }),
  m3o,
  _1r,
  Zei,
  f3o = L({
    "SDKType.js"() {
      "use strict";

      E(), m3o = {}, Zei = {
        _get: t => (m3o[t] ?? "js-mono") + (_1r ?? ""),
        _setClientType(t, e) {
          m3o[t] = e;
        },
        _setBindingType(t) {
          (!_1r || _1r === "-react") && (_1r = "-" + t);
        }
      };
    }
  });
function cvd(t) {
  return t instanceof Error ? t : typeof t == "string" ? new Error(t) : new Error("An unknown error occurred.");
}
function uvd(t) {
  const e = new Error(t.message);
  return e.name = t.name, e.stack = t.stack, e;
}
function KQy(t) {
  try {
    return JSON.stringify(t);
  } catch {
    return g3o;
  }
}
function YQy(t) {
  const e = new Set();
  let n = Object.getPrototypeOf(t);
  for (; n && n !== Object.prototype;) Object.getOwnPropertyNames(n).filter(i => typeof n?.[i] == "function").forEach(i => e.add(i)), n = Object.getPrototypeOf(n);
  return Array.from(e);
}
function XQy(t) {
  if (!t) return {};
  const e = {};
  return Object.entries(t).forEach(([n, i]) => {
    switch (typeof i) {
      case "number":
      case "bigint":
      case "boolean":
        e[String(n)] = i;
        break;
      case "string":
        i.length < 50 ? e[String(n)] = i : e[String(n)] = "set";
        break;
      case "object":
        n === "environment" ? e.environment = i : n === "networkConfig" ? e.networkConfig = i : e[String(n)] = i != null ? "set" : "unset";
        break;
      default:
    }
  }), e;
}
var dvd,
  g3o,
  hvd,
  pvd = L({
    "ErrorBoundary.js"() {
      "use strict";

      E(), Bde(), f3o(), m1r(), dvd = "https://statsigapi.net/v1/sdk_exception", g3o = "[Statsig] UnknownError", hvd = class {
        constructor(t, e, n, i) {
          this._sdkKey = t, this._options = e, this._emitter = n, this._lastSeenError = i, this._seen = new Set();
        }
        wrap(t) {
          try {
            const e = t;
            YQy(e).forEach(n => {
              const i = e[n];
              "$EB" in i || (e[n] = (...r) => this._capture(n, () => i.apply(t, r)), e[n].$EB = !0);
            });
          } catch (e) {
            this._onError("eb:wrap", e);
          }
        }
        logError(t, e) {
          this._onError(t, e);
        }
        getLastSeenErrorAndReset() {
          const t = this._lastSeenError;
          return this._lastSeenError = void 0, t ?? null;
        }
        attachErrorIfNoneExists(t) {
          this._lastSeenError || (this._lastSeenError = uvd(cvd(t)));
        }
        _capture(t, e) {
          try {
            const n = e();
            return n && n instanceof Promise ? n.catch(i => this._onError(t, i)) : n;
          } catch (n) {
            return this._onError(t, n), null;
          }
        }
        _onError(t, e) {
          try {
            r2.warn(`Caught error in ${t}`, {
              error: e
            }), (async () => {
              const i = e || Error(g3o),
                r = i instanceof Error,
                s = r ? i.name : "No Name";
              if (this._lastSeenError = uvd(cvd(i)), this._seen.has(s)) return;
              if (this._seen.add(s), this._options?.networkConfig?.preventAllNetworkTraffic) {
                this._emitter?.({
                  name: "error",
                  error: e,
                  tag: t
                });
                return;
              }
              const o = Zei._get(this._sdkKey),
                a = l3o.get(),
                l = r ? i.stack : KQy(i),
                c = {
                  tag: t,
                  exception: s,
                  info: l,
                  statsigOptions: XQy(this._options),
                  ...a,
                  sdkType: o
                };
              await (this._options?.networkConfig?.networkOverrideFunc ?? fetch)(dvd, {
                method: "POST",
                headers: {
                  "STATSIG-API-KEY": this._sdkKey,
                  "STATSIG-SDK-TYPE": String(o),
                  "STATSIG-SDK-VERSION": String(a.sdkVersion),
                  "Content-Type": "application/json"
                },
                body: JSON.stringify(c)
              }), this._emitter?.({
                name: "error",
                error: e,
                tag: t
              });
            })().then(() => {}).catch(() => {});
          } catch {}
        }
      };
    }
  }),
  QQy = L({
    "EvaluationOptions.js"() {
      "use strict";

      E();
    }
  }),
  ZQy = L({
    "EvaluationTypes.js"() {
      "use strict";

      E();
    }
  }),
  JQy = L({
    "InitializeResponse.js"() {
      "use strict";

      E();
    }
  });
function eZy(t, e, n) {
  let i = `${t}|${e}`;
  if (!n) return i;
  for (const r of Object.keys(n)) {
    if (fvd.has(r)) return;
    mvd.has(r) ? i += `|${r}=true` : i += `|${r}=${n[r]}`;
  }
  return i;
}
var y9t,
  mvd,
  fvd,
  gvd = L({
    "MemoKey.js"() {
      "use strict";

      E(), y9t = {
        _gate: "g",
        _dynamicConfig: "c",
        _experiment: "e",
        _configList: "cl",
        _layer: "l",
        _paramStore: "p"
      }, mvd = new Set([]), fvd = new Set(["userPersistedValues"]);
    }
  });
async function tZy(t) {
  const e = await t(_vd, {
    method: "POST",
    headers: {
      "Content-Type": "application/dns-message",
      Accept: "application/dns-message"
    },
    body: vvd
  });
  if (!e.ok) {
    const r = new Error("Failed to fetch TXT records from DNS");
    throw r.name = "DnsTxtFetchError", r;
  }
  const n = await e.arrayBuffer(),
    i = new Uint8Array(n);
  return nZy(i);
}
function nZy(t) {
  const e = t.findIndex((i, r) => r < yvd && String.fromCharCode(i) === "=" && bvd.includes(String.fromCharCode(t[r - 1])));
  if (e === -1) {
    const i = new Error("Failed to parse TXT records from DNS");
    throw i.name = "DnsTxtParseError", i;
  }
  let n = "";
  for (let i = e - 1; i < t.length; i++) n += String.fromCharCode(t[i]);
  return n.split(",");
}
var vvd,
  _vd,
  bvd,
  yvd,
  iZy = L({
    "DnsTxtQuery.js"() {
      "use strict";

      E(), vvd = new Uint8Array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 13, 102, 101, 97, 116, 117, 114, 101, 97, 115, 115, 101, 116, 115, 3, 111, 114, 103, 0, 0, 16, 0, 1]), _vd = "https://cloudflare-dns.com/dns-query", bvd = ["i", "e", "d"], yvd = 200;
    }
  });
function rZy(t, e) {
  const n = t?.toLowerCase() ?? "";
  return e || n.includes("uncaught exception") || n.includes("failed to fetch") || n.includes("networkerror when attempting to fetch resource");
}
function Svd(t) {
  return `statsig.network_fallback.${mbt(t)}`;
}
function v3o(t, e) {
  const n = Svd(t);
  if (!e || Object.keys(e).length === 0) {
    y8.removeItem(n);
    return;
  }
  y8.setItem(n, JSON.stringify(e));
}
function sZy(t) {
  const e = Svd(t),
    n = y8.getItem(e);
  if (!n) return null;
  try {
    return JSON.parse(n);
  } catch {
    return r2.error("Failed to parse FallbackInfo"), null;
  }
}
function oZy(t) {
  try {
    return new URL(t).pathname;
  } catch {
    return null;
  }
}
var _3o,
  kvd,
  wvd,
  aZy = L({
    "NetworkFallbackResolver.js"() {
      "use strict";

      E(), iZy(), gmn(), Bde(), gbt(), _3o = 10080 * 60 * 1e3, kvd = 14400 * 1e3, wvd = class {
        constructor(t) {
          this._fallbackInfo = null, this._errorBoundary = null, this._dnsQueryCooldowns = {}, this._networkOverrideFunc = t.networkConfig?.networkOverrideFunc;
        }
        setErrorBoundary(t) {
          this._errorBoundary = t;
        }
        tryBumpExpiryTime(t, e) {
          const n = this._fallbackInfo?.[e.endpoint];
          n && (n.expiryTime = Date.now() + _3o, v3o(t, {
            ...this._fallbackInfo,
            [e.endpoint]: n
          }));
        }
        getActiveFallbackUrl(t, e) {
          if (e.customUrl != null && e.fallbackUrls != null) return null;
          let n = this._fallbackInfo;
          n == null && (n = sZy(t) ?? {}, this._fallbackInfo = n);
          const i = n[e.endpoint];
          return !i || Date.now() > (i.expiryTime ?? 0) || e.getChecksum() !== i.urlConfigChecksum ? (delete n[e.endpoint], this._fallbackInfo = n, v3o(t, this._fallbackInfo), null) : i.url ? i.url : null;
        }
        async tryFetchUpdatedFallbackInfo(t, e, n, i) {
          try {
            if (!rZy(n, i)) return !1;
            const s = e.customUrl == null && e.fallbackUrls == null ? await this._tryFetchFallbackUrlsFromNetwork(e) : e.fallbackUrls,
              o = this._pickNewFallbackUrl(this._fallbackInfo?.[e.endpoint], s);
            return o ? (this._updateFallbackInfoWithNewUrl(t, e, o), !0) : !1;
          } catch (r) {
            return this._errorBoundary?.logError("tryFetchUpdatedFallbackInfo", r), !1;
          }
        }
        _updateFallbackInfoWithNewUrl(t, e, n) {
          const i = {
              urlConfigChecksum: e.getChecksum(),
              url: n,
              expiryTime: Date.now() + _3o,
              previous: []
            },
            r = e.endpoint,
            s = this._fallbackInfo?.[r];
          s && i.previous.push(...s.previous), i.previous.length > 10 && (i.previous = []);
          const o = this._fallbackInfo?.[r]?.url;
          o != null && i.previous.push(o), this._fallbackInfo = {
            ...this._fallbackInfo,
            [r]: i
          }, v3o(t, this._fallbackInfo);
        }
        async _tryFetchFallbackUrlsFromNetwork(t) {
          const e = this._dnsQueryCooldowns[t.endpoint];
          if (e && Date.now() < e) return null;
          this._dnsQueryCooldowns[t.endpoint] = Date.now() + kvd;
          const n = [],
            i = await tZy(this._networkOverrideFunc ?? fetch),
            r = oZy(t.defaultUrl);
          for (const s of i) {
            if (!s.startsWith(t.endpointDnsKey + "=")) continue;
            const o = s.split("=");
            if (o.length > 1) {
              let a = o[1];
              a.endsWith("/") && (a = a.slice(0, -1)), n.push(`https://${a}${r}`);
            }
          }
          return n;
        }
        _pickNewFallbackUrl(t, e) {
          if (e == null) return null;
          const n = new Set(t?.previous ?? []),
            i = t?.url;
          let r = null;
          for (const s of e) {
            const o = s.endsWith("/") ? s.slice(0, -1) : s;
            if (!n.has(s) && o !== i) {
              r = o;
              break;
            }
          }
          return r;
        }
      };
    }
  }),
  b3o,
  y3o,
  Cvd = L({
    "SDKFlags.js"() {
      "use strict";

      E(), b3o = {}, y3o = {
        setFlags: (t, e) => {
          b3o[t] = e;
        },
        get: (t, e) => b3o[t]?.[e] ?? !1
      };
    }
  });
function lZy(t) {
  let e = mZy(t);
  const n = Date.now();
  return e || (e = {
    sessionID: f1r(),
    startTime: n,
    lastUpdate: n
  }), {
    data: e,
    sdkKey: t
  };
}
function cZy(t, e) {
  const n = Date.now();
  return {
    data: {
      sessionID: t,
      startTime: n,
      lastUpdate: n
    },
    sdkKey: e
  };
}
function uZy(t) {
  const e = Date.now(),
    n = t.data,
    i = t.sdkKey;
  if (dZy(n) || hZy(n)) {
    n.sessionID = f1r(), n.startTime = e;
    const s = __STATSIG__?.instance(i);
    s && s.$emt({
      name: "session_expired"
    });
  }
  n.lastUpdate = e, pZy(n, t.sdkKey), clearTimeout(t.idleTimeoutID), clearTimeout(t.ageTimeoutID);
  const r = e - n.startTime;
  return t.idleTimeoutID = Tvd(i, S3o), t.ageTimeoutID = Tvd(i, k3o - r), t;
}
function Tvd(t, e) {
  return setTimeout(() => {
    const n = hbt()?.instance(t);
    n && n.$emt({
      name: "session_expired"
    });
  }, e);
}
function dZy({
  lastUpdate: t
}) {
  return Date.now() - t > S3o;
}
function hZy({
  startTime: t
}) {
  return Date.now() - t > k3o;
}
function Evd(t) {
  return `statsig.session_id.${Jyr(t)}`;
}
function pZy(t, e) {
  const n = Evd(e);
  try {
    o1r(n, t);
  } catch {
    r2.warn("Failed to save SessionID");
  }
}
function mZy(t) {
  const e = Evd(t);
  return Kei(e);
}
var S3o,
  k3o,
  Jei,
  w3o,
  b1r,
  C3o = L({
    "SessionID.js"() {
      "use strict";

      E(), pbt(), e1r(), Bde(), gbt(), c3o(), S3o = 1800 * 1e3, k3o = 14400 * 1e3, Jei = {}, w3o = {
        get: t => b1r.get(t).data.sessionID
      }, b1r = {
        get: t => {
          Jei[t] == null && (Jei[t] = lZy(t));
          const e = Jei[t];
          return uZy(e);
        },
        overrideInitialSessionID: (t, e) => {
          Jei[e] = cZy(t, e);
        }
      };
    }
  }),
  Ivd,
  xvd = L({
    "StatsigClientEventEmitter.js"() {
      "use strict";

      E(), Ivd = {
        NetworkError: "NetworkError"
      };
    }
  });
function fZy(t, e) {
  if (!t.isCompressable || HDo("no-compress") != null || typeof CompressionStream > "u" || typeof TextEncoder > "u") return !1;
  const n = t.urlConfig.customUrl != null || t.urlConfig.fallbackUrls != null,
    i = y3o.get(t.sdkKey, "enable_log_event_compression") === !0;
  switch (e.logEventCompressionMode) {
    case fbt.Disabled:
      return !1;
    case fbt.Enabled:
      return !(n && !i);
    case fbt.Forced:
      return !0;
    default:
      return !1;
  }
}
function gZy(t, e) {
  return t?.signal.aborted && typeof t.signal.reason == "string" ? t.signal.reason : typeof e == "string" ? e : e instanceof Error ? `${e.name}: ${e.message}` : "Unknown Error";
}
function vZy(t) {
  return t?.signal.aborted && typeof t.signal.reason == "string" && t.signal.reason.includes("Timeout") || !1;
}
function _Zy(t, e) {
  t.urlConfig.endpoint === Dke._initialize && bAe._markInitNetworkReqStart(t.sdkKey, {
    attempt: e
  });
}
function Avd(t, e, n, i, r) {
  t.urlConfig.endpoint === Dke._initialize && bAe._markInitNetworkReqEnd(t.sdkKey, bAe._getDiagnosticsData(e, n, i, r));
}
async function bZy(t) {
  await new Promise(e => setTimeout(e, Math.min(Pvd * (t * t), Mvd)));
}