function bKe(e, t, n) {
  if (t === !1) return hi;
  const r = LM(e, n);
  if (r === hi) return hi;
  if (typeof t == "boolean") return r;
  if (t) {
    const s = t.when;
    if (typeof s == "string") {
      const i = (a, o, l, d) => {
        if (!d || !r(a, o)) return null;
        const u = s.replace("$(basename)", () => l),
          m = d(u);
        return F3(m) ? m.then(f => f ? e : null) : m ? e : null;
      };
      return i.requiresSiblings = !0, i;
    }
  }
  return r;
}
function bj(e, t) {
  const n = e.filter(o => !!o.basenames);
  if (n.length < 2) return e;
  const r = n.reduce((o, l) => {
    const d = l.basenames;
    return d ? o.concat(d) : o;
  }, []);
  let s;
  if (t) {
    s = [];
    for (let o = 0, l = r.length; o < l; o++) s.push(t);
  } else s = n.reduce((o, l) => {
    const d = l.patterns;
    return d ? o.concat(d) : o;
  }, []);
  const i = function (o, l) {
    if (typeof o != "string") return null;
    if (!l) {
      let u;
      for (u = o.length; u > 0; u--) {
        const m = o.charCodeAt(u - 1);
        if (m === 47 || m === 92) break;
      }
      l = o.substr(u);
    }
    const d = r.indexOf(l);
    return d !== -1 ? s[d] : null;
  };
  i.basenames = r, i.patterns = s, i.allBasenames = r;
  const a = e.filter(o => !o.basenames);
  return a.push(i), a;
}
function Rj(e, t) {
  return jm(e, t, (n, r) => typeof n == "string" && typeof r == "string" ? n === r : typeof n != "string" && typeof r != "string" ? n.base === r.base && n.pattern === r.pattern : !1);
}
var ru,
  FM,
  Oh,
  Lh,
  Cj,
  Ij,
  Aj,
  Mj,
  Pj,
  Nj,
  Dj,
  WM,
  BM,
  hi,
  GM = g({
    "glob.js"() {
      "use strict";

      p(), $n(), le(), Er(), mr(), be(), oe(), Hn(), ru = "**", FM = "/", Oh = "[/\\\\]", Lh = "[^/\\\\]", Cj = /\//g, Ij = /^\*\*\/\*\.[\w\.-]+$/, Aj = /^\*\*\/([\w\.-]+)\/?$/, Mj = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/, Pj = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/, Nj = /^\*\*((\/[\w\.-]+)+)\/?$/, Dj = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/, WM = new jl(1e4), BM = function () {
        return !1;
      }, hi = function () {
        return null;
      };
    }
  });
