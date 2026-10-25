var lWm = class extends VMr {
  constructor(e, t, n, i, r, s, o) {
    super(r, s), this.galleryService = e, this.telemetryService = t, this.uriIdentityService = n, this.logService = i, this.userDataProfilesService = o, this.lastReportTimestamp = 0, this.installingExtensions = new Map(), this.uninstallingExtensions = new Map(), this.disposeCancellationTokenSource = new So(), this._onInstallExtension = this._register(new be()), this._onDidInstallExtensions = this._register(new be()), this._onUninstallExtension = this._register(new be()), this._onDidUninstallExtension = this._register(new be()), this._onDidUpdateExtensionMetadata = this._register(new be()), this.participants = [], this._register(en(() => {
      this.disposeCancellationTokenSource.cancel(), this.installingExtensions.forEach(({
        task: c
      }) => c.cancel()), this.uninstallingExtensions.forEach(c => c.cancel()), this.installingExtensions.clear(), this.uninstallingExtensions.clear();
    }));
    const a = async () => {
      const l = (await this.getInstalled()).some(u => u.identifier.id.toLowerCase() === "ms-python.vscode-pylance");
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
      const i = (await this.installGalleryExtensions([{
        extension: e,
        options: t
      }])).find(({
        identifier: r
      }) => Ao(r, e.identifier));
      if (i?.local) return i?.local;
      throw i?.error ? i.error : i ? new xF(`Install of extension ${e.identifier.id} finished without producing a local extension or error`, "Internal") : new xF(`Install of extension ${e.identifier.id} returned no result (another install may have been in progress and its outcome was not recorded)`, "Internal");
    } catch (n) {
      throw Jon(n);
    }
  }
  async installGalleryExtensions(e) {
    if (!this.galleryService.isEnabled()) throw new xF(k(1924, null), "NotAllowed");
    const t = [],
      n = [];
    return await Promise.allSettled(e.map(async ({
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
        t.push({
          identifier: i.identifier,
          operation: 2,
          source: i,
          error: s,
          profileLocation: r.profileLocation ?? this.getCurrentExtensionsManifestLocation()
        });
      }
    })), n.length && t.push(...(await this.installExtensions(n))), t;
  }
  async uninstall(e, t) {
    return this.logService.trace("ExtensionManagementService#uninstall", e.identifier.id), this.uninstallExtensions([{
      extension: e,
      options: t
    }]);
  }
  async toggleAppliationScope(e, t) {
    if (BHi(e.manifest) || e.isBuiltin) return e;
    if (e.isApplicationScoped) {
      let n = await this.updateMetadata(e, {
        isApplicationScoped: !1
      }, this.userDataProfilesService.defaultProfile.extensionsResource);
      this.uriIdentityService.extUri.isEqual(t, this.userDataProfilesService.defaultProfile.extensionsResource) || (n = await this.copyExtension(e, this.userDataProfilesService.defaultProfile.extensionsResource, t));
      for (const i of this.userDataProfilesService.profiles) {
        const r = (await this.getInstalled(1, i.extensionsResource)).find(s => Ao(s.identifier, e.identifier));
        r ? this._onDidUpdateExtensionMetadata.fire({
          local: r,
          profileLocation: i.extensionsResource
        }) : this._onDidUninstallExtension.fire({
          identifier: e.identifier,
          profileLocation: i.extensionsResource
        });
      }
      return n;
    } else {
      const n = this.uriIdentityService.extUri.isEqual(t, this.userDataProfilesService.defaultProfile.extensionsResource) ? await this.updateMetadata(e, {
        isApplicationScoped: !0
      }, this.userDataProfilesService.defaultProfile.extensionsResource) : await this.copyExtension(e, t, this.userDataProfilesService.defaultProfile.extensionsResource, {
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
    const e = new Date().getTime();
    return (!this.extensionsControlManifest || e - this.lastReportTimestamp > 1e3 * 60 * 5) && (this.extensionsControlManifest = this.updateControlCache(), this.lastReportTimestamp = e), this.extensionsControlManifest;
  }
  registerParticipant(e) {
    this.participants.push(e);
  }
  async resetPinnedStateForAllUserExtensions(e) {
    try {
      await this.joinAllSettled(this.userDataProfilesService.profiles.map(async t => {
        const n = await this.getInstalled(1, t.extensionsResource);
        await this.joinAllSettled(n.map(async i => {
          i.pinned !== e && (await this.updateMetadata(i, {
            pinned: e
          }, t.extensionsResource));
        }));
      }));
    } catch (t) {
      throw this.logService.error("Error while resetting pinned state for all user extensions", Wm(t)), t;
    }
  }
  async installExtensions(e) {
    const t = new Map(),
      n = new Map(),
      i = [],
      r = [],
      s = [],
      o = (l, u) => `${tRh.create(l).toString()}-${u.toString()}`,
      a = (l, u, h, p) => {
        if (!Ae.isUri(u)) {
          if (n.has(`${u.identifier.id.toLowerCase()}-${h.profileLocation.toString()}`)) return;
          const v = this.installingExtensions.get(o(u, h.profileLocation));
          if (v) {
            if (p && this.canWaitForTask(p, v.task)) {
              const b = v.task.identifier;
              this.logService.info("Waiting for already requested installing extension", b.id, p.identifier.id, h.profileLocation.toString()), v.waitingTasks.push(p), i.push(It.toPromise(It.filter(this.onDidInstallExtensions, y => y.some(w => Ao(w.identifier, b)))).then(y => {
                if (this.logService.info("Finished waiting for already requested installing extension", b.id, p.identifier.id, h.profileLocation.toString()), !y.find(E => Ao(E.identifier, b))?.local) throw new Error(`Extension ${b.id} is not installed`);
              }));
            }
            return;
          }
        }
        const g = this.createInstallExtensionTask(l, u, h),
          f = `${b4(l.publisher, l.name)}-${h.profileLocation.toString()}`;
        n.set(f, {
          task: g,
          root: p
        }), this._onInstallExtension.fire({
          identifier: g.identifier,
          source: u,
          profileLocation: h.profileLocation
        }), this.logService.info("Installing extension:", g.identifier.id, h), Ae.isUri(u) || this.installingExtensions.set(o(u, h.profileLocation), {
          task: g,
          waitingTasks: []
        });
      };
    try {
      for (const {
        manifest: u,
        extension: h,
        options: p
      } of e) {
        const g = p.isApplicationScoped || p.isBuiltin || BHi(u),
          f = {
            ...p,
            installOnlyNewlyAddedFromExtensionPack: p.installOnlyNewlyAddedFromExtensionPack ?? !Ae.isUri(h),
            isApplicationScoped: g,
            profileLocation: g ? this.userDataProfilesService.defaultProfile.extensionsResource : p.profileLocation ?? this.getCurrentExtensionsManifestLocation(),
            productVersion: p.productVersion ?? {
              version: this.productService.version,
              date: this.productService.date,
              vscodeVersion: this.productService.vscodeVersion
            }
          },
          v = Ae.isUri(h) ? void 0 : this.installingExtensions.get(o(h, f.profileLocation));
        if (v) {
          this.logService.info("Extension is already requested to install", v.task.identifier.id, f.profileLocation.toString());
          const b = v.task,
            y = b.identifier,
            w = `${y.id.toLowerCase()}-${f.profileLocation.toString()}`;
          if (!n.has(w)) {
            const E = f.profileLocation,
              x = D => Ao(D.identifier, y) && this.uriIdentityService.extUri.isEqual(D.profileLocation, E),
              A = new We(),
              M = It.toPromise(It.filter(this.onDidInstallExtensions, D => D.some(x), A), A);
            r.push((async () => {
              let D;
              try {
                await b.waitUntilTaskIsFinished();
                const O = (await BP(M, this.disposeCancellationTokenSource.token)).find(x);
                O && (D = {
                  ...O,
                  profileLocation: E
                });
              } catch (L) {
                D = {
                  error: Jon(L),
                  identifier: y,
                  operation: b.operation,
                  source: b.source,
                  context: b.options.context,
                  profileLocation: E,
                  applicationScoped: f.isApplicationScoped
                };
              } finally {
                A.dispose();
              }
              D && s.push(D);
            })());
          }
        } else a(u, h, f, void 0);
      }
      await Promise.all([...n.values()].map(async ({
        task: u
      }) => {
        if (u.options.donotIncludePackAndDependencies) this.logService.info("Installing the extension without checking dependencies and pack", u.identifier.id);else try {
          const h = await this.getAllDepsAndPackExtensions(u.identifier, u.manifest, !!u.options.installOnlyNewlyAddedFromExtensionPack, !!u.options.installPreReleaseVersion, u.options.productVersion, Ae.isUri(u.source) ? void 0 : u.source.queryContext),
            p = await this.getInstalled(void 0, u.options.profileLocation, u.options.productVersion),
            g = {
              ...u.options,
              context: {
                ...u.options.context,
                [TSo]: !0
              }
            };
          for (const {
            gallery: f,
            manifest: v
          } of eg(h, ({
            gallery: b
          }) => b.identifier.id)) {
            const b = p.find(y => Ao(y.identifier, f.identifier));
            b && b.isApplicationScoped === !!g.isApplicationScoped || a(v, f, g, u);
          }
        } catch (h) {
          if (Ae.isUri(u.source)) iy(u.manifest.extensionDependencies) && this.logService.warn("Cannot install dependencies of extension:", u.identifier.id, h.message), iy(u.manifest.extensionPack) && this.logService.warn("Cannot install packed extensions of extension:", u.identifier.id, h.message);else throw this.logService.error("Error while preparing to install dependencies and extension packs of the extension:", u.identifier.id), h;
        }
      }));
      const l = await this.getOtherProfilesToUpdateExtension([...n.values()].map(({
        task: u
      }) => u));
      for (const [u, h] of l) a(h.manifest, h.source, {
        ...h.options,
        profileLocation: u
      }, void 0);
      await this.joinAllSettled([...n.entries()].map(async ([u, {
        task: h
      }]) => {
        let p;
        try {
          p = await h.run(), await this.joinAllSettled(this.participants.map(g => g.postInstall(p, h.source, h.options, ur.None)), "PostInstall");
        } catch (g) {
          const f = Jon(g);
          throw t.set(u, {
            error: f,
            identifier: h.identifier,
            operation: h.operation,
            source: h.source,
            context: h.options.context,
            profileLocation: h.options.profileLocation,
            applicationScoped: h.options.isApplicationScoped
          }), this.logService.error("Error while installing the extension", h.identifier.id, Wm(f), h.options.profileLocation.toString()), f;
        }
        if (!Ae.isUri(h.source) && Fl && h.operation !== 3) try {
          await this.galleryService.reportStatistic(p.manifest.publisher, p.manifest.name, p.manifest.version, "install");
        } catch {}
        t.set(u, {
          local: p,
          identifier: h.identifier,
          operation: h.operation,
          source: h.source,
          context: h.options.context,
          profileLocation: h.options.profileLocation,
          applicationScoped: p.isApplicationScoped
        });
      })), i.length && (await this.joinAllSettled(i));
    } catch (l) {
      const u = (g, f, v) => {
          const b = [];
          g.manifest.extensionDependencies?.length && b.push(...g.manifest.extensionDependencies), g.manifest.extensionPack?.length && b.push(...g.manifest.extensionPack);
          for (const y of b) {
            if (v.includes(y.toLowerCase())) continue;
            v.push(y.toLowerCase());
            const w = t.get(`${y.toLowerCase()}-${f.toString()}`);
            w?.local && (v = u(w.local, f, v));
          }
          return v;
        },
        h = g => ({
          identifier: g.identifier,
          operation: 2,
          source: g.source,
          context: g.options.context,
          profileLocation: g.options.profileLocation,
          error: l
        }),
        p = [];
      for (const [g, {
        task: f,
        root: v
      }] of n) {
        const b = t.get(g);
        b ? b.local && v && !t.get(`${v.identifier.id.toLowerCase()}-${f.options.profileLocation.toString()}`)?.local && (p.push(this.createUninstallExtensionTask(b.local, {
          versionOnly: !0,
          profileLocation: f.options.profileLocation
        })), t.set(g, h(f))) : (f.cancel(), t.set(g, h(f)));
      }
      for (const [g, {
        task: f
      }] of n) {
        const v = t.get(g);
        if (!v?.local || f.options.donotIncludePackAndDependencies) continue;
        u(v.local, f.options.profileLocation, [v.local.identifier.id.toLowerCase()]).slice(1).some(y => n.has(`${y.toLowerCase()}-${f.options.profileLocation.toString()}`) && !t.get(`${y.toLowerCase()}-${f.options.profileLocation.toString()}`)?.local) && (p.push(this.createUninstallExtensionTask(v.local, {
          versionOnly: !0,
          profileLocation: f.options.profileLocation
        })), t.set(g, h(f)));
      }
      p.length && (await Promise.allSettled(p.map(async g => {
        try {
          await g.run(), this.logService.info("Rollback: Uninstalled extension", g.extension.identifier.id);
        } catch (f) {
          this.logService.warn("Rollback: Error while uninstalling extension", g.extension.identifier.id, Wm(f));
        }
      })));
    } finally {
      for (const {
        task: l
      } of n.values()) l.source && !Ae.isUri(l.source) && this.installingExtensions.delete(o(l.source, l.options.profileLocation));
    }
    const c = [...t.values()];
    for (const l of c) l.local && this.logService.info("Extension installed successfully:", l.identifier.id, l.profileLocation.toString());
    return this._onDidInstallExtensions.fire(c), r.length && (await Promise.allSettled(r)), [...c, ...s];
  }
  async getOtherProfilesToUpdateExtension(e) {
    const t = [],
      n = new $c();
    for (const i of e) if (!(i.operation !== 3 || i.options.isApplicationScoped || i.options.pinned || i.options.installGivenVersion || Ae.isUri(i.source))) for (const r of this.userDataProfilesService.profiles) {
      if (this.uriIdentityService.extUri.isEqual(r.extensionsResource, i.options.profileLocation)) continue;
      let s = n.get(r.extensionsResource);
      s || (s = await this.getInstalled(1, r.extensionsResource), n.set(r.extensionsResource, s));
      const o = s.find(a => Ao(a.identifier, i.identifier));
      o && !o.pinned && t.push([r.extensionsResource, i]);
    }
    return t;
  }
  canWaitForTask(e, t) {
    for (const [, {
      task: n,
      waitingTasks: i
    }] of this.installingExtensions.entries()) if (n === e && (i.includes(t) || i.some(r => this.canWaitForTask(r, t))) || n === t && i[0] && !this.canWaitForTask(e, i[0])) return !1;
    return !0;
  }
  async joinAllSettled(e, t) {
    const n = [],
      i = [],
      r = await Promise.allSettled(e);
    for (const o of r) o.status === "fulfilled" ? n.push(o.value) : i.push(Jon(o.reason, t));
    if (!i.length) return n;
    if (i.length === 1) throw i[0];
    let s = new xF("", "Unknown");
    for (const o of i) s = new xF(s.message ? `${s.message}, ${o.message}` : o.message, o.code !== "Unknown" && o.code !== "Internal" ? o.code : s.code);
    throw s;
  }
  async getAllDepsAndPackExtensions(e, t, n, i, r, s) {
    if (!this.galleryService.isEnabled()) return [];
    const o = [],
      a = [],
      c = async (l, u) => {
        o.push(l);
        let h = u.extensionDependencies || [];
        const p = [...h];
        if (u.extensionPack) for (const g of u.extensionPack) p.every(f => !Ao({
          id: f
        }, {
          id: g
        })) && p.push(g);
        if (p.length) {
          const g = p.filter(f => o.every(v => !Ao(v, {
            id: f
          })));
          if (g.length) {
            const f = await this.galleryService.getExtensions(g.map(v => ({
              id: v,
              preRelease: i
            })), {}, ur.None, s);
            for (const v of f) {
              if (o.find(w => Ao(w, v.identifier))) continue;
              const b = h.some(w => Ao({
                id: w
              }, v.identifier));
              let y;
              try {
                y = await this.checkAndGetCompatibleVersion(v, !1, i, r);
              } catch (w) {
                if (b) throw w;
                this.logService.info("Skipping the packed extension as it cannot be installed", v.identifier.id, Wm(w));
                continue;
              }
              a.push({
                gallery: y.extension,
                manifest: y.manifest
              }), await c(y.extension.identifier, y.manifest);
            }
          }
        }
      };
    return await c(e, t), a;
  }
  async checkAndGetCompatibleVersion(e, t, n, i) {
    let r;
    const s = await this.getExtensionsControlManifest();
    if (nAo(e.identifier, s.malicious)) throw new xF(k(1925, null, e.identifier.id), "Malicious");
    const o = s.deprecated[e.identifier.id.toLowerCase()];
    if (o?.extension?.autoMigrate) {
      if (this.logService.info(`The '${e.identifier.id}' extension is deprecated, fetching the compatible '${o.extension.id}' extension instead.`), r = (await this.galleryService.getExtensions([{
        id: o.extension.id,
        preRelease: o.extension.preRelease
      }], {
        targetPlatform: await this.getTargetPlatform(),
        compatible: !0,
        productVersion: i
      }, ur.None))[0], !r) throw new xF(k(1926, null, e.identifier.id, o.extension.id), "Deprecated");
    } else {
      if ((await this.canInstall(e)) !== !0) {
        const c = await this.getTargetPlatform();
        throw new xF(k(1927, null, e.identifier.id, this.productService.nameLong, AZi(c)), "IncompatibleTargetPlatform");
      }
      if (r = await this.getCompatibleVersion(e, t, n, i), !r) {
        const c = [];
        throw Zqn(e.properties.enabledApiProposals ?? [], c) ? !n && e.properties.isPreReleaseVersion && (await this.galleryService.getExtensions([e.identifier], {}, ur.None, e.queryContext))[0] ? new xF(k(1929, null, e.displayName ?? e.identifier.id), "ReleaseVersionNotFound") : new xF(k(1930, null, e.identifier.id, this.productService.nameLong, this.productService.version, this.productService.vscodeVersion), "Incompatible") : new xF(k(1928, null, e.displayName ?? e.identifier.id, c[0]), "IncompatibleApi");
      }
    }
    this.logService.info("Getting Manifest...", r.identifier.id);
    const a = await this.galleryService.getManifest(r, ur.None);
    if (a === null) throw new xF(`Missing manifest for extension ${r.identifier.id}`, "Invalid");
    if (a.version !== r.version) throw new xF(`Cannot install '${r.identifier.id}' extension because of version mismatch in Marketplace`, "Invalid");
    return {
      extension: r,
      manifest: a
    };
  }
  async getCompatibleVersion(e, t, n, i) {
    const r = await this.getTargetPlatform();
    let s = null;
    return !t && e.hasPreReleaseVersion && e.properties.isPreReleaseVersion !== n && (s = (await this.galleryService.getExtensions([{
      ...e.identifier,
      preRelease: n
    }], {
      targetPlatform: r,
      compatible: !0,
      productVersion: i
    }, ur.None, e.queryContext)).filter(o => this.galleryService.minMaxExtensionVersionFilter(o))[0] || null), !s && (await this.galleryService.isExtensionCompatible(e, n, r, i)) && (s = e), s || (t ? s = (await this.galleryService.getExtensions([{
      ...e.identifier,
      version: e.version
    }], {
      targetPlatform: r,
      compatible: !0,
      productVersion: i
    }, ur.None, e.queryContext)).filter(o => this.galleryService.minMaxExtensionVersionFilter(o))[0] || null : s = await this.galleryService.getCompatibleExtension(e, n, r, i)), s;
  }
  async uninstallExtensions(e) {
    const t = (u, h) => `${u.identifier.id.toLowerCase()}${h.versionOnly ? `-${u.manifest.version}` : ""}@${h.profileLocation.toString()}`,
      n = (u, h) => {
        const p = this.createUninstallExtensionTask(u, h);
        return this.uninstallingExtensions.set(t(p.extension, h), p), this.logService.info("Uninstalling extension from the profile:", `${u.identifier.id}@${u.manifest.version}`, h.profileLocation.toString()), this._onUninstallExtension.fire({
          identifier: u.identifier,
          profileLocation: h.profileLocation,
          applicationScoped: u.isApplicationScoped
        }), p;
      },
      i = (u, h, p) => {
        p ? this.logService.error("Failed to uninstall extension from the profile:", `${u.identifier.id}@${u.manifest.version}`, h.profileLocation.toString(), p.message) : this.logService.info("Successfully uninstalled extension from the profile", `${u.identifier.id}@${u.manifest.version}`, h.profileLocation.toString()), this._onDidUninstallExtension.fire({
          identifier: u.identifier,
          error: p?.code,
          profileLocation: h.profileLocation,
          applicationScoped: u.isApplicationScoped
        });
      },
      r = [],
      s = [],
      o = [],
      a = [],
      c = new $c(),
      l = async u => {
        let h = c.get(u);
        return h || c.set(u, h = await this.getInstalled(1, u)), h;
      };
    for (const {
      extension: u,
      options: h
    } of e) {
      const p = {
          ...h,
          profileLocation: u.isApplicationScoped ? this.userDataProfilesService.defaultProfile.extensionsResource : h?.profileLocation ?? this.getCurrentExtensionsManifestLocation()
        },
        g = this.uninstallingExtensions.get(t(u, p));
      if (g ? (this.logService.info("Extensions is already requested to uninstall", u.identifier.id), o.push(g.waitUntilTaskIsFinished())) : r.push(n(u, p)), p.remove) {
        a.push(u);
        for (const f of this.userDataProfilesService.profiles) {
          if (this.uriIdentityService.extUri.isEqual(f.extensionsResource, p.profileLocation)) continue;
          const b = (await l(f.extensionsResource)).find(y => Ao(y.identifier, u.identifier));
          if (b) {
            const y = {
                ...p,
                profileLocation: f.extensionsResource
              },
              w = this.uninstallingExtensions.get(t(b, y));
            w ? (this.logService.info("Extensions is already requested to uninstall", b.identifier.id), o.push(w.waitUntilTaskIsFinished())) : r.push(n(b, y));
          }
        }
      }
    }
    try {
      for (const u of r.slice(0)) {
        const h = await l(u.options.profileLocation);
        if (u.options.donotIncludePack) this.logService.info("Uninstalling the extension without including packed extension", `${u.extension.identifier.id}@${u.extension.manifest.version}`);else {
          const p = this.getAllPackExtensionsToUninstall(u.extension, h);
          for (const g of p) this.uninstallingExtensions.has(t(g, u.options)) ? this.logService.info("Extensions is already requested to uninstall", g.identifier.id) : r.push(n(g, u.options));
        }
        u.options.donotCheckDependents ? this.logService.info("Uninstalling the extension without checking dependents", `${u.extension.identifier.id}@${u.extension.manifest.version}`) : this.checkForDependents(r.map(p => p.extension), h, u.extension);
      }
      await this.joinAllSettled(r.map(async u => {
        try {
          if (await u.run(), await this.joinAllSettled(this.participants.map(h => h.postUninstall(u.extension, u.options, ur.None))), u.extension.identifier.uuid) try {
            await this.galleryService.reportStatistic(u.extension.manifest.publisher, u.extension.manifest.name, u.extension.manifest.version, "uninstall");
          } catch {}
        } catch (h) {
          const p = Jon(h);
          throw i(u.extension, u.options, p), p;
        } finally {
          s.push(u);
        }
      })), o.length && (await this.joinAllSettled(o));
      for (const u of r) i(u.extension, u.options);
      a.length && (await this.joinAllSettled(a.map(u => this.removeExtension(u))));
    } catch (u) {
      const h = Jon(u);
      for (const p of r) {
        try {
          p.cancel();
        } catch {}
        s.includes(p) || i(p.extension, p.options, h);
      }
      throw h;
    } finally {
      for (const u of r) this.uninstallingExtensions.delete(t(u.extension, u.options)) || this.logService.warn("Uninstallation task is not found in the cache", u.extension.identifier.id);
    }
  }
  checkForDependents(e, t, n) {
    for (const i of e) {
      const r = this.getDependents(i, t);
      if (r.length) {
        const s = r.filter(o => !e.some(a => Ao(a.identifier, o.identifier)));
        if (s.length) throw new Error(this.getDependentsErrorMessage(i, s, n));
      }
    }
  }
  getDependentsErrorMessage(e, t, n) {
    return n === e ? t.length === 1 ? k(1931, null, n.manifest.displayName || n.manifest.name, t[0].manifest.displayName || t[0].manifest.name) : t.length === 2 ? k(1932, null, n.manifest.displayName || n.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : k(1933, null, n.manifest.displayName || n.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : t.length === 1 ? k(1934, null, n.manifest.displayName || n.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name) : t.length === 2 ? k(1935, null, n.manifest.displayName || n.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : k(1936, null, n.manifest.displayName || n.manifest.name, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name);
  }
  getAllPackExtensionsToUninstall(e, t, n = []) {
    if (n.indexOf(e) !== -1) return [];
    n.push(e);
    const i = e.manifest.extensionPack ? e.manifest.extensionPack : [];
    if (i.length) {
      const r = t.filter(o => !o.isBuiltin && i.some(a => Ao({
          id: a
        }, o.identifier))),
        s = [];
      for (const o of r) s.push(...this.getAllPackExtensionsToUninstall(o, t, n));
      return [...r, ...s];
    }
    return [];
  }
  getDependents(e, t) {
    return t.filter(n => n.manifest.extensionDependencies && n.manifest.extensionDependencies.some(i => Ao({
      id: i
    }, e.identifier)));
  }
  async updateControlCache() {
    try {
      return this.logService.trace("ExtensionManagementService.updateControlCache"), await this.galleryService.getExtensionsControlManifest();
    } catch (e) {
      return this.logService.trace("ExtensionManagementService.refreshControlCache - failed to get extension control manifest", Wm(e)), {
        malicious: [],
        deprecated: {},
        search: []
      };
    }
  }
};
lWm = re([C(0, l0), C(1, jh), C(2, xa), C(3, Gn), C(4, Ko), C(5, c4), C(6, zb)], lWm);
function Jon(e, t) {
  if (e instanceof xF) return e;
  let n;
  return e instanceof iqt ? n = new xF(e.message, e.code === "DownloadFailedWriting" ? ESo.DownloadFailedWriting : "Gallery") : n = new xF(e.message, Ia(e) ? "Cancelled" : t ?? "Internal"), n.stack = e.stack, n;
}
function l3e(e, t) {
  t = t || VBS;
  const n = e.manifest;
  return {
    ...qBS({
      ...e,
      manifest: void 0
    }, t),
    manifest: n
  };
}
var qew = class extends VMr {
  constructor(e, t, n) {
    super(t, n), this.channel = e, this._onInstallExtension = this._register(new be()), this._onDidInstallExtensions = this._register(new be()), this._onUninstallExtension = this._register(new be()), this._onDidUninstallExtension = this._register(new be()), this._onDidUpdateExtensionMetadata = this._register(new be()), this._register(this.channel.listen("onInstallExtension")(i => this.onInstallExtensionEvent({
      ...i,
      source: this.isUriComponents(i.source) ? Ae.revive(i.source) : i.source,
      profileLocation: Ae.revive(i.profileLocation)
    }))), this._register(this.channel.listen("onDidInstallExtensions")(i => this.onDidInstallExtensionsEvent(i.map(r => ({
      ...r,
      local: r.local ? l3e(r.local, null) : r.local,
      source: this.isUriComponents(r.source) ? Ae.revive(r.source) : r.source,
      profileLocation: Ae.revive(r.profileLocation)
    }))))), this._register(this.channel.listen("onUninstallExtension")(i => this.onUninstallExtensionEvent({
      ...i,
      profileLocation: Ae.revive(i.profileLocation)
    }))), this._register(this.channel.listen("onDidUninstallExtension")(i => this.onDidUninstallExtensionEvent({
      ...i,
      profileLocation: Ae.revive(i.profileLocation)
    }))), this._register(this.channel.listen("onDidUpdateExtensionMetadata")(i => this.onDidUpdateExtensionMetadataEvent({
      profileLocation: Ae.revive(i.profileLocation),
      local: l3e(i.local, null)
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
  onInstallExtensionEvent(e) {
    this._onInstallExtension.fire(e);
  }
  onDidInstallExtensionsEvent(e) {
    this._onDidInstallExtensions.fire(e);
  }
  onUninstallExtensionEvent(e) {
    this._onUninstallExtension.fire(e);
  }
  onDidUninstallExtensionEvent(e) {
    this._onDidUninstallExtension.fire(e);
  }
  onDidUpdateExtensionMetadataEvent(e) {
    this._onDidUpdateExtensionMetadata.fire(e);
  }
  isUriComponents(e) {
    return e ? typeof e.path == "string" && typeof e.scheme == "string" : !1;
  }
  getTargetPlatform() {
    return this._targetPlatformPromise || (this._targetPlatformPromise = this.channel.call("getTargetPlatform")), this._targetPlatformPromise;
  }
  zip(e) {
    return Promise.resolve(this.channel.call("zip", [e]).then(t => Ae.revive(t)));
  }
  install(e, t) {
    return Promise.resolve(this.channel.call("install", [e, t])).then(n => l3e(n, null));
  }
  installFromLocation(e, t) {
    return Promise.resolve(this.channel.call("installFromLocation", [e, t])).then(n => l3e(n, null));
  }
  async installExtensionsFromProfile(e, t, n) {
    return (await this.channel.call("installExtensionsFromProfile", [e, t, n])).map(r => l3e(r, null));
  }
  getManifest(e) {
    return Promise.resolve(this.channel.call("getManifest", [e]));
  }
  installFromGallery(e, t) {
    return Promise.resolve(this.channel.call("installFromGallery", [e, t])).then(n => l3e(n, null));
  }
  async installGalleryExtensions(e) {
    return (await this.channel.call("installGalleryExtensions", [e])).map(n => ({
      ...n,
      local: n.local ? l3e(n.local, null) : n.local,
      source: this.isUriComponents(n.source) ? Ae.revive(n.source) : n.source,
      profileLocation: Ae.revive(n.profileLocation)
    }));
  }
  uninstall(e, t) {
    if (e.isWorkspaceScoped) throw new Error("Cannot uninstall a workspace extension");
    return Promise.resolve(this.channel.call("uninstall", [e, t]));
  }
  uninstallExtensions(e) {
    if (e.some(t => t.extension.isWorkspaceScoped)) throw new Error("Cannot uninstall a workspace extension");
    return Promise.resolve(this.channel.call("uninstallExtensions", [e]));
  }
  getInstalled(e = null, t, n) {
    return Promise.resolve(this.channel.call("getInstalled", [e, t, n])).then(i => i.map(r => l3e(r, null)));
  }
  updateMetadata(e, t, n) {
    return Promise.resolve(this.channel.call("updateMetadata", [e, t, n])).then(i => l3e(i, null));
  }
  resetPinnedStateForAllUserExtensions(e) {
    return this.channel.call("resetPinnedStateForAllUserExtensions", [e]);
  }
  toggleAppliationScope(e, t) {
    return this.channel.call("toggleAppliationScope", [e, t]).then(n => l3e(n, null));
  }
  copyExtensions(e, t) {
    return this.channel.call("copyExtensions", [e, t]);
  }
  getExtensionsControlManifest() {
    return Promise.resolve(this.channel.call("getExtensionsControlManifest"));
  }
  async download(e, t, n) {
    const i = await this.channel.call("download", [e, t, n]);
    return Ae.revive(i);
  }
  async cleanUp() {
    return this.channel.call("cleanUp");
  }
  async computeExtensionHash(e) {
    return this.channel.call("computeExtensionHash", [e]);
  }
  registerParticipant() {
    throw new Error("Not Supported");
  }
};
Ct(), br(), Ls();