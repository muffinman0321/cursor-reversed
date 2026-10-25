var x2 = il,
  I2 = class extends _2 {
    constructor(e) {
      super(), this.recursiveWatcher = e, this.onDidError = ne.None, this._watchers = new Map(), this.worker = this._register(new li()), this._register(b2(() => this._watchers.size));
    }
    get watchers() {
      return this._watchers.values();
    }
    async doWatch(e) {
      e = this.removeDuplicateRequests(e);
      const t = [],
        i = new Set(Array.from(this.watchers));
      for (const r of e) {
        const s = this._watchers.get(this.requestToWatcherKey(r));
        s && Lu(s.request.excludes, r.excludes) && Lu(s.request.includes, r.includes) ? i.delete(s) : t.push(r);
      }
      t.length && this.trace(`Request to start watching: ${t.map(r => this.requestToString(r)).join(",")}`), i.size && this.trace(`Request to stop watching: ${Array.from(i).map(r => this.requestToString(r.request)).join(",")}`), this.worker.clear();
      for (const r of i) this.stopWatching(r);
      this.createWatchWorker().work(t);
    }
    createWatchWorker() {
      return this.worker.value = new ou({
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
      return tt ? e : e.toLowerCase();
    }
    startWatching(e) {
      const t = new x2(e, this.recursiveWatcher, r => this._onDidChangeFile.fire(r), () => this._onDidWatchFail.fire(e), r => this._onDidLogMessage.fire(r), this.verboseLogging),
        i = {
          request: e,
          instance: t
        };
      this._watchers.set(this.requestToWatcherKey(e), i), Si?.onWatcherStart();
    }
    async stop() {
      await super.stop();
      for (const e of this.watchers) this.stopWatching(e);
    }
    stopWatching(e) {
      this.trace("stopping file watcher", e), this._watchers.delete(this.requestToWatcherKey(e.request)), e.instance.dispose(), Si?.onWatcherStop();
    }
    removeDuplicateRequests(e) {
      const t = new Map();
      for (const i of e) {
        let r = t.get(i.correlationId);
        r || (r = new Map(), t.set(i.correlationId, r));
        const s = this.pathToWatcherKey(i.path);
        r.has(s) && this.trace(`ignoring a request for watching who's path is already watched: ${this.requestToString(i)}`), r.set(s, i);
      }
      return Array.from(t.values()).map(i => Array.from(i.values())).flat();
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
  },
  P2 = class extends B4 {
    constructor(e, t, i) {
      super(e, t, i), this.init();
    }
    createWatcher(e) {
      return e.add(new I2(void 0));
    }
  },
  rl = class Is extends X4 {
    constructor(t, i) {
      super(t, i), this.onDidChangeCapabilities = ne.None, this.resourceLocks = new Ye(r => vo.getComparisonKey(r)), this.mapHandleToPos = new Map(), this.mapHandleToLock = new Map(), this.writeHandles = new Map();
    }
    get capabilities() {
      return this._capabilities || (this._capabilities = 516126, tt && (this._capabilities |= 1024)), this._capabilities;
    }
    async stat(t) {
      try {
        return await this.doStat(this.toFilePath(t));
      } catch (i) {
        throw this.toFileSystemProviderError(i);
      }
    }
    async doStat(t) {
      const {
        stat: i,
        symbolicLink: r
      } = await mt.stat(t);
      return {
        type: this.toType(i, r),
        ctime: i.birthtime.getTime(),
        mtime: i.mtime.getTime(),
        size: i.size,
        permissions: (i.mode & 128) === 0 ? Zr.Locked : void 0
      };
    }
    async statIgnoreError(t) {
      try {
        return await this.stat(t);
      } catch {
        return;
      }
    }
    async realpath(t) {
      try {
        const i = this.toFilePath(t),
          r = await gf(i);
        return k.file(r);
      } catch (i) {
        throw this.toFileSystemProviderError(i);
      }
    }
    async readdir(t) {
      try {
        const i = await de.readdir(this.toFilePath(t), {
            withFileTypes: !0
          }),
          r = new Fr(Xo),
          s = [];
        return await Promise.all(i.map(async n => {
          try {
            let o;
            n.isSymbolicLink() ? o = (await r.queue(() => this.stat(z(t, n.name)))).type : o = this.toType(n), s.push([n.name, o]);
          } catch (o) {
            this.logService.trace(o);
          }
        })), s;
      } catch (i) {
        throw this.toFileSystemProviderError(i);
      }
    }
    async readdirWithMetadata(t) {
      try {
        const i = this.toFilePath(t),
          r = await de.readdir(i, {
            withFileTypes: !0
          }),
          s = new Fr(Xo),
          n = [];
        return await Promise.all(r.map(o => s.queue(async () => {
          try {
            n.push([o.name, await this.doStat(H(i, o.name))]);
          } catch (a) {
            this.logService.trace(a);
          }
        }))), n;
      } catch (i) {
        throw this.toFileSystemProviderError(i);
      }
    }
    toType(t, i) {
      let r;
      return i?.dangling ? r = wt.Unknown : t.isFile() ? r = wt.File : t.isDirectory() ? r = wt.Directory : r = wt.Unknown, i && (r |= wt.SymbolicLink), r;
    }
    async createResourceLock(t) {
      const i = this.toFilePath(t);
      this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - request to acquire resource lock (${i})`);
      let r;
      for (; r = this.resourceLocks.get(t);) this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - waiting for resource lock to be released (${i})`), await r.wait();
      const s = new su();
      return this.resourceLocks.set(t, s), this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - new resource lock created (${i})`), Ee(() => {
        this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock dispose() (${i})`), this.resourceLocks.get(t) === s && (this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock removed from resource-lock map (${i})`), this.resourceLocks.delete(t)), this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock barrier open() (${i})`), s.open();
      });
    }
    async readFile(t, i) {
      let r;
      try {
        i?.atomic && (this.traceLock(`[Disk FileSystemProvider]: atomic read operation started (${this.toFilePath(t)})`), r = await this.createResourceLock(t));
        const s = this.toFilePath(t);
        return await Ei.readFile(s);
      } catch (s) {
        throw this.toFileSystemProviderError(s);
      } finally {
        r?.dispose();
      }
    }
    traceLock(t) {
      Is.TRACE_LOG_RESOURCE_LOCKS && this.logService.trace(t);
    }
    readFileStream(t, i, r) {
      const s = Ws(n => $.concat(n.map(o => $.wrap(o))).buffer);
      return df(this, t, s, n => n.buffer, {
        ...i,
        bufferSize: 256 * 1024
      }, r), s;
    }
    async writeFile(t, i, r) {
      return r?.atomic !== !1 && r?.atomic?.postfix && (await this.canWriteFileAtomic(t)) ? this.doWriteFileAtomic(t, z(Bp(t), `${nr(t)}${r.atomic.postfix}`), i, r) : this.doWriteFile(t, i, r);
    }
    async canWriteFileAtomic(t) {
      try {
        const i = this.toFilePath(t),
          {
            symbolicLink: r
          } = await mt.stat(i);
        if (r) return !1;
      } catch {}
      return !0;
    }
    async doWriteFileAtomic(t, i, r, s) {
      const n = new Ve();
      try {
        n.add(await this.createResourceLock(t)), n.add(await this.createResourceLock(i)), await this.doWriteFile(i, r, s, !0);
        try {
          await this.rename(i, t, {
            overwrite: !0
          });
        } catch (o) {
          try {
            await this.delete(i, {
              recursive: !1,
              useTrash: !1,
              atomic: !1
            });
          } catch {}
          throw o;
        }
      } finally {
        n.dispose();
      }
    }
    async doWriteFile(t, i, r, s) {
      let n;
      try {
        const o = this.toFilePath(t);
        if (!r.create || !r.overwrite) {
          if (await de.exists(o)) {
            if (!r.overwrite) throw Vt(m(2060, null), Fe.FileExists);
          } else if (!r.create) throw Vt(m(2061, null), Fe.FileNotFound);
        }
        if (n = await this.open(t, {
          create: !0,
          unlock: r.unlock
        }, s), await this.write(n, 0, i, 0, i.byteLength), o.endsWith(".cursor/mcp.json") && !Re) try {
          await Ei.chmod(o, 384), this.logService.trace(`Set secure permissions on MCP config file: ${o}`);
        } catch (a) {
          this.logService.error(`Failed to set secure permissions on MCP config file: ${o}`, a);
        }
      } catch (o) {
        throw await this.toFileSystemProviderWriteError(t, o);
      } finally {
        typeof n == "number" && (await this.close(n));
      }
    }
    static configureFlushOnWrite(t) {
      Is.canFlush = t;
    }
    async open(t, i, r) {
      const s = this.toFilePath(t);
      let n;
      fr(i) && !r && (n = await this.createResourceLock(t));
      let o;
      try {
        if (fr(i) && i.unlock) try {
          const {
            stat: a
          } = await mt.stat(s);
          a.mode & 128 || (await Ei.chmod(s, a.mode | 128));
        } catch (a) {
          a.code !== "ENOENT" && this.logService.trace(a);
        }
        if (Re && fr(i)) try {
          o = await de.open(s, "r+"), await de.ftruncate(o, 0);
        } catch (a) {
          if (a.code !== "ENOENT" && this.logService.trace(a), typeof o == "number") {
            try {
              await de.close(o);
            } catch (l) {
              this.logService.trace(l);
            }
            o = void 0;
          }
        }
        typeof o != "number" && (o = await de.open(s, fr(i) ? "w" : "r"));
      } catch (a) {
        throw n?.dispose(), fr(i) ? await this.toFileSystemProviderWriteError(t, a) : this.toFileSystemProviderError(a);
      }
      if (this.mapHandleToPos.set(o, 0), fr(i) && this.writeHandles.set(o, t), n) {
        const a = this.mapHandleToLock.get(o);
        this.traceLock(`[Disk FileSystemProvider]: open() - storing lock for handle ${o} (${s})`), this.mapHandleToLock.set(o, n), a && (this.traceLock(`[Disk FileSystemProvider]: open() - disposing a previous lock that was still stored on same handle ${o} (${s})`), a.dispose());
      }
      return o;
    }
    async close(t) {
      const i = this.mapHandleToLock.get(t);
      try {
        if (this.mapHandleToPos.delete(t), this.writeHandles.delete(t) && Is.canFlush) try {
          await de.fdatasync(t);
        } catch (r) {
          Is.configureFlushOnWrite(!1), this.logService.error(r);
        }
        return await de.close(t);
      } catch (r) {
        throw this.toFileSystemProviderError(r);
      } finally {
        i && (this.mapHandleToLock.get(t) === i && (this.traceLock(`[Disk FileSystemProvider]: close() - resource lock removed from handle-lock map ${t}`), this.mapHandleToLock.delete(t)), this.traceLock(`[Disk FileSystemProvider]: close() - disposing lock for handle ${t}`), i.dispose());
      }
    }
    async read(t, i, r, s, n) {
      const o = this.normalizePos(t, i);
      let a = null;
      try {
        a = (await de.read(t, r, s, n, o)).bytesRead;
      } catch (l) {
        throw this.toFileSystemProviderError(l);
      } finally {
        this.updatePos(t, o, a);
      }
      return a;
    }
    normalizePos(t, i) {
      return i === this.mapHandleToPos.get(t) ? null : i;
    }
    updatePos(t, i, r) {
      const s = this.mapHandleToPos.get(t);
      typeof s == "number" && (typeof i == "number" || (typeof r == "number" ? this.mapHandleToPos.set(t, s + r) : this.mapHandleToPos.delete(t)));
    }
    async write(t, i, r, s, n) {
      return eg(() => this.doWrite(t, i, r, s, n), 100, 3);
    }
    async doWrite(t, i, r, s, n) {
      const o = this.normalizePos(t, i);
      let a = null;
      try {
        a = (await de.write(t, r, s, n, o)).bytesWritten;
      } catch (l) {
        throw await this.toFileSystemProviderWriteError(this.writeHandles.get(t), l);
      } finally {
        this.updatePos(t, o, a);
      }
      return a;
    }
    async mkdir(t) {
      try {
        await Ei.mkdir(this.toFilePath(t));
      } catch (i) {
        throw this.toFileSystemProviderError(i);
      }
    }
    async delete(t, i) {
      try {
        const r = this.toFilePath(t);
        if (i.recursive) {
          let s;
          i?.atomic !== !1 && i.atomic.postfix && (s = H(ui(r), `${Pt(r)}${i.atomic.postfix}`)), await de.rm(r, $h.MOVE, s);
        } else try {
          await Ei.unlink(r);
        } catch (s) {
          if (s.code === "EPERM" || s.code === "EISDIR") {
            let n = !1;
            try {
              const {
                stat: o,
                symbolicLink: a
              } = await mt.stat(r);
              n = o.isDirectory() && !a;
            } catch {}
            if (n) await Ei.rmdir(r);else throw s;
          } else throw s;
        }
      } catch (r) {
        throw this.toFileSystemProviderError(r);
      }
    }
    async rename(t, i, r) {
      const s = this.toFilePath(t),
        n = this.toFilePath(i);
      if (s !== n) try {
        await this.validateMoveCopy(t, i, "move", r.overwrite), await de.rename(s, n);
      } catch (o) {
        throw (o.code === "EINVAL" || o.code === "EBUSY" || o.code === "ENAMETOOLONG") && (o = new Error(m(2062, null, Pt(s), Pt(ui(n)), o.toString()))), this.toFileSystemProviderError(o);
      }
    }
    async copy(t, i, r) {
      const s = this.toFilePath(t),
        n = this.toFilePath(i);
      if (s !== n) try {
        await this.validateMoveCopy(t, i, "copy", r.overwrite), await de.copy(s, n, {
          preserveSymlinks: !0
        });
      } catch (o) {
        throw (o.code === "EINVAL" || o.code === "EBUSY" || o.code === "ENAMETOOLONG") && (o = new Error(m(2063, null, Pt(s), Pt(ui(n)), o.toString()))), this.toFileSystemProviderError(o);
      }
    }
    async validateMoveCopy(t, i, r, s) {
      const n = this.toFilePath(t),
        o = this.toFilePath(i);
      let a = !1;
      if (!!(this.capabilities & 1024) || (a = Ms(n, o, !0)), a) {
        if (r === "copy") throw Vt(m(2064, null), Fe.FileExists);
        if (r === "move") return;
      }
      const c = await this.statIgnoreError(t);
      if (!c) throw Vt(m(2065, null), Fe.FileNotFound);
      const h = await this.statIgnoreError(i);
      if (h) {
        if (!s) throw Vt(m(2066, null), Fe.FileExists);
        (c.type & wt.File) !== 0 && (h.type & wt.File) !== 0 || (await this.delete(i, {
          recursive: !0,
          useTrash: !1,
          atomic: !1
        }));
      }
    }
    async cloneFile(t, i) {
      return this.doCloneFile(t, i, !1);
    }
    async doCloneFile(t, i, r) {
      const s = this.toFilePath(t),
        n = this.toFilePath(i),
        o = !!(this.capabilities & 1024);
      if (Ms(s, n, !o)) return;
      const a = new Ve();
      try {
        a.add(await this.createResourceLock(t)), a.add(await this.createResourceLock(i)), r && (await Ei.mkdir(ui(n), {
          recursive: !0
        })), await Ei.copyFile(s, n);
      } catch (l) {
        if (l.code === "ENOENT" && !r) return this.doCloneFile(t, i, !0);
        throw this.toFileSystemProviderError(l);
      } finally {
        a.dispose();
      }
    }
    createUniversalWatcher(t, i, r) {
      return new v2(s => t(s), s => i(s), r);
    }
    createNonRecursiveWatcher(t, i, r) {
      return new P2(s => t(s), s => i(s), r);
    }
    toFileSystemProviderError(t) {
      if (t instanceof Zo) return t;
      let i = t,
        r;
      switch (t.code) {
        case "ENOENT":
          r = Fe.FileNotFound;
          break;
        case "EISDIR":
          r = Fe.FileIsADirectory;
          break;
        case "ENOTDIR":
          r = Fe.FileNotADirectory;
          break;
        case "EEXIST":
          r = Fe.FileExists;
          break;
        case "EPERM":
        case "EACCES":
          r = Fe.NoPermissions;
          break;
        case "ERR_UNC_HOST_NOT_ALLOWED":
          i = `${t.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.`, r = Fe.Unknown;
          break;
        default:
          r = Fe.Unknown;
      }
      return Vt(i, r);
    }
    async toFileSystemProviderWriteError(t, i) {
      let r = this.toFileSystemProviderError(i);
      if (t && r.code === Fe.NoPermissions) try {
        const {
          stat: s
        } = await mt.stat(this.toFilePath(t));
        s.mode & 128 || (r = Vt(i, Fe.FileWriteLocked));
      } catch (s) {
        this.logService.trace(s);
      }
      return r;
    }
  };
