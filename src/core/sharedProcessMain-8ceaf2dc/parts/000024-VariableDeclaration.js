var r6 = class {
    constructor(e, t) {
      this.service = e, this.getUriTransformer = t, this.onInstallExtension = B.buffer(e.onInstallExtension, !0), this.onDidInstallExtensions = B.buffer(e.onDidInstallExtensions, !0), this.onUninstallExtension = B.buffer(e.onUninstallExtension, !0), this.onDidUninstallExtension = B.buffer(e.onDidUninstallExtension, !0), this.onDidUpdateExtensionMetadata = B.buffer(e.onDidUpdateExtensionMetadata, !0);
    }
    listen(e, t) {
      const i = this.getUriTransformer(e);
      switch (t) {
        case "onInstallExtension":
          return B.map(this.onInstallExtension, r => ({
            ...r,
            profileLocation: r.profileLocation ? Zr(r.profileLocation, i) : r.profileLocation
          }));
        case "onDidInstallExtensions":
          return B.map(this.onDidInstallExtensions, r => r.map(s => ({
            ...s,
            local: s.local ? dn(s.local, i) : s.local,
            profileLocation: s.profileLocation ? Zr(s.profileLocation, i) : s.profileLocation
          })));
        case "onUninstallExtension":
          return B.map(this.onUninstallExtension, r => ({
            ...r,
            profileLocation: r.profileLocation ? Zr(r.profileLocation, i) : r.profileLocation
          }));
        case "onDidUninstallExtension":
          return B.map(this.onDidUninstallExtension, r => ({
            ...r,
            profileLocation: r.profileLocation ? Zr(r.profileLocation, i) : r.profileLocation
          }));
        case "onDidUpdateExtensionMetadata":
          return B.map(this.onDidUpdateExtensionMetadata, r => ({
            local: dn(r.local, i),
            profileLocation: Zr(r.profileLocation, i)
          }));
      }
      throw new Error("Invalid listen");
    }
    async call(e, t, i) {
      const r = this.getUriTransformer(e);
      switch (t) {
        case "zip":
          {
            const s = un(i[0], r),
              n = await this.service.zip(s);
            return Zr(n, r);
          }
        case "install":
          return this.service.install(Gt(i[0], r), hn(i[1], r));
        case "installFromLocation":
          return this.service.installFromLocation(Gt(i[0], r), Gt(i[1], r));
        case "installExtensionsFromProfile":
          return this.service.installExtensionsFromProfile(i[0], Gt(i[1], r), Gt(i[2], r));
        case "getManifest":
          return this.service.getManifest(Gt(i[0], r));
        case "getTargetPlatform":
          return this.service.getTargetPlatform();
        case "installFromGallery":
          return this.service.installFromGallery(i[0], hn(i[1], r));
        case "installGalleryExtensions":
          {
            const s = i[0];
            return this.service.installGalleryExtensions(s.map(({
              extension: n,
              options: o
            }) => ({
              extension: n,
              options: hn(o, r) ?? {}
            })));
          }
        case "uninstall":
          return this.service.uninstall(un(i[0], r), hn(i[1], r));
        case "uninstallExtensions":
          {
            const s = i[0];
            return this.service.uninstallExtensions(s.map(({
              extension: n,
              options: o
            }) => ({
              extension: un(n, r),
              options: hn(o, r)
            })));
          }
        case "getInstalled":
          return (await this.service.getInstalled(i[0], Gt(i[1], r), i[2])).map(n => dn(n, r));
        case "toggleAppliationScope":
          {
            const s = await this.service.toggleAppliationScope(un(i[0], r), Gt(i[1], r));
            return dn(s, r);
          }
        case "copyExtensions":
          return this.service.copyExtensions(Gt(i[0], r), Gt(i[1], r));
        case "updateMetadata":
          {
            const s = await this.service.updateMetadata(un(i[0], r), i[1], Gt(i[2], r));
            return dn(s, r);
          }
        case "resetPinnedStateForAllUserExtensions":
          return this.service.resetPinnedStateForAllUserExtensions(i[0]);
        case "getExtensionsControlManifest":
          return this.service.getExtensionsControlManifest();
        case "download":
          return this.service.download(i[0], i[1], i[2]);
        case "cleanUp":
          return this.service.cleanUp();
        case "computeExtensionHash":
          return this.service.computeExtensionHash(Gt(i[0], r));
      }
      throw new Error("Invalid call");
    }
  },
  s6 = class {
    constructor(e) {
      this.service = e;
    }
    listen(e, t) {
      throw new Error("Invalid listen");
    }
    call(e, t, i) {
      switch (t) {
        case "getConfigBasedTips":
          return this.service.getConfigBasedTips(P.revive(i[0]));
        case "getImportantExecutableBasedTips":
          return this.service.getImportantExecutableBasedTips();
        case "getOtherExecutableBasedTips":
          return this.service.getOtherExecutableBasedTips();
      }
      throw new Error("Invalid call");
    }
  };
