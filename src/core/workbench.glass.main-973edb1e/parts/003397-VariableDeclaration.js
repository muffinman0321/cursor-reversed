var RYE = JKE(),
  PYE = eYE(),
  MYE = tYE(),
  AYs = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
      super(), this.storageService = e, this.configurationService = n, this.environmentService = i, this.extensionResourceLoaderService = s, this.logService = a, this.hostColorService = l, this.userDataInitializationService = c, this.languageService = u, this.contextKeyService = d, this.reactiveStorageService = h, this.experimentService = f, this.userDataProfileService = g, this.colorThemingParticipantChangeListener = this._register(new ei()), this.container = o.mainContainer, this.ownsGlobalStyles = this.computeOwnsGlobalStyles(p), this.settings = new gYE(n, l), this.colorThemeRegistry = this._register(new Z$c(RYE, iEe.fromExtensionTheme)), this.colorThemeWatcher = this._register(new sHc(r, i, this.reloadCurrentColorTheme.bind(this))), this.onColorThemeChange = this._register(new Ze({
        leakWarningThreshold: 400
      })), this.currentColorTheme = iEe.createUnloadedTheme(""), this.colorThemeSequencer = new pAe(), this.fileIconThemeWatcher = this._register(new sHc(r, i, this.reloadCurrentFileIconTheme.bind(this))), this.fileIconThemeRegistry = this._register(new Z$c(PYE, Tsn.fromExtensionTheme, !0, Tsn.noIconTheme)), this.fileIconThemeLoader = new KKE(s, u), this.onFileIconThemeChange = this._register(new Ze({
        leakWarningThreshold: 400
      })), this.currentFileIconTheme = Tsn.createUnloadedTheme(""), this.fileIconThemeSequencer = new pAe(), this.productIconThemeWatcher = this._register(new sHc(r, i, this.reloadCurrentProductIconTheme.bind(this))), this.productIconThemeRegistry = this._register(new Z$c(MYE, Rsn.fromExtensionTheme, !0, Rsn.defaultTheme)), this.onProductIconThemeChange = this._register(new Ze()), this.currentProductIconTheme = Rsn.createUnloadedTheme(""), this.productIconThemeSequencer = new pAe(), this._register(this.onDidColorThemeChange(T => Txr().notifyThemeUpdate(T)));
      let _ = iEe.fromStorageData(this.storageService);
      const b = GPn(this.settings.colorTheme, this.gatedColorThemesEnabled());
      _ && b !== _.settingsId && (_ = void 0);
      const y = b === fI.COLOR_THEME_LIGHT ? Mqf : b === fI.COLOR_THEME_DARK ? Pqf : void 0;
      if (!_) {
        const T = i.options?.initialColorTheme;
        T && (_ = iEe.createUnloadedThemeForThemeType(T.themeType, T.colors ?? y));
      }
      if (!_) {
        const T = this.settings.getPreferredColorScheme() ?? (ih ? Lg.LIGHT : Lg.DARK);
        _ = iEe.createUnloadedThemeForThemeType(T, y);
      }
      _.setCustomizations(this.settings), this.applyTheme(_, void 0, !0);
      const S = Tsn.fromStorageData(this.storageService);
      S && this.applyAndSetFileIconTheme(S, !0);
      const k = Rsn.fromStorageData(this.storageService);
      if (k && this.applyAndSetProductIconTheme(k, !0), this.ownsGlobalStyles && t.whenInstalledExtensionsRegistered().then(T => {
        this.installConfigurationListener(), this.installPreferredSchemeListener(), this.installRegistryListeners(), this.installGatedColorThemesListener(), this._register(mYE(this.configurationService, this.storageService, r, this.userDataProfileService, this.userDataInitializationService.whenInitializationFinished())), this.initialize().catch(Sr);
      }), this.ownsGlobalStyles) {
        let T = function () {
          I.textContent = A.getCSS();
        };
        var w = T;
        const I = mP();
        I.id = "codiconStyles";
        const A = this._register(CYE(this)),
          P = this._register(new Wu(T, 0));
        this._register(A.onDidChange(() => P.schedule())), P.schedule();
        const M = Gp.asBrowserUri(`${tfd}/theme-seti/icons/seti.woff`),
          N = mP();
        N.id = "setiFontFace", N.textContent = `@font-face { font-family: "seti"; src: url("${M.toString(!0)}") format("woff"); font-weight: normal; font-style: normal; font-display: block; }`;
      }
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    computeOwnsGlobalStyles(t) {
      return !0;
    }
    initialize() {
      const t = this.environmentService.extensionDevelopmentLocationURI,
        e = t && t.length === 1 ? t[0] : void 0,
        n = async () => {
          const r = this.colorThemeRegistry.findThemeByExtensionLocation(e);
          if (r.length) {
            const o = r.find(a => a.type === this.currentColorTheme.type);
            return this.setColorTheme(o ? o.id : r[0].id, void 0);
          }
          let s = this.colorThemeRegistry.findThemeBySettingsId(this.getEffectiveColorThemeSettingsId(), void 0);
          if (!s) {
            await this.userDataInitializationService.whenInitializationFinished();
            const o = this.currentColorTheme.type === Lg.LIGHT ? fI.COLOR_THEME_LIGHT : fI.COLOR_THEME_DARK;
            s = this.colorThemeRegistry.findThemeBySettingsId(this.getEffectiveColorThemeSettingsId(), o);
          }
          return this.setColorTheme(s && s.id, void 0);
        },
        i = async () => {
          const r = this.productIconThemeRegistry.findThemeByExtensionLocation(e);
          if (r.length) return this.setProductIconTheme(r[0].id, 8);
          let s = this.productIconThemeRegistry.findThemeBySettingsId(this.settings.productIconTheme);
          return s || (await this.userDataInitializationService.whenInitializationFinished(), s = this.productIconThemeRegistry.findThemeBySettingsId(this.settings.productIconTheme)), this.setProductIconTheme(s ? s.id : TVi, void 0);
        };
      return Promise.all([n(), this.initializeFileIconTheme(e), i()]);
    }
    async initializeFileIconTheme(t) {
      const e = this.fileIconThemeRegistry.findThemeByExtensionLocation(t);
      if (e.length) return this.setFileIconTheme(e[0].id, 8);
      let n = this.fileIconThemeRegistry.findThemeBySettingsId(this.settings.fileIconTheme);
      return n || (await this.userDataInitializationService.whenInitializationFinished(), n = this.fileIconThemeRegistry.findThemeBySettingsId(this.settings.fileIconTheme)), this.setFileIconTheme(n ? n.id : EVi, void 0);
    }
    installConfigurationListener() {
      this._register(this.configurationService.onDidChangeConfiguration(t => {
        if (this.shouldRestoreColorThemeOnConfigurationChange(t) && this.restoreColorTheme(), t.affectsConfiguration(yh.FILE_ICON_THEME) && this.restoreFileIconTheme(), t.affectsConfiguration(yh.PRODUCT_ICON_THEME) && this.restoreProductIconTheme(), this.currentColorTheme) {
          let e = !1;
          t.affectsConfiguration(yh.COLOR_CUSTOMIZATIONS) && (this.applyColorCustomizations(), e = !0), t.affectsConfiguration(yh.TOKEN_COLOR_CUSTOMIZATIONS) && (this.currentColorTheme.setCustomTokenColors(this.settings.tokenColorCustomizations), e = !0), t.affectsConfiguration(yh.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS) && (this.currentColorTheme.setCustomSemanticTokenColors(this.settings.semanticTokenColorCustomizations), e = !0), e && (this.updateDynamicCSSRules(this.currentColorTheme), this.onColorThemeChange.fire(this.currentColorTheme));
        }
      }));
    }
    installRegistryListeners() {
      let t;
      this._register(this.colorThemeRegistry.onDidChange(async i => {
        if (tHc(this.availableColorThemes(i.themes)), await this.restoreColorTheme()) this.currentColorTheme.settingsId === fI.COLOR_THEME_DARK && !Dv(t) && (await this.colorThemeRegistry.findThemeById(t)) ? (await this.setColorTheme(t, "auto"), t = void 0) : i.added.some(r => r.settingsId === this.currentColorTheme.settingsId) && (await this.reloadCurrentColorTheme());else if (i.removed.some(r => r.settingsId === this.currentColorTheme.settingsId)) {
          t = this.currentColorTheme.id;
          const r = this.colorThemeRegistry.findThemeBySettingsId(fI.COLOR_THEME_DARK);
          await this.setColorTheme(r, "auto");
        }
      }));
      let e;
      this._register(this._register(this.fileIconThemeRegistry.onDidChange(async i => {
        WCb(i.themes), (await this.restoreFileIconTheme()) ? this.currentFileIconTheme.id === EVi && !Dv(e) && this.fileIconThemeRegistry.findThemeById(e) ? (await this.setFileIconTheme(e, "auto"), e = void 0) : i.added.some(r => r.settingsId === this.currentFileIconTheme.settingsId) && (await this.reloadCurrentFileIconTheme()) : i.removed.some(r => r.settingsId === this.currentFileIconTheme.settingsId) && (e = this.currentFileIconTheme.id, await this.setFileIconTheme(EVi, "auto"));
      })));
      let n;
      return this._register(this.productIconThemeRegistry.onDidChange(async i => {
        GCb(i.themes), (await this.restoreProductIconTheme()) ? this.currentProductIconTheme.id === TVi && !Dv(n) && this.productIconThemeRegistry.findThemeById(n) ? (await this.setProductIconTheme(n, "auto"), n = void 0) : i.added.some(r => r.settingsId === this.currentProductIconTheme.settingsId) && (await this.reloadCurrentProductIconTheme()) : i.removed.some(r => r.settingsId === this.currentProductIconTheme.settingsId) && (n = this.currentProductIconTheme.id, await this.setProductIconTheme(TVi, "auto"));
      })), this._register(this.languageService.onDidChange(() => this.reloadCurrentFileIconTheme())), Promise.all([this.getColorThemes(), this.getFileIconThemes(), this.getProductIconThemes()]).then(([i, r, s]) => {
        tHc(i), WCb(r), GCb(s);
      });
    }
    installGatedColorThemesListener() {
      this._register(this.experimentService.getFeatureGateProperty(zPi).event(async () => {
        tHc(await this.getColorThemes()), await this.restoreColorTheme();
      }));
    }
    gatedColorThemesEnabled() {
      return this.experimentService.checkFeatureGate(zPi, {
        disableExposureLog: !0
      });
    }
    isColorThemeAvailable(t) {
      return this.gatedColorThemesEnabled() || !VPi.has(t);
    }
    availableColorThemes(t) {
      return this.gatedColorThemesEnabled() ? t : t.filter(e => !VPi.has(e.settingsId));
    }
    shouldRestoreColorThemeOnConfigurationChange(t) {
      return t.affectsConfiguration(yh.COLOR_THEME) || t.affectsConfiguration(yh.PREFERRED_DARK_THEME) || t.affectsConfiguration(yh.PREFERRED_LIGHT_THEME) || t.affectsConfiguration(yh.PREFERRED_HC_DARK_THEME) || t.affectsConfiguration(yh.PREFERRED_HC_LIGHT_THEME) || t.affectsConfiguration(yh.DETECT_COLOR_SCHEME) || t.affectsConfiguration(yh.DETECT_HC) || t.affectsConfiguration(yh.SYSTEM_COLOR_THEME);
    }
    applyColorCustomizations() {
      this.currentColorTheme.setCustomColors(this.settings.colorCustomizations);
    }
    installPreferredSchemeListener() {
      this._register(this.hostColorService.onDidChangeColorScheme(() => {
        this.onHostColorSchemeChanged();
      }));
    }
    onHostColorSchemeChanged() {
      this.settings.isDetectingColorScheme() && this.restoreColorTheme();
    }
    getEffectiveColorThemeSettingsId() {
      return GPn(this.settings.colorTheme, this.gatedColorThemesEnabled());
    }
    getColorTheme() {
      return this.currentColorTheme;
    }
    applyGlassTheme(t) {
      return Promise.resolve();
    }
    async getColorThemes() {
      return this.availableColorThemes(this.colorThemeRegistry.getThemes());
    }
    async getColorThemeBySettingsId(t) {
      const e = this.colorThemeRegistry.findThemeBySettingsId(t);
      return !e || !this.isColorThemeAvailable(e.settingsId) ? null : (await e.ensureLoaded(this.extensionResourceLoaderService), e);
    }
    getPreferredColorScheme() {
      return this.settings.getPreferredColorScheme();
    }
    async getMarketplaceColorThemes(t, e, n) {
      const i = await this.extensionResourceLoaderService.getExtensionGalleryResourceURL({
        publisher: t,
        name: e,
        version: n
      }, "extension");
      if (i) try {
        const r = await this.extensionResourceLoaderService.readExtensionResource(js(i, "package.json"));
        return this.colorThemeRegistry.getMarketplaceThemes(JSON.parse(r), i, fTe.fromName(t, e));
      } catch (r) {
        this.logService.error("Problem loading themes from marketplace", r);
      }
      return [];
    }
    get onDidColorThemeChange() {
      return this.onColorThemeChange.event;
    }
    setColorTheme(t, e) {
      return this.colorThemeSequencer.queue(async () => this.internalSetColorTheme(t, e));
    }
    async internalSetColorTheme(t, e) {
      if (!t) return null;
      const n = Zo(t) ? AYE(t) : t.id;
      if (this.currentColorTheme.isLoaded && n === this.currentColorTheme.id) return this.persistColorTheme(this.currentColorTheme, e), this.settings.setColorTheme(this.currentColorTheme, e);
      let i = this.colorThemeRegistry.findThemeById(n);
      if (!i) if (t instanceof iEe) i = t;else return null;
      try {
        return await i.ensureLoaded(this.extensionResourceLoaderService), i.setCustomizations(this.settings), this.applyTheme(i, e);
      } catch (r) {
        throw new Error(D(13075, null, i.location?.toString(), r.message));
      }
    }
    reloadCurrentColorTheme() {
      return this.colorThemeSequencer.queue(async () => {
        try {
          const t = this.colorThemeRegistry.findThemeBySettingsId(this.currentColorTheme.settingsId) || this.currentColorTheme;
          await t.reload(this.extensionResourceLoaderService), t.setCustomizations(this.settings), await this.applyTheme(t, void 0, !1);
        } catch {
          this.logService.info("Unable to reload {0}: {1}", this.currentColorTheme.location?.toString());
        }
      });
    }
    async restoreColorTheme() {
      return this.colorThemeSequencer.queue(async () => {
        const t = this.getEffectiveColorThemeSettingsId(),
          e = this.colorThemeRegistry.findThemeBySettingsId(t);
        return e ? (t !== this.currentColorTheme.settingsId ? await this.internalSetColorTheme(e.id, void 0) : e !== this.currentColorTheme && (await e.ensureLoaded(this.extensionResourceLoaderService), e.setCustomizations(this.settings), await this.applyTheme(e, void 0, !0)), !0) : !1;
      });
    }
    updateDynamicCSSRules(t) {
      if (!this.ownsGlobalStyles) return;
      const e = new Set(),
        n = {
          addRule: r => {
            e.has(r) || e.add(r);
          }
        };
      n.addRule(".monaco-workbench { forced-color-adjust: none; }"), zCb.getThemingParticipants().forEach(r => r(t, n, this.environmentService));
      const i = [];
      for (const r of Txr().getColors()) {
        const s = t.getColor(r.id, !0);
        s && i.push(`${Jvn(r.id)}: ${s.toString()};`);
      }
      n.addRule(`:root { ${i.join(`
`)} }`), RYs([...e].join(`
`), EYE);
    }
    applyTheme(t, e, n = !1) {
      return t.syntaxSourceSettingsId === void 0 ? this.colorThemeSyntaxBase = t : this.colorThemeSyntaxBase && (t = this.colorThemeSyntaxBase), this.colorThemeSyntaxOverride && (t = iEe.createLoadedSyntaxComposite(t, this.colorThemeSyntaxOverride)), this.updateDynamicCSSRules(t), this.applyColorThemeClassNames(t), this.currentColorTheme.clearCaches(), this.currentColorTheme = t, this.applyThemeColorOverrides(), this.colorThemingParticipantChangeListener.value || (this.colorThemingParticipantChangeListener.value = zCb.onThemingParticipantAdded(i => this.updateDynamicCSSRules(this.currentColorTheme))), this.colorThemeWatcher.update(t), n ? Promise.resolve(null) : (this.onColorThemeChange.fire(this.currentColorTheme), this.persistColorTheme(t, e), this.settings.setColorTheme(this.currentColorTheme, e));
    }
    applyColorThemeClassNames(t) {
      this.currentColorTheme.id ? this.container.classList.remove(...this.currentColorTheme.classNames) : this.container.classList.remove(UI.VS, UI.VS_DARK, UI.HC_BLACK, UI.HC_LIGHT), this.container.classList.add(...t.classNames);
    }
    applyThemeColorOverrides() {}
    persistColorTheme(t, e) {
      t.isLoaded && e !== "preview" && t.toStorage(this.storageService);
    }
    async getFileIconThemes() {
      return this.fileIconThemeRegistry.getThemes();
    }
    getFileIconTheme() {
      return this.currentFileIconTheme;
    }
    get onDidFileIconThemeChange() {
      return this.onFileIconThemeChange.event;
    }
    async setFileIconTheme(t, e) {
      return this.fileIconThemeSequencer.queue(async () => this.internalSetFileIconTheme(t, e));
    }
    async internalSetFileIconTheme(t, e) {
      t === void 0 && (t = "");
      const n = Zo(t) ? t : t.id;
      if (n !== this.currentFileIconTheme.id || !this.currentFileIconTheme.isLoaded) {
        let r = this.fileIconThemeRegistry.findThemeById(n);
        !r && t instanceof Tsn && (r = t), r || (r = Tsn.noIconTheme), await r.ensureLoaded(this.fileIconThemeLoader), this.applyAndSetFileIconTheme(r);
      }
      const i = this.currentFileIconTheme;
      return i.isLoaded && e !== "preview" && (!i.location || !AEn(i.location)) && i.toStorage(this.storageService), await this.settings.setFileIconTheme(this.currentFileIconTheme, e), i;
    }
    async getMarketplaceFileIconThemes(t, e, n) {
      const i = await this.extensionResourceLoaderService.getExtensionGalleryResourceURL({
        publisher: t,
        name: e,
        version: n
      }, "extension");
      if (i) try {
        const r = await this.extensionResourceLoaderService.readExtensionResource(js(i, "package.json"));
        return this.fileIconThemeRegistry.getMarketplaceThemes(JSON.parse(r), i, fTe.fromName(t, e));
      } catch (r) {
        this.logService.error("Problem loading themes from marketplace", r);
      }
      return [];
    }
    async reloadCurrentFileIconTheme() {
      return this.fileIconThemeSequencer.queue(async () => {
        await this.currentFileIconTheme.reload(this.fileIconThemeLoader), this.applyAndSetFileIconTheme(this.currentFileIconTheme);
      });
    }
    async restoreFileIconTheme() {
      return this.fileIconThemeSequencer.queue(async () => {
        const {
          theme: t,
          isCurrent: e
        } = this.getFileIconThemeRestoreMatch();
        return t ? (e ? t !== this.currentFileIconTheme && (await t.ensureLoaded(this.fileIconThemeLoader), this.applyAndSetFileIconTheme(t, !0)) : await this.internalSetFileIconTheme(t.id, void 0), !0) : !1;
      });
    }
    getFileIconThemeRestoreMatch() {
      const t = this.settings.fileIconTheme,
        e = this.fileIconThemeRegistry.findThemeBySettingsId(t);
      return {
        theme: e,
        isCurrent: !!e && t === this.currentFileIconTheme.settingsId
      };
    }
    applyAndSetFileIconTheme(t, e = !1) {
      this.currentFileIconTheme = t, this.ownsGlobalStyles && RYs(t.styleSheetContent, IYE);
      const n = this.getFileIconClassTarget();
      t.id ? n.classList.add(qCb) : n.classList.remove(qCb), this.fileIconThemeWatcher.update(t), e || this.onFileIconThemeChange.fire(this.currentFileIconTheme);
    }
    getFileIconClassTarget() {
      return this.container;
    }
    async getProductIconThemes() {
      return this.productIconThemeRegistry.getThemes();
    }
    getProductIconTheme() {
      return this.currentProductIconTheme;
    }
    get onDidProductIconThemeChange() {
      return this.onProductIconThemeChange.event;
    }
    async setProductIconTheme(t, e) {
      return this.productIconThemeSequencer.queue(async () => this.internalSetProductIconTheme(t, e));
    }
    async internalSetProductIconTheme(t, e) {
      t === void 0 && (t = "");
      const n = Zo(t) ? t : t.id;
      if (n !== this.currentProductIconTheme.id || !this.currentProductIconTheme.isLoaded) {
        let r = this.productIconThemeRegistry.findThemeById(n);
        !r && t instanceof Rsn && (r = t), r || (r = Rsn.defaultTheme), await r.ensureLoaded(this.extensionResourceLoaderService, this.logService), this.applyAndSetProductIconTheme(r);
      }
      const i = this.currentProductIconTheme;
      return i.isLoaded && e !== "preview" && (!i.location || !AEn(i.location)) && i.toStorage(this.storageService), await this.settings.setProductIconTheme(this.currentProductIconTheme, e), i;
    }
    async getMarketplaceProductIconThemes(t, e, n) {
      const i = await this.extensionResourceLoaderService.getExtensionGalleryResourceURL({
        publisher: t,
        name: e,
        version: n
      }, "extension");
      if (i) try {
        const r = await this.extensionResourceLoaderService.readExtensionResource(js(i, "package.json"));
        return this.productIconThemeRegistry.getMarketplaceThemes(JSON.parse(r), i, fTe.fromName(t, e));
      } catch (r) {
        this.logService.error("Problem loading themes from marketplace", r);
      }
      return [];
    }
    async reloadCurrentProductIconTheme() {
      return this.productIconThemeSequencer.queue(async () => {
        await this.currentProductIconTheme.reload(this.extensionResourceLoaderService, this.logService), this.applyAndSetProductIconTheme(this.currentProductIconTheme);
      });
    }
    async restoreProductIconTheme() {
      return this.productIconThemeSequencer.queue(async () => {
        const t = this.settings.productIconTheme,
          e = this.productIconThemeRegistry.findThemeBySettingsId(t);
        return e ? (t !== this.currentProductIconTheme.settingsId ? await this.internalSetProductIconTheme(e.id, void 0) : e !== this.currentProductIconTheme && (await e.ensureLoaded(this.extensionResourceLoaderService, this.logService), this.applyAndSetProductIconTheme(e, !0)), !0) : !1;
      });
    }
    applyAndSetProductIconTheme(t, e = !1) {
      this.currentProductIconTheme = t, this.applyProductIconThemeStyles(t.styleSheetContent), this.productIconThemeWatcher.update(t), e || this.onProductIconThemeChange.fire(this.currentProductIconTheme);
    }
    applyProductIconThemeStyles(t) {
      this.ownsGlobalStyles && RYs(t, xYE);
    }
  };
