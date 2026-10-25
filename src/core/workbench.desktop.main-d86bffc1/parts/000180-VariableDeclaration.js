var l1i,
  u1i = W({
    "diffEditorViewZones.js"() {
      "use strict";

      I(), Jt(), br(), gn(), Si(), we(), Ya(), Ar(), Ir(), NY(), OSn(), WSn(), jzg(), jSn(), Rue(), bA(), ya(), wue(), Lp(), ka(), rr(), l1i = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l) {
          super(), this._targetWindow = e, this._editors = t, this._diffModel = n, this._options = i, this._diffEditorWidget = r, this._canIgnoreViewZoneUpdateEvent = s, this._origViewZonesToIgnore = o, this._modViewZonesToIgnore = a, this._clipboardService = c, this._contextMenuService = l, this._originalTopPadding = Qo(this, 0), this._originalScrollOffset = Qo(this, 0), this._originalScrollOffsetAnimated = $el(this._targetWindow, this._originalScrollOffset, this._store), this._modifiedTopPadding = Qo(this, 0), this._modifiedScrollOffset = Qo(this, 0), this._modifiedScrollOffsetAnimated = $el(this._targetWindow, this._modifiedScrollOffset, this._store);
          const u = Qo("invalidateAlignmentsState", 0),
            h = this._register(new sc(() => {
              u.set(u.get() + 1, void 0);
            }, 0));
          this._register(this._editors.original.onDidChangeViewZones(w => {
            this._canIgnoreViewZoneUpdateEvent() || h.schedule();
          })), this._register(this._editors.modified.onDidChangeViewZones(w => {
            this._canIgnoreViewZoneUpdateEvent() || h.schedule();
          })), this._register(this._editors.original.onDidChangeConfiguration(w => {
            (w.hasChanged(152) || w.hasChanged(68)) && h.schedule();
          })), this._register(this._editors.modified.onDidChangeConfiguration(w => {
            (w.hasChanged(152) || w.hasChanged(68)) && h.schedule();
          }));
          const p = this._diffModel.map(w => w ? Yp(this, w.model.original.onDidChangeTokens, () => w.model.original.tokenization.backgroundTokenizationState === 2) : void 0).map((w, E) => w?.read(E)),
            g = Os(w => {
              const E = this._diffModel.read(w),
                x = E?.diff.read(w);
              if (!E || !x) return null;
              u.read(w);
              const M = this._options.renderSideBySide.read(w);
              return Dtl(this._editors.original, this._editors.modified, x.mappings, this._origViewZonesToIgnore, this._modViewZonesToIgnore, M);
            }),
            f = Os(w => {
              const E = this._diffModel.read(w)?.movedTextToCompare.read(w);
              if (!E) return null;
              u.read(w);
              const x = E.changes.map(A => new Lds(A));
              return Dtl(this._editors.original, this._editors.modified, x, this._origViewZonesToIgnore, this._modViewZonesToIgnore, !0);
            });
          function v() {
            const w = document.createElement("div");
            return w.className = "diagonal-fill", w;
          }
          const b = this._register(new We());
          this.viewZones = lee(this, (w, E) => {
            b.clear();
            const x = g.read(w) || [],
              A = [],
              M = [],
              D = this._modifiedTopPadding.read(w);
            D > 0 && M.push({
              afterLineNumber: 0,
              domNode: document.createElement("div"),
              heightInPx: D,
              showInHiddenAreas: !0,
              suppressMouseDown: !0
            });
            const L = this._originalTopPadding.read(w);
            L > 0 && A.push({
              afterLineNumber: 0,
              domNode: document.createElement("div"),
              heightInPx: L,
              showInHiddenAreas: !0,
              suppressMouseDown: !0
            });
            const O = this._options.renderSideBySide.read(w),
              F = O ? void 0 : this._editors.modified._getViewModel()?.createLineBreaksComputer();
            if (F) {
              const X = this._editors.original.getModel();
              for (const K of x) if (K.diff) for (let Q = K.originalRange.startLineNumber; Q < K.originalRange.endLineNumberExclusive; Q++) {
                if (Q > X.getLineCount()) return {
                  orig: A,
                  mod: M
                };
                F?.addRequest(X.getLineContent(Q), null, null);
              }
            }
            const H = F?.finalize() ?? [];
            let B = 0;
            const G = this._editors.modified.getOption(68),
              j = this._diffModel.read(w)?.movedTextToCompare.read(w),
              q = this._editors.original.getModel()?.mightContainNonBasicASCII() ?? !1,
              z = this._editors.original.getModel()?.mightContainRTL() ?? !1,
              Y = q5t.fromEditor(this._editors.modified);
            for (const X of x) if (X.diff && !O && (!this._options.useTrueInlineDiffRendering.read(w) || !Ods(X.diff))) {
              if (!X.originalRange.isEmpty) {
                p.read(w);
                const Q = document.createElement("div");
                Q.classList.add("view-lines", "line-delete", "monaco-mouse-cursor-text");
                const te = this._editors.original.getModel();
                if (X.originalRange.endLineNumberExclusive - 1 > te.getLineCount()) return {
                  orig: A,
                  mod: M
                };
                const ee = new V5t(X.originalRange.mapToLineArray(ue => te.tokenization.getLineTokens(ue)), X.originalRange.mapToLineArray(ue => H[B++]), q, z),
                  ne = [];
                for (const ue of X.diff.innerChanges || []) ne.push(new JCe(ue.originalRange.delta(-(X.diff.original.startLineNumber - 1)), NSn.className, 0));
                const oe = GSn(ee, Y, ne, Q, !0),
                  ce = document.createElement("div");
                if (ce.className = "inline-deleted-margin-view-zone", v2(ce, Y.fontInfo), this._options.renderIndicators.read(w)) for (let ue = 0; ue < oe.heightInLines; ue++) {
                  const de = document.createElement("div");
                  de.className = `delete-sign ${Ft.asClassName(bds)}`, de.setAttribute("style", `position:absolute;top:${ue * G}px;width:${Y.lineDecorationsWidth}px;height:${G}px;right:0;`), ce.appendChild(de);
                }
                let le;
                b.add(new Rtl(() => al(le), ce, this._editors.modified, X.diff, this._diffEditorWidget, oe.viewLineCounts, this._editors.original.getModel(), this._contextMenuService, this._clipboardService));
                for (let ue = 0; ue < oe.viewLineCounts.length; ue++) {
                  const de = oe.viewLineCounts[ue];
                  de > 1 && A.push({
                    afterLineNumber: X.originalRange.startLineNumber + ue,
                    domNode: v(),
                    heightInPx: (de - 1) * G,
                    showInHiddenAreas: !0,
                    suppressMouseDown: !0
                  });
                }
                M.push({
                  afterLineNumber: X.modifiedRange.startLineNumber - 1,
                  domNode: Q,
                  heightInPx: oe.heightInLines * G,
                  minWidthInPx: oe.minWidthInPx,
                  marginDomNode: ce,
                  setZoneId(ue) {
                    le = ue;
                  },
                  showInHiddenAreas: !0,
                  suppressMouseDown: !0
                });
              }
              const K = document.createElement("div");
              K.className = "gutter-delete", A.push({
                afterLineNumber: X.originalRange.endLineNumberExclusive - 1,
                domNode: v(),
                heightInPx: X.modifiedHeightInPx,
                marginDomNode: K,
                showInHiddenAreas: !0,
                suppressMouseDown: !0
              });
            } else {
              const K = X.modifiedHeightInPx - X.originalHeightInPx;
              if (K > 0) {
                if (j?.lineRangeMapping.original.delta(-1).deltaLength(2).contains(X.originalRange.endLineNumberExclusive - 1)) continue;
                A.push({
                  afterLineNumber: X.originalRange.endLineNumberExclusive - 1,
                  domNode: v(),
                  heightInPx: K,
                  showInHiddenAreas: !0,
                  suppressMouseDown: !0
                });
              } else {
                let Q = function () {
                  const ee = document.createElement("div");
                  return ee.className = "arrow-revert-change " + Ft.asClassName(Oe.arrowRight), E.add(Yt(ee, "mousedown", ne => ne.stopPropagation())), E.add(Yt(ee, "click", ne => {
                    ne.stopPropagation(), r.revert(X.diff);
                  })), ze("div", {}, ee);
                };
                var Z = Q;
                if (j?.lineRangeMapping.modified.delta(-1).deltaLength(2).contains(X.modifiedRange.endLineNumberExclusive - 1)) continue;
                let te;
                X.diff && X.diff.modified.isEmpty && this._options.shouldRenderOldRevertArrows.read(w) && (te = Q()), M.push({
                  afterLineNumber: X.modifiedRange.endLineNumberExclusive - 1,
                  domNode: v(),
                  heightInPx: -K,
                  marginDomNode: te,
                  showInHiddenAreas: !0,
                  suppressMouseDown: !0
                });
              }
            }
            for (const X of f.read(w) ?? []) {
              if (!j?.lineRangeMapping.original.intersect(X.originalRange) || !j?.lineRangeMapping.modified.intersect(X.modifiedRange)) continue;
              const K = X.modifiedHeightInPx - X.originalHeightInPx;
              K > 0 ? A.push({
                afterLineNumber: X.originalRange.endLineNumberExclusive - 1,
                domNode: v(),
                heightInPx: K,
                showInHiddenAreas: !0,
                suppressMouseDown: !0
              }) : M.push({
                afterLineNumber: X.modifiedRange.endLineNumberExclusive - 1,
                domNode: v(),
                heightInPx: -K,
                showInHiddenAreas: !0,
                suppressMouseDown: !0
              });
            }
            return {
              orig: A,
              mod: M
            };
          });
          let y = !1;
          this._register(this._editors.original.onDidScrollChange(w => {
            w.scrollLeftChanged && !y && (y = !0, this._editors.modified.setScrollLeft(w.scrollLeft), y = !1);
          })), this._register(this._editors.modified.onDidScrollChange(w => {
            w.scrollLeftChanged && !y && (y = !0, this._editors.original.setScrollLeft(w.scrollLeft), y = !1);
          })), this._originalScrollTop = Yp(this._editors.original.onDidScrollChange, () => this._editors.original.getScrollTop()), this._modifiedScrollTop = Yp(this._editors.modified.onDidScrollChange, () => this._editors.modified.getScrollTop()), this._register(Kc(w => {
            const E = this._originalScrollTop.read(w) - (this._originalScrollOffsetAnimated.read(void 0) - this._modifiedScrollOffsetAnimated.read(w)) - (this._originalTopPadding.read(void 0) - this._modifiedTopPadding.read(w));
            E !== this._editors.modified.getScrollTop() && this._editors.modified.setScrollTop(E, 1);
          })), this._register(Kc(w => {
            const E = this._modifiedScrollTop.read(w) - (this._modifiedScrollOffsetAnimated.read(void 0) - this._originalScrollOffsetAnimated.read(w)) - (this._modifiedTopPadding.read(void 0) - this._originalTopPadding.read(w));
            E !== this._editors.original.getScrollTop() && this._editors.original.setScrollTop(E, 1);
          })), this._register(Kc(w => {
            const E = this._diffModel.read(w)?.movedTextToCompare.read(w);
            let x = 0;
            if (E) {
              const A = this._editors.original.getTopForLineNumber(E.lineRangeMapping.original.startLineNumber, !0) - this._originalTopPadding.read(void 0);
              x = this._editors.modified.getTopForLineNumber(E.lineRangeMapping.modified.startLineNumber, !0) - this._modifiedTopPadding.read(void 0) - A;
            }
            x > 0 ? (this._modifiedTopPadding.set(0, void 0), this._originalTopPadding.set(x, void 0)) : x < 0 ? (this._modifiedTopPadding.set(-x, void 0), this._originalTopPadding.set(0, void 0)) : setTimeout(() => {
              this._modifiedTopPadding.set(0, void 0), this._originalTopPadding.set(0, void 0);
            }, 400), this._editors.modified.hasTextFocus() ? this._originalScrollOffset.set(this._modifiedScrollOffset.read(void 0) - x, void 0, !0) : this._modifiedScrollOffset.set(this._originalScrollOffset.read(void 0) + x, void 0, !0);
          }));
        }
      }, l1i = re([C(8, Fu), C(9, Jo)], l1i);
    }
  }),
  Fds,
  VSn,
  Ltl,
  Bds,
  Ntl = W({
    "movedBlocksLinesFeature.js"() {
      "use strict";

      I(), Jt(), tg(), zo(), br(), HT(), Si(), we(), Ya(), Ar(), Rue(), uR(), ut(), Fds = class dUa extends Ee {
        constructor(t, n, i, r, s) {
          super(), this._rootElement = t, this._diffModel = n, this._originalEditorLayoutInfo = i, this._modifiedEditorLayoutInfo = r, this._editors = s, this._originalScrollTop = Yp(this, this._editors.original.onDidScrollChange, () => this._editors.original.getScrollTop()), this._modifiedScrollTop = Yp(this, this._editors.modified.onDidScrollChange, () => this._editors.modified.getScrollTop()), this._viewZonesChanged = S6("onDidChangeViewZones", this._editors.modified.onDidChangeViewZones), this.width = Qo(this, 0), this._modifiedViewZonesChangedSignal = S6("modified.onDidChangeViewZones", this._editors.modified.onDidChangeViewZones), this._originalViewZonesChangedSignal = S6("original.onDidChangeViewZones", this._editors.original.onDidChangeViewZones), this._state = lee(this, (u, h) => {
            this._element.replaceChildren();
            const p = this._diffModel.read(u),
              g = p?.diff.read(u)?.movedTexts;
            if (!g || g.length === 0) {
              this.width.set(0, void 0);
              return;
            }
            this._viewZonesChanged.read(u);
            const f = this._originalEditorLayoutInfo.read(u),
              v = this._modifiedEditorLayoutInfo.read(u);
            if (!f || !v) {
              this.width.set(0, void 0);
              return;
            }
            this._modifiedViewZonesChangedSignal.read(u), this._originalViewZonesChangedSignal.read(u);
            const b = g.map(D => {
              function L(Y, Z) {
                const X = Z.getTopForLineNumber(Y.startLineNumber, !0),
                  K = Z.getTopForLineNumber(Y.endLineNumberExclusive, !0);
                return (X + K) / 2;
              }
              const O = L(D.lineRangeMapping.original, this._editors.original),
                F = this._originalScrollTop.read(u),
                H = L(D.lineRangeMapping.modified, this._editors.modified),
                B = this._modifiedScrollTop.read(u),
                G = O - F,
                j = H - B,
                q = Math.min(O, H),
                z = Math.max(O, H);
              return {
                range: new Oh(q, z),
                from: G,
                to: j,
                fromWithoutScroll: O,
                toWithoutScroll: H,
                move: D
              };
            });
            b.sort(o6c(OP(D => D.fromWithoutScroll > D.toWithoutScroll, c6c), OP(D => D.fromWithoutScroll > D.toWithoutScroll ? D.fromWithoutScroll : -D.toWithoutScroll, b5)));
            const y = Ltl.compute(b.map(D => D.range)),
              w = 10,
              E = f.verticalScrollbarWidth,
              x = (y.getTrackCount() - 1) * 10 + w * 2,
              A = E + x + (v.contentLeft - dUa.movedCodeBlockPadding);
            let M = 0;
            for (const D of b) {
              const L = y.getTrack(M),
                O = E + w + L * 10,
                F = 15,
                H = 15,
                B = A,
                G = v.glyphMarginWidth + v.lineNumbersWidth,
                j = 18,
                q = document.createElementNS("http://www.w3.org/2000/svg", "rect");
              q.classList.add("arrow-rectangle"), q.setAttribute("x", `${B - G}`), q.setAttribute("y", `${D.to - j / 2}`), q.setAttribute("width", `${G}`), q.setAttribute("height", `${j}`), this._element.appendChild(q);
              const z = document.createElementNS("http://www.w3.org/2000/svg", "g"),
                Y = document.createElementNS("http://www.w3.org/2000/svg", "path");
              Y.setAttribute("d", `M 0 ${D.from} L ${O} ${D.from} L ${O} ${D.to} L ${B - H} ${D.to}`), Y.setAttribute("fill", "none"), z.appendChild(Y);
              const Z = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
              Z.classList.add("arrow"), h.add(Kc(X => {
                Y.classList.toggle("currentMove", D.move === p.activeMovedText.read(X)), Z.classList.toggle("currentMove", D.move === p.activeMovedText.read(X));
              })), Z.setAttribute("points", `${B - H},${D.to - F / 2} ${B},${D.to} ${B - H},${D.to + F / 2}`), z.appendChild(Z), this._element.appendChild(z), M++;
            }
            this.width.set(x, void 0);
          }), this._element = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this._element.setAttribute("class", "moved-blocks-lines"), this._rootElement.appendChild(this._element), this._register(en(() => this._element.remove())), this._register(Kc(u => {
            const h = this._originalEditorLayoutInfo.read(u),
              p = this._modifiedEditorLayoutInfo.read(u);
            !h || !p || (this._element.style.left = `${h.width - h.verticalScrollbarWidth}px`, this._element.style.height = `${h.height}px`, this._element.style.width = `${h.verticalScrollbarWidth + h.contentLeft - dUa.movedCodeBlockPadding + this.width.read(u)}px`);
          })), this._register(f9e(this._state));
          const o = Os(u => {
            const p = this._diffModel.read(u)?.diff.read(u);
            return p ? p.movedTexts.map(g => ({
              move: g,
              original: new Xft(Nw(g.lineRangeMapping.original.startLineNumber - 1), 18),
              modified: new Xft(Nw(g.lineRangeMapping.modified.startLineNumber - 1), 18)
            })) : [];
          });
          this._register(G0i(this._editors.original, o.map(u => u.map(h => h.original)))), this._register(G0i(this._editors.modified, o.map(u => u.map(h => h.modified)))), this._register(aw((u, h) => {
            const p = o.read(u);
            for (const g of p) h.add(new Bds(this._editors.original, g.original, g.move, "original", this._diffModel.get())), h.add(new Bds(this._editors.modified, g.modified, g.move, "modified", this._diffModel.get()));
          }));
          const a = S6("original.onDidFocusEditorWidget", u => this._editors.original.onDidFocusEditorWidget(() => setTimeout(() => u(void 0), 0))),
            c = S6("modified.onDidFocusEditorWidget", u => this._editors.modified.onDidFocusEditorWidget(() => setTimeout(() => u(void 0), 0)));
          let l = "modified";
          this._register(h3t({
            createEmptyChangeSummary: () => {},
            handleChange: (u, h) => (u.didChange(a) && (l = "original"), u.didChange(c) && (l = "modified"), !0)
          }, u => {
            a.read(u), c.read(u);
            const h = this._diffModel.read(u);
            if (!h) return;
            const p = h.diff.read(u);
            let g;
            if (p && l === "original") {
              const f = this._editors.originalCursor.read(u);
              f && (g = p.movedTexts.find(v => v.lineRangeMapping.original.contains(f.lineNumber)));
            }
            if (p && l === "modified") {
              const f = this._editors.modifiedCursor.read(u);
              f && (g = p.movedTexts.find(v => v.lineRangeMapping.modified.contains(f.lineNumber)));
            }
            g !== h.movedTextToCompare.read(void 0) && h.movedTextToCompare.set(void 0, void 0), h.setActiveMovedText(g);
          }));
        }
      }, Fds.movedCodeBlockPadding = 4, VSn = Fds, Ltl = class TYm {
        constructor(t, n) {
          this._trackCount = t, this.trackPerLineIdx = n;
        }
        static compute(t) {
          const n = [],
            i = [];
          for (const r of t) {
            let s = n.findIndex(o => !o.intersectsStrict(r));
            s === -1 && (n.length >= 6 ? s = p4g(n, OP(a => a.intersectWithRangeLength(r), b5)) : (s = n.length, n.push(new JHc()))), n[s].addRange(r), i.push(s);
          }
          return new TYm(n.length, i);
        }
        getTrack(t) {
          return this.trackPerLineIdx[t];
        }
        getTrackCount() {
          return this._trackCount;
        }
      }, Bds = class extends j0i {
        constructor(e, t, n, i, r) {
          const s = _u("div.diff-hidden-lines-widget");
          super(e, t, s.root), this._editor = e, this._move = n, this._kind = i, this._diffModel = r, this._nodes = _u("div.diff-moved-code-block", {
            style: {
              marginRight: "4px"
            }
          }, [_u("div.text-content@textContent"), _u("div.action-bar@actionBar")]), s.root.appendChild(this._nodes.root);
          const o = Yp(this._editor.onDidLayoutChange, () => this._editor.getLayoutInfo());
          this._register(_Xe(this._nodes.root, {
            paddingRight: o.map(h => h.verticalScrollbarWidth)
          }));
          let a;
          n.changes.length > 0 ? a = this._kind === "original" ? k(253, null, this._move.lineRangeMapping.modified.startLineNumber, this._move.lineRangeMapping.modified.endLineNumberExclusive - 1) : k(254, null, this._move.lineRangeMapping.original.startLineNumber, this._move.lineRangeMapping.original.endLineNumberExclusive - 1) : a = this._kind === "original" ? k(255, null, this._move.lineRangeMapping.modified.startLineNumber, this._move.lineRangeMapping.modified.endLineNumberExclusive - 1) : k(256, null, this._move.lineRangeMapping.original.startLineNumber, this._move.lineRangeMapping.original.endLineNumberExclusive - 1);
          const c = this._register(new pm(this._nodes.actionBar, {
              highlightToggledItems: !0
            })),
            l = new dr("", a, "", !1);
          c.push(l, {
            icon: !1,
            label: !0
          });
          const u = new dr("", "Compare", Ft.asClassName(Oe.compareChanges), !0, () => {
            this._editor.focus(), this._diffModel.movedTextToCompare.set(this._diffModel.movedTextToCompare.get() === n ? void 0 : this._move, void 0);
          });
          this._register(Kc(h => {
            const p = this._diffModel.movedTextToCompare.read(h) === n;
            u.checked = p;
          })), c.push(u, {
            icon: !1,
            label: !0
          });
        }
      };
    }
  }),
  Otl,
  Vzg = W({
    "diffEditorDecorations.js"() {
      "use strict";

      I(), we(), Ya(), u1i(), Ntl(), OSn(), Rue(), Otl = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._editors = e, this._diffModel = t, this._options = n, this._decorations = Os(this, r => {
            const s = this._diffModel.read(r),
              o = s?.diff.read(r);
            if (!o) return null;
            const a = this._diffModel.read(r).movedTextToCompare.read(r),
              c = this._options.renderIndicators.read(r),
              l = this._options.showEmptyDecorations.read(r),
              u = [],
              h = [];
            if (!a) for (const g of o.mappings) if (g.lineRangeMapping.original.isEmpty || u.push({
              range: g.lineRangeMapping.original.toInclusiveRange(),
              options: c ? Sds : wds
            }), g.lineRangeMapping.modified.isEmpty || h.push({
              range: g.lineRangeMapping.modified.toInclusiveRange(),
              options: c ? yds : kds
            }), g.lineRangeMapping.modified.isEmpty || g.lineRangeMapping.original.isEmpty) g.lineRangeMapping.original.isEmpty || u.push({
              range: g.lineRangeMapping.original.toInclusiveRange(),
              options: utl
            }), g.lineRangeMapping.modified.isEmpty || h.push({
              range: g.lineRangeMapping.modified.toInclusiveRange(),
              options: Cds
            });else {
              const f = this._options.useTrueInlineDiffRendering.read(r) && Ods(g.lineRangeMapping);
              for (const v of g.lineRangeMapping.innerChanges || []) if (g.lineRangeMapping.original.contains(v.originalRange.startLineNumber) && u.push({
                range: v.originalRange,
                options: v.originalRange.isEmpty() && l ? dtl : NSn
              }), g.lineRangeMapping.modified.contains(v.modifiedRange.startLineNumber) && h.push({
                range: v.modifiedRange,
                options: v.modifiedRange.isEmpty() && l && !f ? ltl : n1i
              }), f) {
                const b = s.model.original.getValueInRange(v.originalRange);
                h.push({
                  range: v.modifiedRange,
                  options: {
                    description: "deleted-text",
                    before: {
                      content: b,
                      inlineClassName: "inline-deleted-text"
                    },
                    zIndex: 1e5,
                    showIfCollapsed: !0
                  }
                });
              }
            }
            if (a) for (const g of a.changes) {
              const f = g.original.toInclusiveRange();
              f && u.push({
                range: f,
                options: c ? Sds : wds
              });
              const v = g.modified.toInclusiveRange();
              v && h.push({
                range: v,
                options: c ? yds : kds
              });
              for (const b of g.innerChanges || []) u.push({
                range: b.originalRange,
                options: NSn
              }), h.push({
                range: b.modifiedRange,
                options: n1i
              });
            }
            const p = this._diffModel.read(r).activeMovedText.read(r);
            for (const g of o.movedTexts) u.push({
              range: g.lineRangeMapping.original.toInclusiveRange(),
              options: {
                description: "moved",
                blockClassName: "movedOriginal" + (g === p ? " currentMove" : ""),
                blockPadding: [VSn.movedCodeBlockPadding, 0, VSn.movedCodeBlockPadding, VSn.movedCodeBlockPadding]
              }
            }), h.push({
              range: g.lineRangeMapping.modified.toInclusiveRange(),
              options: {
                description: "moved",
                blockClassName: "movedModified" + (g === p ? " currentMove" : ""),
                blockPadding: [4, 0, 4, 4]
              }
            });
            return {
              originalDecorations: u,
              modifiedDecorations: h
            };
          }), this._register(W0i(this._editors.original, this._decorations.map(r => r?.originalDecorations || []))), this._register(W0i(this._editors.modified, this._decorations.map(r => r?.modifiedDecorations || [])));
        }
      };
    }
  }),
  bse,
  z5t = W({
    "point.js"() {
      "use strict";

      I(), bse = class pPr {
        constructor(t, n) {
          this.x = t, this.y = n;
        }
        static equals(t, n) {
          return t.x === n.x && t.y === n.y;
        }
        add(t) {
          return new pPr(this.x + t.x, this.y + t.y);
        }
        deltaX(t) {
          return new pPr(this.x + t, this.y);
        }
        deltaY(t) {
          return new pPr(this.x, this.y + t);
        }
        toString() {
          return `(${this.x},${this.y})`;
        }
      };
    }
  });
function fR(e) {
  return Ftl.get(e);
}