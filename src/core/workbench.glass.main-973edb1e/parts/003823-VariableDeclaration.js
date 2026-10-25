var Vny = "mcp_shared_process_transports",
  Ddu = "mcp.ensureSharedOAuthStoreMigrated",
  Ndu = 3e4,
  Ldu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this.mcpService = t, this.mcpProcessService = e, this.experimentService = n, this.workspaceContextService = i, this.logService = r, this.structuredLogService = s, this.environmentService = o, this.mcpProcessSnapshotFanoutService = a, this.commandService = l, this.workbenchCommandRegistry = c, this.workbenchMcpOAuthStoreService = u, this.workspaceRegistration = this._register(new ei()), this.oauthCallbackOverride = this._register(new ei()), this.initializeGeneration = 0, this.hasLoggedGateExposure = !1, this.hasLoggedWaitingForExperimentService = !1, this.sharedProcessEnabled = !1, this.oauthForwardingEnabled = !1, this.isDisposed = !1, this.serverService = EP.toService(this.mcpProcessService.getChannel(X8e.servers)), this.workspaceId = this.workspaceContextService.getWorkspace().id, this.initialize(), this._register(this.experimentService.onDidChangeGates(d => {
        (d.changedGates === void 0 || d.changedGates.has(Vny)) && this.initialize();
      })), this._register(this.workbenchCommandRegistry.onDidRegisterCommand(d => {
        d === Ddu && this.initialize();
      })), this._register(this.mcpService.onDidInitialize(() => this.initialize())), this._register(this.mcpService.onSettingsChanged(() => this.initialize()));
    }
    dispose() {
      this.isDisposed || (this.isDisposed = !0, this.initializeGeneration++, this.mcpProcessSnapshotFanoutService.setSharedProcessGateEnabled(this.workspaceId, !1), this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(this.workspaceId, "legacy"), this.sharedProcessEnabled = !1, this.setSharedProcessRoutingAllowed(this.workspaceId, !1), this.clearSharedProcessRouting(), this.notifyRoutingReady(), super.dispose());
    }
    logRouting(t, e, n, i, r) {
      const s = `[McpProcessAfterRestoredContribution] ${n}`;
      i instanceof Error ? this.logService[t](s, i) : this.logService[t](s), Ok(this.structuredLogService, t, s, i, {
        subkey: x4x,
        event: e,
        source: A4x,
        workspaceId: this.workspaceId,
        ...r
      });
    }
    initialize() {
      if (this.isDisposed) return;
      const t = ++this.initializeGeneration;
      this.initializeAsync(t).catch(e => {
        this.logRouting("warn", xIe.initFailed, "failed to initialize shared-process routing", e), this.isDisposed || this.notifyRoutingReady();
      });
    }
    isStaleInitialize(t) {
      return this.isDisposed || t !== this.initializeGeneration;
    }
    finalizeSharedProcessRouting(t, e, n) {
      this.isStaleInitialize(t) || (this.applySharedProcessRouting(e, n), this.notifyRoutingReady());
    }
    async initializeAsync(t) {
      const e = this.workspaceId;
      if (this.isDisposed) return;
      if (this.environmentService.remoteAuthority) {
        this.mcpProcessSnapshotFanoutService.setSharedProcessGateEnabled(e, !1), this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(e, "legacy"), this.sharedProcessEnabled && (this.sharedProcessEnabled = !1, this.clearSharedProcessRouting()), this.setSharedProcessRoutingAllowed(e, !1), this.updateOAuthCallbackForwarding(this.experimentService.isInitialized() && this.checkSharedProcessGate(!0)), this.logRouting("info", xIe.remoteDisabled, "shared-process MCP routing disabled for remote workspace", void 0, {
          remoteAuthority: this.environmentService.remoteAuthority
        }), this.notifyRoutingReady();
        return;
      }
      const n = await this.resolveSharedProcessGateEnabled();
      if (n !== void 0 && !(t !== this.initializeGeneration || this.isDisposed)) if (this.latchedSharedProcessGate === void 0 && this.mcpProcessSnapshotFanoutService.setSharedProcessGateEnabled(e, n), this.latchedSharedProcessGate !== void 0 && this.logPendingReloadIfGateChanged(this.latchedSharedProcessGate), this.updateOAuthCallbackForwarding(n), n) {
        if (this.latchedSharedProcessGate === void 0) {
          this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(e, "shared-process");
          const i = await this.ensureSharedOAuthStoreMigrated();
          if (this.isDisposed) {
            this.notifyRoutingReady();
            return;
          }
          if (t !== this.initializeGeneration) return;
          if (!i) {
            this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(e, "legacy"), this.logRouting("warn", xIe.oauthMigrationIncomplete, "shared-process MCP routing waiting because OAuth store migration did not complete"), this.sharedProcessEnabled = !1, this.setSharedProcessRoutingAllowed(e, !1), this.clearSharedProcessRouting(), this.notifyRoutingReady();
            return;
          }
          if (this.environmentService.remoteAuthority) {
            this.sharedProcessEnabled = !1, this.setSharedProcessRoutingAllowed(e, !1), this.clearSharedProcessRouting(), this.notifyRoutingReady();
            return;
          }
          if (!this.checkSharedProcessGate(!0)) {
            this.latchedSharedProcessGate = !1, this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(e, "legacy"), this.updateOAuthCallbackForwarding(!1), this.logRouting("info", xIe.routingLatchedDisabledAfterMigration, "latched shared-process MCP routing disabled for this session after OAuth migration", void 0, {
              sharedProcessGateEnabled: !1
            }), this.finalizeSharedProcessRouting(t, e, !1);
            return;
          }
          this.latchedSharedProcessGate = !0, this.logRouting("info", xIe.routingLatchedEnabled, "latched shared-process MCP routing enabled for this session after OAuth migration", void 0, {
            sharedProcessGateEnabled: !0
          });
        }
        this.finalizeSharedProcessRouting(t, e, !0);
      } else this.latchedSharedProcessGate === void 0 && (this.latchedSharedProcessGate = !1, this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(e, "legacy"), this.logRouting("info", xIe.routingLatchedDisabled, "latched shared-process MCP routing disabled for this session", void 0, {
        sharedProcessGateEnabled: !1
      })), this.finalizeSharedProcessRouting(t, e, !1);
    }
    notifyRoutingReady() {
      this.mcpProcessSnapshotFanoutService.markSharedProcessRoutingReady(this.workspaceId);
    }
    async resolveSharedProcessGateEnabled() {
      if (this.latchedSharedProcessGate !== void 0) return this.latchedSharedProcessGate;
      if (!(!(await this.waitForExperimentServiceInitialized()) || this.isDisposed)) return this.checkSharedProcessGate();
    }
    async waitForExperimentServiceInitialized() {
      return this.experimentService.isInitialized() ? !0 : (this.hasLoggedWaitingForExperimentService || (this.hasLoggedWaitingForExperimentService = !0, this.logRouting("info", xIe.waitingForExperiment, "waiting to latch shared-process MCP routing until experiment service is initialized")), new Promise(t => {
        if (this.experimentService.isInitialized()) {
          t(!this.isDisposed);
          return;
        }
        let e = !1;
        const n = o => {
            e || (e = !0, i.dispose(), r.dispose(), t(o));
          },
          i = this.experimentService.onDidChangeGates(() => {
            this.experimentService.isInitialized() && n(!this.isDisposed);
          }),
          r = On(() => clearTimeout(s)),
          s = setTimeout(() => {
            this.experimentService.isInitialized() || (this.logRouting("warn", xIe.experimentInitTimeout, `experiment service did not initialize within ${Ndu}ms; unblocking MCP routing`, void 0, {
              experimentInitTimeoutMs: Ndu
            }), n(!1));
          }, Ndu);
      }));
    }
    checkSharedProcessGate(t = this.hasLoggedGateExposure) {
      const e = this.experimentService.checkFeatureGate(Vny, {
        disableExposureLog: t
      });
      return this.hasLoggedGateExposure = !0, e;
    }
    logPendingReloadIfGateChanged(t) {
      if (!this.experimentService.isInitialized()) return;
      const e = this.checkSharedProcessGate(!0);
      e !== t && this.logRouting("debug", xIe.gateChangedWhileLatched, `shared-process MCP routing gate changed to ${e} but session is latched to ${t}; reload the window to apply`, void 0, {
        currentGateEnabled: e,
        latchedGateEnabled: t
      });
    }
    applySharedProcessRouting(t, e) {
      if (!this.isDisposed) {
        if (e) {
          if (this.sharedProcessEnabled) return;
          this.sharedProcessEnabled = !0, this.workspaceRegistration.value = this.mcpProcessSnapshotFanoutService.registerWorkspaceMcpService(t, this.mcpService), this.setSharedProcessRoutingAllowed(t, !0);
          return;
        }
        this.sharedProcessEnabled && (this.sharedProcessEnabled = !1, this.clearSharedProcessRouting()), this.setSharedProcessRoutingAllowed(t, !1);
      }
    }
    setSharedProcessRoutingAllowed(t, e) {
      this.sharedProcessRoutingAllowed !== e && (this.sharedProcessRoutingAllowed = e, this.mcpProcessSnapshotFanoutService.setSharedProcessRoutingAllowed(t, e));
    }
    async isSharedOAuthStoreMigrationCompleteInWorkbench() {
      try {
        return (await this.workbenchMcpOAuthStoreService.call({
          kind: "migration.isComplete"
        })) === !0;
      } catch (t) {
        this.logRouting("warn", xIe.oauthMigrationStatusReadFailed, "failed to read shared OAuth migration status from workbench store", t);
        return;
      }
    }
    triggerExtensionOAuthStoreMigrationInBackground() {
      this.commandService.executeCommand(Ddu).catch(() => {});
    }
    async runExtensionOAuthStoreMigrationCommand() {
      try {
        return (await this.commandService.executeCommand(Ddu)) === !0;
      } catch (t) {
        return this.logRouting("debug", xIe.oauthMigrationCommandFailed, "shared OAuth store migration command failed", t), !1;
      }
    }
    async ensureSharedOAuthStoreMigrated() {
      return (await this.isSharedOAuthStoreMigrationCompleteInWorkbench()) === !0 ? (this.triggerExtensionOAuthStoreMigrationInBackground(), !0) : this.runExtensionOAuthStoreMigrationCommand();
    }
    clearSharedProcessRouting() {
      this.workspaceRegistration.clear();
    }
    updateOAuthCallbackForwarding(t) {
      this.oauthForwardingEnabled !== t && (this.oauthForwardingEnabled = t, t ? this.registerOAuthCallbackOverride() : this.oauthCallbackOverride.clear());
    }
    registerOAuthCallbackOverride() {
      this.oauthCallbackOverride.value = Czi.registerHandler({
        canHandleURL: t => fUn(t) !== void 0,
        handleURL: async t => {
          let e;
          const n = this.workspaceContextService.getWorkspace().id,
            i = fUn(t)?.owner.workspaceId ?? n;
          try {
            e = await this.serverService.handleOAuthCallback({
              query: t.query,
              currentOwner: {
                workspaceId: i
              }
            });
          } catch (r) {
            return this.logRouting("warn", xIe.oauthCallbackHandlerFailed, "shared-process OAuth callback handler failed", r), !1;
          }
          return e.kind === "handled" ? !0 : (e.kind === "error" && this.logRouting("warn", xIe.oauthCallbackHandlerError, `shared-process OAuth callback handler returned error: ${e.reason}${e.error ? ` (${e.error})` : ""}`, void 0, {
            oauthCallbackReason: e.reason,
            oauthCallbackError: e.error
          }), !1);
        }
      });
    }
  };
