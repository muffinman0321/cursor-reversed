var ndw = class {
    constructor() {
      this.onDidDisposeSession = void 0;
    }
    getTerminalInstance(e) {}
    getSessionIdForInstance(e) {}
    getLastLineNumber(e) {
      return 0;
    }
    async startSession(e, t) {
      throw new Error("Terminal execution service is disabled in glass mode");
    }
    endSession(e) {}
    leakSession(e) {}
    cancelStream(e) {}
    async *executeStream(e, t, n) {
      throw new Error("Terminal execution service is disabled in glass mode");
    }
    async getOrCreatePersistentAITerminal(e) {
      throw new Error("Terminal execution service is disabled in glass mode");
    }
    async createBackgroundAITerminal(e, t, n) {
      throw new Error("Terminal execution service is disabled in glass mode");
    }
    getServiceVersion() {
      return "v2";
    }
  },
  t6a = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      if (super(), this._instantiationService = e, this._metricsService = t, this._remoteAgentService = n, this._environmentService = i, this._reactiveStorageService = r, this._shellExecService = s, this._storageService = o, this._isInitialized = !1, this._onDidChangeServiceVersion = this._register(new be()), this.onDidChangeServiceVersion = this._onDidChangeServiceVersion.event, this._environmentService.isGlass) {
        this._delegate = new ndw(), this._delegateVersion = this._delegate.getServiceVersion(), this._initializationPromise = Promise.resolve(), this._isInitialized = !0;
        return;
      }
      const a = this._getCachedV3HealthCheckResult(),
        c = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1;
      a === !0 && !c ? (this._delegate = this._instantiationService.invokeFunction(l => l.get(gti)), this._delegateVersion = "v3") : (this._delegate = this._instantiationService.invokeFunction(l => l.get($Mr)), this._delegateVersion = "v2"), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool],
        onChange: ({
          deps: l,
          prevDeps: u
        }) => {
          const h = l[0],
            p = u?.[0];
          h !== p && (console.log("[TerminalExecutionServiceProxy] Legacy terminal tool setting changed to:", h), this._updateDelegateBasedOnSettings().catch(g => {
            console.error("[TerminalExecutionServiceProxy] Failed to update delegate based on settings:", g), this._metricsService.increment({
              stat: "terminal_execution_service.update_delegate_error",
              tags: {
                source: "settings_listener"
              }
            });
          }));
        }
      })), this._initializationPromise = this._initializeDelegate().then(() => {
        this._isInitialized = !0;
      }).catch(l => {
        this._isInitialized = !0, console.warn("[TerminalExecutionServiceProxy] Failed to complete async initialization:", l), this._metricsService.increment({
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
        const e = ph(this._storageService, "terminalExecutionServiceV3HealthCheckResult");
        return e === "untested" ? void 0 : e === "passed";
      } catch (e) {
        console.debug("[TerminalExecutionServiceProxy] Failed to read cached v3 health check result:", e);
        return;
      }
    }
    _setCachedV3HealthCheckResult(e) {
      try {
        this._storageService.store("cursor/terminalExecutionServiceV3HealthCheckResult", e ? "passed" : "failed", -1, 0);
      } catch (t) {
        console.debug("[TerminalExecutionServiceProxy] Failed to cache v3 health check result:", t);
      }
    }
    async _healthCheckV3(e) {
      const t = Date.now();
      let n;
      try {
        console.log("[TerminalExecutionServiceProxy] Running v3 health check..."), n = await this._createSessionWithRetry(e, t);
        const i = await this._executeTestCommand(n, e, t),
          r = Date.now() - t;
        return i ? (console.log(`[TerminalExecutionServiceProxy] v3 health check passed (took ${r}ms)`), this._setCachedV3HealthCheckResult(!0)) : (console.warn(`[TerminalExecutionServiceProxy] v3 health check failed (took ${r}ms)`), this._setCachedV3HealthCheckResult(!1)), i;
      } catch (i) {
        const r = Date.now() - t;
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
    async _createSessionWithRetry(e, t) {
      let r = 100;
      for (let s = 0; s < 10; s++) {
        const o = Date.now() - t;
        if (o >= e) throw new Error(`Timeout waiting for extension host (${o}ms elapsed)`);
        try {
          const a = e - o,
            c = Math.min(15e3, a);
          return (await this._withTimeout(this._shellExecService.createSession(), c, `createSession timeout after ${c}ms`)).sessionId;
        } catch (a) {
          const c = a instanceof Error ? a : new Error(String(a));
          if (!c.message.includes("not initialized")) throw c;
          const l = Date.now() - t,
            u = e - l;
          if (s >= 9 || u <= r) throw new Error(`Extension host not ready after ${s + 1} attempts (${l}ms elapsed)`);
          console.debug(`[TerminalExecutionServiceProxy] Extension host not ready, retrying in ${r}ms (attempt ${s + 1}/10)...`), await new Promise(h => setTimeout(h, r)), r = Math.min(r * 2, 1e3);
        }
      }
      throw new Error("Failed to create session: max retries exceeded");
    }
    async _executeTestCommand(e, t, n) {
      const i = Date.now() - n,
        r = t - i;
      if (r <= 0) throw new Error("No time remaining for command execution");
      let s = !1,
        o = null,
        a,
        c;
      try {
        const l = new Promise((u, h) => {
          a = this._shellExecService.onEvent(e, p => {
            p.type === "stdout" || p.type === "stderr" || p.type === "suppressed_output" ? s = !0 : p.type === "exit" && (o = p.code, c && clearTimeout(c), u(s && (o === 0 || o === null)));
          }), c = setTimeout(() => h(new Error("Command execution timeout")), r);
        });
        return this._shellExecService.execute(e, "echo test", {
          interactive: !1
        }).catch(u => {
          console.debug("[TerminalExecutionServiceProxy] Execute call failed:", u);
        }), await l;
      } finally {
        c && clearTimeout(c), a?.dispose();
      }
    }
    _withTimeout(e, t, n) {
      return Promise.race([e, new Promise((i, r) => setTimeout(() => r(new Error(n)), t))]);
    }
    async _updateDelegateBasedOnSettings() {
      await this._ensureInitialized();
      const e = this._reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1;
      let t;
      this._environmentService.isGlass || e ? t = "v2" : t = "v3";
      const n = this.getServiceVersion();
      if (n !== t) {
        if (console.log(`[TerminalExecutionServiceProxy] Switching from ${n} to ${t}`), t === "v3") {
          if (await this._healthCheckV3(45e3)) this._delegate = this._instantiationService.invokeFunction(r => r.get(gti)), this._delegateVersion = "v3", this._metricsService.increment({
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
        } else this._delegate = this._instantiationService.invokeFunction(i => i.get($Mr)), this._delegateVersion = "v2", this._metricsService.increment({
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
        const t = await this._remoteAgentService.getEnvironment();
        if (console.log("[TerminalExecutionServiceProxy] Running health check for v3..."), await this._healthCheckV3(45e3)) {
          console.log("[TerminalExecutionServiceProxy] v3 health check passed, switching to TerminalExecutionService3");
          const i = this._delegateVersion,
            r = this._instantiationService.invokeFunction(s => s.get(gti));
          this._delegate = r, this._delegateVersion = "v3", i !== "v3" && this._onDidChangeServiceVersion.fire(this._delegateVersion), this._metricsService.increment({
            stat: "terminal_execution_service.switched_to_v3",
            tags: {
              platform: t ? "remote" : "local",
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
      } catch (e) {
        console.warn("[TerminalExecutionServiceProxy] Failed during v3 initialization, keeping current delegate:", e), this._metricsService.increment({
          stat: "terminal_execution_service.v3_fallback",
          tags: {
            reason: e instanceof Error && e.message.includes("getEnvironment") ? "remote_env_error" : "initialization_error"
          }
        });
      }
    }
    getTerminalInstance(e) {
      return this._delegate.getTerminalInstance(e);
    }
    getSessionIdForInstance(e) {
      return this._delegate.getSessionIdForInstance?.(e);
    }
    getLastLineNumber(e) {
      return this._delegate.getLastLineNumber(e);
    }
    async startSession(e, t) {
      return await this._ensureInitialized(), this._delegate.startSession(e, t);
    }
    endSession(e) {
      this._delegate.endSession(e);
    }
    leakSession(e) {
      this._delegate.leakSession(e);
    }
    cancelStream(e) {
      this._delegate.cancelStream(e);
    }
    async *executeStream(e, t, n) {
      return await this._ensureInitialized(), yield* this._delegate.executeStream(e, t, n);
    }
    async getOrCreatePersistentAITerminal(e) {
      return await this._ensureInitialized(), this._delegate.getOrCreatePersistentAITerminal(e);
    }
    async createBackgroundAITerminal(e, t, n) {
      return await this._ensureInitialized(), this._delegate.createBackgroundAITerminal(e, t, n);
    }
    async createMirrorTerminal(e) {
      if (await this._ensureInitialized(), this._delegate.createMirrorTerminal) return this._delegate.createMirrorTerminal(e);
      throw new Error("Mirror terminals are only supported by terminal execution v3");
    }
    getServiceVersion() {
      return this._delegateVersion;
    }
  };
t6a = re([C(0, wt), C(1, yp), C(2, Jd), C(3, nr), C(4, Co), C(5, RJt), C(6, _n)], t6a), un(Brt, t6a, 0), aO(Z3o, Oar.LocalPty), un(lne, e6a, 1);
var idw = yn.as(Mu.Workbench);
ls(cni.ID, cni, ds.BlockStartup, {
  disableInGlass: !0
}), idw.registerWorkbenchContribution(J9a, 3), I(), Mn(), I(), nt(), I(), nt();
var rdw = "followsWorkspace",
  oFC = vn("utilityHostService"),
  sdw = vn("utilityHostProxyClientFactory");
I(), we(), tf(), I(), Ct(), we(), I(), Fo();
var odw = "utilityHost",
  KVm = 64 * 1024 * 1024,
  adw = 1 * 1024 * 1024;
function cdw(e, t) {
  const n = new Array(t.length);
  for (let i = 0; i < t.length; i++) n[i] = SDr(t[i]);
  return [e, n];
}
function ldw(e) {
  if (n6a(e)) return [SDr(e)];
  if (!Array.isArray(e)) throw new Error("utilityHostRemoteIpc: expected a binary frame or frame batch");
  const t = new Array(e.length);
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (!n6a(i)) throw new Error("utilityHostRemoteIpc: batch entries must be VSBuffer or Uint8Array");
    t[n] = SDr(i);
  }
  return t;
}
function n6a(e) {
  return e instanceof Ai || e instanceof Uint8Array;
}
function SDr(e) {
  return udw(e), e instanceof Ai ? e.buffer : e;
}
function udw(e) {
  if (e.byteLength > KVm) throw new Error(`utilityHostRemoteIpc: frame ${e.byteLength} bytes exceeds remote limit (${KVm} bytes). Chunk at the application layer (\u2264 ${adw} bytes) or use placement: 'local'.`);
}
async function ddw(e, t) {
  const {
      sessionId: n
    } = await e.call("createSession", {
      hostId: t
    }),
    i = new We(),
    r = new be(),
    s = new Set();
  let o = !1,
    a = !1;
  const c = [];
  let l = !1,
    u = Promise.resolve();
  const h = () => {
      o || (o = !0, c.length = 0, l = !1, s.clear(), i.dispose(), a || e.call("disposeSession", {
        sessionId: n
      }).catch(() => {}), r.fire(), r.dispose());
    },
    p = () => {
      if (o || c.length === 0) return;
      const b = c.splice(0, c.length),
        y = cdw(n, b);
      u = u.then(async () => {
        if (!o) try {
          await e.call("postMessage", y);
        } catch {
          h();
        }
      }), u.catch(() => {
        h();
      });
    },
    g = () => {
      l || o || (l = !0, queueMicrotask(() => {
        l = !1, p();
      }));
    },
    f = b => {
      const y = {
        data: b
      };
      for (const w of s) w.call(v, y);
    };
  i.add(e.listen("onMessage", n)(b => {
    let y;
    try {
      y = ldw(b);
    } catch {
      h();
      return;
    }
    for (const w of y) {
      if (o) return;
      f(w);
    }
  })), i.add(e.listen("onDidDispose", n)(() => {
    a = !0, h();
  })), i.add(en(h));
  const v = {
    addEventListener(b, y) {
      b === "message" && s.add(y);
    },
    removeEventListener(b, y) {
      b === "message" && s.delete(y);
    },
    postMessage(b) {
      if (o) throw new Error("createRemoteChannelIpcPort: port is closed");
      if (!n6a(b)) throw h(), new Error("createRemoteChannelIpcPort: postMessage requires Uint8Array / VSBuffer");
      try {
        SDr(b);
      } catch (y) {
        throw h(), y;
      }
      c.push(b), g();
    },
    start() {},
    close: h
  };
  return {
    port: v,
    onDidDisconnect: r.event
  };
}
I();
function hdw(e) {
  return {
    request: `vscode:createUtilityHostMessageChannel-${e}`,
    response: `vscode:createUtilityHostMessageChannelResult-${e}`
  };
}
I(), Ct(), ii(), we(), NR(), I(), gn(), Fo(), we(), hi(), qn(), Ui(), ut(), Uu(), ni(), wi(), Wi(), tr(), tc(), I(), Ui(), eo(), Wi();
var i6a = e => e instanceof Error ? e : new Error(String(e));
async function pdw(e, t) {
  try {
    return (await e.resolve(fl(t))).isDirectory;
  } catch {
    return !1;
  }
}
function mdw(e, t) {
  const n = e.getProvider(t.scheme);
  if (!n) throw new Error(`Cannot save streamed binary file: no file system provider for scheme '${t.scheme}'.`);
  if (!F9e(n)) throw new Error(`Cannot save streamed binary file: provider for scheme '${t.scheme}' lacks open/write/close. Buffered writeFile reassembles the full payload and is not supported for this helper.`);
  return n;
}
async function gdw(e, t) {
  try {
    const n = await e.resolve(t);
    if (n.isSymbolicLink) throw new Error(`Cannot save streamed binary file: destination is a symbolic link (${t.toString()}). Rename would replace the link entry instead of writing through it.`);
    if (n.isDirectory) throw new Error(`Cannot save streamed binary file: destination is a directory (${t.toString()}). Overwrite rename would recursively delete it.`);
  } catch (n) {
    const i = n instanceof Error ? n.message : String(n);
    if (i.includes("symbolic link") || i.includes("is a directory")) throw i6a(n);
  }
}
async function fdw(e) {
  const t = mdw(e.fileService, e.destination);
  if (!(await pdw(e.fileService, e.destination))) throw new Error(`Cannot save streamed binary file: destination parent is missing or not a directory (${fl(e.destination).toString()}). A temporary sibling is required so a failed transfer cannot truncate a pre-existing destination.`);
  await gdw(e.fileService, e.destination);
  const n = Zr(fl(e.destination), `.${_o(e.destination)}.${zn()}.tmp`),
    i = new AbortController();
  let r = 0;
  try {
    return r = await vdw(t, n, e.streamChunks(i.signal), i), r === 0 ? (await e.fileService.del(n).catch(() => {}), 0) : (await t.rename(n, e.destination, {
      overwrite: !0
    }), r);
  } catch (s) {
    throw i.abort(), await e.fileService.del(n).catch(() => {}), s;
  }
}
async function vdw(e, t, n, i) {
  const r = await e.open(t, {
    create: !0,
    unlock: !1
  });
  let s = 0,
    o;
  try {
    for await (const a of n) {
      if (i.signal.aborted) throw new Error("Streamed binary transfer canceled");
      if (a.data.byteLength === 0) continue;
      let c = 0;
      for (; c < a.data.byteLength;) {
        if (i.signal.aborted) throw new Error("Streamed binary transfer canceled");
        const l = a.data.byteLength - c,
          u = await e.write(r, s, a.data, c, l);
        if (u <= 0) throw new Error(`Streamed binary write made no progress (wrote ${u} of ${l} bytes at position ${s})`);
        c += u, s += u;
      }
    }
  } catch (a) {
    i.abort(), o = i6a(a);
  } finally {
    try {
      await e.close(r);
    } catch (a) {
      o ??= i6a(a);
    }
  }
  if (o) throw o;
  return s;
}
var _dw = "revealFileInOS",
  YVm = "cursor-utility-host-diagnostics";
function bdw() {
  return k(Ho ? 2642 : Di ? 2643 : 2644, null);
}
function ydw(e) {
  return e.scheme === ft.file;
}
function XVm(e, t, n, i = new Date()) {
  const r = i.toISOString().replace(/[\-:]/g, ""),
    s = n.replace(/[^\w.-]+/g, "-") || "host",
    o = t === "cpu" ? `CPU-${s}-${r}.cpuprofile` : `Heap-${s}-${r}.heapsnapshot`;
  return Zr(e, YVm, o);
}
var Sdw = 12e4,
  yan = new Map();
function kdw(e, t, n, i) {
  const r = new We();
  let s = !1;
  const o = () => {
      let l = yan.get(e);
      return l || (l = {
        processTitle: t,
        bridges: new Set(),
        diagnosticsCommand: void 0,
        activeSession: void 0
      }, yan.set(e, l)), l;
    },
    a = () => {
      if (s) return;
      s = !0;
      const l = o();
      l.bridges.add(n), l.diagnosticsCommand || (l.diagnosticsCommand = wdw(e, l.processTitle, i));
    },
    c = () => {
      if (!s) return;
      s = !1;
      const l = yan.get(e);
      if (l) {
        if (l.bridges.delete(n), l.activeSession?.bridge === n) {
          const u = l.activeSession;
          l.activeSession = void 0, u.maxDuration.dispose(), u.notification.close();
          const h = r6a(l.bridges);
          h && h.withDiagnosticsClient(async p => {
            await p.stopCpuProfile(u.sessionId);
          }).catch(() => {});
        }
        l.bridges.size === 0 && (l.diagnosticsCommand?.dispose(), yan.delete(e));
      }
    };
  return r.add(n.onDidStart(a)), r.add(n.onDidDisconnect(c)), r.add(en(c)), r;
}
function wdw(e, t, n) {
  const i = `workbench.action.utilityHost.${e}.diagnostics`,
    r = k(2645, null, t),
    s = `${t} Diagnostics`;
  return Ye(class extends vt {
    constructor() {
      super({
        id: i,
        title: {
          value: r,
          original: s
        },
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(o) {
      const a = o.get(Vs),
        c = o.get(pi),
        l = o.get(Mi),
        u = o.get(Wn),
        h = n(o),
        p = await a.pick([{
          id: "startCpuProfile",
          label: k(2646, null)
        }, {
          id: "takeHeapSnapshot",
          label: k(2647, null)
        }], {
          title: r,
          placeHolder: k(2648, null)
        });
      if (p) switch (p.id) {
        case "startCpuProfile":
          await Cdw({
            notificationService: c,
            fileService: l,
            tmpDir: h,
            commandService: u,
            hostId: e,
            processTitle: t
          });
          return;
        case "takeHeapSnapshot":
          await Tdw({
            notificationService: c,
            fileService: l,
            tmpDir: h,
            commandService: u,
            hostId: e,
            processTitle: t
          });
          return;
      }
    }
  });
}
async function Cdw(e) {
  const {
      notificationService: t,
      fileService: n,
      tmpDir: i,
      commandService: r,
      hostId: s,
      processTitle: o
    } = e,
    a = yan.get(s),
    c = a ? r6a(a.bridges) : void 0;
  if (!a || !c) {
    t.notify({
      severity: _i.Info,
      message: k(2649, null, o)
    });
    return;
  }
  if (a.activeSession) {
    t.notify({
      severity: _i.Info,
      message: k(2650, null, o)
    });
    return;
  }
  let l;
  try {
    l = await c.withDiagnosticsClient(async f => (await f.startCpuProfile()).sessionId);
  } catch (f) {
    t.notify({
      severity: _i.Error,
      message: k(2651, null, o, String(f))
    });
    return;
  }
  const u = new on();
  let h;
  const p = {
      id: `workbench.action.utilityHost.${s}.stopCpuProfile`,
      label: k(2652, null),
      tooltip: k(2653, null),
      enabled: !0,
      class: void 0,
      run: async () => {
        p.enabled = !1, await h("user");
      }
    },
    g = t.notify({
      severity: _i.Info,
      message: k(2654, null, o),
      progress: {
        infinite: !0
      },
      actions: {
        primary: [p]
      }
    });
  a.activeSession = {
    sessionId: l,
    bridge: c,
    maxDuration: u,
    notification: g
  }, h = async f => {
    const v = a.activeSession;
    if (!v || v.sessionId !== l) return;
    a.activeSession = void 0, v.maxDuration.dispose();
    let b;
    try {
      b = await v.bridge.withDiagnosticsClient(async y => y.stopCpuProfile(v.sessionId));
    } catch (y) {
      t.notify({
        severity: _i.Error,
        message: k(2655, null, o, String(y))
      }), v.notification.close();
      return;
    }
    f === "maxDuration" && t.info(k(2656, null, o)), await Idw({
      profileJson: b,
      processTitle: o,
      hostId: s,
      fileService: n,
      tmpDir: i,
      notificationService: t,
      commandService: r
    }), v.notification.close();
  }, u.value = nl(() => {
    h("maxDuration");
  }, Sdw);
}
async function Tdw(e) {
  const {
      notificationService: t,
      fileService: n,
      tmpDir: i,
      commandService: r,
      hostId: s,
      processTitle: o
    } = e,
    a = yan.get(s),
    c = a ? r6a(a.bridges) : void 0;
  if (!a || !c) {
    t.notify({
      severity: _i.Info,
      message: k(2657, null, o)
    });
    return;
  }
  const l = XVm(i, "heap", s);
  try {
    await n.createFolder(Zr(i, YVm));
  } catch (h) {
    t.notify({
      severity: _i.Error,
      message: k(2658, null, o, String(h))
    });
    return;
  }
  const u = t.notify({
    severity: _i.Info,
    message: k(2659, null, o),
    progress: {
      infinite: !0
    }
  });
  try {
    if ((await c.withDiagnosticsClient(async p => fdw({
      fileService: n,
      destination: l,
      streamChunks: g => Edw(p.onDynamicTakeHeapSnapshot(void 0), g)
    }))) === 0) {
      t.notify({
        severity: _i.Error,
        message: k(2660, null, o)
      });
      return;
    }
    ZVm(t, r, k(2661, null, o, l.fsPath), l);
  } catch (h) {
    t.notify({
      severity: _i.Error,
      message: k(2662, null, o, String(h))
    });
  } finally {
    u.close();
  }
}
async function* Edw(e, t) {
  const n = [];
  let i;
  const r = () => {
      i?.complete(), i = void 0;
    },
    s = e(a => {
      n.push(a), r();
    }),
    o = () => {
      s.dispose(), r();
    };
  t.addEventListener("abort", o);
  try {
    for (;;) {
      if (t.aborted) throw new Error("Streamed binary transfer canceled");
      if (n.length === 0) {
        i ??= new $p(), await i.p;
        continue;
      }
      const a = n.splice(0, n.length);
      for (const c of a) {
        if (c === null) return;
        c.byteLength > 0 && (yield {
          data: c
        });
      }
    }
  } finally {
    t.removeEventListener("abort", o), s.dispose();
  }
}
function r6a(e) {
  for (const t of e) return t;
}
async function Idw(e) {
  const {
    profileJson: t,
    processTitle: n,
    hostId: i,
    fileService: r,
    tmpDir: s,
    notificationService: o,
    commandService: a
  } = e;
  let c;
  try {
    if (c = JSON.parse(Ai.wrap(t).toString()), !Array.isArray(c.nodes) || typeof c.startTime != "number" || typeof c.endTime != "number") throw new Error("invalid profile shape");
  } catch (l) {
    o.notify({
      severity: _i.Error,
      message: k(2663, null, n, String(l))
    });
    return;
  }
  try {
    const l = XVm(s, "cpu", i);
    await r.writeFile(l, Ai.fromString(JSON.stringify(c, null, "	"))), ZVm(o, a, k(2664, null, n, l.fsPath), l);
  } catch (l) {
    o.notify({
      severity: _i.Error,
      message: k(2665, null, n, String(l))
    });
  }
}
function ZVm(e, t, n, i) {
  if (!ydw(i)) {
    e.info(n);
    return;
  }
  const r = bdw();
  e.prompt(_i.Info, n, [{
    label: r,
    run: () => {
      t.executeCommand(_dw, i);
    }
  }]);
}
I();
var xdw = "utilityHostDiagnostics";
I(), Ct(), we(), NR(), ii(), I();
function QVm(e) {
  return e?.isEnabled?.() === !0;
}
var Adw = "utilityHostTrace";
function Rdw(e, t, n) {
  let i = 1;
  return {
    call(r, s, o) {
      if (!QVm(n)) return e.call(r, s, o);
      const a = i++;
      n.onRequest?.({
        requestId: a,
        path: r,
        streaming: !1
      });
      const c = {
        $uhTrace: {
          requestId: a,
          connectionId: t
        },
        args: s
      };
      return e.call(r, c, o).then(l => (n.onResponse?.({
        requestId: a
      }), n.onResponseEnd?.(a), l), l => {
        throw Ia(l) ? n.onCancel?.(a) : n.onError?.(a, l instanceof Error && l.name || "Error"), l;
      });
    },
    listen(r, s) {
      if (!QVm(n)) return e.listen(r, s);
      const o = e.listen(r, s);
      let a;
      const c = new be({
        onWillAddFirstListener: () => {
          a = o(l => {
            const u = i++;
            n.onRequest?.({
              requestId: u,
              path: r,
              streaming: !1
            }), n.onResponse?.({
              requestId: u
            }), n.onResponseEnd?.(u), c.fire(l);
          });
        },
        onDidRemoveLastListener: () => {
          a?.dispose(), a = void 0;
        }
      });
      return c.event;
    }
  };
}
function Mdw(e, t, n) {
  const i = new We(),
    r = i.add(new on());
  let s = !1;
  const o = () => {
    if (s && t.enabled) {
      if (!r.value) {
        const a = new We();
        r.value = a, (async () => {
          try {
            const c = await e.getTraceControl();
            if (a.isDisposed) return;
            if (await c.setTraceMode(!0), a.isDisposed) {
              await c.setTraceMode(!1).catch(() => {});
              return;
            }
            a.add(c.onHostRpcTrace(l => {
              l.connectionId && l.connectionId !== n || t.report(l);
            })), a.add(en(() => {
              c.setTraceMode(!1).catch(() => {});
            }));
          } catch {
            r.value === a && r.clear();
          }
        })();
      }
    } else r.clear();
  };
  return i.add(e.onDidStart(() => {
    s = !0, o();
  })), i.add(e.onDidDisconnect(() => {
    s = !1, o();
  })), i.add(t.onDidChange(() => o())), i;
}
var s6a = new Map([["then", void 0]]);
function Ddw(e) {
  const t = It.fromDOMEventEmitter(e, "close", () => {});
  return {
    port: e,
    onDidDisconnect: t
  };
}
var Pdw = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._channelName = e, this._acquirePort = t, this._openTraceConnection = n, this._connectGeneration = 0, this._onDidStart = this._register(new be()), this.onDidStart = this._onDidStart.event, this._onDidDisconnect = this._register(new be()), this.onDidDisconnect = this._onDidDisconnect.event, i && this._register(kdw(i.hostId, i.processTitle, {
      onDidStart: this.onDidStart,
      onDidDisconnect: this.onDidDisconnect,
      withDiagnosticsClient: r => this.withDiagnosticsClient(r)
    }, i.resolveTmpDir));
  }
  get isConnected() {
    return this._connection !== void 0;
  }
  async getClient() {
    for (;;) {
      const e = this._connection ??= this._connect();
      try {
        const {
          service: t
        } = await e.established;
        if (this._connection === e) return t;
      } catch (t) {
        if (!Ia(t) || this._connection === e) throw t;
      }
    }
  }
  async withClient(e) {
    const t = await this.getClient();
    try {
      return await e(t);
    } catch (n) {
      throw Ia(n) || this.resetConnection(), n;
    }
  }
  async withDiagnosticsClient(e) {
    const t = await this._getDiagnosticsClient();
    try {
      return await e(t);
    } catch (n) {
      throw Ia(n) || this.resetConnection(), n;
    }
  }
  resetConnection() {
    this._connectGeneration++;
    const e = this._connection;
    e && (this._connection = void 0, e.dispose(), this._onDidDisconnect.fire());
  }
  dispose() {
    this.resetConnection(), super.dispose();
  }
  async _getDiagnosticsClient() {
    for (;;) {
      const e = this._connection ??= this._connect();
      try {
        const {
          diagnosticsClient: t
        } = await e.established;
        if (this._connection === e) return t;
      } catch (t) {
        if (!Ia(t) || this._connection === e) throw t;
      }
    }
  }
  _connect() {
    const e = new We();
    let t = !1,
      n;
    const i = this._connectGeneration,
      r = {
        established: void 0,
        dispose: () => {
          t = !0, e.dispose();
        }
      },
      s = (async () => {
        let o;
        try {
          o = await this._acquirePort();
        } catch (p) {
          throw !t && this._connection === r && (this._connection = void 0, e.dispose()), p;
        }
        if (this._isConnectSuperseded(i, e)) throw o.port.close(), e.isDisposed || e.dispose(), new Ml();
        n = e.add(new ADt(o.port, `utilityHost:${this._channelName}`)), o.onDidDisconnect && e.add(o.onDidDisconnect(() => this.resetConnection()));
        const a = n.getChannel(this._channelName),
          c = this._openTraceConnection?.();
        let l = a;
        c && (e.add(en(() => c.dispose())), l = Rdw(a, c.connectionId, c.callbacks), e.add(Mdw({
          onDidStart: this.onDidStart,
          onDidDisconnect: this.onDidDisconnect,
          getTraceControl: async () => {
            if (!n || this._isConnectSuperseded(i, e)) throw new Ml();
            return Nx.toService(n.getChannel(Adw), {
              properties: s6a
            });
          }
        }, c.backhaul, c.connectionId)));
        const u = Nx.toService(l, {
            properties: s6a
          }),
          h = Nx.toService(n.getChannel(xdw), {
            properties: s6a
          });
        if (this._isConnectSuperseded(i, e)) throw e.isDisposed || e.dispose(), new Ml();
        return t = !0, this._onDidStart.fire(), {
          service: u,
          diagnosticsClient: h
        };
      })();
    return s.catch(() => {
      !t && this._connection === r && (this._connection = void 0, e.dispose());
    }), r.established = s, r;
  }
  _isConnectSuperseded(e, t) {
    return t.isDisposed || e !== this._connectGeneration;
  }
};
I(), nt();
var o6a = vn("utilityHostRpcTraceService");
I();
async function Ldw(e, t, n) {
  let i = !1,
    r;
  const s = o3e(e, t).then(a => {
      if (i) throw a.close(), new Error(`Utility host MessagePort for '${e}' arrived after timeout \u2014 closed`);
      return a;
    }),
    o = new Promise((a, c) => {
      r = setTimeout(() => {
        i = !0, c(new Error(`Timed out acquiring utility host MessagePort for '${e}' after ${n}ms`));
      }, n);
    });
  try {
    return await Promise.race([s, o]);
  } finally {
    r !== void 0 && clearTimeout(r);
  }
}
Mp();
var a6a = class extends Ee {
  constructor(e, t) {
    super(), this._remoteAgentService = e, this._traceService = t;
  }
  create(e, t, n = rdw, i) {
    const r = i ? {
      hostId: e,
      processTitle: i,
      resolveTmpDir: s => s.get(cse).tmpDir
    } : void 0;
    return new Pdw(t, () => this._acquirePort(e, n), () => this._traceService.openConnection(e, i), r);
  }
  async _acquirePort(e, t) {
    if (this._shouldUseRemote(t)) {
      const s = this._remoteAgentService.getConnection();
      if (!s) throw new Error(`Utility host '${e}' placement is 'remote' but no remote agent connection exists`);
      const o = s.getChannel(odw);
      return ddw(o, e);
    }
    const {
        request: n,
        response: i
      } = hdw(e),
      r = await Ldw(n, i, 15e3);
    return Ddw(r);
  }
  _shouldUseRemote(e) {
    switch (e) {
      case "local":
        return !1;
      case "remote":
        return !0;
      case "followsWorkspace":
        return this._remoteAgentService.getConnection() !== null;
    }
  }
};
a6a = re([C(0, Jd), C(1, o6a)], a6a), un(sdw, a6a, 1), I(), ut(), we(), gn(), Sn(), Mn(), I(), Ct(), we(), eo(), I(), Ct(), we();
function San(e, t) {
  return `${e}:${t}`;
}