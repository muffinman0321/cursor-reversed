_getExtensionHostFriendlyName(e) {
    if (e.role === void 0) return "Extension Host";
    switch (e.role) {
      case 1:
        return "Retrieval Extension Host";
      case 4:
        return "Always Local Extension Host";
      case 2:
        return "Agent Extension Host";
      case 5:
        return "Local Agent Runtime Extension Host";
      case 3:
        return "User Extensions Host";
      default:
        {
          const t = e.role;
          return `${dL(t)} Extension Host`;
        }
    }
  }
  async _reportExtensionHostUnresponsive(e) {
    const t = Date.now(),
      n = this._getRpcHistoryAttachmentForUnresponsiveEvent(e, t);
    let i = [],
      r = !1;
    try {
      i = await this._getGatedUnresponsiveExtHostAttachments(e, s => r = s);
    } catch (s) {
      this._logService.warn("[ExtensionService] Failed to collect unresponsive extension host attachments", s);
    }
    this._withAgentHostModuleScope(s => {
      const o = ["extension-host-unresponsive", F0(e.kind)];
      e.role && o.push(dL(e.role)), s.setFingerprint(o), s.setTag("error_type", "extension-host-unresponsive"), s.setTag("extension_host_kind", F0(e.kind)), e.role && s.setTag("extension_host_role", dL(e.role)), dKn(s, e.remoteAuthority), s.setTag("ext_host_rpc.channel_history_attachment", n.status), n.diagnosticsError !== void 0 && s.setTag("ext_host_rpc.diagnostics_error", n.diagnosticsError), n.diagnostics !== void 0 && (s.setTag("ext_host_rpc.pending_rpc_replies_count", n.diagnostics.pendingRPCRepliesCount), s.setTag("ext_host_rpc.unacknowledged_count", n.diagnostics.unacknowledgedCount), s.setTag("ext_host_rpc.distinct_pending_method_count", n.diagnostics.distinctPendingMethodCount), s.setTag("ext_host_rpc.oldest_pending_method_age_ms", n.diagnostics.oldestPendingMethodAgeMs), s.setTag("ext_host_rpc.oldest_pending_method_name", n.diagnostics.oldestPendingMethodName), s.setTag("ext_host_rpc.oldest_actionable_pending_method_age_ms", n.diagnostics.oldestActionablePendingMethodAgeMs ?? null), s.setTag("ext_host_rpc.oldest_actionable_pending_method_name", n.diagnostics.oldestActionablePendingMethodName ?? null), s.setTag("ext_host_rpc.started_unacknowledged_count", n.diagnostics.startedUnacknowledgedCount ?? 0), s.setTag("ext_host_rpc.oldest_started_unacknowledged_method_age_ms", n.diagnostics.oldestStartedUnacknowledgedMethodAgeMs ?? null), s.setTag("ext_host_rpc.oldest_started_unacknowledged_method_name", n.diagnostics.oldestStartedUnacknowledgedMethodName ?? null), r && (s.setTag("oldest_pending_rpc_age_ms", String(n.diagnostics.oldestPendingMethodAgeMs ?? "none")), s.setTag("oldest_pending_rpc_method", n.diagnostics.oldestPendingMethodName ?? "none"), s.setTag("oldest_actionable_pending_rpc_age_ms", String(n.diagnostics.oldestActionablePendingMethodAgeMs ?? "none")), s.setTag("oldest_actionable_pending_rpc_method", n.diagnostics.oldestActionablePendingMethodName ?? "none"), s.setTag("started_unacknowledged_rpcs", String(n.diagnostics.startedUnacknowledgedCount ?? 0)), s.setTag("oldest_started_unacknowledged_rpc_age_ms", String(n.diagnostics.oldestStartedUnacknowledgedMethodAgeMs ?? "none")), s.setTag("oldest_started_unacknowledged_rpc_method", n.diagnostics.oldestStartedUnacknowledgedMethodName ?? "none"), s.setTag("unacked_rpcs", String(n.diagnostics.unacknowledgedCount)))), u2(new Error(`Extension host (${e.friendyName}) is unresponsive.`), {
        attachments: [...n.attachments, ...i]
      });
    }), r && this._reportExtensionHostResourceCountersWindowFollowUp(e, t);
  }
  async _reportExtensionHostResourceCountersWindowFollowUp(e, t) {
    try {
      if (await $l(5e3), !(await this._isUnresponsiveExtHostEnhancedAttachmentsGateEnabled({
        disableExposureLog: !0
      }))) return;
      const i = eIy(e.pid, t);
      if (i === void 0) return;
      this._withAgentHostModuleScope(r => {
        const s = ["extension-host-unresponsive-resource-counters-window", F0(e.kind)];
        e.role && s.push(dL(e.role)), r.setFingerprint(s), r.setTag("error_type", "extension-host-unresponsive-resource-counters-window"), r.setTag("extension_host_kind", F0(e.kind)), e.role && r.setTag("extension_host_role", dL(e.role)), dKn(r, e.remoteAuthority), r.setTag("unresponsive_detected_at_time_ms", String(t)), u2(new Error(`Extension host (${e.friendyName}) resource counter window after unresponsive detection.`), {
          attachments: [this._createJsonAttachment("ext-host-resource-counters-window.json", {
            schemaVersion: 1,
            source: "renderer-buffered-ext-host-updates",
            description: "Extension host CPU/resource/memory counters selected at T-1s, T+0, and T+5s around unresponsive detection. Missing target samples mean the extension host stopped sending updates.",
            snapshot: i
          })]
        });
      });
    } catch (n) {
      this._logService.warn("[ExtensionService] Failed to report extension host resource counter window follow-up", n);
    }
  }
  async _getGatedUnresponsiveExtHostAttachments(e, t) {
    const n = aHp(e.pid);
    let i = !1;
    try {
      i = await this._isUnresponsiveExtHostEnhancedAttachmentsGateEnabled({
        disableExposureLog: !1
      });
    } catch (l) {
      this._logService.warn("[ExtensionService] Failed to check unresponsive extension host enhanced attachments gate", l);
    }
    if (t?.(i), !i) return [];
    const r = [],
      s = JEy();
    if (s !== void 0) try {
      r.push(this._createJsonAttachment("renderer-health-on-ext-host-unresponsive.json", {
        schemaVersion: 1,
        source: "renderer-local-buffer",
        description: "Renderer health at the moment the renderer declared the extension host unresponsive. Use this to distinguish extension-host stalls from renderer stalls.",
        snapshot: s
      }));
    } catch (l) {
      this._logService.info("[ExtensionService] Failed to create renderer health attachment for unresponsive extension host", l);
    }
    if (n?.eventLoopDelayHistory !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-event-loop-delay-history-buffered.json", {
        schemaVersion: 1,
        source: "renderer-buffered-ext-host-update",
        description: "Most recent event-loop delay history snapshot received by the renderer before declaring the extension host unresponsive. This is available even if the extension host cannot answer new RPCs.",
        extHostPid: n.extHostPid,
        capturedAtTimeMs: n.capturedAtTimeMs,
        snapshot: n.eventLoopDelayHistory
      }));
    } catch (l) {
      this._logService.info("[ExtensionService] Failed to create buffered event-loop delay history attachment for unresponsive extension host", l);
    }
    if (n?.activeResources !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-active-resources-buffered.json", {
        schemaVersion: 1,
        source: "renderer-buffered-ext-host-update",
        description: "Most recent sanitized active resource and handle inventory received by the renderer before declaring the extension host unresponsive. This is available even if the extension host cannot answer new RPCs.",
        extHostPid: n.extHostPid,
        capturedAtTimeMs: n.capturedAtTimeMs,
        snapshot: n.activeResources
      }));
    } catch (l) {
      this._logService.info("[ExtensionService] Failed to create buffered active resource attachment for unresponsive extension host", l);
    }
    if (n?.childProcesses !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-child-processes-buffered.json", {
        schemaVersion: 1,
        source: "renderer-buffered-ext-host-update",
        description: "Most recent active ChildProcess inventory received by the renderer before declaring the extension host unresponsive. This is available even if the extension host cannot answer new RPCs.",
        extHostPid: n.extHostPid,
        capturedAtTimeMs: n.capturedAtTimeMs,
        snapshot: n.childProcesses
      }));
    } catch (l) {
      this._logService.info("[ExtensionService] Failed to create buffered child process attachment for unresponsive extension host", l);
    }
    const [o, a, c] = await Promise.allSettled([op(e.dumpRecentEventLoopDelay(), NBa), op(e.dumpActiveResources(), NBa), op(e.dumpChildProcesses(), NBa)]);
    if (o.status === "fulfilled" && o.value !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-event-loop-delay-history-on-unresponsive.json", {
        schemaVersion: 1,
        source: "on-unresponsive-rpc",
        description: "Best-effort event-loop delay history snapshot requested when the renderer declared the extension host unresponsive. Missing if the extension host could not answer quickly.",
        extHostPid: e.pid,
        snapshot: o.value
      }));
    } catch (l) {
      this._logService.info("[ExtensionService] Failed to create on-unresponsive RPC event-loop delay history attachment", l);
    } else o.status === "rejected" && this._logService.info("[ExtensionService] Failed to request event-loop delay history from unresponsive extension host", o.reason);
    if (a.status === "fulfilled" && a.value !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-active-resources-on-unresponsive.json", {
        schemaVersion: 1,
        source: "on-unresponsive-rpc",
        description: "Best-effort sanitized active resource and handle inventory requested when the renderer declared the extension host unresponsive. Missing if the extension host could not answer quickly.",
        extHostPid: e.pid,
        snapshot: a.value
      }));
    } catch (l) {
      this._logService.info("[ExtensionService] Failed to create on-unresponsive RPC active resource attachment", l);
    } else a.status === "rejected" && this._logService.info("[ExtensionService] Failed to request active resource inventory from unresponsive extension host", a.reason);
    if (c.status === "fulfilled" && c.value !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-child-processes-on-unresponsive.json", {
        schemaVersion: 1,
        source: "on-unresponsive-rpc",
        description: "Best-effort active ChildProcess inventory requested when the renderer declared the extension host unresponsive. Missing if the extension host could not answer quickly.",
        extHostPid: e.pid,
        snapshot: c.value
      }));
    } catch (l) {
      this._logService.info("[ExtensionService] Failed to create on-unresponsive RPC child process attachment", l);
    } else c.status === "rejected" && this._logService.info("[ExtensionService] Failed to request child process inventory from unresponsive extension host", c.reason);
    return r;
  }
  _createJsonAttachment(e, t) {
    return {
      filename: e,
      data: new TextEncoder().encode(JSON.stringify(t, null, 2)),
      contentType: "application/json"
    };
  }
  _getRpcHistoryAttachmentForUnresponsiveEvent(e, t) {
    let n;
    try {
      n = e.getRpcProtocolDiagnostics();
    } catch (r) {
      return {
        attachments: [],
        diagnosticsError: Rg(r),
        status: "error"
      };
    }
    const i = n?.rpcChannelHistory;
    return i === void 0 ? {
      attachments: [],
      diagnostics: n,
      status: "unavailable"
    } : t - this._lastUnresponsiveRpcHistoryAttachmentAt < Etw ? {
      attachments: [],
      diagnostics: n,
      status: "throttled"
    } : (this._lastUnresponsiveRpcHistoryAttachmentAt = t, {
      attachments: [{
        filename: "rpc-channel-history.json",
        data: new TextEncoder().encode(JSON.stringify(i, null, 2)),
        contentType: "application/json"
      }],
      diagnostics: n,
      status: "attached"
    });
  }
  _captureExtensionHostDiagnosticsOnUnresponsive(e) {
    if (e.kind !== 1) return;
    const t = this._getExtensionHostKey(e);
    this._capturedUnresponsiveSamples.has(t) || (this._capturedUnresponsiveSamples.add(t), this._isCollectSampleForUnresponsiveExtHostGateEnabled().then(async n => {
      if (!n) return;
      const i = this._getExtensionHostFriendlyName(e),
        r = e.pid,
        [s, o] = await Promise.all([this._captureExtensionHostMacosSample(e, i, r), this._captureExtensionHostJsProfile(e, i, t)]);
      if (!s && !o) return;
      const a = k(12694, null, i, String(r ?? "unknown")),
        c = Zr(this._environmentService.logsHome, "exthost-samples");
      this._notificationService.prompt(_i.Info, a, [{
        label: k(12695, null),
        run: () => {
          this._instantiationService.invokeFunction(l => {
            l.get(Wn).executeCommand("revealFileInOS", c);
          });
        }
      }]);
    }).catch(n => {
      this._logService.warn("[ExtensionService] Failed to capture extension host diagnostics", n);
    }));
  }
  async _captureExtensionHostMacosSample(e, t, n) {
    if (Di) {
      if (typeof n != "number" || n <= 0) {
        this._logService.info("[ExtensionService] Cannot capture macOS sample: extension host pid not available");
        return;
      }
      try {
        const i = this._instantiationService.invokeFunction(s => s.get(bWm));
        return (await i.isAvailable()) ? (await i.captureProcessSample(n, "exthost-unresponsive", 3, `${t} (${e.friendyName}) is unresponsive.`)) ?? void 0 : void 0;
      } catch (i) {
        this._logService.warn("[ExtensionService] Failed to capture extension host macOS sample", i);
        return;
      }
    }
  }
  async _captureExtensionHostJsProfile(e, t, n) {
    let i;
    try {
      i = await e.getInspectPort(!0);
    } catch {
      this._logService.info("[ExtensionService] Cannot capture JS profile: failed to get inspect port");
      return;
    }
    if (!i) {
      this._logService.info("[ExtensionService] Cannot capture JS profile: inspector not available");
      return;
    }
    let r;
    try {
      r = this._instantiationService.invokeFunction(f => f.get(zMr));
    } catch {
      this._logService.info("[ExtensionService] Cannot capture JS profile: IV8InspectProfilingService not available");
      return;
    }
    this._logService.info(`[ExtensionService] Starting JS CPU profile for unresponsive ${t} (inspector ${i.host}:${i.port})`);
    let s;
    try {
      s = await r.startProfiling({
        host: i.host,
        port: i.port
      });
    } catch (f) {
      this._logService.warn("[ExtensionService] Failed to start JS profiling session", f);
      return;
    }
    const o = 5e3;
    await new Promise(f => setTimeout(f, o));
    let a;
    try {
      a = await r.stopProfiling(s);
    } catch (f) {
      this._logService.warn("[ExtensionService] Failed to stop JS profiling session", f);
      return;
    }
    const c = JSON.stringify(a),
      l = new Date().toISOString().replace(/[:.]/g, "-"),
      u = `exthost-unresponsive-jsprofile-${n}-${l}.cpuprofile`,
      h = Zr(this._environmentService.logsHome, "exthost-samples", u);
    try {
      await this._fileService.writeFile(h, Ai.fromString(c)), this._logService.info(`[ExtensionService] JS CPU profile saved: ${h.toString()}`);
    } catch (f) {
      this._logService.warn("[ExtensionService] Failed to save JS CPU profile", f);
      return;
    }
    const p = `${t} (${e.friendyName}) is unresponsive (JS profile).`;
    let g;
    try {
      (await this._isUnresponsiveExtHostEnhancedAttachmentsGateEnabled({
        disableExposureLog: !1
      })) && (g = e.getRpcProtocolDiagnostics());
    } catch (f) {
      this._logService.info("[ExtensionService] Failed to read RPC diagnostics for JS profile event", f);
    }
    return this._withAgentHostModuleScope(f => {
      f.setTag("error_type", "extension-host-unresponsive-jsprofile"), f.setTag("extension_host_kind", F0(e.kind)), e.role && f.setTag("extension_host_role", dL(e.role)), dKn(f, e.remoteAuthority), g !== void 0 && (f.setTag("oldest_pending_rpc_age_ms", String(g.oldestPendingMethodAgeMs ?? "none")), f.setTag("oldest_pending_rpc_method", g.oldestPendingMethodName ?? "none"), f.setTag("oldest_actionable_pending_rpc_age_ms", String(g.oldestActionablePendingMethodAgeMs ?? "none")), f.setTag("oldest_actionable_pending_rpc_method", g.oldestActionablePendingMethodName ?? "none"), f.setTag("started_unacknowledged_rpcs", String(g.startedUnacknowledgedCount ?? 0)), f.setTag("oldest_started_unacknowledged_rpc_age_ms", String(g.oldestStartedUnacknowledgedMethodAgeMs ?? "none")), f.setTag("oldest_started_unacknowledged_rpc_method", g.oldestStartedUnacknowledgedMethodName ?? "none"), f.setTag("unacked_rpcs", String(g.unacknowledgedCount))), u2(new Error(p), {
        attachments: [{
          filename: u,
          data: c,
          contentType: "application/json"
        }]
      });
    }), h.fsPath;
  }
  _isCollectSampleForUnresponsiveExtHostGateEnabled() {
    return Promise.resolve(!1);
  }
  _isUnresponsiveExtHostEnhancedAttachmentsGateEnabled(e = {
    disableExposureLog: !1
  }) {
    return Promise.resolve(!1);
  }
  _agentHostModuleReport() {}
  _withAgentHostModuleScope(e) {
    f5(t => {
      Pkm(t, this._agentHostModuleReport()), e(t);
    });
  }
  _hostsCursorAlwaysLocal(e) {
    return e.kind === 1 && e.containsExtension(new Bu(SFm));
  }
  _mayHaveDebuggerAttached() {
    return this._environmentService.isExtensionDevelopment || this._environmentService.debugExtensionHost.port !== null || this._userRequestedLocalInspector || this._configurationService.getValue("application.experimental.extensionMonitor.enabled") === !0;
  }
  async _killUnresponsiveTransportExtensionHost(e) {
    if (this._mayHaveDebuggerAttached()) {
      this._logService.info(`Extension host (${e.friendyName}) stayed unresponsive, but a debugger may be attached. Not killing it.`);
      return;
    }
    this._logService.warn(`Extension host (${e.friendyName}) runs cursor-always-local and stayed unresponsive for ${AWm}ms. Killing it so it restarts.`);
    let t;
    try {
      t = await this._killLocalExtensionHostProcess(e);
    } catch (n) {
      this._logService.error(`Failed to kill unresponsive extension host (${e.friendyName}).`, n);
      return;
    }
    t && this._withAgentHostModuleScope(n => {
      n.setFingerprint(["extension-host-unresponsive-kill", F0(e.kind)]), n.setTag("error_type", "extension-host-unresponsive-kill"), n.setTag("extension_host_kind", F0(e.kind)), e.role && n.setTag("extension_host_role", dL(e.role)), u2(new Error(`Killed extension host (${e.friendyName}) after it stayed unresponsive.`));
    });
  }
  async _killLocalExtensionHostProcess(e) {
    return !1;
  }
  _onExtensionHostWatchdogUnresponsive(e, t) {
    this._logService.info(`Extension host watchdog reported (${e.friendyName}) is unresponsive. Reason: ${t.reason}.`), this._withAgentHostModuleScope(n => {
      const i = ["extension-host-watchdog-unresponsive", F0(e.kind)];
      e.role && i.push(dL(e.role)), n.setFingerprint(i), n.setTag("error_type", "extension-host-watchdog-unresponsive"), n.setTag("extension_host_kind", F0(e.kind)), e.role && n.setTag("extension_host_role", dL(e.role)), dKn(n, e.remoteAuthority), n.setTag("watchdog_reason", t.reason), n.setTag("watchdog_timeout_ms", t.timeoutMs.toString()), n.setTag("extension_host_pid", t.extensionHostPid.toString()), n.setTag("watchdog_pid", t.watchdogPid.toString()), n.setContext("watchdog", {
        timestamp: t.timestamp
      }), u2(new Error(`[WATCHDOG] Extension host (${e.friendyName}) is unresponsive.`));
    });
  }
  _reportExtensionHostCrash(e, t, n, i) {
    if (t === 55) {
      this._logService.info(`Extension host (${e.friendyName}) exited with a version mismatch. Not reporting a crash.`);
      return;
    }
    const r = n ?? "null",
      s = [];
    for (const o of this._extensionStatus.values()) o.activationStarted && e.containsExtension(o.id) && s.push(o.id.value);
    this._onDidExtensionHostCrash.fire({
      extensionHostKind: e.kind,
      extensionHostRole: e.role,
      code: t ?? Itw,
      signal: r,
      ...(i !== void 0 ? {
        processCrashReason: i
      } : {}),
      friendlyName: e.friendyName,
      remoteAuthority: e.remoteAuthority,
      activatedExtensionIds: s
    });
  }
  _expectExtensionHostTeardown(e, t) {
    this._expectedTeardownReasons.add(e), t !== void 0 && this._timedTeardownExpirations.set(e, nl(() => this._unexpectExtensionHostTeardown(e), t));
  }
  _unexpectExtensionHostTeardown(e) {
    this._teardownIsPermanent || this._expectedTeardownReasons.delete(e) && (this._timedTeardownExpirations.deleteAndDispose(e), this._expectedTeardownReasons.size === 0 && this._reapedHostDuringExpectedTeardown && (this._reapedHostDuringExpectedTeardown = !1, this._logService.info(`Restarting extension hosts that exited during an aborted teardown (${e}).`), this._startMissingExtensionHosts()));
  }
  _isExtensionHostTeardownExpected() {
    return this._teardownIsPermanent || this._lifecycleService.willShutdown || this._expectedTeardownReasons.size > 0;
  }
  _onExtensionHostCrashOrExit(e, t, n, i) {
    const r = t ?? 0,
      s = n ?? "null",
      o = i ? `, processCrashReason: ${i}` : "";
    if (this._isExtensionHostTeardownExpected()) {
      this._logService.info(`Extension host (${e.friendyName}) exited during expected window/session teardown. Code: ${r}, Signal: ${s}${o}`), this._reapedHostDuringExpectedTeardown = !0, this._doStopExtensionHost(e);
      return;
    }
    if (e.kind === 1 && wWm(r)) {
      this._logService.info(`Extension host (${e.friendyName}) exited during Windows session teardown. Code: ${r}, Signal: ${s}${o}`), this._doStopExtensionHost(e);
      return;
    }
    const a = tJt(this._environmentService).isExtensionDevHost;
    if (e.kind === 3 && a) {
      this._onRemoteExtensionDevHostExit(e, s, r).catch(c => {
        this._logService.error("Failed to process remote extension development host exit.", c);
      });
      return;
    }
    if (e.kind === 1 && r === 55 && (this._localProcessHostVersionMismatch = !0), e.kind !== 3 && this._reportExtensionHostCrash(e, r, s, i), !a) {
      this._onExtensionHostCrashed(e, r, s);
      return;
    }
    this._onExtensionHostExit(r);
  }
  _onExtensionHostCrashed(e, t, n) {
    console.error(`Extension host (${e.friendyName}) terminated unexpectedly. Code: ${t}, Signal: ${n}`), e.kind === 1 ? this._shouldRecoverExtensionHostInIsolation(e) ? this._doStopExtensionHost(e) : this._crashStopExtensionHosts = this._doStopExtensionHosts() : e.kind === 3 && (e.disposeCustomers(), n && this._onRemoteExtensionHostCrashed(e, n).catch(i => {
      this._logService.error("Failed to process remote extension host crash.", i);
    }), this._extensionHostManagers.stopOne(e).catch(i => {
      this._logService.error("Failed to stop crashed remote extension host.", i);
    }));
  }
  _shouldRecoverExtensionHostInIsolation(e) {
    return e.kind !== 1 ? !1 : !!(e.role === 2 || e.role === 1 || e.role === 4 || e.role === 5 || e.role === 3 && this._isUserHostIsolatedRecoveryEnabled() && !this._extensionHostContainsActiveAuthorityResolver(e));
  }
  _isUserHostIsolatedRecoveryEnabled() {
    return !1;
  }
  _extensionHostContainsActiveAuthorityResolver(e) {
    const t = this._environmentService.remoteAuthority;
    if (!t) return !1;
    const n = t.indexOf("+");
    if (n === -1) return !1;
    const i = t.substring(0, n),
      r = this._registry.getExtensionDescriptionsForActivationEvent(`onResolveRemoteAuthority:${i}`);
    for (const s of r) if (e.containsExtension(s.identifier)) return !0;
    return !1;
  }
  _getExtensionHostExitInfoWithTimeout(e) {
    return new Promise((t, n) => {
      const i = setTimeout(() => {
        n(new Error("getExtensionHostExitInfo timed out"));
      }, 2e3);
      this._remoteAgentService.getExtensionHostExitInfo(e).then(r => {
        clearTimeout(i), t(r);
      }, n);
    });
  }
  async _onRemoteExtensionDevHostExit(e, t, n) {
    let i = n;
    try {
      const r = await this._getExtensionHostExitInfoWithTimeout(t);
      MWm(r) && (this._reportExtensionHostCrash(e, r.code, r.signal), i = r.code ?? 1);
    } catch (r) {
      this._logService.error("Remote extension development host exited but no exit info was available.", r);
    }
    await this._onExtensionHostExit(i);
  }
  async _onRemoteExtensionHostCrashed(e, t) {
    const n = this._hasExtensionHostRecoveryHoldForDev(e);
    try {
      const i = await this._getExtensionHostExitInfoWithTimeout(t);
      i && this._logService.error(`Extension host (${e.friendyName}) terminated unexpectedly with code ${i.code}.`);
      const r = MWm(i);
      if (!n && !r) {
        this._remoteConnectionLossTracker.registerCrash(), this._remoteConnectionLossTracker.shouldAutomaticallyRestart() ? (this._logService.info("Remote extension host connection was lost without a crash on record. Quietly restarting the remote extension host."), this._startExtensionHostsIfNecessary(!1, Array.from(this._allRequestedActivateEvents.keys()))) : this._logService.error("Remote extension host connection was lost repeatedly without a crash on record. Not restarting the remote extension host again.");
        return;
      }
      r && i !== null && this._reportExtensionHostCrash(e, i.code, i.signal), this._logExtensionHostCrash(e), n || this._remoteCrashTracker.registerCrash(), n || this._remoteCrashTracker.shouldAutomaticallyRestart() ? (this._logService.info("Automatically restarting the remote extension host."), this._notificationService.status(k(12696, null), {
        hideAfter: 5e3
      }), await this._waitForExtensionHostRecoveryHoldForDev(e), this._startExtensionHostsIfNecessary(!1, Array.from(this._allRequestedActivateEvents.keys()))) : this._notificationService.prompt(_i.Error, k(12697, null), [{
        label: k(12698, null),
        run: () => {
          this._startExtensionHostsIfNecessary(!1, Array.from(this._allRequestedActivateEvents.keys()));
        }
      }]);
    } catch {
      n && this._clearExtensionHostRecoveryHoldForDev(e), this._logService.error("Remote extension host exited but no exit info was available. This may indicate a permanent disconnection.");
    }
  }
  _logExtensionHostCrash(e, t) {
    const n = t ?? (() => {
      const i = [];
      for (const r of this._extensionStatus.values()) r.activationStarted && e.containsExtension(r.id) && i.push(r.id);
      return i;
    })();
    n.length > 0 ? this._logService.error(`Extension host (${e.friendyName}) terminated unexpectedly. The following extensions were running: ${n.map(i => i.value).join(", ")}`) : this._logService.error(`Extension host (${e.friendyName}) terminated unexpectedly. No extensions were activated.`);
  }
  _startMissingExtensionHostsAfterCrashDelay(e) {
    const t = new We();
    this._delayedCrashRestart.value = t, nl(() => void this._crashStopExtensionHosts.finally(() => {
      if (!t.isDisposed) {
        if (this._isExtensionHostTeardownExpected()) {
          this._reapedHostDuringExpectedTeardown = !0;
          return;
        }
        this._startMissingExtensionHosts();
      }
    }), e, t);
  }
  async _restartExtensionHostAfterCrash(e) {
    if (await this._waitForExtensionHostRecoveryHoldForDev(e), this._shouldRecoverExtensionHostInIsolation(e)) {
      this._startMissingExtensionHosts();
      return;
    }
    return this.startExtensionHosts();
  }
  async startExtensionHosts(e) {
    this._delayedCrashRestart.clear(), await this._doStopExtensionHosts(), e && (await this._handleDeltaExtensions(new NDt(e.toAdd, e.toRemove, e))), await this._startExtensionHostsWithRegistryLock("startExtensionHosts", t => this._startExtensionHostsIfNecessary(!1, t));
  }
  async deltaExtensions(e) {
    await this._handleDeltaExtensions(new NDt(e.toAdd, e.toRemove, e));
  }
  activateByEvent(e, t = 0, n = () => {}, i) {
    return i?.throwIfAborted(), this._installedExtensionsReady.isOpen() ? (this._allRequestedActivateEvents.add(e), this._registry.containsActivationEvent(e) ? this._activateByEvent(e, t, n, i) : xWm) : (this._allRequestedActivateEvents.add(e), t === 1 ? this._activateByEvent(e, t, n, i) : (n(`activateByEvent:${e}:start`), j5e(this._installedExtensionsReady.wait(), "Installed extensions ready aborted", i).then(() => (n(`activateByEvent:${e}:wait:end`), this._activateByEvent(e, t, n, i).finally(() => {
      n(`activateByEvent:${e}:end`);
    })))));
  }
  _activateByEvent(e, t, n, i) {
    i?.throwIfAborted();
    const r = Promise.all(this._extensionHostManagers.map(s => s.activateByEvent(e, t, n, i))).then(() => {});
    return this._onWillActivateByEvent.fire({
      event: e,
      activation: r
    }), r;
  }
  activateById(e, t) {
    return this._activateById(e, t);
  }
  activationEventIsDone(e) {
    return this._installedExtensionsReady.isOpen() ? this._registry.containsActivationEvent(e) ? this._extensionHostManagers.every(t => t.activationEventIsDone(e)) : !0 : !1;
  }
  whenInstalledExtensionsRegistered() {
    return this._installedExtensionsReady.wait();
  }
  get extensions() {
    return this._registry.getAllExtensionDescriptions();
  }
  _getExtensionRegistrySnapshotWhenReady() {
    return this._installedExtensionsReady.wait().then(() => this._registry.getSnapshot());
  }
  getExtension(e) {
    return this._installedExtensionsReady.wait().then(() => this._registry.getExtensionDescription(e));
  }
  readExtensionPointContributions(e) {
    return this._installedExtensionsReady.wait().then(() => {
      const t = this._registry.getAllExtensionDescriptions(),
        n = [];
      for (const i of t) i.contributes && LBa.call(i.contributes, e.name) && n.push(new aRh(i, i.contributes[e.name]));
      return n;
    });
  }
  getExtensionsStatus() {
    const e = Object.create(null);
    if (this._registry) {
      const t = this._registry.getAllExtensionDescriptions();
      for (const n of t) {
        const i = this._extensionStatus.get(n.identifier);
        e[n.identifier.value] = {
          id: n.identifier,
          messages: i?.messages ?? [],
          messagesTotalCount: i?.messagesTotalCount ?? 0,
          activationStarted: i?.activationStarted ?? !1,
          activationTimes: i?.activationTimes ?? void 0,
          runtimeErrors: i?.runtimeErrors ?? [],
          runtimeErrorsTotalCount: i?.runtimeErrorsTotalCount ?? 0,
          runningLocation: this._runningLocations.getRunningLocation(n.identifier)
        };
      }
    }
    return e;
  }
  async getInspectPorts(e, t) {
    return t && e === 1 && (this._userRequestedLocalInspector = !0), (await Promise.all(this._getExtensionHostManagers(e).map(async i => {
      let r = await i.getInspectPort(t);
      if (r !== void 0) {
        const s = i.role !== void 0 ? dL(i.role) : "unknown";
        r = {
          ...r,
          devtoolsLabel: `${i.friendyName} ext: ${s}`
        };
      }
      return r;
    }))).filter(Pl);
  }
  async getExtensionHostsInfo(e, t) {
    const n = this._registry.getAllExtensionDescriptions();
    return (await Promise.all(this._getExtensionHostManagers(e).map(async r => {
      await r.ready();
      const s = await r.getInspectPort(t);
      if (!s) {
        t ? this._logService.warn(`[ExtensionService] No inspect port found for ${r.friendyName} after on-demand enable attempt. The host may not be attachable (e.g. remote ext host launched without --inspect-port=0, or tunnel creation failed).`) : this._logService.warn(`[ExtensionService] No inspect port found for ${r.friendyName} (tryEnableInspector=false).`);
        return;
      }
      const o = r.role !== void 0 ? dL(r.role) : "unknown",
        a = {
          ...s,
          devtoolsLabel: `${r.friendyName} ext: ${o}`
        },
        c = this._runningLocations.filterByExtensionHostManager(n, r);
      return {
        inspectInfo: a,
        isRemote: r.kind === 3,
        role: r.role !== void 0 ? dL(r.role) : void 0,
        extHostPid: r.pid,
        extensions: c.map(u => ({
          id: u.identifier.value,
          name: u.displayName || u.name,
          publisher: u.publisher,
          version: u.version,
          description: u.description,
          isBuiltin: u.isBuiltin,
          isUnderDevelopment: u.isUnderDevelopment,
          extensionLocation: u.extensionLocation,
          main: u.main,
          browser: u.browser
        }))
      };
    }))).filter(Pl);
  }
  async setRemoteEnvironment(e) {
    await this._extensionHostManagers.map(t => t.setRemoteEnvironment(e));
  }
  async healthcheckRemoteExtensionHosts(e, t) {
    const n = this._extensionHostManagers.filter(c => c.kind === 3 && c.remoteAuthority === e),
      i = n.map(c => c.healthcheck(t)).filter(Pl);
    if (i.length === 0) return "absent";
    const r = await Promise.allSettled(i),
      s = this._extensionHostManagers.filter(c => c.kind === 3 && c.remoteAuthority === e);
    if (!(s.length === n.length && s.every((c, l) => c === n[l]))) return "stale";
    const a = r.find(c => c.status === "rejected");
    if (a) throw a.reason;
    return "responsive";
  }
  _safeInvokeIsEnabled(e) {
    try {
      return this._extensionEnablementService.isEnabled(e);
    } catch {
      return !1;
    }
  }
  _doHandleExtensionPoints(e, t, n) {
    const i = Object.create(null);
    for (const l of e) if (l.contributes) for (const u in l.contributes) LBa.call(l.contributes, u) && (i[u] = !0);
    for (const l of n?.forceHandleExtensionPoints ?? []) i[l] = !0;
    const r = new WeakRef(this),
      s = l => r.deref()?._handleExtensionPointMessage(l),
      o = this._registry.getAllExtensionDescriptions(),
      a = Iw.getExtensionPoints(),
      c = this._getGlassExtensionPointScope();
    Vl(t ? "code/willHandleResolverExtensionPoints" : "code/willHandleExtensionPoints");
    for (const l of a) n?.skipExtensionPoints?.includes(l.name) || i[l.name] && (!t || l.canHandleResolver) && (Vl(`code/willHandleExtensionPoint/${l.name}`), Ice._handleExtensionPoint(l, o, s, c), Vl(`code/didHandleExtensionPoint/${l.name}`));
    Vl(t ? "code/didHandleResolverExtensionPoints" : "code/didHandleExtensionPoints");
  }
  _getOrCreateExtensionStatus(e) {
    return this._extensionStatus.has(e) || this._extensionStatus.set(e, new Btw(e)), this._extensionStatus.get(e);
  }
  _handleExtensionPointMessage(e) {
    this._getOrCreateExtensionStatus(e.extensionId).addMessage(e);
    const n = this._registry.getExtensionDescription(e.extensionId),
      i = `[${e.extensionId.value}]: ${e.message}`;
    e.type === _i.Error ? (n && n.isUnderDevelopment && this._notificationService.notify({
      severity: _i.Error,
      message: i
    }), this._logService.error(i)) : e.type === _i.Warning ? (n && n.isUnderDevelopment && this._notificationService.notify({
      severity: _i.Warning,
      message: i
    }), this._logService.warn(i)) : this._logService.info(i);
  }
  static _handleExtensionPoint(e, t, n, i) {
    const r = [];
    for (const s of t) s.contributes && LBa.call(s.contributes, e.name) && r.push({
      description: s,
      value: s.contributes[e.name],
      collector: new pBb(n, s, e.name)
    });
    i === KOp ? e.acceptUsers(r) : e.acceptUsersInGlassScope(r, i);
  }
  _acquireInternalAPI(e) {
    return {
      _activateById: (t, n) => this._activateById(t, n),
      _onWillActivateExtension: t => this._onWillActivateExtension(t, e.runningLocation),
      _onDidActivateExtension: (t, n, i, r, s) => this._onDidActivateExtension(t, n, i, r, s),
      _onDidActivateExtensionError: (t, n) => this._onDidActivateExtensionError(t, n),
      _onExtensionRuntimeError: (t, n) => this._onExtensionRuntimeError(t, n)
    };
  }
  async _activateById(e, t) {
    if (!(await Promise.all(this._extensionHostManagers.map(r => r.activate(e, t)))).some(r => r)) throw new Error(`Unknown extension ${e.value}`);
  }
  _onWillActivateExtension(e, t) {
    this._runningLocations.set(e, t), this._getOrCreateExtensionStatus(e).onWillActivate();
  }
  _onDidActivateExtension(e, t, n, i, r) {
    this._getOrCreateExtensionStatus(e).setActivationTimes(new oRh(t, n, i, r)), this._onDidChangeExtensionsStatus.fire([e]);
  }
  _onDidActivateExtensionError(e, t) {}
  _onExtensionRuntimeError(e, t) {
    this._getOrCreateExtensionStatus(e).addRuntimeError(t), this._onDidChangeExtensionsStatus.fire([e]);
  }