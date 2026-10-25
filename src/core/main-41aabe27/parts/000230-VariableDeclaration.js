var xf,
  w9,
  nat = g({
    "terminalProfiles.js"() {
      "use strict";

      p(), eE(), be(), oe(), bh(), tt(), fn(), x$(), jit(), w9 = !0;
    }
  }),
  TE,
  rat = g({
    "ptyHostService.js"() {
      "use strict";

      p(), re(), j(), oe(), es(), ot(), te(), Mit(), Ch(), Pit(), vke(), Fit(), nat(), G$(), tc(), TE = class extends Y {
        constructor(e, t, n, r) {
          super(), this._ptyHostStarter = e, this._configurationService = t, this._logService = n, this._loggerService = r, this._wasQuitRequested = !1, this._restartCount = 0, this._isResponsive = !0, this._onPtyHostExit = this._register(new N()), this.onPtyHostExit = this._onPtyHostExit.event, this._onPtyHostStart = this._register(new N()), this.onPtyHostStart = this._onPtyHostStart.event, this._onPtyHostUnresponsive = this._register(new N()), this.onPtyHostUnresponsive = this._onPtyHostUnresponsive.event, this._onPtyHostResponsive = this._register(new N()), this.onPtyHostResponsive = this._onPtyHostResponsive.event, this._onPtyHostRequestResolveVariables = this._register(new N()), this.onPtyHostRequestResolveVariables = this._onPtyHostRequestResolveVariables.event, this._onProcessData = this._register(new N()), this.onProcessData = this._onProcessData.event, this._onProcessReady = this._register(new N()), this.onProcessReady = this._onProcessReady.event, this._onProcessReplay = this._register(new N()), this.onProcessReplay = this._onProcessReplay.event, this._onProcessOrphanQuestion = this._register(new N()), this.onProcessOrphanQuestion = this._onProcessOrphanQuestion.event, this._onDidRequestDetach = this._register(new N()), this.onDidRequestDetach = this._onDidRequestDetach.event, this._onDidChangeProperty = this._register(new N()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new N()), this.onProcessExit = this._onProcessExit.event, this._ptyHostStore = this._register(new Te()), Uit(), this._register(this._ptyHostStarter), this._register(ge(() => this._disposePtyHost())), this._resolveVariablesRequestStore = this._register(new gE(void 0, this._logService)), this._register(this._resolveVariablesRequestStore.onCreateRequest(this._onPtyHostRequestResolveVariables.fire, this._onPtyHostRequestResolveVariables)), this._ptyHostStarter.onRequestConnection && this._register(O.once(this._ptyHostStarter.onRequestConnection)(() => this._ensurePtyHost())), this._ptyHostStarter.onWillShutdown && this._register(this._ptyHostStarter.onWillShutdown(() => this._wasQuitRequested = !0));
        }
        get _proxy() {
          return this._ensurePtyHost(), this.__proxy;
        }
        get _optionalProxy() {
          return this.__proxy;
        }
        _ensurePtyHost() {
          this.__connection || this._startPtyHost();
        }
        get _ignoreProcessNames() {
          return this._configurationService.getValue("terminal.integrated.ignoreProcessNames");
        }
        async _refreshIgnoreProcessNames() {
          return this._optionalProxy?.refreshIgnoreProcessNames?.(this._ignoreProcessNames);
        }
        async _resolveShellEnv() {
          if (ee) return process.env;
          try {
            return await Rh(this._configurationService, this._logService, {
              _: []
            }, process.env);
          } catch (e) {
            return this._logService.error("ptyHost was unable to resolve shell environment", e), {};
          }
        }
        _startPtyHost() {
          const e = this._ptyHostStarter.start(),
            t = e.client,
            n = this._ptyHostStore;
          n.add(e.store), this._logService.getLevel() === an.Trace && this._logService.trace("PtyHostService#_startPtyHost", new Error().stack?.replace(/^Error/, ""));
          const r = Oe.toService(t.getChannel(Ju.Heartbeat));
          n.add(r.onBeat(() => this._handleHeartbeat())), this._handleHeartbeat(!0), n.add(e.onDidProcessExit(i => {
            this._onPtyHostExit.fire(i.code), !this._wasQuitRequested && !this._store.isDisposed && (this._restartCount <= 5 ? (this._logService.error(`ptyHost terminated unexpectedly with code ${i.code}`), this._restartCount++, this.restartPtyHost()) : this._logService.error(`ptyHost terminated unexpectedly with code ${i.code}, giving up`));
          }));
          const s = Oe.toService(t.getChannel(Ju.PtyHost));
          n.add(s.onProcessData(i => this._onProcessData.fire(i))), n.add(s.onProcessReady(i => this._onProcessReady.fire(i))), n.add(s.onProcessExit(i => this._onProcessExit.fire(i))), n.add(s.onDidChangeProperty(i => this._onDidChangeProperty.fire(i))), n.add(s.onProcessReplay(i => this._onProcessReplay.fire(i))), n.add(s.onProcessOrphanQuestion(i => this._onProcessOrphanQuestion.fire(i))), n.add(s.onDidRequestDetach(i => this._onDidRequestDetach.fire(i))), n.add(new kke(this._loggerService, t.getChannel(Ju.Logger))), this.__connection = e, this.__proxy = s, this._onPtyHostStart.fire(), n.add(this._configurationService.onDidChangeConfiguration(async i => {
            i.affectsConfiguration("terminal.integrated.ignoreProcessNames") && (await this._refreshIgnoreProcessNames());
          })), this._refreshIgnoreProcessNames();
        }
        async createProcess(e, t, n, r, s, i, a, o, l, d, u) {
          const m = setTimeout(() => this._handleUnresponsiveCreateProcess(), Yr.CreateProcessTimeout),
            f = await this._proxy.createProcess(e, t, n, r, s, i, a, o, l, d, u);
          return clearTimeout(m), f;
        }
        updateTitle(e, t, n) {
          return this._proxy.updateTitle(e, t, n);
        }
        updateIcon(e, t, n, r) {
          return this._proxy.updateIcon(e, t, n, r);
        }
        attachToProcess(e) {
          return this._proxy.attachToProcess(e);
        }
        detachFromProcess(e, t) {
          return this._proxy.detachFromProcess(e, t);
        }
        shutdownAll() {
          return this._proxy.shutdownAll();
        }
        shutdownAllForWorkspace(e) {
          return this._proxy.shutdownAllForWorkspace(e);
        }
        listProcesses() {
          return this._proxy.listProcesses();
        }
        async getPerformanceMarks() {
          return this._optionalProxy?.getPerformanceMarks() ?? [];
        }
        async reduceConnectionGraceTime() {
          return this._optionalProxy?.reduceConnectionGraceTime();
        }
        start(e) {
          return this._proxy.start(e);
        }
        shutdown(e, t) {
          return this._proxy.shutdown(e, t);
        }
        input(e, t) {
          return this._proxy.input(e, t);
        }
        sendSignal(e, t) {
          return this._proxy.sendSignal(e, t);
        }
        processBinary(e, t) {
          return this._proxy.processBinary(e, t);
        }
        resize(e, t, n) {
          return this._proxy.resize(e, t, n);
        }
        clearBuffer(e) {
          return this._proxy.clearBuffer(e);
        }
        acknowledgeDataEvent(e, t) {
          return this._proxy.acknowledgeDataEvent(e, t);
        }
        setUnicodeVersion(e, t) {
          return this._proxy.setUnicodeVersion(e, t);
        }
        getInitialCwd(e) {
          return this._proxy.getInitialCwd(e);
        }
        getCwd(e) {
          return this._proxy.getCwd(e);
        }
        async getLatency() {
          const e = new Ri(),
            t = await this._proxy.getLatency();
          return e.stop(), [{
            label: "ptyhostservice<->ptyhost",
            latency: e.elapsed()
          }, ...t];
        }
        orphanQuestionReply(e) {
          return this._proxy.orphanQuestionReply(e);
        }
        installAutoReply(e, t) {
          return this._proxy.installAutoReply(e, t);
        }
        uninstallAllAutoReplies() {
          return this._proxy.uninstallAllAutoReplies();
        }
        getDefaultSystemShell(e) {
          return this._optionalProxy?.getDefaultSystemShell(e) ?? B$(e ?? ds, process.env);
        }
        async getProfiles(e, t, n, r = !1) {
          const s = await this._resolveShellEnv();
          return Kit(t, n, r, this._configurationService, s, void 0, this._logService, this._resolveVariables.bind(this, e));
        }
        async getEnvironment() {
          return this.__proxy ? this._proxy.getEnvironment() : {
            ...process.env
          };
        }
        getWslPath(e, t) {
          return this._proxy.getWslPath(e, t);
        }
        getRevivedPtyNewId(e, t) {
          return this._proxy.getRevivedPtyNewId(e, t);
        }
        setTerminalLayoutInfo(e) {
          return this._proxy.setTerminalLayoutInfo(e);
        }
        async getTerminalLayoutInfo(e) {
          return this._optionalProxy?.getTerminalLayoutInfo(e);
        }
        async requestDetachInstance(e, t) {
          return this._proxy.requestDetachInstance(e, t);
        }
        async acceptDetachInstanceReply(e, t) {
          return this._proxy.acceptDetachInstanceReply(e, t);
        }
        async freePortKillProcess(e) {
          if (!this._proxy.freePortKillProcess) throw new Error("freePortKillProcess does not exist on the pty proxy");
          return this._proxy.freePortKillProcess(e);
        }
        async serializeTerminalState(e) {
          return this._proxy.serializeTerminalState(e);
        }
        async reviveTerminalProcesses(e, t, n) {
          return this._proxy.reviveTerminalProcesses(e, t, n);
        }
        async refreshProperty(e, t) {
          return this._proxy.refreshProperty(e, t);
        }
        async updateProperty(e, t, n) {
          return this._proxy.updateProperty(e, t, n);
        }
        async restartPtyHost() {
          this._disposePtyHost(), this._isResponsive = !0, this._startPtyHost();
        }
        _disposePtyHost() {
          this._clearHeartbeatTimeouts(), this._optionalProxy?.shutdownAll().catch(() => {}), this.__connection = void 0, this.__proxy = void 0, this._ptyHostStore.clear();
        }
        _handleHeartbeat(e) {
          this._clearHeartbeatTimeouts(), this._heartbeatFirstTimeout = setTimeout(() => this._handleHeartbeatFirstTimeout(), e ? Yr.ConnectingBeatInterval : Yr.BeatInterval * Yr.FirstWaitMultiplier), this._isResponsive || (this._isResponsive = !0, this._onPtyHostResponsive.fire());
        }
        _handleHeartbeatFirstTimeout() {
          this._logService.warn(`No ptyHost heartbeat after ${Yr.BeatInterval * Yr.FirstWaitMultiplier / 1e3} seconds`), this._heartbeatFirstTimeout = void 0, this._heartbeatSecondTimeout = setTimeout(() => this._handleHeartbeatSecondTimeout(), Yr.BeatInterval * Yr.SecondWaitMultiplier);
        }
        _handleHeartbeatSecondTimeout() {
          this._logService.error(`No ptyHost heartbeat after ${(Yr.BeatInterval * Yr.FirstWaitMultiplier + Yr.BeatInterval * Yr.FirstWaitMultiplier) / 1e3} seconds`), this._heartbeatSecondTimeout = void 0, this._isResponsive && (this._isResponsive = !1, this._onPtyHostUnresponsive.fire());
        }
        _handleUnresponsiveCreateProcess() {
          this._clearHeartbeatTimeouts(), this._logService.error(`No ptyHost response to createProcess after ${Yr.CreateProcessTimeout / 1e3} seconds`), this._isResponsive && (this._isResponsive = !1, this._onPtyHostUnresponsive.fire());
        }
        _clearHeartbeatTimeouts() {
          this._heartbeatFirstTimeout && (clearTimeout(this._heartbeatFirstTimeout), this._heartbeatFirstTimeout = void 0), this._heartbeatSecondTimeout && (clearTimeout(this._heartbeatSecondTimeout), this._heartbeatSecondTimeout = void 0);
        }
        _resolveVariables(e, t) {
          return this._resolveVariablesRequestStore.createRequest({
            workspaceId: e,
            originalText: t
          });
        }
        async acceptPtyHostResolvedVariables(e, t) {
          this._resolveVariablesRequestStore.acceptReply(e, t);
        }
      }, TE = W([w(1, lt), w(2, Z), w(3, fd)], TE);
    }
  });
