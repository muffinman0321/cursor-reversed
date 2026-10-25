var BOS = class extends Ee {
    constructor(e, t, n) {
      super(), this.uri = e, this._values = {}, this._register(t.onWillDispose(() => n._removeWatcher(this)));
    }
    set(e, t) {
      this._values[e] = t;
    }
    get(e) {
      return this._values[e];
    }
    keys() {
      return Object.keys(this._values);
    }
  },
  UOS = class {
    get sheet() {
      return this._styleSheet.sheet;
    }
    constructor(e, t, n) {
      this._parent = e, this._editorId = t, this._styleSheet = n, this._refCount = 0;
    }
    ref() {
      this._refCount++;
    }
    unref() {
      this._refCount--, this._refCount === 0 && (this._styleSheet.remove(), this._parent._removeEditorStyleSheets(this._editorId));
    }
    insertRule(e, t) {
      FW(e, t, this._styleSheet);
    }
    removeRulesContainingSelector(e) {
      b9e(e, this._styleSheet);
    }
  },
  $OS = class {
    get sheet() {
      return this._styleSheet.sheet;
    }
    constructor(e) {
      this._styleSheet = e;
    }
    ref() {}
    unref() {}
    insertRule(e, t) {
      FW(e, t, this._styleSheet);
    }
    removeRulesContainingSelector(e) {
      b9e(e, this._styleSheet);
    }
  },
  HOS = class {
    constructor(e, t, n) {
      this._styleSheet = t, this._styleSheet.ref(), this._parentTypeKey = n.parentTypeKey, this.refCount = 0, this._beforeContentRules = new v0r(3, n, e), this._afterContentRules = new v0r(4, n, e);
    }
    getOptions(e, t) {
      const n = e.resolveDecorationOptions(this._parentTypeKey, !0);
      return this._beforeContentRules && (n.beforeContentClassName = this._beforeContentRules.className), this._afterContentRules && (n.afterContentClassName = this._afterContentRules.className), n;
    }
    resolveDecorationCSSRules() {
      return this._styleSheet.sheet.cssRules;
    }
    dispose() {
      this._beforeContentRules && (this._beforeContentRules.dispose(), this._beforeContentRules = null), this._afterContentRules && (this._afterContentRules.dispose(), this._afterContentRules = null), this._styleSheet.unref();
    }
  },
  WOS = class {
    constructor(e, t, n, i) {
      this._disposables = new We(), this.description = e, this._styleSheet = n, this._styleSheet.ref(), this.refCount = 0;
      const r = u => {
          const h = new v0r(u, i, t);
          if (this._disposables.add(h), h.hasContent) return h.className;
        },
        s = u => {
          const h = new v0r(u, i, t);
          return this._disposables.add(h), h.hasContent ? {
            className: h.className,
            hasLetterSpacing: h.hasLetterSpacing
          } : null;
        };
      this.className = r(0);
      const o = s(1);
      if (o && (this.inlineClassName = o.className, this.inlineClassNameAffectsLetterSpacing = o.hasLetterSpacing), this.beforeContentClassName = r(3), this.afterContentClassName = r(4), i.options.beforeInjectedText && i.options.beforeInjectedText.contentText) {
        const u = s(5);
        this.beforeInjectedText = {
          content: i.options.beforeInjectedText.contentText,
          inlineClassName: u?.className,
          inlineClassNameAffectsLetterSpacing: u?.hasLetterSpacing || i.options.beforeInjectedText.affectsLetterSpacing
        };
      }
      if (i.options.afterInjectedText && i.options.afterInjectedText.contentText) {
        const u = s(6);
        this.afterInjectedText = {
          content: i.options.afterInjectedText.contentText,
          inlineClassName: u?.className,
          inlineClassNameAffectsLetterSpacing: u?.hasLetterSpacing || i.options.afterInjectedText.affectsLetterSpacing
        };
      }
      this.glyphMarginClassName = r(2);
      const a = i.options;
      this.isWholeLine = !!a.isWholeLine, this.stickiness = a.rangeBehavior;
      const c = a.light && a.light.overviewRulerColor || a.overviewRulerColor,
        l = a.dark && a.dark.overviewRulerColor || a.overviewRulerColor;
      (typeof c < "u" || typeof l < "u") && (this.overviewRuler = {
        color: c || l,
        darkColor: l || c,
        position: a.overviewRulerLane || ME.Center
      });
    }
    getOptions(e, t) {
      return t ? {
        description: this.description,
        inlineClassName: this.inlineClassName,
        beforeContentClassName: this.beforeContentClassName,
        afterContentClassName: this.afterContentClassName,
        className: this.className,
        glyphMarginClassName: this.glyphMarginClassName,
        isWholeLine: this.isWholeLine,
        overviewRuler: this.overviewRuler,
        stickiness: this.stickiness,
        before: this.beforeInjectedText,
        after: this.afterInjectedText
      } : this;
    }
    resolveDecorationCSSRules() {
      return this._styleSheet.sheet.rules;
    }
    dispose() {
      this._disposables.dispose(), this._styleSheet.unref();
    }
  },
  Wqn = {
    color: "color:{0} !important;",
    opacity: "opacity:{0};",
    backgroundColor: "background-color:{0};",
    outline: "outline:{0};",
    outlineColor: "outline-color:{0};",
    outlineStyle: "outline-style:{0};",
    outlineWidth: "outline-width:{0};",
    border: "border:{0};",
    borderColor: "border-color:{0};",
    borderRadius: "border-radius:{0};",
    borderSpacing: "border-spacing:{0};",
    borderStyle: "border-style:{0};",
    borderWidth: "border-width:{0};",
    fontStyle: "font-style:{0};",
    fontWeight: "font-weight:{0};",
    fontSize: "font-size:{0};",
    fontFamily: "font-family:{0};",
    textDecoration: "text-decoration:{0};",
    cursor: "cursor:{0};",
    letterSpacing: "letter-spacing:{0};",
    gutterIconPath: "background:{0} center center no-repeat;",
    gutterIconSize: "background-size:{0};",
    contentText: "content:'{0}';",
    contentIconPath: "content:{0};",
    margin: "margin:{0};",
    padding: "padding:{0};",
    width: "width:{0};",
    height: "height:{0};",
    verticalAlign: "vertical-align:{0};"
  },
  v0r = class extends Ee {
    constructor(e, t, n) {
      super(), this._themeListener = this._register(new on()), this._theme = n.getColorTheme(), this._ruleType = e, this._providerArgs = t, this._usesThemeColors = !1, this._hasContent = !1, this._hasLetterSpacing = !1;
      let i = nma.getClassName(this._providerArgs.key, e);
      this._providerArgs.parentTypeKey && (i = i + " " + nma.getClassName(this._providerArgs.parentTypeKey, e)), this._className = i, this._unThemedSelector = nma.getSelector(this._providerArgs.key, this._providerArgs.parentTypeKey, e), this._buildCSS(), this._usesThemeColors && (this._themeListener.value = n.onDidColorThemeChange(r => {
        this._theme = n.getColorTheme(), this._removeCSS(), this._buildCSS();
      }));
    }
    dispose() {
      this._hasContent && (this._removeCSS(), this._hasContent = !1), this._themeListener.clear(), super.dispose();
    }
    get hasContent() {
      return this._hasContent;
    }
    get hasLetterSpacing() {
      return this._hasLetterSpacing;
    }
    get className() {
      return this._className;
    }
    _buildCSS() {
      const e = this._providerArgs.options;
      let t, n, i;
      switch (this._ruleType) {
        case 0:
          t = this.getCSSTextForModelDecorationClassName(e), n = this.getCSSTextForModelDecorationClassName(e.light), i = this.getCSSTextForModelDecorationClassName(e.dark);
          break;
        case 1:
          t = this.getCSSTextForModelDecorationInlineClassName(e), n = this.getCSSTextForModelDecorationInlineClassName(e.light), i = this.getCSSTextForModelDecorationInlineClassName(e.dark);
          break;
        case 2:
          t = this.getCSSTextForModelDecorationGlyphMarginClassName(e), n = this.getCSSTextForModelDecorationGlyphMarginClassName(e.light), i = this.getCSSTextForModelDecorationGlyphMarginClassName(e.dark);
          break;
        case 3:
          t = this.getCSSTextForModelDecorationContentClassName(e.before), n = this.getCSSTextForModelDecorationContentClassName(e.light && e.light.before), i = this.getCSSTextForModelDecorationContentClassName(e.dark && e.dark.before);
          break;
        case 4:
          t = this.getCSSTextForModelDecorationContentClassName(e.after), n = this.getCSSTextForModelDecorationContentClassName(e.light && e.light.after), i = this.getCSSTextForModelDecorationContentClassName(e.dark && e.dark.after);
          break;
        case 5:
          t = this.getCSSTextForModelDecorationContentClassName(e.beforeInjectedText), n = this.getCSSTextForModelDecorationContentClassName(e.light && e.light.beforeInjectedText), i = this.getCSSTextForModelDecorationContentClassName(e.dark && e.dark.beforeInjectedText);
          break;
        case 6:
          t = this.getCSSTextForModelDecorationContentClassName(e.afterInjectedText), n = this.getCSSTextForModelDecorationContentClassName(e.light && e.light.afterInjectedText), i = this.getCSSTextForModelDecorationContentClassName(e.dark && e.dark.afterInjectedText);
          break;
        default:
          throw new Error("Unknown rule type: " + this._ruleType);
      }
      const r = this._providerArgs.styleSheet;
      let s = !1;
      t.length > 0 && (r.insertRule(this._unThemedSelector, t), s = !0), n.length > 0 && (r.insertRule(`.vs${this._unThemedSelector}, .hc-light${this._unThemedSelector}`, n), s = !0), i.length > 0 && (r.insertRule(`.vs-dark${this._unThemedSelector}, .hc-black${this._unThemedSelector}`, i), s = !0), this._hasContent = s;
    }
    _removeCSS() {
      this._providerArgs.styleSheet.removeRulesContainingSelector(this._unThemedSelector);
    }
    getCSSTextForModelDecorationClassName(e) {
      if (!e) return "";
      const t = [];
      return this.collectCSSText(e, ["backgroundColor"], t), this.collectCSSText(e, ["outline", "outlineColor", "outlineStyle", "outlineWidth"], t), this.collectBorderSettingsCSSText(e, t), t.join("");
    }
    getCSSTextForModelDecorationInlineClassName(e) {
      if (!e) return "";
      const t = [];
      return this.collectCSSText(e, ["fontStyle", "fontWeight", "textDecoration", "cursor", "color", "opacity", "letterSpacing"], t), e.letterSpacing && (this._hasLetterSpacing = !0), t.join("");
    }
    getCSSTextForModelDecorationContentClassName(e) {
      if (!e) return "";
      const t = [];
      if (typeof e < "u") {
        if (this.collectBorderSettingsCSSText(e, t), typeof e.contentIconPath < "u" && t.push(GO(Wqn.contentIconPath, PE(Ae.revive(e.contentIconPath)))), typeof e.contentText == "string") {
          const i = e.contentText.match(/^.*$/m)[0].replace(/['\\]/g, "\\$&");
          t.push(GO(Wqn.contentText, i));
        }
        this.collectCSSText(e, ["verticalAlign", "fontStyle", "fontWeight", "fontSize", "fontFamily", "textDecoration", "color", "opacity", "backgroundColor", "margin", "padding"], t), this.collectCSSText(e, ["width", "height"], t) && t.push("display:inline-block;");
      }
      return t.join("");
    }
    getCSSTextForModelDecorationGlyphMarginClassName(e) {
      if (!e) return "";
      const t = [];
      return typeof e.gutterIconPath < "u" && (t.push(GO(Wqn.gutterIconPath, PE(Ae.revive(e.gutterIconPath)))), typeof e.gutterIconSize < "u" && t.push(GO(Wqn.gutterIconSize, e.gutterIconSize))), t.join("");
    }
    collectBorderSettingsCSSText(e, t) {
      return this.collectCSSText(e, ["border", "borderColor", "borderRadius", "borderSpacing", "borderStyle", "borderWidth"], t) ? (t.push(GO("box-sizing: border-box;")), !0) : !1;
    }
    collectCSSText(e, t, n) {
      const i = n.length;
      for (const r of t) {
        const s = this.resolveValue(e[r]);
        typeof s == "string" && n.push(GO(Wqn[r], s));
      }
      return n.length !== i;
    }
    resolveValue(e) {
      if (sas(e)) {
        this._usesThemeColors = !0;
        const t = this._theme.getColor(e.id);
        return t ? t.toString() : "transparent";
      }
      return e;
    }
  },
  nma = class {
    static getClassName(e, t) {
      return "ced-" + e + "-" + t;
    }
    static getSelector(e, t, n) {
      let i = ".monaco-editor ." + this.getClassName(e, n);
      return t && (i = i + "." + this.getClassName(t, n)), n === 3 ? i += "::before" : n === 4 && (i += "::after"), i;
    }
  };
us(), $i(), kd(), Mn(), Ui(), Sn(), REt(), nt(), Xn(), Gc();
var ima = class extends tma {
  constructor(e, t, n, i, r, s) {
    super(t), this.editorService = e, this.configurationService = n, this.instantiationService = i, this.editorGroupService = r, this.logService = s, this._register(this.registerCodeEditorOpenHandler(this.doOpenCodeEditor.bind(this))), this._register(this.registerCodeEditorOpenHandler(this.doOpenCodeEditorFromDiff.bind(this)));
  }
  getActiveCodeEditor() {
    const e = this.editorService.activeTextEditorControl;
    if (Wp(e)) return e;
    if (XP(e)) return e.getModifiedEditor();
    const t = this.editorService.activeEditorPane?.getControl();
    if (a9t(t) && Wp(t.activeCodeEditor)) return t.activeCodeEditor;
    const n = super.getFocusedCodeEditor();
    return n || null;
  }
  getFocusedCodeEditor() {
    return super.getFocusedCodeEditor() ?? null;
  }
  async doOpenCodeEditorFromDiff(e, t, n) {
    const i = this.editorService.activeTextEditorControl;
    if (!n && XP(i) && e.options && e.resource && t === i.getModifiedEditor() && i.getModel() && xc(e.resource, i.getModel()?.modified.uri)) {
      const r = i.getModifiedEditor();
      return lHe(e.options, r, 0), r;
    }
    return null;
  }
  async doOpenCodeEditor(e, t, n) {
    if (this.editorGroupService.count === 0) return this.logService.info(`[CodeEditorService] Not opening a '${e.resource.scheme}' resource: there is no editor group.`), null;
    if (!this.configurationService.getValue().workbench?.editor?.enablePreviewFromCodeNavigation && t && !e.options?.pinned && !n && !xc(t.getModel()?.uri, e.resource)) {
      for (const s of this.editorService.visibleEditorPanes) if (iF(s.getControl()) === t) {
        s.group.pinEditor();
        break;
      }
    }
    const r = await this.editorService.openEditor(e, n ? cb : f1);
    if (r) {
      const s = r.getControl();
      if (Wp(s)) return s;
      if (a9t(s) && Wp(s.activeCodeEditor)) return s.activeCodeEditor;
    }
    return null;
  }
};
ima = re([C(0, hn), C(1, Gr), C(2, qt), C(3, wt), C(4, ys), C(5, Gn)], ima), un(ic, ima, 1), I(), xo(), ii(), Ct(), YE(), we(), lc(), hi(), Ui(), Ls(), Ir(), Qt(), _Ye(), Dv(), Gl(), jl(), ut(), Sn(), _h(), Mn(), nt(), ao(), xu(), tr(), bp(), pr(), Vn(), Obe(), SC(), di(), Nc(), j8(), mpe(), Krt(), Gc(), $i(), mc(), Mp(), Dg(), py(), QS(), I(), Si(), hi(), Qt(), ut(), hh(), Bx(), QS();
var GOS = Fi("settings-editor-label-icon", Oe.settings, k(12944, null)),
  mGe = class extends p0 {
    constructor(e, t) {
      super(), this.resource = Ae.from({
        scheme: ft.vscodeSettings,
        path: "settingseditor"
      }), this._nameProvider = e?.nameProvider, this._settingsModel = t.createSettings2EditorModel(), e?.onDidChangeName && this._register(e.onDidChangeName(() => this._onDidChangeLabel.fire()));
    }
    matches(e) {
      return super.matches(e) || e instanceof mGe;
    }
    get typeId() {
      return mGe.ID;
    }
    getName() {
      return this._nameProvider?.() ?? k(12945, null);
    }
    getIcon() {
      return GOS;
    }
    async resolve() {
      return this._settingsModel;
    }
    dispose() {
      this._settingsModel.dispose(), super.dispose();
    }
  };
mGe.ID = "workbench.input.settings2", mGe = re([C(1, sg)], mGe), I(), br(), Ct(), YE(), we(), rr(), vf(), ut(), Sn(), _h(), ao(), pr(), YEe(), QS(), I(), ut(), Tm(), Ir();
function Htn(e, ...t) {
  return t.some(n => e.includes(n));
}
function Dfm(e) {
  return e === "" || wf(e);
}
function Pfm(e) {
  const t = Array.isArray(e.type) ? e.type : [e.type],
    n = Htn(t, "null"),
    i = (Htn(t, "number") || Htn(t, "integer")) && (t.length === 1 || t.length === 2 && n),
    r = qOS(e),
    s = VOS(e),
    o = zOS(e),
    a = KOS(e);
  return c => {
    if (n && Dfm(c)) return "";
    const l = [];
    if (o) {
      const u = o(c);
      u && l.push(u);
    }
    if (a) {
      const u = a(c);
      u && l.push(u);
    }
    return e.type === "boolean" && c !== !0 && c !== !1 && l.push(k(12948, null)), i && (Dfm(c) || typeof c == "boolean" || Array.isArray(c) || isNaN(+c) ? l.push(k(12949, null)) : l.push(...r.filter(u => !u.isValid(+c)).map(u => u.message))), e.type === "string" && (e.enum && !XRe(e.enum) ? l.push(k(12950, null)) : ns(c) ? l.push(...s.filter(u => !u.isValid(c)).map(u => u.message)) : l.push(k(12951, null))), l.length ? e.errorMessage ? [e.errorMessage, ...l].join(" ") : l.join(" ") : "";
  };
}
function Lfm(e, t) {
  if (typeof t > "u") return;
  if (!(Array.isArray(t) ? t : [t]).some(i => jOS(e, i))) return k(12952, null, JSON.stringify(t));
}
function jOS(e, t) {
  const n = typeof e;
  return t === "boolean" ? n === "boolean" : t === "object" ? e && !Array.isArray(e) && n === "object" : t === "null" ? e === null : t === "array" ? Array.isArray(e) : t === "string" ? n === "string" : t === "number" || t === "integer" ? n === "number" : !0;
}
function Nfm(e) {
  try {
    return new RegExp(e, "u");
  } catch {
    try {
      return new RegExp(e);
    } catch {
      return console.error(k(12953, null), e), /.*/;
    }
  }
}
function VOS(e) {
  const t = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  let n;
  return typeof e.pattern == "string" && (n = Nfm(e.pattern)), [{
    enabled: e.maxLength !== void 0,
    isValid: i => i.length <= e.maxLength,
    message: k(12954, null, e.maxLength)
  }, {
    enabled: e.minLength !== void 0,
    isValid: i => i.length >= e.minLength,
    message: k(12955, null, e.minLength)
  }, {
    enabled: n !== void 0,
    isValid: i => n.test(i),
    message: e.patternErrorMessage || k(12956, null, e.pattern)
  }, {
    enabled: e.format === "color-hex",
    isValid: i => Ri.Format.CSS.parseHex(i),
    message: k(12957, null)
  }, {
    enabled: e.format === "uri" || e.format === "uri-reference",
    isValid: i => !!i.length,
    message: k(12958, null)
  }, {
    enabled: e.format === "uri" || e.format === "uri-reference",
    isValid: i => t.test(i),
    message: k(12959, null)
  }, {
    enabled: e.format === "uri",
    isValid: i => {
      const r = i.match(t);
      return !!(r && r[2]);
    },
    message: k(12960, null)
  }, {
    enabled: e.enum !== void 0,
    isValid: i => e.enum.includes(i),
    message: k(12961, null, e.enum ? e.enum.map(i => `"${i}"`).join(", ") : "[]")
  }].filter(i => i.enabled);
}
function qOS(e) {
  const t = Array.isArray(e.type) ? e.type : [e.type],
    n = Htn(t, "null"),
    i = Htn(t, "integer") && (t.length === 1 || t.length === 2 && n);
  if (!(Htn(t, "number", "integer") && (t.length === 1 || t.length === 2 && n))) return [];
  let s, o;
  return typeof e.exclusiveMaximum == "boolean" ? s = e.exclusiveMaximum ? e.maximum : void 0 : s = e.exclusiveMaximum, typeof e.exclusiveMinimum == "boolean" ? o = e.exclusiveMinimum ? e.minimum : void 0 : o = e.exclusiveMinimum, [{
    enabled: s !== void 0 && (e.maximum === void 0 || s <= e.maximum),
    isValid: a => a < s,
    message: k(12962, null, s)
  }, {
    enabled: o !== void 0 && (e.minimum === void 0 || o >= e.minimum),
    isValid: a => a > o,
    message: k(12963, null, o)
  }, {
    enabled: e.maximum !== void 0 && (s === void 0 || s > e.maximum),
    isValid: a => a <= e.maximum,
    message: k(12964, null, e.maximum)
  }, {
    enabled: e.minimum !== void 0 && (o === void 0 || o < e.minimum),
    isValid: a => a >= e.minimum,
    message: k(12965, null, e.minimum)
  }, {
    enabled: e.multipleOf !== void 0,
    isValid: a => a % e.multipleOf === 0,
    message: k(12966, null, e.multipleOf)
  }, {
    enabled: i,
    isValid: a => a % 1 === 0,
    message: k(12967, null)
  }].filter(a => a.enabled);
}
function zOS(e) {
  if (e.type === "array" && e.items && !Array.isArray(e.items)) {
    const t = e.items;
    if (t && !Array.isArray(t.type)) {
      const n = i => "'" + i + "'";
      return i => {
        if (!i) return null;
        let r = "";
        if (!Array.isArray(i)) return r += k(12968, null), r += `
`, r;
        const s = i;
        if (e.uniqueItems && new Set(s).size < s.length && (r += k(12969, null), r += `
`), e.minItems && s.length < e.minItems && (r += k(12970, null, e.minItems), r += `
`), e.maxItems && s.length > e.maxItems && (r += k(12971, null, e.maxItems), r += `
`), t.type === "string") {
          if (!XRe(s)) return r += k(12972, null), r += `
`, r;
          if (typeof t.pattern == "string") {
            const a = Nfm(t.pattern);
            s.forEach(c => {
              a.test(c) || (r += t.patternErrorMessage || k(12973, null, n(c), n(t.pattern)));
            });
          }
          const o = t.enum;
          o && s.forEach(a => {
            o.indexOf(a) === -1 && (r += k(12974, null, n(a), "[" + o.map(n).join(", ") + "]"), r += `
`);
          });
        } else (t.type === "integer" || t.type === "number") && s.forEach(o => {
          const a = _0r(t, o);
          a && (r += `${o}: ${a}
`);
        });
        return r;
      };
    }
  }
  return null;
}
function KOS(e) {
  if (e.type === "object") {
    const {
      properties: t,
      patternProperties: n,
      additionalProperties: i
    } = e;
    return r => {
      if (!r) return null;
      const s = [];
      return up(r) ? Object.keys(r).forEach(o => {
        const a = r[o];
        if (t && o in t) {
          const c = _0r(t[o], a);
          c && s.push(`${o}: ${c}
`);
          return;
        }
        if (n) {
          for (const c in n) if (RegExp(c).test(o)) {
            const l = _0r(n[c], a);
            l && s.push(`${o}: ${l}
`);
            return;
          }
        }
        if (i === !1) s.push(k(12976, null, o));else if (typeof i == "object") {
          const c = _0r(i, a);
          c && s.push(`${o}: ${c}
`);
        }
      }) : s.push(k(12975, null)), s.length ? e.errorMessage ? [e.errorMessage, ...s].join(" ") : s.join(" ") : "";
    };
  }
  return null;
}
function _0r(e, t) {
  return Pfm(e)(t);
}
var ML = {
  startLineNumber: -1,
  startColumn: -1,
  endLineNumber: -1,
  endColumn: -1
};
function rma(e) {
  return e.startLineNumber === -1 && e.startColumn === -1 && e.endLineNumber === -1 && e.endColumn === -1;
}
var sma = class extends xpe {
    constructor() {
      super(...arguments), this._currentResultGroups = new Map();
    }
    updateResultGroup(e, t) {
      return t ? this._currentResultGroups.set(e, t) : this._currentResultGroups.delete(e), this.removeDuplicateResults(), this.update();
    }
    removeDuplicateResults() {
      const e = new Set();
      [...this._currentResultGroups.keys()].sort((t, n) => this._currentResultGroups.get(t).order - this._currentResultGroups.get(n).order).forEach(t => {
        const n = this._currentResultGroups.get(t);
        n.result.filterMatches = n.result.filterMatches.filter(i => !e.has(i.setting.key)), n.result.filterMatches.forEach(i => e.add(i.setting.key));
      });
    }
    filterSettings(e, t, n) {
      const i = this.filterGroups,
        r = [];
      for (const s of i) {
        const o = t(s);
        for (const a of s.sections) for (const c of a.settings) {
          const l = n(c, s);
          (o || l) && r.push({
            setting: c,
            matches: l && l.matches,
            matchType: l?.matchType ?? cP.None,
            keyMatchScore: l?.keyMatchScore ?? 0,
            score: l?.score ?? 0
          });
        }
      }
      return r;
    }
    getPreference(e) {
      for (const t of this.settingsGroups) for (const n of t.sections) for (const i of n.settings) if (e === i.key) return i;
    }
    collectMetadata(e) {
      const t = Object.create(null);
      let n = !1;
      return e.forEach(i => {
        i.result.metadata && (t[i.id] = i.result.metadata, n = !0);
      }), n ? t : null;
    }
    get filterGroups() {
      return this.settingsGroups;
    }
  },
  oma = class extends sma {
    constructor(e, t) {
      super(), this._configurationTarget = t, this._onDidChangeGroups = this._register(new be()), this.onDidChangeGroups = this._onDidChangeGroups.event, this.settingsModel = e.object.textEditorModel, this._register(this.onWillDispose(() => e.dispose())), this._register(this.settingsModel.onDidChangeContent(() => {
        this._settingsGroups = void 0, this._onDidChangeGroups.fire();
      }));
    }
    get uri() {
      return this.settingsModel.uri;
    }
    get configurationTarget() {
      return this._configurationTarget;
    }
    get settingsGroups() {
      return this._settingsGroups || this.parse(), this._settingsGroups;
    }
    get content() {
      return this.settingsModel.getValue();
    }
    isSettingsProperty(e, t) {
      return t.length === 0;
    }
    parse() {
      this._settingsGroups = Ofm(this.settingsModel, (e, t) => this.isSettingsProperty(e, t));
    }
    update() {
      const e = [...this._currentResultGroups.values()];
      if (!e.length) return;
      const t = [],
        n = [];
      e.forEach(o => {
        o.result.filterMatches.forEach(a => {
          t.push(a.setting), a.matches && n.push(...a.matches);
        });
      });
      let i;
      const r = this.settingsGroups[0];
      r && (i = {
        id: r.id,
        range: r.range,
        sections: [{
          settings: t
        }],
        title: r.title,
        titleRange: r.titleRange,
        order: r.order,
        extensionInfo: r.extensionInfo
      });
      const s = this.collectMetadata(e);
      return {
        allGroups: this.settingsGroups,
        filteredGroups: i ? [i] : [],
        matches: n,
        metadata: s ?? void 0
      };
    }
  },
  b0r = class extends sma {
    constructor(e, t) {
      super(), this._defaultSettings = e, this._onDidChangeGroups = this._register(new be()), this.onDidChangeGroups = this._onDidChangeGroups.event, this.additionalGroups = [], this.dirty = !1, this._register(t.onDidChangeConfiguration(n => {
        n.source === 7 && (this.dirty = !0, this._onDidChangeGroups.fire());
      })), this._register(yn.as(gu.Configuration).onDidSchemaChange(n => {
        this.dirty = !0, this._onDidChangeGroups.fire();
      }));
    }
    get filterGroups() {
      return this.settingsGroups.slice(1);
    }
    get settingsGroups() {
      const e = this._defaultSettings.getSettingsGroups(this.dirty);
      return this.dirty = !1, [...e, ...this.additionalGroups];
    }
    setAdditionalGroups(e) {
      this.additionalGroups = e;
    }
    update() {
      throw new Error("Not supported");
    }
  };
b0r = re([C(1, qt)], b0r);
function Ofm(e, t) {
  const n = [];
  let i = null,
    r = null,
    s = [];
  const o = [];
  let a = -1;
  const c = {
    startLineNumber: 0,
    startColumn: 0,
    endLineNumber: 0,
    endColumn: 0
  };
  function l(h, p, g) {
    if (Array.isArray(s) ? s.push(h) : r && (s[r] = h), o.length === a + 1 || o.length === a + 2 && i !== null) {
      const f = o.length === a + 1 ? n[n.length - 1] : i.overrides[i.overrides.length - 1];
      if (f) {
        const v = e.getPositionAt(p),
          b = e.getPositionAt(p + g);
        f.value = h, f.valueRange = {
          startLineNumber: v.lineNumber,
          startColumn: v.column,
          endLineNumber: b.lineNumber,
          endColumn: b.column
        }, f.range = Object.assign(f.range, {
          endLineNumber: b.lineNumber,
          endColumn: b.column
        });
      }
    }
  }
  const u = {
    onObjectBegin: (h, p) => {
      if (t(r, o)) {
        a = o.length;
        const f = e.getPositionAt(h);
        c.startLineNumber = f.lineNumber, c.startColumn = f.column;
      }
      const g = {};
      l(g, h, p), s = g, r = null, o.push(s);
    },
    onObjectProperty: (h, p, g) => {
      if (r = h, o.length === a + 1 || o.length === a + 2 && i !== null) {
        const f = e.getPositionAt(p),
          v = {
            description: [],
            descriptionIsMarkdown: !1,
            key: h,
            keyRange: {
              startLineNumber: f.lineNumber,
              startColumn: f.column + 1,
              endLineNumber: f.lineNumber,
              endColumn: f.column + g
            },
            range: {
              startLineNumber: f.lineNumber,
              startColumn: f.column,
              endLineNumber: 0,
              endColumn: 0
            },
            value: null,
            valueRange: ML,
            descriptionRanges: [],
            overrides: [],
            overrideOf: i ?? void 0
          };
        o.length === a + 1 ? (n.push(v), IU.test(h) && (i = v)) : i.overrides.push(v);
      }
    },
    onObjectEnd: (h, p) => {
      if (s = o.pop(), a !== -1 && (o.length === a + 1 || o.length === a + 2 && i !== null)) {
        const g = o.length === a + 1 ? n[n.length - 1] : i.overrides[i.overrides.length - 1];
        if (g) {
          const f = e.getPositionAt(h + p);
          g.valueRange = Object.assign(g.valueRange, {
            endLineNumber: f.lineNumber,
            endColumn: f.column
          }), g.range = Object.assign(g.range, {
            endLineNumber: f.lineNumber,
            endColumn: f.column
          });
        }
        o.length === a + 1 && (i = null);
      }
      if (o.length === a) {
        const g = e.getPositionAt(h);
        c.endLineNumber = g.lineNumber, c.endColumn = g.column, a = -1;
      }
    },
    onArrayBegin: (h, p) => {
      const g = [];
      l(g, h, p), o.push(s), s = g, r = null;
    },
    onArrayEnd: (h, p) => {
      if (s = o.pop(), o.length === a + 1 || o.length === a + 2 && i !== null) {
        const g = o.length === a + 1 ? n[n.length - 1] : i.overrides[i.overrides.length - 1];
        if (g) {
          const f = e.getPositionAt(h + p);
          g.valueRange = Object.assign(g.valueRange, {
            endLineNumber: f.lineNumber,
            endColumn: f.column
          }), g.range = Object.assign(g.range, {
            endLineNumber: f.lineNumber,
            endColumn: f.column
          });
        }
      }
    },
    onLiteralValue: l,
    onError: h => {
      const p = n[n.length - 1];
      p && (rma(p.range) || rma(p.keyRange) || rma(p.valueRange)) && n.pop();
    }
  };
  return e.isDisposed() || Nnt(e.getValue(), u), n.length > 0 ? [{
    id: e.isDisposed() ? "" : e.id,
    sections: [{
      settings: n
    }],
    title: "",
    titleRange: ML,
    range: c
  }] : [];
}