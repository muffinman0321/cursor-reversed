var Iew = ".obsolete",
  vti = vn("IExtensionsScannerService"),
  Z3a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.systemExtensionsLocation = e, this.userExtensionsLocation = t, this.extensionsControlLocation = n, this.currentProfile = i, this.userDataProfilesService = r, this.extensionsProfileScannerService = s, this.fileService = o, this.logService = a, this.environmentService = c, this.productService = l, this.uriIdentityService = u, this.instantiationService = h, this._onDidChangeCache = this._register(new be()), this.onDidChangeCache = this._onDidChangeCache.event, this.initializeDefaultProfileExtensionsPromise = void 0, this.systemExtensionsCachedScanner = this._register(this.instantiationService.createInstance(GMr, this.currentProfile)), this.userExtensionsCachedScanner = this._register(this.instantiationService.createInstance(GMr, this.currentProfile)), this.extensionsScanner = this._register(this.instantiationService.createInstance(WMr)), this._register(this.systemExtensionsCachedScanner.onDidChangeCache(() => this._onDidChangeCache.fire(0))), this._register(this.userExtensionsCachedScanner.onDidChangeCache(() => this._onDidChangeCache.fire(1)));
    }
    getTargetPlatform() {
      return this._targetPlatformPromise || (this._targetPlatformPromise = JAh(this.fileService, this.logService)), this._targetPlatformPromise;
    }
    async scanAllExtensions(e, t) {
      const [n, i] = await Promise.all([this.scanSystemExtensions(e), this.scanUserExtensions(t)]);
      return this.dedupExtensions(n, i, [], await this.getTargetPlatform(), !0);
    }
    async scanSystemExtensions(e) {
      const t = [];
      t.push(this.scanDefaultSystemExtensions(e.language)), t.push(this.scanDevSystemExtensions(e.language, !!e.checkControlFile));
      const [n, i] = await Promise.all(t);
      return this.applyScanOptions([...n, ...i], 0, {
        pickLatest: !1
      });
    }
    async scanUserExtensions(e) {
      this.logService.trace("Started scanning user extensions", e.profileLocation);
      const t = this.uriIdentityService.extUri.isEqual(e.profileLocation, this.userDataProfilesService.defaultProfile.extensionsResource) ? {
          bailOutWhenFileNotFound: !0
        } : void 0,
        n = await this.createExtensionScannerInput(e.profileLocation, !0, 1, e.language, !0, t, e.productVersion ?? this.getProductVersion()),
        i = e.useCache && !n.devMode ? this.userExtensionsCachedScanner : this.extensionsScanner;
      let r;
      try {
        r = await i.scanExtensions(n);
      } catch (s) {
        if (s instanceof HMr && s.code === "ERROR_PROFILE_NOT_FOUND") await this.doInitializeDefaultProfileExtensions(), r = await i.scanExtensions(n);else throw s;
      }
      return r = await this.filterExtensionsMarkedForRemoval(r), r = await this.applyScanOptions(r, 1, {
        includeInvalid: e.includeInvalid,
        pickLatest: !0
      }), this.logService.trace("Scanned user extensions:", r.length), r;
    }
    async scanAllUserExtensions(e = {
      includeInvalid: !0,
      includeAllVersions: !0
    }) {
      const t = await this.createExtensionScannerInput(this.userExtensionsLocation, !1, 1, void 0, !0, void 0, this.getProductVersion()),
        n = await this.extensionsScanner.scanExtensions(t);
      return this.applyScanOptions(n, 1, {
        includeAllVersions: e.includeAllVersions,
        includeInvalid: e.includeInvalid
      });
    }
    async scanExtensionsUnderDevelopment(e, t) {
      if (this.environmentService.isExtensionDevelopment && this.environmentService.extensionDevelopmentLocationURI) {
        const n = (await Promise.all(this.environmentService.extensionDevelopmentLocationURI.filter(i => i.scheme === ft.file).map(async i => {
          const r = await this.createExtensionScannerInput(i, !1, 1, t.language, !1, void 0, this.getProductVersion());
          return (await this.extensionsScanner.scanOneOrMultipleExtensions(r)).map(o => (o.type = e.find(a => Ao(a.identifier, o.identifier))?.type ?? o.type, this.extensionsScanner.validate(o, r)));
        }))).flat();
        return this.applyScanOptions(n, "development", {
          includeInvalid: t.includeInvalid,
          pickLatest: !0
        });
      }
      return [];
    }
    async scanExistingExtension(e, t, n) {
      const i = await this.createExtensionScannerInput(e, !1, t, n.language, !0, void 0, this.getProductVersion()),
        r = await this.extensionsScanner.scanExtension(i);
      return !r || !n.includeInvalid && !r.isValid ? null : r;
    }
    async scanOneOrMultipleExtensions(e, t, n) {
      const i = await this.createExtensionScannerInput(e, !1, t, n.language, !0, void 0, this.getProductVersion()),
        r = await this.extensionsScanner.scanOneOrMultipleExtensions(i);
      return this.applyScanOptions(r, t, {
        includeInvalid: n.includeInvalid,
        pickLatest: !0
      });
    }
    async scanMultipleExtensions(e, t, n) {
      const i = [];
      return await Promise.all(e.map(async r => {
        const s = await this.scanOneOrMultipleExtensions(r, t, n);
        i.push(...s);
      })), this.applyScanOptions(i, t, {
        includeInvalid: n.includeInvalid,
        pickLatest: !0
      });
    }
    async updateManifestMetadata(e, t) {
      const n = Zr(e, "package.json"),
        i = (await this.fileService.readFile(n)).value.toString(),
        r = JSON.parse(i);
      r.__metadata = {
        ...r.__metadata,
        ...t
      }, await this.fileService.writeFile(Zr(e, "package.json"), Ai.fromString(JSON.stringify(r, null, "	")));
    }
    async initializeDefaultProfileExtensions() {
      try {
        await this.extensionsProfileScannerService.scanProfileExtensions(this.userDataProfilesService.defaultProfile.extensionsResource, {
          bailOutWhenFileNotFound: !0
        });
      } catch (e) {
        if (e instanceof HMr && e.code === "ERROR_PROFILE_NOT_FOUND") await this.doInitializeDefaultProfileExtensions();else throw e;
      }
    }
    async doInitializeDefaultProfileExtensions() {
      return this.initializeDefaultProfileExtensionsPromise || (this.initializeDefaultProfileExtensionsPromise = (async () => {
        try {
          this.logService.info("Started initializing default profile extensions in extensions installation folder.", this.userExtensionsLocation.toString());
          const e = await this.scanAllUserExtensions({
            includeInvalid: !0
          });
          if (e.length) await this.extensionsProfileScannerService.addExtensionsToProfile(e.map(t => [t, t.metadata]), this.userDataProfilesService.defaultProfile.extensionsResource);else try {
            await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, Ai.fromString(JSON.stringify([])));
          } catch (t) {
            ZO(t) !== 1 && this.logService.warn("Failed to create default profile extensions manifest in extensions installation folder.", this.userExtensionsLocation.toString(), Wm(t));
          }
          this.logService.info("Completed initializing default profile extensions in extensions installation folder.", this.userExtensionsLocation.toString());
        } catch (e) {
          this.logService.error(e);
        } finally {
          this.initializeDefaultProfileExtensionsPromise = void 0;
        }
      })()), this.initializeDefaultProfileExtensionsPromise;
    }
    async applyScanOptions(e, t, n = {}) {
      return n.includeAllVersions || (e = this.dedupExtensions(t === 0 ? e : void 0, t === 1 ? e : void 0, t === "development" ? e : void 0, await this.getTargetPlatform(), !!n.pickLatest)), n.includeInvalid || (e = e.filter(i => i.isValid)), e.sort((i, r) => {
        const s = du(i.location.fsPath),
          o = du(r.location.fsPath);
        return s < o ? -1 : s > o ? 1 : 0;
      });
    }
    dedupExtensions(e, t, n, i, r) {
      const s = (a, c, l) => {
          if (a.isValid && !c.isValid) return !1;
          if (a.isValid === c.isValid) {
            if (r && JQt(a.manifest.version, c.manifest.version)) return this.logService.debug(`Skipping extension ${c.location.path} with lower version ${c.manifest.version} in favour of ${a.location.path} with version ${a.manifest.version}`), !1;
            if (JFp(a.manifest.version, c.manifest.version)) {
              if (a.type === 0) return this.logService.debug(`Skipping extension ${c.location.path} in favour of system extension ${a.location.path} with same version`), !1;
              if (a.targetPlatform === i) return this.logService.debug(`Skipping extension ${c.location.path} from different target platform ${c.targetPlatform}`), !1;
            }
          }
          return l ? this.logService.warn(`Overwriting user extension ${a.location.path} with ${c.location.path}.`) : this.logService.debug(`Overwriting user extension ${a.location.path} with ${c.location.path}.`), !0;
        },
        o = new CN();
      return e?.forEach(a => {
        const c = o.get(a.identifier.id);
        (!c || s(c, a, !1)) && o.set(a.identifier.id, a);
      }), t?.forEach(a => {
        const c = o.get(a.identifier.id);
        if (!c && e && a.type === 0) {
          this.logService.debug(`Skipping obsolete system extension ${a.location.path}.`);
          return;
        }
        (!c || s(c, a, !1)) && o.set(a.identifier.id, a);
      }), n?.forEach(a => {
        const c = o.get(a.identifier.id);
        (!c || s(c, a, !0)) && o.set(a.identifier.id, a), o.set(a.identifier.id, a);
      }), [...o.values()];
    }
    async scanDefaultSystemExtensions(e) {
      this.logService.trace("Started scanning system extensions");
      const t = await this.createExtensionScannerInput(this.systemExtensionsLocation, !1, 0, e, !0, void 0, this.getProductVersion()),
        i = await (t.devMode ? this.extensionsScanner : this.systemExtensionsCachedScanner).scanExtensions(t);
      return this.logService.trace("Scanned system extensions:", i.length), i;
    }
    async scanDevSystemExtensions(e, t) {
      const n = this.environmentService.isBuilt ? [] : this.productService.builtInExtensions;
      if (!n?.length) return [];
      this.logService.trace("Started scanning dev system extensions");
      const i = t ? await this.getBuiltInExtensionControl() : {},
        r = [],
        s = Ae.file(yM(Lw($d.asFileUri("").fsPath, "..", ".build", "builtInExtensions")));
      for (const a of n) {
        const c = i[a.name] || "marketplace";
        switch (c) {
          case "disabled":
            break;
          case "marketplace":
            r.push(Zr(s, a.name));
            break;
          default:
            r.push(Ae.file(c));
            break;
        }
      }
      const o = await Promise.all(r.map(async a => this.extensionsScanner.scanExtension(await this.createExtensionScannerInput(a, !1, 0, e, !0, void 0, this.getProductVersion()))));
      return this.logService.trace("Scanned dev system extensions:", o.length), id(o);
    }
    async getBuiltInExtensionControl() {
      try {
        const e = await this.fileService.readFile(this.extensionsControlLocation);
        return JSON.parse(e.value.toString());
      } catch {
        return {};
      }
    }
    async createExtensionScannerInput(e, t, n, i, r, s, o) {
      const a = await this.getTranslations(i ?? nw),
        c = await this.getMtime(e),
        l = t && !this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) ? this.userDataProfilesService.defaultProfile.extensionsResource : void 0,
        u = l ? await this.getMtime(l) : void 0;
      return new _ti(e, c, l, u, t, s, n, r, o.vscodeVersion, o.date, this.productService.commit, !this.environmentService.isBuilt, i, a);
    }
    async getMtime(e) {
      try {
        const t = await this.fileService.stat(e);
        if (typeof t.mtime == "number") return t.mtime;
      } catch {}
    }
    getProductVersion() {
      return {
        vscodeVersion: this.productService.vscodeVersion,
        version: this.productService.version,
        date: this.productService.date
      };
    }
    async filterExtensionsMarkedForRemoval(e) {
      if (!e.length) return e;
      const t = await this.readExtensionsMarkedForRemoval();
      if (!t.size) return e;
      const n = e.filter(r => !t.has(this.toExtensionKey(r))),
        i = e.length - n.length;
      return i > 0 && this.logService.info(`Ignoring ${i} user extension(s) marked for removal while scanning installed extensions.`), n;
    }
    toExtensionKey(e) {
      return `${e.identifier.id}-${e.manifest.version}${e.targetPlatform !== "undefined" ? `-${e.targetPlatform}` : ""}`;
    }
    async readExtensionsMarkedForRemoval() {
      try {
        const e = Zr(this.userExtensionsLocation, Iew),
          t = await this.fileService.readFile(e),
          n = JSON.parse(t.value.toString());
        if (typeof n != "object" || n === null || Array.isArray(n)) return new Set();
        const i = new Set();
        for (const [r, s] of Object.entries(n)) s === !0 && i.add(r);
        return i;
      } catch (e) {
        return ZO(e) !== 1 && this.logService.debug("Error while reading extensions marked for removal:", Wm(e)), new Set();
      }
    }
  };