function sat(e) {
  return {
    hostId: e.hostId,
    processTitle: e.processTitle,
    entryPoint: e.entryPoint,
    env: e.env,
    idleTimeoutMs: e.idleTimeoutMs ?? 3e4,
    maxRestarts: e.maxRestarts ?? 5,
    placement: e.placement
  };
}
var Ike,
  Ake = g({
    "utilityHost.js"() {
      "use strict";

      p(), ne(), Ike = Q("utilityHostService");
    }
  }),
  Mke,
  Pke,
  iat = g({
    "utilityHostService.js"() {
      "use strict";

      p(), le(), j(), Ake(), Mke = class extends Y {
        constructor(e, t) {
          super(), this._logService = e, this._createController = t, this._hosts = new Map();
        }
        register(e) {
          if (this._hosts.has(e.hostId)) return;
          const t = sat(e),
            n = this._register(new Pke(t, this._logService, this._createController));
          this._hosts.set(t.hostId, n);
        }
        getConnection(e) {
          return this._require(e).getConnection();
        }
        isRunning(e) {
          return this._hosts.get(e)?.isRunning ?? !1;
        }
        shutdown(e) {
          this._hosts.get(e)?.shutdown();
        }
        getController(e) {
          return this._require(e).controller;
        }
        _require(e) {
          const t = this._hosts.get(e);
          if (!t) throw new Error(`No utility host registered with id '${e}'`);
          return t;
        }
      }, Pke = class extends Y {
        constructor(e, t, n) {
          super(), this._descriptor = e, this._logService = t, this._idleStore = this._register(new Te()), this._clientCount = 0, this._leaseCount = 0, this._controller = this._register(n(e, t)), this._register(this._controller.onDidWindowConnect(() => this._onClientConnected())), this._register(this._controller.onDidWindowDisconnect(() => this._onClientDisconnected()));
        }
        get controller() {
          return this._controller;
        }
        get isRunning() {
          return this._controller.isRunning;
        }
        getConnection() {
          const e = this._controller.ensureStarted();
          return this._leaseCount++, this._cancelIdleShutdown(), Object.assign(ge(() => {
            e.store.dispose(), this._leaseCount = Math.max(0, this._leaseCount - 1), this._store.isDisposed || this._scheduleIdleShutdown();
          }), {
            connection: e
          });
        }
        shutdown() {
          this._cancelIdleShutdown(), this._controller.shutdown();
        }
        _onClientConnected() {
          this._clientCount++, this._cancelIdleShutdown();
        }
        _onClientDisconnected() {
          this._clientCount = Math.max(0, this._clientCount - 1), this._scheduleIdleShutdown();
        }
        _scheduleIdleShutdown() {
          this._clientCount > 0 || this._leaseCount > 0 || this._descriptor.idleTimeoutMs <= 0 || (this._cancelIdleShutdown(), this._idleStore.add(Wn(() => {
            this._clientCount === 0 && this._leaseCount === 0 && this._controller.isRunning && (this._logService.info(`[UtilityHost:${this._descriptor.hostId}] idle for ${this._descriptor.idleTimeoutMs}ms with no clients, shutting down`), this._controller.shutdown());
          }, this._descriptor.idleTimeoutMs)));
        }
        _cancelIdleShutdown() {
          this._idleStore.clear();
        }
      };
    }
  });
