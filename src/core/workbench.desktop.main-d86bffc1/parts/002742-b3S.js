function b3S(e, t) {
  const n = t.iconDefinitions;
  let i = n.get(e.id),
    r = e.defaults;
  for (; !i && Ft.isThemeIcon(r);) {
    const s = _3S.getIcon(r.id);
    if (s) i = n.get(s.id), r = s.defaults;else return;
  }
  if (i) return i;
  if (!Ft.isThemeIcon(r)) return r;
}
I(), ut(), pr(), F3(), hh();
var y3S = "vscode://schemas/product-icon-theme",
  S3S = {
    type: "object",
    allowComments: !0,
    allowTrailingCommas: !0,
    properties: {
      fonts: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: {
              type: "string",
              description: k(13170, null),
              pattern: F5t.source,
              patternErrorMessage: LSn
            },
            src: {
              type: "array",
              description: k(13171, null),
              items: {
                type: "object",
                properties: {
                  path: {
                    type: "string",
                    description: k(13172, null)
                  },
                  format: {
                    type: "string",
                    description: k(13173, null),
                    enum: ["woff", "woff2", "truetype", "opentype", "embedded-opentype", "svg"]
                  }
                },
                required: ["path", "format"]
              }
            },
            weight: {
              type: "string",
              description: k(13174, null),
              anyOf: [{
                enum: ["normal", "bold", "lighter", "bolder"]
              }, {
                type: "string",
                pattern: Z0i.source
              }]
            },
            style: {
              type: "string",
              description: k(13175, null),
              anyOf: [{
                enum: ["normal", "italic", "oblique"]
              }, {
                type: "string",
                pattern: X0i.source
              }]
            }
          },
          required: ["id", "src"]
        }
      },
      iconDefinitions: {
        description: k(13176, null),
        $ref: J0i
      }
    }
  };
function k3S() {
  yn.as(p2.JSONContribution).registerSchema(y3S, S3S);
}
Xn(), qn(), yC(), I(), nt();
var Mvm = vn("hostColorSchemeService");
gn(), I(), nt(), ms(), pr(), qn(), mc(), Sx();
var R0r = vn("IUserDataInitializationService"),
  w3S = class {
    constructor(e = []) {
      this.initializers = e;
    }
    async whenInitializationFinished() {
      (await this.requiresInitialization()) && (await Promise.all(this.initializers.map(e => e.whenInitializationFinished())));
    }
    async requiresInitialization() {
      return (await Promise.all(this.initializers.map(e => e.requiresInitialization()))).some(e => e);
    }
    async initializeRequiredResources() {
      (await this.requiresInitialization()) && (await Promise.all(this.initializers.map(e => e.initializeRequiredResources())));
    }
    async initializeOtherResources(e) {
      (await this.requiresInitialization()) && (await Promise.all(this.initializers.map(t => t.initializeOtherResources(e))));
    }
    async initializeInstalledExtensions(e) {
      (await this.requiresInitialization()) && (await Promise.all(this.initializers.map(t => t.initializeInstalledExtensions(e))));
    }
  },
  Dma = class {
    constructor(e, t, n) {
      n.whenInstalledExtensionsRegistered().then(() => this.initializeOtherResource(e, t));
    }
    async initializeOtherResource(e, t) {
      (await e.requiresInitialization()) && (Vl("code/willInitOtherUserData"), await e.initializeOtherResources(t), Vl("code/didInitOtherUserData"));
    }
  };
