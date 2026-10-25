var DXk = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this._commit = t, this._quality = n, this._remoteSocketFactoryService = i, this._remoteAuthorityResolverService = r, this._signService = s, this._logService = o, this._remoteConnectionProgressService = a, this._isGlass = c, this._onReconnecting = this._register(new be()), this.onReconnecting = this._onReconnecting.event, this._onDidStateChange = this._register(new be()), this.onDidStateChange = this._onDidStateChange.event, this._hasLatchedPermanentInitialConnectionFailure = !1, this._registeredChannels = new Map(), this.end = () => Promise.resolve(), this.remoteAuthority = e, this._connection = null, this._initialConnectionGate = aG(e) !== void 0 ? new $p() : void 0, this._register(en(() => this.openInitialConnectionGate()));
  }
  get _pendingInitialConnectionGate() {
    return this._initialConnectionGate && !this._initialConnectionGate.isSettled ? this._initialConnectionGate : void 0;
  }
  openInitialConnectionGate() {
    this._pendingInitialConnectionGate?.complete(void 0);
  }
  whenInitialConnectionGateOpen() {
    return this._pendingInitialConnectionGate?.p;
  }
  getChannel(e) {
    return MXk(e, () => this._getOrCreateConnection(), this.onDidStateChange, this._isGlass === !0);
  }
  withChannel(e, t) {
    const n = this.getChannel(e);
    return t(n);
  }
  registerChannel(e, t) {
    this._registeredChannels.set(e, t), this._getOrCreateConnection().then(n => n.registerChannel(e, t));
  }
  async getInitialConnectionTimeMs() {
    try {
      await this._getOrCreateConnection();
    } catch {}
    return this._initialConnectionMs;
  }
  cancelReconnect() {
    const e = this._managementPersistentConnection;
    e && e.then(t => t.cancelReconnect(), () => {}).catch(t => this._logService.error("[remote-connection] Failed to cancel reconnecting:", t));
  }
  async retryConnection() {
    const e = this._prepareToRecoverByCreate(),
      t = await this._getConnectionHandle();
    if (e) {
      this._onDidStateChange.fire(new YVt(t.reconnectionToken, 0, 1));
      return;
    }
    await t.retryNow();
  }
  async repairConnection(e) {
    const t = this._prepareToRecoverByCreate(),
      n = await this._getConnectionHandle();
    return t ? (this._onDidStateChange.fire(new YVt(n.reconnectionToken, 0, 1)), {
      type: "reconnected"
    }) : RXk(n, () => this._replaceManagementConnectionAfterServerRestart(n), e);
  }
  _prepareToRecoverByCreate() {
    return this._managementPersistentConnection !== void 0 ? !1 : (this._hasLatchedPermanentInitialConnectionFailure && (this._hasLatchedPermanentInitialConnectionFailure = !1, this._connection = null), $G.clearPermanentFailure(this.remoteAuthority), !0);
  }
  async _replaceManagementConnectionAfterServerRestart(e) {
    e.dispose(), $G.clearPermanentFailure(this.remoteAuthority), this._managementPersistentConnection = void 0, this._connection = null, await this._getOrCreateConnection();
    const t = await this._getConnectionHandle();
    this._onDidStateChange.fire(new YVt(t.reconnectionToken, 0, 1));
  }
  _getOrCreateConnection() {
    return this._connection || (this._connection = this._createConnection()), this._connection;
  }
  async _getConnectionHandle() {
    this._managementPersistentConnection || (await this._getOrCreateConnection());
    const e = this._managementPersistentConnection;
    if (!e) throw new Error("Remote connection is not available");
    return e;
  }
  _throwIfDisposed() {
    if (this._store.isDisposed) throw this._initialConnectionMs ??= 0, new Ml();
  }
  async _createConnection() {
    this._throwIfDisposed();
    const e = this.whenInitialConnectionGateOpen();
    e && (await e, this._throwIfDisposed());
    let t = !0;
    const n = {
      commit: this._commit,
      quality: this._quality,
      addressProvider: {
        getAddress: async () => {
          t ? t = !1 : this._onReconnecting.fire(void 0);
          const {
            authority: s
          } = await this._remoteAuthorityResolverService.resolveAuthority(this.remoteAuthority);
          return {
            connectTo: s.connectTo,
            connectionToken: s.connectionToken
          };
        }
      },
      remoteSocketFactoryService: this._remoteSocketFactoryService,
      signService: this._signService,
      logService: this._logService,
      ipcLogger: null,
      keepSocketOnPermanentFailure: this._isGlass === !0
    };
    let i;
    const r = Date.now();
    try {
      if (this._managementPersistentConnection = Ks_(n, this.remoteAuthority, "renderer"), i = await this._managementPersistentConnection, this._store.isDisposed) throw i.dispose(), new Ml();
      this._register(i), this.reconnectionToken = i.reconnectionToken;
      for (const [s, o] of this._registeredChannels) i.client.registerChannel(s, o);
      this._remoteConnectionProgressService.report({
        authority: this.remoteAuthority,
        phase: "connected"
      });
    } catch (s) {
      throw this._managementPersistentConnection = void 0, zVt(s) ? this._hasLatchedPermanentInitialConnectionFailure = !0 : this._store.isDisposed || (this._connection = null), s;
    } finally {
      this._initialConnectionMs = Date.now() - r;
    }
    return i.protocol.onDidDispose(() => {
      i.dispose();
    }), this.end = () => (i.protocol.sendDisconnect(), i.protocol.drain()), this._register(i.onDidStateChange(s => {
      this._onDidStateChange.fire(s);
    })), i.client;
  }
};
Xn(), jr(), tr(), ms(), ap(), Qt(), lo(), py(), qVt(), wi();
var GFa = class extends WFa {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, t, n, i, r, s, o, a);
  }
};
GFa = re([C(0, VVt), C(1, Z_), C(2, nr), C(3, Ko), C(4, F2), C(5, XWn), C(6, Gn), C(7, rxt)], GFa);
var Kei = class {
  constructor(e, t, n, i, r, s, o, a) {
    this._remoteAgentService = e, this._remoteAuthorityResolverService = s, this._remoteAgentService.getRawEnvironment().then(void 0, c => {
      if (!TF.isHandled(c)) {
        const l = [{
            label: "Reload Window",
            run: () => a.executeCommand("workbench.action.reloadWindow")
          }],
          u = this._getTroubleshootingURL();
        u && l.push({
          label: k(12999, null),
          run: () => o.open(u, {
            openExternal: !0
          })
        }), t.prompt(_i.Error, k(13e3, null, c ? c.message : ""), l);
      }
    });
  }
  _getTroubleshootingURL() {
    const e = this._remoteAgentService.getConnection();
    if (!e) return null;
    const t = this._remoteAuthorityResolverService.getConnectionData(e.remoteAuthority);
    return !t || t.connectTo.type !== 0 ? null : Ae.from({
      scheme: "http",
      authority: `${t.connectTo.host}:${t.connectTo.port}`,
      path: "/version"
    });
  }
};
Kei.ID = "workbench.contrib.nativeRemoteConnectionFailureNotification", Kei = re([C(0, Jd), C(1, pi), C(2, nr), C(3, jh), C(4, yd), C(5, F2), C(6, zs), C(7, Wn)], Kei), ls(Kei.ID, Kei, ds.BlockRestore), Mp(), I(), br(), gn(), Fo(), Lr(), Ct(), t_(), Ag(), we(), gee(), hi(), Sx(), Ui(), LCe(), ut(), Wi(), I(), Fo(), ii(), ut(), Wi();
async function PXk(e, t, n, i, r, s) {
  let o;
  try {
    await LXk(e, t, n, i, r, s);
  } catch (a) {
    o = a;
  } finally {
    o && r.errorTransformer && (o = r.errorTransformer(o)), typeof o < "u" && n.error(o), n.end();
  }
}
async function LXk(e, t, n, i, r, s) {
  jFa(s);
  const o = await e.open(t, {
    create: !1
  });
  try {
    jFa(s);
    let a = 0,
      c = 0,
      l = r && typeof r.length == "number" ? r.length : void 0,
      u = Ai.alloc(Math.min(r.bufferSize, typeof l == "number" ? l : r.bufferSize)),
      h = r && typeof r.position == "number" ? r.position : 0,
      p = 0;
    do c = await e.read(o, h, u.buffer, p, u.byteLength - p), h += c, p += c, a += c, typeof l == "number" && (l -= c), p === u.byteLength && (await n.write(i(u)), u = Ai.alloc(Math.min(r.bufferSize, typeof l == "number" ? l : r.bufferSize)), p = 0); while (c > 0 && (typeof l != "number" || l > 0) && jFa(s) && NXk(a, r));
    if (p > 0) {
      let g = p;
      typeof l == "number" && (g = Math.min(p, l)), n.write(i(u.slice(0, g)));
    }
  } catch (a) {
    throw aft(a);
  } finally {
    await e.close(o);
  }
}
function jFa(e) {
  if (e.isCancellationRequested) throw Pfe();
  return !0;
}
function NXk(e, t) {
  if (typeof t?.limits?.size == "number" && e > t.limits.size) throw WP(k(2057, null), xb.FileTooLarge);
  return !0;
}
Xn(), ii(), I();
function OXk(e) {
  return (e.scheme === "file" || e.scheme === "vscode-remote") && e.path.endsWith(".mdc");
}
var FXk = `---
alwaysApply: true
---
`,
  Yei = class extends Ee {
    constructor(e) {
      super(), this.logService = e, this.BUFFER_SIZE = 256 * 1024, this._onDidChangeFileSystemProviderRegistrations = this._register(new be()), this.onDidChangeFileSystemProviderRegistrations = this._onDidChangeFileSystemProviderRegistrations.event, this._onWillActivateFileSystemProvider = this._register(new be()), this.onWillActivateFileSystemProvider = this._onWillActivateFileSystemProvider.event, this._onDidChangeFileSystemProviderCapabilities = this._register(new be()), this.onDidChangeFileSystemProviderCapabilities = this._onDidChangeFileSystemProviderCapabilities.event, this.providers = new fo(), this._disposingProviders = !1, this._onDidRunOperation = this._register(new be()), this.onDidRunOperation = this._onDidRunOperation.event, this.internalOnDidFilesChange = this._register(new be()), this._onDidUncorrelatedFilesChange = this._register(new be()), this.onDidFilesChange = this._onDidUncorrelatedFilesChange.event, this._onDidWatchError = this._register(new be()), this.onDidWatchError = this._onDidWatchError.event, this.activeWatchers = new Map(), this.writeQueue = this._register(new n_n());
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    registerNotebookCellChecker(e) {
      return this.notebookCellExistsChecker = e, en(() => {
        this.notebookCellExistsChecker = void 0;
      });
    }
    registerProvider(e, t) {
      if (this.providers.has(e)) throw new Error(`A filesystem provider for the scheme '${e}' is already registered.`);
      Vl(`code/registerFilesystem/${e}`);
      const n = new BXk(t);
      n.add(t.onDidChangeFile(r => {
        const s = new $9e(r, !this.isPathCaseSensitive(t));
        this.internalOnDidFilesChange.fire(s), s.hasCorrelation() || this._onDidUncorrelatedFilesChange.fire(s);
      })), typeof t.onDidWatchError == "function" && n.add(t.onDidWatchError(r => this._onDidWatchError.fire(new Error(r)))), n.add(t.onDidChangeCapabilities(() => this._onDidChangeFileSystemProviderCapabilities.fire({
        provider: t,
        scheme: e
      }))), this.providers.set(e, n), this._onDidChangeFileSystemProviderRegistrations.fire({
        added: !0,
        scheme: e,
        provider: t
      });
      const i = en(() => this.unregisterProvider(e));
      return n.add(i), i;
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
      }), !this.providers.has(e) && (await Lm.settled(t));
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
      return ba.map(this.providers, ([e, t]) => ({
        scheme: e,
        capabilities: t.provider.capabilities
      }));
    }
    async withProvider(e) {
      if (!dns(e)) throw new qT(k(2029, null, this.resourceForError(e)), 8);
      await this.activateProvider(e.scheme);
      const t = this.getProvider(e.scheme);
      if (!t) {
        const n = new $T();
        throw n.message = k(2030, null, e.toString()), n;
      }
      return t;
    }
    async withReadProvider(e) {
      const t = await this.withProvider(e);
      if (F9e(t) || _ue(t) || Tos(t)) return t;
      throw new Error(`Filesystem provider for scheme '${e.scheme}' neither has FileReadWrite, FileReadStream nor FileOpenReadWriteClose capability which is needed for the read operation.`);
    }
    async withWriteProvider(e) {
      const t = await this.withProvider(e);
      if (F9e(t) || _ue(t)) return t;
      throw new Error(`Filesystem provider for scheme '${e.scheme}' neither has FileReadWrite nor FileOpenReadWriteClose capability which is needed for the write operation.`);
    }
    async resolve(e, t) {
      try {
        return await this.doResolveFile(e, t);
      } catch (n) {
        throw xYe(n) === xb.FileNotFound ? new qT(k(2031, null, this.resourceForError(e)), 1) : aft(n);
      }
    }
    async doResolveFile(e, t) {
      const n = await this.withProvider(e),
        i = this.isPathCaseSensitive(n),
        r = t?.resolveTo,
        s = t?.resolveSingleChildDescendants,
        o = t?.resolveMetadata,
        a = await n.stat(e);
      let c;
      return this.toFileStat(n, e, a, void 0, !!o, (l, u) => (c || (c = I6.forUris(() => !i), c.set(e, !0), r && c.fill(!0, r)), c.get(l.resource) || c.findSuperstr(l.resource.with({
        query: null,
        fragment: null
      })) ? !0 : l.isDirectory && s ? u === 1 : !1));
    }
    async toFileStat(e, t, n, i, r, s) {
      if (!n || typeof n.type != "number") throw WP(k(2032, null), xb.Unknown);
      const {
          providerExtUri: o
        } = this.getExtUri(e),
        a = {
          resource: t,
          name: o.basename(t),
          isFile: (n.type & GP.File) !== 0,
          isDirectory: (n.type & GP.Directory) !== 0,
          isSymbolicLink: (n.type & GP.SymbolicLink) !== 0,
          mtime: n.mtime,
          ctime: n.ctime,
          size: n.size,
          readonly: !!((n.permissions ?? 0) & B9e.Readonly) || !!(e.capabilities & 2048),
          locked: !!((n.permissions ?? 0) & B9e.Locked),
          etag: Rjc({
            mtime: n.mtime,
            size: n.size
          }),
          children: void 0
        };
      if (a.isDirectory && s(a, i)) {
        try {
          const c = r && wos(e),
            l = c ? await e.readdirWithMetadata(t) : (await e.readdir(t)).map(([p, g]) => [p, {
              type: g
            }]),
            u = r && !c ? new pA(Ljc) : void 0,
            h = await Lm.settled(l.map(async ([p, g]) => {
              try {
                const f = o.joinPath(t, p),
                  v = u ? await u.queue(() => e.stat(f)) : g;
                return await this.toFileStat(e, f, v, l.length, r, s);
              } catch (f) {
                return this.logService.trace(f), null;
              }
            }));
          a.children = id(h);
        } catch (c) {
          this.logService.trace(c), a.children = [];
        }
        return a;
      }
      return a;
    }
    async resolveAll(e) {
      return Lm.settled(e.map(async t => {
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
      if (e.scheme === ft.vscodeNotebookCell) return this.notebookCellExistsChecker ? await this.notebookCellExistsChecker(e) : (console.log(`[fileService.exists] Can't check if notebook cell exists: ${e.toString()}`), !1);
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
      if (!t?.overwrite && (await this.exists(e))) throw new qT(k(2033, null, this.resourceForError(e)), 3, t);
    }
    async createFile(e, t = Ai.fromString(""), n) {
      OXk(e) && t.toString().trim() === "" && (t = Ai.fromString(FXk)), await this.doValidateCreateFile(e, n);
      const i = await this.writeFile(e, t);
      return this._onDidRunOperation.fire(new U9e(e, 0, i)), i;
    }
    async writeFile(e, t, n) {
      const i = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
        {
          providerExtUri: r
        } = this.getExtUri(i);
      let s = n;
      if (xjc(i) && !s?.atomic) {
        const a = i.enforceAtomicWriteFile?.(e);
        a && (s = {
          ...n,
          atomic: a
        });
      }
      let o;
      try {
        let {
          stat: a,
          buffer: c
        } = await this.validateWriteFile(i, e, t, s);
        a || (await this.mkdirp(i, r.dirname(e))), c || (c = await this.peekBufferForWriting(i, t)), !F9e(i) || _ue(i) && c instanceof Ai || _ue(i) && xjc(i) && s?.atomic ? o = await this.doWriteUnbuffered(i, e, s, c) : await this.doWriteBuffered(i, e, s, c instanceof Ai ? Xts(c) : c), this._onDidRunOperation.fire(new U9e(e, 4));
      } catch (a) {
        throw new qT(k(2034, null, this.resourceForError(e), aft(a).toString()), ZO(a), s);
      }
      return o && typeof o.type == "number" ? this.toFileStat(i, e, o, void 0, !0, () => !1) : this.resolve(e, {
        resolveMetadata: !0
      });
    }
    async peekBufferForWriting(e, t) {
      let n;
      if (_ue(e) && !(t instanceof Ai)) {
        if (NFt(t)) {
          const i = await D4c(t, 3);
          i.ended ? n = Ai.concat(i.buffer) : n = i;
        } else n = oUg(t, i => Ai.concat(i), 3);
      } else n = t;
      return n;
    }
    async validateWriteFile(e, t, n, i) {
      const r = !!i?.unlock;
      if (r && !(e.capabilities & 8192)) throw new Error(k(2035, null, this.resourceForError(t)));
      if (!!i?.atomic) {
        if (!(e.capabilities & 32768)) throw new Error(k(2036, null, this.resourceForError(t)));
        if (!(e.capabilities & 2)) throw new Error(k(2037, null, this.resourceForError(t)));
        if (r) throw new Error(k(2038, null, this.resourceForError(t)));
      }
      let o;
      try {
        o = await e.stat(t);
      } catch {
        return Object.create(null);
      }
      if (!o || typeof o.type != "number") return Object.create(null);
      if ((o.type & GP.Directory) !== 0) throw new qT(k(2039, null, this.resourceForError(t)), 0, i);
      this.throwIfFileIsReadonly(t, o);
      let a;
      if (typeof i?.mtime == "number" && typeof i.etag == "string" && i.etag !== rve && typeof o.mtime == "number" && typeof o.size == "number" && i.mtime < o.mtime && i.etag !== Rjc({
        mtime: i.mtime,
        size: o.size
      })) {
        if (a = await this.peekBufferForWriting(e, n), a instanceof Ai && a.byteLength === o.size) try {
          const {
            value: c
          } = await this.readFile(t, {
            limits: {
              size: o.size
            }
          });
          if (a.equals(c)) return {
            stat: o,
            buffer: a
          };
        } catch {}
        throw new qT(k(2040, null), 3, i);
      }
      return {
        stat: o,
        buffer: a
      };
    }
    async readFile(e, t, n) {
      const i = await this.withReadProvider(e);
      return t?.atomic ? this.doReadFileAtomic(i, e, t, n) : this.doReadFile(i, e, t, n);
    }
    async doReadFileAtomic(e, t, n, i) {
      return new Promise((r, s) => {
        this.writeQueue.queueFor(t, async () => {
          try {
            const o = await this.doReadFile(e, t, n, i);
            r(o);
          } catch (o) {
            s(o);
          }
        }, this.getExtUri(e).providerExtUri);
      });
    }
    async doReadFile(e, t, n, i) {
      const r = await this.doReadFileStream(e, t, {
        ...n,
        preferUnbuffered: !0
      }, i);
      return {
        ...r,
        value: await b6(r.value)
      };
    }
    async readFileStream(e, t, n) {
      const i = await this.withReadProvider(e);
      return this.doReadFileStream(i, e, t, n);
    }
    async doReadFileStream(e, t, n, i) {
      const r = new So(i);
      let s = n;
      Eos(e) && e.enforceAtomicReadFile?.(t) && (s = {
        ...n,
        atomic: !0
      });
      const o = this.validateReadFile(t, s).then(c => c, c => {
        throw r.dispose(!0), c;
      });
      let a;
      try {
        return typeof s?.etag == "string" && s.etag !== rve && (await o), s?.atomic && Eos(e) || !(F9e(e) || Tos(e)) || _ue(e) && s?.preferUnbuffered ? a = this.readFileUnbuffered(e, t, s) : Tos(e) ? a = this.readFileStreamed(e, t, r.token, s) : a = this.readFileBuffered(e, t, r.token, s), a.on("end", () => r.dispose()), a.on("error", () => r.dispose()), {
          ...(await o),
          value: a
        };
      } catch (c) {
        throw a && (await zts(a)), this.restoreReadError(c, t, s);
      }
    }
    restoreReadError(e, t, n) {
      const i = k(2041, null, this.resourceForError(t), aft(e).toString());
      return e instanceof dBt ? new dBt(i, e.stat, n) : e instanceof cft ? new cft(i, e.fileOperationResult, e.size, e.options) : new qT(i, ZO(e), n);
    }
    readFileStreamed(e, t, n, i = Object.create(null)) {
      const r = e.readFileStream(t, i, n);
      return uUg(r, {
        data: s => s instanceof Ai ? s : Ai.wrap(s),
        error: s => this.restoreReadError(s, t, i)
      }, s => Ai.concat(s));
    }
    readFileBuffered(e, t, n, i = Object.create(null)) {
      const r = Tyi();
      return PXk(e, t, r, s => s, {
        ...i,
        bufferSize: this.BUFFER_SIZE,
        errorTransformer: s => this.restoreReadError(s, t, i)
      }, n), r;
    }
    readFileUnbuffered(e, t, n) {
      const i = t9e(r => Ai.concat(r));
      return (async () => {
        try {
          let r;
          n?.atomic && Eos(e) ? r = await e.readFile(t, {
            atomic: !0
          }) : r = await e.readFile(t), typeof n?.position == "number" && (r = r.slice(n.position)), typeof n?.length == "number" && (r = r.slice(0, n.length)), this.validateReadFileLimits(t, r.byteLength, n), i.end(Ai.wrap(r));
        } catch (r) {
          i.error(r), i.end();
        }
      })(), i;
    }
    async validateReadFile(e, t) {
      const n = await this.resolve(e, {
        resolveMetadata: !0
      });
      if (n.isDirectory) throw new qT(k(2042, null, this.resourceForError(e)), 0, t);
      if (typeof t?.etag == "string" && t.etag !== rve && t.etag === n.etag) throw new dBt(k(2043, null), n, t);
      return this.validateReadFileLimits(e, n.size, t), n;
    }
    validateReadFileLimits(e, t, n) {
      if (typeof n?.limits?.size == "number" && t > n.limits.size) throw new cft(k(2044, null, this.resourceForError(e)), 7, t, n);
    }
    async canMove(e, t, n) {
      return this.doCanMoveCopy(e, t, "move", n);
    }
    async canCopy(e, t, n) {
      return this.doCanMoveCopy(e, t, "copy", n);
    }
    async doCanMoveCopy(e, t, n, i) {
      if (e.toString() !== t.toString()) try {
        const r = n === "move" ? this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e) : await this.withReadProvider(e),
          s = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t);
        await this.doValidateMoveCopy(r, e, s, t, n, i);
      } catch (r) {
        return r;
      }
      return !0;
    }
    async move(e, t, n) {
      const i = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
        r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
        s = await this.doMoveCopy(i, e, r, t, "move", !!n),
        o = await this.resolve(t, {
          resolveMetadata: !0
        });
      return this._onDidRunOperation.fire(new U9e(e, s === "move" ? 2 : 3, o)), o;
    }
    async copy(e, t, n) {
      const i = await this.withReadProvider(e),
        r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
        s = await this.doMoveCopy(i, e, r, t, "copy", !!n),
        o = await this.resolve(t, {
          resolveMetadata: !0
        });
      return this._onDidRunOperation.fire(new U9e(e, s === "copy" ? 3 : 2, o)), o;
    }
    async doMoveCopy(e, t, n, i, r, s) {
      if (t.toString() === i.toString()) return r;
      const {
        exists: o,
        isSameResourceWithDifferentPathCase: a
      } = await this.doValidateMoveCopy(e, t, n, i, r, s);
      if (o && !a && s && (await this.del(i, {
        recursive: !0
      })), await this.mkdirp(n, this.getExtUri(n).providerExtUri.dirname(i)), r === "copy") {
        if (e === n && Cos(e)) await e.copy(t, i, {
          overwrite: s
        });else {
          const c = await this.resolve(t);
          c.isDirectory ? await this.doCopyFolder(e, c, n, i) : await this.doCopyFile(e, t, n, i);
        }
        return r;
      } else return e === n ? (await e.rename(t, i, {
        overwrite: s
      }), r) : (await this.doMoveCopy(e, t, n, i, "copy", s), await this.del(t, {
        recursive: !0
      }), "copy");
    }
    async doCopyFile(e, t, n, i) {
      if (F9e(e) && F9e(n)) return this.doPipeBuffered(e, t, n, i);
      if (F9e(e) && _ue(n)) return this.doPipeBufferedToUnbuffered(e, t, n, i);
      if (_ue(e) && F9e(n)) return this.doPipeUnbufferedToBuffered(e, t, n, i);
      if (_ue(e) && _ue(n)) return this.doPipeUnbuffered(e, t, n, i);
    }
    async doCopyFolder(e, t, n, i) {
      await n.mkdir(i), Array.isArray(t.children) && (await Lm.settled(t.children.map(async r => {
        const s = this.getExtUri(n).providerExtUri.joinPath(i, r.name);
        return r.isDirectory ? this.doCopyFolder(e, await this.resolve(r.resource), n, s) : this.doCopyFile(e, r.resource, n, s);
      })));
    }
    async doValidateMoveCopy(e, t, n, i, r, s) {
      let o = !1;
      if (e === n) {
        const {
          providerExtUri: c,
          isPathCaseSensitive: l
        } = this.getExtUri(e);
        if (l || (o = c.isEqual(t, i)), o && r === "copy") throw new Error(k(2045, null, this.resourceForError(t), this.resourceForError(i)));
        if (!o && c.isEqualOrParent(i, t)) throw new Error(k(2046, null, this.resourceForError(t), this.resourceForError(i)));
      }
      const a = await this.exists(i);
      if (a && !o) {
        if (!s) throw new qT(k(2047, null, this.resourceForError(t), this.resourceForError(i)), 4);
        if (e === n) {
          const {
            providerExtUri: c
          } = this.getExtUri(e);
          if (c.isEqualOrParent(t, i)) throw new Error(k(2048, null, this.resourceForError(t), this.resourceForError(i)));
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
        providerExtUri: t ? Sl : Wfe,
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
      return this._onDidRunOperation.fire(new U9e(e, 0, n)), n;
    }
    async mkdirp(e, t) {
      const n = [],
        {
          providerExtUri: i
        } = this.getExtUri(e);
      for (; !i.isEqual(t, i.dirname(t));) try {
        const r = await e.stat(t);
        if (!r || typeof r.type != "number") {
          n.push(i.basename(t)), t = i.dirname(t);
          continue;
        }
        if ((r.type & GP.Directory) === 0) throw new Error(k(2049, null, this.resourceForError(t)));
        break;
      } catch (r) {
        if (xYe(r) !== xb.FileNotFound) throw r;
        n.push(i.basename(t)), t = i.dirname(t);
      }
      for (let r = n.length - 1; r >= 0; r--) {
        t = i.joinPath(t, n[r]);
        try {
          await e.mkdir(t);
        } catch (s) {
          if (xYe(s) !== xb.FileExists) throw s;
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
        i = !!t?.useTrash;
      if (i && !(n.capabilities & 4096)) throw new Error(k(2050, null, this.resourceForError(e)));
      const r = t?.atomic;
      if (r && !(n.capabilities & 65536)) throw new Error(k(2051, null, this.resourceForError(e)));
      if (i && r) throw new Error(k(2052, null, this.resourceForError(e)));
      let s;
      try {
        s = await n.stat(e);
      } catch {}
      if (s) this.throwIfFileIsReadonly(e, s);else throw new qT(k(2053, null, this.resourceForError(e)), 1);
      if (!!!t?.recursive) {
        const a = await this.resolve(e);
        if (a.isDirectory && Array.isArray(a.children) && a.children.length > 0) throw new Error(k(2054, null, this.resourceForError(e)));
      }
      return n;
    }
    async del(e, t) {
      const n = await this.doValidateDelete(e, t);
      let i = t;
      if (UHg(n) && !i?.atomic) {
        const a = n.enforceAtomicDelete?.(e);
        a && (i = {
          ...t,
          atomic: a
        });
      }
      const r = !!i?.useTrash,
        s = !!i?.recursive,
        o = i?.atomic ?? !1;
      await n.delete(e, {
        recursive: s,
        useTrash: r,
        atomic: o
      }), this._onDidRunOperation.fire(new U9e(e, 1));
    }
    async cloneFile(e, t) {
      const n = await this.withProvider(e),
        i = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t);
      if (!(n === i && this.getExtUri(n).providerExtUri.isEqual(e, t))) return n === i && Ijc(n) ? n.cloneFile(e, t) : (await this.mkdirp(i, this.getExtUri(i).providerExtUri.dirname(t)), n === i && Cos(n) ? this.writeQueue.queueFor(e, () => n.copy(e, t, {
        overwrite: !0
      }), this.getExtUri(n).providerExtUri) : this.writeQueue.queueFor(e, () => this.doCopyFile(n, e, i, t), this.getExtUri(n).providerExtUri));
    }
    createWatcher(e, t) {
      return this.watch(e, {
        ...t,
        correlationId: Yei.WATCHER_CORRELATION_IDS++
      });
    }
    watch(e, t = {
      recursive: !1,
      excludes: []
    }) {
      const n = new We();
      let i = !1,
        r = () => {
          i = !0;
        };
      n.add(en(() => r())), (async () => {
        try {
          const o = await this.doWatch(e, t);
          i ? Oo(o) : r = () => Oo(o);
        } catch (o) {
          this.logService.error(o);
        }
      })();
      const s = t.correlationId;
      if (typeof s == "number") {
        const o = n.add(new be());
        return n.add(this.internalOnDidFilesChange.event(c => {
          c.correlates(s) && o.fire(c);
        })), {
          onDidChange: o.event,
          dispose: () => n.dispose()
        };
      }
      return n;
    }
    async doWatch(e, t) {
      const n = await this.withProvider(e),
        i = vC([this.getExtUri(n).providerExtUri.getComparisonKey(e), t]);
      let r = this.activeWatchers.get(i);
      return r || (r = {
        count: 0,
        disposable: n.watch(e, t)
      }, this.activeWatchers.set(i, r)), r.count += 1, en(() => {
        r && (r.count--, r.count === 0 && (Oo(r.disposable), this.activeWatchers.delete(i)));
      });
    }
    dispose() {
      this._disposingProviders = !0, this.providers.dispose(), super.dispose();
      for (const [, e] of this.activeWatchers) Oo(e.disposable);
      this.activeWatchers.clear();
    }
    async doWriteBuffered(e, t, n, i) {
      return this.writeQueue.queueFor(t, async () => {
        const r = await e.open(t, {
          create: !0,
          unlock: n?.unlock ?? !1
        });
        try {
          NFt(i) || qts(i) ? await this.doWriteStreamBufferedQueued(e, r, i) : await this.doWriteReadableBufferedQueued(e, r, i);
        } catch (s) {
          throw aft(s);
        } finally {
          await e.close(r);
        }
      }, this.getExtUri(e).providerExtUri);
    }
    async doWriteStreamBufferedQueued(e, t, n) {
      let i = 0,
        r;
      if (qts(n)) {
        if (n.buffer.length > 0) {
          const s = Ai.concat(n.buffer);
          await this.doWriteBuffer(e, t, s, s.byteLength, i, 0), i += s.byteLength;
        }
        if (n.ended) return;
        r = n.stream;
      } else r = n;
      return new Promise((s, o) => {
        n9e(r, {
          onData: async a => {
            r.pause();
            try {
              await this.doWriteBuffer(e, t, a, a.byteLength, i, 0);
            } catch (c) {
              return o(c);
            }
            i += a.byteLength, setTimeout(() => r.resume());
          },
          onError: a => o(a),
          onEnd: () => s()
        });
      });
    }
    async doWriteReadableBufferedQueued(e, t, n) {
      let i = 0,
        r;
      for (; (r = n.read()) !== null;) await this.doWriteBuffer(e, t, r, r.byteLength, i, 0), i += r.byteLength;
    }
    async doWriteBuffer(e, t, n, i, r, s) {
      let o = 0;
      for (; o < i;) {
        const a = await e.write(t, r + o, n.buffer, s + o, i - o);
        o += a;
      }
    }
    async doWriteUnbuffered(e, t, n, i) {
      let r;
      return await this.writeQueue.queueFor(t, async () => {
        r = await this.doWriteUnbufferedQueued(e, t, n, i);
      }, this.getExtUri(e).providerExtUri), r;
    }
    async doWriteUnbufferedQueued(e, t, n, i) {
      let r;
      return i instanceof Ai ? r = i : NFt(i) ? r = await b6(i) : qts(i) ? r = await yUg(i) : r = B4c(i), e.writeFile(t, r.buffer, {
        create: !0,
        overwrite: !0,
        unlock: n?.unlock ?? !1,
        atomic: n?.atomic ?? !1
      });
    }
    async doPipeBuffered(e, t, n, i) {
      return this.writeQueue.queueFor(i, () => this.doPipeBufferedQueued(e, t, n, i), this.getExtUri(n).providerExtUri);
    }
    async doPipeBufferedQueued(e, t, n, i) {
      let r, s;
      try {
        r = await e.open(t, {
          create: !1
        }), s = await n.open(i, {
          create: !0,
          unlock: !1
        });
        const o = Ai.alloc(this.BUFFER_SIZE);
        let a = 0,
          c = 0,
          l = 0;
        do l = await e.read(r, a, o.buffer, c, o.byteLength - c), await this.doWriteBuffer(n, s, o, l, a, c), a += l, c += l, c === o.byteLength && (c = 0); while (l > 0);
      } catch (o) {
        throw aft(o);
      } finally {
        await Lm.settled([typeof r == "number" ? e.close(r) : Promise.resolve(), typeof s == "number" ? n.close(s) : Promise.resolve()]);
      }
    }
    async doPipeUnbuffered(e, t, n, i) {
      return this.writeQueue.queueFor(i, () => this.doPipeUnbufferedQueued(e, t, n, i), this.getExtUri(n).providerExtUri);
    }
    async doPipeUnbufferedQueued(e, t, n, i) {
      await n.writeFile(i, await e.readFile(t), {
        create: !0,
        overwrite: !0,
        unlock: !1,
        atomic: !1
      });
    }
    async doPipeUnbufferedToBuffered(e, t, n, i) {
      return this.writeQueue.queueFor(i, () => this.doPipeUnbufferedToBufferedQueued(e, t, n, i), this.getExtUri(n).providerExtUri);
    }
    async doPipeUnbufferedToBufferedQueued(e, t, n, i) {
      const r = await n.open(i, {
        create: !0,
        unlock: !1
      });
      try {
        const s = await e.readFile(t);
        await this.doWriteBuffer(n, r, Ai.wrap(s), s.byteLength, 0, 0);
      } catch (s) {
        throw aft(s);
      } finally {
        await n.close(r);
      }
    }
    async doPipeBufferedToUnbuffered(e, t, n, i) {
      const r = await b6(this.readFileBuffered(e, t, ur.None));
      await this.doWriteUnbuffered(n, i, void 0, r);
    }
    throwIfFileSystemIsReadonly(e, t) {
      if (e.capabilities & 2048) throw new qT(k(2055, null, this.resourceForError(t)), 6);
      return e;
    }
    throwIfFileIsReadonly(e, t) {
      if ((t.permissions ?? 0) & B9e.Readonly) throw new qT(k(2056, null, this.resourceForError(e)), 6);
    }
    resourceForError(e) {
      return e.scheme === ft.file ? e.fsPath : e.toString(!0);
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