var Fh = ue("IExtensionSignatureVerificationService"),
  ls = class {
    constructor(e, t) {
      this.logService = e, this.productService = t, this.configureRegistryUrl();
    }
    configureRegistryUrl() {
      if (process.env.OVSX_REGISTRY_URL) return;
      const e = this.productService.extensionsGallery?.serviceUrl;
      if (e) try {
        const t = new URL(e),
          i = t.host,
          r = ls.SIGNING_REGISTRY_MAP[i];
        if (r) process.env.OVSX_REGISTRY_URL = r;else {
          const s = `${t.protocol}//${t.host}`;
          process.env.OVSX_REGISTRY_URL = s;
        }
      } catch (t) {
        this.logService.warn(`Failed to parse gallery URL ${e}: ${q(t)}`);
      }
    }
    getSignModule() {
      return this.moduleLoadingPromise || (this.moduleLoadingPromise = this.resolveSignModule()), this.moduleLoadingPromise;
    }
    async resolveSignModule() {
      return import("node-ovsx-sign");
    }
    mapErrorCode(e) {
      if (!e) return ge.UnknownError;
      switch (e) {
        case "PackageIsInvalidZip":
          return ge.PackageIsInvalidZip;
        case "SignatureArchiveIsInvalidZip":
          return ge.SignatureArchiveIsInvalidZip;
        case "SignatureIsMissing":
          return ge.SignatureIsMissing;
        case "SignatureManifestIsMissing":
          return ge.SignatureManifestIsMissing;
        case "SignatureManifestIsInvalid":
          return ge.SignatureManifestIsInvalid;
        case "ExtensionManifestIsInvalid":
          return ge.PackageIsUnreadable;
        case "SignatureIsInvalid":
        case "SignatureIsNotValid":
          return ge.SignatureIsInvalid;
        default:
          return Object.values(ge).includes(e) ? e : (this.logService.warn(`Unknown signature verification error code: ${e}`), ge.UnknownError);
      }
    }
    async verify(e, t, i, r, s) {
      let n;
      try {
        n = await this.getSignModule();
      } catch (c) {
        this.logService.error("Could not load node-ovsx-sign module", q(c));
        return;
      }
      const o = new Date().getTime();
      let a;
      try {
        await n.verify(i, r, this.logService.getLevel() === Se.Trace), a = {
          code: ge.Success,
          didExecute: !0
        };
      } catch (c) {
        const h = c;
        a = {
          code: this.mapErrorCode(h.code),
          didExecute: h.didExecute ?? !1,
          output: h.output ?? h.message ?? q(c)
        };
      }
      const l = new Date().getTime() - o;
      return this.logService.info(`Extension signature verification result for ${e}: ${a.code}. Executed: ${a.didExecute}. Duration: ${l}ms.`), this.logService.trace(`Extension signature verification output for ${e}:
${a.output}`), {
        code: a.code
      };
    }
  };
