async function* e8x(t, e, n, i, r, s, o, a, l, c) {
  const u = new Pt(),
    d = s?.skipAiCheck !== void 0 ? !s.skipAiCheck : c?.getValue(o4o) && o === void 0;
  KA(`getTerminalEvents: enableAiChecks: ${d}, enableAiHangDetection: ${l}`);
  let h = null;
  o && !a && (h = new Promise(A => {
    const P = o.onCommandFinished(M => {
      let N = Wiy(M.getOutput() ?? "");
      KA("Command finished, getting output."), A({
        type: "end",
        exitCode: M.exitCode,
        content: N,
        isAiEnded: !1,
        endedReason: n.signal.aborted ? Kse.EXECUTION_ABORTED : Kse.EXECUTION_COMPLETED
      });
    });
    u.add(P);
  }));
  const p = s?.commandRunTimeoutMs ?? 1e3;
  yield {
    type: "update",
    content: "",
    isAiEnded: !1
  };
  let f = Date.now(),
    g = s?.commandChangeCheckIntervalMs ?? 500;
  const _ = 1.5,
    b = 1e3 * 60 * 5,
    y = s?.idleTimeoutSeconds;
  let S = Date.now();
  const k = 1e4;
  let w = {
    type: "end",
    content: "",
    isAiEnded: !1,
    exitCode: void 0,
    endedReason: void 0
  };
  const T = t.onData(() => {
    S = Date.now();
  });
  u.add(T);
  const I = new Promise(A => {
    n.signal.aborted ? A(void 0) : n.signal.addEventListener("abort", () => A(void 0), {
      once: !0
    });
  });
  try {
    for (;;) {
      if (n.signal.aborted) {
        KA("Command aborted, returning current content"), w.content = Giy(t, e), w.isAiEnded = !1, w.endedReason = Kse.EXECUTION_ABORTED, w.exitCode = t.exitCode;
        break;
      }
      const A = Giy(t, e);
      if (A !== w.content && (w.content = A, yield {
        type: "update",
        content: A,
        isAiEnded: !1
      }), Date.now() - S > p) {
        const j = Date.now() - f,
          $ = l === !0 && j > k && Date.now() - S > p;
        if ($ && Z7x(A)) {
          KA("Detected command is waiting for input, interrupting"), t.interrupt(), w.isAiEnded = !0, w.exitCode = t.exitCode, w.endedReason = Kse.EXECUTION_ABORTED;
          break;
        }
        if (d) {
          const H = await t8x(i, A, $, r, s?.chatRequestId, n.signal);
          if (h === null && H.isFinished) {
            KA("Command finished: Yes"), t.interrupt(), w.isAiEnded = !0, w.exitCode = H.exitCode ?? t.exitCode, w.endedReason = H.reason ?? Kse.EXECUTION_COMPLETED;
            break;
          }
          if (KA(`HANG DETECTION
shouldCheckForHangs: ${$}
aiResult.isHanging: ${H.isHanging}`), $ && H.isHanging) {
            KA("Command hanging: Yes"), t.interrupt(), w.isAiEnded = !0, w.exitCode = H.exitCode ?? t.exitCode, w.endedReason = H.reason ?? Kse.EXECUTION_ABORTED;
            break;
          }
        }
        g = Math.min(g * _, b);
      }
      if (s?.idleTimeoutSeconds !== void 0 && Date.now() - S > s.idleTimeoutSeconds * 1e3) {
        KA(`Command timed out after ${s.idleTimeoutSeconds} seconds`), t.interrupt(), w.isAiEnded = !1, w.endedReason = Kse.IDLE_TIMEOUT;
        break;
      }
      let P;
      const M = new Promise(j => {
          P = t.onData(() => j(void 0));
        }),
        N = new Promise(j => setTimeout(j, g)),
        O = [M, N, I];
      if (h && O.push(h), y !== void 0) {
        const j = Date.now() - S,
          $ = y * 1e3 - j,
          H = new Promise(W => setTimeout(W, $));
        O.push(H);
      }
      const U = await Promise.race(O);
      if (U !== void 0) {
        w = U;
        break;
      }
      P && P.dispose();
    }
    yield w;
  } finally {
    u.dispose();
  }
}
function Wiy(t) {
  const e = t.split(`
`);
  let n = 0,
    i = e.length - 1;
  for (; n <= i && e[n].trim() === "";) n++;
  for (; i >= n && e[i].trim() === "";) i--;
  return e.length > 1 ? t = e.slice(n, i + 1).join(`
`) : t = e[0].trim(), t.trim() === "" ? "" : t;
}
function Giy(t, e) {
  const n = t.xterm?.raw.buffer.active;
  if (!n) return "";
  const i = t.xterm?.getBufferLength() ?? 0;
  let r = "";
  for (let s = e; s < i; s++) {
    let o = n.getLine(s);
    if (o === void 0) continue;
    let a = (o.isWrapped ? "" : `
`) + o.translateToString(!0);
    r += a;
  }
  return Wiy(r);
}
async function t8x(t, e, n, i, r, s) {
  try {
    if (Rl.localMode) return {
      isFinished: !1
    };
    KA(`Checking if terminal is finished.
	Command: ${i}
	Hang Detection: ${n}
	Output: ${e}`);
    const a = await (await t.aiClient()).isTerminalFinishedV2({
        terminalContent: e,
        checkForHangs: n,
        chatRequestId: r,
        command: i
      }, {
        signal: s
      }),
      l = {
        isFinished: !!a.isFinished,
        reason: a.endedReason,
        exitCode: a.exitCode,
        isHanging: a.isHanging
      };
    return KA(`Response from isTerminalFinished ${JSON.stringify(l, null, 2)}`), l;
  } catch (o) {
    return console.error("Error in _isTerminalFinished:", o), {
      isFinished: !1
    };
  }
}
function n8x(t) {
  let e = t.xterm?.getBufferLength() ?? 0,
    n = 0;
  for (; (t.xterm?.getBufferLines(e, e + 1).at(0)?.length ?? 0) === 0;) {
    if (e--, e <= 0 || n > 100) return 0;
    n++;
  }
  return e;
}
function i8x(t) {
  const e = t.trim();
  return e.match(/npm\s+run\s+(dev|start|serve)/) ? "Dev Server" : e.match(/npm\s+run\s+watch/) ? "File Watcher" : e.includes("python") && e.includes("server") ? "Python Server" : e.includes("docker run") ? "Docker Container" : e.split(" ").slice(0, 3).join(" ");
}
function Fhu(t) {
  return t.capabilities.has(2);
}
Ss(), ur(), bs(), rp();
var Bhu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this._terminalService = t, this._aiService = e, this._terminalProfileService = n, this._environmentService = i, this._remoteAgentService = r, this._composerTerminalService = s, this._aiServerConfigService = o, this._analyticsService = a, this._experimentService = l, this._metricsService = c, this._configurationService = u, this._sessionIdToTerminal = new eMi(20, (d, h) => {
      this._cleanupTerminalBySessionId(d);
    }), this._leakedInstanceIds = new eMi(20, (d, h) => {}), this._terminalFactory = new J7x(this._terminalProfileService, this._terminalService, this._remoteAgentService, this._environmentService);
  }
  getTerminalInstance(t) {
    if (!t) return;
    const e = this._sessionIdToTerminal.get(t);
    if (e === void 0) {
      const n = this._leakedInstanceIds.get(t);
      if (n !== void 0) {
        const i = this._terminalService.instances.find(r => r.instanceId === n);
        if (i && !i.isDisposed) return i;
        this._leakedInstanceIds.delete(t);
      }
      return;
    }
    if (e.terminal.isDisposed) {
      this._cleanupTerminalBySessionId(t);
      return;
    }
    return e.terminal;
  }
  getSessionIdForInstance(t) {
    for (const [e, n] of this._sessionIdToTerminal) if (n.terminal === t || n.terminal.instanceId === t.instanceId) return e;
    for (const [e, n] of this._leakedInstanceIds) if (n === t.instanceId) return e;
  }
  getLastLineNumber(t) {
    return n8x(t);
  }
  async startSession(t, e) {
    const i = (await this._terminalFactory.createNewTerminal()).terminal,
      r = xi();
    this._sessionIdToTerminal.set(r, {
      terminal: i,
      primed: !0
    });
    const s = e?.terminalStartupMaxAttempts ?? 10,
      o = e?.terminalStartupRetryIntervalMs ?? 100;
    await new Promise(a => setTimeout(a, 100));
    for (let a = 0; a < s; a++) {
      if (!this._getTerminalIsEmpty(i, 0)) return {
        sessionId: r,
        terminalInstance: i
      };
      await new Promise(l => setTimeout(l, o));
    }
    return {
      sessionId: r,
      terminalInstance: i
    };
  }
  endSession(t) {
    this._cleanupTerminalBySessionId(t);
  }
  leakSession(t) {
    KA(`Detaching terminal session ${t}`);
    const e = this._sessionIdToTerminal.get(t);
    e && (e.primed = !1, e.currentExecutionAbortController?.abort(), this._leakedInstanceIds.set(t, e.terminal.instanceId)), this._sessionIdToTerminal.delete(t);
  }
  cancelStream(t) {
    KA("Cancelling stream for terminal.");
    const e = this._sessionIdToTerminal.get(t);
    if (e === void 0) throw new Error(`Terminal instance for session ${t} not found`);
    e.terminal.interrupt(), e.currentExecutionAbortController?.abort(), e.currentExecutionAbortController = void 0;
  }
  async getOrCreatePersistentAITerminal(t) {
    KA(`Getting persistent AI terminal for composer ${t}`);
    let e = this._composerTerminalService.getPersistentAITerminal(t);
    e || (KA(`No persistent AI terminal found for composer ${t}, creating new one`), e = (await this._terminalFactory.createNewTerminal()).terminal, this._composerTerminalService.registerPersistentAITerminal(t, e));
    const n = xi();
    return this._sessionIdToTerminal.set(n, {
      terminal: e,
      primed: !0
    }), KA(`Created persistent AI terminal for composer ${t}`), {
      sessionId: n,
      terminalInstance: e
    };
  }
  _cleanupTerminalBySessionId(t) {
    const e = this._sessionIdToTerminal.get(t);
    if (e === void 0) {
      this._leakedInstanceIds.delete(t);
      return;
    }
    e.currentExecutionAbortController !== void 0 && e.currentExecutionAbortController.abort(), e.terminal.isDisposed || e.terminal.dispose(), this._sessionIdToTerminal.delete(t), this._leakedInstanceIds.delete(t);
  }
  dispose() {
    for (const [t, e] of this._sessionIdToTerminal) this._cleanupTerminalBySessionId(t);
    this._sessionIdToTerminal.clear(), this._leakedInstanceIds.clear(), super.dispose();
  }
  async createBackgroundAITerminal(t, e, n) {
    const r = `Cursor (${i8x(e)})`;
    KA(`Creating background AI terminal for composer ${t}`);
    const o = (await this._terminalFactory.createNewTerminal()).terminal;
    o.rename(r), this._composerTerminalService.registerBackgroundAITerminal(t, o);
    const a = xi();
    return this._sessionIdToTerminal.set(a, {
      terminal: o,
      primed: !0
    }), KA(`Created background AI terminal for composer ${t}`), {
      sessionId: a,
      terminalInstance: o
    };
  }
  async *executeStream(t, e, n) {
    const i = Date.now(),
      r = this._sessionIdToTerminal.get(t);
    if (r === void 0) throw new Error(`Terminal instance for session ${t} not found`);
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
        const h = this._aiServerConfigService.cachedServerConfig.chatConfig?.dontSendCtrlCBeforeCommand ? "" : "";
        await s.sendText(h, !1), await new Promise(p => setTimeout(p, 100));
      }
      const l = !1,
        c = n?.aiCheckForHangs ?? !0;
      KA(`[TerminalExecutionService2] enableAiHangDetection: ${c}, session ${t}`), this._metricsService.increment({
        stat: "terminal_execution_service.ai_hang_detection",
        tags: {
          enabled: c ? "true" : "false"
        }
      });
      const u = this.getLastLineNumber(s);
      await s.sendText(e, !0, !0);
      const d = e8x(s, u, a, this._aiService, e, n, o, l, c, this._configurationService);
      for await (const h of d) if (h.type === "update") yield h;else return yield {
        type: "update",
        content: h.content,
        isAiEnded: h.isAiEnded
      }, {
        exitCode: h.exitCode,
        output: h.content,
        duration: Date.now() - i,
        isAiEnded: h.isAiEnded,
        endedReason: h.endedReason
      };
      throw KA("Execution ended without returning a result"), new Error("Execution ended without returning a result");
    } catch (l) {
      return {
        exitCode: 1,
        output: `Error: ${l.message}`,
        duration: Date.now() - i,
        isAiEnded: !1,
        endedReason: Kse.EXECUTION_FAILED
      };
    }
  }
  _getTerminalIsEmpty(t, e) {
    const n = t.xterm?.raw.buffer.normal;
    if (n === void 0) return !0;
    const i = t.xterm?.raw.buffer.normal.length ?? 0;
    if (!this._getRawBufferLines(n, Math.min(i, e), i).every(l => l.trim() === "")) return !1;
    const s = t.xterm?.raw.buffer.alternate;
    if (s === void 0) return !0;
    const o = t.xterm?.raw.buffer.alternate.length ?? 0;
    return !!this._getRawBufferLines(s, Math.min(o, e), o).every(l => l.trim() === "");
  }
  _getRawBufferLines(t, e, n) {
    const i = [];
    for (let r = e; r < n; r++) {
      let s = t.getLine(r);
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
Bhu = Ae([F(0, uy), F(1, Ql), F(2, mVe), F(3, Mke), F(4, Fh), F(5, bVe), F(6, Fy), F(7, Zr), F(8, Pr), F(9, Mh), F(10, fi)], Bhu);
var qio = Qn("terminalExecutionServiceV2");
Cn(qio, Bhu, 0), ao();
function r8x(t, e) {
  throw new Error("toolsV2 removed - shouldProcessDiagnostics no longer available");
}
var qiy = 10;
function ziy(t) {
  throw new Error("toolsV2 removed - createLinterErrorTracker no longer available");
}
function s8x(t) {
  const e = t?.trim();
  if (e) try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: e
    }).format(new Date(0)), e;
  } catch {
    return;
  }
}