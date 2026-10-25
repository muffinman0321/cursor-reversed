var _Vt,
  TYi,
  Xfo,
  EYi,
  DTe,
  lB,
  dnt = W({
    "StorageProvider.js"() {
      "use strict";

      I(), Rte(), JCt(), _Vt = {}, TYi = {
        isReady: () => !0,
        isReadyResolver: () => null,
        getProviderName: () => "InMemory",
        getItem: e => _Vt[e] ? _Vt[e] : null,
        setItem: (e, t) => {
          _Vt[e] = t;
        },
        removeItem: e => {
          delete _Vt[e];
        },
        getAllKeys: () => Object.keys(_Vt)
      }, Xfo = null;
      try {
        const e = QCt();
        e && e.localStorage && typeof e.localStorage.getItem == "function" && (Xfo = {
          isReady: () => !0,
          isReadyResolver: () => null,
          getProviderName: () => "LocalStorage",
          getItem: t => e.localStorage.getItem(t),
          setItem: (t, n) => e.localStorage.setItem(t, n),
          removeItem: t => e.localStorage.removeItem(t),
          getAllKeys: () => Object.keys(e.localStorage)
        });
      } catch {
        VE.warn("Failed to setup localStorageProvider.");
      }
      EYi = Xfo ?? TYi, DTe = EYi, lB = {
        isReady: () => DTe.isReady(),
        isReadyResolver: () => DTe.isReadyResolver(),
        getProviderName: () => DTe.getProviderName(),
        getItem: e => Cth(() => DTe.getItem(e)),
        setItem: (e, t) => Cth(() => DTe.setItem(e, t)),
        removeItem: e => DTe.removeItem(e),
        getAllKeys: () => DTe.getAllKeys(),
        _setProvider: e => {
          EYi = e, DTe = e;
        },
        _setDisabled: e => {
          e ? DTe = TYi : DTe = EYi;
        }
      };
    }
  }),
  Tth,
  Zfo,
  Eth = W({
    "UrlConfiguration.js"() {
      "use strict";

      I(), vVt(), bYi(), Tth = {
        [Phe._initialize]: "i",
        [Phe._rgstr]: "e",
        [Phe._download_config_specs]: "d"
      }, Zfo = class {
        constructor(e, t, n, i) {
          this.customUrl = null, this.fallbackUrls = null, this.endpoint = e, this.endpointDnsKey = Tth[e], t && (this.customUrl = t), !t && n && (this.customUrl = n.endsWith("/") ? `${n}${e}` : `${n}/${e}`), i && (this.fallbackUrls = i);
          const r = gth[e];
          this.defaultUrl = `${r}/${e}`;
        }
        getUrl() {
          return this.customUrl ?? this.defaultUrl;
        }
        getChecksum() {
          const e = (this.fallbackUrls ?? []).sort().join(",");
          return lnt(this.customUrl + e);
        }
      };
    }
  }),
  IYi,
  xYi,
  Qfo,
  Jfo,
  AYi,
  c3n,
  Ith,
  l3n,
  evo = W({
    "VisibilityObserving.js"() {
      "use strict";

      I(), JCt(), IYi = "foreground", xYi = "background", Qfo = [], Jfo = IYi, AYi = !1, c3n = () => AYi, Ith = e => {
        Qfo.unshift(e);
      }, l3n = e => {
        e !== Jfo && (Jfo = e, Qfo.forEach(t => t(e)));
      }, SYi("focus", () => {
        AYi = !1, l3n(IYi);
      }), SYi("blur", () => l3n(xYi)), fth("visibilitychange", () => {
        l3n(document.visibilityState === "visible" ? IYi : xYi);
      }), SYi(_th(), () => {
        AYi = !0, l3n(xYi);
      });
    }
  }),
  xth,
  Ath,
  Rth,
  Mth,
  Dth,
  Pth,
  tvo,
  bVt,
  yVt,
  Lth,
  Nth = W({
    "EventLogger.js"() {
      "use strict";

      I(), _Yi(), vVt(), Rte(), bYi(), JCt(), wth(), o3n(), dnt(), Eth(), evo(), xth = 100, Ath = 100, Rth = 1e4, Mth = 1e3, Dth = 6e5, Pth = 500, tvo = 200, bVt = {}, yVt = {
        Startup: "startup",
        GainedFocus: "gained_focus"
      }, Lth = class Yan {
        constructor(t, n, i, r) {
          this._sdkKey = t, this._emitter = n, this._network = i, this._options = r, this._queue = [], this._lastExposureTimeMap = {}, this._lastExposureTimeMapSize = 0, this._nonExposedChecks = {}, this._hasRunQuickFlush = !1, this._creationTime = Date.now(), this._loggingEnabled = r?.loggingEnabled ?? (r?.disableLogging === !0 ? Yfo.disabled : Yfo.browserOnly), r?.loggingEnabled && r.disableLogging !== void 0 && VE.warn("Detected both loggingEnabled and disableLogging options. loggingEnabled takes precedence - please remove disableLogging."), this._maxQueueSize = r?.loggingBufferMaxSize ?? xth;
          const s = r?.networkConfig;
          this._logEventUrlConfig = new Zfo(Phe._rgstr, s?.logEventUrl, s?.api, s?.logEventFallbackUrls);
        }
        static _safeFlushAndForget(t) {
          bVt[t]?.flush().catch(() => {});
        }
        static _safeRetryFailedLogs(t) {
          bVt[t]?._retryFailedLogs(yVt.GainedFocus);
        }
        setLogEventCompressionMode(t) {
          this._network.setLogEventCompressionMode(t);
        }
        setLoggingEnabled(t) {
          this._loggingEnabled = t;
        }
        enqueue(t) {
          this._shouldLogEvent(t) && (this._normalizeAndAppendEvent(t), this._quickFlushIfNeeded(), this._queue.length > this._maxQueueSize && Yan._safeFlushAndForget(this._sdkKey));
        }
        incrementNonExposureCount(t) {
          const n = this._nonExposedChecks[t] ?? 0;
          this._nonExposedChecks[t] = n + 1;
        }
        reset() {
          this.flush().catch(() => {}), this._lastExposureTimeMap = {}, this._lastExposureTimeMapSize = 0;
        }
        start() {
          const t = s3n();
          t && this._options?.loggingEnabled !== "always" || (bVt[this._sdkKey] = this, t || Ith(n => {
            n === "background" ? Yan._safeFlushAndForget(this._sdkKey) : n === "foreground" && Yan._safeRetryFailedLogs(this._sdkKey);
          }), this._retryFailedLogs(yVt.Startup), this._startBackgroundFlushInterval());
        }
        async stop() {
          this._flushIntervalId && (clearInterval(this._flushIntervalId), this._flushIntervalId = null), delete bVt[this._sdkKey], await this.flush();
        }
        async flush() {
          for (this._appendAndResetNonExposedChecks(); this._queue.length > 0;) {
            if (c3n() || (await new Promise(n => setTimeout(n, 0))), c3n()) {
              const n = this._queue;
              this._queue = [], n.length > 0 && (await this._sendEvents(n));
              return;
            }
            const t = this._queue.splice(0, Ath);
            if (t.length === 0) return;
            await this._sendEvents(t);
          }
        }
        _quickFlushIfNeeded() {
          this._hasRunQuickFlush || (this._hasRunQuickFlush = !0, !(Date.now() - this._creationTime > tvo) && setTimeout(() => Yan._safeFlushAndForget(this._sdkKey), tvo));
        }
        _shouldLogEvent(t) {
          if (this._options?.loggingEnabled !== "always" && s3n()) return !1;
          if (!bth(t)) return !0;
          const n = t.user ? t.user : {
              statsigEnvironment: void 0
            },
            i = mth(this._sdkKey, n),
            r = t.metadata ? t.metadata : {},
            s = [t.eventName, i, r.gate, r.config, r.ruleID, r.allocatedExperiment, r.parameterName, String(r.isExplicitParameter), r.reason].join("|"),
            o = this._lastExposureTimeMap[s],
            a = Date.now();
          return o && a - o < Dth ? !1 : (this._lastExposureTimeMapSize > Mth && (this._lastExposureTimeMap = {}, this._lastExposureTimeMapSize = 0), this._lastExposureTimeMap[s] === void 0 && this._lastExposureTimeMapSize++, this._lastExposureTimeMap[s] = a, !0);
        }
        async _sendEvents(t, n = !0) {
          if (this._loggingEnabled === "disabled") return n && this._saveFailedLogsToStorage(t), !1;
          try {
            const r = c3n() && this._network.isBeaconSupported() && this._options?.networkConfig?.networkOverrideFunc == null;
            return this._emitter({
              name: "pre_logs_flushed",
              events: t
            }), (r ? this._sendEventsViaBeacon(t) : await this._sendEventsViaPost(t)).success ? (this._emitter({
              name: "logs_flushed",
              events: t
            }), !0) : (VE.warn("Failed to flush events."), n && this._saveFailedLogsToStorage(t), !1);
          } catch {
            return VE.warn("Failed to flush events."), !1;
          }
        }
        async _sendEventsViaPost(t) {
          const i = (await this._network.post(this._getRequestData(t)))?.code ?? -1;
          return {
            success: i >= 200 && i < 300
          };
        }
        _sendEventsViaBeacon(t) {
          return {
            success: this._network.beacon(this._getRequestData(t))
          };
        }
        _getRequestData(t) {
          return {
            sdkKey: this._sdkKey,
            data: {
              events: t
            },
            urlConfig: this._logEventUrlConfig,
            retries: 3,
            isCompressable: !0,
            params: {
              [u7e.EventCount]: String(t.length)
            },
            credentials: "same-origin"
          };
        }
        _saveFailedLogsToStorage(t) {
          const n = this._getStorageKey();
          try {
            const i = a3n(n);
            for (i && i.length > 0 && (t = i.concat(t)); t.length > Pth;) t.shift();
            CYi(n, t);
          } catch {
            VE.warn("Unable to save failed logs to storage");
          }
        }
        _retryFailedLogs(t) {
          const n = this._getStorageKey();
          (async () => {
            lB.isReady() || (await lB.isReadyResolver());
            const i = a3n(n);
            if (!i) return;
            t === yVt.Startup && lB.removeItem(n), (await this._sendEvents(i, t === yVt.Startup)) && t === yVt.GainedFocus && lB.removeItem(n);
          })().catch(() => {
            VE.warn("Failed to flush stored logs");
          });
        }
        _getStorageKey() {
          return `statsig.failed_logs.${lnt(this._sdkKey)}`;
        }
        _normalizeAndAppendEvent(t) {
          t.user && (t.user = {
            ...t.user
          }, delete t.user.privateAttributes);
          const n = {},
            i = this._getCurrentPageUrl();
          i && (n.statsigMetadata = {
            currentPage: i
          });
          const r = {
            ...t,
            ...n
          };
          VE.debug("Enqueued Event:", r), this._queue.push(r);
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
          if (this._options?.includeCurrentPageUrlWithEvents !== !1) return vth();
        }
        _startBackgroundFlushInterval() {
          const t = this._options?.loggingIntervalMs ?? Rth,
            n = setInterval(() => {
              const i = bVt[this._sdkKey];
              !i || i._flushIntervalId !== n ? clearInterval(n) : Yan._safeFlushAndForget(this._sdkKey);
            }, t);
          this._flushIntervalId = n;
        }
      };
    }
  }),
  RYi,
  MYi,
  nvo,
  DYi = W({
    "StatsigMetadata.js"() {
      "use strict";

      I(), RYi = "3.20.2", MYi = {
        sdkVersion: RYi,
        sdkType: "js-mono"
      }, nvo = {
        get: () => MYi,
        add: e => {
          MYi = {
            ...MYi,
            ...e
          };
        }
      };
    }
  }),
  RZv = W({
    "ClientInterfaces.js"() {
      "use strict";

      I();
    }
  });
