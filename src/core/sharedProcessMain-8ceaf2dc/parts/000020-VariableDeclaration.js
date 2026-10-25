var Jo = class {
  constructor(e, t, i, r, s, n, o, a, c, l, h) {
    this.assignmentService = t, this.requestService = i, this.logService = r, this.environmentService = s, this.telemetryService = n, this.fileService = o, this.productService = a, this.configurationService = c, this.allowedExtensionsService = l, this.extensionGalleryManifestService = h, this.bearerTokenProvider = () => Promise.resolve(void 0), this.isPylanceInstalled = !0, this.extensionsControlUrl = a.extensionsGallery?.controlUrl, this.unpkgResourceApi = a.extensionsGallery?.extensionUrlTemplate, this.extensionsEnabledWithApiProposalVersion = a.extensionsEnabledWithApiProposalVersion?.map(d => d.toLowerCase()) ?? [], this.commonHeadersPromise = u5(a, this.environmentService, this.configurationService, this.fileService, e, this.telemetryService), this.minMaxVersionExtensionIds = (a.extensionMaxVersions ? Object.keys(a.extensionMaxVersions) : []).map(d => d.toLowerCase());
  }
  setIsPylanceInstalled(e) {
    this.isPylanceInstalled = e;
  }
  hasMinMaxExtensionVersion(e) {
    const t = this.productService.extensionMaxVersions;
    return e.toLowerCase() === Wl ? !0 : t ? t[e.toLowerCase()] !== void 0 : !1;
  }
  getMaxExtensionVersion(e) {
    const t = this.productService.extensionMaxVersions;
    if (e.toLowerCase() === Wl && this.isPylanceInstalled) return e1;
    if (t) return t?.[e.toLowerCase()]?.maxVersion;
  }
  getInstallCooldownHours() {
    const e = this.configurationService.getValue(iS);
    return typeof e == "number" && isFinite(e) && e > 0 ? Math.floor(e) : 0;
  }
  hasPassedInstallCooldown(e) {
    return D5(e, this.getInstallCooldownHours());
  }
  minMaxExtensionVersionFilter(e) {
    const t = this.productService.extensionMaxVersions;
    if (!t) return !0;
    const i = Lt(e.publisher, e.name).toLowerCase();
    if (i === Wl && this.isPylanceInstalled) return Xg(e.version, e1);
    for (const r of this.minMaxVersionExtensionIds) if (r === i) {
      const s = t[r].maxVersion,
        n = s === void 0 ? !0 : Xg(e.version, s),
        o = t[r].minVersion,
        a = o === void 0 ? !0 : f5(e.version, o);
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
    const s = we.isCancellationToken(t) ? {} : t,
      n = we.isCancellationToken(t) ? t : i,
      o = s.preferResourceApi && (this.configurationService.getValue(eS) ?? !1) ? await this.getResourceApi(r) : void 0,
      a = o ? await this.getExtensionsUsingResourceApi(e, s, o, r, n) : await this.getExtensionsUsingQueryApi(e, s, r, n),
      c = a.map(h => h.identifier.uuid),
      l = [];
    for (const h of e) h.uuid && !c.includes(h.uuid) && l.push({
      ...h,
      uuid: void 0
    });
    if (l.length) {
      const h = await this.getExtensionsUsingQueryApi(l, s, r, n);
      a.push(...h);
    }
    return a;
  }
  async getResourceApi(e) {
    const t = ji(e, "ExtensionLatestVersionUriTemplate");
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
      const c = await this.doGetExtensionsUsingQueryApi(e.slice(a, a + o), t, i, s, r);
      n.push(...c);
    }
    return t.source && n.forEach((a, c) => s1(a, c, t.source)), n;
  }
  getExtensionQueryBatchSize(e, t = T5) {
    return this.shouldChunkExtensionQueries() ? t : e;
  }
  async doGetExtensionsUsingQueryApi(e, t, i, r, s) {
    const n = [],
      o = [],
      a = [],
      c = [];
    for (const d of e) d.uuid ? o.push(d.uuid) : n.push(d.id), d.version ? c.push({
      id: d.id,
      uuid: d.uuid,
      version: d.version
    }) : a.push({
      id: d.id,
      uuid: d.uuid,
      includePreRelease: !!d.preRelease
    });
    if (!o.length && !n.length) return [];
    let l = new nn().withPage(1, e.length);
    o.length && (l = l.withFilter("ExtensionId", ...o)), n.length && (l = l.withFilter("ExtensionName", ...n)), t.queryAllVersions && (l = l.withFlags(...l.flags, "IncludeVersions")), t.source && (l = l.withSource(t.source));
    const {
      extensions: h
    } = await this.queryGalleryExtensions(l, {
      targetPlatform: t.targetPlatform ?? $l,
      includePreRelease: a,
      versions: c,
      compatible: !!t.compatible,
      productVersion: t.productVersion ?? {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      },
      isQueryForReleaseVersionFromPreReleaseVersion: r
    }, i, s);
    return this.isCursorMarketplaceQueryApi(i) ? h : h.filter(d => e.some(f => j(f, d.identifier)) ? !0 : (this.logService.warn(`Ignoring extension '${d.identifier.id}' returned by the gallery because it was not requested.`), !1));
  }
  async getExtensionsUsingResourceApi(e, t, i, r, s) {
    const n = [],
      o = [],
      a = [];
    for (const c of e) gp.test(c.id) && (c.version ? o.push(c) : a.push(c));
    if (await Promise.allSettled(a.map(async c => {
      let l;
      try {
        try {
          l = await this.getLatestGalleryExtension(c, t, i.uri, r, s);
        } catch (h) {
          if (!i.fallback) throw h;
          this.logService.error(`Error while getting the latest version for the extension ${c.id} from ${i.uri}. Trying the fallback ${i.fallback}`, Z(h)), l = await this.getLatestGalleryExtension(c, t, i.fallback, r, s);
        }
        if (l === "NOT_FOUND") {
          c.uuid && o.push(c);
          return;
        }
        l && n.push(l);
      } catch (h) {
        this.logService.error(`Error while getting the latest version for the extension ${c.id}.`, Z(h)), o.push(c);
      }
    })), o.length) {
      const c = await this.getExtensionsUsingQueryApi(o, t, r, s);
      n.push(...c);
    }
    return n;
  }
  async getLatestGalleryExtension(e, t, i, r, s) {
    const [n, o] = e.id.split("."),
      a = P.parse(Rr(i, {
        publisher: n,
        name: o
      })),
      c = await this.getLatestRawGalleryExtension(e.id, a, s);
    if (!c) return "NOT_FOUND";
    const l = an(c),
      h = await this.getRawGalleryExtensionVersion(c, {
        targetPlatform: t.targetPlatform ?? $l,
        compatible: !!t.compatible,
        productVersion: t.productVersion ?? {
          version: this.productService.version,
          date: this.productService.date,
          vscodeVersion: this.productService.vscodeVersion
        },
        version: e.preRelease ? 1 : 0
      }, l);
    return h ? Yo(c, h, l, r) : null;
  }
  async getCompatibleExtension(e, t, i, r = {
    version: this.productService.version,
    date: this.productService.date,
    vscodeVersion: this.productService.vscodeVersion
  }) {
    return $r(e.allTargetPlatforms, i) ? null : (await this.isExtensionCompatible(e, t, i)) ? e : this.allowedExtensionsService.isAllowed({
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
    }, we.None))[0] ?? null;
  }
  async isExtensionCompatible(e, t, i, r = {
    version: this.productService.version,
    date: this.productService.date,
    vscodeVersion: this.productService.vscodeVersion
  }) {
    if (!this.minMaxExtensionVersionFilter(e) || this.allowedExtensionsService.isAllowed(e) !== !0 || !this.hasPassedInstallCooldown(e.lastUpdated) || !Gc(e.properties.targetPlatform, e.allTargetPlatforms, i) || !t && e.properties.isPreReleaseVersion) return !1;
    let s = e.properties.engine;
    if (!s) {
      const n = await this.getManifest(e, we.None);
      if (!n) throw new Error("Manifest was not found");
      s = n.engines.vscode;
    }
    return wo.includes(e.identifier.id.toLowerCase()) ? !0 : !(!tn(s, r.vscodeVersion, r.date) || !this.areApiProposalsCompatible(e.identifier, e.properties.enabledApiProposals));
  }
  areApiProposalsCompatible(e, t) {
    return !t || !this.extensionsEnabledWithApiProposalVersion.includes(e.id.toLowerCase()) ? !0 : Ul(t);
  }
  async isValidVersion(e, t, {
    targetPlatform: i,
    compatible: r,
    productVersion: s,
    version: n
  }, o, a) {
    if (Ce(n)) {
      if (t.version !== n) return !1;
    } else if ((n === 0 || n === 1) && on(t) !== (n === 1)) return !1;
    if (!this.hasPassedInstallCooldown(Date.parse(t.lastUpdated))) return !1;
    const c = Xo(t);
    if (!Gc(c, a, i)) return !1;
    if (r) {
      if (this.allowedExtensionsService.isAllowed({
        id: e,
        publisherDisplayName: o,
        version: t.version,
        prerelease: on(t),
        targetPlatform: c
      }) !== !0) return !1;
      try {
        const l = await this.getEngine(e, t);
        if (!tn(l, s.vscodeVersion, s.date)) return !1;
      } catch (l) {
        return this.logService.error(`Error while getting the engine for the version ${t.version}.`, Z(l)), !1;
      }
    }
    return !0;
  }
  async query(e, t) {
    const i = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!i) throw new Error("No extension gallery service configured.");
    let r = e.text || "";
    const s = e.pageSize ?? 50;
    let n = new nn().withPage(1, s);
    r ? (r = r.replace(/\bcategory:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (h, d, f) => (n = n.withFilter("Category", f || d), "")), r = r.replace(/\btag:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (h, d, f) => (n = n.withFilter("Tag", f || d), "")), r = r.replace(/\bfeatured(\s+|\b|$)/g, () => (n = n.withFilter("Featured"), "")), r = r.trim(), r && (r = r.length < 200 ? r : r.substring(0, 200), n = n.withFilter("SearchText", r)), i.capabilities.extensionQuery.sorting?.some(h => h.name === "NoneOrRelevance") && (n = n.withSortBy("NoneOrRelevance"))) : i.capabilities.extensionQuery.sorting?.some(h => h.name === "InstallCount") && (n = n.withSortBy("InstallCount")), e.sortBy && i.capabilities.extensionQuery.sorting?.some(h => h.name === e.sortBy) && (n = n.withSortBy(e.sortBy)), typeof e.sortOrder == "number" && (n = n.withSortOrder(e.sortOrder)), e.source && (n = n.withSource(e.source));
    const o = async (h, d) => {
        const {
          extensions: f,
          total: p
        } = await this.queryGalleryExtensions(h, {
          targetPlatform: $l,
          compatible: !1,
          includePreRelease: !!e.includePreRelease,
          productVersion: e.productVersion ?? {
            version: this.productService.version,
            date: this.productService.date,
            vscodeVersion: this.productService.vscodeVersion
          }
        }, i, d);
        return f.forEach((m, v) => s1(m, (h.pageNumber - 1) * h.pageSize + v, e.source)), {
          extensions: f,
          total: p
        };
      },
      {
        extensions: a,
        total: c
      } = await o(n, t),
      l = async (h, d) => {
        if (d.isCancellationRequested) throw new We();
        const {
          extensions: f
        } = await o(n.withPage(h + 1), d);
        return f;
      };
    return {
      firstPage: a,
      total: c,
      pageSize: n.pageSize,
      getPage: l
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
    e.flags.includes("IncludeLatestVersionOnly") && e.flags.includes("IncludeVersions") && (e = e.withFlags(...e.flags.filter(d => d !== "IncludeVersions"))), !e.flags.includes("IncludeLatestVersionOnly") && !e.flags.includes("IncludeVersions") && (e = e.withFlags(...e.flags, "IncludeLatestVersionOnly")), (t.versions?.length || t.isQueryForReleaseVersionFromPreReleaseVersion) && (e = e.withFlags(...e.flags.filter(d => d !== "IncludeLatestVersionOnly"), "IncludeVersions")), e = e.withFlags(...e.flags, "IncludeAssetUri", "IncludeCategoryAndTags", "IncludeFiles", "IncludeStatistics", "IncludeVersionProperties");
    const {
      galleryExtensions: n,
      total: o,
      context: a
    } = await this.queryRawGalleryExtensions(e, i, r);
    if (!e.flags.includes("IncludeLatestVersionOnly")) {
      const d = [];
      for (const f of n) {
        const p = an(f),
          m = {
            id: Lt(f.publisher.publisherName, f.extensionName),
            uuid: f.extensionId
          },
          v = zt(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(S => j(S, m))?.includePreRelease,
          w = await this.getRawGalleryExtensionVersion(f, {
            compatible: t.compatible,
            targetPlatform: t.targetPlatform,
            productVersion: t.productVersion,
            version: t.versions?.find(S => j(S, m))?.version ?? (v ? 2 : 0)
          }, p);
        w && d.push(Yo(f, w, p, i, a));
      }
      return {
        extensions: d,
        total: o
      };
    }
    const l = [],
      h = new Map();
    for (let d = 0; d < n.length; d++) {
      const f = n[d],
        p = {
          id: Lt(f.publisher.publisherName, f.extensionName),
          uuid: f.extensionId
        },
        m = zt(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(x => j(x, p))?.includePreRelease,
        v = an(f);
      if (t.compatible && ($r(v, t.targetPlatform) || this.allowedExtensionsService.isAllowed({
        id: p.id,
        publisherDisplayName: f.publisher.displayName
      }) !== !0)) continue;
      const w = await this.getRawGalleryExtensionVersion(f, {
          compatible: t.compatible,
          targetPlatform: t.targetPlatform,
          productVersion: t.productVersion,
          version: t.versions?.find(x => j(x, p))?.version ?? (m ? 2 : 0)
        }, v),
        S = w ? Yo(f, w, v, i, a) : null;
      !S || S.properties.isPreReleaseVersion && (!m || !S.hasReleaseVersion) || !S.properties.isPreReleaseVersion && S.properties.targetPlatform !== t.targetPlatform && S.hasPreReleaseVersion ? h.set(f.extensionId, d) : l.push([d, S]);
    }
    if (h.size) {
      const d = [...h.keys()],
        f = this.getExtensionQueryBatchSize(d.length, t1);
      for (let p = 0; p < d.length; p += f) {
        const m = d.slice(p, p + f),
          v = new nn().withFlags(...s.filter(S => S !== "IncludeLatestVersionOnly"), "IncludeVersions").withPage(1, m.length).withFilter("ExtensionId", ...m),
          {
            extensions: w
          } = await this.queryGalleryExtensions(v, t, i, r);
        for (const S of w) {
          const x = h.get(S.identifier.uuid);
          l.push([x, S]);
        }
      }
    }
    return {
      extensions: l.sort((d, f) => d[0] - f[0]).map(([, d]) => d),
      total: o
    };
  }
  async queryGalleryExtensionsUsingIncludeLatestPrereleaseAndStableVersionFlag(e, t, i, r) {
    t.versions?.length ? e = e.withFlags(...e.flags.filter(l => l !== "IncludeLatestVersionOnly" && l !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions") : e.flags.includes("IncludeVersions") || (e = (zt(t.includePreRelease) ? t.includePreRelease : t.includePreRelease.every(({
      includePreRelease: h
    }) => h)) ? e.withFlags(...e.flags.filter(h => h !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeLatestVersionOnly") : e.withFlags(...e.flags.filter(h => h !== "IncludeLatestVersionOnly"), "IncludeLatestPrereleaseAndStableVersionOnly")), e.flags.includes("IncludeVersions") && (e.flags.includes("IncludeLatestVersionOnly") || e.flags.includes("IncludeLatestPrereleaseAndStableVersionOnly")) && (e = e.withFlags(...e.flags.filter(l => l !== "IncludeLatestVersionOnly" && l !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions")), e = e.withFlags(...e.flags, "IncludeAssetUri", "IncludeCategoryAndTags", "IncludeFiles", "IncludeStatistics", "IncludeVersionProperties");
    const {
        galleryExtensions: s,
        total: n,
        context: o
      } = await this.queryRawGalleryExtensions(e, i, r),
      a = [],
      c = new Map();
    for (let l = 0; l < s.length; l++) {
      const h = s[l],
        d = {
          id: Lt(h.publisher.publisherName, h.extensionName),
          uuid: h.extensionId
        },
        f = zt(t.includePreRelease) ? t.includePreRelease : !!t.includePreRelease.find(w => j(w, d))?.includePreRelease,
        p = an(h);
      if (t.compatible && ($r(p, t.targetPlatform) || this.allowedExtensionsService.isAllowed({
        id: d.id,
        publisherDisplayName: h.publisher.displayName
      }) !== !0)) continue;
      const m = await this.getRawGalleryExtensionVersion(h, {
          compatible: t.compatible,
          targetPlatform: t.targetPlatform,
          productVersion: t.productVersion,
          version: t.versions?.find(w => j(w, d))?.version ?? (f ? 2 : 0)
        }, p),
        v = m ? Yo(h, m, p, i, o) : null;
      !v || v.properties.isPreReleaseVersion && (!f || !v.hasReleaseVersion) || !v.properties.isPreReleaseVersion && v.properties.targetPlatform !== t.targetPlatform && v.hasPreReleaseVersion ? c.set(h.extensionId, l) : a.push([l, v]);
    }
    if (c.size) {
      const l = [...c.keys()],
        h = this.getExtensionQueryBatchSize(l.length, t1);
      for (let d = 0; d < l.length; d += h) {
        const f = l.slice(d, d + h),
          p = new nn().withFlags(...e.flags.filter(v => v !== "IncludeLatestVersionOnly" && v !== "IncludeLatestPrereleaseAndStableVersionOnly"), "IncludeVersions").withPage(1, f.length).withFilter("ExtensionId", ...f),
          {
            extensions: m
          } = await this.queryGalleryExtensionsWithAllVersionsAsFallback(p, t, i, r);
        for (const v of m) {
          const w = c.get(v.identifier.uuid);
          a.push([w, v]);
        }
      }
    }
    return {
      extensions: a.sort((l, h) => l[0] - h[0]).map(([, l]) => l),
      total: n
    };
  }
  async getRawGalleryExtensionVersion(e, t, i) {
    const r = {
        id: Lt(e.publisher.publisherName, e.extensionName),
        uuid: e.extensionId
      },
      s = r1(e.versions, t.targetPlatform);
    if (t.compatible && $r(i, t.targetPlatform)) return null;
    const n = Ce(t.version) ? t.version : void 0;
    for (let a = 0; a < s.length; a++) {
      const c = s[a];
      if (await this.isValidVersion(r.id, c, t, e.publisher.displayName, i)) {
        if (t.compatible && !this.areApiProposalsCompatible(r, Gl(c))) continue;
        return c;
      }
      if (n && c.version === n) return null;
    }
    if (n || t.compatible) return null;
    const o = e.versions[0];
    return o && !this.hasPassedInstallCooldown(Date.parse(o.lastUpdated)) ? null : o;
  }
  isCursorMarketplaceUrlForAuthHeaders(e) {
    return e.startsWith(E5) ? !0 : this.environmentService.isBuilt ? !1 : e.startsWith(b5) ? (this.logService.info("isCursorMarketplaceUrlForAuthHeaders: permitting localhost authentication for dev build", e), !0) : !1;
  }
  isCursorMarketplaceQueryApi(e) {
    const t = ji(e, "ExtensionQueryService");
    return !!t && this.isCursorMarketplaceUrlForAuthHeaders(t);
  }
  async queryRawGalleryExtensions(e, t, i) {
    const r = ji(t, "ExtensionQueryService");
    if (!r) throw new Error("No extension gallery query service configured.");
    e = e.withFlags(...e.flags, "ExcludeNonValidated").withFilter("Target", "Microsoft.VisualStudio.Code");
    const s = t.capabilities.extensionQuery.flags?.find(d => d.name === "Unpublished");
    s && (e = e.withFilter("ExcludeWithFlags", String(s.value)));
    const n = {
      filters: [{
        criteria: e.criteria.reduce((d, f) => {
          const p = t.capabilities.extensionQuery.filtering?.find(m => m.name === f.filterType);
          return p && d.push({
            filterType: p.value,
            value: f.value
          }), d;
        }, []),
        pageNumber: e.pageNumber,
        pageSize: e.pageSize,
        sortBy: t.capabilities.extensionQuery.sorting?.find(d => d.name === e.sortBy)?.value,
        sortOrder: e.sortOrder
      }],
      assetTypes: e.assetTypes,
      flags: e.flags.reduce((d, f) => {
        const p = t.capabilities.extensionQuery.flags?.find(m => m.name === f);
        return p && (d |= p.value), d;
      }, 0)
    };
    if (!this.isCursorMarketplaceUrlForAuthHeaders(r)) {
      const d = m => t.capabilities.extensionQuery.filtering?.find(v => v.value === m)?.name,
        f = m => {
          const v = d(m.filterType);
          return v === "ExtensionName" || v === "ExtensionId";
        };
      let p = !1;
      if (n.filters.forEach(m => {
        const v = m.criteria.some(f);
        m.criteria = m.criteria.filter(w => {
          const S = w.value;
          if (!S) return !0;
          const x = d(w.filterType);
          return !(x === "ExtensionName" && S.toLowerCase().startsWith("anysphere.") || x === "ExtensionId" && (P5.includes(S.toLowerCase()) || S.toLowerCase().startsWith(R5)));
        }), v && !m.criteria.some(f) && (p = !0);
      }), p) return this.logService.info("Skipping extension gallery query: every requested extension is only available from the Cursor marketplace."), {
        galleryExtensions: [],
        total: 0
      };
    }
    const o = JSON.stringify(n),
      c = {
        ...(await this.commonHeadersPromise),
        "Content-Type": "application/json",
        Accept: "application/json;api-version=3.0-preview.1",
        "Accept-Encoding": "gzip",
        "Content-Length": String(o.length)
      };
    if (this.isCursorMarketplaceUrlForAuthHeaders(r)) {
      const d = await this.bearerTokenProvider();
      d && (c.Authorization = `Bearer ${d}`), c["x-cursor-client-version"] = this.productService.version;
    }
    let l,
      h = 0;
    try {
      if (l = await this.requestService.request({
        type: "POST",
        url: r,
        data: o,
        headers: c
      }, i), l.res.statusCode && l.res.statusCode >= 400 && l.res.statusCode < 500) return {
        galleryExtensions: [],
        total: h
      };
      const d = await Co(l, {
        source: "http",
        requestType: e.flags.includes("IncludeLatestVersionOnly") ? "gallery-query-latest" : "gallery-query-all-versions",
        url: r
      });
      if (d) {
        const f = d.results[0];
        let p = f.extensions;
        const m = f.resultMetadata && f.resultMetadata.filter(w => w.metadataType === "ResultCount")[0];
        h = m && m.metadataItems.filter(w => w.name === "TotalCount")[0].count || 0;
        const v = new Map();
        return p.forEach((w, S) => {
          let x = w.versions;
          this.hasMinMaxExtensionVersion(Lt(w.publisher.publisherName, w.extensionName)) && x.find(W => this.minMaxExtensionVersionFilter({
            name: w.extensionName,
            publisher: w.publisher.publisherName,
            version: W.version
          })) !== void 0 && (x = x.filter(W => this.minMaxExtensionVersionFilter({
            name: w.extensionName,
            publisher: w.publisher.publisherName,
            version: W.version
          })), x.length > 0 && (p[S] = {
            ...w,
            versions: x
          }));
          const k = x.filter(W => {
            const R = Bl(W);
            if (R === "") return !0;
            let O = v.get(R);
            return O === void 0 && (O = tn(R, this.productService.vscodeVersion, this.productService.date), v.set(R, O)), O;
          });
          k.length < x.length && (x = k, x.length > 0 && (p[S] = {
            ...w,
            versions: x
          }));
        }), {
          galleryExtensions: p,
          total: h,
          context: l.res.headers.activityid ? {
            [sn]: l.res.headers.activityid
          } : {}
        };
      }
      return {
        galleryExtensions: [],
        total: h
      };
    } catch (d) {
      if (ii(d)) throw d;
      {
        const f = Z(d),
          p = a5(d) ? "Offline" : f.startsWith("XHR timeout") ? "Timeout" : "Failed";
        throw new yo(f, p);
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
    return await Co(n);
  }
  async reportStatistic(e, t, i, r) {
    const s = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!s) return;
    let n;
    if (oi) {
      const l = ji(s, "WebExtensionStatisticsUriTemplate");
      if (!l) return;
      n = Rr(l, {
        publisher: e,
        name: t,
        version: i,
        statTypeValue: r === "install" ? "1" : "3"
      });
    } else {
      const l = ji(s, "ExtensionStatisticsUriTemplate");
      if (!l) return;
      n = Rr(l, {
        publisher: e,
        name: t,
        version: i,
        statTypeName: r
      });
    }
    if (!this.isCursorMarketplaceUrlForAuthHeaders(n)) return;
    const o = oi ? "api-version=6.1-preview.1" : "*/*;api-version=4.0-preview.1",
      c = {
        ...(await this.commonHeadersPromise),
        Accept: o
      };
    try {
      await this.requestService.request({
        type: "POST",
        url: n,
        headers: c
      }, we.None);
    } catch {}
  }
  async download(e, t, i) {
    this.logService.trace("ExtensionGalleryService#download", e.identifier.id);
    const r = i === 2 ? "install" : i === 3 ? "update" : "",
      s = r ? {
        uri: `${e.assets.download.uri}${P.parse(e.assets.download.uri).query ? "&" : "?"}${r}=true`,
        fallbackUri: `${e.assets.download.fallbackUri}${P.parse(e.assets.download.fallbackUri).query ? "&" : "?"}${r}=true`
      } : e.assets.download,
      n = e.queryContext?.[sn] ? {
        [sn]: e.queryContext[sn]
      } : void 0,
      o = await this.getAsset(e.identifier.id, s, nt.VSIX, e.version, n ? {
        headers: n
      } : void 0);
    try {
      await this.fileService.writeFile(t, o.stream);
    } catch (a) {
      try {
        await this.fileService.del(t);
      } catch (c) {
        this.logService.warn(`Error while deleting the file ${t.toString()}`, Z(c));
      }
      throw new yo(Z(a), "DownloadFailedWriting");
    }
  }
  async downloadSignatureArchive(e, t) {
    if (!e.assets.signature) throw new Error("No signature asset found");
    this.logService.trace("ExtensionGalleryService#downloadSignatureArchive", e.identifier.id);
    const i = await this.getAsset(e.identifier.id, e.assets.signature, nt.Signature, e.version);
    try {
      await this.fileService.writeFile(t, i.stream);
    } catch (r) {
      try {
        await this.fileService.del(t);
      } catch (s) {
        this.logService.warn(`Error while deleting the file ${t.toString()}`, Z(s));
      }
      throw new yo(Z(r), "DownloadFailedWriting");
    }
  }
  async getReadme(e, t) {
    if (e.assets.readme) {
      const i = await this.getAsset(e.identifier.id, e.assets.readme, nt.Details, e.version, {}, t);
      return (await Gr(i)) || "";
    }
    return "";
  }
  async getManifest(e, t) {
    if (e.assets.manifest) {
      const i = await this.getAsset(e.identifier.id, e.assets.manifest, nt.Manifest, e.version, {}, t),
        r = await Gr(i);
      return r ? JSON.parse(r) : null;
    }
    return null;
  }
  async getManifestFromRawExtensionVersion(e, t, i) {
    const r = Ci(t, nt.Manifest);
    if (!r) throw new Error("Manifest was not found");
    const s = {
        "Accept-Encoding": "gzip"
      },
      n = await this.getAsset(e, r, nt.Manifest, t.version, {
        headers: s
      });
    return await Co(n);
  }
  async getCoreTranslation(e, t) {
    const i = e.assets.coreTranslations.filter(r => r[0] === t.toUpperCase())[0];
    if (i) {
      const r = await this.getAsset(e.identifier.id, i[1], i[0], e.version),
        s = await Gr(r);
      return s ? JSON.parse(s) : null;
    }
    return null;
  }
  async getChangelog(e, t) {
    if (e.assets.changelog) {
      const i = await this.getAsset(e.identifier.id, e.assets.changelog, nt.Changelog, e.version, {}, t);
      return (await Gr(i)) || "";
    }
    return "";
  }
  async getAllCompatibleVersions(e, t, i) {
    const r = await this.extensionGalleryManifestService.getExtensionGalleryManifest();
    if (!r) throw new Error("No extension gallery service configured.");
    let s = new nn().withFlags("IncludeVersions", "IncludeCategoryAndTags", "IncludeFiles", "IncludeVersionProperties").withPage(1, 1);
    e.uuid ? s = s.withFilter("ExtensionId", e.uuid) : s = s.withFilter("ExtensionName", e.id);
    const {
      galleryExtensions: n
    } = await this.queryRawGalleryExtensions(s, r, we.None);
    if (!n.length) return [];
    if (!this.isCursorMarketplaceQueryApi(r) && !j(e, {
      id: Lt(n[0].publisher.publisherName, n[0].extensionName),
      uuid: n[0].extensionId
    })) return [];
    const o = an(n[0]);
    if ($r(o, i)) return [];
    const a = [],
      c = {
        version: this.productService.version,
        date: this.productService.date,
        vscodeVersion: this.productService.vscodeVersion
      };
    await Promise.all(n[0].versions.map(async d => {
      try {
        (await this.isValidVersion(e.id, d, {
          compatible: !0,
          productVersion: c,
          targetPlatform: i,
          version: t ? 2 : 0
        }, n[0].publisher.displayName, o)) && this.areApiProposalsCompatible(e, Gl(d)) && a.push(d);
      } catch {}
    }));
    const l = [],
      h = new Set();
    for (const d of r1(a, i)) h.has(d.version) || (h.add(d.version), l.push({
      version: d.version,
      date: d.lastUpdated,
      isPreReleaseVersion: on(d)
    }));
    return l;
  }
  async getAsset(e, t, i, r, s = {}, n = we.None) {
    const o = await this.commonHeadersPromise,
      a = {
        type: "GET"
      },
      c = {
        ...o,
        ...(s.headers || {})
      };
    s = {
      ...s,
      ...a,
      headers: c
    };
    const l = t.uri,
      h = t.fallbackUri,
      d = {
        ...s,
        url: l,
        timeout: this.getRequestTimeout()
      };
    let f;
    try {
      if (f = await this.requestService.request(d, n), f.res.statusCode === 200) return f;
      const p = await Gr(f);
      throw new Error(`Expected 200, got back ${f.res.statusCode} instead.

${p}`);
    } catch (p) {
      if (ii(p) && n.isCancellationRequested) throw p;
      const m = {
        ...s,
        url: h,
        timeout: this.getRequestTimeout()
      };
      return this.requestService.request(m, n);
    }
  }
  getRequestTimeout() {
    const e = this.configurationService.getValue(tS);
    return Gn(e) && e >= 0 ? e : 6e4;
  }
  async getEngine(e, t) {
    let i = Bl(t);
    if (!i) {
      const r = await this.getManifestFromRawExtensionVersion(e, t, we.None);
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
      }, we.None), new Promise((a, c) => {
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
    const t = await Co(e),
      i = [],
      r = {},
      s = [],
      n = [];
    if (t) {
      for (const o of t.malicious) gp.test(o) ? i.push({
        id: o
      }) : i.push(o);
      if (t.migrateToPreRelease) for (const [o, a] of Object.entries(t.migrateToPreRelease)) (!a.engine || tn(a.engine, this.productService.vscodeVersion, this.productService.date)) && (r[o.toLowerCase()] = {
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
      if (t.deprecated) for (const [o, a] of Object.entries(t.deprecated)) a && (r[o.toLowerCase()] = zt(a) ? {} : a);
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
Jo = C([E(2, Br), E(3, se), E(4, Yt), E(5, Vt), E(6, ze), E(7, be), E(8, ut), E(9, hr), E(10, rn)], Jo);
var ql = class extends Jo {
  constructor(e, t, i, r, s, n, o, a, c, l) {
    super(e, void 0, t, i, r, s, n, o, a, c, l);
  }
};
ql = C([E(0, di), E(1, Br), E(2, se), E(3, Yt), E(4, Vt), E(5, ze), E(6, be), E(7, ut), E(8, hr), E(9, rn)], ql);
var n1 = class extends Jo {
  constructor(e, t, i, r, s, n, o, a, c) {
    super(void 0, void 0, e, t, i, r, s, n, o, a, c);
  }
};
n1 = C([E(0, Br), E(1, se), E(2, Yt), E(3, Vt), E(4, ze), E(5, be), E(6, ut), E(7, hr), E(8, rn)], n1), g();