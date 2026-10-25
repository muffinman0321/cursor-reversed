var Ici,
  xci,
  oea,
  Aci,
  E2r = L({
    "diffEditorViewModel.js"() {
      "use strict";

      E(), Xn(), fo(), Ve(), Qc(), Cuh(), y0e(), Fnt(), yD(), sea(), k0e(), nAr(), anh(), juh(), Eo(), ho(), gE(), Ici = class extends at {
        constructor(t, e, n) {
          super(), this.model = t, this._options = e, this._diffProviderFactoryService = n, this._isDiffUpToDate = Sc(this, !1), this.isDiffUpToDate = this._isDiffUpToDate, this._diff = Sc(this, void 0), this.diff = this._diff, this._unchangedRegions = Sc(this, void 0), this.unchangedRegions = ea(this, o => this._options.hideUnchangedRegions.read(o) ? this._unchangedRegions.read(o)?.regions ?? [] : (vf(a => {
            for (const l of this._unchangedRegions.read(void 0)?.regions || []) l.collapseAll(a);
          }), [])), this.movedTextToCompare = Sc(this, void 0), this._activeMovedText = Sc(this, void 0), this._hoveredMovedText = Sc(this, void 0), this.activeMovedText = ea(this, o => this.movedTextToCompare.read(o) ?? this._hoveredMovedText.read(o) ?? this._activeMovedText.read(o)), this._cancellationTokenSource = new Al(), this._diffProvider = ea(this, o => {
            const a = this._diffProviderFactoryService.createDiffProvider({
                diffAlgorithm: this._options.diffAlgorithm.read(o)
              }),
              l = SW("onDidChange", a.onDidChange);
            return {
              diffProvider: a,
              onChangeSignal: l
            };
          }), this._register(On(() => this._cancellationTokenSource.cancel()));
          const i = i0e("contentChangedSignal"),
            r = this._register(new Wu(() => i.trigger(void 0), 200));
          this._register(eh(o => {
            const a = this._unchangedRegions.read(o);
            if (!a || a.regions.some(p => p.isDragged.read(o))) return;
            const l = a.originalDecorationIds.map(p => t.original.getDecorationRange(p)).map(p => p ? md.fromRangeInclusive(p) : void 0),
              c = a.modifiedDecorationIds.map(p => t.modified.getDecorationRange(p)).map(p => p ? md.fromRangeInclusive(p) : void 0),
              u = a.regions.map((p, f) => !l[f] || !c[f] ? void 0 : new Aci(l[f].startLineNumber, c[f].startLineNumber, l[f].length, p.visibleLineCountTop.read(o), p.visibleLineCountBottom.read(o))).filter(Ym),
              d = [];
            let h = !1;
            for (const p of Rbr(u, (f, g) => f.getHiddenModifiedRange(o).endLineNumberExclusive === g.getHiddenModifiedRange(o).startLineNumber)) if (p.length > 1) {
              h = !0;
              const f = p.reduce((_, b) => _ + b.lineCount, 0),
                g = new Aci(p[0].originalLineNumber, p[0].modifiedLineNumber, f, p[0].visibleLineCountTop.read(void 0), p[p.length - 1].visibleLineCountBottom.read(void 0));
              d.push(g);
            } else d.push(p[0]);
            if (h) {
              const p = t.original.deltaDecorations(a.originalDecorationIds, d.map(g => ({
                  range: g.originalUnchangedRange.toInclusiveRange(),
                  options: {
                    description: "unchanged"
                  }
                }))),
                f = t.modified.deltaDecorations(a.modifiedDecorationIds, d.map(g => ({
                  range: g.modifiedUnchangedRange.toInclusiveRange(),
                  options: {
                    description: "unchanged"
                  }
                })));
              vf(g => {
                this._unchangedRegions.set({
                  regions: d,
                  originalDecorationIds: p,
                  modifiedDecorationIds: f
                }, g);
              });
            }
          }));
          const s = (o, a, l) => {
            const c = Aci.fromDiffs(o.changes, t.original.getLineCount(), t.modified.getLineCount(), this._options.hideUnchangedRegionsMinimumLineCount.read(l), this._options.hideUnchangedRegionsContextLineCount.read(l));
            let u;
            const d = this._unchangedRegions.get();
            if (d) {
              const g = d.originalDecorationIds.map(S => t.original.getDecorationRange(S)).map(S => S ? md.fromRangeInclusive(S) : void 0),
                _ = d.modifiedDecorationIds.map(S => t.modified.getDecorationRange(S)).map(S => S ? md.fromRangeInclusive(S) : void 0);
              let y = Cg1(d.regions.map((S, k) => {
                if (!g[k] || !_[k]) return;
                const w = g[k].length;
                return new Aci(g[k].startLineNumber, _[k].startLineNumber, w, Math.min(S.visibleLineCountTop.get(), w), Math.min(S.visibleLineCountBottom.get(), w - S.visibleLineCountTop.get()));
              }).filter(Ym), (S, k) => !k || S.modifiedLineNumber >= k.modifiedLineNumber + k.lineCount && S.originalLineNumber >= k.originalLineNumber + k.lineCount).map(S => new S0e(S.getHiddenOriginalRange(l), S.getHiddenModifiedRange(l)));
              y = S0e.clip(y, md.ofLength(1, t.original.getLineCount()), md.ofLength(1, t.modified.getLineCount())), u = S0e.inverse(y, t.original.getLineCount(), t.modified.getLineCount());
            }
            const h = [];
            if (u) for (const g of c) {
              const _ = u.filter(b => b.original.intersectsStrict(g.originalUnchangedRange) && b.modified.intersectsStrict(g.modifiedUnchangedRange));
              h.push(...g.setVisibleRanges(_, a));
            } else h.push(...c);
            const p = t.original.deltaDecorations(d?.originalDecorationIds || [], h.map(g => ({
                range: g.originalUnchangedRange.toInclusiveRange(),
                options: {
                  description: "unchanged"
                }
              }))),
              f = t.modified.deltaDecorations(d?.modifiedDecorationIds || [], h.map(g => ({
                range: g.modifiedUnchangedRange.toInclusiveRange(),
                options: {
                  description: "unchanged"
                }
              })));
            this._unchangedRegions.set({
              regions: h,
              originalDecorationIds: p,
              modifiedDecorationIds: f
            }, a);
          };
          this._register(t.modified.onDidChangeContent(o => {
            if (this._diff.get()) {
              const l = l1t.fromModelContentChanges(o.changes),
                c = (this._lastDiff, t.original, t.modified, void 0);
              c && (this._lastDiff = c, vf(u => {
                this._diff.set(xci.fromDiffResult(this._lastDiff), u), s(c, u);
                const d = this.movedTextToCompare.get();
                this.movedTextToCompare.set(d ? this._lastDiff.moves.find(h => h.lineRangeMapping.modified.intersect(d.lineRangeMapping.modified)) : void 0, u);
              }));
            }
            this._isDiffUpToDate.set(!1, void 0), r.schedule();
          })), this._register(t.original.onDidChangeContent(o => {
            if (this._diff.get()) {
              const l = l1t.fromModelContentChanges(o.changes),
                c = (this._lastDiff, t.original, t.modified, void 0);
              c && (this._lastDiff = c, vf(u => {
                this._diff.set(xci.fromDiffResult(this._lastDiff), u), s(c, u);
                const d = this.movedTextToCompare.get();
                this.movedTextToCompare.set(d ? this._lastDiff.moves.find(h => h.lineRangeMapping.modified.intersect(d.lineRangeMapping.modified)) : void 0, u);
              }));
            }
            this._isDiffUpToDate.set(!1, void 0), r.schedule();
          })), this._register(BI(async (o, a) => {
            this._options.hideUnchangedRegionsMinimumLineCount.read(o), this._options.hideUnchangedRegionsContextLineCount.read(o), r.cancel(), i.read(o);
            const l = this._diffProvider.read(o);
            if (l.onChangeSignal.read(o), g0e(T2r, o), g0e(iea, o), this._isDiffUpToDate.set(!1, void 0), t.original.isDisposed() || t.modified.isDisposed()) return;
            let c = [];
            a.add(t.original.onDidChangeContent(h => {
              const p = l1t.fromModelContentChanges(h.changes);
              c = lAr(c, p);
            }));
            let u = [];
            a.add(t.modified.onDidChangeContent(h => {
              const p = l1t.fromModelContentChanges(h.changes);
              u = lAr(u, p);
            }));
            let d = await l.diffProvider.computeDiff(t.original, t.modified, {
              ignoreTrimWhitespace: this._options.ignoreTrimWhitespace.read(o),
              maxComputationTimeMs: this._options.maxComputationTimeMs.read(o),
              computeMoves: this._options.showMoves.read(o)
            }, this._cancellationTokenSource.token);
            this._cancellationTokenSource.token.isCancellationRequested || t.original.isDisposed() || t.modified.isDisposed() || (d = Xg1(d, t.original, t.modified), d = (t.original, t.modified, void 0) ?? d, d = (t.original, t.modified, void 0) ?? d, vf(h => {
              s(d, h), this._lastDiff = d;
              const p = xci.fromDiffResult(d);
              this._diff.set(p, h), this._isDiffUpToDate.set(!0, h);
              const f = this.movedTextToCompare.read(void 0);
              this.movedTextToCompare.set(f ? this._lastDiff.moves.find(g => g.lineRangeMapping.modified.intersect(f.lineRangeMapping.modified)) : void 0, h);
            }));
          }));
        }
        setActiveMovedText(t) {
          this._activeMovedText.set(t, void 0);
        }
        setHoveredMovedText(t) {
          this._hoveredMovedText.set(t, void 0);
        }
        ensureModifiedLineIsVisible(t, e, n) {
          if (this.diff.get()?.mappings.length === 0) return;
          const i = this._unchangedRegions.get()?.regions || [];
          for (const r of i) if (r.getHiddenModifiedRange(void 0).contains(t)) {
            r.showModifiedLine(t, e, n);
            return;
          }
        }
        ensureOriginalLineIsVisible(t, e, n) {
          if (this.diff.get()?.mappings.length === 0) return;
          const i = this._unchangedRegions.get()?.regions || [];
          for (const r of i) if (r.getHiddenOriginalRange(void 0).contains(t)) {
            r.showOriginalLine(t, e, n);
            return;
          }
        }
        async waitForDiff() {
          await Myt(this.isDiffUpToDate, t => t);
        }
        serializeState() {
          return {
            collapsedRegions: this._unchangedRegions.get()?.regions.map(e => ({
              range: e.getHiddenModifiedRange(void 0).serialize()
            }))
          };
        }
        restoreSerializedState(t) {
          const e = t.collapsedRegions?.map(i => md.deserialize(i.range)),
            n = this._unchangedRegions.get();
          !n || !e || vf(i => {
            for (const r of n.regions) for (const s of e) if (r.modifiedUnchangedRange.intersect(s)) {
              r.setHiddenModifiedRange(s, i);
              break;
            }
          });
        }
      }, Ici = Ae([F(2, S2r)], Ici), xci = class Ucy {
        constructor(e, n, i, r) {
          this.mappings = e, this.movedTexts = n, this.identical = i, this.quitEarly = r;
        }
        static fromDiffResult(e) {
          return new Ucy(e.changes.map(n => new oea(n)), e.moves || [], e.identical, e.quitEarly);
        }
      }, oea = class {
        constructor(t) {
          this.lineRangeMapping = t;
        }
      }, Aci = class nso {
        constructor(e, n, i, r, s) {
          this.originalLineNumber = e, this.modifiedLineNumber = n, this.lineCount = i, this._visibleLineCountTop = Sc(this, 0), this.visibleLineCountTop = this._visibleLineCountTop, this._visibleLineCountBottom = Sc(this, 0), this.visibleLineCountBottom = this._visibleLineCountBottom, this._shouldHideControls = ea(this, l => this.visibleLineCountTop.read(l) + this.visibleLineCountBottom.read(l) === this.lineCount && !this.isDragged.read(l)), this.isDragged = Sc(this, void 0);
          const o = Math.max(Math.min(r, this.lineCount), 0),
            a = Math.max(Math.min(s, this.lineCount - r), 0);
          hpd(r === o), hpd(s === a), this._visibleLineCountTop.set(o, void 0), this._visibleLineCountBottom.set(a, void 0);
        }
        static fromDiffs(e, n, i, r, s) {
          const o = O8.inverse(e, n, i),
            a = [];
          for (const l of o) {
            let c = l.original.startLineNumber,
              u = l.modified.startLineNumber,
              d = l.original.length;
            const h = c === 1 && u === 1,
              p = c + d === n + 1 && u + d === i + 1;
            (h || p) && d >= s + r ? (h && !p && (d -= s), p && !h && (c += s, u += s, d -= s), a.push(new nso(c, u, d, 0, 0))) : d >= s * 2 + r && (c += s, u += s, d -= s * 2, a.push(new nso(c, u, d, 0, 0)));
          }
          return a;
        }
        get originalUnchangedRange() {
          return md.ofLength(this.originalLineNumber, this.lineCount);
        }
        get modifiedUnchangedRange() {
          return md.ofLength(this.modifiedLineNumber, this.lineCount);
        }
        setVisibleRanges(e, n) {
          const i = [],
            r = new a1t(e.map(l => l.modified)).subtractFrom(this.modifiedUnchangedRange);
          let s = this.originalLineNumber,
            o = this.modifiedLineNumber;
          const a = this.modifiedLineNumber + this.lineCount;
          if (r.ranges.length === 0) this.showAll(n), i.push(this);else {
            let l = 0;
            for (const c of r.ranges) {
              const u = l === r.ranges.length - 1;
              l++;
              const d = (u ? a : c.endLineNumberExclusive) - o,
                h = new nso(s, o, d, 0, 0);
              h.setHiddenModifiedRange(c, n), i.push(h), s = h.originalUnchangedRange.endLineNumberExclusive, o = h.modifiedUnchangedRange.endLineNumberExclusive;
            }
          }
          return i;
        }
        shouldHideControls(e) {
          return this._shouldHideControls.read(e);
        }
        getHiddenOriginalRange(e) {
          return md.ofLength(this.originalLineNumber + this._visibleLineCountTop.read(e), this.lineCount - this._visibleLineCountTop.read(e) - this._visibleLineCountBottom.read(e));
        }
        getHiddenModifiedRange(e) {
          return md.ofLength(this.modifiedLineNumber + this._visibleLineCountTop.read(e), this.lineCount - this._visibleLineCountTop.read(e) - this._visibleLineCountBottom.read(e));
        }
        setHiddenModifiedRange(e, n) {
          const i = e.startLineNumber - this.modifiedLineNumber,
            r = this.modifiedLineNumber + this.lineCount - e.endLineNumberExclusive;
          this.setState(i, r, n);
        }
        getMaxVisibleLineCountTop() {
          return this.lineCount - this._visibleLineCountBottom.get();
        }
        getMaxVisibleLineCountBottom() {
          return this.lineCount - this._visibleLineCountTop.get();
        }
        showMoreAbove(e = 10, n) {
          const i = this.getMaxVisibleLineCountTop();
          this._visibleLineCountTop.set(Math.min(this._visibleLineCountTop.get() + e, i), n);
        }
        showMoreBelow(e = 10, n) {
          const i = this.lineCount - this._visibleLineCountTop.get();
          this._visibleLineCountBottom.set(Math.min(this._visibleLineCountBottom.get() + e, i), n);
        }
        showAll(e) {
          this._visibleLineCountBottom.set(this.lineCount - this._visibleLineCountTop.get(), e);
        }
        showModifiedLine(e, n, i) {
          const r = e + 1 - (this.modifiedLineNumber + this._visibleLineCountTop.get()),
            s = this.modifiedLineNumber - this._visibleLineCountBottom.get() + this.lineCount - e;
          n === 0 && r < s || n === 1 ? this._visibleLineCountTop.set(this._visibleLineCountTop.get() + r, i) : this._visibleLineCountBottom.set(this._visibleLineCountBottom.get() + s, i);
        }
        showOriginalLine(e, n, i) {
          const r = e - this.originalLineNumber,
            s = this.originalLineNumber + this.lineCount - e;
          n === 0 && r < s || n === 1 ? this._visibleLineCountTop.set(Math.min(this._visibleLineCountTop.get() + s - r, this.getMaxVisibleLineCountTop()), i) : this._visibleLineCountBottom.set(Math.min(this._visibleLineCountBottom.get() + r - s, this.getMaxVisibleLineCountBottom()), i);
        }
        collapseAll(e) {
          this._visibleLineCountTop.set(0, e), this._visibleLineCountBottom.set(0, e);
        }
        setState(e, n, i) {
          e = Math.max(Math.min(e, this.lineCount), 0), n = Math.max(Math.min(n, this.lineCount - e), 0), this._visibleLineCountTop.set(e, i), this._visibleLineCountBottom.set(n, i);
        }
      };
    }
  }),
  Huh,
  Zg1 = L({
    "inlineDiffDeletedCodeMargin.js"() {
      "use strict";

      E(), qn(), gu(), vs(), Ve(), Ri(), na(), Lt(), Huh = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this._getViewZoneId = t, this._marginDomNode = e, this._modifiedEditor = n, this._diff = i, this._editor = r, this._viewLineCounts = s, this._originalTextModel = o, this._contextMenuService = a, this._clipboardService = l, this._visibility = !1, this._marginDomNode.style.zIndex = "10", this._diffActions = document.createElement("div"), this._editor.getModifiedEditor()?.getIsMultiDiffEditor?.() || (this._diffActions.className = ni.asClassName(yt.lightBulb) + " lightbulb-glyph"), this._diffActions.style.position = "absolute";
          const c = this._modifiedEditor.getOption(68);
          this._diffActions.style.right = "0px", this._diffActions.style.visibility = "hidden", this._diffActions.style.height = `${c}px`, this._diffActions.style.lineHeight = `${c}px`, this._marginDomNode.appendChild(this._diffActions);
          let u = 0;
          const d = n.getOption(132) && !pY,
            h = (p, f) => {
              this._contextMenuService.showContextMenu({
                domForShadowRoot: d ? n.getDomNode() ?? void 0 : void 0,
                getAnchor: () => ({
                  x: p,
                  y: f
                }),
                getActions: () => {
                  const g = [],
                    _ = i.modified.isEmpty;
                  return g.push(new rl("diff.clipboard.copyDeletedContent", _ ? i.original.length > 1 ? D(231, null) : D(232, null) : i.original.length > 1 ? D(233, null) : D(234, null), void 0, !0, async () => {
                    const y = this._originalTextModel.getValueInRange(i.original.toExclusiveRange());
                    await this._clipboardService.writeText(y);
                  })), i.original.length > 1 && g.push(new rl("diff.clipboard.copyDeletedLineContent", D(_ ? 235 : 236, null, i.original.startLineNumber + u), void 0, !0, async () => {
                    let y = this._originalTextModel.getLineContent(i.original.startLineNumber + u);
                    y === "" && (y = this._originalTextModel.getEndOfLineSequence() === 0 ? `
` : `\r
`), await this._clipboardService.writeText(y);
                  })), n.getOption(96) || g.push(new rl("diff.inline.revertChange", D(237, null), void 0, !0, async () => {
                    this._editor.revert(this._diff);
                  })), g;
                },
                autoSelectFirstItem: !0
              });
            };
          this._register(X0(this._diffActions, "mousedown", p => {
            if (!p.leftButton) return;
            const {
                top: f,
                height: g
              } = Ox(this._diffActions),
              _ = Math.floor(c / 3);
            p.preventDefault(), h(p.posx, f + g + _);
          })), this._register(n.onMouseMove(p => {
            (p.target.type === 8 || p.target.type === 5) && p.target.detail.viewZoneId === this._getViewZoneId() ? (u = this._updateLightBulbPosition(this._marginDomNode, p.event.browserEvent.y, c), this.visibility = !0) : this.visibility = !1;
          })), this._register(n.onMouseDown(p => {
            p.event.rightButton && (p.target.type === 8 || p.target.type === 5) && p.target.detail.viewZoneId === this._getViewZoneId() && (p.event.preventDefault(), u = this._updateLightBulbPosition(this._marginDomNode, p.event.browserEvent.y, c), h(p.event.posx, p.event.posy + c));
          }));
        }
        get visibility() {
          return this._visibility;
        }
        set visibility(t) {
          this._visibility !== t && (this._visibility = t, this._diffActions.style.visibility = t ? "visible" : "hidden");
        }
        _updateLightBulbPosition(t, e, n) {
          const {
              top: i
            } = Ox(t),
            r = e - i,
            s = Math.floor(r / n),
            o = s * n;
          if (this._diffActions.style.top = `${o}px`, this._viewLineCounts) {
            let a = 0;
            for (let l = 0; l < this._viewLineCounts.length; l++) if (a += this._viewLineCounts[l], s < a) return l;
          }
          return s;
        }
      };
    }
  });