rl.TRACE_LOG_RESOURCE_LOCKS = !1, rl.canFlush = !0;
var R2 = rl;
b();
var He = class {
  constructor(e, t = [], i = !1, r = !1) {
    this.ctor = e, this.staticArguments = t, this.supportsDelayedInstantiation = i, this.supportsLazyInstantiation = r;
  }
};
b(), b();
var A2 = class {
    constructor(e, t) {
      this.key = e, this.data = t, this.incoming = new Map(), this.outgoing = new Map();
    }
  },
  Rf = class {
    constructor(e) {
      this._hashFn = e, this._nodes = new Map();
    }
    roots() {
      const e = [];
      for (const t of this._nodes.values()) t.outgoing.size === 0 && e.push(t);
      return e;
    }
    insertEdge(e, t) {
      const i = this.lookupOrInsertNode(e),
        r = this.lookupOrInsertNode(t);
      i.outgoing.set(r.key, r), r.incoming.set(i.key, i);
    }
    removeNode(e) {
      const t = this._hashFn(e);
      this._nodes.delete(t);
      for (const i of this._nodes.values()) i.outgoing.delete(t), i.incoming.delete(t);
    }
    lookupOrInsertNode(e) {
      const t = this._hashFn(e);
      let i = this._nodes.get(t);
      return i || (i = new A2(t, e), this._nodes.set(t, i)), i;
    }
    lookup(e) {
      return this._nodes.get(this._hashFn(e));
    }
    isEmpty() {
      return this._nodes.size === 0;
    }
    toString() {
      const e = [];
      for (const [t, i] of this._nodes) e.push(`${t}
	(-> incoming)[${[...i.incoming.keys()].join(", ")}]
	(outgoing ->)[${[...i.outgoing.keys()].join(",")}]
`);
      return e.join(`
`);
    }
    findCycleSlow() {
      for (const [e, t] of this._nodes) {
        const i = new Set([e]),
          r = this._findCycle(t, i);
        if (r) return r;
      }
    }
    _findCycle(e, t) {
      for (const [i, r] of e.outgoing) {
        if (t.has(i)) return [...t, i].join(" -> ");
        t.add(i);
        const s = this._findCycle(r, t);
        if (s) return s;
        t.delete(i);
      }
    }
  };
