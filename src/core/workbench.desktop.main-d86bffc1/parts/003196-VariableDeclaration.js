var jew = Zu("localConversationSearchProvider"),
  aBa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      if (super(), this.conversationSearchService = e, this.metricsService = n, this.agentRepositoryService = i, this.environmentService = s, this.cachedCloudIndexCoordinator = o, this.logService = a, this.id = Hew, this.headerSubscriptions = this._register(new fo()), this.knownLocalConversationIds = new Set(), this.notificationFailureGeneration = 0, this.recoveredNotificationGeneration = 0, this.activated = !1, this.gateEnabled = !1, this.diagnosticsLeaseCount = 0, !this.environmentService.isGlass) return;
      const c = t.getFeatureGateProperty("local_agent_transcript_search_in_glass"),
        l = u => {
          this.gateEnabled = u, !(!u || this.activated || this._store.isDisposed) && (this.activated = !0, this._register(e.registerProvider(this)), r.when(3).then(() => {
            if (this._store.isDisposed) return;
            this.syncRepositoryHeaders(this.agentRepositoryService.agents.value, !1);
            const h = this.agentRepositoryService.agents.onChange(p => this.syncRepositoryHeaders(p, !0));
            if (this._store.isDisposed) {
              h.dispose();
              return;
            }
            this._register(h);
          }));
        };
      l(c.nonReactive()), this._register(c.event(l));
    }
    acquireDiagnostics() {
      this.diagnosticsLeaseCount++, this.diagnosticsLeaseCount === 1 && this.activeConnection !== void 0 && this.setUtilityDiagnosticsEnabled(!0);
      let e = !1;
      return en(() => {
        e || (e = !0, this.diagnosticsLeaseCount = Math.max(0, this.diagnosticsLeaseCount - 1), this.diagnosticsLeaseCount === 0 && this.setUtilityDiagnosticsEnabled(!1));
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
    async search(e, t, n) {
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
          text: e.text,
          limit: e.limit,
          includeArchived: e.includeArchived,
          deadlineAt: e.deadlineAt,
          ...(s === void 0 ? {} : {
            cloudCacheScope: s
          })
        }], n);
        if (this.recordSearchOutcome(i, o.status, o.indexStatus), !this.gateEnabled) return {
          status: "complete"
        };
        const c = s !== void 0 && this.cachedCloudIndexCoordinator.getCurrentScope() === s ? o.results : o.results.filter(l => l.source !== "cloud-cache");
        return t.report({
          kind: "status",
          status: o.indexStatus
        }), t.report({
          kind: "results",
          results: c.map(l => ({
            ...l,
            providerId: this.id
          }))
        }), {
          status: o.status
        };
      } catch (s) {
        return n.isCancellationRequested || Ia(s) ? (this.recordSearchOutcome(i, "cancelled", "unknown"), {
          status: "cancelled"
        }) : (this.recordSearchOutcome(i, "failed", "unknown"), this.invalidateConnection(r), this.logService.warn("[LocalConversationSearchProvider] search unavailable", {
          errorType: oBa(s)
        }), {
          status: "failed"
        });
      }
    }
    recordSearchOutcome(e, t, n) {
      const i = {
        status: t,
        index_status: n
      };
      this.metricsService.distribution({
        stat: "glass.conversation_search.search_ms",
        value: Math.max(0, Date.now() - e),
        tags: i
      }), t === "failed" && this.metricsService.increment({
        stat: "glass.conversation_search.search_failed",
        tags: i
      });
    }
    async getDiagnostics() {
      let e;
      try {
        return e = await this.ensureConnection(), await e.channel.call("getDiagnostics");
      } catch (t) {
        throw this.invalidateConnection(e), this.logService.warn("[LocalConversationSearchProvider] diagnostics unavailable", t), t;
      }
    }
    conversationsChanged(e) {
      this.notifyProcess("markDirty", e);
    }
    conversationsDeleted(e) {
      this.notifyProcess("delete", e);
    }
    dispose() {
      this.activeConnection?.store.dispose(), this.activeConnection = void 0, this.connectingPromise = void 0, super.dispose();
    }
    syncRepositoryHeaders(e, t) {
      const n = new Set(e.filter(s => s.source === "local").map(s => s.id)),
        i = Array.from(this.knownLocalConversationIds).filter(s => !n.has(s));
      i.length > 0 && this.conversationsDeleted(i);
      for (const s of this.knownLocalConversationIds) n.has(s) || (this.knownLocalConversationIds.delete(s), this.headerSubscriptions.deleteAndDispose(s));
      const r = [];
      for (const s of e) {
        if (s.source !== "local" || this.knownLocalConversationIds.has(s.id)) continue;
        this.knownLocalConversationIds.add(s.id), t && r.push(s.id);
        const o = () => this.conversationsChanged([s.id]);
        this.headerSubscriptions.set(s.id, T_(s.name.onChange(o), s.lastUpdatedAt.onChange(o), s.isArchived.onChange(o)));
      }
      r.length > 0 && this.conversationsChanged(r);
    }
    async setUtilityDiagnosticsEnabled(e) {
      let t;
      try {
        t = await this.ensureConnection(), await t.channel.call("setDiagnosticsEnabled", [e]);
      } catch (n) {
        this.invalidateConnection(t), this.logService.warn("[LocalConversationSearchProvider] failed to set diagnostics mode", n);
      }
    }
    notifyProcess(e, t) {
      for (let n = 0; n < t.length; n += cWm) {
        const i = t.slice(n, n + cWm),
          r = e === "markDirty" && this.diagnosticsLeaseCount > 0 ? [i, Date.now()] : [i];
        this.sendNotification(e, r);
      }
    }
    async sendNotification(e, t) {
      let n;
      try {
        n = await this.ensureConnection(), await n.channel.call(e, t);
      } catch (i) {
        this.recoverFailedNotification(e, n, i);
      }
    }
    recoverFailedNotification(e, t, n) {
      this._store.isDisposed || (this.logService.warn(`[LocalConversationSearchProvider] ${e} notification failed`, {
        errorType: oBa(n)
      }), this.notificationFailureGeneration++, this.invalidateConnection(t), this.scheduleNotificationRecovery());
    }
    scheduleNotificationRecovery() {
      if (this._store.isDisposed || this.notificationRecoveryPromise !== void 0) return;
      const e = this.notificationFailureGeneration;
      this.notificationRecoveryPromise = (async () => {
        const t = await this.ensureConnection();
        if (!(this.recoveredNotificationGeneration >= e)) try {
          await t.channel.call("reconcile"), this.recoveredNotificationGeneration = e;
        } catch (n) {
          throw this.invalidateConnection(t), n;
        }
      })().catch(t => this.logService.warn("[LocalConversationSearchProvider] notification recovery failed", {
        errorType: oBa(t)
      })).finally(() => {
        this.notificationRecoveryPromise = void 0, !this._store.isDisposed && this.recoveredNotificationGeneration < this.notificationFailureGeneration && e < this.notificationFailureGeneration && this.scheduleNotificationRecovery();
      });
    }
    invalidateConnection(e) {
      e === void 0 || this.activeConnection !== e || (this.activeConnection = void 0, this.connectingPromise = void 0, e.store.dispose());
    }
    ensureConnection() {
      return this._store.isDisposed ? Promise.reject(new Ml()) : this.activeConnection !== void 0 ? Promise.resolve(this.activeConnection) : (this.connectingPromise === void 0 && (this.connectingPromise = this.connect().catch(e => {
        throw this.connectingPromise = void 0, e;
      })), this.connectingPromise);
    }
    async connect() {
      const e = await o3e(rTt.request, rTt.response);
      if (this._store.isDisposed) throw e.close(), new Ml();
      const t = new We(),
        i = t.add(new ADt(e, `conversation-search-window:${this.environmentService.window.id}`)).getChannel(kDo.search),
        r = {
          channel: i,
          store: t
        },
        s = () => {
          this.activeConnection === r && (this.activeConnection = void 0, this.connectingPromise = void 0), t.dispose();
        };
      e.addEventListener("close", s), t.add(en(() => e.removeEventListener("close", s)));
      try {
        const o = i.call("ping");
        if ((await op(o, Wew)) !== "pong") throw o.catch(() => {}), new Error("Conversation search process handshake timed out");
        if (this.recoveredNotificationGeneration < this.notificationFailureGeneration) {
          const c = this.notificationFailureGeneration;
          await i.call("reconcile"), this.recoveredNotificationGeneration = c;
        }
        return await i.call("setDiagnosticsEnabled", [this.diagnosticsLeaseCount > 0]), this.activateConnection(r);
      } catch (o) {
        throw t.dispose(), o;
      }
    }
    activateConnection(e) {
      return e.store.add(e.channel.listen("indexUpdated")(() => {
        this.conversationSearchService.notifyIndexChanged();
      })), this.activeConnection = e, this.ensureIndexStatsReporting(), this.conversationSearchService.notifyIndexChanged(), e;
    }
    ensureIndexStatsReporting() {
      if (this.indexStatsTimer !== void 0 || this._store.isDisposed) return;
      this.reportIndexStats();
      const e = rn.setInterval(() => void this.reportIndexStats(), Gew);
      this.indexStatsTimer = e, this._register(en(() => rn.clearInterval(e)));
    }
    async reportIndexStats() {
      try {
        const e = await this.ensureConnection(),
          t = await e.channel.call("getRecoveryStats");
        for (const [i, r] of [["glass.conversation_search.index.corruption_rebuild_count", t.corruptionRebuildCount], ["glass.conversation_search.index.corruption_recovery_success_count", t.successfulCorruptionRecoveryCount], ["glass.conversation_search.index.source_corruption_count", t.recoveryFailureCountByPhase.source_database]]) this.metricsService.gauge({
          stat: i,
          value: r
        });
        for (const [i, r] of Object.entries(t.recoveryFailureCountByPhase)) this.metricsService.gauge({
          stat: "glass.conversation_search.index.corruption_recovery_failure_count",
          value: r,
          tags: {
            phase: i
          }
        });
        const n = await e.channel.call("getIndexStats");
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
      } catch (e) {
        this.logService.warn("[LocalConversationSearchProvider] index stats unavailable", e);
      }
    }
  };
