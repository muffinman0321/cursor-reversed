var vew = class {
  constructor(e, t, n, i) {
    this._terminalProfileService = e, this._terminalService = t, this._remoteAgentService = n, this._environmentService = i, this._supportedShells = ["bash", "fish", "zsh", "pwsh", "git bash"], this._platformAwareJoin = Lw, this._platformAwareBasename = du, n.getConnection() !== null && (this._platformAwareJoin = su.join, this._platformAwareBasename = su.basename), this._shellPathPromise = $l(5e3).then(() => this._determineShellPath()), this._warmTerminalPromise = this._createWarmTerminal(), $l(12e4).then(async () => {
      try {
        RT("Re-running shell path determination after 2 minutes");
        const r = await this._determineShellPath();
        r && (this._shellPathPromise = Promise.resolve(r));
      } catch {}
    });
  }
  async createNewTerminal() {
    const e = await this._warmTerminalPromise;
    return this._warmTerminalPromise = this._createWarmTerminal(), e;
  }
  async waitForPromptReady(e) {
    let t = e.capabilities.get(2);
    if (t === void 0) {
      RT("No command detection capability found, skipping waiting for prompt");
      return;
    }
    if (RT(`Current prompt input model value length: ${t.promptInputModel.value.length}`), t.promptInputModel.value.length === 0) {
      await Promise.race([It.toPromise(t.promptInputModel.onDidStartInput), $l(3e3)]), RT(`Prompt input model value length after wait: ${t.promptInputModel.value.length}`);
      return;
    }
  }
  async _createWarmTerminal() {
    const e = await this._shellPathPromise;
    if (e) {
      const n = await this._createTerminalAndWaitForShellIntegration(e);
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
    const e = this._terminalProfileService.availableProfiles.slice().filter(n => this._supportedShells.includes(n.profileName) || n.isDefault).sort((n, i) => n.isDefault ? -1 : i.isDefault ? 1 : this._supportedShells.includes(n.profileName) ? -1 : this._supportedShells.includes(i.profileName) ? 1 : n.isAutoDetected ? i.isAutoDetected ? 0 : 1 : -1);
    RT(`Found ${e.length} profiles: ${e.map(n => n.path).join(", ")}`);
    let t;
    for (const n of e) {
      const i = await this._createTerminalAndWaitForShellIntegration(n.path);
      if (q3a(i)) return RT(`Found shell integration in profile: ${n.path}`), i.dispose(), n.path;
      this._supportedShells.includes(i.processName) && !t && (RT(`No shell integration found in profile: ${n.path}, using as backup`), t = n.path), i.dispose();
    }
    return t;
  }
  async _createTerminalAndWaitForShellIntegration(e) {
    RT(`Creating terminal with shell path: ${e}`);
    const t = await this._createTerminal(e);
    if (q3a(t)) return RT(`Terminal has shell integration: ${e}`), t;
    const n = Date.now();
    let i;
    if (await Promise.race([new Promise(s => {
      i = t.capabilities.onDidAddCapabilityType(o => {
        if (o === 2) {
          i?.dispose();
          const a = Date.now() - n;
          RT(`Shell integration capability detected after ${a}ms: ${e}`), s();
        }
      });
    }), $l(6e3)]), i?.dispose(), q3a(t)) return RT(`Terminal has shell integration after timeout: ${e}`), t;
    const r = await this._getShellIntegrationScriptPath(e);
    if (r === void 0) return RT(`No shell integration script found for: ${e}`), t;
    try {
      const s = this._platformAwareBasename(e).toLowerCase().replace(".exe", "");
      let o;
      s === "fish" || s === "zsh" ? o = `source ${r}` : o = `. "${r}"`, await t.sendText(o + `
\f`, !0), await new Promise(a => setTimeout(a, 500)), RT(`Sourced shell integration script: ${e}`);
    } catch (s) {
      RT(`Error attempting to manually source shell integration script: ${s}`);
    }
    return t;
  }
  async _createTerminal(e) {
    const t = await this._terminalService.createTerminal({
      config: {
        executable: e,
        args: Ho ? [] : ["-l"],
        isFeatureTerminal: !0,
        isTransient: !0,
        hideFromUser: !0,
        forceShellIntegration: !0,
        name: "Cursor",
        icon: Oe.infinity,
        env: {
          ...(Ho ? {} : {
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
    return await t.processReady, t;
  }
  async _getShellIntegrationScriptPath(e) {
    const t = this._platformAwareBasename(e).toLowerCase().replace(".exe", "");
    RT(`Getting shell integration script path for: ${e} (derived shell: ${t})`);
    let n;
    switch (t) {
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
        RT("Cannot determine shell integration script for unknown shell type");
        return;
    }
    let i;
    this._remoteAgentService.getConnection()?.remoteAuthority ? i = (await this._remoteAgentService.getEnvironment())?.appRoot.fsPath ?? this._environmentService.appRoot : i = this._environmentService.appRoot;
    const s = this._platformAwareJoin(i, "out", "vs", "workbench", "contrib", "terminal", "common", "scripts", n);
    return RT(`Full shell integration script path: ${s}`), s;
  }
};
async function* _ew(e, t, n, i, r, s, o, a, c, l) {
  const u = new We(),
    h = s?.skipAiCheck !== void 0 ? !s.skipAiCheck : l?.getValue(ais) && o === void 0;
  RT(`getTerminalEvents: enableAiChecks: ${h}, enableAiHangDetection: ${c}`);
  let p = null;
  o && !a && (p = new Promise(L => {
    const O = o.onCommandFinished(F => {
      let H = tWm(F.getOutput() ?? "");
      RT("Command finished, getting output."), L({
        type: "end",
        exitCode: F.exitCode,
        content: H,
        isAiEnded: !1,
        endedReason: n.signal.aborted ? JX.EXECUTION_ABORTED : JX.EXECUTION_COMPLETED
      });
    });
    u.add(O);
  }));
  const g = s?.commandRunTimeoutMs ?? 1e3;
  yield {
    type: "update",
    content: "",
    isAiEnded: !1
  };
  let f = Date.now(),
    v = s?.commandChangeCheckIntervalMs ?? 500;
  const b = 1.5,
    y = 1e3 * 60 * 5,
    w = s?.idleTimeoutSeconds;
  let E = Date.now();
  const x = 1e4;
  let A = {
    type: "end",
    content: "",
    isAiEnded: !1,
    exitCode: void 0,
    endedReason: void 0
  };
  const M = e.onData(() => {
    E = Date.now();
  });
  u.add(M);
  const D = new Promise(L => {
    n.signal.aborted ? L(void 0) : n.signal.addEventListener("abort", () => L(void 0), {
      once: !0
    });
  });
  try {
    for (;;) {
      if (n.signal.aborted) {
        RT("Command aborted, returning current content"), A.content = nWm(e, t), A.isAiEnded = !1, A.endedReason = JX.EXECUTION_ABORTED, A.exitCode = e.exitCode;
        break;
      }
      const L = nWm(e, t);
      if (L !== A.content && (A.content = L, yield {
        type: "update",
        content: L,
        isAiEnded: !1
      }), Date.now() - E > g) {
        const j = Date.now() - f,
          q = c === !0 && j > x && Date.now() - E > g;
        if (q && few(L)) {
          RT("Detected command is waiting for input, interrupting"), e.interrupt(), A.isAiEnded = !0, A.exitCode = e.exitCode, A.endedReason = JX.EXECUTION_ABORTED;
          break;
        }
        if (h) {
          const z = await bew(i, L, q, r, s?.chatRequestId, n.signal);
          if (p === null && z.isFinished) {
            RT("Command finished: Yes"), e.interrupt(), A.isAiEnded = !0, A.exitCode = z.exitCode ?? e.exitCode, A.endedReason = z.reason ?? JX.EXECUTION_COMPLETED;
            break;
          }
          if (RT(`HANG DETECTION
shouldCheckForHangs: ${q}
aiResult.isHanging: ${z.isHanging}`), q && z.isHanging) {
            RT("Command hanging: Yes"), e.interrupt(), A.isAiEnded = !0, A.exitCode = z.exitCode ?? e.exitCode, A.endedReason = z.reason ?? JX.EXECUTION_ABORTED;
            break;
          }
        }
        v = Math.min(v * b, y);
      }
      if (s?.idleTimeoutSeconds !== void 0 && Date.now() - E > s.idleTimeoutSeconds * 1e3) {
        RT(`Command timed out after ${s.idleTimeoutSeconds} seconds`), e.interrupt(), A.isAiEnded = !1, A.endedReason = JX.IDLE_TIMEOUT;
        break;
      }
      let O;
      const F = new Promise(j => {
          O = e.onData(() => j(void 0));
        }),
        H = new Promise(j => setTimeout(j, v)),
        B = [F, H, D];
      if (p && B.push(p), w !== void 0) {
        const j = Date.now() - E,
          q = w * 1e3 - j,
          z = new Promise(Y => setTimeout(Y, q));
        B.push(z);
      }
      const G = await Promise.race(B);
      if (G !== void 0) {
        A = G;
        break;
      }
      O && O.dispose();
    }
    yield A;
  } finally {
    u.dispose();
  }
}
function tWm(e) {
  const t = e.split(`
`);
  let n = 0,
    i = t.length - 1;
  for (; n <= i && t[n].trim() === "";) n++;
  for (; i >= n && t[i].trim() === "";) i--;
  return t.length > 1 ? e = t.slice(n, i + 1).join(`
`) : e = t[0].trim(), e.trim() === "" ? "" : e;
}
function nWm(e, t) {
  const n = e.xterm?.raw.buffer.active;
  if (!n) return "";
  const i = e.xterm?.getBufferLength() ?? 0;
  let r = "";
  for (let s = t; s < i; s++) {
    let o = n.getLine(s);
    if (o === void 0) continue;
    let a = (o.isWrapped ? "" : `
`) + o.translateToString(!0);
    r += a;
  }
  return tWm(r);
}
async function bew(e, t, n, i, r, s) {
  try {
    if (Dc.localMode) return {
      isFinished: !1
    };
    RT(`Checking if terminal is finished.
	Command: ${i}
	Hang Detection: ${n}
	Output: ${t}`);
    const a = await (await e.aiClient()).isTerminalFinishedV2({
        terminalContent: t,
        checkForHangs: n,
        chatRequestId: r,
        command: i
      }, {
        signal: s
      }),
      c = {
        isFinished: !!a.isFinished,
        reason: a.endedReason,
        exitCode: a.exitCode,
        isHanging: a.isHanging
      };
    return RT(`Response from isTerminalFinished ${JSON.stringify(c, null, 2)}`), c;
  } catch (o) {
    return console.error("Error in _isTerminalFinished:", o), {
      isFinished: !1
    };
  }
}
function yew(e) {
  let t = e.xterm?.getBufferLength() ?? 0,
    n = 0;
  for (; (e.xterm?.getBufferLines(t, t + 1).at(0)?.length ?? 0) === 0;) {
    if (t--, t <= 0 || n > 100) return 0;
    n++;
  }
  return t;
}
function Sew(e) {
  const t = e.trim();
  return t.match(/npm\s+run\s+(dev|start|serve)/) ? "Dev Server" : t.match(/npm\s+run\s+watch/) ? "File Watcher" : t.includes("python") && t.includes("server") ? "Python Server" : t.includes("docker run") ? "Docker Container" : t.split(" ").slice(0, 3).join(" ");
}
function q3a(e) {
  return e.capabilities.has(2);
}
ea(), Sn(), Ks(), Tp();
var z3a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this._terminalService = e, this._aiService = t, this._terminalProfileService = n, this._environmentService = i, this._remoteAgentService = r, this._composerTerminalService = s, this._aiServerConfigService = o, this._analyticsService = a, this._experimentService = c, this._metricsService = l, this._configurationService = u, this._sessionIdToTerminal = new BUn(20, (h, p) => {
      this._cleanupTerminalBySessionId(h);
    }), this._leakedInstanceIds = new BUn(20, (h, p) => {}), this._terminalFactory = new vew(this._terminalProfileService, this._terminalService, this._remoteAgentService, this._environmentService);
  }
  getTerminalInstance(e) {
    if (!e) return;
    const t = this._sessionIdToTerminal.get(e);
    if (t === void 0) {
      const n = this._leakedInstanceIds.get(e);
      if (n !== void 0) {
        const i = this._terminalService.instances.find(r => r.instanceId === n);
        if (i && !i.isDisposed) return i;
        this._leakedInstanceIds.delete(e);
      }
      return;
    }
    if (t.terminal.isDisposed) {
      this._cleanupTerminalBySessionId(e);
      return;
    }
    return t.terminal;
  }
  getSessionIdForInstance(e) {
    for (const [t, n] of this._sessionIdToTerminal) if (n.terminal === e || n.terminal.instanceId === e.instanceId) return t;
    for (const [t, n] of this._leakedInstanceIds) if (n === e.instanceId) return t;
  }
  getLastLineNumber(e) {
    return yew(e);
  }
  async startSession(e, t) {
    const i = (await this._terminalFactory.createNewTerminal()).terminal,
      r = zn();
    this._sessionIdToTerminal.set(r, {
      terminal: i,
      primed: !0
    });
    const s = t?.terminalStartupMaxAttempts ?? 10,
      o = t?.terminalStartupRetryIntervalMs ?? 100;
    await new Promise(a => setTimeout(a, 100));
    for (let a = 0; a < s; a++) {
      if (!this._getTerminalIsEmpty(i, 0)) return {
        sessionId: r,
        terminalInstance: i
      };
      await new Promise(c => setTimeout(c, o));
    }
    return {
      sessionId: r,
      terminalInstance: i
    };
  }
  endSession(e) {
    this._cleanupTerminalBySessionId(e);
  }
  leakSession(e) {
    RT(`Detaching terminal session ${e}`);
    const t = this._sessionIdToTerminal.get(e);
    t && (t.primed = !1, t.currentExecutionAbortController?.abort(), this._leakedInstanceIds.set(e, t.terminal.instanceId)), this._sessionIdToTerminal.delete(e);
  }
  cancelStream(e) {
    RT("Cancelling stream for terminal.");
    const t = this._sessionIdToTerminal.get(e);
    if (t === void 0) throw new Error(`Terminal instance for session ${e} not found`);
    t.terminal.interrupt(), t.currentExecutionAbortController?.abort(), t.currentExecutionAbortController = void 0;
  }
  async getOrCreatePersistentAITerminal(e) {
    RT(`Getting persistent AI terminal for composer ${e}`);
    let t = this._composerTerminalService.getPersistentAITerminal(e);
    t || (RT(`No persistent AI terminal found for composer ${e}, creating new one`), t = (await this._terminalFactory.createNewTerminal()).terminal, this._composerTerminalService.registerPersistentAITerminal(e, t));
    const n = zn();
    return this._sessionIdToTerminal.set(n, {
      terminal: t,
      primed: !0
    }), RT(`Created persistent AI terminal for composer ${e}`), {
      sessionId: n,
      terminalInstance: t
    };
  }
  _cleanupTerminalBySessionId(e) {
    const t = this._sessionIdToTerminal.get(e);
    if (t === void 0) {
      this._leakedInstanceIds.delete(e);
      return;
    }
    t.currentExecutionAbortController !== void 0 && t.currentExecutionAbortController.abort(), t.terminal.isDisposed || t.terminal.dispose(), this._sessionIdToTerminal.delete(e), this._leakedInstanceIds.delete(e);
  }
  dispose() {
    for (const [e, t] of this._sessionIdToTerminal) this._cleanupTerminalBySessionId(e);
    this._sessionIdToTerminal.clear(), this._leakedInstanceIds.clear(), super.dispose();
  }
  async createBackgroundAITerminal(e, t, n) {
    const r = `Cursor (${Sew(t)})`;
    RT(`Creating background AI terminal for composer ${e}`);
    const o = (await this._terminalFactory.createNewTerminal()).terminal;
    o.rename(r), this._composerTerminalService.registerBackgroundAITerminal(e, o);
    const a = zn();
    return this._sessionIdToTerminal.set(a, {
      terminal: o,
      primed: !0
    }), RT(`Created background AI terminal for composer ${e}`), {
      sessionId: a,
      terminalInstance: o
    };
  }
  async *executeStream(e, t, n) {
    const i = Date.now(),
      r = this._sessionIdToTerminal.get(e);
    if (r === void 0) throw new Error(`Terminal instance for session ${e} not found`);
    const s = r.terminal;
    let o = s.capabilities.get(2);
    const a = new AbortController();
    r.currentExecutionAbortController = a, n?.signal && (n.signal.aborted ? a.abort() : n.signal.addEventListener("abort", () => {
      a.abort();
    }, {
      once: !0
    })), yield {
      type: "update",
      content: "",
      isAiEnded: !1
    };
    try {
      if (r.primed || (await this._terminalFactory.waitForPromptReady(s), r.primed = !0), !o || o.promptInputModel.value.length > 0) {
        const p = this._aiServerConfigService.cachedServerConfig.chatConfig?.dontSendCtrlCBeforeCommand ? "" : "";
        await s.sendText(p, !1), await new Promise(g => setTimeout(g, 100));
      }
      const c = !1,
        l = n?.aiCheckForHangs ?? !0;
      RT(`[TerminalExecutionService2] enableAiHangDetection: ${l}, session ${e}`), this._metricsService.increment({
        stat: "terminal_execution_service.ai_hang_detection",
        tags: {
          enabled: l ? "true" : "false"
        }
      });
      const u = this.getLastLineNumber(s);
      await s.sendText(t, !0, !0);
      const h = _ew(s, u, a, this._aiService, t, n, o, c, l, this._configurationService);
      for await (const p of h) if (p.type === "update") yield p;else return yield {
        type: "update",
        content: p.content,
        isAiEnded: p.isAiEnded
      }, {
        exitCode: p.exitCode,
        output: p.content,
        duration: Date.now() - i,
        isAiEnded: p.isAiEnded,
        endedReason: p.endedReason
      };
      throw RT("Execution ended without returning a result"), new Error("Execution ended without returning a result");
    } catch (c) {
      return {
        exitCode: 1,
        output: `Error: ${c.message}`,
        duration: Date.now() - i,
        isAiEnded: !1,
        endedReason: JX.EXECUTION_FAILED
      };
    }
  }
  _getTerminalIsEmpty(e, t) {
    const n = e.xterm?.raw.buffer.normal;
    if (n === void 0) return !0;
    const i = e.xterm?.raw.buffer.normal.length ?? 0;
    if (!this._getRawBufferLines(n, Math.min(i, t), i).every(c => c.trim() === "")) return !1;
    const s = e.xterm?.raw.buffer.alternate;
    if (s === void 0) return !0;
    const o = e.xterm?.raw.buffer.alternate.length ?? 0;
    return !!this._getRawBufferLines(s, Math.min(o, t), o).every(c => c.trim() === "");
  }
  _getRawBufferLines(e, t, n) {
    const i = [];
    for (let r = t; r < n; r++) {
      let s = e.getLine(r);
      if (!s) continue;
      let o = s.translateToString(!0);
      i.push(o);
    }
    return i;
  }
  getServiceVersion() {
    return "v2";
  }
};
z3a = re([C(0, Af), C(1, ju), C(2, Cye), C(3, cse), C(4, Jd), C(5, UUn), C(6, KS), C(7, Yo), C(8, zr), C(9, yp), C(10, qt)], z3a);
var $Mr = vn("terminalExecutionServiceV2");
un($Mr, z3a, 0), jr();
function kew(e, t) {
  throw new Error("toolsV2 removed - shouldProcessDiagnostics no longer available");
}
var iWm = 10;
function rWm(e) {
  throw new Error("toolsV2 removed - createLinterErrorTracker no longer available");
}
function wew(e) {
  const t = e?.trim();
  if (t) try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: t
    }).format(new Date(0)), t;
  } catch {
    return;
  }
}