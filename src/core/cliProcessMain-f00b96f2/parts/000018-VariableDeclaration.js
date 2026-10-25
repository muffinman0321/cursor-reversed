var xn = class {
  constructor(e, t, i, r, s, n, o, a, l, c, h) {
    this.assignmentService = t, this.requestService = i, this.logService = r, this.environmentService = s, this.telemetryService = n, this.fileService = o, this.productService = a, this.configurationService = l, this.allowedExtensionsService = c, this.extensionGalleryManifestService = h, this.bearerTokenProvider = () => Promise.resolve(void 0), this.isPylanceInstalled = !0, this.extensionsControlUrl = a.extensionsGallery?.controlUrl, this.unpkgResourceApi = a.extensionsGallery?.extensionUrlTemplate, this.extensionsEnabledWithApiProposalVersion = a.extensionsEnabledWithApiProposalVersion?.map(f => f.toLowerCase()) ?? [], this.commonHeadersPromise = qm(a, this.environmentService, this.configurationService, this.fileService, e, this.telemetryService), this.minMaxVersionExtensionIds = (a.extensionMaxVersions ? Object.keys(a.extensionMaxVersions) : []).map(f => f.toLowerCase());
  }
  setIsPylanceInstalled(e) {
    this.isPylanceInstalled = e;
  }
  hasMinMaxExtensionVersion(e) {
    const t = this.productService.extensionMaxVersions;
    return e.toLowerCase() === Sa ? !0 : t ? t[e.toLowerCase()] !== void 0 : !1;
  }
  getMaxExtensionVersion(e) {
    const t = this.productService.extensionMaxVersions;
    if (e.toLowerCase() === Sa && this.isPylanceInstalled) return Lh;
    if (t) return t?.[e.toLowerCase()]?.maxVersion;
  }
  getInstallCooldownHours() {
    const e = this.configurationService.getValue(fm);
    return typeof e == "number" && isFinite(e) && e > 0 ? Math.floor(e) : 0;
  }
  hasPassedInstallCooldown(e) {
    return Rv(e, this.getInstallCooldownHours());
  }
  minMaxExtensionVersionFilter(e) {
    const t = this.productService.extensionMaxVersions;
    if (!t) return !0;
    const i = gt(e.publisher, e.name).toLowerCase();
    if (i === Sa && this.isPylanceInstalled) return bh(e.version, Lh);
    for (const r of this.minMaxVersionExtensionIds) if (r === i) {
      const s = t[r].maxVersion,
        n = s === void 0 ? !0 : bh(e.version, s),
        o = t[r].minVersion,
        a = o === void 0 ? !0 : Gm(e.version, o);
      return n && a;
    }
    return !0;
  }
  registerBearerTokenProvider(e) {
    this.bearerTokenProvider = e;
  }
  isEnabled() {
    return this.extensionGalleryManifestService.isEnabled();
  }
  async getExtensions(e, t, i) {
    const r = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!r) throw new Error("No extension gallery service configured.");
    const s = ve.isCancellationToken(t) ? {} : t,
      n = ve.isCancellationToken(t) ? t : i,
      o = s.preferResourceApi && (this.configurationService.getValue(um) ?? !1) ? await this.getResourceApi(r) : void 0,
      a = o ? await this.getExtensionsUsingResourceApi(e, s, o, r, n) : await this.getExtensionsUsingQueryApi(e, s, r, n),
      l = a.map(h => h.identifier.uuid),
      c = [];
    for (const h of e) h.uuid && !l.includes(h.uuid) && c.push({
      ...h,
      uuid: void 0
    });
    if (c.length) {
      const h = await this.getExtensionsUsingQueryApi(c, s, r, n);
      a.push(...h);
    }
    return a;
  }
  async getResourceApi(e) {
    const t = wi(e, "ExtensionLatestVersionUriTemplate");
    if (!t) return;
    if (this.productService.quality !== "stable") return {
      uri: t,
      fallback: this.unpkgResourceApi
    };
    const i = (await this.assignmentService?.getTreatment("extensions.gallery.useResourceApi")) ?? "unpkg";
    if (i === "marketplace") return {
      uri: t,
      fallback: this.unpkgResourceApi
    };
    if (i === "unpkg" && this.unpkgResourceApi) return {
      uri: this.unpkgResourceApi
    };
  }
  async getExtensionsUsingQueryApi(e, t, i, r) {
    const s = e.every(a => !!a.hasPreRelease && !a.preRelease),
      n = [],
      o = this.getExtensionQueryBatchSize(e.length);
    for (let a = 0; a < e.length; a += o) {
      const l = await this.doGetExtensionsUsingQueryApi(e.slice(a, a + o), t, i, s, r);
      n.push(...l);
    }
    return t.source && n.forEach((a, l) => Uh(a, l, t.source)), n;
  }
  getExtensionQueryBatchSize(e, t = Iv) {
    return this.shouldChunkExtensionQueries() ? t : e;
  }
  async doGetExtensionsUsingQueryApi(e, t, i, r, s) {
    const n = [],
      o = [],
      a = [],
      l = [];
    for (const f of e) f.uuid ? o.push(f.uuid) : n.push(f.id), f.version ? l.push({
      id: f.id,
      uuid: f.uuid,
      version: f.version
    }) : a.push({
      id: f.id,
      uuid: f.uuid,
      includePreRelease: !!f.preRelease
    });
    if (!o.length && !n.length) return [];
    let c = new ns().withPage(1, e.length);
    o.length && (c = c.withFilter("ExtensionId", ...o)), n.length && (c = c.withFilter("ExtensionName", ...n)), t.queryAllVersions && (c = c.withFlags(...c.flags, "IncludeVersions")), t.source && (c = c.withSource(t.source));
    const {
      extensions: h
    } = await this.queryGalleryExtensions(c, {
      targetPlatform: t.targetPlatform ?? Ea,
      includePreRelease: a,
      versions: l,
      compatible: !!t.compatible,
      productVersion: t.productVersion ?? {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      },
      isQueryForReleaseVersionFromPreReleaseVersion: r
    }, i, s);
    return this.isCursorMarketplaceQueryApi(i) ? h : h.filter(f => e.some(d => X(d, f.identifier)) ? !0 : (this.logService.warn(`Ignoring extension '${f.identifier.id}' returned by the gallery because it was not requested.`), !1));
  }
  async getExtensionsUsingResourceApi(e, t, i, r, s) {
    const n = [],
      o = [],
      a = [];
    for (const l of e) aa.test(l.id) && (l.version ? o.push(l) : a.push(l));
    if (await Promise.allSettled(a.map(async l => {
      let c;
      try {
        try {
          c = await this.getLatestGalleryExtension(l, t, i.uri, r, s);
        } catch (h) {
          if (!i.fallback) throw h;
          this.logService.error(`Error while getting the latest version for the extension ${l.id} from ${i.uri}. Trying the fallback ${i.fallback}`, q(h)), c = await this.getLatestGalleryExtension(l, t, i.fallback, r, s);
        }
        if (c === "NOT_FOUND") {
          l.uuid && o.push(l);
          return;
        }
        c && n.push(c);
      } catch (h) {
        this.logService.error(`Error while getting the latest version for the extension ${l.id}.`, q(h)), o.push(l);
      }
    })), o.length) {
      const l = await this.getExtensionsUsingQueryApi(o, t, r, s);
      n.push(...l);
    }
    return n;
  }
  async getLatestGalleryExtension(e, t, i, r, s) {
    const [n, o] = e.id.split("."),
      a = k.parse(Zi(i, {
        publisher: n,
        name: o
      })),
      l = await this.getLatestRawGalleryExtension(e.id, a, s);
    if (!l) return "NOT_FOUND";
    const c = as(l),
      h = await this.getRawGalleryExtensionVersion(l, {
        targetPlatform: t.targetPlatform ?? Ea,
        compatible: !!t.compatible,
        productVersion: t.productVersion ?? {
          version: this.productService.version,
          date: this.productService.date,
          vscodeVersion: this.productService.vscodeVersion
        },
        version: e.preRelease ? 1 : 0
      }, c);
    return h ? bn(l, h, c, r) : null;
  }
  async getCompatibleExtension(e, t, i, r = {
    version: this.productService.version,
    date: this.productService.date,
    vscodeVersion: this.productService.vscodeVersion
  }) {
    return gr(e.allTargetPlatforms, i) ? null : (await this.isExtensionCompatible(e, t, i)) ? e : this.allowedExtensionsService.isAllowed({
      id: e.identifier.id,
      publisherDisplayName: e.publisherDisplayName
    }) !== !0 ? null : (await this.getExtensions([{
      ...e.identifier,
      preRelease: t,
      hasPreRelease: e.hasPreReleaseVersion
    }], {
      compatible: !0,
      productVersion: r,
      queryAllVersions: !0,
      targetPlatform: i
    }, ve.None))[0] ?? null;
  }
  async isExtensionCompatible(e, t, i, r = {
    version: this.productService.version,
    date: this.productService.date,
    vscodeVersion: this.productService.vscodeVersion
  }) {
    if (!this.minMaxExtensionVersionFilter(e) || this.allowedExtensionsService.isAllowed(e) !== !0 || !this.hasPassedInstallCooldown(e.lastUpdated) || !la(e.properties.targetPlatform, e.allTargetPlatforms, i) || !t && e.properties.isPreReleaseVersion) return !1;
    let s = e.properties.engine;
    if (!s) {
      const n = await this.getManifest(e, ve.None);
      if (!n) throw new Error("Manifest was not found");
      s = n.engines.vscode;
    }
    return pn.includes(e.identifier.id.toLowerCase()) ? !0 : !(!ts(s, r.vscodeVersion, r.date) || !this.areApiProposalsCompatible(e.identifier, e.properties.enabledApiProposals));
  }
  areApiProposalsCompatible(e, t) {
    return !t || !this.extensionsEnabledWithApiProposalVersion.includes(e.id.toLowerCase()) ? !0 : va(t);
  }
  async isValidVersion(e, t, {
    targetPlatform: i,
    compatible: r,
    productVersion: s,
    version: n
  }, o, a) {
    if (Te(n)) {
      if (t.version !== n) return !1;
    } else if ((n === 0 || n === 1) && os(t) !== (n === 1)) return !1;
    if (!this.hasPassedInstallCooldown(Date.parse(t.lastUpdated))) return !1;
    const l = Sn(t);
    if (!la(l, a, i)) return !1;
    if (r) {
      if (this.allowedExtensionsService.isAllowed({
        id: e,
        publisherDisplayName: o,
        version: t.version,
        prerelease: os(t),
        targetPlatform: l
      }) !== !0) return !1;
      try {
        const c = await this.getEngine(e, t);
        if (!ts(c, s.vscodeVersion, s.date)) return !1;
      } catch (c) {
        return this.logService.error(`Error while getting the engine for the version ${t.version}.`, q(c)), !1;
      }
    }
    return !0;
  }
  async query(e, t) {
    const i = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!i) throw new Error("No extension gallery service configured.");
    let r = e.text || "";
    const s = e.pageSize ?? 50;
    let n = new ns().withPage(1, s);
    r ? (r = r.replace(/\bcategory:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (h, f, d) => (n = n.withFilter("Category", d || f), "")), r = r.replace(/\btag:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (h, f, d) => (n = n.withFilter("Tag", d || f), "")), r = r.replace(/\bfeatured(\s+|\b|$)/g, () => (n = n.withFilter("Featured"), "")), r = r.trim(), r && (r = r.length < 200 ? r : r.substring(0, 200), n = n.withFilter("SearchText", r)), i.capabilities.extensionQuery.sorting?.some(h => h.name === "NoneOrRelevance") && (n = n.withSortBy("NoneOrRelevance"))) : i.capabilities.extensionQuery.sorting?.some(h => h.name === "InstallCount") && (n = n.withSortBy("InstallCount")), e.sortBy && i.capabilities.extensionQuery.sorting?.some(h => h.name === e.sortBy) && (n = n.withSortBy(e.sortBy)), typeof e.sortOrder == "number" && (n = n.withSortOrder(e.sortOrder)), e.source && (n = n.withSource(e.source));
    const o = async (h, f) => {
        const {
          extensions: d,
          total: p
        } = await this.queryGalleryExtensions(h, {
          targetPlatform: Ea,
          compatible: !1,
          includePreRelease: !!e.includePreRelease,
          productVersion: e.productVersion ?? {
            version: this.productService.version,
            date: this.productService.date,
            vscodeVersion: this.productService.vscodeVersion
          }
        }, i, f);
        return d.forEach((v, y) => Uh(v, (h.pageNumber - 1) * h.pageSize + y, e.source)), {
          extensions: d,
          total: p
        };
      },
      {
        extensions: a,
        total: l
      } = await o(n, t),
      c = async (h, f) => {
        if (f.isCancellationRequested) throw new Le();
        const {
          extensions: d
        } = await o(n.withPage(h + 1), f);
        return d;
      };
    return {
      firstPage: a,
      total: l,
      pageSize: n.pageSize,
      getPage: c
    };
  }
  async shouldUseLatestPrereleaseAndStableVersionQuery() {
    return !1;
  }
  shouldChunkExtensionQueries() {
    return !1;
  }
  async queryGalleryExtensions(e, t, i, r) {
    return (await this.shouldUseLatestPrereleaseAndStableVersionQuery()) ? this.queryGalleryExtensionsUsingIncludeLatestPrereleaseAndStableVersionFlag(e, t, i, r) : this.queryGalleryExtensionsWithAllVersionsAsFallback(e, t, i, r);
  }
  async queryGalleryExtensionsWithAllVersionsAsFallback(e, t, i, r) {
    const s = e.flags;
    e.flags.includes("IncludeLatestVersionOnly") && e.flags.includes("IncludeVersions") && (e = e.withFlags(...e.flags.filter(f => f !== "IncludeVersions"))), !e.flags.includes("IncludeLatestVersionOnly") && !e.flags.includes("IncludeVersions") && (e = e.withFlags(...e.flags, "IncludeLatestVersionOnly")), (t.versions?.length || t.isQueryForReleaseVersionFromPreReleaseVersion) && (e = e.withFlags(...e.flags.filter(f => f !== "IncludeLatestVersionOnly"), "IncludeVersions")), e = e.withFlags(...e.flags, "IncludeAssetUri", "IncludeCategoryAndTags", "IncludeFiles", "IncludeStatistics", "IncludeVersionProperties");
    const {
      galleryExtensions: n,
      total: o,
      context: a
    } = await this.queryRawGalleryExtensions(e, i, r);
    if (!e.flags.includes("IncludeLatestVersionOnly")) {
      const f = [];
      for (const d of n) {
        const p = as(d),
          v = {
            id: gt(d.publisher.publisherName, d.extensionName),
            uuid: d.extensionId
          },
          y = It(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(w => X(w, v))?.includePreRelease,
          E = await this.getRawGalleryExtensionVersion(d, {
            compatible: t.compatible,
            targetPlatform: t.targetPlatform,
            productVersion: t.productVersion,
            version: t.versions?.find(w => X(w, v))?.version ?? (y ? 2 : 0)
          }, p);
        E && f.push(bn(d, E, p, i, a));
      }
      return {
        extensions: f,
        total: o
      };
    }
    const c = [],
      h = new Map();
    for (let f = 0; f < n.length; f++) {
      const d = n[f],
        p = {
          id: gt(d.publisher.publisherName, d.extensionName),
          uuid: d.extensionId
        },
        v = It(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(I => X(I, p))?.includePreRelease,
        y = as(d);
      if (t.compatible && (gr(y, t.targetPlatform) || this.allowedExtensionsService.isAllowed({
        id: p.id,
        publisherDisplayName: d.publisher.displayName
      }) !== !0)) continue;
      const E = await this.getRawGalleryExtensionVersion(d, {
          compatible: t.compatible,
          targetPlatform: t.targetPlatform,
          productVersion: t.productVersion,
          version: t.versions?.find(I => X(I, p))?.version ?? (v ? 2 : 0)
        }, y),
        w = E ? bn(d, E, y, i, a) : null;
      !w || w.properties.isPreReleaseVersion && (!v || !w.hasReleaseVersion) || !w.properties.isPreReleaseVersion && w.properties.targetPlatform !== t.targetPlatform && w.hasPreReleaseVersion ? h.set(d.extensionId, f) : c.push([f, w]);
    }
    if (h.size) {
      const f = [...h.keys()],
        d = this.getExtensionQueryBatchSize(f.length, Th);
      for (let p = 0; p < f.length; p += d) {
        const v = f.slice(p, p + d),
          y = new ns().withFlags(...s.filter(w => w !== "IncludeLatestVersionOnly"), "IncludeVersions").withPage(1, v.length).withFilter("ExtensionId", ...v),
          {
            extensions: E
          } = await this.queryGalleryExtensions(y, t, i, r);
        for (const w of E) {
          const I = h.get(w.identifier.uuid);
          c.push([I, w]);
        }
      }
    }
    return {
      extensions: c.sort((f, d) => f[0] - d[0]).map(([, f]) => f),
      total: o
    };
  }
  async queryGalleryExtensionsUsingIncludeLatestPrereleaseAndStableVersionFlag(e, t, i, r) {
    t.versions?.length ? e = e.withFlags(...e.flags.filter(c => c !== "IncludeLatestVersionOnly" && c !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions") : e.flags.includes("IncludeVersions") || (e = (It(t.includePreRelease) ? t.includePreRelease : t.includePreRelease.every(({
      includePreRelease: h
    }) => h)) ? e.withFlags(...e.flags.filter(h => h !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeLatestVersionOnly") : e.withFlags(...e.flags.filter(h => h !== "IncludeLatestVersionOnly"), "IncludeLatestPrereleaseAndStableVersionOnly")), e.flags.includes("IncludeVersions") && (e.flags.includes("IncludeLatestVersionOnly") || e.flags.includes("IncludeLatestPrereleaseAndStableVersionOnly")) && (e = e.withFlags(...e.flags.filter(c => c !== "IncludeLatestVersionOnly" && c !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions")), e = e.withFlags(...e.flags, "IncludeAssetUri", "IncludeCategoryAndTags", "IncludeFiles", "IncludeStatistics", "IncludeVersionProperties");
    const {
        galleryExtensions: s,
        total: n,
        context: o
      } = await this.queryRawGalleryExtensions(e, i, r),
      a = [],
      l = new Map();
    for (let c = 0; c < s.length; c++) {
      const h = s[c],
        f = {
          id: gt(h.publisher.publisherName, h.extensionName),
          uuid: h.extensionId
        },
        d = It(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(E => X(E, f))?.includePreRelease,
        p = as(h);
      if (t.compatible && (gr(p, t.targetPlatform) || this.allowedExtensionsService.isAllowed({
        id: f.id,
        publisherDisplayName: h.publisher.displayName
      }) !== !0)) continue;
      const v = await this.getRawGalleryExtensionVersion(h, {
          compatible: t.compatible,
          targetPlatform: t.targetPlatform,
          productVersion: t.productVersion,
          version: t.versions?.find(E => X(E, f))?.version ?? (d ? 2 : 0)
        }, p),
        y = v ? bn(h, v, p, i, o) : null;
      !y || y.properties.isPreReleaseVersion && (!d || !y.hasReleaseVersion) || !y.properties.isPreReleaseVersion && y.properties.targetPlatform !== t.targetPlatform && y.hasPreReleaseVersion ? l.set(h.extensionId, c) : a.push([c, y]);
    }
    if (l.size) {
      const c = [...l.keys()],
        h = this.getExtensionQueryBatchSize(c.length, Th);
      for (let f = 0; f < c.length; f += h) {
        const d = c.slice(f, f + h),
          p = new ns().withFlags(...e.flags.filter(y => y !== "IncludeLatestVersionOnly" && y !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions").withPage(1, d.length).withFilter("ExtensionId", ...d),
          {
            extensions: v
          } = await this.queryGalleryExtensionsWithAllVersionsAsFallback(p, t, i, r);
        for (const y of v) {
          const E = l.get(y.identifier.uuid);
          a.push([E, y]);
        }
      }
    }
    return {
      extensions: a.sort((c, h) => c[0] - h[0]).map(([, c]) => c),
      total: n
    };
  }
  async getRawGalleryExtensionVersion(e, t, i) {
    const r = {
        id: gt(e.publisher.publisherName, e.extensionName),
        uuid: e.extensionId
      },
      s = Oh(e.versions, t.targetPlatform);
    if (t.compatible && gr(i, t.targetPlatform)) return null;
    const n = Te(t.version) ? t.version : void 0;
    for (let a = 0; a < s.length; a++) {
      const l = s[a];
      if (await this.isValidVersion(r.id, l, t, e.publisher.displayName, i)) {
        if (t.compatible && !this.areApiProposalsCompatible(r, Ia(l))) continue;
        return l;
      }
      if (n && l.version === n) return null;
    }
    if (n || t.compatible) return null;
    const o = e.versions[0];
    return o && !this.hasPassedInstallCooldown(Date.parse(o.lastUpdated)) ? null : o;
  }
  isCursorMarketplaceUrlForAuthHeaders(e) {
    return e.startsWith(yv) ? !0 : this.environmentService.isBuilt ? !1 : e.startsWith(wv) ? (this.logService.info("isCursorMarketplaceUrlForAuthHeaders: permitting localhost authentication for dev build", e), !0) : !1;
  }
  isCursorMarketplaceQueryApi(e) {
    const t = wi(e, "ExtensionQueryService");
    return !!t && this.isCursorMarketplaceUrlForAuthHeaders(t);
  }
  async queryRawGalleryExtensions(e, t, i) {
    const r = wi(t, "ExtensionQueryService");
    if (!r) throw new Error("No extension gallery query service configured.");
    e = e.withFlags(...e.flags, "ExcludeNonValidated").withFilter("Target", "Microsoft.VisualStudio.Code");
    const s = t.capabilities.extensionQuery.flags?.find(f => f.name === "Unpublished");
    s && (e = e.withFilter("ExcludeWithFlags", String(s.value)));
    const n = {
      filters: [{
        criteria: e.criteria.reduce((f, d) => {
          const p = t.capabilities.extensionQuery.filtering?.find(v => v.name === d.filterType);
          return p && f.push({
            filterType: p.value,
            value: d.value
          }), f;
        }, []),
        pageNumber: e.pageNumber,
        pageSize: e.pageSize,
        sortBy: t.capabilities.extensionQuery.sorting?.find(f => f.name === e.sortBy)?.value,
        sortOrder: e.sortOrder
      }],
      assetTypes: e.assetTypes,
      flags: e.flags.reduce((f, d) => {
        const p = t.capabilities.extensionQuery.flags?.find(v => v.name === d);
        return p && (f |= p.value), f;
      }, 0)
    };
    if (!this.isCursorMarketplaceUrlForAuthHeaders(r)) {
      const f = v => t.capabilities.extensionQuery.filtering?.find(y => y.value === v)?.name,
        d = v => {
          const y = f(v.filterType);
          return y === "ExtensionName" || y === "ExtensionId";
        };
      let p = !1;
      if (n.filters.forEach(v => {
        const y = v.criteria.some(d);
        v.criteria = v.criteria.filter(E => {
          const w = E.value;
          if (!w) return !0;
          const I = f(E.filterType);
          return !(I === "ExtensionName" && w.toLowerCase().startsWith("anysphere.") || I === "ExtensionId" && (Sv.includes(w.toLowerCase()) || w.toLowerCase().startsWith(bv)));
        }), y && !v.criteria.some(d) && (p = !0);
      }), p) return this.logService.info("Skipping extension gallery query: every requested extension is only available from the Cursor marketplace."), {
        galleryExtensions: [],
        total: 0
      };
    }
    const o = JSON.stringify(n),
      l = {
        ...(await this.commonHeadersPromise),
        "Content-Type": "application/json",
        Accept: "application/json;api-version=3.0-preview.1",
        "Accept-Encoding": "gzip",
        "Content-Length": String(o.length)
      };
    if (this.isCursorMarketplaceUrlForAuthHeaders(r)) {
      const f = await this.bearerTokenProvider();
      f && (l.Authorization = `Bearer ${f}`), l["x-cursor-client-version"] = this.productService.version;
    }
    let c,
      h = 0;
    try {
      if (c = await this.requestService.request({
        type: "POST",
        url: r,
        data: o,
        headers: l
      }, i), c.res.statusCode && c.res.statusCode >= 400 && c.res.statusCode < 500) return {
        galleryExtensions: [],
        total: h
      };
      const f = await dn(c, {
        source: "http",
        requestType: e.flags.includes("IncludeLatestVersionOnly") ? "gallery-query-latest" : "gallery-query-all-versions",
        url: r
      });
      if (f) {
        const d = f.results[0];
        let p = d.extensions;
        const v = d.resultMetadata && d.resultMetadata.filter(E => E.metadataType === "ResultCount")[0];
        h = v && v.metadataItems.filter(E => E.name === "TotalCount")[0].count || 0;
        const y = new Map();
        return p.forEach((E, w) => {
          let I = E.versions;
          this.hasMinMaxExtensionVersion(gt(E.publisher.publisherName, E.extensionName)) && I.find(W => this.minMaxExtensionVersionFilter({
            name: E.extensionName,
            publisher: E.publisher.publisherName,
            version: W.version
          })) !== void 0 && (I = I.filter(W => this.minMaxExtensionVersionFilter({
            name: E.extensionName,
            publisher: E.publisher.publisherName,
            version: W.version
          })), I.length > 0 && (p[w] = {
            ...E,
            versions: I
          }));
          const D = I.filter(W => {
            const R = xa(W);
            if (R === "") return !0;
            let C = y.get(R);
            return C === void 0 && (C = ts(R, this.productService.vscodeVersion, this.productService.date), y.set(R, C)), C;
          });
          D.length < I.length && (I = D, I.length > 0 && (p[w] = {
            ...E,
            versions: I
          }));
        }), {
          galleryExtensions: p,
          total: h,
          context: c.res.headers.activityid ? {
            [ss]: c.res.headers.activityid
          } : {}
        };
      }
      return {
        galleryExtensions: [],
        total: h
      };
    } catch (f) {
      if (xi(f)) throw f;
      {
        const d = q(f),
          p = tm(f) ? "Offline" : d.startsWith("XHR timeout") ? "Timeout" : "Failed";
        throw new gn(d, p);
      }
    }
  }
  async getLatestRawGalleryExtension(e, t, i) {
    const s = {
        ...(await this.commonHeadersPromise),
        "Content-Type": "application/json",
        Accept: "application/json;api-version=7.2-preview",
        "Accept-Encoding": "gzip"
      },
      n = await this.requestService.request({
        type: "GET",
        url: t.toString(!0),
        headers: s,
        timeout: this.getRequestTimeout()
      }, i);
    if (n.res.statusCode === 404) return null;
    if (n.res.statusCode && n.res.statusCode !== 200) throw new Error("Unexpected HTTP response: " + n.res.statusCode);
    return await dn(n);
  }
  async reportStatistic(e, t, i, r) {
    const s = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!s) return;
    let n;
    if (zt) {
      const c = wi(s, "WebExtensionStatisticsUriTemplate");
      if (!c) return;
      n = Zi(c, {
        publisher: e,
        name: t,
        version: i,
        statTypeValue: r === "install" ? "1" : "3"
      });
    } else {
      const c = wi(s, "ExtensionStatisticsUriTemplate");
      if (!c) return;
      n = Zi(c, {
        publisher: e,
        name: t,
        version: i,
        statTypeName: r
      });
    }
    if (!this.isCursorMarketplaceUrlForAuthHeaders(n)) return;
    const o = zt ? "api-version=6.1-preview.1" : "*/*;api-version=4.0-preview.1",
      l = {
        ...(await this.commonHeadersPromise),
        Accept: o
      };
    try {
      await this.requestService.request({
        type: "POST",
        url: n,
        headers: l
      }, ve.None);
    } catch {}
  }
  async download(e, t, i) {
    this.logService.trace("ExtensionGalleryService#download", e.identifier.id);
    const r = i === 2 ? "install" : i === 3 ? "update" : "",
      s = r ? {
        uri: `${e.assets.download.uri}${k.parse(e.assets.download.uri).query ? "&" : "?"}${r}=true`,
        fallbackUri: `${e.assets.download.fallbackUri}${k.parse(e.assets.download.fallbackUri).query ? "&" : "?"}${r}=true`
      } : e.assets.download,
      n = e.queryContext?.[ss] ? {
        [ss]: e.queryContext[ss]
      } : void 0,
      o = await this.getAsset(e.identifier.id, s, Je.VSIX, e.version, n ? {
        headers: n
      } : void 0);
    try {
      await this.fileService.writeFile(t, o.stream);
    } catch (a) {
      try {
        await this.fileService.del(t);
      } catch (l) {
        this.logService.warn(`Error while deleting the file ${t.toString()}`, q(l));
      }
      throw new gn(q(a), "DownloadFailedWriting");
    }
  }
  async downloadSignatureArchive(e, t) {
    if (!e.assets.signature) throw new Error("No signature asset found");
    this.logService.trace("ExtensionGalleryService#downloadSignatureArchive", e.identifier.id);
    const i = await this.getAsset(e.identifier.id, e.assets.signature, Je.Signature, e.version);
    try {
      await this.fileService.writeFile(t, i.stream);
    } catch (r) {
      try {
        await this.fileService.del(t);
      } catch (s) {
        this.logService.warn(`Error while deleting the file ${t.toString()}`, q(s));
      }
      throw new gn(q(r), "DownloadFailedWriting");
    }
  }
  async getReadme(e, t) {
    if (e.assets.readme) {
      const i = await this.getAsset(e.identifier.id, e.assets.readme, Je.Details, e.version, {}, t);
      return (await pr(i)) || "";
    }
    return "";
  }
  async getManifest(e, t) {
    if (e.assets.manifest) {
      const i = await this.getAsset(e.identifier.id, e.assets.manifest, Je.Manifest, e.version, {}, t),
        r = await pr(i);
      return r ? JSON.parse(r) : null;
    }
    return null;
  }
  async getManifestFromRawExtensionVersion(e, t, i) {
    const r = ri(t, Je.Manifest);
    if (!r) throw new Error("Manifest was not found");
    const s = {
        "Accept-Encoding": "gzip"
      },
      n = await this.getAsset(e, r, Je.Manifest, t.version, {
        headers: s
      });
    return await dn(n);
  }
  async getCoreTranslation(e, t) {
    const i = e.assets.coreTranslations.filter(r => r[0] === t.toUpperCase())[0];
    if (i) {
      const r = await this.getAsset(e.identifier.id, i[1], i[0], e.version),
        s = await pr(r);
      return s ? JSON.parse(s) : null;
    }
    return null;
  }
  async getChangelog(e, t) {
    if (e.assets.changelog) {
      const i = await this.getAsset(e.identifier.id, e.assets.changelog, Je.Changelog, e.version, {}, t);
      return (await pr(i)) || "";
    }
    return "";
  }
  async getAllCompatibleVersions(e, t, i) {
    const r = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!r) throw new Error("No extension gallery service configured.");
    let s = new ns().withFlags("IncludeVersions", "IncludeCategoryAndTags", "IncludeFiles", "IncludeVersionProperties").withPage(1, 1);
    e.uuid ? s = s.withFilter("ExtensionId", e.uuid) : s = s.withFilter("ExtensionName", e.id);
    const {
      galleryExtensions: n
    } = await this.queryRawGalleryExtensions(s, r, ve.None);
    if (!n.length) return [];
    if (!this.isCursorMarketplaceQueryApi(r) && !X(e, {
      id: gt(n[0].publisher.publisherName, n[0].extensionName),
      uuid: n[0].extensionId
    })) return [];
    const o = as(n[0]);
    if (gr(o, i)) return [];
    const a = [],
      l = {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      };
    await Promise.all(n[0].versions.map(async f => {
      try {
        (await this.isValidVersion(e.id, f, {
          compatible: !0,
          productVersion: l,
          targetPlatform: i,
          version: t ? 2 : 0
        }, n[0].publisher.displayName, o)) && this.areApiProposalsCompatible(e, Ia(f)) && a.push(f);
      } catch {}
    }));
    const c = [],
      h = new Set();
    for (const f of Oh(a, i)) h.has(f.version) || (h.add(f.version), c.push({
      version: f.version,
      date: f.lastUpdated,
      isPreReleaseVersion: os(f)
    }));
    return c;
  }
  async getAsset(e, t, i, r, s = {}, n = ve.None) {
    const o = await this.commonHeadersPromise,
      a = {
        type: "GET"
      },
      l = {
        ...o,
        ...(s.headers || {})
      };
    s = {
      ...s,
      ...a,
      headers: l
    };
    const c = t.uri,
      h = t.fallbackUri,
      f = {
        ...s,
        url: c,
        timeout: this.getRequestTimeout()
      };
    let d;
    try {
      if (d = await this.requestService.request(f, n), d.res.statusCode === 200) return d;
      const p = await pr(d);
      throw new Error(`Expected 200, got back ${d.res.statusCode} instead.

${p}`);
    } catch (p) {
      if (xi(p) && n.isCancellationRequested) throw p;
      const v = {
        ...s,
        url: h,
        timeout: this.getRequestTimeout()
      };
      return this.requestService.request(v, n);
    }
  }
  getRequestTimeout() {
    const e = this.configurationService.getValue(hm);
    return Hn(e) && e >= 0 ? e : 6e4;
  }
  async getEngine(e, t) {
    let i = xa(t);
    if (!i) {
      const r = await this.getManifestFromRawExtensionVersion(e, t, ve.None);
      if (!r) throw new Error("Manifest was not found");
      i = r.engines.vscode;
    }
    return i;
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
      }, ve.None), new Promise((a, l) => {
        o = setTimeout(() => {
          l(new Error("Timeout getting extensions control"));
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
    const t = await dn(e),
      i = [],
      r = {},
      s = [],
      n = [];
    if (t) {
      for (const o of t.malicious) aa.test(o) ? i.push({
        id: o
      }) : i.push(o);
      if (t.migrateToPreRelease) for (const [o, a] of Object.entries(t.migrateToPreRelease)) (!a.engine || ts(a.engine, this.productService.vscodeVersion, this.productService.date)) && (r[o.toLowerCase()] = {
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
      if (t.deprecated) for (const [o, a] of Object.entries(t.deprecated)) a && (r[o.toLowerCase()] = It(a) ? {} : a);
      if (t.search) for (const o of t.search) s.push(o);
      if (Array.isArray(t.extensionsEnabledWithPreRelease)) for (const o of t.extensionsEnabledWithPreRelease) n.push(o.toLowerCase());
    }
    return {
      malicious: i,
      deprecated: r,
      search: s,
      extensionsEnabledWithPreRelease: n
    };
  }
};
xn = N([x(2, es), x(3, pe), x(4, ti), x(5, ii), x(6, ke), x(7, ot), x(8, Jt), x(9, Vi), x(10, rs)], xn);
var Nh = class extends xn {
  constructor(e, t, i, r, s, n, o, a, l, c) {
    super(e, void 0, t, i, r, s, n, o, a, l, c);
  }
};
Nh = N([x(0, pv), x(1, es), x(2, pe), x(3, ti), x(4, ii), x(5, ke), x(6, ot), x(7, Jt), x(8, Vi), x(9, rs)], Nh);
var Pa = class extends xn {
  constructor(e, t, i, r, s, n, o, a, l) {
    super(void 0, void 0, e, t, i, r, s, n, o, a, l);
  }
};
Pa = N([x(0, es), x(1, pe), x(2, ti), x(3, ii), x(4, ke), x(5, ot), x(6, Jt), x(7, Vi), x(8, rs)], Pa), b();