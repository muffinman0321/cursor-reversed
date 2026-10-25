var Mi = class extends ee {
    constructor(e, t, s, i, r, n, o) {
      super(), this.ready = e, this.request = t, this.restarts = s, this.token = i, this.worker = r, this.stopFn = n, this.parcelIgnore = o, this._onDidStop = this._register(new W()), this.onDidStop = this._onDidStop.event, this._onDidFail = this._register(new W()), this.onDidFail = this._onDidFail.event, this.didFail = !1, this.didStop = !1, this.subscriptions = new Map(), this.includes = this.request.includes ? Ut(this.request.path, this.request.includes) : void 0, this.excludes = this.request.excludes ? Ut(this.request.path, this.request.excludes) : void 0, this._register(G(() => this.subscriptions.clear()));
    }
    get failed() {
      return this.didFail;
    }
    get stopped() {
      return this.didStop;
    }
    subscribe(e, t) {
      e = U.file(e).fsPath;
      let s = this.subscriptions.get(e);
      return s || (s = new Set(), this.subscriptions.set(e, s)), s.add(t), G(() => {
        const i = this.subscriptions.get(e);
        i && (i.delete(t), i.size === 0 && this.subscriptions.delete(e));
      });
    }
    get subscriptionsCount() {
      return this.subscriptions.size;
    }
    notifyFileChange(e, t) {
      const s = this.subscriptions.get(e);
      if (s) for (const i of s) i(t);
    }
    notifyWatchFailed() {
      this.didFail = !0, this._onDidFail.fire();
    }
    include(e) {
      return !this.includes || this.includes.length === 0 ? !0 : this.includes.some(t => t(e));
    }
    setParcelIgnore(e) {
      this.parcelIgnore = e;
    }
    exclude(e) {
      return !!this.excludes?.some(t => t(e)) || qi({
        path: e,
        root: this.request.path,
        parcelIgnore: this.parcelIgnore
      });
    }
    async stop(e) {
      this.didStop = !0;
      try {
        await this.stopFn();
      } finally {
        this._onDidStop.fire({
          joinRestart: e
        }), this.dispose();
      }
    }
  },
  Ge = class ue extends Wi {
    constructor() {
      super(), this._onDidError = this._register(new W()), this.onDidError = this._onDidError.event, this._watchers = new Map(), this.throttledFileChangesEmitter = this._register(new ws({
        maxWorkChunkSize: 500,
        throttleDelay: 200,
        maxBufferedWork: 3e4
      }, t => this._onDidChangeFile.fire(t))), this.enospcErrorLogged = !1, this.registerListeners();
    }
    get watchers() {
      return this._watchers.values();
    }
    registerListeners() {
      const t = i => this.onUnexpectedError(i),
        s = i => this.onUnexpectedError(i);
      process.on("uncaughtException", t), process.on("unhandledRejection", s), this._register(G(() => {
        process.off("uncaughtException", t), process.off("unhandledRejection", s);
      }));
    }
    async doWatch(t) {
      t = await this.removeDuplicateRequests(t);
      const s = [],
        i = new Set(Array.from(this.watchers));
      for (const r of t) {
        const n = this._watchers.get(this.requestToWatcherKey(r));
        n && Mt(n.request.excludes, r.excludes) && Mt(n.request.includes, r.includes) && n.request.pollingInterval === r.pollingInterval ? i.delete(n) : s.push(r);
      }
      s.length && this.trace(`Request to start watching: ${s.map(r => this.requestToString(r)).join(",")}`), i.size && this.trace(`Request to stop watching: ${Array.from(i).map(r => this.requestToString(r.request)).join(",")}`);
      for (const r of i) await this.stopWatching(r);
      for (const r of s) r.pollingInterval ? await this.startPolling(r, r.pollingInterval) : await this.startWatching(r);
    }
    requestToWatcherKey(t) {
      return typeof t.correlationId == "number" ? t.correlationId : this.pathToWatcherKey(t.path);
    }
    pathToWatcherKey(t) {
      return F ? t : t.toLowerCase();
    }
    async startPolling(t, s, i = 0) {
      const r = new Ne(),
        n = new He(),
        o = S1(Ma(), "vscode-watcher-snapshot"),
        a = new Mi(n.p, t, i, r.token, new _s(_ => this.handleParcelEvents(_, a), ue.FILE_CHANGES_HANDLER_DELAY), async () => {
          r.dispose(!0), a.worker.flush(), a.worker.dispose(), d.dispose(), await Rs.unlink(o);
        }, this.toParcelIgnore(t, t.path));
      this._watchers.set(this.requestToWatcherKey(t), a);
      const {
        realPath: l,
        realPathDiffers: h,
        realPathLength: u,
        ignore: c
      } = await this.resolveWatchRoot(a);
      this.trace(`Started watching: '${l}' with polling interval '${s}'`);
      let f = 0;
      const d = new kt(async () => {
        if (f++, r.token.isCancellationRequested) return;
        const _ = Pi;
        try {
          if (f > 1) {
            const C = await _.getEventsSince(l, o, {
              ignore: c,
              backend: ue.PARCEL_WATCHER_BACKEND
            });
            if (r.token.isCancellationRequested) return;
            this.onParcelEvents(C, a, h, u);
          }
          await _.writeSnapshot(l, o, {
            ignore: c,
            backend: ue.PARCEL_WATCHER_BACKEND
          });
        } catch (C) {
          this.onUnexpectedError(C, t);
        }
        f === 1 && n.complete(), !r.token.isCancellationRequested && d.schedule();
      }, s);
      d.schedule(0);
    }
    async startWatching(t, s = 0) {
      const i = new Ne(),
        r = new He(),
        n = new Mi(r.p, t, s, i.token, new _s(u => this.handleParcelEvents(u, n), ue.FILE_CHANGES_HANDLER_DELAY), async () => {
          i.dispose(!0), n.worker.flush(), n.worker.dispose(), await (await r.p)?.unsubscribe();
        }, this.toParcelIgnore(t, t.path));
      this._watchers.set(this.requestToWatcherKey(t), n);
      const {
        realPath: o,
        realPathDiffers: a,
        realPathLength: l,
        ignore: h
      } = await this.resolveWatchRoot(n);
      try {
        const c = await Pi.subscribe(o, (f, d) => {
          n.token.isCancellationRequested || (f && this.onUnexpectedError(f, t), this.onParcelEvents(d, n, a, l));
        }, {
          backend: ue.PARCEL_WATCHER_BACKEND,
          ignore: h
        });
        this.trace(`Started watching: '${o}' with backend '${ue.PARCEL_WATCHER_BACKEND}'`), r.complete(c);
      } catch (u) {
        this.onUnexpectedError(u, t), r.complete(void 0), n.notifyWatchFailed(), this._onDidWatchFail.fire(t);
      }
    }
    async resolveWatchRoot(t) {
      const s = await this.normalizePath(t.request),
        i = this.toParcelIgnore(t.request, s.realPath);
      return t.setParcelIgnore(i), {
        ...s,
        ignore: i
      };
    }
    toParcelIgnore(t, s) {
      return Ka({
        excludes: this.addPredefinedExcludes({
          excludes: t.excludes,
          roots: [t.path, s]
        }),
        roots: [t.path, s]
      });
    }
    addPredefinedExcludes({
      excludes: t,
      roots: s
    }) {
      const i = [...t],
        r = [...(ue.PREDEFINED_EXCLUDES[process.platform] ?? []), ...s.flatMap(n => qa(n, {
          platform: process.platform,
          homeDirectory: Si()
        })), ...ue.CURSOR_VOLATILE_EXCLUDES];
      for (const n of r) i.includes(n) || i.push(n);
      return i;
    }
    onParcelEvents(t, s, i, r) {
      if (t.length === 0) return;
      this.normalizeEvents(t, s.request, i, r);
      const n = this.handleIncludes(s, t);
      for (const o of n) s.worker.work(o);
    }
    handleIncludes(t, s) {
      const i = [];
      for (const {
        path: r,
        type: n
      } of s) {
        const o = ue.MAP_PARCEL_WATCHER_ACTION_TO_FILE_CHANGE.get(n);
        this.verboseLogging && this.traceWithCorrelation(`${o === 1 ? "[ADDED]" : o === 2 ? "[DELETED]" : "[CHANGED]"} ${r}`, t.request), t.include(r) ? i.push({
          type: o,
          resource: U.file(r),
          cId: t.request.correlationId
        }) : this.verboseLogging && this.traceWithCorrelation(` >> ignored (not included) ${r}`, t.request);
      }
      return i;
    }
    handleParcelEvents(t, s) {
      const i = Ai(t),
        {
          events: r,
          rootDeleted: n
        } = this.filterEvents(i, s);
      this.emitEvents(r, s), n && this.onWatchedPathDeleted(s);
    }
    emitEvents(t, s) {
      if (t.length === 0) return;
      this.throttledFileChangesEmitter.work(t) ? this.throttledFileChangesEmitter.pending > 0 && this.trace(`started throttling events due to large amount of file change events at once (pending: ${this.throttledFileChangesEmitter.pending}, most recent change: ${t[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`, s) : this.warn(`started ignoring events due to too many file change events at once (incoming: ${t.length}, most recent change: ${t[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`);
    }
    async normalizePath(t) {
      let s = t.path,
        i = !1,
        r = t.path.length;
      try {
        s = await $i(t.path), t.path === s && (s = (await Ts(t.path)) ?? t.path), t.path !== s && (r = s.length, i = !0, this.trace(`correcting a path to watch that seems to be a symbolic link or wrong casing (original: ${t.path}, real: ${s})`));
      } catch {}
      return {
        realPath: s,
        realPathDiffers: i,
        realPathLength: r
      };
    }
    normalizeEvents(t, s, i, r) {
      for (const n of t) Oe && (n.path = Wt(n.path)), Y && s.path.length <= 3 && (n.path = Dt(n.path)), i && (n.path = s.path + n.path.substr(r));
    }
    filterEvents(t, s) {
      const i = [];
      let r = !1;
      const n = this.isCorrelated(s.request) ? s.request.filter : void 0;
      for (const o of t) {
        if (s.subscriptionsCount > 0 && s.notifyFileChange(o.resource.fsPath, o), r = o.type === 2 && fs(o.resource.fsPath, s.request.path, !F), Li(o, n)) {
          this.verboseLogging && this.traceWithCorrelation(` >> ignored (filtered) ${o.resource.fsPath}`, s.request);
          continue;
        }
        this.traceEvent(o, s.request), i.push(o);
      }
      return {
        events: i,
        rootDeleted: r
      };
    }
    onWatchedPathDeleted(t) {
      this.warn("Watcher shutdown because watched path got deleted", t), t.notifyWatchFailed(), this._onDidWatchFail.fire(t.request);
    }
    onUnexpectedError(t, s) {
      const i = Ss(t);
      i.indexOf("No space left on device") !== -1 ? this.enospcErrorLogged || (this.error("Inotify limit reached (ENOSPC)", s), this.enospcErrorLogged = !0) : i.indexOf("File system must be re-scanned") !== -1 ? this.error(i, s) : (this.error(`Unexpected error: ${i} (EUNKNOWN)`, s), this._onDidError.fire({
        request: s,
        error: i
      }));
    }
    async stop() {
      await super.stop();
      for (const t of this.watchers) await this.stopWatching(t);
    }
    restartWatching(t, s = 800) {
      const i = new kt(async () => {
        if (t.token.isCancellationRequested) return;
        const r = new He();
        try {
          await this.stopWatching(t, r.p), t.request.pollingInterval ? await this.startPolling(t.request, t.request.pollingInterval, t.restarts + 1) : await this.startWatching(t.request, t.restarts + 1);
        } finally {
          r.complete();
        }
      }, s);
      i.schedule(), t.token.onCancellationRequested(() => i.dispose());
    }
    async stopWatching(t, s) {
      this.trace("stopping file watcher", t), this._watchers.delete(this.requestToWatcherKey(t.request));
      try {
        await t.stop(s);
      } catch (i) {
        this.error(`Unexpected error stopping watcher: ${Ss(i)}`, t.request);
      }
    }
    async removeDuplicateRequests(t, s = !0) {
      t.sort((n, o) => n.path.length - o.path.length);
      const i = new Map();
      for (const n of t) {
        if (n.excludes.includes(Ke)) continue;
        let o = i.get(n.correlationId);
        o || (o = new Map(), i.set(n.correlationId, o));
        const a = this.pathToWatcherKey(n.path);
        o.has(a) && this.trace(`ignoring a request for watching who's path is already watched: ${this.requestToString(n)}`), o.set(a, n);
      }
      const r = [];
      for (const n of i.values()) {
        const o = Ft.forPaths(!F);
        for (const a of n.values()) {
          const l = o.findSubstr(a.path);
          if (l) if (o.has(a.path)) this.trace(`ignoring a request for watching who's path is already watched: ${this.requestToString(a)}`);else if (await this.isChildExcludedByParent(a.path, l)) this.trace(`not deduplicating watch request that is excluded by its parent watcher: ${this.requestToString(a)}`);else try {
            if (!(await Rs.lstat(a.path)).isSymbolicLink()) {
              this.trace(`ignoring a request for watching who's parent is already watched: ${this.requestToString(a)}`);
              continue;
            }
          } catch (h) {
            this.trace(`ignoring a request for watching who's lstat failed to resolve: ${this.requestToString(a)} (error: ${h})`), this._onDidWatchFail.fire(a);
            continue;
          }
          if (s && !(await this.isPathValid(a.path))) {
            this._onDidWatchFail.fire(a);
            continue;
          }
          o.set(a.path, a);
        }
        r.push(...Array.from(o).map(([, a]) => a));
      }
      return r;
    }
    async isChildExcludedByParent(t, s) {
      const {
        realPath: i
      } = await this.normalizePath(s);
      return qi({
        path: t,
        root: s.path,
        parcelIgnore: this.toParcelIgnore(s, i)
      });
    }
    async isPathValid(t) {
      try {
        if (!(await Rs.stat(t)).isDirectory()) return this.trace(`ignoring a path for watching that is a file and not a folder: ${t}`), !1;
      } catch (s) {
        return this.trace(`ignoring a path for watching who's stat info failed to resolve: ${t} (error: ${s})`), !1;
      }
      return !0;
    }
    subscribe(t, s) {
      for (const i of this.watchers) {
        if (i.failed || !ie(t, i.request.path, !F) || i.exclude(t) || !i.include(t)) continue;
        const r = new V();
        return r.add(x.once(i.onDidStop)(async n => {
          await n.joinRestart, !r.isDisposed && s(!0);
        })), r.add(x.once(i.onDidFail)(() => s(!0))), r.add(i.subscribe(t, n => s(null, n))), r;
      }
    }
    trace(t, s) {
      this.verboseLogging && this._onDidLogMessage.fire({
        type: "trace",
        message: this.toMessage(t, s?.request)
      });
    }
    warn(t, s) {
      this._onDidLogMessage.fire({
        type: "warn",
        message: this.toMessage(t, s?.request)
      });
    }
    error(t, s) {
      this._onDidLogMessage.fire({
        type: "error",
        message: this.toMessage(t, s)
      });
    }
    toMessage(t, s) {
      return s ? `[File Watcher] ${t} (path: ${s.path})` : `[File Watcher ('parcel')] ${t}`;
    }
    get recursiveWatcher() {
      return this;
    }
  };
