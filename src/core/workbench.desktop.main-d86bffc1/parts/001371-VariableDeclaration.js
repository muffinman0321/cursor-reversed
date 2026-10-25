var m9u,
  g9u,
  f9u,
  RLn = W({
    "utils.js"() {
      "use strict";

      I(), br(), ii(), Ya(), b$(), ya(), hus(), rr(), tG(), m9u = [], g9u = class {
        constructor(e, t) {
          if (this.startColumn = e, this.endColumnExclusive = t, e > t) throw new ld(`startColumn ${e} cannot be after endColumnExclusive ${t}`);
        }
        toRange(e) {
          return new _t(e, this.startColumn, e, this.endColumnExclusive);
        }
        equals(e) {
          return this.startColumn === e.startColumn && this.endColumnExclusive === e.endColumnExclusive;
        }
      }, f9u = class {
        constructor(e) {
          this._contextKeyService = e;
        }
        bind(e, t) {
          return _$(e, this._contextKeyService, t instanceof Function ? t : n => t.read(n));
        }
      };
    }
  });
function v9u(e, t) {
  return nh(e, t, _9u);
}
function _9u(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e instanceof VWt && t instanceof VWt || e instanceof $Hi && t instanceof $Hi ? e.equals(t) : !1;
}
var VWt,
  MLn,
  $Hi,
  HHi = W({
    "ghostText.js"() {
      "use strict";

      I(), br(), Ls(), ya(), rr(), tG(), tXe(), VWt = class {
        constructor(e, t) {
          this.lineNumber = e, this.parts = t;
        }
        equals(e) {
          return this.lineNumber === e.lineNumber && this.parts.length === e.parts.length && this.parts.every((t, n) => t.equals(e.parts[n]));
        }
        render(e, t = !1) {
          return new wee([...this.parts.map(n => new FE(_t.fromPositions(new Yn(this.lineNumber, n.column)), t ? `[${n.lines.map(i => i.line).join(`
`)}]` : n.lines.map(i => i.line).join(`
`)))]).applyToString(e);
        }
        renderForScreenReader(e) {
          if (this.parts.length === 0) return "";
          const t = this.parts[this.parts.length - 1],
            n = e.substr(0, t.column - 1);
          return new wee([...this.parts.map(r => new FE(_t.fromPositions(new Yn(1, r.column)), r.lines.map(s => s.line).join(`
`)))]).applyToString(n).substring(this.parts[0].column - 1);
        }
        isEmpty() {
          return this.parts.every(e => e.lines.length === 0);
        }
        get lineCount() {
          return 1 + this.parts.reduce((e, t) => e + t.lines.length - 1, 0);
        }
      }, MLn = class {
        constructor(e, t, n, i = []) {
          this.column = e, this.text = t, this.preview = n, this._inlineDecorations = i, this.lines = ry(this.text).map((r, s) => ({
            line: r,
            lineDecorations: XW.filter(this._inlineDecorations, s + 1, 1, r.length + 1)
          }));
        }
        equals(e) {
          return this.column === e.column && this.lines.length === e.lines.length && this.lines.every((t, n) => t.line === e.lines[n].line && XW.equalsArr(t.lineDecorations, e.lines[n].lineDecorations));
        }
      }, $Hi = class {
        constructor(e, t, n, i = 0) {
          this.lineNumber = e, this.columnRange = t, this.text = n, this.additionalReservedLineCount = i, this.parts = [new MLn(this.columnRange.endColumnExclusive, this.text, !1)], this.newLines = ry(this.text);
        }
        renderForScreenReader(e) {
          return this.newLines.join(`
`);
        }
        render(e, t = !1) {
          const n = this.columnRange.toRange(this.lineNumber);
          return t ? new wee([new FE(_t.fromPositions(n.getStartPosition()), "("), new FE(_t.fromPositions(n.getEndPosition()), `)[${this.newLines.join(`
`)}]`)]).applyToString(e) : new wee([new FE(n, this.newLines.join(`
`))]).applyToString(e);
        }
        get lineCount() {
          return this.newLines.length;
        }
        isEmpty() {
          return this.parts.every(e => e.lines.length === 0);
        }
        equals(e) {
          return this.lineNumber === e.lineNumber && this.columnRange.equals(e.columnRange) && this.newLines.length === e.newLines.length && this.newLines.every((t, n) => t === e.newLines[n]) && this.additionalReservedLineCount === e.additionalReservedLineCount;
        }
      };
    }
  });