function aat(e) {
  return {
    request: `vscode:createUtilityHostMessageChannel-${e}`,
    response: `vscode:createUtilityHostMessageChannelResult-${e}`
  };
}
var oat = g({
    "utilityHostIpc.js"() {
      "use strict";

      p();
    }
  }),
  Nke,
  cat = g({
    "electronUtilityHostController.js"() {
      "use strict";

      p(), le(), re(), j(), gr(), Hi(), oat(), Nke = class extends Y {
        constructor(e, t, n) {
          super(), this._descriptor = e, this._logService = t, this._lifecycleMainService = n, this._restartCount = 0, this._cooldownUntil = 0, this._intentionalShutdown = !1, this._processStore = this._register(new Te()), this._connections = new Set(), this._onDidWindowConnect = this._register(new N()), this.onDidWindowConnect = this._onDidWindowConnect.event, this._onDidWindowDisconnect = this._register(new N()), this.onDidWindowDisconnect = this._onDidWindowDisconnect.event;
          const r = aat(e.hostId);
          this._requestChannel = r.request, this._responseChannel = r.response;
          const s = (i, a) => this._onWindowConnection(i, a);
          ke.on(this._requestChannel, s), this._register(ge(() => ke.removeListener(this._requestChannel, s))), this._register(this._lifecycleMainService.onWillShutdown(() => this.shutdown()));
        }
        get isRunning() {
          return this._utilityProcess !== void 0;
        }
        ensureStarted() {
          return this._ensureProcess(), this._openControlConnection();
        }
        shutdown() {
          this._intentionalShutdown = !0, this._restartCount = 0, this._cooldownUntil = 0, this._teardownConnections({
            code: 0,
            signal: "killed"
          }), this._utilityProcess?.kill(), this._utilityProcess = void 0, this._processStore.clear();
        }
        dispose() {
          this.shutdown(), super.dispose();
        }
        _ensureProcess(e = !1) {
          if (this._utilityProcess) return;
          if (Date.now() < this._cooldownUntil) throw new Error(`[UtilityHost:${this._descriptor.hostId}] restart budget exhausted; cooling down until ${new Date(this._cooldownUntil).toISOString()}`);
          this._processStore.clear(), this._intentionalShutdown = !1, e || (this._restartCount = 0);
          const t = this._utilityProcess = this._processStore.add(new cr(this._logService, this._lifecycleMainService));
          t.start({
            type: this._descriptor.hostId,
            processTitle: this._descriptor.processTitle,
            entryPoint: this._descriptor.entryPoint,
            env: this._descriptor.env
          });
          const n = r => {
            this._utilityProcess === t && this._onUnexpectedOrCleanExit(r);
          };
          this._processStore.add(t.onExit(r => n({
            code: r.code,
            signal: r.signal
          }))), this._processStore.add(t.onCrash(r => n({
            code: r.code,
            signal: "unknown"
          }))), Wn(() => {
            this._restartCount > 0 && (this._logService.info(`[UtilityHost:${this._descriptor.hostId}] healthy for 60000ms, resetting restart budget`), this._restartCount = 0);
          }, 6e4, this._processStore), this._logService.info(`[UtilityHost:${this._descriptor.hostId}] started`);
        }
        _onUnexpectedOrCleanExit(e) {
          if (this._logService.info(`[UtilityHost:${this._descriptor.hostId}] process exited with code ${e.code}`), this._utilityProcess = void 0, this._teardownConnections(e), this._intentionalShutdown) {
            this._processStore.clear();
            return;
          }
          if (this._restartCount >= this._descriptor.maxRestarts) {
            this._cooldownUntil = Date.now() + 6e4, this._logService.info(`[UtilityHost:${this._descriptor.hostId}] restart budget exhausted; cooling down for 60000ms`), this._processStore.clear();
            return;
          }
          this._restartCount++, this._logService.info(`[UtilityHost:${this._descriptor.hostId}] restarting (attempt ${this._restartCount}/${this._descriptor.maxRestarts})`), this._ensureProcess(!0);
        }
        _onWindowConnection(e, t) {
          try {
            this._ensureProcess();
          } catch (r) {
            this._logService.error(`[UtilityHost:${this._descriptor.hostId}] failed to start for window port request`, r), e.sender.isDestroyed() || e.sender.postMessage(this._responseChannel, t);
            return;
          }
          const n = this._utilityProcess.connect();
          if (e.sender.isDestroyed()) {
            n.close();
            return;
          }
          e.sender.postMessage(this._responseChannel, t, [n]), this._onDidWindowConnect.fire(), e.sender.once("destroyed", () => this._onDidWindowDisconnect.fire());
        }
        _openControlConnection() {
          const e = new Te(),
            t = e.add(new N()),
            n = e.add(new N()),
            r = this._utilityProcess.connect();
          r.on("message", i => t.fire(i.data)), r.start(), e.add(ge(() => r.close()));
          const s = {
            onDidProcessExit: n,
            store: e
          };
          return this._connections.add(s), e.add(ge(() => this._connections.delete(s))), {
            send: i => r.postMessage(i),
            onMessage: t.event,
            onDidProcessExit: n.event,
            store: e
          };
        }
        _teardownConnections(e) {
          const t = [...this._connections];
          this._connections.clear();
          for (const n of t) n.onDidProcessExit.fire(e), n.store.dispose();
        }
      };
    }
  }),
  kE,
  lat = g({
    "utilityHostService.js"() {
      "use strict";

      p(), Vt(), te(), iat(), cat(), Ake(), kE = class extends Mke {
        constructor(e, t) {
          super(e, (n, r) => new Nke(n, r, t));
        }
      }, kE = W([w(0, Z), w(1, ft)], kE);
    }
  }),
  Dke,
  dat = g({
    "allDescriptors.js"() {
      "use strict";

      p(), Dke = [];
    }
  }),
  E9,
  Oke,
  Lke,
  uat = g({
    "electronRemoteResources.js"() {
      "use strict";

      p(), E9 = "request", Oke = "remoteResourceHandler", Lke = class {
        async routeCall(e, t, n) {
          if (t !== E9) throw new Error(`Call not found: ${t}`);
          const r = n[0];
          if (r?.authority) {
            const s = e.connections.find(i => i.ctx === r.authority);
            if (s) return s;
          }
          throw new Error("Caller not found");
        }
        routeEvent(e, t) {
          throw new Error(`Event not found: ${t}`);
        }
      };
    }
  });