Z3a = re([C(4, zb), C(5, fti), C(6, Mi), C(7, Gn), C(8, rv), C(9, Ko), C(10, xa), C(11, wt)], Z3a);
var _ti = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
      this.location = e, this.mtime = t, this.applicationExtensionslocation = n, this.applicationExtensionslocationMtime = i, this.profile = r, this.profileScanOptions = s, this.type = o, this.validate = a, this.productVersion = c, this.productDate = l, this.productCommit = u, this.devMode = h, this.language = p, this.translations = g;
    }
    static createNlsConfiguration(e) {
      return {
        language: e.language,
        pseudo: e.language === "pseudo",
        devMode: e.devMode,
        translations: e.translations
      };
    }
    static equals(e, t) {
      return xc(e.location, t.location) && e.mtime === t.mtime && xc(e.applicationExtensionslocation, t.applicationExtensionslocation) && e.applicationExtensionslocationMtime === t.applicationExtensionslocationMtime && e.profile === t.profile && Wd(e.profileScanOptions, t.profileScanOptions) && e.type === t.type && e.validate === t.validate && e.productVersion === t.productVersion && e.productDate === t.productDate && e.productCommit === t.productCommit && e.devMode === t.devMode && e.language === t.language && X3a.equals(e.translations, t.translations);
    }
  },
  WMr = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.extensionsProfileScannerService = e, this.uriIdentityService = t, this.fileService = n, this.environmentService = r, this.logService = s, this.extensionsEnabledWithApiProposalVersion = i.extensionsEnabledWithApiProposalVersion?.map(o => o.toLowerCase()) ?? [];
    }
    async scanExtensions(e) {
      return e.profile ? this.scanExtensionsFromProfile(e) : this.scanExtensionsFromLocation(e);
    }
    async scanExtensionsFromLocation(e) {
      const t = await this.fileService.resolve(e.location);
      if (!t.children?.length) return [];
      const n = await Promise.all(t.children.map(async i => {
        if (!i.isDirectory || e.type === 1 && _o(i.resource).indexOf(".") === 0) return null;
        const r = new _ti(i.resource, e.mtime, e.applicationExtensionslocation, e.applicationExtensionslocationMtime, e.profile, e.profileScanOptions, e.type, e.validate, e.productVersion, e.productDate, e.productCommit, e.devMode, e.language, e.translations);
        return this.scanExtension(r);
      }));
      return id(n).sort((i, r) => i.location.path < r.location.path ? -1 : 1);
    }
    async scanExtensionsFromProfile(e) {
      let t = await this.scanExtensionsFromProfileResource(e.location, () => !0, e);
      if (e.applicationExtensionslocation && !this.uriIdentityService.extUri.isEqual(e.location, e.applicationExtensionslocation)) {
        t = t.filter(i => !i.metadata?.isApplicationScoped);
        const n = await this.scanExtensionsFromProfileResource(e.applicationExtensionslocation, i => !!i.metadata?.isBuiltin || !!i.metadata?.isApplicationScoped, e);
        t.push(...n);
      }
      return t;
    }
    async scanExtensionsFromProfileResource(e, t, n) {
      const i = await this.extensionsProfileScannerService.scanProfileExtensions(e, n.profileScanOptions);
      if (!i.length) return [];
      const r = await Promise.all(i.map(async s => {
        if (t(s)) {
          const o = new _ti(s.location, n.mtime, n.applicationExtensionslocation, n.applicationExtensionslocationMtime, n.profile, n.profileScanOptions, n.type, n.validate, n.productVersion, n.productDate, n.productCommit, n.devMode, n.language, n.translations);
          return this.scanExtension(o, s);
        }
        return null;
      }));
      return id(r);
    }
    async scanOneOrMultipleExtensions(e) {
      try {
        if (await this.fileService.exists(Zr(e.location, "package.json"))) {
          const t = await this.scanExtension(e);
          return t ? [t] : [];
        } else return await this.scanExtensions(e);
      } catch (t) {
        return this.logService.error(`Error scanning extensions at ${e.location.path}:`, Wm(t)), [];
      }
    }
    async scanExtension(e, t) {
      const n = [];
      let i = !0,
        r;
      try {
        r = await this.scanExtensionManifest(e.location);
      } catch (h) {
        if (t) {
          n.push([Ws.Error, Wm(h)]), i = !1;
          const [p, g] = t.identifier.id.split(".");
          r = {
            name: g,
            publisher: p,
            version: t.version,
            engines: {
              vscode: ""
            }
          };
        } else return e.type !== 0 && this.logService.error(h), null;
      }
      r.publisher || (r.publisher = NXs);
      let s;
      t ? s = {
        ...t.metadata,
        size: r.__metadata?.size
      } : r.__metadata && (s = {
        installedTimestamp: r.__metadata.installedTimestamp,
        size: r.__metadata.size,
        targetPlatform: r.__metadata.targetPlatform
      }), delete r.__metadata;
      const o = b4(r.publisher, r.name),
        a = s?.id ? {
          id: o,
          uuid: s.id
        } : {
          id: o
        },
        c = s?.isSystem ? 0 : e.type,
        l = c === 0 || !!s?.isBuiltin;
      try {
        r = await this.translateManifest(e.location, r, _ti.createNlsConfiguration(e));
      } catch (h) {
        this.logService.warn("Failed to translate manifest", Wm(h));
      }
      let u = {
        type: c,
        identifier: a,
        manifest: r,
        location: e.location,
        isBuiltin: l,
        targetPlatform: s?.targetPlatform ?? "undefined",
        publisherDisplayName: s?.publisherDisplayName,
        metadata: s,
        isValid: i,
        validations: n,
        preRelease: !!s?.preRelease
      };
      return e.validate && (u = this.validate(u, e)), r.enabledApiProposals && (!this.environmentService.isBuilt || this.extensionsEnabledWithApiProposalVersion.includes(o.toLowerCase())) && (r.originalEnabledApiProposals = r.enabledApiProposals, r.enabledApiProposals = h7v([...r.enabledApiProposals])), u;
    }
    validate(e, t) {
      let n = e.isValid;
      const i = this.environmentService.isBuilt && this.extensionsEnabledWithApiProposalVersion.includes(e.identifier.id.toLowerCase()),
        r = U3S(t.productVersion, t.productDate, t.location, e.manifest, e.isBuiltin, i);
      for (const [s, o] of r) s === Ws.Error && (n = !1, this.logService.error(this.formatMessage(t.location, o)));
      return e.isValid = n, e.validations = [...e.validations, ...r], e;
    }
    async scanExtensionManifest(e) {
      const t = Zr(e, "package.json");
      let n;
      try {
        n = (await this.fileService.readFile(t)).value.toString();
      } catch (r) {
        throw ZO(r) !== 1 && this.logService.error(this.formatMessage(e, k(1977, null, t.path, r.message))), r;
      }
      let i;
      try {
        i = JSON.parse(n);
      } catch (r) {
        const s = [];
        jk(n, s);
        for (const o of s) this.logService.error(this.formatMessage(e, k(1978, null, t.path, o.offset, o.length, XIt(o.error))));
        throw r;
      }
      if (HTe(i) !== "object") {
        const r = this.formatMessage(e, k(1979, null, t.path));
        throw this.logService.error(r), new Error(r);
      }
      return i;
    }
    async translateManifest(e, t, n) {
      const i = await this.getLocalizedMessages(e, t, n);
      if (i) try {
        const r = [],
          s = await this.resolveOriginalMessageBundle(i.default, r);
        if (r.length > 0) return r.forEach(a => {
          this.logService.error(this.formatMessage(e, k(1980, null, i.default?.path, XIt(a.error))));
        }), t;
        if (HTe(i) !== "object") return this.logService.error(this.formatMessage(e, k(1981, null, i.default?.path))), t;
        const o = i.values || Object.create(null);
        return Tew(this.logService, t, o, s);
      } catch {}
      return t;
    }
    async getLocalizedMessages(e, t, n) {
      const i = Zr(e, "package.nls.json"),
        r = (c, l) => {
          l.forEach(u => {
            this.logService.error(this.formatMessage(e, k(1982, null, c?.path, XIt(u.error))));
          });
        },
        s = c => {
          this.logService.error(this.formatMessage(e, k(1983, null, c?.path)));
        },
        o = `${t.publisher}.${t.name}`,
        a = n.translations[o];
      if (a) try {
        const c = Ae.file(a),
          l = (await this.fileService.readFile(c)).value.toString(),
          u = [],
          h = jk(l, u);
        return u.length > 0 ? (r(c, u), {
          values: void 0,
          default: i
        }) : HTe(h) !== "object" ? (s(c), {
          values: void 0,
          default: i
        }) : {
          values: h.contents ? h.contents.package : void 0,
          default: i
        };
      } catch {
        return {
          values: void 0,
          default: i
        };
      } else {
        if (!(await this.fileService.exists(i))) return;
        let l;
        try {
          l = await this.findMessageBundles(e, n);
        } catch {
          return;
        }
        if (!l.localized) return {
          values: void 0,
          default: l.original
        };
        try {
          const u = (await this.fileService.readFile(l.localized)).value.toString(),
            h = [],
            p = jk(u, h);
          return h.length > 0 ? (r(l.localized, h), {
            values: void 0,
            default: l.original
          }) : HTe(p) !== "object" ? (s(l.localized), {
            values: void 0,
            default: l.original
          }) : {
            values: p,
            default: l.original
          };
        } catch {
          return {
            values: void 0,
            default: l.original
          };
        }
      }
    }
    async resolveOriginalMessageBundle(e, t) {
      if (e) try {
        const n = (await this.fileService.readFile(e)).value.toString();
        return jk(n, t);
      } catch {}
    }
    findMessageBundles(e, t) {
      return new Promise((n, i) => {
        const r = s => {
          const o = Zr(e, `package.nls.${s}.json`);
          this.fileService.exists(o).then(a => {
            a && n({
              localized: o,
              original: Zr(e, "package.nls.json")
            });
            const c = s.lastIndexOf("-");
            c === -1 ? n({
              localized: Zr(e, "package.nls.json"),
              original: null
            }) : (s = s.substring(0, c), r(s));
          });
        };
        if (t.devMode || t.pseudo || !t.language) return n({
          localized: Zr(e, "package.nls.json"),
          original: null
        });
        r(t.language);
      });
    }
    formatMessage(e, t) {
      return `[${e.path}]: ${t}`;
    }
  };