function b7v(e, t) {
  if (e = e.normalize(), t = t.normalize(), e.isEmpty) return t;
  if (t.isEmpty) return e;
  const n = [...e.edits],
    i = [];
  let r = 0;
  for (const s of t.edits) {
    for (;;) {
      const l = n[0];
      if (!l || l.replaceRange.start + r + l.newText.length >= s.replaceRange.start) break;
      n.shift(), i.push(l), r += l.newText.length - l.replaceRange.length;
    }
    const o = r;
    let a, c;
    for (;;) {
      const l = n[0];
      if (!l || l.replaceRange.start + r > s.replaceRange.endExclusive) break;
      a || (a = l), c = l, n.shift(), r += l.newText.length - l.replaceRange.length;
    }
    if (!a) i.push(new TN(s.replaceRange.delta(-r), s.newText));else {
      let l = "";
      const u = s.replaceRange.start - (a.replaceRange.start + o);
      u > 0 && (l = a.newText.slice(0, u));
      const h = c.replaceRange.endExclusive + r - s.replaceRange.endExclusive;
      if (h > 0) {
        const f = new TN(Oh.ofStartAndLength(c.replaceRange.endExclusive, 0), c.newText.slice(-h));
        n.unshift(f), r -= f.newText.length - f.replaceRange.length;
      }
      const p = l + s.newText,
        g = new Oh(Math.min(a.replaceRange.start, s.replaceRange.start - o), s.replaceRange.endExclusive - r);
      i.push(new TN(g, p));
    }
  }
  for (;;) {
    const s = n.shift();
    if (!s) break;
    i.push(s);
  }
  return new c8e(i).normalize();
}
function y7v(e, t) {
  e = e.slice();
  const n = [];
  let i = 0;
  for (const r of t.edits) {
    for (;;) {
      const o = e[0];
      if (!o || o.endExclusive >= r.replaceRange.start) break;
      e.shift(), n.push(o.delta(i));
    }
    const s = [];
    for (;;) {
      const o = e[0];
      if (!o || !o.intersectsOrTouches(r.replaceRange)) break;
      e.shift(), s.push(o);
    }
    for (let o = s.length - 1; o >= 0; o--) {
      let a = s[o];
      const c = a.intersect(r.replaceRange).length;
      a = a.deltaEnd(-c + (o === 0 ? r.newText.length : 0));
      const l = a.start - r.replaceRange.start;
      l > 0 && (a = a.delta(-l)), o !== 0 && (a = a.delta(r.newText.length)), a = a.delta(-(r.newText.length - r.replaceRange.length)), e.unshift(a);
    }
    i += r.newText.length - r.replaceRange.length;
  }
  for (;;) {
    const r = e[0];
    if (!r) break;
    e.shift(), n.push(r.delta(i));
  }
  return n;
}
var WHi,
  c8e,
  TN,
  iwt = W({
    "offsetEdit.js"() {
      "use strict";

      I(), ii(), uR(), WHi = class XDt {
        constructor(t) {
          this.edits = t;
          let n = -1;
          for (const i of t) {
            if (!(i.replaceRange.start >= n)) throw new ld(`Edits must be disjoint and sorted. Found ${i} after ${n}`);
            n = i.replaceRange.endExclusive;
          }
        }
        static fromJson(t) {
          return new XDt(t.map(TN.fromJson));
        }
        static replace(t, n) {
          return new XDt([new TN(t, n)]);
        }
        static insert(t, n) {
          return XDt.replace(Oh.emptyAt(t), n);
        }
        normalize() {
          const t = [];
          let n;
          for (const i of this.edits) i.newText.length === 0 && i.replaceRange.length === 0 || (n && n.replaceRange.endExclusive === i.replaceRange.start ? n = new TN(n.replaceRange.join(i.replaceRange), n.newText + i.newText) : (n && t.push(n), n = i));
          return n && t.push(n), new XDt(t);
        }
        toString() {
          return `[${this.edits.map(n => n.toString()).join(", ")}]`;
        }
        apply(t) {
          const n = [];
          let i = 0;
          for (const r of this.edits) n.push(t.substring(i, r.replaceRange.start)), n.push(r.newText), i = r.replaceRange.endExclusive;
          return n.push(t.substring(i)), n.join("");
        }
        compose(t) {
          return b7v(this, t);
        }
        inverse(t) {
          const n = [];
          let i = 0;
          for (const r of this.edits) n.push(new TN(Oh.ofStartAndLength(r.replaceRange.start + i, r.newText.length), t.substring(r.replaceRange.start, r.replaceRange.endExclusive))), i += r.newText.length - r.replaceRange.length;
          return new XDt(n);
        }
        getNewTextRanges() {
          const t = [];
          let n = 0;
          for (const i of this.edits) t.push(Oh.ofStartAndLength(i.replaceRange.start + n, i.newText.length)), n += i.newText.length - i.replaceRange.length;
          return t;
        }
        get isEmpty() {
          return this.edits.length === 0;
        }
        tryRebase(t, n) {
          const i = [];
          let r = 0,
            s = 0,
            o = 0;
          for (; s < this.edits.length || r < t.edits.length;) {
            const a = t.edits[r],
              c = this.edits[s];
            if (c) {
              if (!a) i.push(new TN(c.replaceRange.delta(o), c.newText)), s++;else if (c.replaceRange.intersectsOrTouches(a.replaceRange)) {
                if (s++, n) return;
              } else c.replaceRange.start < a.replaceRange.start ? (i.push(new TN(c.replaceRange.delta(o), c.newText)), s++) : (r++, o += a.newText.length - a.replaceRange.length);
            } else break;
          }
          return new XDt(i);
        }
        applyToOffset(t) {
          let n = 0;
          for (const i of this.edits) if (i.replaceRange.start <= t) {
            if (t < i.replaceRange.endExclusive) return i.replaceRange.start + n;
            n += i.newText.length - i.replaceRange.length;
          } else break;
          return t + n;
        }
        applyToOffsetRange(t) {
          return new Oh(this.applyToOffset(t.start), this.applyToOffset(t.endExclusive));
        }
        applyInverseToOffset(t) {
          let n = 0;
          for (const i of this.edits) {
            const r = i.newText.length;
            if (i.replaceRange.start <= t - n) {
              if (t - n < i.replaceRange.start + r) return i.replaceRange.start;
              n += r - i.replaceRange.length;
            } else break;
          }
          return t - n;
        }
        equals(t) {
          if (this.edits.length !== t.edits.length) return !1;
          for (let n = 0; n < this.edits.length; n++) if (!this.edits[n].equals(t.edits[n])) return !1;
          return !0;
        }
      }, WHi.empty = new WHi([]), c8e = WHi, TN = class EPr {
        constructor(t, n) {
          this.replaceRange = t, this.newText = n;
        }
        static fromJson(t) {
          return new EPr(Oh.ofStartAndLength(t.pos, t.len), t.txt);
        }
        static insert(t, n) {
          return new EPr(Oh.emptyAt(t), n);
        }
        static replace(t, n) {
          return new EPr(t, n);
        }
        toString() {
          return `${this.replaceRange} -> "${this.newText}"`;
        }
        get isEmpty() {
          return this.newText.length === 0 && this.replaceRange.length === 0;
        }
        apply(t) {
          return t.substring(0, this.replaceRange.start) + this.newText + t.substring(this.replaceRange.endExclusive);
        }
        getRangeAfterApply() {
          return new Oh(this.replaceRange.start, this.replaceRange.start + this.newText.length);
        }
        equals(t) {
          return this.replaceRange.equals(t.replaceRange) && this.newText === t.newText;
        }
      };
    }
  });
