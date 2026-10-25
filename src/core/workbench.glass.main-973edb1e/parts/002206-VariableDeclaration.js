var zS0 = L({
    "aiFullFilePromptBar.js"() {
      "use strict";

      E(), ut(), _i(), Rr(), Xk(), LC(), nx(), ITe(), $B(), U4(), IMi(), YIt(), BS0(), WS0(), wXf();
    }
  }),
  txt,
  p_s,
  jXf = L({
    "aiFullFilePromptBarContribution.js"() {
      "use strict";

      E(), Fd(), cP(), Ve(), kt(), Ja(), qn(), lO(), qt(), Yi(), Vi(), wu(), er(), wr(), Hl(), $B(), yPe(), U4(), Yve(), SNk(), zS0(), txt = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this._instantiationService = e, this._reactiveStorageService = n, this._contextKeyService = i, this._diffChangeSourceRegistry = r, this._composerDataService = s, this._storageService = o, this._editor = t, this._breadcrumbsControlsDispose = this._register(new ei()), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this._widget = new A1(() => {
            const p = this._register(this._instantiationService.createInstance(p_s, this._editor));
            return this._register(p.onClick(f => {})), p;
          });
          const a = qj.inPeekEditor.getValue(this._contextKeyService),
            l = this._editor.getDomNode(),
            c = Array.from(l?.classList.values() ?? []).find(p => p.includes("monaco-diff-editor")),
            d = l?.getAttribute("data-uri")?.startsWith("output:");
          if (!a && !c && !d) {
            const p = tp(this._storageService, "reviewControlLocation");
            this._register(p);
            const f = () => {
              const S = this._editor.getContainerDomNode()?.closest(".editor-group-container"),
                k = S?.querySelector(".title"),
                w = S?.querySelector(".label-container"),
                T = !!(k && k.classList.contains("breadcrumbs")),
                I = S?.querySelector(".breadcrumbs-below-tabs"),
                A = S?.querySelector(".breadcrumbs-below-tabs .breadcrumbs-control"),
                P = !!(A && !A.classList.contains("hidden")),
                M = T || P,
                N = this._diffChangeSourceRegistry.getDescriptors().filter(W => W.metadata?.source === wbe).filter(W => !this._composerDataService.isWorktreeComposer(W.metadata?.composerId)).filter(W => !bPe(W.uri)).length > 0,
                O = p.get() === "breadcrumb",
                U = this._editor.getModel()?.uri?.scheme === Mt.git;
              N && !U && (!O || !M) ? this._widget.value.show() : this._widget.value.hide();
              const $ = T ? w || void 0 : I || void 0;
              if (O && N && M && !!$ && $) {
                const W = this._editor.hasTextFocus() || this._editor.hasWidgetFocus(),
                  z = S?.querySelector("[data-breadcrumb-review-controls]");
                if (!(W || !z)) return;
                k && k.classList.contains("breadcrumbs") && !k.classList.contains("has-review-controls") && k.classList.add("has-review-controls");
                const G = $.querySelector(".breadcrumbs-control");
                let Y = $.querySelector(".breadcrumbs-row");
                Y ? G && G.parentElement !== Y && Y.appendChild(G) : (Y = document.createElement("div"), Y.className = "breadcrumbs-row", G && G.parentElement ? (G.parentElement.insertBefore(Y, G), Y.appendChild(G)) : $.appendChild(Y)), W && z && z !== this._breadcrumbsControlsContainer && z.remove();
                let Q = !this._breadcrumbsControlsDispose.value;
                (!this._breadcrumbsControlsContainer || !this._breadcrumbsControlsContainer.isConnected) && (this._breadcrumbsControlsDispose.clear(), Q = !0, this._breadcrumbsControlsContainer = document.createElement("div"), this._breadcrumbsControlsContainer.setAttribute("data-breadcrumb-review-controls", "true")), this._breadcrumbsControlsContainer.parentElement !== Y && Y.appendChild(this._breadcrumbsControlsContainer), Q && (this._breadcrumbsControlsDispose.value = qS0(this._breadcrumbsControlsContainer, this._instantiationService, this._editor));
                try {
                  const X = $.querySelector(".breadcrumbs-control.relative-path .monaco-breadcrumbs");
                  if (X) {
                    const ee = Qr(X);
                    ee.requestAnimationFrame(() => {
                      ee.requestAnimationFrame(() => {
                        X.scrollLeft = X.scrollWidth;
                      });
                    });
                  }
                } catch (X) {
                  console.error("Error ensuring breadcrumbs scroll to the end for review controls", X);
                }
              } else this._clearBreadcrumbReviewControls();
            };
            this._register(this._diffChangeSourceRegistry.onDidChange(f)), p.recomputeInitiallyAndOnChange(this._store, f);
            const g = tp(this._storageService, "unifiedAppLayout");
            this._register(g), g.recomputeInitiallyAndOnChange(this._store, f), this.reactiveStorageRoot.onChangeEffect({
              deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.hideChatEditTooltip],
              onChange: f
            }), this._register(this._editor.onDidChangeModel(() => {
              this._widget.value.rerender();
            }));
            const _ = this._editor.getContainerDomNode()?.closest(".editor-group-container"),
              b = _?.querySelector(".title");
            b && this._register(aoe.observe(b, this._store, {
              attributes: !0,
              attributeFilter: ["class"]
            })(f));
            const y = _?.querySelector(".breadcrumbs-below-tabs");
            y && this._register(aoe.observe(y, this._store, {
              subtree: !0,
              attributes: !0,
              attributeFilter: ["class"]
            })(f)), this._widget.value.rerender(), f();
          }
        }
        static get(t) {
          return t.getContribution(txt.ID);
        }
        _clearBreadcrumbReviewControls() {
          this._breadcrumbsControlsDispose.clear(), this._breadcrumbsControlsContainer?.parentElement && this._breadcrumbsControlsContainer.remove(), this._breadcrumbsControlsContainer = void 0;
          const t = this._editor.getContainerDomNode()?.closest(".editor-group-container")?.querySelector(".title");
          t?.classList.contains("has-review-controls") && t.classList.remove("has-review-controls");
        }
        dispose() {
          this._clearBreadcrumbReviewControls(), super.dispose();
        }
      }, txt.ID = "aiFullFilePromptBar", txt = Ae([F(1, _n), F(2, ia), F(3, Dr), F(4, gX), F(5, no), F(6, yi)], txt), p_s = class extends at {
        constructor(t, e, n, i) {
          super(), this._editor = t, this.reactiveStorageService = e, this.workspaceContextService = n, this.instantiationService = i, this.allowEditorOverflow = !0, this._onClick = this._register(new Ze()), this.onClick = this._onClick.event, this.isWordWrap = !1, this._renderSlot = this._register(new ei()), this._domNode = wi("div.aiFullFilePromptBarWidget"), this._domNode.style.width = "100%", this._domNode.style.boxSizing = "border-box", this._domNode.style.pointerEvents = "none", this._domNode.style.display = "flex", this._domNode.style.justifyContent = "center", this._domNode.style.zIndex = "1000", this._offsetDomNode = wi("div"), this._offsetDomNode.style.width = "100%", this._offsetDomNode.style.display = "flex", this._offsetDomNode.style.justifyContent = "center", this._offsetDomNode.style.alignItems = "center", this._offsetDomNode.style.boxSizing = "border-box", this._offsetDomNode.style.position = "relative", this._offsetDomNode.style.zIndex = "2530", this._domNode.appendChild(this._offsetDomNode), this._register(this._editor.onMouseMove(r => {
            this._isMouseInEditor(r) && this._applyHoverEffect();
          })), this._register(this._editor.onMouseLeave(() => {
            this._editor.hasTextFocus() || this._removeHoverEffect();
          })), this._register(this._editor.onDidFocusEditorText(() => {
            this._applyHoverEffect();
          })), this._register(this._editor.onDidBlurEditorText(() => {
            this._removeHoverEffect();
          })), this._register(dM.ignoreTarget(this._domNode)), this._editor.addOverlayWidget(this), this._renderSlot.value = UXf(this._offsetDomNode, this, this.instantiationService, this._editor), this._register(this._editor.onDidChangeModelContent(() => {
            this._editor.layoutOverlayWidget(this);
          }));
        }
        _isMouseInEditor(t) {
          return !t.target || t.target.type === 0 ? !1 : t.target.type !== 13;
        }
        rerender() {
          this._renderSlot.clear(), this._renderSlot.value = UXf(this._offsetDomNode, this, this.instantiationService, this._editor);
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
          const t = this._editor.getModel()?.uri;
          if (t?.path) return t;
        }
        show() {
          this._editor.getModel()?.uri?.scheme !== Mt.git && (this._domNode.style.display = "block");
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
      }, p_s = Ae([F(1, ia), F(2, kr), F(3, _n)], p_s), nv(txt.ID, txt, 3);
    }
  }),
  $Xf,
  VS0 = L({
    "glyphHoverComputer.js"() {
      "use strict";

      E(), ho(), Rk(), Jw(), $Xf = class {
        constructor(t) {
          this._editor = t;
        }
        computeSync(t) {
          const e = s => ({
              value: s
            }),
            n = this._editor.getLineDecorations(t.lineNumber),
            i = [],
            r = t.laneOrLine === "lineNo";
          if (!n) return i;
          for (const s of n) {
            const o = s.options.glyphMargin?.position ?? che.Center;
            if (!r && o !== t.laneOrLine) continue;
            const a = r ? s.options.lineNumberHoverMessage : s.options.glyphMarginHoverMessage;
            !a || dbn(a) || i.push(...Tte(a).map(e));
          }
          return i;
        }
      };
    }
  }),
  NEl,
  RMn,
  KS0 = L({
    "glyphHoverWidget.js"() {
      "use strict";

      E(), qn(), Ve(), Coe(), Vp(), Dhh(), kc(), x0(), VS0(), EPr(), NEl = wi, RMn = class extends at {
        constructor(t, e, n) {
          super(), this._renderDisposeables = this._register(new Pt()), this._editor = t, this._isVisible = !1, this._messages = [], this._hover = this._register(new O2r(!0)), this._hover.containerDomNode.classList.toggle("hidden", !this._isVisible), this._markdownRenderer = new FY({
            editor: this._editor
          }, e, n), this._hoverOperation = this._register(new Tta(this._editor, new $Xf(this._editor))), this._register(this._hoverOperation.onResult(i => this._withResult(i))), this._register(this._editor.onDidChangeModelDecorations(() => this._onModelDecorationsChanged())), this._register(this._editor.onDidChangeConfiguration(i => {
            i.hasChanged(52) && this._updateFont();
          })), this._register(X0(this._hover.containerDomNode, "mouseleave", i => {
            this._onMouseLeave(i);
          })), this._editor.addOverlayWidget(this);
        }
        dispose() {
          this._hoverComputerOptions = void 0, this._editor.removeOverlayWidget(this), super.dispose();
        }
        getId() {
          return RMn.ID;
        }
        getDomNode() {
          return this._hover.containerDomNode;
        }
        getPosition() {
          return null;
        }
        _updateFont() {
          Array.prototype.slice.call(this._hover.contentsDomNode.getElementsByClassName("code")).forEach(e => this._editor.applyFontInfo(e));
        }
        _onModelDecorationsChanged() {
          this._isVisible && this._hoverComputerOptions && (this._hoverOperation.cancel(), this._hoverOperation.start(0, this._hoverComputerOptions));
        }
        showsOrWillShow(t) {
          const e = t.target;
          return e.type === 2 && e.detail.glyphMarginLane ? (this._startShowingAt(e.position.lineNumber, e.detail.glyphMarginLane), !0) : e.type === 3 ? (this._startShowingAt(e.position.lineNumber, "lineNo"), !0) : !1;
        }
        _startShowingAt(t, e) {
          this._hoverComputerOptions && this._hoverComputerOptions.lineNumber === t && this._hoverComputerOptions.laneOrLine === e || (this._hoverOperation.cancel(), this.hide(), this._hoverComputerOptions = {
            lineNumber: t,
            laneOrLine: e
          }, this._hoverOperation.start(0, this._hoverComputerOptions));
        }
        hide() {
          this._hoverComputerOptions = void 0, this._hoverOperation.cancel(), this._isVisible && (this._isVisible = !1, this._hover.containerDomNode.classList.toggle("hidden", !this._isVisible));
        }
        _withResult(t) {
          this._messages = t.value, this._messages.length > 0 ? this._renderMessages(t.options.lineNumber, t.options.laneOrLine, this._messages) : this.hide();
        }
        _renderMessages(t, e, n) {
          this._renderDisposeables.clear();
          const i = document.createDocumentFragment();
          for (const r of n) {
            const s = NEl("div.hover-row.markdown-hover"),
              o = gr(s, NEl("div.hover-contents")),
              a = this._renderDisposeables.add(this._markdownRenderer.render(r.value));
            o.appendChild(a.element), i.appendChild(s);
          }
          this._updateContents(i), this._showAt(t, e);
        }
        _updateContents(t) {
          this._hover.contentsDomNode.textContent = "", this._hover.contentsDomNode.appendChild(t), this._updateFont();
        }
        _showAt(t, e) {
          this._isVisible || (this._isVisible = !0, this._hover.containerDomNode.classList.toggle("hidden", !this._isVisible));
          const n = this._editor.getLayoutInfo(),
            i = this._editor.getTopForLineNumber(t),
            r = this._editor.getScrollTop(),
            s = this._editor.getOption(68),
            o = this._hover.containerDomNode.clientHeight,
            a = i - r - (o - s) / 2,
            l = n.glyphMarginLeft + n.glyphMarginWidth + (e === "lineNo" ? n.lineNumbersWidth : 0);
          this._hover.containerDomNode.style.left = `${l}px`, this._hover.containerDomNode.style.top = `${Math.max(Math.round(a), 0)}px`, this._hover.containerDomNode.style.zIndex = "11";
        }
        _onMouseLeave(t) {
          const e = this._editor.getDomNode();
          (!e || !TPr(e, t.x, t.y)) && this.hide();
        }
      }, RMn.ID = "editor.contrib.modesGlyphHoverWidget", RMn = Ae([F(1, Dh), F(2, oc)], RMn);
    }
  }),
  m_s,
  wVe,
  LEl = L({
    "glyphHoverController.js"() {
      "use strict";

      E(), Oa(), Ve(), kt(), Xn(), EPr(), TXr(), KS0(), m_s = !1, wVe = class extends at {
        constructor(t, e) {
          super(), this._editor = t, this._instantiationService = e, this.shouldKeepOpenOnEditorMouseMoveOrLeave = !1, this._listenersStore = new Pt(), this._hoverState = {
            mouseDown: !1
          }, this._reactToEditorMouseMoveRunner = this._register(new Wu(() => this._reactToEditorMouseMove(this._mouseMoveEvent), 0)), this._hookListeners(), this._register(this._editor.onDidChangeConfiguration(n => {
            n.hasChanged(62) && (this._unhookListeners(), this._hookListeners());
          }));
        }
        static get(t) {
          return t.getContribution(wVe.ID);
        }
        _hookListeners() {
          const t = this._editor.getOption(62);
          this._hoverSettings = {
            enabled: t.enabled,
            sticky: t.sticky,
            hidingDelay: t.hidingDelay
          }, t.enabled ? (this._listenersStore.add(this._editor.onMouseDown(e => this._onEditorMouseDown(e))), this._listenersStore.add(this._editor.onMouseUp(() => this._onEditorMouseUp())), this._listenersStore.add(this._editor.onMouseMove(e => this._onEditorMouseMove(e))), this._listenersStore.add(this._editor.onKeyDown(e => this._onKeyDown(e)))) : (this._listenersStore.add(this._editor.onMouseMove(e => this._onEditorMouseMove(e))), this._listenersStore.add(this._editor.onKeyDown(e => this._onKeyDown(e)))), this._listenersStore.add(this._editor.onMouseLeave(e => this._onEditorMouseLeave(e))), this._listenersStore.add(this._editor.onDidChangeModel(() => {
            this._cancelScheduler(), this.hideGlyphHover();
          })), this._listenersStore.add(this._editor.onDidChangeModelContent(() => this._cancelScheduler())), this._listenersStore.add(this._editor.onDidScrollChange(e => this._onEditorScrollChanged(e)));
        }
        _unhookListeners() {
          this._listenersStore.clear();
        }
        _cancelScheduler() {
          this._mouseMoveEvent = void 0, this._reactToEditorMouseMoveRunner.cancel();
        }
        _onEditorScrollChanged(t) {
          (t.scrollTopChanged || t.scrollLeftChanged) && this.hideGlyphHover();
        }
        _onEditorMouseDown(t) {
          this._hoverState.mouseDown = !0, !this._isMouseOnGlyphHoverWidget(t) && this.hideGlyphHover();
        }
        _isMouseOnGlyphHoverWidget(t) {
          const e = this._glyphWidget?.getDomNode();
          return e ? TPr(e, t.event.posx, t.event.posy) : !1;
        }
        _onEditorMouseUp() {
          this._hoverState.mouseDown = !1;
        }
        _onEditorMouseLeave(t) {
          this.shouldKeepOpenOnEditorMouseMoveOrLeave || (this._cancelScheduler(), this._isMouseOnGlyphHoverWidget(t)) || m_s || this.hideGlyphHover();
        }
        _shouldNotRecomputeCurrentHoverWidget(t) {
          const e = this._hoverSettings.sticky,
            n = this._isMouseOnGlyphHoverWidget(t);
          return e && n;
        }
        _onEditorMouseMove(t) {
          if (this.shouldKeepOpenOnEditorMouseMoveOrLeave) return;
          if (this._mouseMoveEvent = t, this._shouldNotRecomputeCurrentHoverWidget(t)) {
            this._reactToEditorMouseMoveRunner.cancel();
            return;
          }
          this._reactToEditorMouseMove(t);
        }
        _reactToEditorMouseMove(t) {
          !t || this._tryShowHoverWidget(t) || m_s || this.hideGlyphHover();
        }
        _tryShowHoverWidget(t) {
          return this._getOrCreateGlyphWidget().showsOrWillShow(t);
        }
        _onKeyDown(t) {
          this._editor.hasModel() && (t.keyCode === Xe.Ctrl || t.keyCode === Xe.Alt || t.keyCode === Xe.Meta || t.keyCode === Xe.Shift || this.hideGlyphHover());
        }
        hideGlyphHover() {
          m_s || this._glyphWidget?.hide();
        }
        _getOrCreateGlyphWidget() {
          return this._glyphWidget || (this._glyphWidget = this._instantiationService.createInstance(RMn, this._editor)), this._glyphWidget;
        }
        dispose() {
          super.dispose(), this._unhookListeners(), this._listenersStore.dispose(), this._glyphWidget?.dispose();
        }
      }, wVe.ID = "editor.contrib.marginHover", wVe = Ae([F(1, _n)], wVe);
    }
  }),
  HXf,
  WXf,
  OEl,
  YS0 = L({
    "sparseMultilineTokens.js"() {
      "use strict";

      E(), T0(), qc(), Js(), o1t(), HXf = class Aso {
        static create(e, n) {
          return new Aso(e, new WXf(n));
        }
        get startLineNumber() {
          return this._startLineNumber;
        }
        get endLineNumber() {
          return this._endLineNumber;
        }
        constructor(e, n) {
          this._startLineNumber = e, this._tokens = n, this._endLineNumber = this._startLineNumber + this._tokens.getMaxDeltaLine();
        }
        toString() {
          return this._tokens.toString(this._startLineNumber);
        }
        _updateEndLineNumber() {
          this._endLineNumber = this._startLineNumber + this._tokens.getMaxDeltaLine();
        }
        isEmpty() {
          return this._tokens.isEmpty();
        }
        getLineTokens(e) {
          return this._startLineNumber <= e && e <= this._endLineNumber ? this._tokens.getLineTokens(e - this._startLineNumber) : null;
        }
        getRange() {
          const e = this._tokens.getRange();
          return e && new zt(this._startLineNumber + e.startLineNumber, e.startColumn, this._startLineNumber + e.endLineNumber, e.endColumn);
        }
        removeTokens(e) {
          const n = e.startLineNumber - this._startLineNumber,
            i = e.endLineNumber - this._startLineNumber;
          this._startLineNumber += this._tokens.removeTokens(n, e.startColumn - 1, i, e.endColumn - 1), this._updateEndLineNumber();
        }
        split(e) {
          const n = e.startLineNumber - this._startLineNumber,
            i = e.endLineNumber - this._startLineNumber,
            [r, s, o] = this._tokens.split(n, e.startColumn - 1, i, e.endColumn - 1);
          return [new Aso(this._startLineNumber, r), new Aso(this._startLineNumber + o, s)];
        }
        applyEdit(e, n) {
          const [i, r, s] = s1t(n);
          this.acceptEdit(e, i, r, s, n.length > 0 ? n.charCodeAt(0) : li.Null);
        }
        acceptEdit(e, n, i, r, s) {
          this._acceptDeleteRange(e), this._acceptInsertText(new rr(e.startLineNumber, e.startColumn), n, i, r, s), this._updateEndLineNumber();
        }
        _acceptDeleteRange(e) {
          if (e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn) return;
          const n = e.startLineNumber - this._startLineNumber,
            i = e.endLineNumber - this._startLineNumber;
          if (i < 0) {
            const s = i - n;
            this._startLineNumber -= s;
            return;
          }
          const r = this._tokens.getMaxDeltaLine();
          if (!(n >= r + 1)) {
            if (n < 0 && i >= r + 1) {
              this._startLineNumber = 0, this._tokens.clear();
              return;
            }
            if (n < 0) {
              const s = -n;
              this._startLineNumber -= s, this._tokens.acceptDeleteRange(e.startColumn - 1, 0, 0, i, e.endColumn - 1);
            } else this._tokens.acceptDeleteRange(0, n, e.startColumn - 1, i, e.endColumn - 1);
          }
        }
        _acceptInsertText(e, n, i, r, s) {
          if (n === 0 && i === 0) return;
          const o = e.lineNumber - this._startLineNumber;
          if (o < 0) {
            this._startLineNumber += n;
            return;
          }
          const a = this._tokens.getMaxDeltaLine();
          o >= a + 1 || this._tokens.acceptInsertText(o, e.column - 1, n, i, r, s);
        }
      }, WXf = class Ivu {
        constructor(e) {
          this._tokens = e, this._tokenCount = e.length / 4;
        }
        toString(e) {
          const n = [];
          for (let i = 0; i < this._tokenCount; i++) n.push(`(${this._getDeltaLine(i) + e},${this._getStartCharacter(i)}-${this._getEndCharacter(i)})`);
          return `[${n.join(",")}]`;
        }
        getMaxDeltaLine() {
          const e = this._getTokenCount();
          return e === 0 ? -1 : this._getDeltaLine(e - 1);
        }
        getRange() {
          const e = this._getTokenCount();
          if (e === 0) return null;
          const n = this._getStartCharacter(0),
            i = this._getDeltaLine(e - 1),
            r = this._getEndCharacter(e - 1);
          return new zt(0, n + 1, i, r + 1);
        }
        _getTokenCount() {
          return this._tokenCount;
        }
        _getDeltaLine(e) {
          return this._tokens[4 * e];
        }
        _getStartCharacter(e) {
          return this._tokens[4 * e + 1];
        }
        _getEndCharacter(e) {
          return this._tokens[4 * e + 2];
        }
        isEmpty() {
          return this._getTokenCount() === 0;
        }
        getLineTokens(e) {
          let n = 0,
            i = this._getTokenCount() - 1;
          for (; n < i;) {
            const r = n + Math.floor((i - n) / 2),
              s = this._getDeltaLine(r);
            if (s < e) n = r + 1;else if (s > e) i = r - 1;else {
              let o = r;
              for (; o > n && this._getDeltaLine(o - 1) === e;) o--;
              let a = r;
              for (; a < i && this._getDeltaLine(a + 1) === e;) a++;
              return new OEl(this._tokens.subarray(4 * o, 4 * a + 4));
            }
          }
          return this._getDeltaLine(n) === e ? new OEl(this._tokens.subarray(4 * n, 4 * n + 4)) : null;
        }
        clear() {
          this._tokenCount = 0;
        }
        removeTokens(e, n, i, r) {
          const s = this._tokens,
            o = this._tokenCount;
          let a = 0,
            l = !1,
            c = 0;
          for (let u = 0; u < o; u++) {
            const d = 4 * u,
              h = s[d],
              p = s[d + 1],
              f = s[d + 2],
              g = s[d + 3];
            if ((h > e || h === e && f >= n) && (h < i || h === i && p <= r)) l = !0;else {
              if (a === 0 && (c = h), l) {
                const _ = 4 * a;
                s[_] = h - c, s[_ + 1] = p, s[_ + 2] = f, s[_ + 3] = g;
              }
              a++;
            }
          }
          return this._tokenCount = a, c;
        }
        split(e, n, i, r) {
          const s = this._tokens,
            o = this._tokenCount,
            a = [],
            l = [];
          let c = a,
            u = 0,
            d = 0;
          for (let h = 0; h < o; h++) {
            const p = 4 * h,
              f = s[p],
              g = s[p + 1],
              _ = s[p + 2],
              b = s[p + 3];
            if (f > e || f === e && _ >= n) {
              if (f < i || f === i && g <= r) continue;
              c !== l && (c = l, u = 0, d = f);
            }
            c[u++] = f - d, c[u++] = g, c[u++] = _, c[u++] = b;
          }
          return [new Ivu(new Uint32Array(a)), new Ivu(new Uint32Array(l)), d];
        }
        acceptDeleteRange(e, n, i, r, s) {
          const o = this._tokens,
            a = this._tokenCount,
            l = r - n;
          let c = 0,
            u = !1;
          for (let d = 0; d < a; d++) {
            const h = 4 * d;
            let p = o[h],
              f = o[h + 1],
              g = o[h + 2];
            const _ = o[h + 3];
            if (p < n || p === n && g <= i) {
              c++;
              continue;
            } else if (p === n && f < i) p === r && g > s ? g -= s - i : g = i;else if (p === n && f === i) {
              if (p === r && g > s) g -= s - i;else {
                u = !0;
                continue;
              }
            } else if (p < r || p === r && f < s) {
              if (p === r && g > s) p = n, f = i, g = f + (g - s);else {
                u = !0;
                continue;
              }
            } else if (p > r) {
              if (l === 0 && !u) {
                c = a;
                break;
              }
              p -= l;
            } else if (p === r && f >= s) e && p === 0 && (f += e, g += e), p -= l, f -= s - i, g -= s - i;else throw new Error("Not possible!");
            const b = 4 * c;
            o[b] = p, o[b + 1] = f, o[b + 2] = g, o[b + 3] = _, c++;
          }
          this._tokenCount = c;
        }
        acceptInsertText(e, n, i, r, s, o) {
          const a = i === 0 && r === 1 && (o >= li.Digit0 && o <= li.Digit9 || o >= li.A && o <= li.Z || o >= li.a && o <= li.z),
            l = this._tokens,
            c = this._tokenCount;
          for (let u = 0; u < c; u++) {
            const d = 4 * u;
            let h = l[d],
              p = l[d + 1],
              f = l[d + 2];
            if (!(h < e || h === e && f < n)) {
              if (h === e && f === n) {
                if (a) f += 1;else continue;
              } else if (h === e && p < n && n < f) i === 0 ? f += r : f = n;else {
                if (h === e && p === n && a) continue;
                if (h === e) {
                  if (h += i, i === 0) p += r, f += r;else {
                    const g = f - p;
                    p = s + (p - n), f = p + g;
                  }
                } else h += i;
              }
              l[d] = h, l[d + 1] = p, l[d + 2] = f;
            }
          }
        }
      }, OEl = class {
        constructor(t) {
          this._tokens = t;
        }
        getCount() {
          return this._tokens.length / 4;
        }
        getStartCharacter(t) {
          return this._tokens[4 * t + 1];
        }
        getEndCharacter(t) {
          return this._tokens[4 * t + 2];
        }
        getMetadata(t) {
          return this._tokens[4 * t + 3];
        }
      };
    }
  });
