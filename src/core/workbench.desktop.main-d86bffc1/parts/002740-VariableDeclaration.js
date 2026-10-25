var BFS = yn.as(Ibn.ColorContribution),
  C0r = iFp(),
  dvm = {
    comments: ["comment", "punctuation.definition.comment"],
    strings: ["string", "meta.embedded.assembly"],
    keywords: ["keyword - keyword.operator", "keyword.control", "storage", "storage.type"],
    numbers: ["constant.numeric"],
    types: ["entity.name.type", "entity.name.class", "support.type", "support.class"],
    functions: ["entity.name.function", "support.function"],
    variables: ["variable", "entity.name.variable"]
  },
  hvm = class mVe {
    constructor(t, n, i) {
      this.themeTokenColors = [], this.customTokenColors = [], this.colorMap = {}, this.customColorMap = {}, this.semanticTokenRules = [], this.customSemanticTokenRules = [], this.textMateThemingRules = void 0, this.tokenColorIndex = void 0, this.id = t, this.label = n, this.settingsId = i, this.isLoaded = !1;
    }
    get semanticHighlighting() {
      return this.customSemanticHighlighting !== void 0 ? this.customSemanticHighlighting : this.customSemanticHighlightingDeprecated !== void 0 ? this.customSemanticHighlightingDeprecated : !!this.themeSemanticHighlighting;
    }
    get tokenColors() {
      if (!this.textMateThemingRules) {
        let n = function (a) {
          a.scope && a.settings && (a.scope === "token.info-token" && (o = !0), i.push({
            scope: a.scope,
            settings: {
              foreground: Gtn(a.settings.foreground),
              background: Gtn(a.settings.background),
              fontStyle: a.settings.fontStyle
            }
          }));
        };
        var t = n;
        const i = [],
          r = this.getColor(l1) || this.getDefault(l1),
          s = this.getColor(Fh) || this.getDefault(Fh);
        i.push({
          settings: {
            foreground: Gtn(r),
            background: Gtn(s)
          }
        });
        let o = !1;
        this.themeTokenColors.forEach(n), this.customTokenColors.forEach(n), o || $FS[this.type].forEach(n), this.textMateThemingRules = i;
      }
      return this.textMateThemingRules;
    }
    getColor(t, n) {
      const i = this.customColorMap[t];
      if (i instanceof Ri) return i;
      if (i === void 0) {
        const r = this.colorMap[t];
        if (r !== void 0) return r;
      }
      if (n !== !1) return this.getDefault(t);
    }
    getTokenStyle(t, n, i, r = !0, s = {}) {
      const o = {
          foreground: void 0,
          bold: void 0,
          underline: void 0,
          strikethrough: void 0,
          italic: void 0
        },
        a = {
          foreground: -1,
          bold: -1,
          underline: -1,
          strikethrough: -1,
          italic: -1
        };
      function c(h, p, g) {
        p.foreground && a.foreground <= h && (a.foreground = h, o.foreground = p.foreground, s.foreground = g);
        for (const f of ["bold", "underline", "strikethrough", "italic"]) {
          const v = f,
            b = p[v];
          b !== void 0 && a[v] <= h && (a[v] = h, o[v] = b, s[v] = g);
        }
      }
      function l(h) {
        const p = h.selector.match(t, n, i);
        p >= 0 && c(p, h.style, h);
      }
      this.semanticTokenRules.forEach(l), this.customSemanticTokenRules.forEach(l);
      let u = !1;
      for (const h in a) {
        const p = h;
        a[p] === -1 ? u = !0 : a[p] = Number.MAX_VALUE;
      }
      if (u) for (const h of C0r.getTokenStylingDefaultRules()) {
        const p = h.selector.match(t, n, i);
        if (p >= 0) {
          let g;
          if (h.defaults.scopesToProbe && (g = this.resolveScopes(h.defaults.scopesToProbe), g && c(p, g, h.defaults.scopesToProbe)), !g && r !== !1) {
            const f = h.defaults[this.type];
            g = this.resolveTokenStyleValue(f), g && c(p, g, f);
          }
        }
      }
      return iOe.fromData(o);
    }
    resolveTokenStyleValue(t) {
      if (t !== void 0) {
        if (typeof t == "string") {
          const {
            type: n,
            modifiers: i,
            language: r
          } = sXo(t, "");
          return this.getTokenStyle(n, i, r);
        } else if (typeof t == "object") return t;
      }
    }
    getTokenColorIndex() {
      if (!this.tokenColorIndex) {
        const t = new GFS();
        this.tokenColors.forEach(n => {
          t.add(n.settings.foreground), t.add(n.settings.background);
        }), this.semanticTokenRules.forEach(n => t.add(n.style.foreground)), C0r.getTokenStylingDefaultRules().forEach(n => {
          const i = n.defaults[this.type];
          i && typeof i == "object" && t.add(i.foreground);
        }), this.customSemanticTokenRules.forEach(n => t.add(n.style.foreground)), this.tokenColorIndex = t;
      }
      return this.tokenColorIndex;
    }
    get tokenColorMap() {
      return this.getTokenColorIndex().asArray();
    }
    getTokenStyleMetadata(t, n, i, r = !0, s = {}) {
      const {
          type: o,
          language: a
        } = sXo(t, i),
        c = this.getTokenStyle(o, n, a, r, s);
      if (c) return {
        foreground: this.getTokenColorIndex().get(c.foreground),
        bold: c.bold,
        underline: c.underline,
        strikethrough: c.strikethrough,
        italic: c.italic
      };
    }
    getTokenStylingRuleScope(t) {
      if (this.customSemanticTokenRules.indexOf(t) !== -1) return "setting";
      if (this.semanticTokenRules.indexOf(t) !== -1) return "theme";
    }
    getDefault(t) {
      return BFS.resolveDefaultColor(t, this);
    }
    resolveScopes(t, n) {
      this.themeTokenScopeMatchers || (this.themeTokenScopeMatchers = this.themeTokenColors.map(vvm)), this.customTokenScopeMatchers || (this.customTokenScopeMatchers = this.customTokenColors.map(vvm));
      for (const r of t) {
        let s = function (p, g) {
          for (let f = 0; f < p.length; f++) {
            const v = p[f](r);
            if (v >= 0) {
              const b = g[f],
                y = g[f].settings;
              v >= c && y.foreground && (o = y.foreground, c = v, h = b), v >= l && ns(y.fontStyle) && (a = y.fontStyle, l = v, u = b);
            }
          }
        };
        var i = s;
        let o,
          a,
          c = -1,
          l = -1,
          u,
          h;
        if (s(this.themeTokenScopeMatchers, this.themeTokenColors), s(this.customTokenScopeMatchers, this.customTokenColors), o !== void 0 || a !== void 0) return n && (n.foreground = h, n.bold = n.italic = n.underline = n.strikethrough = u, n.scope = r), iOe.fromSettings(o, a);
      }
    }
    defines(t) {
      const n = this.customColorMap[t];
      return n instanceof Ri ? !0 : n === void 0 && this.colorMap.hasOwnProperty(t);
    }
    setCustomizations(t) {
      this.setCustomColors(t.colorCustomizations), this.setCustomTokenColors(t.tokenColorCustomizations), this.setCustomSemanticTokenColors(t.semanticTokenColorCustomizations);
    }
    setCustomColors(t) {
      this.customColorMap = {}, this.overwriteCustomColors(t);
      const n = this.getThemeSpecificColors(t);
      up(n) && this.overwriteCustomColors(n), this.tokenColorIndex = void 0, this.textMateThemingRules = void 0, this.customTokenScopeMatchers = void 0;
    }
    overwriteCustomColors(t) {
      for (const n in t) {
        const i = t[n];
        i === xbn ? this.customColorMap[n] = xbn : typeof i == "string" && (this.customColorMap[n] = Ri.fromHex(i));
      }
    }
    mergeGlassColorOverrides(t) {
      for (const [n, i] of t) this.customColorMap[n] = i;
    }
    syncGlassColorScheme(t) {
      this._colorSchemeOverride !== t && (this._colorSchemeOverride = t, this.clearCaches());
    }
    setCustomTokenColors(t) {
      this.customTokenColors = [], this.customSemanticHighlightingDeprecated = void 0, this.addCustomTokenColors(t);
      const n = this.getThemeSpecificColors(t);
      up(n) && this.addCustomTokenColors(n), this.tokenColorIndex = void 0, this.textMateThemingRules = void 0, this.customTokenScopeMatchers = void 0;
    }
    setCustomSemanticTokenColors(t) {
      if (this.customSemanticTokenRules = [], this.customSemanticHighlighting = void 0, t) {
        this.customSemanticHighlighting = t.enabled, t.rules && this.readSemanticTokenRules(t.rules);
        const n = this.getThemeSpecificColors(t);
        up(n) && (n.enabled !== void 0 && (this.customSemanticHighlighting = n.enabled), n.rules && this.readSemanticTokenRules(n.rules));
      }
      this.tokenColorIndex = void 0, this.textMateThemingRules = void 0;
    }
    isThemeScope(t) {
      return t.charAt(0) === RZh && t.charAt(t.length - 1) === MZh;
    }
    isThemeScopeMatch(t) {
      const n = t.charAt(0),
        i = t.charAt(t.length - 1),
        r = t.slice(0, -1),
        s = t.slice(1, -1),
        o = t.slice(1);
      return t === this.settingsId || this.settingsId.includes(s) && n === RUn && i === RUn || this.settingsId.startsWith(r) && i === RUn || this.settingsId.endsWith(o) && n === RUn;
    }
    getThemeSpecificColors(t) {
      let n;
      for (const i in t) {
        const r = t[i];
        if (this.isThemeScope(i) && r instanceof Object && !Array.isArray(r)) {
          const s = i.match(DZh) || [];
          for (const o of s) {
            const a = o.substring(1, o.length - 1);
            if (this.isThemeScopeMatch(a)) {
              n || (n = {});
              const c = r;
              for (const l in c) {
                const u = n[l],
                  h = c[l];
                Array.isArray(u) && Array.isArray(h) ? n[l] = u.concat(h) : h && (n[l] = h);
              }
            }
          }
        }
      }
      return n;
    }
    readSemanticTokenRules(t) {
      for (const n in t) if (!this.isThemeScope(n)) try {
        const i = _vm(n, t[n]);
        i && this.customSemanticTokenRules.push(i);
      } catch {}
    }
    addCustomTokenColors(t) {
      for (const n in dvm) {
        const i = n,
          r = t[i];
        if (r) {
          const s = typeof r == "string" ? {
              foreground: r
            } : r,
            o = dvm[i];
          for (const a of o) this.customTokenColors.push({
            scope: a,
            settings: s
          });
        }
      }
      if (Array.isArray(t.textMateRules)) for (const n of t.textMateRules) n.scope && n.settings && this.customTokenColors.push(n);
      t.semanticHighlighting !== void 0 && (this.customSemanticHighlightingDeprecated = t.semanticHighlighting);
    }
    ensureLoaded(t) {
      return this.isLoaded ? Promise.resolve(void 0) : this.load(t);
    }
    reload(t) {
      return this.load(t);
    }
    load(t) {
      if (!this.location) return Promise.resolve(void 0);
      this.themeTokenColors = [], this.clearCaches();
      const n = {
        colors: {},
        textMateRules: [],
        semanticTokenRules: [],
        semanticHighlighting: !1
      };
      return pvm(t, this.location, n).then(i => {
        this.isLoaded = !0, this.semanticTokenRules = n.semanticTokenRules, this.colorMap = n.colors, this.themeTokenColors = n.textMateRules, this.themeSemanticHighlighting = n.semanticHighlighting;
      });
    }
    clearCaches() {
      this.tokenColorIndex = void 0, this.textMateThemingRules = void 0, this.themeTokenScopeMatchers = void 0, this.customTokenScopeMatchers = void 0;
    }
    toStorage(t) {
      const n = {};
      for (const r in this.colorMap) n[r] = Ri.Format.CSS.formatHexA(this.colorMap[r], !0);
      const i = JSON.stringify({
        id: this.id,
        label: this.label,
        settingsId: this.settingsId,
        themeTokenColors: this.themeTokenColors.map(r => ({
          settings: r.settings,
          scope: r.scope
        })),
        semanticTokenRules: this.semanticTokenRules.map(KHn.toJSONObject),
        extensionData: Eye.toJSONObject(this.extensionData),
        themeSemanticHighlighting: this.themeSemanticHighlighting,
        colorMap: n,
        watch: this.watch
      });
      t.store(mVe.STORAGE_KEY, i, 0, 0);
    }
    get themeTypeSelector() {
      return this.classNames[0];
    }
    get classNames() {
      return this.id.split(" ");
    }
    get type() {
      if (this._colorSchemeOverride !== void 0) return this._colorSchemeOverride;
      switch (this.themeTypeSelector) {
        case lN.VS:
          return ef.LIGHT;
        case lN.HC_BLACK:
          return ef.HIGH_CONTRAST_DARK;
        case lN.HC_LIGHT:
          return ef.HIGH_CONTRAST_LIGHT;
        default:
          return ef.DARK;
      }
    }
    static createUnloadedThemeForThemeType(t, n) {
      return mVe.createUnloadedTheme(Gbn(t), n);
    }
    static createUnloadedTheme(t, n) {
      const i = new mVe(t, "", "__" + t);
      if (i.isLoaded = !1, i.themeTokenColors = [], i.watch = !1, n) for (const r in n) i.colorMap[r] = Ri.fromHex(n[r]);
      return i;
    }
    static createLoadedEmptyTheme(t, n) {
      const i = new mVe(t, "", n);
      return i.isLoaded = !0, i.themeTokenColors = [], i.watch = !1, i;
    }
    static createLoadedSyntaxComposite(t, n) {
      const i = n.id.replace(/\s+/g, "-"),
        r = new mVe(`${t.id} syntax-${i}`, t.label, t.settingsId);
      return r.description = t.description, r.isLoaded = !0, r.watch = !1, r.extensionData = t.extensionData, r.colorMap = {
        ...t.colorMap
      }, r.themeTokenColors = n.tokenColors.filter(s => s.scope !== void 0).map(s => ({
        ...s,
        settings: {
          ...s.settings
        }
      })), r.semanticTokenRules = [...n.semanticTokenRules], r.themeSemanticHighlighting = n.themeSemanticHighlighting, r._colorSchemeOverride = t._colorSchemeOverride, r.syntaxSourceSettingsId = n.settingsId, r;
    }
    static fromStorageData(t) {
      const n = t.get(mVe.STORAGE_KEY, 0);
      if (n) try {
        const i = JSON.parse(n),
          r = new mVe("", "", "");
        for (const s in i) switch (s) {
          case "colorMap":
            {
              const o = i[s];
              for (const a in o) r.colorMap[a] = Ri.fromHex(o[a]);
              break;
            }
          case "themeTokenColors":
          case "id":
          case "label":
          case "settingsId":
          case "watch":
          case "themeSemanticHighlighting":
            r[s] = i[s];
            break;
          case "semanticTokenRules":
            {
              const o = i[s];
              if (Array.isArray(o)) for (const a of o) {
                const c = KHn.fromJSONObject(C0r, a);
                c && r.semanticTokenRules.push(c);
              }
              break;
            }
          case "location":
            break;
          case "extensionData":
            r.extensionData = Eye.fromJSONObject(i.extensionData);
            break;
        }
        return !r.id || !r.settingsId ? void 0 : r;
      } catch {
        return;
      }
    }
    static fromExtensionTheme(t, n, i) {
      const r = t.uiTheme || "vs-dark",
        s = UFS(i.extensionId, t.path),
        o = `${r} ${s}`,
        a = t.label || du(t.path),
        c = t.id || a,
        l = new mVe(o, a, c);
      return l.description = t.description, l.watch = t._watch === !0, l.location = n, l.extensionData = i, l.isLoaded = !1, l;
    }
  };
