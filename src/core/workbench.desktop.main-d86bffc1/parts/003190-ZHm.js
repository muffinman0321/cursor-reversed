function ZHm(e) {
  if (!e) return !1;
  if (dp === Wl.Linux) {
    const t = e;
    return t.layout.split(/,/g)[t.group] === "us";
  }
  return dp === Wl.Macintosh ? e.id === "com.apple.keylayout.US" : dp === Wl.Windows ? e.name === "00000409" : !1;
}
un(Jfm, H3a, 1), I(), Mn(), Mp(), Tu(), di();
var W3a = class extends Q3n {
  constructor(e, t, n) {
    super(t.userHome, e, t, n);
  }
};
W3a = re([C(0, Jd), C(1, yv), C(2, ei)], W3a), un(ql, W3a, 1), I(), Mn(), Vtp();
var G3a = class {
  constructor(e) {
    this.nativeHostService = e;
  }
  captureLocalListeningPorts() {
    return this.nativeHostService.captureLocalListeningPorts();
  }
  probeLocalServer(e) {
    return this.nativeHostService.probeLocalServer(e);
  }
};
G3a = re([C(0, yd)], G3a), un(P9o, G3a, 1), I(), Ct(), Mn(), we(), Vn(), Ir(), Nd();
var Zon = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.nativeHostService = e, this.storageService = n, this._onDidChangeColorScheme = this._register(new be()), this.onDidChangeColorScheme = this._onDidChangeColorScheme.event, this._register(this.nativeHostService.onDidChangeColorScheme(s => this.update(s)));
    let r = t.window.colorScheme;
    i.startupKind === 3 && (r = this.getStoredValue(r)), this.dark = r.dark, this.highContrast = r.highContrast, this.nativeHostService.getOSColorScheme().then(s => this.update(s));
  }
  getStoredValue(e) {
    const t = this.storageService.get(Zon.STORAGE_KEY, -1);
    if (t) try {
      const n = JSON.parse(t);
      if (up(n) && kI(n.highContrast) && kI(n.dark)) return n;
    } catch {}
    return e;
  }
  update({
    highContrast: e,
    dark: t
  }) {
    (t !== this.dark || e !== this.highContrast) && (this.dark = t, this.highContrast = e, this.storageService.store(Zon.STORAGE_KEY, JSON.stringify({
      highContrast: e,
      dark: t
    }), -1, 1), this._onDidChangeColorScheme.fire());
  }
};
Zon.STORAGE_KEY = "HostColorSchemeData", Zon = re([C(0, yd), C(1, yv), C(2, _n), C(3, Ed)], Zon), un(Mvm, Zon, 1), I(), I(), we(), Mn(), nt(), I(), Np(), Iwt(), VUe(), UGt(), uu(), Su(), Lr(), xo(), ii(), Ir(), Ov(), Ct(), n5o(), Qhe(), we(), Ui(), Qt(), eo(), rr(), El(), TD(), Ih(), Gl(), jl(), Wi(), Xn(), I(), Su(), W_(), Qhe();
function UMr(e) {
  let t;
  switch (e) {
    case ac.Error:
      t = I6e.ERROR;
      break;
    case ac.Warning:
      t = I6e.WARNING;
      break;
    case ac.Info:
      t = I6e.INFORMATION;
      break;
    case ac.Hint:
      t = I6e.HINT;
      break;
    case ac.AI:
      t = I6e.WARNING;
      break;
  }
  return t;
}
function QHm(e) {
  return {
    severity: UMr(e.severity),
    relatedInformation: e.relatedInformation ?? [],
    message: e.message,
    range: {
      startPosition: {
        line: nm(e.startLineNumber),
        column: nm(e.startColumn)
      },
      endPosition: {
        line: nm(e.endLineNumber),
        column: nm(e.endColumn)
      }
    }
  };
}
W_(), sd(), Vn(), di(), O0(), yZ(), qp(), I(), we(), Ct(), rg(), nt(), Mn(), uu(), Wcr(), I(), Ct(), we(), I();
var j3a = `
[This shell is producing too much output to stream. The command will still run.]
`,
  pew = class extends Ee {
    constructor(e, t, n, i = "Cursor Shell", r = 80, s = 30, o = "/") {
      super(), this._sessionId = e, this._shellExecService = t, this._terminalExecutionService = n, this._name = i, this._cols = r, this._rows = s, this._cwd = o, this.id = 0, this.shouldPersist = !1, this.isReadOnly = !0, this._onProcessData = this._register(new be()), this.onProcessData = this._onProcessData.event, this._onProcessReady = this._register(new be()), this.onProcessReady = this._onProcessReady.event, this._onDidChangeProperty = this._register(new be()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new be()), this.onProcessExit = this._onProcessExit.event, this._onReadOnlyInput = this._register(new be()), this.onReadOnlyInput = this._onReadOnlyInput.event, this._isStarted = !1, this._eventListener = this._register(new on()), this._isExecutingCommand = !1, this._isReplayingHistory = !1;
      const a = this._shellExecService.getSessionHistory(this._sessionId);
      a?.cwd && (this._cwd = a.cwd), this._terminalExecutionService.registerPseudoTerminal && this._terminalExecutionService.registerPseudoTerminal(this._sessionId, this);
    }
    _escapeOscValue(e) {
      return e.replace(/\\/g, "\\\\").replace(/;/g, "\\x3b").replace(/[\x00-\x1f]/g, t => `\\x${t.charCodeAt(0).toString(16).padStart(2, "0")}`);
    }
    _osc633(e, ...t) {
      return `\x1B]633;${[e, ...t].filter(i => i !== void 0).join(";")}\x07`;
    }
    async start() {
      if (this._isStarted) return;
      this._isStarted = !0;
      const e = this._shellExecService.getSessionHistory(this._sessionId);
      e?.cwd && (this._cwd = e.cwd);
      try {
        this._eventListener.value = this._shellExecService.onEvent(this._sessionId, t => {
          this._handleShellExecEvent(t);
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
      }), e ? (async () => {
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
          const i = e.executions[e.executions.length - 1];
          this._isExecutingCommand = i?.endIndex === void 0, this._isExecutingCommand && i ? (this._showPrompt(), this._showCommand(i.command, i.cwd)) : this._isExecutingCommand || this._showPrompt();
        } else if (e.executions.length > 0) {
          for (const r of e.executions) this._showPrompt(), this._showCommand(r.command, r.cwd), r.endIndex !== void 0 && this._showCommandCompleted(0);
          const i = e.executions[e.executions.length - 1];
          this._isExecutingCommand = i.endIndex === void 0, this._isExecutingCommand || this._showPrompt();
        } else this._showPrompt();
        this._isReplayingHistory = !1;
      })().catch(n => {
        console.error("Failed to replay history:", n), this._isReplayingHistory = !1;
      }) : this._showPrompt();
    }
    _handleShellExecEvent(e) {
      if (this._isStarted && !this._isReplayingHistory) if (e.type === "stdout" || e.type === "stderr") {
        const t = this._convertNewlines(e.data);
        this._onProcessData.fire(t);
      } else if (e.type === "suppressed_output") {
        const t = this._convertNewlines(j3a);
        this._onProcessData.fire(t);
      } else e.type === "exit" && (this._showCommandCompleted(e.code), this._showPrompt(), this._isExecutingCommand = !1);
    }
    _showPrompt() {
      this._emitImmediate(this._osc633("A")), this._emitImmediate("$ "), this._emitImmediate(this._osc633("B"));
    }
    _showCommand(e, t) {
      this._currentCommand = e, t && t !== this._cwd && (this._cwd = t, this._emitImmediate(this._osc633("P", `Cwd=${this._escapeOscValue(this._cwd)}`)), this._onDidChangeProperty.fire({
        type: "cwd",
        value: this._cwd
      })), this._emitImmediate(this._osc633("E", this._escapeOscValue(e))), this._emitImmediate(`${e}\r
`), this._emitImmediate(this._osc633("C"));
    }
    _showCommandCompleted(e) {
      this._emitImmediate(this._osc633("D", e?.toString() ?? ""));
    }
    _emit(e) {
      const t = this._convertNewlines(e);
      this._onProcessData.fire(t);
    }
    _emitImmediate(e) {
      this._onProcessData.fire(e);
    }
    _convertNewlines(e) {
      return e.indexOf(`
`) === -1 ? e : e.replaceAll(`
`, `\r
`);
    }
    shutdown(e) {
      this._emit(`\r
[Session ended - Terminal closing]\r
`), this._shellExecService.cancel(this._sessionId).catch(() => {});
      const t = () => {
        this._eventListener.clear(), this._onProcessExit.fire(0), this.dispose();
      };
      e ? t() : setTimeout(t, 500);
    }
    input(e) {
      if (e === "") {
        const t = this._shellExecService.getSessionHistory(this._sessionId);
        t && t.executions.length > 0 && t.executions[t.executions.length - 1].endIndex === void 0 ? this._shellExecService.cancel(this._sessionId).catch(i => {
          console.error("[ShellExecPseudoTerminal] Failed to cancel command:", i);
        }) : this._onReadOnlyInput.fire();
        return;
      }
      this._onReadOnlyInput.fire();
    }
    sendSignal(e) {}
    async processBinary(e) {}
    resize(e, t) {}
    clearBuffer() {}
    acknowledgeDataEvent(e) {}
    async setUnicodeVersion(e) {}
    async getInitialCwd() {
      return this._cwd;
    }
    async getCwd() {
      return this._cwd;
    }
    async refreshProperty(e) {
      throw new Error("Properties are not supported for mirror terminals");
    }
    async updateProperty(e, t) {}
    setCommand(e) {
      this._currentCommand = e;
    }
    onCommandStart(e) {
      !this._isExecutingCommand && !this._isReplayingHistory && (this._showCommand(e), this._isExecutingCommand = !0);
    }
    dispose() {
      this._terminalExecutionService.unregisterPseudoTerminal && this._terminalExecutionService.unregisterPseudoTerminal(this._sessionId, this), this._shellExecService.cancel(this._sessionId).catch(() => {}), this._shellExecService.disposeSession(this._sessionId).catch(() => {}), this._eventListener.clear(), super.dispose();
    }
  };
