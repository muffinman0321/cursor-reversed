var iey = class extends XDx {
  constructor(t, e, n, i, r) {
    super(t, e, n), this.userDataProfileService = i, this.uriIdentityService = r, this._onDidChangeProfile = this._register(new Ze()), this.onDidChangeProfile = this._onDidChangeProfile.event, this._onDidProfileAwareInstallExtensions = this._register(new Ze()), this._onDidProfileAwareUninstallExtension = this._register(new Ze()), this._onDidProfileAwareUpdateExtensionMetadata = this._register(new Ze()), this._register(i.onDidChangeCurrentProfile(s => {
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
  async onInstallExtensionEvent(t) {
    const e = this.filterEvent(t.profileLocation, t.applicationScoped ?? !1);
    (e instanceof Promise ? await e : e) && this._onInstallExtension.fire(t);
  }
  async onDidInstallExtensionsEvent(t) {
    const e = [];
    for (const n of t) {
      const i = this.filterEvent(n.profileLocation, n.applicationScoped ?? n.local?.isApplicationScoped ?? !1);
      (i instanceof Promise ? await i : i) && e.push(n);
    }
    e.length && this._onDidInstallExtensions.fire(e), this._onDidProfileAwareInstallExtensions.fire(t);
  }
  async onUninstallExtensionEvent(t) {
    const e = this.filterEvent(t.profileLocation, t.applicationScoped ?? !1);
    (e instanceof Promise ? await e : e) && this._onUninstallExtension.fire(t);
  }
  async onDidUninstallExtensionEvent(t) {
    const e = this.filterEvent(t.profileLocation, t.applicationScoped ?? !1);
    (e instanceof Promise ? await e : e) && this._onDidUninstallExtension.fire(t), this._onDidProfileAwareUninstallExtension.fire(t);
  }
  async onDidUpdateExtensionMetadataEvent(t) {
    const e = this.filterEvent(t.profileLocation, t.local?.isApplicationScoped ?? !1);
    (e instanceof Promise ? await e : e) && this._onDidUpdateExtensionMetadata.fire(t), this._onDidProfileAwareUpdateExtensionMetadata.fire(t);
  }
  async install(t, e) {
    return e = {
      ...e,
      profileLocation: await this.getProfileLocation(e?.profileLocation)
    }, super.install(t, e);
  }
  async installFromLocation(t, e) {
    return super.installFromLocation(t, await this.getProfileLocation(e));
  }
  async installFromGallery(t, e) {
    return e = {
      ...e,
      profileLocation: await this.getProfileLocation(e?.profileLocation)
    }, super.installFromGallery(t, e);
  }
  async installGalleryExtensions(t) {
    const e = [];
    for (const n of t) e.push({
      ...n,
      options: {
        ...n.options,
        profileLocation: await this.getProfileLocation(n.options?.profileLocation)
      }
    });
    return super.installGalleryExtensions(e);
  }
  async uninstall(t, e) {
    return e = {
      ...e,
      profileLocation: await this.getProfileLocation(e?.profileLocation)
    }, super.uninstall(t, e);
  }
  async uninstallExtensions(t) {
    const e = [];
    for (const {
      extension: n,
      options: i
    } of t) e.push({
      extension: n,
      options: {
        ...i,
        profileLocation: await this.getProfileLocation(i?.profileLocation)
      }
    });
    return super.uninstallExtensions(e);
  }
  async getInstalled(t = null, e, n) {
    return super.getInstalled(t, await this.getProfileLocation(e), n);
  }
  async updateMetadata(t, e, n) {
    return super.updateMetadata(t, e, await this.getProfileLocation(n));
  }
  async toggleAppliationScope(t, e) {
    return super.toggleAppliationScope(t, await this.getProfileLocation(e));
  }
  async copyExtensions(t, e) {
    return super.copyExtensions(await this.getProfileLocation(t), await this.getProfileLocation(e));
  }
  async whenProfileChanged(t) {
    const e = await this.getProfileLocation(t.previous.extensionsResource),
      n = await this.getProfileLocation(t.profile.extensionsResource);
    if (this.uriIdentityService.extUri.isEqual(e, n)) return;
    const i = await this.switchExtensionsProfile(e, n);
    this._onDidChangeProfile.fire(i);
  }
  async switchExtensionsProfile(t, e, n) {
    const i = await this.getInstalled(1, t),
      r = await this.getInstalled(1, e);
    if (n?.length) {
      const s = [];
      for (const o of i) n.some(a => am.equals(o.identifier.id, a)) && !r.some(a => am.equals(a.identifier.id, o.identifier.id)) && s.push(o.identifier);
      s.length && (await this.installExtensionsFromProfile(s, t, e));
    }
    return W4t(i, r, (s, o) => cZ(`${am.toKey(s.identifier.id)}@${s.manifest.version}`, `${am.toKey(o.identifier.id)}@${o.manifest.version}`));
  }
  async getProfileLocation(t) {
    return t ?? this.userDataProfileService.currentProfile.extensionsResource;
  }
};
Rw(), s2(), au(), By();
var Wcu = class extends iey {
  constructor(t, e, n, i, r, s, o) {
    super(t, e, n, i, o), this.userDataProfilesService = r, this.remoteUserDataProfilesService = s;
  }
  async filterEvent(t, e) {
    if (e || !t && this.userDataProfileService.currentProfile.isDefault) return !0;
    const n = await this.remoteUserDataProfilesService.getRemoteProfile(this.userDataProfileService.currentProfile);
    return !!this.uriIdentityService.extUri.isEqual(n.extensionsResource, t);
  }
  async getProfileLocation(t) {
    if (!t && this.userDataProfileService.currentProfile.isDefault) return;
    t = await super.getProfileLocation(t);
    let e = this.userDataProfilesService.profiles.find(n => this.uriIdentityService.extUri.isEqual(n.extensionsResource, t));
    return e ? e = await this.remoteUserDataProfilesService.getRemoteProfile(e) : e = (await this.remoteUserDataProfilesService.getRemoteProfiles()).find(n => this.uriIdentityService.extUri.isEqual(n.extensionsResource, t)), e?.extensionsResource;
  }
  async switchExtensionsProfile(t, e, n) {
    const i = await this.remoteUserDataProfilesService.getRemoteProfiles(),
      r = i.find(o => this.uriIdentityService.extUri.isEqual(o.extensionsResource, t)),
      s = i.find(o => this.uriIdentityService.extUri.isEqual(o.extensionsResource, e));
    return r?.id === s?.id ? {
      added: [],
      removed: []
    } : super.switchExtensionsProfile(t, e, n);
  }
};
Wcu = Ae([F(1, _c), F(2, Yae), F(3, O0), F(4, dP), F(5, WYs), F(6, rh)], Wcu), s2(), Rw(), zp(), FOn(), Eo();
var Gcu = class extends Wcu {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(t, n, u, i, r, s, o), this.localExtensionManagementServer = e, this.logService = a, this.galleryService = l, this.configurationService = c, this.fileService = d, this.extensionManifestPropertiesService = h;
  }
  async install(t, e) {
    const n = await super.install(t, e);
    return await this.installUIDependenciesAndPackedExtensions(n), n;
  }
  async installFromGallery(t, e = {}) {
    if (Dv(e.donotVerifySignature)) {
      const i = this.productService.extensionsGallery?.serviceUrl ?? "";
      dHc(i) || (this.logService.info(`Extension signature verification skipped: gallery does not support signature verification (${i})`), e.donotVerifySignature = !0);
    }
    !e.donotVerifySignature && t.identifier.id.toLowerCase().startsWith("anysphere.") && (e = {
      ...e,
      donotVerifySignature: !0
    });
    const n = await this.doInstallFromGallery(t, e);
    return await this.installUIDependenciesAndPackedExtensions(n), n;
  }
  async doInstallFromGallery(t, e) {
    if (e.downloadExtensionsLocally || this.configurationService.getValue("remote.downloadExtensionsLocally")) return this.downloadAndInstall(t, e);
    try {
      const n = await this.localExtensionManagementServer.extensionManagementService.getTargetPlatform();
      return await super.installFromGallery(t, {
        ...e,
        context: {
          ...e?.context,
          [Ysf]: n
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
            return this.logService.error(`Error while installing '${t.identifier.id}' extension in the remote server.`, Gg(n)), await this.downloadAndInstall(t, e);
          } catch (i) {
            throw this.logService.error(i), i;
          }
        default:
          throw this.logService.debug("Remote Install Error Name", n.name), n;
      }
    }
  }
  async downloadAndInstall(t, e) {
    this.logService.info(`Downloading the '${t.identifier.id}' extension locally and install`);
    const n = await this.checkAndGetCompatible(t, !!e.installPreReleaseVersion);
    e = {
      ...e,
      donotIncludePackAndDependencies: !0
    };
    const i = await this.getInstalled(1, void 0, e.productVersion),
      r = await this.getAllWorkspaceDependenciesAndPackedExtensions(n, Qs.None);
    if (r.length) {
      this.logService.info(`Downloading the workspace dependencies and packed extensions of '${n.identifier.id}' locally and install`);
      for (const s of r) await this.downloadCompatibleAndInstall(s, i, e);
    }
    return await this.downloadCompatibleAndInstall(n, i, e);
  }
  async downloadCompatibleAndInstall(t, e, n) {
    const i = await this.checkAndGetCompatible(t, !!n.installPreReleaseVersion);
    this.logService.trace("Downloading extension:", i.identifier.id);
    const r = await this.localExtensionManagementServer.extensionManagementService.download(i, e.filter(s => Yc(s.identifier, i.identifier))[0] ? 3 : 2, !!n.donotVerifySignature);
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
  async checkAndGetCompatible(t, e) {
    const n = await this.getTargetPlatform();
    let i = null;
    if (t.hasPreReleaseVersion && t.properties.isPreReleaseVersion !== e && (i = (await this.galleryService.getExtensions([{
      ...t.identifier,
      preRelease: e
    }], {
      targetPlatform: n,
      compatible: !0
    }, Qs.None))[0] || null), !i && (await this.galleryService.isExtensionCompatible(t, e, n)) && (i = t), i || (i = await this.galleryService.getCompatibleExtension(t, e, n)), !i) {
      const r = [];
      throw WFi(t.properties.enabledApiProposals ?? [], r) ? !e && t.properties.isPreReleaseVersion && (await this.galleryService.getExtensions([t.identifier], Qs.None))[0] ? new GB(D(12668, null, t.identifier.id), "ReleaseVersionNotFound") : new GB(D(12669, null, t.identifier.id, this.productService.nameLong, this.productService.version), "Incompatible") : new GB(D(12667, null, t.displayName ?? t.identifier.id, r[0]), "IncompatibleApi");
    }
    return i;
  }
  async installUIDependenciesAndPackedExtensions(t) {
    const e = await this.getAllUIDependenciesAndPackedExtensions(t.manifest, Qs.None),
      n = await this.localExtensionManagementServer.extensionManagementService.getInstalled(),
      i = e.filter(r => n.every(s => !Yc(s.identifier, r.identifier)));
    i.length && (this.logService.info(`Installing UI dependencies and packed extensions of '${t.identifier.id}' locally`), await x_.settled(i.map(r => this.localExtensionManagementServer.extensionManagementService.installFromGallery(r))));
  }
  async getAllUIDependenciesAndPackedExtensions(t, e) {
    const n = new Map(),
      i = [...(t.extensionPack || []), ...(t.extensionDependencies || [])];
    return await this.getDependenciesAndPackedExtensionsRecursively(i, n, !0, e), [...n.values()];
  }
  async getAllWorkspaceDependenciesAndPackedExtensions(t, e) {
    const n = new Map();
    n.set(t.identifier.id.toLowerCase(), t);
    const i = await this.galleryService.getManifest(t, e);
    if (i) {
      const r = [...(i.extensionPack || []), ...(i.extensionDependencies || [])];
      await this.getDependenciesAndPackedExtensionsRecursively(r, n, !1, e);
    }
    return n.delete(t.identifier.id), [...n.values()];
  }
  async getDependenciesAndPackedExtensionsRecursively(t, e, n, i) {
    if (t.length === 0) return Promise.resolve();
    const r = await this.galleryService.getExtensions(t.map(a => ({
        id: a
      })), i),
      s = await Promise.all(r.map(a => this.galleryService.getManifest(a, i))),
      o = [];
    for (let a = 0; a < r.length; a++) {
      const l = r[a],
        c = s[a];
      c && this.extensionManifestPropertiesService.prefersExecuteOnUI(c) === n && (e.set(l.identifier.id.toLowerCase(), l), o.push(c));
    }
    t = [];
    for (const a of o) {
      if (TC(a.extensionDependencies)) for (const l of a.extensionDependencies) e.has(l.toLowerCase()) || t.push(l);
      if (TC(a.extensionPack)) for (const l of a.extensionPack) e.has(l.toLowerCase()) || t.push(l);
    }
    return this.getDependenciesAndPackedExtensionsRecursively(t, e, n, i);
  }
};
Gcu = Ae([F(2, _c), F(3, O0), F(4, dP), F(5, WYs), F(6, rh), F(7, Ni), F(8, $D), F(9, fi), F(10, Yae), F(11, Vr), F(12, gye)], Gcu), Xf(), kt(), E(), By(), zp(), Rw(), Rr(), Yi(), Xi(), fs(), ta(), M0(), au();
var Gno = class extends iey {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(t, e, n, i, r), this.fileService = s, this.downloadService = o, this.nativeEnvironmentService = a, this.logService = l;
  }
  filterEvent(t, e) {
    return e || this.uriIdentityService.extUri.isEqual(this.userDataProfileService.currentProfile.extensionsResource, t);
  }
  async install(t, e) {
    const {
      location: n,
      cleanup: i
    } = await this.downloadVsix(t);
    try {
      return await super.install(n, e);
    } finally {
      await i();
    }
  }
  async downloadVsix(t) {
    if (t.scheme === Mt.file) return {
      location: t,
      async cleanup() {}
    };
    this.logService.trace("Downloading extension from", t.toString());
    const e = js(this.nativeEnvironmentService.extensionsDownloadLocation, xi());
    return await this.downloadService.download(t, e), this.logService.info("Downloaded extension to", e.toString()), {
      location: e,
      cleanup: async () => {
        try {
          await this.fileService.del(e);
        } catch (i) {
          this.logService.error(i);
        }
      }
    };
  }
  async switchExtensionsProfile(t, e, n) {
    if (this.nativeEnvironmentService.remoteAuthority) {
      const r = (await this.getInstalled(1, t)).find(s => dUa(s.manifest, this.nativeEnvironmentService.remoteAuthority));
      r && (n || (n = []), n.push(new am(r.identifier.id)));
    }
    return super.switchExtensionsProfile(t, e, n);
  }
};
Gno = Ae([F(1, _c), F(2, Yae), F(3, O0), F(4, rh), F(5, Vr), F(6, Krn), F(7, wb), F(8, Ni)], Gno), Ve();
var qno = class extends at {
  constructor(t, e, n, i) {
    super(), this.instantiationService = i, this.remoteExtensionManagementServer = null, this.webExtensionManagementServer = null;
    const r = this._register(this.createLocalExtensionManagementService(t.getChannel("extensions")));
    this.localExtensionManagementServer = {
      extensionManagementService: r,
      id: "local",
      label: D(12665, null)
    };
    const s = e.getConnection();
    if (s) {
      const o = i.createInstance(Gcu, s.getChannel("extensions"), this.localExtensionManagementServer);
      this.remoteExtensionManagementServer = {
        id: "remote",
        extensionManagementService: o,
        get label() {
          return n.getHostLabel(Mt.vscodeRemote, s.remoteAuthority) || D(12666, null);
        }
      };
    }
  }
  createLocalExtensionManagementService(t) {
    return this.instantiationService.createInstance(Gno, t);
  }
  getExtensionManagementServer(t) {
    if (t.location.scheme === Mt.file) return this.localExtensionManagementServer;
    if (this.remoteExtensionManagementServer && t.location.scheme === Mt.vscodeRemote) return this.remoteExtensionManagementServer;
    throw new Error(`Invalid Extension ${t.location}`);
  }
  getExtensionInstallLocation(t) {
    return this.getExtensionManagementServer(t) === this.remoteExtensionManagementServer ? 2 : 1;
  }
};
qno = Ae([F(0, GQe), F(1, Fh), F(2, Kp), F(3, _n)], qno), Cn(i9e, qno, 1), E(), By(), vv(), Iin(), Odt(), Rw(), Cu(), E(), Un(), kt();
var rey = gl("glassLocalExtensionDataCacheService"),
  QDx = class {
    constructor() {
      this._scans = new Map();
    }
    async getInstalled(t, e) {
      for (;;) {
        const n = this._scans.get(t) ?? (() => {
          const i = e().then(r => r.slice());
          return this._scans.set(t, i), i;
        })();
        try {
          const i = await n;
          if (this._scans.get(t) !== n) continue;
          return i.map(r => ({
            ...r
          }));
        } catch (i) {
          throw this._scans.get(t) === n && this._scans.delete(t), i;
        }
      }
    }
    invalidate() {
      this._scans.clear();
    }
  };
Cn(rey, QDx, 1, 1);
var qcu = class extends Gno {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(t, e.vscodeService, n, i, r, s.vscodeService, o, a, l.vscodeService), this._localExtensionDataCache = c, this._register(this.onProfileAwareDidInstallExtensions(() => this._localExtensionDataCache.invalidate())), this._register(this.onProfileAwareDidUninstallExtension(() => this._localExtensionDataCache.invalidate())), this._register(this.onProfileAwareDidUpdateExtensionMetadata(() => this._localExtensionDataCache.invalidate())), this._register(this.onDidChangeProfile(() => this._localExtensionDataCache.invalidate()));
  }
  async getInstalled(t = null, e, n) {
    if (t !== null || e !== void 0 || n !== void 0) return super.getInstalled(t, e, n);
    const i = this.userDataProfileService.currentProfile.id;
    return this._localExtensionDataCache.getInstalled(i, () => super.getInstalled());
  }
  install(t, e) {
    return this._invalidateAfter(() => super.install(t, e));
  }
  installFromLocation(t, e) {
    return this._invalidateAfter(() => super.installFromLocation(t, e));
  }
  installExtensionsFromProfile(t, e, n) {
    return this._invalidateAfter(() => super.installExtensionsFromProfile(t, e, n));
  }
  installFromGallery(t, e) {
    return this._invalidateAfter(() => super.installFromGallery(t, e));
  }
  installGalleryExtensions(t) {
    return this._invalidateAfter(() => super.installGalleryExtensions(t));
  }
  uninstall(t, e) {
    return this._invalidateAfter(() => super.uninstall(t, e));
  }
  uninstallExtensions(t) {
    return this._invalidateAfter(() => super.uninstallExtensions(t));
  }
  updateMetadata(t, e, n) {
    return this._invalidateAfter(() => super.updateMetadata(t, e, n));
  }
  resetPinnedStateForAllUserExtensions(t) {
    return this._invalidateAfter(() => super.resetPinnedStateForAllUserExtensions(t));
  }
  toggleAppliationScope(t, e) {
    return this._invalidateAfter(() => super.toggleAppliationScope(t, e));
  }
  copyExtensions(t, e) {
    return this._invalidateAfter(() => super.copyExtensions(t, e));
  }
  switchExtensionsProfile(t, e, n) {
    return this._invalidateAfter(() => super.switchExtensionsProfile(t, e, n));
  }
  async _invalidateAfter(t) {
    try {
      return await t();
    } finally {
      this._localExtensionDataCache.invalidate();
    }
  }
};
qcu = Ae([F(1, gDt), F(2, Yae), F(3, O0), F(4, YBe), F(5, a_), F(6, Krn), F(7, wb), F(8, Lc), F(9, rey)], qcu);
var ZDx = class extends qno {
  createLocalExtensionManagementService(t) {
    return this.instantiationService.createInstance(qcu, t);
  }
};
E(), Ve(), Un(), kt(), E(), YDe(), jYe(), fo(), Ve(), rqt(), Lt(), FA(), id(), zd(), WO(), KO(), Cu(), E(), Lt(), M0();
function JDx(t) {
  const e = [];
  for (const n of t) n.extensionId && e.push({
    formatter: n,
    extensionId: n.extensionId.value
  });
  return e;
}
function e3x(t) {
  return t.match(/\s/) ? `'${t}'` : t;
}
async function t3x(t, e, n) {
  const i = n.configuredDefaultFormatterId;
  if (i) {
    const r = e.find(o => am.equals(o.extensionId, i));
    if (r) return {
      kind: "use",
      formatter: r
    };
    const s = await n.probeExtension(i);
    return s?.enabled ? {
      kind: "ask",
      reason: t === 1 ? D("miss.1", "Extension '{0}' is configured as formatter but it cannot format '{1}'-files", s.displayName, n.languageName) : D("miss.2", "Extension '{0}' is configured as formatter but it can only format '{1}'-files as a whole, not selections or parts of it.", s.displayName, n.languageName)
    } : {
      kind: "ask",
      reason: D("config.bad", "Extension '{0}' is configured as formatter but not available. Select a different default formatter to continue.", i)
    };
  }
  return e.length === 1 ? {
    kind: "use",
    formatter: e[0]
  } : {
    kind: "ask",
    reason: D("config.needed", "There are multiple formatters for '{0}' files. One of them should be configured as default formatter.", e3x(n.languageName))
  };
}
var zcu = class extends at {
  constructor(t, e) {
    super(), this.workspaceCollectionService = t, this.logService = e, this.pendingExplicitPick = !1, this._register(v0i.setFormatterSelector((n, i, r, s) => this.select(n, i, r, s)));
  }
  async select(t, e, n, i) {
    const r = this.workspaceCollectionService.findWorkspaceOwningTextModel(e);
    if (!r) {
      this.logService.trace("[GlassFormatterSelection] No materialized workspace owns text model", e.uri.toString());
      return;
    }
    const s = this.resolveWorkspaceServices(r, e),
      o = await t3x(i, t, s.environment);
    if (o.kind === "use") return o.formatter;
    if (n === 2 || this.workspaceCollectionService.findWorkspaceOwningTextModel(e) !== r) return;
    const a = JDx(t);
    if (a.length === 0) {
      this.logService.trace("[GlassFormatterSelection] Ambiguous formatters but none has an extensionId to offer; skipping", e.uri.toString());
      return;
    }
    if (!this.pendingExplicitPick) {
      this.pendingExplicitPick = !0;
      try {
        return await this.pickAndPersist(a, e, o.reason, r, s);
      } finally {
        this.pendingExplicitPick = !1;
      }
    }
  }
  resolveWorkspaceServices(t, e) {
    const n = dg(t, bL),
      i = dg(t, _Ee),
      r = dg(t, nd),
      s = dg(t, mU),
      o = HO(fre),
      a = i.getLanguageName(e.getLanguageId()) || e.getLanguageId();
    return {
      configurationService: n,
      quickInputService: o,
      environment: {
        configuredDefaultFormatterId: n.getValue("editor.defaultFormatter", {
          resource: e.uri,
          overrideIdentifier: e.getLanguageId()
        }) || void 0,
        languageName: a,
        probeExtension: async l => {
          const c = await r.getExtension(l);
          if (c) return {
            displayName: c.displayName || c.name,
            enabled: s.isEnabled(fKt(c))
          };
        }
      }
    };
  }
  async pickAndPersist(t, e, n, i, r) {
    if (e.isDisposed()) return;
    const s = t.map(c => ({
        formatter: c.formatter,
        extensionId: c.extensionId,
        label: c.formatter.displayName || c.extensionId,
        description: c.extensionId
      })),
      o = new Al(),
      a = e.onWillDispose(() => o.cancel());
    let l;
    try {
      l = await r.quickInputService.pick(s, {
        title: n,
        placeHolder: D("select", "Select a default formatter for '{0}' files", r.environment.languageName)
      }, o.token);
    } finally {
      a.dispose(), o.dispose();
    }
    if (!(!l || e.isDisposed() || this.workspaceCollectionService.findWorkspaceOwningTextModel(e) !== i)) {
      try {
        await r.configurationService.updateValue("editor.defaultFormatter", l.extensionId, {
          resource: e.uri,
          overrideIdentifier: e.getLanguageId()
        });
      } catch (c) {
        this.logService.warn("[GlassFormatterSelection] Failed to persist editor.defaultFormatter; formatting anyway", c);
      }
      return l.formatter;
    }
  }
};
zcu = Ae([F(0, i0), F(1, Lc)], zcu), E(), qn(), Ns(), mp(), Ve(), Hl(), BKt(), ul(), gv(), Mee(), wB_(), ux(), Cu();
var Vcu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.agentRepositoryService = t, this.activeAgentService = e, this.composerDataService = n, this.hostService = i, this.logService = r, this._register(t.onDidAgentBecomeUnread(s => {
      this.onAgentBecameUnread(s);
    })), this._register(e.onDidChangeActiveAgentId(() => {
      this.heldUnreadAgentId = void 0;
    })), this._register(i.onDidChangeFocus(() => {
      this.onAttentionChanged();
    })), this._register(si(Ut.document, "visibilitychange", () => {
      this.onAttentionChanged();
    })), this._register(On(RIT(() => {
      this.onAttentionChanged();
    })));
  }
  isAttendingTo(t) {
    return this.hostService.hasFocus && Ut.document.visibilityState === "visible" && AIT(t) !== !1;
  }
  isDisplayed(t) {
    return b2f({
      composerId: t,
      activeGlassAgentId: this.activeAgentService.getActiveAgentId(),
      getComposerData: e => this.composerDataService.getComposerDataIfLoaded(e)
    });
  }
  onAgentBecameUnread(t) {
    if (!(!wc(t.id) || !this.isDisplayed(t.id))) {
      if (!this.isAttendingTo(t.id)) {
        this.heldUnreadAgentId = t.id;
        return;
      }
      this.markRead(t);
    }
  }
  onAttentionChanged() {
    const t = this.heldUnreadAgentId;
    if (t === void 0) return;
    if (!this.isDisplayed(t)) {
      this.heldUnreadAgentId = void 0;
      return;
    }
    if (!this.isAttendingTo(t)) return;
    this.heldUnreadAgentId = void 0;
    const e = this.agentRepositoryService.getAgentHeader(t);
    e !== void 0 && this.markRead(e);
  }
  markRead(t) {
    vin({
      header: t,
      agentRepositoryService: this.agentRepositoryService,
      logService: this.logService
    });
  }
};
Vcu = Ae([F(0, oa), F(1, Jp), F(2, no), F(3, $C), F(4, Lc)], Vcu);
var n3x = gl("glassWindowContributions"),
  Kcu = class extends at {
    constructor(t) {
      super(), this._register(t.createInstance(OZs)), this._register(t.createInstance(_on)), this._register(t.createInstance(TZs)), this._register(t.createInstance(zcu)), this._register(t.createInstance(Vcu));
    }
  };
Kcu = Ae([F(0, _n)], Kcu), Cn(n3x, Kcu, 0, 1), E(), R_(), gD(), RW(), lR(), ho(), bi(), Ve(), uP(), Ri(), ur(), _d(), Un(), US(), f1(), Gs(), To(), er(), sa(), cd(), ao(), bs(), bd(), Iv(), jp(), E(), Sn(), qt(), hu(), sp(), Ve(), Xn(), Yi(), hW(), wr(), E(), ho(), qt(), PM(), Ve(), hu(), sp(), Eo(), Sn(), ur(), Jf(), To(), WB();
function ser(t) {
  return Object.isFrozen(t) ? t : od1(t);
}