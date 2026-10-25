var cs = class {
    constructor(e, t, i, r, s, n, o, a, l, c, h, f, d, p) {
      this.location = e, this.mtime = t, this.applicationExtensionslocation = i, this.applicationExtensionslocationMtime = r, this.profile = s, this.profileScanOptions = n, this.type = o, this.validate = a, this.productVersion = l, this.productDate = c, this.productCommit = h, this.devMode = f, this.language = d, this.translations = p;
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
      return Qc(e.location, t.location) && e.mtime === t.mtime && Qc(e.applicationExtensionslocation, t.applicationExtensionslocation) && e.applicationExtensionslocationMtime === t.applicationExtensionslocationMtime && e.profile === t.profile && Nt(e.profileScanOptions, t.profileScanOptions) && e.type === t.type && e.validate === t.validate && e.productVersion === t.productVersion && e.productDate === t.productDate && e.productCommit === t.productCommit && e.devMode === t.devMode && e.language === t.language && ka.equals(e.translations, t.translations);
    }
  },
  Rn = class extends Q {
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
        if (!r.isDirectory || e.type === 1 && nr(r.resource).indexOf(".") === 0) return null;
        const s = new cs(r.resource, e.mtime, e.applicationExtensionslocation, e.applicationExtensionslocationMtime, e.profile, e.profileScanOptions, e.type, e.validate, e.productVersion, e.productDate, e.productCommit, e.devMode, e.language, e.translations);
        return this.scanExtension(s);
      }));
      return Xi(i).sort((r, s) => r.location.path < s.location.path ? -1 : 1);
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
          const o = new cs(n.location, i.mtime, i.applicationExtensionslocation, i.applicationExtensionslocationMtime, i.profile, i.profileScanOptions, i.type, i.validate, i.productVersion, i.productDate, i.productCommit, i.devMode, i.language, i.translations);
          return this.scanExtension(o, n);
        }
        return null;
      }));
      return Xi(s);
    }
    async scanOneOrMultipleExtensions(e) {
      try {
        if (await this.fileService.exists(z(e.location, "package.json"))) {
          const t = await this.scanExtension(e);
          return t ? [t] : [];
        } else return await this.scanExtensions(e);
      } catch (t) {
        return this.logService.error(`Error scanning extensions at ${e.location.path}:`, q(t)), [];
      }
    }
    async scanExtension(e, t) {
      const i = [];
      let r = !0,
        s;
      try {
        s = await this.scanExtensionManifest(e.location);
      } catch (f) {
        if (t) {
          i.push([Ke.Error, q(f)]), r = !1;
          const [d, p] = t.identifier.id.split(".");
          s = {
            name: p,
            publisher: d,
            version: t.version,
            engines: {
              vscode: ""
            }
          };
        } else return e.type !== 0 && this.logService.error(f), null;
      }
      s.publisher || (s.publisher = dh);
      let n;
      t ? n = {
        ...t.metadata,
        size: s.__metadata?.size
      } : s.__metadata && (n = {
        installedTimestamp: s.__metadata.installedTimestamp,
        size: s.__metadata.size,
        targetPlatform: s.__metadata.targetPlatform
      }), delete s.__metadata;
      const o = gt(s.publisher, s.name),
        a = n?.id ? {
          id: o,
          uuid: n.id
        } : {
          id: o
        },
        l = n?.isSystem ? 0 : e.type,
        c = l === 0 || !!n?.isBuiltin;
      try {
        s = await this.translateManifest(e.location, s, cs.createNlsConfiguration(e));
      } catch (f) {
        this.logService.warn("Failed to translate manifest", q(f));
      }
      let h = {
        type: l,
        identifier: a,
        manifest: s,
        location: e.location,
        isBuiltin: c,
        targetPlatform: n?.targetPlatform ?? "undefined",
        publisherDisplayName: n?.publisherDisplayName,
        metadata: n,
        isValid: r,
        validations: i,
        preRelease: !!n?.preRelease
      };
      return e.validate && (h = this.validate(h, e)), s.enabledApiProposals && (!this.environmentService.isBuilt || this.extensionsEnabledWithApiProposalVersion.includes(o.toLowerCase())) && (s.originalEnabledApiProposals = s.enabledApiProposals, s.enabledApiProposals = ym([...s.enabledApiProposals])), h;
    }
    validate(e, t) {
      let i = e.isValid;
      const r = this.environmentService.isBuilt && this.extensionsEnabledWithApiProposalVersion.includes(e.identifier.id.toLowerCase()),
        s = Ym(t.productVersion, t.productDate, t.location, e.manifest, e.isBuiltin, r);
      for (const [n, o] of s) n === Ke.Error && (i = !1, this.logService.error(this.formatMessage(t.location, o)));
      return e.isValid = i, e.validations = [...e.validations, ...s], e;
    }
    async scanExtensionManifest(e) {
      const t = z(e, "package.json");
      let i;
      try {
        i = (await this.fileService.readFile(t)).value.toString();
      } catch (s) {
        throw Ge(s) !== 1 && this.logService.error(this.formatMessage(e, m(1977, null, t.path, s.message))), s;
      }
      let r;
      try {
        r = JSON.parse(i);
      } catch (s) {
        const n = [];
        Wr(i, n);
        for (const o of n) this.logService.error(this.formatMessage(e, m(1978, null, t.path, o.offset, o.length, Aa(o.error))));
        throw s;
      }
      if ($r(r) !== "object") {
        const s = this.formatMessage(e, m(1979, null, t.path));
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
          this.logService.error(this.formatMessage(e, m(1980, null, r.default?.path, Aa(a.error))));
        }), t;
        if ($r(r) !== "object") return this.logService.error(this.formatMessage(e, m(1981, null, r.default?.path))), t;
        const o = r.values || Object.create(null);
        return Wv(this.logService, t, o, n);
      } catch {}
      return t;
    }
    async getLocalizedMessages(e, t, i) {
      const r = z(e, "package.nls.json"),
        s = (l, c) => {
          c.forEach(h => {
            this.logService.error(this.formatMessage(e, m(1982, null, l?.path, Aa(h.error))));
          });
        },
        n = l => {
          this.logService.error(this.formatMessage(e, m(1983, null, l?.path)));
        },
        o = `${t.publisher}.${t.name}`,
        a = i.translations[o];
      if (a) try {
        const l = k.file(a),
          c = (await this.fileService.readFile(l)).value.toString(),
          h = [],
          f = Wr(c, h);
        return h.length > 0 ? (s(l, h), {
          values: void 0,
          default: r
        }) : $r(f) !== "object" ? (n(l), {
          values: void 0,
          default: r
        }) : {
          values: f.contents ? f.contents.package : void 0,
          default: r
        };
      } catch {
        return {
          values: void 0,
          default: r
        };
      } else {
        if (!(await this.fileService.exists(r))) return;
        let c;
        try {
          c = await this.findMessageBundles(e, i);
        } catch {
          return;
        }
        if (!c.localized) return {
          values: void 0,
          default: c.original
        };
        try {
          const h = (await this.fileService.readFile(c.localized)).value.toString(),
            f = [],
            d = Wr(h, f);
          return f.length > 0 ? (s(c.localized, f), {
            values: void 0,
            default: c.original
          }) : $r(d) !== "object" ? (n(c.localized), {
            values: void 0,
            default: c.original
          }) : {
            values: d,
            default: c.original
          };
        } catch {
          return {
            values: void 0,
            default: c.original
          };
        }
      }
    }
    async resolveOriginalMessageBundle(e, t) {
      if (e) try {
        const i = (await this.fileService.readFile(e)).value.toString();
        return Wr(i, t);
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
            const l = n.lastIndexOf("-");
            l === -1 ? i({
              localized: z(e, "package.nls.json"),
              original: null
            }) : (n = n.substring(0, l), s(n));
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
Rn = N([x(0, _i), x(1, je), x(2, ke), x(3, ot), x(4, ti), x(5, pe)], Rn);
var An = class extends Rn {
  constructor(e, t, i, r, s, n, o, a) {
    super(i, r, s, n, o, a), this.currentProfile = e, this.userDataProfilesService = t, this.cacheValidatorThrottler = this._register(new Ti(3e3)), this._onDidChangeCache = this._register(new M()), this.onDidChangeCache = this._onDidChangeCache.event;
  }
  async scanExtensions(e) {
    const t = this.getCacheFile(e),
      i = await this.readExtensionCache(t);
    if (this.input = e, i && i.input && cs.equals(i.input, this.input)) return this.logService.debug("Using cached extensions scan result", e.type === 0 ? "system" : "user", e.location.toString()), this.cacheValidatorThrottler.trigger(() => this.validateCache()), i.result.map(s => (s.location = k.revive(s.location), s));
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
        input: vr(i.input)
      };
    } catch (t) {
      this.logService.debug("Error while reading the extension cache file:", e.path, q(t));
    }
    return null;
  }
  async writeExtensionCache(e, t) {
    try {
      await this.fileService.writeFile(e, $.fromString(JSON.stringify(t)));
    } catch (i) {
      this.logService.debug("Error while writing the extension cache file:", e.path, q(i));
    }
  }
  async validateCache() {
    if (!this.input) return;
    const e = this.getCacheFile(this.input),
      t = await this.readExtensionCache(e);
    if (!t) return;
    const i = t.result,
      r = JSON.parse(JSON.stringify(await super.scanExtensions(this.input)));
    if (!Nt(r, i)) try {
      this.logService.info("Invalidating Cache", i, r), await this.fileService.del(e), this._onDidChangeCache.fire();
    } catch (s) {
      this.logService.error(s);
    }
  }
  getCacheFile(e) {
    const t = this.getProfile(e);
    return this.uriIdentityService.extUri.joinPath(t.cacheHome, e.type === 0 ? dm : fh);
  }
  getProfile(e) {
    return e.type === 0 ? this.userDataProfilesService.defaultProfile : e.profile ? this.uriIdentityService.extUri.isEqual(e.location, this.currentProfile.extensionsResource) ? this.currentProfile : this.userDataProfilesService.profiles.find(t => this.uriIdentityService.extUri.isEqual(e.location, t.extensionsResource)) ?? this.currentProfile : this.userDataProfilesService.defaultProfile;
  }
};
An = N([x(1, Dt), x(2, _i), x(3, je), x(4, ke), x(5, ot), x(6, ti), x(7, pe)], An);
var qv = class extends Da {
  constructor(e, t, i, r, s, n, o, a, l, c, h, f) {
    super(e, t, z(i, ".cursor-dev", "extensions", "control.json"), r, s, n, o, a, l, c, h, f), this.translationsPromise = (async () => {
      if (Ec) try {
        const d = await this.fileService.readFile(k.file(Ec));
        return JSON.parse(d.value.toString());
      } catch {}
      return Object.create(null);
    })();
  }
  getTranslations(e) {
    return this.translationsPromise;
  }
};
b();
import * as zv from "crypto";
import * as Wh from "fs";
b();
import * as me from "fs";
import { tmpdir as Gv } from "os";
import { promisify as us } from "util";
b();
var Kv = new Rs(1e4);
function La(e) {
  return Hv(e, "NFC", Kv);
}
var M5 = new Rs(1e4),
  jv = /[^\u0000-\u0080]/;