import { BrowserWindow as mat } from "electron";
var SE,
  pat = g({
    "auxiliaryWindow.js"() {
      "use strict";

      p(), oe(), ot(), ze(), Vt(), te(), Cr(), Fi(), ATe(), SE = class extends n9 {
        constructor(e, t, n, r, s, i) {
          super(r, s, t, n), this._webContents = e, this.lifecycleMainService = i, this.parentId = -1, this.stateApplied = !1, this.id = this.webContents.id, this.tryClaimWindow();
        }
        get win() {
          return super.win || this.tryClaimWindow(), super.win;
        }
        get webContents() {
          return this._webContents;
        }
        tryClaimWindow(e) {
          if (!(this._store.isDisposed || this.webContents.isDestroyed()) && (this.doTryClaimWindow(e), e && !this.stateApplied)) {
            this.stateApplied = !0;
            const t = e.glassDeferShow === !0;
            this.applyState({
              x: e.x,
              y: e.y,
              width: e.width,
              height: e.height,
              mode: e.show === !1 && !t ? 0 : 1
            }, {
              hideBecauseShadowWindow: !1
            });
          }
        }
        doTryClaimWindow(e) {
          if (this._win) return;
          const t = mat.fromWebContents(this.webContents);
          if (t) {
            this.logService.trace("[aux window] Claimed browser window instance"), this.setWin(t, e), t.setMenu(null), (ee || Be) && Ec(this.configurationService, e?.titleBarStyle === "hidden" ? "custom" : void 0) && t.setAutoHideMenuBar(!0);
            const n = e?.supplemental === !0,
              r = e?.glassDeferShow === !0;
            n ? !t.isVisible() && !r && t.show() : this.lifecycleMainService.registerAuxWindow(this);
          }
        }
        matches(e) {
          return this.webContents.id === e.id;
        }
      }, SE = W([w(1, je), w(2, Z), w(3, lt), w(4, _r), w(5, ft)], SE);
    }
  });