function PYi() {
  if (typeof crypto < "u" && typeof crypto.randomUUID == "function") return crypto.randomUUID();
  let e = new Date().getTime(),
    t = typeof performance < "u" && performance.now && performance.now() * 1e3 || 0;
  return `xxxxxxxx-xxxx-4xxx-${"89ab"[Math.floor(Math.random() * 4)]}xxx-xxxxxxxxxxxx`.replace(/[xy]/g, i => {
    let r = Math.random() * 16;
    return e > 0 ? (r = (e + r) % 16 | 0, e = Math.floor(e / 16)) : (r = (t + r) % 16 | 0, t = Math.floor(t / 16)), (i === "x" ? r : r & 7 | 8).toString(16);
  });
}
var ivo = W({
  "UUID.js"() {
    "use strict";

    I();
  }
});
function Oth(e) {
  return `statsig.stable_id.${vYi(e)}`;
}
function rvo(e, t) {
  const n = Oth(t);
  try {
    CYi(n, e);
  } catch {
    VE.warn("Failed to save StableID to storage");
  }
}
function MZv(e) {
  const t = Oth(e);
  return a3n(t);
}
function DZv(e) {
  if (!LYi[e] || yYi() == null) return null;
  const t = document.cookie.split(";");
  for (const n of t) {
    const [i, r] = n.trim().split("=");
    if (i === Bth(e)) return decodeURIComponent(r);
  }
  return null;
}
function Fth(e, t) {
  if (!LYi[t] || !document) return;
  const n = new Date();
  n.setFullYear(n.getFullYear() + 1), document.cookie = `${Bth(t)}=${encodeURIComponent(e)}; expires=${n.toUTCString()}; path=/`;
}
function Bth(e) {
  return `statsig.stable_id.${vYi(e)}`;
}
var SVt,
  LYi,
  svo,
  zLe,
  NYi = W({
    "StableID.js"() {
      "use strict";

      I(), _Yi(), Rte(), JCt(), dnt(), ivo(), SVt = {}, LYi = {}, svo = {}, zLe = {
        cookiesEnabled: !1,
        randomID: Math.random().toString(36),
        get: e => {
          if (svo[e]) return null;
          if (SVt[e] != null) return SVt[e];
          let t = null;
          return t = DZv(e), t != null ? (SVt[e] = t, rvo(t, e), t) : (t = MZv(e), t == null && (t = PYi()), rvo(t, e), Fth(t, e), SVt[e] = t, t);
        },
        setOverride: (e, t) => {
          SVt[t] = e, rvo(e, t), Fth(e, t);
        },
        _setCookiesEnabled: (e, t) => {
          LYi[e] = t;
        },
        _setDisabled: (e, t) => {
          svo[e] = t;
        }
      };
    }
  });
