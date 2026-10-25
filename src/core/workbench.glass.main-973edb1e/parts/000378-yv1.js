yv1 = L({
    "gutterFeature.js"() {
      "use strict";

      E(), qn(), FT(), x0(), Ve(), Qc(), C0e(), ss(), Vi(), f1(), kt(), yD(), $3(), Js(), IZ(), k0e(), Gci(), wdh(), Juh(), y0e(), bv1(), z2r = [], qci = 35, V2r = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this._diffModel = e, this._editors = n, this._options = i, this._sashLayout = r, this._boundarySashes = s, this._instantiationService = o, this._contextKeyService = a, this._menuService = l, this._menu = this._register(this._menuService.createMenu(Nt.DiffEditorHunkToolbar, this._contextKeyService)), this._actions = qv(this, this._menu.onDidChange, () => this._menu.getActions()), this._hasActions = this._actions.map(u => u.length > 0), this._showSash = ea(this, u => this._options.renderSideBySide.read(u) && this._hasActions.read(u)), this.width = ea(this, u => this._hasActions.read(u) ? qci : 0), this.elements = wv("div.gutter@gutter", {
            style: {
              position: "absolute",
              height: "100%",
              width: qci + "px"
            }
          }, []), this._currentDiff = ea(this, u => {
            const d = this._diffModel.read(u);
            if (!d) return;
            const h = d.diff.read(u)?.mappings,
              p = this._editors.modifiedCursor.read(u);
            if (p) return h?.find(f => f.lineRangeMapping.modified.contains(p.lineNumber));
          }), this._selectedDiffs = ea(this, u => {
            const h = this._diffModel.read(u)?.diff.read(u);
            if (!h) return z2r;
            const p = this._editors.modifiedSelections.read(u);
            if (p.every(b => b.isEmpty())) return z2r;
            const f = new a1t(p.map(b => md.fromRangeInclusive(b))),
              _ = h.mappings.filter(b => b.lineRangeMapping.innerChanges && f.intersects(b.lineRangeMapping.modified)).map(b => ({
                mapping: b,
                rangeMappings: b.lineRangeMapping.innerChanges.filter(y => p.some(S => zt.areIntersecting(y.modifiedRange, S)))
              }));
            return _.length === 0 || _.every(b => b.rangeMappings.length === 0) ? z2r : _;
          }), this._register(Sg1(t, this.elements.root)), this._register(si(this.elements.root, "click", () => {
            this._editors.modified.focus();
          })), this._register(G1t(this.elements.root, {
            display: this._hasActions.map(u => u ? "block" : "none")
          })), n0e(this, u => this._showSash.read(u) ? new gea(t, this._sashLayout.dimensions, this._options.enableSplitViewResizing, this._boundarySashes, PVo(this, h => this._sashLayout.sashLeft.read(h) - qci, (h, p) => this._sashLayout.sashLeft.set(h + qci, p)), () => this._sashLayout.resetSash()) : void 0).recomputeInitiallyAndOnChange(this._store);
          const c = ea(this, u => {
            const d = this._diffModel.read(u);
            if (!d) return [];
            const h = d.diff.read(u);
            if (!h) return [];
            const p = this._selectedDiffs.read(u);
            if (p.length > 0) {
              const g = O8.fromRangeMappings(p.flatMap(_ => _.rangeMappings));
              return [new Oea(g, !0, Nt.DiffEditorSelectionToolbar, void 0, d.model.original.uri, d.model.modified.uri)];
            }
            const f = this._currentDiff.read(u);
            return h.mappings.map(g => new Oea(g.lineRangeMapping.withInnerChangesFromLineRanges(), g.lineRangeMapping === f?.lineRangeMapping, Nt.DiffEditorHunkToolbar, void 0, d.model.original.uri, d.model.modified.uri));
          });
          this._register(new Cdh(this._editors.modified, this.elements.root, {
            getIntersectingGutterItems: (u, d) => c.read(d),
            createView: (u, d) => this._instantiationService.createInstance(K2r, u, d, this)
          })), this._register(si(this.elements.gutter, Mr.MOUSE_WHEEL, u => {
            this._editors.modified.getOption(108).handleMouseWheel && this._editors.modified.delegateScrollFromMouseWheelEvent(u);
          }, {
            passive: !1
          }));
        }
        computeStagedValue(t) {
          const e = t.innerChanges ?? [],
            n = new I8t(this._editors.modifiedModel.get()),
            i = new I8t(this._editors.original.getModel());
          return new mhe(e.map(o => o.toTextEdit(n))).apply(i);
        }
        layout(t) {
          this.elements.gutter.style.left = t + "px";
        }
      }, V2r = Ae([F(6, _n), F(7, Dr), F(8, Db)], V2r), Oea = class {
        constructor(t, e, n, i, r, s) {
          this.mapping = t, this.showAlways = e, this.menuId = n, this.rangeOverride = i, this.originalUri = r, this.modifiedUri = s;
        }
        get id() {
          return this.mapping.modified.toString();
        }
        get range() {
          return this.rangeOverride ?? this.mapping.modified;
        }
      }, K2r = class extends at {
        constructor(t, e, n, i) {
          super(), this._item = t, this._elements = wv("div.gutterItem", {
            style: {
              height: "20px",
              width: "34px"
            }
          }, [wv("div.background@background", {}, []), wv("div.buttons@buttons", {}, [])]), this._showAlways = this._item.map(this, s => s.showAlways), this._menuId = this._item.map(this, s => s.menuId), this._isSmall = Sc(this, !1), this._lastItemRange = void 0, this._lastViewRange = void 0;
          const r = this._register(i.createInstance(Knt, "element", {
            instantHover: !0
          }, {
            position: {
              hoverPosition: $u.RIGHT
            }
          }));
          this._register(Sci(e, this._elements.root)), this._register(eh(s => {
            const o = this._showAlways.read(s);
            this._elements.root.classList.toggle("noTransition", !0), this._elements.root.classList.toggle("showAlways", o), setTimeout(() => {
              this._elements.root.classList.toggle("noTransition", !1);
            }, 0);
          })), this._register(BI((s, o) => {
            this._elements.buttons.replaceChildren();
            const a = o.add(i.createInstance(Q1t, this._elements.buttons, this._menuId.read(s), {
              orientation: hM.VERTICAL,
              hoverDelegate: r,
              toolbarOptions: {
                primaryGroup: l => l.startsWith("primary")
              },
              overflowBehavior: {
                maxItems: this._isSmall.read(s) ? 1 : 3
              },
              hiddenItemStrategy: 0,
              actionRunner: o.add(new Lea(() => {
                const l = this._item.read(void 0),
                  c = l.mapping;
                return {
                  mapping: c,
                  originalWithModifiedChanges: n.computeStagedValue(c),
                  originalUri: l.originalUri,
                  modifiedUri: l.modifiedUri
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
        layout(t, e) {
          this._lastItemRange = t, this._lastViewRange = e;
          let n = this._elements.buttons.clientHeight;
          this._isSmall.set(this._item.get().mapping.original.startLineNumber === 1 && t.length < 30, void 0), n = this._elements.buttons.clientHeight;
          const i = t.length / 2 - n / 2,
            r = n;
          let s = t.start + i;
          const o = km.tryCreate(r, e.endExclusive - r - n),
            a = km.tryCreate(t.start + r, t.endExclusive - n - r);
          a && o && a.start < a.endExclusive && (s = o.clip(s), s = a.clip(s)), this._elements.buttons.style.top = `${s - t.start}px`;
        }
      }, K2r = Ae([F(3, _n)], K2r);
    }
  }),
  Fea,
  Edh,
  Bea,
  Sv1 = L({
    "hideUnchangedRegionsConstants.js"() {
      "use strict";

      E(), Fea = 36, Edh = 36, Bea = 12;
    }
  }),
  Z1t,
  Uea,
  jea,
  $ea,
  Idh = L({
    "hideUnchangedRegionsFeature.js"() {
      "use strict";

      E(), qn(), AW(), vs(), Rk(), Ve(), Qc(), na(), Eo(), Lt(), kt(), yD(), qc(), Js(), Ey(), AZ(), y0e(), Sv1(), Z1t = class extends at {
        constructor(t, e, n, i) {
          super(), this._editors = t, this._diffModel = e, this._options = n, this._instantiationService = i, this._modifiedOutlineSource = n0e(this, a => {
            const l = this._editors.modifiedModel.read(a),
              c = Z1t._breadcrumbsSourceFactory.read(a);
            return !l || !c ? void 0 : c(l, this._instantiationService);
          }), this._isUpdatingHiddenAreas = !1, this._register(this._editors.original.onDidChangeCursorPosition(a => {
            if (a.reason === 1) return;
            const l = this._diffModel.get();
            vf(c => {
              for (const u of this._editors.original.getSelections() || []) l?.ensureOriginalLineIsVisible(u.getStartPosition().lineNumber, 0, c), l?.ensureOriginalLineIsVisible(u.getEndPosition().lineNumber, 0, c);
            });
          })), this._register(this._editors.modified.onDidChangeCursorPosition(a => {
            if (a.reason === 1) return;
            const l = this._diffModel.get();
            vf(c => {
              for (const u of this._editors.modified.getSelections() || []) l?.ensureModifiedLineIsVisible(u.getStartPosition().lineNumber, 0, c), l?.ensureModifiedLineIsVisible(u.getEndPosition().lineNumber, 0, c);
            });
          }));
          const r = this._diffModel.map((a, l) => {
            const c = a?.unchangedRegions.read(l) ?? [];
            return c.length === 1 && c[0].modifiedLineNumber === 1 && c[0].lineCount === this._editors.modifiedModel.read(l)?.getLineCount() ? [] : c;
          });
          this.viewZones = Jde(this, (a, l) => {
            const c = this._modifiedOutlineSource.read(a);
            if (!c) return {
              origViewZones: [],
              modViewZones: []
            };
            const u = [],
              d = [],
              h = this._options.renderSideBySide.read(a),
              p = this._options.compactMode.read(a),
              f = this._editors.modifiedModel.read(a)?.getLineCount(),
              g = r.read(a);
            for (let _ = 0; _ < g.length; _++) {
              const b = g[_];
              if (!b.shouldHideControls(a)) {
                if (p) {
                  const y = b.getHiddenModifiedRange(a),
                    S = y.startLineNumber === 1,
                    k = f !== void 0 && y.endLineNumberExclusive === f + 1;
                  if (S || k) continue;
                }
                if (p) {
                  {
                    const y = ea(this, k => b.getHiddenOriginalRange(k).startLineNumber - 1),
                      S = new _8t(y, Bea);
                    u.push(S), l.add(new Uea(this._editors.original, S, b, !h));
                  }
                  {
                    const y = ea(this, k => b.getHiddenModifiedRange(k).startLineNumber - 1),
                      S = new _8t(y, Bea);
                    d.push(S), l.add(new Uea(this._editors.modified, S, b));
                  }
                } else {
                  const S = _ === g.length - 1 ? 2 : 0;
                  if (h) {
                    const k = ea(this, T => b.getHiddenOriginalRange(T).startLineNumber - 1),
                      w = new _8t(k, Fea + S);
                    u.push(w), l.add(new $ea(this._editors.original, w, b, b.originalUnchangedRange, !h, c, T => this._diffModel.get().ensureModifiedLineIsVisible(T, 2, void 0), this._options));
                  }
                  {
                    const k = ea(this, I => b.getHiddenModifiedRange(I).startLineNumber - 1),
                      w = h ? Fea : Edh,
                      T = new _8t(k, w + S);
                    d.push(T), l.add(new $ea(this._editors.modified, T, b, b.modifiedUnchangedRange, !1, c, I => this._diffModel.get().ensureModifiedLineIsVisible(I, 2, void 0), this._options));
                  }
                }
              }
            }
            return {
              origViewZones: u,
              modViewZones: d
            };
          });
          const s = {
              description: "unchanged lines",
              className: "diff-unchanged-lines",
              isWholeLine: !0
            },
            o = {
              description: "Fold Unchanged",
              glyphMarginHoverMessage: new zg(void 0, {
                isTrusted: !0,
                supportThemeIcons: !0
              }).appendMarkdown(D(243, null)),
              glyphMarginClassName: "fold-unchanged " + ni.asClassName(yt.fold),
              zIndex: 10001
            };
          this._register(r2r(this._editors.original, ea(this, a => {
            const l = r.read(a),
              c = l.map(u => ({
                range: u.originalUnchangedRange.toInclusiveRange(),
                options: s
              }));
            for (const u of l) u.shouldHideControls(a) && c.push({
              range: zt.fromPositions(new rr(u.originalLineNumber, 1)),
              options: o
            });
            return c;
          }))), this._register(r2r(this._editors.modified, ea(this, a => {
            const l = r.read(a),
              c = l.map(u => ({
                range: u.modifiedUnchangedRange.toInclusiveRange(),
                options: s
              }));
            for (const u of l) u.shouldHideControls(a) && c.push({
              range: md.ofLength(u.modifiedLineNumber, 1).toInclusiveRange(),
              options: o
            });
            return c;
          }))), this._register(eh(a => {
            const l = r.read(a);
            this._isUpdatingHiddenAreas = !0;
            try {
              this._editors.original.setHiddenAreas(l.map(c => c.getHiddenOriginalRange(a).toInclusiveRange()).filter(Ym)), this._editors.modified.setHiddenAreas(l.map(c => c.getHiddenModifiedRange(a).toInclusiveRange()).filter(Ym));
            } finally {
              this._isUpdatingHiddenAreas = !1;
            }
          })), this._register(this._editors.modified.onMouseUp(a => {
            if (!a.event.rightButton && a.target.position && a.target.element?.className.includes("fold-unchanged")) {
              const l = a.target.position.lineNumber,
                c = this._diffModel.get();
              if (!c) return;
              const u = c.unchangedRegions.get().find(d => d.modifiedUnchangedRange.includes(l));
              if (!u) return;
              u.collapseAll(void 0), a.event.stopPropagation(), a.event.preventDefault();
            }
          })), this._register(this._editors.original.onMouseUp(a => {
            if (!a.event.rightButton && a.target.position && a.target.element?.className.includes("fold-unchanged")) {
              const l = a.target.position.lineNumber,
                c = this._diffModel.get();
              if (!c) return;
              const u = c.unchangedRegions.get().find(d => d.originalUnchangedRange.includes(l));
              if (!u) return;
              u.collapseAll(void 0), a.event.stopPropagation(), a.event.preventDefault();
            }
          }));
        }
        static setBreadcrumbsSourceFactory(t) {
          this._breadcrumbsSourceFactory.set(t, void 0);
        }
        get isUpdatingHiddenAreas() {
          return this._isUpdatingHiddenAreas;
        }
      }, Z1t._breadcrumbsSourceFactory = Sc(Z1t, () => ({
        dispose() {},
        getBreadcrumbItems(t, e) {
          return [];
        }
      })), Z1t = Ae([F(3, _n)], Z1t), Uea = class extends o2r {
        constructor(t, e, n, i = !1) {
          const r = wv("div.diff-hidden-lines-widget");
          super(t, e, r.root), this._unchangedRegion = n, this._hide = i, this._nodes = wv("div.diff-hidden-lines-compact", [wv("div.line-left", []), wv("div.text@text", []), wv("div.line-right", [])]), r.root.appendChild(this._nodes.root), this._hide && this._nodes.root.replaceChildren(), this._register(eh(s => {
            if (!this._hide) {
              const o = this._unchangedRegion.getHiddenModifiedRange(s).length,
                a = D(244, null, o);
              this._nodes.text.innerText = a;
            }
          }));
        }
      }, jea = class oso extends o2r {
        constructor(e, n, i, r, s, o, a, l) {
          const c = wv("div.diff-hidden-lines-widget");
          super(e, n, c.root), this._editor = e, this._unchangedRegion = i, this._unchangedRegionRange = r, this._hide = s, this._modifiedOutlineSource = o, this._revealModifiedHiddenLine = a, this._options = l, this._nodes = wv("div.diff-hidden-lines", [wv("div.top@top", {
            title: D(245, null)
          }), wv("div.center@content", {
            style: {
              display: "flex"
            }
          }, [wv("div@first", {
            class: "diff-show-more-lines",
            style: {
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "0px",
              flexShrink: "0"
            }
          }, [wi("a", {
            title: D(246, null),
            role: "button",
            onclick: () => {
              this._unchangedRegion.showMoreAbove(oso._linesPerClick, void 0);
            }
          }, ...O6("$(chevron-up)")), wi("a", {
            title: D(247, null),
            role: "button",
            onclick: () => {
              this._unchangedRegion.showMoreBelow(oso._linesPerClick, void 0);
            }
          }, ...O6("$(chevron-down)"))]), wv("div@others", {
            style: {
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }
          })]), wv("div.bottom@bottom", {
            title: D(248, null),
            role: "button"
          })]), c.root.appendChild(this._nodes.root), this._nodes.others.style.display = "flex", this._nodes.others.style.alignItems = "center", this._nodes.others.style.flexGrow = "1", this._nodes.others.style.gap = "6px";
          const u = h => {
            const p = h.target;
            if (p.closest("a, .breadcrumb-item") || p.classList.contains("codicon")) return;
            const f = this._editor.getModel();
            if (!f) return;
            const g = this._unchangedRegion.visibleLineCountTop.get(),
              _ = this._unchangedRegion.visibleLineCountBottom.get(),
              b = this._unchangedRegion.lineCount - g - _;
            if (b <= 0) return;
            const y = this._unchangedRegionRange.startLineNumber,
              S = this._unchangedRegionRange.endLineNumberExclusive,
              k = f.getLineCount(),
              w = y > 1 || g > 0,
              T = S <= k || _ > 0,
              I = Math.min(oso._linesPerClick, b);
            let A = 0,
              P = 0;
            w && T ? (A = Math.min(Math.ceil(I / 2), b), P = I - A) : w ? A = I : P = I, this._revealLinesAboveWithScrollCompensation(A), P > 0 && this._unchangedRegion.showMoreBelow(P, void 0);
          };
          this._nodes.content.addEventListener("click", u), this._register({
            dispose: () => {
              this._nodes.content.removeEventListener("click", u);
            }
          }), this._hide ? yE(this._nodes.first) : this._register(G1t(this._nodes.first, {
            width: G3(this._editor).layoutInfoContentLeft
          })), this._register(eh(h => {
            const p = this._unchangedRegion.visibleLineCountTop.read(h) + this._unchangedRegion.visibleLineCountBottom.read(h) === this._unchangedRegion.lineCount;
            this._nodes.bottom.classList.toggle("canMoveTop", !p), this._nodes.bottom.classList.toggle("canMoveBottom", this._unchangedRegion.visibleLineCountBottom.read(h) > 0), this._nodes.top.classList.toggle("canMoveTop", this._unchangedRegion.visibleLineCountTop.read(h) > 0), this._nodes.top.classList.toggle("canMoveBottom", !p);
            const f = this._unchangedRegion.isDragged.read(h),
              g = this._editor.getDomNode();
            g && (g.classList.toggle("draggingUnchangedRegion", !!f), f === "top" ? (g.classList.toggle("canMoveTop", this._unchangedRegion.visibleLineCountTop.read(h) > 0), g.classList.toggle("canMoveBottom", !p)) : f === "bottom" ? (g.classList.toggle("canMoveTop", !p), g.classList.toggle("canMoveBottom", this._unchangedRegion.visibleLineCountBottom.read(h) > 0)) : (g.classList.toggle("canMoveTop", !1), g.classList.toggle("canMoveBottom", !1)));
          }));
          const d = this._editor;
          this._register(si(this._nodes.top, "mousedown", h => {
            if (h.button !== 0) return;
            this._nodes.top.classList.toggle("dragging", !0), this._nodes.root.classList.toggle("dragging", !0), h.preventDefault();
            const p = h.clientY;
            let f = !1;
            const g = this._unchangedRegion.visibleLineCountTop.get();
            this._unchangedRegion.isDragged.set("top", void 0);
            const _ = Qr(this._nodes.top),
              b = si(_, "mousemove", S => {
                const w = S.clientY - p;
                f = f || Math.abs(w) > 2;
                const T = Math.round(w / d.getOption(68)),
                  I = Math.max(0, Math.min(g + T, this._unchangedRegion.getMaxVisibleLineCountTop()));
                this._unchangedRegion.visibleLineCountTop.set(I, void 0);
              }),
              y = si(_, "mouseup", S => {
                f || this._revealLinesAboveWithScrollCompensation(this._options.hideUnchangedRegionsRevealLineCount.get()), this._nodes.top.classList.toggle("dragging", !1), this._nodes.root.classList.toggle("dragging", !1), this._unchangedRegion.isDragged.set(void 0, void 0), b.dispose(), y.dispose();
              });
          })), this._register(si(this._nodes.bottom, "mousedown", h => {
            if (h.button !== 0) return;
            this._nodes.bottom.classList.toggle("dragging", !0), this._nodes.root.classList.toggle("dragging", !0), h.preventDefault();
            const p = h.clientY;
            let f = !1;
            const g = this._unchangedRegion.visibleLineCountBottom.get();
            this._unchangedRegion.isDragged.set("bottom", void 0);
            const _ = Qr(this._nodes.bottom),
              b = si(_, "mousemove", S => {
                const w = S.clientY - p;
                f = f || Math.abs(w) > 2;
                const T = Math.round(w / d.getOption(68)),
                  I = Math.max(0, Math.min(g - T, this._unchangedRegion.getMaxVisibleLineCountBottom())),
                  A = this._unchangedRegionRange.endLineNumberExclusive > d.getModel().getLineCount() ? d.getContentHeight() : d.getTopForLineNumber(this._unchangedRegionRange.endLineNumberExclusive);
                this._unchangedRegion.visibleLineCountBottom.set(I, void 0);
                const P = this._unchangedRegionRange.endLineNumberExclusive > d.getModel().getLineCount() ? d.getContentHeight() : d.getTopForLineNumber(this._unchangedRegionRange.endLineNumberExclusive);
                d.setScrollTop(d.getScrollTop() + (P - A));
              }),
              y = si(_, "mouseup", S => {
                if (this._unchangedRegion.isDragged.set(void 0, void 0), !f) {
                  const k = d.getTopForLineNumber(this._unchangedRegionRange.endLineNumberExclusive);
                  this._unchangedRegion.showMoreBelow(this._options.hideUnchangedRegionsRevealLineCount.get(), void 0);
                  const w = d.getTopForLineNumber(this._unchangedRegionRange.endLineNumberExclusive);
                  d.setScrollTop(d.getScrollTop() + (w - k));
                }
                this._nodes.bottom.classList.toggle("dragging", !1), this._nodes.root.classList.toggle("dragging", !1), b.dispose(), y.dispose();
              });
          })), this._register(eh(h => {
            const p = [];
            if (!this._hide) {
              const f = i.getHiddenModifiedRange(h).length,
                g = D(249, null, f),
                _ = wi("span", {
                  title: D(250, null)
                }, g);
              _.classList.add("diff-hidden-lines-text"), _.style.flexGrow = "1", p.push(_);
              const b = wi("a", {
                class: "diff-hidden-lines-expand-all",
                role: "button",
                title: D(251, null)
              }, D(252, null));
              b.addEventListener("click", k => {
                k.preventDefault(), k.stopPropagation(), this._unchangedRegion.showAll(void 0);
              }), p.push(b);
              const y = this._unchangedRegion.getHiddenModifiedRange(h),
                S = this._modifiedOutlineSource.getBreadcrumbItems(y, h);
              if (S.length > 0) {
                p.push(wi("span", {
                  class: "diff-hidden-lines-separator"
                }, "\xA0\xA0\u2022\xA0\xA0"));
                for (let k = 0; k < S.length; k++) {
                  const w = S[k],
                    T = hHe.toIcon(w.kind),
                    I = wv("div.breadcrumb-item", {
                      style: {
                        display: "flex",
                        alignItems: "center"
                      }
                    }, [Hve(T), "\xA0", w.name, ...(k === S.length - 1 ? [] : [Hve(yt.chevronRight)])]).root;
                  p.push(I), I.onclick = () => {
                    this._revealModifiedHiddenLine(w.startLineNumber);
                  };
                }
              }
            }
            yE(this._nodes.others, ...p);
          }));
        }
        _revealLinesAboveWithScrollCompensation(e) {
          if (e <= 0) return;
          const n = this._unchangedRegion.getHiddenModifiedRange(void 0).startLineNumber,
            i = this._editor.getTopForLineNumber(n);
          this._unchangedRegion.showMoreAbove(e, void 0);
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
      }, jea._linesPerClick = 20, $ea = jea;
    }
  }),
  Y2r,
  xdh,
  Hea,
  Wea,
  kv1 = L({
    "revertButtonsFeature.js"() {
      "use strict";

      E(), qn(), AW(), vs(), Ve(), Qc(), yD(), Js(), k0e(), Jw(), Lt(), Y2r = [], xdh = class extends at {
        constructor(t, e, n, i) {
          super(), this._editors = t, this._diffModel = e, this._options = n, this._widget = i, this._selectedDiffs = ea(this, r => {
            const o = this._diffModel.read(r)?.diff.read(r);
            if (!o) return Y2r;
            const a = this._editors.modifiedSelections.read(r);
            if (a.every(d => d.isEmpty())) return Y2r;
            const l = new a1t(a.map(d => md.fromRangeInclusive(d))),
              u = o.mappings.filter(d => d.lineRangeMapping.innerChanges && l.intersects(d.lineRangeMapping.modified)).map(d => ({
                mapping: d,
                rangeMappings: d.lineRangeMapping.innerChanges.filter(h => a.some(p => zt.areIntersecting(h.modifiedRange, p)))
              }));
            return u.length === 0 || u.every(d => d.rangeMappings.length === 0) ? Y2r : u;
          }), this._register(BI((r, s) => {
            if (!this._options.shouldRenderOldRevertArrows.read(r)) return;
            const o = this._diffModel.read(r),
              a = o?.diff.read(r);
            if (!o || !a || o.movedTextToCompare.read(r)) return;
            const l = [],
              c = this._selectedDiffs.read(r),
              u = new Set(c.map(d => d.mapping));
            if (c.length > 0) {
              const d = this._editors.modifiedSelections.read(r),
                h = s.add(new Wea(d[d.length - 1].positionLineNumber, this._widget, c.flatMap(p => p.rangeMappings), !0));
              this._editors.modified.addGlyphMarginWidget(h), l.push(h);
            }
            for (const d of a.mappings) if (!u.has(d) && !d.lineRangeMapping.modified.isEmpty && d.lineRangeMapping.innerChanges) {
              const h = s.add(new Wea(d.lineRangeMapping.modified.startLineNumber, this._widget, d.lineRangeMapping, !1));
              this._editors.modified.addGlyphMarginWidget(h), l.push(h);
            }
            s.add(On(() => {
              for (const d of l) this._editors.modified.removeGlyphMarginWidget(d);
            }));
          }));
        }
      }, Hea = class qcy extends at {
        constructor(e, n, i, r) {
          super(), this._lineNumber = e, this._widget = n, this._diffs = i, this._revertSelection = r, this._id = `revertButton${qcy.counter++}`, this._domNode = wv("div.revertButton", {
            title: this._revertSelection ? D(257, null) : D(258, null)
          }, [Hve(yt.arrowRight)]).root, this._register(si(this._domNode, Mr.MOUSE_DOWN, s => {
            s.button !== 2 && (s.stopPropagation(), s.preventDefault());
          })), this._register(si(this._domNode, Mr.MOUSE_UP, s => {
            s.stopPropagation(), s.preventDefault();
          })), this._register(si(this._domNode, Mr.CLICK, s => {
            this._diffs instanceof S0e ? this._widget.revert(this._diffs) : this._widget.revertRangeMappings(this._diffs), s.stopPropagation(), s.preventDefault();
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
            lane: che.Right,
            range: {
              startColumn: 1,
              startLineNumber: this._lineNumber,
              endColumn: 1,
              endLineNumber: this._lineNumber
            },
            zIndex: 10001
          };
        }
      }, Hea.counter = 0, Wea = Hea;
    }
  }),
  wv1 = L({
    "style.css"() {}
  })