function jiy(t) {
  if (!t) return !1;
  if (Hf === Ju.Linux) {
    const e = t;
    return e.layout.split(/,/g)[e.group] === "us";
  }
  return Hf === Ju.Macintosh ? t.id === "com.apple.keylayout.US" : Hf === Ju.Windows ? t.name === "00000409" : !1;
}
Cn(bCb, Mhu, 1), E(), Un(), If(), sh(), wr();
var Dhu = class extends bEi {
  constructor(t, e, n) {
    super(e.userHome, t, e, n);
  }
};
Dhu = Ae([F(0, Fh), F(1, wb), F(2, kr)], Dhu), Cn(yd, Dhu, 1), E(), Un(), hEl();
var Nhu = class {
  constructor(t) {
    this.nativeHostService = t;
  }
  captureLocalListeningPorts() {
    return this.nativeHostService.captureLocalListeningPorts();
  }
  probeLocalServer(t) {
    return this.nativeHostService.probeLocalServer(t);
  }
};
Nhu = Ae([F(0, Ah)], Nhu), Cn(zvs, Nhu, 1), E(), qt(), Un(), Ve(), GQl(), er(), Eo(), jp();
var HWn = class extends at {
  constructor(t, e, n, i) {
    super(), this.nativeHostService = t, this.storageService = n, this._onDidChangeColorScheme = this._register(new Ze()), this.onDidChangeColorScheme = this._onDidChangeColorScheme.event, this._register(this.nativeHostService.onDidChangeColorScheme(s => this.update(s)));
    let r = e.window.colorScheme;
    i.startupKind === 3 && (r = this.getStoredValue(r)), this.dark = r.dark, this.highContrast = r.highContrast, this.nativeHostService.getOSColorScheme().then(s => this.update(s));
  }
  getStoredValue(t) {
    const e = this.storageService.get(HWn.STORAGE_KEY, -1);
    if (e) try {
      const n = JSON.parse(e);
      if (Sg(n) && lP(n.highContrast) && lP(n.dark)) return n;
    } catch {}
    return t;
  }
  update({
    highContrast: t,
    dark: e
  }) {
    (e !== this.dark || t !== this.highContrast) && (this.dark = e, this.highContrast = t, this.storageService.store(HWn.STORAGE_KEY, JSON.stringify({
      highContrast: t,
      dark: e
    }), -1, 1), this._onDidChangeColorScheme.fire());
  }
};
HWn.STORAGE_KEY = "HostColorSchemeData", HWn = Ae([F(0, Ah), F(1, wb), F(2, yi), F(3, Cp)], HWn), Cn(d2s, HWn, 1), E(), E(), Ve(), Un(), kt(), E(), Ef(), NBt(), Ctt(), rvn(), Lu(), qu(), fo(), ba(), bi(), Eo(), Kg(), qt(), MCl(), $Ce(), Ve(), Rr(), Sn(), ta(), Wj(), Js(), Vp(), PW(), Bf(), Ep(), Pm(), fs(), Xi(), oT(), wu(), er(), wr(), Lk(), Kae(), Hm(), E(), Ve(), qt(), xv(), kt(), Un(), Lu(), Ylt(), E(), qt(), Ve(), E();
var Lhu = `
[This shell is producing too much output to stream. The command will still run.]
`,
  Y7x = class extends at {
    constructor(t, e, n, i = "Cursor Shell", r = 80, s = 30, o = "/") {
      super(), this._sessionId = t, this._shellExecService = e, this._terminalExecutionService = n, this._name = i, this._cols = r, this._rows = s, this._cwd = o, this.id = 0, this.shouldPersist = !1, this.isReadOnly = !0, this._onProcessData = this._register(new Ze()), this.onProcessData = this._onProcessData.event, this._onProcessReady = this._register(new Ze()), this.onProcessReady = this._onProcessReady.event, this._onDidChangeProperty = this._register(new Ze()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new Ze()), this.onProcessExit = this._onProcessExit.event, this._onReadOnlyInput = this._register(new Ze()), this.onReadOnlyInput = this._onReadOnlyInput.event, this._isStarted = !1, this._eventListener = this._register(new ei()), this._isExecutingCommand = !1, this._isReplayingHistory = !1;
      const a = this._shellExecService.getSessionHistory(this._sessionId);
      a?.cwd && (this._cwd = a.cwd), this._terminalExecutionService.registerPseudoTerminal && this._terminalExecutionService.registerPseudoTerminal(this._sessionId, this);
    }
    _escapeOscValue(t) {
      return t.replace(/\\/g, "\\\\").replace(/;/g, "\\x3b").replace(/[\x00-\x1f]/g, e => `\\x${e.charCodeAt(0).toString(16).padStart(2, "0")}`);
    }
    _osc633(t, ...e) {
      return `\x1B]633;${[t, ...e].filter(i => i !== void 0).join(";")}\x07`;
    }
    async start() {
      if (this._isStarted) return;
      this._isStarted = !0;
      const t = this._shellExecService.getSessionHistory(this._sessionId);
      t?.cwd && (this._cwd = t.cwd);
      try {
        this._eventListener.value = this._shellExecService.onEvent(this._sessionId, e => {
          this._handleShellExecEvent(e);
        });
      } catch {
        console.warn(`[ShellExecPseudoTerminal] No live shell-exec subscription for session ${this._sessionId} (session disposed or unknown).`);
      }
      this._onProcessReady.fire({
        pid: -1,
        cwd: this._cwd,
        windowsPty: void 0
      }), this._emitImmediate(this._osc633("P", `Cwd=${this._escapeOscValue(this._cwd)}`)), this._emitImmediate(this._osc633("P", "HasRichCommandDetection=True")), this._onDidChangeProperty.fire({
        type: "initialCwd",
        value: this._cwd
      }), t ? (async () => {
        this._isReplayingHistory = !0;
        const n = this._terminalExecutionService.getSessionCommandOutputs?.(this._sessionId);
        if (n && n.length > 0) {
          for (const r of n) {
            if (this._showPrompt(), this._showCommand(r.command), r.output) {
              const s = this._convertNewlines(r.output),
                o = s.endsWith(`\r
`) ? s : s + `\r
`;
              this._onProcessData.fire(o);
            }
            this._showCommandCompleted(r.exitCode ?? 0);
          }
          const i = t.executions[t.executions.length - 1];
          this._isExecutingCommand = i?.endIndex === void 0, this._isExecutingCommand && i ? (this._showPrompt(), this._showCommand(i.command, i.cwd)) : this._isExecutingCommand || this._showPrompt();
        } else if (t.executions.length > 0) {
          for (const r of t.executions) this._showPrompt(), this._showCommand(r.command, r.cwd), r.endIndex !== void 0 && this._showCommandCompleted(0);
          const i = t.executions[t.executions.length - 1];
          this._isExecutingCommand = i.endIndex === void 0, this._isExecutingCommand || this._showPrompt();
        } else this._showPrompt();
        this._isReplayingHistory = !1;
      })().catch(n => {
        console.error("Failed to replay history:", n), this._isReplayingHistory = !1;
      }) : this._showPrompt();
    }
    _handleShellExecEvent(t) {
      if (this._isStarted && !this._isReplayingHistory) if (t.type === "stdout" || t.type === "stderr") {
        const e = this._convertNewlines(t.data);
        this._onProcessData.fire(e);
      } else if (t.type === "suppressed_output") {
        const e = this._convertNewlines(Lhu);
        this._onProcessData.fire(e);
      } else t.type === "exit" && (this._showCommandCompleted(t.code), this._showPrompt(), this._isExecutingCommand = !1);
    }
    _showPrompt() {
      this._emitImmediate(this._osc633("A")), this._emitImmediate("$ "), this._emitImmediate(this._osc633("B"));
    }
    _showCommand(t, e) {
      this._currentCommand = t, e && e !== this._cwd && (this._cwd = e, this._emitImmediate(this._osc633("P", `Cwd=${this._escapeOscValue(this._cwd)}`)), this._onDidChangeProperty.fire({
        type: "cwd",
        value: this._cwd
      })), this._emitImmediate(this._osc633("E", this._escapeOscValue(t))), this._emitImmediate(`${t}\r
`), this._emitImmediate(this._osc633("C"));
    }
    _showCommandCompleted(t) {
      this._emitImmediate(this._osc633("D", t?.toString() ?? ""));
    }
    _emit(t) {
      const e = this._convertNewlines(t);
      this._onProcessData.fire(e);
    }
    _emitImmediate(t) {
      this._onProcessData.fire(t);
    }
    _convertNewlines(t) {
      return t.indexOf(`
`) === -1 ? t : t.replaceAll(`
`, `\r
`);
    }
    shutdown(t) {
      this._emit(`\r
[Session ended - Terminal closing]\r
`), this._shellExecService.cancel(this._sessionId).catch(() => {});
      const e = () => {
        this._eventListener.clear(), this._onProcessExit.fire(0), this.dispose();
      };
      t ? e() : setTimeout(e, 500);
    }
    input(t) {
      if (t === "") {
        const e = this._shellExecService.getSessionHistory(this._sessionId);
        e && e.executions.length > 0 && e.executions[e.executions.length - 1].endIndex === void 0 ? this._shellExecService.cancel(this._sessionId).catch(i => {
          console.error("[ShellExecPseudoTerminal] Failed to cancel command:", i);
        }) : this._onReadOnlyInput.fire();
        return;
      }
      this._onReadOnlyInput.fire();
    }
    sendSignal(t) {}
    async processBinary(t) {}
    resize(t, e) {}
    clearBuffer() {}
    acknowledgeDataEvent(t) {}
    async setUnicodeVersion(t) {}
    async getInitialCwd() {
      return this._cwd;
    }
    async getCwd() {
      return this._cwd;
    }
    async refreshProperty(t) {
      throw new Error("Properties are not supported for mirror terminals");
    }
    async updateProperty(t, e) {}
    setCommand(t) {
      this._currentCommand = t;
    }
    onCommandStart(t) {
      !this._isExecutingCommand && !this._isReplayingHistory && (this._showCommand(t), this._isExecutingCommand = !0);
    }
    dispose() {
      this._terminalExecutionService.unregisterPseudoTerminal && this._terminalExecutionService.unregisterPseudoTerminal(this._sessionId, this), this._shellExecService.cancel(this._sessionId).catch(() => {}), this._shellExecService.disposeSession(this._sessionId).catch(() => {}), this._eventListener.clear(), super.dispose();
    }
  };
