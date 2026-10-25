var N1 = class zv extends $ {
  constructor(t, i, r, s) {
    super(), this.onFileChanges = t, this.onLogMessage = i, this.verboseLogging = r, this.options = s, this.watcherDisposables = this._register(new Ft()), this.requests = void 0, this.restartCounter = 0;
  }
  init() {
    const t = new ge();
    this.watcherDisposables.value = t, this.watcher = this.createWatcher(t), this.watcher.setVerboseLogging(this.verboseLogging), t.add(this.watcher.onDidChangeFile(i => this.onFileChanges(i))), t.add(this.watcher.onDidLogMessage(i => this.onLogMessage(i))), t.add(this.watcher.onDidError(i => this.onError(i.error, i.request)));
  }
  onError(t, i) {
    this._store.isDisposed || (this.canRestart(t, i) ? this.restartCounter < zv.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${t}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${t}`) : this.error(t));
  }
  canRestart(t, i) {
    return !(!this.options.restartOnError || i || t.indexOf("No space left on device") !== -1 || t.indexOf("EMFILE") !== -1);
  }
  restart(t) {
    this.restartCounter++, this.init(), this.watch(t);
  }
  async watch(t) {
    this.requests = t, await this.watcher?.watch(t);
  }
  async setVerboseLogging(t) {
    this.verboseLogging = t, await this.watcher?.setVerboseLogging(t);
  }
  error(t) {
    this.onLogMessage({
      type: "error",
      message: `[File Watcher (${this.options.type})] ${t}`
    });
  }
  trace(t) {
    this.onLogMessage({
      type: "trace",
      message: `[File Watcher (${this.options.type})] ${t}`
    });
  }
  dispose() {
    return this.watcher = void 0, super.dispose();
  }
};
N1.MAX_RESTARTS = 5;
var F1 = N1,
  T6 = class extends F1 {
    constructor(e, t, i) {
      super(e, t, i, {
        type: "node.js",
        restartOnError: !1
      });
    }
  },
  A6 = class extends F1 {
    constructor(e, t, i) {
      super(e, t, i, {
        type: "universal",
        restartOnError: !0
      });
    }
  };
function fu(e) {
  return e.map(t => ({
    type: t.type,
    resource: P.revive(t.resource),
    cId: t.cId
  }));
}
function D6(e) {
  const t = new L6();
  for (const i of e) t.processEvent(i);
  return t.coalesce();
}
function C6(e, t) {
  return typeof t == "string" && !t.startsWith(Js) && !uc(t) ? {
    base: e,
    pattern: t
  } : t;
}
function M1(e, t) {
  const i = [];
  for (const r of t) i.push(bl(C6(e, r)));
  return i;
}
var L6 = class {
  constructor() {
    this.coalesced = new Set(), this.mapPathToChange = new Map();
  }
  toKey(e) {
    return Ze ? e.resource.fsPath : e.resource.fsPath.toLowerCase();
  }
  processEvent(e) {
    const t = this.mapPathToChange.get(this.toKey(e));
    let i = !1;
    if (t) {
      const r = t.type,
        s = e.type;
      t.resource.fsPath !== e.resource.fsPath && (e.type === 2 || e.type === 1) ? i = !0 : r === 1 && s === 2 ? (this.mapPathToChange.delete(this.toKey(e)), this.coalesced.delete(t)) : r === 2 && s === 1 ? t.type = 0 : r === 1 && s === 0 || (t.type = s);
    } else i = !0;
    i && (this.coalesced.add(e), this.mapPathToChange.set(this.toKey(e), e));
  }
  coalesce() {
    const e = [],
      t = [];
    return Array.from(this.coalesced).filter(i => i.type !== 2 ? (e.push(i), !1) : !0).sort((i, r) => i.resource.fsPath.length - r.resource.fsPath.length).filter(i => t.some(r => M4(i.resource.fsPath, r, !Ze)) ? !1 : (t.push(i.resource.fsPath), !0)).concat(e);
  }
};
function O6(e, t) {
  if (typeof t == "number") switch (e.type) {
    case 1:
      return (t & 4) === 0;
    case 2:
      return (t & 8) === 0;
    case 0:
      return (t & 2) === 0;
  }
  return !1;
}
function N6(e) {
  if (typeof e == "number") {
    const t = [];
    return e & 4 && t.push("Added"), e & 8 && t.push("Deleted"), e & 2 && t.push("Updated"), t.length === 0 ? "<all>" : `[${t.join(", ")}]`;
  }
  return "<none>";
}
var F6 = class extends $ {
  constructor(e, t) {
    super(), this.logService = e, this.options = t, this._onDidChangeFile = this._register(new D()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidWatchError = this._register(new D()), this.onDidWatchError = this._onDidWatchError.event, this.universalWatchRequests = new Set(), this.universalWatchRequestDelayer = this._register(new ks(this.getRefreshWatchersDelay(this.universalWatchRequests.size))), this.nonRecursiveWatchRequests = new Set(), this.nonRecursiveWatchRequestDelayer = this._register(new ks(this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)));
  }
  watch(e, t) {
    return t.recursive || this.options?.watcher?.forceUniversal ? this.watchUniversal(e, t) : this.watchNonRecursive(e, t);
  }
  getRefreshWatchersDelay(e) {
    return e > 200 ? 500 : 0;
  }
  watchUniversal(e, t) {
    const i = this.toWatchRequest(e, t);
    return this.universalWatchRequests.add(i), this.refreshUniversalWatchers(), pe(() => {
      this.universalWatchRequests.delete(i), this.refreshUniversalWatchers();
    });
  }
  toWatchRequest(e, t) {
    const i = {
      path: this.toWatchPath(e),
      excludes: t.excludes,
      includes: t.includes,
      recursive: t.recursive,
      filter: t.filter,
      correlationId: t.correlationId
    };
    if (k6(i)) {
      const r = this.options?.watcher?.recursive?.usePolling;
      r === !0 ? i.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3 : Array.isArray(r) && r.includes(i.path) && (i.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3);
    }
    return i;
  }
  refreshUniversalWatchers() {
    this.universalWatchRequestDelayer.trigger(() => this.doRefreshUniversalWatchers(), this.getRefreshWatchersDelay(this.universalWatchRequests.size)).catch(e => $e(e));
  }
  doRefreshUniversalWatchers() {
    return this.universalWatcher || (this.universalWatcher = this._register(this.createUniversalWatcher(e => this._onDidChangeFile.fire(fu(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === Mr.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.universalWatcher?.setVerboseLogging(this.logService.getLevel() === Mr.Trace);
    }))), this.universalWatcher.watch(Array.from(this.universalWatchRequests));
  }
  watchNonRecursive(e, t) {
    const i = {
      path: this.toWatchPath(e),
      excludes: t.excludes,
      includes: t.includes,
      recursive: !1,
      filter: t.filter,
      correlationId: t.correlationId
    };
    return this.nonRecursiveWatchRequests.add(i), this.refreshNonRecursiveWatchers(), pe(() => {
      this.nonRecursiveWatchRequests.delete(i), this.refreshNonRecursiveWatchers();
    });
  }
  refreshNonRecursiveWatchers() {
    this.nonRecursiveWatchRequestDelayer.trigger(() => this.doRefreshNonRecursiveWatchers(), this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)).catch(e => $e(e));
  }
  doRefreshNonRecursiveWatchers() {
    return this.nonRecursiveWatcher || (this.nonRecursiveWatcher = this._register(this.createNonRecursiveWatcher(e => this._onDidChangeFile.fire(fu(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === Mr.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.nonRecursiveWatcher?.setVerboseLogging(this.logService.getLevel() === Mr.Trace);
    }))), this.nonRecursiveWatcher.watch(Array.from(this.nonRecursiveWatchRequests));
  }
  onWatcherLogMessage(e) {
    e.type === "error" && this._onDidWatchError.fire(e.message), this.logWatcherMessage(e);
  }
  logWatcherMessage(e) {
    this.logService[e.type](e.message);
  }
  toFilePath(e) {
    return Vi(e.fsPath);
  }
  toWatchPath(e) {
    const t = this.toFilePath(e);
    return ww(t);
  }
};
g(), g();
import { fork as M6 } from "child_process";
g();
function U6(e) {
  const t = e;
  return t && typeof t.type == "string" && typeof t.severity == "string";
}
function $6(e) {
  const t = [];
  let i;
  try {
    const r = JSON.parse(e.arguments),
      s = r[r.length - 1];
    s && s.__$stack && (r.pop(), i = s.__$stack), t.push(...r);
  } catch {
    t.push("Unable to log remote console arguments", e.arguments);
  }
  return {
    args: t,
    stack: i
  };
}
function W6(e) {
  if (!e) return e;
  const t = e.indexOf(`
`);
  return t === -1 ? e : e.substring(0, t);
}
function V6(e, t) {
  const {
      args: i,
      stack: r
    } = $6(e),
    s = typeof i[0] == "string" && i.length === 1;
  let n = W6(r);
  n && (n = `(${n.trim()})`);
  let o = [];
  if (typeof i[0] == "string" ? n && s ? o = [`%c[${t}] %c${i[0]} %c${n}`, ts("blue"), ts(""), ts("grey")] : o = [`%c[${t}] %c${i[0]}`, ts("blue"), ts(""), ...i.slice(1)] : o = [`%c[${t}]%`, ts("blue"), ...i], n && !s && o.push(n), typeof console[e.severity] != "function") throw new Error("Unknown console method");
  console[e.severity].apply(console, o);
}
function ts(e) {
  return `color: ${e}`;
}
g();
import "fs";
g();
function B6(e) {
  if (!e) return;
  const t = new Set(["DEBUG", "NODE_OPTIONS", "VSCODE_NODE_OPTIONS", "LD_PRELOAD", "DYLD_INSERT_LIBRARIES"]);
  for (const i of Object.keys(e)) t.has(i.toUpperCase()) && delete e[i];
}
function G6(e = pt) {
  return e.comspec || "cmd.exe";
}
function q6(e) {
  let t = [],
    i = !1;
  const r = function (s) {
    if (i) {
      t.push(s);
      return;
    }
    (!e.send(s, o => {
      if (o && console.error(o), i = !1, t.length > 0) {
        const a = t.slice(0);
        t = [], a.forEach(c => r(c));
      }
    }) || Ae) && (i = !0);
  };
  return {
    send: r
  };
}
var U1 = class {
    constructor(e, t) {
      this.modulePath = e, this.options = t, this.activeRequests = new ge(), this.channels = new Map(), this._onDidProcessExit = new D(), this.onDidProcessExit = this._onDidProcessExit.event;
      const i = t && t.timeout ? t.timeout : 6e4;
      this.disposeDelayer = new yc(i), this.child = null, this._client = null;
    }
    getChannel(e) {
      const t = this;
      return {
        call(i, r, s) {
          return t.requestPromise(e, i, r, s);
        },
        listen(i, r) {
          return t.requestEvent(e, i, r);
        }
      };
    }
    requestPromise(e, t, i, r = we.None) {
      if (!this.disposeDelayer) return Promise.reject(new Error("disposed"));
      if (r.isCancellationRequested) return Promise.reject(Bn());
      this.disposeDelayer.cancel();
      const s = this.getCachedChannel(e),
        n = Ut(l => s.call(t, i, l)),
        o = r.onCancellationRequested(() => n.cancel()),
        a = pe(() => n.cancel());
      this.activeRequests.add(a);
      const c = () => {
        o.dispose(), this.activeRequests.deleteAndLeak(a), this.activeRequests.size === 0 && this.disposeDelayer && this.disposeDelayer.trigger(() => this.disposeClient());
      };
      return n.then(c, c), n;
    }
    requestEvent(e, t, i) {
      if (!this.disposeDelayer) return B.None;
      this.disposeDelayer.cancel();
      let r;
      const s = new D({
        onWillAddFirstListener: () => {
          r = this.getCachedChannel(e).listen(t, i)(s.fire, s), this.activeRequests.add(r);
        },
        onDidRemoveLastListener: () => {
          this.activeRequests.delete(r), this.activeRequests.size === 0 && this.disposeDelayer && this.disposeDelayer.trigger(() => this.disposeClient());
        }
      });
      return s.event;
    }
    get client() {
      if (!this._client) {
        const e = this.options && this.options.args ? this.options.args : [],
          t = Object.create(null);
        t.env = {
          ...Di(process.env),
          VSCODE_PARENT_PID: String(process.pid)
        }, this.options && this.options.env && (t.env = {
          ...t.env,
          ...this.options.env
        }), this.options && this.options.freshExecArgv && (t.execArgv = []), this.options && typeof this.options.debug == "number" && (t.execArgv = ["--nolazy", "--inspect=" + this.options.debug]), this.options && typeof this.options.debugBrk == "number" && (t.execArgv = ["--nolazy", "--inspect-brk=" + this.options.debugBrk]), t.execArgv === void 0 && (t.execArgv = process.execArgv.filter(h => !/^--inspect(-brk)?=/.test(h)).filter(h => !h.startsWith("--vscode-"))), t.serialization = "advanced", B6(t.env), this.child = M6(this.modulePath, e, t);
        const i = new D(),
          s = B.fromNodeEventEmitter(this.child, "message", h => h)(h => {
            if (U6(h)) {
              V6(h, `IPC Library: ${this.options.serverName}`);
              return;
            }
            h instanceof Uint8Array ? i.fire(F.wrap(h)) : console.warn(`IPC "${this.options.serverName}" dropped an unexpected non-binary message`);
          }),
          n = this.options.useQueue ? q6(this.child) : this.child,
          o = h => this.child && this.child.connected && n.send(h.buffer),
          a = i.event,
          c = {
            send: o,
            onMessage: a
          };
        this._client = new Ec(c);
        const l = () => this.disposeClient();
        process.once("exit", l), this.child.on("error", h => console.warn('IPC "' + this.options.serverName + '" errored with ' + h)), this.child.on("exit", (h, d) => {
          process.removeListener("exit", l), s.dispose(), this.activeRequests.clear(), h !== 0 && d !== "SIGTERM" && console.warn('IPC "' + this.options.serverName + '" crashed with exit code ' + h + " and signal " + d), this.disposeDelayer?.cancel(), this.disposeClient(), this._onDidProcessExit.fire({
            code: h,
            signal: d
          });
        });
      }
      return this._client;
    }
    getCachedChannel(e) {
      let t = this.channels.get(e);
      return t || (t = this.client.getChannel(e), this.channels.set(e, t)), t;
    }
    disposeClient() {
      this._client && (this.child && (this.child.kill(), this.child = null), this._client = null, this.channels.clear());
    }
    dispose() {
      this._onDidProcessExit.dispose(), this.disposeDelayer?.cancel(), this.disposeDelayer = void 0, this.disposeClient(), this.activeRequests.dispose();
    }
  },
  H6 = class extends A6 {
    constructor(e, t, i) {
      super(e, t, i), this.init();
    }
    createWatcher(e) {
      const t = e.add(new U1(Bi.asFileUri("bootstrap-fork").fsPath, {
        serverName: "File Watcher",
        args: ["--type=fileWatcher"],
        env: {
          VSCODE_ESM_ENTRYPOINT: "vs/platform/files/node/watcher/watcherMain",
          VSCODE_PIPE_LOGGING: "true",
          VSCODE_VERBOSE_LOGGING: "true"
        }
      }));
      return e.add(t.onDidProcessExit(({
        code: i,
        signal: r
      }) => this.onError(`terminated by itself with code ${i}, signal: ${r} (ETERM)`))), Dt.toService(Yw(t.getChannel("watcher")));
    }
  };
g(), g(), g();
import { watchFile as z6, unwatchFile as K6 } from "fs";
var j6 = class extends $ {
  constructor() {
    super(), this._onDidChangeFile = this._register(new D()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidLogMessage = this._register(new D()), this.onDidLogMessage = this._onDidLogMessage.event, this._onDidWatchFail = this._register(new D()), this.onDidWatchFail = this._onDidWatchFail.event, this.correlatedWatchRequests = new Map(), this.nonCorrelatedWatchRequests = new Map(), this.suspendedWatchRequests = this._register(new ws()), this.suspendedWatchRequestsWithPolling = new Set(), this.updateWatchersDelayer = this._register(new ks(this.getUpdateWatchersDelay())), this.suspendedWatchRequestPollingInterval = 5007, this.joinWatch = new uo(), this.verboseLogging = !1, this._register(this.onDidWatchFail(e => this.suspendWatchRequest({
      id: this.computeId(e),
      correlationId: this.isCorrelated(e) ? e.correlationId : void 0,
      path: e.path
    })));
  }
  isCorrelated(e) {
    return O1(e);
  }
  computeId(e) {
    return this.isCorrelated(e) ? e.correlationId : Fr(e);
  }
  async watch(e) {
    this.joinWatch.isSettled || this.joinWatch.complete(), this.joinWatch = new uo();
    try {
      this.correlatedWatchRequests.clear(), this.nonCorrelatedWatchRequests.clear();
      for (const t of e) this.isCorrelated(t) ? this.correlatedWatchRequests.set(t.correlationId, t) : this.nonCorrelatedWatchRequests.set(this.computeId(t), t);
      for (const [t] of this.suspendedWatchRequests) !this.nonCorrelatedWatchRequests.has(t) && !this.correlatedWatchRequests.has(t) && (this.suspendedWatchRequests.deleteAndDispose(t), this.suspendedWatchRequestsWithPolling.delete(t));
      return await this.updateWatchers(!1);
    } finally {
      this.joinWatch.complete();
    }
  }
  updateWatchers(e) {
    const t = [];
    for (const [i, r] of [...this.nonCorrelatedWatchRequests, ...this.correlatedWatchRequests]) this.suspendedWatchRequests.has(i) || t.push(r);
    return this.updateWatchersDelayer.trigger(() => this.doWatch(t), e ? this.getUpdateWatchersDelay() : 0).catch(i => $e(i));
  }
  getUpdateWatchersDelay() {
    return 800;
  }
  isSuspended(e) {
    const t = this.computeId(e);
    return this.suspendedWatchRequestsWithPolling.has(t) ? "polling" : this.suspendedWatchRequests.has(t);
  }
  async suspendWatchRequest(e) {
    if (this.suspendedWatchRequests.has(e.id)) return;
    const t = new ge();
    this.suspendedWatchRequests.set(e.id, t), await this.joinWatch.p, !t.isDisposed && (this.monitorSuspendedWatchRequest(e, t), this.updateWatchers(!0));
  }
  resumeWatchRequest(e) {
    this.suspendedWatchRequests.deleteAndDispose(e.id), this.suspendedWatchRequestsWithPolling.delete(e.id), this.updateWatchers(!1);
  }
  monitorSuspendedWatchRequest(e, t) {
    this.doMonitorWithExistingWatcher(e, t) ? (this.trace(`reusing an existing recursive watcher to monitor ${e.path}`), this.suspendedWatchRequestsWithPolling.delete(e.id)) : (this.doMonitorWithNodeJS(e, t), this.suspendedWatchRequestsWithPolling.add(e.id));
  }
  doMonitorWithExistingWatcher(e, t) {
    const i = this.recursiveWatcher?.subscribe(e.path, (r, s) => {
      t.isDisposed || (r ? this.monitorSuspendedWatchRequest(e, t) : s?.type === 1 && this.onMonitoredPathAdded(e));
    });
    return i ? (t.add(i), !0) : !1;
  }
  doMonitorWithNodeJS(e, t) {
    let i = !1;
    const r = (s, n) => {
      if (t.isDisposed) return;
      const o = this.isPathNotFound(s),
        a = this.isPathNotFound(n),
        c = i;
      i = o, !o && (a || c) && this.onMonitoredPathAdded(e);
    };
    this.trace(`starting fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
    try {
      z6(e.path, {
        persistent: !1,
        interval: this.suspendedWatchRequestPollingInterval
      }, r);
    } catch (s) {
      this.warn(`fs.watchFile() failed with error ${s} on path ${e.path} (correlationId: ${e.correlationId})`);
    }
    t.add(pe(() => {
      this.trace(`stopping fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
      try {
        K6(e.path, r);
      } catch (s) {
        this.warn(`fs.unwatchFile() failed with error ${s} on path ${e.path} (correlationId: ${e.correlationId})`);
      }
    }));
  }
  onMonitoredPathAdded(e) {
    this.trace(`detected ${e.path} exists again, resuming watcher (correlationId: ${e.correlationId})`);
    const t = {
      resource: P.file(e.path),
      type: 1,
      cId: e.correlationId
    };
    this._onDidChangeFile.fire([t]), this.traceEvent(t, e), this.resumeWatchRequest(e);
  }
  isPathNotFound(e) {
    return e.ctimeMs === 0 && e.ino === 0;
  }
  async stop() {
    this.suspendedWatchRequests.clearAndDisposeAll(), this.suspendedWatchRequestsWithPolling.clear();
  }
  traceEvent(e, t) {
    if (this.verboseLogging) {
      const i = ` >> normalized ${e.type === 1 ? "[ADDED]" : e.type === 2 ? "[DELETED]" : "[CHANGED]"} ${e.resource.fsPath}`;
      this.traceWithCorrelation(i, t);
    }
  }
  traceWithCorrelation(e, t) {
    this.verboseLogging && this.trace(`${e}${typeof t.correlationId == "number" ? ` <${t.correlationId}> ` : ""}`);
  }
  requestToString(e) {
    return `${e.path} (excludes: ${e.excludes.length > 0 ? e.excludes : "<none>"}, includes: ${e.includes && e.includes.length > 0 ? JSON.stringify(e.includes) : "<all>"}, filter: ${N6(e.filter)}, correlationId: ${typeof e.correlationId == "number" ? e.correlationId : "<none>"})`;
  }
  async setVerboseLogging(e) {
    this.verboseLogging = e;
  }
};
g();
import { watch as X6, promises as Y6 } from "fs";
g();
var Ji,
  $1 = new Set();
function J6(e) {
  return $1.add(e), pe(() => $1.delete(e));
}
var pu = class $a extends $ {
  constructor(t, i, r, s, n, o) {
    super(), this.request = t, this.recursiveWatcher = i, this.onDidFilesChange = r, this.onDidWatchFail = s, this.onLogMessage = n, this.verboseLogging = o, this.throttledFileChangesEmitter = this._register(new $f({
      maxWorkChunkSize: 100,
      throttleDelay: 200,
      maxBufferedWork: 1e4
    }, a => this.onDidFilesChange(a))), this.fileChangesAggregator = this._register(new Ow(a => this.handleFileChanges(a), $a.FILE_CHANGES_HANDLER_DELAY)), this.watchedKind = "file", this.inDeletedPathFlush = !1, this.cts = new Mt(), this.realPath = new Wi(async () => {
      let a = this.request.path;
      try {
        a = await L1(this.request.path), this.request.path !== a && this.trace(`correcting a path to watch that seems to be a symbolic link (original: ${this.request.path}, real: ${a})`);
      } catch {}
      return a;
    }), this._isReusingRecursiveWatcher = !1, this.didFail = !1, this.excludes = M1(this.request.path, this.request.excludes), this.includes = this.request.includes ? M1(this.request.path, this.request.includes) : void 0, this.filter = O1(this.request) ? this.request.filter : void 0, this.ready = this.watch();
  }
  get isReusingRecursiveWatcher() {
    return this._isReusingRecursiveWatcher;
  }
  get failed() {
    return this.didFail;
  }
  async watch() {
    try {
      const t = await Y6.stat(this.request.path);
      if (this.cts.token.isCancellationRequested) return;
      await Qa(this.doWatch(t.isDirectory()), this._store);
    } catch (t) {
      t.code !== "ENOENT" ? this.error(t) : this.trace(`ignoring a path for watching who's stat info failed to resolve: ${this.request.path} (error: ${t})`), this.notifyWatchFailed();
    }
  }
  notifyWatchFailed() {
    this.didFail = !0, this.onDidWatchFail?.();
  }
  async doWatch(t) {
    const i = new ge();
    return this.doWatchWithExistingWatcher(t, i) ? (this.trace(`reusing an existing recursive watcher for ${this.request.path}`), this._isReusingRecursiveWatcher = !0) : (this._isReusingRecursiveWatcher = !1, await this.doWatchWithNodeJS(t, i)), i;
  }
  doWatchWithExistingWatcher(t, i) {
    if (t) return !1;
    const r = P.file(this.request.path),
      s = this.recursiveWatcher?.subscribe(this.request.path, async (n, o) => {
        i.isDisposed || (n ? await Qa(this.doWatch(t), i) : o && (typeof o.cId == "number" || typeof this.request.correlationId == "number") && this.onFileChange({
          resource: r,
          type: o.type,
          cId: this.request.correlationId
        }, !0));
      });
    return s ? (i.add(s), !0) : !1;
  }
  async doWatchWithNodeJS(t, i) {
    const r = await this.realPath.value;
    if (this.cts.token.isCancellationRequested) return;
    if (Si && xi(r, "/Volumes/", !0)) {
      this.error(`Refusing to watch ${r} for changes using fs.watch() for possibly being a network share where watching is unreliable and unstable.`);
      return;
    }
    const s = new Mt(this.cts.token);
    i.add(pe(() => s.dispose(!0)));
    const n = new ge();
    i.add(n);
    try {
      const o = P.file(this.request.path),
        a = gt(r),
        c = X6(r);
      n.add(pe(() => {
        c.removeAllListeners(), c.close();
      })), this.trace(`Started watching: '${r}'`);
      const l = new Set();
      if (this.watchedKind = t ? "folder" : "file", t) try {
        for (const d of await re.readdir(r)) l.add(d);
      } catch (d) {
        this.error(d);
      }
      if (this.folderChildren = l, s.token.isCancellationRequested) return;
      const h = new Map();
      n.add(pe(() => {
        for (const [, d] of h) d.dispose();
        h.clear();
      })), c.on("error", (d, f) => {
        s.token.isCancellationRequested || (this.error(`Failed to watch ${r} for changes using fs.watch() (${d}, ${f})`), this.notifyWatchFailed());
      }), c.on("change", (d, f) => {
        if (s.token.isCancellationRequested) return;
        Ji?.onRawEvent(), this.verboseLogging && this.traceWithCorrelation(`[raw] ["${d}"] ${f}`);
        let p = "";
        if (f && (p = f.toString(), Si && (p = bc(p))), !(!p || d !== "change" && d !== "rename")) if (t) {
          if (d === "rename") {
            h.get(p)?.dispose(), Ji?.onProbeScheduled();
            const m = setTimeout(async () => {
              if (h.delete(p), oo(p, a, !Ze) && !(await re.exists(r))) {
                this.onWatchedPathDeleted(o);
                return;
              }
              if (s.token.isCancellationRequested) return;
              const v = Ji?.active ? performance.now() : void 0,
                w = await this.existsChildStrictCase(q(r, p));
              if (v !== void 0 && Ji?.onProbeCompleted(performance.now() - v), s.token.isCancellationRequested) return;
              let S;
              w ? l.has(p) ? S = 0 : (S = 1, l.add(p)) : (l.delete(p), S = 2), this.onFileChange({
                resource: z(o, p),
                type: S,
                cId: this.request.correlationId
              });
            }, $a.FILE_DELETE_HANDLER_DELAY);
            h.set(p, pe(() => clearTimeout(m)));
          } else {
            let m;
            l.has(p) ? m = 0 : (m = 1, l.add(p)), this.onFileChange({
              resource: z(o, p),
              type: m,
              cId: this.request.correlationId
            });
          }
        } else if (d === "rename" || !oo(p, a, !Ze)) {
          const m = setTimeout(async () => {
            const v = await re.exists(r);
            s.token.isCancellationRequested || (v ? (this.onFileChange({
              resource: o,
              type: 0,
              cId: this.request.correlationId
            }, !0), await Qa(this.doWatch(!1), n)) : this.onWatchedPathDeleted(o));
          }, $a.FILE_DELETE_HANDLER_DELAY);
          n.clear(), n.add(pe(() => clearTimeout(m)));
        } else this.onFileChange({
          resource: o,
          type: 0,
          cId: this.request.correlationId
        }, !0);
      });
    } catch (o) {
      if (s.token.isCancellationRequested) return;
      this.error(`Failed to watch ${r} for changes using fs.watch() (${o.toString()})`), this.notifyWatchFailed();
    }
  }
  onWatchedPathDeleted(t) {
    this.warn("Watcher shutdown because watched path got deleted"), this.onFileChange({
      resource: t,
      type: 2,
      cId: this.request.correlationId
    }, !0), this.inDeletedPathFlush = !0;
    try {
      this.fileChangesAggregator.flush();
    } finally {
      this.inDeletedPathFlush = !1;
    }
    this.notifyWatchFailed();
  }
  onFileChange(t, i = !1) {
    this.cts.token.isCancellationRequested || (this.verboseLogging && this.traceWithCorrelation(`${t.type === 1 ? "[ADDED]" : t.type === 2 ? "[DELETED]" : "[CHANGED]"} ${t.resource.fsPath}`), !i && this.excludes.some(r => r(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (excluded) ${t.resource.fsPath}`) : !i && this.includes && this.includes.length > 0 && !this.includes.some(r => r(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (not included) ${t.resource.fsPath}`) : this.fileChangesAggregator.work(t));
  }
  handleFileChanges(t) {
    const i = Ji?.active ? performance.now() : void 0,
      r = D6(t),
      s = i !== void 0 ? performance.now() : 0,
      n = [];
    for (const c of r) {
      if (O6(c, this.filter)) {
        this.verboseLogging && this.traceWithCorrelation(` >> ignored (filtered) ${c.resource.fsPath}`);
        continue;
      }
      n.push(c);
    }
    if (n.length === 0) {
      i !== void 0 && this.reportFlush({
        flushStart: i,
        coalesceDone: s,
        emitStart: 0,
        fileChanges: t,
        filteredEvents: n,
        emitted: !1
      });
      return;
    }
    if (this.verboseLogging) for (const c of n) this.traceWithCorrelation(` >> normalized ${c.type === 1 ? "[ADDED]" : c.type === 2 ? "[DELETED]" : "[CHANGED]"} ${c.resource.fsPath}`);
    const o = i !== void 0 ? performance.now() : 0,
      a = this.throttledFileChangesEmitter.work(n);
    i !== void 0 && this.reportFlush({
      flushStart: i,
      coalesceDone: s,
      emitStart: o,
      fileChanges: t,
      filteredEvents: n,
      emitted: a
    }), a ? this.throttledFileChangesEmitter.pending > 0 && this.trace(`started throttling events due to large amount of file change events at once (pending: ${this.throttledFileChangesEmitter.pending}, most recent change: ${n[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`) : this.warn(`started ignoring events due to too many file change events at once (incoming: ${n.length}, most recent change: ${n[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`);
  }
  reportFlush(t) {
    const i = performance.now();
    Ji?.onFlush({
      flushMs: i - t.flushStart,
      coalesceMs: t.coalesceDone - t.flushStart,
      emitMs: t.emitStart ? i - t.emitStart : 0,
      inEvents: t.fileChanges.length,
      outEvents: t.filteredEvents.length,
      emitted: t.emitted,
      pending: this.throttledFileChangesEmitter.pending,
      entry: this.inDeletedPathFlush ? "deleted_path_flush" : "timer",
      request: this.request,
      targetKind: this.watchedKind,
      folderChildren: this.folderChildren?.size ?? 0,
      fileChanges: t.fileChanges
    });
  }
  async existsChildStrictCase(t) {
    if (Ze) return re.exists(t);
    try {
      const i = gt(t);
      return (await re.readdir(Kt(t))).some(s => s === i);
    } catch (i) {
      return this.trace(i), !1;
    }
  }
  setVerboseLogging(t) {
    this.verboseLogging = t;
  }
  error(t) {
    this.cts.token.isCancellationRequested || this.onLogMessage?.({
      type: "error",
      message: `[File Watcher (node.js)] ${t}`
    });
  }
  warn(t) {
    this.cts.token.isCancellationRequested || this.onLogMessage?.({
      type: "warn",
      message: `[File Watcher (node.js)] ${t}`
    });
  }
  trace(t) {
    !this.cts.token.isCancellationRequested && this.verboseLogging && this.onLogMessage?.({
      type: "trace",
      message: `[File Watcher (node.js)] ${t}`
    });
  }
  traceWithCorrelation(t) {
    !this.cts.token.isCancellationRequested && this.verboseLogging && this.trace(`${t}${typeof this.request.correlationId == "number" ? ` <${this.request.correlationId}> ` : ""}`);
  }
  dispose() {
    this.cts.dispose(!0), super.dispose();
  }
};
pu.FILE_DELETE_HANDLER_DELAY = 100, pu.FILE_CHANGES_HANDLER_DELAY = 75;