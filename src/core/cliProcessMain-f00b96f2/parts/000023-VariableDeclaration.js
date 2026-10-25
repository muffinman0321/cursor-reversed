var wr = class extends Q {
  constructor(e, t, i, r, s, n, o) {
    super(), this.fileService = t, this.extensionGalleryService = i, this.extensionSignatureVerificationService = r, this.uriIdentityService = n, this.logService = o, this.extensionsDownloadDir = e.extensionsDownloadLocation, this.extensionsTrashDir = n.extUri.joinPath(e.extensionsDownloadLocation, ".trash"), this.cache = 20, this.cleanUpPromise = this.cleanUp();
  }
  async download(e, t, i, r) {
    await this.cleanUpPromise;
    const s = await this.downloadVSIX(e, t);
    if (!i) return {
      location: s,
      verificationStatus: void 0,
      signatureArchiveLocation: void 0
    };
    if (!e.isSigned) return {
      location: s,
      verificationStatus: ge.NotSigned,
      signatureArchiveLocation: void 0
    };
    let n;
    try {
      n = await this.downloadSignatureArchive(e);
      const o = (await this.extensionSignatureVerificationService.verify(e.identifier.id, e.version, s.fsPath, n.fsPath, r))?.code;
      if (o === ge.PackageIsInvalidZip || o === ge.SignatureArchiveIsInvalidZip) {
        try {
          await this.delete(s);
        } catch (a) {
          this.logService.error(a);
        }
        try {
          await this.delete(n);
        } catch (a) {
          this.logService.error(a);
        }
        throw new _e(Qh, "CorruptZip");
      }
      return {
        location: s,
        verificationStatus: o,
        signatureArchiveLocation: n
      };
    } catch (o) {
      try {
        await this.delete(s);
      } catch (a) {
        this.logService.error(a);
      }
      if (n) try {
        await this.delete(n);
      } catch (a) {
        this.logService.error(a);
      }
      throw o;
    }
  }
  async downloadVSIX(e, t) {
    try {
      const i = z(this.extensionsDownloadDir, this.getName(e));
      return await this.doDownload(e, "vsix", async () => {
        await this.downloadFile(e, i, r => this.extensionGalleryService.download(e, r, t));
        try {
          await this.validate(i.fsPath, "extension/package.json");
        } catch (r) {
          try {
            await this.fileService.del(i);
          } catch (s) {
            this.logService.warn(`Error while deleting: ${i.path}`, q(s));
          }
          throw r;
        }
      }, 2), i;
    } catch (i) {
      throw be(i, "Download");
    }
  }
  async downloadSignatureArchive(e) {
    try {
      const t = z(this.extensionsDownloadDir, `${this.getName(e)}${wr.SignatureArchiveExtension}`);
      return await this.doDownload(e, "sigzip", async () => {
        await this.extensionGalleryService.downloadSignatureArchive(e, t);
        try {
          await this.validate(t.fsPath, ".signature.p7s");
        } catch (i) {
          try {
            await this.fileService.del(t);
          } catch (r) {
            this.logService.warn(`Error while deleting: ${t.path}`, q(r));
          }
          throw i;
        }
      }, 2), t;
    } catch (t) {
      throw be(t, "DownloadSignature");
    }
  }
  async downloadFile(e, t, i) {
    if (this.logService.info("Started downloading extension:", e.identifier.id, e.version, t.toString()), await this.fileService.exists(t)) {
      this.logService.info("No need to download extension as it exists already.", e.identifier.id, e.version, t.toString());
      return;
    }
    if (t.scheme !== le.file) {
      this.logService.info("Downloading extension from web:", e.identifier.id, e.version, t.toString()), await i(t);
      return;
    }
    const r = z(this.extensionsDownloadDir, `.${dt()}`);
    try {
      await i(r);
    } catch (s) {
      try {
        await this.fileService.del(r);
      } catch {}
      throw s;
    }
    try {
      await de.rename(r.fsPath, t.fsPath, 120 * 1e3);
    } catch (s) {
      try {
        await this.fileService.del(r);
      } catch {}
      let n = !1;
      try {
        n = await this.fileService.exists(t);
      } catch {}
      if (n) this.logService.info("Rename failed because the file was downloaded by another source. So ignoring renaming.", e.identifier.id, t.path);else throw this.logService.info(`Rename failed because of ${q(s)}. Deleted the file from downloaded location`, r.path), s;
    }
  }
  async doDownload(e, t, i, r) {
    let s = 1;
    for (;;) try {
      return await i(), s;
    } catch (n) {
      if (s++ > r) throw n;
      this.logService.warn(`Failed downloading ${t}. ${q(n)}. Retry again...`, e.identifier.id);
    }
  }
  async validate(e, t) {
    try {
      await ef(e, t);
    } catch (i) {
      throw Ba(i);
    }
  }
  async delete(e) {
    await this.cleanUpPromise;
    const t = this.uriIdentityService.extUri.relativePath(this.extensionsDownloadDir, e);
    t ? await this.fileService.move(e, this.uriIdentityService.extUri.joinPath(this.extensionsTrashDir, t), !0) : await this.fileService.del(e);
  }
  async cleanUp() {
    try {
      if (!(await this.fileService.exists(this.extensionsDownloadDir))) {
        this.logService.trace("Extension VSIX downloads cache dir does not exist");
        return;
      }
      try {
        await this.fileService.del(this.extensionsTrashDir, {
          recursive: !0
        });
      } catch (t) {
        Ge(t) !== 1 && this.logService.error(t);
      }
      const e = await this.fileService.resolve(this.extensionsDownloadDir, {
        resolveMetadata: !0
      });
      if (e.children) {
        const t = [],
          i = [],
          r = [];
        for (const o of e.children) if (o.name.endsWith(wr.SignatureArchiveExtension)) r.push(o.resource);else {
          const a = pt.parse(o.name);
          a && i.push([a, o]);
        }
        const s = _h(i, ([o]) => o),
          n = [];
        for (const o of s) o.sort((a, l) => xh(a[0].version, l[0].version)), t.push(...o.slice(1).map(a => a[1].resource)), n.push(o[0][1]);
        n.sort((o, a) => o.mtime - a.mtime), t.push(...n.slice(0, Math.max(0, n.length - this.cache)).map(o => o.resource)), t.push(...r), await ht.settled(t.map(o => (this.logService.trace("Deleting from cache", o.path), this.fileService.del(o))));
      }
    } catch (e) {
      this.logService.error(e);
    }
  }
  getName(e) {
    return pt.create(e).toString().toLowerCase();
  }
};
wr.SignatureArchiveExtension = ".sigzip", wr = N([x(0, St), x(1, ke), x(2, yi), x(3, Fh), x(4, ii), x(5, je), x(6, pe)], wr), b();
import { fork as D4 } from "child_process";
var za = class extends Q {
  constructor(e, t) {
    super(), this.userDataProfilesService = e, this.logService = t, this.processesLimiter = new Fr(5);
  }
  async postUninstall(e) {
    const t = this.parseScript(e, "uninstall");
    t && (this.logService.info(e.identifier.id, e.manifest.version, "Running post uninstall script"), await this.processesLimiter.queue(async () => {
      try {
        await this.runLifecycleHook(t.script, "uninstall", t.args, !0, e), this.logService.info("Finished running post uninstall script", e.identifier.id, e.manifest.version);
      } catch (i) {
        this.logService.error("Failed to run post uninstall script", e.identifier.id, e.manifest.version), this.logService.error(i);
      }
    }));
    try {
      await de.rm(this.getExtensionStoragePath(e));
    } catch (i) {
      this.logService.error("Error while removing extension storage path", e.identifier.id), this.logService.error(i);
    }
  }
  parseScript(e, t) {
    const i = `vscode:${t}`;
    if (e.location.scheme === le.file && e.manifest && e.manifest.scripts && typeof e.manifest.scripts[i] == "string") {
      const r = e.manifest.scripts[i].split(" ");
      return r.length < 2 || r[0] !== "node" || !r[1] ? (this.logService.warn(e.identifier.id, e.manifest.version, `${i} should be a node script`), null) : {
        script: H(e.location.fsPath, r[1]),
        args: r.slice(2) || []
      };
    }
    return null;
  }
  runLifecycleHook(e, t, i, r, s) {
    return new Promise((n, o) => {
      const a = this.start(e, t, i, s);
      let l;
      const c = h => {
        l && (clearTimeout(l), l = null), h ? o(h) : n(void 0);
      };
      a.on("error", h => {
        c(Ci(h) || "Unknown");
      }), a.on("exit", (h, f) => {
        c(h ? `post-${t} process exited with code ${h}` : void 0);
      }), r && (l = setTimeout(() => {
        l = null, a.kill(), o("timed out");
      }, 5e3));
    });
  }
  start(e, t, i, r) {
    const s = {
        silent: !0,
        execArgv: void 0
      },
      n = D4(e, [`--type=extension-post-${t}`, ...i], s);
    n.stdout.setEncoding("utf8"), n.stderr.setEncoding("utf8");
    const o = ne.fromNodeEventEmitter(n.stdout, "data"),
      a = ne.fromNodeEventEmitter(n.stderr, "data");
    this._register(o(h => this.logService.info(r.identifier.id, r.manifest.version, `post-${t}`, h))), this._register(a(h => this.logService.error(r.identifier.id, r.manifest.version, `post-${t}`, h)));
    const l = ne.any(ne.map(o, h => ({
      data: `%c${h}`,
      format: [""]
    }), this._store), ne.map(a, h => ({
      data: `%c${h}`,
      format: ["color: red"]
    }), this._store));
    return ne.debounce(l, (h, f) => h ? {
      data: h.data + f.data,
      format: [...h.format, ...f.format]
    } : {
      data: f.data,
      format: f.format
    }, 100, void 0, void 0, void 0, this._store)(h => {
      console.group(r.identifier.id), console.log(h.data, ...h.format), console.groupEnd();
    }), n;
  }
  getExtensionStoragePath(e) {
    return H(this.userDataProfilesService.defaultProfile.globalStorageHome.fsPath, e.identifier.id.toLowerCase());
  }
};
za = N([x(0, Dt), x(1, pe)], za), b();
var L4 = class extends Q {
  constructor(e, t, i, r, s) {
    super(), this.userDataProfilesService = e, this.fileService = t, this.uriIdentityService = i, this.logService = s, this._register(r.onDidInstallExtensions(n => this.onDidInstallExtensions(n))), this._register(r.onDidUninstallExtension(n => this.onDidUnInstallExtension(n)));
  }
  onDidInstallExtensions(e) {
    for (const t of e) t.local && this.invalidate(t.profileLocation);
  }
  onDidUnInstallExtension(e) {
    e.error || this.invalidate(e.profileLocation);
  }
  async invalidate(e) {
    if (e) for (const t of this.userDataProfilesService.profiles) this.uriIdentityService.extUri.isEqual(t.extensionsResource, e) && (await this.deleteUserCacheFile(t));else await this.deleteUserCacheFile(this.userDataProfilesService.defaultProfile);
  }
  async deleteUserCacheFile(e) {
    try {
      await this.fileService.del(this.uriIdentityService.extUri.joinPath(e.cacheHome, fh));
    } catch (t) {
      Ge(t) !== 1 && this.logService.error(t);
    }
  }
};
b();
var T4 = class extends Q {
    constructor(e, t, i, r, s, n, o) {
      super(), this.extensionManagementService = e, this.extensionsScannerService = t, this.userDataProfilesService = i, this.extensionsProfileScannerService = r, this.uriIdentityService = s, this.fileService = n, this.logService = o, this._onDidChangeExtensionsByAnotherSource = this._register(new M()), this.onDidChangeExtensionsByAnotherSource = this._onDidChangeExtensionsByAnotherSource.event, this.allExtensions = new Map(), this.extensionsProfileWatchDisposables = this._register(new As()), this.initialize().then(null, a => o.error("Error while initializing Extensions Watcher", q(a)));
    }
    async initialize() {
      await this.extensionsScannerService.initializeDefaultProfileExtensions(), await this.onDidChangeProfiles(this.userDataProfilesService.profiles), this.registerListeners(), await this.deleteExtensionsNotInProfiles();
    }
    registerListeners() {
      this._register(this.userDataProfilesService.onDidChangeProfiles(e => this.onDidChangeProfiles(e.added))), this._register(this.extensionsProfileScannerService.onAddExtensions(e => this.onAddExtensions(e))), this._register(this.extensionsProfileScannerService.onDidAddExtensions(e => this.onDidAddExtensions(e))), this._register(this.extensionsProfileScannerService.onRemoveExtensions(e => this.onRemoveExtensions(e))), this._register(this.extensionsProfileScannerService.onDidRemoveExtensions(e => this.onDidRemoveExtensions(e))), this._register(this.fileService.onDidFilesChange(e => this.onDidFilesChange(e)));
    }
    async onDidChangeProfiles(e) {
      try {
        e.length && (await Promise.all(e.map(t => (this.extensionsProfileWatchDisposables.set(t.id, ic(this.fileService.watch(this.uriIdentityService.extUri.dirname(t.extensionsResource)), this.fileService.watch(t.extensionsResource))), this.populateExtensionsFromProfile(t.extensionsResource)))));
      } catch (t) {
        throw this.logService.error(t), t;
      }
    }
    async onAddExtensions(e) {
      for (const t of e.extensions) this.addExtensionWithKey(this.getKey(t.identifier, t.version), e.profileLocation);
    }
    async onDidAddExtensions(e) {
      for (const t of e.extensions) {
        const i = this.getKey(t.identifier, t.version);
        e.error ? this.removeExtensionWithKey(i, e.profileLocation) : this.addExtensionWithKey(i, e.profileLocation);
      }
    }
    async onRemoveExtensions(e) {
      for (const t of e.extensions) this.removeExtensionWithKey(this.getKey(t.identifier, t.version), e.profileLocation);
    }
    async onDidRemoveExtensions(e) {
      const t = [],
        i = [];
      for (const r of e.extensions) {
        const s = this.getKey(r.identifier, r.version);
        e.error ? this.addExtensionWithKey(s, e.profileLocation) : (this.removeExtensionWithKey(s, e.profileLocation), this.allExtensions.has(s) || (this.logService.debug("Extension is removed from all profiles", r.identifier.id, r.version), i.push(this.extensionManagementService.scanInstalledExtensionAtLocation(r.location).then(n => {
          n ? t.push(n) : this.logService.info("Extension not found at the location", r.location.toString());
        }, n => this.logService.error(n)))));
      }
      try {
        await Promise.all(i), t.length && (await this.deleteExtensionsNotInProfiles(t));
      } catch (r) {
        this.logService.error(r);
      }
    }
    onDidFilesChange(e) {
      for (const t of this.userDataProfilesService.profiles) e.contains(t.extensionsResource, 0, 1) && this.onDidExtensionsProfileChange(t.extensionsResource);
    }
    async onDidExtensionsProfileChange(e) {
      const t = [],
        i = [],
        r = await this.extensionsProfileScannerService.scanProfileExtensions(e),
        s = new Set(),
        n = new Set();
      for (const [o, a] of this.allExtensions) a.has(e) && n.add(o);
      for (const o of r) {
        const a = this.getKey(o.identifier, o.version);
        s.add(a), n.has(a) || (t.push(o.identifier), this.addExtensionWithKey(a, e));
      }
      for (const o of n) if (!s.has(o)) {
        const a = this.fromKey(o);
        a && (i.push(a.identifier), this.removeExtensionWithKey(o, e));
      }
      (t.length || i.length) && this._onDidChangeExtensionsByAnotherSource.fire({
        added: t.length ? {
          extensions: t,
          profileLocation: e
        } : void 0,
        removed: i.length ? {
          extensions: i,
          profileLocation: e
        } : void 0
      });
    }
    async populateExtensionsFromProfile(e) {
      const t = await this.extensionsProfileScannerService.scanProfileExtensions(e);
      for (const i of t) this.addExtensionWithKey(this.getKey(i.identifier, i.version), e);
    }
    async deleteExtensionsNotInProfiles(e) {
      e || (e = (await this.extensionManagementService.scanAllUserInstalledExtensions()).filter(i => !this.allExtensions.has(this.getKey(i.identifier, i.manifest.version)))), e.length && (await this.extensionManagementService.deleteExtensions(...e));
    }
    addExtensionWithKey(e, t) {
      let i = this.allExtensions.get(e);
      i || this.allExtensions.set(e, i = new Kn(r => this.uriIdentityService.extUri.getComparisonKey(r))), i.add(t);
    }
    removeExtensionWithKey(e, t) {
      const i = this.allExtensions.get(e);
      i && i.delete(t), i?.size || this.allExtensions.delete(e);
    }
    getKey(e, t) {
      return `${mr.toKey(e.id)}@${t}`;
    }
    fromKey(e) {
      const [t, i] = da(e);
      return i ? {
        identifier: {
          id: t
        },
        version: i
      } : void 0;
    }
  },
  C4 = ca,
  Ga = ".vsctmp",
  Ka = class extends $a {
    constructor(e, t, i, r, s, n, o, a, l, c, h, f, d, p, v) {
      super(e, t, p, i, f, d, v), this.environmentService = r, this.extensionsScannerService = s, this.extensionsProfileScannerService = n, this.downloadService = o, this.instantiationService = a, this.fileService = l, this.configurationService = c, this.extensionGalleryManifestService = h, this.extractingGalleryExtensions = new Map(), this.knownDirectories = new Kn();
      const y = this._register(a.createInstance(za));
      this.extensionsScanner = this._register(a.createInstance(ja, w => y.postUninstall(w))), this.manifestCache = this._register(new L4(v, l, p, this, this.logService)), this.extensionsDownloader = this._register(a.createInstance(wr));
      const E = this._register(new T4(this, this.extensionsScannerService, v, n, p, l, i));
      this._register(E.onDidChangeExtensionsByAnotherSource(w => this.onDidChangeExtensionsFromAnotherSource(w))), this.watchForExtensionsNotInstalledBySystem();
    }
    getTargetPlatform() {
      return this._targetPlatformPromise || (this._targetPlatformPromise = Eh(this.fileService, this.logService)), this._targetPlatformPromise;
    }
    async zip(e) {
      this.logService.trace("ExtensionManagementService#zip", e.identifier.id);
      const t = await this.collectFiles(e),
        i = await f4(z(this.extensionsDownloader.extensionsDownloadDir, dt()).fsPath, t);
      return k.file(i);
    }
    async getManifest(e) {
      const {
          location: t,
          cleanup: i
        } = await this.downloadVsix(e),
        r = ki(t.fsPath);
      try {
        return await qa(r);
      } finally {
        await i();
      }
    }
    getInstalled(e, t = this.userDataProfilesService.defaultProfile.extensionsResource, i = {
      version: this.productService.version,
      date: this.productService.date,
      vscodeVersion: this.productService.vscodeVersion
    }) {
      return this.extensionsScanner.scanExtensions(e ?? null, t, i);
    }
    scanAllUserInstalledExtensions() {
      return this.extensionsScanner.scanAllUserExtensions();
    }
    scanInstalledExtensionAtLocation(e) {
      return this.extensionsScanner.scanUserExtensionAtLocation(e);
    }
    async computeExtensionHash(e) {
      const t = e.fsPath,
        i = async (n, o = "") => {
          const a = await de.readdir(n, {
              withFileTypes: !0
            }),
            l = [];
          for (const c of a) {
            const h = H(n, c.name),
              f = o ? `${o}/${c.name}` : c.name;
            if (!(c.name === ".signature.sigzip" || c.name === ".cursor-integrity.json")) {
              if (c.isDirectory()) {
                const d = await i(h, f);
                l.push(...d);
              } else if (c.isFile()) try {
                const d = await Wh.promises.readFile(h);
                l.push({
                  path: f,
                  content: d
                });
              } catch {
                this.logService.warn(`Could not read file for hashing: ${h}`);
              }
            }
          }
          return l;
        },
        r = await i(t);
      r.sort((n, o) => n.path.localeCompare(o.path));
      const s = zv.createHash("sha256");
      for (const n of r) s.update(n.path), s.update(n.content);
      return s.digest("hex");
    }
    async install(e, t = {}) {
      this.logService.trace("ExtensionManagementService#install", e.toString());
      const {
        location: i,
        cleanup: r
      } = await this.downloadVsix(e);
      try {
        const s = await qa(ki(i.fsPath)),
          n = gt(s.publisher, s.name);
        if (!pn.includes(n)) {
          if (s.engines && s.engines.vscode && !ts(s.engines.vscode, this.productService.vscodeVersion, this.productService.date)) throw new Error(m(1984, null, n, this.productService.vscodeVersion));
        }
        const o = this.allowedExtensionsService.isAllowed({
          id: n,
          version: s.version,
          publisherDisplayName: void 0
        });
        if (o !== !0) throw new Error(m(1985, null, o.value));
        const l = (await this.installExtensions([{
          manifest: s,
          extension: i,
          options: t
        }])).find(({
          identifier: c
        }) => X(c, {
          id: n
        }));
        if (l?.local) return l.local;
        throw l?.error ? l.error : be(l ? new Error(`Install of extension ${n} finished without producing a local extension or error`) : new Error(`Install of extension ${n} returned no result (another install may have been in progress and its outcome was not recorded)`));
      } finally {
        await r();
      }
    }
    async installFromLocation(e, t) {
      this.logService.trace("ExtensionManagementService#installFromLocation", e.toString());
      const i = await this.extensionsScanner.scanUserExtensionAtLocation(e);
      if (!i || !i.manifest.name || !i.manifest.version) throw new Error(`Cannot find a valid extension from the location ${e.toString()}`);
      return await this.addExtensionsToProfile([[i, {
        source: "resource"
      }]], t), this.logService.info("Successfully installed extension", i.identifier.id, t.toString()), i;
    }
    async installExtensionsFromProfile(e, t, i) {
      this.logService.trace("ExtensionManagementService#installExtensionsFromProfile", e, t.toString(), i.toString());
      const r = (await this.getInstalled(1, t)).filter(s => e.some(n => X(n, s.identifier)));
      if (r.length) {
        const s = await Promise.all(r.map(n => this.extensionsScanner.scanMetadata(n, t)));
        await this.addExtensionsToProfile(r.map((n, o) => [n, s[o]]), i), this.logService.info("Successfully installed extensions", r.map(n => n.identifier.id), i.toString());
      }
      return r;
    }
    async updateMetadata(e, t, i) {
      return this.logService.trace("ExtensionManagementService#updateMetadata", e.identifier.id), t.isPreReleaseVersion && (t.preRelease = !0, t.hasPreReleaseVersion = !0), t.isMachineScoped === !1 && (t.isMachineScoped = void 0), t.isBuiltin === !1 && (t.isBuiltin = void 0), t.pinned === !1 && (t.pinned = void 0), e = await this.extensionsScanner.updateMetadata(e, t, i), this.manifestCache.invalidate(i), this._onDidUpdateExtensionMetadata.fire({
        local: e,
        profileLocation: i
      }), e;
    }
    removeExtension(e) {
      return this.extensionsScanner.deleteExtension(e, "remove");
    }
    copyExtension(e, t, i, r) {
      return this.extensionsScanner.copyExtension(e, t, i, r);
    }
    copyExtensions(e, t) {
      return this.extensionsScanner.copyExtensions(e, t, {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      });
    }
    deleteExtensions(...e) {
      return this.extensionsScanner.setExtensionsForRemoval(...e);
    }
    async cleanUp() {
      this.logService.trace("ExtensionManagementService#cleanUp");
      try {
        await this.extensionsScanner.cleanUp();
      } catch (e) {
        this.logService.error(e);
      }
    }
    async download(e, t, i) {
      const {
        location: r
      } = await this.downloadExtension(e, t, !i);
      return r;
    }
    async downloadVsix(e) {
      if (e.scheme === le.file) return {
        location: e,
        async cleanup() {}
      };
      this.logService.trace("Downloading extension from", e.toString());
      const t = z(this.extensionsDownloader.extensionsDownloadDir, dt());
      return await this.downloadService.download(e, t), this.logService.info("Downloaded extension to", t.toString()), {
        location: t,
        cleanup: async () => {
          try {
            await this.fileService.del(t);
          } catch (r) {
            this.logService.error(r);
          }
        }
      };
    }
    getCurrentExtensionsManifestLocation() {
      return this.userDataProfilesService.defaultProfile.extensionsResource;
    }
    createInstallExtensionTask(e, t, i) {
      const r = t instanceof k ? new pt({
        id: gt(e.publisher, e.name)
      }, e.version) : pt.create(t);
      return this.instantiationService.createInstance(Ha, r, e, t, i, (s, n) => {
        if (t instanceof k) return this.extractVSIX(r, t, i, n);
        let o = this.extractingGalleryExtensions.get(r.toString());
        return o || (this.extractingGalleryExtensions.set(r.toString(), o = this.downloadAndExtractGalleryExtension(r, t, s, i, n)), o.finally(() => this.extractingGalleryExtensions.delete(r.toString()))), o;
      }, this.extensionsScanner);
    }
    createUninstallExtensionTask(e, t) {
      return new O4(e, t, this.extensionsProfileScannerService);
    }
    async downloadAndExtractGalleryExtension(e, t, i, r, s) {
      const n = r.donotVerifySignature === !1,
        {
          verificationStatus: o,
          location: a,
          signatureArchiveLocation: l
        } = await this.downloadExtension(t, i, n, r.context?.[am]);
      try {
        if (s.isCancellationRequested) throw new Le();
        const c = await qa(a.fsPath);
        if (!new pt(t.identifier, t.version).equals(new pt({
          id: gt(c.publisher, c.name)
        }, c.version))) throw new _e(m(1986, null, t.identifier.id), "Invalid");
        const h = await this.extensionsScanner.extractUserExtension(e, a.fsPath, !1, s);
        if (l && o === ge.Success) try {
          const f = z(h.location, ".signature.sigzip");
          await this.fileService.copy(l, f, !0), this.logService.info(`Stored signature archive for ${t.identifier.id} at ${f.fsPath}`);
        } catch (f) {
          this.logService.warn(`Failed to store signature archive for ${t.identifier.id}:`, q(f));
        }
        if (o !== ge.Success && this.environmentService.isBuilt) try {
          await this.extensionsDownloader.delete(a);
        } catch (f) {
          this.logService.warn("Error while deleting the downloaded file", a.toString(), q(f));
        }
        if (l) try {
          await this.extensionsDownloader.delete(l);
        } catch (f) {
          this.logService.warn("Error while deleting signature archive", l.toString(), q(f));
        }
        return {
          local: h,
          verificationStatus: o
        };
      } catch (c) {
        try {
          await this.extensionsDownloader.delete(a);
        } catch (h) {
          this.logService.warn("Error while deleting the downloaded file", a.toString(), q(h));
        }
        if (l) try {
          await this.extensionsDownloader.delete(l);
        } catch (h) {
          this.logService.warn("Error while deleting signature archive", l.toString(), q(h));
        }
        throw be(c);
      }
    }
    async downloadExtension(e, t, i, r) {
      if (i) {
        const l = this.productService.extensionsGallery?.serviceUrl ?? "";
        Ev(l) || (this.logService.info(`Extension signature verification skipped: gallery does not support signature verification (${l})`), i = !1);
      }
      const {
          location: s,
          verificationStatus: n,
          signatureArchiveLocation: o
        } = await this.extensionsDownloader.download(e, t, i, r),
        a = (await this.extensionGalleryManifestService.getExtensionGalleryManifest())?.capabilities.signing?.allRepositorySigned;
      if (n !== ge.Success && !(n === ge.NotSigned && !a) && i && this.environmentService.isBuilt && !(tt && this.productService.quality === "stable")) {
        try {
          await this.extensionsDownloader.delete(s);
        } catch (l) {
          this.logService.warn("Error while deleting the downloaded file", s.toString(), q(l));
        }
        if (o) try {
          await this.extensionsDownloader.delete(o);
        } catch (l) {
          this.logService.warn("Error while deleting signature archive", o.toString(), q(l));
        }
        if (!n) throw new _e(m(1987, null), "SignatureVerificationInternal");
        switch (n) {
          case ge.NotSigned:
            throw new _e(m(1988, null), "PackageNotSigned");
          case ge.PackageIntegrityCheckFailed:
          case ge.SignatureIsInvalid:
          case ge.SignatureManifestIsInvalid:
          case ge.SignatureIntegrityCheckFailed:
          case ge.EntryIsMissing:
          case ge.EntryIsTampered:
          case ge.Untrusted:
          case ge.CertificateRevoked:
          case ge.SignatureIsNotValid:
          case ge.SignatureArchiveHasTooManyEntries:
            throw new _e(m(1989, null, n), "SignatureVerificationFailed");
        }
        throw new _e(m(1990, null, n), "SignatureVerificationInternal");
      }
      return {
        location: s,
        verificationStatus: n,
        signatureArchiveLocation: o
      };
    }
    async extractVSIX(e, t, i, r) {
      return {
        local: await this.extensionsScanner.extractUserExtension(e, ki(t.fsPath), It(i.keepExisting) ? !i.keepExisting : !0, r)
      };
    }
    async collectFiles(e) {
      const t = async r => {
        let s = await de.readdir(r);
        s = s.map(a => H(r, a));
        const n = await Promise.all(s.map(a => Wh.promises.stat(a)));
        let o = Promise.resolve([]);
        return n.forEach((a, l) => {
          const c = s[l];
          a.isFile() && (o = o.then(h => [...h, c])), a.isDirectory() && (o = o.then(h => t(c).then(f => [...h, ...f])));
        }), o;
      };
      return (await t(e.location.fsPath)).map(r => ({
        path: `extension/${Ac(e.location.fsPath, r)}`,
        localPath: r
      }));
    }
    async onDidChangeExtensionsFromAnotherSource({
      added: e,
      removed: t
    }) {
      if (t) {
        const i = e && this.uriIdentityService.extUri.isEqual(t.profileLocation, e.profileLocation) ? t.extensions.filter(r => e.extensions.every(s => !X(s, r))) : t.extensions;
        for (const r of i) this.logService.info("Extensions removed from another source", r.id, t.profileLocation.toString()), this._onDidUninstallExtension.fire({
          identifier: r,
          profileLocation: t.profileLocation
        });
      }
      if (e) {
        const r = (await this.getInstalled(1, e.profileLocation)).filter(s => e.extensions.some(n => X(n, s.identifier)));
        this._onDidInstallExtensions.fire(r.map(s => (this.logService.info("Extensions added from another source", s.identifier.id, e.profileLocation.toString()), {
          identifier: s.identifier,
          local: s,
          profileLocation: e.profileLocation,
          operation: 1
        })));
      }
    }
    async watchForExtensionsNotInstalledBySystem() {
      this._register(this.extensionsScanner.onExtract(t => this.knownDirectories.add(t)));
      const e = await this.fileService.resolve(this.extensionsScannerService.userExtensionsLocation);
      for (const t of e.children ?? []) t.isDirectory && this.knownDirectories.add(t.resource);
      this._register(this.fileService.watch(this.extensionsScannerService.userExtensionsLocation)), this._register(this.fileService.onDidFilesChange(t => this.onDidFilesChange(t)));
    }
    async onDidFilesChange(e) {
      if (!e.affects(this.extensionsScannerService.userExtensionsLocation, 1)) return;
      const t = [];
      for (const i of e.rawAdded) {
        if (this.knownDirectories.has(i) || !this.uriIdentityService.extUri.isEqual(this.uriIdentityService.extUri.dirname(i), this.extensionsScannerService.userExtensionsLocation) || this.uriIdentityService.extUri.isEqual(i, this.uriIdentityService.extUri.joinPath(this.extensionsScannerService.userExtensionsLocation, ".obsolete")) || this.uriIdentityService.extUri.basename(i).startsWith(".") || this.uriIdentityService.extUri.basename(i).endsWith(Ga)) continue;
        try {
          if (!(await this.fileService.stat(i)).isDirectory) continue;
        } catch (s) {
          Ge(s) !== 1 && this.logService.error(s);
          continue;
        }
        const r = await this.extensionsScanner.scanUserExtensionAtLocation(i);
        r && r.installedTimestamp === void 0 && (this.knownDirectories.add(i), t.push(r));
      }
      t.length && (await this.addExtensionsToProfile(t.map(i => [i, void 0]), this.userDataProfilesService.defaultProfile.extensionsResource), this.logService.info("Added extensions to default profile from external source", t.map(i => i.identifier.id)));
    }
    async addExtensionsToProfile(e, t) {
      const i = e.map(r => r[0]);
      await this.extensionsScanner.unsetExtensionsForRemoval(...i.map(r => pt.create(r))), await this.extensionsProfileScannerService.addExtensionsToProfile(e, t), this._onDidInstallExtensions.fire(i.map(r => ({
        local: r,
        identifier: r.identifier,
        operation: 1,
        profileLocation: t
      })));
    }
  };
Ka = N([x(0, yi), x(1, ii), x(2, pe), x(3, St), x(4, Pn), x(5, _i), x(6, ju), x(7, js), x(8, ke), x(9, Jt), x(10, rs), x(11, ot), x(12, Vi), x(13, je), x(14, Dt)], Ka);