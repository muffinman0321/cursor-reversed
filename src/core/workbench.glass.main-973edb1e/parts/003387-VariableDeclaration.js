var HVE = class extends at {
    constructor(t, e, n) {
      super(), this.uri = t, this._values = {}, this._register(e.onWillDispose(() => n._removeWatcher(this)));
    }
    set(t, e) {
      this._values[t] = e;
    }
    get(t) {
      return this._values[t];
    }
    keys() {
      return Object.keys(this._values);
    }
  },
  WVE = class {
    get sheet() {
      return this._styleSheet.sheet;
    }
    constructor(t, e, n) {
      this._parent = t, this._editorId = e, this._styleSheet = n, this._refCount = 0;
    }
    ref() {
      this._refCount++;
    }
    unref() {
      this._refCount--, this._refCount === 0 && (this._styleSheet.remove(), this._parent._removeEditorStyleSheets(this._editorId));
    }
    insertRule(t, e) {
      soe(t, e, this._styleSheet);
    }
    removeRulesContainingSelector(t) {
      snt(t, this._styleSheet);
    }
  },
  GVE = class {
    get sheet() {
      return this._styleSheet.sheet;
    }
    constructor(t) {
      this._styleSheet = t;
    }
    ref() {}
    unref() {}
    insertRule(t, e) {
      soe(t, e, this._styleSheet);
    }
    removeRulesContainingSelector(t) {
      snt(t, this._styleSheet);
    }
  },
  qVE = class {
    constructor(t, e, n) {
      this._styleSheet = e, this._styleSheet.ref(), this._parentTypeKey = n.parentTypeKey, this.refCount = 0, this._beforeContentRules = new mYs(3, n, t), this._afterContentRules = new mYs(4, n, t);
    }
    getOptions(t, e) {
      const n = t.resolveDecorationOptions(this._parentTypeKey, !0);
      return this._beforeContentRules && (n.beforeContentClassName = this._beforeContentRules.className), this._afterContentRules && (n.afterContentClassName = this._afterContentRules.className), n;
    }
    resolveDecorationCSSRules() {
      return this._styleSheet.sheet.cssRules;
    }
    dispose() {
      this._beforeContentRules && (this._beforeContentRules.dispose(), this._beforeContentRules = null), this._afterContentRules && (this._afterContentRules.dispose(), this._afterContentRules = null), this._styleSheet.unref();
    }
  },
  zVE = class {
    constructor(t, e, n, i) {
      this._disposables = new Pt(), this.description = t, this._styleSheet = n, this._styleSheet.ref(), this.refCount = 0;
      const r = u => {
          const d = new mYs(u, i, e);
          if (this._disposables.add(d), d.hasContent) return d.className;
        },
        s = u => {
          const d = new mYs(u, i, e);
          return this._disposables.add(d), d.hasContent ? {
            className: d.className,
            hasLetterSpacing: d.hasLetterSpacing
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
      const l = a.light && a.light.overviewRulerColor || a.overviewRulerColor,
        c = a.dark && a.dark.overviewRulerColor || a.overviewRulerColor;
      (typeof l < "u" || typeof c < "u") && (this.overviewRuler = {
        color: l || c,
        darkColor: c || l,
        position: a.overviewRulerLane || aO.Center
      });
    }
    getOptions(t, e) {
      return e ? {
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
  bVi = {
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
  mYs = class extends at {
    constructor(t, e, n) {
      super(), this._themeListener = this._register(new ei()), this._theme = n.getColorTheme(), this._ruleType = t, this._providerArgs = e, this._usesThemeColors = !1, this._hasContent = !1, this._hasLetterSpacing = !1;
      let i = E$c.getClassName(this._providerArgs.key, t);
      this._providerArgs.parentTypeKey && (i = i + " " + E$c.getClassName(this._providerArgs.parentTypeKey, t)), this._className = i, this._unThemedSelector = E$c.getSelector(this._providerArgs.key, this._providerArgs.parentTypeKey, t), this._buildCSS(), this._usesThemeColors && (this._themeListener.value = n.onDidColorThemeChange(r => {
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
      const t = this._providerArgs.options;
      let e, n, i;
      switch (this._ruleType) {
        case 0:
          e = this.getCSSTextForModelDecorationClassName(t), n = this.getCSSTextForModelDecorationClassName(t.light), i = this.getCSSTextForModelDecorationClassName(t.dark);
          break;
        case 1:
          e = this.getCSSTextForModelDecorationInlineClassName(t), n = this.getCSSTextForModelDecorationInlineClassName(t.light), i = this.getCSSTextForModelDecorationInlineClassName(t.dark);
          break;
        case 2:
          e = this.getCSSTextForModelDecorationGlyphMarginClassName(t), n = this.getCSSTextForModelDecorationGlyphMarginClassName(t.light), i = this.getCSSTextForModelDecorationGlyphMarginClassName(t.dark);
          break;
        case 3:
          e = this.getCSSTextForModelDecorationContentClassName(t.before), n = this.getCSSTextForModelDecorationContentClassName(t.light && t.light.before), i = this.getCSSTextForModelDecorationContentClassName(t.dark && t.dark.before);
          break;
        case 4:
          e = this.getCSSTextForModelDecorationContentClassName(t.after), n = this.getCSSTextForModelDecorationContentClassName(t.light && t.light.after), i = this.getCSSTextForModelDecorationContentClassName(t.dark && t.dark.after);
          break;
        case 5:
          e = this.getCSSTextForModelDecorationContentClassName(t.beforeInjectedText), n = this.getCSSTextForModelDecorationContentClassName(t.light && t.light.beforeInjectedText), i = this.getCSSTextForModelDecorationContentClassName(t.dark && t.dark.beforeInjectedText);
          break;
        case 6:
          e = this.getCSSTextForModelDecorationContentClassName(t.afterInjectedText), n = this.getCSSTextForModelDecorationContentClassName(t.light && t.light.afterInjectedText), i = this.getCSSTextForModelDecorationContentClassName(t.dark && t.dark.afterInjectedText);
          break;
        default:
          throw new Error("Unknown rule type: " + this._ruleType);
      }
      const r = this._providerArgs.styleSheet;
      let s = !1;
      e.length > 0 && (r.insertRule(this._unThemedSelector, e), s = !0), n.length > 0 && (r.insertRule(`.vs${this._unThemedSelector}, .hc-light${this._unThemedSelector}`, n), s = !0), i.length > 0 && (r.insertRule(`.vs-dark${this._unThemedSelector}, .hc-black${this._unThemedSelector}`, i), s = !0), this._hasContent = s;
    }
    _removeCSS() {
      this._providerArgs.styleSheet.removeRulesContainingSelector(this._unThemedSelector);
    }
    getCSSTextForModelDecorationClassName(t) {
      if (!t) return "";
      const e = [];
      return this.collectCSSText(t, ["backgroundColor"], e), this.collectCSSText(t, ["outline", "outlineColor", "outlineStyle", "outlineWidth"], e), this.collectBorderSettingsCSSText(t, e), e.join("");
    }
    getCSSTextForModelDecorationInlineClassName(t) {
      if (!t) return "";
      const e = [];
      return this.collectCSSText(t, ["fontStyle", "fontWeight", "textDecoration", "cursor", "color", "opacity", "letterSpacing"], e), t.letterSpacing && (this._hasLetterSpacing = !0), e.join("");
    }
    getCSSTextForModelDecorationContentClassName(t) {
      if (!t) return "";
      const e = [];
      if (typeof t < "u") {
        if (this.collectBorderSettingsCSSText(t, e), typeof t.contentIconPath < "u" && e.push(gY(bVi.contentIconPath, Iz(st.revive(t.contentIconPath)))), typeof t.contentText == "string") {
          const i = t.contentText.match(/^.*$/m)[0].replace(/['\\]/g, "\\$&");
          e.push(gY(bVi.contentText, i));
        }
        this.collectCSSText(t, ["verticalAlign", "fontStyle", "fontWeight", "fontSize", "fontFamily", "textDecoration", "color", "opacity", "backgroundColor", "margin", "padding"], e), this.collectCSSText(t, ["width", "height"], e) && e.push("display:inline-block;");
      }
      return e.join("");
    }
    getCSSTextForModelDecorationGlyphMarginClassName(t) {
      if (!t) return "";
      const e = [];
      return typeof t.gutterIconPath < "u" && (e.push(gY(bVi.gutterIconPath, Iz(st.revive(t.gutterIconPath)))), typeof t.gutterIconSize < "u" && e.push(gY(bVi.gutterIconSize, t.gutterIconSize))), e.join("");
    }
    collectBorderSettingsCSSText(t, e) {
      return this.collectCSSText(t, ["border", "borderColor", "borderRadius", "borderSpacing", "borderStyle", "borderWidth"], e) ? (e.push(gY("box-sizing: border-box;")), !0) : !1;
    }
    collectCSSText(t, e, n) {
      const i = n.length;
      for (const r of e) {
        const s = this.resolveValue(t[r]);
        typeof s == "string" && n.push(gY(bVi[r], s));
      }
      return n.length !== i;
    }
    resolveValue(t) {
      if (Rd1(t)) {
        this._usesThemeColors = !0;
        const e = this._theme.getColor(t.id);
        return e ? e.toString() : "transparent";
      }
      return t;
    }
  },
  E$c = class {
    static getClassName(t, e) {
      return "ced-" + t + "-" + e;
    }
    static getSelector(t, e, n) {
      let i = ".monaco-editor ." + this.getClassName(t, n);
      return e && (i = i + "." + this.getClassName(e, n)), n === 3 ? i += "::before" : n === 4 && (i += "::after"), i;
    }
  };
jl(), $o(), lf(), Un(), Rr(), ur(), pxt(), kt(), Xi(), Nd();
var I$c = class extends T$c {
  constructor(t, e, n, i, r, s) {
    super(e), this.editorService = t, this.configurationService = n, this.instantiationService = i, this.editorGroupService = r, this.logService = s, this._register(this.registerCodeEditorOpenHandler(this.doOpenCodeEditor.bind(this))), this._register(this.registerCodeEditorOpenHandler(this.doOpenCodeEditorFromDiff.bind(this)));
  }
  getActiveCodeEditor() {
    const t = this.editorService.activeTextEditorControl;
    if (Z1(t)) return t;
    if (Gj(t)) return t.getModifiedEditor();
    const e = this.editorService.activeEditorPane?.getControl();
    if (Vbn(e) && Z1(e.activeCodeEditor)) return e.activeCodeEditor;
    const n = super.getFocusedCodeEditor();
    return n || null;
  }
  getFocusedCodeEditor() {
    return super.getFocusedCodeEditor() ?? null;
  }
  async doOpenCodeEditorFromDiff(t, e, n) {
    const i = this.editorService.activeTextEditorControl;
    if (!n && Gj(i) && t.options && t.resource && e === i.getModifiedEditor() && i.getModel() && Xc(t.resource, i.getModel()?.modified.uri)) {
      const r = i.getModifiedEditor();
      return PVe(t.options, r, 0), r;
    }
    return null;
  }
  async doOpenCodeEditor(t, e, n) {
    if (this.editorGroupService.count === 0) return this.logService.info(`[CodeEditorService] Not opening a '${t.resource.scheme}' resource: there is no editor group.`), null;
    if (!this.configurationService.getValue().workbench?.editor?.enablePreviewFromCodeNavigation && e && !t.options?.pinned && !n && !Xc(e.getModel()?.uri, t.resource)) {
      for (const s of this.editorService.visibleEditorPanes) if (hO(s.getControl()) === e) {
        s.group.pinEditor();
        break;
      }
    }
    const r = await this.editorService.openEditor(t, n ? _2 : hB);
    if (r) {
      const s = r.getControl();
      if (Z1(s)) return s;
      if (Vbn(s) && Z1(s.activeCodeEditor)) return s.activeCodeEditor;
    }
    return null;
  }
};
I$c = Ae([F(0, mr), F(1, Ul), F(2, fi), F(3, _n), F(4, wa), F(5, Ni)], I$c), Cn(Xu, I$c, 1), E(), ba(), bi(), qt(), PM(), Ve(), hu(), Yi(), Rr(), Da(), Eo(), Sn(), Zvn(), A0(), Ep(), Pm(), cqt(), Lt(), ur(), Jf(), Un(), kt(), nu(), Xf(), Gs(), sb(), To(), er(), EPe(), s2(), wr(), cd(), OV(), mMe(), vxt(), Nd(), $o(), id(), If(), y_(), Rw(), jM(), E(), vs(), Yi(), Sn(), Lt(), v_(), BO(), jM();
var VVE = Xa("settings-editor-label-icon", yt.settings, D(12944, null)),
  $Un = class extends MA {
    constructor(t, e) {
      super(), this.resource = st.from({
        scheme: Mt.vscodeSettings,
        path: "settingseditor"
      }), this._nameProvider = t?.nameProvider, this._settingsModel = e.createSettings2EditorModel(), t?.onDidChangeName && this._register(t.onDidChangeName(() => this._onDidChangeLabel.fire()));
    }
    matches(t) {
      return super.matches(t) || t instanceof $Un;
    }
    get typeId() {
      return $Un.ID;
    }
    getName() {
      return this._nameProvider?.() ?? D(12945, null);
    }
    getIcon() {
      return VVE;
    }
    async resolve() {
      return this._settingsModel;
    }
    dispose() {
      this._settingsModel.dispose(), super.dispose();
    }
  };
$Un.ID = "workbench.input.settings2", $Un = Ae([F(1, xy)], $Un), E(), ho(), qt(), PM(), Ve(), Js(), wy(), Lt(), ur(), Jf(), nu(), To(), mct(), jM(), E(), Lt(), pb(), Eo();
function HUn(t, ...e) {
  return e.some(n => t.includes(n));
}
function nCb(t) {
  return t === "" || G0(t);
}
function iCb(t) {
  const e = Array.isArray(t.type) ? t.type : [t.type],
    n = HUn(e, "null"),
    i = (HUn(e, "number") || HUn(e, "integer")) && (e.length === 1 || e.length === 2 && n),
    r = YVE(t),
    s = KVE(t),
    o = XVE(t),
    a = QVE(t);
  return l => {
    if (n && nCb(l)) return "";
    const c = [];
    if (o) {
      const u = o(l);
      u && c.push(u);
    }
    if (a) {
      const u = a(l);
      u && c.push(u);
    }
    return t.type === "boolean" && l !== !0 && l !== !1 && c.push(D(12948, null)), i && (nCb(l) || typeof l == "boolean" || Array.isArray(l) || isNaN(+l) ? c.push(D(12949, null)) : c.push(...r.filter(u => !u.isValid(+l)).map(u => u.message))), t.type === "string" && (t.enum && !o$e(t.enum) ? c.push(D(12950, null)) : Zo(l) ? c.push(...s.filter(u => !u.isValid(l)).map(u => u.message)) : c.push(D(12951, null))), c.length ? t.errorMessage ? [t.errorMessage, ...c].join(" ") : c.join(" ") : "";
  };
}
function rCb(t) {
  try {
    return new RegExp(t, "u");
  } catch {
    try {
      return new RegExp(t);
    } catch {
      return console.error(D(12953, null), t), /.*/;
    }
  }
}
function KVE(t) {
  const e = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  let n;
  return typeof t.pattern == "string" && (n = rCb(t.pattern)), [{
    enabled: t.maxLength !== void 0,
    isValid: i => i.length <= t.maxLength,
    message: D(12954, null, t.maxLength)
  }, {
    enabled: t.minLength !== void 0,
    isValid: i => i.length >= t.minLength,
    message: D(12955, null, t.minLength)
  }, {
    enabled: n !== void 0,
    isValid: i => n.test(i),
    message: t.patternErrorMessage || D(12956, null, t.pattern)
  }, {
    enabled: t.format === "color-hex",
    isValid: i => hs.Format.CSS.parseHex(i),
    message: D(12957, null)
  }, {
    enabled: t.format === "uri" || t.format === "uri-reference",
    isValid: i => !!i.length,
    message: D(12958, null)
  }, {
    enabled: t.format === "uri" || t.format === "uri-reference",
    isValid: i => e.test(i),
    message: D(12959, null)
  }, {
    enabled: t.format === "uri",
    isValid: i => {
      const r = i.match(e);
      return !!(r && r[2]);
    },
    message: D(12960, null)
  }, {
    enabled: t.enum !== void 0,
    isValid: i => t.enum.includes(i),
    message: D(12961, null, t.enum ? t.enum.map(i => `"${i}"`).join(", ") : "[]")
  }].filter(i => i.enabled);
}
function YVE(t) {
  const e = Array.isArray(t.type) ? t.type : [t.type],
    n = HUn(e, "null"),
    i = HUn(e, "integer") && (e.length === 1 || e.length === 2 && n);
  if (!(HUn(e, "number", "integer") && (e.length === 1 || e.length === 2 && n))) return [];
  let s, o;
  return typeof t.exclusiveMaximum == "boolean" ? s = t.exclusiveMaximum ? t.maximum : void 0 : s = t.exclusiveMaximum, typeof t.exclusiveMinimum == "boolean" ? o = t.exclusiveMinimum ? t.minimum : void 0 : o = t.exclusiveMinimum, [{
    enabled: s !== void 0 && (t.maximum === void 0 || s <= t.maximum),
    isValid: a => a < s,
    message: D(12962, null, s)
  }, {
    enabled: o !== void 0 && (t.minimum === void 0 || o >= t.minimum),
    isValid: a => a > o,
    message: D(12963, null, o)
  }, {
    enabled: t.maximum !== void 0 && (s === void 0 || s > t.maximum),
    isValid: a => a <= t.maximum,
    message: D(12964, null, t.maximum)
  }, {
    enabled: t.minimum !== void 0 && (o === void 0 || o < t.minimum),
    isValid: a => a >= t.minimum,
    message: D(12965, null, t.minimum)
  }, {
    enabled: t.multipleOf !== void 0,
    isValid: a => a % t.multipleOf === 0,
    message: D(12966, null, t.multipleOf)
  }, {
    enabled: i,
    isValid: a => a % 1 === 0,
    message: D(12967, null)
  }].filter(a => a.enabled);
}
function XVE(t) {
  if (t.type === "array" && t.items && !Array.isArray(t.items)) {
    const e = t.items;
    if (e && !Array.isArray(e.type)) {
      const n = i => "'" + i + "'";
      return i => {
        if (!i) return null;
        let r = "";
        if (!Array.isArray(i)) return r += D(12968, null), r += `
`, r;
        const s = i;
        if (t.uniqueItems && new Set(s).size < s.length && (r += D(12969, null), r += `
`), t.minItems && s.length < t.minItems && (r += D(12970, null, t.minItems), r += `
`), t.maxItems && s.length > t.maxItems && (r += D(12971, null, t.maxItems), r += `
`), e.type === "string") {
          if (!o$e(s)) return r += D(12972, null), r += `
`, r;
          if (typeof e.pattern == "string") {
            const a = rCb(e.pattern);
            s.forEach(l => {
              a.test(l) || (r += e.patternErrorMessage || D(12973, null, n(l), n(e.pattern)));
            });
          }
          const o = e.enum;
          o && s.forEach(a => {
            o.indexOf(a) === -1 && (r += D(12974, null, n(a), "[" + o.map(n).join(", ") + "]"), r += `
`);
          });
        } else (e.type === "integer" || e.type === "number") && s.forEach(o => {
          const a = fYs(e, o);
          a && (r += `${o}: ${a}
`);
        });
        return r;
      };
    }
  }
  return null;
}
function QVE(t) {
  if (t.type === "object") {
    const {
      properties: e,
      patternProperties: n,
      additionalProperties: i
    } = t;
    return r => {
      if (!r) return null;
      const s = [];
      return Sg(r) ? Object.keys(r).forEach(o => {
        const a = r[o];
        if (e && o in e) {
          const l = fYs(e[o], a);
          l && s.push(`${o}: ${l}
`);
          return;
        }
        if (n) {
          for (const l in n) if (RegExp(l).test(o)) {
            const c = fYs(n[l], a);
            c && s.push(`${o}: ${c}
`);
            return;
          }
        }
        if (i === !1) s.push(D(12976, null, o));else if (typeof i == "object") {
          const l = fYs(i, a);
          l && s.push(`${o}: ${l}
`);
        }
      }) : s.push(D(12975, null)), s.length ? t.errorMessage ? [t.errorMessage, ...s].join(" ") : s.join(" ") : "";
    };
  }
  return null;
}
function fYs(t, e) {
  return iCb(t)(e);
}
var Sq = {
  startLineNumber: -1,
  startColumn: -1,
  endLineNumber: -1,
  endColumn: -1
};
function x$c(t) {
  return t.startLineNumber === -1 && t.startColumn === -1 && t.endLineNumber === -1 && t.endColumn === -1;
}
var A$c = class extends w9e {
    constructor() {
      super(...arguments), this._currentResultGroups = new Map();
    }
    updateResultGroup(t, e) {
      return e ? this._currentResultGroups.set(t, e) : this._currentResultGroups.delete(t), this.removeDuplicateResults(), this.update();
    }
    removeDuplicateResults() {
      const t = new Set();
      [...this._currentResultGroups.keys()].sort((e, n) => this._currentResultGroups.get(e).order - this._currentResultGroups.get(n).order).forEach(e => {
        const n = this._currentResultGroups.get(e);
        n.result.filterMatches = n.result.filterMatches.filter(i => !t.has(i.setting.key)), n.result.filterMatches.forEach(i => t.add(i.setting.key));
      });
    }
    filterSettings(t, e, n) {
      const i = this.filterGroups,
        r = [];
      for (const s of i) {
        const o = e(s);
        for (const a of s.sections) for (const l of a.settings) {
          const c = n(l, s);
          (o || c) && r.push({
            setting: l,
            matches: c && c.matches,
            matchType: c?.matchType ?? Qxl.None,
            keyMatchScore: c?.keyMatchScore ?? 0,
            score: c?.score ?? 0
          });
        }
      }
      return r;
    }
    getPreference(t) {
      for (const e of this.settingsGroups) for (const n of e.sections) for (const i of n.settings) if (t === i.key) return i;
    }
    collectMetadata(t) {
      const e = Object.create(null);
      let n = !1;
      return t.forEach(i => {
        i.result.metadata && (e[i.id] = i.result.metadata, n = !0);
      }), n ? e : null;
    }
    get filterGroups() {
      return this.settingsGroups;
    }
  },
  R$c = class extends A$c {
    constructor(t, e) {
      super(), this._configurationTarget = e, this._onDidChangeGroups = this._register(new Ze()), this.onDidChangeGroups = this._onDidChangeGroups.event, this.settingsModel = t.object.textEditorModel, this._register(this.onWillDispose(() => t.dispose())), this._register(this.settingsModel.onDidChangeContent(() => {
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
    isSettingsProperty(t, e) {
      return e.length === 0;
    }
    parse() {
      this._settingsGroups = sCb(this.settingsModel, (t, e) => this.isSettingsProperty(t, e));
    }
    update() {
      const t = [...this._currentResultGroups.values()];
      if (!t.length) return;
      const e = [],
        n = [];
      t.forEach(o => {
        o.result.filterMatches.forEach(a => {
          e.push(a.setting), a.matches && n.push(...a.matches);
        });
      });
      let i;
      const r = this.settingsGroups[0];
      r && (i = {
        id: r.id,
        range: r.range,
        sections: [{
          settings: e
        }],
        title: r.title,
        titleRange: r.titleRange,
        order: r.order,
        extensionInfo: r.extensionInfo
      });
      const s = this.collectMetadata(t);
      return {
        allGroups: this.settingsGroups,
        filteredGroups: i ? [i] : [],
        matches: n,
        metadata: s ?? void 0
      };
    }
  },
  P$c = class extends A$c {
    constructor(t, e) {
      super(), this._defaultSettings = t, this._onDidChangeGroups = this._register(new Ze()), this.onDidChangeGroups = this._onDidChangeGroups.event, this.additionalGroups = [], this.dirty = !1, this._register(e.onDidChangeConfiguration(n => {
        n.source === 7 && (this.dirty = !0, this._onDidChangeGroups.fire());
      })), this._register(Ui.as(_p.Configuration).onDidSchemaChange(n => {
        this.dirty = !0, this._onDidChangeGroups.fire();
      }));
    }
    get filterGroups() {
      return this.settingsGroups.slice(1);
    }
    get settingsGroups() {
      const t = this._defaultSettings.getSettingsGroups(this.dirty);
      return this.dirty = !1, [...t, ...this.additionalGroups];
    }
    setAdditionalGroups(t) {
      this.additionalGroups = t;
    }
    update() {
      throw new Error("Not supported");
    }
  };
P$c = Ae([F(1, fi)], P$c);
function sCb(t, e) {
  const n = [];
  let i = null,
    r = null,
    s = [];
  const o = [];
  let a = -1;
  const l = {
    startLineNumber: 0,
    startColumn: 0,
    endLineNumber: 0,
    endColumn: 0
  };
  function c(d, h, p) {
    if (Array.isArray(s) ? s.push(d) : r && (s[r] = d), o.length === a + 1 || o.length === a + 2 && i !== null) {
      const f = o.length === a + 1 ? n[n.length - 1] : i.overrides[i.overrides.length - 1];
      if (f) {
        const g = t.getPositionAt(h),
          _ = t.getPositionAt(h + p);
        f.value = d, f.valueRange = {
          startLineNumber: g.lineNumber,
          startColumn: g.column,
          endLineNumber: _.lineNumber,
          endColumn: _.column
        }, f.range = Object.assign(f.range, {
          endLineNumber: _.lineNumber,
          endColumn: _.column
        });
      }
    }
  }
  const u = {
    onObjectBegin: (d, h) => {
      if (e(r, o)) {
        a = o.length;
        const f = t.getPositionAt(d);
        l.startLineNumber = f.lineNumber, l.startColumn = f.column;
      }
      const p = {};
      c(p, d, h), s = p, r = null, o.push(s);
    },
    onObjectProperty: (d, h, p) => {
      if (r = d, o.length === a + 1 || o.length === a + 2 && i !== null) {
        const f = t.getPositionAt(h),
          g = {
            description: [],
            descriptionIsMarkdown: !1,
            key: d,
            keyRange: {
              startLineNumber: f.lineNumber,
              startColumn: f.column + 1,
              endLineNumber: f.lineNumber,
              endColumn: f.column + p
            },
            range: {
              startLineNumber: f.lineNumber,
              startColumn: f.column,
              endLineNumber: 0,
              endColumn: 0
            },
            value: null,
            valueRange: Sq,
            descriptionRanges: [],
            overrides: [],
            overrideOf: i ?? void 0
          };
        o.length === a + 1 ? (n.push(g), fz.test(d) && (i = g)) : i.overrides.push(g);
      }
    },
    onObjectEnd: (d, h) => {
      if (s = o.pop(), a !== -1 && (o.length === a + 1 || o.length === a + 2 && i !== null)) {
        const p = o.length === a + 1 ? n[n.length - 1] : i.overrides[i.overrides.length - 1];
        if (p) {
          const f = t.getPositionAt(d + h);
          p.valueRange = Object.assign(p.valueRange, {
            endLineNumber: f.lineNumber,
            endColumn: f.column
          }), p.range = Object.assign(p.range, {
            endLineNumber: f.lineNumber,
            endColumn: f.column
          });
        }
        o.length === a + 1 && (i = null);
      }
      if (o.length === a) {
        const p = t.getPositionAt(d);
        l.endLineNumber = p.lineNumber, l.endColumn = p.column, a = -1;
      }
    },
    onArrayBegin: (d, h) => {
      const p = [];
      c(p, d, h), o.push(s), s = p, r = null;
    },
    onArrayEnd: (d, h) => {
      if (s = o.pop(), o.length === a + 1 || o.length === a + 2 && i !== null) {
        const p = o.length === a + 1 ? n[n.length - 1] : i.overrides[i.overrides.length - 1];
        if (p) {
          const f = t.getPositionAt(d + h);
          p.valueRange = Object.assign(p.valueRange, {
            endLineNumber: f.lineNumber,
            endColumn: f.column
          }), p.range = Object.assign(p.range, {
            endLineNumber: f.lineNumber,
            endColumn: f.column
          });
        }
      }
    },
    onLiteralValue: c,
    onError: d => {
      const h = n[n.length - 1];
      h && (x$c(h.range) || x$c(h.keyRange) || x$c(h.valueRange)) && n.pop();
    }
  };
  return t.isDisposed() || oVt(t.getValue(), u), n.length > 0 ? [{
    id: t.isDisposed() ? "" : t.id,
    sections: [{
      settings: n
    }],
    title: "",
    titleRange: Sq,
    range: l
  }] : [];
}