var kWc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    if (super(), this.remoteAgentService = e, this.remoteAuthorityResolverService = n, this.remoteConnectionProgressService = i, this.extensionService = r, this.repairPolicy = s, this.notificationService = o, this.environmentService = a, this.hostService = l, this.logService = c, this.structuredLogService = u, this.cursorAuthenticationService = d, this.metricsService = h, this.experimentService = p, this.failureMessage = new aa(void 0), this.hadPriorSuccessfulConnection = !1, this.provenConnectionEpoch = 0, this.reconnectSuppression = "none", this.transportReconnectActive = !1, this.hasStartedConnection = !1, this.repairConnectionCancellation = this._register(new ei()), this.transportReadinessProbeFlights = new Map(), this._register(On(() => this.closeReconnectGaveUpPrompt())), this.onDidChangeCanCancelConnecting = this.remoteConnectionProgressService.onDidChangeCanCancelConnecting, this.workspaceIdentifier = _w(t.getWorkspace()), this.remoteAuthority = this.computeRemoteAuthority(), !this.remoteAuthority) {
      this.connectionState = qZE, this.automaticReconnectInBackground = !1, this.requiresTransportReadiness = !1, this.remoteAgentService.getConnection()?.openInitialConnectionGate();
      return;
    }
    this.automaticReconnectInBackground = this.repairPolicy.isTransportReconcileEnabled(this.remoteAuthority), this.requiresTransportReadiness = this.repairPolicy.requiresTransportReadiness(this.remoteAuthority);
    const f = this.repairPolicy.shouldDeferInitialConnection(this.remoteAuthority),
      g = new aa(f ? "preparing" : "reconnecting");
    this.connectionState = g, f || this.startConnection();
  }
  startConnection() {
    const t = this.remoteAuthority;
    !t || this.hasStartedConnection || (this.hasStartedConnection = !0, this.remoteAgentService.getConnection()?.openInitialConnectionGate(), this.incidentTracker = this._register(new IZE({
      connectionState: this.connectionState,
      remoteName: x4e(t),
      getReconnectSuppression: () => this.reconnectSuppression,
      getConnectionPermanentFailure: () => this.remoteAgentService.getConnectionPermanentFailure(),
      isConnectionDormant: () => this.remoteAgentService.isConnectionDormant()
    }, this.metricsService, this.hostService)), this._register(this.bindWorkspaceConnectionState(this.connectionState, t, this.automaticReconnectInBackground)));
  }
  get canCancelConnecting() {
    const t = this.remoteAuthority;
    if (!t) return !1;
    const e = this.connectionState.value;
    return this.isResolveAttemptActive && this.repairPolicy.canCancelConnecting(t) || (e === "reconnecting" || e === "repairing") && this.repairPolicy.canCancelTransportReconnect(t);
  }
  get isResolveAttemptActive() {
    return this.remoteAuthority !== void 0 && this.remoteConnectionProgressService.isResolveAttemptActive(this.remoteAuthority);
  }
  beginAutomaticReconnect(t) {
    if (!this.remoteAuthority || this.reconnectSuppression === "user-cancelled") return {
      type: "suppressed"
    };
    const e = this.automaticReconnectFlight;
    if (e && !e.workspaceSettled) return this.addAutomaticReconnectParticipant(e, t), {
      type: "joined",
      completion: e.completion.p
    };
    if (this.connectionState.value !== "disconnected") return {
      type: "suppressed"
    };
    const n = {
      completion: new df(),
      participantKeys: new Set(),
      pendingParticipants: 0,
      workspaceSettled: !1,
      workspaceOutcome: void 0,
      hasError: !1,
      error: void 0
    };
    return this.automaticReconnectFlight = n, this.addAutomaticReconnectParticipant(n, t), this.runAutomaticReconnect().then(i => {
      n.workspaceSettled = !0, n.workspaceOutcome = i, this.completeAutomaticReconnectFlightIfReady(n);
    }, i => {
      n.workspaceSettled = !0, n.hasError = !0, n.error = i, this.completeAutomaticReconnectFlightIfReady(n);
    }), {
      type: "started",
      completion: n.completion.p
    };
  }
  addAutomaticReconnectParticipant(t, e) {
    if (!e || t.participantKeys.has(e.key)) return;
    t.participantKeys.add(e.key), t.pendingParticipants++;
    let n;
    try {
      n = e.run();
    } catch (i) {
      n = Promise.reject(i);
    }
    n.then(() => this.finishAutomaticReconnectParticipant(t), i => {
      t.hasError = !0, t.error = i, this.finishAutomaticReconnectParticipant(t);
    });
  }
  finishAutomaticReconnectParticipant(t) {
    t.pendingParticipants--, this.completeAutomaticReconnectFlightIfReady(t);
  }
  completeAutomaticReconnectFlightIfReady(t) {
    if (!(!t.workspaceSettled || t.pendingParticipants !== 0)) {
      if (this.automaticReconnectFlight === t && (this.automaticReconnectFlight = void 0), t.hasError) {
        t.completion.error(t.error);
        return;
      }
      t.completion.complete(t.workspaceOutcome ?? "disconnected");
    }
  }
  async runAutomaticReconnect() {
    const t = this.remoteAuthority;
    if (!t || !this.remoteAgentService.getConnection()) return "disconnected";
    if (this.reconnectSuppression === "permanent-failure" && this.repairPolicy.getRepairCapability(t).type === "supported") return await this.repairConnection({
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    }), this.connectionState.value === "connected" ? "connected" : "disconnected";
    this.failureMessage.set(void 0), this.reconnectSuppression = "none", this.connectionState.set("reconnecting"), this.syncReconcilerToState(this.connectionState.value);
    const e = Date.now();
    try {
      await this.remoteAgentService.retryConnection();
    } catch (n) {
      this.logService.error("[WorkspaceConnectionService] Background reconnect failed:", n), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "retry",
        outcome: "failed",
        durationMs: Date.now() - e,
        error: n
      }), this.connectionState.value !== "connected" && this.connectionState.set("disconnected");
    }
    return this.waitForAutomaticReconnectToSettle();
  }
  waitForAutomaticReconnectToSettle() {
    const t = this.connectionState.value;
    return t === "connected" || t === "disconnected" ? Promise.resolve(t) : new Promise(e => {
      const n = new Pt(),
        i = r => {
          n.dispose(), e(r);
        };
      n.add(this.connectionState.onChange(r => {
        r !== "connected" && r !== "disconnected" || i(r);
      })), n.add($l(() => i("disconnected"), SWc));
    });
  }
  async ensureTransportReady(t = Qs.None) {
    if (t.isCancellationRequested) throw new Mc();
    if (!this.remoteAuthority) return "connected";
    let e = 0,
      n = 0,
      i = !1,
      r = !1,
      s,
      o;
    for (; e < zVi && n < zVi;) {
      if (this.isTransportRecoveryActive()) {
        if (await this.waitForTransportRecovery(t), this.connectionState.value === "disconnected") return "disconnected";
        if (this.isTransportRecoveryActive()) {
          e++;
          continue;
        }
      }
      const a = this.connectionState.value;
      if (a !== "connected" && a !== "disconnected") {
        e++;
        continue;
      }
      if (a === "disconnected") {
        if (i || r) return "disconnected";
        i = !0;
      } else {
        s ??= !this.experimentService.checkFeatureGate("disable_remote_workspace_reh_healthcheck", {
          disableExposureLog: !1
        }), o ??= this.getTransportReadinessConfig();
        const l = this.provenConnectionEpoch,
          c = this.remoteAgentService.getConnection() ? await zN(this.getTransportReadinessProbeFlight(l, s, !r, o), t) : "failed";
        if (typeof c != "string") {
          const u = this.connectionState.value;
          if (u === "disconnected") return "disconnected";
          if (this.provenConnectionEpoch !== c.provenConnectionEpoch) {
            n++;
            continue;
          }
          if (u !== "connected" || this.isTransportRecoveryActive()) {
            e++;
            continue;
          }
          return "connected";
        }
        if (c === "stale") {
          n++;
          continue;
        }
        if (r) break;
        r = !0, n = 0;
      }
      await zN(this.repairConnection({
        skipCheapRetry: !0,
        forceAuthorityRepair: !0,
        waitForCompletion: !0
      }), t);
    }
    return this.connectionState.value === "connected" && this.connectionState.set("disconnected"), "disconnected";
  }
  async waitForTransportRecovery(t) {
    for (;;) {
      const e = this.repairConnectionCompletion;
      e && (await zN(e, t));
      const n = this.connectionState.value;
      if (n !== "reconnecting" && n !== "repairing" && !this.isResolveAttemptActive) return;
      const i = new Pt();
      try {
        await zN(new Promise(r => {
          const s = () => {
            const o = this.connectionState.value;
            (o === "connected" || o === "disconnected") && !this.isResolveAttemptActive && r();
          };
          i.add(this.connectionState.onChange(s)), i.add(this.remoteConnectionProgressService.onDidChangeResolverActivity(s)), s();
        }), t);
      } finally {
        i.dispose();
      }
    }
  }
  isTransportRecoveryActive() {
    return this.repairConnectionCompletion !== void 0 || this.connectionState.value === "reconnecting" || this.connectionState.value === "repairing" || this.isResolveAttemptActive;
  }
  getTransportReadinessConfig() {
    const t = this.experimentService.getDynamicConfigParam("remote_workspace_readiness_config", "healthcheck_timeout_ms", {
        disableExposureLog: !1
      }),
      e = this.experimentService.getDynamicConfigParam("remote_workspace_readiness_config", "remote_extension_host_startup_grace_ms", {
        disableExposureLog: !1
      });
    return {
      healthcheckTimeoutMs: Number.isFinite(t) && t > 0 ? t : qVi,
      remoteExtensionHostStartupGraceMs: Number.isFinite(e) && e >= 0 ? e : qVi
    };
  }
  getTransportReadinessProbeFlight(t, e, n, i) {
    const r = `${t}:${e}:${n}:${i.healthcheckTimeoutMs}:${i.remoteExtensionHostStartupGraceMs}`,
      s = this.transportReadinessProbeFlights.get(r);
    if (s) return s;
    const o = this.runTransportReadinessProbe(t, e, n, i);
    this.transportReadinessProbeFlights.set(r, o);
    const a = () => {
      this.transportReadinessProbeFlights.get(r) === o && this.transportReadinessProbeFlights.delete(r);
    };
    return o.then(a, a), o;
  }
  async runTransportReadinessProbe(t, e, n, i) {
    for (let r = 0; r < zVi; r++) {
      const s = await this.runTransportReadinessHealthcheck(t, e, i.healthcheckTimeoutMs);
      if (s !== "absent") return s;
      if (!n || r === zVi - 1) return this.logService.warn("[WorkspaceConnectionService] Remote extension host healthcheck found no active host."), "failed";
      await pd(i.remoteExtensionHostStartupGraceMs / (zVi - 1));
    }
    return "failed";
  }
  async runTransportReadinessHealthcheck(t, e, n) {
    const i = this.remoteAuthority;
    if (!i) return "failed";
    if (this.provenConnectionEpoch !== t || this.connectionState.value !== "connected" || this.isResolveAttemptActive) return "stale";
    const [r, s] = await Promise.all([this.runConfirmedTransportReadinessHealthcheck("management transport", n, () => this.remoteAgentService.getRoundTripTime(), o => o.status === "rejected" || o.value === void 0), e ? this.runConfirmedTransportReadinessHealthcheck("remote extension host", n, o => this.extensionService.healthcheckRemoteExtensionHosts(i, o), o => o.status === "rejected") : Promise.resolve({
      status: "fulfilled",
      value: void 0
    })]);
    if (this.provenConnectionEpoch !== t || this.connectionState.value !== "connected" || this.isResolveAttemptActive) return "stale";
    if (r === void 0) return "failed";
    if (r.status === "rejected") return this.logService.warn("[WorkspaceConnectionService] Management transport healthcheck failed:", r.reason), "failed";
    if (r.value === void 0) return this.logService.warn("[WorkspaceConnectionService] Management transport healthcheck had no connection."), "failed";
    if (s === void 0) return "failed";
    if (s.status === "rejected") return this.logService.warn("[WorkspaceConnectionService] Remote extension host healthcheck failed:", s.reason), "failed";
    switch (s.value) {
      case void 0:
      case "responsive":
        return {
          provenConnectionEpoch: this.markConnected({
            provenTransport: !0
          })
        };
      case "stale":
        return "stale";
      case "absent":
        return "absent";
    }
  }
  async runConfirmedTransportReadinessHealthcheck(t, e, n, i) {
    const r = Date.now() + e,
      s = r + e;
    for (let o = 0;; o++) {
      const a = o === 0 ? e * 2 : Math.max(0, s - Date.now()),
        l = Promise.resolve().then(() => n(a)).then(h => ({
          status: "fulfilled",
          value: h
        }), h => ({
          status: "rejected",
          reason: h
        })),
        c = Math.max(0, r - Date.now()),
        u = await Xd(l, c);
      if (u !== void 0) {
        if (o === 1 || !i(u)) return u;
        continue;
      }
      this.logService.warn(`[WorkspaceConnectionService] Transport readiness soft deadline exceeded; still waiting for ${t} healthcheck.`);
      const d = await Xd(l, Math.max(0, s - Date.now()));
      if (d !== void 0) return d;
      this.logService.warn(`[WorkspaceConnectionService] Transport readiness hard deadline exceeded; ${t} healthcheck is still pending.`);
      return;
    }
  }
  async retryConnection(t) {
    const e = this.remoteAuthority;
    if (!e) return;
    t?.userInitiated === !0 && this.incidentTracker?.noteUserRecoveryAction();
    const n = this.reconnectSuppression === "user-cancelled";
    if (n && !VZE(t)) return;
    if (n) return this.repairConnection({
      ...t,
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    });
    if (this.reconnectSuppression === "permanent-failure" && this.repairPolicy.getRepairCapability(e).type === "supported") return this.repairConnection({
      ...t,
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    });
    if (this.failureMessage.set(void 0), this.reconnectSuppression = "none", this.closeReconnectGaveUpPrompt(), this.syncReconcilerToState(this.connectionState.value), t?.waitForCompletion !== !0) {
      const r = Date.now();
      this.remoteAgentService.retryConnection().catch(s => {
        this.logService.error("[WorkspaceConnectionService] Background reconnect failed:", s), this.recordCloudAgentWorkspaceConnectionOutcome({
          phase: "retry",
          outcome: "failed",
          durationMs: Date.now() - r,
          error: s
        });
      });
      return;
    }
    const i = Date.now();
    try {
      await this.remoteAgentService.retryConnection();
    } catch (r) {
      this.logService.error("[WorkspaceConnectionService] Failed to reconnect workspace:", r), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "retry",
        outcome: "failed",
        durationMs: Date.now() - i,
        error: r
      }), this.failureMessage.set(jnl(r)), this.presentReconnectGaveUpPrompt({
        afterFailedManualReconnect: t?.userInitiated === !0
      });
      return;
    }
    if ((this.connectionState.value === "reconnecting" || this.connectionState.value === "repairing") && !(await this.waitForConnectionStateToSettle(SWc))) {
      this.logService.warn("[WorkspaceConnectionService] Awaited reconnect timed out before connection state settled.", {
        workspaceId: this.workspaceIdentifier.id
      }), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "retry",
        outcome: "retry_timeout"
      }), this.presentReconnectGaveUpPrompt({
        afterFailedManualReconnect: t?.userInitiated === !0
      });
      return;
    }
    if (this.connectionState.value !== "disconnected") {
      this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "retry",
        outcome: "connected",
        durationMs: Date.now() - i
      });
      return;
    }
    this.logService.warn("[WorkspaceConnectionService] Awaited reconnect completed without regaining connection state.", {
      workspaceId: this.workspaceIdentifier.id
    }), this.recordCloudAgentWorkspaceConnectionOutcome({
      phase: "retry",
      outcome: "still_disconnected"
    }), this.presentReconnectGaveUpPrompt({
      afterFailedManualReconnect: t?.userInitiated === !0
    });
  }
  repairConnection(t) {
    if (this._store.isDisposed) return Promise.resolve();
    t?.userInitiated === !0 && this.incidentTracker?.noteUserRecoveryAction();
    const e = this.repairConnectionCompletion;
    if (e) return this.mergeRepairConnectionOptions(t), e;
    this.repairConnectionOptions = {}, this.mergeRepairConnectionOptions(t);
    const n = new Al();
    this.repairConnectionCancellation.value = n;
    const i = this.runRepairConnection(this.repairConnectionOptions, n.token);
    this.repairConnectionCompletion = i;
    const r = () => {
      this.repairConnectionCompletion === i && (this.repairConnectionCompletion = void 0, this.repairConnectionOptions = void 0, this.repairConnectionCancellation.value === n && this.repairConnectionCancellation.clear());
    };
    return i.then(r, r), i;
  }
  mergeRepairConnectionOptions(t) {
    const e = this.repairConnectionOptions;
    !e || !t || (e.waitForCompletion ||= t.waitForCompletion === !0, e.skipCheapRetry ||= t.skipCheapRetry === !0, e.forceAuthorityRepair ||= t.forceAuthorityRepair === !0, e.userInitiated ||= t.userInitiated === !0);
  }
  async runRepairConnection(t, e) {
    const n = this.remoteAuthority;
    if (!n) return;
    const i = this.reconnectSuppression === "user-cancelled",
      r = this.reconnectSuppression !== "none";
    this.failureMessage.set(void 0), this.closeReconnectGaveUpPrompt(), this.reconnectSuppression = "none", this.syncReconcilerToState(this.connectionState.value);
    const s = this.repairPolicy.getRepairCapability(n);
    let o = !1;
    try {
      if (s.type === "unsupported" && !i && pF(n) === void 0) {
        await zN(this.retryConnection(t), e);
        return;
      }
      if (!r && t?.skipCheapRetry !== !0) {
        const c = Date.now();
        if (await zN(this.remoteAgentService.retryConnection(), e), (await zN(this.waitForConnectionStateToSettle(SWc), e)) && this.connectionState.value === "connected") {
          this.recordCloudAgentWorkspaceConnectionOutcome({
            phase: "retry",
            outcome: "connected",
            durationMs: Date.now() - c
          });
          return;
        }
      }
      if (!(i || this.hadPriorSuccessfulConnection || t?.forceAuthorityRepair === !0 || pF(n) !== void 0)) {
        this.connectionState.value === "disconnected" && this.presentReconnectGaveUpPrompt({
          afterFailedManualReconnect: t?.userInitiated === !0
        });
        return;
      }
      this.connectionState.set("repairing");
      const l = Date.now();
      if (await zN(this.extensionService.repairRemoteAuthority(n), e), s.type === "unsupported") {
        if (!(await zN(this.retryManagementConnectionForRepair(), e))) throw new Error("Remote management connection retry did not reconnect.");
      } else if ((await this.remoteAgentService.repairConnection({
        replaceManagementConnectionOnServerTokenLoss: s.replaceManagementConnectionOnServerTokenLoss,
        cancellationToken: e
      })).type === "permanentFailure") throw this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "repair",
        outcome: "permanent_failure",
        durationMs: Date.now() - l
      }), o = !0, new Error("Remote management connection repair reached permanent failure.");
      this.extensionService.resumeRemoteExtensionInitialization(n), this.connectionState.set("repairing"), s.type === "supported" ? await this.extensionService.repairRemoteExtensionHosts(n, e) : await this.extensionService.waitForRemoteExtensionHostsReady(n, e), this.markConnected({
        provenTransport: !0
      }), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "repair",
        outcome: "connected",
        durationMs: Date.now() - l
      });
      return;
    } catch (a) {
      if (Ra(a) && e.isCancellationRequested) {
        this.markConnectingCancelled();
        return;
      }
      this.logService.error("[WorkspaceConnectionService] Failed to repair workspace connection:", a), this.failureMessage.set(Gg(a)), o || this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "repair",
        outcome: "failed",
        error: a
      });
    }
    this.connectionState.value !== "connected" && (this.reconnectSuppression = i ? "user-cancelled" : "permanent-failure", this.connectionState.set("disconnected"), i || this.presentReconnectGaveUpPrompt({
      afterFailedManualReconnect: t?.userInitiated === !0
    }));
  }
  markConnectingCancelled() {
    this.closeReconnectGaveUpPrompt(), this.reconnectSuppression = "user-cancelled", this.transportReconnectActive = !1, this.failureMessage.set(void 0), this.connectionState.set("disconnected"), this.syncReconcilerToState(this.connectionState.value);
  }
  cancelReconnectWork(t) {
    this.remoteAgentService.getConnection()?.cancelReconnect(), this.extensionService.cancelRemoteAuthorityResolution(t), this.transportReconnectActive = !1;
  }
  maybeEscalateResolverRetryToRepair(t, e) {
    const n = this.repairPolicy.getAutomaticResolverRetryRepairThreshold(t);
    n === void 0 || e < n || this.automaticReconnectInBackground && this.hadPriorSuccessfulConnection && this.connectionState.value === "reconnecting" && this.reconnectSuppression === "none" && this.repairConnectionCompletion === void 0 && this.transportReconnectActive && this.repairPolicy.canCancelTransportReconnect(t) && this.repairPolicy.canCancelConnecting(t) && this.repairPolicy.getRepairCapability(t).type === "supported" && (this.cancelReconnectWork(t), this.repairConnection({
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    }));
  }
  cancelConnecting() {
    const t = this.remoteAuthority;
    if (!t || !this.canCancelConnecting) return;
    if (this.connectionState.value === "connected") {
      this.extensionService.cancelRemoteAuthorityResolution(t);
      return;
    }
    this.repairConnectionCancellation.value?.cancel(), this.cancelReconnectWork(t), this.markConnectingCancelled();
  }
  runTransportReconcileForTest() {
    this.reconciler?.reconcileNow();
  }
  async retryManagementConnectionForRepair() {
    const t = this.remoteAgentService.getConnection();
    if (!t) return await this.remoteAgentService.retryConnection(), this.remoteAgentService.getConnection() !== null || this.remoteConnectionProgressService.isConnected();
    let e = !1,
      n = !1;
    const i = t.onDidStateChange(r => {
      r.type === 4 && (e = !0), r.type === 3 && (n = !0);
    });
    try {
      await this.remoteAgentService.retryConnection();
    } finally {
      i.dispose();
    }
    return !n && (e || this.remoteConnectionProgressService.isConnected());
  }
  async waitForConnectionStateToSettle(t) {
    return this.connectionState.value !== "reconnecting" && this.connectionState.value !== "repairing" ? !0 : new Promise(e => {
      const n = setTimeout(() => {
          i.dispose(), e(!1);
        }, t),
        i = this.connectionState.onChange(r => {
          r === "reconnecting" || r === "repairing" || (clearTimeout(n), i.dispose(), e(!0));
        });
    });
  }
  computeRemoteAuthority() {
    if (Kl(this.workspaceIdentifier) && this.workspaceIdentifier.uri.scheme === Mt.vscodeRemote) return this.workspaceIdentifier.uri.authority;
    if (Eh(this.workspaceIdentifier) && this.workspaceIdentifier.configPath.scheme === Mt.vscodeRemote) return this.workspaceIdentifier.configPath.authority;
  }
  syncReconcilerToState(t) {
    (t === "reconnecting" || t === "disconnected") && this.reconnectSuppression !== "user-cancelled" ? this.reconciler?.start() : this.reconciler?.stop();
  }
  presentReconnectGaveUpPrompt(t) {
    if (this.environmentService.isGlass !== !0) return;
    this.closeReconnectGaveUpPrompt();
    const e = t?.afterFailedManualReconnect === !0;
    this.reconnectGaveUpHandle = this.notificationService.prompt(Wa.Error, D(e ? 13512 : 13513, null), [{
      label: D(e ? 13514 : 13515, null),
      run: () => {
        this._store.isDisposed || this.repairConnection({
          skipCheapRetry: !0,
          forceAuthorityRepair: !0,
          userInitiated: !0
        });
      }
    }], {
      sticky: !0,
      id: e ? "workspaceConnection.reconnectFailed" : "workspaceConnection.reconnectGaveUp"
    });
  }
  closeReconnectGaveUpPrompt() {
    this.reconnectGaveUpHandle?.close(), this.reconnectGaveUpHandle = void 0;
  }
  markConnected(t) {
    this.closeReconnectGaveUpPrompt(), this.reconnectSuppression = "none", this.failureMessage.set(void 0);
    let e = this.provenConnectionEpoch;
    return t.provenTransport && (e = this.recordProvenTransport()), this.remoteAuthority && this.remoteConnectionProgressService.report({
      authority: this.remoteAuthority,
      phase: "connected"
    }), this.connectionState.set("connected"), e;
  }
  promoteToConnectedFromReconcile(t) {
    this.reconnectSuppression !== "user-cancelled" && (this.connectionState.value !== "reconnecting" && this.connectionState.value !== "disconnected" || (this.logReconcilePromotedToConnected(t), this.markConnected({
      provenTransport: !1
    })));
  }
  repairAfterAuthorityRecoveredFromReconcile() {
    this.reconnectSuppression !== "user-cancelled" && this.repairConnection({
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    });
  }
  recordProvenTransport() {
    return this.hadPriorSuccessfulConnection = !0, this.provenConnectionEpoch++, this.provenConnectionEpoch;
  }
  isResolverActivelyConnecting() {
    if (this.remoteConnectionProgressService.isResolveAttemptActive(this.remoteAuthority ?? "") && this.remoteConnectionProgressService.getResolverActivity() === void 0) return !0;
    if (!this.remoteConnectionProgressService.hasResolverActivityReporter()) return !1;
    const t = this.remoteConnectionProgressService.getResolverActivity();
    return t?.kind === "resolving" || t?.kind === "installing" || t?.kind === "retrying";
  }
  getRecoveryOwner() {
    return this.repairConnectionCompletion !== void 0 ? "repair" : this.automaticReconnectFlight !== void 0 ? "flight" : this.transportReconnectActive ? "transport" : this.isResolveAttemptActive ? "resolver" : this.connectionState.value === "reconnecting" ? "reconcile" : "none";
  }
  demoteToDisconnectedFromReconcile() {
    this.getRecoveryOwner() === "reconcile" && this.connectionState.set("disconnected");
  }
  demoteToReconnectingFromReconcile(t) {
    if (this.provenConnectionEpoch === t && this.connectionState.value === "connected") {
      const e = this.remoteAuthority;
      e && this.remoteConnectionProgressService.report({
        authority: e,
        phase: "connect"
      }), this.connectionState.set("reconnecting");
    }
  }
  logReconcilePromotedToConnected(t) {
    if (this.logService.info("[WorkspaceConnectionService] Promoted workspace to connected after authority resolved.", {
      workspaceId: this.workspaceIdentifier.id,
      priorState: t
    }), !this.hadPriorSuccessfulConnection) return;
    const e = x4e(this.remoteAuthority),
      n = {
        remoteName: e === "none" ? "local" : e,
        connectionState: "connected",
        priorState: t
      };
    this.cursorAuthenticationService.privacyMode() || (n.workspaceId = this.workspaceIdentifier.id), this.structuredLogService.warn("transport", "Workspace connection reconciled to connected", n);
  }
  bindWorkspaceConnectionState(t, e, n) {
    const i = this.remoteAgentService.getConnection();
    if (!i) return t.set("disconnected"), at.None;
    const r = !!this.remoteAuthorityResolverService.getConnectionData(e);
    t.set(n && r ? "connected" : "reconnecting");
    const s = n ? "connected" : "reconnecting",
      o = new Pt();
    let a = !1,
      l;
    const c = Date.now();
    if (n) {
      const u = o.add(new MZE({
        remoteAuthority: e,
        getConnectionState: () => t.value,
        isUserCancelled: () => this.reconnectSuppression === "user-cancelled",
        isNetworkOffline: () => !Ut.navigator.onLine,
        isTransportReconnectActive: () => this.transportReconnectActive,
        isResolverActivelyConnecting: () => this.isResolverActivelyConnecting(),
        hadPriorSuccessfulConnection: () => this.hadPriorSuccessfulConnection,
        markPriorSuccessfulConnection: () => this.recordProvenTransport(),
        getProvenConnectionEpoch: () => this.provenConnectionEpoch,
        promoteToConnected: d => this.promoteToConnectedFromReconcile(d),
        demoteToDisconnected: () => this.demoteToDisconnectedFromReconcile(),
        demoteToReconnecting: d => this.demoteToReconnectingFromReconcile(d),
        repairAfterAuthorityRecovered: () => this.repairAfterAuthorityRecoveredFromReconcile()
      }, this.remoteAgentService, this.remoteAuthorityResolverService, this.extensionService, this.repairPolicy, this.logService));
      this.reconciler = u, o.add(On(() => {
        this.reconciler === u && (this.reconciler = void 0);
      })), o.add(si(Ut, "online", () => u.resumeBackgroundRepair())), o.add(this.remoteAuthorityResolverService.onDidChangeConnectionData(() => {
        !this.remoteAuthorityResolverService.getConnectionData(e) && t.value === "connected" && t.set("reconnecting"), (t.value === "reconnecting" || t.value === "disconnected") && u.schedule();
      })), o.add(this.hostService.onDidChangeFocus(d => {
        d && u.resumeBackgroundRepair();
      })), o.add(t.onChange(d => this.syncReconcilerToState(d))), this.syncReconcilerToState(t.value), this.remoteAuthorityResolverService.resolveAuthority(e).then(() => {
        o.isDisposed || u.schedule();
      }, d => {
        if (o.isDisposed || a || t.value === "repairing" || this.reconnectSuppression === "user-cancelled") return;
        if (Ra(d)) {
          this.markConnectingCancelled();
          return;
        }
        const h = this.remoteConnectionProgressService.getActiveResolveAttempt(e);
        if (h !== void 0) {
          l?.resolveAttempt !== h && (l = {
            source: "authority",
            error: d,
            provenConnectionEpoch: this.provenConnectionEpoch,
            resolveAttempt: h
          });
          return;
        }
        this.logService.warn("[WorkspaceConnectionService] Remote authority resolution failed:", d), this.failureMessage.set(Gg(d)), t.set("disconnected");
      });
    }
    return this.remoteAgentService.getRawEnvironment().then(() => {
      o.isDisposed || a || t.value !== s || (this.markConnected({
        provenTransport: !0
      }), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "initial_raw_environment",
        outcome: "connected",
        durationMs: Date.now() - c
      }));
    }, u => {
      if (o.isDisposed || a || t.value !== s) return;
      if (Ra(u)) {
        this.markConnectingCancelled();
        return;
      }
      const d = this.remoteConnectionProgressService.getActiveResolveAttempt(e);
      if (n && d !== void 0) {
        l?.resolveAttempt !== d && (l = {
          source: "environment",
          error: u,
          provenConnectionEpoch: this.provenConnectionEpoch,
          resolveAttempt: d
        });
        return;
      }
      this.logService.warn("[WorkspaceConnectionService] Initial remote workspace connection failed:", u), this.failureMessage.set(Gg(u)), t.set("disconnected"), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "initial_raw_environment",
        outcome: "failed",
        durationMs: Date.now() - c,
        error: u
      });
    }), o.add(i.onDidStateChange(u => {
      switch (a = !0, u.type) {
        case 0:
          this.remoteConnectionProgressService.report({
            authority: e,
            phase: "connect"
          }), this.transportReconnectActive = this.reconnectSuppression !== "user-cancelled";
          break;
        case 2:
        case 1:
          this.transportReconnectActive = this.reconnectSuppression !== "user-cancelled";
          break;
        case 4:
        case 3:
          this.transportReconnectActive = !1;
          break;
        default:
          break;
      }
      if (t.value !== "repairing") switch (u.type) {
        case 0:
        case 2:
        case 1:
          if (this.reconnectSuppression !== "none" && t.value === "disconnected") break;
          this.failureMessage.set(void 0), t.set("reconnecting"), this.recordCloudAgentWorkspaceConnectionOutcome({
            phase: "persistent_connection",
            outcome: "reconnecting"
          });
          break;
        case 3:
          {
            const d = this.repairPolicy.getRepairCapability(e),
              h = this.reconnectSuppression !== "user-cancelled" && d.type === "supported" && msf(u.reason, d);
            this.reconnectSuppression !== "user-cancelled" && (this.reconnectSuppression = "permanent-failure", this.failureMessage.set(u.reason?.startsWith("Unknown reconnection token (") ? "The workspace connection expired" : u.reason ?? "The workspace connection could not be restored."), !u.handled && !h && this.presentReconnectGaveUpPrompt()), t.set("disconnected"), this.recordCloudAgentWorkspaceConnectionOutcome({
              phase: "persistent_connection",
              outcome: "permanent_failure"
            }), h && this.repairConnection({
              skipCheapRetry: !0,
              forceAuthorityRepair: !0
            });
            break;
          }
        case 4:
          if (this.reconnectSuppression !== "user-cancelled" && this.extensionService.isRemoteExtensionInitializationSuspended(e)) {
            this.repairConnection({
              skipCheapRetry: !0,
              forceAuthorityRepair: !0
            });
            break;
          }
          this.markConnected({
            provenTransport: !0
          }), this.recordCloudAgentWorkspaceConnectionOutcome({
            phase: "persistent_connection",
            outcome: "connected"
          });
          break;
        default:
          break;
      }
    })), o.add(this.remoteConnectionProgressService.onDidChangeResolverActivity(u => {
      if (!n || u.authority !== e) return;
      if (u.activity !== void 0) {
        if (this.reconnectSuppression === "user-cancelled") return;
        this.failureMessage.set(void 0), t.value === "disconnected" && t.set("reconnecting"), u.activity.kind === "retrying" && this.maybeEscalateResolverRetryToRepair(e, u.activity.attempt);
        return;
      }
      if (this.remoteConnectionProgressService.isResolveAttemptActive(e)) return;
      if (this.reconnectSuppression === "user-cancelled") {
        l = void 0;
        return;
      }
      const d = l;
      if (l = void 0, d) {
        if (t.value === "repairing" || d.resolveAttempt !== u.resolveAttempt || d.provenConnectionEpoch !== this.provenConnectionEpoch) return;
        const h = d.source === "authority" ? "[WorkspaceConnectionService] Remote authority resolution failed:" : "[WorkspaceConnectionService] Initial remote workspace connection failed:";
        this.logService.warn(h, d.error), this.failureMessage.set(Gg(d.error)), t.set("disconnected"), d.source === "environment" && this.recordCloudAgentWorkspaceConnectionOutcome({
          phase: "initial_raw_environment",
          outcome: "failed",
          durationMs: Date.now() - c,
          error: d.error
        });
        return;
      }
    })), o;
  }
  getCloudAgentConnectionContext() {
    const t = this.remoteAuthority,
      e = pF(t);
    if (!t || !e) return;
    const n = x4e(t);
    return {
      agentId: e,
      remoteName: n === "other" ? "background-composer" : n
    };
  }
  recordCloudAgentWorkspaceConnectionOutcome(t) {
    const e = this.getCloudAgentConnectionContext();
    if (!e) return;
    const n = {
      phase: t.phase,
      outcome: t.outcome,
      remoteName: e.remoteName,
      connectionState: this.connectionState.value
    };
    if (this.metricsService.increment({
      stat: "cloud_agent.workspace_connection",
      tags: n
    }), t.durationMs !== void 0 && this.metricsService.distribution({
      stat: "cloud_agent.workspace_connection.duration_ms",
      value: t.durationMs,
      tags: n
    }), t.emitLog === !1 || t.outcome === "connected" || t.outcome === "reconnecting") return;
    const i = {
      ...zZE(t.error),
      agentId: e.agentId,
      phase: t.phase,
      outcome: t.outcome,
      durationMs: t.durationMs,
      remoteName: e.remoteName,
      connectionState: this.connectionState.value
    };
    this.structuredLogService.warn("cloud_agents", "WorkspaceConnectionService: cloud agent workspace connection outcome", i);
  }
};