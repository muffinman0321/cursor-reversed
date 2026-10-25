constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U) {
      super(), this._editorService = t, this.productService = e, this._workspaceContextService = n, this._cursorAuthenticationService = i, this._privateInferenceEnablementService = r, this._aiSettingsService = s, this._modelConfigService = o, this._aiErrorService = a, this._aiFileInfoService = l, this._storageService = c, this._reactiveStorageService = u, this._textModelService = d, this._instantiationService = h, this._cursorRulesService = p, this._adminSettingsService = f, this._composerDataService = g, this._aiClientService = _, this._structuredLogService = b, this._mcpService = y, this._analyticsService = S, this._aiGenerationRegistryService = k, this._localInferenceService = w, this._agentHostProviderService = T, this._shellEnvironmentService = I, this._loggerService = A, this._workspaceMetadataService = P, this._gitContextService = M, this._workbenchEnvironmentService = N, this._experimentService = O, this._experimentRefreshService = U, this.promptHistoryId = "aiService.prompts", this._defaultModelFetch = this._register(new MEt({
        cacheTtlMs: fJE,
        timeoutMs: gJE,
        getErrorBackoffMs: () => {}
      })), this._availableModelsFetch = this._register(new MEt({
        cacheTtlMs: vJE,
        timeoutMs: _JE,
        getErrorBackoffMs: () => {}
      })), this._backgroundComposerUserSettingsFetches = this._register(new DEt({
        cacheTtlMs: 0,
        timeoutMs: bJE,
        maxEntries: yJE,
        getErrorBackoffMs: () => {}
      })), this._privateInferenceDiscovery = this._register(new hJ()), this.completedStartupSessionClaims = new Set(), this.backgroundComposerInterceptor = () => ({}), this.inprogressAIGenerations = this._aiGenerationRegistryService.inprogressAIGenerations, this.streamingAbortControllers = this._aiGenerationRegistryService.streamingAbortControllers, this.uploadServerBackendClient = this._instantiationService.createInstance(gb, {
        service: jyb
      }), this.cmdKServerBackendClient = this._instantiationService.createInstance(gb, {
        service: SUn
      });
      const j = async () => {
        const $ = this.backgroundComposerInterceptor(),
          H = this._reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv ?? "prod";
        return (H === "dev" || H === "fullLocal") && ($["x-background-composer-env"] = H), $;
      };
      this.backgroundComposerServerBackendClient = this._instantiationService.createInstance(gb, {
        service: sQt,
        headerInjector: j
      }), this.backgroundComposerSyncBackendClient = this._instantiationService.createInstance(IWc, {
        service: sQt,
        headerInjector: j
      }), this.dashboardBackendClient = this._instantiationService.createInstance(gb, {
        service: Urn
      }), this.automationsBackendClient = this._instantiationService.createInstance(gb, {
        service: sbb
      }), this.customerEvalsBackendClient = this._register(this._instantiationService.createInstance(gb, {
        service: Dbb
      })), this.originBackendClient = this._instantiationService.createInstance(gb, {
        service: A1b
      }), this.healthServerBackendClient = this._instantiationService.createInstance(gb, {
        service: tyb
      }), this.previousPrompts = this.loadPrompts(), this._register(this._storageService.onWillSaveState(() => {
        this.savePrompts();
      })), this.trySeedCatalogFromOwnKey(), Rl.localMode && this._register(this._cursorAuthenticationService.onDidResolveTeamMembership(() => {
        this.refreshDefaultModels();
      })), this.watchPrivateInferenceCatalog();
    }
    getPastGenerations() {
      return this._aiGenerationRegistryService.getPastGenerations();
    }
    clearGenerationCache() {
      this._aiGenerationRegistryService.clearGenerationCache();
    }
    registerNewGeneration(t) {
      return this._aiGenerationRegistryService.registerNewGeneration(t);
    }
    async availableDocs(t) {
      return (await (await this.aiClient()).availableDocs(t, {
        headers: bh(xi())
      })).docs;
    }
    regionalBedrockId(t) {
      const e = this._reactiveStorageService.applicationUserPersistentStorage.bedrockState?.region || "";
      return !e || e.startsWith("us-") ? t : e.startsWith("ap-") ? t.replace("us.", "apac.") : e.startsWith("eu-") ? t.replace("us.", "eu.") : e.startsWith("ca-") ? t.replace("us.", "ca.") : t;
    }
    _isModelCatalogOwnKeyEnabled() {
      return this._storageService.getBoolean(E0r, -1, !1);
    }
    trySeedCatalogFromOwnKey() {
      if (!this._isModelCatalogOwnKeyEnabled()) return;
      const t = this._reactiveStorageService.applicationUserPersistentStorage.availableDefaultModels2 ?? [],
        e = hrs.availableDefaultModels2;
      if (!(t.length === 0 || t.length === e.length && JSON.stringify(t) === JSON.stringify(e))) return;
      const i = this._storageService.get(QYs, -1);
      if (!(!i || this._storageService.get(BEb, -1) !== void 0)) try {
        const r = JSON.parse(i);
        Array.isArray(r) && r.length > 0 && (this._reactiveStorageService.setApplicationUserPersistentStorage("availableDefaultModels2", r), this._lastAppliedCatalogSerialized = i);
      } catch {}
    }
    async refreshDefaultModels() {
      if (this.trySeedCatalogFromOwnKey(), !this._cursorAuthenticationService.isAuthenticated()) {
        this._aiSettingsService.handleAvailableModelsChange();
        return;
      }
      let t = xi();
      const e = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.userAddedModels ?? [],
        n = this._reactiveStorageService.applicationUserPersistentStorage.hasBedrockIamRole === !0,
        i = this._reactiveStorageService.applicationUserPersistentStorage.bedrockState;
      try {
        const r = await this.aiClient(),
          s = new KEr({
            isNightly: this.productService.version.includes("nightly"),
            excludeMaxNamedModels: !0,
            additionalModelNames: e,
            useModelParameters: !0,
            useReactModelPicker: !0,
            byokEnabled: this._reactiveStorageService.applicationUserPersistentStorage.useOpenAIKey === !0
          }),
          o = await this._availableModelsFetch.get(async () => ({
            response: await r.availableModels(s, {
              headers: bh(t)
            }),
            catalogRequestId: t
          }), {
            coalesceKey: JSON.stringify([this._cursorAuthenticationService.getCurrentAuthId(), this._cursorAuthenticationService.getTeamId(), this._cursorAuthenticationService.membershipType(), this._cursorAuthenticationService.subscriptionStatus(), s.toJsonString()])
          }),
          a = o.response;
        nYt(YEt.didReceiveAvailableModels), t = o.catalogRequestId;
        let l = a.models;
        const c = i?.region;
        c && !c.startsWith("us-") && (l = l.map(j => (j.name || "").startsWith("us.anthropic.") ? {
          ...j,
          name: this.regionalBedrockId(j.name || ""),
          serverModelName: this.regionalBedrockId(j.serverModelName || ""),
          clientDisplayName: this.regionalBedrockId(j.clientDisplayName || ""),
          inputboxShortModelName: this.regionalBedrockId(j.inputboxShortModelName || "")
        } : j));
        const u = l,
          d = j => {
            const $ = pJE({
              userAddedModels: e,
              returnedModels: u,
              effectiveModels: j,
              hasBedrockIamRole: n,
              useBedrock: i?.useBedrock === !0
            });
            return this._analyticsService.trackEvent("client.available_models_refresh", {
              outcome: "success",
              modelCount: u.length,
              isEmpty: u.length === 0,
              catalogRequestId: t,
              ...$.properties
            }), this._structuredLogService.info("transport", "Available models refresh completed", {
              catalogRequestId: t,
              modelCount: u.length,
              ...$.properties
            }), $.userAddedModelsToRemove;
          },
          h = await this.fetchLocalProviderModelEnrichment(),
          p = this._reactiveStorageService.applicationUserPersistentStorage.localProviderModelIds ?? [];
        let f = Rl.localMode ? p : [],
          g = [],
          _ = !1;
        if (Rl.localMode && (await this._experimentRefreshService.whenStartupRefreshComplete(), await this._experimentRefreshService.whenAuthChangeRefreshComplete(), this._cursorAuthenticationService.getTeamId() === void 0 && !this._cursorAuthenticationService.hasResolvedTeamMembership() && (await this.whenTeamMembershipResolved(kJE))), this._modelConfigService.isPrivateInferenceMode()) {
          const j = d(this._modelConfigService.getAvailableDefaultModels());
          this._modelConfigService.triggerParameterizedModelConfigMigration(), this.persistFeatureModelConfigs(a), this.removeDuplicateUserAddedModels(e, j), this._aiSettingsService.handleAvailableModelsChange();
          return;
        }
        const b = h.pickerModels ?? [];
        if (Rl.localMode) {
          let j = !1;
          if (h.succeeded && b.length > 0) {
            const $ = this.deserializePickerModels(b);
            $.length > 0 && (l = this.rankLocalPickerModelsByBackendCatalog($, u), f = h.allProviderModelIds, g = $.map(H => H.name), _ = !0, j = !0, this.reportLocalProviderReasoningDrift(h.unsupportedReasoningModelIds ?? []));
          }
          if (!j) {
            const $ = this._reactiveStorageService.applicationUserPersistentStorage.availableDefaultModels2;
            if ($ !== void 0 && $.length > 0) l = $;else {
              d(l);
              return;
            }
          }
        }
        const y = d(l);
        l = l.map(j => Kfn(j)), Am(() => {
          this.persistAvailableDefaultModels(l), this._reactiveStorageService.setApplicationUserPersistentStorage("modelPickerDisplayConfiguration", Er0(a.displayConfiguration)), this._reactiveStorageService.setApplicationUserPersistentStorage("experimentalModelId", a.experimentalModelId || void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("experimentalModelDisplayName", a.experimentalModelDisplayName || void 0), Rl.localMode && _ && (this._reactiveStorageService.setApplicationUserPersistentStorage("localProviderModelIds", f), this._reactiveStorageService.setApplicationUserPersistentStorage("localProviderAgentModelIds", g));
        }), this._modelConfigService.triggerParameterizedModelConfigMigration(), this.persistFeatureModelConfigs(a), this.removeDuplicateUserAddedModels(e, y);
        const S = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled ?? [],
          k = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled ?? [],
          w = l.map(j => j.name),
          T = Q30(S);
        let I = k.filter(j => w.includes(j));
        if (Rl.localMode) {
          const j = pns(l, f),
            $ = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.lastReconciledLatestComposerModelId;
          j !== void 0 && j !== $ && (I.includes(j) && (I = I.filter(H => H !== j)), this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "lastReconciledLatestComposerModelId", j));
        }
        T.length !== S.length && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideEnabled", T), I.length !== k.length && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideDisabled", I);
        const A = await this._defaultModelFetch.get(() => r.getDefaultModel(new _zo(), {
            headers: bh(xi())
          }), {
            coalesceKey: JSON.stringify([this._cursorAuthenticationService.getCurrentAuthId(), this._cursorAuthenticationService.getTeamId()])
          }),
          P = A.model,
          M = A.thinkingModel,
          N = parseInt(A.nextDefaultSetDate ?? "0", 10),
          O = parseInt(this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.lastDefaultModelSetDate ?? "0", 10);
        if (O === 0 || N > O) {
          const j = Rl.localMode ? ixn(l, f) : l.map(K => K.name),
            $ = Rl.localMode ? pns(l, f) : void 0,
            H = mns(P, j, $) ?? P,
            W = mns(M, j, $) ?? M;
          (await this.setDefaultModel(W, H, A.maxMode, l, f)) && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "lastDefaultModelSetDate", A.nextDefaultSetDate && A.nextDefaultSetDate !== "0" ? A.nextDefaultSetDate : Date.now().toString());
        }
        Rl.localMode && this.applyLocalModeLatestComposerModelSelection(l, f), this._modelConfigService.updateModelUsageOnCatalogRefresh(a.disableUnusedModelsAfterNHours);
      } catch (r) {
        console.error("Error refreshing default models:", r);
        const s = r instanceof Ts ? tr[r.code] : r instanceof Error ? r.name : void 0,
          o = r instanceof Error ? r.message : String(r);
        this._analyticsService.trackEvent("client.available_models_refresh", {
          outcome: "error",
          modelCount: 0,
          isEmpty: !0,
          catalogRequestId: t,
          bedrockRequestedModelCount: e.filter(Bsn).length,
          bedrockReturnedModelCount: 0,
          bedrockPrunedModelCount: 0,
          hasBedrockIamRole: n,
          useBedrock: i?.useBedrock === !0,
          errorCode: s,
          errorMessage: o
        }), this._structuredLogService.error("transport", "Available models refresh failed", r, {
          catalogRequestId: t,
          bedrockRequestedModelCount: e.filter(Bsn).length,
          hasBedrockIamRole: n,
          useBedrock: i?.useBedrock === !0,
          errorCode: s
        });
      }
      this._aiSettingsService.handleAvailableModelsChange();
    }
    persistFeatureModelConfigs(t) {
      this._reactiveStorageService.setApplicationUserPersistentStorage("featureModelConfigs", {
        composer: t.composerModelConfig ?? gat.composer,
        cmdK: t.cmdKModelConfig ?? gat.cmdK,
        backgroundComposer: t.backgroundComposerModelConfig ?? gat.backgroundComposer,
        planExecution: t.planExecutionModelConfig ?? gat.planExecution,
        spec: t.specModelConfig ?? gat.spec,
        deepSearch: t.deepSearchModelConfig ?? gat.deepSearch,
        quickAgent: t.quickAgentModelConfig ?? gat.quickAgent
      });
    }
    removeDuplicateUserAddedModels(t, e) {
      e.length > 0 && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "userAddedModels", t.filter(n => !e.includes(n)));
    }
    watchPrivateInferenceCatalog() {
      this._privateInferenceEnablementService.enablement === "enabled" && (this._modelConfigService.setPrivateInferenceCatalog({
        kind: "loading"
      }), this._register(this._agentHostProviderService.onDidChangeRegistration(() => this.discoverPrivateInferenceCatalog())), this._register(this._agentHostProviderService.onDidChangePrivateInferenceCatalog(() => this.discoverPrivateInferenceCatalog())), this.discoverPrivateInferenceCatalog());
    }
    discoverPrivateInferenceCatalog() {
      this._privateInferenceDiscovery.invalidate(), this._agentHostProviderService.hasProvider() && this._privateInferenceDiscovery.run(async t => {
        let e;
        try {
          const n = await this._agentHostProviderService.fetchPrivateInferenceCatalog();
          e = n === void 0 ? UEb : n.waitingForGateway === !0 ? SJE : {
            kind: "ready",
            ...cJE(this.deserializePickerModels(n.pickerModels).map(i => Kfn(i)), n.defaultModelId),
            configError: n.configError
          };
        } catch (n) {
          this._structuredLogService.warn("transport", "Private Inference catalog discovery failed", {
            error: n instanceof Error ? n.message : String(n)
          }), e = UEb;
        }
        t.throwIfStale(), this._modelConfigService.setPrivateInferenceCatalog(e), this._aiSettingsService.handleAvailableModelsChange();
      }).catch(t => {
        Ra(t) || this._structuredLogService.warn("transport", "Private Inference catalog discovery failed", {
          error: t instanceof Error ? t.message : String(t)
        });
      });
    }
    async whenTeamMembershipResolved(t) {
      const e = new Pt();
      try {
        const n = new Promise(i => {
          e.add(this._cursorAuthenticationService.onDidResolveTeamMembership(() => i())), this._cursorAuthenticationService.hasResolvedTeamMembership() && i();
        });
        await Xd(n, t);
      } finally {
        e.dispose();
      }
    }
    persistAvailableDefaultModels(t) {
      this.persistAvailableDefaultModelsRows(t), this._storageService.remove(BEb, -1), this._isModelCatalogOwnKeyEnabled() || this._storageService.remove(QYs, -1);
    }
    persistAvailableDefaultModelsRows(t) {
      if (!this._isModelCatalogOwnKeyEnabled()) {
        this._reactiveStorageService.setApplicationUserPersistentStorage("availableDefaultModels2", t);
        return;
      }
      const e = JSON.stringify(t);
      e !== this._lastAppliedCatalogSerialized && (this._reactiveStorageService.setApplicationUserPersistentStorage("availableDefaultModels2", t), this._lastAppliedCatalogSerialized = e), e !== this._storageService.get(QYs, -1) && this._storageService.store(QYs, e, -1, 1);
    }
    async getValidatedDefaultModel({
      thinkingModel: t,
      model: e,
      models: n,
      localProviderModelIds: i = [],
      logInvalidModel: r = !0
    }) {
      const s = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled;
      await this._adminSettingsService.getLatest();
      const o = c => {
        const u = n.find(d => d.name === c);
        return !u || Rl.localMode && i.length > 0 && !CYm(u, i) || s?.includes(c) ? !1 : !wzt(u, d => this._adminSettingsService.isModelBlocked(d));
      };
      if (!!!(e && o(e))) {
        r && console.log("[getValidatedDefaultModel] Main model validation failed", {
          model: e,
          availableModels: n.map(c => c.name),
          disabledModels: s
        });
        return;
      }
      return t !== "" && o(t) ? t : e;
    }
    async getValidatedInitialModelSelection(t, e) {
      return await this._adminSettingsService.getLatest(), iJE({
        modelId: t,
        parameters: e,
        availableModels: this._modelConfigService.getAvailableDefaultModels(),
        disabledModels: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled,
        isModelBlocked: n => this._adminSettingsService.isModelBlocked(n)
      });
    }
    syncInitialModelToSelectedComposerIfDefaultPlaceholder(t) {
      const e = this._composerDataService.selectedComposerHandle,
        n = e?.data.modelConfig;
      !e || !vlt(n) || this._modelConfigService.setModelConfigForComposer(e, t, "composer", {
        updateGlobalConfig: !1
      });
    }
    async applyApplicationOpenModelSwitch(t, e, n) {
      const i = t.targetModel;
      if (!t.nudgeId || !i?.modelId) return;
      if (!Lh(this._storageService, "modelNudgesEnabled")) {
        gg(this._storageService, "applicationOpenRecentComposerModelSwitch", null), this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: t.nudgeId,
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
          nudgeId: t.nudgeId,
          skipReason: "target_unavailable_or_blocked"
        });
        return;
      }
      if (n !== void 0 && !this._experimentService.canEvaluateExperimentParamForIdentity(n, VVi, "enabled") && (await this._experimentRefreshService.whenStartupRefreshComplete(), await this._experimentRefreshService.whenAuthChangeRefreshComplete()), n === void 0 || n !== (await this.getCurrentAuthId())) {
        this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: t.nudgeId,
          skipReason: "auth_changed"
        });
        return;
      }
      const s = lJE({
        currentDefaultConfig: this.getModelConfigForNudge(this._modelConfigService.getStoredModelConfig("composer")),
        source: e,
        target: r,
        modelConfigService: this._modelConfigService
      });
      if (s.kind === "source_changed") {
        gg(this._storageService, "applicationOpenRecentComposerModelSwitch", null), this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: t.nudgeId,
          skipReason: "source_changed"
        });
        return;
      }
      if (s.kind === "already_on_target") {
        this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: t.nudgeId,
          skipReason: "already_on_target"
        });
        return;
      }
      if (!Lh(this._storageService, "modelNudgesEnabled")) {
        gg(this._storageService, "applicationOpenRecentComposerModelSwitch", null), this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: t.nudgeId,
          skipReason: "user_opt_out"
        });
        return;
      }
      if (this._aiSettingsService.isModelDisabled(r.modelId)) {
        gg(this._storageService, "applicationOpenRecentComposerModelSwitch", null), this._analyticsService.trackEvent("model_nudge.skipped", {
          nudgeId: t.nudgeId,
          skipReason: "model_disabled"
        });
        return;
      }
      this._analyticsService.trackEvent("model_nudge.received", {
        nudgeId: t.nudgeId,
        experimentName: t.experimentName,
        uiVariant: "silentSwitch",
        targetModel: r.modelId
      }), this._modelConfigService.setModelConfig("composer", s.nextModelConfig);
      const o = this._workbenchEnvironmentService.isGlass && n3f({
        gateEnabled: this._experimentService.checkFeatureGate(NEb, {
          disableExposureLog: !1
        }),
        experimentName: t.experimentName
      });
      gg(this._storageService, "applicationOpenModelAppliedConfig", s.nextModelConfig), gg(this._storageService, "applicationOpenModelNeedsGlassDraftSync", !o);
      const a = n,
        l = a !== void 0 && this._experimentService.canEvaluateExperimentParamForIdentity(a, VVi, "enabled"),
        c = l && this._experimentService.getExperimentParam(VVi, "enabled", {
          disableExposureLog: !1
        });
      this._structuredLogService.info("composer", "Evaluated application-open recent composer model switch", {
        nudgeId: t.nudgeId,
        experimentIdentityAvailable: a !== void 0,
        canEvaluateExperiment: l,
        switchRecentComposers: c,
        targetModel: r.modelId
      }), gg(this._storageService, "applicationOpenRecentComposerModelSwitch", c ? {
        authId: n,
        surface: this._workbenchEnvironmentService.isGlass ? "glass" : "ide",
        nudgeId: t.nudgeId,
        experimentName: t.experimentName,
        targetModelConfig: s.nextModelConfig,
        pendingAgentIds: null
      } : null), this._analyticsService.trackEvent("model_nudge.applied", {
        nudgeId: t.nudgeId,
        previousModel: s.previousModel,
        targetModel: r.modelId,
        trigger: "silent"
      });
    }
    async getCurrentAuthId() {
      const t = await this._cursorAuthenticationService.getAccessToken();
      if (t) return this._cursorAuthenticationService.getAuthIdFromToken(t);
    }
    async claimStartupSession(t) {
      const e = this._storageService.get(kea, -1),
        n = this._storageService.get(wea, -1);
      if (!e) {
        if (!t) return;
        const a = `${FEb}:local-first-open`;
        return this.completedStartupSessionClaims.has(a) ? void 0 : (this.completedStartupSessionClaims.add(a), {
          release: async () => {
            this.completedStartupSessionClaims.delete(a);
          }
        });
      }
      if (!t && (!n || e === n)) return;
      const i = FEb,
        r = `${i}:${e}`;
      if (this.completedStartupSessionClaims.has(r)) return;
      const s = await this._storageService.cursorDiskKVGet(i);
      if (s === e) {
        this.completedStartupSessionClaims.add(r);
        return;
      }
      if (s === void 0 ? await this._storageService.cursorDiskKVSetIfAbsent(i, e) : await this._storageService.cursorDiskKVReplaceIfEquals(i, s, e)) return this.completedStartupSessionClaims.add(r), {
        release: async () => {
          if (this.completedStartupSessionClaims.delete(r), s === void 0) {
            await this._storageService.cursorDiskKVDelete(i, e);
            return;
          }
          await this._storageService.cursorDiskKVReplaceIfEquals(i, e, s);
        }
      };
    }
    async getSelectedComposerModelConfigForStartupModelSwitch() {
      const t = this._composerDataService.selectedComposerHandle;
      if (t) return t.data.modelConfig;
      const e = this._composerDataService.selectedComposerIdIfAvailable;
      if (e) try {
        return await this._composerDataService.peekComposerModelConfig(e);
      } catch (n) {
        this._structuredLogService.warn("composer", "Failed to load selected composer for application-open model switch", {
          error: n instanceof Error ? n.message : String(n),
          composerId: e
        });
        return;
      }
    }
    getStartupRequestedModel(t) {
      const e = this.getModelConfigForNudge(t),
        n = e.selectedModels?.[0],
        i = n?.modelId ?? e.modelName,
        r = this._modelConfigService.resolveModelNameToCatalog(i) ?? i,
        s = this._modelConfigService.resolveModelParametersForSubmission(r, n?.parameters, e.maxMode);
      return {
        requestedModel: new mD({
          modelId: r,
          maxMode: e.maxMode,
          parameters: s.map(o => new F3({
            id: o.id,
            value: o.value
          }))
        }),
        isByok: rYt(i, this._reactiveStorageService.applicationUserPersistentStorage),
        isInitialModelPlaceholder: vlt(e),
        isSwitchSourceEligible: xWc(e)
      };
    }
    getModelConfigForNudge(t) {
      const n = this._reactiveStorageService.applicationUserPersistentStorage.hasTokenBasedPricing === !0;
      return LEb(t, n);
    }
    async getCurrentStartupRequestedModel() {
      const t = await this.getSelectedComposerModelConfigForStartupModelSwitch();
      return this.getStartupRequestedModel(t ?? this._modelConfigService.getStoredModelConfig("composer"));
    }
    getApplicationOpenRequestedModel() {
      return this.getStartupRequestedModel(this._modelConfigService.getStoredModelConfig("composer"));
    }
    resolveInitialModelId(t) {
      return t !== "default" ? this._modelConfigService.resolveModelNameToCatalog(t) : "default";
    }
    async setDefaultModel(t, e, n, i, r = []) {
      const s = await this.getValidatedDefaultModel({
        thinkingModel: t,
        model: e,
        models: i,
        localProviderModelIds: r
      });
      if (!s) return !1;
      const o = (await this.getValidatedDefaultModel({
        thinkingModel: "",
        model: e,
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
    performDefaultModelRequest(t = "unspecified") {
      if (this.defaultModelRequestInFlight) return t === "cold-start" && this.defaultModelRequestInFlightTrigger !== "cold-start" ? this.defaultModelRequestInFlight.then(() => this.performDefaultModelRequest("cold-start"), () => this.performDefaultModelRequest("cold-start")) : this.defaultModelRequestInFlight;
      const n = this.performDefaultModelRequestOnce(t).finally(() => {
        this.defaultModelRequestInFlight === n && (this.defaultModelRequestInFlight = void 0, this.defaultModelRequestInFlightTrigger = void 0);
      });
      return this.defaultModelRequestInFlight = n, this.defaultModelRequestInFlightTrigger = t, n;
    }
    async performDefaultModelRequestOnce(t) {
      if (!this._cursorAuthenticationService.isAuthenticated()) return;
      const e = Lh(this._storageService, "initialModelState") === "pending",
        n = Lh(this._storageService, "modelNudgesEnabled"),
        i = t === "cold-start" ? await this.getCurrentAuthId() : void 0,
        r = e ? await this.getCurrentStartupRequestedModel() : void 0,
        s = vlt(this._modelConfigService.getStoredModelConfig("composer")),
        o = this._modelConfigService.getAvailableDefaultModels().length > 1,
        a = sJE({
          hasPendingInitialModel: e,
          isGlobalPlaceholder: s,
          isSelectedComposerPlaceholder: r?.isInitialModelPlaceholder ?? !1,
          isCatalogReady: o
        });
      let l = g6e.UNSPECIFIED,
        c;
      if (i !== void 0 && rJE({
        trigger: t,
        modelNudgesEnabled: n
      })) try {
        c = await this.claimStartupSession(e);
      } catch (S) {
        this._structuredLogService.warn("composer", "Failed to claim application-open model opportunity", {
          error: S instanceof Error ? S.message : String(S)
        });
      }
      c && (a ? l = g6e.FIRST_OPEN : e || (l = g6e.REOPEN));
      const u = l === g6e.REOPEN ? this.getApplicationOpenRequestedModel() : r ?? (await this.getCurrentStartupRequestedModel());
      (u.isByok || l === g6e.REOPEN && !u.isSwitchSourceEligible) && (l = g6e.UNSPECIFIED);
      let d = t === "cold-start" && i !== (await this.getCurrentAuthId());
      d && (l = g6e.UNSPECIFIED);
      const h = await this.aiClient();
      let p;
      try {
        p = await h.getDefaultModelNudgeData(new gzo({
          startupOpportunity: l,
          currentModel: u.requestedModel
        }), {
          headers: bh(xi())
        });
      } catch (S) {
        try {
          await c?.release();
        } catch (k) {
          this._structuredLogService.warn("composer", "Failed to release application-open model opportunity", {
            error: k instanceof Error ? k.message : String(k)
          });
        }
        throw S;
      }
      d = d || t === "cold-start" && i !== (await this.getCurrentAuthId());
      let f = p.modelsWithNoDefaultSwitch;
      const g = p.initialModel;
      let _ = !1;
      const b = () => {
        gg(this._storageService, "initialModelState", "applied");
      };
      if (await (async () => {
        if (!e) return;
        if (d || !Lh(this._storageService, "modelNudgesEnabled")) {
          b();
          return;
        }
        if (oJE({
          isByok: u.isByok,
          isGlobalPlaceholder: s,
          isSelectedComposerPlaceholder: u.isInitialModelPlaceholder
        })) {
          b();
          return;
        }
        if (l !== g6e.FIRST_OPEN) {
          _ = c !== void 0;
          return;
        }
        if (!g?.modelId) {
          b();
          return;
        }
        const S = g.modelId;
        if (S === "default") {
          b();
          return;
        }
        if (this._modelConfigService.getAvailableDefaultModels().length <= 1) {
          _ = !0;
          return;
        }
        const w = this.resolveInitialModelId(S),
          T = async () => {
            const z = this._modelConfigService.getStoredModelConfig("composer");
            if (!vlt(z)) return z;
            const K = await this.getSelectedComposerModelConfigForStartupModelSwitch();
            if (K && !vlt(K)) return K;
          },
          I = z => {
            b(), this._structuredLogService.info("composer", "Skipped initial composer model because composer already has a persisted model selection", {
              currentModel: z.modelName,
              maxMode: String(z.maxMode),
              initialModel: S
            });
          };
        w !== "default" && !f.includes(w) && (f = [...f, w]);
        const A = await T();
        if (A) {
          I(A);
          return;
        }
        const P = this.resolveInitialModelId("default");
        let M;
        try {
          const z = await this.getValidatedInitialModelSelection(w, g.parameters ?? []);
          if (z) M = z;else if (P !== w) {
            const K = await this.getValidatedInitialModelSelection(P, []);
            K && (M = K);
          }
        } catch (z) {
          _ = !0, this._structuredLogService.warn("composer", "Failed to validate initial model", {
            error: z instanceof Error ? z.message : String(z),
            model: S
          });
          return;
        }
        if (!M) {
          b(), this._structuredLogService.warn("composer", "Skipped initial model because no validated selection was available", {
            requestedModel: S,
            resolvedModel: w,
            fallbackModel: P
          });
          return;
        }
        const N = await T();
        if (N) {
          I(N);
          return;
        }
        if (!Lh(this._storageService, "modelNudgesEnabled")) {
          b();
          return;
        }
        if (this._aiSettingsService.isModelDisabled(M.modelId)) {
          b();
          return;
        }
        const O = M.modelId,
          U = M.parameters,
          j = M.maxMode,
          $ = {
            selectedModels: [{
              modelId: O,
              parameters: U
            }],
            maxMode: j
          };
        this._modelConfigService.setModelConfig("composer", $), this.syncInitialModelToSelectedComposerIfDefaultPlaceholder($), gg(this._storageService, "initialModelAppliedConfig", $), gg(this._storageService, "initialModelNeedsGlassDraftSync", !0), b();
        const H = (g.parameters ?? []).map(z => ({
            id: z.id,
            value: z.value
          })),
          W = U.map(z => ({
            id: z.id,
            value: z.value
          }));
        this._structuredLogService.info("composer", "Initial model applied", {
          appliedModel: O,
          resolvedModel: w,
          requestedModel: S,
          maxMode: String(j),
          requestedParameters: H,
          appliedParameters: W,
          reason: "backend_initial_model"
        });
      })(), !d && l === g6e.REOPEN && p.applicationOpenModelSwitch && (await this.applyApplicationOpenModelSwitch(p.applicationOpenModelSwitch, u.requestedModel, i)), d = d || t === "cold-start" && i !== (await this.getCurrentAuthId()), !d) {
        if (_) try {
          await c?.release();
        } catch (S) {
          this._structuredLogService.warn("composer", "Failed to release deferred startup model opportunity", {
            error: S instanceof Error ? S.message : String(S)
          });
        }
        this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelsWithNoDefaultSwitch", f), this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelDefaultSwitchOnNewChat", p.shouldDefaultSwitchOnNewChat), this.checkLastDefaultModelNudge(p.nudgeDate, f, Lh(this._storageService, "modelNudgesEnabled"));
      }
    }
    checkLastDefaultModelNudge(t, e, n = !0) {
      const i = this._modelConfigService.getModelConfig("composer").maxMode ?? !1;
      if (!n || i) {
        t !== "0" && this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "lastDefaultModelNudge", t);
        return;
      }
      const r = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.lastDefaultModelNudge;
      if (t === "0") return;
      if (r !== void 0) {
        const o = parseInt(r, 10),
          a = parseInt(t, 10);
        if (!isNaN(o) && !isNaN(a)) {
          if (o >= a) return;
        } else return;
      }
      const s = this._modelConfigService.getStoredModelConfig("composer").modelName;
      e.includes(s) || (this._structuredLogService.info("composer", "Model nudged to default", {
        previousModel: s,
        reason: "default_model_nudge"
      }), this._modelConfigService.setModelConfig("composer", {
        modelName: "default"
      })), this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "lastDefaultModelNudge", t);
    }