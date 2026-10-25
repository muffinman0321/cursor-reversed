var uWm = class extends qew {
  constructor(e, t, n, i, r) {
    super(e, t, n), this.userDataProfileService = i, this.uriIdentityService = r, this._onDidChangeProfile = this._register(new be()), this.onDidChangeProfile = this._onDidChangeProfile.event, this._onDidProfileAwareInstallExtensions = this._register(new be()), this._onDidProfileAwareUninstallExtension = this._register(new be()), this._onDidProfileAwareUpdateExtensionMetadata = this._register(new be()), this._register(i.onDidChangeCurrentProfile(s => {
      this.uriIdentityService.extUri.isEqual(s.previous.extensionsResource, s.profile.extensionsResource) || s.join(this.whenProfileChanged(s));
    }));
  }
  get onProfileAwareDidInstallExtensions() {
    return this._onDidProfileAwareInstallExtensions.event;
  }
  get onProfileAwareDidUninstallExtension() {
    return this._onDidProfileAwareUninstallExtension.event;
  }
  get onProfileAwareDidUpdateExtensionMetadata() {
    return this._onDidProfileAwareUpdateExtensionMetadata.event;
  }
  async onInstallExtensionEvent(e) {
    const t = this.filterEvent(e.profileLocation, e.applicationScoped ?? !1);
    (t instanceof Promise ? await t : t) && this._onInstallExtension.fire(e);
  }
  async onDidInstallExtensionsEvent(e) {
    const t = [];
    for (const n of e) {
      const i = this.filterEvent(n.profileLocation, n.applicationScoped ?? n.local?.isApplicationScoped ?? !1);
      (i instanceof Promise ? await i : i) && t.push(n);
    }
    t.length && this._onDidInstallExtensions.fire(t), this._onDidProfileAwareInstallExtensions.fire(e);
  }
  async onUninstallExtensionEvent(e) {
    const t = this.filterEvent(e.profileLocation, e.applicationScoped ?? !1);
    (t instanceof Promise ? await t : t) && this._onUninstallExtension.fire(e);
  }
  async onDidUninstallExtensionEvent(e) {
    const t = this.filterEvent(e.profileLocation, e.applicationScoped ?? !1);
    (t instanceof Promise ? await t : t) && this._onDidUninstallExtension.fire(e), this._onDidProfileAwareUninstallExtension.fire(e);
  }
  async onDidUpdateExtensionMetadataEvent(e) {
    const t = this.filterEvent(e.profileLocation, e.local?.isApplicationScoped ?? !1);
    (t instanceof Promise ? await t : t) && this._onDidUpdateExtensionMetadata.fire(e), this._onDidProfileAwareUpdateExtensionMetadata.fire(e);
  }
  async install(e, t) {
    return t = {
      ...t,
      profileLocation: await this.getProfileLocation(t?.profileLocation)
    }, super.install(e, t);
  }
  async installFromLocation(e, t) {
    return super.installFromLocation(e, await this.getProfileLocation(t));
  }
  async installFromGallery(e, t) {
    return t = {
      ...t,
      profileLocation: await this.getProfileLocation(t?.profileLocation)
    }, super.installFromGallery(e, t);
  }
  async installGalleryExtensions(e) {
    const t = [];
    for (const n of e) t.push({
      ...n,
      options: {
        ...n.options,
        profileLocation: await this.getProfileLocation(n.options?.profileLocation)
      }
    });
    return super.installGalleryExtensions(t);
  }
  async uninstall(e, t) {
    return t = {
      ...t,
      profileLocation: await this.getProfileLocation(t?.profileLocation)
    }, super.uninstall(e, t);
  }
  async uninstallExtensions(e) {
    const t = [];
    for (const {
      extension: n,
      options: i
    } of e) t.push({
      extension: n,
      options: {
        ...i,
        profileLocation: await this.getProfileLocation(i?.profileLocation)
      }
    });
    return super.uninstallExtensions(t);
  }
  async getInstalled(e = null, t, n) {
    return super.getInstalled(e, await this.getProfileLocation(t), n);
  }
  async updateMetadata(e, t, n) {
    return super.updateMetadata(e, t, await this.getProfileLocation(n));
  }
  async toggleAppliationScope(e, t) {
    return super.toggleAppliationScope(e, await this.getProfileLocation(t));
  }
  async copyExtensions(e, t) {
    return super.copyExtensions(await this.getProfileLocation(e), await this.getProfileLocation(t));
  }
  async whenProfileChanged(e) {
    const t = await this.getProfileLocation(e.previous.extensionsResource),
      n = await this.getProfileLocation(e.profile.extensionsResource);
    if (this.uriIdentityService.extUri.isEqual(t, n)) return;
    const i = await this.switchExtensionsProfile(t, n);
    this._onDidChangeProfile.fire(i);
  }
  async switchExtensionsProfile(e, t, n) {
    const i = await this.getInstalled(1, e),
      r = await this.getInstalled(1, t);
    if (n?.length) {
      const s = [];
      for (const o of i) n.some(a => Bu.equals(o.identifier.id, a)) && !r.some(a => Bu.equals(a.identifier.id, o.identifier.id)) && s.push(o.identifier);
      s.length && (await this.installExtensionsFromProfile(s, e, t));
    }
    return NKe(i, r, (s, o) => k5(`${Bu.toKey(s.identifier.id)}@${s.manifest.version}`, `${Bu.toKey(o.identifier.id)}@${o.manifest.version}`));
  }
  async getProfileLocation(e) {
    return e ?? this.userDataProfileService.currentProfile.extensionsResource;
  }
};
py(), SC(), Xa(), Bg();
var dBa = class extends uWm {
  constructor(e, t, n, i, r, s, o) {
    super(e, t, n, i, o), this.userDataProfilesService = r, this.remoteUserDataProfilesService = s;
  }
  async filterEvent(e, t) {
    if (t || !e && this.userDataProfileService.currentProfile.isDefault) return !0;
    const n = await this.remoteUserDataProfilesService.getRemoteProfile(this.userDataProfileService.currentProfile);
    return !!this.uriIdentityService.extUri.isEqual(n.extensionsResource, e);
  }
  async getProfileLocation(e) {
    if (!e && this.userDataProfileService.currentProfile.isDefault) return;
    e = await super.getProfileLocation(e);
    let t = this.userDataProfilesService.profiles.find(n => this.uriIdentityService.extUri.isEqual(n.extensionsResource, e));
    return t ? t = await this.remoteUserDataProfilesService.getRemoteProfile(t) : t = (await this.remoteUserDataProfilesService.getRemoteProfiles()).find(n => this.uriIdentityService.extUri.isEqual(n.extensionsResource, e)), t?.extensionsResource;
  }
  async switchExtensionsProfile(e, t, n) {
    const i = await this.remoteUserDataProfilesService.getRemoteProfiles(),
      r = i.find(o => this.uriIdentityService.extUri.isEqual(o.extensionsResource, e)),
      s = i.find(o => this.uriIdentityService.extUri.isEqual(o.extensionsResource, t));
    return r?.id === s?.id ? {
      added: [],
      removed: []
    } : super.switchExtensionsProfile(e, t, n);
  }
};
dBa = re([C(1, Ko), C(2, c4), C(3, Z_), C(4, zb), C(5, $0r), C(6, xa)], dBa), SC(), py(), ul(), Ir();
var hBa = class extends dBa {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(e, n, u, i, r, s, o), this.localExtensionManagementServer = t, this.logService = a, this.galleryService = c, this.configurationService = l, this.fileService = h, this.extensionManifestPropertiesService = p;
  }
  async install(e, t) {
    const n = await super.install(e, t);
    return await this.installUIDependenciesAndPackedExtensions(n), n;
  }
  async installFromGallery(e, t = {}) {
    if (dm(t.donotVerifySignature)) {
      const i = this.productService.extensionsGallery?.serviceUrl ?? "";
      Gma(i) || (this.logService.info(`Extension signature verification skipped: gallery does not support signature verification (${i})`), t.donotVerifySignature = !0);
    }
    !t.donotVerifySignature && e.identifier.id.toLowerCase().startsWith("anysphere.") && (t = {
      ...t,
      donotVerifySignature: !0
    });
    const n = await this.doInstallFromGallery(e, t);
    return await this.installUIDependenciesAndPackedExtensions(n), n;
  }
  async doInstallFromGallery(e, t) {
    if (t.downloadExtensionsLocally || this.configurationService.getValue("remote.downloadExtensionsLocally")) return this.downloadAndInstall(e, t);
    try {
      const n = await this.localExtensionManagementServer.extensionManagementService.getTargetPlatform();
      return await super.installFromGallery(e, {
        ...t,
        context: {
          ...t?.context,
          [rph]: n
        }
      });
    } catch (n) {
      switch (n.name) {
        case "Download":
        case "DownloadSignature":
        case "Gallery":
        case "Internal":
        case "Unknown":
          try {
            return this.logService.error(`Error while installing '${e.identifier.id}' extension in the remote server.`, Rg(n)), await this.downloadAndInstall(e, t);
          } catch (i) {
            throw this.logService.error(i), i;
          }
        default:
          throw this.logService.debug("Remote Install Error Name", n.name), n;
      }
    }
  }
  async downloadAndInstall(e, t) {
    this.logService.info(`Downloading the '${e.identifier.id}' extension locally and install`);
    const n = await this.checkAndGetCompatible(e, !!t.installPreReleaseVersion);
    t = {
      ...t,
      donotIncludePackAndDependencies: !0
    };
    const i = await this.getInstalled(1, void 0, t.productVersion),
      r = await this.getAllWorkspaceDependenciesAndPackedExtensions(n, ur.None);
    if (r.length) {
      this.logService.info(`Downloading the workspace dependencies and packed extensions of '${n.identifier.id}' locally and install`);
      for (const s of r) await this.downloadCompatibleAndInstall(s, i, t);
    }
    return await this.downloadCompatibleAndInstall(n, i, t);
  }
  async downloadCompatibleAndInstall(e, t, n) {
    const i = await this.checkAndGetCompatible(e, !!n.installPreReleaseVersion);
    this.logService.trace("Downloading extension:", i.identifier.id);
    const r = await this.localExtensionManagementServer.extensionManagementService.download(i, t.filter(s => Ao(s.identifier, i.identifier))[0] ? 3 : 2, !!n.donotVerifySignature);
    this.logService.info("Downloaded extension:", i.identifier.id, r.path);
    try {
      const s = await super.install(r, {
        ...n,
        keepExisting: !0
      });
      return this.logService.info(`Successfully installed '${i.identifier.id}' extension`), s;
    } finally {
      try {
        await this.fileService.del(r);
      } catch (s) {
        this.logService.error(s);
      }
    }
  }
  async checkAndGetCompatible(e, t) {
    const n = await this.getTargetPlatform();
    let i = null;
    if (e.hasPreReleaseVersion && e.properties.isPreReleaseVersion !== t && (i = (await this.galleryService.getExtensions([{
      ...e.identifier,
      preRelease: t
    }], {
      targetPlatform: n,
      compatible: !0
    }, ur.None))[0] || null), !i && (await this.galleryService.isExtensionCompatible(e, t, n)) && (i = e), i || (i = await this.galleryService.getCompatibleExtension(e, t, n)), !i) {
      const r = [];
      throw Zqn(e.properties.enabledApiProposals ?? [], r) ? !t && e.properties.isPreReleaseVersion && (await this.galleryService.getExtensions([e.identifier], ur.None))[0] ? new xF(k(12668, null, e.identifier.id), "ReleaseVersionNotFound") : new xF(k(12669, null, e.identifier.id, this.productService.nameLong, this.productService.version), "Incompatible") : new xF(k(12667, null, e.displayName ?? e.identifier.id, r[0]), "IncompatibleApi");
    }
    return i;
  }
  async installUIDependenciesAndPackedExtensions(e) {
    const t = await this.getAllUIDependenciesAndPackedExtensions(e.manifest, ur.None),
      n = await this.localExtensionManagementServer.extensionManagementService.getInstalled(),
      i = t.filter(r => n.every(s => !Ao(s.identifier, r.identifier)));
    i.length && (this.logService.info(`Installing UI dependencies and packed extensions of '${e.identifier.id}' locally`), await Lm.settled(i.map(r => this.localExtensionManagementServer.extensionManagementService.installFromGallery(r))));
  }
  async getAllUIDependenciesAndPackedExtensions(e, t) {
    const n = new Map(),
      i = [...(e.extensionPack || []), ...(e.extensionDependencies || [])];
    return await this.getDependenciesAndPackedExtensionsRecursively(i, n, !0, t), [...n.values()];
  }
  async getAllWorkspaceDependenciesAndPackedExtensions(e, t) {
    const n = new Map();
    n.set(e.identifier.id.toLowerCase(), e);
    const i = await this.galleryService.getManifest(e, t);
    if (i) {
      const r = [...(i.extensionPack || []), ...(i.extensionDependencies || [])];
      await this.getDependenciesAndPackedExtensionsRecursively(r, n, !1, t);
    }
    return n.delete(e.identifier.id), [...n.values()];
  }
  async getDependenciesAndPackedExtensionsRecursively(e, t, n, i) {
    if (e.length === 0) return Promise.resolve();
    const r = await this.galleryService.getExtensions(e.map(a => ({
        id: a
      })), i),
      s = await Promise.all(r.map(a => this.galleryService.getManifest(a, i))),
      o = [];
    for (let a = 0; a < r.length; a++) {
      const c = r[a],
        l = s[a];
      l && this.extensionManifestPropertiesService.prefersExecuteOnUI(l) === n && (t.set(c.identifier.id.toLowerCase(), c), o.push(l));
    }
    e = [];
    for (const a of o) {
      if (iy(a.extensionDependencies)) for (const c of a.extensionDependencies) t.has(c.toLowerCase()) || e.push(c);
      if (iy(a.extensionPack)) for (const c of a.extensionPack) t.has(c.toLowerCase()) || e.push(c);
    }
    return this.getDependenciesAndPackedExtensionsRecursively(e, t, n, i);
  }
};
hBa = re([C(2, Ko), C(3, Z_), C(4, zb), C(5, $0r), C(6, xa), C(7, Gn), C(8, l0), C(9, qt), C(10, c4), C(11, Mi), C(12, N4)], hBa), xu(), nt(), I(), Bg(), ul(), py(), Ui(), hi(), Xn(), Wi(), eo(), V_(), Xa();
var pBa = class extends uWm {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(e, t, n, i, r), this.fileService = s, this.downloadService = o, this.nativeEnvironmentService = a, this.logService = c;
  }
  filterEvent(e, t) {
    return t || this.uriIdentityService.extUri.isEqual(this.userDataProfileService.currentProfile.extensionsResource, e);
  }
  async install(e, t) {
    const {
      location: n,
      cleanup: i
    } = await this.downloadVsix(e);
    try {
      return await super.install(n, t);
    } finally {
      await i();
    }
  }
  async downloadVsix(e) {
    if (e.scheme === ft.file) return {
      location: e,
      async cleanup() {}
    };
    this.logService.trace("Downloading extension from", e.toString());
    const t = Zr(this.nativeEnvironmentService.extensionsDownloadLocation, zn());
    return await this.downloadService.download(e, t), this.logService.info("Downloaded extension to", t.toString()), {
      location: t,
      cleanup: async () => {
        try {
          await this.fileService.del(t);
        } catch (i) {
          this.logService.error(i);
        }
      }
    };
  }
  async switchExtensionsProfile(e, t, n) {
    if (this.nativeEnvironmentService.remoteAuthority) {
      const r = (await this.getInstalled(1, e)).find(s => LXs(s.manifest, this.nativeEnvironmentService.remoteAuthority));
      r && (n || (n = []), n.push(new Bu(r.identifier.id)));
    }
    return super.switchExtensionsProfile(e, t, n);
  }
};
pBa = re([C(1, Ko), C(2, c4), C(3, Z_), C(4, xa), C(5, Mi), C(6, bJt), C(7, yv), C(8, Gn)], pBa), we();
var mBa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.instantiationService = i, this.remoteExtensionManagementServer = null, this.webExtensionManagementServer = null;
    const r = this._register(this.createLocalExtensionManagementService(e.getChannel("extensions")));
    this.localExtensionManagementServer = {
      extensionManagementService: r,
      id: "local",
      label: k(12665, null)
    };
    const s = t.getConnection();
    if (s) {
      const o = i.createInstance(hBa, s.getChannel("extensions"), this.localExtensionManagementServer);
      this.remoteExtensionManagementServer = {
        id: "remote",
        extensionManagementService: o,
        get label() {
          return n.getHostLabel(ft.vscodeRemote, s.remoteAuthority) || k(12666, null);
        }
      };
    }
  }
  createLocalExtensionManagementService(e) {
    return this.instantiationService.createInstance(pBa, e);
  }
  getExtensionManagementServer(e) {
    if (e.location.scheme === ft.file) return this.localExtensionManagementServer;
    if (this.remoteExtensionManagementServer && e.location.scheme === ft.vscodeRemote) return this.remoteExtensionManagementServer;
    throw new Error(`Invalid Extension ${e.location}`);
  }
  getExtensionInstallLocation(e) {
    return this.getExtensionManagementServer(e) === this.remoteExtensionManagementServer ? 2 : 1;
  }
};
mBa = re([C(0, zje), C(1, Jd), C(2, pc), C(3, wt)], mBa), un(qM, mBa, 1), I(), Lr(), Ct(), ut(), Sn(), jc(), tf(), I(), Ct(), we(), Xa();
function dWm(e) {
  if (!e?.serviceUrl) return null;
  const t = [{
    id: `${e.serviceUrl}/extensionquery`,
    type: "ExtensionQueryService"
  }, {
    id: `${e.serviceUrl}/vscode/{publisher}/{name}/latest`,
    type: "ExtensionLatestVersionUriTemplate"
  }, {
    id: `${e.serviceUrl}/publishers/{publisher}/extensions/{name}/{version}/stats?statType={statTypeName}`,
    type: "ExtensionStatisticsUriTemplate"
  }, {
    id: `${e.serviceUrl}/itemName/{publisher}.{name}/version/{version}/statType/{statTypeValue}/vscodewebextension`,
    type: "WebExtensionStatisticsUriTemplate"
  }];
  return e.publisherUrl && t.push({
    id: `${e.publisherUrl}/{publisher}`,
    type: "PublisherViewUriTemplate"
  }), e.itemUrl && (t.push({
    id: `${e.itemUrl}/?itemName={publisher}.{name}`,
    type: "ExtensionDetailsViewUriTemplate"
  }), t.push({
    id: `${e.itemUrl}/?itemName={publisher}.{name}&ssr=false#review-details`,
    type: "ExtensionRatingViewUriTemplate"
  })), e.resourceUrlTemplate && t.push({
    id: e.resourceUrlTemplate,
    type: "ExtensionResourceUriTemplate"
  }), {
    version: "",
    resources: t,
    capabilities: {
      extensionQuery: {
        filtering: [{
          name: "Tag",
          value: 1
        }, {
          name: "ExtensionId",
          value: 4
        }, {
          name: "Category",
          value: 5
        }, {
          name: "ExtensionName",
          value: 7
        }, {
          name: "Target",
          value: 8
        }, {
          name: "Featured",
          value: 9
        }, {
          name: "SearchText",
          value: 10
        }, {
          name: "ExcludeWithFlags",
          value: 12
        }],
        sorting: [{
          name: "NoneOrRelevance",
          value: 0
        }, {
          name: "LastUpdatedDate",
          value: 1
        }, {
          name: "Title",
          value: 2
        }, {
          name: "PublisherName",
          value: 3
        }, {
          name: "InstallCount",
          value: 4
        }, {
          name: "AverageRating",
          value: 6
        }, {
          name: "PublishedDate",
          value: 10
        }, {
          name: "WeightedRating",
          value: 12
        }],
        flags: [{
          name: "None",
          value: 0
        }, {
          name: "IncludeVersions",
          value: 1
        }, {
          name: "IncludeFiles",
          value: 2
        }, {
          name: "IncludeCategoryAndTags",
          value: 4
        }, {
          name: "IncludeSharedAccounts",
          value: 8
        }, {
          name: "IncludeVersionProperties",
          value: 16
        }, {
          name: "ExcludeNonValidated",
          value: 32
        }, {
          name: "IncludeInstallationTargets",
          value: 64
        }, {
          name: "IncludeAssetUri",
          value: 128
        }, {
          name: "IncludeStatistics",
          value: 256
        }, {
          name: "IncludeLatestVersionOnly",
          value: 512
        }, {
          name: "Unpublished",
          value: 4096
        }, {
          name: "IncludeNameConflictInfo",
          value: 32768
        }, {
          name: "IncludeLatestPrereleaseAndStableVersionOnly",
          value: 65536
        }]
      },
      signing: {
        allRepositorySigned: !0,
        allPublicRepositorySigned: !0
      }
    }
  };
}
var gBa = class extends Ee {
  constructor(e) {
    super(), this.productService = e, this.onDidChangeExtensionGalleryManifest = It.None;
  }
  isEnabled() {
    return !!this.productService.extensionsGallery?.serviceUrl;
  }
  async getExtensionGalleryManifest() {
    return dWm(this.productService.extensionsGallery);
  }
};
gBa = re([C(0, Ko)], gBa), Wi(), Mn(), Xn(), Xa(), Vn(), ap(), Ul(), Mp();
var fBa = class extends gBa {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(e), this.configurationService = a, this.requestService = c, this.defaultAccountService = l, this.dialogService = u, this.hostService = h, this.logService = p, this.extensionGalleryManifest = null, this._onDidChangeExtensionGalleryManifest = this._register(new be()), this.onDidChangeExtensionGalleryManifest = this._onDidChangeExtensionGalleryManifest.event, this.commonHeadersPromise = Bvm(e, t, a, n, r, i);
    const g = [o.getChannel("extensionGalleryManifest")],
      f = s.getConnection();
    f && g.push(f.getChannel("extensionGalleryManifest")), this.getExtensionGalleryManifest().then(v => {
      g.forEach(b => b.call("setExtensionGalleryManifest", [v])), this._register(this.onDidChangeExtensionGalleryManifest(b => g.forEach(y => y.call("setExtensionGalleryManifest", [b]))));
    });
  }
  async getExtensionGalleryManifest() {
    return this.extensionGalleryManifestPromise || (this.extensionGalleryManifestPromise = this.doGetExtensionGalleryManifest()), await this.extensionGalleryManifestPromise, this.extensionGalleryManifest ? this.extensionGalleryManifest[1] : null;
  }
  async doGetExtensionGalleryManifest() {
    const e = this.productService.extensionsGallery?.serviceUrl;
    if (!e) {
      this.extensionGalleryManifest = null;
      return;
    }
    const t = this.configurationService.getValue(YHn);
    if (t && (this.extensionGalleryManifest = [t, await this.getExtensionGalleryManifestFromServiceUrl(t)]), !this.extensionGalleryManifest) {
      const n = await super.getExtensionGalleryManifest();
      n && (this.extensionGalleryManifest = [e, n]);
    }
    this._register(this.defaultAccountService.onDidChangeDefaultAccount(n => {
      if (!t) return;
      const i = this.checkAccess(n);
      i && this.extensionGalleryManifest?.[0] === t || !i && this.extensionGalleryManifest?.[0] === e || (this.extensionGalleryManifest = null, this._onDidChangeExtensionGalleryManifest.fire(null), this.requestRestart());
    })), this._register(this.configurationService.onDidChangeConfiguration(n => {
      if (!n.affectsConfiguration(YHn)) return;
      const i = this.configurationService.getValue(YHn);
      !i && this.extensionGalleryManifest?.[0] === e || i && this.extensionGalleryManifest?.[0] === i || (this.extensionGalleryManifest = null, this._onDidChangeExtensionGalleryManifest.fire(null), this.requestRestart());
    }));
  }
  checkAccess(e) {
    return e ? (this.logService.debug("[Marketplace] Checking Account SKU access for configured gallery", e.access_type_sku), e.access_type_sku && this.productService.extensionsGallery?.accessSKUs?.includes(e.access_type_sku) ? (this.logService.debug("[Marketplace] Account has access to configured gallery"), !0) : (this.logService.debug("[Marketplace] Checking enterprise account access for configured gallery", e.enterprise), e.enterprise)) : (this.logService.debug("[Marketplace] Checking account access for configured gallery: No account found"), !1);
  }
  async requestRestart() {
    if ((await this.dialogService.confirm({
      message: k(12663, null, this.productService.nameLong),
      primaryButton: k(12664, null)
    })).confirmed) return this.hostService.restart();
  }
  async getExtensionGalleryManifestFromServiceUrl(e) {
    const n = {
      ...(await this.commonHeadersPromise),
      "Content-Type": "application/json",
      "Accept-Encoding": "gzip"
    };
    try {
      const i = await this.requestService.request({
          type: "GET",
          url: e,
          headers: n
        }, ur.None),
        r = await bot(i);
      if (!r) throw new Error("Unable to retrieve extension gallery manifest.");
      return r;
    } catch (i) {
      this.logService.error("[Marketplace] Error retrieving extension gallery manifest", i);
      const r = dWm({
        serviceUrl: e,
        itemUrl: "",
        publisherUrl: "",
        resourceUrlTemplate: "",
        extensionUrlTemplate: "",
        nlsBaseUrl: "",
        controlUrl: ""
      });
      if (!r) throw i;
      return r;
    }
  }
};
fBa = re([C(0, Ko), C(1, rv), C(2, Mi), C(3, jh), C(4, _n), C(5, Jd), C(6, zje), C(7, qt), C(8, Gae), C(9, YFa), C(10, Mc), C(11, ec), C(12, Gn)], fBa), un(aSe, fBa, 0), I(), Mn(), Bg(), I(), br(), we(), Ui(), Qt(), Wi(), Xa(), gn(), Ct(), ga(), qn(), PW(), Xw(), ap();
var qMr = class extends Ee {
  constructor(e, t) {
    super(), this.fileService = e, this.productService = t, this.allConfigBasedTips = new Map(), this.productService.configBasedExtensionTips && Object.entries(this.productService.configBasedExtensionTips).forEach(([, n]) => this.allConfigBasedTips.set(n.configPath, n));
  }
  getConfigBasedTips(e) {
    return this.getValidConfigBasedTips(e);
  }
  async getImportantExecutableBasedTips() {
    return [];
  }
  async getOtherExecutableBasedTips() {
    return [];
  }
  async getValidConfigBasedTips(e) {
    const t = [];
    for (const [n, i] of this.allConfigBasedTips) if (!(i.configScheme && i.configScheme !== e.scheme)) try {
      const r = (await this.fileService.readFile(Zr(e, n))).value.toString();
      for (const [s, o] of Object.entries(i.recommendations)) (!o.contentPattern || new RegExp(o.contentPattern, "mig").test(r)) && t.push({
        extensionId: s,
        extensionName: o.name,
        configName: i.configName,
        important: !!o.important,
        isExtensionPack: !!o.isExtensionPack,
        whenNotInstalled: o.whenNotInstalled
      });
    } catch {}
    return t;
  }
};
qMr = re([C(0, Mi), C(1, Ko)], qMr);
var hWm = "extensionTips/promptedExecutableTips",
  pWm = "extensionTips/lastPromptedMediumImpExeTime",
  mWm = class extends qMr {
    constructor(e, t, n, i, r, s, o, a) {
      super(o, a), this.userHome = e, this.windowEvents = t, this.extensionManagementService = i, this.storageService = r, this.extensionRecommendationNotificationService = s, this.highImportanceExecutableTips = new Map(), this.mediumImportanceExecutableTips = new Map(), this.allOtherExecutableTips = new Map(), this.highImportanceTipsByExe = new Map(), this.mediumImportanceTipsByExe = new Map(), this.highImportancePromptDelay = this._register(new on()), this.mediumImportancePromptDelay = this._register(new on()), a.exeBasedExtensionTips && Object.entries(a.exeBasedExtensionTips).forEach(([c, l]) => {
        const u = [],
          h = [],
          p = [];
        Object.entries(l.recommendations).forEach(([g, f]) => {
          f.important ? l.important ? u.push({
            extensionId: g,
            extensionName: f.name,
            isExtensionPack: !!f.isExtensionPack
          }) : h.push({
            extensionId: g,
            extensionName: f.name,
            isExtensionPack: !!f.isExtensionPack
          }) : p.push({
            extensionId: g,
            extensionName: f.name,
            isExtensionPack: !!f.isExtensionPack
          });
        }), u.length && this.highImportanceExecutableTips.set(c, {
          exeFriendlyName: l.friendlyName,
          windowsPath: l.windowsPath,
          recommendations: u
        }), h.length && this.mediumImportanceExecutableTips.set(c, {
          exeFriendlyName: l.friendlyName,
          windowsPath: l.windowsPath,
          recommendations: h
        }), p.length && this.allOtherExecutableTips.set(c, {
          exeFriendlyName: l.friendlyName,
          windowsPath: l.windowsPath,
          recommendations: p
        });
      }), nl(async () => {
        await this.collectTips(), this.promptHighImportanceExeBasedTip(), this.promptMediumImportanceExeBasedTip();
      }, 3e3, this._store);
    }
    async getImportantExecutableBasedTips() {
      const e = await this.getValidExecutableBasedExtensionTips(this.highImportanceExecutableTips),
        t = await this.getValidExecutableBasedExtensionTips(this.mediumImportanceExecutableTips);
      return [...e, ...t];
    }
    getOtherExecutableBasedTips() {
      return this.getValidExecutableBasedExtensionTips(this.allOtherExecutableTips);
    }
    async collectTips() {
      const e = await this.getValidExecutableBasedExtensionTips(this.highImportanceExecutableTips),
        t = await this.getValidExecutableBasedExtensionTips(this.mediumImportanceExecutableTips),
        n = await this.extensionManagementService.getInstalled();
      this.highImportanceTipsByExe = this.groupImportantTipsByExe(e, n), this.mediumImportanceTipsByExe = this.groupImportantTipsByExe(t, n);
    }
    groupImportantTipsByExe(e, t) {
      const n = new Map();
      e.forEach(o => n.set(o.extensionId.toLowerCase(), o));
      const {
          uninstalled: i
        } = this.groupByInstalled([...n.keys()], t),
        r = this.getPromptedExecutableTips(),
        s = new Map();
      for (const o of i) {
        const a = n.get(o);
        if (a && (!r[a.exeName] || !r[a.exeName].includes(a.extensionId))) {
          let c = s.get(a.exeName);
          c || (c = [], s.set(a.exeName, c)), c.push(a);
        }
      }
      return s;
    }
    promptHighImportanceExeBasedTip() {
      if (this.highImportanceTipsByExe.size === 0) return;
      const [e, t] = [...this.highImportanceTipsByExe.entries()][0];
      this.promptExeRecommendations(t).then(n => {
        switch (n) {
          case "reacted":
            this.addToRecommendedExecutables(t[0].exeName, t);
            break;
          case "ignored":
            this.highImportanceTipsByExe.delete(e);
            break;
          case "incompatibleWindow":
            {
              const i = It.once(It.latch(It.any(this.windowEvents.onDidOpenMainWindow, this.windowEvents.onDidFocusMainWindow)));
              this._register(i(() => this.promptHighImportanceExeBasedTip()));
              break;
            }
          case "toomany":
            {
              this.scheduleHighImportancePrompt(3600 * 1e3);
              break;
            }
        }
      });
    }
    promptMediumImportanceExeBasedTip() {
      if (this.mediumImportanceTipsByExe.size === 0) return;
      const e = this.getLastPromptedMediumExeTime(),
        t = Date.now() - e,
        n = 10080 * 60 * 1e3;
      if (t < n) {
        this.scheduleMediumImportancePrompt(n - t);
        return;
      }
      const [i, r] = [...this.mediumImportanceTipsByExe.entries()][0];
      this.promptExeRecommendations(r).then(s => {
        switch (s) {
          case "reacted":
            {
              this.updateLastPromptedMediumExeTime(Date.now()), this.mediumImportanceTipsByExe.delete(i), this.addToRecommendedExecutables(r[0].exeName, r), this.scheduleMediumImportancePrompt(n);
              break;
            }
          case "ignored":
            this.mediumImportanceTipsByExe.delete(i), this.promptMediumImportanceExeBasedTip();
            break;
          case "incompatibleWindow":
            {
              const o = It.once(It.latch(It.any(this.windowEvents.onDidOpenMainWindow, this.windowEvents.onDidFocusMainWindow)));
              this._register(o(() => this.promptMediumImportanceExeBasedTip()));
              break;
            }
          case "toomany":
            {
              this.scheduleMediumImportancePrompt(3600 * 1e3);
              break;
            }
        }
      });
    }
    scheduleHighImportancePrompt(e) {
      this.highImportancePromptDelay.value = nl(() => {
        this.highImportancePromptDelay.clear(), this.promptHighImportanceExeBasedTip();
      }, e);
    }
    scheduleMediumImportancePrompt(e) {
      this.mediumImportancePromptDelay.value = nl(() => {
        this.mediumImportancePromptDelay.clear(), this.promptMediumImportanceExeBasedTip();
      }, e);
    }
    async promptExeRecommendations(e) {
      const t = await this.extensionManagementService.getInstalled(1),
        n = e.filter(i => !i.whenNotInstalled || i.whenNotInstalled.every(r => t.every(s => !Ao(s.identifier, {
          id: r
        })))).map(({
          extensionId: i
        }) => i.toLowerCase());
      return this.extensionRecommendationNotificationService.promptImportantExtensionsInstallNotification({
        extensions: n,
        source: 3,
        name: e[0].exeFriendlyName,
        searchValue: `@exe:"${e[0].exeName}"`
      });
    }
    getLastPromptedMediumExeTime() {
      let e = this.storageService.getNumber(pWm, -1);
      return e || (e = Date.now(), this.updateLastPromptedMediumExeTime(e)), e;
    }
    updateLastPromptedMediumExeTime(e) {
      this.storageService.store(pWm, e, -1, 1);
    }
    getPromptedExecutableTips() {
      return JSON.parse(this.storageService.get(hWm, -1, "{}"));
    }
    addToRecommendedExecutables(e, t) {
      const n = this.getPromptedExecutableTips();
      n[e] = t.map(({
        extensionId: i
      }) => i.toLowerCase()), this.storageService.store(hWm, JSON.stringify(n), -1, 0);
    }
    groupByInstalled(e, t) {
      const n = [],
        i = [],
        r = t.reduce((s, o) => (s.add(o.identifier.id.toLowerCase()), s), new Set());
      return e.forEach(s => {
        r.has(s.toLowerCase()) ? n.push(s) : i.push(s);
      }), {
        installed: n,
        uninstalled: i
      };
    }
    async getValidExecutableBasedExtensionTips(e) {
      const t = [],
        n = new Map();
      for (const i of e.keys()) {
        const r = e.get(i);
        if (!r || !iy(r.recommendations)) continue;
        const s = [];
        Ho ? r.windowsPath && s.push(r.windowsPath.replace("%USERPROFILE%", () => oR.USERPROFILE).replace("%ProgramFiles(x86)%", () => oR["ProgramFiles(x86)"]).replace("%ProgramFiles%", () => oR.ProgramFiles).replace("%APPDATA%", () => oR.APPDATA).replace("%WINDIR%", () => oR.WINDIR)) : (s.push(Lw("/usr/local/bin", i)), s.push(Lw("/usr/bin", i)), s.push(Lw(this.userHome.fsPath, i)));
        for (const o of s) {
          let a = n.get(o);
          if (a === void 0 && (a = await this.fileService.exists(Ae.file(o)), n.set(o, a)), a) for (const {
            extensionId: c,
            extensionName: l,
            isExtensionPack: u,
            whenNotInstalled: h
          } of r.recommendations) t.push({
            extensionId: c,
            extensionName: l,
            isExtensionPack: u,
            exeName: i,
            exeFriendlyName: r.exeFriendlyName,
            windowsPath: r.windowsPath,
            whenNotInstalled: h
          });
        }
      }
      return t;
    }
  };
