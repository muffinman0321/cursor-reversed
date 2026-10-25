constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G) {
      super(), this._editorService = e, this.productService = t, this._workspaceContextService = n, this._cursorAuthenticationService = i, this._privateInferenceEnablementService = r, this._aiSettingsService = s, this._modelConfigService = o, this._aiErrorService = a, this._aiFileInfoService = c, this._storageService = l, this._reactiveStorageService = u, this._textModelService = h, this._instantiationService = p, this._cursorRulesService = g, this._adminSettingsService = f, this._composerDataService = v, this._aiClientService = b, this._structuredLogService = y, this._mcpService = w, this._analyticsService = E, this._aiGenerationRegistryService = x, this._localInferenceService = A, this._agentHostProviderService = M, this._shellEnvironmentService = D, this._loggerService = L, this._workspaceMetadataService = O, this._gitContextService = F, this._workbenchEnvironmentService = H, this._experimentService = B, this._experimentRefreshService = G, this.promptHistoryId = "aiService.prompts", this._defaultModelFetch = this._register(new W1t({
        cacheTtlMs: b6S,
        timeoutMs: y6S,
        getErrorBackoffMs: () => {}
      })), this._availableModelsFetch = this._register(new W1t({
        cacheTtlMs: S6S,
        timeoutMs: k6S,
        getErrorBackoffMs: () => {}
      })), this._backgroundComposerUserSettingsFetches = this._register(new xit({
        cacheTtlMs: 0,
        timeoutMs: w6S,
        maxEntries: C6S,
        getErrorBackoffMs: () => {}
      })), this._privateInferenceDiscovery = this._register(new MTe()), this.completedStartupSessionClaims = new Set(), this.backgroundComposerInterceptor = () => ({}), this.inprogressAIGenerations = this._aiGenerationRegistryService.inprogressAIGenerations, this.streamingAbortControllers = this._aiGenerationRegistryService.streamingAbortControllers, this.uploadServerBackendClient = this._instantiationService.createInstance(fb, {
        service: z7p
      }), this.cmdKServerBackendClient = this._instantiationService.createInstance(fb, {
        service: CJt
      });
      const j = async () => {
        const q = this.backgroundComposerInterceptor(),
          z = this._reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv ?? "prod";
        return (z === "dev" || z === "fullLocal") && (q["x-background-composer-env"] = z), q;
      };
      this.backgroundComposerServerBackendClient = this._instantiationService.createInstance(fb, {
        service: rGn,
        headerInjector: j
      }), this.backgroundComposerSyncBackendClient = this._instantiationService.createInstance(lfa, {
        service: rGn,
        headerInjector: j
      }), this.dashboardBackendClient = this._instantiationService.createInstance(fb, {
        service: GIt
      }), this.automationsBackendClient = this._instantiationService.createInstance(fb, {
        service: B6p
      }), this.customerEvalsBackendClient = this._register(this._instantiationService.createInstance(fb, {
        service: J6p
      })), this.originBackendClient = this._instantiationService.createInstance(fb, {
        service: Q$p
      }), this.healthServerBackendClient = this._instantiationService.createInstance(fb, {
        service: t7p
      }), this.previousPrompts = this.loadPrompts(), this._register(this._storageService.onWillSaveState(() => {
        this.savePrompts();
      })), this.trySeedCatalogFromOwnKey(), Dc.localMode && this._register(this._cursorAuthenticationService.onDidResolveTeamMembership(() => {
        this.refreshDefaultModels();
      })), this.watchPrivateInferenceCatalog();
    }
    getPastGenerations() {
      return this._aiGenerationRegistryService.getPastGenerations();
    }
    clearGenerationCache() {
      this._aiGenerationRegistryService.clearGenerationCache();
    }
    registerNewGeneration(e) {
      return this._aiGenerationRegistryService.registerNewGeneration(e);
    }
    async availableDocs(e) {
      return (await (await this.aiClient()).availableDocs(e, {
        headers: od(zn())
      })).docs;
    }
    regionalBedrockId(e) {
      const t = this._reactiveStorageService.applicationUserPersistentStorage.bedrockState?.region || "";
      return !t || t.startsWith("us-") ? e : t.startsWith("ap-") ? e.replace("us.", "apac.") : t.startsWith("eu-") ? e.replace("us.", "eu.") : t.startsWith("ca-") ? e.replace("us.", "ca.") : e;
    }
    _isModelCatalogOwnKeyEnabled() {
      return this._storageService.getBoolean(gSi, -1, !1);
    }
    trySeedCatalogFromOwnKey() {
      if (!this._isModelCatalogOwnKeyEnabled()) return;
      const e = this._reactiveStorageService.applicationUserPersistentStorage.availableDefaultModels2 ?? [],
        t = eZi.availableDefaultModels2;
      if (!(e.length === 0 || e.length === t.length && JSON.stringify(e) === JSON.stringify(t))) return;
      const i = this._storageService.get(z0r, -1);
      if (!(!i || this._storageService.get(Ebm, -1) !== void 0)) try {
        const r = JSON.parse(i);
        Array.isArray(r) && r.length > 0 && (this._reactiveStorageService.setApplicationUserPersistentStorage("availableDefaultModels2", r), this._lastAppliedCatalogSerialized = i);
      } catch {}
    }
    async refreshDefaultModels() {
      if (this.trySeedCatalogFromOwnKey(), !this._cursorAuthenticationService.isAuthenticated()) {
        this._aiSettingsService.handleAvailableModelsChange();
        return;
      }
      let e = zn();
      const t = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.userAddedModels ?? [],
        n = this._reactiveStorageService.applicationUserPersistentStorage.hasBedrockIamRole === !0,
        i = this._reactiveStorageService.applicationUserPersistentStorage.bedrockState;
      try {
        const r = await this.aiClient(),
          s = new Qji({
            isNightly: this.productService.version.includes("nightly"),
            excludeMaxNamedModels: !0,
            additionalModelNames: t,
            useModelParameters: !0,
            useReactModelPicker: !0,
            byokEnabled: this._reactiveStorageService.applicationUserPersistentStorage.useOpenAIKey === !0
          }),
          o = await this._availableModelsFetch.get(async () => ({
            response: await r.availableModels(s, {
              headers: od(e)
            }),
            catalogRequestId: e
          }), {
            coalesceKey: JSON.stringify([this._cursorAuthenticationService.getCurrentAuthId(), this._cursorAuthenticationService.getTeamId(), this._cursorAuthenticationService.membershipType(), this._cursorAuthenticationService.subscriptionStatus(), s.toJsonString()])
          }),
          a = o.response;
        vKt(cTt.didReceiveAvailableModels), e = o.catalogRequestId;
        let c = a.models;
        const l = i?.region;
        l && !l.startsWith("us-") && (c = c.map(j => (j.name || "").startsWith("us.anthropic.") ? {
          ...j,
          name: this.regionalBedrockId(j.name || ""),
          serverModelName: this.regionalBedrockId(j.serverModelName || ""),
          clientDisplayName: this.regionalBedrockId(j.clientDisplayName || ""),
          inputboxShortModelName: this.regionalBedrockId(j.inputboxShortModelName || "")
        } : j));
        const u = c,
          h = j => {
            const q = v6S({
              userAddedModels: t,
              returnedModels: u,
              effectiveModels: j,
              hasBedrockIamRole: n,
              useBedrock: i?.useBedrock === !0
            });
            return this._analyticsService.trackEvent("client.available_models_refresh", {
              outcome: "success",
              modelCount: u.length,
              isEmpty: u.length === 0,
              catalogRequestId: e,
              ...q.properties
            }), this._structuredLogService.info("transport", "Available models refresh completed", {
              catalogRequestId: e,
              modelCount: u.length,
              ...q.properties
            }), q.userAddedModelsToRemove;
          },
          p = await this.fetchLocalProviderModelEnrichment(),
          g = this._reactiveStorageService.applicationUserPersistentStorage.localProviderModelIds ?? [];
        let f = Dc.localMode ? g : [],
          v = [],
          b = !1;
        if (Dc.localMode && (await this._experimentRefreshService.whenStartupRefreshComplete(), await this._experimentRefreshService.whenAuthChangeRefreshComplete(), this._cursorAuthenticationService.getTeamId() === void 0 && !this._cursorAuthenticationService.hasResolvedTeamMembership() && (await this.whenTeamMembershipResolved(E6S))), this._modelConfigService.isPrivateInferenceMode()) {
          const j = h(this._modelConfigService.getAvailableDefaultModels());
          this._modelConfigService.triggerParameterizedModelConfigMigration(), this.persistFeatureModelConfigs(a), this.removeDuplicateUserAddedModels(t, j), this._aiSettingsService.handleAvailableModelsChange();
          return;
        }
        const y = p.pickerModels ?? [];
        if (Dc.localMode) {
          let j = !1;
          if (p.succeeded && y.length > 0) {
            const q = this.deserializePickerModels(y);
            q.length > 0 && (c = this.rankLocalPickerModelsByBackendCatalog(q, u), f = p.allProviderModelIds, v = q.map(z => z.name), b = !0, j = !0, this.reportLocalProviderReasoningDrift(p.unsupportedReasoningModelIds ?? []));
          }
          if (!j) {
            const q = this._reactiveStorageService.applicationUserPersistentStorage.availableDefaultModels2;
            if (q !== void 0 && q.length > 0) c = q;else {
              h(c);
              return;
            }
          }
        }
        const w = h(c);
        c = c.map(j => F9t(j)), bh(() => {
          this.persistAvailableDefaultModels(c), this._reactiveStorageService.setApplicationUserPersistentStorage("modelPickerDisplayConfiguration", sP_(a.displayConfiguration)), this._reactiveStorageService.setApplicationUserPersistentStorage("experimentalModelId", a.experimentalModelId || void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("experimentalModelDisplayName", a.experimentalModelDisplayName || void 0), Dc.localMode && b && (this._reactiveStorageService.setApplicationUserPersistentStorage("localProviderModelIds", f), this._reactiveStorageService.setApplicationUserPersistentStorage("localProviderAgentModelIds", v));
        }), this._modelConfigService.triggerParameterizedModelConfigMigration(), this.persistFeatureModelConfigs(a), this.removeDuplicateUserAddedModels(t, w);
        const E = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled ?? [],
          x = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled ?? [],
          A = c.map(j => j.name),
          M = c6y(E);
        let D = x.filter(j => A.includes(j));
        if (Dc.localMode) {
          const j = AKi(c, f),
            q = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.lastReconciledLatestComposerModelId;
          j !== void 0 && j !== q && (D.includes(j) && (D = D.filter(z => z !== j)), this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "lastReconciledLatestComposerModelId", j));
        }
        M.length !== E.length && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideEnabled", M), D.length !== x.length && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideDisabled", D);
        const L = await this._defaultModelFetch.get(() => r.getDefaultModel(new sso(), {
            headers: od(zn())
          }), {
            coalesceKey: JSON.stringify([this._cursorAuthenticationService.getCurrentAuthId(), this._cursorAuthenticationService.getTeamId()])
          }),
          O = L.model,
          F = L.thinkingModel,
          H = parseInt(L.nextDefaultSetDate ?? "0", 10),
          B = parseInt(this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.lastDefaultModelSetDate ?? "0", 10);
        if (B === 0 || H > B) {
          const j = Dc.localMode ? tVt(c, f) : c.map(X => X.name),
            q = Dc.localMode ? AKi(c, f) : void 0,
            z = RKi(O, j, q) ?? O,
            Y = RKi(F, j, q) ?? F;
          (await this.setDefaultModel(Y, z, L.maxMode, c, f)) && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "lastDefaultModelSetDate", L.nextDefaultSetDate && L.nextDefaultSetDate !== "0" ? L.nextDefaultSetDate : Date.now().toString());
        }
        Dc.localMode && this.applyLocalModeLatestComposerModelSelection(c, f), this._modelConfigService.updateModelUsageOnCatalogRefresh(a.disableUnusedModelsAfterNHours);
      } catch (r) {
        console.error("Error refreshing default models:", r);
        const s = r instanceof Wo ? ps[r.code] : r instanceof Error ? r.name : void 0,
          o = r instanceof Error ? r.message : String(r);
        this._analyticsService.trackEvent("client.available_models_refresh", {
          outcome: "error",
          modelCount: 0,
          isEmpty: !0,
          catalogRequestId: e,
          bedrockRequestedModelCount: t.filter(gRt).length,
          bedrockReturnedModelCount: 0,
          bedrockPrunedModelCount: 0,
          hasBedrockIamRole: n,
          useBedrock: i?.useBedrock === !0,
          errorCode: s,
          errorMessage: o
        }), this._structuredLogService.error("transport", "Available models refresh failed", r, {
          catalogRequestId: e,
          bedrockRequestedModelCount: t.filter(gRt).length,
          hasBedrockIamRole: n,
          useBedrock: i?.useBedrock === !0,
          errorCode: s
        });
      }
      this._aiSettingsService.handleAvailableModelsChange();
    }
    persistFeatureModelConfigs(e) {
      this._reactiveStorageService.setApplicationUserPersistentStorage("featureModelConfigs", {
        composer: e.composerModelConfig ?? y7e.composer,
        cmdK: e.cmdKModelConfig ?? y7e.cmdK,
        backgroundComposer: e.backgroundComposerModelConfig ?? y7e.backgroundComposer,
        planExecution: e.planExecutionModelConfig ?? y7e.planExecution,
        spec: e.specModelConfig ?? y7e.spec,
        deepSearch: e.deepSearchModelConfig ?? y7e.deepSearch,
        quickAgent: e.quickAgentModelConfig ?? y7e.quickAgent
      });
    }
    removeDuplicateUserAddedModels(e, t) {
      t.length > 0 && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "userAddedModels", e.filter(n => !t.includes(n)));
    }
    watchPrivateInferenceCatalog() {
      this._privateInferenceEnablementService.enablement === "enabled" && (this._modelConfigService.setPrivateInferenceCatalog({
        kind: "loading"
      }), this._register(this._agentHostProviderService.onDidChangeRegistration(() => this.discoverPrivateInferenceCatalog())), this._register(this._agentHostProviderService.onDidChangePrivateInferenceCatalog(() => this.discoverPrivateInferenceCatalog())), this.discoverPrivateInferenceCatalog());
    }
    discoverPrivateInferenceCatalog() {
      this._privateInferenceDiscovery.invalidate(), this._agentHostProviderService.hasProvider() && this._privateInferenceDiscovery.run(async e => {
        let t;
        try {
          const n = await this._agentHostProviderService.fetchPrivateInferenceCatalog();
          t = n === void 0 ? Ibm : n.waitingForGateway === !0 ? T6S : {
            kind: "ready",
            ...p6S(this.deserializePickerModels(n.pickerModels).map(i => F9t(i)), n.defaultModelId),
            configError: n.configError
          };
        } catch (n) {
          this._structuredLogService.warn("transport", "Private Inference catalog discovery failed", {
            error: n instanceof Error ? n.message : String(n)
          }), t = Ibm;
        }
        e.throwIfStale(), this._modelConfigService.setPrivateInferenceCatalog(t), this._aiSettingsService.handleAvailableModelsChange();
      }).catch(e => {
        Ia(e) || this._structuredLogService.warn("transport", "Private Inference catalog discovery failed", {
          error: e instanceof Error ? e.message : String(e)
        });
      });
    }
    async whenTeamMembershipResolved(e) {
      const t = new We();
      try {
        const n = new Promise(i => {
          t.add(this._cursorAuthenticationService.onDidResolveTeamMembership(() => i())), this._cursorAuthenticationService.hasResolvedTeamMembership() && i();
        });
        await op(n, e);
      } finally {
        t.dispose();
      }
    }
    persistAvailableDefaultModels(e) {
      this.persistAvailableDefaultModelsRows(e), this._storageService.remove(Ebm, -1), this._isModelCatalogOwnKeyEnabled() || this._storageService.remove(z0r, -1);
    }
    persistAvailableDefaultModelsRows(e) {
      if (!this._isModelCatalogOwnKeyEnabled()) {
        this._reactiveStorageService.setApplicationUserPersistentStorage("availableDefaultModels2", e);
        return;
      }
      const t = JSON.stringify(e);
      t !== this._lastAppliedCatalogSerialized && (this._reactiveStorageService.setApplicationUserPersistentStorage("availableDefaultModels2", e), this._lastAppliedCatalogSerialized = t), t !== this._storageService.get(z0r, -1) && this._storageService.store(z0r, t, -1, 1);
    }
    async getValidatedDefaultModel({
      thinkingModel: e,
      model: t,
      models: n,
      localProviderModelIds: i = [],
      logInvalidModel: r = !0
    }) {
      const s = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled;
      await this._adminSettingsService.getLatest();
      const o = l => {
        const u = n.find(h => h.name === l);
        return !u || Dc.localMode && i.length > 0 && !qQd(u, i) || s?.includes(l) ? !1 : !UCt(u, h => this._adminSettingsService.isModelBlocked(h));
      };
      if (!!!(t && o(t))) {
        r && console.log("[getValidatedDefaultModel] Main model validation failed", {
          model: t,
          availableModels: n.map(l => l.name),
          disabledModels: s
        });
        return;
      }
      return e !== "" && o(e) ? e : t;
    }
    async getValidatedInitialModelSelection(e, t) {
      return await this._adminSettingsService.getLatest(), a6S({
        modelId: e,
        parameters: t,
        availableModels: this._modelConfigService.getAvailableDefaultModels(),
        disabledModels: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled,
        isModelBlocked: n => this._adminSettingsService.isModelBlocked(n)
      });
    }
    syncInitialModelToSelectedComposerIfDefaultPlaceholder(e) {
      const t = this._composerDataService.selectedComposerHandle,
        n = t?.data.modelConfig;
      !t || !W6n(n) || this._modelConfigService.setModelConfigForComposer(t, e, "composer", {
        updateGlobalConfig: !1
      });
    }
    async applyApplicationOpenModelSwitch(e, t, n) {
      const i = e.targetModel;
      if (!e.nudgeId || !i?.modelId) return;
      if (!ph(this._storageService, "modelNudgesEnabled")) {
        Lv(this._storageService, "applicationOpenRecentComposerModelSwitch", null), this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: e.nudgeId,
          skipReason: "user_opt_out"
        });
        return;
      }
      let r;
      try {
        r = await this.getValidatedInitialModelSelection(i.modelId, i.parameters);
      } catch (u) {
        this._structuredLogService.error("composer", "Failed to validate application-open model switch", u instanceof Error ? u : new Error(String(u)), {
          targetModel: i.modelId
        });
        return;
      }
      if (!r) {
        this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: e.nudgeId,
          skipReason: "target_unavailable_or_blocked"
        });
        return;
      }
      if (n !== void 0 && !this._experimentService.canEvaluateExperimentParamForIdentity(n, wzn, "enabled") && (await this._experimentRefreshService.whenStartupRefreshComplete(), await this._experimentRefreshService.whenAuthChangeRefreshComplete()), n === void 0 || n !== (await this.getCurrentAuthId())) {
        this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: e.nudgeId,
          skipReason: "auth_changed"
        });
        return;
      }
      const s = h6S({
        currentDefaultConfig: this.getModelConfigForNudge(this._modelConfigService.getStoredModelConfig("composer")),
        source: t,
        target: r,
        modelConfigService: this._modelConfigService
      });
      if (s.kind === "source_changed") {
        Lv(this._storageService, "applicationOpenRecentComposerModelSwitch", null), this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: e.nudgeId,
          skipReason: "source_changed"
        });
        return;
      }
      if (s.kind === "already_on_target") {
        this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: e.nudgeId,
          skipReason: "already_on_target"
        });
        return;
      }
      if (!ph(this._storageService, "modelNudgesEnabled")) {
        Lv(this._storageService, "applicationOpenRecentComposerModelSwitch", null), this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: e.nudgeId,
          skipReason: "user_opt_out"
        });
        return;
      }
      if (this._aiSettingsService.isModelDisabled(r.modelId)) {
        Lv(this._storageService, "applicationOpenRecentComposerModelSwitch", null), this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: e.nudgeId,
          skipReason: "model_disabled"
        });
        return;
      }
      this._analyticsService.trackEvent("model_nudge.received", {
        nudgeId: e.nudgeId,
        experimentName: e.experimentName,
        uiVariant: "silentSwitch",
        targetModel: r.modelId
      }), this._modelConfigService.setModelConfig("composer", s.nextModelConfig);
      const o = this._workbenchEnvironmentService.isGlass && x5h({
        gateEnabled: this._experimentService.checkFeatureGate(kbm, {
          disableExposureLog: !1
        }),
        experimentName: e.experimentName
      });
      Lv(this._storageService, "applicationOpenModelAppliedConfig", s.nextModelConfig), Lv(this._storageService, "applicationOpenModelNeedsGlassDraftSync", !o);
      const a = n,
        c = a !== void 0 && this._experimentService.canEvaluateExperimentParamForIdentity(a, wzn, "enabled"),
        l = c && this._experimentService.getExperimentParam(wzn, "enabled", {
          disableExposureLog: !1
        });
      this._structuredLogService.info("composer", "Evaluated application-open recent composer model switch", {
        nudgeId: e.nudgeId,
        experimentIdentityAvailable: a !== void 0,
        canEvaluateExperiment: c,
        switchRecentComposers: l,
        targetModel: r.modelId
      }), Lv(this._storageService, "applicationOpenRecentComposerModelSwitch", l ? {
        authId: n,
        surface: this._workbenchEnvironmentService.isGlass ? "glass" : "ide",
        nudgeId: e.nudgeId,
        experimentName: e.experimentName,
        targetModelConfig: s.nextModelConfig,
        pendingAgentIds: null
      } : null), this._analyticsService.trackEvent("model_nudge.applied", {
        nudgeId: e.nudgeId,
        previousModel: s.previousModel,
        targetModel: r.modelId,
        trigger: "silent"
      });
    }
    async getCurrentAuthId() {
      const e = await this._cursorAuthenticationService.getAccessToken();
      if (e) return this._cursorAuthenticationService.getAuthIdFromToken(e);
    }
    async claimStartupSession(e) {
      const t = this._storageService.get(Zds, -1),
        n = this._storageService.get(Qds, -1);
      if (!t) {
        if (!e) return;
        const a = `${Tbm}:local-first-open`;
        return this.completedStartupSessionClaims.has(a) ? void 0 : (this.completedStartupSessionClaims.add(a), {
          release: async () => {
            this.completedStartupSessionClaims.delete(a);
          }
        });
      }
      if (!e && (!n || t === n)) return;
      const i = Tbm,
        r = `${i}:${t}`;
      if (this.completedStartupSessionClaims.has(r)) return;
      const s = await this._storageService.cursorDiskKVGet(i);
      if (s === t) {
        this.completedStartupSessionClaims.add(r);
        return;
      }
      if (s === void 0 ? await this._storageService.cursorDiskKVSetIfAbsent(i, t) : await this._storageService.cursorDiskKVReplaceIfEquals(i, s, t)) return this.completedStartupSessionClaims.add(r), {
        release: async () => {
          if (this.completedStartupSessionClaims.delete(r), s === void 0) {
            await this._storageService.cursorDiskKVDelete(i, t);
            return;
          }
          await this._storageService.cursorDiskKVReplaceIfEquals(i, t, s);
        }
      };
    }
    async getSelectedComposerModelConfigForStartupModelSwitch() {
      const e = this._composerDataService.selectedComposerHandle;
      if (e) return e.data.modelConfig;
      const t = this._composerDataService.selectedComposerIdIfAvailable;
      if (t) try {
        return await this._composerDataService.peekComposerModelConfig(t);
      } catch (n) {
        this._structuredLogService.warn("composer", "Failed to load selected composer for application-open model switch", {
          error: n instanceof Error ? n.message : String(n),
          composerId: t
        });
        return;
      }
    }
    getStartupRequestedModel(e) {
      const t = this.getModelConfigForNudge(e),
        n = t.selectedModels?.[0],
        i = n?.modelId ?? t.modelName,
        r = this._modelConfigService.resolveModelNameToCatalog(i) ?? i,
        s = this._modelConfigService.resolveModelParametersForSubmission(r, n?.parameters, t.maxMode);
      return {
        requestedModel: new LM({
          modelId: r,
          maxMode: t.maxMode,
          parameters: s.map(o => new NM({
            id: o.id,
            value: o.value
          }))
        }),
        isByok: SKt(i, this._reactiveStorageService.applicationUserPersistentStorage),
        isInitialModelPlaceholder: W6n(t),
        isSwitchSourceEligible: ufa(t)
      };
    }
    getModelConfigForNudge(e) {
      const n = this._reactiveStorageService.applicationUserPersistentStorage.hasTokenBasedPricing === !0;
      return wbm(e, n);
    }
    async getCurrentStartupRequestedModel() {
      const e = await this.getSelectedComposerModelConfigForStartupModelSwitch();
      return this.getStartupRequestedModel(e ?? this._modelConfigService.getStoredModelConfig("composer"));
    }
    getApplicationOpenRequestedModel() {
      return this.getStartupRequestedModel(this._modelConfigService.getStoredModelConfig("composer"));
    }
    resolveInitialModelId(e) {
      return e !== "default" ? this._modelConfigService.resolveModelNameToCatalog(e) : "default";
    }
    async setDefaultModel(e, t, n, i, r = []) {
      const s = await this.getValidatedDefaultModel({
        thinkingModel: e,
        model: t,
        models: i,
        localProviderModelIds: r
      });
      if (!s) return !1;
      const o = (await this.getValidatedDefaultModel({
        thinkingModel: "",
        model: t,
        models: i,
        localProviderModelIds: r,
        logInvalidModel: !1
      })) ?? s;
      return this._modelConfigService.setModelConfig("composer", {
        modelName: s,
        maxMode: n,
        selectedModels: [{
          modelId: s,
          parameters: []
        }]
      }), this._modelConfigService.setModelConfig("cmd-k", {
        modelName: o,
        maxMode: !1
      }), n && this._modelConfigService.doesModelSupportMaxMode(s) && this._modelConfigService.setModelConfig("composer", {
        modelName: s,
        maxMode: !0
      }), !0;
    }
    performDefaultModelRequest(e = "unspecified") {
      if (this.defaultModelRequestInFlight) return e === "cold-start" && this.defaultModelRequestInFlightTrigger !== "cold-start" ? this.defaultModelRequestInFlight.then(() => this.performDefaultModelRequest("cold-start"), () => this.performDefaultModelRequest("cold-start")) : this.defaultModelRequestInFlight;
      const n = this.performDefaultModelRequestOnce(e).finally(() => {
        this.defaultModelRequestInFlight === n && (this.defaultModelRequestInFlight = void 0, this.defaultModelRequestInFlightTrigger = void 0);
      });
      return this.defaultModelRequestInFlight = n, this.defaultModelRequestInFlightTrigger = e, n;
    }
    async performDefaultModelRequestOnce(e) {
      if (!this._cursorAuthenticationService.isAuthenticated()) return;
      const t = ph(this._storageService, "initialModelState") === "pending",
        n = ph(this._storageService, "modelNudgesEnabled"),
        i = e === "cold-start" ? await this.getCurrentAuthId() : void 0,
        r = t ? await this.getCurrentStartupRequestedModel() : void 0,
        s = W6n(this._modelConfigService.getStoredModelConfig("composer")),
        o = this._modelConfigService.getAvailableDefaultModels().length > 1,
        a = l6S({
          hasPendingInitialModel: t,
          isGlobalPlaceholder: s,
          isSelectedComposerPlaceholder: r?.isInitialModelPlaceholder ?? !1,
          isCatalogReady: o
        });
      let c = uTe.UNSPECIFIED,
        l;
      if (i !== void 0 && c6S({
        trigger: e,
        modelNudgesEnabled: n
      })) try {
        l = await this.claimStartupSession(t);
      } catch (E) {
        this._structuredLogService.warn("composer", "Failed to claim application-open model opportunity", {
          error: E instanceof Error ? E.message : String(E)
        });
      }
      l && (a ? c = uTe.FIRST_OPEN : t || (c = uTe.REOPEN));
      const u = c === uTe.REOPEN ? this.getApplicationOpenRequestedModel() : r ?? (await this.getCurrentStartupRequestedModel());
      (u.isByok || c === uTe.REOPEN && !u.isSwitchSourceEligible) && (c = uTe.UNSPECIFIED);
      let h = e === "cold-start" && i !== (await this.getCurrentAuthId());
      h && (c = uTe.UNSPECIFIED);
      const p = await this.aiClient();
      let g;
      try {
        g = await p.getDefaultModelNudgeData(new iso({
          startupOpportunity: c,
          currentModel: u.requestedModel
        }), {
          headers: od(zn())
        });
      } catch (E) {
        try {
          await l?.release();
        } catch (x) {
          this._structuredLogService.warn("composer", "Failed to release application-open model opportunity", {
            error: x instanceof Error ? x.message : String(x)
          });
        }
        throw E;
      }
      h = h || e === "cold-start" && i !== (await this.getCurrentAuthId());
      let f = g.modelsWithNoDefaultSwitch;
      const v = g.initialModel;
      let b = !1;
      const y = () => {
        Lv(this._storageService, "initialModelState", "applied");
      };
      if (await (async () => {
        if (!t) return;
        if (h || !ph(this._storageService, "modelNudgesEnabled")) {
          y();
          return;
        }
        if (u6S({
          isByok: u.isByok,
          isGlobalPlaceholder: s,
          isSelectedComposerPlaceholder: u.isInitialModelPlaceholder
        })) {
          y();
          return;
        }
        if (c !== uTe.FIRST_OPEN) {
          b = l !== void 0;
          return;
        }
        if (!v?.modelId) {
          y();
          return;
        }
        const E = v.modelId;
        if (E === "default") {
          y();
          return;
        }
        if (this._modelConfigService.getAvailableDefaultModels().length <= 1) {
          b = !0;
          return;
        }
        const A = this.resolveInitialModelId(E),
          M = async () => {
            const Z = this._modelConfigService.getStoredModelConfig("composer");
            if (!W6n(Z)) return Z;
            const X = await this.getSelectedComposerModelConfigForStartupModelSwitch();
            if (X && !W6n(X)) return X;
          },
          D = Z => {
            y(), this._structuredLogService.info("composer", "Skipped initial composer model because composer already has a persisted model selection", {
              currentModel: Z.modelName,
              maxMode: String(Z.maxMode),
              initialModel: E
            });
          };
        A !== "default" && !f.includes(A) && (f = [...f, A]);
        const L = await M();
        if (L) {
          D(L);
          return;
        }
        const O = this.resolveInitialModelId("default");
        let F;
        try {
          const Z = await this.getValidatedInitialModelSelection(A, v.parameters ?? []);
          if (Z) F = Z;else if (O !== A) {
            const X = await this.getValidatedInitialModelSelection(O, []);
            X && (F = X);
          }
        } catch (Z) {
          b = !0, this._structuredLogService.warn("composer", "Failed to validate initial model", {
            error: Z instanceof Error ? Z.message : String(Z),
            model: E
          });
          return;
        }
        if (!F) {
          y(), this._structuredLogService.warn("composer", "Skipped initial model because no validated selection was available", {
            requestedModel: E,
            resolvedModel: A,
            fallbackModel: O
          });
          return;
        }
        const H = await M();
        if (H) {
          D(H);
          return;
        }
        if (!ph(this._storageService, "modelNudgesEnabled")) {
          y();
          return;
        }
        if (this._aiSettingsService.isModelDisabled(F.modelId)) {
          y();
          return;
        }
        const B = F.modelId,
          G = F.parameters,
          j = F.maxMode,
          q = {
            selectedModels: [{
              modelId: B,
              parameters: G
            }],
            maxMode: j
          };
        this._modelConfigService.setModelConfig("composer", q), this.syncInitialModelToSelectedComposerIfDefaultPlaceholder(q), Lv(this._storageService, "initialModelAppliedConfig", q), Lv(this._storageService, "initialModelNeedsGlassDraftSync", !0), y();
        const z = (v.parameters ?? []).map(Z => ({
            id: Z.id,
            value: Z.value
          })),
          Y = G.map(Z => ({
            id: Z.id,
            value: Z.value
          }));
        this._structuredLogService.info("composer", "Initial model applied", {
          appliedModel: B,
          resolvedModel: A,
          requestedModel: E,
          maxMode: String(j),
          requestedParameters: z,
          appliedParameters: Y,
          reason: "backend_initial_model"
        });
      })(), !h && c === uTe.REOPEN && g.applicationOpenModelSwitch && (await this.applyApplicationOpenModelSwitch(g.applicationOpenModelSwitch, u.requestedModel, i)), h = h || e === "cold-start" && i !== (await this.getCurrentAuthId()), !h) {
        if (b) try {
          await l?.release();
        } catch (E) {
          this._structuredLogService.warn("composer", "Failed to release deferred startup model opportunity", {
            error: E instanceof Error ? E.message : String(E)
          });
        }
        this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelsWithNoDefaultSwitch", f), this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelDefaultSwitchOnNewChat", g.shouldDefaultSwitchOnNewChat), this.checkLastDefaultModelNudge(g.nudgeDate, f, ph(this._storageService, "modelNudgesEnabled"));
      }
    }
    checkLastDefaultModelNudge(e, t, n = !0) {
      const i = this._modelConfigService.getModelConfig("composer").maxMode ?? !1;
      if (!n || i) {
        e !== "0" && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "lastDefaultModelNudge", e);
        return;
      }
      const r = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.lastDefaultModelNudge;
      if (e === "0") return;
      if (r !== void 0) {
        const o = parseInt(r, 10),
          a = parseInt(e, 10);
        if (!isNaN(o) && !isNaN(a)) {
          if (o >= a) return;
        } else return;
      }
      const s = this._modelConfigService.getStoredModelConfig("composer").modelName;
      t.includes(s) || (this._structuredLogService.info("composer", "Model nudged to default", {
        previousModel: s,
        reason: "default_model_nudge"
      }), this._modelConfigService.setModelConfig("composer", {
        modelName: "default"
      })), this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "lastDefaultModelNudge", e);
    }