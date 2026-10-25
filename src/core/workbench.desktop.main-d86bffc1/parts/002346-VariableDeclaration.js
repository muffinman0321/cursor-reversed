var Oae = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._editor = e, this._contextMenuService = t, this._languageFeaturesService = n, this._instaService = i, this._contextKeyService = o, this._sessionStore = new We(), this._maxStickyLines = Number.MAX_SAFE_INTEGER, this._candidateDefinitionsLength = -1, this._focusDisposableStore = this._register(new on()), this._focusedStickyElementIndex = -1, this._enabled = !1, this._focused = !1, this._positionRevealed = !1, this._onMouseDown = !1, this._endLineNumbers = [], this._mouseTarget = null, this._cursorPositionListener = this._register(new on()), this._onDidChangeStickyScrollHeight = this._register(new be()), this.onDidChangeStickyScrollHeight = this._onDidChangeStickyScrollHeight.event, this._stickyScrollWidget = new AIb(this._editor), this._stickyLineCandidateProvider = new Ygr(this._editor, n, r), this._register(this._stickyScrollWidget), this._register(this._stickyLineCandidateProvider), this._widgetState = zgr.Empty;
    const a = this._stickyScrollWidget.getDomNode();
    this._register(this._editor.onDidChangeConfiguration(l => {
      this._readConfigurationChange(l);
    })), this._register(Yt(a, On.CONTEXT_MENU, async l => {
      this._onContextMenu(Ii(a), l);
    })), this._stickyScrollFocusedContextKey = mn.stickyScrollFocused.bindTo(this._contextKeyService), this._stickyScrollVisibleContextKey = mn.stickyScrollVisible.bindTo(this._contextKeyService);
    const c = this._register(uw(a));
    this._register(c.onDidBlur(l => {
      this._positionRevealed === !1 && a.clientHeight === 0 ? (this._focusedStickyElementIndex = -1, this.focus()) : this._disposeFocusStickyScrollStore();
    })), this._register(c.onDidFocus(l => {
      this.focus();
    })), this._registerMouseListeners(), this._register(Yt(a, On.MOUSE_DOWN, l => {
      this._onMouseDown = !0;
    })), this._register(this._stickyScrollWidget.onDidChangeStickyScrollHeight(l => {
      this._onDidChangeStickyScrollHeight.fire(l);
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
  static get(e) {
    return e.getContribution(Oae.ID);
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
    this._stickyScrollFocusedContextKey.get() !== !0 && (this._focused = !0, this._focusDisposableStore.value = new We(), this._stickyScrollFocusedContextKey.set(!0), this._focusedStickyElementIndex = this._stickyScrollWidget.lineNumbers.length - 1, this._stickyScrollWidget.focusLineWithIndex(this._focusedStickyElementIndex));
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
  _focusNav(e) {
    this._focusedStickyElementIndex = e ? this._focusedStickyElementIndex + 1 : this._focusedStickyElementIndex - 1, this._stickyScrollWidget.focusLineWithIndex(this._focusedStickyElementIndex);
  }
  goToFocused() {
    const e = this._stickyScrollWidget.lineNumbers;
    this._disposeFocusStickyScrollStore(), this._revealPosition({
      lineNumber: e[this._focusedStickyElementIndex],
      column: 1
    });
  }
  _revealPosition(e) {
    this._reveaInEditor(e, () => this._editor.revealPosition(e));
  }
  _revealLineInCenterIfOutsideViewport(e) {
    this._reveaInEditor(e, () => this._editor.revealLineInCenterIfOutsideViewport(e.lineNumber, 0));
  }
  _reveaInEditor(e, t) {
    this._focused && this._disposeFocusStickyScrollStore(), this._positionRevealed = !0, t(), this._editor.setSelection(_t.fromPositions(e)), this._editor.focus();
  }
  _registerMouseListeners() {
    const e = this._register(new We()),
      t = this._register(new o9t(this._editor, {
        extractLineNumberFromMouseEvent: a => {
          const c = this._stickyScrollWidget.getEditorPositionFromNode(a.target.element);
          return c ? c.lineNumber : 0;
        }
      })),
      n = a => {
        if (!this._editor.hasModel() || a.target.type !== 12 || a.target.detail !== this._stickyScrollWidget.getId()) return null;
        const c = a.target.element;
        if (!c || c.innerText !== c.innerHTML) return null;
        const l = this._stickyScrollWidget.getEditorPositionFromNode(c);
        return l ? {
          range: new _t(l.lineNumber, l.column, l.lineNumber, l.column + c.innerText.length),
          textElement: c
        } : null;
      },
      i = this._stickyScrollWidget.getDomNode();
    this._register(Xp(i, On.CLICK, a => {
      if (a.ctrlKey || a.altKey || a.metaKey || !a.leftButton) return;
      if (a.shiftKey) {
        const h = this._stickyScrollWidget.getLineIndexFromChildDomNode(a.target);
        if (h === null) return;
        const p = new Yn(this._endLineNumbers[h], 1);
        this._revealLineInCenterIfOutsideViewport(p);
        return;
      }
      if (this._stickyScrollWidget.isInFoldingIconDomNode(a.target)) {
        const h = this._stickyScrollWidget.getLineNumberFromChildDomNode(a.target);
        this._toggleFoldingRegionForLine(h);
        return;
      }
      if (!this._stickyScrollWidget.isInStickyLine(a.target)) return;
      let u = this._stickyScrollWidget.getEditorPositionFromNode(a.target);
      if (!u) {
        const h = this._stickyScrollWidget.getLineNumberFromChildDomNode(a.target);
        if (h === null) return;
        u = new Yn(h, 1);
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
    rn.addEventListener(On.MOUSE_MOVE, r), rn.addEventListener(On.KEY_DOWN, s), rn.addEventListener(On.KEY_UP, o), this._register(en(() => {
      rn.removeEventListener(On.MOUSE_MOVE, r), rn.removeEventListener(On.KEY_DOWN, s), rn.removeEventListener(On.KEY_UP, o);
    })), this._register(t.onMouseMoveOrRelevantKeyDown(([a, c]) => {
      const l = n(a);
      if (!l || !a.hasTriggerModifier || !this._editor.hasModel()) {
        e.clear();
        return;
      }
      const {
        range: u,
        textElement: h
      } = l;
      if (!u.equalsRange(this._stickyRangeProjectedOnEditor)) this._stickyRangeProjectedOnEditor = u, e.clear();else if (h.style.textDecoration === "underline") return;
      const p = new So();
      e.add(en(() => p.dispose(!0)));
      let g;
      s8e(this._languageFeaturesService.definitionProvider, this._editor.getModel(), new Yn(u.startLineNumber, u.startColumn + 1), !1, p.token).then(f => {
        if (!p.token.isCancellationRequested) if (f.length !== 0) {
          this._candidateDefinitionsLength = f.length;
          const v = h;
          g !== v ? (e.clear(), g = v, g.style.textDecoration = "underline", e.add(en(() => {
            g.style.textDecoration = "none";
          }))) : g || (g = v, g.style.textDecoration = "underline", e.add(en(() => {
            g.style.textDecoration = "none";
          })));
        } else e.clear();
      });
    })), this._register(t.onCancel(() => {
      e.clear();
    })), this._register(t.onExecute(async a => {
      if (a.target.type !== 12 || a.target.detail !== this._stickyScrollWidget.getId()) return;
      const c = this._stickyScrollWidget.getEditorPositionFromNode(a.target.element);
      c && (!this._editor.hasModel() || !this._stickyRangeProjectedOnEditor || (this._candidateDefinitionsLength > 1 && (this._focused && this._disposeFocusStickyScrollStore(), this._revealPosition({
        lineNumber: c.lineNumber,
        column: 1
      })), this._instaService.invokeFunction(s5u, a, this._editor, {
        uri: this._editor.getModel().uri,
        range: this._stickyRangeProjectedOnEditor
      })));
    })), this._register(Xp(i, On.MOUSE_DOWN, a => {
      if (this._clickHandler) {
        const c = this._stickyScrollWidget.getLineNumberFromChildDomNode(a.target);
        c !== null && (this._clickHandler(a, c), a.preventDefault(), a.stopPropagation());
        return;
      }
    }));
  }
  _onContextMenu(e, t) {
    const n = new sb(e, t);
    this._contextMenuService.showContextMenu({
      menuId: Le.StickyScrollContext,
      getAnchor: () => n
    });
  }
  _onMouseMoveOrKeyDown(e) {
    if (!e.shiftKey || !this._mouseTarget || !cu(this._mouseTarget)) return;
    const t = this._stickyScrollWidget.getLineIndexFromChildDomNode(this._mouseTarget);
    t === null || this._showEndForLine === t || (this._showEndForLine = t, this._renderStickyScroll());
  }
  _toggleFoldingRegionForLine(e) {
    if (!this._foldingModel || e === null) return;
    const t = this._stickyScrollWidget.getRenderedStickyLine(e),
      n = t?.foldingIcon;
    if (!n) return;
    Pqo(this._foldingModel, 1, [e]), n.isCollapsed = !n.isCollapsed;
    const i = (n.isCollapsed ? this._editor.getTopForLineNumber(n.foldingEndLine) : this._editor.getTopForLineNumber(n.foldingStartLine)) - this._editor.getOption(68) * t.index + 1;
    this._editor.setScrollTop(i), this._renderStickyScroll(e);
  }
  _readConfiguration() {
    const e = this._editor.getOption(120);
    if (e.enabled === !1) {
      this._editor.removeOverlayWidget(this._stickyScrollWidget), this._resetState(), this._sessionStore.clear(), this._cursorPositionListener.clear(), this._enabled = !1;
      return;
    } else e.enabled && !this._enabled && (this._editor.addOverlayWidget(this._stickyScrollWidget), this._sessionStore.add(this._editor.onDidScrollChange(n => {
      n.scrollTopChanged && (this._showEndForLine = void 0, this._renderStickyScroll());
    })), this._sessionStore.add(this._editor.onDidLayoutChange(() => this._onDidResize())), this._sessionStore.add(this._editor.onDidChangeModelTokens(n => this._onTokensChange(n))), this._sessionStore.add(this._stickyLineCandidateProvider.onDidChangeStickyScroll(() => {
      this._showEndForLine = void 0, this._renderStickyScroll();
    })), this._enabled = !0);
    this._editor.getOption(69).renderType === 2 ? this._cursorPositionListener.value || (this._cursorPositionListener.value = this._editor.onDidChangeCursorPosition(n => {
      this._positionLineNumber !== n.position.lineNumber && (this._positionLineNumber = n.position.lineNumber, this._showEndForLine = void 0, this._renderStickyScroll(0));
    })) : this._cursorPositionListener.value && this._cursorPositionListener.clear();
  }
  _readConfigurationChange(e) {
    (e.hasChanged(120) || e.hasChanged(74) || e.hasChanged(68) || e.hasChanged(115) || e.hasChanged(69)) && this._readConfiguration(), (e.hasChanged(69) || e.hasChanged(45) || e.hasChanged(115)) && this._renderStickyScroll(0);
  }
  _needsUpdate(e) {
    const t = this._stickyScrollWidget.getCurrentLines();
    for (const n of t) for (const i of e.ranges) if (n >= i.fromLineNumber && n <= i.toLineNumber) return !0;
    return !1;
  }
  _onTokensChange(e) {
    this._needsUpdate(e) && this._renderStickyScroll(0);
  }
  _onDidResize() {
    const t = this._editor.getLayoutInfo().height / this._editor.getOption(68);
    this._maxStickyLines = Math.round(t * .25), this._renderStickyScroll(0);
  }
  async _renderStickyScroll(e) {
    const t = this._editor.getModel();
    if (!t || t.isTooLargeForTokenization()) {
      this._resetState();
      return;
    }
    const n = this._updateAndGetMinRebuildFromLine(e),
      i = this._stickyLineCandidateProvider.getVersionId();
    if (i === void 0 || i === t.getVersionId()) if (!this._focused) await this._updateState(n);else if (this._focusedStickyElementIndex === -1) await this._updateState(n), this._focusedStickyElementIndex = this._stickyScrollWidget.lineNumberCount - 1, this._focusedStickyElementIndex !== -1 && this._stickyScrollWidget.focusLineWithIndex(this._focusedStickyElementIndex);else {
      const s = this._stickyScrollWidget.lineNumbers[this._focusedStickyElementIndex];
      await this._updateState(n), this._stickyScrollWidget.lineNumberCount === 0 ? this._focusedStickyElementIndex = -1 : (this._stickyScrollWidget.lineNumbers.includes(s) || (this._focusedStickyElementIndex = this._stickyScrollWidget.lineNumberCount - 1), this._stickyScrollWidget.focusLineWithIndex(this._focusedStickyElementIndex));
    }
  }
  _updateAndGetMinRebuildFromLine(e) {
    if (e !== void 0) {
      const t = this._minRebuildFromLine !== void 0 ? this._minRebuildFromLine : 1 / 0;
      this._minRebuildFromLine = Math.min(e, t);
    }
    return this._minRebuildFromLine;
  }
  async _updateState(e) {
    this._minRebuildFromLine = void 0, this._foldingModel = (await T9.get(this._editor)?.getFoldingModel()) ?? void 0, this._widgetState = this.findScrollWidgetState();
    const t = this._widgetState.startLineNumbers.length > 0;
    this._stickyScrollVisibleContextKey.set(t), this._stickyScrollWidget.setState(this._widgetState, this._foldingModel, e);
  }
  async _resetState() {
    this._minRebuildFromLine = void 0, this._foldingModel = void 0, this._positionLineNumber = void 0, this._widgetState = zgr.Empty, this._stickyScrollVisibleContextKey.set(!1), this._stickyScrollWidget.setState(void 0, void 0);
  }
  findScrollWidgetState() {
    if (!this._editor.hasModel()) return zgr.Empty;
    const e = this._editor.getModel(),
      t = Math.min(this._maxStickyLines, this._editor.getOption(120).maxLineCount),
      n = this._editor.getScrollTop();
    let i = 0;
    const r = [],
      s = [],
      o = this._editor.getVisibleRanges();
    if (o.length !== 0) {
      const a = new bHn(o[0].startLineNumber, o[o.length - 1].endLineNumber),
        c = this._stickyLineCandidateProvider.getCandidateStickyLinesIntersecting(a);
      for (const l of c) {
        const u = l.startLineNumber,
          h = l.endLineNumber;
        if (e.isValidRange({
          startLineNumber: u,
          endLineNumber: h,
          startColumn: 1,
          endColumn: 1
        }) && h - u > 0) {
          const g = l.top,
            f = g + l.height,
            v = this._editor.getTopForLineNumber(u) - n,
            b = this._editor.getBottomForLineNumber(h) - n;
          if (g > v && g <= b && (r.push(u), s.push(h + 1), f > b && (i = b - f)), r.length === t) break;
        }
      }
    }
    return this._endLineNumbers = s, new zgr(r, s, i, this._showEndForLine);
  }
  hijackOnClickItem(e) {
    return this._clickHandler = e, {
      dispose: () => {
        this._clickHandler = void 0;
      }
    };
  }
  dispose() {
    super.dispose(), this._sessionStore.dispose();
  }
};
Oae.ID = "store.contrib.stickyScrollController", Oae = re([C(1, Jo), C(2, sl), C(3, wt), C(4, bC), C(5, Cee), C(6, Tn)], Oae), I(), ii(), Yfe(), ut(), oc(), HP();
var yHn = Nt("inlineEdit.originalBackground", pa(kY, .2), k(1361, null), !0),
  JDp = Nt("inlineEdit.modifiedBackground", pa(fue, .3), k(1362, null), !0),
  pvC = Nt("inlineEdit.originalChangedLineBackground", pa(kY, .8), k(1363, null), !0),
  PIb = Nt("inlineEdit.originalChangedTextBackground", pa(kY, .8), k(1364, null), !0),
  LIb = Nt("inlineEdit.modifiedChangedLineBackground", {
    light: pa(Nbn, .7),
    dark: pa(Nbn, .7),
    hcDark: Nbn,
    hcLight: Nbn
  }, k(1365, null), !0),
  NIb = Nt("inlineEdit.modifiedChangedTextBackground", pa(fue, .7), k(1366, null), !0),
  OIb = Nt("inlineEdit.gutterIndicator.primaryForeground", vue, k(1367, null)),
  xQt = Nt("inlineEdit.gutterIndicator.primaryBorder", pee, k(1368, null)),
  FIb = Nt("inlineEdit.gutterIndicator.primaryBackground", {
    light: pa(xQt, .5),
    dark: pa(xQt, .4),
    hcDark: pa(xQt, .4),
    hcLight: pa(xQt, .5)
  }, k(1369, null)),
  BIb = Nt("inlineEdit.gutterIndicator.secondaryForeground", eos, k(1370, null)),
  ePp = Nt("inlineEdit.gutterIndicator.secondaryBorder", nBt, k(1371, null)),
  UIb = Nt("inlineEdit.gutterIndicator.secondaryBackground", ePp, k(1372, null)),
  $Ib = Nt("inlineEdit.gutterIndicator.successfulForeground", vue, k(1373, null)),
  tPp = Nt("inlineEdit.gutterIndicator.successfulBorder", pee, k(1374, null)),
  HIb = Nt("inlineEdit.gutterIndicator.successfulBackground", tPp, k(1375, null)),
  WIb = Nt("inlineEdit.gutterIndicator.background", {
    hcDark: pa("tab.inactiveBackground", .5),
    hcLight: pa("tab.inactiveBackground", .5),
    dark: pa("tab.inactiveBackground", .5),
    light: "#5f5f5f18"
  }, k(1376, null)),
  SHn = Nt("inlineEdit.originalBorder", {
    light: kY,
    dark: kY,
    hcDark: kY,
    hcLight: kY
  }, k(1377, null)),
  kHn = Nt("inlineEdit.modifiedBorder", {
    light: g2(fue, .6),
    dark: fue,
    hcDark: fue,
    hcLight: fue
  }, k(1378, null)),
  GIb = Nt("inlineEdit.tabWillAcceptModifiedBorder", {
    light: g2(kHn, 0),
    dark: g2(kHn, 0),
    hcDark: g2(kHn, 0),
    hcLight: g2(kHn, 0)
  }, k(1379, null)),
  jIb = Nt("inlineEdit.tabWillAcceptOriginalBorder", {
    light: g2(SHn, 0),
    dark: g2(SHn, 0),
    hcDark: g2(SHn, 0),
    hcLight: g2(SHn, 0)
  }, k(1380, null));
function wHn(e) {
  return e.map(t => t === pQ.Accept ? GIb : kHn);
}
function Xgr(e) {
  return e.map(t => t === pQ.Accept ? jIb : SHn);
}
function Jye(e, t) {
  let n;
  typeof e == "string" ? n = dzo(e, t) : n = e.map((r, s) => dzo(r, t).read(s));
  const i = dzo(Fh, t);
  return n.map((r, s) => r.makeOpaque(i.read(s)));
}
function dzo(e, t) {
  return Kfe({
    owner: {
      observeColor: e
    },
    equalsFn: (n, i) => n.equals(i)
  }, t.onDidColorThemeChange, () => {
    const n = t.getColorTheme().getColor(e);
    if (!n) throw new ld(`Missing color: ${e}`);
    return n;
  });
}
I(), Jt(), g0e(), br(), HT(), Ya(), qn(), Ls(), Qt(), mm(), uR(), ya(), rr(), tG(), Due(), Av();
function Zgr(e, t, n) {
  e.layoutInfo.read(n), e.value.read(n);
  const i = e.model.read(n);
  if (!i) return 0;
  let r = 0;
  e.scrollTop.read(n);
  for (let o = t.startLineNumber; o < t.endLineNumberExclusive; o++) {
    const a = i.getLineMaxColumn(o);
    let c = e.editor.getOffsetForColumn(o, a);
    if (c === -1) {
      const l = e.editor.getOption(52).typicalHalfwidthCharacterWidth;
      c = a * l;
    }
    r = Math.max(r, c);
  }
  const s = t.mapToLineArray(o => i.getLineContent(o));
  return r < 5 && s.some(o => o.length > 0) && i.uri.scheme !== "file" && console.error("unexpected width"), r;
}
function VIb(e, t, n) {
  return e.layoutInfo.read(n), e.value.read(n), e.model.read(n) ? (e.scrollTop.read(n), e.editor.getOffsetForColumn(t.lineNumber, t.column)) : 0;
}
function hzo(e, t, n, i) {
  const r = i.getModel();
  if (!r) return {
    prefixTrim: 0,
    prefixLeftOffset: 0
  };
  const s = e.map(h => h.isSingleLine() ? h.startColumn - 1 : 0),
    o = t.mapToLineArray(h => pCi(r.getLineContent(h))),
    a = n.filter(h => h !== "").map(h => pCi(h)),
    c = Math.min(...s, ...o, ...a);
  let l;
  if (r.getLineIndentColumn(t.startLineNumber) >= c + 1) l = i.getOffsetForColumn(t.startLineNumber, c + 1);else if (n.length > 0) l = nPp(n[0].slice(0, c), i, r);else return {
    prefixTrim: 0,
    prefixLeftOffset: 0
  };
  return {
    prefixTrim: c,
    prefixLeftOffset: l
  };
}
function nPp(e, t, n) {
  const i = t.getOption(52).typicalHalfwidthCharacterWidth,
    r = n.getOptions().tabSize * i,
    s = e.split("	").length - 1;
  return (e.length - s) * i + s * r;
}
var qIb = class JZm {
  constructor(t) {
    this.scheme = t;
  }
  getUniqueUri() {
    return Ae.from({
      scheme: this.scheme,
      path: new Date().toString() + String(JZm._modelId++)
    });
  }
};
qIb._modelId = 0;
function zIb(e, t) {
  const n = [];
  for (const i of e) {
    const r = t.mapRange(i.modifiedRange);
    n.push(new FV(i.originalRange, r));
  }
  return n;
}
function pzo(...e) {
  return e.filter(t => typeof t == "string").join(" ");
}
function KIb(e, t) {
  return new _t(t.lineNumber, t.column + e.start, t.lineNumber, t.column + e.endExclusive);
}
function YIb(e, t) {
  const n = ry(e),
    i = [],
    r = i6c(t.mapToLineArray(s => W4g(n[s - 1])), b5);
  return t.forEach(s => {
    i.push(new FE(KIb(new Oh(0, r), new Yn(s, 1)), ""));
  }), new wee(i);
}
var mzo = class {
  constructor() {
    this._data = "";
  }
  moveTo(e) {
    return this._data += `M ${e.x} ${e.y} `, this;
  }
  lineTo(e) {
    return this._data += `L ${e.x} ${e.y} `, this;
  }
  curveTo(e, t) {
    return this._data += `Q ${e.x} ${e.y} ${t.x} ${t.y} `, this;
  }
  curveTo2(e, t, n) {
    return this._data += `C ${e.x} ${e.y} ${t.x} ${t.y} ${n.x} ${n.y} `, this;
  }
  build() {
    return this._data;
  }
};
function Xst(e) {
  const t = v9e(void 0, (n, i) => e.read(n) || i);
  return O3({
    debugName: () => `${e.debugName}.mapOutFalsy`
  }, n => {
    if (t.read(n), !!e.read(n)) return t;
  });
}
function Zst(e) {
  return {
    left: Os(t => e(t).left),
    top: Os(t => e(t).top),
    width: Os(t => e(t).right - e(t).left),
    height: Os(t => e(t).bottom - e(t).top)
  };
}
I(), Jt(), tg(), NE(), g0e(), Si(), Ya(), qn(), Ar(), ut(), wi(), dn(), yu(), ao(), oc(), O1i();
var gzo = class {
  constructor(e, t, n, i, r, s) {
    this._model = e, this._close = t, this._editorObs = n, this._contextKeyService = i, this._keybindingService = r, this._commandService = s, this._inlineEditsShowCollapsed = this._editorObs.getOption(64).map(o => o.edits.showCollapsed);
  }
  toDisposableLiveElement() {
    return this._createHoverContent().toDisposableLiveElement();
  }
  _createHoverContent() {
    const e = Qo("active", void 0),
      t = u => ({
        title: u.title,
        icon: u.icon,
        keybinding: typeof u.commandId == "string" ? this._getKeybinding(u.commandArgs ? void 0 : u.commandId) : Os(h => typeof u.commandId == "string" ? void 0 : this._getKeybinding(u.commandArgs ? void 0 : u.commandId.read(h)).read(h)),
        isActive: e.map(h => h === u.id),
        onHoverChange: h => e.set(h ? u.id : void 0, void 0),
        onAction: () => (this._close(!0), this._commandService.executeCommand(typeof u.commandId == "string" ? u.commandId : u.commandId.get(), ...(u.commandArgs ?? [])))
      }),
      n = ZIb(this._model.displayName),
      i = AQt(t({
        id: "gotoAndAccept",
        title: `${k(1354, null)} / ${k(1355, null)}`,
        icon: this._model.tabAction.map(u => u === pQ.Accept ? Oe.check : Oe.arrowRight),
        commandId: this._model.tabAction.map(u => u === pQ.Accept ? t9t : Ahs)
      })),
      r = AQt(t({
        id: "reject",
        title: k(1356, null),
        icon: Oe.close,
        commandId: Rhs
      })),
      s = this._model.extensionCommands.map((u, h) => AQt(t({
        id: u.id + "_" + h,
        title: u.title,
        icon: Oe.symbolEvent,
        commandId: u.id,
        commandArgs: u.arguments
      }))),
      o = this._inlineEditsShowCollapsed.map(u => AQt(t(u ? {
        id: "showExpanded",
        title: k(1357, null),
        icon: Oe.expandAll,
        commandId: N1i
      } : {
        id: "showCollapsed",
        title: k(1358, null),
        icon: Oe.collapseAll,
        commandId: N1i
      }))),
      a = AQt(t({
        id: "settings",
        title: k(1359, null),
        icon: Oe.gear,
        commandId: "workbench.action.openSettings",
        commandArgs: ["@tag:nextEditSuggestions"]
      })),
      c = this._model.action ? [this._model.action] : [],
      l = c.length > 0 ? QIb(c.map(u => ({
        id: u.id,
        label: u.title,
        enabled: !0,
        run: () => this._commandService.executeCommand(u.id, ...(u.arguments ?? [])),
        class: void 0,
        tooltip: u.tooltip ?? u.title
      })), {
        hoverDelegate: Y5t
      }) : void 0;
    return XIb([n, i, r, o, a, s.length ? iPp() : void 0, ...s, l ? iPp() : void 0, l]);
  }
  _getKeybinding(e) {
    return e ? Yp(this._contextKeyService.onDidChangeContext, () => this._keybindingService.lookupKeybinding(e)) : Nw(void 0);
  }
};
gzo = re([C(3, Tn), C(4, Yr), C(5, Wn)], gzo);
function XIb(e) {
  return Qg.div({
    class: "content",
    style: {
      margin: 4,
      minWidth: 150
    }
  }, e);
}
function ZIb(e) {
  return Qg.div({
    class: "header",
    style: {
      color: Ps(OWc),
      fontSize: "12px",
      fontWeight: "600",
      padding: "0 10px",
      lineHeight: 26
    }
  }, [e]);
}
function AQt(e) {
  return lee((t, n) => Qg.div({
    class: ["monaco-menu-option", e.isActive?.map(i => i && "active")],
    onmouseenter: () => e.onHoverChange?.(!0),
    onmouseleave: () => e.onHoverChange?.(!1),
    onclick: e.onAction,
    onkeydown: i => {
      i.key === "Enter" && e.onAction?.();
    },
    tabIndex: 0,
    style: {
      borderRadius: 3
    }
  }, [Qg.elem("span", {
    style: {
      fontSize: 16,
      display: "flex"
    }
  }, [Ft.isThemeIcon(e.icon) ? D5(e.icon) : e.icon.map(i => D5(i))]), Qg.elem("span", {}, [e.title]), Qg.div({
    style: {
      marginLeft: "auto",
      opacity: "0.6"
    },
    ref: i => {
      const r = n.add(new Cve(i, dp, {
        disableTitle: !0,
        ...khs
      }));
      n.add(Kc(s => {
        r.set(e.keybinding.read(s));
      }));
    }
  })]));
}
function QIb(e, t) {
  return lee((n, i) => Qg.div({
    class: ["action-widget-action-bar"],
    style: {
      padding: "0 10px"
    }
  }, [Qg.div({
    ref: r => {
      i.add(new pm(r, t)).push(e, {
        icon: !1,
        label: !0
      });
    }
  })]));
}
function iPp() {
  return Qg.div({
    id: "inline-edit-gutter-indicator-menu-separator",
    class: "menu-separator",
    style: {
      color: Ps(sjc),
      padding: "4px 0"
    }
  }, Qg.div({
    style: {
      borderBottom: `1px solid ${Ps(Dbn)}`
    }
  }));
}