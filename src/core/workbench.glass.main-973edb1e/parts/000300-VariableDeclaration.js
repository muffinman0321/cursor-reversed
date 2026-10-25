var wrh,
  Crh = L({
    "viewModelDecorations.js"() {
      "use strict";

      E(), qc(), Js(), rRe(), u2(), wrh = class {
        constructor(t, e, n, i, r) {
          this.editorId = t, this.model = e, this.configuration = n, this._linesCollection = i, this._coordinatesConverter = r, this._decorationsCache = Object.create(null), this._cachedModelDecorationsResolver = null, this._cachedModelDecorationsResolverViewRange = null;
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
        _getOrCreateViewModelDecoration(t) {
          const e = t.id;
          let n = this._decorationsCache[e];
          if (!n) {
            const i = t.range,
              r = t.options;
            let s;
            if (r.isWholeLine) {
              const o = this._coordinatesConverter.convertModelPositionToViewPosition(new rr(i.startLineNumber, 1), 0, !1, !0),
                a = this._coordinatesConverter.convertModelPositionToViewPosition(new rr(i.endLineNumber, this.model.getLineMaxColumn(i.endLineNumber)), 1);
              s = new zt(o.lineNumber, o.column, a.lineNumber, a.column);
            } else s = this._coordinatesConverter.convertModelRangeToViewRange(i, 1);
            n = new tQo(s, r), this._decorationsCache[e] = n;
          }
          return n;
        }
        getMinimapDecorationsInRange(t) {
          return this._getDecorationsInRange(t, !0, !1).decorations;
        }
        getDecorationsViewportData(t) {
          let e = this._cachedModelDecorationsResolver !== null;
          return e = e && t.equalsRange(this._cachedModelDecorationsResolverViewRange), e || (this._cachedModelDecorationsResolver = this._getDecorationsInRange(t, !1, !1), this._cachedModelDecorationsResolverViewRange = t), this._cachedModelDecorationsResolver;
        }
        getInlineDecorationsOnLine(t, e = !1, n = !1) {
          const i = new zt(t, this._linesCollection.getViewLineMinColumn(t), t, this._linesCollection.getViewLineMaxColumn(t));
          return this._getDecorationsInRange(i, e, n).inlineDecorations[0];
        }
        _getDecorationsInRange(t, e, n) {
          const i = this._linesCollection.getDecorationsInRange(t, this.editorId, zxr(this.configuration.options), e, n),
            r = t.startLineNumber,
            s = t.endLineNumber,
            o = [];
          let a = 0;
          const l = [];
          for (let c = r; c <= s; c++) l[c - r] = [];
          for (let c = 0, u = i.length; c < u; c++) {
            const d = i[c],
              h = d.options;
            if (!rQo(this.model, d)) continue;
            const p = this._getOrCreateViewModelDecoration(d),
              f = p.range;
            if (o[a++] = p, h.inlineClassName) {
              const g = new vHe(f, h.inlineClassName, h.inlineClassNameAffectsLetterSpacing ? 3 : 0),
                _ = Math.max(r, f.startLineNumber),
                b = Math.min(s, f.endLineNumber);
              for (let y = _; y <= b; y++) l[y - r].push(g);
            }
            if (h.beforeContentClassName && r <= f.startLineNumber && f.startLineNumber <= s) {
              const g = new vHe(new zt(f.startLineNumber, f.startColumn, f.startLineNumber, f.startColumn), h.beforeContentClassName, 1);
              l[f.startLineNumber - r].push(g);
            }
            if (h.afterContentClassName && r <= f.endLineNumber && f.endLineNumber <= s) {
              const g = new vHe(new zt(f.endLineNumber, f.endColumn, f.endLineNumber, f.endColumn), h.afterContentClassName, 2);
              l[f.endLineNumber - r].push(g);
            }
          }
          return {
            decorations: o,
            inlineDecorations: l
          };
        }
      };
    }
  });
function aQo(t, e) {
  return t === null ? e ? lQo.INSTANCE : cQo.INSTANCE : new Erh(t, e);
}
function Trh(t) {
  if (t >= HAr.length) for (let e = 1; e <= t; e++) HAr[e] = Uh1(e);
  return HAr[t];
}
function Uh1(t) {
  return new Array(t + 1).join(" ");
}
var Erh,
  jAr,
  lQo,
  $Ar,
  cQo,
  HAr,
  jh1 = L({
    "modelLineProjection.js"() {
      "use strict";

      E(), AY(), qc(), Q7t(), rRe(), Erh = class {
        constructor(t, e) {
          this._projectionData = t, this._isVisible = e;
        }
        isVisible() {
          return this._isVisible;
        }
        setVisible(t) {
          return this._isVisible = t, this;
        }
        getProjectionData() {
          return this._projectionData;
        }
        getViewLineCount() {
          return this._isVisible ? this._projectionData.getOutputLineCount() : 0;
        }
        getViewLineContent(t, e, n) {
          this._assertVisible();
          const i = n > 0 ? this._projectionData.breakOffsets[n - 1] : 0,
            r = this._projectionData.breakOffsets[n];
          let s;
          if (this._projectionData.injectionOffsets !== null) {
            const o = this._projectionData.injectionOffsets.map((l, c) => new Ant(0, 0, l + 1, this._projectionData.injectionOptions[c], this._projectionData.injectionOptions[c].order ?? 0));
            o.sort((l, c) => l.column === c.column ? l.order - c.order : l.column - c.column), s = Ant.applyInjectedText(t.getLineContent(e), o).substring(i, r);
          } else s = t.getValueInRange({
            startLineNumber: e,
            startColumn: i + 1,
            endLineNumber: e,
            endColumn: r + 1
          });
          return n > 0 && (s = Trh(this._projectionData.wrappedTextIndentLength) + s), s;
        }
        getViewLineLength(t, e, n) {
          return this._assertVisible(), this._projectionData.getLineLength(n);
        }
        getViewLineMinColumn(t, e, n) {
          return this._assertVisible(), this._projectionData.getMinOutputOffset(n) + 1;
        }
        getViewLineMaxColumn(t, e, n) {
          return this._assertVisible(), this._projectionData.getMaxOutputOffset(n) + 1;
        }
        getViewLineData(t, e, n) {
          const i = new Array();
          return this.getViewLinesData(t, e, n, 1, 0, [!0], i), i[0];
        }
        getViewLinesData(t, e, n, i, r, s, o) {
          this._assertVisible();
          const a = this._projectionData,
            l = a.injectionOffsets,
            c = a.injectionOptions;
          let u = null;
          if (l) {
            u = [];
            let h = 0,
              p = 0;
            for (let f = 0; f < a.getOutputLineCount(); f++) {
              const g = new Array();
              u[f] = g;
              const _ = f > 0 ? a.breakOffsets[f - 1] : 0,
                b = a.breakOffsets[f];
              for (; p < l.length;) {
                const y = c[p].content.length,
                  S = l[p] + h,
                  k = S + y;
                if (S > b) break;
                if (_ < k) {
                  const w = c[p];
                  if (w.inlineClassName) {
                    const T = f > 0 ? a.wrappedTextIndentLength : 0,
                      I = T + Math.max(S - _, 0),
                      A = T + Math.min(k - _, b - _);
                    I !== A && g.push(new grh(I, A, w.inlineClassName, w.inlineClassNameAffectsLetterSpacing));
                  }
                }
                if (k <= b) h += y, p++;else break;
              }
            }
          }
          let d;
          if (l) {
            const h = l.map((f, g) => g).sort((f, g) => {
                const _ = l[f],
                  b = l[g];
                if (_ === b) {
                  const y = c[f].order ?? 0,
                    S = c[g].order ?? 0;
                  return y - S;
                }
                return _ - b;
              }),
              p = [];
            for (const f of h) {
              const g = l[f],
                _ = c[f].tokens;
              _ ? _.forEach((b, y) => {
                p.push({
                  offset: g,
                  text: b.substring(c[f].content),
                  tokenMetadata: y.metadata
                });
              }) : p.push({
                offset: g,
                text: c[f].content,
                tokenMetadata: _D.defaultTokenMetadata
              });
            }
            d = t.tokenization.getLineTokens(e).withInserted(p);
          } else d = t.tokenization.getLineTokens(e);
          for (let h = n; h < n + i; h++) {
            const p = r + h - n;
            if (!s[p]) {
              o[p] = null;
              continue;
            }
            o[p] = this._getViewLineData(d, u ? u[h] : null, h);
          }
        }
        _getViewLineData(t, e, n) {
          this._assertVisible();
          const i = this._projectionData,
            r = n > 0 ? i.wrappedTextIndentLength : 0,
            s = n > 0 ? i.breakOffsets[n - 1] : 0,
            o = i.breakOffsets[n],
            a = t.sliceAndInflate(s, o, r);
          let l = a.getLineContent();
          n > 0 && (l = Trh(i.wrappedTextIndentLength) + l);
          const c = this._projectionData.getMinOutputOffset(n) + 1,
            u = l.length + 1,
            d = n + 1 < this.getViewLineCount(),
            h = n === 0 ? 0 : i.breakOffsetsVisibleColumn[n - 1];
          return new FAr(l, d, c, u, h, a, e);
        }
        getModelColumnOfViewPosition(t, e) {
          return this._assertVisible(), this._projectionData.translateToInputOffset(t, e - 1) + 1;
        }
        getViewPositionOfModelPosition(t, e, n = 2) {
          return this._assertVisible(), this._projectionData.translateToOutputPosition(e - 1, n).toPosition(t);
        }
        getViewLineNumberOfModelPosition(t, e) {
          this._assertVisible();
          const n = this._projectionData.translateToOutputPosition(e - 1);
          return t + n.outputLineIndex;
        }
        normalizePosition(t, e, n) {
          const i = e.lineNumber - t;
          return this._projectionData.normalizeOutputPosition(t, e.column - 1, n).toPosition(i);
        }
        getInjectedTextAt(t, e) {
          return this._projectionData.getInjectedText(t, e - 1);
        }
        _assertVisible() {
          if (!this._isVisible) throw new Error("Not supported");
        }
      }, jAr = class {
        constructor() {}
        isVisible() {
          return !0;
        }
        setVisible(e) {
          return e ? this : cQo.INSTANCE;
        }
        getProjectionData() {
          return null;
        }
        getViewLineCount() {
          return 1;
        }
        getViewLineContent(e, n, i) {
          return e.getLineContent(n);
        }
        getViewLineLength(e, n, i) {
          return e.getLineLength(n);
        }
        getViewLineMinColumn(e, n, i) {
          return e.getLineMinColumn(n);
        }
        getViewLineMaxColumn(e, n, i) {
          return e.getLineMaxColumn(n);
        }
        getViewLineData(e, n, i) {
          const r = e.tokenization.getLineTokens(n),
            s = r.getLineContent();
          return new FAr(s, !1, 1, s.length + 1, 0, r.inflate(), null);
        }
        getViewLinesData(e, n, i, r, s, o, a) {
          if (!o[s]) {
            a[s] = null;
            return;
          }
          a[s] = this.getViewLineData(e, n, 0);
        }
        getModelColumnOfViewPosition(e, n) {
          return n;
        }
        getViewPositionOfModelPosition(e, n) {
          return new rr(e, n);
        }
        getViewLineNumberOfModelPosition(e, n) {
          return e;
        }
        normalizePosition(e, n, i) {
          return n;
        }
        getInjectedTextAt(e, n) {
          return null;
        }
      }, jAr.INSTANCE = new jAr(), lQo = jAr, $Ar = class {
        constructor() {}
        isVisible() {
          return !1;
        }
        setVisible(e) {
          return e ? lQo.INSTANCE : this;
        }
        getProjectionData() {
          return null;
        }
        getViewLineCount() {
          return 0;
        }
        getViewLineContent(e, n, i) {
          throw new Error("Not supported");
        }
        getViewLineLength(e, n, i) {
          throw new Error("Not supported");
        }
        getViewLineMinColumn(e, n, i) {
          throw new Error("Not supported");
        }
        getViewLineMaxColumn(e, n, i) {
          throw new Error("Not supported");
        }
        getViewLineData(e, n, i) {
          throw new Error("Not supported");
        }
        getViewLinesData(e, n, i, r, s, o, a) {
          throw new Error("Not supported");
        }
        getModelColumnOfViewPosition(e, n) {
          throw new Error("Not supported");
        }
        getViewPositionOfModelPosition(e, n) {
          throw new Error("Not supported");
        }
        getViewLineNumberOfModelPosition(e, n) {
          throw new Error("Not supported");
        }
        normalizePosition(e, n, i) {
          throw new Error("Not supported");
        }
        getInjectedTextAt(e, n) {
          throw new Error("Not supported");
        }
      }, $Ar.INSTANCE = new $Ar(), cQo = $Ar, HAr = [""];
    }
  }),
  uQo,
  Irh,
  dQo,
  hQo = L({
    "prefixSumComputer.js"() {
      "use strict";

      E(), ho(), Sz(), uQo = class {
        constructor(t) {
          this.values = t, this.prefixSum = new Uint32Array(t.length), this.prefixSumValidIndex = new Int32Array(1), this.prefixSumValidIndex[0] = -1;
        }
        getCount() {
          return this.values.length;
        }
        insertValues(t, e) {
          t = qvn(t);
          const n = this.values,
            i = this.prefixSum,
            r = e.length;
          return r === 0 ? !1 : (this.values = new Uint32Array(n.length + r), this.values.set(n.subarray(0, t), 0), this.values.set(n.subarray(t), t + r), this.values.set(e, t), t - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = t - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(i.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
        }
        setValue(t, e) {
          return t = qvn(t), e = qvn(e), this.values[t] === e ? !1 : (this.values[t] = e, t - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = t - 1), !0);
        }
        removeValues(t, e) {
          t = qvn(t), e = qvn(e);
          const n = this.values,
            i = this.prefixSum;
          if (t >= n.length) return !1;
          const r = n.length - t;
          return e >= r && (e = r), e === 0 ? !1 : (this.values = new Uint32Array(n.length - e), this.values.set(n.subarray(0, t), 0), this.values.set(n.subarray(t + e), t), this.prefixSum = new Uint32Array(this.values.length), t - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = t - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(i.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
        }
        getTotalSum() {
          return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
        }
        getPrefixSum(t) {
          return t < 0 ? 0 : (t = qvn(t), this._getPrefixSum(t));
        }
        _getPrefixSum(t) {
          if (t <= this.prefixSumValidIndex[0]) return this.prefixSum[t];
          let e = this.prefixSumValidIndex[0] + 1;
          e === 0 && (this.prefixSum[0] = this.values[0], e++), t >= this.values.length && (t = this.values.length - 1);
          for (let n = e; n <= t; n++) this.prefixSum[n] = this.prefixSum[n - 1] + this.values[n];
          return this.prefixSumValidIndex[0] = Math.max(this.prefixSumValidIndex[0], t), this.prefixSum[t];
        }
        getIndexOf(t) {
          t = Math.floor(t), this.getTotalSum();
          let e = 0,
            n = this.values.length - 1,
            i = 0,
            r = 0,
            s = 0;
          for (; e <= n;) if (i = e + (n - e) / 2 | 0, r = this.prefixSum[i], s = r - this.values[i], t < s) n = i - 1;else if (t >= r) e = i + 1;else break;
          return new dQo(i, t - s);
        }
      }, Irh = class {
        constructor(t) {
          this._values = t, this._isValid = !1, this._validEndIndex = -1, this._prefixSum = [], this._indexBySum = [];
        }
        getTotalSum() {
          return this._ensureValid(), this._indexBySum.length;
        }
        getPrefixSum(t) {
          return this._ensureValid(), t === 0 ? 0 : this._prefixSum[t - 1];
        }
        getIndexOf(t) {
          this._ensureValid();
          const e = this._indexBySum[t],
            n = e > 0 ? this._prefixSum[e - 1] : 0;
          return new dQo(e, t - n);
        }
        removeValues(t, e) {
          this._values.splice(t, e), this._invalidate(t);
        }
        insertValues(t, e) {
          this._values = uei(this._values, t, e), this._invalidate(t);
        }
        _invalidate(t) {
          this._isValid = !1, this._validEndIndex = Math.min(this._validEndIndex, t - 1);
        }
        _ensureValid() {
          if (!this._isValid) {
            for (let t = this._validEndIndex + 1, e = this._values.length; t < e; t++) {
              const n = this._values[t],
                i = t > 0 ? this._prefixSum[t - 1] : 0;
              this._prefixSum[t] = i + n;
              for (let r = 0; r < n; r++) this._indexBySum[i + r] = t;
            }
            this._prefixSum.length = this._values.length, this._indexBySum.length = this._prefixSum[this._prefixSum.length - 1], this._isValid = !0, this._validEndIndex = this._values.length - 1;
          }
        }
        setValue(t, e) {
          this._values[t] !== e && (this._values[t] = e, this._invalidate(t));
        }
      }, dQo = class {
        constructor(t, e) {
          this.index = t, this.remainder = e, this._prefixSumIndexOfResultBrand = void 0, this.index = t, this.remainder = e;
        }
      };
    }
  });
function $h1(t) {
  if (t.length === 0) return [];
  const e = t.slice();
  e.sort(zt.compareRangesUsingStarts);
  const n = [];
  let i = e[0].startLineNumber,
    r = e[0].endLineNumber;
  for (let s = 1, o = e.length; s < o; s++) {
    const a = e[s];
    a.startLineNumber > r + 1 ? (n.push(new zt(i, 1, r, 1)), i = a.startLineNumber, r = a.endLineNumber) : a.endLineNumber > r && (r = a.endLineNumber);
  }
  return n.push(new zt(i, 1, r, 1)), n;
}