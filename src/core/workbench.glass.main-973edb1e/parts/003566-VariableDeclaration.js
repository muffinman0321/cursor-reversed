var Hw = (t, e) => (n, i) => e(n, i, t),
  rSI = "anysphere.cursor-commits",
  sSI = new Set(["anysphere", "cursor"]),
  RQe = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      this.stateProvider = t, this.runtimeStateProvider = e, this.server = n, this.local = i, this._gallery = r, this.resourceExtensionInfo = s, this.galleryService = o, this.configurationService = a, this.logService = l, this.fileService = c, this.productService = u, this.enablementState = 11, this.galleryResourcesCache = new Map(), this.malicious = !1;
    }
    get resourceExtension() {
      if (this.resourceExtensionInfo) return this.resourceExtensionInfo.resourceExtension;
      if (this.local?.isWorkspaceScoped) return {
        type: "resource",
        identifier: this.local.identifier,
        location: this.local.location,
        manifest: this.local.manifest,
        changelogUri: this.local.changelogUrl,
        readmeUri: this.local.readmeUrl
      };
    }
    get gallery() {
      return this._gallery;
    }
    set gallery(t) {
      this._gallery = t, this.galleryResourcesCache.clear();
    }
    get type() {
      return this.local ? this.local.type : 1;
    }
    get isBuiltin() {
      return this.local ? this.local.isBuiltin : !1;
    }
    get isWorkspaceScoped() {
      return this.local ? this.local.isWorkspaceScoped : this.resourceExtensionInfo ? this.resourceExtensionInfo.isWorkspaceScoped : !1;
    }
    get name() {
      return this.gallery ? this.gallery.name : this.getManifestFromLocalOrResource()?.name ?? "";
    }
    get displayName() {
      return this.gallery ? this.gallery.displayName || this.gallery.name : this.getManifestFromLocalOrResource()?.displayName ?? this.name;
    }
    get identifier() {
      return this.gallery ? this.gallery.identifier : this.resourceExtension ? this.resourceExtension.identifier : this.local.identifier;
    }
    get uuid() {
      return this.gallery ? this.gallery.identifier.uuid : this.local?.identifier.uuid;
    }
    get publisher() {
      return this.gallery ? this.gallery.publisher : this.getManifestFromLocalOrResource()?.publisher ?? "";
    }
    get publisherDisplayName() {
      return this.gallery ? this.gallery.publisherDisplayName || this.gallery.publisher : this.local?.publisherDisplayName ? this.local.publisherDisplayName : this.publisher;
    }
    get publisherUrl() {
      return this.gallery?.publisherLink ? st.parse(this.gallery.publisherLink) : void 0;
    }
    get publisherDomain() {
      return this.gallery?.publisherDomain;
    }
    get publisherSponsorLink() {
      return this.gallery?.publisherSponsorLink ? st.parse(this.gallery.publisherSponsorLink) : void 0;
    }
    get version() {
      return this.local ? this.local.manifest.version : this.latestVersion;
    }
    get private() {
      return this.local ? this.local.private : this.gallery ? this.gallery.private : !1;
    }
    get pinned() {
      return !!this.local?.pinned;
    }
    get latestVersion() {
      return this.gallery ? this.gallery.version : this.getManifestFromLocalOrResource()?.version ?? "";
    }
    get description() {
      return this.gallery ? this.gallery.description : this.getManifestFromLocalOrResource()?.description ?? "";
    }
    get url() {
      return this.gallery?.detailsLink;
    }
    get iconUrl() {
      return this.galleryIconUrl || this.resourceExtensionIconUrl || this.localIconUrl || this.defaultIconUrl;
    }
    get iconUrlFallback() {
      return this.galleryIconUrlFallback || this.resourceExtensionIconUrl || this.localIconUrl || this.defaultIconUrl;
    }
    get localIconUrl() {
      return this.local && this.local.manifest.icon ? Gp.uriToBrowserUri(js(this.local.location, this.local.manifest.icon)).toString(!0) : null;
    }
    get resourceExtensionIconUrl() {
      return this.resourceExtension?.manifest.icon ? Gp.uriToBrowserUri(js(this.resourceExtension.location, this.resourceExtension.manifest.icon)).toString(!0) : null;
    }
    get galleryIconUrl() {
      return this.gallery?.assets.icon ? this.gallery.assets.icon.uri : null;
    }
    get galleryIconUrlFallback() {
      return this.gallery?.assets.icon ? this.gallery.assets.icon.fallbackUri : null;
    }
    get defaultIconUrl() {
      if (this.type === 0 && this.local && this.local.manifest && this.local.manifest.contributes) {
        if (Array.isArray(this.local.manifest.contributes.themes) && this.local.manifest.contributes.themes.length) return Gp.asBrowserUri("vs/workbench/contrib/extensions/browser/media/theme-icon.png").toString(!0);
        if (Array.isArray(this.local.manifest.contributes.grammars) && this.local.manifest.contributes.grammars.length) return Gp.asBrowserUri("vs/workbench/contrib/extensions/browser/media/language-icon.svg").toString(!0);
      }
      return UPi;
    }
    get repository() {
      return this.gallery && this.gallery.assets.repository ? this.gallery.assets.repository.uri : void 0;
    }
    get licenseUrl() {
      return this.gallery && this.gallery.assets.license ? this.gallery.assets.license.uri : void 0;
    }
    get supportUrl() {
      return this.gallery && this.gallery.supportLink ? this.gallery.supportLink : void 0;
    }
    get state() {
      return this.stateProvider(this);
    }
    get isMalicious() {
      return this.malicious || this.enablementState === 4;
    }
    get installCount() {
      return this.gallery ? this.gallery.installCount : void 0;
    }
    get rating() {
      return this.gallery ? this.gallery.rating : void 0;
    }
    get ratingCount() {
      return this.gallery ? this.gallery.ratingCount : void 0;
    }
    get ratingUrl() {
      return this.gallery?.ratingLink;
    }
    get outdated() {
      try {
        if (!this.gallery || !this.local || this.type === 0 && this.productService.quality === "stable" || !this.local.preRelease && this.gallery.properties.isPreReleaseVersion) return !1;
        if (tQt(this.latestVersion, this.version)) return !0;
        try {
          let t = this.gallery?.properties.engine ?? this.local.manifest.engines.vscode;
          if (t && t.length >= 2 && !Zut(t, this.productService.vscodeVersion, this.productService.date)) return !0;
        } catch {}
        if (this.outdatedTargetPlatform) return !0;
      } catch {}
      return !1;
    }
    get outdatedTargetPlatform() {
      return !!this.local && !!this.gallery && !["undefined", "web"].includes(this.local.targetPlatform) && this.gallery.properties.targetPlatform !== "web" && this.local.targetPlatform !== this.gallery.properties.targetPlatform && h2l(this.latestVersion, this.version);
    }
    get runtimeState() {
      return this.runtimeStateProvider(this);
    }
    get telemetryData() {
      const {
        local: t,
        gallery: e
      } = this;
      return e ? OYk(e) : t ? LYk(t) : {};
    }
    get preview() {
      return this.local?.manifest.preview ?? this.gallery?.preview ?? !1;
    }
    get preRelease() {
      return !!this.local?.preRelease;
    }
    get isPreReleaseVersion() {
      return this.local ? this.local.isPreReleaseVersion : !!this.gallery?.properties.isPreReleaseVersion;
    }
    get hasPreReleaseVersion() {
      return this.galleryService.getMaxExtensionVersion(CG(this.publisher, this.name)) !== void 0 ? !1 : !!this.gallery?.hasPreReleaseVersion || !!this.local?.hasPreReleaseVersion || !!this._extensionEnabledWithPreRelease;
    }
    get hasReleaseVersion() {
      return !!this.resourceExtension || !!this.gallery?.hasReleaseVersion;
    }
    getLocal() {
      return this.local && !this.outdated ? this.local : void 0;
    }
    async getManifest(t) {
      const e = this.getLocal();
      return e ? e.manifest : this.gallery ? this.getGalleryManifest(t) : this.resourceExtension ? this.resourceExtension.manifest : null;
    }
    async getGalleryManifest(t = Qs.None) {
      if (this.gallery) {
        let e = this.galleryResourcesCache.get("manifest");
        return e || (this.gallery.assets.manifest ? this.galleryResourcesCache.set("manifest", e = this.galleryService.getManifest(this.gallery, t).catch(n => {
          throw this.galleryResourcesCache.delete("manifest"), n;
        })) : this.logService.error(D(6755, null), this.identifier.id)), e;
      }
      return null;
    }
    hasReadme() {
      return this.local && this.local.readmeUrl || this.gallery && this.gallery.assets.readme || this.resourceExtension?.readmeUri ? !0 : this.type === 0;
    }
    async getReadme(t) {
      const e = this.getLocal();
      return e?.readmeUrl ? (await this.fileService.readFile(e.readmeUrl)).value.toString() : this.gallery && this.gallery.assets.readme ? this.galleryService.getReadme(this.gallery, t) : this.type === 0 ? Promise.resolve(`# ${this.displayName || this.name}

**Notice:** This extension is bundled with ${this.productService.nameLong}. It can be disabled but not uninstalled.

## Features

${this.description}
`) : this.resourceExtension?.readmeUri ? (await this.fileService.readFile(this.resourceExtension?.readmeUri)).value.toString() : Promise.reject(new Error("not available"));
    }
    hasChangelog() {
      return this.local && this.local.changelogUrl || this.gallery && this.gallery.assets.changelog ? !0 : this.type === 0;
    }
    async getChangelog(t) {
      const e = this.getLocal();
      return e?.changelogUrl ? (await this.fileService.readFile(e.changelogUrl)).value.toString() : this.gallery?.assets.changelog ? this.galleryService.getChangelog(this.gallery, t) : this.type === 0 ? Promise.resolve(`Please check the [Cursor Release Notes](command:${zNb}) for changes to the built-in extensions.`) : Promise.reject(new Error("not available"));
    }
    get categories() {
      const {
        local: t,
        gallery: e,
        resourceExtension: n
      } = this;
      return t && t.manifest.categories && !this.outdated ? t.manifest.categories : e ? e.categories : n ? n.manifest.categories ?? [] : [];
    }
    get tags() {
      const {
        gallery: t
      } = this;
      return t ? t.tags.filter(e => !e.startsWith("_")) : [];
    }
    get dependencies() {
      const {
        local: t,
        gallery: e,
        resourceExtension: n
      } = this;
      return t && t.manifest.extensionDependencies && !this.outdated ? t.manifest.extensionDependencies : e ? e.properties.dependencies || [] : n ? n.manifest.extensionDependencies || [] : [];
    }
    get extensionPack() {
      const {
        local: t,
        gallery: e,
        resourceExtension: n
      } = this;
      return t && t.manifest.extensionPack && !this.outdated ? t.manifest.extensionPack : e ? e.properties.extensionPack || [] : n ? n.manifest.extensionPack || [] : [];
    }
    setExtensionsControlManifest(t) {
      this.malicious = Apl(this.identifier, t.malicious), this.deprecationInfo = t.deprecated ? t.deprecated[this.identifier.id.toLowerCase()] : void 0, this._extensionEnabledWithPreRelease = t?.extensionsEnabledWithPreRelease?.includes(this.identifier.id.toLowerCase());
    }
    getManifestFromLocalOrResource() {
      return this.local ? this.local.manifest : this.resourceExtension ? this.resourceExtension.manifest : null;
    }
  };