g();
import * as n6 from "crypto";
import * as S1 from "fs";
g();
import { createWriteStream as E1, promises as b1 } from "fs";
var I1 = "end of central directory record signature not found",
  o6 = new RegExp(I1),
  ea = class extends Error {
    constructor(e, t) {
      let i = t.message;
      switch (e) {
        case "CorruptZip":
          i = `Corrupt ZIP: ${i}`;
          break;
      }
      super(i), this.type = e, this.cause = t;
    }
  };
function a6(e) {
  const t = e.externalFileAttributes >> 16 || 33188;
  return [448, 56, 7].map(i => t & i).reduce((i, r) => i + r, t & 61440);
}
function x1(e) {
  if (e instanceof ea) return e;
  let t;
  return o6.test(e.message) && (t = "CorruptZip"), new ea(t, e);
}
function c6(e, t, i, r, s, n) {
  const o = Kt(t),
    a = q(r, o);
  if (!a.startsWith(r)) return Promise.reject(new Error(y(143, null, t)));
  const c = q(r, t);
  let l;
  return n.onCancellationRequested(() => {
    l?.destroy();
  }), Promise.resolve(b1.mkdir(a, {
    recursive: !0
  })).then(() => new Promise((h, d) => {
    if (!n.isCancellationRequested) try {
      l = E1(c, {
        mode: i
      }), l.once("close", () => h()), l.once("error", d), e.once("error", d), e.pipe(l);
    } catch (f) {
      d(f);
    }
  }));
}
function l6(e, t, i, r) {
  let s = Ut(() => Promise.resolve()),
    n = 0;
  const o = r.onCancellationRequested(() => {
    s.cancel(), e.close();
  });
  return new Promise((a, c) => {
    const l = new Dw(),
      h = d => {
        d.isCancellationRequested || (n++, e.readEntry());
      };
    e.once("error", c), e.once("close", () => s.then(() => {
      r.isCancellationRequested || e.entryCount === n ? a() : c(new ea("Incomplete", new Error(y(144, null, n, e.entryCount))));
    }, c)), e.readEntry(), e.on("entry", d => {
      if (r.isCancellationRequested) return;
      if (!i.sourcePathRegex.test(d.fileName)) {
        h(r);
        return;
      }
      const f = d.fileName.replace(i.sourcePathRegex, "");
      if (/\/$/.test(f)) {
        const v = q(t, f);
        s = Ut(w => b1.mkdir(v, {
          recursive: !0
        }).then(() => h(w)).then(void 0, c));
        return;
      }
      const p = R1(e, d),
        m = a6(d);
      s = Ut(v => l.queue(() => p.then(w => c6(w, f, m, t, i, v).then(() => h(v)))).then(null, c));
    });
  }).finally(() => o.dispose());
}
async function P1(e, t = !1) {
  const {
    open: i
  } = await import("yauzl");
  return new Promise((r, s) => {
    i(e, t ? {
      lazyEntries: !0
    } : void 0, (n, o) => {
      n ? s(x1(n)) : r(Ed(o));
    });
  });
}
function R1(e, t) {
  return new Promise((i, r) => {
    e.openReadStream(t, (s, n) => {
      s ? r(x1(s)) : i(Ed(n));
    });
  });
}
async function u6(e, t) {
  const {
    ZipFile: i
  } = await import("yazl");
  return new Promise((r, s) => {
    const n = new i();
    t.forEach(a => {
      a.contents ? n.addBuffer(typeof a.contents == "string" ? Buffer.from(a.contents, "utf8") : a.contents, a.path) : a.localPath && n.addFile(a.localPath, a.path);
    }), n.end();
    const o = E1(e);
    n.outputStream.pipe(o), n.outputStream.once("error", s), o.once("error", s), o.once("finish", () => r(e));
  });
}
function h6(e, t, i = {}, r) {
  const s = new RegExp(i.sourcePath ? `^${i.sourcePath}` : "");
  let n = P1(e, !0);
  return i.overwrite && (n = n.then(o => re.rm(t).then(() => o))), n.then(o => l6(o, t, {
    sourcePathRegex: s
  }, r));
}
function d6(e, t) {
  return P1(e).then(i => new Promise((r, s) => {
    i.on("entry", n => {
      n.fileName === t && R1(i, n).then(o => r(o), o => s(o));
    }), i.once("close", () => s(new Error(y(145, null, t))));
  }));
}
function k1(e, t) {
  return d6(e, t).then(i => new Promise((r, s) => {
    const n = [];
    i.once("error", s), i.on("data", o => n.push(o)), i.on("end", () => r(Buffer.concat(n)));
  }));
}
g();
var ta = class extends Error {
    constructor(e, t) {
      super(e), this.code = t;
    }
  },
  Xi = K("IExtensionsProfileScannerService"),
  eu = class extends $ {
    constructor(e, t, i, r, s) {
      super(), this.extensionsLocation = e, this.fileService = t, this.userDataProfilesService = i, this.uriIdentityService = r, this.logService = s, this._onAddExtensions = this._register(new D()), this.onAddExtensions = this._onAddExtensions.event, this._onDidAddExtensions = this._register(new D()), this.onDidAddExtensions = this._onDidAddExtensions.event, this._onRemoveExtensions = this._register(new D()), this.onRemoveExtensions = this._onRemoveExtensions.event, this._onDidRemoveExtensions = this._register(new D()), this.onDidRemoveExtensions = this._onDidRemoveExtensions.event, this.resourcesAccessQueueMap = new at();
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
          if (i) o.push(...n);else for (const a of n) e.some(([c]) => j(c.identifier, a.identifier) && (c.manifest.version !== a.version || c.location.toString() !== a.location.toString())) ? r.push(a) : o.push(a);
          for (const [a, c] of e) {
            const l = o.findIndex(d => j(d.identifier, a.identifier) && d.version === a.manifest.version && d.location.toString() === a.location.toString()),
              h = {
                identifier: a.identifier,
                version: a.manifest.version,
                location: a.location,
                metadata: c
              };
            l === -1 ? (s.push(h), o.push(h)) : o.splice(l, 1, h);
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
          const o = e.find(([a]) => j(a.identifier, n.identifier) && a.manifest.version === n.version);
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
          for (const n of r) e.some(o => j(n.identifier, o)) ? i.push(n) : s.push(n);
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
          if (Xe(n) !== 1) throw n;
          if (this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) && (s = await this.migrateFromOldDefaultProfileExtensionsLocation()), !s && i?.bailOutWhenFileNotFound) throw new ta(Z(n), "ERROR_PROFILE_NOT_FOUND");
        }
        if (s) {
          Array.isArray(s) || this.throwInvalidConentError(e);
          let n = !1;
          for (const o of s) {
            T1(o) || this.throwInvalidConentError(e);
            let a;
            if (Ce(o.relativeLocation) && o.relativeLocation) a = this.resolveExtensionLocation(o.relativeLocation);else if (Ce(o.location)) {
              this.logService.warn(`Extensions profile: Ignoring extension with invalid location: ${o.location}`);
              continue;
            } else {
              a = P.revive(o.location);
              const l = this.toRelativePath(a);
              l && (n = !0, o.relativeLocation = l);
            }
            si(o.metadata?.hasPreReleaseVersion) && o.metadata?.preRelease && (n = !0, o.metadata.hasPreReleaseVersion = !0);
            const c = o.metadata?.id ?? o.identifier.uuid;
            r.push({
              identifier: c ? {
                id: o.identifier.id,
                uuid: c
              } : {
                id: o.identifier.id
              },
              location: a,
              version: o.version,
              metadata: o.metadata
            });
          }
          n && (await this.fileService.writeFile(e, F.fromString(JSON.stringify(s))));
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
          await this.fileService.writeFile(e, F.fromString(JSON.stringify(n)));
        }
        return r;
      });
    }
    throwInvalidConentError(e) {
      throw new ta(`Invalid extensions content in ${e.toString()}`, "ERROR_INVALID_CONTENT");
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
          if (Xe(s) === 1) return;
          throw s;
        }
        this.logService.info("Migrating extensions from old default profile location", e.toString());
        let r;
        try {
          const s = JSON.parse(i);
          Array.isArray(s) && s.every(n => T1(n)) ? r = s : this.logService.warn("Skipping migrating from old default profile locaiton: Found invalid data", s);
        } catch (s) {
          this.logService.error(s);
        }
        if (r) try {
          await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, F.fromString(JSON.stringify(r)), {
            overwrite: !1
          }), this.logService.info("Migrated extensions from old default profile location to new location", e.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());
        } catch (s) {
          if (Xe(s) === 3) this.logService.info("Migration from old default profile location to new location is done by another window", e.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());else throw s;
        }
        try {
          await this.fileService.del(e);
        } catch (s) {
          Xe(s) !== 1 && this.logService.error(s);
        }
        try {
          await this.fileService.del(t);
        } catch (s) {
          Xe(s) !== 1 && this.logService.error(s);
        }
        return r;
      })()), this._migrationPromise;
    }
    getResourceAccessQueue(e) {
      let t = this.resourcesAccessQueueMap.get(e);
      return t || (t = new Ds(), this.resourcesAccessQueueMap.set(e, t)), t;
    }
  };