aBa = re([C(0, FTt), C(1, zr), C(2, yp), C(3, $f), C(4, Ed), C(5, yv), C(6, aWm), C(7, Gn)], aBa), un(jew, aBa, 0, 1), I(), qn(), tf(), tr(), mpe(), Gx(), Bg(), bp(), ut(), zo(), Dg(), STt(), $i(), Ul(), jc(), Xa(), Mn();
var Vew = "workbench.view.extensions",
  cBa = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      this.jsonEditingService = e, this.environmentService = t, this.notificationService = n, this.languagePackService = i, this.paneCompositePartService = r, this.extensionManagementService = s, this.progressService = o, this.textFileService = a, this.editorService = c, this.dialogService = l, this.hostService = u, this.productService = h;
    }
    async validateLocaleFile() {
      try {
        const e = await this.textFileService.read(this.environmentService.argvResource, {
          encoding: "utf8"
        });
        Qit(e.value);
      } catch {
        return this.notificationService.notify({
          severity: _i.Error,
          message: k(12920, null),
          actions: {
            primary: [uh({
              id: "openArgv",
              label: k(12921, null),
              run: () => this.editorService.openEditor({
                resource: this.environmentService.argvResource
              })
            })]
          }
        }), !1;
      }
      return !0;
    }
    async writeLocaleValue(e) {
      return (await this.validateLocaleFile()) ? (await this.jsonEditingService.write(this.environmentService.argvResource, [{
        path: ["locale"],
        value: e
      }], !0), !0) : !1;
    }
    async setLocale(e, t = !1) {
      const n = e.id;
      if (n === Jle.value() || !n && Jle.isDefaultVariant()) return;
      const i = await this.languagePackService.getInstalledLanguages();
      try {
        if (!i.some(r => r.id === e.id)) {
          if (e.galleryExtension?.publisher.toLowerCase() !== "ms-ceintl") {
            ((await this.paneCompositePartService.openPaneComposite(Vew, 0))?.getViewPaneContainer()).search(`@id:${e.extensionId}`);
            return;
          }
          await this.progressService.withProgress({
            location: 15,
            title: k(12922, null, e.label)
          }, r => this.extensionManagementService.installFromGallery(e.galleryExtension, {
            isMachineScoped: !1
          }));
        }
        if (!t && !(await this.showRestartDialog(e.label))) return;
        await this.writeLocaleValue(n), await this.hostService.restart();
      } catch (r) {
        this.notificationService.error(r);
      }
    }
    async clearLocalePreference() {
      try {
        await this.writeLocaleValue(void 0), Jle.isDefaultVariant() || (await this.showRestartDialog("English"));
      } catch (e) {
        this.notificationService.error(e);
      }
    }
    async showRestartDialog(e) {
      const {
        confirmed: t
      } = await this.dialogService.confirm({
        message: k(12923, null, this.productService.nameLong, e),
        detail: k(12924, null, e, this.productService.nameLong),
        primaryButton: k(12925, null)
      });
      return t;
    }
  };