Ldu = Ae([F(0, Iw), F(1, kNt), F(2, Pr), F(3, kr), F(4, Ni), F(5, qh), F(6, cs), F(7, wlt), F(8, sr), F(9, yV), F(10, R8c)], Ldu), Wo(void 0, Ldu, Ho.AfterRestored), E(), Ve(), bi(), qt(), Ep(), Xi(), Zw(), g_(), Lt(), zd(), E();
var Odu = 45e3,
  R4x = class {
    constructor(t) {
      this.getLogService = t, this.nextGenerationId = 1, this.generationsById = new Map(), this.generationIdByContainer = new WeakMap(), this.registry = new FinalizationRegistry(e => this.handleContainerFinalized(e)), this.finalizationObservers = new Set();
    }
    trackWorkspaceCreation({
      container: t,
      workspaceId: e,
      label: n
    }) {
      const i = this.nextGenerationId++;
      this.generationsById.set(i, {
        generationId: i,
        workspaceId: e,
        label: n,
        createdAt: Date.now(),
        closedAt: void 0
      }), this.generationIdByContainer.set(t, i), this.registry.register(t, i, t);
    }
    markClosed(t) {
      const e = this.generationIdByContainer.get(t),
        n = e !== void 0 ? this.generationsById.get(e) : void 0;
      n && n.closedAt === void 0 && (n.closedAt = Date.now());
    }
    onGenerationFinalized(t) {
      return this.finalizationObservers.add(t), {
        dispose: () => this.finalizationObservers.delete(t)
      };
    }
    handleContainerFinalized(t) {
      const e = this.generationsById.get(t);
      if (!e) return;
      this.generationsById.delete(t);
      const n = e.closedAt !== void 0 ? Date.now() - e.closedAt : void 0;
      n !== void 0 ? this.getLogService()?.trace(`[WorkspaceCollection] Workspace "${e.label}" memory reclaimed ${n}ms after close`) : this.getLogService()?.trace(`[WorkspaceCollection] Workspace "${e.label}" memory reclaimed without being marked closed`);
      for (const i of this.finalizationObservers) i({
        generation: {
          ...e
        },
        reclaimedAfterCloseMs: n
      });
    }
    getDiagnostics(t = Odu) {
      const e = Date.now(),
        n = Array.from(this.generationsById.values(), i => ({
          ...i
        }));
      return {
        trackedGenerations: n,
        retainedAfterClose: n.filter(i => i.closedAt !== void 0 && e - i.closedAt >= t)
      };
    }
  };
