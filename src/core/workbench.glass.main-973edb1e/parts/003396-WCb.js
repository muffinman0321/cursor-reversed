function WCb(t) {
  TYs.enum.splice(1, Number.MAX_VALUE, ...t.map(e => e.settingsId)), TYs.enumItemLabels.splice(1, Number.MAX_VALUE, ...t.map(e => e.label)), TYs.enumDescriptions.splice(1, Number.MAX_VALUE, ...t.map(e => e.description || "")), qUn.notifyConfigurationSchemaUpdated(IYs);
}
function GCb(t) {
  EYs.enum.splice(1, Number.MAX_VALUE, ...t.map(e => e.settingsId)), EYs.enumItemLabels.splice(1, Number.MAX_VALUE, ...t.map(e => e.label)), EYs.enumDescriptions.splice(1, Number.MAX_VALUE, ...t.map(e => e.description || "")), qUn.notifyConfigurationSchemaUpdated(IYs);
}
var fYE = {
    [Lg.DARK]: yh.PREFERRED_DARK_THEME,
    [Lg.LIGHT]: yh.PREFERRED_LIGHT_THEME,
    [Lg.HIGH_CONTRAST_DARK]: yh.PREFERRED_HC_DARK_THEME,
    [Lg.HIGH_CONTRAST_LIGHT]: yh.PREFERRED_HC_LIGHT_THEME
  },
  gYE = class {
    constructor(t, e) {
      this.configurationService = t, this.hostColorService = e;
    }
    get colorTheme() {
      const t = this.configurationService.getValue(this.getColorThemeSettingId());
      return typeof t == "string" ? GPi(t) : t;
    }
    get fileIconTheme() {
      return this.configurationService.getValue(yh.FILE_ICON_THEME);
    }
    get productIconTheme() {
      return this.configurationService.getValue(yh.PRODUCT_ICON_THEME);
    }
    get colorCustomizations() {
      return this.configurationService.getValue(yh.COLOR_CUSTOMIZATIONS) || {};
    }
    get tokenColorCustomizations() {
      return this.configurationService.getValue(yh.TOKEN_COLOR_CUSTOMIZATIONS) || {};
    }
    get semanticTokenColorCustomizations() {
      return this.configurationService.getValue(yh.SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS);
    }
    getPreferredColorScheme() {
      if (this.configurationService.getValue(yh.DETECT_HC) && this.hostColorService.highContrast) return this.hostColorService.dark ? Lg.HIGH_CONTRAST_DARK : Lg.HIGH_CONTRAST_LIGHT;
      if (this.configurationService.getValue(yh.DETECT_COLOR_SCHEME)) return this.hostColorService.dark ? Lg.DARK : Lg.LIGHT;
    }
    isDetectingColorScheme() {
      return this.configurationService.getValue(yh.DETECT_COLOR_SCHEME);
    }
    getColorThemeSettingId() {
      const t = this.getPreferredColorScheme();
      return t ? fYE[t] : yh.COLOR_THEME;
    }
    async setColorTheme(t, e) {
      return await this.writeConfiguration(this.getColorThemeSettingId(), t.settingsId, e), t;
    }
    async setFileIconTheme(t, e) {
      return await this.writeConfiguration(yh.FILE_ICON_THEME, t.settingsId, e), t;
    }
    async setProductIconTheme(t, e) {
      return await this.writeConfiguration(yh.PRODUCT_ICON_THEME, t.settingsId, e), t;
    }
    isDefaultColorTheme() {
      const t = this.configurationService.inspect(this.getColorThemeSettingId());
      return t && t.default?.value === t.value;
    }
    findAutoConfigurationTarget(t) {
      const e = this.configurationService.inspect(t);
      if (Dv(e.workspaceFolderValue)) {
        if (Dv(e.workspaceValue)) {
          if (!Dv(e.userRemote)) return 4;
        } else return 5;
      } else return 6;
      return 2;
    }
    async writeConfiguration(t, e, n) {
      if (n === void 0 || n === "preview") return;
      const i = this.configurationService.inspect(t);
      if (n === "auto") return this.configurationService.updateValue(t, e);
      if (n === 2) {
        if (e === i.userValue) return Promise.resolve(void 0);
        if (e === i.defaultValue) {
          if (Dv(i.userValue)) return Promise.resolve(void 0);
          e = void 0;
        }
      } else if ((n === 5 || n === 6 || n === 4) && e === i.value) return Promise.resolve(void 0);
      return this.configurationService.updateValue(t, e, n);
    }
  };
