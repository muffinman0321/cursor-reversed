var FFa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.mcpProcessService = e, this.environmentService = t, this.liveWorkspaceMcpServiceRegistry = n, this.userDataProfileService = i, this.hostedMcpPlacementService = r, this.processListeners = this._register(new on()), this.serviceListeners = this._register(new We()), this.serviceListenerDisposables = new WeakMap(), this.workspaceRegistrations = new Map(), this.enabled = !1, this.allowedWorkspaceIds = new Set(), this.generation = 0, this.sharedProcessGateEnabledByWorkspaceId = new Map(), this.sharedProcessSessionModeByWorkspaceId = new Map(), this.routingReadyByWorkspaceId = new Map(), this.activeProfile = this.userDataProfileService.currentProfile, this.serverService = Nx.toService(this.mcpProcessService.getChannel(a3e.servers)), this.toolService = Nx.toService(this.mcpProcessService.getChannel(a3e.tools)), this.initialize(), this._register(this.userDataProfileService.onDidChangeCurrentProfile(s => {
      this.activeProfile = s.profile, this.handleProfileChange();
    })), this._register(this.liveWorkspaceMcpServiceRegistry.onDidChangeRegisteredWorkspaceService(s => {
      s.type === "added" ? (this.attachServiceListeners(s.workspaceId, s.mcpService), this.hydrateService(s.workspaceId, s.mcpService)) : this.detachServiceListeners(s.mcpService);
    }));
    for (const {
      workspaceId: s,
      mcpService: o
    } of this.liveWorkspaceMcpServiceRegistry.entries()) this.attachServiceListeners(s, o);
  }
  registerWorkspaceMcpService(e, t) {
    const n = this.workspaceRegistrations.get(e);
    if (n?.mcpService === t) return n.refCount++, en(() => this.releaseWorkspaceRegistration(e, t));
    n && this.disposeWorkspaceRegistration(n);
    const i = {
      workspaceId: e,
      mcpService: t,
      registryRegistration: this.liveWorkspaceMcpServiceRegistry.register(e, t),
      refCount: 1,
      hasFactory: !1
    };
    return this.workspaceRegistrations.set(e, i), this.syncFactoryForRegistration(i), this.hydrateService(e, t), en(() => this.releaseWorkspaceRegistration(e, t));
  }
  setSharedProcessSessionMode(e, t) {
    (this.sharedProcessSessionModeByWorkspaceId.get(e) ?? "pending") !== t && (this.sharedProcessSessionModeByWorkspaceId.set(e, t), this.initialize());
  }
  setSharedProcessGateEnabled(e, t) {
    this.sharedProcessGateEnabledByWorkspaceId.set(e, t);
  }
  isSharedProcessGateEnabled(e) {
    return this.sharedProcessGateEnabledByWorkspaceId.get(e) ?? !1;
  }
  isSharedProcessSessionCommitted() {
    for (const e of this.sharedProcessSessionModeByWorkspaceId.values()) if (e === "shared-process") return !0;
    return !1;
  }
  setSharedProcessRoutingAllowed(e, t) {
    const n = this.workspaceRegistrations.get(e);
    this.allowedWorkspaceIds.has(e) !== t && (t ? this.allowedWorkspaceIds.add(e) : this.allowedWorkspaceIds.delete(e), n && (this.syncFactoryForRegistration(n), t && this.hydrateService(e, n.mcpService)));
  }
  isSharedProcessRoutingAllowed(e) {
    return this.allowedWorkspaceIds.has(e);
  }
  markSharedProcessRoutingReady(e) {
    const t = this.routingReadyByWorkspaceId.get(e);
    if (t?.isSettled) return;
    const n = t ?? new $p();
    t || this.routingReadyByWorkspaceId.set(e, n), n.complete();
  }
  whenSharedProcessRoutingReady(e) {
    const t = this.routingReadyByWorkspaceId.get(e);
    if (t?.isSettled) return Promise.resolve();
    let n = t;
    return n || (n = new $p(), this.routingReadyByWorkspaceId.set(e, n)), n.p;
  }
  async clearAllSharedProcessTokensForCurrentProfile() {
    return this.environmentService.remoteAuthority ? 0 : (await this.serverService.clearAllTokensForProfile({
      profileId: this.activeProfile.id,
      isDefaultProfile: this.activeProfile.isDefault
    })).length;
  }
  handleProfileChange() {
    this.generation++;
    const e = this.generation;
    for (const t of this.workspaceRegistrations.values()) t.hasFactory = !1, this.syncFactoryForRegistration(t), this.allowedWorkspaceIds.has(t.workspaceId) && this.hydrateService(t.workspaceId, t.mcpService, e);
  }
  initialize() {
    const e = this.isSharedProcessSessionCommitted();
    if (e === this.enabled || (this.enabled = e, this.generation++, this.processListeners.clear(), this.snapshotService = void 0, this.syncRegisteredServiceFactories(), !e)) return;
    const t = Nx.toService(this.mcpProcessService.getChannel(a3e.snapshots));
    this.snapshotService = t;
    const n = this.generation,
      i = new We();
    i.add(t.onDidReceiveSnapshots(r => {
      this.applySnapshotsToRegisteredServices(r);
    })), this.processListeners.value = i, this.hydrateRegisteredServices(n);
  }
  attachServiceListeners(e, t) {
    if (this.serviceListenerDisposables.has(t)) return;
    const n = new We();
    n.add(t.onDidInitialize(() => {
      this.hydrateService(e, t, this.generation);
    })), n.add(t.onSettingsChanged(() => {
      this.hydrateService(e, t, this.generation);
    })), n.add(en(() => this.serviceListenerDisposables.delete(t))), this.serviceListenerDisposables.set(t, n), this.serviceListeners.add(n);
  }
  detachServiceListeners(e) {
    const t = this.serviceListenerDisposables.get(e);
    t && t.dispose();
  }
  async hydrateRegisteredServices(e) {
    const t = this.snapshotService;
    if (!this.enabled || !t) return;
    const n = await t.getSnapshots();
    e !== this.generation || !this.enabled || this.snapshotService !== t || this.applySnapshotsToRegisteredServices(n, {
      isHydration: !0
    });
  }
  async hydrateService(e, t, n = this.generation) {
    const i = this.snapshotService;
    if (!this.enabled || !i || !this.allowedWorkspaceIds.has(e)) return;
    const r = await i.getSnapshots();
    n !== this.generation || !this.enabled || this.snapshotService !== i || !this.allowedWorkspaceIds.has(e) || this.applySnapshotsToService(e, t, r, {
      isHydration: !0
    });
  }
  applySnapshotsToRegisteredServices(e, t = {}) {
    if (this.enabled && !(e.length === 0 && !t.isHydration)) for (const {
      workspaceId: n,
      mcpService: i
    } of this.liveWorkspaceMcpServiceRegistry.entries()) this.allowedWorkspaceIds.has(n) && this.applySnapshotsToService(n, i, e, t);
  }
  applySnapshotsToService(e, t, n, i = {}) {
    if (!this.allowedWorkspaceIds.has(e)) return;
    const r = t.allServers(),
      s = new Map();
    for (const a of n) for (const c of r) {
      const l = this.toMcpServiceSnapshot(e, c.identifier, c.projectManaged === !0, c.projectPath, a);
      if (l) {
        EXk(s, l);
        break;
      }
    }
    const o = Array.from(s.values());
    o.length === 0 && !i.isHydration || t.receiveMcpSnapshots(o, {
      source: "mcp_process",
      isHydration: i.isHydration,
      incomingSnapshotCount: n.length,
      workspaceId: e
    });
  }
  toMcpServiceSnapshot(e, t, n, i, r) {
    const s = this.activeProfile,
      o = f8h({
        scopedServerId: r.serverIdentifier,
        profileId: s.id,
        isDefaultProfile: s.isDefault,
        projectScopeHash: n && i ? usr(e, i) : void 0
      });
    if (o === t) return {
      serverIdentifier: o,
      serverName: r.serverName,
      snapshotEpoch: r.snapshotEpoch,
      snapshotRevision: r.snapshotRevision,
      status: r.status,
      statusDetail: r.statusDetail,
      statusRetryable: r.statusRetryable,
      tools: r.tools.map(a => ({
        ...a
      })),
      resources: r.resources.map(a => ({
        ...a
      })),
      prompts: r.prompts.map(a => ({
        ...a,
        arguments: a.arguments ? [...a.arguments] : void 0
      })),
      instructions: r.instructions
    };
  }
  syncRegisteredServiceFactories() {
    for (const e of this.workspaceRegistrations.values()) this.syncFactoryForRegistration(e);
  }
  syncFactoryForRegistration(e) {
    this.enabled && this.allowedWorkspaceIds.has(e.workspaceId) ? this.applyFactoryForRegistration(e) : this.clearFactoryForRegistration(e);
  }
  applyFactoryForRegistration(e) {
    if (e.hasFactory) return;
    const {
        workspaceId: t,
        mcpService: n
      } = e,
      i = this.mcpProcessService.windowId;
    n.setMcpProcessClientFactory(({
      serverId: r,
      serverName: s,
      projectScopeHash: o,
      projectFsPath: a,
      workspaceFolderFsPaths: c
    }) => {
      const l = n.allServers().find(h => h.identifier === r),
        u = this.activeProfile;
      return new wXk({
        serverId: r,
        serverName: s,
        windowId: i,
        workspaceId: t,
        profileId: u.id,
        isDefaultProfile: u.isDefault,
        projectScopeHash: o ?? (l?.projectManaged === !0 && l.projectPath ? usr(t, l.projectPath) : void 0),
        projectFsPath: a,
        workspaceFolderFsPaths: c,
        serverService: this.serverService,
        toolService: this.toolService,
        withholdReason: h => this.hostedMcpPlacementService.withholdReason(h)
      });
    }), e.hasFactory = !0;
  }
  clearFactoryForRegistration(e) {
    e.hasFactory && (e.mcpService.setMcpProcessClientFactory(void 0), e.hasFactory = !1);
  }
  releaseWorkspaceRegistration(e, t) {
    const n = this.workspaceRegistrations.get(e);
    n?.mcpService === t && (n.refCount--, !(n.refCount > 0) && this.disposeWorkspaceRegistration(n));
  }
  disposeWorkspaceRegistration(e) {
    this.workspaceRegistrations.delete(e.workspaceId), this.clearFactoryForRegistration(e), e.registryRegistration.dispose();
  }
};
FFa = re([C(0, xDt), C(1, nr), C(2, L7m), C(3, Z_), C(4, spe)], FFa), un(ert, FFa, 1, 1);
var qei = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.mcpProcessService = e, this.workspaceContextService = i, this.commandService = r, this.mcpProcessService.registerChannel(a3e.structuredLogs, Nx.fromService(new uXk(t, s), this._store)), this.mcpProcessService.registerChannel(a3e.experiments, Nx.fromService(new pXk(t), this._store)), this.mcpProcessService.registerChannel(a3e.commandBridge, Nx.fromService(new dXk({
      currentWindowId: this.mcpProcessService.windowId,
      currentWorkspaceId: this.workspaceContextService.getWorkspace().id,
      commandService: this.commandService,
      cursorAuthenticationService: o
    }), this._store)), this.mcpProcessService.registerChannel(a3e.networkControls, Nx.fromService(this._register(new fXk(n, t)), this._store));
  }
};
qei.ID = "workbench.contrib.mcpProcessBlockRestore", qei = re([C(0, xDt), C(1, zr), C(2, kw), C(3, ei), C(4, Wn), C(5, Yh), C(6, Xs)], qei), ls(qei.ID, qei, ds.BlockRestore), I(), we(), NR(), ms(), NA(), wi(), Xn(), Ks(), di(), jr(), M8(), ITt(), I();
var ege = {
    initFailed: "mcp_shared_process_routing_init_failed",
    remoteDisabled: "mcp_shared_process_routing_remote_disabled",
    oauthMigrationIncomplete: "mcp_shared_process_oauth_migration_incomplete",
    routingLatchedEnabled: "mcp_shared_process_routing_latched_enabled",
    routingLatchedDisabledAfterMigration: "mcp_shared_process_routing_latched_disabled_after_migration",
    routingLatchedDisabled: "mcp_shared_process_routing_latched_disabled",
    waitingForExperiment: "mcp_shared_process_routing_waiting_for_experiment",
    experimentInitTimeout: "mcp_shared_process_experiment_init_timeout",
    gateChangedWhileLatched: "mcp_shared_process_routing_gate_changed_while_latched",
    oauthMigrationStatusReadFailed: "mcp_shared_process_oauth_migration_status_read_failed",
    oauthMigrationCommandFailed: "mcp_shared_process_oauth_migration_command_failed",
    oauthCallbackHandlerFailed: "mcp_shared_process_oauth_callback_handler_failed",
    oauthCallbackHandlerError: "mcp_shared_process_oauth_callback_handler_error"
  },
  IXk = "shared_process_routing",
  xXk = "workbench";
