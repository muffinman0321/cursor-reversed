Zc(new n9c({
  id: "acceptRenameInput",
  precondition: q8n,
  handler: t => t.acceptRenameInput(!1),
  kbOpts: {
    weight: 199,
    kbExpr: ft.and(ui.focus, ft.not("isComposing")),
    primary: Xe.Enter
  }
})), Zc(new n9c({
  id: "acceptRenameInputWithPreview",
  precondition: ft.and(q8n, ft.has("config.editor.rename.enablePreview")),
  handler: t => t.acceptRenameInput(!0),
  kbOpts: {
    weight: 199,
    kbExpr: ft.and(ui.focus, ft.not("isComposing")),
    primary: dt.CtrlCmd + Xe.Enter
  }
})), Zc(new n9c({
  id: "cancelRenameInput",
  precondition: q8n,
  handler: t => t.cancelRenameInput(),
  kbOpts: {
    weight: 199,
    kbExpr: ui.focus,
    primary: Xe.Escape,
    secondary: [dt.Shift | Xe.Escape]
  }
})), Ht(class extends ln {
  constructor() {
    super({
      id: "focusNextRenameSuggestion",
      title: {
        ...xt(1523, "Focus Next Rename Suggestion")
      },
      precondition: q8n,
      keybinding: [{
        primary: Xe.DownArrow,
        weight: 199
      }]
    });
  }
  run(e) {
    const n = e.get(Xu).getFocusedCodeEditor();
    if (!n) return;
    const i = XXe.get(n);
    i && i.focusNextRenameSuggestion();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "focusPreviousRenameSuggestion",
      title: {
        ...xt(1524, "Focus Previous Rename Suggestion")
      },
      precondition: q8n,
      keybinding: [{
        primary: Xe.UpArrow,
        weight: 199
      }]
    });
  }
  run(e) {
    const n = e.get(Xu).getFocusedCodeEditor();
    if (!n) return;
    const i = XXe.get(n);
    i && i.focusPreviousRenameSuggestion();
  }
}), ihe("_executeDocumentRenameProvider", function (t, e, n, ...i) {
  const [r] = i;
  Gv(typeof r == "string");
  const {
    renameProvider: s
  } = t.get(Dd);
  return YvE(s, e, n, r);
}), ihe("_executePrepareRename", async function (t, e, n) {
  const {
      renameProvider: i
    } = t.get(Dd),
    s = await new t9c(e, n, i).resolveRenameLocation(Qs.None);
  if (s?.rejectReason) throw new Error(s.rejectReason);
  return s;
}), Ui.as(_p.Configuration).registerConfiguration({
  id: "editor",
  properties: {
    "editor.rename.enablePreview": {
      scope: 6,
      description: D(1521, null),
      default: !0,
      type: "boolean"
    }
  }
}), E(), Ve(), bi(), Ep(), ur(), Xn(), fo(), jl(), BEl(), iQf(), MHe(), GN(), Bf(), jEl(), hu(), $El();
var i9c = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._watchers = new od(), this._providerChangeListeners = this._register(new Pt());
    const o = s.documentSemanticTokensProvider,
      a = d => {
        this._watchers.get(d.uri)?.dispose(), this._watchers.set(d.uri, new m8e(d, t, n, r, s));
      },
      l = (d, h) => {
        h.dispose(), this._watchers.delete(d.uri);
      },
      c = () => {
        for (const d of e.getModels()) {
          const h = this._watchers.get(d.uri);
          v_s(d, n, i) ? h || a(d) : h && l(d, h);
        }
      },
      u = () => {
        this._providerChangeListeners.clear();
        for (const d of o.allNoModel()) typeof d.onDidChange == "function" && this._providerChangeListeners.add(d.onDidChange(() => {
          for (const h of this._watchers.values()) h.handleProviderDidChange(d);
        }));
      };
    e.getModels().forEach(d => {
      v_s(d, n, i) && a(d);
    }), this._register(e.onModelAdded(d => {
      v_s(d, n, i) && a(d);
    })), this._register(e.onModelRemoved(d => {
      const h = this._watchers.get(d.uri);
      h && l(d, h);
    })), this._register(i.onDidChangeConfiguration(d => {
      d.affectsConfiguration(NMi) && c();
    })), this._register(n.onDidColorThemeChange(c)), u(), this._register(o.onDidChange(() => {
      u();
      for (const d of this._watchers.values()) d.handleRegistryChange();
    }));
  }
  dispose() {
    Bc(this._watchers.values()), this._watchers.clear(), super.dispose();
  }
};
i9c = Ae([F(0, DMi), F(1, ld), F(2, Ul), F(3, fi), F(4, E0e), F(5, Dd)], i9c);
var m8e = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._semanticTokensStylingService = e, this._relevantProviders = new Set(), this._isDisposed = !1, this._model = t, this._provider = r.documentSemanticTokensProvider, this._debounceInformation = i.for(this._provider, "DocumentSemanticTokens", {
      min: m8e.REQUEST_MIN_DELAY,
      max: m8e.REQUEST_MAX_DELAY
    }), this._fetchDocumentSemanticTokens = this._register(new Wu(() => this._fetchDocumentSemanticTokensNow(), m8e.REQUEST_MIN_DELAY)), this._currentDocumentResponse = null, this._currentDocumentRequestCancellationTokenSource = null, this._providersChangedDuringRequest = !1, this._updateRelevantProviders(), this._register(this._model.onDidChangeContent(() => {
      this._fetchDocumentSemanticTokens.isScheduled() || this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
    })), this._register(this._model.onDidChangeAttached(() => {
      this._fetchDocumentSemanticTokens.isScheduled() || this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
    })), this._register(this._model.onDidChangeLanguage(() => {
      this._currentDocumentResponse && (this._currentDocumentResponse.dispose(), this._currentDocumentResponse = null), this._currentDocumentRequestCancellationTokenSource && (this._currentDocumentRequestCancellationTokenSource.cancel(), this._currentDocumentRequestCancellationTokenSource = null), this._setDocumentSemanticTokens(null, null, null, []), this._updateRelevantProviders(), this._fetchDocumentSemanticTokens.schedule(0);
    })), this._register(n.onDidColorThemeChange(s => {
      this._setDocumentSemanticTokens(null, null, null, []), this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
    })), this._fetchDocumentSemanticTokens.schedule(0);
  }
  handleRegistryChange() {
    this._updateRelevantProviders(), this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
  }
  handleProviderDidChange(t) {
    if (this._relevantProviders.has(t)) {
      if (this._currentDocumentRequestCancellationTokenSource) {
        this._providersChangedDuringRequest = !0;
        return;
      }
      this._fetchDocumentSemanticTokens.schedule(0);
    }
  }
  _updateRelevantProviders() {
    this._relevantProviders = new Set(this._provider.all(this._model));
  }
  dispose() {
    this._currentDocumentResponse && (this._currentDocumentResponse.dispose(), this._currentDocumentResponse = null), this._currentDocumentRequestCancellationTokenSource && (this._currentDocumentRequestCancellationTokenSource.cancel(), this._currentDocumentRequestCancellationTokenSource = null), this._setDocumentSemanticTokens(null, null, null, []), this._isDisposed = !0, super.dispose();
  }
  _fetchDocumentSemanticTokensNow() {
    if (this._currentDocumentRequestCancellationTokenSource) return;
    if (!ZXf(this._provider, this._model)) {
      this._currentDocumentResponse && this._model.tokenization.setSemanticTokens(null, !1);
      return;
    }
    if (!this._model.isAttachedToEditor()) return;
    const t = new Al(),
      e = this._currentDocumentResponse ? this._currentDocumentResponse.provider : null,
      n = this._currentDocumentResponse && this._currentDocumentResponse.resultId || null,
      i = JXf(this._provider, this._model, e, n, t.token);
    this._currentDocumentRequestCancellationTokenSource = t, this._providersChangedDuringRequest = !1;
    const r = [],
      s = this._model.onDidChangeContent(a => {
        r.push(a);
      }),
      o = new eT(!1);
    i.then(a => {
      if (this._debounceInformation.update(this._model, o.elapsed()), this._currentDocumentRequestCancellationTokenSource = null, s.dispose(), !a) this._setDocumentSemanticTokens(null, null, null, r);else {
        const {
            provider: l,
            tokens: c
          } = a,
          u = this._semanticTokensStylingService.getStyling(l);
        this._setDocumentSemanticTokens(l, c || null, u, r);
      }
    }, a => {
      a && (Ra(a) || typeof a.message == "string" && a.message.indexOf("busy") !== -1) || Sr(a), this._currentDocumentRequestCancellationTokenSource = null, s.dispose(), (r.length > 0 || this._providersChangedDuringRequest) && (this._fetchDocumentSemanticTokens.isScheduled() || this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model)));
    });
  }
  static _copy(t, e, n, i, r) {
    r = Math.min(r, n.length - i, t.length - e);
    for (let s = 0; s < r; s++) n[i + s] = t[e + s];
  }
  _setDocumentSemanticTokens(t, e, n, i) {
    const r = this._currentDocumentResponse,
      s = () => {
        (i.length > 0 || this._providersChangedDuringRequest) && !this._fetchDocumentSemanticTokens.isScheduled() && this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
      };
    if (this._currentDocumentResponse && (this._currentDocumentResponse.dispose(), this._currentDocumentResponse = null), this._isDisposed) {
      t && e && t.releaseDocumentSemanticTokens(e.resultId);
      return;
    }
    if (!t || !n) {
      this._model.tokenization.setSemanticTokens(null, !1);
      return;
    }
    if (!e) {
      this._model.tokenization.setSemanticTokens(null, !0), s();
      return;
    }
    if (QXf(e)) {
      if (!r) {
        this._model.tokenization.setSemanticTokens(null, !0);
        return;
      }
      if (e.edits.length === 0) e = {
        resultId: e.resultId,
        data: r.data
      };else {
        let o = 0;
        for (const d of e.edits) o += (d.data ? d.data.length : 0) - d.deleteCount;
        const a = r.data,
          l = new Uint32Array(a.length + o);
        let c = a.length,
          u = l.length;
        for (let d = e.edits.length - 1; d >= 0; d--) {
          const h = e.edits[d];
          if (h.start > a.length) {
            n.warnInvalidEditStart(r.resultId, e.resultId, d, h.start, a.length), this._model.tokenization.setSemanticTokens(null, !0);
            return;
          }
          const p = c - (h.start + h.deleteCount);
          p > 0 && (m8e._copy(a, c - p, l, u - p, p), u -= p), h.data && (m8e._copy(h.data, 0, l, u - h.data.length, h.data.length), u -= h.data.length), c = h.start;
        }
        c > 0 && m8e._copy(a, 0, l, 0, c), e = {
          resultId: e.resultId,
          data: l
        };
      }
    }
    if (g_s(e)) {
      this._currentDocumentResponse = new QvE(t, e.resultId, e.data);
      const o = GXf(e, n, this._model.getLanguageId());
      if (i.length > 0) for (const a of i) for (const l of o) for (const c of a.changes) l.applyEdit(c.range, c.text);
      this._model.tokenization.setSemanticTokens(o, !0);
    } else this._model.tokenization.setSemanticTokens(null, !0);
    s();
  }
};
m8e.REQUEST_MIN_DELAY = 300, m8e.REQUEST_MAX_DELAY = 2e3, m8e = Ae([F(1, DMi), F(2, Ul), F(3, E0e), F(4, Dd)], m8e);
var QvE = class {
  constructor(t, e, n) {
    this.provider = t, this.resultId = e, this.data = n;
  }
  dispose() {
    this.provider.releaseDocumentSemanticTokens(this.resultId);
  }
};
mqi(i9c), rQf(), E(), ho(), fo(), bi(), Oa(), Ve(), Fd(), qc(), Js(), wy(), hf(), kJp(), E(), T0(), Da(), Js();
var ZvE = class {
  constructor(t = !0) {
    this.selectSubwords = t;
  }
  provideSelectionRanges(t, e) {
    const n = [];
    for (const i of e) {
      const r = [];
      n.push(r), this.selectSubwords && this._addInWordRanges(r, t, i), this._addWordRanges(r, t, i), this._addWhitespaceLine(r, t, i), r.push({
        range: t.getFullModelRange()
      });
    }
    return n;
  }
  _addInWordRanges(t, e, n) {
    const i = e.getWordAtPosition(n);
    if (!i) return;
    const {
        word: r,
        startColumn: s
      } = i,
      o = n.column - s;
    let a = o,
      l = o,
      c = 0;
    for (; a >= 0; a--) {
      const u = r.charCodeAt(a);
      if (a !== o && (u === li.Underline || u === li.Dash)) break;
      if (Y_t(u) && dAe(c)) break;
      c = u;
    }
    for (a += 1; l < r.length; l++) {
      const u = r.charCodeAt(l);
      if (dAe(u) && Y_t(c)) break;
      if (u === li.Underline || u === li.Dash) break;
      c = u;
    }
    a < l && t.push({
      range: new zt(n.lineNumber, s + a, n.lineNumber, s + l)
    });
  }
  _addWordRanges(t, e, n) {
    const i = e.getWordAtPosition(n);
    i && t.push({
      range: new zt(n.lineNumber, i.startColumn, n.lineNumber, i.endColumn)
    });
  }
  _addWhitespaceLine(t, e, n) {
    e.getLineLength(n.lineNumber) > 0 && e.getLineFirstNonWhitespaceColumn(n.lineNumber) === 0 && e.getLineLastNonWhitespaceColumn(n.lineNumber) === 0 && t.push({
      range: new zt(n.lineNumber, 1, n.lineNumber, e.getLineMaxColumn(n.lineNumber))
    });
  }
};
Lt(), ss(), ds(), Bf(), Pm(), Eo(), Sn();
var JvE = class Ypy {
    constructor(e, n) {
      this.index = e, this.ranges = n;
    }
    mov(e) {
      const n = this.index + (e ? 1 : -1);
      if (n < 0 || n >= this.ranges.length) return this;
      const i = new Ypy(n, this.ranges);
      return i.ranges[n].equalsRange(this.ranges[this.index]) ? i.mov(e) : i;
    }
  },
  Frn = class extends at {
    constructor(t, e) {
      super(), this._editor = t, this._languageFeaturesService = e, this._selectionListener = this._register(new ei()), this._ignoreSelection = !1;
    }
    static get(t) {
      return t.getContribution(Frn.ID);
    }
    async run(t) {
      if (!this._editor.hasModel()) return;
      const e = this._editor.getSelections(),
        n = this._editor.getModel();
      if (this._state || (await opb(this._languageFeaturesService.selectionRangeProvider, n, e.map(r => r.getPosition()), this._editor.getOption(118), Qs.None).then(r => {
        if (!(!TC(r) || r.length !== e.length) && !(!this._editor.hasModel() || !dm(this._editor.getSelections(), e, (s, o) => s.equalsSelection(o)))) {
          for (let s = 0; s < r.length; s++) r[s] = r[s].filter(o => o.containsPosition(e[s].getStartPosition()) && o.containsPosition(e[s].getEndPosition())), r[s].unshift(e[s]);
          this._state = r.map(s => new JvE(0, s)), this._selectionListener.value = this._editor.onDidChangeCursorPosition(() => {
            this._ignoreSelection || (this._selectionListener.clear(), this._state = void 0);
          });
        }
      })), !this._state) return;
      this._state = this._state.map(r => r.mov(t));
      const i = this._state.map(r => _u.fromPositions(r.ranges[r.index].getStartPosition(), r.ranges[r.index].getEndPosition()));
      this._ignoreSelection = !0;
      try {
        this._editor.setSelections(i);
      } finally {
        this._ignoreSelection = !1;
      }
    }
  };
