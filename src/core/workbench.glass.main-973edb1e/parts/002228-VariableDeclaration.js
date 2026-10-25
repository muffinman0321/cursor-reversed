var grg,
  $Al,
  vrg = L({
    "environmentVariableCollection.js"() {
      "use strict";

      E(), Ri(), prg(), grg = new Map([[A9e.Append, "APPEND"], [A9e.Prepend, "PREPEND"], [A9e.Replace, "REPLACE"]]), $Al = class {
        constructor(t) {
          this.collections = t, this.map = new Map(), this.descriptionMap = new Map(), t.forEach((e, n) => {
            this.populateDescriptionMap(e, n);
            const i = e.map.entries();
            let r = i.next();
            for (; !r.done;) {
              const s = r.value[1],
                o = r.value[0];
              let a = this.map.get(o);
              if (a || (a = [], this.map.set(o, a)), a.length > 0 && a[0].type === A9e.Replace) {
                r = i.next();
                continue;
              }
              const l = {
                extensionIdentifier: n,
                value: s.value,
                type: s.type,
                scope: s.scope,
                variable: s.variable,
                options: s.options
              };
              l.scope || delete l.scope, a.unshift(l), r = i.next();
            }
          });
        }
        async applyToProcessEnvironment(t, e, n) {
          let i;
          La && (i = {}, Object.keys(t).forEach(r => i[r.toLowerCase()] = r));
          for (const [r, s] of this.getVariableMap(e)) {
            const o = La && i[r.toLowerCase()] || r;
            for (const a of s) {
              const l = n ? await n(a.value) : a.value;
              if (a.options?.applyAtProcessCreation ?? !0) switch (a.type) {
                case A9e.Append:
                  t[o] = (t[o] || "") + l;
                  break;
                case A9e.Prepend:
                  t[o] = l + (t[o] || "");
                  break;
                case A9e.Replace:
                  t[o] = l;
                  break;
              }
              if (a.options?.applyAtShellIntegration ?? !1) {
                const c = `VSCODE_ENV_${grg.get(a.type)}`;
                t[c] = (t[c] ? t[c] + ":" : "") + r + "=" + this._encodeColons(l);
              }
            }
          }
        }
        _encodeColons(t) {
          return t.replaceAll(":", "\\x3a");
        }
        diff(t, e) {
          const n = new Map(),
            i = new Map(),
            r = new Map();
          if (t.getVariableMap(e).forEach((s, o) => {
            const a = this.getVariableMap(e).get(o),
              l = frg(s, a);
            l && n.set(o, l);
          }), this.getVariableMap(e).forEach((s, o) => {
            const a = t.getVariableMap(e).get(o),
              l = frg(s, a);
            l && r.set(o, l);
          }), this.getVariableMap(e).forEach((s, o) => {
            const a = t.getVariableMap(e).get(o),
              l = VE0(s, a);
            l && i.set(o, l);
          }), !(n.size === 0 && i.size === 0 && r.size === 0)) return {
            added: n,
            changed: i,
            removed: r
          };
        }
        getVariableMap(t) {
          const e = new Map();
          for (const n of this.map.values()) {
            const i = n.filter(r => mrg(r, t));
            i.length > 0 && e.set(i[0].variable, i);
          }
          return e;
        }
        getDescriptionMap(t) {
          const e = new Map();
          for (const n of this.descriptionMap.values()) {
            const i = n.filter(r => mrg(r, t, !0));
            for (const r of i) e.set(r.extensionIdentifier, r.description);
          }
          return e;
        }
        populateDescriptionMap(t, e) {
          if (!t.descriptionMap) return;
          const n = t.descriptionMap.entries();
          let i = n.next();
          for (; !i.done;) {
            const r = i.value[1],
              s = i.value[0];
            let o = this.descriptionMap.get(s);
            o || (o = [], this.descriptionMap.set(s, o));
            const a = {
              extensionIdentifier: e,
              scope: r.scope,
              description: r.description
            };
            a.scope || delete a.scope, o.push(a), i = n.next();
          }
        }
      };
    }
  }),
  dys,
  _rg,
  hys,
  KE0 = L({
    "terminalProcessManager.js"() {
      "use strict";

      E(), qt(), Ve(), Yi(), Ri(), Lt(), rbs(), ur(), kt(), au(), ape(), GE0(), JMi(), UC(), qE0(), wr(), zE0(), xv(), ADi(), vrg(), EDi(), wR(), oys(), wle(), ao(), CV(), sh(), If(), rb(), Gs(), ta(), qn(), Ns(), IDi(), Flt(), dys = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
          super(), this._instanceId = t, this._historyService = r, this._instantiationService = s, this._logService = o, this._workspaceContextService = a, this._configurationResolverService = l, this._workbenchEnvironmentService = c, this._productService = u, this._remoteAgentService = d, this._pathService = h, this._environmentVariableService = p, this._terminalConfigurationService = f, this._terminalProfileResolverService = g, this._configurationService = _, this._terminalInstanceService = b, this._notificationService = y, this.processState = 1, this.capabilities = this._register(new ZMi()), this._isDisposed = !1, this._process = null, this._processType = 0, this._preLaunchInputQueue = [], this._environmentVariableCollectionListener = this._register(new ei()), this._hasWrittenData = !1, this._hasChildProcesses = !1, this._ptyResponsiveListener = this._register(new ei()), this._ptyListenersAttached = !1, this._processListeners = this._register(new ei()), this._isDisconnected = !1, this._dimensions = {
            cols: 0,
            rows: 0
          }, this._onPtyDisconnect = this._register(new Ze()), this.onPtyDisconnect = this._onPtyDisconnect.event, this._onPtyReconnect = this._register(new Ze()), this.onPtyReconnect = this._onPtyReconnect.event, this._onProcessReady = this._register(new Ze()), this.onProcessReady = this._onProcessReady.event, this._onProcessStateChange = this._register(new Ze()), this.onProcessStateChange = this._onProcessStateChange.event, this._onBeforeProcessData = this._register(new Ze()), this.onBeforeProcessData = this._onBeforeProcessData.event, this._onProcessData = this._register(new Ze()), this.onProcessData = this._onProcessData.event, this._onProcessReplayComplete = this._register(new Ze()), this.onProcessReplayComplete = this._onProcessReplayComplete.event, this._onDidChangeProperty = this._register(new Ze()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onEnvironmentVariableInfoChange = this._register(new Ze()), this.onEnvironmentVariableInfoChanged = this._onEnvironmentVariableInfoChange.event, this._onProcessExit = this._register(new Ze()), this.onProcessExit = this._onProcessExit.event, this._onRestoreCommands = this._register(new Ze()), this.onRestoreCommands = this._onRestoreCommands.event, this._cwdWorkspaceFolder = sys(e, this._workspaceContextService, this._historyService), this.ptyProcessReady = this._createPtyProcessReadyPromise(), this._ackDataBufferer = new _rg(S => this._process?.acknowledgeDataEvent(S)), this._dataFilter = this._register(this._instantiationService.createInstance(hys)), this._register(this._dataFilter.onProcessData(S => {
            const w = {
              data: typeof S == "string" ? S : S.data
            };
            this._onBeforeProcessData.fire(w), w.data && w.data.length > 0 && (typeof S != "string" && (S.data = w.data), this._onProcessData.fire(typeof S != "string" ? S : {
              data: w.data,
              trackCommit: !1
            }));
          })), e && typeof e == "object" ? this.remoteAuthority = AEn(e) : this.remoteAuthority = this._workbenchEnvironmentService.remoteAuthority, n && (this._extEnvironmentVariableCollection = new $Al(n), this._environmentVariableCollectionListener.value = this._environmentVariableService.onDidChangeCollections(S => this._onEnvironmentVariableCollectionChange(S)), this.environmentVariableInfo = this._instantiationService.createInstance(pDn, this._extEnvironmentVariableCollection), this._onEnvironmentVariableInfoChange.fire(this.environmentVariableInfo)), this.shellIntegrationNonce = i ?? xi();
        }
        get persistentProcessId() {
          return this._process?.id;
        }
        get shouldPersist() {
          return !!this.reconnectionProperties || (this._process ? this._process.shouldPersist : !1);
        }
        get hasWrittenData() {
          return this._hasWrittenData;
        }
        get hasChildProcesses() {
          return this._hasChildProcesses;
        }
        get reconnectionProperties() {
          return this._shellLaunchConfig?.attachPersistentProcess?.reconnectionProperties || this._shellLaunchConfig?.reconnectionProperties || void 0;
        }
        get extEnvironmentVariableCollection() {
          return this._extEnvironmentVariableCollection;
        }
        get processTraits() {
          return this._processTraits;
        }
        async freePortKillProcess(t) {
          try {
            this._process?.freePortKillProcess && (await this._process?.freePortKillProcess(t));
          } catch (e) {
            this._notificationService.notify({
              message: D(10347, null, t, e),
              severity: Wa.Warning
            });
          }
        }
        dispose(t = !1) {
          this._isDisposed = !0, this._processListeners.clear(), this._process && (this._setProcessState(5), this._process.shutdown(t), this._process = null), super.dispose();
        }
        _createPtyProcessReadyPromise() {
          return new Promise(t => {
            const e = sn.once(this.onProcessReady)(() => {
              this._logService.debug(`Terminal process ready (shellProcessId: ${this.shellProcessId})`), this._store.delete(e), t(void 0);
            });
            this._store.add(e);
          });
        }
        async detachFromProcess(t) {
          await this._process?.detach?.(t), this._process = null;
        }
        async createProcess(t, e, n, i = !0) {
          this._shellLaunchConfig = t, this._dimensions.cols = e, this._dimensions.rows = n;
          let r;
          if (t.customPtyImplementation) this._processType = 1, r = t.customPtyImplementation(this._instanceId, e, n);else {
            const a = await this._terminalInstanceService.getBackend(this.remoteAuthority);
            if (!a) throw new Error(`No terminal backend registered for remote authority '${this.remoteAuthority}'`);
            this.backend = a;
            const l = rrg(this._cwdWorkspaceFolder, await this._terminalProfileResolverService.getEnvironment(this.remoteAuthority), this._configurationResolverService);
            if (this.userHome = this._pathService.resolvedUserHome?.fsPath, this.os = Hf, this.remoteAuthority) {
              const c = await this._pathService.userHome();
              this.userHome = c.path;
              const u = await this._remoteAgentService.getEnvironment();
              if (!u) throw new Error(`Failed to get remote environment for remote authority "${this.remoteAuthority}"`);
              this.userHome = u.userHome.path, this.os = u.os;
              const d = await this._resolveEnvironment(a, l, t),
                h = (this._configurationService.getValue("task.reconnection") && t.reconnectionProperties || !t.isFeatureTerminal) && this._terminalConfigurationService.config.enablePersistentSessions && !t.isTransient;
              if (t.attachPersistentProcess) {
                const p = t.attachPersistentProcess.findRevivedId ? await a.attachToRevivedProcess(t.attachPersistentProcess.id) : await a.attachToProcess(t.attachPersistentProcess.id);
                p ? r = p : (this._logService.warn("Attach to process failed for terminal", t.attachPersistentProcess), t.attachPersistentProcess = void 0);
              }
              if (!r) {
                await this._terminalProfileResolverService.resolveShellLaunchConfig(t, {
                  remoteAuthority: this.remoteAuthority,
                  os: this.os
                });
                const p = {
                  shellIntegration: {
                    enabled: this._configurationService.getValue("terminal.integrated.shellIntegration.enabled"),
                    suggestEnabled: this._configurationService.getValue(OPn.SuggestEnabled),
                    nonce: this.shellIntegrationNonce
                  },
                  windowsEnableConpty: this._terminalConfigurationService.config.windowsEnableConpty,
                  windowsUseConptyDll: this._terminalConfigurationService.config.windowsUseConptyDll ?? !1,
                  environmentVariableCollections: this._extEnvironmentVariableCollection?.collections ? Kig(this._extEnvironmentVariableCollection.collections) : void 0,
                  workspaceFolder: this._cwdWorkspaceFolder
                };
                try {
                  r = await a.createProcess(t, "", e, n, this._terminalConfigurationService.config.unicodeVersion, d, p, h);
                } catch (f) {
                  if (f?.message === "Could not fetch remote environment") {
                    this._logService.trace("Could not fetch remote environment, silently failing");
                    return;
                  }
                  throw f;
                }
              }
              this._isDisposed || this._setupPtyHostListeners(a);
            } else {
              if (t.attachPersistentProcess) {
                const c = t.attachPersistentProcess.findRevivedId ? await a.attachToRevivedProcess(t.attachPersistentProcess.id) : await a.attachToProcess(t.attachPersistentProcess.id);
                c ? r = c : (this._logService.warn("Attach to process failed for terminal", t.attachPersistentProcess), t.attachPersistentProcess = void 0);
              }
              r || (r = await this._launchLocalProcess(a, t, e, n, this.userHome, l)), this._isDisposed || this._setupPtyHostListeners(a);
            }
          }
          if (this._isDisposed) {
            r.shutdown(!1), r?.dispose?.();
            return;
          }
          this._process = r, this._setProcessState(2), (this.os === Ju.Linux || this.os === Ju.Macintosh) && this.capabilities.add(1, new urg(this._process)), this._dataFilter.newProcess(this._process, i);
          const s = this._processListeners.value = new Pt();
          s.add(r.onProcessReady(a => {
            this._processTraits = a, this.shellProcessId = a.pid, this._initialCwd = a.cwd, this._onDidChangeProperty.fire({
              type: "initialCwd",
              value: this._initialCwd
            }), this._onProcessReady.fire(a), this._preLaunchInputQueue.length > 0 && this._process && (r.input(this._preLaunchInputQueue.join("")), this._preLaunchInputQueue.length = 0);
          })), s.add(r.onProcessExit(a => {
            try {
              this._onExit(a), r?.dispose?.();
            } catch {}
          })), s.add(r.onDidChangeProperty(({
            type: a,
            value: l
          }) => {
            switch (a) {
              case "hasChildProcesses":
                this._hasChildProcesses = l;
                break;
            }
            this._onDidChangeProperty.fire({
              type: a,
              value: l
            });
          })), r.onProcessReplayComplete && s.add(r.onProcessReplayComplete(() => this._onProcessReplayComplete.fire())), r.onRestoreCommands && s.add(r.onRestoreCommands(a => this._onRestoreCommands.fire(a))), setTimeout(() => {
            this.processState === 2 && this._setProcessState(3);
          }, 500);
          const o = await r.start();
          if (o) return o;
          _4(al(), () => {
            this.backend?.getLatency().then(a => {
              this._logService.info(`Latency measurements for ${this.remoteAuthority ?? "local"} backend
${a.map(l => `${l.label}: ${l.latency.toFixed(2)}ms`).join(`
`)}`);
            });
          });
        }
        async relaunch(t, e, n, i) {
          return this.ptyProcessReady = this._createPtyProcessReadyPromise(), this._logService.trace(`Relaunching terminal instance ${this._instanceId}`), this._isDisconnected && (this._isDisconnected = !1, this._onPtyReconnect.fire()), this._hasWrittenData = !1, this.createProcess(t, e, n, i);
        }
        async _resolveEnvironment(t, e, n) {
          const i = sys(n.cwd, this._workspaceContextService, this._historyService),
            r = La ? "windows" : vr ? "osx" : "linux",
            s = this._configurationService.getValue(`terminal.integrated.env.${r}`);
          let o;
          n.useShellEnvironment ? o = await t.getShellEnvironment() : o = await this._terminalProfileResolverService.getEnvironment(this.remoteAuthority);
          const a = await srg(n, s, e, this._productService.version, this._terminalConfigurationService.config.detectLocale, o);
          return this._environmentVariableCollectionListener.clear(), !this._isDisposed && Qig(n) && (this._extEnvironmentVariableCollection = this._environmentVariableService.mergedCollection, this._environmentVariableCollectionListener.value = this._environmentVariableService.onDidChangeCollections(l => this._onEnvironmentVariableCollectionChange(l)), await this._extEnvironmentVariableCollection.applyToProcessEnvironment(a, {
            workspaceFolder: i
          }, e), this._extEnvironmentVariableCollection.getVariableMap({
            workspaceFolder: i
          }).size && (this.environmentVariableInfo = this._instantiationService.createInstance(pDn, this._extEnvironmentVariableCollection), this._onEnvironmentVariableInfoChange.fire(this.environmentVariableInfo))), a;
        }
        async _launchLocalProcess(t, e, n, i, r, s) {
          await this._terminalProfileResolverService.resolveShellLaunchConfig(e, {
            remoteAuthority: void 0,
            os: Hf
          });
          const o = this._historyService.getLastActiveWorkspaceRoot(Mt.file),
            a = await OE0(e, r, s, o, this._terminalConfigurationService.config.cwd, this._logService),
            l = await this._resolveEnvironment(t, s, e),
            c = {
              shellIntegration: {
                enabled: this._configurationService.getValue("terminal.integrated.shellIntegration.enabled"),
                suggestEnabled: this._configurationService.getValue(OPn.SuggestEnabled),
                nonce: this.shellIntegrationNonce
              },
              windowsEnableConpty: this._terminalConfigurationService.config.windowsEnableConpty,
              windowsUseConptyDll: this._terminalConfigurationService.config.windowsUseConptyDll ?? !1,
              environmentVariableCollections: this._extEnvironmentVariableCollection ? Kig(this._extEnvironmentVariableCollection.collections) : void 0,
              workspaceFolder: this._cwdWorkspaceFolder
            },
            u = (this._configurationService.getValue("task.reconnection") && e.reconnectionProperties || !e.isFeatureTerminal) && this._terminalConfigurationService.config.enablePersistentSessions && !e.isTransient;
          return await t.createProcess(e, a, n, i, this._terminalConfigurationService.config.unicodeVersion, l, c, u);
        }
        _setupPtyHostListeners(t) {
          this._ptyListenersAttached || (this._ptyListenersAttached = !0, this._register(t.onPtyHostUnresponsive(() => {
            this._isDisconnected = !0, this._onPtyDisconnect.fire();
          })), this._ptyResponsiveListener.value = t.onPtyHostResponsive(() => {
            this._isDisconnected = !1, this._onPtyReconnect.fire();
          }), this._register(t.onPtyHostRestart(async () => {
            if (this._isDisconnected || (this._isDisconnected = !0, this._onPtyDisconnect.fire()), this._ptyResponsiveListener.clear(), this._shellLaunchConfig) if (this._shellLaunchConfig.isFeatureTerminal && !this.reconnectionProperties) this._onExit(-1);else {
              const e = D(10348, null);
              this._onProcessData.fire({
                data: _9e(e, {
                  loudFormatting: !0
                }),
                trackCommit: !1
              }), await this.relaunch(this._shellLaunchConfig, this._dimensions.cols, this._dimensions.rows, !1);
            }
          })), this._register(On(() => {
            this.ptyProcessReady = void 0;
          })));
        }
        async getBackendOS() {
          let t = Hf;
          if (this.remoteAuthority) {
            const e = await this._remoteAgentService.getEnvironment();
            if (!e) throw new Error(`Failed to get remote environment for remote authority "${this.remoteAuthority}"`);
            t = e.os;
          }
          return t;
        }
        setDimensions(t, e, n) {
          if (n) {
            this._resize(t, e);
            return;
          }
          if (this._store.isDisposed) return Promise.resolve();
          if (!this.ptyProcessReady) throw new Error("TerminalProcessManager.setDimensions called before initialization");
          return this.ptyProcessReady.then(() => this._resize(t, e));
        }
        async setUnicodeVersion(t) {
          return this._process?.setUnicodeVersion(t);
        }
        _resize(t, e) {
          if (this._process) {
            try {
              this._process.resize(t, e);
            } catch (n) {
              if (n.code !== "EPIPE" && n.code !== "ERR_IPC_CHANNEL_CLOSED") throw n;
            }
            this._dimensions.cols = t, this._dimensions.rows = e;
          }
        }
        async write(t) {
          await this.ptyProcessReady, this._dataFilter.disableSeamlessRelaunch(), this._hasWrittenData = !0, this.shellProcessId || this._processType === 1 ? this._process && this._process.input(t) : this._preLaunchInputQueue.push(t);
        }
        async sendSignal(t) {
          await this.ptyProcessReady, this._process && this._process.sendSignal(t);
        }
        async processBinary(t) {
          await this.ptyProcessReady, this._dataFilter.disableSeamlessRelaunch(), this._hasWrittenData = !0, this._process?.processBinary(t);
        }
        get initialCwd() {
          return this._initialCwd ?? "";
        }
        async refreshProperty(t) {
          if (!this._process) throw new Error("Cannot refresh property when process is not set");
          return this._process.refreshProperty(t);
        }
        async updateProperty(t, e) {
          return this._process?.updateProperty(t, e);
        }
        acknowledgeDataEvent(t) {
          this._ackDataBufferer.ack(t);
        }
        _onExit(t) {
          this._process = null, this.processState === 2 && this._setProcessState(4), this.processState === 3 && this._setProcessState(6), this._onProcessExit.fire(t);
        }
        _setProcessState(t) {
          this.processState = t, this._onProcessStateChange.fire();
        }
        _onEnvironmentVariableCollectionChange(t) {
          const e = this._extEnvironmentVariableCollection.diff(t, {
            workspaceFolder: this._cwdWorkspaceFolder
          });
          if (e === void 0) {
            this.environmentVariableInfo instanceof xDi && (this.environmentVariableInfo = this._instantiationService.createInstance(pDn, this._extEnvironmentVariableCollection), this._onEnvironmentVariableInfoChange.fire(this.environmentVariableInfo));
            return;
          }
          this.environmentVariableInfo = this._instantiationService.createInstance(xDi, e, this._instanceId, t), this._onEnvironmentVariableInfoChange.fire(this.environmentVariableInfo);
        }
        async clearBuffer() {
          this._process?.clearBuffer?.();
        }
      }, dys = Ae([F(4, hI), F(5, _n), F(6, K4), F(7, kr), F(8, rme), F(9, cs), F(10, _c), F(11, Fh), F(12, yd), F(13, mDn), F(14, IJ), F(15, hTe), F(16, fi), F(17, xJ), F(18, $r)], dys), _rg = class {
        constructor(t) {
          this._callback = t, this._unsentCharCount = 0;
        }
        ack(t) {
          for (this._unsentCharCount += t; this._unsentCharCount > 5e3;) this._unsentCharCount -= 5e3, this._callback(5e3);
        }
      }, hys = class extends at {
        constructor(t) {
          super(), this._logService = t, this._firstDisposable = this._register(new ei()), this._secondDisposable = this._register(new ei()), this._dataListener = this._register(new ei()), this._disableSeamlessRelaunch = !1, this._onProcessData = this._register(new Ze());
        }
        get onProcessData() {
          return this._onProcessData.event;
        }
        newProcess(t, e) {
          if (this._dataListener.clear(), this._activeProcess?.shutdown(!1), this._activeProcess = t, !this._firstRecorder || !e || this._disableSeamlessRelaunch) {
            [this._firstRecorder, this._firstDisposable.value] = this._createRecorder(t), this._disableSeamlessRelaunch && e && this._onProcessData.fire("\x1Bc"), this._dataListener.value = t.onProcessData(n => this._onProcessData.fire(n)), this._disableSeamlessRelaunch = !1;
            return;
          }
          this._secondRecorder && this.triggerSwap(), this._swapTimeout = Ut.setTimeout(() => this.triggerSwap(), 3e3), this._dataListener.clear(), this._firstDisposable.clear(), [this._secondRecorder, this._secondDisposable.value] = this._createRecorder(t);
        }
        disableSeamlessRelaunch() {
          this._disableSeamlessRelaunch = !0, this._stopRecording(), this.triggerSwap();
        }
        triggerSwap() {
          if (this._swapTimeout && (Ut.clearTimeout(this._swapTimeout), this._swapTimeout = void 0), !this._firstRecorder) return;
          if (!this._secondRecorder) {
            this._firstRecorder = void 0, this._firstDisposable.clear();
            return;
          }
          const t = this._getDataFromRecorder(this._firstRecorder),
            e = this._getDataFromRecorder(this._secondRecorder);
          t === e ? this._logService.trace("Seamless terminal relaunch - identical content") : (this._logService.trace("Seamless terminal relaunch - resetting content"), this._onProcessData.fire({
            data: `\x1Bc${e}`,
            trackCommit: !1
          })), this._dataListener.value = this._activeProcess.onProcessData(n => this._onProcessData.fire(n)), this._firstRecorder = this._secondRecorder, this._firstDisposable.value = this._secondDisposable.clearAndLeak(), this._secondRecorder = void 0;
        }
        dispose() {
          this._swapTimeout && (Ut.clearTimeout(this._swapTimeout), this._swapTimeout = void 0), this._dataListener.clear(), this._firstDisposable.clear(), this._secondDisposable.clear(), this._activeProcess = void 0, super.dispose();
        }
        _stopRecording() {
          this._swapTimeout || (this._firstRecorder = void 0, this._firstDisposable.clear(), this._secondRecorder = void 0, this._secondDisposable.clear());
        }
        _createRecorder(t) {
          const e = new drg(0, 0),
            n = t.onProcessData(i => e.handleData(typeof i == "string" ? i : i.data));
          return [e, n];
        }
        _getDataFromRecorder(t) {
          return t.generateReplayEventSync().events.filter(e => !!e.data).map(e => e.data).join("");
        }
      }, hys = Ae([F(0, K4)], hys);
    }
  }),
  brg,
  YE0 = L({
    "terminalResizeDebouncer.js"() {
      "use strict";

      E(), qn(), Xn(), Ve(), brg = class extends at {
        constructor(t, e, n, i, r) {
          super(), this._isVisible = t, this._getXterm = e, this._resizeBothCallback = n, this._resizeXCallback = i, this._resizeYCallback = r, this._latestX = 0, this._latestY = 0, this._resizeXJob = this._register(new ei()), this._resizeYJob = this._register(new ei()), this._debounceResizeXScheduler = this._register(new Wu(() => this._resizeXCallback(this._latestX), 100));
        }
        async resize(t, e, n) {
          if (this._store.isDisposed) return;
          if (this._latestX = t, this._latestY = e, n || this._getXterm().raw.buffer.normal.length < 200) {
            this._resizeXJob.clear(), this._resizeYJob.clear(), this._debounceResizeXScheduler.cancel(), this._resizeBothCallback(t, e);
            return;
          }
          const i = Qr(this._getXterm().raw.element);
          if (i && !this._isVisible()) {
            this._resizeXJob.value || (this._resizeXJob.value = _4(i, async () => {
              this._store.isDisposed || (this._resizeXCallback(this._latestX), this._resizeXJob.clear());
            })), this._resizeYJob.value || (this._resizeYJob.value = _4(i, async () => {
              this._store.isDisposed || (this._resizeYCallback(this._latestY), this._resizeYJob.clear());
            }));
            return;
          }
          this._resizeYCallback(e), this._latestX = t, this._debounceResizeXScheduler.schedule();
        }
        flush() {
          this._store.isDisposed || (this._resizeXJob.value || this._resizeYJob.value || this._debounceResizeXScheduler.isScheduled()) && (this._resizeXJob.clear(), this._resizeYJob.clear(), this._debounceResizeXScheduler.cancel(), this._resizeBothCallback(this._latestX, this._latestY));
        }
      };
    }
  }),
  yrg,
  XE0 = L({
    "lineDataEventAddon.js"() {
      "use strict";

      E(), qt(), Ve(), Ri(), yrg = class extends at {
        constructor(t) {
          super(), this._initializationPromise = t, this._isOsSet = !1, this._onLineData = this._register(new Ze()), this.onLineData = this._onLineData.event;
        }
        async activate(t) {
          this._xterm = t;
          const e = t.buffer;
          await this._initializationPromise, this._register(t.onLineFeed(() => {
            const n = e.active.getLine(e.active.baseY + e.active.cursorY);
            n && !n.isWrapped && this._sendLineData(e.active, e.active.baseY + e.active.cursorY - 1);
          })), this._register(On(() => {
            this._sendLineData(e.active, e.active.baseY + e.active.cursorY);
          }));
        }
        setOperatingSystem(t) {
          if (!(this._isOsSet || !this._xterm) && (this._isOsSet = !0, t === Ju.Windows)) {
            const e = this._xterm;
            this._register(e.parser.registerCsiHandler({
              final: "H"
            }, () => {
              const n = e.buffer;
              return this._sendLineData(n.active, n.active.baseY + n.active.cursorY), !1;
            }));
          }
        }
        _sendLineData(t, e) {
          let n = t.getLine(e);
          if (!n) return;
          let i = n.translateToString(!0);
          for (; e > 0 && n.isWrapped && (n = t.getLine(--e), !!n);) i = n.translateToString(!1) + i;
          this._onLineData.fire(i);
        }
      };
    }
  });
