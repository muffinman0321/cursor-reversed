var epw = "ripgrep_invocation_monitor",
  Tqm = "ripgrep_invocation_monitor_config",
  gni = class extends Ee {
    constructor(e) {
      super(), this._experimentService = e, this._buffer = [], this._lastReportAt = 0;
      const t = this._experimentService.getFeatureGateProperty(epw),
        n = i => {
          i ? RBa(r => this._onInvocation(r)) : (this._buffer.length = 0, RBa(void 0));
        };
      n(t.nonReactive()), this._register(t.event(n)), this._register({
        dispose: () => {
          this._buffer.length = 0, RBa(void 0);
        }
      });
    }
    _resolveConfig() {
      const e = this._experimentService.getDynamicConfig(Tqm, {
          disableExposureLog: !0
        }),
        t = zq[Tqm].fallbackValues;
      return {
        windowMs: e.window_ms ?? t.window_ms,
        threshold: e.threshold ?? t.threshold,
        maxRecords: e.max_records ?? t.max_records,
        cooldownMs: e.cooldown_ms ?? t.cooldown_ms,
        reportToSentry: e.report_to_sentry ?? t.report_to_sentry
      };
    }
    _onInvocation(e) {
      try {
        const t = this._resolveConfig();
        this._buffer.push(e);
        const n = Math.max(1, t.maxRecords, t.threshold);
        this._buffer.length > n && this._buffer.splice(0, this._buffer.length - n);
        const i = e.timestamp,
          r = i - t.windowMs;
        let s = 0;
        for (let o = this._buffer.length - 1; o >= 0 && this._buffer[o].timestamp >= r; o--) s++;
        if (s < t.threshold || !t.reportToSentry || i - this._lastReportAt < t.cooldownMs) return;
        this._lastReportAt = i, this._report(t, s, i);
      } catch {}
    }
    _report(e, t, n) {
      const i = n - e.windowMs,
        r = this._buffer.filter(u => u.timestamp >= i),
        s = {},
        o = {};
      for (const u of r) s[u.reason] = (s[u.reason] ?? 0) + 1, o[u.queryType] = (o[u.queryType] ?? 0) + 1;
      const a = Object.entries(s).sort((u, h) => h[1] - u[1])[0]?.[0] ?? "unknown",
        c = r.length > 0 ? r[0].timestamp : n,
        l = e.windowMs > 0 ? t / e.windowMs * 1e3 : 0;
      Jm(new Error(`Excessive ripgrep invocations: ${t} searches in ${e.windowMs}ms`), {
        captureContext: {
          level: "warning",
          fingerprint: ["ripgrep-invocation-storm", a],
          tags: {
            client_error_type: "ripgrep_invocation_storm",
            force_upload: "forced",
            top_reason: a
          },
          extra: {
            windowCount: t,
            windowMs: e.windowMs,
            threshold: e.threshold,
            maxRecords: e.maxRecords,
            bufferSize: this._buffer.length,
            distinctReasons: Object.keys(s).length,
            windowSpanMs: n - c,
            ratePerSec: l.toFixed(1),
            reasonCounts: s,
            queryTypeCounts: o
          }
        },
        attachments: [{
          filename: "ripgrep-invocations.json",
          data: new TextEncoder().encode(JSON.stringify({
            schemaVersion: 1,
            description: "Most recent workbench search invocations (ripgrep-backed) recorded on the renderer before the storm threshold was crossed. No raw query text or paths are included.",
            windowMs: e.windowMs,
            threshold: e.threshold,
            windowCount: t,
            reasonCounts: s,
            queryTypeCounts: o,
            records: this._buffer
          }, null, 2)),
          contentType: "application/json"
        }]
      });
    }
  };
