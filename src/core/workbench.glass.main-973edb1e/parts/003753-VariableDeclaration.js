var WDx = 60 * 1e3,
  GDx = 30 * 1e3,
  $cu = 300 * 1e3,
  qDx = class {
    constructor(t, e) {
      this._logDeadlineExtended = e, this._store = new Pt(), this._timer = this._store.add(new ZE()), this._budgetRemainingMs = $cu, this._store.add(t(n => {
        this._processExit = n, this._failActivePhaseForProcessExit(n);
      }));
    }
    dispose() {
      this.endPhase(), this._store.dispose();
    }
    beginPhase(t, e) {
      if (this._store.isDisposed) return;
      this.endPhase(), this._activePhase = {
        description: t,
        fail: e
      };
      const n = this._processExit;
      if (n) {
        this._failActivePhaseForProcessExit(n);
        return;
      }
      this._armTimer(Math.min(WDx, this._budgetRemainingMs));
    }
    endPhase() {
      this._timer.cancel(), this._activePhase = void 0;
    }
    _armTimer(t) {
      this._timer.cancelAndSet(() => this._onTimer(t), t);
    }
    _onTimer(t) {
      const e = this._activePhase;
      if (!e) return;
      this._budgetRemainingMs -= t;
      const n = Math.round(($cu - this._budgetRemainingMs) / 1e3);
      if (this._budgetRemainingMs <= 0) {
        this._failActivePhase(i => `The local extension host took longer than ${n}s to ${i}.`);
        return;
      }
      this._logDeadlineExtended(`The local extension host did not ${e.description} within ${n}s, but its process is still running. Waiting up to ${Math.round($cu / 1e3)}s in total before giving up.`), this._armTimer(Math.min(GDx, this._budgetRemainingMs));
    }
    _failActivePhaseForProcessExit(t) {
      this._failActivePhase(e => `The local extension host process exited (code: ${t.code}, signal: ${t.signal}) before it could ${e}.`);
    }
    _failActivePhase(t) {
      const e = this._activePhase;
      e && (this.endPhase(), e.fail(t(e.description)));
    }
  },
  zDx = class {
    constructor(t, e) {
      this._extensionHostStarter = e, this._id = t;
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
    start(t) {
      return this._extensionHostStarter.start(this._id, t);
    }
    enableInspectPort() {
      return this._extensionHostStarter.enableInspectPort(this._id);
    }
    kill() {
      return this._extensionHostStarter.kill(this._id);
    }
  },
  rer = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A) {
      this.runningLocation = t, this.startup = e, this._initDataProvider = n, this.role = i, this.layoutTag = r, this._contextService = s, this._notificationService = o, this._nativeHostService = a, this._lifecycleService = l, this._environmentService = c, this._userDataProfilesService = u, this._telemetryService = d, this._logService = h, this._loggerService = p, this._labelService = f, this._extensionHostDebugService = g, this._hostService = _, this._productService = b, this._shellEnvironmentService = y, this._extensionHostStarter = S, this._configurationService = k, this._fileService = w, this._clipboardService = T, this._cursorAgentHostEnablementService = I, this._privateInferenceEnablementService = A, this.pid = null, this.remoteAuthority = null, this.extensions = null, this._onExit = new Ze(), this.onExit = this._onExit.event, this._pendingExitReport = new ei(), this._didReportProcessExit = !1, this._onDidSetInspectPort = new Ze(), this._inspectListenerReady = new df(), this._toDispose = new Pt();
      const P = iUn(this._environmentService);
      this._isExtensionDevHost = P.isExtensionDevHost, this._isExtensionDevDebug = P.isExtensionDevDebug, this._isExtensionDevDebugBrk = P.isExtensionDevDebugBrk, this._isExtensionDevTestFromCli = P.isExtensionDevTestFromCli, this._extensionHostRoleForLogs = this.role !== void 0 ? J6(this.role) : "unknown", this._terminating = !1, this._inspectListener = null, this._extensionHostProcess = null, this._messageProtocol = null, this._toDispose.add(this._onExit), this._toDispose.add(this._pendingExitReport), this._toDispose.add(this._onDidSetInspectPort), this._toDispose.add(this._lifecycleService.onWillShutdown(M => this._onWillShutdown(M))), this._toDispose.add(this._extensionHostDebugService.onClose(M => {
        this._isExtensionDevHost && this._environmentService.debugExtensionHost.debugId === M.sessionId && this._nativeHostService.closeWindow();
      })), this._toDispose.add(this._extensionHostDebugService.onReload(M => {
        this._isExtensionDevHost && this._environmentService.debugExtensionHost.debugId === M.sessionId && this._hostService.reload();
      }));
    }
    dispose() {
      this._terminating || (this._terminating = !0, this._messageProtocol = null, this._toDispose.dispose());
    }
    start() {
      if (this._terminating) throw new Mc();
      return this._messageProtocol || (this._messageProtocol = this._start()), this._messageProtocol;
    }
    async _start() {
      const t = this._toDispose.add(new ei()),
        [e, n, i] = await Promise.all([this._extensionHostStarter.createExtensionHost(), this._tryFindDebugPort(), this._shellEnvironmentService.getShellEnv()]),
        {
          port: r,
          enableInspect: s
        } = n;
      this._extensionHostProcess = new zDx(e.id, this._extensionHostStarter);
      const o = this._toDispose.add(new qDx(this._extensionHostProcess.onExit, _ => this._logService.warn(`[LocalProcessExtensionHost]: ${_}`))),
        a = RY(i, {
          VSCODE_ESM_ENTRYPOINT: "vs/workbench/api/node/extensionHostProcess",
          VSCODE_HANDLES_UNCAUGHT_ERRORS: !0
        });
      this._environmentService.debugExtensionHost.env && RY(a, this._environmentService.debugExtensionHost.env), PE0(a), this._isExtensionDevHost && delete a.VSCODE_CODE_CACHE_PATH, this.role !== void 0 && (a.CURSOR_EXTENSION_HOST_ROLE = J6(this.role));
      const l = this._contextService.getWorkspace();
      a.CURSOR_WORKSPACE_LABEL = $Dx(this.layoutTag, l.folders[0]?.name), a.CURSOR_LAYOUT = this.layoutTag;
      const c = {
          responseWindowId: this._nativeHostService.windowId,
          responseChannel: "vscode:startExtensionHostMessagePortResult",
          responseNonce: xi(),
          env: a,
          detached: !!La,
          execArgv: void 0,
          silent: !0
        },
        u = "127.0.0.1";
      r !== 0 ? c.execArgv = ["--nolazy", (this._isExtensionDevDebugBrk ? "--inspect-brk=" : "--inspect=") + `${u}:${r}`] : s ? c.execArgv = ["--nolazy", (this._isExtensionDevDebugBrk ? "--inspect-brk=" : "--inspect=") + `${u}:0`] : c.execArgv = ["--inspect-port=0"], this._environmentService.extensionTestsLocationURI && c.execArgv.unshift("--expose-gc"), this._environmentService.args["prof-v8-extensions"] && c.execArgv.unshift("--prof"), c.execArgv.unshift("--dns-result-order=ipv4first", "--experimental-network-inspection");
      const d = this._handleProcessOutputStream(this._extensionHostProcess.onStdout, this._toDispose),
        h = this._handleProcessOutputStream(this._extensionHostProcess.onStderr, this._toDispose),
        p = sn.any(sn.map(d.event, _ => ({
          data: `%c${_}`,
          format: [""]
        })), sn.map(h.event, _ => ({
          data: `%c${_}`,
          format: ["color: red"]
        }))),
        f = sn.debounce(p, (_, b) => _ ? {
          data: _.data + b.data,
          format: [..._.format, ...b.format]
        } : {
          data: b.data,
          format: b.format
        }, 100);
      this._toDispose.add(f(_ => {
        const b = _.data && _.data.match(/ws:\/\/([^\s]+):(\d+)\/([^\s]+)/);
        if (b) {
          const [, y, S, k] = b,
            w = `devtools://devtools/bundled/inspector.html?experiments=true&v8only=true&ws=${y}:${S}/${k}`;
          !this._environmentService.isBuilt && !this._isExtensionDevTestFromCli && console.log(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cdebugger inspector at ${w}`, "color: blue", "color:"), (!this._inspectListener || !this._inspectListener.devtoolsUrl) && (this._inspectListener = {
            host: y,
            port: Number(S),
            devtoolsUrl: w
          }, this._onDidSetInspectPort.fire());
        } else this._isExtensionDevTestFromCli || (console.group("Extension Host"), console.log(_.data, ..._.format), console.groupEnd());
      })), this._toDispose.add(this._extensionHostProcess.onCrash(_ => this._onExtHostProcessCrash(_))), this._toDispose.add(this._extensionHostProcess.onExit(_ => this._onExtHostProcessExitEvent(_))), r && (this._isExtensionDevHost && this._isExtensionDevDebug && this._environmentService.debugExtensionHost.debugId && this._extensionHostDebugService.attachSession(this._environmentService.debugExtensionHost.debugId, r), this._inspectListener = {
        port: r,
        host: u
      }, this._onDidSetInspectPort.fire()), this._inspectListenerReady.complete(), (!this._environmentService.isBuilt && !this._environmentService.remoteAuthority || this._isExtensionDevHost) && (t.value = $l(() => {
        this._logService.error(`[LocalProcessExtensionHost]: Extension host did not start in 10 seconds (debugBrk: ${this._isExtensionDevDebugBrk})`);
        const _ = this._isExtensionDevDebugBrk ? D(12795, null) : D(12796, null);
        this._notificationService.prompt(ii.Warning, _, HDx(_, this._clipboardService, this._hostService), {
          sticky: !0,
          priority: $S.URGENT
        });
      }, 1e4));
      const g = await this._establishProtocol(this._extensionHostProcess, c, o);
      return await this._performHandshake(g, o), t.clear(), g;
    }
    async _tryFindDebugPort() {
      const t = this._configurationService.getValue("application.experimental.extensionMonitor.enabled") || !1,
        e = this._environmentService.debugExtensionHost.port;
      if (console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cExtension Monitor Enabled: ${t}`, "color: blue", "color:"), console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cRequested Port: ${e}`, "color: blue", "color:"), e === 0) return {
        port: 0,
        enableInspect: !0
      };
      if (typeof e != "number") return t ? (console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cUsing OS-assigned port for extension monitor`, "color: blue", "color:"), {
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
      const n = await this._nativeHostService.findFreePort(e, 10, 5e3, 2048);
      return this._isExtensionDevTestFromCli || (n ? (n !== e ? console.warn(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cProvided debugging port ${e} is not free, using ${n} instead.`, "color: blue", "color:") : console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cUsing requested port: ${e}`, "color: blue", "color:"), this._isExtensionDevDebugBrk ? console.warn(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cSTOPPED on first line for debugging on port ${n}`, "color: blue", "color:") : console.info(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cdebugger listening on port ${n}`, "color: blue", "color:")) : console.warn(`%c[Extension Host:${this._extensionHostRoleForLogs}] %cCould not find a free port for debugging`, "color: blue", "color:")), {
        port: n || 0,
        enableInspect: (n ?? 0) !== 0
      };
    }
    _establishProtocol(t, e, n) {
      jDx(new ZJb(), e.env);
      const i = qQe(void 0, e.responseChannel, e.responseNonce);
      return new Promise((r, s) => {
        n.beginPhase("connect", s);
        const o = l => {
          n.endPhase(), s(l);
        };
        i.then(l => {
          this._toDispose.add(On(() => {
            l.close(), l.onmessage = null;
          })), n.endPhase();
          const c = new eVt();
          l.onmessage = u => {
            u.data && c.fire(Ar.wrap(u.data));
          }, l.start(), r({
            onMessage: c.event,
            send: u => l.postMessage(u.buffer)
          });
        }, o);
        const a = eT.create(!1);
        t.start(e).then(({
          pid: l
        }) => {
          l && (this.pid = l), this._logService.info(`Started local extension host with pid ${l}.`);
          const c = a.elapsed();
          sW && this._logService.info(`IExtensionHostStarter.start() took ${c} ms.`);
        }, o);
      });
    }
    _performHandshake(t, e) {
      return new Promise((n, i) => {
        e.beginPhase("send its ready message", i);
        const r = t.onMessage(s => {
          if (cWn(s, 1)) {
            e.endPhase(), this._createExtHostInitData().then(o => {
              e.beginPhase("send its initialized message", i), t.send(Ar.fromString(JSON.stringify(o)));
            });
            return;
          }
          if (cWn(s, 0)) {
            e.endPhase(), r.dispose(), n();
            return;
          }
          console.error("received unexpected message during handshake phase from the extension host: ", s);
        });
      });
    }
    async _createExtHostInitData() {
      const t = await this._initDataProvider.getInitData();
      this.extensions = t.extensions;
      const e = this._contextService.getWorkspace(),
        n = v2(this._environmentService.remoteAuthority);
      let i,
        r = this._environmentService.bundledNodePath;
      return r && (await this._fileService.exists(st.file(r))) && (i = r), {
        commit: this._productService.commit,
        cursorServerCommit: this._productService.nightlyCommit,
        version: this._productService.version,
        vscodeVersion: this._productService.vscodeVersion,
        rendererPerformanceTimeOrigin: performance.timeOrigin,
        quality: this._productService.quality,
        parentPid: 0,
        environment: {
          isExtensionDevelopmentDebug: this._isExtensionDevDebug,
          appRoot: this._environmentService.appRoot ? st.file(this._environmentService.appRoot) : void 0,
          appName: this._productService.nameLong,
          appHost: this._productService.embedderIdentifier || "desktop",
          appUriScheme: this._productService.urlProtocol,
          isExtensionTelemetryLoggingOnly: Ipl(this._productService, this._environmentService),
          windowWorkspaceId: e.id,
          shadowWindowForWorkspaceId: this._environmentService.shadowWindowForWorkspaceId,
          bcIdForThisWindow: n,
          appLanguage: oM,
          extensionDevelopmentLocationURI: this._environmentService.extensionDevelopmentLocationURI,
          extensionTestsLocationURI: this._environmentService.extensionTestsLocationURI,
          globalStorageHome: this._userDataProfilesService.defaultProfile.globalStorageHome,
          workspaceStorageHome: this._environmentService.workspaceStorageHome,
          extensionLogLevel: this._environmentService.extensionLogLevel,
          bundledNodePath: i,
          clientLocalMode: Rl.localMode,
          isGlass: this._environmentService.isGlass || void 0,
          glassWorkspaceRole: this._environmentService.glassWorkspaceRole,
          nativeWindowId: this._environmentService.window.id,
          clientLayoutTag: this.layoutTag,
          cursorAgentHostEnabled: this._cursorAgentHostEnablementService.isCursorAgentHostEnabled() || void 0,
          privateInferenceEnabled: this._privateInferenceEnablementService.enablement === "enabled"
        },
        workspace: this._contextService.getWorkbenchState() === 1 ? void 0 : {
          configuration: e.configuration ?? void 0,
          id: e.id,
          name: this._labelService.getWorkspaceLabel(e),
          isUntitled: e.configuration ? f$e(e.configuration, this._environmentService) : !1,
          transient: e.transient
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
        uiKind: lWn.Desktop,
        handle: this._environmentService.window.handle ? e2(this._environmentService.window.handle) : void 0
      };
    }
    _onExtHostProcessCrash(t) {
      this._pendingExitReport.clear(), this._reportExtHostProcessExit(t.code, "unknown", t.reason);
    }
    _onExtHostProcessExitEvent(t) {
      this._didReportProcessExit || (this._pendingExitReport.value = $l(() => {
        this._reportExtHostProcessExit(t.code, t.signal);
      }, rer._EXIT_CRASH_RACE_WAIT_MS));
    }
    _reportExtHostProcessExit(t, e, n) {
      if (this._didReportProcessExit) return;
      this._didReportProcessExit = !0, this._pendingExitReport.clear();
      const i = XMx({
        status: t,
        os: Hf
      });
      if (!(this._terminating || this._lifecycleService.willShutdown)) {
        if (LJb(i)) {
          this._logService.info(`Local extension host exited during Windows session teardown (code: ${i}, signal: ${e}${n ? `, processCrashReason: ${n}` : ""}).`);
          return;
        }
        this._onExit.fire({
          code: i,
          signal: e,
          ...(n !== void 0 ? {
            processCrashReason: n
          } : {})
        });
      }
    }
    _handleProcessOutputStream(t, e) {
      const n = LDx(t, e),
        i = e.add(new Ze());
      let r = !1;
      return e.add(n(s => {
        !r && !this._environmentService.isBuilt && console.error(`[Extension Host:${this._extensionHostRoleForLogs}] Extension host process output`, s), r ? s === "END_NATIVE_LOG" && (r = !1) : s === "START_NATIVE_LOG" ? r = !0 : s.length && i.fire(s + `
`);
      })), i;
    }
    async enableInspectPort() {
      return this._inspectListener ? !0 : !this._extensionHostProcess || !(await this._extensionHostProcess.enableInspectPort()) ? !1 : (await Promise.race([sn.toPromise(this._onDidSetInspectPort.event), pd(1e3)]), !!this._inspectListener);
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
    _onWillShutdown(t) {
      this._isExtensionDevHost && !this._isExtensionDevTestFromCli && !this._isExtensionDevDebug && this._environmentService.debugExtensionHost.debugId && (this._extensionHostDebugService.terminateSession(this._environmentService.debugExtensionHost.debugId), t.join(pd(100), {
        id: "join.extensionDevelopment",
        label: D(12797, null)
      }));
    }
  };
rer._EXIT_CRASH_RACE_WAIT_MS = 50, rer = Ae([F(5, kr), F(6, $r), F(7, Ah), F(8, Cp), F(9, wb), F(10, dP), F(11, Ov), F(12, Ni), F(13, gA), F(14, Kp), F(15, Bcu), F(16, Ec), F(17, _c), F(18, Tlt), F(19, KJb), F(20, fi), F(21, Vr), F(22, Wf), F(23, Sie), F(24, zT)], rer), _L(), bd(), jp(), rNn(), If(), Xn(), Wde(), Ype(), uI(), kTt(), bs(), rp(), Ja(), wu(), jm(), ybe(), er(), F9e();