Dma = re([C(0, R0r), C(1, wt), C(2, Ua)], Dma), Fl && yn.as(Mu.Workbench).registerWorkbenchContribution(Dma, 3), I(), eF(), Ct(), we(), Ar(), hh();
function C3S(e) {
  const t = new We(),
    n = t.add(new be()),
    i = u0e();
  return t.add(i.onDidChange(() => n.fire())), e && t.add(e.onDidProductIconThemeChange(() => n.fire())), {
    dispose: () => t.dispose(),
    onDidChange: n.event,
    getCSS() {
      const r = e ? e.getProductIconTheme() : new T3S(),
        s = {},
        o = new fve(),
        a = new fve();
      for (const c of i.getIcons()) {
        const l = r.getIcon(c);
        if (!l) continue;
        const u = l.font,
          h = Rv`--vscode-icon-${Vft(c.id)}-font-family`,
          p = Rv`--vscode-icon-${Vft(c.id)}-content`;
        u ? (s[u.id] = u.definition, a.push(Rv`${h}: ${y$(u.id)};`, Rv`${p}: ${y$(l.fontCharacter)};`), o.push(Rv`.codicon-${Vft(c.id)}:before { content: ${y$(l.fontCharacter)}; font-family: ${y$(u.id)}; }`)) : (a.push(Rv`${p}: ${y$(l.fontCharacter)}; ${h}: 'codicon';`), o.push(Rv`.codicon-${Vft(c.id)}:before { content: ${y$(l.fontCharacter)}; }`));
      }
      for (const c in s) {
        const l = s[c],
          u = l.weight ? Rv`font-weight: ${l0i(l.weight)};` : Rv``,
          h = l.style ? Rv`font-style: ${l0i(l.style)};` : Rv``,
          p = new fve();
        for (const g of l.src) p.push(Rv`${PE(g.location)} format(${y$(g.format)})`);
        o.push(Rv`@font-face { src: ${p.join(", ")}; font-family: ${y$(c)};${u}${h} font-display: block; }`);
      }
      return o.push(Rv`:root { ${a.join(" ")} }`), o.join(`
`);
    }
  };
}
var T3S = class {
  getIcon(e) {
    const t = u0e();
    let n = e.defaults;
    for (; Ft.isThemeIcon(n);) {
      const i = t.getIcon(n.id);
      if (!i) return;
      n = i.defaults;
    }
    return n;
  }
};
oc(), El(), ro(), dn(), Na(), di(), Ks(), py();
var M0r = "vscode-theme-defaults",
  Pma = "vscode.vscode-theme-seti-vs-seti",
  Dvm = "file-icons-enabled",
  E3S = "contributedColorTheme",
  I3S = "contributedFileIconTheme",
  x3S = "contributedProductIconTheme",
  Pvm = yn.as(mos.ThemingContribution);