function u3n(e, t, n) {
  try {
    const i = JSON.parse(JSON.stringify(e));
    return t != null && t.environment != null ? i.statsigEnvironment = t.environment : n != null && (i.statsigEnvironment = {
      tier: n
    }), i;
  } catch {
    return VE.error("Failed to JSON.stringify user"), {
      statsigEnvironment: void 0
    };
  }
}
function Uth(e) {
  return e ? Gfo(e) : null;
}
var $th = W({
  "StatsigUser.js"() {
    "use strict";

    I(), vVt(), Rte();
  }
});
function e0t(e, t, n) {
  try {
    const i = JSON.parse(e);
    if (i && typeof i == "object" && t in i) return i;
  } catch {}
  return VE.error(`Failed to parse ${n}`), null;
}
var Hth = W({
  "TypedJsonParse.js"() {
    "use strict";

    I(), Rte();
  }
});
function ovo(e, t, n, i) {
  return {
    source: e,
    data: t,
    receivedAt: Date.now(),
    stableID: n,
    fullUserHash: Uth(i)
  };
}
function Wth(e, t) {
  const n = Object.keys(e);
  return n.length <= t ? null : n.reduce((i, r) => {
    const s = e[i],
      o = e[r];
    return typeof s == "object" && typeof o == "object" ? o.receivedAt < s.receivedAt ? r : i : o < s ? r : i;
  });
}
var avo,
  Gth,
  jth,
  PZv = W({
    "DataAdapterCore.js"() {
      "use strict";

      I(), Rte(), NYi(), $th(), dnt(), Hth(), avo = 10, Gth = class {
        constructor(e, t) {
          this._adapterName = e, this._cacheSuffix = t, this._options = null, this._sdkKey = null, this._lastModifiedStoreKey = `statsig.last_modified_time.${t}`, this._inMemoryCache = new jth();
        }
        attach(e, t, n) {
          this._sdkKey = e, this._options = t;
        }
        getDataSync(e) {
          const t = e && u3n(e, this._options),
            n = this._getCacheKey(t),
            i = this._inMemoryCache.get(n, t);
          if (i && this._getIsCacheValueValid(i)) return i;
          const r = this._loadFromCache(n);
          return r && this._getIsCacheValueValid(r) ? (this._inMemoryCache.add(n, r), this._inMemoryCache.get(n, t)) : null;
        }
        setData(e, t) {
          const n = t && u3n(t, this._options),
            i = this._getCacheKey(n);
          this._inMemoryCache.add(i, ovo("Bootstrap", e, null, n));
        }
        _getIsCacheValueValid(e) {
          return e.stableID == null || e.stableID === zLe.get(this._getSdkKey());
        }
        async _getDataAsyncImpl(e, t, n) {
          lB.isReady() || (await lB.isReadyResolver());
          const i = e ?? this.getDataSync(t),
            r = [this._fetchAndPrepFromNetwork(i, t, n)];
          return n?.timeoutMs && r.push(new Promise(s => setTimeout(s, n.timeoutMs)).then(() => (VE.debug("Fetching latest value timed out"), null))), await Promise.race(r);
        }
        async _prefetchDataImpl(e, t) {
          const n = e && u3n(e, this._options),
            i = this._getCacheKey(n),
            r = await this._getDataAsyncImpl(null, n, t);
          r && this._inMemoryCache.add(i, {
            ...r,
            source: "Prefetch"
          });
        }
        async _fetchAndPrepFromNetwork(e, t, n) {
          const i = e?.data ?? null,
            r = e != null && this._isCachedResultValidFor204(e, t),
            s = await this._fetchFromNetwork(i, t, n, r);
          if (!s) return VE.debug("No response returned for latest value"), null;
          const o = e0t(s, "has_updates", "Response"),
            a = this._getSdkKey(),
            c = zLe.get(a);
          let l = null;
          if (o?.has_updates === !0) l = ovo("Network", s, c, t);else if (i && o?.has_updates === !1) l = ovo("NetworkNotModified", i, c, t);else return null;
          const u = this._getCacheKey(t);
          return this._inMemoryCache.add(u, l), this._writeToCache(u, l), l;
        }
        _getSdkKey() {
          return this._sdkKey != null ? this._sdkKey : (VE.error(`${this._adapterName} is not attached to a Client`), "");
        }
        _loadFromCache(e) {
          const t = lB.getItem?.(e);
          if (t == null) return null;
          const n = e0t(t, "source", "Cached Result");
          return n ? {
            ...n,
            source: "Cache"
          } : null;
        }
        _writeToCache(e, t) {
          lB.setItem(e, JSON.stringify(t)), this._runLocalStorageCacheEviction(e);
        }
        _runLocalStorageCacheEviction(e) {
          const t = a3n(this._lastModifiedStoreKey) ?? {};
          t[e] = Date.now();
          const n = Wth(t, avo);
          n && (delete t[n], lB.removeItem(n)), CYi(this._lastModifiedStoreKey, t);
        }
      }, jth = class {
        constructor() {
          this._data = {};
        }
        get(e, t) {
          const n = this._data[e],
            i = n?.stableID,
            r = t?.customIDs?.stableID;
          return r && i && r !== i ? (VE.warn("'StatsigUser.customIDs.stableID' mismatch"), null) : n;
        }
        add(e, t) {
          const n = Wth(this._data, avo - 1);
          n && delete this._data[n], this._data[e] = t;
        }
        merge(e) {
          this._data = {
            ...this._data,
            ...e
          };
        }
      };
    }
  }),
  LZv = W({
    "DownloadConfigSpecsResponse.js"() {
      "use strict";

      I();
    }
  }),
  cvo,
  OYi,
  d3n,
  lvo = W({
    "SDKType.js"() {
      "use strict";

      I(), cvo = {}, d3n = {
        _get: e => (cvo[e] ?? "js-mono") + (OYi ?? ""),
        _setClientType(e, t) {
          cvo[e] = t;
        },
        _setBindingType(e) {
          (!OYi || OYi === "-react") && (OYi = "-" + e);
        }
      };
    }
  });
