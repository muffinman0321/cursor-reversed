constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O) {
    super(), this._extensionsProposedApi = r, this._extensionHostFactory = s, this._extensionHostKindPicker = o, this._instantiationService = a, this._notificationService = c, this._environmentService = l, this._telemetryService = u, this._extensionEnablementService = h, this._fileService = p, this._productService = g, this._extensionManagementService = f, this._contextService = v, this._configurationService = b, this._extensionManifestPropertiesService = y, this._logService = w, this._remoteAgentService = E, this._remoteExtensionsScannerService = x, this._lifecycleService = A, this._remoteAuthorityResolverService = M, this._remoteConnectionProgressService = D, this._dialogService = L, this._storageService = O, this._remoteAuthorityRepairFlights = new Map(), this._activeResolveAuthorityFlights = new Map(), this._remoteExtensionInitializationWaiters = new Map(), this._repairedAuthorityResults = new Map(), this._remoteExtensionInitializationResumeAuthorities = new Set(), this._onDidRegisterExtensions = this._register(new be()), this.onDidRegisterExtensions = this._onDidRegisterExtensions.event, this._onDidChangeExtensionsStatus = this._register(new be()), this.onDidChangeExtensionsStatus = this._onDidChangeExtensionsStatus.event, this._onDidChangeExtensions = this._register(new be({
      leakWarningThreshold: 400
    })), this.onDidChangeExtensions = this._onDidChangeExtensions.event, this._onWillActivateByEvent = this._register(new be()), this.onWillActivateByEvent = this._onWillActivateByEvent.event, this._onDidChangeResponsiveChange = this._register(new be()), this.onDidChangeResponsiveChange = this._onDidChangeResponsiveChange.event, this._onWillStop = this._register(new be()), this.onWillStop = this._onWillStop.event, this._onDidExtensionHostCrash = this._register(new be()), this.onDidExtensionHostCrash = this._onDidExtensionHostCrash.event, this._activationEventReader = new Utw(), this._registry = new htw(this._activationEventReader), this._installedExtensionsReady = new L3(), this._extensionStatus = new CN(), this._allRequestedActivateEvents = new Set(), this._remoteCrashTracker = new XMr(), this._remoteConnectionLossTracker = new XMr(), this._expectedTeardownReasons = new Set(), this._teardownIsPermanent = !1, this._reapedHostDuringExpectedTeardown = !1, this._localProcessHostVersionMismatch = !1, this._timedTeardownExpirations = this._register(new fo()), this._delayedCrashRestart = this._register(new on()), this._crashStopExtensionHosts = xWm, this._userRequestedLocalInspector = !1, this._deferCursorAgentExecActivation = void 0, this._cursorFanoutKeys = new Set(CTk.flatMap(H => H.map(B => Bu.toKey(B)))), this._capturedUnresponsiveSamples = new Set(), this._lastUnresponsiveRpcHistoryAttachmentAt = 0, this._deltaExtensionsQueue = [], this._inHandleDeltaExtensions = !1, this._extensionHostManagers = this._register(new Rtw()), this._resolveAuthorityAttempt = 0, this._resolveAuthorityAttemptByAuthority = new Map(), this._resolveAuthorityCancellation = new Map(), this._slowRecoveryHoldUntilByExtensionHost = new Map(), this.devInstanceId = ++Ice._devInstanceSeq;
    const F = new WeakRef(this);
    Ice._devInstances.add(F), this._register(en(() => Ice._devInstances.delete(F))), this._register(en(() => {
      for (const H of this._resolveAuthorityCancellation.values()) H.dispose(!0);
      this._resolveAuthorityCancellation.clear(), this._resolveAuthorityAttemptByAuthority.clear();
    })), this._hasLocalProcess = e.hasLocalProcess, this._allowRemoteExtensionsInLocalWebWorker = e.allowRemoteExtensionsInLocalWebWorker, this._cursorIsolationEnabled = t, this._cursorAgentHostEnabled = n, this._register(this._fileService.onWillActivateFileSystemProvider(H => {
      H.scheme !== ft.vscodeRemote && H.join(this.activateByEvent(`onFileSystem:${H.scheme}`));
    })), this._runningLocations = this._instantiationService.createInstance(ARa, this._registry, this._extensionHostKindPicker, t, n, i), this._register(this._extensionEnablementService.onEnablementChanged(H => {
      const B = [],
        G = [];
      for (const j of H) this._safeInvokeIsEnabled(j) ? B.push(j) : G.push(j);
      _6 && this._logService.info(`AbstractExtensionService.onEnablementChanged fired for ${H.map(j => j.identifier.id).join(", ")}`), this._handleDeltaExtensions(new NDt(B, G));
    })), this._register(this._extensionManagementService.onDidChangeProfile(({
      added: H,
      removed: B
    }) => {
      (H.length || B.length) && (_6 && this._logService.info("AbstractExtensionService.onDidChangeProfile fired"), this._handleDeltaExtensions(new NDt(H, B)));
    })), this._register(this._extensionManagementService.onDidEnableExtensions(H => {
      H.length && (_6 && this._logService.info("AbstractExtensionService.onDidEnableExtensions fired"), this._handleDeltaExtensions(new NDt(H, [])));
    })), this._register(this._extensionManagementService.onDidInstallExtensions(H => {
      const B = [];
      for (const {
        local: G,
        operation: j
      } of H) G && G.isValid && j !== 4 && this._safeInvokeIsEnabled(G) && B.push(G);
      B.length && (_6 && this._logService.info(`AbstractExtensionService.onDidInstallExtensions fired for ${B.map(G => G.identifier.id).join(", ")}`), this._handleDeltaExtensions(new NDt(B, [])));
    })), this._register(this._extensionManagementService.onDidUninstallExtension(H => {
      H.error || (_6 && this._logService.info(`AbstractExtensionService.onDidUninstallExtension fired for ${H.identifier.id}`), this._handleDeltaExtensions(new NDt([], [H.identifier.id])));
    })), this._register(this._lifecycleService.onBeforeShutdown(() => this._expectExtensionHostTeardown("window before-shutdown"))), this._register(this._lifecycleService.onShutdownVeto(() => this._unexpectExtensionHostTeardown("window before-shutdown"))), this._register(this._lifecycleService.onWillShutdown(H => {
      this._teardownIsPermanent = !0, this._remoteAgentService.getConnection() ? H.join(async () => {
        try {
          await this._remoteAgentService.endConnection(), await this._doStopExtensionHosts(), this._remoteAgentService.getConnection()?.dispose();
        } catch {
          this._logService.warn("Error while disconnecting remote agent");
        }
      }, {
        id: "join.disconnectRemote",
        label: k(12686, null),
        order: g3n.Last
      }) : H.join(this._doStopExtensionHosts(), {
        id: "join.stopExtensionHosts",
        label: k(12687, null)
      });
    }));
  }
  static *_liveDevInstances() {
    for (const e of Ice._devInstances) {
      const t = e.deref();
      t === void 0 ? Ice._devInstances.delete(e) : yield t;
    }
  }
  _hasAnyExtensionHosts() {
    for (const e of this._extensionHostManagers) return !0;
    return !1;
  }
  _shouldForceRestartForCursorFanoutExtension(e) {
    return !this._cursorIsolationEnabled || this._environmentService.isExtensionDevelopment || !this._hasAnyExtensionHosts() ? !1 : this._cursorFanoutKeys.has(Bu.toKey(e));
  }
  _getExtensionHostManagers(e) {
    return this._extensionHostManagers.getByKind(e);
  }
  async _handleDeltaExtensions(e) {
    if (this._deltaExtensionsQueue.push(e), this._inHandleDeltaExtensions) return;
    let t = null;
    try {
      for (this._inHandleDeltaExtensions = !0, await this._installedExtensionsReady.wait(), t = await this._registry.acquireLock("handleDeltaExtensions"); this._deltaExtensionsQueue.length > 0;) {
        const n = this._deltaExtensionsQueue.shift();
        await this._deltaExtensions(t, n.toAdd, n.toRemove, n.options);
      }
    } finally {
      this._inHandleDeltaExtensions = !1, t?.dispose();
    }
  }
  _prepareExtensionForDelta(e) {
    return e;
  }
  async _deltaExtensions(e, t, n, i) {
    _6 && this._logService.info(`AbstractExtensionService._deltaExtensions: toAdd: [${t.map(a => a.identifier.id).join(",")}] toRemove: [${n.map(a => typeof a == "string" ? a : a.identifier.id).join(",")}]`);
    let r = [];
    for (let a = 0, c = n.length; a < c; a++) {
      const l = n[a],
        u = typeof l == "string" ? l : l.identifier.id,
        h = typeof l == "string" ? null : l,
        p = this._registry.getExtensionDescription(u);
      p && (h && p.extensionLocation.scheme !== h.location.scheme || this.canRemoveExtension(p) && r.push(p));
    }
    const s = [];
    for (let a = 0, c = t.length; a < c; a++) {
      const l = this._prepareExtensionForDelta(t[a]),
        u = kit(l, !1);
      u && this._canAddExtension(u, r) && s.push(u);
    }
    if (s.length === 0 && r.length === 0) {
      i?.forceHandleExtensionPoints?.length && this._doHandleExtensionPoints([], !1, i);
      return;
    }
    const o = this._registry.deltaExtensions(e, s, r.map(a => a.identifier));
    this._onDidChangeExtensions.fire({
      added: s,
      removed: r
    }), r = r.concat(o.removedDueToLooping), o.removedDueToLooping.length > 0 && this._notificationService.notify({
      severity: _i.Error,
      message: k(12688, null, o.removedDueToLooping.map(a => `'${a.identifier.value}'`).join(", "))
    }), this._extensionsProposedApi.updateEnabledApiProposals(s), this._doHandleExtensionPoints([].concat(s).concat(r), !1, i), await this._updateExtensionsOnExtHosts(o.versionId, s, r.map(a => a.identifier));
    for (let a = 0; a < s.length; a++) this._activateAddedExtensionIfNeeded(s[a]);
  }
  async _updateExtensionsOnExtHosts(e, t, n) {
    const i = this._runningLocations.deltaExtensions(t, n),
      r = this._extensionHostManagers.map(s => this._updateExtensionsOnExtHost(s, e, t, n, i));
    await Promise.all(r);
  }
  async _updateExtensionsOnExtHost(e, t, n, i, r) {
    const s = this._runningLocations.filterByExtensionHostManager(n, e),
      o = PTk(i, r, c => e.representsRunningLocation(c), {
        environmentService: this._environmentService,
        storageService: this._storageService,
        checkGate: this._runningLocations.getCheckGate(),
        cursorAgentHostEnabled: this._runningLocations.cursorAgentHostEnabled
      }),
      a = I1t.createActivationEventsMap(n);
    if (_6) {
      const c = u => u.map(h => h.identifier.value).join(","),
        l = u => u.map(h => h.value).join(",");
      this._logService.info(`AbstractExtensionService: Calling deltaExtensions: toRemove: [${l(i)}], toAdd: [${c(n)}], myToRemove: [${l(o)}], myToAdd: [${c(s)}],`);
    }
    await e.deltaExtensions({
      versionId: t,
      toRemove: i,
      toAdd: n,
      addActivationEvents: a,
      myToRemove: o,
      myToAdd: s.map(c => c.identifier)
    });
  }
  canAddExtension(e) {
    return this._canAddExtension(e, []);
  }
  _canAddExtension(e, t) {
    if (this._shouldForceRestartForCursorFanoutExtension(e.identifier) || this._registry.getExtensionDescriptionByIdOrUUID(e.identifier, e.id) && !t.some(a => Bu.equals(e.identifier, a.identifier))) return !1;
    const i = this._runningLocations.readExtensionKinds(e),
      r = e.extensionLocation.scheme === ft.vscodeRemote;
    return this._extensionHostKindPicker.pickExtensionHostKind(e.identifier, i, !r, r, 0) !== null;
  }
  canRemoveExtension(e) {
    const t = this._registry.getExtensionDescription(e.identifier);
    return !(!t || this._shouldForceRestartForCursorFanoutExtension(t.identifier) || this._extensionStatus.get(t.identifier)?.activationStarted);
  }
  async _activateAddedExtensionIfNeeded(e) {
    let t = !1,
      n = null,
      i = !1;
    const r = this._activationEventReader.readActivationEvents(e);
    for (const s of r) {
      if (this._allRequestedActivateEvents.has(s)) {
        t = !0, n = s;
        break;
      }
      if (s === "*") {
        t = !0, n = s;
        break;
      }
      if (/^workspaceContains/.test(s) && (i = !0), s === "onStartupFinished") {
        t = !0, n = s;
        break;
      }
    }
    if (t) await Promise.all(this._extensionHostManagers.map(s => s.activate(e.identifier, {
      startup: !1,
      extensionId: e.identifier,
      activationEvent: n
    }))).then(() => {});else if (i) {
      const s = await this._contextService.getCompleteWorkspace(),
        o = !!this._environmentService.remoteAuthority,
        a = {
          logService: this._logService,
          folders: s.folders.map(l => l.uri),
          forceUsingSearch: o,
          exists: l => this._fileService.exists(l),
          checkExists: (l, u, h) => this._instantiationService.invokeFunction(p => YQo(p, l, u, h))
        },
        c = await r4b(a, e);
      if (!c) return;
      await Promise.all(this._extensionHostManagers.map(l => l.activate(e.identifier, {
        startup: !1,
        extensionId: e.identifier,
        activationEvent: c.activationEvent
      }))).then(() => {});
    }
  }
  async _initialize() {
    Vl("code/willLoadExtensions"), this._startExtensionHostsIfNecessary(!0, []);
    const e = await this._registry.acquireLock("_initialize");
    try {
      await this._resolveAndProcessExtensions(e);
      const t = this._registry.getSnapshot();
      for (const n of this._extensionHostManagers) if (n.startup !== 1) {
        const i = this._runningLocations.filterByExtensionHostManager(t.extensions, n);
        n.start(t.versionId, t.extensions, i.map(r => r.identifier));
      }
    } finally {
      e.dispose();
    }
    this._releaseBarrier(), Vl("code/didLoadExtensions"), vos("perf: register extensions & spawn extension host", "code/willLoadExtensions", "code/didLoadExtensions"), await this._handleExtensionTests();
  }
  async _resolveAndProcessExtensions(e) {
    let t = [],
      n = [],
      i = [];
    for await (const u of this._resolveExtensions()) u instanceof DWm && (t = ran(this._logService, this._extensionEnablementService, this._extensionsProposedApi, u.extensions, !1), this._registry.deltaExtensions(e, t, []), this._doHandleExtensionPoints(t, !0)), u instanceof PWm && (n = ran(this._logService, this._extensionEnablementService, this._extensionsProposedApi, u.extensions, !1)), u instanceof UBa && (i = ran(this._logService, this._extensionEnablementService, this._extensionsProposedApi, u.extensions, !1));
    this._applyCursorDependencyBackfill(n), this._applyCursorDependencyBackfill(i), this._applyCursorAgentExecDeferredActivation(n), this._runningLocations.initializeRunningLocation(n, i), this._startExtensionHostsIfNecessary(!0, []);
    const r = this._allowRemoteExtensionsInLocalWebWorker ? this._runningLocations.filterByExtensionHostKind(i, 2) : [],
      s = this._hasLocalProcess ? this._runningLocations.filterByExtensionHostKind(n, 1) : [],
      o = this._runningLocations.filterByExtensionHostKind(n, 2);
    i = this._runningLocations.filterByExtensionHostKind(i, 3);
    for (const u of r) Ftw(o, u.identifier) || o.push(u);
    const a = i.concat(s).concat(o);
    let c = a;
    if (t.length && (c = a.filter(u => !t.some(h => Bu.equals(h.identifier, u.identifier) && h.extensionLocation.toString() === u.extensionLocation.toString())), a.length < c.length + t.length)) {
      const u = t.filter(h => !a.some(p => Bu.equals(p.identifier, h.identifier) && p.extensionLocation.toString() === h.extensionLocation.toString()));
      u.length && (this._registry.deltaExtensions(e, [], u.map(h => h.identifier)), this._doHandleExtensionPoints(u, !0));
    }
    const l = this._registry.deltaExtensions(e, c, []);
    l.removedDueToLooping.length > 0 && this._notificationService.notify({
      severity: _i.Error,
      message: k(12689, null, l.removedDueToLooping.map(u => `'${u.identifier.value}'`).join(", "))
    }), this._doHandleExtensionPoints(this._registry.getAllExtensionDescriptions(), !1);
  }
  _getGlassExtensionPointScope() {
    return KOp;
  }
  async _handleExtensionTests() {
    if (!this._environmentService.isExtensionDevelopment || !this._environmentService.extensionTestsLocationURI) return;
    const e = this.findTestExtensionHost(this._environmentService.extensionTestsLocationURI);
    if (!e) {
      const n = k(12690, null, this._environmentService.extensionTestsLocationURI.toString());
      console.error(n), this._notificationService.error(n);
      return;
    }
    let t;
    try {
      t = await e.extensionTestsExecute(), _6 && this._logService.info(`Extension host test runner exit code: ${t}`);
    } catch (n) {
      _6 && this._logService.error("Extension host test runner error", n), console.error(n), t = 1;
    }
    this._onExtensionHostExit(t);
  }
  findTestExtensionHost(e) {
    let t = null;
    for (const n of this._registry.getAllExtensionDescriptions()) if (P3(e, n.extensionLocation)) {
      t = this._runningLocations.getRunningLocation(n.identifier);
      break;
    }
    return t === null && (e.scheme === ft.vscodeRemote ? t = new zxr() : t = new $Mt(0)), t !== null ? this._extensionHostManagers.getByRunningLocation(t) : null;
  }
  _applyCursorDependencyBackfill(e) {
    if (!this._cursorIsolationEnabled) for (const t of e) {
      const n = new Set(t.extensionDependencies ?? []);
      Bu.equals(t.identifier, FBa) && n.add(BBa.value), Bu.equals(t.identifier, RWm) && !this._cursorAgentHostEnabled && (n.add(BBa.value), n.add(FBa.value)), Bu.equals(t.identifier, xtw) && this._cursorAgentHostEnabled && (n.add(BBa.value), n.add(FBa.value)), Reflect.set(t, "extensionDependencies", Array.from(n));
    }
  }
  _applyCursorAgentExecDeferredActivation(e) {
    $Ba(e, this._shouldDeferCursorAgentExecActivation(), t => this._logService.info(t));
  }
  _isDeferCursorAgentExecActivationEnabled() {
    return !1;
  }
  _shouldDeferCursorAgentExecActivation() {
    return this._deferCursorAgentExecActivation === void 0 && (this._deferCursorAgentExecActivation = Ltw(this._environmentService.remoteAuthority, () => this._isDeferCursorAgentExecActivationEnabled(), this._cursorAgentHostEnabled)), this._deferCursorAgentExecActivation;
  }
  _releaseBarrier() {
    this._installedExtensionsReady.open(), this._onDidRegisterExtensions.fire(void 0), this._onDidChangeExtensionsStatus.fire(this._registry.getAllExtensionDescriptions().map(e => e.identifier));
  }
  _recordRemoteResolveEpisode(e) {}
  _reportRemoteResolveEpisode(e, t, n) {
    try {
      this._recordRemoteResolveEpisode({
        remoteName: oEe(e),
        outcome: t,
        attempts: Atw(n)
      });
    } catch (i) {
      this._logService.warn("Failed to record remote resolution episode", i);
    }
  }
  _resolveAuthorityInitial(e, t = {}) {
    const n = this._doResolveAuthorityInitial(e, t),
      i = {
        operation: t,
        promise: n
      };
    this._activeResolveAuthorityFlights.set(e, i);
    const r = () => {
      this._activeResolveAuthorityFlights.get(e) === i && this._activeResolveAuthorityFlights.delete(e);
    };
    return n.then(r, r), n;
  }
  async _doResolveAuthorityInitial(e, t) {
    const i = [1e3, 2e3, 4e3, 8e3];
    try {
      for (let r = 1;; r++) {
        t.episodeAttempts = r;
        try {
          return await this._resolveAuthorityWithLogging(e, t);
        } catch (s) {
          const o = t.cancellation;
          if (o?.token.isCancellationRequested || Ia(s) || TF.isNoResolverFound(s) || TF.isNotAvailable(s) || r >= 5) throw s;
          const a = t.resolveAttempt;
          a !== void 0 && this._remoteConnectionProgressService.reportResolverProgress({
            authority: e,
            phase: "connect",
            resolveAttempt: a
          });
          const c = i[Math.min(r - 1, i.length - 1)];
          o ? await $l(c, o.token) : await $l(c);
        }
      }
    } catch (r) {
      if (this._remoteAuthorityRepairFlights.get(e)?.operation !== t) {
        const o = t.cancellation?.token.isCancellationRequested === !0 || Ia(r);
        this._reportRemoteResolveEpisode(e, o ? "cancelled" : "failed", t.episodeAttempts ?? 1);
      }
      throw r;
    } finally {
      this._endResolveAuthorityOperation(e, t);
    }
  }
  async _resolveAuthorityAgain() {
    const e = this._environmentService.remoteAuthority;
    if (!e) return;
    this._remoteAuthorityResolverService._clearResolvedAuthority(e);
    const t = {};
    let n;
    try {
      n = await this._resolveAuthorityWithLogging(e, t);
    } catch (i) {
      const r = t.cancellation?.token.isCancellationRequested === !0 || Ia(i);
      this._endResolveAuthorityOperation(e, t), r ? this._clearResolvedAuthorityForOperation(e, t) : this._setResolvedAuthorityErrorForOperation(e, i, t);
      return;
    }
    this._endResolveAuthorityOperation(e, t), this._setResolvedAuthorityForOperation(n, t) || (await this._rollbackResolvedAuthorityOperation(t));
  }
  async repairRemoteAuthority(e) {
    await this._repairRemoteAuthority(e);
  }
  cancelRemoteAuthorityResolution(e) {
    this._resolveAuthorityCancellation.get(e)?.cancel();
  }
  async repairRemoteExtensionHosts(e, t = ur.None) {
    await BP(this._installedExtensionsReady.wait(), t);
    const n = this._getExtensionHostManagers(3).filter(i => i.remoteAuthority === e);
    for (const i of n) await BP(this._doStopExtensionHost(i), t);
    if (t.isCancellationRequested) throw new Ml();
    this._startExtensionHostsIfNecessary(!1, []), await this.waitForRemoteExtensionHostsReady(e, t);
  }
  async waitForRemoteExtensionHostsReady(e, t = ur.None) {
    await BP(this._installedExtensionsReady.wait(), t);
    const n = this._getExtensionHostManagers(3).filter(i => i.remoteAuthority === e);
    await BP(Promise.all(n.map(i => i.ready())), t);
  }
  async _repairRemoteAuthority(e) {
    const t = this._remoteAuthorityRepairFlights.get(e);
    if (t) return t.operation.cancellation?.token.isCancellationRequested ? (await t.promise.catch(() => {}), this._repairRemoteAuthority(e)) : t.promise;
    this._repairedAuthorityResults.delete(e);
    const n = this._startRemoteAuthorityRepair(e),
      i = n.promise.then(r => (this._repairedAuthorityResults.set(e, r), r)).finally(() => {
        this._remoteAuthorityRepairFlights.get(e)?.promise === i && this._remoteAuthorityRepairFlights.delete(e);
      });
    return this._remoteAuthorityRepairFlights.set(e, {
      operation: n.operation,
      promise: i
    }), i;
  }
  _waitForRemoteExtensionInitializationResume(e) {
    const t = this._repairedAuthorityResults.get(e);
    if (t && this._remoteExtensionInitializationResumeAuthorities.delete(e)) return this._repairedAuthorityResults.delete(e), Promise.resolve(t);
    let n = this._remoteExtensionInitializationWaiters.get(e);
    return n || (n = new $p(), this._remoteExtensionInitializationWaiters.set(e, n)), n.p;
  }
  resumeRemoteExtensionInitialization(e) {
    const t = this._repairedAuthorityResults.get(e);
    if (!t) {
      this._remoteExtensionInitializationResumeAuthorities.add(e);
      return;
    }
    const n = this._remoteExtensionInitializationWaiters.get(e);
    if (!n) {
      this._remoteExtensionInitializationResumeAuthorities.add(e);
      return;
    }
    this._repairedAuthorityResults.delete(e), this._remoteExtensionInitializationWaiters.delete(e), this._remoteExtensionInitializationResumeAuthorities.delete(e), n.complete(t);
  }
  isRemoteExtensionInitializationSuspended(e) {
    return this._remoteExtensionInitializationWaiters.has(e);
  }
  _startRemoteAuthorityRepair(e) {
    const t = this._activeResolveAuthorityFlights.get(e),
      n = t?.operation.cancellation;
    if (t && n && !n.token.isCancellationRequested) return t;
    const i = {};
    return {
      operation: i,
      promise: this._doRepairRemoteAuthority(e, i)
    };
  }
  async _doRepairRemoteAuthority(e, t) {
    this._remoteAuthorityResolverService._clearResolvedAuthority(e), this._remoteAuthorityResolverService.resolveAuthority(e).catch(() => {});
    try {
      const i = await this._resolveAuthorityInitial(e, t);
      if (!this._setResolvedAuthorityForOperation(i, t)) throw await this._rollbackResolvedAuthorityOperation(t), new Ml();
      return i;
    } catch (i) {
      throw Ia(i) ? this._clearResolvedAuthorityForOperation(e, t) : this._setResolvedAuthorityErrorForOperation(e, i, t), i;
    }
  }
  async _resolveAuthorityWithLogging(e, t) {
    const n = Ent(e),
      i = Dk.create(!1);
    this._logService.info(`Invoking resolveAuthority(${n})...`);
    try {
      Vl(`code/willResolveAuthority/${n}`);
      const r = await this._resolveAuthority(e, t);
      return Vl(`code/didResolveAuthorityOK/${n}`), this._logService.info(`resolveAuthority(${n}) returned '${r.authority.connectTo}' after ${i.elapsed()} ms`), r;
    } catch (r) {
      throw Vl(`code/didResolveAuthorityError/${n}`), this._logService.error(`resolveAuthority(${n}) returned an error after ${i.elapsed()} ms`, r), r;
    }
  }
  async _resolveAuthorityOnExtensionHosts(e, t, n) {
    const i = this._getExtensionHostManagers(e);
    if (i.length === 0) throw new Error("Cannot resolve authority");
    const r = ++this._resolveAuthorityAttempt;
    n.resolveAttempt = r, n.extensionHostKind = e, this._resolveAuthorityAttemptByAuthority.set(t, r), this._remoteAuthorityResolverService._beginResolveAuthorityAttempt(t, r), this._remoteConnectionProgressService.beginResolveAttempt(t, r), this._resolveAuthorityCancellation.get(t)?.dispose(!0);
    const o = new So();
    n.cancellation = o, this._resolveAuthorityCancellation.set(t, o);
    try {
      const a = await Promise.all(i.map(u => u.resolveAuthority(t, r, o.token)));
      if (o.token.isCancellationRequested || this._resolveAuthorityCancellation.get(t) !== o) throw new Ml();
      const c = [];
      for (const u of a) {
        if (u.type === "ok") return u.value;
        c.push(u);
      }
      const l = Ntw(c);
      throw new TF(l.error.message, l.error.code, l.error.detail);
    } catch (a) {
      throw await Promise.all(i.map(c => c.rollbackResolvedAuthority(r))), a;
    } finally {
      this._resolveAuthorityCancellation.get(t) !== o && o.dispose();
    }
  }
  _endResolveAuthorityOperation(e, t) {
    const n = t.resolveAttempt;
    n !== void 0 && (this._remoteConnectionProgressService.endResolveAttempt(e, n), this._resolveAuthorityAttemptByAuthority.get(e) === n && this._resolveAuthorityAttemptByAuthority.delete(e));
    const i = t.cancellation;
    i !== void 0 && (this._resolveAuthorityCancellation.get(e) === i && this._resolveAuthorityCancellation.delete(e), i.dispose());
  }
  _setResolvedAuthorityForOperation(e, t) {
    const n = t.resolveAttempt;
    if (n === void 0) this._remoteAuthorityResolverService._setResolvedAuthority(e.authority, e.options);else if (!this._remoteAuthorityResolverService._setResolvedAuthorityForAttempt(e.authority, e.options, n)) return !1;
    const i = this._remoteAuthorityRepairFlights.get(e.authority.authority)?.operation;
    return t.episodeAttempts !== void 0 && i !== t && this._reportRemoteResolveEpisode(e.authority.authority, "succeeded", t.episodeAttempts), !0;
  }
  _setResolvedAuthorityErrorForOperation(e, t, n) {
    const i = n.resolveAttempt;
    return i === void 0 ? (this._remoteAuthorityResolverService._setResolvedAuthorityError(e, t), !0) : this._remoteAuthorityResolverService._setResolvedAuthorityErrorForAttempt(e, t, i);
  }
  _clearResolvedAuthorityForOperation(e, t) {
    const n = t.resolveAttempt;
    return n === void 0 ? (this._remoteAuthorityResolverService._clearResolvedAuthority(e), !0) : this._remoteAuthorityResolverService._clearResolvedAuthorityForAttempt(e, n);
  }
  async _rollbackResolvedAuthorityOperation(e) {
    const t = e.resolveAttempt,
      n = e.extensionHostKind;
    t === void 0 || n === void 0 || (await Promise.all(this._getExtensionHostManagers(n).map(i => i.rollbackResolvedAuthority(t))));
  }
  stopExtensionHosts(e, t) {
    return this._doStopExtensionHostsWithVeto(e, t);
  }
  async hardStopLocalExtensionHosts(e, t) {
    this._delayedCrashRestart.clear(), this._logService.info(`Hard stopping local extension hosts (${e})${t?.cursorBuiltinHostsOnly ? " [cursor builtin hosts only]" : ""}.`), await this._doStopLocalExtensionHosts(t);
  }
  async crashLocalExtensionHostsForDev() {
    return [];
  }
  async crashLocalExtensionHostForDev(e) {
    return !1;
  }
  static getDevLocalExtensionHosts() {
    const e = [];
    for (const t of Ice._liveDevInstances()) {
      let n;
      try {
        n = t._registry.getAllExtensionDescriptions();
      } catch {
        n = [];
      }
      for (const i of t._getExtensionHostManagers(1)) {
        const r = i.pid;
        if (typeof r != "number" || r <= 0) continue;
        const s = t._runningLocations.filterByExtensionHostManager(n, i);
        e.push({
          instanceId: t.devInstanceId,
          pid: r,
          role: i.role !== void 0 ? dL(i.role) : void 0,
          extensionIds: s.map(o => o.identifier.value)
        });
      }
    }
    return e;
  }
  static hasDevLocalExtensionHost(e) {
    for (const t of Ice._liveDevInstances()) if (t.devInstanceId === e.instanceId) return t._getExtensionHostManagers(1).some(n => n.pid === e.pid);
    return !1;
  }
  static async crashDevLocalExtensionHost(e) {
    for (const t of Ice._liveDevInstances()) {
      if (t.devInstanceId !== e.instanceId) continue;
      return t._getExtensionHostManagers(1).some(i => i.pid === e.pid) ? t.crashLocalExtensionHostForDev(e.pid) : !1;
    }
    return !1;
  }
  async crashRemoteExtensionHostsForDev() {
    const e = this._getExtensionHostManagers(3);
    if (this._logService.warn(`[ExtensionService] Crashing remote extension host(s) on dev request: ${e.length}.`), e.length === 0) return [];
    const t = Date.now() + OBa,
      n = [];
    let i;
    for (const r of e) {
      this._holdExtensionHostRecoveryForDev(r, t);
      try {
        const s = await r.crashForDev();
        if (s === null) {
          this._clearExtensionHostRecoveryHoldForDev(r);
          continue;
        }
        n.push(s);
      } catch (s) {
        i ??= s, this._clearExtensionHostRecoveryHoldForDev(r), this._logService.warn("[ExtensionService] Failed to crash remote extension host on dev request.", s);
      }
    }
    if (n.length === 0 && i !== void 0) throw i;
    return n;
  }
  _holdExtensionHostRecoveryForDev(e, t) {
    this._slowRecoveryHoldUntilByExtensionHost.set(e, t);
  }
  _clearExtensionHostRecoveryHoldForDev(e) {
    this._slowRecoveryHoldUntilByExtensionHost.delete(e);
  }
  _hasExtensionHostRecoveryHoldForDev(e) {
    return this._slowRecoveryHoldUntilByExtensionHost.has(e);
  }
  async _waitForExtensionHostRecoveryHoldForDev(e) {
    const t = this._slowRecoveryHoldUntilByExtensionHost.get(e);
    if (t === void 0) return;
    const n = t - Date.now();
    this._clearExtensionHostRecoveryHoldForDev(e), n > 0 && (this._logService.info(`[ExtensionService] Slow-recovery hold: keeping the extension host down for ${n}ms before restarting.`), await $l(n));
  }
  async _doStopExtensionHosts() {
    const e = [];
    for (const t of this._extensionStatus.values()) t.activationStarted && e.push(t.id);
    await this._extensionHostManagers.stopAllInReverse();
    for (const t of this._extensionStatus.values()) t.clearRuntimeStatus();
    e.length > 0 && this._onDidChangeExtensionsStatus.fire(e);
  }
  async _doStopLocalExtensionHosts(e) {
    const t = this._extensionHostManagers.filter(n => n.kind !== 3).filter(n => !e?.cursorBuiltinHostsOnly || KQv(n.role)).reverse();
    for (const n of t) await this._doStopExtensionHost(n);
  }
  async _doStopExtensionHost(e) {
    const t = [];
    for (const n of this._extensionStatus.values()) n.activationStarted && e.containsExtension(n.id) && (t.push(n.id), n.clearRuntimeStatus());
    e.disposeCustomers(), await this._extensionHostManagers.stopOne(e), t.length > 0 && this._onDidChangeExtensionsStatus.fire(t);
  }
  async _doStopExtensionHostsWithVeto(e, t = !1) {
    if (t && this._environmentService.isExtensionDevelopment) return !1;
    const n = [],
      i = new Set();
    this._onWillStop.fire({
      reason: e,
      auto: t,
      veto(s, o) {
        n.push(s), typeof s == "boolean" ? s === !0 && i.add(o) : s.then(a => {
          a && i.add(o);
        }).catch(a => {
          i.add(k(12691, null, o, Rg(a)));
        });
      }
    });
    const r = await m7o(n, s => this._logService.error(s));
    if (!r) this._delayedCrashRestart.clear(), await this._doStopExtensionHosts();else if (!t) {
      const s = Array.from(i);
      this._logService.warn(`Extension host was not stopped because of veto (stop reason: ${e}, veto reason: ${s.join(", ")})`);
      const {
        confirmed: o
      } = await this._dialogService.confirm({
        type: _i.Warning,
        message: k(12692, null),
        detail: s.length === 1 ? s[0] : s.join(`
 -`),
        primaryButton: k(12693, null)
      });
      if (o) return !0;
    }
    return !r;
  }
  _startExtensionHostsIfNecessary(e, t) {
    const n = [];
    for (let i = 0; i <= this._runningLocations.maxLocalProcessAffinity; i++) n.push(new $Mt(i));
    for (let i = 0; i <= this._runningLocations.maxLocalWebWorkerAffinity; i++) n.push(new msn(i));
    n.push(new zxr()), this._startExtensionHostsForLocationsIfNecessary(n, e, t);
  }
  _startLocalExtensionHostsIfNecessary(e, t) {
    const n = [];
    for (let i = 0; i <= this._runningLocations.maxLocalProcessAffinity; i++) n.push(new $Mt(i));
    for (let i = 0; i <= this._runningLocations.maxLocalWebWorkerAffinity; i++) n.push(new msn(i));
    this._startExtensionHostsForLocationsIfNecessary(n, e, t);
  }
  _startExtensionHostsForLocationsIfNecessary(e, t, n) {
    if (this._store.isDisposed) {
      this._logService.trace("AbstractExtensionService: not starting extension hosts because the extension service is disposed");
      return;
    }
    for (const i of e) {
      if (this._extensionHostManagers.getByRunningLocation(i)) continue;
      if (i.kind === 1 && this._localProcessHostVersionMismatch) {
        this._logService.info(`Not starting the ${i.asString()} extension host: a local extension host exited with a version mismatch, so the window has to relaunch first.`);
        continue;
      }
      const r = this._createExtensionHostManager(i, t, n);
      if (r) {
        const [s, o] = r;
        this._extensionHostManagers.add(s, o);
      }
    }
  }
  _startMissingExtensionHosts() {
    this._startExtensionHostsIfNecessary(!1, Array.from(this._allRequestedActivateEvents.keys()));
  }
  async startMissingLocalExtensionHosts() {
    await this._installedExtensionsReady.wait(), await this._startExtensionHostsWithRegistryLock("startMissingLocalExtensionHosts", e => this._startLocalExtensionHostsIfNecessary(!1, e));
  }
  async _startExtensionHostsWithRegistryLock(e, t) {
    const n = await this._registry.acquireLock(e);
    try {
      t(Array.from(this._allRequestedActivateEvents.keys()));
      const i = this._getExtensionHostManagers(1);
      await Promise.all(i.map(r => r.ready()));
    } finally {
      n.dispose();
    }
  }
  _createExtensionHostManager(e, t, n) {
    const i = this._extensionHostFactory.createExtensionHost(this._runningLocations, e, t);
    if (!i) return null;
    const r = this._doCreateExtensionHostManager(i, n),
      s = new We();
    s.add(r.onDidExit(a => {
      oHp(r.pid);
      const c = a?.code ?? 0,
        l = a?.signal ?? "null";
      this._onExtensionHostCrashOrExit(r, c, l, a?.processCrashReason);
    })), s.add({
      dispose: () => oHp(r.pid)
    }), s.add(r.onWatchdogReportsUnresponsive(a => {
      this._onExtensionHostWatchdogUnresponsive(r, a);
    }));
    const o = s.add(new on());
    return s.add(r.onDidChangeResponsiveState(a => {
      this._logService.info(`Extension host (${r.friendyName}) is ${a === 0 ? "responsive" : "unresponsive"}.`), a === 1 && (this._reportExtensionHostUnresponsive(r), this._captureExtensionHostDiagnosticsOnUnresponsive(r)), a === 1 && this._hostsCursorAlwaysLocal(r) ? o.value = nl(() => void this._killUnresponsiveTransportExtensionHost(r), AWm) : o.clear(), this._onDidChangeResponsiveChange.fire({
        extensionHostKind: r.kind,
        extensionHostRole: r.role,
        isResponsive: a === 0,
        getInspectListener: c => r.getInspectPort(c)
      });
    })), [r, s];
  }
  _doCreateExtensionHostManager(e, t) {
    const n = this._acquireInternalAPI(e);
    return e.startup === 3 && t.length === 0 ? this._instantiationService.createInstance(PBa, e, n) : this._instantiationService.createInstance(ian, e, t, n);
  }
  _getExtensionHostKey(e) {
    return e.role !== void 0 ? `${e.kind}-${dL(e.role)}` : `${e.kind}`;
  }