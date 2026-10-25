var M4 = `---
alwaysApply: true
---
`,
  fs = class extends Q {
    constructor(e) {
      super(), this.logService = e, this.BUFFER_SIZE = 256 * 1024, this._onDidChangeFileSystemProviderRegistrations = this._register(new M()), this.onDidChangeFileSystemProviderRegistrations = this._onDidChangeFileSystemProviderRegistrations.event, this._onWillActivateFileSystemProvider = this._register(new M()), this.onWillActivateFileSystemProvider = this._onWillActivateFileSystemProvider.event, this._onDidChangeFileSystemProviderCapabilities = this._register(new M()), this.onDidChangeFileSystemProviderCapabilities = this._onDidChangeFileSystemProviderCapabilities.event, this.providers = new As(), this._disposingProviders = !1, this._onDidRunOperation = this._register(new M()), this.onDidRunOperation = this._onDidRunOperation.event, this.internalOnDidFilesChange = this._register(new M()), this._onDidUncorrelatedFilesChange = this._register(new M()), this.onDidFilesChange = this._onDidUncorrelatedFilesChange.event, this._onDidWatchError = this._register(new M()), this.onDidWatchError = this._onDidWatchError.event, this.activeWatchers = new Map(), this.writeQueue = this._register(new nu());
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    registerNotebookCellChecker(e) {
      return this.notebookCellExistsChecker = e, Ee(() => {
        this.notebookCellExistsChecker = void 0;
      });
    }
    registerProvider(e, t) {
      if (this.providers.has(e)) throw new Error(`A filesystem provider for the scheme '${e}' is already registered.`);
      _a(`code/registerFilesystem/${e}`);
      const i = new V4(t);
      i.add(t.onDidChangeFile(s => {
        const n = new R0(s, !this.isPathCaseSensitive(t));
        this.internalOnDidFilesChange.fire(n), n.hasCorrelation() || this._onDidUncorrelatedFilesChange.fire(n);
      })), typeof t.onDidWatchError == "function" && i.add(t.onDidWatchError(s => this._onDidWatchError.fire(new Error(s)))), i.add(t.onDidChangeCapabilities(() => this._onDidChangeFileSystemProviderCapabilities.fire({
        provider: t,
        scheme: e
      }))), this.providers.set(e, i), this._onDidChangeFileSystemProviderRegistrations.fire({
        added: !0,
        scheme: e,
        provider: t
      });
      const r = Ee(() => this.unregisterProvider(e));
      return i.add(r), r;
    }
    unregisterProvider(e) {
      const t = this.providers.deleteAndLeak(e);
      t && (this._disposingProviders || this._onDidChangeFileSystemProviderRegistrations.fire({
        added: !1,
        scheme: e,
        provider: t.provider
      }), t.dispose());
    }
    getProvider(e) {
      return this.providers.get(e)?.provider;
    }
    async activateProvider(e) {
      const t = [];
      this._onWillActivateFileSystemProvider.fire({
        scheme: e,
        join(i) {
          t.push(i);
        }
      }), !this.providers.has(e) && (await ht.settled(t));
    }
    async canHandleResource(e) {
      return await this.activateProvider(e.scheme), this.hasProvider(e);
    }
    hasProvider(e) {
      return this.providers.has(e.scheme);
    }
    hasCapability(e, t) {
      const i = this.getProvider(e.scheme);
      return !!(i && i.capabilities & t);
    }
    listCapabilities() {
      return Ii.map(this.providers, ([e, t]) => ({
        scheme: e,
        capabilities: t.provider.capabilities
      }));
    }
    async withProvider(e) {
      if (!zp(e)) throw new nt(m(2029, null, this.resourceForError(e)), 8);
      await this.activateProvider(e.scheme);
      const t = this.getProvider(e.scheme);
      if (!t) {
        const i = new ji();
        throw i.message = m(2030, null, e.toString()), i;
      }
      return t;
    }
    async withReadProvider(e) {
      const t = await this.withProvider(e);
      if (mi(t) || Et(t) || Jo(t)) return t;
      throw new Error(`Filesystem provider for scheme '${e.scheme}' neither has FileReadWrite, FileReadStream nor FileOpenReadWriteClose capability which is needed for the read operation.`);
    }
    async withWriteProvider(e) {
      const t = await this.withProvider(e);
      if (mi(t) || Et(t)) return t;
      throw new Error(`Filesystem provider for scheme '${e.scheme}' neither has FileReadWrite nor FileOpenReadWriteClose capability which is needed for the write operation.`);
    }
    async resolve(e, t) {
      try {
        return await this.doResolveFile(e, t);
      } catch (i) {
        throw fn(i) === Fe.FileNotFound ? new nt(m(2031, null, this.resourceForError(e)), 1) : Mi(i);
      }
    }
    async doResolveFile(e, t) {
      const i = await this.withProvider(e),
        r = this.isPathCaseSensitive(i),
        s = t?.resolveTo,
        n = t?.resolveSingleChildDescendants,
        o = t?.resolveMetadata,
        a = await i.stat(e);
      let l;
      return this.toFileStat(i, e, a, void 0, !!o, (c, h) => (l || (l = hr.forUris(() => !r), l.set(e, !0), s && l.fill(!0, s)), l.get(c.resource) || l.findSuperstr(c.resource.with({
        query: null,
        fragment: null
      })) ? !0 : c.isDirectory && n ? h === 1 : !1));
    }
    async toFileStat(e, t, i, r, s, n) {
      if (!i || typeof i.type != "number") throw Vt(m(2032, null), Fe.Unknown);
      const {
          providerExtUri: o
        } = this.getExtUri(e),
        a = {
          resource: t,
          name: o.basename(t),
          isFile: (i.type & wt.File) !== 0,
          isDirectory: (i.type & wt.Directory) !== 0,
          isSymbolicLink: (i.type & wt.SymbolicLink) !== 0,
          mtime: i.mtime,
          ctime: i.ctime,
          size: i.size,
          readonly: !!((i.permissions ?? 0) & Zr.Readonly) || !!(e.capabilities & 2048),
          locked: !!((i.permissions ?? 0) & Zr.Locked),
          etag: Zu({
            mtime: i.mtime,
            size: i.size
          }),
          children: void 0
        };
      if (a.isDirectory && n(a, r)) {
        try {
          const l = s && Ho(e),
            c = l ? await e.readdirWithMetadata(t) : (await e.readdir(t)).map(([d, p]) => [d, {
              type: p
            }]),
            h = s && !l ? new Fr(Xo) : void 0,
            f = await ht.settled(c.map(async ([d, p]) => {
              try {
                const v = o.joinPath(t, d),
                  y = h ? await h.queue(() => e.stat(v)) : p;
                return await this.toFileStat(e, v, y, c.length, s, n);
              } catch (v) {
                return this.logService.trace(v), null;
              }
            }));
          a.children = Xi(f);
        } catch (l) {
          this.logService.trace(l), a.children = [];
        }
        return a;
      }
      return a;
    }
    async resolveAll(e) {
      return ht.settled(e.map(async t => {
        try {
          return {
            stat: await this.doResolveFile(t.resource, t.options),
            success: !0
          };
        } catch (i) {
          return this.logService.trace(i), {
            stat: void 0,
            success: !1
          };
        }
      }));
    }
    async stat(e) {
      const t = await this.withProvider(e),
        i = await t.stat(e);
      return this.toFileStat(t, e, i, void 0, !0, () => !1);
    }
    async exists(e) {
      if (e.scheme === le.vscodeNotebookCell) return this.notebookCellExistsChecker ? await this.notebookCellExistsChecker(e) : (console.log(`[fileService.exists] Can't check if notebook cell exists: ${e.toString()}`), !1);
      const t = await this.withProvider(e);
      try {
        return !!(await t.stat(e));
      } catch {
        return !1;
      }
    }
    async canCreateFile(e, t) {
      try {
        await this.doValidateCreateFile(e, t);
      } catch (i) {
        return i;
      }
      return !0;
    }
    async doValidateCreateFile(e, t) {
      if (!t?.overwrite && (await this.exists(e))) throw new nt(m(2033, null, this.resourceForError(e)), 3, t);
    }
    async createFile(e, t = $.fromString(""), i) {
      F4(e) && t.toString().trim() === "" && (t = $.fromString(M4)), await this.doValidateCreateFile(e, i);
      const r = await this.writeFile(e, t);
      return this._onDidRunOperation.fire(new dr(e, 0, r)), r;
    }
    async writeFile(e, t, i) {
      const r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
        {
          providerExtUri: s
        } = this.getExtUri(r);
      let n = i;
      if (Ju(r) && !n?.atomic) {
        const a = r.enforceAtomicWriteFile?.(e);
        a && (n = {
          ...i,
          atomic: a
        });
      }
      let o;
      try {
        let {
          stat: a,
          buffer: l
        } = await this.validateWriteFile(r, e, t, n);
        a || (await this.mkdirp(r, s.dirname(e))), l || (l = await this.peekBufferForWriting(r, t)), !mi(r) || Et(r) && l instanceof $ || Et(r) && Ju(r) && n?.atomic ? o = await this.doWriteUnbuffered(r, e, n, l) : await this.doWriteBuffered(r, e, n, l instanceof $ ? bp(l) : l), this._onDidRunOperation.fire(new dr(e, 4));
      } catch (a) {
        throw new nt(m(2034, null, this.resourceForError(e), Mi(a).toString()), Ge(a), n);
      }
      return o && typeof o.type == "number" ? this.toFileStat(r, e, o, void 0, !0, () => !1) : this.resolve(e, {
        resolveMetadata: !0
      });
    }
    async peekBufferForWriting(e, t) {
      let i;
      if (Et(e) && !(t instanceof $)) {
        if (Vs(t)) {
          const r = await cp(t, 3);
          r.ended ? i = $.concat(r.buffer) : i = r;
        } else i = lp(t, r => $.concat(r), 3);
      } else i = t;
      return i;
    }
    async validateWriteFile(e, t, i, r) {
      const s = !!r?.unlock;
      if (s && !(e.capabilities & 8192)) throw new Error(m(2035, null, this.resourceForError(t)));
      if (!!r?.atomic) {
        if (!(e.capabilities & 32768)) throw new Error(m(2036, null, this.resourceForError(t)));
        if (!(e.capabilities & 2)) throw new Error(m(2037, null, this.resourceForError(t)));
        if (s) throw new Error(m(2038, null, this.resourceForError(t)));
      }
      let o;
      try {
        o = await e.stat(t);
      } catch {
        return Object.create(null);
      }
      if (!o || typeof o.type != "number") return Object.create(null);
      if ((o.type & wt.Directory) !== 0) throw new nt(m(2039, null, this.resourceForError(t)), 0, r);
      this.throwIfFileIsReadonly(t, o);
      let a;
      if (typeof r?.mtime == "number" && typeof r.etag == "string" && r.etag !== ia && typeof o.mtime == "number" && typeof o.size == "number" && r.mtime < o.mtime && r.etag !== Zu({
        mtime: r.mtime,
        size: o.size
      })) {
        if (a = await this.peekBufferForWriting(e, i), a instanceof $ && a.byteLength === o.size) try {
          const {
            value: l
          } = await this.readFile(t, {
            limits: {
              size: o.size
            }
          });
          if (a.equals(l)) return {
            stat: o,
            buffer: a
          };
        } catch {}
        throw new nt(m(2040, null), 3, r);
      }
      return {
        stat: o,
        buffer: a
      };
    }
    async readFile(e, t, i) {
      const r = await this.withReadProvider(e);
      return t?.atomic ? this.doReadFileAtomic(r, e, t, i) : this.doReadFile(r, e, t, i);
    }
    async doReadFileAtomic(e, t, i, r) {
      return new Promise((s, n) => {
        this.writeQueue.queueFor(t, async () => {
          try {
            const o = await this.doReadFile(e, t, i, r);
            s(o);
          } catch (o) {
            n(o);
          }
        }, this.getExtUri(e).providerExtUri);
      });
    }
    async doReadFile(e, t, i, r) {
      const s = await this.doReadFileStream(e, t, {
        ...i,
        preferUnbuffered: !0
      }, r);
      return {
        ...s,
        value: await rr(s.value)
      };
    }
    async readFileStream(e, t, i) {
      const r = await this.withReadProvider(e);
      return this.doReadFileStream(r, e, t, i);
    }
    async doReadFileStream(e, t, i, r) {
      const s = new Pi(r);
      let n = i;
      Yo(e) && e.enforceAtomicReadFile?.(t) && (n = {
        ...i,
        atomic: !0
      });
      const o = this.validateReadFile(t, n).then(l => l, l => {
        throw s.dispose(!0), l;
      });
      let a;
      try {
        return typeof n?.etag == "string" && n.etag !== ia && (await o), n?.atomic && Yo(e) || !(mi(e) || Jo(e)) || Et(e) && n?.preferUnbuffered ? a = this.readFileUnbuffered(e, t, n) : Jo(e) ? a = this.readFileStreamed(e, t, s.token, n) : a = this.readFileBuffered(e, t, s.token, n), a.on("end", () => s.dispose()), a.on("error", () => s.dispose()), {
          ...(await o),
          value: a
        };
      } catch (l) {
        throw a && (await Nc(a)), this.restoreReadError(l, t, n);
      }
    }
    restoreReadError(e, t, i) {
      const r = m(2041, null, this.resourceForError(t), Mi(e).toString());
      return e instanceof ta ? new ta(r, e.stat, i) : e instanceof ea ? new ea(r, e.fileOperationResult, e.size, e.options) : new nt(r, Ge(e), i);
    }
    readFileStreamed(e, t, i, r = Object.create(null)) {
      const s = e.readFileStream(t, r, i);
      return Fc(s, {
        data: n => n instanceof $ ? n : $.wrap(n),
        error: n => this.restoreReadError(n, t, r)
      }, n => $.concat(n));
    }
    readFileBuffered(e, t, i, r = Object.create(null)) {
      const s = Pp();
      return df(e, t, s, n => n, {
        ...r,
        bufferSize: this.BUFFER_SIZE,
        errorTransformer: n => this.restoreReadError(n, t, r)
      }, i), s;
    }
    readFileUnbuffered(e, t, i) {
      const r = Ws(s => $.concat(s));
      return (async () => {
        try {
          let s;
          i?.atomic && Yo(e) ? s = await e.readFile(t, {
            atomic: !0
          }) : s = await e.readFile(t), typeof i?.position == "number" && (s = s.slice(i.position)), typeof i?.length == "number" && (s = s.slice(0, i.length)), this.validateReadFileLimits(t, s.byteLength, i), r.end($.wrap(s));
        } catch (s) {
          r.error(s), r.end();
        }
      })(), r;
    }
    async validateReadFile(e, t) {
      const i = await this.resolve(e, {
        resolveMetadata: !0
      });
      if (i.isDirectory) throw new nt(m(2042, null, this.resourceForError(e)), 0, t);
      if (typeof t?.etag == "string" && t.etag !== ia && t.etag === i.etag) throw new ta(m(2043, null), i, t);
      return this.validateReadFileLimits(e, i.size, t), i;
    }
    validateReadFileLimits(e, t, i) {
      if (typeof i?.limits?.size == "number" && t > i.limits.size) throw new ea(m(2044, null, this.resourceForError(e)), 7, t, i);
    }
    async canMove(e, t, i) {
      return this.doCanMoveCopy(e, t, "move", i);
    }
    async canCopy(e, t, i) {
      return this.doCanMoveCopy(e, t, "copy", i);
    }
    async doCanMoveCopy(e, t, i, r) {
      if (e.toString() !== t.toString()) try {
        const s = i === "move" ? this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e) : await this.withReadProvider(e),
          n = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t);
        await this.doValidateMoveCopy(s, e, n, t, i, r);
      } catch (s) {
        return s;
      }
      return !0;
    }
    async move(e, t, i) {
      const r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
        s = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
        n = await this.doMoveCopy(r, e, s, t, "move", !!i),
        o = await this.resolve(t, {
          resolveMetadata: !0
        });
      return this._onDidRunOperation.fire(new dr(e, n === "move" ? 2 : 3, o)), o;
    }
    async copy(e, t, i) {
      const r = await this.withReadProvider(e),
        s = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
        n = await this.doMoveCopy(r, e, s, t, "copy", !!i),
        o = await this.resolve(t, {
          resolveMetadata: !0
        });
      return this._onDidRunOperation.fire(new dr(e, n === "copy" ? 3 : 2, o)), o;
    }
    async doMoveCopy(e, t, i, r, s, n) {
      if (t.toString() === r.toString()) return s;
      const {
        exists: o,
        isSameResourceWithDifferentPathCase: a
      } = await this.doValidateMoveCopy(e, t, i, r, s, n);
      if (o && !a && n && (await this.del(r, {
        recursive: !0
      })), await this.mkdirp(i, this.getExtUri(i).providerExtUri.dirname(r)), s === "copy") {
        if (e === i && Qo(e)) await e.copy(t, r, {
          overwrite: n
        });else {
          const l = await this.resolve(t);
          l.isDirectory ? await this.doCopyFolder(e, l, i, r) : await this.doCopyFile(e, t, i, r);
        }
        return s;
      } else return e === i ? (await e.rename(t, r, {
        overwrite: n
      }), s) : (await this.doMoveCopy(e, t, i, r, "copy", n), await this.del(t, {
        recursive: !0
      }), "copy");
    }
    async doCopyFile(e, t, i, r) {
      if (mi(e) && mi(i)) return this.doPipeBuffered(e, t, i, r);
      if (mi(e) && Et(i)) return this.doPipeBufferedToUnbuffered(e, t, i, r);
      if (Et(e) && mi(i)) return this.doPipeUnbufferedToBuffered(e, t, i, r);
      if (Et(e) && Et(i)) return this.doPipeUnbuffered(e, t, i, r);
    }
    async doCopyFolder(e, t, i, r) {
      await i.mkdir(r), Array.isArray(t.children) && (await ht.settled(t.children.map(async s => {
        const n = this.getExtUri(i).providerExtUri.joinPath(r, s.name);
        return s.isDirectory ? this.doCopyFolder(e, await this.resolve(s.resource), i, n) : this.doCopyFile(e, s.resource, i, n);
      })));
    }
    async doValidateMoveCopy(e, t, i, r, s, n) {
      let o = !1;
      if (e === i) {
        const {
          providerExtUri: l,
          isPathCaseSensitive: c
        } = this.getExtUri(e);
        if (c || (o = l.isEqual(t, r)), o && s === "copy") throw new Error(m(2045, null, this.resourceForError(t), this.resourceForError(r)));
        if (!o && l.isEqualOrParent(r, t)) throw new Error(m(2046, null, this.resourceForError(t), this.resourceForError(r)));
      }
      const a = await this.exists(r);
      if (a && !o) {
        if (!n) throw new nt(m(2047, null, this.resourceForError(t), this.resourceForError(r)), 4);
        if (e === i) {
          const {
            providerExtUri: l
          } = this.getExtUri(e);
          if (l.isEqualOrParent(t, r)) throw new Error(m(2048, null, this.resourceForError(t), this.resourceForError(r)));
        }
      }
      return {
        exists: a,
        isSameResourceWithDifferentPathCase: o
      };
    }
    getExtUri(e) {
      const t = this.isPathCaseSensitive(e);
      return {
        providerExtUri: t ? oe : $p,
        isPathCaseSensitive: t
      };
    }
    isPathCaseSensitive(e) {
      return !!(e.capabilities & 1024);
    }
    async createFolder(e) {
      const t = this.throwIfFileSystemIsReadonly(await this.withProvider(e), e);
      await this.mkdirp(t, e);
      const i = await this.resolve(e, {
        resolveMetadata: !0
      });
      return this._onDidRunOperation.fire(new dr(e, 0, i)), i;
    }
    async mkdirp(e, t) {
      const i = [],
        {
          providerExtUri: r
        } = this.getExtUri(e);
      for (; !r.isEqual(t, r.dirname(t));) try {
        const s = await e.stat(t);
        if (!s || typeof s.type != "number") {
          i.push(r.basename(t)), t = r.dirname(t);
          continue;
        }
        if ((s.type & wt.Directory) === 0) throw new Error(m(2049, null, this.resourceForError(t)));
        break;
      } catch (s) {
        if (fn(s) !== Fe.FileNotFound) throw s;
        i.push(r.basename(t)), t = r.dirname(t);
      }
      for (let s = i.length - 1; s >= 0; s--) {
        t = r.joinPath(t, i[s]);
        try {
          await e.mkdir(t);
        } catch (n) {
          if (fn(n) !== Fe.FileExists) throw n;
        }
      }
    }
    async canDelete(e, t) {
      try {
        await this.doValidateDelete(e, t);
      } catch (i) {
        return i;
      }
      return !0;
    }
    async doValidateDelete(e, t) {
      const i = this.throwIfFileSystemIsReadonly(await this.withProvider(e), e),
        r = !!t?.useTrash;
      if (r && !(i.capabilities & 4096)) throw new Error(m(2050, null, this.resourceForError(e)));
      const s = t?.atomic;
      if (s && !(i.capabilities & 65536)) throw new Error(m(2051, null, this.resourceForError(e)));
      if (r && s) throw new Error(m(2052, null, this.resourceForError(e)));
      let n;
      try {
        n = await i.stat(e);
      } catch {}
      if (n) this.throwIfFileIsReadonly(e, n);else throw new nt(m(2053, null, this.resourceForError(e)), 1);
      if (!!!t?.recursive) {
        const a = await this.resolve(e);
        if (a.isDirectory && Array.isArray(a.children) && a.children.length > 0) throw new Error(m(2054, null, this.resourceForError(e)));
      }
      return i;
    }
    async del(e, t) {
      const i = await this.doValidateDelete(e, t);
      let r = t;
      if (I0(i) && !r?.atomic) {
        const a = i.enforceAtomicDelete?.(e);
        a && (r = {
          ...t,
          atomic: a
        });
      }
      const s = !!r?.useTrash,
        n = !!r?.recursive,
        o = r?.atomic ?? !1;
      await i.delete(e, {
        recursive: n,
        useTrash: s,
        atomic: o
      }), this._onDidRunOperation.fire(new dr(e, 1));
    }
    async cloneFile(e, t) {
      const i = await this.withProvider(e),
        r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t);
      if (!(i === r && this.getExtUri(i).providerExtUri.isEqual(e, t))) return i === r && Qu(i) ? i.cloneFile(e, t) : (await this.mkdirp(r, this.getExtUri(r).providerExtUri.dirname(t)), i === r && Qo(i) ? this.writeQueue.queueFor(e, () => i.copy(e, t, {
        overwrite: !0
      }), this.getExtUri(i).providerExtUri) : this.writeQueue.queueFor(e, () => this.doCopyFile(i, e, r, t), this.getExtUri(i).providerExtUri));
    }
    createWatcher(e, t) {
      return this.watch(e, {
        ...t,
        correlationId: fs.WATCHER_CORRELATION_IDS++
      });
    }
    watch(e, t = {
      recursive: !1,
      excludes: []
    }) {
      const i = new Ve();
      let r = !1,
        s = () => {
          r = !0;
        };
      i.add(Ee(() => s())), (async () => {
        try {
          const o = await this.doWatch(e, t);
          r ? ai(o) : s = () => ai(o);
        } catch (o) {
          this.logService.error(o);
        }
      })();
      const n = t.correlationId;
      if (typeof n == "number") {
        const o = i.add(new M());
        return i.add(this.internalOnDidFilesChange.event(l => {
          l.correlates(n) && o.fire(l);
        })), {
          onDidChange: o.event,
          dispose: () => i.dispose()
        };
      }
      return i;
    }
    async doWatch(e, t) {
      const i = await this.withProvider(e),
        r = cr([this.getExtUri(i).providerExtUri.getComparisonKey(e), t]);
      let s = this.activeWatchers.get(r);
      return s || (s = {
        count: 0,
        disposable: i.watch(e, t)
      }, this.activeWatchers.set(r, s)), s.count += 1, Ee(() => {
        s && (s.count--, s.count === 0 && (ai(s.disposable), this.activeWatchers.delete(r)));
      });
    }
    dispose() {
      this._disposingProviders = !0, this.providers.dispose(), super.dispose();
      for (const [, e] of this.activeWatchers) ai(e.disposable);
      this.activeWatchers.clear();
    }
    async doWriteBuffered(e, t, i, r) {
      return this.writeQueue.queueFor(t, async () => {
        const s = await e.open(t, {
          create: !0,
          unlock: i?.unlock ?? !1
        });
        try {
          Vs(r) || uo(r) ? await this.doWriteStreamBufferedQueued(e, s, r) : await this.doWriteReadableBufferedQueued(e, s, r);
        } catch (n) {
          throw Mi(n);
        } finally {
          await e.close(s);
        }
      }, this.getExtUri(e).providerExtUri);
    }
    async doWriteStreamBufferedQueued(e, t, i) {
      let r = 0,
        s;
      if (uo(i)) {
        if (i.buffer.length > 0) {
          const n = $.concat(i.buffer);
          await this.doWriteBuffer(e, t, n, n.byteLength, r, 0), r += n.byteLength;
        }
        if (i.ended) return;
        s = i.stream;
      } else s = i;
      return new Promise((n, o) => {
        ho(s, {
          onData: async a => {
            s.pause();
            try {
              await this.doWriteBuffer(e, t, a, a.byteLength, r, 0);
            } catch (l) {
              return o(l);
            }
            r += a.byteLength, setTimeout(() => s.resume());
          },
          onError: a => o(a),
          onEnd: () => n()
        });
      });
    }
    async doWriteReadableBufferedQueued(e, t, i) {
      let r = 0,
        s;
      for (; (s = i.read()) !== null;) await this.doWriteBuffer(e, t, s, s.byteLength, r, 0), r += s.byteLength;
    }
    async doWriteBuffer(e, t, i, r, s, n) {
      let o = 0;
      for (; o < r;) {
        const a = await e.write(t, s + o, i.buffer, n + o, r - o);
        o += a;
      }
    }
    async doWriteUnbuffered(e, t, i, r) {
      let s;
      return await this.writeQueue.queueFor(t, async () => {
        s = await this.doWriteUnbufferedQueued(e, t, i, r);
      }, this.getExtUri(e).providerExtUri), s;
    }
    async doWriteUnbufferedQueued(e, t, i, r) {
      let s;
      return r instanceof $ ? s = r : Vs(r) ? s = await rr(r) : uo(r) ? s = await xp(r) : s = Sp(r), e.writeFile(t, s.buffer, {
        create: !0,
        overwrite: !0,
        unlock: i?.unlock ?? !1,
        atomic: i?.atomic ?? !1
      });
    }
    async doPipeBuffered(e, t, i, r) {
      return this.writeQueue.queueFor(r, () => this.doPipeBufferedQueued(e, t, i, r), this.getExtUri(i).providerExtUri);
    }
    async doPipeBufferedQueued(e, t, i, r) {
      let s, n;
      try {
        s = await e.open(t, {
          create: !1
        }), n = await i.open(r, {
          create: !0,
          unlock: !1
        });
        const o = $.alloc(this.BUFFER_SIZE);
        let a = 0,
          l = 0,
          c = 0;
        do c = await e.read(s, a, o.buffer, l, o.byteLength - l), await this.doWriteBuffer(i, n, o, c, a, l), a += c, l += c, l === o.byteLength && (l = 0); while (c > 0);
      } catch (o) {
        throw Mi(o);
      } finally {
        await ht.settled([typeof s == "number" ? e.close(s) : Promise.resolve(), typeof n == "number" ? i.close(n) : Promise.resolve()]);
      }
    }
    async doPipeUnbuffered(e, t, i, r) {
      return this.writeQueue.queueFor(r, () => this.doPipeUnbufferedQueued(e, t, i, r), this.getExtUri(i).providerExtUri);
    }
    async doPipeUnbufferedQueued(e, t, i, r) {
      await i.writeFile(r, await e.readFile(t), {
        create: !0,
        overwrite: !0,
        unlock: !1,
        atomic: !1
      });
    }
    async doPipeUnbufferedToBuffered(e, t, i, r) {
      return this.writeQueue.queueFor(r, () => this.doPipeUnbufferedToBufferedQueued(e, t, i, r), this.getExtUri(i).providerExtUri);
    }
    async doPipeUnbufferedToBufferedQueued(e, t, i, r) {
      const s = await i.open(r, {
        create: !0,
        unlock: !1
      });
      try {
        const n = await e.readFile(t);
        await this.doWriteBuffer(i, s, $.wrap(n), n.byteLength, 0, 0);
      } catch (n) {
        throw Mi(n);
      } finally {
        await i.close(s);
      }
    }
    async doPipeBufferedToUnbuffered(e, t, i, r) {
      const s = await rr(this.readFileBuffered(e, t, ve.None));
      await this.doWriteUnbuffered(i, r, void 0, s);
    }
    throwIfFileSystemIsReadonly(e, t) {
      if (e.capabilities & 2048) throw new nt(m(2055, null, this.resourceForError(t)), 6);
      return e;
    }
    throwIfFileIsReadonly(e, t) {
      if ((t.permissions ?? 0) & Zr.Readonly) throw new nt(m(2056, null, this.resourceForError(e)), 6);
    }
    resourceForError(e) {
      return e.scheme === le.file ? e.fsPath : e.toString(!0);
    }
    async realpath(e) {
      try {
        const t = await this.withProvider(e);
        return "realpath" in t && typeof t.realpath == "function" ? t.realpath(e) : e;
      } catch {
        return e;
      }
    }
  };
