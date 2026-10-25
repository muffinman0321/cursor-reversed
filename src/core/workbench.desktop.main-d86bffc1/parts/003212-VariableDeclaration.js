var enw = 60 * 1e3,
  tnw = 30 * 1e3,
  VBa = 300 * 1e3,
  nnw = class {
    constructor(e, t) {
      this._logDeadlineExtended = t, this._store = new We(), this._timer = this._store.add(new IE()), this._budgetRemainingMs = VBa, this._store.add(e(n => {
        this._processExit = n, this._failActivePhaseForProcessExit(n);
      }));
    }
    dispose() {
      this.endPhase(), this._store.dispose();
    }
    beginPhase(e, t) {
      if (this._store.isDisposed) return;
      this.endPhase(), this._activePhase = {
        description: e,
        fail: t
      };
      const n = this._processExit;
      if (n) {
        this._failActivePhaseForProcessExit(n);
        return;
      }
      this._armTimer(Math.min(enw, this._budgetRemainingMs));
    }
    endPhase() {
      this._timer.cancel(), this._activePhase = void 0;
    }
    _armTimer(e) {
      this._timer.cancelAndSet(() => this._onTimer(e), e);
    }
    _onTimer(e) {
      const t = this._activePhase;
      if (!t) return;
      this._budgetRemainingMs -= e;
      const n = Math.round((VBa - this._budgetRemainingMs) / 1e3);
      if (this._budgetRemainingMs <= 0) {
        this._failActivePhase(i => `The local extension host took longer than ${n}s to ${i}.`);
        return;
      }
      this._logDeadlineExtended(`The local extension host did not ${t.description} within ${n}s, but its process is still running. Waiting up to ${Math.round(VBa / 1e3)}s in total before giving up.`), this._armTimer(Math.min(tnw, this._budgetRemainingMs));
    }
    _failActivePhaseForProcessExit(e) {
      this._failActivePhase(t => `The local extension host process exited (code: ${e.code}, signal: ${e.signal}) before it could ${t}.`);
    }
    _failActivePhase(e) {
      const t = this._activePhase;
      t && (this.endPhase(), t.fail(e(t.description)));
    }
  },
  inw = class {
    constructor(e, t) {
      this._extensionHostStarter = t, this._id = e;
    }
    get onStdout() {
      return this._extensionHostStarter.onDynamicStdout(this._id);
    }
    get onStderr() {
      return this._extensionHostStarter.onDynamicStderr(this._id);
    }
    get onMessage() {
      return this._extensionHostStarter.onDynamicMessage(this._id);
    }
    get onExit() {
      return this._extensionHostStarter.onDynamicExit(this._id);
    }
    get onCrash() {
      return this._extensionHostStarter.onDynamicCrash(this._id);
    }
    start(e) {
      return this._extensionHostStarter.start(this._id, e);
    }
    enableInspectPort() {
      return this._extensionHostStarter.enableInspectPort(this._id);
    }
    kill() {
      return this._extensionHostStarter.kill(this._id);
    }
  },
  xti = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L) {
      this.runningLocation = e, this.startup = t, this._initDataProvider = n, this.role = i, this.layoutTag = r, this._contextService = s, this._notificationService = o, this._nativeHostService = a, this._lifecycleService = c, this._environmentService = l, this._userDataProfilesService = u, this._telemetryService = h, this._logService = p, this._loggerService = g, this._labelService = f, this._extensionHostDebugService = v, this._hostService = b, this._productService = y, this._shellEnvironmentService = w, this._extensionHostStarter = E, this._configurationService = x, this._fileService = A, this._clipboardService = M, this._cursorAgentHostEnablementService = D, this._privateInferenceEnablementService = L, this.pid = null, this.remoteAuthority = null, this.extensions = null, this._onExit = new be(), this.onExit = this._onExit.event, this._pendingExitReport = new on(), this._didReportProcessExit = !1, this._onDidSetInspectPort = new be(), this._inspectListenerReady = new $p(), this._toDispose = new We();
      const O = tJt(this._environmentService);
      this._isExtensionDevHost = O.isExtensionDevHost, this._isExtensionDevDebug = O.isExtensionDevDebug, this._isExtensionDevDebugBrk = O.isExtensionDevDebugBrk, this._isExtensionDevTestFromCli = O.isExtensionDevTestFromCli, this._extensionHostRoleForLogs = this.role !== void 0 ? dL(this.role) : "unknown", this._terminating = !1, this._inspectListener = null, this._extensionHostProcess = null, this._messageProtocol = null, this._toDispose.add(this._onExit), this._toDispose.add(this._pendingExitReport), this._toDispose.add(this._onDidSetInspectPort), this._toDispose.add(this._lifecycleService.onWillShutdown(F => this._onWillShutdown(F))), this._toDispose.add(this._extensionHostDebugService.onClose(F => {
        this._isExtensionDevHost && this._environmentService.debugExtensionHost.debugId === F.sessionId && this._nativeHostService.closeWindow();
      })), this._toDispose.add(this._extensionHostDebugService.onReload(F => {
        this._isExtensionDevHost && this._environmentService.debugExtensionHost.debugId === F.sessionId && this._hostService.reload();
      }));
    }
    dispose() {
      this._terminating || (this._terminating = !0, this._messageProtocol = null, this._toDispose.dispose());
    }
    start() {
      if (this._terminating) throw new Ml();
      return this._messageProtocol || (this._messageProtocol = this._start()), this._messageProtocol;
    }
    async _start() {
      const e = this._toDispose.add(new on()),
        [t, n, i] = await Promise.all([this._extensionHostStarter.createExtensionHost(), this._tryFindDebugPort(), this._shellEnvironmentService.getShellEnv()]),
        {
          port: r,
          enableInspect: s
        } = n;
      this._extensionHostProcess = new inw(t.id, this._extensionHostStarter);
      const o = this._toDispose.add(new nnw(this._extensionHostProcess.onExit, b => this._logService.warn(`[LocalProcessExtensionHost]: ${b}`))),
        a = $3(i, {
          VSCODE_ESM_ENTRYPOINT: "vs/workbench/api/node/extensionHostProcess",
          VSCODE_HANDLES_UNCAUGHT_ERRORS: !0
        });
      this._environmentService.debugExtensionHost.env && $3(a, this._environmentService.debugExtensionHost.env), cz_(a), this._isExtensionDevHost && delete a.VSCODE_CODE_CACHE_PATH, this.role !== void 0 && (a.CURSOR_EXTENSION_HOST_ROLE = dL(this.role));
      const c = this._contextService.getWorkspace();
      a.CURSOR_WORKSPACE_LABEL = Qtw(this.layoutTag, c.folders[0]?.name), a.CURSOR_LAYOUT = this.layoutTag;
      const l = {
          responseWindowId: this._nativeHostService.windowId,
          responseChannel: "vscode:startExtensionHostMessagePortResult",
          responseNonce: zn(),
          env: a,
          detached: !!Ho,
          execArgv: void 0,
          silent: !0
        },
        u = "127.0.0.1";
      r !== 0 ? l.execArgv = ["--nolazy", (this._isExtensionDevDebugBrk ? "--inspect-brk=" : "--inspect=") + `${u}:${r}`] : s ? l.execArgv = ["--nolazy", (this._isExtensionDevDebugBrk ? "--inspect-brk=" : "--inspect=") + `${u}:0`] : l.execArgv = ["--inspect-port=0"], this._environmentService.extensionTestsLocationURI && l.execArgv.unshift("--expose-gc"), this._environmentService.args["prof-v8-extensions"] && l.execArgv.unshift("--prof"), l.execArgv.unshift("--dns-result-order=ipv4first", "--experimental-network-inspection");
      const h = this._handleProcessOutputStream(this._extensionHostProcess.onStdout, this._toDispose),
        p = this._handleProcessOutputStream(this._extensionHostProcess.onStderr, this._toDispose),
        g = It.any(It.map(h.event, b => ({
          data: `%c${b}`,
          format: [""]
        })), It.map(p.event, b => ({
          data: `%c${b}`,
          format: ["color: red"]
        }))),
        f = It.debounce(g, (b, y) => b ? {
          data: b.data + y.data,
          format: [...b.format, ...y.format]
        } : {
          data: y.data,
          format: y.format
        }, 100);
      this._toDispose.add(f(b => {
        const y = b.data && b.data.match(/ws:\/\/([^\s]+):(\d+)\/([^\s]+)/);
        if (y) {
          const [, w, E, x] = y,
            A = `devtools://devtools/bundled/inspector.html?experiments=true&v8only=true&ws=${w}:${E}/${x}`;
          !this._environmentService.isBuilt && !this._isExtensionDevTestFromCli && console.log(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cdebugger inspector at ${A}`, "color: blue", "color:"), (!this._inspectListener || !this._inspectListener.devtoolsUrl) && (this._inspectListener = {
            host: w,
            port: Number(E),
            devtoolsUrl: A
          }, this._onDidSetInspectPort.fire());
        } else this._isExtensionDevTestFromCli || (console.group("Extension Host"), console.log(b.data, ...b.format), console.groupEnd());
      })), this._toDispose.add(this._extensionHostProcess.onCrash(b => this._onExtHostProcessCrash(b))), this._toDispose.add(this._extensionHostProcess.onExit(b => this._onExtHostProcessExitEvent(b))), r && (this._isExtensionDevHost && this._isExtensionDevDebug && this._environmentService.debugExtensionHost.debugId && this._extensionHostDebugService.attachSession(this._environmentService.debugExtensionHost.debugId, r), this._inspectListener = {
        port: r,
        host: u
      }, this._onDidSetInspectPort.fire()), this._inspectListenerReady.complete(), (!this._environmentService.isBuilt && !this._environmentService.remoteAuthority || this._isExtensionDevHost) && (e.value = nl(() => {
        this._logService.error(`[LocalProcessExtensionHost]: Extension host did not start in 10 seconds (debugBrk: ${this._isExtensionDevDebugBrk})`);
        const b = this._isExtensionDevDebugBrk ? k(12795, null) : k(12796, null);
        this._notificationService.prompt(_i.Warning, b, Jtw(b, this._clipboardService, this._hostService), {
          sticky: !0,
          priority: Cy.URGENT
        });
      }, 1e4));
      const v = await this._establishProtocol(this._extensionHostProcess, l, o);
      return await this._performHandshake(v, o), e.clear(), v;
    }
    async _tryFindDebugPort() {
      const e = this._configurationService.getValue("application.experimental.extensionMonitor.enabled") || !1,
        t = this._environmentService.debugExtensionHost.port;
      if (console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cExtension Monitor Enabled: ${e}`, "color: blue", "color:"), console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cRequested Port: ${t}`, "color: blue", "color:"), t === 0) return {
        port: 0,
        enableInspect: !0
      };
      if (typeof t != "number") return e ? (console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cUsing OS-assigned port for extension monitor`, "color: blue", "color:"), {
        port: 0,
        enableInspect: !0
      }) : {
        port: 0,
        enableInspect: !1
      };
      if (this.role !== void 0 && this.role !== 3) return {
        port: 0,
        enableInspect: !0
      };
      const n = await this._nativeHostService.findFreePort(t, 10, 5e3, 2048);
      return this._isExtensionDevTestFromCli || (n ? (n !== t ? console.warn(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cProvided debugging port ${t} is not free, using ${n} instead.`, "color: blue", "color:") : console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cUsing requested port: ${t}`, "color: blue", "color:"), this._isExtensionDevDebugBrk ? console.warn(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cSTOPPED on first line for debugging on port ${n}`, "color: blue", "color:") : console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cdebugger listening on port ${n}`, "color: blue", "color:")) : console.warn(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cCould not find a free port for debugging`, "color: blue", "color:")), {
        port: n || 0,
        enableInspect: (n ?? 0) !== 0
      };
    }
    _establishProtocol(e, t, n) {
      Ztw(new BWm(), t.env);
      const i = o3e(void 0, t.responseChannel, t.responseNonce);
      return new Promise((r, s) => {
        n.beginPhase("connect", s);
        const o = c => {
          n.endPhase(), s(c);
        };
        i.then(c => {
          this._toDispose.add(en(() => {
            c.close(), c.onmessage = null;
          })), n.endPhase();
          const l = new I0t();
          c.onmessage = u => {
            u.data && l.fire(Ai.wrap(u.data));
          }, c.start(), r({
            onMessage: l.event,
            send: u => c.postMessage(u.buffer)
          });
        }, o);
        const a = Dk.create(!1);
        e.start(t).then(({
          pid: c
        }) => {
          c && (this.pid = c), this._logService.info(`Started local extension host with pid ${c}.`);
          const l = a.elapsed();
          _6 && this._logService.info(`IExtensionHostStarter.start() took ${l} ms.`);
        }, o);
      });
    }
    _performHandshake(e, t) {
      return new Promise((n, i) => {
        t.beginPhase("send its ready message", i);
        const r = e.onMessage(s => {
          if (nan(s, 1)) {
            t.endPhase(), this._createExtHostInitData().then(o => {
              t.beginPhase("send its initialized message", i), e.send(Ai.fromString(JSON.stringify(o)));
            });
            return;
          }
          if (nan(s, 0)) {
            t.endPhase(), r.dispose(), n();
            return;
          }
          console.error("received unexpected message during handshake phase from the extension host: ", s);
        });
      });
    }
    async _createExtHostInitData() {
      const e = await this._initDataProvider.getInitData();
      this.extensions = e.extensions;
      const t = this._contextService.getWorkspace(),
        n = yR(this._environmentService.remoteAuthority);
      let i,
        r = this._environmentService.bundledNodePath;
      return r && (await this._fileService.exists(Ae.file(r))) && (i = r), {
        commit: this._productService.commit,
        cursorServerCommit: this._productService.nightlyCommit,
        version: this._productService.version,
        vscodeVersion: this._productService.vscodeVersion,
        rendererPerformanceTimeOrigin: performance.timeOrigin,
        quality: this._productService.quality,
        parentPid: 0,
        environment: {
          isExtensionDevelopmentDebug: this._isExtensionDevDebug,
          appRoot: this._environmentService.appRoot ? Ae.file(this._environmentService.appRoot) : void 0,
          appName: this._productService.nameLong,
          appHost: this._productService.embedderIdentifier || "desktop",
          appUriScheme: this._productService.urlProtocol,
          isExtensionTelemetryLoggingOnly: eAo(this._productService, this._environmentService),
          windowWorkspaceId: t.id,
          shadowWindowForWorkspaceId: this._environmentService.shadowWindowForWorkspaceId,
          bcIdForThisWindow: n,
          appLanguage: nw,
          extensionDevelopmentLocationURI: this._environmentService.extensionDevelopmentLocationURI,
          extensionTestsLocationURI: this._environmentService.extensionTestsLocationURI,
          globalStorageHome: this._userDataProfilesService.defaultProfile.globalStorageHome,
          workspaceStorageHome: this._environmentService.workspaceStorageHome,
          extensionLogLevel: this._environmentService.extensionLogLevel,
          bundledNodePath: i,
          clientLocalMode: Dc.localMode,
          isGlass: this._environmentService.isGlass || void 0,
          glassWorkspaceRole: this._environmentService.glassWorkspaceRole,
          nativeWindowId: this._environmentService.window.id,
          clientLayoutTag: this.layoutTag,
          cursorAgentHostEnabled: this._cursorAgentHostEnablementService.isCursorAgentHostEnabled() || void 0,
          privateInferenceEnabled: this._privateInferenceEnablementService.enablement === "enabled"
        },
        workspace: this._contextService.getWorkbenchState() === 1 ? void 0 : {
          configuration: t.configuration ?? void 0,
          id: t.id,
          name: this._labelService.getWorkspaceLabel(t),
          isUntitled: t.configuration ? VCe(t.configuration, this._environmentService) : !1,
          transient: t.transient
        },
        remote: {
          authority: this._environmentService.remoteAuthority,
          connectionData: null,
          isRemote: !1
        },
        consoleForward: {
          includeStack: !this._isExtensionDevTestFromCli && (this._isExtensionDevHost || !this._environmentService.isBuilt || this._productService.quality !== "stable" || this._environmentService.verbose),
          logNative: !this._isExtensionDevTestFromCli && this._isExtensionDevHost
        },
        extensions: this.extensions.toSnapshot(),
        telemetryInfo: {
          sessionId: this._telemetryService.sessionId,
          machineId: this._telemetryService.machineId,
          macMachineId: this._telemetryService.macMachineId,
          sqmId: this._telemetryService.sqmId,
          devDeviceId: this._telemetryService.devDeviceId,
          firstSessionDate: this._telemetryService.firstSessionDate,
          msftInternal: this._telemetryService.msftInternal
        },
        logLevel: this._logService.getLevel(),
        loggers: [...this._loggerService.getRegisteredLoggers()],
        logsLocation: this._environmentService.extHostLogsPath,
        autoStart: this.startup === 1,
        uiKind: tan.Desktop,
        handle: this._environmentService.window.handle ? vx(this._environmentService.window.handle) : void 0
      };
    }
    _onExtHostProcessCrash(e) {
      this._pendingExitReport.clear(), this._reportExtHostProcessExit(e.code, "unknown", e.reason);
    }
    _onExtHostProcessExitEvent(e) {
      this._didReportProcessExit || (this._pendingExitReport.value = nl(() => {
        this._reportExtHostProcessExit(e.code, e.signal);
      }, xti._EXIT_CRASH_RACE_WAIT_MS));
    }
    _reportExtHostProcessExit(e, t, n) {
      if (this._didReportProcessExit) return;
      this._didReportProcessExit = !0, this._pendingExitReport.clear();
      const i = ctw({
        status: e,
        os: dp
      });
      if (!(this._terminating || this._lifecycleService.willShutdown)) {
        if (wWm(i)) {
          this._logService.info(`Local extension host exited during Windows session teardown (code: ${i}, signal: ${t}${n ? `, processCrashReason: ${n}` : ""}).`);
          return;
        }
        this._onExit.fire({
          code: i,
          signal: t,
          ...(n !== void 0 ? {
            processCrashReason: n
          } : {})
        });
      }
    }
    _handleProcessOutputStream(e, t) {
      const n = ztw(e, t),
        i = t.add(new be());
      let r = !1;
      return t.add(n(s => {
        !r && !this._environmentService.isBuilt && console.error(`[Extension Host:${this._extensionHostRoleForLogs}] Extension host process output`, s), r ? s === "END_NATIVE_LOG" && (r = !1) : s === "START_NATIVE_LOG" ? r = !0 : s.length && i.fire(s + `
`);
      })), i;
    }
    async enableInspectPort() {
      return this._inspectListener ? !0 : !this._extensionHostProcess || !(await this._extensionHostProcess.enableInspectPort()) ? !1 : (await Promise.race([It.toPromise(this._onDidSetInspectPort.event), $l(1e3)]), !!this._inspectListener);
    }
    async ready() {
      return this._inspectListenerReady.p;
    }
    getInspectPort() {
      return this._inspectListener ?? void 0;
    }
    async crashForDev() {
      return null;
    }
    _onWillShutdown(e) {
      this._isExtensionDevHost && !this._isExtensionDevTestFromCli && !this._isExtensionDevDebug && this._environmentService.debugExtensionHost.debugId && (this._extensionHostDebugService.terminateSession(this._environmentService.debugExtensionHost.debugId), e.join($l(100), {
        id: "join.extensionDevelopment",
        label: k(12797, null)
      }));
    }
  };
xti._EXIT_CRASH_RACE_WAIT_MS = 50, xti = re([C(5, ei), C(6, pi), C(7, yd), C(8, Ed), C(9, yv), C(10, zb), C(11, jh), C(12, Gn), C(13, c1), C(14, pc), C(15, iQn), C(16, ec), C(17, Ko), C(18, rrt), C(19, oWm), C(20, qt), C(21, Mi), C(22, Fu), C(23, rpe), C(24, A1)], xti), Ul(), Nd(), Ihr(), Mp(), gn(), Lhe(), dEe(), qE(), c0t(), Ks(), Tp(), Na(), sd(), em(), Ohe(), Vn();