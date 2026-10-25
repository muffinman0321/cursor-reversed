var ITI = class extends at {
    constructor() {
      super(), this._register(GQs.addImplementation(90, "editor", async t => {
        const e = t.get(Xu),
          n = t.get(Uee),
          i = t.get(_n),
          r = t.get(sr);
        let s = e.getActiveCodeEditor() || e.getFocusedCodeEditor();
        s || (await r.executeCommand(MZt), s = e.getActiveCodeEditor()), n.show(i.createInstance(xJc, s));
      }));
    }
  },
  xJc = class extends at {
    constructor(t, e, n, i, r) {
      super(), this._editor = t, this._keybindingService = e, this._contextKeyService = n, this.accessibilityService = i, this._configurationService = r, this.id = "editor", this.options = {
        type: "help",
        readMoreUrl: "https://go.microsoft.com/fwlink/?linkid=851010"
      }, this.verbositySettingKey = "accessibility.verbosity.editor";
    }
    onClose() {
      this._editor.focus();
    }
    provideContent() {
      const t = this._editor.getOptions(),
        e = [];
      t.get(63) ? t.get(96) ? e.push(R5.readonlyDiffEditor) : e.push(R5.editableDiffEditor) : t.get(96) ? e.push(R5.readonlyEditor) : e.push(R5.editableEditor), this.accessibilityService.isScreenReaderOptimized() && this._configurationService.getValue("accessibility.windowTitleOptimized") ? e.push(R5.defaultWindowTitleIncludesEditorState) : e.push(R5.defaultWindowTitleExcludingEditorState), e.push(R5.toolbar), e.push(R5.listSignalSounds), e.push(R5.listAlerts);
      const n = T6b(this._keybindingService, this._contextKeyService, this._editor);
      return n && e.push(n), e.push(R5.suggestActions), e.push(R5.acceptSuggestAction), e.push(R5.toggleSuggestionFocus), t.get(120).enabled && e.push(R5.stickScroll), t.get(150) ? e.push(R5.tabFocusModeOnMsg) : e.push(R5.tabFocusModeOffMsg), e.push(R5.codeFolding), e.push(R5.intellisense), e.push(R5.showOrFocusHover), e.push(R5.goToSymbol), e.push(R5.startDebugging), e.push(R5.setBreakpoint), e.push(R5.debugExecuteSelection), e.push(R5.addToWatch), e.join(`
`);
    }
  };
xJc = Ae([F(1, Nl), F(2, Dr), F(3, Q1), F(4, fi)], xJc);
function T6b(t, e, n) {
  if (e.getContext(n.getDomNode()).getValue(_Zs.activeEditorHasCommentingRange.key)) return [uNt.intro, uNt.addComment, uNt.nextCommentThread, uNt.previousCommentThread, uNt.nextRange, uNt.previousRange].join(`
`);
}
$o();
var xTI = class {
    constructor() {
      this.priority = 105, this.name = "diff-editor", this.when = p9t.create("isInDiffEditor", !0), this.type = "help";
    }
    getProvider(t) {
      const e = t.get(mr),
        n = t.get(Xu),
        i = t.get(Nl),
        r = t.get(Dr);
      if (!(e.activeTextEditorControl instanceof RZ)) return;
      const s = n.getActiveCodeEditor() || n.getFocusedCodeEditor();
      if (!s) return;
      const o = D(4948, null, "<keybinding:diffEditor.switchSide>"),
        a = D(4949, null),
        l = ["accessibility.signals.diffLineDeleted", "accessibility.signals.diffLineInserted", "accessibility.signals.diffLineModified"],
        c = [D(4950, null), D(4951, null, "<keybinding:" + Cqs.id + ">", "<keybinding:" + IFc.id + ">"), o, a, D(4952, null, l.join(", "))],
        u = T6b(i, r, s);
      return u && c.push(u), new Xqs("diffEditor", {
        type: "help"
      }, () => c.join(`
`), () => s.focus(), "accessibility.verbosity.diffEditor");
    }
  },
  QXi = class extends at {
    constructor(t, e, n, i) {
      if (super(), this._diffEditor = t, this._instantiationService = e, this._textResourceConfigurationService = n, this._notificationService = i, !(this._diffEditor instanceof iXi)) {
        const o = qv(this, a => this._diffEditor.onDidUpdateDiff(a), () => this._diffEditor.getDiffComputationResult()).map(a => a && !a.identical && a.changes2.length === 0);
        this._register(BI((a, l) => {
          if (o.read(a)) {
            const c = l.add(this._instantiationService.createInstance(nYs, this._diffEditor.getModifiedEditor(), D(4953, null), null));
            l.add(c.onClick(() => {
              this._textResourceConfigurationService.updateValue(this._diffEditor.getModel().modified.uri, "diffEditor.ignoreTrimWhitespace", !1);
            })), c.render();
          }
        })), this._register(this._diffEditor.onDidUpdateDiff(() => {
          const a = this._diffEditor.getDiffComputationResult();
          a && a.quitEarly && this._notificationService.prompt(ii.Warning, D(4954, null, this._diffEditor.maxComputationTime), [{
            label: D(4955, null),
            run: () => {
              this._textResourceConfigurationService.updateValue(this._diffEditor.getModel().modified.uri, "diffEditor.maxComputationTime", 0);
            }
          }], {});
        }));
      }
    }
  };