import { BrowserWindow as hat, app as gat } from "electron";
var yE,
  fat = g({
    "auxiliaryWindowsMainService.js"() {
      "use strict";

      p(), re(), j(), $e(), gr(), pat(), ne(), te(), Np(), gt(), yE = class extends Y {
        constructor(e, t) {
          super(), this.instantiationService = e, this.logService = t, this._onDidMaximizeWindow = this._register(new N()), this.onDidMaximizeWindow = this._onDidMaximizeWindow.event, this._onDidUnmaximizeWindow = this._register(new N()), this.onDidUnmaximizeWindow = this._onDidUnmaximizeWindow.event, this._onDidChangeFullScreen = this._register(new N()), this.onDidChangeFullScreen = this._onDidChangeFullScreen.event, this._onDidTriggerSystemContextMenu = this._register(new N()), this.onDidTriggerSystemContextMenu = this._onDidTriggerSystemContextMenu.event, this.windows = new Map(), this.registerListeners();
        }
        revealAboutWindow(e) {
          const t = this.trackedAboutWindow();
          return t ? (e && this.fitAboutWindowToContent(t, e), t.isMinimized() && t.restore(), t.show(), t.focus(), !0) : !1;
        }
        fitAboutWindow(e) {
          const t = this.trackedAboutWindow();
          return t ? (this.fitAboutWindowToContent(t, e), !0) : !1;
        }
        updateAboutWindowControls(e) {
          const t = this.trackedAboutWindow();
          if (!t || !t.setTitleBarOverlay) return !1;
          try {
            t.setTitleBarOverlay({
              color: e.backgroundColor,
              symbolColor: e.symbolColor
            });
          } catch (n) {
            return this.logService.trace("[aux window] About window has no title bar overlay to colour", n), !1;
          }
          return !0;
        }
        trackedAboutWindow() {
          const e = this.aboutBrowserWindow;
          if (!e || e.isDestroyed()) {
            this.aboutBrowserWindow = void 0;
            return;
          }
          return e;
        }
        fitAboutWindowToContent(e, t) {
          const n = e.getBounds(),
            r = n.x + n.width / 2,
            s = n.y + n.height / 2;
          e.setResizable(!0), e.setMinimumSize(0, 0), e.setMaximumSize(0, 0), e.setContentSize(Math.round(t.width), Math.round(t.height));
          const i = e.getBounds();
          e.setBounds({
            x: Math.round(r - i.width / 2),
            y: Math.round(s - i.height / 2),
            width: i.width,
            height: i.height
          });
          const [a, o] = e.getSize();
          e.setResizable(!1), e.setMaximizable(!1), e.setMinimumSize(a, o), e.setMaximumSize(a, o);
        }
        trackAboutBrowserWindow(e) {
          this.aboutBrowserWindow && this.aboutBrowserWindow !== e && !this.aboutBrowserWindow.isDestroyed() && this.aboutBrowserWindow.close(), this.aboutBrowserWindow = e, e.once("closed", () => {
            this.aboutBrowserWindow === e && (this.aboutBrowserWindow = void 0);
          });
        }
        registerListeners() {
          gat.on("browser-window-created", (e, t) => {
            const n = this.getWindowByWebContents(t.webContents);
            if (n) this.logService.trace('[aux window] app.on("browser-window-created"): Trying to claim auxiliary window'), n.tryClaimWindow();else {
              const r = new Te();
              r.add(O.fromNodeEventEmitter(t.webContents, "did-create-window", (s, i) => ({
                browserWindow: s,
                details: i
              }))(({
                browserWindow: s,
                details: i
              }) => {
                const a = this.getWindowByWebContents(s.webContents);
                a && (this.logService.trace('[aux window] window.on("did-create-window"): Trying to claim auxiliary window'), a.tryClaimWindow(i.options), i.options?.supplemental === !0 && this.trackAboutBrowserWindow(s));
              })), r.add(O.fromNodeEventEmitter(t, "closed")(() => r.dispose()));
            }
          }), ke.handle("vscode:registerAuxiliaryWindow", async (e, t) => {
            const n = this.getWindowByWebContents(e.sender);
            return n && (this.logService.trace("[aux window] vscode:registerAuxiliaryWindow: Registering auxiliary window to main window"), n.parentId = t), e.sender.id;
          });
        }
        createWindow(e, t) {
          const {
              state: n,
              overrides: r
            } = this.computeWindowStateAndOverrides(e),
            s = this.instantiationService.invokeFunction(Tk, n, r, {
              preload: Yt.asFileUri("vs/base/parts/sandbox/electron-sandbox/preload-aux.js").fsPath
            });
          return r.supplemental === !0 && (s.supplemental = !0), s;
        }
        computeWindowStateAndOverrides(e) {
          const t = {},
            n = {
              hideBecauseShadowWindow: !1
            },
            r = e.features.split(",");
          for (const i of r) {
            const [a, o] = i.split("=");
            switch (a) {
              case "width":
                t.width = parseInt(o, 10);
                break;
              case "height":
                t.height = parseInt(o, 10);
                break;
              case "left":
                t.x = parseInt(o, 10);
                break;
              case "top":
                t.y = parseInt(o, 10);
                break;
              case "window-maximized":
                t.mode = 0;
                break;
              case "window-fullscreen":
                t.mode = 3;
                break;
              case "window-disable-fullscreen":
                n.disableFullscreen = !0;
                break;
              case "window-native-titlebar":
                n.forceNativeTitlebar = !0;
                break;
              case "window-glass-vibrancy":
                n.glassVibrancy = !0;
                break;
              case "window-supplemental":
                n.supplemental = !0;
                break;
            }
          }
          const s = kk.validateWindowState(this.logService, t) ?? eW();
          return this.logService.trace("[aux window] using window state", s), {
            state: s,
            overrides: n
          };
        }
        registerWindow(e) {
          const t = new Te(),
            n = this.instantiationService.createInstance(SE, e);
          this.windows.set(n.id, n), t.add(ge(() => this.windows.delete(n.id))), t.add(n.onDidMaximize(() => this._onDidMaximizeWindow.fire(n))), t.add(n.onDidUnmaximize(() => this._onDidUnmaximizeWindow.fire(n))), t.add(n.onDidEnterFullScreen(() => this._onDidChangeFullScreen.fire({
            window: n,
            fullscreen: !0
          }))), t.add(n.onDidLeaveFullScreen(() => this._onDidChangeFullScreen.fire({
            window: n,
            fullscreen: !1
          }))), t.add(n.onDidTriggerSystemContextMenu(({
            x: r,
            y: s
          }) => this._onDidTriggerSystemContextMenu.fire({
            window: n,
            x: r,
            y: s
          }))), O.once(n.onDidClose)(() => t.dispose());
        }
        getWindowByWebContents(e) {
          const t = this.windows.get(e.id);
          return t?.matches(e) ? t : void 0;
        }
        getFocusedWindow() {
          const e = hat.getFocusedWindow();
          if (e) return this.getWindowByWebContents(e.webContents);
        }
        getLastActiveWindow() {
          return LC(Array.from(this.windows.values()));
        }
        getWindows() {
          return Array.from(this.windows.values());
        }
      }, yE = W([w(0, oi), w(1, Z)], yE);
    }
  });
