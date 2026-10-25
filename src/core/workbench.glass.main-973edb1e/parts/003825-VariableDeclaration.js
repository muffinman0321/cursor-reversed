var Z4x = `---
alwaysApply: true
---
`,
  Aer = class extends at {
    constructor(t) {
      super(), this.logService = t, this.BUFFER_SIZE = 256 * 1024, this._onDidChangeFileSystemProviderRegistrations = this._register(new Ze()), this.onDidChangeFileSystemProviderRegistrations = this._onDidChangeFileSystemProviderRegistrations.event, this._onWillActivateFileSystemProvider = this._register(new Ze()), this.onWillActivateFileSystemProvider = this._onWillActivateFileSystemProvider.event, this._onDidChangeFileSystemProviderCapabilities = this._register(new Ze()), this.onDidChangeFileSystemProviderCapabilities = this._onDidChangeFileSystemProviderCapabilities.event, this.providers = new ua(), this._disposingProviders = !1, this._onDidRunOperation = this._register(new Ze()), this.onDidRunOperation = this._onDidRunOperation.event, this.internalOnDidFilesChange = this._register(new Ze()), this._onDidUncorrelatedFilesChange = this._register(new Ze()), this.onDidFilesChange = this._onDidUncorrelatedFilesChange.event, this._onDidWatchError = this._register(new Ze()), this.onDidWatchError = this._onDidWatchError.event, this.activeWatchers = new Map(), this.writeQueue = this._register(new Rei());
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    registerNotebookCellChecker(t) {
      return this.notebookCellExistsChecker = t, On(() => {
        this.notebookCellExistsChecker = void 0;
      });
    }
    registerProvider(t, e) {
      if (this.providers.has(t)) throw new Error(`A filesystem provider for the scheme '${t}' is already registered.`);
      ad(`code/registerFilesystem/${t}`);
      const n = new J4x(e);
      n.add(e.onDidChangeFile(r => {
        const s = new att(r, !this.isPathCaseSensitive(e));
        this.internalOnDidFilesChange.fire(s), s.hasCorrelation() || this._onDidUncorrelatedFilesChange.fire(s);
      })), typeof e.onDidWatchError == "function" && n.add(e.onDidWatchError(r => this._onDidWatchError.fire(new Error(r)))), n.add(e.onDidChangeCapabilities(() => this._onDidChangeFileSystemProviderCapabilities.fire({
        provider: e,
        scheme: t
      }))), this.providers.set(t, n), this._onDidChangeFileSystemProviderRegistrations.fire({
        added: !0,
        scheme: t,
        provider: e
      });
      const i = On(() => this.unregisterProvider(t));
      return n.add(i), i;
    }
    unregisterProvider(t) {
      const e = this.providers.deleteAndLeak(t);
      e && (this._disposingProviders || this._onDidChangeFileSystemProviderRegistrations.fire({
        added: !1,
        scheme: t,
        provider: e.provider
      }), e.dispose());
    }
    getProvider(t) {
      return this.providers.get(t)?.provider;
    }
    async activateProvider(t) {
      const e = [];
      this._onWillActivateFileSystemProvider.fire({
        scheme: t,
        join(n) {
          e.push(n);
        }
      }), !this.providers.has(t) && (await x_.settled(e));
    }
    async canHandleResource(t) {
      return await this.activateProvider(t.scheme), this.hasProvider(t);
    }
    hasProvider(t) {
      return this.providers.has(t.scheme);
    }
    hasCapability(t, e) {
      const n = this.getProvider(t.scheme);
      return !!(n && n.capabilities & e);
    }
    listCapabilities() {
      return ip.map(this.providers, ([t, e]) => ({
        scheme: t,
        capabilities: e.provider.capabilities
      }));
    }
    async withProvider(t) {
      if (!nDo(t)) throw new vA(D(2029, null, this.resourceForError(t)), 8);
      await this.activateProvider(t.scheme);
      const e = this.getProvider(t.scheme);
      if (!e) {
        const n = new uD();
        throw n.message = D(2030, null, t.toString()), n;
      }
      return e;
    }
    async withReadProvider(t) {
      const e = await this.withProvider(t);
      if (itt(e) || Lke(e) || j3o(e)) return e;
      throw new Error(`Filesystem provider for scheme '${t.scheme}' neither has FileReadWrite, FileReadStream nor FileOpenReadWriteClose capability which is needed for the read operation.`);
    }
    async withWriteProvider(t) {
      const e = await this.withProvider(t);
      if (itt(e) || Lke(e)) return e;
      throw new Error(`Filesystem provider for scheme '${t.scheme}' neither has FileReadWrite nor FileOpenReadWriteClose capability which is needed for the write operation.`);
    }
    async resolve(t, e) {
      try {
        return await this.doResolveFile(t, e);
      } catch (n) {
        throw yAe(n) === sk.FileNotFound ? new vA(D(2031, null, this.resourceForError(t)), 1) : T9t(n);
      }
    }
    async doResolveFile(t, e) {
      const n = await this.withProvider(t),
        i = this.isPathCaseSensitive(n),
        r = e?.resolveTo,
        s = e?.resolveSingleChildDescendants,
        o = e?.resolveMetadata,
        a = await n.stat(t);
      let l;
      return this.toFileStat(n, t, a, void 0, !!o, (c, u) => (l || (l = dz.forUris(() => !i), l.set(t, !0), r && l.fill(!0, r)), l.get(c.resource) || l.findSuperstr(c.resource.with({
        query: null,
        fragment: null
      })) ? !0 : c.isDirectory && s ? u === 1 : !1));
    }
    async toFileStat(t, e, n, i, r, s) {
      if (!n || typeof n.type != "number") throw cW(D(2032, null), sk.Unknown);
      const {
          providerExtUri: o
        } = this.getExtUri(t),
        a = {
          resource: e,
          name: o.basename(e),
          isFile: (n.type & R6.File) !== 0,
          isDirectory: (n.type & R6.Directory) !== 0,
          isSymbolicLink: (n.type & R6.SymbolicLink) !== 0,
          mtime: n.mtime,
          ctime: n.ctime,
          size: n.size,
          readonly: !!((n.permissions ?? 0) & rtt.Readonly) || !!(t.capabilities & 2048),
          locked: !!((n.permissions ?? 0) & rtt.Locked),
          etag: c_d({
            mtime: n.mtime,
            size: n.size
          }),
          children: void 0
        };
      if (a.isDirectory && s(a, i)) {
        try {
          const l = r && B3o(t),
            c = l ? await t.readdirWithMetadata(e) : (await t.readdir(e)).map(([h, p]) => [h, {
              type: p
            }]),
            u = r && !l ? new Rx(p_d) : void 0,
            d = await x_.settled(c.map(async ([h, p]) => {
              try {
                const f = o.joinPath(e, h),
                  g = u ? await u.queue(() => t.stat(f)) : p;
                return await this.toFileStat(t, f, g, c.length, r, s);
              } catch (f) {
                return this.logService.trace(f), null;
              }
            }));
          a.children = xm(d);
        } catch (l) {
          this.logService.trace(l), a.children = [];
        }
        return a;
      }
      return a;
    }
    async resolveAll(t) {
      return x_.settled(t.map(async e => {
        try {
          return {
            stat: await this.doResolveFile(e.resource, e.options),
            success: !0
          };
        } catch (n) {
          return this.logService.trace(n), {
            stat: void 0,
            success: !1
          };
        }
      }));
    }
    async stat(t) {
      const e = await this.withProvider(t),
        n = await e.stat(t);
      return this.toFileStat(e, t, n, void 0, !0, () => !1);
    }
    async exists(t) {
      if (t.scheme === Mt.vscodeNotebookCell) return this.notebookCellExistsChecker ? await this.notebookCellExistsChecker(t) : (console.log(`[fileService.exists] Can't check if notebook cell exists: ${t.toString()}`), !1);
      const e = await this.withProvider(t);
      try {
        return !!(await e.stat(t));
      } catch {
        return !1;
      }
    }
    async canCreateFile(t, e) {
      try {
        await this.doValidateCreateFile(t, e);
      } catch (n) {
        return n;
      }
      return !0;
    }
    async doValidateCreateFile(t, e) {
      if (!e?.overwrite && (await this.exists(t))) throw new vA(D(2033, null, this.resourceForError(t)), 3, e);
    }
    async createFile(t, e = Ar.fromString(""), n) {
      Q4x(t) && e.toString().trim() === "" && (e = Ar.fromString(Z4x)), await this.doValidateCreateFile(t, n);
      const i = await this.writeFile(t, e);
      return this._onDidRunOperation.fire(new ott(t, 0, i)), i;
    }
    async writeFile(t, e, n) {
      const i = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
        {
          providerExtUri: r
        } = this.getExtUri(i);
      let s = n;
      if (a_d(i) && !s?.atomic) {
        const a = i.enforceAtomicWriteFile?.(t);
        a && (s = {
          ...n,
          atomic: a
        });
      }
      let o;
      try {
        let {
          stat: a,
          buffer: l
        } = await this.validateWriteFile(i, t, e, s);
        a || (await this.mkdirp(i, r.dirname(t))), l || (l = await this.peekBufferForWriting(i, e)), !itt(i) || Lke(i) && l instanceof Ar || Lke(i) && a_d(i) && s?.atomic ? o = await this.doWriteUnbuffered(i, t, s, l) : await this.doWriteBuffered(i, t, s, l instanceof Ar ? $md(l) : l), this._onDidRunOperation.fire(new ott(t, 4));
      } catch (a) {
        throw new vA(D(2034, null, this.resourceForError(t), T9t(a).toString()), aM(a), s);
      }
      return o && typeof o.type == "number" ? this.toFileStat(i, t, o, void 0, !0, () => !1) : this.resolve(t, {
        resolveMetadata: !0
      });
    }
    async peekBufferForWriting(t, e) {
      let n;
      if (Lke(t) && !(e instanceof Ar)) {
        if (Hpn(e)) {
          const i = await Nmd(e, 3);
          i.ended ? n = Ar.concat(i.buffer) : n = i;
        } else n = RXy(e, i => Ar.concat(i), 3);
      } else n = e;
      return n;
    }
    async validateWriteFile(t, e, n, i) {
      const r = !!i?.unlock;
      if (r && !(t.capabilities & 8192)) throw new Error(D(2035, null, this.resourceForError(e)));
      if (!!i?.atomic) {
        if (!(t.capabilities & 32768)) throw new Error(D(2036, null, this.resourceForError(e)));
        if (!(t.capabilities & 2)) throw new Error(D(2037, null, this.resourceForError(e)));
        if (r) throw new Error(D(2038, null, this.resourceForError(e)));
      }
      let o;
      try {
        o = await t.stat(e);
      } catch {
        return Object.create(null);
      }
      if (!o || typeof o.type != "number") return Object.create(null);
      if ((o.type & R6.Directory) !== 0) throw new vA(D(2039, null, this.resourceForError(e)), 0, i);
      this.throwIfFileIsReadonly(e, o);
      let a;
      if (typeof i?.mtime == "number" && typeof i.etag == "string" && i.etag !== SAe && typeof o.mtime == "number" && typeof o.size == "number" && i.mtime < o.mtime && i.etag !== c_d({
        mtime: i.mtime,
        size: o.size
      })) {
        if (a = await this.peekBufferForWriting(t, n), a instanceof Ar && a.byteLength === o.size) try {
          const {
            value: l
          } = await this.readFile(e, {
            limits: {
              size: o.size
            }
          });
          if (a.equals(l)) return {
            stat: o,
            buffer: a
          };
        } catch {}
        throw new vA(D(2040, null), 3, i);
      }
      return {
        stat: o,
        buffer: a
      };
    }
    async readFile(t, e, n) {
      const i = await this.withReadProvider(t);
      return e?.atomic ? this.doReadFileAtomic(i, t, e, n) : this.doReadFile(i, t, e, n);
    }
    async doReadFileAtomic(t, e, n, i) {
      return new Promise((r, s) => {
        this.writeQueue.queueFor(e, async () => {
          try {
            const o = await this.doReadFile(t, e, n, i);
            r(o);
          } catch (o) {
            s(o);
          }
        }, this.getExtUri(t).providerExtUri);
      });
    }
    async doReadFile(t, e, n, i) {
      const r = await this.doReadFileStream(t, e, {
        ...n,
        preferUnbuffered: !0
      }, i);
      return {
        ...r,
        value: await aW(r.value)
      };
    }
    async readFileStream(t, e, n) {
      const i = await this.withReadProvider(t);
      return this.doReadFileStream(i, t, e, n);
    }
    async doReadFileStream(t, e, n, i) {
      const r = new Al(i);
      let s = n;
      $3o(t) && t.enforceAtomicReadFile?.(e) && (s = {
        ...n,
        atomic: !0
      });
      const o = this.validateReadFile(e, s).then(l => l, l => {
        throw r.dispose(!0), l;
      });
      let a;
      try {
        return typeof s?.etag == "string" && s.etag !== SAe && (await o), s?.atomic && $3o(t) || !(itt(t) || j3o(t)) || Lke(t) && s?.preferUnbuffered ? a = this.readFileUnbuffered(t, e, s) : j3o(t) ? a = this.readFileStreamed(t, e, r.token, s) : a = this.readFileBuffered(t, e, r.token, s), a.on("end", () => r.dispose()), a.on("error", () => r.dispose()), {
          ...(await o),
          value: a
        };
      } catch (l) {
        throw a && (await FMo(a)), this.restoreReadError(l, e, s);
      }
    }
    restoreReadError(t, e, n) {
      const i = D(2041, null, this.resourceForError(e), T9t(t).toString());
      return t instanceof Cmn ? new Cmn(i, t.stat, n) : t instanceof I9t ? new I9t(i, t.fileOperationResult, t.size, t.options) : new vA(i, aM(t), n);
    }
    readFileStreamed(t, e, n, i = Object.create(null)) {
      const r = t.readFileStream(e, i, n);
      return NXy(r, {
        data: s => s instanceof Ar ? s : Ar.wrap(s),
        error: s => this.restoreReadError(s, e, i)
      }, s => Ar.concat(s));
    }
    readFileBuffered(t, e, n, i = Object.create(null)) {
      const r = jMo();
      return K4x(t, e, r, s => s, {
        ...i,
        bufferSize: this.BUFFER_SIZE,
        errorTransformer: s => this.restoreReadError(s, e, i)
      }, n), r;
    }
    readFileUnbuffered(t, e, n) {
      const i = Qet(r => Ar.concat(r));
      return (async () => {
        try {
          let r;
          n?.atomic && $3o(t) ? r = await t.readFile(e, {
            atomic: !0
          }) : r = await t.readFile(e), typeof n?.position == "number" && (r = r.slice(n.position)), typeof n?.length == "number" && (r = r.slice(0, n.length)), this.validateReadFileLimits(e, r.byteLength, n), i.end(Ar.wrap(r));
        } catch (r) {
          i.error(r), i.end();
        }
      })(), i;
    }
    async validateReadFile(t, e) {
      const n = await this.resolve(t, {
        resolveMetadata: !0
      });
      if (n.isDirectory) throw new vA(D(2042, null, this.resourceForError(t)), 0, e);
      if (typeof e?.etag == "string" && e.etag !== SAe && e.etag === n.etag) throw new Cmn(D(2043, null), n, e);
      return this.validateReadFileLimits(t, n.size, e), n;
    }
    validateReadFileLimits(t, e, n) {
      if (typeof n?.limits?.size == "number" && e > n.limits.size) throw new I9t(D(2044, null, this.resourceForError(t)), 7, e, n);
    }
    async canMove(t, e, n) {
      return this.doCanMoveCopy(t, e, "move", n);
    }
    async canCopy(t, e, n) {
      return this.doCanMoveCopy(t, e, "copy", n);
    }
    async doCanMoveCopy(t, e, n, i) {
      if (t.toString() !== e.toString()) try {
        const r = n === "move" ? this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t) : await this.withReadProvider(t),
          s = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e);
        await this.doValidateMoveCopy(r, t, s, e, n, i);
      } catch (r) {
        return r;
      }
      return !0;
    }
    async move(t, e, n) {
      const i = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
        r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
        s = await this.doMoveCopy(i, t, r, e, "move", !!n),
        o = await this.resolve(e, {
          resolveMetadata: !0
        });
      return this._onDidRunOperation.fire(new ott(t, s === "move" ? 2 : 3, o)), o;
    }
    async copy(t, e, n) {
      const i = await this.withReadProvider(t),
        r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
        s = await this.doMoveCopy(i, t, r, e, "copy", !!n),
        o = await this.resolve(e, {
          resolveMetadata: !0
        });
      return this._onDidRunOperation.fire(new ott(t, s === "copy" ? 3 : 2, o)), o;
    }
    async doMoveCopy(t, e, n, i, r, s) {
      if (e.toString() === i.toString()) return r;
      const {
        exists: o,
        isSameResourceWithDifferentPathCase: a
      } = await this.doValidateMoveCopy(t, e, n, i, r, s);
      if (o && !a && s && (await this.del(i, {
        recursive: !0
      })), await this.mkdirp(n, this.getExtUri(n).providerExtUri.dirname(i)), r === "copy") {
        if (t === n && U3o(t)) await t.copy(e, i, {
          overwrite: s
        });else {
          const l = await this.resolve(e);
          l.isDirectory ? await this.doCopyFolder(t, l, n, i) : await this.doCopyFile(t, e, n, i);
        }
        return r;
      } else return t === n ? (await t.rename(e, i, {
        overwrite: s
      }), r) : (await this.doMoveCopy(t, e, n, i, "copy", s), await this.del(e, {
        recursive: !0
      }), "copy");
    }
    async doCopyFile(t, e, n, i) {
      if (itt(t) && itt(n)) return this.doPipeBuffered(t, e, n, i);
      if (itt(t) && Lke(n)) return this.doPipeBufferedToUnbuffered(t, e, n, i);
      if (Lke(t) && itt(n)) return this.doPipeUnbufferedToBuffered(t, e, n, i);
      if (Lke(t) && Lke(n)) return this.doPipeUnbuffered(t, e, n, i);
    }
    async doCopyFolder(t, e, n, i) {
      await n.mkdir(i), Array.isArray(e.children) && (await x_.settled(e.children.map(async r => {
        const s = this.getExtUri(n).providerExtUri.joinPath(i, r.name);
        return r.isDirectory ? this.doCopyFolder(t, await this.resolve(r.resource), n, s) : this.doCopyFile(t, r.resource, n, s);
      })));
    }
    async doValidateMoveCopy(t, e, n, i, r, s) {
      let o = !1;
      if (t === n) {
        const {
          providerExtUri: l,
          isPathCaseSensitive: c
        } = this.getExtUri(t);
        if (c || (o = l.isEqual(e, i)), o && r === "copy") throw new Error(D(2045, null, this.resourceForError(e), this.resourceForError(i)));
        if (!o && l.isEqualOrParent(i, e)) throw new Error(D(2046, null, this.resourceForError(e), this.resourceForError(i)));
      }
      const a = await this.exists(i);
      if (a && !o) {
        if (!s) throw new vA(D(2047, null, this.resourceForError(e), this.resourceForError(i)), 4);
        if (t === n) {
          const {
            providerExtUri: l
          } = this.getExtUri(t);
          if (l.isEqualOrParent(e, i)) throw new Error(D(2048, null, this.resourceForError(e), this.resourceForError(i)));
        }
      }
      return {
        exists: a,
        isSameResourceWithDifferentPathCase: o
      };
    }
    getExtUri(t) {
      const e = this.isPathCaseSensitive(t);
      return {
        providerExtUri: e ? Iu : h$e,
        isPathCaseSensitive: e
      };
    }
    isPathCaseSensitive(t) {
      return !!(t.capabilities & 1024);
    }
    async createFolder(t) {
      const e = this.throwIfFileSystemIsReadonly(await this.withProvider(t), t);
      await this.mkdirp(e, t);
      const n = await this.resolve(t, {
        resolveMetadata: !0
      });
      return this._onDidRunOperation.fire(new ott(t, 0, n)), n;
    }
    async mkdirp(t, e) {
      const n = [],
        {
          providerExtUri: i
        } = this.getExtUri(t);
      for (; !i.isEqual(e, i.dirname(e));) try {
        const r = await t.stat(e);
        if (!r || typeof r.type != "number") {
          n.push(i.basename(e)), e = i.dirname(e);
          continue;
        }
        if ((r.type & R6.Directory) === 0) throw new Error(D(2049, null, this.resourceForError(e)));
        break;
      } catch (r) {
        if (yAe(r) !== sk.FileNotFound) throw r;
        n.push(i.basename(e)), e = i.dirname(e);
      }
      for (let r = n.length - 1; r >= 0; r--) {
        e = i.joinPath(e, n[r]);
        try {
          await t.mkdir(e);
        } catch (s) {
          if (yAe(s) !== sk.FileExists) throw s;
        }
      }
    }
    async canDelete(t, e) {
      try {
        await this.doValidateDelete(t, e);
      } catch (n) {
        return n;
      }
      return !0;
    }
    async doValidateDelete(t, e) {
      const n = this.throwIfFileSystemIsReadonly(await this.withProvider(t), t),
        i = !!e?.useTrash;
      if (i && !(n.capabilities & 4096)) throw new Error(D(2050, null, this.resourceForError(t)));
      const r = e?.atomic;
      if (r && !(n.capabilities & 65536)) throw new Error(D(2051, null, this.resourceForError(t)));
      if (i && r) throw new Error(D(2052, null, this.resourceForError(t)));
      let s;
      try {
        s = await n.stat(t);
      } catch {}
      if (s) this.throwIfFileIsReadonly(t, s);else throw new vA(D(2053, null, this.resourceForError(t)), 1);
      if (!!!e?.recursive) {
        const a = await this.resolve(t);
        if (a.isDirectory && Array.isArray(a.children) && a.children.length > 0) throw new Error(D(2054, null, this.resourceForError(t)));
      }
      return n;
    }
    async del(t, e) {
      const n = await this.doValidateDelete(t, e);
      let i = e;
      if (oJy(n) && !i?.atomic) {
        const a = n.enforceAtomicDelete?.(t);
        a && (i = {
          ...e,
          atomic: a
        });
      }
      const r = !!i?.useTrash,
        s = !!i?.recursive,
        o = i?.atomic ?? !1;
      await n.delete(t, {
        recursive: s,
        useTrash: r,
        atomic: o
      }), this._onDidRunOperation.fire(new ott(t, 1));
    }
    async cloneFile(t, e) {
      const n = await this.withProvider(t),
        i = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e);
      if (!(n === i && this.getExtUri(n).providerExtUri.isEqual(t, e))) return n === i && o_d(n) ? n.cloneFile(t, e) : (await this.mkdirp(i, this.getExtUri(i).providerExtUri.dirname(e)), n === i && U3o(n) ? this.writeQueue.queueFor(t, () => n.copy(t, e, {
        overwrite: !0
      }), this.getExtUri(n).providerExtUri) : this.writeQueue.queueFor(t, () => this.doCopyFile(n, t, i, e), this.getExtUri(n).providerExtUri));
    }
    createWatcher(t, e) {
      return this.watch(t, {
        ...e,
        correlationId: Aer.WATCHER_CORRELATION_IDS++
      });
    }
    watch(t, e = {
      recursive: !1,
      excludes: []
    }) {
      const n = new Pt();
      let i = !1,
        r = () => {
          i = !0;
        };
      n.add(On(() => r())), (async () => {
        try {
          const o = await this.doWatch(t, e);
          i ? Bc(o) : r = () => Bc(o);
        } catch (o) {
          this.logService.error(o);
        }
      })();
      const s = e.correlationId;
      if (typeof s == "number") {
        const o = n.add(new Ze());
        return n.add(this.internalOnDidFilesChange.event(l => {
          l.correlates(s) && o.fire(l);
        })), {
          onDidChange: o.event,
          dispose: () => n.dispose()
        };
      }
      return n;
    }
    async doWatch(t, e) {
      const n = await this.withProvider(t),
        i = sR([this.getExtUri(n).providerExtUri.getComparisonKey(t), e]);
      let r = this.activeWatchers.get(i);
      return r || (r = {
        count: 0,
        disposable: n.watch(t, e)
      }, this.activeWatchers.set(i, r)), r.count += 1, On(() => {
        r && (r.count--, r.count === 0 && (Bc(r.disposable), this.activeWatchers.delete(i)));
      });
    }
    dispose() {
      this._disposingProviders = !0, this.providers.dispose(), super.dispose();
      for (const [, t] of this.activeWatchers) Bc(t.disposable);
      this.activeWatchers.clear();
    }
    async doWriteBuffered(t, e, n, i) {
      return this.writeQueue.queueFor(e, async () => {
        const r = await t.open(e, {
          create: !0,
          unlock: n?.unlock ?? !1
        });
        try {
          Hpn(i) || OMo(i) ? await this.doWriteStreamBufferedQueued(t, r, i) : await this.doWriteReadableBufferedQueued(t, r, i);
        } catch (s) {
          throw T9t(s);
        } finally {
          await t.close(r);
        }
      }, this.getExtUri(t).providerExtUri);
    }
    async doWriteStreamBufferedQueued(t, e, n) {
      let i = 0,
        r;
      if (OMo(n)) {
        if (n.buffer.length > 0) {
          const s = Ar.concat(n.buffer);
          await this.doWriteBuffer(t, e, s, s.byteLength, i, 0), i += s.byteLength;
        }
        if (n.ended) return;
        r = n.stream;
      } else r = n;
      return new Promise((s, o) => {
        Zet(r, {
          onData: async a => {
            r.pause();
            try {
              await this.doWriteBuffer(t, e, a, a.byteLength, i, 0);
            } catch (l) {
              return o(l);
            }
            i += a.byteLength, setTimeout(() => r.resume());
          },
          onError: a => o(a),
          onEnd: () => s()
        });
      });
    }
    async doWriteReadableBufferedQueued(t, e, n) {
      let i = 0,
        r;
      for (; (r = n.read()) !== null;) await this.doWriteBuffer(t, e, r, r.byteLength, i, 0), i += r.byteLength;
    }
    async doWriteBuffer(t, e, n, i, r, s) {
      let o = 0;
      for (; o < i;) {
        const a = await t.write(e, r + o, n.buffer, s + o, i - o);
        o += a;
      }
    }
    async doWriteUnbuffered(t, e, n, i) {
      let r;
      return await this.writeQueue.queueFor(e, async () => {
        r = await this.doWriteUnbufferedQueued(t, e, n, i);
      }, this.getExtUri(t).providerExtUri), r;
    }
    async doWriteUnbufferedQueued(t, e, n, i) {
      let r;
      return i instanceof Ar ? r = i : Hpn(i) ? r = await aW(i) : OMo(i) ? r = await GXy(i) : r = jmd(i), t.writeFile(e, r.buffer, {
        create: !0,
        overwrite: !0,
        unlock: n?.unlock ?? !1,
        atomic: n?.atomic ?? !1
      });
    }
    async doPipeBuffered(t, e, n, i) {
      return this.writeQueue.queueFor(i, () => this.doPipeBufferedQueued(t, e, n, i), this.getExtUri(n).providerExtUri);
    }
    async doPipeBufferedQueued(t, e, n, i) {
      let r, s;
      try {
        r = await t.open(e, {
          create: !1
        }), s = await n.open(i, {
          create: !0,
          unlock: !1
        });
        const o = Ar.alloc(this.BUFFER_SIZE);
        let a = 0,
          l = 0,
          c = 0;
        do c = await t.read(r, a, o.buffer, l, o.byteLength - l), await this.doWriteBuffer(n, s, o, c, a, l), a += c, l += c, l === o.byteLength && (l = 0); while (c > 0);
      } catch (o) {
        throw T9t(o);
      } finally {
        await x_.settled([typeof r == "number" ? t.close(r) : Promise.resolve(), typeof s == "number" ? n.close(s) : Promise.resolve()]);
      }
    }
    async doPipeUnbuffered(t, e, n, i) {
      return this.writeQueue.queueFor(i, () => this.doPipeUnbufferedQueued(t, e, n, i), this.getExtUri(n).providerExtUri);
    }
    async doPipeUnbufferedQueued(t, e, n, i) {
      await n.writeFile(i, await t.readFile(e), {
        create: !0,
        overwrite: !0,
        unlock: !1,
        atomic: !1
      });
    }
    async doPipeUnbufferedToBuffered(t, e, n, i) {
      return this.writeQueue.queueFor(i, () => this.doPipeUnbufferedToBufferedQueued(t, e, n, i), this.getExtUri(n).providerExtUri);
    }
    async doPipeUnbufferedToBufferedQueued(t, e, n, i) {
      const r = await n.open(i, {
        create: !0,
        unlock: !1
      });
      try {
        const s = await t.readFile(e);
        await this.doWriteBuffer(n, r, Ar.wrap(s), s.byteLength, 0, 0);
      } catch (s) {
        throw T9t(s);
      } finally {
        await n.close(r);
      }
    }
    async doPipeBufferedToUnbuffered(t, e, n, i) {
      const r = await aW(this.readFileBuffered(t, e, Qs.None));
      await this.doWriteUnbuffered(n, i, void 0, r);
    }
    throwIfFileSystemIsReadonly(t, e) {
      if (t.capabilities & 2048) throw new vA(D(2055, null, this.resourceForError(e)), 6);
      return t;
    }
    throwIfFileIsReadonly(t, e) {
      if ((e.permissions ?? 0) & rtt.Readonly) throw new vA(D(2056, null, this.resourceForError(t)), 6);
    }
    resourceForError(t) {
      return t.scheme === Mt.file ? t.fsPath : t.toString(!0);
    }
    async realpath(t) {
      try {
        const e = await this.withProvider(t);
        return "realpath" in e && typeof e.realpath == "function" ? e.realpath(t) : t;
      } catch {
        return t;
      }
    }
  };
