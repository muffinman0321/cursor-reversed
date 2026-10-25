var onp,
  $9o,
  anp,
  cnp,
  lnp,
  Xlr,
  H9o,
  W9o,
  G9o,
  j9o,
  V9o,
  q9o,
  z9o,
  K9o,
  unp,
  Tj_ = W({
    "renderInlineDiffPartialWidget.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), xo(), hi(), IZi(), ya(), yC(), Q$e(), _0(), bL(), vEt(), b_(), X$e(), zlr(), onp = Et("<div class=inline-diff-nav><span class=inline-diff-nav-counter> of "), $9o = Et("<span class=keyboard-shortcut>"), anp = Et('<button class="hoverButton partialHoverButton secondary-button"><span>'), cnp = Et('<button class="hoverButton partialHoverButton"><span>'), lnp = Et("<div class=inline-diff-outer-container><div class=inline-diff-hover-container>"), Xlr = To(!1), H9o = To(!1), W9o = To(!1), G9o = To(0), j9o = To(18), V9o = To(void 0), q9o = To(!1), z9o = To(0), K9o = To(0), unp = e => {
        const t = He(() => e.thisX),
          n = xr(),
          i = Ug(),
          r = He(() => t().getEditor()?.getIsMultiDiffEditor?.());
        i.set(Xlr, n.diffDecorationVisibilityService.shouldHideInlineDiffs());
        const s = $a(i, Xlr),
          o = Q => i.set(Xlr, Q),
          a = n.diffDecorationVisibilityService.onDidChangeGlobal(() => {
            o(n.diffDecorationVisibilityService.shouldHideInlineDiffs());
          });
        Rn(() => {
          a.dispose();
        });
        const c = He(() => t().getEditor()?.getModel()?.uri.scheme === ft.vscodeNotebookCell),
          [l] = Z$e(lMe, n.configurationService, w_n),
          u = $a(i, H9o),
          h = Q => i.set(H9o, Q),
          p = $a(i, W9o),
          g = Q => i.set(W9o, Q),
          f = () => {
            const Q = n.themeService.getColorTheme().type,
              te = Q === ef.HIGH_CONTRAST_DARK || Q === ef.HIGH_CONTRAST_LIGHT,
              ee = Q === ef.DARK || Q === ef.HIGH_CONTRAST_DARK;
            h(te), g(ee);
          };
        f();
        const v = n.themeService.onDidColorThemeChange(() => {
          f();
        });
        Rn(() => {
          v.dispose();
        });
        const b = $a(i, G9o),
          y = Q => i.set(G9o, Q);
        sn(() => {
          const Q = t().getEditor();
          if (!Q) return;
          const te = Q.getOption(68);
          y(te);
          const ee = Q.onDidChangeModelOptions(() => {
            const ne = Q.getOption(68);
            y(ne);
          });
          Rn(() => {
            ee.dispose();
          });
        });
        const w = $a(i, j9o),
          E = Q => i.set(j9o, Q);
        sn(() => {
          const Q = t().getEditor();
          if (!Q) return;
          const te = () => {
            const oe = Q.getOption(108)?.verticalScrollbarSize ?? 0;
            E(oe + 4);
          };
          te();
          const ee = Q.onDidChangeConfiguration(ne => {
            ne.hasChanged(108) && te();
          });
          Rn(() => {
            ee.dispose();
          });
        });
        const x = $a(i, V9o),
          A = Q => i.set(V9o, Q),
          M = $a(i, q9o),
          D = Q => i.set(q9o, Q),
          L = $rt(x),
          O = () => {
            const Q = yr(() => t().line()),
              te = t().getEditor().getModel();
            if (!te || Q < 1 || Q > te.getLineCount()) return;
            const ee = t().getEditor().getLayoutInfo();
            if (!ee) return;
            const ne = te.getLineContent(Q),
              oe = ee.glyphMarginWidth + ee.lineNumbersWidth + t().getEditor().getOffsetForColumn(Q, ne.length + 1),
              ce = ee.width,
              le = w(),
              pe = oe + 32 > ce - le - 200;
            M() !== pe && D(pe);
          };
        sn(xv(L, () => {
          O();
        })), il(() => {
          O();
        });
        const F = $a(i, z9o),
          H = Q => i.set(z9o, Q),
          B = $a(i, K9o),
          G = Q => i.set(K9o, Q),
          j = He(() => t().keybindingService?.lookupKeybinding(jlr)?.getLabel() ?? ""),
          q = He(() => t().keybindingService?.lookupKeybinding(Glr)?.getLabel() ?? ""),
          z = (Q, te) => M() && !r() && te.length > 0 ? "" : Q,
          Y = () => {
            const Q = t().getEditor();
            if (!Q) return;
            const ee = n.diffChangeSourceRegistry.getDescriptorById(t().diffId)?.descriptor,
              ne = ee?.changes ?? [];
            if (G(ne.length), !ee || ne.length === 0) {
              H(0);
              return;
            }
            const oe = yr(() => t().line()),
              ce = Q.getModel()?.getLineCount();
            let le = ne.find(de => {
              const pe = Rnt(ee, de);
              return Math.min(pe.endLineNumber + 1, ce ?? pe.endLineNumber + 1) === oe;
            });
            le || (le = eqt(ee, new Yn(oe, 1)));
            const ue = le ? ne.indexOf(le) : -1;
            H(ue === -1 ? 0 : ue + 1);
          },
          Z = Q => {
            const te = t().getEditor();
            if (!te) return;
            const ne = n.diffChangeSourceRegistry.getDescriptorById(t().diffId)?.descriptor,
              oe = ne?.changes ?? [];
            if (!ne || oe.length === 0) return;
            const ce = t().line(),
              le = te.getModel()?.getLineCount();
            let ue = oe.find(ke => {
              const Re = Rnt(ne, ke);
              return Math.min(Re.endLineNumber + 1, le ?? Re.endLineNumber + 1) === ce;
            });
            ue || (ue = eqt(ne, new Yn(ce, 1)));
            const de = ue ? oe.indexOf(ue) : -1,
              fe = de === -1 ? Q === "next" ? 0 : oe.length - 1 : (de + (Q === "next" ? 1 : -1) + oe.length) % oe.length,
              me = oe[fe],
              Ce = Rnt(ne, me),
              ye = Math.min(Ce.endLineNumber + 1, le ?? Ce.endLineNumber + 1);
            te.setPosition({
              lineNumber: ye,
              column: 1
            }), te.revealLineInCenter(ye);
          },
          X = xr(),
          K = He(() => {
            const te = n.diffChangeSourceRegistry.getDescriptorById(t().diffId)?.descriptor?.metadata?.composerId;
            return X.composerDataService.isWorktreeComposer(te);
          });
        return il(() => {
          Y();
          const te = t().getEditor()?.onDidChangeModelContent(() => yr(Y)),
            ee = n.diffChangeSourceRegistry.onDidChange(() => yr(Y));
          sn(() => {
            t().line(), Y();
          }), Rn(() => {
            te?.dispose(), ee?.dispose();
          });
        }), (() => {
          var Q = lnp(),
            te = Q.firstChild;
          return ou(A, Q), Q.style.setProperty("width", "100%"), Q.style.setProperty("visibility", "visible"), Q.style.setProperty("position", "relative"), Q.style.setProperty("pointer-events", "none"), Fe(te, _e(Dt, {
            get when() {
              return Wr(() => B() > 1)() && !c();
            },
            get children() {
              var ee = onp(),
                ne = ee.firstChild,
                oe = ne.firstChild;
              return Fe(ee, _e(bv, {
                get codicon() {
                  return Oe.chevronUp;
                },
                onClick: ce => {
                  Z("previous"), ce.stopPropagation();
                },
                class: "!text-[var(--vscode-input-foreground)]"
              }), ne), Fe(ne, F, oe), Fe(ne, B, null), Fe(ee, _e(bv, {
                get codicon() {
                  return Oe.chevronDown;
                },
                onClick: ce => {
                  Z("next"), ce.stopPropagation();
                },
                class: "!text-[var(--vscode-input-foreground)]"
              }), null), ee;
            }
          }), null), Fe(te, _e(Dt, {
            get when() {
              return !K();
            },
            get children() {
              return [(() => {
                var ee = anp(),
                  ne = ee.firstChild;
                return ee.addEventListener("click", oe => {
                  c() ? n.diffChangeSourceRegistry.reject(t().diffId) : t().commandService.executeCommand(jlr, t()), oe.stopPropagation();
                }), ne.style.setProperty("display", "flex"), ne.style.setProperty("align-items", "center"), ne.style.setProperty("gap", "4px"), ne.style.setProperty("font-size", "12px"), Fe(ne, () => z(c() ? "Undo Cell" : "Undo", j()), null), Fe(ne, _e(Dt, {
                  get when() {
                    return j();
                  },
                  get children() {
                    var oe = $9o();
                    return Fe(oe, j), oe;
                  }
                }), null), ee;
              })(), _e(Dt, {
                get when() {
                  return !r() || !s();
                },
                get children() {
                  var ee = cnp(),
                    ne = ee.firstChild;
                  return ee.addEventListener("click", oe => {
                    c() ? n.diffChangeSourceRegistry.accept(t().diffId) : t().commandService.executeCommand(Glr, t()), oe.stopPropagation();
                  }), ne.style.setProperty("display", "flex"), ne.style.setProperty("align-items", "center"), ne.style.setProperty("font-size", "12px"), ne.style.setProperty("gap", "4px"), Fe(ne, () => z(c() ? "Keep Cell" : "Keep", q()), null), Fe(ne, _e(Dt, {
                    get when() {
                      return q();
                    },
                    get children() {
                      var oe = $9o();
                      return Fe(oe, q), oe;
                    }
                  }), null), ee;
                }
              })];
            }
          }), null), Dn(ee => {
            var ne = l() ? "true" : "false",
              oe = u() ? "true" : "false",
              ce = p() ? "true" : "false",
              le = e.isOnEditorEnd() ? `${b()}px` : "0px",
              ue = {
                float: "right",
                display: "flex",
                "flex-direction": "row",
                gap: "2px",
                overflow: "hidden",
                opacity: "1",
                "z-index": "999",
                "margin-right": `${w()}px`,
                "pointer-events": "all",
                ...(e.isOnEditorEnd() ? {
                  "border-top-left-radius": "4px",
                  "border-top-right-radius": "4px",
                  transform: "translateY(-100%)"
                } : {
                  "border-bottom-left-radius": "4px",
                  "border-bottom-right-radius": "4px"
                })
              };
            return ne !== ee.e && Bs(Q, "data-themed-diff", ee.e = ne), oe !== ee.t && Bs(Q, "data-high-contrast", ee.t = oe), ce !== ee.a && Bs(Q, "data-dark-theme", ee.a = ce), le !== ee.o && ((ee.o = le) != null ? Q.style.setProperty("margin-top", le) : Q.style.removeProperty("margin-top")), ee.i = Oa(te, ue, ee.i), ee;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0
          }), Q;
        })();
      };
    }
  });