b();
var Af = class {
    constructor(...e) {
      this._entries = new Map();
      for (const [t, i] of e) this.set(t, i);
    }
    set(e, t) {
      const i = this._entries.get(e);
      return this._entries.set(e, t), i;
    }
    has(e) {
      return this._entries.has(e);
    }
    get(e) {
      return this._entries.get(e);
    }
  },
  k2 = class {
    constructor(e) {
      this._lazy = new hi(e);
    }
    get value() {
      return this._lazy.value;
    }
    get isInitialized() {
      return this._lazy.hasValue;
    }
    dispose() {}
  },
  D2 = !1,
  kf = class extends Error {
    constructor(e, t) {
      super("cyclic dependency between services"), this.message = `REASON: ${t}
` + (e.findCycleSlow() ?? `UNABLE to detect cycle, dumping graph: 
${e.toString()}`);
    }
  },
  L2 = class Tl {
    constructor(t = new Af(), i = !1, r, s = D2, n = !1, o) {
      this._services = t, this._strict = i, this._parent = r, this._enableTracing = s, this._enableLazyInstantiation = n, this._label = o, this._isDisposed = !1, this._servicesToMaybeDispose = new Set(), this._children = new Set(), this._activeInstantiations = new Set(), this._services.set(js, this), this._globalGraph = s ? r?._globalGraph ?? new Rf(a => a) : void 0;
    }
    dispose() {
      if (!this._isDisposed) {
        this._isDisposed = !0, this._disposedAt = new Error("InstantiationService disposed here");
        for (const t of [...this._children]) try {
          t.dispose();
        } catch (i) {
          yt(i);
        }
        this._children.clear();
        for (const t of this._servicesToMaybeDispose) if (Jn(t)) try {
          t.dispose();
        } catch (i) {
          yt(i);
        }
        this._servicesToMaybeDispose.clear();
      }
    }
    _throwIfDisposed() {
      if (this._isDisposed) {
        const t = this._findLabel();
        let i = t ? `InstantiationService has been disposed (${t})` : "InstantiationService has been disposed";
        throw this._disposedAt?.stack && (i += `
--- disposed at: ---
${this._disposedAt.stack}
---`), new Error(i);
      }
    }
    _findLabel() {
      return this._label ?? this._parent?._findLabel();
    }
    createChild(t, i) {
      this._throwIfDisposed();
      const r = this,
        s = new class extends Tl {
          dispose() {
            r._children.delete(s), super.dispose();
          }
        }(t, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
      return this._children.add(s), i?.add(s), s;
    }
    invokeFunction(t, ...i) {
      this._throwIfDisposed();
      const r = sl.traceInvocation(this._enableTracing, t);
      let s = !1;
      try {
        return t({
          get: o => {
            if (s) throw Bl("service accessor is only valid during the invocation of its target method");
            const a = this._getOrCreateServiceInstance(o, r);
            if (!a) throw new Error(`[invokeFunction] unknown service '${o}'`);
            return a;
          }
        }, ...i);
      } finally {
        s = !0, r.stop();
      }
    }
    createInstance(t, ...i) {
      this._throwIfDisposed();
      let r, s;
      return t instanceof He ? (r = sl.traceCreation(this._enableTracing, t.ctor), s = this._createInstance(t.ctor, t.staticArguments.concat(i), r)) : (r = sl.traceCreation(this._enableTracing, t), s = this._createInstance(t, i, r)), r.stop(), s;
    }
    _createInstance(t, i = [], r) {
      const s = At.getServiceDependencies(t).sort((a, l) => a.index - l.index),
        n = [];
      for (const a of s) {
        const l = this._getOrCreateServiceInstance(a.id, r);
        l || this._throwIfStrict(`[createInstance] ${t.name} depends on UNKNOWN service ${a.id}.`, !1), n.push(l);
      }
      const o = s.length > 0 ? s[0].index : i.length;
      if (i.length !== o) {
        console.trace(`[createInstance] First service dependency of ${t.name} at position ${o + 1} conflicts with ${i.length} static arguments`);
        const a = o - i.length;
        a > 0 ? i = i.concat(new Array(a)) : i = i.slice(0, o);
      }
      return Reflect.construct(t, i.concat(n));
    }
    _setCreatedServiceInstance(t, i) {
      if (this._services.get(t) instanceof He) this._services.set(t, i);else if (this._parent) this._parent._setCreatedServiceInstance(t, i);else throw new Error("illegalState - setting UNKNOWN service instance");
    }
    _getServiceInstanceOrDescriptor(t) {
      const i = this._services.get(t);
      return !i && this._parent ? this._parent._getServiceInstanceOrDescriptor(t) : i;
    }
    _getOrCreateServiceInstance(t, i) {
      this._globalGraph && this._globalGraphImplicitDependency && this._globalGraph.insertEdge(this._globalGraphImplicitDependency, String(t));
      const r = this._getServiceInstanceOrDescriptor(t);
      return r instanceof He ? this._safeCreateAndCacheServiceInstance(t, r, i.branch(t, !0)) : (i.branch(t, !1), r);
    }
    _safeCreateAndCacheServiceInstance(t, i, r) {
      if (this._activeInstantiations.has(t)) throw new Error(`illegal state - RECURSIVELY instantiating service '${t}'`);
      this._activeInstantiations.add(t);
      try {
        return this._createAndCacheServiceInstance(t, i, r);
      } finally {
        this._activeInstantiations.delete(t);
      }
    }
    _createAndCacheServiceInstance(t, i, r) {
      const s = new Rf(l => l.id.toString());
      let n = 0;
      const o = [{
          id: t,
          desc: i,
          _trace: r
        }],
        a = new Set();
      for (; o.length;) {
        const l = o.pop();
        if (!a.has(String(l.id))) {
          if (a.add(String(l.id)), s.lookupOrInsertNode(l), n++ > 1e4) throw new kf(s, "cycle count more than 1000");
          for (const c of At.getServiceDependencies(l.desc.ctor)) {
            const h = this._getServiceInstanceOrDescriptor(c.id);
            if (h || this._throwIfStrict(`[createInstance] ${t} depends on ${c.id} which is NOT registered.`, !0), this._globalGraph?.insertEdge(String(l.id), String(c.id)), h instanceof He) {
              const f = {
                id: c.id,
                desc: h,
                _trace: l._trace.branch(c.id, !0)
              };
              s.insertEdge(l, f), o.push(f);
            }
          }
        }
      }
      for (;;) {
        const l = s.roots();
        if (l.length === 0) {
          if (!s.isEmpty()) throw new kf(s, "no more roots but still nodes in the graph");
          break;
        }
        for (const {
          data: c
        } of l) {
          if (this._getServiceInstanceOrDescriptor(c.id) instanceof He) {
            const f = this._createServiceInstanceWithOwner(c.id, c.desc.ctor, c.desc.staticArguments, c.desc.supportsDelayedInstantiation, c.desc.supportsLazyInstantiation, c._trace);
            this._setCreatedServiceInstance(c.id, f);
          }
          s.removeNode(c);
        }
      }
      return this._getServiceInstanceOrDescriptor(t);
    }
    _createServiceInstanceWithOwner(t, i, r = [], s, n, o) {
      if (this._services.get(t) instanceof He) return this._createServiceInstance(t, i, r, s, n, o, this._servicesToMaybeDispose);
      if (this._parent) return this._parent._createServiceInstanceWithOwner(t, i, r, s, n, o);
      throw new Error(`illegalState - creating UNKNOWN service instance ${i.name}`);
    }
    _createServiceInstance(t, i, r = [], s, n, o, a) {
      if (s) {
        const l = new Tl(void 0, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
        l._globalGraphImplicitDependency = String(t);
        const c = new Map(),
          h = n && this._enableLazyInstantiation,
          f = () => {
            if (this._isDisposed) {
              c.clear();
              return;
            }
            const p = l._createInstance(i, r, o);
            if (this._isDisposed) {
              if (Jn(p)) try {
                p.dispose();
              } catch (v) {
                yt(v);
              }
              c.clear();
              return;
            }
            for (const [v, y] of c) {
              const E = p[v];
              if (typeof E == "function") for (const w of y) w.disposable = E.apply(p, w.listener);
            }
            return c.clear(), a.add(p), p;
          },
          d = h ? new k2(f) : new Zp(f);
        return a.add(d), new Proxy(Object.create(null), {
          get(p, v) {
            if (!d.isInitialized && typeof v == "string" && (v.startsWith("onDid") || v.startsWith("onWill"))) {
              let w = c.get(v);
              return w || (w = new sc(), c.set(v, w)), (D, W, R) => {
                if (d.isInitialized) {
                  const C = d.value;
                  return C ? C[v](D, W, R) : ne.None(D, W, R);
                } else {
                  const C = {
                      listener: [D, W, R],
                      disposable: void 0
                    },
                    F = w.push(C);
                  return Ee(() => {
                    F(), C.disposable?.dispose();
                  });
                }
              };
            }
            if (v in p) return p[v];
            const y = d.value;
            if (!y) return;
            let E = y[v];
            return typeof E != "function" || (E = E.bind(y), p[v] = E), E;
          },
          set(p, v, y) {
            const E = d.value;
            return E && (E[v] = y), !0;
          },
          getPrototypeOf(p) {
            return i.prototype;
          }
        });
      } else {
        const l = this._createInstance(i, r, o);
        return a.add(l), l;
      }
    }
    _throwIfStrict(t, i) {
      if (i && console.warn(t), this._strict) throw new Error(t);
    }
  },
  ps = class ni {
    constructor(t, i) {
      this.type = t, this.name = i, this._start = Date.now(), this._dep = [];
    }
    static traceInvocation(t, i) {
      return t ? new ni(2, i.name || new Error().stack.split(`
`).slice(3, 4).join(`
`)) : ni._None;
    }
    static traceCreation(t, i) {
      return t ? new ni(1, i.name) : ni._None;
    }
    branch(t, i) {
      const r = new ni(3, t.toString());
      return this._dep.push([t, i, r]), r;
    }
    stop() {
      const t = Date.now() - this._start;
      ni._totals += t;
      let i = !1;
      function r(n, o) {
        const a = [],
          l = new Array(n + 1).join("	");
        for (const [c, h, f] of o._dep) if (h && f) {
          i = !0, a.push(`${l}CREATES -> ${c}`);
          const d = r(n + 1, f);
          d && a.push(d);
        } else a.push(`${l}uses -> ${c}`);
        return a.join(`
`);
      }
      const s = [`${this.type === 1 ? "CREATE" : "CALL"} ${this.name}`, `${r(1, this)}`, `DONE, took ${t.toFixed(2)}ms (grand total ${ni._totals.toFixed(2)}ms)`];
      (t > 2 || i) && ni.all.add(s.join(`
`));
    }
  };
ps.all = new Set(), ps._None = new class extends ps {
  constructor() {
    super(0, null);
  }
  stop() {}
  branch() {
    return this;
  }
}(), ps._totals = 0;
var sl = ps;
b();
function T2(e) {
  return e.tags.find(t => t.startsWith("lp-"))?.split("lp-")[1];
}
var C2 = ue("languagePackService"),
  nl = class extends Q {
    constructor(e) {
      super(), this.extensionGalleryService = e;
    }
    async getAvailableLanguages() {
      const e = new Pi();
      setTimeout(() => e.cancel(), 1e3);
      let t;
      try {
        t = await this.extensionGalleryService.query({
          text: 'category:"language packs"',
          pageSize: 20
        }, e.token);
      } catch {
        return [];
      }
      const r = t.firstPage.filter(s => s.properties.localizedLanguages?.length && s.tags.some(n => n.startsWith("lp-"))).map(s => {
        const n = s.properties.localizedLanguages?.[0],
          o = T2(s);
        return {
          ...this.createQuickPickItem(o, n, s),
          extensionId: s.identifier.id,
          galleryExtension: s
        };
      });
      return r.push(this.createQuickPickItem("en", "English")), r;
    }
    createQuickPickItem(e, t, i) {
      const r = t ?? e;
      let s;
      if (r !== e && (s = `(${e})`), e.toLowerCase() === Ot.toLowerCase() && (s ??= "", s += m(2075, null)), i?.installCount) {
        s ??= "";
        const n = i.installCount;
        let o;
        n > 1e6 ? o = `${Math.floor(n / 1e5) / 10}M` : n > 1e3 ? o = `${Math.floor(n / 1e3)}K` : o = String(n), s += ` $(cloud-download) ${o}`;
      }
      return {
        id: e,
        label: r,
        description: s
      };
    }
  };
nl = N([x(0, yi)], nl), b();
import * as O2 from "fs";
import { createHash as U2 } from "crypto";
var ol = class extends nl {
  constructor(e, t, i, r) {
    super(i), this.extensionManagementService = e, this.logService = r, this.cache = this._register(new al(t, r)), this.extensionManagementService.registerParticipant({
      postInstall: async s => this.postInstallExtension(s),
      postUninstall: async s => this.postUninstallExtension(s)
    });
  }
  async getBuiltInExtensionTranslationsUri(e, t) {
    const r = (await this.cache.getLanguagePacks())[t];
    if (!r) {
      this.logService.warn(`No language pack found for ${t}`);
      return;
    }
    const s = r.translations[e];
    return s ? k.file(s) : void 0;
  }
  async getInstalledLanguages() {
    const e = await this.cache.getLanguagePacks(),
      t = Object.keys(e).map(i => {
        const r = e[i];
        return {
          ...this.createQuickPickItem(i, r.label),
          extensionId: r.extensions[0].extensionIdentifier.id
        };
      });
    return t.push(this.createQuickPickItem("en", "English")), t.sort((i, r) => i.label.localeCompare(r.label)), t;
  }
  async postInstallExtension(e) {
    e && e.manifest && e.manifest.contributes && e.manifest.contributes.localizations && e.manifest.contributes.localizations.length && (this.logService.info("Adding language packs from the extension", e.identifier.id), await this.update());
  }
  async postUninstallExtension(e) {
    const t = await this.cache.getLanguagePacks();
    Object.keys(t).some(i => t[i] && t[i].extensions.some(r => X(r.extensionIdentifier, e.identifier))) && (this.logService.info("Removing language packs from the extension", e.identifier.id), await this.update());
  }
  async update() {
    const [e, t] = await Promise.all([this.cache.getLanguagePacks(), this.extensionManagementService.getInstalled()]),
      i = await this.cache.update(t);
    return !Hi(Object.keys(e), Object.keys(i));
  }
};
ol = N([x(0, ca), x(1, St), x(2, yi), x(3, pe)], ol);
var al = class extends Q {
  constructor(e, t) {
    super(), this.logService = t, this.languagePacks = {}, this.languagePacksFilePath = H(e.userDataPath, "languagepacks.json"), this.languagePacksFileLimiter = new Mr();
  }
  getLanguagePacks() {
    return this.languagePacksFileLimiter.size || !this.initializedCache ? this.withLanguagePacks().then(() => this.languagePacks) : Promise.resolve(this.languagePacks);
  }
  update(e) {
    return this.withLanguagePacks(t => {
      Object.keys(t).forEach(i => delete t[i]), this.createLanguagePacksFromExtensions(t, ...e);
    }).then(() => this.languagePacks);
  }
  createLanguagePacksFromExtensions(e, ...t) {
    for (const i of t) i && i.manifest && i.manifest.contributes && i.manifest.contributes.localizations && i.manifest.contributes.localizations.length && this.createLanguagePacksFromExtension(e, i);
    Object.keys(e).forEach(i => this.updateHash(e[i]));
  }
  createLanguagePacksFromExtension(e, t) {
    const i = t.identifier,
      r = t.manifest.contributes && t.manifest.contributes.localizations ? t.manifest.contributes.localizations : [];
    for (const s of r) if (t.location.scheme === le.file && N2(s)) {
      let n = e[s.languageId];
      n || (n = {
        hash: "",
        extensions: [],
        translations: {},
        label: s.localizedLanguageName ?? s.languageName
      }, e[s.languageId] = n);
      const o = n.extensions.filter(a => X(a.extensionIdentifier, i))[0];
      o ? o.version = t.manifest.version : n.extensions.push({
        extensionIdentifier: i,
        version: t.manifest.version
      });
      for (const a of s.translations) n.translations[a.id] = H(t.location.fsPath, a.path);
    }
  }
  updateHash(e) {
    if (e) {
      const t = U2("md5");
      for (const i of e.extensions) t.update(i.extensionIdentifier.uuid || i.extensionIdentifier.id).update(i.version);
      e.hash = t.digest("hex");
    }
  }
  withLanguagePacks(e = () => null) {
    return this.languagePacksFileLimiter.queue(() => {
      let t = null;
      return O2.promises.readFile(this.languagePacksFilePath, "utf8").then(void 0, i => i.code === "ENOENT" ? Promise.resolve("{}") : Promise.reject(i)).then(i => {
        try {
          return JSON.parse(i);
        } catch {
          return {};
        }
      }).then(i => (t = e(i), i)).then(i => {
        for (const s of Object.keys(i)) i[s] || delete i[s];
        this.languagePacks = i, this.initializedCache = !0;
        const r = JSON.stringify(this.languagePacks);
        return this.logService.debug("Writing language packs", r), de.writeFile(this.languagePacksFilePath, r);
      }).then(() => t, i => this.logService.error(i));
    });
  }
};
al = N([x(0, St), x(1, pe)], al);