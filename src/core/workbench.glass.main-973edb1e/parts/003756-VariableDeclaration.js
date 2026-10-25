var ney = class extends Wno {
  constructor(t, e, n, i, r, s, o) {
    super(r, s), this.galleryService = t, this.telemetryService = e, this.uriIdentityService = n, this.logService = i, this.userDataProfilesService = o, this.lastReportTimestamp = 0, this.installingExtensions = new Map(), this.uninstallingExtensions = new Map(), this.disposeCancellationTokenSource = new Al(), this._onInstallExtension = this._register(new Ze()), this._onDidInstallExtensions = this._register(new Ze()), this._onUninstallExtension = this._register(new Ze()), this._onDidUninstallExtension = this._register(new Ze()), this._onDidUpdateExtensionMetadata = this._register(new Ze()), this.participants = [], this._register(On(() => {
      this.disposeCancellationTokenSource.cancel(), this.installingExtensions.forEach(({
        task: l
      }) => l.cancel()), this.uninstallingExtensions.forEach(l => l.cancel()), this.installingExtensions.clear(), this.uninstallingExtensions.clear();
    }));
    const a = async () => {
      const c = (await this.getInstalled()).some(u => u.identifier.id.toLowerCase() === "ms-python.vscode-pylance");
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
  async installFromGallery(t, e = {}) {
    try {
      const i = (await this.installGalleryExtensions([{
        extension: t,
        options: e
      }])).find(({
        identifier: r
      }) => Yc(r, t.identifier));
      if (i?.local) return i?.local;
      throw i?.error ? i.error : i ? new GB(`Install of extension ${t.identifier.id} finished without producing a local extension or error`, "Internal") : new GB(`Install of extension ${t.identifier.id} returned no result (another install may have been in progress and its outcome was not recorded)`, "Internal");
    } catch (n) {
      throw fWn(n);
    }
  }
  async installGalleryExtensions(t) {
    if (!this.galleryService.isEnabled()) throw new GB(D(1924, null), "NotAllowed");
    const e = [],
      n = [];
    return await Promise.allSettled(t.map(async ({
      extension: i,
      options: r
    }) => {
      try {
        const s = await this.checkAndGetCompatibleVersion(i, !!r?.installGivenVersion, !!r?.installPreReleaseVersion, r.productVersion ?? {
          version: this.productService.version,
          date: this.productService.date,
          vscodeVersion: this.productService.vscodeVersion
        });
        n.push({
          ...s,
          options: r
        });
      } catch (s) {
        e.push({
          identifier: i.identifier,
          operation: 2,
          source: i,
          error: s,
          profileLocation: r.profileLocation ?? this.getCurrentExtensionsManifestLocation()
        });
      }
    })), n.length && e.push(...(await this.installExtensions(n))), e;
  }
  async uninstall(t, e) {
    return this.logService.trace("ExtensionManagementService#uninstall", t.identifier.id), this.uninstallExtensions([{
      extension: t,
      options: e
    }]);
  }
  async toggleAppliationScope(t, e) {
    if (uUa(t.manifest) || t.isBuiltin) return t;
    if (t.isApplicationScoped) {
      let n = await this.updateMetadata(t, {
        isApplicationScoped: !1
      }, this.userDataProfilesService.defaultProfile.extensionsResource);
      this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) || (n = await this.copyExtension(t, this.userDataProfilesService.defaultProfile.extensionsResource, e));
      for (const i of this.userDataProfilesService.profiles) {
        const r = (await this.getInstalled(1, i.extensionsResource)).find(s => Yc(s.identifier, t.identifier));
        r ? this._onDidUpdateExtensionMetadata.fire({
          local: r,
          profileLocation: i.extensionsResource
        }) : this._onDidUninstallExtension.fire({
          identifier: t.identifier,
          profileLocation: i.extensionsResource
        });
      }
      return n;
    } else {
      const n = this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) ? await this.updateMetadata(t, {
        isApplicationScoped: !0
      }, this.userDataProfilesService.defaultProfile.extensionsResource) : await this.copyExtension(t, e, this.userDataProfilesService.defaultProfile.extensionsResource, {
        isApplicationScoped: !0
      });
      return this._onDidInstallExtensions.fire([{
        identifier: n.identifier,
        operation: 2,
        local: n,
        profileLocation: this.userDataProfilesService.defaultProfile.extensionsResource,
        applicationScoped: !0
      }]), n;
    }
  }
  getExtensionsControlManifest() {
    const t = new Date().getTime();
    return (!this.extensionsControlManifest || t - this.lastReportTimestamp > 1e3 * 60 * 5) && (this.extensionsControlManifest = this.updateControlCache(), this.lastReportTimestamp = t), this.extensionsControlManifest;
  }
  registerParticipant(t) {
    this.participants.push(t);
  }
  async resetPinnedStateForAllUserExtensions(t) {
    try {
      await this.joinAllSettled(this.userDataProfilesService.profiles.map(async e => {
        const n = await this.getInstalled(1, e.extensionsResource);
        await this.joinAllSettled(n.map(async i => {
          i.pinned !== t && (await this.updateMetadata(i, {
            pinned: t
          }, e.extensionsResource));
        }));
      }));
    } catch (e) {
      throw this.logService.error("Error while resetting pinned state for all user extensions", sg(e)), e;
    }
  }
  async installExtensions(t) {
    const e = new Map(),
      n = new Map(),
      i = [],
      r = [],
      s = [],
      o = (c, u) => `${Xwf.create(c).toString()}-${u.toString()}`,
      a = (c, u, d, h) => {
        if (!st.isUri(u)) {
          if (n.has(`${u.identifier.id.toLowerCase()}-${d.profileLocation.toString()}`)) return;
          const g = this.installingExtensions.get(o(u, d.profileLocation));
          if (g) {
            if (h && this.canWaitForTask(h, g.task)) {
              const _ = g.task.identifier;
              this.logService.info("Waiting for already requested installing extension", _.id, h.identifier.id, d.profileLocation.toString()), g.waitingTasks.push(h), i.push(sn.toPromise(sn.filter(this.onDidInstallExtensions, b => b.some(y => Yc(y.identifier, _)))).then(b => {
                if (this.logService.info("Finished waiting for already requested installing extension", _.id, h.identifier.id, d.profileLocation.toString()), !b.find(S => Yc(S.identifier, _))?.local) throw new Error(`Extension ${_.id} is not installed`);
              }));
            }
            return;
          }
        }
        const p = this.createInstallExtensionTask(c, u, d),
          f = `${CG(c.publisher, c.name)}-${d.profileLocation.toString()}`;
        n.set(f, {
          task: p,
          root: h
        }), this._onInstallExtension.fire({
          identifier: p.identifier,
          source: u,
          profileLocation: d.profileLocation
        }), this.logService.info("Installing extension:", p.identifier.id, d), st.isUri(u) || this.installingExtensions.set(o(u, d.profileLocation), {
          task: p,
          waitingTasks: []
        });
      };
    try {
      for (const {
        manifest: u,
        extension: d,
        options: h
      } of t) {
        const p = h.isApplicationScoped || h.isBuiltin || uUa(u),
          f = {
            ...h,
            installOnlyNewlyAddedFromExtensionPack: h.installOnlyNewlyAddedFromExtensionPack ?? !st.isUri(d),
            isApplicationScoped: p,
            profileLocation: p ? this.userDataProfilesService.defaultProfile.extensionsResource : h.profileLocation ?? this.getCurrentExtensionsManifestLocation(),
            productVersion: h.productVersion ?? {
              version: this.productService.version,
              date: this.productService.date,
              vscodeVersion: this.productService.vscodeVersion
            }
          },
          g = st.isUri(d) ? void 0 : this.installingExtensions.get(o(d, f.profileLocation));
        if (g) {
          this.logService.info("Extension is already requested to install", g.task.identifier.id, f.profileLocation.toString());
          const _ = g.task,
            b = _.identifier,
            y = `${b.id.toLowerCase()}-${f.profileLocation.toString()}`;
          if (!n.has(y)) {
            const S = f.profileLocation,
              k = I => Yc(I.identifier, b) && this.uriIdentityService.extUri.isEqual(I.profileLocation, S),
              w = new Pt(),
              T = sn.toPromise(sn.filter(this.onDidInstallExtensions, I => I.some(k), w), w);
            r.push((async () => {
              let I;
              try {
                await _.waitUntilTaskIsFinished();
                const P = (await zN(T, this.disposeCancellationTokenSource.token)).find(k);
                P && (I = {
                  ...P,
                  profileLocation: S
                });
              } catch (A) {
                I = {
                  error: fWn(A),
                  identifier: b,
                  operation: _.operation,
                  source: _.source,
                  context: _.options.context,
                  profileLocation: S,
                  applicationScoped: f.isApplicationScoped
                };
              } finally {
                w.dispose();
              }
              I && s.push(I);
            })());
          }
        } else a(u, d, f, void 0);
      }
      await Promise.all([...n.values()].map(async ({
        task: u
      }) => {
        if (u.options.donotIncludePackAndDependencies) this.logService.info("Installing the extension without checking dependencies and pack", u.identifier.id);else try {
          const d = await this.getAllDepsAndPackExtensions(u.identifier, u.manifest, !!u.options.installOnlyNewlyAddedFromExtensionPack, !!u.options.installPreReleaseVersion, u.options.productVersion, st.isUri(u.source) ? void 0 : u.source.queryContext),
            h = await this.getInstalled(void 0, u.options.profileLocation, u.options.productVersion),
            p = {
              ...u.options,
              context: {
                ...u.options.context,
                [bil]: !0
              }
            };
          for (const {
            gallery: f,
            manifest: g
          } of Tk(d, ({
            gallery: _
          }) => _.identifier.id)) {
            const _ = h.find(b => Yc(b.identifier, f.identifier));
            _ && _.isApplicationScoped === !!p.isApplicationScoped || a(g, f, p, u);
          }
        } catch (d) {
          if (st.isUri(u.source)) TC(u.manifest.extensionDependencies) && this.logService.warn("Cannot install dependencies of extension:", u.identifier.id, d.message), TC(u.manifest.extensionPack) && this.logService.warn("Cannot install packed extensions of extension:", u.identifier.id, d.message);else throw this.logService.error("Error while preparing to install dependencies and extension packs of the extension:", u.identifier.id), d;
        }
      }));
      const c = await this.getOtherProfilesToUpdateExtension([...n.values()].map(({
        task: u
      }) => u));
      for (const [u, d] of c) a(d.manifest, d.source, {
        ...d.options,
        profileLocation: u
      }, void 0);
      await this.joinAllSettled([...n.entries()].map(async ([u, {
        task: d
      }]) => {
        let h;
        try {
          h = await d.run(), await this.joinAllSettled(this.participants.map(p => p.postInstall(h, d.source, d.options, Qs.None)), "PostInstall");
        } catch (p) {
          const f = fWn(p);
          throw e.set(u, {
            error: f,
            identifier: d.identifier,
            operation: d.operation,
            source: d.source,
            context: d.options.context,
            profileLocation: d.options.profileLocation,
            applicationScoped: d.options.isApplicationScoped
          }), this.logService.error("Error while installing the extension", d.identifier.id, sg(f), d.options.profileLocation.toString()), f;
        }
        if (!st.isUri(d.source) && ih && d.operation !== 3) try {
          await this.galleryService.reportStatistic(h.manifest.publisher, h.manifest.name, h.manifest.version, "install");
        } catch {}
        e.set(u, {
          local: h,
          identifier: d.identifier,
          operation: d.operation,
          source: d.source,
          context: d.options.context,
          profileLocation: d.options.profileLocation,
          applicationScoped: h.isApplicationScoped
        });
      })), i.length && (await this.joinAllSettled(i));
    } catch (c) {
      const u = (p, f, g) => {
          const _ = [];
          p.manifest.extensionDependencies?.length && _.push(...p.manifest.extensionDependencies), p.manifest.extensionPack?.length && _.push(...p.manifest.extensionPack);
          for (const b of _) {
            if (g.includes(b.toLowerCase())) continue;
            g.push(b.toLowerCase());
            const y = e.get(`${b.toLowerCase()}-${f.toString()}`);
            y?.local && (g = u(y.local, f, g));
          }
          return g;
        },
        d = p => ({
          identifier: p.identifier,
          operation: 2,
          source: p.source,
          context: p.options.context,
          profileLocation: p.options.profileLocation,
          error: c
        }),
        h = [];
      for (const [p, {
        task: f,
        root: g
      }] of n) {
        const _ = e.get(p);
        _ ? _.local && g && !e.get(`${g.identifier.id.toLowerCase()}-${f.options.profileLocation.toString()}`)?.local && (h.push(this.createUninstallExtensionTask(_.local, {
          versionOnly: !0,
          profileLocation: f.options.profileLocation
        })), e.set(p, d(f))) : (f.cancel(), e.set(p, d(f)));
      }
      for (const [p, {
        task: f
      }] of n) {
        const g = e.get(p);
        if (!g?.local || f.options.donotIncludePackAndDependencies) continue;
        u(g.local, f.options.profileLocation, [g.local.identifier.id.toLowerCase()]).slice(1).some(b => n.has(`${b.toLowerCase()}-${f.options.profileLocation.toString()}`) && !e.get(`${b.toLowerCase()}-${f.options.profileLocation.toString()}`)?.local) && (h.push(this.createUninstallExtensionTask(g.local, {
          versionOnly: !0,
          profileLocation: f.options.profileLocation
        })), e.set(p, d(f)));
      }
      h.length && (await Promise.allSettled(h.map(async p => {
        try {
          await p.run(), this.logService.info("Rollback: Uninstalled extension", p.extension.identifier.id);
        } catch (f) {
          this.logService.warn("Rollback: Error while uninstalling extension", p.extension.identifier.id, sg(f));
        }
      })));
    } finally {
      for (const {
        task: c
      } of n.values()) c.source && !st.isUri(c.source) && this.installingExtensions.delete(o(c.source, c.options.profileLocation));
    }
    const l = [...e.values()];
    for (const c of l) c.local && this.logService.info("Extension installed successfully:", c.identifier.id, c.profileLocation.toString());
    return this._onDidInstallExtensions.fire(l), r.length && (await Promise.allSettled(r)), [...l, ...s];
  }
  async getOtherProfilesToUpdateExtension(t) {
    const e = [],
      n = new od();
    for (const i of t) if (!(i.operation !== 3 || i.options.isApplicationScoped || i.options.pinned || i.options.installGivenVersion || st.isUri(i.source))) for (const r of this.userDataProfilesService.profiles) {
      if (this.uriIdentityService.extUri.isEqual(r.extensionsResource, i.options.profileLocation)) continue;
      let s = n.get(r.extensionsResource);
      s || (s = await this.getInstalled(1, r.extensionsResource), n.set(r.extensionsResource, s));
      const o = s.find(a => Yc(a.identifier, i.identifier));
      o && !o.pinned && e.push([r.extensionsResource, i]);
    }
    return e;
  }
  canWaitForTask(t, e) {
    for (const [, {
      task: n,
      waitingTasks: i
    }] of this.installingExtensions.entries()) if (n === t && (i.includes(e) || i.some(r => this.canWaitForTask(r, e))) || n === e && i[0] && !this.canWaitForTask(t, i[0])) return !1;
    return !0;
  }
  async joinAllSettled(t, e) {
    const n = [],
      i = [],
      r = await Promise.allSettled(t);
    for (const o of r) o.status === "fulfilled" ? n.push(o.value) : i.push(fWn(o.reason, e));
    if (!i.length) return n;
    if (i.length === 1) throw i[0];
    let s = new GB("", "Unknown");
    for (const o of i) s = new GB(s.message ? `${s.message}, ${o.message}` : o.message, o.code !== "Unknown" && o.code !== "Internal" ? o.code : s.code);
    throw s;
  }
  async getAllDepsAndPackExtensions(t, e, n, i, r, s) {
    if (!this.galleryService.isEnabled()) return [];
    const o = [],
      a = [],
      l = async (c, u) => {
        o.push(c);
        let d = u.extensionDependencies || [];
        const h = [...d];
        if (u.extensionPack) for (const p of u.extensionPack) h.every(f => !Yc({
          id: f
        }, {
          id: p
        })) && h.push(p);
        if (h.length) {
          const p = h.filter(f => o.every(g => !Yc(g, {
            id: f
          })));
          if (p.length) {
            const f = await this.galleryService.getExtensions(p.map(g => ({
              id: g,
              preRelease: i
            })), {}, Qs.None, s);
            for (const g of f) {
              if (o.find(y => Yc(y, g.identifier))) continue;
              const _ = d.some(y => Yc({
                id: y
              }, g.identifier));
              let b;
              try {
                b = await this.checkAndGetCompatibleVersion(g, !1, i, r);
              } catch (y) {
                if (_) throw y;
                this.logService.info("Skipping the packed extension as it cannot be installed", g.identifier.id, sg(y));
                continue;
              }
              a.push({
                gallery: b.extension,
                manifest: b.manifest
              }), await l(b.extension.identifier, b.manifest);
            }
          }
        }
      };
    return await l(t, e), a;
  }
  async checkAndGetCompatibleVersion(t, e, n, i) {
    let r;
    const s = await this.getExtensionsControlManifest();
    if (Apl(t.identifier, s.malicious)) throw new GB(D(1925, null, t.identifier.id), "Malicious");
    const o = s.deprecated[t.identifier.id.toLowerCase()];
    if (o?.extension?.autoMigrate) {
      if (this.logService.info(`The '${t.identifier.id}' extension is deprecated, fetching the compatible '${o.extension.id}' extension instead.`), r = (await this.galleryService.getExtensions([{
        id: o.extension.id,
        preRelease: o.extension.preRelease
      }], {
        targetPlatform: await this.getTargetPlatform(),
        compatible: !0,
        productVersion: i
      }, Qs.None))[0], !r) throw new GB(D(1926, null, t.identifier.id, o.extension.id), "Deprecated");
    } else {
      if ((await this.canInstall(t)) !== !0) {
        const l = await this.getTargetPlatform();
        throw new GB(D(1927, null, t.identifier.id, this.productService.nameLong, vil(l)), "IncompatibleTargetPlatform");
      }
      if (r = await this.getCompatibleVersion(t, e, n, i), !r) {
        const l = [];
        throw WFi(t.properties.enabledApiProposals ?? [], l) ? !n && t.properties.isPreReleaseVersion && (await this.galleryService.getExtensions([t.identifier], {}, Qs.None, t.queryContext))[0] ? new GB(D(1929, null, t.displayName ?? t.identifier.id), "ReleaseVersionNotFound") : new GB(D(1930, null, t.identifier.id, this.productService.nameLong, this.productService.version, this.productService.vscodeVersion), "Incompatible") : new GB(D(1928, null, t.displayName ?? t.identifier.id, l[0]), "IncompatibleApi");
      }
    }
    this.logService.info("Getting Manifest...", r.identifier.id);
    const a = await this.galleryService.getManifest(r, Qs.None);
    if (a === null) throw new GB(`Missing manifest for extension ${r.identifier.id}`, "Invalid");
    if (a.version !== r.version) throw new GB(`Cannot install '${r.identifier.id}' extension because of version mismatch in Marketplace`, "Invalid");
    return {
      extension: r,
      manifest: a
    };
  }
  async getCompatibleVersion(t, e, n, i) {
    const r = await this.getTargetPlatform();
    let s = null;
    return !e && t.hasPreReleaseVersion && t.properties.isPreReleaseVersion !== n && (s = (await this.galleryService.getExtensions([{
      ...t.identifier,
      preRelease: n
    }], {
      targetPlatform: r,
      compatible: !0,
      productVersion: i
    }, Qs.None, t.queryContext)).filter(o => this.galleryService.minMaxExtensionVersionFilter(o))[0] || null), !s && (await this.galleryService.isExtensionCompatible(t, n, r, i)) && (s = t), s || (e ? s = (await this.galleryService.getExtensions([{
      ...t.identifier,
      version: t.version
    }], {
      targetPlatform: r,
      compatible: !0,
      productVersion: i
    }, Qs.None, t.queryContext)).filter(o => this.galleryService.minMaxExtensionVersionFilter(o))[0] || null : s = await this.galleryService.getCompatibleExtension(t, n, r, i)), s;
  }
  async uninstallExtensions(t) {
    const e = (u, d) => `${u.identifier.id.toLowerCase()}${d.versionOnly ? `-${u.manifest.version}` : ""}@${d.profileLocation.toString()}`,
      n = (u, d) => {
        const h = this.createUninstallExtensionTask(u, d);
        return this.uninstallingExtensions.set(e(h.extension, d), h), this.logService.info("Uninstalling extension from the profile:", `${u.identifier.id}@${u.manifest.version}`, d.profileLocation.toString()), this._onUninstallExtension.fire({
          identifier: u.identifier,
          profileLocation: d.profileLocation,
          applicationScoped: u.isApplicationScoped
        }), h;
      },
      i = (u, d, h) => {
        h ? this.logService.error("Failed to uninstall extension from the profile:", `${u.identifier.id}@${u.manifest.version}`, d.profileLocation.toString(), h.message) : this.logService.info("Successfully uninstalled extension from the profile", `${u.identifier.id}@${u.manifest.version}`, d.profileLocation.toString()), this._onDidUninstallExtension.fire({
          identifier: u.identifier,
          error: h?.code,
          profileLocation: d.profileLocation,
          applicationScoped: u.isApplicationScoped
        });
      },
      r = [],
      s = [],
      o = [],
      a = [],
      l = new od(),
      c = async u => {
        let d = l.get(u);
        return d || l.set(u, d = await this.getInstalled(1, u)), d;
      };
    for (const {
      extension: u,
      options: d
    } of t) {
      const h = {
          ...d,
          profileLocation: u.isApplicationScoped ? this.userDataProfilesService.defaultProfile.extensionsResource : d?.profileLocation ?? this.getCurrentExtensionsManifestLocation()
        },
        p = this.uninstallingExtensions.get(e(u, h));
      if (p ? (this.logService.info("Extensions is already requested to uninstall", u.identifier.id), o.push(p.waitUntilTaskIsFinished())) : r.push(n(u, h)), h.remove) {
        a.push(u);
        for (const f of this.userDataProfilesService.profiles) {
          if (this.uriIdentityService.extUri.isEqual(f.extensionsResource, h.profileLocation)) continue;
          const _ = (await c(f.extensionsResource)).find(b => Yc(b.identifier, u.identifier));
          if (_) {
            const b = {
                ...h,
                profileLocation: f.extensionsResource
              },
              y = this.uninstallingExtensions.get(e(_, b));
            y ? (this.logService.info("Extensions is already requested to uninstall", _.identifier.id), o.push(y.waitUntilTaskIsFinished())) : r.push(n(_, b));
          }
        }
      }
    }
    try {
      for (const u of r.slice(0)) {
        const d = await c(u.options.profileLocation);
        if (u.options.donotIncludePack) this.logService.info("Uninstalling the extension without including packed extension", `${u.extension.identifier.id}@${u.extension.manifest.version}`);else {
          const h = this.getAllPackExtensionsToUninstall(u.extension, d);
          for (const p of h) this.uninstallingExtensions.has(e(p, u.options)) ? this.logService.info("Extensions is already requested to uninstall", p.identifier.id) : r.push(n(p, u.options));
        }
        u.options.donotCheckDependents ? this.logService.info("Uninstalling the extension without checking dependents", `${u.extension.identifier.id}@${u.extension.manifest.version}`) : this.checkForDependents(r.map(h => h.extension), d, u.extension);
      }
      await this.joinAllSettled(r.map(async u => {
        try {
          if (await u.run(), await this.joinAllSettled(this.participants.map(d => d.postUninstall(u.extension, u.options, Qs.None))), u.extension.identifier.uuid) try {
            await this.galleryService.reportStatistic(u.extension.manifest.publisher, u.extension.manifest.name, u.extension.manifest.version, "uninstall");
          } catch {}
        } catch (d) {
          const h = fWn(d);
          throw i(u.extension, u.options, h), h;
        } finally {
          s.push(u);
        }
      })), o.length && (await this.joinAllSettled(o));
      for (const u of r) i(u.extension, u.options);
      a.length && (await this.joinAllSettled(a.map(u => this.removeExtension(u))));
    } catch (u) {
      const d = fWn(u);
      for (const h of r) {
        try {
          h.cancel();
        } catch {}
        s.includes(h) || i(h.extension, h.options, d);
      }
      throw d;
    } finally {
      for (const u of r) this.uninstallingExtensions.delete(e(u.extension, u.options)) || this.logService.warn("Uninstallation task is not found in the cache", u.extension.identifier.id);
    }
  }
  checkForDependents(t, e, n) {
    for (const i of t) {
      const r = this.getDependents(i, e);
      if (r.length) {
        const s = r.filter(o => !t.some(a => Yc(a.identifier, o.identifier)));
        if (s.length) throw new Error(this.getDependentsErrorMessage(i, s, n));
      }
    }
  }
  getDependentsErrorMessage(t, e, n) {
    return n === t ? e.length === 1 ? D(1931, null, n.manifest.displayName || n.manifest.name, e[0].manifest.displayName || e[0].manifest.name) : e.length === 2 ? D(1932, null, n.manifest.displayName || n.manifest.name, e[0].manifest.displayName || e[0].manifest.name, e[1].manifest.displayName || e[1].manifest.name) : D(1933, null, n.manifest.displayName || n.manifest.name, e[0].manifest.displayName || e[0].manifest.name, e[1].manifest.displayName || e[1].manifest.name) : e.length === 1 ? D(1934, null, n.manifest.displayName || n.manifest.name, t.manifest.displayName || t.manifest.name, e[0].manifest.displayName || e[0].manifest.name) : e.length === 2 ? D(1935, null, n.manifest.displayName || n.manifest.name, t.manifest.displayName || t.manifest.name, e[0].manifest.displayName || e[0].manifest.name, e[1].manifest.displayName || e[1].manifest.name) : D(1936, null, n.manifest.displayName || n.manifest.name, t.manifest.displayName || t.manifest.name, e[0].manifest.displayName || e[0].manifest.name, e[1].manifest.displayName || e[1].manifest.name);
  }
  getAllPackExtensionsToUninstall(t, e, n = []) {
    if (n.indexOf(t) !== -1) return [];
    n.push(t);
    const i = t.manifest.extensionPack ? t.manifest.extensionPack : [];
    if (i.length) {
      const r = e.filter(o => !o.isBuiltin && i.some(a => Yc({
          id: a
        }, o.identifier))),
        s = [];
      for (const o of r) s.push(...this.getAllPackExtensionsToUninstall(o, e, n));
      return [...r, ...s];
    }
    return [];
  }
  getDependents(t, e) {
    return e.filter(n => n.manifest.extensionDependencies && n.manifest.extensionDependencies.some(i => Yc({
      id: i
    }, t.identifier)));
  }
  async updateControlCache() {
    try {
      return this.logService.trace("ExtensionManagementService.updateControlCache"), await this.galleryService.getExtensionsControlManifest();
    } catch (t) {
      return this.logService.trace("ExtensionManagementService.refreshControlCache - failed to get extension control manifest", sg(t)), {
        malicious: [],
        deprecated: {},
        search: []
      };
    }
  }
};
ney = Ae([F(0, $D), F(1, Ov), F(2, rh), F(3, Ni), F(4, _c), F(5, Yae), F(6, dP)], ney);
function fWn(t, e) {
  if (t instanceof GB) return t;
  let n;
  return t instanceof PEi ? n = new GB(t.message, t.code === "DownloadFailedWriting" ? yil.DownloadFailedWriting : "Gallery") : n = new GB(t.message, Ra(t) ? "Cancelled" : e ?? "Internal"), n.stack = t.stack, n;
}
function lZe(t, e) {
  e = e || $XE;
  const n = t.manifest;
  return {
    ...HXE({
      ...t,
      manifest: void 0
    }, e),
    manifest: n
  };
}
var XDx = class extends Wno {
  constructor(t, e, n) {
    super(e, n), this.channel = t, this._onInstallExtension = this._register(new Ze()), this._onDidInstallExtensions = this._register(new Ze()), this._onUninstallExtension = this._register(new Ze()), this._onDidUninstallExtension = this._register(new Ze()), this._onDidUpdateExtensionMetadata = this._register(new Ze()), this._register(this.channel.listen("onInstallExtension")(i => this.onInstallExtensionEvent({
      ...i,
      source: this.isUriComponents(i.source) ? st.revive(i.source) : i.source,
      profileLocation: st.revive(i.profileLocation)
    }))), this._register(this.channel.listen("onDidInstallExtensions")(i => this.onDidInstallExtensionsEvent(i.map(r => ({
      ...r,
      local: r.local ? lZe(r.local, null) : r.local,
      source: this.isUriComponents(r.source) ? st.revive(r.source) : r.source,
      profileLocation: st.revive(r.profileLocation)
    }))))), this._register(this.channel.listen("onUninstallExtension")(i => this.onUninstallExtensionEvent({
      ...i,
      profileLocation: st.revive(i.profileLocation)
    }))), this._register(this.channel.listen("onDidUninstallExtension")(i => this.onDidUninstallExtensionEvent({
      ...i,
      profileLocation: st.revive(i.profileLocation)
    }))), this._register(this.channel.listen("onDidUpdateExtensionMetadata")(i => this.onDidUpdateExtensionMetadataEvent({
      profileLocation: st.revive(i.profileLocation),
      local: lZe(i.local, null)
    })));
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
  onInstallExtensionEvent(t) {
    this._onInstallExtension.fire(t);
  }
  onDidInstallExtensionsEvent(t) {
    this._onDidInstallExtensions.fire(t);
  }
  onUninstallExtensionEvent(t) {
    this._onUninstallExtension.fire(t);
  }
  onDidUninstallExtensionEvent(t) {
    this._onDidUninstallExtension.fire(t);
  }
  onDidUpdateExtensionMetadataEvent(t) {
    this._onDidUpdateExtensionMetadata.fire(t);
  }
  isUriComponents(t) {
    return t ? typeof t.path == "string" && typeof t.scheme == "string" : !1;
  }
  getTargetPlatform() {
    return this._targetPlatformPromise || (this._targetPlatformPromise = this.channel.call("getTargetPlatform")), this._targetPlatformPromise;
  }
  zip(t) {
    return Promise.resolve(this.channel.call("zip", [t]).then(e => st.revive(e)));
  }
  install(t, e) {
    return Promise.resolve(this.channel.call("install", [t, e])).then(n => lZe(n, null));
  }
  installFromLocation(t, e) {
    return Promise.resolve(this.channel.call("installFromLocation", [t, e])).then(n => lZe(n, null));
  }
  async installExtensionsFromProfile(t, e, n) {
    return (await this.channel.call("installExtensionsFromProfile", [t, e, n])).map(r => lZe(r, null));
  }
  getManifest(t) {
    return Promise.resolve(this.channel.call("getManifest", [t]));
  }
  installFromGallery(t, e) {
    return Promise.resolve(this.channel.call("installFromGallery", [t, e])).then(n => lZe(n, null));
  }
  async installGalleryExtensions(t) {
    return (await this.channel.call("installGalleryExtensions", [t])).map(n => ({
      ...n,
      local: n.local ? lZe(n.local, null) : n.local,
      source: this.isUriComponents(n.source) ? st.revive(n.source) : n.source,
      profileLocation: st.revive(n.profileLocation)
    }));
  }
  uninstall(t, e) {
    if (t.isWorkspaceScoped) throw new Error("Cannot uninstall a workspace extension");
    return Promise.resolve(this.channel.call("uninstall", [t, e]));
  }
  uninstallExtensions(t) {
    if (t.some(e => e.extension.isWorkspaceScoped)) throw new Error("Cannot uninstall a workspace extension");
    return Promise.resolve(this.channel.call("uninstallExtensions", [t]));
  }
  getInstalled(t = null, e, n) {
    return Promise.resolve(this.channel.call("getInstalled", [t, e, n])).then(i => i.map(r => lZe(r, null)));
  }
  updateMetadata(t, e, n) {
    return Promise.resolve(this.channel.call("updateMetadata", [t, e, n])).then(i => lZe(i, null));
  }
  resetPinnedStateForAllUserExtensions(t) {
    return this.channel.call("resetPinnedStateForAllUserExtensions", [t]);
  }
  toggleAppliationScope(t, e) {
    return this.channel.call("toggleAppliationScope", [t, e]).then(n => lZe(n, null));
  }
  copyExtensions(t, e) {
    return this.channel.call("copyExtensions", [t, e]);
  }
  getExtensionsControlManifest() {
    return Promise.resolve(this.channel.call("getExtensionsControlManifest"));
  }
  async download(t, e, n) {
    const i = await this.channel.call("download", [t, e, n]);
    return st.revive(i);
  }
  async cleanUp() {
    return this.channel.call("cleanUp");
  }
  async computeExtensionHash(t) {
    return this.channel.call("computeExtensionHash", [t]);
  }
  registerParticipant() {
    throw new Error("Not Supported");
  }
};
qt(), ho(), Da();