gni.ID = "workbench.contrib.ripgrepInvocationMonitor", gni = re([C(0, zr)], gni), ls(gni.ID, gni, ds.AfterRestored), I(), we(), ms(), I();
function tpw(e) {
  return e.includes("Cursor Helper") || e.includes("Cursor Dev Helper") ? e : e.split(" ", 1)[0] ?? "";
}
Xn(), ro(), nt(), lT(), g7e(), ENe(), RA(), Xa(), qn(), Ks(), Mp(), wo(), gn();
var npw = new Set(["add", "am", "apply", "blame", "branch", "cat-file", "check-ignore", "checkout", "cherry-pick", "clean", "clone", "commit", "config", "diff", "diff-tree", "fetch", "for-each-ref", "hash-object", "init", "log", "ls-files", "ls-remote", "ls-tree", "merge", "merge-file", "pack-objects", "pull", "push", "rebase", "reflog", "remote", "reset", "rev-list", "rev-parse", "revert", "rm", "show", "stash", "status", "submodule", "switch", "symbolic-ref", "tag", "unpack-objects", "update-index", "update-ref", "worktree", "--", "--version", "--no-optional-locks", "--literal-pathspecs", "-c", "-C", "--git-dir", "--work-tree", "--no-pager", "-z", "-uno", "-uall", "-u", "--ignore-submodules", "--porcelain", "--short", "--branch", "--find-renames", "--cached", "--shortstat", "--name-status", "--name-only", "--diff-filter", "--numstat", "--ignore-all-space", "-r", "--octopus", "--textconv", "--format", "-s", "--decorate", "--oneline", "--graph", "--follow", "--reverse", "--ancestry-path", "--author-date-order", "--topo-order", "--diff-merges", "--stdin", "--max-parents", "--skip", "--show-toplevel", "--path-format", "--show-superproject-working-tree", "--git-common-dir", "--left-right", "--count", "--quiet", "--allow-empty-message", "--file", "--verbose", "-v", "--all", "--amend", "--no-edit", "--signoff", "-S", "--allow-empty", "--no-verify", "-q", "--track", "--detach", "-b", "-B", "--no-track", "-d", "-D", "-m", "--set-upstream-to", "--abort", "--continue", "--no-commit", "--squash", "--no-ff", "--ff-only", "--interactive", "--onto", "--skip", "--prune", "--depth", "--force", "--tags", "--unshallow", "--autostash", "-r", "--rebase", "--no-rebase", "--delete", "--force-with-lease", "--force-if-includes", "--set-upstream", "--follow-tags", "--keep-index", "--include-untracked", "-a", "--progress", "--recursive", "-f", "-fd", "--root", "--incremental", "--global", "--local", "--system", "--get", "--get-all", "--add", "--unset", "-l", "--stage", "--heads", "--sort", "--contains", "--ignore-case", "-w", "-A", "--path", "-R", "--cacheinfo", "--orphan", "-p", "--diff3", "--no-diff3", "-n", "--dry-run", "--others", "-o", "-co", "--exclude-standard", "-t", "--recurse-submodules", "merge-base", "show-ref", "mv", "list", "remove", "--abbrev-ref", "--verify", "--is-ancestor", "--is-shallow-repository", "--git-path", "--disambiguate", "-e", "--batch-check", "--pretty", "--no-patch", "--max-count", "--grep", "--author", "-L", "-i", "-1", "--no-color", "--ignore-space-change", "--no-index", "--untracked-files"]),
  ipw = 4,
  rpw = 5e3,
  spw = 6e4,
  opw = 1e4,
  apw = 2e3,
  WDt = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this.cursorProclistService = e, this.logService = t, this.instantiationService = n, this.productService = i, this.experimentService = r, this.remoteAgentService = s, this.cursorAuthService = o, this.aiConnectRequestService = a, this.processMainService = c, this.isPollInFlight = !1, this.hasQueuedPoll = !1, this.backendQueue = [], this.isDrainingBackendQueue = !1, this.backendCircuitOpenUntilMs = 0, this.backendConsecutiveFailures = 0, this.backendLastErrorLogMs = 0, this.isHandlingConfigChange = !1, this.pollGeneration = 0, this._register(this.experimentService.onDidChangeGates(l => {
        l.changedConfigs && !l.changedConfigs.has("extension_monitor_control") && !l.changedConfigs.has("agent_memory_pressure_monitor") || this.handleDynamicConfigChange();
      })), this._register(this.aiConnectRequestService.onDidChangeTransport(() => {
        this.flushPendingUploads();
      })), this.deferredInitialize();
    }
    get backendClient() {
      return this._backendClient || (this._backendClient = this._register(this.instantiationService.createInstance(fb, {
        service: tEe
      }))), this._backendClient;
    }
    async deferredInitialize() {
      await $l(WDt.INIT_DELAY_MS), !this._store.isDisposed && this.initialize();
    }
    async initialize() {
      try {
        if (this.config = await this.loadStatsigConfig(), !this.config.localEnabled) {
          this.logService.info("[Cursor Proclist Polling] Local collection disabled by config");
          return;
        }
        await this.cursorProclistService.applyConfig(this.config), this.logService.debug("[Cursor Proclist Polling] Config applied to Main process"), await this.applyConfigToRemote(this.config), this.startPolling(), this.flushPendingUploads();
      } catch (e) {
        this.logService.error("[Cursor Proclist Polling] Initialization failed:", e);
      }
    }
    async handleDynamicConfigChange() {
      if (this.isHandlingConfigChange) {
        this.logService.trace("[Cursor Proclist Polling] Already handling a config change, skipping");
        return;
      }
      this.isHandlingConfigChange = !0;
      try {
        const e = this.config;
        let t;
        try {
          t = await this.loadStatsigConfig();
        } catch (c) {
          this.logService.error("[Cursor Proclist Polling] Failed to reload config, keeping current settings:", c);
          return;
        }
        if (this.config = t, !t.localEnabled) {
          e?.localEnabled && this.logService.info("[Cursor Proclist] Local collection disabled by dynamic config change"), this.stopPolling(), this.resetBackendSendState(), await this.cursorProclistService.applyConfig(t), await this.applyConfigToRemote(t);
          return;
        }
        if (e !== void 0 && !e.localEnabled) {
          this.logService.info("[Cursor Proclist] Local collection enabled by dynamic config change"), await this.cursorProclistService.applyConfig(t), await this.applyConfigToRemote(t), this.startPolling();
          return;
        }
        if (!e) return;
        const i = e.subsamplePollingRateSec !== t.subsamplePollingRateSec,
          r = e.samplePollingRateMin !== t.samplePollingRateMin,
          s = e.backendReportingEnabled !== t.backendReportingEnabled,
          o = e.networkDiagnosticsReportingEnabled !== t.networkDiagnosticsReportingEnabled,
          a = !viw(e.agentMemoryPressureMonitor, t.agentMemoryPressureMonitor);
        (i || r || o || a) && (this.logService.info("[Cursor Proclist] Config changed", {
          subsampleRateChanged: i,
          sampleRateChanged: r,
          networkDiagnosticsReportingChanged: o,
          agentMemoryPressureMonitorChanged: a
        }), await this.cursorProclistService.applyConfig(t), await this.applyConfigToRemote(t), r && this.startPolling());
      } finally {
        this.isHandlingConfigChange = !1;
      }
    }
    async loadStatsigConfig() {
      try {
        const e = this.experimentService.getDynamicConfig("extension_monitor_control", {
          disableExposureLog: !1
        });
        this.logService.trace("[Cursor Proclist] Statsig config:", e);
        const t = !!(e?.local_enabled ?? !1),
          n = !!(e?.backend_reporting_enabled ?? !1),
          i = !!(e?.network_diagnostics_reporting_enabled ?? !1),
          r = this.clampNumber(e?.subsample_polling_rate_sec, 10, 1, 300),
          s = this.clampNumber(e?.sample_polling_rate_min, 5, 1, 30),
          o = fiw(this.experimentService.getDynamicConfig("agent_memory_pressure_monitor", {
            disableExposureLog: !1
          }));
        return {
          localEnabled: t,
          backendReportingEnabled: n,
          networkDiagnosticsReportingEnabled: i,
          subsamplePollingRateSec: r,
          samplePollingRateMin: s,
          agentMemoryPressureMonitor: o
        };
      } catch (e) {
        return this.logService.warn("[Cursor Proclist] Failed to load config from Statsig, defaulting to disabled:", e), {
          localEnabled: !1,
          backendReportingEnabled: !1,
          networkDiagnosticsReportingEnabled: !1,
          subsamplePollingRateSec: 0,
          samplePollingRateMin: 0
        };
      }
    }
    clampNumber(e, t, n, i) {
      return Math.max(n, Math.min(i, typeof e == "number" ? e : t));
    }
    stopPolling() {
      this.pollTimer !== void 0 && (rn.clearInterval(this.pollTimer), this.pollTimer = void 0, this.logService.debug("[Cursor Proclist Polling] Stopped polling")), this.invalidatePendingPollWork();
    }
    invalidatePendingPollWork() {
      this.pollGeneration++, this.hasQueuedPoll = !1;
    }
    isPollGenerationActive(e) {
      return this.config?.localEnabled === !0 && e === this.pollGeneration;
    }
    startPolling() {
      if (!this.config) {
        this.logService.warn("[Cursor Proclist Polling] Cannot start polling: config not loaded");
        return;
      }
      this.stopPolling();
      const e = this.config.samplePollingRateMin * 60 * 1e3;
      this.pollTimer = rn.setInterval(() => {
        this.triggerPoll();
      }, e), this.logService.info(`[Cursor Proclist Polling] Started polling (every ${this.config.samplePollingRateMin} min)`);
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
    async runPollLoop(e) {
      if (this.isPollGenerationActive(e)) {
        if (this.isPollInFlight) {
          this.hasQueuedPoll = !0;
          return;
        }
        this.isPollInFlight = !0;
        try {
          do {
            if (this.hasQueuedPoll = !1, !this.isPollGenerationActive(e)) return;
            await this.poll(e);
          } while (this.hasQueuedPoll && this.isPollGenerationActive(e));
        } finally {
          this.isPollInFlight = !1;
        }
      }
    }
    async poll(e) {
      if (this.isPollGenerationActive(e)) try {
        const t = await this.cursorProclistService.createSample();
        t && (await this.stampRendererRoles(t));
        const n = await this.fetchRemoteSample();
        if (!this.isPollGenerationActive(e)) return;
        const i = t ? {
            ...t,
            origin: "local"
          } : null,
          r = n ? {
            ...n,
            origin: "remote"
          } : null;
        if (this.cursorAuthService.privacyMode()) {
          if (i) for (const l of i.rows) l.argv = void 0;
          if (r) for (const l of r.rows) l.argv = void 0;
        }
        i && this.filterSampleArgv(i), r && this.filterSampleArgv(r), i && (await this.cursorProclistService.writeSample(i));
        const o = this.isPollGenerationActive(e) && this.config?.backendReportingEnabled;
        if (o && i && this.enqueueBackendSample(i), r) {
          const l = await this.getRemoteOsWithTimeout(),
            u = this.remoteAgentService.getConnection()?.remoteAuthority;
          if (!this.isPollGenerationActive(e)) return;
          await this.cursorProclistService.writeSample({
            ...r,
            remoteOs: l,
            remoteAuthority: u
          });
        }
        const a = i?.rows.length ?? 0,
          c = r?.rows.length ?? 0;
        this.logService.debug(`[Cursor Proclist] Samples written: ${a} local processes, ${c} remote processes`), o && this.isPollGenerationActive(e) ? (r && this.enqueueBackendSample(r), this.drainBackendQueue()) : this.backendQueue.length > 0 && (this.backendQueue = []);
      } catch (t) {
        this.logService.error("[Cursor Proclist Polling] Error during poll:", t);
      }
    }
    async stampRendererRoles(e) {
      try {
        const t = await this.processMainService.getRendererProcessInventory();
        giw(e.rows, t.roles);
      } catch (t) {
        this.logService.trace("[Cursor Proclist] Renderer process inventory unavailable; rows left unstamped:", t);
      }
    }
    enqueueBackendSample(e) {
      this.backendQueue.push(e), this.backendQueue.length > ipw && (this.backendQueue.shift(), this.logService.trace("[Cursor Proclist Polling] Dropped oldest queued backend sample"));
    }
    scheduleBackendRetry(e) {
      this.backendRetryTimer !== void 0 && (rn.clearTimeout(this.backendRetryTimer), this.backendRetryTimer = void 0), this.backendRetryTimer = rn.setTimeout(() => {
        this.backendRetryTimer = void 0, this.drainBackendQueue();
      }, e);
    }
    resetBackendSendState() {
      this.backendQueue = [], this.isDrainingBackendQueue = !1, this.backendConsecutiveFailures = 0, this.backendCircuitOpenUntilMs = 0, this.backendRetryTimer !== void 0 && (rn.clearTimeout(this.backendRetryTimer), this.backendRetryTimer = void 0);
    }
    async drainBackendQueue() {
      if (this.isDrainingBackendQueue || this.backendQueue.length === 0) return;
      const e = Date.now();
      if (e < this.backendCircuitOpenUntilMs) {
        this.scheduleBackendRetry(this.backendCircuitOpenUntilMs - e);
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
          const t = Date.now();
          if (t < this.backendCircuitOpenUntilMs) {
            this.scheduleBackendRetry(this.backendCircuitOpenUntilMs - t);
            return;
          }
          const n = this.backendQueue.shift();
          try {
            await this.sendSampleToBackend(n), this.backendConsecutiveFailures = 0, this.backendCircuitOpenUntilMs = 0;
          } catch (i) {
            this.backendConsecutiveFailures++;
            const r = Math.min(spw, rpw * Math.pow(2, this.backendConsecutiveFailures - 1));
            this.backendCircuitOpenUntilMs = Date.now() + r, Date.now() - this.backendLastErrorLogMs >= opw && (this.backendLastErrorLogMs = Date.now(), this.logService.error("[Cursor Proclist Polling] Failed to send V2 metrics to backend; opening circuit", {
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
      let e;
      try {
        e = await this.cursorProclistService.takePendingUploadSamples();
      } catch (t) {
        this.logService.warn("[Cursor Proclist Polling] Failed to take pending upload samples:", t);
        return;
      }
      e.length !== 0 && (this.logService.info(`[Cursor Proclist Polling] Replaying ${e.length} stashed sample(s) after transport recovery`), this.backendQueue = [...e, ...this.backendQueue], this.drainBackendQueue());
    }
    async hashProcessName(e) {
      try {
        const n = new TextEncoder().encode(e),
          i = await crypto.subtle.digest("SHA-256", n);
        return Array.from(new Uint8Array(i)).map(o => o.toString(16).padStart(2, "0")).join("");
      } catch (t) {
        return this.logService.error("[Cursor Proclist Polling] Failed to hash process name:", t), "";
      }
    }
    sanitizeProcessName(e) {
      return tpw(e);
    }
    async sendSampleToBackend(e) {
      let t = 0;
      for (const o of e.rows) t += o.memoryDuringPeakMb;
      this.logService.debug(`[Cursor Proclist] sending sample: peakMem=${t.toFixed(1)}MB processes=${e.rows.length} subsamples=${e.num_subsamples}`);
      const n = await this.backendClient.get(),
        i = dp === Wl.Macintosh ? "darwin" : dp === Wl.Windows ? "win32" : "linux",
        r = await Promise.all(e.rows.map(async o => {
          const a = o.name,
            c = this.sanitizeProcessName(a),
            l = await this.hashProcessName(a);
          return new dso({
            pid: o.pid,
            ppid: o.ppid,
            processName: c,
            extensionId: o.extensionId ?? "",
            processNameHash: l,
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
        s = new uso({
          sampleStart: BigInt(e.sample_start),
          sampleEnd: BigInt(e.sample_end),
          numSubsamples: e.num_subsamples,
          sessionId: e.session_id,
          rows: r,
          os: i,
          arch: Ffe,
          clientVersion: this.productService.version,
          origin: e.origin ?? "local"
        });
      await n.reportProcessMetricsV2(s);
    }
    async fetchRemoteSample() {
      const e = this.remoteAgentService.getConnection();
      if (!e) return null;
      try {
        return (await e.withChannel(rGm, async n => await n.call("createSample"))) || null;
      } catch (t) {
        return this.logService.trace("[Cursor Proclist] Remote sample not available:", t), null;
      }
    }
    async getRemoteOs() {
      try {
        const e = await this.remoteAgentService.getEnvironment();
        if (!e) return "unknown";
        switch (e.os) {
          case 1:
            return "win32";
          case 2:
            return "darwin";
          case 3:
            return "linux";
          default:
            return "unknown";
        }
      } catch (e) {
        return this.logService.trace("[Cursor Proclist] Could not fetch remote OS:", e), "unknown";
      }
    }
    async getRemoteOsWithTimeout() {
      return Promise.race([this.getRemoteOs(), $l(apw).then(() => "unknown")]);
    }
    async applyConfigToRemote(e) {
      const t = this.remoteAgentService.getConnection();
      if (t) try {
        await t.withChannel(rGm, async n => {
          await n.call("applyConfig", e), this.logService.debug("[Cursor Proclist] Config applied to remote server");
        });
      } catch (n) {
        this.logService.trace("[Cursor Proclist] Remote server does not support proclist (expected if server not updated):", n);
      }
    }
    filterSampleArgv(e) {
      for (const t of e.rows) {
        if (!t.argv || t.argv.length === 0) continue;
        if (t.name !== "git" && !t.name.endsWith("/git")) {
          t.argv = void 0;
          continue;
        }
        const n = t.argv.slice(1).map(i => {
          const r = i.includes("=") ? i.substring(0, i.indexOf("=")) : i;
          return npw.has(r) ? r !== i ? `${r}=<...>` : i : "<...>";
        });
        t.argv = n.filter((i, r) => i !== "<...>" || n[r - 1] !== "<...>");
      }
    }
    dispose() {
      this.stopPolling(), this.resetBackendSendState(), super.dispose();
    }
  };
WDt.ID = "workbench.contrib.cursorProclistPolling", WDt.INIT_DELAY_MS = 1e4, WDt = re([C(0, g5a), C(1, Gn), C(2, wt), C(3, Ko), C(4, zr), C(5, Jd), C(6, Xs), C(7, YLe), C(8, Bxe)], WDt), ls(WDt.ID, WDt, ds.Eventually), I(), we(), ms(), Xn(), ro(), Ks(), Lhe();
var cpw = 10,
  lpw = 300,
  Eqm = 10,
  fni = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.gcTraceService = e, this.logService = t, this.experimentService = n, this.clientNumericMetricsService = i, this.isHandlingConfigChange = !1, this.initialize();
    }
    async initialize() {
      this._register(this.experimentService.onDidChangeGates(e => {
        e.changedConfigs && !e.changedConfigs.has("gc_trace_control") || this.handleDynamicConfigChange();
      }));
      try {
        if (this.config = this.loadStatsigConfig(), !this.config.enabled) {
          this.logService.info("[GC Trace Polling] Disabled by config");
          return;
        }
        await this.gcTraceService.applyConfig(this.config), this.logService.debug("[GC Trace Polling] Config applied to Main process"), this.startPolling();
      } catch (e) {
        this.logService.error("[GC Trace Polling] Initialization failed:", e);
      }
    }
    async handleDynamicConfigChange() {
      if (this.isHandlingConfigChange) {
        this.logService.trace("[GC Trace Polling] Already handling a config change, skipping");
        return;
      }
      this.isHandlingConfigChange = !0;
      try {
        const e = this.config;
        let t;
        try {
          t = this.loadStatsigConfig();
        } catch (r) {
          this.logService.error("[GC Trace Polling] Failed to reload config:", r);
          return;
        }
        if (this.config = t, !t.enabled) {
          e?.enabled && this.logService.info("[GC Trace Polling] Disabled by dynamic config change"), this.stopPolling(), await this.gcTraceService.applyConfig(t);
          return;
        }
        if (e !== void 0 && !e.enabled) {
          this.logService.info("[GC Trace Polling] Enabled by dynamic config change"), await this.gcTraceService.applyConfig(t), this.startPolling();
          return;
        }
        if (!e) return;
        e.drainIntervalSec !== t.drainIntervalSec && (this.logService.info("[GC Trace Polling] Drain interval changed"), await this.gcTraceService.applyConfig(t), this.startPolling());
      } finally {
        this.isHandlingConfigChange = !1;
      }
    }
    loadStatsigConfig() {
      try {
        const e = this.experimentService.getDynamicConfig("gc_trace_control", {
            disableExposureLog: !1
          }),
          t = !!(e?.enabled ?? !1),
          n = this.clampNumber(e?.drain_interval_sec, 120, cpw, lpw);
        return {
          enabled: t,
          drainIntervalSec: n
        };
      } catch (e) {
        return this.logService.warn("[GC Trace Polling] Failed to load config from Statsig, defaulting to disabled:", e), {
          enabled: !1,
          drainIntervalSec: 0
        };
      }
    }
    clampNumber(e, t, n, i) {
      return Math.max(n, Math.min(i, typeof e == "number" ? e : t));
    }
    stopPolling() {
      this.pollTimer !== void 0 && (rn.clearInterval(this.pollTimer), this.pollTimer = void 0, this.logService.debug("[GC Trace Polling] Stopped polling"));
    }
    startPolling() {
      if (!this.config) {
        this.logService.warn("[GC Trace Polling] Cannot start polling: config not loaded");
        return;
      }
      this.stopPolling();
      const e = (this.config.drainIntervalSec + Eqm) * 1e3;
      this.pollTimer = rn.setInterval(() => {
        this.poll();
      }, e), this.logService.info(`[GC Trace Polling] Started polling (every ${this.config.drainIntervalSec + Eqm}s)`);
    }
    async poll() {
      try {
        const e = await this.gcTraceService.getMeasurements();
        if (e.length === 0) return;
        for (const t of e) t.allocRateMBs !== void 0 && this.clientNumericMetricsService.report("gc.trace.allocRateMBs", t.allocRateMBs), t.liveHeapMB !== void 0 && this.clientNumericMetricsService.report("gc.trace.liveHeapMB", t.liveHeapMB);
        this.logService.debug(`[GC Trace Polling] Reported ${e.length} measurements`);
      } catch (e) {
        this.logService.error("[GC Trace Polling] Error during poll:", e);
      }
    }
    dispose() {
      this.stopPolling(), super.dispose();
    }
  };
fni.ID = "workbench.contrib.gcTracePolling", fni = re([C(0, sGm), C(1, Gn), C(2, zr), C(3, fZ)], fni), ls(fni.ID, fni, ds.Eventually), I(), ms(), I(), ro(), we(), nt(), Mn(), Xn(), Xa(), Tp(), ea(), jr(), lT(), wo(), BN(), Mp(), Ks(), A_(), qn(), rzt(), E9t();