function Hv(e, t, i) {
  if (!e) return e;
  const r = i.get(e);
  if (r) return r;
  let s;
  return jv.test(e) ? s = e.normalize(t) : s = e, i.set(e, s), s;
}
var $h = (e => (e[e.UNLINK = 0] = "UNLINK", e[e.MOVE = 1] = "MOVE", e))($h || {});
async function Bh(e, t = 0, i) {
  if (tp(e)) throw new Error("rimraf - will refuse to recursively delete root");
  return t === 0 ? Ta(e) : Xv(e, i);
}
async function Xv(e, t = np(Gv())) {
  try {
    try {
      await me.promises.rename(e, t);
    } catch (i) {
      return i.code === "ENOENT" ? void 0 : Ta(e);
    }
    Ta(t).catch(i => {});
  } catch (i) {
    if (i.code !== "ENOENT") throw i;
  }
}
async function Ta(e) {
  return me.promises.rm(e, {
    recursive: !0,
    force: !0,
    maxRetries: 3
  });
}
async function kn(e, t) {
  return Jv(await (t ? Qv(e) : me.promises.readdir(e)));
}
async function Qv(e) {
  try {
    return await me.promises.readdir(e, {
      withFileTypes: !0
    });
  } catch (r) {
    console.warn("[node.js fs] readdir with filetypes failed with error: ", r);
  }
  const t = [],
    i = await kn(e);
  for (const r of i) {
    let s = !1,
      n = !1,
      o = !1;
    try {
      const a = await me.promises.lstat(H(e, r));
      s = a.isFile(), n = a.isDirectory(), o = a.isSymbolicLink();
    } catch (a) {
      console.warn("[node.js fs] unexpected error from lstat after readdir: ", a);
    }
    t.push({
      name: r,
      isFile: () => s,
      isDirectory: () => n,
      isSymbolicLink: () => o
    });
  }
  return t;
}
function Jv(e) {
  return e.map(t => typeof t == "string" ? Tt ? La(t) : t : (t.name = Tt ? La(t.name) : t.name, t));
}
async function Yv(e) {
  const t = await kn(e),
    i = [];
  for (const r of t) (await mt.existsDirectory(H(e, r))) && i.push(r);
  return i;
}
var mt;
(e => {
  async function t(s) {
    let n;
    try {
      if (n = await me.promises.lstat(s), !n.isSymbolicLink()) return {
        stat: n
      };
    } catch {}
    try {
      return {
        stat: await me.promises.stat(s),
        symbolicLink: n?.isSymbolicLink() ? {
          dangling: !1
        } : void 0
      };
    } catch (o) {
      if (o.code === "ENOENT" && n) return {
        stat: n,
        symbolicLink: {
          dangling: !0
        }
      };
      if (Re && o.code === "EACCES") try {
        return {
          stat: await me.promises.stat(await me.promises.readlink(s)),
          symbolicLink: {
            dangling: !1
          }
        };
      } catch (a) {
        if (a.code === "ENOENT" && n) return {
          stat: n,
          symbolicLink: {
            dangling: !0
          }
        };
        throw a;
      }
      throw o;
    }
  }
  e.stat = t;
  async function i(s) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(s);
      return n.isFile() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsFile = i;
  async function r(s) {
    try {
      const {
        stat: n,
        symbolicLink: o
      } = await e.stat(s);
      return n.isDirectory() && o?.dangling !== !0;
    } catch {}
    return !1;
  }
  e.existsDirectory = r;
})(mt || (mt = {}));
var Zv = new nu();
function e4(e, t, i) {
  return Zv.queueFor(k.file(e), () => {
    const r = r4(i);
    return new Promise((s, n) => i4(e, t, r, o => o ? n(o) : s()));
  }, vo);
}
var qh = !0;
function t4(e) {
  qh = e;
}
function i4(e, t, i, r) {
  if (!qh) return me.writeFile(e, t, {
    mode: i.mode,
    flag: i.flag
  }, r);
  me.open(e, i.flag, i.mode, (s, n) => {
    if (s) return r(s);
    me.writeFile(n, t, o => {
      if (o) return me.close(n, () => r(o));
      me.fdatasync(n, a => (a && (console.warn("[node.js fs] fdatasync is now disabled for this session because it failed: ", a), t4(!1)), me.close(n, l => r(l))));
    });
  });
}
function r4(e) {
  return e ? {
    mode: typeof e.mode == "number" ? e.mode : 438,
    flag: typeof e.flag == "string" ? e.flag : "w"
  } : {
    mode: 438,
    flag: "w"
  };
}
async function s4(e, t, i = 6e4) {
  if (e !== t) try {
    Re && typeof i == "number" ? await zh(e, t, Date.now(), i) : await me.promises.rename(e, t);
  } catch (r) {
    if (e.toLowerCase() !== t.toLowerCase() && r.code === "EXDEV" || e.endsWith(".")) await Gh(e, t, {
      preserveSymlinks: !1
    }), await Bh(e, 1);else throw r;
  }
}
async function zh(e, t, i, r, s = 0) {
  try {
    return await me.promises.rename(e, t);
  } catch (n) {
    if (n.code !== "EACCES" && n.code !== "EPERM" && n.code !== "EBUSY") throw n;
    if (Date.now() - i >= r) throw console.error(`[node.js fs] rename failed after ${s} retries with error: ${n}`), n;
    if (s === 0) {
      let o = !1;
      try {
        const {
          stat: a
        } = await mt.stat(t);
        a.isFile() || (o = !0);
      } catch {}
      if (o) throw n;
    }
    return await Nr(Math.min(100, s * 10)), zh(e, t, i, r, s + 1);
  }
}
async function Gh(e, t, i) {
  return jh(e, t, {
    root: {
      source: e,
      target: t
    },
    options: i,
    handledSourcePaths: new Set()
  });
}
var Kh = 511;
async function jh(e, t, i) {
  if (i.handledSourcePaths.has(e)) return;
  i.handledSourcePaths.add(e);
  const {
    stat: r,
    symbolicLink: s
  } = await mt.stat(e);
  if (s) {
    if (i.options.preserveSymlinks) try {
      return await a4(e, t, i);
    } catch {}
    if (s.dangling) return;
  }
  return r.isDirectory() ? n4(e, t, r.mode & Kh, i) : o4(e, t, r.mode & Kh);
}
async function n4(e, t, i, r) {
  await me.promises.mkdir(t, {
    recursive: !0,
    mode: i
  });
  const s = await kn(e);
  for (const n of s) await jh(H(e, n), H(t, n), r);
}
async function o4(e, t, i) {
  await me.promises.copyFile(e, t), await me.promises.chmod(t, i);
}
async function a4(e, t, i) {
  let r = await me.promises.readlink(e);
  Ht(r, i.root.source, !tt) && (r = H(i.root.target, r.substr(i.root.source.length + 1))), await me.promises.symlink(r, t);
}
var de = new class {
  get read() {
    return (e, t, i, r, s) => new Promise((n, o) => {
      me.read(e, t, i, r, s, (a, l, c) => a ? o(a) : n({
        bytesRead: l,
        buffer: c
      }));
    });
  }
  get write() {
    return (e, t, i, r, s) => new Promise((n, o) => {
      me.write(e, t, i, r, s, (a, l, c) => a ? o(a) : n({
        bytesWritten: l,
        buffer: c
      }));
    });
  }
  get fdatasync() {
    return us(me.fdatasync);
  }
  get open() {
    return us(me.open);
  }
  get close() {
    return us(me.close);
  }
  get realpath() {
    return us(me.realpath);
  }
  get ftruncate() {
    return us(me.ftruncate);
  }
  async exists(e) {
    try {
      return await me.promises.access(e), !0;
    } catch {
      return !1;
    }
  }
  get readdir() {
    return kn;
  }
  get readDirsInDir() {
    return Yv;
  }
  get writeFile() {
    return e4;
  }
  get rm() {
    return Bh;
  }
  get rename() {
    return s4;
  }
  get copy() {
    return Gh;
  }
}();
b();
import { createWriteStream as Hh, promises as Xh } from "fs";
var Qh = "end of central directory record signature not found",
  l4 = new RegExp(Qh),
  Dn = class extends Error {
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
function c4(e) {
  const t = e.externalFileAttributes >> 16 || 33188;
  return [448, 56, 7].map(i => t & i).reduce((i, r) => i + r, t & 61440);
}
function Jh(e) {
  if (e instanceof Dn) return e;
  let t;
  return l4.test(e.message) && (t = "CorruptZip"), new Dn(t, e);
}
function u4(e, t, i, r, s, n) {
  const o = ui(t),
    a = H(r, o);
  if (!a.startsWith(r)) return Promise.reject(new Error(m(143, null, t)));
  const l = H(r, t);
  let c;
  return n.onCancellationRequested(() => {
    c?.destroy();
  }), Promise.resolve(Xh.mkdir(a, {
    recursive: !0
  })).then(() => new Promise((h, f) => {
    if (!n.isCancellationRequested) try {
      c = Hh(l, {
        mode: i
      }), c.once("close", () => h()), c.once("error", f), e.once("error", f), e.pipe(c);
    } catch (d) {
      f(d);
    }
  }));
}
function h4(e, t, i, r) {
  let s = Qt(() => Promise.resolve()),
    n = 0;
  const o = r.onCancellationRequested(() => {
    s.cancel(), e.close();
  });
  return new Promise((a, l) => {
    const c = new Hp(),
      h = f => {
        f.isCancellationRequested || (n++, e.readEntry());
      };
    e.once("error", l), e.once("close", () => s.then(() => {
      r.isCancellationRequested || e.entryCount === n ? a() : l(new Dn("Incomplete", new Error(m(144, null, n, e.entryCount))));
    }, l)), e.readEntry(), e.on("entry", f => {
      if (r.isCancellationRequested) return;
      if (!i.sourcePathRegex.test(f.fileName)) {
        h(r);
        return;
      }
      const d = f.fileName.replace(i.sourcePathRegex, "");
      if (/\/$/.test(d)) {
        const y = H(t, d);
        s = Qt(E => Xh.mkdir(y, {
          recursive: !0
        }).then(() => h(E)).then(void 0, l));
        return;
      }
      const p = Zh(e, f),
        v = c4(f);
      s = Qt(y => c.queue(() => p.then(E => u4(E, d, v, t, i, y).then(() => h(y)))).then(null, l));
    });
  }).finally(() => o.dispose());
}
async function Yh(e, t = !1) {
  const {
    open: i
  } = await import("yauzl");
  return new Promise((r, s) => {
    i(e, t ? {
      lazyEntries: !0
    } : void 0, (n, o) => {
      n ? s(Jh(n)) : r(Yl(o));
    });
  });
}
function Zh(e, t) {
  return new Promise((i, r) => {
    e.openReadStream(t, (s, n) => {
      s ? r(Jh(s)) : i(Yl(n));
    });
  });
}
async function f4(e, t) {
  const {
    ZipFile: i
  } = await import("yazl");
  return new Promise((r, s) => {
    const n = new i();
    t.forEach(a => {
      a.contents ? n.addBuffer(typeof a.contents == "string" ? Buffer.from(a.contents, "utf8") : a.contents, a.path) : a.localPath && n.addFile(a.localPath, a.path);
    }), n.end();
    const o = Hh(e);
    n.outputStream.pipe(o), n.outputStream.once("error", s), o.once("error", s), o.once("finish", () => r(e));
  });
}
function d4(e, t, i = {}, r) {
  const s = new RegExp(i.sourcePath ? `^${i.sourcePath}` : "");
  let n = Yh(e, !0);
  return i.overwrite && (n = n.then(o => de.rm(t).then(() => o))), n.then(o => h4(o, t, {
    sourcePathRegex: s
  }, r));
}
function p4(e, t) {
  return Yh(e).then(i => new Promise((r, s) => {
    i.on("entry", n => {
      n.fileName === t && Zh(i, n).then(o => r(o), o => s(o));
    }), i.once("close", () => s(new Error(m(145, null, t))));
  }));
}
function ef(e, t) {
  return p4(e, t).then(i => new Promise((r, s) => {
    const n = [];
    i.once("error", s), i.on("data", o => n.push(o)), i.on("end", () => r(Buffer.concat(n)));
  }));
}
b(), b(), b(), b(), b();
var W5 = new Uint32Array(10),
  $5 = new Uint8Array([114, 82, 115, 101, 69, 102, 97, 113, 81, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103]),
  B5 = new Uint16Array([107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]),
  q5 = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 29809, 116, 84, 100, 119, 99, 122, 120, 118, 103]),
  z5 = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 69, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 81, 29809, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103, 107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]);
