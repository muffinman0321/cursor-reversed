var my,
  py,
  KM = g({
    "diskFileSystemProvider.js"() {
      "use strict";

      p(), le(), mr(), at(), re(), Er(), OA(), j(), be(), oe(), Ft(), Kl(), Se(), fn(), Le(), Wt(), Gj(), OKe(), VKe(), XKe(), my = class O_ extends Vj {
        constructor(t, n) {
          super(t, n), this.onDidChangeCapabilities = O.None, this.resourceLocks = new Xn(r => yt.getComparisonKey(r)), this.mapHandleToPos = new Map(), this.mapHandleToLock = new Map(), this.writeHandles = new Map();
        }
        get capabilities() {
          return this._capabilities || (this._capabilities = 516126, Be && (this._capabilities |= 1024)), this._capabilities;
        }
        async stat(t) {
          try {
            return await this.doStat(this.toFilePath(t));
          } catch (n) {
            throw this.toFileSystemProviderError(n);
          }
        }
        async doStat(t) {
          const {
            stat: n,
            symbolicLink: r
          } = await er.stat(t);
          return {
            type: this.toType(n, r),
            ctime: n.birthtime.getTime(),
            mtime: n.mtime.getTime(),
            size: n.size,
            permissions: (n.mode & 128) === 0 ? vd.Locked : void 0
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
            const n = this.toFilePath(t),
              r = await PS(n);
            return F.file(r);
          } catch (n) {
            throw this.toFileSystemProviderError(n);
          }
        }
        async readdir(t) {
          try {
            const n = await ae.readdir(this.toFilePath(t), {
                withFileTypes: !0
              }),
              r = new Qa(ok),
              s = [];
            return await Promise.all(n.map(async i => {
              try {
                let a;
                i.isSymbolicLink() ? a = (await r.queue(() => this.stat(De(t, i.name)))).type : a = this.toType(i), s.push([i.name, a]);
              } catch (a) {
                this.logService.trace(a);
              }
            })), s;
          } catch (n) {
            throw this.toFileSystemProviderError(n);
          }
        }
        async readdirWithMetadata(t) {
          try {
            const n = this.toFilePath(t),
              r = await ae.readdir(n, {
                withFileTypes: !0
              }),
              s = new Qa(ok),
              i = [];
            return await Promise.all(r.map(a => s.queue(async () => {
              try {
                i.push([a.name, await this.doStat(L(n, a.name))]);
              } catch (o) {
                this.logService.trace(o);
              }
            }))), i;
          } catch (n) {
            throw this.toFileSystemProviderError(n);
          }
        }
        toType(t, n) {
          let r;
          return n?.dangling ? r = qn.Unknown : t.isFile() ? r = qn.File : t.isDirectory() ? r = qn.Directory : r = qn.Unknown, n && (r |= qn.SymbolicLink), r;
        }
        async createResourceLock(t) {
          const n = this.toFilePath(t);
          this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - request to acquire resource lock (${n})`);
          let r;
          for (; r = this.resourceLocks.get(t);) this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - waiting for resource lock to be released (${n})`), await r.wait();
          const s = new ed();
          return this.resourceLocks.set(t, s), this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - new resource lock created (${n})`), ge(() => {
            this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock dispose() (${n})`), this.resourceLocks.get(t) === s && (this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock removed from resource-lock map (${n})`), this.resourceLocks.delete(t)), this.traceLock(`[Disk FileSystemProvider]: createResourceLock() - resource lock barrier open() (${n})`), s.open();
          });
        }
        async readFile(t, n) {
          let r;
          try {
            n?.atomic && (this.traceLock(`[Disk FileSystemProvider]: atomic read operation started (${this.toFilePath(t)})`), r = await this.createResourceLock(t));
            const s = this.toFilePath(t);
            return await vo.readFile(s);
          } catch (s) {
            throw this.toFileSystemProviderError(s);
          } finally {
            r?.dispose();
          }
        }
        traceLock(t) {
          O_.TRACE_LOG_RESOURCE_LOCKS && this.logService.trace(t);
        }
        readFileStream(t, n, r) {
          const s = fT(i => ie.concat(i.map(a => ie.wrap(a))).buffer);
          return Bj(this, t, s, i => i.buffer, {
            ...n,
            bufferSize: 256 * 1024
          }, r), s;
        }
        async writeFile(t, n, r) {
          return r?.atomic !== !1 && r?.atomic?.postfix && (await this.canWriteFileAtomic(t)) ? this.doWriteFileAtomic(t, De(D3(t), `${Oi(t)}${r.atomic.postfix}`), n, r) : this.doWriteFile(t, n, r);
        }
        async canWriteFileAtomic(t) {
          try {
            const n = this.toFilePath(t),
              {
                symbolicLink: r
              } = await er.stat(n);
            if (r) return !1;
          } catch {}
          return !0;
        }
        async doWriteFileAtomic(t, n, r, s) {
          const i = new Te();
          try {
            i.add(await this.createResourceLock(t)), i.add(await this.createResourceLock(n)), await this.doWriteFile(n, r, s, !0);
            try {
              await this.rename(n, t, {
                overwrite: !0
              });
            } catch (a) {
              try {
                await this.delete(n, {
                  recursive: !1,
                  useTrash: !1,
                  atomic: !1
                });
              } catch {}
              throw a;
            }
          } finally {
            i.dispose();
          }
        }
        async doWriteFile(t, n, r, s) {
          let i;
          try {
            const a = this.toFilePath(t);
            if (!r.create || !r.overwrite) {
              if (await ae.exists(a)) {
                if (!r.overwrite) throw Ls(E(2060, null), un.FileExists);
              } else if (!r.create) throw Ls(E(2061, null), un.FileNotFound);
            }
            if (i = await this.open(t, {
              create: !0,
              unlock: r.unlock
            }, s), await this.write(i, 0, n, 0, n.byteLength), a.endsWith(".cursor/mcp.json") && !ee) try {
              await vo.chmod(a, 384), this.logService.trace(`Set secure permissions on MCP config file: ${a}`);
            } catch (o) {
              this.logService.error(`Failed to set secure permissions on MCP config file: ${a}`, o);
            }
          } catch (a) {
            throw await this.toFileSystemProviderWriteError(t, a);
          } finally {
            typeof i == "number" && (await this.close(i));
          }
        }
        static configureFlushOnWrite(t) {
          O_.canFlush = t;
        }
        async open(t, n, r) {
          const s = this.toFilePath(t);
          let i;
          _d(n) && !r && (i = await this.createResourceLock(t));
          let a;
          try {
            if (_d(n) && n.unlock) try {
              const {
                stat: o
              } = await er.stat(s);
              o.mode & 128 || (await vo.chmod(s, o.mode | 128));
            } catch (o) {
              o.code !== "ENOENT" && this.logService.trace(o);
            }
            if (ee && _d(n)) try {
              a = await ae.open(s, "r+"), await ae.ftruncate(a, 0);
            } catch (o) {
              if (o.code !== "ENOENT" && this.logService.trace(o), typeof a == "number") {
                try {
                  await ae.close(a);
                } catch (l) {
                  this.logService.trace(l);
                }
                a = void 0;
              }
            }
            typeof a != "number" && (a = await ae.open(s, _d(n) ? "w" : "r"));
          } catch (o) {
            throw i?.dispose(), _d(n) ? await this.toFileSystemProviderWriteError(t, o) : this.toFileSystemProviderError(o);
          }
          if (this.mapHandleToPos.set(a, 0), _d(n) && this.writeHandles.set(a, t), i) {
            const o = this.mapHandleToLock.get(a);
            this.traceLock(`[Disk FileSystemProvider]: open() - storing lock for handle ${a} (${s})`), this.mapHandleToLock.set(a, i), o && (this.traceLock(`[Disk FileSystemProvider]: open() - disposing a previous lock that was still stored on same handle ${a} (${s})`), o.dispose());
          }
          return a;
        }
        async close(t) {
          const n = this.mapHandleToLock.get(t);
          try {
            if (this.mapHandleToPos.delete(t), this.writeHandles.delete(t) && O_.canFlush) try {
              await ae.fdatasync(t);
            } catch (r) {
              O_.configureFlushOnWrite(!1), this.logService.error(r);
            }
            return await ae.close(t);
          } catch (r) {
            throw this.toFileSystemProviderError(r);
          } finally {
            n && (this.mapHandleToLock.get(t) === n && (this.traceLock(`[Disk FileSystemProvider]: close() - resource lock removed from handle-lock map ${t}`), this.mapHandleToLock.delete(t)), this.traceLock(`[Disk FileSystemProvider]: close() - disposing lock for handle ${t}`), n.dispose());
          }
        }
        async read(t, n, r, s, i) {
          const a = this.normalizePos(t, n);
          let o = null;
          try {
            o = (await ae.read(t, r, s, i, a)).bytesRead;
          } catch (l) {
            throw this.toFileSystemProviderError(l);
          } finally {
            this.updatePos(t, a, o);
          }
          return o;
        }
        normalizePos(t, n) {
          return n === this.mapHandleToPos.get(t) ? null : n;
        }
        updatePos(t, n, r) {
          const s = this.mapHandleToPos.get(t);
          typeof s == "number" && (typeof n == "number" || (typeof r == "number" ? this.mapHandleToPos.set(t, s + r) : this.mapHandleToPos.delete(t)));
        }
        async write(t, n, r, s, i) {
          return S6e(() => this.doWrite(t, n, r, s, i), 100, 3);
        }
        async doWrite(t, n, r, s, i) {
          const a = this.normalizePos(t, n);
          let o = null;
          try {
            o = (await ae.write(t, r, s, i, a)).bytesWritten;
          } catch (l) {
            throw await this.toFileSystemProviderWriteError(this.writeHandles.get(t), l);
          } finally {
            this.updatePos(t, a, o);
          }
          return o;
        }
        async mkdir(t) {
          try {
            await vo.mkdir(this.toFilePath(t));
          } catch (n) {
            throw this.toFileSystemProviderError(n);
          }
        }
        async delete(t, n) {
          try {
            const r = this.toFilePath(t);
            if (n.recursive) {
              let s;
              n?.atomic !== !1 && n.atomic.postfix && (s = L(it(r), `${kt(r)}${n.atomic.postfix}`)), await ae.rm(r, OT.MOVE, s);
            } else try {
              await vo.unlink(r);
            } catch (s) {
              if (s.code === "EPERM" || s.code === "EISDIR") {
                let i = !1;
                try {
                  const {
                    stat: a,
                    symbolicLink: o
                  } = await er.stat(r);
                  i = a.isDirectory() && !o;
                } catch {}
                if (i) await vo.rmdir(r);else throw s;
              } else throw s;
            }
          } catch (r) {
            throw this.toFileSystemProviderError(r);
          }
        }
        async rename(t, n, r) {
          const s = this.toFilePath(t),
            i = this.toFilePath(n);
          if (s !== i) try {
            await this.validateMoveCopy(t, n, "move", r.overwrite), await ae.rename(s, i);
          } catch (a) {
            throw (a.code === "EINVAL" || a.code === "EBUSY" || a.code === "ENAMETOOLONG") && (a = new Error(E(2062, null, kt(s), kt(it(i)), a.toString()))), this.toFileSystemProviderError(a);
          }
        }
        async copy(t, n, r) {
          const s = this.toFilePath(t),
            i = this.toFilePath(n);
          if (s !== i) try {
            await this.validateMoveCopy(t, n, "copy", r.overwrite), await ae.copy(s, i, {
              preserveSymlinks: !0
            });
          } catch (a) {
            throw (a.code === "EINVAL" || a.code === "EBUSY" || a.code === "ENAMETOOLONG") && (a = new Error(E(2063, null, kt(s), kt(it(i)), a.toString()))), this.toFileSystemProviderError(a);
          }
        }
        async validateMoveCopy(t, n, r, s) {
          const i = this.toFilePath(t),
            a = this.toFilePath(n);
          let o = !1;
          if (!!(this.capabilities & 1024) || (o = gp(i, a, !0)), o) {
            if (r === "copy") throw Ls(E(2064, null), un.FileExists);
            if (r === "move") return;
          }
          const d = await this.statIgnoreError(t);
          if (!d) throw Ls(E(2065, null), un.FileNotFound);
          const u = await this.statIgnoreError(n);
          if (u) {
            if (!s) throw Ls(E(2066, null), un.FileExists);
            (d.type & qn.File) !== 0 && (u.type & qn.File) !== 0 || (await this.delete(n, {
              recursive: !0,
              useTrash: !1,
              atomic: !1
            }));
          }
        }
        async cloneFile(t, n) {
          return this.doCloneFile(t, n, !1);
        }
        async doCloneFile(t, n, r) {
          const s = this.toFilePath(t),
            i = this.toFilePath(n),
            a = !!(this.capabilities & 1024);
          if (gp(s, i, !a)) return;
          const o = new Te();
          try {
            o.add(await this.createResourceLock(t)), o.add(await this.createResourceLock(n)), r && (await vo.mkdir(it(i), {
              recursive: !0
            })), await vo.copyFile(s, i);
          } catch (l) {
            if (l.code === "ENOENT" && !r) return this.doCloneFile(t, n, !0);
            throw this.toFileSystemProviderError(l);
          } finally {
            o.dispose();
          }
        }
        createUniversalWatcher(t, n, r) {
          return new jj(s => t(s), s => n(s), r);
        }
        createNonRecursiveWatcher(t, n, r) {
          return new Jj(s => t(s), s => n(s), r);
        }
        toFileSystemProviderError(t) {
          if (t instanceof ck) return t;
          let n = t,
            r;
          switch (t.code) {
            case "ENOENT":
              r = un.FileNotFound;
              break;
            case "EISDIR":
              r = un.FileIsADirectory;
              break;
            case "ENOTDIR":
              r = un.FileNotADirectory;
              break;
            case "EEXIST":
              r = un.FileExists;
              break;
            case "EPERM":
            case "EACCES":
              r = un.NoPermissions;
              break;
            case "ERR_UNC_HOST_NOT_ALLOWED":
              n = `${t.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.`, r = un.Unknown;
              break;
            default:
              r = un.Unknown;
          }
          return Ls(n, r);
        }
        async toFileSystemProviderWriteError(t, n) {
          let r = this.toFileSystemProviderError(n);
          if (t && r.code === un.NoPermissions) try {
            const {
              stat: s
            } = await er.stat(this.toFilePath(t));
            s.mode & 128 || (r = Ls(n, un.FileWriteLocked));
          } catch (s) {
            this.logService.trace(s);
          }
          return r;
        }
      }, my.TRACE_LOG_RESOURCE_LOCKS = !1, my.canFlush = !0, py = my;
    }
  }),
  Xj,
  Qj,
  zM,
  Zj,
  QKe = g({
    "diskFileSystemProviderServer.js"() {
      "use strict";

      p(), re(), KM(), j(), Se(), at(), Kl(), Nt(), Ft(), be(), Er(), Xj = class extends Y {
        constructor(e, t) {
          super(), this.provider = e, this.logService = t, this.sessionToWatcher = new ii(), this.watchRequests = new Map();
        }
        call(e, t, n) {
          const r = this.getUriTransformer(e);
          switch (t) {
            case "stat":
              return this.stat(r, n[0]);
            case "readdir":
              return this.readdir(r, n[0]);
            case "readdirWithMetadata":
              return this.readdirWithMetadata(r, n[0]);
            case "realpath":
              return this.realpath(r, n[0]);
            case "open":
              return this.open(r, n[0], n[1]);
            case "close":
              return this.close(n[0]);
            case "read":
              return this.read(n[0], n[1], n[2]);
            case "readFile":
              return this.readFile(r, n[0], n[1]);
            case "write":
              return this.write(n[0], n[1], n[2], n[3], n[4]);
            case "writeFile":
              return this.writeFile(r, n[0], n[1], n[2]);
            case "rename":
              return this.rename(r, n[0], n[1], n[2]);
            case "copy":
              return this.copy(r, n[0], n[1], n[2]);
            case "cloneFile":
              return this.cloneFile(r, n[0], n[1]);
            case "mkdir":
              return this.mkdir(r, n[0]);
            case "delete":
              return this.delete(r, n[0], n[1]);
            case "watch":
              return this.watch(r, n[0], n[1], n[2], n[3]);
            case "unwatch":
              return this.unwatch(n[0], n[1]);
          }
          throw new Error(`IPC Command ${t} not found`);
        }
        listen(e, t, n) {
          const r = this.getUriTransformer(e);
          switch (t) {
            case "fileChange":
              return this.onFileChange(r, n[0]);
            case "readFileStream":
              return this.onReadFileStream(r, n[0], n[1]);
          }
          throw new Error(`Unknown event ${t}`);
        }
        stat(e, t) {
          const n = this.transformIncoming(e, t, !0);
          return this.provider.stat(n);
        }
        readdir(e, t) {
          const n = this.transformIncoming(e, t);
          return this.provider.readdir(n);
        }
        readdirWithMetadata(e, t) {
          const n = this.transformIncoming(e, t);
          return this.provider.readdirWithMetadata(n);
        }
        async realpath(e, t) {
          const n = this.transformIncoming(e, t),
            r = await this.provider.realpath(n);
          return e.transformOutgoingURI(r);
        }
        async readFile(e, t, n) {
          const r = this.transformIncoming(e, t, !0),
            s = await this.provider.readFile(r, n);
          return ie.wrap(s);
        }
        onReadFileStream(e, t, n) {
          const r = this.transformIncoming(e, t, !0),
            s = new pr(),
            i = new N({
              onDidRemoveLastListener: () => {
                s.cancel();
              }
            }),
            a = this.provider.readFileStream(r, n, s.token);
          return np(a, {
            onData: o => i.fire(ie.wrap(o)),
            onError: o => i.fire(o),
            onEnd: () => {
              i.fire("end"), i.dispose(), s.dispose();
            }
          }), i.event;
        }
        async writeFile(e, t, n, r) {
          const s = this.transformIncoming(e, t);
          return await this.provider.writeFile(s, n.buffer, r), this.provider.stat(s).catch(() => {});
        }
        open(e, t, n) {
          const r = this.transformIncoming(e, t, !0);
          return this.provider.open(r, n);
        }
        close(e) {
          return this.provider.close(e);
        }
        async read(e, t, n) {
          const r = ie.alloc(n),
            i = await this.provider.read(e, t, r.buffer, 0, n);
          return [r, i];
        }
        write(e, t, n, r, s) {
          return this.provider.write(e, t, n.buffer, r, s);
        }
        mkdir(e, t) {
          const n = this.transformIncoming(e, t);
          return this.provider.mkdir(n);
        }
        delete(e, t, n) {
          const r = this.transformIncoming(e, t);
          return this.provider.delete(r, n);
        }
        rename(e, t, n, r) {
          const s = this.transformIncoming(e, t),
            i = this.transformIncoming(e, n);
          return this.provider.rename(s, i, r);
        }
        copy(e, t, n, r) {
          const s = this.transformIncoming(e, t),
            i = this.transformIncoming(e, n);
          return this.provider.copy(s, i, r);
        }
        cloneFile(e, t, n) {
          const r = this.transformIncoming(e, t),
            s = this.transformIncoming(e, n);
          return this.provider.cloneFile(r, s);
        }
        onFileChange(e, t) {
          let n;
          const r = new N({
            onWillAddFirstListener: () => {
              let s = this.sessionToWatcher.get(t);
              if (!s) {
                const i = new N();
                s = new Qj(this.createSessionFileWatcher(e, i), i), this.sessionToWatcher.set(t, s);
              }
              s.listeners++, n = s.emitter.event(i => r.fire(i));
            },
            onDidRemoveLastListener: () => {
              n?.dispose(), n = void 0;
              const s = this.sessionToWatcher.get(t);
              s && --s.listeners === 0 && this.sessionToWatcher.deleteAndDispose(t);
            }
          });
          return r.event;
        }
        async watch(e, t, n, r, s) {
          const i = this.sessionToWatcher.get(t)?.watcher;
          if (i) {
            const a = this.transformIncoming(e, r),
              o = i.watch(n, a, s);
            this.watchRequests.set(t + n, o);
          }
        }
        async unwatch(e, t) {
          const n = e + t,
            r = this.watchRequests.get(n);
          r && (wr(r), this.watchRequests.delete(n));
        }
        dispose() {
          super.dispose();
          for (const [, e] of this.watchRequests) e.dispose();
          this.watchRequests.clear(), this.sessionToWatcher.dispose();
        }
      }, Qj = class {
        constructor(e, t) {
          this.watcher = e, this.emitter = t, this.listeners = 0;
        }
        dispose() {
          this.watcher.dispose(), this.emitter.dispose();
        }
      }, zM = class J5e extends Y {
        constructor(t, n, r, s, i) {
          super(), this.uriTransformer = t, this.environmentService = s, this.watcherRequests = new Map(), this.ownsFileWatcher = !i, this.fileWatcher = i ?? this._register(new py(r)), this.registerListeners(n);
        }
        registerListeners(t) {
          const n = this._register(new N());
          this._register(n.event(r => {
            t.fire(r.map(s => ({
              resource: this.uriTransformer.transformOutgoingURI(s.resource),
              type: s.type,
              cId: s.cId
            })));
          })), this._register(this.fileWatcher.onDidChangeFile(r => {
            if (!this.ownsFileWatcher) {
              const s = [];
              for (const i of r) {
                const a = this.findSessionRequest(i);
                if (a) {
                  const {
                    correlationId: o
                  } = a;
                  s.push(o === void 0 || i.cId === o ? i : {
                    ...i,
                    cId: o
                  });
                }
              }
              if (s.length === 0) return;
              r = s;
            }
            n.fire(r);
          })), this._register(this.fileWatcher.onDidWatchError(r => {
            this.ownsFileWatcher && t.fire(r);
          }));
        }
        findSessionRequest(t) {
          for (const n of this.watcherRequests.values()) if (t.cId === n.watchCorrelationId) {
            if (n.recursive) {
              if (yt.isEqualOrParent(t.resource, n.resource)) return n;
            } else if (yt.isEqual(t.resource, n.resource) || yt.isEqual(yt.dirname(t.resource), n.resource)) return n;
          }
        }
        getRecursiveWatcherOptions(t) {}
        getExtraExcludes(t) {}
        watch(t, n, r) {
          const s = this.getExtraExcludes(this.environmentService);
          Array.isArray(s) && (r.excludes = [...r.excludes, ...s]);
          const i = r.correlationId;
          let a = i;
          return !this.ownsFileWatcher && typeof i == "number" && (a = --J5e.SHARED_WATCHER_CORRELATION_IDS, r = {
            ...r,
            correlationId: a
          }), this.watcherRequests.set(t, {
            disposable: this.fileWatcher.watch(n, r),
            resource: F.file(g0(ln(n.fsPath))),
            recursive: r.recursive,
            correlationId: i,
            watchCorrelationId: a
          }), ge(() => {
            wr(this.watcherRequests.get(t)?.disposable), this.watcherRequests.delete(t);
          });
        }
        dispose() {
          for (const [, t] of this.watcherRequests) t.disposable.dispose();
          this.watcherRequests.clear(), super.dispose();
        }
      }, zM.SHARED_WATCHER_CORRELATION_IDS = 0, Zj = zM;
    }
  }),
  eH,
  ZKe = g({
    "uriIpc.js"() {
      "use strict";

      p(), at(), Se(), eH = new class {
        transformIncoming(e) {
          return e;
        }
        transformOutgoing(e) {
          return e;
        }
        transformOutgoingURI(e) {
          return e;
        }
        transformOutgoingScheme(e) {
          return e;
        }
      }();
    }
  }),
  YM,
  tH = g({
    "sharedSessionFileWatcher.js"() {
      "use strict";

      p(), YM = "cursor.sharedSessionFileWatcher.enabled";
    }
  });
import { shell as eze } from "electron";
var nH,
  rH,
  tze = g({
    "diskFileSystemProviderServer.js"() {
      "use strict";

      p(), Le(), oe(), Se(), Wt(), be(), QKe(), ZKe(), Za(), tH(), nH = class extends Xj {
        constructor(e, t, n, r) {
          super(e, t), this.environmentService = n, this.applicationStorageMainService = r;
        }
        getUriTransformer(e) {
          return eH;
        }
        transformIncoming(e, t) {
          return F.revive(t);
        }
        async delete(e, t, n) {
          if (!n.useTrash) return super.delete(e, t, n);
          const r = this.transformIncoming(e, t),
            s = ln(r.fsPath);
          try {
            await eze.trashItem(s);
          } catch (i) {
            throw Ls(E(ee ? 2058 : 2059, null, kt(s), Rt(i)), un.Unknown);
          }
        }
        createSessionFileWatcher(e, t) {
          const n = this.applicationStorageMainService.getBoolean(YM, -1, !1) ? this.provider : void 0;
          return new rH(e, t, this.logService, this.environmentService, n);
        }
      }, rH = class extends Zj {
        watch(e, t, n) {
          if (n.recursive) throw Ls("Recursive file watching is not supported from main process for performance reasons.", un.Unavailable);
          return super.watch(e, t, n);
        }
      };
    }
  }),
  JM,
  gi,
  nze = g({
    "watcherStallProbe.js"() {
      "use strict";

      p(), JM = "cursor.mainWatcherStallProbe.config", gi = {
        enabled: !1,
        flushThresholdMs: 250,
        anchorIntervalMs: 1e3,
        anchorLagMs: 500,
        cooldownMs: 6e4,
        sessionCap: 10
      };
    }
  });
import { powerMonitor as rze } from "electron";
function Uh(e, {
  fallback: t,
  min: n,
  max: r
}) {
  const s = typeof e == "number" && Number.isFinite(e) ? e : t;
  return Math.min(r, Math.max(n, s));
}
function sze(e) {
  let t = !1,
    n = !1,
    r = !1,
    s = !1;
  for (const i of e.split(/[/\\]/)) {
    switch (i) {
      case "node_modules":
      case ".pnpm":
      case ".yarn":
        return "deps";
      case ".turbo":
      case "dist":
      case "out":
      case "build":
      case ".next":
      case "target":
      case "coverage":
      case "tmp":
        t = !0;
        continue;
      case ".git":
        n = !0;
        continue;
    }
    i.toLowerCase().includes("cache") ? r = !0 : i.startsWith(".") && (s = !0);
  }
  return t ? "build_out" : n ? "vcs" : r ? "cache" : s ? "dot_other" : "src_other";
}
function ize(e) {
  return e < 250 ? "lt250" : e < 500 ? "250_500" : e < 1e3 ? "500_1000" : e < 2e3 ? "1000_2000" : e < 5e3 ? "2000_5000" : "5000_plus";
}
function aze(e) {
  return e < 500 ? "lt500" : e < 1e3 ? "500_1000" : e < 2e3 ? "1000_2000" : e < 5e3 ? "2000_5000" : "5000_60000";
}
function sH(e, t) {
  const n = t > 0 ? e / t * 100 : 0;
  return n < 20 ? "lt20" : n < 50 ? "20_50" : n < 80 ? "50_80" : "80_plus";
}
function xh(e) {
  return e <= 0 ? "0" : e < 10 ? "1_9" : e < 100 ? "10_99" : e < 1e3 ? "100_999" : e < 1e4 ? "1k_10k" : "10k_plus";
}
function oze(e) {
  return e <= 0 ? "0" : e < 100 ? "1_99" : e < 1e3 ? "100_999" : e < 1e4 ? "1k_10k" : "10k_plus";
}
function iH(e) {
  return e <= 0 ? "0" : e < 10 ? "1_9" : e < 100 ? "10_99" : e < 1e3 ? "100_999" : "1k_plus";
}
function aH(e) {
  return e <= 0 ? "0" : e === 1 ? "1" : e < 10 ? "2_9" : e < 50 ? "10_49" : "50_plus";
}
function oH(e) {
  return e <= 0 ? "0" : e < 10 ? "1_9" : e < 100 ? "10_99" : "100_plus";
}
function cze(e) {
  return e <= 0 ? "0" : e < 50 ? "lt50" : e < 250 ? "50_250" : "250_plus";
}
function cH(e) {
  return e <= 0 ? "0" : e === 1 ? "1" : e < 10 ? "2_9" : "10_plus";
}