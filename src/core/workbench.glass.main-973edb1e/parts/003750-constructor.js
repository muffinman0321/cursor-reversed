constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P) {
    super(), this._extensionsProposedApi = r, this._extensionHostFactory = s, this._extensionHostKindPicker = o, this._instantiationService = a, this._notificationService = l, this._environmentService = c, this._telemetryService = u, this._extensionEnablementService = d, this._fileService = h, this._productService = p, this._extensionManagementService = f, this._contextService = g, this._configurationService = _, this._extensionManifestPropertiesService = b, this._logService = y, this._remoteAgentService = S, this._remoteExtensionsScannerService = k, this._lifecycleService = w, this._remoteAuthorityResolverService = T, this._remoteConnectionProgressService = I, this._dialogService = A, this._storageService = P, this._remoteAuthorityRepairFlights = new Map(), this._activeResolveAuthorityFlights = new Map(), this._remoteExtensionInitializationWaiters = new Map(), this._repairedAuthorityResults = new Map(), this._remoteExtensionInitializationResumeAuthorities = new Set(), this._onDidRegisterExtensions = this._register(new Ze()), this.onDidRegisterExtensions = this._onDidRegisterExtensions.event, this._onDidChangeExtensionsStatus = this._register(new Ze()), this.onDidChangeExtensionsStatus = this._onDidChangeExtensionsStatus.event, this._onDidChangeExtensions = this._register(new Ze({
      leakWarningThreshold: 400
    })), this.onDidChangeExtensions = this._onDidChangeExtensions.event, this._onWillActivateByEvent = this._register(new Ze()), this.onWillActivateByEvent = this._onWillActivateByEvent.event, this._onDidChangeResponsiveChange = this._register(new Ze()), this.onDidChangeResponsiveChange = this._onDidChangeResponsiveChange.event, this._onWillStop = this._register(new Ze()), this.onWillStop = this._onWillStop.event, this._onDidExtensionHostCrash = this._register(new Ze()), this.onDidExtensionHostCrash = this._onDidExtensionHostCrash.event, this._activationEventReader = new IDx(), this._registry = new eDx(this._activationEventReader), this._installedExtensionsReady = new b8(), this._extensionStatus = new D4(), this._allRequestedActivateEvents = new Set(), this._remoteCrashTracker = new jno(), this._remoteConnectionLossTracker = new jno(), this._expectedTeardownReasons = new Set(), this._teardownIsPermanent = !1, this._reapedHostDuringExpectedTeardown = !1, this._localProcessHostVersionMismatch = !1, this._timedTeardownExpirations = this._register(new ua()), this._delayedCrashRestart = this._register(new ei()), this._crashStopExtensionHosts = $Jb, this._userRequestedLocalInspector = !1, this._deferCursorAgentExecActivation = void 0, this._cursorFanoutKeys = new Set(UMv.flatMap(N => N.map(O => am.toKey(O)))), this._capturedUnresponsiveSamples = new Set(), this._lastUnresponsiveRpcHistoryAttachmentAt = 0, this._deltaExtensionsQueue = [], this._inHandleDeltaExtensions = !1, this._extensionHostManagers = this._register(new _Dx()), this._resolveAuthorityAttempt = 0, this._resolveAuthorityAttemptByAuthority = new Map(), this._resolveAuthorityCancellation = new Map(), this._slowRecoveryHoldUntilByExtensionHost = new Map(), this.devInstanceId = ++Q1e._devInstanceSeq;
    const M = new WeakRef(this);
    Q1e._devInstances.add(M), this._register(On(() => Q1e._devInstances.delete(M))), this._register(On(() => {
      for (const N of this._resolveAuthorityCancellation.values()) N.dispose(!0);
      this._resolveAuthorityCancellation.clear(), this._resolveAuthorityAttemptByAuthority.clear();
    })), this._hasLocalProcess = t.hasLocalProcess, this._allowRemoteExtensionsInLocalWebWorker = t.allowRemoteExtensionsInLocalWebWorker, this._cursorIsolationEnabled = e, this._cursorAgentHostEnabled = n, this._register(this._fileService.onWillActivateFileSystemProvider(N => {
      N.scheme !== Mt.vscodeRemote && N.join(this.activateByEvent(`onFileSystem:${N.scheme}`));
    })), this._runningLocations = this._instantiationService.createInstance(XMs, this._registry, this._extensionHostKindPicker, e, n, i), this._register(this._extensionEnablementService.onEnablementChanged(N => {
      const O = [],
        U = [];
      for (const j of N) this._safeInvokeIsEnabled(j) ? O.push(j) : U.push(j);
      sW && this._logService.info(`AbstractExtensionService.onEnablementChanged fired for ${N.map(j => j.identifier.id).join(", ")}`), this._handleDeltaExtensions(new Ian(O, U));
    })), this._register(this._extensionManagementService.onDidChangeProfile(({
      added: N,
      removed: O
    }) => {
      (N.length || O.length) && (sW && this._logService.info("AbstractExtensionService.onDidChangeProfile fired"), this._handleDeltaExtensions(new Ian(N, O)));
    })), this._register(this._extensionManagementService.onDidEnableExtensions(N => {
      N.length && (sW && this._logService.info("AbstractExtensionService.onDidEnableExtensions fired"), this._handleDeltaExtensions(new Ian(N, [])));
    })), this._register(this._extensionManagementService.onDidInstallExtensions(N => {
      const O = [];
      for (const {
        local: U,
        operation: j
      } of N) U && U.isValid && j !== 4 && this._safeInvokeIsEnabled(U) && O.push(U);
      O.length && (sW && this._logService.info(`AbstractExtensionService.onDidInstallExtensions fired for ${O.map(U => U.identifier.id).join(", ")}`), this._handleDeltaExtensions(new Ian(O, [])));
    })), this._register(this._extensionManagementService.onDidUninstallExtension(N => {
      N.error || (sW && this._logService.info(`AbstractExtensionService.onDidUninstallExtension fired for ${N.identifier.id}`), this._handleDeltaExtensions(new Ian([], [N.identifier.id])));
    })), this._register(this._lifecycleService.onBeforeShutdown(() => this._expectExtensionHostTeardown("window before-shutdown"))), this._register(this._lifecycleService.onShutdownVeto(() => this._unexpectExtensionHostTeardown("window before-shutdown"))), this._register(this._lifecycleService.onWillShutdown(N => {
      this._teardownIsPermanent = !0, this._remoteAgentService.getConnection() ? N.join(async () => {
        try {
          await this._remoteAgentService.endConnection(), await this._doStopExtensionHosts(), this._remoteAgentService.getConnection()?.dispose();
        } catch {
          this._logService.warn("Error while disconnecting remote agent");
        }
      }, {
        id: "join.disconnectRemote",
        label: D(12686, null),
        order: jei.Last
      }) : N.join(this._doStopExtensionHosts(), {
        id: "join.stopExtensionHosts",
        label: D(12687, null)
      });
    }));
  }
  static *_liveDevInstances() {
    for (const t of Q1e._devInstances) {
      const e = t.deref();
      e === void 0 ? Q1e._devInstances.delete(t) : yield e;
    }
  }
  _hasAnyExtensionHosts() {
    for (const t of this._extensionHostManagers) return !0;
    return !1;
  }
  _shouldForceRestartForCursorFanoutExtension(t) {
    return !this._cursorIsolationEnabled || this._environmentService.isExtensionDevelopment || !this._hasAnyExtensionHosts() ? !1 : this._cursorFanoutKeys.has(am.toKey(t));
  }
  _getExtensionHostManagers(t) {
    return this._extensionHostManagers.getByKind(t);
  }
  async _handleDeltaExtensions(t) {
    if (this._deltaExtensionsQueue.push(t), this._inHandleDeltaExtensions) return;
    let e = null;
    try {
      for (this._inHandleDeltaExtensions = !0, await this._installedExtensionsReady.wait(), e = await this._registry.acquireLock("handleDeltaExtensions"); this._deltaExtensionsQueue.length > 0;) {
        const n = this._deltaExtensionsQueue.shift();
        await this._deltaExtensions(e, n.toAdd, n.toRemove, n.options);
      }
    } finally {
      this._inHandleDeltaExtensions = !1, e?.dispose();
    }
  }
  _prepareExtensionForDelta(t) {
    return t;
  }
  async _deltaExtensions(t, e, n, i) {
    sW && this._logService.info(`AbstractExtensionService._deltaExtensions: toAdd: [${e.map(a => a.identifier.id).join(",")}] toRemove: [${n.map(a => typeof a == "string" ? a : a.identifier.id).join(",")}]`);
    let r = [];
    for (let a = 0, l = n.length; a < l; a++) {
      const c = n[a],
        u = typeof c == "string" ? c : c.identifier.id,
        d = typeof c == "string" ? null : c,
        h = this._registry.getExtensionDescription(u);
      h && (d && h.extensionLocation.scheme !== d.location.scheme || this.canRemoveExtension(h) && r.push(h));
    }
    const s = [];
    for (let a = 0, l = e.length; a < l; a++) {
      const c = this._prepareExtensionForDelta(e[a]),
        u = kRn(c, !1);
      u && this._canAddExtension(u, r) && s.push(u);
    }
    if (s.length === 0 && r.length === 0) {
      i?.forceHandleExtensionPoints?.length && this._doHandleExtensionPoints([], !1, i);
      return;
    }
    const o = this._registry.deltaExtensions(t, s, r.map(a => a.identifier));
    this._onDidChangeExtensions.fire({
      added: s,
      removed: r
    }), r = r.concat(o.removedDueToLooping), o.removedDueToLooping.length > 0 && this._notificationService.notify({
      severity: ii.Error,
      message: D(12688, null, o.removedDueToLooping.map(a => `'${a.identifier.value}'`).join(", "))
    }), this._extensionsProposedApi.updateEnabledApiProposals(s), this._doHandleExtensionPoints([].concat(s).concat(r), !1, i), await this._updateExtensionsOnExtHosts(o.versionId, s, r.map(a => a.identifier));
    for (let a = 0; a < s.length; a++) this._activateAddedExtensionIfNeeded(s[a]);
  }
  async _updateExtensionsOnExtHosts(t, e, n) {
    const i = this._runningLocations.deltaExtensions(e, n),
      r = this._extensionHostManagers.map(s => this._updateExtensionsOnExtHost(s, t, e, n, i));
    await Promise.all(r);
  }
  async _updateExtensionsOnExtHost(t, e, n, i, r) {
    const s = this._runningLocations.filterByExtensionHostManager(n, t),
      o = D5w(i, r, l => t.representsRunningLocation(l), {
        environmentService: this._environmentService,
        storageService: this._storageService,
        checkGate: this._runningLocations.getCheckGate(),
        cursorAgentHostEnabled: this._runningLocations.cursorAgentHostEnabled
      }),
      a = mKt.createActivationEventsMap(n);
    if (sW) {
      const l = u => u.map(d => d.identifier.value).join(","),
        c = u => u.map(d => d.value).join(",");
      this._logService.info(`AbstractExtensionService: Calling deltaExtensions: toRemove: [${c(i)}], toAdd: [${l(n)}], myToRemove: [${c(o)}], myToAdd: [${l(s)}],`);
    }
    await t.deltaExtensions({
      versionId: e,
      toRemove: i,
      toAdd: n,
      addActivationEvents: a,
      myToRemove: o,
      myToAdd: s.map(l => l.identifier)
    });
  }
  canAddExtension(t) {
    return this._canAddExtension(t, []);
  }
  _canAddExtension(t, e) {
    if (this._shouldForceRestartForCursorFanoutExtension(t.identifier) || this._registry.getExtensionDescriptionByIdOrUUID(t.identifier, t.id) && !e.some(a => am.equals(t.identifier, a.identifier))) return !1;
    const i = this._runningLocations.readExtensionKinds(t),
      r = t.extensionLocation.scheme === Mt.vscodeRemote;
    return this._extensionHostKindPicker.pickExtensionHostKind(t.identifier, i, !r, r, 0) !== null;
  }
  canRemoveExtension(t) {
    const e = this._registry.getExtensionDescription(t.identifier);
    return !(!e || this._shouldForceRestartForCursorFanoutExtension(e.identifier) || this._extensionStatus.get(e.identifier)?.activationStarted);
  }
  async _activateAddedExtensionIfNeeded(t) {
    let e = !1,
      n = null,
      i = !1;
    const r = this._activationEventReader.readActivationEvents(t);
    for (const s of r) {
      if (this._allRequestedActivateEvents.has(s)) {
        e = !0, n = s;
        break;
      }
      if (s === "*") {
        e = !0, n = s;
        break;
      }
      if (/^workspaceContains/.test(s) && (i = !0), s === "onStartupFinished") {
        e = !0, n = s;
        break;
      }
    }
    if (e) await Promise.all(this._extensionHostManagers.map(s => s.activate(t.identifier, {
      startup: !1,
      extensionId: t.identifier,
      activationEvent: n
    }))).then(() => {});else if (i) {
      const s = await this._contextService.getCompleteWorkspace(),
        o = !!this._environmentService.remoteAuthority,
        a = {
          logService: this._logService,
          folders: s.folders.map(c => c.uri),
          forceUsingSearch: o,
          exists: c => this._fileService.exists(c),
          checkExists: (c, u, d) => this._instantiationService.invokeFunction(h => f8c(h, c, u, d))
        },
        l = await XwE(a, t);
      if (!l) return;
      await Promise.all(this._extensionHostManagers.map(c => c.activate(t.identifier, {
        startup: !1,
        extensionId: t.identifier,
        activationEvent: l.activationEvent
      }))).then(() => {});
    }
  }
  async _initialize() {
    ad("code/willLoadExtensions"), this._startExtensionHostsIfNecessary(!0, []);
    const t = await this._registry.acquireLock("_initialize");
    try {
      await this._resolveAndProcessExtensions(t);
      const e = this._registry.getSnapshot();
      for (const n of this._extensionHostManagers) if (n.startup !== 1) {
        const i = this._runningLocations.filterByExtensionHostManager(e.extensions, n);
        n.start(e.versionId, e.extensions, i.map(r => r.identifier));
      }
    } finally {
      t.dispose();
    }
    this._releaseBarrier(), ad("code/didLoadExtensions"), bDo("perf: register extensions & spawn extension host", "code/willLoadExtensions", "code/didLoadExtensions"), await this._handleExtensionTests();
  }
  async _resolveAndProcessExtensions(t) {
    let e = [],
      n = [],
      i = [];
    for await (const u of this._resolveExtensions()) u instanceof qJb && (e = hWn(this._logService, this._extensionEnablementService, this._extensionsProposedApi, u.extensions, !1), this._registry.deltaExtensions(t, e, []), this._doHandleExtensionPoints(e, !0)), u instanceof zJb && (n = hWn(this._logService, this._extensionEnablementService, this._extensionsProposedApi, u.extensions, !1)), u instanceof Ncu && (i = hWn(this._logService, this._extensionEnablementService, this._extensionsProposedApi, u.extensions, !1));
    this._applyCursorDependencyBackfill(n), this._applyCursorDependencyBackfill(i), this._applyCursorAgentExecDeferredActivation(n), this._runningLocations.initializeRunningLocation(n, i), this._startExtensionHostsIfNecessary(!0, []);
    const r = this._allowRemoteExtensionsInLocalWebWorker ? this._runningLocations.filterByExtensionHostKind(i, 2) : [],
      s = this._hasLocalProcess ? this._runningLocations.filterByExtensionHostKind(n, 1) : [],
      o = this._runningLocations.filterByExtensionHostKind(n, 2);
    i = this._runningLocations.filterByExtensionHostKind(i, 3);
    for (const u of r) TDx(o, u.identifier) || o.push(u);
    const a = i.concat(s).concat(o);
    let l = a;
    if (e.length && (l = a.filter(u => !e.some(d => am.equals(d.identifier, u.identifier) && d.extensionLocation.toString() === u.extensionLocation.toString())), a.length < l.length + e.length)) {
      const u = e.filter(d => !a.some(h => am.equals(h.identifier, d.identifier) && h.extensionLocation.toString() === d.extensionLocation.toString()));
      u.length && (this._registry.deltaExtensions(t, [], u.map(d => d.identifier)), this._doHandleExtensionPoints(u, !0));
    }
    const c = this._registry.deltaExtensions(t, l, []);
    c.removedDueToLooping.length > 0 && this._notificationService.notify({
      severity: ii.Error,
      message: D(12689, null, c.removedDueToLooping.map(u => `'${u.identifier.value}'`).join(", "))
    }), this._doHandleExtensionPoints(this._registry.getAllExtensionDescriptions(), !1);
  }
  _getGlassExtensionPointScope() {
    return w1s;
  }
  async _handleExtensionTests() {
    if (!this._environmentService.isExtensionDevelopment || !this._environmentService.extensionTestsLocationURI) return;
    const t = this.findTestExtensionHost(this._environmentService.extensionTestsLocationURI);
    if (!t) {
      const n = D(12690, null, this._environmentService.extensionTestsLocationURI.toString());
      console.error(n), this._notificationService.error(n);
      return;
    }
    let e;
    try {
      e = await t.extensionTestsExecute(), sW && this._logService.info(`Extension host test runner exit code: ${e}`);
    } catch (n) {
      sW && this._logService.error("Extension host test runner error", n), console.error(n), e = 1;
    }
    this._onExtensionHostExit(e);
  }
  findTestExtensionHost(t) {
    let e = null;
    for (const n of this._registry.getAllExtensionDescriptions()) if (t2(t, n.extensionLocation)) {
      e = this._runningLocations.getRunningLocation(n.identifier);
      break;
    }
    return e === null && (t.scheme === Mt.vscodeRemote ? e = new c9i() : e = new e2t(0)), e !== null ? this._extensionHostManagers.getByRunningLocation(e) : null;
  }
  _applyCursorDependencyBackfill(t) {
    if (!this._cursorIsolationEnabled) for (const e of t) {
      const n = new Set(e.extensionDependencies ?? []);
      am.equals(e.identifier, Mcu) && n.add(Dcu.value), am.equals(e.identifier, WJb) && !this._cursorAgentHostEnabled && (n.add(Dcu.value), n.add(Mcu.value)), am.equals(e.identifier, gDx) && this._cursorAgentHostEnabled && (n.add(Dcu.value), n.add(Mcu.value)), Reflect.set(e, "extensionDependencies", Array.from(n));
    }
  }
  _applyCursorAgentExecDeferredActivation(t) {
    Lcu(t, this._shouldDeferCursorAgentExecActivation(), e => this._logService.info(e));
  }
  _isDeferCursorAgentExecActivationEnabled() {
    return !1;
  }
  _shouldDeferCursorAgentExecActivation() {
    return this._deferCursorAgentExecActivation === void 0 && (this._deferCursorAgentExecActivation = kDx(this._environmentService.remoteAuthority, () => this._isDeferCursorAgentExecActivationEnabled(), this._cursorAgentHostEnabled)), this._deferCursorAgentExecActivation;
  }
  _releaseBarrier() {
    this._installedExtensionsReady.open(), this._onDidRegisterExtensions.fire(void 0), this._onDidChangeExtensionsStatus.fire(this._registry.getAllExtensionDescriptions().map(t => t.identifier));
  }
  _recordRemoteResolveEpisode(t) {}
  _reportRemoteResolveEpisode(t, e, n) {
    try {
      this._recordRemoteResolveEpisode({
        remoteName: x4e(t),
        outcome: e,
        attempts: vDx(n)
      });
    } catch (i) {
      this._logService.warn("Failed to record remote resolution episode", i);
    }
  }
  _resolveAuthorityInitial(t, e = {}) {
    const n = this._doResolveAuthorityInitial(t, e),
      i = {
        operation: e,
        promise: n
      };
    this._activeResolveAuthorityFlights.set(t, i);
    const r = () => {
      this._activeResolveAuthorityFlights.get(t) === i && this._activeResolveAuthorityFlights.delete(t);
    };
    return n.then(r, r), n;
  }
  async _doResolveAuthorityInitial(t, e) {
    const i = [1e3, 2e3, 4e3, 8e3];
    try {
      for (let r = 1;; r++) {
        e.episodeAttempts = r;
        try {
          return await this._resolveAuthorityWithLogging(t, e);
        } catch (s) {
          const o = e.cancellation;
          if (o?.token.isCancellationRequested || Ra(s) || B4.isNoResolverFound(s) || B4.isNotAvailable(s) || r >= 5) throw s;
          const a = e.resolveAttempt;
          a !== void 0 && this._remoteConnectionProgressService.reportResolverProgress({
            authority: t,
            phase: "connect",
            resolveAttempt: a
          });
          const l = i[Math.min(r - 1, i.length - 1)];
          o ? await pd(l, o.token) : await pd(l);
        }
      }
    } catch (r) {
      if (this._remoteAuthorityRepairFlights.get(t)?.operation !== e) {
        const o = e.cancellation?.token.isCancellationRequested === !0 || Ra(r);
        this._reportRemoteResolveEpisode(t, o ? "cancelled" : "failed", e.episodeAttempts ?? 1);
      }
      throw r;
    } finally {
      this._endResolveAuthorityOperation(t, e);
    }
  }
  async _resolveAuthorityAgain() {
    const t = this._environmentService.remoteAuthority;
    if (!t) return;
    this._remoteAuthorityResolverService._clearResolvedAuthority(t);
    const e = {};
    let n;
    try {
      n = await this._resolveAuthorityWithLogging(t, e);
    } catch (i) {
      const r = e.cancellation?.token.isCancellationRequested === !0 || Ra(i);
      this._endResolveAuthorityOperation(t, e), r ? this._clearResolvedAuthorityForOperation(t, e) : this._setResolvedAuthorityErrorForOperation(t, i, e);
      return;
    }
    this._endResolveAuthorityOperation(t, e), this._setResolvedAuthorityForOperation(n, e) || (await this._rollbackResolvedAuthorityOperation(e));
  }
  async repairRemoteAuthority(t) {
    await this._repairRemoteAuthority(t);
  }
  cancelRemoteAuthorityResolution(t) {
    this._resolveAuthorityCancellation.get(t)?.cancel();
  }
  async repairRemoteExtensionHosts(t, e = Qs.None) {
    await zN(this._installedExtensionsReady.wait(), e);
    const n = this._getExtensionHostManagers(3).filter(i => i.remoteAuthority === t);
    for (const i of n) await zN(this._doStopExtensionHost(i), e);
    if (e.isCancellationRequested) throw new Mc();
    this._startExtensionHostsIfNecessary(!1, []), await this.waitForRemoteExtensionHostsReady(t, e);
  }
  async waitForRemoteExtensionHostsReady(t, e = Qs.None) {
    await zN(this._installedExtensionsReady.wait(), e);
    const n = this._getExtensionHostManagers(3).filter(i => i.remoteAuthority === t);
    await zN(Promise.all(n.map(i => i.ready())), e);
  }
  async _repairRemoteAuthority(t) {
    const e = this._remoteAuthorityRepairFlights.get(t);
    if (e) return e.operation.cancellation?.token.isCancellationRequested ? (await e.promise.catch(() => {}), this._repairRemoteAuthority(t)) : e.promise;
    this._repairedAuthorityResults.delete(t);
    const n = this._startRemoteAuthorityRepair(t),
      i = n.promise.then(r => (this._repairedAuthorityResults.set(t, r), r)).finally(() => {
        this._remoteAuthorityRepairFlights.get(t)?.promise === i && this._remoteAuthorityRepairFlights.delete(t);
      });
    return this._remoteAuthorityRepairFlights.set(t, {
      operation: n.operation,
      promise: i
    }), i;
  }
  _waitForRemoteExtensionInitializationResume(t) {
    const e = this._repairedAuthorityResults.get(t);
    if (e && this._remoteExtensionInitializationResumeAuthorities.delete(t)) return this._repairedAuthorityResults.delete(t), Promise.resolve(e);
    let n = this._remoteExtensionInitializationWaiters.get(t);
    return n || (n = new df(), this._remoteExtensionInitializationWaiters.set(t, n)), n.p;
  }
  resumeRemoteExtensionInitialization(t) {
    const e = this._repairedAuthorityResults.get(t);
    if (!e) {
      this._remoteExtensionInitializationResumeAuthorities.add(t);
      return;
    }
    const n = this._remoteExtensionInitializationWaiters.get(t);
    if (!n) {
      this._remoteExtensionInitializationResumeAuthorities.add(t);
      return;
    }
    this._repairedAuthorityResults.delete(t), this._remoteExtensionInitializationWaiters.delete(t), this._remoteExtensionInitializationResumeAuthorities.delete(t), n.complete(e);
  }
  isRemoteExtensionInitializationSuspended(t) {
    return this._remoteExtensionInitializationWaiters.has(t);
  }
  _startRemoteAuthorityRepair(t) {
    const e = this._activeResolveAuthorityFlights.get(t),
      n = e?.operation.cancellation;
    if (e && n && !n.token.isCancellationRequested) return e;
    const i = {};
    return {
      operation: i,
      promise: this._doRepairRemoteAuthority(t, i)
    };
  }
  async _doRepairRemoteAuthority(t, e) {
    this._remoteAuthorityResolverService._clearResolvedAuthority(t), this._remoteAuthorityResolverService.resolveAuthority(t).catch(() => {});
    try {
      const i = await this._resolveAuthorityInitial(t, e);
      if (!this._setResolvedAuthorityForOperation(i, e)) throw await this._rollbackResolvedAuthorityOperation(e), new Mc();
      return i;
    } catch (i) {
      throw Ra(i) ? this._clearResolvedAuthorityForOperation(t, e) : this._setResolvedAuthorityErrorForOperation(t, i, e), i;
    }
  }
  async _resolveAuthorityWithLogging(t, e) {
    const n = e4e(t),
      i = eT.create(!1);
    this._logService.info(`Invoking resolveAuthority(${n})...`);
    try {
      ad(`code/willResolveAuthority/${n}`);
      const r = await this._resolveAuthority(t, e);
      return ad(`code/didResolveAuthorityOK/${n}`), this._logService.info(`resolveAuthority(${n}) returned '${r.authority.connectTo}' after ${i.elapsed()} ms`), r;
    } catch (r) {
      throw ad(`code/didResolveAuthorityError/${n}`), this._logService.error(`resolveAuthority(${n}) returned an error after ${i.elapsed()} ms`, r), r;
    }
  }
  async _resolveAuthorityOnExtensionHosts(t, e, n) {
    const i = this._getExtensionHostManagers(t);
    if (i.length === 0) throw new Error("Cannot resolve authority");
    const r = ++this._resolveAuthorityAttempt;
    n.resolveAttempt = r, n.extensionHostKind = t, this._resolveAuthorityAttemptByAuthority.set(e, r), this._remoteAuthorityResolverService._beginResolveAuthorityAttempt(e, r), this._remoteConnectionProgressService.beginResolveAttempt(e, r), this._resolveAuthorityCancellation.get(e)?.dispose(!0);
    const o = new Al();
    n.cancellation = o, this._resolveAuthorityCancellation.set(e, o);
    try {
      const a = await Promise.all(i.map(u => u.resolveAuthority(e, r, o.token)));
      if (o.token.isCancellationRequested || this._resolveAuthorityCancellation.get(e) !== o) throw new Mc();
      const l = [];
      for (const u of a) {
        if (u.type === "ok") return u.value;
        l.push(u);
      }
      const c = wDx(l);
      throw new B4(c.error.message, c.error.code, c.error.detail);
    } catch (a) {
      throw await Promise.all(i.map(l => l.rollbackResolvedAuthority(r))), a;
    } finally {
      this._resolveAuthorityCancellation.get(e) !== o && o.dispose();
    }
  }
  _endResolveAuthorityOperation(t, e) {
    const n = e.resolveAttempt;
    n !== void 0 && (this._remoteConnectionProgressService.endResolveAttempt(t, n), this._resolveAuthorityAttemptByAuthority.get(t) === n && this._resolveAuthorityAttemptByAuthority.delete(t));
    const i = e.cancellation;
    i !== void 0 && (this._resolveAuthorityCancellation.get(t) === i && this._resolveAuthorityCancellation.delete(t), i.dispose());
  }
  _setResolvedAuthorityForOperation(t, e) {
    const n = e.resolveAttempt;
    if (n === void 0) this._remoteAuthorityResolverService._setResolvedAuthority(t.authority, t.options);else if (!this._remoteAuthorityResolverService._setResolvedAuthorityForAttempt(t.authority, t.options, n)) return !1;
    const i = this._remoteAuthorityRepairFlights.get(t.authority.authority)?.operation;
    return e.episodeAttempts !== void 0 && i !== e && this._reportRemoteResolveEpisode(t.authority.authority, "succeeded", e.episodeAttempts), !0;
  }
  _setResolvedAuthorityErrorForOperation(t, e, n) {
    const i = n.resolveAttempt;
    return i === void 0 ? (this._remoteAuthorityResolverService._setResolvedAuthorityError(t, e), !0) : this._remoteAuthorityResolverService._setResolvedAuthorityErrorForAttempt(t, e, i);
  }
  _clearResolvedAuthorityForOperation(t, e) {
    const n = e.resolveAttempt;
    return n === void 0 ? (this._remoteAuthorityResolverService._clearResolvedAuthority(t), !0) : this._remoteAuthorityResolverService._clearResolvedAuthorityForAttempt(t, n);
  }
  async _rollbackResolvedAuthorityOperation(t) {
    const e = t.resolveAttempt,
      n = t.extensionHostKind;
    e === void 0 || n === void 0 || (await Promise.all(this._getExtensionHostManagers(n).map(i => i.rollbackResolvedAuthority(e))));
  }
  stopExtensionHosts(t, e) {
    return this._doStopExtensionHostsWithVeto(t, e);
  }
  async hardStopLocalExtensionHosts(t, e) {
    this._delayedCrashRestart.clear(), this._logService.info(`Hard stopping local extension hosts (${t})${e?.cursorBuiltinHostsOnly ? " [cursor builtin hosts only]" : ""}.`), await this._doStopLocalExtensionHosts(e);
  }
  async crashLocalExtensionHostsForDev() {
    return [];
  }
  async crashLocalExtensionHostForDev(t) {
    return !1;
  }
  static getDevLocalExtensionHosts() {
    const t = [];
    for (const e of Q1e._liveDevInstances()) {
      let n;
      try {
        n = e._registry.getAllExtensionDescriptions();
      } catch {
        n = [];
      }
      for (const i of e._getExtensionHostManagers(1)) {
        const r = i.pid;
        if (typeof r != "number" || r <= 0) continue;
        const s = e._runningLocations.filterByExtensionHostManager(n, i);
        t.push({
          instanceId: e.devInstanceId,
          pid: r,
          role: i.role !== void 0 ? J6(i.role) : void 0,
          extensionIds: s.map(o => o.identifier.value)
        });
      }
    }
    return t;
  }
  static hasDevLocalExtensionHost(t) {
    for (const e of Q1e._liveDevInstances()) if (e.devInstanceId === t.instanceId) return e._getExtensionHostManagers(1).some(n => n.pid === t.pid);
    return !1;
  }
  static async crashDevLocalExtensionHost(t) {
    for (const e of Q1e._liveDevInstances()) {
      if (e.devInstanceId !== t.instanceId) continue;
      return e._getExtensionHostManagers(1).some(i => i.pid === t.pid) ? e.crashLocalExtensionHostForDev(t.pid) : !1;
    }
    return !1;
  }
  async crashRemoteExtensionHostsForDev() {
    const t = this._getExtensionHostManagers(3);
    if (this._logService.warn(`[ExtensionService] Crashing remote extension host(s) on dev request: ${t.length}.`), t.length === 0) return [];
    const e = Date.now() + Pcu,
      n = [];
    let i;
    for (const r of t) {
      this._holdExtensionHostRecoveryForDev(r, e);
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
  _holdExtensionHostRecoveryForDev(t, e) {
    this._slowRecoveryHoldUntilByExtensionHost.set(t, e);
  }
  _clearExtensionHostRecoveryHoldForDev(t) {
    this._slowRecoveryHoldUntilByExtensionHost.delete(t);
  }
  _hasExtensionHostRecoveryHoldForDev(t) {
    return this._slowRecoveryHoldUntilByExtensionHost.has(t);
  }
  async _waitForExtensionHostRecoveryHoldForDev(t) {
    const e = this._slowRecoveryHoldUntilByExtensionHost.get(t);
    if (e === void 0) return;
    const n = e - Date.now();
    this._clearExtensionHostRecoveryHoldForDev(t), n > 0 && (this._logService.info(`[ExtensionService] Slow-recovery hold: keeping the extension host down for ${n}ms before restarting.`), await pd(n));
  }
  async _doStopExtensionHosts() {
    const t = [];
    for (const e of this._extensionStatus.values()) e.activationStarted && t.push(e.id);
    await this._extensionHostManagers.stopAllInReverse();
    for (const e of this._extensionStatus.values()) e.clearRuntimeStatus();
    t.length > 0 && this._onDidChangeExtensionsStatus.fire(t);
  }
  async _doStopLocalExtensionHosts(t) {
    const e = this._extensionHostManagers.filter(n => n.kind !== 3).filter(n => !t?.cursorBuiltinHostsOnly || Bxk(n.role)).reverse();
    for (const n of e) await this._doStopExtensionHost(n);
  }
  async _doStopExtensionHost(t) {
    const e = [];
    for (const n of this._extensionStatus.values()) n.activationStarted && t.containsExtension(n.id) && (e.push(n.id), n.clearRuntimeStatus());
    t.disposeCustomers(), await this._extensionHostManagers.stopOne(t), e.length > 0 && this._onDidChangeExtensionsStatus.fire(e);
  }
  async _doStopExtensionHostsWithVeto(t, e = !1) {
    if (e && this._environmentService.isExtensionDevelopment) return !1;
    const n = [],
      i = new Set();
    this._onWillStop.fire({
      reason: t,
      auto: e,
      veto(s, o) {
        n.push(s), typeof s == "boolean" ? s === !0 && i.add(o) : s.then(a => {
          a && i.add(o);
        }).catch(a => {
          i.add(D(12691, null, o, Gg(a)));
        });
      }
    });
    const r = await fFl(n, s => this._logService.error(s));
    if (!r) this._delayedCrashRestart.clear(), await this._doStopExtensionHosts();else if (!e) {
      const s = Array.from(i);
      this._logService.warn(`Extension host was not stopped because of veto (stop reason: ${t}, veto reason: ${s.join(", ")})`);
      const {
        confirmed: o
      } = await this._dialogService.confirm({
        type: ii.Warning,
        message: D(12692, null),
        detail: s.length === 1 ? s[0] : s.join(`
 -`),
        primaryButton: D(12693, null)
      });
      if (o) return !0;
    }
    return !r;
  }
  _startExtensionHostsIfNecessary(t, e) {
    const n = [];
    for (let i = 0; i <= this._runningLocations.maxLocalProcessAffinity; i++) n.push(new e2t(i));
    for (let i = 0; i <= this._runningLocations.maxLocalWebWorkerAffinity; i++) n.push(new t2t(i));
    n.push(new c9i()), this._startExtensionHostsForLocationsIfNecessary(n, t, e);
  }
  _startLocalExtensionHostsIfNecessary(t, e) {
    const n = [];
    for (let i = 0; i <= this._runningLocations.maxLocalProcessAffinity; i++) n.push(new e2t(i));
    for (let i = 0; i <= this._runningLocations.maxLocalWebWorkerAffinity; i++) n.push(new t2t(i));
    this._startExtensionHostsForLocationsIfNecessary(n, t, e);
  }
  _startExtensionHostsForLocationsIfNecessary(t, e, n) {
    if (this._store.isDisposed) {
      this._logService.trace("AbstractExtensionService: not starting extension hosts because the extension service is disposed");
      return;
    }
    for (const i of t) {
      if (this._extensionHostManagers.getByRunningLocation(i)) continue;
      if (i.kind === 1 && this._localProcessHostVersionMismatch) {
        this._logService.info(`Not starting the ${i.asString()} extension host: a local extension host exited with a version mismatch, so the window has to relaunch first.`);
        continue;
      }
      const r = this._createExtensionHostManager(i, e, n);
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
    await this._installedExtensionsReady.wait(), await this._startExtensionHostsWithRegistryLock("startMissingLocalExtensionHosts", t => this._startLocalExtensionHostsIfNecessary(!1, t));
  }
  async _startExtensionHostsWithRegistryLock(t, e) {
    const n = await this._registry.acquireLock(t);
    try {
      e(Array.from(this._allRequestedActivateEvents.keys()));
      const i = this._getExtensionHostManagers(1);
      await Promise.all(i.map(r => r.ready()));
    } finally {
      n.dispose();
    }
  }
  _createExtensionHostManager(t, e, n) {
    const i = this._extensionHostFactory.createExtensionHost(this._runningLocations, t, e);
    if (!i) return null;
    const r = this._doCreateExtensionHostManager(i, n),
      s = new Pt();
    s.add(r.onDidExit(a => {
      F1b(r.pid);
      const l = a?.code ?? 0,
        c = a?.signal ?? "null";
      this._onExtensionHostCrashOrExit(r, l, c, a?.processCrashReason);
    })), s.add({
      dispose: () => F1b(r.pid)
    }), s.add(r.onWatchdogReportsUnresponsive(a => {
      this._onExtensionHostWatchdogUnresponsive(r, a);
    }));
    const o = s.add(new ei());
    return s.add(r.onDidChangeResponsiveState(a => {
      this._logService.info(`Extension host (${r.friendyName}) is ${a === 0 ? "responsive" : "unresponsive"}.`), a === 1 && (this._reportExtensionHostUnresponsive(r), this._captureExtensionHostDiagnosticsOnUnresponsive(r)), a === 1 && this._hostsCursorAlwaysLocal(r) ? o.value = $l(() => void this._killUnresponsiveTransportExtensionHost(r), HJb) : o.clear(), this._onDidChangeResponsiveChange.fire({
        extensionHostKind: r.kind,
        extensionHostRole: r.role,
        isResponsive: a === 0,
        getInspectListener: l => r.getInspectPort(l)
      });
    })), [r, s];
  }
  _doCreateExtensionHostManager(t, e) {
    const n = this._acquireInternalAPI(t);
    return t.startup === 3 && e.length === 0 ? this._instantiationService.createInstance(xcu, t, n) : this._instantiationService.createInstance(dWn, t, e, n);
  }
  _getExtensionHostKey(t) {
    return t.role !== void 0 ? `${t.kind}-${J6(t.role)}` : `${t.kind}`;
  }