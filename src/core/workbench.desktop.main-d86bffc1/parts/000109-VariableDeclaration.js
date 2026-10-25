var CYc,
  TYc = W({
    "viewModelDecorations.js"() {
      "use strict";

      I(), ya(), rr(), wue(), d1(), CYc = class {
        constructor(e, t, n, i, r) {
          this.editorId = e, this.model = t, this.configuration = n, this._linesCollection = i, this._coordinatesConverter = r, this._decorationsCache = Object.create(null), this._cachedModelDecorationsResolver = null, this._cachedModelDecorationsResolverViewRange = null;
        }
        _clearCachedModelDecorationsResolver() {
          this._cachedModelDecorationsResolver = null, this._cachedModelDecorationsResolverViewRange = null;
        }
        dispose() {
          this._decorationsCache = Object.create(null), this._clearCachedModelDecorationsResolver();
        }
        reset() {
          this._decorationsCache = Object.create(null), this._clearCachedModelDecorationsResolver();
        }
        onModelDecorationsChanged() {
          this._decorationsCache = Object.create(null), this._clearCachedModelDecorationsResolver();
        }
        onLineMappingChanged() {
          this._decorationsCache = Object.create(null), this._clearCachedModelDecorationsResolver();
        }
        _getOrCreateViewModelDecoration(e) {
          const t = e.id;
          let n = this._decorationsCache[t];
          if (!n) {
            const i = e.range,
              r = e.options;
            let s;
            if (r.isWholeLine) {
              const o = this._coordinatesConverter.convertModelPositionToViewPosition(new Yn(i.startLineNumber, 1), 0, !1, !0),
                a = this._coordinatesConverter.convertModelPositionToViewPosition(new Yn(i.endLineNumber, this.model.getLineMaxColumn(i.endLineNumber)), 1);
              s = new _t(o.lineNumber, o.column, a.lineNumber, a.column);
            } else s = this._coordinatesConverter.convertModelRangeToViewRange(i, 1);
            n = new Pcs(s, r), this._decorationsCache[t] = n;
          }
          return n;
        }
        getMinimapDecorationsInRange(e) {
          return this._getDecorationsInRange(e, !0, !1).decorations;
        }
        getDecorationsViewportData(e) {
          let t = this._cachedModelDecorationsResolver !== null;
          return t = t && e.equalsRange(this._cachedModelDecorationsResolverViewRange), t || (this._cachedModelDecorationsResolver = this._getDecorationsInRange(e, !1, !1), this._cachedModelDecorationsResolverViewRange = e), this._cachedModelDecorationsResolver;
        }
        getInlineDecorationsOnLine(e, t = !1, n = !1) {
          const i = new _t(e, this._linesCollection.getViewLineMinColumn(e), e, this._linesCollection.getViewLineMaxColumn(e));
          return this._getDecorationsInRange(i, t, n).inlineDecorations[0];
        }
        _getDecorationsInRange(e, t, n) {
          const i = this._linesCollection.getDecorationsInRange(e, this.editorId, vwi(this.configuration.options), t, n),
            r = e.startLineNumber,
            s = e.endLineNumber,
            o = [];
          let a = 0;
          const c = [];
          for (let l = r; l <= s; l++) c[l - r] = [];
          for (let l = 0, u = i.length; l < u; l++) {
            const h = i[l],
              p = h.options;
            if (!Ocs(this.model, h)) continue;
            const g = this._getOrCreateViewModelDecoration(h),
              f = g.range;
            if (o[a++] = g, p.inlineClassName) {
              const v = new JCe(f, p.inlineClassName, p.inlineClassNameAffectsLetterSpacing ? 3 : 0),
                b = Math.max(r, f.startLineNumber),
                y = Math.min(s, f.endLineNumber);
              for (let w = b; w <= y; w++) c[w - r].push(v);
            }
            if (p.beforeContentClassName && r <= f.startLineNumber && f.startLineNumber <= s) {
              const v = new JCe(new _t(f.startLineNumber, f.startColumn, f.startLineNumber, f.startColumn), p.beforeContentClassName, 1);
              c[f.startLineNumber - r].push(v);
            }
            if (p.afterContentClassName && r <= f.endLineNumber && f.endLineNumber <= s) {
              const v = new JCe(new _t(f.endLineNumber, f.endColumn, f.endLineNumber, f.endColumn), p.afterContentClassName, 2);
              c[f.endLineNumber - r].push(v);
            }
          }
          return {
            decorations: o,
            inlineDecorations: c
          };
        }
      };
    }
  });