import { promises as Uke } from "fs";
async function _at(e, t) {
  const n = Date.now() - t;
  let r;
  try {
    r = await Uke.readdir(e);
  } catch {
    return [];
  }
  const s = [];
  for (const o of r) {
    const l = L(e, o);
    let d;
    try {
      d = await Uke.lstat(l);
    } catch {
      continue;
    }
    d.isSymbolicLink() || !d.isDirectory() || s.push({
      path: l,
      startMs: d.birthtimeMs || d.mtimeMs
    });
  }
  const i = [];
  let a;
  for (const o of s) o.startMs >= n ? i.push(o.path) : (!a || o.startMs > a.startMs) && (a = o);
  return a && i.push(a.path), i;
}
var vat = g({
  "recentSubdirs.js"() {
    "use strict";

    p(), be();
  }
});
function Tat(e, t) {
  return {
    ...e,
    data: {
      ...e.data,
      source_process: t
    }
  };
}
var kat = g({
  "breadcrumbProvenance.js"() {
    "use strict";

    p();
  }
});
function xke(e) {
  const t = e.contexts?.electron;
  if (!(t == null || typeof t != "object")) return t;
}
function Sat(e) {
  if (e.level !== "fatal" || e.tags?.["event.environment"] !== "native") return;
  const n = xke(e)?.details;
  if (n == null || typeof n != "object") return;
  const r = n;
  if (typeof r.type == "string") return `child-process-gone:${String(r.name)}:${String(r.exitCode)}:${String(r.reason)}`;
}
function yat(e) {
  const t = xke(e);
  return t === void 0 ? !1 : Object.keys(t).some(n => n.startsWith("crashpad."));
}
function wat(e, t, n, r) {
  const s = Sat(e);
  if (s === void 0) return !1;
  const i = t.peek(s),
    a = i === void 0 || r - i >= n;
  return a && t.set(s, r), yat(e) ? !1 : !a;
}
var Eat = g({
    "childProcessCrashDedupe.js"() {
      "use strict";

      p();
    }
  }),
  Fke,
  bat = g({
    "crashReportingRendererTagStore.js"() {
      "use strict";

      p(), mr(), Fke = class {
        constructor() {
          this._tagsByWindowId = new Map(), this._workbenchWindowToRendererPid = new tF();
        }
        register(e, t, n) {
          const r = Object.keys(t).length > 0;
          if (!(!r && n === void 0)) {
            if (r) {
              const s = {
                ...(this._tagsByWindowId.get(e) ?? {}),
                ...t
              };
              this._tagsByWindowId.set(e, s);
            }
            n !== void 0 && (this._workbenchWindowToRendererPid.delete(e), this._workbenchWindowToRendererPid.set(e, n));
          }
        }
        unregister(e, t) {
          const n = this._tagsByWindowId.get(e);
          if (n === void 0) return;
          const r = {
            ...n
          };
          for (const s of t) delete r[s];
          this._tagsByWindowId.set(e, r);
        }
        removeWindow(e) {
          this._workbenchWindowToRendererPid.delete(e), this._tagsByWindowId.delete(e);
        }
        reconcileWithOpenWorkbenchWindows(e) {
          const t = new Set();
          for (const n of this._tagsByWindowId.keys()) t.add(n);
          for (const n of this._workbenchWindowToRendererPid.keys()) t.add(n);
          for (const n of t) e.has(n) || this.removeWindow(n);
        }
        getTagsForWorkbenchWindow(e) {
          const t = this._tagsByWindowId.get(e);
          if (!(t === void 0 || Object.keys(t).length === 0)) return {
            ...t
          };
        }
        getTagsForRendererOsPid(e) {
          const t = this._workbenchWindowToRendererPid.getKey(e);
          if (t !== void 0) return this.getTagsForWorkbenchWindow(t);
        }
      };
    }
  });
