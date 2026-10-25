var R2r,
  P2r = L({
    "diffEditorViewZones.js"() {
      "use strict";

      E(), qn(), ho(), Xn(), vs(), Ve(), Qc(), na(), Eo(), dhe(), y2r(), E2r(), Zg1(), x2r(), y0e(), yD(), qc(), rRe(), M_(), wg(), Js(), R2r = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c) {
          super(), this._targetWindow = t, this._editors = e, this._diffModel = n, this._options = i, this._diffEditorWidget = r, this._canIgnoreViewZoneUpdateEvent = s, this._origViewZonesToIgnore = o, this._modViewZonesToIgnore = a, this._clipboardService = l, this._contextMenuService = c, this._originalTopPadding = Sc(this, 0), this._originalScrollOffset = Sc(this, 0), this._originalScrollOffsetAnimated = Zch(this._targetWindow, this._originalScrollOffset, this._store), this._modifiedTopPadding = Sc(this, 0), this._modifiedScrollOffset = Sc(this, 0), this._modifiedScrollOffsetAnimated = Zch(this._targetWindow, this._modifiedScrollOffset, this._store);
          const u = Sc("invalidateAlignmentsState", 0),
            d = this._register(new Wu(() => {
              u.set(u.get() + 1, void 0);
            }, 0));
          this._register(this._editors.original.onDidChangeViewZones(y => {
            this._canIgnoreViewZoneUpdateEvent() || d.schedule();
          })), this._register(this._editors.modified.onDidChangeViewZones(y => {
            this._canIgnoreViewZoneUpdateEvent() || d.schedule();
          })), this._register(this._editors.original.onDidChangeConfiguration(y => {
            (y.hasChanged(152) || y.hasChanged(68)) && d.schedule();
          })), this._register(this._editors.modified.onDidChangeConfiguration(y => {
            (y.hasChanged(152) || y.hasChanged(68)) && d.schedule();
          }));
          const h = this._diffModel.map(y => y ? qv(this, y.model.original.onDidChangeTokens, () => y.model.original.tokenization.backgroundTokenizationState === 2) : void 0).map((y, S) => y?.read(S)),
            p = ea(y => {
              const S = this._diffModel.read(y),
                k = S?.diff.read(y);
              if (!S || !k) return null;
              u.read(y);
              const T = this._options.renderSideBySide.read(y);
              return Guh(this._editors.original, this._editors.modified, k.mappings, this._origViewZonesToIgnore, this._modViewZonesToIgnore, T);
            }),
            f = ea(y => {
              const S = this._diffModel.read(y)?.movedTextToCompare.read(y);
              if (!S) return null;
              u.read(y);
              const k = S.changes.map(w => new oea(w));
              return Guh(this._editors.original, this._editors.modified, k, this._origViewZonesToIgnore, this._modViewZonesToIgnore, !0);
            });
          function g() {
            const y = document.createElement("div");
            return y.className = "diagonal-fill", y;
          }
          const _ = this._register(new Pt());
          this.viewZones = Jde(this, (y, S) => {
            _.clear();
            const k = p.read(y) || [],
              w = [],
              T = [],
              I = this._modifiedTopPadding.read(y);
            I > 0 && T.push({
              afterLineNumber: 0,
              domNode: document.createElement("div"),
              heightInPx: I,
              showInHiddenAreas: !0,
              suppressMouseDown: !0
            });
            const A = this._originalTopPadding.read(y);
            A > 0 && w.push({
              afterLineNumber: 0,
              domNode: document.createElement("div"),
              heightInPx: A,
              showInHiddenAreas: !0,
              suppressMouseDown: !0
            });
            const P = this._options.renderSideBySide.read(y),
              M = P ? void 0 : this._editors.modified._getViewModel()?.createLineBreaksComputer();
            if (M) {
              const K = this._editors.original.getModel();
              for (const G of k) if (G.diff) for (let Y = G.originalRange.startLineNumber; Y < G.originalRange.endLineNumberExclusive; Y++) {
                if (Y > K.getLineCount()) return {
                  orig: w,
                  mod: T
                };
                M?.addRequest(K.getLineContent(Y), null, null);
              }
            }
            const N = M?.finalize() ?? [];
            let O = 0;
            const U = this._editors.modified.getOption(68),
              j = this._diffModel.read(y)?.movedTextToCompare.read(y),
              $ = this._editors.original.getModel()?.mightContainNonBasicASCII() ?? !1,
              H = this._editors.original.getModel()?.mightContainRTL() ?? !1,
              W = Pci.fromEditor(this._editors.modified);
            for (const K of k) if (K.diff && !P && (!this._options.useTrueInlineDiffRendering.read(y) || !lea(K.diff))) {
              if (!K.originalRange.isEmpty) {
                h.read(y);
                const Y = document.createElement("div");
                Y.classList.add("view-lines", "line-delete", "monaco-mouse-cursor-text");
                const Q = this._editors.original.getModel();
                if (K.originalRange.endLineNumberExclusive - 1 > Q.getLineCount()) return {
                  orig: w,
                  mod: T
                };
                const X = new Rci(K.originalRange.mapToLineArray(se => Q.tokenization.getLineTokens(se)), K.originalRange.mapToLineArray(se => N[O++]), $, H),
                  ee = [];
                for (const se of K.diff.innerChanges || []) ee.push(new vHe(se.originalRange.delta(-(K.diff.original.startLineNumber - 1)), b2r.className, 0));
                const te = I2r(X, W, ee, Y, !0),
                  ie = document.createElement("div");
                if (ie.className = "inline-deleted-margin-view-zone", oB(ie, W.fontInfo), this._options.renderIndicators.read(y)) for (let se = 0; se < te.heightInLines; se++) {
                  const oe = document.createElement("div");
                  oe.className = `delete-sign ${ni.asClassName(qJo)}`, oe.setAttribute("style", `position:absolute;top:${se * U}px;width:${W.lineDecorationsWidth}px;height:${U}px;right:0;`), ie.appendChild(oe);
                }
                let re;
                _.add(new Huh(() => Pd(re), ie, this._editors.modified, K.diff, this._diffEditorWidget, te.viewLineCounts, this._editors.original.getModel(), this._contextMenuService, this._clipboardService));
                for (let se = 0; se < te.viewLineCounts.length; se++) {
                  const oe = te.viewLineCounts[se];
                  oe > 1 && w.push({
                    afterLineNumber: K.originalRange.startLineNumber + se,
                    domNode: g(),
                    heightInPx: (oe - 1) * U,
                    showInHiddenAreas: !0,
                    suppressMouseDown: !0
                  });
                }
                T.push({
                  afterLineNumber: K.modifiedRange.startLineNumber - 1,
                  domNode: Y,
                  heightInPx: te.heightInLines * U,
                  minWidthInPx: te.minWidthInPx,
                  marginDomNode: ie,
                  setZoneId(se) {
                    re = se;
                  },
                  showInHiddenAreas: !0,
                  suppressMouseDown: !0
                });
              }
              const G = document.createElement("div");
              G.className = "gutter-delete", w.push({
                afterLineNumber: K.originalRange.endLineNumberExclusive - 1,
                domNode: g(),
                heightInPx: K.modifiedHeightInPx,
                marginDomNode: G,
                showInHiddenAreas: !0,
                suppressMouseDown: !0
              });
            } else {
              const G = K.modifiedHeightInPx - K.originalHeightInPx;
              if (G > 0) {
                if (j?.lineRangeMapping.original.delta(-1).deltaLength(2).contains(K.originalRange.endLineNumberExclusive - 1)) continue;
                w.push({
                  afterLineNumber: K.originalRange.endLineNumberExclusive - 1,
                  domNode: g(),
                  heightInPx: G,
                  showInHiddenAreas: !0,
                  suppressMouseDown: !0
                });
              } else {
                let Y = function () {
                  const X = document.createElement("div");
                  return X.className = "arrow-revert-change " + ni.asClassName(yt.arrowRight), S.add(si(X, "mousedown", ee => ee.stopPropagation())), S.add(si(X, "click", ee => {
                    ee.stopPropagation(), r.revert(K.diff);
                  })), wi("div", {}, X);
                };
                var z = Y;
                if (j?.lineRangeMapping.modified.delta(-1).deltaLength(2).contains(K.modifiedRange.endLineNumberExclusive - 1)) continue;
                let Q;
                K.diff && K.diff.modified.isEmpty && this._options.shouldRenderOldRevertArrows.read(y) && (Q = Y()), T.push({
                  afterLineNumber: K.modifiedRange.endLineNumberExclusive - 1,
                  domNode: g(),
                  heightInPx: -G,
                  marginDomNode: Q,
                  showInHiddenAreas: !0,
                  suppressMouseDown: !0
                });
              }
            }
            for (const K of f.read(y) ?? []) {
              if (!j?.lineRangeMapping.original.intersect(K.originalRange) || !j?.lineRangeMapping.modified.intersect(K.modifiedRange)) continue;
              const G = K.modifiedHeightInPx - K.originalHeightInPx;
              G > 0 ? w.push({
                afterLineNumber: K.originalRange.endLineNumberExclusive - 1,
                domNode: g(),
                heightInPx: G,
                showInHiddenAreas: !0,
                suppressMouseDown: !0
              }) : T.push({
                afterLineNumber: K.modifiedRange.endLineNumberExclusive - 1,
                domNode: g(),
                heightInPx: -G,
                showInHiddenAreas: !0,
                suppressMouseDown: !0
              });
            }
            return {
              orig: w,
              mod: T
            };
          });
          let b = !1;
          this._register(this._editors.original.onDidScrollChange(y => {
            y.scrollLeftChanged && !b && (b = !0, this._editors.modified.setScrollLeft(y.scrollLeft), b = !1);
          })), this._register(this._editors.modified.onDidScrollChange(y => {
            y.scrollLeftChanged && !b && (b = !0, this._editors.original.setScrollLeft(y.scrollLeft), b = !1);
          })), this._originalScrollTop = qv(this._editors.original.onDidScrollChange, () => this._editors.original.getScrollTop()), this._modifiedScrollTop = qv(this._editors.modified.onDidScrollChange, () => this._editors.modified.getScrollTop()), this._register(eh(y => {
            const S = this._originalScrollTop.read(y) - (this._originalScrollOffsetAnimated.read(void 0) - this._modifiedScrollOffsetAnimated.read(y)) - (this._originalTopPadding.read(void 0) - this._modifiedTopPadding.read(y));
            S !== this._editors.modified.getScrollTop() && this._editors.modified.setScrollTop(S, 1);
          })), this._register(eh(y => {
            const S = this._modifiedScrollTop.read(y) - (this._modifiedScrollOffsetAnimated.read(void 0) - this._originalScrollOffsetAnimated.read(y)) - (this._modifiedTopPadding.read(void 0) - this._originalTopPadding.read(y));
            S !== this._editors.original.getScrollTop() && this._editors.original.setScrollTop(S, 1);
          })), this._register(eh(y => {
            const S = this._diffModel.read(y)?.movedTextToCompare.read(y);
            let k = 0;
            if (S) {
              const w = this._editors.original.getTopForLineNumber(S.lineRangeMapping.original.startLineNumber, !0) - this._originalTopPadding.read(void 0);
              k = this._editors.modified.getTopForLineNumber(S.lineRangeMapping.modified.startLineNumber, !0) - this._modifiedTopPadding.read(void 0) - w;
            }
            k > 0 ? (this._modifiedTopPadding.set(0, void 0), this._originalTopPadding.set(k, void 0)) : k < 0 ? (this._modifiedTopPadding.set(-k, void 0), this._originalTopPadding.set(0, void 0)) : setTimeout(() => {
              this._modifiedTopPadding.set(0, void 0), this._originalTopPadding.set(0, void 0);
            }, 400), this._editors.modified.hasTextFocus() ? this._originalScrollOffset.set(this._modifiedScrollOffset.read(void 0) - k, void 0, !0) : this._modifiedScrollOffset.set(this._originalScrollOffset.read(void 0) + k, void 0, !0);
          }));
        }
      }, R2r = Ae([F(8, Wf), F(9, Og)], R2r);
    }
  }),
  cea,
  Mci,
  zuh,
  uea,
  Vuh = L({
    "movedBlocksLinesFeature.js"() {
      "use strict";

      E(), qn(), FT(), gu(), ho(), p4(), vs(), Ve(), Qc(), na(), y0e(), $3(), Lt(), cea = class Jgu extends at {
        constructor(e, n, i, r, s) {
          super(), this._rootElement = e, this._diffModel = n, this._originalEditorLayoutInfo = i, this._modifiedEditorLayoutInfo = r, this._editors = s, this._originalScrollTop = qv(this, this._editors.original.onDidScrollChange, () => this._editors.original.getScrollTop()), this._modifiedScrollTop = qv(this, this._editors.modified.onDidScrollChange, () => this._editors.modified.getScrollTop()), this._viewZonesChanged = SW("onDidChangeViewZones", this._editors.modified.onDidChangeViewZones), this.width = Sc(this, 0), this._modifiedViewZonesChangedSignal = SW("modified.onDidChangeViewZones", this._editors.modified.onDidChangeViewZones), this._originalViewZonesChangedSignal = SW("original.onDidChangeViewZones", this._editors.original.onDidChangeViewZones), this._state = Jde(this, (u, d) => {
            this._element.replaceChildren();
            const h = this._diffModel.read(u),
              p = h?.diff.read(u)?.movedTexts;
            if (!p || p.length === 0) {
              this.width.set(0, void 0);
              return;
            }
            this._viewZonesChanged.read(u);
            const f = this._originalEditorLayoutInfo.read(u),
              g = this._modifiedEditorLayoutInfo.read(u);
            if (!f || !g) {
              this.width.set(0, void 0);
              return;
            }
            this._modifiedViewZonesChangedSignal.read(u), this._originalViewZonesChangedSignal.read(u);
            const _ = p.map(I => {
              function A(W, z) {
                const K = z.getTopForLineNumber(W.startLineNumber, !0),
                  G = z.getTopForLineNumber(W.endLineNumberExclusive, !0);
                return (K + G) / 2;
              }
              const P = A(I.lineRangeMapping.original, this._editors.original),
                M = this._originalScrollTop.read(u),
                N = A(I.lineRangeMapping.modified, this._editors.modified),
                O = this._modifiedScrollTop.read(u),
                U = P - M,
                j = N - O,
                $ = Math.min(P, N),
                H = Math.max(P, N);
              return {
                range: new km($, H),
                from: U,
                to: j,
                fromWithoutScroll: P,
                toWithoutScroll: N,
                move: I
              };
            });
            _.sort(npd(x6(I => I.fromWithoutScroll > I.toWithoutScroll, rpd), x6(I => I.fromWithoutScroll > I.toWithoutScroll ? I.fromWithoutScroll : -I.toWithoutScroll, Ij)));
            const b = zuh.compute(_.map(I => I.range)),
              y = 10,
              S = f.verticalScrollbarWidth,
              k = (b.getTrackCount() - 1) * 10 + y * 2,
              w = S + k + (g.contentLeft - Jgu.movedCodeBlockPadding);
            let T = 0;
            for (const I of _) {
              const A = b.getTrack(T),
                P = S + y + A * 10,
                M = 15,
                N = 15,
                O = w,
                U = g.glyphMarginWidth + g.lineNumbersWidth,
                j = 18,
                $ = document.createElementNS("http://www.w3.org/2000/svg", "rect");
              $.classList.add("arrow-rectangle"), $.setAttribute("x", `${O - U}`), $.setAttribute("y", `${I.to - j / 2}`), $.setAttribute("width", `${U}`), $.setAttribute("height", `${j}`), this._element.appendChild($);
              const H = document.createElementNS("http://www.w3.org/2000/svg", "g"),
                W = document.createElementNS("http://www.w3.org/2000/svg", "path");
              W.setAttribute("d", `M 0 ${I.from} L ${P} ${I.from} L ${P} ${I.to} L ${O - N} ${I.to}`), W.setAttribute("fill", "none"), H.appendChild(W);
              const z = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
              z.classList.add("arrow"), d.add(eh(K => {
                W.classList.toggle("currentMove", I.move === h.activeMovedText.read(K)), z.classList.toggle("currentMove", I.move === h.activeMovedText.read(K));
              })), z.setAttribute("points", `${O - N},${I.to - M / 2} ${O},${I.to} ${O - N},${I.to + M / 2}`), H.appendChild(z), this._element.appendChild(H), T++;
            }
            this.width.set(k, void 0);
          }), this._element = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this._element.setAttribute("class", "moved-blocks-lines"), this._rootElement.appendChild(this._element), this._register(On(() => this._element.remove())), this._register(eh(u => {
            const d = this._originalEditorLayoutInfo.read(u),
              h = this._modifiedEditorLayoutInfo.read(u);
            !d || !h || (this._element.style.left = `${d.width - d.verticalScrollbarWidth}px`, this._element.style.height = `${d.height}px`, this._element.style.width = `${d.verticalScrollbarWidth + d.contentLeft - Jgu.movedCodeBlockPadding + this.width.read(u)}px`);
          })), this._register(Rve(this._state));
          const o = ea(u => {
            const h = this._diffModel.read(u)?.diff.read(u);
            return h ? h.movedTexts.map(p => ({
              move: p,
              original: new _8t(_E(p.lineRangeMapping.original.startLineNumber - 1), 18),
              modified: new _8t(_E(p.lineRangeMapping.modified.startLineNumber - 1), 18)
            })) : [];
          });
          this._register(s2r(this._editors.original, o.map(u => u.map(d => d.original)))), this._register(s2r(this._editors.modified, o.map(u => u.map(d => d.modified)))), this._register(BI((u, d) => {
            const h = o.read(u);
            for (const p of h) d.add(new uea(this._editors.original, p.original, p.move, "original", this._diffModel.get())), d.add(new uea(this._editors.modified, p.modified, p.move, "modified", this._diffModel.get()));
          }));
          const a = SW("original.onDidFocusEditorWidget", u => this._editors.original.onDidFocusEditorWidget(() => setTimeout(() => u(void 0), 0))),
            l = SW("modified.onDidFocusEditorWidget", u => this._editors.modified.onDidFocusEditorWidget(() => setTimeout(() => u(void 0), 0)));
          let c = "modified";
          this._register(Rvn({
            createEmptyChangeSummary: () => {},
            handleChange: (u, d) => (u.didChange(a) && (c = "original"), u.didChange(l) && (c = "modified"), !0)
          }, u => {
            a.read(u), l.read(u);
            const d = this._diffModel.read(u);
            if (!d) return;
            const h = d.diff.read(u);
            let p;
            if (h && c === "original") {
              const f = this._editors.originalCursor.read(u);
              f && (p = h.movedTexts.find(g => g.lineRangeMapping.original.contains(f.lineNumber)));
            }
            if (h && c === "modified") {
              const f = this._editors.modifiedCursor.read(u);
              f && (p = h.movedTexts.find(g => g.lineRangeMapping.modified.contains(f.lineNumber)));
            }
            p !== d.movedTextToCompare.read(void 0) && d.movedTextToCompare.set(void 0, void 0), d.setActiveMovedText(p);
          }));
        }
      }, cea.movedCodeBlockPadding = 4, Mci = cea, zuh = class jcy {
        constructor(e, n) {
          this._trackCount = e, this.trackPerLineIdx = n;
        }
        static compute(e) {
          const n = [],
            i = [];
          for (const r of e) {
            let s = n.findIndex(o => !o.intersectsStrict(r));
            s === -1 && (n.length >= 6 ? s = WYy(n, x6(a => a.intersectWithRangeLength(r), Ij)) : (s = n.length, n.push(new VQd()))), n[s].addRange(r), i.push(s);
          }
          return new jcy(n.length, i);
        }
        getTrack(e) {
          return this.trackPerLineIdx[e];
        }
        getTrackCount() {
          return this._trackCount;
        }
      }, uea = class extends o2r {
        constructor(t, e, n, i, r) {
          const s = wv("div.diff-hidden-lines-widget");
          super(t, e, s.root), this._editor = t, this._move = n, this._kind = i, this._diffModel = r, this._nodes = wv("div.diff-moved-code-block", {
            style: {
              marginRight: "4px"
            }
          }, [wv("div.text-content@textContent"), wv("div.action-bar@actionBar")]), s.root.appendChild(this._nodes.root);
          const o = qv(this._editor.onDidLayoutChange, () => this._editor.getLayoutInfo());
          this._register(G1t(this._nodes.root, {
            paddingRight: o.map(d => d.verticalScrollbarWidth)
          }));
          let a;
          n.changes.length > 0 ? a = this._kind === "original" ? D(253, null, this._move.lineRangeMapping.modified.startLineNumber, this._move.lineRangeMapping.modified.endLineNumberExclusive - 1) : D(254, null, this._move.lineRangeMapping.original.startLineNumber, this._move.lineRangeMapping.original.endLineNumberExclusive - 1) : a = this._kind === "original" ? D(255, null, this._move.lineRangeMapping.modified.startLineNumber, this._move.lineRangeMapping.modified.endLineNumberExclusive - 1) : D(256, null, this._move.lineRangeMapping.original.startLineNumber, this._move.lineRangeMapping.original.endLineNumberExclusive - 1);
          const l = this._register(new cR(this._nodes.actionBar, {
              highlightToggledItems: !0
            })),
            c = new rl("", a, "", !1);
          l.push(c, {
            icon: !1,
            label: !0
          });
          const u = new rl("", "Compare", ni.asClassName(yt.compareChanges), !0, () => {
            this._editor.focus(), this._diffModel.movedTextToCompare.set(this._diffModel.movedTextToCompare.get() === n ? void 0 : this._move, void 0);
          });
          this._register(eh(d => {
            const h = this._diffModel.movedTextToCompare.read(d) === n;
            u.checked = h;
          })), l.push(u, {
            icon: !1,
            label: !0
          });
        }
      };
    }
  }),
  Kuh,
  Jg1 = L({
    "diffEditorDecorations.js"() {
      "use strict";

      E(), Ve(), Qc(), P2r(), Vuh(), y2r(), y0e(), Kuh = class extends at {
        constructor(t, e, n, i) {
          super(), this._editors = t, this._diffModel = e, this._options = n, this._decorations = ea(this, r => {
            const s = this._diffModel.read(r),
              o = s?.diff.read(r);
            if (!o) return null;
            const a = this._diffModel.read(r).movedTextToCompare.read(r),
              l = this._options.renderIndicators.read(r),
              c = this._options.showEmptyDecorations.read(r),
              u = [],
              d = [];
            if (!a) for (const p of o.mappings) if (p.lineRangeMapping.original.isEmpty || u.push({
              range: p.lineRangeMapping.original.toInclusiveRange(),
              options: l ? VJo : YJo
            }), p.lineRangeMapping.modified.isEmpty || d.push({
              range: p.lineRangeMapping.modified.toInclusiveRange(),
              options: l ? zJo : KJo
            }), p.lineRangeMapping.modified.isEmpty || p.lineRangeMapping.original.isEmpty) p.lineRangeMapping.original.isEmpty || u.push({
              range: p.lineRangeMapping.original.toInclusiveRange(),
              options: kuh
            }), p.lineRangeMapping.modified.isEmpty || d.push({
              range: p.lineRangeMapping.modified.toInclusiveRange(),
              options: yuh
            });else {
              const f = this._options.useTrueInlineDiffRendering.read(r) && lea(p.lineRangeMapping);
              for (const g of p.lineRangeMapping.innerChanges || []) if (p.lineRangeMapping.original.contains(g.originalRange.startLineNumber) && u.push({
                range: g.originalRange,
                options: g.originalRange.isEmpty() && c ? wuh : b2r
              }), p.lineRangeMapping.modified.contains(g.modifiedRange.startLineNumber) && d.push({
                range: g.modifiedRange,
                options: g.modifiedRange.isEmpty() && c && !f ? Suh : XJo
              }), f) {
                const _ = s.model.original.getValueInRange(g.originalRange);
                d.push({
                  range: g.modifiedRange,
                  options: {
                    description: "deleted-text",
                    before: {
                      content: _,
                      inlineClassName: "inline-deleted-text"
                    },
                    zIndex: 1e5,
                    showIfCollapsed: !0
                  }
                });
              }
            }
            if (a) for (const p of a.changes) {
              const f = p.original.toInclusiveRange();
              f && u.push({
                range: f,
                options: l ? VJo : YJo
              });
              const g = p.modified.toInclusiveRange();
              g && d.push({
                range: g,
                options: l ? zJo : KJo
              });
              for (const _ of p.innerChanges || []) u.push({
                range: _.originalRange,
                options: b2r
              }), d.push({
                range: _.modifiedRange,
                options: XJo
              });
            }
            const h = this._diffModel.read(r).activeMovedText.read(r);
            for (const p of o.movedTexts) u.push({
              range: p.lineRangeMapping.original.toInclusiveRange(),
              options: {
                description: "moved",
                blockClassName: "movedOriginal" + (p === h ? " currentMove" : ""),
                blockPadding: [Mci.movedCodeBlockPadding, 0, Mci.movedCodeBlockPadding, Mci.movedCodeBlockPadding]
              }
            }), d.push({
              range: p.lineRangeMapping.modified.toInclusiveRange(),
              options: {
                description: "moved",
                blockClassName: "movedModified" + (p === h ? " currentMove" : ""),
                blockPadding: [4, 0, 4, 4]
              }
            });
            return {
              originalDecorations: u,
              modifiedDecorations: d
            };
          }), this._register(r2r(this._editors.original, this._decorations.map(r => r?.originalDecorations || []))), this._register(r2r(this._editors.modified, this._decorations.map(r => r?.modifiedDecorations || [])));
        }
      };
    }
  }),
  qve,
  xbn = L({
    "point.js"() {
      "use strict";

      E(), qve = class rso {
        constructor(e, n) {
          this.x = e, this.y = n;
        }
        static equals(e, n) {
          return e.x === n.x && e.y === n.y;
        }
        add(e) {
          return new rso(this.x + e.x, this.y + e.y);
        }
        deltaX(e) {
          return new rso(this.x + e, this.y);
        }
        deltaY(e) {
          return new rso(this.x, this.y + e);
        }
        toString() {
          return `(${this.x},${this.y})`;
        }
      };
    }
  });
function G3(t) {
  return Yuh.get(t);
}