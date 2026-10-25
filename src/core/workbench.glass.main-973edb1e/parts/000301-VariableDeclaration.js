var xrh,
  pQo,
  mQo,
  Arh,
  Rrh,
  Prh,
  Hh1 = L({
    "viewModelLines.js"() {
      "use strict";

      E(), ho(), qc(), Js(), rXo(), AC(), Q7t(), J7t(), jh1(), hQo(), rRe(), xrh = class {
        constructor(t, e, n, i, r, s, o, a, l, c) {
          this._editorId = t, this.model = e, this._validModelVersionId = -1, this._domLineBreaksComputerFactory = n, this._monospaceLineBreaksComputerFactory = i, this.fontInfo = r, this.tabSize = s, this.wrappingStrategy = o, this.wrappingColumn = a, this.wrappingIndent = l, this.wordBreak = c, this._constructLines(!0, null);
        }
        dispose() {
          this.hiddenAreasDecorationIds = this.model.deltaDecorations(this.hiddenAreasDecorationIds, []);
        }
        createCoordinatesConverter() {
          return new Arh(this);
        }
        _constructLines(t, e) {
          this.modelLineProjections = [], t && (this.hiddenAreasDecorationIds = this.model.deltaDecorations(this.hiddenAreasDecorationIds, []));
          const n = this.model.getLinesContent(),
            i = this.model.getInjectedTextDecorations(this._editorId),
            r = n.length,
            s = this.createLineBreaksComputer(),
            o = new sAe(Ant.fromDecorations(i));
          for (let f = 0; f < r; f++) {
            const g = o.takeWhile(_ => _.lineNumber === f + 1);
            s.addRequest(n[f], g, e ? e[f] : null);
          }
          const a = s.finalize(),
            l = [],
            c = this.hiddenAreasDecorationIds.map(f => this.model.getDecorationRange(f)).sort(zt.compareRangesUsingStarts);
          let u = 1,
            d = 0,
            h = -1,
            p = h + 1 < c.length ? d + 1 : r + 2;
          for (let f = 0; f < r; f++) {
            const g = f + 1;
            g === p && (h++, u = c[h].startLineNumber, d = c[h].endLineNumber, p = h + 1 < c.length ? d + 1 : r + 2);
            const _ = g >= u && g <= d,
              b = aQo(a[f], !_);
            l[f] = b.getViewLineCount(), this.modelLineProjections[f] = b;
          }
          this._validModelVersionId = this.model.getVersionId(), this.projectedModelLineLineCounts = new Irh(l);
        }
        getHiddenAreas() {
          return this.hiddenAreasDecorationIds.map(t => this.model.getDecorationRange(t));
        }
        setHiddenAreas(t) {
          const e = t.map(d => this.model.validateRange(d)),
            n = $h1(e),
            i = this.hiddenAreasDecorationIds.map(d => this.model.getDecorationRange(d)).sort(zt.compareRangesUsingStarts);
          if (n.length === i.length) {
            let d = !1;
            for (let h = 0; h < n.length; h++) if (!n[h].equalsRange(i[h])) {
              d = !0;
              break;
            }
            if (!d) return !1;
          }
          const r = n.map(d => ({
            range: d,
            options: eg.EMPTY
          }));
          this.hiddenAreasDecorationIds = this.model.deltaDecorations(this.hiddenAreasDecorationIds, r);
          const s = n;
          let o = 1,
            a = 0,
            l = -1,
            c = l + 1 < s.length ? a + 1 : this.modelLineProjections.length + 2,
            u = !1;
          for (let d = 0; d < this.modelLineProjections.length; d++) {
            const h = d + 1;
            h === c && (l++, o = s[l].startLineNumber, a = s[l].endLineNumber, c = l + 1 < s.length ? a + 1 : this.modelLineProjections.length + 2);
            let p = !1;
            if (h >= o && h <= a ? this.modelLineProjections[d].isVisible() && (this.modelLineProjections[d] = this.modelLineProjections[d].setVisible(!1), p = !0) : (u = !0, this.modelLineProjections[d].isVisible() || (this.modelLineProjections[d] = this.modelLineProjections[d].setVisible(!0), p = !0)), p) {
              const f = this.modelLineProjections[d].getViewLineCount();
              this.projectedModelLineLineCounts.setValue(d, f);
            }
          }
          return u || this.setHiddenAreas([]), !0;
        }
        modelPositionIsVisible(t, e) {
          return t < 1 || t > this.modelLineProjections.length ? !1 : this.modelLineProjections[t - 1].isVisible();
        }
        getModelLineViewLineCount(t) {
          return t < 1 || t > this.modelLineProjections.length ? 1 : this.modelLineProjections[t - 1].getViewLineCount();
        }
        setTabSize(t) {
          return this.tabSize === t ? !1 : (this.tabSize = t, this._constructLines(!1, null), !0);
        }
        setWrappingSettings(t, e, n, i, r) {
          const s = this.fontInfo.equals(t),
            o = this.wrappingStrategy === e,
            a = this.wrappingColumn === n,
            l = this.wrappingIndent === i,
            c = this.wordBreak === r;
          if (s && o && a && l && c) return !1;
          const u = s && o && !a && l && c;
          this.fontInfo = t, this.wrappingStrategy = e, this.wrappingColumn = n, this.wrappingIndent = i, this.wordBreak = r;
          let d = null;
          if (u) {
            d = [];
            for (let h = 0, p = this.modelLineProjections.length; h < p; h++) d[h] = this.modelLineProjections[h].getProjectionData();
          }
          return this._constructLines(!1, d), !0;
        }
        createLineBreaksComputer() {
          return (this.wrappingStrategy === "advanced" ? this._domLineBreaksComputerFactory : this._monospaceLineBreaksComputerFactory).createLineBreaksComputer(this.fontInfo, this.tabSize, this.wrappingColumn, this.wrappingIndent, this.wordBreak);
        }
        onModelFlushed() {
          this._constructLines(!0, null);
        }
        onModelLinesDeleted(t, e, n) {
          if (!t || t <= this._validModelVersionId) return null;
          const i = e === 1 ? 1 : this.projectedModelLineLineCounts.getPrefixSum(e - 1) + 1,
            r = this.projectedModelLineLineCounts.getPrefixSum(n);
          return this.modelLineProjections.splice(e - 1, n - e + 1), this.projectedModelLineLineCounts.removeValues(e - 1, n - e + 1), new NAr(i, r);
        }
        onModelLinesInserted(t, e, n, i) {
          if (!t || t <= this._validModelVersionId) return null;
          const r = e > 2 && !this.modelLineProjections[e - 2].isVisible(),
            s = e === 1 ? 1 : this.projectedModelLineLineCounts.getPrefixSum(e - 1) + 1;
          let o = 0;
          const a = [],
            l = [];
          for (let c = 0, u = i.length; c < u; c++) {
            const d = aQo(i[c], !r);
            a.push(d);
            const h = d.getViewLineCount();
            o += h, l[c] = h;
          }
          return this.modelLineProjections = this.modelLineProjections.slice(0, e - 1).concat(a).concat(this.modelLineProjections.slice(e - 1)), this.projectedModelLineLineCounts.insertValues(e - 1, l), new LAr(s, s + o - 1);
        }
        onModelLineChanged(t, e, n) {
          if (t !== null && t <= this._validModelVersionId) return [!1, null, null, null];
          const i = e - 1,
            r = this.modelLineProjections[i].getViewLineCount(),
            s = this.modelLineProjections[i].isVisible(),
            o = aQo(n, s);
          this.modelLineProjections[i] = o;
          const a = this.modelLineProjections[i].getViewLineCount();
          let l = !1,
            c = 0,
            u = -1,
            d = 0,
            h = -1,
            p = 0,
            f = -1;
          r > a ? (c = this.projectedModelLineLineCounts.getPrefixSum(e - 1) + 1, u = c + a - 1, p = u + 1, f = p + (r - a) - 1, l = !0) : r < a ? (c = this.projectedModelLineLineCounts.getPrefixSum(e - 1) + 1, u = c + r - 1, d = u + 1, h = d + (a - r) - 1, l = !0) : (c = this.projectedModelLineLineCounts.getPrefixSum(e - 1) + 1, u = c + a - 1), this.projectedModelLineLineCounts.setValue(i, a);
          const g = c <= u ? new KXo(c, u - c + 1) : null,
            _ = d <= h ? new LAr(d, h) : null,
            b = p <= f ? new NAr(p, f) : null;
          return [l, g, _, b];
        }
        acceptVersionId(t) {
          this._validModelVersionId = t, this.modelLineProjections.length === 1 && !this.modelLineProjections[0].isVisible() && this.setHiddenAreas([]);
        }
        getViewLineCount() {
          return this.projectedModelLineLineCounts.getTotalSum();
        }
        _toValidViewLineNumber(t) {
          if (t < 1) return 1;
          const e = this.getViewLineCount();
          return t > e ? e : t | 0;
        }
        getActiveIndentGuide(t, e, n) {
          t = this._toValidViewLineNumber(t), e = this._toValidViewLineNumber(e), n = this._toValidViewLineNumber(n);
          const i = this.convertViewPositionToModelPosition(t, this.getViewLineMinColumn(t)),
            r = this.convertViewPositionToModelPosition(e, this.getViewLineMinColumn(e)),
            s = this.convertViewPositionToModelPosition(n, this.getViewLineMinColumn(n)),
            o = this.model.guides.getActiveIndentGuide(i.lineNumber, r.lineNumber, s.lineNumber),
            a = this.convertModelPositionToViewPosition(o.startLineNumber, 1),
            l = this.convertModelPositionToViewPosition(o.endLineNumber, this.model.getLineMaxColumn(o.endLineNumber));
          return {
            startLineNumber: a.lineNumber,
            endLineNumber: l.lineNumber,
            indent: o.indent
          };
        }
        getViewLineInfo(t) {
          t = this._toValidViewLineNumber(t);
          const e = this.projectedModelLineLineCounts.getIndexOf(t - 1),
            n = e.index,
            i = e.remainder;
          return new pQo(n + 1, i);
        }
        getMinColumnOfViewLine(t) {
          return this.modelLineProjections[t.modelLineNumber - 1].getViewLineMinColumn(this.model, t.modelLineNumber, t.modelLineWrappedLineIdx);
        }
        getMaxColumnOfViewLine(t) {
          return this.modelLineProjections[t.modelLineNumber - 1].getViewLineMaxColumn(this.model, t.modelLineNumber, t.modelLineWrappedLineIdx);
        }
        getModelStartPositionOfViewLine(t) {
          const e = this.modelLineProjections[t.modelLineNumber - 1],
            n = e.getViewLineMinColumn(this.model, t.modelLineNumber, t.modelLineWrappedLineIdx),
            i = e.getModelColumnOfViewPosition(t.modelLineWrappedLineIdx, n);
          return new rr(t.modelLineNumber, i);
        }
        getModelEndPositionOfViewLine(t) {
          const e = this.modelLineProjections[t.modelLineNumber - 1],
            n = e.getViewLineMaxColumn(this.model, t.modelLineNumber, t.modelLineWrappedLineIdx),
            i = e.getModelColumnOfViewPosition(t.modelLineWrappedLineIdx, n);
          return new rr(t.modelLineNumber, i);
        }
        getViewLineInfosGroupedByModelRanges(t, e) {
          const n = this.getViewLineInfo(t),
            i = this.getViewLineInfo(e),
            r = new Array();
          let s = this.getModelStartPositionOfViewLine(n),
            o = new Array();
          for (let a = n.modelLineNumber; a <= i.modelLineNumber; a++) {
            const l = this.modelLineProjections[a - 1];
            if (l.isVisible()) {
              const c = a === n.modelLineNumber ? n.modelLineWrappedLineIdx : 0,
                u = a === i.modelLineNumber ? i.modelLineWrappedLineIdx + 1 : l.getViewLineCount();
              for (let d = c; d < u; d++) o.push(new pQo(a, d));
            }
            if (!l.isVisible() && s) {
              const c = new rr(a - 1, this.model.getLineMaxColumn(a - 1) + 1),
                u = zt.fromPositions(s, c);
              r.push(new mQo(u, o)), o = [], s = null;
            } else l.isVisible() && !s && (s = new rr(a, 1));
          }
          if (s) {
            const a = zt.fromPositions(s, this.getModelEndPositionOfViewLine(i));
            r.push(new mQo(a, o));
          }
          return r;
        }
        getViewLinesBracketGuides(t, e, n, i) {
          const r = n ? this.convertViewPositionToModelPosition(n.lineNumber, n.column) : null,
            s = [];
          for (const o of this.getViewLineInfosGroupedByModelRanges(t, e)) {
            const a = o.modelRange.startLineNumber,
              l = this.model.guides.getLinesBracketGuides(a, o.modelRange.endLineNumber, r, i);
            for (const c of o.viewLines) {
              const d = l[c.modelLineNumber - a].map(h => {
                if (h.forWrappedLinesAfterColumn !== -1 && this.modelLineProjections[c.modelLineNumber - 1].getViewPositionOfModelPosition(0, h.forWrappedLinesAfterColumn).lineNumber >= c.modelLineWrappedLineIdx || h.forWrappedLinesBeforeOrAtColumn !== -1 && this.modelLineProjections[c.modelLineNumber - 1].getViewPositionOfModelPosition(0, h.forWrappedLinesBeforeOrAtColumn).lineNumber < c.modelLineWrappedLineIdx) return;
                if (!h.horizontalLine) return h;
                let p = -1;
                if (h.column !== -1) {
                  const _ = this.modelLineProjections[c.modelLineNumber - 1].getViewPositionOfModelPosition(0, h.column);
                  if (_.lineNumber === c.modelLineWrappedLineIdx) p = _.column;else if (_.lineNumber < c.modelLineWrappedLineIdx) p = this.getMinColumnOfViewLine(c);else if (_.lineNumber > c.modelLineWrappedLineIdx) return;
                }
                const f = this.convertModelPositionToViewPosition(c.modelLineNumber, h.horizontalLine.endColumn),
                  g = this.modelLineProjections[c.modelLineNumber - 1].getViewPositionOfModelPosition(0, h.horizontalLine.endColumn);
                return g.lineNumber === c.modelLineWrappedLineIdx ? new d1t(h.visibleColumn, p, h.className, new T_n(h.horizontalLine.top, f.column), -1, -1) : g.lineNumber < c.modelLineWrappedLineIdx || h.visibleColumn !== -1 ? void 0 : new d1t(h.visibleColumn, p, h.className, new T_n(h.horizontalLine.top, this.getMaxColumnOfViewLine(c)), -1, -1);
              });
              s.push(d.filter(h => !!h));
            }
          }
          return s;
        }
        getViewLinesIndentGuides(t, e) {
          t = this._toValidViewLineNumber(t), e = this._toValidViewLineNumber(e);
          const n = this.convertViewPositionToModelPosition(t, this.getViewLineMinColumn(t)),
            i = this.convertViewPositionToModelPosition(e, this.getViewLineMaxColumn(e));
          let r = [];
          const s = [],
            o = [],
            a = n.lineNumber - 1,
            l = i.lineNumber - 1;
          let c = null;
          for (let p = a; p <= l; p++) {
            const f = this.modelLineProjections[p];
            if (f.isVisible()) {
              const g = f.getViewLineNumberOfModelPosition(0, p === a ? n.column : 1),
                _ = f.getViewLineNumberOfModelPosition(0, this.model.getLineMaxColumn(p + 1)),
                b = _ - g + 1;
              let y = 0;
              b > 1 && f.getViewLineMinColumn(this.model, p + 1, _) === 1 && (y = g === 0 ? 1 : 2), s.push(b), o.push(y), c === null && (c = new rr(p + 1, 0));
            } else c !== null && (r = r.concat(this.model.guides.getLinesIndentGuides(c.lineNumber, p)), c = null);
          }
          c !== null && (r = r.concat(this.model.guides.getLinesIndentGuides(c.lineNumber, i.lineNumber)), c = null);
          const u = e - t + 1,
            d = new Array(u);
          let h = 0;
          for (let p = 0, f = r.length; p < f; p++) {
            let g = r[p];
            const _ = Math.min(u - h, s[p]),
              b = o[p];
            let y;
            b === 2 ? y = 0 : b === 1 ? y = 1 : y = _;
            for (let S = 0; S < _; S++) S === y && (g = 0), d[h++] = g;
          }
          return d;
        }
        getViewLineContent(t) {
          const e = this.getViewLineInfo(t);
          return this.modelLineProjections[e.modelLineNumber - 1].getViewLineContent(this.model, e.modelLineNumber, e.modelLineWrappedLineIdx);
        }
        getViewLineLength(t) {
          const e = this.getViewLineInfo(t);
          return this.modelLineProjections[e.modelLineNumber - 1].getViewLineLength(this.model, e.modelLineNumber, e.modelLineWrappedLineIdx);
        }
        getViewLineMinColumn(t) {
          const e = this.getViewLineInfo(t);
          return this.modelLineProjections[e.modelLineNumber - 1].getViewLineMinColumn(this.model, e.modelLineNumber, e.modelLineWrappedLineIdx);
        }
        getViewLineMaxColumn(t) {
          const e = this.getViewLineInfo(t);
          return this.modelLineProjections[e.modelLineNumber - 1].getViewLineMaxColumn(this.model, e.modelLineNumber, e.modelLineWrappedLineIdx);
        }
        getViewLineData(t) {
          const e = this.getViewLineInfo(t);
          return this.modelLineProjections[e.modelLineNumber - 1].getViewLineData(this.model, e.modelLineNumber, e.modelLineWrappedLineIdx);
        }
        getViewLinesData(t, e, n) {
          t = this._toValidViewLineNumber(t), e = this._toValidViewLineNumber(e);
          const i = this.projectedModelLineLineCounts.getIndexOf(t - 1);
          let r = t;
          const s = i.index,
            o = i.remainder,
            a = [];
          for (let l = s, c = this.model.getLineCount(); l < c; l++) {
            const u = this.modelLineProjections[l];
            if (!u.isVisible()) continue;
            const d = l === s ? o : 0;
            let h = u.getViewLineCount() - d,
              p = !1;
            if (r + h > e && (p = !0, h = e - r + 1), u.getViewLinesData(this.model, l + 1, d, h, r - t, n, a), r += h, p) break;
          }
          return a;
        }
        validateViewPosition(t, e, n) {
          t = this._toValidViewLineNumber(t);
          const i = this.projectedModelLineLineCounts.getIndexOf(t - 1),
            r = i.index,
            s = i.remainder,
            o = this.modelLineProjections[r],
            a = o.getViewLineMinColumn(this.model, r + 1, s),
            l = o.getViewLineMaxColumn(this.model, r + 1, s);
          e < a && (e = a), e > l && (e = l);
          const c = o.getModelColumnOfViewPosition(s, e);
          return this.model.validatePosition(new rr(r + 1, c)).equals(n) ? new rr(t, e) : this.convertModelPositionToViewPosition(n.lineNumber, n.column);
        }
        validateViewRange(t, e) {
          const n = this.validateViewPosition(t.startLineNumber, t.startColumn, e.getStartPosition()),
            i = this.validateViewPosition(t.endLineNumber, t.endColumn, e.getEndPosition());
          return new zt(n.lineNumber, n.column, i.lineNumber, i.column);
        }
        convertViewPositionToModelPosition(t, e) {
          const n = this.getViewLineInfo(t),
            i = this.modelLineProjections[n.modelLineNumber - 1].getModelColumnOfViewPosition(n.modelLineWrappedLineIdx, e);
          return this.model.validatePosition(new rr(n.modelLineNumber, i));
        }
        convertViewRangeToModelRange(t) {
          const e = this.convertViewPositionToModelPosition(t.startLineNumber, t.startColumn),
            n = this.convertViewPositionToModelPosition(t.endLineNumber, t.endColumn);
          return new zt(e.lineNumber, e.column, n.lineNumber, n.column);
        }
        convertModelPositionToViewPosition(t, e, n = 2, i = !1, r = !1) {
          const s = this.model.validatePosition(new rr(t, e)),
            o = s.lineNumber,
            a = s.column;
          let l = o - 1,
            c = !1;
          if (r) for (; l < this.modelLineProjections.length && !this.modelLineProjections[l].isVisible();) l++, c = !0;else for (; l > 0 && !this.modelLineProjections[l].isVisible();) l--, c = !0;
          if (l === 0 && !this.modelLineProjections[l].isVisible()) return new rr(i ? 0 : 1, 1);
          const u = 1 + this.projectedModelLineLineCounts.getPrefixSum(l);
          let d;
          return c ? r ? d = this.modelLineProjections[l].getViewPositionOfModelPosition(u, 1, n) : d = this.modelLineProjections[l].getViewPositionOfModelPosition(u, this.model.getLineMaxColumn(l + 1), n) : d = this.modelLineProjections[o - 1].getViewPositionOfModelPosition(u, a, n), d;
        }
        convertModelRangeToViewRange(t, e = 0) {
          if (t.isEmpty()) {
            const n = this.convertModelPositionToViewPosition(t.startLineNumber, t.startColumn, e);
            return zt.fromPositions(n);
          } else {
            const n = this.convertModelPositionToViewPosition(t.startLineNumber, t.startColumn, 1),
              i = this.convertModelPositionToViewPosition(t.endLineNumber, t.endColumn, 0);
            return new zt(n.lineNumber, n.column, i.lineNumber, i.column);
          }
        }
        getViewLineNumberOfModelPosition(t, e) {
          let n = t - 1;
          if (this.modelLineProjections[n].isVisible()) {
            const r = 1 + this.projectedModelLineLineCounts.getPrefixSum(n);
            return this.modelLineProjections[n].getViewLineNumberOfModelPosition(r, e);
          }
          for (; n > 0 && !this.modelLineProjections[n].isVisible();) n--;
          if (n === 0 && !this.modelLineProjections[n].isVisible()) return 1;
          const i = 1 + this.projectedModelLineLineCounts.getPrefixSum(n);
          return this.modelLineProjections[n].getViewLineNumberOfModelPosition(i, this.model.getLineMaxColumn(n + 1));
        }
        getDecorationsInRange(t, e, n, i, r) {
          const s = this.convertViewPositionToModelPosition(t.startLineNumber, t.startColumn),
            o = this.convertViewPositionToModelPosition(t.endLineNumber, t.endColumn);
          if (o.lineNumber - s.lineNumber <= t.endLineNumber - t.startLineNumber) return this.model.getDecorationsInRange(new zt(s.lineNumber, 1, o.lineNumber, o.column), e, n, i, r);
          let a = [];
          const l = s.lineNumber - 1,
            c = o.lineNumber - 1;
          let u = null;
          for (let f = l; f <= c; f++) if (this.modelLineProjections[f].isVisible()) u === null && (u = new rr(f + 1, f === l ? s.column : 1));else if (u !== null) {
            const _ = this.model.getLineMaxColumn(f);
            a = a.concat(this.model.getDecorationsInRange(new zt(u.lineNumber, u.column, f, _), e, n, i)), u = null;
          }
          u !== null && (a = a.concat(this.model.getDecorationsInRange(new zt(u.lineNumber, u.column, o.lineNumber, o.column), e, n, i)), u = null), a.sort((f, g) => {
            const _ = zt.compareRangesUsingStarts(f.range, g.range);
            return _ === 0 ? f.id < g.id ? -1 : f.id > g.id ? 1 : 0 : _;
          });
          const d = [];
          let h = 0,
            p = null;
          for (const f of a) {
            const g = f.id;
            p !== g && (p = g, d[h++] = f);
          }
          return d;
        }
        getInjectedTextAt(t) {
          const e = this.getViewLineInfo(t.lineNumber);
          return this.modelLineProjections[e.modelLineNumber - 1].getInjectedTextAt(e.modelLineWrappedLineIdx, t.column);
        }
        normalizePosition(t, e) {
          const n = this.getViewLineInfo(t.lineNumber);
          return this.modelLineProjections[n.modelLineNumber - 1].normalizePosition(n.modelLineWrappedLineIdx, t, e);
        }
        getLineIndentColumn(t) {
          const e = this.getViewLineInfo(t);
          return e.modelLineWrappedLineIdx === 0 ? this.model.getLineIndentColumn(e.modelLineNumber) : 0;
        }
      }, pQo = class {
        constructor(t, e) {
          this.modelLineNumber = t, this.modelLineWrappedLineIdx = e;
        }
        get isWrappedLineContinuation() {
          return this.modelLineWrappedLineIdx > 0;
        }
      }, mQo = class {
        constructor(t, e) {
          this.modelRange = t, this.viewLines = e;
        }
      }, Arh = class {
        constructor(t) {
          this._lines = t;
        }
        convertViewPositionToModelPosition(t) {
          return this._lines.convertViewPositionToModelPosition(t.lineNumber, t.column);
        }
        convertViewRangeToModelRange(t) {
          return this._lines.convertViewRangeToModelRange(t);
        }
        validateViewPosition(t, e) {
          return this._lines.validateViewPosition(t.lineNumber, t.column, e);
        }
        validateViewRange(t, e) {
          return this._lines.validateViewRange(t, e);
        }
        convertModelPositionToViewPosition(t, e, n, i) {
          return this._lines.convertModelPositionToViewPosition(t.lineNumber, t.column, e, n, i);
        }
        convertModelRangeToViewRange(t, e) {
          return this._lines.convertModelRangeToViewRange(t, e);
        }
        modelPositionIsVisible(t) {
          return this._lines.modelPositionIsVisible(t.lineNumber, t.column);
        }
        getModelLineViewLineCount(t) {
          return this._lines.getModelLineViewLineCount(t);
        }
        getViewLineNumberOfModelPosition(t, e) {
          return this._lines.getViewLineNumberOfModelPosition(t, e);
        }
      }, Rrh = class {
        constructor(t) {
          this.model = t;
        }
        dispose() {}
        createCoordinatesConverter() {
          return new Prh(this);
        }
        getHiddenAreas() {
          return [];
        }
        setHiddenAreas(t) {
          return !1;
        }
        setTabSize(t) {
          return !1;
        }
        setWrappingSettings(t, e, n, i) {
          return !1;
        }
        createLineBreaksComputer() {
          const t = [];
          return {
            addRequest: (e, n, i) => {
              t.push(null);
            },
            finalize: () => t
          };
        }
        onModelFlushed() {}
        onModelLinesDeleted(t, e, n) {
          return new NAr(e, n);
        }
        onModelLinesInserted(t, e, n, i) {
          return new LAr(e, n);
        }
        onModelLineChanged(t, e, n) {
          return [!1, new KXo(e, 1), null, null];
        }
        acceptVersionId(t) {}
        getViewLineCount() {
          return this.model.getLineCount();
        }
        getActiveIndentGuide(t, e, n) {
          return {
            startLineNumber: t,
            endLineNumber: t,
            indent: 0
          };
        }
        getViewLinesBracketGuides(t, e, n) {
          return new Array(e - t + 1).fill([]);
        }
        getViewLinesIndentGuides(t, e) {
          const n = e - t + 1,
            i = new Array(n);
          for (let r = 0; r < n; r++) i[r] = 0;
          return i;
        }
        getViewLineContent(t) {
          return this.model.getLineContent(t);
        }
        getViewLineLength(t) {
          return this.model.getLineLength(t);
        }
        getViewLineMinColumn(t) {
          return this.model.getLineMinColumn(t);
        }
        getViewLineMaxColumn(t) {
          return this.model.getLineMaxColumn(t);
        }
        getViewLineData(t) {
          const e = this.model.tokenization.getLineTokens(t),
            n = e.getLineContent();
          return new FAr(n, !1, 1, n.length + 1, 0, e.inflate(), null);
        }
        getViewLinesData(t, e, n) {
          const i = this.model.getLineCount();
          t = Math.min(Math.max(1, t), i), e = Math.min(Math.max(1, e), i);
          const r = [];
          for (let s = t; s <= e; s++) {
            const o = s - t;
            r[o] = n[o] ? this.getViewLineData(s) : null;
          }
          return r;
        }
        getDecorationsInRange(t, e, n, i, r) {
          return this.model.getDecorationsInRange(t, e, n, i, r);
        }
        normalizePosition(t, e) {
          return this.model.normalizePosition(t, e);
        }
        getLineIndentColumn(t) {
          return this.model.getLineIndentColumn(t);
        }
        getInjectedTextAt(t) {
          return null;
        }
      }, Prh = class {
        constructor(t) {
          this._lines = t;
        }
        _validPosition(t) {
          return this._lines.model.validatePosition(t);
        }
        _validRange(t) {
          return this._lines.model.validateRange(t);
        }
        convertViewPositionToModelPosition(t) {
          return this._validPosition(t);
        }
        convertViewRangeToModelRange(t) {
          return this._validRange(t);
        }
        validateViewPosition(t, e) {
          return this._validPosition(e);
        }
        validateViewRange(t, e) {
          return this._validRange(e);
        }
        convertModelPositionToViewPosition(t) {
          return this._validPosition(t);
        }
        convertModelRangeToViewRange(t) {
          return this._validRange(t);
        }
        modelPositionIsVisible(t) {
          const e = this._lines.model.getLineCount();
          return !(t.lineNumber < 1 || t.lineNumber > e);
        }
        modelRangeIsVisible(t) {
          const e = this._lines.model.getLineCount();
          return !(t.startLineNumber < 1 || t.startLineNumber > e || t.endLineNumber < 1 || t.endLineNumber > e);
        }
        getModelLineViewLineCount(t) {
          return 1;
        }
        getViewLineNumberOfModelPosition(t, e) {
          return t;
        }
      };
    }
  }),
  k1t,
  Mrh,
  Wh1 = L({
    "glyphLanesModel.js"() {
      "use strict";

      E(), Jw(), k1t = che.Right, Mrh = class {
        constructor(t) {
          this.persist = 0, this._requiredLanes = 1, this.lanes = new Uint8Array(Math.ceil((t + 1) * k1t / 8));
        }
        reset(t) {
          const e = Math.ceil((t + 1) * k1t / 8);
          this.lanes.length < e ? this.lanes = new Uint8Array(e) : this.lanes.fill(0), this._requiredLanes = 1;
        }
        get requiredLanes() {
          return this._requiredLanes;
        }
        push(t, e, n) {
          n && (this.persist |= 1 << t - 1);
          for (let i = e.startLineNumber; i <= e.endLineNumber; i++) {
            const r = k1t * i + (t - 1);
            this.lanes[r >>> 3] |= 1 << r % 8, this._requiredLanes = Math.max(this._requiredLanes, this.countAtLine(i));
          }
        }
        getLanesAtLine(t) {
          const e = [];
          let n = k1t * t;
          for (let i = 0; i < k1t; i++) (this.persist & 1 << i || this.lanes[n >>> 3] & 1 << n % 8) && e.push(i + 1), n++;
          return e.length ? e : [che.Center];
        }
        countAtLine(t) {
          let e = k1t * t,
            n = 0;
          for (let i = 0; i < k1t; i++) (this.persist & 1 << i || this.lanes[e >>> 3] & 1 << e % 8) && n++, e++;
          return n;
        }
      };
    }
  });
function Gh1(t, e) {
  const n = [];
  let i = 0,
    r = 0;
  for (; i < t.length && r < e.length;) {
    const s = t[i],
      o = e[r];
    if (s.endLineNumber < o.startLineNumber - 1) n.push(t[i++]);else if (o.endLineNumber < s.startLineNumber - 1) n.push(e[r++]);else {
      const a = Math.min(s.startLineNumber, o.startLineNumber),
        l = Math.max(s.endLineNumber, o.endLineNumber);
      n.push(new zt(a, 1, l, 1)), i++, r++;
    }
  }
  for (; i < t.length;) n.push(t[i++]);
  for (; r < e.length;) n.push(e[r++]);
  return n;
}
function Drh(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (!t[n].equalsRange(e[n])) return !1;
  return !0;
}