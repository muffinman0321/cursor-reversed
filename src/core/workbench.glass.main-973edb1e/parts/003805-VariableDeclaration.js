var A5x = "glass.remoteDormancy.suspended",
  R5x = "glass.remoteDormancy.suspendSkipped",
  P5x = "glass.remoteDormancy.resumed",
  M5x = "glass.remoteDormancy.resumeLatencyMs",
  D5x = "glass.remoteDormancy.dormantDurationMs",
  N5x = "glass.remoteDormancy.suspendedConnections",
  L5x = "glass.remoteDormancy.dormantQueuedMessages",
  O5x = "glass.remoteDormancy.dormantQueuedBytes",
  F5x = "glass.remoteDormancy.sessionLost",
  B5x = "glass.remoteDormancy.writtenOffReconnected",
  lny = 1e3,
  cny = 4 * 1024 * 1024,
  U5x = 20 * lny,
  j5x = 16 * cny,
  $5x = 6e4,
  H5x = 5,
  Cio = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this.agentVisibility = t, this.remoteAgentService = e, this.workspaceConnectionService = n, this.windowActivityService = i, this.userActivityService = r, this.hostService = s, this.experimentService = o, this.aiGenerationRegistryService = a, this.backgroundWorkService = l, this.metricsService = c, this.logService = u, this.consecutiveWindowIdleMinutes = 0, this.consecutiveHiddenAgentMinutes = 0, this.hasExposedForCurrentStreak = {
        window_idle: !1,
        hidden_agent: !1
      }, this.consecutiveResumeFailures = 0, this.hasEnabledDormancy = !1, this.dormancyKillSwitchActive = !1, this.restoreAfterSuspend = !1, this.workStartedDuringSuspend = !1, this.selectionResolvedHere = !1, this.awaitingRepair = !1, this.agentWasWorking = !1, this.repairRequestedForTurn = !0, this.isDisposed = !1;
      const d = this.remoteAgentService.getConnection()?.remoteAuthority;
      if (!d || v2(d) === void 0) return;
      this._register(this.userActivityService.onDidChangeIsActive(p => {
        p && this.onAttentionReturned("user_activity");
      })), this._register(this.hostService.onDidChangeFocus(p => {
        p && this.onAttentionReturned("window_focus");
      })), this._register(this.windowActivityService.onDidChangeBackgrounded(p => {
        p || this.onAttentionReturned("window_foreground");
      })), this._register(this.agentVisibility.onDidChangeVisibility(() => {
        const p = this.agentVisibility.isSelected(),
          f = p && !this.selectionResolvedHere;
        this.selectionResolvedHere = p, f && this.onAttentionReturned("agent_selected");
      })), this._register(this.aiGenerationRegistryService.inprogressAIGenerations.event(() => {
        this.onAgentWorkChanged();
      })), this._register(this.backgroundWorkService.backgroundWorkItems.event(() => {
        this.onAgentWorkChanged();
      })), this._register(this.experimentService.onDidChangeGates(p => {
        p.changedGates?.has("glass_remote_connection_dormancy") !== !1 && this.onDormancyGateChanged();
      })), this.agentWasWorking = this.agentVisibility.hasAgentWorkForWorkspace(), this._register(this.agentVisibility.onDidChangeAgentWork(() => {
        this.onAgentWorkStatusChanged();
      })), this._register(this.workspaceConnectionService.connectionState.onChange(p => {
        p === "connected" && this.onWorkspaceReconnected(), p === "disconnected" && this.repairForAgentTurn();
      })), this._register(new JE()).cancelAndSet(() => void this.onTick(), $5x);
    }
    dispose() {
      this.isDisposed = !0, this.attentionDuringSuspend = void 0, this.recordDormantDuration(), super.dispose();
    }
    getConfig() {
      const t = this.experimentService.getDynamicConfig("glass_remote_connection_dormancy_config", {
        disableExposureLog: !0
      });
      return {
        windowIdleMinutes: t.windowIdleMinutesToSuspend ?? 0,
        hiddenAgentMinutes: t.hiddenAgentMinutesToSuspend ?? 0,
        suspendWhileWindowFocused: t.suspendWhileWindowFocused ?? !1,
        maxDormantQueuedMessages: t.maxDormantQueuedMessages ?? lny,
        maxDormantQueuedBytes: t.maxDormantQueuedBytes ?? cny,
        hardMaxDormantQueuedMessages: t.hardMaxDormantQueuedMessages ?? U5x,
        hardMaxDormantQueuedBytes: t.hardMaxDormantQueuedBytes ?? j5x
      };
    }
    isWindowIdle(t) {
      return this.windowActivityService.isBackgrounded ? !0 : t && !this.userActivityService.isActive;
    }
    async onTick() {
      if (this.resumeInFlight || this.suspendInFlight || this.awaitingRepair) return;
      if (this.dormantSinceMs !== void 0) {
        if (await this.relieveDormantQueuePressure()) return;
        await this.retryResumeIfAttended();
        return;
      }
      const {
        windowIdleMinutes: t,
        hiddenAgentMinutes: e,
        suspendWhileWindowFocused: n
      } = this.getConfig();
      this.consecutiveWindowIdleMinutes = this.isWindowIdle(n) ? this.consecutiveWindowIdleMinutes + 1 : 0, this.consecutiveHiddenAgentMinutes = this.agentVisibility.isVisible() ? 0 : this.consecutiveHiddenAgentMinutes + 1;
      const i = this.dueTrigger(t, e);
      if (i === void 0) return;
      const r = this.experimentService.checkFeatureGate("glass_remote_connection_dormancy", {
        disableExposureLog: this.hasExposedForCurrentStreak[i]
      });
      this.hasExposedForCurrentStreak[i] = !0, r && (this.hasEnabledDormancy = !0, this.dormancyKillSwitchActive = !1, await this.suspend(i));
    }
    onDormancyGateChanged() {
      if (!this.hasEnabledDormancy) return;
      const t = this.experimentService.checkFeatureGate("glass_remote_connection_dormancy", {
        disableExposureLog: !0
      });
      if (this.dormancyKillSwitchActive = !t, !t) {
        if (this.consecutiveWindowIdleMinutes = 0, this.consecutiveHiddenAgentMinutes = 0, this.suspendInFlight !== void 0) {
          this.restoreAfterSuspend = !0;
          return;
        }
        this.dormantSinceMs !== void 0 && (this.restoreAfterSuspend = !0, this.resume("gate_disabled").catch(e => this.logService.error("[RemoteConnectionDormancy] Failed to restore the remote connection after the dormancy gate was disabled.", e)));
      }
    }
    onAgentWorkChanged() {
      if (this.hasResumableAgentWork()) {
        if (this.suspendInFlight !== void 0) {
          this.workStartedDuringSuspend = !0;
          return;
        }
        this.dormantSinceMs !== void 0 && this.resume("work_started").catch(t => this.logService.error("[RemoteConnectionDormancy] Failed to restore a dormant connection for active agent work.", t));
      }
    }
    hasResumableAgentWork() {
      return this.describeActiveAgentWork() !== void 0 && this.agentVisibility.hasAgentWorkForWorkspace();
    }
    async relieveDormantQueuePressure() {
      const t = this.remoteAgentService.getDormantConnectionQueueStats();
      if (t.connections === 0) return !1;
      this.metricsService.distribution({
        stat: L5x,
        value: t.queuedMessages
      }), this.metricsService.distribution({
        stat: O5x,
        value: t.queuedBytes
      });
      const {
        maxDormantQueuedMessages: e,
        maxDormantQueuedBytes: n,
        hardMaxDormantQueuedMessages: i,
        hardMaxDormantQueuedBytes: r
      } = this.getConfig();
      return t.queuedMessages > i || t.queuedBytes > r ? (this.logService.warn(`[RemoteConnectionDormancy] ${t.queuedMessages} message(s) / ${t.queuedBytes} byte(s) are parked on the dormant connection, over the hard ceiling; treating the session as lost.`), this.handOffToRepair("queue_pressure", "queue_ceiling"), !0) : t.queuedMessages <= e && t.queuedBytes <= n ? !1 : (this.logService.info(`[RemoteConnectionDormancy] Waking the dormant connection: ${t.queuedMessages} message(s) / ${t.queuedBytes} byte(s) are parked on it, over the configured cap.`), await this.resume("queue_pressure"), !0);
    }
    async retryResumeIfAttended() {
      !this.dormancyKillSwitchActive && !this.restoreAfterSuspend && !this.isAttendedFor(this.dormantTrigger) || (await this.resume(this.dormancyKillSwitchActive || this.restoreAfterSuspend ? "gate_disabled" : "resume_retry"));
    }
    isAttendedFor(t) {
      return t === "hidden_agent" ? this.agentVisibility.isSelected() : !this.isWindowIdle(this.getConfig().suspendWhileWindowFocused);
    }
    dueTrigger(t, e) {
      if (t > 0 && this.consecutiveWindowIdleMinutes >= t) return "window_idle";
      if (e > 0 && this.consecutiveHiddenAgentMinutes >= e) return "hidden_agent";
    }
    describeActiveAgentWork() {
      const t = this.aiGenerationRegistryService.inprogressAIGenerations.value.length;
      if (t > 0) return `${t} AI generation(s) are in progress`;
      if (n5v(this.backgroundWorkService)) return "an agent is waiting on a background task";
    }
    async suspend(t) {
      const e = this.describeActiveAgentWork();
      if (e) {
        this.logService.info(`[RemoteConnectionDormancy] Not suspending (${t}) because ${e}.`), this.recordSkip(t, "agent_work");
        return;
      }
      if (!this.remoteAgentService.getConnection()) {
        this.recordSkip(t, "no_connection");
        return;
      }
      const n = this.remoteAgentService.suspendConnectionForDormancy();
      this.suspendingTrigger = t, this.suspendInFlight = n.then(() => {}, () => {});
      let i;
      try {
        i = await n;
      } finally {
        this.suspendInFlight = void 0, this.suspendingTrigger = void 0;
      }
      if (this.isDisposed) return;
      if (i === 0) {
        this.attentionDuringSuspend = void 0, this.restoreAfterSuspend = !1, this.workStartedDuringSuspend = !1, this.recordSkip(t, "nothing_to_suspend");
        return;
      }
      if (i < 0) {
        this.dormantSinceMs = Date.now(), this.dormantTrigger = t, this.consecutiveResumeFailures = 0, await this.resume("suspend_recovery");
        return;
      }
      this.dormantSinceMs = Date.now(), this.dormantTrigger = t, this.consecutiveResumeFailures = 0, this.logService.info(`[RemoteConnectionDormancy] Suspended ${i} connection(s) after ${this.idleMinutesFor(t)} unattended minute(s) (${t}).`), this.metricsService.increment({
        stat: A5x,
        tags: {
          trigger: t
        }
      }), this.metricsService.distribution({
        stat: N5x,
        value: i,
        tags: {
          trigger: t
        }
      });
      const r = this.attentionDuringSuspend;
      this.attentionDuringSuspend = void 0;
      const s = this.dormancyKillSwitchActive || this.restoreAfterSuspend ? "gate_disabled" : this.workStartedDuringSuspend || this.hasResumableAgentWork() ? "work_started" : r !== void 0 && this.isAttendedFor(t) ? r : void 0;
      this.workStartedDuringSuspend = !1, s !== void 0 && (this.logService.info(`[RemoteConnectionDormancy] Attention returned (${s}) while suspending; resuming immediately.`), await this.resume(s));
    }
    idleMinutesFor(t) {
      return t === "window_idle" ? this.consecutiveWindowIdleMinutes : this.consecutiveHiddenAgentMinutes;
    }
    onAttentionReturned(t) {
      if (t === "agent_selected" ? (this.consecutiveHiddenAgentMinutes = 0, this.hasExposedForCurrentStreak.hidden_agent = !1) : this.isWindowIdle(this.getConfig().suspendWhileWindowFocused) || (this.consecutiveWindowIdleMinutes = 0, this.hasExposedForCurrentStreak.window_idle = !1), this.suspendInFlight !== void 0) {
        if (!this.isAttentionRelevantTo(t, this.suspendingTrigger)) return;
        this.attentionDuringSuspend ??= t;
        return;
      }
      this.dormantSinceMs !== void 0 && (!this.isAttentionRelevantTo(t, this.dormantTrigger) || !this.isAttendedFor(this.dormantTrigger) || this.resume(t).catch(e => this.logService.error("[RemoteConnectionDormancy] Failed to resume the remote connection.", e)));
    }
    isAttentionRelevantTo(t, e) {
      return e === "hidden_agent" ? t === "agent_selected" : t !== "agent_selected";
    }
    async resume(t) {
      if (this.dormantSinceMs === void 0) return;
      const e = this.resumeInFlight;
      if (e) {
        await e;
        return;
      }
      const n = Date.now(),
        i = this.remoteAgentService.resumeConnectionFromDormancy().finally(() => {
          this.resumeInFlight === i && (this.resumeInFlight = void 0);
        });
      this.resumeInFlight = i;
      let r = "failed",
        s;
      try {
        r = (await i) ? "connected" : "failed";
      } finally {
        if (s = r === "failed" ? this.remoteAgentService.getConnectionPermanentFailure() : void 0, !this.isDisposed) {
          const o = Date.now() - n;
          this.logService.info(`[RemoteConnectionDormancy] Resume (${t}) ${r} after ${o}ms.`), this.metricsService.increment({
            stat: P5x,
            tags: {
              trigger: t,
              outcome: r,
              failure_kind: s ?? "none"
            }
          }), this.metricsService.distribution({
            stat: M5x,
            value: o,
            tags: {
              trigger: t,
              outcome: r
            }
          });
        }
      }
      if (!this.isDisposed) {
        if (r === "connected") {
          this.restoreAfterSuspend = !1, this.recordDormantDuration();
          return;
        }
        if (s === "serverStateLost") {
          this.logService.warn(`[RemoteConnectionDormancy] Resume (${t}) failed because the server no longer knows the suspended session; handing the connection to workspace repair.`), this.handOffToRepair(t, "token_loss");
          return;
        }
        if (s === "authorityUnavailable") {
          this.logService.warn(`[RemoteConnectionDormancy] Resume (${t}) failed because the remote is no longer available; no longer resuming it.`), this.writeOffDormantSession(t, "authority_unavailable");
          return;
        }
        if (!this.remoteAgentService.isConnectionDormant()) {
          this.logService.warn(`[RemoteConnectionDormancy] Resume (${t}) failed and the connection is no longer dormant; leaving recovery to workspace repair.`), this.writeOffDormantSession(t, "dormancy_abandoned");
          return;
        }
        this.consecutiveResumeFailures++, this.consecutiveResumeFailures === H5x && this.logService.warn(`[RemoteConnectionDormancy] Resume failed ${this.consecutiveResumeFailures} times; retrying once per minute while the workspace is attended.`);
      }
    }
    handOffToRepair(t, e) {
      this.writeOffDormantSession(t, e), this.requestWorkspaceRepair();
    }
    onAgentWorkStatusChanged() {
      const t = this.agentVisibility.hasAgentWorkForWorkspace();
      t && !this.agentWasWorking && (this.repairRequestedForTurn = !1), this.agentWasWorking = t, this.repairForAgentTurn();
    }
    repairForAgentTurn() {
      if (!this.agentWasWorking || this.repairRequestedForTurn || !this.awaitingRepair && this.workspaceConnectionService.connectionState.value !== "disconnected") return;
      this.repairRequestedForTurn = !0;
      const t = this.workspaceConnectionService.beginAutomaticReconnect();
      if (t.type === "suppressed") {
        this.repairRequestedForTurn = !1;
        return;
      }
      this.awaitingRepair = !0, this.logService.info("[RemoteConnectionDormancy] The workspace is disconnected while the agent runs a turn; asking workspace recovery to reconnect."), t.completion.then(() => this.onRepairSettled(), e => this.logService.error("[RemoteConnectionDormancy] Workspace recovery during an agent turn failed.", e));
    }
    requestWorkspaceRepair() {
      this.awaitingRepair = !0, this.repairRequestedForTurn = !0, this.workspaceConnectionService.repairConnection({
        skipCheapRetry: !0,
        forceAuthorityRepair: !0
      }).then(() => this.onRepairSettled(), t => this.logService.error("[RemoteConnectionDormancy] Workspace repair of a lost dormant session failed.", t));
    }
    onRepairSettled() {
      !this.isDisposed && this.workspaceConnectionService.connectionState.value === "connected" && this.onWorkspaceReconnected();
    }
    onWorkspaceReconnected() {
      if (!this.awaitingRepair) return;
      this.awaitingRepair = !1;
      const t = this.lastSessionLossReason;
      this.lastSessionLossReason = void 0, t !== void 0 && (this.metricsService.increment({
        stat: B5x,
        tags: {
          reason: t
        }
      }), this.logService.info("[RemoteConnectionDormancy] The workspace reconnected after its dormant session was written off; dormancy is eligible again."));
    }
    writeOffDormantSession(t, e) {
      this.metricsService.increment({
        stat: F5x,
        tags: {
          trigger: t,
          reason: e
        }
      }), this.awaitingRepair = this.workspaceConnectionService.connectionState.value !== "connected", this.lastSessionLossReason = this.awaitingRepair ? e : void 0, this.restoreAfterSuspend = !1, this.recordDormantDuration();
    }
    recordDormantDuration() {
      if (this.dormantSinceMs === void 0) return;
      const t = this.dormantTrigger ?? "window_idle";
      this.metricsService.distribution({
        stat: D5x,
        value: Date.now() - this.dormantSinceMs,
        tags: {
          trigger: t
        }
      }), this.dormantSinceMs = void 0, this.dormantTrigger = void 0, this.consecutiveResumeFailures = 0;
    }
    recordSkip(t, e) {
      this.metricsService.increment({
        stat: R5x,
        tags: {
          trigger: t,
          reason: e
        }
      });
    }
  };
