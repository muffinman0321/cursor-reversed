var LE,
  sDf,
  x_l,
  oDf,
  aDf,
  nhs,
  ihs,
  NA = L({
    "aiSettingsService.js"() {
      "use strict";

      E(), ba(), Ve(), ss(), ds(), Un(), kt(), ED(), Gs(), Ja(), Hm(), er(), Rs(), kc(), s_(), qvl(), qt(), cM(), zbe(), Jy(), _i(), D1(), Rt(), B4e(), qf(), Yy(), wu(), _J(), jm(), Hl(), xie(), nme(), zx(), bs(), ao(), Iv(), g1(), C2(), iS(), cMe(), BZa(), ym(), rxn(), LE = Qn("AISettingsService"), sDf = "glass.cursorai.action.switchToModelSlugInGlass", x_l = async (t, e, n, i, r) => {
        e.setModelConfig("composer", t), r.isVisible("workbench.parts.auxiliarybar") || r.setPartHidden(!1, "workbench.parts.auxiliarybar");
        let s = n.selectedComposerId;
        if (s ? await i.openComposer({
          type: "local",
          id: s
        }) : (await i.createNewComposer(), s = n.selectedComposerId), s) {
          const o = await n.getComposerHandleById(s);
          o && e.setModelConfigForComposer(o, t);
        }
      }, oDf = (t, e, n) => e.includes(t) ? t : n?.get(t) ?? t, aDf = t => {
        const {
            modelConfigService: e,
            availableModels: n,
            catalogModels: i,
            specificModelField: r,
            legacySlugMap: s,
            structuredLogService: o,
            localProviderModelIds: a = [],
            isModelBlocked: l = () => !1,
            isAutoSmartCostMigrationEnabled: c = () => !1
          } = t,
          u = e.getStoredModelConfig(r);
        if (u === null) return {
          modelName: "default",
          maxMode: !1
        };
        const d = u.modelName,
          h = OZa({
            modelConfig: u,
            catalogModels: i,
            availableModelIds: n,
            isModelBlocked: l,
            isMigrationEnabled: c
          });
        if (h !== u) return e.setModelConfig(r, PYm({
          currentModelConfig: u,
          migratedModelConfig: h
        })), h;
        if (d === "default") return u;
        const p = d.split(",").map(_ => _.trim()).filter(_ => _.length > 0),
          f = p.map(_ => oDf(_, n, s));
        if (!(f.length > 0 && f.every(_ => n.includes(_)))) {
          if (n.length === 0 || r === "background-composer") return u;
          if (Rl.localMode && r === "composer") {
            const A = e.getAvailableDefaultModels().filter(U => !wzt(U, l)),
              P = a.length > 0 ? ixn(A, a) : n.filter(U => !l(U)),
              M = pns(A, a),
              N = mns(d, P, M),
              O = p.every(U => U === "default" || TYm(U));
            if (N !== void 0 && O && !l(N)) {
              const U = {
                ...u,
                modelName: N,
                maxMode: u.maxMode ?? !1,
                selectedModels: [{
                  modelId: N,
                  parameters: u.selectedModels?.[0]?.parameters ?? []
                }]
              };
              return e.setModelConfig(r, U), U;
            }
          }
          const _ = f.filter(A => n.includes(A) && !l(A)),
            b = n.find(A => !l(A)),
            y = _.length > 0 ? _.join(",") : b ?? "default",
            S = _.length > 0 ? "partial_filter" : "complete_fallback",
            k = p.filter(A => n.includes(A)).length,
            w = f.filter(A => n.includes(A)).length,
            T = p.reduce((A, P, M) => f[M] !== P ? A + 1 : A, 0);
          o.warn("composer", "Model reset by fixUnavailable", {
            subkey: "fix_unavailable_model_reset",
            surface: r,
            previousModel: d,
            newModel: y,
            availableModelCount: String(n.length),
            availableModels: n.join(","),
            fallbackMode: S,
            previousModelTokenCount: String(p.length),
            directlyAvailableCount: String(k),
            resolvedAvailableCount: String(w),
            legacySlugMapHits: String(T)
          });
          const I = {
            modelName: y,
            maxMode: !1
          };
          return e.setModelConfig(r, I), I;
        }
        if (f.some((_, b) => _ !== p[b])) {
          const _ = {
            ...u,
            modelName: f.join(",")
          };
          return e.setModelConfig(r, _), _;
        }
        return u;
      }, nhs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this.storageService = t, this.reactiveStorageService = e, this.cursorAuthenticationService = n, this.adminSettingsService = i, this.experimentService = r, this.modelConfigService = s, this.uiOverlayService = o, this.devConsoleService = a, this.structuredLogService = l, this.storageId = "aisettings.service", this._onDidChangeUseOpenAIKey = this._register(new Ze()), this.getLastSingleModelPreference = c => this.getLastSingleModelPreferenceState()[c], this.setLastSingleModelPreference = (c, u) => {
            const d = this.getLastSingleModelPreferenceState();
            if (!u || u === "") {
              d[c] !== void 0 && (delete d[c], this.lastSingleModelPreference.set(JSON.stringify(d), void 0));
              return;
            }
            d[c] !== u && (d[c] = u, this.lastSingleModelPreference.set(JSON.stringify(d), void 0));
          }, this.saveData = () => {}, this.loadData = () => {
            if (this.reactiveStorageService.applicationUserPersistentStorage.havePerformedSettingsServiceMigration !== !0) {
              this.reactiveStorageService.setApplicationUserPersistentStorage("havePerformedSettingsServiceMigration", !0);
              const c = this.storageService.get(this.storageId, -1);
              if (c) {
                const u = JSON.parse(c);
                u.useOpenAIKey !== void 0 && this.reactiveStorageService.setApplicationUserPersistentStorage("useOpenAIKey", u.useOpenAIKey), u.availableModels !== void 0 && this.reactiveStorageService.setApplicationUserPersistentStorage("availableAPIKeyModels", u.availableModels), u.noStorageMode !== void 0 && this.reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", u.noStorageMode || this.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE && this.cursorAuthenticationService.shouldHaveGhostModeFromEnterprise().privacyModeForced);
              }
            }
          }, this.getUseOpenAIKey = () => this.reactiveStorageService.applicationUserPersistentStorage.useOpenAIKey ?? !1, this.enableModel = c => {
            this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled?.includes(c) && this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideDisabled", this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled.filter(u => u !== c)), this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled?.includes(c) || this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideEnabled", [...(this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled ?? []), c]), this._didChangeAvailableModels();
          }, this.addUserAddedModel = c => {
            this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.userAddedModels?.includes(c) || (this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "userAddedModels", [...(this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.userAddedModels ?? []), c]), this._didChangeAvailableModels());
          }, this.removeUserAddedModel = c => {
            !this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.userAddedModels?.includes(c) && this.isDefaultModel(c) || (this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "userAddedModels", this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.userAddedModels?.filter(u => u !== c) ?? []), this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideEnabled", this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled?.filter(u => u !== c) ?? []), this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideDisabled", this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled?.filter(u => u !== c) ?? []), this._didChangeAvailableModels());
          }, this.isDefaultModel = c => this.modelConfigService.getAvailableDefaultModels().filter(d => !d.isLongContextOnly).map(d => d.name).includes(c), this.isUserAddedModel = c => this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.userAddedModels?.includes(c) ?? !1, this.removeModel = c => {
            this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled?.includes(c) && this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideEnabled", this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled.filter(u => u !== c)), this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled?.includes(c) && this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideDisabled", this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled.filter(u => u !== c)), this._didChangeAvailableModels();
          }, this.disableModel = c => {
            this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled?.includes(c) && this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideEnabled", this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled.filter(u => u !== c)), this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled?.includes(c) || this.reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "modelOverrideDisabled", [...(this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled ?? []), c]), this._didChangeAvailableModels();
          }, this.getAllPotentialModelsReactiveWithStatus = () => {
            const c = d => ({
              name: d.name,
              clientDisplayName: d.clientDisplayName ?? d.name,
              serverModelName: d.serverModelName ?? d.name,
              status: d.degradationStatus ?? Syt.UNSPECIFIED,
              price: d.price,
              tooltipData: d.tooltipData,
              supportsMaxMode: d.supportsMaxMode,
              tooltipDataForMaxMode: d.tooltipDataForMaxMode,
              isRecommendedForBackgroundComposer: d.isRecommendedForBackgroundComposer,
              supportsSandboxing: d.supportsSandboxing,
              inputboxShortModelName: d.inputboxShortModelName,
              backgroundComposerSortOrder: d.backgroundComposerSortOrder,
              variants: d.variants,
              namedModelSectionIndex: d.namedModelSectionIndex,
              tagline: d.tagline,
              visibleInRoutedModelView: d.visibleInRoutedModelView
            });
            return this.modelConfigService.getAvailableDefaultModels().filter(d => !d.isLongContextOnly && !this.getHardcodedLongContextOnlyModelNames().includes(d.name)).map(d => c(d));
          }, this.isModelDisabled = c => this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled?.includes(c) === !0, this.useOpenAIKeyListeners = [], this.availableModelsListeners = [], this.popupListeners = [], this.closePopupListeners = [], this.addOpenAIKeyListener = c => {
            this.useOpenAIKeyListeners.push(c);
          }, this.removeOpenAIKeyListener = c => {
            this.useOpenAIKeyListeners = this.useOpenAIKeyListeners.filter(u => u !== c);
          }, this.addAvailableModelsListener = c => {
            this.availableModelsListeners.push(c);
          }, this.removeAvailableModelsListener = c => {
            this.availableModelsListeners = this.availableModelsListeners.filter(u => u !== c);
          }, this.onDidChangeUseOpenAIKey = this._onDidChangeUseOpenAIKey.event, this.addPopupListener = c => {
            this.popupListeners.push(c);
          }, this.addClosePopupListener = c => {
            this.closePopupListeners.push(c);
          }, this.removeClosePopupListener = c => {
            this.closePopupListeners = this.closePopupListeners.filter(u => u !== c);
          }, this.settingsDismissedOpenAIKeyWarning = this._register(tp(this.storageService, "settingsDismissedOpenAIKeyWarning")), this.settingsDismissedClaudeKeyWarning = this._register(tp(this.storageService, "settingsDismissedClaudeKeyWarning")), this.settingsDismissedGoogleKeyWarning = this._register(tp(this.storageService, "settingsDismissedGoogleKeyWarning")), this.settingsDismissedBedrockKeyWarning = this._register(tp(this.storageService, "settingsDismissedBedrockKeyWarning")), this.dismissedGeneralCustomizeBanner = this._register(tp(this.storageService, "dismissedGeneralCustomizeBanner")), this.dismissedP2PReferralCta = this._register(tp(this.storageService, "dismissedP2PReferralCta")), this.lastSingleModelPreference = this._register(tp(this.storageService, "lastSingleModelPreference")), this.loadData(), this._register(this.storageService.onWillSaveState(() => this.saveData())), this._register(this.devConsoleService.register("getApplicationProperty", c => Lh(this.storageService, c))), this._register(this.devConsoleService.register("setApplicationProperty", (c, u) => {
            gg(this.storageService, c, u);
          }));
        }
        getLastSingleModelPreferenceState() {
          const t = this.lastSingleModelPreference.get();
          if (!t) return {};
          try {
            return JSON.parse(t);
          } catch {
            return {};
          }
        }
        getUseApiKeyForModel(t) {
          return I_l(t, this.reactiveStorageService.applicationUserPersistentStorage);
        }
        getHardcodedLongContextOnlyModelNames() {
          return aMe.filter(t => t.isLongContextOnly).map(t => t.name);
        }
        getAvailableModelsReactive(t) {
          return [...this.getAvailableModelsReactiveWithStatus(t).map(e => e.name)];
        }
        getAvailableModelsWithStatus(t) {
          return ws(() => this.getAvailableModelsReactiveWithStatus(t));
        }
        getAllPotentialModelsWithStatus() {
          return ws(() => this.getAllPotentialModelsReactiveWithStatus());
        }
        getAvailableModelsReactiveWithStatus(t) {
          let e = [];
          const n = a => ({
              name: a.name,
              clientDisplayName: a.clientDisplayName ?? a.name,
              serverModelName: a.serverModelName ?? a.name,
              status: a.degradationStatus ?? Syt.UNSPECIFIED,
              price: a.price,
              tooltipData: a.tooltipData,
              supportsMaxMode: a.supportsMaxMode,
              tooltipDataForMaxMode: a.tooltipDataForMaxMode,
              isRecommendedForBackgroundComposer: a.isRecommendedForBackgroundComposer,
              supportsSandboxing: a.supportsSandboxing,
              inputboxShortModelName: a.inputboxShortModelName,
              backgroundComposerSortOrder: a.backgroundComposerSortOrder,
              variants: a.variants,
              namedModelSectionIndex: a.namedModelSectionIndex,
              tagline: a.tagline,
              visibleInRoutedModelView: a.visibleInRoutedModelView
            }),
            i = Jc(this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideEnabled),
            r = [],
            s = this.modelConfigService.getAvailableDefaultModels();
          if (e = ws(() => s.filter(a => {
            if (!a.defaultOn && !i?.includes(a.name)) return !1;
            const l = t?.specificModelField === "cmd-k";
            return l && a.supportsNonMaxMode === !1 || l && a.supportsThinking === !0 || l && a.supportsCmdK === !1 || !l && a.onlySupportsCmdK === !0 ? (r.push(a.name), !1) : !0;
          }).map(a => n(a))), i !== void 0) for (const a of i) r.includes(a) || e.some(l => l.name === a) || e.push({
            name: a,
            clientDisplayName: a,
            status: Syt.UNSPECIFIED
          });
          const o = Jc(this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled);
          if (o !== void 0 && (e = e.filter(a => !o.includes(a.name))), e = e.filter(a => !this.getHardcodedLongContextOnlyModelNames().includes(a.name)), t?.specificModelField === "background-composer") {
            const a = Rl.localMode ? Jc(this.reactiveStorageService.applicationUserPersistentStorage.localProviderModelIds) ?? [] : [];
            for (const l of this.modelConfigService.getAvailableDefaultModels()) l.isRecommendedForBackgroundComposer && (a.length > 0 && !CYm(l, a) || e.some(c => c.name === l.name) || e.push(n(l)));
          }
          if (t?.filterBlockedModels !== !1) {
            const a = c => this.adminSettingsService.isModelBlocked(c),
              l = new Map(s.map(c => [c.name, c]));
            e = e.filter(c => {
              const u = l.get(c.name);
              return u !== void 0 ? !wzt(u, a) : !a(c.name) && !a(c.clientDisplayName);
            });
          }
          return e;
        }
        _setUseOpenAIKey(t) {
          this.reactiveStorageService.setApplicationUserPersistentStorage("useOpenAIKey", t);
          for (let e of this.useOpenAIKeyListeners) e(t);
          this._onDidChangeUseOpenAIKey.fire(t);
        }
        _setAvailableModels(t) {
          this.reactiveStorageService.setApplicationUserPersistentStorage("availableAPIKeyModels", t), this._didChangeAvailableModels();
        }
        handleAvailableModelsChange() {
          this.modelConfigService.triggerParameterizedModelConfigMigration();
          const t = this.modelConfigService.getAvailableDefaultModels(),
            e = Rl.localMode ? this.reactiveStorageService.applicationUserPersistentStorage.localProviderModelIds ?? [] : [],
            n = RYm(t, e),
            i = this.reactiveStorageService.applicationUserPersistentStorage.aiSettings.userAddedModels ?? [];
          for (const a of i) n.includes(a) || n.push(a);
          const r = new Map();
          for (const a of t) if (a.name !== "default" && a.legacySlugs) for (const l of a.legacySlugs) r.set(l, a.name);
          const s = () => this.experimentService.checkFeatureGate(FZa, {
            disableExposureLog: !1
          });
          this.migrateLoadedComposerModelConfigs(n, s);
          const o = a => this.adminSettingsService.isModelBlocked(a);
          for (const a of Izt) aDf({
            modelConfigService: this.modelConfigService,
            availableModels: n,
            catalogModels: t,
            specificModelField: a,
            legacySlugMap: r,
            structuredLogService: this.structuredLogService,
            localProviderModelIds: e,
            isModelBlocked: o,
            isAutoSmartCostMigrationEnabled: s
          });
          this.modelConfigService.healStaleParameters(), this._didChangeAvailableModels();
        }
        _didChangeAvailableModels() {
          const t = this.getAvailableModelsReactive();
          for (let e of this.availableModelsListeners) e(t);
        }
        migrateLoadedComposerModelConfigs(t, e) {}
      }, nhs = Ae([F(0, yi), F(1, ia), F(2, ts), F(3, fb), F(4, Pr), F(5, Om), F(6, Y_), F(7, KB), F(8, qh)], nhs), ihs = class extends nhs {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(i, r, n, s, o, a, l, c, u), this.layoutService = t, this.instantiationService = e, this.usageDataService = d, this.openPopup = (h, p) => {
            if (!(h !== void 0 && this.instantiationService.invokeFunction(g => mMf(g, h, {
              idToScrollTo: p
            })))) {
              if (this.usageDataService.prefetch().catch(f => {
                console.error("[AISettingsService] Failed to prefetch usage data:", f);
              }), h !== void 0 || p !== void 0) {
                const f = this.uiOverlayService.settingsOpenData.value,
                  g = {
                    ...(f ?? {}),
                    openTab: h ?? f?.openTab
                  };
                p === void 0 ? (delete g.idToScrollTo, delete g.skipScrollToId, delete g.highlightStyle) : g.idToScrollTo = p, this.uiOverlayService.setSettingsOpenData(g);
              }
              for (let f of this.popupListeners) f(this.layoutService, this.instantiationService, h, p);
            }
          }, this.closePopup = () => {
            for (let h of this.closePopupListeners) h();
          }, this.subscriptionChangedListener = (h, p) => {
            YMf({
              isLocalMode: Rl.localMode
            }) && p === Ur.FREE && h !== Ur.FREE && this.setUseOpenAIKey(!1);
          }, this.cursorAuthenticationService.addSubscriptionChangedListener(this.subscriptionChangedListener);
        }
        migrateLoadedComposerModelConfigs(t, e) {
          const n = this.instantiationService.invokeFunction(s => s.get(no)),
            i = ws(() => n.getLoadedComposers()),
            r = this.modelConfigService.getAvailableDefaultModels();
          if (r.length !== 0) for (const s of i) {
            const o = n.getHandleIfLoaded(s);
            if (!o) continue;
            const a = n.getComposerData(o);
            if (!a?.modelConfig) continue;
            const l = a.modelConfig,
              c = this.modelConfigService.fixupModelConfigForCurrentFlag(l);
            c !== l && l.modelName && (!l.selectedModels || l.selectedModels.length === 0) && this.structuredLogService.info("composer", "Per-composer migration: forward-migrating modelName \u2192 selectedModels", {
              subkey: "composer_model_config_forward_migration",
              composerId: s,
              sourceModelName: l.modelName,
              resolvedSelectedModelIds: c.selectedModels?.map(g => g.modelId).join(",") ?? ""
            });
            const u = OZa({
              modelConfig: c,
              catalogModels: r,
              availableModelIds: t,
              isModelBlocked: g => this.adminSettingsService.isModelBlocked(g),
              isMigrationEnabled: e
            });
            u !== c && this.structuredLogService.info("composer", "Migrated classic Auto composer to Auto Smart Cost", {
              subkey: "composer_model_config_auto_smart_cost_migration",
              composerId: s
            });
            const d = u.selectedModels;
            let h = !1;
            const p = d?.map(g => {
                const _ = r.find(S => S.name === g.modelId);
                if (!_ || _.parameterDefinitions.length === 0) return g;
                const b = g.parameters ?? [],
                  y = _we(_, b, u.maxMode);
                return _lt(y, b) ? g : (h = !0, this.structuredLogService.info("composer", "Healed stale per-composer parameters", {
                  subkey: "heal_stale_composer_params",
                  composerId: s,
                  modelId: g.modelId,
                  beforeCount: String(b.length),
                  afterCount: String(y.length)
                }), {
                  ...g,
                  parameters: y
                });
              }),
              f = h ? {
                ...u,
                selectedModels: p
              } : u;
            f !== l && this.modelConfigService.setModelConfigForComposer(o, PYm({
              currentModelConfig: l,
              migratedModelConfig: f
            }));
          }
        }
        getModelConfig(t) {
          return this.modelConfigService.getModelConfig(t);
        }
        async getApiKey() {
          return await this.cursorAuthenticationService.openAIKey();
        }
        async refreshAPIKeyModels() {
          try {
            if (!this.getUseOpenAIKey()) return;
            const t = await this.cursorAuthenticationService.openAIKey();
            if (!t) return;
            const {
              models: e
            } = await this.getModels(t);
            this._setAvailableModels(e);
          } catch (t) {
            console.error("Error refreshing API key models:", t);
          }
        }
        async setUseOpenAIKey(t) {
          if (t === !1) return this._setUseOpenAIKey(!1), this._didChangeAvailableModels(), !1;
          {
            this._setUseOpenAIKey(!0);
            const e = await this.cursorAuthenticationService.openAIKey();
            if (e) {
              const {
                models: n
              } = await this.getModels(e);
              return this._setAvailableModels(n), !0;
            } else return this._setUseOpenAIKey(!1), this._didChangeAvailableModels(), !1;
          }
        }
        async setOpenAIKey(t) {
          const e = await this.tryChallenge(t);
          if (e !== !0) return e;
          const {
            models: n
          } = await this.getModels(t);
          return this._setAvailableModels(n), this._setUseOpenAIKey(!0), this.cursorAuthenticationService.storeOpenAIKey(t), !0;
        }
        async getModels(t) {
          return {
            models: []
          };
        }
        getProviderFromUrl(t) {
          try {
            const n = new URL(t).hostname.toLowerCase();
            return n === "api.openai.com" || n.endsWith(".api.openai.com") ? "openai" : n === "api.x.ai" || n.endsWith(".api.x.ai") ? "xai" : "unknown";
          } catch {
            return "unknown";
          }
        }
        getModelForChallenge() {
          const t = this.reactiveStorageService.applicationUserPersistentStorage.openAIBaseUrl ?? "https://api.openai.com/v1",
            e = this.getProviderFromUrl(t),
            n = this.getAvailableModelsReactive().filter(r => r !== "default"),
            i = {
              openai: ["gpt-4o-mini", "4o", "gpt", "o1", "o3"],
              xai: ["grok-4", "grok-3"]
            };
          if (i[e]) return i[e][0];
          for (const r of ["gpt-4o-mini", "4o", "gpt", "o1", "o3"]) {
            const s = n.find(o => o.includes(r));
            if (s) return s;
          }
          return n.at(0) ?? "please-enable-some-models";
        }
        async tryChallenge(t) {
          const e = this.reactiveStorageService.applicationUserPersistentStorage.openAIBaseUrl ?? "https://api.openai.com/v1";
          try {
            const n = await fetch(`${e}/chat/completions`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${t}`
              },
              body: JSON.stringify({
                model: this.getModelForChallenge(),
                messages: [{
                  role: "system",
                  content: "You are a helpful assistant."
                }, {
                  role: "user",
                  content: "Test prompt using gpt-3.5-turbo"
                }],
                temperature: 1,
                max_tokens: 10,
                stream: !1
              })
            });
            if (n.status === 200) return !0;
            {
              const i = await Promise.race([n.text(), new Promise((r, s) => setTimeout(() => r("Request timed out after 10 seconds"), 1e4))]);
              return {
                code: n.status,
                error: i
              };
            }
          } catch (n) {
            return {
              code: 0,
              error: n.toString()
            };
          }
        }
        doesModelSupportAgent(t) {
          if (t === "default") return !0;
          const e = t.toLowerCase().includes("claude-3"),
            n = t.toLowerCase().includes("gpt-4o") && !t.toLowerCase().includes("mini"),
            i = t.toLowerCase().includes("o3-mini"),
            r = t.toLowerCase().includes("grok-3");
          if (e || n || i || r) return !0;
          const s = this.modelConfigService.getAvailableDefaultModels(),
            o = [...aMe],
            a = s.find(c => c.name === t),
            l = o.find(c => c.name === t);
          return (a?.supportsAgent || l?.supportsAgent) ?? !1;
        }
        doesModelSupportImages(t) {
          const e = t.split(",").map(r => r.trim()),
            n = this.modelConfigService.getAvailableDefaultModels(),
            i = [...aMe];
          return e.every(r => {
            if (r === "default") return !0;
            const s = n.find(a => a.name === r),
              o = i.find(a => a.name === r);
            return (s?.supportsImages || o?.supportsImages) ?? !1;
          });
        }
        getServerModelName(t) {
          return this.modelConfigService.getServerModelName(t);
        }
        dispose() {
          this.cursorAuthenticationService.removeSubscriptionChangedListener(this.subscriptionChangedListener), super.dispose();
        }
      }, ihs = Ae([F(0, WI), F(1, _n), F(2, ts), F(3, yi), F(4, ia), F(5, fb), F(6, Pr), F(7, Om), F(8, Y_), F(9, KB), F(10, qh), F(11, RV)], ihs), Cn(LE, ihs, 1), Ht(class extends ln {
        constructor() {
          super({
            id: Eni,
            title: {
              value: "Switch to model",
              original: "Switch to model"
            },
            f1: !1
          });
        }
        async run(t, e, n) {
          const i = t.get(Om);
          if (!n) {
            console.error("No specific model field provided");
            return;
          }
          const s = {
            ...i.getStoredModelConfig(n),
            modelName: e
          };
          i.setModelConfig(n, s);
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "cursorai.action.switchToModelSlug",
            title: {
              value: "Switch to Model Slug",
              original: "Switch to Model Slug"
            },
            f1: !1
          });
        }
        async run(t, e) {
          const n = t.get(Om),
            i = t.get(no),
            r = t.get(E$),
            s = t.get(Td),
            o = t.get(ia),
            a = t.get(qh),
            l = t.get($r),
            c = t.get(cs),
            u = t.get(sr);
          if (c.isGlass) {
            await u.executeCommand(sDf, e);
            return;
          }
          if (e?.clientType === "glass" && !c.isGlass) {
            await u.executeCommand(NRi, e);
            return;
          }
          const d = iDf(e);
          if (!d) {
            rDf(a, e);
            return;
          }
          await x_l(d, n, i, r, s);
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "cursorai.action.switchToDynamicModelSlug",
            title: {
              value: "Switch to Dynamic Model Slug",
              original: "Switch to Dynamic Model Slug"
            },
            f1: !1
          });
        }
        async run(t) {
          const e = t.get(Om),
            n = t.get(no),
            i = t.get(E$),
            r = t.get(Td),
            s = t.get(Pr),
            o = t.get(ia),
            a = t.get(qh),
            l = s.getDynamicConfigParam("switch_to_model_slug_config", "modelSlug", {
              disableExposureLog: !1
            }),
            c = s.getDynamicConfigParam("switch_to_model_slug_config", "modelIdWithParams", {
              disableExposureLog: !1
            }),
            u = eDf(c) ? c : void 0,
            d = nDf(u);
          if (!d) {
            a.warn("composer", "Skipping switchToDynamicModelSlug: no valid model config", {
              subkey: "switch_to_dynamic_model_slug_invalid_config",
              hasModelSlug: String(typeof l == "string" && l.length > 0),
              hasRawModelIdWithParams: String(c !== void 0),
              hasParsedModelIdWithParams: String(u !== void 0)
            });
            return;
          }
          await x_l(d, e, n, i, r);
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "cursorai.action.createNewAgentWithImagePrompt",
            title: {
              value: "Generate an Image",
              original: "Generate an Image"
            },
            f1: !1
          });
        }
        async run(t) {
          const e = t.get(ep),
            n = t.get(Uy),
            i = t.get(Xb),
            r = await e.createComposer({
              partialState: {
                unifiedMode: "agent",
                text: "Generate an image of ",
                richText: "Generate an image of "
              },
              openInNewTab: !0
            });
          if (!r) {
            console.error("[composer] Failed to create composer for image generation prompt");
            return;
          }
          const s = r.composerId;
          i.fireShouldForceText({
            composerId: s
          }), await n.showAndFocus(s);
        }
      }), Ht(class extends ln {
        constructor() {
          super({
            id: "cursor.connectSlack",
            title: {
              value: "Connect Slack",
              original: "Connect Slack"
            },
            f1: !1
          });
        }
        async run(t) {
          const e = t.get(ts),
            n = t.get(oc),
            i = t.get(Fv),
            r = t.get(yi),
            s = t.get(qh),
            o = t.get($r);
          let a = null;
          try {
            a = await e.getSlackInstallUrl();
          } catch (l) {
            s.error("slack", "Failed to get Slack install URL", l instanceof Error ? l : void 0, {
              subkey: "connect_slack_get_url_failed"
            });
          }
          try {
            await Gvl({
              storageService: r,
              openerService: n,
              credsService: i
            }, a);
          } catch (l) {
            s.error("slack", "Failed to open Slack connection URL", l instanceof Error ? l : void 0, {
              subkey: "connect_slack_open_url_failed"
            }), o.error(`Failed to connect Slack: ${l instanceof Error ? l.message : String(l)}`);
          }
        }
      });
    }
  }),
  PV,
  sYt,
  ble = L({
    "cursorHooks.js"() {
      "use strict";

      E(), kt(), PV = Qn("cursorHooksService"), sYt = class extends Error {
        constructor(t, e) {
          const n = e ? `File reading was blocked by a security hook: ${e}` : `File reading was blocked by a security hook: ${t}. Do not attempt to work around this restriction using alternative methods or commands.`;
          super(n), this.name = "FileReadBlockedByHookError", this.filePath = t, this.userMessage = e;
        }
      };
    }
  }),
  U4e,
  rhs,
  Yze = L({
    "mcpProviderService.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), Xi(), bs(), U4e = gl("mcpProviderService"), rhs = class extends at {
        constructor(t, e) {
          super(), this.experimentService = t, this.logService = e, this._owners = new Map(), this._onDidChangeProviders = this._register(new Ze()), this.onDidChangeProviders = this._onDidChangeProviders.event;
        }
        registerMcpProvider(t) {
          if (t.featureGateName && !this.experimentService.checkFeatureGate(t.featureGateName, {
            disableExposureLog: !1
          })) return at.None;
          const e = this._owners.get(t.id) ?? [];
          return e.push(t), this._owners.set(t.id, e), this._onDidChangeProviders.fire(), On(() => this._release(t));
        }
        notifyMcpProviderChanged(t) {
          this._owners.has(t) && this._onDidChangeProviders.fire();
        }
        getAllProviders() {
          const t = [];
          for (const e of this._owners.values()) {
            const n = e.at(-1);
            n && t.push(n);
          }
          return t;
        }
        getMcpProvider(t) {
          return this._owners.get(t)?.at(-1);
        }
        notifyTurnEnded(t) {
          for (const e of this.getAllProviders()) if (e.onTurnEnded !== void 0) try {
            Promise.resolve(e.onTurnEnded(t)).catch(n => {
              this.logService.warn(`[mcpProviderService] provider '${e.id}' failed handling the end of a turn`, n);
            });
          } catch (n) {
            this.logService.warn(`[mcpProviderService] provider '${e.id}' threw handling the end of a turn`, n);
          }
        }
        _release(t) {
          const e = this._owners.get(t.id);
          if (!e) return;
          const n = e.lastIndexOf(t);
          if (n === -1) return;
          const i = n === e.length - 1;
          e.splice(n, 1), e.length === 0 && this._owners.delete(t.id), i && this._onDidChangeProviders.fire();
        }
      }, rhs = Ae([F(0, Pr), F(1, Ni)], rhs), Cn(U4e, rhs, 1, 1);
    }
  });