function Rat(e) {
  if (e == null || typeof e != "object") return;
  const t = e;
  for (const n of Wke) {
    const r = t[n],
      s = typeof r == "number" ? r : typeof r == "string" ? parseInt(r, 10) : NaN;
    if (Number.isFinite(s) && s > 0) return Math.trunc(s);
  }
}
var Wke,
  Cat = g({
    "rendererCrashContext.js"() {
      "use strict";

      p(), Wke = ["crashpad.process_id", "crashpad.pid", "process_id", "pid", "renderer_pid", "renderer-main.pid"];
    }
  }),
  Bke,
  Gke,
  Iat = g({
    "automaticDebuggingDataUploadGate.js"() {
      "use strict";

      p(), Bke = 300 * 1e3, Gke = class {
        setUploadUrl(e, t) {
          if (!this.allowsAutomaticDebuggingData()) return "privacyModeNotKnownOff";
          const n = Number(e.searchParams.get("X-Amz-Expires"));
          return !Number.isInteger(n) || n <= 0 ? "noLifetime" : (this._entry = {
            url: e.toString(),
            expiresAtMs: t + n * 1e3
          }, "stored");
        }
        clearUploadUrl() {
          this._entry = void 0;
        }
        setPrivacyModeEnabled(e) {
          this._isPrivacyModeEnabled = e, this._dropUrlUnlessAllowed();
        }
        setLegacyPrivacyMode(e) {
          this._isLegacyPrivacyMode = e, this._dropUrlUnlessAllowed();
        }
        allowsAutomaticDebuggingData() {
          return this._isPrivacyModeEnabled === !1 && this._isLegacyPrivacyMode === !1;
        }
        _dropUrlUnlessAllowed() {
          this.allowsAutomaticDebuggingData() || (this._entry = void 0);
        }
        uploadUrl(e) {
          return !this.allowsAutomaticDebuggingData() || this._entry === void 0 || e >= this._entry.expiresAtMs - Bke ? null : this._entry.url;
        }
      };
    }
  });
import b9 from "fs";
import Vke from "path";