var O1,
  y2,
  L1,
  U1,
  x1,
  w2,
  $u,
  P_e,
  Ltt = g({
    "span.js"() {
      "use strict";

      p(), R_e(), h5(), O1 = (e => (e[e.UNSPECIFIED = 0] = "UNSPECIFIED", e[e.OK = 1] = "OK", e[e.ERROR = 2] = "ERROR", e))(O1 || {}), L1 = new Array(256);
      for (let e = 0; e < 256; e++) L1[e] = (e < 16 ? "0" : "") + e.toString(16);
      U1 = 4096, x1 = U1 * 2, w2 = "", $u = x1, P_e = class Q5e {
        constructor(t) {
          if (this._attributes = {}, this._inheritableAttributes = {}, this._kind = 1, this._links = [], this._traceFlags = 1, this._ended = !1, this._name = t.name, this._traceId = t.traceId || this._generateTraceId(), this._spanId = t.spanId || this._generateSpanId(), this._parentSpanId = t.parentSpanId, this._kind = t.kind || 1, this._startTime = t.startTime || Date.now(), this._traceFlags = t.traceFlags || 1, this._performanceTraceName = `span/${this._name}/${this._traceId}/${this._spanId}`, t.inheritableAttributes) {
            this._inheritableAttributes = {
              ...t.inheritableAttributes
            };
            for (const [n, r] of Object.entries(this._inheritableAttributes)) this._attributes[n] = r;
          }
          try {
            y2?.mark(this._performanceTraceName, "start");
          } catch {}
          Ptt(this);
        }
        spanContext() {
          return {
            traceId: this._traceId,
            spanId: this._spanId,
            traceFlags: this._traceFlags,
            traceState: this._traceState,
            isRemote: !1
          };
        }
        end(t) {
          if (!this._ended) {
            this._endTime = t || Date.now(), this._ended = !0;
            try {
              this._attachOverlappingSleepSummary();
            } catch {}
            try {
              y2?.mark(this._performanceTraceName, "end"), y2?.measure(this._performanceTraceName);
            } catch {}
            Ntt(this);
          }
        }
        _attachOverlappingSleepSummary() {
          const t = this._endTime;
          if (t === void 0) return;
          const n = CFe();
          if (n === void 0) return;
          const r = n.getEventsInRange(this._startTime, t);
          if (r.length === 0) return;
          let s = 0;
          const i = new Set();
          for (const l of r) {
            const d = Math.max(this._startTime, l.suspendTime),
              u = Math.min(t, l.resumeTime);
            s += Math.max(0, u - d), i.add(l.source);
          }
          const a = Math.max(0, t - this._startTime),
            o = Math.max(0, a - s);
          this._attributes["cursor.os.suspended"] = "true", this._attributes["cursor.os.suspend_count"] = String(r.length), this._attributes["cursor.os.suspended_duration_ms"] = String(s), this._attributes["cursor.os.active_duration_ms"] = String(o), this._attributes["cursor.os.sleep_sources"] = [...i].sort().join(",");
        }
        setAttribute(t, n) {
          return n === void 0 ? delete this._attributes[t] : this._attributes[t] = String(n), b_e(this), this;
        }
        setAttributes(t) {
          for (const [n, r] of Object.entries(t)) this.setAttribute(n, r);
          return this;
        }
        setInheritableAttribute(t, n) {
          const r = String(n);
          return this._attributes[t] = r, this._inheritableAttributes[t] = r, b_e(this), this;
        }
        setStatus(t) {
          return this._status = t, this;
        }
        updateName(t) {
          return this._name = t, this;
        }
        isRecording() {
          return !this._ended;
        }
        addLink(t) {
          return this._links.push(t), this;
        }
        createChild(t, n) {
          return new Q5e({
            name: t,
            traceId: this._traceId,
            parentSpanId: this._spanId,
            kind: n || 1,
            inheritableAttributes: this._inheritableAttributes
          });
        }
        get name() {
          return this._name;
        }
        get traceId() {
          return this._traceId;
        }
        get spanId() {
          return this._spanId;
        }
        get parentSpanId() {
          return this._parentSpanId;
        }
        get startTime() {
          return this._startTime;
        }
        get endTime() {
          return this._endTime;
        }
        get attributes() {
          return {
            ...this._attributes
          };
        }
        get status() {
          return this._status;
        }
        get kind() {
          return this._kind;
        }
        get links() {
          return [...this._links];
        }
        get traceState() {
          return this._traceState;
        }
        get traceFlags() {
          return this._traceFlags;
        }
        get ended() {
          return this._ended;
        }
        _generateTraceId() {
          return M_e(32);
        }
        _generateSpanId() {
          return M_e(16);
        }
        addEvent(t) {
          return this;
        }
        addLinks(t) {
          return this;
        }
        recordException(t, n) {}
      };
    }
  }),
  Utt = g({
    "spanSampling.js"() {
      "use strict";

      p(), Xo();
    }
  }),
  xtt = g({
    "traceIdUtils.js"() {
      "use strict";

      p();
    }
  }),
  Ftt = g({
    "traceparent.js"() {
      "use strict";

      p(), xtt();
    }
  }),
  Wtt = g({
    "spanLifecycle.js"() {
      "use strict";

      p(), le();
    }
  });
