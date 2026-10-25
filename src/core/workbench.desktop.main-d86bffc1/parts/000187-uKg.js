uKg = W({
    "gutterFeature.js"() {
      "use strict";

      I(), Jt(), tg(), Rb(), we(), Ya(), ID(), ni(), dn(), yu(), nt(), bA(), uR(), rr(), tG(), Due(), tkn(), unl(), Htl(), Rue(), lKg(), S1i = [], nkn = 35, k1i = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this._diffModel = t, this._editors = n, this._options = i, this._sashLayout = r, this._boundarySashes = s, this._instantiationService = o, this._contextKeyService = a, this._menuService = c, this._menu = this._register(this._menuService.createMenu(Le.DiffEditorHunkToolbar, this._contextKeyService)), this._actions = Yp(this, this._menu.onDidChange, () => this._menu.getActions()), this._hasActions = this._actions.map(u => u.length > 0), this._showSash = Os(this, u => this._options.renderSideBySide.read(u) && this._hasActions.read(u)), this.width = Os(this, u => this._hasActions.read(u) ? nkn : 0), this.elements = _u("div.gutter@gutter", {
            style: {
              position: "absolute",
              height: "100%",
              width: nkn + "px"
            }
          }, []), this._currentDiff = Os(this, u => {
            const h = this._diffModel.read(u);
            if (!h) return;
            const p = h.diff.read(u)?.mappings,
              g = this._editors.modifiedCursor.read(u);
            if (g) return p?.find(f => f.lineRangeMapping.modified.contains(g.lineNumber));
          }), this._selectedDiffs = Os(this, u => {
            const p = this._diffModel.read(u)?.diff.read(u);
            if (!p) return S1i;
            const g = this._editors.modifiedSelections.read(u);
            if (g.every(y => y.isEmpty())) return S1i;
            const f = new OYe(g.map(y => Zl.fromRangeInclusive(y))),
              b = p.mappings.filter(y => y.lineRangeMapping.innerChanges && f.intersects(y.lineRangeMapping.modified)).map(y => ({
                mapping: y,
                rangeMappings: y.lineRangeMapping.innerChanges.filter(w => g.some(E => _t.areIntersecting(w.modifiedRange, E)))
              }));
            return b.length === 0 || b.every(y => y.rangeMappings.length === 0) ? S1i : b;
          }), this._register(mzg(e, this.elements.root)), this._register(Yt(this.elements.root, "click", () => {
            this._editors.modified.focus();
          })), this._register(_Xe(this.elements.root, {
            display: this._hasActions.map(u => u ? "block" : "none")
          })), lue(this, u => this._showSash.read(u) ? new jds(e, this._sashLayout.dimensions, this._options.enableSplitViewResizing, this._boundarySashes, Qis(this, p => this._sashLayout.sashLeft.read(p) - nkn, (p, g) => this._sashLayout.sashLeft.set(p + nkn, g)), () => this._sashLayout.resetSash()) : void 0).recomputeInitiallyAndOnChange(this._store);
          const l = Os(this, u => {
            const h = this._diffModel.read(u);
            if (!h) return [];
            const p = h.diff.read(u);
            if (!p) return [];
            const g = this._selectedDiffs.read(u);
            if (g.length > 0) {
              const v = j3.fromRangeMappings(g.flatMap(b => b.rangeMappings));
              return [new uhs(v, !0, Le.DiffEditorSelectionToolbar, void 0, h.model.original.uri, h.model.modified.uri)];
            }
            const f = this._currentDiff.read(u);
            return p.mappings.map(v => new uhs(v.lineRangeMapping.withInnerChangesFromLineRanges(), v.lineRangeMapping === f?.lineRangeMapping, Le.DiffEditorHunkToolbar, void 0, h.model.original.uri, h.model.modified.uri));
          });
          this._register(new dnl(this._editors.modified, this.elements.root, {
            getIntersectingGutterItems: (u, h) => l.read(h),
            createView: (u, h) => this._instantiationService.createInstance(w1i, u, h, this)
          })), this._register(Yt(this.elements.gutter, On.MOUSE_WHEEL, u => {
            this._editors.modified.getOption(108).handleMouseWheel && this._editors.modified.delegateScrollFromMouseWheelEvent(u);
          }, {
            passive: !1
          }));
        }
        computeStagedValue(e) {
          const t = e.innerChanges ?? [],
            n = new svt(this._editors.modifiedModel.get()),
            i = new svt(this._editors.original.getModel());
          return new wee(t.map(o => o.toTextEdit(n))).apply(i);
        }
        layout(e) {
          this.elements.gutter.style.left = e + "px";
        }
      }, k1i = re([C(6, wt), C(7, Tn), C(8, hu)], k1i), uhs = class {
        constructor(e, t, n, i, r, s) {
          this.mapping = e, this.showAlways = t, this.menuId = n, this.rangeOverride = i, this.originalUri = r, this.modifiedUri = s;
        }
        get id() {
          return this.mapping.modified.toString();
        }
        get range() {
          return this.rangeOverride ?? this.mapping.modified;
        }
      }, w1i = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._item = e, this._elements = _u("div.gutterItem", {
            style: {
              height: "20px",
              width: "34px"
            }
          }, [_u("div.background@background", {}, []), _u("div.buttons@buttons", {}, [])]), this._showAlways = this._item.map(this, s => s.showAlways), this._menuId = this._item.map(this, s => s.menuId), this._isSmall = Qo(this, !1), this._lastItemRange = void 0, this._lastViewRange = void 0;
          const r = this._register(i.createInstance(Lue, "element", {
            instantHover: !0
          }, {
            position: {
              hoverPosition: Al.RIGHT
            }
          }));
          this._register(DSn(t, this._elements.root)), this._register(Kc(s => {
            const o = this._showAlways.read(s);
            this._elements.root.classList.toggle("noTransition", !0), this._elements.root.classList.toggle("showAlways", o), setTimeout(() => {
              this._elements.root.classList.toggle("noTransition", !1);
            }, 0);
          })), this._register(aw((s, o) => {
            this._elements.buttons.replaceChildren();
            const a = o.add(i.createInstance(UV, this._elements.buttons, this._menuId.read(s), {
              orientation: p1.VERTICAL,
              hoverDelegate: r,
              toolbarOptions: {
                primaryGroup: c => c.startsWith("primary")
              },
              overflowBehavior: {
                maxItems: this._isSmall.read(s) ? 1 : 3
              },
              hiddenItemStrategy: 0,
              actionRunner: o.add(new lhs(() => {
                const c = this._item.read(void 0),
                  l = c.mapping;
                return {
                  mapping: l,
                  originalWithModifiedChanges: n.computeStagedValue(l),
                  originalUri: c.originalUri,
                  modifiedUri: c.modifiedUri
                };
              })),
              menuOptions: {
                shouldForwardArgs: !0
              }
            }));
            o.add(a.onDidChangeMenuItems(() => {
              this._lastItemRange && this.layout(this._lastItemRange, this._lastViewRange);
            }));
          }));
        }
        layout(e, t) {
          this._lastItemRange = e, this._lastViewRange = t;
          let n = this._elements.buttons.clientHeight;
          this._isSmall.set(this._item.get().mapping.original.startLineNumber === 1 && e.length < 30, void 0), n = this._elements.buttons.clientHeight;
          const i = e.length / 2 - n / 2,
            r = n;
          let s = e.start + i;
          const o = Oh.tryCreate(r, t.endExclusive - r - n),
            a = Oh.tryCreate(e.start + r, e.endExclusive - n - r);
          a && o && a.start < a.endExclusive && (s = o.clip(s), s = a.clip(s)), this._elements.buttons.style.top = `${s - e.start}px`;
        }
      }, w1i = re([C(3, wt)], w1i);
    }
  }),
  dhs,
  pnl,
  hhs,
  dKg = W({
    "hideUnchangedRegionsConstants.js"() {
      "use strict";

      I(), dhs = 36, pnl = 36, hhs = 12;
    }
  }),
  TXe,
  phs,
  mhs,
  ghs,
  mnl = W({
    "hideUnchangedRegionsFeature.js"() {
      "use strict";

      I(), Jt(), NE(), Si(), kg(), we(), Ya(), Ar(), Ir(), ut(), nt(), bA(), ya(), rr(), Vp(), iG(), Rue(), dKg(), TXe = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._editors = e, this._diffModel = t, this._options = n, this._instantiationService = i, this._modifiedOutlineSource = lue(this, a => {
            const c = this._editors.modifiedModel.read(a),
              l = TXe._breadcrumbsSourceFactory.read(a);
            return !c || !l ? void 0 : l(c, this._instantiationService);
          }), this._isUpdatingHiddenAreas = !1, this._register(this._editors.original.onDidChangeCursorPosition(a => {
            if (a.reason === 1) return;
            const c = this._diffModel.get();
            Gh(l => {
              for (const u of this._editors.original.getSelections() || []) c?.ensureOriginalLineIsVisible(u.getStartPosition().lineNumber, 0, l), c?.ensureOriginalLineIsVisible(u.getEndPosition().lineNumber, 0, l);
            });
          })), this._register(this._editors.modified.onDidChangeCursorPosition(a => {
            if (a.reason === 1) return;
            const c = this._diffModel.get();
            Gh(l => {
              for (const u of this._editors.modified.getSelections() || []) c?.ensureModifiedLineIsVisible(u.getStartPosition().lineNumber, 0, l), c?.ensureModifiedLineIsVisible(u.getEndPosition().lineNumber, 0, l);
            });
          }));
          const r = this._diffModel.map((a, c) => {
            const l = a?.unchangedRegions.read(c) ?? [];
            return l.length === 1 && l[0].modifiedLineNumber === 1 && l[0].lineCount === this._editors.modifiedModel.read(c)?.getLineCount() ? [] : l;
          });
          this.viewZones = lee(this, (a, c) => {
            const l = this._modifiedOutlineSource.read(a);
            if (!l) return {
              origViewZones: [],
              modViewZones: []
            };
            const u = [],
              h = [],
              p = this._options.renderSideBySide.read(a),
              g = this._options.compactMode.read(a),
              f = this._editors.modifiedModel.read(a)?.getLineCount(),
              v = r.read(a);
            for (let b = 0; b < v.length; b++) {
              const y = v[b];
              if (!y.shouldHideControls(a)) {
                if (g) {
                  const w = y.getHiddenModifiedRange(a),
                    E = w.startLineNumber === 1,
                    x = f !== void 0 && w.endLineNumberExclusive === f + 1;
                  if (E || x) continue;
                }
                if (g) {
                  {
                    const w = Os(this, x => y.getHiddenOriginalRange(x).startLineNumber - 1),
                      E = new Xft(w, hhs);
                    u.push(E), c.add(new phs(this._editors.original, E, y, !p));
                  }
                  {
                    const w = Os(this, x => y.getHiddenModifiedRange(x).startLineNumber - 1),
                      E = new Xft(w, hhs);
                    h.push(E), c.add(new phs(this._editors.modified, E, y));
                  }
                } else {
                  const E = b === v.length - 1 ? 2 : 0;
                  if (p) {
                    const x = Os(this, M => y.getHiddenOriginalRange(M).startLineNumber - 1),
                      A = new Xft(x, dhs + E);
                    u.push(A), c.add(new ghs(this._editors.original, A, y, y.originalUnchangedRange, !p, l, M => this._diffModel.get().ensureModifiedLineIsVisible(M, 2, void 0), this._options));
                  }
                  {
                    const x = Os(this, D => y.getHiddenModifiedRange(D).startLineNumber - 1),
                      A = p ? dhs : pnl,
                      M = new Xft(x, A + E);
                    h.push(M), c.add(new ghs(this._editors.modified, M, y, y.modifiedUnchangedRange, !1, l, D => this._diffModel.get().ensureModifiedLineIsVisible(D, 2, void 0), this._options));
                  }
                }
              }
            }
            return {
              origViewZones: u,
              modViewZones: h
            };
          });
          const s = {
              description: "unchanged lines",
              className: "diff-unchanged-lines",
              isWholeLine: !0
            },
            o = {
              description: "Fold Unchanged",
              glyphMarginHoverMessage: new Lc(void 0, {
                isTrusted: !0,
                supportThemeIcons: !0
              }).appendMarkdown(k(243, null)),
              glyphMarginClassName: "fold-unchanged " + Ft.asClassName(Oe.fold),
              zIndex: 10001
            };
          this._register(W0i(this._editors.original, Os(this, a => {
            const c = r.read(a),
              l = c.map(u => ({
                range: u.originalUnchangedRange.toInclusiveRange(),
                options: s
              }));
            for (const u of c) u.shouldHideControls(a) && l.push({
              range: _t.fromPositions(new Yn(u.originalLineNumber, 1)),
              options: o
            });
            return l;
          }))), this._register(W0i(this._editors.modified, Os(this, a => {
            const c = r.read(a),
              l = c.map(u => ({
                range: u.modifiedUnchangedRange.toInclusiveRange(),
                options: s
              }));
            for (const u of c) u.shouldHideControls(a) && l.push({
              range: Zl.ofLength(u.modifiedLineNumber, 1).toInclusiveRange(),
              options: o
            });
            return l;
          }))), this._register(Kc(a => {
            const c = r.read(a);
            this._isUpdatingHiddenAreas = !0;
            try {
              this._editors.original.setHiddenAreas(c.map(l => l.getHiddenOriginalRange(a).toInclusiveRange()).filter(Pl)), this._editors.modified.setHiddenAreas(c.map(l => l.getHiddenModifiedRange(a).toInclusiveRange()).filter(Pl));
            } finally {
              this._isUpdatingHiddenAreas = !1;
            }
          })), this._register(this._editors.modified.onMouseUp(a => {
            if (!a.event.rightButton && a.target.position && a.target.element?.className.includes("fold-unchanged")) {
              const c = a.target.position.lineNumber,
                l = this._diffModel.get();
              if (!l) return;
              const u = l.unchangedRegions.get().find(h => h.modifiedUnchangedRange.includes(c));
              if (!u) return;
              u.collapseAll(void 0), a.event.stopPropagation(), a.event.preventDefault();
            }
          })), this._register(this._editors.original.onMouseUp(a => {
            if (!a.event.rightButton && a.target.position && a.target.element?.className.includes("fold-unchanged")) {
              const c = a.target.position.lineNumber,
                l = this._diffModel.get();
              if (!l) return;
              const u = l.unchangedRegions.get().find(h => h.originalUnchangedRange.includes(c));
              if (!u) return;
              u.collapseAll(void 0), a.event.stopPropagation(), a.event.preventDefault();
            }
          }));
        }
        static setBreadcrumbsSourceFactory(e) {
          this._breadcrumbsSourceFactory.set(e, void 0);
        }
        get isUpdatingHiddenAreas() {
          return this._isUpdatingHiddenAreas;
        }
      }, TXe._breadcrumbsSourceFactory = Qo(TXe, () => ({
        dispose() {},
        getBreadcrumbItems(e, t) {
          return [];
        }
      })), TXe = re([C(3, wt)], TXe), phs = class extends j0i {
        constructor(e, t, n, i = !1) {
          const r = _u("div.diff-hidden-lines-widget");
          super(e, t, r.root), this._unchangedRegion = n, this._hide = i, this._nodes = _u("div.diff-hidden-lines-compact", [_u("div.line-left", []), _u("div.text@text", []), _u("div.line-right", [])]), r.root.appendChild(this._nodes.root), this._hide && this._nodes.root.replaceChildren(), this._register(Kc(s => {
            if (!this._hide) {
              const o = this._unchangedRegion.getHiddenModifiedRange(s).length,
                a = k(244, null, o);
              this._nodes.text.innerText = a;
            }
          }));
        }
      }, mhs = class gPr extends j0i {
        constructor(t, n, i, r, s, o, a, c) {
          const l = _u("div.diff-hidden-lines-widget");
          super(t, n, l.root), this._editor = t, this._unchangedRegion = i, this._unchangedRegionRange = r, this._hide = s, this._modifiedOutlineSource = o, this._revealModifiedHiddenLine = a, this._options = c, this._nodes = _u("div.diff-hidden-lines", [_u("div.top@top", {
            title: k(245, null)
          }), _u("div.center@content", {
            style: {
              display: "flex"
            }
          }, [_u("div@first", {
            class: "diff-show-more-lines",
            style: {
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "0px",
              flexShrink: "0"
            }
          }, [ze("a", {
            title: k(246, null),
            role: "button",
            onclick: () => {
              this._unchangedRegion.showMoreAbove(gPr._linesPerClick, void 0);
            }
          }, ...bS("$(chevron-up)")), ze("a", {
            title: k(247, null),
            role: "button",
            onclick: () => {
              this._unchangedRegion.showMoreBelow(gPr._linesPerClick, void 0);
            }
          }, ...bS("$(chevron-down)"))]), _u("div@others", {
            style: {
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }
          })]), _u("div.bottom@bottom", {
            title: k(248, null),
            role: "button"
          })]), l.root.appendChild(this._nodes.root), this._nodes.others.style.display = "flex", this._nodes.others.style.alignItems = "center", this._nodes.others.style.flexGrow = "1", this._nodes.others.style.gap = "6px";
          const u = p => {
            const g = p.target;
            if (g.closest("a, .breadcrumb-item") || g.classList.contains("codicon")) return;
            const f = this._editor.getModel();
            if (!f) return;
            const v = this._unchangedRegion.visibleLineCountTop.get(),
              b = this._unchangedRegion.visibleLineCountBottom.get(),
              y = this._unchangedRegion.lineCount - v - b;
            if (y <= 0) return;
            const w = this._unchangedRegionRange.startLineNumber,
              E = this._unchangedRegionRange.endLineNumberExclusive,
              x = f.getLineCount(),
              A = w > 1 || v > 0,
              M = E <= x || b > 0,
              D = Math.min(gPr._linesPerClick, y);
            let L = 0,
              O = 0;
            A && M ? (L = Math.min(Math.ceil(D / 2), y), O = D - L) : A ? L = D : O = D, this._revealLinesAboveWithScrollCompensation(L), O > 0 && this._unchangedRegion.showMoreBelow(O, void 0);
          };
          this._nodes.content.addEventListener("click", u), this._register({
            dispose: () => {
              this._nodes.content.removeEventListener("click", u);
            }
          }), this._hide ? Cp(this._nodes.first) : this._register(_Xe(this._nodes.first, {
            width: fR(this._editor).layoutInfoContentLeft
          })), this._register(Kc(p => {
            const g = this._unchangedRegion.visibleLineCountTop.read(p) + this._unchangedRegion.visibleLineCountBottom.read(p) === this._unchangedRegion.lineCount;
            this._nodes.bottom.classList.toggle("canMoveTop", !g), this._nodes.bottom.classList.toggle("canMoveBottom", this._unchangedRegion.visibleLineCountBottom.read(p) > 0), this._nodes.top.classList.toggle("canMoveTop", this._unchangedRegion.visibleLineCountTop.read(p) > 0), this._nodes.top.classList.toggle("canMoveBottom", !g);
            const f = this._unchangedRegion.isDragged.read(p),
              v = this._editor.getDomNode();
            v && (v.classList.toggle("draggingUnchangedRegion", !!f), f === "top" ? (v.classList.toggle("canMoveTop", this._unchangedRegion.visibleLineCountTop.read(p) > 0), v.classList.toggle("canMoveBottom", !g)) : f === "bottom" ? (v.classList.toggle("canMoveTop", !g), v.classList.toggle("canMoveBottom", this._unchangedRegion.visibleLineCountBottom.read(p) > 0)) : (v.classList.toggle("canMoveTop", !1), v.classList.toggle("canMoveBottom", !1)));
          }));
          const h = this._editor;
          this._register(Yt(this._nodes.top, "mousedown", p => {
            if (p.button !== 0) return;
            this._nodes.top.classList.toggle("dragging", !0), this._nodes.root.classList.toggle("dragging", !0), p.preventDefault();
            const g = p.clientY;
            let f = !1;
            const v = this._unchangedRegion.visibleLineCountTop.get();
            this._unchangedRegion.isDragged.set("top", void 0);
            const b = Ii(this._nodes.top),
              y = Yt(b, "mousemove", E => {
                const A = E.clientY - g;
                f = f || Math.abs(A) > 2;
                const M = Math.round(A / h.getOption(68)),
                  D = Math.max(0, Math.min(v + M, this._unchangedRegion.getMaxVisibleLineCountTop()));
                this._unchangedRegion.visibleLineCountTop.set(D, void 0);
              }),
              w = Yt(b, "mouseup", E => {
                f || this._revealLinesAboveWithScrollCompensation(this._options.hideUnchangedRegionsRevealLineCount.get()), this._nodes.top.classList.toggle("dragging", !1), this._nodes.root.classList.toggle("dragging", !1), this._unchangedRegion.isDragged.set(void 0, void 0), y.dispose(), w.dispose();
              });
          })), this._register(Yt(this._nodes.bottom, "mousedown", p => {
            if (p.button !== 0) return;
            this._nodes.bottom.classList.toggle("dragging", !0), this._nodes.root.classList.toggle("dragging", !0), p.preventDefault();
            const g = p.clientY;
            let f = !1;
            const v = this._unchangedRegion.visibleLineCountBottom.get();
            this._unchangedRegion.isDragged.set("bottom", void 0);
            const b = Ii(this._nodes.bottom),
              y = Yt(b, "mousemove", E => {
                const A = E.clientY - g;
                f = f || Math.abs(A) > 2;
                const M = Math.round(A / h.getOption(68)),
                  D = Math.max(0, Math.min(v - M, this._unchangedRegion.getMaxVisibleLineCountBottom())),
                  L = this._unchangedRegionRange.endLineNumberExclusive > h.getModel().getLineCount() ? h.getContentHeight() : h.getTopForLineNumber(this._unchangedRegionRange.endLineNumberExclusive);
                this._unchangedRegion.visibleLineCountBottom.set(D, void 0);
                const O = this._unchangedRegionRange.endLineNumberExclusive > h.getModel().getLineCount() ? h.getContentHeight() : h.getTopForLineNumber(this._unchangedRegionRange.endLineNumberExclusive);
                h.setScrollTop(h.getScrollTop() + (O - L));
              }),
              w = Yt(b, "mouseup", E => {
                if (this._unchangedRegion.isDragged.set(void 0, void 0), !f) {
                  const x = h.getTopForLineNumber(this._unchangedRegionRange.endLineNumberExclusive);
                  this._unchangedRegion.showMoreBelow(this._options.hideUnchangedRegionsRevealLineCount.get(), void 0);
                  const A = h.getTopForLineNumber(this._unchangedRegionRange.endLineNumberExclusive);
                  h.setScrollTop(h.getScrollTop() + (A - x));
                }
                this._nodes.bottom.classList.toggle("dragging", !1), this._nodes.root.classList.toggle("dragging", !1), y.dispose(), w.dispose();
              });
          })), this._register(Kc(p => {
            const g = [];
            if (!this._hide) {
              const f = i.getHiddenModifiedRange(p).length,
                v = k(249, null, f),
                b = ze("span", {
                  title: k(250, null)
                }, v);
              b.classList.add("diff-hidden-lines-text"), b.style.flexGrow = "1", g.push(b);
              const y = ze("a", {
                class: "diff-hidden-lines-expand-all",
                role: "button",
                title: k(251, null)
              }, k(252, null));
              y.addEventListener("click", x => {
                x.preventDefault(), x.stopPropagation(), this._unchangedRegion.showAll(void 0);
              }), g.push(y);
              const w = this._unchangedRegion.getHiddenModifiedRange(p),
                E = this._modifiedOutlineSource.getBreadcrumbItems(w, p);
              if (E.length > 0) {
                g.push(ze("span", {
                  class: "diff-hidden-lines-separator"
                }, "\xA0\xA0\u2022\xA0\xA0"));
                for (let x = 0; x < E.length; x++) {
                  const A = E[x],
                    M = XCe.toIcon(A.kind),
                    D = _u("div.breadcrumb-item", {
                      style: {
                        display: "flex",
                        alignItems: "center"
                      }
                    }, [D5(M), "\xA0", A.name, ...(x === E.length - 1 ? [] : [D5(Oe.chevronRight)])]).root;
                  g.push(D), D.onclick = () => {
                    this._revealModifiedHiddenLine(A.startLineNumber);
                  };
                }
              }
            }
            Cp(this._nodes.others, ...g);
          }));
        }
        _revealLinesAboveWithScrollCompensation(t) {
          if (t <= 0) return;
          const n = this._unchangedRegion.getHiddenModifiedRange(void 0).startLineNumber,
            i = this._editor.getTopForLineNumber(n);
          this._unchangedRegion.showMoreAbove(t, void 0);
          const r = this._unchangedRegion.getHiddenModifiedRange(void 0).startLineNumber,
            o = this._editor.getTopForLineNumber(r) - i,
            a = new CustomEvent("diff-editor-scroll-compensate", {
              bubbles: !0,
              detail: {
                scrollDelta: o
              }
            });
          this._editor.getDomNode()?.dispatchEvent(a), this._editor.setScrollTop(this._editor.getScrollTop() + o);
        }
      }, mhs._linesPerClick = 20, ghs = mhs;
    }
  }),
  C1i,
  gnl,
  fhs,
  vhs,
  hKg = W({
    "revertButtonsFeature.js"() {
      "use strict";

      I(), Jt(), NE(), Si(), we(), Ya(), bA(), rr(), Due(), Ab(), ut(), C1i = [], gnl = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._editors = e, this._diffModel = t, this._options = n, this._widget = i, this._selectedDiffs = Os(this, r => {
            const o = this._diffModel.read(r)?.diff.read(r);
            if (!o) return C1i;
            const a = this._editors.modifiedSelections.read(r);
            if (a.every(h => h.isEmpty())) return C1i;
            const c = new OYe(a.map(h => Zl.fromRangeInclusive(h))),
              u = o.mappings.filter(h => h.lineRangeMapping.innerChanges && c.intersects(h.lineRangeMapping.modified)).map(h => ({
                mapping: h,
                rangeMappings: h.lineRangeMapping.innerChanges.filter(p => a.some(g => _t.areIntersecting(p.modifiedRange, g)))
              }));
            return u.length === 0 || u.every(h => h.rangeMappings.length === 0) ? C1i : u;
          }), this._register(aw((r, s) => {
            if (!this._options.shouldRenderOldRevertArrows.read(r)) return;
            const o = this._diffModel.read(r),
              a = o?.diff.read(r);
            if (!o || !a || o.movedTextToCompare.read(r)) return;
            const c = [],
              l = this._selectedDiffs.read(r),
              u = new Set(l.map(h => h.mapping));
            if (l.length > 0) {
              const h = this._editors.modifiedSelections.read(r),
                p = s.add(new vhs(h[h.length - 1].positionLineNumber, this._widget, l.flatMap(g => g.rangeMappings), !0));
              this._editors.modified.addGlyphMarginWidget(p), c.push(p);
            }
            for (const h of a.mappings) if (!u.has(h) && !h.lineRangeMapping.modified.isEmpty && h.lineRangeMapping.innerChanges) {
              const p = s.add(new vhs(h.lineRangeMapping.modified.startLineNumber, this._widget, h.lineRangeMapping, !1));
              this._editors.modified.addGlyphMarginWidget(p), c.push(p);
            }
            s.add(en(() => {
              for (const h of c) this._editors.modified.removeGlyphMarginWidget(h);
            }));
          }));
        }
      }, fhs = class RYm extends Ee {
        constructor(t, n, i, r) {
          super(), this._lineNumber = t, this._widget = n, this._diffs = i, this._revertSelection = r, this._id = `revertButton${RYm.counter++}`, this._domNode = _u("div.revertButton", {
            title: this._revertSelection ? k(257, null) : k(258, null)
          }, [D5(Oe.arrowRight)]).root, this._register(Yt(this._domNode, On.MOUSE_DOWN, s => {
            s.button !== 2 && (s.stopPropagation(), s.preventDefault());
          })), this._register(Yt(this._domNode, On.MOUSE_UP, s => {
            s.stopPropagation(), s.preventDefault();
          })), this._register(Yt(this._domNode, On.CLICK, s => {
            this._diffs instanceof Mue ? this._widget.revert(this._diffs) : this._widget.revertRangeMappings(this._diffs), s.stopPropagation(), s.preventDefault();
          }));
        }
        getId() {
          return this._id;
        }
        getDomNode() {
          return this._domNode;
        }
        getPosition() {
          return {
            lane: MU.Right,
            range: {
              startColumn: 1,
              startLineNumber: this._lineNumber,
              endColumn: 1,
              endLineNumber: this._lineNumber
            },
            zIndex: 10001
          };
        }
      }, fhs.counter = 0, vhs = fhs;
    }
  }),
  pKg = W({
    "style.css"() {}
  })