var YVx = "ripgrep_invocation_monitor",
  $oy = "ripgrep_invocation_monitor_config",
  Dtr = class extends at {
    constructor(t) {
      super(), this._experimentService = t, this._buffer = [], this._lastReportAt = 0;
      const e = this._experimentService.getFeatureGateProperty(YVx),
        n = i => {
          i ? upu(r => this._onInvocation(r)) : (this._buffer.length = 0, upu(void 0));
        };
      n(e.nonReactive()), this._register(e.event(n)), this._register({
        dispose: () => {
          this._buffer.length = 0, upu(void 0);
        }
      });
    }
    _resolveConfig() {
      const t = this._experimentService.getDynamicConfig($oy, {
          disableExposureLog: !0
        }),
        e = Ate[$oy].fallbackValues;
      return {
        windowMs: t.window_ms ?? e.window_ms,
        threshold: t.threshold ?? e.threshold,
        maxRecords: t.max_records ?? e.max_records,
        cooldownMs: t.cooldown_ms ?? e.cooldown_ms,
        reportToSentry: t.report_to_sentry ?? e.report_to_sentry
      };
    }
    _onInvocation(t) {
      try {
        const e = this._resolveConfig();
        this._buffer.push(t);
        const n = Math.max(1, e.maxRecords, e.threshold);
        this._buffer.length > n && this._buffer.splice(0, this._buffer.length - n);
        const i = t.timestamp,
          r = i - e.windowMs;
        let s = 0;
        for (let o = this._buffer.length - 1; o >= 0 && this._buffer[o].timestamp >= r; o--) s++;
        if (s < e.threshold || !e.reportToSentry || i - this._lastReportAt < e.cooldownMs) return;
        this._lastReportAt = i, this._report(e, s, i);
      } catch {}
    }
    _report(t, e, n) {
      const i = n - t.windowMs,
        r = this._buffer.filter(u => u.timestamp >= i),
        s = {},
        o = {};
      for (const u of r) s[u.reason] = (s[u.reason] ?? 0) + 1, o[u.queryType] = (o[u.queryType] ?? 0) + 1;
      const a = Object.entries(s).sort((u, d) => d[1] - u[1])[0]?.[0] ?? "unknown",
        l = r.length > 0 ? r[0].timestamp : n,
        c = t.windowMs > 0 ? e / t.windowMs * 1e3 : 0;
      mv(new Error(`Excessive ripgrep invocations: ${e} searches in ${t.windowMs}ms`), {
        captureContext: {
          level: "warning",
          fingerprint: ["ripgrep-invocation-storm", a],
          tags: {
            client_error_type: "ripgrep_invocation_storm",
            force_upload: "forced",
            top_reason: a
          },
          extra: {
            windowCount: e,
            windowMs: t.windowMs,
            threshold: t.threshold,
            maxRecords: t.maxRecords,
            bufferSize: this._buffer.length,
            distinctReasons: Object.keys(s).length,
            windowSpanMs: n - l,
            ratePerSec: c.toFixed(1),
            reasonCounts: s,
            queryTypeCounts: o
          }
        },
        attachments: [{
          filename: "ripgrep-invocations.json",
          data: new TextEncoder().encode(JSON.stringify({
            schemaVersion: 1,
            description: "Most recent workbench search invocations (ripgrep-backed) recorded on the renderer before the storm threshold was crossed. No raw query text or paths are included.",
            windowMs: t.windowMs,
            threshold: t.threshold,
            windowCount: e,
            reasonCounts: s,
            queryTypeCounts: o,
            records: this._buffer
          }, null, 2)),
          contentType: "application/json"
        }]
      });
    }
  };
