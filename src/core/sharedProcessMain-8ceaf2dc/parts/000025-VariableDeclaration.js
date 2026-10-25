var fn = class {
    constructor(e, t, i, r, s, n, o, a, c, l, h, d, f, p) {
      this.location = e, this.mtime = t, this.applicationExtensionslocation = i, this.applicationExtensionslocationMtime = r, this.profile = s, this.profileScanOptions = n, this.type = o, this.validate = a, this.productVersion = c, this.productDate = l, this.productCommit = h, this.devMode = d, this.language = f, this.translations = p;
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
      return Af(e.location, t.location) && e.mtime === t.mtime && Af(e.applicationExtensionslocation, t.applicationExtensionslocation) && e.applicationExtensionslocationMtime === t.applicationExtensionslocationMtime && e.profile === t.profile && ui(e.profileScanOptions, t.profileScanOptions) && e.type === t.type && e.validate === t.validate && e.productVersion === t.productVersion && e.productDate === t.productDate && e.productCommit === t.productCommit && e.devMode === t.devMode && e.language === t.language && iu.equals(e.translations, t.translations);
    }
  },
  ra = class extends $ {
    constructor(e, t, i, r, s, n) {
      super(), this.extensionsProfileScannerService = e, this.uriIdentityService = t, this.fileService = i, this.environmentService = s, this.logService = n, this.extensionsEnabledWithApiProposalVersion = r.extensionsEnabledWithApiProposalVersion?.map(o => o.toLowerCase()) ?? [];
    }
    async scanExtensions(e) {
      return e.profile ? this.scanExtensionsFromProfile(e) : this.scanExtensionsFromLocation(e);
    }
    async scanExtensionsFromLocation(e) {
      const t = await this.fileService.resolve(e.location);
      if (!t.children?.length) return [];
      const i = await Promise.all(t.children.map(async r => {
        if (!r.isDirectory || e.type === 1 && Rs(r.resource).indexOf(".") === 0) return null;
        const s = new fn(r.resource, e.mtime, e.applicationExtensionslocation, e.applicationExtensionslocationMtime, e.profile, e.profileScanOptions, e.type, e.validate, e.productVersion, e.productDate, e.productCommit, e.devMode, e.language, e.translations);
        return this.scanExtension(s);
      }));
      return Ir(i).sort((r, s) => r.location.path < s.location.path ? -1 : 1);
    }
    async scanExtensionsFromProfile(e) {
      let t = await this.scanExtensionsFromProfileResource(e.location, () => !0, e);
      if (e.applicationExtensionslocation && !this.uriIdentityService.extUri.isEqual(e.location, e.applicationExtensionslocation)) {
        t = t.filter(r => !r.metadata?.isApplicationScoped);
        const i = await this.scanExtensionsFromProfileResource(e.applicationExtensionslocation, r => !!r.metadata?.isBuiltin || !!r.metadata?.isApplicationScoped, e);
        t.push(...i);
      }
      return t;
    }
    async scanExtensionsFromProfileResource(e, t, i) {
      const r = await this.extensionsProfileScannerService.scanProfileExtensions(e, i.profileScanOptions);
      if (!r.length) return [];
      const s = await Promise.all(r.map(async n => {
        if (t(n)) {
          const o = new fn(n.location, i.mtime, i.applicationExtensionslocation, i.applicationExtensionslocationMtime, i.profile, i.profileScanOptions, i.type, i.validate, i.productVersion, i.productDate, i.productCommit, i.devMode, i.language, i.translations);
          return this.scanExtension(o, n);
        }
        return null;
      }));
      return Ir(s);
    }
    async scanOneOrMultipleExtensions(e) {
      try {
        if (await this.fileService.exists(z(e.location, "package.json"))) {
          const t = await this.scanExtension(e);
          return t ? [t] : [];
        } else return await this.scanExtensions(e);
      } catch (t) {
        return this.logService.error(`Error scanning extensions at ${e.location.path}:`, Z(t)), [];
      }
    }
    async scanExtension(e, t) {
      const i = [];
      let r = !0,
        s;
      try {
        s = await this.scanExtensionManifest(e.location);
      } catch (d) {
        if (t) {
          i.push([it.Error, Z(d)]), r = !1;
          const [f, p] = t.identifier.id.split(".");
          s = {
            name: p,
            publisher: f,
            version: t.version,
            engines: {
              vscode: ""
            }
          };
        } else return e.type !== 0 && this.logService.error(d), null;
      }
      s.publisher || (s.publisher = Lg);
      let n;
      t ? n = {
        ...t.metadata,
        size: s.__metadata?.size
      } : s.__metadata && (n = {
        installedTimestamp: s.__metadata.installedTimestamp,
        size: s.__metadata.size,
        targetPlatform: s.__metadata.targetPlatform
      }), delete s.__metadata;
      const o = Lt(s.publisher, s.name),
        a = n?.id ? {
          id: o,
          uuid: n.id
        } : {
          id: o
        },
        c = n?.isSystem ? 0 : e.type,
        l = c === 0 || !!n?.isBuiltin;
      try {
        s = await this.translateManifest(e.location, s, fn.createNlsConfiguration(e));
      } catch (d) {
        this.logService.warn("Failed to translate manifest", Z(d));
      }
      let h = {
        type: c,
        identifier: a,
        manifest: s,
        location: e.location,
        isBuiltin: l,
        targetPlatform: n?.targetPlatform ?? "undefined",
        publisherDisplayName: n?.publisherDisplayName,
        metadata: n,
        isValid: r,
        validations: i,
        preRelease: !!n?.preRelease
      };
      return e.validate && (h = this.validate(h, e)), s.enabledApiProposals && (!this.environmentService.isBuilt || this.extensionsEnabledWithApiProposalVersion.includes(o.toLowerCase())) && (s.originalEnabledApiProposals = s.enabledApiProposals, s.enabledApiProposals = AE([...s.enabledApiProposals])), h;
    }
    validate(e, t) {
      let i = e.isValid;
      const r = this.environmentService.isBuilt && this.extensionsEnabledWithApiProposalVersion.includes(e.identifier.id.toLowerCase()),
        s = w5(t.productVersion, t.productDate, t.location, e.manifest, e.isBuiltin, r);
      for (const [n, o] of s) n === it.Error && (i = !1, this.logService.error(this.formatMessage(t.location, o)));
      return e.isValid = i, e.validations = [...e.validations, ...s], e;
    }
    async scanExtensionManifest(e) {
      const t = z(e, "package.json");
      let i;
      try {
        i = (await this.fileService.readFile(t)).value.toString();
      } catch (s) {
        throw Xe(s) !== 1 && this.logService.error(this.formatMessage(e, y(1977, null, t.path, s.message))), s;
      }
      let r;
      try {
        r = JSON.parse(i);
      } catch (s) {
        const n = [];
        Kr(i, n);
        for (const o of n) this.logService.error(this.formatMessage(e, y(1978, null, t.path, o.offset, o.length, tu(o.error))));
        throw s;
      }
      if (jr(r) !== "object") {
        const s = this.formatMessage(e, y(1979, null, t.path));
        throw this.logService.error(s), new Error(s);
      }
      return r;
    }
    async translateManifest(e, t, i) {
      const r = await this.getLocalizedMessages(e, t, i);
      if (r) try {
        const s = [],
          n = await this.resolveOriginalMessageBundle(r.default, s);
        if (s.length > 0) return s.forEach(a => {
          this.logService.error(this.formatMessage(e, y(1980, null, r.default?.path, tu(a.error))));
        }), t;
        if (jr(r) !== "object") return this.logService.error(this.formatMessage(e, y(1981, null, r.default?.path))), t;
        const o = r.values || Object.create(null);
        return p6(this.logService, t, o, n);
      } catch {}
      return t;
    }
    async getLocalizedMessages(e, t, i) {
      const r = z(e, "package.nls.json"),
        s = (c, l) => {
          l.forEach(h => {
            this.logService.error(this.formatMessage(e, y(1982, null, c?.path, tu(h.error))));
          });
        },
        n = c => {
          this.logService.error(this.formatMessage(e, y(1983, null, c?.path)));
        },
        o = `${t.publisher}.${t.name}`,
        a = i.translations[o];
      if (a) try {
        const c = P.file(a),
          l = (await this.fileService.readFile(c)).value.toString(),
          h = [],
          d = Kr(l, h);
        return h.length > 0 ? (s(c, h), {
          values: void 0,
          default: r
        }) : jr(d) !== "object" ? (n(c), {
          values: void 0,
          default: r
        }) : {
          values: d.contents ? d.contents.package : void 0,
          default: r
        };
      } catch {
        return {
          values: void 0,
          default: r
        };
      } else {
        if (!(await this.fileService.exists(r))) return;
        let l;
        try {
          l = await this.findMessageBundles(e, i);
        } catch {
          return;
        }
        if (!l.localized) return {
          values: void 0,
          default: l.original
        };
        try {
          const h = (await this.fileService.readFile(l.localized)).value.toString(),
            d = [],
            f = Kr(h, d);
          return d.length > 0 ? (s(l.localized, d), {
            values: void 0,
            default: l.original
          }) : jr(f) !== "object" ? (n(l.localized), {
            values: void 0,
            default: l.original
          }) : {
            values: f,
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
        const i = (await this.fileService.readFile(e)).value.toString();
        return Kr(i, t);
      } catch {}
    }
    findMessageBundles(e, t) {
      return new Promise((i, r) => {
        const s = n => {
          const o = z(e, `package.nls.${n}.json`);
          this.fileService.exists(o).then(a => {
            a && i({
              localized: o,
              original: z(e, "package.nls.json")
            });
            const c = n.lastIndexOf("-");
            c === -1 ? i({
              localized: z(e, "package.nls.json"),
              original: null
            }) : (n = n.substring(0, c), s(n));
          });
        };
        if (t.devMode || t.pseudo || !t.language) return i({
          localized: z(e, "package.nls.json"),
          original: null
        });
        s(t.language);
      });
    }
    formatMessage(e, t) {
      return `[${e.path}]: ${t}`;
    }
  };
ra = C([E(0, Xi), E(1, Tt), E(2, ze), E(3, be), E(4, Yt), E(5, se)], ra);
var sa = class extends ra {
  constructor(e, t, i, r, s, n, o, a) {
    super(i, r, s, n, o, a), this.currentProfile = e, this.userDataProfilesService = t, this.cacheValidatorThrottler = this._register(new ks(3e3)), this._onDidChangeCache = this._register(new D()), this.onDidChangeCache = this._onDidChangeCache.event;
  }
  async scanExtensions(e) {
    const t = this.getCacheFile(e),
      i = await this.readExtensionCache(t);
    if (this.input = e, i && i.input && fn.equals(i.input, this.input)) return this.logService.debug("Using cached extensions scan result", e.type === 0 ? "system" : "user", e.location.toString()), this.cacheValidatorThrottler.trigger(() => this.validateCache()), i.result.map(s => (s.location = P.revive(s.location), s));
    const r = await super.scanExtensions(e);
    return await this.writeExtensionCache(t, {
      input: e,
      result: r
    }), r;
  }
  async readExtensionCache(e) {
    try {
      const t = await this.fileService.readFile(e),
        i = JSON.parse(t.value.toString());
      return {
        result: i.result,
        input: Or(i.input)
      };
    } catch (t) {
      this.logService.debug("Error while reading the extension cache file:", e.path, Z(t));
    }
    return null;
  }
  async writeExtensionCache(e, t) {
    try {
      await this.fileService.writeFile(e, F.fromString(JSON.stringify(t)));
    } catch (i) {
      this.logService.debug("Error while writing the extension cache file:", e.path, Z(i));
    }
  }
  async validateCache() {
    if (!this.input) return;
    const e = this.getCacheFile(this.input),
      t = await this.readExtensionCache(e);
    if (!t) return;
    const i = t.result,
      r = JSON.parse(JSON.stringify(await super.scanExtensions(this.input)));
    if (!ui(r, i)) try {
      this.logService.info("Invalidating Cache", i, r), await this.fileService.del(e), this._onDidChangeCache.fire();
    } catch (s) {
      this.logService.error(s);
    }
  }
  getCacheFile(e) {
    const t = this.getProfile(e);
    return this.uriIdentityService.extUri.joinPath(t.cacheHome, e.type === 0 ? PE : Cg);
  }
  getProfile(e) {
    return e.type === 0 ? this.userDataProfilesService.defaultProfile : e.profile ? this.uriIdentityService.extUri.isEqual(e.location, this.currentProfile.extensionsResource) ? this.currentProfile : this.userDataProfilesService.profiles.find(t => this.uriIdentityService.extUri.isEqual(e.location, t.extensionsResource)) ?? this.currentProfile : this.userDataProfilesService.defaultProfile;
  }
};
sa = C([E(1, Bt), E(2, Xi), E(3, Tt), E(4, ze), E(5, be), E(6, Yt), E(7, se)], sa);
var v6 = class extends ru {
  constructor(e, t, i, r, s, n, o, a, c, l, h, d) {
    super(e, t, z(i, ".cursor-dev", "extensions", "control.json"), r, s, n, o, a, c, l, h, d), this.translationsPromise = (async () => {
      if (Hd) try {
        const f = await this.fileService.readFile(P.file(Hd));
        return JSON.parse(f.value.toString());
      } catch {}
      return Object.create(null);
    })();
  }
  getTranslations(e) {
    return this.translationsPromise;
  }
};
g(), g();
function su(e) {
  let t = "Extract";
  return e instanceof ea && (e.type === "CorruptZip" ? t = "CorruptZip" : e.type === "Incomplete" && (t = "IncompleteZip")), Le(e, t);
}
async function nu(e) {
  let t;
  try {
    t = await k1(e, "extension/package.json");
  } catch (i) {
    throw su(i);
  }
  try {
    return JSON.parse(t.toString("utf8"));
  } catch {
    throw new De(y(1995, null), "Invalid");
  }
}
var es = class extends $ {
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
      verificationStatus: Ee.NotSigned,
      signatureArchiveLocation: void 0
    };
    let n;
    try {
      n = await this.downloadSignatureArchive(e);
      const o = (await this.extensionSignatureVerificationService.verify(e.identifier.id, e.version, s.fsPath, n.fsPath, r))?.code;
      if (o === Ee.PackageIsInvalidZip || o === Ee.SignatureArchiveIsInvalidZip) {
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
        throw new De(I1, "CorruptZip");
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
            this.logService.warn(`Error while deleting: ${i.path}`, Z(s));
          }
          throw r;
        }
      }, 2), i;
    } catch (i) {
      throw Le(i, "Download");
    }
  }
  async downloadSignatureArchive(e) {
    try {
      const t = z(this.extensionsDownloadDir, `${this.getName(e)}${es.SignatureArchiveExtension}`);
      return await this.doDownload(e, "sigzip", async () => {
        await this.extensionGalleryService.downloadSignatureArchive(e, t);
        try {
          await this.validate(t.fsPath, ".signature.p7s");
        } catch (i) {
          try {
            await this.fileService.del(t);
          } catch (r) {
            this.logService.warn(`Error while deleting: ${t.path}`, Z(r));
          }
          throw i;
        }
      }, 2), t;
    } catch (t) {
      throw Le(t, "DownloadSignature");
    }
  }
  async downloadFile(e, t, i) {
    if (this.logService.info("Started downloading extension:", e.identifier.id, e.version, t.toString()), await this.fileService.exists(t)) {
      this.logService.info("No need to download extension as it exists already.", e.identifier.id, e.version, t.toString());
      return;
    }
    if (t.scheme !== ne.file) {
      this.logService.info("Downloading extension from web:", e.identifier.id, e.version, t.toString()), await i(t);
      return;
    }
    const r = z(this.extensionsDownloadDir, `.${wt()}`);
    try {
      await i(r);
    } catch (s) {
      try {
        await this.fileService.del(r);
      } catch {}
      throw s;
    }
    try {
      await re.rename(r.fsPath, t.fsPath, 120 * 1e3);
    } catch (s) {
      try {
        await this.fileService.del(r);
      } catch {}
      let n = !1;
      try {
        n = await this.fileService.exists(t);
      } catch {}
      if (n) this.logService.info("Rename failed because the file was downloaded by another source. So ignoring renaming.", e.identifier.id, t.path);else throw this.logService.info(`Rename failed because of ${Z(s)}. Deleted the file from downloaded location`, r.path), s;
    }
  }
  async doDownload(e, t, i, r) {
    let s = 1;
    for (;;) try {
      return await i(), s;
    } catch (n) {
      if (s++ > r) throw n;
      this.logService.warn(`Failed downloading ${t}. ${Z(n)}. Retry again...`, e.identifier.id);
    }
  }
  async validate(e, t) {
    try {
      await k1(e, t);
    } catch (i) {
      throw su(i);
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
        Xe(t) !== 1 && this.logService.error(t);
      }
      const e = await this.fileService.resolve(this.extensionsDownloadDir, {
        resolveMetadata: !0
      });
      if (e.children) {
        const t = [],
          i = [],
          r = [];
        for (const o of e.children) if (o.name.endsWith(es.SignatureArchiveExtension)) r.push(o.resource);else {
          const a = kt.parse(o.name);
          a && i.push([a, o]);
        }
        const s = Wg(i, ([o]) => o),
          n = [];
        for (const o of s) o.sort((a, c) => Yg(a[0].version, c[0].version)), t.push(...o.slice(1).map(a => a[1].resource)), n.push(o[0][1]);
        n.sort((o, a) => o.mtime - a.mtime), t.push(...n.slice(0, Math.max(0, n.length - this.cache)).map(o => o.resource)), t.push(...r), await tt.settled(t.map(o => (this.logService.trace("Deleting from cache", o.path), this.fileService.del(o))));
      }
    } catch (e) {
      this.logService.error(e);
    }
  }
  getName(e) {
    return kt.create(e).toString().toLowerCase();
  }
};
es.SignatureArchiveExtension = ".sigzip", es = C([E(0, vt), E(1, ze), E(2, qi), E(3, o1), E(4, Vt), E(5, Tt), E(6, se)], es), g();
import { fork as _6 } from "child_process";
var ou = class extends $ {
  constructor(e, t) {
    super(), this.userDataProfilesService = e, this.logService = t, this.processesLimiter = new As(5);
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
      await re.rm(this.getExtensionStoragePath(e));
    } catch (i) {
      this.logService.error("Error while removing extension storage path", e.identifier.id), this.logService.error(i);
    }
  }
  parseScript(e, t) {
    const i = `vscode:${t}`;
    if (e.location.scheme === ne.file && e.manifest && e.manifest.scripts && typeof e.manifest.scripts[i] == "string") {
      const r = e.manifest.scripts[i].split(" ");
      return r.length < 2 || r[0] !== "node" || !r[1] ? (this.logService.warn(e.identifier.id, e.manifest.version, `${i} should be a node script`), null) : {
        script: q(e.location.fsPath, r[1]),
        args: r.slice(2) || []
      };
    }
    return null;
  }
  runLifecycleHook(e, t, i, r, s) {
    return new Promise((n, o) => {
      const a = this.start(e, t, i, s);
      let c;
      const l = h => {
        c && (clearTimeout(c), c = null), h ? o(h) : n(void 0);
      };
      a.on("error", h => {
        l(_i(h) || "Unknown");
      }), a.on("exit", (h, d) => {
        l(h ? `post-${t} process exited with code ${h}` : void 0);
      }), r && (c = setTimeout(() => {
        c = null, a.kill(), o("timed out");
      }, 5e3));
    });
  }
  start(e, t, i, r) {
    const s = {
        silent: !0,
        execArgv: void 0
      },
      n = _6(e, [`--type=extension-post-${t}`, ...i], s);
    n.stdout.setEncoding("utf8"), n.stderr.setEncoding("utf8");
    const o = B.fromNodeEventEmitter(n.stdout, "data"),
      a = B.fromNodeEventEmitter(n.stderr, "data");
    this._register(o(h => this.logService.info(r.identifier.id, r.manifest.version, `post-${t}`, h))), this._register(a(h => this.logService.error(r.identifier.id, r.manifest.version, `post-${t}`, h)));
    const c = B.any(B.map(o, h => ({
      data: `%c${h}`,
      format: [""]
    }), this._store), B.map(a, h => ({
      data: `%c${h}`,
      format: ["color: red"]
    }), this._store));
    return B.debounce(c, (h, d) => h ? {
      data: h.data + d.data,
      format: [...h.format, ...d.format]
    } : {
      data: d.data,
      format: d.format
    }, 100, void 0, void 0, void 0, this._store)(h => {
      console.group(r.identifier.id), console.log(h.data, ...h.format), console.groupEnd();
    }), n;
  }
  getExtensionStoragePath(e) {
    return q(this.userDataProfilesService.defaultProfile.globalStorageHome.fsPath, e.identifier.id.toLowerCase());
  }
};
ou = C([E(0, Bt), E(1, se)], ou), g();
var y6 = class extends $ {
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
      await this.fileService.del(this.uriIdentityService.extUri.joinPath(e.cacheHome, Cg));
    } catch (t) {
      Xe(t) !== 1 && this.logService.error(t);
    }
  }
};
g();