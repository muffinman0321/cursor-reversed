var yop,
  eUo,
  Sop = W({
    "environmentVariableCollection.js"() {
      "use strict";

      I(), qn(), vop(), yop = new Map([[JEe.Append, "APPEND"], [JEe.Prepend, "PREPEND"], [JEe.Replace, "REPLACE"]]), eUo = class {
        constructor(e) {
          this.collections = e, this.map = new Map(), this.descriptionMap = new Map(), e.forEach((t, n) => {
            this.populateDescriptionMap(t, n);
            const i = t.map.entries();
            let r = i.next();
            for (; !r.done;) {
              const s = r.value[1],
                o = r.value[0];
              let a = this.map.get(o);
              if (a || (a = [], this.map.set(o, a)), a.length > 0 && a[0].type === JEe.Replace) {
                r = i.next();
                continue;
              }
              const c = {
                extensionIdentifier: n,
                value: s.value,
                type: s.type,
                scope: s.scope,
                variable: s.variable,
                options: s.options
              };
              c.scope || delete c.scope, a.unshift(c), r = i.next();
            }
          });
        }
        async applyToProcessEnvironment(e, t, n) {
          let i;
          Ho && (i = {}, Object.keys(e).forEach(r => i[r.toLowerCase()] = r));
          for (const [r, s] of this.getVariableMap(t)) {
            const o = Ho && i[r.toLowerCase()] || r;
            for (const a of s) {
              const c = n ? await n(a.value) : a.value;
              if (a.options?.applyAtProcessCreation ?? !0) switch (a.type) {
                case JEe.Append:
                  e[o] = (e[o] || "") + c;
                  break;
                case JEe.Prepend:
                  e[o] = c + (e[o] || "");
                  break;
                case JEe.Replace:
                  e[o] = c;
                  break;
              }
              if (a.options?.applyAtShellIntegration ?? !1) {
                const l = `VSCODE_ENV_${yop.get(a.type)}`;
                e[l] = (e[l] ? e[l] + ":" : "") + r + "=" + this._encodeColons(c);
              }
            }
          }
        }
        _encodeColons(e) {
          return e.replaceAll(":", "\\x3a");
        }
        diff(e, t) {
          const n = new Map(),
            i = new Map(),
            r = new Map();
          if (e.getVariableMap(t).forEach((s, o) => {
            const a = this.getVariableMap(t).get(o),
              c = bop(s, a);
            c && n.set(o, c);
          }), this.getVariableMap(t).forEach((s, o) => {
            const a = e.getVariableMap(t).get(o),
              c = bop(s, a);
            c && r.set(o, c);
          }), this.getVariableMap(t).forEach((s, o) => {
            const a = e.getVariableMap(t).get(o),
              c = wz_(s, a);
            c && i.set(o, c);
          }), !(n.size === 0 && i.size === 0 && r.size === 0)) return {
            added: n,
            changed: i,
            removed: r
          };
        }
        getVariableMap(e) {
          const t = new Map();
          for (const n of this.map.values()) {
            const i = n.filter(r => _op(r, e));
            i.length > 0 && t.set(i[0].variable, i);
          }
          return t;
        }
        getDescriptionMap(e) {
          const t = new Map();
          for (const n of this.descriptionMap.values()) {
            const i = n.filter(r => _op(r, e, !0));
            for (const r of i) t.set(r.extensionIdentifier, r.description);
          }
          return t;
        }
        populateDescriptionMap(e, t) {
          if (!e.descriptionMap) return;
          const n = e.descriptionMap.entries();
          let i = n.next();
          for (; !i.done;) {
            const r = i.value[1],
              s = i.value[0];
            let o = this.descriptionMap.get(s);
            o || (o = [], this.descriptionMap.set(s, o));
            const a = {
              extensionIdentifier: t,
              scope: r.scope,
              description: r.description
            };
            a.scope || delete a.scope, o.push(a), i = n.next();
          }
        }
      };
    }
  }),
  kdr,
  kop,
  wdr,
  Cz_ = W({
    "terminalProcessManager.js"() {
      "use strict";

      I(), Ct(), we(), hi(), qn(), ut(), b8n(), Sn(), nt(), Xa(), voe(), yz_(), AXt(), Tw(), Sz_(), di(), kz_(), rg(), z8n(), Sop(), j8n(), fT(), vdr(), tj(), jr(), L8(), Tu(), Mp(), Zp(), tr(), eo(), Jt(), ro(), V8n(), L$e(), kdr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
          super(), this._instanceId = e, this._historyService = r, this._instantiationService = s, this._logService = o, this._workspaceContextService = a, this._configurationResolverService = c, this._workbenchEnvironmentService = l, this._productService = u, this._remoteAgentService = h, this._pathService = p, this._environmentVariableService = g, this._terminalConfigurationService = f, this._terminalProfileResolverService = v, this._configurationService = b, this._terminalInstanceService = y, this._notificationService = w, this.processState = 1, this.capabilities = this._register(new wEt()), this._isDisposed = !1, this._process = null, this._processType = 0, this._preLaunchInputQueue = [], this._environmentVariableCollectionListener = this._register(new on()), this._hasWrittenData = !1, this._hasChildProcesses = !1, this._ptyResponsiveListener = this._register(new on()), this._ptyListenersAttached = !1, this._processListeners = this._register(new on()), this._isDisconnected = !1, this._dimensions = {
            cols: 0,
            rows: 0
          }, this._onPtyDisconnect = this._register(new be()), this.onPtyDisconnect = this._onPtyDisconnect.event, this._onPtyReconnect = this._register(new be()), this.onPtyReconnect = this._onPtyReconnect.event, this._onProcessReady = this._register(new be()), this.onProcessReady = this._onProcessReady.event, this._onProcessStateChange = this._register(new be()), this.onProcessStateChange = this._onProcessStateChange.event, this._onBeforeProcessData = this._register(new be()), this.onBeforeProcessData = this._onBeforeProcessData.event, this._onProcessData = this._register(new be()), this.onProcessData = this._onProcessData.event, this._onProcessReplayComplete = this._register(new be()), this.onProcessReplayComplete = this._onProcessReplayComplete.event, this._onDidChangeProperty = this._register(new be()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onEnvironmentVariableInfoChange = this._register(new be()), this.onEnvironmentVariableInfoChanged = this._onEnvironmentVariableInfoChange.event, this._onProcessExit = this._register(new be()), this.onProcessExit = this._onProcessExit.event, this._onRestoreCommands = this._register(new be()), this.onRestoreCommands = this._onRestoreCommands.event, this._cwdWorkspaceFolder = fdr(t, this._workspaceContextService, this._historyService), this.ptyProcessReady = this._createPtyProcessReadyPromise(), this._ackDataBufferer = new kop(E => this._process?.acknowledgeDataEvent(E)), this._dataFilter = this._register(this._instantiationService.createInstance(wdr)), this._register(this._dataFilter.onProcessData(E => {
            const A = {
              data: typeof E == "string" ? E : E.data
            };
            this._onBeforeProcessData.fire(A), A.data && A.data.length > 0 && (typeof E != "string" && (E.data = A.data), this._onProcessData.fire(typeof E != "string" ? E : {
              data: A.data,
              trackCommit: !1
            }));
          })), t && typeof t == "object" ? this.remoteAuthority = HWt(t) : this.remoteAuthority = this._workbenchEnvironmentService.remoteAuthority, n && (this._extEnvironmentVariableCollection = new eUo(n), this._environmentVariableCollectionListener.value = this._environmentVariableService.onDidChangeCollections(E => this._onEnvironmentVariableCollectionChange(E)), this.environmentVariableInfo = this._instantiationService.createInstance(JXt, this._extEnvironmentVariableCollection), this._onEnvironmentVariableInfoChange.fire(this.environmentVariableInfo)), this.shellIntegrationNonce = i ?? zn();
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
        async freePortKillProcess(e) {
          try {
            this._process?.freePortKillProcess && (await this._process?.freePortKillProcess(e));
          } catch (t) {
            this._notificationService.notify({
              message: k(10347, null, e, t),
              severity: Ws.Warning
            });
          }
        }
        dispose(e = !1) {
          this._isDisposed = !0, this._processListeners.clear(), this._process && (this._setProcessState(5), this._process.shutdown(e), this._process = null), super.dispose();
        }
        _createPtyProcessReadyPromise() {
          return new Promise(e => {
            const t = It.once(this.onProcessReady)(() => {
              this._logService.debug(`Terminal process ready (shellProcessId: ${this.shellProcessId})`), this._store.delete(t), e(void 0);
            });
            this._store.add(t);
          });
        }
        async detachFromProcess(e) {
          await this._process?.detach?.(e), this._process = null;
        }
        async createProcess(e, t, n, i = !0) {
          this._shellLaunchConfig = e, this._dimensions.cols = t, this._dimensions.rows = n;
          let r;
          if (e.customPtyImplementation) this._processType = 1, r = e.customPtyImplementation(this._instanceId, t, n);else {
            const a = await this._terminalInstanceService.getBackend(this.remoteAuthority);
            if (!a) throw new Error(`No terminal backend registered for remote authority '${this.remoteAuthority}'`);
            this.backend = a;
            const c = aop(this._cwdWorkspaceFolder, await this._terminalProfileResolverService.getEnvironment(this.remoteAuthority), this._configurationResolverService);
            if (this.userHome = this._pathService.resolvedUserHome?.fsPath, this.os = dp, this.remoteAuthority) {
              const l = await this._pathService.userHome();
              this.userHome = l.path;
              const u = await this._remoteAgentService.getEnvironment();
              if (!u) throw new Error(`Failed to get remote environment for remote authority "${this.remoteAuthority}"`);
              this.userHome = u.userHome.path, this.os = u.os;
              const h = await this._resolveEnvironment(a, c, e),
                p = (this._configurationService.getValue("task.reconnection") && e.reconnectionProperties || !e.isFeatureTerminal) && this._terminalConfigurationService.config.enablePersistentSessions && !e.isTransient;
              if (e.attachPersistentProcess) {
                const g = e.attachPersistentProcess.findRevivedId ? await a.attachToRevivedProcess(e.attachPersistentProcess.id) : await a.attachToProcess(e.attachPersistentProcess.id);
                g ? r = g : (this._logService.warn("Attach to process failed for terminal", e.attachPersistentProcess), e.attachPersistentProcess = void 0);
              }
              if (!r) {
                await this._terminalProfileResolverService.resolveShellLaunchConfig(e, {
                  remoteAuthority: this.remoteAuthority,
                  os: this.os
                });
                const g = {
                  shellIntegration: {
                    enabled: this._configurationService.getValue("terminal.integrated.shellIntegration.enabled"),
                    suggestEnabled: this._configurationService.getValue(PYt.SuggestEnabled),
                    nonce: this.shellIntegrationNonce
                  },
                  windowsEnableConpty: this._terminalConfigurationService.config.windowsEnableConpty,
                  windowsUseConptyDll: this._terminalConfigurationService.config.windowsUseConptyDll ?? !1,
                  environmentVariableCollections: this._extEnvironmentVariableCollection?.collections ? Zsp(this._extEnvironmentVariableCollection.collections) : void 0,
                  workspaceFolder: this._cwdWorkspaceFolder
                };
                try {
                  r = await a.createProcess(e, "", t, n, this._terminalConfigurationService.config.unicodeVersion, h, g, p);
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
              if (e.attachPersistentProcess) {
                const l = e.attachPersistentProcess.findRevivedId ? await a.attachToRevivedProcess(e.attachPersistentProcess.id) : await a.attachToProcess(e.attachPersistentProcess.id);
                l ? r = l : (this._logService.warn("Attach to process failed for terminal", e.attachPersistentProcess), e.attachPersistentProcess = void 0);
              }
              r || (r = await this._launchLocalProcess(a, e, t, n, this.userHome, c)), this._isDisposed || this._setupPtyHostListeners(a);
            }
          }
          if (this._isDisposed) {
            r.shutdown(!1), r?.dispose?.();
            return;
          }
          this._process = r, this._setProcessState(2), (this.os === Wl.Linux || this.os === Wl.Macintosh) && this.capabilities.add(1, new mop(this._process)), this._dataFilter.newProcess(this._process, i);
          const s = this._processListeners.value = new We();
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
            value: c
          }) => {
            switch (a) {
              case "hasChildProcesses":
                this._hasChildProcesses = c;
                break;
            }
            this._onDidChangeProperty.fire({
              type: a,
              value: c
            });
          })), r.onProcessReplayComplete && s.add(r.onProcessReplayComplete(() => this._onProcessReplayComplete.fire())), r.onRestoreCommands && s.add(r.onRestoreCommands(a => this._onRestoreCommands.fire(a))), setTimeout(() => {
            this.processState === 2 && this._setProcessState(3);
          }, 500);
          const o = await r.start();
          if (o) return o;
          YO(ua(), () => {
            this.backend?.getLatency().then(a => {
              this._logService.info(`Latency measurements for ${this.remoteAuthority ?? "local"} backend
${a.map(c => `${c.label}: ${c.latency.toFixed(2)}ms`).join(`
`)}`);
            });
          });
        }
        async relaunch(e, t, n, i) {
          return this.ptyProcessReady = this._createPtyProcessReadyPromise(), this._logService.trace(`Relaunching terminal instance ${this._instanceId}`), this._isDisconnected && (this._isDisconnected = !1, this._onPtyReconnect.fire()), this._hasWrittenData = !1, this.createProcess(e, t, n, i);
        }
        async _resolveEnvironment(e, t, n) {
          const i = fdr(n.cwd, this._workspaceContextService, this._historyService),
            r = Ho ? "windows" : Di ? "osx" : "linux",
            s = this._configurationService.getValue(`terminal.integrated.env.${r}`);
          let o;
          n.useShellEnvironment ? o = await e.getShellEnvironment() : o = await this._terminalProfileResolverService.getEnvironment(this.remoteAuthority);
          const a = await cop(n, s, t, this._productService.version, this._terminalConfigurationService.config.detectLocale, o);
          return this._environmentVariableCollectionListener.clear(), !this._isDisposed && eop(n) && (this._extEnvironmentVariableCollection = this._environmentVariableService.mergedCollection, this._environmentVariableCollectionListener.value = this._environmentVariableService.onDidChangeCollections(c => this._onEnvironmentVariableCollectionChange(c)), await this._extEnvironmentVariableCollection.applyToProcessEnvironment(a, {
            workspaceFolder: i
          }, t), this._extEnvironmentVariableCollection.getVariableMap({
            workspaceFolder: i
          }).size && (this.environmentVariableInfo = this._instantiationService.createInstance(JXt, this._extEnvironmentVariableCollection), this._onEnvironmentVariableInfoChange.fire(this.environmentVariableInfo))), a;
        }
        async _launchLocalProcess(e, t, n, i, r, s) {
          await this._terminalProfileResolverService.resolveShellLaunchConfig(t, {
            remoteAuthority: void 0,
            os: dp
          });
          const o = this._historyService.getLastActiveWorkspaceRoot(ft.file),
            a = await pz_(t, r, s, o, this._terminalConfigurationService.config.cwd, this._logService),
            c = await this._resolveEnvironment(e, s, t),
            l = {
              shellIntegration: {
                enabled: this._configurationService.getValue("terminal.integrated.shellIntegration.enabled"),
                suggestEnabled: this._configurationService.getValue(PYt.SuggestEnabled),
                nonce: this.shellIntegrationNonce
              },
              windowsEnableConpty: this._terminalConfigurationService.config.windowsEnableConpty,
              windowsUseConptyDll: this._terminalConfigurationService.config.windowsUseConptyDll ?? !1,
              environmentVariableCollections: this._extEnvironmentVariableCollection ? Zsp(this._extEnvironmentVariableCollection.collections) : void 0,
              workspaceFolder: this._cwdWorkspaceFolder
            },
            u = (this._configurationService.getValue("task.reconnection") && t.reconnectionProperties || !t.isFeatureTerminal) && this._terminalConfigurationService.config.enablePersistentSessions && !t.isTransient;
          return await e.createProcess(t, a, n, i, this._terminalConfigurationService.config.unicodeVersion, c, l, u);
        }
        _setupPtyHostListeners(e) {
          this._ptyListenersAttached || (this._ptyListenersAttached = !0, this._register(e.onPtyHostUnresponsive(() => {
            this._isDisconnected = !0, this._onPtyDisconnect.fire();
          })), this._ptyResponsiveListener.value = e.onPtyHostResponsive(() => {
            this._isDisconnected = !1, this._onPtyReconnect.fire();
          }), this._register(e.onPtyHostRestart(async () => {
            if (this._isDisconnected || (this._isDisconnected = !0, this._onPtyDisconnect.fire()), this._ptyResponsiveListener.clear(), this._shellLaunchConfig) if (this._shellLaunchConfig.isFeatureTerminal && !this.reconnectionProperties) this._onExit(-1);else {
              const t = k(10348, null);
              this._onProcessData.fire({
                data: Dye(t, {
                  loudFormatting: !0
                }),
                trackCommit: !1
              }), await this.relaunch(this._shellLaunchConfig, this._dimensions.cols, this._dimensions.rows, !1);
            }
          })), this._register(en(() => {
            this.ptyProcessReady = void 0;
          })));
        }
        async getBackendOS() {
          let e = dp;
          if (this.remoteAuthority) {
            const t = await this._remoteAgentService.getEnvironment();
            if (!t) throw new Error(`Failed to get remote environment for remote authority "${this.remoteAuthority}"`);
            e = t.os;
          }
          return e;
        }
        setDimensions(e, t, n) {
          if (n) {
            this._resize(e, t);
            return;
          }
          if (this._store.isDisposed) return Promise.resolve();
          if (!this.ptyProcessReady) throw new Error("TerminalProcessManager.setDimensions called before initialization");
          return this.ptyProcessReady.then(() => this._resize(e, t));
        }
        async setUnicodeVersion(e) {
          return this._process?.setUnicodeVersion(e);
        }
        _resize(e, t) {
          if (this._process) {
            try {
              this._process.resize(e, t);
            } catch (n) {
              if (n.code !== "EPIPE" && n.code !== "ERR_IPC_CHANNEL_CLOSED") throw n;
            }
            this._dimensions.cols = e, this._dimensions.rows = t;
          }
        }
        async write(e) {
          await this.ptyProcessReady, this._dataFilter.disableSeamlessRelaunch(), this._hasWrittenData = !0, this.shellProcessId || this._processType === 1 ? this._process && this._process.input(e) : this._preLaunchInputQueue.push(e);
        }
        async sendSignal(e) {
          await this.ptyProcessReady, this._process && this._process.sendSignal(e);
        }
        async processBinary(e) {
          await this.ptyProcessReady, this._dataFilter.disableSeamlessRelaunch(), this._hasWrittenData = !0, this._process?.processBinary(e);
        }
        get initialCwd() {
          return this._initialCwd ?? "";
        }
        async refreshProperty(e) {
          if (!this._process) throw new Error("Cannot refresh property when process is not set");
          return this._process.refreshProperty(e);
        }
        async updateProperty(e, t) {
          return this._process?.updateProperty(e, t);
        }
        acknowledgeDataEvent(e) {
          this._ackDataBufferer.ack(e);
        }
        _onExit(e) {
          this._process = null, this.processState === 2 && this._setProcessState(4), this.processState === 3 && this._setProcessState(6), this._onProcessExit.fire(e);
        }
        _setProcessState(e) {
          this.processState = e, this._onProcessStateChange.fire();
        }
        _onEnvironmentVariableCollectionChange(e) {
          const t = this._extEnvironmentVariableCollection.diff(e, {
            workspaceFolder: this._cwdWorkspaceFolder
          });
          if (t === void 0) {
            this.environmentVariableInfo instanceof q8n && (this.environmentVariableInfo = this._instantiationService.createInstance(JXt, this._extEnvironmentVariableCollection), this._onEnvironmentVariableInfoChange.fire(this.environmentVariableInfo));
            return;
          }
          this.environmentVariableInfo = this._instantiationService.createInstance(q8n, t, this._instanceId, e), this._onEnvironmentVariableInfoChange.fire(this.environmentVariableInfo);
        }
        async clearBuffer() {
          this._process?.clearBuffer?.();
        }
      }, kdr = re([C(4, h0), C(5, wt), C(6, FN), C(7, ei), C(8, _z), C(9, nr), C(10, Ko), C(11, Jd), C(12, ql), C(13, eZt), C(14, N8), C(15, lne), C(16, qt), C(17, dz), C(18, pi)], kdr), kop = class {
        constructor(e) {
          this._callback = e, this._unsentCharCount = 0;
        }
        ack(e) {
          for (this._unsentCharCount += e; this._unsentCharCount > 5e3;) this._unsentCharCount -= 5e3, this._callback(5e3);
        }
      }, wdr = class extends Ee {
        constructor(e) {
          super(), this._logService = e, this._firstDisposable = this._register(new on()), this._secondDisposable = this._register(new on()), this._dataListener = this._register(new on()), this._disableSeamlessRelaunch = !1, this._onProcessData = this._register(new be());
        }
        get onProcessData() {
          return this._onProcessData.event;
        }
        newProcess(e, t) {
          if (this._dataListener.clear(), this._activeProcess?.shutdown(!1), this._activeProcess = e, !this._firstRecorder || !t || this._disableSeamlessRelaunch) {
            [this._firstRecorder, this._firstDisposable.value] = this._createRecorder(e), this._disableSeamlessRelaunch && t && this._onProcessData.fire("\x1Bc"), this._dataListener.value = e.onProcessData(n => this._onProcessData.fire(n)), this._disableSeamlessRelaunch = !1;
            return;
          }
          this._secondRecorder && this.triggerSwap(), this._swapTimeout = rn.setTimeout(() => this.triggerSwap(), 3e3), this._dataListener.clear(), this._firstDisposable.clear(), [this._secondRecorder, this._secondDisposable.value] = this._createRecorder(e);
        }
        disableSeamlessRelaunch() {
          this._disableSeamlessRelaunch = !0, this._stopRecording(), this.triggerSwap();
        }
        triggerSwap() {
          if (this._swapTimeout && (rn.clearTimeout(this._swapTimeout), this._swapTimeout = void 0), !this._firstRecorder) return;
          if (!this._secondRecorder) {
            this._firstRecorder = void 0, this._firstDisposable.clear();
            return;
          }
          const e = this._getDataFromRecorder(this._firstRecorder),
            t = this._getDataFromRecorder(this._secondRecorder);
          e === t ? this._logService.trace("Seamless terminal relaunch - identical content") : (this._logService.trace("Seamless terminal relaunch - resetting content"), this._onProcessData.fire({
            data: `\x1Bc${t}`,
            trackCommit: !1
          })), this._dataListener.value = this._activeProcess.onProcessData(n => this._onProcessData.fire(n)), this._firstRecorder = this._secondRecorder, this._firstDisposable.value = this._secondDisposable.clearAndLeak(), this._secondRecorder = void 0;
        }
        dispose() {
          this._swapTimeout && (rn.clearTimeout(this._swapTimeout), this._swapTimeout = void 0), this._dataListener.clear(), this._firstDisposable.clear(), this._secondDisposable.clear(), this._activeProcess = void 0, super.dispose();
        }
        _stopRecording() {
          this._swapTimeout || (this._firstRecorder = void 0, this._firstDisposable.clear(), this._secondRecorder = void 0, this._secondDisposable.clear());
        }
        _createRecorder(e) {
          const t = new gop(0, 0),
            n = e.onProcessData(i => t.handleData(typeof i == "string" ? i : i.data));
          return [t, n];
        }
        _getDataFromRecorder(e) {
          return e.generateReplayEventSync().events.filter(t => !!t.data).map(t => t.data).join("");
        }
      }, wdr = re([C(0, FN)], wdr);
    }
  }),
  wop,
  Tz_ = W({
    "terminalResizeDebouncer.js"() {
      "use strict";

      I(), Jt(), gn(), we(), wop = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this._isVisible = e, this._getXterm = t, this._resizeBothCallback = n, this._resizeXCallback = i, this._resizeYCallback = r, this._latestX = 0, this._latestY = 0, this._resizeXJob = this._register(new on()), this._resizeYJob = this._register(new on()), this._debounceResizeXScheduler = this._register(new sc(() => this._resizeXCallback(this._latestX), 100));
        }
        async resize(e, t, n) {
          if (this._store.isDisposed) return;
          if (this._latestX = e, this._latestY = t, n || this._getXterm().raw.buffer.normal.length < 200) {
            this._resizeXJob.clear(), this._resizeYJob.clear(), this._debounceResizeXScheduler.cancel(), this._resizeBothCallback(e, t);
            return;
          }
          const i = Ii(this._getXterm().raw.element);
          if (i && !this._isVisible()) {
            this._resizeXJob.value || (this._resizeXJob.value = YO(i, async () => {
              this._store.isDisposed || (this._resizeXCallback(this._latestX), this._resizeXJob.clear());
            })), this._resizeYJob.value || (this._resizeYJob.value = YO(i, async () => {
              this._store.isDisposed || (this._resizeYCallback(this._latestY), this._resizeYJob.clear());
            }));
            return;
          }
          this._resizeYCallback(t), this._latestX = e, this._debounceResizeXScheduler.schedule();
        }
        flush() {
          this._store.isDisposed || (this._resizeXJob.value || this._resizeYJob.value || this._debounceResizeXScheduler.isScheduled()) && (this._resizeXJob.clear(), this._resizeYJob.clear(), this._debounceResizeXScheduler.cancel(), this._resizeBothCallback(this._latestX, this._latestY));
        }
      };
    }
  }),
  Cop,
  Ez_ = W({
    "lineDataEventAddon.js"() {
      "use strict";

      I(), Ct(), we(), qn(), Cop = class extends Ee {
        constructor(e) {
          super(), this._initializationPromise = e, this._isOsSet = !1, this._onLineData = this._register(new be()), this.onLineData = this._onLineData.event;
        }
        async activate(e) {
          this._xterm = e;
          const t = e.buffer;
          await this._initializationPromise, this._register(e.onLineFeed(() => {
            const n = t.active.getLine(t.active.baseY + t.active.cursorY);
            n && !n.isWrapped && this._sendLineData(t.active, t.active.baseY + t.active.cursorY - 1);
          })), this._register(en(() => {
            this._sendLineData(t.active, t.active.baseY + t.active.cursorY);
          }));
        }
        setOperatingSystem(e) {
          if (!(this._isOsSet || !this._xterm) && (this._isOsSet = !0, e === Wl.Windows)) {
            const t = this._xterm;
            this._register(t.parser.registerCsiHandler({
              final: "H"
            }, () => {
              const n = t.buffer;
              return this._sendLineData(n.active, n.active.baseY + n.active.cursorY), !1;
            }));
          }
        }
        _sendLineData(e, t) {
          let n = e.getLine(t);
          if (!n) return;
          let i = n.translateToString(!0);
          for (; t > 0 && n.isWrapped && (n = e.getLine(--t), !!n);) i = n.translateToString(!1) + i;
          this._onLineData.fire(i);
        }
      };
    }
  });