E(), Lt(), Gl(), Rr(), PM(), DF(), g3i(), Eo(), v_(), na();
var TVi = "",
  nHc = class Aft {
    constructor(e, n, i) {
      this.iconThemeDocument = {
        iconDefinitions: new Map()
      }, this.id = e, this.label = n, this.settingsId = i, this.isLoaded = !1;
    }
    getIcon(e) {
      return bYE(e, this.iconThemeDocument);
    }
    ensureLoaded(e, n) {
      return this.isLoaded ? Promise.resolve(this.styleSheetContent) : this.load(e, n);
    }
    reload(e, n) {
      return this.load(e, n);
    }
    async load(e, n) {
      const i = this.location;
      if (!i) return Promise.resolve(this.styleSheetContent);
      const r = [];
      return this.iconThemeDocument = await vYE(e, i, r), this.isLoaded = !0, r.length && n.error(D(13063, null, i.toString(), r.join(`
`))), this.styleSheetContent;
    }
    static fromExtensionTheme(e, n, i) {
      const r = i.extensionId + "-" + e.id,
        s = e.label || Yu(e.path),
        o = e.id,
        a = new Aft(r, s, o);
      return a.description = e.description, a.location = n, a.extensionData = i, a.watch = e._watch, a.isLoaded = !1, a;
    }
    static createUnloadedTheme(e) {
      const n = new Aft(e, "", "__" + e);
      return n.isLoaded = !1, n.extensionData = void 0, n.watch = !1, n;
    }
    static get defaultTheme() {
      let e = Aft._defaultProductIconTheme;
      return e || (e = Aft._defaultProductIconTheme = new Aft(TVi, D(13064, null), fI.PRODUCT_ICON_THEME), e.isLoaded = !0, e.extensionData = void 0, e.watch = !1), e;
    }
    static fromStorageData(e) {
      const n = e.get(Aft.STORAGE_KEY, 0);
      if (n) try {
        const i = JSON.parse(n),
          r = new Aft("", "", "");
        for (const a in i) switch (a) {
          case "id":
          case "label":
          case "description":
          case "settingsId":
          case "styleSheetContent":
          case "watch":
            r[a] = i[a];
            break;
          case "location":
            break;
          case "extensionData":
            r.extensionData = fTe.fromJSONObject(i.extensionData);
            break;
        }
        const {
          iconDefinitions: s,
          iconFontDefinitions: o
        } = i;
        if (Array.isArray(s) && Sg(o)) {
          const a = new Map();
          for (const l of s) {
            const {
              id: c,
              fontCharacter: u,
              fontId: d
            } = l;
            if (Zo(c) && Zo(u)) if (Zo(d)) {
              const h = d2r.fromJSONObject(o[d]);
              h && a.set(c, {
                fontCharacter: u,
                font: {
                  id: d,
                  definition: h
                }
              });
            } else a.set(c, {
              fontCharacter: u
            });
          }
          r.iconThemeDocument = {
            iconDefinitions: a
          };
        }
        return r;
      } catch {
        return;
      }
    }
    toStorage(e) {
      const n = [],
        i = {};
      for (const s of this.iconThemeDocument.iconDefinitions.entries()) {
        const o = s[1].font;
        n.push({
          id: s[0],
          fontCharacter: s[1].fontCharacter,
          fontId: o?.id
        }), o && i[o.id] === void 0 && (i[o.id] = d2r.toJSONObject(o.definition));
      }
      const r = JSON.stringify({
        id: this.id,
        label: this.label,
        description: this.description,
        settingsId: this.settingsId,
        styleSheetContent: this.styleSheetContent,
        watch: this.watch,
        extensionData: fTe.toJSONObject(this.extensionData),
        iconDefinitions: n,
        iconFontDefinitions: i
      });
      e.store(Aft.STORAGE_KEY, r, 0, 1);
    }
  };