function E2() {
  return !On().enabled;
}
function b2(e, t, n) {
  if (e.setAttribute("cursor.eventType", t), !!n) for (const [r, s] of Object.entries(n)) e.setAttribute(r, s === void 0 ? "undefined" : s);
}
function Btt(e, t) {
  if (E2()) return;
  const n = D1(e);
  b2(n, "event", t), n.end(), wf.collect(n);
}
function Gtt(e, t) {
  let n;
  return t ? n = S2(t, e) : n = D1(e), new x_e(n);
}
function N_e(e, t) {
  us(e) || bi.isErrorNoTelemetry(e) || Ts(e, t);
}
var D_e,
  O_e,
  R2,
  L_e,
  U_e,
  x_e,
  F_e = g({
    "tracing.js"() {
      "use strict";

      p(), Ge(), Xo(), ya(), R_e(), Dtt(), Ltt(), Utt(), Ftt(), Wtt(), typeof Symbol.dispose != "symbol" && Object.defineProperty(Symbol, "dispose", {
        value: Symbol("Symbol.dispose")
      }), typeof Symbol.asyncDispose != "symbol" && Object.defineProperty(Symbol, "asyncDispose", {
        value: Symbol("Symbol.asyncDispose")
      }), R2 = "__tracingCtx", L_e = class {
        constructor() {
          this[D_e] = !0;
        }
        spanContext() {}
        setAttribute(e, t) {}
        setInheritableAttribute(e, t) {}
        setError(e) {}
        end() {}
        startSpan(e) {
          return U_e;
        }
        reportEvent(e, t) {}
        reportException(e, t) {}
        [(D_e = R2, Symbol.dispose)]() {}
      }, U_e = new L_e(), x_e = class {
        constructor(e, t = !1) {
          this[O_e] = !0, this._ended = !1, this._doNotReport = !1, this._span = e, this._doNotReport = t;
        }
        end() {
          this._ended || (this._span?.end(), this._doNotReport || wf.collect(this._span), this._ended = !0);
        }
        spanContext() {
          const e = this._span?.spanContext();
          if (e) return {
            traceId: e.traceId,
            spanId: e.spanId,
            traceFlags: e.traceFlags
          };
        }
        setAttribute(e, t) {
          this._span?.setAttribute(e, t);
        }
        setInheritableAttribute(e, t) {
          this._span?.setInheritableAttribute(e, t);
        }
        setError(e) {
          if (!this._span) return;
          let t = "internal_error";
          e instanceof Error ? (t = e.message || t, this._span.setAttribute("error.stack", e.stack ?? ""), this._span.setAttribute("error.type", e.name ?? e.constructor?.name ?? "Error")) : typeof e == "string" ? t = e : e != null && (t = String(e)), this._span.setAttribute("error.message", t), this._span.setStatus({
            code: O1.ERROR,
            message: t
          });
        }
        startSpan(e) {
          return Gtt(e, this._span);
        }
        reportEvent(e, t) {
          if (E2()) return;
          const n = this._span ? S2(this._span, e) : D1(e);
          b2(n, "event", t), n.end(), wf.collect(n);
        }
        reportException(e, t) {
          if (E2()) return;
          const n = this._span ? S2(this._span, "exception") : D1("exception");
          let r = "internal_error",
            s = "",
            i = "Error";
          e instanceof Error ? (r = e.message || r, s = e.stack ?? "", i = e.name ?? e.constructor?.name ?? i) : (r = String(e), i = "StringError"), b2(n, "error", t), n.setAttribute("error.message", r), n.setAttribute("error.stack", s), n.setAttribute("error.type", i), n.setStatus({
            code: O1.ERROR,
            message: r
          }), n.end(), wf.collect(n);
        }
        [(O_e = R2, Symbol.dispose)]() {
          this.end();
        }
      };
    }
  });
