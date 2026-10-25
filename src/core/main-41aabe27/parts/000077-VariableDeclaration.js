var uy,
  zj,
  YKe = g({
    "nodejsWatcherLib.js"() {
      "use strict";

      p(), le(), Nt(), Er(), j(), NT(), be(), oe(), Ft(), Se(), OA(), fn(), su(), rc(), qM(), uy = class nR extends Y {
        constructor(t, n, r, s, i, a) {
          super(), this.request = t, this.recursiveWatcher = n, this.onDidFilesChange = r, this.onDidWatchFail = s, this.onLogMessage = i, this.verboseLogging = a, this.throttledFileChangesEmitter = this._register(new E0({
            maxWorkChunkSize: 100,
            throttleDelay: 200,
            maxBufferedWork: 1e4
          }, o => this.onDidFilesChange(o))), this.fileChangesAggregator = this._register(new j3(o => this.handleFileChanges(o), nR.FILE_CHANGES_HANDLER_DELAY)), this.watchedKind = "file", this.inDeletedPathFlush = !1, this.cts = new pr(), this.realPath = new Mi(async () => {
            let o = this.request.path;
            try {
              o = await PS(this.request.path), this.request.path !== o && this.trace(`correcting a path to watch that seems to be a symbolic link (original: ${this.request.path}, real: ${o})`);
            } catch {}
            return o;
          }), this._isReusingRecursiveWatcher = !1, this.didFail = !1, this.excludes = Uj(this.request.path, this.request.excludes), this.includes = this.request.includes ? Uj(this.request.path, this.request.includes) : void 0, this.filter = Oj(this.request) ? this.request.filter : void 0, this.ready = this.watch();
        }
        get isReusingRecursiveWatcher() {
          return this._isReusingRecursiveWatcher;
        }
        get failed() {
          return this.didFail;
        }
        async watch() {
          try {
            const t = await zKe.stat(this.request.path);
            if (this.cts.token.isCancellationRequested) return;
            await OR(this.doWatch(t.isDirectory()), this._store);
          } catch (t) {
            t.code !== "ENOENT" ? this.error(t) : this.trace(`ignoring a path for watching who's stat info failed to resolve: ${this.request.path} (error: ${t})`), this.notifyWatchFailed();
          }
        }
        notifyWatchFailed() {
          this.didFail = !0, this.onDidWatchFail?.();
        }
        async doWatch(t) {
          const n = new Te();
          return this.doWatchWithExistingWatcher(t, n) ? (this.trace(`reusing an existing recursive watcher for ${this.request.path}`), this._isReusingRecursiveWatcher = !0) : (this._isReusingRecursiveWatcher = !1, await this.doWatchWithNodeJS(t, n)), n;
        }
        doWatchWithExistingWatcher(t, n) {
          if (t) return !1;
          const r = F.file(this.request.path),
            s = this.recursiveWatcher?.subscribe(this.request.path, async (i, a) => {
              n.isDisposed || (i ? await OR(this.doWatch(t), n) : a && (typeof a.cId == "number" || typeof this.request.correlationId == "number") && this.onFileChange({
                resource: r,
                type: a.type,
                cId: this.request.correlationId
              }, !0));
            });
          return s ? (n.add(s), !0) : !1;
        }
        async doWatchWithNodeJS(t, n) {
          const r = await this.realPath.value;
          if (this.cts.token.isCancellationRequested) return;
          if (q && Di(r, "/Volumes/", !0)) {
            this.error(`Refusing to watch ${r} for changes using fs.watch() for possibly being a network share where watching is unreliable and unstable.`);
            return;
          }
          const s = new pr(this.cts.token);
          n.add(ge(() => s.dispose(!0)));
          const i = new Te();
          n.add(i);
          try {
            const a = F.file(this.request.path),
              o = kt(r),
              l = KKe(r);
            i.add(ge(() => {
              l.removeAllListeners(), l.close();
            })), this.trace(`Started watching: '${r}'`);
            const d = new Set();
            if (this.watchedKind = t ? "folder" : "file", t) try {
              for (const m of await ae.readdir(r)) d.add(m);
            } catch (m) {
              this.error(m);
            }
            if (this.folderChildren = d, s.token.isCancellationRequested) return;
            const u = new Map();
            i.add(ge(() => {
              for (const [, m] of u) m.dispose();
              u.clear();
            })), l.on("error", (m, f) => {
              s.token.isCancellationRequested || (this.error(`Failed to watch ${r} for changes using fs.watch() (${m}, ${f})`), this.notifyWatchFailed());
            }), l.on("change", (m, f) => {
              if (s.token.isCancellationRequested) return;
              Ia?.onRawEvent(), this.verboseLogging && this.traceWithCorrelation(`[raw] ["${m}"] ${f}`);
              let v = "";
              if (f && (v = f.toString(), q && (v = rd(v))), !(!v || m !== "change" && m !== "rename")) if (t) {
                if (m === "rename") {
                  u.get(v)?.dispose(), Ia?.onProbeScheduled();
                  const T = setTimeout(async () => {
                    if (u.delete(v), gp(v, o, !Be) && !(await ae.exists(r))) {
                      this.onWatchedPathDeleted(a);
                      return;
                    }
                    if (s.token.isCancellationRequested) return;
                    const S = Ia?.active ? performance.now() : void 0,
                      k = await this.existsChildStrictCase(L(r, v));
                    if (S !== void 0 && Ia?.onProbeCompleted(performance.now() - S), s.token.isCancellationRequested) return;
                    let y;
                    k ? d.has(v) ? y = 0 : (y = 1, d.add(v)) : (d.delete(v), y = 2), this.onFileChange({
                      resource: De(a, v),
                      type: y,
                      cId: this.request.correlationId
                    });
                  }, nR.FILE_DELETE_HANDLER_DELAY);
                  u.set(v, ge(() => clearTimeout(T)));
                } else {
                  let T;
                  d.has(v) ? T = 0 : (T = 1, d.add(v)), this.onFileChange({
                    resource: De(a, v),
                    type: T,
                    cId: this.request.correlationId
                  });
                }
              } else if (m === "rename" || !gp(v, o, !Be)) {
                const T = setTimeout(async () => {
                  const S = await ae.exists(r);
                  s.token.isCancellationRequested || (S ? (this.onFileChange({
                    resource: a,
                    type: 0,
                    cId: this.request.correlationId
                  }, !0), await OR(this.doWatch(!1), i)) : this.onWatchedPathDeleted(a));
                }, nR.FILE_DELETE_HANDLER_DELAY);
                i.clear(), i.add(ge(() => clearTimeout(T)));
              } else this.onFileChange({
                resource: a,
                type: 0,
                cId: this.request.correlationId
              }, !0);
            });
          } catch (a) {
            if (s.token.isCancellationRequested) return;
            this.error(`Failed to watch ${r} for changes using fs.watch() (${a.toString()})`), this.notifyWatchFailed();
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
        onFileChange(t, n = !1) {
          this.cts.token.isCancellationRequested || (this.verboseLogging && this.traceWithCorrelation(`${t.type === 1 ? "[ADDED]" : t.type === 2 ? "[DELETED]" : "[CHANGED]"} ${t.resource.fsPath}`), !n && this.excludes.some(r => r(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (excluded) ${t.resource.fsPath}`) : !n && this.includes && this.includes.length > 0 && !this.includes.some(r => r(t.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (not included) ${t.resource.fsPath}`) : this.fileChangesAggregator.work(t));
        }
        handleFileChanges(t) {
          const n = Ia?.active ? performance.now() : void 0,
            r = CKe(t),
            s = n !== void 0 ? performance.now() : 0,
            i = [];
          for (const l of r) {
            if (AKe(l, this.filter)) {
              this.verboseLogging && this.traceWithCorrelation(` >> ignored (filtered) ${l.resource.fsPath}`);
              continue;
            }
            i.push(l);
          }
          if (i.length === 0) {
            n !== void 0 && this.reportFlush({
              flushStart: n,
              coalesceDone: s,
              emitStart: 0,
              fileChanges: t,
              filteredEvents: i,
              emitted: !1
            });
            return;
          }
          if (this.verboseLogging) for (const l of i) this.traceWithCorrelation(` >> normalized ${l.type === 1 ? "[ADDED]" : l.type === 2 ? "[DELETED]" : "[CHANGED]"} ${l.resource.fsPath}`);
          const a = n !== void 0 ? performance.now() : 0,
            o = this.throttledFileChangesEmitter.work(i);
          n !== void 0 && this.reportFlush({
            flushStart: n,
            coalesceDone: s,
            emitStart: a,
            fileChanges: t,
            filteredEvents: i,
            emitted: o
          }), o ? this.throttledFileChangesEmitter.pending > 0 && this.trace(`started throttling events due to large amount of file change events at once (pending: ${this.throttledFileChangesEmitter.pending}, most recent change: ${i[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`) : this.warn(`started ignoring events due to too many file change events at once (incoming: ${i.length}, most recent change: ${i[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`);
        }
        reportFlush(t) {
          const n = performance.now();
          Ia?.onFlush({
            flushMs: n - t.flushStart,
            coalesceMs: t.coalesceDone - t.flushStart,
            emitMs: t.emitStart ? n - t.emitStart : 0,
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
          if (Be) return ae.exists(t);
          try {
            const n = kt(t);
            return (await ae.readdir(it(t))).some(s => s === n);
          } catch (n) {
            return this.trace(n), !1;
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
      }, uy.FILE_DELETE_HANDLER_DELAY = 100, uy.FILE_CHANGES_HANDLER_DELAY = 75, zj = uy;
    }
  }),
  Yj,
  JKe = g({
    "nodejsWatcher.js"() {
      "use strict";

      p(), re(), GM(), HKe(), oe(), YKe(), qM(), le(), j(), Yj = class extends Hj {
        constructor(e) {
          super(), this.recursiveWatcher = e, this.onDidError = O.None, this._watchers = new Map(), this.worker = this._register(new Ot()), this._register(qKe(() => this._watchers.size));
        }
        get watchers() {
          return this._watchers.values();
        }
        async doWatch(e) {
          e = this.removeDuplicateRequests(e);
          const t = [],
            n = new Set(Array.from(this.watchers));
          for (const r of e) {
            const s = this._watchers.get(this.requestToWatcherKey(r));
            s && Rj(s.request.excludes, r.excludes) && Rj(s.request.includes, r.includes) ? n.delete(s) : t.push(r);
          }
          t.length && this.trace(`Request to start watching: ${t.map(r => this.requestToString(r)).join(",")}`), n.size && this.trace(`Request to stop watching: ${Array.from(n).map(r => this.requestToString(r.request)).join(",")}`), this.worker.clear();
          for (const r of n) this.stopWatching(r);
          this.createWatchWorker().work(t);
        }
        createWatchWorker() {
          return this.worker.value = new E0({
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
          return Be ? e : e.toLowerCase();
        }
        startWatching(e) {
          const t = new zj(e, this.recursiveWatcher, r => this._onDidChangeFile.fire(r), () => this._onDidWatchFail.fire(e), r => this._onDidLogMessage.fire(r), this.verboseLogging),
            n = {
              request: e,
              instance: t
            };
          this._watchers.set(this.requestToWatcherKey(e), n), Ia?.onWatcherStart();
        }
        async stop() {
          await super.stop();
          for (const e of this.watchers) this.stopWatching(e);
        }
        stopWatching(e) {
          this.trace("stopping file watcher", e), this._watchers.delete(this.requestToWatcherKey(e.request)), e.instance.dispose(), Ia?.onWatcherStop();
        }
        removeDuplicateRequests(e) {
          const t = new Map();
          for (const n of e) {
            let r = t.get(n.correlationId);
            r || (r = new Map(), t.set(n.correlationId, r));
            const s = this.pathToWatcherKey(n.path);
            r.has(s) && this.trace(`ignoring a request for watching who's path is already watched: ${this.requestToString(n)}`), r.set(s, n);
          }
          return Array.from(t.values()).map(n => Array.from(n.values())).flat();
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
    }
  }),
  Jj,
  XKe = g({
    "nodejsClient.js"() {
      "use strict";

      p(), su(), JKe(), Jj = class extends xj {
        constructor(e, t, n) {
          super(e, t, n), this.init();
        }
        createWatcher(e) {
          return e.add(new Yj(void 0));
        }
      };
    }
  });
import { promises as vo } from "fs";