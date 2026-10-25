var V_t = e => {
    const n = xa(e);
    if (!n.isValid) return n;
    const a = [];
    return e.pluginPaths !== void 0 && (Array.isArray(e.pluginPaths) ? e.pluginPaths.forEach((r, s) => {
      if (!fl(r)) {
        a.push(`pluginPaths[${s}] must be a string`);
        return;
      }
      r.trim().length === 0 && a.push(`pluginPaths[${s}] must be a non-empty string`);
    }) : a.push("pluginPaths must be an array of strings if provided")), et(a.length === 0, a);
  },
  FRt = new Set([rn.sessionStart, rn.beforeSubmitPrompt, rn.preToolUse, rn.postToolUse, rn.postToolUseFailure]),
  qRt = {
    [rn.beforeShellExecution]: Vpe,
    [rn.beforeMCPExecution]: Vpe,
    [rn.afterShellExecution]: N_t,
    [rn.afterMCPExecution]: A_t,
    [rn.beforeReadFile]: P_t,
    [rn.afterFileEdit]: I_t,
    [rn.beforeTabFileRead]: b_t,
    [rn.afterTabFileEdit]: M_t,
    [rn.beforeSubmitPrompt]: O_t,
    [rn.stop]: F_t,
    [rn.afterAgentResponse]: y_t,
    [rn.afterAgentThought]: C_t,
    [rn.sessionStart]: B_t,
    [rn.sessionEnd]: x_t,
    [rn.preCompact]: L_t,
    [rn.subagentStart]: q_t,
    [rn.subagentStop]: H_t,
    [rn.preToolUse]: G_t,
    [rn.postToolUse]: U_t,
    [rn.postToolUseFailure]: D_t,
    [rn.workspaceOpen]: V_t
  },
  HRt = [rn.beforeShellExecution, rn.beforeMCPExecution, rn.beforeReadFile, rn.beforeTabFileRead, rn.subagentStart, rn.preToolUse],
  VRt = [rn.workspaceOpen];