function Vth(e) {
  return e instanceof Error ? e : typeof e == "string" ? new Error(e) : new Error("An unknown error occurred.");
}
function qth(e) {
  const t = new Error(e.message);
  return t.name = e.name, t.stack = e.stack, t;
}
function NZv(e) {
  try {
    return JSON.stringify(e);
  } catch {
    return uvo;
  }
}
function OZv(e) {
  const t = new Set();
  let n = Object.getPrototypeOf(e);
  for (; n && n !== Object.prototype;) Object.getOwnPropertyNames(n).filter(i => typeof n?.[i] == "function").forEach(i => t.add(i)), n = Object.getPrototypeOf(n);
  return Array.from(t);
}
function FZv(e) {
  if (!e) return {};
  const t = {};
  return Object.entries(e).forEach(([n, i]) => {
    switch (typeof i) {
      case "number":
      case "bigint":
      case "boolean":
        t[String(n)] = i;
        break;
      case "string":
        i.length < 50 ? t[String(n)] = i : t[String(n)] = "set";
        break;
      case "object":
        n === "environment" ? t.environment = i : n === "networkConfig" ? t.networkConfig = i : t[String(n)] = i != null ? "set" : "unset";
        break;
      default:
    }
  }), t;
}
var zth,
  uvo,
  Kth,
  Yth = W({
    "ErrorBoundary.js"() {
      "use strict";

      I(), Rte(), lvo(), DYi(), zth = "https://statsigapi.net/v1/sdk_exception", uvo = "[Statsig] UnknownError", Kth = class {
        constructor(e, t, n, i) {
          this._sdkKey = e, this._options = t, this._emitter = n, this._lastSeenError = i, this._seen = new Set();
        }
        wrap(e) {
          try {
            const t = e;
            OZv(t).forEach(n => {
              const i = t[n];
              "$EB" in i || (t[n] = (...r) => this._capture(n, () => i.apply(e, r)), t[n].$EB = !0);
            });
          } catch (t) {
            this._onError("eb:wrap", t);
          }
        }
        logError(e, t) {
          this._onError(e, t);
        }
        getLastSeenErrorAndReset() {
          const e = this._lastSeenError;
          return this._lastSeenError = void 0, e ?? null;
        }
        attachErrorIfNoneExists(e) {
          this._lastSeenError || (this._lastSeenError = qth(Vth(e)));
        }
        _capture(e, t) {
          try {
            const n = t();
            return n && n instanceof Promise ? n.catch(i => this._onError(e, i)) : n;
          } catch (n) {
            return this._onError(e, n), null;
          }
        }
        _onError(e, t) {
          try {
            VE.warn(`Caught error in ${e}`, {
              error: t
            }), (async () => {
              const i = t || Error(uvo),
                r = i instanceof Error,
                s = r ? i.name : "No Name";
              if (this._lastSeenError = qth(Vth(i)), this._seen.has(s)) return;
              if (this._seen.add(s), this._options?.networkConfig?.preventAllNetworkTraffic) {
                this._emitter?.({
                  name: "error",
                  error: t,
                  tag: e
                });
                return;
              }
              const o = d3n._get(this._sdkKey),
                a = nvo.get(),
                c = r ? i.stack : NZv(i),
                l = {
                  tag: e,
                  exception: s,
                  info: c,
                  statsigOptions: FZv(this._options),
                  ...a,
                  sdkType: o
                };
              await (this._options?.networkConfig?.networkOverrideFunc ?? fetch)(zth, {
                method: "POST",
                headers: {
                  "STATSIG-API-KEY": this._sdkKey,
                  "STATSIG-SDK-TYPE": String(o),
                  "STATSIG-SDK-VERSION": String(a.sdkVersion),
                  "Content-Type": "application/json"
                },
                body: JSON.stringify(l)
              }), this._emitter?.({
                name: "error",
                error: t,
                tag: e
              });
            })().then(() => {}).catch(() => {});
          } catch {}
        }
      };
    }
  }),
  BZv = W({
    "EvaluationOptions.js"() {
      "use strict";

      I();
    }
  }),
  UZv = W({
    "EvaluationTypes.js"() {
      "use strict";

      I();
    }
  }),
  $Zv = W({
    "InitializeResponse.js"() {
      "use strict";

      I();
    }
  });
