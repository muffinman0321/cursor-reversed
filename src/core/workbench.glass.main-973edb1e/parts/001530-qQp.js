function qQp(t) {
  const e = t.target;
  return !!e && e.type === 6 && e.detail.injectedText?.options.attachedData === bta;
}
var zQp = L({
    "hoverColorPicker.js"() {
      "use strict";

      E(), iui();
    }
  }),
  EXr,
  Q6,
  SEn = L({
    "contentHoverController.js"() {
      "use strict";

      E(), bPr(), Ve(), kt(), CPr(), nu(), Xn(), EPr(), Rgk(), TXr(), qt(), zQp(), Oa(), EXr = !1, Q6 = class extends at {
        constructor(t, e, n) {
          super(), this._editor = t, this._instantiationService = e, this._keybindingService = n, this._onHoverContentsChanged = this._register(new Ze()), this.onHoverContentsChanged = this._onHoverContentsChanged.event, this.shouldKeepOpenOnEditorMouseMoveOrLeave = !1, this._listenersStore = new Pt(), this._isMouseDown = !1, this._reactToEditorMouseMoveRunner = this._register(new Wu(() => {
            this._mouseMoveEvent && this._reactToEditorMouseMove(this._mouseMoveEvent);
          }, 0)), this._hookListeners(), this._register(this._editor.onDidChangeConfiguration(i => {
            i.hasChanged(62) && (this._unhookListeners(), this._hookListeners());
          }));
        }
        static get(t) {
          return t.getContribution(Q6.ID);
        }
        _hookListeners() {
          const t = this._editor.getOption(62);
          this._hoverSettings = {
            enabled: t.enabled,
            sticky: t.sticky,
            hidingDelay: t.hidingDelay
          }, t.enabled || this._cancelSchedulerAndHide(), this._listenersStore.add(this._editor.onMouseDown(e => this._onEditorMouseDown(e))), this._listenersStore.add(this._editor.onMouseUp(() => this._onEditorMouseUp())), this._listenersStore.add(this._editor.onMouseMove(e => this._onEditorMouseMove(e))), this._listenersStore.add(this._editor.onKeyDown(e => this._onKeyDown(e))), this._listenersStore.add(this._editor.onMouseLeave(e => this._onEditorMouseLeave(e))), this._listenersStore.add(this._editor.onDidChangeModel(() => this._cancelSchedulerAndHide())), this._listenersStore.add(this._editor.onDidChangeModelContent(() => this._cancelScheduler())), this._listenersStore.add(this._editor.onDidScrollChange(e => this._onEditorScrollChanged(e)));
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
        _onEditorScrollChanged(t) {
          (t.scrollTopChanged || t.scrollLeftChanged) && this.hideContentHover();
        }
        _onEditorMouseDown(t) {
          this._isMouseDown = !0, !this._shouldKeepHoverWidgetVisible(t) && this.hideContentHover();
        }
        _shouldKeepHoverWidgetVisible(t) {
          return this._isMouseOnContentHoverWidget(t) || this._isContentWidgetResizing() || qQp(t);
        }
        _isMouseOnContentHoverWidget(t) {
          return this._contentWidget ? TPr(this._contentWidget.getDomNode(), t.event.posx, t.event.posy) : !1;
        }
        _onEditorMouseUp() {
          this._isMouseDown = !1;
        }
        _onEditorMouseLeave(t) {
          this.shouldKeepOpenOnEditorMouseMoveOrLeave || (this._cancelScheduler(), this._shouldKeepHoverWidgetVisible(t)) || EXr || this.hideContentHover();
        }
        _shouldKeepCurrentHover(t) {
          const e = this._contentWidget;
          if (!e) return !1;
          const n = this._hoverSettings.sticky,
            i = (c, u) => {
              const d = this._isMouseOnContentHoverWidget(c);
              return u && d;
            },
            r = c => {
              const u = e.isColorPickerVisible,
                d = this._isMouseOnContentHoverWidget(c),
                h = u && d,
                p = u && this._isMouseDown;
              return h || p;
            },
            s = (c, u) => {
              const d = c.event.browserEvent.view;
              return d ? u && e.containsNode(d.document.activeElement) && !d.getSelection()?.isCollapsed : !1;
            },
            o = e.isFocused,
            a = e.isResizing,
            l = this._hoverSettings.sticky && e.isVisibleFromKeyboard;
          return this.shouldKeepOpenOnEditorMouseMoveOrLeave || o || a || l || i(t, n) || r(t) || s(t, n);
        }
        _onEditorMouseMove(t) {
          if (this._mouseMoveEvent = t, this._shouldKeepCurrentHover(t)) {
            this._reactToEditorMouseMoveRunner.cancel();
            return;
          }
          if (this._shouldRescheduleHoverComputation()) {
            this._reactToEditorMouseMoveRunner.isScheduled() || this._reactToEditorMouseMoveRunner.schedule(this._hoverSettings.hidingDelay);
            return;
          }
          this._reactToEditorMouseMove(t);
        }
        _shouldRescheduleHoverComputation() {
          const t = this._hoverSettings.hidingDelay;
          return (this._contentWidget?.isVisible ?? !1) && this._hoverSettings.sticky && t > 0;
        }
        _reactToEditorMouseMove(t) {
          this._hoverSettings.enabled && this._getOrCreateContentWidget().showsOrWillShow(t) || EXr || this.hideContentHover();
        }
        _onKeyDown(t) {
          if (!this._contentWidget) return;
          const e = this._isPotentialKeyboardShortcut(t),
            n = this._isModifierKeyPressed(t);
          e || n || this._contentWidget.isFocused && t.keyCode === Xe.Tab || this.hideContentHover();
        }
        _isPotentialKeyboardShortcut(t) {
          if (!this._editor.hasModel() || !this._contentWidget) return !1;
          const e = this._keybindingService.softDispatch(t, this._editor.getDomNode()),
            n = e.kind === 1,
            i = e.kind === 2 && (e.commandId === yta || e.commandId === D8t || e.commandId === N8t) && this._contentWidget.isVisible;
          return n || i;
        }
        _isModifierKeyPressed(t) {
          return t.keyCode === Xe.Ctrl || t.keyCode === Xe.Alt || t.keyCode === Xe.Meta || t.keyCode === Xe.Shift;
        }
        hideContentHover() {
          EXr || I0e.dropDownVisible || this._contentWidget?.hide();
        }
        _getOrCreateContentWidget() {
          return this._contentWidget || (this._contentWidget = this._instantiationService.createInstance(CXr, this._editor), this._listenersStore.add(this._contentWidget.onContentsChanged(() => this._onHoverContentsChanged.fire()))), this._contentWidget;
        }
        showContentHover(t, e, n, i) {
          this._getOrCreateContentWidget().startShowingAtRange(t, e, n, i);
        }
        _isContentWidgetResizing() {
          return this._contentWidget?.widget.isResizing || !1;
        }
        focusedHoverPartIndex() {
          return this._getOrCreateContentWidget().focusedHoverPartIndex();
        }
        doesHoverAtIndexSupportVerbosityAction(t, e) {
          return this._getOrCreateContentWidget().doesHoverAtIndexSupportVerbosityAction(t, e);
        }
        updateHoverVerbosityLevel(t, e, n) {
          this._getOrCreateContentWidget().updateHoverVerbosityLevel(t, e, n);
        }
        focus() {
          this._contentWidget?.focus();
        }
        focusHoverPartWithIndex(t) {
          this._contentWidget?.focusHoverPartWithIndex(t);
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
        getAccessibleWidgetContentAtIndex(t) {
          return this._contentWidget?.getAccessibleWidgetContentAtIndex(t);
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
      }, Q6.ID = "editor.contrib.contentHover", Q6 = Ae([F(1, _n), F(2, Nl)], Q6);
    }
  }),
  eCe,
  VQp,
  IXr = L({
    "contextmenu.js"() {
      "use strict";

      E(), qn(), xz(), gu(), ba(), Oa(), Ve(), Ri(), Fd(), hf(), Lt(), ss(), Vi(), wg(), nu(), ur(), wr(), eCe = class {
        constructor(t, e, n, i, r, s, o, a) {
          this._contextMenuService = e, this._contextViewService = n, this._contextKeyService = i, this._keybindingService = r, this._menuService = s, this._configurationService = o, this._workspaceContextService = a, this._toDispose = new Pt(), this._contextMenuIsBeingShownCount = 0, this._editor = t, this._toDispose.add(this._editor.onContextMenu(l => this._onContextMenu(l))), this._toDispose.add(this._editor.onMouseWheel(l => {
            if (this._contextMenuIsBeingShownCount > 0) {
              const c = this._contextViewService.getContextViewElement(),
                u = l.srcElement;
              u.shadowRoot && Lyt(c) === u.shadowRoot || this._contextViewService.hideContextView();
            }
          })), this._toDispose.add(this._editor.onKeyDown(l => {
            this._editor.getOption(24) && l.keyCode === Xe.ContextMenu && (l.preventDefault(), l.stopPropagation(), this.showContextMenu());
          }));
        }
        static get(t) {
          return t.getContribution(eCe.ID);
        }
        _onContextMenu(t) {
          if (!this._editor.hasModel()) return;
          if (!this._editor.getOption(24)) {
            this._editor.focus(), t.target.position && !this._editor.getSelection().containsPosition(t.target.position) && this._editor.setPosition(t.target.position);
            return;
          }
          if (t.target.type === 12 || t.target.type === 6 && t.target.detail.injectedText) return;
          if (t.event.preventDefault(), t.event.stopPropagation(), t.target.type === 11) return this._showScrollbarContextMenu(t.event);
          if (t.target.type !== 6 && t.target.type !== 7 && t.target.type !== 1) return;
          if (this._editor.focus(), t.target.position) {
            let n = !1;
            for (const i of this._editor.getSelections()) if (i.containsPosition(t.target.position)) {
              n = !0;
              break;
            }
            n || this._editor.setPosition(t.target.position);
          }
          let e = null;
          t.target.type !== 1 && (e = t.event), this.showContextMenu(e);
        }
        showContextMenu(t) {
          if (!this._editor.getOption(24) || !this._editor.hasModel()) return;
          const e = this._getMenuActions(this._editor.getModel(), this._editor.contextMenuId);
          e.length > 0 && this._doShowContextMenu(e, t);
        }
        _getMenuActions(t, e) {
          const n = [],
            i = this._menuService.getMenuActions(e, this._contextKeyService, {
              arg: t.uri
            });
          for (const r of i) {
            const [, s] = r;
            let o = 0;
            for (const a of s) if (a instanceof mZ) {
              const l = this._getMenuActions(t, a.item.submenu);
              l.length > 0 && (n.push(new yz(a.id, a.label, l)), o++);
            } else n.push(a), o++;
            o && n.push(new Qh());
          }
          return n.length && n.pop(), n;
        }
        _doShowContextMenu(t, e = null) {
          if (!this._editor.hasModel()) return;
          const n = this._editor.getOption(62);
          this._editor.updateOptions({
            hover: {
              enabled: !1
            }
          });
          let i = e;
          if (!i) {
            this._editor.revealPosition(this._editor.getPosition(), 1), this._editor.render();
            const s = this._editor.getScrolledVisiblePosition(this._editor.getPosition()),
              o = Ox(this._editor.getDomNode()),
              a = o.left + s.left,
              l = o.top + s.top + s.height;
            i = {
              x: a,
              y: l
            };
          }
          const r = this._editor.getOption(132) && !pY;
          this._contextMenuIsBeingShownCount++, this._contextMenuService.showContextMenu({
            domForShadowRoot: r ? this._editor.getOverflowWidgetsDomNode() ?? this._editor.getDomNode() : void 0,
            getAnchor: () => i,
            getActions: () => t,
            getActionViewItem: s => {
              const o = this._keybindingFor(s);
              if (o) return new Gve(s, s, {
                label: !0,
                keybinding: o.getLabel(),
                isMenu: !0
              });
              const a = s;
              return typeof a.getActionViewItem == "function" ? a.getActionViewItem() : new Gve(s, s, {
                icon: !0,
                label: !0,
                isMenu: !0
              });
            },
            getKeyBinding: s => this._keybindingFor(s),
            onHide: s => {
              this._contextMenuIsBeingShownCount--, this._editor.updateOptions({
                hover: n
              });
            }
          });
        }
        _showScrollbarContextMenu(t) {
          if (!this._editor.hasModel() || lJy(this._workspaceContextService.getWorkspace())) return;
          const e = this._editor.getOption(74);
          let n = 0;
          const i = l => ({
              id: `menu-action-${++n}`,
              label: l.label,
              tooltip: "",
              class: void 0,
              enabled: typeof l.enabled > "u" ? !0 : l.enabled,
              checked: l.checked,
              run: l.run
            }),
            r = (l, c) => new yz(`menu-action-${++n}`, l, c, void 0),
            s = (l, c, u, d, h) => {
              if (!c) return i({
                label: l,
                enabled: c,
                run: () => {}
              });
              const p = g => () => {
                  this._configurationService.updateValue(u, g);
                },
                f = [];
              for (const g of h) f.push(i({
                label: g.label,
                checked: d === g.value,
                run: p(g.value)
              }));
              return r(l, f);
            },
            o = [];
          o.push(i({
            label: D(1037, null),
            checked: e.enabled,
            run: () => {
              this._configurationService.updateValue("editor.minimap.enabled", !e.enabled);
            }
          })), o.push(new Qh()), o.push(i({
            label: D(1038, null),
            enabled: e.enabled,
            checked: e.renderCharacters,
            run: () => {
              this._configurationService.updateValue("editor.minimap.renderCharacters", !e.renderCharacters);
            }
          })), o.push(s(D(1039, null), e.enabled, "editor.minimap.size", e.size, [{
            label: D(1040, null),
            value: "proportional"
          }, {
            label: D(1041, null),
            value: "fill"
          }, {
            label: D(1042, null),
            value: "fit"
          }])), o.push(s(D(1043, null), e.enabled, "editor.minimap.showSlider", e.showSlider, [{
            label: D(1044, null),
            value: "mouseover"
          }, {
            label: D(1045, null),
            value: "always"
          }]));
          const a = this._editor.getOption(132) && !pY;
          this._contextMenuIsBeingShownCount++, this._contextMenuService.showContextMenu({
            domForShadowRoot: a ? this._editor.getDomNode() : void 0,
            getAnchor: () => t,
            getActions: () => o,
            onHide: l => {
              this._contextMenuIsBeingShownCount--, this._editor.focus();
            }
          });
        }
        _keybindingFor(t) {
          const e = this._keybindingService.lookupKeybinding(t.id);
          if (e) return e;
          const n = m4o.get(t.id);
          return n ? this._keybindingService.lookupKeybinding(n) : void 0;
        }
        dispose() {
          this._contextMenuIsBeingShownCount > 0 && this._contextViewService.hideContextView(), this._toDispose.dispose();
        }
      }, eCe.ID = "editor.contrib.contextmenu", eCe = Ae([F(1, Og), F(2, XN), F(3, Dr), F(4, Nl), F(5, Db), F(6, fi), F(7, kr)], eCe), VQp = class extends xu {
        constructor() {
          super({
            id: "editor.action.showContextMenu",
            label: xt(1046, "Show Editor Context Menu"),
            precondition: void 0,
            kbOpts: {
              kbExpr: ui.textInputFocus,
              primary: dt.Shift | Xe.F10,
              weight: 100
            }
          });
        }
        run(t, e) {
          eCe.get(e)?.showContextMenu();
        }
      }, nv(eCe.ID, eCe, 2), Il(VQp);
    }
  }),
  dCt,
  xXr,
  KQp = L({
    "findDecorations.js"() {
      "use strict";

      E(), Js(), Jw(), AC(), Ip(), jl(), dCt = class tUe {
        constructor(e) {
          this._editor = e, this._decorations = [], this._overviewRulerApproximateDecorations = [], this._findScopeDecorationIds = [], this._rangeHighlightDecorationId = null, this._highlightedDecorationId = null, this._startPosition = this._editor.getPosition();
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
            const e = this._findScopeDecorationIds.map(n => this._editor.getModel().getDecorationRange(n)).filter(n => !!n);
            if (e.length) return e;
          }
          return null;
        }
        getStartPosition() {
          return this._startPosition;
        }
        setStartPosition(e) {
          this._startPosition = e, this.setCurrentFindMatch(null);
        }
        _getDecorationIndex(e) {
          const n = this._decorations.indexOf(e);
          return n >= 0 ? n + 1 : 1;
        }
        getDecorationRangeAt(e) {
          const n = e < this._decorations.length ? this._decorations[e] : null;
          return n ? this._editor.getModel().getDecorationRange(n) : null;
        }
        getCurrentMatchesPosition(e) {
          const n = this._editor.getModel().getDecorationsInRange(e);
          for (const i of n) {
            const r = i.options;
            if (r === tUe._FIND_MATCH_DECORATION || r === tUe._CURRENT_FIND_MATCH_DECORATION) return this._getDecorationIndex(i.id);
          }
          return 0;
        }
        setCurrentFindMatch(e) {
          let n = null,
            i = 0;
          if (e) for (let r = 0, s = this._decorations.length; r < s; r++) {
            const o = this._editor.getModel().getDecorationRange(this._decorations[r]);
            if (e.equalsRange(o)) {
              n = this._decorations[r], i = r + 1;
              break;
            }
          }
          return (this._highlightedDecorationId !== null || n !== null) && this._editor.changeDecorations(r => {
            if (this._highlightedDecorationId !== null && (r.changeDecorationOptions(this._highlightedDecorationId, tUe._FIND_MATCH_DECORATION), this._highlightedDecorationId = null), n !== null && (this._highlightedDecorationId = n, r.changeDecorationOptions(this._highlightedDecorationId, tUe._CURRENT_FIND_MATCH_DECORATION)), this._rangeHighlightDecorationId !== null && (r.removeDecoration(this._rangeHighlightDecorationId), this._rangeHighlightDecorationId = null), n !== null) {
              let s = this._editor.getModel().getDecorationRange(n);
              if (s.startLineNumber !== s.endLineNumber && s.endColumn === 1) {
                const o = s.endLineNumber - 1,
                  a = this._editor.getModel().getLineMaxColumn(o);
                s = new zt(s.startLineNumber, s.startColumn, o, a);
              }
              this._rangeHighlightDecorationId = r.addDecoration(s, tUe._RANGE_HIGHLIGHT_DECORATION);
            }
          }), i;
        }
        set(e, n) {
          this._editor.changeDecorations(i => {
            let r = tUe._FIND_MATCH_DECORATION;
            const s = [];
            if (e.length > 1e3) {
              r = tUe._FIND_MATCH_NO_OVERVIEW_DECORATION;
              const a = this._editor.getModel().getLineCount(),
                c = this._editor.getLayoutInfo().height / a,
                u = Math.max(2, Math.ceil(3 / c));
              let d = e[0].range.startLineNumber,
                h = e[0].range.endLineNumber;
              for (let p = 1, f = e.length; p < f; p++) {
                const g = e[p].range;
                h + u >= g.startLineNumber ? g.endLineNumber > h && (h = g.endLineNumber) : (s.push({
                  range: new zt(d, 1, h, 1),
                  options: tUe._FIND_MATCH_ONLY_OVERVIEW_DECORATION
                }), d = g.startLineNumber, h = g.endLineNumber);
              }
              s.push({
                range: new zt(d, 1, h, 1),
                options: tUe._FIND_MATCH_ONLY_OVERVIEW_DECORATION
              });
            }
            const o = new Array(e.length);
            for (let a = 0, l = e.length; a < l; a++) o[a] = {
              range: e[a].range,
              options: r
            };
            this._decorations = i.deltaDecorations(this._decorations, o), this._overviewRulerApproximateDecorations = i.deltaDecorations(this._overviewRulerApproximateDecorations, s), this._rangeHighlightDecorationId && (i.removeDecoration(this._rangeHighlightDecorationId), this._rangeHighlightDecorationId = null), this._findScopeDecorationIds.length && (this._findScopeDecorationIds.forEach(a => i.removeDecoration(a)), this._findScopeDecorationIds = []), n?.length && (this._findScopeDecorationIds = n.map(a => i.addDecoration(a, tUe._FIND_SCOPE_DECORATION)));
          });
        }
        matchBeforePosition(e) {
          if (this._decorations.length === 0) return null;
          for (let n = this._decorations.length - 1; n >= 0; n--) {
            const i = this._decorations[n],
              r = this._editor.getModel().getDecorationRange(i);
            if (!(!r || r.endLineNumber > e.lineNumber)) {
              if (r.endLineNumber < e.lineNumber) return r;
              if (!(r.endColumn > e.column)) return r;
            }
          }
          return this._editor.getModel().getDecorationRange(this._decorations[this._decorations.length - 1]);
        }
        matchAfterPosition(e) {
          if (this._decorations.length === 0) return null;
          for (let n = 0, i = this._decorations.length; n < i; n++) {
            const r = this._decorations[n],
              s = this._editor.getModel().getDecorationRange(r);
            if (!(!s || s.startLineNumber < e.lineNumber)) {
              if (s.startLineNumber > e.lineNumber) return s;
              if (!(s.startColumn < e.column)) return s;
            }
          }
          return this._editor.getModel().getDecorationRange(this._decorations[0]);
        }
        _allDecorations() {
          let e = [];
          return e = e.concat(this._decorations), e = e.concat(this._overviewRulerApproximateDecorations), this._findScopeDecorationIds.length && e.push(...this._findScopeDecorationIds), this._rangeHighlightDecorationId && e.push(this._rangeHighlightDecorationId), e;
        }
      }, dCt._CURRENT_FIND_MATCH_DECORATION = eg.register({
        description: "current-find-match",
        stickiness: 1,
        zIndex: 13,
        className: "currentFindMatch",
        inlineClassName: "currentFindMatchInline",
        showIfCollapsed: !0,
        overviewRuler: {
          color: jI(fnt),
          position: aO.Center
        },
        minimap: {
          color: jI(o_n),
          position: 1
        }
      }), dCt._FIND_MATCH_DECORATION = eg.register({
        description: "find-match",
        stickiness: 1,
        zIndex: 10,
        className: "findMatch",
        inlineClassName: "findMatchInline",
        showIfCollapsed: !0,
        overviewRuler: {
          color: jI(fnt),
          position: aO.Center
        },
        minimap: {
          color: jI(o_n),
          position: 1
        }
      }), dCt._FIND_MATCH_NO_OVERVIEW_DECORATION = eg.register({
        description: "find-match-no-overview",
        stickiness: 1,
        className: "findMatch",
        showIfCollapsed: !0
      }), dCt._FIND_MATCH_ONLY_OVERVIEW_DECORATION = eg.register({
        description: "find-match-only-overview",
        stickiness: 1,
        overviewRuler: {
          color: jI(fnt),
          position: aO.Center
        }
      }), dCt._RANGE_HIGHLIGHT_DECORATION = eg.register({
        description: "find-range-highlight",
        stickiness: 1,
        className: "rangeHighlight",
        isWholeLine: !0
      }), dCt._FIND_SCOPE_DECORATION = eg.register({
        description: "find-scope",
        className: "findScope",
        isWholeLine: !0
      }), xXr = dCt;
    }
  }),
  YQp,
  Pgk = L({
    "replaceAllCommand.js"() {
      "use strict";

      E(), Js(), YQp = class {
        constructor(t, e, n) {
          this._editorSelection = t, this._ranges = e, this._replaceStrings = n, this._trackedEditorSelectionId = null;
        }
        getEditOperations(t, e) {
          if (this._ranges.length > 0) {
            const n = [];
            for (let s = 0; s < this._ranges.length; s++) n.push({
              range: this._ranges[s],
              text: this._replaceStrings[s]
            });
            n.sort((s, o) => zt.compareRangesUsingStarts(s.range, o.range));
            const i = [];
            let r = n[0];
            for (let s = 1; s < n.length; s++) r.range.endLineNumber === n[s].range.startLineNumber && r.range.endColumn === n[s].range.startColumn ? (r.range = r.range.plusRange(n[s].range), r.text = r.text + n[s].text) : (i.push(r), r = n[s]);
            i.push(r);
            for (const s of i) e.addEditOperation(s.range, s.text);
          }
          this._trackedEditorSelectionId = e.trackSelection(this._editorSelection);
        }
        computeCursorState(t, e) {
          return e.getTrackedSelection(this._trackedEditorSelectionId);
        }
      };
    }
  });
function q8a(t, e) {
  if (t && t[0] !== "") {
    const n = XQp(t, e, "-"),
      i = XQp(t, e, "_");
    return n && !i ? QQp(t, e, "-") : !n && i ? QQp(t, e, "_") : t[0].toUpperCase() === t[0] ? e.toUpperCase() : t[0].toLowerCase() === t[0] ? e.toLowerCase() : xMo(t[0][0]) && e.length > 0 ? e[0].toUpperCase() + e.substr(1) : t[0][0].toUpperCase() !== t[0][0] && e.length > 0 ? e[0].toLowerCase() + e.substr(1) : e;
  } else return e;
}
function XQp(t, e, n) {
  return t[0].indexOf(n) !== -1 && e.indexOf(n) !== -1 && t[0].split(n).length === e.split(n).length;
}
function QQp(t, e, n) {
  const i = e.split(n),
    r = t[0].split(n);
  let s = "";
  return i.forEach((o, a) => {
    s += q8a([r[a]], o) + n;
  }), s.slice(0, -1);
}
var ZQp = L({
  "search.js"() {
    "use strict";

    E(), Da();
  }
});
function Mgk(t) {
  if (!t || t.length === 0) return new AXr(null);
  const e = [],
    n = new eZp(t);
  for (let i = 0, r = t.length; i < r; i++) {
    const s = t.charCodeAt(i);
    if (s === li.Backslash) {
      if (i++, i >= r) break;
      const o = t.charCodeAt(i);
      switch (o) {
        case li.Backslash:
          n.emitUnchanged(i - 1), n.emitStatic("\\", i + 1);
          break;
        case li.n:
          n.emitUnchanged(i - 1), n.emitStatic(`
`, i + 1);
          break;
        case li.t:
          n.emitUnchanged(i - 1), n.emitStatic("	", i + 1);
          break;
        case li.u:
        case li.U:
        case li.l:
        case li.L:
          n.emitUnchanged(i - 1), n.emitStatic("", i + 1), e.push(String.fromCharCode(o));
          break;
      }
      continue;
    }
    if (s === li.DollarSign) {
      if (i++, i >= r) break;
      const o = t.charCodeAt(i);
      if (o === li.DollarSign) {
        n.emitUnchanged(i - 1), n.emitStatic("$", i + 1);
        continue;
      }
      if (o === li.Digit0 || o === li.Ampersand) {
        n.emitUnchanged(i - 1), n.emitMatchIndex(0, i + 1, e), e.length = 0;
        continue;
      }
      if (li.Digit1 <= o && o <= li.Digit9) {
        let a = o - li.Digit0;
        if (i + 1 < r) {
          const l = t.charCodeAt(i + 1);
          if (li.Digit0 <= l && l <= li.Digit9) {
            i++, a = a * 10 + (l - li.Digit0), n.emitUnchanged(i - 2), n.emitMatchIndex(a, i + 1, e), e.length = 0;
            continue;
          }
        }
        n.emitUnchanged(i - 1), n.emitMatchIndex(a, i + 1, e), e.length = 0;
        continue;
      }
    }
  }
  return n.finalize();
}