function JHm(e, t, n, i, r, s) {
  return (o, a, c) => {
    const l = new pew(e, t, n, i, a, c, s || "/");
    return r && l.setCommand(r), l;
  };
}
Si(), Sn(), L8(), hi(), Mp(), tf(), qn(), vdr(), fT(), rl(), Xn(), lc();
var mew = 1e3,
  eWm = class {
    constructor(e) {
      this._buffer = "", this._totalBytesDropped = 0;
      const t = Math.min(1e4, Math.max(100, e));
      this._maxBufferSize = t * 100 * 2;
    }
    append(e) {
      this._buffer += e, this._enforceLimit();
    }
    _enforceLimit() {
      const e = this._buffer.length * 2;
      if (e > this._maxBufferSize) {
        const t = e - this._maxBufferSize,
          n = Math.ceil(t / 2);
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
  V3a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this._terminalService = e, this._shellExecService = t, this._composerTerminalService = n, this._configurationService = i, this._historyService = r, this._remoteAgentService = s, this._nativeEnvironmentService = o, this._terminalInstanceService = a, this._terminalProfileResolverService = c, this._composerDataService = l, this._logService = u, this._sessionInstances = new Map(), this._composerPersistentSessionId = new Map(), this._mirrorTerminals = new Map(), this._sessionCommands = new Map(), this._executionAbortControllers = new Map(), this._sessionOutputBuffers = new Map(), this._sessionCommandOutputs = new Map(), this._sessionPseudoTerminals = new Map(), this._disposedSessionIds = new ug(mew), this._onDidDisposeSession = this._register(new be()), this.onDidDisposeSession = this._onDidDisposeSession.event;
    }
    dispose() {
      for (const [, e] of this._sessionInstances) e.isDisposed || e.dispose();
      this._sessionInstances.clear();
      for (const [, e] of this._mirrorTerminals) e.isDisposed || e.dispose();
      this._mirrorTerminals.clear(), this._sessionCommands.clear();
      for (const [, e] of this._executionAbortControllers) e.abort();
      this._executionAbortControllers.clear(), this._sessionOutputBuffers.clear(), this._sessionCommandOutputs.clear(), this._sessionPseudoTerminals.clear(), this._disposedSessionIds.clear(), super.dispose();
    }
    _fireDidDisposeSession(e) {
      this._disposedSessionIds.has(e) || (this._disposedSessionIds.set(e, !0), this._onDidDisposeSession.fire(e));
    }
    getTerminalInstance(e) {
      if (!e) return;
      const t = this._sessionInstances.get(e);
      if (t && t.isDisposed) {
        this._sessionInstances.delete(e);
        return;
      }
      return t;
    }
    _createTerminalPlaceholder(e) {
      let t = !1,
        n;
      const i = new be();
      return n = {
        instanceId: e.sessionId,
        get isDisposed() {
          return t;
        },
        dispose: () => {
          t || (t = !0, this._sessionInstances.delete(e.sessionId), this._sessionCommands.delete(e.sessionId), e.composerId && this._composerPersistentSessionId.delete(e.composerId), this._fireDidDisposeSession(e.sessionId), i.fire(n), i.dispose());
        },
        onDisposed: i.event,
        onExit: r => ({
          dispose: () => {}
        }),
        getCwd: async () => e.cwd,
        resource: void 0,
        xterm: void 0,
        shellLaunchConfig: {
          hideFromUser: !0,
          name: e.name,
          icon: Oe.infinity
        },
        interrupt: () => this.cancelStream(e.sessionId),
        _isLazyPlaceholder: !0,
        _isHeadlessPlaceholder: e.isHeadless === !0
      }, n;
    }
    getSessionIdForInstance(e) {
      for (const [t, n] of this._sessionInstances.entries()) if (n === e || n.instanceId === e.instanceId) return t;
      for (const [t, n] of this._mirrorTerminals.entries()) if (n === e || n.instanceId === e.instanceId) return t;
    }
    getLastLineNumber(e) {
      return 0;
    }
    _getWorkspaceSchema() {
      return this._remoteAgentService.getConnection()?.remoteAuthority ? ft.vscodeRemote : ft.file;
    }
    _getWorkspaceRootUri() {
      return this._historyService.getLastActiveWorkspaceRoot(this._getWorkspaceSchema());
    }
    _getRemoteAuthority() {
      return this._remoteAgentService.getConnection()?.remoteAuthority;
    }
    async _getBackendOS() {
      let e = dp;
      if (this._getRemoteAuthority()) {
        const n = await this._remoteAgentService.getEnvironment();
        n && (e = n.os);
      }
      return e;
    }
    async _getWorkingDirectoryWithFallback() {
      const e = this._getWorkspaceRootUri();
      if (e) try {
        return await this._preparePathForShell(e);
      } catch (n) {
        this._logService.warn("[TerminalExecutionService3] Failed to prepare workspace path, falling back to user home:", n);
      }
      const t = this._nativeEnvironmentService.userHome;
      if (t) try {
        return await this._preparePathForShell(t);
      } catch (n) {
        return this._logService.warn("[TerminalExecutionService3] Failed to prepare user home path, using as-is:", n), t.fsPath;
      }
      return "";
    }
    _unquotePath(e) {
      return e.startsWith('"') && e.endsWith('"') || e.startsWith("'") && e.endsWith("'") ? e.slice(1, -1) : e;
    }
    async _preparePathForShell(e) {
      try {
        const t = this._getRemoteAuthority(),
          n = await this._getBackendOS(),
          i = await this._terminalInstanceService.getBackend(t),
          r = await this._terminalProfileResolverService.getDefaultProfile({
            remoteAuthority: t,
            os: n
          }),
          s = r?.path;
        let o;
        if (n === Wl.Windows && s) {
          const c = s.toLowerCase();
          c.includes("bash.exe") && !c.includes("git") ? o = "wsl" : c.includes("bash.exe") && c.includes("git") && (o = "gitbash");
        }
        const a = await lop(e, s, r?.profileName || "", o, i, n);
        return this._unquotePath(a);
      } catch (t) {
        return this._logService.warn("[TerminalExecutionService3] Failed to prepare path for shell, using original path:", t), typeof e == "string" ? e : e.fsPath;
      }
    }
    async startSession(e, t) {
      let n = e;
      if (this._logService.debug(`[TerminalExecutionService3.startSession] _cwd=${e}, composerId=${t?.composerId}`), !n && t?.composerId && (n = this._composerDataService.getComposerDataIfLoaded(t.composerId)?.gitWorktree?.worktreePath ?? n, this._logService.debug(`[TerminalExecutionService3.startSession] After composer check: cwd=${n}`)), n) n = await this._preparePathForShell(n), this._logService.debug(`[TerminalExecutionService3.startSession] After preparePathForShell: cwd=${n}`);else {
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
      const r = t?.disableTerminalOutputUiStreaming === !0;
      let s;
      try {
        s = r ? this._createTerminalPlaceholder({
          sessionId: i,
          composerId: t.composerId,
          name: "Cursor",
          cwd: n,
          isHeadless: !0
        }) : await this._terminalService.createTerminal({
          config: {
            name: "Cursor",
            icon: Oe.infinity,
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
    endSession(e) {
      const t = this._sessionInstances.get(e);
      if (!t) throw new Error(`Terminal instance for session ${e} not found`);
      t.dispose(), this._sessionInstances.delete(e), this._shellExecService.disposeSession(e).catch(() => {});
      for (const [n, i] of this._composerPersistentSessionId) if (i === e) {
        this._composerPersistentSessionId.delete(n);
        break;
      }
      this._sessionOutputBuffers.delete(e), this._sessionCommandOutputs.delete(e), this._sessionCommands.delete(e), this._fireDidDisposeSession(e);
    }
    leakSession(e) {
      this._sessionInstances.delete(e);
      for (const [t, n] of this._composerPersistentSessionId) if (n === e) {
        this._composerPersistentSessionId.delete(t);
        break;
      }
      this._sessionOutputBuffers.delete(e), this._sessionCommandOutputs.delete(e), this._sessionCommands.delete(e), this._fireDidDisposeSession(e);
    }
    cancelStream(e) {
      if (!this._sessionInstances.get(e)) {
        this._shellExecService.cancel(e).catch(() => {});
        return;
      }
      const n = this._executionAbortControllers.get(e);
      n && (n.abort(), this._executionAbortControllers.delete(e)), this._shellExecService.cancel(e).catch(() => {});
    }
    async *executeStream(e, t, n) {
      const i = "[TerminalExecutionService3.executeStream]";
      this._logService.debug(`${i} START - sessionId=${e}, command="${t.substring(0, 100)}${t.length > 100 ? "..." : ""}"`), this._logService.debug(`${i} options: ${JSON.stringify({
        hasSignal: !!n?.signal,
        timeout: n?.timeout,
        sandboxPolicyType: n?.sandboxPolicy?.type,
        sandboxPolicyAdditionalReadwritePaths: n?.sandboxPolicy?.additionalReadwritePaths,
        sandboxPolicyNetworkAccess: n?.sandboxPolicy?.networkAccess
      })}`);
      const r = Date.now();
      if (!this._sessionInstances.get(e)) throw this._logService.error(`${i} Terminal instance not found for session ${e}`), new Error(`Terminal instance for session ${e} not found`);
      this._sessionCommands.set(e, t);
      const s = this._mirrorTerminals.get(e);
      if (s && !s.isDisposed) {
        const j = `Cursor (${this._extractCommandDescription(t)})`;
        s.rename(j);
      }
      let o = this._sessionOutputBuffers.get(e);
      if (!o) {
        const G = this._configurationService.getValue("terminal.integrated.scrollback") || 1e3;
        o = new eWm(Math.min(G, 5e3)), this._sessionOutputBuffers.set(e, o);
      }
      const a = this._configurationService.getValue("terminal.integrated.scrollback") || 1e3,
        c = new eWm(Math.min(a, 5e3));
      let l = null,
        u = !1,
        h = !1,
        p = 0;
      const g = `${e}_${Date.now()}`;
      let f = !0;
      const v = new AbortController();
      this._executionAbortControllers.set(e, v);
      const b = this._shellExecService.onEvent(e, G => {
          if (!f) {
            this._logService.debug(`[TerminalExecutionService3] Ignoring event for completed execution ${g}`);
            return;
          }
          if (!this._sessionInstances.has(e)) {
            this._logService.debug(`[TerminalExecutionService3] Ignoring event for disposed session ${e}`);
            return;
          }
          G.type === "stdout" || G.type === "stderr" ? (o.append(G.data), c.append(G.data), M = !0) : G.type === "suppressed_output" ? (o.append(j3a), c.append(j3a), M = !0) : G.type === "exit" && (l = G.code, h = !0);
        }),
        y = () => {
          u = !0, this._shellExecService.cancel(e).catch(G => {
            this._logService.error("[TerminalExecutionService3] Error cancelling shell exec:", G);
          });
        };
      n?.signal && n.signal.addEventListener("abort", y, {
        once: !0
      }), v.signal.addEventListener("abort", y, {
        once: !0
      }), this._sessionCommands.set(e, t), yield {
        type: "update",
        content: "",
        isAiEnded: !1
      }, this._notifyPseudoTerminalsCommandStart(e, t);
      let w;
      this._logService.debug(`${i} Calling shellExecService.execute with sandboxPolicy: ${JSON.stringify({
        type: n?.sandboxPolicy?.type,
        networkAccess: n?.sandboxPolicy?.networkAccess,
        additionalReadwritePaths: n?.sandboxPolicy?.additionalReadwritePaths
      })}`), this._shellExecService.execute(e, t, {
        interactive: !1,
        sandboxPolicy: n?.sandboxPolicy
      }).catch(G => {
        w = G instanceof Error ? G : new Error(String(G)), this._logService.error(`${i} shellExecService.execute error:`, w), f = !1, h = !0;
      });
      let E = "",
        x = 0,
        A = 0,
        M = !1;
      const D = G => {
        const j = Date.now(),
          q = G.length - A;
        let z;
        return q > 50 * 1024 ? z = 1e3 : q > 5 * 1024 ? z = 200 : z = 50, j - x >= z;
      };
      for (; !w && !h && !v.signal.aborted;) {
        if (M) {
          const G = c.getOutput();
          G !== E && D(G) && (yield {
            type: "update",
            content: G,
            isAiEnded: !1
          }, E = G, x = Date.now(), A = G.length, p++, M = !1);
        }
        await new Promise(G => setTimeout(G, 25));
      }
      const L = c.getOutput();
      L !== E && (yield {
        type: "update",
        content: L,
        isAiEnded: !1
      }, p++), n?.signal && n.signal.removeEventListener("abort", y), v.signal.removeEventListener("abort", y), b.dispose(), this._executionAbortControllers.delete(e), f && (f = !1);
      const O = c.getOutput(),
        F = Math.round((Date.now() - r) / 1e3);
      if (this._logService.debug(`[TerminalExecutionService3] Final stats for session ${e}: ${JSON.stringify({
        totalUpdatesEmitted: p,
        executionTimeSeconds: F,
        aborted: u,
        exitCode: l,
        finalOutputSize: O.length
      })}`), w) {
        const G = {
            exitCode: 1,
            output: `Error: ${w.message}
${O}`,
            duration: 0,
            isAiEnded: !1,
            endedReason: JX.EXECUTION_FAILED
          },
          j = this._sessionCommandOutputs.get(e) || [];
        return j.push({
          command: t,
          output: G.output,
          exitCode: G.exitCode
        }), this._sessionCommandOutputs.set(e, j), G;
      }
      const H = {
          exitCode: l ?? 0,
          output: O,
          duration: 0,
          isAiEnded: !1,
          endedReason: u || v.signal.aborted ? JX.EXECUTION_ABORTED : JX.EXECUTION_COMPLETED
        },
        B = this._sessionCommandOutputs.get(e) || [];
      return B.push({
        command: t,
        output: O,
        exitCode: H.exitCode
      }), this._sessionCommandOutputs.set(e, B), H;
    }
    async getOrCreatePersistentAITerminal(e) {
      let t = this._composerPersistentSessionId.get(e),
        n;
      if (!t) {
        const r = this._composerDataService.getHandleIfLoaded(e),
          o = (r ? this._composerDataService.getComposerData(r) : void 0)?.gitWorktree?.worktreePath,
          a = await this._preparePathForShell(o ?? (await this._getWorkingDirectoryWithFallback()));
        n = a;
        const {
          sessionId: c
        } = await this._shellExecService.createSession({
          cwd: a
        });
        t = c, this._disposedSessionIds.delete(t), this._composerPersistentSessionId.set(e, t);
      }
      let i = this._sessionInstances.get(t) || this._mirrorTerminals.get(t);
      if (!i || i.isDisposed) {
        const r = this._shellExecService.getSessionHistory(t),
          s = n || r?.cwd || (await this._getWorkingDirectoryWithFallback());
        i = this._createTerminalPlaceholder({
          sessionId: t,
          composerId: e,
          name: "Cursor (Persistent)",
          cwd: s
        }), this._sessionInstances.set(t, i);
      }
      return {
        sessionId: t,
        terminalInstance: i
      };
    }
    async createBackgroundAITerminal(e, t, n) {
      const i = this._composerDataService.getHandleIfLoaded(e),
        s = (i ? this._composerDataService.getComposerData(i) : void 0)?.gitWorktree?.worktreePath,
        o = await this._preparePathForShell(s ?? (await this._getWorkingDirectoryWithFallback())),
        {
          sessionId: a
        } = await this._shellExecService.createSession({
          cwd: o
        });
      this._disposedSessionIds.delete(a), this._sessionCommands.set(a, t);
      const c = this._extractCommandDescription(t),
        u = this._shellExecService.getSessionHistory(a)?.cwd || o,
        h = `Cursor (${c})`;
      if (n?.disableTerminalOutputUiStreaming === !0) {
        const g = this._createTerminalPlaceholder({
          sessionId: a,
          composerId: e,
          name: h,
          cwd: u,
          isHeadless: !0
        });
        return this._sessionInstances.set(a, g), this._composerTerminalService.registerBackgroundAITerminal(e, g), {
          sessionId: a,
          terminalInstance: g
        };
      }
      const p = await this._terminalService.createTerminal({
        config: {
          name: h,
          icon: Oe.infinity,
          isFeatureTerminal: !1,
          isTransient: !1,
          hideFromUser: !0,
          strictEnv: !1,
          customPtyImplementation: JHm(a, this._shellExecService, this, h, t, u)
        }
      });
      return p.rename && (await p.rename(h)), this._composerTerminalService.registerBackgroundAITerminal(e, p), this._sessionInstances.set(a, p), this._mirrorTerminals.set(a, p), p.onDisposed(() => {
        this._mirrorTerminals.delete(a), this._sessionInstances.delete(a), this._sessionCommands.delete(a), this._fireDidDisposeSession(a);
      }), {
        sessionId: a,
        terminalInstance: p
      };
    }
    async createMirrorTerminal(e) {
      const t = this._mirrorTerminals.get(e);
      if (t && !t.isDisposed) return t;
      const n = this._shellExecService.getSessionHistory(e),
        i = n?.cwd;
      let r = this._sessionCommands.get(e);
      !r && n && n.executions.length > 0 && (r = n.executions[n.executions.length - 1].command);
      const o = `Cursor (${r ? this._extractCommandDescription(r) : "Shell"})`,
        a = await this._terminalService.createTerminal({
          config: {
            name: o,
            icon: Oe.infinity,
            isFeatureTerminal: !1,
            isTransient: !1,
            hideFromUser: !1,
            strictEnv: !1,
            customPtyImplementation: JHm(e, this._shellExecService, this, o, r, i)
          }
        });
      await a.rename(o), this._mirrorTerminals.set(e, a);
      const c = this._findComposerIdForSession(e);
      c && this._composerTerminalService.registerBackgroundAITerminal(c, a);
      const l = this._sessionInstances.get(e);
      return l && l._isLazyPlaceholder && this._sessionInstances.set(e, a), a.onDisposed(() => {
        this._mirrorTerminals.delete(e), this._sessionInstances.get(e) === a && this._sessionInstances.delete(e), this._fireDidDisposeSession(e);
      }), a;
    }
    _findComposerIdForSession(e) {
      for (const [t, n] of this._composerPersistentSessionId) if (n === e) return t;
    }
    _extractCommandDescription(e) {
      const t = e.trim().split(/\s+/);
      if (t.length === 0) return "Shell";
      const n = t[0].split("/").pop() || t[0];
      return t.length === 1 ? n : t[1] && !t[1].startsWith("-") ? `${n} ${t[1].substring(0, 20)}${t[1].length > 20 ? "..." : ""}` : n;
    }
    getSessionOutput(e) {
      return this._sessionOutputBuffers.get(e)?.getOutput();
    }
    getSessionCommandOutputs(e) {
      return this._sessionCommandOutputs.get(e);
    }
    registerPseudoTerminal(e, t) {
      this._sessionPseudoTerminals.has(e) || this._sessionPseudoTerminals.set(e, new Set()), this._sessionPseudoTerminals.get(e).add(t);
    }
    unregisterPseudoTerminal(e, t) {
      const n = this._sessionPseudoTerminals.get(e);
      n && (n.delete(t), n.size === 0 && this._sessionPseudoTerminals.delete(e));
    }
    _notifyPseudoTerminalsCommandStart(e, t) {
      const n = this._sessionPseudoTerminals.get(e);
      if (n) for (const i of n) i.onCommandStart && i.onCommandStart(t);
    }
    getServiceVersion() {
      return "v3";
    }
  };
V3a = re([C(0, Af), C(1, RJt), C(2, UUn), C(3, qt), C(4, h0), C(5, Jd), C(6, cse), C(7, dz), C(8, lne), C(9, Qs), C(10, Gn)], V3a);
var gti = vn("terminalExecutionServiceV3");
un(gti, V3a, 0), X$h(), eh(), qZ(), sz(), wo(), H2(), $i(), Ks(), Dg(), I(), we(), rg(), fT(), Mn(), nt(), eo(), eh(), n5o(), uu(), tf(), Mp(), Wcr(), O0(), I(), uu(), gn(), Ct(), ga(), qn(), Si(), hm(), we(), xo();
var gew = !0;
function RT(e) {
  gew && console.log(`[TerminalExecution] (${new Date().toLocaleString()}) ${e}`);
}
function few(e) {
  const t = e.split(`
`);
  for (let n = t.length - 1; n >= 0; n--) {
    const i = t[n].replace(/\r$/, "");
    if (i.trim() === "") continue;
    const r = i.trim();
    return !!(r === ">" || /(?:password|passphrase)\s*:\s*$/i.test(r) || /\[\s*[Yy]\s*\/\s*[Nn]\s*\]\s*$/.test(r) || /\(\s*[Yy]\s*\/\s*[Nn]\s*\)\s*$/.test(r) || /(?:press\s+(?:enter|return)|press\s+any\s+key)\b.*$/i.test(r));
  }
  return !1;
}