function HZv(e, t, n) {
  let i = `${e}|${t}`;
  if (!n) return i;
  for (const r of Object.keys(n)) {
    if (Zth.has(r)) return;
    Xth.has(r) ? i += `|${r}=true` : i += `|${r}=${n[r]}`;
  }
  return i;
}
var t0t,
  Xth,
  Zth,
  Qth = W({
    "MemoKey.js"() {
      "use strict";

      I(), t0t = {
        _gate: "g",
        _dynamicConfig: "c",
        _experiment: "e",
        _configList: "cl",
        _layer: "l",
        _paramStore: "p"
      }, Xth = new Set([]), Zth = new Set(["userPersistedValues"]);
    }
  });
async function WZv(e) {
  const t = await e(enh, {
    method: "POST",
    headers: {
      "Content-Type": "application/dns-message",
      Accept: "application/dns-message"
    },
    body: Jth
  });
  if (!t.ok) {
    const r = new Error("Failed to fetch TXT records from DNS");
    throw r.name = "DnsTxtFetchError", r;
  }
  const n = await t.arrayBuffer(),
    i = new Uint8Array(n);
  return GZv(i);
}
function GZv(e) {
  const t = e.findIndex((i, r) => r < nnh && String.fromCharCode(i) === "=" && tnh.includes(String.fromCharCode(e[r - 1])));
  if (t === -1) {
    const i = new Error("Failed to parse TXT records from DNS");
    throw i.name = "DnsTxtParseError", i;
  }
  let n = "";
  for (let i = t - 1; i < e.length; i++) n += String.fromCharCode(e[i]);
  return n.split(",");
}
var Jth,
  enh,
  tnh,
  nnh,
  jZv = W({
    "DnsTxtQuery.js"() {
      "use strict";

      I(), Jth = new Uint8Array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 13, 102, 101, 97, 116, 117, 114, 101, 97, 115, 115, 101, 116, 115, 3, 111, 114, 103, 0, 0, 16, 0, 1]), enh = "https://cloudflare-dns.com/dns-query", tnh = ["i", "e", "d"], nnh = 200;
    }
  });
