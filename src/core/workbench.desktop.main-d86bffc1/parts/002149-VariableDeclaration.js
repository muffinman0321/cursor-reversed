var qj_ = W({
    "aiFullFilePromptBar.js"() {
      "use strict";

      I(), Ve(), ti(), Ui(), Yy(), CC(), _0(), wae(), dB(), MN(), h8n(), X$e(), Bj_(), Gj_(), wnp();
    }
  }),
  Wrt,
  sur,
  $np = W({
    "aiFullFilePromptBarContribution.js"() {
      "use strict";

      I(), Cc(), zC(), we(), nt(), Na(), Jt(), xI(), Ct(), hi(), dn(), sd(), Vn(), di(), rl(), dB(), Mbe(), MN(), UU(), Do_(), qj_(), Wrt = class extends Ee {
        constructor(e, t, n, i, r, s, o) {
          super(), this._instantiationService = t, this._reactiveStorageService = n, this._contextKeyService = i, this._diffChangeSourceRegistry = r, this._composerDataService = s, this._storageService = o, this._editor = e, this._breadcrumbsControlsDispose = this._register(new on()), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this._widget = new zf(() => {
            const g = this._register(this._instantiationService.createInstance(sur, this._editor));
            return this._register(g.onClick(f => {})), g;
          });
          const a = rF.inPeekEditor.getValue(this._contextKeyService),
            c = this._editor.getDomNode(),
            l = Array.from(c?.classList.values() ?? []).find(g => g.includes("monaco-diff-editor")),
            h = c?.getAttribute("data-uri")?.startsWith("output:");
          if (!a && !l && !h) {
            const g = Rh(this._storageService, "reviewControlLocation");
            this._register(g);
            const f = () => {
              const E = this._editor.getContainerDomNode()?.closest(".editor-group-container"),
                x = E?.querySelector(".title"),
                A = E?.querySelector(".label-container"),
                M = !!(x && x.classList.contains("breadcrumbs")),
                D = E?.querySelector(".breadcrumbs-below-tabs"),
                L = E?.querySelector(".breadcrumbs-below-tabs .breadcrumbs-control"),
                O = !!(L && !L.classList.contains("hidden")),
                F = M || O,
                H = this._diffChangeSourceRegistry.getDescriptors().filter(Y => Y.metadata?.source === Lte).filter(Y => !this._composerDataService.isWorktreeComposer(Y.metadata?.composerId)).filter(Y => !QLe(Y.uri)).length > 0,
                B = g.get() === "breadcrumb",
                G = this._editor.getModel()?.uri?.scheme === ft.git;
              H && !G && (!B || !F) ? this._widget.value.show() : this._widget.value.hide();
              const q = M ? A || void 0 : D || void 0;
              if (B && H && F && !!q && q) {
                const Y = this._editor.hasTextFocus() || this._editor.hasWidgetFocus(),
                  Z = E?.querySelector("[data-breadcrumb-review-controls]");
                if (!(Y || !Z)) return;
                x && x.classList.contains("breadcrumbs") && !x.classList.contains("has-review-controls") && x.classList.add("has-review-controls");
                const K = q.querySelector(".breadcrumbs-control");
                let Q = q.querySelector(".breadcrumbs-row");
                Q ? K && K.parentElement !== Q && Q.appendChild(K) : (Q = document.createElement("div"), Q.className = "breadcrumbs-row", K && K.parentElement ? (K.parentElement.insertBefore(Q, K), Q.appendChild(K)) : q.appendChild(Q)), Y && Z && Z !== this._breadcrumbsControlsContainer && Z.remove();
                let te = !this._breadcrumbsControlsDispose.value;
                (!this._breadcrumbsControlsContainer || !this._breadcrumbsControlsContainer.isConnected) && (this._breadcrumbsControlsDispose.clear(), te = !0, this._breadcrumbsControlsContainer = document.createElement("div"), this._breadcrumbsControlsContainer.setAttribute("data-breadcrumb-review-controls", "true")), this._breadcrumbsControlsContainer.parentElement !== Q && Q.appendChild(this._breadcrumbsControlsContainer), te && (this._breadcrumbsControlsDispose.value = Vj_(this._breadcrumbsControlsContainer, this._instantiationService, this._editor));
                try {
                  const ee = q.querySelector(".breadcrumbs-control.relative-path .monaco-breadcrumbs");
                  if (ee) {
                    const ne = Ii(ee);
                    ne.requestAnimationFrame(() => {
                      ne.requestAnimationFrame(() => {
                        ee.scrollLeft = ee.scrollWidth;
                      });
                    });
                  }
                } catch (ee) {
                  console.error("Error ensuring breadcrumbs scroll to the end for review controls", ee);
                }
              } else this._clearBreadcrumbReviewControls();
            };
            this._register(this._diffChangeSourceRegistry.onDidChange(f)), g.recomputeInitiallyAndOnChange(this._store, f);
            const v = Rh(this._storageService, "unifiedAppLayout");
            this._register(v), v.recomputeInitiallyAndOnChange(this._store, f), this.reactiveStorageRoot.onChangeEffect({
              deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.hideChatEditTooltip],
              onChange: f
            }), this._register(this._editor.onDidChangeModel(() => {
              this._widget.value.rerender();
            }));
            const b = this._editor.getContainerDomNode()?.closest(".editor-group-container"),
              y = b?.querySelector(".title");
            y && this._register(EU.observe(y, this._store, {
              attributes: !0,
              attributeFilter: ["class"]
            })(f));
            const w = b?.querySelector(".breadcrumbs-below-tabs");
            w && this._register(EU.observe(w, this._store, {
              subtree: !0,
              attributes: !0,
              attributeFilter: ["class"]
            })(f)), this._widget.value.rerender(), f();
          }
        }
        static get(e) {
          return e.getContribution(Wrt.ID);
        }
        _clearBreadcrumbReviewControls() {
          this._breadcrumbsControlsDispose.clear(), this._breadcrumbsControlsContainer?.parentElement && this._breadcrumbsControlsContainer.remove(), this._breadcrumbsControlsContainer = void 0;
          const e = this._editor.getContainerDomNode()?.closest(".editor-group-container")?.querySelector(".title");
          e?.classList.contains("has-review-controls") && e.classList.remove("has-review-controls");
        }
        dispose() {
          this._clearBreadcrumbReviewControls(), super.dispose();
        }
      }, Wrt.ID = "aiFullFilePromptBar", Wrt = re([C(1, wt), C(2, Co), C(3, Tn), C(4, sH), C(5, Qs), C(6, _n)], Wrt), sur = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._editor = e, this.reactiveStorageService = t, this.workspaceContextService = n, this.instantiationService = i, this.allowEditorOverflow = !0, this._onClick = this._register(new be()), this.onClick = this._onClick.event, this.isWordWrap = !1, this._renderSlot = this._register(new on()), this._domNode = ze("div.aiFullFilePromptBarWidget"), this._domNode.style.width = "100%", this._domNode.style.boxSizing = "border-box", this._domNode.style.pointerEvents = "none", this._domNode.style.display = "flex", this._domNode.style.justifyContent = "center", this._domNode.style.zIndex = "1000", this._offsetDomNode = ze("div"), this._offsetDomNode.style.width = "100%", this._offsetDomNode.style.display = "flex", this._offsetDomNode.style.justifyContent = "center", this._offsetDomNode.style.alignItems = "center", this._offsetDomNode.style.boxSizing = "border-box", this._offsetDomNode.style.position = "relative", this._offsetDomNode.style.zIndex = "2530", this._domNode.appendChild(this._offsetDomNode), this._register(this._editor.onMouseMove(r => {
            this._isMouseInEditor(r) && this._applyHoverEffect();
          })), this._register(this._editor.onMouseLeave(() => {
            this._editor.hasTextFocus() || this._removeHoverEffect();
          })), this._register(this._editor.onDidFocusEditorText(() => {
            this._applyHoverEffect();
          })), this._register(this._editor.onDidBlurEditorText(() => {
            this._removeHoverEffect();
          })), this._register(ZT.ignoreTarget(this._domNode)), this._editor.addOverlayWidget(this), this._renderSlot.value = Unp(this._offsetDomNode, this, this.instantiationService, this._editor), this._register(this._editor.onDidChangeModelContent(() => {
            this._editor.layoutOverlayWidget(this);
          }));
        }
        _isMouseInEditor(e) {
          return !e.target || e.target.type === 0 ? !1 : e.target.type !== 13;
        }
        rerender() {
          this._renderSlot.clear(), this._renderSlot.value = Unp(this._offsetDomNode, this, this.instantiationService, this._editor);
        }
        getId() {
          return "aiFullFilePromptBarWidget";
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return {
            preference: 3
          };
        }
        getURI() {
          const e = this._editor.getModel()?.uri;
          if (e?.path) return e;
        }
        show() {
          this._editor.getModel()?.uri?.scheme !== ft.git && (this._domNode.style.display = "block");
        }
        hide() {
          this._domNode.style.display = "none";
        }
        update() {
          this.rerender();
        }
        _applyHoverEffect() {
          this._domNode.classList.contains("editor-hover") || this._domNode.classList.add("editor-hover");
        }
        _removeHoverEffect() {
          this._domNode.classList.contains("editor-hover") && this._domNode.classList.remove("editor-hover");
        }
        dispose() {
          this._renderSlot.clear(), super.dispose();
        }
      }, sur = re([C(1, Co), C(2, ei), C(3, wt)], sur), vp(Wrt.ID, Wrt, 3);
    }
  }),
  Hnp,
  zj_ = W({
    "glyphHoverComputer.js"() {
      "use strict";

      I(), br(), kg(), Ab(), Hnp = class {
        constructor(e) {
          this._editor = e;
        }
        computeSync(e) {
          const t = s => ({
              value: s
            }),
            n = this._editor.getLineDecorations(e.lineNumber),
            i = [],
            r = e.laneOrLine === "lineNo";
          if (!n) return i;
          for (const s of n) {
            const o = s.options.glyphMargin?.position ?? MU.Center;
            if (!r && o !== e.laneOrLine) continue;
            const a = r ? s.options.lineNumberHoverMessage : s.options.glyphMarginHoverMessage;
            !a || T5t(a) || i.push(...fV(a).map(t));
          }
          return i;
        }
      };
    }
  }),
  n6o,
  TXt,
  Kj_ = W({
    "glyphHoverWidget.js"() {
      "use strict";

      I(), Jt(), we(), P5(), El(), iil(), lo(), Rb(), zj_(), H1i(), n6o = ze, TXt = class extends Ee {
        constructor(e, t, n) {
          super(), this._renderDisposeables = this._register(new We()), this._editor = e, this._isVisible = !1, this._messages = [], this._hover = this._register(new g1i(!0)), this._hover.containerDomNode.classList.toggle("hidden", !this._isVisible), this._markdownRenderer = new b2({
            editor: this._editor
          }, t, n), this._hoverOperation = this._register(new Mhs(this._editor, new Hnp(this._editor))), this._register(this._hoverOperation.onResult(i => this._withResult(i))), this._register(this._editor.onDidChangeModelDecorations(() => this._onModelDecorationsChanged())), this._register(this._editor.onDidChangeConfiguration(i => {
            i.hasChanged(52) && this._updateFont();
          })), this._register(Xp(this._hover.containerDomNode, "mouseleave", i => {
            this._onMouseLeave(i);
          })), this._editor.addOverlayWidget(this);
        }
        dispose() {
          this._hoverComputerOptions = void 0, this._editor.removeOverlayWidget(this), super.dispose();
        }
        getId() {
          return TXt.ID;
        }
        getDomNode() {
          return this._hover.containerDomNode;
        }
        getPosition() {
          return null;
        }
        _updateFont() {
          Array.prototype.slice.call(this._hover.contentsDomNode.getElementsByClassName("code")).forEach(t => this._editor.applyFontInfo(t));
        }
        _onModelDecorationsChanged() {
          this._isVisible && this._hoverComputerOptions && (this._hoverOperation.cancel(), this._hoverOperation.start(0, this._hoverComputerOptions));
        }
        showsOrWillShow(e) {
          const t = e.target;
          return t.type === 2 && t.detail.glyphMarginLane ? (this._startShowingAt(t.position.lineNumber, t.detail.glyphMarginLane), !0) : t.type === 3 ? (this._startShowingAt(t.position.lineNumber, "lineNo"), !0) : !1;
        }
        _startShowingAt(e, t) {
          this._hoverComputerOptions && this._hoverComputerOptions.lineNumber === e && this._hoverComputerOptions.laneOrLine === t || (this._hoverOperation.cancel(), this.hide(), this._hoverComputerOptions = {
            lineNumber: e,
            laneOrLine: t
          }, this._hoverOperation.start(0, this._hoverComputerOptions));
        }
        hide() {
          this._hoverComputerOptions = void 0, this._hoverOperation.cancel(), this._isVisible && (this._isVisible = !1, this._hover.containerDomNode.classList.toggle("hidden", !this._isVisible));
        }
        _withResult(e) {
          this._messages = e.value, this._messages.length > 0 ? this._renderMessages(e.options.lineNumber, e.options.laneOrLine, this._messages) : this.hide();
        }
        _renderMessages(e, t, n) {
          this._renderDisposeables.clear();
          const i = document.createDocumentFragment();
          for (const r of n) {
            const s = n6o("div.hover-row.markdown-hover"),
              o = Ze(s, n6o("div.hover-contents")),
              a = this._renderDisposeables.add(this._markdownRenderer.render(r.value));
            o.appendChild(a.element), i.appendChild(s);
          }
          this._updateContents(i), this._showAt(e, t);
        }
        _updateContents(e) {
          this._hover.contentsDomNode.textContent = "", this._hover.contentsDomNode.appendChild(e), this._updateFont();
        }
        _showAt(e, t) {
          this._isVisible || (this._isVisible = !0, this._hover.containerDomNode.classList.toggle("hidden", !this._isVisible));
          const n = this._editor.getLayoutInfo(),
            i = this._editor.getTopForLineNumber(e),
            r = this._editor.getScrollTop(),
            s = this._editor.getOption(68),
            o = this._hover.containerDomNode.clientHeight,
            a = i - r - (o - s) / 2,
            c = n.glyphMarginLeft + n.glyphMarginWidth + (t === "lineNo" ? n.lineNumbersWidth : 0);
          this._hover.containerDomNode.style.left = `${c}px`, this._hover.containerDomNode.style.top = `${Math.max(Math.round(a), 0)}px`, this._hover.containerDomNode.style.zIndex = "11";
        }
        _onMouseLeave(e) {
          const t = this._editor.getDomNode();
          (!t || !$1i(t, e.x, e.y)) && this.hide();
        }
      }, TXt.ID = "editor.contrib.modesGlyphHoverWidget", TXt = re([C(1, gc), C(2, zs)], TXt);
    }
  }),
  our,
  Tae,
  EXt = W({
    "glyphHoverController.js"() {
      "use strict";

      I(), Hr(), we(), nt(), gn(), H1i(), EHi(), Kj_(), our = !1, Tae = class extends Ee {
        constructor(e, t) {
          super(), this._editor = e, this._instantiationService = t, this.shouldKeepOpenOnEditorMouseMoveOrLeave = !1, this._listenersStore = new We(), this._hoverState = {
            mouseDown: !1
          }, this._reactToEditorMouseMoveRunner = this._register(new sc(() => this._reactToEditorMouseMove(this._mouseMoveEvent), 0)), this._hookListeners(), this._register(this._editor.onDidChangeConfiguration(n => {
            n.hasChanged(62) && (this._unhookListeners(), this._hookListeners());
          }));
        }
        static get(e) {
          return e.getContribution(Tae.ID);
        }
        _hookListeners() {
          const e = this._editor.getOption(62);
          this._hoverSettings = {
            enabled: e.enabled,
            sticky: e.sticky,
            hidingDelay: e.hidingDelay
          }, e.enabled ? (this._listenersStore.add(this._editor.onMouseDown(t => this._onEditorMouseDown(t))), this._listenersStore.add(this._editor.onMouseUp(() => this._onEditorMouseUp())), this._listenersStore.add(this._editor.onMouseMove(t => this._onEditorMouseMove(t))), this._listenersStore.add(this._editor.onKeyDown(t => this._onKeyDown(t)))) : (this._listenersStore.add(this._editor.onMouseMove(t => this._onEditorMouseMove(t))), this._listenersStore.add(this._editor.onKeyDown(t => this._onKeyDown(t)))), this._listenersStore.add(this._editor.onMouseLeave(t => this._onEditorMouseLeave(t))), this._listenersStore.add(this._editor.onDidChangeModel(() => {
            this._cancelScheduler(), this.hideGlyphHover();
          })), this._listenersStore.add(this._editor.onDidChangeModelContent(() => this._cancelScheduler())), this._listenersStore.add(this._editor.onDidScrollChange(t => this._onEditorScrollChanged(t)));
        }
        _unhookListeners() {
          this._listenersStore.clear();
        }
        _cancelScheduler() {
          this._mouseMoveEvent = void 0, this._reactToEditorMouseMoveRunner.cancel();
        }
        _onEditorScrollChanged(e) {
          (e.scrollTopChanged || e.scrollLeftChanged) && this.hideGlyphHover();
        }
        _onEditorMouseDown(e) {
          this._hoverState.mouseDown = !0, !this._isMouseOnGlyphHoverWidget(e) && this.hideGlyphHover();
        }
        _isMouseOnGlyphHoverWidget(e) {
          const t = this._glyphWidget?.getDomNode();
          return t ? $1i(t, e.event.posx, e.event.posy) : !1;
        }
        _onEditorMouseUp() {
          this._hoverState.mouseDown = !1;
        }
        _onEditorMouseLeave(e) {
          this.shouldKeepOpenOnEditorMouseMoveOrLeave || (this._cancelScheduler(), this._isMouseOnGlyphHoverWidget(e)) || our || this.hideGlyphHover();
        }
        _shouldNotRecomputeCurrentHoverWidget(e) {
          const t = this._hoverSettings.sticky,
            n = this._isMouseOnGlyphHoverWidget(e);
          return t && n;
        }
        _onEditorMouseMove(e) {
          if (this.shouldKeepOpenOnEditorMouseMoveOrLeave) return;
          if (this._mouseMoveEvent = e, this._shouldNotRecomputeCurrentHoverWidget(e)) {
            this._reactToEditorMouseMoveRunner.cancel();
            return;
          }
          this._reactToEditorMouseMove(e);
        }
        _reactToEditorMouseMove(e) {
          !e || this._tryShowHoverWidget(e) || our || this.hideGlyphHover();
        }
        _tryShowHoverWidget(e) {
          return this._getOrCreateGlyphWidget().showsOrWillShow(e);
        }
        _onKeyDown(e) {
          this._editor.hasModel() && (e.keyCode === ve.Ctrl || e.keyCode === ve.Alt || e.keyCode === ve.Meta || e.keyCode === ve.Shift || this.hideGlyphHover());
        }
        hideGlyphHover() {
          our || this._glyphWidget?.hide();
        }
        _getOrCreateGlyphWidget() {
          return this._glyphWidget || (this._glyphWidget = this._instantiationService.createInstance(TXt, this._editor)), this._glyphWidget;
        }
        dispose() {
          super.dispose(), this._unhookListeners(), this._listenersStore.dispose(), this._glyphWidget?.dispose();
        }
      }, Tae.ID = "editor.contrib.marginHover", Tae = re([C(1, wt)], Tae);
    }
  }),
  Yj_ = W({
    "hoverWidget.css"() {}
  }),
  i6o,
  Wnp,
  Gnp = W({
    "selectionHoverActions.js"() {
      "use strict";

      I(), Mn(), nt(), Tg(), i6o = vn("selectionHoverActions"), Wnp = class {
        constructor() {
          this.addToChat = {
            commandId: oLn,
            label: "Add to Chat",
            acceptsSelectionRange: !1
          }, this.secondary = void 0, this.showsQuickEdit = !0, this.hidesWhileCppSuggests = !0, this.anchorsToSelectionEnd = !1;
        }
      }, un(i6o, Wnp, 1);
    }
  });