function Top(e, t, n, i, r, s) {
  if (!n || !r || i === void 0 || s === void 0) return "";
  let o = "";
  for (let a = n.line; a <= r.line; a++) {
    const c = e.getLine(a);
    c && (o += c.translateToString(!0, a === n.line ? i : 0, a === r.line ? s : t));
  }
  return o;
}
function Eop(e, t, n, i) {
  const r = Math.max(2048 / i * 2);
  n = Math.min(n, t + r);
  let s = "";
  for (let o = t; o <= n; o++) {
    const a = e.getLine(o);
    a && (s += a.translateToString(!0, 0, i));
  }
  return s;
}
function Iz_(e) {
  if (!e.multiline) return 1;
  const t = e.source;
  let n = 1,
    i = t.indexOf("\\n");
  for (; i !== -1;) n++, i = t.indexOf("\\n", i + 1);
  return n;
}
function Iop(e, t) {
  const n = _He(e) ? e.marker : e.commandStartMarker;
  if (!n || !e.promptStartMarker) return 1;
  let i = 1,
    r = e.promptStartMarker.line;
  for (; r < n.line && (t.getLine(r)?.translateToString(!0) ?? "").length === 0;) r++;
  return i = n.line - r + 1, i;
}
function xop(e) {
  const t = _He(e) ? e.marker : e.commandStartMarker,
    n = _He(e) ? e.executedMarker : e.commandExecutedMarker;
  if (!t || !n) return 1;
  let r = Math.max(n.line, t.line) - t.line + 1;
  return (_He(e) ? e.executedX : e.commandExecutedX) === 0 && r--, r;
}
function _He(e) {
  return !!e.hasOutput;
}