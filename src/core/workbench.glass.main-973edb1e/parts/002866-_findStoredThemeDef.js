_findStoredThemeDef(t, e) {
          const n = XFn(t);
          if (n !== null) return _ee[n];
          const i = Gfc(t);
          if (i !== null) {
            const r = this._resolvedCustomThemeCache.get(t);
            if (r) return r;
            const s = this._customThemes.get(i);
            if (s) {
              const o = DTC(s);
              return this._resolvedCustomThemeCache.set(t, o), o;
            }
          }
          return _ee[e];
        }
        _ensureCacheForDef(t) {
          const e = this._cssCache.get(t.settingsId),
            n = this._colorMapCache.get(t.settingsId);
          if (e !== void 0 && n !== void 0) return {
            css: e,
            colorMap: n
          };
          const i = this._generateCss(t.resolvedColors),
            r = new Map();
          for (const [s, o] of Object.entries(t.resolvedColors)) r.set(s, hs.fromHex(o));
          return this._cssCache.set(t.settingsId, i), this._colorMapCache.set(t.settingsId, r), {
            css: i,
            colorMap: r
          };
        }
        _persistGlassSplash(t) {
          this._splashStorageService.saveGlassSplash({
            splash: t,
            glassPreference: {
              detectColorScheme: this._detectColorSchemeForStorage,
              settingsId: this._preference.settingsId
            }
          }).catch(e => {
            this._logService.warn("[GlassThemeService] Failed to persist splash", e);
          });
        }
        _saveGlassSplash(t) {
          this._persistGlassSplash(this._toGlassSplash(t));
        }
        _toGlassSplash(t) {
          const e = t.resolvedColors,
            n = this._workbenchThemeService.getColorTheme(),
            i = j5s(n.type),
            a = ((i === "dark" || i === "darkHighContrast") === (t.type === "dark") ? n.getColor(Jk)?.toString() : void 0) ?? e[Jk] ?? K5s[t.type];
          return {
            baseTheme: t.vsCompat,
            background: a
          };
        }
        _generateCss(t) {
          const e = [];
          for (const [n, i] of Object.entries(t)) e.push(`${Jvn(n)}: ${i};`);
          return `:root { ${e.join(`
`)} }`;
        }
        _stampCssRaw(t) {
          this._styleEl || (this._styleEl = Ut.document.getElementById(Qfc), this._styleEl || (this._styleEl = Ut.document.createElement("style"), this._styleEl.id = Qfc, Ut.document.head.appendChild(this._styleEl))), this._styleEl.textContent = t;
        }
        _stampCursorTokenCss(t) {
          this._stampGlassColorTokensCss(vTC(t.coreTheme, this._usesNewColors(t, !0)));
        }
        _usesNewColors(t, e) {
          return yTC(t) && this._experimentService.checkFeatureGate("cursor_new_colors", {
            disableExposureLog: !e
          });
        }
        _restampActiveCursorTokenCss() {
          this._currentSettingsId && this._stampCursorTokenCss(this._findThemeDef(this._currentSettingsId));
        }
        _stampGlassColorTokensCss(t) {
          this._themeVariablesStyleEl || (this._themeVariablesStyleEl = Ut.document.getElementById(Zfc), this._themeVariablesStyleEl || (this._themeVariablesStyleEl = Ut.document.createElement("style"), this._themeVariablesStyleEl.id = Zfc, Ut.document.head.appendChild(this._themeVariablesStyleEl))), this._themeVariablesStyleEl.textContent = t;
        }
        _stampEditorDynamicCss() {
          const t = this._workbenchThemeService.getColorTheme();
          this._stampFloatingWidgetCss(this._generateFloatingWidgetVariables(t)), this._stampRegistryCss(this._generateRegistryVariables(t)), this._stampThemingRulesCss(this._generateEditorThemingRules(t));
        }
        _generateRegistryVariables(t) {
          const e = [];
          for (const n of Txr().getColors()) {
            const i = t.getColor(n.id, !0);
            i && e.push(`${Jvn(n.id)}: ${i.toString()};`);
          }
          return `.monaco-editor { ${e.join(`
`)} }`;
        }
        _generateFloatingWidgetVariables(t) {
          const e = [];
          for (const n of Br_) {
            const i = t.getColor(n, !0);
            i && e.push(`${Jvn(n)}: ${i.toString()};`);
          }
          return `body[${B5s}="true"] { ${e.join(`
`)} }`;
        }
        _generateEditorThemingRules(t) {
          const e = new Set(),
            n = {
              addRule: r => {
                e.has(r) || e.add(r);
              }
            };
          for (const r of agc.getThemingParticipants()) r(t, n, this._environmentService);
          const i = [];
          for (const r of e) {
            if (r.includes(".monaco-editor")) {
              i.push(r);
              continue;
            }
            if (r.trimStart().startsWith(":root")) {
              i.push(r.replace(":root", ".monaco-editor"));
              continue;
            }
            r.trimStart().startsWith("@keyframes") && i.push(r);
          }
          return i.join(`
`);
        }
        _stampRegistryCss(t) {
          this._registryStyleEl || (this._registryStyleEl = Ut.document.getElementById(egc), this._registryStyleEl || (this._registryStyleEl = Ut.document.createElement("style"), this._registryStyleEl.id = egc, Ut.document.head.appendChild(this._registryStyleEl))), this._registryStyleEl.textContent = t;
        }
        _stampFloatingWidgetCss(t) {
          this._floatingWidgetStyleEl || (this._floatingWidgetStyleEl = Ut.document.getElementById(Jfc), this._floatingWidgetStyleEl || (this._floatingWidgetStyleEl = Ut.document.createElement("style"), this._floatingWidgetStyleEl.id = Jfc, Ut.document.head.appendChild(this._floatingWidgetStyleEl))), this._floatingWidgetStyleEl.textContent = t;
        }
        _stampThemingRulesCss(t) {
          this._themingRulesStyleEl || (this._themingRulesStyleEl = Ut.document.getElementById(tgc), this._themingRulesStyleEl || (this._themingRulesStyleEl = Ut.document.createElement("style"), this._themingRulesStyleEl.id = tgc, Ut.document.head.appendChild(this._themingRulesStyleEl))), this._themingRulesStyleEl.textContent = t;
        }
        _updateBodyClasses(t, e) {
          const {
            body: n,
            documentElement: i
          } = Ut.document;
          for (const r of Fr_) n.classList.remove(r);
          n.classList.add(t), n.classList.add(e);
          for (const r of Dr_) n.classList.remove(r);
          if (this._environmentService.isGlass) {
            const r = e === UI.HC_BLACK || e === UI.HC_LIGHT,
              s = this.reduceTransparency;
            vr && !r && !s ? n.classList.add(ngc) : (n.classList.add(igc), La && n.classList.add(rgc)), s && n.classList.add(sgc), this._configurationService.getValue(Efn) && n.classList.add(ogc);
          }
          n.getAttribute(B5s) === "true" ? (i.style.backgroundColor = "transparent", n.style.backgroundColor = "transparent") : (i.style.getPropertyValue("background-color") === "transparent" && i.style.removeProperty("background-color"), n.style.getPropertyValue("background-color") === "transparent" && n.style.removeProperty("background-color"));
        }
        _applyTintOverlay() {
          if (this._preference.customTint.intensity <= 0) {
            this._tintStyleEl && (this._tintStyleEl.textContent = "");
            return;
          }
          this._tintStyleEl || (this._tintStyleEl = Ut.document.getElementById(vgc), this._tintStyleEl || (this._tintStyleEl = Ut.document.createElement("style"), this._tintStyleEl.id = vgc, Ut.document.head.appendChild(this._tintStyleEl)));
          const t = this._findThemeDef(this._currentSettingsId || this._preference.settingsId),
            e = t.coreTheme,
            {
              hue: n,
              intensity: i
            } = this._preference.customTint,
            r = [];
          for (const {
            token: o,
            chromaScale: a,
            hueShift: l
          } of Lr_) {
            const c = q2e(e[o]),
              u = Math.min(i * (a ?? 1), 100),
              d = l ? A8p(c, n) : x8p({
                hex: c,
                targetHue: n,
                intensity: u
              });
            r.push(`	--cursor-${o}: ${d};`);
          }
          const s = `body.${t.bodyClass}[data-cursor-glass-mode="true"]`;
          this._tintStyleEl.textContent = `${s} {
${r.join(`
`)}
}`;
        }
        _syntaxThemeSettingsIdForGlassTheme(t) {
          const e = Gfc(t);
          return e === null ? void 0 : this._customThemes.get(e)?.vscodeThemeSettingsId;
        }
        _reassertWorkbenchTheme() {
          if (this._isReassertingWorkbenchTheme || !this._currentSettingsId) return;
          const e = this._findThemeDef(this._currentSettingsId).workbenchBaseSettingsId;
          this._isReassertingWorkbenchTheme = !0, this._workbenchThemeService.getColorThemes().then(n => {
            const i = n.find(s => s.settingsId === e);
            if (!(!i || this._workbenchThemeService.getColorTheme().id === i.id)) return this._workbenchThemeService.setColorTheme(i, void 0).then(() => {});
          }).catch(n => {
            this._logService.warn("[GlassThemeService] Failed to reassert workbench theme", n);
          }).finally(() => {
            this._isReassertingWorkbenchTheme = !1;
          });
        }
        _buildCoreThemeFromPartial(t) {
          const n = {
            ...Wfc(t.appearance, t.highContrast)
          };
          for (const i of sJ) {
            const r = PYr[i],
              s = t.tokens[i] ?? (r === void 0 ? void 0 : t.tokens[r]);
            typeof s == "string" && s.length > 0 && (n[i] = s);
          }
          return {
            ...n,
            name: t.name,
            appearance: t.appearance,
            highContrast: t.highContrast
          };
        }
        _parseCursorCoreThemeYaml(t) {
          let e;
          try {
            e = cKt.load(t, {});
          } catch (a) {
            const l = a instanceof Error ? a.message : String(a);
            throw new m7e(`Failed to parse YAML: ${l}`);
          }
          const n = mr_.safeParse(e);
          if (!n.success) throw typeof e != "object" || e === null || Array.isArray(e) ? new m7e("YAML must be a mapping of theme fields to values.") : new m7e('YAML is missing required field "name".');
          const i = n.data,
            r = $fc(i.appearance),
            s = Hfc(i.highContrast, typeof i.appearance == "string" ? i.appearance : void 0),
            o = {};
          for (const a of sJ) {
            const l = Pr_(i, a);
            if (typeof l == "string") {
              const c = zfc(l, `YAML field "${a}"`);
              c !== void 0 && (o[a] = c);
            }
          }
          return this._buildCoreThemeFromPartial({
            name: i.name,
            appearance: r,
            highContrast: s,
            tokens: o
          });
        }
        _serializeCursorCoreThemeAsYaml(t) {
          const e = {
            name: t.name,
            appearance: t.appearance,
            highContrast: t.highContrast
          };
          for (const n of sJ) e[n] = t[n];
          return cKt.dump(e, {
            indent: 2,
            lineWidth: -1,
            quotingType: '"',
            forceQuotes: !1
          });
        }
        _loadCustomThemesFromStorage() {
          const t = this._storageService.get(V5s, qo.APPLICATION);
          if (t === void 0) return new Map();
          let e;
          try {
            e = JSON.parse(t);
          } catch {
            return new Map();
          }
          const n = pr_.safeParse(e);
          if (!n.success) return new Map();
          const i = new Map();
          for (const [r, s] of Object.entries(n.data.themes)) {
            const o = this._parsePersistedCustomThemeRecord(r, s);
            o && i.set(o.id, o);
          }
          return i;
        }
        _parsePersistedCustomThemeRecord(t, e) {
          const n = hr_.safeParse(e);
          if (!n.success) return null;
          const i = n.data,
            r = typeof i.definition.appearance == "string" ? i.definition.appearance : void 0,
            s = $fc(i.definition.appearance),
            o = Hfc(i.definition.highContrast, r),
            a = {};
          for (const d of sJ) {
            const h = Pr_(i.definition, d);
            if (typeof h == "string") try {
              const p = zfc(h, `persisted theme field "${d}"`);
              p !== void 0 && (a[d] = p);
            } catch {}
          }
          const l = this._buildCoreThemeFromPartial({
              name: i.name,
              appearance: s,
              highContrast: o,
              tokens: a
            }),
            c = i.createdAt ?? Date.now(),
            u = i.updatedAt ?? c;
          return {
            id: t,
            name: i.name,
            source: i.source,
            bucket: H5s(l),
            definition: l,
            ...(i.vscodeThemeSettingsId !== void 0 ? {
              vscodeThemeSettingsId: i.vscodeThemeSettingsId
            } : {}),
            createdAt: c,
            updatedAt: u
          };
        }
        _saveCustomThemesToStorage() {
          const t = {};
          for (const [n, i] of this._customThemes) t[n] = i;
          const e = {
            _v: jfc,
            themes: t
          };
          this._storageService.store(V5s, JSON.stringify(e), qo.APPLICATION, qg.MACHINE);
        }
        listAllThemes() {
          if (this._cachedAllThemes === null) {
            const t = Array.from(this._customThemes.values()).map(Vfc),
              e = [...EPt._builtInSummaries, ...t].sort((i, r) => i.name.localeCompare(r.name)),
              n = this._customThemeSupportEnabled();
            this._cachedAllThemes = e.filter(i => GPn(i.settingsId, n) === i.settingsId), this._cachedThemeSummariesBySettingsId = new Map(e.map(i => [i.settingsId, i]));
          }
          return this._cachedAllThemes;
        }
        getThemeSummary(t) {
          return this.listAllThemes(), this._cachedThemeSummariesBySettingsId?.get(t);
        }
        getThemeDefinition(t) {
          return {
            ...this._findThemeDef(t).coreTheme
          };
        }
        getThemeTokenStyle(t) {
          const e = this._findThemeDef(t);
          return _TC(e.coreTheme, this._usesNewColors(e, !1));
        }
        getCustomThemeRecord(t) {
          return this._customThemes.get(t);
        }
        async listImportableWorkbenchThemes() {
          const t = new Set(KFn.map(n => n.settingsId));
          for (const n of this.listAllThemes()) n.source === "built-in" && t.add(n.settingsId), n.vscodeThemeSettingsId !== void 0 && t.add(n.vscodeThemeSettingsId);
          return (await this._getPassiveWorkbenchThemes()).filter(n => !t.has(n.settingsId));
        }
        importThemeFromYaml(t) {
          return this._trackCustomThemeChange({
            action: "import",
            importFormat: "yaml"
          }, () => {
            const e = this._parseCursorCoreThemeYaml(t);
            return this._upsertCustomTheme({
              source: "imported",
              definition: e,
              displayName: e.name
            });
          });
        }
        importThemeFromVsCodeJson(t) {
          return this._trackCustomThemeChange({
            action: "import",
            importFormat: "vscode_json"
          }, () => {
            const e = wTC(t);
            return this._upsertCustomTheme({
              source: "vscode",
              definition: e,
              displayName: e.name
            });
          });
        }
        async importThemeFromWorkbenchSettingsId(t) {
          const e = {
            action: "import",
            importFormat: "ide_theme"
          };
          let n;
          try {
            n = await this._importWorkbenchTheme(t);
          } catch (i) {
            throw this._logCustomThemeChange(e, void 0), i;
          }
          return this._logCustomThemeChange(e, n), n;
        }
        async _importWorkbenchTheme(t) {
          const e = await this._getWorkbenchThemeBySettingsId(t);
          if (!e) throw new m7e(`No installed VSCode theme found with id "${t}"`);
          return e instanceof iEe && (await e.ensureLoaded(this._extensionResourceLoaderService)), this._upsertCustomTheme({
            source: "vscode",
            definition: TTC(e),
            displayName: e.label,
            vscodeThemeSettingsId: t
          });
        }
        async _getWorkbenchThemeBySettingsId(t) {
          const e = await this._workbenchThemeService.getColorThemeBySettingsId(t);
          return e !== null ? e : (await this._getPassiveWorkbenchThemes()).find(i => i.settingsId === t) ?? null;
        }
        _getPassiveWorkbenchThemes() {
          if (this._passiveWorkbenchThemesPromise === void 0) {
            const t = this._scanPassiveWorkbenchThemes();
            let e;
            e = t.catch(n => {
              throw this._passiveWorkbenchThemesPromise === e && (this._passiveWorkbenchThemesPromise = void 0), n;
            }), this._passiveWorkbenchThemesPromise = e;
          }
          return this._passiveWorkbenchThemesPromise;
        }
        _invalidatePassiveWorkbenchThemes() {
          this._passiveWorkbenchThemesPromise = void 0, this._ideBucketCache.clear(), this._currentSettingsId && this._applyThemeWhenReady(this._findThemeDef(this._currentSettingsId));
        }
        async _scanPassiveWorkbenchThemes() {
          const t = await this._extensionsScannerService.scanAllExtensions({
            language: oM,
            checkControlFile: !0
          }, {
            language: oM,
            profileLocation: this._userDataProfileService.currentProfile.extensionsResource,
            useCache: !0
          });
          let e = [];
          try {
            e = await this._extensionsScannerService.scanExtensionsUnderDevelopment(t, {
              language: oM
            });
          } catch (s) {
            this._logService.error("[GlassThemeService] Failed to scan extensions under development for theme imports", s);
          }
          const n = this._environmentService.remoteAuthority !== void 0 ? [] : await this._extensionManagementService.getInstalledWorkspaceExtensions(!1);
          return NTC(t.map(Mr_), n, e.map(Mr_)).filter(s => this._extensionEnablementService.isEnabled(s)).flatMap(s => {
            const o = fTe.fromName(s.manifest.publisher, s.manifest.name, s.isBuiltin);
            return (s.manifest.contributes?.themes ?? []).map(l => iEe.fromExtensionTheme(l, js(s.location, l.path), o));
          }).filter(s => !Nr_.has(s.settingsId));
        }
        removeCustomTheme(t) {
          const e = this._customThemes.get(t);
          if (e === void 0) return;
          this._customThemes.delete(t);
          const n = F8i(t);
          this._onCustomThemesMutated(), this._logCustomThemeChange({
            action: "delete"
          }, e);
          const i = nQ[Ry.Dark];
          (this._preference.settingsId === n || this._preference.highContrastSettingsId === n || xtn.some(s => this._preference.bucketSettingsIds[s] === n)) && (this._preference = {
            ...this._preference,
            settingsId: this._preference.settingsId === n ? i : this._preference.settingsId,
            highContrastSettingsId: this._preference.highContrastSettingsId === n ? void 0 : this._preference.highContrastSettingsId,
            bucketSettingsIds: Object.fromEntries(xtn.map(s => [s, this._preference.bucketSettingsIds[s] === n ? CPt(s).settingsId : this._preference.bucketSettingsIds[s]]))
          }, this._savePreference(), this._rendersByRule() ? this._reconcileFromIde("configuration") : this._applyThemeWhenReady(this._resolveThemeDef()));
        }
        duplicateThemeBySettingsId(t) {
          return this._trackCustomThemeChange({
            action: "duplicate"
          }, () => {
            const e = this._findThemeDef(t);
            return this._upsertCustomTheme({
              source: "user",
              definition: {
                ...e.coreTheme,
                name: `${e.coreTheme.name} (copy)`
              },
              displayName: `${e.label} (copy)`
            });
          });
        }
        createCustomTheme(t) {
          return this._trackCustomThemeChange({
            action: "create"
          }, () => this._upsertCustomTheme({
            source: "user",
            definition: t,
            displayName: t.name
          }));
        }
        updateCustomTheme(t, e) {
          return this._trackCustomThemeChange({
            action: "edit"
          }, () => this._updateCustomTheme(t, e));
        }
        _updateCustomTheme(t, e) {
          const n = this._customThemes.get(t);
          if (!n) throw new m7e(`No custom theme found with id "${t}"`);
          const i = QFn(e),
            r = {
              ...n,
              name: i.name,
              bucket: H5s(i),
              definition: i,
              updatedAt: Date.now()
            };
          this._customThemes.set(t, r);
          const s = F8i(t),
            o = this._currentSettingsId === s;
          return this._onCustomThemesMutated(s), o && this._applyThemeWhenReady(this._resolveThemeDef()), Vfc(r);
        }
        exportThemeAsYaml(t) {
          const e = this._findThemeDef(t);
          return this._serializeCursorCoreThemeAsYaml(QFn(e.coreTheme));
        }
        _trackCustomThemeChange(t, e) {
          let n;
          try {
            n = e();
          } catch (i) {
            throw this._logCustomThemeChange(t, void 0), i;
          }
          return this._logCustomThemeChange(t, n), n;
        }
        _logCustomThemeChange(t, e) {
          this._analyticsService.trackEvent("glass.custom_theme.changed", {
            ...t,
            outcome: e === void 0 ? "failure" : "success",
            ...(e === void 0 ? {} : {
              bucket: e.bucket
            }),
            customThemeCount: this._customThemes.size
          });
        }
        _findCustomThemeRecordByVsCodeSettingsId(t) {
          for (const e of this._customThemes.values()) if (e.vscodeThemeSettingsId === t) return e;
        }
        _upsertCustomTheme(t) {
          const e = {
              ...t,
              definition: QFn(t.definition)
            },
            n = e.vscodeThemeSettingsId !== void 0 ? this._findCustomThemeRecordByVsCodeSettingsId(e.vscodeThemeSettingsId) : void 0;
          if (n === void 0 && this._customThemes.size >= _gc) throw new m7e(`You can only save up to ${_gc} custom themes. Delete one and try again.`);
          const i = n !== void 0 ? {
            ...n,
            name: e.displayName,
            source: e.source,
            bucket: H5s(e.definition),
            definition: e.definition,
            ...(e.vscodeThemeSettingsId !== void 0 ? {
              vscodeThemeSettingsId: e.vscodeThemeSettingsId
            } : {}),
            updatedAt: Date.now()
          } : ETC(e);
          this._customThemes.set(i.id, i);
          const r = n !== void 0 ? F8i(i.id) : null,
            s = r !== null && this._currentSettingsId === r;
          return this._onCustomThemesMutated(r), s && r !== null && this._applyThemeWhenReady(this._findThemeDef(r)), Vfc(i);
        }
        _onCustomThemesMutated(t = null, e = !0) {
          this._resolvedCustomThemeCache.clear();
          for (const n of this._cssCache.keys()) $5s(n) && this._cssCache.delete(n);
          for (const n of this._colorMapCache.keys()) $5s(n) && this._colorMapCache.delete(n);
          t !== null && this._currentSettingsId === t && (this._currentSettingsId = ""), e && this._saveCustomThemesToStorage(), this._cachedAllThemes = null, this._cachedThemeSummariesBySettingsId = null, this._onDidChangeCustomThemes.fire();
        }