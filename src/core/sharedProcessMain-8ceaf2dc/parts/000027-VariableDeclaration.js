var hu = class extends w1 {
  constructor(e, t, i, r, s, n, o, a, c, l, h, d) {
    super(), this.extensionKey = e, this.manifest = t, this.source = i, this.options = r, this.extractExtensionFn = s, this.extensionsScanner = n, this.uriIdentityService = o, this.galleryService = a, this.userDataProfilesService = c, this.extensionsScannerService = l, this.extensionsProfileScannerService = h, this.logService = d, this._operation = 2, this.identifier = this.extensionKey.identifier;
  }
  get operation() {
    return this.options.operation ?? this._operation;
  }
  get verificationStatus() {
    return this._verificationStatus;
  }
  async doRun(e) {
    const i = (await this.extensionsScanner.scanExtensions(1, this.options.profileLocation, this.options.productVersion)).find(o => j(o.identifier, this.identifier));
    i && (this._operation = 3);
    const r = {
      isApplicationScoped: this.options.isApplicationScoped || i?.isApplicationScoped,
      isMachineScoped: this.options.isMachineScoped || i?.isMachineScoped,
      isBuiltin: this.options.isBuiltin || i?.isBuiltin,
      isSystem: i?.type === 0 ? !0 : void 0,
      installedTimestamp: Date.now(),
      pinned: this.options.installGivenVersion ? !0 : this.options.pinned ?? i?.pinned,
      source: this.source instanceof P ? "vsix" : "gallery"
    };
    let s;
    if (this.source instanceof P) {
      if (i && this.extensionKey.equals(new kt(i.identifier, i.manifest.version))) try {
        await this.extensionsScanner.deleteExtension(i, "existing");
      } catch {
        throw new Error(y(1993, null, this.manifest.displayName || this.manifest.name));
      }
      const o = await this.unsetIfRemoved(this.extensionKey);
      if (o) try {
        await this.extensionsScanner.deleteExtension(o, "existing");
      } catch {
        throw new Error(y(1994, null, this.manifest.displayName || this.manifest.name));
      }
    } else {
      if (r.id = this.source.identifier.uuid, r.publisherId = this.source.publisherId, r.publisherDisplayName = this.source.publisherDisplayName, r.targetPlatform = this.source.properties.targetPlatform, r.updated = !!i, r.private = this.source.private, r.isPreReleaseVersion = this.source.properties.isPreReleaseVersion, r.hasPreReleaseVersion = i?.hasPreReleaseVersion || this.source.properties.isPreReleaseVersion, r.preRelease = zt(this.options.preRelease) ? this.options.preRelease : this.options.installPreReleaseVersion || this.source.properties.isPreReleaseVersion || i?.preRelease, i && i.type !== 0 && i.manifest.version === this.source.version && !(!["undefined", "web"].includes(i.targetPlatform) && this.source.properties.targetPlatform !== "web" && i.targetPlatform !== this.source.properties.targetPlatform)) return this.extensionsScanner.updateMetadata(i, r, this.options.profileLocation);
      s = await this.unsetIfRemoved(this.extensionKey);
    }
    if (e.isCancellationRequested) throw Le(new We());
    if (!s) {
      const o = await this.extractExtensionFn(this.operation, e);
      s = o.local, this._verificationStatus = o.verificationStatus;
    }
    if (this.uriIdentityService.extUri.isEqual(this.userDataProfilesService.defaultProfile.extensionsResource, this.options.profileLocation)) try {
      await this.extensionsScannerService.initializeDefaultProfileExtensions();
    } catch (o) {
      throw Le(o, "IntializeDefaultProfile");
    }
    if (e.isCancellationRequested) throw Le(new We());
    try {
      await this.extensionsProfileScannerService.addExtensionsToProfile([[s, r]], this.options.profileLocation, !s.isValid);
    } catch (o) {
      throw Le(o, "AddToProfile");
    }
    const n = await this.extensionsScanner.scanLocalExtension(s.location, 1, this.options.profileLocation);
    if (!n) throw new De("Cannot find the installed extension", "InstalledExtensionNotFound");
    return this.source instanceof P && this.updateMetadata(s, e), n;
  }
  async unsetIfRemoved(e) {
    const [t] = await this.extensionsScanner.unsetExtensionsForRemoval(e);
    if (t) return this.logService.info("Removed the extension from removed list:", e.id), (await this.extensionsScanner.scanAllUserExtensions()).find(r => kt.create(r).equals(e));
  }
  async updateMetadata(e, t) {
    try {
      let [i] = await this.galleryService.getExtensions([{
        id: e.identifier.id,
        version: e.manifest.version
      }], t);
      if (i || ([i] = await this.galleryService.getExtensions([{
        id: e.identifier.id
      }], t)), i) {
        const r = {
          id: i.identifier.uuid,
          publisherDisplayName: i.publisherDisplayName,
          publisherId: i.publisherId,
          isPreReleaseVersion: i.properties.isPreReleaseVersion,
          hasPreReleaseVersion: e.hasPreReleaseVersion || i.properties.isPreReleaseVersion,
          preRelease: i.properties.isPreReleaseVersion || this.options.installPreReleaseVersion
        };
        await this.extensionsScanner.updateMetadata(e, r, this.options.profileLocation);
      }
    } catch {}
  }
};
hu = C([E(6, Tt), E(7, qi), E(8, Bt), E(9, ia), E(10, Xi), E(11, se)], hu);
var S6 = class extends w1 {
  constructor(e, t, i) {
    super(), this.extension = e, this.options = t, this.extensionsProfileScannerService = i;
  }
  doRun(e) {
    return this.extensionsProfileScannerService.removeExtensionsFromProfile([this.extension.identifier], this.options.profileLocation);
  }
};
g();
var A1 = K("IExtensionRecommendationNotificationService");
g(), g();
async function D1(e, t, i, r, s, n) {
  let o;
  try {
    await E6(e, t, i, r, s, n);
  } catch (a) {
    o = a;
  } finally {
    o && s.errorTransformer && (o = s.errorTransformer(o)), typeof o < "u" && i.error(o), i.end();
  }
}
async function E6(e, t, i, r, s, n) {
  du(n);
  const o = await e.open(t, {
    create: !1
  });
  try {
    du(n);
    let a = 0,
      c = 0,
      l = s && typeof s.length == "number" ? s.length : void 0,
      h = F.alloc(Math.min(s.bufferSize, typeof l == "number" ? l : s.bufferSize)),
      d = s && typeof s.position == "number" ? s.position : 0,
      f = 0;
    do c = await e.read(o, d, h.buffer, f, h.byteLength - f), d += c, f += c, a += c, typeof l == "number" && (l -= c), f === h.byteLength && (await i.write(r(h)), h = F.alloc(Math.min(s.bufferSize, typeof l == "number" ? l : s.bufferSize)), f = 0); while (c > 0 && (typeof l != "number" || l > 0) && du(n) && b6(a, s));
    if (f > 0) {
      let p = f;
      typeof l == "number" && (p = Math.min(f, l)), i.write(r(h.slice(0, p)));
    }
  } catch (a) {
    throw pr(a);
  } finally {
    await e.close(o);
  }
}
function du(e) {
  if (e.isCancellationRequested) throw Bn();
  return !0;
}
function b6(e, t) {
  if (typeof t?.limits?.size == "number" && e > t.limits.size) throw Jt(y(2057, null), Ge.FileTooLarge);
  return !0;
}
g();
function I6(e) {
  return (e.scheme === "file" || e.scheme === "vscode-remote") && e.path.endsWith(".mdc");
}
var x6 = `---
alwaysApply: true
---
`,
  pn = class extends $ {
    constructor(e) {
      super(), this.logService = e, this.BUFFER_SIZE = 256 * 1024, this._onDidChangeFileSystemProviderRegistrations = this._register(new D()), this.onDidChangeFileSystemProviderRegistrations = this._onDidChangeFileSystemProviderRegistrations.event, this._onWillActivateFileSystemProvider = this._register(new D()), this.onWillActivateFileSystemProvider = this._onWillActivateFileSystemProvider.event, this._onDidChangeFileSystemProviderCapabilities = this._register(new D()), this.onDidChangeFileSystemProviderCapabilities = this._onDidChangeFileSystemProviderCapabilities.event, this.providers = new ws(), this._disposingProviders = !1, this._onDidRunOperation = this._register(new D()), this.onDidRunOperation = this._onDidRunOperation.event, this.internalOnDidFilesChange = this._register(new D()), this._onDidUncorrelatedFilesChange = this._register(new D()), this.onDidFilesChange = this._onDidUncorrelatedFilesChange.event, this._onDidWatchError = this._register(new D()), this.onDidWatchError = this._onDidWatchError.event, this.activeWatchers = new Map(), this.writeQueue = this._register(new Mf());
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    registerNotebookCellChecker(e) {
      return this.notebookCellExistsChecker = e, pe(() => {
        this.notebookCellExistsChecker = void 0;
      });
    }
    registerProvider(e, t) {
      if (this.providers.has(e)) throw new Error(`A filesystem provider for the scheme '${e}' is already registered.`);
      Jr(`code/registerFilesystem/${e}`);
      const i = new P6(t);
      i.add(t.onDidChangeFile(s => {
        const n = new F4(s, !this.isPathCaseSensitive(t));
        this.internalOnDidFilesChange.fire(n), n.hasCorrelation() || this._onDidUncorrelatedFilesChange.fire(n);
      })), typeof t.onDidWatchError == "function" && i.add(t.onDidWatchError(s => this._onDidWatchError.fire(new Error(s)))), i.add(t.onDidChangeCapabilities(() => this._onDidChangeFileSystemProviderCapabilities.fire({
        provider: t,
        scheme: e
      }))), this.providers.set(e, i), this._onDidChangeFileSystemProviderRegistrations.fire({
        added: !0,
        scheme: e,
        provider: t
      });
      const r = pe(() => this.unregisterProvider(e));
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
      }), !this.providers.has(e) && (await tt.settled(t));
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
      return xr.map(this.providers, ([e, t]) => ({
        scheme: e,
        capabilities: t.provider.capabilities
      }));
    }
    async withProvider(e) {
      if (!kw(e)) throw new _t(y(2029, null, this.resourceForError(e)), 8);
      await this.activateProvider(e.scheme);
      const t = this.getProvider(e.scheme);
      if (!t) {
        const i = new Fi();
        throw i.message = y(2030, null, e.toString()), i;
      }
      return t;
    }
    async withReadProvider(e) {
      const t = await this.withProvider(e);
      if (zi(t) || Wt(t) || ul(t)) return t;
      throw new Error(`Filesystem provider for scheme '${e.scheme}' neither has FileReadWrite, FileReadStream nor FileOpenReadWriteClose capability which is needed for the read operation.`);
    }
    async withWriteProvider(e) {
      const t = await this.withProvider(e);
      if (zi(t) || Wt(t)) return t;
      throw new Error(`Filesystem provider for scheme '${e.scheme}' neither has FileReadWrite nor FileOpenReadWriteClose capability which is needed for the write operation.`);
    }
    async resolve(e, t) {
      try {
        return await this.doResolveFile(e, t);
      } catch (i) {
        throw Oo(i) === Ge.FileNotFound ? new _t(y(2031, null, this.resourceForError(e)), 1) : pr(i);
      }
    }
    async doResolveFile(e, t) {
      const i = await this.withProvider(e),
        r = this.isPathCaseSensitive(i),
        s = t?.resolveTo,
        n = t?.resolveSingleChildDescendants,
        o = t?.resolveMetadata,
        a = await i.stat(e);
      let c;
      return this.toFileStat(i, e, a, void 0, !!o, (l, h) => (c || (c = Wr.forUris(() => !r), c.set(e, !0), s && c.fill(!0, s)), c.get(l.resource) || c.findSuperstr(l.resource.with({
        query: null,
        fragment: null
      })) ? !0 : l.isDirectory && n ? h === 1 : !1));
    }
    async toFileStat(e, t, i, r, s, n) {
      if (!i || typeof i.type != "number") throw Jt(y(2032, null), Ge.Unknown);
      const {
          providerExtUri: o
        } = this.getExtUri(e),
        a = {
          resource: t,
          name: o.basename(t),
          isFile: (i.type & Ct.File) !== 0,
          isDirectory: (i.type & Ct.Directory) !== 0,
          isSymbolicLink: (i.type & Ct.SymbolicLink) !== 0,
          mtime: i.mtime,
          ctime: i.ctime,
          size: i.size,
          readonly: !!((i.permissions ?? 0) & Ks.Readonly) || !!(e.capabilities & 2048),
          locked: !!((i.permissions ?? 0) & Ks.Locked),
          etag: ig({
            mtime: i.mtime,
            size: i.size
          }),
          children: void 0
        };
      if (a.isDirectory && n(a, r)) {
        try {
          const c = s && al(e),
            l = c ? await e.readdirWithMetadata(t) : (await e.readdir(t)).map(([f, p]) => [f, {
              type: p
            }]),
            h = s && !c ? new As(cl) : void 0,
            d = await tt.settled(l.map(async ([f, p]) => {
              try {
                const m = o.joinPath(t, f),
                  v = h ? await h.queue(() => e.stat(m)) : p;
                return await this.toFileStat(e, m, v, l.length, s, n);
              } catch (m) {
                return this.logService.trace(m), null;
              }
            }));
          a.children = Ir(d);
        } catch (c) {
          this.logService.trace(c), a.children = [];
        }
        return a;
      }
      return a;
    }
    async resolveAll(e) {
      return tt.settled(e.map(async t => {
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
      if (e.scheme === ne.vscodeNotebookCell) return this.notebookCellExistsChecker ? await this.notebookCellExistsChecker(e) : (console.log(`[fileService.exists] Can't check if notebook cell exists: ${e.toString()}`), !1);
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
      if (!t?.overwrite && (await this.exists(e))) throw new _t(y(2033, null, this.resourceForError(e)), 3, t);
    }
    async createFile(e, t = F.fromString(""), i) {
      I6(e) && t.toString().trim() === "" && (t = F.fromString(x6)), await this.doValidateCreateFile(e, i);
      const r = await this.writeFile(e, t);
      return this._onDidRunOperation.fire(new Hr(e, 0, r)), r;
    }
    async writeFile(e, t, i) {
      const r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(e), e),
        {
          providerExtUri: s
        } = this.getExtUri(r);
      let n = i;
      if (eg(r) && !n?.atomic) {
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
          buffer: c
        } = await this.validateWriteFile(r, e, t, n);
        a || (await this.mkdirp(r, s.dirname(e))), c || (c = await this.peekBufferForWriting(r, t)), !zi(r) || Wt(r) && c instanceof F || Wt(r) && eg(r) && n?.atomic ? o = await this.doWriteUnbuffered(r, e, n, c) : await this.doWriteBuffered(r, e, n, c instanceof F ? Jy(c) : c), this._onDidRunOperation.fire(new Hr(e, 4));
      } catch (a) {
        throw new _t(y(2034, null, this.resourceForError(e), pr(a).toString()), Xe(a), n);
      }
      return o && typeof o.type == "number" ? this.toFileStat(r, e, o, void 0, !0, () => !1) : this.resolve(e, {
        resolveMetadata: !0
      });
    }
    async peekBufferForWriting(e, t) {
      let i;
      if (Wt(e) && !(t instanceof F)) {
        if (ro(t)) {
          const r = await Uy(t, 3);
          r.ended ? i = F.concat(r.buffer) : i = r;
        } else i = My(t, r => F.concat(r), 3);
      } else i = t;
      return i;
    }
    async validateWriteFile(e, t, i, r) {
      const s = !!r?.unlock;
      if (s && !(e.capabilities & 8192)) throw new Error(y(2035, null, this.resourceForError(t)));
      if (!!r?.atomic) {
        if (!(e.capabilities & 32768)) throw new Error(y(2036, null, this.resourceForError(t)));
        if (!(e.capabilities & 2)) throw new Error(y(2037, null, this.resourceForError(t)));
        if (s) throw new Error(y(2038, null, this.resourceForError(t)));
      }
      let o;
      try {
        o = await e.stat(t);
      } catch {
        return Object.create(null);
      }
      if (!o || typeof o.type != "number") return Object.create(null);
      if ((o.type & Ct.Directory) !== 0) throw new _t(y(2039, null, this.resourceForError(t)), 0, r);
      this.throwIfFileIsReadonly(t, o);
      let a;
      if (typeof r?.mtime == "number" && typeof r.etag == "string" && r.etag !== gl && typeof o.mtime == "number" && typeof o.size == "number" && r.mtime < o.mtime && r.etag !== ig({
        mtime: r.mtime,
        size: o.size
      })) {
        if (a = await this.peekBufferForWriting(e, i), a instanceof F && a.byteLength === o.size) try {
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
        throw new _t(y(2040, null), 3, r);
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
        value: await Dr(s.value)
      };
    }
    async readFileStream(e, t, i) {
      const r = await this.withReadProvider(e);
      return this.doReadFileStream(r, e, t, i);
    }
    async doReadFileStream(e, t, i, r) {
      const s = new Mt(r);
      let n = i;
      hl(e) && e.enforceAtomicReadFile?.(t) && (n = {
        ...i,
        atomic: !0
      });
      const o = this.validateReadFile(t, n).then(c => c, c => {
        throw s.dispose(!0), c;
      });
      let a;
      try {
        return typeof n?.etag == "string" && n.etag !== gl && (await o), n?.atomic && hl(e) || !(zi(e) || ul(e)) || Wt(e) && n?.preferUnbuffered ? a = this.readFileUnbuffered(e, t, n) : ul(e) ? a = this.readFileStreamed(e, t, s.token, n) : a = this.readFileBuffered(e, t, s.token, n), a.on("end", () => s.dispose()), a.on("error", () => s.dispose()), {
          ...(await o),
          value: a
        };
      } catch (c) {
        throw a && (await hf(a)), this.restoreReadError(c, t, n);
      }
    }
    restoreReadError(e, t, i) {
      const r = y(2041, null, this.resourceForError(t), pr(e).toString());
      return e instanceof pl ? new pl(r, e.stat, i) : e instanceof fl ? new fl(r, e.fileOperationResult, e.size, e.options) : new _t(r, Xe(e), i);
    }
    readFileStreamed(e, t, i, r = Object.create(null)) {
      const s = e.readFileStream(t, r, i);
      return df(s, {
        data: n => n instanceof F ? n : F.wrap(n),
        error: n => this.restoreReadError(n, t, r)
      }, n => F.concat(n));
    }
    readFileBuffered(e, t, i, r = Object.create(null)) {
      const s = ew();
      return D1(e, t, s, n => n, {
        ...r,
        bufferSize: this.BUFFER_SIZE,
        errorTransformer: n => this.restoreReadError(n, t, r)
      }, i), s;
    }
    readFileUnbuffered(e, t, i) {
      const r = Is(s => F.concat(s));
      return (async () => {
        try {
          let s;
          i?.atomic && hl(e) ? s = await e.readFile(t, {
            atomic: !0
          }) : s = await e.readFile(t), typeof i?.position == "number" && (s = s.slice(i.position)), typeof i?.length == "number" && (s = s.slice(0, i.length)), this.validateReadFileLimits(t, s.byteLength, i), r.end(F.wrap(s));
        } catch (s) {
          r.error(s), r.end();
        }
      })(), r;
    }
    async validateReadFile(e, t) {
      const i = await this.resolve(e, {
        resolveMetadata: !0
      });
      if (i.isDirectory) throw new _t(y(2042, null, this.resourceForError(e)), 0, t);
      if (typeof t?.etag == "string" && t.etag !== gl && t.etag === i.etag) throw new pl(y(2043, null), i, t);
      return this.validateReadFileLimits(e, i.size, t), i;
    }
    validateReadFileLimits(e, t, i) {
      if (typeof i?.limits?.size == "number" && t > i.limits.size) throw new fl(y(2044, null, this.resourceForError(e)), 7, t, i);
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
      return this._onDidRunOperation.fire(new Hr(e, n === "move" ? 2 : 3, o)), o;
    }
    async copy(e, t, i) {
      const r = await this.withReadProvider(e),
        s = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t),
        n = await this.doMoveCopy(r, e, s, t, "copy", !!i),
        o = await this.resolve(t, {
          resolveMetadata: !0
        });
      return this._onDidRunOperation.fire(new Hr(e, n === "copy" ? 3 : 2, o)), o;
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
        if (e === i && ll(e)) await e.copy(t, r, {
          overwrite: n
        });else {
          const c = await this.resolve(t);
          c.isDirectory ? await this.doCopyFolder(e, c, i, r) : await this.doCopyFile(e, t, i, r);
        }
        return s;
      } else return e === i ? (await e.rename(t, r, {
        overwrite: n
      }), s) : (await this.doMoveCopy(e, t, i, r, "copy", n), await this.del(t, {
        recursive: !0
      }), "copy");
    }
    async doCopyFile(e, t, i, r) {
      if (zi(e) && zi(i)) return this.doPipeBuffered(e, t, i, r);
      if (zi(e) && Wt(i)) return this.doPipeBufferedToUnbuffered(e, t, i, r);
      if (Wt(e) && zi(i)) return this.doPipeUnbufferedToBuffered(e, t, i, r);
      if (Wt(e) && Wt(i)) return this.doPipeUnbuffered(e, t, i, r);
    }
    async doCopyFolder(e, t, i, r) {
      await i.mkdir(r), Array.isArray(t.children) && (await tt.settled(t.children.map(async s => {
        const n = this.getExtUri(i).providerExtUri.joinPath(r, s.name);
        return s.isDirectory ? this.doCopyFolder(e, await this.resolve(s.resource), i, n) : this.doCopyFile(e, s.resource, i, n);
      })));
    }
    async doValidateMoveCopy(e, t, i, r, s, n) {
      let o = !1;
      if (e === i) {
        const {
          providerExtUri: c,
          isPathCaseSensitive: l
        } = this.getExtUri(e);
        if (l || (o = c.isEqual(t, r)), o && s === "copy") throw new Error(y(2045, null, this.resourceForError(t), this.resourceForError(r)));
        if (!o && c.isEqualOrParent(r, t)) throw new Error(y(2046, null, this.resourceForError(t), this.resourceForError(r)));
      }
      const a = await this.exists(r);
      if (a && !o) {
        if (!n) throw new _t(y(2047, null, this.resourceForError(t), this.resourceForError(r)), 4);
        if (e === i) {
          const {
            providerExtUri: c
          } = this.getExtUri(e);
          if (c.isEqualOrParent(t, r)) throw new Error(y(2048, null, this.resourceForError(t), this.resourceForError(r)));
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
        providerExtUri: t ? he : Pw,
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
      return this._onDidRunOperation.fire(new Hr(e, 0, i)), i;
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
        if ((s.type & Ct.Directory) === 0) throw new Error(y(2049, null, this.resourceForError(t)));
        break;
      } catch (s) {
        if (Oo(s) !== Ge.FileNotFound) throw s;
        i.push(r.basename(t)), t = r.dirname(t);
      }
      for (let s = i.length - 1; s >= 0; s--) {
        t = r.joinPath(t, i[s]);
        try {
          await e.mkdir(t);
        } catch (n) {
          if (Oo(n) !== Ge.FileExists) throw n;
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
      if (r && !(i.capabilities & 4096)) throw new Error(y(2050, null, this.resourceForError(e)));
      const s = t?.atomic;
      if (s && !(i.capabilities & 65536)) throw new Error(y(2051, null, this.resourceForError(e)));
      if (r && s) throw new Error(y(2052, null, this.resourceForError(e)));
      let n;
      try {
        n = await i.stat(e);
      } catch {}
      if (n) this.throwIfFileIsReadonly(e, n);else throw new _t(y(2053, null, this.resourceForError(e)), 1);
      if (!!!t?.recursive) {
        const a = await this.resolve(e);
        if (a.isDirectory && Array.isArray(a.children) && a.children.length > 0) throw new Error(y(2054, null, this.resourceForError(e)));
      }
      return i;
    }
    async del(e, t) {
      const i = await this.doValidateDelete(e, t);
      let r = t;
      if (O4(i) && !r?.atomic) {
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
      }), this._onDidRunOperation.fire(new Hr(e, 1));
    }
    async cloneFile(e, t) {
      const i = await this.withProvider(e),
        r = this.throwIfFileSystemIsReadonly(await this.withWriteProvider(t), t);
      if (!(i === r && this.getExtUri(i).providerExtUri.isEqual(e, t))) return i === r && Zp(i) ? i.cloneFile(e, t) : (await this.mkdirp(r, this.getExtUri(r).providerExtUri.dirname(t)), i === r && ll(i) ? this.writeQueue.queueFor(e, () => i.copy(e, t, {
        overwrite: !0
      }), this.getExtUri(i).providerExtUri) : this.writeQueue.queueFor(e, () => this.doCopyFile(i, e, r, t), this.getExtUri(i).providerExtUri));
    }
    createWatcher(e, t) {
      return this.watch(e, {
        ...t,
        correlationId: pn.WATCHER_CORRELATION_IDS++
      });
    }
    watch(e, t = {
      recursive: !1,
      excludes: []
    }) {
      const i = new ge();
      let r = !1,
        s = () => {
          r = !0;
        };
      i.add(pe(() => s())), (async () => {
        try {
          const o = await this.doWatch(e, t);
          r ? ni(o) : s = () => ni(o);
        } catch (o) {
          this.logService.error(o);
        }
      })();
      const n = t.correlationId;
      if (typeof n == "number") {
        const o = i.add(new D());
        return i.add(this.internalOnDidFilesChange.event(c => {
          c.correlates(n) && o.fire(c);
        })), {
          onDidChange: o.event,
          dispose: () => i.dispose()
        };
      }
      return i;
    }
    async doWatch(e, t) {
      const i = await this.withProvider(e),
        r = Fr([this.getExtUri(i).providerExtUri.getComparisonKey(e), t]);
      let s = this.activeWatchers.get(r);
      return s || (s = {
        count: 0,
        disposable: i.watch(e, t)
      }, this.activeWatchers.set(r, s)), s.count += 1, pe(() => {
        s && (s.count--, s.count === 0 && (ni(s.disposable), this.activeWatchers.delete(r)));
      });
    }
    dispose() {
      this._disposingProviders = !0, this.providers.dispose(), super.dispose();
      for (const [, e] of this.activeWatchers) ni(e.disposable);
      this.activeWatchers.clear();
    }
    async doWriteBuffered(e, t, i, r) {
      return this.writeQueue.queueFor(t, async () => {
        const s = await e.open(t, {
          create: !0,
          unlock: i?.unlock ?? !1
        });
        try {
          ro(r) || hc(r) ? await this.doWriteStreamBufferedQueued(e, s, r) : await this.doWriteReadableBufferedQueued(e, s, r);
        } catch (n) {
          throw pr(n);
        } finally {
          await e.close(s);
        }
      }, this.getExtUri(e).providerExtUri);
    }
    async doWriteStreamBufferedQueued(e, t, i) {
      let r = 0,
        s;
      if (hc(i)) {
        if (i.buffer.length > 0) {
          const n = F.concat(i.buffer);
          await this.doWriteBuffer(e, t, n, n.byteLength, r, 0), r += n.byteLength;
        }
        if (i.ended) return;
        s = i.stream;
      } else s = i;
      return new Promise((n, o) => {
        xs(s, {
          onData: async a => {
            s.pause();
            try {
              await this.doWriteBuffer(e, t, a, a.byteLength, r, 0);
            } catch (c) {
              return o(c);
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
      return r instanceof F ? s = r : ro(r) ? s = await Dr(r) : hc(r) ? s = await Qy(r) : s = Yy(r), e.writeFile(t, s.buffer, {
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
        const o = F.alloc(this.BUFFER_SIZE);
        let a = 0,
          c = 0,
          l = 0;
        do l = await e.read(s, a, o.buffer, c, o.byteLength - c), await this.doWriteBuffer(i, n, o, l, a, c), a += l, c += l, c === o.byteLength && (c = 0); while (l > 0);
      } catch (o) {
        throw pr(o);
      } finally {
        await tt.settled([typeof s == "number" ? e.close(s) : Promise.resolve(), typeof n == "number" ? i.close(n) : Promise.resolve()]);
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
        await this.doWriteBuffer(i, s, F.wrap(n), n.byteLength, 0, 0);
      } catch (n) {
        throw pr(n);
      } finally {
        await i.close(s);
      }
    }
    async doPipeBufferedToUnbuffered(e, t, i, r) {
      const s = await Dr(this.readFileBuffered(e, t, we.None));
      await this.doWriteUnbuffered(i, r, void 0, s);
    }
    throwIfFileSystemIsReadonly(e, t) {
      if (e.capabilities & 2048) throw new _t(y(2055, null, this.resourceForError(t)), 6);
      return e;
    }
    throwIfFileIsReadonly(e, t) {
      if ((t.permissions ?? 0) & Ks.Readonly) throw new _t(y(2056, null, this.resourceForError(e)), 6);
    }
    resourceForError(e) {
      return e.scheme === ne.file ? e.fsPath : e.toString(!0);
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
pn.WATCHER_CORRELATION_IDS = 0, pn = C([E(0, se)], pn);
var P6 = class extends ge {
  constructor(e) {
    super(), this.provider = e;
  }
};
g();
import { promises as Yi } from "fs";
g();
import * as C1 from "fs";
async function L1(e) {
  try {
    return await re.realpath(e);
  } catch {
    const i = R6(e);
    return await C1.promises.access(i, C1.constants.R_OK), i;
  }
}
function R6(e) {
  return nc(Vi(e), lt);
}
g(), g();
function O1(e) {
  return typeof e.correlationId == "number";
}
function k6(e) {
  return e.recursive === !0;
}