Cio.ID = "workbench.contrib.remoteConnectionDormancy", Cio = Ae([F(1, Fh), F(2, _ie), F(3, oWc), F(4, gUn), F(5, Ec), F(6, Pr), F(7, jOn), F(8, WD), F(9, Mh), F(10, Ni)], Cio), qt(), g1(), Hl(), _J(), MO(), Ss(), Wde(), I2(), bs(), E(), Xn(), Kg(), bi(), qt(), Ve(), mp(), qn(), wu(), Vg(), vb(), IM(), Ug(), OYt(), cVe(), ul(), Nkl(), oS(), pAn(), OM();
var W5x = "cloudAgents.generating.last5m",
  uny = 300 * 1e3,
  G5x = 60 * 1e3,
  q5x = "subagents.running.last5m";
function dny(t) {
  if (t?.aborted) throw new Mc();
}
function hny(t) {
  const e = t.composerDataHandle.data.modelConfig;
  return e === void 0 ? void 0 : $ae(e);
}
function z5x(t, e) {
  let n = !1;
  return async i => {
    if (!n) {
      n = !0;
      try {
        await t.restoreFailedSubmission(e, i);
      } catch (r) {
        Sr(r);
      }
    }
  };
}
function pny(t, e, n, i) {
  for (const r of e) t.set(r, n);
  for (const [r, s] of t) n - s > i && t.delete(r);
  return t.size;
}