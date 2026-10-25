var Ot = (e => (e[e.Expanded = 0] = "Expanded", e[e.Collapsed = 1] = "Collapsed", e[e.PreserveOrExpanded = 2] = "PreserveOrExpanded", e[e.PreserveOrCollapsed = 3] = "PreserveOrCollapsed", e))(Ot || {}),
  ss = (e => (e[e.Unknown = 0] = "Unknown", e[e.Twistie = 1] = "Twistie", e[e.Element = 2] = "Element", e[e.Filter = 3] = "Filter", e))(ss || {}),
  ct = class extends Error {
    constructor(e, t) {
      super(`TreeError [${e}] ${t}`);
    }
  },
  Qt = class {
    constructor(e, t, i, s) {
      this.originalStart = e, this.originalLength = t, this.modifiedStart = i, this.modifiedLength = s;
    }
    getOriginalEnd() {
      return this.originalStart + this.originalLength;
    }
    getModifiedEnd() {
      return this.modifiedStart + this.modifiedLength;
    }
  },
  ns = class {
    static Assert(e, t) {
      if (!e) throw new Error(t);
    }
  },
  rs = class {
    static Copy(e, t, i, s, n) {
      for (let r = 0; r < n; r++) i[s + r] = e[t + r];
    }
    static Copy2(e, t, i, s, n) {
      for (let r = 0; r < n; r++) i[s + r] = e[t + r];
    }
  },
  tu = class {
    constructor() {
      this.m_changes = [], this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824, this.m_originalCount = 0, this.m_modifiedCount = 0;
    }
    MarkNextChange() {
      (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.m_changes.push(new Qt(this.m_originalStart, this.m_originalCount, this.m_modifiedStart, this.m_modifiedCount)), this.m_originalCount = 0, this.m_modifiedCount = 0, this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824;
    }
    AddOriginalElement(e, t) {
      this.m_originalStart = Math.min(this.m_originalStart, e), this.m_modifiedStart = Math.min(this.m_modifiedStart, t), this.m_originalCount++;
    }
    AddModifiedElement(e, t) {
      this.m_originalStart = Math.min(this.m_originalStart, e), this.m_modifiedStart = Math.min(this.m_modifiedStart, t), this.m_modifiedCount++;
    }
    getChanges() {
      return (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.MarkNextChange(), this.m_changes;
    }
    getReverseChanges() {
      return (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.MarkNextChange(), this.m_changes.reverse(), this.m_changes;
    }
  },
  h4 = class ds {
    constructor(t, i, s = null) {
      this.ContinueProcessingPredicate = s, this._originalSequence = t, this._modifiedSequence = i;
      const [n, r, o] = ds._getElements(t),
        [a, c, h] = ds._getElements(i);
      this._hasStrings = o && h, this._originalStringElements = n, this._originalElementsOrHash = r, this._modifiedStringElements = a, this._modifiedElementsOrHash = c, this.m_forwardHistory = [], this.m_reverseHistory = [];
    }
    static _isStringArray(t) {
      return t.length > 0 && typeof t[0] == "string";
    }
    static _getElements(t) {
      const i = t.getElements();
      if (ds._isStringArray(i)) {
        const s = new Int32Array(i.length);
        for (let n = 0, r = i.length; n < r; n++) s[n] = _o(i[n], 0);
        return [i, s, !0];
      }
      return i instanceof Int32Array ? [[], i, !1] : [[], new Int32Array(i), !1];
    }
    ElementsAreEqual(t, i) {
      return this._originalElementsOrHash[t] !== this._modifiedElementsOrHash[i] ? !1 : this._hasStrings ? this._originalStringElements[t] === this._modifiedStringElements[i] : !0;
    }
    ElementsAreStrictEqual(t, i) {
      if (!this.ElementsAreEqual(t, i)) return !1;
      const s = ds._getStrictElement(this._originalSequence, t),
        n = ds._getStrictElement(this._modifiedSequence, i);
      return s === n;
    }
    static _getStrictElement(t, i) {
      return typeof t.getStrictElement == "function" ? t.getStrictElement(i) : null;
    }
    OriginalElementsAreEqual(t, i) {
      return this._originalElementsOrHash[t] !== this._originalElementsOrHash[i] ? !1 : this._hasStrings ? this._originalStringElements[t] === this._originalStringElements[i] : !0;
    }
    ModifiedElementsAreEqual(t, i) {
      return this._modifiedElementsOrHash[t] !== this._modifiedElementsOrHash[i] ? !1 : this._hasStrings ? this._modifiedStringElements[t] === this._modifiedStringElements[i] : !0;
    }
    ComputeDiff(t) {
      return this._ComputeDiff(0, this._originalElementsOrHash.length - 1, 0, this._modifiedElementsOrHash.length - 1, t);
    }
    _ComputeDiff(t, i, s, n, r) {
      const o = [!1];
      let a = this.ComputeDiffRecursive(t, i, s, n, o);
      return r && (a = this.PrettifyChanges(a)), {
        quitEarly: o[0],
        changes: a
      };
    }
    ComputeDiffRecursive(t, i, s, n, r) {
      for (r[0] = !1; t <= i && s <= n && this.ElementsAreEqual(t, s);) t++, s++;
      for (; i >= t && n >= s && this.ElementsAreEqual(i, n);) i--, n--;
      if (t > i || s > n) {
        let u;
        return s <= n ? (ns.Assert(t === i + 1, "originalStart should only be one more than originalEnd"), u = [new Qt(t, 0, s, n - s + 1)]) : t <= i ? (ns.Assert(s === n + 1, "modifiedStart should only be one more than modifiedEnd"), u = [new Qt(t, i - t + 1, s, 0)]) : (ns.Assert(t === i + 1, "originalStart should only be one more than originalEnd"), ns.Assert(s === n + 1, "modifiedStart should only be one more than modifiedEnd"), u = []), u;
      }
      const o = [0],
        a = [0],
        c = this.ComputeRecursionPoint(t, i, s, n, o, a, r),
        h = o[0],
        d = a[0];
      if (c !== null) return c;
      if (!r[0]) {
        const u = this.ComputeDiffRecursive(t, h, s, d, r);
        let f = [];
        return r[0] ? f = [new Qt(h + 1, i - (h + 1) + 1, d + 1, n - (d + 1) + 1)] : f = this.ComputeDiffRecursive(h + 1, i, d + 1, n, r), this.ConcatenateChanges(u, f);
      }
      return [new Qt(t, i - t + 1, s, n - s + 1)];
    }
    WALKTRACE(t, i, s, n, r, o, a, c, h, d, u, f, p, m, _, v, y, C) {
      let D = null,
        E = null,
        w = new tu(),
        S = i,
        I = s,
        P = p[0] - v[0] - n,
        j = -1073741824,
        ue = this.m_forwardHistory.length - 1;
      do {
        const G = P + t;
        G === S || G < I && h[G - 1] < h[G + 1] ? (u = h[G + 1], m = u - P - n, u < j && w.MarkNextChange(), j = u, w.AddModifiedElement(u + 1, m), P = G + 1 - t) : (u = h[G - 1] + 1, m = u - P - n, u < j && w.MarkNextChange(), j = u - 1, w.AddOriginalElement(u, m + 1), P = G - 1 - t), ue >= 0 && (h = this.m_forwardHistory[ue], t = h[0], S = 1, I = h.length - 1);
      } while (--ue >= -1);
      if (D = w.getReverseChanges(), C[0]) {
        let G = p[0] + 1,
          $ = v[0] + 1;
        if (D !== null && D.length > 0) {
          const He = D[D.length - 1];
          G = Math.max(G, He.getOriginalEnd()), $ = Math.max($, He.getModifiedEnd());
        }
        E = [new Qt(G, f - G + 1, $, _ - $ + 1)];
      } else {
        w = new tu(), S = o, I = a, P = p[0] - v[0] - c, j = 1073741824, ue = y ? this.m_reverseHistory.length - 1 : this.m_reverseHistory.length - 2;
        do {
          const G = P + r;
          G === S || G < I && d[G - 1] >= d[G + 1] ? (u = d[G + 1] - 1, m = u - P - c, u > j && w.MarkNextChange(), j = u + 1, w.AddOriginalElement(u + 1, m + 1), P = G + 1 - r) : (u = d[G - 1], m = u - P - c, u > j && w.MarkNextChange(), j = u, w.AddModifiedElement(u + 1, m + 1), P = G - 1 - r), ue >= 0 && (d = this.m_reverseHistory[ue], r = d[0], S = 1, I = d.length - 1);
        } while (--ue >= -1);
        E = w.getChanges();
      }
      return this.ConcatenateChanges(D, E);
    }
    ComputeRecursionPoint(t, i, s, n, r, o, a) {
      let c = 0,
        h = 0,
        d = 0,
        u = 0,
        f = 0,
        p = 0;
      t--, s--, r[0] = 0, o[0] = 0, this.m_forwardHistory = [], this.m_reverseHistory = [];
      const m = i - t + (n - s),
        _ = m + 1,
        v = new Int32Array(_),
        y = new Int32Array(_),
        C = n - s,
        D = i - t,
        E = t - s,
        w = i - n,
        I = (D - C) % 2 === 0;
      v[C] = t, y[D] = i, a[0] = !1;
      for (let P = 1; P <= m / 2 + 1; P++) {
        let j = 0,
          ue = 0;
        d = this.ClipDiagonalBound(C - P, P, C, _), u = this.ClipDiagonalBound(C + P, P, C, _);
        for (let $ = d; $ <= u; $ += 2) {
          $ === d || $ < u && v[$ - 1] < v[$ + 1] ? c = v[$ + 1] : c = v[$ - 1] + 1, h = c - ($ - C) - E;
          const He = c;
          for (; c < i && h < n && this.ElementsAreEqual(c + 1, h + 1);) c++, h++;
          if (v[$] = c, c + h > j + ue && (j = c, ue = h), !I && Math.abs($ - D) <= P - 1 && c >= y[$]) return r[0] = c, o[0] = h, He <= y[$] && P <= 1448 ? this.WALKTRACE(C, d, u, E, D, f, p, w, v, y, c, i, r, h, n, o, I, a) : null;
        }
        const G = (j - t + (ue - s) - P) / 2;
        if (this.ContinueProcessingPredicate !== null && !this.ContinueProcessingPredicate(j, G)) return a[0] = !0, r[0] = j, o[0] = ue, G > 0 && P <= 1448 ? this.WALKTRACE(C, d, u, E, D, f, p, w, v, y, c, i, r, h, n, o, I, a) : (t++, s++, [new Qt(t, i - t + 1, s, n - s + 1)]);
        f = this.ClipDiagonalBound(D - P, P, D, _), p = this.ClipDiagonalBound(D + P, P, D, _);
        for (let $ = f; $ <= p; $ += 2) {
          $ === f || $ < p && y[$ - 1] >= y[$ + 1] ? c = y[$ + 1] - 1 : c = y[$ - 1], h = c - ($ - D) - w;
          const He = c;
          for (; c > t && h > s && this.ElementsAreEqual(c, h);) c--, h--;
          if (y[$] = c, I && Math.abs($ - C) <= P && c <= v[$]) return r[0] = c, o[0] = h, He >= v[$] && P <= 1448 ? this.WALKTRACE(C, d, u, E, D, f, p, w, v, y, c, i, r, h, n, o, I, a) : null;
        }
        if (P <= 1447) {
          let $ = new Int32Array(u - d + 2);
          $[0] = C - d + 1, rs.Copy2(v, d, $, 1, u - d + 1), this.m_forwardHistory.push($), $ = new Int32Array(p - f + 2), $[0] = D - f + 1, rs.Copy2(y, f, $, 1, p - f + 1), this.m_reverseHistory.push($);
        }
      }
      return this.WALKTRACE(C, d, u, E, D, f, p, w, v, y, c, i, r, h, n, o, I, a);
    }
    PrettifyChanges(t) {
      for (let i = 0; i < t.length; i++) {
        const s = t[i],
          n = i < t.length - 1 ? t[i + 1].originalStart : this._originalElementsOrHash.length,
          r = i < t.length - 1 ? t[i + 1].modifiedStart : this._modifiedElementsOrHash.length,
          o = s.originalLength > 0,
          a = s.modifiedLength > 0;
        for (; s.originalStart + s.originalLength < n && s.modifiedStart + s.modifiedLength < r && (!o || this.OriginalElementsAreEqual(s.originalStart, s.originalStart + s.originalLength)) && (!a || this.ModifiedElementsAreEqual(s.modifiedStart, s.modifiedStart + s.modifiedLength));) {
          const h = this.ElementsAreStrictEqual(s.originalStart, s.modifiedStart);
          if (this.ElementsAreStrictEqual(s.originalStart + s.originalLength, s.modifiedStart + s.modifiedLength) && !h) break;
          s.originalStart++, s.modifiedStart++;
        }
        const c = [null];
        if (i < t.length - 1 && this.ChangesOverlap(t[i], t[i + 1], c)) {
          t[i] = c[0], t.splice(i + 1, 1), i--;
          continue;
        }
      }
      for (let i = t.length - 1; i >= 0; i--) {
        const s = t[i];
        let n = 0,
          r = 0;
        if (i > 0) {
          const u = t[i - 1];
          n = u.originalStart + u.originalLength, r = u.modifiedStart + u.modifiedLength;
        }
        const o = s.originalLength > 0,
          a = s.modifiedLength > 0;
        let c = 0,
          h = this._boundaryScore(s.originalStart, s.originalLength, s.modifiedStart, s.modifiedLength);
        for (let u = 1;; u++) {
          const f = s.originalStart - u,
            p = s.modifiedStart - u;
          if (f < n || p < r || o && !this.OriginalElementsAreEqual(f, f + s.originalLength) || a && !this.ModifiedElementsAreEqual(p, p + s.modifiedLength)) break;
          const _ = (f === n && p === r ? 5 : 0) + this._boundaryScore(f, s.originalLength, p, s.modifiedLength);
          _ > h && (h = _, c = u);
        }
        s.originalStart -= c, s.modifiedStart -= c;
        const d = [null];
        if (i > 0 && this.ChangesOverlap(t[i - 1], t[i], d)) {
          t[i - 1] = d[0], t.splice(i, 1), i++;
          continue;
        }
      }
      if (this._hasStrings) for (let i = 1, s = t.length; i < s; i++) {
        const n = t[i - 1],
          r = t[i],
          o = r.originalStart - n.originalStart - n.originalLength,
          a = n.originalStart,
          c = r.originalStart + r.originalLength,
          h = c - a,
          d = n.modifiedStart,
          u = r.modifiedStart + r.modifiedLength,
          f = u - d;
        if (o < 5 && h < 20 && f < 20) {
          const p = this._findBetterContiguousSequence(a, h, d, f, o);
          if (p) {
            const [m, _] = p;
            (m !== n.originalStart + n.originalLength || _ !== n.modifiedStart + n.modifiedLength) && (n.originalLength = m - n.originalStart, n.modifiedLength = _ - n.modifiedStart, r.originalStart = m + o, r.modifiedStart = _ + o, r.originalLength = c - r.originalStart, r.modifiedLength = u - r.modifiedStart);
          }
        }
      }
      return t;
    }
    _findBetterContiguousSequence(t, i, s, n, r) {
      if (i < r || n < r) return null;
      const o = t + i - r + 1,
        a = s + n - r + 1;
      let c = 0,
        h = 0,
        d = 0;
      for (let u = t; u < o; u++) for (let f = s; f < a; f++) {
        const p = this._contiguousSequenceScore(u, f, r);
        p > 0 && p > c && (c = p, h = u, d = f);
      }
      return c > 0 ? [h, d] : null;
    }
    _contiguousSequenceScore(t, i, s) {
      let n = 0;
      for (let r = 0; r < s; r++) {
        if (!this.ElementsAreEqual(t + r, i + r)) return 0;
        n += this._originalStringElements[t + r].length;
      }
      return n;
    }
    _OriginalIsBoundary(t) {
      return t <= 0 || t >= this._originalElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._originalStringElements[t]);
    }
    _OriginalRegionIsBoundary(t, i) {
      if (this._OriginalIsBoundary(t) || this._OriginalIsBoundary(t - 1)) return !0;
      if (i > 0) {
        const s = t + i;
        if (this._OriginalIsBoundary(s - 1) || this._OriginalIsBoundary(s)) return !0;
      }
      return !1;
    }
    _ModifiedIsBoundary(t) {
      return t <= 0 || t >= this._modifiedElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._modifiedStringElements[t]);
    }
    _ModifiedRegionIsBoundary(t, i) {
      if (this._ModifiedIsBoundary(t) || this._ModifiedIsBoundary(t - 1)) return !0;
      if (i > 0) {
        const s = t + i;
        if (this._ModifiedIsBoundary(s - 1) || this._ModifiedIsBoundary(s)) return !0;
      }
      return !1;
    }
    _boundaryScore(t, i, s, n) {
      const r = this._OriginalRegionIsBoundary(t, i) ? 1 : 0,
        o = this._ModifiedRegionIsBoundary(s, n) ? 1 : 0;
      return r + o;
    }
    ConcatenateChanges(t, i) {
      const s = [];
      if (t.length === 0 || i.length === 0) return i.length > 0 ? i : t;
      if (this.ChangesOverlap(t[t.length - 1], i[0], s)) {
        const n = new Array(t.length + i.length - 1);
        return rs.Copy(t, 0, n, 0, t.length - 1), n[t.length - 1] = s[0], rs.Copy(i, 1, n, t.length, i.length - 1), n;
      } else {
        const n = new Array(t.length + i.length);
        return rs.Copy(t, 0, n, 0, t.length), rs.Copy(i, 0, n, t.length, i.length), n;
      }
    }
    ChangesOverlap(t, i, s) {
      if (ns.Assert(t.originalStart <= i.originalStart, "Left change is not less than or equal to right change"), ns.Assert(t.modifiedStart <= i.modifiedStart, "Left change is not less than or equal to right change"), t.originalStart + t.originalLength >= i.originalStart || t.modifiedStart + t.modifiedLength >= i.modifiedStart) {
        const n = t.originalStart;
        let r = t.originalLength;
        const o = t.modifiedStart;
        let a = t.modifiedLength;
        return t.originalStart + t.originalLength >= i.originalStart && (r = i.originalStart + i.originalLength - t.originalStart), t.modifiedStart + t.modifiedLength >= i.modifiedStart && (a = i.modifiedStart + i.modifiedLength - t.modifiedStart), s[0] = new Qt(n, r, o, a), !0;
      } else return s[0] = null, !1;
    }
    ClipDiagonalBound(t, i, s, n) {
      if (t >= 0 && t < n) return t;
      const r = s,
        o = n - s - 1,
        a = i % 2 === 0;
      if (t < 0) {
        const c = r % 2 === 0;
        return a === c ? 0 : 1;
      } else {
        const c = o % 2 === 0;
        return a === c ? n - 1 : n - 2;
      }
    }
  },
  bb = new Uint32Array(65536);
function iu(e) {
  return typeof e == "object" && "visibility" in e && "data" in e;
}
function Sa(e) {
  switch (e) {
    case !0:
      return 1;
    case !1:
      return 0;
    default:
      return e;
  }
}
function Ca(e) {
  return typeof e.collapsible == "boolean";
}
var d4 = class {
    constructor(e, t, i = {}) {
      this.user = e, this.rootRef = [], this.eventBufferer = new Wr(), this._onDidSpliceModel = new L(), this.onDidSpliceModel = this._onDidSpliceModel.event, this._onDidSpliceRenderedNodes = new L(), this.onDidSpliceRenderedNodes = this._onDidSpliceRenderedNodes.event, this._onDidChangeCollapseState = new L(), this.onDidChangeCollapseState = this.eventBufferer.wrapEvent(this._onDidChangeCollapseState.event), this._onDidChangeRenderNodeCount = new L(), this.onDidChangeRenderNodeCount = this.eventBufferer.wrapEvent(this._onDidChangeRenderNodeCount.event), this.refilterDelayer = new co(Oc), this.collapseByDefault = typeof i.collapseByDefault > "u" ? !1 : i.collapseByDefault, this.allowNonCollapsibleParents = i.allowNonCollapsibleParents ?? !1, this.filter = i.filter, this.autoExpandSingleChildren = typeof i.autoExpandSingleChildren > "u" ? !1 : i.autoExpandSingleChildren, this.root = {
        parent: void 0,
        element: t,
        children: [],
        depth: 0,
        visibleChildrenCount: 0,
        visibleChildIndex: -1,
        collapsible: !1,
        collapsed: !1,
        renderNodeCount: 0,
        visibility: 1,
        visible: !0,
        filterData: void 0
      };
    }
    splice(e, t, i = Re.empty(), s = {}) {
      if (e.length === 0) throw new ct(this.user, "Invalid tree location");
      s.diffIdentityProvider ? this.spliceSmart(s.diffIdentityProvider, e, t, i, s) : this.spliceSimple(e, t, i, s);
    }
    spliceSmart(e, t, i, s = Re.empty(), n, r = n.diffDepth ?? 0) {
      const {
        parentNode: o
      } = this.getParentNodeWithListIndex(t);
      if (!o.lastDiffIds) return this.spliceSimple(t, i, s, n);
      const a = [...s],
        c = t[t.length - 1],
        h = new h4({
          getElements: () => o.lastDiffIds
        }, {
          getElements: () => [...o.children.slice(0, c), ...a, ...o.children.slice(c + i)].map(m => e.getId(m.element).toString())
        }).ComputeDiff(!1);
      if (h.quitEarly) return o.lastDiffIds = void 0, this.spliceSimple(t, i, a, n);
      const d = t.slice(0, -1),
        u = (m, _, v) => {
          if (r > 0) for (let y = 0; y < v; y++) m--, _--, this.spliceSmart(e, [...d, m, 0], Number.MAX_SAFE_INTEGER, a[_].children, n, r - 1);
        };
      let f = Math.min(o.children.length, c + i),
        p = a.length;
      for (const m of h.changes.sort((_, v) => v.originalStart - _.originalStart)) u(f, p, f - (m.originalStart + m.originalLength)), f = m.originalStart, p = m.modifiedStart - c, this.spliceSimple([...d, f], m.originalLength, Re.slice(a, p, p + m.modifiedLength), n);
      u(f, p, f);
    }
    spliceSimple(e, t, i = Re.empty(), {
      onDidCreateNode: s,
      onDidDeleteNode: n,
      diffIdentityProvider: r
    }) {
      const {
          parentNode: o,
          listIndex: a,
          revealed: c,
          visible: h
        } = this.getParentNodeWithListIndex(e),
        d = [],
        u = Re.map(i, E => this.createTreeNode(E, o, o.visible ? 1 : 0, c, d, s)),
        f = e[e.length - 1];
      let p = 0;
      for (let E = f; E >= 0 && E < o.children.length; E--) {
        const w = o.children[E];
        if (w.visible) {
          p = w.visibleChildIndex;
          break;
        }
      }
      const m = [];
      let _ = 0,
        v = 0;
      for (const E of u) m.push(E), v += E.renderNodeCount, E.visible && (E.visibleChildIndex = p + _++);
      const y = Rr(o.children, f, t, m);
      r ? o.lastDiffIds ? Rr(o.lastDiffIds, f, t, m.map(E => r.getId(E.element).toString())) : o.lastDiffIds = o.children.map(E => r.getId(E.element).toString()) : o.lastDiffIds = void 0;
      let C = 0;
      for (const E of y) E.visible && C++;
      if (C !== 0) for (let E = f + m.length; E < o.children.length; E++) {
        const w = o.children[E];
        w.visible && (w.visibleChildIndex -= C);
      }
      if (o.visibleChildrenCount += _ - C, y.length > 0 && n) {
        const E = w => {
          n(w), w.children.forEach(E);
        };
        y.forEach(E);
      }
      if (c && h) {
        const E = y.reduce((w, S) => w + (S.visible ? S.renderNodeCount : 0), 0);
        this._updateAncestorsRenderNodeCount(o, v - E), this._onDidSpliceRenderedNodes.fire({
          start: a,
          deleteCount: E,
          elements: d
        });
      }
      this._onDidSpliceModel.fire({
        insertedNodes: m,
        deletedNodes: y
      });
      let D = o;
      for (; D;) {
        if (D.visibility === 2) {
          this.refilterDelayer.trigger(() => this.refilter());
          break;
        }
        D = D.parent;
      }
    }
    rerender(e) {
      if (e.length === 0) throw new ct(this.user, "Invalid tree location");
      const {
        node: t,
        listIndex: i,
        revealed: s
      } = this.getTreeNodeWithListIndex(e);
      t.visible && s && this._onDidSpliceRenderedNodes.fire({
        start: i,
        deleteCount: 1,
        elements: [t]
      });
    }
    has(e) {
      return this.hasTreeNode(e);
    }
    getListIndex(e) {
      const {
        listIndex: t,
        visible: i,
        revealed: s
      } = this.getTreeNodeWithListIndex(e);
      return i && s ? t : -1;
    }
    getListRenderCount(e) {
      return this.getTreeNode(e).renderNodeCount;
    }
    isCollapsible(e) {
      return this.getTreeNode(e).collapsible;
    }
    setCollapsible(e, t) {
      const i = this.getTreeNode(e);
      typeof t > "u" && (t = !i.collapsible);
      const s = {
        collapsible: t
      };
      return this.eventBufferer.bufferEvents(() => this._setCollapseState(e, s));
    }
    isCollapsed(e) {
      return this.getTreeNode(e).collapsed;
    }
    setCollapsed(e, t, i) {
      const s = this.getTreeNode(e);
      typeof t > "u" && (t = !s.collapsed);
      const n = {
        collapsed: t,
        recursive: i || !1
      };
      return this.eventBufferer.bufferEvents(() => this._setCollapseState(e, n));
    }
    _setCollapseState(e, t) {
      const {
          node: i,
          listIndex: s,
          revealed: n
        } = this.getTreeNodeWithListIndex(e),
        r = this._setListNodeCollapseState(i, s, n, t);
      if (i !== this.root && this.autoExpandSingleChildren && r && !Ca(t) && i.collapsible && !i.collapsed && !t.recursive) {
        let o = -1;
        for (let a = 0; a < i.children.length; a++) if (i.children[a].visible) if (o > -1) {
          o = -1;
          break;
        } else o = a;
        o > -1 && this._setCollapseState([...e, o], t);
      }
      return r;
    }
    _setListNodeCollapseState(e, t, i, s) {
      const n = this._setNodeCollapseState(e, s, !1);
      if (!i || !e.visible || !n) return n;
      const r = e.renderNodeCount,
        o = this.updateNodeAfterCollapseChange(e),
        a = r - (t === -1 ? 0 : 1);
      return this._onDidSpliceRenderedNodes.fire({
        start: t + 1,
        deleteCount: a,
        elements: o.slice(1)
      }), n;
    }
    _setNodeCollapseState(e, t, i) {
      let s;
      if (e === this.root ? s = !1 : (Ca(t) ? (s = e.collapsible !== t.collapsible, e.collapsible = t.collapsible) : e.collapsible ? (s = e.collapsed !== t.collapsed, e.collapsed = t.collapsed) : s = !1, s && this._onDidChangeCollapseState.fire({
        node: e,
        deep: i
      })), !Ca(t) && t.recursive) for (const n of e.children) s = this._setNodeCollapseState(n, t, !0) || s;
      return s;
    }
    expandTo(e) {
      this.eventBufferer.bufferEvents(() => {
        let t = this.getTreeNode(e);
        for (; t.parent;) t = t.parent, e = e.slice(0, e.length - 1), t.collapsed && this._setCollapseState(e, {
          collapsed: !1,
          recursive: !1
        });
      });
    }
    refilter() {
      const e = this.root.renderNodeCount,
        t = this.updateNodeAfterFilterChange(this.root);
      this._onDidSpliceRenderedNodes.fire({
        start: 0,
        deleteCount: e,
        elements: t
      }), this.refilterDelayer.cancel();
    }
    createTreeNode(e, t, i, s, n, r) {
      const o = {
          parent: t,
          element: e.element,
          children: [],
          depth: t.depth + 1,
          visibleChildrenCount: 0,
          visibleChildIndex: -1,
          collapsible: typeof e.collapsible == "boolean" ? e.collapsible : typeof e.collapsed < "u",
          collapsed: typeof e.collapsed > "u" ? this.collapseByDefault : e.collapsed,
          renderNodeCount: 1,
          visibility: 1,
          visible: !0,
          filterData: void 0
        },
        a = this._filterNode(o, i);
      o.visibility = a, s && n.push(o);
      const c = e.children || Re.empty(),
        h = s && a !== 0 && !o.collapsed;
      let d = 0,
        u = 1;
      for (const f of c) {
        const p = this.createTreeNode(f, o, a, h, n, r);
        o.children.push(p), u += p.renderNodeCount, p.visible && (p.visibleChildIndex = d++);
      }
      return this.allowNonCollapsibleParents || (o.collapsible = o.collapsible || o.children.length > 0), o.visibleChildrenCount = d, o.visible = a === 2 ? d > 0 : a === 1, o.visible ? o.collapsed || (o.renderNodeCount = u) : (o.renderNodeCount = 0, s && n.pop()), r?.(o), o;
    }
    updateNodeAfterCollapseChange(e) {
      const t = e.renderNodeCount,
        i = [];
      return this._updateNodeAfterCollapseChange(e, i), this._updateAncestorsRenderNodeCount(e.parent, i.length - t), i;
    }
    _updateNodeAfterCollapseChange(e, t) {
      if (e.visible === !1) return 0;
      if (t.push(e), e.renderNodeCount = 1, !e.collapsed) for (const i of e.children) e.renderNodeCount += this._updateNodeAfterCollapseChange(i, t);
      return this._onDidChangeRenderNodeCount.fire(e), e.renderNodeCount;
    }
    updateNodeAfterFilterChange(e) {
      const t = e.renderNodeCount,
        i = [];
      return this._updateNodeAfterFilterChange(e, e.visible ? 1 : 0, i), this._updateAncestorsRenderNodeCount(e.parent, i.length - t), i;
    }
    _updateNodeAfterFilterChange(e, t, i, s = !0) {
      let n;
      if (e !== this.root) {
        if (n = this._filterNode(e, t), n === 0) return e.visible = !1, e.renderNodeCount = 0, !1;
        s && i.push(e);
      }
      const r = i.length;
      e.renderNodeCount = e === this.root ? 0 : 1;
      let o = !1;
      if (!e.collapsed || n !== 0) {
        let a = 0;
        for (const c of e.children) o = this._updateNodeAfterFilterChange(c, n, i, s && !e.collapsed) || o, c.visible && (c.visibleChildIndex = a++);
        e.visibleChildrenCount = a;
      } else e.visibleChildrenCount = 0;
      return e !== this.root && (e.visible = n === 2 ? o : n === 1, e.visibility = n), e.visible ? e.collapsed || (e.renderNodeCount += i.length - r) : (e.renderNodeCount = 0, s && i.pop()), this._onDidChangeRenderNodeCount.fire(e), e.visible;
    }
    _updateAncestorsRenderNodeCount(e, t) {
      if (t !== 0) for (; e;) e.renderNodeCount += t, this._onDidChangeRenderNodeCount.fire(e), e = e.parent;
    }
    _filterNode(e, t) {
      const i = this.filter ? this.filter.filter(e.element, t) : 1;
      return typeof i == "boolean" ? (e.filterData = void 0, i ? 1 : 0) : iu(i) ? (e.filterData = i.data, Sa(i.visibility)) : (e.filterData = void 0, Sa(i));
    }
    hasTreeNode(e, t = this.root) {
      if (!e || e.length === 0) return !0;
      const [i, ...s] = e;
      return i < 0 || i > t.children.length ? !1 : this.hasTreeNode(s, t.children[i]);
    }
    getTreeNode(e, t = this.root) {
      if (!e || e.length === 0) return t;
      const [i, ...s] = e;
      if (i < 0 || i > t.children.length) throw new ct(this.user, "Invalid tree location");
      return this.getTreeNode(s, t.children[i]);
    }
    getTreeNodeWithListIndex(e) {
      if (e.length === 0) return {
        node: this.root,
        listIndex: -1,
        revealed: !0,
        visible: !1
      };
      const {
          parentNode: t,
          listIndex: i,
          revealed: s,
          visible: n
        } = this.getParentNodeWithListIndex(e),
        r = e[e.length - 1];
      if (r < 0 || r > t.children.length) throw new ct(this.user, "Invalid tree location");
      const o = t.children[r];
      return {
        node: o,
        listIndex: i,
        revealed: s,
        visible: n && o.visible
      };
    }
    getParentNodeWithListIndex(e, t = this.root, i = 0, s = !0, n = !0) {
      const [r, ...o] = e;
      if (r < 0 || r > t.children.length) throw new ct(this.user, "Invalid tree location");
      for (let a = 0; a < r; a++) i += t.children[a].renderNodeCount;
      return s = s && !t.collapsed, n = n && t.visible, o.length === 0 ? {
        parentNode: t,
        listIndex: i,
        revealed: s,
        visible: n
      } : this.getParentNodeWithListIndex(o, t.children[r], i + 1, s, n);
    }
    getNode(e = []) {
      return this.getTreeNode(e);
    }
    getNodeLocation(e) {
      const t = [];
      let i = e;
      for (; i.parent;) t.push(i.parent.children.indexOf(i)), i = i.parent;
      return t.reverse();
    }
    getParentNodeLocation(e) {
      if (e.length !== 0) return e.length === 1 ? [] : d1(e)[0];
    }
    getFirstElementChild(e) {
      const t = this.getTreeNode(e);
      if (t.children.length !== 0) return t.children[0].element;
    }
    getLastElementAncestor(e = []) {
      const t = this.getTreeNode(e);
      if (t.children.length !== 0) return this._getLastElementAncestor(t);
    }
    _getLastElementAncestor(e) {
      return e.children.length === 0 ? e.element : this._getLastElementAncestor(e.children[e.children.length - 1]);
    }
  },
  u4 = class extends va {
    constructor(e) {
      super(e.elements.map(t => t.element)), this.data = e;
    }
    set context(e) {
      this.data.context = e;
    }
    get context() {
      return this.data.context;
    }
  };
function Da(e) {
  return e instanceof va ? new u4(e) : e;
}
var f4 = class {
  constructor(e, t) {
    this.modelProvider = e, this.dnd = t, this.disposables = new q(), this.autoExpandDisposable = this.disposables.add(new De());
  }
  getDragURI(e) {
    return this.dnd.getDragURI(e.element);
  }
  getDragLabel(e, t) {
    if (this.dnd.getDragLabel) return this.dnd.getDragLabel(e.map(i => i.element), t);
  }
  onDragStart(e, t) {
    this.dnd.onDragStart?.(Da(e), t);
  }
  onDragOver(e, t, i, s, n, r = !0) {
    const o = this.dnd.onDragOver(Da(e), t && t.element, i, s, n),
      a = this.autoExpandNode !== t;
    if (a && (this.autoExpandDisposable.clear(), this.autoExpandNode = t), typeof t > "u") return o;
    if (a && typeof o != "boolean" && o.autoExpand && (this.autoExpandDisposable.value = On(() => {
      const f = this.modelProvider(),
        p = f.getNodeLocation(t);
      f.isCollapsed(p) && f.setCollapsed(p, !1), this.autoExpandNode = void 0;
    }, 500)), typeof o == "boolean" || !o.accept || typeof o.bubble > "u" || o.feedback) {
      if (!r) {
        const f = typeof o == "boolean" ? o : o.accept,
          p = typeof o == "boolean" ? void 0 : o.effect;
        return {
          accept: f,
          effect: p,
          feedback: [i]
        };
      }
      return o;
    }
    if (o.bubble === 1) {
      const f = this.modelProvider(),
        p = f.getNodeLocation(t),
        m = f.getParentNodeLocation(p),
        _ = f.getNode(m),
        v = m && f.getListIndex(m);
      return this.onDragOver(e, _, v, s, n, !1);
    }
    const c = this.modelProvider(),
      h = c.getNodeLocation(t),
      d = c.getListIndex(h),
      u = c.getListRenderCount(h);
    return {
      ...o,
      feedback: Lr(d, d + u)
    };
  }
  drop(e, t, i, s, n) {
    this.autoExpandDisposable.clear(), this.autoExpandNode = void 0, this.dnd.drop(Da(e), t && t.element, i, s, n);
  }
  onDragEnd(e) {
    this.dnd.onDragEnd?.(e);
  }
  dispose() {
    this.disposables.dispose(), this.dnd.dispose();
  }
};
function p4(e, t, i) {
  return i && {
    ...i,
    identityProvider: i.identityProvider && {
      getId(s) {
        return i.identityProvider.getId(s.element);
      }
    },
    dnd: i.dnd && t.add(new f4(e, i.dnd)),
    multipleSelectionController: i.multipleSelectionController && {
      isSelectionSingleChangeEvent(s) {
        return i.multipleSelectionController.isSelectionSingleChangeEvent({
          ...s,
          element: s.element
        });
      },
      isSelectionRangeChangeEvent(s) {
        return i.multipleSelectionController.isSelectionRangeChangeEvent({
          ...s,
          element: s.element
        });
      }
    },
    accessibilityProvider: i.accessibilityProvider && {
      ...i.accessibilityProvider,
      getSetSize(s) {
        const n = e(),
          r = n.getNodeLocation(s),
          o = n.getParentNodeLocation(r);
        return n.getNode(o).visibleChildrenCount;
      },
      getPosInSet(s) {
        return s.visibleChildIndex + 1;
      },
      isChecked: i.accessibilityProvider && i.accessibilityProvider.isChecked ? s => i.accessibilityProvider.isChecked(s.element) : void 0,
      getRole: i.accessibilityProvider && i.accessibilityProvider.getRole ? s => i.accessibilityProvider.getRole(s.element) : () => "treeitem",
      getAriaLabel(s) {
        return i.accessibilityProvider.getAriaLabel(s.element);
      },
      getWidgetAriaLabel() {
        return i.accessibilityProvider.getWidgetAriaLabel();
      },
      getWidgetRole: i.accessibilityProvider && i.accessibilityProvider.getWidgetRole ? () => i.accessibilityProvider.getWidgetRole() : () => "tree",
      getAriaLevel: i.accessibilityProvider && i.accessibilityProvider.getAriaLevel ? s => i.accessibilityProvider.getAriaLevel(s.element) : s => s.depth,
      getActiveDescendantId: i.accessibilityProvider.getActiveDescendantId && (s => i.accessibilityProvider.getActiveDescendantId(s.element))
    },
    keyboardNavigationLabelProvider: i.keyboardNavigationLabelProvider && {
      ...i.keyboardNavigationLabelProvider,
      getKeyboardNavigationLabel(s) {
        return i.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(s.element);
      }
    }
  };
}