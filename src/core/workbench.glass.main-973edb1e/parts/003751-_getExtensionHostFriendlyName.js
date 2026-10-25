_getExtensionHostFriendlyName(t) {
    if (t.role === void 0) return "Extension Host";
    switch (t.role) {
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
          const e = t.role;
          return `${J6(e)} Extension Host`;
        }
    }
  }
  async _reportExtensionHostUnresponsive(t) {
    const e = Date.now(),
      n = this._getRpcHistoryAttachmentForUnresponsiveEvent(t, e);
    let i = [],
      r = !1;
    try {
      i = await this._getGatedUnresponsiveExtHostAttachments(t, s => r = s);
    } catch (s) {
      this._logService.warn("[ExtensionService] Failed to collect unresponsive extension host attachments", s);
    }
    this._withAgentHostModuleScope(s => {
      const o = ["extension-host-unresponsive", XI(t.kind)];
      t.role && o.push(J6(t.role)), s.setFingerprint(o), s.setTag("error_type", "extension-host-unresponsive"), s.setTag("extension_host_kind", XI(t.kind)), t.role && s.setTag("extension_host_role", J6(t.role)), OKi(s, t.remoteAuthority), s.setTag("ext_host_rpc.channel_history_attachment", n.status), n.diagnosticsError !== void 0 && s.setTag("ext_host_rpc.diagnostics_error", n.diagnosticsError), n.diagnostics !== void 0 && (s.setTag("ext_host_rpc.pending_rpc_replies_count", n.diagnostics.pendingRPCRepliesCount), s.setTag("ext_host_rpc.unacknowledged_count", n.diagnostics.unacknowledgedCount), s.setTag("ext_host_rpc.distinct_pending_method_count", n.diagnostics.distinctPendingMethodCount), s.setTag("ext_host_rpc.oldest_pending_method_age_ms", n.diagnostics.oldestPendingMethodAgeMs), s.setTag("ext_host_rpc.oldest_pending_method_name", n.diagnostics.oldestPendingMethodName), s.setTag("ext_host_rpc.oldest_actionable_pending_method_age_ms", n.diagnostics.oldestActionablePendingMethodAgeMs ?? null), s.setTag("ext_host_rpc.oldest_actionable_pending_method_name", n.diagnostics.oldestActionablePendingMethodName ?? null), s.setTag("ext_host_rpc.started_unacknowledged_count", n.diagnostics.startedUnacknowledgedCount ?? 0), s.setTag("ext_host_rpc.oldest_started_unacknowledged_method_age_ms", n.diagnostics.oldestStartedUnacknowledgedMethodAgeMs ?? null), s.setTag("ext_host_rpc.oldest_started_unacknowledged_method_name", n.diagnostics.oldestStartedUnacknowledgedMethodName ?? null), r && (s.setTag("oldest_pending_rpc_age_ms", String(n.diagnostics.oldestPendingMethodAgeMs ?? "none")), s.setTag("oldest_pending_rpc_method", n.diagnostics.oldestPendingMethodName ?? "none"), s.setTag("oldest_actionable_pending_rpc_age_ms", String(n.diagnostics.oldestActionablePendingMethodAgeMs ?? "none")), s.setTag("oldest_actionable_pending_rpc_method", n.diagnostics.oldestActionablePendingMethodName ?? "none"), s.setTag("started_unacknowledged_rpcs", String(n.diagnostics.startedUnacknowledgedCount ?? 0)), s.setTag("oldest_started_unacknowledged_rpc_age_ms", String(n.diagnostics.oldestStartedUnacknowledgedMethodAgeMs ?? "none")), s.setTag("oldest_started_unacknowledged_rpc_method", n.diagnostics.oldestStartedUnacknowledgedMethodName ?? "none"), s.setTag("unacked_rpcs", String(n.diagnostics.unacknowledgedCount)))), M3(new Error(`Extension host (${t.friendyName}) is unresponsive.`), {
        attachments: [...n.attachments, ...i]
      });
    }), r && this._reportExtensionHostResourceCountersWindowFollowUp(t, e);
  }
  async _reportExtensionHostResourceCountersWindowFollowUp(t, e) {
    try {
      if (await pd(5e3), !(await this._isUnresponsiveExtHostEnhancedAttachmentsGateEnabled({
        disableExposureLog: !0
      }))) return;
      const i = O$E(t.pid, e);
      if (i === void 0) return;
      this._withAgentHostModuleScope(r => {
        const s = ["extension-host-unresponsive-resource-counters-window", XI(t.kind)];
        t.role && s.push(J6(t.role)), r.setFingerprint(s), r.setTag("error_type", "extension-host-unresponsive-resource-counters-window"), r.setTag("extension_host_kind", XI(t.kind)), t.role && r.setTag("extension_host_role", J6(t.role)), OKi(r, t.remoteAuthority), r.setTag("unresponsive_detected_at_time_ms", String(e)), M3(new Error(`Extension host (${t.friendyName}) resource counter window after unresponsive detection.`), {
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
  async _getGatedUnresponsiveExtHostAttachments(t, e) {
    const n = B1b(t.pid);
    let i = !1;
    try {
      i = await this._isUnresponsiveExtHostEnhancedAttachmentsGateEnabled({
        disableExposureLog: !1
      });
    } catch (c) {
      this._logService.warn("[ExtensionService] Failed to check unresponsive extension host enhanced attachments gate", c);
    }
    if (e?.(i), !i) return [];
    const r = [],
      s = L$E();
    if (s !== void 0) try {
      r.push(this._createJsonAttachment("renderer-health-on-ext-host-unresponsive.json", {
        schemaVersion: 1,
        source: "renderer-local-buffer",
        description: "Renderer health at the moment the renderer declared the extension host unresponsive. Use this to distinguish extension-host stalls from renderer stalls.",
        snapshot: s
      }));
    } catch (c) {
      this._logService.info("[ExtensionService] Failed to create renderer health attachment for unresponsive extension host", c);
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
    } catch (c) {
      this._logService.info("[ExtensionService] Failed to create buffered event-loop delay history attachment for unresponsive extension host", c);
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
    } catch (c) {
      this._logService.info("[ExtensionService] Failed to create buffered active resource attachment for unresponsive extension host", c);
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
    } catch (c) {
      this._logService.info("[ExtensionService] Failed to create buffered child process attachment for unresponsive extension host", c);
    }
    const [o, a, l] = await Promise.allSettled([Xd(t.dumpRecentEventLoopDelay(), Rcu), Xd(t.dumpActiveResources(), Rcu), Xd(t.dumpChildProcesses(), Rcu)]);
    if (o.status === "fulfilled" && o.value !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-event-loop-delay-history-on-unresponsive.json", {
        schemaVersion: 1,
        source: "on-unresponsive-rpc",
        description: "Best-effort event-loop delay history snapshot requested when the renderer declared the extension host unresponsive. Missing if the extension host could not answer quickly.",
        extHostPid: t.pid,
        snapshot: o.value
      }));
    } catch (c) {
      this._logService.info("[ExtensionService] Failed to create on-unresponsive RPC event-loop delay history attachment", c);
    } else o.status === "rejected" && this._logService.info("[ExtensionService] Failed to request event-loop delay history from unresponsive extension host", o.reason);
    if (a.status === "fulfilled" && a.value !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-active-resources-on-unresponsive.json", {
        schemaVersion: 1,
        source: "on-unresponsive-rpc",
        description: "Best-effort sanitized active resource and handle inventory requested when the renderer declared the extension host unresponsive. Missing if the extension host could not answer quickly.",
        extHostPid: t.pid,
        snapshot: a.value
      }));
    } catch (c) {
      this._logService.info("[ExtensionService] Failed to create on-unresponsive RPC active resource attachment", c);
    } else a.status === "rejected" && this._logService.info("[ExtensionService] Failed to request active resource inventory from unresponsive extension host", a.reason);
    if (l.status === "fulfilled" && l.value !== void 0) try {
      r.push(this._createJsonAttachment("ext-host-child-processes-on-unresponsive.json", {
        schemaVersion: 1,
        source: "on-unresponsive-rpc",
        description: "Best-effort active ChildProcess inventory requested when the renderer declared the extension host unresponsive. Missing if the extension host could not answer quickly.",
        extHostPid: t.pid,
        snapshot: l.value
      }));
    } catch (c) {
      this._logService.info("[ExtensionService] Failed to create on-unresponsive RPC child process attachment", c);
    } else l.status === "rejected" && this._logService.info("[ExtensionService] Failed to request child process inventory from unresponsive extension host", l.reason);
    return r;
  }
  _createJsonAttachment(t, e) {
    return {
      filename: t,
      data: new TextEncoder().encode(JSON.stringify(e, null, 2)),
      contentType: "application/json"
    };
  }
  _getRpcHistoryAttachmentForUnresponsiveEvent(t, e) {
    let n;
    try {
      n = t.getRpcProtocolDiagnostics();
    } catch (r) {
      return {
        attachments: [],
        diagnosticsError: Gg(r),
        status: "error"
      };
    }
    const i = n?.rpcChannelHistory;
    return i === void 0 ? {
      attachments: [],
      diagnostics: n,
      status: "unavailable"
    } : e - this._lastUnresponsiveRpcHistoryAttachmentAt < mDx ? {
      attachments: [],
      diagnostics: n,
      status: "throttled"
    } : (this._lastUnresponsiveRpcHistoryAttachmentAt = e, {
      attachments: [{
        filename: "rpc-channel-history.json",
        data: new TextEncoder().encode(JSON.stringify(i, null, 2)),
        contentType: "application/json"
      }],
      diagnostics: n,
      status: "attached"
    });
  }
  _captureExtensionHostDiagnosticsOnUnresponsive(t) {
    if (t.kind !== 1) return;
    const e = this._getExtensionHostKey(t);
    this._capturedUnresponsiveSamples.has(e) || (this._capturedUnresponsiveSamples.add(e), this._isCollectSampleForUnresponsiveExtHostGateEnabled().then(async n => {
      if (!n) return;
      const i = this._getExtensionHostFriendlyName(t),
        r = t.pid,
        [s, o] = await Promise.all([this._captureExtensionHostMacosSample(t, i, r), this._captureExtensionHostJsProfile(t, i, e)]);
      if (!s && !o) return;
      const a = D(12694, null, i, String(r ?? "unknown")),
        l = js(this._environmentService.logsHome, "exthost-samples");
      this._notificationService.prompt(ii.Info, a, [{
        label: D(12695, null),
        run: () => {
          this._instantiationService.invokeFunction(c => {
            c.get(sr).executeCommand("revealFileInOS", l);
          });
        }
      }]);
    }).catch(n => {
      this._logService.warn("[ExtensionService] Failed to capture extension host diagnostics", n);
    }));
  }
  async _captureExtensionHostMacosSample(t, e, n) {
    if (vr) {
      if (typeof n != "number" || n <= 0) {
        this._logService.info("[ExtensionService] Cannot capture macOS sample: extension host pid not available");
        return;
      }
      try {
        const i = this._instantiationService.invokeFunction(s => s.get(FJb));
        return (await i.isAvailable()) ? (await i.captureProcessSample(n, "exthost-unresponsive", 3, `${e} (${t.friendyName}) is unresponsive.`)) ?? void 0 : void 0;
      } catch (i) {
        this._logService.warn("[ExtensionService] Failed to capture extension host macOS sample", i);
        return;
      }
    }
  }
  async _captureExtensionHostJsProfile(t, e, n) {
    let i;
    try {
      i = await t.getInspectPort(!0);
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
      r = this._instantiationService.invokeFunction(f => f.get(Bno));
    } catch {
      this._logService.info("[ExtensionService] Cannot capture JS profile: IV8InspectProfilingService not available");
      return;
    }
    this._logService.info(`[ExtensionService] Starting JS CPU profile for unresponsive ${e} (inspector ${i.host}:${i.port})`);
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
    const l = JSON.stringify(a),
      c = new Date().toISOString().replace(/[:.]/g, "-"),
      u = `exthost-unresponsive-jsprofile-${n}-${c}.cpuprofile`,
      d = js(this._environmentService.logsHome, "exthost-samples", u);
    try {
      await this._fileService.writeFile(d, Ar.fromString(l)), this._logService.info(`[ExtensionService] JS CPU profile saved: ${d.toString()}`);
    } catch (f) {
      this._logService.warn("[ExtensionService] Failed to save JS CPU profile", f);
      return;
    }
    const h = `${e} (${t.friendyName}) is unresponsive (JS profile).`;
    let p;
    try {
      (await this._isUnresponsiveExtHostEnhancedAttachmentsGateEnabled({
        disableExposureLog: !1
      })) && (p = t.getRpcProtocolDiagnostics());
    } catch (f) {
      this._logService.info("[ExtensionService] Failed to read RPC diagnostics for JS profile event", f);
    }
    return this._withAgentHostModuleScope(f => {
      f.setTag("error_type", "extension-host-unresponsive-jsprofile"), f.setTag("extension_host_kind", XI(t.kind)), t.role && f.setTag("extension_host_role", J6(t.role)), OKi(f, t.remoteAuthority), p !== void 0 && (f.setTag("oldest_pending_rpc_age_ms", String(p.oldestPendingMethodAgeMs ?? "none")), f.setTag("oldest_pending_rpc_method", p.oldestPendingMethodName ?? "none"), f.setTag("oldest_actionable_pending_rpc_age_ms", String(p.oldestActionablePendingMethodAgeMs ?? "none")), f.setTag("oldest_actionable_pending_rpc_method", p.oldestActionablePendingMethodName ?? "none"), f.setTag("started_unacknowledged_rpcs", String(p.startedUnacknowledgedCount ?? 0)), f.setTag("oldest_started_unacknowledged_rpc_age_ms", String(p.oldestStartedUnacknowledgedMethodAgeMs ?? "none")), f.setTag("oldest_started_unacknowledged_rpc_method", p.oldestStartedUnacknowledgedMethodName ?? "none"), f.setTag("unacked_rpcs", String(p.unacknowledgedCount))), M3(new Error(h), {
        attachments: [{
          filename: u,
          data: l,
          contentType: "application/json"
        }]
      });
    }), d.fsPath;
  }
  _isCollectSampleForUnresponsiveExtHostGateEnabled() {
    return Promise.resolve(!1);
  }
  _isUnresponsiveExtHostEnhancedAttachmentsGateEnabled(t = {
    disableExposureLog: !1
  }) {
    return Promise.resolve(!1);
  }
  _agentHostModuleReport() {}
  _withAgentHostModuleScope(t) {
    f8(e => {
      g2b(e, this._agentHostModuleReport()), t(e);
    });
  }
  _hostsCursorAlwaysLocal(t) {
    return t.kind === 1 && t.containsExtension(new am(iic));
  }
  _mayHaveDebuggerAttached() {
    return this._environmentService.isExtensionDevelopment || this._environmentService.debugExtensionHost.port !== null || this._userRequestedLocalInspector || this._configurationService.getValue("application.experimental.extensionMonitor.enabled") === !0;
  }
  async _killUnresponsiveTransportExtensionHost(t) {
    if (this._mayHaveDebuggerAttached()) {
      this._logService.info(`Extension host (${t.friendyName}) stayed unresponsive, but a debugger may be attached. Not killing it.`);
      return;
    }
    this._logService.warn(`Extension host (${t.friendyName}) runs cursor-always-local and stayed unresponsive for ${HJb}ms. Killing it so it restarts.`);
    let e;
    try {
      e = await this._killLocalExtensionHostProcess(t);
    } catch (n) {
      this._logService.error(`Failed to kill unresponsive extension host (${t.friendyName}).`, n);
      return;
    }
    e && this._withAgentHostModuleScope(n => {
      n.setFingerprint(["extension-host-unresponsive-kill", XI(t.kind)]), n.setTag("error_type", "extension-host-unresponsive-kill"), n.setTag("extension_host_kind", XI(t.kind)), t.role && n.setTag("extension_host_role", J6(t.role)), M3(new Error(`Killed extension host (${t.friendyName}) after it stayed unresponsive.`));
    });
  }
  async _killLocalExtensionHostProcess(t) {
    return !1;
  }
  _onExtensionHostWatchdogUnresponsive(t, e) {
    this._logService.info(`Extension host watchdog reported (${t.friendyName}) is unresponsive. Reason: ${e.reason}.`), this._withAgentHostModuleScope(n => {
      const i = ["extension-host-watchdog-unresponsive", XI(t.kind)];
      t.role && i.push(J6(t.role)), n.setFingerprint(i), n.setTag("error_type", "extension-host-watchdog-unresponsive"), n.setTag("extension_host_kind", XI(t.kind)), t.role && n.setTag("extension_host_role", J6(t.role)), OKi(n, t.remoteAuthority), n.setTag("watchdog_reason", e.reason), n.setTag("watchdog_timeout_ms", e.timeoutMs.toString()), n.setTag("extension_host_pid", e.extensionHostPid.toString()), n.setTag("watchdog_pid", e.watchdogPid.toString()), n.setContext("watchdog", {
        timestamp: e.timestamp
      }), M3(new Error(`[WATCHDOG] Extension host (${t.friendyName}) is unresponsive.`));
    });
  }
  _reportExtensionHostCrash(t, e, n, i) {
    if (e === 55) {
      this._logService.info(`Extension host (${t.friendyName}) exited with a version mismatch. Not reporting a crash.`);
      return;
    }
    const r = n ?? "null",
      s = [];
    for (const o of this._extensionStatus.values()) o.activationStarted && t.containsExtension(o.id) && s.push(o.id.value);
    this._onDidExtensionHostCrash.fire({
      extensionHostKind: t.kind,
      extensionHostRole: t.role,
      code: e ?? fDx,
      signal: r,
      ...(i !== void 0 ? {
        processCrashReason: i
      } : {}),
      friendlyName: t.friendyName,
      remoteAuthority: t.remoteAuthority,
      activatedExtensionIds: s
    });
  }
  _expectExtensionHostTeardown(t, e) {
    this._expectedTeardownReasons.add(t), e !== void 0 && this._timedTeardownExpirations.set(t, $l(() => this._unexpectExtensionHostTeardown(t), e));
  }
  _unexpectExtensionHostTeardown(t) {
    this._teardownIsPermanent || this._expectedTeardownReasons.delete(t) && (this._timedTeardownExpirations.deleteAndDispose(t), this._expectedTeardownReasons.size === 0 && this._reapedHostDuringExpectedTeardown && (this._reapedHostDuringExpectedTeardown = !1, this._logService.info(`Restarting extension hosts that exited during an aborted teardown (${t}).`), this._startMissingExtensionHosts()));
  }
  _isExtensionHostTeardownExpected() {
    return this._teardownIsPermanent || this._lifecycleService.willShutdown || this._expectedTeardownReasons.size > 0;
  }
  _onExtensionHostCrashOrExit(t, e, n, i) {
    const r = e ?? 0,
      s = n ?? "null",
      o = i ? `, processCrashReason: ${i}` : "";
    if (this._isExtensionHostTeardownExpected()) {
      this._logService.info(`Extension host (${t.friendyName}) exited during expected window/session teardown. Code: ${r}, Signal: ${s}${o}`), this._reapedHostDuringExpectedTeardown = !0, this._doStopExtensionHost(t);
      return;
    }
    if (t.kind === 1 && LJb(r)) {
      this._logService.info(`Extension host (${t.friendyName}) exited during Windows session teardown. Code: ${r}, Signal: ${s}${o}`), this._doStopExtensionHost(t);
      return;
    }
    const a = iUn(this._environmentService).isExtensionDevHost;
    if (t.kind === 3 && a) {
      this._onRemoteExtensionDevHostExit(t, s, r).catch(l => {
        this._logService.error("Failed to process remote extension development host exit.", l);
      });
      return;
    }
    if (t.kind === 1 && r === 55 && (this._localProcessHostVersionMismatch = !0), t.kind !== 3 && this._reportExtensionHostCrash(t, r, s, i), !a) {
      this._onExtensionHostCrashed(t, r, s);
      return;
    }
    this._onExtensionHostExit(r);
  }
  _onExtensionHostCrashed(t, e, n) {
    console.error(`Extension host (${t.friendyName}) terminated unexpectedly. Code: ${e}, Signal: ${n}`), t.kind === 1 ? this._shouldRecoverExtensionHostInIsolation(t) ? this._doStopExtensionHost(t) : this._crashStopExtensionHosts = this._doStopExtensionHosts() : t.kind === 3 && (t.disposeCustomers(), n && this._onRemoteExtensionHostCrashed(t, n).catch(i => {
      this._logService.error("Failed to process remote extension host crash.", i);
    }), this._extensionHostManagers.stopOne(t).catch(i => {
      this._logService.error("Failed to stop crashed remote extension host.", i);
    }));
  }
  _shouldRecoverExtensionHostInIsolation(t) {
    return t.kind !== 1 ? !1 : !!(t.role === 2 || t.role === 1 || t.role === 4 || t.role === 5 || t.role === 3 && this._isUserHostIsolatedRecoveryEnabled() && !this._extensionHostContainsActiveAuthorityResolver(t));
  }
  _isUserHostIsolatedRecoveryEnabled() {
    return !1;
  }
  _extensionHostContainsActiveAuthorityResolver(t) {
    const e = this._environmentService.remoteAuthority;
    if (!e) return !1;
    const n = e.indexOf("+");
    if (n === -1) return !1;
    const i = e.substring(0, n),
      r = this._registry.getExtensionDescriptionsForActivationEvent(`onResolveRemoteAuthority:${i}`);
    for (const s of r) if (t.containsExtension(s.identifier)) return !0;
    return !1;
  }
  _getExtensionHostExitInfoWithTimeout(t) {
    return new Promise((e, n) => {
      const i = setTimeout(() => {
        n(new Error("getExtensionHostExitInfo timed out"));
      }, 2e3);
      this._remoteAgentService.getExtensionHostExitInfo(t).then(r => {
        clearTimeout(i), e(r);
      }, n);
    });
  }
  async _onRemoteExtensionDevHostExit(t, e, n) {
    let i = n;
    try {
      const r = await this._getExtensionHostExitInfoWithTimeout(e);
      GJb(r) && (this._reportExtensionHostCrash(t, r.code, r.signal), i = r.code ?? 1);
    } catch (r) {
      this._logService.error("Remote extension development host exited but no exit info was available.", r);
    }
    await this._onExtensionHostExit(i);
  }
  async _onRemoteExtensionHostCrashed(t, e) {
    const n = this._hasExtensionHostRecoveryHoldForDev(t);
    try {
      const i = await this._getExtensionHostExitInfoWithTimeout(e);
      i && this._logService.error(`Extension host (${t.friendyName}) terminated unexpectedly with code ${i.code}.`);
      const r = GJb(i);
      if (!n && !r) {
        this._remoteConnectionLossTracker.registerCrash(), this._remoteConnectionLossTracker.shouldAutomaticallyRestart() ? (this._logService.info("Remote extension host connection was lost without a crash on record. Quietly restarting the remote extension host."), this._startExtensionHostsIfNecessary(!1, Array.from(this._allRequestedActivateEvents.keys()))) : this._logService.error("Remote extension host connection was lost repeatedly without a crash on record. Not restarting the remote extension host again.");
        return;
      }
      r && i !== null && this._reportExtensionHostCrash(t, i.code, i.signal), this._logExtensionHostCrash(t), n || this._remoteCrashTracker.registerCrash(), n || this._remoteCrashTracker.shouldAutomaticallyRestart() ? (this._logService.info("Automatically restarting the remote extension host."), this._notificationService.status(D(12696, null), {
        hideAfter: 5e3
      }), await this._waitForExtensionHostRecoveryHoldForDev(t), this._startExtensionHostsIfNecessary(!1, Array.from(this._allRequestedActivateEvents.keys()))) : this._notificationService.prompt(ii.Error, D(12697, null), [{
        label: D(12698, null),
        run: () => {
          this._startExtensionHostsIfNecessary(!1, Array.from(this._allRequestedActivateEvents.keys()));
        }
      }]);
    } catch {
      n && this._clearExtensionHostRecoveryHoldForDev(t), this._logService.error("Remote extension host exited but no exit info was available. This may indicate a permanent disconnection.");
    }
  }
  _logExtensionHostCrash(t, e) {
    const n = e ?? (() => {
      const i = [];
      for (const r of this._extensionStatus.values()) r.activationStarted && t.containsExtension(r.id) && i.push(r.id);
      return i;
    })();
    n.length > 0 ? this._logService.error(`Extension host (${t.friendyName}) terminated unexpectedly. The following extensions were running: ${n.map(i => i.value).join(", ")}`) : this._logService.error(`Extension host (${t.friendyName}) terminated unexpectedly. No extensions were activated.`);
  }
  _startMissingExtensionHostsAfterCrashDelay(t) {
    const e = new Pt();
    this._delayedCrashRestart.value = e, $l(() => void this._crashStopExtensionHosts.finally(() => {
      if (!e.isDisposed) {
        if (this._isExtensionHostTeardownExpected()) {
          this._reapedHostDuringExpectedTeardown = !0;
          return;
        }
        this._startMissingExtensionHosts();
      }
    }), t, e);
  }
  async _restartExtensionHostAfterCrash(t) {
    if (await this._waitForExtensionHostRecoveryHoldForDev(t), this._shouldRecoverExtensionHostInIsolation(t)) {
      this._startMissingExtensionHosts();
      return;
    }
    return this.startExtensionHosts();
  }
  async startExtensionHosts(t) {
    this._delayedCrashRestart.clear(), await this._doStopExtensionHosts(), t && (await this._handleDeltaExtensions(new Ian(t.toAdd, t.toRemove, t))), await this._startExtensionHostsWithRegistryLock("startExtensionHosts", e => this._startExtensionHostsIfNecessary(!1, e));
  }
  async deltaExtensions(t) {
    await this._handleDeltaExtensions(new Ian(t.toAdd, t.toRemove, t));
  }
  activateByEvent(t, e = 0, n = () => {}, i) {
    return i?.throwIfAborted(), this._installedExtensionsReady.isOpen() ? (this._allRequestedActivateEvents.add(t), this._registry.containsActivationEvent(t) ? this._activateByEvent(t, e, n, i) : $Jb) : (this._allRequestedActivateEvents.add(t), e === 1 ? this._activateByEvent(t, e, n, i) : (n(`activateByEvent:${t}:start`), n$e(this._installedExtensionsReady.wait(), "Installed extensions ready aborted", i).then(() => (n(`activateByEvent:${t}:wait:end`), this._activateByEvent(t, e, n, i).finally(() => {
      n(`activateByEvent:${t}:end`);
    })))));
  }
  _activateByEvent(t, e, n, i) {
    i?.throwIfAborted();
    const r = Promise.all(this._extensionHostManagers.map(s => s.activateByEvent(t, e, n, i))).then(() => {});
    return this._onWillActivateByEvent.fire({
      event: t,
      activation: r
    }), r;
  }
  activateById(t, e) {
    return this._activateById(t, e);
  }
  activationEventIsDone(t) {
    return this._installedExtensionsReady.isOpen() ? this._registry.containsActivationEvent(t) ? this._extensionHostManagers.every(e => e.activationEventIsDone(t)) : !0 : !1;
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
  getExtension(t) {
    return this._installedExtensionsReady.wait().then(() => this._registry.getExtensionDescription(t));
  }
  readExtensionPointContributions(t) {
    return this._installedExtensionsReady.wait().then(() => {
      const e = this._registry.getAllExtensionDescriptions(),
        n = [];
      for (const i of e) i.contributes && Acu.call(i.contributes, t.name) && n.push(new nCf(i, i.contributes[t.name]));
      return n;
    });
  }
  getExtensionsStatus() {
    const t = Object.create(null);
    if (this._registry) {
      const e = this._registry.getAllExtensionDescriptions();
      for (const n of e) {
        const i = this._extensionStatus.get(n.identifier);
        t[n.identifier.value] = {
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
    return t;
  }
  async getInspectPorts(t, e) {
    return e && t === 1 && (this._userRequestedLocalInspector = !0), (await Promise.all(this._getExtensionHostManagers(t).map(async i => {
      let r = await i.getInspectPort(e);
      if (r !== void 0) {
        const s = i.role !== void 0 ? J6(i.role) : "unknown";
        r = {
          ...r,
          devtoolsLabel: `${i.friendyName} ext: ${s}`
        };
      }
      return r;
    }))).filter(Ym);
  }
  async getExtensionHostsInfo(t, e) {
    const n = this._registry.getAllExtensionDescriptions();
    return (await Promise.all(this._getExtensionHostManagers(t).map(async r => {
      await r.ready();
      const s = await r.getInspectPort(e);
      if (!s) {
        e ? this._logService.warn(`[ExtensionService] No inspect port found for ${r.friendyName} after on-demand enable attempt. The host may not be attachable (e.g. remote ext host launched without --inspect-port=0, or tunnel creation failed).`) : this._logService.warn(`[ExtensionService] No inspect port found for ${r.friendyName} (tryEnableInspector=false).`);
        return;
      }
      const o = r.role !== void 0 ? J6(r.role) : "unknown",
        a = {
          ...s,
          devtoolsLabel: `${r.friendyName} ext: ${o}`
        },
        l = this._runningLocations.filterByExtensionHostManager(n, r);
      return {
        inspectInfo: a,
        isRemote: r.kind === 3,
        role: r.role !== void 0 ? J6(r.role) : void 0,
        extHostPid: r.pid,
        extensions: l.map(u => ({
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
    }))).filter(Ym);
  }
  async setRemoteEnvironment(t) {
    await this._extensionHostManagers.map(e => e.setRemoteEnvironment(t));
  }
  async healthcheckRemoteExtensionHosts(t, e) {
    const n = this._extensionHostManagers.filter(l => l.kind === 3 && l.remoteAuthority === t),
      i = n.map(l => l.healthcheck(e)).filter(Ym);
    if (i.length === 0) return "absent";
    const r = await Promise.allSettled(i),
      s = this._extensionHostManagers.filter(l => l.kind === 3 && l.remoteAuthority === t);
    if (!(s.length === n.length && s.every((l, c) => l === n[c]))) return "stale";
    const a = r.find(l => l.status === "rejected");
    if (a) throw a.reason;
    return "responsive";
  }
  _safeInvokeIsEnabled(t) {
    try {
      return this._extensionEnablementService.isEnabled(t);
    } catch {
      return !1;
    }
  }
  _doHandleExtensionPoints(t, e, n) {
    const i = Object.create(null);
    for (const c of t) if (c.contributes) for (const u in c.contributes) Acu.call(c.contributes, u) && (i[u] = !0);
    for (const c of n?.forceHandleExtensionPoints ?? []) i[c] = !0;
    const r = new WeakRef(this),
      s = c => r.deref()?._handleExtensionPointMessage(c),
      o = this._registry.getAllExtensionDescriptions(),
      a = vI.getExtensionPoints(),
      l = this._getGlassExtensionPointScope();
    ad(e ? "code/willHandleResolverExtensionPoints" : "code/willHandleExtensionPoints");
    for (const c of a) n?.skipExtensionPoints?.includes(c.name) || i[c.name] && (!e || c.canHandleResolver) && (ad(`code/willHandleExtensionPoint/${c.name}`), Q1e._handleExtensionPoint(c, o, s, l), ad(`code/didHandleExtensionPoint/${c.name}`));
    ad(e ? "code/didHandleResolverExtensionPoints" : "code/didHandleExtensionPoints");
  }
  _getOrCreateExtensionStatus(t) {
    return this._extensionStatus.has(t) || this._extensionStatus.set(t, new EDx(t)), this._extensionStatus.get(t);
  }
  _handleExtensionPointMessage(t) {
    this._getOrCreateExtensionStatus(t.extensionId).addMessage(t);
    const n = this._registry.getExtensionDescription(t.extensionId),
      i = `[${t.extensionId.value}]: ${t.message}`;
    t.type === ii.Error ? (n && n.isUnderDevelopment && this._notificationService.notify({
      severity: ii.Error,
      message: i
    }), this._logService.error(i)) : t.type === ii.Warning ? (n && n.isUnderDevelopment && this._notificationService.notify({
      severity: ii.Warning,
      message: i
    }), this._logService.warn(i)) : this._logService.info(i);
  }
  static _handleExtensionPoint(t, e, n, i) {
    const r = [];
    for (const s of e) s.contributes && Acu.call(s.contributes, t.name) && r.push({
      description: s,
      value: s.contributes[t.name],
      collector: new dag(n, s, t.name)
    });
    i === w1s ? t.acceptUsers(r) : t.acceptUsersInGlassScope(r, i);
  }
  _acquireInternalAPI(t) {
    return {
      _activateById: (e, n) => this._activateById(e, n),
      _onWillActivateExtension: e => this._onWillActivateExtension(e, t.runningLocation),
      _onDidActivateExtension: (e, n, i, r, s) => this._onDidActivateExtension(e, n, i, r, s),
      _onDidActivateExtensionError: (e, n) => this._onDidActivateExtensionError(e, n),
      _onExtensionRuntimeError: (e, n) => this._onExtensionRuntimeError(e, n)
    };
  }
  async _activateById(t, e) {
    if (!(await Promise.all(this._extensionHostManagers.map(r => r.activate(t, e)))).some(r => r)) throw new Error(`Unknown extension ${t.value}`);
  }
  _onWillActivateExtension(t, e) {
    this._runningLocations.set(t, e), this._getOrCreateExtensionStatus(t).onWillActivate();
  }
  _onDidActivateExtension(t, e, n, i, r) {
    this._getOrCreateExtensionStatus(t).setActivationTimes(new tCf(e, n, i, r)), this._onDidChangeExtensionsStatus.fire([t]);
  }
  _onDidActivateExtensionError(t, e) {}
  _onExtensionRuntimeError(t, e) {
    this._getOrCreateExtensionStatus(t).addRuntimeError(e), this._onDidChangeExtensionsStatus.fire([t]);
  }