hvm.STORAGE_KEY = "colorThemeData";
var Gat = hvm;
function UFS(e, t) {
  t.startsWith("./") && (t = t.substr(2));
  let n = `${e}-${t}`;
  return n = n.replace(/[^_a-zA-Z0-9-]/g, "-"), n.charAt(0).match(/[0-9-]/) && (n = "_" + n), n;
}
async function pvm(e, t, n) {
  if (o1(t) === ".json") {
    const i = await e.readExtensionResource(t),
      r = [],
      s = jk(i, r);
    if (r.length > 0) return Promise.reject(new Error(k(13098, null, r.map(l => XIt(l.error)).join(", "))));
    if (HTe(s) !== "object") return Promise.reject(new Error(k(13099, null)));
    if (s.include && (await pvm(e, Zr(fl(t), s.include), n)), Array.isArray(s.settings)) return cvm(s.settings, n), null;
    n.semanticHighlighting = n.semanticHighlighting || s.semanticHighlighting;
    const o = s.colors;
    if (o) {
      if (typeof o != "object") return Promise.reject(new Error(k(13100, null, t.toString())));
      for (const l in o) {
        const u = o[l];
        u === xbn ? delete n.colors[l] : typeof u == "string" && (n.colors[l] = Ri.fromHex(o[l]));
      }
    }
    const a = s.tokenColors;
    if (a) if (Array.isArray(a)) n.textMateRules.push(...a);else if (typeof a == "string") await mvm(e, Zr(fl(t), a), n);else return Promise.reject(new Error(k(13101, null, t.toString())));
    const c = s.semanticTokenColors;
    if (c && typeof c == "object") for (const l in c) try {
      const u = _vm(l, c[l]);
      u && n.semanticTokenRules.push(u);
    } catch {
      return Promise.reject(new Error(k(13102, null, t.toString())));
    }
  } else return mvm(e, t, n);
}
function mvm(e, t, n) {
  return e.readExtensionResource(t).then(i => {
    try {
      const s = PFS(i).settings;
      return Array.isArray(s) ? (cvm(s, n), Promise.resolve(null)) : Promise.reject(new Error(k(13103, null)));
    } catch (r) {
      return Promise.reject(new Error(k(13104, null, r.message)));
    }
  }, i => Promise.reject(new Error(k(13105, null, t.toString(), i.message))));
}
var $FS = {
    light: [{
      scope: "token.info-token",
      settings: {
        foreground: "#316bcd"
      }
    }, {
      scope: "token.warn-token",
      settings: {
        foreground: "#cd9731"
      }
    }, {
      scope: "token.error-token",
      settings: {
        foreground: "#cd3131"
      }
    }, {
      scope: "token.debug-token",
      settings: {
        foreground: "#800080"
      }
    }],
    dark: [{
      scope: "token.info-token",
      settings: {
        foreground: "#6796e6"
      }
    }, {
      scope: "token.warn-token",
      settings: {
        foreground: "#cd9731"
      }
    }, {
      scope: "token.error-token",
      settings: {
        foreground: "#f44747"
      }
    }, {
      scope: "token.debug-token",
      settings: {
        foreground: "#b267e6"
      }
    }],
    hcLight: [{
      scope: "token.info-token",
      settings: {
        foreground: "#316bcd"
      }
    }, {
      scope: "token.warn-token",
      settings: {
        foreground: "#cd9731"
      }
    }, {
      scope: "token.error-token",
      settings: {
        foreground: "#cd3131"
      }
    }, {
      scope: "token.debug-token",
      settings: {
        foreground: "#800080"
      }
    }],
    hcDark: [{
      scope: "token.info-token",
      settings: {
        foreground: "#6796e6"
      }
    }, {
      scope: "token.warn-token",
      settings: {
        foreground: "#008000"
      }
    }, {
      scope: "token.error-token",
      settings: {
        foreground: "#FF0000"
      }
    }, {
      scope: "token.debug-token",
      settings: {
        foreground: "#b267e6"
      }
    }]
  },
  gvm = e => -1;
