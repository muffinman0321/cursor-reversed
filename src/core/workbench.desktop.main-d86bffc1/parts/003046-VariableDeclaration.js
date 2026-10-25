var CTk = [...bFm.map(e => e.extensionIds), ...yFm.map(e => e.extensionIds)],
  TTk = "anysphere.cursor-resolver-helper",
  ETk = "anysphere.cursor-agent-worker",
  ITk = "anysphere.cursor-agent-host",
  xTk = "anysphere.cursor-local-agent-runtime",
  ATk = "cursor/useDedicatedLocalAgentRuntimeHost",
  SFm = "anysphere.cursor-always-local",
  RTk = "glass_always_local_agent_workspace",
  MTk = "mechatroner.rainbow-csv",
  DTk = "glass_rainbow_csv_extension",
  ARa = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this._registry = e, this._extensionHostKindPicker = t, this.cursorIsolationEnabled = n, this.cursorAgentHostEnabled = i, this._preferWebWorkerExtHost = r, this._environmentService = s, this._configurationService = o, this._logService = a, this._storageService = c, this._extensionManifestPropertiesService = l, this._runningLocation = new CN(), this._maxLocalProcessAffinity = 0, this._maxLocalWebWorkerAffinity = 0, this._cursorIsolationAffinities = new Set(), this._fanoutGroups = wTk(i).filter(u => u.role !== 5 || kFm(this._storageService)), this._fanoutExtensionGroups = this._fanoutGroups.map(u => u.extensionIds);
    }
    get maxLocalProcessAffinity() {
      return this._maxLocalProcessAffinity;
    }
    get maxLocalWebWorkerAffinity() {
      return this._maxLocalWebWorkerAffinity;
    }
    get cursorIsolationAffinities() {
      return this._cursorIsolationAffinities;
    }
    _getExtensionFilterOptions() {
      return {
        environmentService: this._environmentService,
        storageService: this._storageService,
        checkGate: this._checkGate,
        cursorAgentHostEnabled: this.cursorAgentHostEnabled
      };
    }
    set(e, t) {
      this._runningLocation.set(e, t);
    }
    setCheckGate(e) {
      this._checkGate = e;
    }
    getCheckGate() {
      return this._checkGate;
    }
    readExtensionKinds(e) {
      if (e.isUnderDevelopment && this._environmentService.extensionDevelopmentKind) return this._environmentService.extensionDevelopmentKind;
      const t = this._extensionManifestPropertiesService.getExtensionKind(e),
        n = t.length > 0 && t[0] === "ui";
      return this._preferWebWorkerExtHost && n && e.browser && !t.includes("web") ? [...t, "web"] : t;
    }
    getRunningLocation(e) {
      return this._runningLocation.get(e) || null;
    }
    getExtensionHostRoleForLocalAffinity(e) {
      if (this.cursorIsolationEnabled) {
        if (!this._cursorIsolationAffinities.has(e)) return 3;
        for (const t of this._fanoutGroups) for (const n of t.extensionIds) {
          const i = this.getRunningLocation(new Bu(n));
          if (i?.kind === 1 && i.affinity === e) return t.role;
        }
      }
    }
    filterByRunningLocation(e, t) {
      return kQn(e, this._runningLocation, n => t.equals(n), this._getExtensionFilterOptions());
    }
    filterByExtensionHostKind(e, t) {
      return kQn(e, this._runningLocation, n => n.kind === t, this._getExtensionFilterOptions());
    }
    filterByExtensionHostManager(e, t) {
      return kQn(e, this._runningLocation, n => t.representsRunningLocation(n), this._getExtensionFilterOptions());
    }
    primeCursorFanoutRunningLocations(e, t) {
      if (!this.cursorIsolationEnabled || this._environmentService.isExtensionDevelopment) return 0;
      let n = this._maxLocalProcessAffinity;
      for (const i of this._fanoutGroups) {
        const r = i.extensionIds.filter(a => e.has(a));
        if (!r.some(a => t.has(a))) continue;
        let s;
        for (const a of r) {
          const c = this._runningLocation.get(new Bu(a));
          if (c?.kind === 1) {
            s = c.affinity;
            break;
          }
        }
        const o = s ?? ++n;
        for (const a of r) {
          const c = new Bu(a);
          this._runningLocation.has(c) || this._runningLocation.set(c, new $Mt(o));
        }
        this._cursorIsolationAffinities.add(o), this._logService.info(`[ExtensionRunningLocationTracker] Primed fanout group (role: ${i.role}) with affinity ${o}, extensions: ${r.join(", ")}`);
      }
      return this._maxLocalProcessAffinity = n, n;
    }
    _computeAffinity(e, t, n) {
      const i = new CN();
      for (const g of e) (g.main || g.browser) && i.set(g.identifier, g);
      for (const g of this._registry.getAllExtensionDescriptions()) if (g.main || g.browser) {
        const f = this._runningLocation.get(g.identifier);
        f && f.kind === t && i.set(g.identifier, g);
      }
      const r = new CN();
      let s = 0;
      for (const [g, f] of i) r.set(f.identifier, ++s);
      const o = (g, f) => {
          for (const [v, b] of r) b === g && r.set(v, f);
        },
        a = this._environmentService.glassWorkspaceRole === "agentWorkspace" && !!yR(this._environmentService.remoteAuthority),
        c = this.cursorIsolationEnabled && !this._environmentService.isExtensionDevelopment && !a,
        l = new _oe(this._fanoutExtensionGroups.flatMap(g => g));
      t === 1 && this._cursorIsolationAffinities.clear();
      for (const [g, f] of i) {
        if (c && l.has(f.identifier) || !f.extensionDependencies) continue;
        const v = r.get(f.identifier);
        for (const b of f.extensionDependencies) {
          if (c && l.has(b)) continue;
          const y = r.get(b);
          y && y !== v && o(y, v);
        }
      }
      if (c) for (const g of this._fanoutExtensionGroups) {
        const f = g.find(b => r.has(b));
        if (f === void 0) continue;
        const v = r.get(f);
        for (const b of g) {
          const y = r.get(b);
          y === void 0 || y === v || o(y, v);
        }
      }
      const u = new Map();
      let h = 0;
      for (const [g, f] of i) {
        const v = this._runningLocation.get(f.identifier);
        if (v) {
          const b = r.get(f.identifier);
          u.set(b, v.affinity), h = Math.max(h, v.affinity);
        }
      }
      if (c && t === 1 && (h = Math.max(h, this._maxLocalProcessAffinity)), !this._environmentService.isExtensionDevelopment) {
        const g = this._configurationService.getValue("extensions.experimental.affinity") || {};
        let f = Object.keys(g);
        c && (f = f.filter(b => !l.has(b)));
        const v = new Map();
        for (const b of f) {
          const y = g[b];
          if (typeof y != "number" || y <= 0 || Math.floor(y) !== y) {
            this._logService.info(`Ignoring configured affinity for '${b}' because the value is not a positive integer.`);
            continue;
          }
          const w = r.get(b);
          if (!w) continue;
          const E = u.get(w);
          if (E) {
            v.set(y, E);
            continue;
          }
          const x = v.get(y);
          if (x) {
            u.set(w, x);
            continue;
          }
          if (!n) {
            this._logService.info(`Ignoring configured affinity for '${b}' because extension host(s) are already running. Reload window.`);
            continue;
          }
          const A = ++h;
          v.set(y, A), u.set(w, A);
        }
      }
      if (c) for (const g of this._fanoutExtensionGroups) {
        const f = g.find(y => r.has(y));
        if (f === void 0) continue;
        const v = r.get(f);
        let b = u.get(v);
        b === void 0 || b <= 0 ? (b = ++h, u.set(v, b)) : h = Math.max(h, b), t === 1 && b > 0 && this._cursorIsolationAffinities.add(b);
      }
      const p = new CN();
      for (const g of e) {
        const f = r.get(g.identifier) || 0,
          v = u.get(f) || 0;
        p.set(g.identifier, v);
      }
      if (h > 0 && n) for (let g = 1; g <= h; g++) {
        const f = [];
        for (const v of e) p.get(v.identifier) === g && f.push(v.identifier);
        this._logService.info(`Placing extension(s) ${f.map(v => v.value).join(", ")} on a separate extension host.`);
      }
      return {
        affinities: p,
        maxAffinity: h
      };
    }
    computeRunningLocation(e, t, n) {
      return this._doComputeRunningLocation(this._runningLocation, e, t, n).runningLocation;
    }
    _doComputeRunningLocation(e, t, n, i) {
      t = t.filter(g => !e.has(g.identifier)), n = n.filter(g => !e.has(g.identifier));
      const r = zQv(t, n, g => this.readExtensionKinds(g), (g, f, v, b, y) => this._extensionHostKindPicker.pickExtensionHostKind(g, f, v, b, y)),
        s = new CN();
      for (const g of t) s.set(g.identifier, g);
      for (const g of n) s.set(g.identifier, g);
      const o = new CN(),
        a = [],
        c = [];
      for (const [g, f] of r) {
        let v = null;
        if (f === 1) {
          const b = s.get(g);
          b && a.push(b);
        } else if (f === 2) {
          const b = s.get(g);
          b && c.push(b);
        } else f === 3 && (v = new zxr());
        o.set(g, v);
      }
      const {
        affinities: l,
        maxAffinity: u
      } = this._computeAffinity(a, 1, i);
      for (const g of a) {
        const f = l.get(g.identifier) || 0;
        o.set(g.identifier, new $Mt(f));
      }
      const {
        affinities: h,
        maxAffinity: p
      } = this._computeAffinity(c, 2, i);
      for (const g of c) {
        const f = h.get(g.identifier) || 0;
        o.set(g.identifier, new msn(f));
      }
      for (const [g, f] of e) f && o.set(g, f);
      return {
        runningLocation: o,
        maxLocalProcessAffinity: u,
        maxLocalWebWorkerAffinity: p
      };
    }
    initializeRunningLocation(e, t) {
      const {
        runningLocation: n,
        maxLocalProcessAffinity: i,
        maxLocalWebWorkerAffinity: r
      } = this._doComputeRunningLocation(this._runningLocation, e, t, !0);
      this._runningLocation = n, this._maxLocalProcessAffinity = i, this._maxLocalWebWorkerAffinity = r;
    }
    deltaExtensions(e, t) {
      const n = new CN();
      for (const s of t) {
        const o = s;
        n.set(o, this._runningLocation.get(o) || null), this._runningLocation.delete(o);
      }
      if (this._updateRunningLocationForAddedExtensions(e), this.cursorIsolationEnabled && !this._environmentService.isExtensionDevelopment && !(this._environmentService.glassWorkspaceRole === "agentWorkspace" && yR(this._environmentService.remoteAuthority))) {
        const s = new _oe(this._fanoutExtensionGroups.flat());
        (e.some(a => s.has(a.identifier)) || t.some(a => s.has(a))) && this._recomputeLocalProcessRunningLocations();
      }
      let r = 0;
      for (const [s, o] of this._runningLocation) o && o.kind === 1 && (r = Math.max(r, o.affinity));
      return this._maxLocalProcessAffinity = r, n;
    }
    _updateRunningLocationForAddedExtensions(e) {
      const t = [],
        n = [];
      for (const s of e) {
        const o = this.readExtensionKinds(s),
          a = s.extensionLocation.scheme === ft.vscodeRemote,
          c = this._extensionHostKindPicker.pickExtensionHostKind(s.identifier, o, !a, a, 0);
        let l = null;
        c === 1 ? t.push(s) : c === 2 ? n.push(s) : c === 3 && (l = new zxr()), this._runningLocation.set(s.identifier, l);
      }
      const {
        affinities: i
      } = this._computeAffinity(t, 1, !1);
      for (const s of t) {
        const o = i.get(s.identifier) || 0;
        this._runningLocation.set(s.identifier, new $Mt(o));
      }
      const {
        affinities: r
      } = this._computeAffinity(n, 2, !1);
      for (const s of n) {
        const o = r.get(s.identifier) || 0;
        this._runningLocation.set(s.identifier, new msn(o));
      }
    }
    _recomputeLocalProcessRunningLocations() {
      const e = [];
      for (const n of this._registry.getAllExtensionDescriptions()) {
        const i = this.readExtensionKinds(n),
          r = n.extensionLocation.scheme === ft.vscodeRemote;
        this._extensionHostKindPicker.pickExtensionHostKind(n.identifier, i, !r, r, 0) === 1 && e.push(n);
      }
      if (e.length === 0) return;
      const {
        affinities: t
      } = this._computeAffinity(e, 1, !1);
      for (const n of e) {
        const i = t.get(n.identifier) || 0;
        this._runningLocation.set(n.identifier, new $Mt(i));
      }
    }
  };