function $iy(t, e, n, i, r, s) {
  return (o, a, l) => {
    const c = new Y7x(t, e, n, i, a, l, s || "/");
    return r && c.setCommand(r), c;
  };
}
vs(), ur(), CV(), Yi(), If(), hb(), Ri(), oys(), wR(), Hl(), Xi(), hu();
var X7x = 1e3,
  Hiy = class {
    constructor(t) {
      this._buffer = "", this._totalBytesDropped = 0;
      const e = Math.min(1e4, Math.max(100, t));
      this._maxBufferSize = e * 100 * 2;
    }
    append(t) {
      this._buffer += t, this._enforceLimit();
    }
    _enforceLimit() {
      const t = this._buffer.length * 2;
      if (t > this._maxBufferSize) {
        const e = t - this._maxBufferSize,
          n = Math.ceil(e / 2);
        this._totalBytesDropped += n * 2, this._buffer = this._buffer.substring(n);
      }
    }
    getOutput() {
      return this._totalBytesDropped > 0 ? `[Terminal output truncated: ~${Math.round(this._totalBytesDropped / 1024)}KB dropped from beginning]
${this._buffer}` : this._buffer;
    }
    getTotalSize() {
      return this._buffer.length * 2;
    }
    getStats() {
      return {
        bufferLength: this._buffer.length,
        totalBytesDropped: this._totalBytesDropped,
        approximateSizeBytes: this.getTotalSize(),
        maxBufferSize: this._maxBufferSize
      };
    }
  },
  Ohu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this._terminalService = t, this._shellExecService = e, this._composerTerminalService = n, this._configurationService = i, this._historyService = r, this._remoteAgentService = s, this._nativeEnvironmentService = o, this._terminalInstanceService = a, this._terminalProfileResolverService = l, this._composerDataService = c, this._logService = u, this._sessionInstances = new Map(), this._composerPersistentSessionId = new Map(), this._mirrorTerminals = new Map(), this._sessionCommands = new Map(), this._executionAbortControllers = new Map(), this._sessionOutputBuffers = new Map(), this._sessionCommandOutputs = new Map(), this._sessionPseudoTerminals = new Map(), this._disposedSessionIds = new Mv(X7x), this._onDidDisposeSession = this._register(new Ze()), this.onDidDisposeSession = this._onDidDisposeSession.event;
    }
    dispose() {
      for (const [, t] of this._sessionInstances) t.isDisposed || t.dispose();
      this._sessionInstances.clear();
      for (const [, t] of this._mirrorTerminals) t.isDisposed || t.dispose();
      this._mirrorTerminals.clear(), this._sessionCommands.clear();
      for (const [, t] of this._executionAbortControllers) t.abort();
      this._executionAbortControllers.clear(), this._sessionOutputBuffers.clear(), this._sessionCommandOutputs.clear(), this._sessionPseudoTerminals.clear(), this._disposedSessionIds.clear(), super.dispose();
    }
    _fireDidDisposeSession(t) {
      this._disposedSessionIds.has(t) || (this._disposedSessionIds.set(t, !0), this._onDidDisposeSession.fire(t));
    }
    getTerminalInstance(t) {
      if (!t) return;
      const e = this._sessionInstances.get(t);
      if (e && e.isDisposed) {
        this._sessionInstances.delete(t);
        return;
      }
      return e;
    }
    _createTerminalPlaceholder(t) {
      let e = !1,
        n;
      const i = new Ze();
      return n = {
        instanceId: t.sessionId,
        get isDisposed() {
          return e;
        },
        dispose: () => {
          e || (e = !0, this._sessionInstances.delete(t.sessionId), this._sessionCommands.delete(t.sessionId), t.composerId && this._composerPersistentSessionId.delete(t.composerId), this._fireDidDisposeSession(t.sessionId), i.fire(n), i.dispose());
        },
        onDisposed: i.event,
        onExit: r => ({
          dispose: () => {}
        }),
        getCwd: async () => t.cwd,
        resource: void 0,
        xterm: void 0,
        shellLaunchConfig: {
          hideFromUser: !0,
          name: t.name,
          icon: yt.infinity
        },
        interrupt: () => this.cancelStream(t.sessionId),
        _isLazyPlaceholder: !0,
        _isHeadlessPlaceholder: t.isHeadless === !0
      }, n;
    }
    getSessionIdForInstance(t) {
      for (const [e, n] of this._sessionInstances.entries()) if (n === t || n.instanceId === t.instanceId) return e;
      for (const [e, n] of this._mirrorTerminals.entries()) if (n === t || n.instanceId === t.instanceId) return e;
    }
    getLastLineNumber(t) {
      return 0;
    }
    _getWorkspaceSchema() {
      return this._remoteAgentService.getConnection()?.remoteAuthority ? Mt.vscodeRemote : Mt.file;
    }
    _getWorkspaceRootUri() {
      return this._historyService.getLastActiveWorkspaceRoot(this._getWorkspaceSchema());
    }
    _getRemoteAuthority() {
      return this._remoteAgentService.getConnection()?.remoteAuthority;
    }
    async _getBackendOS() {
      let t = Hf;
      if (this._getRemoteAuthority()) {
        const n = await this._remoteAgentService.getEnvironment();
        n && (t = n.os);
      }
      return t;
    }
    async _getWorkingDirectoryWithFallback() {
      const t = this._getWorkspaceRootUri();
      if (t) try {
        return await this._preparePathForShell(t);
      } catch (n) {
        this._logService.warn("[TerminalExecutionService3] Failed to prepare workspace path, falling back to user home:", n);
      }
      const e = this._nativeEnvironmentService.userHome;
      if (e) try {
        return await this._preparePathForShell(e);
      } catch (n) {
        return this._logService.warn("[TerminalExecutionService3] Failed to prepare user home path, using as-is:", n), e.fsPath;
      }
      return "";
    }
    _unquotePath(t) {
      return t.startsWith('"') && t.endsWith('"') || t.startsWith("'") && t.endsWith("'") ? t.slice(1, -1) : t;
    }
    async _preparePathForShell(t) {
      try {
        const e = this._getRemoteAuthority(),
          n = await this._getBackendOS(),
          i = await this._terminalInstanceService.getBackend(e),
          r = await this._terminalProfileResolverService.getDefaultProfile({
            remoteAuthority: e,
            os: n
          }),
          s = r?.path;
        let o;
        if (n === Ju.Windows && s) {
          const l = s.toLowerCase();
          l.includes("bash.exe") && !l.includes("git") ? o = "wsl" : l.includes("bash.exe") && l.includes("git") && (o = "gitbash");
        }
        const a = await org(t, s, r?.profileName || "", o, i, n);
        return this._unquotePath(a);
      } catch (e) {
        return this._logService.warn("[TerminalExecutionService3] Failed to prepare path for shell, using original path:", e), typeof t == "string" ? t : t.fsPath;
      }
    }
    async startSession(t, e) {
      let n = t;
      if (this._logService.debug(`[TerminalExecutionService3.startSession] _cwd=${t}, composerId=${e?.composerId}`), !n && e?.composerId && (n = this._composerDataService.getComposerDataIfLoaded(e.composerId)?.gitWorktree?.worktreePath ?? n, this._logService.debug(`[TerminalExecutionService3.startSession] After composer check: cwd=${n}`)), n) n = await this._preparePathForShell(n), this._logService.debug(`[TerminalExecutionService3.startSession] After preparePathForShell: cwd=${n}`);else {
        const o = this._getWorkspaceRootUri();
        this._logService.debug(`[TerminalExecutionService3.startSession] workspaceUri=${o?.toString()}`), n = await this._getWorkingDirectoryWithFallback(), this._logService.debug(`[TerminalExecutionService3.startSession] After fallback: cwd=${n}`);
      }
      this._logService.debug(`[TerminalExecutionService3.startSession] Final cwd for session: ${n}`);
      const {
        sessionId: i
      } = await this._shellExecService.createSession({
        cwd: n
      });
      this._disposedSessionIds.delete(i);
      const r = e?.disableTerminalOutputUiStreaming === !0;
      let s;
      try {
        s = r ? this._createTerminalPlaceholder({
          sessionId: i,
          composerId: e.composerId,
          name: "Cursor",
          cwd: n,
          isHeadless: !0
        }) : await this._terminalService.createTerminal({
          config: {
            name: "Cursor",
            icon: yt.infinity,
            isFeatureTerminal: !0,
            isTransient: !0,
            hideFromUser: !0,
            strictEnv: !1
          }
        }), !r && s.rename && (await s.rename("Cursor"));
      } catch (o) {
        throw await this._shellExecService.disposeSession(i).catch(() => {}), o;
      }
      return this._sessionInstances.set(i, s), {
        sessionId: i,
        terminalInstance: s
      };
    }
    endSession(t) {
      const e = this._sessionInstances.get(t);
      if (!e) throw new Error(`Terminal instance for session ${t} not found`);
      e.dispose(), this._sessionInstances.delete(t), this._shellExecService.disposeSession(t).catch(() => {});
      for (const [n, i] of this._composerPersistentSessionId) if (i === t) {
        this._composerPersistentSessionId.delete(n);
        break;
      }
      this._sessionOutputBuffers.delete(t), this._sessionCommandOutputs.delete(t), this._sessionCommands.delete(t), this._fireDidDisposeSession(t);
    }
    leakSession(t) {
      this._sessionInstances.delete(t);
      for (const [e, n] of this._composerPersistentSessionId) if (n === t) {
        this._composerPersistentSessionId.delete(e);
        break;
      }
      this._sessionOutputBuffers.delete(t), this._sessionCommandOutputs.delete(t), this._sessionCommands.delete(t), this._fireDidDisposeSession(t);
    }
    cancelStream(t) {
      if (!this._sessionInstances.get(t)) {
        this._shellExecService.cancel(t).catch(() => {});
        return;
      }
      const n = this._executionAbortControllers.get(t);
      n && (n.abort(), this._executionAbortControllers.delete(t)), this._shellExecService.cancel(t).catch(() => {});
    }
    async *executeStream(t, e, n) {
      const i = "[TerminalExecutionService3.executeStream]";
      this._logService.debug(`${i} START - sessionId=${t}, command="${e.substring(0, 100)}${e.length > 100 ? "..." : ""}"`), this._logService.debug(`${i} options: ${JSON.stringify({
        hasSignal: !!n?.signal,
        timeout: n?.timeout,
        sandboxPolicyType: n?.sandboxPolicy?.type,
        sandboxPolicyAdditionalReadwritePaths: n?.sandboxPolicy?.additionalReadwritePaths,
        sandboxPolicyNetworkAccess: n?.sandboxPolicy?.networkAccess
      })}`);
      const r = Date.now();
      if (!this._sessionInstances.get(t)) throw this._logService.error(`${i} Terminal instance not found for session ${t}`), new Error(`Terminal instance for session ${t} not found`);
      this._sessionCommands.set(t, e);
      const s = this._mirrorTerminals.get(t);
      if (s && !s.isDisposed) {
        const j = `Cursor (${this._extractCommandDescription(e)})`;
        s.rename(j);
      }
      let o = this._sessionOutputBuffers.get(t);
      if (!o) {
        const U = this._configurationService.getValue("terminal.integrated.scrollback") || 1e3;
        o = new Hiy(Math.min(U, 5e3)), this._sessionOutputBuffers.set(t, o);
      }
      const a = this._configurationService.getValue("terminal.integrated.scrollback") || 1e3,
        l = new Hiy(Math.min(a, 5e3));
      let c = null,
        u = !1,
        d = !1,
        h = 0;
      const p = `${t}_${Date.now()}`;
      let f = !0;
      const g = new AbortController();
      this._executionAbortControllers.set(t, g);
      const _ = this._shellExecService.onEvent(t, U => {
          if (!f) {
            this._logService.debug(`[TerminalExecutionService3] Ignoring event for completed execution ${p}`);
            return;
          }
          if (!this._sessionInstances.has(t)) {
            this._logService.debug(`[TerminalExecutionService3] Ignoring event for disposed session ${t}`);
            return;
          }
          U.type === "stdout" || U.type === "stderr" ? (o.append(U.data), l.append(U.data), T = !0) : U.type === "suppressed_output" ? (o.append(Lhu), l.append(Lhu), T = !0) : U.type === "exit" && (c = U.code, d = !0);
        }),
        b = () => {
          u = !0, this._shellExecService.cancel(t).catch(U => {
            this._logService.error("[TerminalExecutionService3] Error cancelling shell exec:", U);
          });
        };
      n?.signal && n.signal.addEventListener("abort", b, {
        once: !0
      }), g.signal.addEventListener("abort", b, {
        once: !0
      }), this._sessionCommands.set(t, e), yield {
        type: "update",
        content: "",
        isAiEnded: !1
      }, this._notifyPseudoTerminalsCommandStart(t, e);
      let y;
      this._logService.debug(`${i} Calling shellExecService.execute with sandboxPolicy: ${JSON.stringify({
        type: n?.sandboxPolicy?.type,
        networkAccess: n?.sandboxPolicy?.networkAccess,
        additionalReadwritePaths: n?.sandboxPolicy?.additionalReadwritePaths
      })}`), this._shellExecService.execute(t, e, {
        interactive: !1,
        sandboxPolicy: n?.sandboxPolicy
      }).catch(U => {
        y = U instanceof Error ? U : new Error(String(U)), this._logService.error(`${i} shellExecService.execute error:`, y), f = !1, d = !0;
      });
      let S = "",
        k = 0,
        w = 0,
        T = !1;
      const I = U => {
        const j = Date.now(),
          $ = U.length - w;
        let H;
        return $ > 50 * 1024 ? H = 1e3 : $ > 5 * 1024 ? H = 200 : H = 50, j - k >= H;
      };
      for (; !y && !d && !g.signal.aborted;) {
        if (T) {
          const U = l.getOutput();
          U !== S && I(U) && (yield {
            type: "update",
            content: U,
            isAiEnded: !1
          }, S = U, k = Date.now(), w = U.length, h++, T = !1);
        }
        await new Promise(U => setTimeout(U, 25));
      }
      const A = l.getOutput();
      A !== S && (yield {
        type: "update",
        content: A,
        isAiEnded: !1
      }, h++), n?.signal && n.signal.removeEventListener("abort", b), g.signal.removeEventListener("abort", b), _.dispose(), this._executionAbortControllers.delete(t), f && (f = !1);
      const P = l.getOutput(),
        M = Math.round((Date.now() - r) / 1e3);
      if (this._logService.debug(`[TerminalExecutionService3] Final stats for session ${t}: ${JSON.stringify({
        totalUpdatesEmitted: h,
        executionTimeSeconds: M,
        aborted: u,
        exitCode: c,
        finalOutputSize: P.length
      })}`), y) {
        const U = {
            exitCode: 1,
            output: `Error: ${y.message}
${P}`,
            duration: 0,
            isAiEnded: !1,
            endedReason: Kse.EXECUTION_FAILED
          },
          j = this._sessionCommandOutputs.get(t) || [];
        return j.push({
          command: e,
          output: U.output,
          exitCode: U.exitCode
        }), this._sessionCommandOutputs.set(t, j), U;
      }
      const N = {
          exitCode: c ?? 0,
          output: P,
          duration: 0,
          isAiEnded: !1,
          endedReason: u || g.signal.aborted ? Kse.EXECUTION_ABORTED : Kse.EXECUTION_COMPLETED
        },
        O = this._sessionCommandOutputs.get(t) || [];
      return O.push({
        command: e,
        output: P,
        exitCode: N.exitCode
      }), this._sessionCommandOutputs.set(t, O), N;
    }
    async getOrCreatePersistentAITerminal(t) {
      let e = this._composerPersistentSessionId.get(t),
        n;
      if (!e) {
        const r = this._composerDataService.getHandleIfLoaded(t),
          o = (r ? this._composerDataService.getComposerData(r) : void 0)?.gitWorktree?.worktreePath,
          a = await this._preparePathForShell(o ?? (await this._getWorkingDirectoryWithFallback()));
        n = a;
        const {
          sessionId: l
        } = await this._shellExecService.createSession({
          cwd: a
        });
        e = l, this._disposedSessionIds.delete(e), this._composerPersistentSessionId.set(t, e);
      }
      let i = this._sessionInstances.get(e) || this._mirrorTerminals.get(e);
      if (!i || i.isDisposed) {
        const r = this._shellExecService.getSessionHistory(e),
          s = n || r?.cwd || (await this._getWorkingDirectoryWithFallback());
        i = this._createTerminalPlaceholder({
          sessionId: e,
          composerId: t,
          name: "Cursor (Persistent)",
          cwd: s
        }), this._sessionInstances.set(e, i);
      }
      return {
        sessionId: e,
        terminalInstance: i
      };
    }
    async createBackgroundAITerminal(t, e, n) {
      const i = this._composerDataService.getHandleIfLoaded(t),
        s = (i ? this._composerDataService.getComposerData(i) : void 0)?.gitWorktree?.worktreePath,
        o = await this._preparePathForShell(s ?? (await this._getWorkingDirectoryWithFallback())),
        {
          sessionId: a
        } = await this._shellExecService.createSession({
          cwd: o
        });
      this._disposedSessionIds.delete(a), this._sessionCommands.set(a, e);
      const l = this._extractCommandDescription(e),
        u = this._shellExecService.getSessionHistory(a)?.cwd || o,
        d = `Cursor (${l})`;
      if (n?.disableTerminalOutputUiStreaming === !0) {
        const p = this._createTerminalPlaceholder({
          sessionId: a,
          composerId: t,
          name: d,
          cwd: u,
          isHeadless: !0
        });
        return this._sessionInstances.set(a, p), this._composerTerminalService.registerBackgroundAITerminal(t, p), {
          sessionId: a,
          terminalInstance: p
        };
      }
      const h = await this._terminalService.createTerminal({
        config: {
          name: d,
          icon: yt.infinity,
          isFeatureTerminal: !1,
          isTransient: !1,
          hideFromUser: !0,
          strictEnv: !1,
          customPtyImplementation: $iy(a, this._shellExecService, this, d, e, u)
        }
      });
      return h.rename && (await h.rename(d)), this._composerTerminalService.registerBackgroundAITerminal(t, h), this._sessionInstances.set(a, h), this._mirrorTerminals.set(a, h), h.onDisposed(() => {
        this._mirrorTerminals.delete(a), this._sessionInstances.delete(a), this._sessionCommands.delete(a), this._fireDidDisposeSession(a);
      }), {
        sessionId: a,
        terminalInstance: h
      };
    }
    async createMirrorTerminal(t) {
      const e = this._mirrorTerminals.get(t);
      if (e && !e.isDisposed) return e;
      const n = this._shellExecService.getSessionHistory(t),
        i = n?.cwd;
      let r = this._sessionCommands.get(t);
      !r && n && n.executions.length > 0 && (r = n.executions[n.executions.length - 1].command);
      const o = `Cursor (${r ? this._extractCommandDescription(r) : "Shell"})`,
        a = await this._terminalService.createTerminal({
          config: {
            name: o,
            icon: yt.infinity,
            isFeatureTerminal: !1,
            isTransient: !1,
            hideFromUser: !1,
            strictEnv: !1,
            customPtyImplementation: $iy(t, this._shellExecService, this, o, r, i)
          }
        });
      await a.rename(o), this._mirrorTerminals.set(t, a);
      const l = this._findComposerIdForSession(t);
      l && this._composerTerminalService.registerBackgroundAITerminal(l, a);
      const c = this._sessionInstances.get(t);
      return c && c._isLazyPlaceholder && this._sessionInstances.set(t, a), a.onDisposed(() => {
        this._mirrorTerminals.delete(t), this._sessionInstances.get(t) === a && this._sessionInstances.delete(t), this._fireDidDisposeSession(t);
      }), a;
    }
    _findComposerIdForSession(t) {
      for (const [e, n] of this._composerPersistentSessionId) if (n === t) return e;
    }
    _extractCommandDescription(t) {
      const e = t.trim().split(/\s+/);
      if (e.length === 0) return "Shell";
      const n = e[0].split("/").pop() || e[0];
      return e.length === 1 ? n : e[1] && !e[1].startsWith("-") ? `${n} ${e[1].substring(0, 20)}${e[1].length > 20 ? "..." : ""}` : n;
    }
    getSessionOutput(t) {
      return this._sessionOutputBuffers.get(t)?.getOutput();
    }
    getSessionCommandOutputs(t) {
      return this._sessionCommandOutputs.get(t);
    }
    registerPseudoTerminal(t, e) {
      this._sessionPseudoTerminals.has(t) || this._sessionPseudoTerminals.set(t, new Set()), this._sessionPseudoTerminals.get(t).add(e);
    }
    unregisterPseudoTerminal(t, e) {
      const n = this._sessionPseudoTerminals.get(t);
      n && (n.delete(e), n.size === 0 && this._sessionPseudoTerminals.delete(t));
    }
    _notifyPseudoTerminalsCommandStart(t, e) {
      const n = this._sessionPseudoTerminals.get(t);
      if (n) for (const i of n) i.onCommandStart && i.onCommandStart(e);
    }
    getServiceVersion() {
      return "v3";
    }
  };