Frn.ID = "editor.contrib.smartSelectController", Frn = Ae([F(1, Dd)], Frn);
var spb = class extends xu {
    constructor(t, e) {
      super(e), this._forward = t;
    }
    async run(t, e) {
      const n = Frn.get(e);
      n && (await n.run(this._forward));
    }
  },
  e_E = class extends spb {
    constructor() {
      super(!0, {
        id: "editor.action.smartSelect.expand",
        label: xt(1534, "Expand Selection"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Shift | dt.Alt | Xe.RightArrow,
          mac: {
            primary: dt.CtrlCmd | dt.WinCtrl | dt.Shift | Xe.RightArrow,
            secondary: [dt.WinCtrl | dt.Shift | Xe.RightArrow]
          },
          weight: 100
        },
        menuOpts: {
          menuId: Nt.MenubarSelectionMenu,
          group: "1_basic",
          title: D(1532, null),
          order: 2
        }
      });
    }
  };
us.registerCommandAlias("editor.action.smartSelect.grow", "editor.action.smartSelect.expand");
var t_E = class extends spb {
  constructor() {
    super(!1, {
      id: "editor.action.smartSelect.shrink",
      label: xt(1535, "Shrink Selection"),
      precondition: void 0,
      kbOpts: {
        kbExpr: ui.editorTextFocus,
        primary: dt.Shift | dt.Alt | Xe.LeftArrow,
        mac: {
          primary: dt.CtrlCmd | dt.WinCtrl | dt.Shift | Xe.LeftArrow,
          secondary: [dt.WinCtrl | dt.Shift | Xe.LeftArrow]
        },
        weight: 100
      },
      menuOpts: {
        menuId: Nt.MenubarSelectionMenu,
        group: "1_basic",
        title: D(1533, null),
        order: 3
      }
    });
  }
};
nv(Frn.ID, Frn, 4), Il(e_E), Il(t_E);
async function opb(t, e, n, i, r) {
  const s = t.all(e).concat(new ZvE(i.selectSubwords));
  s.length === 1 && s.unshift(new UUa());
  const o = [],
    a = [];
  for (const l of s) o.push(Promise.resolve(l.provideSelectionRanges(e, n, r)).then(c => {
    if (TC(c) && c.length === n.length) for (let u = 0; u < n.length; u++) {
      a[u] || (a[u] = []);
      for (const d of c[u]) zt.isIRange(d.range) && zt.containsPosition(d.range, n[u]) && a[u].push(zt.lift(d.range));
    }
  }, aP));
  return await Promise.all(o), a.map(l => {
    if (l.length === 0) return [];
    l.sort((h, p) => rr.isBefore(h.getStartPosition(), p.getStartPosition()) ? 1 : rr.isBefore(p.getStartPosition(), h.getStartPosition()) || rr.isBefore(h.getEndPosition(), p.getEndPosition()) ? -1 : rr.isBefore(p.getEndPosition(), h.getEndPosition()) ? 1 : 0);
    const c = [];
    let u;
    for (const h of l) (!u || zt.containsRange(h, u) && !zt.equalsRange(h, u)) && (c.push(h), u = h);
    if (!i.selectLeadingAndTrailingWhitespace) return c;
    const d = [c[0]];
    for (let h = 1; h < c.length; h++) {
      const p = c[h - 1],
        f = c[h];
      if (f.startLineNumber !== p.startLineNumber || f.endLineNumber !== p.endLineNumber) {
        const g = new zt(p.startLineNumber, e.getLineFirstNonWhitespaceColumn(p.startLineNumber), p.endLineNumber, e.getLineLastNonWhitespaceColumn(p.endLineNumber));
        g.containsRange(p) && !g.equalsRange(p) && f.containsRange(g) && !f.equalsRange(g) && d.push(g);
        const _ = new zt(p.startLineNumber, 1, p.endLineNumber, e.getLineMaxColumn(p.endLineNumber));
        _.containsRange(p) && !_.equalsRange(g) && f.containsRange(_) && !f.equalsRange(_) && d.push(_);
      }
      d.push(f);
    }
    return d;
  });
}
us.registerCommand("_executeSelectionRangeProvider", async function (t, ...e) {
  const [n, i] = e;
  Gv(st.isUri(n));
  const r = t.get(Dd).selectionRangeProvider,
    s = await t.get(zh).createModelReference(n);
  try {
    return opb(r, s.object.textEditorModel, i, {
      selectLeadingAndTrailingWhitespace: !0,
      selectSubwords: !0
    }, Qs.None);
  } finally {
    s.dispose();
  }
}), tCe(), E(), Fd(), E(), Oa(), Fd(), Lt(), Wm(), ss(), ur(), Vi(), hf();
var n_E = class extends fP {
    constructor() {
      super({
        id: "editor.action.toggleStickyScroll",
        title: {
          ...xt(1582, "Toggle Editor Sticky Scroll"),
          mnemonicTitle: D(1578, null)
        },
        metadata: {
          description: xt(1583, "Toggle/enable the editor sticky scroll which shows the nested scopes at the top of the viewport")
        },
        category: Zi.View,
        toggled: {
          condition: ft.equals("config.editor.stickyScroll.enabled", !0),
          title: D(1579, null),
          mnemonicTitle: D(1580, null)
        },
        menu: [{
          id: Nt.CommandPalette
        }, {
          id: Nt.MenubarAppearanceMenu,
          group: "4_editor",
          order: 3
        }, {
          id: Nt.StickyScrollContext
        }]
      });
    }
    async runEditorCommand(t, e) {
      const n = t.get(fi),
        i = !n.getValue("editor.stickyScroll.enabled"),
        r = x1e.get(e)?.isFocused();
      n.updateValue("editor.stickyScroll.enabled", i), r && e.focus();
    }
  },
  tzs = 100,
  i_E = class extends fP {
    constructor() {
      super({
        id: "editor.action.focusStickyScroll",
        title: {
          ...xt(1584, "Focus Editor Sticky Scroll"),
          mnemonicTitle: D(1581, null)
        },
        precondition: ft.and(ft.has("config.editor.stickyScroll.enabled"), ui.stickyScrollVisible),
        menu: [{
          id: Nt.CommandPalette
        }]
      });
    }
    runEditorCommand(t, e) {
      x1e.get(e)?.focus();
    }
  },
  r_E = class extends fP {
    constructor() {
      super({
        id: "editor.action.selectNextStickyScrollLine",
        title: xt(1585, "Select the next editor sticky scroll line"),
        precondition: ui.stickyScrollFocused.isEqualTo(!0),
        keybinding: {
          weight: tzs,
          primary: Xe.DownArrow
        }
      });
    }
    runEditorCommand(t, e) {
      x1e.get(e)?.focusNext();
    }
  },
  s_E = class extends fP {
    constructor() {
      super({
        id: "editor.action.selectPreviousStickyScrollLine",
        title: xt(1586, "Select the previous sticky scroll line"),
        precondition: ui.stickyScrollFocused.isEqualTo(!0),
        keybinding: {
          weight: tzs,
          primary: Xe.UpArrow
        }
      });
    }
    runEditorCommand(t, e) {
      x1e.get(e)?.focusPrevious();
    }
  },
  o_E = class extends fP {
    constructor() {
      super({
        id: "editor.action.goToFocusedStickyScrollLine",
        title: xt(1587, "Go to the focused sticky scroll line"),
        precondition: ui.stickyScrollFocused.isEqualTo(!0),
        keybinding: {
          weight: tzs,
          primary: Xe.Enter
        }
      });
    }
    runEditorCommand(t, e) {
      x1e.get(e)?.goToFocused();
    }
  },
  a_E = class extends fP {
    constructor() {
      super({
        id: "editor.action.selectEditor",
        title: xt(1588, "Select Editor"),
        precondition: ui.stickyScrollFocused.isEqualTo(!0),
        keybinding: {
          weight: tzs,
          primary: Xe.Escape
        }
      });
    }
    runEditorCommand(t, e) {
      x1e.get(e)?.selectEditor();
    }
  };
