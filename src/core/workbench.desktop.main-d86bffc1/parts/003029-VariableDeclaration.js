var Gxa = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x) {
    this.editorService = e, this.paneCompositeService = t, this.viewsService = n, this.viewDescriptorService = i, this.notificationService = r, this.dialogService = s, this.layoutService = o, this.contextService = a, this.contextKeyService = c, this.lifecycleService = l, this.instantiationService = u, this.extensionService = h, this.fileService = p, this.configurationService = g, this.extensionHostDebugService = f, this.activityService = v, this.commandService = b, this.quickInputService = y, this.workspaceTrustRequestService = w, this.uriIdentityService = E, this.testService = x, this.restartingSessions = new Set(), this.disposables = new We(), this.initializing = !1, this.sessionCancellationTokens = new Map(), this.activity = this.disposables.add(new on()), this.haveDoneLazySetup = !1, this.breakpointsToSendOnResourceSaved = new Set(), this._onDidChangeState = new be(), this._onDidNewSession = new be(), this._onWillNewSession = new be(), this._onDidEndSession = new be(), this.adapterManager = this.instantiationService.createInstance(Dxa, {
      onDidNewSession: this.onDidNewSession,
      configurationManager: () => this.configurationManager
    }), this.disposables.add(this.adapterManager), this.configurationManager = this.instantiationService.createInstance(Oxa, this.adapterManager), this.disposables.add(this.configurationManager), this.debugStorage = this.disposables.add(this.instantiationService.createInstance(Ixa)), this.chosenEnvironments = this.debugStorage.loadChosenEnvironments(), this.model = this.instantiationService.createInstance(Ata, this.debugStorage), this.telemetry = this.instantiationService.createInstance(iCk, this.model), this.viewModel = new rCk(c), this.taskRunner = this.instantiationService.createInstance(Wxa), this.disposables.add(this.fileService.onDidFilesChange(A => this.onFileChanges(A))), this.disposables.add(this.lifecycleService.onWillShutdown(this.dispose, this)), this.disposables.add(this.extensionHostDebugService.onAttachSession(A => {
      const M = this.model.getSession(A.sessionId, !0);
      M && (M.configuration.request = "attach", M.configuration.port = A.port, M.setSubId(A.subId), this.launchOrAttachToSession(M));
    })), this.disposables.add(this.extensionHostDebugService.onTerminateSession(A => {
      const M = this.model.getSession(A.sessionId);
      M && M.subId === A.subId && M.disconnect();
    })), this.disposables.add(this.viewModel.onDidFocusStackFrame(() => {
      this.onStateChange();
    })), this.disposables.add(this.viewModel.onDidFocusSession(A => {
      this.onStateChange(), A && this.setExceptionBreakpointFallbackSession(A.getId());
    })), this.disposables.add(It.any(this.adapterManager.onDidRegisterDebugger, this.configurationManager.onDidSelectConfiguration)(() => {
      const A = this.state !== 0 || this.configurationManager.getAllConfigurations().length > 0 && this.adapterManager.hasEnabledDebuggers() ? "default" : "simple";
      this.debugUx.set(A), this.debugStorage.storeDebugUxState(A);
    })), this.disposables.add(this.model.onDidChangeCallStack(() => {
      const A = this.model.getSessions().filter(M => !M.parentSession).length;
      if (A > 0) {
        const M = this.viewDescriptorService.getViewContainerByViewId(TGn);
        if (M) {
          this.activity.value = this.activityService.showViewContainerActivity(M.id, {
            badge: new SQ(A, D => D === 1 ? k(5773, null) : k(5774, null, D))
          });
          return;
        }
      }
      this.activity.clear();
    })), this.disposables.add(e.onDidActiveEditorChange(() => {
      this.contextKeyService.bufferChangeEvents(() => {
        e.activeEditor === Fxt.instance ? this.disassemblyViewFocus.set(!0) : this.disassemblyViewFocus?.reset();
      });
    })), this.disposables.add(this.lifecycleService.onBeforeShutdown(() => {
      for (const A of e.editors) A.resource?.scheme === Zbr && A.dispose();
    })), this.disposables.add(h.onWillStop(A => {
      A.veto(this.model.getSessions().length > 0, k(5775, null));
    })), this.initContextKeys(c);
  }
  initContextKeys(e) {
    queueMicrotask(() => {
      e.bufferChangeEvents(() => {
        this.debugType = iWp.bindTo(e), this.debugState = O_.bindTo(e), this.hasDebugged = sWp.bindTo(e), this.inDebugMode = DS.bindTo(e), this.isRecording = Sxy.bindTo(e), this.debugUx = vOe.bindTo(e), this.debugUx.set(this.debugStorage.loadDebugUxState()), this.breakpointsExist = LJt.bindTo(e), this.disassemblyViewFocus = Nxt.bindTo(e);
      });
      const t = () => this.breakpointsExist.set(!!(this.model.getBreakpoints().length || this.model.getDataBreakpoints().length || this.model.getFunctionBreakpoints().length));
      t(), this.disposables.add(this.model.onDidChangeBreakpoints(() => t()));
    });
  }
  getModel() {
    return this.model;
  }
  getViewModel() {
    return this.viewModel;
  }
  getConfigurationManager() {
    return this.configurationManager;
  }
  getAdapterManager() {
    return this.adapterManager;
  }
  sourceIsNotAvailable(e) {
    this.model.sourceIsNotAvailable(e);
  }
  dispose() {
    this.disposables.dispose();
  }
  get state() {
    const e = this.viewModel.focusedSession;
    return e ? e.state : this.initializing ? 1 : 0;
  }
  get initializingOptions() {
    return this._initializingOptions;
  }
  startInitializingState(e) {
    this.initializing || (this.initializing = !0, this._initializingOptions = e, this.onStateChange());
  }
  endInitializingState() {
    this.initializing && (this.initializing = !1, this._initializingOptions = void 0, this.onStateChange());
  }
  cancelTokens(e) {
    if (e) {
      const t = this.sessionCancellationTokens.get(e);
      t && (t.cancel(), this.sessionCancellationTokens.delete(e));
    } else this.sessionCancellationTokens.forEach(t => t.cancel()), this.sessionCancellationTokens.clear();
  }
  onStateChange() {
    const e = this.state;
    this.previousState !== e && (this.contextKeyService.bufferChangeEvents(() => {
      this.debugState.set(Oot(e)), this.inDebugMode.set(e !== 0);
      const t = e !== 0 && e !== 1 || this.adapterManager.hasEnabledDebuggers() && this.configurationManager.selectedConfiguration.name ? "default" : "simple";
      this.debugUx.set(t), this.debugStorage.storeDebugUxState(t);
    }), this.previousState = e, this._onDidChangeState.fire(e));
  }
  get onDidChangeState() {
    return this._onDidChangeState.event;
  }
  get onDidNewSession() {
    return this._onDidNewSession.event;
  }
  get onWillNewSession() {
    return this._onWillNewSession.event;
  }
  get onDidEndSession() {
    return this._onDidEndSession.event;
  }
  lazySetup() {
    this.haveDoneLazySetup || (this.disposables.add(this.fileService.registerProvider(Zbr, this.disposables.add(new uCk(this)))), this.haveDoneLazySetup = !0);
  }
  setIsRecording(e) {
    this.isRecording.set(e);
  }
  getIsRecording() {
    return this.isRecording.get() ?? !1;
  }
  async startDebugging(e, t, n, i = !n?.parentSession) {
    const r = n && n.noDebug ? k(5776, null) : k(5777, null);
    if (!(await this.workspaceTrustRequestService.requestWorkspaceTrust({
      message: r
    }))) return !1;
    this.lazySetup(), this.startInitializingState(n), this.hasDebugged.set(!0);
    try {
      await this.extensionService.activateByEvent("onDebug"), i && (await Tta(this.configurationService, this.editorService)), await this.extensionService.whenInstalledExtensionsRegistered();
      let o, a;
      if (t || (t = this.configurationManager.selectedConfiguration.name), typeof t == "string" && e ? (o = e.getConfiguration(t), a = e.getCompound(t)) : typeof t != "string" && (o = t), a) {
        if (!a.configurations) throw new Error(k(5778, null));
        if (a.preLaunchTask && (await this.taskRunner.runTaskAndCheckErrors(e?.workspace || this.contextService.getWorkspace(), a.preLaunchTask)) === 0) return this.endInitializingState(), !1;
        a.stopAll && (n = {
          ...n,
          compoundRoot: new nCk()
        });
        const u = (await Promise.all(a.configurations.map(h => {
          const p = typeof h == "string" ? h : h.name;
          if (p === a.name) return Promise.resolve(!1);
          let g;
          if (typeof h == "string") {
            const f = this.configurationManager.getLaunches().filter(v => !!v.getConfiguration(p));
            if (f.length === 1) g = f[0];else if (e && f.length > 1 && f.indexOf(e) >= 0) g = e;else throw new Error(f.length === 0 ? k(5779, null, p) : k(5780, null, p));
          } else if (h.folder) {
            const f = this.configurationManager.getLaunches().filter(v => v.workspace && v.workspace.name === h.folder && !!v.getConfiguration(h.name));
            if (f.length === 1) g = f[0];else throw new Error(k(5781, null, h.folder, h.name, a.name));
          }
          return this.createSession(g, g.getConfiguration(p), n);
        }))).every(h => !!h);
        return this.endInitializingState(), u;
      }
      if (t && !o) {
        const l = e ? k(5782, null, typeof t == "string" ? t : t.name) : k(5783, null);
        throw new Error(l);
      }
      const c = await this.createSession(e, o, n);
      return this.endInitializingState(), c;
    } catch (o) {
      return this.notificationService.error(o), this.endInitializingState(), Promise.reject(o);
    }
  }
  async createSession(e, t, n) {
    let i;
    t ? i = t.type : t = Object.create(null), (n && n.noDebug || n && typeof n.noDebug > "u" && n.parentSession && n.parentSession.configuration.noDebug) && (t.noDebug = !0);
    const r = lu(t);
    let s, o;
    if (!i) {
      if (o = this.editorService.activeEditor, o && o.resource) {
        const u = this.chosenEnvironments[o.resource.toString()];
        if (u && (i = u.type, u.dynamicLabel)) {
          const p = (await this.configurationManager.getDynamicConfigurationsByType(u.type)).find(g => g.label === u.dynamicLabel);
          p && (e = p.launch, Object.assign(t, p.config));
        }
      }
      i || (s = await this.adapterManager.guessDebugger(!1), s && (i = s.debugger.type, s.withConfig && (e = s.withConfig.launch, Object.assign(t, s.withConfig.config))));
    }
    const a = new So(),
      c = zn();
    this.sessionCancellationTokens.set(c, a);
    const l = await this.configurationManager.resolveConfigurationByProviders(e && e.workspace ? e.workspace.uri : void 0, i, t, a.token);
    if (l && l.type) try {
      let u = await this.substituteVariables(e, l);
      if (!u || a.token.isCancellationRequested) return !1;
      const h = e?.workspace || this.contextService.getWorkspace();
      if ((await this.taskRunner.runTaskAndCheckErrors(h, u.preLaunchTask)) === 0) return !1;
      const g = await this.configurationManager.resolveDebugConfigurationWithSubstitutedVariables(e && e.workspace ? e.workspace.uri : void 0, u.type, u, a.token);
      if (!g) return e && i && g === null && !a.token.isCancellationRequested && (await e.openConfigFile({
        preserveFocus: !0,
        type: i
      }, a.token)), !1;
      u = g;
      const f = this.adapterManager.getDebugger(u.type);
      if (!f || l.request !== "attach" && l.request !== "launch") {
        let b;
        l.request !== "attach" && l.request !== "launch" ? b = l.request ? k(5784, null, "request", l.request) : k(5785, null, "request") : b = u.type ? k(5786, null, u.type) : k(5787, null);
        const y = [];
        return y.push(new dr("installAdditionalDebuggers", k(5788, null, u.type), void 0, !0, async () => this.commandService.executeCommand("debug.installAdditionalDebuggers", u?.type))), await this.showError(b, y), !1;
      }
      if (!f.enabled) return await this.showError(wWp(f.type), []), !1;
      const v = await this.doCreateSession(c, e?.workspace, {
        resolved: u,
        unresolved: r
      }, n);
      return v && s && o && o.resource && (this.chosenEnvironments[o.resource.toString()] = {
        type: s.debugger.type,
        dynamicLabel: s.withConfig?.label
      }, this.debugStorage.storeChosenEnvironments(this.chosenEnvironments)), v;
    } catch (u) {
      return u && u.message ? await this.showError(u.message) : this.contextService.getWorkbenchState() === 1 && (await this.showError(k(5789, null))), e && !a.token.isCancellationRequested && (await e.openConfigFile({
        preserveFocus: !0
      }, a.token)), !1;
    }
    return e && i && l === null && !a.token.isCancellationRequested && (await e.openConfigFile({
      preserveFocus: !0,
      type: i
    }, a.token)), !1;
  }
  async doCreateSession(e, t, n, i) {
    const r = this.instantiationService.createInstance($xa, e, n, t, this.model, i);
    if (i?.startedByUser && this.model.getSessions().some(o => o.getLabel() === r.getLabel()) && n.resolved.suppressMultipleSessionWarning !== !0 && !(await this.dialogService.confirm({
      message: k(5790, null, r.getLabel())
    })).confirmed) return !1;
    this.model.addSession(r), this._onWillNewSession.fire(r);
    const s = this.configurationService.getValue("debug").openDebug;
    !n.resolved.noDebug && (s === "openOnSessionStart" || s !== "neverOpen" && this.viewModel.firstSessionStart) && !r.suppressDebugView && (await this.paneCompositeService.openPaneComposite(PH, 0));
    try {
      await this.launchOrAttachToSession(r);
      const o = r.configuration.internalConsoleOptions || this.configurationService.getValue("debug").internalConsoleOptions;
      (o === "openOnSessionStart" || this.viewModel.firstSessionStart && o === "openOnFirstSessionStart") && this.viewsService.openView(zR, !1), this.viewModel.firstSessionStart = !1;
      const a = this.configurationService.getValue("debug").showSubSessionsInToolBar,
        c = this.model.getSessions();
      return (a ? c : c.filter(u => !u.parentSession)).length > 1 && this.viewModel.setMultiSessionView(!0), this._onDidNewSession.fire(r), !0;
    } catch (o) {
      if (Ia(o) || (r && r.getReplElements().length > 0 && this.viewsService.openView(zR, !1), r.configuration && r.configuration.request === "attach" && r.configuration.__autoAttach)) return !1;
      const a = o instanceof Error ? o.message : o;
      return o.showUser !== !1 && (await this.showError(a, cki(o) ? o.actions : [])), !1;
    }
  }
  async launchOrAttachToSession(e, t = !1) {
    this.registerSessionListeners(e);
    const n = this.adapterManager.getDebugger(e.configuration.type);
    try {
      await e.initialize(n), await e.launchOrAttach(e.configuration);
      const i = !!e.root && !!this.configurationService.getValue("launch", {
        resource: e.root.uri
      });
      await this.telemetry.logDebugSessionStart(n, i), (t || !this.viewModel.focusedSession || e.parentSession === this.viewModel.focusedSession && e.compact) && (await this.focusStackFrame(void 0, void 0, e));
    } catch (i) {
      return this.viewModel.focusedSession === e && (await this.focusStackFrame(void 0)), Promise.reject(i);
    }
  }
  registerSessionListeners(e) {
    const t = new We();
    this.disposables.add(t);
    const n = t.add(new sc(() => {
      e.state === 3 && this.viewModel.focusedSession === e && this.viewModel.setFocus(void 0, this.viewModel.focusedThread, e, !1);
    }, 200));
    t.add(e.onDidChangeState(() => {
      e.state === 3 && this.viewModel.focusedSession === e && n.schedule(), e === this.viewModel.focusedSession && this.onStateChange();
    })), t.add(this.onDidEndSession(i => {
      i.session === e && this.disposables.delete(t);
    })), t.add(e.onDidEndAdapter(async i => {
      i && (i.error && this.notificationService.error(k(5791, null, i.error.message || i.error.toString())), this.telemetry.logDebugSessionStop(e, i));
      const r = Jbr(e);
      if (r && r.state === 3 && r.configuration.noDebug && this.extensionHostDebugService.close(r.getId()), e.configuration.postDebugTask) {
        const o = e.root ?? this.contextService.getWorkspace();
        try {
          await this.taskRunner.runTask(o, e.configuration.postDebugTask);
        } catch (a) {
          this.notificationService.error(a);
        }
      }
      if (this.endInitializingState(), this.cancelTokens(e.getId()), this.configurationService.getValue("debug").closeReadonlyTabsOnEnd) {
        const o = this.editorService.getEditors(1).filter(({
          editor: a
        }) => a.resource?.scheme === fSe && e.getId() === AGn.getEncodedDebugData(a.resource).sessionId);
        this.editorService.closeEditors(o);
      }
      this._onDidEndSession.fire({
        session: e,
        restart: this.restartingSessions.has(e)
      });
      const s = this.viewModel.focusedSession;
      if (s && s.getId() === e.getId()) {
        const {
          session: o,
          thread: a,
          stackFrame: c
        } = aOm(this.model, void 0, void 0, void 0, s);
        this.viewModel.setFocus(c, a, o, !1);
      }
      if (this.model.getSessions().length === 0 && (this.viewModel.setMultiSessionView(!1), this.layoutService.isVisible("workbench.parts.sidebar") && this.configurationService.getValue("debug").openExplorerOnEnd && this.paneCompositeService.openPaneComposite(lj, 0), this.model.getDataBreakpoints().filter(a => !a.canPersist).forEach(a => this.model.removeDataBreakpoints(a.getId())), this.configurationService.getValue("debug").console.closeOnEnd)) {
        const a = this.viewDescriptorService.getViewContainerByViewId(zR);
        a && this.viewsService.isViewContainerVisible(a.id) && this.viewsService.closeViewContainer(a.id);
      }
      this.model.removeExceptionBreakpointsForSession(e.getId());
    }));
  }
  async restartSession(e, t) {
    e.saveBeforeRestart && (await Tta(this.configurationService, this.editorService));
    const n = !!t,
      i = async () => {
        if (n) return Promise.resolve(1);
        const h = e.root || this.contextService.getWorkspace();
        await this.taskRunner.runTask(h, e.configuration.preRestartTask), await this.taskRunner.runTask(h, e.configuration.postDebugTask);
        const p = await this.taskRunner.runTaskAndCheckErrors(h, e.configuration.preLaunchTask);
        return p !== 1 ? p : this.taskRunner.runTaskAndCheckErrors(h, e.configuration.postRestartTask);
      },
      r = Jbr(e);
    if (r) {
      (await i()) === 1 && this.extensionHostDebugService.reload(r.getId());
      return;
    }
    let s = !1,
      o;
    const a = e.root ? this.configurationManager.getLaunch(e.root.uri) : void 0;
    a && (o = a.getConfiguration(e.configuration.name), o && !Wd(o, e.unresolvedConfiguration) && (o.noDebug = e.configuration.noDebug, s = !0));
    let c = e.configuration;
    if (a && s && o) {
      const h = new So();
      this.sessionCancellationTokens.set(e.getId(), h);
      const p = await this.configurationManager.resolveConfigurationByProviders(a.workspace ? a.workspace.uri : void 0, o.type, o, h.token);
      p ? (c = await this.substituteVariables(a, p), c && !h.token.isCancellationRequested && (c = await this.configurationManager.resolveDebugConfigurationWithSubstitutedVariables(a && a.workspace ? a.workspace.uri : void 0, c.type, c, h.token))) : c = p;
    }
    c && e.setConfiguration({
      resolved: c,
      unresolved: o
    }), e.configuration.__restart = t;
    const l = async h => {
      this.restartingSessions.add(e);
      let p = !1;
      try {
        p = (await h()) !== !1;
      } catch (g) {
        throw p = !1, g;
      } finally {
        this.restartingSessions.delete(e), p || this._onDidEndSession.fire({
          session: e,
          restart: !1
        });
      }
    };
    for (const h of this.model.getBreakpoints({
      triggeredOnly: !0
    })) h.setSessionDidTrigger(e.getId(), !1);
    if (e.correlatedTestRun) {
      e.correlatedTestRun.completedAt || (e.cancelCorrelatedTestRun(), await It.toPromise(e.correlatedTestRun.onComplete)), this.testService.runResolvedTests(e.correlatedTestRun.request);
      return;
    }
    if (e.capabilities.supportsRestartRequest) {
      (await i()) === 1 && (await l(async () => (await e.restart(), !0)));
      return;
    }
    const u = !!this.viewModel.focusedSession && e.getId() === this.viewModel.focusedSession.getId();
    return l(async () => (n ? await e.disconnect(!0) : await e.terminate(!0), new Promise((h, p) => {
      setTimeout(async () => {
        if ((await i()) !== 1 || !c) return h(!1);
        try {
          await this.launchOrAttachToSession(e, u), this._onDidNewSession.fire(e), h(!0);
        } catch (f) {
          p(f);
        }
      }, 300);
    })));
  }
  async stopSession(e, t = !1, n = !1) {
    if (e) return t ? e.disconnect(void 0, n) : e.terminate();
    const i = this.model.getSessions();
    return i.length === 0 && (this.taskRunner.cancel(), await this.quickInputService.cancel(), this.endInitializingState(), this.cancelTokens(void 0)), Promise.all(i.map(r => t ? r.disconnect(void 0, n) : r.terminate()));
  }
  async substituteVariables(e, t) {
    const n = this.adapterManager.getDebugger(t.type);
    if (n) {
      let i;
      if (e && e.workspace) i = e.workspace;else {
        const r = this.contextService.getWorkspace().folders;
        r.length === 1 && (i = r[0]);
      }
      try {
        return await n.substituteVariables(i, t);
      } catch (r) {
        this.showError(r.message, void 0, !!e?.getConfiguration(t.name));
        return;
      }
    }
    return Promise.resolve(t);
  }
  async showError(e, t = [], n = !0) {
    const i = new dr(DJt, hta, void 0, !0, () => this.commandService.executeCommand(DJt)),
      r = t.filter(s => s.id.endsWith(".command")).length > 0 ? t : [...t, ...(n ? [i] : [])];
    await this.dialogService.prompt({
      type: Ws.Error,
      message: e,
      buttons: r.map(s => ({
        label: s.label,
        run: () => s.run()
      })),
      cancelButton: !0
    });
  }
  async focusStackFrame(e, t, n, i) {
    const {
      stackFrame: r,
      thread: s,
      session: o
    } = aOm(this.model, e, t, n);
    if (r) {
      const a = await r.openInEditor(this.editorService, i?.preserveFocus ?? !0, i?.sideBySide, i?.pinned);
      if (a && a.input !== Fxt.instance) {
        const c = a.getControl();
        if (r && Wp(c) && c.hasModel()) {
          const l = c.getModel(),
            u = r.range.startLineNumber;
          if (u >= 1 && u <= l.getLineCount()) {
            const h = c.getModel().getLineContent(u);
            Gy(k(5792, null, h, s && s.stoppedDetails ? `, reason ${s.stoppedDetails.reason}` : "", r.source ? r.source.name : "", r.range.startLineNumber));
          }
        }
      }
    }
    o ? this.debugType.set(o.configuration.type) : this.debugType.reset(), this.viewModel.setFocus(r, s, o, !!i?.explicit);
  }
  addWatchExpression(e) {
    const t = this.model.addWatchExpression(e);
    e || this.viewModel.setSelectedExpression(t, !1), this.debugStorage.storeWatchExpressions(this.model.getWatchExpressions());
  }
  renameWatchExpression(e, t) {
    this.model.renameWatchExpression(e, t), this.debugStorage.storeWatchExpressions(this.model.getWatchExpressions());
  }
  moveWatchExpression(e, t) {
    this.model.moveWatchExpression(e, t), this.debugStorage.storeWatchExpressions(this.model.getWatchExpressions());
  }
  removeWatchExpressions(e) {
    this.model.removeWatchExpressions(e), this.debugStorage.storeWatchExpressions(this.model.getWatchExpressions());
  }
  canSetBreakpointsIn(e) {
    return this.adapterManager.canSetBreakpointsIn(e);
  }
  async enableOrDisableBreakpoints(e, t) {
    t ? (this.model.setEnablement(t, e), this.debugStorage.storeBreakpoints(this.model), t instanceof Hz ? (await this.makeTriggeredBreakpointsMatchEnablement(e, t), await this.sendBreakpoints(t.originalUri)) : t instanceof Kae ? await this.sendFunctionBreakpoints() : t instanceof nme ? await this.sendDataBreakpoints() : t instanceof Lne ? await this.sendInstructionBreakpoints() : await this.sendExceptionBreakpoints()) : (this.model.enableOrDisableAllBreakpoints(e), this.debugStorage.storeBreakpoints(this.model), await this.sendAllBreakpoints()), this.debugStorage.storeBreakpoints(this.model);
  }
  async addBreakpoints(e, t, n = !0) {
    const i = this.model.addBreakpoints(e, t);
    return n && i.forEach(r => _x(k(5793, null, r.lineNumber, e.fsPath))), this.debugStorage.storeBreakpoints(this.model), await this.sendBreakpoints(e), this.debugStorage.storeBreakpoints(this.model), i;
  }
  async updateBreakpoints(e, t, n) {
    this.model.updateBreakpoints(t), this.debugStorage.storeBreakpoints(this.model), n ? this.breakpointsToSendOnResourceSaved.add(e) : (await this.sendBreakpoints(e), this.debugStorage.storeBreakpoints(this.model));
  }
  async removeBreakpoints(e) {
    const t = this.model.getBreakpoints(),
      n = t.filter(r => !e || r.getId() === e);
    n.forEach(r => _x(k(5794, null, r.lineNumber, r.uri.fsPath)));
    const i = new Set(n.map(r => r.originalUri.toString()));
    this.model.removeBreakpoints(n), this.unlinkTriggeredBreakpoints(t, n).forEach(r => i.add(r.toString())), this.debugStorage.storeBreakpoints(this.model), await Promise.all([...i].map(r => this.sendBreakpoints(Ae.parse(r))));
  }
  setBreakpointsActivated(e) {
    return this.model.setBreakpointsActivated(e), this.sendAllBreakpoints();
  }
  async addFunctionBreakpoint(e, t) {
    this.model.addFunctionBreakpoint(e ?? {
      name: ""
    }, t), e && (this.debugStorage.storeBreakpoints(this.model), await this.sendFunctionBreakpoints(), this.debugStorage.storeBreakpoints(this.model));
  }
  async updateFunctionBreakpoint(e, t) {
    this.model.updateFunctionBreakpoint(e, t), this.debugStorage.storeBreakpoints(this.model), await this.sendFunctionBreakpoints();
  }
  async removeFunctionBreakpoints(e) {
    this.model.removeFunctionBreakpoints(e), this.debugStorage.storeBreakpoints(this.model), await this.sendFunctionBreakpoints();
  }
  async addDataBreakpoint(e) {
    this.model.addDataBreakpoint(e), this.debugStorage.storeBreakpoints(this.model), await this.sendDataBreakpoints(), this.debugStorage.storeBreakpoints(this.model);
  }
  async updateDataBreakpoint(e, t) {
    this.model.updateDataBreakpoint(e, t), this.debugStorage.storeBreakpoints(this.model), await this.sendDataBreakpoints();
  }
  async removeDataBreakpoints(e) {
    this.model.removeDataBreakpoints(e), this.debugStorage.storeBreakpoints(this.model), await this.sendDataBreakpoints();
  }
  async addInstructionBreakpoint(e) {
    this.model.addInstructionBreakpoint(e), this.debugStorage.storeBreakpoints(this.model), await this.sendInstructionBreakpoints(), this.debugStorage.storeBreakpoints(this.model);
  }
  async removeInstructionBreakpoints(e, t) {
    this.model.removeInstructionBreakpoints(e, t), this.debugStorage.storeBreakpoints(this.model), await this.sendInstructionBreakpoints();
  }
  setExceptionBreakpointFallbackSession(e) {
    this.model.setExceptionBreakpointFallbackSession(e), this.debugStorage.storeBreakpoints(this.model);
  }
  setExceptionBreakpointsForSession(e, t) {
    this.model.setExceptionBreakpointsForSession(e.getId(), t), this.debugStorage.storeBreakpoints(this.model);
  }
  async setExceptionBreakpointCondition(e, t) {
    this.model.setExceptionBreakpointCondition(e, t), this.debugStorage.storeBreakpoints(this.model), await this.sendExceptionBreakpoints();
  }
  async sendAllBreakpoints(e) {
    const t = eg(this.model.getBreakpoints(), n => n.originalUri.toString()).map(n => this.sendBreakpoints(n.originalUri, !1, e));
    e?.capabilities.supportsConfigurationDoneRequest ? await Promise.all([...t, this.sendFunctionBreakpoints(e), this.sendDataBreakpoints(e), this.sendInstructionBreakpoints(e), this.sendExceptionBreakpoints(e)]) : (await Promise.all(t), await this.sendFunctionBreakpoints(e), await this.sendDataBreakpoints(e), await this.sendInstructionBreakpoints(e), await this.sendExceptionBreakpoints(e));
  }
  unlinkTriggeredBreakpoints(e, t) {
    const n = [];
    for (const i of t) for (const r of e) !t.includes(r) && r.triggeredBy === i.getId() && (this.model.updateBreakpoints(new Map([[r.getId(), {
      triggeredBy: void 0
    }]])), n.push(r.originalUri));
    return n;
  }
  async makeTriggeredBreakpointsMatchEnablement(e, t) {
    if (e && t.triggeredBy) {
      const n = this.model.getBreakpoints().find(i => t.triggeredBy === i.getId());
      n && !n.enabled && (await this.enableOrDisableBreakpoints(e, n));
    }
    await Promise.all(this.model.getBreakpoints().filter(n => n.triggeredBy === t.getId() && n.enabled !== e).map(n => this.enableOrDisableBreakpoints(e, n)));
  }
  async sendBreakpoints(e, t = !1, n) {
    const i = this.model.getBreakpoints({
      originalUri: e,
      enabledOnly: !0
    });
    await rQn(this.model, n, async r => {
      if (!r.configuration.noDebug) {
        const s = i.filter(o => !o.triggeredBy || o.getSessionDidTrigger(r.getId()));
        await r.sendBreakpoints(e, s, t);
      }
    });
  }
  async sendFunctionBreakpoints(e) {
    const t = this.model.getFunctionBreakpoints().filter(n => n.enabled && this.model.areBreakpointsActivated());
    await rQn(this.model, e, async n => {
      n.capabilities.supportsFunctionBreakpoints && !n.configuration.noDebug && (await n.sendFunctionBreakpoints(t));
    });
  }
  async sendDataBreakpoints(e) {
    const t = this.model.getDataBreakpoints().filter(n => n.enabled && this.model.areBreakpointsActivated());
    await rQn(this.model, e, async n => {
      n.capabilities.supportsDataBreakpoints && !n.configuration.noDebug && (await n.sendDataBreakpoints(t));
    });
  }
  async sendInstructionBreakpoints(e) {
    const t = this.model.getInstructionBreakpoints().filter(n => n.enabled && this.model.areBreakpointsActivated());
    await rQn(this.model, e, async n => {
      n.capabilities.supportsInstructionBreakpoints && !n.configuration.noDebug && (await n.sendInstructionBreakpoints(t));
    });
  }
  sendExceptionBreakpoints(e) {
    return rQn(this.model, e, async t => {
      const n = this.model.getExceptionBreakpointsForSession(t.getId()).filter(i => i.enabled);
      t.capabilities.supportsConfigurationDoneRequest && (!t.capabilities.exceptionBreakpointFilters || t.capabilities.exceptionBreakpointFilters.length === 0) || t.configuration.noDebug || (await t.sendExceptionBreakpoints(n));
    });
  }
  onFileChanges(e) {
    const t = this.model.getBreakpoints().filter(i => e.contains(i.originalUri, 2));
    t.length && this.model.removeBreakpoints(t);
    const n = [];
    for (const i of this.breakpointsToSendOnResourceSaved) e.contains(i, 0) && n.push(i);
    for (const i of n) this.breakpointsToSendOnResourceSaved.delete(i), this.sendBreakpoints(i, !0);
  }
  async runTo(e, t, n) {
    let i,
      r = this.getViewModel().focusedThread;
    const s = async () => {
        if (!!!this.getModel().getBreakpoints({
          column: n,
          lineNumber: t,
          uri: e
        }).length) {
          const c = await this.addAndValidateBreakpoints(e, t, n);
          c.thread && (r = c.thread), c.breakpoint && (i = c.breakpoint);
        }
        return {
          threadToContinue: r,
          breakpointToRemove: i
        };
      },
      o = a => a === 2 || a === 0 ? (i && this.removeBreakpoints(i.getId()), !0) : !1;
    if (await s(), this.state === 0) {
      const {
          launch: a,
          name: c,
          getConfig: l
        } = this.getConfigurationManager().selectedConfiguration,
        u = await l(),
        h = u ? Object.assign(lu(u), {}) : c,
        p = this.onDidChangeState(g => {
          o(g) && p.dispose();
        });
      await this.startDebugging(a, h, void 0, !0);
    }
    if (this.state === 2) {
      const a = this.getViewModel().focusedSession;
      if (!a || !r) return;
      const c = r.session.onDidChangeState(() => {
        o(a.state) && c.dispose();
      });
      await r.continue();
    }
  }
  async addAndValidateBreakpoints(e, t, n) {
    const i = this.getModel(),
      r = this.getViewModel(),
      o = (await this.addBreakpoints(e, [{
        lineNumber: t,
        column: n
      }], !1))?.[0];
    if (!o) return {
      breakpoint: void 0,
      thread: r.focusedThread
    };
    if (!o.verified) {
      let u;
      await op(new Promise(h => {
        u = i.onDidChangeBreakpoints(() => {
          o.verified && h();
        });
      }), 2e3), u.dispose();
    }
    let a;
    (u => {
      u[u.Focused = 0] = "Focused", u[u.Verified = 1] = "Verified", u[u.VerifiedAndPausedInFile = 2] = "VerifiedAndPausedInFile", u[u.VerifiedAndFocused = 3] = "VerifiedAndFocused";
    })(a || (a = {}));
    let c = r.focusedThread,
      l = 0;
    for (const u of o.sessionsThatVerified) {
      const h = i.getSession(u);
      if (!h) continue;
      const p = h.getAllThreads().filter(g => g.stopped);
      if (l < 3 && r.focusedThread && p.includes(r.focusedThread) && (c = r.focusedThread, l = 3), l < 2) {
        const g = p.find(f => {
          const v = f.getTopStackFrame();
          return v && this.uriIdentityService.extUri.isEqual(v.source.uri, e);
        });
        g && (c = g, l = 2);
      }
      l < 1 && (c = p[0], l = 2);
    }
    return {
      thread: c,
      breakpoint: o
    };
  }
};
Gxa = re([C(0, hn), C(1, UC), C(2, Oc), C(3, ah), C(4, pi), C(5, Mc), C(6, Vc), C(7, ei), C(8, Tn), C(9, Ed), C(10, wt), C(11, Ua), C(12, Mi), C(13, qt), C(14, iQn), C(15, MB), C(16, Wn), C(17, Vs), C(18, cz), C(19, xa), C(20, LS)], Gxa);
function aOm(e, t, n, i, r) {
  if (!i) if (t || n) i = t ? t.thread.session : n.session;else {
    const s = e.getSessions();
    i = s.find(a => a.state === 2) || s.find(a => a !== r && a !== r?.parentSession) || (s.length ? s[0] : void 0);
  }
  if (!n) if (t) n = t.thread;else {
    const s = i ? i.getAllThreads() : void 0;
    n = s && s.find(a => a.stopped) || (s && s.length ? s[0] : void 0);
  }
  return !t && n && (t = n.getTopStackFrame()), {
    session: i,
    thread: n,
    stackFrame: t
  };
}
async function rQn(e, t, n) {
  t ? await n(t) : await Promise.all(e.getSessions().map(i => n(i)));
}
I(), pr(), Ux(), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: "debug.autoExpandLazyVariables",
  migrateFn: e => e === !0 ? {
    value: "on"
  } : e === !1 ? {
    value: "off"
  } : []
}]), I(), ut(), we(), Sn(), M1();
var jxa = class {
  constructor(e, t, n) {
    this.statusBarService = e, this.debugService = t, this.toDispose = new We();
    const i = () => {
        this.entryAccessor = this.statusBarService.addEntry(this.entry, "status.debug", 0, 30);
      },
      r = () => {
        this.showInStatusBar = n.getValue("debug").showInStatusBar, this.showInStatusBar === "always" && !this.entryAccessor && i();
      };
    r(), this.toDispose.add(this.debugService.onDidChangeState(s => {
      s !== 0 && this.showInStatusBar === "onFirstSessionStart" && !this.entryAccessor && i();
    })), this.toDispose.add(n.onDidChangeConfiguration(s => {
      s.affectsConfiguration("debug.showInStatusBar") && (r(), this.entryAccessor && this.showInStatusBar === "never" && (this.entryAccessor.dispose(), this.entryAccessor = void 0));
    })), this.toDispose.add(this.debugService.getConfigurationManager().onDidSelectConfiguration(s => {
      this.entryAccessor?.update(this.entry);
    }));
  }
  get entry() {
    let e = "";
    const t = this.debugService.getConfigurationManager(),
      n = t.selectedConfiguration.name || "";
    return n && t.selectedConfiguration.launch && (e = t.getLaunches().length > 1 ? `${n} (${t.selectedConfiguration.launch.name})` : n), {
      name: k(5841, null),
      text: "$(debug-alt-small) " + e,
      ariaLabel: k(5842, null, e),
      tooltip: k(5843, null),
      command: "workbench.action.debug.selectandstart"
    };
  }
  dispose() {
    this.entryAccessor?.dispose(), this.toDispose.dispose();
  }
};
jxa = re([C(0, CS), C(1, nu), C(2, qt)], jxa), I(), we(), Ul();
var Vxa = class {
  constructor(e, t, n) {
    this.toDispose = new We();
    const i = () => {
      e.state === 2 && !t.hasFocus ? n.updateProperties({
        prefix: "\u{1F534}"
      }) : n.updateProperties({
        prefix: ""
      });
    };
    this.toDispose.add(e.onDidChangeState(i)), this.toDispose.add(t.onDidChangeFocus(i));
  }
  dispose() {
    this.toDispose.dispose();
  }
};
Vxa = re([C(0, nu), C(1, ec), C(2, men)], Vxa), I(), we(), ut(), mm(), ni(), Sn(), dn(), ka(), nt(), bp(), tc(), Vn(), us(), di(), Id(), bd(), Op(), I(), we(), qn(), Dv(), ut(), Sn(), dn(), ka(), yu(), nt(), ao(), lo(), pr(), Vn(), us(), Id(), bd(), $i();