em(), S1t(), I(), we(), NR(), ms(), wi(), Xn();
var G$m = "mcp.onBrowserConnectivityChanged",
  zei = class extends Ee {
    constructor(e, t, n) {
      super(), this.commandService = t, this.logService = n, this.networkResumeService = Nx.toService(e.getChannel(a3e.networkResume)), this._register(this.networkResumeService.onDidConnectivityChanged(i => {
        i.online && this.commandService.executeCommand(G$m, i).catch(r => {
          this.logService.trace(`[McpConnectivityRecoveryForwarder] ${G$m} not delivered`, r);
        });
      }));
    }
  };
zei.ID = "workbench.contrib.mcpConnectivityRecoveryForwarder", zei = re([C(0, YN), C(1, Wn), C(2, Gn)], zei), ls(zei.ID, zei, ds.AfterRestored);
var j$m = "mcp_shared_process_transports",
  BFa = "mcp.ensureSharedOAuthStoreMigrated",
  UFa = 3e4,
  $Fa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this.mcpService = e, this.mcpProcessService = t, this.experimentService = n, this.workspaceContextService = i, this.logService = r, this.structuredLogService = s, this.environmentService = o, this.mcpProcessSnapshotFanoutService = a, this.commandService = c, this.workbenchCommandRegistry = l, this.workbenchMcpOAuthStoreService = u, this.workspaceRegistration = this._register(new on()), this.oauthCallbackOverride = this._register(new on()), this.initializeGeneration = 0, this.hasLoggedGateExposure = !1, this.hasLoggedWaitingForExperimentService = !1, this.sharedProcessEnabled = !1, this.oauthForwardingEnabled = !1, this.isDisposed = !1, this.serverService = Nx.toService(this.mcpProcessService.getChannel(a3e.servers)), this.workspaceId = this.workspaceContextService.getWorkspace().id, this.initialize(), this._register(this.experimentService.onDidChangeGates(h => {
        (h.changedGates === void 0 || h.changedGates.has(j$m)) && this.initialize();
      })), this._register(this.workbenchCommandRegistry.onDidRegisterCommand(h => {
        h === BFa && this.initialize();
      })), this._register(this.mcpService.onDidInitialize(() => this.initialize())), this._register(this.mcpService.onSettingsChanged(() => this.initialize()));
    }
    dispose() {
      this.isDisposed || (this.isDisposed = !0, this.initializeGeneration++, this.mcpProcessSnapshotFanoutService.setSharedProcessGateEnabled(this.workspaceId, !1), this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(this.workspaceId, "legacy"), this.sharedProcessEnabled = !1, this.setSharedProcessRoutingAllowed(this.workspaceId, !1), this.clearSharedProcessRouting(), this.notifyRoutingReady(), super.dispose());
    }
    logRouting(e, t, n, i, r) {
      const s = `[McpProcessAfterRestoredContribution] ${n}`;
      i instanceof Error ? this.logService[e](s, i) : this.logService[e](s), hy(this.structuredLogService, e, s, i, {
        subkey: IXk,
        event: t,
        source: xXk,
        workspaceId: this.workspaceId,
        ...r
      });
    }
    initialize() {
      if (this.isDisposed) return;
      const e = ++this.initializeGeneration;
      this.initializeAsync(e).catch(t => {
        this.logRouting("warn", ege.initFailed, "failed to initialize shared-process routing", t), this.isDisposed || this.notifyRoutingReady();
      });
    }
    isStaleInitialize(e) {
      return this.isDisposed || e !== this.initializeGeneration;
    }
    finalizeSharedProcessRouting(e, t, n) {
      this.isStaleInitialize(e) || (this.applySharedProcessRouting(t, n), this.notifyRoutingReady());
    }
    async initializeAsync(e) {
      const t = this.workspaceId;
      if (this.isDisposed) return;
      if (this.environmentService.remoteAuthority) {
        this.mcpProcessSnapshotFanoutService.setSharedProcessGateEnabled(t, !1), this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(t, "legacy"), this.sharedProcessEnabled && (this.sharedProcessEnabled = !1, this.clearSharedProcessRouting()), this.setSharedProcessRoutingAllowed(t, !1), this.updateOAuthCallbackForwarding(this.experimentService.isInitialized() && this.checkSharedProcessGate(!0)), this.logRouting("info", ege.remoteDisabled, "shared-process MCP routing disabled for remote workspace", void 0, {
          remoteAuthority: this.environmentService.remoteAuthority
        }), this.notifyRoutingReady();
        return;
      }
      const n = await this.resolveSharedProcessGateEnabled();
      if (n !== void 0 && !(e !== this.initializeGeneration || this.isDisposed)) if (this.latchedSharedProcessGate === void 0 && this.mcpProcessSnapshotFanoutService.setSharedProcessGateEnabled(t, n), this.latchedSharedProcessGate !== void 0 && this.logPendingReloadIfGateChanged(this.latchedSharedProcessGate), this.updateOAuthCallbackForwarding(n), n) {
        if (this.latchedSharedProcessGate === void 0) {
          this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(t, "shared-process");
          const i = await this.ensureSharedOAuthStoreMigrated();
          if (this.isDisposed) {
            this.notifyRoutingReady();
            return;
          }
          if (e !== this.initializeGeneration) return;
          if (!i) {
            this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(t, "legacy"), this.logRouting("warn", ege.oauthMigrationIncomplete, "shared-process MCP routing waiting because OAuth store migration did not complete"), this.sharedProcessEnabled = !1, this.setSharedProcessRoutingAllowed(t, !1), this.clearSharedProcessRouting(), this.notifyRoutingReady();
            return;
          }
          if (this.environmentService.remoteAuthority) {
            this.sharedProcessEnabled = !1, this.setSharedProcessRoutingAllowed(t, !1), this.clearSharedProcessRouting(), this.notifyRoutingReady();
            return;
          }
          if (!this.checkSharedProcessGate(!0)) {
            this.latchedSharedProcessGate = !1, this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(t, "legacy"), this.updateOAuthCallbackForwarding(!1), this.logRouting("info", ege.routingLatchedDisabledAfterMigration, "latched shared-process MCP routing disabled for this session after OAuth migration", void 0, {
              sharedProcessGateEnabled: !1
            }), this.finalizeSharedProcessRouting(e, t, !1);
            return;
          }
          this.latchedSharedProcessGate = !0, this.logRouting("info", ege.routingLatchedEnabled, "latched shared-process MCP routing enabled for this session after OAuth migration", void 0, {
            sharedProcessGateEnabled: !0
          });
        }
        this.finalizeSharedProcessRouting(e, t, !0);
      } else this.latchedSharedProcessGate === void 0 && (this.latchedSharedProcessGate = !1, this.mcpProcessSnapshotFanoutService.setSharedProcessSessionMode(t, "legacy"), this.logRouting("info", ege.routingLatchedDisabled, "latched shared-process MCP routing disabled for this session", void 0, {
        sharedProcessGateEnabled: !1
      })), this.finalizeSharedProcessRouting(e, t, !1);
    }
    notifyRoutingReady() {
      this.mcpProcessSnapshotFanoutService.markSharedProcessRoutingReady(this.workspaceId);
    }
    async resolveSharedProcessGateEnabled() {
      if (this.latchedSharedProcessGate !== void 0) return this.latchedSharedProcessGate;
      if (!(!(await this.waitForExperimentServiceInitialized()) || this.isDisposed)) return this.checkSharedProcessGate();
    }
    async waitForExperimentServiceInitialized() {
      return this.experimentService.isInitialized() ? !0 : (this.hasLoggedWaitingForExperimentService || (this.hasLoggedWaitingForExperimentService = !0, this.logRouting("info", ege.waitingForExperiment, "waiting to latch shared-process MCP routing until experiment service is initialized")), new Promise(e => {
        if (this.experimentService.isInitialized()) {
          e(!this.isDisposed);
          return;
        }
        let t = !1;
        const n = o => {
            t || (t = !0, i.dispose(), r.dispose(), e(o));
          },
          i = this.experimentService.onDidChangeGates(() => {
            this.experimentService.isInitialized() && n(!this.isDisposed);
          }),
          r = en(() => clearTimeout(s)),
          s = setTimeout(() => {
            this.experimentService.isInitialized() || (this.logRouting("warn", ege.experimentInitTimeout, `experiment service did not initialize within ${UFa}ms; unblocking MCP routing`, void 0, {
              experimentInitTimeoutMs: UFa
            }), n(!1));
          }, UFa);
      }));
    }
    checkSharedProcessGate(e = this.hasLoggedGateExposure) {
      const t = this.experimentService.checkFeatureGate(j$m, {
        disableExposureLog: e
      });
      return this.hasLoggedGateExposure = !0, t;
    }
    logPendingReloadIfGateChanged(e) {
      if (!this.experimentService.isInitialized()) return;
      const t = this.checkSharedProcessGate(!0);
      t !== e && this.logRouting("debug", ege.gateChangedWhileLatched, `shared-process MCP routing gate changed to ${t} but session is latched to ${e}; reload the window to apply`, void 0, {
        currentGateEnabled: t,
        latchedGateEnabled: e
      });
    }
    applySharedProcessRouting(e, t) {
      if (!this.isDisposed) {
        if (t) {
          if (this.sharedProcessEnabled) return;
          this.sharedProcessEnabled = !0, this.workspaceRegistration.value = this.mcpProcessSnapshotFanoutService.registerWorkspaceMcpService(e, this.mcpService), this.setSharedProcessRoutingAllowed(e, !0);
          return;
        }
        this.sharedProcessEnabled && (this.sharedProcessEnabled = !1, this.clearSharedProcessRouting()), this.setSharedProcessRoutingAllowed(e, !1);
      }
    }
    setSharedProcessRoutingAllowed(e, t) {
      this.sharedProcessRoutingAllowed !== t && (this.sharedProcessRoutingAllowed = t, this.mcpProcessSnapshotFanoutService.setSharedProcessRoutingAllowed(e, t));
    }
    async isSharedOAuthStoreMigrationCompleteInWorkbench() {
      try {
        return (await this.workbenchMcpOAuthStoreService.call({
          kind: "migration.isComplete"
        })) === !0;
      } catch (e) {
        this.logRouting("warn", ege.oauthMigrationStatusReadFailed, "failed to read shared OAuth migration status from workbench store", e);
        return;
      }
    }
    triggerExtensionOAuthStoreMigrationInBackground() {
      this.commandService.executeCommand(BFa).catch(() => {});
    }
    async runExtensionOAuthStoreMigrationCommand() {
      try {
        return (await this.commandService.executeCommand(BFa)) === !0;
      } catch (e) {
        return this.logRouting("debug", ege.oauthMigrationCommandFailed, "shared OAuth store migration command failed", e), !1;
      }
    }
    async ensureSharedOAuthStoreMigrated() {
      return (await this.isSharedOAuthStoreMigrationCompleteInWorkbench()) === !0 ? (this.triggerExtensionOAuthStoreMigrationInBackground(), !0) : this.runExtensionOAuthStoreMigrationCommand();
    }
    clearSharedProcessRouting() {
      this.workspaceRegistration.clear();
    }
    updateOAuthCallbackForwarding(e) {
      this.oauthForwardingEnabled !== e && (this.oauthForwardingEnabled = e, e ? this.registerOAuthCallbackOverride() : this.oauthCallbackOverride.clear());
    }
    registerOAuthCallbackOverride() {
      this.oauthCallbackOverride.value = $Wn.registerHandler({
        canHandleURL: e => HWn(e) !== void 0,
        handleURL: async e => {
          let t;
          const n = this.workspaceContextService.getWorkspace().id,
            i = HWn(e)?.owner.workspaceId ?? n;
          try {
            t = await this.serverService.handleOAuthCallback({
              query: e.query,
              currentOwner: {
                workspaceId: i
              }
            });
          } catch (r) {
            return this.logRouting("warn", ege.oauthCallbackHandlerFailed, "shared-process OAuth callback handler failed", r), !1;
          }
          return t.kind === "handled" ? !0 : (t.kind === "error" && this.logRouting("warn", ege.oauthCallbackHandlerError, `shared-process OAuth callback handler returned error: ${t.reason}${t.error ? ` (${t.error})` : ""}`, void 0, {
            oauthCallbackReason: t.reason,
            oauthCallbackError: t.error
          }), !1);
        }
      });
    }
  };