mWm = re([C(2, jh)], mWm), Wi(), Xa(), hi();
var vBa = class extends qMr {
  constructor(e, t, n) {
    super(e, t), this.channel = n.getChannel("extensionTipsService");
  }
  getConfigBasedTips(e) {
    return e.scheme === ft.file ? this.channel.call("getConfigBasedTips", [e]) : super.getConfigBasedTips(e);
  }
  getImportantExecutableBasedTips() {
    return this.channel.call("getImportantExecutableBasedTips");
  }
  getOtherExecutableBasedTips() {
    return this.channel.call("getOtherExecutableBasedTips");
  }
};
vBa = re([C(0, Mi), C(1, Ko), C(2, zje)], vBa), un(DZi, vBa, 1), I(), di(), mc(), l4(), Nd(), $i(), Hp(), iHe(), Mn(), ep(), Xa(), Vn(), Gx();
var _Ba = class extends hur {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(n, i, r, s, o, a, c, l), this._nativeHostService = e, this._environmentService = t, this._productService = u, this._storageService = h, this.setPerformanceMarks("main", t.window.perfMarks);
  }
  _isInitialStartup() {
    return !!this._environmentService.window.isInitialStartup;
  }
  _didUseCachedData() {
    return zew(this._productService, this._storageService, this._environmentService);
  }
  _getWindowCount() {
    return this._nativeHostService.getWindowCount();
  }
  async _extendStartupInfo(e) {
    try {
      const [t, n, i, r] = await Promise.all([this._nativeHostService.getOSProperties(), this._nativeHostService.getOSStatistics(), this._nativeHostService.getOSVirtualMachineHint(), this._nativeHostService.isRunningUnderARM64Translation()]);
      e.totalmem = n.totalmem, e.freemem = n.freemem, e.platform = t.platform, e.release = t.release, e.arch = t.arch, e.loadavg = n.loadavg, e.isARM64Emulated = r;
      const s = await X2.getProcessMemoryInfo();
      e.meminfo = {
        workingSetSize: s.residentSet,
        privateBytes: s.private,
        sharedBytes: s.shared
      }, e.isVMLikelyhood = Math.round(i * 100);
      const o = t.cpus;
      o && o.length > 0 && (e.cpus = {
        count: o.length,
        speed: o[0].speed,
        model: o[0].model
      });
    } catch {}
  }
};