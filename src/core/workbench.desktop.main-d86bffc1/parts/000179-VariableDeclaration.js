var $Sn,
  HSn,
  Lds,
  j5t,
  WSn = W({
    "diffEditorViewModel.js"() {
      "use strict";

      I(), gn(), Lr(), we(), Ya(), htl(), Rue(), a6e(), bA(), Pds(), Due(), xwi(), Kqc(), xtl(), Ir(), br(), qC(), $Sn = class extends Ee {
        constructor(e, t, n) {
          super(), this.model = e, this._options = t, this._diffProviderFactoryService = n, this._isDiffUpToDate = Qo(this, !1), this.isDiffUpToDate = this._isDiffUpToDate, this._diff = Qo(this, void 0), this.diff = this._diff, this._unchangedRegions = Qo(this, void 0), this.unchangedRegions = Os(this, o => this._options.hideUnchangedRegions.read(o) ? this._unchangedRegions.read(o)?.regions ?? [] : (Gh(a => {
            for (const c of this._unchangedRegions.read(void 0)?.regions || []) c.collapseAll(a);
          }), [])), this.movedTextToCompare = Qo(this, void 0), this._activeMovedText = Qo(this, void 0), this._hoveredMovedText = Qo(this, void 0), this.activeMovedText = Os(this, o => this.movedTextToCompare.read(o) ?? this._hoveredMovedText.read(o) ?? this._activeMovedText.read(o)), this._cancellationTokenSource = new So(), this._diffProvider = Os(this, o => {
            const a = this._diffProviderFactoryService.createDiffProvider({
                diffAlgorithm: this._options.diffAlgorithm.read(o)
              }),
              c = S6("onDidChange", a.onDidChange);
            return {
              diffProvider: a,
              onChangeSignal: c
            };
          }), this._register(en(() => this._cancellationTokenSource.cancel()));
          const i = bY("contentChangedSignal"),
            r = this._register(new sc(() => i.trigger(void 0), 200));
          this._register(Kc(o => {
            const a = this._unchangedRegions.read(o);
            if (!a || a.regions.some(g => g.isDragged.read(o))) return;
            const c = a.originalDecorationIds.map(g => e.original.getDecorationRange(g)).map(g => g ? Zl.fromRangeInclusive(g) : void 0),
              l = a.modifiedDecorationIds.map(g => e.modified.getDecorationRange(g)).map(g => g ? Zl.fromRangeInclusive(g) : void 0),
              u = a.regions.map((g, f) => !c[f] || !l[f] ? void 0 : new j5t(c[f].startLineNumber, l[f].startLineNumber, c[f].length, g.visibleLineCountTop.read(o), g.visibleLineCountBottom.read(o))).filter(Pl),
              h = [];
            let p = !1;
            for (const g of qbi(u, (f, v) => f.getHiddenModifiedRange(o).endLineNumberExclusive === v.getHiddenModifiedRange(o).startLineNumber)) if (g.length > 1) {
              p = !0;
              const f = g.reduce((b, y) => b + y.lineCount, 0),
                v = new j5t(g[0].originalLineNumber, g[0].modifiedLineNumber, f, g[0].visibleLineCountTop.read(void 0), g[g.length - 1].visibleLineCountBottom.read(void 0));
              h.push(v);
            } else h.push(g[0]);
            if (p) {
              const g = e.original.deltaDecorations(a.originalDecorationIds, h.map(v => ({
                  range: v.originalUnchangedRange.toInclusiveRange(),
                  options: {
                    description: "unchanged"
                  }
                }))),
                f = e.modified.deltaDecorations(a.modifiedDecorationIds, h.map(v => ({
                  range: v.modifiedUnchangedRange.toInclusiveRange(),
                  options: {
                    description: "unchanged"
                  }
                })));
              Gh(v => {
                this._unchangedRegions.set({
                  regions: h,
                  originalDecorationIds: g,
                  modifiedDecorationIds: f
                }, v);
              });
            }
          }));
          const s = (o, a, c) => {
            const l = j5t.fromDiffs(o.changes, e.original.getLineCount(), e.modified.getLineCount(), this._options.hideUnchangedRegionsMinimumLineCount.read(c), this._options.hideUnchangedRegionsContextLineCount.read(c));
            let u;
            const h = this._unchangedRegions.get();
            if (h) {
              const v = h.originalDecorationIds.map(E => e.original.getDecorationRange(E)).map(E => E ? Zl.fromRangeInclusive(E) : void 0),
                b = h.modifiedDecorationIds.map(E => e.modified.getDecorationRange(E)).map(E => E ? Zl.fromRangeInclusive(E) : void 0);
              let w = vzg(h.regions.map((E, x) => {
                if (!v[x] || !b[x]) return;
                const A = v[x].length;
                return new j5t(v[x].startLineNumber, b[x].startLineNumber, A, Math.min(E.visibleLineCountTop.get(), A), Math.min(E.visibleLineCountBottom.get(), A - E.visibleLineCountTop.get()));
              }).filter(Pl), (E, x) => !x || E.modifiedLineNumber >= x.modifiedLineNumber + x.lineCount && E.originalLineNumber >= x.originalLineNumber + x.lineCount).map(E => new Mue(E.getHiddenOriginalRange(c), E.getHiddenModifiedRange(c)));
              w = Mue.clip(w, Zl.ofLength(1, e.original.getLineCount()), Zl.ofLength(1, e.modified.getLineCount())), u = Mue.inverse(w, e.original.getLineCount(), e.modified.getLineCount());
            }
            const p = [];
            if (u) for (const v of l) {
              const b = u.filter(y => y.original.intersectsStrict(v.originalUnchangedRange) && y.modified.intersectsStrict(v.modifiedUnchangedRange));
              p.push(...v.setVisibleRanges(b, a));
            } else p.push(...l);
            const g = e.original.deltaDecorations(h?.originalDecorationIds || [], p.map(v => ({
                range: v.originalUnchangedRange.toInclusiveRange(),
                options: {
                  description: "unchanged"
                }
              }))),
              f = e.modified.deltaDecorations(h?.modifiedDecorationIds || [], p.map(v => ({
                range: v.modifiedUnchangedRange.toInclusiveRange(),
                options: {
                  description: "unchanged"
                }
              })));
            this._unchangedRegions.set({
              regions: p,
              originalDecorationIds: g,
              modifiedDecorationIds: f
            }, a);
          };
          this._register(e.modified.onDidChangeContent(o => {
            if (this._diff.get()) {
              const c = FYe.fromModelContentChanges(o.changes),
                l = (this._lastDiff, e.original, e.modified, void 0);
              l && (this._lastDiff = l, Gh(u => {
                this._diff.set(HSn.fromDiffResult(this._lastDiff), u), s(l, u);
                const h = this.movedTextToCompare.get();
                this.movedTextToCompare.set(h ? this._lastDiff.moves.find(p => p.lineRangeMapping.modified.intersect(h.lineRangeMapping.modified)) : void 0, u);
              }));
            }
            this._isDiffUpToDate.set(!1, void 0), r.schedule();
          })), this._register(e.original.onDidChangeContent(o => {
            if (this._diff.get()) {
              const c = FYe.fromModelContentChanges(o.changes),
                l = (this._lastDiff, e.original, e.modified, void 0);
              l && (this._lastDiff = l, Gh(u => {
                this._diff.set(HSn.fromDiffResult(this._lastDiff), u), s(l, u);
                const h = this.movedTextToCompare.get();
                this.movedTextToCompare.set(h ? this._lastDiff.moves.find(p => p.lineRangeMapping.modified.intersect(h.lineRangeMapping.modified)) : void 0, u);
              }));
            }
            this._isDiffUpToDate.set(!1, void 0), r.schedule();
          })), this._register(aw(async (o, a) => {
            this._options.hideUnchangedRegionsMinimumLineCount.read(o), this._options.hideUnchangedRegionsContextLineCount.read(o), r.cancel(), i.read(o);
            const c = this._diffProvider.read(o);
            if (c.onChangeSignal.read(o), Eue(a1i, o), Eue(Mds, o), this._isDiffUpToDate.set(!1, void 0), e.original.isDisposed() || e.modified.isDisposed()) return;
            let l = [];
            a.add(e.original.onDidChangeContent(p => {
              const g = FYe.fromModelContentChanges(p.changes);
              l = Lwi(l, g);
            }));
            let u = [];
            a.add(e.modified.onDidChangeContent(p => {
              const g = FYe.fromModelContentChanges(p.changes);
              u = Lwi(u, g);
            }));
            let h = await c.diffProvider.computeDiff(e.original, e.modified, {
              ignoreTrimWhitespace: this._options.ignoreTrimWhitespace.read(o),
              maxComputationTimeMs: this._options.maxComputationTimeMs.read(o),
              computeMoves: this._options.showMoves.read(o)
            }, this._cancellationTokenSource.token);
            this._cancellationTokenSource.token.isCancellationRequested || e.original.isDisposed() || e.modified.isDisposed() || (h = Wzg(h, e.original, e.modified), h = (e.original, e.modified, void 0) ?? h, h = (e.original, e.modified, void 0) ?? h, Gh(p => {
              s(h, p), this._lastDiff = h;
              const g = HSn.fromDiffResult(h);
              this._diff.set(g, p), this._isDiffUpToDate.set(!0, p);
              const f = this.movedTextToCompare.read(void 0);
              this.movedTextToCompare.set(f ? this._lastDiff.moves.find(v => v.lineRangeMapping.modified.intersect(f.lineRangeMapping.modified)) : void 0, p);
            }));
          }));
        }
        setActiveMovedText(e) {
          this._activeMovedText.set(e, void 0);
        }
        setHoveredMovedText(e) {
          this._hoveredMovedText.set(e, void 0);
        }
        ensureModifiedLineIsVisible(e, t, n) {
          if (this.diff.get()?.mappings.length === 0) return;
          const i = this._unchangedRegions.get()?.regions || [];
          for (const r of i) if (r.getHiddenModifiedRange(void 0).contains(e)) {
            r.showModifiedLine(e, t, n);
            return;
          }
        }
        ensureOriginalLineIsVisible(e, t, n) {
          if (this.diff.get()?.mappings.length === 0) return;
          const i = this._unchangedRegions.get()?.regions || [];
          for (const r of i) if (r.getHiddenOriginalRange(void 0).contains(e)) {
            r.showOriginalLine(e, t, n);
            return;
          }
        }
        async waitForDiff() {
          await g9e(this.isDiffUpToDate, e => e);
        }
        serializeState() {
          return {
            collapsedRegions: this._unchangedRegions.get()?.regions.map(t => ({
              range: t.getHiddenModifiedRange(void 0).serialize()
            }))
          };
        }
        restoreSerializedState(e) {
          const t = e.collapsedRegions?.map(i => Zl.deserialize(i.range)),
            n = this._unchangedRegions.get();
          !n || !t || Gh(i => {
            for (const r of n.regions) for (const s of t) if (r.modifiedUnchangedRange.intersect(s)) {
              r.setHiddenModifiedRange(s, i);
              break;
            }
          });
        }
      }, $Sn = re([C(2, i1i)], $Sn), HSn = class CYm {
        constructor(t, n, i, r) {
          this.mappings = t, this.movedTexts = n, this.identical = i, this.quitEarly = r;
        }
        static fromDiffResult(t) {
          return new CYm(t.changes.map(n => new Lds(n)), t.moves || [], t.identical, t.quitEarly);
        }
      }, Lds = class {
        constructor(e) {
          this.lineRangeMapping = e;
        }
      }, j5t = class dPr {
        constructor(t, n, i, r, s) {
          this.originalLineNumber = t, this.modifiedLineNumber = n, this.lineCount = i, this._visibleLineCountTop = Qo(this, 0), this.visibleLineCountTop = this._visibleLineCountTop, this._visibleLineCountBottom = Qo(this, 0), this.visibleLineCountBottom = this._visibleLineCountBottom, this._shouldHideControls = Os(this, c => this.visibleLineCountTop.read(c) + this.visibleLineCountBottom.read(c) === this.lineCount && !this.isDragged.read(c)), this.isDragged = Qo(this, void 0);
          const o = Math.max(Math.min(r, this.lineCount), 0),
            a = Math.max(Math.min(s, this.lineCount - r), 0);
          v6c(r === o), v6c(s === a), this._visibleLineCountTop.set(o, void 0), this._visibleLineCountBottom.set(a, void 0);
        }
        static fromDiffs(t, n, i, r, s) {
          const o = j3.inverse(t, n, i),
            a = [];
          for (const c of o) {
            let l = c.original.startLineNumber,
              u = c.modified.startLineNumber,
              h = c.original.length;
            const p = l === 1 && u === 1,
              g = l + h === n + 1 && u + h === i + 1;
            (p || g) && h >= s + r ? (p && !g && (h -= s), g && !p && (l += s, u += s, h -= s), a.push(new dPr(l, u, h, 0, 0))) : h >= s * 2 + r && (l += s, u += s, h -= s * 2, a.push(new dPr(l, u, h, 0, 0)));
          }
          return a;
        }
        get originalUnchangedRange() {
          return Zl.ofLength(this.originalLineNumber, this.lineCount);
        }
        get modifiedUnchangedRange() {
          return Zl.ofLength(this.modifiedLineNumber, this.lineCount);
        }
        setVisibleRanges(t, n) {
          const i = [],
            r = new OYe(t.map(c => c.modified)).subtractFrom(this.modifiedUnchangedRange);
          let s = this.originalLineNumber,
            o = this.modifiedLineNumber;
          const a = this.modifiedLineNumber + this.lineCount;
          if (r.ranges.length === 0) this.showAll(n), i.push(this);else {
            let c = 0;
            for (const l of r.ranges) {
              const u = c === r.ranges.length - 1;
              c++;
              const h = (u ? a : l.endLineNumberExclusive) - o,
                p = new dPr(s, o, h, 0, 0);
              p.setHiddenModifiedRange(l, n), i.push(p), s = p.originalUnchangedRange.endLineNumberExclusive, o = p.modifiedUnchangedRange.endLineNumberExclusive;
            }
          }
          return i;
        }
        shouldHideControls(t) {
          return this._shouldHideControls.read(t);
        }
        getHiddenOriginalRange(t) {
          return Zl.ofLength(this.originalLineNumber + this._visibleLineCountTop.read(t), this.lineCount - this._visibleLineCountTop.read(t) - this._visibleLineCountBottom.read(t));
        }
        getHiddenModifiedRange(t) {
          return Zl.ofLength(this.modifiedLineNumber + this._visibleLineCountTop.read(t), this.lineCount - this._visibleLineCountTop.read(t) - this._visibleLineCountBottom.read(t));
        }
        setHiddenModifiedRange(t, n) {
          const i = t.startLineNumber - this.modifiedLineNumber,
            r = this.modifiedLineNumber + this.lineCount - t.endLineNumberExclusive;
          this.setState(i, r, n);
        }
        getMaxVisibleLineCountTop() {
          return this.lineCount - this._visibleLineCountBottom.get();
        }
        getMaxVisibleLineCountBottom() {
          return this.lineCount - this._visibleLineCountTop.get();
        }
        showMoreAbove(t = 10, n) {
          const i = this.getMaxVisibleLineCountTop();
          this._visibleLineCountTop.set(Math.min(this._visibleLineCountTop.get() + t, i), n);
        }
        showMoreBelow(t = 10, n) {
          const i = this.lineCount - this._visibleLineCountTop.get();
          this._visibleLineCountBottom.set(Math.min(this._visibleLineCountBottom.get() + t, i), n);
        }
        showAll(t) {
          this._visibleLineCountBottom.set(this.lineCount - this._visibleLineCountTop.get(), t);
        }
        showModifiedLine(t, n, i) {
          const r = t + 1 - (this.modifiedLineNumber + this._visibleLineCountTop.get()),
            s = this.modifiedLineNumber - this._visibleLineCountBottom.get() + this.lineCount - t;
          n === 0 && r < s || n === 1 ? this._visibleLineCountTop.set(this._visibleLineCountTop.get() + r, i) : this._visibleLineCountBottom.set(this._visibleLineCountBottom.get() + s, i);
        }
        showOriginalLine(t, n, i) {
          const r = t - this.originalLineNumber,
            s = this.originalLineNumber + this.lineCount - t;
          n === 0 && r < s || n === 1 ? this._visibleLineCountTop.set(Math.min(this._visibleLineCountTop.get() + s - r, this.getMaxVisibleLineCountTop()), i) : this._visibleLineCountBottom.set(Math.min(this._visibleLineCountBottom.get() + r - s, this.getMaxVisibleLineCountBottom()), i);
        }
        collapseAll(t) {
          this._visibleLineCountTop.set(0, t), this._visibleLineCountBottom.set(0, t);
        }
        setState(t, n, i) {
          t = Math.max(Math.min(t, this.lineCount), 0), n = Math.max(Math.min(n, this.lineCount - t), 0), this._visibleLineCountTop.set(t, i), this._visibleLineCountBottom.set(n, i);
        }
      };
    }
  }),
  Rtl,
  jzg = W({
    "inlineDiffDeletedCodeMargin.js"() {
      "use strict";

      I(), Jt(), zo(), Si(), we(), qn(), Ar(), ut(), Rtl = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this._getViewZoneId = e, this._marginDomNode = t, this._modifiedEditor = n, this._diff = i, this._editor = r, this._viewLineCounts = s, this._originalTextModel = o, this._contextMenuService = a, this._clipboardService = c, this._visibility = !1, this._marginDomNode.style.zIndex = "10", this._diffActions = document.createElement("div"), this._editor.getModifiedEditor()?.getIsMultiDiffEditor?.() || (this._diffActions.className = Ft.asClassName(Oe.lightBulb) + " lightbulb-glyph"), this._diffActions.style.position = "absolute";
          const l = this._modifiedEditor.getOption(68);
          this._diffActions.style.right = "0px", this._diffActions.style.visibility = "hidden", this._diffActions.style.height = `${l}px`, this._diffActions.style.lineHeight = `${l}px`, this._marginDomNode.appendChild(this._diffActions);
          let u = 0;
          const h = n.getOption(132) && !tN,
            p = (g, f) => {
              this._contextMenuService.showContextMenu({
                domForShadowRoot: h ? n.getDomNode() ?? void 0 : void 0,
                getAnchor: () => ({
                  x: g,
                  y: f
                }),
                getActions: () => {
                  const v = [],
                    b = i.modified.isEmpty;
                  return v.push(new dr("diff.clipboard.copyDeletedContent", b ? i.original.length > 1 ? k(231, null) : k(232, null) : i.original.length > 1 ? k(233, null) : k(234, null), void 0, !0, async () => {
                    const w = this._originalTextModel.getValueInRange(i.original.toExclusiveRange());
                    await this._clipboardService.writeText(w);
                  })), i.original.length > 1 && v.push(new dr("diff.clipboard.copyDeletedLineContent", k(b ? 235 : 236, null, i.original.startLineNumber + u), void 0, !0, async () => {
                    let w = this._originalTextModel.getLineContent(i.original.startLineNumber + u);
                    w === "" && (w = this._originalTextModel.getEndOfLineSequence() === 0 ? `
` : `\r
`), await this._clipboardService.writeText(w);
                  })), n.getOption(96) || v.push(new dr("diff.inline.revertChange", k(237, null), void 0, !0, async () => {
                    this._editor.revert(this._diff);
                  })), v;
                },
                autoSelectFirstItem: !0
              });
            };
          this._register(Xp(this._diffActions, "mousedown", g => {
            if (!g.leftButton) return;
            const {
                top: f,
                height: v
              } = Nk(this._diffActions),
              b = Math.floor(l / 3);
            g.preventDefault(), p(g.posx, f + v + b);
          })), this._register(n.onMouseMove(g => {
            (g.target.type === 8 || g.target.type === 5) && g.target.detail.viewZoneId === this._getViewZoneId() ? (u = this._updateLightBulbPosition(this._marginDomNode, g.event.browserEvent.y, l), this.visibility = !0) : this.visibility = !1;
          })), this._register(n.onMouseDown(g => {
            g.event.rightButton && (g.target.type === 8 || g.target.type === 5) && g.target.detail.viewZoneId === this._getViewZoneId() && (g.event.preventDefault(), u = this._updateLightBulbPosition(this._marginDomNode, g.event.browserEvent.y, l), p(g.event.posx, g.event.posy + l));
          }));
        }
        get visibility() {
          return this._visibility;
        }
        set visibility(e) {
          this._visibility !== e && (this._visibility = e, this._diffActions.style.visibility = e ? "visible" : "hidden");
        }
        _updateLightBulbPosition(e, t, n) {
          const {
              top: i
            } = Nk(e),
            r = t - i,
            s = Math.floor(r / n),
            o = s * n;
          if (this._diffActions.style.top = `${o}px`, this._viewLineCounts) {
            let a = 0;
            for (let c = 0; c < this._viewLineCounts.length; c++) if (a += this._viewLineCounts[c], s < a) return c;
          }
          return s;
        }
      };
    }
  });
