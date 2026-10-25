function m5u(e) {
  const t = e.target;
  return !!t && t.type === 6 && t.detail.injectedText?.options.attachedData === Ths;
}
var g5u = W({
    "hoverColorPicker.js"() {
      "use strict";

      I(), e9t();
    }
  }),
  IHi,
  FI,
  nLe = W({
    "contentHoverController.js"() {
      "use strict";

      I(), L1i(), we(), nt(), U1i(), ao(), gn(), H1i(), J8v(), EHi(), Ct(), g5u(), Hr(), IHi = !1, FI = class extends Ee {
        constructor(e, t, n) {
          super(), this._editor = e, this._instantiationService = t, this._keybindingService = n, this._onHoverContentsChanged = this._register(new be()), this.onHoverContentsChanged = this._onHoverContentsChanged.event, this.shouldKeepOpenOnEditorMouseMoveOrLeave = !1, this._listenersStore = new We(), this._isMouseDown = !1, this._reactToEditorMouseMoveRunner = this._register(new sc(() => {
            this._mouseMoveEvent && this._reactToEditorMouseMove(this._mouseMoveEvent);
          }, 0)), this._hookListeners(), this._register(this._editor.onDidChangeConfiguration(i => {
            i.hasChanged(62) && (this._unhookListeners(), this._hookListeners());
          }));
        }
        static get(e) {
          return e.getContribution(FI.ID);
        }
        _hookListeners() {
          const e = this._editor.getOption(62);
          this._hoverSettings = {
            enabled: e.enabled,
            sticky: e.sticky,
            hidingDelay: e.hidingDelay
          }, e.enabled || this._cancelSchedulerAndHide(), this._listenersStore.add(this._editor.onMouseDown(t => this._onEditorMouseDown(t))), this._listenersStore.add(this._editor.onMouseUp(() => this._onEditorMouseUp())), this._listenersStore.add(this._editor.onMouseMove(t => this._onEditorMouseMove(t))), this._listenersStore.add(this._editor.onKeyDown(t => this._onKeyDown(t))), this._listenersStore.add(this._editor.onMouseLeave(t => this._onEditorMouseLeave(t))), this._listenersStore.add(this._editor.onDidChangeModel(() => this._cancelSchedulerAndHide())), this._listenersStore.add(this._editor.onDidChangeModelContent(() => this._cancelScheduler())), this._listenersStore.add(this._editor.onDidScrollChange(t => this._onEditorScrollChanged(t)));
        }
        _unhookListeners() {
          this._listenersStore.clear();
        }
        _cancelSchedulerAndHide() {
          this._cancelScheduler(), this.hideContentHover();
        }
        _cancelScheduler() {
          this._mouseMoveEvent = void 0, this._reactToEditorMouseMoveRunner.cancel();
        }
        _onEditorScrollChanged(e) {
          (e.scrollTopChanged || e.scrollLeftChanged) && this.hideContentHover();
        }
        _onEditorMouseDown(e) {
          this._isMouseDown = !0, !this._shouldKeepHoverWidgetVisible(e) && this.hideContentHover();
        }
        _shouldKeepHoverWidgetVisible(e) {
          return this._isMouseOnContentHoverWidget(e) || this._isContentWidgetResizing() || m5u(e);
        }
        _isMouseOnContentHoverWidget(e) {
          return this._contentWidget ? $1i(this._contentWidget.getDomNode(), e.event.posx, e.event.posy) : !1;
        }
        _onEditorMouseUp() {
          this._isMouseDown = !1;
        }
        _onEditorMouseLeave(e) {
          this.shouldKeepOpenOnEditorMouseMoveOrLeave || (this._cancelScheduler(), this._shouldKeepHoverWidgetVisible(e)) || IHi || this.hideContentHover();
        }
        _shouldKeepCurrentHover(e) {
          const t = this._contentWidget;
          if (!t) return !1;
          const n = this._hoverSettings.sticky,
            i = (l, u) => {
              const h = this._isMouseOnContentHoverWidget(l);
              return u && h;
            },
            r = l => {
              const u = t.isColorPickerVisible,
                h = this._isMouseOnContentHoverWidget(l),
                p = u && h,
                g = u && this._isMouseDown;
              return p || g;
            },
            s = (l, u) => {
              const h = l.event.browserEvent.view;
              return h ? u && t.containsNode(h.document.activeElement) && !h.getSelection()?.isCollapsed : !1;
            },
            o = t.isFocused,
            a = t.isResizing,
            c = this._hoverSettings.sticky && t.isVisibleFromKeyboard;
          return this.shouldKeepOpenOnEditorMouseMoveOrLeave || o || a || c || i(e, n) || r(e) || s(e, n);
        }
        _onEditorMouseMove(e) {
          if (this._mouseMoveEvent = e, this._shouldKeepCurrentHover(e)) {
            this._reactToEditorMouseMoveRunner.cancel();
            return;
          }
          if (this._shouldRescheduleHoverComputation()) {
            this._reactToEditorMouseMoveRunner.isScheduled() || this._reactToEditorMouseMoveRunner.schedule(this._hoverSettings.hidingDelay);
            return;
          }
          this._reactToEditorMouseMove(e);
        }
        _shouldRescheduleHoverComputation() {
          const e = this._hoverSettings.hidingDelay;
          return (this._contentWidget?.isVisible ?? !1) && this._hoverSettings.sticky && e > 0;
        }
        _reactToEditorMouseMove(e) {
          this._hoverSettings.enabled && this._getOrCreateContentWidget().showsOrWillShow(e) || IHi || this.hideContentHover();
        }
        _onKeyDown(e) {
          if (!this._contentWidget) return;
          const t = this._isPotentialKeyboardShortcut(e),
            n = this._isModifierKeyPressed(e);
          t || n || this._contentWidget.isFocused && e.keyCode === ve.Tab || this.hideContentHover();
        }
        _isPotentialKeyboardShortcut(e) {
          if (!this._editor.hasModel() || !this._contentWidget) return !1;
          const t = this._keybindingService.softDispatch(e, this._editor.getDomNode()),
            n = t.kind === 1,
            i = t.kind === 2 && (t.commandId === Ehs || t.commandId === cvt || t.commandId === lvt) && this._contentWidget.isVisible;
          return n || i;
        }
        _isModifierKeyPressed(e) {
          return e.keyCode === ve.Ctrl || e.keyCode === ve.Alt || e.keyCode === ve.Meta || e.keyCode === ve.Shift;
        }
        hideContentHover() {
          IHi || Oue.dropDownVisible || this._contentWidget?.hide();
        }
        _getOrCreateContentWidget() {
          return this._contentWidget || (this._contentWidget = this._instantiationService.createInstance(THi, this._editor), this._listenersStore.add(this._contentWidget.onContentsChanged(() => this._onHoverContentsChanged.fire()))), this._contentWidget;
        }
        showContentHover(e, t, n, i) {
          this._getOrCreateContentWidget().startShowingAtRange(e, t, n, i);
        }
        _isContentWidgetResizing() {
          return this._contentWidget?.widget.isResizing || !1;
        }
        focusedHoverPartIndex() {
          return this._getOrCreateContentWidget().focusedHoverPartIndex();
        }
        doesHoverAtIndexSupportVerbosityAction(e, t) {
          return this._getOrCreateContentWidget().doesHoverAtIndexSupportVerbosityAction(e, t);
        }
        updateHoverVerbosityLevel(e, t, n) {
          this._getOrCreateContentWidget().updateHoverVerbosityLevel(e, t, n);
        }
        focus() {
          this._contentWidget?.focus();
        }
        focusHoverPartWithIndex(e) {
          this._contentWidget?.focusHoverPartWithIndex(e);
        }
        scrollUp() {
          this._contentWidget?.scrollUp();
        }
        scrollDown() {
          this._contentWidget?.scrollDown();
        }
        scrollLeft() {
          this._contentWidget?.scrollLeft();
        }
        scrollRight() {
          this._contentWidget?.scrollRight();
        }
        pageUp() {
          this._contentWidget?.pageUp();
        }
        pageDown() {
          this._contentWidget?.pageDown();
        }
        goToTop() {
          this._contentWidget?.goToTop();
        }
        goToBottom() {
          this._contentWidget?.goToBottom();
        }
        getWidgetContent() {
          return this._contentWidget?.getWidgetContent();
        }
        getAccessibleWidgetContent() {
          return this._contentWidget?.getAccessibleWidgetContent();
        }
        getAccessibleWidgetContentAtIndex(e) {
          return this._contentWidget?.getAccessibleWidgetContentAtIndex(e);
        }
        get isColorPickerVisible() {
          return this._contentWidget?.isColorPickerVisible;
        }
        get isHoverVisible() {
          return this._contentWidget?.isVisible;
        }
        dispose() {
          super.dispose(), this._unhookListeners(), this._listenersStore.dispose(), this._contentWidget?.dispose();
        }
      }, FI.ID = "editor.contrib.contentHover", FI = re([C(1, wt), C(2, Yr)], FI);
    }
  }),
  Det,
  AWt,
  gXs = W({
    "findDecorations.js"() {
      "use strict";

      I(), rr(), Ab(), Av(), oc(), us(), Det = class Gxe {
        constructor(t) {
          this._editor = t, this._decorations = [], this._overviewRulerApproximateDecorations = [], this._findScopeDecorationIds = [], this._rangeHighlightDecorationId = null, this._highlightedDecorationId = null, this._startPosition = this._editor.getPosition();
        }
        dispose() {
          this._editor.removeDecorations(this._allDecorations()), this._decorations = [], this._overviewRulerApproximateDecorations = [], this._findScopeDecorationIds = [], this._rangeHighlightDecorationId = null, this._highlightedDecorationId = null;
        }
        reset() {
          this._decorations = [], this._overviewRulerApproximateDecorations = [], this._findScopeDecorationIds = [], this._rangeHighlightDecorationId = null, this._highlightedDecorationId = null;
        }
        getCount() {
          return this._decorations.length;
        }
        getFindScope() {
          return this._findScopeDecorationIds[0] ? this._editor.getModel().getDecorationRange(this._findScopeDecorationIds[0]) : null;
        }
        getFindScopes() {
          if (this._findScopeDecorationIds.length) {
            const t = this._findScopeDecorationIds.map(n => this._editor.getModel().getDecorationRange(n)).filter(n => !!n);
            if (t.length) return t;
          }
          return null;
        }
        getStartPosition() {
          return this._startPosition;
        }
        setStartPosition(t) {
          this._startPosition = t, this.setCurrentFindMatch(null);
        }
        _getDecorationIndex(t) {
          const n = this._decorations.indexOf(t);
          return n >= 0 ? n + 1 : 1;
        }
        getDecorationRangeAt(t) {
          const n = t < this._decorations.length ? this._decorations[t] : null;
          return n ? this._editor.getModel().getDecorationRange(n) : null;
        }
        getCurrentMatchesPosition(t) {
          const n = this._editor.getModel().getDecorationsInRange(t);
          for (const i of n) {
            const r = i.options;
            if (r === Gxe._FIND_MATCH_DECORATION || r === Gxe._CURRENT_FIND_MATCH_DECORATION) return this._getDecorationIndex(i.id);
          }
          return 0;
        }
        setCurrentFindMatch(t) {
          let n = null,
            i = 0;
          if (t) for (let r = 0, s = this._decorations.length; r < s; r++) {
            const o = this._editor.getModel().getDecorationRange(this._decorations[r]);
            if (t.equalsRange(o)) {
              n = this._decorations[r], i = r + 1;
              break;
            }
          }
          return (this._highlightedDecorationId !== null || n !== null) && this._editor.changeDecorations(r => {
            if (this._highlightedDecorationId !== null && (r.changeDecorationOptions(this._highlightedDecorationId, Gxe._FIND_MATCH_DECORATION), this._highlightedDecorationId = null), n !== null && (this._highlightedDecorationId = n, r.changeDecorationOptions(this._highlightedDecorationId, Gxe._CURRENT_FIND_MATCH_DECORATION)), this._rangeHighlightDecorationId !== null && (r.removeDecoration(this._rangeHighlightDecorationId), this._rangeHighlightDecorationId = null), n !== null) {
              let s = this._editor.getModel().getDecorationRange(n);
              if (s.startLineNumber !== s.endLineNumber && s.endColumn === 1) {
                const o = s.endLineNumber - 1,
                  a = this._editor.getModel().getLineMaxColumn(o);
                s = new _t(s.startLineNumber, s.startColumn, o, a);
              }
              this._rangeHighlightDecorationId = r.addDecoration(s, Gxe._RANGE_HIGHLIGHT_DECORATION);
            }
          }), i;
        }
        set(t, n) {
          this._editor.changeDecorations(i => {
            let r = Gxe._FIND_MATCH_DECORATION;
            const s = [];
            if (t.length > 1e3) {
              r = Gxe._FIND_MATCH_NO_OVERVIEW_DECORATION;
              const a = this._editor.getModel().getLineCount(),
                l = this._editor.getLayoutInfo().height / a,
                u = Math.max(2, Math.ceil(3 / l));
              let h = t[0].range.startLineNumber,
                p = t[0].range.endLineNumber;
              for (let g = 1, f = t.length; g < f; g++) {
                const v = t[g].range;
                p + u >= v.startLineNumber ? v.endLineNumber > p && (p = v.endLineNumber) : (s.push({
                  range: new _t(h, 1, p, 1),
                  options: Gxe._FIND_MATCH_ONLY_OVERVIEW_DECORATION
                }), h = v.startLineNumber, p = v.endLineNumber);
              }
              s.push({
                range: new _t(h, 1, p, 1),
                options: Gxe._FIND_MATCH_ONLY_OVERVIEW_DECORATION
              });
            }
            const o = new Array(t.length);
            for (let a = 0, c = t.length; a < c; a++) o[a] = {
              range: t[a].range,
              options: r
            };
            this._decorations = i.deltaDecorations(this._decorations, o), this._overviewRulerApproximateDecorations = i.deltaDecorations(this._overviewRulerApproximateDecorations, s), this._rangeHighlightDecorationId && (i.removeDecoration(this._rangeHighlightDecorationId), this._rangeHighlightDecorationId = null), this._findScopeDecorationIds.length && (this._findScopeDecorationIds.forEach(a => i.removeDecoration(a)), this._findScopeDecorationIds = []), n?.length && (this._findScopeDecorationIds = n.map(a => i.addDecoration(a, Gxe._FIND_SCOPE_DECORATION)));
          });
        }
        matchBeforePosition(t) {
          if (this._decorations.length === 0) return null;
          for (let n = this._decorations.length - 1; n >= 0; n--) {
            const i = this._decorations[n],
              r = this._editor.getModel().getDecorationRange(i);
            if (!(!r || r.endLineNumber > t.lineNumber)) {
              if (r.endLineNumber < t.lineNumber) return r;
              if (!(r.endColumn > t.column)) return r;
            }
          }
          return this._editor.getModel().getDecorationRange(this._decorations[this._decorations.length - 1]);
        }
        matchAfterPosition(t) {
          if (this._decorations.length === 0) return null;
          for (let n = 0, i = this._decorations.length; n < i; n++) {
            const r = this._decorations[n],
              s = this._editor.getModel().getDecorationRange(r);
            if (!(!s || s.startLineNumber < t.lineNumber)) {
              if (s.startLineNumber > t.lineNumber) return s;
              if (!(s.startColumn < t.column)) return s;
            }
          }
          return this._editor.getModel().getDecorationRange(this._decorations[0]);
        }
        _allDecorations() {
          let t = [];
          return t = t.concat(this._decorations), t = t.concat(this._overviewRulerApproximateDecorations), this._findScopeDecorationIds.length && t.push(...this._findScopeDecorationIds), this._rangeHighlightDecorationId && t.push(this._rangeHighlightDecorationId), t;
        }
      }, Det._CURRENT_FIND_MATCH_DECORATION = Zd.register({
        description: "current-find-match",
        stickiness: 1,
        zIndex: 13,
        className: "currentFindMatch",
        inlineClassName: "currentFindMatchInline",
        showIfCollapsed: !0,
        overviewRuler: {
          color: jS(P9e),
          position: ME.Center
        },
        minimap: {
          color: jS(eBt),
          position: 1
        }
      }), Det._FIND_MATCH_DECORATION = Zd.register({
        description: "find-match",
        stickiness: 1,
        zIndex: 10,
        className: "findMatch",
        inlineClassName: "findMatchInline",
        showIfCollapsed: !0,
        overviewRuler: {
          color: jS(P9e),
          position: ME.Center
        },
        minimap: {
          color: jS(eBt),
          position: 1
        }
      }), Det._FIND_MATCH_NO_OVERVIEW_DECORATION = Zd.register({
        description: "find-match-no-overview",
        stickiness: 1,
        className: "findMatch",
        showIfCollapsed: !0
      }), Det._FIND_MATCH_ONLY_OVERVIEW_DECORATION = Zd.register({
        description: "find-match-only-overview",
        stickiness: 1,
        overviewRuler: {
          color: jS(P9e),
          position: ME.Center
        }
      }), Det._RANGE_HIGHLIGHT_DECORATION = Zd.register({
        description: "find-range-highlight",
        stickiness: 1,
        className: "rangeHighlight",
        isWholeLine: !0
      }), Det._FIND_SCOPE_DECORATION = Zd.register({
        description: "find-scope",
        className: "findScope",
        isWholeLine: !0
      }), AWt = Det;
    }
  }),
  f5u,
  e7v = W({
    "replaceAllCommand.js"() {
      "use strict";

      I(), rr(), f5u = class {
        constructor(e, t, n) {
          this._editorSelection = e, this._ranges = t, this._replaceStrings = n, this._trackedEditorSelectionId = null;
        }
        getEditOperations(e, t) {
          if (this._ranges.length > 0) {
            const n = [];
            for (let s = 0; s < this._ranges.length; s++) n.push({
              range: this._ranges[s],
              text: this._replaceStrings[s]
            });
            n.sort((s, o) => _t.compareRangesUsingStarts(s.range, o.range));
            const i = [];
            let r = n[0];
            for (let s = 1; s < n.length; s++) r.range.endLineNumber === n[s].range.startLineNumber && r.range.endColumn === n[s].range.startColumn ? (r.range = r.range.plusRange(n[s].range), r.text = r.text + n[s].text) : (i.push(r), r = n[s]);
            i.push(r);
            for (const s of i) t.addEditOperation(s.range, s.text);
          }
          this._trackedEditorSelectionId = t.trackSelection(this._editorSelection);
        }
        computeCursorState(e, t) {
          return t.getTrackedSelection(this._trackedEditorSelectionId);
        }
      };
    }
  });
