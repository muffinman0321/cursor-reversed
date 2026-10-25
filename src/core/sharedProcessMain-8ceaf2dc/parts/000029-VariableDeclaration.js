var Q6 = pu,
  Z6 = class extends j6 {
    constructor(e) {
      super(), this.recursiveWatcher = e, this.onDidError = B.None, this._watchers = new Map(), this.worker = this._register(new Ft()), this._register(J6(() => this._watchers.size));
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
        s && vg(s.request.excludes, r.excludes) && vg(s.request.includes, r.includes) ? i.delete(s) : t.push(r);
      }
      t.length && this.trace(`Request to start watching: ${t.map(r => this.requestToString(r)).join(",")}`), i.size && this.trace(`Request to stop watching: ${Array.from(i).map(r => this.requestToString(r.request)).join(",")}`), this.worker.clear();
      for (const r of i) this.stopWatching(r);
      this.createWatchWorker().work(t);
    }
    createWatchWorker() {
      return this.worker.value = new $f({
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
      return Ze ? e : e.toLowerCase();
    }
    startWatching(e) {
      const t = new Q6(e, this.recursiveWatcher, r => this._onDidChangeFile.fire(r), () => this._onDidWatchFail.fire(e), r => this._onDidLogMessage.fire(r), this.verboseLogging),
        i = {
          request: e,
          instance: t
        };
      this._watchers.set(this.requestToWatcherKey(e), i), Ji?.onWatcherStart();
    }
    async stop() {
      await super.stop();
      for (const e of this.watchers) this.stopWatching(e);
    }
    stopWatching(e) {
      this.trace("stopping file watcher", e), this._watchers.delete(this.requestToWatcherKey(e.request)), e.instance.dispose(), Ji?.onWatcherStop();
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
  eb = class extends T6 {
    constructor(e, t, i) {
      super(e, t, i), this.init();
    }
    createWatcher(e) {
      return e.add(new Z6(void 0));
    }
  },
  gu = class $n extends F6 {
    constructor(t, i) {
      super(t, i), this.onDidChangeCapabilities = B.None, this.resourceLocks = new at(r => mc.getComparisonKey(r)), this.mapHandleToPos = new Map(), this.mapHandleToLock = new Map(), this.writeHandles = new Map();
    }
    get capabilities() {
      return this._capabilities || (this._capabilities = 516126, Ze && (this._capabilities |= 1024)), this._capabilities;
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
      } = await xt.stat(t);
      return {
        type: this.toType(i, r),
        ctime: i.birthtime.getTime(),
        mtime: i.mtime.getTime(),
        size: i.size,
        permissions: (i.mode & 128) === 0 ? Ks.Locked : void 0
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
          r = await L1(i);
        return P.file(r);
      } catch (i) {
        throw this.toFileSystemProviderError(i);
      }
    }
    async readdir(t) {
      try {
        const i = await re.readdir(this.toFilePath(t), {
            withFileTypes: !0
          }),
          r = new As(cl),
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
          r = await re.readdir(i, {
            withFileTypes: !0
          }),
          s = new As(cl),
          n = [];
        return await Promise.all(r.map(o => s.queue(async () => {
          try {
            n.push([o.name, await this.doStat(q(i, o.name))]);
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
      return i?.dangling ? r = Ct.Unknown : t.isFile() ? r = Ct.File : t.isDirectory() ? r = Ct.Directory : r = Ct.Unknown, i && (r |= Ct.SymbolicLink), r;
    }
    async createResourceLock(t) {
      const i = this.toFilePath(t);
      this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - request to acquire resource lock (${i})`);
      let r;
      for (; r = this.resourceLocks.get(t);) this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - waiting for resource lock to be released (${i})`), await r.wait();
      const s = new co();
      return this.resourceLocks.set(t, s), this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - new resource lock created (${i})`), pe(() => {
        this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock dispose() (${i})`), this.resourceLocks.get(t) === s && (this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock removed from resource-lock map (${i})`), this.resourceLocks.delete(t)), this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock barrier open() (${i})`), s.open();
      });
    }
    async readFile(t, i) {
      let r;
      try {
        i?.atomic && (this.traceLock(`[Disk FileSystemProvider]: atomic read operation started (${this.toFilePath(t)})`), r = await this.createResourceLock(t));
        const s = this.toFilePath(t);
        return await Yi.readFile(s);
      } catch (s) {
        throw this.toFileSystemProviderError(s);
      } finally {
        r?.dispose();
      }
    }
    traceLock(t) {
      $n.TRACE_LOG_RESOURCE_LOCKS && this.logService.trace(t);
    }
    readFileStream(t, i, r) {
      const s = Is(n => F.concat(n.map(o => F.wrap(o))).buffer);
      return D1(this, t, s, n => n.buffer, {
        ...i,
        bufferSize: 256 * 1024
      }, r), s;
    }
    async writeFile(t, i, r) {
      return r?.atomic !== !1 && r?.atomic?.postfix && (await this.canWriteFileAtomic(t)) ? this.doWriteFileAtomic(t, z(Cf(t), `${Rs(t)}${r.atomic.postfix}`), i, r) : this.doWriteFile(t, i, r);
    }
    async canWriteFileAtomic(t) {
      try {
        const i = this.toFilePath(t),
          {
            symbolicLink: r
          } = await xt.stat(i);
        if (r) return !1;
      } catch {}
      return !0;
    }
    async doWriteFileAtomic(t, i, r, s) {
      const n = new ge();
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
          if (await re.exists(o)) {
            if (!r.overwrite) throw Jt(y(2060, null), Ge.FileExists);
          } else if (!r.create) throw Jt(y(2061, null), Ge.FileNotFound);
        }
        if (n = await this.open(t, {
          create: !0,
          unlock: r.unlock
        }, s), await this.write(n, 0, i, 0, i.byteLength), o.endsWith(".cursor/mcp.json") && !Ae) try {
          await Yi.chmod(o, 384), this.logService.trace(`Set secure permissions on MCP config file: ${o}`);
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
      $n.canFlush = t;
    }
    async open(t, i, r) {
      const s = this.toFilePath(t);
      let n;
      qr(i) && !r && (n = await this.createResourceLock(t));
      let o;
      try {
        if (qr(i) && i.unlock) try {
          const {
            stat: a
          } = await xt.stat(s);
          a.mode & 128 || (await Yi.chmod(s, a.mode | 128));
        } catch (a) {
          a.code !== "ENOENT" && this.logService.trace(a);
        }
        if (Ae && qr(i)) try {
          o = await re.open(s, "r+"), await re.ftruncate(o, 0);
        } catch (a) {
          if (a.code !== "ENOENT" && this.logService.trace(a), typeof o == "number") {
            try {
              await re.close(o);
            } catch (c) {
              this.logService.trace(c);
            }
            o = void 0;
          }
        }
        typeof o != "number" && (o = await re.open(s, qr(i) ? "w" : "r"));
      } catch (a) {
        throw n?.dispose(), qr(i) ? await this.toFileSystemProviderWriteError(t, a) : this.toFileSystemProviderError(a);
      }
      if (this.mapHandleToPos.set(o, 0), qr(i) && this.writeHandles.set(o, t), n) {
        const a = this.mapHandleToLock.get(o);
        this.traceLock(`[Disk FileSystemProvider]: open() - storing lock for handle ${o} (${s})`), this.mapHandleToLock.set(o, n), a && (this.traceLock(`[Disk FileSystemProvider]: open() - disposing a previous lock that was still stored on same handle ${o} (${s})`), a.dispose());
      }
      return o;
    }
    async close(t) {
      const i = this.mapHandleToLock.get(t);
      try {
        if (this.mapHandleToPos.delete(t), this.writeHandles.delete(t) && $n.canFlush) try {
          await re.fdatasync(t);
        } catch (r) {
          $n.configureFlushOnWrite(!1), this.logService.error(r);
        }
        return await re.close(t);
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
        a = (await re.read(t, r, s, n, o)).bytesRead;
      } catch (c) {
        throw this.toFileSystemProviderError(c);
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
      return Mw(() => this.doWrite(t, i, r, s, n), 100, 3);
    }
    async doWrite(t, i, r, s, n) {
      const o = this.normalizePos(t, i);
      let a = null;
      try {
        a = (await re.write(t, r, s, n, o)).bytesWritten;
      } catch (c) {
        throw await this.toFileSystemProviderWriteError(this.writeHandles.get(t), c);
      } finally {
        this.updatePos(t, o, a);
      }
      return a;
    }
    async mkdir(t) {
      try {
        await Yi.mkdir(this.toFilePath(t));
      } catch (i) {
        throw this.toFileSystemProviderError(i);
      }
    }
    async delete(t, i) {
      try {
        const r = this.toFilePath(t);
        if (i.recursive) {
          let s;
          i?.atomic !== !1 && i.atomic.postfix && (s = q(Kt(r), `${gt(r)}${i.atomic.postfix}`)), await re.rm(r, Jf.MOVE, s);
        } else try {
          await Yi.unlink(r);
        } catch (s) {
          if (s.code === "EPERM" || s.code === "EISDIR") {
            let n = !1;
            try {
              const {
                stat: o,
                symbolicLink: a
              } = await xt.stat(r);
              n = o.isDirectory() && !a;
            } catch {}
            if (n) await Yi.rmdir(r);else throw s;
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
        await this.validateMoveCopy(t, i, "move", r.overwrite), await re.rename(s, n);
      } catch (o) {
        throw (o.code === "EINVAL" || o.code === "EBUSY" || o.code === "ENAMETOOLONG") && (o = new Error(y(2062, null, gt(s), gt(Kt(n)), o.toString()))), this.toFileSystemProviderError(o);
      }
    }
    async copy(t, i, r) {
      const s = this.toFilePath(t),
        n = this.toFilePath(i);
      if (s !== n) try {
        await this.validateMoveCopy(t, i, "copy", r.overwrite), await re.copy(s, n, {
          preserveSymlinks: !0
        });
      } catch (o) {
        throw (o.code === "EINVAL" || o.code === "EBUSY" || o.code === "ENAMETOOLONG") && (o = new Error(y(2063, null, gt(s), gt(Kt(n)), o.toString()))), this.toFileSystemProviderError(o);
      }
    }
    async validateMoveCopy(t, i, r, s) {
      const n = this.toFilePath(t),
        o = this.toFilePath(i);
      let a = !1;
      if (!!(this.capabilities & 1024) || (a = oo(n, o, !0)), a) {
        if (r === "copy") throw Jt(y(2064, null), Ge.FileExists);
        if (r === "move") return;
      }
      const l = await this.statIgnoreError(t);
      if (!l) throw Jt(y(2065, null), Ge.FileNotFound);
      const h = await this.statIgnoreError(i);
      if (h) {
        if (!s) throw Jt(y(2066, null), Ge.FileExists);
        (l.type & Ct.File) !== 0 && (h.type & Ct.File) !== 0 || (await this.delete(i, {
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
      if (oo(s, n, !o)) return;
      const a = new ge();
      try {
        a.add(await this.createResourceLock(t)), a.add(await this.createResourceLock(i)), r && (await Yi.mkdir(Kt(n), {
          recursive: !0
        })), await Yi.copyFile(s, n);
      } catch (c) {
        if (c.code === "ENOENT" && !r) return this.doCloneFile(t, i, !0);
        throw this.toFileSystemProviderError(c);
      } finally {
        a.dispose();
      }
    }
    createUniversalWatcher(t, i, r) {
      return new H6(s => t(s), s => i(s), r);
    }
    createNonRecursiveWatcher(t, i, r) {
      return new eb(s => t(s), s => i(s), r);
    }
    toFileSystemProviderError(t) {
      if (t instanceof dl) return t;
      let i = t,
        r;
      switch (t.code) {
        case "ENOENT":
          r = Ge.FileNotFound;
          break;
        case "EISDIR":
          r = Ge.FileIsADirectory;
          break;
        case "ENOTDIR":
          r = Ge.FileNotADirectory;
          break;
        case "EEXIST":
          r = Ge.FileExists;
          break;
        case "EPERM":
        case "EACCES":
          r = Ge.NoPermissions;
          break;
        case "ERR_UNC_HOST_NOT_ALLOWED":
          i = `${t.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.`, r = Ge.Unknown;
          break;
        default:
          r = Ge.Unknown;
      }
      return Jt(i, r);
    }
    async toFileSystemProviderWriteError(t, i) {
      let r = this.toFileSystemProviderError(i);
      if (t && r.code === Ge.NoPermissions) try {
        const {
          stat: s
        } = await xt.stat(this.toFilePath(t));
        s.mode & 128 || (r = Jt(i, Ge.FileWriteLocked));
      } catch (s) {
        this.logService.trace(s);
      }
      return r;
    }
  };
gu.TRACE_LOG_RESOURCE_LOCKS = !1, gu.canFlush = !0;
var tb = gu;
g();
var Ie = class {
  constructor(e, t = [], i = !1, r = !1) {
    this.ctor = e, this.staticArguments = t, this.supportsDelayedInstantiation = i, this.supportsLazyInstantiation = r;
  }
};
g(), g();
var ib = class {
    constructor(e, t) {
      this.key = e, this.data = t, this.incoming = new Map(), this.outgoing = new Map();
    }
  },
  W1 = class {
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
      return i || (i = new ib(t, e), this._nodes.set(t, i)), i;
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
g();
var V1 = class {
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
  rb = class {
    constructor(e) {
      this._lazy = new Wi(e);
    }
    get value() {
      return this._lazy.value;
    }
    get isInitialized() {
      return this._lazy.hasValue;
    }
    dispose() {}
  },
  sb = !1,
  B1 = class extends Error {
    constructor(e, t) {
      super("cyclic dependency between services"), this.message = `REASON: ${t}
` + (e.findCycleSlow() ?? `UNABLE to detect cycle, dumping graph: 
${e.toString()}`);
    }
  },
  nb = class cd {
    constructor(t = new V1(), i = !1, r, s = sb, n = !1, o) {
      this._services = t, this._strict = i, this._parent = r, this._enableTracing = s, this._enableLazyInstantiation = n, this._label = o, this._isDisposed = !1, this._servicesToMaybeDispose = new Set(), this._children = new Set(), this._activeInstantiations = new Set(), this._services.set(fo, this), this._globalGraph = s ? r?._globalGraph ?? new W1(a => a) : void 0;
    }
    dispose() {
      if (!this._isDisposed) {
        this._isDisposed = !0, this._disposedAt = new Error("InstantiationService disposed here");
        for (const t of [...this._children]) try {
          t.dispose();
        } catch (i) {
          $e(i);
        }
        this._children.clear();
        for (const t of this._servicesToMaybeDispose) if (zn(t)) try {
          t.dispose();
        } catch (i) {
          $e(i);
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
        s = new class extends cd {
          dispose() {
            r._children.delete(s), super.dispose();
          }
        }(t, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
      return this._children.add(s), i?.add(s), s;
    }
    invokeFunction(t, ...i) {
      this._throwIfDisposed();
      const r = mu.traceInvocation(this._enableTracing, t);
      let s = !1;
      try {
        return t({
          get: o => {
            if (s) throw _d("service accessor is only valid during the invocation of its target method");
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
      return t instanceof Ie ? (r = mu.traceCreation(this._enableTracing, t.ctor), s = this._createInstance(t.ctor, t.staticArguments.concat(i), r)) : (r = mu.traceCreation(this._enableTracing, t), s = this._createInstance(t, i, r)), r.stop(), s;
    }
    _createInstance(t, i = [], r) {
      const s = Xt.getServiceDependencies(t).sort((a, c) => a.index - c.index),
        n = [];
      for (const a of s) {
        const c = this._getOrCreateServiceInstance(a.id, r);
        c || this._throwIfStrict(`[createInstance] ${t.name} depends on UNKNOWN service ${a.id}.`, !1), n.push(c);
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
      if (this._services.get(t) instanceof Ie) this._services.set(t, i);else if (this._parent) this._parent._setCreatedServiceInstance(t, i);else throw new Error("illegalState - setting UNKNOWN service instance");
    }
    _getServiceInstanceOrDescriptor(t) {
      const i = this._services.get(t);
      return !i && this._parent ? this._parent._getServiceInstanceOrDescriptor(t) : i;
    }
    _getOrCreateServiceInstance(t, i) {
      this._globalGraph && this._globalGraphImplicitDependency && this._globalGraph.insertEdge(this._globalGraphImplicitDependency, String(t));
      const r = this._getServiceInstanceOrDescriptor(t);
      return r instanceof Ie ? this._safeCreateAndCacheServiceInstance(t, r, i.branch(t, !0)) : (i.branch(t, !1), r);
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
      const s = new W1(c => c.id.toString());
      let n = 0;
      const o = [{
          id: t,
          desc: i,
          _trace: r
        }],
        a = new Set();
      for (; o.length;) {
        const c = o.pop();
        if (!a.has(String(c.id))) {
          if (a.add(String(c.id)), s.lookupOrInsertNode(c), n++ > 1e4) throw new B1(s, "cycle count more than 1000");
          for (const l of Xt.getServiceDependencies(c.desc.ctor)) {
            const h = this._getServiceInstanceOrDescriptor(l.id);
            if (h || this._throwIfStrict(`[createInstance] ${t} depends on ${l.id} which is NOT registered.`, !0), this._globalGraph?.insertEdge(String(c.id), String(l.id)), h instanceof Ie) {
              const d = {
                id: l.id,
                desc: h,
                _trace: c._trace.branch(l.id, !0)
              };
              s.insertEdge(c, d), o.push(d);
            }
          }
        }
      }
      for (;;) {
        const c = s.roots();
        if (c.length === 0) {
          if (!s.isEmpty()) throw new B1(s, "no more roots but still nodes in the graph");
          break;
        }
        for (const {
          data: l
        } of c) {
          if (this._getServiceInstanceOrDescriptor(l.id) instanceof Ie) {
            const d = this._createServiceInstanceWithOwner(l.id, l.desc.ctor, l.desc.staticArguments, l.desc.supportsDelayedInstantiation, l.desc.supportsLazyInstantiation, l._trace);
            this._setCreatedServiceInstance(l.id, d);
          }
          s.removeNode(l);
        }
      }
      return this._getServiceInstanceOrDescriptor(t);
    }
    _createServiceInstanceWithOwner(t, i, r = [], s, n, o) {
      if (this._services.get(t) instanceof Ie) return this._createServiceInstance(t, i, r, s, n, o, this._servicesToMaybeDispose);
      if (this._parent) return this._parent._createServiceInstanceWithOwner(t, i, r, s, n, o);
      throw new Error(`illegalState - creating UNKNOWN service instance ${i.name}`);
    }
    _createServiceInstance(t, i, r = [], s, n, o, a) {
      if (s) {
        const c = new cd(void 0, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
        c._globalGraphImplicitDependency = String(t);
        const l = new Map(),
          h = n && this._enableLazyInstantiation,
          d = () => {
            if (this._isDisposed) {
              l.clear();
              return;
            }
            const p = c._createInstance(i, r, o);
            if (this._isDisposed) {
              if (zn(p)) try {
                p.dispose();
              } catch (m) {
                $e(m);
              }
              l.clear();
              return;
            }
            for (const [m, v] of l) {
              const w = p[m];
              if (typeof w == "function") for (const S of v) S.disposable = w.apply(p, S.listener);
            }
            return l.clear(), a.add(p), p;
          },
          f = h ? new rb(d) : new Fw(d);
        return a.add(f), new Proxy(Object.create(null), {
          get(p, m) {
            if (!f.isInitialized && typeof m == "string" && (m.startsWith("onDid") || m.startsWith("onWill"))) {
              let S = l.get(m);
              return S || (S = new Kd(), l.set(m, S)), (k, W, R) => {
                if (f.isInitialized) {
                  const O = f.value;
                  return O ? O[m](k, W, R) : B.None(k, W, R);
                } else {
                  const O = {
                      listener: [k, W, R],
                      disposable: void 0
                    },
                    U = S.push(O);
                  return pe(() => {
                    U(), O.disposable?.dispose();
                  });
                }
              };
            }
            if (m in p) return p[m];
            const v = f.value;
            if (!v) return;
            let w = v[m];
            return typeof w != "function" || (w = w.bind(v), p[m] = w), w;
          },
          set(p, m, v) {
            const w = f.value;
            return w && (w[m] = v), !0;
          },
          getPrototypeOf(p) {
            return i.prototype;
          }
        });
      } else {
        const c = this._createInstance(i, r, o);
        return a.add(c), c;
      }
    }
    _throwIfStrict(t, i) {
      if (i && console.warn(t), this._strict) throw new Error(t);
    }
  },
  gn = class Ni {
    constructor(t, i) {
      this.type = t, this.name = i, this._start = Date.now(), this._dep = [];
    }
    static traceInvocation(t, i) {
      return t ? new Ni(2, i.name || new Error().stack.split(`
`).slice(3, 4).join(`
`)) : Ni._None;
    }
    static traceCreation(t, i) {
      return t ? new Ni(1, i.name) : Ni._None;
    }
    branch(t, i) {
      const r = new Ni(3, t.toString());
      return this._dep.push([t, i, r]), r;
    }
    stop() {
      const t = Date.now() - this._start;
      Ni._totals += t;
      let i = !1;
      function r(n, o) {
        const a = [],
          c = new Array(n + 1).join("	");
        for (const [l, h, d] of o._dep) if (h && d) {
          i = !0, a.push(`${c}CREATES -> ${l}`);
          const f = r(n + 1, d);
          f && a.push(f);
        } else a.push(`${c}uses -> ${l}`);
        return a.join(`
`);
      }
      const s = [`${this.type === 1 ? "CREATE" : "CALL"} ${this.name}`, `${r(1, this)}`, `DONE, took ${t.toFixed(2)}ms (grand total ${Ni._totals.toFixed(2)}ms)`];
      (t > 2 || i) && Ni.all.add(s.join(`
`));
    }
  };
gn.all = new Set(), gn._None = new class extends gn {
  constructor() {
    super(0, null);
  }
  stop() {}
  branch() {
    return this;
  }
}(), gn._totals = 0;
var mu = gn;
g();
import * as ob from "fs";
import { createHash as ab } from "crypto";
var vu = class extends Kc {
  constructor(e, t, i, r) {
    super(i), this.extensionManagementService = e, this.logService = r, this.cache = this._register(new _u(t, r)), this.extensionManagementService.registerParticipant({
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
    return s ? P.file(s) : void 0;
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
    Object.keys(t).some(i => t[i] && t[i].extensions.some(r => j(r.extensionIdentifier, e.identifier))) && (this.logService.info("Removing language packs from the extension", e.identifier.id), await this.update());
  }
  async update() {
    const [e, t] = await Promise.all([this.cache.getLanguagePacks(), this.extensionManagementService.getInstalled()]),
      i = await this.cache.update(t);
    return !br(Object.keys(e), Object.keys(i));
  }
};
vu = C([E(0, Bs), E(1, vt), E(2, qi), E(3, se)], vu);
var _u = class extends $ {
  constructor(e, t) {
    super(), this.logService = t, this.languagePacks = {}, this.languagePacksFilePath = q(e.userDataPath, "languagepacks.json"), this.languagePacksFileLimiter = new Ds();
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
    for (const s of r) if (t.location.scheme === ne.file && cb(s)) {
      let n = e[s.languageId];
      n || (n = {
        hash: "",
        extensions: [],
        translations: {},
        label: s.localizedLanguageName ?? s.languageName
      }, e[s.languageId] = n);
      const o = n.extensions.filter(a => j(a.extensionIdentifier, i))[0];
      o ? o.version = t.manifest.version : n.extensions.push({
        extensionIdentifier: i,
        version: t.manifest.version
      });
      for (const a of s.translations) n.translations[a.id] = q(t.location.fsPath, a.path);
    }
  }
  updateHash(e) {
    if (e) {
      const t = ab("md5");
      for (const i of e.extensions) t.update(i.extensionIdentifier.uuid || i.extensionIdentifier.id).update(i.version);
      e.hash = t.digest("hex");
    }
  }
  withLanguagePacks(e = () => null) {
    return this.languagePacksFileLimiter.queue(() => {
      let t = null;
      return ob.promises.readFile(this.languagePacksFilePath, "utf8").then(void 0, i => i.code === "ENOENT" ? Promise.resolve("{}") : Promise.reject(i)).then(i => {
        try {
          return JSON.parse(i);
        } catch {
          return {};
        }
      }).then(i => (t = e(i), i)).then(i => {
        for (const s of Object.keys(i)) i[s] || delete i[s];
        this.languagePacks = i, this.initializedCache = !0;
        const r = JSON.stringify(this.languagePacks);
        return this.logService.debug("Writing language packs", r), re.writeFile(this.languagePacksFilePath, r);
      }).then(() => t, i => this.logService.error(i));
    });
  }
};
_u = C([E(0, vt), E(1, se)], _u);
function cb(e) {
  if (typeof e.languageId != "string" || !Array.isArray(e.translations) || e.translations.length === 0) return !1;
  for (const t of e.translations) if (typeof t.id != "string" || typeof t.path != "string") return !1;
  return !(e.languageName && typeof e.languageName != "string" || e.localizedLanguageName && typeof e.localizedLanguageName != "string");
}
g();