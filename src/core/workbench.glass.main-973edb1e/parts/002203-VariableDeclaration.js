var oXf,
  _El,
  aXf,
  lXf,
  cXf,
  s_s,
  bEl,
  yEl,
  SEl,
  kEl,
  wEl,
  CEl,
  TEl,
  EEl,
  uXf,
  TS0 = L({
    "renderInlineDiffPartialWidget.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), ba(), Yi(), Hrs(), qc(), SE(), QIt(), nx(), BF(), hXt(), o_(), YIt(), n_s(), oXf = Ct("<div class=inline-diff-nav><span class=inline-diff-nav-counter> of "), _El = Ct("<span class=keyboard-shortcut>"), aXf = Ct('<button class="hoverButton partialHoverButton secondary-button"><span>'), lXf = Ct('<button class="hoverButton partialHoverButton"><span>'), cXf = Ct("<div class=inline-diff-outer-container><div class=inline-diff-hover-container>"), s_s = ys(!1), bEl = ys(!1), yEl = ys(!1), SEl = ys(0), kEl = ys(18), wEl = ys(void 0), CEl = ys(!1), TEl = ys(0), EEl = ys(0), uXf = t => {
        const e = vt(() => t.thisX),
          n = as(),
          i = Hp(),
          r = vt(() => e().getEditor()?.getIsMultiDiffEditor?.());
        i.set(s_s, n.diffDecorationVisibilityService.shouldHideInlineDiffs());
        const s = ja(i, s_s),
          o = Y => i.set(s_s, Y),
          a = n.diffDecorationVisibilityService.onDidChangeGlobal(() => {
            o(n.diffDecorationVisibilityService.shouldHideInlineDiffs());
          });
        Zn(() => {
          a.dispose();
        });
        const l = vt(() => e().getEditor()?.getModel()?.uri.scheme === Mt.vscodeNotebookCell),
          [c] = XIt(JOe, n.configurationService, xni),
          u = ja(i, bEl),
          d = Y => i.set(bEl, Y),
          h = ja(i, yEl),
          p = Y => i.set(yEl, Y),
          f = () => {
            const Y = n.themeService.getColorTheme().type,
              Q = Y === Lg.HIGH_CONTRAST_DARK || Y === Lg.HIGH_CONTRAST_LIGHT,
              X = Y === Lg.DARK || Y === Lg.HIGH_CONTRAST_DARK;
            d(Q), p(X);
          };
        f();
        const g = n.themeService.onDidColorThemeChange(() => {
          f();
        });
        Zn(() => {
          g.dispose();
        });
        const _ = ja(i, SEl),
          b = Y => i.set(SEl, Y);
        jn(() => {
          const Y = e().getEditor();
          if (!Y) return;
          const Q = Y.getOption(68);
          b(Q);
          const X = Y.onDidChangeModelOptions(() => {
            const ee = Y.getOption(68);
            b(ee);
          });
          Zn(() => {
            X.dispose();
          });
        });
        const y = ja(i, kEl),
          S = Y => i.set(kEl, Y);
        jn(() => {
          const Y = e().getEditor();
          if (!Y) return;
          const Q = () => {
            const te = Y.getOption(108)?.verticalScrollbarSize ?? 0;
            S(te + 4);
          };
          Q();
          const X = Y.onDidChangeConfiguration(ee => {
            ee.hasChanged(108) && Q();
          });
          Zn(() => {
            X.dispose();
          });
        });
        const k = ja(i, wEl),
          w = Y => i.set(wEl, Y),
          T = ja(i, CEl),
          I = Y => i.set(CEl, Y),
          A = JIt(k),
          P = () => {
            const Y = ws(() => e().line()),
              Q = e().getEditor().getModel();
            if (!Q || Y < 1 || Y > Q.getLineCount()) return;
            const X = e().getEditor().getLayoutInfo();
            if (!X) return;
            const ee = Q.getLineContent(Y),
              te = X.glyphMarginWidth + X.lineNumbersWidth + e().getEditor().getOffsetForColumn(Y, ee.length + 1),
              ie = X.width,
              re = y(),
              le = te + 32 > ie - re - 200;
            T() !== le && I(le);
          };
        jn(q_(A, () => {
          P();
        })), tu(() => {
          P();
        });
        const M = ja(i, TEl),
          N = Y => i.set(TEl, Y),
          O = ja(i, EEl),
          U = Y => i.set(EEl, Y),
          j = vt(() => e().keybindingService?.lookupKeybinding(Jvs)?.getLabel() ?? ""),
          $ = vt(() => e().keybindingService?.lookupKeybinding(Zvs)?.getLabel() ?? ""),
          H = (Y, Q) => T() && !r() && Q.length > 0 ? "" : Y,
          W = () => {
            const Y = e().getEditor();
            if (!Y) return;
            const X = n.diffChangeSourceRegistry.getDescriptorById(e().diffId)?.descriptor,
              ee = X?.changes ?? [];
            if (U(ee.length), !X || ee.length === 0) {
              N(0);
              return;
            }
            const te = ws(() => e().line()),
              ie = Y.getModel()?.getLineCount();
            let re = ee.find(oe => {
              const le = BTt(X, oe);
              return Math.min(le.endLineNumber + 1, ie ?? le.endLineNumber + 1) === te;
            });
            re || (re = Gxn(X, new rr(te, 1)));
            const se = re ? ee.indexOf(re) : -1;
            N(se === -1 ? 0 : se + 1);
          },
          z = Y => {
            const Q = e().getEditor();
            if (!Q) return;
            const ee = n.diffChangeSourceRegistry.getDescriptorById(e().diffId)?.descriptor,
              te = ee?.changes ?? [];
            if (!ee || te.length === 0) return;
            const ie = e().line(),
              re = Q.getModel()?.getLineCount();
            let se = te.find(pe => {
              const me = BTt(ee, pe);
              return Math.min(me.endLineNumber + 1, re ?? me.endLineNumber + 1) === ie;
            });
            se || (se = Gxn(ee, new rr(ie, 1)));
            const oe = se ? te.indexOf(se) : -1,
              ce = oe === -1 ? Y === "next" ? 0 : te.length - 1 : (oe + (Y === "next" ? 1 : -1) + te.length) % te.length,
              ae = te[ce],
              de = BTt(ee, ae),
              ue = Math.min(de.endLineNumber + 1, re ?? de.endLineNumber + 1);
            Q.setPosition({
              lineNumber: ue,
              column: 1
            }), Q.revealLineInCenter(ue);
          },
          K = as(),
          G = vt(() => {
            const Q = n.diffChangeSourceRegistry.getDescriptorById(e().diffId)?.descriptor?.metadata?.composerId;
            return K.composerDataService.isWorktreeComposer(Q);
          });
        return tu(() => {
          W();
          const Q = e().getEditor()?.onDidChangeModelContent(() => ws(W)),
            X = n.diffChangeSourceRegistry.onDidChange(() => ws(W));
          jn(() => {
            e().line(), W();
          }), Zn(() => {
            Q?.dispose(), X?.dispose();
          });
        }), (() => {
          var Y = cXf(),
            Q = Y.firstChild;
          return td(w, Y), Y.style.setProperty("width", "100%"), Y.style.setProperty("visibility", "visible"), Y.style.setProperty("position", "relative"), Y.style.setProperty("pointer-events", "none"), je(Q, Ie(Bt, {
            get when() {
              return Kr(() => O() > 1)() && !l();
            },
            get children() {
              var X = oXf(),
                ee = X.firstChild,
                te = ee.firstChild;
              return je(X, Ie(Z_, {
                get codicon() {
                  return yt.chevronUp;
                },
                onClick: ie => {
                  z("previous"), ie.stopPropagation();
                },
                class: "!text-[var(--vscode-input-foreground)]"
              }), ee), je(ee, M, te), je(ee, O, null), je(X, Ie(Z_, {
                get codicon() {
                  return yt.chevronDown;
                },
                onClick: ie => {
                  z("next"), ie.stopPropagation();
                },
                class: "!text-[var(--vscode-input-foreground)]"
              }), null), X;
            }
          }), null), je(Q, Ie(Bt, {
            get when() {
              return !G();
            },
            get children() {
              return [(() => {
                var X = aXf(),
                  ee = X.firstChild;
                return X.addEventListener("click", te => {
                  l() ? n.diffChangeSourceRegistry.reject(e().diffId) : e().commandService.executeCommand(Jvs, e()), te.stopPropagation();
                }), ee.style.setProperty("display", "flex"), ee.style.setProperty("align-items", "center"), ee.style.setProperty("gap", "4px"), ee.style.setProperty("font-size", "12px"), je(ee, () => H(l() ? "Undo Cell" : "Undo", j()), null), je(ee, Ie(Bt, {
                  get when() {
                    return j();
                  },
                  get children() {
                    var te = _El();
                    return je(te, j), te;
                  }
                }), null), X;
              })(), Ie(Bt, {
                get when() {
                  return !r() || !s();
                },
                get children() {
                  var X = lXf(),
                    ee = X.firstChild;
                  return X.addEventListener("click", te => {
                    l() ? n.diffChangeSourceRegistry.accept(e().diffId) : e().commandService.executeCommand(Zvs, e()), te.stopPropagation();
                  }), ee.style.setProperty("display", "flex"), ee.style.setProperty("align-items", "center"), ee.style.setProperty("font-size", "12px"), ee.style.setProperty("gap", "4px"), je(ee, () => H(l() ? "Keep Cell" : "Keep", $()), null), je(ee, Ie(Bt, {
                    get when() {
                      return $();
                    },
                    get children() {
                      var te = _El();
                      return je(te, $), te;
                    }
                  }), null), X;
                }
              })];
            }
          }), null), Wn(X => {
            var ee = c() ? "true" : "false",
              te = u() ? "true" : "false",
              ie = h() ? "true" : "false",
              re = t.isOnEditorEnd() ? `${_()}px` : "0px",
              se = {
                float: "right",
                display: "flex",
                "flex-direction": "row",
                gap: "2px",
                overflow: "hidden",
                opacity: "1",
                "z-index": "999",
                "margin-right": `${y()}px`,
                "pointer-events": "all",
                ...(t.isOnEditorEnd() ? {
                  "border-top-left-radius": "4px",
                  "border-top-right-radius": "4px",
                  transform: "translateY(-100%)"
                } : {
                  "border-bottom-left-radius": "4px",
                  "border-bottom-right-radius": "4px"
                })
              };
            return ee !== X.e && So(Y, "data-themed-diff", X.e = ee), te !== X.t && So(Y, "data-high-contrast", X.t = te), ie !== X.a && So(Y, "data-dark-theme", X.a = ie), re !== X.o && ((X.o = re) != null ? Y.style.setProperty("margin-top", re) : Y.style.removeProperty("margin-top")), X.i = Ka(Q, se, X.i), X;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0
          }), Y;
        })();
      };
    }
  });
