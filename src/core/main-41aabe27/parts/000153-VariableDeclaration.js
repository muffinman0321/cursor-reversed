var M1,
  e_e,
  dtt = g({
    "rendererPingService.js"() {
      "use strict";

      p(), j(), re(), le(), gr(), ya(), pR(), te(), zn(), gt(), itt(), ctt(), M1 = class extends Y {
        constructor(e, t, n, r) {
          super(), this.windowsMainService = e, this.applicationStorageMainService = t, this.storageMainService = n, this.logService = r, this._config = La, this._active = this._register(new Ot()), this._lastTickAt = 0, this._state = new Map(), this._pongListener = s => this._onPong(s), this.applicationStorageMainService.whenReady.then(() => {
            this._store.isDisposed || (this._reconfigure(), this._register(this.storageMainService.applicationStorage.onDidChangeStorage(s => {
              s.key === c2 && this._reconfigure();
            })));
          }).catch(s => this.logService.warn("[RendererPing] Failed to initialize", s));
        }
        _reconfigure() {
          if (this._config = this._readConfig(), !this._config.enabled) {
            this._stop();
            return;
          }
          this._active.value || this._start();
        }
        _start() {
          const e = this._active.value = new Te();
          ke.on(l2, this._pongListener), e.add(ge(() => ke.removeListener(l2, this._pongListener)));
          for (const t of ["suspend", "resume", "lock-screen", "unlock-screen"]) e.add(O.fromNodeEventEmitter(ltt, t)(() => this._rebaselineAll()));
          this._lastTickAt = Date.now(), this._arm(), this.logService.info(`[RendererPing] enabled (intervalMs=${this._config.pingIntervalMs}, blockThresholdMs=${this._config.blockThresholdMs}, stacks=${this._config.collectStackTraces})`);
        }
        _stop() {
          this._timer && (clearTimeout(this._timer), this._timer = void 0), this._active.clear(), this._state.clear();
        }
        _arm() {
          this._timer = setTimeout(() => {
            try {
              this._tick();
            } catch (e) {
              this.logService.warn(`[RendererPing] tick failed: ${e}`);
            } finally {
              this._arm();
            }
          }, this._config.pingIntervalMs), this._timer.unref?.();
        }
        _tick() {
          const e = Date.now(),
            t = e - this._lastTickAt;
          this._lastTickAt = e;
          const n = t > rtt(this._config),
            r = new Set();
          for (const s of this.windowsMainService.getWindows()) {
            r.add(s.id);
            const i = s.webContents;
            if (!i || i.isDestroyed() || i.isCrashed() || !s.isReady) {
              const l = this._state.get(s.id);
              l && this._rebaselineWindow(l, e);
              continue;
            }
            const a = this._stateFor(s.id, e);
            if (n || s.isExtensionDevelopmentHost || s.isExtensionTestHost || i.isDevToolsOpened() || s.win?.isVisible() === !1 || s.browserView !== void 0 && !s.isBrowserViewVisible) this._rebaselineWindow(a, e, n);else if (a.hasPonged && !a.reporting && e - a.lastResponsiveAt > this._config.blockThresholdMs && e - a.lastReportAt > Kfe) {
              a.reporting = !0;
              const l = e - a.lastResponsiveAt;
              this._onBlocked(s, l).catch(d => this.logService.warn(`[RendererPing] block handling failed: ${d}`)).finally(() => {
                const d = this._state.get(s.id);
                d && (d.reporting = !1);
              });
            }
            try {
              i.send($fe);
            } catch {}
          }
          for (const s of this._state.keys()) r.has(s) || this._state.delete(s);
        }
        async _onBlocked(e, t) {
          let n,
            r,
            s,
            i,
            a = !1,
            o = !1,
            l;
          const d = e.webContents;
          if (this._config.collectStackTraces && d) {
            const m = d.getOSProcessId(),
              f = this._rendererCpuMs(m),
              v = Date.now();
            let T = !1;
            try {
              const k = d.mainFrame.collectJavaScriptCallStack(),
                y = await S0(k, d2, () => {
                  T = !0;
                });
              typeof y == "string" ? n = y : r = T ? "timeout" : "unsupported";
            } catch (k) {
              r = "error", this.logService.trace(`[RendererPing] stack collection failed for window ${e.id}: ${k}`);
            }
            if (i = Date.now() - v, n === void 0 && f !== void 0) {
              const k = this._rendererCpuMs(m);
              k !== void 0 && (s = Math.max(0, k - f));
            }
            const S = n !== void 0 && att(n);
            if (r === "unsupported" && i < m2 || S) {
              const k = await ott({
                collectProbe: y => this._collectRetryStack(d, y),
                shouldStop: () => {
                  if (!e.win || d.isDestroyed() || d.isCrashed()) return !0;
                  const y = this._state.get(e.id);
                  return !y || Date.now() - y.lastResponsiveAt < this._config.blockThresholdMs;
                }
              });
              k && (S ? Sf(k) > Sf(n) && (l = n, n = k, o = !0) : (n = k, r = void 0, a = !0));
            }
          }
          const u = this._state.get(e.id);
          !u || Date.now() - u.lastResponsiveAt < this._config.blockThresholdMs || (u.lastReportAt = Date.now(), this._report({
            window: e,
            blockedMs: t,
            stack: n,
            stackFailureReason: r,
            cpuMsDuringSample: s,
            sampleWallMs: i,
            stackRecoveredByRetry: a,
            stackDeepenedByRetry: o,
            originalShallowStack: l
          }));
        }
        async _collectRetryStack(e, t) {
          const n = Date.now();
          let r = !1;
          try {
            const s = e.mainFrame.collectJavaScriptCallStack(),
              i = await S0(s, Math.min(t, d2), () => {
                r = !0;
              });
            return typeof i == "string" ? {
              kind: "stack",
              stack: i,
              wallMs: Date.now() - n
            } : {
              kind: r ? "timeout" : "unsupported",
              wallMs: Date.now() - n
            };
          } catch (s) {
            return this.logService.trace(`[RendererPing] retry stack collection failed: ${s}`), {
              kind: "error",
              wallMs: Date.now() - n
            };
          }
        }
        _rendererCpuMs(e) {
          if (e !== void 0) try {
            const n = Xv(0).find(r => r.pid === e)?.cpu?.cumulativeCPUUsage;
            return typeof n == "number" ? Math.round(n * 1e3) : void 0;
          } catch {
            return;
          }
        }
        _rendererMemKb(e) {
          if (e !== void 0) try {
            const n = Xv(0).find(r => r.pid === e)?.memory?.workingSetSize;
            return typeof n == "number" ? n : void 0;
          } catch {
            return;
          }
        }
        _report({
          window: e,
          blockedMs: t,
          stack: n,
          stackFailureReason: r,
          cpuMsDuringSample: s,
          sampleWallMs: i,
          stackRecoveredByRetry: a,
          stackDeepenedByRetry: o,
          originalShallowStack: l
        }) {
          try {
            const d = e.webContents;
            if (!d || d.isDestroyed() || d.isCrashed()) return;
            const u = d.getOSProcessId(),
              m = this._rendererMemKb(u);
            let f;
            s !== void 0 && i !== void 0 && i >= Xfe && (f = s / i);
            const v = f !== void 0 && f < u2,
              T = f !== void 0 && f >= u2,
              k = !(n !== void 0 || T) && (v || t > Jfe);
            this.logService.warn(`[RendererPing] window ${e.id} (pid ${u}) ${k ? "unresponsive (suspected suspend)" : "blocked"} for ~${t}ms`);
            const y = this._state.get(e.id);
            y && (y.episode ? (y.episode.reportCount++, y.episode.allSuspended = y.episode.allSuspended && k) : y.episode = {
              reportCount: 1,
              allSuspended: k
            });
            const b = new e_e(n, e.id, u, t, k);
            Ts(b, {
              captureContext: {
                level: "warning",
                tags: {
                  "event.process": "renderer",
                  cursor_renderer_blocked: String(!k),
                  cursor_renderer_blocked_suspended: String(k),
                  window_id: String(e.id)
                },
                extra: {
                  blocked_ms: t,
                  renderer_pid: u,
                  ping_interval_ms: this._config.pingIntervalMs,
                  block_threshold_ms: this._config.blockThresholdMs,
                  stack_collected: n !== void 0,
                  stack_frame_count: n !== void 0 ? Sf(n) : void 0,
                  stack_failure_reason: r,
                  cpu_ms_during_sample: s,
                  sample_wall_ms: i,
                  working_set_kb: m,
                  suspected_suspend: k,
                  ...(a ? {
                    stack_recovered_by_retry: !0
                  } : {}),
                  ...(o ? {
                    stack_deepened_by_retry: !0,
                    original_shallow_stack: l
                  } : {})
                },
                fingerprint: k ? ["renderer_blocked_suspended"] : ["renderer_blocked"]
              }
            });
          } catch (d) {
            this.logService.warn(`[RendererPing] Failed to emit Sentry event: ${d}`);
          }
        }
        _onPong(e) {
          const t = this.windowsMainService.getWindowByWebContents(e.sender);
          if (!t) return;
          const n = this._state.get(t.id);
          n && (n.episode && (n.pendingAnalytics = {
            blockedMs: Date.now() - n.lastResponsiveAt,
            wasSuspended: n.episode.allSuspended,
            reportCount: n.episode.reportCount,
            windowCount: this.windowsMainService.getWindowCount(),
            pingIntervalMs: this._config.pingIntervalMs,
            blockThresholdMs: this._config.blockThresholdMs
          }, n.episode = void 0), n.pendingAnalytics && this._emitBlockedAnalytics(t, n.pendingAnalytics) && (n.pendingAnalytics = void 0), n.lastResponsiveAt = Date.now(), n.hasPonged = !0);
        }
        _emitBlockedAnalytics(e, t) {
          try {
            const n = e.webContents;
            return !n || n.isDestroyed() ? !1 : (n.send(jfe, t), !0);
          } catch (n) {
            return this.logService.warn(`[RendererPing] Failed to forward blocked analytics: ${n}`), !1;
          }
        }
        _rebaselineAll() {
          const e = Date.now();
          this._lastTickAt = e;
          for (const t of this._state.values()) this._rebaselineWindow(t, e, !0);
        }
        _rebaselineWindow(e, t, n = !1) {
          stt(e, t, n);
        }
        _stateFor(e, t) {
          let n = this._state.get(e);
          return n || (n = {
            lastResponsiveAt: t,
            lastReportAt: 0,
            reporting: !1,
            hasPonged: !1,
            episode: void 0,
            pendingAnalytics: void 0
          }, this._state.set(e, n)), n;
        }
        _readConfig() {
          const e = this.applicationStorageMainService.get(c2, -1);
          if (typeof e != "string" || e.length === 0) return La;
          try {
            const t = JSON.parse(e);
            if (!t || typeof t != "object") return La;
            const n = typeof t.blockThresholdMs == "number" && Number.isFinite(t.blockThresholdMs) && t.blockThresholdMs > 0 ? t.blockThresholdMs : La.blockThresholdMs,
              r = Math.max(n, qfe),
              s = typeof t.pingIntervalMs == "number" && Number.isFinite(t.pingIntervalMs) && t.pingIntervalMs > 0 ? t.pingIntervalMs : La.pingIntervalMs,
              i = Math.min(Math.max(s, zfe), r / 3);
            return {
              enabled: typeof t.enabled == "boolean" ? t.enabled : La.enabled,
              pingIntervalMs: i,
              blockThresholdMs: r,
              collectStackTraces: typeof t.collectStackTraces == "boolean" ? t.collectStackTraces : La.collectStackTraces
            };
          } catch (t) {
            return this.logService.warn("[RendererPing] Failed to parse mirrored config, using defaults", t), La;
          }
        }
        dispose() {
          this._stop(), super.dispose();
        }
      }, M1 = W([w(0, dt), w(1, vn), w(2, js), w(3, Z)], M1), e_e = class extends Error {
        constructor(e, t, n, r, s) {
          const i = Error.stackTraceLimit;
          Error.stackTraceLimit = 0;
          const a = s ? "RendererBlockedSuspended" : "RendererBlocked";
          super(`${a}: window ${t} (pid ${n}) ${s ? "unresponsive (suspected suspend)" : "blocked"} for ~${r}ms`), Error.stackTraceLimit = i, this.name = a, e && (this.stack = e);
        }
      };
    }
  });