import * as W_e from "original-fs";
import { randomUUID as Vtt } from "crypto";
import $tt from "path";
import jtt from "os";
import Htt from "electron";
var ye,
  C2 = g({
    "abstractUpdateService.js"() {
      "use strict";

      p(), le(), Nt(), re(), ot(), Wl(), ze(), Vt(), te(), ht(), ks(), Po(), Mtt(), zn(), j(), pp(), S_e(), F_e(), ye = class extends Y {
        constructor(e, t, n, r, s, i, a) {
          super(), this.lifecycleMainService = e, this.configurationService = t, this.environmentMainService = n, this.requestService = r, this.logService = s, this.productService = i, this.applicationStorageMainService = a, this.outdatedUpdateCheckTimer = this._register(new dc()), this.isCheckingForOutdatedUpdate = !1, this._state = xe.Uninitialized, this._onStateChange = this._register(new N()), this.onStateChange = this._onStateChange.event, e.when(3).finally(() => this.initialize());
        }
        get state() {
          return this._state;
        }
        setState(e) {
          if (this.logService.info("update#setState", e.type), this._state = e, this._onStateChange.fire(e), e.type === "ready") try {
            const t = Date.now(),
              n = this.getUpdateTelemetryContext();
            this.applicationStorageMainService.store(ye.UPDATE_READY_TIME, t, -1, 1), this.applicationStorageMainService.store(ye.UPDATE_IS_BACKGROUND_UPDATE, n.isBackgroundUpdate, -1, 1), this.applicationStorageMainService.store(ye.UPDATE_UPDATE_MODE, n.updateMode, -1, 1), this.applicationStorageMainService.store(ye.UPDATE_UPDATE_MODE_SOURCE, n.updateModeSource, -1, 1), this.storeEvent({
              type: "cursor.update.ready",
              data: {
                updateVersion: e.update.version,
                targetVersionStr: e.update.productVersion || e.update.version,
                currentVersion: this.productService.version,
                ...n
              }
            });
          } catch (t) {
            this.logService.error("update#setState - failed to store update ready time", t);
          } else if (e.type === "idle" || e.type === "checking for updates") try {
            const t = this.applicationStorageMainService.getBoolean(ye.UPDATE_RESTART_MARKER, -1, !1),
              n = this.applicationStorageMainService.getNumber(ye.UPDATE_READY_TIME, -1, 0);
            t && n && Date.now() - n > 2880 * 60 * 1e3 && (this.logService.info("update#setState - cleaning up stale update tracking data"), this.clearUpdateTrackingData());
          } catch (t) {
            this.logService.error("update#setState - failed to clean up stale data", t);
          }
        }
        async initialize() {
          this.removeUpdateFileIfExists(), await this.applicationStorageMainService.whenReady;
          const e = this.checkUpdateRestartResult();
          if (!this.environmentMainService.isBuilt) {
            this.setState(xe.Disabled(0)), this.logService.info("update#ctor - updates are disabled by the environment");
            return;
          }
          if (this.environmentMainService.disableUpdates) {
            this.setState(xe.Disabled(1)), this.logService.info("update#ctor - updates are disabled by the environment");
            return;
          }
          if (!this.productService.updateUrl || !this.productService.commit) {
            this.setState(xe.Disabled(3)), this.logService.info("update#ctor - updates are disabled as there is no update URL");
            return;
          }
          const {
              mode: t,
              source: n
            } = this.resolveUpdateMode(),
            r = n === "policy" ? "the UpdateMode policy" : "user preference",
            s = this.getProductQualityForUpdateMode(t);
          if (!s) {
            this.setState(xe.Disabled(2)), this.logService.info(`update#ctor - updates are disabled by ${r}`);
            return;
          }
          if (this.url = this.buildUpdateUrl(s, !1), !this.url) {
            this.setState(xe.Disabled(4)), this.logService.info("update#ctor - updates are disabled as the update URL is badly formed");
            return;
          }
          this._effectiveReleaseTrack = this.getReleaseTrack();
          let i;
          if (this._register(this.configurationService.onDidChangeConfiguration(a => {
            (a.affectsConfiguration(wT) || a.affectsConfiguration(ET)) && (clearTimeout(i), i = setTimeout(() => {
              this.onReleaseTrackChanged();
            }, 1e3));
          })), this.setState(xe.Idle(this.getUpdateType())), this.registerOutdatedUpdateRecheckTriggers(), e && (this.logService.info("update#ctor - retrying the update that failed to install"), this.checkForUpdates(!1)), t === "manual") {
            this.logService.info(`update#ctor - manual checks only; automatic updates are disabled by ${r}`);
            return;
          }
          t === "start" ? (this.logService.info(`update#ctor - startup checks only; automatic updates are disabled by ${r}`), setTimeout(() => this.checkForUpdates(!1), 30 * 1e3)) : this.scheduleCheckForUpdates(30 * 1e3).then(void 0, a => this.logService.error(a));
        }
        checkUpdateRestartResult() {
          try {
            const e = this.applicationStorageMainService.getBoolean(ye.UPDATE_RESTART_MARKER, -1, !1),
              t = this.applicationStorageMainService.get(ye.UPDATE_TARGET_VERSION, -1, void 0);
            if (e && t) {
              const n = this.applicationStorageMainService.getNumber(ye.UPDATE_QUIT_TIME, -1, 0),
                r = this.applicationStorageMainService.getNumber(ye.UPDATE_READY_TIME, -1, 0),
                s = this.applicationStorageMainService.getBoolean(ye.UPDATE_EXPLICIT_RESTART, -1, !1),
                i = this.applicationStorageMainService.get(ye.UPDATE_INSTALLATION_ID, -1, void 0),
                a = n ? Date.now() - n : void 0,
                o = this.productService.version,
                l = o === t,
                d = this.lifecycleMainService.consumeLastShutdownJoinerTimings();
              let u, m, f;
              if (d) {
                let y = 0;
                for (const b in d) {
                  const I = d[b];
                  y++, (m === void 0 || I > m) && (m = I, u = b);
                }
                f = y;
              }
              const v = this.getStoredUpdateTelemetryContext(),
                T = this.getUpdateSupervisorRestartTelemetry(i),
                S = this.shouldHandleUpdateRestartCompleted() ? this.onUpdateRestartCompleted({
                  installationId: i,
                  targetVersion: t,
                  currentVersion: o,
                  updateSuccess: l,
                  supervisorResult: T
                }) : void 0;
              this.storeEvent({
                type: "cursor.update.restartCompleted",
                data: {
                  restartTime: a ? a / 1e3 : void 0,
                  targetVersion: t,
                  currentVersion: o,
                  updateSuccess: l,
                  ...(i !== void 0 ? {
                    installationId: i
                  } : {}),
                  waitTimeBeforeRestart: r && n ? (n - r) / 1e3 : void 0,
                  isExplicitRestart: s,
                  shutdownJoinerCount: f,
                  slowestShutdownJoinerId: u,
                  slowestShutdownJoinerMs: m,
                  ...T,
                  shipItCacheResetAt: S?.shipItCacheResetAt,
                  ...v
                }
              });
              const k = this.getPostRestartUpdateSnapshot();
              if (k && this.storeEvent({
                type: "cursor.update.win32.postRestartSnapshot",
                data: {
                  targetVersion: t,
                  currentVersion: o,
                  ...k,
                  ...v,
                  ...(i !== void 0 ? {
                    installationId: i
                  } : {})
                }
              }), this.reportRestartDiagnostics({
                restartTimeSeconds: a ? a / 1e3 : void 0,
                targetVersion: t,
                currentVersion: o,
                updateSuccess: l,
                quitTime: n || void 0
              }), !l) try {
                const y = {
                  targetVersion: t,
                  currentVersion: o,
                  quitTime: n || void 0,
                  retrying: S?.retryUpdate
                };
                this.applicationStorageMainService.store(Jge, JSON.stringify(y), -1, 1);
              } catch (y) {
                this.logService.error("update#checkUpdateRestartResult - failed to store install failure flag", y);
              }
              return this.clearUpdateTrackingData(), S?.retryUpdate ?? !1;
            }
          } catch (e) {
            this.logService.error("update#checkUpdateRestartResult - failed to check update restart result", e), this.clearUpdateTrackingData();
          }
          return !1;
        }
        clearUpdateTrackingData() {
          this.applicationStorageMainService.remove(ye.UPDATE_RESTART_MARKER, -1), this.applicationStorageMainService.remove(ye.UPDATE_TARGET_VERSION, -1), this.applicationStorageMainService.remove(ye.UPDATE_READY_TIME, -1), this.applicationStorageMainService.remove(ye.UPDATE_QUIT_TIME, -1), this.applicationStorageMainService.remove(ye.UPDATE_EXPLICIT_RESTART, -1), this.applicationStorageMainService.remove(ye.UPDATE_INSTALLATION_ID, -1), this.applicationStorageMainService.remove(ye.UPDATE_IS_BACKGROUND_UPDATE, -1), this.applicationStorageMainService.remove(ye.UPDATE_UPDATE_MODE, -1), this.applicationStorageMainService.remove(ye.UPDATE_UPDATE_MODE_SOURCE, -1);
        }
        clearVetoedUpdateMarkers() {
          this.applicationStorageMainService.remove(ye.UPDATE_RESTART_MARKER, -1), this.applicationStorageMainService.remove(ye.UPDATE_TARGET_VERSION, -1), this.applicationStorageMainService.remove(ye.UPDATE_QUIT_TIME, -1), this.applicationStorageMainService.remove(ye.UPDATE_EXPLICIT_RESTART, -1), this.applicationStorageMainService.remove(ye.UPDATE_INSTALLATION_ID, -1);
        }
        removeTrailingInstallationStartedEvent() {
          try {
            const e = this.applicationStorageMainService.get(dl, -1, "[]"),
              t = JSON.parse(e);
            t.length > 0 && t[t.length - 1].type === "cursor.update.installationStarted" && (t.pop(), this.applicationStorageMainService.store(dl, JSON.stringify(t), -1, 1));
          } catch (e) {
            this.logService.error("update#removeTrailingInstallationStartedEvent - failed", e);
          }
        }
        onReleaseTrackChanged() {
          const e = this.getReleaseTrack();
          this._effectiveReleaseTrack !== e && (this._effectiveReleaseTrack = e, this.logService.info("update#ctor - release track changed", e), this.checkForUpdates(!0));
        }
        buildUpdateUrl(e, t) {
          const n = this.buildUpdateFeedUrl(e, t);
          if (n) {
            try {
              if (this.configurationService.getValue("_update.prss")) {
                const r = new URL(n);
                return r.searchParams.set("prss", "true"), r.toString();
              }
            } catch (r) {
              this.logService.error("Failed to add update URL params", r);
            }
            return n;
          }
        }
        getProductQuality() {
          try {
            const e = this.getUpdateMode();
            return this.getProductQualityForUpdateMode(e);
          } catch (e) {
            this.logService.error("Failed to get product quality", e);
          }
        }
        getUpdateMode() {
          return this.resolveUpdateMode().mode;
        }
        resolveUpdateMode() {
          return this.productService.applicationName === "cursor-alpha" ? {
            mode: "silentlyApplyOnQuit",
            source: "product"
          } : Att(this.configurationService);
        }
        getProductQualityForUpdateMode(e) {
          return e === "none" ? void 0 : this.productService.quality;
        }
        scheduleCheckForUpdates(e = 3600 * 1e3) {
          const t = e * .1 * (Math.random() * 2 - 1),
            n = Math.round(e + t);
          return Rn(n).then(() => this.checkForUpdates(!1)).then(() => this.scheduleCheckForUpdates(3600 * 1e3));
        }
        scheduleCheckForOutdatedUpdate(e = ye.OUTDATED_UPDATE_CHECK_INTERVAL_MS) {
          this.outdatedUpdateCheckTimer.cancelAndSet(() => {
            this.checkForOutdatedUpdate().catch(t => this.logService.error("update#scheduleCheckForOutdatedUpdates received error", t));
          }, e);
        }
        registerOutdatedUpdateRecheckTriggers() {
          const e = Htt.powerMonitor,
            t = () => this.recheckOutdatedUpdateOnResume("resume"),
            n = () => this.recheckOutdatedUpdateOnResume("unlock-screen");
          e.on("resume", t), e.on("unlock-screen", n), this._register(ge(() => {
            e.removeListener("resume", t), e.removeListener("unlock-screen", n);
          }));
        }
        recheckOutdatedUpdateOnResume(e) {
          this.state.type === "ready" && (this.logService.info("update#recheckOutdatedUpdateOnResume - re-checking pending update freshness", e), this.checkForOutdatedUpdate().catch(t => this.logService.error("update#recheckOutdatedUpdateOnResume received error", t)));
        }
        async checkForOutdatedUpdate() {
          const e = this.getPendingUpdateVersionIfAbortable();
          if (!e) {
            this.state.type !== "idle" && this.scheduleCheckForOutdatedUpdate();
            return;
          }
          if (!this.isCheckingForOutdatedUpdate) {
            this.isCheckingForOutdatedUpdate = !0;
            try {
              this.checkForUpdatedReleaseTrack();
              const t = this.getOutdatedUpdateCheckURL();
              if (t) {
                this.logService.debug("update#checkForOutdatedUpdate - checking for outdated update", e);
                let n;
                if (this.shouldSendAuthHeaders() ? n = await this.requestService.request({
                  url: t,
                  headers: this.getUpdateRequestHeaders()
                }, Ae.None) : n = await this.requestService.request({
                  url: t
                }, Ae.None), $d(n)) {
                  const r = await this.getOutdatedUpdateCheckResponseVersion(n);
                  if (r !== e && this.getPendingUpdateVersionIfAbortable() === e) {
                    this.logService.info("update#checkForOutdatedUpdate - found outdated update", e, r), this.invalidateUpdate(e, r), r && this.doCheckForUpdates(!1);
                    return;
                  }
                } else this.logService.warn("update#checkForOutdatedUpdate - error status code when checking for outdated update", n.res.statusCode);
              }
            } catch (t) {
              this.logService.error("update#checkForOutdatedUpdate - failed to check for outdated update", t);
            } finally {
              this.isCheckingForOutdatedUpdate = !1;
            }
            this.state.type !== "idle" && this.scheduleCheckForOutdatedUpdate();
          }
        }
        async fetchServerRequestedUpdateVersion(e) {
          const t = this.getOutdatedUpdateCheckURL();
          if (!t) return;
          let n;
          if (this.shouldSendAuthHeaders() ? n = await this.requestService.request({
            url: t,
            headers: this.getUpdateRequestHeaders()
          }, e) : n = await this.requestService.request({
            url: t
          }, e), !$d(n)) {
            this.logService.warn("update#fetchServerRequestedUpdateVersion - error status code", n.res.statusCode);
            return;
          }
          return this.getOutdatedUpdateCheckResponseVersion(n);
        }
        async abortBeforeReadyIfOutdated(e) {
          const t = new pr(),
            n = Wn(() => t.cancel(), ye.OUTDATED_UPDATE_PRE_READY_CHECK_TIMEOUT_MS);
          try {
            this.checkForUpdatedReleaseTrack();
            const r = await this.fetchServerRequestedUpdateVersion(t.token);
            if (r && r !== e) return this.logService.info("update#abortBeforeReadyIfOutdated - newer build available before Ready, restarting download", e, r), this.invalidateUpdate(e, r), this.doCheckForUpdates(!1), !0;
          } catch (r) {
            this.logService.error("update#abortBeforeReadyIfOutdated - pre-Ready check failed, surfacing downloaded update", r);
          } finally {
            n.dispose(), t.dispose();
          }
          return !1;
        }
        async checkForUpdates(e) {
          this.logService.trace("update#checkForUpdates, state = ", this.state.type), this.state.type === "idle" && (this.checkForUpdatedReleaseTrack(), this.doCheckForUpdates(e));
        }
        checkForUpdatedReleaseTrack() {
          const e = this.getReleaseTrack();
          if (this.url && !this.url.includes(e) && this.productService.updateUrl) {
            const t = this.getProductQuality();
            if (t) {
              let n = this.buildUpdateUrl(t, !1);
              if (n) {
                const r = new URL(n);
                r.searchParams.set("trackChanged", "1"), n = r.toString(), this.logService.info("update#checkForUpdates - updating to release track", e, n), this.url = n;
              }
            }
          } else if (this.url && this.url.includes("trackChanged=1")) {
            const t = new URL(this.url);
            t.searchParams.delete("trackChanged"), this.url = t.toString(), this.logService.info("update#checkForUpdates - removing trackChanged param");
          }
        }
        async downloadUpdate() {
          this.logService.trace("update#downloadUpdate, state = ", this.state.type), this.state.type === "available for download" && (await this.doDownloadUpdate(this.state));
        }
        async doDownloadUpdate(e) {}
        async applyUpdate() {
          this.logService.trace("update#applyUpdate, state = ", this.state.type), this.state.type === "downloaded" && (await this.doApplyUpdate());
        }
        async doApplyUpdate() {}
        prepareUpdateInstallation(e) {
          try {
            if (this.state.type === "ready" && this.state.update) {
              const t = this.applicationStorageMainService.getBoolean(ye.UPDATE_EXPLICIT_RESTART, -1, !1),
                n = this.applicationStorageMainService.get(ye.UPDATE_INSTALLATION_ID, -1, void 0),
                r = t || e,
                s = Date.now(),
                i = n ?? Vtt(),
                a = this.state.update.productVersion || this.state.update.version;
              this.applicationStorageMainService.store(ye.UPDATE_RESTART_MARKER, !0, -1, 1), this.applicationStorageMainService.store(ye.UPDATE_TARGET_VERSION, a, -1, 1), this.applicationStorageMainService.store(ye.UPDATE_QUIT_TIME, s, -1, 1), this.applicationStorageMainService.store(ye.UPDATE_EXPLICIT_RESTART, r, -1, 1), this.applicationStorageMainService.store(ye.UPDATE_INSTALLATION_ID, i, -1, 1), (!t || e) && this.storeEvent({
                type: "cursor.update.installationStarted",
                data: {
                  installationId: i,
                  updateVersion: this.state.update.version,
                  previousVersion: this.productService.version,
                  isExplicitRestart: r,
                  ...this.getStoredUpdateTelemetryContext()
                }
              });
            }
          } catch (t) {
            this.logService.error("update#prepareUpdateInstallation - failed to store update restart markers", t);
          }
        }
        markUpdateInstallation() {
          this.prepareUpdateInstallation(!1);
        }
        getPendingUpdateInstallationInfo() {
          if (this.state.type !== "ready") return;
          const e = this.applicationStorageMainService.get(ye.UPDATE_INSTALLATION_ID, -1, void 0),
            t = this.applicationStorageMainService.get(ye.UPDATE_TARGET_VERSION, -1, void 0);
          if (!(!e || !t)) return {
            installationId: e,
            targetVersion: t
          };
        }
        quitAndInstall() {
          if (this.logService.trace("update#quitAndInstall, state = ", this.state.type), this.state.type !== "ready") return Promise.resolve(void 0);
          this.prepareUpdateInstallation(!0);
          try {
            this.prepareForQuitAndInstall();
          } catch (e) {
            this.logService.warn("update#prepareForQuitAndInstall - failed", e), this.clearPreparedQuitAndInstall();
          }
          return this.logService.trace("update#quitAndInstall(): before lifecycle quit()"), this.lifecycleMainService.quit(!0).then(e => {
            if (this.logService.trace(`update#quitAndInstall(): after lifecycle quit() with veto: ${e}`), e) {
              this.clearPreparedQuitAndInstall(), this.clearVetoedUpdateMarkers(), this.removeTrailingInstallationStartedEvent();
              return;
            }
            this.logService.trace("update#quitAndInstall(): running raw#quitAndInstall()"), this.doQuitAndInstall();
          }), Promise.resolve(void 0);
        }
        async isLatestVersion() {
          if (!this.url) return;
          if (this.getUpdateMode() === "none") return !1;
          for (const t of [this.url]) if (t) try {
            const n = await this.requestService.request({
              url: t,
              headers: {
                "User-Agent": `${this.productService.nameShort}/${this.productService.version}`
              }
            }, Ae.None);
            if (!$d(n)) throw new Error("Server returned " + n.res.statusCode);
            return n.res.statusCode === 204;
          } catch (n) {
            this.logService.error("update#isLatestVersion(): failed to check for updates"), this.logService.error(n);
            return;
          }
        }
        async _applySpecificUpdate(e) {}
        async _setUpdateBaseUrl(e) {
          if (this.logService.info("update#_setUpdateBaseUrl -", e), !this.url || !this.productService.updateUrl) {
            this.logService.warn("update#_setUpdateBaseUrl - no current URL to override");
            return;
          }
          this._updateBaseUrlOverride = e, this.url = this.url.replace(this.productService.updateUrl, e), this.logService.info("update#_setUpdateBaseUrl - new URL:", this.url);
        }
        getUpdateType() {
          return 1;
        }
        getUpdateRequestHeaders() {
          try {
            const e = this.shouldSendAuthHeaders() ? this.applicationStorageMainService.get("cursorAuth/accessToken", -1) : void 0,
              t = this.productService.commit ?? this.productService.devCommit;
            return {
              ...(e ? {
                Authorization: `Bearer ${e}`
              } : {}),
              ...(t ? {
                "X-Cursor-Commit": t
              } : {}),
              ...(this.productService.version ? {
                "X-Cursor-Version": this.productService.version
              } : {})
            };
          } catch (e) {
            return this.logService.error("Failed to get update request headers", e), {};
          }
        }
        doQuitAndInstall() {}
        prepareForQuitAndInstall() {}
        clearPreparedQuitAndInstall() {}
        getPostRestartUpdateSnapshot() {}
        reportRestartDiagnostics(e) {}
        getUpdateSupervisorRestartTelemetry(e) {}
        onUpdateRestartCompleted(e) {}
        shouldHandleUpdateRestartCompleted() {
          return this.isUpdateSupervisorEnabled();
        }
        isUpdateSupervisorEnabled() {
          return this.applicationStorageMainService.getBoolean(v2, -1, !1);
        }
        getUpdateTelemetryContext() {
          const {
            mode: e,
            source: t
          } = this.resolveUpdateMode();
          return {
            isBackgroundUpdate: !!this.configurationService.getValue("update.enableWindowsBackgroundUpdates"),
            updateMode: e,
            updateModeSource: t
          };
        }
        getStoredUpdateTelemetryContext() {
          const e = Itt(this.applicationStorageMainService.get(ye.UPDATE_UPDATE_MODE, -1), this.applicationStorageMainService.get(ye.UPDATE_UPDATE_MODE_SOURCE, -1)),
            {
              mode: t,
              source: n
            } = e ?? this.resolveUpdateMode();
          return {
            isBackgroundUpdate: this.applicationStorageMainService.getBoolean(ye.UPDATE_IS_BACKGROUND_UPDATE, -1, !!this.configurationService.getValue("update.enableWindowsBackgroundUpdates")),
            updateMode: t,
            updateModeSource: n
          };
        }
        reportUpdateEventImmediate(e) {
          try {
            Btt(e.type, Object.fromEntries(Object.entries(e.data).map(([t, n]) => [`cursor.update.${t}`, n])));
          } catch (t) {
            this.logService.warn("update#reportUpdateEventImmediate - failed to report event", t);
          }
        }
        createUpdateURL(e, t, n, r = !1) {
          const s = this._updateBaseUrlOverride ?? n.updateUrl,
            i = ti.localMode ? "cursor-local" : n.nameShort.replace(/ /g, "-").toLowerCase(),
            a = this.getReleaseTrack(),
            o = `${s}/api/update/${e}/${i}/${n.version}/${this.machineId}/${a}`;
          return this.logService.info("updateURL", o), o;
        }
        getOutdatedUpdateCheckURL() {
          if (!this.url) return;
          const e = new URL(this.url);
          return e.searchParams.set("isOutdatedCheck", "1"), e.toString();
        }
        getReinstallUpdateCheckURL() {
          if (!this.url) return;
          const e = new URL(this.url);
          return e.searchParams.set("forceUpdate", "1"), e.toString();
        }
        isReinstallUpdateCheckURL(e) {
          return e ? new URL(e).searchParams.get("forceUpdate") === "1" : !1;
        }
        getReleaseTrack() {
          if (this.productService.applicationName === "cursor-alpha") return "stable";
          try {
            return yT(this.configurationService);
          } catch (e) {
            this.logService.warn("could not fetch release track - using default", e);
          }
          return "stable";
        }
        removeUpdateFileIfExists() {
          try {
            W_e.existsSync(this.updateFileLocation()) && W_e.unlinkSync(this.updateFileLocation());
          } catch (e) {
            this.logService.error("Failed to check for legacy shouldUpdate file", e);
          }
        }
        updateFileLocation() {
          const e = this.productService.dataFolderName ?? ".cursor";
          return $tt.join(jtt.homedir(), e, "shouldUpdate");
        }
        storeEvent(e) {
          const t = this.applicationStorageMainService.get(dl, -1, "[]"),
            n = JSON.parse(t);
          for (; n.length > 30;) n.shift();
          n.push(e.recordedAtUnixMs === void 0 ? {
            ...e,
            recordedAtUnixMs: Date.now()
          } : e), this.applicationStorageMainService.store(dl, JSON.stringify(n), -1, 1);
        }
      }, ye.UPDATE_RESTART_MARKER = "cursor.update.restartMarker", ye.UPDATE_TARGET_VERSION = "cursor.update.targetVersion", ye.UPDATE_READY_TIME = "cursor.update.readyTime", ye.UPDATE_QUIT_TIME = "cursor.update.quitTime", ye.UPDATE_EXPLICIT_RESTART = "cursor.update.explicitRestart", ye.UPDATE_INSTALLATION_ID = "cursor.update.installationId", ye.UPDATE_IS_BACKGROUND_UPDATE = "cursor.update.isBackgroundUpdate", ye.UPDATE_UPDATE_MODE = "cursor.update.updateMode", ye.UPDATE_UPDATE_MODE_SOURCE = "cursor.update.updateModeSource", ye.OUTDATED_UPDATE_PRE_READY_CHECK_TIMEOUT_MS = 10 * 1e3, ye.OUTDATED_UPDATE_CHECK_INTERVAL_MS = 300 * 1e3, ye = W([w(0, ft), w(1, lt), w(2, je), w(3, mi), w(4, Z), w(5, Qe), w(6, vn)], ye);
    }
  });