function I2r(t, e, n, i, r = !1) {
  oB(i, e.fontInfo);
  const s = n.length > 0,
    o = new nHe(1e4);
  let a = 0,
    l = 0;
  const c = [];
  for (let p = 0; p < t.lineTokens.length; p++) {
    const f = p + 1,
      g = t.lineTokens[p],
      _ = t.lineBreakData[p],
      b = kZ.filter(n, f, 1, Number.MAX_SAFE_INTEGER);
    if (_) {
      let y = 0;
      for (const S of _.breakOffsets) {
        const k = g.sliceAndInflate(y, S, 0);
        a = Math.max(a, Wuh(l, k, kZ.extractWrapped(b, y, S), s, t.mightContainNonBasicASCII, t.mightContainRTL, e, o, r)), l++, y = S;
      }
      c.push(_.breakOffsets.length);
    } else c.push(1), a = Math.max(a, Wuh(l, g, b, s, t.mightContainNonBasicASCII, t.mightContainRTL, e, o, r)), l++;
  }
  a += e.scrollBeyondLastColumn;
  const u = o.build(),
    d = aea ? aea.createHTML(u) : u;
  i.innerHTML = d;
  const h = a * e.typicalHalfwidthCharacterWidth;
  return {
    heightInLines: l,
    minWidthInPx: h,
    viewLineCounts: c
  };
}
function Wuh(t, e, n, i, r, s, o, a, l) {
  a.appendString('<div class="view-line'), !l && !i && a.appendString(" char-delete"), a.appendString('" style="top:'), a.appendString(String(t * o.lineHeight)), o.setWidth ? a.appendString('px;width:1000000px;">') : a.appendString('px;">');
  const c = e.getLineContent(),
    u = U_n.isBasicASCII(c, r),
    d = U_n.containsRTL(c, u, s),
    h = r8t(new I1t(o.fontInfo.isMonospace && !o.disableMonospaceOptimizations, o.fontInfo.canUseHalfwidthRightwardsArrow, c, !1, u, d, 0, e, n, o.tabSize, 0, o.fontInfo.spaceWidth, o.fontInfo.middotWidth, o.fontInfo.wsmiddotWidth, o.stopRenderingLineAfter, o.renderWhitespace, o.renderControlCharacters, o.fontLigatures !== _nt.OFF, null), a);
  return a.appendString("</div>"), h.characterMapping.getHorizontalOffset(h.characterMapping.length);
}
var aea,
  Rci,
  Pci,
  x2r = L({
    "renderLines.js"() {
      "use strict";

      E(), Nnt(), dhe(), u2(), iHe(), E1t(), s8t(), rRe(), aea = Dnt("diffEditorWidget", {
        createHTML: t => t
      }), Rci = class {
        constructor(t, e = t.map(r => null), n = !0, i = !0) {
          this.lineTokens = t, this.lineBreakData = e, this.mightContainNonBasicASCII = n, this.mightContainRTL = i;
        }
      }, Pci = class iso {
        constructor(e, n, i, r, s, o, a, l, c, u, d, h = !0) {
          this.tabSize = e, this.fontInfo = n, this.disableMonospaceOptimizations = i, this.typicalHalfwidthCharacterWidth = r, this.scrollBeyondLastColumn = s, this.lineHeight = o, this.lineDecorationsWidth = a, this.stopRenderingLineAfter = l, this.renderWhitespace = c, this.renderControlCharacters = u, this.fontLigatures = d, this.setWidth = h;
        }
        static fromEditor(e) {
          const n = e.getOptions(),
            i = n.get(52),
            r = n.get(151);
          return new iso(e.getModel()?.getOptions().tabSize || 0, i, n.get(33), i.typicalHalfwidthCharacterWidth, n.get(109), n.get(68), r.decorationsWidth, n.get(122), n.get(104), n.get(99), n.get(53));
        }
        withSetWidth(e) {
          return new iso(this.tabSize, this.fontInfo, this.disableMonospaceOptimizations, this.typicalHalfwidthCharacterWidth, this.scrollBeyondLastColumn, this.lineHeight, this.lineDecorationsWidth, this.stopRenderingLineAfter, this.renderWhitespace, this.renderControlCharacters, this.fontLigatures, e);
        }
        withScrollBeyondLastColumn(e) {
          return new iso(this.tabSize, this.fontInfo, this.disableMonospaceOptimizations, this.typicalHalfwidthCharacterWidth, e, this.lineHeight, this.lineDecorationsWidth, this.stopRenderingLineAfter, this.renderWhitespace, this.renderControlCharacters, this.fontLigatures, this.setWidth);
        }
      };
    }
  }),
  Wf,
  M_ = L({
    "clipboardService.js"() {
      "use strict";

      E(), kt(), Wf = Qn("clipboardService");
    }
  }),
  XN,
  Og,
  wg = L({
    "contextView.js"() {
      "use strict";

      E(), kt(), XN = Qn("contextViewService"), Og = Qn("contextMenuService");
    }
  });