ss(), nv(x1e.ID, x1e, 1), Ht(n_E), Ht(i_E), Ht(s_E), Ht(r_E), Ht(o_E), Ht(a_E), cqt(), E(), fo(), hF(), PT(), Ve(), lf(), Js(), Bf(), CJp(), vot(), yJp(), TJp(), wJp(), M_(), g_(), i9t();
var l_E = class {
    constructor(t, e, n, i, r, s, o) {
      this.range = t, this.insertText = e, this.filterText = n, this.additionalTextEdits = i, this.command = r, this.action = s, this.completion = o;
    }
  },
  r9c = class extends $br {
    constructor(t, e, n, i, r, s) {
      super(r.disposable), this.model = t, this.line = e, this.word = n, this.completionModel = i, this._suggestMemoryService = s;
    }
    canBeReused(t, e, n) {
      return this.model === t && this.line === e && this.word.word.length > 0 && this.word.startColumn === n.startColumn && this.word.endColumn < n.endColumn && this.completionModel.getIncompleteProvider().size === 0;
    }
    get items() {
      const t = [],
        {
          items: e
        } = this.completionModel,
        n = this._suggestMemoryService.select(this.model, {
          lineNumber: this.line,
          column: this.word.endColumn + this.completionModel.lineContext.characterCountDelta
        }, e),
        i = ip.slice(e, n),
        r = ip.slice(e, 0, n);
      let s = 5;
      for (const o of ip.concat(i, r)) {
        if (o.score === ene.Default) continue;
        const a = new zt(o.editStart.lineNumber, o.editStart.column, o.editInsertEnd.lineNumber, o.editInsertEnd.column + this.completionModel.lineContext.characterCountDelta),
          l = o.completion.insertTextRules && o.completion.insertTextRules & 4 ? {
            snippet: o.completion.insertText
          } : o.completion.insertText;
        t.push(new l_E(a, l, o.filterTextLow ?? o.labelLow, o.completion.additionalTextEdits, o.completion.command, o.completion.action, o)), s-- >= 0 && o.resolve(Qs.None);
      }
      return t;
    }
  };
