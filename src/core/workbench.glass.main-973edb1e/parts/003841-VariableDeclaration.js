var S8x = gl("localConversationSearchProvider"),
  Khu = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      if (super(), this.conversationSearchService = t, this.metricsService = n, this.agentRepositoryService = i, this.environmentService = s, this.cachedCloudIndexCoordinator = o, this.logService = a, this.id = _8x, this.headerSubscriptions = this._register(new ua()), this.knownLocalConversationIds = new Set(), this.notificationFailureGeneration = 0, this.recoveredNotificationGeneration = 0, this.activated = !1, this.gateEnabled = !1, this.diagnosticsLeaseCount = 0, !this.environmentService.isGlass) return;
      const l = e.getFeatureGateProperty("local_agent_transcript_search_in_glass"),
        c = u => {
          this.gateEnabled = u, !(!u || this.activated || this._store.isDisposed) && (this.activated = !0, this._register(t.registerProvider(this)), r.when(3).then(() => {
            if (this._store.isDisposed) return;
            this.syncRepositoryHeaders(this.agentRepositoryService.agents.value, !1);
            const d = this.agentRepositoryService.agents.onChange(h => this.syncRepositoryHeaders(h, !0));
            if (this._store.isDisposed) {
              d.dispose();
              return;
            }
            this._register(d);
          }));
        };
      c(l.nonReactive()), this._register(l.event(c));
    }
    acquireDiagnostics() {
      this.diagnosticsLeaseCount++, this.diagnosticsLeaseCount === 1 && this.activeConnection !== void 0 && this.setUtilityDiagnosticsEnabled(!0);
      let t = !1;
      return On(() => {
        t || (t = !0, this.diagnosticsLeaseCount = Math.max(0, this.diagnosticsLeaseCount - 1), this.diagnosticsLeaseCount === 0 && this.setUtilityDiagnosticsEnabled(!1));
      });
    }
    getAvailability() {
      return !this.environmentService.isGlass || !this.gateEnabled || !this.activated ? {
        available: !1,
        reason: "disabled"
      } : {
        available: !0
      };
    }
    async search(t, e, n) {
      if (n.isCancellationRequested) return {
        status: "cancelled"
      };
      if (!this.gateEnabled) return {
        status: "complete"
      };
      const i = Date.now();
      let r;
      try {
        const s = this.cachedCloudIndexCoordinator.getCurrentScope();
        r = await this.ensureConnection();
        const o = await r.channel.call("search", [{
          text: t.text,
          limit: t.limit,
          includeArchived: t.includeArchived,
          deadlineAt: t.deadlineAt,
          ...(s === void 0 ? {} : {
            cloudCacheScope: s
          })
        }], n);
        if (this.recordSearchOutcome(i, o.status, o.indexStatus), !this.gateEnabled) return {
          status: "complete"
        };
        const l = s !== void 0 && this.cachedCloudIndexCoordinator.getCurrentScope() === s ? o.results : o.results.filter(c => c.source !== "cloud-cache");
        return e.report({
          kind: "status",
          status: o.indexStatus
        }), e.report({
          kind: "results",
          results: l.map(c => ({
            ...c,
            providerId: this.id
          }))
        }), {
          status: o.status
        };
      } catch (s) {
        return n.isCancellationRequested || Ra(s) ? (this.recordSearchOutcome(i, "cancelled", "unknown"), {
          status: "cancelled"
        }) : (this.recordSearchOutcome(i, "failed", "unknown"), this.invalidateConnection(r), this.logService.warn("[LocalConversationSearchProvider] search unavailable", {
          errorType: Vhu(s)
        }), {
          status: "failed"
        });
      }
    }
    recordSearchOutcome(t, e, n) {
      const i = {
        status: e,
        index_status: n
      };
      this.metricsService.distribution({
        stat: "glass.conversation_search.search_ms",
        value: Math.max(0, Date.now() - t),
        tags: i
      }), e === "failed" && this.metricsService.increment({
        stat: "glass.conversation_search.search_failed",
        tags: i
      });
    }
    async getDiagnostics() {
      let t;
      try {
        return t = await this.ensureConnection(), await t.channel.call("getDiagnostics");
      } catch (e) {
        throw this.invalidateConnection(t), this.logService.warn("[LocalConversationSearchProvider] diagnostics unavailable", e), e;
      }
    }
    conversationsChanged(t) {
      this.notifyProcess("markDirty", t);
    }
    conversationsDeleted(t) {
      this.notifyProcess("delete", t);
    }
    dispose() {
      this.activeConnection?.store.dispose(), this.activeConnection = void 0, this.connectingPromise = void 0, super.dispose();
    }
    syncRepositoryHeaders(t, e) {
      const n = new Set(t.filter(s => s.source === "local").map(s => s.id)),
        i = Array.from(this.knownLocalConversationIds).filter(s => !n.has(s));
      i.length > 0 && this.conversationsDeleted(i);
      for (const s of this.knownLocalConversationIds) n.has(s) || (this.knownLocalConversationIds.delete(s), this.headerSubscriptions.deleteAndDispose(s));
      const r = [];
      for (const s of t) {
        if (s.source !== "local" || this.knownLocalConversationIds.has(s.id)) continue;
        this.knownLocalConversationIds.add(s.id), e && r.push(s.id);
        const o = () => this.conversationsChanged([s.id]);
        this.headerSubscriptions.set(s.id, bS(s.name.onChange(o), s.lastUpdatedAt.onChange(o), s.isArchived.onChange(o)));
      }
      r.length > 0 && this.conversationsChanged(r);
    }
    async setUtilityDiagnosticsEnabled(t) {
      let e;
      try {
        e = await this.ensureConnection(), await e.channel.call("setDiagnosticsEnabled", [t]);
      } catch (n) {
        this.invalidateConnection(e), this.logService.warn("[LocalConversationSearchProvider] failed to set diagnostics mode", n);
      }
    }
    notifyProcess(t, e) {
      for (let n = 0; n < e.length; n += Kiy) {
        const i = e.slice(n, n + Kiy),
          r = t === "markDirty" && this.diagnosticsLeaseCount > 0 ? [i, Date.now()] : [i];
        this.sendNotification(t, r);
      }
    }
    async sendNotification(t, e) {
      let n;
      try {
        n = await this.ensureConnection(), await n.channel.call(t, e);
      } catch (i) {
        this.recoverFailedNotification(t, n, i);
      }
    }
    recoverFailedNotification(t, e, n) {
      this._store.isDisposed || (this.logService.warn(`[LocalConversationSearchProvider] ${t} notification failed`, {
        errorType: Vhu(n)
      }), this.notificationFailureGeneration++, this.invalidateConnection(e), this.scheduleNotificationRecovery());
    }
    scheduleNotificationRecovery() {
      if (this._store.isDisposed || this.notificationRecoveryPromise !== void 0) return;
      const t = this.notificationFailureGeneration;
      this.notificationRecoveryPromise = (async () => {
        const e = await this.ensureConnection();
        if (!(this.recoveredNotificationGeneration >= t)) try {
          await e.channel.call("reconcile"), this.recoveredNotificationGeneration = t;
        } catch (n) {
          throw this.invalidateConnection(e), n;
        }
      })().catch(e => this.logService.warn("[LocalConversationSearchProvider] notification recovery failed", {
        errorType: Vhu(e)
      })).finally(() => {
        this.notificationRecoveryPromise = void 0, !this._store.isDisposed && this.recoveredNotificationGeneration < this.notificationFailureGeneration && t < this.notificationFailureGeneration && this.scheduleNotificationRecovery();
      });
    }
    invalidateConnection(t) {
      t === void 0 || this.activeConnection !== t || (this.activeConnection = void 0, this.connectingPromise = void 0, t.store.dispose());
    }
    ensureConnection() {
      return this._store.isDisposed ? Promise.reject(new Mc()) : this.activeConnection !== void 0 ? Promise.resolve(this.activeConnection) : (this.connectingPromise === void 0 && (this.connectingPromise = this.connect().catch(t => {
        throw this.connectingPromise = void 0, t;
      })), this.connectingPromise);
    }
    async connect() {
      const t = await qQe(zKt.request, zKt.response);
      if (this._store.isDisposed) throw t.close(), new Mc();
      const e = new Pt(),
        i = e.add(new Ion(t, `conversation-search-window:${this.environmentService.window.id}`)).getChannel(Svl.search),
        r = {
          channel: i,
          store: e
        },
        s = () => {
          this.activeConnection === r && (this.activeConnection = void 0, this.connectingPromise = void 0), e.dispose();
        };
      t.addEventListener("close", s), e.add(On(() => t.removeEventListener("close", s)));
      try {
        const o = i.call("ping");
        if ((await Xd(o, b8x)) !== "pong") throw o.catch(() => {}), new Error("Conversation search process handshake timed out");
        if (this.recoveredNotificationGeneration < this.notificationFailureGeneration) {
          const l = this.notificationFailureGeneration;
          await i.call("reconcile"), this.recoveredNotificationGeneration = l;
        }
        return await i.call("setDiagnosticsEnabled", [this.diagnosticsLeaseCount > 0]), this.activateConnection(r);
      } catch (o) {
        throw e.dispose(), o;
      }
    }
    activateConnection(t) {
      return t.store.add(t.channel.listen("indexUpdated")(() => {
        this.conversationSearchService.notifyIndexChanged();
      })), this.activeConnection = t, this.ensureIndexStatsReporting(), this.conversationSearchService.notifyIndexChanged(), t;
    }
    ensureIndexStatsReporting() {
      if (this.indexStatsTimer !== void 0 || this._store.isDisposed) return;
      this.reportIndexStats();
      const t = Ut.setInterval(() => void this.reportIndexStats(), y8x);
      this.indexStatsTimer = t, this._register(On(() => Ut.clearInterval(t)));
    }
    async reportIndexStats() {
      try {
        const t = await this.ensureConnection(),
          e = await t.channel.call("getRecoveryStats");
        for (const [i, r] of [["glass.conversation_search.index.corruption_rebuild_count", e.corruptionRebuildCount], ["glass.conversation_search.index.corruption_recovery_success_count", e.successfulCorruptionRecoveryCount], ["glass.conversation_search.index.source_corruption_count", e.recoveryFailureCountByPhase.source_database]]) this.metricsService.gauge({
          stat: i,
          value: r
        });
        for (const [i, r] of Object.entries(e.recoveryFailureCountByPhase)) this.metricsService.gauge({
          stat: "glass.conversation_search.index.corruption_recovery_failure_count",
          value: r,
          tags: {
            phase: i
          }
        });
        const n = await t.channel.call("getIndexStats");
        for (const [i, r] of [["glass.conversation_search.index.page_count", n.databasePageCount], ["glass.conversation_search.index.freelist_page_count", n.freelistPageCount], ["glass.conversation_search.index.full_prune_count", n.databaseFullPruneCount], ["glass.conversation_search.index.effective_conversation_cap", n.effectiveConversationCap], ["glass.conversation_search.index.dirty_flush_count", n.dirtyFlushCount], ["glass.conversation_search.index.unhydrated_cloud_cache_count", n.unhydratedCloudCacheConversationCount]]) this.metricsService.gauge({
          stat: i,
          value: r
        });
        this.metricsService.gauge({
          stat: "glass.conversation_search.index.conversation_count",
          value: n.localConversationCount,
          tags: {
            source: "local"
          }
        }), this.metricsService.gauge({
          stat: "glass.conversation_search.index.conversation_count",
          value: n.cloudCacheConversationCount,
          tags: {
            source: "cloud_cache"
          }
        }), n.lastReconcileDurationMs !== void 0 && this.metricsService.distribution({
          stat: "glass.conversation_search.index.reconcile_duration_ms",
          value: n.lastReconcileDurationMs
        });
      } catch (t) {
        this.logService.warn("[LocalConversationSearchProvider] index stats unavailable", t);
      }
    }
  };
