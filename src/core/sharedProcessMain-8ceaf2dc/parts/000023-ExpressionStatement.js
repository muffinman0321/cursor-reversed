(e => {
  e.iconNameSegment = "[A-Za-z0-9]+", e.iconNameExpression = "[A-Za-z0-9-]+", e.iconModifierExpression = "~[A-Za-z]+", e.iconNameCharacter = "[A-Za-z0-9~-]";
  const t = new RegExp(`^(${e.iconNameExpression})(${e.iconModifierExpression})?$`);
  function i(f) {
    if (!f) return i(Qr.error);
    const p = t.exec(f.id);
    if (!p) return i(Qr.error);
    const [, m, v] = p,
      w = ["codicon", "codicon-" + m];
    return v && w.push("codicon-modifier-" + v.substring(1)), w;
  }
  e.asClassNameArray = i;
  function r(f) {
    if (!f) return r(Qr.error);
    const p = t.exec(f.id);
    if (!p) return r(Qr.error);
    const [, m, v] = p;
    let w = `codicon codicon-${m}`;
    return v && (w += ` codicon-modifier-${v.substring(1)}`), w;
  }
  e.asClassName = r;
  function s(f) {
    if (!f) return s(Qr.error);
    const p = t.exec(f.id);
    if (!p) return s(Qr.error);
    const [, m, v] = p;
    let w = `.codicon.codicon-${m}`;
    return v && (w += `.codicon-modifier-${v.substring(1)}`), w;
  }
  e.asCSSSelector = s;
  function n(f) {
    return f && typeof f == "object" && typeof f.id == "string" && (typeof f.color > "u" || Yl.isThemeColor(f.color));
  }
  e.isThemeIcon = n;
  const o = new RegExp(`^\\$\\((${e.iconNameExpression}(?:${e.iconModifierExpression})?)\\)$`);
  function a(f) {
    const p = o.exec(f);
    if (!p) return;
    const [, m] = p;
    return {
      id: m
    };
  }
  e.fromString = a;
  function c(f) {
    return {
      id: f
    };
  }
  e.fromId = c;
  function l(f, p) {
    let m = f.id;
    const v = m.lastIndexOf("~");
    return v !== -1 && (m = m.substring(0, v)), p && (m = `${m}~${p}`), {
      id: m
    };
  }
  e.modify = l;
  function h(f) {
    const p = f.id.lastIndexOf("~");
    if (p !== -1) return f.id.substring(p + 1);
  }
  e.getModifier = h;
  function d(f, p) {
    return f.id === p.id && f.color?.id === p.color?.id;
  }
  e.isEqual = d;
})(ln || (ln = {}));
var Jl = new RegExp(`\\$\\(${ln.iconNameExpression}(?:${ln.iconModifierExpression})?\\)`, "g"),
  Z5 = new RegExp(`(\\\\)?${Jl.source}`, "g");
function e6(e) {
  return e.replace(Z5, (t, i) => i ? t : `\\${t}`);
}
var hk = new RegExp(`\\\\${Jl.source}`, "g"),
  dk = new RegExp(`(\\s)?(\\\\)?${Jl.source}(\\s)?`, "g"),
  fk = new RegExp(`\\$\\(${ln.iconNameCharacter}+\\)`, "g"),
  gr = class Hv {
    static lift(t) {
      const i = new Hv(t.value, t);
      return i.uris = t.uris, i.baseUri = t.baseUri ? P.revive(t.baseUri) : void 0, i;
    }
    constructor(t = "", i = !1) {
      if (this.value = t, typeof this.value != "string") throw m_("value");
      typeof i == "boolean" ? (this.isTrusted = i, this.supportThemeIcons = !1, this.supportHtml = !1) : (this.isTrusted = i.isTrusted ?? void 0, this.supportThemeIcons = i.supportThemeIcons ?? !1, this.supportHtml = i.supportHtml ?? !1);
    }
    appendText(t, i = 0) {
      return this.value += t6(this.supportThemeIcons ? e6(t) : t).replace(/([ \t]+)/g, (r, s) => "&nbsp;".repeat(s.length)).replace(/\>/gm, "\\>").replace(/\n/g, i === 1 ? `\\
` : `

`), this;
    }
    appendMarkdown(t) {
      return this.value += t, this;
    }
    appendCodeblock(t, i) {
      return this.value += `
${i6(i, t)}
`, this;
    }
    appendLink(t, i, r) {
      return this.value += "[", this.value += this._escape(i, "]"), this.value += "](", this.value += this._escape(String(t), ")"), r && (this.value += ` "${this._escape(this._escape(r, '"'), ")")}"`), this.value += ")", this;
    }
    _escape(t, i) {
      const r = new RegExp(kr(i), "g");
      return t.replace(r, (s, n) => t.charAt(n - 1) !== "\\" ? `\\${s}` : s);
    }
  };
