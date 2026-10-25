var JWn = class extends oLb {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
    super(i, n, p, a, g, t), this._lifecycleService = e, this._localPtyService = i, this._labelService = r, this._shellEnvironmentService = s, this._storageService = o, this._configurationResolverService = a, this._configurationService = l, this._productService = c, this._historyService = u, this._terminalProfileResolverService = d, this._environmentVariableService = h, this._nativeHostService = f, this._remoteAgentService = _, this.remoteAuthority = void 0, this._ptys = new Map(), this._directProxyDisposables = this._register(new ei()), this._whenReady = new df(), this._onDidRequestDetach = this._register(new Ze()), this.onDidRequestDetach = this._onDidRequestDetach.event, this._register(this._lifecycleService.onDidShutdown(() => this.dispose())), this._register(this.onPtyHostRestart(() => {
      this._directProxy = void 0, this._directProxyClientEventually = void 0, this._connectToDirectProxy();
    })), this._lifecycleService instanceof Hie && this._register(this._lifecycleService.registerProcessParticipant({
      id: "terminal-pty-sessions",
      order: 2,
      start: () => {},
      stop: (b, y) => {
        if (!(this._configurationService.getValue("terminal.integrated.enablePersistentSessions") && (b === 3 || y === "no-refs"))) return this._proxy.shutdownAllForWorkspace(this._getWorkspaceId());
      }
    }));
  }
  get _proxy() {
    return this._directProxy || this._localPtyService;
  }
  get whenReady() {
    return this._whenReady.p;
  }
  setReady() {
    this._whenReady.complete();
  }
  async _connectToDirectProxy() {
    if (this._directProxyClientEventually) {
      await this._directProxyClientEventually.p;
      return;
    }
    this._logService.debug("Starting pty host");
    const t = new df();
    this._directProxyClientEventually = t;
    const e = EP.toService(vrs(this._directProxyClientEventually.p.then(n => n.getChannel(Yfs.PtyHostWindow))));
    this._directProxy = e, this._directProxyDisposables.clear(), this._remoteAgentService.getConnection()?.remoteAuthority || (await this._lifecycleService.when(3)), ad("code/terminal/willConnectPtyHost"), this._logService.trace("Renderer->PtyHost#connect: before acquirePort"), qQe("vscode:createPtyHostMessageChannel", "vscode:createPtyHostMessageChannelResult").then(n => {
      ad("code/terminal/didConnectPtyHost"), this._logService.trace("Renderer->PtyHost#connect: connection established");
      const i = new Pt();
      this._directProxyDisposables.value = i;
      const r = i.add(new Ion(n, `window:${this._nativeHostService.windowId}`));
      t.complete(r), this._onPtyHostConnected.fire(), i.add(e.onProcessData(s => this._ptys.get(s.id)?.handleData(s.event))), i.add(e.onDidChangeProperty(s => this._ptys.get(s.id)?.handleDidChangeProperty(s.property))), i.add(e.onProcessExit(s => {
        const o = this._ptys.get(s.id);
        o && (o.handleExit(s.event), this._ptys.delete(s.id));
      })), i.add(e.onProcessReady(s => this._ptys.get(s.id)?.handleReady(s.event))), i.add(e.onProcessReplay(s => this._ptys.get(s.id)?.handleReplay(s.event))), i.add(e.onProcessOrphanQuestion(s => this._ptys.get(s.id)?.handleOrphanQuestion())), i.add(e.onDidRequestDetach(s => this._onDidRequestDetach.fire(s))), this.getEnvironment();
    });
  }
  async requestDetachInstance(t, e) {
    return this._proxy.requestDetachInstance(t, e);
  }
  async acceptDetachInstanceReply(t, e) {
    if (!e) {
      this._logService.warn("Cannot attach to feature terminals, custom pty terminals, or those without a persistentProcessId");
      return;
    }
    return this._proxy.acceptDetachInstanceReply(t, e);
  }
  async persistTerminalState() {
    const t = Array.from(this._ptys.keys()),
      e = await this._proxy.serializeTerminalState(t);
    this._storageService.store("terminal.integrated.bufferState", e, 1, 1);
  }
  async updateTitle(t, e, n) {
    await this._proxy.updateTitle(t, e, n);
  }
  async updateIcon(t, e, n, i) {
    await this._proxy.updateIcon(t, e, n, i);
  }
  async updateProperty(t, e, n) {
    return this._proxy.updateProperty(t, e, n);
  }
  async createProcess(t, e, n, i, r, s, o, a) {
    await this._connectToDirectProxy();
    const l = await this._shellEnvironmentService.getShellEnv(),
      c = await this._proxy.createProcess(t, e, n, i, r, s, l, o, a, this._getWorkspaceId(), this._getWorkspaceName()),
      u = new foy(c, a, this._proxy);
    return this._ptys.set(c, u), u;
  }
  async attachToProcess(t) {
    await this._connectToDirectProxy();
    try {
      await this._proxy.attachToProcess(t);
      const e = new foy(t, !0, this._proxy);
      return this._ptys.set(t, e), e;
    } catch (e) {
      this._logService.warn(`Couldn't attach to process ${e.message}`);
    }
  }
  async attachToRevivedProcess(t) {
    await this._connectToDirectProxy();
    try {
      const e = await this._proxy.getRevivedPtyNewId(this._getWorkspaceId(), t);
      return e === void 0 ? void 0 : await this.attachToProcess(e);
    } catch (e) {
      this._logService.warn(`Couldn't attach to process ${e.message}`);
    }
  }
  async listProcesses() {
    return await this._connectToDirectProxy(), this._proxy.listProcesses();
  }
  async getLatency() {
    const t = [],
      e = new eT();
    this._directProxy && (await this._directProxy.getLatency(), e.stop(), t.push({
      label: "window<->ptyhost (message port)",
      latency: e.elapsed()
    }), e.reset());
    const n = await this._localPtyService.getLatency();
    return e.stop(), t.push({
      label: "window<->ptyhostservice<->ptyhost",
      latency: e.elapsed()
    }), [...t, ...n];
  }
  async getPerformanceMarks() {
    return this._proxy.getPerformanceMarks();
  }
  async reduceConnectionGraceTime() {
    this._proxy.reduceConnectionGraceTime();
  }
  async getDefaultSystemShell(t) {
    return this._proxy.getDefaultSystemShell(t);
  }
  async getProfiles(t, e, n) {
    return this._localPtyService.getProfiles(this._workspaceContextService.getWorkspace().id, t, e, n) || [];
  }
  async getEnvironment() {
    return this._proxy.getEnvironment();
  }
  async getShellEnvironment() {
    return this._shellEnvironmentService.getShellEnv();
  }
  async getWslPath(t, e) {
    return this._proxy.getWslPath(t, e);
  }
  async setTerminalLayoutInfo(t) {
    const e = {
      workspaceId: this._getWorkspaceId(),
      tabs: t ? t.tabs : []
    };
    await this._proxy.setTerminalLayoutInfo(e), this._storageService.store("terminal.integrated.layoutInfo", JSON.stringify(e), 1, 1);
  }
  async getTerminalLayoutInfo() {
    const t = this._getWorkspaceId(),
      e = {
        workspaceId: t
      },
      n = this._storageService.get("terminal.integrated.bufferState", 1),
      i = this._deserializeTerminalState(n);
    if (i && i.length > 0) try {
      const r = this._historyService.getLastActiveWorkspaceRoot(),
        s = r ? this._workspaceContextService.getWorkspaceFolder(r) ?? void 0 : void 0,
        o = rrg(s, await this._terminalProfileResolverService.getEnvironment(this.remoteAuthority), this._configurationResolverService);
      ad("code/terminal/willGetReviveEnvironments"), await Promise.all(i.map(l => new Promise(c => {
        this._resolveEnvironmentForRevive(o, l.shellLaunchConfig).then(u => {
          l.processLaunchConfig.env = u, c();
        });
      }))), ad("code/terminal/didGetReviveEnvironments"), ad("code/terminal/willReviveTerminalProcesses"), await this._proxy.reviveTerminalProcesses(t, i, Intl.DateTimeFormat().resolvedOptions().locale), ad("code/terminal/didReviveTerminalProcesses"), this._storageService.remove("terminal.integrated.bufferState", 1);
      const a = this._storageService.get("terminal.integrated.layoutInfo", 1);
      a && (ad("code/terminal/willSetTerminalLayoutInfo"), await this._proxy.setTerminalLayoutInfo(JSON.parse(a)), ad("code/terminal/didSetTerminalLayoutInfo"), this._storageService.remove("terminal.integrated.layoutInfo", 1));
    } catch (r) {
      this._logService.warn("LocalTerminalBackend#getTerminalLayoutInfo Error", r && typeof r == "object" && "message" in r ? r.message : r);
    }
    return this._proxy.getTerminalLayoutInfo(e);
  }
  async _resolveEnvironmentForRevive(t, e) {
    const n = La ? "windows" : vr ? "osx" : "linux",
      i = this._configurationService.getValue(`terminal.integrated.env.${n}`),
      r = await (e.useShellEnvironment ? this.getShellEnvironment() : this.getEnvironment()),
      s = await srg(e, i, t, this._productService.version, this._configurationService.getValue("terminal.integrated.detectLocale"), r);
    if (Qig(e)) {
      const o = sys(e.cwd, this._workspaceContextService, this._historyService);
      await this._environmentVariableService.mergedCollection.applyToProcessEnvironment(s, {
        workspaceFolder: o
      }, t);
    }
    return s;
  }
  _getWorkspaceName() {
    return this._labelService.getWorkspaceLabel(this._workspaceContextService.getWorkspace());
  }
  installAutoReply(t, e) {
    return this._proxy.installAutoReply(t, e);
  }
  uninstallAllAutoReplies() {
    return this._proxy.uninstallAllAutoReplies();
  }
};
Ae([cl], JWn.prototype, "getEnvironment", null), Ae([cl], JWn.prototype, "getShellEnvironment", null), JWn = Ae([F(0, kr), F(1, Cp), F(2, K4), F(3, Nwl), F(4, Kp), F(5, Tlt), F(6, yi), F(7, rme), F(8, fi), F(9, _c), F(10, hI), F(11, hTe), F(12, mDn), F(13, hI), F(14, Ah), F(15, zD), F(16, Fh)], JWn), E(), Ve(), qt(), KIt(), Un(), kt(), rp(), If(), Ja(), wu(), er(), ao();
var szx = class {
    constructor() {
      this.onDidDisposeSession = void 0;
    }
    getTerminalInstance(t) {}
    getSessionIdForInstance(t) {}
    getLastLineNumber(t) {
      return 0;
    }
    async startSession(t, e) {
      throw new Error("Terminal execution service is disabled in glass mode");
    }
    endSession(t) {}
    leakSession(t) {}
    cancelStream(t) {}
    async *executeStream(t, e, n) {
      throw new Error("Terminal execution service is disabled in glass mode");
    }
    async getOrCreatePersistentAITerminal(t) {
      throw new Error("Terminal execution service is disabled in glass mode");
    }
    async createBackgroundAITerminal(t, e, n) {
      throw new Error("Terminal execution service is disabled in glass mode");
    }
    getServiceVersion() {
      return "v2";
    }
  },
  qmu = class extends at {
    constructor(t, e, n, i, r, s, o) {
      if (super(), this._instantiationService = t, this._metricsService = e, this._remoteAgentService = n, this._environmentService = i, this._reactiveStorageService = r, this._shellExecService = s, this._storageService = o, this._isInitialized = !1, this._onDidChangeServiceVersion = this._register(new Ze()), this.onDidChangeServiceVersion = this._onDidChangeServiceVersion.event, this._environmentService.isGlass) {
        this._delegate = new szx(), this._delegateVersion = this._delegate.getServiceVersion(), this._initializationPromise = Promise.resolve(), this._isInitialized = !0;
        return;
      }
      const a = this._getCachedV3HealthCheckResult(),
        l = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1;
      a === !0 && !l ? (this._delegate = this._instantiationService.invokeFunction(c => c.get(zer)), this._delegateVersion = "v3") : (this._delegate = this._instantiationService.invokeFunction(c => c.get(qio)), this._delegateVersion = "v2"), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool],
        onChange: ({
          deps: c,
          prevDeps: u
        }) => {
          const d = c[0],
            h = u?.[0];
          d !== h && (console.log("[TerminalExecutionServiceProxy] Legacy terminal tool setting changed to:", d), this._updateDelegateBasedOnSettings().catch(p => {
            console.error("[TerminalExecutionServiceProxy] Failed to update delegate based on settings:", p), this._metricsService.increment({
              stat: "terminal_execution_service.update_delegate_error",
              tags: {
                source: "settings_listener"
              }
            });
          }));
        }
      })), this._initializationPromise = this._initializeDelegate().then(() => {
        this._isInitialized = !0;
      }).catch(c => {
        this._isInitialized = !0, console.warn("[TerminalExecutionServiceProxy] Failed to complete async initialization:", c), this._metricsService.increment({
          stat: "terminal_execution_service.init_error",
          tags: {
            phase: "async_init"
          }
        });
      });
    }
    get onDidDisposeSession() {
      return this._delegate.onDidDisposeSession;
    }
    async _ensureInitialized() {
      this._isInitialized || (await this._initializationPromise);
    }
    _getCachedV3HealthCheckResult() {
      try {
        const t = Lh(this._storageService, "terminalExecutionServiceV3HealthCheckResult");
        return t === "untested" ? void 0 : t === "passed";
      } catch (t) {
        console.debug("[TerminalExecutionServiceProxy] Failed to read cached v3 health check result:", t);
        return;
      }
    }
    _setCachedV3HealthCheckResult(t) {
      try {
        this._storageService.store("cursor/terminalExecutionServiceV3HealthCheckResult", t ? "passed" : "failed", -1, 0);
      } catch (e) {
        console.debug("[TerminalExecutionServiceProxy] Failed to cache v3 health check result:", e);
      }
    }
    async _healthCheckV3(t) {
      const e = Date.now();
      let n;
      try {
        console.log("[TerminalExecutionServiceProxy] Running v3 health check..."), n = await this._createSessionWithRetry(t, e);
        const i = await this._executeTestCommand(n, t, e),
          r = Date.now() - e;
        return i ? (console.log(`[TerminalExecutionServiceProxy] v3 health check passed (took ${r}ms)`), this._setCachedV3HealthCheckResult(!0)) : (console.warn(`[TerminalExecutionServiceProxy] v3 health check failed (took ${r}ms)`), this._setCachedV3HealthCheckResult(!1)), i;
      } catch (i) {
        const r = Date.now() - e;
        return console.warn(`[TerminalExecutionServiceProxy] v3 health check failed after ${r}ms:`, i), this._metricsService.increment({
          stat: "terminal_execution_service.v3_health_check_failed",
          tags: {
            reason: i instanceof Error ? i.message : "unknown"
          }
        }), this._setCachedV3HealthCheckResult(!1), !1;
      } finally {
        if (n) try {
          await this._shellExecService.disposeSession(n);
        } catch (i) {
          console.debug("[TerminalExecutionServiceProxy] Failed to clean up health check session:", i);
        }
      }
    }
    async _createSessionWithRetry(t, e) {
      let r = 100;
      for (let s = 0; s < 10; s++) {
        const o = Date.now() - e;
        if (o >= t) throw new Error(`Timeout waiting for extension host (${o}ms elapsed)`);
        try {
          const a = t - o,
            l = Math.min(15e3, a);
          return (await this._withTimeout(this._shellExecService.createSession(), l, `createSession timeout after ${l}ms`)).sessionId;
        } catch (a) {
          const l = a instanceof Error ? a : new Error(String(a));
          if (!l.message.includes("not initialized")) throw l;
          const c = Date.now() - e,
            u = t - c;
          if (s >= 9 || u <= r) throw new Error(`Extension host not ready after ${s + 1} attempts (${c}ms elapsed)`);
          console.debug(`[TerminalExecutionServiceProxy] Extension host not ready, retrying in ${r}ms (attempt ${s + 1}/10)...`), await new Promise(d => setTimeout(d, r)), r = Math.min(r * 2, 1e3);
        }
      }
      throw new Error("Failed to create session: max retries exceeded");
    }
    async _executeTestCommand(t, e, n) {
      const i = Date.now() - n,
        r = e - i;
      if (r <= 0) throw new Error("No time remaining for command execution");
      let s = !1,
        o = null,
        a,
        l;
      try {
        const c = new Promise((u, d) => {
          a = this._shellExecService.onEvent(t, h => {
            h.type === "stdout" || h.type === "stderr" || h.type === "suppressed_output" ? s = !0 : h.type === "exit" && (o = h.code, l && clearTimeout(l), u(s && (o === 0 || o === null)));
          }), l = setTimeout(() => d(new Error("Command execution timeout")), r);
        });
        return this._shellExecService.execute(t, "echo test", {
          interactive: !1
        }).catch(u => {
          console.debug("[TerminalExecutionServiceProxy] Execute call failed:", u);
        }), await c;
      } finally {
        l && clearTimeout(l), a?.dispose();
      }
    }
    _withTimeout(t, e, n) {
      return Promise.race([t, new Promise((i, r) => setTimeout(() => r(new Error(n)), e))]);
    }
    async _updateDelegateBasedOnSettings() {
      await this._ensureInitialized();
      const t = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1;
      let e;
      this._environmentService.isGlass || t ? e = "v2" : e = "v3";
      const n = this.getServiceVersion();
      if (n !== e) {
        if (console.log(`[TerminalExecutionServiceProxy] Switching from ${n} to ${e}`), e === "v3") {
          if (await this._healthCheckV3(45e3)) this._delegate = this._instantiationService.invokeFunction(r => r.get(zer)), this._delegateVersion = "v3", this._metricsService.increment({
            stat: "terminal_execution_service.switched_to_v3",
            tags: {
              source: "settings_change",
              health_check: "passed"
            }
          });else {
            console.warn("[TerminalExecutionServiceProxy] Cannot switch to v3: health check failed"), this._metricsService.increment({
              stat: "terminal_execution_service.v3_switch_failed",
              tags: {
                reason: "health_check_failed",
                attempted_from: n
              }
            });
            return;
          }
        } else this._delegate = this._instantiationService.invokeFunction(i => i.get(qio)), this._delegateVersion = "v2", this._metricsService.increment({
          stat: "terminal_execution_service.switched_to_v2",
          tags: {
            source: "user_setting"
          }
        });
        this._onDidChangeServiceVersion.fire(this.getServiceVersion());
      }
    }
    async _initializeDelegate() {
      try {
        if (this._environmentService.isGlass) return;
        if (this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1) {
          console.log("[TerminalExecutionServiceProxy] Using legacy terminal tool (v2) due to user setting"), this._metricsService.increment({
            stat: "terminal_execution_service.forced_legacy"
          });
          return;
        }
        const e = await this._remoteAgentService.getEnvironment();
        if (console.log("[TerminalExecutionServiceProxy] Running health check for v3..."), await this._healthCheckV3(45e3)) {
          console.log("[TerminalExecutionServiceProxy] v3 health check passed, switching to TerminalExecutionService3");
          const i = this._delegateVersion,
            r = this._instantiationService.invokeFunction(s => s.get(zer));
          this._delegate = r, this._delegateVersion = "v3", i !== "v3" && this._onDidChangeServiceVersion.fire(this._delegateVersion), this._metricsService.increment({
            stat: "terminal_execution_service.switched_to_v3",
            tags: {
              platform: e ? "remote" : "local",
              health_check: "passed"
            }
          });
        } else {
          console.warn("[TerminalExecutionServiceProxy] v3 health check failed, staying with current version");
          const i = this.getServiceVersion();
          this._metricsService.increment({
            stat: "terminal_execution_service.v3_fallback",
            tags: {
              reason: "health_check_failed",
              staying_with_version: i
            }
          });
        }
      } catch (t) {
        console.warn("[TerminalExecutionServiceProxy] Failed during v3 initialization, keeping current delegate:", t), this._metricsService.increment({
          stat: "terminal_execution_service.v3_fallback",
          tags: {
            reason: t instanceof Error && t.message.includes("getEnvironment") ? "remote_env_error" : "initialization_error"
          }
        });
      }
    }
    getTerminalInstance(t) {
      return this._delegate.getTerminalInstance(t);
    }
    getSessionIdForInstance(t) {
      return this._delegate.getSessionIdForInstance?.(t);
    }
    getLastLineNumber(t) {
      return this._delegate.getLastLineNumber(t);
    }
    async startSession(t, e) {
      return await this._ensureInitialized(), this._delegate.startSession(t, e);
    }
    endSession(t) {
      this._delegate.endSession(t);
    }
    leakSession(t) {
      this._delegate.leakSession(t);
    }
    cancelStream(t) {
      this._delegate.cancelStream(t);
    }
    async *executeStream(t, e, n) {
      return await this._ensureInitialized(), yield* this._delegate.executeStream(t, e, n);
    }
    async getOrCreatePersistentAITerminal(t) {
      return await this._ensureInitialized(), this._delegate.getOrCreatePersistentAITerminal(t);
    }
    async createBackgroundAITerminal(t, e, n) {
      return await this._ensureInitialized(), this._delegate.createBackgroundAITerminal(t, e, n);
    }
    async createMirrorTerminal(t) {
      if (await this._ensureInitialized(), this._delegate.createMirrorTerminal) return this._delegate.createMirrorTerminal(t);
      throw new Error("Mirror terminals are only supported by terminal execution v3");
    }
    getServiceVersion() {
      return this._delegateVersion;
    }
  };