function Xj_(e) {
  const t = Zj_(e) - 80;
  let i = e.getOption(52).spaceWidth;
  return Math.floor(t / i);
}
function Zj_(e) {
  let t = e.getLayoutInfo(),
    n = t.width - 50,
    i = t.decorationsWidth + t.verticalScrollbarWidth;
  return n - i;
}
var jnp,
  yEt,
  aur,
  Qj_ = W({
    "hoverWidget.js"() {
      "use strict";

      I(), Jt(), xI(), Ct(), we(), Yj_(), xo(), wi(), ao(), Na(), ea(), Gnp(), jnp = 3, (e => {
        let t;
        (i => {
          i[i.Hidden = 0] = "Hidden", i[i.Showing = 1] = "Showing";
        })(t = e.Type || (e.Type = {})), e.Hidden = {
          type: 0
        };
        class n {
          constructor(r, s) {
            this.editorPosition = r, this.widgetPosition = s, this.type = 1;
          }
        }
        e.Showing = n;
      })(yEt || (yEt = {})), aur = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this._editor = e, this.keybindingService = t, this.reactiveStorageService = i, this.cppService = r, this.hoverActions = s, this._onClick = this._register(new be()), this.onClick = this._onClick.event, this._state = yEt.Hidden, this.isWordWrap = !1, this._domNode = ze("div.cursorHoverWidget"), this._buttonContainer = Ze(this._domNode, ze("div.buttonContainer"));
          const {
            addToChat: o,
            secondary: a
          } = this.hoverActions;
          this._addToChatButton = this._createButton(this._buttonContainer, o.commandId, o.label, void 0, o.keybindingLabel), a && (this._secondaryDivider = Ze(this._buttonContainer, ze("span.cursorHoverWidgetDivider")), this._secondaryButton = this._createButton(this._buttonContainer, a.commandId, a.label, void 0, a.keybindingLabel)), this.hoverActions.showsQuickEdit && !e.getIsMultiDiffEditor?.() && (this._quickEditButton = this._createButton(this._buttonContainer, c9e, "Quick Edit")), this._register(ZT.ignoreTarget(this._domNode)), this._editor.addContentWidget(this), this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this)), this._register(this.cppService.suggestion.event(() => {
            this.update();
          })), this.update(), this._register(this._editor.onDidChangeModelContent(l => {
            const u = this._editor.getModel();
            (this.state.type !== 1 || !u || this.state.editorPosition.lineNumber >= u.getLineCount()) && this.hide();
          })), this._quickEditButton && this._register(S9e(this._quickEditButton, l => {
            if (this.state.type !== 1) return;
            l.stopPropagation(), this._editor.focus();
            const u = this._editor.getSelection();
            n.executeCommand(c9e, u ? {
              overrideRange: u
            } : void 0).then(() => {});
          }));
          const c = (l, u) => {
            this._register(S9e(l, h => {
              if (this.state.type !== 1) return;
              h.preventDefault(), h.stopPropagation(), this._editor.focus();
              const p = this._editor.getSelection();
              n.executeCommand(u.commandId, u.acceptsSelectionRange && p ? {
                overrideRange: p
              } : void 0);
            }));
          };
          c(this._addToChatButton, o), this._secondaryButton && a && c(this._secondaryButton, a), this._register(Yt(this._domNode, "mouseenter", l => {
            (l.buttons & 1) === 1 && this.hide();
          })), this._register(this._editor.onDidBlurEditorText(() => this.hide()));
        }
        _createButton(e, t, n, i, r) {
          const s = Ze(e, ze("button.hoverButton")),
            o = Ze(s, ze("span.text"));
          o.textContent = n;
          const a = Ze(s, ze("span.commandHelpText"));
          i = i ?? this.keybindingService.lookupKeybinding(t);
          const c = r ?? i?.getLabel() ?? "";
          return a.textContent = c, s;
        }
        dispose() {
          super.dispose(), this._editor.removeContentWidget(this);
        }
        getId() {
          return "HoverWidget";
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return this._state.type === 1 ? this._state.widgetPosition : null;
        }
        updateShowingElements() {
          const e = this._editor.getModel();
          if (!e) return;
          const t = this.cppService.suggestion.value,
            n = t !== void 0 && t.uri.toString() === e.uri.toString();
          if (n && this.hoverActions.hidesWhileCppSuggests ? this._buttonContainer.style.display = "none" : this._buttonContainer.style.display = "flex", this._quickEditButton) {
            const i = this._editor.getOption(96);
            this._quickEditButton.style.display = i || n ? "none" : "";
          }
          if (this._secondaryButton) {
            const i = this.hoverActions.secondary?.isAvailable?.() ?? !0;
            this._secondaryDivider && (this._secondaryDivider.style.display = i ? "" : "none"), this._secondaryButton.style.display = i ? "" : "none";
          }
        }
        update() {
          const e = this._editor.getModel();
          if (!e) return this.hide();
          let t = Number.MAX_VALUE;
          const n = this._editor.getSelection();
          if (n === null || n.isEmpty()) return this.hide();
          if (!this._editor.hasTextFocus() && !this._editor.hasWidgetFocus()) return this.hide();
          this.updateShowingElements();
          const i = this._editor.getPosition();
          if (!i) return this.hide();
          if (this.hoverActions.anchorsToSelectionEnd) {
            const f = Math.max(1, Math.min(e.getLineCount(), n.positionLineNumber)),
              v = Math.max(1, n.positionColumn),
              b = f > jnp;
            this.state = new yEt.Showing(n.getPosition(), {
              position: {
                lineNumber: f,
                column: v
              },
              preference: [b ? 1 : 2]
            }), this._editor.layoutContentWidget(this);
            return;
          }
          let r = Math.max(1, Math.min(e.getLineCount(), i.lineNumber < 4 ? n.endLineNumber + 3 : i.lineNumber - 2)),
            s = i.column;
          const o = 25,
            a = Math.max(i.lineNumber - 2, Math.floor(n.endLineNumber + n.startLineNumber) / 2 - 1),
            c = this.isWordWrap ? 3 : 2,
            l = Math.max(1, i.lineNumber - c),
            u = Math.min(e.getLineCount() - 1, i.lineNumber + c);
          let h = 1;
          const p = Xj_(this._editor) - 10,
            g = (f, v, b, y) => {
              if (b !== f || e.getLineLength(Math.max(1, b)) >= p) return;
              const w = Math.abs(v - 5) + Math.abs(f - a) * o;
              w < t && (t = w, r = b, s = v, h = y);
            };
          for (let f = l; f <= u; f++) {
            let v = 0,
              b = 0;
            for (let y = f - 2; y <= f; y++) {
              const w = e.getLineLength(Math.max(1, y));
              w > v && (v = w, b = y);
            }
            g(f, v, b, 1), v = 0, b = 0;
            for (let y = f; y <= f + 2; y++) {
              const w = e.getLineLength(Math.min(e.getLineCount(), y));
              w > v && (v = w, b = y);
            }
            g(f, v, b, 2), v = 0, b = 0;
            for (let y = f - 1; y <= f + 1; y++) {
              const w = e.getLineLength(Math.max(1, Math.min(e.getLineCount(), y)));
              w > v && (v = w, b = y);
            }
            g(f, v, b, 0);
          }
          this.state = new yEt.Showing(i, {
            position: {
              lineNumber: r,
              column: s + 2
            },
            preference: [h]
          }), this._editor.layoutContentWidget(this);
        }
        hide() {
          this.state !== yEt.Hidden && (this.state = yEt.Hidden, this._editor.layoutContentWidget(this));
        }
        get state() {
          return this._state;
        }
        set state(e) {
          this._state = e, this._updateHoverTitleAndIcon();
        }
        _updateHoverTitleAndIcon() {}
        set title(e) {
          this._domNode.title = e;
        }
      }, aur = re([C(1, Yr), C(2, Wn), C(3, Co), C(4, D2), C(5, i6o)], aur);
    }
  }),
  J$e,
  Vnp = W({
    "hoverContributions.js"() {
      "use strict";

      I(), Cc(), zC(), we(), Sn(), dn(), nt(), W_(), Na(), wd(), Ih(), Qj_(), J$e = class extends Ee {
        constructor(e, t, n, i, r, s, o) {
          super(), this.contextKeyService = n, this._instantiationService = i, this._reactiveStorageService = s, this.configurationService = o, this.deactivated = !1, this._isMouseDown = !1, this._editor = e, this._register(this._editor.onDidChangeModel(() => this.update())), this._register(this._editor.onDidChangeModelLanguage(() => this.update())), this._register(this._editor.onDidBlurEditorText(() => this.update())), this._register(this._editor.onDidBlurEditorWidget(() => this.update())), this._register(this._editor.onDidChangeCursorPosition(() => this.update())), this._register(this._editor.onMouseDown(() => {
            this._isMouseDown = !0, this.update();
          })), this._register(this._editor.onMouseUp(() => {
            this._isMouseDown = !1, this.update();
          })), this._widget = new zf(() => {
            const c = this._register(i.createInstance(aur, this._editor));
            return this._register(c.onClick(l => {})), c;
          }), this._register(n.onDidChangeContext(c => {
            c.affectsSome(new Set([mn.hasActivelyGeneratingDiff.key])) && mn.hasActivelyGeneratingDiff.getValue(n) && this._widget.value.hide();
          })), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this.reactiveStorageRoot.onChangeEffect({
            deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.hideChatEditTooltip],
            onChange: () => {
              this.update();
            }
          });
          const a = () => {
            const c = this._editor.getOptions(),
              l = c.get(142),
              u = l === "inherit" ? c.get(141) : l,
              p = (u === "inherit" ? c.get(137) : u) !== "off";
            this._widget.value.isWordWrap = p;
          };
          if (a(), this._register(this._editor.onDidChangeConfiguration(c => {
            a();
          })), this.update(), !e.shouldShowHover) {
            this.deactivated = !0;
            return;
          }
        }
        static get(e) {
          return e.getContribution(J$e.ID);
        }
        _getRangeOfSelectionUnlessWhitespaceEnclosed() {
          if (!this._editor.hasModel()) return;
          const e = this._editor.getModel(),
            t = this._editor.getSelection();
          if (t.isEmpty()) {
            const {
                lineNumber: n,
                column: i
              } = t.getPosition(),
              r = e.getLineContent(n);
            if (r.length === 0) return;
            if (i === 1) {
              if (/\s/.test(r[0])) return;
            } else if (i === e.getLineMaxColumn(n)) {
              if (/\s/.test(r[r.length - 1])) return;
            } else if (/\s/.test(r[i - 2]) && /\s/.test(r[i - 1])) return;
          }
          return t;
        }
        update() {
          if (!this._editor.shouldShowHover || this.deactivated) return;
          if (this._editor.getModel()) {
            const t = this._getRangeOfSelectionUnlessWhitespaceEnclosed(),
              n = t !== void 0 && !t.isEmpty();
            !this._isMouseDown && n && this._reactiveStorageService.applicationUserPersistentStorage.hideChatEditTooltip !== !0 ? this._widget.value.update() : this._widget.value.hide();
          }
        }
        hideHoverWidget() {
          this.deactivated || this._widget.value.hide();
        }
      }, J$e.ID = "editor.contrib.hoverController", J$e = re([C(1, tT), C(2, Tn), C(3, wt), C(4, sl), C(5, Co), C(6, qt)], J$e), vp(J$e.ID, J$e, 3);
    }
  });