Ohu = Ae([F(0, uy), F(1, k3t), F(2, bVe), F(3, fi), F(4, hI), F(5, Fh), F(6, Mke), F(7, xJ), F(8, hTe), F(9, no), F(10, Ni)], Ohu);
var zer = Qn("terminalExecutionServiceV3");
Cn(zer, Ohu, 0), E4f(), jc(), DV(), Gpe(), Rs(), x2(), $o(), bs(), y_(), E(), Ve(), xv(), wR(), Un(), kt(), ta(), jc(), MCl(), Lu(), hb(), If(), Ylt(), Lk(), E(), Lu(), Xn(), qt(), Gl(), Ri(), vs(), ym(), Ve(), ba();
var Q7x = !0;
function KA(t) {
  Q7x && console.log(`[TerminalExecution] (${new Date().toLocaleString()}) ${t}`);
}
function Z7x(t) {
  const e = t.split(`
`);
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n].replace(/\r$/, "");
    if (i.trim() === "") continue;
    const r = i.trim();
    return !!(r === ">" || /(?:password|passphrase)\s*:\s*$/i.test(r) || /\[\s*[Yy]\s*\/\s*[Nn]\s*\]\s*$/.test(r) || /\(\s*[Yy]\s*\/\s*[Nn]\s*\)\s*$/.test(r) || /(?:press\s+(?:enter|return)|press\s+any\s+key)\b.*$/i.test(r));
  }
  return !1;
}
var J7x = class {
  constructor(t, e, n, i) {
    this._terminalProfileService = t, this._terminalService = e, this._remoteAgentService = n, this._environmentService = i, this._supportedShells = ["bash", "fish", "zsh", "pwsh", "git bash"], this._platformAwareJoin = MT, this._platformAwareBasename = Yu, n.getConnection() !== null && (this._platformAwareJoin = Cd.join, this._platformAwareBasename = Cd.basename), this._shellPathPromise = pd(5e3).then(() => this._determineShellPath()), this._warmTerminalPromise = this._createWarmTerminal(), pd(12e4).then(async () => {
      try {
        KA("Re-running shell path determination after 2 minutes");
        const r = await this._determineShellPath();
        r && (this._shellPathPromise = Promise.resolve(r));
      } catch {}
    });
  }
  async createNewTerminal() {
    const t = await this._warmTerminalPromise;
    return this._warmTerminalPromise = this._createWarmTerminal(), t;
  }
  async waitForPromptReady(t) {
    let e = t.capabilities.get(2);
    if (e === void 0) {
      KA("No command detection capability found, skipping waiting for prompt");
      return;
    }
    if (KA(`Current prompt input model value length: ${e.promptInputModel.value.length}`), e.promptInputModel.value.length === 0) {
      await Promise.race([sn.toPromise(e.promptInputModel.onDidStartInput), pd(3e3)]), KA(`Prompt input model value length after wait: ${e.promptInputModel.value.length}`);
      return;
    }
  }
  async _createWarmTerminal() {
    const t = await this._shellPathPromise;
    if (t) {
      const n = await this._createTerminalAndWaitForShellIntegration(t);
      return await this.waitForPromptReady(n), {
        terminal: n,
        primed: !0
      };
    }
    return {
      terminal: await this._createTerminal(void 0),
      primed: !0
    };
  }
  async _determineShellPath() {
    await this._terminalProfileService.profilesReady;
    const t = this._terminalProfileService.availableProfiles.slice().filter(n => this._supportedShells.includes(n.profileName) || n.isDefault).sort((n, i) => n.isDefault ? -1 : i.isDefault ? 1 : this._supportedShells.includes(n.profileName) ? -1 : this._supportedShells.includes(i.profileName) ? 1 : n.isAutoDetected ? i.isAutoDetected ? 0 : 1 : -1);
    KA(`Found ${t.length} profiles: ${t.map(n => n.path).join(", ")}`);
    let e;
    for (const n of t) {
      const i = await this._createTerminalAndWaitForShellIntegration(n.path);
      if (Fhu(i)) return KA(`Found shell integration in profile: ${n.path}`), i.dispose(), n.path;
      this._supportedShells.includes(i.processName) && !e && (KA(`No shell integration found in profile: ${n.path}, using as backup`), e = n.path), i.dispose();
    }
    return e;
  }
  async _createTerminalAndWaitForShellIntegration(t) {
    KA(`Creating terminal with shell path: ${t}`);
    const e = await this._createTerminal(t);
    if (Fhu(e)) return KA(`Terminal has shell integration: ${t}`), e;
    const n = Date.now();
    let i;
    if (await Promise.race([new Promise(s => {
      i = e.capabilities.onDidAddCapabilityType(o => {
        if (o === 2) {
          i?.dispose();
          const a = Date.now() - n;
          KA(`Shell integration capability detected after ${a}ms: ${t}`), s();
        }
      });
    }), pd(6e3)]), i?.dispose(), Fhu(e)) return KA(`Terminal has shell integration after timeout: ${t}`), e;
    const r = await this._getShellIntegrationScriptPath(t);
    if (r === void 0) return KA(`No shell integration script found for: ${t}`), e;
    try {
      const s = this._platformAwareBasename(t).toLowerCase().replace(".exe", "");
      let o;
      s === "fish" || s === "zsh" ? o = `source ${r}` : o = `. "${r}"`, await e.sendText(o + `
\f`, !0), await new Promise(a => setTimeout(a, 500)), KA(`Sourced shell integration script: ${t}`);
    } catch (s) {
      KA(`Error attempting to manually source shell integration script: ${s}`);
    }
    return e;
  }
  async _createTerminal(t) {
    const e = await this._terminalService.createTerminal({
      config: {
        executable: t,
        args: La ? [] : ["-l"],
        isFeatureTerminal: !0,
        isTransient: !0,
        hideFromUser: !0,
        forceShellIntegration: !0,
        name: "Cursor",
        icon: yt.infinity,
        env: {
          ...(La ? {} : {
            PAGER: 'sh -c "head -n 10000 | cat"'
          }),
          npm_config_yes: "true",
          DISABLE_AUTO_UPDATE: "true",
          PIP_NO_INPUT: "true",
          COMPOSER_NO_INTERACTION: "1",
          CURSOR_AGENT: "1"
        },
        strictEnv: !1
      }
    });
    return await e.processReady, e;
  }
  async _getShellIntegrationScriptPath(t) {
    const e = this._platformAwareBasename(t).toLowerCase().replace(".exe", "");
    KA(`Getting shell integration script path for: ${t} (derived shell: ${e})`);
    let n;
    switch (e) {
      case "bash":
        n = "shellIntegration-bash.sh";
        break;
      case "pwsh":
      case "powershell":
        n = "shellIntegration.ps1";
        break;
      case "zsh":
        n = "shellIntegration-rc.zsh";
        break;
      case "fish":
        n = "shellIntegration.fish";
        break;
      default:
        KA("Cannot determine shell integration script for unknown shell type");
        return;
    }
    let i;
    this._remoteAgentService.getConnection()?.remoteAuthority ? i = (await this._remoteAgentService.getEnvironment())?.appRoot.fsPath ?? this._environmentService.appRoot : i = this._environmentService.appRoot;
    const s = this._platformAwareJoin(i, "out", "vs", "workbench", "contrib", "terminal", "common", "scripts", n);
    return KA(`Full shell integration script path: ${s}`), s;
  }
};