WMr = re([C(0, fti), C(1, xa), C(2, Mi), C(3, Ko), C(4, rv), C(5, Gn)], WMr);
var GMr = class extends WMr {
  constructor(e, t, n, i, r, s, o, a) {
    super(n, i, r, s, o, a), this.currentProfile = e, this.userDataProfilesService = t, this.cacheValidatorThrottler = this._register(new qO(3e3)), this._onDidChangeCache = this._register(new be()), this.onDidChangeCache = this._onDidChangeCache.event;
  }
  async scanExtensions(e) {
    const t = this.getCacheFile(e),
      n = await this.readExtensionCache(t);
    if (this.input = e, n && n.input && _ti.equals(n.input, this.input)) return this.logService.debug("Using cached extensions scan result", e.type === 0 ? "system" : "user", e.location.toString()), this.cacheValidatorThrottler.trigger(() => this.validateCache()), n.result.map(r => (r.location = Ae.revive(r.location), r));
    const i = await super.scanExtensions(e);
    return await this.writeExtensionCache(t, {
      input: e,
      result: i
    }), i;
  }
  async readExtensionCache(e) {
    try {
      const t = await this.fileService.readFile(e),
        n = JSON.parse(t.value.toString());
      return {
        result: n.result,
        input: d$(n.input)
      };
    } catch (t) {
      this.logService.debug("Error while reading the extension cache file:", e.path, Wm(t));
    }
    return null;
  }
  async writeExtensionCache(e, t) {
    try {
      await this.fileService.writeFile(e, Ai.fromString(JSON.stringify(t)));
    } catch (n) {
      this.logService.debug("Error while writing the extension cache file:", e.path, Wm(n));
    }
  }
  async validateCache() {
    if (!this.input) return;
    const e = this.getCacheFile(this.input),
      t = await this.readExtensionCache(e);
    if (!t) return;
    const n = t.result,
      i = JSON.parse(JSON.stringify(await super.scanExtensions(this.input)));
    if (!Wd(i, n)) try {
      this.logService.info("Invalidating Cache", n, i), await this.fileService.del(e), this._onDidChangeCache.fire();
    } catch (r) {
      this.logService.error(r);
    }
  }
  getCacheFile(e) {
    const t = this.getProfile(e);
    return this.uriIdentityService.extUri.joinPath(t.cacheHome, e.type === 0 ? a9u : o9u);
  }
  getProfile(e) {
    return e.type === 0 ? this.userDataProfilesService.defaultProfile : e.profile ? this.uriIdentityService.extUri.isEqual(e.location, this.currentProfile.extensionsResource) ? this.currentProfile : this.userDataProfilesService.profiles.find(t => this.uriIdentityService.extUri.isEqual(e.location, t.extensionsResource)) ?? this.currentProfile : this.userDataProfilesService.defaultProfile;
  }
};
GMr = re([C(1, zb), C(2, fti), C(3, xa), C(4, Mi), C(5, Ko), C(6, rv), C(7, Gn)], GMr);
function Q3a(e, t) {
  const n = Joe(e.manifest.publisher, e.manifest.name);
  return {
    id: n,
    identifier: new Bu(n),
    isBuiltin: e.type === 0,
    isUserBuiltin: e.type === 1 && e.isBuiltin,
    isUnderDevelopment: t,
    extensionLocation: e.location,
    uuid: e.identifier.uuid,
    targetPlatform: e.targetPlatform,
    publisherDisplayName: e.publisherDisplayName,
    preRelease: e.preRelease,
    ...e.manifest
  };
}
var xew = class extends Z3a {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(e, t, Zr(n, ".cursor-dev", "extensions", "control.json"), i, r, s, o, a, c, l, u, h), this.translationsPromise = (async () => {
      if (wts) try {
        const p = await this.fileService.readFile(Ae.file(wts));
        return JSON.parse(p.value.toString());
      } catch {}
      return Object.create(null);
    })();
  }
  getTranslations(e) {
    return this.translationsPromise;
  }
};
Vn(), ul(), SC(), kg(), Si();
var jMr = "extensions.trustedPublishers";
function Aew(e) {
  return e.type === "gallery";
}