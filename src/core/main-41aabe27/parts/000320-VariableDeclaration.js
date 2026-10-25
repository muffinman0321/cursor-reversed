var T4e,
  Pgt = g({
    "mdc.js"() {
      "use strict";

      p(), T4e = `---
alwaysApply: true
---
`;
    }
  }),
  Sm,
  k4e,
  Ngt = g({
    "fileService.js"() {
      "use strict";

      p(), $n(), le(), at(), Nt(), re(), so(), oT(), j(), _c(), $e(), ua(), Ft(), Kl(), Le(), Wt(), Gj(), te(), Ge(), Pgt(), Sm = class extends Y {
        constructor(e) {
          super(), this.logService = e, this.BUFFER_SIZE = 256 * 1024, this._onDidChangeFileSystemProviderRegistrations = this._register(new N()), this.onDidChangeFileSystemProviderRegistrations = this._onDidChangeFileSystemProviderRegistrations.event, this._onWillActivateFileSystemProvider = this._register(new N()), this.onWillActivateFileSystemProvider = this._onWillActivateFileSystemProvider.event, this._onDidChangeFileSystemProviderCapabilities = this._register(new N()), this.onDidChangeFileSystemProviderCapabilities = this._onDidChangeFileSystemProviderCapabilities.event, this.providers = new ii(), this._disposingProviders = !1, this._onDidRunOperation = this._register(new N()), this.onDidRunOperation = this._onDidRunOperation.event, this.internalOnDidFilesChange = this._register(new N()), this._onDidUncorrelatedFilesChange = this._register(new N()), this.onDidFilesChange = this._onDidUncorrelatedFilesChange.event, this._onDidWatchError = this._register(new N()), this.onDidWatchError = this._onDidWatchError.event, this.activeWatchers = new Map(), this.writeQueue = this._register(new w0());
        }
        get isDisposed() {
          return this._store.isDisposed;
        }
        registerNotebookCellChecker(e) {
          return this.notebookCellExistsChecker = e, ge(() => {
            this.notebookCellExistsChecker = void 0;
          });
        }
        registerProvider(e, t) {
          if (this.providers.has(e)) throw new Error(`A filesystem provider for the scheme '${e}' is already registered.`);
          Pt(`code/registerFilesystem/${e}`);
          const n = new k4e(t);
          n.add(t.onDidChangeFile(s => {
            const i = new D8(s, !this.isPathCaseSensitive(t));
            this.internalOnDidFilesChange.fire(i), i.hasCorrelation() || this._onDidUncorrelatedFilesChange.fire(i);
          })), typeof t.onDidWatchError == "function" && n.add(t.onDidWatchError(s => this._onDidWatchError.fire(new Error(s)))), n.add(t.onDidChangeCapabilities(() => this._onDidChangeFileSystemProviderCapabilities.fire({
            provider: t,
            scheme: e
          }))), this.providers.set(e, n), this._onDidChangeFileSystemProviderRegistrations.fire({
            added: !0,
            scheme: e,
            provider: t
          });
          const r = ge(() => this.unregisterProvider(e));
          return n.add(r), r;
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
            join(n) {
              t.push(n);
            }
          }), !this.providers.has(e) && (await Zn.settled(t));
        }
        async canHandleResource(e) {
          return await this.activateProvider(e.scheme), this.hasProvider(e);
        }
        hasProvider(e) {
          return this.providers.has(e.scheme);
        }
        hasCapability(e, t) {
          const n = this.getProvider(e.scheme);
          return !!(n && n.capabilities & t);
        }
        listCapabilities() {
          return ec.map(this.providers, ([e, t]) => ({
            scheme: e,
            capabilities: t.provider.capabilities
          }));
        }
        async withProvider(e) {
          if (!O3(e)) throw new fr(E(2029, null, this.resourceForError(e)), 8);
          await this.activateProvider(e.scheme);
          const t = this.getProvider(e.scheme);
          if (!t) {
            const n = new bi();
            throw n.message = E(2030, null, e.toString()), n;
          }
          return t;
        }
        async withReadProvider(e) {
          const t = await this.withProvider(e);
          if (ao(t) || Os(t) || _C(t)) return t;
          throw new Error(`Filesystem provider for scheme '${e.scheme}' neither has FileReadWrite, FileReadStream nor FileOpenReadWriteClose capability which is needed for the read operation.`);
        }
        async withWriteProvider(e) {
          const t = await this.withProvider(e);
          if (ao(t) || Os(t)) return t;
          throw new Error(`Filesystem provider for scheme '${e.scheme}' neither has FileReadWrite nor FileOpenReadWriteClose capability which is needed for the write operation.`);
        }
        async resolve(e, t) {
          try {
            return await this.doResolveFile(e, t);
          } catch (n) {
            throw ak(n) === un.FileNotFound ? new fr(E(2031, null, this.resourceForError(e)), 1) : vc(n);
          }
        }
        async doResolveFile(e, t) {
          const n = await this.withProvider(e),
            r = this.isPathCaseSensitive(n),
            s = t?.resolveTo,
            i = t?.resolveSingleChildDescendants,
            a = t?.resolveMetadata,
            o = await n.stat(e);
          let l;
          return this.toFileStat(n, e, o, void 0, !!a, (d, u) => (l || (l = Sa.forUris(() => !r), l.set(e, !0), s && l.fill(!0, s)), l.get(d.resource) || l.findSuperstr(d.resource.with({
            query: null,
            fragment: null
          })) ? !0 : d.isDirectory && i ? u === 1 : !1));
        }
        async toFileStat(e, t, n, r, s, i) {
          if (!n || typeof n.type != "number") throw Ls(E(2032, null), un.Unknown);
          const {
              providerExtUri: a
            } = this.getExtUri(e),
            o = {
              resource: t,
              name: a.basename(t),
              isFile: (n.type & qn.File) !== 0,
              isDirectory: (n.type & qn.Directory) !== 0,
              isSymbolicLink: (n.type & qn.SymbolicLink) !== 0,
              mtime: n.mtime,
              ctime: n.ctime,
              size: n.size,
              readonly: !!((n.permissions ?? 0) & vd.Readonly) || !!(e.capabilities & 2048),
              locked: !!((n.permissions ?? 0) & vd.Locked),
              etag: P8({
                mtime: n.mtime,
                size: n.size
              }),
              children: void 0
            };
          if (o.isDirectory && i(o, r)) {
            try {
              const l = s && gC(e),
                d = l ? await e.readdirWithMetadata(t) : (await e.readdir(t)).map(([f, v]) => [f, {
                  type: v
                }]),
                u = s && !l ? new Qa(ok) : void 0,
                m = await Zn.settled(d.map(async ([f, v]) => {
                  try {
                    const T = a.joinPath(t, f),
                      S = u ? await u.queue(() => e.stat(T)) : v;
                    return await this.toFileStat(e, T, S, d.length, s, i);
                  } catch (T) {
                    return this.logService.trace(T), null;
                  }
                }));
              o.children = bn(m);
            } catch (l) {
              this.logService.trace(l), o.children = [];
            }
            return o;
          }
          return o;
        }
        async resolveAll(e) {
          return Zn.settled(e.map(async t => {
            try {
              return {
                stat: await this.doResolveFile(t.resource, t.options),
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
        async stat(e) {
          const t = await this.withProvider(e),
            n = await t.stat(e);
          return this.toFileStat(t, e, n, void 0, !0, () => !1);
        }
        async exists(e) {
          if (e.scheme === $.vscodeNotebookCell) return this.notebookCellExistsChecker ? await this.notebookCellExistsChecker(e) : (console.log(`[fileService.exists] Can't check if notebook cell exists: ${e.toString()}`), !1);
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
          } catch (n) {
            return n;
          }
          return !0;
        }
        async doValidateCreateFile(e, t) {
          if (!t?.overwrite && (await this.exists(e))) throw new fr(E(2033, null, this.resourceForError(e)), 3, t);
        }
        async createFile(e, t = ie.fromString(""), n) {
          Mgt(e) && t.toString().trim() === "" && (t = ie.fromString(T4e)), await this.doValidateCreateFile(e, n);
          const r = await this.writeFile(e, t);
          return this._onDidRunOperation.fire(new Tc(e, 0, r)), r;
        }
        async writeFile(e, t, n) {
          const r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
            {
              providerExtUri: s
            } = this.getExtUri(r);
          let i = n;
          if (M8(r) && !i?.atomic) {
            const o = r.enforceAtomicWriteFile?.(e);
            o && (i = {
              ...n,
              atomic: o
            });
          }
          let a;
          try {
            let {
              stat: o,
              buffer: l
            } = await this.validateWriteFile(r, e, t, i);
            o || (await this.mkdirp(r, s.dirname(e))), l || (l = await this.peekBufferForWriting(r, t)), !ao(r) || Os(r) && l instanceof ie || Os(r) && M8(r) && i?.atomic ? a = await this.doWriteUnbuffered(r, e, i, l) : await this.doWriteBuffered(r, e, i, l instanceof ie ? N3e(l) : l), this._onDidRunOperation.fire(new Tc(e, 4));
          } catch (o) {
            throw new fr(E(2034, null, this.resourceForError(e), vc(o).toString()), li(o), i);
          }
          return a && typeof a.type == "number" ? this.toFileStat(r, e, a, void 0, !0, () => !1) : this.resolve(e, {
            resolveMetadata: !0
          });
        }
        async peekBufferForWriting(e, t) {
          let n;
          if (Os(e) && !(t instanceof ie)) {
            if (gT(t)) {
              const r = await S3e(t, 3);
              r.ended ? n = ie.concat(r.buffer) : n = r;
            } else n = k3e(t, r => ie.concat(r), 3);
          } else n = t;
          return n;
        }
        async validateWriteFile(e, t, n, r) {
          const s = !!r?.unlock;
          if (s && !(e.capabilities & 8192)) throw new Error(E(2035, null, this.resourceForError(t)));
          if (!!r?.atomic) {
            if (!(e.capabilities & 32768)) throw new Error(E(2036, null, this.resourceForError(t)));
            if (!(e.capabilities & 2)) throw new Error(E(2037, null, this.resourceForError(t)));
            if (s) throw new Error(E(2038, null, this.resourceForError(t)));
          }
          let a;
          try {
            a = await e.stat(t);
          } catch {
            return Object.create(null);
          }
          if (!a || typeof a.type != "number") return Object.create(null);
          if ((a.type & qn.Directory) !== 0) throw new fr(E(2039, null, this.resourceForError(t)), 0, r);
          this.throwIfFileIsReadonly(t, a);
          let o;
          if (typeof r?.mtime == "number" && typeof r.etag == "string" && r.etag !== mk && typeof a.mtime == "number" && typeof a.size == "number" && r.mtime < a.mtime && r.etag !== P8({
            mtime: r.mtime,
            size: a.size
          })) {
            if (o = await this.peekBufferForWriting(e, n), o instanceof ie && o.byteLength === a.size) try {
              const {
                value: l
              } = await this.readFile(t, {
                limits: {
                  size: a.size
                }
              });
              if (o.equals(l)) return {
                stat: a,
                buffer: o
              };
            } catch {}
            throw new fr(E(2040, null), 3, r);
          }
          return {
            stat: a,
            buffer: o
          };
        }
        async readFile(e, t, n) {
          const r = await this.withReadProvider(e);
          return t?.atomic ? this.doReadFileAtomic(r, e, t, n) : this.doReadFile(r, e, t, n);
        }
        async doReadFileAtomic(e, t, n, r) {
          return new Promise((s, i) => {
            this.writeQueue.queueFor(t, async () => {
              try {
                const a = await this.doReadFile(e, t, n, r);
                s(a);
              } catch (a) {
                i(a);
              }
            }, this.getExtUri(e).providerExtUri);
          });
        }
        async doReadFile(e, t, n, r) {
          const s = await this.doReadFileStream(e, t, {
            ...n,
            preferUnbuffered: !0
          }, r);
          return {
            ...s,
            value: await rp(s.value)
          };
        }
        async readFileStream(e, t, n) {
          const r = await this.withReadProvider(e);
          return this.doReadFileStream(r, e, t, n);
        }
        async doReadFileStream(e, t, n, r) {
          const s = new pr(r);
          let i = n;
          vC(e) && e.enforceAtomicReadFile?.(t) && (i = {
            ...n,
            atomic: !0
          });
          const a = this.validateReadFile(t, i).then(l => l, l => {
            throw s.dispose(!0), l;
          });
          let o;
          try {
            return typeof i?.etag == "string" && i.etag !== mk && (await a), i?.atomic && vC(e) || !(ao(e) || _C(e)) || Os(e) && i?.preferUnbuffered ? o = this.readFileUnbuffered(e, t, i) : _C(e) ? o = this.readFileStreamed(e, t, s.token, i) : o = this.readFileBuffered(e, t, s.token, i), o.on("end", () => s.dispose()), o.on("error", () => s.dispose()), {
              ...(await a),
              value: o
            };
          } catch (l) {
            throw o && (await KF(o)), this.restoreReadError(l, t, i);
          }
        }
        restoreReadError(e, t, n) {
          const r = E(2041, null, this.resourceForError(t), vc(e).toString());
          return e instanceof dk ? new dk(r, e.stat, n) : e instanceof lk ? new lk(r, e.fileOperationResult, e.size, e.options) : new fr(r, li(e), n);
        }
        readFileStreamed(e, t, n, r = Object.create(null)) {
          const s = e.readFileStream(t, r, n);
          return zF(s, {
            data: i => i instanceof ie ? i : ie.wrap(i),
            error: i => this.restoreReadError(i, t, r)
          }, i => ie.concat(i));
        }
        readFileBuffered(e, t, n, r = Object.create(null)) {
          const s = L3e();
          return Bj(e, t, s, i => i, {
            ...r,
            bufferSize: this.BUFFER_SIZE,
            errorTransformer: i => this.restoreReadError(i, t, r)
          }, n), s;
        }
        readFileUnbuffered(e, t, n) {
          const r = fT(s => ie.concat(s));
          return (async () => {
            try {
              let s;
              n?.atomic && vC(e) ? s = await e.readFile(t, {
                atomic: !0
              }) : s = await e.readFile(t), typeof n?.position == "number" && (s = s.slice(n.position)), typeof n?.length == "number" && (s = s.slice(0, n.length)), this.validateReadFileLimits(t, s.byteLength, n), r.end(ie.wrap(s));
            } catch (s) {
              r.error(s), r.end();
            }
          })(), r;
        }
        async validateReadFile(e, t) {
          const n = await this.resolve(e, {
            resolveMetadata: !0
          });
          if (n.isDirectory) throw new fr(E(2042, null, this.resourceForError(e)), 0, t);
          if (typeof t?.etag == "string" && t.etag !== mk && t.etag === n.etag) throw new dk(E(2043, null), n, t);
          return this.validateReadFileLimits(e, n.size, t), n;
        }
        validateReadFileLimits(e, t, n) {
          if (typeof n?.limits?.size == "number" && t > n.limits.size) throw new lk(E(2044, null, this.resourceForError(e)), 7, t, n);
        }
        async canMove(e, t, n) {
          return this.doCanMoveCopy(e, t, "move", n);
        }
        async canCopy(e, t, n) {
          return this.doCanMoveCopy(e, t, "copy", n);
        }
        async doCanMoveCopy(e, t, n, r) {
          if (e.toString() !== t.toString()) try {
            const s = n === "move" ? this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e) : await this.withReadProvider(e),
              i = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t);
            await this.doValidateMoveCopy(s, e, i, t, n, r);
          } catch (s) {
            return s;
          }
          return !0;
        }
        async move(e, t, n) {
          const r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
            s = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
            i = await this.doMoveCopy(r, e, s, t, "move", !!n),
            a = await this.resolve(t, {
              resolveMetadata: !0
            });
          return this._onDidRunOperation.fire(new Tc(e, i === "move" ? 2 : 3, a)), a;
        }
        async copy(e, t, n) {
          const r = await this.withReadProvider(e),
            s = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
            i = await this.doMoveCopy(r, e, s, t, "copy", !!n),
            a = await this.resolve(t, {
              resolveMetadata: !0
            });
          return this._onDidRunOperation.fire(new Tc(e, i === "copy" ? 3 : 2, a)), a;
        }
        async doMoveCopy(e, t, n, r, s, i) {
          if (t.toString() === r.toString()) return s;
          const {
            exists: a,
            isSameResourceWithDifferentPathCase: o
          } = await this.doValidateMoveCopy(e, t, n, r, s, i);
          if (a && !o && i && (await this.del(r, {
            recursive: !0
          })), await this.mkdirp(n, this.getExtUri(n).providerExtUri.dirname(r)), s === "copy") {
            if (e === n && fC(e)) await e.copy(t, r, {
              overwrite: i
            });else {
              const l = await this.resolve(t);
              l.isDirectory ? await this.doCopyFolder(e, l, n, r) : await this.doCopyFile(e, t, n, r);
            }
            return s;
          } else return e === n ? (await e.rename(t, r, {
            overwrite: i
          }), s) : (await this.doMoveCopy(e, t, n, r, "copy", i), await this.del(t, {
            recursive: !0
          }), "copy");
        }
        async doCopyFile(e, t, n, r) {
          if (ao(e) && ao(n)) return this.doPipeBuffered(e, t, n, r);
          if (ao(e) && Os(n)) return this.doPipeBufferedToUnbuffered(e, t, n, r);
          if (Os(e) && ao(n)) return this.doPipeUnbufferedToBuffered(e, t, n, r);
          if (Os(e) && Os(n)) return this.doPipeUnbuffered(e, t, n, r);
        }
        async doCopyFolder(e, t, n, r) {
          await n.mkdir(r), Array.isArray(t.children) && (await Zn.settled(t.children.map(async s => {
            const i = this.getExtUri(n).providerExtUri.joinPath(r, s.name);
            return s.isDirectory ? this.doCopyFolder(e, await this.resolve(s.resource), n, i) : this.doCopyFile(e, s.resource, n, i);
          })));
        }
        async doValidateMoveCopy(e, t, n, r, s, i) {
          let a = !1;
          if (e === n) {
            const {
              providerExtUri: l,
              isPathCaseSensitive: d
            } = this.getExtUri(e);
            if (d || (a = l.isEqual(t, r)), a && s === "copy") throw new Error(E(2045, null, this.resourceForError(t), this.resourceForError(r)));
            if (!a && l.isEqualOrParent(r, t)) throw new Error(E(2046, null, this.resourceForError(t), this.resourceForError(r)));
          }
          const o = await this.exists(r);
          if (o && !a) {
            if (!i) throw new fr(E(2047, null, this.resourceForError(t), this.resourceForError(r)), 4);
            if (e === n) {
              const {
                providerExtUri: l
              } = this.getExtUri(e);
              if (l.isEqualOrParent(t, r)) throw new Error(E(2048, null, this.resourceForError(t), this.resourceForError(r)));
            }
          }
          return {
            exists: o,
            isSameResourceWithDifferentPathCase: a
          };
        }
        getExtUri(e) {
          const t = this.isPathCaseSensitive(e);
          return {
            providerExtUri: t ? rt : f0,
            isPathCaseSensitive: t
          };
        }
        isPathCaseSensitive(e) {
          return !!(e.capabilities & 1024);
        }
        async createFolder(e) {
          const t = this.throwIfFileSystemIsReadonly(await this.withProvider(e), e);
          await this.mkdirp(t, e);
          const n = await this.resolve(e, {
            resolveMetadata: !0
          });
          return this._onDidRunOperation.fire(new Tc(e, 0, n)), n;
        }
        async mkdirp(e, t) {
          const n = [],
            {
              providerExtUri: r
            } = this.getExtUri(e);
          for (; !r.isEqual(t, r.dirname(t));) try {
            const s = await e.stat(t);
            if (!s || typeof s.type != "number") {
              n.push(r.basename(t)), t = r.dirname(t);
              continue;
            }
            if ((s.type & qn.Directory) === 0) throw new Error(E(2049, null, this.resourceForError(t)));
            break;
          } catch (s) {
            if (ak(s) !== un.FileNotFound) throw s;
            n.push(r.basename(t)), t = r.dirname(t);
          }
          for (let s = n.length - 1; s >= 0; s--) {
            t = r.joinPath(t, n[s]);
            try {
              await e.mkdir(t);
            } catch (i) {
              if (ak(i) !== un.FileExists) throw i;
            }
          }
        }
        async canDelete(e, t) {
          try {
            await this.doValidateDelete(e, t);
          } catch (n) {
            return n;
          }
          return !0;
        }
        async doValidateDelete(e, t) {
          const n = this.throwIfFileSystemIsReadonly(await this.withProvider(e), e),
            r = !!t?.useTrash;
          if (r && !(n.capabilities & 4096)) throw new Error(E(2050, null, this.resourceForError(e)));
          const s = t?.atomic;
          if (s && !(n.capabilities & 65536)) throw new Error(E(2051, null, this.resourceForError(e)));
          if (r && s) throw new Error(E(2052, null, this.resourceForError(e)));
          let i;
          try {
            i = await n.stat(e);
          } catch {}
          if (i) this.throwIfFileIsReadonly(e, i);else throw new fr(E(2053, null, this.resourceForError(e)), 1);
          if (!!!t?.recursive) {
            const o = await this.resolve(e);
            if (o.isDirectory && Array.isArray(o.children) && o.children.length > 0) throw new Error(E(2054, null, this.resourceForError(e)));
          }
          return n;
        }
        async del(e, t) {
          const n = await this.doValidateDelete(e, t);
          let r = t;
          if (H8e(n) && !r?.atomic) {
            const o = n.enforceAtomicDelete?.(e);
            o && (r = {
              ...t,
              atomic: o
            });
          }
          const s = !!r?.useTrash,
            i = !!r?.recursive,
            a = r?.atomic ?? !1;
          await n.delete(e, {
            recursive: i,
            useTrash: s,
            atomic: a
          }), this._onDidRunOperation.fire(new Tc(e, 1));
        }
        async cloneFile(e, t) {
          const n = await this.withProvider(e),
            r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t);
          if (!(n === r && this.getExtUri(n).providerExtUri.isEqual(e, t))) return n === r && A8(n) ? n.cloneFile(e, t) : (await this.mkdirp(r, this.getExtUri(r).providerExtUri.dirname(t)), n === r && fC(n) ? this.writeQueue.queueFor(e, () => n.copy(e, t, {
            overwrite: !0
          }), this.getExtUri(n).providerExtUri) : this.writeQueue.queueFor(e, () => this.doCopyFile(n, e, r, t), this.getExtUri(n).providerExtUri));
        }
        createWatcher(e, t) {
          return this.watch(e, {
            ...t,
            correlationId: Sm.WATCHER_CORRELATION_IDS++
          });
        }
        watch(e, t = {
          recursive: !1,
          excludes: []
        }) {
          const n = new Te();
          let r = !1,
            s = () => {
              r = !0;
            };
          n.add(ge(() => s())), (async () => {
            try {
              const a = await this.doWatch(e, t);
              r ? wr(a) : s = () => wr(a);
            } catch (a) {
              this.logService.error(a);
            }
          })();
          const i = t.correlationId;
          if (typeof i == "number") {
            const a = n.add(new N());
            return n.add(this.internalOnDidFilesChange.event(l => {
              l.correlates(i) && a.fire(l);
            })), {
              onDidChange: a.event,
              dispose: () => n.dispose()
            };
          }
          return n;
        }
        async doWatch(e, t) {
          const n = await this.withProvider(e),
            r = ro([this.getExtUri(n).providerExtUri.getComparisonKey(e), t]);
          let s = this.activeWatchers.get(r);
          return s || (s = {
            count: 0,
            disposable: n.watch(e, t)
          }, this.activeWatchers.set(r, s)), s.count += 1, ge(() => {
            s && (s.count--, s.count === 0 && (wr(s.disposable), this.activeWatchers.delete(r)));
          });
        }
        dispose() {
          this._disposingProviders = !0, this.providers.dispose(), super.dispose();
          for (const [, e] of this.activeWatchers) wr(e.disposable);
          this.activeWatchers.clear();
        }
        async doWriteBuffered(e, t, n, r) {
          return this.writeQueue.queueFor(t, async () => {
            const s = await e.open(t, {
              create: !0,
              unlock: n?.unlock ?? !1
            });
            try {
              gT(r) || ZR(r) ? await this.doWriteStreamBufferedQueued(e, s, r) : await this.doWriteReadableBufferedQueued(e, s, r);
            } catch (i) {
              throw vc(i);
            } finally {
              await e.close(s);
            }
          }, this.getExtUri(e).providerExtUri);
        }
        async doWriteStreamBufferedQueued(e, t, n) {
          let r = 0,
            s;
          if (ZR(n)) {
            if (n.buffer.length > 0) {
              const i = ie.concat(n.buffer);
              await this.doWriteBuffer(e, t, i, i.byteLength, r, 0), r += i.byteLength;
            }
            if (n.ended) return;
            s = n.stream;
          } else s = n;
          return new Promise((i, a) => {
            np(s, {
              onData: async o => {
                s.pause();
                try {
                  await this.doWriteBuffer(e, t, o, o.byteLength, r, 0);
                } catch (l) {
                  return a(l);
                }
                r += o.byteLength, setTimeout(() => s.resume());
              },
              onError: o => a(o),
              onEnd: () => i()
            });
          });
        }
        async doWriteReadableBufferedQueued(e, t, n) {
          let r = 0,
            s;
          for (; (s = n.read()) !== null;) await this.doWriteBuffer(e, t, s, s.byteLength, r, 0), r += s.byteLength;
        }
        async doWriteBuffer(e, t, n, r, s, i) {
          let a = 0;
          for (; a < r;) {
            const o = await e.write(t, s + a, n.buffer, i + a, r - a);
            a += o;
          }
        }
        async doWriteUnbuffered(e, t, n, r) {
          let s;
          return await this.writeQueue.queueFor(t, async () => {
            s = await this.doWriteUnbufferedQueued(e, t, n, r);
          }, this.getExtUri(e).providerExtUri), s;
        }
        async doWriteUnbufferedQueued(e, t, n, r) {
          let s;
          return r instanceof ie ? s = r : gT(r) ? s = await rp(r) : ZR(r) ? s = await D3e(r) : s = P3e(r), e.writeFile(t, s.buffer, {
            create: !0,
            overwrite: !0,
            unlock: n?.unlock ?? !1,
            atomic: n?.atomic ?? !1
          });
        }
        async doPipeBuffered(e, t, n, r) {
          return this.writeQueue.queueFor(r, () => this.doPipeBufferedQueued(e, t, n, r), this.getExtUri(n).providerExtUri);
        }
        async doPipeBufferedQueued(e, t, n, r) {
          let s, i;
          try {
            s = await e.open(t, {
              create: !1
            }), i = await n.open(r, {
              create: !0,
              unlock: !1
            });
            const a = ie.alloc(this.BUFFER_SIZE);
            let o = 0,
              l = 0,
              d = 0;
            do d = await e.read(s, o, a.buffer, l, a.byteLength - l), await this.doWriteBuffer(n, i, a, d, o, l), o += d, l += d, l === a.byteLength && (l = 0); while (d > 0);
          } catch (a) {
            throw vc(a);
          } finally {
            await Zn.settled([typeof s == "number" ? e.close(s) : Promise.resolve(), typeof i == "number" ? n.close(i) : Promise.resolve()]);
          }
        }
        async doPipeUnbuffered(e, t, n, r) {
          return this.writeQueue.queueFor(r, () => this.doPipeUnbufferedQueued(e, t, n, r), this.getExtUri(n).providerExtUri);
        }
        async doPipeUnbufferedQueued(e, t, n, r) {
          await n.writeFile(r, await e.readFile(t), {
            create: !0,
            overwrite: !0,
            unlock: !1,
            atomic: !1
          });
        }
        async doPipeUnbufferedToBuffered(e, t, n, r) {
          return this.writeQueue.queueFor(r, () => this.doPipeUnbufferedToBufferedQueued(e, t, n, r), this.getExtUri(n).providerExtUri);
        }
        async doPipeUnbufferedToBufferedQueued(e, t, n, r) {
          const s = await n.open(r, {
            create: !0,
            unlock: !1
          });
          try {
            const i = await e.readFile(t);
            await this.doWriteBuffer(n, s, ie.wrap(i), i.byteLength, 0, 0);
          } catch (i) {
            throw vc(i);
          } finally {
            await n.close(s);
          }
        }
        async doPipeBufferedToUnbuffered(e, t, n, r) {
          const s = await rp(this.readFileBuffered(e, t, Ae.None));
          await this.doWriteUnbuffered(n, r, void 0, s);
        }
        throwIfFileSystemIsReadonly(e, t) {
          if (e.capabilities & 2048) throw new fr(E(2055, null, this.resourceForError(t)), 6);
          return e;
        }
        throwIfFileIsReadonly(e, t) {
          if ((t.permissions ?? 0) & vd.Readonly) throw new fr(E(2056, null, this.resourceForError(e)), 6);
        }
        resourceForError(e) {
          return e.scheme === $.file ? e.fsPath : e.toString(!0);
        }
        async realpath(e) {
          try {
            const t = await this.withProvider(e);
            return "realpath" in t && typeof t.realpath == "function" ? t.realpath(e) : e;
          } catch {
            return e;
          }
        }
      }, Sm.WATCHER_CORRELATION_IDS = 0, Sm = W([w(0, Z)], Sm), k4e = class extends Te {
        constructor(e) {
          super(), this.provider = e;
        }
      };
    }
  }),
  S4e,
  d4,
  Dgt = g({
    "graph.js"() {
      "use strict";

      p(), S4e = class {
        constructor(e, t) {
          this.key = e, this.data = t, this.incoming = new Map(), this.outgoing = new Map();
        }
      }, d4 = class {
        constructor(e) {
          this._hashFn = e, this._nodes = new Map();
        }
        roots() {
          const e = [];
          for (const t of this._nodes.values()) t.outgoing.size === 0 && e.push(t);
          return e;
        }
        insertEdge(e, t) {
          const n = this.lookupOrInsertNode(e),
            r = this.lookupOrInsertNode(t);
          n.outgoing.set(r.key, r), r.incoming.set(n.key, n);
        }
        removeNode(e) {
          const t = this._hashFn(e);
          this._nodes.delete(t);
          for (const n of this._nodes.values()) n.outgoing.delete(t), n.incoming.delete(t);
        }
        lookupOrInsertNode(e) {
          const t = this._hashFn(e);
          let n = this._nodes.get(t);
          return n || (n = new S4e(t, e), this._nodes.set(t, n)), n;
        }
        lookup(e) {
          return this._nodes.get(this._hashFn(e));
        }
        isEmpty() {
          return this._nodes.size === 0;
        }
        toString() {
          const e = [];
          for (const [t, n] of this._nodes) e.push(`${t}
	(-> incoming)[${[...n.incoming.keys()].join(", ")}]
	(outgoing ->)[${[...n.outgoing.keys()].join(",")}]
`);
          return e.join(`
`);
        }
        findCycleSlow() {
          for (const [e, t] of this._nodes) {
            const n = new Set([e]),
              r = this._findCycle(t, n);
            if (r) return r;
          }
        }
        _findCycle(e, t) {
          for (const [n, r] of e.outgoing) {
            if (t.has(n)) return [...t, n].join(" -> ");
            t.add(n);
            const s = this._findCycle(r, t);
            if (s) return s;
            t.delete(n);
          }
        }
      };
    }
  }),
  y4e,
  w4e,
  u4,
  E4e,
  ym,
  Bb,
  Ogt = g({
    "instantiationService.js"() {
      "use strict";

      p(), le(), re(), Ge(), rc(), j(), au(), Dgt(), ne(), XM(), dF(), y4e = class {
        constructor(e) {
          this._lazy = new Mi(e);
        }
        get value() {
          return this._lazy.value;
        }
        get isInitialized() {
          return this._lazy.hasValue;
        }
        dispose() {}
      }, w4e = !1, u4 = class extends Error {
        constructor(e, t) {
          super("cyclic dependency between services"), this.message = `REASON: ${t}
` + (e.findCycleSlow() ?? `UNABLE to detect cycle, dumping graph: 
${e.toString()}`);
        }
      }, E4e = class K4 {
        constructor(t = new gy(), n = !1, r, s = w4e, i = !1, a) {
          this._services = t, this._strict = n, this._parent = r, this._enableTracing = s, this._enableLazyInstantiation = i, this._label = a, this._isDisposed = !1, this._servicesToMaybeDispose = new Set(), this._children = new Set(), this._activeInstantiations = new Set(), this._services.set(oi, this), this._globalGraph = s ? r?._globalGraph ?? new d4(o => o) : void 0;
        }
        dispose() {
          if (!this._isDisposed) {
            this._isDisposed = !0, this._disposedAt = new Error("InstantiationService disposed here");
            for (const t of [...this._children]) try {
              t.dispose();
            } catch (n) {
              En(n);
            }
            this._children.clear();
            for (const t of this._servicesToMaybeDispose) if (DR(t)) try {
              t.dispose();
            } catch (n) {
              En(n);
            }
            this._servicesToMaybeDispose.clear();
          }
        }
        _throwIfDisposed() {
          if (this._isDisposed) {
            const t = this._findLabel();
            let n = t ? `InstantiationService has been disposed (${t})` : "InstantiationService has been disposed";
            throw this._disposedAt?.stack && (n += `
--- disposed at: ---
${this._disposedAt.stack}
---`), new Error(n);
          }
        }
        _findLabel() {
          return this._label ?? this._parent?._findLabel();
        }
        createChild(t, n) {
          this._throwIfDisposed();
          const r = this,
            s = new class extends K4 {
              dispose() {
                r._children.delete(s), super.dispose();
              }
            }(t, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
          return this._children.add(s), n?.add(s), s;
        }
        invokeFunction(t, ...n) {
          this._throwIfDisposed();
          const r = Bb.traceInvocation(this._enableTracing, t);
          let s = !1;
          try {
            return t({
              get: a => {
                if (s) throw W5("service accessor is only valid during the invocation of its target method");
                const o = this._getOrCreateServiceInstance(a, r);
                if (!o) throw new Error(`[invokeFunction] unknown service '${a}'`);
                return o;
              }
            }, ...n);
          } finally {
            s = !0, r.stop();
          }
        }
        createInstance(t, ...n) {
          this._throwIfDisposed();
          let r, s;
          return t instanceof me ? (r = Bb.traceCreation(this._enableTracing, t.ctor), s = this._createInstance(t.ctor, t.staticArguments.concat(n), r)) : (r = Bb.traceCreation(this._enableTracing, t), s = this._createInstance(t, n, r)), r.stop(), s;
        }
        _createInstance(t, n = [], r) {
          const s = ai.getServiceDependencies(t).sort((o, l) => o.index - l.index),
            i = [];
          for (const o of s) {
            const l = this._getOrCreateServiceInstance(o.id, r);
            l || this._throwIfStrict(`[createInstance] ${t.name} depends on UNKNOWN service ${o.id}.`, !1), i.push(l);
          }
          const a = s.length > 0 ? s[0].index : n.length;
          if (n.length !== a) {
            console.trace(`[createInstance] First service dependency of ${t.name} at position ${a + 1} conflicts with ${n.length} static arguments`);
            const o = a - n.length;
            o > 0 ? n = n.concat(new Array(o)) : n = n.slice(0, a);
          }
          return Reflect.construct(t, n.concat(i));
        }
        _setCreatedServiceInstance(t, n) {
          if (this._services.get(t) instanceof me) this._services.set(t, n);else if (this._parent) this._parent._setCreatedServiceInstance(t, n);else throw new Error("illegalState - setting UNKNOWN service instance");
        }
        _getServiceInstanceOrDescriptor(t) {
          const n = this._services.get(t);
          return !n && this._parent ? this._parent._getServiceInstanceOrDescriptor(t) : n;
        }
        _getOrCreateServiceInstance(t, n) {
          this._globalGraph && this._globalGraphImplicitDependency && this._globalGraph.insertEdge(this._globalGraphImplicitDependency, String(t));
          const r = this._getServiceInstanceOrDescriptor(t);
          return r instanceof me ? this._safeCreateAndCacheServiceInstance(t, r, n.branch(t, !0)) : (n.branch(t, !1), r);
        }
        _safeCreateAndCacheServiceInstance(t, n, r) {
          if (this._activeInstantiations.has(t)) throw new Error(`illegal state - RECURSIVELY instantiating service '${t}'`);
          this._activeInstantiations.add(t);
          try {
            return this._createAndCacheServiceInstance(t, n, r);
          } finally {
            this._activeInstantiations.delete(t);
          }
        }
        _createAndCacheServiceInstance(t, n, r) {
          const s = new d4(l => l.id.toString());
          let i = 0;
          const a = [{
              id: t,
              desc: n,
              _trace: r
            }],
            o = new Set();
          for (; a.length;) {
            const l = a.pop();
            if (!o.has(String(l.id))) {
              if (o.add(String(l.id)), s.lookupOrInsertNode(l), i++ > 1e4) throw new u4(s, "cycle count more than 1000");
              for (const d of ai.getServiceDependencies(l.desc.ctor)) {
                const u = this._getServiceInstanceOrDescriptor(d.id);
                if (u || this._throwIfStrict(`[createInstance] ${t} depends on ${d.id} which is NOT registered.`, !0), this._globalGraph?.insertEdge(String(l.id), String(d.id)), u instanceof me) {
                  const m = {
                    id: d.id,
                    desc: u,
                    _trace: l._trace.branch(d.id, !0)
                  };
                  s.insertEdge(l, m), a.push(m);
                }
              }
            }
          }
          for (;;) {
            const l = s.roots();
            if (l.length === 0) {
              if (!s.isEmpty()) throw new u4(s, "no more roots but still nodes in the graph");
              break;
            }
            for (const {
              data: d
            } of l) {
              if (this._getServiceInstanceOrDescriptor(d.id) instanceof me) {
                const m = this._createServiceInstanceWithOwner(d.id, d.desc.ctor, d.desc.staticArguments, d.desc.supportsDelayedInstantiation, d.desc.supportsLazyInstantiation, d._trace);
                this._setCreatedServiceInstance(d.id, m);
              }
              s.removeNode(d);
            }
          }
          return this._getServiceInstanceOrDescriptor(t);
        }
        _createServiceInstanceWithOwner(t, n, r = [], s, i, a) {
          if (this._services.get(t) instanceof me) return this._createServiceInstance(t, n, r, s, i, a, this._servicesToMaybeDispose);
          if (this._parent) return this._parent._createServiceInstanceWithOwner(t, n, r, s, i, a);
          throw new Error(`illegalState - creating UNKNOWN service instance ${n.name}`);
        }
        _createServiceInstance(t, n, r = [], s, i, a, o) {
          if (s) {
            const l = new K4(void 0, this._strict, this, this._enableTracing, this._enableLazyInstantiation);
            l._globalGraphImplicitDependency = String(t);
            const d = new Map(),
              u = i && this._enableLazyInstantiation,
              m = () => {
                if (this._isDisposed) {
                  d.clear();
                  return;
                }
                const v = l._createInstance(n, r, a);
                if (this._isDisposed) {
                  if (DR(v)) try {
                    v.dispose();
                  } catch (T) {
                    En(T);
                  }
                  d.clear();
                  return;
                }
                for (const [T, S] of d) {
                  const k = v[T];
                  if (typeof k == "function") for (const y of S) y.disposable = k.apply(v, y.listener);
                }
                return d.clear(), o.add(v), v;
              },
              f = u ? new y4e(m) : new q3(m);
            return o.add(f), new Proxy(Object.create(null), {
              get(v, T) {
                if (!f.isInitialized && typeof T == "string" && (T.startsWith("onDid") || T.startsWith("onWill"))) {
                  let y = d.get(T);
                  return y || (y = new xR(), d.set(T, y)), (I, B, x) => {
                    if (f.isInitialized) {
                      const X = f.value;
                      return X ? X[T](I, B, x) : O.None(I, B, x);
                    } else {
                      const X = {
                          listener: [I, B, x],
                          disposable: void 0
                        },
                        G = y.push(X);
                      return ge(() => {
                        G(), X.disposable?.dispose();
                      });
                    }
                  };
                }
                if (T in v) return v[T];
                const S = f.value;
                if (!S) return;
                let k = S[T];
                return typeof k != "function" || (k = k.bind(S), v[T] = k), k;
              },
              set(v, T, S) {
                const k = f.value;
                return k && (k[T] = S), !0;
              },
              getPrototypeOf(v) {
                return n.prototype;
              }
            });
          } else {
            const l = this._createInstance(n, r, a);
            return o.add(l), l;
          }
        }
        _throwIfStrict(t, n) {
          if (n && console.warn(t), this._strict) throw new Error(t);
        }
      }, ym = class Ha {
        constructor(t, n) {
          this.type = t, this.name = n, this._start = Date.now(), this._dep = [];
        }
        static traceInvocation(t, n) {
          return t ? new Ha(2, n.name || new Error().stack.split(`
`).slice(3, 4).join(`
`)) : Ha._None;
        }
        static traceCreation(t, n) {
          return t ? new Ha(1, n.name) : Ha._None;
        }
        branch(t, n) {
          const r = new Ha(3, t.toString());
          return this._dep.push([t, n, r]), r;
        }
        stop() {
          const t = Date.now() - this._start;
          Ha._totals += t;
          let n = !1;
          function r(i, a) {
            const o = [],
              l = new Array(i + 1).join("	");
            for (const [d, u, m] of a._dep) if (u && m) {
              n = !0, o.push(`${l}CREATES -> ${d}`);
              const f = r(i + 1, m);
              f && o.push(f);
            } else o.push(`${l}uses -> ${d}`);
            return o.join(`
`);
          }
          const s = [`${this.type === 1 ? "CREATE" : "CALL"} ${this.name}`, `${r(1, this)}`, `DONE, took ${t.toFixed(2)}ms (grand total ${Ha._totals.toFixed(2)}ms)`];
          (t > 2 || n) && Ha.all.add(s.join(`
`));
        }
      }, ym.all = new Set(), ym._None = new class extends ym {
        constructor() {
          super(0, null);
        }
        stop() {}
        branch() {
          return this;
        }
      }(), ym._totals = 0, Bb = ym;
    }
  }),
  b4e,
  Lgt = g({
    "bufferLog.js"() {
      "use strict";

      p(), j(), te(), b4e = class extends ik {
        constructor(e = bp) {
          super(), this.buffer = [], this._logger = void 0, this._logLevelDisposable = this._register(new Ot()), this.setLevel(e);
        }
        set logger(e) {
          this._logger = e, this.setLevel(e.getLevel()), this._logLevelDisposable.value = e.onDidChangeLogLevel(this.setLevel, this);
          for (const {
            level: t,
            message: n
          } of this.buffer) mC(e, t, n);
          this.buffer = [];
        }
        log(e, t) {
          this._logger ? mC(this._logger, e, t) : this.getLevel() <= e && this.buffer.push({
            level: e,
            message: t
          });
        }
        dispose() {
          this._logger?.dispose(), super.dispose();
        }
        flush() {
          this._logger?.flush();
        }
      };
    }
  });