ARa = re([C(5, nr), C(6, qt), C(7, Gn), C(8, _n), C(9, N4)], ARa);
function kQn(e, t, n, i) {
  return e.filter(r => {
    let s = t.get(r.identifier);
    return !s || !RRa(r.identifier._lower, i) ? !1 : s && n(s);
  });
}
function PTk(e, t, n, i) {
  return e.filter(r => {
    let s = t.get(r);
    return !s || !RRa(r._lower, i) ? !1 : s && n(s);
  });
}
function RRa(e, t) {
  const {
      environmentService: n,
      storageService: i,
      checkGate: r
    } = t,
    s = e.toLowerCase();
  return !(s === xTk && !kFm(i) || s === TTk && n.isGlass && n.glassWorkspaceRole !== "rootWorkspace" || s === ITk && !t.cursorAgentHostEnabled || s === ETk && !LTk(n) || !NTk(s, n, r) || !OTk(s, n, r) || n.isGlass && !FTk(n, i).includes(s) || n.shadowWindowForWorkspaceId && !n.shadowWindowForWorkspaceId.startsWith(v8c) && !k8c.includes(s) || yR(n.remoteAuthority) && (s === "vscode.json-language-features" || n.isGlass && ris.includes(s)));
}
function kFm(e) {
  return Dc.localMode && e?.get(ATk, -1) === "true";
}
function LTk(e) {
  return e.isGlass === !0 && (e.glassWorkspaceRole === "agentWorkspace" || e.glassWorkspaceRole === "rootWorkspace");
}
function NTk(e, t, n) {
  return e !== SFm || !t.isGlass || t.glassWorkspaceRole !== "agentWorkspace" || yR(t.remoteAuthority) ? !0 : n?.(RTk) === !0;
}
function OTk(e, t, n) {
  return e !== MTk || !t.isGlass ? !0 : n?.(DTk) === !0;
}
function FTk(e, t) {
  return e.glassWorkspaceRole !== "agentWorkspace" ? tis : t?.get(b8c, 1) === "true" ? iis : nis;
}
jr(), Ks(), c0t(), wo(), qn(), Nd(), py(), ro(), jc(), l4(), ul(), di(), I();
var wFm = "update.showCurrentReleaseNotes",
  MRa = "update.restartToUpdate";