function A3S(e) {
  switch (e) {
    case lN.VS:
      return `vs ${M0r}-themes-light_vs-json`;
    case lN.VS_DARK:
      return `vs-dark ${M0r}-themes-dark_vs-json`;
    case lN.HC_BLACK:
      return `hc-black ${M0r}-themes-hc_black-json`;
    case lN.HC_LIGHT:
      return `hc-light ${M0r}-themes-hc_light-json`;
  }
  return e;
}
var R3S = JFS(),
  M3S = e3S(),
  D3S = t3S(),
  Lma = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
      super(), this.storageService = t, this.configurationService = n, this.environmentService = i, this.extensionResourceLoaderService = s, this.logService = a, this.hostColorService = c, this.userDataInitializationService = l, this.languageService = u, this.contextKeyService = h, this.reactiveStorageService = p, this.experimentService = f, this.userDataProfileService = v, this.colorThemingParticipantChangeListener = this._register(new on()), this.container = o.mainContainer, this.ownsGlobalStyles = this.computeOwnsGlobalStyles(g), this.settings = new f3S(n, c), this.colorThemeRegistry = this._register(new Ima(R3S, Gat.fromExtensionTheme)), this.colorThemeWatcher = this._register(new Nma(r, i, this.reloadCurrentColorTheme.bind(this))), this.onColorThemeChange = this._register(new be({
        leakWarningThreshold: 400
      })), this.currentColorTheme = Gat.createUnloadedTheme(""), this.colorThemeSequencer = new see(), this.fileIconThemeWatcher = this._register(new Nma(r, i, this.reloadCurrentFileIconTheme.bind(this))), this.fileIconThemeRegistry = this._register(new Ima(M3S, rRt.fromExtensionTheme, !0, rRt.noIconTheme)), this.fileIconThemeLoader = new KFS(s, u), this.onFileIconThemeChange = this._register(new be({
        leakWarningThreshold: 400
      })), this.currentFileIconTheme = rRt.createUnloadedTheme(""), this.fileIconThemeSequencer = new see(), this.productIconThemeWatcher = this._register(new Nma(r, i, this.reloadCurrentProductIconTheme.bind(this))), this.productIconThemeRegistry = this._register(new Ima(D3S, lRt.fromExtensionTheme, !0, lRt.defaultTheme)), this.onProductIconThemeChange = this._register(new be()), this.currentProductIconTheme = lRt.createUnloadedTheme(""), this.productIconThemeSequencer = new see(), this._register(this.onDidColorThemeChange(M => Dss().notifyThemeUpdate(M)));
      let b = Gat.fromStorageData(this.storageService);
      const y = xZh(this.settings.colorTheme, this.gatedColorThemesEnabled());
      b && y !== b.settingsId && (b = void 0);
      const w = y === q2.COLOR_THEME_LIGHT ? LZh : y === q2.COLOR_THEME_DARK ? PZh : void 0;
      if (!b) {
        const M = i.options?.initialColorTheme;
        M && (b = Gat.createUnloadedThemeForThemeType(M.themeType, M.colors ?? w));
      }
      if (!b) {
        const M = this.settings.getPreferredColorScheme() ?? (Fl ? ef.LIGHT : ef.DARK);
        b = Gat.createUnloadedThemeForThemeType(M, w);
      }
      b.setCustomizations(this.settings), this.applyTheme(b, void 0, !0);
      const E = rRt.fromStorageData(this.storageService);
      E && this.applyAndSetFileIconTheme(E, !0);
      const x = lRt.fromStorageData(this.storageService);
      if (x && this.applyAndSetProductIconTheme(x, !0), this.ownsGlobalStyles && e.whenInstalledExtensionsRegistered().then(M => {
        this.installConfigurationListener(), this.installPreferredSchemeListener(), this.installRegistryListeners(), this.installGatedColorThemesListener(), this._register(m3S(this.configurationService, this.storageService, r, this.userDataProfileService, this.userDataInitializationService.whenInitializationFinished())), this.initialize().catch(Vr);
      }), this.ownsGlobalStyles) {
        let M = function () {
          D.textContent = L.getCSS();
        };
        var A = M;
        const D = pS();
        D.id = "codiconStyles";
        const L = this._register(C3S(this)),
          O = this._register(new sc(M, 0));
        this._register(L.onDidChange(() => O.schedule())), O.schedule();
        const F = $d.asBrowserUri(`${Q4c}/theme-seti/icons/seti.woff`),
          H = pS();
        H.id = "setiFontFace", H.textContent = `@font-face { font-family: "seti"; src: url("${F.toString(!0)}") format("woff"); font-weight: normal; font-style: normal; font-display: block; }`;
      }
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    computeOwnsGlobalStyles(e) {
      return !0;
    }
    initialize() {
      const e = this.environmentService.extensionDevelopmentLocationURI,
        t = e && e.length === 1 ? e[0] : void 0,
        n = async () => {
          const r = this.colorThemeRegistry.findThemeByExtensionLocation(t);
          if (r.length) {
            const o = r.find(a => a.type === this.currentColorTheme.type);
            return this.setColorTheme(o ? o.id : r[0].id, void 0);
          }
          let s = this.colorThemeRegistry.findThemeBySettingsId(this.getEffectiveColorThemeSettingsId(), void 0);
          if (!s) {
            await this.userDataInitializationService.whenInitializationFinished();
            const o = this.currentColorTheme.type === ef.LIGHT ? q2.COLOR_THEME_LIGHT : q2.COLOR_THEME_DARK;
            s = this.colorThemeRegistry.findThemeBySettingsId(this.getEffectiveColorThemeSettingsId(), o);
          }
          return this.setColorTheme(s && s.id, void 0);
        },
        i = async () => {
          const r = this.productIconThemeRegistry.findThemeByExtensionLocation(t);
          if (r.length) return this.setProductIconTheme(r[0].id, 8);
          let s = this.productIconThemeRegistry.findThemeBySettingsId(this.settings.productIconTheme);
          return s || (await this.userDataInitializationService.whenInitializationFinished(), s = this.productIconThemeRegistry.findThemeBySettingsId(this.settings.productIconTheme)), this.setProductIconTheme(s ? s.id : Xqn, void 0);
        };
      return Promise.all([n(), this.initializeFileIconTheme(t), i()]);
    }
    async initializeFileIconTheme(e) {
      const t = this.fileIconThemeRegistry.findThemeByExtensionLocation(e);
      if (t.length) return this.setFileIconTheme(t[0].id, 8);
      let n = this.fileIconThemeRegistry.findThemeBySettingsId(this.settings.fileIconTheme);
      return n || (await this.userDataInitializationService.whenInitializationFinished(), n = this.fileIconThemeRegistry.findThemeBySettingsId(this.settings.fileIconTheme)), this.setFileIconTheme(n ? n.id : Pma, void 0);
    }
    installConfigurationListener() {
      this._register(this.configurationService.onDidChangeConfiguration(e => {
        if (this.shouldRestoreColorThemeOnConfigurationChange(e) && this.restoreColorTheme(), e.affectsConfiguration(Fp.FILE_ICON_THEME) && this.restoreFileIconTheme(), e.affectsConfiguration(Fp.PRODUCT_ICON_THEME) && this.restoreProductIconTheme(), this.currentColorTheme) {
          let t = !1;
          e.affectsConfiguration(Fp.COLOR_CUSTOMIZATIONS) && (this.applyColorCustomizations(), t = !0), e.affectsConfiguration(Fp.TOKEN_COLOR_CUSTOMIZATIONS) && (this.currentColorTheme.setCustomTokenColors(this.settings.tokenColorCustomizations), t = !0), e.affectsConfiguration(Fp.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS) && (this.currentColorTheme.setCustomSemanticTokenColors(this.settings.semanticTokenColorCustomizations), t = !0), t && (this.updateDynamicCSSRules(this.currentColorTheme), this.onColorThemeChange.fire(this.currentColorTheme));
        }
      }));
    }
    installRegistryListeners() {
      let e;
      this._register(this.colorThemeRegistry.onDidChange(async i => {
        if (Rma(this.availableColorThemes(i.themes)), await this.restoreColorTheme()) this.currentColorTheme.settingsId === q2.COLOR_THEME_DARK && !dm(e) && (await this.colorThemeRegistry.findThemeById(e)) ? (await this.setColorTheme(e, "auto"), e = void 0) : i.added.some(r => r.settingsId === this.currentColorTheme.settingsId) && (await this.reloadCurrentColorTheme());else if (i.removed.some(r => r.settingsId === this.currentColorTheme.settingsId)) {
          e = this.currentColorTheme.id;
          const r = this.colorThemeRegistry.findThemeBySettingsId(q2.COLOR_THEME_DARK);
          await this.setColorTheme(r, "auto");
        }
      }));
      let t;
      this._register(this._register(this.fileIconThemeRegistry.onDidChange(async i => {
        Avm(i.themes), (await this.restoreFileIconTheme()) ? this.currentFileIconTheme.id === Pma && !dm(t) && this.fileIconThemeRegistry.findThemeById(t) ? (await this.setFileIconTheme(t, "auto"), t = void 0) : i.added.some(r => r.settingsId === this.currentFileIconTheme.settingsId) && (await this.reloadCurrentFileIconTheme()) : i.removed.some(r => r.settingsId === this.currentFileIconTheme.settingsId) && (t = this.currentFileIconTheme.id, await this.setFileIconTheme(Pma, "auto"));
      })));
      let n;
      return this._register(this.productIconThemeRegistry.onDidChange(async i => {
        Rvm(i.themes), (await this.restoreProductIconTheme()) ? this.currentProductIconTheme.id === Xqn && !dm(n) && this.productIconThemeRegistry.findThemeById(n) ? (await this.setProductIconTheme(n, "auto"), n = void 0) : i.added.some(r => r.settingsId === this.currentProductIconTheme.settingsId) && (await this.reloadCurrentProductIconTheme()) : i.removed.some(r => r.settingsId === this.currentProductIconTheme.settingsId) && (n = this.currentProductIconTheme.id, await this.setProductIconTheme(Xqn, "auto"));
      })), this._register(this.languageService.onDidChange(() => this.reloadCurrentFileIconTheme())), Promise.all([this.getColorThemes(), this.getFileIconThemes(), this.getProductIconThemes()]).then(([i, r, s]) => {
        Rma(i), Avm(r), Rvm(s);
      });
    }
    installGatedColorThemesListener() {
      this._register(this.experimentService.getFeatureGateProperty(MBo).event(async () => {
        Rma(await this.getColorThemes()), await this.restoreColorTheme();
      }));
    }
    gatedColorThemesEnabled() {
      return this.experimentService.checkFeatureGate(MBo, {
        disableExposureLog: !0
      });
    }
    isColorThemeAvailable(e) {
      return this.gatedColorThemesEnabled() || !Scr.has(e);
    }
    availableColorThemes(e) {
      return this.gatedColorThemesEnabled() ? e : e.filter(t => !Scr.has(t.settingsId));
    }
    shouldRestoreColorThemeOnConfigurationChange(e) {
      return e.affectsConfiguration(Fp.COLOR_THEME) || e.affectsConfiguration(Fp.PREFERRED_DARK_THEME) || e.affectsConfiguration(Fp.PREFERRED_LIGHT_THEME) || e.affectsConfiguration(Fp.PREFERRED_HC_DARK_THEME) || e.affectsConfiguration(Fp.PREFERRED_HC_LIGHT_THEME) || e.affectsConfiguration(Fp.DETECT_COLOR_SCHEME) || e.affectsConfiguration(Fp.DETECT_HC) || e.affectsConfiguration(Fp.SYSTEM_COLOR_THEME);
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
      return xZh(this.settings.colorTheme, this.gatedColorThemesEnabled());
    }
    getColorTheme() {
      return this.currentColorTheme;
    }
    applyGlassTheme(e) {
      return Promise.resolve();
    }
    async getColorThemes() {
      return this.availableColorThemes(this.colorThemeRegistry.getThemes());
    }
    async getColorThemeBySettingsId(e) {
      const t = this.colorThemeRegistry.findThemeBySettingsId(e);
      return !t || !this.isColorThemeAvailable(t.settingsId) ? null : (await t.ensureLoaded(this.extensionResourceLoaderService), t);
    }
    getPreferredColorScheme() {
      return this.settings.getPreferredColorScheme();
    }
    async getMarketplaceColorThemes(e, t, n) {
      const i = await this.extensionResourceLoaderService.getExtensionGalleryResourceURL({
        publisher: e,
        name: t,
        version: n
      }, "extension");
      if (i) try {
        const r = await this.extensionResourceLoaderService.readExtensionResource(Zr(i, "package.json"));
        return this.colorThemeRegistry.getMarketplaceThemes(JSON.parse(r), i, Eye.fromName(e, t));
      } catch (r) {
        this.logService.error("Problem loading themes from marketplace", r);
      }
      return [];
    }
    get onDidColorThemeChange() {
      return this.onColorThemeChange.event;
    }
    setColorTheme(e, t) {
      return this.colorThemeSequencer.queue(async () => this.internalSetColorTheme(e, t));
    }
    async internalSetColorTheme(e, t) {
      if (!e) return null;
      const n = ns(e) ? A3S(e) : e.id;
      if (this.currentColorTheme.isLoaded && n === this.currentColorTheme.id) return this.persistColorTheme(this.currentColorTheme, t), this.settings.setColorTheme(this.currentColorTheme, t);
      let i = this.colorThemeRegistry.findThemeById(n);
      if (!i) if (e instanceof Gat) i = e;else return null;
      try {
        return await i.ensureLoaded(this.extensionResourceLoaderService), i.setCustomizations(this.settings), this.applyTheme(i, t);
      } catch (r) {
        throw new Error(k(13075, null, i.location?.toString(), r.message));
      }
    }
    reloadCurrentColorTheme() {
      return this.colorThemeSequencer.queue(async () => {
        try {
          const e = this.colorThemeRegistry.findThemeBySettingsId(this.currentColorTheme.settingsId) || this.currentColorTheme;
          await e.reload(this.extensionResourceLoaderService), e.setCustomizations(this.settings), await this.applyTheme(e, void 0, !1);
        } catch {
          this.logService.info("Unable to reload {0}: {1}", this.currentColorTheme.location?.toString());
        }
      });
    }
    async restoreColorTheme() {
      return this.colorThemeSequencer.queue(async () => {
        const e = this.getEffectiveColorThemeSettingsId(),
          t = this.colorThemeRegistry.findThemeBySettingsId(e);
        return t ? (e !== this.currentColorTheme.settingsId ? await this.internalSetColorTheme(t.id, void 0) : t !== this.currentColorTheme && (await t.ensureLoaded(this.extensionResourceLoaderService), t.setCustomizations(this.settings), await this.applyTheme(t, void 0, !0)), !0) : !1;
      });
    }
    updateDynamicCSSRules(e) {
      if (!this.ownsGlobalStyles) return;
      const t = new Set(),
        n = {
          addRule: r => {
            t.has(r) || t.add(r);
          }
        };
      n.addRule(".monaco-workbench { forced-color-adjust: none; }"), Pvm.getThemingParticipants().forEach(r => r(e, n, this.environmentService));
      const i = [];
      for (const r of Dss().getColors()) {
        const s = e.getColor(r.id, !0);
        s && i.push(`${zgt(r.id)}: ${s.toString()};`);
      }
      n.addRule(`:root { ${i.join(`
`)} }`), D0r([...t].join(`
`), E3S);
    }
    applyTheme(e, t, n = !1) {
      return e.syntaxSourceSettingsId === void 0 ? this.colorThemeSyntaxBase = e : this.colorThemeSyntaxBase && (e = this.colorThemeSyntaxBase), this.colorThemeSyntaxOverride && (e = Gat.createLoadedSyntaxComposite(e, this.colorThemeSyntaxOverride)), this.updateDynamicCSSRules(e), this.applyColorThemeClassNames(e), this.currentColorTheme.clearCaches(), this.currentColorTheme = e, this.applyThemeColorOverrides(), this.colorThemingParticipantChangeListener.value || (this.colorThemingParticipantChangeListener.value = Pvm.onThemingParticipantAdded(i => this.updateDynamicCSSRules(this.currentColorTheme))), this.colorThemeWatcher.update(e), n ? Promise.resolve(null) : (this.onColorThemeChange.fire(this.currentColorTheme), this.persistColorTheme(e, t), this.settings.setColorTheme(this.currentColorTheme, t));
    }
    applyColorThemeClassNames(e) {
      this.currentColorTheme.id ? this.container.classList.remove(...this.currentColorTheme.classNames) : this.container.classList.remove(lN.VS, lN.VS_DARK, lN.HC_BLACK, lN.HC_LIGHT), this.container.classList.add(...e.classNames);
    }
    applyThemeColorOverrides() {}
    persistColorTheme(e, t) {
      e.isLoaded && t !== "preview" && e.toStorage(this.storageService);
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
    async setFileIconTheme(e, t) {
      return this.fileIconThemeSequencer.queue(async () => this.internalSetFileIconTheme(e, t));
    }
    async internalSetFileIconTheme(e, t) {
      e === void 0 && (e = "");
      const n = ns(e) ? e : e.id;
      if (n !== this.currentFileIconTheme.id || !this.currentFileIconTheme.isLoaded) {
        let r = this.fileIconThemeRegistry.findThemeById(n);
        !r && e instanceof rRt && (r = e), r || (r = rRt.noIconTheme), await r.ensureLoaded(this.fileIconThemeLoader), this.applyAndSetFileIconTheme(r);
      }
      const i = this.currentFileIconTheme;
      return i.isLoaded && t !== "preview" && (!i.location || !HWt(i.location)) && i.toStorage(this.storageService), await this.settings.setFileIconTheme(this.currentFileIconTheme, t), i;
    }
    async getMarketplaceFileIconThemes(e, t, n) {
      const i = await this.extensionResourceLoaderService.getExtensionGalleryResourceURL({
        publisher: e,
        name: t,
        version: n
      }, "extension");
      if (i) try {
        const r = await this.extensionResourceLoaderService.readExtensionResource(Zr(i, "package.json"));
        return this.fileIconThemeRegistry.getMarketplaceThemes(JSON.parse(r), i, Eye.fromName(e, t));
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
          theme: e,
          isCurrent: t
        } = this.getFileIconThemeRestoreMatch();
        return e ? (t ? e !== this.currentFileIconTheme && (await e.ensureLoaded(this.fileIconThemeLoader), this.applyAndSetFileIconTheme(e, !0)) : await this.internalSetFileIconTheme(e.id, void 0), !0) : !1;
      });
    }
    getFileIconThemeRestoreMatch() {
      const e = this.settings.fileIconTheme,
        t = this.fileIconThemeRegistry.findThemeBySettingsId(e);
      return {
        theme: t,
        isCurrent: !!t && e === this.currentFileIconTheme.settingsId
      };
    }
    applyAndSetFileIconTheme(e, t = !1) {
      this.currentFileIconTheme = e, this.ownsGlobalStyles && D0r(e.styleSheetContent, I3S);
      const n = this.getFileIconClassTarget();
      e.id ? n.classList.add(Dvm) : n.classList.remove(Dvm), this.fileIconThemeWatcher.update(e), t || this.onFileIconThemeChange.fire(this.currentFileIconTheme);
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
    async setProductIconTheme(e, t) {
      return this.productIconThemeSequencer.queue(async () => this.internalSetProductIconTheme(e, t));
    }
    async internalSetProductIconTheme(e, t) {
      e === void 0 && (e = "");
      const n = ns(e) ? e : e.id;
      if (n !== this.currentProductIconTheme.id || !this.currentProductIconTheme.isLoaded) {
        let r = this.productIconThemeRegistry.findThemeById(n);
        !r && e instanceof lRt && (r = e), r || (r = lRt.defaultTheme), await r.ensureLoaded(this.extensionResourceLoaderService, this.logService), this.applyAndSetProductIconTheme(r);
      }
      const i = this.currentProductIconTheme;
      return i.isLoaded && t !== "preview" && (!i.location || !HWt(i.location)) && i.toStorage(this.storageService), await this.settings.setProductIconTheme(this.currentProductIconTheme, t), i;
    }
    async getMarketplaceProductIconThemes(e, t, n) {
      const i = await this.extensionResourceLoaderService.getExtensionGalleryResourceURL({
        publisher: e,
        name: t,
        version: n
      }, "extension");
      if (i) try {
        const r = await this.extensionResourceLoaderService.readExtensionResource(Zr(i, "package.json"));
        return this.productIconThemeRegistry.getMarketplaceThemes(JSON.parse(r), i, Eye.fromName(e, t));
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
        const e = this.settings.productIconTheme,
          t = this.productIconThemeRegistry.findThemeBySettingsId(e);
        return t ? (e !== this.currentProductIconTheme.settingsId ? await this.internalSetProductIconTheme(t.id, void 0) : t !== this.currentProductIconTheme && (await t.ensureLoaded(this.extensionResourceLoaderService, this.logService), this.applyAndSetProductIconTheme(t, !0)), !0) : !1;
      });
    }
    applyAndSetProductIconTheme(e, t = !1) {
      this.currentProductIconTheme = e, this.applyProductIconThemeStyles(e.styleSheetContent), this.productIconThemeWatcher.update(e), t || this.onProductIconThemeChange.fire(this.currentProductIconTheme);
    }
    applyProductIconThemeStyles(e) {
      this.ownsGlobalStyles && D0r(e, x3S);
    }
  };
