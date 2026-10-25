constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          super(), this._extensionsScannerService = s, this._extensionManagementService = o, this._extensionEnablementService = a, this._userDataProfileService = l, this._logService = u, this._extensionResourceLoaderService = d, this._experimentService = h, this._analyticsService = p, this._onDidChangeThemeType = this._register(new Ze()), this.onDidChangeThemeType = this._onDidChangeThemeType.event, this._onDidChangeColorBucket = this._register(new Ze()), this.onDidChangeColorBucket = this._onDidChangeColorBucket.event, this._resolvedCustomThemeCache = new Map(), this._cssCache = new Map(), this._colorMapCache = new Map(), this._currentSettingsId = "", this._styleEl = null, this._themeVariablesStyleEl = null, this._floatingWidgetStyleEl = null, this._registryStyleEl = null, this._themingRulesStyleEl = null, this._ideStateInitialized = !1, this._ideReconcileGeneration = 0, this._ideBucketCache = new Map(), this._intentQueue = Promise.resolve(), this._isReassertingWorkbenchTheme = !1, this._themeApplyGeneration = 0, this._onDidChangeGlassThemePreference = this._register(new Ze()), this.onDidChangeGlassThemePreference = this._onDidChangeGlassThemePreference.event, this._onDidChangeActiveTheme = this._register(new Ze()), this.onDidChangeActiveTheme = this._onDidChangeActiveTheme.event, this._onDidChangeCustomThemes = this._register(new Ze()), this.onDidChangeCustomThemes = this._onDidChangeCustomThemes.event, this._tintPersistTimer = this._register(new ei()), this._tintStyleEl = null, this._cachedAllThemes = null, this._cachedThemeSummariesBySettingsId = null, this._configurationService = t, this._storageService = e, this._splashStorageService = n, this._hostColorSchemeService = i, this._workbenchThemeService = r, this._environmentService = c, this._osReducesTransparency = Ut.matchMedia("(prefers-reduced-transparency: reduce)").matches, this._customThemes = this._loadCustomThemesFromStorage();
          for (const g of KFn) this._ensureCacheForDef(g);
          this._upgradeLightHighContrastSlotOnce(), this._preference = this._loadPreference(), this._preference.syncWithIde ? (this._reconcileFromIde("startup"), this._repairHighContrastPin()) : this._applyFromOwnPreference("startup"), this._migrateToRenderRuleOnce(), this._register(i.onDidChangeColorScheme(() => this._handleHostColorSchemeChange())), e.onDidChangeValue(qo.APPLICATION, void 0, this._store)(this._handleExternalPreferenceChange, this, this._store), this._register(t.onDidChangeConfiguration(g => {
            this._handleIdeThemeConfigurationChange(g);
          })), this._register(agc.onThemingParticipantAdded(() => {
            this._currentSettingsId && this._stampEditorDynamicCss();
          })), this._register(r.onDidColorThemeChange(g => {
            if (!this._currentSettingsId || this._pendingThemeSettingsId !== void 0) return;
            const _ = this._findThemeDef(this._currentSettingsId);
            if (g.settingsId !== _.workbenchBaseSettingsId) {
              this._reassertWorkbenchTheme();
              return;
            }
            this._saveGlassSplash(_), this._stampEditorDynamicCss();
          })), this._register(this._extensionsScannerService.onDidChangeCache(() => {
            this._invalidatePassiveWorkbenchThemes();
          })), this._register(this._extensionManagementService.onDidInstallExtensions(() => {
            this._invalidatePassiveWorkbenchThemes();
          })), this._register(this._extensionManagementService.onDidUninstallExtension(() => {
            this._invalidatePassiveWorkbenchThemes();
          })), this._register(this._extensionManagementService.onDidChangeProfile(() => {
            this._invalidatePassiveWorkbenchThemes();
          })), this._register(this._extensionEnablementService.onEnablementChanged(() => {
            this._invalidatePassiveWorkbenchThemes();
          })), this._register(t.onDidChangeConfiguration(g => {
            (g.affectsConfiguration(Uni) || g.affectsConfiguration(Efn)) && (this.refreshBodyStyles(), this._onDidChangeGlassThemePreference.fire());
          }));
          const f = Ut.matchMedia("(prefers-reduced-transparency: reduce)");
          this._register(si(f, "change", () => {
            this._osReducesTransparency = f.matches, this.refreshBodyStyles(), this._onDidChangeGlassThemePreference.fire();
          })), this._currentSettingsId && this._stampEditorDynamicCss(), this._register(this._experimentService.getFeatureGateProperty("cursor_new_colors").event(() => this._restampActiveCursorTokenCss())), this._register(this._experimentService.getFeatureGateProperty(zPi).event(() => this._onGatedThemesChanged()));
        }
        _onGatedThemesChanged() {
          this._cachedAllThemes = null, this._cachedThemeSummariesBySettingsId = null, this._onDidChangeCustomThemes.fire(), this._customThemeSupportEnabled() && (this._preference = this._loadSharedPreference(), this._migrateToRenderRuleOnce()), this._preference.syncWithIde ? this._reconcileFromIde("configuration") : this._applyFromOwnPreference("update");
        }
        _handleExternalPreferenceChange({
          key: t,
          external: e
        }) {
          const n = t.startsWith("glass.theme.") || t === Itn;
          !e || !n || !this._customThemeSupportEnabled() || (t === V5s && (this._customThemes = this._loadCustomThemesFromStorage(), this._onCustomThemesMutated(this._currentSettingsId, !1)), this._preference = this._loadSharedPreference(), this._preference.syncWithIde ? this._reconcileFromIde("configuration") : (this._applyThemeWhenReady(this._resolveOwnThemeDef()), this._onDidChangeGlassThemePreference.fire()));
        }
        get themeType() {
          return this._themeType;
        }
        get colorBucket() {
          return this._colorBucket;
        }
        applyThemeBySettingsId(t) {
          const e = this._findThemeDef(t);
          if (!this._preference.syncWithIde) {
            this._preference = {
              ...this._preference,
              settingsId: e.settingsId,
              detectColorScheme: !1
            }, this._savePreference(), this._applyThemeWhenReady(this._customThemeSupportEnabled() ? this._resolveOwnThemeDef() : e);
            return;
          }
          if (this._preference = {
            ...this._preference,
            settingsId: e.settingsId
          }, this._savePreference(), this._rendersByRule()) {
            const n = this._linkedEverydayTarget();
            n.mode === "follow-system" && n.authority === "policy" ? this.setThemeSettingsIdForBucket(n.expectedBucket, e.settingsId) : this._writeSyncedPick("explicit");
            return;
          }
          this._enqueueIntent({
            kind: "set-explicit-theme",
            desiredBucket: e.bucket,
            sharedIdeSettingsId: this._sharedIdeSettingsIdFor(e)
          });
        }
        _sharedIdeSettingsIdFor(t) {
          if (t.builtInId !== null) return t.settingsId;
          const e = Gfc(t.settingsId);
          return e === null ? void 0 : this._customThemes.get(e)?.vscodeThemeSettingsId;
        }
        _ideThemeFor(t) {
          return this._sharedIdeSettingsIdFor(t) ?? CPt(t.bucket).settingsId;
        }
        setThemeSettingsIdForBucket(t, e) {
          const n = this._findThemeDef(e).settingsId;
          if (!(this._preference.bucketSettingsIds[t] === n && !this._rendersByRule())) {
            if (this._preference = {
              ...this._preference,
              bucketSettingsIds: {
                ...this._preference.bucketSettingsIds,
                [t]: n
              }
            }, this._savePreference(), !this._preference.syncWithIde) {
              t === this._ownRenderedBucket() && this._applyThemeWhenReady(this._resolveOwnThemeDef());
              return;
            }
            if (this._rendersByRule()) {
              this._writeSyncedPick(t);
              return;
            }
            this._reconcileFromIde("glass-intent");
          }
        }
        get highContrastThemeSettingsId() {
          return this._ruleRows?.highContrast ?? this._preference.highContrastSettingsId ?? this._preference.bucketSettingsIds[this._hostColorSchemeService.dark ? "darkHighContrast" : "lightHighContrast"];
        }
        setHighContrastThemeSettingsId(t) {
          const e = this._findThemeDef(t).settingsId;
          if (!(this._preference.highContrastSettingsId === e && !this._rendersByRule())) {
            if (this._preference = {
              ...this._preference,
              highContrastSettingsId: e
            }, this._savePreference(), !this._preference.syncWithIde) {
              zdt(this._ownRenderedBucket()) && this._applyThemeWhenReady(this._resolveOwnThemeDef());
              return;
            }
            if (this._rendersByRule()) {
              this._writeSyncedPick("highContrast");
              return;
            }
            this._reconcileFromIde("glass-intent");
          }
        }
        _writeSyncedPick(t) {
          const e = this._rowDef(t, this._ideSnapshot.osDark);
          (t === Ir_(this._ideTarget, this._usesSingleHighContrastRow(this._ideSnapshot)) || t === "explicit" && this._ideTarget.mode === "follow-system") && this._applyThemeWhenReady(e), this._enqueueIntent({
            kind: "set-row-theme",
            row: t,
            ideTheme: this._ideThemeFor(e)
          });
        }
        _singleHighContrastDef(t) {
          const e = this._preference.highContrastSettingsId;
          if (!(e === void 0 || t || !this._customThemeSupportEnabled())) return this._findThemeDefWithFallback(e, Ry.HighContrast);
        }
        get detectHighContrast() {
          return this._preference.syncWithIde && this._ideStateInitialized ? this._ideSnapshot.autoDetectHighContrast.effectiveValue : this._preference.detectHighContrast;
        }
        get detectHighContrastManaged() {
          return this._preference.syncWithIde && this._ideStateInitialized && this._ideSnapshot.autoDetectHighContrast.policyValue !== void 0;
        }
        get explicitSlotThemeSettingsId() {
          return !this._customThemeSupportEnabled() || this.activeHighContrastSlot === void 0 ? this._currentSettingsId : this._everydayDef().settingsId;
        }
        _everydayDef() {
          if (!this._preference.syncWithIde || !this._ideStateInitialized) return this._preference.detectColorScheme ? this._ownEverydayDef() : this._findThemeDef(this._preference.settingsId);
          const t = this._linkedEverydayTarget();
          return this._renderedGlassDefFor(t, Xfc({
            target: t,
            bucketOf: e => this._bucketOfIdeSettingsId(e)
          }));
        }
        _linkedEverydayTarget() {
          return ZFn(wr_(this._ideSnapshot));
        }
        get activeHighContrastSlot() {
          const t = Yfc({
            osDark: this._hostColorSchemeService.dark,
            osHighContrast: this._hostColorSchemeService.highContrast,
            followHighContrast: this.detectHighContrast
          });
          return zdt(t) ? t : void 0;
        }
        setDetectHighContrast(t) {
          if (!this._preference.syncWithIde) {
            this._preference = {
              ...this._preference,
              detectHighContrast: t
            }, this._savePreference(), this._applyThemeWhenReady(this._resolveOwnThemeDef());
            return;
          }
          this._enqueueIntent({
            kind: "set-follow-high-contrast",
            enabled: t
          });
        }
        setDetectColorScheme(t) {
          if (!this._preference.syncWithIde) {
            const i = !t && this._preference.detectColorScheme && this._customThemeSupportEnabled();
            this._preference = {
              ...this._preference,
              detectColorScheme: t,
              settingsId: i ? this._everydayDef().settingsId : this._preference.settingsId
            }, this._savePreference(), this._applyThemeWhenReady(this._resolveOwnThemeDef());
            return;
          }
          const e = this._customThemeSupportEnabled(),
            n = e ? this._linkedEverydayTarget().ideSettingsId : this._ideTarget.ideSettingsId;
          t || (this._preference = {
            ...this._preference,
            settingsId: e ? this._everydayDef().settingsId : this._currentSettingsId
          }, this._savePreference()), this._enqueueIntent({
            kind: "set-follow-system",
            enabled: t,
            pinIdeSettingsId: n
          });
        }
        get syncWithIde() {
          return this._preference.syncWithIde;
        }
        setSyncWithIde(t) {
          if (!this._rendersByRule()) return this._applySyncWithIde(t);
          this._enqueue(() => this._applySyncWithIde(t));
        }
        _applySyncWithIde(t) {
          if (t !== this._preference.syncWithIde) {
            if (!t) {
              const e = this._customThemeSupportEnabled(),
                n = this._preference.highContrastSettingsId;
              this._preference = {
                ...this._preference,
                syncWithIde: !1,
                settingsId: e ? this._everydayDef().settingsId : this._currentSettingsId || this._preference.settingsId,
                detectColorScheme: (e ? this._linkedEverydayTarget() : this._ideTarget).mode !== "pinned",
                detectHighContrast: this.detectHighContrast,
                bucketSettingsIds: this._ruleRows?.buckets ?? this._preference.bucketSettingsIds,
                highContrastSettingsId: n && (this._ruleRows?.highContrast ?? n)
              }, this._savePreference(), this._applyFromOwnPreference("update");
              return;
            }
            this._preference = {
              ...this._preference,
              syncWithIde: !0
            }, this._savePreference(), this._reconcileFromIde("glass-intent"), this._repairHighContrastPin();
          }
        }
        _unlinkForPreferredSlotDivergence(t) {
          return this._storageService.getBoolean(L8i, qo.APPLICATION, !1) || (this._storageService.store(L8i, !0, qo.APPLICATION, qg.MACHINE), !this._preference.syncWithIde) ? !1 : (this._preference = {
            ...this._preference,
            syncWithIde: !1,
            settingsId: this._preference.settingsId,
            detectColorScheme: t.mode !== "pinned",
            detectHighContrast: this.detectHighContrast
          }, this._savePreference(), this._applyFromOwnPreference(this._ideStateInitialized ? "update" : "startup"), !0);
        }
        _repairHighContrastPin() {
          if (this._highContrastPinRepairInFlight !== void 0 || this._storageService.getBoolean(hgc, qo.APPLICATION, !1)) return;
          const t = () => {
              this._storageService.store(hgc, !0, qo.APPLICATION, qg.MACHINE);
            },
            e = this._captureIdeSnapshot(),
            n = this._findThemeDef(this._preference.settingsId),
            i = ATC({
              target: ZFn(e),
              snapshot: e,
              glassPinBucket: n.bucket,
              glassPinIdeSettingsId: this._sharedIdeSettingsIdFor(n),
              bucketOf: r => this._bucketOfIdeSettingsId(r)
            });
          if (i === null) {
            t();
            return;
          }
          this._highContrastPinRepairInFlight = this._configurationService.updateValue(i.key, i.value, tBt.USER).then(() => {
            t(), this._reconcileFromIde("glass-intent");
          }).catch(r => {
            this._logService.warn("[GlassThemeService] Failed to repair the high-contrast pin", r);
          }).finally(() => {
            this._highContrastPinRepairInFlight = void 0;
          });
        }
        _enqueueIntent(t) {
          this._enqueue(() => this._applyIntent(t));
        }
        _enqueue(t) {
          this._intentQueue = this._intentQueue.then(t).catch(e => {
            this._logService.warn("[GlassThemeService] Failed to apply glass theme intent", e), this._rendersByRule() && (this._currentSettingsId = "", this._reconcileFromIde("glass-intent"));
          });
        }
        async _applyIntent(t) {
          const e = this._captureIdeSnapshot(),
            n = Tr_({
              intent: t,
              target: ZFn(e),
              snapshot: e,
              bucketOf: r => this._bucketOfIdeSettingsId(r),
              explicitPicksAreEveryday: this._customThemeSupportEnabled()
            }),
            i = t.kind === "set-follow-system" && e.autoDetectColorScheme.policyValue !== void 0 ? yh.DETECT_COLOR_SCHEME : t.kind === "set-follow-high-contrast" && e.autoDetectHighContrast.policyValue !== void 0 ? yh.DETECT_HC : void 0;
          if (n.length === 0 && i !== void 0) {
            this._logService.info(`[GlassThemeService] ${i} is policy-managed; ignoring the change`), this._onDidChangeGlassThemePreference.fire();
            return;
          }
          for (const r of n) await this._configurationService.updateValue(r.key, r.value, tBt.USER);
          this._reconcileFromIde("glass-intent");
        }
        get preferenceSettingsId() {
          return this._preference.settingsId;
        }
        get bucketThemeSettingsIds() {
          return this._ruleRows?.buckets ?? this._preference.bucketSettingsIds;
        }
        get activeThemeSettingsId() {
          return this._currentSettingsId;
        }
        get detectColorScheme() {
          return !this._preference.syncWithIde || !this._ideStateInitialized ? this._preference.detectColorScheme : this._ideTarget.authority === "seed-pending" ? this._ideTarget.mode !== "pinned" : this._ideSnapshot.autoDetectColorScheme.effectiveValue;
        }
        get detectColorSchemeManaged() {
          return this._preference.syncWithIde && this._ideStateInitialized && this._ideSnapshot.autoDetectColorScheme.policyValue !== void 0;
        }
        get reduceTransparencyManagedByOs() {
          return this._osReducesTransparency;
        }
        get reduceTransparency() {
          return this._osReducesTransparency || this._configurationService.getValue(Uni);
        }
        get customTint() {
          return this._preference.customTint;
        }
        setCustomTint(t) {
          t.hue === this._preference.customTint.hue && t.intensity === this._preference.customTint.intensity || (this._preference = {
            ...this._preference,
            customTint: t
          }, this._applyTintOverlay(), this._tintPersistTimer.value = $l(() => {
            this._savePreference();
          }, EPt._TINT_PERSIST_DELAY_MS));
        }
        refreshBodyStyles() {
          const t = this._findThemeDef(this._currentSettingsId || this._preference.settingsId);
          this._updateBodyClasses(t.bodyClass, t.vsCompat);
        }
        _upgradeLightHighContrastSlotOnce() {
          if (this._storageService.getBoolean(pgc, qo.APPLICATION, !1)) return;
          const t = z5s.lightHighContrast,
            e = this._storageService.get(t, qo.APPLICATION);
          if (e !== void 0) {
            const n = lCl(e);
            n !== e && this._storageService.store(t, n, qo.APPLICATION, qg.MACHINE);
          }
          this._storageService.store(pgc, !0, qo.APPLICATION, qg.MACHINE);
        }
        _loadPreference() {
          const t = {
              hue: 210,
              intensity: 0
            },
            e = this._storageService.get(lgc, qo.APPLICATION),
            n = this._findStoredThemeDef(e ?? nQ[U8i], U8i).settingsId,
            i = Object.fromEntries(xtn.map(a => {
              const l = CPt(a),
                c = this._storageService.get(z5s[a], qo.APPLICATION, l.settingsId);
              return [a, this._findStoredThemeDef(c, l.builtInId).settingsId];
            })),
            r = this._storageService.get(cgc, qo.APPLICATION),
            s = r ? this._findStoredThemeDef(r, Ry.HighContrast).settingsId : void 0,
            o = {
              hue: this._storageService.getNumber(fgc, qo.APPLICATION, t.hue),
              intensity: this._storageService.getNumber(ggc, qo.APPLICATION, t.intensity)
            };
          return {
            settingsId: n,
            bucketSettingsIds: i,
            highContrastSettingsId: s,
            customTint: o,
            syncWithIde: this._storageService.getBoolean(Itn, qo.APPLICATION, !0),
            detectColorScheme: this._storageService.getBoolean(ugc, qo.APPLICATION, or_),
            detectHighContrast: this._storageService.getBoolean(dgc, qo.APPLICATION, ar_)
          };
        }
        _userScopeConfigValue(t) {
          return this._userScopeExplicitValue(t) ?? this._configurationService.inspect(t).defaultValue;
        }
        _userScopeExplicitValue(t) {
          const e = this._configurationService.inspect(t);
          return e.userRemoteValue ?? e.userLocalValue ?? e.userValue ?? e.applicationValue;
        }
        _captureAutoDetect(t, e) {
          const n = this._configurationService.inspect(t);
          return {
            effectiveValue: n.policyValue ?? this._userScopeConfigValue(t) ?? e,
            policyValue: n.policyValue,
            hasExplicitGlobalValue: n.applicationValue !== void 0 || n.userValue !== void 0 || n.userLocalValue !== void 0 || n.userRemoteValue !== void 0
          };
        }
        _renderableIdeSettingsId(t) {
          return t === void 0 ? void 0 : GPn(t, this._customThemeSupportEnabled());
        }
        _captureIdeSnapshot() {
          const t = this._configurationService.inspect(yh.COLOR_THEME),
            e = cr_(this._storageService.get(VFn, qo.APPLICATION));
          return {
            autoDetectColorScheme: this._captureAutoDetect(yh.DETECT_COLOR_SCHEME, u2s),
            autoDetectHighContrast: this._captureAutoDetect(yh.DETECT_HC, skv),
            colorTheme: this._renderableIdeSettingsId(this._userScopeConfigValue(yh.COLOR_THEME)),
            colorThemeIsPinned: t.applicationValue !== void 0 || t.userValue !== void 0 || t.userLocalValue !== void 0 || t.userRemoteValue !== void 0,
            preferred: Object.fromEntries(xtn.map(n => [n, this._renderableIdeSettingsId(this._userScopeExplicitValue(_r_(n)))])),
            osDark: this._hostColorSchemeService.dark,
            osHighContrast: this._hostColorSchemeService.highContrast,
            isNewApplicationStorage: this._storageService.isNew(qo.APPLICATION),
            seedPending: this._storageService.getBoolean(zFn, qo.APPLICATION, !1) || e !== null,
            pendingPinnedPolarity: e === "adopt-pinned-dark" ? "dark" : e === "adopt-pinned-light" ? "light" : null
          };
        }
        _bucketOfIdeSettingsId(t) {
          const e = XFn(t);
          if (e !== null) return _ee[e].bucket;
          const n = iEe.fromStorageData(this._storageService.vscodeService);
          return n !== void 0 && n.settingsId === t ? j5s(n.type) : this._ideBucketCache.get(t) ?? null;
        }
        _refineIdeBucket(t, e, n) {
          this._getWorkbenchThemeBySettingsId(t).then(i => {
            if (i === null) return;
            const r = j5s(i.type);
            this._ideBucketCache.set(t, r), r !== e && n === this._ideReconcileGeneration && this._reconcileFromIde("resolution");
          }).catch(i => {
            this._logService.warn("[GlassThemeService] Failed to resolve IDE theme bucket", i);
          });
        }
        _handleHostColorSchemeChange() {
          if (this._preference.syncWithIde) {
            this._reconcileFromIde("host");
            return;
          }
          (this._preference.detectColorScheme || this._preference.detectHighContrast) && this._applyThemeWhenReady(this._resolveOwnThemeDef()), this._customThemeSupportEnabled() && this._onDidChangeGlassThemePreference.fire();
        }
        _handleIdeThemeConfigurationChange(t) {
          this._preference.syncWithIde && Or_.some(e => t.affectsConfiguration(e)) && this._reconcileFromIde("configuration");
        }
        _renderedGlassDefFor(t, e, n = this._ideSnapshot, i = this._rendersByRule()) {
          if (i) {
            const s = Ir_(t, this._usesSingleHighContrastRow(n));
            return this._syncedRowDef(s, t.ideSettingsId, n.osDark);
          }
          if (t.mode === "high-contrast") {
            const s = t.authority === "seed-pending" ? !0 : n.autoDetectColorScheme.effectiveValue,
              o = this._singleHighContrastDef(s);
            if (o !== void 0) return o;
          }
          if (t.mode === "pinned") {
            const s = this._findThemeDef(this._preference.settingsId);
            if (s.bucket === e) return s;
          }
          const r = CPt(e);
          return this._findThemeDefWithFallback(this._preference.bucketSettingsIds[e], r.builtInId);
        }
        _reconcileFromIde(t) {
          if (!this._preference.syncWithIde) return;
          const e = ++this._ideReconcileGeneration,
            n = this._captureIdeSnapshot();
          this._ideSnapshot = n;
          const i = ZFn(n),
            r = Xfc({
              target: i,
              bucketOf: a => this._bucketOfIdeSettingsId(a)
            });
          if (this._rendersByRule()) {
            this._syncedRows = this._syncedRowsView(n);
            for (const a of this._unresolvedIdeThemes(n)) this._refineIdeBucket(a, null, e);
          } else i.mode !== "high-contrast" && this._bucketOfIdeSettingsId(i.ideSettingsId) === null && this._refineIdeBucket(i.ideSettingsId, r, e);
          if (!this._rendersByRule() && i.mode === "follow-system" && this._bucketOfIdeSettingsId(i.ideSettingsId) !== null && TPt(r) !== TPt(i.expectedBucket) && this._unlinkForPreferredSlotDivergence(i)) return;
          const s = this._renderedGlassDefFor(i, r),
            o = RTC({
              target: i,
              snapshot: n,
              bucketOf: a => this._bucketOfIdeSettingsId(a)
            });
          if (t !== "startup" && this._ideStateInitialized && this._ideTarget.mode === i.mode && this._renderedBucket === r && this._currentSettingsId === s.settingsId && this._detectMirror === o) {
            this._ideTarget = i, this._onDidChangeGlassThemePreference.fire();
            return;
          }
          this._ideTarget = i, this._renderedBucket = r, this._detectMirror = o, this._ideStateInitialized = !0, this._customThemeSupportEnabled() ? this._saveDetectMirrors() : this._savePreference(), t === "startup" ? (this._themeType = s.type, this._colorBucket = s.bucket, this._applyThemeImmediately(s)) : this._applyThemeWhenReady(s);
        }
        _rendersByRule() {
          return this._preference.syncWithIde && this._customThemeSupportEnabled() && this._renderRuleMigrationRan();
        }
        get _ruleRows() {
          return this._rendersByRule() ? this._syncedRows : void 0;
        }
        _renderRuleMigrationRan() {
          return this._storageService.getBoolean(mgc, qo.APPLICATION, !1);
        }
        _usesSingleHighContrastRow(t) {
          return this._singleHighContrastDef(t.autoDetectColorScheme.effectiveValue) !== void 0;
        }
        _syncedRowDef(t, e, n) {
          const i = this._rowDef(t, n),
            r = this._ideThemeFor(i);
          return ITC({
            row: t,
            rowTheme: i,
            rowIdeTheme: r,
            ideTheme: e,
            osDark: n,
            bucketOf: o => this._bucketOfIdeSettingsId(o)
          });
        }
        _rowDef(t, e) {
          switch (t) {
            case "explicit":
              return this._findThemeDef(this._preference.settingsId);
            case "highContrast":
              return this._findThemeDefWithFallback(this._preference.highContrastSettingsId ?? this._preference.bucketSettingsIds[e ? "darkHighContrast" : "lightHighContrast"], Ry.HighContrast);
            default:
              return this._ownBucketDef(t);
          }
        }
        _syncedRowsView(t) {
          const e = n => this._syncedRowDef(n, Er_(t, n), t.osDark).settingsId;
          return {
            buckets: Object.fromEntries(xtn.map(n => [n, e(n)])),
            highContrast: e("highContrast")
          };
        }
        _unresolvedIdeThemes(t) {
          return [t.colorTheme, ...Object.values(t.preferred)].filter(e => e !== void 0 && this._bucketOfIdeSettingsId(e) === null);
        }
        _migrateToRenderRuleOnce() {
          this._renderRuleMigration !== void 0 || !this._customThemeSupportEnabled() || this._renderRuleMigrationRan() || (this._renderRuleMigration = Promise.all(this._unresolvedIdeThemes(this._captureIdeSnapshot()).map(async t => {
            const e = await this._getWorkbenchThemeBySettingsId(t);
            e !== null && this._ideBucketCache.set(t, j5s(e.type));
          })).then(() => {
            !this._customThemeSupportEnabled() || this._renderRuleMigrationRan() || (this._preference = this._loadSharedPreference(), this._preference.syncWithIde && this._renderRuleChangesRender() && this._applySyncWithIde(!1), this._storageService.store(mgc, !0, qo.APPLICATION, qg.MACHINE), this._reconcileFromIde("configuration"));
          }).catch(t => {
            this._logService.warn("[GlassThemeService] Render rule migration failed", t);
          }));
        }
        _renderRuleChangesRender() {
          const t = this._captureIdeSnapshot(),
            e = i => i.policyValue !== void 0 ? [i] : [!1, !0].map(r => ({
              ...i,
              effectiveValue: r
            }));
          return [!1, !0].flatMap(i => [!1, !0].flatMap(r => e(t.autoDetectColorScheme).flatMap(s => e(t.autoDetectHighContrast).map(o => ({
            ...t,
            osDark: i,
            osHighContrast: r,
            autoDetectColorScheme: s,
            autoDetectHighContrast: o
          }))))).some(i => {
            const r = ZFn(i),
              s = Xfc({
                target: r,
                bucketOf: a => this._bucketOfIdeSettingsId(a)
              }),
              o = a => this._renderedGlassDefFor(r, s, i, a).settingsId;
            return o(!1) !== o(!0);
          });
        }
        _applyFromOwnPreference(t) {
          const e = this._resolveOwnThemeDef();
          this._savePreference(), t === "startup" ? (this._themeType = e.type, this._colorBucket = e.bucket, this._applyThemeImmediately(e)) : this._applyThemeWhenReady(e);
        }
        _ownRenderedBucket() {
          return Yfc({
            osDark: this._hostColorSchemeService.dark,
            osHighContrast: this._hostColorSchemeService.highContrast,
            followHighContrast: this._preference.detectHighContrast
          });
        }
        _resolveOwnThemeDef() {
          const t = this._ownRenderedBucket();
          if (zdt(t)) {
            const e = this._singleHighContrastDef(this._preference.detectColorScheme);
            if (e !== void 0) return e;
          }
          return this._preference.detectColorScheme || zdt(t) ? this._ownBucketDef(t) : this._findThemeDef(this._preference.settingsId);
        }
        _ownBucketDef(t) {
          return this._findThemeDefWithFallback(this._preference.bucketSettingsIds[t], CPt(t).builtInId);
        }
        _ownEverydayDef() {
          return this._ownBucketDef(this._hostColorSchemeService.dark ? "dark" : "light");
        }
        _savePreference() {
          this._storageService.store(lgc, this._preference.settingsId, qo.APPLICATION, qg.MACHINE);
          for (const t of xtn) this._storageService.store(z5s[t], this._preference.bucketSettingsIds[t], qo.APPLICATION, qg.MACHINE);
          this._storageService.store(cgc, this._preference.highContrastSettingsId ?? "", qo.APPLICATION, qg.MACHINE), this._storageService.store(Itn, this._preference.syncWithIde, qo.APPLICATION, qg.MACHINE), this._storageService.store(fgc, this._preference.customTint.hue, qo.APPLICATION, qg.MACHINE), this._storageService.store(ggc, this._preference.customTint.intensity, qo.APPLICATION, qg.MACHINE), this._saveDetectMirrors();
        }
        _saveDetectMirrors() {
          const t = [[ugc, this._detectColorSchemeForStorage], [dgc, this.detectHighContrast]];
          for (const [e, n] of t) this._storageService.store(e, n, qo.APPLICATION, qg.MACHINE);
          this._syncMainSplashForStartup(this._resolveThemeDef()), this._onDidChangeGlassThemePreference.fire();
        }
        _loadSharedPreference() {
          return {
            ...this._loadPreference(),
            customTint: this._preference.customTint
          };
        }
        _syncMainSplashForStartup(t) {
          let e, n;
          switch (t.bucket) {
            case "light":
              e = UI.VS, n = K5s.light;
              break;
            case "lightHighContrast":
              e = UI.HC_LIGHT, n = "#FFFFFF";
              break;
            case "darkHighContrast":
              e = UI.HC_BLACK, n = "#0A0A0A";
              break;
            case "dark":
              e = UI.VS_DARK, n = K5s.dark;
              break;
            default:
              {
                const i = t.bucket;
                throw new Error(`Unexpected glass theme bucket: ${i}`);
              }
          }
          this._persistGlassSplash({
            baseTheme: e,
            background: n
          });
        }
        get _detectColorSchemeForStorage() {
          return this._preference.syncWithIde && this._ideStateInitialized ? this._detectMirror : this._preference.detectColorScheme;
        }
        _resolveThemeDef() {
          return !this._preference.syncWithIde || !this._ideStateInitialized ? this._resolveOwnThemeDef() : this._renderedGlassDefFor(this._ideTarget, this._renderedBucket);
        }
        _applyThemeWhenReady(t) {
          const e = ++this._themeApplyGeneration;
          (async () => {
            try {
              const n = await this._resolveSyntaxTheme(t);
              if (e !== this._themeApplyGeneration) return;
              this._pendingThemeSettingsId = t.settingsId, await this._applyWorkbenchTheme(t, n), e === this._themeApplyGeneration && this._commitTheme(t);
            } catch (n) {
              this._logService.warn("[GlassThemeService] Failed to apply prepared theme", n);
            } finally {
              e === this._themeApplyGeneration && (this._pendingThemeSettingsId = void 0);
            }
          })();
        }
        _applyThemeImmediately(t) {
          const e = ++this._themeApplyGeneration;
          this._commitTheme(t), (async () => {
            try {
              const n = await this._resolveSyntaxTheme(t);
              e === this._themeApplyGeneration && (await this._applyWorkbenchTheme(t, n));
            } catch (n) {
              this._logService.warn("[GlassThemeService] Failed to apply initial workbench theme", n);
            }
          })();
        }
        async _resolveSyntaxTheme(t) {
          const e = this._syntaxThemeSettingsIdForGlassTheme(t.settingsId);
          return e === void 0 ? void 0 : (await this._getWorkbenchThemeBySettingsId(e)) ?? void 0;
        }
        _applyWorkbenchTheme(t, e) {
          const n = t.bucket,
            {
              colorMap: i
            } = this._ensureCacheForDef(t);
          return this._workbenchThemeService.applyGlassTheme({
            colors: t.resolvedColors,
            precomputedColors: i,
            colorScheme: gTC(n),
            baseSettingsId: t.workbenchBaseSettingsId,
            syntaxTheme: e
          });
        }
        _commitTheme(t) {
          if (this._currentSettingsId === t.settingsId) return;
          this._currentSettingsId = t.settingsId;
          const e = this._themeType;
          this._themeType = t.type;
          const n = t.bucket;
          n !== this._colorBucket && (this._colorBucket = n, this._onDidChangeColorBucket.fire(n)), this._updateBodyClasses(t.bodyClass, t.vsCompat), this._stampCursorTokenCss(t);
          const {
            css: i
          } = this._ensureCacheForDef(t);
          this._stampCssRaw(i), this._saveGlassSplash(t), this._stampEditorDynamicCss(), this._applyTintOverlay(), e !== this._themeType && this._onDidChangeThemeType.fire(this._themeType), this._onDidChangeActiveTheme.fire();
        }
        _findThemeDef(t) {
          return this._findThemeDefWithFallback(t, U8i);
        }
        _findThemeDefWithFallback(t, e) {
          const n = this._findStoredThemeDef(t, e);
          return n.builtInId === null ? n : fTC(n.builtInId, this._customThemeSupportEnabled());
        }
        _customThemeSupportEnabled() {
          return this._experimentService.checkFeatureGate(zPi, {
            disableExposureLog: !0
          });
        }