Op(), tc(), kg();
var rk = (e, t) => (n, i) => t(n, i, e),
  BTk = "anysphere.cursor-commits",
  UTk = new Set(["anysphere", "cursor"]),
  PFe = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      this.stateProvider = e, this.runtimeStateProvider = t, this.server = n, this.local = i, this._gallery = r, this.resourceExtensionInfo = s, this.galleryService = o, this.configurationService = a, this.logService = c, this.fileService = l, this.productService = u, this.enablementState = 11, this.galleryResourcesCache = new Map(), this.malicious = !1;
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
    set gallery(e) {
      this._gallery = e, this.galleryResourcesCache.clear();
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
      return this.gallery?.publisherLink ? Ae.parse(this.gallery.publisherLink) : void 0;
    }
    get publisherDomain() {
      return this.gallery?.publisherDomain;
    }
    get publisherSponsorLink() {
      return this.gallery?.publisherSponsorLink ? Ae.parse(this.gallery.publisherSponsorLink) : void 0;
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
      return this.local && this.local.manifest.icon ? $d.uriToBrowserUri(Zr(this.local.location, this.local.manifest.icon)).toString(!0) : null;
    }
    get resourceExtensionIconUrl() {
      return this.resourceExtension?.manifest.icon ? $d.uriToBrowserUri(Zr(this.resourceExtension.location, this.resourceExtension.manifest.icon)).toString(!0) : null;
    }
    get galleryIconUrl() {
      return this.gallery?.assets.icon ? this.gallery.assets.icon.uri : null;
    }
    get galleryIconUrlFallback() {
      return this.gallery?.assets.icon ? this.gallery.assets.icon.fallbackUri : null;
    }
    get defaultIconUrl() {
      if (this.type === 0 && this.local && this.local.manifest && this.local.manifest.contributes) {
        if (Array.isArray(this.local.manifest.contributes.themes) && this.local.manifest.contributes.themes.length) return $d.asBrowserUri("vs/workbench/contrib/extensions/browser/media/theme-icon.png").toString(!0);
        if (Array.isArray(this.local.manifest.contributes.grammars) && this.local.manifest.contributes.grammars.length) return $d.asBrowserUri("vs/workbench/contrib/extensions/browser/media/language-icon.svg").toString(!0);
      }
      return EUn;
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
        if (JQt(this.latestVersion, this.version)) return !0;
        try {
          let e = this.gallery?.properties.engine ?? this.local.manifest.engines.vscode;
          if (e && e.length >= 2 && !vGe(e, this.productService.vscodeVersion, this.productService.date)) return !0;
        } catch {}
        if (this.outdatedTargetPlatform) return !0;
      } catch {}
      return !1;
    }
    get outdatedTargetPlatform() {
      return !!this.local && !!this.gallery && !["undefined", "web"].includes(this.local.targetPlatform) && this.gallery.properties.targetPlatform !== "web" && this.local.targetPlatform !== this.gallery.properties.targetPlatform && JFp(this.latestVersion, this.version);
    }
    get runtimeState() {
      return this.runtimeStateProvider(this);
    }
    get telemetryData() {
      const {
        local: e,
        gallery: t
      } = this;
      return t ? g1_(t) : e ? m1_(e) : {};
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
      return this.galleryService.getMaxExtensionVersion(b4(this.publisher, this.name)) !== void 0 ? !1 : !!this.gallery?.hasPreReleaseVersion || !!this.local?.hasPreReleaseVersion || !!this._extensionEnabledWithPreRelease;
    }
    get hasReleaseVersion() {
      return !!this.resourceExtension || !!this.gallery?.hasReleaseVersion;
    }
    getLocal() {
      return this.local && !this.outdated ? this.local : void 0;
    }
    async getManifest(e) {
      const t = this.getLocal();
      return t ? t.manifest : this.gallery ? this.getGalleryManifest(e) : this.resourceExtension ? this.resourceExtension.manifest : null;
    }
    async getGalleryManifest(e = ur.None) {
      if (this.gallery) {
        let t = this.galleryResourcesCache.get("manifest");
        return t || (this.gallery.assets.manifest ? this.galleryResourcesCache.set("manifest", t = this.galleryService.getManifest(this.gallery, e).catch(n => {
          throw this.galleryResourcesCache.delete("manifest"), n;
        })) : this.logService.error(k(6755, null), this.identifier.id)), t;
      }
      return null;
    }
    hasReadme() {
      return this.local && this.local.readmeUrl || this.gallery && this.gallery.assets.readme || this.resourceExtension?.readmeUri ? !0 : this.type === 0;
    }
    async getReadme(e) {
      const t = this.getLocal();
      return t?.readmeUrl ? (await this.fileService.readFile(t.readmeUrl)).value.toString() : this.gallery && this.gallery.assets.readme ? this.galleryService.getReadme(this.gallery, e) : this.type === 0 ? Promise.resolve(`# ${this.displayName || this.name}

**Notice:** This extension is bundled with ${this.productService.nameLong}. It can be disabled but not uninstalled.

## Features

${this.description}
`) : this.resourceExtension?.readmeUri ? (await this.fileService.readFile(this.resourceExtension?.readmeUri)).value.toString() : Promise.reject(new Error("not available"));
    }
    hasChangelog() {
      return this.local && this.local.changelogUrl || this.gallery && this.gallery.assets.changelog ? !0 : this.type === 0;
    }
    async getChangelog(e) {
      const t = this.getLocal();
      return t?.changelogUrl ? (await this.fileService.readFile(t.changelogUrl)).value.toString() : this.gallery?.assets.changelog ? this.galleryService.getChangelog(this.gallery, e) : this.type === 0 ? Promise.resolve(`Please check the [Cursor Release Notes](command:${wFm}) for changes to the built-in extensions.`) : Promise.reject(new Error("not available"));
    }
    get categories() {
      const {
        local: e,
        gallery: t,
        resourceExtension: n
      } = this;
      return e && e.manifest.categories && !this.outdated ? e.manifest.categories : t ? t.categories : n ? n.manifest.categories ?? [] : [];
    }
    get tags() {
      const {
        gallery: e
      } = this;
      return e ? e.tags.filter(t => !t.startsWith("_")) : [];
    }
    get dependencies() {
      const {
        local: e,
        gallery: t,
        resourceExtension: n
      } = this;
      return e && e.manifest.extensionDependencies && !this.outdated ? e.manifest.extensionDependencies : t ? t.properties.dependencies || [] : n ? n.manifest.extensionDependencies || [] : [];
    }
    get extensionPack() {
      const {
        local: e,
        gallery: t,
        resourceExtension: n
      } = this;
      return e && e.manifest.extensionPack && !this.outdated ? e.manifest.extensionPack : t ? t.properties.extensionPack || [] : n ? n.manifest.extensionPack || [] : [];
    }
    setExtensionsControlManifest(e) {
      this.malicious = nAo(this.identifier, e.malicious), this.deprecationInfo = e.deprecated ? e.deprecated[this.identifier.id.toLowerCase()] : void 0, this._extensionEnabledWithPreRelease = e?.extensionsEnabledWithPreRelease?.includes(this.identifier.id.toLowerCase());
    }
    getManifestFromLocalOrResource() {
      return this.local ? this.local.manifest : this.resourceExtension ? this.resourceExtension.manifest : null;
    }
  };
