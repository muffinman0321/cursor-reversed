var x1e = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._editor = t, this._contextMenuService = e, this._languageFeaturesService = n, this._instaService = i, this._contextKeyService = o, this._sessionStore = new Pt(), this._maxStickyLines = Number.MAX_SAFE_INTEGER, this._candidateDefinitionsLength = -1, this._focusDisposableStore = this._register(new ei()), this._focusedStickyElementIndex = -1, this._enabled = !1, this._focused = !1, this._positionRevealed = !1, this._onMouseDown = !1, this._endLineNumbers = [], this._mouseTarget = null, this._cursorPositionListener = this._register(new ei()), this._onDidChangeStickyScrollHeight = this._register(new Ze()), this.onDidChangeStickyScrollHeight = this._onDidChangeStickyScrollHeight.event, this._stickyScrollWidget = new afE(this._editor), this._stickyLineCandidateProvider = new qqs(this._editor, n, r), this._register(this._stickyScrollWidget), this._register(this._stickyLineCandidateProvider), this._widgetState = Wqs.Empty;
    const a = this._stickyScrollWidget.getDomNode();
    this._register(this._editor.onDidChangeConfiguration(c => {
      this._readConfigurationChange(c);
    })), this._register(si(a, Mr.CONTEXT_MENU, async c => {
      this._onContextMenu(Qr(a), c);
    })), this._stickyScrollFocusedContextKey = ui.stickyScrollFocused.bindTo(this._contextKeyService), this._stickyScrollVisibleContextKey = ui.stickyScrollVisible.bindTo(this._contextKeyService);
    const l = this._register(U3(a));
    this._register(l.onDidBlur(c => {
      this._positionRevealed === !1 && a.clientHeight === 0 ? (this._focusedStickyElementIndex = -1, this.focus()) : this._disposeFocusStickyScrollStore();
    })), this._register(l.onDidFocus(c => {
      this.focus();
    })), this._registerMouseListeners(), this._register(si(a, Mr.MOUSE_DOWN, c => {
      this._onMouseDown = !0;
    })), this._register(this._stickyScrollWidget.onDidChangeStickyScrollHeight(c => {
      this._onDidChangeStickyScrollHeight.fire(c);
    })), this._onDidResize(), this._readConfiguration();
  }
  get stickyScrollCandidateProvider() {
    return this._stickyLineCandidateProvider;
  }
  get stickyScrollWidgetState() {
    return this._widgetState;
  }
  get stickyScrollWidgetHeight() {
    return this._stickyScrollWidget.height;
  }
  static get(t) {
    return t.getContribution(x1e.ID);
  }
  _disposeFocusStickyScrollStore() {
    this._stickyScrollFocusedContextKey.set(!1), this._focusDisposableStore.clear(), this._focused = !1, this._positionRevealed = !1, this._onMouseDown = !1;
  }
  isFocused() {
    return this._focused;
  }
  focus() {
    if (this._onMouseDown) {
      this._onMouseDown = !1, this._editor.focus();
      return;
    }
    this._stickyScrollFocusedContextKey.get() !== !0 && (this._focused = !0, this._focusDisposableStore.value = new Pt(), this._stickyScrollFocusedContextKey.set(!0), this._focusedStickyElementIndex = this._stickyScrollWidget.lineNumbers.length - 1, this._stickyScrollWidget.focusLineWithIndex(this._focusedStickyElementIndex));
  }
  focusNext() {
    this._focusedStickyElementIndex < this._stickyScrollWidget.lineNumberCount - 1 && this._focusNav(!0);
  }
  focusPrevious() {
    this._focusedStickyElementIndex > 0 && this._focusNav(!1);
  }
  selectEditor() {
    this._editor.focus();
  }
  _focusNav(t) {
    this._focusedStickyElementIndex = t ? this._focusedStickyElementIndex + 1 : this._focusedStickyElementIndex - 1, this._stickyScrollWidget.focusLineWithIndex(this._focusedStickyElementIndex);
  }
  goToFocused() {
    const t = this._stickyScrollWidget.lineNumbers;
    this._disposeFocusStickyScrollStore(), this._revealPosition({
      lineNumber: t[this._focusedStickyElementIndex],
      column: 1
    });
  }
  _revealPosition(t) {
    this._reveaInEditor(t, () => this._editor.revealPosition(t));
  }
  _revealLineInCenterIfOutsideViewport(t) {
    this._reveaInEditor(t, () => this._editor.revealLineInCenterIfOutsideViewport(t.lineNumber, 0));
  }
  _reveaInEditor(t, e) {
    this._focused && this._disposeFocusStickyScrollStore(), this._positionRevealed = !0, e(), this._editor.setSelection(zt.fromPositions(t)), this._editor.focus();
  }
  _registerMouseListeners() {
    const t = this._register(new Pt()),
      e = this._register(new dui(this._editor, {
        extractLineNumberFromMouseEvent: a => {
          const l = this._stickyScrollWidget.getEditorPositionFromNode(a.target.element);
          return l ? l.lineNumber : 0;
        }
      })),
      n = a => {
        if (!this._editor.hasModel() || a.target.type !== 12 || a.target.detail !== this._stickyScrollWidget.getId()) return null;
        const l = a.target.element;
        if (!l || l.innerText !== l.innerHTML) return null;
        const c = this._stickyScrollWidget.getEditorPositionFromNode(l);
        return c ? {
          range: new zt(c.lineNumber, c.column, c.lineNumber, c.column + l.innerText.length),
          textElement: l
        } : null;
      },
      i = this._stickyScrollWidget.getDomNode();
    this._register(X0(i, Mr.CLICK, a => {
      if (a.ctrlKey || a.altKey || a.metaKey || !a.leftButton) return;
      if (a.shiftKey) {
        const d = this._stickyScrollWidget.getLineIndexFromChildDomNode(a.target);
        if (d === null) return;
        const h = new rr(this._endLineNumbers[d], 1);
        this._revealLineInCenterIfOutsideViewport(h);
        return;
      }
      if (this._stickyScrollWidget.isInFoldingIconDomNode(a.target)) {
        const d = this._stickyScrollWidget.getLineNumberFromChildDomNode(a.target);
        this._toggleFoldingRegionForLine(d);
        return;
      }
      if (!this._stickyScrollWidget.isInStickyLine(a.target)) return;
      let u = this._stickyScrollWidget.getEditorPositionFromNode(a.target);
      if (!u) {
        const d = this._stickyScrollWidget.getLineNumberFromChildDomNode(a.target);
        if (d === null) return;
        u = new rr(d, 1);
      }
      this._revealPosition(u);
    }));
    const r = a => {
        this._mouseTarget = a.target, this._onMouseMoveOrKeyDown(a);
      },
      s = a => {
        this._onMouseMoveOrKeyDown(a);
      },
      o = a => {
        this._showEndForLine !== void 0 && (this._showEndForLine = void 0, this._renderStickyScroll());
      };
    Ut.addEventListener(Mr.MOUSE_MOVE, r), Ut.addEventListener(Mr.KEY_DOWN, s), Ut.addEventListener(Mr.KEY_UP, o), this._register(On(() => {
      Ut.removeEventListener(Mr.MOUSE_MOVE, r), Ut.removeEventListener(Mr.KEY_DOWN, s), Ut.removeEventListener(Mr.KEY_UP, o);
    })), this._register(e.onMouseMoveOrRelevantKeyDown(([a, l]) => {
      const c = n(a);
      if (!c || !a.hasTriggerModifier || !this._editor.hasModel()) {
        t.clear();
        return;
      }
      const {
        range: u,
        textElement: d
      } = c;
      if (!u.equalsRange(this._stickyRangeProjectedOnEditor)) this._stickyRangeProjectedOnEditor = u, t.clear();else if (d.style.textDecoration === "underline") return;
      const h = new Al();
      t.add(On(() => h.dispose(!0)));
      let p;
      mot(this._languageFeaturesService.definitionProvider, this._editor.getModel(), new rr(u.startLineNumber, u.startColumn + 1), !1, h.token).then(f => {
        if (!h.token.isCancellationRequested) if (f.length !== 0) {
          this._candidateDefinitionsLength = f.length;
          const g = d;
          p !== g ? (t.clear(), p = g, p.style.textDecoration = "underline", t.add(On(() => {
            p.style.textDecoration = "none";
          }))) : p || (p = g, p.style.textDecoration = "underline", t.add(On(() => {
            p.style.textDecoration = "none";
          })));
        } else t.clear();
      });
    })), this._register(e.onCancel(() => {
      t.clear();
    })), this._register(e.onExecute(async a => {
      if (a.target.type !== 12 || a.target.detail !== this._stickyScrollWidget.getId()) return;
      const l = this._stickyScrollWidget.getEditorPositionFromNode(a.target.element);
      l && (!this._editor.hasModel() || !this._stickyRangeProjectedOnEditor || (this._candidateDefinitionsLength > 1 && (this._focused && this._disposeFocusStickyScrollStore(), this._revealPosition({
        lineNumber: l.lineNumber,
        column: 1
      })), this._instaService.invokeFunction(OQp, a, this._editor, {
        uri: this._editor.getModel().uri,
        range: this._stickyRangeProjectedOnEditor
      })));
    })), this._register(X0(i, Mr.MOUSE_DOWN, a => {
      if (this._clickHandler) {
        const l = this._stickyScrollWidget.getLineNumberFromChildDomNode(a.target);
        l !== null && (this._clickHandler(a, l), a.preventDefault(), a.stopPropagation());
        return;
      }
    }));
  }
  _onContextMenu(t, e) {
    const n = new rT(t, e);
    this._contextMenuService.showContextMenu({
      menuId: Nt.StickyScrollContext,
      getAnchor: () => n
    });
  }
  _onMouseMoveOrKeyDown(t) {
    if (!t.shiftKey || !this._mouseTarget || !Vc(this._mouseTarget)) return;
    const e = this._stickyScrollWidget.getLineIndexFromChildDomNode(this._mouseTarget);
    e === null || this._showEndForLine === e || (this._showEndForLine = e, this._renderStickyScroll());
  }
  _toggleFoldingRegionForLine(t) {
    if (!this._foldingModel || t === null) return;
    const e = this._stickyScrollWidget.getRenderedStickyLine(t),
      n = e?.foldingIcon;
    if (!n) return;
    VFc(this._foldingModel, 1, [t]), n.isCollapsed = !n.isCollapsed;
    const i = (n.isCollapsed ? this._editor.getTopForLineNumber(n.foldingEndLine) : this._editor.getTopForLineNumber(n.foldingStartLine)) - this._editor.getOption(68) * e.index + 1;
    this._editor.setScrollTop(i), this._renderStickyScroll(t);
  }
  _readConfiguration() {
    const t = this._editor.getOption(120);
    if (t.enabled === !1) {
      this._editor.removeOverlayWidget(this._stickyScrollWidget), this._resetState(), this._sessionStore.clear(), this._cursorPositionListener.clear(), this._enabled = !1;
      return;
    } else t.enabled && !this._enabled && (this._editor.addOverlayWidget(this._stickyScrollWidget), this._sessionStore.add(this._editor.onDidScrollChange(n => {
      n.scrollTopChanged && (this._showEndForLine = void 0, this._renderStickyScroll());
    })), this._sessionStore.add(this._editor.onDidLayoutChange(() => this._onDidResize())), this._sessionStore.add(this._editor.onDidChangeModelTokens(n => this._onTokensChange(n))), this._sessionStore.add(this._stickyLineCandidateProvider.onDidChangeStickyScroll(() => {
      this._showEndForLine = void 0, this._renderStickyScroll();
    })), this._enabled = !0);
    this._editor.getOption(69).renderType === 2 ? this._cursorPositionListener.value || (this._cursorPositionListener.value = this._editor.onDidChangeCursorPosition(n => {
      this._positionLineNumber !== n.position.lineNumber && (this._positionLineNumber = n.position.lineNumber, this._showEndForLine = void 0, this._renderStickyScroll(0));
    })) : this._cursorPositionListener.value && this._cursorPositionListener.clear();
  }
  _readConfigurationChange(t) {
    (t.hasChanged(120) || t.hasChanged(74) || t.hasChanged(68) || t.hasChanged(115) || t.hasChanged(69)) && this._readConfiguration(), (t.hasChanged(69) || t.hasChanged(45) || t.hasChanged(115)) && this._renderStickyScroll(0);
  }
  _needsUpdate(t) {
    const e = this._stickyScrollWidget.getCurrentLines();
    for (const n of e) for (const i of t.ranges) if (n >= i.fromLineNumber && n <= i.toLineNumber) return !0;
    return !1;
  }
  _onTokensChange(t) {
    this._needsUpdate(t) && this._renderStickyScroll(0);
  }
  _onDidResize() {
    const e = this._editor.getLayoutInfo().height / this._editor.getOption(68);
    this._maxStickyLines = Math.round(e * .25), this._renderStickyScroll(0);
  }
  async _renderStickyScroll(t) {
    const e = this._editor.getModel();
    if (!e || e.isTooLargeForTokenization()) {
      this._resetState();
      return;
    }
    const n = this._updateAndGetMinRebuildFromLine(t),
      i = this._stickyLineCandidateProvider.getVersionId();
    if (i === void 0 || i === e.getVersionId()) if (!this._focused) await this._updateState(n);else if (this._focusedStickyElementIndex === -1) await this._updateState(n), this._focusedStickyElementIndex = this._stickyScrollWidget.lineNumberCount - 1, this._focusedStickyElementIndex !== -1 && this._stickyScrollWidget.focusLineWithIndex(this._focusedStickyElementIndex);else {
      const s = this._stickyScrollWidget.lineNumbers[this._focusedStickyElementIndex];
      await this._updateState(n), this._stickyScrollWidget.lineNumberCount === 0 ? this._focusedStickyElementIndex = -1 : (this._stickyScrollWidget.lineNumbers.includes(s) || (this._focusedStickyElementIndex = this._stickyScrollWidget.lineNumberCount - 1), this._stickyScrollWidget.focusLineWithIndex(this._focusedStickyElementIndex));
    }
  }
  _updateAndGetMinRebuildFromLine(t) {
    if (t !== void 0) {
      const e = this._minRebuildFromLine !== void 0 ? this._minRebuildFromLine : 1 / 0;
      this._minRebuildFromLine = Math.min(t, e);
    }
    return this._minRebuildFromLine;
  }
  async _updateState(t) {
    this._minRebuildFromLine = void 0, this._foldingModel = (await vH.get(this._editor)?.getFoldingModel()) ?? void 0, this._widgetState = this.findScrollWidgetState();
    const e = this._widgetState.startLineNumbers.length > 0;
    this._stickyScrollVisibleContextKey.set(e), this._stickyScrollWidget.setState(this._widgetState, this._foldingModel, t);
  }
  async _resetState() {
    this._minRebuildFromLine = void 0, this._foldingModel = void 0, this._positionLineNumber = void 0, this._widgetState = Wqs.Empty, this._stickyScrollVisibleContextKey.set(!1), this._stickyScrollWidget.setState(void 0, void 0);
  }
  findScrollWidgetState() {
    if (!this._editor.hasModel()) return Wqs.Empty;
    const t = this._editor.getModel(),
      e = Math.min(this._maxStickyLines, this._editor.getOption(120).maxLineCount),
      n = this._editor.getScrollTop();
    let i = 0;
    const r = [],
      s = [],
      o = this._editor.getVisibleRanges();
    if (o.length !== 0) {
      const a = new Sqi(o[0].startLineNumber, o[o.length - 1].endLineNumber),
        l = this._stickyLineCandidateProvider.getCandidateStickyLinesIntersecting(a);
      for (const c of l) {
        const u = c.startLineNumber,
          d = c.endLineNumber;
        if (t.isValidRange({
          startLineNumber: u,
          endLineNumber: d,
          startColumn: 1,
          endColumn: 1
        }) && d - u > 0) {
          const p = c.top,
            f = p + c.height,
            g = this._editor.getTopForLineNumber(u) - n,
            _ = this._editor.getBottomForLineNumber(d) - n;
          if (p > g && p <= _ && (r.push(u), s.push(d + 1), f > _ && (i = _ - f)), r.length === e) break;
        }
      }
    }
    return this._endLineNumbers = s, new Wqs(r, s, i, this._showEndForLine);
  }
  hijackOnClickItem(t) {
    return this._clickHandler = t, {
      dispose: () => {
        this._clickHandler = void 0;
      }
    };
  }
  dispose() {
    super.dispose(), this._sessionStore.dispose();
  }
};
x1e.ID = "store.contrib.stickyScrollController", x1e = Ae([F(1, Og), F(2, Dd), F(3, _n), F(4, yA), F(5, E0e), F(6, Dr)], x1e), E(), bi(), VAe(), Lt(), Ip(), iB();
var kqi = bn("inlineEdit.originalBackground", lu(mnt, .2), D(1361, null), !0),
  Udb = bn("inlineEdit.modifiedBackground", lu(Kyt, .3), D(1362, null), !0),
  hjR = bn("inlineEdit.originalChangedLineBackground", lu(mnt, .8), D(1363, null), !0),
  dfE = bn("inlineEdit.originalChangedTextBackground", lu(mnt, .8), D(1364, null), !0),
  hfE = bn("inlineEdit.modifiedChangedLineBackground", {
    light: lu(Dai, .7),
    dark: lu(Dai, .7),
    hcDark: Dai,
    hcLight: Dai
  }, D(1365, null), !0),
  pfE = bn("inlineEdit.modifiedChangedTextBackground", lu(Kyt, .7), D(1366, null), !0),
  mfE = bn("inlineEdit.gutterIndicator.primaryForeground", Zyt, D(1367, null)),
  j8n = bn("inlineEdit.gutterIndicator.primaryBorder", aHe, D(1368, null)),
  ffE = bn("inlineEdit.gutterIndicator.primaryBackground", {
    light: lu(j8n, .5),
    dark: lu(j8n, .4),
    hcDark: lu(j8n, .4),
    hcLight: lu(j8n, .5)
  }, D(1369, null)),
  gfE = bn("inlineEdit.gutterIndicator.secondaryForeground", YKo, D(1370, null)),
  jdb = bn("inlineEdit.gutterIndicator.secondaryBorder", Hai, D(1371, null)),
  vfE = bn("inlineEdit.gutterIndicator.secondaryBackground", jdb, D(1372, null)),
  _fE = bn("inlineEdit.gutterIndicator.successfulForeground", Zyt, D(1373, null)),
  $db = bn("inlineEdit.gutterIndicator.successfulBorder", aHe, D(1374, null)),
  bfE = bn("inlineEdit.gutterIndicator.successfulBackground", $db, D(1375, null)),
  yfE = bn("inlineEdit.gutterIndicator.background", {
    hcDark: lu("tab.inactiveBackground", .5),
    hcLight: lu("tab.inactiveBackground", .5),
    dark: lu("tab.inactiveBackground", .5),
    light: "#5f5f5f18"
  }, D(1376, null)),
  wqi = bn("inlineEdit.originalBorder", {
    light: mnt,
    dark: mnt,
    hcDark: mnt,
    hcLight: mnt
  }, D(1377, null)),
  Cqi = bn("inlineEdit.modifiedBorder", {
    light: M8(Kyt, .6),
    dark: Kyt,
    hcDark: Kyt,
    hcLight: Kyt
  }, D(1378, null)),
  SfE = bn("inlineEdit.tabWillAcceptModifiedBorder", {
    light: M8(Cqi, 0),
    dark: M8(Cqi, 0),
    hcDark: M8(Cqi, 0),
    hcLight: M8(Cqi, 0)
  }, D(1379, null)),
  kfE = bn("inlineEdit.tabWillAcceptOriginalBorder", {
    light: M8(wqi, 0),
    dark: M8(wqi, 0),
    hcDark: M8(wqi, 0),
    hcLight: M8(wqi, 0)
  }, D(1380, null));