ls.SIGNING_REGISTRY_MAP = {
  "marketplace.cursorapi.com": "https://open-vsx.org",
  "open-vsx.org": "https://open-vsx.org"
}, ls = N([x(0, pe), x(1, ot)], ls), b();
var Mv = e => m(1944, null, e),
  Mh = m(1945, null, "anysphere.csharp"),
  Wi = class {
    constructor(e, t, i) {
      this.logger = e, this.extensionManagementService = t, this.extensionGalleryService = i;
    }
    get location() {}
    async listExtensions(e, t, i) {
      let r = await this.extensionManagementService.getInstalled(1, i);
      const s = pm.map(o => o.toLowerCase());
      if (t && t !== "") {
        if (s.indexOf(t.toLowerCase()) < 0) {
          this.logger.info("Invalid category please enter a valid category. To list valid categories run --category without a category specified");
          return;
        }
        r = r.filter(o => o.manifest.categories ? o.manifest.categories.map(l => l.toLowerCase()).indexOf(t.toLowerCase()) > -1 : !1);
      } else if (t === "") {
        this.logger.info("Possible Categories: "), s.forEach(o => {
          this.logger.info(o);
        });
        return;
      }
      this.location && this.logger.info(m(1946, null, this.location)), r = r.sort((o, a) => o.identifier.id.localeCompare(a.identifier.id));
      let n;
      for (const o of r) n !== o.identifier.id && (n = o.identifier.id, this.logger.info(e ? `${n}@${o.manifest.version}` : n));
    }
    async installExtensions(e, t, i, r) {
      const s = [];
      try {
        e.length && this.logger.info(this.location ? m(1947, null, this.location) : m(1948, null));
        const n = [],
          o = [],
          a = (c, h, f) => {
            o.push({
              id: c,
              version: h !== "prerelease" ? h : void 0,
              installOptions: {
                ...i,
                isBuiltin: f,
                installPreReleaseVersion: h === "prerelease" || i.installPreReleaseVersion
              }
            });
          };
        for (const c of e) if (c instanceof k) n.push({
          vsix: c,
          installOptions: i
        });else {
          const [h, f] = da(c);
          a(h, f, !1);
        }
        for (const c of t) if (c instanceof k) n.push({
          vsix: c,
          installOptions: {
            ...i,
            isBuiltin: !0,
            donotIncludePackAndDependencies: !0
          }
        });else {
          const [h, f] = da(c);
          a(h, f, !0);
        }
        const l = await this.extensionManagementService.getInstalled(void 0, i.profileLocation);
        if (n.length && (await Promise.all(n.map(async ({
          vsix: c,
          installOptions: h
        }) => {
          try {
            await this.installVSIX(c, h, r, l);
          } catch (f) {
            this.logger.error(f), s.push(c.toString());
          }
        }))), o.length) {
          const c = await this.installGalleryExtensions(o, l, r);
          s.push(...c);
        }
      } catch (n) {
        throw this.logger.error(m(1949, null, q(n))), n;
      }
      if (s.length) throw new Error(m(1950, null, s.join(", ")));
    }
    async updateExtensions(e) {
      const t = await this.extensionManagementService.getInstalled(1, e),
        i = [];
      for (const o of t) o.identifier.uuid && i.push({
        ...o.identifier,
        preRelease: o.preRelease
      });
      this.logger.trace(m(1951, null, i.length));
      const r = await this.extensionGalleryService.getExtensions(i, {
          compatible: !0
        }, ve.None),
        s = [];
      for (const o of r) for (const a of t) X(a.identifier, o.identifier) && pa(o.version, a.manifest.version) && s.push({
        extension: o,
        options: {
          operation: 3,
          installPreReleaseVersion: a.preRelease,
          profileLocation: e,
          isApplicationScoped: a.isApplicationScoped
        }
      });
      if (!s.length) {
        this.logger.info(m(1952, null));
        return;
      }
      this.logger.info(m(1953, null, s.map(o => o.extension.identifier.id).join(", ")));
      const n = await this.extensionManagementService.installGalleryExtensions(s);
      for (const o of n) o.error ? this.logger.error(m(1954, null, o.identifier.id, q(o.error))) : this.logger.info(m(1955, null, o.identifier.id, o.local?.manifest.version));
    }
    async installGalleryExtensions(e, t, i) {
      if (e = e.filter(o => {
        const {
            id: a,
            version: l,
            installOptions: c
          } = o,
          h = t.find(f => X(f.identifier, {
            id: a
          }));
        if (h) {
          if (!i && (!l || l === "prerelease" && h.preRelease)) return this.logger.info(m(1956, null, a, h.manifest.version, a)), !1;
          if (l && h.manifest.version === l) return this.logger.info(m(1957, null, `${a}@${l}`)), !1;
          h.preRelease && l !== "prerelease" && (c.preRelease = !1);
        }
        return !0;
      }), !e.length) return [];
      const r = [],
        s = [],
        n = await this.getGalleryExtensions(e);
      if (await Promise.all(e.map(async ({
        id: o,
        version: a,
        installOptions: l
      }) => {
        const c = n.get(o.toLowerCase());
        if (!c) {
          this.logger.error(`${Mv(a ? `${o}@${a}` : o)}
${Mh}`), r.push(o);
          return;
        }
        try {
          const f = await this.extensionGalleryService.getManifest(c, ve.None);
          if (f && !this.validateExtensionKind(f)) return;
        } catch (f) {
          this.logger.error(f.message || f.stack || f), r.push(o);
          return;
        }
        const h = t.find(f => X(f.identifier, c.identifier));
        if (h) {
          if (c.version === h.manifest.version) {
            this.logger.info(m(1958, null, a ? `${o}@${a}` : o));
            return;
          }
          this.logger.info(m(1959, null, o, c.version));
        }
        l.isBuiltin ? this.logger.info(a ? m(1960, null, o, a) : m(1961, null, o)) : this.logger.info(a ? m(1962, null, o, a) : m(1963, null, o)), s.push({
          extension: c,
          options: {
            ...l,
            installGivenVersion: !!a,
            isApplicationScoped: l.isApplicationScoped || h?.isApplicationScoped
          }
        });
      })), s.length) {
        const o = await this.extensionManagementService.installGalleryExtensions(s);
        for (const a of o) a.error ? (this.logger.error(m(1964, null, a.identifier.id, q(a.error))), r.push(a.identifier.id)) : this.logger.info(m(1965, null, a.identifier.id, a.local?.manifest.version));
      }
      return r;
    }
    async installVSIX(e, t, i, r) {
      const s = await this.extensionManagementService.getManifest(e);
      if (!s) throw new Error("Invalid vsix");
      if (await this.validateVSIX(s, i, t.profileLocation, r)) try {
        await this.extensionManagementService.install(e, {
          ...t,
          installGivenVersion: !0
        }), this.logger.info(m(1966, null, nr(e)));
      } catch (o) {
        if (xi(o)) this.logger.info(m(1967, null, nr(e)));else throw o;
      }
    }
    async getGalleryExtensions(e) {
      const t = new Map(),
        i = e.some(s => s.installOptions.installPreReleaseVersion),
        r = await this.extensionManagementService.getTargetPlatform();
      for (const s of e) if (aa.test(s.id)) {
        const n = await this.extensionGalleryService.getExtensions([{
          ...s,
          preRelease: i
        }], {
          targetPlatform: r
        }, ve.None);
        for (const o of n) t.set(o.identifier.id.toLowerCase(), o), t.set(s.id.toLowerCase(), o);
      }
      return t;
    }
    validateExtensionKind(e) {
      return !0;
    }
    async validateVSIX(e, t, i, r) {
      if (!t) {
        const s = {
            id: gt(e.publisher, e.name)
          },
          n = r.find(o => X(s, o.identifier) && pa(o.manifest.version, e.version));
        if (n) return this.logger.info(m(1968, null, n.identifier.id, n.manifest.version, e.version)), !1;
      }
      return this.validateExtensionKind(e);
    }
    async uninstallExtensions(e, t, i) {
      const r = async n => {
          if (n instanceof k) {
            const o = await this.extensionManagementService.getManifest(n);
            return wh(o.publisher, o.name);
          }
          return n;
        },
        s = [];
      for (const n of e) {
        const o = await r(n),
          l = (await this.extensionManagementService.getInstalled(void 0, i)).filter(c => X(c.identifier, {
            id: o
          }));
        if (!l.length) throw new Error(`${this.notInstalled(o)}
${Mh}`);
        if (l.some(c => c.type === 0)) {
          this.logger.info(m(1969, null, o));
          return;
        }
        if (!t && l.some(c => c.isBuiltin)) {
          this.logger.info(m(1970, null, o));
          return;
        }
        this.logger.info(m(1971, null, o));
        for (const c of l) await this.extensionManagementService.uninstall(c, {
          profileLocation: i
        }), s.push(c);
        this.location ? this.logger.info(m(1972, null, o, this.location)) : this.logger.info(m(1973, null, o));
      }
    }
    async locateExtension(e) {
      const t = await this.extensionManagementService.getInstalled();
      e.forEach(i => {
        t.forEach(r => {
          if (r.identifier.id === i && r.location.scheme === le.file) {
            this.logger.info(r.location.fsPath);
            return;
          }
        });
      });
    }
    notInstalled(e) {
      return this.location ? m(1974, null, e, this.location) : m(1975, null, e);
    }
  };