function tf(...e) {
  return function (t, i) {
    for (let r = 0, s = e.length; r < s; r++) {
      const n = e[r](t, i);
      if (n) return n;
    }
    return null;
  };
}
var G5 = sf.bind(void 0, !1),
  rf = sf.bind(void 0, !0);
function sf(e, t, i) {
  if (!i || i.length < t.length) return null;
  let r;
  return e ? r = Lc(i, t) : r = i.indexOf(t) === 0, r ? t.length > 0 ? [{
    start: 0,
    end: t.length
  }] : [] : null;
}
function g4(e, t) {
  const i = t.toLowerCase().indexOf(e.toLowerCase());
  return i === -1 ? null : [{
    start: i,
    end: i + e.length
  }];
}
function m4(e, t) {
  return Ca(e.toLowerCase(), t.toLowerCase(), 0, 0);
}
function Ca(e, t, i, r) {
  if (i === e.length) return [];
  if (r === t.length) return null;
  if (e[i] === t[r]) {
    let s = null;
    return (s = Ca(e, t, i + 1, r + 1)) ? of({
      start: r,
      end: r + 1
    }, s) : null;
  }
  return Ca(e, t, i, r + 1);
}
function Oa(e) {
  return 97 <= e && e <= 122;
}
function Ln(e) {
  return 65 <= e && e <= 90;
}
function Ua(e) {
  return 48 <= e && e <= 57;
}
function v4(e) {
  return e === 32 || e === 9 || e === 10 || e === 13;
}
var y4 = new Set();
"()[]{}<>`'\"-/;:,.?!".split("").forEach(e => y4.add(e.charCodeAt(0)));
function nf(e) {
  return Oa(e) || Ln(e) || Ua(e);
}
function of(e, t) {
  return t.length === 0 ? t = [e] : e.end === t[0].start ? t[0].start = e.start : t.unshift(e), t;
}
function af(e, t) {
  for (let i = t; i < e.length; i++) {
    const r = e.charCodeAt(i);
    if (Ln(r) || Ua(r) || i > 0 && !nf(e.charCodeAt(i - 1))) return i;
  }
  return e.length;
}
function Na(e, t, i, r) {
  if (i === e.length) return [];
  if (r === t.length) return null;
  if (e[i] !== t[r].toLowerCase()) return null;
  {
    let s = null,
      n = r + 1;
    for (s = Na(e, t, i + 1, r + 1); !s && (n = af(t, n)) < t.length;) s = Na(e, t, i + 1, n), n++;
    return s === null ? null : of({
      start: r,
      end: r + 1
    }, s);
  }
}
function w4(e) {
  let t = 0,
    i = 0,
    r = 0,
    s = 0,
    n = 0;
  for (let h = 0; h < e.length; h++) n = e.charCodeAt(h), Ln(n) && t++, Oa(n) && i++, nf(n) && r++, Ua(n) && s++;
  const o = t / e.length,
    a = i / e.length,
    l = r / e.length,
    c = s / e.length;
  return {
    upperPercent: o,
    lowerPercent: a,
    alphaPercent: l,
    numericPercent: c
  };
}
function _4(e) {
  const {
    upperPercent: t,
    lowerPercent: i
  } = e;
  return i === 0 && t > .6;
}
function E4(e) {
  const {
    upperPercent: t,
    lowerPercent: i,
    alphaPercent: r,
    numericPercent: s
  } = e;
  return i > .2 && t < .8 && r > .6 && s < .2;
}
function S4(e) {
  let t = 0,
    i = 0,
    r = 0,
    s = 0;
  for (let n = 0; n < e.length; n++) r = e.charCodeAt(n), Ln(r) && t++, Oa(r) && i++, v4(r) && s++;
  return (t === 0 || i === 0) && s === 0 ? e.length <= 30 : t <= 5;
}
function lf(e, t) {
  if (!t || (t = t.trim(), t.length === 0) || !S4(e)) return null;
  t.length > 60 && (t = t.substring(0, 60));
  const i = w4(t);
  if (!E4(i)) {
    if (!_4(i)) return null;
    t = t.toLowerCase();
  }
  let r = null,
    s = 0;
  for (e = e.toLowerCase(); s < t.length && (r = Na(e, t, 0, s)) === null;) s = af(t, s + 1);
  return r;
}
var K5 = tf(rf, lf, g4),
  j5 = tf(rf, lf, m4),
  H5 = new Rs(1e4),
  Tn = 128;
function Fa() {
  const e = [],
    t = [];
  for (let i = 0; i <= Tn; i++) t[i] = 0;
  for (let i = 0; i <= Tn; i++) e.push(t.slice(0));
  return e;
}
function cf(e) {
  const t = [];
  for (let i = 0; i <= e; i++) t[i] = 0;
  return t;
}
var X5 = cf(2 * Tn),
  Q5 = cf(2 * Tn),
  J5 = Fa(),
  Y5 = Fa(),
  Z5 = Fa(),
  uf;
(e => {
  e.Default = [-100, 0];
  function t(i) {
    return !i || i.length === 2 && i[0] === -100 && i[1] === 0;
  }
  e.isDefault = t;
})(uf || (uf = {}));
var b4 = class {
  constructor(e, t) {
    this.firstMatchCanBeWeak = e, this.boostFullMatch = t;
  }
};
b4.default = {
  boostFullMatch: !0,
  firstMatchCanBeWeak: !1
}, b(), b(), b();
var hf = Object.create(null);
function u(e, t) {
  if (Te(t)) {
    const i = hf[t];
    if (i === void 0) throw new Error(`${e} references an unknown codicon: ${t}`);
    t = i;
  }
  return hf[e] = t, {
    id: e
  };
}
b();