eu = C([E(1, ze), E(2, Bt), E(3, Tt), E(4, se)], eu);
function T1(e) {
  return Ve(e) && Z2(e.identifier) && (f6(e.location) || Ce(e.location) && e.location) && (si(e.relativeLocation) || Ce(e.relativeLocation)) && e.version && Ce(e.version);
}
function f6(e) {
  return e ? Ce(e.path) && Ce(e.scheme) : !1;
}
g(), g();
function tu(e) {
  switch (e) {
    case 1:
      return y(114, null);
    case 2:
      return y(115, null);
    case 3:
      return y(116, null);
    case 4:
      return y(117, null);
    case 5:
      return y(118, null);
    case 6:
      return y(119, null);
    case 7:
      return y(120, null);
    case 8:
      return y(121, null);
    case 9:
      return y(122, null);
    default:
      return "";
  }
}
g();
function p6(e, t, i, r) {
  try {
    g6(e, t, i, r);
  } catch (s) {
    e.error(s?.message ?? s);
  }
  return t;
}
function g6(e, t, i, r) {
  const s = (n, o, a) => {
    const c = n[o];
    if (Ce(c)) {
      const l = c,
        h = l.length;
      if (h > 1 && l[0] === "%" && l[h - 1] === "%") {
        const d = l.substr(1, h - 2);
        let f = i[d];
        f === void 0 && r && (f = r[d]);
        const p = typeof f == "string" ? f : f?.message,
          m = r?.[d],
          v = typeof m == "string" ? m : m?.message;
        if (!p) {
          v || e.warn(`[${t.name}]: ${y(1976, null, d)}`);
          return;
        }
        if (a && (o === "title" || o === "category") && v && v !== p) {
          const w = {
            value: p,
            original: v
          };
          n[o] = w;
        } else n[o] = p;
      }
    } else if (Ve(c)) for (const l in c) c.hasOwnProperty(l) && (l === "commands" ? s(c, l, !0) : s(c, l, a));else if (Array.isArray(c)) for (let l = 0; l < c.length; l++) s(c, l, a);
  };
  for (const n in t) t.hasOwnProperty(n) && s(t, n);
}
var iu;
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
})(iu || (iu = {}));
var m6 = ".obsolete",
  ia = K("IExtensionsScannerService"),
  ru = class extends $ {
    constructor(e, t, i, r, s, n, o, a, c, l, h, d) {
      super(), this.systemExtensionsLocation = e, this.userExtensionsLocation = t, this.extensionsControlLocation = i, this.currentProfile = r, this.userDataProfilesService = s, this.extensionsProfileScannerService = n, this.fileService = o, this.logService = a, this.environmentService = c, this.productService = l, this.uriIdentityService = h, this.instantiationService = d, this._onDidChangeCache = this._register(new D()), this.onDidChangeCache = this._onDidChangeCache.event, this.initializeDefaultProfileExtensionsPromise = void 0, this.systemExtensionsCachedScanner = this._register(this.instantiationService.createInstance(sa, this.currentProfile)), this.userExtensionsCachedScanner = this._register(this.instantiationService.createInstance(sa, this.currentProfile)), this.extensionsScanner = this._register(this.instantiationService.createInstance(ra)), this._register(this.systemExtensionsCachedScanner.onDidChangeCache(() => this._onDidChangeCache.fire(0))), this._register(this.userExtensionsCachedScanner.onDidChangeCache(() => this._onDidChangeCache.fire(1)));
    }
    getTargetPlatform() {
      return this._targetPlatformPromise || (this._targetPlatformPromise = Vg(this.fileService, this.logService)), this._targetPlatformPromise;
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
        if (n instanceof ta && n.code === "ERROR_PROFILE_NOT_FOUND") await this.doInitializeDefaultProfileExtensions(), s = await r.scanExtensions(i);else throw n;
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
        const i = (await Promise.all(this.environmentService.extensionDevelopmentLocationURI.filter(r => r.scheme === ne.file).map(async r => {
          const s = await this.createExtensionScannerInput(r, !1, 1, t.language, !1, void 0, this.getProductVersion());
          return (await this.extensionsScanner.scanOneOrMultipleExtensions(s)).map(o => (o.type = e.find(a => j(a.identifier, o.identifier))?.type ?? o.type, this.extensionsScanner.validate(o, s)));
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
      }, await this.fileService.writeFile(z(e, "package.json"), F.fromString(JSON.stringify(s, null, "	")));
    }
    async initializeDefaultProfileExtensions() {
      try {
        await this.extensionsProfileScannerService.scanProfileExtensions(this.userDataProfilesService.defaultProfile.extensionsResource, {
          bailOutWhenFileNotFound: !0
        });
      } catch (e) {
        if (e instanceof ta && e.code === "ERROR_PROFILE_NOT_FOUND") await this.doInitializeDefaultProfileExtensions();else throw e;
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
            await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, F.fromString(JSON.stringify([])));
          } catch (t) {
            Xe(t) !== 1 && this.logService.warn("Failed to create default profile extensions manifest in extensions installation folder.", this.userExtensionsLocation.toString(), Z(t));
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
        const n = gt(r.location.fsPath),
          o = gt(s.location.fsPath);
        return n < o ? -1 : n > o ? 1 : 0;
      });
    }
    dedupExtensions(e, t, i, r, s) {
      const n = (a, c, l) => {
          if (a.isValid && !c.isValid) return !1;
          if (a.isValid === c.isValid) {
            if (s && d5(a.manifest.version, c.manifest.version)) return this.logService.debug(`Skipping extension ${c.location.path} with lower version ${c.manifest.version} in favour of ${a.location.path} with version ${a.manifest.version}`), !1;
            if (p5(a.manifest.version, c.manifest.version)) {
              if (a.type === 0) return this.logService.debug(`Skipping extension ${c.location.path} in favour of system extension ${a.location.path} with same version`), !1;
              if (a.targetPlatform === r) return this.logService.debug(`Skipping extension ${c.location.path} from different target platform ${c.targetPlatform}`), !1;
            }
          }
          return l ? this.logService.warn(`Overwriting user extension ${a.location.path} with ${c.location.path}.`) : this.logService.debug(`Overwriting user extension ${a.location.path} with ${c.location.path}.`), !0;
        },
        o = new RE();
      return e?.forEach(a => {
        const c = o.get(a.identifier.id);
        (!c || n(c, a, !1)) && o.set(a.identifier.id, a);
      }), t?.forEach(a => {
        const c = o.get(a.identifier.id);
        if (!c && e && a.type === 0) {
          this.logService.debug(`Skipping obsolete system extension ${a.location.path}.`);
          return;
        }
        (!c || n(c, a, !1)) && o.set(a.identifier.id, a);
      }), i?.forEach(a => {
        const c = o.get(a.identifier.id);
        (!c || n(c, a, !0)) && o.set(a.identifier.id, a), o.set(a.identifier.id, a);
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
        n = P.file(Vi(q(Bi.asFileUri("").fsPath, "..", ".build", "builtInExtensions")));
      for (const a of i) {
        const c = r[a.name] || "marketplace";
        switch (c) {
          case "disabled":
            break;
          case "marketplace":
            s.push(z(n, a.name));
            break;
          default:
            s.push(P.file(c));
            break;
        }
      }
      const o = await Promise.all(s.map(async a => this.extensionsScanner.scanExtension(await this.createExtensionScannerInput(a, !1, 0, e, !0, void 0, this.getProductVersion()))));
      return this.logService.trace("Scanned dev system extensions:", o.length), Ir(o);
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
      const a = await this.getTranslations(r ?? ci),
        c = await this.getMtime(e),
        l = t && !this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) ? this.userDataProfilesService.defaultProfile.extensionsResource : void 0,
        h = l ? await this.getMtime(l) : void 0;
      return new fn(e, c, l, h, t, n, i, s, o.vscodeVersion, o.date, this.productService.commit, !this.environmentService.isBuilt, r, a);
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
        const e = z(this.userExtensionsLocation, m6),
          t = await this.fileService.readFile(e),
          i = JSON.parse(t.value.toString());
        if (typeof i != "object" || i === null || Array.isArray(i)) return new Set();
        const r = new Set();
        for (const [s, n] of Object.entries(i)) n === !0 && r.add(s);
        return r;
      } catch (e) {
        return Xe(e) !== 1 && this.logService.debug("Error while reading extensions marked for removal:", Z(e)), new Set();
      }
    }
  };
ru = C([E(4, Bt), E(5, Xi), E(6, ze), E(7, se), E(8, Yt), E(9, be), E(10, Tt), E(11, fo)], ru);