function Jj_({
  path: e,
  isFolder: t,
  isGlass: n
}) {
  if (t) return {
    kind: "seti"
  };
  const i = eEn({
    filenameOrExt: e,
    preferred: n ? "cursor-mixed" : "seti"
  });
  return i.variant === "seti" ? {
    kind: "seti"
  } : {
    kind: "cursor",
    iconName: i.iconName,
    unicode: Aee(i.iconName, i.style),
    color: tEn(i.color)
  };
}
function eV_(e) {
  return e ? "var(--vscode-activityWarningBadge-background)" : "var(--vscode-errorForeground)";
}
function Epe(e) {
  const t = xr(),
    n = He(() => e.uri ? e.uri : typeof e.fileName == "string" ? e.workspaceContextService.resolveRelativePath(e.fileName) : e.fileName),
    i = He(() => e.languageId ? ["file-icon", `${e.languageId}-lang-file-icon`] : w1(e.modelService, e.languageService, n(), e.fileKind, e.fileKind === Mg.FOLDER ? {
      id: "folder"
    } : void 0)),
    r = He(() => typeof e.height == "number" ? `${e.height}px` : e.height ? e.height : "18px"),
    s = He(() => Jj_({
      path: n().path,
      isFolder: e.isFolder === !0 || e.fileKind === Mg.FOLDER,
      isGlass: t.workbenchEnvironmentService.isGlass === !0
    })),
    o = He(() => {
      const c = s();
      return c.kind === "cursor" ? c : void 0;
    }),
    a = He(() => {
      if (e.isFolder) return [Ft.asClassName(Oe.folderTwo), "folder-icon-override !text-[12px] !flex !items-center !justify-center"].join(" ");
      const c = ["monaco-icon-label", ...i(), "height-override-important"];
      return e.innerClass && c.push(e.innerClass), e.class && c.push(e.class), c.join(" ");
    });
  return (() => {
    var c = znp(),
      l = c.firstChild;
    return l.style.setProperty("position", "relative"), l.style.setProperty("height", "100%"), l.style.setProperty("width", "100%"), l.style.setProperty("display", "flex"), l.style.setProperty("align-items", "center"), l.style.setProperty("justify-content", "center"), Fe(l, _e(Dt, {
      get when() {
        return o();
      },
      get fallback() {
        return (() => {
          var u = Knp();
          return u.style.setProperty("height", "100%"), Dn(() => Ki(u, a())), u;
        })();
      },
      children: u => (() => {
        var h = Ynp();
        return h.style.setProperty("--icon-size", "12px"), Dn(p => {
          var g = ["cursor-icon", "ui-icon", e.innerClass, e.class].filter(Boolean).join(" "),
            f = u().iconName,
            v = `"${u().unicode}"`,
            b = u().color;
          return g !== p.e && Ki(h, p.e = g), f !== p.t && Bs(h, "data-icon-name", p.t = f), v !== p.a && ((p.a = v) != null ? h.style.setProperty("--cursor-icon-content", v) : h.style.removeProperty("--cursor-icon-content")), b !== p.o && ((p.o = b) != null ? h.style.setProperty("color", b) : h.style.removeProperty("color")), p;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0
        }), h;
      })()
    }), null), Fe(l, _e(Dt, {
      get when() {
        return e.showWarningBadge || e.showErrorBadge;
      },
      get children() {
        return _e(r6o, {
          get color() {
            return eV_(e.showWarningBadge);
          }
        });
      }
    }), null), Dn(u => Oa(c, {
      height: r(),
      ...e.style
    }, u)), c;
  })();
}