function b9u(e, t, n, i) {
  return new f9t(e, t, n).ComputeDiff(i);
}
function S7v(e) {
  if (e.length <= 1) return e;
  const t = [e[0]];
  let n = t[0];
  for (let i = 1, r = e.length; i < r; i++) {
    const s = e[i],
      o = s.originalStart - (n.originalStart + n.originalLength),
      a = s.modifiedStart - (n.modifiedStart + n.modifiedLength);
    Math.min(o, a) < S9u ? (n.originalLength = s.originalStart + s.originalLength - n.originalStart, n.modifiedLength = s.modifiedStart + s.modifiedLength - n.modifiedStart) : (t.push(s), n = s);
  }
  return t;
}
function WXs(e, t) {
  const n = c$(e);
  return n === -1 ? t : n + 1;
}
function GXs(e, t) {
  const n = eue(e);
  return n === -1 ? t : n + 2;
}
function y9u(e) {
  if (e === 0) return () => !0;
  const t = Date.now();
  return () => Date.now() - t < e;
}
var S9u,
  jXs,
  k9u,
  VXs,
  w9u,
  DLn,
  GHi,
  qXs,
  C9u = W({
    "legacyLinesDiffComputer.js"() {
      "use strict";

      I(), jy(), vkn(), BSn(), Due(), Ls(), rr(), qC(), bA(), S9u = 3, jXs = 1e5, k9u = class {
        computeDiff(e, t, n) {
          const r = new qXs(e, t, {
              maxComputationTime: n.maxComputationTimeMs,
              shouldIgnoreTrimWhitespace: n.ignoreTrimWhitespace,
              shouldComputeCharChanges: !0,
              shouldMakePrettyDiff: !0,
              shouldPostProcessCharChanges: !0
            }).computeDiff(),
            s = [];
          let o = null;
          for (const a of r.changes) {
            let c;
            a.originalEndLineNumber === 0 ? c = new Zl(a.originalStartLineNumber + 1, a.originalStartLineNumber + 1) : c = new Zl(a.originalStartLineNumber, a.originalEndLineNumber + 1);
            let l;
            a.modifiedEndLineNumber === 0 ? l = new Zl(a.modifiedStartLineNumber + 1, a.modifiedStartLineNumber + 1) : l = new Zl(a.modifiedStartLineNumber, a.modifiedEndLineNumber + 1);
            let u = new j3(c, l, a.charChanges?.map(h => new FV(new _t(h.originalStartLineNumber, h.originalStartColumn, h.originalEndLineNumber, h.originalEndColumn), new _t(h.modifiedStartLineNumber, h.modifiedStartColumn, h.modifiedEndLineNumber, h.modifiedEndColumn))));
            o && (o.modified.endLineNumberExclusive === u.modified.startLineNumber || o.original.endLineNumberExclusive === u.original.startLineNumber) && (u = new j3(o.original.join(u.original), o.modified.join(u.modified), o.innerChanges && u.innerChanges ? o.innerChanges.concat(u.innerChanges) : void 0), s.pop()), s.push(u), o = u;
          }
          return nee(() => YRe(s, (a, c) => c.original.startLineNumber - a.original.endLineNumberExclusive === c.modified.startLineNumber - a.modified.endLineNumberExclusive && a.original.endLineNumberExclusive < c.original.startLineNumber && a.modified.endLineNumberExclusive < c.modified.startLineNumber)), new nG(s, [], r.quitEarly);
        }
      }, VXs = class {
        constructor(e) {
          const t = [],
            n = [];
          for (let i = 0, r = e.length; i < r; i++) t[i] = WXs(e[i], 1), n[i] = GXs(e[i], 1);
          this.lines = e, this._startColumns = t, this._endColumns = n;
        }
        getElements() {
          const e = [];
          for (let t = 0, n = this.lines.length; t < n; t++) e[t] = this.lines[t].substring(this._startColumns[t] - 1, this._endColumns[t] - 1);
          return e;
        }
        getStrictElement(e) {
          return this.lines[e];
        }
        getStartLineNumber(e) {
          return e + 1;
        }
        getEndLineNumber(e) {
          return e + 1;
        }
        getCharLength(e, t, n) {
          let i = 0;
          for (let r = t; r <= n; r++) e ? i += this._endColumns[r] - this._startColumns[r] : (i += this.lines[r].length, r < n && (i += 1));
          return i;
        }
        createCharSequence(e, t, n) {
          const i = [],
            r = [],
            s = [];
          let o = 0;
          for (let a = t; a <= n; a++) {
            const c = this.lines[a],
              l = e ? this._startColumns[a] : 1,
              u = e ? this._endColumns[a] : c.length + 1;
            for (let h = l; h < u; h++) i[o] = c.charCodeAt(h - 1), r[o] = a + 1, s[o] = h, o++;
            !e && a < n && (i[o] = Cn.LineFeed, r[o] = a + 1, s[o] = c.length + 1, o++);
          }
          return new w9u(i, r, s);
        }
      }, w9u = class {
        constructor(e, t, n) {
          this._charCodes = e, this._lineNumbers = t, this._columns = n;
        }
        toString() {
          return "[" + this._charCodes.map((e, t) => (e === Cn.LineFeed ? "\\n" : String.fromCharCode(e)) + `-(${this._lineNumbers[t]},${this._columns[t]})`).join(", ") + "]";
        }
        _assertIndex(e, t) {
          if (e < 0 || e >= t.length) throw new Error("Illegal index");
        }
        getElements() {
          return this._charCodes;
        }
        getStartLineNumber(e) {
          return e > 0 && e === this._lineNumbers.length ? this.getEndLineNumber(e - 1) : (this._assertIndex(e, this._lineNumbers), this._lineNumbers[e]);
        }
        getEndLineNumber(e) {
          return e === -1 ? this.getStartLineNumber(e + 1) : (this._assertIndex(e, this._lineNumbers), this._charCodes[e] === Cn.LineFeed ? this._lineNumbers[e] + 1 : this._lineNumbers[e]);
        }
        getStartColumn(e) {
          return e > 0 && e === this._columns.length ? this.getEndColumn(e - 1) : (this._assertIndex(e, this._columns), this._columns[e]);
        }
        getEndColumn(e) {
          return e === -1 ? this.getStartColumn(e + 1) : (this._assertIndex(e, this._columns), this._charCodes[e] === Cn.LineFeed ? 1 : this._columns[e] + 1);
        }
      }, DLn = class MXm {
        constructor(t, n, i, r, s, o, a, c) {
          this.originalStartLineNumber = t, this.originalStartColumn = n, this.originalEndLineNumber = i, this.originalEndColumn = r, this.modifiedStartLineNumber = s, this.modifiedStartColumn = o, this.modifiedEndLineNumber = a, this.modifiedEndColumn = c;
        }
        static createFromDiffChange(t, n, i) {
          const r = n.getStartLineNumber(t.originalStart),
            s = n.getStartColumn(t.originalStart),
            o = n.getEndLineNumber(t.originalStart + t.originalLength - 1),
            a = n.getEndColumn(t.originalStart + t.originalLength - 1),
            c = i.getStartLineNumber(t.modifiedStart),
            l = i.getStartColumn(t.modifiedStart),
            u = i.getEndLineNumber(t.modifiedStart + t.modifiedLength - 1),
            h = i.getEndColumn(t.modifiedStart + t.modifiedLength - 1);
          return new MXm(r, s, o, a, c, l, u, h);
        }
      }, GHi = class DXm {
        constructor(t, n, i, r, s) {
          this.originalStartLineNumber = t, this.originalEndLineNumber = n, this.modifiedStartLineNumber = i, this.modifiedEndLineNumber = r, this.charChanges = s;
        }
        static createFromDiffResult(t, n, i, r, s, o, a) {
          let c, l, u, h, p;
          if (n.originalLength === 0 ? (c = i.getStartLineNumber(n.originalStart) - 1, l = 0) : (c = i.getStartLineNumber(n.originalStart), l = i.getEndLineNumber(n.originalStart + n.originalLength - 1)), n.modifiedLength === 0 ? (u = r.getStartLineNumber(n.modifiedStart) - 1, h = 0) : (u = r.getStartLineNumber(n.modifiedStart), h = r.getEndLineNumber(n.modifiedStart + n.modifiedLength - 1)), o && n.originalLength > 0 && n.originalLength < 20 && n.modifiedLength > 0 && n.modifiedLength < 20 && i.getCharLength(t, n.originalStart, n.originalStart + n.originalLength - 1) <= jXs && r.getCharLength(t, n.modifiedStart, n.modifiedStart + n.modifiedLength - 1) <= jXs && s()) {
            const g = i.createCharSequence(t, n.originalStart, n.originalStart + n.originalLength - 1),
              f = r.createCharSequence(t, n.modifiedStart, n.modifiedStart + n.modifiedLength - 1);
            if (g.getElements().length > 0 && f.getElements().length > 0) {
              let v = b9u(g, f, s, !0).changes;
              a && (v = S7v(v)), p = [];
              for (let b = 0, y = v.length; b < y; b++) p.push(DLn.createFromDiffChange(v[b], g, f));
            }
          }
          return new DXm(c, l, u, h, p);
        }
      }, qXs = class {
        constructor(e, t, n) {
          this.shouldComputeCharChanges = n.shouldComputeCharChanges, this.shouldPostProcessCharChanges = n.shouldPostProcessCharChanges, this.shouldIgnoreTrimWhitespace = n.shouldIgnoreTrimWhitespace, this.shouldMakePrettyDiff = n.shouldMakePrettyDiff, this.originalLines = e, this.modifiedLines = t, this.original = new VXs(e), this.modified = new VXs(t), this.continueLineDiff = y9u(n.maxComputationTime), this.continueCharDiff = y9u(n.maxComputationTime === 0 ? 0 : Math.min(n.maxComputationTime, 5e3));
        }
        computeDiff() {
          if (this.original.lines.length === 1 && this.original.lines[0].length === 0) return this.modified.lines.length === 1 && this.modified.lines[0].length === 0 ? {
            quitEarly: !1,
            changes: []
          } : {
            quitEarly: !1,
            changes: [{
              originalStartLineNumber: 1,
              originalEndLineNumber: 1,
              modifiedStartLineNumber: 1,
              modifiedEndLineNumber: this.modified.lines.length,
              charChanges: void 0
            }]
          };
          if (this.modified.lines.length === 1 && this.modified.lines[0].length === 0) return {
            quitEarly: !1,
            changes: [{
              originalStartLineNumber: 1,
              originalEndLineNumber: this.original.lines.length,
              modifiedStartLineNumber: 1,
              modifiedEndLineNumber: 1,
              charChanges: void 0
            }]
          };
          const e = b9u(this.original, this.modified, this.continueLineDiff, this.shouldMakePrettyDiff),
            t = e.changes,
            n = e.quitEarly;
          if (this.shouldIgnoreTrimWhitespace) {
            const o = [];
            for (let a = 0, c = t.length; a < c; a++) o.push(GHi.createFromDiffResult(this.shouldIgnoreTrimWhitespace, t[a], this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges));
            return {
              quitEarly: n,
              changes: o
            };
          }
          const i = [];
          let r = 0,
            s = 0;
          for (let o = -1, a = t.length; o < a; o++) {
            const c = o + 1 < a ? t[o + 1] : null,
              l = c ? c.originalStart : this.originalLines.length,
              u = c ? c.modifiedStart : this.modifiedLines.length;
            for (; r < l && s < u;) {
              const h = this.originalLines[r],
                p = this.modifiedLines[s];
              if (h !== p) {
                {
                  let g = WXs(h, 1),
                    f = WXs(p, 1);
                  for (; g > 1 && f > 1;) {
                    const v = h.charCodeAt(g - 2),
                      b = p.charCodeAt(f - 2);
                    if (v !== b) break;
                    g--, f--;
                  }
                  (g > 1 || f > 1) && this._pushTrimWhitespaceCharChange(i, r + 1, 1, g, s + 1, 1, f);
                }
                {
                  let g = GXs(h, 1),
                    f = GXs(p, 1);
                  const v = h.length + 1,
                    b = p.length + 1;
                  for (; g < v && f < b;) {
                    const y = h.charCodeAt(g - 1),
                      w = h.charCodeAt(f - 1);
                    if (y !== w) break;
                    g++, f++;
                  }
                  (g < v || f < b) && this._pushTrimWhitespaceCharChange(i, r + 1, g, v, s + 1, f, b);
                }
              }
              r++, s++;
            }
            c && (i.push(GHi.createFromDiffResult(this.shouldIgnoreTrimWhitespace, c, this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges)), r += c.originalLength, s += c.modifiedLength);
          }
          return {
            quitEarly: n,
            changes: i
          };
        }
        _pushTrimWhitespaceCharChange(e, t, n, i, r, s, o) {
          if (this._mergeTrimWhitespaceCharChange(e, t, n, i, r, s, o)) return;
          let a;
          this.shouldComputeCharChanges && (a = [new DLn(t, n, t, i, r, s, r, o)]), e.push(new GHi(t, t, r, r, a));
        }
        _mergeTrimWhitespaceCharChange(e, t, n, i, r, s, o) {
          const a = e.length;
          if (a === 0) return !1;
          const c = e[a - 1];
          return c.originalEndLineNumber === 0 || c.modifiedEndLineNumber === 0 ? !1 : c.originalEndLineNumber === t && c.modifiedEndLineNumber === r ? (this.shouldComputeCharChanges && c.charChanges && c.charChanges.push(new DLn(t, n, t, i, r, s, r, o)), !0) : c.originalEndLineNumber + 1 === t && c.modifiedEndLineNumber + 1 === r ? (c.originalEndLineNumber = t, c.modifiedEndLineNumber = r, this.shouldComputeCharChanges && c.charChanges && c.charChanges.push(new DLn(t, n, t, i, r, s, r, o)), !0) : !1;
        }
      };
    }
  }),
  pte,
  rwt = W({
    "linesDiffComputers.js"() {
      "use strict";

      I(), C9u(), Pds(), pte = {
        getLegacy: () => new k9u(),
        getDefault: () => new a1i()
      };
    }
  });