Khu = Ae([F(0, Ilt), F(1, Pr), F(2, Mh), F(3, oa), F(4, Cp), F(5, wb), F(6, Viy), F(7, Ni)], Khu), Cn(S8x, Khu, 0, 1), E(), Ri(), hb(), Gs(), mMe(), r7(), By(), sb(), Lt(), gu(), y_(), gYt(), $o(), bd(), _d(), au(), Un();
var k8x = "workbench.view.extensions",
  Yhu = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      this.jsonEditingService = t, this.environmentService = e, this.notificationService = n, this.languagePackService = i, this.paneCompositePartService = r, this.extensionManagementService = s, this.progressService = o, this.textFileService = a, this.editorService = l, this.dialogService = c, this.hostService = u, this.productService = d;
    }
    async validateLocaleFile() {
      try {
        const t = await this.textFileService.read(this.environmentService.argvResource, {
          encoding: "utf8"
        });
        sIt(t.value);
      } catch {
        return this.notificationService.notify({
          severity: ii.Error,
          message: D(12920, null),
          actions: {
            primary: [Cf({
              id: "openArgv",
              label: D(12921, null),
              run: () => this.editorService.openEditor({
                resource: this.environmentService.argvResource
              })
            })]
          }
        }), !1;
      }
      return !0;
    }
    async writeLocaleValue(t) {
      return (await this.validateLocaleFile()) ? (await this.jsonEditingService.write(this.environmentService.argvResource, [{
        path: ["locale"],
        value: t
      }], !0), !0) : !1;
    }
    async setLocale(t, e = !1) {
      const n = t.id;
      if (n === Eke.value() || !n && Eke.isDefaultVariant()) return;
      const i = await this.languagePackService.getInstalledLanguages();
      try {
        if (!i.some(r => r.id === t.id)) {
          if (t.galleryExtension?.publisher.toLowerCase() !== "ms-ceintl") {
            ((await this.paneCompositePartService.openPaneComposite(k8x, 0))?.getViewPaneContainer()).search(`@id:${t.extensionId}`);
            return;
          }
          await this.progressService.withProgress({
            location: 15,
            title: D(12922, null, t.label)
          }, r => this.extensionManagementService.installFromGallery(t.galleryExtension, {
            isMachineScoped: !1
          }));
        }
        if (!e && !(await this.showRestartDialog(t.label))) return;
        await this.writeLocaleValue(n), await this.hostService.restart();
      } catch (r) {
        this.notificationService.error(r);
      }
    }
    async clearLocalePreference() {
      try {
        await this.writeLocaleValue(void 0), Eke.isDefaultVariant() || (await this.showRestartDialog("English"));
      } catch (t) {
        this.notificationService.error(t);
      }
    }
    async showRestartDialog(t) {
      const {
        confirmed: e
      } = await this.dialogService.confirm({
        message: D(12923, null, this.productService.nameLong, t),
        detail: D(12924, null, t, this.productService.nameLong),
        primaryButton: D(12925, null)
      });
      return e;
    }
  };