Wi = N([x(1, ca), x(2, yi)], Wi), b();
var In = class extends Error {
    constructor(e, t) {
      super(e), this.code = t;
    }
  },
  _i = ue("IExtensionsProfileScannerService"),
  Ra = class extends Q {
    constructor(e, t, i, r, s) {
      super(), this.extensionsLocation = e, this.fileService = t, this.userDataProfilesService = i, this.uriIdentityService = r, this.logService = s, this._onAddExtensions = this._register(new M()), this.onAddExtensions = this._onAddExtensions.event, this._onDidAddExtensions = this._register(new M()), this.onDidAddExtensions = this._onDidAddExtensions.event, this._onRemoveExtensions = this._register(new M()), this.onRemoveExtensions = this._onRemoveExtensions.event, this._onDidRemoveExtensions = this._register(new M()), this.onDidRemoveExtensions = this._onDidRemoveExtensions.event, this.resourcesAccessQueueMap = new Ye();
    }
    scanProfileExtensions(e, t) {
      return this.withProfileExtensions(e, void 0, t);
    }
    async addExtensionsToProfile(e, t, i) {
      const r = [],
        s = [];
      try {
        return await this.withProfileExtensions(t, n => {
          const o = [];
          if (i) o.push(...n);else for (const a of n) e.some(([l]) => X(l.identifier, a.identifier) && (l.manifest.version !== a.version || l.location.toString() !== a.location.toString())) ? r.push(a) : o.push(a);
          for (const [a, l] of e) {
            const c = o.findIndex(f => X(f.identifier, a.identifier) && f.version === a.manifest.version && f.location.toString() === a.location.toString()),
              h = {
                identifier: a.identifier,
                version: a.manifest.version,
                location: a.location,
                metadata: l
              };
            c === -1 ? (s.push(h), o.push(h)) : o.splice(c, 1, h);
          }
          return s.length && this._onAddExtensions.fire({
            extensions: s,
            profileLocation: t
          }), r.length && this._onRemoveExtensions.fire({
            extensions: r,
            profileLocation: t
          }), o;
        }), s.length && this._onDidAddExtensions.fire({
          extensions: s,
          profileLocation: t
        }), r.length && this._onDidRemoveExtensions.fire({
          extensions: r,
          profileLocation: t
        }), s;
      } catch (n) {
        throw s.length && this._onDidAddExtensions.fire({
          extensions: s,
          error: n,
          profileLocation: t
        }), r.length && this._onDidRemoveExtensions.fire({
          extensions: r,
          error: n,
          profileLocation: t
        }), n;
      }
    }
    async updateMetadata(e, t) {
      const i = [];
      return await this.withProfileExtensions(t, r => {
        const s = [];
        for (const n of r) {
          const o = e.find(([a]) => X(a.identifier, n.identifier) && a.manifest.version === n.version);
          o && (n.metadata = {
            ...n.metadata,
            ...o[1]
          }, i.push(n)), s.push(n);
        }
        return s;
      }), i;
    }
    async removeExtensionsFromProfile(e, t) {
      const i = [];
      try {
        await this.withProfileExtensions(t, r => {
          const s = [];
          for (const n of r) e.some(o => X(n.identifier, o)) ? i.push(n) : s.push(n);
          return i.length && this._onRemoveExtensions.fire({
            extensions: i,
            profileLocation: t
          }), s;
        }), i.length && this._onDidRemoveExtensions.fire({
          extensions: i,
          profileLocation: t
        });
      } catch (r) {
        throw i.length && this._onDidRemoveExtensions.fire({
          extensions: i,
          error: r,
          profileLocation: t
        }), r;
      }
    }
    async withProfileExtensions(e, t, i) {
      return this.getResourceAccessQueue(e).queue(async () => {
        let r = [],
          s;
        try {
          const n = await this.fileService.readFile(e);
          s = JSON.parse(n.value.toString().trim() || "[]");
        } catch (n) {
          if (Ge(n) !== 1) throw n;
          if (this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) && (s = await this.migrateFromOldDefaultProfileExtensionsLocation()), !s && i?.bailOutWhenFileNotFound) throw new In(q(n), "ERROR_PROFILE_NOT_FOUND");
        }
        if (s) {
          Array.isArray(s) || this.throwInvalidConentError(e);
          let n = !1;
          for (const o of s) {
            Vh(o) || this.throwInvalidConentError(e);
            let a;
            if (Te(o.relativeLocation) && o.relativeLocation) a = this.resolveExtensionLocation(o.relativeLocation);else if (Te(o.location)) {
              this.logService.warn(`Extensions profile: Ignoring extension with invalid location: ${o.location}`);
              continue;
            } else {
              a = k.revive(o.location);
              const c = this.toRelativePath(a);
              c && (n = !0, o.relativeLocation = c);
            }
            _t(o.metadata?.hasPreReleaseVersion) && o.metadata?.preRelease && (n = !0, o.metadata.hasPreReleaseVersion = !0);
            const l = o.metadata?.id ?? o.identifier.uuid;
            r.push({
              identifier: l ? {
                id: o.identifier.id,
                uuid: l
              } : {
                id: o.identifier.id
              },
              location: a,
              version: o.version,
              metadata: o.metadata
            });
          }
          n && (await this.fileService.writeFile(e, $.fromString(JSON.stringify(s))));
        }
        if (t) {
          r = t(r);
          const n = r.map(o => ({
            identifier: o.identifier,
            version: o.version,
            location: o.location.toJSON(),
            relativeLocation: this.toRelativePath(o.location),
            metadata: o.metadata
          }));
          await this.fileService.writeFile(e, $.fromString(JSON.stringify(n)));
        }
        return r;
      });
    }
    throwInvalidConentError(e) {
      throw new In(`Invalid extensions content in ${e.toString()}`, "ERROR_INVALID_CONTENT");
    }
    toRelativePath(e) {
      return this.uriIdentityService.extUri.isEqual(this.uriIdentityService.extUri.dirname(e), this.extensionsLocation) ? this.uriIdentityService.extUri.basename(e) : void 0;
    }
    resolveExtensionLocation(e) {
      return this.uriIdentityService.extUri.joinPath(this.extensionsLocation, e);
    }
    async migrateFromOldDefaultProfileExtensionsLocation() {
      return this._migrationPromise || (this._migrationPromise = (async () => {
        const e = this.uriIdentityService.extUri.joinPath(this.userDataProfilesService.defaultProfile.location, "extensions.json"),
          t = this.uriIdentityService.extUri.joinPath(this.extensionsLocation, ".init-default-profile-extensions");
        let i;
        try {
          i = (await this.fileService.readFile(e)).value.toString();
        } catch (s) {
          if (Ge(s) === 1) return;
          throw s;
        }
        this.logService.info("Migrating extensions from old default profile location", e.toString());
        let r;
        try {
          const s = JSON.parse(i);
          Array.isArray(s) && s.every(n => Vh(n)) ? r = s : this.logService.warn("Skipping migrating from old default profile locaiton: Found invalid data", s);
        } catch (s) {
          this.logService.error(s);
        }
        if (r) try {
          await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, $.fromString(JSON.stringify(r)), {
            overwrite: !1
          }), this.logService.info("Migrated extensions from old default profile location to new location", e.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());
        } catch (s) {
          if (Ge(s) === 3) this.logService.info("Migration from old default profile location to new location is done by another window", e.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());else throw s;
        }
        try {
          await this.fileService.del(e);
        } catch (s) {
          Ge(s) !== 1 && this.logService.error(s);
        }
        try {
          await this.fileService.del(t);
        } catch (s) {
          Ge(s) !== 1 && this.logService.error(s);
        }
        return r;
      })()), this._migrationPromise;
    }
    getResourceAccessQueue(e) {
      let t = this.resourcesAccessQueueMap.get(e);
      return t || (t = new Mr(), this.resourcesAccessQueueMap.set(e, t)), t;
    }
  };
