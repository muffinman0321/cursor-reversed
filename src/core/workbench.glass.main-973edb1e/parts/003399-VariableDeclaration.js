var PVi = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    this.assignmentService = e, this.requestService = n, this.logService = i, this.environmentService = r, this.telemetryService = s, this.fileService = o, this.productService = a, this.configurationService = l, this.allowedExtensionsService = c, this.extensionGalleryManifestService = u, this.bearerTokenProvider = () => Promise.resolve(void 0), this.isPylanceInstalled = !0, this.extensionsControlUrl = a.extensionsGallery?.controlUrl, this.unpkgResourceApi = a.extensionsGallery?.extensionUrlTemplate, this.extensionsEnabledWithApiProposalVersion = a.extensionsEnabledWithApiProposalVersion?.map(d => d.toLowerCase()) ?? [], this.commonHeadersPromise = XCb(a, this.environmentService, this.configurationService, this.fileService, t, this.telemetryService), this.minMaxVersionExtensionIds = (a.extensionMaxVersions ? Object.keys(a.extensionMaxVersions) : []).map(d => d.toLowerCase());
  }
  setIsPylanceInstalled(t) {
    this.isPylanceInstalled = t;
  }
  hasMinMaxExtensionVersion(t) {
    const e = this.productService.extensionMaxVersions;
    return t.toLowerCase() === uHc ? !0 : e ? e[t.toLowerCase()] !== void 0 : !1;
  }
  getMaxExtensionVersion(t) {
    const e = this.productService.extensionMaxVersions;
    if (t.toLowerCase() === uHc && this.isPylanceInstalled) return ZCb;
    if (e) return e?.[t.toLowerCase()]?.maxVersion;
  }
  getInstallCooldownHours() {
    const t = this.configurationService.getValue(Cil);
    return typeof t == "number" && isFinite(t) && t > 0 ? Math.floor(t) : 0;
  }
  hasPassedInstallCooldown(t) {
    return qYE(t, this.getInstallCooldownHours());
  }
  minMaxExtensionVersionFilter(t) {
    const e = this.productService.extensionMaxVersions;
    if (!e) return !0;
    const n = CG(t.publisher, t.name).toLowerCase();
    if (n === uHc && this.isPylanceInstalled) return d2l(t.version, ZCb);
    for (const i of this.minMaxVersionExtensionIds) if (i === n) {
      const r = e[i].maxVersion,
        s = r === void 0 ? !0 : d2l(t.version, r),
        o = e[i].minVersion,
        a = o === void 0 ? !0 : _3i(t.version, o);
      return s && a;
    }
    return !0;
  }
  registerBearerTokenProvider(t) {
    this.bearerTokenProvider = t;
  }
  isEnabled() {
    return this.extensionGalleryManifestService.isEnabled();
  }
  async getExtensions(t, e, n) {
    const i = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!i) throw new Error("No extension gallery service configured.");
    const r = Qs.isCancellationToken(e) ? {} : e,
      s = Qs.isCancellationToken(e) ? e : n,
      o = r.preferResourceApi && (this.configurationService.getValue(kil) ?? !1) ? await this.getResourceApi(i) : void 0,
      a = o ? await this.getExtensionsUsingResourceApi(t, r, o, i, s) : await this.getExtensionsUsingQueryApi(t, r, i, s),
      l = a.map(u => u.identifier.uuid),
      c = [];
    for (const u of t) u.uuid && !l.includes(u.uuid) && c.push({
      ...u,
      uuid: void 0
    });
    if (c.length) {
      const u = await this.getExtensionsUsingQueryApi(c, r, i, s);
      a.push(...u);
    }
    return a;
  }
  async getResourceApi(t) {
    const e = GVe(t, "ExtensionLatestVersionUriTemplate");
    if (!e) return;
    if (this.productService.quality !== "stable") return {
      uri: e,
      fallback: this.unpkgResourceApi
    };
    const n = (await this.assignmentService?.getTreatment("extensions.gallery.useResourceApi")) ?? "unpkg";
    if (n === "marketplace") return {
      uri: e,
      fallback: this.unpkgResourceApi
    };
    if (n === "unpkg" && this.unpkgResourceApi) return {
      uri: this.unpkgResourceApi
    };
  }
  async getExtensionsUsingQueryApi(t, e, n, i) {
    const r = t.every(a => !!a.hasPreRelease && !a.preRelease),
      s = [],
      o = this.getExtensionQueryBatchSize(t.length);
    for (let a = 0; a < t.length; a += o) {
      const l = await this.doGetExtensionsUsingQueryApi(t.slice(a, a + o), e, n, r, i);
      s.push(...l);
    }
    return e.source && s.forEach((a, l) => nTb(a, l, e.source)), s;
  }
  getExtensionQueryBatchSize(t, e = WYE) {
    return this.shouldChunkExtensionQueries() ? e : t;
  }
  async doGetExtensionsUsingQueryApi(t, e, n, i, r) {
    const s = [],
      o = [],
      a = [],
      l = [];
    for (const d of t) d.uuid ? o.push(d.uuid) : s.push(d.id), d.version ? l.push({
      id: d.id,
      uuid: d.uuid,
      version: d.version
    }) : a.push({
      id: d.id,
      uuid: d.uuid,
      includePreRelease: !!d.preRelease
    });
    if (!o.length && !s.length) return [];
    let c = new xVi().withPage(1, t.length);
    o.length && (c = c.withFilter("ExtensionId", ...o)), s.length && (c = c.withFilter("ExtensionName", ...s)), e.queryAllVersions && (c = c.withFlags(...c.flags, "IncludeVersions")), e.source && (c = c.withSource(e.source));
    const {
      extensions: u
    } = await this.queryGalleryExtensions(c, {
      targetPlatform: e.targetPlatform ?? cHc,
      includePreRelease: a,
      versions: l,
      compatible: !!e.compatible,
      productVersion: e.productVersion ?? {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      },
      isQueryForReleaseVersionFromPreReleaseVersion: i
    }, n, r);
    return this.isCursorMarketplaceQueryApi(n) ? u : u.filter(d => t.some(h => Yc(h, d.identifier)) ? !0 : (this.logService.warn(`Ignoring extension '${d.identifier.id}' returned by the gallery because it was not requested.`), !1));
  }
  async getExtensionsUsingResourceApi(t, e, n, i, r) {
    const s = [],
      o = [],
      a = [];
    for (const l of t) iVt.test(l.id) && (l.version ? o.push(l) : a.push(l));
    if (await Promise.allSettled(a.map(async l => {
      let c;
      try {
        try {
          c = await this.getLatestGalleryExtension(l, e, n.uri, i, r);
        } catch (u) {
          if (!n.fallback) throw u;
          this.logService.error(`Error while getting the latest version for the extension ${l.id} from ${n.uri}. Trying the fallback ${n.fallback}`, sg(u)), c = await this.getLatestGalleryExtension(l, e, n.fallback, i, r);
        }
        if (c === "NOT_FOUND") {
          l.uuid && o.push(l);
          return;
        }
        c && s.push(c);
      } catch (u) {
        this.logService.error(`Error while getting the latest version for the extension ${l.id}.`, sg(u)), o.push(l);
      }
    })), o.length) {
      const l = await this.getExtensionsUsingQueryApi(o, e, i, r);
      s.push(...l);
    }
    return s;
  }
  async getLatestGalleryExtension(t, e, n, i, r) {
    const [s, o] = t.id.split("."),
      a = st.parse(X4t(n, {
        publisher: s,
        name: o
      })),
      l = await this.getLatestRawGalleryExtension(t.id, a, r);
    if (!l) return "NOT_FOUND";
    const c = RVi(l),
      u = await this.getRawGalleryExtensionVersion(l, {
        targetPlatform: e.targetPlatform ?? cHc,
        compatible: !!e.compatible,
        productVersion: e.productVersion ?? {
          version: this.productService.version,
          date: this.productService.date,
          vscodeVersion: this.productService.vscodeVersion
        },
        version: t.preRelease ? 1 : 0
      }, c);
    return u ? MYs(l, u, c, i) : null;
  }
  async getCompatibleExtension(t, e, n, i = {
    version: this.productService.version,
    date: this.productService.date,
    vscodeVersion: this.productService.vscodeVersion
  }) {
    return zxn(t.allTargetPlatforms, n) ? null : (await this.isExtensionCompatible(t, e, n)) ? t : this.allowedExtensionsService.isAllowed({
      id: t.identifier.id,
      publisherDisplayName: t.publisherDisplayName
    }) !== !0 ? null : (await this.getExtensions([{
      ...t.identifier,
      preRelease: e,
      hasPreRelease: t.hasPreReleaseVersion
    }], {
      compatible: !0,
      productVersion: i,
      queryAllVersions: !0,
      targetPlatform: n
    }, Qs.None))[0] ?? null;
  }
  async isExtensionCompatible(t, e, n, i = {
    version: this.productService.version,
    date: this.productService.date,
    vscodeVersion: this.productService.vscodeVersion
  }) {
    if (!this.minMaxExtensionVersionFilter(t) || this.allowedExtensionsService.isAllowed(t) !== !0 || !this.hasPassedInstallCooldown(t.lastUpdated) || !qrs(t.properties.targetPlatform, t.allTargetPlatforms, n) || !e && t.properties.isPreReleaseVersion) return !1;
    let r = t.properties.engine;
    if (!r) {
      const s = await this.getManifest(t, Qs.None);
      if (!s) throw new Error("Manifest was not found");
      r = s.engines.vscode;
    }
    return Cfn.includes(t.identifier.id.toLowerCase()) ? !0 : !(!Zut(r, i.vscodeVersion, i.date) || !this.areApiProposalsCompatible(t.identifier, t.properties.enabledApiProposals));
  }
  areApiProposalsCompatible(t, e) {
    return !e || !this.extensionsEnabledWithApiProposalVersion.includes(t.id.toLowerCase()) ? !0 : WFi(e);
  }
  async isValidVersion(t, e, {
    targetPlatform: n,
    compatible: i,
    productVersion: r,
    version: s
  }, o, a) {
    if (Zo(s)) {
      if (e.version !== s) return !1;
    } else if ((s === 0 || s === 1) && AVi(e) !== (s === 1)) return !1;
    if (!this.hasPassedInstallCooldown(Date.parse(e.lastUpdated))) return !1;
    const l = PYs(e);
    if (!qrs(l, a, n)) return !1;
    if (i) {
      if (this.allowedExtensionsService.isAllowed({
        id: t,
        publisherDisplayName: o,
        version: e.version,
        prerelease: AVi(e),
        targetPlatform: l
      }) !== !0) return !1;
      try {
        const c = await this.getEngine(t, e);
        if (!Zut(c, r.vscodeVersion, r.date)) return !1;
      } catch (c) {
        return this.logService.error(`Error while getting the engine for the version ${e.version}.`, sg(c)), !1;
      }
    }
    return !0;
  }
  async query(t, e) {
    const n = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!n) throw new Error("No extension gallery service configured.");
    let i = t.text || "";
    const r = t.pageSize ?? 50;
    let s = new xVi().withPage(1, r);
    i ? (i = i.replace(/\bcategory:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (u, d, h) => (s = s.withFilter("Category", h || d), "")), i = i.replace(/\btag:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (u, d, h) => (s = s.withFilter("Tag", h || d), "")), i = i.replace(/\bfeatured(\s+|\b|$)/g, () => (s = s.withFilter("Featured"), "")), i = i.trim(), i && (i = i.length < 200 ? i : i.substring(0, 200), s = s.withFilter("SearchText", i)), n.capabilities.extensionQuery.sorting?.some(u => u.name === "NoneOrRelevance") && (s = s.withSortBy("NoneOrRelevance"))) : n.capabilities.extensionQuery.sorting?.some(u => u.name === "InstallCount") && (s = s.withSortBy("InstallCount")), t.sortBy && n.capabilities.extensionQuery.sorting?.some(u => u.name === t.sortBy) && (s = s.withSortBy(t.sortBy)), typeof t.sortOrder == "number" && (s = s.withSortOrder(t.sortOrder)), t.source && (s = s.withSource(t.source));
    const o = async (u, d) => {
        const {
          extensions: h,
          total: p
        } = await this.queryGalleryExtensions(u, {
          targetPlatform: cHc,
          compatible: !1,
          includePreRelease: !!t.includePreRelease,
          productVersion: t.productVersion ?? {
            version: this.productService.version,
            date: this.productService.date,
            vscodeVersion: this.productService.vscodeVersion
          }
        }, n, d);
        return h.forEach((f, g) => nTb(f, (u.pageNumber - 1) * u.pageSize + g, t.source)), {
          extensions: h,
          total: p
        };
      },
      {
        extensions: a,
        total: l
      } = await o(s, e),
      c = async (u, d) => {
        if (d.isCancellationRequested) throw new Mc();
        const {
          extensions: h
        } = await o(s.withPage(u + 1), d);
        return h;
      };
    return {
      firstPage: a,
      total: l,
      pageSize: s.pageSize,
      getPage: c
    };
  }
  async shouldUseLatestPrereleaseAndStableVersionQuery() {
    return !1;
  }
  shouldChunkExtensionQueries() {
    return !1;
  }
  async queryGalleryExtensions(t, e, n, i) {
    return (await this.shouldUseLatestPrereleaseAndStableVersionQuery()) ? this.queryGalleryExtensionsUsingIncludeLatestPrereleaseAndStableVersionFlag(t, e, n, i) : this.queryGalleryExtensionsWithAllVersionsAsFallback(t, e, n, i);
  }
  async queryGalleryExtensionsWithAllVersionsAsFallback(t, e, n, i) {
    const r = t.flags;
    t.flags.includes("IncludeLatestVersionOnly") && t.flags.includes("IncludeVersions") && (t = t.withFlags(...t.flags.filter(d => d !== "IncludeVersions"))), !t.flags.includes("IncludeLatestVersionOnly") && !t.flags.includes("IncludeVersions") && (t = t.withFlags(...t.flags, "IncludeLatestVersionOnly")), (e.versions?.length || e.isQueryForReleaseVersionFromPreReleaseVersion) && (t = t.withFlags(...t.flags.filter(d => d !== "IncludeLatestVersionOnly"), "IncludeVersions")), t = t.withFlags(...t.flags, "IncludeAssetUri", "IncludeCategoryAndTags", "IncludeFiles", "IncludeStatistics", "IncludeVersionProperties");
    const {
      galleryExtensions: s,
      total: o,
      context: a
    } = await this.queryRawGalleryExtensions(t, n, i);
    if (!t.flags.includes("IncludeLatestVersionOnly")) {
      const d = [];
      for (const h of s) {
        const p = RVi(h),
          f = {
            id: CG(h.publisher.publisherName, h.extensionName),
            uuid: h.extensionId
          },
          g = lP(e.includePreRelease) ? e.includePreRelease : !!e.includePreRelease.find(b => Yc(b, f))?.includePreRelease,
          _ = await this.getRawGalleryExtensionVersion(h, {
            compatible: e.compatible,
            targetPlatform: e.targetPlatform,
            productVersion: e.productVersion,
            version: e.versions?.find(b => Yc(b, f))?.version ?? (g ? 2 : 0)
          }, p);
        _ && d.push(MYs(h, _, p, n, a));
      }
      return {
        extensions: d,
        total: o
      };
    }
    const c = [],
      u = new Map();
    for (let d = 0; d < s.length; d++) {
      const h = s[d],
        p = {
          id: CG(h.publisher.publisherName, h.extensionName),
          uuid: h.extensionId
        },
        f = lP(e.includePreRelease) ? e.includePreRelease : !!e.includePreRelease.find(y => Yc(y, p))?.includePreRelease,
        g = RVi(h);
      if (e.compatible && (zxn(g, e.targetPlatform) || this.allowedExtensionsService.isAllowed({
        id: p.id,
        publisherDisplayName: h.publisher.displayName
      }) !== !0)) continue;
      const _ = await this.getRawGalleryExtensionVersion(h, {
          compatible: e.compatible,
          targetPlatform: e.targetPlatform,
          productVersion: e.productVersion,
          version: e.versions?.find(y => Yc(y, p))?.version ?? (f ? 2 : 0)
        }, g),
        b = _ ? MYs(h, _, g, n, a) : null;
      !b || b.properties.isPreReleaseVersion && (!f || !b.hasReleaseVersion) || !b.properties.isPreReleaseVersion && b.properties.targetPlatform !== e.targetPlatform && b.hasPreReleaseVersion ? u.set(h.extensionId, d) : c.push([d, b]);
    }
    if (u.size) {
      const d = [...u.keys()],
        h = this.getExtensionQueryBatchSize(d.length, JCb);
      for (let p = 0; p < d.length; p += h) {
        const f = d.slice(p, p + h),
          g = new xVi().withFlags(...r.filter(b => b !== "IncludeLatestVersionOnly"), "IncludeVersions").withPage(1, f.length).withFilter("ExtensionId", ...f),
          {
            extensions: _
          } = await this.queryGalleryExtensions(g, e, n, i);
        for (const b of _) {
          const y = u.get(b.identifier.uuid);
          c.push([y, b]);
        }
      }
    }
    return {
      extensions: c.sort((d, h) => d[0] - h[0]).map(([, d]) => d),
      total: o
    };
  }
  async queryGalleryExtensionsUsingIncludeLatestPrereleaseAndStableVersionFlag(t, e, n, i) {
    e.versions?.length ? t = t.withFlags(...t.flags.filter(c => c !== "IncludeLatestVersionOnly" && c !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions") : t.flags.includes("IncludeVersions") || (t = (lP(e.includePreRelease) ? e.includePreRelease : e.includePreRelease.every(({
      includePreRelease: u
    }) => u)) ? t.withFlags(...t.flags.filter(u => u !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeLatestVersionOnly") : t.withFlags(...t.flags.filter(u => u !== "IncludeLatestVersionOnly"), "IncludeLatestPrereleaseAndStableVersionOnly")), t.flags.includes("IncludeVersions") && (t.flags.includes("IncludeLatestVersionOnly") || t.flags.includes("IncludeLatestPrereleaseAndStableVersionOnly")) && (t = t.withFlags(...t.flags.filter(c => c !== "IncludeLatestVersionOnly" && c !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions")), t = t.withFlags(...t.flags, "IncludeAssetUri", "IncludeCategoryAndTags", "IncludeFiles", "IncludeStatistics", "IncludeVersionProperties");
    const {
        galleryExtensions: r,
        total: s,
        context: o
      } = await this.queryRawGalleryExtensions(t, n, i),
      a = [],
      l = new Map();
    for (let c = 0; c < r.length; c++) {
      const u = r[c],
        d = {
          id: CG(u.publisher.publisherName, u.extensionName),
          uuid: u.extensionId
        },
        h = lP(e.includePreRelease) ? e.includePreRelease : !!e.includePreRelease.find(_ => Yc(_, d))?.includePreRelease,
        p = RVi(u);
      if (e.compatible && (zxn(p, e.targetPlatform) || this.allowedExtensionsService.isAllowed({
        id: d.id,
        publisherDisplayName: u.publisher.displayName
      }) !== !0)) continue;
      const f = await this.getRawGalleryExtensionVersion(u, {
          compatible: e.compatible,
          targetPlatform: e.targetPlatform,
          productVersion: e.productVersion,
          version: e.versions?.find(_ => Yc(_, d))?.version ?? (h ? 2 : 0)
        }, p),
        g = f ? MYs(u, f, p, n, o) : null;
      !g || g.properties.isPreReleaseVersion && (!h || !g.hasReleaseVersion) || !g.properties.isPreReleaseVersion && g.properties.targetPlatform !== e.targetPlatform && g.hasPreReleaseVersion ? l.set(u.extensionId, c) : a.push([c, g]);
    }
    if (l.size) {
      const c = [...l.keys()],
        u = this.getExtensionQueryBatchSize(c.length, JCb);
      for (let d = 0; d < c.length; d += u) {
        const h = c.slice(d, d + u),
          p = new xVi().withFlags(...t.flags.filter(g => g !== "IncludeLatestVersionOnly" && g !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions").withPage(1, h.length).withFilter("ExtensionId", ...h),
          {
            extensions: f
          } = await this.queryGalleryExtensionsWithAllVersionsAsFallback(p, e, n, i);
        for (const g of f) {
          const _ = l.get(g.identifier.uuid);
          a.push([_, g]);
        }
      }
    }
    return {
      extensions: a.sort((c, u) => c[0] - u[0]).map(([, c]) => c),
      total: s
    };
  }
  async getRawGalleryExtensionVersion(t, e, n) {
    const i = {
        id: CG(t.publisher.publisherName, t.extensionName),
        uuid: t.extensionId
      },
      r = tTb(t.versions, e.targetPlatform);
    if (e.compatible && zxn(n, e.targetPlatform)) return null;
    const s = Zo(e.version) ? e.version : void 0;
    for (let a = 0; a < r.length; a++) {
      const l = r[a];
      if (await this.isValidVersion(i.id, l, e, t.publisher.displayName, n)) {
        if (e.compatible && !this.areApiProposalsCompatible(i, mHc(l))) continue;
        return l;
      }
      if (s && l.version === s) return null;
    }
    if (s || e.compatible) return null;
    const o = t.versions[0];
    return o && !this.hasPassedInstallCooldown(Date.parse(o.lastUpdated)) ? null : o;
  }
  isCursorMarketplaceUrlForAuthHeaders(t) {
    return t.startsWith(FYE) ? !0 : this.environmentService.isBuilt ? !1 : t.startsWith(BYE) ? (this.logService.info("isCursorMarketplaceUrlForAuthHeaders: permitting localhost authentication for dev build", t), !0) : !1;
  }
  isCursorMarketplaceQueryApi(t) {
    const e = GVe(t, "ExtensionQueryService");
    return !!e && this.isCursorMarketplaceUrlForAuthHeaders(e);
  }
  async queryRawGalleryExtensions(t, e, n) {
    const i = GVe(e, "ExtensionQueryService");
    if (!i) throw new Error("No extension gallery query service configured.");
    t = t.withFlags(...t.flags, "ExcludeNonValidated").withFilter("Target", "Microsoft.VisualStudio.Code");
    const r = e.capabilities.extensionQuery.flags?.find(d => d.name === "Unpublished");
    r && (t = t.withFilter("ExcludeWithFlags", String(r.value)));
    const s = {
      filters: [{
        criteria: t.criteria.reduce((d, h) => {
          const p = e.capabilities.extensionQuery.filtering?.find(f => f.name === h.filterType);
          return p && d.push({
            filterType: p.value,
            value: h.value
          }), d;
        }, []),
        pageNumber: t.pageNumber,
        pageSize: t.pageSize,
        sortBy: e.capabilities.extensionQuery.sorting?.find(d => d.name === t.sortBy)?.value,
        sortOrder: t.sortOrder
      }],
      assetTypes: t.assetTypes,
      flags: t.flags.reduce((d, h) => {
        const p = e.capabilities.extensionQuery.flags?.find(f => f.name === h);
        return p && (d |= p.value), d;
      }, 0)
    };
    if (!this.isCursorMarketplaceUrlForAuthHeaders(i)) {
      const d = f => e.capabilities.extensionQuery.filtering?.find(g => g.value === f)?.name,
        h = f => {
          const g = d(f.filterType);
          return g === "ExtensionName" || g === "ExtensionId";
        };
      let p = !1;
      if (s.filters.forEach(f => {
        const g = f.criteria.some(h);
        f.criteria = f.criteria.filter(_ => {
          const b = _.value;
          if (!b) return !0;
          const y = d(_.filterType);
          return !(y === "ExtensionName" && b.toLowerCase().startsWith("anysphere.") || y === "ExtensionId" && (jYE.includes(b.toLowerCase()) || b.toLowerCase().startsWith($YE)));
        }), g && !f.criteria.some(h) && (p = !0);
      }), p) return this.logService.info("Skipping extension gallery query: every requested extension is only available from the Cursor marketplace."), {
        galleryExtensions: [],
        total: 0
      };
    }
    const o = JSON.stringify(s),
      l = {
        ...(await this.commonHeadersPromise),
        "Content-Type": "application/json",
        Accept: "application/json;api-version=3.0-preview.1",
        "Accept-Encoding": "gzip",
        "Content-Length": String(o.length)
      };
    if (this.isCursorMarketplaceUrlForAuthHeaders(i)) {
      const d = await this.bearerTokenProvider();
      d && (l.Authorization = `Bearer ${d}`), l["x-cursor-client-version"] = this.productService.version;
    }
    let c,
      u = 0;
    try {
      if (c = await this.requestService.request({
        type: "POST",
        url: i,
        data: o,
        headers: l
      }, n), c.res.statusCode && c.res.statusCode >= 400 && c.res.statusCode < 500) return {
        galleryExtensions: [],
        total: u
      };
      const d = await m3t(c, {
        source: "http",
        requestType: t.flags.includes("IncludeLatestVersionOnly") ? "gallery-query-latest" : "gallery-query-all-versions",
        url: i
      });
      if (d) {
        const h = d.results[0];
        let p = h.extensions;
        const f = h.resultMetadata && h.resultMetadata.filter(_ => _.metadataType === "ResultCount")[0];
        u = f && f.metadataItems.filter(_ => _.name === "TotalCount")[0].count || 0;
        const g = new Map();
        return p.forEach((_, b) => {
          let y = _.versions;
          this.hasMinMaxExtensionVersion(CG(_.publisher.publisherName, _.extensionName)) && y.find(k => this.minMaxExtensionVersionFilter({
            name: _.extensionName,
            publisher: _.publisher.publisherName,
            version: k.version
          })) !== void 0 && (y = y.filter(k => this.minMaxExtensionVersionFilter({
            name: _.extensionName,
            publisher: _.publisher.publisherName,
            version: k.version
          })), y.length > 0 && (p[b] = {
            ..._,
            versions: y
          }));
          const S = y.filter(k => {
            const w = pHc(k);
            if (w === "") return !0;
            let T = g.get(w);
            return T === void 0 && (T = Zut(w, this.productService.vscodeVersion, this.productService.date), g.set(w, T)), T;
          });
          S.length < y.length && (y = S, y.length > 0 && (p[b] = {
            ..._,
            versions: y
          }));
        }), {
          galleryExtensions: p,
          total: u,
          context: c.res.headers.activityid ? {
            [IVi]: c.res.headers.activityid
          } : {}
        };
      }
      return {
        galleryExtensions: [],
        total: u
      };
    } catch (d) {
      if (Ra(d)) throw d;
      {
        const h = sg(d),
          p = OYE(d) ? "Offline" : h.startsWith("XHR timeout") ? "Timeout" : "Failed";
        throw new PEi(h, p);
      }
    }
  }
  async getLatestRawGalleryExtension(t, e, n) {
    const r = {
        ...(await this.commonHeadersPromise),
        "Content-Type": "application/json",
        Accept: "application/json;api-version=7.2-preview",
        "Accept-Encoding": "gzip"
      },
      s = await this.requestService.request({
        type: "GET",
        url: e.toString(!0),
        headers: r,
        timeout: this.getRequestTimeout()
      }, n);
    if (s.res.statusCode === 404) return null;
    if (s.res.statusCode && s.res.statusCode !== 200) throw new Error("Unexpected HTTP response: " + s.res.statusCode);
    return await m3t(s);
  }
  async reportStatistic(t, e, n, i) {
    const r = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!r) return;
    let s;
    if (ih) {
      const c = GVe(r, "WebExtensionStatisticsUriTemplate");
      if (!c) return;
      s = X4t(c, {
        publisher: t,
        name: e,
        version: n,
        statTypeValue: i === "install" ? "1" : "3"
      });
    } else {
      const c = GVe(r, "ExtensionStatisticsUriTemplate");
      if (!c) return;
      s = X4t(c, {
        publisher: t,
        name: e,
        version: n,
        statTypeName: i
      });
    }
    if (!this.isCursorMarketplaceUrlForAuthHeaders(s)) return;
    const o = ih ? "api-version=6.1-preview.1" : "*/*;api-version=4.0-preview.1",
      l = {
        ...(await this.commonHeadersPromise),
        Accept: o
      };
    try {
      await this.requestService.request({
        type: "POST",
        url: s,
        headers: l
      }, Qs.None);
    } catch {}
  }
  async download(t, e, n) {
    this.logService.trace("ExtensionGalleryService#download", t.identifier.id);
    const i = n === 2 ? "install" : n === 3 ? "update" : "",
      r = i ? {
        uri: `${t.assets.download.uri}${st.parse(t.assets.download.uri).query ? "&" : "?"}${i}=true`,
        fallbackUri: `${t.assets.download.fallbackUri}${st.parse(t.assets.download.fallbackUri).query ? "&" : "?"}${i}=true`
      } : t.assets.download,
      s = t.queryContext?.[IVi] ? {
        [IVi]: t.queryContext[IVi]
      } : void 0,
      o = await this.getAsset(t.identifier.id, r, Are.VSIX, t.version, s ? {
        headers: s
      } : void 0);
    try {
      await this.fileService.writeFile(e, o.stream);
    } catch (a) {
      try {
        await this.fileService.del(e);
      } catch (l) {
        this.logService.warn(`Error while deleting the file ${e.toString()}`, sg(l));
      }
      throw new PEi(sg(a), "DownloadFailedWriting");
    }
  }
  async downloadSignatureArchive(t, e) {
    if (!t.assets.signature) throw new Error("No signature asset found");
    this.logService.trace("ExtensionGalleryService#downloadSignatureArchive", t.identifier.id);
    const n = await this.getAsset(t.identifier.id, t.assets.signature, Are.Signature, t.version);
    try {
      await this.fileService.writeFile(e, n.stream);
    } catch (i) {
      try {
        await this.fileService.del(e);
      } catch (r) {
        this.logService.warn(`Error while deleting the file ${e.toString()}`, sg(r));
      }
      throw new PEi(sg(i), "DownloadFailedWriting");
    }
  }
  async getReadme(t, e) {
    if (t.assets.readme) {
      const n = await this.getAsset(t.identifier.id, t.assets.readme, Are.Details, t.version, {}, e);
      return (await Xrn(n)) || "";
    }
    return "";
  }
  async getManifest(t, e) {
    if (t.assets.manifest) {
      const n = await this.getAsset(t.identifier.id, t.assets.manifest, Are.Manifest, t.version, {}, e),
        i = await Xrn(n);
      return i ? JSON.parse(i) : null;
    }
    return null;
  }
  async getManifestFromRawExtensionVersion(t, e, n) {
    const i = qpt(e, Are.Manifest);
    if (!i) throw new Error("Manifest was not found");
    const r = {
        "Accept-Encoding": "gzip"
      },
      s = await this.getAsset(t, i, Are.Manifest, e.version, {
        headers: r
      });
    return await m3t(s);
  }
  async getCoreTranslation(t, e) {
    const n = t.assets.coreTranslations.filter(i => i[0] === e.toUpperCase())[0];
    if (n) {
      const i = await this.getAsset(t.identifier.id, n[1], n[0], t.version),
        r = await Xrn(i);
      return r ? JSON.parse(r) : null;
    }
    return null;
  }
  async getChangelog(t, e) {
    if (t.assets.changelog) {
      const n = await this.getAsset(t.identifier.id, t.assets.changelog, Are.Changelog, t.version, {}, e);
      return (await Xrn(n)) || "";
    }
    return "";
  }
  async getAllCompatibleVersions(t, e, n) {
    const i = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!i) throw new Error("No extension gallery service configured.");
    let r = new xVi().withFlags("IncludeVersions", "IncludeCategoryAndTags", "IncludeFiles", "IncludeVersionProperties").withPage(1, 1);
    t.uuid ? r = r.withFilter("ExtensionId", t.uuid) : r = r.withFilter("ExtensionName", t.id);
    const {
      galleryExtensions: s
    } = await this.queryRawGalleryExtensions(r, i, Qs.None);
    if (!s.length) return [];
    if (!this.isCursorMarketplaceQueryApi(i) && !Yc(t, {
      id: CG(s[0].publisher.publisherName, s[0].extensionName),
      uuid: s[0].extensionId
    })) return [];
    const o = RVi(s[0]);
    if (zxn(o, n)) return [];
    const a = [],
      l = {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      };
    await Promise.all(s[0].versions.map(async d => {
      try {
        (await this.isValidVersion(t.id, d, {
          compatible: !0,
          productVersion: l,
          targetPlatform: n,
          version: e ? 2 : 0
        }, s[0].publisher.displayName, o)) && this.areApiProposalsCompatible(t, mHc(d)) && a.push(d);
      } catch {}
    }));
    const c = [],
      u = new Set();
    for (const d of tTb(a, n)) u.has(d.version) || (u.add(d.version), c.push({
      version: d.version,
      date: d.lastUpdated,
      isPreReleaseVersion: AVi(d)
    }));
    return c;
  }
  async getAsset(t, e, n, i, r = {}, s = Qs.None) {
    const o = await this.commonHeadersPromise,
      a = {
        type: "GET"
      },
      l = {
        ...o,
        ...(r.headers || {})
      };
    r = {
      ...r,
      ...a,
      headers: l
    };
    const c = e.uri,
      u = e.fallbackUri,
      d = {
        ...r,
        url: c,
        timeout: this.getRequestTimeout()
      };
    let h;
    try {
      if (h = await this.requestService.request(d, s), h.res.statusCode === 200) return h;
      const p = await Xrn(h);
      throw new Error(`Expected 200, got back ${h.res.statusCode} instead.

${p}`);
    } catch (p) {
      if (Ra(p) && s.isCancellationRequested) throw p;
      const f = {
        ...r,
        url: u,
        timeout: this.getRequestTimeout()
      };
      return this.requestService.request(f, s);
    }
  }
  getRequestTimeout() {
    const t = this.configurationService.getValue(wil);
    return ZR(t) && t >= 0 ? t : 6e4;
  }
  async getEngine(t, e) {
    let n = pHc(e);
    if (!n) {
      const i = await this.getManifestFromRawExtensionVersion(t, e, Qs.None);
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
    let t;
    this.logService.info("Getting extensions control");
    try {
      let o;
      if (t = await Promise.race([this.requestService.request({
        type: "GET",
        url: this.extensionsControlUrl,
        timeout: 3e3
      }, Qs.None), new Promise((a, l) => {
        o = setTimeout(() => {
          l(new Error("Timeout getting extensions control"));
        }, 3e3);
      })]).finally(() => {
        clearTimeout(o);
      }), t.res.statusCode !== 200) throw new Error("Could not get extensions report.");
    } catch (o) {
      return this.logService.error("Error getting extensions control manifest", o), {
        malicious: [],
        deprecated: {},
        search: []
      };
    }
    const e = await m3t(t),
      n = [],
      i = {},
      r = [],
      s = [];
    if (e) {
      for (const o of e.malicious) iVt.test(o) ? n.push({
        id: o
      }) : n.push(o);
      if (e.migrateToPreRelease) for (const [o, a] of Object.entries(e.migrateToPreRelease)) (!a.engine || Zut(a.engine, this.productService.vscodeVersion, this.productService.date)) && (i[o.toLowerCase()] = {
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
      if (e.deprecated) for (const [o, a] of Object.entries(e.deprecated)) a && (i[o.toLowerCase()] = lP(a) ? {} : a);
      if (e.search) for (const o of e.search) r.push(o);
      if (Array.isArray(e.extensionsEnabledWithPreRelease)) for (const o of e.extensionsEnabledWithPreRelease) s.push(o.toLowerCase());
    }
    return {
      malicious: n,
      deprecated: i,
      search: r,
      extensionsEnabledWithPreRelease: s
    };
  }
};
PVi = Ae([F(2, D1e), F(3, Ni), F(4, oy), F(5, Ov), F(6, Vr), F(7, _c), F(8, fi), F(9, Yae), F(10, Gxt)], PVi);
var iTb = class extends PVi {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(t, void 0, e, n, i, r, s, o, a, l, c);
  }
};
iTb = Ae([F(0, yi), F(1, D1e), F(2, Ni), F(3, oy), F(4, Ov), F(5, Vr), F(6, _c), F(7, fi), F(8, Yae), F(9, Gxt)], iTb);
var rTb = class extends PVi {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(void 0, void 0, t, e, n, i, r, s, o, a, l);
  }
};
rTb = Ae([F(0, D1e), F(1, Ni), F(2, oy), F(3, Ov), F(4, Vr), F(5, _c), F(6, fi), F(7, Yae), F(8, Gxt)], rTb), E(), Lt(), kt(), Un(), To(), r5(), Jf();
var DYs = Qn("WorkbenchAssignmentService"),
  nXE = class {
    async getTreatment(t) {}
    async getCurrentExperiments() {}
  };
Cn(DYs, nXE, 1);
var iXE = Ui.as(_p.Configuration);
iXE.registerConfiguration({
  ...Kpe,
  properties: {
    "workbench.enableExperiments": {
      type: "boolean",
      description: D(12227, null),
      default: !0,
      scope: 1,
      restricted: !0,
      tags: ["usesOnlineServices"]
    }
  }
}), Un(), qxt(), bs();
var fHc = class extends PVi {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(t, e, n, i, r, s, o, a, l, c, u), this.experimentService = d;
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
fHc = Ae([F(0, yi), F(1, DYs), F(2, D1e), F(3, Ni), F(4, oy), F(5, Ov), F(6, Vr), F(7, _c), F(8, fi), F(9, Yae), F(10, Gxt), F(11, Pr)], fHc), Cn($D, fHc, 1), E(), Lt(), qt(), Ve(), By(), FA(), n5(), wr(), er(), ao(), M0(), ur(), Un(), E(), qt(), Ve(), Eo(), By(), n5(), er();