function w1(e, t, n, i, r) {
  if (i === Mg.PULL_REQUEST) return ["codicon-git-pull-request", "predefined-file-icon"];
  if (Ft.isThemeIcon(r)) return [`codicon-${r.id}`, "predefined-file-icon"];
  if (Ae.isUri(r)) return [];
  const s = i === Mg.ROOT_FOLDER ? ["rootfolder-icon"] : i === Mg.FOLDER ? ["folder-icon"] : ["file-icon"];
  if (n) {
    let o;
    if (n.scheme === ft.data) o = QKe.parseMetaData(n).get(QKe.META_DATA_LABEL);else {
      const a = n.path.match(T9u);
      a ? (o = zWt(a[2].toLowerCase()), a[1] && s.push(`${zWt(a[1].toLowerCase())}-name-dir-icon`)) : o = zWt(n.authority.toLowerCase());
    }
    if (i === Mg.ROOT_FOLDER) s.push(`${o}-root-name-folder-icon`);else if (i === Mg.FOLDER) s.push(`${o}-name-folder-icon`);else {
      if (o) {
        if (s.push(`${o}-name-file-icon`), s.push("name-file-icon"), o.length <= 255) {
          const c = o.split(".");
          for (let l = 1; l < c.length; l++) s.push(`${c.slice(l).join(".")}-ext-file-icon`);
        }
        s.push("ext-file-icon");
      }
      let a = k7v(e, t, n);
      a && a.startsWith("worktree-") && (a = a.substring(9)), a && s.push(`${zWt(a)}-lang-file-icon`);
    }
  }
  return n && w7v(n) && s.push("plan-file-icon"), s;
}
function qWt(e) {
  return ["file-icon", `${zWt(e)}-lang-file-icon`];
}
function k7v(e, t, n) {
  if (!n) return null;
  let i = null;
  if (n.scheme === ft.data) {
    const s = QKe.parseMetaData(n).get(QKe.META_DATA_MIME);
    s && (i = t.getLanguageIdByMimeType(s));
  } else {
    if (n.scheme === ft.aiChat) return "cursor-ai";
    {
      const r = e.getModel(n);
      r && (i = r.getLanguageId());
    }
  }
  return i && i !== ky ? i : t.guessLanguageIdByFilepathOrFirstLine(n);
}
function zWt(e) {
  return e.replace(/[\s]/g, "/");
}
function w7v(e) {
  return !!(e.scheme === ft.cursorPlan || e.path.toLowerCase().endsWith(".plan.md"));
}
var T9u,
  VD = W({
    "getIconClasses.js"() {
      "use strict";

      I(), hi(), Ui(), Qt(), jT(), Wi(), Ar(), T9u = /(?:\/|^)(?:([^\/]+)\/)?([^\/]+)$/;
    }
  }),
  C7v = W({
    "ghostTextView.css"() {}
  });