wr(), ao(), bs(), jp(), rNn(), Wpe();
function Kny(t) {
  try {
    return t.invokeFunction(e => e.get(Pr)).checkFeatureGate("glass_dispose_workspace_on_release", {
      disableExposureLog: !0
    });
  } catch {
    return !1;
  }
}
var P4x = class {
    constructor(t, e, n, i) {
      this.workspaceIdentifier = t, this.displayName = e, this.instantiationService = n, this.container = i;
    }
  },
  M4x = 1e4,
  D4x = 10,
  N4x = 3,
  L4x = 100;
function O4x(t) {
  f8(e => {
    e.setFingerprint(["workspace-materialization-storm"]), e.setLevel("warning"), e.setTag("workspace_storm.count_bucket", t.count >= 50 ? "50_plus" : t.count >= 25 ? "25_49" : "10_24");
    const n = Object.entries(t.reasonCounts).sort((r, s) => s[1] - r[1])[0]?.[0] ?? "none";
    e.setTag("workspace_storm.dominant_reason", n), e.setContext("workspace_materialization_storm", {
      count: t.count,
      span_ms: t.spanMs,
      reason_counts: t.reasonCounts,
      materialized_total: t.materializedTotal,
      pending_open_count: t.pendingOpenCount,
      workspace_ids: t.workspaceIds.slice(0, L4x)
    });
    const i = new Error(`Workspace materialization storm: ${t.count} workspaces in ${t.spanMs}ms (dominant reason: ${n})`);
    i.name = "WorkspaceMaterializationStorm", M3(i);
  });
}
var Fdu = class vbu extends at {
  constructor(e, n) {
    super(), this._onDidChangeDiagnostics = this._register(new Ze()), this.onDidChangeDiagnostics = this._onDidChangeDiagnostics.event, this._onDidChangeMaterializedWorkspaceIdentifiers = this._register(new Ze()), this.onDidChangeMaterializedWorkspaceIdentifiers = this._onDidChangeMaterializedWorkspaceIdentifiers.event, this._onDidChangeMaterializedWorkspaceFolders = this._register(new Ze()), this.onDidChangeMaterializedWorkspaceFolders = this._onDidChangeMaterializedWorkspaceFolders.event, this._workspaces = new Map(), this._workspaceFolderListeners = this._register(new ua()), this._nextIndex = 0, this.windowLifecycleDisposables = this._register(new Pt()), this.openPromisesByWorkspaceId = new Map(), this.refCountsByWorkspaceId = new Map(), this.refReasonsByWorkspaceId = new Map(), this.pendingAskReasonsByWorkspaceId = new Map(), this.materializedReasonsByWorkspaceId = new Map(), this.recentMaterializations = [], this.materializationStormOpen = !1, this.materializationStormReportCount = 0, this.materializationStormReporter = O4x, this.pendingServiceDisposals = new Map(), this.orphanedWorkspacesByWorkspaceId = new Map(), this.retentionTracker = new R4x(() => this.windowLogService), this._failedDisposalCount = 0, this._workspacesContainer = e, this._workspaceFactory = n;
  }
  dispose() {
    for (const e of [...this.orphanedWorkspacesByWorkspaceId.keys()]) this.refCountsByWorkspaceId.has(e) || this.drainOrphanedWorkspaces(e);
    for (const e of [...this.pendingServiceDisposals.keys()]) this.runPendingServiceDisposal(e, "flushed-on-window-close");
    super.dispose();
  }
  async ensureWorkspaceInstance(e) {
    const n = e.id,
      i = this._workspaces.get(n),
      r = this.openPromisesByWorkspaceId.get(n);
    if (i) return;
    if (r) {
      await r;
      return;
    }
    const s = this.createWorkspaceInstance(e).finally(() => {
      this.openPromisesByWorkspaceId.delete(n), this._workspaces.has(n) || this.pendingAskReasonsByWorkspaceId.delete(n), this.emitDiagnosticsChange();
    });
    this.openPromisesByWorkspaceId.set(n, s), this.emitDiagnosticsChange(), await s;
  }
  getWorkspaceInstances() {
    return Array.from(this._workspaces.values());
  }
  getMaterializedWorkspaceIdentifiers() {
    return this.getWorkspaceInstances().map(e => e.workspaceIdentifier);
  }
  getMaterializedWorkspaceFolders() {
    const e = [];
    for (const n of this.getWorkspaceInstances()) {
      let i;
      try {
        i = n.instantiationService.invokeFunction(r => r.get(kr).getWorkspace().folders);
      } catch (r) {
        this.logWorkspaceFolderReadFailure(n, r);
        continue;
      }
      for (const r of i) e.push(r);
    }
    return e;
  }
  findWorkspaceOwningTextModel(e) {
    for (const n of this.getWorkspaceInstances()) try {
      if (n.instantiationService.invokeFunction(r => r.get(ld).getModel(e.uri)) === e) return n;
    } catch (i) {
      this.logWorkspaceReadFailure(n, "Failed to probe model ownership; excluding it from model-ownership resolution", i);
    }
  }
  trackWorkspaceFolderChanges(e) {
    const n = e.workspaceIdentifier.id;
    try {
      const i = e.instantiationService.invokeFunction(r => r.get(kr).onDidChangeWorkspaceFolders(() => this._onDidChangeMaterializedWorkspaceFolders.fire()));
      this._workspaceFolderListeners.set(n, i);
    } catch (i) {
      this.logWorkspaceFolderReadFailure(e, i);
    }
  }
  logWorkspaceFolderReadFailure(e, n) {
    this.logWorkspaceReadFailure(e, "Failed to read folders; excluding it from folder aggregation", n);
  }
  logWorkspaceReadFailure(e, n, i) {
    try {
      e.instantiationService.invokeFunction(r => r.get(Ni).warn(`[WorkspaceCollection] Workspace "${e.displayName}": ${n}`, i));
    } catch {}
  }
  getDiagnostics() {
    const e = [];
    for (const n of this.getWorkspaceInstances()) {
      const i = this.getWorkspaceLifecycleService(n),
        r = this.getRemoteAuthorityFromWorkspace(n);
      e.push({
        displayName: n.displayName,
        workspaceId: n.workspaceIdentifier.id,
        remoteAuthority: r,
        isSelected: !1,
        agentCount: this.refCountsByWorkspaceId.get(n.workspaceIdentifier.id) ?? 0,
        referenceReasons: this.getReferenceReasonsForDiagnostics(n.workspaceIdentifier.id),
        materializedReasons: this.getMaterializedReasonsForDiagnostics(n.workspaceIdentifier.id),
        connectionState: r ? this.getWorkspaceConnectionState(n) : "not-remote",
        lifecycle: i?.getDiagnosticState()
      });
    }
    return {
      totalCount: this._workspaces.size,
      workspaces: e,
      pendingOpenWorkspaceIds: Array.from(this.openPromisesByWorkspaceId.keys()),
      pendingDisposalCount: this.pendingServiceDisposals.size,
      failedDisposalCount: this._failedDisposalCount
    };
  }
  getRetentionDiagnostics(e) {
    return this.retentionTracker.getDiagnostics(e);
  }
  onWorkspaceGenerationFinalized(e) {
    return this.retentionTracker.onGenerationFinalized(e);
  }
  async createWorkspaceInstance(e) {
    return this._createWorkspaceInstanceInternal(e);
  }
  async _createWorkspaceInstanceInternal(e) {
    const n = this._nextIndex++,
      i = e.id,
      r = document.createElement("div");
    r.className = "workspace-container", r.setAttribute("data-workspace-id", i), r.setAttribute("data-workspace-index", String(n)), r.style.cssText = "width: 100%; height: 100%; position: absolute; top: 0; left: 0;", this._workspacesContainer.appendChild(r);
    const {
        instantiationService: s
      } = await this._workspaceFactory(e, n, r),
      o = this.getDisplayName(e),
      a = new P4x(e, o, s, r);
    this._workspaces.set(i, a);
    const l = this.pendingAskReasonsByWorkspaceId.get(i);
    return this.pendingAskReasonsByWorkspaceId.delete(i), l !== void 0 && (this.materializedReasonsByWorkspaceId.set(i, l), this.windowLogService?.info(`[WorkspaceCollection] Materialized workspace "${o}" (${i}) for reasons: ${qls(l).join(", ")}`)), this.noteMaterializationForStormDetection(i, l), this.retentionTracker.trackWorkspaceCreation({
      container: s,
      workspaceId: i,
      label: o
    }), this.trackWorkspaceFolderChanges(a), this.emitMaterializedWorkspaceIdentifiersChange(), this.emitDiagnosticsChange(), a;
  }
  noteMaterializationForStormDetection(e, n) {
    const i = Date.now(),
      r = this.recentMaterializations;
    for (; r.length > 0 && i - r[0].atMs > M4x;) r.shift();
    if (r.length === 0 && (this.materializationStormOpen = !1), r.push({
      atMs: i,
      workspaceId: e,
      reasons: n
    }), this.materializationStormOpen || r.length < D4x) return;
    this.materializationStormOpen = !0;
    const s = {};
    for (const a of r) {
      const l = a.reasons === void 0 ? ["(none)"] : qls(a.reasons);
      for (const c of l) s[c] = (s[c] ?? 0) + 1;
    }
    const o = {
      count: r.length,
      spanMs: i - r[0].atMs,
      reasonCounts: s,
      workspaceIds: r.map(a => a.workspaceId),
      materializedTotal: this._workspaces.size,
      pendingOpenCount: this.openPromisesByWorkspaceId.size - (this.openPromisesByWorkspaceId.has(e) ? 1 : 0)
    };
    try {
      this.windowLogService?.warn(`[WorkspaceCollection] Workspace materialization storm: ${o.count} workspaces in ${o.spanMs}ms; reasons: ${Object.entries(s).map(([a, l]) => `${a}\xD7${l}`).join(", ")}; live=${o.materializedTotal} pending=${o.pendingOpenCount}`), this.materializationStormReportCount < N4x && (this.materializationStormReportCount++, this.materializationStormReporter(o));
    } catch (a) {
      this.windowLogService?.warn("[WorkspaceCollection] Failed to report materialization storm", a);
    }
  }
  setMaterializationStormReporterForTest(e) {
    this.materializationStormReporter = e;
  }
  async deleteWorkspaceInstance(e, n) {
    if (e === eI.id) {
      this.windowLifecycleService?.willShutdown || Sr(new Error(`WorkspaceCollectionService: refused to delete the root workspace outside window shutdown (context: ${n?.shutdownContext ?? "unknown"})`));
      return;
    }
    const i = this._workspaces.get(e);
    if (!i) return;
    const r = this.getWorkspaceLifecycleService(i);
    if (r) {
      const s = n?.reason ?? 1;
      if (!(await r.requestShutdown(s, {
        context: n?.shutdownContext
      }))) return;
    }
    if (this._workspaces.delete(e), this.materializedReasonsByWorkspaceId.delete(e), this._workspaceFolderListeners.deleteAndDispose(e), this.retentionTracker.markClosed(i.instantiationService), i.container.remove(), !this.refCountsByWorkspaceId.has(e)) Kny(i.instantiationService) && this.scheduleWorkspaceServiceDisposal(i);else {
      const s = this.orphanedWorkspacesByWorkspaceId.get(e);
      s === void 0 ? this.orphanedWorkspacesByWorkspaceId.set(e, [i]) : s.push(i), this.windowLogService?.info(`[WorkspaceCollection] Deferred service disposal for workspace "${i.displayName}" (${e}): a reference was re-acquired during shutdown; disposal runs when the last reference is released`);
    }
    this.emitMaterializedWorkspaceIdentifiersChange(), this.emitDiagnosticsChange();
  }
  scheduleWorkspaceServiceDisposal(e) {
    if (this._store.isDisposed) return;
    const n = e.workspaceIdentifier.id;
    for (this.runPendingServiceDisposal(n, "retired-early"); this.pendingServiceDisposals.size >= vbu.MAX_PENDING_SERVICE_DISPOSALS;) {
      const r = this.pendingServiceDisposals.keys().next();
      if (r.done) break;
      this.runPendingServiceDisposal(r.value, "retired-early");
    }
    const i = setTimeout(() => this.runPendingServiceDisposal(n, "grace-elapsed"), vbu.SERVICE_DISPOSAL_GRACE_MS);
    this.pendingServiceDisposals.set(n, {
      workspace: e,
      cancelTimer: () => clearTimeout(i),
      scheduledAtMs: Date.now()
    }), this.windowLogService?.info(`[WorkspaceCollection] Scheduled service disposal for workspace "${e.displayName}" (${n}); ${this.pendingServiceDisposals.size} pending`);
  }
  runPendingServiceDisposal(e, n) {
    const i = this.pendingServiceDisposals.get(e);
    if (!i) return;
    this.pendingServiceDisposals.delete(e), i.cancelTimer(), n === "retired-early" ? this.windowLogService?.info(`[WorkspaceCollection] Retiring pending service disposal early for workspace "${e}" (pending-disposal cap exceeded or id re-closed)`) : n === "flushed-on-window-close" && this.windowLogService?.info(`[WorkspaceCollection] Flushing pending service disposal for workspace "${e}" (window closing)`);
    const r = Date.now() - i.scheduledAtMs;
    try {
      i.workspace.instantiationService.dispose(), this.windowLogService?.info(`[WorkspaceCollection] Disposed services for workspace "${e}" ${r}ms after scheduling`);
    } catch (s) {
      this._failedDisposalCount++, this.windowLogService?.error(`[WorkspaceCollection] Failed to dispose services for workspace "${e}"`, s), Sr(s);
    }
    this.emitDiagnosticsChange();
  }
  registerWindowLifecycle(e, n) {
    this.windowLifecycleService = e, this.windowLogService = n, this.windowLifecycleDisposables.clear(), this.windowLifecycleDisposables.add(e.onBeforeShutdown(i => {
      i.veto(this.handleBeforeWindowShutdown(i.reason), "workspaceCollection.beforeShutdown");
    })), this.windowLifecycleDisposables.add(e.onWillShutdown(i => {
      i.join(this.handleWillWindowShutdown(i.reason), {
        id: "workspaceCollection.willShutdown",
        label: D(13511, null)
      });
    }));
  }
  getWorkspaceLifecycleService(e) {
    const n = e.instantiationService.invokeFunction(i => i.get(Cp));
    return n instanceof Hie ? n : void 0;
  }
  getWorkspaceConnectionState(e) {
    return e.instantiationService.invokeFunction(n => n.get(_ie).connectionState.value);
  }
  getRemoteAuthorityFromWorkspace(e) {
    return e.instantiationService.invokeFunction(n => n.get(cs).remoteAuthority);
  }
  async handleBeforeWindowShutdown(e) {
    const n = this.getWorkspaceInstances();
    return (await Promise.all(n.map(r => {
      const s = this.getWorkspaceLifecycleService(r);
      return s ? s.prepareShutdown(e) : !1;
    }))).some(Boolean);
  }
  async handleWillWindowShutdown(e) {
    const n = this.getWorkspaceInstances();
    await Promise.all(n.map(async i => {
      const r = this.getWorkspaceLifecycleService(i);
      r && (await r.stopProcesses(e), await r.completeShutdown(e));
    }));
  }
  async createWorkspaceReference(e, n) {
    const i = Y9(e) ?? e,
      r = i.id;
    this._workspaces.has(r) || this.pendingAskReasonsByWorkspaceId.set(r, (this.pendingAskReasonsByWorkspaceId.get(r) ?? 0) | n);
    const s = this.refCountsByWorkspaceId.get(r) ?? 0;
    this.refCountsByWorkspaceId.set(r, s + 1), this.trackReferenceReason(r, n, 1), this.emitDiagnosticsChange();
    let o = !1;
    const a = () => {
      o || (o = !0, this.trackReferenceReason(r, n, -1), this.releaseWorkspaceReference(r));
    };
    try {
      await this.ensureWorkspaceInstance(i);
    } catch (c) {
      throw a(), c;
    }
    const l = this._workspaces.get(r);
    if (!l) throw a(), new Error(`Workspace ${r} was not materialized`);
    return o && this.cleanupWorkspaceIfUnreferenced(r), {
      object: l,
      dispose: a,
      [Symbol.dispose]: a
    };
  }
  trackReferenceReason(e, n, i) {
    let r = this.refReasonsByWorkspaceId.get(e);
    r || (r = new Map(), this.refReasonsByWorkspaceId.set(e, r));
    const s = (r.get(n) ?? 0) + i;
    s > 0 ? r.set(n, s) : (r.delete(n), r.size === 0 && this.refReasonsByWorkspaceId.delete(e));
  }
  getReferenceReasonsForDiagnostics(e) {
    const n = this.refReasonsByWorkspaceId.get(e);
    return n ? Array.from(n, ([i, r]) => {
      const s = qls(i).join("+");
      return r === 1 ? s : `${s} x${r}`;
    }) : [];
  }
  getMaterializedReasonsForDiagnostics(e) {
    const n = this.materializedReasonsByWorkspaceId.get(e);
    return n === void 0 ? [] : qls(n);
  }
  releaseWorkspaceReference(e) {
    const n = this.refCountsByWorkspaceId.get(e) ?? 0,
      i = Math.max(0, n - 1);
    i === 0 ? (this.refCountsByWorkspaceId.delete(e), this.emitDiagnosticsChange(), this.cleanupWorkspaceIfUnreferenced(e)) : (this.refCountsByWorkspaceId.set(e, i), this.emitDiagnosticsChange());
  }
  cleanupWorkspaceIfUnreferenced(e) {
    if (!this.refCountsByWorkspaceId.has(e) && (this.drainOrphanedWorkspaces(e), this._workspaces.has(e))) {
      this.deleteWorkspaceInstance(e, {
        shutdownContext: "no-refs"
      });
      return;
    }
  }
  drainOrphanedWorkspaces(e) {
    const n = this.orphanedWorkspacesByWorkspaceId.get(e);
    if (n !== void 0) {
      this.orphanedWorkspacesByWorkspaceId.delete(e);
      for (const i of n) Kny(i.instantiationService) && this.scheduleWorkspaceServiceDisposal(i);
    }
  }
  emitDiagnosticsChange() {
    this._onDidChangeDiagnostics.fire(this.getDiagnostics());
  }
  emitMaterializedWorkspaceIdentifiersChange() {
    this._onDidChangeMaterializedWorkspaceIdentifiers.fire(this.getMaterializedWorkspaceIdentifiers());
  }
  getDisplayName(e) {
    return DSf(e);
  }
};
Fdu.SERVICE_DISPOSAL_GRACE_MS = 3e4, Fdu.MAX_PENDING_SERVICE_DISPOSALS = 3;
var F4x = Fdu;
zd(), E(), Rr(), Sn(), Ep(), Pm(), Gu(), zd();
async function B4x(t, e, n) {
  const i = [],
    r = [];
  for (const s of e) {
    const o = st.parse(s),
      a = await n.getSingleFolderWorkspaceIdentifier(o);
    if (!a) {
      r.push(`${o.toString()}: workspace identifier: unresolved`);
      continue;
    }
    const l = new Set(t.getRetentionDiagnostics().trackedGenerations.map(u => u.generationId)),
      c = await t.createWorkspaceReference(a, Oc.Unknown);
    try {
      await U4x(c.object, o, r);
    } finally {
      for (const u of t.getRetentionDiagnostics().trackedGenerations) l.has(u.generationId) || i.push(u.generationId);
      c.dispose();
    }
  }
  return {
    churnedGenerationIds: i,
    exerciseErrors: r
  };
}
async function U4x(t, e, n) {
  const i = async (r, s) => {
    try {
      await s();
    } catch (o) {
      n.push(`${t.displayName}: ${r}: ${o}`);
    }
  };
  await i("in-memory model", () => {
    t.instantiationService.invokeFunction(r => {
      const s = r.get(ld).createModel(`workspace retention churn fixture
`, null),
        o = s.onDidChangeContent(() => {});
      s.setValue(`workspace retention churn fixture edited
`), o.dispose(), s.dispose();
    });
  }), await i("file model reference", async () => {
    (await t.instantiationService.invokeFunction(s => s.get(zh).createModelReference(js(e, "README.md")))).dispose();
  }), await i("quick input", () => {
    t.instantiationService.invokeFunction(r => {
      const s = r.get(Pl).createQuickPick();
      s.placeholder = "workspace retention churn probe", s.show(), s.hide(), s.dispose();
    });
  });
}
E(), Ns(), Ve(), ape(), wV(), wr();
var Yny = 6e4,
  j4x = class extends at {
    constructor(t, e, n, i) {
      super(), this.source = t, this.metricsService = e, this.clientNumericMetricsService = n, this.enabled = !1, this.sweepIntervalMs = Yny, this.retainedAfterCloseThresholdMs = Odu, this.seenGenerations = new Map(), this.lastGaugedKinds = new Set(), this._register(t.onWorkspaceGenerationFinalized(r => this.handleGenerationFinalized(r))), this._register(On(() => this.clearSweepTimer())), this.bindConfig(i);
    }
    bindConfig(t) {
      const e = t.getDynamicConfigParamProperty("glass_workspace_lifecycle_metrics", "enabled"),
        n = t.getDynamicConfigParamProperty("glass_workspace_lifecycle_metrics", "sweep_interval_ms"),
        i = t.getDynamicConfigParamProperty("glass_workspace_lifecycle_metrics", "retained_after_close_threshold_ms"),
        r = a => {
          this.enabled = a === !0, this.installSweepTimer();
        },
        s = a => {
          this.sweepIntervalMs = this.positiveNumberOrDefault(a, Yny), this.installSweepTimer();
        },
        o = a => {
          this.retainedAfterCloseThresholdMs = this.positiveNumberOrDefault(a, Odu);
        };
      this._register(e.event(r)), this._register(n.event(s)), this._register(i.event(o)), o(i.nonReactive()), s(n.nonReactive()), r(e.nonReactive());
    }
    positiveNumberOrDefault(t, e) {
      return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e;
    }
    installSweepTimer() {
      this.clearSweepTimer(), this.enabled && (this.sweepTimer = Ut.setInterval(() => this.sweep(), this.sweepIntervalMs));
    }
    clearSweepTimer() {
      this.sweepTimer !== void 0 && (Ut.clearInterval(this.sweepTimer), this.sweepTimer = void 0);
    }
    handleGenerationFinalized(t) {
      this.seenGenerations.delete(t.generation.generationId), this.enabled && (this.metricsService.increment({
        stat: "glass.workspace.finalized"
      }), t.reclaimedAfterCloseMs !== void 0 && this.metricsService.distribution({
        stat: "glass.workspace.time_to_finalize_ms",
        value: t.reclaimedAfterCloseMs
      }));
    }
    sweep() {
      if (!this.enabled) return;
      const t = this.source.getRetentionDiagnostics(this.retainedAfterCloseThresholdMs);
      let e = 0,
        n = 0,
        i = 0;
      const r = new Set();
      for (const o of t.trackedGenerations) {
        r.add(o.generationId);
        const a = o.closedAt !== void 0;
        a && i++;
        const l = this.seenGenerations.get(o.generationId);
        l ? !l.closed && a && (l.closed = !0, n++) : (e++, a && n++, this.seenGenerations.set(o.generationId, {
          closed: a
        }));
      }
      for (const o of this.seenGenerations.keys()) r.has(o) || this.seenGenerations.delete(o);
      e > 0 && this.metricsService.increment({
        stat: "glass.workspace.created",
        value: e
      }), n > 0 && this.metricsService.increment({
        stat: "glass.workspace.closed",
        value: n
      }), this.metricsService.gauge({
        stat: "glass.workspace.awaiting_finalization",
        value: i
      }), this.metricsService.gauge({
        stat: "glass.workspace.retained_after_close",
        value: t.retainedAfterClose.length
      });
      const s = this.source.getDiagnostics();
      this.metricsService.gauge({
        stat: "glass.workspace.pending_disposal",
        value: s.pendingDisposalCount
      }), this.metricsService.gauge({
        stat: "glass.workspace.failed_disposal",
        value: s.failedDisposalCount
      }), this.emitMaterializedGauges(s), this.metricsService.distribution({
        stat: "glass.workspace.materialized_per_window",
        value: s.workspaces.length
      }), this.metricsService.distribution({
        stat: "glass.workspace.retained_after_close_per_window",
        value: t.retainedAfterClose.length
      }), this.clientNumericMetricsService.report("glass.workspace.retained_after_close", t.retainedAfterClose.length), this.clientNumericMetricsService.report("glass.workspace.awaiting_finalization", i), this.clientNumericMetricsService.report("glass.workspace.materialized", s.workspaces.length), this.clientNumericMetricsService.report("glass.workspace.pending_disposal", s.pendingDisposalCount), this.clientNumericMetricsService.report("glass.workspace.failed_disposal", s.failedDisposalCount);
    }
    emitMaterializedGauges(t) {
      const e = new Map();
      for (const n of t.workspaces) {
        const i = $4x(n);
        e.set(i, (e.get(i) ?? 0) + 1);
      }
      for (const n of this.lastGaugedKinds) e.has(n) || e.set(n, 0);
      this.lastGaugedKinds.clear();
      for (const [n, i] of e) i > 0 && this.lastGaugedKinds.add(n), this.metricsService.gauge({
        stat: "glass.workspace.materialized",
        value: i,
        tags: {
          kind: n
        }
      });
    }
  };