function Guh(t, e, n, i, r, s) {
  const o = new sAe(quh(t, i)),
    a = new sAe(quh(e, r)),
    l = t.getOption(68),
    c = e.getOption(68),
    u = [];
  let d = 0,
    h = 0;
  function p(g, _) {
    for (;;) {
      let b = o.peek(),
        y = a.peek();
      if (b && b.lineNumber >= g && (b = void 0), y && y.lineNumber >= _ && (y = void 0), !b && !y) break;
      const S = b ? b.lineNumber - d : Number.MAX_VALUE,
        k = y ? y.lineNumber - h : Number.MAX_VALUE;
      S < k ? (o.dequeue(), y = {
        lineNumber: b.lineNumber - d + h,
        heightInPx: 0
      }) : S > k ? (a.dequeue(), b = {
        lineNumber: y.lineNumber - h + d,
        heightInPx: 0
      }) : (o.dequeue(), a.dequeue()), u.push({
        originalRange: md.ofLength(b.lineNumber, 1),
        modifiedRange: md.ofLength(y.lineNumber, 1),
        originalHeightInPx: l + b.heightInPx,
        modifiedHeightInPx: c + y.heightInPx,
        diff: void 0
      });
    }
  }
  for (const g of n) {
    let _ = function (w, T, I = !1) {
      if (w < k || T < S) return;
      if (y) y = !1;else if (!I && (w === k || T === S)) return;
      const A = new md(k, w),
        P = new md(S, T);
      if (A.isEmpty && P.isEmpty) return;
      const M = o.takeWhile(O => O.lineNumber < w)?.reduce((O, U) => O + U.heightInPx, 0) ?? 0,
        N = a.takeWhile(O => O.lineNumber < T)?.reduce((O, U) => O + U.heightInPx, 0) ?? 0;
      u.push({
        originalRange: A,
        modifiedRange: P,
        originalHeightInPx: A.length * l + M,
        modifiedHeightInPx: P.length * c + N,
        diff: g.lineRangeMapping
      }), k = w, S = T;
    };
    var f = _;
    const b = g.lineRangeMapping;
    p(b.original.startLineNumber, b.modified.startLineNumber);
    let y = !0,
      S = b.modified.startLineNumber,
      k = b.original.startLineNumber;
    if (s) for (const w of b.innerChanges || []) {
      w.originalRange.startColumn > 1 && w.modifiedRange.startColumn > 1 && _(w.originalRange.startLineNumber, w.modifiedRange.startLineNumber);
      const T = t.getModel(),
        I = w.originalRange.endLineNumber <= T.getLineCount() ? T.getLineMaxColumn(w.originalRange.endLineNumber) : Number.MAX_SAFE_INTEGER;
      w.originalRange.endColumn < I && _(w.originalRange.endLineNumber, w.modifiedRange.endLineNumber);
    }
    _(b.original.endLineNumberExclusive, b.modified.endLineNumberExclusive, !0), d = b.original.endLineNumberExclusive, h = b.modified.endLineNumberExclusive;
  }
  return p(Number.MAX_VALUE, Number.MAX_VALUE), u;
}
function quh(t, e) {
  const n = [],
    i = [],
    r = t.getOption(152).wrappingColumn !== -1,
    s = t._getViewModel().coordinatesConverter,
    o = t.getOption(68);
  if (r) for (let l = 1; l <= t.getModel().getLineCount(); l++) {
    const c = s.getModelLineViewLineCount(l);
    c > 1 && i.push({
      lineNumber: l,
      heightInPx: o * (c - 1)
    });
  }
  for (const l of t.getWhitespaces()) {
    if (e.has(l.id)) continue;
    const c = l.afterLineNumber === 0 ? 0 : s.convertViewPositionToModelPosition(new rr(l.afterLineNumber, 1)).lineNumber;
    n.push({
      lineNumber: c,
      heightInPx: l.height
    });
  }
  return yg1(n, i, l => l.lineNumber, (l, c) => ({
    lineNumber: l.lineNumber,
    heightInPx: l.heightInPx + c.heightInPx
  }));
}
function lea(t) {
  return t.innerChanges ? t.innerChanges.every(e => A2r(e.modifiedRange) && A2r(e.originalRange) || e.originalRange.equalsRange(new zt(1, 1, 1, 1))) : !1;
}
function A2r(t) {
  return t.startLineNumber === t.endLineNumber;
}