function fvm(e, t) {
  if (t.length < e.length) return -1;
  let n;
  return e.every(r => {
    for (let s = t.length - 1; s >= 0; s--) if (HFS(t[s], r)) return n = (s + 1) * 65536 + r.length, !0;
    return !1;
  }) && n !== void 0 ? n : -1;
}
function HFS(e, t) {
  if (!e) return !1;
  if (e === t) return !0;
  const n = t.length;
  return e.length > n && e.substr(0, n) === t && e[n] === ".";
}
function vvm(e) {
  const t = e.scope;
  if (!t || !e.settings) return gvm;
  const n = [];
  if (Array.isArray(t)) for (const i of t) lvm(i, fvm, n);else lvm(t, fvm, n);
  return n.length === 0 ? gvm : i => {
    let r = n[0].matcher(i);
    for (let s = 1; s < n.length; s++) r = Math.max(r, n[s].matcher(i));
    return r;
  };
}
function _vm(e, t) {
  const n = C0r.parseTokenSelector(e);
  let i;
  if (typeof t == "string" ? i = iOe.fromSettings(t, void 0) : WFS(t) && (i = iOe.fromSettings(t.foreground, t.fontStyle, t.bold, t.underline, t.strikethrough, t.italic)), i) return {
    selector: n,
    style: i
  };
}
function WFS(e) {
  return e && (ns(e.foreground) || ns(e.fontStyle) || kI(e.italic) || kI(e.underline) || kI(e.strikethrough) || kI(e.bold));
}
function Tma(e, t, n, i) {
  let r = 0;
  r |= n << 0;
  const s = {},
    o = e.resolveScopes([t], s);
  if (t.length > 0) {
    const u = FFS(t[t.length - 1]);
    r |= u << 8;
  }
  const a = s.foreground?.settings.fontStyle || s.bold?.settings.fontStyle;
  a?.includes("italic") && (r |= 2049), a?.includes("bold") && (r |= 4098), a?.includes("underline") && (r |= 8196), a?.includes("strikethrough") && (r |= 16392);
  const c = o?.foreground,
    l = c !== void 0 ? e.getTokenColorIndex().get(c) : 1;
  return r |= l << 15, i && (r |= 1024), r;
}
var GFS = class {
  constructor() {
    this._lastColorId = 0, this._id2color = [], this._color2id = Object.create(null);
  }
  add(e) {
    if (e = Gtn(e), e === void 0) return 0;
    let t = this._color2id[e];
    return t || (t = ++this._lastColorId, this._color2id[e] = t, this._id2color[t] = e, t);
  }
  get(e) {
    if (e = Gtn(e), e === void 0) return 0;
    const t = this._color2id[e];
    return t || (console.log(`Color ${e} not in index.`), 0);
  }
  asArray() {
    return this._id2color.slice(0);
  }
};
function Gtn(e) {
  if (!e) return;
  typeof e != "string" && (e = Ri.Format.CSS.formatHexA(e, !0));
  const t = e.length;
  if (e.charCodeAt(0) !== Cn.Hash || t !== 4 && t !== 5 && t !== 7 && t !== 9) return;
  const n = [Cn.Hash];
  for (let i = 1; i < t; i++) {
    const r = jFS(e.charCodeAt(i));
    if (!r) return;
    n.push(r), (t === 4 || t === 5) && n.push(r);
  }
  return n.length === 9 && n[7] === Cn.F && n[8] === Cn.F && (n.length = 7), String.fromCharCode(...n);
}
function jFS(e) {
  return e >= Cn.Digit0 && e <= Cn.Digit9 || e >= Cn.A && e <= Cn.F ? e : e >= Cn.a && e <= Cn.f ? e - Cn.a + Cn.A : 0;
}
us(), Ct(), I(), ut(), pr(), F3(), hh();
var VFS = "vscode://schemas/icon-theme",
  qFS = {
    type: "object",
    allowComments: !0,
    allowTrailingCommas: !0,
    definitions: {
      folderExpanded: {
        type: "string",
        description: k(13119, null)
      },
      folder: {
        type: "string",
        description: k(13120, null)
      },
      file: {
        type: "string",
        description: k(13121, null)
      },
      rootFolder: {
        type: "string",
        description: k(13122, null)
      },
      rootFolderExpanded: {
        type: "string",
        description: k(13123, null)
      },
      rootFolderNames: {
        type: "object",
        description: k(13124, null),
        additionalProperties: {
          type: "string",
          description: k(13125, null)
        }
      },
      rootFolderNamesExpanded: {
        type: "object",
        description: k(13126, null),
        additionalProperties: {
          type: "string",
          description: k(13127, null)
        }
      },
      folderNames: {
        type: "object",
        description: k(13128, null),
        additionalProperties: {
          type: "string",
          description: k(13129, null)
        }
      },
      folderNamesExpanded: {
        type: "object",
        description: k(13130, null),
        additionalProperties: {
          type: "string",
          description: k(13131, null)
        }
      },
      fileExtensions: {
        type: "object",
        description: k(13132, null),
        additionalProperties: {
          type: "string",
          description: k(13133, null)
        }
      },
      fileNames: {
        type: "object",
        description: k(13134, null),
        additionalProperties: {
          type: "string",
          description: k(13135, null)
        }
      },
      languageIds: {
        type: "object",
        description: k(13136, null),
        additionalProperties: {
          type: "string",
          description: k(13137, null)
        }
      },
      associations: {
        type: "object",
        properties: {
          folderExpanded: {
            $ref: "#/definitions/folderExpanded"
          },
          folder: {
            $ref: "#/definitions/folder"
          },
          file: {
            $ref: "#/definitions/file"
          },
          folderNames: {
            $ref: "#/definitions/folderNames"
          },
          folderNamesExpanded: {
            $ref: "#/definitions/folderNamesExpanded"
          },
          rootFolder: {
            $ref: "#/definitions/rootFolder"
          },
          rootFolderExpanded: {
            $ref: "#/definitions/rootFolderExpanded"
          },
          rootFolderNames: {
            $ref: "#/definitions/rootFolderNames"
          },
          rootFolderNamesExpanded: {
            $ref: "#/definitions/rootFolderNamesExpanded"
          },
          fileExtensions: {
            $ref: "#/definitions/fileExtensions"
          },
          fileNames: {
            $ref: "#/definitions/fileNames"
          },
          languageIds: {
            $ref: "#/definitions/languageIds"
          }
        }
      }
    },
    properties: {
      fonts: {
        type: "array",
        description: k(13138, null),
        items: {
          type: "object",
          properties: {
            id: {
              type: "string",
              description: k(13139, null),
              pattern: F5t.source,
              patternErrorMessage: LSn
            },
            src: {
              type: "array",
              description: k(13140, null),
              items: {
                type: "object",
                properties: {
                  path: {
                    type: "string",
                    description: k(13141, null)
                  },
                  format: {
                    type: "string",
                    description: k(13142, null),
                    enum: ["woff", "woff2", "truetype", "opentype", "embedded-opentype", "svg"]
                  }
                },
                required: ["path", "format"]
              }
            },
            weight: {
              type: "string",
              description: k(13143, null),
              pattern: Z0i.source
            },
            style: {
              type: "string",
              description: k(13144, null),
              pattern: X0i.source
            },
            size: {
              type: "string",
              description: k(13145, null),
              pattern: Q0i.source
            }
          },
          required: ["id", "src"]
        }
      },
      iconDefinitions: {
        type: "object",
        description: k(13146, null),
        additionalProperties: {
          type: "object",
          description: k(13147, null),
          properties: {
            iconPath: {
              type: "string",
              description: k(13148, null)
            },
            fontCharacter: {
              type: "string",
              description: k(13149, null)
            },
            fontColor: {
              type: "string",
              format: "color-hex",
              description: k(13150, null),
              pattern: fds.source
            },
            fontSize: {
              type: "string",
              description: k(13151, null),
              pattern: Q0i.source
            },
            fontId: {
              type: "string",
              description: k(13152, null),
              pattern: F5t.source,
              patternErrorMessage: LSn
            }
          }
        }
      },
      folderExpanded: {
        $ref: "#/definitions/folderExpanded"
      },
      folder: {
        $ref: "#/definitions/folder"
      },
      file: {
        $ref: "#/definitions/file"
      },
      folderNames: {
        $ref: "#/definitions/folderNames"
      },
      folderNamesExpanded: {
        $ref: "#/definitions/folderNamesExpanded"
      },
      rootFolder: {
        $ref: "#/definitions/rootFolder"
      },
      rootFolderExpanded: {
        $ref: "#/definitions/rootFolderExpanded"
      },
      rootFolderNames: {
        $ref: "#/definitions/rootFolderNames"
      },
      rootFolderNamesExpanded: {
        $ref: "#/definitions/rootFolderNamesExpanded"
      },
      fileExtensions: {
        $ref: "#/definitions/fileExtensions"
      },
      fileNames: {
        $ref: "#/definitions/fileNames"
      },
      languageIds: {
        $ref: "#/definitions/languageIds"
      },
      light: {
        $ref: "#/definitions/associations",
        description: k(13153, null)
      },
      highContrast: {
        $ref: "#/definitions/associations",
        description: k(13154, null)
      },
      hidesExplorerArrows: {
        type: "boolean",
        description: k(13155, null)
      },
      showLanguageModeIcons: {
        type: "boolean",
        description: k(13156, null)
      }
    }
  };
