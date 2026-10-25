(e => {
  e.iconNameSegment = "[A-Za-z0-9]+", e.iconNameExpression = "[A-Za-z0-9-]+", e.iconModifierExpression = "~[A-Za-z]+", e.iconNameCharacter = "[A-Za-z0-9~-]";
  const t = new RegExp(`^(${e.iconNameExpression})(${e.iconModifierExpression})?$`);
  function i(d) {
    if (!d) return i(yr.error);
    const p = t.exec(d.id);
    if (!p) return i(yr.error);
    const [, v, y] = p,
      E = ["codicon", "codicon-" + v];
    return y && E.push("codicon-modifier-" + y.substring(1)), E;
  }
  e.asClassNameArray = i;
  function r(d) {
    if (!d) return r(yr.error);
    const p = t.exec(d.id);
    if (!p) return r(yr.error);
    const [, v, y] = p;
    let E = `codicon codicon-${v}`;
    return y && (E += ` codicon-modifier-${y.substring(1)}`), E;
  }
  e.asClassName = r;
  function s(d) {
    if (!d) return s(yr.error);
    const p = t.exec(d.id);
    if (!p) return s(yr.error);
    const [, v, y] = p;
    let E = `.codicon.codicon-${v}`;
    return y && (E += `.codicon-modifier-${y.substring(1)}`), E;
  }
  e.asCSSSelector = s;
  function n(d) {
    return d && typeof d == "object" && typeof d.id == "string" && (typeof d.color > "u" || Ma.isThemeColor(d.color));
  }
  e.isThemeIcon = n;
  const o = new RegExp(`^\\$\\((${e.iconNameExpression}(?:${e.iconModifierExpression})?)\\)$`);
  function a(d) {
    const p = o.exec(d);
    if (!p) return;
    const [, v] = p;
    return {
      id: v
    };
  }
  e.fromString = a;
  function l(d) {
    return {
      id: d
    };
  }
  e.fromId = l;
  function c(d, p) {
    let v = d.id;
    const y = v.lastIndexOf("~");
    return y !== -1 && (v = v.substring(0, y)), p && (v = `${v}~${p}`), {
      id: v
    };
  }
  e.modify = c;
  function h(d) {
    const p = d.id.lastIndexOf("~");
    if (p !== -1) return d.id.substring(p + 1);
  }
  e.getModifier = h;
  function f(d, p) {
    return d.id === p.id && d.color?.id === p.color?.id;
  }
  e.isEqual = f;
})(hs || (hs = {}));
var Va = new RegExp(`\\$\\(${hs.iconNameExpression}(?:${hs.iconModifierExpression})?\\)`, "g"),
  P4 = new RegExp(`(\\\\)?${Va.source}`, "g");
function R4(e) {
  return e.replace(P4, (t, i) => i ? t : `\\${t}`);
}
var e6 = new RegExp(`\\\\${Va.source}`, "g"),
  t6 = new RegExp(`(\\s)?(\\\\)?${Va.source}(\\s)?`, "g"),
  i6 = new RegExp(`\\$\\(${hs.iconNameCharacter}+\\)`, "g"),
  $i = class dd {
    static lift(t) {
      const i = new dd(t.value, t);
      return i.uris = t.uris, i.baseUri = t.baseUri ? k.revive(t.baseUri) : void 0, i;
    }
    constructor(t = "", i = !1) {
      if (this.value = t, typeof this.value != "string") throw Ld("value");
      typeof i == "boolean" ? (this.isTrusted = i, this.supportThemeIcons = !1, this.supportHtml = !1) : (this.isTrusted = i.isTrusted ?? void 0, this.supportThemeIcons = i.supportThemeIcons ?? !1, this.supportHtml = i.supportHtml ?? !1);
    }
    appendText(t, i = 0) {
      return this.value += A4(this.supportThemeIcons ? R4(t) : t).replace(/([ \t]+)/g, (r, s) => "&nbsp;".repeat(s.length)).replace(/\>/gm, "\\>").replace(/\n/g, i === 1 ? `\\
` : `

`), this;
    }
    appendMarkdown(t) {
      return this.value += t, this;
    }
    appendCodeblock(t, i) {
      return this.value += `
${k4(i, t)}
`, this;
    }
    appendLink(t, i, r) {
      return this.value += "[", this.value += this._escape(i, "]"), this.value += "](", this.value += this._escape(String(t), ")"), r && (this.value += ` "${this._escape(this._escape(r, '"'), ")")}"`), this.value += ")", this;
    }
    _escape(t, i) {
      const r = new RegExp(er(i), "g");
      return t.replace(r, (s, n) => t.charAt(n - 1) !== "\\" ? `\\${s}` : s);
    }
  };