AYs = Ae([F(0, nd), F(1, yi), F(2, fi), F(3, wX), F(4, Vr), F(5, qVe), F(6, Td), F(7, Ni), F(8, d2s), F(9, iHc), F(10, Dh), F(11, Dr), F(12, ia), F(13, kr), F(14, Pr), F(15, O0)], AYs);
var sHc = class {
  constructor(t, e, n) {
    this.fileService = t, this.environmentService = e, this.onUpdate = n, this.watcherDisposables = new Pt();
  }
  update(t) {
    Xc(t.location, this.watchedLocation) || (this.watchedLocation = void 0, this.watcherDisposables.clear(), t.location && (t.watch || this.environmentService.isExtensionDevelopment) && (this.watchedLocation = t.location, this.watcherDisposables.add(this.fileService.watch(t.location)), this.watcherDisposables.add(this.fileService.onDidFilesChange(e => {
      this.watchedLocation && e.contains(this.watchedLocation, 0) && this.onUpdate();
    }))));
  }
  dispose() {
    this.watcherDisposables.dispose(), this.watchedLocation = void 0;
  }
};
function RYs(t, e) {
  const n = Ut.document.head.getElementsByClassName(e);
  if (n.length === 0) {
    const i = mP();
    i.className = e, i.textContent = t;
  } else {
    const i = n[0];
    if (i.textContent === t) return;
    i.textContent = t;
  }
}
ZKE(), VKE(), kYE(), Cn(M$, AYs, 0, 1), E(), Lt(), Sn(), Ve(), Gl(), qt(), sa(), To(), ao(), wr(), Rr(), jx(), Xf(), d5(), WB(), jp(), Un(), sh(), id(), Ri(), If(), Yi(), er(), l9e();
var DYE = vI.registerExtensionPoint({
    extensionPoint: "resourceLabelFormatters",
    jsonSchema: {
      description: D(12879, null),
      type: "array",
      items: {
        type: "object",
        required: ["scheme", "formatting"],
        properties: {
          scheme: {
            type: "string",
            description: D(12880, null)
          },
          authority: {
            type: "string",
            description: D(12881, null)
          },
          formatting: {
            description: D(12882, null),
            type: "object",
            properties: {
              label: {
                type: "string",
                description: D(12883, null)
              },
              separator: {
                type: "string",
                description: D(12884, null)
              },
              stripPathStartingSeparator: {
                type: "boolean",
                description: D(12885, null)
              },
              tildify: {
                type: "boolean",
                description: D(12886, null)
              },
              workspaceSuffix: {
                type: "string",
                description: D(12887, null)
              }
            }
          }
        }
      }
    }
  }),
  VCb = /\//g,
  NYE = /\$\{(scheme|authoritySuffix|authority|path|(query)\.(.+?))\}/g;