Dtr.ID = "workbench.contrib.ripgrepInvocationMonitor", Dtr = Ae([F(0, Pr)], Dtr), Wo(Dtr.ID, Dtr, Ho.AfterRestored), E(), Ve(), sa(), E();
function XVx(t) {
  return t.includes("Cursor Helper") || t.includes("Cursor Dev Helper") ? t : t.split(" ", 1)[0] ?? "";
}
Xi(), Ns(), kt(), cC(), uat(), Cze(), cM(), au(), Ri(), bs(), If(), Rs(), Xn();
var QVx = new Set(["add", "am", "apply", "blame", "branch", "cat-file", "check-ignore", "checkout", "cherry-pick", "clean", "clone", "commit", "config", "diff", "diff-tree", "fetch", "for-each-ref", "hash-object", "init", "log", "ls-files", "ls-remote", "ls-tree", "merge", "merge-file", "pack-objects", "pull", "push", "rebase", "reflog", "remote", "reset", "rev-list", "rev-parse", "revert", "rm", "show", "stash", "status", "submodule", "switch", "symbolic-ref", "tag", "unpack-objects", "update-index", "update-ref", "worktree", "--", "--version", "--no-optional-locks", "--literal-pathspecs", "-c", "-C", "--git-dir", "--work-tree", "--no-pager", "-z", "-uno", "-uall", "-u", "--ignore-submodules", "--porcelain", "--short", "--branch", "--find-renames", "--cached", "--shortstat", "--name-status", "--name-only", "--diff-filter", "--numstat", "--ignore-all-space", "-r", "--octopus", "--textconv", "--format", "-s", "--decorate", "--oneline", "--graph", "--follow", "--reverse", "--ancestry-path", "--author-date-order", "--topo-order", "--diff-merges", "--stdin", "--max-parents", "--skip", "--show-toplevel", "--path-format", "--show-superproject-working-tree", "--git-common-dir", "--left-right", "--count", "--quiet", "--allow-empty-message", "--file", "--verbose", "-v", "--all", "--amend", "--no-edit", "--signoff", "-S", "--allow-empty", "--no-verify", "-q", "--track", "--detach", "-b", "-B", "--no-track", "-d", "-D", "-m", "--set-upstream-to", "--abort", "--continue", "--no-commit", "--squash", "--no-ff", "--ff-only", "--interactive", "--onto", "--skip", "--prune", "--depth", "--force", "--tags", "--unshallow", "--autostash", "-r", "--rebase", "--no-rebase", "--delete", "--force-with-lease", "--force-if-includes", "--set-upstream", "--follow-tags", "--keep-index", "--include-untracked", "-a", "--progress", "--recursive", "-f", "-fd", "--root", "--incremental", "--global", "--local", "--system", "--get", "--get-all", "--add", "--unset", "-l", "--stage", "--heads", "--sort", "--contains", "--ignore-case", "-w", "-A", "--path", "-R", "--cacheinfo", "--orphan", "-p", "--diff3", "--no-diff3", "-n", "--dry-run", "--others", "-o", "-co", "--exclude-standard", "-t", "--recurse-submodules", "merge-base", "show-ref", "mv", "list", "remove", "--abbrev-ref", "--verify", "--is-ancestor", "--is-shallow-repository", "--git-path", "--disambiguate", "-e", "--batch-check", "--pretty", "--no-patch", "--max-count", "--grep", "--author", "-L", "-i", "-1", "--no-color", "--ignore-space-change", "--no-index", "--untracked-files"]),
  ZVx = 4,
  JVx = 5e3,
  eKx = 6e4,
  tKx = 1e4,
  nKx = 2e3,
  Kan = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this.cursorProclistService = t, this.logService = e, this.instantiationService = n, this.productService = i, this.experimentService = r, this.remoteAgentService = s, this.cursorAuthService = o, this.aiConnectRequestService = a, this.processMainService = l, this.isPollInFlight = !1, this.hasQueuedPoll = !1, this.backendQueue = [], this.isDrainingBackendQueue = !1, this.backendCircuitOpenUntilMs = 0, this.backendConsecutiveFailures = 0, this.backendLastErrorLogMs = 0, this.isHandlingConfigChange = !1, this.pollGeneration = 0, this._register(this.experimentService.onDidChangeGates(c => {
        c.changedConfigs && !c.changedConfigs.has("extension_monitor_control") && !c.changedConfigs.has("agent_memory_pressure_monitor") || this.handleDynamicConfigChange();
      })), this._register(this.aiConnectRequestService.onDidChangeTransport(() => {
        this.flushPendingUploads();
      })), this.deferredInitialize();
    }
    get backendClient() {
      return this._backendClient || (this._backendClient = this._register(this.instantiationService.createInstance(gb, {
        service: C4e
      }))), this._backendClient;
    }
    async deferredInitialize() {
      await pd(Kan.INIT_DELAY_MS), !this._store.isDisposed && this.initialize();
    }
    async initialize() {
      try {
        if (this.config = await this.loadStatsigConfig(), !this.config.localEnabled) {
          this.logService.info("[Cursor Proclist Polling] Local collection disabled by config");
          return;
        }
        await this.cursorProclistService.applyConfig(this.config), this.logService.debug("[Cursor Proclist Polling] Config applied to Main process"), await this.applyConfigToRemote(this.config), this.startPolling(), this.flushPendingUploads();
      } catch (t) {
        this.logService.error("[Cursor Proclist Polling] Initialization failed:", t);
      }
    }
    async handleDynamicConfigChange() {
      if (this.isHandlingConfigChange) {
        this.logService.trace("[Cursor Proclist Polling] Already handling a config change, skipping");
        return;
      }
      this.isHandlingConfigChange = !0;
      try {
        const t = this.config;
        let e;
        try {
          e = await this.loadStatsigConfig();
        } catch (l) {
          this.logService.error("[Cursor Proclist Polling] Failed to reload config, keeping current settings:", l);
          return;
        }
        if (this.config = e, !e.localEnabled) {
          t?.localEnabled && this.logService.info("[Cursor Proclist] Local collection disabled by dynamic config change"), this.stopPolling(), this.resetBackendSendState(), await this.cursorProclistService.applyConfig(e), await this.applyConfigToRemote(e);
          return;
        }
        if (t !== void 0 && !t.localEnabled) {
          this.logService.info("[Cursor Proclist] Local collection enabled by dynamic config change"), await this.cursorProclistService.applyConfig(e), await this.applyConfigToRemote(e), this.startPolling();
          return;
        }
        if (!t) return;
        const i = t.subsamplePollingRateSec !== e.subsamplePollingRateSec,
          r = t.samplePollingRateMin !== e.samplePollingRateMin,
          s = t.backendReportingEnabled !== e.backendReportingEnabled,
          o = t.networkDiagnosticsReportingEnabled !== e.networkDiagnosticsReportingEnabled,
          a = !Bcx(t.agentMemoryPressureMonitor, e.agentMemoryPressureMonitor);
        (i || r || o || a) && (this.logService.info("[Cursor Proclist] Config changed", {
          subsampleRateChanged: i,
          sampleRateChanged: r,
          networkDiagnosticsReportingChanged: o,
          agentMemoryPressureMonitorChanged: a
        }), await this.cursorProclistService.applyConfig(e), await this.applyConfigToRemote(e), r && this.startPolling());
      } finally {
        this.isHandlingConfigChange = !1;
      }
    }
    async loadStatsigConfig() {
      try {
        const t = this.experimentService.getDynamicConfig("extension_monitor_control", {
          disableExposureLog: !1
        });
        this.logService.trace("[Cursor Proclist] Statsig config:", t);
        const e = !!(t?.local_enabled ?? !1),
          n = !!(t?.backend_reporting_enabled ?? !1),
          i = !!(t?.network_diagnostics_reporting_enabled ?? !1),
          r = this.clampNumber(t?.subsample_polling_rate_sec, 10, 1, 300),
          s = this.clampNumber(t?.sample_polling_rate_min, 5, 1, 30),
          o = Fcx(this.experimentService.getDynamicConfig("agent_memory_pressure_monitor", {
            disableExposureLog: !1
          }));
        return {
          localEnabled: e,
          backendReportingEnabled: n,
          networkDiagnosticsReportingEnabled: i,
          subsamplePollingRateSec: r,
          samplePollingRateMin: s,
          agentMemoryPressureMonitor: o
        };
      } catch (t) {
        return this.logService.warn("[Cursor Proclist] Failed to load config from Statsig, defaulting to disabled:", t), {
          localEnabled: !1,
          backendReportingEnabled: !1,
          networkDiagnosticsReportingEnabled: !1,
          subsamplePollingRateSec: 0,
          samplePollingRateMin: 0
        };
      }
    }
    clampNumber(t, e, n, i) {
      return Math.max(n, Math.min(i, typeof t == "number" ? t : e));
    }
    stopPolling() {
      this.pollTimer !== void 0 && (Ut.clearInterval(this.pollTimer), this.pollTimer = void 0, this.logService.debug("[Cursor Proclist Polling] Stopped polling")), this.invalidatePendingPollWork();
    }
    invalidatePendingPollWork() {
      this.pollGeneration++, this.hasQueuedPoll = !1;
    }
    isPollGenerationActive(t) {
      return this.config?.localEnabled === !0 && t === this.pollGeneration;
    }
    startPolling() {
      if (!this.config) {
        this.logService.warn("[Cursor Proclist Polling] Cannot start polling: config not loaded");
        return;
      }
      this.stopPolling();
      const t = this.config.samplePollingRateMin * 60 * 1e3;
      this.pollTimer = Ut.setInterval(() => {
        this.triggerPoll();
      }, t), this.logService.info(`[Cursor Proclist Polling] Started polling (every ${this.config.samplePollingRateMin} min)`);
    }
    triggerPoll() {
      if (this.config?.localEnabled) {
        if (this.isPollInFlight) {
          this.hasQueuedPoll = !0;
          return;
        }
        this.runPollLoop(this.pollGeneration);
      }
    }
    async runPollLoop(t) {
      if (this.isPollGenerationActive(t)) {
        if (this.isPollInFlight) {
          this.hasQueuedPoll = !0;
          return;
        }
        this.isPollInFlight = !0;
        try {
          do {
            if (this.hasQueuedPoll = !1, !this.isPollGenerationActive(t)) return;
            await this.poll(t);
          } while (this.hasQueuedPoll && this.isPollGenerationActive(t));
        } finally {
          this.isPollInFlight = !1;
        }
      }
    }
    async poll(t) {
      if (this.isPollGenerationActive(t)) try {
        const e = await this.cursorProclistService.createSample();
        e && (await this.stampRendererRoles(e));
        const n = await this.fetchRemoteSample();
        if (!this.isPollGenerationActive(t)) return;
        const i = e ? {
            ...e,
            origin: "local"
          } : null,
          r = n ? {
            ...n,
            origin: "remote"
          } : null;
        if (this.cursorAuthService.privacyMode()) {
          if (i) for (const c of i.rows) c.argv = void 0;
          if (r) for (const c of r.rows) c.argv = void 0;
        }
        i && this.filterSampleArgv(i), r && this.filterSampleArgv(r), i && (await this.cursorProclistService.writeSample(i));
        const o = this.isPollGenerationActive(t) && this.config?.backendReportingEnabled;
        if (o && i && this.enqueueBackendSample(i), r) {
          const c = await this.getRemoteOsWithTimeout(),
            u = this.remoteAgentService.getConnection()?.remoteAuthority;
          if (!this.isPollGenerationActive(t)) return;
          await this.cursorProclistService.writeSample({
            ...r,
            remoteOs: c,
            remoteAuthority: u
          });
        }
        const a = i?.rows.length ?? 0,
          l = r?.rows.length ?? 0;
        this.logService.debug(`[Cursor Proclist] Samples written: ${a} local processes, ${l} remote processes`), o && this.isPollGenerationActive(t) ? (r && this.enqueueBackendSample(r), this.drainBackendQueue()) : this.backendQueue.length > 0 && (this.backendQueue = []);
      } catch (e) {
        this.logService.error("[Cursor Proclist Polling] Error during poll:", e);
      }
    }
    async stampRendererRoles(t) {
      try {
        const e = await this.processMainService.getRendererProcessInventory();
        Ocx(t.rows, e.roles);
      } catch (e) {
        this.logService.trace("[Cursor Proclist] Renderer process inventory unavailable; rows left unstamped:", e);
      }
    }
    enqueueBackendSample(t) {
      this.backendQueue.push(t), this.backendQueue.length > ZVx && (this.backendQueue.shift(), this.logService.trace("[Cursor Proclist Polling] Dropped oldest queued backend sample"));
    }
    scheduleBackendRetry(t) {
      this.backendRetryTimer !== void 0 && (Ut.clearTimeout(this.backendRetryTimer), this.backendRetryTimer = void 0), this.backendRetryTimer = Ut.setTimeout(() => {
        this.backendRetryTimer = void 0, this.drainBackendQueue();
      }, t);
    }
    resetBackendSendState() {
      this.backendQueue = [], this.isDrainingBackendQueue = !1, this.backendConsecutiveFailures = 0, this.backendCircuitOpenUntilMs = 0, this.backendRetryTimer !== void 0 && (Ut.clearTimeout(this.backendRetryTimer), this.backendRetryTimer = void 0);
    }
    async drainBackendQueue() {
      if (this.isDrainingBackendQueue || this.backendQueue.length === 0) return;
      const t = Date.now();
      if (t < this.backendCircuitOpenUntilMs) {
        this.scheduleBackendRetry(this.backendCircuitOpenUntilMs - t);
        return;
      }
      this.isDrainingBackendQueue = !0;
      try {
        for (; this.backendQueue.length > 0;) {
          if (!this.aiConnectRequestService.isTransportLive()) {
            const i = this.backendQueue;
            this.backendQueue = [], this.logService.info(`[Cursor Proclist Polling] Transport down; stashing ${i.length} sample(s) for replay`);
            try {
              await this.cursorProclistService.stashPendingUploadSamples(i);
            } catch (r) {
              this.logService.warn("[Cursor Proclist Polling] Failed to stash samples while transport down:", r);
            }
            return;
          }
          const e = Date.now();
          if (e < this.backendCircuitOpenUntilMs) {
            this.scheduleBackendRetry(this.backendCircuitOpenUntilMs - e);
            return;
          }
          const n = this.backendQueue.shift();
          try {
            await this.sendSampleToBackend(n), this.backendConsecutiveFailures = 0, this.backendCircuitOpenUntilMs = 0;
          } catch (i) {
            this.backendConsecutiveFailures++;
            const r = Math.min(eKx, JVx * Math.pow(2, this.backendConsecutiveFailures - 1));
            this.backendCircuitOpenUntilMs = Date.now() + r, Date.now() - this.backendLastErrorLogMs >= tKx && (this.backendLastErrorLogMs = Date.now(), this.logService.error("[Cursor Proclist Polling] Failed to send V2 metrics to backend; opening circuit", {
              openMs: r,
              consecutiveFailures: this.backendConsecutiveFailures,
              queueDepth: this.backendQueue.length,
              droppedFailedSample: !0
            }, i)), this.backendQueue.length > 0 && this.scheduleBackendRetry(r);
            return;
          }
        }
      } finally {
        this.isDrainingBackendQueue = !1;
      }
    }
    async flushPendingUploads() {
      if (!this.config?.backendReportingEnabled || !this.aiConnectRequestService.isTransportLive()) return;
      let t;
      try {
        t = await this.cursorProclistService.takePendingUploadSamples();
      } catch (e) {
        this.logService.warn("[Cursor Proclist Polling] Failed to take pending upload samples:", e);
        return;
      }
      t.length !== 0 && (this.logService.info(`[Cursor Proclist Polling] Replaying ${t.length} stashed sample(s) after transport recovery`), this.backendQueue = [...t, ...this.backendQueue], this.drainBackendQueue());
    }
    async hashProcessName(t) {
      try {
        const n = new TextEncoder().encode(t),
          i = await crypto.subtle.digest("SHA-256", n);
        return Array.from(new Uint8Array(i)).map(o => o.toString(16).padStart(2, "0")).join("");
      } catch (e) {
        return this.logService.error("[Cursor Proclist Polling] Failed to hash process name:", e), "";
      }
    }
    sanitizeProcessName(t) {
      return XVx(t);
    }
    async sendSampleToBackend(t) {
      let e = 0;
      for (const o of t.rows) e += o.memoryDuringPeakMb;
      this.logService.debug(`[Cursor Proclist] sending sample: peakMem=${e.toFixed(1)}MB processes=${t.rows.length} subsamples=${t.num_subsamples}`);
      const n = await this.backendClient.get(),
        i = Hf === Ju.Macintosh ? "darwin" : Hf === Ju.Windows ? "win32" : "linux",
        r = await Promise.all(t.rows.map(async o => {
          const a = o.name,
            l = this.sanitizeProcessName(a),
            c = await this.hashProcessName(a);
          return new Czo({
            pid: o.pid,
            ppid: o.ppid,
            processName: l,
            extensionId: o.extensionId ?? "",
            processNameHash: c,
            sampleCpuTimeMs: BigInt(o.cpuTimeMsSample),
            sampleAvgMemMb: o.sampleAvgMemMb,
            samplePeakMemMb: o.samplePeakMemMb,
            sessionPeakMemMb: o.sessionPeakMemMb,
            memoryDuringSamplePeakMb: o.memoryDuringPeakMb,
            cpuDuringSamplePeakPct: o.cpuDuringPeakPct,
            argv: o.argv ?? [],
            ownerAgentId: o.ownerAgentId ?? "",
            requestId: o.requestId ?? "",
            rendererRole: o.rendererRole ?? ""
          });
        })),
        s = new wzo({
          sampleStart: BigInt(t.sample_start),
          sampleEnd: BigInt(t.sample_end),
          numSubsamples: t.num_subsamples,
          sessionId: t.session_id,
          rows: r,
          os: i,
          arch: oAe,
          clientVersion: this.productService.version,
          origin: t.origin ?? "local"
        });
      await n.reportProcessMetricsV2(s);
    }
    async fetchRemoteSample() {
      const t = this.remoteAgentService.getConnection();
      if (!t) return null;
      try {
        return (await t.withChannel(szb, async n => await n.call("createSample"))) || null;
      } catch (e) {
        return this.logService.trace("[Cursor Proclist] Remote sample not available:", e), null;
      }
    }
    async getRemoteOs() {
      try {
        const t = await this.remoteAgentService.getEnvironment();
        if (!t) return "unknown";
        switch (t.os) {
          case 1:
            return "win32";
          case 2:
            return "darwin";
          case 3:
            return "linux";
          default:
            return "unknown";
        }
      } catch (t) {
        return this.logService.trace("[Cursor Proclist] Could not fetch remote OS:", t), "unknown";
      }
    }
    async getRemoteOsWithTimeout() {
      return Promise.race([this.getRemoteOs(), pd(nKx).then(() => "unknown")]);
    }
    async applyConfigToRemote(t) {
      const e = this.remoteAgentService.getConnection();
      if (e) try {
        await e.withChannel(szb, async n => {
          await n.call("applyConfig", t), this.logService.debug("[Cursor Proclist] Config applied to remote server");
        });
      } catch (n) {
        this.logService.trace("[Cursor Proclist] Remote server does not support proclist (expected if server not updated):", n);
      }
    }
    filterSampleArgv(t) {
      for (const e of t.rows) {
        if (!e.argv || e.argv.length === 0) continue;
        if (e.name !== "git" && !e.name.endsWith("/git")) {
          e.argv = void 0;
          continue;
        }
        const n = e.argv.slice(1).map(i => {
          const r = i.includes("=") ? i.substring(0, i.indexOf("=")) : i;
          return QVx.has(r) ? r !== i ? `${r}=<...>` : i : "<...>";
        });
        e.argv = n.filter((i, r) => i !== "<...>" || n[r - 1] !== "<...>");
      }
    }
    dispose() {
      this.stopPolling(), this.resetBackendSendState(), super.dispose();
    }
  };