PFe = re([rk(6, l0), rk(7, qt), rk(8, Gn), rk(9, Mi), rk(10, Ko)], PFe);
var DRa = "extensions.autoUpdate",
  PRa = "extensions.donotAutoUpdate",
  LRa = "extensions.dismissedNotifications",
  wQn = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this.server = e, this.stateProvider = t, this.runtimeStateProvider = n, this.isWorkspaceServer = i, this.galleryService = r, this.extensionEnablementService = s, this.workbenchExtensionManagementService = o, this.instantiationService = a, this._onChange = this._register(new be()), this._onReset = this._register(new be()), this.installing = [], this.uninstalling = [], this.installed = [], this._cursorIsolationEnabled = c.getCursorExtensionsIsolationEnabled(), this._register(e.extensionManagementService.onInstallExtension(l => this.onInstallExtension(l))), this._register(e.extensionManagementService.onDidInstallExtensions(l => this.onDidInstallExtensions(l))), this._register(e.extensionManagementService.onUninstallExtension(l => this.onUninstallExtension(l.identifier))), this._register(e.extensionManagementService.onDidUninstallExtension(l => this.onDidUninstallExtension(l))), this._register(e.extensionManagementService.onDidUpdateExtensionMetadata(l => this.onDidUpdateExtensionMetadata(l.local))), this._register(e.extensionManagementService.onDidChangeProfile(() => this.reset())), this._register(s.onEnablementChanged(l => this.onEnablementChanged(l))), this._register(It.any(this.onChange, this.onReset)(() => this._local = void 0)), this.isWorkspaceServer && (this._register(this.workbenchExtensionManagementService.onInstallExtension(l => {
        l.workspaceScoped && this.onInstallExtension(l);
      })), this._register(this.workbenchExtensionManagementService.onDidInstallExtensions(l => {
        const u = l.filter(h => h.workspaceScoped);
        u.length && this.onDidInstallExtensions(u);
      })), this._register(this.workbenchExtensionManagementService.onUninstallExtension(l => {
        l.workspaceScoped && this.onUninstallExtension(l.identifier);
      })), this._register(this.workbenchExtensionManagementService.onDidUninstallExtension(l => {
        l.workspaceScoped && this.onDidUninstallExtension(l);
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
        for (const e of this.installed) this._local.push(e);
        for (const e of this.installing) this.installed.some(t => Ao(t.identifier, e.identifier)) || this._local.push(e);
      }
      return this._local;
    }
    async queryInstalled(e) {
      return await this.fetchInstalledExtensions(e), this._onChange.fire(void 0), this.local;
    }
    async syncInstalledExtensionsWithGallery(e, t) {
      const n = await this.mapInstalledExtensionWithCompatibleGalleryExtension(e, t);
      for (const [i, r] of n) i.local && i.local.identifier.uuid !== r.identifier.uuid && (i.local = await this.updateMetadata(i.local, r)), (!i.gallery || i.gallery.version !== r.version || i.gallery.properties.targetPlatform !== r.properties.targetPlatform) && (i.gallery = r, this._onChange.fire({
        extension: i
      }));
    }
    async mapInstalledExtensionWithCompatibleGalleryExtension(e, t) {
      const n = this.mapInstalledExtensionWithGalleryExtension(e),
        i = await this.server.extensionManagementService.getTargetPlatform(),
        r = [],
        s = [];
      if (await Promise.allSettled(n.map(async ([o, a]) => {
        o.local && ((await this.galleryService.isExtensionCompatible(a, o.local.preRelease, i, t)) ? r.push(a) : s.push({
          ...o.local.identifier,
          preRelease: o.local.preRelease
        }));
      })), s.length) {
        const o = await this.galleryService.getExtensions(s, {
          targetPlatform: i,
          compatible: !0,
          productVersion: t
        }, ur.None);
        r.push(...o);
      }
      return this.mapInstalledExtensionWithGalleryExtension(r);
    }
    mapInstalledExtensionWithGalleryExtension(e) {
      const t = [],
        n = new Map(),
        i = new Map();
      for (const r of e) n.set(r.identifier.uuid, r), i.set(r.identifier.id.toLowerCase(), r);
      for (const r of this.installed) {
        if (r.uuid) {
          const s = n.get(r.uuid);
          if (s) {
            t.push([r, s]);
            continue;
          }
        }
        if (r.local?.source !== "resource") {
          const s = i.get(r.identifier.id.toLowerCase());
          s && t.push([r, s]);
        }
      }
      return t;
    }
    async updateMetadata(e, t) {
      let n = !1;
      return e.manifest.version !== t.version && (n = !!(await this.galleryService.getExtensions([{
        ...e.identifier,
        version: e.manifest.version
      }], ur.None))[0]?.properties?.isPreReleaseVersion), this.workbenchExtensionManagementService.updateMetadata(e, {
        id: t.identifier.uuid,
        publisherDisplayName: t.publisherDisplayName,
        publisherId: t.publisherId,
        isPreReleaseVersion: n
      });
    }
    canInstall(e) {
      return this.server.extensionManagementService.canInstall(e);
    }
    onInstallExtension(e) {
      const {
        source: t
      } = e;
      if (t && !Ae.isUri(t)) {
        const n = this.installed.find(i => Ao(i.identifier, t.identifier)) ?? this.instantiationService.createInstance(PFe, this.stateProvider, this.runtimeStateProvider, this.server, void 0, t, void 0);
        this.installing.push(n), this._onChange.fire({
          extension: n
        });
      }
    }
    async fetchInstalledExtensions(e) {
      const t = await this.server.extensionManagementService.getExtensionsControlManifest();
      let n = await this.server.extensionManagementService.getInstalled(void 0, void 0, e);
      this.isWorkspaceServer && n.push(...(await this.workbenchExtensionManagementService.getInstalledWorkspaceExtensions(!0))), this._cursorIsolationEnabled || (n = n.filter(s => s.identifier.id !== BTk));
      const i = QAh(n, s => s.identifier).reduce((s, o) => {
          if (o.length === 1) s.push(o[0]);else {
            let a, c, l;
            for (const h of o) h.isWorkspaceScoped ? a = h : h.type === 1 ? c = h : l = h;
            const u = a ?? c ?? l;
            u && s.push(u);
          }
          return s;
        }, []),
        r = Nvn(this.installed, s => s.local ? s.local.identifier.id : s.identifier.id);
      this.installed = i.map(s => {
        const o = r[s.identifier.id] || this.instantiationService.createInstance(PFe, this.stateProvider, this.runtimeStateProvider, this.server, s, void 0, void 0);
        return o.local = s, o.enablementState = this.extensionEnablementService.getEnablementState(s), o.setExtensionsControlManifest(t), o;
      });
    }
    async reset() {
      this.installed = [], this.installing = [], this.uninstalling = [], await this.fetchInstalledExtensions(), this._onReset.fire();
    }
    async onDidInstallExtensions(e) {
      const t = [];
      for (const n of e) {
        const {
            local: i,
            source: r
          } = n,
          s = r && !Ae.isUri(r) ? r : void 0,
          o = r && Ae.isUri(r) ? r : void 0,
          a = s ? this.installing.filter(l => Ao(l.identifier, s.identifier))[0] : null;
        this.installing = a ? this.installing.filter(l => l !== a) : this.installing;
        let c = a || (o || i ? this.instantiationService.createInstance(PFe, this.stateProvider, this.runtimeStateProvider, this.server, i, void 0, void 0) : void 0);
        if (c) {
          if (i) {
            const l = this.installed.filter(u => Ao(u.identifier, c.identifier))[0];
            l ? c = l : this.installed.push(c), c.local = i, c.gallery || (c.gallery = s), c.enablementState = this.extensionEnablementService.getEnablementState(i);
          }
          t.push(c);
        }
        this._onChange.fire(!i || !c ? void 0 : {
          extension: c,
          operation: n.operation
        });
      }
      if (t.length) {
        const n = await this.server.extensionManagementService.getExtensionsControlManifest();
        for (const i of t) i.setExtensionsControlManifest(n);
        this.matchInstalledExtensionsWithGallery(t);
      }
    }
    async onDidUpdateExtensionMetadata(e) {
      const t = this.installed.find(n => Ao(n.identifier, e.identifier));
      if (t?.local) {
        const n = t.local.pinned !== e.pinned || t.local.preRelease !== e.preRelease;
        t.local = e, n && this._onChange.fire({
          extension: t
        });
      }
    }
    async matchInstalledExtensionsWithGallery(e) {
      const t = e.filter(i => i.local && !i.gallery && i.local.source !== "resource");
      if (!t.length || !this.galleryService.isEnabled()) return;
      const n = await this.galleryService.getExtensions(t.map(i => ({
        ...i.identifier,
        preRelease: i.local?.preRelease
      })), {
        compatible: !0,
        targetPlatform: await this.server.extensionManagementService.getTargetPlatform()
      }, ur.None);
      for (const i of e) {
        const r = n.find(s => Ao(s.identifier, i.identifier));
        r && (i.gallery = r, this._onChange.fire({
          extension: i
        }));
      }
    }
    onUninstallExtension(e) {
      const t = this.installed.filter(n => Ao(n.identifier, e))[0];
      if (t) {
        const n = this.uninstalling.filter(i => Ao(i.identifier, e))[0] || t;
        this.uninstalling = [n, ...this.uninstalling.filter(i => !Ao(i.identifier, e))], this._onChange.fire(n ? {
          extension: n
        } : void 0);
      }
    }
    onDidUninstallExtension({
      identifier: e,
      error: t
    }) {
      const n = this.uninstalling.find(i => Ao(i.identifier, e)) || this.installed.find(i => Ao(i.identifier, e));
      this.uninstalling = this.uninstalling.filter(i => !Ao(i.identifier, e)), t || (this.installed = this.installed.filter(i => !Ao(i.identifier, e))), n && this._onChange.fire({
        extension: n
      });
    }
    onEnablementChanged(e) {
      const t = this.local.filter(n => e.some(i => Ao(n.identifier, i.identifier)));
      for (const n of t) if (n.local) {
        const i = this.extensionEnablementService.getEnablementState(n.local);
        i !== n.enablementState && (n.enablementState = i, this._onChange.fire({
          extension: n
        }));
      }
    }
    getExtensionState(e) {
      return e.gallery && this.installing.some(n => !!n.gallery && Ao(n.gallery.identifier, e.gallery.identifier)) ? 0 : this.uninstalling.some(n => Ao(n.identifier, e.identifier)) ? 2 : this.installed.filter(n => n === e || n.gallery && e.gallery && Ao(n.gallery.identifier, e.gallery.identifier))[0] ? 1 : 3;
    }
  };
wQn = re([rk(4, l0), rk(5, qk), rk(6, aP), rk(7, wt), rk(8, gnt)], wQn);