function LYE(t) {
  return !!(t && t[2] === ":");
}
var oHc = class extends at {
  constructor(t) {
    super(), this.formattersDisposables = new Map(), this._register(DYE.setHandler((e, n) => {
      for (const i of n.added) for (const r of i.value) {
        const s = {
          ...r
        };
        typeof s.formatting.label != "string" && (s.formatting.label = "${authority}${path}"), typeof s.formatting.separator != "string" && (s.formatting.separator = yS), !nlt(i.description, "contribLabelFormatterWorkspaceTooltip") && s.formatting.workspaceTooltip && (s.formatting.workspaceTooltip = void 0), this.formattersDisposables.set(s, t.registerFormatter(s));
      }
      for (const i of n.removed) for (const r of i.value) Bc(this.formattersDisposables.get(r));
    }));
  }
};
oHc = Ae([F(0, Kp)], oHc), Ui.as(gf.Workbench).registerWorkbenchContribution(oHc, 3);
var KCb = 50,
  aHc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.environmentService = t, this.contextService = e, this.pathService = n, this.remoteAgentService = i, this._onDidChangeFormatters = this._register(new Ze({
        leakWarningThreshold: 400
      })), this.onDidChangeFormatters = this._onDidChangeFormatters.event, this.os = Hf, this.userHome = n.defaultUriScheme === Mt.file ? this.pathService.userHome({
        preferLocal: !0
      }) : void 0;
      const o = this.storedFormattersMemento = new lme("cachedResourceLabelFormatters2", r);
      this.storedFormatters = o.getMemento(0, 1), this.formatters = this.storedFormatters?.formatters?.slice() || [], this.resolveRemoteEnvironment();
    }
    async resolveRemoteEnvironment() {
      const t = await this.remoteAgentService.getEnvironment();
      this.os = t?.os ?? Hf, this.userHome = await this.pathService.userHome();
    }
    findFormatting(t) {
      let e;
      for (const n of this.formatters) if (n.scheme === t.scheme) {
        if (!n.authority && (!e || n.priority)) {
          e = n;
          continue;
        }
        if (!n.authority) continue;
        f$(n.authority.toLowerCase(), t.authority.toLowerCase()) && (!e || !e.authority || n.authority.length > e.authority.length || n.authority.length === e.authority.length && n.priority) && (e = n);
      }
      return e ? e.formatting : void 0;
    }
    getUriLabel(t, e = {}) {
      let n = this.findFormatting(t);
      n && e.separator && (n = {
        ...n,
        separator: e.separator
      });
      let i = this.doGetUriLabel(t, n, e);
      return !n && e.separator && (i = i.replace(VCb, e.separator)), e.appendWorkspaceSuffix && n?.workspaceSuffix && (i = this.appendWorkspaceSuffix(i, t)), i;
    }
    doGetUriLabel(t, e, n = {}) {
      if (!e) return _Ua(t, {
        os: this.os,
        tildify: this.userHome ? {
          userHome: this.userHome
        } : void 0,
        relative: n.relative ? {
          noPrefix: n.noPrefix,
          getWorkspace: () => this.contextService.getWorkspace(),
          getWorkspaceFolder: i => this.contextService.getWorkspaceFolder(i)
        } : void 0
      });
      if (n.relative && this.contextService) {
        let i = this.contextService.getWorkspaceFolder(t);
        if (!i) {
          const s = this.contextService.getWorkspace().folders.at(0);
          s && t.scheme !== s.uri.scheme && t.path.startsWith(Cd.sep) && (i = this.contextService.getWorkspaceFolder(s.uri.with({
            path: t.path
          })));
        }
        if (i) {
          const r = this.formatUri(i.uri, e, n.noPrefix);
          let s = this.formatUri(t, e, n.noPrefix),
            o = 0;
          for (; s[o] && s[o] === r[o];) o++;
          if (!s[o] || s[o] === e.separator ? s = s.substring(1 + o) : o === r.length && i.uri.path === Cd.sep && (s = s.substring(o)), this.contextService.getWorkspace().folders.length > 1 && !n.noPrefix) {
            const l = i?.name ?? _8(i.uri);
            s = s ? `${l} \u2022 ${s}` : l;
          }
          return s;
        }
      }
      return this.formatUri(t, e, n.noPrefix);
    }
    getUriBasenameLabel(t) {
      const e = this.findFormatting(t),
        n = this.doGetUriLabel(t, e);
      let i;
      return e?.separator === Xw.sep ? i = Xw : e?.separator === Cd.sep ? i = Cd : i = this.os === Ju.Windows ? Xw : Cd, i.basename(n);
    }
    getWorkspaceLabel(t, e) {
      if (Emn(t)) {
        const n = _w(t);
        return Kl(n) || Eh(n) ? this.getWorkspaceLabel(n, e) : "";
      }
      return st.isUri(t) ? this.doGetSingleFolderWorkspaceLabel(t, e) : Kl(t) ? this.doGetSingleFolderWorkspaceLabel(t.uri, e) : Eh(t) ? this.doGetWorkspaceLabel(t.configPath, e) : "";
    }
    doGetWorkspaceLabel(t, e) {
      if (f$e(t, this.environmentService)) return D(12888, null);
      if (ybt(t)) return D(12889, null);
      let n = Ta(t);
      n.endsWith(jde) && (n = n.substr(0, n.length - jde.length - 1));
      let i;
      switch (e?.verbose) {
        case 0:
          i = n;
          break;
        case 2:
          i = D(12890, null, this.getUriLabel(js(Dc(t), n)));
          break;
        case 1:
        default:
          i = D(12891, null, n);
          break;
      }
      return e?.verbose === 0 ? i : this.appendWorkspaceSuffix(i, t);
    }
    doGetSingleFolderWorkspaceLabel(t, e) {
      let n;
      switch (e?.verbose) {
        case 2:
          n = this.getUriLabel(t);
          break;
        case 0:
        case 1:
        default:
          n = Ta(t) || Cd.sep;
          break;
      }
      return e?.verbose === 0 ? n : this.appendWorkspaceSuffix(n, t);
    }
    getSeparator(t, e) {
      return this.findFormatting(st.from({
        scheme: t,
        authority: e
      }))?.separator || Cd.sep;
    }
    getHostLabel(t, e) {
      return this.findFormatting(st.from({
        scheme: t,
        authority: e
      }))?.workspaceSuffix || e || "";
    }
    getHostTooltip(t, e) {
      return this.findFormatting(st.from({
        scheme: t,
        authority: e
      }))?.workspaceTooltip;
    }
    registerCachedFormatter(t) {
      const e = this.storedFormatters.formatters ??= [];
      let n = e.findIndex(i => i.scheme === t.scheme && i.authority === t.authority);
      if (n === -1 && e.length >= KCb && (n = KCb - 1), n === -1) e.unshift(t);else {
        for (let i = n; i > 0; i--) e[i] = e[i - 1];
        e[0] = t;
      }
      return this.storedFormattersMemento.saveMemento(), this.registerFormatter(t);
    }
    registerFormatter(t) {
      return this.formatters.push(t), this._onDidChangeFormatters.fire({
        scheme: t.scheme
      }), {
        dispose: () => {
          this.formatters = this.formatters.filter(e => e !== t), this._onDidChangeFormatters.fire({
            scheme: t.scheme
          });
        }
      };
    }
    formatUri(t, e, n) {
      let i = e.label.replace(NYE, (r, s, o, a) => {
        switch (s) {
          case "scheme":
            return t.scheme;
          case "authority":
            return t.authority;
          case "authoritySuffix":
            {
              const l = t.authority.indexOf("+");
              return l === -1 ? t.authority : t.authority.slice(l + 1);
            }
          case "path":
            return e.stripPathStartingSeparator ? t.path.slice(t.path[0] === e.separator ? 1 : 0) : t.path;
          default:
            {
              if (o === "query") {
                const {
                  query: l
                } = t;
                if (l && l[0] === "{" && l[l.length - 1] === "}") try {
                  return JSON.parse(l)[a] || "";
                } catch {}
              }
              return "";
            }
        }
      });
      return e.normalizeDriveLetter && LYE(i) && (i = i.charAt(1).toUpperCase() + i.substr(2)), e.tildify && !n && this.userHome && (i = tbe(i, this.userHome.fsPath, this.os)), e.authorityPrefix && t.authority && (i = e.authorityPrefix + i), i.replace(VCb, e.separator);
    }
    appendWorkspaceSuffix(t, e) {
      const n = this.findFormatting(e),
        i = n && typeof n.workspaceSuffix == "string" ? n.workspaceSuffix : void 0;
      return i ? `${t} [${i}]` : t;
    }
  };
