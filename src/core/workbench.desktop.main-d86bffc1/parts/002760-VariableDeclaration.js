var nfa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    if (super(), this.remoteAgentService = t, this.remoteAuthorityResolverService = n, this.remoteConnectionProgressService = i, this.extensionService = r, this.repairPolicy = s, this.notificationService = o, this.environmentService = a, this.hostService = c, this.logService = l, this.structuredLogService = u, this.cursorAuthenticationService = h, this.metricsService = p, this.experimentService = g, this.failureMessage = new zd(void 0), this.hadPriorSuccessfulConnection = !1, this.provenConnectionEpoch = 0, this.reconnectSuppression = "none", this.transportReconnectActive = !1, this.hasStartedConnection = !1, this.repairConnectionCancellation = this._register(new on()), this.transportReadinessProbeFlights = new Map(), this._register(en(() => this.closeReconnectGaveUpPrompt())), this.onDidChangeCanCancelConnecting = this.remoteConnectionProgressService.onDidChangeCanCancelConnecting, this.workspaceIdentifier = fS(e.getWorkspace()), this.remoteAuthority = this.computeRemoteAuthority(), !this.remoteAuthority) {
      this.connectionState = Y9S, this.automaticReconnectInBackground = !1, this.requiresTransportReadiness = !1, this.remoteAgentService.getConnection()?.openInitialConnectionGate();
      return;
    }
    this.automaticReconnectInBackground = this.repairPolicy.isTransportReconcileEnabled(this.remoteAuthority), this.requiresTransportReadiness = this.repairPolicy.requiresTransportReadiness(this.remoteAuthority);
    const f = this.repairPolicy.shouldDeferInitialConnection(this.remoteAuthority),
      v = new zd(f ? "preparing" : "reconnecting");
    this.connectionState = v, f || this.startConnection();
  }
  startConnection() {
    const e = this.remoteAuthority;
    !e || this.hasStartedConnection || (this.hasStartedConnection = !0, this.remoteAgentService.getConnection()?.openInitialConnectionGate(), this.incidentTracker = this._register(new M9S({
      connectionState: this.connectionState,
      remoteName: oEe(e),
      getReconnectSuppression: () => this.reconnectSuppression,
      getConnectionPermanentFailure: () => this.remoteAgentService.getConnectionPermanentFailure(),
      isConnectionDormant: () => this.remoteAgentService.isConnectionDormant()
    }, this.metricsService, this.hostService)), this._register(this.bindWorkspaceConnectionState(this.connectionState, e, this.automaticReconnectInBackground)));
  }
  get canCancelConnecting() {
    const e = this.remoteAuthority;
    if (!e) return !1;
    const t = this.connectionState.value;
    return this.isResolveAttemptActive && this.repairPolicy.canCancelConnecting(e) || (t === "reconnecting" || t === "repairing") && this.repairPolicy.canCancelTransportReconnect(e);
  }
  get isResolveAttemptActive() {
    return this.remoteAuthority !== void 0 && this.remoteConnectionProgressService.isResolveAttemptActive(this.remoteAuthority);
  }
  beginAutomaticReconnect(e) {
    if (!this.remoteAuthority || this.reconnectSuppression === "user-cancelled") return {
      type: "suppressed"
    };
    const t = this.automaticReconnectFlight;
    if (t && !t.workspaceSettled) return this.addAutomaticReconnectParticipant(t, e), {
      type: "joined",
      completion: t.completion.p
    };
    if (this.connectionState.value !== "disconnected") return {
      type: "suppressed"
    };
    const n = {
      completion: new $p(),
      participantKeys: new Set(),
      pendingParticipants: 0,
      workspaceSettled: !1,
      workspaceOutcome: void 0,
      hasError: !1,
      error: void 0
    };
    return this.automaticReconnectFlight = n, this.addAutomaticReconnectParticipant(n, e), this.runAutomaticReconnect().then(i => {
      n.workspaceSettled = !0, n.workspaceOutcome = i, this.completeAutomaticReconnectFlightIfReady(n);
    }, i => {
      n.workspaceSettled = !0, n.hasError = !0, n.error = i, this.completeAutomaticReconnectFlightIfReady(n);
    }), {
      type: "started",
      completion: n.completion.p
    };
  }
  addAutomaticReconnectParticipant(e, t) {
    if (!t || e.participantKeys.has(t.key)) return;
    e.participantKeys.add(t.key), e.pendingParticipants++;
    let n;
    try {
      n = t.run();
    } catch (i) {
      n = Promise.reject(i);
    }
    n.then(() => this.finishAutomaticReconnectParticipant(e), i => {
      e.hasError = !0, e.error = i, this.finishAutomaticReconnectParticipant(e);
    });
  }
  finishAutomaticReconnectParticipant(e) {
    e.pendingParticipants--, this.completeAutomaticReconnectFlightIfReady(e);
  }
  completeAutomaticReconnectFlightIfReady(e) {
    if (!(!e.workspaceSettled || e.pendingParticipants !== 0)) {
      if (this.automaticReconnectFlight === e && (this.automaticReconnectFlight = void 0), e.hasError) {
        e.completion.error(e.error);
        return;
      }
      e.completion.complete(e.workspaceOutcome ?? "disconnected");
    }
  }
  async runAutomaticReconnect() {
    const e = this.remoteAuthority;
    if (!e || !this.remoteAgentService.getConnection()) return "disconnected";
    if (this.reconnectSuppression === "permanent-failure" && this.repairPolicy.getRepairCapability(e).type === "supported") return await this.repairConnection({
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    }), this.connectionState.value === "connected" ? "connected" : "disconnected";
    this.failureMessage.set(void 0), this.reconnectSuppression = "none", this.connectionState.set("reconnecting"), this.syncReconcilerToState(this.connectionState.value);
    const t = Date.now();
    try {
      await this.remoteAgentService.retryConnection();
    } catch (n) {
      this.logService.error("[WorkspaceConnectionService] Background reconnect failed:", n), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "retry",
        outcome: "failed",
        durationMs: Date.now() - t,
        error: n
      }), this.connectionState.value !== "connected" && this.connectionState.set("disconnected");
    }
    return this.waitForAutomaticReconnectToSettle();
  }
  waitForAutomaticReconnectToSettle() {
    const e = this.connectionState.value;
    return e === "connected" || e === "disconnected" ? Promise.resolve(e) : new Promise(t => {
      const n = new We(),
        i = r => {
          n.dispose(), t(r);
        };
      n.add(this.connectionState.onChange(r => {
        r !== "connected" && r !== "disconnected" || i(r);
      })), n.add(nl(() => i("disconnected"), tfa));
    });
  }
  async ensureTransportReady(e = ur.None) {
    if (e.isCancellationRequested) throw new Ml();
    if (!this.remoteAuthority) return "connected";
    let t = 0,
      n = 0,
      i = !1,
      r = !1,
      s,
      o;
    for (; t < kzn && n < kzn;) {
      if (this.isTransportRecoveryActive()) {
        if (await this.waitForTransportRecovery(e), this.connectionState.value === "disconnected") return "disconnected";
        if (this.isTransportRecoveryActive()) {
          t++;
          continue;
        }
      }
      const a = this.connectionState.value;
      if (a !== "connected" && a !== "disconnected") {
        t++;
        continue;
      }
      if (a === "disconnected") {
        if (i || r) return "disconnected";
        i = !0;
      } else {
        s ??= !this.experimentService.checkFeatureGate("disable_remote_workspace_reh_healthcheck", {
          disableExposureLog: !1
        }), o ??= this.getTransportReadinessConfig();
        const c = this.provenConnectionEpoch,
          l = this.remoteAgentService.getConnection() ? await BP(this.getTransportReadinessProbeFlight(c, s, !r, o), e) : "failed";
        if (typeof l != "string") {
          const u = this.connectionState.value;
          if (u === "disconnected") return "disconnected";
          if (this.provenConnectionEpoch !== l.provenConnectionEpoch) {
            n++;
            continue;
          }
          if (u !== "connected" || this.isTransportRecoveryActive()) {
            t++;
            continue;
          }
          return "connected";
        }
        if (l === "stale") {
          n++;
          continue;
        }
        if (r) break;
        r = !0, n = 0;
      }
      await BP(this.repairConnection({
        skipCheapRetry: !0,
        forceAuthorityRepair: !0,
        waitForCompletion: !0
      }), e);
    }
    return this.connectionState.value === "connected" && this.connectionState.set("disconnected"), "disconnected";
  }
  async waitForTransportRecovery(e) {
    for (;;) {
      const t = this.repairConnectionCompletion;
      t && (await BP(t, e));
      const n = this.connectionState.value;
      if (n !== "reconnecting" && n !== "repairing" && !this.isResolveAttemptActive) return;
      const i = new We();
      try {
        await BP(new Promise(r => {
          const s = () => {
            const o = this.connectionState.value;
            (o === "connected" || o === "disconnected") && !this.isResolveAttemptActive && r();
          };
          i.add(this.connectionState.onChange(s)), i.add(this.remoteConnectionProgressService.onDidChangeResolverActivity(s)), s();
        }), e);
      } finally {
        i.dispose();
      }
    }
  }
  isTransportRecoveryActive() {
    return this.repairConnectionCompletion !== void 0 || this.connectionState.value === "reconnecting" || this.connectionState.value === "repairing" || this.isResolveAttemptActive;
  }
  getTransportReadinessConfig() {
    const e = this.experimentService.getDynamicConfigParam("remote_workspace_readiness_config", "healthcheck_timeout_ms", {
        disableExposureLog: !1
      }),
      t = this.experimentService.getDynamicConfigParam("remote_workspace_readiness_config", "remote_extension_host_startup_grace_ms", {
        disableExposureLog: !1
      });
    return {
      healthcheckTimeoutMs: Number.isFinite(e) && e > 0 ? e : Szn,
      remoteExtensionHostStartupGraceMs: Number.isFinite(t) && t >= 0 ? t : Szn
    };
  }
  getTransportReadinessProbeFlight(e, t, n, i) {
    const r = `${e}:${t}:${n}:${i.healthcheckTimeoutMs}:${i.remoteExtensionHostStartupGraceMs}`,
      s = this.transportReadinessProbeFlights.get(r);
    if (s) return s;
    const o = this.runTransportReadinessProbe(e, t, n, i);
    this.transportReadinessProbeFlights.set(r, o);
    const a = () => {
      this.transportReadinessProbeFlights.get(r) === o && this.transportReadinessProbeFlights.delete(r);
    };
    return o.then(a, a), o;
  }
  async runTransportReadinessProbe(e, t, n, i) {
    for (let r = 0; r < kzn; r++) {
      const s = await this.runTransportReadinessHealthcheck(e, t, i.healthcheckTimeoutMs);
      if (s !== "absent") return s;
      if (!n || r === kzn - 1) return this.logService.warn("[WorkspaceConnectionService] Remote extension host healthcheck found no active host."), "failed";
      await $l(i.remoteExtensionHostStartupGraceMs / (kzn - 1));
    }
    return "failed";
  }
  async runTransportReadinessHealthcheck(e, t, n) {
    const i = this.remoteAuthority;
    if (!i) return "failed";
    if (this.provenConnectionEpoch !== e || this.connectionState.value !== "connected" || this.isResolveAttemptActive) return "stale";
    const [r, s] = await Promise.all([this.runConfirmedTransportReadinessHealthcheck("management transport", n, () => this.remoteAgentService.getRoundTripTime(), o => o.status === "rejected" || o.value === void 0), t ? this.runConfirmedTransportReadinessHealthcheck("remote extension host", n, o => this.extensionService.healthcheckRemoteExtensionHosts(i, o), o => o.status === "rejected") : Promise.resolve({
      status: "fulfilled",
      value: void 0
    })]);
    if (this.provenConnectionEpoch !== e || this.connectionState.value !== "connected" || this.isResolveAttemptActive) return "stale";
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
  async runConfirmedTransportReadinessHealthcheck(e, t, n, i) {
    const r = Date.now() + t,
      s = r + t;
    for (let o = 0;; o++) {
      const a = o === 0 ? t * 2 : Math.max(0, s - Date.now()),
        c = Promise.resolve().then(() => n(a)).then(p => ({
          status: "fulfilled",
          value: p
        }), p => ({
          status: "rejected",
          reason: p
        })),
        l = Math.max(0, r - Date.now()),
        u = await op(c, l);
      if (u !== void 0) {
        if (o === 1 || !i(u)) return u;
        continue;
      }
      this.logService.warn(`[WorkspaceConnectionService] Transport readiness soft deadline exceeded; still waiting for ${e} healthcheck.`);
      const h = await op(c, Math.max(0, s - Date.now()));
      if (h !== void 0) return h;
      this.logService.warn(`[WorkspaceConnectionService] Transport readiness hard deadline exceeded; ${e} healthcheck is still pending.`);
      return;
    }
  }
  async retryConnection(e) {
    const t = this.remoteAuthority;
    if (!t) return;
    e?.userInitiated === !0 && this.incidentTracker?.noteUserRecoveryAction();
    const n = this.reconnectSuppression === "user-cancelled";
    if (n && !Z9S(e)) return;
    if (n) return this.repairConnection({
      ...e,
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    });
    if (this.reconnectSuppression === "permanent-failure" && this.repairPolicy.getRepairCapability(t).type === "supported") return this.repairConnection({
      ...e,
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    });
    if (this.failureMessage.set(void 0), this.reconnectSuppression = "none", this.closeReconnectGaveUpPrompt(), this.syncReconcilerToState(this.connectionState.value), e?.waitForCompletion !== !0) {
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
      }), this.failureMessage.set(Yyo(r)), this.presentReconnectGaveUpPrompt({
        afterFailedManualReconnect: e?.userInitiated === !0
      });
      return;
    }
    if ((this.connectionState.value === "reconnecting" || this.connectionState.value === "repairing") && !(await this.waitForConnectionStateToSettle(tfa))) {
      this.logService.warn("[WorkspaceConnectionService] Awaited reconnect timed out before connection state settled.", {
        workspaceId: this.workspaceIdentifier.id
      }), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "retry",
        outcome: "retry_timeout"
      }), this.presentReconnectGaveUpPrompt({
        afterFailedManualReconnect: e?.userInitiated === !0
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
      afterFailedManualReconnect: e?.userInitiated === !0
    });
  }
  repairConnection(e) {
    if (this._store.isDisposed) return Promise.resolve();
    e?.userInitiated === !0 && this.incidentTracker?.noteUserRecoveryAction();
    const t = this.repairConnectionCompletion;
    if (t) return this.mergeRepairConnectionOptions(e), t;
    this.repairConnectionOptions = {}, this.mergeRepairConnectionOptions(e);
    const n = new So();
    this.repairConnectionCancellation.value = n;
    const i = this.runRepairConnection(this.repairConnectionOptions, n.token);
    this.repairConnectionCompletion = i;
    const r = () => {
      this.repairConnectionCompletion === i && (this.repairConnectionCompletion = void 0, this.repairConnectionOptions = void 0, this.repairConnectionCancellation.value === n && this.repairConnectionCancellation.clear());
    };
    return i.then(r, r), i;
  }
  mergeRepairConnectionOptions(e) {
    const t = this.repairConnectionOptions;
    !t || !e || (t.waitForCompletion ||= e.waitForCompletion === !0, t.skipCheapRetry ||= e.skipCheapRetry === !0, t.forceAuthorityRepair ||= e.forceAuthorityRepair === !0, t.userInitiated ||= e.userInitiated === !0);
  }
  async runRepairConnection(e, t) {
    const n = this.remoteAuthority;
    if (!n) return;
    const i = this.reconnectSuppression === "user-cancelled",
      r = this.reconnectSuppression !== "none";
    this.failureMessage.set(void 0), this.closeReconnectGaveUpPrompt(), this.reconnectSuppression = "none", this.syncReconcilerToState(this.connectionState.value);
    const s = this.repairPolicy.getRepairCapability(n);
    let o = !1;
    try {
      if (s.type === "unsupported" && !i && aG(n) === void 0) {
        await BP(this.retryConnection(e), t);
        return;
      }
      if (!r && e?.skipCheapRetry !== !0) {
        const l = Date.now();
        if (await BP(this.remoteAgentService.retryConnection(), t), (await BP(this.waitForConnectionStateToSettle(tfa), t)) && this.connectionState.value === "connected") {
          this.recordCloudAgentWorkspaceConnectionOutcome({
            phase: "retry",
            outcome: "connected",
            durationMs: Date.now() - l
          });
          return;
        }
      }
      if (!(i || this.hadPriorSuccessfulConnection || e?.forceAuthorityRepair === !0 || aG(n) !== void 0)) {
        this.connectionState.value === "disconnected" && this.presentReconnectGaveUpPrompt({
          afterFailedManualReconnect: e?.userInitiated === !0
        });
        return;
      }
      this.connectionState.set("repairing");
      const c = Date.now();
      if (await BP(this.extensionService.repairRemoteAuthority(n), t), s.type === "unsupported") {
        if (!(await BP(this.retryManagementConnectionForRepair(), t))) throw new Error("Remote management connection retry did not reconnect.");
      } else if ((await this.remoteAgentService.repairConnection({
        replaceManagementConnectionOnServerTokenLoss: s.replaceManagementConnectionOnServerTokenLoss,
        cancellationToken: t
      })).type === "permanentFailure") throw this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "repair",
        outcome: "permanent_failure",
        durationMs: Date.now() - c
      }), o = !0, new Error("Remote management connection repair reached permanent failure.");
      this.extensionService.resumeRemoteExtensionInitialization(n), this.connectionState.set("repairing"), s.type === "supported" ? await this.extensionService.repairRemoteExtensionHosts(n, t) : await this.extensionService.waitForRemoteExtensionHostsReady(n, t), this.markConnected({
        provenTransport: !0
      }), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "repair",
        outcome: "connected",
        durationMs: Date.now() - c
      });
      return;
    } catch (a) {
      if (Ia(a) && t.isCancellationRequested) {
        this.markConnectingCancelled();
        return;
      }
      this.logService.error("[WorkspaceConnectionService] Failed to repair workspace connection:", a), this.failureMessage.set(Rg(a)), o || this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "repair",
        outcome: "failed",
        error: a
      });
    }
    this.connectionState.value !== "connected" && (this.reconnectSuppression = i ? "user-cancelled" : "permanent-failure", this.connectionState.set("disconnected"), i || this.presentReconnectGaveUpPrompt({
      afterFailedManualReconnect: e?.userInitiated === !0
    }));
  }
  markConnectingCancelled() {
    this.closeReconnectGaveUpPrompt(), this.reconnectSuppression = "user-cancelled", this.transportReconnectActive = !1, this.failureMessage.set(void 0), this.connectionState.set("disconnected"), this.syncReconcilerToState(this.connectionState.value);
  }
  cancelReconnectWork(e) {
    this.remoteAgentService.getConnection()?.cancelReconnect(), this.extensionService.cancelRemoteAuthorityResolution(e), this.transportReconnectActive = !1;
  }
  maybeEscalateResolverRetryToRepair(e, t) {
    const n = this.repairPolicy.getAutomaticResolverRetryRepairThreshold(e);
    n === void 0 || t < n || this.automaticReconnectInBackground && this.hadPriorSuccessfulConnection && this.connectionState.value === "reconnecting" && this.reconnectSuppression === "none" && this.repairConnectionCompletion === void 0 && this.transportReconnectActive && this.repairPolicy.canCancelTransportReconnect(e) && this.repairPolicy.canCancelConnecting(e) && this.repairPolicy.getRepairCapability(e).type === "supported" && (this.cancelReconnectWork(e), this.repairConnection({
      skipCheapRetry: !0,
      forceAuthorityRepair: !0
    }));
  }
  cancelConnecting() {
    const e = this.remoteAuthority;
    if (!e || !this.canCancelConnecting) return;
    if (this.connectionState.value === "connected") {
      this.extensionService.cancelRemoteAuthorityResolution(e);
      return;
    }
    this.repairConnectionCancellation.value?.cancel(), this.cancelReconnectWork(e), this.markConnectingCancelled();
  }
  runTransportReconcileForTest() {
    this.reconciler?.reconcileNow();
  }
  async retryManagementConnectionForRepair() {
    const e = this.remoteAgentService.getConnection();
    if (!e) return await this.remoteAgentService.retryConnection(), this.remoteAgentService.getConnection() !== null || this.remoteConnectionProgressService.isConnected();
    let t = !1,
      n = !1;
    const i = e.onDidStateChange(r => {
      r.type === 4 && (t = !0), r.type === 3 && (n = !0);
    });
    try {
      await this.remoteAgentService.retryConnection();
    } finally {
      i.dispose();
    }
    return !n && (t || this.remoteConnectionProgressService.isConnected());
  }
  async waitForConnectionStateToSettle(e) {
    return this.connectionState.value !== "reconnecting" && this.connectionState.value !== "repairing" ? !0 : new Promise(t => {
      const n = setTimeout(() => {
          i.dispose(), t(!1);
        }, e),
        i = this.connectionState.onChange(r => {
          r === "reconnecting" || r === "repairing" || (clearTimeout(n), i.dispose(), t(!0));
        });
    });
  }
  computeRemoteAuthority() {
    if (hp(this.workspaceIdentifier) && this.workspaceIdentifier.uri.scheme === ft.vscodeRemote) return this.workspaceIdentifier.uri.authority;
    if (mk(this.workspaceIdentifier) && this.workspaceIdentifier.configPath.scheme === ft.vscodeRemote) return this.workspaceIdentifier.configPath.authority;
  }
  syncReconcilerToState(e) {
    (e === "reconnecting" || e === "disconnected") && this.reconnectSuppression !== "user-cancelled" ? this.reconciler?.start() : this.reconciler?.stop();
  }
  presentReconnectGaveUpPrompt(e) {
    if (this.environmentService.isGlass !== !0) return;
    this.closeReconnectGaveUpPrompt();
    const t = e?.afterFailedManualReconnect === !0;
    this.reconnectGaveUpHandle = this.notificationService.prompt(Ws.Error, k(t ? 13512 : 13513, null), [{
      label: k(t ? 13514 : 13515, null),
      run: () => {
        this._store.isDisposed || this.repairConnection({
          skipCheapRetry: !0,
          forceAuthorityRepair: !0,
          userInitiated: !0
        });
      }
    }], {
      sticky: !0,
      id: t ? "workspaceConnection.reconnectFailed" : "workspaceConnection.reconnectGaveUp"
    });
  }
  closeReconnectGaveUpPrompt() {
    this.reconnectGaveUpHandle?.close(), this.reconnectGaveUpHandle = void 0;
  }
  markConnected(e) {
    this.closeReconnectGaveUpPrompt(), this.reconnectSuppression = "none", this.failureMessage.set(void 0);
    let t = this.provenConnectionEpoch;
    return e.provenTransport && (t = this.recordProvenTransport()), this.remoteAuthority && this.remoteConnectionProgressService.report({
      authority: this.remoteAuthority,
      phase: "connected"
    }), this.connectionState.set("connected"), t;
  }
  promoteToConnectedFromReconcile(e) {
    this.reconnectSuppression !== "user-cancelled" && (this.connectionState.value !== "reconnecting" && this.connectionState.value !== "disconnected" || (this.logReconcilePromotedToConnected(e), this.markConnected({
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
    const e = this.remoteConnectionProgressService.getResolverActivity();
    return e?.kind === "resolving" || e?.kind === "installing" || e?.kind === "retrying";
  }
  getRecoveryOwner() {
    return this.repairConnectionCompletion !== void 0 ? "repair" : this.automaticReconnectFlight !== void 0 ? "flight" : this.transportReconnectActive ? "transport" : this.isResolveAttemptActive ? "resolver" : this.connectionState.value === "reconnecting" ? "reconcile" : "none";
  }
  demoteToDisconnectedFromReconcile() {
    this.getRecoveryOwner() === "reconcile" && this.connectionState.set("disconnected");
  }
  demoteToReconnectingFromReconcile(e) {
    if (this.provenConnectionEpoch === e && this.connectionState.value === "connected") {
      const t = this.remoteAuthority;
      t && this.remoteConnectionProgressService.report({
        authority: t,
        phase: "connect"
      }), this.connectionState.set("reconnecting");
    }
  }
  logReconcilePromotedToConnected(e) {
    if (this.logService.info("[WorkspaceConnectionService] Promoted workspace to connected after authority resolved.", {
      workspaceId: this.workspaceIdentifier.id,
      priorState: e
    }), !this.hadPriorSuccessfulConnection) return;
    const t = oEe(this.remoteAuthority),
      n = {
        remoteName: t === "none" ? "local" : t,
        connectionState: "connected",
        priorState: e
      };
    this.cursorAuthenticationService.privacyMode() || (n.workspaceId = this.workspaceIdentifier.id), this.structuredLogService.warn("transport", "Workspace connection reconciled to connected", n);
  }
  bindWorkspaceConnectionState(e, t, n) {
    const i = this.remoteAgentService.getConnection();
    if (!i) return e.set("disconnected"), Ee.None;
    const r = !!this.remoteAuthorityResolverService.getConnectionData(t);
    e.set(n && r ? "connected" : "reconnecting");
    const s = n ? "connected" : "reconnecting",
      o = new We();
    let a = !1,
      c;
    const l = Date.now();
    if (n) {
      const u = o.add(new O9S({
        remoteAuthority: t,
        getConnectionState: () => e.value,
        isUserCancelled: () => this.reconnectSuppression === "user-cancelled",
        isNetworkOffline: () => !rn.navigator.onLine,
        isTransportReconnectActive: () => this.transportReconnectActive,
        isResolverActivelyConnecting: () => this.isResolverActivelyConnecting(),
        hadPriorSuccessfulConnection: () => this.hadPriorSuccessfulConnection,
        markPriorSuccessfulConnection: () => this.recordProvenTransport(),
        getProvenConnectionEpoch: () => this.provenConnectionEpoch,
        promoteToConnected: h => this.promoteToConnectedFromReconcile(h),
        demoteToDisconnected: () => this.demoteToDisconnectedFromReconcile(),
        demoteToReconnecting: h => this.demoteToReconnectingFromReconcile(h),
        repairAfterAuthorityRecovered: () => this.repairAfterAuthorityRecoveredFromReconcile()
      }, this.remoteAgentService, this.remoteAuthorityResolverService, this.extensionService, this.repairPolicy, this.logService));
      this.reconciler = u, o.add(en(() => {
        this.reconciler === u && (this.reconciler = void 0);
      })), o.add(Yt(rn, "online", () => u.resumeBackgroundRepair())), o.add(this.remoteAuthorityResolverService.onDidChangeConnectionData(() => {
        !this.remoteAuthorityResolverService.getConnectionData(t) && e.value === "connected" && e.set("reconnecting"), (e.value === "reconnecting" || e.value === "disconnected") && u.schedule();
      })), o.add(this.hostService.onDidChangeFocus(h => {
        h && u.resumeBackgroundRepair();
      })), o.add(e.onChange(h => this.syncReconcilerToState(h))), this.syncReconcilerToState(e.value), this.remoteAuthorityResolverService.resolveAuthority(t).then(() => {
        o.isDisposed || u.schedule();
      }, h => {
        if (o.isDisposed || a || e.value === "repairing" || this.reconnectSuppression === "user-cancelled") return;
        if (Ia(h)) {
          this.markConnectingCancelled();
          return;
        }
        const p = this.remoteConnectionProgressService.getActiveResolveAttempt(t);
        if (p !== void 0) {
          c?.resolveAttempt !== p && (c = {
            source: "authority",
            error: h,
            provenConnectionEpoch: this.provenConnectionEpoch,
            resolveAttempt: p
          });
          return;
        }
        this.logService.warn("[WorkspaceConnectionService] Remote authority resolution failed:", h), this.failureMessage.set(Rg(h)), e.set("disconnected");
      });
    }
    return this.remoteAgentService.getRawEnvironment().then(() => {
      o.isDisposed || a || e.value !== s || (this.markConnected({
        provenTransport: !0
      }), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "initial_raw_environment",
        outcome: "connected",
        durationMs: Date.now() - l
      }));
    }, u => {
      if (o.isDisposed || a || e.value !== s) return;
      if (Ia(u)) {
        this.markConnectingCancelled();
        return;
      }
      const h = this.remoteConnectionProgressService.getActiveResolveAttempt(t);
      if (n && h !== void 0) {
        c?.resolveAttempt !== h && (c = {
          source: "environment",
          error: u,
          provenConnectionEpoch: this.provenConnectionEpoch,
          resolveAttempt: h
        });
        return;
      }
      this.logService.warn("[WorkspaceConnectionService] Initial remote workspace connection failed:", u), this.failureMessage.set(Rg(u)), e.set("disconnected"), this.recordCloudAgentWorkspaceConnectionOutcome({
        phase: "initial_raw_environment",
        outcome: "failed",
        durationMs: Date.now() - l,
        error: u
      });
    }), o.add(i.onDidStateChange(u => {
      switch (a = !0, u.type) {
        case 0:
          this.remoteConnectionProgressService.report({
            authority: t,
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
      if (e.value !== "repairing") switch (u.type) {
        case 0:
        case 2:
        case 1:
          if (this.reconnectSuppression !== "none" && e.value === "disconnected") break;
          this.failureMessage.set(void 0), e.set("reconnecting"), this.recordCloudAgentWorkspaceConnectionOutcome({
            phase: "persistent_connection",
            outcome: "reconnecting"
          });
          break;
        case 3:
          {
            const h = this.repairPolicy.getRepairCapability(t),
              p = this.reconnectSuppression !== "user-cancelled" && h.type === "supported" && Shh(u.reason, h);
            this.reconnectSuppression !== "user-cancelled" && (this.reconnectSuppression = "permanent-failure", this.failureMessage.set(u.reason?.startsWith("Unknown reconnection token (") ? "The workspace connection expired" : u.reason ?? "The workspace connection could not be restored."), !u.handled && !p && this.presentReconnectGaveUpPrompt()), e.set("disconnected"), this.recordCloudAgentWorkspaceConnectionOutcome({
              phase: "persistent_connection",
              outcome: "permanent_failure"
            }), p && this.repairConnection({
              skipCheapRetry: !0,
              forceAuthorityRepair: !0
            });
            break;
          }
        case 4:
          if (this.reconnectSuppression !== "user-cancelled" && this.extensionService.isRemoteExtensionInitializationSuspended(t)) {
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
      if (!n || u.authority !== t) return;
      if (u.activity !== void 0) {
        if (this.reconnectSuppression === "user-cancelled") return;
        this.failureMessage.set(void 0), e.value === "disconnected" && e.set("reconnecting"), u.activity.kind === "retrying" && this.maybeEscalateResolverRetryToRepair(t, u.activity.attempt);
        return;
      }
      if (this.remoteConnectionProgressService.isResolveAttemptActive(t)) return;
      if (this.reconnectSuppression === "user-cancelled") {
        c = void 0;
        return;
      }
      const h = c;
      if (c = void 0, h) {
        if (e.value === "repairing" || h.resolveAttempt !== u.resolveAttempt || h.provenConnectionEpoch !== this.provenConnectionEpoch) return;
        const p = h.source === "authority" ? "[WorkspaceConnectionService] Remote authority resolution failed:" : "[WorkspaceConnectionService] Initial remote workspace connection failed:";
        this.logService.warn(p, h.error), this.failureMessage.set(Rg(h.error)), e.set("disconnected"), h.source === "environment" && this.recordCloudAgentWorkspaceConnectionOutcome({
          phase: "initial_raw_environment",
          outcome: "failed",
          durationMs: Date.now() - l,
          error: h.error
        });
        return;
      }
    })), o;
  }
  getCloudAgentConnectionContext() {
    const e = this.remoteAuthority,
      t = aG(e);
    if (!e || !t) return;
    const n = oEe(e);
    return {
      agentId: t,
      remoteName: n === "other" ? "background-composer" : n
    };
  }
  recordCloudAgentWorkspaceConnectionOutcome(e) {
    const t = this.getCloudAgentConnectionContext();
    if (!t) return;
    const n = {
      phase: e.phase,
      outcome: e.outcome,
      remoteName: t.remoteName,
      connectionState: this.connectionState.value
    };
    if (this.metricsService.increment({
      stat: "cloud_agent.workspace_connection",
      tags: n
    }), e.durationMs !== void 0 && this.metricsService.distribution({
      stat: "cloud_agent.workspace_connection.duration_ms",
      value: e.durationMs,
      tags: n
    }), e.emitLog === !1 || e.outcome === "connected" || e.outcome === "reconnecting") return;
    const i = {
      ...X9S(e.error),
      agentId: t.agentId,
      phase: e.phase,
      outcome: e.outcome,
      durationMs: e.durationMs,
      remoteName: t.remoteName,
      connectionState: this.connectionState.value
    };
    this.structuredLogService.warn("cloud_agents", "WorkspaceConnectionService: cloud agent workspace connection outcome", i);
  }
};