nHc.STORAGE_KEY = "productIconThemeData", nHc._defaultProductIconTheme = null;
var Rsn = nHc;
function vYE(t, e, n) {
  return t.readExtensionResource(e).then(i => {
    const r = [],
      s = VT(i, r);
    if (r.length > 0) return Promise.reject(new Error(D(13065, null, r.map(u => JXt(u.error)).join(", "))));
    if (o4e(s) !== "object") return Promise.reject(new Error(D(13066, null)));
    if (!s.iconDefinitions || !Array.isArray(s.fonts) || !s.fonts.length) return Promise.reject(new Error(D(13067, null)));
    const o = Dc(e),
      a = new Map();
    for (const u of s.fonts) {
      const d = u.id;
      if (Zo(d) && d.match(kbn)) {
        let h;
        Zo(u.weight) && u.weight.match(p2r) ? h = u.weight : n.push(D(13068, null, u.id));
        let p;
        Zo(u.style) && u.style.match(h2r) ? p = u.style : n.push(D(13069, null, u.id));
        const f = [];
        if (Array.isArray(u.src)) for (const g of u.src) if (Zo(g.path) && Zo(g.format) && g.format.match(ouh)) {
          const _ = js(o, g.path);
          f.push({
            location: _,
            format: g.format
          });
        } else n.push(D(13070, null, u.id));
        f.length ? a.set(d, {
          weight: h,
          style: p,
          src: f
        }) : n.push(D(13071, null, u.id));
      } else n.push(D(13072, null, u.id));
    }
    const l = new Map(),
      c = s.fonts[0].id;
    for (const u in s.iconDefinitions) {
      const d = s.iconDefinitions[u];
      if (Zo(d.fontCharacter)) {
        const h = d.fontId ?? c,
          p = a.get(h);
        if (p) {
          const f = {
            id: `pi-${h}`,
            definition: p
          };
          l.set(u, {
            fontCharacter: d.fontCharacter,
            font: f
          });
        } else n.push(D(13073, null, u));
      } else n.push(D(13074, null, u));
    }
    return {
      iconDefinitions: l
    };
  });
}
var _YE = x6e();
function bYE(t, e) {
  const n = e.iconDefinitions;
  let i = n.get(t.id),
    r = t.defaults;
  for (; !i && ni.isThemeIcon(r);) {
    const s = _YE.getIcon(r.id);
    if (s) i = n.get(s.id), r = s.defaults;else return;
  }
  if (i) return i;
  if (!ni.isThemeIcon(r)) return r;
}
E(), Lt(), To(), hW(), v_();
var yYE = "vscode://schemas/product-icon-theme",
  SYE = {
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
              description: D(13170, null),
              pattern: kbn.source,
              patternErrorMessage: wci
            },
            src: {
              type: "array",
              description: D(13171, null),
              items: {
                type: "object",
                properties: {
                  path: {
                    type: "string",
                    description: D(13172, null)
                  },
                  format: {
                    type: "string",
                    description: D(13173, null),
                    enum: ["woff", "woff2", "truetype", "opentype", "embedded-opentype", "svg"]
                  }
                },
                required: ["path", "format"]
              }
            },
            weight: {
              type: "string",
              description: D(13174, null),
              anyOf: [{
                enum: ["normal", "bold", "lighter", "bolder"]
              }, {
                type: "string",
                pattern: p2r.source
              }]
            },
            style: {
              type: "string",
              description: D(13175, null),
              anyOf: [{
                enum: ["normal", "italic", "oblique"]
              }, {
                type: "string",
                pattern: h2r.source
              }]
            }
          },
          required: ["id", "src"]
        }
      },
      iconDefinitions: {
        description: D(13176, null),
        $ref: f2r
      }
    }
  };