Kan.ID = "workbench.contrib.cursorProclistPolling", Kan.INIT_DELAY_MS = 1e4, Kan = Ae([F(0, rJi), F(1, Ni), F(2, _n), F(3, _c), F(4, Pr), F(5, Fh), F(6, ts), F(7, jqe), F(8, _Ne)], Kan), Wo(Kan.ID, Kan, Ho.Eventually), E(), Ve(), sa(), Xi(), Ns(), bs(), Wde();
var iKx = 10,
  rKx = 300,
  Hoy = 10,
  Ntr = class extends at {
    constructor(t, e, n, i) {
      super(), this.gcTraceService = t, this.logService = e, this.experimentService = n, this.clientNumericMetricsService = i, this.isHandlingConfigChange = !1, this.initialize();
    }
    async initialize() {
      this._register(this.experimentService.onDidChangeGates(t => {
        t.changedConfigs && !t.changedConfigs.has("gc_trace_control") || this.handleDynamicConfigChange();
      }));
      try {
        if (this.config = this.loadStatsigConfig(), !this.config.enabled) {
          this.logService.info("[GC Trace Polling] Disabled by config");
          return;
        }
        await this.gcTraceService.applyConfig(this.config), this.logService.debug("[GC Trace Polling] Config applied to Main process"), this.startPolling();
      } catch (t) {
        this.logService.error("[GC Trace Polling] Initialization failed:", t);
      }
    }
    async handleDynamicConfigChange() {
      if (this.isHandlingConfigChange) {
        this.logService.trace("[GC Trace Polling] Already handling a config change, skipping");
        return;
      }
      this.isHandlingConfigChange = !0;
      try {
        const t = this.config;
        let e;
        try {
          e = this.loadStatsigConfig();
        } catch (r) {
          this.logService.error("[GC Trace Polling] Failed to reload config:", r);
          return;
        }
        if (this.config = e, !e.enabled) {
          t?.enabled && this.logService.info("[GC Trace Polling] Disabled by dynamic config change"), this.stopPolling(), await this.gcTraceService.applyConfig(e);
          return;
        }
        if (t !== void 0 && !t.enabled) {
          this.logService.info("[GC Trace Polling] Enabled by dynamic config change"), await this.gcTraceService.applyConfig(e), this.startPolling();
          return;
        }
        if (!t) return;
        t.drainIntervalSec !== e.drainIntervalSec && (this.logService.info("[GC Trace Polling] Drain interval changed"), await this.gcTraceService.applyConfig(e), this.startPolling());
      } finally {
        this.isHandlingConfigChange = !1;
      }
    }
    loadStatsigConfig() {
      try {
        const t = this.experimentService.getDynamicConfig("gc_trace_control", {
            disableExposureLog: !1
          }),
          e = !!(t?.enabled ?? !1),
          n = this.clampNumber(t?.drain_interval_sec, 120, iKx, rKx);
        return {
          enabled: e,
          drainIntervalSec: n
        };
      } catch (t) {
        return this.logService.warn("[GC Trace Polling] Failed to load config from Statsig, defaulting to disabled:", t), {
          enabled: !1,
          drainIntervalSec: 0
        };
      }
    }
    clampNumber(t, e, n, i) {
      return Math.max(n, Math.min(i, typeof t == "number" ? t : e));
    }
    stopPolling() {
      this.pollTimer !== void 0 && (Ut.clearInterval(this.pollTimer), this.pollTimer = void 0, this.logService.debug("[GC Trace Polling] Stopped polling"));
    }
    startPolling() {
      if (!this.config) {
        this.logService.warn("[GC Trace Polling] Cannot start polling: config not loaded");
        return;
      }
      this.stopPolling();
      const t = (this.config.drainIntervalSec + Hoy) * 1e3;
      this.pollTimer = Ut.setInterval(() => {
        this.poll();
      }, t), this.logService.info(`[GC Trace Polling] Started polling (every ${this.config.drainIntervalSec + Hoy}s)`);
    }
    async poll() {
      try {
        const t = await this.gcTraceService.getMeasurements();
        if (t.length === 0) return;
        for (const e of t) e.allocRateMBs !== void 0 && this.clientNumericMetricsService.report("gc.trace.allocRateMBs", e.allocRateMBs), e.liveHeapMB !== void 0 && this.clientNumericMetricsService.report("gc.trace.liveHeapMB", e.liveHeapMB);
        this.logService.debug(`[GC Trace Polling] Reported ${t.length} measurements`);
      } catch (t) {
        this.logService.error("[GC Trace Polling] Error during poll:", t);
      }
    }
    dispose() {
      this.stopPolling(), super.dispose();
    }
  };
Ntr.ID = "workbench.contrib.gcTracePolling", Ntr = Ae([F(0, Sry), F(1, Ni), F(2, Pr), F(3, SY)], Ntr), Wo(Ntr.ID, Ntr, Ho.Eventually), E(), sa(), E(), Ns(), Ve(), kt(), Un(), Xi(), au(), rp(), Ss(), ao(), cC(), Rs(), mI(), If(), bs(), mp(), Ri(), aRn(), Ffn(), KVe();