Ra = N([x(1, ke), x(2, Dt), x(3, je), x(4, pe)], Ra);
function Vh(e) {
  return Ne(e) && cm(e.identifier) && (Vv(e.location) || Te(e.location) && e.location) && (_t(e.relativeLocation) || Te(e.relativeLocation)) && e.version && Te(e.version);
}
function Vv(e) {
  return e ? Te(e.path) && Te(e.scheme) : !1;
}
b(), b();
function Aa(e) {
  switch (e) {
    case 1:
      return m(114, null);
    case 2:
      return m(115, null);
    case 3:
      return m(116, null);
    case 4:
      return m(117, null);
    case 5:
      return m(118, null);
    case 6:
      return m(119, null);
    case 7:
      return m(120, null);
    case 8:
      return m(121, null);
    case 9:
      return m(122, null);
    default:
      return "";
  }
}
b();
function Wv(e, t, i, r) {
  try {
    $v(e, t, i, r);
  } catch (s) {
    e.error(s?.message ?? s);
  }
  return t;
}
function $v(e, t, i, r) {
  const s = (n, o, a) => {
    const l = n[o];
    if (Te(l)) {
      const c = l,
        h = c.length;
      if (h > 1 && c[0] === "%" && c[h - 1] === "%") {
        const f = c.substr(1, h - 2);
        let d = i[f];
        d === void 0 && r && (d = r[f]);
        const p = typeof d == "string" ? d : d?.message,
          v = r?.[f],
          y = typeof v == "string" ? v : v?.message;
        if (!p) {
          y || e.warn(`[${t.name}]: ${m(1976, null, f)}`);
          return;
        }
        if (a && (o === "title" || o === "category") && y && y !== p) {
          const E = {
            value: p,
            original: y
          };
          n[o] = E;
        } else n[o] = p;
      }
    } else if (Ne(l)) for (const c in l) l.hasOwnProperty(c) && (c === "commands" ? s(l, c, !0) : s(l, c, a));else if (Array.isArray(l)) for (let c = 0; c < l.length; c++) s(l, c, a);
  };
  for (const n in t) t.hasOwnProperty(n) && s(t, n);
}
var ka;
(e => {
  function t(i, r) {
    if (i === r) return !0;
    const s = Object.keys(i),
      n = new Set();
    for (const o of Object.keys(r)) n.add(o);
    if (s.length !== n.size) return !1;
    for (const o of s) {
      if (i[o] !== r[o]) return !1;
      n.delete(o);
    }
    return n.size === 0;
  }
  e.equals = t;
})(ka || (ka = {}));
var Bv = ".obsolete",
  Pn = ue("IExtensionsScannerService"),
  Da = class extends Q {
    constructor(e, t, i, r, s, n, o, a, l, c, h, f) {
      super(), this.systemExtensionsLocation = e, this.userExtensionsLocation = t, this.extensionsControlLocation = i, this.currentProfile = r, this.userDataProfilesService = s, this.extensionsProfileScannerService = n, this.fileService = o, this.logService = a, this.environmentService = l, this.productService = c, this.uriIdentityService = h, this.instantiationService = f, this._onDidChangeCache = this._register(new M()), this.onDidChangeCache = this._onDidChangeCache.event, this.initializeDefaultProfileExtensionsPromise = void 0, this.systemExtensionsCachedScanner = this._register(this.instantiationService.createInstance(An, this.currentProfile)), this.userExtensionsCachedScanner = this._register(this.instantiationService.createInstance(An, this.currentProfile)), this.extensionsScanner = this._register(this.instantiationService.createInstance(Rn)), this._register(this.systemExtensionsCachedScanner.onDidChangeCache(() => this._onDidChangeCache.fire(0))), this._register(this.userExtensionsCachedScanner.onDidChangeCache(() => this._onDidChangeCache.fire(1)));
    }
    getTargetPlatform() {
      return this._targetPlatformPromise || (this._targetPlatformPromise = Eh(this.fileService, this.logService)), this._targetPlatformPromise;
    }
    async scanAllExtensions(e, t) {
      const [i, r] = await Promise.all([this.scanSystemExtensions(e), this.scanUserExtensions(t)]);
      return this.dedupExtensions(i, r, [], await this.getTargetPlatform(), !0);
    }
    async scanSystemExtensions(e) {
      const t = [];
      t.push(this.scanDefaultSystemExtensions(e.language)), t.push(this.scanDevSystemExtensions(e.language, !!e.checkControlFile));
      const [i, r] = await Promise.all(t);
      return this.applyScanOptions([...i, ...r], 0, {
        pickLatest: !1
      });
    }
    async scanUserExtensions(e) {
      this.logService.trace("Started scanning user extensions", e.profileLocation);
      const t = this.uriIdentityService.extUri.isEqual(e.profileLocation, this.userDataProfilesService.defaultProfile.extensionsResource) ? {
          bailOutWhenFileNotFound: !0
        } : void 0,
        i = await this.createExtensionScannerInput(e.profileLocation, !0, 1, e.language, !0, t, e.productVersion ?? this.getProductVersion()),
        r = e.useCache && !i.devMode ? this.userExtensionsCachedScanner : this.extensionsScanner;
      let s;
      try {
        s = await r.scanExtensions(i);
      } catch (n) {
        if (n instanceof In && n.code === "ERROR_PROFILE_NOT_FOUND") await this.doInitializeDefaultProfileExtensions(), s = await r.scanExtensions(i);else throw n;
      }
      return s = await this.filterExtensionsMarkedForRemoval(s), s = await this.applyScanOptions(s, 1, {
        includeInvalid: e.includeInvalid,
        pickLatest: !0
      }), this.logService.trace("Scanned user extensions:", s.length), s;
    }
    async scanAllUserExtensions(e = {
      includeInvalid: !0,
      includeAllVersions: !0
    }) {
      const t = await this.createExtensionScannerInput(this.userExtensionsLocation, !1, 1, void 0, !0, void 0, this.getProductVersion()),
        i = await this.extensionsScanner.scanExtensions(t);
      return this.applyScanOptions(i, 1, {
        includeAllVersions: e.includeAllVersions,
        includeInvalid: e.includeInvalid
      });
    }
    async scanExtensionsUnderDevelopment(e, t) {
      if (this.environmentService.isExtensionDevelopment && this.environmentService.extensionDevelopmentLocationURI) {
        const i = (await Promise.all(this.environmentService.extensionDevelopmentLocationURI.filter(r => r.scheme === le.file).map(async r => {
          const s = await this.createExtensionScannerInput(r, !1, 1, t.language, !1, void 0, this.getProductVersion());
          return (await this.extensionsScanner.scanOneOrMultipleExtensions(s)).map(o => (o.type = e.find(a => X(a.identifier, o.identifier))?.type ?? o.type, this.extensionsScanner.validate(o, s)));
        }))).flat();
        return this.applyScanOptions(i, "development", {
          includeInvalid: t.includeInvalid,
          pickLatest: !0
        });
      }
      return [];
    }
    async scanExistingExtension(e, t, i) {
      const r = await this.createExtensionScannerInput(e, !1, t, i.language, !0, void 0, this.getProductVersion()),
        s = await this.extensionsScanner.scanExtension(r);
      return !s || !i.includeInvalid && !s.isValid ? null : s;
    }
    async scanOneOrMultipleExtensions(e, t, i) {
      const r = await this.createExtensionScannerInput(e, !1, t, i.language, !0, void 0, this.getProductVersion()),
        s = await this.extensionsScanner.scanOneOrMultipleExtensions(r);
      return this.applyScanOptions(s, t, {
        includeInvalid: i.includeInvalid,
        pickLatest: !0
      });
    }
    async scanMultipleExtensions(e, t, i) {
      const r = [];
      return await Promise.all(e.map(async s => {
        const n = await this.scanOneOrMultipleExtensions(s, t, i);
        r.push(...n);
      })), this.applyScanOptions(r, t, {
        includeInvalid: i.includeInvalid,
        pickLatest: !0
      });
    }
    async updateManifestMetadata(e, t) {
      const i = z(e, "package.json"),
        r = (await this.fileService.readFile(i)).value.toString(),
        s = JSON.parse(r);
      s.__metadata = {
        ...s.__metadata,
        ...t
      }, await this.fileService.writeFile(z(e, "package.json"), $.fromString(JSON.stringify(s, null, "	")));
    }
    async initializeDefaultProfileExtensions() {
      try {
        await this.extensionsProfileScannerService.scanProfileExtensions(this.userDataProfilesService.defaultProfile.extensionsResource, {
          bailOutWhenFileNotFound: !0
        });
      } catch (e) {
        if (e instanceof In && e.code === "ERROR_PROFILE_NOT_FOUND") await this.doInitializeDefaultProfileExtensions();else throw e;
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
            await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, $.fromString(JSON.stringify([])));
          } catch (t) {
            Ge(t) !== 1 && this.logService.warn("Failed to create default profile extensions manifest in extensions installation folder.", this.userExtensionsLocation.toString(), q(t));
          }
          this.logService.info("Completed initializing default profile extensions in extensions installation folder.", this.userExtensionsLocation.toString());
        } catch (e) {
          this.logService.error(e);
        } finally {
          this.initializeDefaultProfileExtensionsPromise = void 0;
        }
      })()), this.initializeDefaultProfileExtensionsPromise;
    }
    async applyScanOptions(e, t, i = {}) {
      return i.includeAllVersions || (e = this.dedupExtensions(t === 0 ? e : void 0, t === 1 ? e : void 0, t === "development" ? e : void 0, await this.getTargetPlatform(), !!i.pickLatest)), i.includeInvalid || (e = e.filter(r => r.isValid)), e.sort((r, s) => {
        const n = Pt(r.location.fsPath),
          o = Pt(s.location.fsPath);
        return n < o ? -1 : n > o ? 1 : 0;
      });
    }
    dedupExtensions(e, t, i, r, s) {
      const n = (a, l, c) => {
          if (a.isValid && !l.isValid) return !1;
          if (a.isValid === l.isValid) {
            if (s && pa(a.manifest.version, l.manifest.version)) return this.logService.debug(`Skipping extension ${l.location.path} with lower version ${l.manifest.version} in favour of ${a.location.path} with version ${a.manifest.version}`), !1;
            if (Km(a.manifest.version, l.manifest.version)) {
              if (a.type === 0) return this.logService.debug(`Skipping extension ${l.location.path} in favour of system extension ${a.location.path} with same version`), !1;
              if (a.targetPlatform === r) return this.logService.debug(`Skipping extension ${l.location.path} from different target platform ${l.targetPlatform}`), !1;
            }
          }
          return c ? this.logService.warn(`Overwriting user extension ${a.location.path} with ${l.location.path}.`) : this.logService.debug(`Overwriting user extension ${a.location.path} with ${l.location.path}.`), !0;
        },
        o = new gm();
      return e?.forEach(a => {
        const l = o.get(a.identifier.id);
        (!l || n(l, a, !1)) && o.set(a.identifier.id, a);
      }), t?.forEach(a => {
        const l = o.get(a.identifier.id);
        if (!l && e && a.type === 0) {
          this.logService.debug(`Skipping obsolete system extension ${a.location.path}.`);
          return;
        }
        (!l || n(l, a, !1)) && o.set(a.identifier.id, a);
      }), i?.forEach(a => {
        const l = o.get(a.identifier.id);
        (!l || n(l, a, !0)) && o.set(a.identifier.id, a), o.set(a.identifier.id, a);
      }), [...o.values()];
    }
    async scanDefaultSystemExtensions(e) {
      this.logService.trace("Started scanning system extensions");
      const t = await this.createExtensionScannerInput(this.systemExtensionsLocation, !1, 0, e, !0, void 0, this.getProductVersion()),
        r = await (t.devMode ? this.extensionsScanner : this.systemExtensionsCachedScanner).scanExtensions(t);
      return this.logService.trace("Scanned system extensions:", r.length), r;
    }
    async scanDevSystemExtensions(e, t) {
      const i = this.environmentService.isBuilt ? [] : this.productService.builtInExtensions;
      if (!i?.length) return [];
      this.logService.trace("Started scanning dev system extensions");
      const r = t ? await this.getBuiltInExtensionControl() : {},
        s = [],
        n = k.file(ci(H(qs.asFileUri("").fsPath, "..", ".build", "builtInExtensions")));
      for (const a of i) {
        const l = r[a.name] || "marketplace";
        switch (l) {
          case "disabled":
            break;
          case "marketplace":
            s.push(z(n, a.name));
            break;
          default:
            s.push(k.file(l));
            break;
        }
      }
      const o = await Promise.all(s.map(async a => this.extensionsScanner.scanExtension(await this.createExtensionScannerInput(a, !1, 0, e, !0, void 0, this.getProductVersion()))));
      return this.logService.trace("Scanned dev system extensions:", o.length), Xi(o);
    }
    async getBuiltInExtensionControl() {
      try {
        const e = await this.fileService.readFile(this.extensionsControlLocation);
        return JSON.parse(e.value.toString());
      } catch {
        return {};
      }
    }
    async createExtensionScannerInput(e, t, i, r, s, n, o) {
      const a = await this.getTranslations(r ?? Ot),
        l = await this.getMtime(e),
        c = t && !this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) ? this.userDataProfilesService.defaultProfile.extensionsResource : void 0,
        h = c ? await this.getMtime(c) : void 0;
      return new cs(e, l, c, h, t, n, i, s, o.vscodeVersion, o.date, this.productService.commit, !this.environmentService.isBuilt, r, a);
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
      const i = e.filter(s => !t.has(this.toExtensionKey(s))),
        r = e.length - i.length;
      return r > 0 && this.logService.info(`Ignoring ${r} user extension(s) marked for removal while scanning installed extensions.`), i;
    }
    toExtensionKey(e) {
      return `${e.identifier.id}-${e.manifest.version}${e.targetPlatform !== "undefined" ? `-${e.targetPlatform}` : ""}`;
    }
    async readExtensionsMarkedForRemoval() {
      try {
        const e = z(this.userExtensionsLocation, Bv),
          t = await this.fileService.readFile(e),
          i = JSON.parse(t.value.toString());
        if (typeof i != "object" || i === null || Array.isArray(i)) return new Set();
        const r = new Set();
        for (const [s, n] of Object.entries(i)) n === !0 && r.add(s);
        return r;
      } catch (e) {
        return Ge(e) !== 1 && this.logService.debug("Error while reading extensions marked for removal:", q(e)), new Set();
      }
    }
  };
Da = N([x(4, Dt), x(5, _i), x(6, ke), x(7, pe), x(8, ti), x(9, ot), x(10, je), x(11, js)], Da);