fs.WATCHER_CORRELATION_IDS = 0, fs = N([x(0, pe)], fs);
var V4 = class extends Ve {
  constructor(e) {
    super(), this.provider = e;
  }
};
b();
import { promises as Ei } from "fs";
b();
import * as pf from "fs";
async function gf(e) {
  try {
    return await de.realpath(e);
  } catch {
    const i = W4(e);
    return await pf.promises.access(i, pf.constants.R_OK), i;
  }
}
function W4(e) {
  return ao(ci(e), it);
}
b(), b();
function mf(e) {
  return typeof e.correlationId == "number";
}
function $4(e) {
  return e.recursive === !0;
}
var vf = class pd extends Q {
  constructor(t, i, r, s) {
    super(), this.onFileChanges = t, this.onLogMessage = i, this.verboseLogging = r, this.options = s, this.watcherDisposables = this._register(new li()), this.requests = void 0, this.restartCounter = 0;
  }
  init() {
    const t = new Ve();
    this.watcherDisposables.value = t, this.watcher = this.createWatcher(t), this.watcher.setVerboseLogging(this.verboseLogging), t.add(this.watcher.onDidChangeFile(i => this.onFileChanges(i))), t.add(this.watcher.onDidLogMessage(i => this.onLogMessage(i))), t.add(this.watcher.onDidError(i => this.onError(i.error, i.request)));
  }
  onError(t, i) {
    this._store.isDisposed || (this.canRestart(t, i) ? this.restartCounter < pd.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${t}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${t}`) : this.error(t));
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
vf.MAX_RESTARTS = 5;
var yf = vf,
  B4 = class extends yf {
    constructor(e, t, i) {
      super(e, t, i, {
        type: "node.js",
        restartOnError: !1
      });
    }
  },
  q4 = class extends yf {
    constructor(e, t, i) {
      super(e, t, i, {
        type: "universal",
        restartOnError: !0
      });
    }
  };
function wf(e) {
  return e.map(t => ({
    type: t.type,
    resource: k.revive(t.resource),
    cId: t.cId
  }));
}
function z4(e) {
  const t = new K4();
  for (const i of e) t.processEvent(i);
  return t.coalesce();
}
function G4(e, t) {
  return typeof t == "string" && !t.startsWith(Gr) && !Rc(t) ? {
    base: e,
    pattern: t
  } : t;
}
function _f(e, t) {
  const i = [];
  for (const r of t) i.push(Ao(G4(e, r)));
  return i;
}
var K4 = class {
  constructor() {
    this.coalesced = new Set(), this.mapPathToChange = new Map();
  }
  toKey(e) {
    return tt ? e.resource.fsPath : e.resource.fsPath.toLowerCase();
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
    return Array.from(this.coalesced).filter(i => i.type !== 2 ? (e.push(i), !1) : !0).sort((i, r) => i.resource.fsPath.length - r.resource.fsPath.length).filter(i => t.some(r => A0(i.resource.fsPath, r, !tt)) ? !1 : (t.push(i.resource.fsPath), !0)).concat(e);
  }
};
function j4(e, t) {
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
function H4(e) {
  if (typeof e == "number") {
    const t = [];
    return e & 4 && t.push("Added"), e & 8 && t.push("Deleted"), e & 2 && t.push("Updated"), t.length === 0 ? "<all>" : `[${t.join(", ")}]`;
  }
  return "<none>";
}
var X4 = class extends Q {
  constructor(e, t) {
    super(), this.logService = e, this.options = t, this._onDidChangeFile = this._register(new M()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidWatchError = this._register(new M()), this.onDidWatchError = this._onDidWatchError.event, this.universalWatchRequests = new Set(), this.universalWatchRequestDelayer = this._register(new Ti(this.getRefreshWatchersDelay(this.universalWatchRequests.size))), this.nonRecursiveWatchRequests = new Set(), this.nonRecursiveWatchRequestDelayer = this._register(new Ti(this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)));
  }
  watch(e, t) {
    return t.recursive || this.options?.watcher?.forceUniversal ? this.watchUniversal(e, t) : this.watchNonRecursive(e, t);
  }
  getRefreshWatchersDelay(e) {
    return e > 200 ? 500 : 0;
  }
  watchUniversal(e, t) {
    const i = this.toWatchRequest(e, t);
    return this.universalWatchRequests.add(i), this.refreshUniversalWatchers(), Ee(() => {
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
    if ($4(i)) {
      const r = this.options?.watcher?.recursive?.usePolling;
      r === !0 ? i.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3 : Array.isArray(r) && r.includes(i.path) && (i.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3);
    }
    return i;
  }
  refreshUniversalWatchers() {
    this.universalWatchRequestDelayer.trigger(() => this.doRefreshUniversalWatchers(), this.getRefreshWatchersDelay(this.universalWatchRequests.size)).catch(e => yt(e));
  }
  doRefreshUniversalWatchers() {
    return this.universalWatcher || (this.universalWatcher = this._register(this.createUniversalWatcher(e => this._onDidChangeFile.fire(wf(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === Se.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.universalWatcher?.setVerboseLogging(this.logService.getLevel() === Se.Trace);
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
    return this.nonRecursiveWatchRequests.add(i), this.refreshNonRecursiveWatchers(), Ee(() => {
      this.nonRecursiveWatchRequests.delete(i), this.refreshNonRecursiveWatchers();
    });
  }
  refreshNonRecursiveWatchers() {
    this.nonRecursiveWatchRequestDelayer.trigger(() => this.doRefreshNonRecursiveWatchers(), this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)).catch(e => yt(e));
  }
  doRefreshNonRecursiveWatchers() {
    return this.nonRecursiveWatcher || (this.nonRecursiveWatcher = this._register(this.createNonRecursiveWatcher(e => this._onDidChangeFile.fire(wf(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === Se.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.nonRecursiveWatcher?.setVerboseLogging(this.logService.getLevel() === Se.Trace);
    }))), this.nonRecursiveWatcher.watch(Array.from(this.nonRecursiveWatchRequests));
  }
  onWatcherLogMessage(e) {
    e.type === "error" && this._onDidWatchError.fire(e.message), this.logWatcherMessage(e);
  }
  logWatcherMessage(e) {
    this.logService[e.type](e.message);
  }
  toFilePath(e) {
    return ci(e.fsPath);
  }
  toWatchPath(e) {
    const t = this.toFilePath(e);
    return ep(t);
  }
};
b(), b();
var Q4 = 50,
  J4 = !1,
  Y4;
function Ef(e) {
  switch (e) {
    case 100:
      return "req";
    case 101:
      return "cancel";
    case 102:
      return "subscribe";
    case 103:
      return "unsubscribe";
  }
}
function Ja(e) {
  switch (e) {
    case 200:
      return "init";
    case 201:
      return "reply:";
    case 202:
    case 203:
      return "replyErr:";
    case 204:
      return "event:";
  }
}