RQe = Ae([Hw(6, $D), Hw(7, fi), Hw(8, Ni), Hw(9, Vr), Hw(10, _c)], RQe);
var sQc = "extensions.autoUpdate",
  oQc = "extensions.donotAutoUpdate",
  aQc = "extensions.dismissedNotifications",
  fXi = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this.server = t, this.stateProvider = e, this.runtimeStateProvider = n, this.isWorkspaceServer = i, this.galleryService = r, this.extensionEnablementService = s, this.workbenchExtensionManagementService = o, this.instantiationService = a, this._onChange = this._register(new Ze()), this._onReset = this._register(new Ze()), this.installing = [], this.uninstalling = [], this.installed = [], this._cursorIsolationEnabled = l.getCursorExtensionsIsolationEnabled(), this._register(t.extensionManagementService.onInstallExtension(c => this.onInstallExtension(c))), this._register(t.extensionManagementService.onDidInstallExtensions(c => this.onDidInstallExtensions(c))), this._register(t.extensionManagementService.onUninstallExtension(c => this.onUninstallExtension(c.identifier))), this._register(t.extensionManagementService.onDidUninstallExtension(c => this.onDidUninstallExtension(c))), this._register(t.extensionManagementService.onDidUpdateExtensionMetadata(c => this.onDidUpdateExtensionMetadata(c.local))), this._register(t.extensionManagementService.onDidChangeProfile(() => this.reset())), this._register(s.onEnablementChanged(c => this.onEnablementChanged(c))), this._register(sn.any(this.onChange, this.onReset)(() => this._local = void 0)), this.isWorkspaceServer && (this._register(this.workbenchExtensionManagementService.onInstallExtension(c => {
        c.workspaceScoped && this.onInstallExtension(c);
      })), this._register(this.workbenchExtensionManagementService.onDidInstallExtensions(c => {
        const u = c.filter(d => d.workspaceScoped);
        u.length && this.onDidInstallExtensions(u);
      })), this._register(this.workbenchExtensionManagementService.onUninstallExtension(c => {
        c.workspaceScoped && this.onUninstallExtension(c.identifier);
      })), this._register(this.workbenchExtensionManagementService.onDidUninstallExtension(c => {
        c.workspaceScoped && this.onDidUninstallExtension(c);
      })));
    }
    get onChange() {
      return this._onChange.event;
    }
    get onReset() {
      return this._onReset.event;
    }
    get local() {
      if (!this._local) {
        this._local = [];
        for (const t of this.installed) this._local.push(t);
        for (const t of this.installing) this.installed.some(e => Yc(e.identifier, t.identifier)) || this._local.push(t);
      }
      return this._local;
    }
    async queryInstalled(t) {
      return await this.fetchInstalledExtensions(t), this._onChange.fire(void 0), this.local;
    }
    async syncInstalledExtensionsWithGallery(t, e) {
      const n = await this.mapInstalledExtensionWithCompatibleGalleryExtension(t, e);
      for (const [i, r] of n) i.local && i.local.identifier.uuid !== r.identifier.uuid && (i.local = await this.updateMetadata(i.local, r)), (!i.gallery || i.gallery.version !== r.version || i.gallery.properties.targetPlatform !== r.properties.targetPlatform) && (i.gallery = r, this._onChange.fire({
        extension: i
      }));
    }
    async mapInstalledExtensionWithCompatibleGalleryExtension(t, e) {
      const n = this.mapInstalledExtensionWithGalleryExtension(t),
        i = await this.server.extensionManagementService.getTargetPlatform(),
        r = [],
        s = [];
      if (await Promise.allSettled(n.map(async ([o, a]) => {
        o.local && ((await this.galleryService.isExtensionCompatible(a, o.local.preRelease, i, e)) ? r.push(a) : s.push({
          ...o.local.identifier,
          preRelease: o.local.preRelease
        }));
      })), s.length) {
        const o = await this.galleryService.getExtensions(s, {
          targetPlatform: i,
          compatible: !0,
          productVersion: e
        }, Qs.None);
        r.push(...o);
      }
      return this.mapInstalledExtensionWithGalleryExtension(r);
    }
    mapInstalledExtensionWithGalleryExtension(t) {
      const e = [],
        n = new Map(),
        i = new Map();
      for (const r of t) n.set(r.identifier.uuid, r), i.set(r.identifier.id.toLowerCase(), r);
      for (const r of this.installed) {
        if (r.uuid) {
          const s = n.get(r.uuid);
          if (s) {
            e.push([r, s]);
            continue;
          }
        }
        if (r.local?.source !== "resource") {
          const s = i.get(r.identifier.id.toLowerCase());
          s && e.push([r, s]);
        }
      }
      return e;
    }
    async updateMetadata(t, e) {
      let n = !1;
      return t.manifest.version !== e.version && (n = !!(await this.galleryService.getExtensions([{
        ...t.identifier,
        version: t.manifest.version
      }], Qs.None))[0]?.properties?.isPreReleaseVersion), this.workbenchExtensionManagementService.updateMetadata(t, {
        id: e.identifier.uuid,
        publisherDisplayName: e.publisherDisplayName,
        publisherId: e.publisherId,
        isPreReleaseVersion: n
      });
    }
    canInstall(t) {
      return this.server.extensionManagementService.canInstall(t);
    }
    onInstallExtension(t) {
      const {
        source: e
      } = t;
      if (e && !st.isUri(e)) {
        const n = this.installed.find(i => Yc(i.identifier, e.identifier)) ?? this.instantiationService.createInstance(RQe, this.stateProvider, this.runtimeStateProvider, this.server, void 0, e, void 0);
        this.installing.push(n), this._onChange.fire({
          extension: n
        });
      }
    }
    async fetchInstalledExtensions(t) {
      const e = await this.server.extensionManagementService.getExtensionsControlManifest();
      let n = await this.server.extensionManagementService.getInstalled(void 0, void 0, t);
      this.isWorkspaceServer && n.push(...(await this.workbenchExtensionManagementService.getInstalledWorkspaceExtensions(!0))), this._cursorIsolationEnabled || (n = n.filter(s => s.identifier.id !== rSI));
      const i = zwf(n, s => s.identifier).reduce((s, o) => {
          if (o.length === 1) s.push(o[0]);else {
            let a, l, c;
            for (const d of o) d.isWorkspaceScoped ? a = d : d.type === 1 ? l = d : c = d;
            const u = a ?? l ?? c;
            u && s.push(u);
          }
          return s;
        }, []),
        r = cei(this.installed, s => s.local ? s.local.identifier.id : s.identifier.id);
      this.installed = i.map(s => {
        const o = r[s.identifier.id] || this.instantiationService.createInstance(RQe, this.stateProvider, this.runtimeStateProvider, this.server, s, void 0, void 0);
        return o.local = s, o.enablementState = this.extensionEnablementService.getEnablementState(s), o.setExtensionsControlManifest(e), o;
      });
    }
    async reset() {
      this.installed = [], this.installing = [], this.uninstalling = [], await this.fetchInstalledExtensions(), this._onReset.fire();
    }
    async onDidInstallExtensions(t) {
      const e = [];
      for (const n of t) {
        const {
            local: i,
            source: r
          } = n,
          s = r && !st.isUri(r) ? r : void 0,
          o = r && st.isUri(r) ? r : void 0,
          a = s ? this.installing.filter(c => Yc(c.identifier, s.identifier))[0] : null;
        this.installing = a ? this.installing.filter(c => c !== a) : this.installing;
        let l = a || (o || i ? this.instantiationService.createInstance(RQe, this.stateProvider, this.runtimeStateProvider, this.server, i, void 0, void 0) : void 0);
        if (l) {
          if (i) {
            const c = this.installed.filter(u => Yc(u.identifier, l.identifier))[0];
            c ? l = c : this.installed.push(l), l.local = i, l.gallery || (l.gallery = s), l.enablementState = this.extensionEnablementService.getEnablementState(i);
          }
          e.push(l);
        }
        this._onChange.fire(!i || !l ? void 0 : {
          extension: l,
          operation: n.operation
        });
      }
      if (e.length) {
        const n = await this.server.extensionManagementService.getExtensionsControlManifest();
        for (const i of e) i.setExtensionsControlManifest(n);
        this.matchInstalledExtensionsWithGallery(e);
      }
    }
    async onDidUpdateExtensionMetadata(t) {
      const e = this.installed.find(n => Yc(n.identifier, t.identifier));
      if (e?.local) {
        const n = e.local.pinned !== t.pinned || e.local.preRelease !== t.preRelease;
        e.local = t, n && this._onChange.fire({
          extension: e
        });
      }
    }
    async matchInstalledExtensionsWithGallery(t) {
      const e = t.filter(i => i.local && !i.gallery && i.local.source !== "resource");
      if (!e.length || !this.galleryService.isEnabled()) return;
      const n = await this.galleryService.getExtensions(e.map(i => ({
        ...i.identifier,
        preRelease: i.local?.preRelease
      })), {
        compatible: !0,
        targetPlatform: await this.server.extensionManagementService.getTargetPlatform()
      }, Qs.None);
      for (const i of t) {
        const r = n.find(s => Yc(s.identifier, i.identifier));
        r && (i.gallery = r, this._onChange.fire({
          extension: i
        }));
      }
    }
    onUninstallExtension(t) {
      const e = this.installed.filter(n => Yc(n.identifier, t))[0];
      if (e) {
        const n = this.uninstalling.filter(i => Yc(i.identifier, t))[0] || e;
        this.uninstalling = [n, ...this.uninstalling.filter(i => !Yc(i.identifier, t))], this._onChange.fire(n ? {
          extension: n
        } : void 0);
      }
    }
    onDidUninstallExtension({
      identifier: t,
      error: e
    }) {
      const n = this.uninstalling.find(i => Yc(i.identifier, t)) || this.installed.find(i => Yc(i.identifier, t));
      this.uninstalling = this.uninstalling.filter(i => !Yc(i.identifier, t)), e || (this.installed = this.installed.filter(i => !Yc(i.identifier, t))), n && this._onChange.fire({
        extension: n
      });
    }
    onEnablementChanged(t) {
      const e = this.local.filter(n => t.some(i => Yc(n.identifier, i.identifier)));
      for (const n of e) if (n.local) {
        const i = this.extensionEnablementService.getEnablementState(n.local);
        i !== n.enablementState && (n.enablementState = i, this._onChange.fire({
          extension: n
        }));
      }
    }
    getExtensionState(t) {
      return t.gallery && this.installing.some(n => !!n.gallery && Yc(n.gallery.identifier, t.gallery.identifier)) ? 0 : this.uninstalling.some(n => Yc(n.identifier, t.identifier)) ? 2 : this.installed.filter(n => n === t || n.gallery && t.gallery && Yc(n.gallery.identifier, t.gallery.identifier))[0] ? 1 : 3;
    }
  };
fXi = Ae([Hw(4, $D), Hw(5, mU), Hw(6, NG), Hw(7, _n), Hw(8, hat)], fXi);