cBa = re([C(0, KZ), C(1, rv), C(2, pi), C(3, uWn), C(4, UC), C(5, KE), C(6, Om), C(7, tm), C(8, hn), C(9, Mc), C(10, ec), C(11, Ko)], cBa);
var lBa = class {
  constructor(e) {
    this.languagePackService = e;
  }
  async getExtensionIdProvidingCurrentLocale() {
    const e = Jle.value();
    return e === Y5e ? void 0 : (await this.languagePackService.getInstalledLanguages()).find(i => i.id === e)?.extensionId;
  }
};
lBa = re([C(0, uWn)], lBa), un(Xtn, cBa, 1), un(d_m, lBa, 1), I(), Qt(), tf(), Wi(), Mn(), nt(), Xn(), Xa(), ul(), SC(), py();
var uBa = class extends xew {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(Ae.file(s.builtinExtensionsPath), Ae.file(s.extensionsPath), s.userHome, e.currentProfile, t, n, i, r, s, o, a, c);
  }
};
uBa = re([C(0, Z_), C(1, zb), C(2, fti), C(3, Mi), C(4, Gn), C(5, cse), C(6, Ko), C(7, xa), C(8, wt)], uBa), un(vti, uBa, 1), I(), ut(), hi(), ES(), Mp(), Mn(), I(), Bg(), Xw(), Xn(), GS(), br(), Lr(), ut(), Xa(), Sn(), gn(), Wi(), I(), ul(), I(), V_(), I(), Ct(), bu(), Qt(), I(), br(), gn(), Lr(), ii(), Ct(), we(), lc(), qn(), Qt(), ut(), Bg(), Xw(), V_(), Xn(), Xa(), ap(), ul(), SC(), kg();
var VMr = class extends Ee {
  constructor(e, t) {
    super(), this.productService = e, this.allowedExtensionsService = t;
  }
  async canInstall(e) {
    const t = this.allowedExtensionsService.isAllowed({
      id: e.identifier.id,
      publisherDisplayName: e.publisherDisplayName
    });
    if (t !== !0) return new Lc(k(1921, null, t.value));
    if (!(await this.isExtensionPlatformCompatible(e))) {
      const n = Fl ? "https://aka.ms/vscode-web-extensions-guide" : "https://aka.ms/vscode-platform-specific-extensions";
      return new Lc(`${k(1922, null, e.displayName ?? e.identifier.id, this.productService.nameLong, AZi(await this.getTargetPlatform()))} [${k(1923, null)}](${n})`);
    }
    return !0;
  }
  async isExtensionPlatformCompatible(e) {
    const t = await this.getTargetPlatform();
    return e.allTargetPlatforms.some(n => RZi(n, e.allTargetPlatforms, t));
  }
  createImportInstallOptions(e) {
    return {
      ...e,
      context: {
        ...e?.context,
        [$Te]: !0
      }
    };
  }
};
VMr = re([C(0, Ko), C(1, c4)], VMr);