function kYE() {
  Ui.as(w8.JSONContribution).registerSchema(yYE, SYE);
}
Xi(), Ri(), SE(), GQl(), Xn(), E(), kt(), sa(), To(), Ri(), id(), uP();
var iHc = Qn("IUserDataInitializationService"),
  wYE = class {
    constructor(t = []) {
      this.initializers = t;
    }
    async whenInitializationFinished() {
      (await this.requiresInitialization()) && (await Promise.all(this.initializers.map(t => t.whenInitializationFinished())));
    }
    async requiresInitialization() {
      return (await Promise.all(this.initializers.map(t => t.requiresInitialization()))).some(t => t);
    }
    async initializeRequiredResources() {
      (await this.requiresInitialization()) && (await Promise.all(this.initializers.map(t => t.initializeRequiredResources())));
    }
    async initializeOtherResources(t) {
      (await this.requiresInitialization()) && (await Promise.all(this.initializers.map(e => e.initializeOtherResources(t))));
    }
    async initializeInstalledExtensions(t) {
      (await this.requiresInitialization()) && (await Promise.all(this.initializers.map(e => e.initializeInstalledExtensions(t))));
    }
  },
  rHc = class {
    constructor(t, e, n) {
      n.whenInstalledExtensionsRegistered().then(() => this.initializeOtherResource(t, e));
    }
    async initializeOtherResource(t, e) {
      (await t.requiresInitialization()) && (ad("code/willInitOtherUserData"), await t.initializeOtherResources(e), ad("code/didInitOtherUserData"));
    }
  };
rHc = Ae([F(0, iHc), F(1, _n), F(2, nd)], rHc), ih && Ui.as(gf.Workbench).registerWorkbenchContribution(rHc, 3), E(), EZ(), qt(), Ve(), na(), v_();
function CYE(t) {
  const e = new Pt(),
    n = e.add(new Ze()),
    i = x6e();
  return e.add(i.onDidChange(() => n.fire())), t && e.add(t.onDidProductIconThemeChange(() => n.fire())), {
    dispose: () => e.dispose(),
    onDidChange: n.event,
    getCSS() {
      const r = t ? t.getProductIconTheme() : new TYE(),
        s = {},
        o = new hRe(),
        a = new hRe();
      for (const l of i.getIcons()) {
        const c = r.getIcon(l);
        if (!c) continue;
        const u = c.font,
          d = Iy`--vscode-icon-${p8t(l.id)}-font-family`,
          h = Iy`--vscode-icon-${p8t(l.id)}-content`;
        u ? (s[u.id] = u.definition, a.push(Iy`${d}: ${NY(u.id)};`, Iy`${h}: ${NY(c.fontCharacter)};`), o.push(Iy`.codicon-${p8t(l.id)}:before { content: ${NY(c.fontCharacter)}; font-family: ${NY(u.id)}; }`)) : (a.push(Iy`${h}: ${NY(c.fontCharacter)}; ${d}: 'codicon';`), o.push(Iy`.codicon-${p8t(l.id)}:before { content: ${NY(c.fontCharacter)}; }`));
      }
      for (const l in s) {
        const c = s[l],
          u = c.weight ? Iy`font-weight: ${ERr(c.weight)};` : Iy``,
          d = c.style ? Iy`font-style: ${ERr(c.style)};` : Iy``,
          h = new hRe();
        for (const p of c.src) h.push(Iy`${Iz(p.location)} format(${NY(p.format)})`);
        o.push(Iy`@font-face { src: ${h.join(", ")}; font-family: ${NY(l)};${u}${d} font-display: block; }`);
      }
      return o.push(Iy`:root { ${a.join(" ")} }`), o.join(`
`);
    }
  };
}
var TYE = class {
  getIcon(t) {
    const e = x6e();
    let n = t.defaults;
    for (; ni.isThemeIcon(n);) {
      const i = e.getIcon(n.id);
      if (!i) return;
      n = i.defaults;
    }
    return n;
  }
};
Ip(), Vp(), Ns(), Vi(), Ja(), wr(), bs(), Rw();
var xYs = "vscode-theme-defaults",
  EVi = "vscode.vscode-theme-seti-vs-seti",
  qCb = "file-icons-enabled",
  EYE = "contributedColorTheme",
  IYE = "contributedFileIconTheme",
  xYE = "contributedProductIconTheme",
  zCb = Ui.as(jxr.ThemingContribution);
function AYE(t) {
  switch (t) {
    case UI.VS:
      return `vs ${xYs}-themes-light_vs-json`;
    case UI.VS_DARK:
      return `vs-dark ${xYs}-themes-dark_vs-json`;
    case UI.HC_BLACK:
      return `hc-black ${xYs}-themes-hc_black-json`;
    case UI.HC_LIGHT:
      return `hc-light ${xYs}-themes-hc_light-json`;
  }
  return t;
}