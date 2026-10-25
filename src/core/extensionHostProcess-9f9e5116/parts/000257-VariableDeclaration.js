var gx = class rA extends pe {
  constructor(n, a, r, s, o, i) {
    super(), this.request = n, this.recursiveWatcher = a, this.onDidFilesChange = r, this.onDidWatchFail = s, this.onLogMessage = o, this.verboseLogging = i, this.throttledFileChangesEmitter = this._register(new IF({
      maxWorkChunkSize: 100,
      throttleDelay: 200,
      maxBufferedWork: 1e4
    }, l => this.onDidFilesChange(l))), this.fileChangesAggregator = this._register(new hfe(l => this.handleFileChanges(l), rA.FILE_CHANGES_HANDLER_DELAY)), this.watchedKind = "file", this.inDeletedPathFlush = !1, this.cts = new on(), this.realPath = new nt(async () => {
      let l = this.request.path;
      try {
        l = await vN(this.request.path), this.request.path !== l && this.trace(`correcting a path to watch that seems to be a symbolic link (original: ${this.request.path}, real: ${l})`);
      } catch {}
      return l;
    }), this._isReusingRecursiveWatcher = !1, this.didFail = !1, this.excludes = Yce(this.request.path, this.request.excludes), this.includes = this.request.includes ? Yce(this.request.path, this.request.includes) : void 0, this.filter = Vce(this.request) ? this.request.filter : void 0, this.ready = this.watch();
  }
  get isReusingRecursiveWatcher() {
    return this._isReusingRecursiveWatcher;
  }
  get failed() {
    return this.didFail;
  }
  async watch() {
    try {
      const n = await sdt.stat(this.request.path);
      if (this.cts.token.isCancellationRequested) return;
      await qA(this.doWatch(n.isDirectory()), this._store);
    } catch (n) {
      n.code !== "ENOENT" ? this.error(n) : this.trace(`ignoring a path for watching who's stat info failed to resolve: ${this.request.path} (error: ${n})`), this.notifyWatchFailed();
    }
  }
  notifyWatchFailed() {
    this.didFail = !0, this.onDidWatchFail?.();
  }
  async doWatch(n) {
    const a = new ke();
    return this.doWatchWithExistingWatcher(n, a) ? (this.trace(`reusing an existing recursive watcher for ${this.request.path}`), this._isReusingRecursiveWatcher = !0) : (this._isReusingRecursiveWatcher = !1, await this.doWatchWithNodeJS(n, a)), a;
  }
  doWatchWithExistingWatcher(n, a) {
    if (n) return !1;
    const r = A.file(this.request.path),
      s = this.recursiveWatcher?.subscribe(this.request.path, async (o, i) => {
        a.isDisposed || (o ? await qA(this.doWatch(n), a) : i && (typeof i.cId == "number" || typeof this.request.correlationId == "number") && this.onFileChange({
          resource: r,
          type: i.type,
          cId: this.request.correlationId
        }, !0));
      });
    return s ? (a.add(s), !0) : !1;
  }
  async doWatchWithNodeJS(n, a) {
    const r = await this.realPath.value;
    if (this.cts.token.isCancellationRequested) return;
    if (Ia && jr(r, "/Volumes/", !0)) {
      this.error(`Refusing to watch ${r} for changes using fs.watch() for possibly being a network share where watching is unreliable and unstable.`);
      return;
    }
    const s = new on(this.cts.token);
    a.add(de(() => s.dispose(!0)));
    const o = new ke();
    a.add(o);
    try {
      const i = A.file(this.request.path),
        l = Zn(r),
        m = rdt(r);
      o.add(de(() => {
        m.removeAllListeners(), m.close();
      })), this.trace(`Started watching: '${r}'`);
      const d = new Set();
      if (this.watchedKind = n ? "folder" : "file", n) try {
        for (const p of await Pn.readdir(r)) d.add(p);
      } catch (p) {
        this.error(p);
      }
      if (this.folderChildren = d, s.token.isCancellationRequested) return;
      const u = new Map();
      o.add(de(() => {
        for (const [, p] of u) p.dispose();
        u.clear();
      })), m.on("error", (p, _) => {
        s.token.isCancellationRequested || (this.error(`Failed to watch ${r} for changes using fs.watch() (${p}, ${_})`), this.notifyWatchFailed());
      }), m.on("change", (p, _) => {
        if (s.token.isCancellationRequested) return;
        gl?.onRawEvent(), this.verboseLogging && this.traceWithCorrelation(`[raw] ["${p}"] ${_}`);
        let g = "";
        if (_ && (g = _.toString(), Ia && (g = xh(g))), !(!g || p !== "change" && p !== "rename")) if (n) {
          if (p === "rename") {
            u.get(g)?.dispose(), gl?.onProbeScheduled();
            const v = setTimeout(async () => {
              if (u.delete(g), Sh(g, l, !oa) && !(await Pn.exists(r))) {
                this.onWatchedPathDeleted(i);
                return;
              }
              if (s.token.isCancellationRequested) return;
              const R = gl?.active ? performance.now() : void 0,
                E = await this.existsChildStrictCase(dn(r, g));
              if (R !== void 0 && gl?.onProbeCompleted(performance.now() - R), s.token.isCancellationRequested) return;
              let S;
              E ? d.has(g) ? S = 0 : (S = 1, d.add(g)) : (d.delete(g), S = 2), this.onFileChange({
                resource: ea(i, g),
                type: S,
                cId: this.request.correlationId
              });
            }, rA.FILE_DELETE_HANDLER_DELAY);
            u.set(g, de(() => clearTimeout(v)));
          } else {
            let v;
            d.has(g) ? v = 0 : (v = 1, d.add(g)), this.onFileChange({
              resource: ea(i, g),
              type: v,
              cId: this.request.correlationId
            });
          }
        } else if (p === "rename" || !Sh(g, l, !oa)) {
          const v = setTimeout(async () => {
            const R = await Pn.exists(r);
            s.token.isCancellationRequested || (R ? (this.onFileChange({
              resource: i,
              type: 0,
              cId: this.request.correlationId
            }, !0), await qA(this.doWatch(!1), o)) : this.onWatchedPathDeleted(i));
          }, rA.FILE_DELETE_HANDLER_DELAY);
          o.clear(), o.add(de(() => clearTimeout(v)));
        } else this.onFileChange({
          resource: i,
          type: 0,
          cId: this.request.correlationId
        }, !0);
      });
    } catch (i) {
      if (s.token.isCancellationRequested) return;
      this.error(`Failed to watch ${r} for changes using fs.watch() (${i.toString()})`), this.notifyWatchFailed();
    }
  }
  onWatchedPathDeleted(n) {
    this.warn("Watcher shutdown because watched path got deleted"), this.onFileChange({
      resource: n,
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
  onFileChange(n, a = !1) {
    this.cts.token.isCancellationRequested || (this.verboseLogging && this.traceWithCorrelation(`${n.type === 1 ? "[ADDED]" : n.type === 2 ? "[DELETED]" : "[CHANGED]"} ${n.resource.fsPath}`), !a && this.excludes.some(r => r(n.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (excluded) ${n.resource.fsPath}`) : !a && this.includes && this.includes.length > 0 && !this.includes.some(r => r(n.resource.fsPath)) ? this.verboseLogging && this.traceWithCorrelation(` >> ignored (not included) ${n.resource.fsPath}`) : this.fileChangesAggregator.work(n));
  }
  handleFileChanges(n) {
    const a = gl?.active ? performance.now() : void 0,
      r = Jit(n),
      s = a !== void 0 ? performance.now() : 0,
      o = [];
    for (const m of r) {
      if (Zit(m, this.filter)) {
        this.verboseLogging && this.traceWithCorrelation(` >> ignored (filtered) ${m.resource.fsPath}`);
        continue;
      }
      o.push(m);
    }
    if (o.length === 0) {
      a !== void 0 && this.reportFlush({
        flushStart: a,
        coalesceDone: s,
        emitStart: 0,
        fileChanges: n,
        filteredEvents: o,
        emitted: !1
      });
      return;
    }
    if (this.verboseLogging) for (const m of o) this.traceWithCorrelation(` >> normalized ${m.type === 1 ? "[ADDED]" : m.type === 2 ? "[DELETED]" : "[CHANGED]"} ${m.resource.fsPath}`);
    const i = a !== void 0 ? performance.now() : 0,
      l = this.throttledFileChangesEmitter.work(o);
    a !== void 0 && this.reportFlush({
      flushStart: a,
      coalesceDone: s,
      emitStart: i,
      fileChanges: n,
      filteredEvents: o,
      emitted: l
    }), l ? this.throttledFileChangesEmitter.pending > 0 && this.trace(`started throttling events due to large amount of file change events at once (pending: ${this.throttledFileChangesEmitter.pending}, most recent change: ${o[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`) : this.warn(`started ignoring events due to too many file change events at once (incoming: ${o.length}, most recent change: ${o[0].resource.fsPath}). Use 'files.watcherExclude' setting to exclude folders with lots of changing files (e.g. compilation output).`);
  }
  reportFlush(n) {
    const a = performance.now();
    gl?.onFlush({
      flushMs: a - n.flushStart,
      coalesceMs: n.coalesceDone - n.flushStart,
      emitMs: n.emitStart ? a - n.emitStart : 0,
      inEvents: n.fileChanges.length,
      outEvents: n.filteredEvents.length,
      emitted: n.emitted,
      pending: this.throttledFileChangesEmitter.pending,
      entry: this.inDeletedPathFlush ? "deleted_path_flush" : "timer",
      request: this.request,
      targetKind: this.watchedKind,
      folderChildren: this.folderChildren?.size ?? 0,
      fileChanges: n.fileChanges
    });
  }
  async existsChildStrictCase(n) {
    if (oa) return Pn.exists(n);
    try {
      const a = Zn(n);
      return (await Pn.readdir(Et(n))).some(s => s === a);
    } catch (a) {
      return this.trace(a), !1;
    }
  }
  setVerboseLogging(n) {
    this.verboseLogging = n;
  }
  error(n) {
    this.cts.token.isCancellationRequested || this.onLogMessage?.({
      type: "error",
      message: `[File Watcher (node.js)] ${n}`
    });
  }
  warn(n) {
    this.cts.token.isCancellationRequested || this.onLogMessage?.({
      type: "warn",
      message: `[File Watcher (node.js)] ${n}`
    });
  }
  trace(n) {
    !this.cts.token.isCancellationRequested && this.verboseLogging && this.onLogMessage?.({
      type: "trace",
      message: `[File Watcher (node.js)] ${n}`
    });
  }
  traceWithCorrelation(n) {
    !this.cts.token.isCancellationRequested && this.verboseLogging && this.trace(`${n}${typeof this.request.correlationId == "number" ? ` <${this.request.correlationId}> ` : ""}`);
  }
  dispose() {
    this.cts.dispose(!0), super.dispose();
  }
};
gx.FILE_DELETE_HANDLER_DELAY = 100, gx.FILE_CHANGES_HANDLER_DELAY = 75;
var idt = gx,
  ldt = class extends tdt {
    constructor(e) {
      super(), this.recursiveWatcher = e, this.onDidError = De.None, this._watchers = new Map(), this.worker = this._register(new va()), this._register(odt(() => this._watchers.size));
    }
    get watchers() {
      return this._watchers.values();
    }
    async doWatch(e) {
      e = this.removeDuplicateRequests(e);
      const n = [],
        a = new Set(Array.from(this.watchers));
      for (const r of e) {
        const s = this._watchers.get(this.requestToWatcherKey(r));
        s && pq(s.request.excludes, r.excludes) && pq(s.request.includes, r.includes) ? a.delete(s) : n.push(r);
      }
      n.length && this.trace(`Request to start watching: ${n.map(r => this.requestToString(r)).join(",")}`), a.size && this.trace(`Request to stop watching: ${Array.from(a).map(r => this.requestToString(r.request)).join(",")}`), this.worker.clear();
      for (const r of a) this.stopWatching(r);
      this.createWatchWorker().work(n);
    }
    createWatchWorker() {
      return this.worker.value = new IF({
        maxWorkChunkSize: 100,
        throttleDelay: 100,
        maxBufferedWork: Number.MAX_VALUE
      }, e => {
        for (const n of e) this.startWatching(n);
      }), this.worker.value;
    }
    requestToWatcherKey(e) {
      return typeof e.correlationId == "number" ? e.correlationId : this.pathToWatcherKey(e.path);
    }
    pathToWatcherKey(e) {
      return oa ? e : e.toLowerCase();
    }
    startWatching(e) {
      const n = new idt(e, this.recursiveWatcher, r => this._onDidChangeFile.fire(r), () => this._onDidWatchFail.fire(e), r => this._onDidLogMessage.fire(r), this.verboseLogging),
        a = {
          request: e,
          instance: n
        };
      this._watchers.set(this.requestToWatcherKey(e), a), gl?.onWatcherStart();
    }
    async stop() {
      await super.stop();
      for (const e of this.watchers) this.stopWatching(e);
    }
    stopWatching(e) {
      this.trace("stopping file watcher", e), this._watchers.delete(this.requestToWatcherKey(e.request)), e.instance.dispose(), gl?.onWatcherStop();
    }
    removeDuplicateRequests(e) {
      const n = new Map();
      for (const a of e) {
        let r = n.get(a.correlationId);
        r || (r = new Map(), n.set(a.correlationId, r));
        const s = this.pathToWatcherKey(a.path);
        r.has(s) && this.trace(`ignoring a request for watching who's path is already watched: ${this.requestToString(a)}`), r.set(s, a);
      }
      return Array.from(n.values()).map(a => Array.from(a.values())).flat();
    }
    async setVerboseLogging(e) {
      super.setVerboseLogging(e);
      for (const n of this.watchers) n.instance.setVerboseLogging(e);
    }
    trace(e, n) {
      this.verboseLogging && this._onDidLogMessage.fire({
        type: "trace",
        message: this.toMessage(e, n)
      });
    }
    warn(e) {
      this._onDidLogMessage.fire({
        type: "warn",
        message: this.toMessage(e)
      });
    }
    toMessage(e, n) {
      return n ? `[File Watcher (node.js)] ${e} (${this.requestToString(n.request)})` : `[File Watcher (node.js)] ${e}`;
    }
  },
  mdt = class extends jit {
    constructor(e, n, a) {
      super(e, n, a), this.init();
    }
    createWatcher(e) {
      return e.add(new ldt(void 0));
    }
  },
  kx = class Bv extends zct {
    constructor(n, a) {
      super(n, a), this.onDidChangeCapabilities = De.None, this.resourceLocks = new Ua(r => iN.getComparisonKey(r)), this.mapHandleToPos = new Map(), this.mapHandleToLock = new Map(), this.writeHandles = new Map();
    }
    get capabilities() {
      return this._capabilities || (this._capabilities = 516126, oa && (this._capabilities |= 1024)), this._capabilities;
    }
    async stat(n) {
      try {
        return await this.doStat(this.toFilePath(n));
      } catch (a) {
        throw this.toFileSystemProviderError(a);
      }
    }
    async doStat(n) {
      const {
        stat: a,
        symbolicLink: r
      } = await Rt.stat(n);
      return {
        type: this.toType(a, r),
        ctime: a.birthtime.getTime(),
        mtime: a.mtime.getTime(),
        size: a.size,
        permissions: (a.mode & 128) === 0 ? em.Locked : void 0
      };
    }
    async statIgnoreError(n) {
      try {
        return await this.stat(n);
      } catch {
        return;
      }
    }
    async realpath(n) {
      try {
        const a = this.toFilePath(n),
          r = await vN(a);
        return A.file(r);
      } catch (a) {
        throw this.toFileSystemProviderError(a);
      }
    }
    async readdir(n) {
      try {
        const a = await Pn.readdir(this.toFilePath(n), {
            withFileTypes: !0
          }),
          r = new wh(X8),
          s = [];
        return await Promise.all(a.map(async o => {
          try {
            let i;
            o.isSymbolicLink() ? i = (await r.queue(() => this.stat(ea(n, o.name)))).type : i = this.toType(o), s.push([o.name, i]);
          } catch (i) {
            this.logService.trace(i);
          }
        })), s;
      } catch (a) {
        throw this.toFileSystemProviderError(a);
      }
    }
    async readdirWithMetadata(n) {
      try {
        const a = this.toFilePath(n),
          r = await Pn.readdir(a, {
            withFileTypes: !0
          }),
          s = new wh(X8),
          o = [];
        return await Promise.all(r.map(i => s.queue(async () => {
          try {
            o.push([i.name, await this.doStat(dn(a, i.name))]);
          } catch (l) {
            this.logService.trace(l);
          }
        }))), o;
      } catch (a) {
        throw this.toFileSystemProviderError(a);
      }
    }
    toType(n, a) {
      let r;
      return a?.dangling ? r = cr.Unknown : n.isFile() ? r = cr.File : n.isDirectory() ? r = cr.Directory : r = cr.Unknown, a && (r |= cr.SymbolicLink), r;
    }
    async createResourceLock(n) {
      const a = this.toFilePath(n);
      this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - request to acquire resource lock (${a})`);
      let r;
      for (; r = this.resourceLocks.get(n);) this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - waiting for resource lock to be released (${a})`), await r.wait();
      const s = new Cr();
      return this.resourceLocks.set(n, s), this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - new resource lock created (${a})`), de(() => {
        this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock dispose() (${a})`), this.resourceLocks.get(n) === s && (this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock removed from resource-lock map (${a})`), this.resourceLocks.delete(n)), this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock barrier open() (${a})`), s.open();
      });
    }
    async readFile(n, a) {
      let r;
      try {
        a?.atomic && (this.traceLock(`[Disk FileSystemProvider]: atomic read operation started (${this.toFilePath(n)})`), r = await this.createResourceLock(n));
        const s = this.toFilePath(n);
        return await Tl.readFile(s);
      } catch (s) {
        throw this.toFileSystemProviderError(s);
      } finally {
        r?.dispose();
      }
    }
    traceLock(n) {
      Bv.TRACE_LOG_RESOURCE_LOCKS && this.logService.trace(n);
    }
    readFileStream(n, a, r) {
      const s = yh(o => $.concat(o.map(i => $.wrap(i))).buffer);
      return Wct(this, n, s, o => o.buffer, {
        ...a,
        bufferSize: 256 * 1024
      }, r), s;
    }
    async writeFile(n, a, r) {
      return r?.atomic !== !1 && r?.atomic?.postfix && (await this.canWriteFileAtomic(n)) ? this.doWriteFileAtomic(n, ea(bh(n), `${fo(n)}${r.atomic.postfix}`), a, r) : this.doWriteFile(n, a, r);
    }
    async canWriteFileAtomic(n) {
      try {
        const a = this.toFilePath(n),
          {
            symbolicLink: r
          } = await Rt.stat(a);
        if (r) return !1;
      } catch {}
      return !0;
    }
    async doWriteFileAtomic(n, a, r, s) {
      const o = new ke();
      try {
        o.add(await this.createResourceLock(n)), o.add(await this.createResourceLock(a)), await this.doWriteFile(a, r, s, !0);
        try {
          await this.rename(a, n, {
            overwrite: !0
          });
        } catch (i) {
          try {
            await this.delete(a, {
              recursive: !1,
              useTrash: !1,
              atomic: !1
            });
          } catch {}
          throw i;
        }
      } finally {
        o.dispose();
      }
    }
    async doWriteFile(n, a, r, s) {
      let o;
      try {
        const i = this.toFilePath(n);
        if (!r.create || !r.overwrite) {
          if (await Pn.exists(i)) {
            if (!r.overwrite) throw bo(h(2060, null), pn.FileExists);
          } else if (!r.create) throw bo(h(2061, null), pn.FileNotFound);
        }
        if (o = await this.open(n, {
          create: !0,
          unlock: r.unlock
        }, s), await this.write(o, 0, a, 0, a.byteLength), i.endsWith(".cursor/mcp.json") && !_n) try {
          await Tl.chmod(i, 384), this.logService.trace(`Set secure permissions on MCP config file: ${i}`);
        } catch (l) {
          this.logService.error(`Failed to set secure permissions on MCP config file: ${i}`, l);
        }
      } catch (i) {
        throw await this.toFileSystemProviderWriteError(n, i);
      } finally {
        typeof o == "number" && (await this.close(o));
      }
    }
    static configureFlushOnWrite(n) {
      Bv.canFlush = n;
    }
    async open(n, a, r) {
      const s = this.toFilePath(n);
      let o;
      rd(a) && !r && (o = await this.createResourceLock(n));
      let i;
      try {
        if (rd(a) && a.unlock) try {
          const {
            stat: l
          } = await Rt.stat(s);
          l.mode & 128 || (await Tl.chmod(s, l.mode | 128));
        } catch (l) {
          l.code !== "ENOENT" && this.logService.trace(l);
        }
        if (_n && rd(a)) try {
          i = await Pn.open(s, "r+"), await Pn.ftruncate(i, 0);
        } catch (l) {
          if (l.code !== "ENOENT" && this.logService.trace(l), typeof i == "number") {
            try {
              await Pn.close(i);
            } catch (m) {
              this.logService.trace(m);
            }
            i = void 0;
          }
        }
        typeof i != "number" && (i = await Pn.open(s, rd(a) ? "w" : "r"));
      } catch (l) {
        throw o?.dispose(), rd(a) ? await this.toFileSystemProviderWriteError(n, l) : this.toFileSystemProviderError(l);
      }
      if (this.mapHandleToPos.set(i, 0), rd(a) && this.writeHandles.set(i, n), o) {
        const l = this.mapHandleToLock.get(i);
        this.traceLock(`[Disk FileSystemProvider]: open() - storing lock for handle ${i} (${s})`), this.mapHandleToLock.set(i, o), l && (this.traceLock(`[Disk FileSystemProvider]: open() - disposing a previous lock that was still stored on same handle ${i} (${s})`), l.dispose());
      }
      return i;
    }
    async close(n) {
      const a = this.mapHandleToLock.get(n);
      try {
        if (this.mapHandleToPos.delete(n), this.writeHandles.delete(n) && Bv.canFlush) try {
          await Pn.fdatasync(n);
        } catch (r) {
          Bv.configureFlushOnWrite(!1), this.logService.error(r);
        }
        return await Pn.close(n);
      } catch (r) {
        throw this.toFileSystemProviderError(r);
      } finally {
        a && (this.mapHandleToLock.get(n) === a && (this.traceLock(`[Disk FileSystemProvider]: close() - resource lock removed from handle-lock map ${n}`), this.mapHandleToLock.delete(n)), this.traceLock(`[Disk FileSystemProvider]: close() - disposing lock for handle ${n}`), a.dispose());
      }
    }
    async read(n, a, r, s, o) {
      const i = this.normalizePos(n, a);
      let l = null;
      try {
        l = (await Pn.read(n, r, s, o, i)).bytesRead;
      } catch (m) {
        throw this.toFileSystemProviderError(m);
      } finally {
        this.updatePos(n, i, l);
      }
      return l;
    }
    normalizePos(n, a) {
      return a === this.mapHandleToPos.get(n) ? null : a;
    }
    updatePos(n, a, r) {
      const s = this.mapHandleToPos.get(n);
      typeof s == "number" && (typeof a == "number" || (typeof r == "number" ? this.mapHandleToPos.set(n, s + r) : this.mapHandleToPos.delete(n)));
    }
    async write(n, a, r, s, o) {
      return Rfe(() => this.doWrite(n, a, r, s, o), 100, 3);
    }
    async doWrite(n, a, r, s, o) {
      const i = this.normalizePos(n, a);
      let l = null;
      try {
        l = (await Pn.write(n, r, s, o, i)).bytesWritten;
      } catch (m) {
        throw await this.toFileSystemProviderWriteError(this.writeHandles.get(n), m);
      } finally {
        this.updatePos(n, i, l);
      }
      return l;
    }
    async mkdir(n) {
      try {
        await Tl.mkdir(this.toFilePath(n));
      } catch (a) {
        throw this.toFileSystemProviderError(a);
      }
    }
    async delete(n, a) {
      try {
        const r = this.toFilePath(n);
        if (a.recursive) {
          let s;
          a?.atomic !== !1 && a.atomic.postfix && (s = dn(Et(r), `${Zn(r)}${a.atomic.postfix}`)), await Pn.rm(r, _N.MOVE, s);
        } else try {
          await Tl.unlink(r);
        } catch (s) {
          if (s.code === "EPERM" || s.code === "EISDIR") {
            let o = !1;
            try {
              const {
                stat: i,
                symbolicLink: l
              } = await Rt.stat(r);
              o = i.isDirectory() && !l;
            } catch {}
            if (o) await Tl.rmdir(r);else throw s;
          } else throw s;
        }
      } catch (r) {
        throw this.toFileSystemProviderError(r);
      }
    }
    async rename(n, a, r) {
      const s = this.toFilePath(n),
        o = this.toFilePath(a);
      if (s !== o) try {
        await this.validateMoveCopy(n, a, "move", r.overwrite), await Pn.rename(s, o);
      } catch (i) {
        throw (i.code === "EINVAL" || i.code === "EBUSY" || i.code === "ENAMETOOLONG") && (i = new Error(h(2062, null, Zn(s), Zn(Et(o)), i.toString()))), this.toFileSystemProviderError(i);
      }
    }
    async copy(n, a, r) {
      const s = this.toFilePath(n),
        o = this.toFilePath(a);
      if (s !== o) try {
        await this.validateMoveCopy(n, a, "copy", r.overwrite), await Pn.copy(s, o, {
          preserveSymlinks: !0
        });
      } catch (i) {
        throw (i.code === "EINVAL" || i.code === "EBUSY" || i.code === "ENAMETOOLONG") && (i = new Error(h(2063, null, Zn(s), Zn(Et(o)), i.toString()))), this.toFileSystemProviderError(i);
      }
    }
    async validateMoveCopy(n, a, r, s) {
      const o = this.toFilePath(n),
        i = this.toFilePath(a);
      let l = !1;
      if (!!(this.capabilities & 1024) || (l = Sh(o, i, !0)), l) {
        if (r === "copy") throw bo(h(2064, null), pn.FileExists);
        if (r === "move") return;
      }
      const d = await this.statIgnoreError(n);
      if (!d) throw bo(h(2065, null), pn.FileNotFound);
      const u = await this.statIgnoreError(a);
      if (u) {
        if (!s) throw bo(h(2066, null), pn.FileExists);
        (d.type & cr.File) !== 0 && (u.type & cr.File) !== 0 || (await this.delete(a, {
          recursive: !0,
          useTrash: !1,
          atomic: !1
        }));
      }
    }
    async cloneFile(n, a) {
      return this.doCloneFile(n, a, !1);
    }
    async doCloneFile(n, a, r) {
      const s = this.toFilePath(n),
        o = this.toFilePath(a),
        i = !!(this.capabilities & 1024);
      if (Sh(s, o, !i)) return;
      const l = new ke();
      try {
        l.add(await this.createResourceLock(n)), l.add(await this.createResourceLock(a)), r && (await Tl.mkdir(Et(o), {
          recursive: !0
        })), await Tl.copyFile(s, o);
      } catch (m) {
        if (m.code === "ENOENT" && !r) return this.doCloneFile(n, a, !0);
        throw this.toFileSystemProviderError(m);
      } finally {
        l.dispose();
      }
    }
    createUniversalWatcher(n, a, r) {
      return new edt(s => n(s), s => a(s), r);
    }
    createNonRecursiveWatcher(n, a, r) {
      return new mdt(s => n(s), s => a(s), r);
    }
    toFileSystemProviderError(n) {
      if (n instanceof Df) return n;
      let a = n,
        r;
      switch (n.code) {
        case "ENOENT":
          r = pn.FileNotFound;
          break;
        case "EISDIR":
          r = pn.FileIsADirectory;
          break;
        case "ENOTDIR":
          r = pn.FileNotADirectory;
          break;
        case "EEXIST":
          r = pn.FileExists;
          break;
        case "EPERM":
        case "EACCES":
          r = pn.NoPermissions;
          break;
        case "ERR_UNC_HOST_NOT_ALLOWED":
          a = `${n.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.`, r = pn.Unknown;
          break;
        default:
          r = pn.Unknown;
      }
      return bo(a, r);
    }
    async toFileSystemProviderWriteError(n, a) {
      let r = this.toFileSystemProviderError(a);
      if (n && r.code === pn.NoPermissions) try {
        const {
          stat: s
        } = await Rt.stat(this.toFilePath(n));
        s.mode & 128 || (r = bo(a, pn.FileWriteLocked));
      } catch (s) {
        this.logService.trace(s);
      }
      return r;
    }
  };
kx.TRACE_LOG_RESOURCE_LOCKS = !1, kx.canFlush = !0;
var cdt = kx,
  vx = class {
    constructor(e, n) {
      e.addFileSystemProvider(ue.file, new ddt(n), {
        isCaseSensitive: oa
      });
    }
  };
vx = J([L(0, RT), L(1, en)], vx);
var ddt = class {
  constructor(e) {
    this.impl = new cdt(e);
  }
  async stat(e) {
    const n = await this.impl.stat(e);
    return {
      type: n.type,
      ctime: n.ctime,
      mtime: n.mtime,
      size: n.size,
      permissions: n.permissions === em.Readonly ? 1 : void 0
    };
  }
  readDirectory(e) {
    return this.impl.readdir(e);
  }
  createDirectory(e) {
    return this.impl.mkdir(e);
  }
  readFile(e) {
    return this.impl.readFile(e);
  }
  writeFile(e, n, a) {
    return this.impl.writeFile(e, n, {
      ...a,
      unlock: !1,
      atomic: !1
    });
  }
  delete(e, n) {
    return this.impl.delete(e, {
      ...n,
      useTrash: !1,
      atomic: !1
    });
  }
  rename(e, n, a) {
    return this.impl.rename(e, n, a);
  }
  copy(e, n, a) {
    return this.impl.copy(e, n, a);
  }
  get onDidChangeFile() {
    throw new Error("Method not implemented.");
  }
  watch(e, n) {
    throw new Error("Method not implemented.");
  }
};
import OI from "node:module";
T();