function Oj(e) {
  return typeof e.correlationId == "number";
}
function RKe(e) {
  return e.recursive === !0;
}
function Lj(e) {
  return e.map(t => ({
    type: t.type,
    resource: F.revive(t.resource),
    cId: t.cId
  }));
}
function CKe(e) {
  const t = new Wj();
  for (const n of e) t.processEvent(n);
  return t.coalesce();
}
function IKe(e, t) {
  return typeof t == "string" && !t.startsWith(ru) && !Xm(t) ? {
    base: e,
    pattern: t
  } : t;
}
function Uj(e, t) {
  const n = [];
  for (const r of t) n.push(xM(IKe(e, r)));
  return n;
}
function AKe(e, t) {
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
function MKe(e) {
  if (typeof e == "number") {
    const t = [];
    return e & 4 && t.push("Added"), e & 8 && t.push("Deleted"), e & 2 && t.push("Updated"), t.length === 0 ? "<all>" : `[${t.join(", ")}]`;
  }
  return "<none>";
}
var VM,
  $M,
  xj,
  Fj,
  Wj,
  su = g({
    "watcher.js"() {
      "use strict";

      p(), GM(), j(), be(), oe(), Se(), Wt(), VM = class Y5e extends Y {
        constructor(t, n, r, s) {
          super(), this.onFileChanges = t, this.onLogMessage = n, this.verboseLogging = r, this.options = s, this.watcherDisposables = this._register(new Ot()), this.requests = void 0, this.restartCounter = 0;
        }
        init() {
          const t = new Te();
          this.watcherDisposables.value = t, this.watcher = this.createWatcher(t), this.watcher.setVerboseLogging(this.verboseLogging), t.add(this.watcher.onDidChangeFile(n => this.onFileChanges(n))), t.add(this.watcher.onDidLogMessage(n => this.onLogMessage(n))), t.add(this.watcher.onDidError(n => this.onError(n.error, n.request)));
        }
        onError(t, n) {
          this._store.isDisposed || (this.canRestart(t, n) ? this.restartCounter < Y5e.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${t}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${t}`) : this.error(t));
        }
        canRestart(t, n) {
          return !(!this.options.restartOnError || n || t.indexOf("No space left on device") !== -1 || t.indexOf("EMFILE") !== -1);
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
      }, VM.MAX_RESTARTS = 5, $M = VM, xj = class extends $M {
        constructor(e, t, n) {
          super(e, t, n, {
            type: "node.js",
            restartOnError: !1
          });
        }
      }, Fj = class extends $M {
        constructor(e, t, n) {
          super(e, t, n, {
            type: "universal",
            restartOnError: !0
          });
        }
      }, Wj = class {
        constructor() {
          this.coalesced = new Set(), this.mapPathToChange = new Map();
        }
        toKey(e) {
          return Be ? e.resource.fsPath : e.resource.fsPath.toLowerCase();
        }
        processEvent(e) {
          const t = this.mapPathToChange.get(this.toKey(e));
          let n = !1;
          if (t) {
            const r = t.type,
              s = e.type;
            t.resource.fsPath !== e.resource.fsPath && (e.type === 2 || e.type === 1) ? n = !0 : r === 1 && s === 2 ? (this.mapPathToChange.delete(this.toKey(e)), this.coalesced.delete(t)) : r === 2 && s === 1 ? t.type = 0 : r === 1 && s === 0 || (t.type = s);
          } else n = !0;
          n && (this.coalesced.add(e), this.mapPathToChange.set(this.toKey(e), e));
        }
        coalesce() {
          const e = [],
            t = [];
          return Array.from(this.coalesced).filter(n => n.type !== 2 ? (e.push(n), !1) : !0).sort((n, r) => n.resource.fsPath.length - r.resource.fsPath.length).filter(n => t.some(r => K8e(n.resource.fsPath, r, !Be)) ? !1 : (t.push(n.resource.fsPath), !0)).concat(e);
        }
      };
    }
  }),
  jM,
  PKe = g({
    "diskFileSystemProviderClient.js"() {
      "use strict";

      p(), at(), Za(), Ge(), re(), j(), Kl(), Se(), Bn(), Wt(), su(), jM = "localFilesystem";
    }
  });
async function Bj(e, t, n, r, s, i) {
  let a;
  try {
    await NKe(e, t, n, r, s, i);
  } catch (o) {
    a = o;
  } finally {
    a && s.errorTransformer && (a = s.errorTransformer(a)), typeof a < "u" && n.error(a), n.end();
  }
}
async function NKe(e, t, n, r, s, i) {
  HM(i);
  const a = await e.open(t, {
    create: !1
  });
  try {
    HM(i);
    let o = 0,
      l = 0,
      d = s && typeof s.length == "number" ? s.length : void 0,
      u = ie.alloc(Math.min(s.bufferSize, typeof d == "number" ? d : s.bufferSize)),
      m = s && typeof s.position == "number" ? s.position : 0,
      f = 0;
    do l = await e.read(a, m, u.buffer, f, u.byteLength - f), m += l, f += l, o += l, typeof d == "number" && (d -= l), f === u.byteLength && (await n.write(r(u)), u = ie.alloc(Math.min(s.bufferSize, typeof d == "number" ? d : s.bufferSize)), f = 0); while (l > 0 && (typeof d != "number" || d > 0) && HM(i) && DKe(o, s));
    if (f > 0) {
      let v = f;
      typeof d == "number" && (v = Math.min(f, d)), n.write(r(u.slice(0, v)));
    }
  } catch (o) {
    throw vc(o);
  } finally {
    await e.close(a);
  }
}
function HM(e) {
  if (e.isCancellationRequested) throw $l();
  return !0;
}
function DKe(e, t) {
  if (typeof t?.limits?.size == "number" && e > t.limits.size) throw Ls(E(2057, null), un.FileTooLarge);
  return !0;
}
var Gj = g({
    "io.js"() {
      "use strict";

      p(), at(), Ge(), Le(), Wt();
    }
  }),
  Vj,
  OKe = g({
    "diskFileSystemProvider.js"() {
      "use strict";

      p(), le(), Ge(), re(), Er(), j(), be(), su(), te(), Vj = class extends Y {
        constructor(e, t) {
          super(), this.logService = e, this.options = t, this._onDidChangeFile = this._register(new N()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidWatchError = this._register(new N()), this.onDidWatchError = this._onDidWatchError.event, this.universalWatchRequests = new Set(), this.universalWatchRequestDelayer = this._register(new va(this.getRefreshWatchersDelay(this.universalWatchRequests.size))), this.nonRecursiveWatchRequests = new Set(), this.nonRecursiveWatchRequestDelayer = this._register(new va(this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)));
        }
        watch(e, t) {
          return t.recursive || this.options?.watcher?.forceUniversal ? this.watchUniversal(e, t) : this.watchNonRecursive(e, t);
        }
        getRefreshWatchersDelay(e) {
          return e > 200 ? 500 : 0;
        }
        watchUniversal(e, t) {
          const n = this.toWatchRequest(e, t);
          return this.universalWatchRequests.add(n), this.refreshUniversalWatchers(), ge(() => {
            this.universalWatchRequests.delete(n), this.refreshUniversalWatchers();
          });
        }
        toWatchRequest(e, t) {
          const n = {
            path: this.toWatchPath(e),
            excludes: t.excludes,
            includes: t.includes,
            recursive: t.recursive,
            filter: t.filter,
            correlationId: t.correlationId
          };
          if (RKe(n)) {
            const r = this.options?.watcher?.recursive?.usePolling;
            r === !0 ? n.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3 : Array.isArray(r) && r.includes(n.path) && (n.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3);
          }
          return n;
        }
        refreshUniversalWatchers() {
          this.universalWatchRequestDelayer.trigger(() => this.doRefreshUniversalWatchers(), this.getRefreshWatchersDelay(this.universalWatchRequests.size)).catch(e => En(e));
        }
        doRefreshUniversalWatchers() {
          return this.universalWatcher || (this.universalWatcher = this._register(this.createUniversalWatcher(e => this._onDidChangeFile.fire(Lj(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === an.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
            this.universalWatcher?.setVerboseLogging(this.logService.getLevel() === an.Trace);
          }))), this.universalWatcher.watch(Array.from(this.universalWatchRequests));
        }
        watchNonRecursive(e, t) {
          const n = {
            path: this.toWatchPath(e),
            excludes: t.excludes,
            includes: t.includes,
            recursive: !1,
            filter: t.filter,
            correlationId: t.correlationId
          };
          return this.nonRecursiveWatchRequests.add(n), this.refreshNonRecursiveWatchers(), ge(() => {
            this.nonRecursiveWatchRequests.delete(n), this.refreshNonRecursiveWatchers();
          });
        }
        refreshNonRecursiveWatchers() {
          this.nonRecursiveWatchRequestDelayer.trigger(() => this.doRefreshNonRecursiveWatchers(), this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)).catch(e => En(e));
        }
        doRefreshNonRecursiveWatchers() {
          return this.nonRecursiveWatcher || (this.nonRecursiveWatcher = this._register(this.createNonRecursiveWatcher(e => this._onDidChangeFile.fire(Lj(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === an.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
            this.nonRecursiveWatcher?.setVerboseLogging(this.logService.getLevel() === an.Trace);
          }))), this.nonRecursiveWatcher.watch(Array.from(this.nonRecursiveWatchRequests));
        }
        onWatcherLogMessage(e) {
          e.type === "error" && this._onDidWatchError.fire(e.message), this.logWatcherMessage(e);
        }
        logWatcherMessage(e) {
          this.logService[e.type](e.message);
        }
        toFilePath(e) {
          return ln(e.fsPath);
        }
        toWatchPath(e) {
          const t = this.toFilePath(e);
          return g0(t);
        }
      };
    }
  });
function LKe(e) {
  const t = e;
  return t && typeof t.type == "string" && typeof t.severity == "string";
}
function UKe(e) {
  const t = [];
  let n;
  try {
    const r = JSON.parse(e.arguments),
      s = r[r.length - 1];
    s && s.__$stack && (r.pop(), n = s.__$stack), t.push(...r);
  } catch {
    t.push("Unable to log remote console arguments", e.arguments);
  }
  return {
    args: t,
    stack: n
  };
}
function xKe(e) {
  if (!e) return e;
  const t = e.indexOf(`
`);
  return t === -1 ? e : e.substring(0, t);
}
function FKe(e, t) {
  const {
      args: n,
      stack: r
    } = UKe(e),
    s = typeof n[0] == "string" && n.length === 1;
  let i = xKe(r);
  i && (i = `(${i.trim()})`);
  let a = [];
  if (typeof n[0] == "string" ? i && s ? a = [`%c[${t}] %c${n[0]} %c${i}`, iu("blue"), iu(""), iu("grey")] : a = [`%c[${t}] %c${n[0]}`, iu("blue"), iu(""), ...n.slice(1)] : a = [`%c[${t}]%`, iu("blue"), ...n], i && !s && a.push(i), typeof console[e.severity] != "function") throw new Error("Unknown console method");
  console[e.severity].apply(console, a);
}
function iu(e) {
  return `color: ${e}`;
}
var WKe = g({
  "console.js"() {
    "use strict";

    p(), Se();
  }
});
import { fork as BKe } from "child_process";
var $j,
  GKe = g({
    "ipc.cp.js"() {
      "use strict";

      p(), le(), at(), Nt(), WKe(), Ge(), re(), j(), ss(), bh(), RS(), es(), $j = class {
        constructor(e, t) {
          this.modulePath = e, this.options = t, this.activeRequests = new Te(), this.channels = new Map(), this._onDidProcessExit = new N(), this.onDidProcessExit = this._onDidProcessExit.event;
          const n = t && t.timeout ? t.timeout : 6e4;
          this.disposeDelayer = new IT(n), this.child = null, this._client = null;
        }
        getChannel(e) {
          const t = this;
          return {
            call(n, r, s) {
              return t.requestPromise(e, n, r, s);
            },
            listen(n, r) {
              return t.requestEvent(e, n, r);
            }
          };
        }
        requestPromise(e, t, n, r = Ae.None) {
          if (!this.disposeDelayer) return Promise.reject(new Error("disposed"));
          if (r.isCancellationRequested) return Promise.reject($l());
          this.disposeDelayer.cancel();
          const s = this.getCachedChannel(e),
            i = Zl(d => s.call(t, n, d)),
            a = r.onCancellationRequested(() => i.cancel()),
            o = ge(() => i.cancel());
          this.activeRequests.add(o);
          const l = () => {
            a.dispose(), this.activeRequests.deleteAndLeak(o), this.activeRequests.size === 0 && this.disposeDelayer && this.disposeDelayer.trigger(() => this.disposeClient());
          };
          return i.then(l, l), i;
        }
        requestEvent(e, t, n) {
          if (!this.disposeDelayer) return O.None;
          this.disposeDelayer.cancel();
          let r;
          const s = new N({
            onWillAddFirstListener: () => {
              r = this.getCachedChannel(e).listen(t, n)(s.fire, s), this.activeRequests.add(r);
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
              ...Vs(process.env),
              VSCODE_PARENT_PID: String(process.pid)
            }, this.options && this.options.env && (t.env = {
              ...t.env,
              ...this.options.env
            }), this.options && this.options.freshExecArgv && (t.execArgv = []), this.options && typeof this.options.debug == "number" && (t.execArgv = ["--nolazy", "--inspect=" + this.options.debug]), this.options && typeof this.options.debugBrk == "number" && (t.execArgv = ["--nolazy", "--inspect-brk=" + this.options.debugBrk]), t.execArgv === void 0 && (t.execArgv = process.execArgv.filter(u => !/^--inspect(-brk)?=/.test(u)).filter(u => !u.startsWith("--vscode-"))), t.serialization = "advanced", HG(t.env), this.child = BKe(this.modulePath, e, t);
            const n = new N(),
              s = O.fromNodeEventEmitter(this.child, "message", u => u)(u => {
                if (LKe(u)) {
                  FKe(u, `IPC Library: ${this.options.serverName}`);
                  return;
                }
                u instanceof Uint8Array ? n.fire(ie.wrap(u)) : console.warn(`IPC "${this.options.serverName}" dropped an unexpected non-binary message`);
              }),
              i = this.options.useQueue ? wqe(this.child) : this.child,
              a = u => this.child && this.child.connected && i.send(u.buffer),
              o = n.event,
              l = {
                send: a,
                onMessage: o
              };
            this._client = new kp(l);
            const d = () => this.disposeClient();
            process.once("exit", d), this.child.on("error", u => console.warn('IPC "' + this.options.serverName + '" errored with ' + u)), this.child.on("exit", (u, m) => {
              process.removeListener("exit", d), s.dispose(), this.activeRequests.clear(), u !== 0 && m !== "SIGTERM" && console.warn('IPC "' + this.options.serverName + '" crashed with exit code ' + u + " and signal " + m), this.disposeDelayer?.cancel(), this.disposeClient(), this._onDidProcessExit.fire({
                code: u,
                signal: m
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
      };
    }
  }),
  jj,
  VKe = g({
    "watcherClient.js"() {
      "use strict";

      p(), $e(), es(), GKe(), su(), jj = class extends Fj {
        constructor(e, t, n) {
          super(e, t, n), this.init();
        }
        createWatcher(e) {
          const t = e.add(new $j(Yt.asFileUri("bootstrap-fork").fsPath, {
            serverName: "File Watcher",
            args: ["--type=fileWatcher"],
            env: {
              VSCODE_ESM_ENTRYPOINT: "vs/platform/files/node/watcher/watcherMain",
              VSCODE_PIPE_LOGGING: "true",
              VSCODE_VERBOSE_LOGGING: "true"
            }
          }));
          return e.add(t.onDidProcessExit(({
            code: n,
            signal: r
          }) => this.onError(`terminated by itself with code ${n}, signal: ${r} (ETERM)`))), Oe.toService(K6e(t.getChannel("watcher")));
        }
      };
    }
  });
import { watchFile as $Ke, unwatchFile as jKe } from "fs";
var Hj,
  HKe = g({
    "baseWatcher.js"() {
      "use strict";

      p(), j(), su(), re(), Se(), le(), so(), Ge(), Hj = class extends Y {
        constructor() {
          super(), this._onDidChangeFile = this._register(new N()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidLogMessage = this._register(new N()), this.onDidLogMessage = this._onDidLogMessage.event, this._onDidWatchFail = this._register(new N()), this.onDidWatchFail = this._onDidWatchFail.event, this.correlatedWatchRequests = new Map(), this.nonCorrelatedWatchRequests = new Map(), this.suspendedWatchRequests = this._register(new ii()), this.suspendedWatchRequestsWithPolling = new Set(), this.updateWatchersDelayer = this._register(new va(this.getUpdateWatchersDelay())), this.suspendedWatchRequestPollingInterval = 5007, this.joinWatch = new br(), this.verboseLogging = !1, this._register(this.onDidWatchFail(e => this.suspendWatchRequest({
            id: this.computeId(e),
            correlationId: this.isCorrelated(e) ? e.correlationId : void 0,
            path: e.path
          })));
        }
        isCorrelated(e) {
          return Oj(e);
        }
        computeId(e) {
          return this.isCorrelated(e) ? e.correlationId : ro(e);
        }
        async watch(e) {
          this.joinWatch.isSettled || this.joinWatch.complete(), this.joinWatch = new br();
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
          for (const [n, r] of [...this.nonCorrelatedWatchRequests, ...this.correlatedWatchRequests]) this.suspendedWatchRequests.has(n) || t.push(r);
          return this.updateWatchersDelayer.trigger(() => this.doWatch(t), e ? this.getUpdateWatchersDelay() : 0).catch(n => En(n));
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
          const t = new Te();
          this.suspendedWatchRequests.set(e.id, t), await this.joinWatch.p, !t.isDisposed && (this.monitorSuspendedWatchRequest(e, t), this.updateWatchers(!0));
        }
        resumeWatchRequest(e) {
          this.suspendedWatchRequests.deleteAndDispose(e.id), this.suspendedWatchRequestsWithPolling.delete(e.id), this.updateWatchers(!1);
        }
        monitorSuspendedWatchRequest(e, t) {
          this.doMonitorWithExistingWatcher(e, t) ? (this.trace(`reusing an existing recursive watcher to monitor ${e.path}`), this.suspendedWatchRequestsWithPolling.delete(e.id)) : (this.doMonitorWithNodeJS(e, t), this.suspendedWatchRequestsWithPolling.add(e.id));
        }
        doMonitorWithExistingWatcher(e, t) {
          const n = this.recursiveWatcher?.subscribe(e.path, (r, s) => {
            t.isDisposed || (r ? this.monitorSuspendedWatchRequest(e, t) : s?.type === 1 && this.onMonitoredPathAdded(e));
          });
          return n ? (t.add(n), !0) : !1;
        }
        doMonitorWithNodeJS(e, t) {
          let n = !1;
          const r = (s, i) => {
            if (t.isDisposed) return;
            const a = this.isPathNotFound(s),
              o = this.isPathNotFound(i),
              l = n;
            n = a, !a && (o || l) && this.onMonitoredPathAdded(e);
          };
          this.trace(`starting fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
          try {
            $Ke(e.path, {
              persistent: !1,
              interval: this.suspendedWatchRequestPollingInterval
            }, r);
          } catch (s) {
            this.warn(`fs.watchFile() failed with error ${s} on path ${e.path} (correlationId: ${e.correlationId})`);
          }
          t.add(ge(() => {
            this.trace(`stopping fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
            try {
              jKe(e.path, r);
            } catch (s) {
              this.warn(`fs.unwatchFile() failed with error ${s} on path ${e.path} (correlationId: ${e.correlationId})`);
            }
          }));
        }
        onMonitoredPathAdded(e) {
          this.trace(`detected ${e.path} exists again, resuming watcher (correlationId: ${e.correlationId})`);
          const t = {
            resource: F.file(e.path),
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
            const n = ` >> normalized ${e.type === 1 ? "[ADDED]" : e.type === 2 ? "[DELETED]" : "[CHANGED]"} ${e.resource.fsPath}`;
            this.traceWithCorrelation(n, t);
          }
        }
        traceWithCorrelation(e, t) {
          this.verboseLogging && this.trace(`${e}${typeof t.correlationId == "number" ? ` <${t.correlationId}> ` : ""}`);
        }
        requestToString(e) {
          return `${e.path} (excludes: ${e.excludes.length > 0 ? e.excludes : "<none>"}, includes: ${e.includes && e.includes.length > 0 ? JSON.stringify(e.includes) : "<all>"}, filter: ${MKe(e.filter)}, correlationId: ${typeof e.correlationId == "number" ? e.correlationId : "<none>"})`;
        }
        async setVerboseLogging(e) {
          this.verboseLogging = e;
        }
      };
    }
  });
function qj(e) {
  Ia = e;
}
function qKe(e) {
  return dy.add(e), ge(() => dy.delete(e));
}
function Kj() {
  let e = 0;
  for (const t of dy) e += t();
  return e;
}
var Ia,
  dy,
  qM = g({
    "watcherStallMonitor.js"() {
      "use strict";

      p(), j(), dy = new Set();
    }
  });
import { watch as KKe, promises as zKe } from "fs";