$Fa = re([C(0, $0), C(1, xDt), C(2, zr), C(3, ei), C(4, Gn), C(5, Yh), C(6, nr), C(7, ert), C(8, Wn), C(9, f4), C(10, bJo)], $Fa), ls(void 0, $Fa, ds.AfterRestored), I(), gn(), ii(), Ct(), we(), hi(), Xa(), I(), gn();
function AXk(e, t, n) {
  let i = e.get(t);
  (!i || i.isSettled) && (i = new $p(), e.set(t, i)), i.complete(n);
}
var HFa = class extends Ee {
  constructor(e, t) {
    super(), this.remoteResourceLoader = t, this._onDidChangeConnectionData = this._register(new be()), this.onDidChangeConnectionData = this._onDidChangeConnectionData.event, this._resolveAuthorityAttempts = new Map(), this._resolveAuthorityRequests = new Map(), this._connectionTokens = new Map(), this._canonicalURIRequests = new Map(), this._canonicalURIProvider = null, NCe.setServerRootPath(e, void 0);
  }
  resolveAuthority(e) {
    return this._resolveAuthorityRequests.has(e) || this._resolveAuthorityRequests.set(e, new $p()), this._resolveAuthorityRequests.get(e).p;
  }
  async getCanonicalURI(e) {
    const t = e.toString(),
      n = this._canonicalURIRequests.get(t);
    if (n) return n.result.p;
    const i = new $p();
    return this._canonicalURIProvider?.(e).then(r => i.complete(r), r => i.error(r)), this._canonicalURIRequests.set(t, {
      input: e,
      result: i
    }), i.p;
  }
  getConnectionData(e) {
    if (!this._resolveAuthorityRequests.has(e)) return null;
    const t = this._resolveAuthorityRequests.get(e);
    if (!t.isResolved) return null;
    const n = this._connectionTokens.get(e);
    return {
      connectTo: t.value.authority.connectTo,
      connectionToken: n
    };
  }
  _beginResolveAuthorityAttempt(e, t) {
    this._resolveAuthorityAttempts.set(e, t);
  }
  _clearResolvedAuthorityForAttempt(e, t) {
    return this._resolveAuthorityAttempts.get(e) !== t ? !1 : (this._clearResolvedAuthority(e), !0);
  }
  _setResolvedAuthorityForAttempt(e, t, n) {
    return this._resolveAuthorityAttempts.get(e.authority) !== n ? !1 : (this._setResolvedAuthority(e, t), !0);
  }
  _setResolvedAuthorityErrorForAttempt(e, t, n) {
    return this._resolveAuthorityAttempts.get(e) !== n ? !1 : (this._setResolvedAuthorityError(e, t), !0);
  }
  _clearResolvedAuthority(e) {
    this._resolveAuthorityAttempts.delete(e), this._resolveAuthorityRequests.has(e) && (this._resolveAuthorityRequests.get(e).cancel(), this._resolveAuthorityRequests.delete(e), this._onDidChangeConnectionData.fire());
  }
  _setResolvedAuthority(e, t) {
    const n = e.authority;
    this._resolveAuthorityAttempts.delete(n), e.connectTo.type === 0 ? NCe.set(n, e.connectTo.host, e.connectTo.port) : NCe.setDelegate(this.remoteResourceLoader.getResourceUriProvider()), e.connectionToken && (NCe.setConnectionToken(n, e.connectionToken), this._connectionTokens.set(n, e.connectionToken));
    const i = {
      authority: e,
      options: t
    };
    AXk(this._resolveAuthorityRequests, n, i), this._onDidChangeConnectionData.fire();
  }
  _setResolvedAuthorityError(e, t) {
    if (this._resolveAuthorityAttempts.delete(e), this._resolveAuthorityRequests.has(e)) {
      const n = this._resolveAuthorityRequests.get(e),
        i = t instanceof Error ? t : new Error("Unknown remote authority resolution error");
      n.error($T.fromError(i));
    }
  }
  _setAuthorityConnectionToken(e, t) {
    this._connectionTokens.set(e, t), NCe.setConnectionToken(e, t), this._onDidChangeConnectionData.fire();
  }
  _setCanonicalURIProvider(e) {
    this._canonicalURIProvider = e, this._canonicalURIRequests.forEach(({
      result: t,
      input: n
    }) => {
      this._canonicalURIProvider(n).then(i => t.complete(i), i => t.error(i));
    });
  }
};
HFa = re([C(0, Ko)], HFa), OR(), I(), ut(), Mp(), OR(), Xa(), I(), we(), ii(), gn(), A_(), Lr(), NR(), jr(), x0t(), Mp(), OR(), I(), Qt(), f2();
var tge = class {
  static async getEnvironmentData(e, t, n) {
    const i = {
        remoteAuthority: t,
        profile: n
      },
      r = await e.call("getEnvironmentData", i);
    return {
      pid: r.pid,
      connectionToken: r.connectionToken,
      appRoot: Ae.revive(r.appRoot),
      settingsPath: Ae.revive(r.settingsPath),
      logsPath: Ae.revive(r.logsPath),
      extensionHostLogsPath: Ae.revive(r.extensionHostLogsPath),
      globalStorageHome: Ae.revive(r.globalStorageHome),
      workspaceStorageHome: Ae.revive(r.workspaceStorageHome),
      localHistoryHome: Ae.revive(r.localHistoryHome),
      userHome: Ae.revive(r.userHome),
      os: r.os,
      arch: r.arch,
      marks: r.marks,
      useHostProxy: r.useHostProxy,
      profiles: d$(r.profiles),
      isUnsupportedGlibc: r.isUnsupportedGlibc
    };
  }
  static async getExtensionHostExitInfo(e, t, n) {
    const i = {
      remoteAuthority: t,
      reconnectionToken: n
    };
    return e.call("getExtensionHostExitInfo", i);
  }
  static async enableExtensionHostInspectPort(e, t, n, i) {
    const r = {
      remoteAuthority: t,
      reconnectionToken: n,
      timeoutMs: i
    };
    return e.call("enableExtensionHostInspectPort", r);
  }
  static async crashExtensionHostForDev(e, t, n) {
    const i = {
      remoteAuthority: t,
      reconnectionToken: n
    };
    return e.call("crashExtensionHostForDev", i);
  }
  static async startRemoteAgentCpuProfile(e, t, n) {
    const i = {
      remoteAuthority: t,
      maxDurationMs: n
    };
    return e.call("startRemoteAgentCpuProfile", i);
  }
  static async stopRemoteAgentCpuProfile(e, t) {
    return e.call("stopRemoteAgentCpuProfile", t);
  }
  static onWatchdogReportsUnresponsive(e, t, n) {
    const i = {
      remoteAuthority: t,
      reconnectionToken: n
    };
    return e.listen("onWatchdogReportsUnresponsive", i);
  }
  static getDiagnosticInfo(e, t) {
    return e.call("getDiagnosticInfo", t);
  }
  static updateTelemetryLevel(e, t) {
    return e.call("updateTelemetryLevel", {
      telemetryLevel: t
    });
  }
  static logTelemetry(e, t, n) {
    return e.call("logTelemetry", {
      eventName: t,
      data: n
    });
  }
  static registerAuthId(e, t) {
    return e.call("registerAuthId", {
      authId: t
    });
  }
  static flushTelemetry(e) {
    return e.call("flushTelemetry");
  }
  static async ping(e) {
    await e.call("ping");
  }
};
Ct(), Xn(), Xa(), py(), qVt();
async function RXk(e, t, n) {
  const i = n?.cancellationToken ?? ur.None;
  let r = !1,
    s;
  const o = e.onDidStateChange(a => {
    a.type === 3 && (r = !0, (a.reason === vZi || a.reason === _Zi) && (s = a.reason));
  });
  try {
    await BP(e.retryNow(), i);
  } finally {
    o.dispose();
  }
  return s !== void 0 ? Shh(s, n) ? (await BP(t(), i), {
    type: "replacedManagementConnection"
  }) : {
    type: "permanentFailure"
  } : r ? {
    type: "permanentFailure"
  } : {
    type: "reconnected"
  };
}
var WFa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.remoteSocketFactoryService = e, this.userDataProfileService = t, this._environmentService = n, this._remoteAuthorityResolverService = r, this._environmentService.remoteAuthority ? this._connection = this._register(new DXk(this._environmentService.remoteAuthority, i.commit, i.quality, this.remoteSocketFactoryService, this._remoteAuthorityResolverService, s, o, a, this._environmentService.isGlass)) : this._connection = null, this._environment = null, this._connection && this._register(this._connection.onDidStateChange(c => {
      c.type === 0 && (this._environment = null);
    }));
  }
  getConnection() {
    return this._connection;
  }
  getEnvironment() {
    return this.getRawEnvironment().then(void 0, () => null);
  }
  getRawEnvironment() {
    if (!this._environment) {
      const e = this._withChannel(async (t, n) => {
        const i = await tge.getEnvironmentData(t, n.remoteAuthority, this.userDataProfileService.currentProfile.isDefault ? void 0 : this.userDataProfileService.currentProfile.id);
        return this._remoteAuthorityResolverService._setAuthorityConnectionToken(n.remoteAuthority, i.connectionToken), i;
      }, null);
      this._environment = e, e.catch(() => {
        this._environment === e && (this._environment = null);
      });
    }
    return this._environment;
  }
  getExtensionHostExitInfo(e) {
    return this._withChannel((t, n) => tge.getExtensionHostExitInfo(t, n.remoteAuthority, e), null);
  }
  onWatchdogReportsUnresponsive(e) {
    const t = this.getConnection();
    if (!t) return It.None;
    const n = t.getChannel("remoteextensionsenvironment");
    return tge.onWatchdogReportsUnresponsive(n, t.remoteAuthority, e);
  }
  enableExtensionHostInspectPort(e, t) {
    return this._withChannel((n, i) => tge.enableExtensionHostInspectPort(n, i.remoteAuthority, e, t), null);
  }
  crashExtensionHostForDev(e) {
    return this._withChannel((t, n) => tge.crashExtensionHostForDev(t, n.remoteAuthority, e), null);
  }
  startRemoteAgentCpuProfile(e) {
    return this._withChannel((t, n) => tge.startRemoteAgentCpuProfile(t, n.remoteAuthority, e), null);
  }
  stopRemoteAgentCpuProfile(e) {
    return this._withChannel((t, n) => tge.stopRemoteAgentCpuProfile(t, {
      remoteAuthority: n.remoteAuthority,
      sessionId: e.sessionId
    }), null);
  }
  getDiagnosticInfo(e) {
    return this._withChannel(t => tge.getDiagnosticInfo(t, e), void 0);
  }
  updateTelemetryLevel(e) {
    return this._withTelemetryChannel(t => tge.updateTelemetryLevel(t, e), void 0);
  }
  registerAuthId(e) {
    return this._withTelemetryChannel(t => tge.registerAuthId(t, e), void 0);
  }
  logTelemetry(e, t) {
    return this._withTelemetryChannel(n => tge.logTelemetry(n, e, t), void 0);
  }
  flushTelemetry() {
    return this._withTelemetryChannel(e => tge.flushTelemetry(e), void 0);
  }
  getRoundTripTime() {
    return this._withTelemetryChannel(async e => {
      const t = Date.now();
      return await tge.ping(e), Date.now() - t;
    }, void 0);
  }
  async endConnection() {
    this._connection && (await this._connection.end(), this._connection.dispose());
  }
  async retryConnection() {
    this._connection && (await this._connection.retryConnection());
  }
  async suspendConnectionForDormancy() {
    return this._connection ? $G.suspendAllForDormancy(this._connection.remoteAuthority) : 0;
  }
  async resumeConnectionFromDormancy() {
    return this._connection ? $G.resumeAllFromDormancy(this._connection.remoteAuthority) : !1;
  }
  isConnectionDormant() {
    return this._connection ? $G.isDormant(this._connection.remoteAuthority) : !1;
  }
  getConnectionPermanentFailure() {
    return this._connection ? $G.getPermanentFailureKind(this._connection.remoteAuthority) : void 0;
  }
  getDormantConnectionQueueStats() {
    return this._connection ? $G.getDormantQueueStats(this._connection.remoteAuthority) : {
      connections: 0,
      queuedMessages: 0,
      queuedBytes: 0
    };
  }
  async repairConnection(e) {
    return this._connection ? (this._environment = null, this._connection.repairConnection(e)) : {
      type: "permanentFailure"
    };
  }
  _withChannel(e, t) {
    const n = this.getConnection();
    return n ? n.withChannel("remoteextensionsenvironment", i => e(i, n)) : Promise.resolve(t);
  }
  _withTelemetryChannel(e, t) {
    const n = this.getConnection();
    return n ? n.withChannel("telemetry", i => e(i, n)) : Promise.resolve(t);
  }
};
WFa = re([C(0, VVt), C(1, Z_), C(2, nr), C(3, Ko), C(4, F2), C(5, XWn), C(6, Gn), C(7, rxt)], WFa);
function MXk(e, t, n, i) {
  return i ? {
    call: (r, s, o) => t().then(a => a.getChannel(e).call(r, s, o)),
    listen: (r, s) => (o, a = null, c) => {
      const l = new We(),
        u = l.add(new v6());
      let h = !1;
      const p = () => {
        t().then(f => {
          h || (u.input = f.getChannel(e).listen(r, s));
        }, () => {
          h || (u.input = It.None);
        });
      };
      p(), l.add(n(f => {
        f.type === 4 && p();
      })), l.add(u.event(o, a));
      const g = en(() => {
        h = !0, l.dispose();
      });
      return c instanceof We ? c.add(g) : Array.isArray(c) && c.push(g), g;
    }
  } : sZi(t().then(r => r.getChannel(e)));
}