Ge.MAP_PARCEL_WATCHER_ACTION_TO_FILE_CHANGE = new Map([["create", 1], ["update", 0], ["delete", 2]]), Ge.PREDEFINED_EXCLUDES = {
  win32: [],
  darwin: [te(Si(), "Library", "Containers")],
  linux: []
}, Ge.CURSOR_VOLATILE_EXCLUDES = [".cursor/debug-*.log", ".cursor/hooks/state/**", ".cursor/screenshots/**", ".cursor/mcps/**", ".git/cursor/crepe"], Ge.PARCEL_WATCHER_BACKEND = Y ? "windows" : F ? "inotify" : "fs-events", Ge.FILE_CHANGES_HANDLER_DELAY = 75;
var Ga = Ge;
import { watch as Va, promises as Qa } from "fs";
var Ae,
  Ni = new Set();
function Ja(e) {
  return Ni.add(e), G(() => Ni.delete(e));
}
var Ws = class Gt extends ee {
  constructor(t, s, i, r, n, o) {
    super(), this.request = t, this.recursiveWatcher = s, this.onDidFilesChange = i, this.onDidWatchFail = r, this.onLogMessage = n, this.verboseLogging = o, this.throttledFileChangesEmitter = this._register(new ws({
      maxWorkChunkSize: 100,
      throttleDelay: 200,
      maxBufferedWork: 1e4
    }, a => this.onDidFilesChange(a))), this.fileChangesAggregator = this._register(new _s(a => this.handleFileChanges(a), Gt.FILE_CHANGES_HANDLER_DELAY)), this.watchedKind = "file", this.inDeletedPathFlush = !1, this.cts = new Ne(), this.realPath = new Re(async () => {
      let a = this.request.path;
      try {
        a = await $i(this.request.path), this.request.path !== a && this.trace(`correcting a path to watch that seems to be a symbolic link (original: ${this.request.path}, real: ${a})`);
      } catch {}
      return a;
    }), this._isReusingRecursiveWatcher = !1, this.didFail = !1, this.excludes = Ut(this.request.path, this.request.excludes), this.includes = this.request.includes ? Ut(this.request.path, this.request.includes) : void 0, this.filter = Ei(this.request) ? this.request.filter : void 0, this.ready = this.watch();
  }
  get isReusingRecursiveWatcher() {
    return this._isReusingRecursiveWatcher;
  }
  get failed() {
    return this.didFail;
  }
  async watch() {
    try {
      const t = await Qa.stat(this.request.path);
      if (this.cts.token.isCancellationRequested) return;
      await ts(this.doWatch(t.isDirectory()), this._store);
    } catch (t) {
      t.code !== "ENOENT" ? this.error(t) : this.trace(`ignoring a path for watching who's stat info failed to resolve: ${this.request.path} (error: ${t})`), this.notifyWatchFailed();
    }
  }
  notifyWatchFailed() {
    this.didFail = !0, this.onDidWatchFail?.();
  }
  async doWatch(t) {
    const s = new V();
    return this.doWatchWithExistingWatcher(t, s) ? (this.trace(`reusing an existing recursive watcher for ${this.request.path}`), this._isReusingRecursiveWatcher = !0) : (this._isReusingRecursiveWatcher = !1, await this.doWatchWithNodeJS(t, s)), s;
  }
  doWatchWithExistingWatcher(t, s) {
    if (t) return !1;
    const i = U.file(this.request.path),
      r = this.recursiveWatcher?.subscribe(this.request.path, async (n, o) => {
        s.isDisposed || (n ? await ts(this.doWatch(t), s) : o && (typeof o.cId == "number" || typeof this.request.correlationId == "number") && this.onFileChange({
          resource: i,
          type: o.type,
          cId: this.request.correlationId
        }, !0));
      });
    return r ? (s.add(r), !0) : !1;
  }
  async doWatchWithNodeJS(t, s) {
    const i = await this.realPath.value;
    if (this.cts.token.isCancellationRequested) return;
    if (Oe && ie(i, "/Volumes/", !0)) {
      this.error(`Refusing to watch ${i} for changes using fs.watch() for possibly being a network share where watching is unreliable and unstable.`);
      return;
    }
    const r = new Ne(this.cts.token);
    s.add(G(() => r.dispose(!0)));
    const n = new V();
    s.add(n);
    try {
      const o = U.file(this.request.path),
        a = Rt(i),
        l = Va(i);
      n.add(G(() => {
        l.removeAllListeners(), l.close();
      })), this.trace(`Started watching: '${i}'`);
      const h = new Set();
      if (this.watchedKind = t ? "folder" : "file", t) try {
        for (const c of await We.readdir(i)) h.add(c);
      } catch (c) {
        this.error(c);
      }
      if (this.folderChildren = h, r.token.isCancellationRequested) return;
      const u = new Map();
      n.add(G(() => {
        for (const [, c] of u) c.dispose();
        u.clear();
      })), l.on("error", (c, f) => {
        r.token.isCancellationRequested || (this.error(`Failed to watch ${i} for changes using fs.watch() (${c}, ${f})`), this.notifyWatchFailed());
      }), l.on("change", (c, f) => {
        if (r.token.isCancellationRequested) return;
        Ae?.onRawEvent(), this.verboseLogging && this.traceWithCorrelation(`[raw] ["${c}"] ${f}`);
        let d = "";
        if (f && (d = f.toString(), Oe && (d = Wt(d))), !(!d || c !== "change" && c !== "rename")) if (t) {
          if (c === "rename") {
            u.get(d)?.dispose(), Ae?.onProbeScheduled();
            const _ = setTimeout(async () => {
              if (u.delete(d), fs(d, a, !F) && !(await We.exists(i))) {
                this.onWatchedPathDeleted(o);
                return;
              }
              if (r.token.isCancellationRequested) return;
              const C = Ae?.active ? performance.now() : void 0,
                b = await this.existsChildStrictCase(te(i, d));
              if (C !== void 0 && Ae?.onProbeCompleted(performance.now() - C), r.token.isCancellationRequested) return;
              let k;
              b ? h.has(d) ? k = 0 : (k = 1, h.add(d)) : (h.delete(d), k = 2), this.onFileChange({
                resource: U1(o, d),
                type: k,
                cId: this.request.correlationId
              });
            }, Gt.FILE_DELETE_HANDLER_DELAY);
            u.set(d, G(() => clearTimeout(_)));
          } else {
            let _;
            h.has(d) ? _ = 0 : (_ = 1, h.add(d)), this.onFileChange({
              resource: U1(o, d),
              type: _,
              cId: this.request.correlationId
            });
          }
        } else if (c === "rename" || !fs(d, a, !F)) {
          const _ = setTimeout(async () => {
            const C = await We.exists(i);
            r.token.isCancellationRequested || (C ? (this.onFileChange({
              resource: o,
              type: 0,
              cId: this.request.correlationId
            }, !0), await ts(this.doWatch(!1), n)) : this.onWatchedPathDeleted(o));
          }, Gt.FILE_DELETE_HANDLER_DELAY);
          n.clear(), n.add(G(() => clearTimeout(_)));
        } else this.onFileChange({
          resource: o,
          type: 0,
          cId: this.request.correlationId
        }, !0);
      });
    } catch (o) {
      if (r.token.isCancellationRequested) return;
      this.error(`Failed to watch ${i} for changes using fs.watch() (${o.toString()})`), this.notifyWatchFailed();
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
  onFileChange(t, s = !1) {
    this.cts.token.isCancellationRequested || (this.verboseLogging && this.traceWithCorrelation(`${t.type === 1 ? "[ADDED]" : t.type === 2 ? "[DELETED]" : "[CHANGED]"} ${t.resource.fsPath}`), !s && this.excludes.some(i => i(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (excluded) ${t.resource.fsPath}`) : !s && this.includes && this.includes.length > 0 && !this.includes.some(i => i(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (not included) ${t.resource.fsPath}`) : this.fileChangesAggregator.work(t));
  }
  handleFileChanges(t) {
    const s = Ae?.active ? performance.now() : void 0,
      i = Ai(t),
      r = s !== void 0 ? performance.now() : 0,
      n = [];
    for (const l of i) {
      if (Li(l, this.filter)) {
        this.verboseLogging && this.traceWithCorrelation(` >> ignored (filtered) ${l.resource.fsPath}`);
        continue;
      }
      n.push(l);
    }
    if (n.length === 0) {
      s !== void 0 && this.reportFlush({
        flushStart: s,
        coalesceDone: r,
        emitStart: 0,
        fileChanges: t,
        filteredEvents: n,
        emitted: !1
      });
      return;
    }
    if (this.verboseLogging) for (const l of n) this.traceWithCorrelation(` >> normalized ${l.type === 1 ? "[ADDED]" : l.type === 2 ? "[DELETED]" : "[CHANGED]"} ${l.resource.fsPath}`);
    const o = s !== void 0 ? performance.now() : 0,
      a = this.throttledFileChangesEmitter.work(n);
    s !== void 0 && this.reportFlush({
      flushStart: s,
      coalesceDone: r,
      emitStart: o,
      fileChanges: t,
      filteredEvents: n,
      emitted: a
    }), a ? this.throttledFileChangesEmitter.pending > 0 && this.trace(`started throttling events due to large amount of file change events at once (pending: ${this.throttledFileChangesEmitter.pending}, most recent change: ${n[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`) : this.warn(`started ignoring events due to too many file change events at once (incoming: ${n.length}, most recent change: ${n[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`);
  }
  reportFlush(t) {
    const s = performance.now();
    Ae?.onFlush({
      flushMs: s - t.flushStart,
      coalesceMs: t.coalesceDone - t.flushStart,
      emitMs: t.emitStart ? s - t.emitStart : 0,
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
    if (F) return We.exists(t);
    try {
      const s = Rt(t);
      return (await We.readdir(ls(t))).some(r => r === s);
    } catch (s) {
      return this.trace(s), !1;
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
Ws.FILE_DELETE_HANDLER_DELAY = 100, Ws.FILE_CHANGES_HANDLER_DELAY = 75;
var Ya = Ws,
  Xa = class extends Wi {
    constructor(e) {
      super(), this.recursiveWatcher = e, this.onDidError = x.None, this._watchers = new Map(), this.worker = this._register(new Ce()), this._register(Ja(() => this._watchers.size));
    }
    get watchers() {
      return this._watchers.values();
    }
    async doWatch(e) {
      e = this.removeDuplicateRequests(e);
      const t = [],
        s = new Set(Array.from(this.watchers));
      for (const i of e) {
        const r = this._watchers.get(this.requestToWatcherKey(i));
        r && Mt(r.request.excludes, i.excludes) && Mt(r.request.includes, i.includes) ? s.delete(r) : t.push(i);
      }
      t.length && this.trace(`Request to start watching: ${t.map(i => this.requestToString(i)).join(",")}`), s.size && this.trace(`Request to stop watching: ${Array.from(s).map(i => this.requestToString(i.request)).join(",")}`), this.worker.clear();
      for (const i of s) this.stopWatching(i);
      this.createWatchWorker().work(t);
    }
    createWatchWorker() {
      return this.worker.value = new ws({
        maxWorkChunkSize: 100,
        throttleDelay: 100,
        maxBufferedWork: Number.MAX_VALUE
      }, e => {
        for (const t of e) this.startWatching(t);
      }), this.worker.value;
    }
    requestToWatcherKey(e) {
      return typeof e.correlationId == "number" ? e.correlationId : this.pathToWatcherKey(e.path);
    }
    pathToWatcherKey(e) {
      return F ? e : e.toLowerCase();
    }
    startWatching(e) {
      const t = new Ya(e, this.recursiveWatcher, i => this._onDidChangeFile.fire(i), () => this._onDidWatchFail.fire(e), i => this._onDidLogMessage.fire(i), this.verboseLogging),
        s = {
          request: e,
          instance: t
        };
      this._watchers.set(this.requestToWatcherKey(e), s), Ae?.onWatcherStart();
    }
    async stop() {
      await super.stop();
      for (const e of this.watchers) this.stopWatching(e);
    }
    stopWatching(e) {
      this.trace("stopping file watcher", e), this._watchers.delete(this.requestToWatcherKey(e.request)), e.instance.dispose(), Ae?.onWatcherStop();
    }
    removeDuplicateRequests(e) {
      const t = new Map();
      for (const s of e) {
        let i = t.get(s.correlationId);
        i || (i = new Map(), t.set(s.correlationId, i));
        const r = this.pathToWatcherKey(s.path);
        i.has(r) && this.trace(`ignoring a request for watching who's path is already watched: ${this.requestToString(s)}`), i.set(r, s);
      }
      return Array.from(t.values()).map(s => Array.from(s.values())).flat();
    }
    async setVerboseLogging(e) {
      super.setVerboseLogging(e);
      for (const t of this.watchers) t.instance.setVerboseLogging(e);
    }
    trace(e, t) {
      this.verboseLogging && this._onDidLogMessage.fire({
        type: "trace",
        message: this.toMessage(e, t)
      });
    }
    warn(e) {
      this._onDidLogMessage.fire({
        type: "warn",
        message: this.toMessage(e)
      });
    }
    toMessage(e, t) {
      return t ? `[File Watcher (node.js)] ${e} (${this.requestToString(t.request)})` : `[File Watcher (node.js)] ${e}`;
    }
  };
function Za(e, t, s, i) {
  const r = [],
    n = zt(e.filter(p => Ot(p))),
    o = n.filter(p => s.isSuspended(p) === !1),
    a = n.filter(p => s.isSuspended(p) === "polling"),
    l = n.filter(p => s.isSuspended(p) === !0),
    h = Fi(n, s),
    u = Oi(s),
    c = zt(e.filter(p => !Ot(p))),
    f = c.filter(p => i.isSuspended(p) === !1),
    d = c.filter(p => i.isSuspended(p) === "polling"),
    _ = c.filter(p => i.isSuspended(p) === !0),
    C = Fi(c, i),
    b = Ui(i);
  r.push("[Summary]"), r.push(`- Recursive Requests:     total: ${n.length}, suspended: ${h.suspended}, polling: ${h.polling}, failed: ${t}`), r.push(`- Non-Recursive Requests: total: ${c.length}, suspended: ${C.suspended}, polling: ${C.polling}`), r.push(`- Recursive Watchers:     total: ${Array.from(s.watchers).length}, active: ${u.active}, failed: ${u.failed}, stopped: ${u.stopped}`), r.push(`- Non-Recursive Watchers: total: ${Array.from(i.watchers).length}, active: ${b.active}, failed: ${b.failed}, reusing: ${b.reusing}`), r.push(`- I/O Handles Impact:     total: ${h.polling + C.polling + u.active + b.active}`), r.push(`
[Recursive Requests (${n.length}, suspended: ${h.suspended}, polling: ${h.polling})]:`);
  const k = [];
  for (const p of [o, a, l].flat()) zi(k, p, s);
  r.push(...Bt(k));
  const z = [];
  e2(z, s), r.push(...Bt(z)), r.push(`
[Non-Recursive Requests (${c.length}, suspended: ${C.suspended}, polling: ${C.polling})]:`);
  const M = [];
  for (const p of [f, d, _].flat()) zi(M, p, i);
  r.push(...Bt(M));
  const $e = [];
  return t2($e, i), r.push(...Bt($e)), `

[File Watcher] request stats:

${r.join(`
`)}

`;
}
function Bt(e) {
  let t = 0;
  for (const s of e) t = Math.max(t, s.split("	")[0].length);
  for (let s = 0; s < e.length; s++) {
    const r = e[s].split("	");
    if (r.length === 2) {
      const n = " ".repeat(t - r[0].length);
      e[s] = `${r[0]}${n}	${r[1]}`;
    }
  }
  return e;
}
function Fi(e, t) {
  let s = 0,
    i = 0;
  for (const r of e) {
    const n = t.isSuspended(r);
    n !== !1 && (i++, n === "polling" && s++);
  }
  return {
    suspended: i,
    polling: s
  };
}
function Oi(e) {
  let t = 0,
    s = 0,
    i = 0;
  for (const r of e.watchers) !r.failed && !r.stopped && t++, r.failed && s++, r.stopped && i++;
  return {
    active: t,
    failed: s,
    stopped: i
  };
}
function Ui(e) {
  let t = 0,
    s = 0,
    i = 0;
  for (const r of e.watchers) !r.instance.failed && !r.instance.isReusingRecursiveWatcher && t++, r.instance.failed && s++, r.instance.isReusingRecursiveWatcher && i++;
  return {
    active: t,
    failed: s,
    reusing: i
  };
}
function zt(e) {
  return e.sort((t, s) => {
    const i = Bi(t) ? t.path : t.request.path,
      r = Bi(s) ? s.path : s.request.path,
      n = Math.min(i.length, r.length);
    for (let o = 0; o < n; o++) if (i[o] !== r[o]) return i[o] < r[o] ? -1 : 1;
    return i.length - r.length;
  }), e;
}
function Bi(e) {
  return typeof e?.path == "string";
}
function zi(e, t, s) {
  const i = [],
    r = s.isSuspended(t);
  r !== !1 && (r === "polling" ? i.push("[SUSPENDED <polling>]") : i.push("[SUSPENDED <non-polling>]")), e.push(` ${t.path}	${i.length > 0 ? i.join(" ") + " " : ""}(${xs(t)})`);
}
function xs(e) {
  return `excludes: ${e.excludes.length > 0 ? e.excludes : "<none>"}, includes: ${e.includes && e.includes.length > 0 ? JSON.stringify(e.includes) : "<all>"}, filter: ${Di(e.filter)}, correlationId: ${typeof e.correlationId == "number" ? e.correlationId : "<none>"}`;
}
function e2(e, t) {
  const s = zt(Array.from(t.watchers)),
    {
      active: i,
      failed: r,
      stopped: n
    } = Oi(t);
  e.push(`
[Recursive Watchers (${s.length}, active: ${i}, failed: ${r}, stopped: ${n})]:`);
  for (const o of s) {
    const a = [];
    o.failed && a.push("[FAILED]"), o.stopped && a.push("[STOPPED]"), o.subscriptionsCount > 0 && a.push(`[SUBSCRIBED:${o.subscriptionsCount}]`), o.restarts > 0 && a.push(`[RESTARTED:${o.restarts}]`), e.push(` ${o.request.path}	${a.length > 0 ? a.join(" ") + " " : ""}(${xs(o.request)})`);
  }
}
function t2(e, t) {
  const s = zt(Array.from(t.watchers)),
    i = s.filter(h => !h.instance.failed && !h.instance.isReusingRecursiveWatcher),
    r = s.filter(h => h.instance.failed),
    n = s.filter(h => h.instance.isReusingRecursiveWatcher),
    {
      active: o,
      failed: a,
      reusing: l
    } = Ui(t);
  e.push(`
[Non-Recursive Watchers (${s.length}, active: ${o}, failed: ${a}, reusing: ${l})]:`);
  for (const h of [i, r, n].flat()) {
    const u = [];
    h.instance.failed && u.push("[FAILED]"), h.instance.isReusingRecursiveWatcher && u.push("[REUSING]"), e.push(` ${h.request.path}	${u.length > 0 ? u.join(" ") + " " : ""}(${xs(h.request)})`);
  }
}
var s2 = class extends ee {
    constructor() {
      super(), this.recursiveWatcher = this._register(new Ga()), this.nonRecursiveWatcher = this._register(new Xa(this.recursiveWatcher)), this.onDidChangeFile = x.any(this.recursiveWatcher.onDidChangeFile, this.nonRecursiveWatcher.onDidChangeFile), this.onDidError = x.any(this.recursiveWatcher.onDidError, this.nonRecursiveWatcher.onDidError), this._onDidLogMessage = this._register(new W()), this.onDidLogMessage = x.any(this._onDidLogMessage.event, this.recursiveWatcher.onDidLogMessage, this.nonRecursiveWatcher.onDidLogMessage), this.requests = [], this.failedRecursiveRequests = 0, this._register(this.recursiveWatcher.onDidError(e => {
        e.request && this.failedRecursiveRequests++;
      }));
    }
    async watch(e) {
      this.requests = e, this.failedRecursiveRequests = 0;
      let t;
      try {
        await this.recursiveWatcher.watch(e.filter(s => Ot(s)));
      } catch (s) {
        t = s;
      }
      try {
        await this.nonRecursiveWatcher.watch(e.filter(s => !Ot(s)));
      } catch (s) {
        t || (t = s);
      }
      if (t) throw t;
    }
    async setVerboseLogging(e) {
      e && this.requests.length > 0 && this._onDidLogMessage.fire({
        type: "trace",
        message: Za(this.requests, this.failedRecursiveRequests, this.recursiveWatcher, this.nonRecursiveWatcher)
      }), await It.settled([this.recursiveWatcher.setVerboseLogging(e), this.nonRecursiveWatcher.setVerboseLogging(e)]);
    }
    async stop() {
      await It.settled([this.recursiveWatcher.stop(), this.nonRecursiveWatcher.stop()]);
    }
  },
  $s;
ci(process) ? $s = new oa() : $s = new ra("watcher");
var i2 = new s2();
$s.registerChannel("watcher", Es.fromService(i2, new V()));