Lma = re([C(0, Ua), C(1, _n), C(2, qt), C(3, fH), C(4, Mi), C(5, dot), C(6, Vc), C(7, Gn), C(8, Mvm), C(9, R0r), C(10, gc), C(11, Tn), C(12, Co), C(13, ei), C(14, zr), C(15, Z_)], Lma);
var Nma = class {
  constructor(e, t, n) {
    this.fileService = e, this.environmentService = t, this.onUpdate = n, this.watcherDisposables = new We();
  }
  update(e) {
    xc(e.location, this.watchedLocation) || (this.watchedLocation = void 0, this.watcherDisposables.clear(), e.location && (e.watch || this.environmentService.isExtensionDevelopment) && (this.watchedLocation = e.location, this.watcherDisposables.add(this.fileService.watch(e.location)), this.watcherDisposables.add(this.fileService.onDidFilesChange(t => {
      this.watchedLocation && t.contains(this.watchedLocation, 0) && this.onUpdate();
    }))));
  }
  dispose() {
    this.watcherDisposables.dispose(), this.watchedLocation = void 0;
  }
};
function D0r(e, t) {
  const n = rn.document.head.getElementsByClassName(t);
  if (n.length === 0) {
    const i = pS();
    i.className = t, i.textContent = e;
  } else {
    const i = n[0];
    if (i.textContent === e) return;
    i.textContent = e;
  }
}
QFS(), zFS(), k3S(), un(OF, Lma, 0, 1), I(), ut(), Qt(), we(), ga(), Ct(), ms(), pr(), jr(), di(), Ui(), aT(), xu(), ZD(), Nd(), Mn(), Tu(), mc(), qn(), Mp(), hi(), Vn(), Iz();
var P3S = Iw.registerExtensionPoint({
    extensionPoint: "resourceLabelFormatters",
    jsonSchema: {
      description: k(12879, null),
      type: "array",
      items: {
        type: "object",
        required: ["scheme", "formatting"],
        properties: {
          scheme: {
            type: "string",
            description: k(12880, null)
          },
          authority: {
            type: "string",
            description: k(12881, null)
          },
          formatting: {
            description: k(12882, null),
            type: "object",
            properties: {
              label: {
                type: "string",
                description: k(12883, null)
              },
              separator: {
                type: "string",
                description: k(12884, null)
              },
              stripPathStartingSeparator: {
                type: "boolean",
                description: k(12885, null)
              },
              tildify: {
                type: "boolean",
                description: k(12886, null)
              },
              workspaceSuffix: {
                type: "string",
                description: k(12887, null)
              }
            }
          }
        }
      }
    }
  }),
  Lvm = /\//g,
  L3S = /\$\{(scheme|authoritySuffix|authority|path|(query)\.(.+?))\}/g;
function N3S(e) {
  return !!(e && e[2] === ":");
}
var Oma = class extends Ee {
  constructor(e) {
    super(), this.formattersDisposables = new Map(), this._register(P3S.setHandler((t, n) => {
      for (const i of n.added) for (const r of i.value) {
        const s = {
          ...r
        };
        typeof s.formatting.label != "string" && (s.formatting.label = "${authority}${path}"), typeof s.formatting.separator != "string" && (s.formatting.separator = hS), !MNe(i.description, "contribLabelFormatterWorkspaceTooltip") && s.formatting.workspaceTooltip && (s.formatting.workspaceTooltip = void 0), this.formattersDisposables.set(s, e.registerFormatter(s));
      }
      for (const i of n.removed) for (const r of i.value) Oo(this.formattersDisposables.get(r));
    }));
  }
};
Oma = re([C(0, pc)], Oma), yn.as(Mu.Workbench).registerWorkbenchContribution(Oma, 3);