aHc = Ae([F(0, cs), F(1, kr), F(2, yd), F(3, Fh), F(4, yi), F(5, Cp)], aHc), Cn(Kp, aHc, 1), NTe(), E(), By(), ur(), au(), fs(), Xi(), er(), zv(), hb(), E(), ho(), fo(), ba(), bi(), Ri(), mY(), Eo(), Sn(), E();
var lHc = "Offline";
function OYE(t) {
  return t instanceof YCb ? !0 : t instanceof Error && t.name === lHc && t.message === lHc;
}
var YCb = class extends Error {
  constructor() {
    super(lHc), this.name = this.message;
  }
};
ur(), hb(), By(), n5(), E(), wag(), wV();
async function XCb(t, e, n, i, r, s) {
  const o = {
    "X-Market-Client-Id": `VSCode ${QCb(t)}`,
    "User-Agent": `VSCode ${QCb(t)} (Code)`
  };
  if (pKt(t, e) && xcs(n) === 3) {
    const a = await kag(e, i, r);
    o["X-Market-User-Id"] = a, o["VSCode-SessionId"] = s.machineId || a;
  }
  return o;
}
function QCb(t) {
  return t.vscodeVersion;
}
FOn(), fs(), Xi(), au(), er(), zv(), F9e(), Da(), qxt();
var cHc = ih ? "web" : Ksf(ove, tyr),
  FYE = "https://marketplace.cursorapi.com/",
  BYE = "https://localhost:8000/",
  ZCb = "2025.6.1",
  uHc = "ms-python.python",
  UYE = ["https://open-vsx.org", "https://marketplace.cursorapi.com"];