qmu = Ae([F(0, _n), F(1, Mh), F(2, Fh), F(3, cs), F(4, ia), F(5, k3t), F(6, yi)], qmu), Cn(VIt, qmu, 0), f9(Nwl, Yfs.LocalPty), Cn(hTe, Gmu, 1);
var ozx = Ui.as(gf.Workbench);
Wo(Itr.ID, Itr, Ho.BlockStartup, {
  disableInGlass: !0
}), ozx.registerWorkbenchContribution(Wmu, 3), E(), Un(), E(), kt(), E(), kt();
var azx = "followsWorkspace",
  Cd2 = Qn("utilityHostService"),
  lzx = Qn("utilityHostProxyClientFactory");
E(), Ve(), hb(), E(), qt(), Ve(), E(), za();
var czx = "utilityHost",
  goy = 64 * 1024 * 1024,
  uzx = 1 * 1024 * 1024;
function dzx(t, e) {
  const n = new Array(e.length);
  for (let i = 0; i < e.length; i++) n[i] = fro(e[i]);
  return [t, n];
}
function hzx(t) {
  if (zmu(t)) return [fro(t)];
  if (!Array.isArray(t)) throw new Error("utilityHostRemoteIpc: expected a binary frame or frame batch");
  const e = new Array(t.length);
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    if (!zmu(i)) throw new Error("utilityHostRemoteIpc: batch entries must be VSBuffer or Uint8Array");
    e[n] = fro(i);
  }
  return e;
}
function zmu(t) {
  return t instanceof Ar || t instanceof Uint8Array;
}
function fro(t) {
  return pzx(t), t instanceof Ar ? t.buffer : t;
}
function pzx(t) {
  if (t.byteLength > goy) throw new Error(`utilityHostRemoteIpc: frame ${t.byteLength} bytes exceeds remote limit (${goy} bytes). Chunk at the application layer (\u2264 ${uzx} bytes) or use placement: 'local'.`);
}
async function mzx(t, e) {
  const {
      sessionId: n
    } = await t.call("createSession", {
      hostId: e
    }),
    i = new Pt(),
    r = new Ze(),
    s = new Set();
  let o = !1,
    a = !1;
  const l = [];
  let c = !1,
    u = Promise.resolve();
  const d = () => {
      o || (o = !0, l.length = 0, c = !1, s.clear(), i.dispose(), a || t.call("disposeSession", {
        sessionId: n
      }).catch(() => {}), r.fire(), r.dispose());
    },
    h = () => {
      if (o || l.length === 0) return;
      const _ = l.splice(0, l.length),
        b = dzx(n, _);
      u = u.then(async () => {
        if (!o) try {
          await t.call("postMessage", b);
        } catch {
          d();
        }
      }), u.catch(() => {
        d();
      });
    },
    p = () => {
      c || o || (c = !0, queueMicrotask(() => {
        c = !1, h();
      }));
    },
    f = _ => {
      const b = {
        data: _
      };
      for (const y of s) y.call(g, b);
    };
  i.add(t.listen("onMessage", n)(_ => {
    let b;
    try {
      b = hzx(_);
    } catch {
      d();
      return;
    }
    for (const y of b) {
      if (o) return;
      f(y);
    }
  })), i.add(t.listen("onDidDispose", n)(() => {
    a = !0, d();
  })), i.add(On(d));
  const g = {
    addEventListener(_, b) {
      _ === "message" && s.add(b);
    },
    removeEventListener(_, b) {
      _ === "message" && s.delete(b);
    },
    postMessage(_) {
      if (o) throw new Error("createRemoteChannelIpcPort: port is closed");
      if (!zmu(_)) throw d(), new Error("createRemoteChannelIpcPort: postMessage requires Uint8Array / VSBuffer");
      try {
        fro(_);
      } catch (b) {
        throw d(), b;
      }
      l.push(_), p();
    },
    start() {},
    close: d
  };
  return {
    port: g,
    onDidDisconnect: r.event
  };
}
E();
function fzx(t) {
  return {
    request: `vscode:createUtilityHostMessageChannel-${t}`,
    response: `vscode:createUtilityHostMessageChannelResult-${t}`
  };
}
E(), qt(), bi(), Ve(), jD(), E(), Xn(), za(), Ve(), Yi(), Ri(), Rr(), Lt(), Wm(), ss(), ds(), fs(), Gs(), Gu(), E(), Rr(), ta(), fs();
var Vmu = t => t instanceof Error ? t : new Error(String(t));
async function gzx(t, e) {
  try {
    return (await t.resolve(Dc(e))).isDirectory;
  } catch {
    return !1;
  }
}
function vzx(t, e) {
  const n = t.getProvider(e.scheme);
  if (!n) throw new Error(`Cannot save streamed binary file: no file system provider for scheme '${e.scheme}'.`);
  if (!itt(n)) throw new Error(`Cannot save streamed binary file: provider for scheme '${e.scheme}' lacks open/write/close. Buffered writeFile reassembles the full payload and is not supported for this helper.`);
  return n;
}
async function _zx(t, e) {
  try {
    const n = await t.resolve(e);
    if (n.isSymbolicLink) throw new Error(`Cannot save streamed binary file: destination is a symbolic link (${e.toString()}). Rename would replace the link entry instead of writing through it.`);
    if (n.isDirectory) throw new Error(`Cannot save streamed binary file: destination is a directory (${e.toString()}). Overwrite rename would recursively delete it.`);
  } catch (n) {
    const i = n instanceof Error ? n.message : String(n);
    if (i.includes("symbolic link") || i.includes("is a directory")) throw Vmu(n);
  }
}
async function bzx(t) {
  const e = vzx(t.fileService, t.destination);
  if (!(await gzx(t.fileService, t.destination))) throw new Error(`Cannot save streamed binary file: destination parent is missing or not a directory (${Dc(t.destination).toString()}). A temporary sibling is required so a failed transfer cannot truncate a pre-existing destination.`);
  await _zx(t.fileService, t.destination);
  const n = js(Dc(t.destination), `.${Ta(t.destination)}.${xi()}.tmp`),
    i = new AbortController();
  let r = 0;
  try {
    return r = await yzx(e, n, t.streamChunks(i.signal), i), r === 0 ? (await t.fileService.del(n).catch(() => {}), 0) : (await e.rename(n, t.destination, {
      overwrite: !0
    }), r);
  } catch (s) {
    throw i.abort(), await t.fileService.del(n).catch(() => {}), s;
  }
}
async function yzx(t, e, n, i) {
  const r = await t.open(e, {
    create: !0,
    unlock: !1
  });
  let s = 0,
    o;
  try {
    for await (const a of n) {
      if (i.signal.aborted) throw new Error("Streamed binary transfer canceled");
      if (a.data.byteLength === 0) continue;
      let l = 0;
      for (; l < a.data.byteLength;) {
        if (i.signal.aborted) throw new Error("Streamed binary transfer canceled");
        const c = a.data.byteLength - l,
          u = await t.write(r, s, a.data, l, c);
        if (u <= 0) throw new Error(`Streamed binary write made no progress (wrote ${u} of ${c} bytes at position ${s})`);
        l += u, s += u;
      }
    }
  } catch (a) {
    i.abort(), o = Vmu(a);
  } finally {
    try {
      await t.close(r);
    } catch (a) {
      o ??= Vmu(a);
    }
  }
  if (o) throw o;
  return s;
}
var Szx = "revealFileInOS",
  voy = "cursor-utility-host-diagnostics";
