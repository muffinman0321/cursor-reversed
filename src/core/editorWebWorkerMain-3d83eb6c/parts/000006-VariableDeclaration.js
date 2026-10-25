var Debug = class {
    static Assert(t, e) {
      if (!t) throw new Error(e);
    }
  },
  MyArray = class {
    static Copy(t, e, n, r, i) {
      for (let s = 0; s < i; s++) n[r + s] = t[e + s];
    }
    static Copy2(t, e, n, r, i) {
      for (let s = 0; s < i; s++) n[r + s] = t[e + s];
    }
  },
  DiffChangeHelper = class {
    constructor() {
      this.m_changes = [], this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824, this.m_originalCount = 0, this.m_modifiedCount = 0;
    }
    MarkNextChange() {
      (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.m_changes.push(new DiffChange(this.m_originalStart, this.m_originalCount, this.m_modifiedStart, this.m_modifiedCount)), this.m_originalCount = 0, this.m_modifiedCount = 0, this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824;
    }
    AddOriginalElement(t, e) {
      this.m_originalStart = Math.min(this.m_originalStart, t), this.m_modifiedStart = Math.min(this.m_modifiedStart, e), this.m_originalCount++;
    }
    AddModifiedElement(t, e) {
      this.m_originalStart = Math.min(this.m_originalStart, t), this.m_modifiedStart = Math.min(this.m_modifiedStart, e), this.m_modifiedCount++;
    }
    getChanges() {
      return (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.MarkNextChange(), this.m_changes;
    }
    getReverseChanges() {
      return (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.MarkNextChange(), this.m_changes.reverse(), this.m_changes;
    }
  },
  LcsDiff = class z {
    constructor(e, n, r = null) {
      this.ContinueProcessingPredicate = r, this._originalSequence = e, this._modifiedSequence = n;
      const [i, s, o] = z._getElements(e),
        [a, u, l] = z._getElements(n);
      this._hasStrings = o && l, this._originalStringElements = i, this._originalElementsOrHash = s, this._modifiedStringElements = a, this._modifiedElementsOrHash = u, this.m_forwardHistory = [], this.m_reverseHistory = [];
    }
    static _isStringArray(e) {
      return e.length > 0 && typeof e[0] == "string";
    }
    static _getElements(e) {
      const n = e.getElements();
      if (z._isStringArray(n)) {
        const r = new Int32Array(n.length);
        for (let i = 0, s = n.length; i < s; i++) r[i] = stringHash(n[i], 0);
        return [n, r, !0];
      }
      return n instanceof Int32Array ? [[], n, !1] : [[], new Int32Array(n), !1];
    }
    ElementsAreEqual(e, n) {
      return this._originalElementsOrHash[e] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[e] === this._modifiedStringElements[n] : !0;
    }
    ElementsAreStrictEqual(e, n) {
      if (!this.ElementsAreEqual(e, n)) return !1;
      const r = z._getStrictElement(this._originalSequence, e),
        i = z._getStrictElement(this._modifiedSequence, n);
      return r === i;
    }
    static _getStrictElement(e, n) {
      return typeof e.getStrictElement == "function" ? e.getStrictElement(n) : null;
    }
    OriginalElementsAreEqual(e, n) {
      return this._originalElementsOrHash[e] !== this._originalElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[e] === this._originalStringElements[n] : !0;
    }
    ModifiedElementsAreEqual(e, n) {
      return this._modifiedElementsOrHash[e] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._modifiedStringElements[e] === this._modifiedStringElements[n] : !0;
    }
    ComputeDiff(e) {
      return this._ComputeDiff(0, this._originalElementsOrHash.length - 1, 0, this._modifiedElementsOrHash.length - 1, e);
    }
    _ComputeDiff(e, n, r, i, s) {
      const o = [!1];
      let a = this.ComputeDiffRecursive(e, n, r, i, o);
      return s && (a = this.PrettifyChanges(a)), {
        quitEarly: o[0],
        changes: a
      };
    }
    ComputeDiffRecursive(e, n, r, i, s) {
      for (s[0] = !1; e <= n && r <= i && this.ElementsAreEqual(e, r);) e++, r++;
      for (; n >= e && i >= r && this.ElementsAreEqual(n, i);) n--, i--;
      if (e > n || r > i) {
        let c;
        return r <= i ? (Debug.Assert(e === n + 1, "originalStart should only be one more than originalEnd"), c = [new DiffChange(e, 0, r, i - r + 1)]) : e <= n ? (Debug.Assert(r === i + 1, "modifiedStart should only be one more than modifiedEnd"), c = [new DiffChange(e, n - e + 1, r, 0)]) : (Debug.Assert(e === n + 1, "originalStart should only be one more than originalEnd"), Debug.Assert(r === i + 1, "modifiedStart should only be one more than modifiedEnd"), c = []), c;
      }
      const o = [0],
        a = [0],
        u = this.ComputeRecursionPoint(e, n, r, i, o, a, s),
        l = o[0],
        f = a[0];
      if (u !== null) return u;
      if (!s[0]) {
        const c = this.ComputeDiffRecursive(e, l, r, f, s);
        let m = [];
        return s[0] ? m = [new DiffChange(l + 1, n - (l + 1) + 1, f + 1, i - (f + 1) + 1)] : m = this.ComputeDiffRecursive(l + 1, n, f + 1, i, s), this.ConcatenateChanges(c, m);
      }
      return [new DiffChange(e, n - e + 1, r, i - r + 1)];
    }
    WALKTRACE(e, n, r, i, s, o, a, u, l, f, c, m, h, g, p, E, d, w) {
      let b = null,
        N = null,
        _ = new DiffChangeHelper(),
        v = n,
        S = r,
        L = h[0] - E[0] - i,
        y = -1073741824,
        D = this.m_forwardHistory.length - 1;
      do {
        const x = L + e;
        x === v || x < S && l[x - 1] < l[x + 1] ? (c = l[x + 1], g = c - L - i, c < y && _.MarkNextChange(), y = c, _.AddModifiedElement(c + 1, g), L = x + 1 - e) : (c = l[x - 1] + 1, g = c - L - i, c < y && _.MarkNextChange(), y = c - 1, _.AddOriginalElement(c, g + 1), L = x - 1 - e), D >= 0 && (l = this.m_forwardHistory[D], e = l[0], v = 1, S = l.length - 1);
      } while (--D >= -1);
      if (b = _.getReverseChanges(), w[0]) {
        let x = h[0] + 1,
          k = E[0] + 1;
        if (b !== null && b.length > 0) {
          const G = b[b.length - 1];
          x = Math.max(x, G.getOriginalEnd()), k = Math.max(k, G.getModifiedEnd());
        }
        N = [new DiffChange(x, m - x + 1, k, p - k + 1)];
      } else {
        _ = new DiffChangeHelper(), v = o, S = a, L = h[0] - E[0] - u, y = 1073741824, D = d ? this.m_reverseHistory.length - 1 : this.m_reverseHistory.length - 2;
        do {
          const x = L + s;
          x === v || x < S && f[x - 1] >= f[x + 1] ? (c = f[x + 1] - 1, g = c - L - u, c > y && _.MarkNextChange(), y = c + 1, _.AddOriginalElement(c + 1, g + 1), L = x + 1 - s) : (c = f[x - 1], g = c - L - u, c > y && _.MarkNextChange(), y = c, _.AddModifiedElement(c + 1, g + 1), L = x - 1 - s), D >= 0 && (f = this.m_reverseHistory[D], s = f[0], v = 1, S = f.length - 1);
        } while (--D >= -1);
        N = _.getChanges();
      }
      return this.ConcatenateChanges(b, N);
    }
    ComputeRecursionPoint(e, n, r, i, s, o, a) {
      let u = 0,
        l = 0,
        f = 0,
        c = 0,
        m = 0,
        h = 0;
      e--, r--, s[0] = 0, o[0] = 0, this.m_forwardHistory = [], this.m_reverseHistory = [];
      const g = n - e + (i - r),
        p = g + 1,
        E = new Int32Array(p),
        d = new Int32Array(p),
        w = i - r,
        b = n - e,
        N = e - r,
        _ = n - i,
        S = (b - w) % 2 === 0;
      E[w] = e, d[b] = n, a[0] = !1;
      for (let L = 1; L <= g / 2 + 1; L++) {
        let y = 0,
          D = 0;
        f = this.ClipDiagonalBound(w - L, L, w, p), c = this.ClipDiagonalBound(w + L, L, w, p);
        for (let k = f; k <= c; k += 2) {
          k === f || k < c && E[k - 1] < E[k + 1] ? u = E[k + 1] : u = E[k - 1] + 1, l = u - (k - w) - N;
          const G = u;
          for (; u < n && l < i && this.ElementsAreEqual(u + 1, l + 1);) u++, l++;
          if (E[k] = u, u + l > y + D && (y = u, D = l), !S && Math.abs(k - b) <= L - 1 && u >= d[k]) return s[0] = u, o[0] = l, G <= d[k] && L <= 1448 ? this.WALKTRACE(w, f, c, N, b, m, h, _, E, d, u, n, s, l, i, o, S, a) : null;
        }
        const x = (y - e + (D - r) - L) / 2;
        if (this.ContinueProcessingPredicate !== null && !this.ContinueProcessingPredicate(y, x)) return a[0] = !0, s[0] = y, o[0] = D, x > 0 && L <= 1448 ? this.WALKTRACE(w, f, c, N, b, m, h, _, E, d, u, n, s, l, i, o, S, a) : (e++, r++, [new DiffChange(e, n - e + 1, r, i - r + 1)]);
        m = this.ClipDiagonalBound(b - L, L, b, p), h = this.ClipDiagonalBound(b + L, L, b, p);
        for (let k = m; k <= h; k += 2) {
          k === m || k < h && d[k - 1] >= d[k + 1] ? u = d[k + 1] - 1 : u = d[k - 1], l = u - (k - b) - _;
          const G = u;
          for (; u > e && l > r && this.ElementsAreEqual(u, l);) u--, l--;
          if (d[k] = u, S && Math.abs(k - w) <= L && u <= E[k]) return s[0] = u, o[0] = l, G >= E[k] && L <= 1448 ? this.WALKTRACE(w, f, c, N, b, m, h, _, E, d, u, n, s, l, i, o, S, a) : null;
        }
        if (L <= 1447) {
          let k = new Int32Array(c - f + 2);
          k[0] = w - f + 1, MyArray.Copy2(E, f, k, 1, c - f + 1), this.m_forwardHistory.push(k), k = new Int32Array(h - m + 2), k[0] = b - m + 1, MyArray.Copy2(d, m, k, 1, h - m + 1), this.m_reverseHistory.push(k);
        }
      }
      return this.WALKTRACE(w, f, c, N, b, m, h, _, E, d, u, n, s, l, i, o, S, a);
    }
    PrettifyChanges(e) {
      for (let n = 0; n < e.length; n++) {
        const r = e[n],
          i = n < e.length - 1 ? e[n + 1].originalStart : this._originalElementsOrHash.length,
          s = n < e.length - 1 ? e[n + 1].modifiedStart : this._modifiedElementsOrHash.length,
          o = r.originalLength > 0,
          a = r.modifiedLength > 0;
        for (; r.originalStart + r.originalLength < i && r.modifiedStart + r.modifiedLength < s && (!o || this.OriginalElementsAreEqual(r.originalStart, r.originalStart + r.originalLength)) && (!a || this.ModifiedElementsAreEqual(r.modifiedStart, r.modifiedStart + r.modifiedLength));) {
          const l = this.ElementsAreStrictEqual(r.originalStart, r.modifiedStart);
          if (this.ElementsAreStrictEqual(r.originalStart + r.originalLength, r.modifiedStart + r.modifiedLength) && !l) break;
          r.originalStart++, r.modifiedStart++;
        }
        const u = [null];
        if (n < e.length - 1 && this.ChangesOverlap(e[n], e[n + 1], u)) {
          e[n] = u[0], e.splice(n + 1, 1), n--;
          continue;
        }
      }
      for (let n = e.length - 1; n >= 0; n--) {
        const r = e[n];
        let i = 0,
          s = 0;
        if (n > 0) {
          const c = e[n - 1];
          i = c.originalStart + c.originalLength, s = c.modifiedStart + c.modifiedLength;
        }
        const o = r.originalLength > 0,
          a = r.modifiedLength > 0;
        let u = 0,
          l = this._boundaryScore(r.originalStart, r.originalLength, r.modifiedStart, r.modifiedLength);
        for (let c = 1;; c++) {
          const m = r.originalStart - c,
            h = r.modifiedStart - c;
          if (m < i || h < s || o && !this.OriginalElementsAreEqual(m, m + r.originalLength) || a && !this.ModifiedElementsAreEqual(h, h + r.modifiedLength)) break;
          const p = (m === i && h === s ? 5 : 0) + this._boundaryScore(m, r.originalLength, h, r.modifiedLength);
          p > l && (l = p, u = c);
        }
        r.originalStart -= u, r.modifiedStart -= u;
        const f = [null];
        if (n > 0 && this.ChangesOverlap(e[n - 1], e[n], f)) {
          e[n - 1] = f[0], e.splice(n, 1), n++;
          continue;
        }
      }
      if (this._hasStrings) for (let n = 1, r = e.length; n < r; n++) {
        const i = e[n - 1],
          s = e[n],
          o = s.originalStart - i.originalStart - i.originalLength,
          a = i.originalStart,
          u = s.originalStart + s.originalLength,
          l = u - a,
          f = i.modifiedStart,
          c = s.modifiedStart + s.modifiedLength,
          m = c - f;
        if (o < 5 && l < 20 && m < 20) {
          const h = this._findBetterContiguousSequence(a, l, f, m, o);
          if (h) {
            const [g, p] = h;
            (g !== i.originalStart + i.originalLength || p !== i.modifiedStart + i.modifiedLength) && (i.originalLength = g - i.originalStart, i.modifiedLength = p - i.modifiedStart, s.originalStart = g + o, s.modifiedStart = p + o, s.originalLength = u - s.originalStart, s.modifiedLength = c - s.modifiedStart);
          }
        }
      }
      return e;
    }
    _findBetterContiguousSequence(e, n, r, i, s) {
      if (n < s || i < s) return null;
      const o = e + n - s + 1,
        a = r + i - s + 1;
      let u = 0,
        l = 0,
        f = 0;
      for (let c = e; c < o; c++) for (let m = r; m < a; m++) {
        const h = this._contiguousSequenceScore(c, m, s);
        h > 0 && h > u && (u = h, l = c, f = m);
      }
      return u > 0 ? [l, f] : null;
    }
    _contiguousSequenceScore(e, n, r) {
      let i = 0;
      for (let s = 0; s < r; s++) {
        if (!this.ElementsAreEqual(e + s, n + s)) return 0;
        i += this._originalStringElements[e + s].length;
      }
      return i;
    }
    _OriginalIsBoundary(e) {
      return e <= 0 || e >= this._originalElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._originalStringElements[e]);
    }
    _OriginalRegionIsBoundary(e, n) {
      if (this._OriginalIsBoundary(e) || this._OriginalIsBoundary(e - 1)) return !0;
      if (n > 0) {
        const r = e + n;
        if (this._OriginalIsBoundary(r - 1) || this._OriginalIsBoundary(r)) return !0;
      }
      return !1;
    }
    _ModifiedIsBoundary(e) {
      return e <= 0 || e >= this._modifiedElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._modifiedStringElements[e]);
    }
    _ModifiedRegionIsBoundary(e, n) {
      if (this._ModifiedIsBoundary(e) || this._ModifiedIsBoundary(e - 1)) return !0;
      if (n > 0) {
        const r = e + n;
        if (this._ModifiedIsBoundary(r - 1) || this._ModifiedIsBoundary(r)) return !0;
      }
      return !1;
    }
    _boundaryScore(e, n, r, i) {
      const s = this._OriginalRegionIsBoundary(e, n) ? 1 : 0,
        o = this._ModifiedRegionIsBoundary(r, i) ? 1 : 0;
      return s + o;
    }
    ConcatenateChanges(e, n) {
      const r = [];
      if (e.length === 0 || n.length === 0) return n.length > 0 ? n : e;
      if (this.ChangesOverlap(e[e.length - 1], n[0], r)) {
        const i = new Array(e.length + n.length - 1);
        return MyArray.Copy(e, 0, i, 0, e.length - 1), i[e.length - 1] = r[0], MyArray.Copy(n, 1, i, e.length, n.length - 1), i;
      } else {
        const i = new Array(e.length + n.length);
        return MyArray.Copy(e, 0, i, 0, e.length), MyArray.Copy(n, 0, i, e.length, n.length), i;
      }
    }
    ChangesOverlap(e, n, r) {
      if (Debug.Assert(e.originalStart <= n.originalStart, "Left change is not less than or equal to right change"), Debug.Assert(e.modifiedStart <= n.modifiedStart, "Left change is not less than or equal to right change"), e.originalStart + e.originalLength >= n.originalStart || e.modifiedStart + e.modifiedLength >= n.modifiedStart) {
        const i = e.originalStart;
        let s = e.originalLength;
        const o = e.modifiedStart;
        let a = e.modifiedLength;
        return e.originalStart + e.originalLength >= n.originalStart && (s = n.originalStart + n.originalLength - e.originalStart), e.modifiedStart + e.modifiedLength >= n.modifiedStart && (a = n.modifiedStart + n.modifiedLength - e.modifiedStart), r[0] = new DiffChange(i, s, o, a), !0;
      } else return r[0] = null, !1;
    }
    ClipDiagonalBound(e, n, r, i) {
      if (e >= 0 && e < i) return e;
      const s = r,
        o = i - r - 1,
        a = n % 2 === 0;
      if (e < 0) {
        const u = s % 2 === 0;
        return a === u ? 0 : 1;
      } else {
        const u = o % 2 === 0;
        return a === u ? i - 1 : i - 2;
      }
    }
  },
  precomputedEqualityArray = new Uint32Array(65536),
  Position = class H {
    constructor(e, n) {
      this.lineNumber = e, this.column = n;
    }
    with(e = this.lineNumber, n = this.column) {
      return e === this.lineNumber && n === this.column ? this : new H(e, n);
    }
    delta(e = 0, n = 0) {
      return this.with(Math.max(1, this.lineNumber + e), Math.max(1, this.column + n));
    }
    equals(e) {
      return H.equals(this, e);
    }
    static equals(e, n) {
      return !e && !n ? !0 : !!e && !!n && e.lineNumber === n.lineNumber && e.column === n.column;
    }
    isBefore(e) {
      return H.isBefore(this, e);
    }
    static isBefore(e, n) {
      return e.lineNumber < n.lineNumber ? !0 : n.lineNumber < e.lineNumber ? !1 : e.column < n.column;
    }
    isBeforeOrEqual(e) {
      return H.isBeforeOrEqual(this, e);
    }
    static isBeforeOrEqual(e, n) {
      return e.lineNumber < n.lineNumber ? !0 : n.lineNumber < e.lineNumber ? !1 : e.column <= n.column;
    }
    static compare(e, n) {
      const r = e.lineNumber | 0,
        i = n.lineNumber | 0;
      if (r === i) {
        const s = e.column | 0,
          o = n.column | 0;
        return s - o;
      }
      return r - i;
    }
    clone() {
      return new H(this.lineNumber, this.column);
    }
    toString() {
      return "(" + this.lineNumber + "," + this.column + ")";
    }
    static lift(e) {
      return new H(e.lineNumber, e.column);
    }
    static isIPosition(e) {
      return e && typeof e.lineNumber == "number" && typeof e.column == "number";
    }
    toJSON() {
      return {
        lineNumber: this.lineNumber,
        column: this.column
      };
    }
  },
  Range = class M {
    constructor(e, n, r, i) {
      let s, o, a, u;
      e == null || typeof e == "number" || Number.isNaN(e) ? (s = e, o = n, a = r, u = i) : "startLineNumber" in e && "startColumn" in e ? (s = e.startLineNumber, o = e.startColumn, a = e.endLineNumber, u = e.endColumn) : (s = e.startLineNumber, o = 1, a = e.endLineNumberExclusive, u = 1), s > a || s === a && o > u ? (this.startLineNumber = a, this.startColumn = u, this.endLineNumber = s, this.endColumn = o) : (this.startLineNumber = s, this.startColumn = o, this.endLineNumber = a, this.endColumn = u);
    }
    asIRange() {
      return {
        startLineNumber: this.startLineNumber,
        startColumn: this.startColumn,
        endLineNumber: this.endLineNumber,
        endColumn: this.endColumn
      };
    }
    isEmpty() {
      return M.isEmpty(this);
    }
    static isEmpty(e) {
      return e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn;
    }
    containsPosition(e) {
      return M.containsPosition(this, e);
    }
    static containsPosition(e, n) {
      return !(n.lineNumber < e.startLineNumber || n.lineNumber > e.endLineNumber || n.lineNumber === e.startLineNumber && n.column < e.startColumn || n.lineNumber === e.endLineNumber && n.column > e.endColumn);
    }
    static strictContainsPosition(e, n) {
      return !(n.lineNumber < e.startLineNumber || n.lineNumber > e.endLineNumber || n.lineNumber === e.startLineNumber && n.column <= e.startColumn || n.lineNumber === e.endLineNumber && n.column >= e.endColumn);
    }
    containsRange(e) {
      return M.containsRange(this, e);
    }
    static containsRange(e, n) {
      return !(n.startLineNumber < e.startLineNumber || n.endLineNumber < e.startLineNumber || n.startLineNumber > e.endLineNumber || n.endLineNumber > e.endLineNumber || n.startLineNumber === e.startLineNumber && n.startColumn < e.startColumn || n.endLineNumber === e.endLineNumber && n.endColumn > e.endColumn);
    }
    strictContainsRange(e) {
      return M.strictContainsRange(this, e);
    }
    static strictContainsRange(e, n) {
      return !(n.startLineNumber < e.startLineNumber || n.endLineNumber < e.startLineNumber || n.startLineNumber > e.endLineNumber || n.endLineNumber > e.endLineNumber || n.startLineNumber === e.startLineNumber && n.startColumn <= e.startColumn || n.endLineNumber === e.endLineNumber && n.endColumn >= e.endColumn);
    }
    plusRange(e) {
      return M.plusRange(this, e);
    }
    static getRangeAbove(e, n) {
      const r = Math.max(e.startLineNumber - n, 1),
        i = e.startLineNumber;
      return new M(r, e.startColumn, i, e.startColumn);
    }
    static getRangeOnBelow(e, n, r) {
      const i = e.endLineNumber,
        s = Math.min(e.endLineNumber + n, r);
      return new M(i, e.endColumn, s, e.endColumn);
    }
    static getExtendedRange(e, n, r) {
      const i = Math.max(e.startLineNumber - n, 0),
        s = Math.min(e.endLineNumber + n, r);
      return new M(i, e.startColumn, s, e.endColumn);
    }
    static plusRange(e, n) {
      let r, i, s, o;
      return n.startLineNumber < e.startLineNumber ? (r = n.startLineNumber, i = n.startColumn) : n.startLineNumber === e.startLineNumber ? (r = n.startLineNumber, i = Math.min(n.startColumn, e.startColumn)) : (r = e.startLineNumber, i = e.startColumn), n.endLineNumber > e.endLineNumber ? (s = n.endLineNumber, o = n.endColumn) : n.endLineNumber === e.endLineNumber ? (s = n.endLineNumber, o = Math.max(n.endColumn, e.endColumn)) : (s = e.endLineNumber, o = e.endColumn), new M(r, i, s, o);
    }
    intersectRanges(e) {
      return M.intersectRanges(this, e);
    }
    static intersectRanges(e, n) {
      let r = e.startLineNumber,
        i = e.startColumn,
        s = e.endLineNumber,
        o = e.endColumn;
      const a = n.startLineNumber,
        u = n.startColumn,
        l = n.endLineNumber,
        f = n.endColumn;
      return r < a ? (r = a, i = u) : r === a && (i = Math.max(i, u)), s > l ? (s = l, o = f) : s === l && (o = Math.min(o, f)), r > s || r === s && i > o ? null : new M(r, i, s, o);
    }
    static inverseEditRange(e, n) {
      return {
        startLineNumber: e.startLineNumber,
        startColumn: e.startColumn,
        endLineNumber: e.startLineNumber + n.split(`
`).length - 1,
        endColumn: n.lastIndexOf(`
`) === -1 ? e.startColumn + n.length : n.length - n.lastIndexOf(`
`)
      };
    }
    whereIs(e) {
      return e.endLineNumber < this.startLineNumber || e.endLineNumber === this.startLineNumber && e.endColumn <= this.startColumn ? "before" : e.startLineNumber > this.endLineNumber || e.startLineNumber === this.endLineNumber && e.startColumn >= this.endColumn ? "after" : "overlapping";
    }
    static rangeAfterEdit(e, n) {
      const r = M.lift(e).whereIs(n.range);
      switch (r) {
        case "overlapping":
          throw new Error("Range is overlapping. The range after edit is ambiguous.");
        case "after":
          return e;
        case "before":
          {
            const i = n.text.split(`
`).length - 1 - (n.range.endLineNumber - n.range.startLineNumber);
            if (n.range.endLineNumber < e.startLineNumber) return {
              startLineNumber: e.startLineNumber + i,
              startColumn: e.startColumn,
              endLineNumber: e.endLineNumber + i,
              endColumn: e.endColumn
            };
            {
              const s = n.text.lastIndexOf(`
`) === -1 ? n.text.length : n.text.length - n.text.lastIndexOf(`
`) - 1,
                o = n.range.startLineNumber === n.range.endLineNumber ? n.range.endColumn - n.range.startColumn : n.range.endColumn - 1,
                a = s - o;
              return {
                startLineNumber: e.startLineNumber + i,
                startColumn: e.startColumn + a,
                endLineNumber: e.endLineNumber + i,
                endColumn: e.startLineNumber === e.endLineNumber ? e.endColumn + a : e.endColumn
              };
            }
          }
        default:
          {
            const i = r;
            return e;
          }
      }
    }
    equalsRange(e) {
      return M.equalsRange(this, e);
    }
    static equalsRange(e, n) {
      return !e && !n ? !0 : !!e && !!n && e.startLineNumber === n.startLineNumber && e.startColumn === n.startColumn && e.endLineNumber === n.endLineNumber && e.endColumn === n.endColumn;
    }
    getEndPosition() {
      return M.getEndPosition(this);
    }
    static getEndPosition(e) {
      return new Position(e.endLineNumber, e.endColumn);
    }
    getStartPosition() {
      return M.getStartPosition(this);
    }
    static getStartPosition(e) {
      return new Position(e.startLineNumber, e.startColumn);
    }
    toString() {
      return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
    }
    setEndPosition(e, n) {
      return new M(this.startLineNumber, this.startColumn, e, n);
    }
    setStartPosition(e, n) {
      return new M(e, n, this.endLineNumber, this.endColumn);
    }
    collapseToStart() {
      return M.collapseToStart(this);
    }
    static collapseToStart(e) {
      return new M(e.startLineNumber, e.startColumn, e.startLineNumber, e.startColumn);
    }
    collapseToEnd() {
      return M.collapseToEnd(this);
    }
    static collapseToEnd(e) {
      return new M(e.endLineNumber, e.endColumn, e.endLineNumber, e.endColumn);
    }
    delta(e) {
      return new M(this.startLineNumber + e, this.startColumn, this.endLineNumber + e, this.endColumn);
    }
    isSingleLine() {
      return this.startLineNumber === this.endLineNumber;
    }
    static fromPositions(e, n = e) {
      return new M(e.lineNumber, e.column, n.lineNumber, n.column);
    }
    static lift(e) {
      return e ? new M(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn) : null;
    }
    static isIRange(e) {
      return e && typeof e.startLineNumber == "number" && typeof e.startColumn == "number" && typeof e.endLineNumber == "number" && typeof e.endColumn == "number";
    }
    static areIntersectingOrTouching(e, n) {
      return !(e.endLineNumber < n.startLineNumber || e.endLineNumber === n.startLineNumber && e.endColumn < n.startColumn || n.endLineNumber < e.startLineNumber || n.endLineNumber === e.startLineNumber && n.endColumn < e.startColumn);
    }
    static areIntersecting(e, n) {
      return !(e.endLineNumber < n.startLineNumber || e.endLineNumber === n.startLineNumber && e.endColumn <= n.startColumn || n.endLineNumber < e.startLineNumber || n.endLineNumber === e.startLineNumber && n.endColumn <= e.startColumn);
    }
    static areOnlyIntersecting(e, n) {
      return !(e.endLineNumber < n.startLineNumber - 1 || e.endLineNumber === n.startLineNumber && e.endColumn < n.startColumn - 1 || n.endLineNumber < e.startLineNumber - 1 || n.endLineNumber === e.startLineNumber && n.endColumn < e.startColumn - 1);
    }
    static compareRangesUsingStarts(e, n) {
      if (e && n) {
        const s = e.startLineNumber | 0,
          o = n.startLineNumber | 0;
        if (s === o) {
          const a = e.startColumn | 0,
            u = n.startColumn | 0;
          if (a === u) {
            const l = e.endLineNumber | 0,
              f = n.endLineNumber | 0;
            if (l === f) {
              const c = e.endColumn | 0,
                m = n.endColumn | 0;
              return c - m;
            }
            return l - f;
          }
          return a - u;
        }
        return s - o;
      }
      return (e ? 1 : 0) - (n ? 1 : 0);
    }
    static compareRangesUsingEnds(e, n) {
      return e.endLineNumber === n.endLineNumber ? e.endColumn === n.endColumn ? e.startLineNumber === n.startLineNumber ? e.startColumn - n.startColumn : e.startLineNumber - n.startLineNumber : e.endColumn - n.endColumn : e.endLineNumber - n.endLineNumber;
    }
    static spansMultipleLines(e) {
      return e.endLineNumber > e.startLineNumber;
    }
    toJSON() {
      return this;
    }
  },
  CharCode = (t => (t[t.Null = 0] = "Null", t[t.Backspace = 8] = "Backspace", t[t.Tab = 9] = "Tab", t[t.LineFeed = 10] = "LineFeed", t[t.CarriageReturn = 13] = "CarriageReturn", t[t.Space = 32] = "Space", t[t.ExclamationMark = 33] = "ExclamationMark", t[t.DoubleQuote = 34] = "DoubleQuote", t[t.Hash = 35] = "Hash", t[t.DollarSign = 36] = "DollarSign", t[t.PercentSign = 37] = "PercentSign", t[t.Ampersand = 38] = "Ampersand", t[t.SingleQuote = 39] = "SingleQuote", t[t.OpenParen = 40] = "OpenParen", t[t.CloseParen = 41] = "CloseParen", t[t.Asterisk = 42] = "Asterisk", t[t.Plus = 43] = "Plus", t[t.Comma = 44] = "Comma", t[t.Dash = 45] = "Dash", t[t.Period = 46] = "Period", t[t.Slash = 47] = "Slash", t[t.Digit0 = 48] = "Digit0", t[t.Digit1 = 49] = "Digit1", t[t.Digit2 = 50] = "Digit2", t[t.Digit3 = 51] = "Digit3", t[t.Digit4 = 52] = "Digit4", t[t.Digit5 = 53] = "Digit5", t[t.Digit6 = 54] = "Digit6", t[t.Digit7 = 55] = "Digit7", t[t.Digit8 = 56] = "Digit8", t[t.Digit9 = 57] = "Digit9", t[t.Colon = 58] = "Colon", t[t.Semicolon = 59] = "Semicolon", t[t.LessThan = 60] = "LessThan", t[t.Equals = 61] = "Equals", t[t.GreaterThan = 62] = "GreaterThan", t[t.QuestionMark = 63] = "QuestionMark", t[t.AtSign = 64] = "AtSign", t[t.A = 65] = "A", t[t.B = 66] = "B", t[t.C = 67] = "C", t[t.D = 68] = "D", t[t.E = 69] = "E", t[t.F = 70] = "F", t[t.G = 71] = "G", t[t.H = 72] = "H", t[t.I = 73] = "I", t[t.J = 74] = "J", t[t.K = 75] = "K", t[t.L = 76] = "L", t[t.M = 77] = "M", t[t.N = 78] = "N", t[t.O = 79] = "O", t[t.P = 80] = "P", t[t.Q = 81] = "Q", t[t.R = 82] = "R", t[t.S = 83] = "S", t[t.T = 84] = "T", t[t.U = 85] = "U", t[t.V = 86] = "V", t[t.W = 87] = "W", t[t.X = 88] = "X", t[t.Y = 89] = "Y", t[t.Z = 90] = "Z", t[t.OpenSquareBracket = 91] = "OpenSquareBracket", t[t.Backslash = 92] = "Backslash", t[t.CloseSquareBracket = 93] = "CloseSquareBracket", t[t.Caret = 94] = "Caret", t[t.Underline = 95] = "Underline", t[t.BackTick = 96] = "BackTick", t[t.a = 97] = "a", t[t.b = 98] = "b", t[t.c = 99] = "c", t[t.d = 100] = "d", t[t.e = 101] = "e", t[t.f = 102] = "f", t[t.g = 103] = "g", t[t.h = 104] = "h", t[t.i = 105] = "i", t[t.j = 106] = "j", t[t.k = 107] = "k", t[t.l = 108] = "l", t[t.m = 109] = "m", t[t.n = 110] = "n", t[t.o = 111] = "o", t[t.p = 112] = "p", t[t.q = 113] = "q", t[t.r = 114] = "r", t[t.s = 115] = "s", t[t.t = 116] = "t", t[t.u = 117] = "u", t[t.v = 118] = "v", t[t.w = 119] = "w", t[t.x = 120] = "x", t[t.y = 121] = "y", t[t.z = 122] = "z", t[t.OpenCurlyBrace = 123] = "OpenCurlyBrace", t[t.Pipe = 124] = "Pipe", t[t.CloseCurlyBrace = 125] = "CloseCurlyBrace", t[t.Tilde = 126] = "Tilde", t[t.NoBreakSpace = 160] = "NoBreakSpace", t[t.U_Combining_Grave_Accent = 768] = "U_Combining_Grave_Accent", t[t.U_Combining_Acute_Accent = 769] = "U_Combining_Acute_Accent", t[t.U_Combining_Circumflex_Accent = 770] = "U_Combining_Circumflex_Accent", t[t.U_Combining_Tilde = 771] = "U_Combining_Tilde", t[t.U_Combining_Macron = 772] = "U_Combining_Macron", t[t.U_Combining_Overline = 773] = "U_Combining_Overline", t[t.U_Combining_Breve = 774] = "U_Combining_Breve", t[t.U_Combining_Dot_Above = 775] = "U_Combining_Dot_Above", t[t.U_Combining_Diaeresis = 776] = "U_Combining_Diaeresis", t[t.U_Combining_Hook_Above = 777] = "U_Combining_Hook_Above", t[t.U_Combining_Ring_Above = 778] = "U_Combining_Ring_Above", t[t.U_Combining_Double_Acute_Accent = 779] = "U_Combining_Double_Acute_Accent", t[t.U_Combining_Caron = 780] = "U_Combining_Caron", t[t.U_Combining_Vertical_Line_Above = 781] = "U_Combining_Vertical_Line_Above", t[t.U_Combining_Double_Vertical_Line_Above = 782] = "U_Combining_Double_Vertical_Line_Above", t[t.U_Combining_Double_Grave_Accent = 783] = "U_Combining_Double_Grave_Accent", t[t.U_Combining_Candrabindu = 784] = "U_Combining_Candrabindu", t[t.U_Combining_Inverted_Breve = 785] = "U_Combining_Inverted_Breve", t[t.U_Combining_Turned_Comma_Above = 786] = "U_Combining_Turned_Comma_Above", t[t.U_Combining_Comma_Above = 787] = "U_Combining_Comma_Above", t[t.U_Combining_Reversed_Comma_Above = 788] = "U_Combining_Reversed_Comma_Above", t[t.U_Combining_Comma_Above_Right = 789] = "U_Combining_Comma_Above_Right", t[t.U_Combining_Grave_Accent_Below = 790] = "U_Combining_Grave_Accent_Below", t[t.U_Combining_Acute_Accent_Below = 791] = "U_Combining_Acute_Accent_Below", t[t.U_Combining_Left_Tack_Below = 792] = "U_Combining_Left_Tack_Below", t[t.U_Combining_Right_Tack_Below = 793] = "U_Combining_Right_Tack_Below", t[t.U_Combining_Left_Angle_Above = 794] = "U_Combining_Left_Angle_Above", t[t.U_Combining_Horn = 795] = "U_Combining_Horn", t[t.U_Combining_Left_Half_Ring_Below = 796] = "U_Combining_Left_Half_Ring_Below", t[t.U_Combining_Up_Tack_Below = 797] = "U_Combining_Up_Tack_Below", t[t.U_Combining_Down_Tack_Below = 798] = "U_Combining_Down_Tack_Below", t[t.U_Combining_Plus_Sign_Below = 799] = "U_Combining_Plus_Sign_Below", t[t.U_Combining_Minus_Sign_Below = 800] = "U_Combining_Minus_Sign_Below", t[t.U_Combining_Palatalized_Hook_Below = 801] = "U_Combining_Palatalized_Hook_Below", t[t.U_Combining_Retroflex_Hook_Below = 802] = "U_Combining_Retroflex_Hook_Below", t[t.U_Combining_Dot_Below = 803] = "U_Combining_Dot_Below", t[t.U_Combining_Diaeresis_Below = 804] = "U_Combining_Diaeresis_Below", t[t.U_Combining_Ring_Below = 805] = "U_Combining_Ring_Below", t[t.U_Combining_Comma_Below = 806] = "U_Combining_Comma_Below", t[t.U_Combining_Cedilla = 807] = "U_Combining_Cedilla", t[t.U_Combining_Ogonek = 808] = "U_Combining_Ogonek", t[t.U_Combining_Vertical_Line_Below = 809] = "U_Combining_Vertical_Line_Below", t[t.U_Combining_Bridge_Below = 810] = "U_Combining_Bridge_Below", t[t.U_Combining_Inverted_Double_Arch_Below = 811] = "U_Combining_Inverted_Double_Arch_Below", t[t.U_Combining_Caron_Below = 812] = "U_Combining_Caron_Below", t[t.U_Combining_Circumflex_Accent_Below = 813] = "U_Combining_Circumflex_Accent_Below", t[t.U_Combining_Breve_Below = 814] = "U_Combining_Breve_Below", t[t.U_Combining_Inverted_Breve_Below = 815] = "U_Combining_Inverted_Breve_Below", t[t.U_Combining_Tilde_Below = 816] = "U_Combining_Tilde_Below", t[t.U_Combining_Macron_Below = 817] = "U_Combining_Macron_Below", t[t.U_Combining_Low_Line = 818] = "U_Combining_Low_Line", t[t.U_Combining_Double_Low_Line = 819] = "U_Combining_Double_Low_Line", t[t.U_Combining_Tilde_Overlay = 820] = "U_Combining_Tilde_Overlay", t[t.U_Combining_Short_Stroke_Overlay = 821] = "U_Combining_Short_Stroke_Overlay", t[t.U_Combining_Long_Stroke_Overlay = 822] = "U_Combining_Long_Stroke_Overlay", t[t.U_Combining_Short_Solidus_Overlay = 823] = "U_Combining_Short_Solidus_Overlay", t[t.U_Combining_Long_Solidus_Overlay = 824] = "U_Combining_Long_Solidus_Overlay", t[t.U_Combining_Right_Half_Ring_Below = 825] = "U_Combining_Right_Half_Ring_Below", t[t.U_Combining_Inverted_Bridge_Below = 826] = "U_Combining_Inverted_Bridge_Below", t[t.U_Combining_Square_Below = 827] = "U_Combining_Square_Below", t[t.U_Combining_Seagull_Below = 828] = "U_Combining_Seagull_Below", t[t.U_Combining_X_Above = 829] = "U_Combining_X_Above", t[t.U_Combining_Vertical_Tilde = 830] = "U_Combining_Vertical_Tilde", t[t.U_Combining_Double_Overline = 831] = "U_Combining_Double_Overline", t[t.U_Combining_Grave_Tone_Mark = 832] = "U_Combining_Grave_Tone_Mark", t[t.U_Combining_Acute_Tone_Mark = 833] = "U_Combining_Acute_Tone_Mark", t[t.U_Combining_Greek_Perispomeni = 834] = "U_Combining_Greek_Perispomeni", t[t.U_Combining_Greek_Koronis = 835] = "U_Combining_Greek_Koronis", t[t.U_Combining_Greek_Dialytika_Tonos = 836] = "U_Combining_Greek_Dialytika_Tonos", t[t.U_Combining_Greek_Ypogegrammeni = 837] = "U_Combining_Greek_Ypogegrammeni", t[t.U_Combining_Bridge_Above = 838] = "U_Combining_Bridge_Above", t[t.U_Combining_Equals_Sign_Below = 839] = "U_Combining_Equals_Sign_Below", t[t.U_Combining_Double_Vertical_Line_Below = 840] = "U_Combining_Double_Vertical_Line_Below", t[t.U_Combining_Left_Angle_Below = 841] = "U_Combining_Left_Angle_Below", t[t.U_Combining_Not_Tilde_Above = 842] = "U_Combining_Not_Tilde_Above", t[t.U_Combining_Homothetic_Above = 843] = "U_Combining_Homothetic_Above", t[t.U_Combining_Almost_Equal_To_Above = 844] = "U_Combining_Almost_Equal_To_Above", t[t.U_Combining_Left_Right_Arrow_Below = 845] = "U_Combining_Left_Right_Arrow_Below", t[t.U_Combining_Upwards_Arrow_Below = 846] = "U_Combining_Upwards_Arrow_Below", t[t.U_Combining_Grapheme_Joiner = 847] = "U_Combining_Grapheme_Joiner", t[t.U_Combining_Right_Arrowhead_Above = 848] = "U_Combining_Right_Arrowhead_Above", t[t.U_Combining_Left_Half_Ring_Above = 849] = "U_Combining_Left_Half_Ring_Above", t[t.U_Combining_Fermata = 850] = "U_Combining_Fermata", t[t.U_Combining_X_Below = 851] = "U_Combining_X_Below", t[t.U_Combining_Left_Arrowhead_Below = 852] = "U_Combining_Left_Arrowhead_Below", t[t.U_Combining_Right_Arrowhead_Below = 853] = "U_Combining_Right_Arrowhead_Below", t[t.U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below = 854] = "U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below", t[t.U_Combining_Right_Half_Ring_Above = 855] = "U_Combining_Right_Half_Ring_Above", t[t.U_Combining_Dot_Above_Right = 856] = "U_Combining_Dot_Above_Right", t[t.U_Combining_Asterisk_Below = 857] = "U_Combining_Asterisk_Below", t[t.U_Combining_Double_Ring_Below = 858] = "U_Combining_Double_Ring_Below", t[t.U_Combining_Zigzag_Above = 859] = "U_Combining_Zigzag_Above", t[t.U_Combining_Double_Breve_Below = 860] = "U_Combining_Double_Breve_Below", t[t.U_Combining_Double_Breve = 861] = "U_Combining_Double_Breve", t[t.U_Combining_Double_Macron = 862] = "U_Combining_Double_Macron", t[t.U_Combining_Double_Macron_Below = 863] = "U_Combining_Double_Macron_Below", t[t.U_Combining_Double_Tilde = 864] = "U_Combining_Double_Tilde", t[t.U_Combining_Double_Inverted_Breve = 865] = "U_Combining_Double_Inverted_Breve", t[t.U_Combining_Double_Rightwards_Arrow_Below = 866] = "U_Combining_Double_Rightwards_Arrow_Below", t[t.U_Combining_Latin_Small_Letter_A = 867] = "U_Combining_Latin_Small_Letter_A", t[t.U_Combining_Latin_Small_Letter_E = 868] = "U_Combining_Latin_Small_Letter_E", t[t.U_Combining_Latin_Small_Letter_I = 869] = "U_Combining_Latin_Small_Letter_I", t[t.U_Combining_Latin_Small_Letter_O = 870] = "U_Combining_Latin_Small_Letter_O", t[t.U_Combining_Latin_Small_Letter_U = 871] = "U_Combining_Latin_Small_Letter_U", t[t.U_Combining_Latin_Small_Letter_C = 872] = "U_Combining_Latin_Small_Letter_C", t[t.U_Combining_Latin_Small_Letter_D = 873] = "U_Combining_Latin_Small_Letter_D", t[t.U_Combining_Latin_Small_Letter_H = 874] = "U_Combining_Latin_Small_Letter_H", t[t.U_Combining_Latin_Small_Letter_M = 875] = "U_Combining_Latin_Small_Letter_M", t[t.U_Combining_Latin_Small_Letter_R = 876] = "U_Combining_Latin_Small_Letter_R", t[t.U_Combining_Latin_Small_Letter_T = 877] = "U_Combining_Latin_Small_Letter_T", t[t.U_Combining_Latin_Small_Letter_V = 878] = "U_Combining_Latin_Small_Letter_V", t[t.U_Combining_Latin_Small_Letter_X = 879] = "U_Combining_Latin_Small_Letter_X", t[t.LINE_SEPARATOR = 8232] = "LINE_SEPARATOR", t[t.PARAGRAPH_SEPARATOR = 8233] = "PARAGRAPH_SEPARATOR", t[t.NEXT_LINE = 133] = "NEXT_LINE", t[t.U_CIRCUMFLEX = 94] = "U_CIRCUMFLEX", t[t.U_GRAVE_ACCENT = 96] = "U_GRAVE_ACCENT", t[t.U_DIAERESIS = 168] = "U_DIAERESIS", t[t.U_MACRON = 175] = "U_MACRON", t[t.U_ACUTE_ACCENT = 180] = "U_ACUTE_ACCENT", t[t.U_CEDILLA = 184] = "U_CEDILLA", t[t.U_MODIFIER_LETTER_LEFT_ARROWHEAD = 706] = "U_MODIFIER_LETTER_LEFT_ARROWHEAD", t[t.U_MODIFIER_LETTER_RIGHT_ARROWHEAD = 707] = "U_MODIFIER_LETTER_RIGHT_ARROWHEAD", t[t.U_MODIFIER_LETTER_UP_ARROWHEAD = 708] = "U_MODIFIER_LETTER_UP_ARROWHEAD", t[t.U_MODIFIER_LETTER_DOWN_ARROWHEAD = 709] = "U_MODIFIER_LETTER_DOWN_ARROWHEAD", t[t.U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING = 722] = "U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING", t[t.U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING = 723] = "U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING", t[t.U_MODIFIER_LETTER_UP_TACK = 724] = "U_MODIFIER_LETTER_UP_TACK", t[t.U_MODIFIER_LETTER_DOWN_TACK = 725] = "U_MODIFIER_LETTER_DOWN_TACK", t[t.U_MODIFIER_LETTER_PLUS_SIGN = 726] = "U_MODIFIER_LETTER_PLUS_SIGN", t[t.U_MODIFIER_LETTER_MINUS_SIGN = 727] = "U_MODIFIER_LETTER_MINUS_SIGN", t[t.U_BREVE = 728] = "U_BREVE", t[t.U_DOT_ABOVE = 729] = "U_DOT_ABOVE", t[t.U_RING_ABOVE = 730] = "U_RING_ABOVE", t[t.U_OGONEK = 731] = "U_OGONEK", t[t.U_SMALL_TILDE = 732] = "U_SMALL_TILDE", t[t.U_DOUBLE_ACUTE_ACCENT = 733] = "U_DOUBLE_ACUTE_ACCENT", t[t.U_MODIFIER_LETTER_RHOTIC_HOOK = 734] = "U_MODIFIER_LETTER_RHOTIC_HOOK", t[t.U_MODIFIER_LETTER_CROSS_ACCENT = 735] = "U_MODIFIER_LETTER_CROSS_ACCENT", t[t.U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR = 741] = "U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR", t[t.U_MODIFIER_LETTER_HIGH_TONE_BAR = 742] = "U_MODIFIER_LETTER_HIGH_TONE_BAR", t[t.U_MODIFIER_LETTER_MID_TONE_BAR = 743] = "U_MODIFIER_LETTER_MID_TONE_BAR", t[t.U_MODIFIER_LETTER_LOW_TONE_BAR = 744] = "U_MODIFIER_LETTER_LOW_TONE_BAR", t[t.U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR = 745] = "U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR", t[t.U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK = 746] = "U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK", t[t.U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK = 747] = "U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK", t[t.U_MODIFIER_LETTER_UNASPIRATED = 749] = "U_MODIFIER_LETTER_UNASPIRATED", t[t.U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD = 751] = "U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD", t[t.U_MODIFIER_LETTER_LOW_UP_ARROWHEAD = 752] = "U_MODIFIER_LETTER_LOW_UP_ARROWHEAD", t[t.U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD = 753] = "U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD", t[t.U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD = 754] = "U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD", t[t.U_MODIFIER_LETTER_LOW_RING = 755] = "U_MODIFIER_LETTER_LOW_RING", t[t.U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT = 756] = "U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT", t[t.U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT = 757] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT", t[t.U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT = 758] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT", t[t.U_MODIFIER_LETTER_LOW_TILDE = 759] = "U_MODIFIER_LETTER_LOW_TILDE", t[t.U_MODIFIER_LETTER_RAISED_COLON = 760] = "U_MODIFIER_LETTER_RAISED_COLON", t[t.U_MODIFIER_LETTER_BEGIN_HIGH_TONE = 761] = "U_MODIFIER_LETTER_BEGIN_HIGH_TONE", t[t.U_MODIFIER_LETTER_END_HIGH_TONE = 762] = "U_MODIFIER_LETTER_END_HIGH_TONE", t[t.U_MODIFIER_LETTER_BEGIN_LOW_TONE = 763] = "U_MODIFIER_LETTER_BEGIN_LOW_TONE", t[t.U_MODIFIER_LETTER_END_LOW_TONE = 764] = "U_MODIFIER_LETTER_END_LOW_TONE", t[t.U_MODIFIER_LETTER_SHELF = 765] = "U_MODIFIER_LETTER_SHELF", t[t.U_MODIFIER_LETTER_OPEN_SHELF = 766] = "U_MODIFIER_LETTER_OPEN_SHELF", t[t.U_MODIFIER_LETTER_LOW_LEFT_ARROW = 767] = "U_MODIFIER_LETTER_LOW_LEFT_ARROW", t[t.U_GREEK_LOWER_NUMERAL_SIGN = 885] = "U_GREEK_LOWER_NUMERAL_SIGN", t[t.U_GREEK_TONOS = 900] = "U_GREEK_TONOS", t[t.U_GREEK_DIALYTIKA_TONOS = 901] = "U_GREEK_DIALYTIKA_TONOS", t[t.U_GREEK_KORONIS = 8125] = "U_GREEK_KORONIS", t[t.U_GREEK_PSILI = 8127] = "U_GREEK_PSILI", t[t.U_GREEK_PERISPOMENI = 8128] = "U_GREEK_PERISPOMENI", t[t.U_GREEK_DIALYTIKA_AND_PERISPOMENI = 8129] = "U_GREEK_DIALYTIKA_AND_PERISPOMENI", t[t.U_GREEK_PSILI_AND_VARIA = 8141] = "U_GREEK_PSILI_AND_VARIA", t[t.U_GREEK_PSILI_AND_OXIA = 8142] = "U_GREEK_PSILI_AND_OXIA", t[t.U_GREEK_PSILI_AND_PERISPOMENI = 8143] = "U_GREEK_PSILI_AND_PERISPOMENI", t[t.U_GREEK_DASIA_AND_VARIA = 8157] = "U_GREEK_DASIA_AND_VARIA", t[t.U_GREEK_DASIA_AND_OXIA = 8158] = "U_GREEK_DASIA_AND_OXIA", t[t.U_GREEK_DASIA_AND_PERISPOMENI = 8159] = "U_GREEK_DASIA_AND_PERISPOMENI", t[t.U_GREEK_DIALYTIKA_AND_VARIA = 8173] = "U_GREEK_DIALYTIKA_AND_VARIA", t[t.U_GREEK_DIALYTIKA_AND_OXIA = 8174] = "U_GREEK_DIALYTIKA_AND_OXIA", t[t.U_GREEK_VARIA = 8175] = "U_GREEK_VARIA", t[t.U_GREEK_OXIA = 8189] = "U_GREEK_OXIA", t[t.U_GREEK_DASIA = 8190] = "U_GREEK_DASIA", t[t.U_IDEOGRAPHIC_FULL_STOP = 12290] = "U_IDEOGRAPHIC_FULL_STOP", t[t.U_LEFT_CORNER_BRACKET = 12300] = "U_LEFT_CORNER_BRACKET", t[t.U_RIGHT_CORNER_BRACKET = 12301] = "U_RIGHT_CORNER_BRACKET", t[t.U_LEFT_BLACK_LENTICULAR_BRACKET = 12304] = "U_LEFT_BLACK_LENTICULAR_BRACKET", t[t.U_RIGHT_BLACK_LENTICULAR_BRACKET = 12305] = "U_RIGHT_BLACK_LENTICULAR_BRACKET", t[t.U_OVERLINE = 8254] = "U_OVERLINE", t[t.UTF8_BOM = 65279] = "UTF8_BOM", t[t.U_FULLWIDTH_SEMICOLON = 65307] = "U_FULLWIDTH_SEMICOLON", t[t.U_FULLWIDTH_COMMA = 65292] = "U_FULLWIDTH_COMMA", t))(CharCode || {});