function dHc(t) {
  return UYE.some(e => t.startsWith(e));
}
var jYE = ["39a52826-2472-403d-8410-37905302f26a", "94d8b289-9db0-4c3c-b4f3-a3294c789678", "d7f9f831-2239-4783-9d06-18d27f285818", "033f8d91-0c9e-44cd-a3d2-b35fc4fd12da", "73a45d83-83c7-4b22-bebf-c9130b0ab3f3", "5dfd8b1d-4334-491c-87dc-399d73599a8a", "1b129845-b202-4b23-8fe1-724f80b0bdc6"],
  $YE = "1b129845-b202-4b23-8fe1-724f80b0",
  IVi = "X-Market-Search-Activity-Id",
  Are = {
    Icon: "Microsoft.VisualStudio.Services.Icons.Default",
    Details: "Microsoft.VisualStudio.Services.Content.Details",
    Changelog: "Microsoft.VisualStudio.Services.Content.Changelog",
    Manifest: "Microsoft.VisualStudio.Code.Manifest",
    VSIX: "Microsoft.VisualStudio.Services.VSIXPackage",
    License: "Microsoft.VisualStudio.Services.Content.License",
    Repository: "Microsoft.VisualStudio.Services.Links.Source",
    Signature: "Microsoft.VisualStudio.Services.VsixSignature"
  },
  gQe = {
    Dependency: "Microsoft.VisualStudio.Code.ExtensionDependencies",
    ExtensionPack: "Microsoft.VisualStudio.Code.ExtensionPack",
    Engine: "Microsoft.VisualStudio.Code.Engine",
    PreRelease: "Microsoft.VisualStudio.Code.PreRelease",
    EnabledApiProposals: "Microsoft.VisualStudio.Code.EnabledApiProposals",
    LocalizedLanguages: "Microsoft.VisualStudio.Code.LocalizedLanguages",
    WebExtension: "Microsoft.VisualStudio.Code.WebExtension",
    SponsorLink: "Microsoft.VisualStudio.Code.SponsorLink",
    SupportLink: "Microsoft.VisualStudio.Services.Links.Support",
    ExecutesCode: "Microsoft.VisualStudio.Code.ExecutesCode",
    Private: "PrivateMarketplace"
  },
  HYE = 10,
  WYE = 50,
  JCb = 5,
  GYE = {
    pageNumber: 1,
    pageSize: HYE,
    sortBy: "NoneOrRelevance",
    sortOrder: 0,
    flags: [],
    criteria: [],
    assetTypes: []
  };
function qYE(t, e, n = Date.now()) {
  if (!isFinite(e) || e <= 0 || t === void 0 || !isFinite(t) || isNaN(t)) return !0;
  const i = n - t;
  if (i < 0) return !0;
  const r = Math.floor(e) * 60 * 60 * 1e3;
  return i >= r;
}