function kzx() {
  return D(La ? 2642 : vr ? 2643 : 2644, null);
}
function wzx(t) {
  return t.scheme === Mt.file;
}
function _oy(t, e, n, i = new Date()) {
  const r = i.toISOString().replace(/[\-:]/g, ""),
    s = n.replace(/[^\w.-]+/g, "-") || "host",
    o = e === "cpu" ? `CPU-${s}-${r}.cpuprofile` : `Heap-${s}-${r}.heapsnapshot`;
  return js(t, voy, o);
}
var Czx = 12e4,
  eGn = new Map();
function Tzx(t, e, n, i) {
  const r = new Pt();
  let s = !1;
  const o = () => {
      let c = eGn.get(t);
      return c || (c = {
        processTitle: e,
        bridges: new Set(),
        diagnosticsCommand: void 0,
        activeSession: void 0
      }, eGn.set(t, c)), c;
    },
    a = () => {
      if (s) return;
      s = !0;
      const c = o();
      c.bridges.add(n), c.diagnosticsCommand || (c.diagnosticsCommand = Ezx(t, c.processTitle, i));
    },
    l = () => {
      if (!s) return;
      s = !1;
      const c = eGn.get(t);
      if (c) {
        if (c.bridges.delete(n), c.activeSession?.bridge === n) {
          const u = c.activeSession;
          c.activeSession = void 0, u.maxDuration.dispose(), u.notification.close();
          const d = Kmu(c.bridges);
          d && d.withDiagnosticsClient(async h => {
            await h.stopCpuProfile(u.sessionId);
          }).catch(() => {});
        }
        c.bridges.size === 0 && (c.diagnosticsCommand?.dispose(), eGn.delete(t));
      }
    };
  return r.add(n.onDidStart(a)), r.add(n.onDidDisconnect(l)), r.add(On(l)), r;
}
function Ezx(t, e, n) {
  const i = `workbench.action.utilityHost.${t}.diagnostics`,
    r = D(2645, null, e),
    s = `${e} Diagnostics`;
  return Ht(class extends ln {
    constructor() {
      super({
        id: i,
        title: {
          value: r,
          original: s
        },
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(o) {
      const a = o.get(Pl),
        l = o.get($r),
        c = o.get(Vr),
        u = o.get(sr),
        d = n(o),
        h = await a.pick([{
          id: "startCpuProfile",
          label: D(2646, null)
        }, {
          id: "takeHeapSnapshot",
          label: D(2647, null)
        }], {
          title: r,
          placeHolder: D(2648, null)
        });
      if (h) switch (h.id) {
        case "startCpuProfile":
          await Izx({
            notificationService: l,
            fileService: c,
            tmpDir: d,
            commandService: u,
            hostId: t,
            processTitle: e
          });
          return;
        case "takeHeapSnapshot":
          await xzx({
            notificationService: l,
            fileService: c,
            tmpDir: d,
            commandService: u,
            hostId: t,
            processTitle: e
          });
          return;
      }
    }
  });
}
async function Izx(t) {
  const {
      notificationService: e,
      fileService: n,
      tmpDir: i,
      commandService: r,
      hostId: s,
      processTitle: o
    } = t,
    a = eGn.get(s),
    l = a ? Kmu(a.bridges) : void 0;
  if (!a || !l) {
    e.notify({
      severity: ii.Info,
      message: D(2649, null, o)
    });
    return;
  }
  if (a.activeSession) {
    e.notify({
      severity: ii.Info,
      message: D(2650, null, o)
    });
    return;
  }
  let c;
  try {
    c = await l.withDiagnosticsClient(async f => (await f.startCpuProfile()).sessionId);
  } catch (f) {
    e.notify({
      severity: ii.Error,
      message: D(2651, null, o, String(f))
    });
    return;
  }
  const u = new ei();
  let d;
  const h = {
      id: `workbench.action.utilityHost.${s}.stopCpuProfile`,
      label: D(2652, null),
      tooltip: D(2653, null),
      enabled: !0,
      class: void 0,
      run: async () => {
        h.enabled = !1, await d("user");
      }
    },
    p = e.notify({
      severity: ii.Info,
      message: D(2654, null, o),
      progress: {
        infinite: !0
      },
      actions: {
        primary: [h]
      }
    });
  a.activeSession = {
    sessionId: c,
    bridge: l,
    maxDuration: u,
    notification: p
  }, d = async f => {
    const g = a.activeSession;
    if (!g || g.sessionId !== c) return;
    a.activeSession = void 0, g.maxDuration.dispose();
    let _;
    try {
      _ = await g.bridge.withDiagnosticsClient(async b => b.stopCpuProfile(g.sessionId));
    } catch (b) {
      e.notify({
        severity: ii.Error,
        message: D(2655, null, o, String(b))
      }), g.notification.close();
      return;
    }
    f === "maxDuration" && e.info(D(2656, null, o)), await Rzx({
      profileJson: _,
      processTitle: o,
      hostId: s,
      fileService: n,
      tmpDir: i,
      notificationService: e,
      commandService: r
    }), g.notification.close();
  }, u.value = $l(() => {
    d("maxDuration");
  }, Czx);
}
async function xzx(t) {
  const {
      notificationService: e,
      fileService: n,
      tmpDir: i,
      commandService: r,
      hostId: s,
      processTitle: o
    } = t,
    a = eGn.get(s),
    l = a ? Kmu(a.bridges) : void 0;
  if (!a || !l) {
    e.notify({
      severity: ii.Info,
      message: D(2657, null, o)
    });
    return;
  }
  const c = _oy(i, "heap", s);
  try {
    await n.createFolder(js(i, voy));
  } catch (d) {
    e.notify({
      severity: ii.Error,
      message: D(2658, null, o, String(d))
    });
    return;
  }
  const u = e.notify({
    severity: ii.Info,
    message: D(2659, null, o),
    progress: {
      infinite: !0
    }
  });
  try {
    if ((await l.withDiagnosticsClient(async h => bzx({
      fileService: n,
      destination: c,
      streamChunks: p => Azx(h.onDynamicTakeHeapSnapshot(void 0), p)
    }))) === 0) {
      e.notify({
        severity: ii.Error,
        message: D(2660, null, o)
      });
      return;
    }
    boy(e, r, D(2661, null, o, c.fsPath), c);
  } catch (d) {
    e.notify({
      severity: ii.Error,
      message: D(2662, null, o, String(d))
    });
  } finally {
    u.close();
  }
}
async function* Azx(t, e) {
  const n = [];
  let i;
  const r = () => {
      i?.complete(), i = void 0;
    },
    s = t(a => {
      n.push(a), r();
    }),
    o = () => {
      s.dispose(), r();
    };
  e.addEventListener("abort", o);
  try {
    for (;;) {
      if (e.aborted) throw new Error("Streamed binary transfer canceled");
      if (n.length === 0) {
        i ??= new df(), await i.p;
        continue;
      }
      const a = n.splice(0, n.length);
      for (const l of a) {
        if (l === null) return;
        l.byteLength > 0 && (yield {
          data: l
        });
      }
    }
  } finally {
    e.removeEventListener("abort", o), s.dispose();
  }
}
function Kmu(t) {
  for (const e of t) return e;
}
async function Rzx(t) {
  const {
    profileJson: e,
    processTitle: n,
    hostId: i,
    fileService: r,
    tmpDir: s,
    notificationService: o,
    commandService: a
  } = t;
  let l;
  try {
    if (l = JSON.parse(Ar.wrap(e).toString()), !Array.isArray(l.nodes) || typeof l.startTime != "number" || typeof l.endTime != "number") throw new Error("invalid profile shape");
  } catch (c) {
    o.notify({
      severity: ii.Error,
      message: D(2663, null, n, String(c))
    });
    return;
  }
  try {
    const c = _oy(s, "cpu", i);
    await r.writeFile(c, Ar.fromString(JSON.stringify(l, null, "	"))), boy(o, a, D(2664, null, n, c.fsPath), c);
  } catch (c) {
    o.notify({
      severity: ii.Error,
      message: D(2665, null, n, String(c))
    });
  }
}
function boy(t, e, n, i) {
  if (!wzx(i)) {
    t.info(n);
    return;
  }
  const r = kzx();
  t.prompt(ii.Info, n, [{
    label: r,
    run: () => {
      e.executeCommand(Szx, i);
    }
  }]);
}
E();
var Pzx = "utilityHostDiagnostics";
E(), qt(), Ve(), jD(), bi(), E();
function yoy(t) {
  return t?.isEnabled?.() === !0;
}
var Mzx = "utilityHostTrace";