function Ucs(e, t) {
  return e === null ? t ? $cs.INSTANCE : Hcs.INSTANCE : new IYc(e, t);
}
function EYc(e) {
  if (e >= xCi.length) for (let t = 1; t <= e; t++) xCi[t] = PGg(t);
  return xCi[e];
}
function PGg(e) {
  return new Array(e + 1).join(" ");
}
var IYc,
  ECi,
  $cs,
  ICi,
  Hcs,
  xCi,
  LGg = W({
    "modelLineProjection.js"() {
      "use strict";

      I(), u$(), ya(), yft(), wue(), IYc = class {
        constructor(e, t) {
          this._projectionData = e, this._isVisible = t;
        }
        isVisible() {
          return this._isVisible;
        }
        setVisible(e) {
          return this._isVisible = e, this;
        }
        getProjectionData() {
          return this._projectionData;
        }
        getViewLineCount() {
          return this._isVisible ? this._projectionData.getOutputLineCount() : 0;
        }
        getViewLineContent(e, t, n) {
          this._assertVisible();
          const i = n > 0 ? this._projectionData.breakOffsets[n - 1] : 0,
            r = this._projectionData.breakOffsets[n];
          let s;
          if (this._projectionData.injectionOffsets !== null) {
            const o = this._projectionData.injectionOffsets.map((c, l) => new e6e(0, 0, c + 1, this._projectionData.injectionOptions[l], this._projectionData.injectionOptions[l].order ?? 0));
            o.sort((c, l) => c.column === l.column ? c.order - l.order : c.column - l.column), s = e6e.applyInjectedText(e.getLineContent(t), o).substring(i, r);
          } else s = e.getValueInRange({
            startLineNumber: t,
            startColumn: i + 1,
            endLineNumber: t,
            endColumn: r + 1
          });
          return n > 0 && (s = EYc(this._projectionData.wrappedTextIndentLength) + s), s;
        }
        getViewLineLength(e, t, n) {
          return this._assertVisible(), this._projectionData.getLineLength(n);
        }
        getViewLineMinColumn(e, t, n) {
          return this._assertVisible(), this._projectionData.getMinOutputOffset(n) + 1;
        }
        getViewLineMaxColumn(e, t, n) {
          return this._assertVisible(), this._projectionData.getMaxOutputOffset(n) + 1;
        }
        getViewLineData(e, t, n) {
          const i = new Array();
          return this.getViewLinesData(e, t, n, 1, 0, [!0], i), i[0];
        }
        getViewLinesData(e, t, n, i, r, s, o) {
          this._assertVisible();
          const a = this._projectionData,
            c = a.injectionOffsets,
            l = a.injectionOptions;
          let u = null;
          if (c) {
            u = [];
            let p = 0,
              g = 0;
            for (let f = 0; f < a.getOutputLineCount(); f++) {
              const v = new Array();
              u[f] = v;
              const b = f > 0 ? a.breakOffsets[f - 1] : 0,
                y = a.breakOffsets[f];
              for (; g < c.length;) {
                const w = l[g].content.length,
                  E = c[g] + p,
                  x = E + w;
                if (E > y) break;
                if (b < x) {
                  const A = l[g];
                  if (A.inlineClassName) {
                    const M = f > 0 ? a.wrappedTextIndentLength : 0,
                      D = M + Math.max(E - b, 0),
                      L = M + Math.min(x - b, y - b);
                    D !== L && v.push(new vYc(D, L, A.inlineClassName, A.inlineClassNameAffectsLetterSpacing));
                  }
                }
                if (x <= y) p += w, g++;else break;
              }
            }
          }
          let h;
          if (c) {
            const p = c.map((f, v) => v).sort((f, v) => {
                const b = c[f],
                  y = c[v];
                if (b === y) {
                  const w = l[f].order ?? 0,
                    E = l[v].order ?? 0;
                  return w - E;
                }
                return b - y;
              }),
              g = [];
            for (const f of p) {
              const v = c[f],
                b = l[f].tokens;
              b ? b.forEach((y, w) => {
                g.push({
                  offset: v,
                  text: y.substring(l[f].content),
                  tokenMetadata: w.metadata
                });
              }) : g.push({
                offset: v,
                text: l[f].content,
                tokenMetadata: vA.defaultTokenMetadata
              });
            }
            h = e.tokenization.getLineTokens(t).withInserted(g);
          } else h = e.tokenization.getLineTokens(t);
          for (let p = n; p < n + i; p++) {
            const g = r + p - n;
            if (!s[g]) {
              o[g] = null;
              continue;
            }
            o[g] = this._getViewLineData(h, u ? u[p] : null, p);
          }
        }
        _getViewLineData(e, t, n) {
          this._assertVisible();
          const i = this._projectionData,
            r = n > 0 ? i.wrappedTextIndentLength : 0,
            s = n > 0 ? i.breakOffsets[n - 1] : 0,
            o = i.breakOffsets[n],
            a = e.sliceAndInflate(s, o, r);
          let c = a.getLineContent();
          n > 0 && (c = EYc(i.wrappedTextIndentLength) + c);
          const l = this._projectionData.getMinOutputOffset(n) + 1,
            u = c.length + 1,
            h = n + 1 < this.getViewLineCount(),
            p = n === 0 ? 0 : i.breakOffsetsVisibleColumn[n - 1];
          return new wCi(c, h, l, u, p, a, t);
        }
        getModelColumnOfViewPosition(e, t) {
          return this._assertVisible(), this._projectionData.translateToInputOffset(e, t - 1) + 1;
        }
        getViewPositionOfModelPosition(e, t, n = 2) {
          return this._assertVisible(), this._projectionData.translateToOutputPosition(t - 1, n).toPosition(e);
        }
        getViewLineNumberOfModelPosition(e, t) {
          this._assertVisible();
          const n = this._projectionData.translateToOutputPosition(t - 1);
          return e + n.outputLineIndex;
        }
        normalizePosition(e, t, n) {
          const i = t.lineNumber - e;
          return this._projectionData.normalizeOutputPosition(e, t.column - 1, n).toPosition(i);
        }
        getInjectedTextAt(e, t) {
          return this._projectionData.getInjectedText(e, t - 1);
        }
        _assertVisible() {
          if (!this._isVisible) throw new Error("Not supported");
        }
      }, ECi = class {
        constructor() {}
        isVisible() {
          return !0;
        }
        setVisible(t) {
          return t ? this : Hcs.INSTANCE;
        }
        getProjectionData() {
          return null;
        }
        getViewLineCount() {
          return 1;
        }
        getViewLineContent(t, n, i) {
          return t.getLineContent(n);
        }
        getViewLineLength(t, n, i) {
          return t.getLineLength(n);
        }
        getViewLineMinColumn(t, n, i) {
          return t.getLineMinColumn(n);
        }
        getViewLineMaxColumn(t, n, i) {
          return t.getLineMaxColumn(n);
        }
        getViewLineData(t, n, i) {
          const r = t.tokenization.getLineTokens(n),
            s = r.getLineContent();
          return new wCi(s, !1, 1, s.length + 1, 0, r.inflate(), null);
        }
        getViewLinesData(t, n, i, r, s, o, a) {
          if (!o[s]) {
            a[s] = null;
            return;
          }
          a[s] = this.getViewLineData(t, n, 0);
        }
        getModelColumnOfViewPosition(t, n) {
          return n;
        }
        getViewPositionOfModelPosition(t, n) {
          return new Yn(t, n);
        }
        getViewLineNumberOfModelPosition(t, n) {
          return t;
        }
        normalizePosition(t, n, i) {
          return n;
        }
        getInjectedTextAt(t, n) {
          return null;
        }
      }, ECi.INSTANCE = new ECi(), $cs = ECi, ICi = class {
        constructor() {}
        isVisible() {
          return !1;
        }
        setVisible(t) {
          return t ? $cs.INSTANCE : this;
        }
        getProjectionData() {
          return null;
        }
        getViewLineCount() {
          return 0;
        }
        getViewLineContent(t, n, i) {
          throw new Error("Not supported");
        }
        getViewLineLength(t, n, i) {
          throw new Error("Not supported");
        }
        getViewLineMinColumn(t, n, i) {
          throw new Error("Not supported");
        }
        getViewLineMaxColumn(t, n, i) {
          throw new Error("Not supported");
        }
        getViewLineData(t, n, i) {
          throw new Error("Not supported");
        }
        getViewLinesData(t, n, i, r, s, o, a) {
          throw new Error("Not supported");
        }
        getModelColumnOfViewPosition(t, n) {
          throw new Error("Not supported");
        }
        getViewPositionOfModelPosition(t, n) {
          throw new Error("Not supported");
        }
        getViewLineNumberOfModelPosition(t, n) {
          throw new Error("Not supported");
        }
        normalizePosition(t, n, i) {
          throw new Error("Not supported");
        }
        getInjectedTextAt(t, n) {
          throw new Error("Not supported");
        }
      }, ICi.INSTANCE = new ICi(), Hcs = ICi, xCi = [""];
    }
  }),
  QBt,
  Wcs,
  Gcs,
  Aft = W({
    "prefixSumComputer.js"() {
      "use strict";

      I(), br(), aN(), QBt = class {
        constructor(e) {
          this.values = e, this.prefixSum = new Uint32Array(e.length), this.prefixSumValidIndex = new Int32Array(1), this.prefixSumValidIndex[0] = -1;
        }
        getCount() {
          return this.values.length;
        }
        insertValues(e, t) {
          e = D3t(e);
          const n = this.values,
            i = this.prefixSum,
            r = t.length;
          return r === 0 ? !1 : (this.values = new Uint32Array(n.length + r), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e), e + r), this.values.set(t, e), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(i.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
        }
        setValue(e, t) {
          return e = D3t(e), t = D3t(t), this.values[e] === t ? !1 : (this.values[e] = t, e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), !0);
        }
        removeValues(e, t) {
          e = D3t(e), t = D3t(t);
          const n = this.values,
            i = this.prefixSum;
          if (e >= n.length) return !1;
          const r = n.length - e;
          return t >= r && (t = r), t === 0 ? !1 : (this.values = new Uint32Array(n.length - t), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e + t), e), this.prefixSum = new Uint32Array(this.values.length), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(i.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
        }
        getTotalSum() {
          return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
        }
        getPrefixSum(e) {
          return e < 0 ? 0 : (e = D3t(e), this._getPrefixSum(e));
        }
        _getPrefixSum(e) {
          if (e <= this.prefixSumValidIndex[0]) return this.prefixSum[e];
          let t = this.prefixSumValidIndex[0] + 1;
          t === 0 && (this.prefixSum[0] = this.values[0], t++), e >= this.values.length && (e = this.values.length - 1);
          for (let n = t; n <= e; n++) this.prefixSum[n] = this.prefixSum[n - 1] + this.values[n];
          return this.prefixSumValidIndex[0] = Math.max(this.prefixSumValidIndex[0], e), this.prefixSum[e];
        }
        getIndexOf(e) {
          e = Math.floor(e), this.getTotalSum();
          let t = 0,
            n = this.values.length - 1,
            i = 0,
            r = 0,
            s = 0;
          for (; t <= n;) if (i = t + (n - t) / 2 | 0, r = this.prefixSum[i], s = r - this.values[i], e < s) n = i - 1;else if (e >= r) t = i + 1;else break;
          return new Gcs(i, e - s);
        }
      }, Wcs = class {
        constructor(e) {
          this._values = e, this._isValid = !1, this._validEndIndex = -1, this._prefixSum = [], this._indexBySum = [];
        }
        getTotalSum() {
          return this._ensureValid(), this._indexBySum.length;
        }
        getPrefixSum(e) {
          return this._ensureValid(), e === 0 ? 0 : this._prefixSum[e - 1];
        }
        getIndexOf(e) {
          this._ensureValid();
          const t = this._indexBySum[e],
            n = t > 0 ? this._prefixSum[t - 1] : 0;
          return new Gcs(t, e - n);
        }
        removeValues(e, t) {
          this._values.splice(e, t), this._invalidate(e);
        }
        insertValues(e, t) {
          this._values = Ovn(this._values, e, t), this._invalidate(e);
        }
        _invalidate(e) {
          this._isValid = !1, this._validEndIndex = Math.min(this._validEndIndex, e - 1);
        }
        _ensureValid() {
          if (!this._isValid) {
            for (let e = this._validEndIndex + 1, t = this._values.length; e < t; e++) {
              const n = this._values[e],
                i = e > 0 ? this._prefixSum[e - 1] : 0;
              this._prefixSum[e] = i + n;
              for (let r = 0; r < n; r++) this._indexBySum[i + r] = e;
            }
            this._prefixSum.length = this._values.length, this._indexBySum.length = this._prefixSum[this._prefixSum.length - 1], this._isValid = !0, this._validEndIndex = this._values.length - 1;
          }
        }
        setValue(e, t) {
          this._values[e] !== t && (this._values[e] = t, this._invalidate(e));
        }
      }, Gcs = class {
        constructor(e, t) {
          this.index = e, this.remainder = t, this._prefixSumIndexOfResultBrand = void 0, this.index = e, this.remainder = t;
        }
      };
    }
  });
function NGg(e) {
  if (e.length === 0) return [];
  const t = e.slice();
  t.sort(_t.compareRangesUsingStarts);
  const n = [];
  let i = t[0].startLineNumber,
    r = t[0].endLineNumber;
  for (let s = 1, o = t.length; s < o; s++) {
    const a = t[s];
    a.startLineNumber > r + 1 ? (n.push(new _t(i, 1, r, 1)), i = a.startLineNumber, r = a.endLineNumber) : a.endLineNumber > r && (r = a.endLineNumber);
  }
  return n.push(new _t(i, 1, r, 1)), n;
}