function utt(e) {
  if (Zo === Xr.Linux && /^penguin(\.|$)/i.test(e)) return "chromebook";
}
function mtt(e, t, n, r, s, i, a, o, l, d, u) {
  const m = Object.create(null);
  m["common.machineId"] = i, m["common.macMachineId"] = a, m["common.sqmId"] = o, m["common.devDeviceId"] = l, m.sessionID = St() + Date.now(), m.commitHash = r, m.version = s, m["common.platformVersion"] = (e || "").replace(/^(\d+)(\.\d+)?(\.\d+)?(.*)/, "$1$2$3"), m["common.platform"] = y5(Zo), m["common.nodePlatform"] = $R, m["common.nodeArch"] = n, m["common.product"] = u || "desktop", d && (m["common.msftInternal"] = d);
  let f = 0;
  const v = Date.now();
  Object.defineProperties(m, {
    timestamp: {
      get: () => new Date(),
      enumerable: !0
    },
    "common.timesincesessionstart": {
      get: () => Date.now() - v,
      enumerable: !0
    },
    "common.sequence": {
      get: () => f++,
      enumerable: !0
    }
  }), SR && (m["common.snap"] = "true");
  const T = utt(t);
  return T && (m["common.platformDetail"] = T), m;
}
function ptt(e) {
  const t = Ms.USERDNSDOMAIN;
  if (!t) return !1;
  const n = t.toLowerCase();
  return e.some(r => n === r);
}
var t_e = g({
    "commonProperties.js"() {
      "use strict";

      p(), oe(), Ii(), Bn();
    }
  }),
  n_e,
  htt = g({
    "telemetryIpc.js"() {
      "use strict";

      p(), n_e = class {
        constructor(e) {
          this.channel = e;
        }
        log(e, t) {
          return this.channel.call("log", {
            eventName: e,
            data: t
          }).then(void 0, n => `Failed to log telemetry: ${console.warn(n)}`), Promise.resolve(null);
        }
        flush() {
          return Promise.resolve();
        }
        registerAuthId(e) {
          this.channel.call("registerAuthId", {
            eventName: "registerAuthId",
            data: e
          });
        }
        capture(e, t) {
          return this.channel.call("capture", {
            eventName: e,
            data: t
          }).then(void 0, n => `Failed to log telemetry: ${console.warn(n)}`), Promise.resolve(null);
        }
      };
    }
  });
