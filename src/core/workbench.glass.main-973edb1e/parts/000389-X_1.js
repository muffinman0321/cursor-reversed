function X_1(t, e, n) {
  return new Jbn(new ona(t), new ona(e)).ComputeDiff(n).changes;
}
var ona,
  j8t,
  $8t,
  ana,
  Jbn,
  Q_1,
  mui = L({
    "diff.js"() {
      "use strict";

      E(), Y_1(), yy(), ona = class {
        constructor(t) {
          this.source = t;
        }
        getElements() {
          const t = this.source,
            e = new Int32Array(t.length);
          for (let n = 0, i = t.length; n < i; n++) e[n] = t.charCodeAt(n);
          return e;
        }
      }, j8t = class {
        static Assert(t, e) {
          if (!t) throw new Error(e);
        }
      }, $8t = class {
        static Copy(t, e, n, i, r) {
          for (let s = 0; s < r; s++) n[i + s] = t[e + s];
        }
        static Copy2(t, e, n, i, r) {
          for (let s = 0; s < r; s++) n[i + s] = t[e + s];
        }
      }, ana = class {
        constructor() {
          this.m_changes = [], this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824, this.m_originalCount = 0, this.m_modifiedCount = 0;
        }
        MarkNextChange() {
          (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.m_changes.push(new tit(this.m_originalStart, this.m_originalCount, this.m_modifiedStart, this.m_modifiedCount)), this.m_originalCount = 0, this.m_modifiedCount = 0, this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824;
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
      }, Jbn = class SGn {
        constructor(e, n, i = null) {
          this.ContinueProcessingPredicate = i, this._originalSequence = e, this._modifiedSequence = n;
          const [r, s, o] = SGn._getElements(e),
            [a, l, c] = SGn._getElements(n);
          this._hasStrings = o && c, this._originalStringElements = r, this._originalElementsOrHash = s, this._modifiedStringElements = a, this._modifiedElementsOrHash = l, this.m_forwardHistory = [], this.m_reverseHistory = [];
        }
        static _isStringArray(e) {
          return e.length > 0 && typeof e[0] == "string";
        }
        static _getElements(e) {
          const n = e.getElements();
          if (SGn._isStringArray(n)) {
            const i = new Int32Array(n.length);
            for (let r = 0, s = n.length; r < s; r++) i[r] = Ode(n[r], 0);
            return [n, i, !0];
          }
          return n instanceof Int32Array ? [[], n, !1] : [[], new Int32Array(n), !1];
        }
        ElementsAreEqual(e, n) {
          return this._originalElementsOrHash[e] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[e] === this._modifiedStringElements[n] : !0;
        }
        ElementsAreStrictEqual(e, n) {
          if (!this.ElementsAreEqual(e, n)) return !1;
          const i = SGn._getStrictElement(this._originalSequence, e),
            r = SGn._getStrictElement(this._modifiedSequence, n);
          return i === r;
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
        _ComputeDiff(e, n, i, r, s) {
          const o = [!1];
          let a = this.ComputeDiffRecursive(e, n, i, r, o);
          return s && (a = this.PrettifyChanges(a)), {
            quitEarly: o[0],
            changes: a
          };
        }
        ComputeDiffRecursive(e, n, i, r, s) {
          for (s[0] = !1; e <= n && i <= r && this.ElementsAreEqual(e, i);) e++, i++;
          for (; n >= e && r >= i && this.ElementsAreEqual(n, r);) n--, r--;
          if (e > n || i > r) {
            let d;
            return i <= r ? (j8t.Assert(e === n + 1, "originalStart should only be one more than originalEnd"), d = [new tit(e, 0, i, r - i + 1)]) : e <= n ? (j8t.Assert(i === r + 1, "modifiedStart should only be one more than modifiedEnd"), d = [new tit(e, n - e + 1, i, 0)]) : (j8t.Assert(e === n + 1, "originalStart should only be one more than originalEnd"), j8t.Assert(i === r + 1, "modifiedStart should only be one more than modifiedEnd"), d = []), d;
          }
          const o = [0],
            a = [0],
            l = this.ComputeRecursionPoint(e, n, i, r, o, a, s),
            c = o[0],
            u = a[0];
          if (l !== null) return l;
          if (!s[0]) {
            const d = this.ComputeDiffRecursive(e, c, i, u, s);
            let h = [];
            return s[0] ? h = [new tit(c + 1, n - (c + 1) + 1, u + 1, r - (u + 1) + 1)] : h = this.ComputeDiffRecursive(c + 1, n, u + 1, r, s), this.ConcatenateChanges(d, h);
          }
          return [new tit(e, n - e + 1, i, r - i + 1)];
        }
        WALKTRACE(e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y) {
          let S = null,
            k = null,
            w = new ana(),
            T = n,
            I = i,
            A = p[0] - _[0] - r,
            P = -1073741824,
            M = this.m_forwardHistory.length - 1;
          do {
            const N = A + e;
            N === T || N < I && c[N - 1] < c[N + 1] ? (d = c[N + 1], f = d - A - r, d < P && w.MarkNextChange(), P = d, w.AddModifiedElement(d + 1, f), A = N + 1 - e) : (d = c[N - 1] + 1, f = d - A - r, d < P && w.MarkNextChange(), P = d - 1, w.AddOriginalElement(d, f + 1), A = N - 1 - e), M >= 0 && (c = this.m_forwardHistory[M], e = c[0], T = 1, I = c.length - 1);
          } while (--M >= -1);
          if (S = w.getReverseChanges(), y[0]) {
            let N = p[0] + 1,
              O = _[0] + 1;
            if (S !== null && S.length > 0) {
              const U = S[S.length - 1];
              N = Math.max(N, U.getOriginalEnd()), O = Math.max(O, U.getModifiedEnd());
            }
            k = [new tit(N, h - N + 1, O, g - O + 1)];
          } else {
            w = new ana(), T = o, I = a, A = p[0] - _[0] - l, P = 1073741824, M = b ? this.m_reverseHistory.length - 1 : this.m_reverseHistory.length - 2;
            do {
              const N = A + s;
              N === T || N < I && u[N - 1] >= u[N + 1] ? (d = u[N + 1] - 1, f = d - A - l, d > P && w.MarkNextChange(), P = d + 1, w.AddOriginalElement(d + 1, f + 1), A = N + 1 - s) : (d = u[N - 1], f = d - A - l, d > P && w.MarkNextChange(), P = d, w.AddModifiedElement(d + 1, f + 1), A = N - 1 - s), M >= 0 && (u = this.m_reverseHistory[M], s = u[0], T = 1, I = u.length - 1);
            } while (--M >= -1);
            k = w.getChanges();
          }
          return this.ConcatenateChanges(S, k);
        }
        ComputeRecursionPoint(e, n, i, r, s, o, a) {
          let l = 0,
            c = 0,
            u = 0,
            d = 0,
            h = 0,
            p = 0;
          e--, i--, s[0] = 0, o[0] = 0, this.m_forwardHistory = [], this.m_reverseHistory = [];
          const f = n - e + (r - i),
            g = f + 1,
            _ = new Int32Array(g),
            b = new Int32Array(g),
            y = r - i,
            S = n - e,
            k = e - i,
            w = n - r,
            I = (S - y) % 2 === 0;
          _[y] = e, b[S] = n, a[0] = !1;
          for (let A = 1; A <= f / 2 + 1; A++) {
            let P = 0,
              M = 0;
            u = this.ClipDiagonalBound(y - A, A, y, g), d = this.ClipDiagonalBound(y + A, A, y, g);
            for (let O = u; O <= d; O += 2) {
              O === u || O < d && _[O - 1] < _[O + 1] ? l = _[O + 1] : l = _[O - 1] + 1, c = l - (O - y) - k;
              const U = l;
              for (; l < n && c < r && this.ElementsAreEqual(l + 1, c + 1);) l++, c++;
              if (_[O] = l, l + c > P + M && (P = l, M = c), !I && Math.abs(O - S) <= A - 1 && l >= b[O]) return s[0] = l, o[0] = c, U <= b[O] && A <= 1448 ? this.WALKTRACE(y, u, d, k, S, h, p, w, _, b, l, n, s, c, r, o, I, a) : null;
            }
            const N = (P - e + (M - i) - A) / 2;
            if (this.ContinueProcessingPredicate !== null && !this.ContinueProcessingPredicate(P, N)) return a[0] = !0, s[0] = P, o[0] = M, N > 0 && A <= 1448 ? this.WALKTRACE(y, u, d, k, S, h, p, w, _, b, l, n, s, c, r, o, I, a) : (e++, i++, [new tit(e, n - e + 1, i, r - i + 1)]);
            h = this.ClipDiagonalBound(S - A, A, S, g), p = this.ClipDiagonalBound(S + A, A, S, g);
            for (let O = h; O <= p; O += 2) {
              O === h || O < p && b[O - 1] >= b[O + 1] ? l = b[O + 1] - 1 : l = b[O - 1], c = l - (O - S) - w;
              const U = l;
              for (; l > e && c > i && this.ElementsAreEqual(l, c);) l--, c--;
              if (b[O] = l, I && Math.abs(O - y) <= A && l <= _[O]) return s[0] = l, o[0] = c, U >= _[O] && A <= 1448 ? this.WALKTRACE(y, u, d, k, S, h, p, w, _, b, l, n, s, c, r, o, I, a) : null;
            }
            if (A <= 1447) {
              let O = new Int32Array(d - u + 2);
              O[0] = y - u + 1, $8t.Copy2(_, u, O, 1, d - u + 1), this.m_forwardHistory.push(O), O = new Int32Array(p - h + 2), O[0] = S - h + 1, $8t.Copy2(b, h, O, 1, p - h + 1), this.m_reverseHistory.push(O);
            }
          }
          return this.WALKTRACE(y, u, d, k, S, h, p, w, _, b, l, n, s, c, r, o, I, a);
        }
        PrettifyChanges(e) {
          for (let n = 0; n < e.length; n++) {
            const i = e[n],
              r = n < e.length - 1 ? e[n + 1].originalStart : this._originalElementsOrHash.length,
              s = n < e.length - 1 ? e[n + 1].modifiedStart : this._modifiedElementsOrHash.length,
              o = i.originalLength > 0,
              a = i.modifiedLength > 0;
            for (; i.originalStart + i.originalLength < r && i.modifiedStart + i.modifiedLength < s && (!o || this.OriginalElementsAreEqual(i.originalStart, i.originalStart + i.originalLength)) && (!a || this.ModifiedElementsAreEqual(i.modifiedStart, i.modifiedStart + i.modifiedLength));) {
              const c = this.ElementsAreStrictEqual(i.originalStart, i.modifiedStart);
              if (this.ElementsAreStrictEqual(i.originalStart + i.originalLength, i.modifiedStart + i.modifiedLength) && !c) break;
              i.originalStart++, i.modifiedStart++;
            }
            const l = [null];
            if (n < e.length - 1 && this.ChangesOverlap(e[n], e[n + 1], l)) {
              e[n] = l[0], e.splice(n + 1, 1), n--;
              continue;
            }
          }
          for (let n = e.length - 1; n >= 0; n--) {
            const i = e[n];
            let r = 0,
              s = 0;
            if (n > 0) {
              const d = e[n - 1];
              r = d.originalStart + d.originalLength, s = d.modifiedStart + d.modifiedLength;
            }
            const o = i.originalLength > 0,
              a = i.modifiedLength > 0;
            let l = 0,
              c = this._boundaryScore(i.originalStart, i.originalLength, i.modifiedStart, i.modifiedLength);
            for (let d = 1;; d++) {
              const h = i.originalStart - d,
                p = i.modifiedStart - d;
              if (h < r || p < s || o && !this.OriginalElementsAreEqual(h, h + i.originalLength) || a && !this.ModifiedElementsAreEqual(p, p + i.modifiedLength)) break;
              const g = (h === r && p === s ? 5 : 0) + this._boundaryScore(h, i.originalLength, p, i.modifiedLength);
              g > c && (c = g, l = d);
            }
            i.originalStart -= l, i.modifiedStart -= l;
            const u = [null];
            if (n > 0 && this.ChangesOverlap(e[n - 1], e[n], u)) {
              e[n - 1] = u[0], e.splice(n, 1), n++;
              continue;
            }
          }
          if (this._hasStrings) for (let n = 1, i = e.length; n < i; n++) {
            const r = e[n - 1],
              s = e[n],
              o = s.originalStart - r.originalStart - r.originalLength,
              a = r.originalStart,
              l = s.originalStart + s.originalLength,
              c = l - a,
              u = r.modifiedStart,
              d = s.modifiedStart + s.modifiedLength,
              h = d - u;
            if (o < 5 && c < 20 && h < 20) {
              const p = this._findBetterContiguousSequence(a, c, u, h, o);
              if (p) {
                const [f, g] = p;
                (f !== r.originalStart + r.originalLength || g !== r.modifiedStart + r.modifiedLength) && (r.originalLength = f - r.originalStart, r.modifiedLength = g - r.modifiedStart, s.originalStart = f + o, s.modifiedStart = g + o, s.originalLength = l - s.originalStart, s.modifiedLength = d - s.modifiedStart);
              }
            }
          }
          return e;
        }
        _findBetterContiguousSequence(e, n, i, r, s) {
          if (n < s || r < s) return null;
          const o = e + n - s + 1,
            a = i + r - s + 1;
          let l = 0,
            c = 0,
            u = 0;
          for (let d = e; d < o; d++) for (let h = i; h < a; h++) {
            const p = this._contiguousSequenceScore(d, h, s);
            p > 0 && p > l && (l = p, c = d, u = h);
          }
          return l > 0 ? [c, u] : null;
        }
        _contiguousSequenceScore(e, n, i) {
          let r = 0;
          for (let s = 0; s < i; s++) {
            if (!this.ElementsAreEqual(e + s, n + s)) return 0;
            r += this._originalStringElements[e + s].length;
          }
          return r;
        }
        _OriginalIsBoundary(e) {
          return e <= 0 || e >= this._originalElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._originalStringElements[e]);
        }
        _OriginalRegionIsBoundary(e, n) {
          if (this._OriginalIsBoundary(e) || this._OriginalIsBoundary(e - 1)) return !0;
          if (n > 0) {
            const i = e + n;
            if (this._OriginalIsBoundary(i - 1) || this._OriginalIsBoundary(i)) return !0;
          }
          return !1;
        }
        _ModifiedIsBoundary(e) {
          return e <= 0 || e >= this._modifiedElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._modifiedStringElements[e]);
        }
        _ModifiedRegionIsBoundary(e, n) {
          if (this._ModifiedIsBoundary(e) || this._ModifiedIsBoundary(e - 1)) return !0;
          if (n > 0) {
            const i = e + n;
            if (this._ModifiedIsBoundary(i - 1) || this._ModifiedIsBoundary(i)) return !0;
          }
          return !1;
        }
        _boundaryScore(e, n, i, r) {
          const s = this._OriginalRegionIsBoundary(e, n) ? 1 : 0,
            o = this._ModifiedRegionIsBoundary(i, r) ? 1 : 0;
          return s + o;
        }
        ConcatenateChanges(e, n) {
          const i = [];
          if (e.length === 0 || n.length === 0) return n.length > 0 ? n : e;
          if (this.ChangesOverlap(e[e.length - 1], n[0], i)) {
            const r = new Array(e.length + n.length - 1);
            return $8t.Copy(e, 0, r, 0, e.length - 1), r[e.length - 1] = i[0], $8t.Copy(n, 1, r, e.length, n.length - 1), r;
          } else {
            const r = new Array(e.length + n.length);
            return $8t.Copy(e, 0, r, 0, e.length), $8t.Copy(n, 0, r, e.length, n.length), r;
          }
        }
        ChangesOverlap(e, n, i) {
          if (j8t.Assert(e.originalStart <= n.originalStart, "Left change is not less than or equal to right change"), j8t.Assert(e.modifiedStart <= n.modifiedStart, "Left change is not less than or equal to right change"), e.originalStart + e.originalLength >= n.originalStart || e.modifiedStart + e.modifiedLength >= n.modifiedStart) {
            const r = e.originalStart;
            let s = e.originalLength;
            const o = e.modifiedStart;
            let a = e.modifiedLength;
            return e.originalStart + e.originalLength >= n.originalStart && (s = n.originalStart + n.originalLength - e.originalStart), e.modifiedStart + e.modifiedLength >= n.modifiedStart && (a = n.modifiedStart + n.modifiedLength - e.modifiedStart), i[0] = new tit(r, s, o, a), !0;
          } else return i[0] = null, !1;
        }
        ClipDiagonalBound(e, n, i, r) {
          if (e >= 0 && e < r) return e;
          const s = i,
            o = r - i - 1,
            a = n % 2 === 0;
          if (e < 0) {
            const l = s % 2 === 0;
            return a === l ? 0 : 1;
          } else {
            const l = o % 2 === 0;
            return a === l ? r - 1 : r - 2;
          }
        }
      }, Q_1 = new Uint32Array(65536);
    }
  });
function fui(t) {
  return typeof t == "object" && "visibility" in t && "data" in t;
}
function H8t(t) {
  switch (t) {
    case !0:
      return 1;
    case !1:
      return 0;
    default:
      return t;
  }
}
function lna(t) {
  return typeof t.collapsible == "boolean";
}
var Bph,
  OPr = L({
    "indexTreeModel.js"() {
      "use strict";

      E(), DHe(), ho(), Xn(), Iei(), mui(), qt(), PT(), Bph = class {
        constructor(t, e, n = {}) {
          this.user = t, this.rootRef = [], this.eventBufferer = new Ppn(), this._onDidSpliceModel = new Ze(), this.onDidSpliceModel = this._onDidSpliceModel.event, this._onDidSpliceRenderedNodes = new Ze(), this.onDidSpliceRenderedNodes = this._onDidSpliceRenderedNodes.event, this._onDidChangeCollapseState = new Ze(), this.onDidChangeCollapseState = this.eventBufferer.wrapEvent(this._onDidChangeCollapseState.event), this._onDidChangeRenderNodeCount = new Ze(), this.onDidChangeRenderNodeCount = this.eventBufferer.wrapEvent(this._onDidChangeRenderNodeCount.event), this.refilterDelayer = new OI(Ypn), this.collapseByDefault = typeof n.collapseByDefault > "u" ? !1 : n.collapseByDefault, this.allowNonCollapsibleParents = n.allowNonCollapsibleParents ?? !1, this.filter = n.filter, this.autoExpandSingleChildren = typeof n.autoExpandSingleChildren > "u" ? !1 : n.autoExpandSingleChildren, this.root = {
            parent: void 0,
            element: e,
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
        splice(t, e, n = ip.empty(), i = {}) {
          if (t.length === 0) throw new Pz(this.user, "Invalid tree location");
          i.diffIdentityProvider ? this.spliceSmart(i.diffIdentityProvider, t, e, n, i) : this.spliceSimple(t, e, n, i);
        }
        spliceSmart(t, e, n, i = ip.empty(), r, s = r.diffDepth ?? 0) {
          const {
            parentNode: o
          } = this.getParentNodeWithListIndex(e);
          if (!o.lastDiffIds) return this.spliceSimple(e, n, i, r);
          const a = [...i],
            l = e[e.length - 1],
            c = new Jbn({
              getElements: () => o.lastDiffIds
            }, {
              getElements: () => [...o.children.slice(0, l), ...a, ...o.children.slice(l + n)].map(f => t.getId(f.element).toString())
            }).ComputeDiff(!1);
          if (c.quitEarly) return o.lastDiffIds = void 0, this.spliceSimple(e, n, a, r);
          const u = e.slice(0, -1),
            d = (f, g, _) => {
              if (s > 0) for (let b = 0; b < _; b++) f--, g--, this.spliceSmart(t, [...u, f, 0], Number.MAX_SAFE_INTEGER, a[g].children, r, s - 1);
            };
          let h = Math.min(o.children.length, l + n),
            p = a.length;
          for (const f of c.changes.sort((g, _) => _.originalStart - g.originalStart)) d(h, p, h - (f.originalStart + f.originalLength)), h = f.originalStart, p = f.modifiedStart - l, this.spliceSimple([...u, h], f.originalLength, ip.slice(a, p, p + f.modifiedLength), r);
          d(h, p, h);
        }
        spliceSimple(t, e, n = ip.empty(), {
          onDidCreateNode: i,
          onDidDeleteNode: r,
          diffIdentityProvider: s
        }) {
          const {
              parentNode: o,
              listIndex: a,
              revealed: l,
              visible: c
            } = this.getParentNodeWithListIndex(t),
            u = [],
            d = ip.map(n, k => this.createTreeNode(k, o, o.visible ? 1 : 0, l, u, i)),
            h = t[t.length - 1];
          let p = 0;
          for (let k = h; k >= 0 && k < o.children.length; k--) {
            const w = o.children[k];
            if (w.visible) {
              p = w.visibleChildIndex;
              break;
            }
          }
          const f = [];
          let g = 0,
            _ = 0;
          for (const k of d) f.push(k), _ += k.renderNodeCount, k.visible && (k.visibleChildIndex = p + g++);
          const b = Nbr(o.children, h, e, f);
          s ? o.lastDiffIds ? Nbr(o.lastDiffIds, h, e, f.map(k => s.getId(k.element).toString())) : o.lastDiffIds = o.children.map(k => s.getId(k.element).toString()) : o.lastDiffIds = void 0;
          let y = 0;
          for (const k of b) k.visible && y++;
          if (y !== 0) for (let k = h + f.length; k < o.children.length; k++) {
            const w = o.children[k];
            w.visible && (w.visibleChildIndex -= y);
          }
          if (o.visibleChildrenCount += g - y, b.length > 0 && r) {
            const k = w => {
              r(w), w.children.forEach(k);
            };
            b.forEach(k);
          }
          if (l && c) {
            const k = b.reduce((w, T) => w + (T.visible ? T.renderNodeCount : 0), 0);
            this._updateAncestorsRenderNodeCount(o, _ - k), this._onDidSpliceRenderedNodes.fire({
              start: a,
              deleteCount: k,
              elements: u
            });
          }
          this._onDidSpliceModel.fire({
            insertedNodes: f,
            deletedNodes: b
          });
          let S = o;
          for (; S;) {
            if (S.visibility === 2) {
              this.refilterDelayer.trigger(() => this.refilter());
              break;
            }
            S = S.parent;
          }
        }
        rerender(t) {
          if (t.length === 0) throw new Pz(this.user, "Invalid tree location");
          const {
            node: e,
            listIndex: n,
            revealed: i
          } = this.getTreeNodeWithListIndex(t);
          e.visible && i && this._onDidSpliceRenderedNodes.fire({
            start: n,
            deleteCount: 1,
            elements: [e]
          });
        }
        has(t) {
          return this.hasTreeNode(t);
        }
        getListIndex(t) {
          const {
            listIndex: e,
            visible: n,
            revealed: i
          } = this.getTreeNodeWithListIndex(t);
          return n && i ? e : -1;
        }
        getListRenderCount(t) {
          return this.getTreeNode(t).renderNodeCount;
        }
        isCollapsible(t) {
          return this.getTreeNode(t).collapsible;
        }
        setCollapsible(t, e) {
          const n = this.getTreeNode(t);
          typeof e > "u" && (e = !n.collapsible);
          const i = {
            collapsible: e
          };
          return this.eventBufferer.bufferEvents(() => this._setCollapseState(t, i));
        }
        isCollapsed(t) {
          return this.getTreeNode(t).collapsed;
        }
        setCollapsed(t, e, n) {
          const i = this.getTreeNode(t);
          typeof e > "u" && (e = !i.collapsed);
          const r = {
            collapsed: e,
            recursive: n || !1
          };
          return this.eventBufferer.bufferEvents(() => this._setCollapseState(t, r));
        }
        _setCollapseState(t, e) {
          const {
              node: n,
              listIndex: i,
              revealed: r
            } = this.getTreeNodeWithListIndex(t),
            s = this._setListNodeCollapseState(n, i, r, e);
          if (n !== this.root && this.autoExpandSingleChildren && s && !lna(e) && n.collapsible && !n.collapsed && !e.recursive) {
            let o = -1;
            for (let a = 0; a < n.children.length; a++) if (n.children[a].visible) if (o > -1) {
              o = -1;
              break;
            } else o = a;
            o > -1 && this._setCollapseState([...t, o], e);
          }
          return s;
        }
        _setListNodeCollapseState(t, e, n, i) {
          const r = this._setNodeCollapseState(t, i, !1);
          if (!n || !t.visible || !r) return r;
          const s = t.renderNodeCount,
            o = this.updateNodeAfterCollapseChange(t),
            a = s - (e === -1 ? 0 : 1);
          return this._onDidSpliceRenderedNodes.fire({
            start: e + 1,
            deleteCount: a,
            elements: o.slice(1)
          }), r;
        }
        _setNodeCollapseState(t, e, n) {
          let i;
          if (t === this.root ? i = !1 : (lna(e) ? (i = t.collapsible !== e.collapsible, t.collapsible = e.collapsible) : t.collapsible ? (i = t.collapsed !== e.collapsed, t.collapsed = e.collapsed) : i = !1, i && this._onDidChangeCollapseState.fire({
            node: t,
            deep: n
          })), !lna(e) && e.recursive) for (const r of t.children) i = this._setNodeCollapseState(r, e, !0) || i;
          return i;
        }
        expandTo(t) {
          this.eventBufferer.bufferEvents(() => {
            let e = this.getTreeNode(t);
            for (; e.parent;) e = e.parent, t = t.slice(0, t.length - 1), e.collapsed && this._setCollapseState(t, {
              collapsed: !1,
              recursive: !1
            });
          });
        }
        refilter() {
          const t = this.root.renderNodeCount,
            e = this.updateNodeAfterFilterChange(this.root);
          this._onDidSpliceRenderedNodes.fire({
            start: 0,
            deleteCount: t,
            elements: e
          }), this.refilterDelayer.cancel();
        }
        createTreeNode(t, e, n, i, r, s) {
          const o = {
              parent: e,
              element: t.element,
              children: [],
              depth: e.depth + 1,
              visibleChildrenCount: 0,
              visibleChildIndex: -1,
              collapsible: typeof t.collapsible == "boolean" ? t.collapsible : typeof t.collapsed < "u",
              collapsed: typeof t.collapsed > "u" ? this.collapseByDefault : t.collapsed,
              renderNodeCount: 1,
              visibility: 1,
              visible: !0,
              filterData: void 0
            },
            a = this._filterNode(o, n);
          o.visibility = a, i && r.push(o);
          const l = t.children || ip.empty(),
            c = i && a !== 0 && !o.collapsed;
          let u = 0,
            d = 1;
          for (const h of l) {
            const p = this.createTreeNode(h, o, a, c, r, s);
            o.children.push(p), d += p.renderNodeCount, p.visible && (p.visibleChildIndex = u++);
          }
          return this.allowNonCollapsibleParents || (o.collapsible = o.collapsible || o.children.length > 0), o.visibleChildrenCount = u, o.visible = a === 2 ? u > 0 : a === 1, o.visible ? o.collapsed || (o.renderNodeCount = d) : (o.renderNodeCount = 0, i && r.pop()), s?.(o), o;
        }
        updateNodeAfterCollapseChange(t) {
          const e = t.renderNodeCount,
            n = [];
          return this._updateNodeAfterCollapseChange(t, n), this._updateAncestorsRenderNodeCount(t.parent, n.length - e), n;
        }
        _updateNodeAfterCollapseChange(t, e) {
          if (t.visible === !1) return 0;
          if (e.push(t), t.renderNodeCount = 1, !t.collapsed) for (const n of t.children) t.renderNodeCount += this._updateNodeAfterCollapseChange(n, e);
          return this._onDidChangeRenderNodeCount.fire(t), t.renderNodeCount;
        }
        updateNodeAfterFilterChange(t) {
          const e = t.renderNodeCount,
            n = [];
          return this._updateNodeAfterFilterChange(t, t.visible ? 1 : 0, n), this._updateAncestorsRenderNodeCount(t.parent, n.length - e), n;
        }
        _updateNodeAfterFilterChange(t, e, n, i = !0) {
          let r;
          if (t !== this.root) {
            if (r = this._filterNode(t, e), r === 0) return t.visible = !1, t.renderNodeCount = 0, !1;
            i && n.push(t);
          }
          const s = n.length;
          t.renderNodeCount = t === this.root ? 0 : 1;
          let o = !1;
          if (!t.collapsed || r !== 0) {
            let a = 0;
            for (const l of t.children) o = this._updateNodeAfterFilterChange(l, r, n, i && !t.collapsed) || o, l.visible && (l.visibleChildIndex = a++);
            t.visibleChildrenCount = a;
          } else t.visibleChildrenCount = 0;
          return t !== this.root && (t.visible = r === 2 ? o : r === 1, t.visibility = r), t.visible ? t.collapsed || (t.renderNodeCount += n.length - s) : (t.renderNodeCount = 0, i && n.pop()), this._onDidChangeRenderNodeCount.fire(t), t.visible;
        }
        _updateAncestorsRenderNodeCount(t, e) {
          if (e !== 0) for (; t;) t.renderNodeCount += e, this._onDidChangeRenderNodeCount.fire(t), t = t.parent;
        }
        _filterNode(t, e) {
          const n = this.filter ? this.filter.filter(t.element, e) : 1;
          return typeof n == "boolean" ? (t.filterData = void 0, n ? 1 : 0) : fui(n) ? (t.filterData = n.data, H8t(n.visibility)) : (t.filterData = void 0, H8t(n));
        }
        hasTreeNode(t, e = this.root) {
          if (!t || t.length === 0) return !0;
          const [n, ...i] = t;
          return n < 0 || n > e.children.length ? !1 : this.hasTreeNode(i, e.children[n]);
        }
        getTreeNode(t, e = this.root) {
          if (!t || t.length === 0) return e;
          const [n, ...i] = t;
          if (n < 0 || n > e.children.length) throw new Pz(this.user, "Invalid tree location");
          return this.getTreeNode(i, e.children[n]);
        }
        getTreeNodeWithListIndex(t) {
          if (t.length === 0) return {
            node: this.root,
            listIndex: -1,
            revealed: !0,
            visible: !1
          };
          const {
              parentNode: e,
              listIndex: n,
              revealed: i,
              visible: r
            } = this.getParentNodeWithListIndex(t),
            s = t[t.length - 1];
          if (s < 0 || s > e.children.length) throw new Pz(this.user, "Invalid tree location");
          const o = e.children[s];
          return {
            node: o,
            listIndex: n,
            revealed: i,
            visible: r && o.visible
          };
        }
        getParentNodeWithListIndex(t, e = this.root, n = 0, i = !0, r = !0) {
          const [s, ...o] = t;
          if (s < 0 || s > e.children.length) throw new Pz(this.user, "Invalid tree location");
          for (let a = 0; a < s; a++) n += e.children[a].renderNodeCount;
          return i = i && !e.collapsed, r = r && e.visible, o.length === 0 ? {
            parentNode: e,
            listIndex: n,
            revealed: i,
            visible: r
          } : this.getParentNodeWithListIndex(o, e.children[s], n + 1, i, r);
        }
        getNode(t = []) {
          return this.getTreeNode(t);
        }
        getNodeLocation(t) {
          const e = [];
          let n = t;
          for (; n.parent;) e.push(n.parent.children.indexOf(n)), n = n.parent;
          return e.reverse();
        }
        getParentNodeLocation(t) {
          if (t.length !== 0) return t.length === 1 ? [] : g8(t)[0];
        }
        getFirstElementChild(t) {
          const e = this.getTreeNode(t);
          if (e.children.length !== 0) return e.children[0].element;
        }
        getLastElementAncestor(t = []) {
          const e = this.getTreeNode(t);
          if (e.children.length !== 0) return this._getLastElementAncestor(e);
        }
        _getLastElementAncestor(t) {
          return t.children.length === 0 ? t.element : this._getLastElementAncestor(t.children[t.children.length - 1]);
        }
      };
    }
  }),
  Z_1 = L({
    "tree.css"() {}
  });
function cna(t) {
  return t instanceof H1t ? new jph(t) : t;
}
function J_1(t, e, n) {
  return n && {
    ...n,
    identityProvider: n.identityProvider && {
      getId(i) {
        return n.identityProvider.getId(i.element);
      }
    },
    dnd: n.dnd && e.add(new $ph(t, n.dnd)),
    multipleSelectionController: n.multipleSelectionController && {
      isSelectionSingleChangeEvent(i) {
        return n.multipleSelectionController.isSelectionSingleChangeEvent({
          ...i,
          element: i.element
        });
      },
      isSelectionRangeChangeEvent(i) {
        return n.multipleSelectionController.isSelectionRangeChangeEvent({
          ...i,
          element: i.element
        });
      }
    },
    accessibilityProvider: n.accessibilityProvider && {
      ...n.accessibilityProvider,
      getSetSize(i) {
        const r = t(),
          s = r.getNodeLocation(i),
          o = r.getParentNodeLocation(s);
        return r.getNode(o).visibleChildrenCount;
      },
      getPosInSet(i) {
        return i.visibleChildIndex + 1;
      },
      isChecked: n.accessibilityProvider && n.accessibilityProvider.isChecked ? i => n.accessibilityProvider.isChecked(i.element) : void 0,
      getRole: n.accessibilityProvider && n.accessibilityProvider.getRole ? i => n.accessibilityProvider.getRole(i.element) : () => "treeitem",
      getAriaLabel(i) {
        return n.accessibilityProvider.getAriaLabel(i.element);
      },
      getWidgetAriaLabel() {
        return n.accessibilityProvider.getWidgetAriaLabel();
      },
      getWidgetRole: n.accessibilityProvider && n.accessibilityProvider.getWidgetRole ? () => n.accessibilityProvider.getWidgetRole() : () => "tree",
      getAriaLevel: n.accessibilityProvider && n.accessibilityProvider.getAriaLevel ? i => n.accessibilityProvider.getAriaLevel(i.element) : i => i.depth,
      getActiveDescendantId: n.accessibilityProvider.getActiveDescendantId && (i => n.accessibilityProvider.getActiveDescendantId(i.element))
    },
    keyboardNavigationLabelProvider: n.keyboardNavigationLabelProvider && {
      ...n.keyboardNavigationLabelProvider,
      getKeyboardNavigationLabel(i) {
        return n.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(i.element);
      }
    }
  };
}
function eb1(t, e) {
  const n = e.toLowerCase().indexOf(t);
  let i;
  if (n > -1) {
    i = [Number.MAX_SAFE_INTEGER, 0];
    for (let r = t.length; r > 0; r--) i.push(n + r - 1);
  }
  return i;
}
function tb1(t, e) {
  return t.position === e.position && Uph(t, e);
}
function Uph(t, e) {
  return t.node.element === e.node.element && t.startIndex === e.startIndex && t.height === e.height && t.endIndex === e.endIndex;
}
function eyn(t) {
  let e = eit.Unknown;
  return GVo(t.browserEvent.target, "monaco-tl-twistie", "monaco-tl-row") ? e = eit.Twistie : GVo(t.browserEvent.target, "monaco-tl-contents", "monaco-tl-row") ? e = eit.Element : GVo(t.browserEvent.target, "monaco-tree-type-filter", "monaco-list") && (e = eit.Filter), {
    browserEvent: t.browserEvent,
    element: t.element ? t.element.element : null,
    target: e
  };
}
function nb1(t) {
  const e = _ci(t.browserEvent.target);
  return {
    element: t.element ? t.element.element : null,
    browserEvent: t.browserEvent,
    anchor: t.anchor,
    isStickyScroll: e
  };
}
function FPr(t, e) {
  e(t), t.children.forEach(n => FPr(n, e));
}