function VZv(e, t) {
  const n = e?.toLowerCase() ?? "";
  return t || n.includes("uncaught exception") || n.includes("failed to fetch") || n.includes("networkerror when attempting to fetch resource");
}
function inh(e) {
  return `statsig.network_fallback.${lnt(e)}`;
}
function dvo(e, t) {
  const n = inh(e);
  if (!t || Object.keys(t).length === 0) {
    lB.removeItem(n);
    return;
  }
  lB.setItem(n, JSON.stringify(t));
}
function qZv(e) {
  const t = inh(e),
    n = lB.getItem(t);
  if (!n) return null;
  try {
    return JSON.parse(n);
  } catch {
    return VE.error("Failed to parse FallbackInfo"), null;
  }
}
function zZv(e) {
  try {
    return new URL(e).pathname;
  } catch {
    return null;
  }
}
var hvo,
  rnh,
  snh,
  KZv = W({
    "NetworkFallbackResolver.js"() {
      "use strict";

      I(), jZv(), vVt(), Rte(), dnt(), hvo = 10080 * 60 * 1e3, rnh = 14400 * 1e3, snh = class {
        constructor(e) {
          this._fallbackInfo = null, this._errorBoundary = null, this._dnsQueryCooldowns = {}, this._networkOverrideFunc = e.networkConfig?.networkOverrideFunc;
        }
        setErrorBoundary(e) {
          this._errorBoundary = e;
        }
        tryBumpExpiryTime(e, t) {
          const n = this._fallbackInfo?.[t.endpoint];
          n && (n.expiryTime = Date.now() + hvo, dvo(e, {
            ...this._fallbackInfo,
            [t.endpoint]: n
          }));
        }
        getActiveFallbackUrl(e, t) {
          if (t.customUrl != null && t.fallbackUrls != null) return null;
          let n = this._fallbackInfo;
          n == null && (n = qZv(e) ?? {}, this._fallbackInfo = n);
          const i = n[t.endpoint];
          return !i || Date.now() > (i.expiryTime ?? 0) || t.getChecksum() !== i.urlConfigChecksum ? (delete n[t.endpoint], this._fallbackInfo = n, dvo(e, this._fallbackInfo), null) : i.url ? i.url : null;
        }
        async tryFetchUpdatedFallbackInfo(e, t, n, i) {
          try {
            if (!VZv(n, i)) return !1;
            const s = t.customUrl == null && t.fallbackUrls == null ? await this._tryFetchFallbackUrlsFromNetwork(t) : t.fallbackUrls,
              o = this._pickNewFallbackUrl(this._fallbackInfo?.[t.endpoint], s);
            return o ? (this._updateFallbackInfoWithNewUrl(e, t, o), !0) : !1;
          } catch (r) {
            return this._errorBoundary?.logError("tryFetchUpdatedFallbackInfo", r), !1;
          }
        }
        _updateFallbackInfoWithNewUrl(e, t, n) {
          const i = {
              urlConfigChecksum: t.getChecksum(),
              url: n,
              expiryTime: Date.now() + hvo,
              previous: []
            },
            r = t.endpoint,
            s = this._fallbackInfo?.[r];
          s && i.previous.push(...s.previous), i.previous.length > 10 && (i.previous = []);
          const o = this._fallbackInfo?.[r]?.url;
          o != null && i.previous.push(o), this._fallbackInfo = {
            ...this._fallbackInfo,
            [r]: i
          }, dvo(e, this._fallbackInfo);
        }
        async _tryFetchFallbackUrlsFromNetwork(e) {
          const t = this._dnsQueryCooldowns[e.endpoint];
          if (t && Date.now() < t) return null;
          this._dnsQueryCooldowns[e.endpoint] = Date.now() + rnh;
          const n = [],
            i = await WZv(this._networkOverrideFunc ?? fetch),
            r = zZv(e.defaultUrl);
          for (const s of i) {
            if (!s.startsWith(e.endpointDnsKey + "=")) continue;
            const o = s.split("=");
            if (o.length > 1) {
              let a = o[1];
              a.endsWith("/") && (a = a.slice(0, -1)), n.push(`https://${a}${r}`);
            }
          }
          return n;
        }
        _pickNewFallbackUrl(e, t) {
          if (t == null) return null;
          const n = new Set(e?.previous ?? []),
            i = e?.url;
          let r = null;
          for (const s of t) {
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
  pvo,
  mvo,
  onh = W({
    "SDKFlags.js"() {
      "use strict";

      I(), pvo = {}, mvo = {
        setFlags: (e, t) => {
          pvo[e] = t;
        },
        get: (e, t) => pvo[e]?.[t] ?? !1
      };
    }
  });
function YZv(e) {
  let t = tQv(e);
  const n = Date.now();
  return t || (t = {
    sessionID: PYi(),
    startTime: n,
    lastUpdate: n
  }), {
    data: t,
    sdkKey: e
  };
}
function XZv(e, t) {
  const n = Date.now();
  return {
    data: {
      sessionID: e,
      startTime: n,
      lastUpdate: n
    },
    sdkKey: t
  };
}
function ZZv(e) {
  const t = Date.now(),
    n = e.data,
    i = e.sdkKey;
  if (QZv(n) || JZv(n)) {
    n.sessionID = PYi(), n.startTime = t;
    const s = __STATSIG__?.instance(i);
    s && s.$emt({
      name: "session_expired"
    });
  }
  n.lastUpdate = t, eQv(n, e.sdkKey), clearTimeout(e.idleTimeoutID), clearTimeout(e.ageTimeoutID);
  const r = t - n.startTime;
  return e.idleTimeoutID = anh(i, gvo), e.ageTimeoutID = anh(i, fvo - r), e;
}
function anh(e, t) {
  return setTimeout(() => {
    const n = ant()?.instance(e);
    n && n.$emt({
      name: "session_expired"
    });
  }, t);
}
function QZv({
  lastUpdate: e
}) {
  return Date.now() - e > gvo;
}
function JZv({
  startTime: e
}) {
  return Date.now() - e > fvo;
}
function cnh(e) {
  return `statsig.session_id.${vYi(e)}`;
}
function eQv(e, t) {
  const n = cnh(t);
  try {
    CYi(n, e);
  } catch {
    VE.warn("Failed to save SessionID");
  }
}
function tQv(e) {
  const t = cnh(e);
  return a3n(t);
}
var gvo,
  fvo,
  h3n,
  vvo,
  FYi,
  _vo = W({
    "SessionID.js"() {
      "use strict";

      I(), cnt(), _Yi(), Rte(), dnt(), ivo(), gvo = 1800 * 1e3, fvo = 14400 * 1e3, h3n = {}, vvo = {
        get: e => FYi.get(e).data.sessionID
      }, FYi = {
        get: e => {
          h3n[e] == null && (h3n[e] = YZv(e));
          const t = h3n[e];
          return ZZv(t);
        },
        overrideInitialSessionID: (e, t) => {
          h3n[t] = XZv(e, t);
        }
      };
    }
  }),
  lnh,
  unh = W({
    "StatsigClientEventEmitter.js"() {
      "use strict";

      I(), lnh = {
        NetworkError: "NetworkError"
      };
    }
  });
function nQv(e, t) {
  if (!e.isCompressable || Ofo("no-compress") != null || typeof CompressionStream > "u" || typeof TextEncoder > "u") return !1;
  const n = e.urlConfig.customUrl != null || e.urlConfig.fallbackUrls != null,
    i = mvo.get(e.sdkKey, "enable_log_event_compression") === !0;
  switch (t.logEventCompressionMode) {
    case unt.Disabled:
      return !1;
    case unt.Enabled:
      return !(n && !i);
    case unt.Forced:
      return !0;
    default:
      return !1;
  }
}
function iQv(e, t) {
  return e?.signal.aborted && typeof e.signal.reason == "string" ? e.signal.reason : typeof t == "string" ? t : t instanceof Error ? `${t.name}: ${t.message}` : "Unknown Error";
}
function rQv(e) {
  return e?.signal.aborted && typeof e.signal.reason == "string" && e.signal.reason.includes("Timeout") || !1;
}
function sQv(e, t) {
  e.urlConfig.endpoint === Phe._initialize && Cbe._markInitNetworkReqStart(e.sdkKey, {
    attempt: t
  });
}
function dnh(e, t, n, i, r) {
  e.urlConfig.endpoint === Phe._initialize && Cbe._markInitNetworkReqEnd(e.sdkKey, Cbe._getDiagnosticsData(t, n, i, r));
}
async function oQv(e) {
  await new Promise(t => setTimeout(t, Math.min(pnh * (e * e), mnh)));
}