function r_e(e, t) {
  return !t.isBuilt && !t.disableTelemetry ? !0 : !(t.disableTelemetry || !e.enableTelemetry);
}
function h2(e) {
  const t = e.getValue(ah),
    n = e.getValue(nA);
  if (e.getValue(oS) === !1 || n === !1) return 0;
  switch (t ?? "all") {
    case "all":
      return 3;
    case "off":
      return 0;
  }
}
function gtt(e, t) {
  const n = e.msftInternalDomains || [],
    r = t.getValue("telemetry.internalTesting");
  return ptt(n) || r;
}
function ftt(e) {
  return [e.appRoot, e.extensionsPath, e.userHome.fsPath, e.tmpDir.fsPath, e.userDataPath];
}
function _tt(e, t) {
  if (!e || !e.includes("/") && !e.includes("\\")) return e;
  let n = e;
  const r = [];
  for (const o of t) for (;;) {
    const l = o.exec(e);
    if (!l) break;
    r.push([l.index, o.lastIndex]);
  }
  const s = /^[\\\/]?(node_modules|node_modules\.asar)[\\\/]/,
    i = /(file:\/\/)?([a-zA-Z]:(\\\\|\\|\/)|(\\\\|\\|\/))?([\w-\._]+(\\\\|\\|\/))+[\w-\._]*/g;
  let a = 0;
  for (n = "";;) {
    const o = i.exec(e);
    if (!o) break;
    const l = r.some(([d, u]) => o.index < u && d < i.lastIndex);
    !s.test(o[0]) && !l && (n += e.substring(a, o.index) + "<REDACTED: user-file-path>", a = i.lastIndex);
  }
  return a < e.length && (n += e.substr(a)), n;
}
function vtt(e) {
  if (!e) return e;
  const t = [{
    label: "Google API Key",
    regex: /AIza[A-Za-z0-9_\\\-]{35}/
  }, {
    label: "Slack Token",
    regex: /xox[pbar]\-[A-Za-z0-9]/
  }, {
    label: "GitHub Token",
    regex: /(gh[psuro]_[a-zA-Z0-9]{36}|github_pat_[a-zA-Z0-9]{22}_[a-zA-Z0-9]{59})/
  }, {
    label: "Generic Secret",
    regex: /(key|token|sig|secret|signature|password|passwd|pwd|android:value)[^a-zA-Z0-9]/i
  }, {
    label: "CLI Credentials",
    regex: /((login|psexec|(certutil|psexec)\.exe).{1,50}(\s-u(ser(name)?)?\s+.{3,100})?\s-(admin|user|vm|root)?p(ass(word)?)?\s+["']?[^$\-\/\s]|(^|[\s\r\n\\])net(\.exe)?.{1,5}(user\s+|share\s+\/user:| user -? secrets ? set) \s + [^ $\s \/])/
  }, {
    label: "Microsoft Entra ID",
    regex: /eyJ(?:0eXAiOiJKV1Qi|hbGci|[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.)/
  }, {
    label: "Email",
    regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  }];
  for (const n of t) if (n.regex.test(e)) return `<REDACTED: ${n.label}>`;
  return e;
}
function s_e(e, t) {
  return YVe(e, n => {
    if (n instanceof i_e || Object.hasOwnProperty.call(n, "isTrustedTelemetryValue")) return n.value;
    if (typeof n == "string") {
      let r = n.replaceAll("%20", " ");
      r = _tt(r, t);
      for (const s of t) r = r.replace(s, "");
      return r = vtt(r), r;
    }
  });
}
var i_e,
  a_e,
  g2,
  o_e,
  Ttt,
  yf = g({
    "telemetryUtils.js"() {
      "use strict";

      p(), ss(), tt(), Le(), mh(), t_e(), rs(), i_e = class {
        constructor(e) {
          this.value = e, this.isTrustedTelemetryValue = !0;
        }
      }, a_e = class {
        constructor() {
          this.telemetryLevel = 0, this.sessionId = "someValue.sessionId", this.machineId = "someValue.machineId", this.macMachineId = "someValue.macMachineId", this.sqmId = "someValue.sqmId", this.devDeviceId = "someValue.devDeviceId", this.firstSessionDate = "someValue.firstSessionDate", this.sendErrorTelemetry = !1;
        }
        registerAuthId() {}
        publicLogError() {}
        publicLogError2() {}
        publicLogCapture() {}
        setExperimentProperty() {}
      }, g2 = new a_e(), o_e = "telemetry", Ttt = {
        id: o_e,
        name: E(2254, null)
      };
    }
  });
function ktt() {
  const e = E(2248, null, Qn.nameLong),
    t = E(2249, null, "https://cursor.com/privacy", "https://cursor.com/security"),
    n = ni ? "" : E(2250, null);
  return `
${e} ${t} ${n}
`;
}
var Vu,
  c_e,
  Stt = g({
    "telemetryService.js"() {
      "use strict";

      p(), j(), ss(), oe(), Hn(), Le(), ot(), _a(), Ja(), ht(), ci(), rs(), yf(), Vu = class {
        constructor(e, t, n) {
          this._configurationService = t, this._productService = n, this._experimentProperties = {}, this._disposables = new Te(), this._cleanupPatterns = [], this._appenders = e.appenders, this._commonProperties = e.commonProperties ?? Object.create(null), this.sessionId = this._commonProperties.sessionID, this.machineId = this._commonProperties["common.machineId"], this.macMachineId = this._commonProperties["common.macMachineId"], this.sqmId = this._commonProperties["common.sqmId"], this.devDeviceId = this._commonProperties["common.devDeviceId"], this.firstSessionDate = this._commonProperties["common.firstSessionDate"], this.msftInternal = this._commonProperties["common.msftInternal"], this._piiPaths = e.piiPaths || [], this._telemetryLevel = 3, this._sendErrorTelemetry = !!e.sendErrorTelemetry, this._cleanupPatterns = [/(vscode-)?file:\/\/\/.*?\/resources\/app\//gi];
          for (const r of this._piiPaths) this._cleanupPatterns.push(new RegExp(sc(r), "gi")), r.indexOf("\\") >= 0 && this._cleanupPatterns.push(new RegExp(sc(r.replace(/\\/g, "/")), "gi"));
          this._updateTelemetryLevel(), this._disposables.add(this._configurationService.onDidChangeConfiguration(r => {
            (r.affectsConfiguration(ah) || r.affectsConfiguration(oS) || r.affectsConfiguration(nA)) && this._updateTelemetryLevel();
          }));
        }
        setExperimentProperty(e, t) {
          this._experimentProperties[e] = t;
        }
        _updateTelemetryLevel() {
          let e = h2(this._configurationService);
          const t = this._productService.enabledTelemetryLevels;
          if (t) {
            this._sendErrorTelemetry = this.sendErrorTelemetry ? t.error : !1;
            const n = t.usage ? 3 : t.error ? 2 : 0;
            e = Math.min(e, n);
          }
          this._telemetryLevel = e;
        }
        get sendErrorTelemetry() {
          return this._sendErrorTelemetry;
        }
        get telemetryLevel() {
          return this._telemetryLevel;
        }
        dispose() {
          this._disposables.dispose();
        }
        _log(e, t, n) {
          this._telemetryLevel < t || (n = ch(n, this._experimentProperties), n = s_e(n, this._cleanupPatterns), n = ch(n, this._commonProperties), this._appenders.forEach(r => r.log(e, n)));
        }
        _capture(e, t, n) {
          this._telemetryLevel < t || (n = ch(n, this._experimentProperties), n = s_e(n, this._cleanupPatterns), n = ch(n, this._commonProperties), this._appenders.forEach(r => {
            r.capture(e, n);
          }));
        }
        registerAuthId(e) {
          this._appenders.forEach(t => t.registerAuthId(e));
        }
        publicLog(e, t) {
          this._log(e, 3, t);
        }
        publicLogError(e, t) {
          this._sendErrorTelemetry && this._log(e, 2, t);
        }
        publicLogError2(e, t) {
          this.publicLogError(e, t);
        }
        publicLogCapture(e, t) {
          this._capture(e, 3, t);
        }
      }, Vu.IDLE_START_EVENT_NAME = "UserIdleStart", Vu.IDLE_STOP_EVENT_NAME = "UserIdleStop", Vu = W([w(1, lt), w(2, Qe)], Vu), c_e = hr.as(Qr.Configuration), c_e.registerConfiguration({
        id: kG,
        order: 1,
        type: "object",
        title: "Crash Reporting",
        properties: {
          [ah]: {
            type: "string",
            enum: ["all", "off"],
            enumDescriptions: ["Send OS-level crash reports.", "Disable crash reporting."],
            markdownDescription: ktt(),
            default: "all",
            restricted: !0,
            scope: 1,
            tags: ["usesOnlineServices", "telemetry"]
          },
          [oS]: {
            type: "boolean",
            markdownDescription: Qn.privacyStatementUrl ? E(2252, null, Qn.nameLong, Qn.privacyStatementUrl) : E(2251, null, Qn.nameLong),
            default: !0,
            restricted: !0,
            markdownDeprecationMessage: E(2253, null, `\`#${ah}#\``),
            scope: 1,
            tags: ["usesOnlineServices", "telemetry"]
          }
        }
      });
    }
  });
function P1(e) {
  return e.getValue(f2) === !0;
}
var l_e,
  f2,
  _2,
  d_e = g({
    "rpcDevtools.js"() {
      "use strict";

      p(), ne(), l_e = "rpcDevtools", f2 = "cursor.localTraceMode", _2 = Q("rpcDevtoolsService");
    }
  });
function ytt(e, t) {
  return Do && Do.dispose(), Do = new f_e(e, t), ge(() => {
    Do?.dispose(), Do = void 0;
  });
}
function wtt(e, t) {
  if (!Do) {
    t({
      statusCode: 503,
      mimeType: hl,
      data: Buffer.from(JSON.stringify({
        error: "RPC DevTools coordinator is not registered."
      }), "utf8"),
      headers: {
        "content-type": hl,
        "cache-control": "no-store"
      }
    });
    return;
  }
  Do.handleProtocolRequest(e, t);
}
var hl,
  u_e,
  m_e,
  p_e,
  h_e,
  g_e,
  f_e,
  Do,
  N1,
  __e = g({
    "rpcDevtoolsMainService.js"() {
      "use strict";

      p(), le(), j(), ot(), d_e(), hl = "application/json; charset=utf-8", u_e = /^[A-Za-z0-9_-]{1,128}$/, m_e = 6e4, p_e = 1e4, h_e = 1e3, g_e = 1e3, f_e = class extends Y {
        constructor(e, t) {
          super(), this.configurationService = e, this.logService = t, this.pending = new Map(), this.completed = new Map(), this._register(this.configurationService.onDidChangeConfiguration(n => {
            n.affectsConfiguration(f2) && !P1(this.configurationService) && this.cancelPendingRequests();
          }));
        }
        handleProtocolRequest(e, t) {
          if (!P1(this.configurationService)) {
            t(this.createResponse(404, {
              error: "RPC DevTools requires local trace mode."
            }));
            return;
          }
          const n = this.getEventId(e.url);
          if (!n) {
            t(this.createResponse(400, {
              error: "Missing or invalid RPC DevTools event id."
            }));
            return;
          }
          const r = this.completed.get(n);
          if (r) {
            this.completed.delete(n), r.timeout.dispose(), t(this.completionToProtocolResponse(r.completion));
            return;
          }
          if (this.pending.size >= h_e) {
            t(this.createResponse(429, {
              error: "Too many pending RPC DevTools requests."
            }));
            return;
          }
          const s = Wn(() => {
            this.pending.delete(n) && (s.dispose(), t(this.createResponse(504, {
              error: "RPC DevTools request timed out."
            })));
          }, m_e);
          this.pending.set(n, {
            callback: t,
            timeout: s
          });
        }
        async completeRequest(e) {
          if (!P1(this.configurationService) || !this.isValidEventId(e.id)) return;
          const t = this.pending.get(e.id);
          if (t) {
            this.pending.delete(e.id), t.timeout.dispose(), t.callback(this.completionToProtocolResponse(e));
            return;
          }
          if (this.completed.size >= g_e) {
            const r = this.completed.keys().next().value;
            if (typeof r == "string") {
              const s = this.completed.get(r);
              s && s.timeout.dispose(), this.completed.delete(r);
            }
          }
          const n = Wn(() => {
            this.completed.delete(e.id), n.dispose();
          }, p_e);
          this.completed.set(e.id, {
            completion: e,
            timeout: n
          });
        }
        dispose() {
          this.cancelPendingRequests();
          for (const e of this.completed.values()) e.timeout.dispose();
          this.completed.clear(), super.dispose();
        }
        cancelPendingRequests() {
          for (const [e, t] of this.pending) t.timeout.dispose(), t.callback(this.createResponse(499, {
            error: "RPC DevTools tracing disabled.",
            eventId: e
          }));
          this.pending.clear();
        }
        getEventId(e) {
          try {
            const n = new URL(e).searchParams.get("id") ?? void 0;
            if (n && this.isValidEventId(n)) return n;
          } catch (t) {
            this.logService.debug("[RpcDevtoolsProtocolCoordinator] Failed to parse request URL", t);
          }
        }
        isValidEventId(e) {
          return u_e.test(e);
        }
        completionToProtocolResponse(e) {
          const t = {
            "content-type": hl,
            "cache-control": "no-store",
            ...e.headers
          };
          return {
            statusCode: e.statusCode,
            mimeType: hl,
            data: Buffer.from(e.body, "utf8"),
            headers: t
          };
        }
        createResponse(e, t) {
          return {
            statusCode: e,
            mimeType: hl,
            data: Buffer.from(JSON.stringify(t), "utf8"),
            headers: {
              "content-type": hl,
              "cache-control": "no-store"
            }
          };
        }
      }, N1 = class {
        constructor(e) {
          this.configurationService = e;
        }
        async completeRequest(e) {
          P1(this.configurationService) && (await Do?.completeRequest(e));
        }
      }, N1 = W([w(0, lt)], N1);
    }
  }),
  v_e,
  Ett = g({
    "updateIpc.js"() {
      "use strict";

      p(), re(), j(), Po(), v_e = class {
        constructor(e) {
          this.service = e;
        }
        listen(e, t) {
          switch (t) {
            case "onStateChange":
              return this.service.onStateChange;
          }
          throw new Error(`Event not found: ${t}`);
        }
        call(e, t, n) {
          switch (t) {
            case "checkForUpdates":
              return this.service.checkForUpdates(n);
            case "downloadUpdate":
              return this.service.downloadUpdate();
            case "applyUpdate":
              return this.service.applyUpdate();
            case "quitAndInstall":
              return this.service.quitAndInstall();
            case "_getInitialState":
              return Promise.resolve(this.service.state);
            case "isLatestVersion":
              return this.service.isLatestVersion();
            case "_applySpecificUpdate":
              return this.service._applySpecificUpdate(n);
            case "_setUpdateBaseUrl":
              return this.service._setUpdateBaseUrl(n);
          }
          throw new Error(`Call not found: ${t}`);
        }
      };
    }
  }),
  T_e,
  Oo,
  btt = g({
    "updateDiagnostics.js"() {
      "use strict";

      p(), T_e = "cursor.updateDiagnostics.config", Oo = {
        enabled: !1,
        restartTimeThresholdSeconds: 30,
        attachShipItLog: !0,
        maxAttachmentBytes: 5e6
      };
    }
  }),
  v2,
  k_e,
  S_e = g({
    "updateSupervisor.js"() {
      "use strict";

      p(), v2 = "cursor.updateSupervisor.enabled", k_e = "cursor.updateSupervisor.shipItCacheResetKilled";
    }
  });
function Rtt(e) {
  for (const t of w_e) if (e === t) return !0;
  return !1;
}
function Ctt(e) {
  for (const t of E_e) if (e === t) return !0;
  return !1;
}
function Itt(e, t) {
  if (Rtt(e)) return Ctt(t) ? {
    mode: e,
    source: t
  } : {
    mode: e
  };
}
function Att(e) {
  const t = e.inspect(y_e);
  if (t.policyValue !== void 0) return {
    mode: t.policyValue,
    source: "policy"
  };
  if (H3e(t) || t.memoryValue !== void 0) return {
    mode: t.value,
    source: "setting"
  };
  const n = yT(e);
  return n === "dev" || n === "dogfood" || n === "candidate" ? {
    mode: "silentlyApplyOnQuit",
    source: "releaseTrack"
  } : {
    mode: "default",
    source: "releaseTrack"
  };
}
var y_e,
  w_e,
  E_e,
  Mtt = g({
    "updateMode.js"() {
      "use strict";

      p(), ot(), pp(), y_e = "update.mode", w_e = ["none", "manual", "start", "default", "silentlyApplyOnQuit"], E_e = ["policy", "setting", "releaseTrack", "product"];
    }
  });
function T2(e) {
  return {
    traceId: e.traceId,
    spanId: e.spanId,
    parentSpanId: e.parentSpanId,
    name: e.name,
    startTime: e.startTime,
    endTime: e.endTime,
    attributes: e.attributes,
    error: e.status?.code === 2
  };
}
function Ptt(e) {
  try {
    k2?.spanStarted(T2(e));
  } catch {}
}
function Ntt(e) {
  try {
    k2?.spanEnded(T2(e));
  } catch {}
}
function b_e(e) {
  try {
    k2?.spanUpdated(T2(e));
  } catch {}
}
var k2,
  R_e = g({
    "liveRequestTrace.js"() {
      "use strict";

      p();
    }
  }),
  C_e,
  I_e,
  A_e,
  wf,
  Dtt = g({
    "spanCollector.js"() {
      "use strict";

      p(), Xo(), C_e = 1e3, I_e = 20, A_e = class {
        constructor() {
          this._buffer = [], this._droppedByName = new Map(), this._dropped = 0, this._totalSeen = 0, this._maxBuffer = C_e, this._random = Math.random;
        }
        configure(e) {
          e.maxBuffer !== void 0 && (this._maxBuffer = e.maxBuffer), e.random !== void 0 && (this._random = e.random);
        }
        collect(e) {
          if (!e || !On().enabled) return;
          const t = "traceId" in e && typeof e.traceId == "string" && !("createChild" in e) ? e : this._convert(e);
          if (this._totalSeen++, this._buffer.length < this._maxBuffer) {
            this._buffer.push(t);
            return;
          }
          const n = Math.floor(this._random() * this._totalSeen),
            r = n < this._maxBuffer ? this._replaceAt(n, t) : t;
          this._incrementCount(this._droppedByName, r.name), this._dropped++;
        }
        takeAll() {
          const e = this._buffer,
            t = this._dropped,
            n = new Map();
          for (const i of e) this._incrementCount(n, i.name);
          const r = this._topCounts(n),
            s = this._topCounts(this._droppedByName);
          return this._buffer = [], this._droppedByName.clear(), this._dropped = 0, this._totalSeen = 0, {
            spans: e,
            dropped: t,
            topEmittedNames: r,
            topDroppedNames: s,
            totalEmittedAttributeCount: e.reduce((i, a) => i + Object.keys(a.attributes).length, 0)
          };
        }
        _replaceAt(e, t) {
          const n = this._buffer[e];
          return this._buffer[e] = t, n;
        }
        _convert(e) {
          return {
            traceId: e.traceId,
            spanId: e.spanId,
            parentSpanId: e.parentSpanId,
            name: e.name,
            startTime: e.startTime,
            endTime: e.endTime ?? Date.now(),
            attributes: e.attributes,
            error: e.status?.code === 2,
            traceState: e.traceState,
            flags: e.traceFlags,
            kind: e.kind,
            statusCode: e.status?.code,
            statusMessage: e.status?.message,
            links: e.links.map(t => ({
              traceId: t.traceId,
              spanId: t.spanId,
              attributes: t.attributes,
              traceState: t.traceState,
              flags: t.flags
            }))
          };
        }
        _incrementCount(e, t) {
          e.set(t, (e.get(t) ?? 0) + 1);
        }
        _topCounts(e, t = I_e) {
          return [...e.entries()].sort((n, r) => r[1] - n[1] || n[0].localeCompare(r[0])).slice(0, t).map(([n, r]) => ({
            name: n,
            count: r
          }));
        }
      }, wf = new A_e();
    }
  });
function Ott() {
  const e = new Uint8Array(U1);
  crypto.getRandomValues(e);
  let t = "";
  for (let n = 0; n < U1; n++) t += L1[e[n]];
  w2 = t, $u = 0;
}
function M_e(e) {
  if (e > x1) {
    const n = new Uint8Array(e / 2);
    crypto.getRandomValues(n);
    let r = "";
    for (let s = 0; s < n.length; s++) r += L1[n[s]];
    return r;
  }
  $u + e > x1 && Ott();
  const t = w2.slice($u, $u + e);
  return $u += e, t;
}
function D1(e, t) {
  return new P_e({
    name: e,
    kind: t
  });
}
function S2(e, t, n) {
  return e.createChild(t, n);
}