function ES0(t, e) {
  return t.getDomNode() ? t.getTopForLineNumber(e) - t.getScrollTop() : null;
}
var IS0 = L({
    "utils.js"() {
      "use strict";

      E();
    }
  }),
  Lle,
  xS0 = L({
    "inlineDiffPartialWidget.js"() {
      "use strict";

      E(), qn(), lO(), Ve(), ds(), kt(), nu(), Ja(), Ss(), n4e(), yPe(), Hrs(), qc(), n_s(), TS0(), IS0(), Lle = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
          super(), this.id = t, this.diffId = e, this.composerId = n, this._editor = r, this.keybindingService = s, this.commandService = o, this.analyticsService = a, this._reactiveStorageService = l, this._diffChangeSourceRegistry = c, this.instantiationService = u, this.cmdKStateService = d, this._overlayPosition = null, this._position = null, Lle._instances.add(this), this.id = t, this._isMultiDiffEditor = this._editor.getIsMultiDiffEditor?.() ?? !1, this._hasSeenMouseMoveInEditor = !this._isMultiDiffEditor, this._latestInteractionPosition = null, this._latestInteractionSource = "cursor", this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this._domNode = wi("div.acceptRejectPartialEditWidget"), this._domNode.style.display = "none", this._overlayDomNode = wi("div.acceptRejectPartialEditOverlay"), this._overlayDomNode.style.pointerEvents = "none", this._overlayDomNode.style.zIndex = "11", this._overlayDomNode.style.display = "none";
          const h = `${this.id}:overlay`;
          this._overlayWidget = {
            getId: () => h,
            getDomNode: () => this._overlayDomNode,
            getPosition: () => this._overlayPosition
          }, this._editor.addOverlayWidget(this._overlayWidget), [this.line, this.setLine] = this.reactiveStorageRoot.createSignal(i), [this.isOnEditorEnd, this.setIsOnEditorEnd] = this.reactiveStorageRoot.createSignal(!1), this.updatePosition(i), this._register(CS0(this._overlayDomNode, this, this.instantiationService, this.isOnEditorEnd)), this._register(dM.ignoreTarget(this._domNode)), this.allowEditorOverflow = !1, Lle.registerEditorMouseMoveListener(this._editor);
          const p = this._editor;
          this._register({
            dispose: () => Lle.deregisterEditorMouseMoveListener(p)
          }), this._editor.addContentWidget(this), this.layoutOverlayAtAnchor(), this._register(this._editor.onDidChangeModel(() => {
            this.validatePosition(), this.updatePosition(this.line()), this.updateLatestInteraction(this._editor.getPosition(), "cursor"), this.refreshVisibility();
          })), this.reactiveStorageRoot.onChangeEffect({
            deps: [this.line],
            onChange: ({
              deps: f
            }) => {
              this.updatePosition(f[0]), this._editor.layoutContentWidget(this), this.layoutOverlayAtAnchor(), this.refreshVisibility();
            }
          }), this.updateLatestInteraction(this._editor.getPosition(), "cursor"), this.refreshVisibility(), this._register(this._editor.onMouseLeave(() => {
            Lle.handleMouseLeaveEditor(this._editor);
          })), this._register(this._editor.onDidScrollChange(() => {
            this.refreshVisibility(), this.layoutOverlayAtAnchor();
          })), this._register(this._editor.onDidLayoutChange(() => {
            this.layoutOverlayAtAnchor(), this.refreshVisibility();
          })), this._register(this._editor.onDidChangeCursorPosition(f => {
            this.updateLatestInteraction(f.position, "cursor"), this.refreshVisibility();
          })), this._register(this._editor.onDidChangeCursorSelection(f => {
            this.updateLatestInteraction(f.selection.getStartPosition(), "cursor"), this.refreshVisibility();
          })), this._register(this._diffChangeSourceRegistry.onDidChange(() => this.refreshVisibility())), this._register(this.cmdKStateService.onDiffAttachmentChanged(() => this.refreshVisibility()));
        }
        static refreshWidgetsForEditor(t) {
          for (const e of this._instances) e._editor === t && e.refreshVisibility();
        }
        static refreshAllWidgets() {
          for (const t of this._instances) t.refreshVisibility();
        }
        static registerEditorMouseMoveListener(t) {
          const e = this._editorMouseMoveListeners.get(t);
          if (e) {
            e.count++;
            return;
          }
          const n = t.onMouseMove(i => {
            this.handleEditorMouseMoveEvent(t, i);
          });
          this._editorMouseMoveListeners.set(t, {
            count: 1,
            disposable: n
          });
        }
        static deregisterEditorMouseMoveListener(t) {
          const e = this._editorMouseMoveListeners.get(t);
          if (e) {
            if (e.count === 1) {
              e.disposable.dispose(), this._editorMouseMoveListeners.delete(t);
              return;
            }
            e.count--;
          }
        }
        static handleEditorMouseMoveEvent(t, e) {
          let n = !1;
          for (const i of this._instances) i._editor === t && (n = i.handleEditorMouseMove(e) || n);
          n && this.handleMouseMoveInEditor(t);
        }
        static handleMouseMoveInEditor(t) {
          const e = this._activeMouseEditor !== t,
            n = !this._isMouseInsideActiveEditor;
          if (this._activeMouseEditor = t, this._isMouseInsideActiveEditor = !0, e || n) {
            this.refreshAllWidgets();
            return;
          }
          this.refreshWidgetsForEditor(t);
        }
        static handleMouseLeaveEditor(t) {
          this._activeMouseEditor !== t || !this._isMouseInsideActiveEditor || (this._isMouseInsideActiveEditor = !1, this.refreshWidgetsForEditor(t));
        }
        getEditor() {
          return this._editor;
        }
        getComposerRequestID() {
          return this._diffChangeSourceRegistry.getDescriptorById(this.diffId)?.descriptor.metadata?.generationId;
        }
        updateLatestInteraction(t, e) {
          this._latestInteractionPosition = t, this._latestInteractionSource = e;
        }
        handleEditorMouseMove(t) {
          const e = t.target.element;
          return !t.target.position && Vc(e) && this._overlayDomNode.contains(e) ? !1 : (t.target.position && (this._hasSeenMouseMoveInEditor = !0, this.updateLatestInteraction(t.target.position, "mouse")), !0);
        }
        hideOverlay() {
          this._overlayDomNode.style.display = "none";
        }
        layoutOverlayAtAnchor() {
          const t = this._editor.getLayoutInfo(),
            e = ES0(this._editor, this.line());
          if (!t || e === null) {
            this._overlayPosition = null, this.hideOverlay(), this._editor.layoutOverlayWidget(this._overlayWidget);
            return;
          }
          this._overlayDomNode.style.width = `${t.contentWidth}px`, this._overlayPosition = {
            preference: {
              top: e,
              left: t.contentLeft
            }
          }, this._editor.layoutOverlayWidget(this._overlayWidget);
        }
        isLineVisible(t) {
          return this._editor.getVisibleRanges().some(e => e.startLineNumber <= t && t <= e.endLineNumber);
        }
        isWidgetOnEditorEnd(t, e) {
          for (const n of t.changes) {
            const r = BTt(t, n).endLineNumber + 1;
            if (Math.min(r, e) === this.line() && r > e) return !0;
          }
          return !1;
        }
        getFirstVisibleWidgetInEditor() {
          const t = Array.from(Lle._instances).filter(e => e._editor === this._editor).filter(e => e.isLineVisible(e.line()));
          return t.length === 0 ? null : (t.sort((e, n) => {
            const i = e.line() - n.line();
            return i !== 0 ? i : e.id.localeCompare(n.id);
          }), t[0]);
        }
        refreshVisibility() {
          const t = this._editor.getModel();
          if (!t) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          if (this._isMultiDiffEditor && !this._hasSeenMouseMoveInEditor) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          const e = this.line();
          if (!this.isLineVisible(e)) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          if (this._latestInteractionSource === "mouse" && Lle._activeMouseEditor && Lle._activeMouseEditor !== this._editor) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          const n = this._latestInteractionPosition ?? (this._latestInteractionSource === "mouse" ? null : this._editor.getPosition());
          if (!n) {
            this._latestInteractionSource === "mouse" && this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          const i = this._diffChangeSourceRegistry.getDescriptorById(this.diffId);
          if (!i) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          const r = i.descriptor,
            s = t.getLineCount(),
            o = Gxn(r, new rr(n.lineNumber, n.column));
          if (!o) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          const a = $rs(r, o, s);
          let l = e === a;
          if (!l && !this._isMultiDiffEditor && !this.isLineVisible(a) && (l = this.getFirstVisibleWidgetInEditor() === this), !l) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          this._overlayDomNode.style.display = "block", this.layoutOverlayAtAnchor(), this.setIsOnEditorEnd(this.isWidgetOnEditorEnd(r, s));
        }
        updatePosition(t) {
          const e = this._editor.getModel();
          if (!e || t <= 0 || t > e.getLineCount()) {
            this._position = null, this.hideOverlay(), this._overlayPosition = null;
            try {
              this._editor.layoutOverlayWidget(this._overlayWidget);
            } catch {}
            return;
          }
          this._position = {
            position: {
              lineNumber: t,
              column: 1
            },
            preference: [0, 2]
          };
          try {
            this._editor.layoutContentWidget(this);
            try {
              this._editor.layoutOverlayWidget(this._overlayWidget);
            } catch {}
          } catch {
            this._position = null;
          }
        }
        validatePosition() {
          const t = this.line(),
            e = this._editor.getModel();
          if (!e || t <= 0 || t > e.getLineCount()) {
            this._position = null, this.hideOverlay(), this._overlayPosition = null;
            try {
              this._editor.layoutOverlayWidget(this._overlayWidget);
            } catch {}
          }
        }
        dispose() {
          Lle._instances.delete(this), this._editor.removeContentWidget(this);
          try {
            this._editor.removeOverlayWidget(this._overlayWidget);
          } catch {}
          this._domNode && this._domNode.remove(), this._overlayDomNode && this._overlayDomNode.remove(), super.dispose();
        }
        getId() {
          return this.id;
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return this._position;
        }
        getRemovedText() {
          const t = this._diffChangeSourceRegistry.getDescriptorById(this.diffId);
          if (!t) return;
          const e = Gxn(t.descriptor, new rr(this.line(), 1));
          if (e) return e.removedTextLines.join(`
`);
        }
      }, Lle._instances = new Set(), Lle._activeMouseEditor = null, Lle._isMouseInsideActiveEditor = !1, Lle._editorMouseMoveListeners = new Map(), Lle = Ae([F(5, Nl), F(6, sr), F(7, Zr), F(8, ia), F(9, gX), F(10, _n), F(11, aU)], Lle);
    }
  }),
  AS0 = L({
    "removedLineZoneWidget.css"() {}
  }),
  o_s,
  RS0 = L({
    "removedLinesZoneWidget.js"() {
      "use strict";

      E(), ba(), Ve(), ur(), Vp(), AY(), E1t(), tQr(), bph(), qn(), qn(), jl(), AS0(), o_s = class extends qta {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(e, {
            showFrame: !1,
            showArrow: !1,
            ordinal: 2,
            keepEditorSelection: !0,
            moveToLineWhenShown: !1
          }), this._languageService = o, this._themeService = a, this.configurationService = l, this._clickListener = this._disposables.add(new ei()), this._container = null, this._content = null, this._overlay = null, this._renderScheduled = !1, this.id = t, this._lines = n, this._lineTokens = i, this._position = s, this._elementClassName = "inline-diff-removed", this._heightInLines = 1, this.options.ordinal = y4o + 1, this._innerChanges = void 0, this.create(), this._scrollListener = this.editor.onDidScrollChange(u => {
            u.scrollLeftChanged && this._updateHorizontalScroll(u.scrollLeft);
          });
          let c = this.editor.getLayoutInfo();
          this._widthListener = this.editor.onDidLayoutChange(u => {
            (u.wrappingColumn !== c.wrappingColumn || u.contentLeft !== c.contentLeft) && (this._updateLineRendering(), c = u);
          }), this._editorConfigurationListener = this.editor.onDidChangeConfiguration(u => {
            (u.hasChanged(137) || u.hasChanged(141) || u.hasChanged(142)) && this._updateLineRendering();
          }), this._themeListener = this._themeService.onDidColorThemeChange(u => {
            this._setOverlayBackground(u);
          }), this._container !== null && (this._container.style.marginLeft = "1px", this._container.parentElement && this._container.parentElement.classList.add("removed-lines-zone-widget")), this._updateHorizontalScroll(this.editor.getScrollLeft()), this._updateLineRendering();
        }
        _updateLineRendering() {
          !this._container || this._renderScheduled || (this._renderScheduled = !0, al().requestAnimationFrame(() => {
            try {
              const t = this._renderContent();
              this.updateBackgroundColor(), this._content && this._container && this._content.parentNode && this._container.replaceChild(t.content, this._content), this._content = t.content;
              const e = this._heightInLines;
              this._heightInLines = t.heightInLines, this._overlay && (this._overlay.style.width = `${this.editor.getLayoutInfo().contentLeft}px`), e !== this._heightInLines && (this.hide(), this.showWidget());
            } catch (t) {
              console.error("Error during rendering:", t);
            } finally {
              this._renderScheduled = !1;
            }
          }));
        }
        updatePosition(t) {
          if (this._viewZone) {
            if (this._position.lineNumber === t.lineNumber && this._position.column === t.column) return;
            this._position = t, this.updatePositionAndHeight(t, this._heightInLines);
            return;
          }
          this._position = t, this.showWidget();
        }
        updateBackgroundColor() {
          if (!!this._container?.closest(".agent-layout")) {
            const r = "rgba(191, 97, 106, 0.1)";
            this._container && (this._container.style.backgroundColor = r);
            return;
          }
          const e = this.configurationService.getValue(JOe),
            n = this._innerChanges && this._innerChanges.length > 0 ? "hsl(348deg 90% 50% / 15%)" : "hsl(348deg 90% 50% / 25%)",
            i = e ? `var(--vscode-diffEditor-removedLineBackground, ${n})` : n;
          this._container && (this._container.style.backgroundColor = i);
        }
        _fillContainer(t) {
          this._container = t, this._container.style.position = "relative", this._container.style.width = "1000000px", this._clickListener.value = si(this._container, Mr.CLICK, () => {
            const i = al().getSelection();
            if (i && i.toString().trim().length > 0) return;
            const r = this._position.lineNumber + 1;
            this.editor.setPosition({
              lineNumber: r,
              column: 1
            }), this.editor.revealLineInCenter(r), this.editor.focus();
          }), this.updateBackgroundColor(), this._disposables.add(this.configurationService.onDidChangeConfiguration(i => {
            i.affectsConfiguration(JOe) && this.updateBackgroundColor();
          }));
          const e = this._renderContent();
          this._content = e.content, this._heightInLines = e.heightInLines;
          const n = this._getLeftMargin();
          this._overlay = document.createElement("div"), this._overlay.style.width = `${n + 1}px`, this._overlay.style.height = "100%", this._overlay.style.position = "absolute", this._overlay.style.zIndex = "3", this._setOverlayBackground(this._themeService.getColorTheme()), t.appendChild(this._overlay), t.appendChild(this._content), this._updateHorizontalScroll(this.editor.getScrollLeft());
        }
        _setOverlayBackground(t) {
          if (this._overlay) {
            let e = "white";
            const n = t.getColor("editor.background");
            n && (e = n.toString()), this._overlay.style.backgroundColor = e;
          }
        }
        _getWrappedLines() {
          const t = [],
            e = this.editor._getViewModel();
          if (e) for (let n = 0; n < this._lines.length; n++) {
            const i = this._lines[n],
              r = this._lineTokens[n],
              s = r ? new _D(new Uint32Array(Object.values(r.tokens)), r.text, this._languageService.languageIdCodec) : void 0,
              o = e.createLineBreaksComputer();
            o.addRequest(i, null, null);
            const a = o.finalize();
            let l = this._getInnerChangeDecorations(n, i);
            if (a.length === 0 || !a[0]) t.push({
              text: i,
              tokens: s,
              innerChanges: l
            });else for (const c of a) {
              if (!c || !c.breakOffsets) continue;
              let u = 0;
              for (let d = 0; d < c.breakOffsets.length; d++) {
                const h = d < c.breakOffsets.length ? c.breakOffsets[d] : i.length;
                let p = i.slice(u, h),
                  f = 0;
                u !== 0 && (p = " ".repeat(c.wrappedTextIndentLength) + p, f = c.wrappedTextIndentLength);
                const g = l.filter(b => b.startColumn > u && (b.startColumn <= h || d === c.breakOffsets.length - 1)).map(b => new kZ(Math.max(1, b.startColumn - u + f), Math.min(p.length + 1, b.endColumn - u + f), b.className, b.type));
                let _;
                if (s) {
                  const b = s.sliceAndInflate(u, h, 0),
                    y = b.getCount(),
                    S = [];
                  f > 0 && S.push({
                    text: " ".repeat(f),
                    metadata: b.getMetadata(0)
                  });
                  for (let k = 0; k < y; k++) S.push({
                    text: b.getTokenText(k),
                    metadata: b.getMetadata(k)
                  });
                  _ = _D.createFromTextAndMetadata(S, this._languageService.languageIdCodec);
                }
                t.push({
                  text: p,
                  tokens: _,
                  innerChanges: g
                }), u = h;
              }
            }
          }
          return t;
        }
        _getInnerChangeDecorations(t, e) {
          if (!this._innerChanges) return [];
          const n = [];
          for (const i of this._innerChanges) i.originalRange.startLineNumber === t + 1 ? n.push(new kZ(i.originalRange.startColumn, i.originalRange.endLineNumber === t + 1 ? i.originalRange.endColumn : e.length + 1, "inline-diff-inner-change-removed", 0)) : i.originalRange.startLineNumber < t + 1 && i.originalRange.endLineNumber >= t + 1 && n.push(new kZ(1, i.originalRange.endLineNumber === t + 1 ? i.originalRange.endColumn : e.length + 1, "inline-diff-inner-change-removed", 0));
          return n;
        }
        _getLeftMargin() {
          return Math.max(this.editor.getLayoutInfo().contentLeft - 1, 0);
        }
        getHeightInLines() {
          return this._heightInLines;
        }
        _getMaximumHeightInLines() {}
        _renderContent() {
          const t = document.createElement("div"),
            {
              tabSize: e
            } = this.editor.getModel().getOptions(),
            n = this._getWrappedLines();
          Tvk(t, e, n.map(r => ({
            content: r.text,
            decorations: r.innerChanges || [],
            lineTokens: r.tokens ? r.tokens : _D.createEmpty(r.text, this._languageService.languageIdCodec)
          })), this.editor.getOptions(), !0, this._elementClassName), t.className = this._elementClassName;
          const i = this._getLeftMargin();
          return t.style.marginLeft = `${i}px`, {
            content: t,
            heightInLines: n.length
          };
        }
        _updateHorizontalScroll(t) {
          !this._container || !this._overlay || (this._container.style.marginLeft = `${-t}px`, this._overlay.style.marginLeft = `${t}px`);
        }
        showWidget() {
          this.hide(), this.show(this._position, this._heightInLines);
        }
        dispose() {
          super.dispose(), this._scrollListener.dispose(), this._widthListener.dispose(), this._editorConfigurationListener.dispose(), this._themeListener.dispose();
        }
      }, o_s = Ae([F(6, Dh), F(7, Ul), F(8, fi)], o_s);
    }
  });