function Tqi(t) {
  return t.map(e => e === Zce.Accept ? SfE : Cqi);
}
function zqs(t) {
  return t.map(e => e === Zce.Accept ? kfE : wqi);
}
function U3e(t, e) {
  let n;
  typeof t == "string" ? n = h4c(t, e) : n = t.map((r, s) => h4c(r, e).read(s));
  const i = h4c(Jk, e);
  return n.map((r, s) => r.makeOpaque(i.read(s)));
}
function h4c(t, e) {
  return zAe({
    owner: {
      observeColor: t
    },
    equalsFn: (n, i) => n.equals(i)
  }, e.onDidColorThemeChange, () => {
    const n = e.getColorTheme().getColor(t);
    if (!n) throw new Ph(`Missing color: ${t}`);
    return n;
  });
}
E(), qn(), P8t(), ho(), p4(), Qc(), Ri(), Da(), Sn(), RC(), $3(), qc(), Js(), IZ(), k0e(), AC();
function Vqs(t, e, n) {
  t.layoutInfo.read(n), t.value.read(n);
  const i = t.model.read(n);
  if (!i) return 0;
  let r = 0;
  t.scrollTop.read(n);
  for (let o = e.startLineNumber; o < e.endLineNumberExclusive; o++) {
    const a = i.getLineMaxColumn(o);
    let l = t.editor.getOffsetForColumn(o, a);
    if (l === -1) {
      const c = t.editor.getOption(52).typicalHalfwidthCharacterWidth;
      l = a * c;
    }
    r = Math.max(r, l);
  }
  const s = e.mapToLineArray(o => i.getLineContent(o));
  return r < 5 && s.some(o => o.length > 0) && i.uri.scheme !== "file" && console.error("unexpected width"), r;
}
function wfE(t, e, n) {
  return t.layoutInfo.read(n), t.value.read(n), t.model.read(n) ? (t.scrollTop.read(n), t.editor.getOffsetForColumn(e.lineNumber, e.column)) : 0;
}
function p4c(t, e, n, i) {
  const r = i.getModel();
  if (!r) return {
    prefixTrim: 0,
    prefixLeftOffset: 0
  };
  const s = t.map(d => d.isSingleLine() ? d.startColumn - 1 : 0),
    o = e.mapToLineArray(d => UXo(r.getLineContent(d))),
    a = n.filter(d => d !== "").map(d => UXo(d)),
    l = Math.min(...s, ...o, ...a);
  let c;
  if (r.getLineIndentColumn(e.startLineNumber) >= l + 1) c = i.getOffsetForColumn(e.startLineNumber, l + 1);else if (n.length > 0) c = Hdb(n[0].slice(0, l), i, r);else return {
    prefixTrim: 0,
    prefixLeftOffset: 0
  };
  return {
    prefixTrim: l,
    prefixLeftOffset: c
  };
}
function Hdb(t, e, n) {
  const i = e.getOption(52).typicalHalfwidthCharacterWidth,
    r = n.getOptions().tabSize * i,
    s = t.split("	").length - 1;
  return (t.length - s) * i + s * r;
}
var CfE = class xpy {
  constructor(e) {
    this.scheme = e;
  }
  getUniqueUri() {
    return st.from({
      scheme: this.scheme,
      path: new Date().toString() + String(xpy._modelId++)
    });
  }
};
CfE._modelId = 0;
function TfE(t, e) {
  const n = [];
  for (const i of t) {
    const r = e.mapRange(i.modifiedRange);
    n.push(new tne(i.originalRange, r));
  }
  return n;
}
function m4c(...t) {
  return t.filter(e => typeof e == "string").join(" ");
}
function EfE(t, e) {
  return new zt(e.lineNumber, e.column + t.start, e.lineNumber, e.column + t.endExclusive);
}
function IfE(t, e) {
  const n = C0(t),
    i = [],
    r = Zhd(e.mapToLineArray(s => fXy(n[s - 1])), Ij);
  return e.forEach(s => {
    i.push(new f2(EfE(new km(0, r), new rr(s, 1)), ""));
  }), new mhe(i);
}
var f4c = class {
  constructor() {
    this._data = "";
  }
  moveTo(t) {
    return this._data += `M ${t.x} ${t.y} `, this;
  }
  lineTo(t) {
    return this._data += `L ${t.x} ${t.y} `, this;
  }
  curveTo(t, e) {
    return this._data += `Q ${t.x} ${t.y} ${e.x} ${e.y} `, this;
  }
  curveTo2(t, e, n) {
    return this._data += `C ${t.x} ${t.y} ${e.x} ${e.y} ${n.x} ${n.y} `, this;
  }
  build() {
    return this._data;
  }
};
function VDt(t) {
  const e = int(void 0, (n, i) => t.read(n) || i);
  return A8({
    debugName: () => `${t.debugName}.mapOutFalsy`
  }, n => {
    if (e.read(n), !!t.read(n)) return e;
  });
}
function KDt(t) {
  return {
    left: ea(e => t(e).left),
    top: ea(e => t(e).top),
    width: ea(e => t(e).right - t(e).left),
    height: ea(e => t(e).bottom - t(e).top)
  };
}
E(), qn(), FT(), AW(), P8t(), vs(), Qc(), Ri(), na(), Lt(), ds(), Vi(), f1(), nu(), Ip(), SPr();
var g4c = class {
  constructor(t, e, n, i, r, s) {
    this._model = t, this._close = e, this._editorObs = n, this._contextKeyService = i, this._keybindingService = r, this._commandService = s, this._inlineEditsShowCollapsed = this._editorObs.getOption(64).map(o => o.edits.showCollapsed);
  }
  toDisposableLiveElement() {
    return this._createHoverContent().toDisposableLiveElement();
  }
  _createHoverContent() {
    const t = Sc("active", void 0),
      e = u => ({
        title: u.title,
        icon: u.icon,
        keybinding: typeof u.commandId == "string" ? this._getKeybinding(u.commandArgs ? void 0 : u.commandId) : ea(d => typeof u.commandId == "string" ? void 0 : this._getKeybinding(u.commandArgs ? void 0 : u.commandId.read(d)).read(d)),
        isActive: t.map(d => d === u.id),
        onHoverChange: d => t.set(d ? u.id : void 0, void 0),
        onAction: () => (this._close(!0), this._commandService.executeCommand(typeof u.commandId == "string" ? u.commandId : u.commandId.get(), ...(u.commandArgs ?? [])))
      }),
      n = AfE(this._model.displayName),
      i = $8n(e({
        id: "gotoAndAccept",
        title: `${D(1354, null)} / ${D(1355, null)}`,
        icon: this._model.tabAction.map(u => u === Zce.Accept ? yt.check : yt.arrowRight),
        commandId: this._model.tabAction.map(u => u === Zce.Accept ? Hbn : wta)
      })),
      r = $8n(e({
        id: "reject",
        title: D(1356, null),
        icon: yt.close,
        commandId: Cta
      })),
      s = this._model.extensionCommands.map((u, d) => $8n(e({
        id: u.id + "_" + d,
        title: u.title,
        icon: yt.symbolEvent,
        commandId: u.id,
        commandArgs: u.arguments
      }))),
      o = this._inlineEditsShowCollapsed.map(u => $8n(e(u ? {
        id: "showExpanded",
        title: D(1357, null),
        icon: yt.expandAll,
        commandId: yPr
      } : {
        id: "showCollapsed",
        title: D(1358, null),
        icon: yt.collapseAll,
        commandId: yPr
      }))),
      a = $8n(e({
        id: "settings",
        title: D(1359, null),
        icon: yt.gear,
        commandId: "workbench.action.openSettings",
        commandArgs: ["@tag:nextEditSuggestions"]
      })),
      l = this._model.action ? [this._model.action] : [],
      c = l.length > 0 ? RfE(l.map(u => ({
        id: u.id,
        label: u.title,
        enabled: !0,
        run: () => this._commandService.executeCommand(u.id, ...(u.arguments ?? [])),
        class: void 0,
        tooltip: u.tooltip ?? u.title
      })), {
        hoverDelegate: q2r
      }) : void 0;
    return xfE([n, i, r, o, a, s.length ? Wdb() : void 0, ...s, c ? Wdb() : void 0, c]);
  }
  _getKeybinding(t) {
    return t ? qv(this._contextKeyService.onDidChangeContext, () => this._keybindingService.lookupKeybinding(t)) : _E(void 0);
  }
};
g4c = Ae([F(3, Dr), F(4, Nl), F(5, sr)], g4c);
function xfE(t) {
  return P_.div({
    class: "content",
    style: {
      margin: 4,
      minWidth: 150
    }
  }, t);
}
function AfE(t) {
  return P_.div({
    class: "header",
    style: {
      color: tl(PZd),
      fontSize: "12px",
      fontWeight: "600",
      padding: "0 10px",
      lineHeight: 26
    }
  }, [t]);
}
function $8n(t) {
  return Jde((e, n) => P_.div({
    class: ["monaco-menu-option", t.isActive?.map(i => i && "active")],
    onmouseenter: () => t.onHoverChange?.(!0),
    onmouseleave: () => t.onHoverChange?.(!1),
    onclick: t.onAction,
    onkeydown: i => {
      i.key === "Enter" && t.onAction?.();
    },
    tabIndex: 0,
    style: {
      borderRadius: 3
    }
  }, [P_.elem("span", {
    style: {
      fontSize: 16,
      display: "flex"
    }
  }, [ni.isThemeIcon(t.icon) ? Hve(t.icon) : t.icon.map(i => Hve(i))]), P_.elem("span", {}, [t.title]), P_.div({
    style: {
      marginLeft: "auto",
      opacity: "0.6"
    },
    ref: i => {
      const r = n.add(new eSt(i, Hf, {
        disableTitle: !0,
        ...lta
      }));
      n.add(eh(s => {
        r.set(t.keybinding.read(s));
      }));
    }
  })]));
}
function RfE(t, e) {
  return Jde((n, i) => P_.div({
    class: ["action-widget-action-bar"],
    style: {
      padding: "0 10px"
    }
  }, [P_.div({
    ref: r => {
      i.add(new cR(r, e)).push(t, {
        icon: !1,
        label: !0
      });
    }
  })]));
}
function Wdb() {
  return P_.div({
    id: "inline-edit-gutter-indicator-menu-separator",
    class: "menu-separator",
    style: {
      color: tl(ZJd),
      padding: "4px 0"
    }
  }, P_.div({
    style: {
      borderBottom: `1px solid ${tl(Ixr)}`
    }
  }));
}