function Srg(t, e, n, i, r, s) {
  if (!n || !r || i === void 0 || s === void 0) return "";
  let o = "";
  for (let a = n.line; a <= r.line; a++) {
    const l = t.getLine(a);
    l && (o += l.translateToString(!0, a === n.line ? i : 0, a === r.line ? s : e));
  }
  return o;
}
function krg(t, e, n, i) {
  const r = Math.max(2048 / i * 2);
  n = Math.min(n, e + r);
  let s = "";
  for (let o = e; o <= n; o++) {
    const a = t.getLine(o);
    a && (s += a.translateToString(!0, 0, i));
  }
  return s;
}
function QE0(t) {
  if (!t.multiline) return 1;
  const e = t.source;
  let n = 1,
    i = e.indexOf("\\n");
  for (; i !== -1;) n++, i = e.indexOf("\\n", i + 1);
  return n;
}
function wrg(t, e) {
  const n = wct(t) ? t.marker : t.commandStartMarker;
  if (!n || !t.promptStartMarker) return 1;
  let i = 1,
    r = t.promptStartMarker.line;
  for (; r < n.line && (e.getLine(r)?.translateToString(!0) ?? "").length === 0;) r++;
  return i = n.line - r + 1, i;
}
function Crg(t) {
  const e = wct(t) ? t.marker : t.commandStartMarker,
    n = wct(t) ? t.executedMarker : t.commandExecutedMarker;
  if (!e || !n) return 1;
  let r = Math.max(n.line, e.line) - e.line + 1;
  return (wct(t) ? t.executedX : t.commandExecutedX) === 0 && r--, r;
}
function wct(t) {
  return !!t.hasOutput;
}