QXi.ID = "editor.contrib.diffEditorHelper", QXi = Ae([F(1, _n), F(2, ew), F(3, $r)], QXi), oQd(QXi.ID, QXi), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: "diffEditor.experimental.collapseUnchangedRegions",
  migrateFn: (t, e) => [["diffEditor.hideUnchangedRegions.enabled", {
    value: t
  }], ["diffEditor.experimental.collapseUnchangedRegions", {
    value: void 0
  }]]
}]), h8e.register(new xTI()), E(), bi(), Ve(), lf(), kt(), sa();
var ZXi = class extends at {
  constructor(t, e) {
    super(), this._instantiationService = e, this._instantiated = !1, this._register(t.onWillCreateCodeEditor(() => this._instantiate())), this._register(t.onWillCreateDiffEditor(() => this._instantiate())), (t.listCodeEditors().length > 0 || t.listDiffEditors().length > 0) && this._instantiate();
  }
  _instantiate() {
    if (this._instantiated) return;
    this._instantiated = !0;
    const t = _pE();
    for (const e of t) try {
      const n = this._instantiationService.createInstance(e);
      typeof n.dispose == "function" && this._register(n);
    } catch (n) {
      Sr(n);
    }
  }
};
ZXi.ID = "workbench.contrib.editorFeaturesInstantiator", ZXi = Ae([F(0, Xu), F(1, _n)], ZXi), Wo(ZXi.ID, ZXi, Ho.BlockRestore), E(), To(), Vrh(), r5(), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations(Uli.items.map(t => ({
  key: `editor.${t.key}`,
  migrateFn: (e, n) => {
    const i = [],
      r = (s, o) => i.push([`editor.${s}`, {
        value: o
      }]);
    return t.migrate(e, s => n(`editor.${s}`), r), i;
  }
}))), E(), Lt(), nu(), $o(), Wm(), ss();
var ATI = class extends ln {
  constructor() {
    super({
      id: "workbench.action.inspectKeyMappings",
      title: xt(4973, "Inspect Key Mappings"),
      category: Zi.Developer,
      f1: !0
    });
  }
  run(t, e) {
    const n = t.get(Nl);
    t.get(mr).openEditor({
      resource: void 0,
      contents: n._dumpDebugInfo(),
      options: {
        pinned: !0
      }
    });
  }
};
Ht(ATI);
var RTI = class extends ln {
  constructor() {
    super({
      id: "workbench.action.inspectKeyMappingsJSON",
      title: xt(4974, "Inspect Key Mappings (JSON)"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(mr),
      n = t.get(Nl);
    await e.openEditor({
      resource: void 0,
      contents: n._dumpDebugInfoJSON(),
      options: {
        pinned: !0
      }
    });
  }
};
Ht(RTI), E(), Lt(), Gl(), Ve(), Fd(), ur(), Gs();
var JXi = class extends at {
  constructor(t, e, n) {
    super(), this._editor = t, this._notificationService = e, this._configurationService = n, this._register(this._editor.onDidChangeModel(i => this._update())), this._update();
  }
  _update() {
    const t = this._editor.getModel();
    if (t && t.isTooLargeForTokenization()) {
      const e = D(4975, null, Yu(t.uri.path));
      this._notificationService.prompt(ii.Info, e, [{
        label: D(4976, null),
        run: () => {
          this._configurationService.updateValue("editor.largeFileOptimizations", !1).then(() => {
            this._notificationService.info(D(4977, null));
          }, n => {
            this._notificationService.error(n);
          });
        }
      }], {
        neverShowAgain: {
          id: "editor.contrib.largeFileOptimizationsWarner"
        }
      });
    }
  }
};
JXi.ID = "editor.contrib.largeFileOptimizationsWarner", JXi = Ae([F(1, $r), F(2, fi)], JXi), nv(JXi.ID, JXi, 1), E(), Lt(), qn(), T0(), pb(), Oa(), Ve(), Fd(), Js(), Ey(), Wyt(), Vp(), Gs(), E();
function PTI(t, e, n = !0) {
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e.slice(0, i),
      s = e[i],
      o = MTI(t, s, r, n);
    if (o) return o;
  }
  return null;
}
function MTI(t, e, n, i) {
  let r = null;
  for (let s = t.tokenColors.length - 1; s >= 0; s--) {
    const o = t.tokenColors[s];
    if (i && !o.settings.foreground) continue;
    let a;
    if (typeof o.scope == "string") a = o.scope.split(/,/).map(l => l.trim());else if (Array.isArray(o.scope)) a = o.scope;else continue;
    for (let l = 0, c = a.length; l < c; l++) {
      const u = a[l],
        d = new DTI(u, o.settings);
      d.matches(e, n) && d.isMoreSpecific(r) && (r = d);
    }
  }
  return r;
}
var DTI = class X_u {
  constructor(e, n) {
    this.rawSelector = e, this.settings = n;
    const i = this.rawSelector.split(/ /);
    this.scope = i[i.length - 1], this.parentScopes = i.slice(0, i.length - 1);
  }
  matches(e, n) {
    return X_u._matches(this.scope, this.parentScopes, e, n);
  }
  static _cmp(e, n) {
    if (e === null && n === null) return 0;
    if (e === null) return -1;
    if (n === null) return 1;
    if (e.scope.length !== n.scope.length) return e.scope.length - n.scope.length;
    const i = e.parentScopes.length,
      r = n.parentScopes.length;
    if (i !== r) return i - r;
    for (let s = 0; s < i; s++) {
      const o = e.parentScopes[s].length,
        a = n.parentScopes[s].length;
      if (o !== a) return o - a;
    }
    return 0;
  }
  isMoreSpecific(e) {
    return X_u._cmp(this, e) > 0;
  }
  static _matchesOne(e, n) {
    const i = e + ".";
    return e === n || n.substring(0, i.length) === i;
  }
  static _matches(e, n, i, r) {
    if (!this._matchesOne(e, i)) return !1;
    let s = n.length - 1,
      o = r.length - 1;
    for (; s >= 0 && o >= 0;) this._matchesOne(n[s], r[o]) && s--, o--;
    return s === -1;
  }
};
h2s(), DF(), fo(), f3i(), ur(), $El(), Yi(), Bf();
var bv = wi,
  dNt = class extends at {
    static get(t) {
      return t.getContribution(dNt.ID);
    }
    constructor(t, e, n, i, r, s, o, a) {
      super(), this._editor = t, this._textMateService = e, this._treeSitterService = n, this._themeService = r, this._languageService = i, this._notificationService = s, this._configurationService = o, this._languageFeaturesService = a, this._widget = null, this._register(this._editor.onDidChangeModel(l => this.stop())), this._register(this._editor.onDidChangeModelLanguage(l => this.stop())), this._register(this._editor.onKeyUp(l => l.keyCode === Xe.Escape && this.stop()));
    }
    dispose() {
      this.stop(), super.dispose();
    }
    launch() {
      this._widget || this._editor.hasModel() && this._editor.getModel().uri.scheme !== Mt.vscodeNotebookCell && (this._widget = new LTI(this._editor, this._textMateService, this._treeSitterService, this._languageService, this._themeService, this._notificationService, this._configurationService, this._languageFeaturesService));
    }
    stop() {
      this._widget && (this._widget.dispose(), this._widget = null);
    }
    toggle() {
      this._widget ? this.stop() : this.launch();
    }
  };
dNt.ID = "editor.contrib.inspectEditorTokens", dNt = Ae([F(1, BOn), F(2, yjn), F(3, Dh), F(4, M$), F(5, $r), F(6, fi), F(7, Dd)], dNt);
var NTI = class extends xu {
  constructor() {
    super({
      id: "editor.action.inspectTMScopes",
      label: xt(4972, "Developer: Inspect Editor Tokens and Scopes"),
      precondition: void 0
    });
  }
  run(t, e) {
    dNt.get(e)?.toggle();
  }
};
function E6b(t) {
  t.length > 40 && (t = t.substr(0, 20) + "\u2026" + t.substr(t.length - 20));
  let e = "";
  for (let n = 0, i = t.length; n < i; n++) {
    const r = t.charCodeAt(n);
    switch (r) {
      case li.Tab:
        e += "\u2192";
        break;
      case li.Space:
        e += "\xB7";
        break;
      default:
        e += String.fromCharCode(r);
    }
  }
  return e;
}
var I6b = class Zfy extends at {
  constructor(e, n, i, r, s, o, a, l) {
    super(), this.allowEditorOverflow = !0, this._isDisposed = !1, this._editor = e, this._languageService = r, this._themeService = s, this._textMateService = n, this._treeSitterService = i, this._notificationService = o, this._configurationService = a, this._languageFeaturesService = l, this._model = this._editor.getModel(), this._domNode = document.createElement("div"), this._domNode.className = "token-inspect-widget", this._currentRequestCancellationTokenSource = new Al(), this._beginCompute(this._editor.getPosition()), this._register(this._editor.onDidChangeCursorPosition(c => this._beginCompute(this._editor.getPosition()))), this._register(s.onDidColorThemeChange(c => this._beginCompute(this._editor.getPosition()))), this._register(a.onDidChangeConfiguration(c => c.affectsConfiguration("editor.semanticHighlighting.enabled") && this._beginCompute(this._editor.getPosition()))), this._editor.addContentWidget(this);
  }
  dispose() {
    this._isDisposed = !0, this._editor.removeContentWidget(this), this._currentRequestCancellationTokenSource.cancel(), super.dispose();
  }
  getId() {
    return Zfy._ID;
  }
  _beginCompute(e) {
    const n = this._textMateService.createTokenizer(this._model.getLanguageId()),
      i = this._computeSemanticTokens(e),
      r = this._treeSitterService.getParseResult(this._model);
    ay(this._domNode), this._domNode.appendChild(document.createTextNode(D(4971, null))), Promise.all([n, i]).then(([s, o]) => {
      this._isDisposed || (this._compute(s, o, r, e), this._domNode.style.maxWidth = `${Math.max(this._editor.getLayoutInfo().width * .66, 500)}px`, this._editor.layoutContentWidget(this));
    }, s => {
      this._notificationService.warn(s), setTimeout(() => {
        dNt.get(this._editor)?.stop();
      });
    });
  }
  _isSemanticColoringEnabled() {
    const e = this._configurationService.getValue(NMi, {
      overrideIdentifier: this._model.getLanguageId(),
      resource: this._model.uri
    })?.enabled;
    return typeof e == "boolean" ? e : this._themeService.getColorTheme().semanticHighlighting;
  }
  _compute(e, n, i, r) {
    const s = e && this._getTokensAtPosition(e, r),
      o = n && this._getSemanticTokenAtPosition(n, r),
      a = i && this._getTreeSitterTokenAtPosition(i, r);
    if (!s && !o && !a) {
      yE(this._domNode, "No grammar or semantic tokens available.");
      return;
    }
    const l = s?.metadata,
      c = o?.metadata,
      u = o && E6b(this._model.getValueInRange(o.range)),
      d = s && E6b(this._model.getLineContent(r.lineNumber).substring(s.token.startIndex, s.token.endIndex)),
      h = u || d || "";
    if (yE(this._domNode, bv("h2.tiw-token", void 0, h, bv("span.tiw-token-length", void 0, `${h.length} ${h.length === 1 ? "char" : "chars"}`))), gr(this._domNode, bv("hr.tiw-metadata-separator", {
      style: "clear:both"
    })), gr(this._domNode, bv("table.tiw-metadata-table", void 0, bv("tbody", void 0, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "language"), bv("td.tiw-metadata-value", void 0, l?.languageId || "")), bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "standard token type"), bv("td.tiw-metadata-value", void 0, this._tokenTypeToString(l?.tokenType || 0))), ...this._formatMetadata(c, l)))), o) {
      gr(this._domNode, bv("hr.tiw-metadata-separator"));
      const p = gr(this._domNode, bv("table.tiw-metadata-table", void 0)),
        f = gr(p, bv("tbody", void 0, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "semantic token type"), bv("td.tiw-metadata-value", void 0, o.type))));
      if (o.modifiers.length && gr(f, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "modifiers"), bv("td.tiw-metadata-value", void 0, o.modifiers.join(" ")))), o.metadata) {
        const g = ["foreground", "bold", "italic", "underline", "strikethrough"],
          _ = {},
          b = new Array();
        for (const y of g) if (o.metadata[y] !== void 0) {
          const S = o.definitions[y],
            k = this._renderTokenStyleDefinition(S, y),
            w = k.map(I => Vc(I) ? I.outerHTML : I).join();
          let T = _[w];
          T || (_[w] = T = [], b.push([k, w])), T.push(y);
        }
        for (const [y, S] of b) gr(f, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, _[S].join(", ")), bv("td.tiw-metadata-value", void 0, ...y)));
      }
    }
    if (s) {
      const p = this._themeService.getColorTheme();
      gr(this._domNode, bv("hr.tiw-metadata-separator"));
      const f = gr(this._domNode, bv("table.tiw-metadata-table")),
        g = gr(f, bv("tbody"));
      d && d !== h && gr(g, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "textmate token"), bv("td.tiw-metadata-value", void 0, `${d} (${d.length})`)));
      const _ = new Array();
      for (let S = s.token.scopes.length - 1; S >= 0; S--) _.push(s.token.scopes[S]), S > 0 && _.push(bv("br"));
      gr(g, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "textmate scopes"), bv("td.tiw-metadata-value.tiw-metadata-scopes", void 0, ..._)));
      const b = PTI(p, s.token.scopes, !1),
        y = o?.metadata?.foreground;
      if (b) {
        if (y !== s.metadata.foreground) {
          let S = bv("code.tiw-theme-selector", void 0, b.rawSelector, bv("br"), JSON.stringify(b.settings, null, "	"));
          y && (S = bv("s", void 0, S)), gr(g, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "foreground"), bv("td.tiw-metadata-value", void 0, S)));
        }
      } else y || gr(g, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "foreground"), bv("td.tiw-metadata-value", void 0, "No theme selector")));
    }
    if (a) {
      const p = a[a.length - 1];
      gr(this._domNode, bv("hr.tiw-metadata-separator"));
      const f = gr(this._domNode, bv("table.tiw-metadata-table")),
        g = gr(f, bv("tbody"));
      gr(g, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, `tree-sitter token ${p.id}`), bv("td.tiw-metadata-value", void 0, `${p.text}`)));
      const _ = new Array();
      let b = a.length - 1,
        y = a[b];
      for (; y.parent || b > 0;) _.push(y.type), y = y.parent ?? a[--b], y && _.push(bv("br"));
      gr(g, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "tree-sitter tree"), bv("td.tiw-metadata-value.tiw-metadata-scopes", void 0, ..._)));
      const k = Tnt.get(this._model.getLanguageId())?.captureAtPosition(r.lineNumber, r.column, this._model);
      k && k.length > 0 && gr(g, bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "foreground"), bv("td.tiw-metadata-value", void 0, k.map(w => w.name).join(" "))));
    }
  }
  _formatMetadata(e, n) {
    const i = new Array();
    function r(c) {
      const u = e?.[c] || n?.[c];
      if (u !== void 0) {
        const d = e?.[c] ? "tiw-metadata-semantic" : "";
        i.push(bv("tr", void 0, bv("td.tiw-metadata-key", void 0, c), bv(`td.tiw-metadata-value.${d}`, void 0, u)));
      }
      return u;
    }
    const s = r("foreground"),
      o = r("background");
    if (s && o) {
      const c = hs.fromHex(o),
        u = hs.fromHex(s);
      c.isOpaque() ? i.push(bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "contrast ratio"), bv("td.tiw-metadata-value", void 0, c.getContrastRatio(u.makeOpaque(c)).toFixed(2)))) : i.push(bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "Contrast ratio cannot be precise for background colors that use transparency"), bv("td.tiw-metadata-value")));
    }
    const a = new Array();
    function l(c) {
      let u;
      e && e[c] ? u = bv("span.tiw-metadata-semantic", void 0, c) : n && n[c] && (u = c), u && (a.length && a.push(" "), a.push(u));
    }
    return l("bold"), l("italic"), l("underline"), l("strikethrough"), a.length && i.push(bv("tr", void 0, bv("td.tiw-metadata-key", void 0, "font style"), bv("td.tiw-metadata-value", void 0, ...a))), i;
  }
  _decodeMetadata(e) {
    const n = this._themeService.getColorTheme().tokenColorMap,
      i = P8.getLanguageId(e),
      r = P8.getTokenType(e),
      s = P8.getFontStyle(e),
      o = P8.getForeground(e),
      a = P8.getBackground(e);
    return {
      languageId: this._languageService.languageIdCodec.decodeLanguageId(i),
      tokenType: r,
      bold: s & 2 ? !0 : void 0,
      italic: s & 1 ? !0 : void 0,
      underline: s & 4 ? !0 : void 0,
      strikethrough: s & 8 ? !0 : void 0,
      foreground: n[o],
      background: n[a]
    };
  }
  _tokenTypeToString(e) {
    switch (e) {
      case 0:
        return "Other";
      case 1:
        return "Comment";
      case 2:
        return "String";
      case 3:
        return "RegEx";
      default:
        return "??";
    }
  }
  _getTokensAtPosition(e, n) {
    const i = n.lineNumber,
      r = this._getStateBeforeLine(e, i),
      s = e.tokenizeLine(this._model.getLineContent(i), r),
      o = e.tokenizeLine2(this._model.getLineContent(i), r);
    let a = 0;
    for (let c = s.tokens.length - 1; c >= 0; c--) {
      const u = s.tokens[c];
      if (n.column - 1 >= u.startIndex) {
        a = c;
        break;
      }
    }
    let l = 0;
    for (let c = o.tokens.length >>> 1; c >= 0; c--) if (n.column - 1 >= o.tokens[c << 1]) {
      l = c;
      break;
    }
    return {
      token: s.tokens[a],
      metadata: this._decodeMetadata(o.tokens[(l << 1) + 1])
    };
  }
  _getStateBeforeLine(e, n) {
    let i = null;
    for (let r = 1; r < n; r++) i = e.tokenizeLine(this._model.getLineContent(r), i).ruleStack;
    return i;
  }
  isSemanticTokens(e) {
    return e && e.data;
  }
  async _computeSemanticTokens(e) {
    if (!this._isSemanticColoringEnabled()) return null;
    const n = this._languageFeaturesService.documentSemanticTokensProvider.ordered(this._model);
    if (n.length) {
      const r = n[0],
        s = await Promise.resolve(r.provideDocumentSemanticTokens(this._model, null, this._currentRequestCancellationTokenSource.token));
      if (this.isSemanticTokens(s)) return {
        tokens: s,
        legend: r.getLegend()
      };
    }
    const i = this._languageFeaturesService.documentRangeSemanticTokensProvider.ordered(this._model);
    if (i.length) {
      const r = i[0],
        s = e.lineNumber,
        o = new zt(s, 1, s, this._model.getLineMaxColumn(s)),
        a = await Promise.resolve(r.provideDocumentRangeSemanticTokens(this._model, o, this._currentRequestCancellationTokenSource.token));
      if (this.isSemanticTokens(a)) return {
        tokens: a,
        legend: r.getLegend()
      };
    }
    return null;
  }
  _getSemanticTokenAtPosition(e, n) {
    const i = e.tokens.data,
      r = this._model.getLanguageId();
    let s = 0,
      o = 0;
    const a = n.lineNumber - 1,
      l = n.column - 1;
    for (let c = 0; c < i.length; c += 5) {
      const u = i[c],
        d = i[c + 1],
        h = i[c + 2],
        p = i[c + 3],
        f = i[c + 4],
        g = s + u,
        _ = u === 0 ? o + d : d;
      if (a === g && _ <= l && l < _ + h) {
        const b = e.legend.tokenTypes[p] || "not in legend (ignored)",
          y = [];
        let S = f;
        for (let M = 0; S > 0 && M < e.legend.tokenModifiers.length; M++) S & 1 && y.push(e.legend.tokenModifiers[M]), S = S >> 1;
        S > 0 && y.push("not in legend (ignored)");
        const k = new zt(g + 1, _ + 1, g + 1, _ + 1 + h),
          w = {},
          T = this._themeService.getColorTheme().tokenColorMap,
          A = this._themeService.getColorTheme().getTokenStyleMetadata(b, y, r, !0, w);
        let P;
        return A && (P = {
          languageId: void 0,
          tokenType: 0,
          bold: A?.bold,
          italic: A?.italic,
          underline: A?.underline,
          strikethrough: A?.strikethrough,
          foreground: T[A?.foreground || 0],
          background: void 0
        }), {
          type: b,
          modifiers: y,
          range: k,
          metadata: P,
          definitions: w
        };
      }
      s = g, o = _;
    }
    return null;
  }
  _walkTreeforPosition(e, n) {
    const i = this._model.getOffsetAt(n);
    e.gotoFirstChild();
    let r = !1,
      s = null;
    do e.currentNode.startIndex <= i && i < e.currentNode.endIndex ? (r = !0, s = e.currentNode) : r = !1; while (r ? e.gotoFirstChild() : e.gotoNextSibling());
    return s;
  }
  _getTreeSitterTokenAtPosition(e, n) {
    let i = e.parseResult;
    if (!i?.tree) return null;
    const r = [];
    do {
      const s = i.tree.walk(),
        o = this._walkTreeforPosition(s, n);
      o ? (r.push(o), i = e.getInjection(o.startIndex, i.languageId)) : i = void 0;
    } while (i?.tree);
    return r.length > 0 ? r : null;
  }
  _renderTokenStyleDefinition(e, n) {
    const i = new Array();
    if (e === void 0) return i;
    const r = this._themeService.getColorTheme();
    if (Array.isArray(e)) {
      const s = {};
      r.resolveScopes(e, s);
      const o = s[n];
      if (o && s.scope) {
        const a = bv("ul.tiw-metadata-values"),
          l = Array.isArray(o.scope) ? o.scope : [String(o.scope)];
        for (const c of l) a.appendChild(bv("li.tiw-metadata-value.tiw-metadata-scopes", void 0, c));
        return i.push(s.scope.join(" "), a, bv("code.tiw-theme-selector", void 0, JSON.stringify(o.settings, null, "	"))), i;
      }
      return i;
    } else if (h3i.is(e)) {
      const s = r.getTokenStylingRuleScope(e);
      return s === "setting" ? (i.push(`User settings: ${e.selector.id} - ${this._renderStyleProperty(e.style, n)}`), i) : (s === "theme" && i.push(`Color theme: ${e.selector.id} - ${this._renderStyleProperty(e.style, n)}`), i);
    } else {
      const s = r.resolveTokenStyleValue(e);
      return i.push(`Default: ${s ? this._renderStyleProperty(s, n) : ""}`), i;
    }
  }
  _renderStyleProperty(e, n) {
    switch (n) {
      case "foreground":
        return e.foreground ? hs.Format.CSS.formatHexA(e.foreground, !0) : "";
      default:
        return e[n] !== void 0 ? String(e[n]) : "";
    }
  }
  getDomNode() {
    return this._domNode;
  }
  getPosition() {
    return {
      position: this._editor.getPosition(),
      preference: [2, 1]
    };
  }
};
I6b._ID = "editor.contrib.inspectEditorTokensWidget";
var LTI = I6b;
nv(dNt.ID, dNt, 4), Il(NTI), E(), Lt(), Gu(), $o(), E(), Ve(), A0(), DCf(), Lt();
var x6b = class Jfy extends Wpl {
  constructor() {
    super({
      canAcceptInBackground: !0
    });
  }
  provideWithoutTextEditor(e) {
    const n = D(1476, null);
    return e.items = [{
      label: n
    }], e.ariaLabel = n, at.None;
  }
  provideWithTextEditor(e, n, i) {
    const r = e.editor,
      s = new Pt();
    s.add(n.onDidAccept(l => {
      const [c] = n.selectedItems;
      if (c) {
        if (!this.isValidLineNumber(r, c.lineNumber)) return;
        this.gotoLocation(e, {
          range: this.toRange(c.lineNumber, c.column),
          keyMods: n.keyMods,
          preserveFocus: l.inBackground
        }), l.inBackground || n.hide();
      }
    }));
    const o = () => {
      const l = this.parsePosition(r, n.value.trim().substr(Jfy.PREFIX.length)),
        c = this.getPickLabel(r, l.lineNumber, l.column);
      if (n.items = [{
        lineNumber: l.lineNumber,
        column: l.column,
        label: c
      }], n.ariaLabel = c, !this.isValidLineNumber(r, l.lineNumber)) {
        this.clearDecorations(r);
        return;
      }
      const u = this.toRange(l.lineNumber, l.column);
      r.revealRangeInCenter(u, 0), this.addDecorations(r, u);
    };
    o(), s.add(n.onDidChangeValue(() => o()));
    const a = hO(r);
    return a && a.getOptions().get(69).renderType === 2 && (a.updateOptions({
      lineNumbers: "on"
    }), s.add(On(() => a.updateOptions({
      lineNumbers: "relative"
    })))), s;
  }
  toRange(e = 1, n = 1) {
    return {
      startLineNumber: e,
      startColumn: n,
      endLineNumber: e,
      endColumn: n
    };
  }
  parsePosition(e, n) {
    const i = n.split(/,|:|#/).map(s => parseInt(s, 10)).filter(s => !isNaN(s)),
      r = this.lineCount(e) + 1;
    return {
      lineNumber: i[0] > 0 ? i[0] : r + i[0],
      column: i[1]
    };
  }
  getPickLabel(e, n, i) {
    if (this.isValidLineNumber(e, n)) return this.isValidColumn(e, n, i) ? D(1477, null, n, i) : D(1478, null, n);
    const r = e.getPosition() || {
        lineNumber: 1,
        column: 1
      },
      s = this.lineCount(e);
    return s > 1 ? D(1479, null, r.lineNumber, r.column, s) : D(1480, null, r.lineNumber, r.column);
  }
  isValidLineNumber(e, n) {
    return !n || typeof n != "number" ? !1 : n > 0 && n <= this.lineCount(e);
  }
  isValidColumn(e, n, i) {
    if (!i || typeof i != "number") return !1;
    const r = this.getModel(e);
    if (!r) return !1;
    const s = {
      lineNumber: n,
      column: i
    };
    return r.validatePosition(s).equals(s);
  }
  lineCount(e) {
    return this.getModel(e)?.getLineCount() ?? 0;
  }
};
x6b.PREFIX = ":";
var A6b = x6b;
To(), qqe(), ur(), ss(), Oa(), Nd();
var bZs = class extends A6b {
  constructor(t, e, n) {
    super(), this.editorService = t, this.editorGroupService = e, this.configurationService = n, this.onDidActiveTextEditorControlChange = this.editorService.onDidActiveEditorChange;
  }
  get configuration() {
    const t = this.configurationService.getValue().workbench?.editor;
    return {
      openEditorPinned: !t?.enablePreviewFromQuickOpen || !t?.enablePreview
    };
  }
  get activeTextEditorControl() {
    return this.editorService.activeTextEditorControl;
  }
  gotoLocation(t, e) {
    if ((e.keyMods.alt || this.configuration.openEditorPinned && e.keyMods.ctrlCmd || e.forceSideBySide) && this.editorService.activeEditor) {
      t.restoreViewState?.();
      const n = {
        selection: e.range,
        pinned: e.keyMods.ctrlCmd || this.configuration.openEditorPinned,
        preserveFocus: e.preserveFocus
      };
      this.editorGroupService.sideGroup.openEditor(this.editorService.activeEditor, n);
    } else super.gotoLocation(t, e);
  }
};
bZs = Ae([F(0, mr), F(1, wa), F(2, fi)], bZs);
var R6b = class egy extends ln {
  constructor() {
    super({
      id: egy.ID,
      title: xt(4985, "Go to Line/Column..."),
      f1: !0,
      keybinding: {
        weight: 200,
        when: null,
        primary: dt.CtrlCmd | Xe.KeyG,
        mac: {
          primary: dt.WinCtrl | Xe.KeyG
        }
      }
    });
  }
  async run(e) {
    e.get(Pl).quickAccess.show(bZs.PREFIX);
  }
};
R6b.ID = "workbench.action.gotoLine";
var P6b = R6b;
Ht(P6b), Ui.as(r4e.Quickaccess).registerQuickAccessProvider({
  ctor: bZs,
  prefix: A6b.PREFIX,
  placeholder: D(4983, null),
  helpEntries: [{
    description: D(4984, null),
    commandId: P6b.ID
  }]
}), jCf(), E(), fo(), zve(), Ve(), Da(), A0(), lf(), $j(), qc(), Js(), Bf(), rqt(), tCe(), Lt(), ur(), Gs(), nu(), kt(), sb(), To(), sa(), $o(), bd(), y_(), E(), ho(), fo(), Fd(), Js(), hf(), Jw(), PW(), Pm(), rqt(), Lt(), Vi(), kt(), sb(), nQt(), Il(class extends xu {
  constructor() {
    super({
      id: "editor.action.formatChanges",
      label: xt(7375, "Format Modified Lines"),
      precondition: ft.and(ui.writable, ui.hasDocumentSelectionFormattingProvider)
    });
  }
  async run(e, n) {
    const i = e.get(_n);
    if (!n.hasModel()) return;
    const r = await i.invokeFunction(M6b, n.getModel());
    if (TC(r)) return i.invokeFunction(BXr, n, r, 1, dRe.None, Qs.None, !0);
  }
});
async function M6b(t, e) {
  const n = t.get(ODn),
    i = t.get(CD),
    r = t.get(zh),
    s = await kyI(n, e.uri, e.getLanguageId(), cHe(e));
  if (!s) return null;
  const o = [],
    a = await r.createModelReference(s);
  try {
    if (!i.canComputeDirtyDiff(s, e.uri)) return;
    const l = await i.computeDirtyDiff(s, e.uri, !1);
    if (!TC(l)) return;
    for (const c of l) o.push(e.validateRange(new zt(c.modifiedStartLineNumber, 1, c.modifiedEndLineNumber || c.modifiedStartLineNumber, Number.MAX_SAFE_INTEGER)));
  } finally {
    a.dispose();
  }
  return o;
}
bi(), rp(), If();
var AJc = class {
  constructor(t, e) {
    this.configurationService = t, this.codeEditorService = e;
  }
  async participate(t, e) {
    if (!t.textEditorModel) return;
    const n = this.configurationService.getValue("files.trimTrailingWhitespace", {
        overrideIdentifier: t.textEditorModel.getLanguageId(),
        resource: t.resource
      }),
      i = this.configurationService.getValue("files.trimTrailingWhitespaceInRegexAndStrings", {
        overrideIdentifier: t.textEditorModel.getLanguageId(),
        resource: t.resource
      });
    n && this.doTrimTrailingWhitespace(t.textEditorModel, e.reason === 2, i);
  }
  doTrimTrailingWhitespace(t, e, n) {
    let i = [],
      r = [];
    const s = yZs(t, this.codeEditorService);
    if (s && (i = s.getSelections(), e)) {
      r = i.map(l => l.getPosition());
      const a = $x.get(s)?.getSessionEnclosingRange();
      if (a) for (let l = a.startLineNumber; l <= a.endLineNumber; l++) r.push(new rr(l, t.getLineMaxColumn(l)));
    }
    const o = Ehb(t, r, n);
    o.length && t.pushEditOperations(i, o, a => i);
  }
};
AJc = Ae([F(0, fi), F(1, Xu)], AJc);
function yZs(t, e) {
  let n = null;
  if (t.isAttachedToEditor()) {
    for (const i of e.listCodeEditors()) if (i.hasModel() && i.getModel() === t) {
      if (i.hasTextFocus()) return i;
      n = i;
    }
  }
  return n;
}
var RJc = class {
  constructor(t, e) {
    this.configurationService = t, this.codeEditorService = e;
  }
  async participate(t, e) {
    t.textEditorModel && this.configurationService.getValue("files.insertFinalNewline", {
      overrideIdentifier: t.textEditorModel.getLanguageId(),
      resource: t.resource
    }) && this.doInsertFinalNewLine(t.textEditorModel);
  }
  doInsertFinalNewLine(t) {
    const e = t.getLineCount(),
      n = t.getLineContent(e),
      i = cAe(n) === -1;
    if (!e || i) return;
    const r = [Ak.insert(new rr(e, t.getLineMaxColumn(e)), t.getEOL())],
      s = yZs(t, this.codeEditorService);
    s ? s.executeEdits("insertFinalNewLine", r, s.getSelections()) : t.pushEditOperations([], r, () => null);
  }
};
RJc = Ae([F(0, fi), F(1, Xu)], RJc);
var PJc = class {
  constructor(t, e) {
    this.configurationService = t, this.codeEditorService = e;
  }
  async participate(t, e) {
    t.textEditorModel && this.configurationService.getValue("files.trimFinalNewlines", {
      overrideIdentifier: t.textEditorModel.getLanguageId(),
      resource: t.resource
    }) && this.doTrimFinalNewLines(t.textEditorModel, e.reason === 2);
  }
  findLastNonEmptyLine(t) {
    for (let e = t.getLineCount(); e >= 1; e--) if (t.getLineLength(e) > 0) return e;
    return 0;
  }
  doTrimFinalNewLines(t, e) {
    const n = t.getLineCount();
    if (n === 1) return;
    let i = [],
      r = 0;
    const s = yZs(t, this.codeEditorService);
    if (s && (i = s.getSelections(), e)) for (let c = 0, u = i.length; c < u; c++) {
      const d = i[c].positionLineNumber;
      d > r && (r = d);
    }
    const o = this.findLastNonEmptyLine(t),
      a = Math.max(o + 1, r + 1),
      l = t.validateRange(new zt(a, 1, n, t.getLineMaxColumn(n)));
    l.isEmpty() || (t.pushEditOperations(i, [Ak.delete(l)], c => i), s?.setSelections(i));
  }
};
PJc = Ae([F(0, fi), F(1, Xu)], PJc);
var MJc = class {
  constructor(t, e, n) {
    this.configurationService = t, this.codeEditorService = e, this.instantiationService = n;
  }
  async participate(t, e, n, i) {
    if (!t.textEditorModel || e.reason === 2) return;
    const r = t.textEditorModel,
      s = {
        overrideIdentifier: r.getLanguageId(),
        resource: r.uri
      },
      o = new dRe(u => {
        n.report({
          message: D(4992, null, u.displayName || u.extensionId && u.extensionId.value || "???", "command:workbench.action.openSettings?%5B%22editor.formatOnSave%22%5D")
        });
      });
    if (!this.configurationService.getValue("editor.formatOnSave", s)) return;
    const l = yZs(r, this.codeEditorService) || r,
      c = this.configurationService.getValue("editor.formatOnSaveMode", s);
    if (c === "file") await this.instantiationService.invokeFunction(mUa, l, 2, o, i);else {
      const u = await this.instantiationService.invokeFunction(M6b, Z1(l) ? l.getModel() : l);
      u === null && c === "modificationsIfAvailable" ? await this.instantiationService.invokeFunction(mUa, l, 2, o, i) : u && (await this.instantiationService.invokeFunction(BXr, l, u, 2, o, i, !1));
    }
  }
};
MJc = Ae([F(0, fi), F(1, Xu), F(2, _n)], MJc);