function zFS() {
  yn.as(p2.JSONContribution).registerSchema(VFS, qFS);
}
we(), I(), ut(), ga(), Ui(), YE(), w4(), hh(), eF(), VD();
var Ema = class gVe {
  constructor(t, n, i) {
    this.id = t, this.label = n, this.settingsId = i, this.isLoaded = !1, this.hasFileIcons = !1, this.hasFolderIcons = !1, this.hidesExplorerArrows = !1;
  }
  ensureLoaded(t) {
    return this.isLoaded ? Promise.resolve(this.styleSheetContent) : this.load(t);
  }
  reload(t) {
    return this.load(t);
  }
  load(t) {
    return t.load(this);
  }
  static fromExtensionTheme(t, n, i) {
    const r = i.extensionId + "-" + t.id,
      s = t.label || du(t.path),
      o = t.id,
      a = new gVe(r, s, o);
    return a.description = t.description, a.location = n, a.extensionData = i, a.watch = t._watch, a.isLoaded = !1, a;
  }
  static get noIconTheme() {
    let t = gVe._noIconTheme;
    return t || (t = gVe._noIconTheme = new gVe("", "", null), t.hasFileIcons = !1, t.hasFolderIcons = !1, t.hidesExplorerArrows = !1, t.isLoaded = !0, t.extensionData = void 0, t.watch = !1), t;
  }
  static createUnloadedTheme(t) {
    const n = new gVe(t, "", "__" + t);
    return n.isLoaded = !1, n.hasFileIcons = !1, n.hasFolderIcons = !1, n.hidesExplorerArrows = !1, n.extensionData = void 0, n.watch = !1, n;
  }
  static fromStorageData(t) {
    const n = t.get(gVe.STORAGE_KEY, 0);
    if (n) try {
      const i = JSON.parse(n),
        r = new gVe("", "", null);
      for (const s in i) switch (s) {
        case "id":
        case "label":
        case "description":
        case "settingsId":
        case "styleSheetContent":
        case "hasFileIcons":
        case "hidesExplorerArrows":
        case "hasFolderIcons":
        case "watch":
          r[s] = i[s];
          break;
        case "location":
          break;
        case "extensionData":
          r.extensionData = Eye.fromJSONObject(i.extensionData);
          break;
      }
      return r;
    } catch {
      return;
    }
  }
  toStorage(t) {
    const n = JSON.stringify({
      id: this.id,
      label: this.label,
      description: this.description,
      settingsId: this.settingsId,
      styleSheetContent: this.styleSheetContent,
      hasFileIcons: this.hasFileIcons,
      hasFolderIcons: this.hasFolderIcons,
      hidesExplorerArrows: this.hidesExplorerArrows,
      extensionData: Eye.toJSONObject(this.extensionData),
      watch: this.watch
    });
    t.store(gVe.STORAGE_KEY, n, 0, 1);
  }
};
Ema.STORAGE_KEY = "iconThemeData", Ema._noIconTheme = null;