function t6(e) {
  return e.replace(/[\\`*_{}[\]()#+\-!~]/g, "\\$&");
}
function i6(e, t) {
  const i = e.match(/^`+/gm)?.reduce((s, n) => s.length > n.length ? s : n).length ?? 0,
    r = i >= 3 ? i + 1 : 3;
  return [`${"`".repeat(r)}${t}`, e, `${"`".repeat(r)}`].join(`
`);
}
var Ql = class extends $ {
  constructor(e, t) {
    super(), this.productService = e, this.allowedExtensionsService = t;
  }
  async canInstall(e) {
    const t = this.allowedExtensionsService.isAllowed({
      id: e.identifier.id,
      publisherDisplayName: e.publisherDisplayName
    });
    if (t !== !0) return new gr(y(1921, null, t.value));
    if (!(await this.isExtensionPlatformCompatible(e))) {
      const i = oi ? "https://aka.ms/vscode-web-extensions-guide" : "https://aka.ms/vscode-platform-specific-extensions";
      return new gr(`${y(1922, null, e.displayName ?? e.identifier.id, this.productService.nameLong, vp(await this.getTargetPlatform()))} [${y(1923, null)}](${i})`);
    }
    return !0;
  }
  async isExtensionPlatformCompatible(e) {
    const t = await this.getTargetPlatform();
    return e.allTargetPlatforms.some(i => Gc(i, e.allTargetPlatforms, t));
  }
  createImportInstallOptions(e) {
    return {
      ...e,
      context: {
        ...e?.context,
        [mp]: !0
      }
    };
  }
};
Ql = C([E(0, be), E(1, hr)], Ql);
var Zl = class extends Ql {
  constructor(e, t, i, r, s, n, o) {
    super(s, n), this.galleryService = e, this.telemetryService = t, this.uriIdentityService = i, this.logService = r, this.userDataProfilesService = o, this.lastReportTimestamp = 0, this.installingExtensions = new Map(), this.uninstallingExtensions = new Map(), this.disposeCancellationTokenSource = new Mt(), this._onInstallExtension = this._register(new D()), this._onDidInstallExtensions = this._register(new D()), this._onUninstallExtension = this._register(new D()), this._onDidUninstallExtension = this._register(new D()), this._onDidUpdateExtensionMetadata = this._register(new D()), this.participants = [], this._register(pe(() => {
      this.disposeCancellationTokenSource.cancel(), this.installingExtensions.forEach(({
        task: c
      }) => c.cancel()), this.uninstallingExtensions.forEach(c => c.cancel()), this.installingExtensions.clear(), this.uninstallingExtensions.clear();
    }));
    const a = async () => {
      const l = (await this.getInstalled()).some(h => h.identifier.id.toLowerCase() === "ms-python.vscode-pylance");
      this.galleryService.setIsPylanceInstalled(l);
    };
    setImmediate(() => {
      a().catch(c => this.logService.error("Error while checking installed extensions", c.stack ?? c.message));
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
      }) => j(s, e.identifier));
      if (r?.local) return r?.local;
      throw r?.error ? r.error : r ? new De(`Install of extension ${e.identifier.id} finished without producing a local extension or error`, "Internal") : new De(`Install of extension ${e.identifier.id} returned no result (another install may have been in progress and its outcome was not recorded)`, "Internal");
    } catch (i) {
      throw Le(i);
    }
  }
  async installGalleryExtensions(e) {
    if (!this.galleryService.isEnabled()) throw new De(y(1924, null), "NotAllowed");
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
    if (Og(e.manifest) || e.isBuiltin) return e;
    if (e.isApplicationScoped) {
      let i = await this.updateMetadata(e, {
        isApplicationScoped: !1
      }, this.userDataProfilesService.defaultProfile.extensionsResource);
      this.uriIdentityService.extUri.isEqual(t, this.userDataProfilesService.defaultProfile.extensionsResource) || (i = await this.copyExtension(e, this.userDataProfilesService.defaultProfile.extensionsResource, t));
      for (const r of this.userDataProfilesService.profiles) {
        const s = (await this.getInstalled(1, r.extensionsResource)).find(n => j(n.identifier, e.identifier));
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
      throw this.logService.error("Error while resetting pinned state for all user extensions", Z(t)), t;
    }
  }
  async installExtensions(e) {
    const t = new Map(),
      i = new Map(),
      r = [],
      s = [],
      n = [],
      o = (l, h) => `${kt.create(l).toString()}-${h.toString()}`,
      a = (l, h, d, f) => {
        if (!P.isUri(h)) {
          if (i.has(`${h.identifier.id.toLowerCase()}-${d.profileLocation.toString()}`)) return;
          const v = this.installingExtensions.get(o(h, d.profileLocation));
          if (v) {
            if (f && this.canWaitForTask(f, v.task)) {
              const w = v.task.identifier;
              this.logService.info("Waiting for already requested installing extension", w.id, f.identifier.id, d.profileLocation.toString()), v.waitingTasks.push(f), r.push(B.toPromise(B.filter(this.onDidInstallExtensions, S => S.some(x => j(x.identifier, w)))).then(S => {
                if (this.logService.info("Finished waiting for already requested installing extension", w.id, f.identifier.id, d.profileLocation.toString()), !S.find(k => j(k.identifier, w))?.local) throw new Error(`Extension ${w.id} is not installed`);
              }));
            }
            return;
          }
        }
        const p = this.createInstallExtensionTask(l, h, d),
          m = `${Lt(l.publisher, l.name)}-${d.profileLocation.toString()}`;
        i.set(m, {
          task: p,
          root: f
        }), this._onInstallExtension.fire({
          identifier: p.identifier,
          source: h,
          profileLocation: d.profileLocation
        }), this.logService.info("Installing extension:", p.identifier.id, d), P.isUri(h) || this.installingExtensions.set(o(h, d.profileLocation), {
          task: p,
          waitingTasks: []
        });
      };
    try {
      for (const {
        manifest: h,
        extension: d,
        options: f
      } of e) {
        const p = f.isApplicationScoped || f.isBuiltin || Og(h),
          m = {
            ...f,
            installOnlyNewlyAddedFromExtensionPack: f.installOnlyNewlyAddedFromExtensionPack ?? !P.isUri(d),
            isApplicationScoped: p,
            profileLocation: p ? this.userDataProfilesService.defaultProfile.extensionsResource : f.profileLocation ?? this.getCurrentExtensionsManifestLocation(),
            productVersion: f.productVersion ?? {
              version: this.productService.version,
              date: this.productService.date,
              vscodeVersion: this.productService.vscodeVersion
            }
          },
          v = P.isUri(d) ? void 0 : this.installingExtensions.get(o(d, m.profileLocation));
        if (v) {
          this.logService.info("Extension is already requested to install", v.task.identifier.id, m.profileLocation.toString());
          const w = v.task,
            S = w.identifier,
            x = `${S.id.toLowerCase()}-${m.profileLocation.toString()}`;
          if (!i.has(x)) {
            const k = m.profileLocation,
              W = U => j(U.identifier, S) && this.uriIdentityService.extUri.isEqual(U.profileLocation, k),
              R = new ge(),
              O = B.toPromise(B.filter(this.onDidInstallExtensions, U => U.some(W), R), R);
            s.push((async () => {
              let U;
              try {
                await w.waitUntilTaskIsFinished();
                const L = (await vc(O, this.disposeCancellationTokenSource.token)).find(W);
                L && (U = {
                  ...L,
                  profileLocation: k
                });
              } catch (X) {
                U = {
                  error: Le(X),
                  identifier: S,
                  operation: w.operation,
                  source: w.source,
                  context: w.options.context,
                  profileLocation: k,
                  applicationScoped: m.isApplicationScoped
                };
              } finally {
                R.dispose();
              }
              U && n.push(U);
            })());
          }
        } else a(h, d, m, void 0);
      }
      await Promise.all([...i.values()].map(async ({
        task: h
      }) => {
        if (h.options.donotIncludePackAndDependencies) this.logService.info("Installing the extension without checking dependencies and pack", h.identifier.id);else try {
          const d = await this.getAllDepsAndPackExtensions(h.identifier, h.manifest, !!h.options.installOnlyNewlyAddedFromExtensionPack, !!h.options.installPreReleaseVersion, h.options.productVersion, P.isUri(h.source) ? void 0 : h.source.queryContext),
            f = await this.getInstalled(void 0, h.options.profileLocation, h.options.productVersion),
            p = {
              ...h.options,
              context: {
                ...h.options.context,
                [Y2]: !0
              }
            };
          for (const {
            gallery: m,
            manifest: v
          } of ri(d, ({
            gallery: w
          }) => w.identifier.id)) {
            const w = f.find(S => j(S.identifier, m.identifier));
            w && w.isApplicationScoped === !!p.isApplicationScoped || a(v, m, p, h);
          }
        } catch (d) {
          if (P.isUri(h.source)) Ba(h.manifest.extensionDependencies) && this.logService.warn("Cannot install dependencies of extension:", h.identifier.id, d.message), Ba(h.manifest.extensionPack) && this.logService.warn("Cannot install packed extensions of extension:", h.identifier.id, d.message);else throw this.logService.error("Error while preparing to install dependencies and extension packs of the extension:", h.identifier.id), d;
        }
      }));
      const l = await this.getOtherProfilesToUpdateExtension([...i.values()].map(({
        task: h
      }) => h));
      for (const [h, d] of l) a(d.manifest, d.source, {
        ...d.options,
        profileLocation: h
      }, void 0);
      await this.joinAllSettled([...i.entries()].map(async ([h, {
        task: d
      }]) => {
        let f;
        try {
          f = await d.run(), await this.joinAllSettled(this.participants.map(p => p.postInstall(f, d.source, d.options, we.None)), "PostInstall");
        } catch (p) {
          const m = Le(p);
          throw t.set(h, {
            error: m,
            identifier: d.identifier,
            operation: d.operation,
            source: d.source,
            context: d.options.context,
            profileLocation: d.options.profileLocation,
            applicationScoped: d.options.isApplicationScoped
          }), this.logService.error("Error while installing the extension", d.identifier.id, Z(m), d.options.profileLocation.toString()), m;
        }
        if (!P.isUri(d.source) && oi && d.operation !== 3) try {
          await this.galleryService.reportStatistic(f.manifest.publisher, f.manifest.name, f.manifest.version, "install");
        } catch {}
        t.set(h, {
          local: f,
          identifier: d.identifier,
          operation: d.operation,
          source: d.source,
          context: d.options.context,
          profileLocation: d.options.profileLocation,
          applicationScoped: f.isApplicationScoped
        });
      })), r.length && (await this.joinAllSettled(r));
    } catch (l) {
      const h = (p, m, v) => {
          const w = [];
          p.manifest.extensionDependencies?.length && w.push(...p.manifest.extensionDependencies), p.manifest.extensionPack?.length && w.push(...p.manifest.extensionPack);
          for (const S of w) {
            if (v.includes(S.toLowerCase())) continue;
            v.push(S.toLowerCase());
            const x = t.get(`${S.toLowerCase()}-${m.toString()}`);
            x?.local && (v = h(x.local, m, v));
          }
          return v;
        },
        d = p => ({
          identifier: p.identifier,
          operation: 2,
          source: p.source,
          context: p.options.context,
          profileLocation: p.options.profileLocation,
          error: l
        }),
        f = [];
      for (const [p, {
        task: m,
        root: v
      }] of i) {
        const w = t.get(p);
        w ? w.local && v && !t.get(`${v.identifier.id.toLowerCase()}-${m.options.profileLocation.toString()}`)?.local && (f.push(this.createUninstallExtensionTask(w.local, {
          versionOnly: !0,
          profileLocation: m.options.profileLocation
        })), t.set(p, d(m))) : (m.cancel(), t.set(p, d(m)));
      }
      for (const [p, {
        task: m
      }] of i) {
        const v = t.get(p);
        if (!v?.local || m.options.donotIncludePackAndDependencies) continue;
        h(v.local, m.options.profileLocation, [v.local.identifier.id.toLowerCase()]).slice(1).some(S => i.has(`${S.toLowerCase()}-${m.options.profileLocation.toString()}`) && !t.get(`${S.toLowerCase()}-${m.options.profileLocation.toString()}`)?.local) && (f.push(this.createUninstallExtensionTask(v.local, {
          versionOnly: !0,
          profileLocation: m.options.profileLocation
        })), t.set(p, d(m)));
      }
      f.length && (await Promise.allSettled(f.map(async p => {
        try {
          await p.run(), this.logService.info("Rollback: Uninstalled extension", p.extension.identifier.id);
        } catch (m) {
          this.logService.warn("Rollback: Error while uninstalling extension", p.extension.identifier.id, Z(m));
        }
      })));
    } finally {
      for (const {
        task: l
      } of i.values()) l.source && !P.isUri(l.source) && this.installingExtensions.delete(o(l.source, l.options.profileLocation));
    }
    const c = [...t.values()];
    for (const l of c) l.local && this.logService.info("Extension installed successfully:", l.identifier.id, l.profileLocation.toString());
    return this._onDidInstallExtensions.fire(c), s.length && (await Promise.allSettled(s)), [...c, ...n];
  }
  async getOtherProfilesToUpdateExtension(e) {
    const t = [],
      i = new at();
    for (const r of e) if (!(r.operation !== 3 || r.options.isApplicationScoped || r.options.pinned || r.options.installGivenVersion || P.isUri(r.source))) for (const s of this.userDataProfilesService.profiles) {
      if (this.uriIdentityService.extUri.isEqual(s.extensionsResource, r.options.profileLocation)) continue;
      let n = i.get(s.extensionsResource);
      n || (n = await this.getInstalled(1, s.extensionsResource), i.set(s.extensionsResource, n));
      const o = n.find(a => j(a.identifier, r.identifier));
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
    for (const o of s) o.status === "fulfilled" ? i.push(o.value) : r.push(Le(o.reason, t));
    if (!r.length) return i;
    if (r.length === 1) throw r[0];
    let n = new De("", "Unknown");
    for (const o of r) n = new De(n.message ? `${n.message}, ${o.message}` : o.message, o.code !== "Unknown" && o.code !== "Internal" ? o.code : n.code);
    throw n;
  }
  async getAllDepsAndPackExtensions(e, t, i, r, s, n) {
    if (!this.galleryService.isEnabled()) return [];
    const o = [],
      a = [],
      c = async (l, h) => {
        o.push(l);
        let d = h.extensionDependencies || [];
        const f = [...d];
        if (h.extensionPack) for (const p of h.extensionPack) f.every(m => !j({
          id: m
        }, {
          id: p
        })) && f.push(p);
        if (f.length) {
          const p = f.filter(m => o.every(v => !j(v, {
            id: m
          })));
          if (p.length) {
            const m = await this.galleryService.getExtensions(p.map(v => ({
              id: v,
              preRelease: r
            })), {}, we.None, n);
            for (const v of m) {
              if (o.find(x => j(x, v.identifier))) continue;
              const w = d.some(x => j({
                id: x
              }, v.identifier));
              let S;
              try {
                S = await this.checkAndGetCompatibleVersion(v, !1, r, s);
              } catch (x) {
                if (w) throw x;
                this.logService.info("Skipping the packed extension as it cannot be installed", v.identifier.id, Z(x));
                continue;
              }
              a.push({
                gallery: S.extension,
                manifest: S.manifest
              }), await c(S.extension.identifier, S.manifest);
            }
          }
        }
      };
    return await c(e, t), a;
  }
  async checkAndGetCompatibleVersion(e, t, i, r) {
    let s;
    const n = await this.getExtensionsControlManifest();
    if (XE(e.identifier, n.malicious)) throw new De(y(1925, null, e.identifier.id), "Malicious");
    const o = n.deprecated[e.identifier.id.toLowerCase()];
    if (o?.extension?.autoMigrate) {
      if (this.logService.info(`The '${e.identifier.id}' extension is deprecated, fetching the compatible '${o.extension.id}' extension instead.`), s = (await this.galleryService.getExtensions([{
        id: o.extension.id,
        preRelease: o.extension.preRelease
      }], {
        targetPlatform: await this.getTargetPlatform(),
        compatible: !0,
        productVersion: r
      }, we.None))[0], !s) throw new De(y(1926, null, e.identifier.id, o.extension.id), "Deprecated");
    } else {
      if ((await this.canInstall(e)) !== !0) {
        const c = await this.getTargetPlatform();
        throw new De(y(1927, null, e.identifier.id, this.productService.nameLong, vp(c)), "IncompatibleTargetPlatform");
      }
      if (s = await this.getCompatibleVersion(e, t, i, r), !s) {
        const c = [];
        throw Ul(e.properties.enabledApiProposals ?? [], c) ? !i && e.properties.isPreReleaseVersion && (await this.galleryService.getExtensions([e.identifier], {}, we.None, e.queryContext))[0] ? new De(y(1929, null, e.displayName ?? e.identifier.id), "ReleaseVersionNotFound") : new De(y(1930, null, e.identifier.id, this.productService.nameLong, this.productService.version, this.productService.vscodeVersion), "Incompatible") : new De(y(1928, null, e.displayName ?? e.identifier.id, c[0]), "IncompatibleApi");
      }
    }
    this.logService.info("Getting Manifest...", s.identifier.id);
    const a = await this.galleryService.getManifest(s, we.None);
    if (a === null) throw new De(`Missing manifest for extension ${s.identifier.id}`, "Invalid");
    if (a.version !== s.version) throw new De(`Cannot install '${s.identifier.id}' extension because of version mismatch in Marketplace`, "Invalid");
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
    }, we.None, e.queryContext)).filter(o => this.galleryService.minMaxExtensionVersionFilter(o))[0] || null), !n && (await this.galleryService.isExtensionCompatible(e, i, s, r)) && (n = e), n || (t ? n = (await this.galleryService.getExtensions([{
      ...e.identifier,
      version: e.version
    }], {
      targetPlatform: s,
      compatible: !0,
      productVersion: r
    }, we.None, e.queryContext)).filter(o => this.galleryService.minMaxExtensionVersionFilter(o))[0] || null : n = await this.galleryService.getCompatibleExtension(e, i, s, r)), n;
  }
  async uninstallExtensions(e) {
    const t = (h, d) => `${h.identifier.id.toLowerCase()}${d.versionOnly ? `-${h.manifest.version}` : ""}@${d.profileLocation.toString()}`,
      i = (h, d) => {
        const f = this.createUninstallExtensionTask(h, d);
        return this.uninstallingExtensions.set(t(f.extension, d), f), this.logService.info("Uninstalling extension from the profile:", `${h.identifier.id}@${h.manifest.version}`, d.profileLocation.toString()), this._onUninstallExtension.fire({
          identifier: h.identifier,
          profileLocation: d.profileLocation,
          applicationScoped: h.isApplicationScoped
        }), f;
      },
      r = (h, d, f) => {
        f ? this.logService.error("Failed to uninstall extension from the profile:", `${h.identifier.id}@${h.manifest.version}`, d.profileLocation.toString(), f.message) : this.logService.info("Successfully uninstalled extension from the profile", `${h.identifier.id}@${h.manifest.version}`, d.profileLocation.toString()), this._onDidUninstallExtension.fire({
          identifier: h.identifier,
          error: f?.code,
          profileLocation: d.profileLocation,
          applicationScoped: h.isApplicationScoped
        });
      },
      s = [],
      n = [],
      o = [],
      a = [],
      c = new at(),
      l = async h => {
        let d = c.get(h);
        return d || c.set(h, d = await this.getInstalled(1, h)), d;
      };
    for (const {
      extension: h,
      options: d
    } of e) {
      const f = {
          ...d,
          profileLocation: h.isApplicationScoped ? this.userDataProfilesService.defaultProfile.extensionsResource : d?.profileLocation ?? this.getCurrentExtensionsManifestLocation()
        },
        p = this.uninstallingExtensions.get(t(h, f));
      if (p ? (this.logService.info("Extensions is already requested to uninstall", h.identifier.id), o.push(p.waitUntilTaskIsFinished())) : s.push(i(h, f)), f.remove) {
        a.push(h);
        for (const m of this.userDataProfilesService.profiles) {
          if (this.uriIdentityService.extUri.isEqual(m.extensionsResource, f.profileLocation)) continue;
          const w = (await l(m.extensionsResource)).find(S => j(S.identifier, h.identifier));
          if (w) {
            const S = {
                ...f,
                profileLocation: m.extensionsResource
              },
              x = this.uninstallingExtensions.get(t(w, S));
            x ? (this.logService.info("Extensions is already requested to uninstall", w.identifier.id), o.push(x.waitUntilTaskIsFinished())) : s.push(i(w, S));
          }
        }
      }
    }
    try {
      for (const h of s.slice(0)) {
        const d = await l(h.options.profileLocation);
        if (h.options.donotIncludePack) this.logService.info("Uninstalling the extension without including packed extension", `${h.extension.identifier.id}@${h.extension.manifest.version}`);else {
          const f = this.getAllPackExtensionsToUninstall(h.extension, d);
          for (const p of f) this.uninstallingExtensions.has(t(p, h.options)) ? this.logService.info("Extensions is already requested to uninstall", p.identifier.id) : s.push(i(p, h.options));
        }
        h.options.donotCheckDependents ? this.logService.info("Uninstalling the extension without checking dependents", `${h.extension.identifier.id}@${h.extension.manifest.version}`) : this.checkForDependents(s.map(f => f.extension), d, h.extension);
      }
      await this.joinAllSettled(s.map(async h => {
        try {
          if (await h.run(), await this.joinAllSettled(this.participants.map(d => d.postUninstall(h.extension, h.options, we.None))), h.extension.identifier.uuid) try {
            await this.galleryService.reportStatistic(h.extension.manifest.publisher, h.extension.manifest.name, h.extension.manifest.version, "uninstall");
          } catch {}
        } catch (d) {
          const f = Le(d);
          throw r(h.extension, h.options, f), f;
        } finally {
          n.push(h);
        }
      })), o.length && (await this.joinAllSettled(o));
      for (const h of s) r(h.extension, h.options);
      a.length && (await this.joinAllSettled(a.map(h => this.removeExtension(h))));
    } catch (h) {
      const d = Le(h);
      for (const f of s) {
        try {
          f.cancel();
        } catch {}
        n.includes(f) || r(f.extension, f.options, d);
      }
      throw d;
    } finally {
      for (const h of s) this.uninstallingExtensions.delete(t(h.extension, h.options)) || this.logService.warn("Uninstallation task is not found in the cache", h.extension.identifier.id);
    }
  }
  checkForDependents(e, t, i) {
    for (const r of e) {
      const s = this.getDependents(r, t);
      if (s.length) {
        const n = s.filter(o => !e.some(a => j(a.identifier, o.identifier)));
        if (n.length) throw new Error(this.getDependentsErrorMessage(r, n, i));
      }
    }
  }
  getDependentsErrorMessage(e, t, i) {
    return i === e ? t.length === 1 ? y(1931, null, i.manifest.displayName || i.manifest.name, t[0].manifest.displayName || t[0].manifest.name) : t.length === 2 ? y(1932, null, i.manifest.displayName || i.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : y(1933, null, i.manifest.displayName || i.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : t.length === 1 ? y(1934, null, i.manifest.displayName || i.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name) : t.length === 2 ? y(1935, null, i.manifest.displayName || i.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : y(1936, null, i.manifest.displayName || i.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name);
  }
  getAllPackExtensionsToUninstall(e, t, i = []) {
    if (i.indexOf(e) !== -1) return [];
    i.push(e);
    const r = e.manifest.extensionPack ? e.manifest.extensionPack : [];
    if (r.length) {
      const s = t.filter(o => !o.isBuiltin && r.some(a => j({
          id: a
        }, o.identifier))),
        n = [];
      for (const o of s) n.push(...this.getAllPackExtensionsToUninstall(o, t, i));
      return [...s, ...n];
    }
    return [];
  }
  getDependents(e, t) {
    return t.filter(i => i.manifest.extensionDependencies && i.manifest.extensionDependencies.some(r => j({
      id: r
    }, e.identifier)));
  }
  async updateControlCache() {
    try {
      return this.logService.trace("ExtensionManagementService.updateControlCache"), await this.galleryService.getExtensionsControlManifest();
    } catch (e) {
      return this.logService.trace("ExtensionManagementService.refreshControlCache - failed to get extension control manifest", Z(e)), {
        malicious: [],
        deprecated: {},
        search: []
      };
    }
  }
};
Zl = C([E(0, qi), E(1, Vt), E(2, Tt), E(3, se), E(4, be), E(5, hr), E(6, Bt)], Zl);
function Le(e, t) {
  if (e instanceof De) return e;
  let i;
  return e instanceof yo ? i = new De(e.message, e.code === "DownloadFailedWriting" ? yp.DownloadFailedWriting : "Gallery") : i = new De(e.message, ii(e) ? "Cancelled" : t ?? "Internal"), i.stack = e.stack, i;
}
var w1 = class {
  constructor() {
    this.barrier = new co();
  }
  async waitUntilTaskIsFinished() {
    return await this.barrier.wait(), this.cancellablePromise;
  }
  run() {
    return this.cancellablePromise || (this.cancellablePromise = Ut(e => this.doRun(e))), this.barrier.open(), this.cancellablePromise;
  }
  cancel() {
    this.cancellablePromise || (this.cancellablePromise = Ut(e => new Promise((t, i) => {
      const r = e.onCancellationRequested(() => {
        r.dispose(), i(new We());
      });
    })), this.barrier.open()), this.cancellablePromise.cancel();
  }
};
function Gt(e, t) {
  return e ? P.revive(t ? t.transformIncoming(e) : e) : void 0;
}
function Zr(e, t) {
  return t ? t.transformOutgoingURI(e) : e;
}
function un(e, t) {
  t = t || a1;
  const i = e.manifest;
  return {
    ...l1({
      ...e,
      manifest: void 0
    }, t),
    manifest: i
  };
}
function hn(e, t) {
  return e?.profileLocation ? l1(e, t ?? a1) : e;
}
function dn(e, t) {
  return t ? og(e, i => i instanceof P ? t.transformOutgoingURI(i) : void 0) : e;
}