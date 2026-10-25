var w6 = class extends $ {
    constructor(e, t, i, r, s, n, o) {
      super(), this.extensionManagementService = e, this.extensionsScannerService = t, this.userDataProfilesService = i, this.extensionsProfileScannerService = r, this.uriIdentityService = s, this.fileService = n, this.logService = o, this._onDidChangeExtensionsByAnotherSource = this._register(new D()), this.onDidChangeExtensionsByAnotherSource = this._onDidChangeExtensionsByAnotherSource.event, this.allExtensions = new Map(), this.extensionsProfileWatchDisposables = this._register(new ws()), this.initialize().then(null, a => o.error("Error while initializing Extensions Watcher", Z(a)));
    }
    async initialize() {
      await this.extensionsScannerService.initializeDefaultProfileExtensions(), await this.onDidChangeProfiles(this.userDataProfilesService.profiles), this.registerListeners(), await this.deleteExtensionsNotInProfiles();
    }
    registerListeners() {
      this._register(this.userDataProfilesService.onDidChangeProfiles(e => this.onDidChangeProfiles(e.added))), this._register(this.extensionsProfileScannerService.onAddExtensions(e => this.onAddExtensions(e))), this._register(this.extensionsProfileScannerService.onDidAddExtensions(e => this.onDidAddExtensions(e))), this._register(this.extensionsProfileScannerService.onRemoveExtensions(e => this.onRemoveExtensions(e))), this._register(this.extensionsProfileScannerService.onDidRemoveExtensions(e => this.onDidRemoveExtensions(e))), this._register(this.fileService.onDidFilesChange(e => this.onDidFilesChange(e)));
    }
    async onDidChangeProfiles(e) {
      try {
        e.length && (await Promise.all(e.map(t => (this.extensionsProfileWatchDisposables.set(t.id, Ja(this.fileService.watch(this.uriIdentityService.extUri.dirname(t.extensionsResource)), this.fileService.watch(t.extensionsResource))), this.populateExtensionsFromProfile(t.extensionsResource)))));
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
      i || this.allExtensions.set(e, i = new Ka(r => this.uriIdentityService.extUri.getComparisonKey(r))), i.add(t);
    }
    removeExtensionWithKey(e, t) {
      const i = this.allExtensions.get(e);
      i && i.delete(t), i?.size || this.allExtensions.delete(e);
    }
    getKey(e, t) {
      return `${Yr.toKey(e.id)}@${t}`;
    }
    fromKey(e) {
      const [t, i] = KE(e);
      return i ? {
        identifier: {
          id: t
        },
        version: i
      } : void 0;
    }
  },
  au = Bs,
  cu = ".vsctmp",
  lu = class extends Zl {
    constructor(e, t, i, r, s, n, o, a, c, l, h, d, f, p, m) {
      super(e, t, p, i, d, f, m), this.environmentService = r, this.extensionsScannerService = s, this.extensionsProfileScannerService = n, this.downloadService = o, this.instantiationService = a, this.fileService = c, this.configurationService = l, this.extensionGalleryManifestService = h, this.extractingGalleryExtensions = new Map(), this.knownDirectories = new Ka();
      const v = this._register(a.createInstance(ou));
      this.extensionsScanner = this._register(a.createInstance(uu, S => v.postUninstall(S))), this.manifestCache = this._register(new y6(m, c, p, this, this.logService)), this.extensionsDownloader = this._register(a.createInstance(es));
      const w = this._register(new w6(this, this.extensionsScannerService, m, n, p, c, i));
      this._register(w.onDidChangeExtensionsByAnotherSource(S => this.onDidChangeExtensionsFromAnotherSource(S))), this.watchForExtensionsNotInstalledBySystem();
    }
    getTargetPlatform() {
      return this._targetPlatformPromise || (this._targetPlatformPromise = Vg(this.fileService, this.logService)), this._targetPlatformPromise;
    }
    async zip(e) {
      this.logService.trace("ExtensionManagementService#zip", e.identifier.id);
      const t = await this.collectFiles(e),
        i = await u6(z(this.extensionsDownloader.extensionsDownloadDir, wt()).fsPath, t);
      return P.file(i);
    }
    async getManifest(e) {
      const {
          location: t,
          cleanup: i
        } = await this.downloadVsix(e),
        r = nr(t.fsPath);
      try {
        return await nu(r);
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
          const a = await re.readdir(n, {
              withFileTypes: !0
            }),
            c = [];
          for (const l of a) {
            const h = q(n, l.name),
              d = o ? `${o}/${l.name}` : l.name;
            if (!(l.name === ".signature.sigzip" || l.name === ".cursor-integrity.json")) {
              if (l.isDirectory()) {
                const f = await i(h, d);
                c.push(...f);
              } else if (l.isFile()) try {
                const f = await S1.promises.readFile(h);
                c.push({
                  path: d,
                  content: f
                });
              } catch {
                this.logService.warn(`Could not read file for hashing: ${h}`);
              }
            }
          }
          return c;
        },
        r = await i(t);
      r.sort((n, o) => n.path.localeCompare(o.path));
      const s = n6.createHash("sha256");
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
        const s = await nu(nr(i.fsPath)),
          n = Lt(s.publisher, s.name);
        if (!wo.includes(n)) {
          if (s.engines && s.engines.vscode && !tn(s.engines.vscode, this.productService.vscodeVersion, this.productService.date)) throw new Error(y(1984, null, n, this.productService.vscodeVersion));
        }
        const o = this.allowedExtensionsService.isAllowed({
          id: n,
          version: s.version,
          publisherDisplayName: void 0
        });
        if (o !== !0) throw new Error(y(1985, null, o.value));
        const c = (await this.installExtensions([{
          manifest: s,
          extension: i,
          options: t
        }])).find(({
          identifier: l
        }) => j(l, {
          id: n
        }));
        if (c?.local) return c.local;
        throw c?.error ? c.error : Le(c ? new Error(`Install of extension ${n} finished without producing a local extension or error`) : new Error(`Install of extension ${n} returned no result (another install may have been in progress and its outcome was not recorded)`));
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
      const r = (await this.getInstalled(1, t)).filter(s => e.some(n => j(n, s.identifier)));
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
      if (e.scheme === ne.file) return {
        location: e,
        async cleanup() {}
      };
      this.logService.trace("Downloading extension from", e.toString());
      const t = z(this.extensionsDownloader.extensionsDownloadDir, wt());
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
      const r = t instanceof P ? new kt({
        id: Lt(e.publisher, e.name)
      }, e.version) : kt.create(t);
      return this.instantiationService.createInstance(hu, r, e, t, i, (s, n) => {
        if (t instanceof P) return this.extractVSIX(r, t, i, n);
        let o = this.extractingGalleryExtensions.get(r.toString());
        return o || (this.extractingGalleryExtensions.set(r.toString(), o = this.downloadAndExtractGalleryExtension(r, t, s, i, n)), o.finally(() => this.extractingGalleryExtensions.delete(r.toString()))), o;
      }, this.extensionsScanner);
    }
    createUninstallExtensionTask(e, t) {
      return new S6(e, t, this.extensionsProfileScannerService);
    }
    async downloadAndExtractGalleryExtension(e, t, i, r, s) {
      const n = r.donotVerifySignature === !1,
        {
          verificationStatus: o,
          location: a,
          signatureArchiveLocation: c
        } = await this.downloadExtension(t, i, n, r.context?.[J2]);
      try {
        if (s.isCancellationRequested) throw new We();
        const l = await nu(a.fsPath);
        if (!new kt(t.identifier, t.version).equals(new kt({
          id: Lt(l.publisher, l.name)
        }, l.version))) throw new De(y(1986, null, t.identifier.id), "Invalid");
        const h = await this.extensionsScanner.extractUserExtension(e, a.fsPath, !1, s);
        if (c && o === Ee.Success) try {
          const d = z(h.location, ".signature.sigzip");
          await this.fileService.copy(c, d, !0), this.logService.info(`Stored signature archive for ${t.identifier.id} at ${d.fsPath}`);
        } catch (d) {
          this.logService.warn(`Failed to store signature archive for ${t.identifier.id}:`, Z(d));
        }
        if (o !== Ee.Success && this.environmentService.isBuilt) try {
          await this.extensionsDownloader.delete(a);
        } catch (d) {
          this.logService.warn("Error while deleting the downloaded file", a.toString(), Z(d));
        }
        if (c) try {
          await this.extensionsDownloader.delete(c);
        } catch (d) {
          this.logService.warn("Error while deleting signature archive", c.toString(), Z(d));
        }
        return {
          local: h,
          verificationStatus: o
        };
      } catch (l) {
        try {
          await this.extensionsDownloader.delete(a);
        } catch (h) {
          this.logService.warn("Error while deleting the downloaded file", a.toString(), Z(h));
        }
        if (c) try {
          await this.extensionsDownloader.delete(c);
        } catch (h) {
          this.logService.warn("Error while deleting signature archive", c.toString(), Z(h));
        }
        throw Le(l);
      }
    }
    async downloadExtension(e, t, i, r) {
      if (i) {
        const c = this.productService.extensionsGallery?.serviceUrl ?? "";
        x5(c) || (this.logService.info(`Extension signature verification skipped: gallery does not support signature verification (${c})`), i = !1);
      }
      const {
          location: s,
          verificationStatus: n,
          signatureArchiveLocation: o
        } = await this.extensionsDownloader.download(e, t, i, r),
        a = (await this.extensionGalleryManifestService.getExtensionGalleryManifest())?.capabilities.signing?.allRepositorySigned;
      if (n !== Ee.Success && !(n === Ee.NotSigned && !a) && i && this.environmentService.isBuilt && !(Ze && this.productService.quality === "stable")) {
        try {
          await this.extensionsDownloader.delete(s);
        } catch (c) {
          this.logService.warn("Error while deleting the downloaded file", s.toString(), Z(c));
        }
        if (o) try {
          await this.extensionsDownloader.delete(o);
        } catch (c) {
          this.logService.warn("Error while deleting signature archive", o.toString(), Z(c));
        }
        if (!n) throw new De(y(1987, null), "SignatureVerificationInternal");
        switch (n) {
          case Ee.NotSigned:
            throw new De(y(1988, null), "PackageNotSigned");
          case Ee.PackageIntegrityCheckFailed:
          case Ee.SignatureIsInvalid:
          case Ee.SignatureManifestIsInvalid:
          case Ee.SignatureIntegrityCheckFailed:
          case Ee.EntryIsMissing:
          case Ee.EntryIsTampered:
          case Ee.Untrusted:
          case Ee.CertificateRevoked:
          case Ee.SignatureIsNotValid:
          case Ee.SignatureArchiveHasTooManyEntries:
            throw new De(y(1989, null, n), "SignatureVerificationFailed");
        }
        throw new De(y(1990, null, n), "SignatureVerificationInternal");
      }
      return {
        location: s,
        verificationStatus: n,
        signatureArchiveLocation: o
      };
    }
    async extractVSIX(e, t, i, r) {
      return {
        local: await this.extensionsScanner.extractUserExtension(e, nr(t.fsPath), zt(i.keepExisting) ? !i.keepExisting : !0, r)
      };
    }
    async collectFiles(e) {
      const t = async r => {
        let s = await re.readdir(r);
        s = s.map(a => q(r, a));
        const n = await Promise.all(s.map(a => S1.promises.stat(a)));
        let o = Promise.resolve([]);
        return n.forEach((a, c) => {
          const l = s[c];
          a.isFile() && (o = o.then(h => [...h, l])), a.isDirectory() && (o = o.then(h => t(l).then(d => [...h, ...d])));
        }), o;
      };
      return (await t(e.location.fsPath)).map(r => ({
        path: `extension/${uf(e.location.fsPath, r)}`,
        localPath: r
      }));
    }
    async onDidChangeExtensionsFromAnotherSource({
      added: e,
      removed: t
    }) {
      if (t) {
        const i = e && this.uriIdentityService.extUri.isEqual(t.profileLocation, e.profileLocation) ? t.extensions.filter(r => e.extensions.every(s => !j(s, r))) : t.extensions;
        for (const r of i) this.logService.info("Extensions removed from another source", r.id, t.profileLocation.toString()), this._onDidUninstallExtension.fire({
          identifier: r,
          profileLocation: t.profileLocation
        });
      }
      if (e) {
        const r = (await this.getInstalled(1, e.profileLocation)).filter(s => e.extensions.some(n => j(n, s.identifier)));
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
        if (this.knownDirectories.has(i) || !this.uriIdentityService.extUri.isEqual(this.uriIdentityService.extUri.dirname(i), this.extensionsScannerService.userExtensionsLocation) || this.uriIdentityService.extUri.isEqual(i, this.uriIdentityService.extUri.joinPath(this.extensionsScannerService.userExtensionsLocation, ".obsolete")) || this.uriIdentityService.extUri.basename(i).startsWith(".") || this.uriIdentityService.extUri.basename(i).endsWith(cu)) continue;
        try {
          if (!(await this.fileService.stat(i)).isDirectory) continue;
        } catch (s) {
          Xe(s) !== 1 && this.logService.error(s);
          continue;
        }
        const r = await this.extensionsScanner.scanUserExtensionAtLocation(i);
        r && r.installedTimestamp === void 0 && (this.knownDirectories.add(i), t.push(r));
      }
      t.length && (await this.addExtensionsToProfile(t.map(i => [i, void 0]), this.userDataProfilesService.defaultProfile.extensionsResource), this.logService.info("Added extensions to default profile from external source", t.map(i => i.identifier.id)));
    }
    async addExtensionsToProfile(e, t) {
      const i = e.map(r => r[0]);
      await this.extensionsScanner.unsetExtensionsForRemoval(...i.map(r => kt.create(r))), await this.extensionsProfileScannerService.addExtensionsToProfile(e, t), this._onDidInstallExtensions.fire(i.map(r => ({
        local: r,
        identifier: r.identifier,
        operation: 1,
        profileLocation: t
      })));
    }
  };
lu = C([E(0, qi), E(1, Vt), E(2, se), E(3, vt), E(4, ia), E(5, Xi), E(6, Dg), E(7, fo), E(8, ze), E(9, ut), E(10, rn), E(11, be), E(12, hr), E(13, Tt), E(14, Bt)], lu);
var uu = class extends $ {
  constructor(e, t, i, r, s, n, o) {
    super(), this.beforeRemovingExtension = e, this.fileService = t, this.extensionsScannerService = i, this.extensionsProfileScannerService = r, this.uriIdentityService = s, this.logService = o, this._onExtract = this._register(new D()), this.onExtract = this._onExtract.event, this.scanAllExtensionPromise = new at(), this.scanUserExtensionsPromise = new at(), this.obsoletedResource = z(this.extensionsScannerService.userExtensionsLocation, ".obsolete"), this.obsoleteFileLimiter = new Ds();
  }
  async cleanUp() {
    await this.removeTemporarilyDeletedFolders(), await this.deleteExtensionsMarkedForRemoval(), await this.initializeExtensionSize();
  }
  async scanExtensions(e, t, i) {
    try {
      const r = {
        includeInvalid: !0,
        profileLocation: t,
        productVersion: i
      };
      let s = [];
      if (e === null || e === 0) {
        let n = this.scanAllExtensionPromise.get(t);
        n || (n = this.extensionsScannerService.scanAllExtensions({}, r).finally(() => this.scanAllExtensionPromise.delete(t)), this.scanAllExtensionPromise.set(t, n)), s.push(...(await n));
      } else if (e === 1) {
        let n = this.scanUserExtensionsPromise.get(t);
        n || (n = this.extensionsScannerService.scanUserExtensions(r).finally(() => this.scanUserExtensionsPromise.delete(t)), this.scanUserExtensionsPromise.set(t, n)), s.push(...(await n));
      }
      return s = e !== null ? s.filter(n => n.type === e) : s, await Promise.all(s.map(n => this.toLocalExtension(n)));
    } catch (r) {
      throw Le(r, "Scanning");
    }
  }
  async scanAllUserExtensions() {
    try {
      const e = await this.extensionsScannerService.scanAllUserExtensions();
      return await Promise.all(e.map(t => this.toLocalExtension(t)));
    } catch (e) {
      throw Le(e, "Scanning");
    }
  }
  async scanUserExtensionAtLocation(e) {
    try {
      const t = await this.extensionsScannerService.scanExistingExtension(e, 1, {
        includeInvalid: !0
      });
      if (t) return await this.toLocalExtension(t);
    } catch (t) {
      this.logService.error(t);
    }
    return null;
  }
  async extractUserExtension(e, t, i, r) {
    const s = e.toString(),
      n = P.file(q(this.extensionsScannerService.userExtensionsLocation.fsPath, `.${wt()}`)),
      o = P.file(q(this.extensionsScannerService.userExtensionsLocation.fsPath, s));
    if (await this.fileService.exists(o)) {
      if (!i) try {
        return await this.scanLocalExtension(o, 1);
      } catch (a) {
        this.logService.warn(`Error while scanning the existing extension at ${o.path}. Deleting the existing extension and extracting it.`, Z(a));
      }
      try {
        await this.deleteExtensionFromLocation(e.id, o, "removeExisting");
      } catch {
        throw new De(y(1991, null, o.fsPath, e.id), "Delete");
      }
    }
    try {
      if (r.isCancellationRequested) throw new We();
      try {
        this.logService.trace(`Started extracting the extension from ${t} to ${o.fsPath}`), await h6(t, n.fsPath, {
          sourcePath: "extension",
          overwrite: !0
        }, r), this.logService.info(`Extracted extension to ${o}:`, e.id);
      } catch (c) {
        throw su(c);
      }
      const a = {
        installedTimestamp: Date.now(),
        targetPlatform: e.targetPlatform
      };
      try {
        a.size = await qc(n, this.fileService);
      } catch (c) {
        this.logService.warn(`Error while getting the size of the extracted extension : ${n.fsPath}`, Z(c));
      }
      try {
        await this.extensionsScannerService.updateManifestMetadata(n, a);
      } catch (c) {
        throw Le(c, "UpdateMetadata");
      }
      if (r.isCancellationRequested) throw new We();
      try {
        this.logService.trace(`Started renaming the extension from ${n.fsPath} to ${o.fsPath}`), await this.rename(n.fsPath, o.fsPath), this.logService.info("Renamed to", o.fsPath);
      } catch (c) {
        if (c.code === "ENOTEMPTY") {
          this.logService.info("Rename failed because extension was installed by another source. So ignoring renaming.", e.id);
          try {
            await this.fileService.del(n, {
              recursive: !0
            });
          } catch {}
        } else throw this.logService.info(`Rename failed because of ${Z(c)}. Deleted from extracted location`, n), c;
      }
      this._onExtract.fire(o);
    } catch (a) {
      try {
        await this.fileService.del(n, {
          recursive: !0
        });
      } catch {}
      throw a;
    }
    return this.scanLocalExtension(o, 1);
  }
  async scanMetadata(e, t) {
    return (await this.getScannedExtension(e, t))?.metadata;
  }
  async getScannedExtension(e, t) {
    return (await this.extensionsProfileScannerService.scanProfileExtensions(t)).find(r => j(r.identifier, e.identifier));
  }
  async updateMetadata(e, t, i) {
    try {
      await this.extensionsProfileScannerService.updateMetadata([[e, t]], i);
    } catch (r) {
      throw Le(r, "UpdateMetadata");
    }
    return this.scanLocalExtension(e.location, e.type, i);
  }
  async setExtensionsForRemoval(...e) {
    const t = [];
    for (const r of e) (await this.fileService.exists(r.location)) && t.push(r);
    const i = t.map(r => kt.create(r));
    await this.withRemovedExtensions(r => i.forEach(s => {
      r[s.toString()] = !0, this.logService.info("Marked extension as removed", s.toString());
    }));
  }
  async unsetExtensionsForRemoval(...e) {
    try {
      const t = [];
      return await this.withRemovedExtensions(i => e.forEach(r => {
        i[r.toString()] ? (t.push(!0), delete i[r.toString()]) : t.push(!1);
      })), t;
    } catch (t) {
      throw Le(t, "UnsetRemoved");
    }
  }
  async deleteExtension(e, t) {
    this.uriIdentityService.extUri.isEqualOrParent(e.location, this.extensionsScannerService.userExtensionsLocation) && (await this.deleteExtensionFromLocation(e.identifier.id, e.location, t), await this.unsetExtensionsForRemoval(kt.create(e)));
  }
  async copyExtension(e, t, i, r) {
    const s = await this.getScannedExtension(e, t),
      n = await this.getScannedExtension(e, i);
    if (r = {
      ...s?.metadata,
      ...r
    }, n) {
      if (this.uriIdentityService.extUri.isEqual(n.location, e.location)) await this.extensionsProfileScannerService.updateMetadata([[e, {
        ...n.metadata,
        ...r
      }]], i);else {
        const o = await this.scanLocalExtension(n.location, e.type, i);
        await this.extensionsProfileScannerService.removeExtensionsFromProfile([o.identifier], i), await this.extensionsProfileScannerService.addExtensionsToProfile([[e, {
          ...n.metadata,
          ...r
        }]], i);
      }
    } else await this.extensionsProfileScannerService.addExtensionsToProfile([[e, r]], i);
    return this.scanLocalExtension(e.location, e.type, i);
  }
  async copyExtensions(e, t, i) {
    const r = await this.scanExtensions(1, e, i),
      s = await Promise.all(r.filter(n => !n.isApplicationScoped).map(async n => [n, await this.scanMetadata(n, e)]));
    await this.extensionsProfileScannerService.addExtensionsToProfile(s, t);
  }
  async deleteExtensionFromLocation(e, t, i) {
    this.logService.trace(`Deleting ${i} extension from disk`, e, t.fsPath);
    const r = this.uriIdentityService.extUri.joinPath(this.uriIdentityService.extUri.dirname(t), `${this.uriIdentityService.extUri.basename(t)}.${Fr(wt()).toString(16)}${cu}`);
    await this.rename(t.fsPath, r.fsPath), await this.fileService.del(r, {
      recursive: !0
    }), this.logService.info(`Deleted ${i} extension from disk`, e, t.fsPath);
  }
  withRemovedExtensions(e) {
    return this.obsoleteFileLimiter.queue(async () => {
      let t;
      try {
        t = (await this.fileService.readFile(this.obsoletedResource, "utf8")).value.toString();
      } catch (r) {
        if (Xe(r) !== 1) throw r;
      }
      let i = {};
      if (t) try {
        i = JSON.parse(t);
      } catch {}
      if (e) if (e(i), Object.keys(i).length) await this.fileService.writeFile(this.obsoletedResource, F.fromString(JSON.stringify(i)));else try {
        await this.fileService.del(this.obsoletedResource);
      } catch (r) {
        if (Xe(r) !== 1) throw r;
      }
      return i;
    });
  }
  async rename(e, t) {
    try {
      await re.rename(e, t, 120 * 1e3);
    } catch (i) {
      throw Le(i, "Rename");
    }
  }
  async scanLocalExtension(e, t, i) {
    try {
      if (i) {
        const s = (await this.extensionsScannerService.scanUserExtensions({
          profileLocation: i
        })).find(n => this.uriIdentityService.extUri.isEqual(n.location, e));
        if (s) return await this.toLocalExtension(s);
      } else {
        const r = await this.extensionsScannerService.scanExistingExtension(e, t, {
          includeInvalid: !0
        });
        if (r) return await this.toLocalExtension(r);
      }
      throw new De(y(1992, null, e.path), "ScanningExtension");
    } catch (r) {
      throw Le(r, "ScanningExtension");
    }
  }
  async toLocalExtension(e) {
    let t;
    try {
      t = await this.fileService.resolve(e.location);
    } catch {}
    let i, r;
    return t?.children && (i = t.children.find(({
      name: s
    }) => /^readme(\.txt|\.md|)$/i.test(s))?.resource, r = t.children.find(({
      name: s
    }) => /^changelog(\.txt|\.md|)$/i.test(s))?.resource), {
      identifier: e.identifier,
      type: e.type,
      isBuiltin: e.isBuiltin || !!e.metadata?.isBuiltin,
      location: e.location,
      manifest: e.manifest,
      targetPlatform: e.targetPlatform,
      validations: e.validations,
      isValid: e.isValid,
      readmeUrl: i,
      changelogUrl: r,
      publisherDisplayName: e.metadata?.publisherDisplayName,
      publisherId: e.metadata?.publisherId || null,
      isApplicationScoped: !!e.metadata?.isApplicationScoped,
      isMachineScoped: !!e.metadata?.isMachineScoped,
      isPreReleaseVersion: !!e.metadata?.isPreReleaseVersion,
      hasPreReleaseVersion: !!e.metadata?.hasPreReleaseVersion,
      preRelease: e.preRelease,
      installedTimestamp: e.metadata?.installedTimestamp,
      updated: !!e.metadata?.updated,
      pinned: !!e.metadata?.pinned,
      private: !!e.metadata?.private,
      isWorkspaceScoped: !1,
      source: e.metadata?.source ?? (e.identifier.uuid ? "gallery" : "vsix"),
      size: e.metadata?.size ?? 0
    };
  }
  async initializeExtensionSize() {
    const e = await this.extensionsScannerService.scanAllUserExtensions();
    await Promise.all(e.map(async t => {
      if (R_(t.metadata?.installedTimestamp) && si(t.metadata?.size)) {
        const i = await qc(t.location, this.fileService);
        await this.extensionsScannerService.updateManifestMetadata(t.location, {
          size: i
        });
      }
    }));
  }
  async deleteExtensionsMarkedForRemoval() {
    let e;
    try {
      e = await this.withRemovedExtensions();
    } catch (s) {
      throw Le(s, "ReadRemoved");
    }
    if (Object.keys(e).length === 0) {
      this.logService.debug("No extensions are marked as removed.");
      return;
    }
    this.logService.debug("Deleting extensions marked as removed:", Object.keys(e));
    const t = await this.scanAllUserExtensions(),
      i = new Set();
    for (const s of t) e[kt.create(s).toString()] || i.add(s.identifier.id.toLowerCase());
    try {
      const s = Wg(t, n => n.identifier);
      await tt.settled(s.map(async n => {
        const o = n.sort((a, c) => Yg(a.manifest.version, c.manifest.version))[0];
        i.has(o.identifier.id.toLowerCase()) || (await this.beforeRemovingExtension(o));
      }));
    } catch (s) {
      this.logService.error(s);
    }
    const r = t.filter(s => s.installedTimestamp && e[kt.create(s).toString()]);
    await Promise.allSettled(r.map(s => this.deleteExtension(s, "marked for removal")));
  }
  async removeTemporarilyDeletedFolders() {
    this.logService.trace("ExtensionManagementService#removeTempDeleteFolders");
    let e;
    try {
      e = await this.fileService.resolve(this.extensionsScannerService.userExtensionsLocation);
    } catch (t) {
      Xe(t) !== 1 && this.logService.error(t);
      return;
    }
    if (e?.children) try {
      await Promise.allSettled(e.children.map(async t => {
        if (!(!t.isDirectory || !t.name.endsWith(cu))) {
          this.logService.trace("Deleting the temporarily deleted folder", t.resource.toString());
          try {
            await this.fileService.del(t.resource, {
              recursive: !0
            }), this.logService.trace("Deleted the temporarily deleted folder", t.resource.toString());
          } catch (i) {
            Xe(i) !== 1 && this.logService.error(i);
          }
        }
      }));
    } catch {}
  }
};
uu = C([E(1, ze), E(2, ia), E(3, Xi), E(4, Tt), E(5, Vt), E(6, se)], uu);