function Ej_(e, t) {
  return e.getDomNode() ? e.getTopForLineNumber(t) - e.getScrollTop() : null;
}
var Ij_ = W({
    "utils.js"() {
      "use strict";

      I();
    }
  }),
  tQ,
  xj_ = W({
    "inlineDiffPartialWidget.js"() {
      "use strict";

      I(), Jt(), xI(), we(), wi(), nt(), ao(), Na(), ea(), BTe(), Mbe(), IZi(), ya(), zlr(), Tj_(), Ij_(), tQ = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
          super(), this.id = e, this.diffId = t, this.composerId = n, this._editor = r, this.keybindingService = s, this.commandService = o, this.analyticsService = a, this._reactiveStorageService = c, this._diffChangeSourceRegistry = l, this.instantiationService = u, this.cmdKStateService = h, this._overlayPosition = null, this._position = null, tQ._instances.add(this), this.id = e, this._isMultiDiffEditor = this._editor.getIsMultiDiffEditor?.() ?? !1, this._hasSeenMouseMoveInEditor = !this._isMultiDiffEditor, this._latestInteractionPosition = null, this._latestInteractionSource = "cursor", this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this._domNode = ze("div.acceptRejectPartialEditWidget"), this._domNode.style.display = "none", this._overlayDomNode = ze("div.acceptRejectPartialEditOverlay"), this._overlayDomNode.style.pointerEvents = "none", this._overlayDomNode.style.zIndex = "11", this._overlayDomNode.style.display = "none";
          const p = `${this.id}:overlay`;
          this._overlayWidget = {
            getId: () => p,
            getDomNode: () => this._overlayDomNode,
            getPosition: () => this._overlayPosition
          }, this._editor.addOverlayWidget(this._overlayWidget), [this.line, this.setLine] = this.reactiveStorageRoot.createSignal(i), [this.isOnEditorEnd, this.setIsOnEditorEnd] = this.reactiveStorageRoot.createSignal(!1), this.updatePosition(i), this._register(Cj_(this._overlayDomNode, this, this.instantiationService, this.isOnEditorEnd)), this._register(ZT.ignoreTarget(this._domNode)), this.allowEditorOverflow = !1, tQ.registerEditorMouseMoveListener(this._editor);
          const g = this._editor;
          this._register({
            dispose: () => tQ.deregisterEditorMouseMoveListener(g)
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
            tQ.handleMouseLeaveEditor(this._editor);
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
        static refreshWidgetsForEditor(e) {
          for (const t of this._instances) t._editor === e && t.refreshVisibility();
        }
        static refreshAllWidgets() {
          for (const e of this._instances) e.refreshVisibility();
        }
        static registerEditorMouseMoveListener(e) {
          const t = this._editorMouseMoveListeners.get(e);
          if (t) {
            t.count++;
            return;
          }
          const n = e.onMouseMove(i => {
            this.handleEditorMouseMoveEvent(e, i);
          });
          this._editorMouseMoveListeners.set(e, {
            count: 1,
            disposable: n
          });
        }
        static deregisterEditorMouseMoveListener(e) {
          const t = this._editorMouseMoveListeners.get(e);
          if (t) {
            if (t.count === 1) {
              t.disposable.dispose(), this._editorMouseMoveListeners.delete(e);
              return;
            }
            t.count--;
          }
        }
        static handleEditorMouseMoveEvent(e, t) {
          let n = !1;
          for (const i of this._instances) i._editor === e && (n = i.handleEditorMouseMove(t) || n);
          n && this.handleMouseMoveInEditor(e);
        }
        static handleMouseMoveInEditor(e) {
          const t = this._activeMouseEditor !== e,
            n = !this._isMouseInsideActiveEditor;
          if (this._activeMouseEditor = e, this._isMouseInsideActiveEditor = !0, t || n) {
            this.refreshAllWidgets();
            return;
          }
          this.refreshWidgetsForEditor(e);
        }
        static handleMouseLeaveEditor(e) {
          this._activeMouseEditor !== e || !this._isMouseInsideActiveEditor || (this._isMouseInsideActiveEditor = !1, this.refreshWidgetsForEditor(e));
        }
        getEditor() {
          return this._editor;
        }
        getComposerRequestID() {
          return this._diffChangeSourceRegistry.getDescriptorById(this.diffId)?.descriptor.metadata?.generationId;
        }
        updateLatestInteraction(e, t) {
          this._latestInteractionPosition = e, this._latestInteractionSource = t;
        }
        handleEditorMouseMove(e) {
          const t = e.target.element;
          return !e.target.position && cu(t) && this._overlayDomNode.contains(t) ? !1 : (e.target.position && (this._hasSeenMouseMoveInEditor = !0, this.updateLatestInteraction(e.target.position, "mouse")), !0);
        }
        hideOverlay() {
          this._overlayDomNode.style.display = "none";
        }
        layoutOverlayAtAnchor() {
          const e = this._editor.getLayoutInfo(),
            t = Ej_(this._editor, this.line());
          if (!e || t === null) {
            this._overlayPosition = null, this.hideOverlay(), this._editor.layoutOverlayWidget(this._overlayWidget);
            return;
          }
          this._overlayDomNode.style.width = `${e.contentWidth}px`, this._overlayPosition = {
            preference: {
              top: t,
              left: e.contentLeft
            }
          }, this._editor.layoutOverlayWidget(this._overlayWidget);
        }
        isLineVisible(e) {
          return this._editor.getVisibleRanges().some(t => t.startLineNumber <= e && e <= t.endLineNumber);
        }
        isWidgetOnEditorEnd(e, t) {
          for (const n of e.changes) {
            const r = Rnt(e, n).endLineNumber + 1;
            if (Math.min(r, t) === this.line() && r > t) return !0;
          }
          return !1;
        }
        getFirstVisibleWidgetInEditor() {
          const e = Array.from(tQ._instances).filter(t => t._editor === this._editor).filter(t => t.isLineVisible(t.line()));
          return e.length === 0 ? null : (e.sort((t, n) => {
            const i = t.line() - n.line();
            return i !== 0 ? i : t.id.localeCompare(n.id);
          }), e[0]);
        }
        refreshVisibility() {
          const e = this._editor.getModel();
          if (!e) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          if (this._isMultiDiffEditor && !this._hasSeenMouseMoveInEditor) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          const t = this.line();
          if (!this.isLineVisible(t)) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          if (this._latestInteractionSource === "mouse" && tQ._activeMouseEditor && tQ._activeMouseEditor !== this._editor) {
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
            s = e.getLineCount(),
            o = eqt(r, new Yn(n.lineNumber, n.column));
          if (!o) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          const a = EZi(r, o, s);
          let c = t === a;
          if (!c && !this._isMultiDiffEditor && !this.isLineVisible(a) && (c = this.getFirstVisibleWidgetInEditor() === this), !c) {
            this.hideOverlay(), this.setIsOnEditorEnd(!1);
            return;
          }
          this._overlayDomNode.style.display = "block", this.layoutOverlayAtAnchor(), this.setIsOnEditorEnd(this.isWidgetOnEditorEnd(r, s));
        }
        updatePosition(e) {
          const t = this._editor.getModel();
          if (!t || e <= 0 || e > t.getLineCount()) {
            this._position = null, this.hideOverlay(), this._overlayPosition = null;
            try {
              this._editor.layoutOverlayWidget(this._overlayWidget);
            } catch {}
            return;
          }
          this._position = {
            position: {
              lineNumber: e,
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
          const e = this.line(),
            t = this._editor.getModel();
          if (!t || e <= 0 || e > t.getLineCount()) {
            this._position = null, this.hideOverlay(), this._overlayPosition = null;
            try {
              this._editor.layoutOverlayWidget(this._overlayWidget);
            } catch {}
          }
        }
        dispose() {
          tQ._instances.delete(this), this._editor.removeContentWidget(this);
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
          const e = this._diffChangeSourceRegistry.getDescriptorById(this.diffId);
          if (!e) return;
          const t = eqt(e.descriptor, new Yn(this.line(), 1));
          if (t) return t.removedTextLines.join(`
`);
        }
      }, tQ._instances = new Set(), tQ._activeMouseEditor = null, tQ._isMouseInsideActiveEditor = !1, tQ._editorMouseMoveListeners = new Map(), tQ = re([C(5, Yr), C(6, Wn), C(7, Yo), C(8, Co), C(9, sH), C(10, wt), C(11, hB)], tQ);
    }
  }),
  Aj_ = W({
    "removedLineZoneWidget.css"() {}
  }),
  Zlr,
  Rj_ = W({
    "removedLinesZoneWidget.js"() {
      "use strict";

      I(), xo(), we(), Sn(), El(), u$(), tXe(), VHi(), mkn(), Jt(), Jt(), us(), Aj_(), Zlr = class extends c9t {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(t, {
            showFrame: !1,
            showArrow: !1,
            ordinal: 2,
            keepEditorSelection: !0,
            moveToLineWhenShown: !1
          }), this._languageService = o, this._themeService = a, this.configurationService = c, this._clickListener = this._disposables.add(new on()), this._container = null, this._content = null, this._overlay = null, this._renderScheduled = !1, this.id = e, this._lines = n, this._lineTokens = i, this._position = s, this._elementClassName = "inline-diff-removed", this._heightInLines = 1, this.options.ordinal = kis + 1, this._innerChanges = void 0, this.create(), this._scrollListener = this.editor.onDidScrollChange(u => {
            u.scrollLeftChanged && this._updateHorizontalScroll(u.scrollLeft);
          });
          let l = this.editor.getLayoutInfo();
          this._widthListener = this.editor.onDidLayoutChange(u => {
            (u.wrappingColumn !== l.wrappingColumn || u.contentLeft !== l.contentLeft) && (this._updateLineRendering(), l = u);
          }), this._editorConfigurationListener = this.editor.onDidChangeConfiguration(u => {
            (u.hasChanged(137) || u.hasChanged(141) || u.hasChanged(142)) && this._updateLineRendering();
          }), this._themeListener = this._themeService.onDidColorThemeChange(u => {
            this._setOverlayBackground(u);
          }), this._container !== null && (this._container.style.marginLeft = "1px", this._container.parentElement && this._container.parentElement.classList.add("removed-lines-zone-widget")), this._updateHorizontalScroll(this.editor.getScrollLeft()), this._updateLineRendering();
        }
        _updateLineRendering() {
          !this._container || this._renderScheduled || (this._renderScheduled = !0, ua().requestAnimationFrame(() => {
            try {
              const e = this._renderContent();
              this.updateBackgroundColor(), this._content && this._container && this._content.parentNode && this._container.replaceChild(e.content, this._content), this._content = e.content;
              const t = this._heightInLines;
              this._heightInLines = e.heightInLines, this._overlay && (this._overlay.style.width = `${this.editor.getLayoutInfo().contentLeft}px`), t !== this._heightInLines && (this.hide(), this.showWidget());
            } catch (e) {
              console.error("Error during rendering:", e);
            } finally {
              this._renderScheduled = !1;
            }
          }));
        }
        updatePosition(e) {
          if (this._viewZone) {
            if (this._position.lineNumber === e.lineNumber && this._position.column === e.column) return;
            this._position = e, this.updatePositionAndHeight(e, this._heightInLines);
            return;
          }
          this._position = e, this.showWidget();
        }
        updateBackgroundColor() {
          if (!!this._container?.closest(".agent-layout")) {
            const r = "rgba(191, 97, 106, 0.1)";
            this._container && (this._container.style.backgroundColor = r);
            return;
          }
          const t = this.configurationService.getValue(lMe),
            n = this._innerChanges && this._innerChanges.length > 0 ? "hsl(348deg 90% 50% / 15%)" : "hsl(348deg 90% 50% / 25%)",
            i = t ? `var(--vscode-diffEditor-removedLineBackground, ${n})` : n;
          this._container && (this._container.style.backgroundColor = i);
        }
        _fillContainer(e) {
          this._container = e, this._container.style.position = "relative", this._container.style.width = "1000000px", this._clickListener.value = Yt(this._container, On.CLICK, () => {
            const i = ua().getSelection();
            if (i && i.toString().trim().length > 0) return;
            const r = this._position.lineNumber + 1;
            this.editor.setPosition({
              lineNumber: r,
              column: 1
            }), this.editor.revealLineInCenter(r), this.editor.focus();
          }), this.updateBackgroundColor(), this._disposables.add(this.configurationService.onDidChangeConfiguration(i => {
            i.affectsConfiguration(lMe) && this.updateBackgroundColor();
          }));
          const t = this._renderContent();
          this._content = t.content, this._heightInLines = t.heightInLines;
          const n = this._getLeftMargin();
          this._overlay = document.createElement("div"), this._overlay.style.width = `${n + 1}px`, this._overlay.style.height = "100%", this._overlay.style.position = "absolute", this._overlay.style.zIndex = "3", this._setOverlayBackground(this._themeService.getColorTheme()), e.appendChild(this._overlay), e.appendChild(this._content), this._updateHorizontalScroll(this.editor.getScrollLeft());
        }
        _setOverlayBackground(e) {
          if (this._overlay) {
            let t = "white";
            const n = e.getColor("editor.background");
            n && (t = n.toString()), this._overlay.style.backgroundColor = t;
          }
        }
        _getWrappedLines() {
          const e = [],
            t = this.editor._getViewModel();
          if (t) for (let n = 0; n < this._lines.length; n++) {
            const i = this._lines[n],
              r = this._lineTokens[n],
              s = r ? new vA(new Uint32Array(Object.values(r.tokens)), r.text, this._languageService.languageIdCodec) : void 0,
              o = t.createLineBreaksComputer();
            o.addRequest(i, null, null);
            const a = o.finalize();
            let c = this._getInnerChangeDecorations(n, i);
            if (a.length === 0 || !a[0]) e.push({
              text: i,
              tokens: s,
              innerChanges: c
            });else for (const l of a) {
              if (!l || !l.breakOffsets) continue;
              let u = 0;
              for (let h = 0; h < l.breakOffsets.length; h++) {
                const p = h < l.breakOffsets.length ? l.breakOffsets[h] : i.length;
                let g = i.slice(u, p),
                  f = 0;
                u !== 0 && (g = " ".repeat(l.wrappedTextIndentLength) + g, f = l.wrappedTextIndentLength);
                const v = c.filter(y => y.startColumn > u && (y.startColumn <= p || h === l.breakOffsets.length - 1)).map(y => new XW(Math.max(1, y.startColumn - u + f), Math.min(g.length + 1, y.endColumn - u + f), y.className, y.type));
                let b;
                if (s) {
                  const y = s.sliceAndInflate(u, p, 0),
                    w = y.getCount(),
                    E = [];
                  f > 0 && E.push({
                    text: " ".repeat(f),
                    metadata: y.getMetadata(0)
                  });
                  for (let x = 0; x < w; x++) E.push({
                    text: y.getTokenText(x),
                    metadata: y.getMetadata(x)
                  });
                  b = vA.createFromTextAndMetadata(E, this._languageService.languageIdCodec);
                }
                e.push({
                  text: g,
                  tokens: b,
                  innerChanges: v
                }), u = p;
              }
            }
          }
          return e;
        }
        _getInnerChangeDecorations(e, t) {
          if (!this._innerChanges) return [];
          const n = [];
          for (const i of this._innerChanges) i.originalRange.startLineNumber === e + 1 ? n.push(new XW(i.originalRange.startColumn, i.originalRange.endLineNumber === e + 1 ? i.originalRange.endColumn : t.length + 1, "inline-diff-inner-change-removed", 0)) : i.originalRange.startLineNumber < e + 1 && i.originalRange.endLineNumber >= e + 1 && n.push(new XW(1, i.originalRange.endLineNumber === e + 1 ? i.originalRange.endColumn : t.length + 1, "inline-diff-inner-change-removed", 0));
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
          const e = document.createElement("div"),
            {
              tabSize: t
            } = this.editor.getModel().getOptions(),
            n = this._getWrappedLines();
          I7v(e, t, n.map(r => ({
            content: r.text,
            decorations: r.innerChanges || [],
            lineTokens: r.tokens ? r.tokens : vA.createEmpty(r.text, this._languageService.languageIdCodec)
          })), this.editor.getOptions(), !0, this._elementClassName), e.className = this._elementClassName;
          const i = this._getLeftMargin();
          return e.style.marginLeft = `${i}px`, {
            content: e,
            heightInLines: n.length
          };
        }
        _updateHorizontalScroll(e) {
          !this._container || !this._overlay || (this._container.style.marginLeft = `${-e}px`, this._overlay.style.marginLeft = `${e}px`);
        }
        showWidget() {
          this.hide(), this.show(this._position, this._heightInLines);
        }
        dispose() {
          super.dispose(), this._scrollListener.dispose(), this._widthListener.dispose(), this._editorConfigurationListener.dispose(), this._themeListener.dispose();
        }
      }, Zlr = re([C(6, gc), C(7, Gr), C(8, qt)], Zlr);
    }
  });
function xz(e, t) {
  return Sl.isEqual(e.uri, t);
}
function dnp(e, t) {
  return e ? t.find(i => xz(i, e) && i.composerMetadata?.composerId)?.composerMetadata?.composerId : void 0;
}
function hnp(e, t) {
  return e.visibleEditorPanes.find(n => iF(n.getControl()) === t)?.group.id;
}
function Qlr(e) {
  const t = e.filter(r => !QLe(r.uri)).slice().sort((r, s) => r.createdAt !== void 0 && s.createdAt !== void 0 && r.createdAt !== s.createdAt ? r.createdAt - s.createdAt : Sl.isEqual(r.uri, s.uri) ? r.currentRange.startLineNumber - s.currentRange.startLineNumber : r.uri.toString() < s.uri.toString() ? -1 : 1),
    n = [],
    i = new Set();
  for (const r of t) {
    const s = r.uri.toString();
    i.has(s) || (i.add(s), n.push(r.uri));
  }
  return n;
}
function Mj_(e, t, n, i, r) {
  (ph(n, "jumpOnDiffAccept") ?? !0) && setTimeout(() => {
    const o = e.getModel();
    let a = -1;
    if (o) try {
      a = i.getDescriptors().filter(c => xz(c, o.uri)).reduce((c, l) => c + l.changes.length, 0);
    } catch {}
    a > 0 ? t.navigateToChange("next") : e.focus();
  }, 50);
}
function VEe(e, t) {
  return e.get(jhe).shouldHideInlineDiffs() && !(t.getIsMultiDiffEditor?.() ?? !1);
}