function GSn(e, t, n, i, r = !1) {
  v2(i, t.fontInfo);
  const s = n.length > 0,
    o = new Jfe(1e4);
  let a = 0,
    c = 0;
  const l = [];
  for (let g = 0; g < e.lineTokens.length; g++) {
    const f = g + 1,
      v = e.lineTokens[g],
      b = e.lineBreakData[g],
      y = XW.filter(n, f, 1, Number.MAX_SAFE_INTEGER);
    if (b) {
      let w = 0;
      for (const E of b.breakOffsets) {
        const x = v.sliceAndInflate(w, E, 0);
        a = Math.max(a, Mtl(c, x, XW.extractWrapped(y, w, E), s, e.mightContainNonBasicASCII, e.mightContainRTL, t, o, r)), c++, w = E;
      }
      l.push(b.breakOffsets.length);
    } else l.push(1), a = Math.max(a, Mtl(c, v, y, s, e.mightContainNonBasicASCII, e.mightContainRTL, t, o, r)), c++;
  }
  a += t.scrollBeyondLastColumn;
  const u = o.build(),
    h = Nds ? Nds.createHTML(u) : u;
  i.innerHTML = h;
  const p = a * t.typicalHalfwidthCharacterWidth;
  return {
    heightInLines: c,
    minWidthInPx: p,
    viewLineCounts: l
  };
}
function Mtl(e, t, n, i, r, s, o, a, c) {
  a.appendString('<div class="view-line'), !c && !i && a.appendString(" char-delete"), a.appendString('" style="top:'), a.appendString(String(e * o.lineHeight)), o.setWidth ? a.appendString('px;width:1000000px;">') : a.appendString('px;">');
  const l = t.getLineContent(),
    u = XBt.isBasicASCII(l, r),
    h = XBt.containsRTL(l, u, s),
    p = Lft(new nXe(o.fontInfo.isMonospace && !o.disableMonospaceOptimizations, o.fontInfo.canUseHalfwidthRightwardsArrow, l, !1, u, h, 0, t, n, o.tabSize, 0, o.fontInfo.spaceWidth, o.fontInfo.middotWidth, o.fontInfo.wsmiddotWidth, o.stopRenderingLineAfter, o.renderWhitespace, o.renderControlCharacters, o.fontLigatures !== H9e.OFF, null), a);
  return a.appendString("</div>"), p.characterMapping.getHorizontalOffset(p.characterMapping.length);
}
var Nds,
  V5t,
  q5t,
  jSn = W({
    "renderLines.js"() {
      "use strict";

      I(), r0e(), NY(), d1(), HCe(), tXe(), Nft(), wue(), Nds = i0e("diffEditorWidget", {
        createHTML: e => e
      }), V5t = class {
        constructor(e, t = e.map(r => null), n = !0, i = !0) {
          this.lineTokens = e, this.lineBreakData = t, this.mightContainNonBasicASCII = n, this.mightContainRTL = i;
        }
      }, q5t = class hPr {
        constructor(t, n, i, r, s, o, a, c, l, u, h, p = !0) {
          this.tabSize = t, this.fontInfo = n, this.disableMonospaceOptimizations = i, this.typicalHalfwidthCharacterWidth = r, this.scrollBeyondLastColumn = s, this.lineHeight = o, this.lineDecorationsWidth = a, this.stopRenderingLineAfter = c, this.renderWhitespace = l, this.renderControlCharacters = u, this.fontLigatures = h, this.setWidth = p;
        }
        static fromEditor(t) {
          const n = t.getOptions(),
            i = n.get(52),
            r = n.get(151);
          return new hPr(t.getModel()?.getOptions().tabSize || 0, i, n.get(33), i.typicalHalfwidthCharacterWidth, n.get(109), n.get(68), r.decorationsWidth, n.get(122), n.get(104), n.get(99), n.get(53));
        }
        withSetWidth(t) {
          return new hPr(this.tabSize, this.fontInfo, this.disableMonospaceOptimizations, this.typicalHalfwidthCharacterWidth, this.scrollBeyondLastColumn, this.lineHeight, this.lineDecorationsWidth, this.stopRenderingLineAfter, this.renderWhitespace, this.renderControlCharacters, this.fontLigatures, t);
        }
        withScrollBeyondLastColumn(t) {
          return new hPr(this.tabSize, this.fontInfo, this.disableMonospaceOptimizations, this.typicalHalfwidthCharacterWidth, t, this.lineHeight, this.lineDecorationsWidth, this.stopRenderingLineAfter, this.renderWhitespace, this.renderControlCharacters, this.fontLigatures, this.setWidth);
        }
      };
    }
  }),
  Fu,
  Lp = W({
    "clipboardService.js"() {
      "use strict";

      I(), nt(), Fu = vn("clipboardService");
    }
  }),
  Mv,
  Jo,
  ka = W({
    "contextView.js"() {
      "use strict";

      I(), nt(), Mv = vn("contextViewService"), Jo = vn("contextMenuService");
    }
  });