function Nie(t, e) {
  return Iu.isEqual(t.uri, e);
}
function dXf(t, e) {
  return t ? e.find(i => Nie(i, t) && i.composerMetadata?.composerId)?.composerMetadata?.composerId : void 0;
}
function hXf(t, e) {
  return t.visibleEditorPanes.find(n => hO(n.getControl()) === e)?.group.id;
}
function a_s(t) {
  const e = t.filter(r => !bPe(r.uri)).slice().sort((r, s) => r.createdAt !== void 0 && s.createdAt !== void 0 && r.createdAt !== s.createdAt ? r.createdAt - s.createdAt : Iu.isEqual(r.uri, s.uri) ? r.currentRange.startLineNumber - s.currentRange.startLineNumber : r.uri.toString() < s.uri.toString() ? -1 : 1),
    n = [],
    i = new Set();
  for (const r of e) {
    const s = r.uri.toString();
    i.has(s) || (i.add(s), n.push(r.uri));
  }
  return n;
}
function PS0(t, e, n, i, r) {
  (Lh(n, "jumpOnDiffAccept") ?? !0) && setTimeout(() => {
    const o = t.getModel();
    let a = -1;
    if (o) try {
      a = i.getDescriptors().filter(l => Nie(l, o.uri)).reduce((l, c) => l + c.changes.length, 0);
    } catch {}
    a > 0 ? e.navigateToChange("next") : t.focus();
  }, 50);
}
function p9e(t, e) {
  return t.get(RCe).shouldHideInlineDiffs() && !(e.getIsMultiDiffEditor?.() ?? !1);
}