function GXf(t, e, n) {
  const i = t.data,
    r = t.data.length / 5 | 0,
    s = Math.max(Math.ceil(r / 1024), 400),
    o = [];
  let a = 0,
    l = 1,
    c = 0;
  for (; a < r;) {
    const u = a;
    let d = Math.min(u + s, r);
    if (d < r) {
      let y = d;
      for (; y - 1 > u && i[5 * y] === 0;) y--;
      if (y - 1 === u) {
        let S = d;
        for (; S + 1 < r && i[5 * S] === 0;) S++;
        d = S;
      } else d = y;
    }
    let h = new Uint32Array((d - u) * 4),
      p = 0,
      f = 0,
      g = 0,
      _ = 0;
    for (; a < d;) {
      const y = 5 * a,
        S = i[y],
        k = i[y + 1],
        w = l + S | 0,
        T = S === 0 ? c + k | 0 : k,
        I = i[y + 2],
        A = T + I | 0,
        P = i[y + 3],
        M = i[y + 4];
      if (A <= T) e.warnInvalidLengthSemanticTokens(w, T + 1);else if (g === w && _ > T) e.warnOverlappingSemanticTokens(w, T + 1);else {
        const N = e.getMetadata(P, M, n);
        N !== 2147483647 && (f === 0 && (f = w), h[p] = w - f, h[p + 1] = T, h[p + 2] = A, h[p + 3] = N, p += 4, g = w, _ = A);
      }
      l = w, c = T, a++;
    }
    p !== h.length && (h = h.subarray(0, p));
    const b = HXf.create(f, h);
    o.push(b);
  }
  return o;
}
var MMi,
  f_s,
  qXf,
  FEl,
  zXf,
  BEl = L({
    "semanticTokensProviderStyling.js"() {
      "use strict";

      E(), Wyt(), jl(), Xi(), YS0(), Vp(), MMi = !1, f_s = class {
        constructor(t, e, n, i) {
          this._legend = t, this._themeService = e, this._languageService = n, this._logService = i, this._hasWarnedOverlappingTokens = !1, this._hasWarnedInvalidLengthTokens = !1, this._hasWarnedInvalidEditStart = !1, this._hashTable = new zXf();
        }
        getMetadata(t, e, n) {
          const i = this._languageService.languageIdCodec.encodeLanguageId(n),
            r = this._hashTable.get(t, e, i);
          let s;
          if (r) s = r.metadata, MMi && this._logService.getLevel() === af.Trace && this._logService.trace(`SemanticTokensProviderStyling [CACHED] ${t} / ${e}: foreground ${P8.getForeground(s)}, fontStyle ${P8.getFontStyle(s).toString(2)}`);else {
            let o = this._legend.tokenTypes[t];
            const a = [];
            if (o) {
              let l = e;
              for (let u = 0; l > 0 && u < this._legend.tokenModifiers.length; u++) l & 1 && a.push(this._legend.tokenModifiers[u]), l = l >> 1;
              MMi && l > 0 && this._logService.getLevel() === af.Trace && (this._logService.trace(`SemanticTokensProviderStyling: unknown token modifier index: ${e.toString(2)} for legend: ${JSON.stringify(this._legend.tokenModifiers)}`), a.push("not-in-legend"));
              const c = this._themeService.getColorTheme().getTokenStyleMetadata(o, a, n);
              if (typeof c > "u") s = 2147483647;else {
                if (s = 0, typeof c.italic < "u") {
                  const u = (c.italic ? 1 : 0) << 11;
                  s |= u | 1;
                }
                if (typeof c.bold < "u") {
                  const u = (c.bold ? 2 : 0) << 11;
                  s |= u | 2;
                }
                if (typeof c.underline < "u") {
                  const u = (c.underline ? 4 : 0) << 11;
                  s |= u | 4;
                }
                if (typeof c.strikethrough < "u") {
                  const u = (c.strikethrough ? 8 : 0) << 11;
                  s |= u | 8;
                }
                if (c.foreground) {
                  const u = c.foreground << 15;
                  s |= u | 16;
                }
                s === 0 && (s = 2147483647);
              }
            } else MMi && this._logService.getLevel() === af.Trace && this._logService.trace(`SemanticTokensProviderStyling: unknown token type index: ${t} for legend: ${JSON.stringify(this._legend.tokenTypes)}`), s = 2147483647, o = "not-in-legend";
            this._hashTable.add(t, e, i, s), MMi && this._logService.getLevel() === af.Trace && this._logService.trace(`SemanticTokensProviderStyling ${t} (${o}) / ${e} (${a.join(" ")}): foreground ${P8.getForeground(s)}, fontStyle ${P8.getFontStyle(s).toString(2)}`);
          }
          return s;
        }
        warnOverlappingSemanticTokens(t, e) {
          this._hasWarnedOverlappingTokens || (this._hasWarnedOverlappingTokens = !0, this._logService.warn(`Overlapping semantic tokens detected at lineNumber ${t}, column ${e}`));
        }
        warnInvalidLengthSemanticTokens(t, e) {
          this._hasWarnedInvalidLengthTokens || (this._hasWarnedInvalidLengthTokens = !0, this._logService.warn(`Semantic token with invalid length detected at lineNumber ${t}, column ${e}`));
        }
        warnInvalidEditStart(t, e, n, i, r) {
          this._hasWarnedInvalidEditStart || (this._hasWarnedInvalidEditStart = !0, this._logService.warn(`Invalid semantic tokens edit detected (previousResultId: ${t}, resultId: ${e}) at edit #${n}: The provided start offset ${i} is outside the previous data (length ${r}).`));
        }
      }, f_s = Ae([F(1, Ul), F(2, Dh), F(3, Ni)], f_s), qXf = class {
        constructor(t, e, n, i) {
          this.tokenTypeIndex = t, this.tokenModifierSet = e, this.languageId = n, this.metadata = i, this.next = null;
        }
      }, FEl = class aln {
        constructor() {
          this._elementsCount = 0, this._currentLengthIndex = 0, this._currentLength = aln._SIZES[this._currentLengthIndex], this._growCount = Math.round(this._currentLengthIndex + 1 < aln._SIZES.length ? 2 / 3 * this._currentLength : 0), this._elements = [], aln._nullOutEntries(this._elements, this._currentLength);
        }
        static _nullOutEntries(e, n) {
          for (let i = 0; i < n; i++) e[i] = null;
        }
        _hash2(e, n) {
          return (e << 5) - e + n | 0;
        }
        _hashFunc(e, n, i) {
          return this._hash2(this._hash2(e, n), i) % this._currentLength;
        }
        get(e, n, i) {
          const r = this._hashFunc(e, n, i);
          let s = this._elements[r];
          for (; s;) {
            if (s.tokenTypeIndex === e && s.tokenModifierSet === n && s.languageId === i) return s;
            s = s.next;
          }
          return null;
        }
        add(e, n, i, r) {
          if (this._elementsCount++, this._growCount !== 0 && this._elementsCount >= this._growCount) {
            const s = this._elements;
            this._currentLengthIndex++, this._currentLength = aln._SIZES[this._currentLengthIndex], this._growCount = Math.round(this._currentLengthIndex + 1 < aln._SIZES.length ? 2 / 3 * this._currentLength : 0), this._elements = [], aln._nullOutEntries(this._elements, this._currentLength);
            for (const o of s) {
              let a = o;
              for (; a;) {
                const l = a.next;
                a.next = null, this._add(a), a = l;
              }
            }
          }
          this._add(new qXf(e, n, i, r));
        }
        _add(e) {
          const n = this._hashFunc(e.tokenTypeIndex, e.tokenModifierSet, e.languageId);
          e.next = this._elements[n], this._elements[n] = e;
        }
      }, FEl._SIZES = [3, 7, 13, 31, 61, 127, 251, 509, 1021, 2039, 4093, 8191, 16381, 32749, 65521, 131071, 262139, 524287, 1048573, 2097143], zXf = FEl;
    }
  });
function VXf(t) {
  for (let e = 0, n = t.length; e < n; e += 4) {
    const i = t[e + 0],
      r = t[e + 1],
      s = t[e + 2],
      o = t[e + 3];
    t[e + 0] = o, t[e + 1] = s, t[e + 2] = r, t[e + 3] = i;
  }
}
function XS0(t) {
  const e = new Uint8Array(t.buffer, t.byteOffset, t.length * 4);
  return rMo() || VXf(e), Ar.wrap(e);
}
function QS0(t) {
  const e = t.buffer;
  if (rMo() || VXf(e), e.byteOffset % 4 === 0) return new Uint32Array(e.buffer, e.byteOffset, e.length / 4);
  {
    const n = new Uint8Array(e.byteLength);
    return n.set(e), new Uint32Array(n.buffer, n.byteOffset, n.length / 4);
  }
}