T(), T();
var W_t = ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass"];
function K_t(e, n) {
  const a = e.replace(/'/g, "''"),
    r = Wpe(n);
  return `$OutputEncoding = [System.Text.Encoding]::UTF8; Get-Content -LiteralPath '${a}' -Raw | & { $input | ${r} }`;
}
var $_t = [".ps1", ".exe", ".bat", ".cmd"];
function z_t(e) {
  let n = 0;
  for (; n < e.length && /\s/.test(e.charAt(n));) n++;
  if (e.charAt(n) === "&") for (n++; n < e.length && /\s/.test(e.charAt(n));) n++;
  const a = e.slice(0, n),
    r = e.charAt(n);
  if (r === "'" || r === '"') {
    let o = e.indexOf(r, n + 1);
    for (; r === "'" && o !== -1 && e.charAt(o + 1) === "'";) o = e.indexOf("'", o + 2);
    return o === -1 ? void 0 : {
      prefix: a,
      quote: r,
      rawPath: e.slice(n + 1, o),
      rest: e.slice(o + 1)
    };
  }
  const s = /^\S+/.exec(e.slice(n));
  if (s) return {
    prefix: a,
    quote: "",
    rawPath: s[0],
    rest: e.slice(n + s[0].length)
  };
}
function Y_t(e) {
  return /^[A-Za-z]:[\\/]/.test(e) || e.startsWith("\\") || e.startsWith("/");
}
function j_t(e, n) {
  const a = z_t(e);
  if (!a) return e;
  const {
    prefix: r,
    quote: s,
    rawPath: o,
    rest: i
  } = a;
  if (o.length === 0 || !/[\\/]/.test(o) || i.length > 0 && !/^\s/.test(i) || /[$`{}()|;,<>]/.test(o) || s === "" && /['"]/.test(o)) return e;
  const l = o.slice(Math.max(o.lastIndexOf("\\"), o.lastIndexOf("/")) + 1);
  if (l.length === 0 || l.includes(".")) return e;
  const m = s === "'" ? o.replace(/''/g, "'") : o,
    d = Y_t(m) ? m : `${n.cwd.replace(/[\\/]+$/, "")}\\${m}`,
    u = $_t.find(p => n.isFile(d + p));
  return u === void 0 ? e : s !== "" ? `${r}${s}${o}${u}${s}${i}` : `${r}'${o}${u}'${i}`;
}
function Wpe(e) {
  const n = e.trimStart();
  if (n.length === 0 || n.startsWith("&")) return e;
  const a = n.charAt(0);
  return a === "'" || a === '"' ? `& ${e}` : e;
}
T(), T();
async function X_t(e, n) {
  if (e) try {
    await new Promise((a, r) => {
      if (!e.once) {
        e.end(Buffer.from(n, "utf8")), a();
        return;
      }
      const s = () => {
          e.removeListener?.("finish", o), e.removeListener?.("error", i), e.removeListener?.("close", l);
        },
        o = () => {
          s(), a();
        },
        i = m => {
          s(), r(m);
        },
        l = () => {
          s(), a();
        };
      e.once("finish", o), e.once("error", i), e.once("close", l);
      try {
        e.end(Buffer.from(n, "utf8"));
      } catch (m) {
        s(), r(m);
      }
    });
  } catch (a) {
    const r = a instanceof Error && "code" in a ? a.code : void 0;
    if (r === "EPIPE" || r === "ERR_STREAM_DESTROYED" || r === "ERR_STREAM_PREMATURE_CLOSE") return;
    throw a;
  }
}
var J_t = ri.dirname(e2(import.meta.url));
function Q_t() {
  try {
    return ri.resolve(J_t, "..", "..", "..", "..", "..", "..");
  } catch (e) {
    console.error("[ExtHostShellExec] Failed to resolve resources path:", e);
    return;
  }
}
function Z_t(e) {
  try {
    return oo.statSync(e).isFile();
  } catch {
    return !1;
  }
}
function Kpe(e) {
  const n = Q_t();
  if (n) {
    const s = ri.join(n, "app", "resources", "helpers", e);
    if (oo.existsSync(s)) return s;
  }
  const a = ri.dirname(process.execPath),
    r = ri.join(a, "resources", "helpers", e);
  if (oo.existsSync(r)) return r;
}
function eTt() {
  if (process.platform !== "linux" && process.platform !== "win32" && process.platform !== "darwin") return;
  const e = process.platform === "win32" ? "cursorsandbox.exe" : "cursorsandbox";
  try {
    const n = Kpe(e);
    if (n) return n;
    if (process.env.VSCODE_DEV === "1") {
      const a = ri.join(ri.dirname(e2(import.meta.url)), `../../../../../node_modules/@anysphere/sandbox-helper/bin/${e}`);
      if (oo.existsSync(a)) return a;
    }
  } catch {}
}
function nTt() {
  if (process.platform === "linux") try {
    const e = Kpe("rg");
    if (e) return e;
  } catch {}
  try {
    const e = R_t.replace(/\bnode_modules\.asar\b/, "node_modules.asar.unpacked");
    if (oo.existsSync(e)) return e;
  } catch {}
}
var aTt = {
    CURSOR_AGENT: "1",
    COMPOSER_NO_INTERACTION: "1"
  },
  GI = !1,
  t2,
  r2,
  s2 = !1,
  tTt = "shell_exec_output_backpressure_config";
function o2() {
  return {
    ...aTt
  };
}
var i2 = nTt();
if (i2) try {
  rut(i2);
} catch {}
var l2 = eTt();
if (l2) try {
  Gpt({
    sandboxBinaryPath: l2
  });
} catch {}
var $pe = class {
  constructor(e) {
    this.buffer = "", this.lastSentPosition = 0, this.totalBytesDropped = 0, this.MAX_BUFFER_BYTES = 10 * 1024 * 1024;
    const n = Math.min(1e4, Math.max(100, e)) * 100 * 2;
    this.maxBufferSize = Math.min(n, this.MAX_BUFFER_BYTES);
  }
  append(e) {
    this.buffer += e, this.enforceLimit();
  }
  enforceLimit() {
    const e = this.buffer.length * 2;
    if (e > this.maxBufferSize) {
      const n = e - this.maxBufferSize,
        a = Math.ceil(n / 2);
      this.totalBytesDropped += a * 2, this.lastSentPosition > a ? this.lastSentPosition -= a : this.lastSentPosition = 0, this.buffer = this.buffer.substring(a);
    }
  }
  getOutput() {
    return this.buffer;
  }
  getDelta() {
    if (this.lastSentPosition >= this.buffer.length) return null;
    const e = this.buffer.substring(this.lastSentPosition);
    return this.lastSentPosition = this.buffer.length, e.length > 0 ? e : null;
  }
  getPendingDeltaSize() {
    return Math.max(0, this.buffer.length - this.lastSentPosition);
  }
  getLastNLines(e) {
    const n = this.buffer.split(`
`),
      a = Math.max(0, n.length - e);
    return n.slice(a).join(`
`);
  }
  clear() {
    this.buffer = "", this.lastSentPosition = 0, this.totalBytesDropped = 0;
  }
  get droppedBytes() {
    return this.totalBytesDropped;
  }
};
function rTt(e) {
  if (e === void 0) return;
  let n;
  if (e.ignoreMappingJson) try {
    n = JSON.parse(e.ignoreMappingJson);
  } catch (i) {
    console.warn("[ExtHostShellExec] Failed to deserialize ignoreMapping:", i);
  }
  const a = e.networkAccess === !0 ? Gut() : Lut(),
    r = e.skipStatsigDefaults,
    s = e.readBoundary,
    o = s === "workspace" ? e.additionalReadPaths ?? [] : void 0;
  switch (e.type) {
    case Um[Um.INSECURE_NONE]:
      return {
        type: "insecure_none"
      };
    case Um[Um.WORKSPACE_READWRITE]:
      return {
        type: "workspace_readwrite",
        networkPolicy: a,
        skipStatsigDefaults: r,
        additionalReadwritePaths: e.additionalReadwritePaths ?? [],
        additionalReadonlyPaths: e.additionalReadonlyPaths ?? [],
        ignoreMapping: n,
        debugOutputDir: e.debugOutputDir,
        readBoundary: s,
        additionalReadPaths: o
      };
    case Um[Um.WORKSPACE_READONLY]:
      return {
        type: "workspace_readonly",
        networkPolicy: a,
        skipStatsigDefaults: r,
        additionalReadonlyPaths: e.additionalReadonlyPaths ?? [],
        ignoreMapping: n,
        debugOutputDir: e.debugOutputDir,
        readBoundary: s,
        additionalReadPaths: o
      };
    default:
      throw new Error(`Unknown sandbox policy type: ${e.type}`);
  }
}
var m2 = class extends pe {
  constructor(e, n, a, r, s, o) {
    super(), this._logService = n, this._configurationService = a, this._initDataService = r, this._extHostTerminalService = s, this._extHostWorkspace = o, this._isPrivacyMode = !0, this._sessions = new Map(), this._flushTimers = this._register(new Er()), this._templateGeneration = 0, this._templateExecutorGeneration = 0, this._shellType = "unknown", this._executorStateSize = 0, this.MIN_BATCH_INTERVAL_MS = 50, this.MAX_BATCH_INTERVAL_MS = 500, this.BYTES_PER_INTERVAL_STEP = 1e4, this._proxy = e.getProxy(Te.MainThreadShellExec), this._cursorProxy = e.getProxy(Te.MainThreadCursor), this._templatePromise = this._initTemplate(), this._cursorProxy.$getPrivacyMode().then(i => {
      this._isPrivacyMode = i;
    }).catch(i => {
      this._logService.warn("[ExtHostShellExec] Failed to get privacy mode, defaulting to privacy mode ON", i), this._isPrivacyMode = !0;
    }), Promise.resolve().then(async () => {
      try {
        this._logService.info("[ExtHostShellExec] Detecting sandbox support..."), this._logService.info(`[ExtHostShellExec] Platform: ${da.platform()}, Shell type: ${this._shellType}`), (da.platform() === "linux" || da.platform() === "win32") && (this._logService.info(`[ExtHostShellExec] dirname: ${ri.dirname(e2(import.meta.url))}`), this._logService.info(`[ExtHostShellExec] Sandbox helper path: ${l2 || "not found"}`), this._logService.info(`[ExtHostShellExec] process.resourcesPath: ${process.resourcesPath}`), this._logService.info(`[ExtHostShellExec] process.execPath: ${process.execPath}`), da.platform() === "linux" && this._logService.info(`[ExtHostShellExec] ripgrep path for sandboxing: ${i2 || "not configured"}`));
        const i = {
            log: (p, _) => {
              const g = `[shell-exec:sandbox] ${_.message}`,
                v = _.metadata !== void 0 ? [g, _.metadata] : [g];
              _.level === "error" ? this._logService.error(...v) : _.level === "warn" ? this._logService.warn(...v) : _.level === "info" ? this._logService.info(...v) : this._logService.trace(...v);
            }
          },
          l = Kr().with(_i, i),
          m = await this._resolveSandboxProbeCwd();
        this._logService.info(`[ExtHostShellExec] Probing sandbox support from ${m}`);
        const d = await Fpt({
            workspaceCwd: m,
            ctx: l
          }),
          u = da.platform() === "linux" ? da.release() : void 0;
        this._logService.info(`[ExtHostShellExec] Sandbox support detected: ${d}, platform: ${da.platform()}, kernelVersion: ${u ?? "N/A"}`), this._proxy.$updateShellExecCapabilities({
          sandboxSupported: d,
          linuxKernelVersion: u
        });
      } catch (i) {
        this._logService.warn("[ExtHostShellExec] Failed to detect sandbox support", i), Bo(i instanceof Error ? i : String(i), {
          component: "ExtHostShellExec",
          operation: "detectSandboxSupport",
          reason: "sandbox_detection_failed",
          os_platform: da.platform(),
          shell_type: this._shellType,
          executor_state_size: this._executorStateSize
        });
        const l = da.platform() === "linux" ? da.release() : void 0;
        this._proxy.$updateShellExecCapabilities({
          sandboxSupported: !1,
          linuxKernelVersion: l
        });
      }
    });
  }
  async _resolveSandboxProbeCwd() {
    try {
      const e = await this._extHostWorkspace.getWorkspaceFolders2(),
        n = e?.find(a => a.uri.scheme === ue.file);
      if (!n) this._logService.info(`[ExtHostShellExec] No local workspace folder to probe from (folders=${e?.length ?? 0}); probing from the ext host cwd, which may not reflect where commands run`);else {
        e !== void 0 && e.length > 1 && this._logService.info(`[ExtHostShellExec] Multi-root workspace (${e.length} folders); probing only ${n.uri.fsPath}`);
        const a = n.uri.fsPath;
        if (oo.statSync(a).isDirectory()) return a;
        this._logService.warn(`[ExtHostShellExec] Workspace folder '${a}' is not a directory; probing from the ext host cwd instead`);
      }
    } catch (e) {
      this._logService.warn(`[ExtHostShellExec] Could not resolve a workspace folder to probe from: ${e}`);
    }
    return process.cwd();
  }
  _validateWorkingDirectory(e) {
    if (e) {
      try {
        if (oo.statSync(e).isDirectory()) return e;
      } catch (n) {
        this._logService.warn(`[ExtHostShellExec] Invalid working directory '${e}': ${n}`), Bo(n instanceof Error ? n : String(n), {
          component: "ExtHostShellExec",
          operation: "validateWorkingDirectory",
          reason: "invalid_cwd",
          os_platform: da.platform(),
          shell_type: this._shellType,
          executor_state_size: this._executorStateSize,
          ...(this._isPrivacyMode ? {} : {
            cwd: e
          })
        });
      }
      try {
        const n = da.homedir();
        if (oo.statSync(n).isDirectory()) return this._logService.info(`[ExtHostShellExec] Using home directory '${n}' as fallback for invalid cwd '${e}'`), n;
      } catch (n) {
        this._logService.warn(`[ExtHostShellExec] Home directory is not accessible: ${n}`), Bo(n instanceof Error ? n : String(n), {
          component: "ExtHostShellExec",
          operation: "validateWorkingDirectory",
          reason: "home_dir_inaccessible",
          os_platform: da.platform(),
          shell_type: this._shellType,
          executor_state_size: this._executorStateSize
        });
      }
      this._logService.warn(`[ExtHostShellExec] All directory fallbacks failed for cwd '${e}', using shell executor default`), Bo("All directory fallbacks failed", {
        component: "ExtHostShellExec",
        operation: "validateWorkingDirectory",
        reason: "all_fallbacks_failed",
        os_platform: da.platform(),
        shell_type: this._shellType,
        executor_state_size: this._executorStateSize
      });
    }
  }
  _detectExecutorInfo(e) {
    if (!e) return {
      shellType: "unknown",
      stateSize: 0
    };
    try {
      if (e instanceof Upe) {
        const n = e.state;
        return {
          shellType: "bash",
          stateSize: typeof n == "string" ? n.length : 0
        };
      } else if (e instanceof qpe) {
        const n = e.state;
        return {
          shellType: "zsh",
          stateSize: typeof n == "string" ? n.length : 0
        };
      } else if (e instanceof xpe) {
        const n = e.state;
        return {
          shellType: "powershell",
          stateSize: typeof n == "string" ? n.length : 0
        };
      } else if (e instanceof Qx) return {
        shellType: "naive",
        stateSize: 0
      };
    } catch (n) {
      this._logService.trace("[ExtHostShellExec] Could not determine executor info:", n);
    }
    return {
      shellType: "unknown",
      stateSize: 0
    };
  }
  async _initTemplate() {
    const e = a => {
        this._logService.warn("[ExtHostShellExec] Failed to initialize terminal executor:", a), Bo(a instanceof Error ? a : String(a), {
          component: "ExtHostShellExec",
          operation: "initTemplate",
          reason: "executor_init_failed",
          os_platform: da.platform(),
          shell_type: this._shellType || "unknown",
          executor_state_size: this._executorStateSize
        });
      },
      n = a => {
        this._logService.info("[ExtHostShellExec] Default shell changed:", a);
        const r = ++this._templateGeneration,
          s = (async () => {
            try {
              const o = E_t({
                env: o2(),
                userTerminalHint: a
              });
              if (r < this._templateExecutorGeneration) return;
              this._templateExecutor = o, this._templateExecutorGeneration = r;
              const i = this._detectExecutorInfo(this._templateExecutor);
              this._shellType = i.shellType, this._executorStateSize = i.stateSize;
            } catch (o) {
              e(o);
            }
          })();
        return this._templateRebuildPromise = s, s.then(() => {
          this._templateRebuildPromise === s && (this._templateRebuildPromise = void 0);
        }), s;
      };
    this._register(this._extHostTerminalService.onDidChangeShell(n));
    try {
      try {
        const [a, r, s] = await Promise.race([Promise.all([this._cursorProxy.$checkFeatureGate("shell_exec_output_backpressure"), this._cursorProxy.$getDynamicConfigValue(tTt), this._cursorProxy.$checkFeatureGate("shell_exec_powershell_utf8_console")]), new Promise(i => setTimeout(() => i([!1, void 0, !1]), 4e3))]);
        GI = a, s2 = s;
        const o = a ? r : void 0;
        t2 = a && r ? {
          flushIntervalMs: r.outputLimiterFlushIntervalMs,
          maxBufferedBytes: r.outputLimiterMaxBufferedBytes
        } : void 0, r2 = o ? {
          windowMs: o.outputSuppressionWindowMs,
          minimumThresholdCharsPerSecond: o.outputSuppressionThresholdCharsPerSecond,
          minChars: o.outputSuppressionMinChars
        } : void 0;
      } catch (a) {
        this._logService.warn("[ExtHostShellExec] Failed to get shell_exec_output_backpressure / shell_exec_powershell_utf8_console flags, defaulting to disabled", a), GI = !1, t2 = void 0, r2 = void 0, s2 = !1;
      }
      this._templateExecutor === void 0 && (await this._awaitLatestTemplateRebuild()), this._templateExecutor === void 0 && (await n(this._extHostTerminalService.getDefaultShell(!1)));
    } catch (a) {
      e(a);
    }
  }
  async _awaitLatestTemplateRebuild() {
    let e = this._templateRebuildPromise;
    for (; e !== void 0;) {
      if (await e, this._templateRebuildPromise === e || this._templateRebuildPromise === void 0) return;
      e = this._templateRebuildPromise;
    }
  }
  async $createSession(e, n) {
    if (await this._templatePromise, await this._awaitLatestTemplateRebuild(), !this._templateExecutor) {
      const r = "Shell exec service is not available (template executor never initialized)";
      this._logService.warn(`[ExtHostShellExec] ${r}`);
      const s = new Error(r);
      throw Bo(s, {
        component: "ExtHostShellExec",
        operation: "createSession",
        reason: "template_executor_not_initialized",
        os_platform: da.platform(),
        shell_type: this._shellType,
        executor_state_size: this._executorStateSize
      }), s;
    }
    const a = crypto.randomUUID();
    try {
      const r = this._validateWorkingDirectory(n?.cwd),
        s = this._templateExecutor.clone(r),
        l = (await this._configurationService.getConfigProvider()).getConfiguration("terminal.integrated").get("scrollback"),
        m = Math.min(1e4, Math.max(100, l || 1e3));
      return this._sessions.set(a, {
        exec: s,
        stdoutBuffer: new $pe(m),
        stderrBuffer: new $pe(m),
        outputSuppressor: new eut(r2),
        lastFlush: Date.now()
      }), NS("shell_exec.session_created", {
        os_platform: da.platform(),
        shell_type: this._shellType,
        scrollback: m
      }), a;
    } catch (r) {
      const s = `Failed to create shell exec session: ${r}`;
      throw this._logService.warn(`[ExtHostShellExec] ${s}`), Bo(r instanceof Error ? r : String(r), {
        component: "ExtHostShellExec",
        operation: "createSession",
        reason: "session_creation_failed",
        os_platform: da.platform(),
        shell_type: this._shellType,
        executor_state_size: this._executorStateSize
      }), new Error(s);
    }
  }
  _scheduleFlush(e, n) {
    const a = this._sessions.get(n);
    if (!a || this._flushTimers.has(n)) return;
    const r = a.stdoutBuffer.getPendingDeltaSize() + a.stderrBuffer.getPendingDeltaSize(),
      s = Math.floor(r / this.BYTES_PER_INTERVAL_STEP),
      o = Math.min(this.MAX_BATCH_INTERVAL_MS, this.MIN_BATCH_INTERVAL_MS + s * 50),
      l = Date.now() - a.lastFlush,
      m = Math.max(0, o - l);
    this._flushTimers.set(n, So(() => {
      this._flushTimers.deleteAndDispose(n), this._flushBuffers(e, n);
    }, m));
  }
  _flushBuffers(e, n) {
    const a = this._sessions.get(n);
    if (!a) return;
    this._flushTimers.deleteAndDispose(n);
    const r = a.stdoutBuffer.getDelta(),
      s = a.stderrBuffer.getDelta();
    r && this._proxy.$acceptEvent(e, n, {
      type: "stdout",
      data: r
    }), s && this._proxy.$acceptEvent(e, n, {
      type: "stderr",
      data: s
    }), a.pendingSuppressionNotice !== void 0 && (this._proxy.$acceptEvent(e, n, {
      type: "suppressed_output",
      charsPerSecond: Math.round(a.pendingSuppressionNotice.charsPerSecond),
      thresholdCharsPerSecond: a.pendingSuppressionNotice.thresholdCharsPerSecond
    }), a.pendingSuppressionNotice = void 0), a.lastFlush = Date.now();
    const o = a.stdoutBuffer.droppedBytes,
      i = a.stderrBuffer.droppedBytes;
    (o > 0 || i > 0) && (this._logService.info(`[ExtHostShellExec] Session ${n}: Dropped ${o} stdout bytes, ${i} stderr bytes (scrollback limit reached)`), NS("shell_exec.buffer_overflow", {
      os_platform: da.platform(),
      shell_type: this._shellType,
      dropped_stdout_bytes: o,
      dropped_stderr_bytes: i
    }));
  }
  async $execute(e, n, a, r) {
    const s = this._sessions.get(n);
    if (!s) {
      const l = `Session ${n} not found`;
      this._logService.warn(`[ExtHostShellExec] ${l}`);
      const m = new Error(l);
      throw Bo(m, {
        component: "ExtHostShellExec",
        operation: "execute",
        reason: "session_not_found",
        os_platform: da.platform(),
        shell_type: this._shellType,
        executor_state_size: this._executorStateSize
      }), m;
    }
    const o = new AbortController();
    s.abort = o, s.stdoutBuffer.clear(), s.stderrBuffer.clear(), s.outputSuppressor.reset(), s.pendingSuppressionNotice = void 0, s.lastFlush = Date.now();
    const i = Kr();
    (async () => {
      try {
        const l = this._validateWorkingDirectory(r?.cwd),
          m = rTt(r?.sandboxPolicy),
          d = m ? {
            perRepo: m
          } : void 0,
          u = o2();
        for await (const p of s.exec.execute(i, a, {
          signal: o.signal,
          workingDirectory: l,
          pipeStdin: r?.interactive,
          sandboxPolicy: d,
          env: u,
          bufferOutputEvents: GI,
          outputLimiterOptions: t2,
          powershellUtf8Console: s2
        })) {
          if (!this._sessions.has(n)) break;
          if (p.type === "stdout" || p.type === "stderr") {
            if (GI) {
              const g = s.outputSuppressor.record(p.data.length);
              if (g.noticeJustTriggered && (s.pendingSuppressionNotice = {
                charsPerSecond: g.charsPerSecond,
                thresholdCharsPerSecond: g.thresholdCharsPerSecond
              }), !g.shouldForward) {
                s.pendingSuppressionNotice !== void 0 && this._scheduleFlush(e, n);
                continue;
              }
            }
            (p.type === "stdout" ? s.stdoutBuffer : s.stderrBuffer).append(p.data.toString()), this._scheduleFlush(e, n);
          } else p.type === "exit" && (this._flushBuffers(e, n), this._proxy.$acceptEvent(e, n, {
            type: "exit",
            code: p.code,
            aborted: p.aborted
          }), NS("shell_exec.execution_completed", {
            os_platform: da.platform(),
            shell_type: this._shellType,
            exit_code: p.code ?? -1
          }));
        }
      } catch (l) {
        const m = l?.message ?? String(l);
        this._logService.warn(`[ExtHostShellExec] Execution failed: ${m}`), Bo(l instanceof Error ? l : String(l), {
          component: "ExtHostShellExec",
          operation: "execute",
          reason: "execution_failed",
          os_platform: da.platform(),
          shell_type: this._shellType,
          executor_state_size: this._executorStateSize,
          ...(this._isPrivacyMode ? {} : {
            command: a,
            cwd: r?.cwd,
            interactive: r?.interactive?.toString(),
            sandboxPolicy: r?.sandboxPolicy?.type
          })
        }), this._flushBuffers(e, n), this._proxy.$acceptEvent(e, n, {
          type: "stderr",
          data: m
        }), this._proxy.$acceptEvent(e, n, {
          type: "exit",
          code: 1,
          aborted: !1
        });
      }
    })();
  }
  async $cancel(e, n) {
    const a = this._sessions.get(n);
    a && (this._flushTimers.deleteAndDispose(n), a.abort?.abort(), a.abort = void 0, a.stdoutBuffer.clear(), a.stderrBuffer.clear(), a.outputSuppressor.reset(), a.pendingSuppressionNotice = void 0);
  }
  async $disposeSession(e, n) {
    const a = this._sessions.get(n);
    a && (this._flushTimers.deleteAndDispose(n), a.abort?.abort(), a.outputSuppressor.dispose(), this._sessions.delete(n), NS("shell_exec.session_disposed", {
      os_platform: da.platform(),
      shell_type: this._shellType
    }));
  }
  async $executeHookDirect(e, n, a, r, s = 6e4, o) {
    let i = "",
      l = "";
    const m = a ? {
        shell: LI(),
        shellArgs: W_t
      } : {},
      d = new Qx(n, {
        ...m,
        env: o2()
      }),
      u = AbortSignal.timeout(s),
      p = Kr(),
      _ = {
        CURSOR_PROJECT_DIR: n
      };
    if (r) for (const [S, C] of Object.entries(r)) C !== void 0 && (_[S] = C);
    let g = a ? j_t(e, {
        cwd: n,
        isFile: Z_t
      }) : e,
      v;
    a && o !== void 0 ? (v = ri.join(da.tmpdir(), `cursor-hook-payload-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}.json`), await oo.promises.writeFile(v, o, "utf8"), g = K_t(v, g)) : a && (g = Wpe(g));
    const R = !a && o !== void 0,
      E = R ? o : void 0;
    try {
      for await (const S of d.execute(p, g, {
        signal: u,
        workingDirectory: n,
        env: _,
        pipeStdin: R
      })) if (S.type === "stdin_ready" && E !== void 0) await X_t(S.stdin, E);else if (S.type === "stdout") i += S.data.toString("utf8");else if (S.type === "stderr") l += S.data.toString("utf8");else if (S.type === "exit") return {
        stdout: i,
        stderr: l,
        exitCode: S.code ?? 1
      };
      return {
        stdout: i,
        stderr: l,
        exitCode: 1
      };
    } catch (S) {
      if (u.aborted) return this._logService.warn(`[ExtHostShellExec] Hook timed out after ${s}ms: ${e.slice(0, 50)}`), l += `
Hook timed out after ${s}ms`, {
        stdout: i,
        stderr: l,
        exitCode: 124
      };
      const C = S?.message ?? String(S);
      return this._logService.warn(`[ExtHostShellExec] Hook execution error: ${C}`), l += `
execution error: ${C}`, {
        stdout: i,
        stderr: l,
        exitCode: 1
      };
    } finally {
      if (v) try {
        await oo.promises.unlink(v);
      } catch {}
    }
  }
};
m2 = J([L(0, ze), L(1, en), L(2, er), L(3, Ea), L(4, js), L(5, _r)], m2), T();
import { monitorEventLoopDelay as sTt } from "perf_hooks";
var zpe = 20,
  Ype = 2e3,
  jpe = 15,
  oTt = class {
    constructor() {
      this._history = [], this._currentIntervalStartTimeMs = 0;
    }
    startMonitoring(e, n, a) {
      const r = sTt({
        resolution: zpe
      });
      r.enable(), this._currentMonitor = r, this._currentIntervalStartTimeMs = Date.now();
      let s = !1,
        o,
        i = [],
        l = 0,
        m = 0;
      const d = _ => {
          l++, m = Math.max(m, _), i.push(_);
        },
        u = _ => {
          if (s || o !== void 0 || _.intervalMs <= 0) return;
          const {
            emitter: g,
            intervalMs: v,
            minWindowMaxMs: R
          } = _;
          let E = Date.now();
          o = setInterval(() => {
            try {
              l > 0 && m > R && g(iTt(i, {
                captureCount: l,
                windowMaxMs: m,
                windowDurationMs: Date.now() - E
              }));
            } catch {}
            i = [], l = 0, m = 0, E = Date.now();
          }, v);
        };
      this._enableLagSummaryForActiveSession = u, a && u(a);
      const p = setInterval(() => {
        const _ = Date.now();
        if (o !== void 0) try {
          d(this._nanosecondsToMs(r.max));
        } catch {}
        try {
          e({
            stat: "exthost.event_loop_delay.p50_ms",
            value: r.percentile(50) / 1e6,
            tags: {
              host_kind: n
            }
          }), e({
            stat: "exthost.event_loop_delay.p95_ms",
            value: r.percentile(95) / 1e6,
            tags: {
              host_kind: n
            }
          }), e({
            stat: "exthost.event_loop_delay.max_ms",
            value: r.max / 1e6,
            tags: {
              host_kind: n
            }
          }), this._pushHistory(this._snapshotHistogram(r, {
            intervalStartTimeMs: this._currentIntervalStartTimeMs,
            intervalEndTimeMs: _
          }));
        } catch {}
        r.reset(), this._currentIntervalStartTimeMs = Date.now();
      }, Ype);
      return de(() => {
        s = !0, clearInterval(p), r.disable(), o !== void 0 && (clearInterval(o), o = void 0), this._enableLagSummaryForActiveSession === u && (this._enableLagSummaryForActiveSession = void 0), this._currentMonitor === r && (this._currentMonitor = void 0);
      });
    }
    enableLagSummary(e) {
      this._enableLagSummaryForActiveSession?.(e);
    }
    dumpRecentEventLoopDelay() {
      const e = Date.now(),
        n = this._currentMonitor ? this._snapshotHistogram(this._currentMonitor, {
          intervalStartTimeMs: this._currentIntervalStartTimeMs,
          intervalEndTimeMs: e
        }) : null;
      return {
        schemaVersion: 1,
        kind: "extHostEventLoopDelayHistory",
        capturedAtTimeMs: e,
        captureIntervalMs: Ype,
        historySize: jpe,
        description: "Recent Node.js monitorEventLoopDelay histograms from the extension host. Values are milliseconds; completedIntervals are ordered oldest to newest. currentInterval covers the in-progress window since the last reset.",
        completedIntervals: this._history.slice(),
        currentInterval: n
      };
    }
    _pushHistory(e) {
      this._history.push(e), this._history.length > jpe && this._history.shift();
    }
    _snapshotHistogram(e, n) {
      return {
        intervalStartTimeMs: n.intervalStartTimeMs,
        intervalEndTimeMs: n.intervalEndTimeMs,
        resolutionMs: zpe,
        units: "milliseconds",
        minMs: this._nanosecondsToMs(e.min),
        maxMs: this._nanosecondsToMs(e.max),
        meanMs: this._nanosecondsToMs(e.mean),
        stddevMs: this._nanosecondsToMs(e.stddev),
        exceeds: e.exceeds,
        percentilesMs: {
          p50: this._nanosecondsToMs(e.percentile(50)),
          p75: this._nanosecondsToMs(e.percentile(75)),
          p90: this._nanosecondsToMs(e.percentile(90)),
          p95: this._nanosecondsToMs(e.percentile(95)),
          p99: this._nanosecondsToMs(e.percentile(99)),
          p999: this._nanosecondsToMs(e.percentile(99.9))
        }
      };
    }
    _nanosecondsToMs(e) {
      return Number.isFinite(e) ? e / 1e6 : 0;
    }
  };
function iTt(e, n) {
  if (e.length !== n.captureCount) throw new Error(`captureMaxima length (${e.length}) must match captureCount (${n.captureCount})`);
  const a = e.slice().sort((r, s) => r - s);
  return {
    maxMs: n.windowMaxMs,
    captureMaxMsP50: Xpe(a, 50),
    captureMaxMsP95: Xpe(a, 95),
    captureCount: n.captureCount,
    windowDurationMs: n.windowDurationMs
  };
}
function Xpe(e, n) {
  const a = Math.ceil(n / 100 * e.length),
    r = Math.min(Math.max(a - 1, 0), e.length - 1);
  return e[r];
}
$e(Xs, _dt, 0), $e(Zc, Gdt, 1), $e(en, new Ir(Cx, [!1], !0)), $e(ym, iK, 1), $e(sD, Mdt, 0), $e(TR, new Ir(SP, [!1], !0)), $e(m1, O9, 0), $e(m9, z1, 0), $e(i9, C9, 0), $e(js, y9, 0), $e(QS, Rx, 0), $e(Nm, Bdt, 0), $e(E1, Ix, 0), $e(bde, zdt, 0), $e(Hde, m2, 0), $e(dD, oTt, 0);
import { createRequire as lTt } from "node:module";
var c2 = lTt(import.meta.url);
(function () {
  for (let n = 0; n < process.execArgv.length; n++) process.execArgv[n] === "--inspect-port=0" && (process.execArgv.splice(n, 1), n--);
})();
var hk = (0, Wke.default)(process.argv.slice(2), {
  boolean: ["transformURIs", "skipWorkspaceStorageLock", "monitorExtensions"],
  string: ["useHostProxy"]
});
function mTt(e) {
  if (!e || typeof e != "object") return !1;
  const n = e;
  return n.type === "VSCODE_EXTHOST_WATCHDOG_PING" && typeof n.id == "string" && typeof n.sentAt == "number";
}
function cTt() {
  const e = process.env[dW];
  if (delete process.env[dW], !e) return;
  const n = nB.createServer(a => {
    a.setEncoding("utf8");
    let r = "";
    a.on("data", s => {
      r += s;
      let o = r.indexOf(`
`);
      for (; o >= 0;) {
        const i = r.slice(0, o).trim();
        if (r = r.slice(o + 1), i.length > 0) try {
          const l = JSON.parse(i);
          mTt(l) && a.write(JSON.stringify({
            type: "VSCODE_EXTHOST_WATCHDOG_PONG",
            id: l.id,
            pid: process.pid,
            receivedAt: Date.now()
          }) + `
`);
        } catch (l) {
          console.error(`Failed to handle extension host watchdog IPC message: ${l}`);
        }
        o = r.indexOf(`
`);
      }
    });
  });
  n.on("error", a => {
    console.error(`Extension host watchdog IPC server error: ${a}`);
  }), n.listen(e), process.once("exit", () => {
    try {
      n.close();
    } catch {}
    if (process.platform !== "win32") try {
      Kke(e, {
        force: !0
      });
    } catch {}
  });
}