Aer.WATCHER_CORRELATION_IDS = 0, Aer = Ae([F(0, Ni)], Aer);
var J4x = class extends Pt {
  constructor(t) {
    super(), this.provider = t;
  }
};
fs(), E(), bi(), Ve(), Yi(), Ri(), Sn(), E(), za(), nT(), bi(), qt(), Ve(), FOe(), Sn(), ta(), fs(), E(), WB(), Ve(), Gl(), Ri(), Sn(), fs();
function e9x(t) {
  return t.recursive === !0;
}
var Xny = class Tgy extends at {
  constructor(e, n, i, r) {
    super(), this.onFileChanges = e, this.onLogMessage = n, this.verboseLogging = i, this.options = r, this.watcherDisposables = this._register(new ei()), this.requests = void 0, this.restartCounter = 0;
  }
  init() {
    const e = new Pt();
    this.watcherDisposables.value = e, this.watcher = this.createWatcher(e), this.watcher.setVerboseLogging(this.verboseLogging), e.add(this.watcher.onDidChangeFile(n => this.onFileChanges(n))), e.add(this.watcher.onDidLogMessage(n => this.onLogMessage(n))), e.add(this.watcher.onDidError(n => this.onError(n.error, n.request)));
  }
  onError(e, n) {
    this._store.isDisposed || (this.canRestart(e, n) ? this.restartCounter < Tgy.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${e}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${e}`) : this.error(e));
  }
  canRestart(e, n) {
    return !(!this.options.restartOnError || n || e.indexOf("No space left on device") !== -1 || e.indexOf("EMFILE") !== -1);
  }
  restart(e) {
    this.restartCounter++, this.init(), this.watch(e);
  }
  async watch(e) {
    this.requests = e, await this.watcher?.watch(e);
  }
  async setVerboseLogging(e) {
    this.verboseLogging = e, await this.watcher?.setVerboseLogging(e);
  }
  error(e) {
    this.onLogMessage({
      type: "error",
      message: `[File Watcher (${this.options.type})] ${e}`
    });
  }
  trace(e) {
    this.onLogMessage({
      type: "trace",
      message: `[File Watcher (${this.options.type})] ${e}`
    });
  }
  dispose() {
    return this.watcher = void 0, super.dispose();
  }
};
Xny.MAX_RESTARTS = 5;
var t9x = Xny,
  n9x = class extends t9x {
    constructor(t, e, n) {
      super(t, e, n, {
        type: "universal",
        restartOnError: !0
      });
    }
  };
function Hdu(t) {
  return t.map(e => ({
    type: e.type,
    resource: st.revive(e.resource),
    cId: e.cId
  }));
}
var i9x = "localFilesystem",
  Qny = class extends at {
    constructor(t, e) {
      super(), this.channel = t, this.extraCapabilities = e, this.onDidChangeCapabilities = sn.None, this._onDidChange = this._register(new Ze()), this.onDidChangeFile = this._onDidChange.event, this._onDidWatchError = this._register(new Ze()), this.onDidWatchError = this._onDidWatchError.event, this.sessionId = xi(), this.watches = new Map(), this.registerFileChangeListeners();
    }
    get capabilities() {
      return this._capabilities || (this._capabilities = 516126, this.extraCapabilities.pathCaseSensitive && (this._capabilities |= 1024), this.extraCapabilities.trash && (this._capabilities |= 4096)), this._capabilities;
    }
    stat(t) {
      return this.channel.call("stat", [t]);
    }
    readdir(t) {
      return this.channel.call("readdir", [t]);
    }
    readdirWithMetadata(t) {
      return this.channel.call("readdirWithMetadata", [t]);
    }
    realpath(t) {
      return this.channel.call("realpath", [t]).then(e => st.revive(e));
    }
    async readFile(t, e) {
      const {
        buffer: n
      } = await this.channel.call("readFile", [t, e]);
      return n;
    }
    readFileStream(t, e, n) {
      const i = Qet(s => Ar.concat(s.map(o => Ar.wrap(o))).buffer),
        r = new Pt();
      return r.add(this.channel.listen("readFileStream", [t, e])(s => {
        if (s instanceof Ar) i.write(s.buffer);else {
          if (s === "end") i.end();else {
            let o;
            if (s instanceof Error) o = s;else {
              const a = s;
              o = cW(a.message ?? Gg(a), a.code ?? sk.Unknown);
            }
            i.error(o), i.end();
          }
          r.dispose();
        }
      })), r.add(n.onCancellationRequested(() => {
        i.error(DOe()), i.end(), r.dispose();
      })), i;
    }
    writeFile(t, e, n) {
      return this.channel.call("writeFile", [t, Ar.wrap(e), n]);
    }
    open(t, e) {
      return this.channel.call("open", [t, e]);
    }
    close(t) {
      return this.channel.call("close", [t]);
    }
    async read(t, e, n, i, r) {
      const [s, o] = await this.channel.call("read", [t, e, r]);
      return n.set(s.buffer.slice(0, o), i), o;
    }
    write(t, e, n, i, r) {
      return this.channel.call("write", [t, e, Ar.wrap(n), i, r]);
    }
    mkdir(t) {
      return this.channel.call("mkdir", [t]);
    }
    delete(t, e) {
      return this.channel.call("delete", [t, e]);
    }
    rename(t, e, n) {
      return this.channel.call("rename", [t, e, n]);
    }
    copy(t, e, n) {
      return this.channel.call("copy", [t, e, n]);
    }
    cloneFile(t, e) {
      return this.channel.call("cloneFile", [t, e]);
    }
    registerFileChangeListeners() {
      this._register(this.channel.listen("fileChange", [this.sessionId])(t => {
        if (Array.isArray(t)) {
          const e = t;
          this._onDidChange.fire(Hdu(e));
        } else {
          const e = t;
          this._onDidWatchError.fire(e);
        }
      }));
    }
    watch(t, e) {
      const n = xi();
      return this.watches.set(n, {
        resource: t,
        opts: e
      }), this.channel.call("watch", [this.sessionId, n, t, e]), On(() => {
        this.watches.delete(n), this.channel.call("unwatch", [this.sessionId, n]);
      });
    }
    replayWatches() {
      for (const [t, {
        resource: e,
        opts: n
      }] of this.watches) this.channel.call("watch", [this.sessionId, t, e, n]);
    }
  },
  r9x = "remoteFilesystem",
  s9x = class Egy extends Qny {
    static register(e, n, i) {
      const r = e.getConnection();
      if (!r) return at.None;
      const s = new Pt(),
        o = st.from({
          scheme: Mt.vscodeRemote
        });
      let a;
      const l = () => n.hasProvider(o) ? Promise.resolve() : a || (a = (async () => {
        try {
          const c = await e.getRawEnvironment();
          c ? n.hasProvider(o) || n.registerProvider(Mt.vscodeRemote, s.add(new Egy(c, r))) : i.error("Cannot register remote filesystem provider. Remote environment doesnot exist.");
        } catch (c) {
          i.error("Cannot register remote filesystem provider. Error while fetching remote environment.", sg(c));
        } finally {
          a = void 0;
        }
      })(), a);
      return l(), s.add(n.onWillActivateFileSystemProvider(c => {
        c.scheme === Mt.vscodeRemote && c.join(l());
      })), s;
    }
    constructor(e, n) {
      super(n.getChannel(r9x), {
        pathCaseSensitive: e.os === Ju.Linux
      });
      let i = n.reconnectionToken;
      this._register(n.onDidStateChange(r => {
        r.type === 4 && r.reconnectionToken !== i && (i = r.reconnectionToken, this.replayWatches());
      }));
    }
  };
E(), Rr(), za(), Xn();