function A4(e) {
  return e.replace(/[\\`*_{}[\]()#+\-!~]/g, "\\$&");
}
function k4(e, t) {
  const i = e.match(/^`+/gm)?.reduce((s, n) => s.length > n.length ? s : n).length ?? 0,
    r = i >= 3 ? i + 1 : 3;
  return [`${"`".repeat(r)}${t}`, e, `${"`".repeat(r)}`].join(`
`);
}
var Wa = class extends Q {
  constructor(e, t) {
    super(), this.productService = e, this.allowedExtensionsService = t;
  }
  async canInstall(e) {
    const t = this.allowedExtensionsService.isAllowed({
      id: e.identifier.id,
      publisherDisplayName: e.publisherDisplayName
    });
    if (t !== !0) return new $i(m(1921, null, t.value));
    if (!(await this.isExtensionPlatformCompatible(e))) {
      const i = zt ? "https://aka.ms/vscode-web-extensions-guide" : "https://aka.ms/vscode-platform-specific-extensions";
      return new $i(`${m(1922, null, e.displayName ?? e.identifier.id, this.productService.nameLong, ch(await this.getTargetPlatform()))} [${m(1923, null)}](${i})`);
    }
    return !0;
  }
  async isExtensionPlatformCompatible(e) {
    const t = await this.getTargetPlatform();
    return e.allTargetPlatforms.some(i => la(i, e.allTargetPlatforms, t));
  }
  createImportInstallOptions(e) {
    return {
      ...e,
      context: {
        ...e?.context,
        [nm]: !0
      }
    };
  }
};
Wa = N([x(0, ot), x(1, Vi)], Wa);
var $a = class extends Wa {
  constructor(e, t, i, r, s, n, o) {
    super(s, n), this.galleryService = e, this.telemetryService = t, this.uriIdentityService = i, this.logService = r, this.userDataProfilesService = o, this.lastReportTimestamp = 0, this.installingExtensions = new Map(), this.uninstallingExtensions = new Map(), this.disposeCancellationTokenSource = new Pi(), this._onInstallExtension = this._register(new M()), this._onDidInstallExtensions = this._register(new M()), this._onUninstallExtension = this._register(new M()), this._onDidUninstallExtension = this._register(new M()), this._onDidUpdateExtensionMetadata = this._register(new M()), this.participants = [], this._register(Ee(() => {
      this.disposeCancellationTokenSource.cancel(), this.installingExtensions.forEach(({
        task: l
      }) => l.cancel()), this.uninstallingExtensions.forEach(l => l.cancel()), this.installingExtensions.clear(), this.uninstallingExtensions.clear();
    }));
    const a = async () => {
      const c = (await this.getInstalled()).some(h => h.identifier.id.toLowerCase() === "ms-python.vscode-pylance");
      this.galleryService.setIsPylanceInstalled(c);
    };
    setImmediate(() => {
      a().catch(l => this.logService.error("Error while checking installed extensions", l.stack ?? l.message));
    });
  }
  get onInstallExtension() {
    return this._onInstallExtension.event;
  }
  get onDidInstallExtensions() {
    return this._onDidInstallExtensions.event;
  }
  get onUninstallExtension() {
    return this._onUninstallExtension.event;
  }
  get onDidUninstallExtension() {
    return this._onDidUninstallExtension.event;
  }
  get onDidUpdateExtensionMetadata() {
    return this._onDidUpdateExtensionMetadata.event;
  }
  async installFromGallery(e, t = {}) {
    try {
      const r = (await this.installGalleryExtensions([{
        extension: e,
        options: t
      }])).find(({
        identifier: s
      }) => X(s, e.identifier));
      if (r?.local) return r?.local;
      throw r?.error ? r.error : r ? new _e(`Install of extension ${e.identifier.id} finished without producing a local extension or error`, "Internal") : new _e(`Install of extension ${e.identifier.id} returned no result (another install may have been in progress and its outcome was not recorded)`, "Internal");
    } catch (i) {
      throw be(i);
    }
  }
  async installGalleryExtensions(e) {
    if (!this.galleryService.isEnabled()) throw new _e(m(1924, null), "NotAllowed");
    const t = [],
      i = [];
    return await Promise.allSettled(e.map(async ({
      extension: r,
      options: s
    }) => {
      try {
        const n = await this.checkAndGetCompatibleVersion(r, !!s?.installGivenVersion, !!s?.installPreReleaseVersion, s.productVersion ?? {
          version: this.productService.version,
          date: this.productService.date,
          vscodeVersion: this.productService.vscodeVersion
        });
        i.push({
          ...n,
          options: s
        });
      } catch (n) {
        t.push({
          identifier: r.identifier,
          operation: 2,
          source: r,
          error: n,
          profileLocation: s.profileLocation ?? this.getCurrentExtensionsManifestLocation()
        });
      }
    })), i.length && t.push(...(await this.installExtensions(i))), t;
  }
  async uninstall(e, t) {
    return this.logService.trace("ExtensionManagementService#uninstall", e.identifier.id), this.uninstallExtensions([{
      extension: e,
      options: t
    }]);
  }
  async toggleAppliationScope(e, t) {
    if (ph(e.manifest) || e.isBuiltin) return e;
    if (e.isApplicationScoped) {
      let i = await this.updateMetadata(e, {
        isApplicationScoped: !1
      }, this.userDataProfilesService.defaultProfile.extensionsResource);
      this.uriIdentityService.extUri.isEqual(t, this.userDataProfilesService.defaultProfile.extensionsResource) || (i = await this.copyExtension(e, this.userDataProfilesService.defaultProfile.extensionsResource, t));
      for (const r of this.userDataProfilesService.profiles) {
        const s = (await this.getInstalled(1, r.extensionsResource)).find(n => X(n.identifier, e.identifier));
        s ? this._onDidUpdateExtensionMetadata.fire({
          local: s,
          profileLocation: r.extensionsResource
        }) : this._onDidUninstallExtension.fire({
          identifier: e.identifier,
          profileLocation: r.extensionsResource
        });
      }
      return i;
    } else {
      const i = this.uriIdentityService.extUri.isEqual(t, this.userDataProfilesService.defaultProfile.extensionsResource) ? await this.updateMetadata(e, {
        isApplicationScoped: !0
      }, this.userDataProfilesService.defaultProfile.extensionsResource) : await this.copyExtension(e, t, this.userDataProfilesService.defaultProfile.extensionsResource, {
        isApplicationScoped: !0
      });
      return this._onDidInstallExtensions.fire([{
        identifier: i.identifier,
        operation: 2,
        local: i,
        profileLocation: this.userDataProfilesService.defaultProfile.extensionsResource,
        applicationScoped: !0
      }]), i;
    }
  }
  getExtensionsControlManifest() {
    const e = new Date().getTime();
    return (!this.extensionsControlManifest || e - this.lastReportTimestamp > 1e3 * 60 * 5) && (this.extensionsControlManifest = this.updateControlCache(), this.lastReportTimestamp = e), this.extensionsControlManifest;
  }
  registerParticipant(e) {
    this.participants.push(e);
  }
  async resetPinnedStateForAllUserExtensions(e) {
    try {
      await this.joinAllSettled(this.userDataProfilesService.profiles.map(async t => {
        const i = await this.getInstalled(1, t.extensionsResource);
        await this.joinAllSettled(i.map(async r => {
          r.pinned !== e && (await this.updateMetadata(r, {
            pinned: e
          }, t.extensionsResource));
        }));
      }));
    } catch (t) {
      throw this.logService.error("Error while resetting pinned state for all user extensions", q(t)), t;
    }
  }
  async installExtensions(e) {
    const t = new Map(),
      i = new Map(),
      r = [],
      s = [],
      n = [],
      o = (c, h) => `${pt.create(c).toString()}-${h.toString()}`,
      a = (c, h, f, d) => {
        if (!k.isUri(h)) {
          if (i.has(`${h.identifier.id.toLowerCase()}-${f.profileLocation.toString()}`)) return;
          const y = this.installingExtensions.get(o(h, f.profileLocation));
          if (y) {
            if (d && this.canWaitForTask(d, y.task)) {
              const E = y.task.identifier;
              this.logService.info("Waiting for already requested installing extension", E.id, d.identifier.id, f.profileLocation.toString()), y.waitingTasks.push(d), r.push(ne.toPromise(ne.filter(this.onDidInstallExtensions, w => w.some(I => X(I.identifier, E)))).then(w => {
                if (this.logService.info("Finished waiting for already requested installing extension", E.id, d.identifier.id, f.profileLocation.toString()), !w.find(D => X(D.identifier, E))?.local) throw new Error(`Extension ${E.id} is not installed`);
              }));
            }
            return;
          }
        }
        const p = this.createInstallExtensionTask(c, h, f),
          v = `${gt(c.publisher, c.name)}-${f.profileLocation.toString()}`;
        i.set(v, {
          task: p,
          root: d
        }), this._onInstallExtension.fire({
          identifier: p.identifier,
          source: h,
          profileLocation: f.profileLocation
        }), this.logService.info("Installing extension:", p.identifier.id, f), k.isUri(h) || this.installingExtensions.set(o(h, f.profileLocation), {
          task: p,
          waitingTasks: []
        });
      };
    try {
      for (const {
        manifest: h,
        extension: f,
        options: d
      } of e) {
        const p = d.isApplicationScoped || d.isBuiltin || ph(h),
          v = {
            ...d,
            installOnlyNewlyAddedFromExtensionPack: d.installOnlyNewlyAddedFromExtensionPack ?? !k.isUri(f),
            isApplicationScoped: p,
            profileLocation: p ? this.userDataProfilesService.defaultProfile.extensionsResource : d.profileLocation ?? this.getCurrentExtensionsManifestLocation(),
            productVersion: d.productVersion ?? {
              version: this.productService.version,
              date: this.productService.date,
              vscodeVersion: this.productService.vscodeVersion
            }
          },
          y = k.isUri(f) ? void 0 : this.installingExtensions.get(o(f, v.profileLocation));
        if (y) {
          this.logService.info("Extension is already requested to install", y.task.identifier.id, v.profileLocation.toString());
          const E = y.task,
            w = E.identifier,
            I = `${w.id.toLowerCase()}-${v.profileLocation.toString()}`;
          if (!i.has(I)) {
            const D = v.profileLocation,
              W = F => X(F.identifier, w) && this.uriIdentityService.extUri.isEqual(F.profileLocation, D),
              R = new Ve(),
              C = ne.toPromise(ne.filter(this.onDidInstallExtensions, F => F.some(W), R), R);
            s.push((async () => {
              let F;
              try {
                await E.waitUntilTaskIsFinished();
                const T = (await Kp(C, this.disposeCancellationTokenSource.token)).find(W);
                T && (F = {
                  ...T,
                  profileLocation: D
                });
              } catch (Z) {
                F = {
                  error: be(Z),
                  identifier: w,
                  operation: E.operation,
                  source: E.source,
                  context: E.options.context,
                  profileLocation: D,
                  applicationScoped: v.isApplicationScoped
                };
              } finally {
                R.dispose();
              }
              F && n.push(F);
            })());
          }
        } else a(h, f, v, void 0);
      }
      await Promise.all([...i.values()].map(async ({
        task: h
      }) => {
        if (h.options.donotIncludePackAndDependencies) this.logService.info("Installing the extension without checking dependencies and pack", h.identifier.id);else try {
          const f = await this.getAllDepsAndPackExtensions(h.identifier, h.manifest, !!h.options.installOnlyNewlyAddedFromExtensionPack, !!h.options.installPreReleaseVersion, h.options.productVersion, k.isUri(h.source) ? void 0 : h.source.queryContext),
            d = await this.getInstalled(void 0, h.options.profileLocation, h.options.productVersion),
            p = {
              ...h.options,
              context: {
                ...h.options.context,
                [om]: !0
              }
            };
          for (const {
            gallery: v,
            manifest: y
          } of $t(f, ({
            gallery: E
          }) => E.identifier.id)) {
            const E = d.find(w => X(w.identifier, v.identifier));
            E && E.isApplicationScoped === !!p.isApplicationScoped || a(y, v, p, h);
          }
        } catch (f) {
          if (k.isUri(h.source)) Gl(h.manifest.extensionDependencies) && this.logService.warn("Cannot install dependencies of extension:", h.identifier.id, f.message), Gl(h.manifest.extensionPack) && this.logService.warn("Cannot install packed extensions of extension:", h.identifier.id, f.message);else throw this.logService.error("Error while preparing to install dependencies and extension packs of the extension:", h.identifier.id), f;
        }
      }));
      const c = await this.getOtherProfilesToUpdateExtension([...i.values()].map(({
        task: h
      }) => h));
      for (const [h, f] of c) a(f.manifest, f.source, {
        ...f.options,
        profileLocation: h
      }, void 0);
      await this.joinAllSettled([...i.entries()].map(async ([h, {
        task: f
      }]) => {
        let d;
        try {
          d = await f.run(), await this.joinAllSettled(this.participants.map(p => p.postInstall(d, f.source, f.options, ve.None)), "PostInstall");
        } catch (p) {
          const v = be(p);
          throw t.set(h, {
            error: v,
            identifier: f.identifier,
            operation: f.operation,
            source: f.source,
            context: f.options.context,
            profileLocation: f.options.profileLocation,
            applicationScoped: f.options.isApplicationScoped
          }), this.logService.error("Error while installing the extension", f.identifier.id, q(v), f.options.profileLocation.toString()), v;
        }
        if (!k.isUri(f.source) && zt && f.operation !== 3) try {
          await this.galleryService.reportStatistic(d.manifest.publisher, d.manifest.name, d.manifest.version, "install");
        } catch {}
        t.set(h, {
          local: d,
          identifier: f.identifier,
          operation: f.operation,
          source: f.source,
          context: f.options.context,
          profileLocation: f.options.profileLocation,
          applicationScoped: d.isApplicationScoped
        });
      })), r.length && (await this.joinAllSettled(r));
    } catch (c) {
      const h = (p, v, y) => {
          const E = [];
          p.manifest.extensionDependencies?.length && E.push(...p.manifest.extensionDependencies), p.manifest.extensionPack?.length && E.push(...p.manifest.extensionPack);
          for (const w of E) {
            if (y.includes(w.toLowerCase())) continue;
            y.push(w.toLowerCase());
            const I = t.get(`${w.toLowerCase()}-${v.toString()}`);
            I?.local && (y = h(I.local, v, y));
          }
          return y;
        },
        f = p => ({
          identifier: p.identifier,
          operation: 2,
          source: p.source,
          context: p.options.context,
          profileLocation: p.options.profileLocation,
          error: c
        }),
        d = [];
      for (const [p, {
        task: v,
        root: y
      }] of i) {
        const E = t.get(p);
        E ? E.local && y && !t.get(`${y.identifier.id.toLowerCase()}-${v.options.profileLocation.toString()}`)?.local && (d.push(this.createUninstallExtensionTask(E.local, {
          versionOnly: !0,
          profileLocation: v.options.profileLocation
        })), t.set(p, f(v))) : (v.cancel(), t.set(p, f(v)));
      }
      for (const [p, {
        task: v
      }] of i) {
        const y = t.get(p);
        if (!y?.local || v.options.donotIncludePackAndDependencies) continue;
        h(y.local, v.options.profileLocation, [y.local.identifier.id.toLowerCase()]).slice(1).some(w => i.has(`${w.toLowerCase()}-${v.options.profileLocation.toString()}`) && !t.get(`${w.toLowerCase()}-${v.options.profileLocation.toString()}`)?.local) && (d.push(this.createUninstallExtensionTask(y.local, {
          versionOnly: !0,
          profileLocation: v.options.profileLocation
        })), t.set(p, f(v)));
      }
      d.length && (await Promise.allSettled(d.map(async p => {
        try {
          await p.run(), this.logService.info("Rollback: Uninstalled extension", p.extension.identifier.id);
        } catch (v) {
          this.logService.warn("Rollback: Error while uninstalling extension", p.extension.identifier.id, q(v));
        }
      })));
    } finally {
      for (const {
        task: c
      } of i.values()) c.source && !k.isUri(c.source) && this.installingExtensions.delete(o(c.source, c.options.profileLocation));
    }
    const l = [...t.values()];
    for (const c of l) c.local && this.logService.info("Extension installed successfully:", c.identifier.id, c.profileLocation.toString());
    return this._onDidInstallExtensions.fire(l), s.length && (await Promise.allSettled(s)), [...l, ...n];
  }
  async getOtherProfilesToUpdateExtension(e) {
    const t = [],
      i = new Ye();
    for (const r of e) if (!(r.operation !== 3 || r.options.isApplicationScoped || r.options.pinned || r.options.installGivenVersion || k.isUri(r.source))) for (const s of this.userDataProfilesService.profiles) {
      if (this.uriIdentityService.extUri.isEqual(s.extensionsResource, r.options.profileLocation)) continue;
      let n = i.get(s.extensionsResource);
      n || (n = await this.getInstalled(1, s.extensionsResource), i.set(s.extensionsResource, n));
      const o = n.find(a => X(a.identifier, r.identifier));
      o && !o.pinned && t.push([s.extensionsResource, r]);
    }
    return t;
  }
  canWaitForTask(e, t) {
    for (const [, {
      task: i,
      waitingTasks: r
    }] of this.installingExtensions.entries()) if (i === e && (r.includes(t) || r.some(s => this.canWaitForTask(s, t))) || i === t && r[0] && !this.canWaitForTask(e, r[0])) return !1;
    return !0;
  }
  async joinAllSettled(e, t) {
    const i = [],
      r = [],
      s = await Promise.allSettled(e);
    for (const o of s) o.status === "fulfilled" ? i.push(o.value) : r.push(be(o.reason, t));
    if (!r.length) return i;
    if (r.length === 1) throw r[0];
    let n = new _e("", "Unknown");
    for (const o of r) n = new _e(n.message ? `${n.message}, ${o.message}` : o.message, o.code !== "Unknown" && o.code !== "Internal" ? o.code : n.code);
    throw n;
  }
  async getAllDepsAndPackExtensions(e, t, i, r, s, n) {
    if (!this.galleryService.isEnabled()) return [];
    const o = [],
      a = [],
      l = async (c, h) => {
        o.push(c);
        let f = h.extensionDependencies || [];
        const d = [...f];
        if (h.extensionPack) for (const p of h.extensionPack) d.every(v => !X({
          id: v
        }, {
          id: p
        })) && d.push(p);
        if (d.length) {
          const p = d.filter(v => o.every(y => !X(y, {
            id: v
          })));
          if (p.length) {
            const v = await this.galleryService.getExtensions(p.map(y => ({
              id: y,
              preRelease: r
            })), {}, ve.None, n);
            for (const y of v) {
              if (o.find(I => X(I, y.identifier))) continue;
              const E = f.some(I => X({
                id: I
              }, y.identifier));
              let w;
              try {
                w = await this.checkAndGetCompatibleVersion(y, !1, r, s);
              } catch (I) {
                if (E) throw I;
                this.logService.info("Skipping the packed extension as it cannot be installed", y.identifier.id, q(I));
                continue;
              }
              a.push({
                gallery: w.extension,
                manifest: w.manifest
              }), await l(w.extension.identifier, w.manifest);
            }
          }
        }
      };
    return await l(e, t), a;
  }
  async checkAndGetCompatibleVersion(e, t, i, r) {
    let s;
    const n = await this.getExtensionsControlManifest();
    if ($m(e.identifier, n.malicious)) throw new _e(m(1925, null, e.identifier.id), "Malicious");
    const o = n.deprecated[e.identifier.id.toLowerCase()];
    if (o?.extension?.autoMigrate) {
      if (this.logService.info(`The '${e.identifier.id}' extension is deprecated, fetching the compatible '${o.extension.id}' extension instead.`), s = (await this.galleryService.getExtensions([{
        id: o.extension.id,
        preRelease: o.extension.preRelease
      }], {
        targetPlatform: await this.getTargetPlatform(),
        compatible: !0,
        productVersion: r
      }, ve.None))[0], !s) throw new _e(m(1926, null, e.identifier.id, o.extension.id), "Deprecated");
    } else {
      if ((await this.canInstall(e)) !== !0) {
        const l = await this.getTargetPlatform();
        throw new _e(m(1927, null, e.identifier.id, this.productService.nameLong, ch(l)), "IncompatibleTargetPlatform");
      }
      if (s = await this.getCompatibleVersion(e, t, i, r), !s) {
        const l = [];
        throw va(e.properties.enabledApiProposals ?? [], l) ? !i && e.properties.isPreReleaseVersion && (await this.galleryService.getExtensions([e.identifier], {}, ve.None, e.queryContext))[0] ? new _e(m(1929, null, e.displayName ?? e.identifier.id), "ReleaseVersionNotFound") : new _e(m(1930, null, e.identifier.id, this.productService.nameLong, this.productService.version, this.productService.vscodeVersion), "Incompatible") : new _e(m(1928, null, e.displayName ?? e.identifier.id, l[0]), "IncompatibleApi");
      }
    }
    this.logService.info("Getting Manifest...", s.identifier.id);
    const a = await this.galleryService.getManifest(s, ve.None);
    if (a === null) throw new _e(`Missing manifest for extension ${s.identifier.id}`, "Invalid");
    if (a.version !== s.version) throw new _e(`Cannot install '${s.identifier.id}' extension because of version mismatch in Marketplace`, "Invalid");
    return {
      extension: s,
      manifest: a
    };
  }
  async getCompatibleVersion(e, t, i, r) {
    const s = await this.getTargetPlatform();
    let n = null;
    return !t && e.hasPreReleaseVersion && e.properties.isPreReleaseVersion !== i && (n = (await this.galleryService.getExtensions([{
      ...e.identifier,
      preRelease: i
    }], {
      targetPlatform: s,
      compatible: !0,
      productVersion: r
    }, ve.None, e.queryContext)).filter(o => this.galleryService.minMaxExtensionVersionFilter(o))[0] || null), !n && (await this.galleryService.isExtensionCompatible(e, i, s, r)) && (n = e), n || (t ? n = (await this.galleryService.getExtensions([{
      ...e.identifier,
      version: e.version
    }], {
      targetPlatform: s,
      compatible: !0,
      productVersion: r
    }, ve.None, e.queryContext)).filter(o => this.galleryService.minMaxExtensionVersionFilter(o))[0] || null : n = await this.galleryService.getCompatibleExtension(e, i, s, r)), n;
  }
  async uninstallExtensions(e) {
    const t = (h, f) => `${h.identifier.id.toLowerCase()}${f.versionOnly ? `-${h.manifest.version}` : ""}@${f.profileLocation.toString()}`,
      i = (h, f) => {
        const d = this.createUninstallExtensionTask(h, f);
        return this.uninstallingExtensions.set(t(d.extension, f), d), this.logService.info("Uninstalling extension from the profile:", `${h.identifier.id}@${h.manifest.version}`, f.profileLocation.toString()), this._onUninstallExtension.fire({
          identifier: h.identifier,
          profileLocation: f.profileLocation,
          applicationScoped: h.isApplicationScoped
        }), d;
      },
      r = (h, f, d) => {
        d ? this.logService.error("Failed to uninstall extension from the profile:", `${h.identifier.id}@${h.manifest.version}`, f.profileLocation.toString(), d.message) : this.logService.info("Successfully uninstalled extension from the profile", `${h.identifier.id}@${h.manifest.version}`, f.profileLocation.toString()), this._onDidUninstallExtension.fire({
          identifier: h.identifier,
          error: d?.code,
          profileLocation: f.profileLocation,
          applicationScoped: h.isApplicationScoped
        });
      },
      s = [],
      n = [],
      o = [],
      a = [],
      l = new Ye(),
      c = async h => {
        let f = l.get(h);
        return f || l.set(h, f = await this.getInstalled(1, h)), f;
      };
    for (const {
      extension: h,
      options: f
    } of e) {
      const d = {
          ...f,
          profileLocation: h.isApplicationScoped ? this.userDataProfilesService.defaultProfile.extensionsResource : f?.profileLocation ?? this.getCurrentExtensionsManifestLocation()
        },
        p = this.uninstallingExtensions.get(t(h, d));
      if (p ? (this.logService.info("Extensions is already requested to uninstall", h.identifier.id), o.push(p.waitUntilTaskIsFinished())) : s.push(i(h, d)), d.remove) {
        a.push(h);
        for (const v of this.userDataProfilesService.profiles) {
          if (this.uriIdentityService.extUri.isEqual(v.extensionsResource, d.profileLocation)) continue;
          const E = (await c(v.extensionsResource)).find(w => X(w.identifier, h.identifier));
          if (E) {
            const w = {
                ...d,
                profileLocation: v.extensionsResource
              },
              I = this.uninstallingExtensions.get(t(E, w));
            I ? (this.logService.info("Extensions is already requested to uninstall", E.identifier.id), o.push(I.waitUntilTaskIsFinished())) : s.push(i(E, w));
          }
        }
      }
    }
    try {
      for (const h of s.slice(0)) {
        const f = await c(h.options.profileLocation);
        if (h.options.donotIncludePack) this.logService.info("Uninstalling the extension without including packed extension", `${h.extension.identifier.id}@${h.extension.manifest.version}`);else {
          const d = this.getAllPackExtensionsToUninstall(h.extension, f);
          for (const p of d) this.uninstallingExtensions.has(t(p, h.options)) ? this.logService.info("Extensions is already requested to uninstall", p.identifier.id) : s.push(i(p, h.options));
        }
        h.options.donotCheckDependents ? this.logService.info("Uninstalling the extension without checking dependents", `${h.extension.identifier.id}@${h.extension.manifest.version}`) : this.checkForDependents(s.map(d => d.extension), f, h.extension);
      }
      await this.joinAllSettled(s.map(async h => {
        try {
          if (await h.run(), await this.joinAllSettled(this.participants.map(f => f.postUninstall(h.extension, h.options, ve.None))), h.extension.identifier.uuid) try {
            await this.galleryService.reportStatistic(h.extension.manifest.publisher, h.extension.manifest.name, h.extension.manifest.version, "uninstall");
          } catch {}
        } catch (f) {
          const d = be(f);
          throw r(h.extension, h.options, d), d;
        } finally {
          n.push(h);
        }
      })), o.length && (await this.joinAllSettled(o));
      for (const h of s) r(h.extension, h.options);
      a.length && (await this.joinAllSettled(a.map(h => this.removeExtension(h))));
    } catch (h) {
      const f = be(h);
      for (const d of s) {
        try {
          d.cancel();
        } catch {}
        n.includes(d) || r(d.extension, d.options, f);
      }
      throw f;
    } finally {
      for (const h of s) this.uninstallingExtensions.delete(t(h.extension, h.options)) || this.logService.warn("Uninstallation task is not found in the cache", h.extension.identifier.id);
    }
  }
  checkForDependents(e, t, i) {
    for (const r of e) {
      const s = this.getDependents(r, t);
      if (s.length) {
        const n = s.filter(o => !e.some(a => X(a.identifier, o.identifier)));
        if (n.length) throw new Error(this.getDependentsErrorMessage(r, n, i));
      }
    }
  }
  getDependentsErrorMessage(e, t, i) {
    return i === e ? t.length === 1 ? m(1931, null, i.manifest.displayName || i.manifest.name, t[0].manifest.displayName || t[0].manifest.name) : t.length === 2 ? m(1932, null, i.manifest.displayName || i.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : m(1933, null, i.manifest.displayName || i.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : t.length === 1 ? m(1934, null, i.manifest.displayName || i.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name) : t.length === 2 ? m(1935, null, i.manifest.displayName || i.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : m(1936, null, i.manifest.displayName || i.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name);
  }
  getAllPackExtensionsToUninstall(e, t, i = []) {
    if (i.indexOf(e) !== -1) return [];
    i.push(e);
    const r = e.manifest.extensionPack ? e.manifest.extensionPack : [];
    if (r.length) {
      const s = t.filter(o => !o.isBuiltin && r.some(a => X({
          id: a
        }, o.identifier))),
        n = [];
      for (const o of s) n.push(...this.getAllPackExtensionsToUninstall(o, t, i));
      return [...s, ...n];
    }
    return [];
  }
  getDependents(e, t) {
    return t.filter(i => i.manifest.extensionDependencies && i.manifest.extensionDependencies.some(r => X({
      id: r
    }, e.identifier)));
  }
  async updateControlCache() {
    try {
      return this.logService.trace("ExtensionManagementService.updateControlCache"), await this.galleryService.getExtensionsControlManifest();
    } catch (e) {
      return this.logService.trace("ExtensionManagementService.refreshControlCache - failed to get extension control manifest", q(e)), {
        malicious: [],
        deprecated: {},
        search: []
      };
    }
  }
};
$a = N([x(0, yi), x(1, ii), x(2, je), x(3, pe), x(4, ot), x(5, Vi), x(6, Dt)], $a);
function be(e, t) {
  if (e instanceof _e) return e;
  let i;
  return e instanceof gn ? i = new _e(e.message, e.code === "DownloadFailedWriting" ? hh.DownloadFailedWriting : "Gallery") : i = new _e(e.message, xi(e) ? "Cancelled" : t ?? "Internal"), i.stack = e.stack, i;
}
var ff = class {
  constructor() {
    this.barrier = new su();
  }
  async waitUntilTaskIsFinished() {
    return await this.barrier.wait(), this.cancellablePromise;
  }
  run() {
    return this.cancellablePromise || (this.cancellablePromise = Qt(e => this.doRun(e))), this.barrier.open(), this.cancellablePromise;
  }
  cancel() {
    this.cancellablePromise || (this.cancellablePromise = Qt(e => new Promise((t, i) => {
      const r = e.onCancellationRequested(() => {
        r.dispose(), i(new Le());
      });
    })), this.barrier.open()), this.cancellablePromise.cancel();
  }
};
b(), b();
function Ba(e) {
  let t = "Extract";
  return e instanceof Dn && (e.type === "CorruptZip" ? t = "CorruptZip" : e.type === "Incomplete" && (t = "IncompleteZip")), be(e, t);
}
async function qa(e) {
  let t;
  try {
    t = await ef(e, "extension/package.json");
  } catch (i) {
    throw Ba(i);
  }
  try {
    return JSON.parse(t.toString("utf8"));
  } catch {
    throw new _e(m(1995, null), "Invalid");
  }
}