r9c = Ae([F(5, x0i)], r9c);
var s9c = class extends at {
  constructor(t, e, n, i) {
    super(), this._languageFeatureService = t, this._clipboardService = e, this._suggestMemoryService = n, this._editorService = i, this._store.add(t.inlineCompletionsProvider.register("*", this));
  }
  async provideInlineCompletions(t, e, n, i) {
    if (n.selectedSuggestionInfo) return;
    let r;
    for (const h of this._editorService.listCodeEditors()) if (h.getModel() === t) {
      r = h;
      break;
    }
    if (!r) return;
    const s = r.getOption(94);
    if (sqt.isAllOff(s)) return;
    t.tokenization.tokenizeIfCheap(e.lineNumber);
    const o = t.tokenization.getLineTokens(e.lineNumber),
      a = o.getStandardTokenType(o.findTokenIndexAtOffset(Math.max(e.column - 1 - 1, 0)));
    if (sqt.valueFor(s, a) !== "inline") return;
    let l = t.getWordAtPosition(e),
      c;
    if (l?.word || (c = this._getTriggerCharacterInfo(t, e)), !l?.word && !c || (l || (l = t.getWordUntilPosition(e)), l.endColumn !== e.column)) return;
    let u;
    const d = t.getValueInRange(new zt(e.lineNumber, 1, e.lineNumber, e.column));
    if (!c && this._lastResult?.canBeReused(t, e.lineNumber, l)) {
      const h = new $Ua(d, e.column - this._lastResult.word.endColumn);
      this._lastResult.completionModel.lineContext = h, this._lastResult.acquire(), u = this._lastResult;
    } else {
      const h = await fAe(fA("suggest.provideSuggestionItems"), async () => await gUa(this._languageFeatureService.completionProvider, t, e, new jXr(void 0, LEn.createSuggestFilter(r).itemKind, c?.providers), c && {
        triggerKind: 1,
        triggerCharacter: c.ch
      }, i));
      let p;
      h.needsClipboard && (p = await this._clipboardService.readText());
      const f = new HUa(h.items, e.column, new $Ua(d, 0), jUa.None, r.getOption(123), r.getOption(117), {
        boostFullMatch: !1,
        firstMatchCanBeWeak: !1
      }, p);
      u = new r9c(t, e.lineNumber, l, f, h, this._suggestMemoryService);
    }
    return this._lastResult = u, u;
  }
  handleItemDidShow(t, e) {
    e.completion.resolve(Qs.None);
  }
  freeInlineCompletions(t) {
    t.release();
  }
  _getTriggerCharacterInfo(t, e) {
    const n = t.getValueInRange(zt.fromPositions({
        lineNumber: e.lineNumber,
        column: e.column - 1
      }, e)),
      i = new Set();
    for (const r of this._languageFeatureService.completionProvider.all(t)) r.triggerCharacters?.includes(n) && i.add(r);
    if (i.size !== 0) return {
      providers: i,
      ch: n
    };
  }
};
s9c = Ae([F(0, Dd), F(1, Wf), F(2, x0i), F(3, Xu)], s9c), mqi(s9c), E(), GN(), Fd(), Lt();
var c_E = class extends xu {
  constructor() {
    super({
      id: "editor.action.forceRetokenize",
      label: xt(1666, "Developer: Force Retokenize"),
      precondition: void 0
    });
  }
  run(t, e) {
    if (!e.hasModel()) return;
    const n = e.getModel();
    n.tokenization.resetTokenization();
    const i = new eT();
    n.tokenization.forceTokenization(n.getLineCount()), i.stop(), console.log(`tokenization took ${i.elapsed()}`);
  }
};
Il(c_E), E(), Xn(), T0(), vs(), Rk(), Ve(), Ri(), Da(), Fd(), u2(), AC(), E(), Js(), m1t(), Da(), gE(), T7t();
var o9c = class {
  static computeUnicodeHighlights(t, e, n) {
    const i = n ? n.startLineNumber : 1,
      r = n ? n.endLineNumber : t.getLineCount(),
      s = new apb(e),
      o = s.getCandidateCodePoints();
    let a;
    o === "allNonBasicAscii" ? a = new RegExp("[^\\t\\n\\r\\x20-\\x7E]", "g") : a = new RegExp(`${u_E(Array.from(o))}`, "g");
    const l = new Y7t(null, a),
      c = [];
    let u = !1,
      d,
      h = 0,
      p = 0,
      f = 0;
    e: for (let g = i, _ = r; g <= _; g++) {
      const b = t.getLineContent(g),
        y = b.length;
      l.reset(0);
      do if (d = l.next(b), d) {
        let S = d.index,
          k = d.index + d[0].length;
        if (S > 0) {
          const A = b.charCodeAt(S - 1);
          K9(A) && S--;
        }
        if (k + 1 < y) {
          const A = b.charCodeAt(k - 1);
          K9(A) && k++;
        }
        const w = b.substring(S, k);
        let T = hai(S + 1, exr, b, 0);
        T && T.endColumn <= S + 1 && (T = null);
        const I = s.shouldHighlightNonBasicASCII(w, T ? T.word : null);
        if (I !== 0) {
          if (I === 3 ? h++ : I === 2 ? p++ : I === 1 ? f++ : QL(I), c.length >= 1e3) {
            u = !0;
            break e;
          }
          c.push(new zt(g, S + 1, g, k + 1));
        }
      } while (d);
    }
    return {
      ranges: c,
      hasMore: u,
      ambiguousCharacterCount: h,
      invisibleCharacterCount: p,
      nonBasicAsciiCharacterCount: f
    };
  }
  static computeUnicodeHighlightReason(t, e) {
    const n = new apb(e);
    switch (n.shouldHighlightNonBasicASCII(t, null)) {
      case 0:
        return null;
      case 2:
        return {
          kind: 1
        };
      case 3:
        {
          const r = t.codePointAt(0),
            s = n.ambiguousCharacters.getPrimaryConfusable(r),
            o = cyr.getLocales().filter(a => !cyr.getInstance(new Set([...e.allowedLocales, a])).isAmbiguous(r));
          return {
            kind: 0,
            confusableWith: String.fromCodePoint(s),
            notAmbiguousInLocales: o
          };
        }
      case 1:
        return {
          kind: 2
        };
    }
  }
};
function u_E(t, e) {
  return `[${NI(t.map(i => String.fromCodePoint(i)).join(""))}]`;
}
var apb = class {
  constructor(t) {
    this.options = t, this.allowedCodePoints = new Set(t.allowedCodePoints), this.ambiguousCharacters = cyr.getInstance(new Set(t.allowedLocales));
  }
  getCandidateCodePoints() {
    if (this.options.nonBasicASCII) return "allNonBasicAscii";
    const t = new Set();
    if (this.options.invisibleCharacters) for (const e of jpn.codePoints) lpb(String.fromCodePoint(e)) || t.add(e);
    if (this.options.ambiguousCharacters) for (const e of this.ambiguousCharacters.getConfusableCodePoints()) t.add(e);
    for (const e of this.allowedCodePoints) t.delete(e);
    return t;
  }
  shouldHighlightNonBasicASCII(t, e) {
    const n = t.codePointAt(0);
    if (this.allowedCodePoints.has(n)) return 0;
    if (this.options.nonBasicASCII) return 1;
    let i = !1,
      r = !1;
    if (e) for (const s of e) {
      const o = s.codePointAt(0),
        a = J4t(s);
      i = i || a, !a && !this.ambiguousCharacters.isAmbiguous(o) && !jpn.isInvisibleCharacter(o) && (r = !0);
    }
    return !i && r ? 0 : this.options.invisibleCharacters && !lpb(t) && jpn.isInvisibleCharacter(n) ? 2 : this.options.ambiguousCharacters && this.ambiguousCharacters.isAmbiguous(n) ? 3 : 0;
  }
};
function lpb(t) {
  return t === " " || t === `
` || t === "	";
}
PW(), Vp(), Crh(), SRe(), oui(), E(), qn(), FT(), gu(), Ve(), Coe(), kt(), E(), qn(), voe(), iT(), lO(), qt(), Oa(), Ve(), kc(), lR(), f1();
var Dqi = class extends at {
  constructor(t, e, n = {}, i, r) {
    super(), this._link = e, this._hoverService = i, this._enabled = !0, this.el = gr(t, wi("a.monaco-link", {
      tabIndex: e.tabIndex ?? 0,
      href: e.href
    }, e.label)), this.hoverDelegate = n.hoverDelegate ?? m2("mouse"), this.setTooltip(e.title), this.el.setAttribute("role", "button");
    const s = this._register(new Yf(this.el, "click")),
      o = this._register(new Yf(this.el, "keypress")),
      a = sn.chain(o.event, u => u.map(d => new tv(d)).filter(d => d.keyCode === Xe.Enter)),
      l = this._register(new Yf(this.el, m1.Tap)).event;
    this._register(dM.addTarget(this.el));
    const c = sn.any(s.event, a, l);
    this._register(c(u => {
      this.enabled && (Md.stop(u, !0), n?.opener ? n.opener(this._link.href) : r.open(this._link.href, {
        allowCommands: !0
      }));
    })), this.enabled = !0;
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(t) {
    t ? (this.el.setAttribute("aria-disabled", "false"), this.el.tabIndex = 0, this.el.style.pointerEvents = "auto", this.el.style.opacity = "1", this.el.style.cursor = "pointer", this._enabled = !1) : (this.el.setAttribute("aria-disabled", "true"), this.el.tabIndex = -1, this.el.style.pointerEvents = "none", this.el.style.opacity = "0.4", this.el.style.cursor = "default", this._enabled = !0), this._enabled = t;
  }
  set link(t) {
    typeof t.label == "string" ? this.el.textContent = t.label : (ay(this.el), this.el.appendChild(t.label)), this.el.href = t.href, typeof t.tabIndex < "u" && (this.el.tabIndex = t.tabIndex), this.setTooltip(t.title), this._link = t;
  }
  setTooltip(t) {
    this.hoverDelegate.showNativeHover ? this.el.title = t ?? "" : !this.hover && t ? this.hover = this._register(this._hoverService.setupManagedHover(this.hoverDelegate, this.el, t)) : this.hover && this.hover.update(t);
  }
};
Dqi = Ae([F(3, iv), F(4, oc)], Dqi), v_(), na();
var d_E = 26,
  a9c = class extends at {
    constructor(t, e) {
      super(), this._editor = t, this.instantiationService = e, this.banner = this._register(this.instantiationService.createInstance(l9c));
    }
    hide() {
      this._editor.setBanner(null, 0), this.banner.clear();
    }
    show(t) {
      this.banner.show({
        ...t,
        onClose: () => {
          this.hide(), t.onClose?.();
        }
      }), this._editor.setBanner(this.banner.element, d_E);
    }
  };
a9c = Ae([F(1, _n)], a9c);
var l9c = class extends at {
  constructor(t) {
    super(), this.instantiationService = t, this.markdownRenderer = this.instantiationService.createInstance(FY, {}), this.element = wi("div.editor-banner"), this.element.tabIndex = 0;
  }
  getAriaLabel(t) {
    if (t.ariaLabel) return t.ariaLabel;
    if (typeof t.message == "string") return t.message;
  }
  getBannerMessage(t) {
    if (typeof t == "string") {
      const e = wi("span");
      return e.innerText = t, e;
    }
    return this.markdownRenderer.render(t).element;
  }
  clear() {
    ay(this.element);
  }
  show(t) {
    ay(this.element);
    const e = this.getAriaLabel(t);
    e && this.element.setAttribute("aria-label", e);
    const n = gr(this.element, wi("div.icon-container"));
    n.setAttribute("aria-hidden", "true"), t.icon && n.appendChild(wi(`div${ni.asCSSSelector(t.icon)}`));
    const i = gr(this.element, wi("div.message-container"));
    if (i.setAttribute("aria-hidden", "true"), i.appendChild(this.getBannerMessage(t.message)), this.messageActionsContainer = gr(this.element, wi("div.message-actions-container")), t.actions) for (const s of t.actions) this._register(this.instantiationService.createInstance(Dqi, this.messageActionsContainer, {
      ...s,
      tabIndex: -1
    }, {}));
    const r = gr(this.element, wi("div.action-container"));
    this.actionBar = this._register(new cR(r)), this.actionBar.push(this._register(new rl("banner.close", "Close Banner", ni.asClassName(g2r), !0, () => {
      typeof t.onClose == "function" && t.onClose();
    })), {
      icon: !0,
      label: !1
    }), this.actionBar.setFocusable(!1);
  }
};
l9c = Ae([F(0, _n)], l9c), Lt(), ur(), kt(), kc(), Gu(), v_(), qx(), ss();