function fXs(e, t) {
  if (e && e[0] !== "") {
    const n = v5u(e, t, "-"),
      i = v5u(e, t, "_");
    return n && !i ? _5u(e, t, "-") : !n && i ? _5u(e, t, "_") : e[0].toUpperCase() === e[0] ? t.toUpperCase() : e[0].toLowerCase() === e[0] ? t.toLowerCase() : Nts(e[0][0]) && t.length > 0 ? t[0].toUpperCase() + t.substr(1) : e[0][0].toUpperCase() !== e[0][0] && t.length > 0 ? t[0].toLowerCase() + t.substr(1) : t;
  } else return t;
}
function v5u(e, t, n) {
  return e[0].indexOf(n) !== -1 && t.indexOf(n) !== -1 && e[0].split(n).length === t.split(n).length;
}
function _5u(e, t, n) {
  const i = t.split(n),
    r = e[0].split(n);
  let s = "";
  return i.forEach((o, a) => {
    s += fXs([r[a]], o) + n;
  }), s.slice(0, -1);
}
var b5u = W({
  "search.js"() {
    "use strict";

    I(), Ls();
  }
});
function y5u(e) {
  if (!e || e.length === 0) return new kLn(null);
  const t = [],
    n = new k5u(e);
  for (let i = 0, r = e.length; i < r; i++) {
    const s = e.charCodeAt(i);
    if (s === Cn.Backslash) {
      if (i++, i >= r) break;
      const o = e.charCodeAt(i);
      switch (o) {
        case Cn.Backslash:
          n.emitUnchanged(i - 1), n.emitStatic("\\", i + 1);
          break;
        case Cn.n:
          n.emitUnchanged(i - 1), n.emitStatic(`
`, i + 1);
          break;
        case Cn.t:
          n.emitUnchanged(i - 1), n.emitStatic("	", i + 1);
          break;
        case Cn.u:
        case Cn.U:
        case Cn.l:
        case Cn.L:
          n.emitUnchanged(i - 1), n.emitStatic("", i + 1), t.push(String.fromCharCode(o));
          break;
      }
      continue;
    }
    if (s === Cn.DollarSign) {
      if (i++, i >= r) break;
      const o = e.charCodeAt(i);
      if (o === Cn.DollarSign) {
        n.emitUnchanged(i - 1), n.emitStatic("$", i + 1);
        continue;
      }
      if (o === Cn.Digit0 || o === Cn.Ampersand) {
        n.emitUnchanged(i - 1), n.emitMatchIndex(0, i + 1, t), t.length = 0;
        continue;
      }
      if (Cn.Digit1 <= o && o <= Cn.Digit9) {
        let a = o - Cn.Digit0;
        if (i + 1 < r) {
          const c = e.charCodeAt(i + 1);
          if (Cn.Digit0 <= c && c <= Cn.Digit9) {
            i++, a = a * 10 + (c - Cn.Digit0), n.emitUnchanged(i - 2), n.emitMatchIndex(a, i + 1, t), t.length = 0;
            continue;
          }
        }
        n.emitUnchanged(i - 1), n.emitMatchIndex(a, i + 1, t), t.length = 0;
        continue;
      }
    }
  }
  return n.finalize();
}