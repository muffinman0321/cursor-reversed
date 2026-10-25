var nzn = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    this.assignmentService = t, this.requestService = n, this.logService = i, this.environmentService = r, this.telemetryService = s, this.fileService = o, this.productService = a, this.configurationService = c, this.allowedExtensionsService = l, this.extensionGalleryManifestService = u, this.bearerTokenProvider = () => Promise.resolve(void 0), this.isPylanceInstalled = !0, this.extensionsControlUrl = a.extensionsGallery?.controlUrl, this.unpkgResourceApi = a.extensionsGallery?.extensionUrlTemplate, this.extensionsEnabledWithApiProposalVersion = a.extensionsEnabledWithApiProposalVersion?.map(h => h.toLowerCase()) ?? [], this.commonHeadersPromise = Bvm(a, this.environmentService, this.configurationService, this.fileService, e, this.telemetryService), this.minMaxVersionExtensionIds = (a.extensionMaxVersions ? Object.keys(a.extensionMaxVersions) : []).map(h => h.toLowerCase());
  }
  setIsPylanceInstalled(e) {
    this.isPylanceInstalled = e;
  }
  hasMinMaxExtensionVersion(e) {
    const t = this.productService.extensionMaxVersions;
    return e.toLowerCase() === Wma ? !0 : t ? t[e.toLowerCase()] !== void 0 : !1;
  }
  getMaxExtensionVersion(e) {
    const t = this.productService.extensionMaxVersions;
    if (e.toLowerCase() === Wma && this.isPylanceInstalled) return Gvm;
    if (t) return t?.[e.toLowerCase()]?.maxVersion;
  }
  getInstallCooldownHours() {
    const e = this.configurationService.getValue(MSo);
    return typeof e == "number" && isFinite(e) && e > 0 ? Math.floor(e) : 0;
  }
  hasPassedInstallCooldown(e) {
    return Y3S(e, this.getInstallCooldownHours());
  }
  minMaxExtensionVersionFilter(e) {
    const t = this.productService.extensionMaxVersions;
    if (!t) return !0;
    const n = b4(e.publisher, e.name).toLowerCase();
    if (n === Wma && this.isPylanceInstalled) return QFp(e.version, Gvm);
    for (const i of this.minMaxVersionExtensionIds) if (i === n) {
      const r = t[i].maxVersion,
        s = r === void 0 ? !0 : QFp(e.version, r),
        o = t[i].minVersion,
        a = o === void 0 ? !0 : VXo(e.version, o);
      return s && a;
    }
    return !0;
  }
  registerBearerTokenProvider(e) {
    this.bearerTokenProvider = e;
  }
  isEnabled() {
    return this.extensionGalleryManifestService.isEnabled();
  }
  async getExtensions(e, t, n) {
    const i = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!i) throw new Error("No extension gallery service configured.");
    const r = ur.isCancellationToken(t) ? {} : t,
      s = ur.isCancellationToken(t) ? t : n,
      o = r.preferResourceApi && (this.configurationService.getValue(ASo) ?? !1) ? await this.getResourceApi(i) : void 0,
      a = o ? await this.getExtensionsUsingResourceApi(e, r, o, i, s) : await this.getExtensionsUsingQueryApi(e, r, i, s),
      c = a.map(u => u.identifier.uuid),
      l = [];
    for (const u of e) u.uuid && !c.includes(u.uuid) && l.push({
      ...u,
      uuid: void 0
    });
    if (l.length) {
      const u = await this.getExtensionsUsingQueryApi(l, r, i, s);
      a.push(...u);
    }
    return a;
  }
  async getResourceApi(e) {
    const t = bIe(e, "ExtensionLatestVersionUriTemplate");
    if (!t) return;
    if (this.productService.quality !== "stable") return {
      uri: t,
      fallback: this.unpkgResourceApi
    };
    const n = (await this.assignmentService?.getTreatment("extensions.gallery.useResourceApi")) ?? "unpkg";
    if (n === "marketplace") return {
      uri: t,
      fallback: this.unpkgResourceApi
    };
    if (n === "unpkg" && this.unpkgResourceApi) return {
      uri: this.unpkgResourceApi
    };
  }
  async getExtensionsUsingQueryApi(e, t, n, i) {
    const r = e.every(a => !!a.hasPreRelease && !a.preRelease),
      s = [],
      o = this.getExtensionQueryBatchSize(e.length);
    for (let a = 0; a < e.length; a += o) {
      const c = await this.doGetExtensionsUsingQueryApi(e.slice(a, a + o), t, n, r, i);
      s.push(...c);
    }
    return t.source && s.forEach((a, c) => zvm(a, c, t.source)), s;
  }
  getExtensionQueryBatchSize(e, t = z3S) {
    return this.shouldChunkExtensionQueries() ? t : e;
  }
  async doGetExtensionsUsingQueryApi(e, t, n, i, r) {
    const s = [],
      o = [],
      a = [],
      c = [];
    for (const h of e) h.uuid ? o.push(h.uuid) : s.push(h.id), h.version ? c.push({
      id: h.id,
      uuid: h.uuid,
      version: h.version
    }) : a.push({
      id: h.id,
      uuid: h.uuid,
      includePreRelease: !!h.preRelease
    });
    if (!o.length && !s.length) return [];
    let l = new Jqn().withPage(1, e.length);
    o.length && (l = l.withFilter("ExtensionId", ...o)), s.length && (l = l.withFilter("ExtensionName", ...s)), t.queryAllVersions && (l = l.withFlags(...l.flags, "IncludeVersions")), t.source && (l = l.withSource(t.source));
    const {
      extensions: u
    } = await this.queryGalleryExtensions(l, {
      targetPlatform: t.targetPlatform ?? Hma,
      includePreRelease: a,
      versions: c,
      compatible: !!t.compatible,
      productVersion: t.productVersion ?? {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      },
      isQueryForReleaseVersionFromPreReleaseVersion: i
    }, n, r);
    return this.isCursorMarketplaceQueryApi(n) ? u : u.filter(h => e.some(p => Ao(p, h.identifier)) ? !0 : (this.logService.warn(`Ignoring extension '${h.identifier.id}' returned by the gallery because it was not requested.`), !1));
  }
  async getExtensionsUsingResourceApi(e, t, n, i, r) {
    const s = [],
      o = [],
      a = [];
    for (const c of e) M0t.test(c.id) && (c.version ? o.push(c) : a.push(c));
    if (await Promise.allSettled(a.map(async c => {
      let l;
      try {
        try {
          l = await this.getLatestGalleryExtension(c, t, n.uri, i, r);
        } catch (u) {
          if (!n.fallback) throw u;
          this.logService.error(`Error while getting the latest version for the extension ${c.id} from ${n.uri}. Trying the fallback ${n.fallback}`, Wm(u)), l = await this.getLatestGalleryExtension(c, t, n.fallback, i, r);
        }
        if (l === "NOT_FOUND") {
          c.uuid && o.push(c);
          return;
        }
        l && s.push(l);
      } catch (u) {
        this.logService.error(`Error while getting the latest version for the extension ${c.id}.`, Wm(u)), o.push(c);
      }
    })), o.length) {
      const c = await this.getExtensionsUsingQueryApi(o, t, i, r);
      s.push(...c);
    }
    return s;
  }
  async getLatestGalleryExtension(e, t, n, i, r) {
    const [s, o] = e.id.split("."),
      a = Ae.parse(Qmt(n, {
        publisher: s,
        name: o
      })),
      c = await this.getLatestRawGalleryExtension(e.id, a, r);
    if (!c) return "NOT_FOUND";
    const l = tzn(c),
      u = await this.getRawGalleryExtensionVersion(c, {
        targetPlatform: t.targetPlatform ?? Hma,
        compatible: !!t.compatible,
        productVersion: t.productVersion ?? {
          version: this.productService.version,
          date: this.productService.date,
          vscodeVersion: this.productService.vscodeVersion
        },
        version: e.preRelease ? 1 : 0
      }, l);
    return u ? L0r(c, u, l, i) : null;
  }
  async getCompatibleExtension(e, t, n, i = {
    version: this.productService.version,
    date: this.productService.date,
    vscodeVersion: this.productService.vscodeVersion
  }) {
    return nqt(e.allTargetPlatforms, n) ? null : (await this.isExtensionCompatible(e, t, n)) ? e : this.allowedExtensionsService.isAllowed({
      id: e.identifier.id,
      publisherDisplayName: e.publisherDisplayName
    }) !== !0 ? null : (await this.getExtensions([{
      ...e.identifier,
      preRelease: t,
      hasPreRelease: e.hasPreReleaseVersion
    }], {
      compatible: !0,
      productVersion: i,
      queryAllVersions: !0,
      targetPlatform: n
    }, ur.None))[0] ?? null;
  }
  async isExtensionCompatible(e, t, n, i = {
    version: this.productService.version,
    date: this.productService.date,
    vscodeVersion: this.productService.vscodeVersion
  }) {
    if (!this.minMaxExtensionVersionFilter(e) || this.allowedExtensionsService.isAllowed(e) !== !0 || !this.hasPassedInstallCooldown(e.lastUpdated) || !RZi(e.properties.targetPlatform, e.allTargetPlatforms, n) || !t && e.properties.isPreReleaseVersion) return !1;
    let r = e.properties.engine;
    if (!r) {
      const s = await this.getManifest(e, ur.None);
      if (!s) throw new Error("Manifest was not found");
      r = s.engines.vscode;
    }
    return __n.includes(e.identifier.id.toLowerCase()) ? !0 : !(!vGe(r, i.vscodeVersion, i.date) || !this.areApiProposalsCompatible(e.identifier, e.properties.enabledApiProposals));
  }
  areApiProposalsCompatible(e, t) {
    return !t || !this.extensionsEnabledWithApiProposalVersion.includes(e.id.toLowerCase()) ? !0 : Zqn(t);
  }
  async isValidVersion(e, t, {
    targetPlatform: n,
    compatible: i,
    productVersion: r,
    version: s
  }, o, a) {
    if (ns(s)) {
      if (t.version !== s) return !1;
    } else if ((s === 0 || s === 1) && ezn(t) !== (s === 1)) return !1;
    if (!this.hasPassedInstallCooldown(Date.parse(t.lastUpdated))) return !1;
    const c = P0r(t);
    if (!RZi(c, a, n)) return !1;
    if (i) {
      if (this.allowedExtensionsService.isAllowed({
        id: e,
        publisherDisplayName: o,
        version: t.version,
        prerelease: ezn(t),
        targetPlatform: c
      }) !== !0) return !1;
      try {
        const l = await this.getEngine(e, t);
        if (!vGe(l, r.vscodeVersion, r.date)) return !1;
      } catch (l) {
        return this.logService.error(`Error while getting the engine for the version ${t.version}.`, Wm(l)), !1;
      }
    }
    return !0;
  }
  async query(e, t) {
    const n = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!n) throw new Error("No extension gallery service configured.");
    let i = e.text || "";
    const r = e.pageSize ?? 50;
    let s = new Jqn().withPage(1, r);
    i ? (i = i.replace(/\bcategory:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (u, h, p) => (s = s.withFilter("Category", p || h), "")), i = i.replace(/\btag:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (u, h, p) => (s = s.withFilter("Tag", p || h), "")), i = i.replace(/\bfeatured(\s+|\b|$)/g, () => (s = s.withFilter("Featured"), "")), i = i.trim(), i && (i = i.length < 200 ? i : i.substring(0, 200), s = s.withFilter("SearchText", i)), n.capabilities.extensionQuery.sorting?.some(u => u.name === "NoneOrRelevance") && (s = s.withSortBy("NoneOrRelevance"))) : n.capabilities.extensionQuery.sorting?.some(u => u.name === "InstallCount") && (s = s.withSortBy("InstallCount")), e.sortBy && n.capabilities.extensionQuery.sorting?.some(u => u.name === e.sortBy) && (s = s.withSortBy(e.sortBy)), typeof e.sortOrder == "number" && (s = s.withSortOrder(e.sortOrder)), e.source && (s = s.withSource(e.source));
    const o = async (u, h) => {
        const {
          extensions: p,
          total: g
        } = await this.queryGalleryExtensions(u, {
          targetPlatform: Hma,
          compatible: !1,
          includePreRelease: !!e.includePreRelease,
          productVersion: e.productVersion ?? {
            version: this.productService.version,
            date: this.productService.date,
            vscodeVersion: this.productService.vscodeVersion
          }
        }, n, h);
        return p.forEach((f, v) => zvm(f, (u.pageNumber - 1) * u.pageSize + v, e.source)), {
          extensions: p,
          total: g
        };
      },
      {
        extensions: a,
        total: c
      } = await o(s, t),
      l = async (u, h) => {
        if (h.isCancellationRequested) throw new Ml();
        const {
          extensions: p
        } = await o(s.withPage(u + 1), h);
        return p;
      };
    return {
      firstPage: a,
      total: c,
      pageSize: s.pageSize,
      getPage: l
    };
  }
  async shouldUseLatestPrereleaseAndStableVersionQuery() {
    return !1;
  }
  shouldChunkExtensionQueries() {
    return !1;
  }
  async queryGalleryExtensions(e, t, n, i) {
    return (await this.shouldUseLatestPrereleaseAndStableVersionQuery()) ? this.queryGalleryExtensionsUsingIncludeLatestPrereleaseAndStableVersionFlag(e, t, n, i) : this.queryGalleryExtensionsWithAllVersionsAsFallback(e, t, n, i);
  }
  async queryGalleryExtensionsWithAllVersionsAsFallback(e, t, n, i) {
    const r = e.flags;
    e.flags.includes("IncludeLatestVersionOnly") && e.flags.includes("IncludeVersions") && (e = e.withFlags(...e.flags.filter(h => h !== "IncludeVersions"))), !e.flags.includes("IncludeLatestVersionOnly") && !e.flags.includes("IncludeVersions") && (e = e.withFlags(...e.flags, "IncludeLatestVersionOnly")), (t.versions?.length || t.isQueryForReleaseVersionFromPreReleaseVersion) && (e = e.withFlags(...e.flags.filter(h => h !== "IncludeLatestVersionOnly"), "IncludeVersions")), e = e.withFlags(...e.flags, "IncludeAssetUri", "IncludeCategoryAndTags", "IncludeFiles", "IncludeStatistics", "IncludeVersionProperties");
    const {
      galleryExtensions: s,
      total: o,
      context: a
    } = await this.queryRawGalleryExtensions(e, n, i);
    if (!e.flags.includes("IncludeLatestVersionOnly")) {
      const h = [];
      for (const p of s) {
        const g = tzn(p),
          f = {
            id: b4(p.publisher.publisherName, p.extensionName),
            uuid: p.extensionId
          },
          v = kI(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(y => Ao(y, f))?.includePreRelease,
          b = await this.getRawGalleryExtensionVersion(p, {
            compatible: t.compatible,
            targetPlatform: t.targetPlatform,
            productVersion: t.productVersion,
            version: t.versions?.find(y => Ao(y, f))?.version ?? (v ? 2 : 0)
          }, g);
        b && h.push(L0r(p, b, g, n, a));
      }
      return {
        extensions: h,
        total: o
      };
    }
    const l = [],
      u = new Map();
    for (let h = 0; h < s.length; h++) {
      const p = s[h],
        g = {
          id: b4(p.publisher.publisherName, p.extensionName),
          uuid: p.extensionId
        },
        f = kI(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(w => Ao(w, g))?.includePreRelease,
        v = tzn(p);
      if (t.compatible && (nqt(v, t.targetPlatform) || this.allowedExtensionsService.isAllowed({
        id: g.id,
        publisherDisplayName: p.publisher.displayName
      }) !== !0)) continue;
      const b = await this.getRawGalleryExtensionVersion(p, {
          compatible: t.compatible,
          targetPlatform: t.targetPlatform,
          productVersion: t.productVersion,
          version: t.versions?.find(w => Ao(w, g))?.version ?? (f ? 2 : 0)
        }, v),
        y = b ? L0r(p, b, v, n, a) : null;
      !y || y.properties.isPreReleaseVersion && (!f || !y.hasReleaseVersion) || !y.properties.isPreReleaseVersion && y.properties.targetPlatform !== t.targetPlatform && y.hasPreReleaseVersion ? u.set(p.extensionId, h) : l.push([h, y]);
    }
    if (u.size) {
      const h = [...u.keys()],
        p = this.getExtensionQueryBatchSize(h.length, jvm);
      for (let g = 0; g < h.length; g += p) {
        const f = h.slice(g, g + p),
          v = new Jqn().withFlags(...r.filter(y => y !== "IncludeLatestVersionOnly"), "IncludeVersions").withPage(1, f.length).withFilter("ExtensionId", ...f),
          {
            extensions: b
          } = await this.queryGalleryExtensions(v, t, n, i);
        for (const y of b) {
          const w = u.get(y.identifier.uuid);
          l.push([w, y]);
        }
      }
    }
    return {
      extensions: l.sort((h, p) => h[0] - p[0]).map(([, h]) => h),
      total: o
    };
  }
  async queryGalleryExtensionsUsingIncludeLatestPrereleaseAndStableVersionFlag(e, t, n, i) {
    t.versions?.length ? e = e.withFlags(...e.flags.filter(l => l !== "IncludeLatestVersionOnly" && l !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions") : e.flags.includes("IncludeVersions") || (e = (kI(t.includePreRelease) ? t.includePreRelease : t.includePreRelease.every(({
      includePreRelease: u
    }) => u)) ? e.withFlags(...e.flags.filter(u => u !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeLatestVersionOnly") : e.withFlags(...e.flags.filter(u => u !== "IncludeLatestVersionOnly"), "IncludeLatestPrereleaseAndStableVersionOnly")), e.flags.includes("IncludeVersions") && (e.flags.includes("IncludeLatestVersionOnly") || e.flags.includes("IncludeLatestPrereleaseAndStableVersionOnly")) && (e = e.withFlags(...e.flags.filter(l => l !== "IncludeLatestVersionOnly" && l !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions")), e = e.withFlags(...e.flags, "IncludeAssetUri", "IncludeCategoryAndTags", "IncludeFiles", "IncludeStatistics", "IncludeVersionProperties");
    const {
        galleryExtensions: r,
        total: s,
        context: o
      } = await this.queryRawGalleryExtensions(e, n, i),
      a = [],
      c = new Map();
    for (let l = 0; l < r.length; l++) {
      const u = r[l],
        h = {
          id: b4(u.publisher.publisherName, u.extensionName),
          uuid: u.extensionId
        },
        p = kI(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(b => Ao(b, h))?.includePreRelease,
        g = tzn(u);
      if (t.compatible && (nqt(g, t.targetPlatform) || this.allowedExtensionsService.isAllowed({
        id: h.id,
        publisherDisplayName: u.publisher.displayName
      }) !== !0)) continue;
      const f = await this.getRawGalleryExtensionVersion(u, {
          compatible: t.compatible,
          targetPlatform: t.targetPlatform,
          productVersion: t.productVersion,
          version: t.versions?.find(b => Ao(b, h))?.version ?? (p ? 2 : 0)
        }, g),
        v = f ? L0r(u, f, g, n, o) : null;
      !v || v.properties.isPreReleaseVersion && (!p || !v.hasReleaseVersion) || !v.properties.isPreReleaseVersion && v.properties.targetPlatform !== t.targetPlatform && v.hasPreReleaseVersion ? c.set(u.extensionId, l) : a.push([l, v]);
    }
    if (c.size) {
      const l = [...c.keys()],
        u = this.getExtensionQueryBatchSize(l.length, jvm);
      for (let h = 0; h < l.length; h += u) {
        const p = l.slice(h, h + u),
          g = new Jqn().withFlags(...e.flags.filter(v => v !== "IncludeLatestVersionOnly" && v !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions").withPage(1, p.length).withFilter("ExtensionId", ...p),
          {
            extensions: f
          } = await this.queryGalleryExtensionsWithAllVersionsAsFallback(g, t, n, i);
        for (const v of f) {
          const b = c.get(v.identifier.uuid);
          a.push([b, v]);
        }
      }
    }
    return {
      extensions: a.sort((l, u) => l[0] - u[0]).map(([, l]) => l),
      total: s
    };
  }
  async getRawGalleryExtensionVersion(e, t, n) {
    const i = {
        id: b4(e.publisher.publisherName, e.extensionName),
        uuid: e.extensionId
      },
      r = qvm(e.versions, t.targetPlatform);
    if (t.compatible && nqt(n, t.targetPlatform)) return null;
    const s = ns(t.version) ? t.version : void 0;
    for (let a = 0; a < r.length; a++) {
      const c = r[a];
      if (await this.isValidVersion(i.id, c, t, e.publisher.displayName, n)) {
        if (t.compatible && !this.areApiProposalsCompatible(i, qma(c))) continue;
        return c;
      }
      if (s && c.version === s) return null;
    }
    if (s || t.compatible) return null;
    const o = e.versions[0];
    return o && !this.hasPassedInstallCooldown(Date.parse(o.lastUpdated)) ? null : o;
  }
  isCursorMarketplaceUrlForAuthHeaders(e) {
    return e.startsWith(H3S) ? !0 : this.environmentService.isBuilt ? !1 : e.startsWith(W3S) ? (this.logService.info("isCursorMarketplaceUrlForAuthHeaders: permitting localhost authentication for dev build", e), !0) : !1;
  }
  isCursorMarketplaceQueryApi(e) {
    const t = bIe(e, "ExtensionQueryService");
    return !!t && this.isCursorMarketplaceUrlForAuthHeaders(t);
  }
  async queryRawGalleryExtensions(e, t, n) {
    const i = bIe(t, "ExtensionQueryService");
    if (!i) throw new Error("No extension gallery query service configured.");
    e = e.withFlags(...e.flags, "ExcludeNonValidated").withFilter("Target", "Microsoft.VisualStudio.Code");
    const r = t.capabilities.extensionQuery.flags?.find(h => h.name === "Unpublished");
    r && (e = e.withFilter("ExcludeWithFlags", String(r.value)));
    const s = {
      filters: [{
        criteria: e.criteria.reduce((h, p) => {
          const g = t.capabilities.extensionQuery.filtering?.find(f => f.name === p.filterType);
          return g && h.push({
            filterType: g.value,
            value: p.value
          }), h;
        }, []),
        pageNumber: e.pageNumber,
        pageSize: e.pageSize,
        sortBy: t.capabilities.extensionQuery.sorting?.find(h => h.name === e.sortBy)?.value,
        sortOrder: e.sortOrder
      }],
      assetTypes: e.assetTypes,
      flags: e.flags.reduce((h, p) => {
        const g = t.capabilities.extensionQuery.flags?.find(f => f.name === p);
        return g && (h |= g.value), h;
      }, 0)
    };
    if (!this.isCursorMarketplaceUrlForAuthHeaders(i)) {
      const h = f => t.capabilities.extensionQuery.filtering?.find(v => v.value === f)?.name,
        p = f => {
          const v = h(f.filterType);
          return v === "ExtensionName" || v === "ExtensionId";
        };
      let g = !1;
      if (s.filters.forEach(f => {
        const v = f.criteria.some(p);
        f.criteria = f.criteria.filter(b => {
          const y = b.value;
          if (!y) return !0;
          const w = h(b.filterType);
          return !(w === "ExtensionName" && y.toLowerCase().startsWith("anysphere.") || w === "ExtensionId" && (j3S.includes(y.toLowerCase()) || y.toLowerCase().startsWith(V3S)));
        }), v && !f.criteria.some(p) && (g = !0);
      }), g) return this.logService.info("Skipping extension gallery query: every requested extension is only available from the Cursor marketplace."), {
        galleryExtensions: [],
        total: 0
      };
    }
    const o = JSON.stringify(s),
      c = {
        ...(await this.commonHeadersPromise),
        "Content-Type": "application/json",
        Accept: "application/json;api-version=3.0-preview.1",
        "Accept-Encoding": "gzip",
        "Content-Length": String(o.length)
      };
    if (this.isCursorMarketplaceUrlForAuthHeaders(i)) {
      const h = await this.bearerTokenProvider();
      h && (c.Authorization = `Bearer ${h}`), c["x-cursor-client-version"] = this.productService.version;
    }
    let l,
      u = 0;
    try {
      if (l = await this.requestService.request({
        type: "POST",
        url: i,
        data: o,
        headers: c
      }, n), l.res.statusCode && l.res.statusCode >= 400 && l.res.statusCode < 500) return {
        galleryExtensions: [],
        total: u
      };
      const h = await bot(l, {
        source: "http",
        requestType: e.flags.includes("IncludeLatestVersionOnly") ? "gallery-query-latest" : "gallery-query-all-versions",
        url: i
      });
      if (h) {
        const p = h.results[0];
        let g = p.extensions;
        const f = p.resultMetadata && p.resultMetadata.filter(b => b.metadataType === "ResultCount")[0];
        u = f && f.metadataItems.filter(b => b.name === "TotalCount")[0].count || 0;
        const v = new Map();
        return g.forEach((b, y) => {
          let w = b.versions;
          this.hasMinMaxExtensionVersion(b4(b.publisher.publisherName, b.extensionName)) && w.find(x => this.minMaxExtensionVersionFilter({
            name: b.extensionName,
            publisher: b.publisher.publisherName,
            version: x.version
          })) !== void 0 && (w = w.filter(x => this.minMaxExtensionVersionFilter({
            name: b.extensionName,
            publisher: b.publisher.publisherName,
            version: x.version
          })), w.length > 0 && (g[y] = {
            ...b,
            versions: w
          }));
          const E = w.filter(x => {
            const A = Vma(x);
            if (A === "") return !0;
            let M = v.get(A);
            return M === void 0 && (M = vGe(A, this.productService.vscodeVersion, this.productService.date), v.set(A, M)), M;
          });
          E.length < w.length && (w = E, w.length > 0 && (g[y] = {
            ...b,
            versions: w
          }));
        }), {
          galleryExtensions: g,
          total: u,
          context: l.res.headers.activityid ? {
            [Qqn]: l.res.headers.activityid
          } : {}
        };
      }
      return {
        galleryExtensions: [],
        total: u
      };
    } catch (h) {
      if (Ia(h)) throw h;
      {
        const p = Wm(h),
          g = Ovm(h) ? "Offline" : p.startsWith("XHR timeout") ? "Timeout" : "Failed";
        throw new iqt(p, g);
      }
    }
  }
  async getLatestRawGalleryExtension(e, t, n) {
    const r = {
        ...(await this.commonHeadersPromise),
        "Content-Type": "application/json",
        Accept: "application/json;api-version=7.2-preview",
        "Accept-Encoding": "gzip"
      },
      s = await this.requestService.request({
        type: "GET",
        url: t.toString(!0),
        headers: r,
        timeout: this.getRequestTimeout()
      }, n);
    if (s.res.statusCode === 404) return null;
    if (s.res.statusCode && s.res.statusCode !== 200) throw new Error("Unexpected HTTP response: " + s.res.statusCode);
    return await bot(s);
  }
  async reportStatistic(e, t, n, i) {
    const r = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!r) return;
    let s;
    if (Fl) {
      const l = bIe(r, "WebExtensionStatisticsUriTemplate");
      if (!l) return;
      s = Qmt(l, {
        publisher: e,
        name: t,
        version: n,
        statTypeValue: i === "install" ? "1" : "3"
      });
    } else {
      const l = bIe(r, "ExtensionStatisticsUriTemplate");
      if (!l) return;
      s = Qmt(l, {
        publisher: e,
        name: t,
        version: n,
        statTypeName: i
      });
    }
    if (!this.isCursorMarketplaceUrlForAuthHeaders(s)) return;
    const o = Fl ? "api-version=6.1-preview.1" : "*/*;api-version=4.0-preview.1",
      c = {
        ...(await this.commonHeadersPromise),
        Accept: o
      };
    try {
      await this.requestService.request({
        type: "POST",
        url: s,
        headers: c
      }, ur.None);
    } catch {}
  }
  async download(e, t, n) {
    this.logService.trace("ExtensionGalleryService#download", e.identifier.id);
    const i = n === 2 ? "install" : n === 3 ? "update" : "",
      r = i ? {
        uri: `${e.assets.download.uri}${Ae.parse(e.assets.download.uri).query ? "&" : "?"}${i}=true`,
        fallbackUri: `${e.assets.download.fallbackUri}${Ae.parse(e.assets.download.fallbackUri).query ? "&" : "?"}${i}=true`
      } : e.assets.download,
      s = e.queryContext?.[Qqn] ? {
        [Qqn]: e.queryContext[Qqn]
      } : void 0,
      o = await this.getAsset(e.identifier.id, r, Xz.VSIX, e.version, s ? {
        headers: s
      } : void 0);
    try {
      await this.fileService.writeFile(t, o.stream);
    } catch (a) {
      try {
        await this.fileService.del(t);
      } catch (c) {
        this.logService.warn(`Error while deleting the file ${t.toString()}`, Wm(c));
      }
      throw new iqt(Wm(a), "DownloadFailedWriting");
    }
  }
  async downloadSignatureArchive(e, t) {
    if (!e.assets.signature) throw new Error("No signature asset found");
    this.logService.trace("ExtensionGalleryService#downloadSignatureArchive", e.identifier.id);
    const n = await this.getAsset(e.identifier.id, e.assets.signature, Xz.Signature, e.version);
    try {
      await this.fileService.writeFile(t, n.stream);
    } catch (i) {
      try {
        await this.fileService.del(t);
      } catch (r) {
        this.logService.warn(`Error while deleting the file ${t.toString()}`, Wm(r));
      }
      throw new iqt(Wm(i), "DownloadFailedWriting");
    }
  }
  async getReadme(e, t) {
    if (e.assets.readme) {
      const n = await this.getAsset(e.identifier.id, e.assets.readme, Xz.Details, e.version, {}, t);
      return (await uxt(n)) || "";
    }
    return "";
  }
  async getManifest(e, t) {
    if (e.assets.manifest) {
      const n = await this.getAsset(e.identifier.id, e.assets.manifest, Xz.Manifest, e.version, {}, t),
        i = await uxt(n);
      return i ? JSON.parse(i) : null;
    }
    return null;
  }
  async getManifestFromRawExtensionVersion(e, t, n) {
    const i = _Ge(t, Xz.Manifest);
    if (!i) throw new Error("Manifest was not found");
    const r = {
        "Accept-Encoding": "gzip"
      },
      s = await this.getAsset(e, i, Xz.Manifest, t.version, {
        headers: r
      });
    return await bot(s);
  }
  async getCoreTranslation(e, t) {
    const n = e.assets.coreTranslations.filter(i => i[0] === t.toUpperCase())[0];
    if (n) {
      const i = await this.getAsset(e.identifier.id, n[1], n[0], e.version),
        r = await uxt(i);
      return r ? JSON.parse(r) : null;
    }
    return null;
  }
  async getChangelog(e, t) {
    if (e.assets.changelog) {
      const n = await this.getAsset(e.identifier.id, e.assets.changelog, Xz.Changelog, e.version, {}, t);
      return (await uxt(n)) || "";
    }
    return "";
  }
  async getAllCompatibleVersions(e, t, n) {
    const i = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!i) throw new Error("No extension gallery service configured.");
    let r = new Jqn().withFlags("IncludeVersions", "IncludeCategoryAndTags", "IncludeFiles", "IncludeVersionProperties").withPage(1, 1);
    e.uuid ? r = r.withFilter("ExtensionId", e.uuid) : r = r.withFilter("ExtensionName", e.id);
    const {
      galleryExtensions: s
    } = await this.queryRawGalleryExtensions(r, i, ur.None);
    if (!s.length) return [];
    if (!this.isCursorMarketplaceQueryApi(i) && !Ao(e, {
      id: b4(s[0].publisher.publisherName, s[0].extensionName),
      uuid: s[0].extensionId
    })) return [];
    const o = tzn(s[0]);
    if (nqt(o, n)) return [];
    const a = [],
      c = {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      };
    await Promise.all(s[0].versions.map(async h => {
      try {
        (await this.isValidVersion(e.id, h, {
          compatible: !0,
          productVersion: c,
          targetPlatform: n,
          version: t ? 2 : 0
        }, s[0].publisher.displayName, o)) && this.areApiProposalsCompatible(e, qma(h)) && a.push(h);
      } catch {}
    }));
    const l = [],
      u = new Set();
    for (const h of qvm(a, n)) u.has(h.version) || (u.add(h.version), l.push({
      version: h.version,
      date: h.lastUpdated,
      isPreReleaseVersion: ezn(h)
    }));
    return l;
  }
  async getAsset(e, t, n, i, r = {}, s = ur.None) {
    const o = await this.commonHeadersPromise,
      a = {
        type: "GET"
      },
      c = {
        ...o,
        ...(r.headers || {})
      };
    r = {
      ...r,
      ...a,
      headers: c
    };
    const l = t.uri,
      u = t.fallbackUri,
      h = {
        ...r,
        url: l,
        timeout: this.getRequestTimeout()
      };
    let p;
    try {
      if (p = await this.requestService.request(h, s), p.res.statusCode === 200) return p;
      const g = await uxt(p);
      throw new Error(`Expected 200, got back ${p.res.statusCode} instead.

${g}`);
    } catch (g) {
      if (Ia(g) && s.isCancellationRequested) throw g;
      const f = {
        ...r,
        url: u,
        timeout: this.getRequestTimeout()
      };
      return this.requestService.request(f, s);
    }
  }
  getRequestTimeout() {
    const e = this.configurationService.getValue(RSo);
    return R0(e) && e >= 0 ? e : 6e4;
  }
  async getEngine(e, t) {
    let n = Vma(t);
    if (!n) {
      const i = await this.getManifestFromRawExtensionVersion(e, t, ur.None);
      if (!i) throw new Error("Manifest was not found");
      n = i.engines.vscode;
    }
    return n;
  }
  async getExtensionsControlManifest() {
    if (!this.isEnabled()) throw new Error("No extension gallery service configured.");
    if (!this.extensionsControlUrl) return {
      malicious: [],
      deprecated: {},
      search: []
    };
    let e;
    this.logService.info("Getting extensions control");
    try {
      let o;
      if (e = await Promise.race([this.requestService.request({
        type: "GET",
        url: this.extensionsControlUrl,
        timeout: 3e3
      }, ur.None), new Promise((a, c) => {
        o = setTimeout(() => {
          c(new Error("Timeout getting extensions control"));
        }, 3e3);
      })]).finally(() => {
        clearTimeout(o);
      }), e.res.statusCode !== 200) throw new Error("Could not get extensions report.");
    } catch (o) {
      return this.logService.error("Error getting extensions control manifest", o), {
        malicious: [],
        deprecated: {},
        search: []
      };
    }
    const t = await bot(e),
      n = [],
      i = {},
      r = [],
      s = [];
    if (t) {
      for (const o of t.malicious) M0t.test(o) ? n.push({
        id: o
      }) : n.push(o);
      if (t.migrateToPreRelease) for (const [o, a] of Object.entries(t.migrateToPreRelease)) (!a.engine || vGe(a.engine, this.productService.vscodeVersion, this.productService.date)) && (i[o.toLowerCase()] = {
        disallowInstall: !0,
        extension: {
          id: a.id,
          displayName: a.displayName,
          autoMigrate: {
            storage: !!a.migrateStorage
          },
          preRelease: !0
        }
      });
      if (t.deprecated) for (const [o, a] of Object.entries(t.deprecated)) a && (i[o.toLowerCase()] = kI(a) ? {} : a);
      if (t.search) for (const o of t.search) r.push(o);
      if (Array.isArray(t.extensionsEnabledWithPreRelease)) for (const o of t.extensionsEnabledWithPreRelease) s.push(o.toLowerCase());
    }
    return {
      malicious: n,
      deprecated: i,
      search: r,
      extensionsEnabledWithPreRelease: s
    };
  }
};
nzn = re([C(2, Gae), C(3, Gn), C(4, rv), C(5, jh), C(6, Mi), C(7, Ko), C(8, qt), C(9, c4), C(10, aSe)], nzn);
var Kvm = class extends nzn {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(e, void 0, t, n, i, r, s, o, a, c, l);
  }
};
Kvm = re([C(0, _n), C(1, Gae), C(2, Gn), C(3, rv), C(4, jh), C(5, Mi), C(6, Ko), C(7, qt), C(8, c4), C(9, aSe)], Kvm);
var Yvm = class extends nzn {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(void 0, void 0, e, t, n, i, r, s, o, a, c);
  }
};
Yvm = re([C(0, Gae), C(1, Gn), C(2, rv), C(3, jh), C(4, Mi), C(5, Ko), C(6, qt), C(7, c4), C(8, aSe)], Yvm), I(), ut(), nt(), Mn(), pr(), Ux(), _h();
var izn = vn("WorkbenchAssignmentService"),
  oBS = class {
    async getTreatment(e) {}
    async getCurrentExperiments() {}
  };
un(izn, oBS, 1);
var aBS = yn.as(gu.Configuration);
aBS.registerConfiguration({
  ...lz,
  properties: {
    "workbench.enableExperiments": {
      type: "boolean",
      description: k(12227, null),
      default: !0,
      scope: 1,
      restricted: !0,
      tags: ["usesOnlineServices"]
    }
  }
}), Mn(), Ks();
var zma = class extends nzn {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(e, t, n, i, r, s, o, a, c, l, u), this.experimentService = h;
  }
  shouldChunkExtensionQueries() {
    return this.experimentService.checkFeatureGate("extension_gallery_query_chunking", {
      disableExposureLog: !1
    });
  }
  async shouldUseLatestPrereleaseAndStableVersionQuery() {
    return !0;
  }
};
zma = re([C(0, _n), C(1, izn), C(2, Gae), C(3, Gn), C(4, rv), C(5, jh), C(6, Mi), C(7, Ko), C(8, qt), C(9, c4), C(10, aSe), C(11, zr)], zma), un(l0, zma, 1), I(), ut(), Ct(), we(), Bg(), ES(), Xw(), di(), Vn(), jr(), V_(), Sn(), Mn(), I(), Ct(), we(), Ir(), Bg(), Xw(), Vn();