function T7v(e, t, n) {
  const i = [],
    r = [];
  function s(u, h) {
    if (r.length > 0) {
      const p = r[r.length - 1];
      h && p.decorations.push(new XW(p.content.length + 1, p.content.length + 1 + u[0].line.length, h, 0)), p.content += u[0].line, u = u.slice(1);
    }
    for (const p of u) r.push({
      content: p.line,
      decorations: h ? [new XW(1, p.line.length + 1, h, 0), ...p.lineDecorations] : [...p.lineDecorations]
    });
  }
  const o = t.getLineContent(e.lineNumber);
  let a,
    c = 0;
  for (const u of e.parts) {
    let h = u.lines;
    a === void 0 ? (i.push({
      column: u.column,
      text: h[0].line,
      preview: u.preview,
      lineDecorations: h[0].lineDecorations
    }), h = h.slice(1)) : s([{
      line: o.substring(c, u.column - 1),
      lineDecorations: []
    }], void 0), h.length > 0 && (s(h, n), a === void 0 && u.column <= o.length && (a = u.column)), c = u.column - 1;
  }
  a !== void 0 && s([{
    line: o.substring(c),
    lineDecorations: []
  }], void 0);
  const l = a !== void 0 ? new g9u(a, o.length + 1) : void 0;
  return {
    inlineTexts: i,
    additionalLines: r,
    hiddenRange: l
  };
}
function E9u(e) {
  return cu(e) && e.classList.contains(KXs);
}
function E7v(e, t, n, i, r) {
  const s = i.get(33),
    o = i.get(122),
    a = "none",
    c = i.get(99),
    l = i.get(53),
    u = i.get(52),
    h = i.get(68);
  let p = "suggest-preview-text";
  r && (p += " clickable");
  const g = new Jfe(1e4);
  g.appendString(`<div class="${p}">`);
  for (let b = 0, y = n.length; b < y; b++) {
    const w = n[b],
      E = w.content;
    g.appendString('<div class="view-line'), g.appendString('" style="top:'), g.appendString(String(b * h)), g.appendString('px;width:1000000px;">');
    const x = E.getLineContent(),
      A = tgt(x),
      M = jKe(x);
    Lft(new nXe(u.isMonospace && !s, u.canUseHalfwidthRightwardsArrow, x, !1, A, M, 0, E, w.decorations.slice(), t, 0, u.spaceWidth, u.middotWidth, u.wsmiddotWidth, o, a, c, l !== H9e.OFF, null), g), g.appendString("</div>");
  }
  g.appendString("</div>"), v2(e, u);
  const f = g.build(),
    v = PLn ? PLn.createHTML(f) : f;
  e.innerHTML = v;
}
function I7v(e, t, n, i, r = !1, s = "view-line") {
  const o = i.get(33),
    a = i.get(122),
    c = "none",
    l = i.get(99),
    u = i.get(53),
    h = i.get(52),
    p = i.get(68),
    g = new Jfe(1e4);
  g.appendString('<div class="suggest-preview-text">');
  for (let b = 0, y = n.length; b < y; b++) {
    const w = n[b],
      E = w.content;
    if (r && E === "") {
      g.appendString("<br>");
      continue;
    }
    g.appendString('<div class="' + s), g.appendString('" style="top:'), g.appendString(String(b * p)), r ? g.appendString('px;">') : g.appendString('px;width:1000000px;">');
    const x = tgt(E),
      A = jKe(E);
    Lft(new nXe(h.isMonospace && !o, h.canUseHalfwidthRightwardsArrow, E, !1, x, A, 0, w.lineTokens, w.decorations, t, 0, h.spaceWidth, h.middotWidth, h.wsmiddotWidth, a, c, l, u !== H9e.OFF, null), g), g.appendString("</div>");
  }
  g.appendString("</div>"), v2(e, h);
  const f = g.build(),
    v = PLn ? PLn.createHTML(f) : f;
  e.innerHTML = v;
}