function Dtl(e, t, n, i, r, s) {
  const o = new Nfe(Ptl(e, i)),
    a = new Nfe(Ptl(t, r)),
    c = e.getOption(68),
    l = t.getOption(68),
    u = [];
  let h = 0,
    p = 0;
  function g(v, b) {
    for (;;) {
      let y = o.peek(),
        w = a.peek();
      if (y && y.lineNumber >= v && (y = void 0), w && w.lineNumber >= b && (w = void 0), !y && !w) break;
      const E = y ? y.lineNumber - h : Number.MAX_VALUE,
        x = w ? w.lineNumber - p : Number.MAX_VALUE;
      E < x ? (o.dequeue(), w = {
        lineNumber: y.lineNumber - h + p,
        heightInPx: 0
      }) : E > x ? (a.dequeue(), y = {
        lineNumber: w.lineNumber - p + h,
        heightInPx: 0
      }) : (o.dequeue(), a.dequeue()), u.push({
        originalRange: Zl.ofLength(y.lineNumber, 1),
        modifiedRange: Zl.ofLength(w.lineNumber, 1),
        originalHeightInPx: c + y.heightInPx,
        modifiedHeightInPx: l + w.heightInPx,
        diff: void 0
      });
    }
  }
  for (const v of n) {
    let b = function (A, M, D = !1) {
      if (A < x || M < E) return;
      if (w) w = !1;else if (!D && (A === x || M === E)) return;
      const L = new Zl(x, A),
        O = new Zl(E, M);
      if (L.isEmpty && O.isEmpty) return;
      const F = o.takeWhile(B => B.lineNumber < A)?.reduce((B, G) => B + G.heightInPx, 0) ?? 0,
        H = a.takeWhile(B => B.lineNumber < M)?.reduce((B, G) => B + G.heightInPx, 0) ?? 0;
      u.push({
        originalRange: L,
        modifiedRange: O,
        originalHeightInPx: L.length * c + F,
        modifiedHeightInPx: O.length * l + H,
        diff: v.lineRangeMapping
      }), x = A, E = M;
    };
    var f = b;
    const y = v.lineRangeMapping;
    g(y.original.startLineNumber, y.modified.startLineNumber);
    let w = !0,
      E = y.modified.startLineNumber,
      x = y.original.startLineNumber;
    if (s) for (const A of y.innerChanges || []) {
      A.originalRange.startColumn > 1 && A.modifiedRange.startColumn > 1 && b(A.originalRange.startLineNumber, A.modifiedRange.startLineNumber);
      const M = e.getModel(),
        D = A.originalRange.endLineNumber <= M.getLineCount() ? M.getLineMaxColumn(A.originalRange.endLineNumber) : Number.MAX_SAFE_INTEGER;
      A.originalRange.endColumn < D && b(A.originalRange.endLineNumber, A.modifiedRange.endLineNumber);
    }
    b(y.original.endLineNumberExclusive, y.modified.endLineNumberExclusive, !0), h = y.original.endLineNumberExclusive, p = y.modified.endLineNumberExclusive;
  }
  return g(Number.MAX_VALUE, Number.MAX_VALUE), u;
}
function Ptl(e, t) {
  const n = [],
    i = [],
    r = e.getOption(152).wrappingColumn !== -1,
    s = e._getViewModel().coordinatesConverter,
    o = e.getOption(68);
  if (r) for (let c = 1; c <= e.getModel().getLineCount(); c++) {
    const l = s.getModelLineViewLineCount(c);
    l > 1 && i.push({
      lineNumber: c,
      heightInPx: o * (l - 1)
    });
  }
  for (const c of e.getWhitespaces()) {
    if (t.has(c.id)) continue;
    const l = c.afterLineNumber === 0 ? 0 : s.convertViewPositionToModelPosition(new Yn(c.afterLineNumber, 1)).lineNumber;
    n.push({
      lineNumber: l,
      heightInPx: c.height
    });
  }
  return pzg(n, i, c => c.lineNumber, (c, l) => ({
    lineNumber: c.lineNumber,
    heightInPx: c.heightInPx + l.heightInPx
  }));
}
function Ods(e) {
  return e.innerChanges ? e.innerChanges.every(t => c1i(t.modifiedRange) && c1i(t.originalRange) || t.originalRange.equalsRange(new _t(1, 1, 1, 1))) : !1;
}
function c1i(e) {
  return e.startLineNumber === e.endLineNumber;
}