Yhu = Ae([F(0, aTe), F(1, oy), F(2, $r), F(3, izi), F(4, jO), F(5, hL), F(6, HS), F(7, lv), F(8, mr), F(9, ud), F(10, Ec), F(11, _c)], Yhu);
var Xhu = class {
  constructor(t) {
    this.languagePackService = t;
  }
  async getExtensionIdProvidingCurrentLocale() {
    const t = Eke.value();
    return t === Vet ? void 0 : (await this.languagePackService.getInstalledLanguages()).find(i => i.id === t)?.extensionId;
  }
};
Xhu = Ae([F(0, izi)], Xhu), Cn(FVi, Yhu, 1), Cn(CTb, Xhu, 1), E(), Sn(), hb(), Nfc(), N8i(), fs(), Un(), kt(), Xi(), au(), zp(), s2(), Rw();
var Qhu = class extends sr_ {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(st.file(s.builtinExtensionsPath), st.file(s.extensionsPath), s.userHome, t.currentProfile, e, n, i, r, s, o, a, l);
  }
};
Qhu = Ae([F(0, O0), F(1, dP), F(2, GFn), F(3, Vr), F(4, Ni), F(5, Mke), F(6, _c), F(7, rh), F(8, _n)], Qhu), Cn(Etn, Qhu, 1), E(), fo(), qt(), Lt(), ur(), _d(), hb(), qxt(), E(), qt(), Ve(), au();
function Yiy(t) {
  if (!t?.serviceUrl) return null;
  const e = [{
    id: `${t.serviceUrl}/extensionquery`,
    type: "ExtensionQueryService"
  }, {
    id: `${t.serviceUrl}/vscode/{publisher}/{name}/latest`,
    type: "ExtensionLatestVersionUriTemplate"
  }, {
    id: `${t.serviceUrl}/publishers/{publisher}/extensions/{name}/{version}/stats?statType={statTypeName}`,
    type: "ExtensionStatisticsUriTemplate"
  }, {
    id: `${t.serviceUrl}/itemName/{publisher}.{name}/version/{version}/statType/{statTypeValue}/vscodewebextension`,
    type: "WebExtensionStatisticsUriTemplate"
  }];
  return t.publisherUrl && e.push({
    id: `${t.publisherUrl}/{publisher}`,
    type: "PublisherViewUriTemplate"
  }), t.itemUrl && (e.push({
    id: `${t.itemUrl}/?itemName={publisher}.{name}`,
    type: "ExtensionDetailsViewUriTemplate"
  }), e.push({
    id: `${t.itemUrl}/?itemName={publisher}.{name}&ssr=false#review-details`,
    type: "ExtensionRatingViewUriTemplate"
  })), t.resourceUrlTemplate && e.push({
    id: t.resourceUrlTemplate,
    type: "ExtensionResourceUriTemplate"
  }), {
    version: "",
    resources: e,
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
var Zhu = class extends at {
  constructor(t) {
    super(), this.productService = t, this.onDidChangeExtensionGalleryManifest = sn.None;
  }
  isEnabled() {
    return !!this.productService.extensionsGallery?.serviceUrl;
  }
  async getExtensionGalleryManifest() {
    return Yiy(this.productService.extensionsGallery);
  }
};
Zhu = Ae([F(0, _c)], Zhu), fs(), Un(), Xi(), au(), er(), zv(), bd(), If();
var Jhu = class extends Zhu {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(t), this.configurationService = a, this.requestService = l, this.defaultAccountService = c, this.dialogService = u, this.hostService = d, this.logService = h, this.extensionGalleryManifest = null, this._onDidChangeExtensionGalleryManifest = this._register(new Ze()), this.onDidChangeExtensionGalleryManifest = this._onDidChangeExtensionGalleryManifest.event, this.commonHeadersPromise = XCb(t, e, a, n, r, i);
    const p = [o.getChannel("extensionGalleryManifest")],
      f = s.getConnection();
    f && p.push(f.getChannel("extensionGalleryManifest")), this.getExtensionGalleryManifest().then(g => {
      p.forEach(_ => _.call("setExtensionGalleryManifest", [g])), this._register(this.onDidChangeExtensionGalleryManifest(_ => p.forEach(b => b.call("setExtensionGalleryManifest", [_]))));
    });
  }
  async getExtensionGalleryManifest() {
    return this.extensionGalleryManifestPromise || (this.extensionGalleryManifestPromise = this.doGetExtensionGalleryManifest()), await this.extensionGalleryManifestPromise, this.extensionGalleryManifest ? this.extensionGalleryManifest[1] : null;
  }
  async doGetExtensionGalleryManifest() {
    const t = this.productService.extensionsGallery?.serviceUrl;
    if (!t) {
      this.extensionGalleryManifest = null;
      return;
    }
    const e = this.configurationService.getValue(NDn);
    if (e && (this.extensionGalleryManifest = [e, await this.getExtensionGalleryManifestFromServiceUrl(e)]), !this.extensionGalleryManifest) {
      const n = await super.getExtensionGalleryManifest();
      n && (this.extensionGalleryManifest = [t, n]);
    }
    this._register(this.defaultAccountService.onDidChangeDefaultAccount(n => {
      if (!e) return;
      const i = this.checkAccess(n);
      i && this.extensionGalleryManifest?.[0] === e || !i && this.extensionGalleryManifest?.[0] === t || (this.extensionGalleryManifest = null, this._onDidChangeExtensionGalleryManifest.fire(null), this.requestRestart());
    })), this._register(this.configurationService.onDidChangeConfiguration(n => {
      if (!n.affectsConfiguration(NDn)) return;
      const i = this.configurationService.getValue(NDn);
      !i && this.extensionGalleryManifest?.[0] === t || i && this.extensionGalleryManifest?.[0] === i || (this.extensionGalleryManifest = null, this._onDidChangeExtensionGalleryManifest.fire(null), this.requestRestart());
    }));
  }
  checkAccess(t) {
    return t ? (this.logService.debug("[Marketplace] Checking Account SKU access for configured gallery", t.access_type_sku), t.access_type_sku && this.productService.extensionsGallery?.accessSKUs?.includes(t.access_type_sku) ? (this.logService.debug("[Marketplace] Account has access to configured gallery"), !0) : (this.logService.debug("[Marketplace] Checking enterprise account access for configured gallery", t.enterprise), t.enterprise)) : (this.logService.debug("[Marketplace] Checking account access for configured gallery: No account found"), !1);
  }
  async requestRestart() {
    if ((await this.dialogService.confirm({
      message: D(12663, null, this.productService.nameLong),
      primaryButton: D(12664, null)
    })).confirmed) return this.hostService.restart();
  }
  async getExtensionGalleryManifestFromServiceUrl(t) {
    const n = {
      ...(await this.commonHeadersPromise),
      "Content-Type": "application/json",
      "Accept-Encoding": "gzip"
    };
    try {
      const i = await this.requestService.request({
          type: "GET",
          url: t,
          headers: n
        }, Qs.None),
        r = await m3t(i);
      if (!r) throw new Error("Unable to retrieve extension gallery manifest.");
      return r;
    } catch (i) {
      this.logService.error("[Marketplace] Error retrieving extension gallery manifest", i);
      const r = Yiy({
        serviceUrl: t,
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
Jhu = Ae([F(0, _c), F(1, oy), F(2, Vr), F(3, Ov), F(4, yi), F(5, Fh), F(6, GQe), F(7, fi), F(8, D1e), F(9, zdu), F(10, ud), F(11, Ec), F(12, Ni)], Jhu), Cn(Gxt, Jhu, 0), E(), Un(), By(), E(), ho(), Ve(), Rr(), Sn(), fs(), au(), Xn(), qt(), Gl(), Ri(), mY(), n5(), zv();
var Vio = class extends at {
  constructor(t, e) {
    super(), this.fileService = t, this.productService = e, this.allConfigBasedTips = new Map(), this.productService.configBasedExtensionTips && Object.entries(this.productService.configBasedExtensionTips).forEach(([, n]) => this.allConfigBasedTips.set(n.configPath, n));
  }
  getConfigBasedTips(t) {
    return this.getValidConfigBasedTips(t);
  }
  async getImportantExecutableBasedTips() {
    return [];
  }
  async getOtherExecutableBasedTips() {
    return [];
  }
  async getValidConfigBasedTips(t) {
    const e = [];
    for (const [n, i] of this.allConfigBasedTips) if (!(i.configScheme && i.configScheme !== t.scheme)) try {
      const r = (await this.fileService.readFile(js(t, n))).value.toString();
      for (const [s, o] of Object.entries(i.recommendations)) (!o.contentPattern || new RegExp(o.contentPattern, "mig").test(r)) && e.push({
        extensionId: s,
        extensionName: o.name,
        configName: i.configName,
        important: !!o.important,
        isExtensionPack: !!o.isExtensionPack,
        whenNotInstalled: o.whenNotInstalled
      });
    } catch {}
    return e;
  }
};
Vio = Ae([F(0, Vr), F(1, _c)], Vio);
var Xiy = "extensionTips/promptedExecutableTips",
  Qiy = "extensionTips/lastPromptedMediumImpExeTime",
  Ziy = class extends Vio {
    constructor(t, e, n, i, r, s, o, a) {
      super(o, a), this.userHome = t, this.windowEvents = e, this.extensionManagementService = i, this.storageService = r, this.extensionRecommendationNotificationService = s, this.highImportanceExecutableTips = new Map(), this.mediumImportanceExecutableTips = new Map(), this.allOtherExecutableTips = new Map(), this.highImportanceTipsByExe = new Map(), this.mediumImportanceTipsByExe = new Map(), this.highImportancePromptDelay = this._register(new ei()), this.mediumImportancePromptDelay = this._register(new ei()), a.exeBasedExtensionTips && Object.entries(a.exeBasedExtensionTips).forEach(([l, c]) => {
        const u = [],
          d = [],
          h = [];
        Object.entries(c.recommendations).forEach(([p, f]) => {
          f.important ? c.important ? u.push({
            extensionId: p,
            extensionName: f.name,
            isExtensionPack: !!f.isExtensionPack
          }) : d.push({
            extensionId: p,
            extensionName: f.name,
            isExtensionPack: !!f.isExtensionPack
          }) : h.push({
            extensionId: p,
            extensionName: f.name,
            isExtensionPack: !!f.isExtensionPack
          });
        }), u.length && this.highImportanceExecutableTips.set(l, {
          exeFriendlyName: c.friendlyName,
          windowsPath: c.windowsPath,
          recommendations: u
        }), d.length && this.mediumImportanceExecutableTips.set(l, {
          exeFriendlyName: c.friendlyName,
          windowsPath: c.windowsPath,
          recommendations: d
        }), h.length && this.allOtherExecutableTips.set(l, {
          exeFriendlyName: c.friendlyName,
          windowsPath: c.windowsPath,
          recommendations: h
        });
      }), $l(async () => {
        await this.collectTips(), this.promptHighImportanceExeBasedTip(), this.promptMediumImportanceExeBasedTip();
      }, 3e3, this._store);
    }
    async getImportantExecutableBasedTips() {
      const t = await this.getValidExecutableBasedExtensionTips(this.highImportanceExecutableTips),
        e = await this.getValidExecutableBasedExtensionTips(this.mediumImportanceExecutableTips);
      return [...t, ...e];
    }
    getOtherExecutableBasedTips() {
      return this.getValidExecutableBasedExtensionTips(this.allOtherExecutableTips);
    }
    async collectTips() {
      const t = await this.getValidExecutableBasedExtensionTips(this.highImportanceExecutableTips),
        e = await this.getValidExecutableBasedExtensionTips(this.mediumImportanceExecutableTips),
        n = await this.extensionManagementService.getInstalled();
      this.highImportanceTipsByExe = this.groupImportantTipsByExe(t, n), this.mediumImportanceTipsByExe = this.groupImportantTipsByExe(e, n);
    }
    groupImportantTipsByExe(t, e) {
      const n = new Map();
      t.forEach(o => n.set(o.extensionId.toLowerCase(), o));
      const {
          uninstalled: i
        } = this.groupByInstalled([...n.keys()], e),
        r = this.getPromptedExecutableTips(),
        s = new Map();
      for (const o of i) {
        const a = n.get(o);
        if (a && (!r[a.exeName] || !r[a.exeName].includes(a.extensionId))) {
          let l = s.get(a.exeName);
          l || (l = [], s.set(a.exeName, l)), l.push(a);
        }
      }
      return s;
    }
    promptHighImportanceExeBasedTip() {
      if (this.highImportanceTipsByExe.size === 0) return;
      const [t, e] = [...this.highImportanceTipsByExe.entries()][0];
      this.promptExeRecommendations(e).then(n => {
        switch (n) {
          case "reacted":
            this.addToRecommendedExecutables(e[0].exeName, e);
            break;
          case "ignored":
            this.highImportanceTipsByExe.delete(t);
            break;
          case "incompatibleWindow":
            {
              const i = sn.once(sn.latch(sn.any(this.windowEvents.onDidOpenMainWindow, this.windowEvents.onDidFocusMainWindow)));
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
      const t = this.getLastPromptedMediumExeTime(),
        e = Date.now() - t,
        n = 10080 * 60 * 1e3;
      if (e < n) {
        this.scheduleMediumImportancePrompt(n - e);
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
              const o = sn.once(sn.latch(sn.any(this.windowEvents.onDidOpenMainWindow, this.windowEvents.onDidFocusMainWindow)));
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
    scheduleHighImportancePrompt(t) {
      this.highImportancePromptDelay.value = $l(() => {
        this.highImportancePromptDelay.clear(), this.promptHighImportanceExeBasedTip();
      }, t);
    }
    scheduleMediumImportancePrompt(t) {
      this.mediumImportancePromptDelay.value = $l(() => {
        this.mediumImportancePromptDelay.clear(), this.promptMediumImportanceExeBasedTip();
      }, t);
    }
    async promptExeRecommendations(t) {
      const e = await this.extensionManagementService.getInstalled(1),
        n = t.filter(i => !i.whenNotInstalled || i.whenNotInstalled.every(r => e.every(s => !Yc(s.identifier, {
          id: r
        })))).map(({
          extensionId: i
        }) => i.toLowerCase());
      return this.extensionRecommendationNotificationService.promptImportantExtensionsInstallNotification({
        extensions: n,
        source: 3,
        name: t[0].exeFriendlyName,
        searchValue: `@exe:"${t[0].exeName}"`
      });
    }
    getLastPromptedMediumExeTime() {
      let t = this.storageService.getNumber(Qiy, -1);
      return t || (t = Date.now(), this.updateLastPromptedMediumExeTime(t)), t;
    }
    updateLastPromptedMediumExeTime(t) {
      this.storageService.store(Qiy, t, -1, 1);
    }
    getPromptedExecutableTips() {
      return JSON.parse(this.storageService.get(Xiy, -1, "{}"));
    }
    addToRecommendedExecutables(t, e) {
      const n = this.getPromptedExecutableTips();
      n[t] = e.map(({
        extensionId: i
      }) => i.toLowerCase()), this.storageService.store(Xiy, JSON.stringify(n), -1, 0);
    }
    groupByInstalled(t, e) {
      const n = [],
        i = [],
        r = e.reduce((s, o) => (s.add(o.identifier.id.toLowerCase()), s), new Set());
      return t.forEach(s => {
        r.has(s.toLowerCase()) ? n.push(s) : i.push(s);
      }), {
        installed: n,
        uninstalled: i
      };
    }
    async getValidExecutableBasedExtensionTips(t) {
      const e = [],
        n = new Map();
      for (const i of t.keys()) {
        const r = t.get(i);
        if (!r || !TC(r.recommendations)) continue;
        const s = [];
        La ? r.windowsPath && s.push(r.windowsPath.replace("%USERPROFILE%", () => dD.USERPROFILE).replace("%ProgramFiles(x86)%", () => dD["ProgramFiles(x86)"]).replace("%ProgramFiles%", () => dD.ProgramFiles).replace("%APPDATA%", () => dD.APPDATA).replace("%WINDIR%", () => dD.WINDIR)) : (s.push(MT("/usr/local/bin", i)), s.push(MT("/usr/bin", i)), s.push(MT(this.userHome.fsPath, i)));
        for (const o of s) {
          let a = n.get(o);
          if (a === void 0 && (a = await this.fileService.exists(st.file(o)), n.set(o, a)), a) for (const {
            extensionId: l,
            extensionName: c,
            isExtensionPack: u,
            whenNotInstalled: d
          } of r.recommendations) e.push({
            extensionId: l,
            extensionName: c,
            isExtensionPack: u,
            exeName: i,
            exeFriendlyName: r.exeFriendlyName,
            windowsPath: r.windowsPath,
            whenNotInstalled: d
          });
        }
      }
      return e;
    }
  };
Ziy = Ae([F(2, Ov)], Ziy), fs(), au(), Yi();
var epu = class extends Vio {
  constructor(t, e, n) {
    super(t, e), this.channel = n.getChannel("extensionTipsService");
  }
  getConfigBasedTips(t) {
    return t.scheme === Mt.file ? this.channel.call("getConfigBasedTips", [t]) : super.getConfigBasedTips(t);
  }
  getImportantExecutableBasedTips() {
    return this.channel.call("getImportantExecutableBasedTips");
  }
  getOtherExecutableBasedTips() {
    return this.channel.call("getOtherExecutableBasedTips");
  }
};
epu = Ae([F(0, Vr), F(1, _c), F(2, GQe)], epu), Cn(Xsf, epu, 1), E(), wr(), id(), g$(), jp(), $o(), Cy(), S9e(), Un(), Iv(), au(), er(), r7();
var tpu = class extends obs {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(n, i, r, s, o, a, l, c), this._nativeHostService = t, this._environmentService = e, this._productService = u, this._storageService = d, this.setPerformanceMarks("main", e.window.perfMarks);
  }
  _isInitialStartup() {
    return !!this._environmentService.window.isInitialStartup;
  }
  _didUseCachedData() {
    return w8x(this._productService, this._storageService, this._environmentService);
  }
  _getWindowCount() {
    return this._nativeHostService.getWindowCount();
  }
  async _extendStartupInfo(t) {
    try {
      const [e, n, i, r] = await Promise.all([this._nativeHostService.getOSProperties(), this._nativeHostService.getOSStatistics(), this._nativeHostService.getOSVirtualMachineHint(), this._nativeHostService.isRunningUnderARM64Translation()]);
      t.totalmem = n.totalmem, t.freemem = n.freemem, t.platform = e.platform, t.release = e.release, t.arch = e.arch, t.loadavg = n.loadavg, t.isARM64Emulated = r;
      const s = await YF.getProcessMemoryInfo();
      t.meminfo = {
        workingSetSize: s.residentSet,
        privateBytes: s.private,
        sharedBytes: s.shared
      }, t.isVMLikelyhood = Math.round(i * 100);
      const o = e.cpus;
      o && o.length > 0 && (t.cpus = {
        count: o.length,
        speed: o[0].speed,
        model: o[0].model
      });
    } catch {}
  }
};
tpu = Ae([F(0, Ah), F(1, wb), F(2, Cp), F(3, kr), F(4, nd), F(5, pL), F(6, jO), F(7, mr), F(8, Q1), F(9, Td), F(10, _c), F(11, yi)], tpu), Cn(IVe, tpu, 1);
var Jiy = "perf/lastRunningCommit",
  Ker = void 0;
function w8x(t, e, n) {
  return typeof Ker != "boolean" && (!n.window.isCodeCaching || !t.commit ? Ker = !1 : e.get(Jiy, -1) === t.commit ? Ker = !0 : (e.store(Jiy, t.commit, -1, 1), Ker = !1)), Ker;
}