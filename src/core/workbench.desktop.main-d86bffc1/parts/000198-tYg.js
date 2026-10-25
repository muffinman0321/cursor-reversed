function tYg(e, t, n) {
  return new f9t(new cps(e), new cps(t)).ComputeDiff(n).changes;
}
var cps,
  hvt,
  pvt,
  lps,
  f9t,
  nYg,
  vkn = W({
    "diff.js"() {
      "use strict";

      I(), eYg(), t_(), cps = class {
        constructor(e) {
          this.source = e;
        }
        getElements() {
          const e = this.source,
            t = new Int32Array(e.length);
          for (let n = 0, i = e.length; n < i; n++) t[n] = e.charCodeAt(n);
          return t;
        }
      }, hvt = class {
        static Assert(e, t) {
          if (!e) throw new Error(t);
        }
      }, pvt = class {
        static Copy(e, t, n, i, r) {
          for (let s = 0; s < r; s++) n[i + s] = e[t + s];
        }
        static Copy2(e, t, n, i, r) {
          for (let s = 0; s < r; s++) n[i + s] = e[t + s];
        }
      }, lps = class {
        constructor() {
          this.m_changes = [], this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824, this.m_originalCount = 0, this.m_modifiedCount = 0;
        }
        MarkNextChange() {
          (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.m_changes.push(new w6e(this.m_originalStart, this.m_originalCount, this.m_modifiedStart, this.m_modifiedCount)), this.m_originalCount = 0, this.m_modifiedCount = 0, this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824;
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
      }, f9t = class $an {
        constructor(t, n, i = null) {
          this.ContinueProcessingPredicate = i, this._originalSequence = t, this._modifiedSequence = n;
          const [r, s, o] = $an._getElements(t),
            [a, c, l] = $an._getElements(n);
          this._hasStrings = o && l, this._originalStringElements = r, this._originalElementsOrHash = s, this._modifiedStringElements = a, this._modifiedElementsOrHash = c, this.m_forwardHistory = [], this.m_reverseHistory = [];
        }
        static _isStringArray(t) {
          return t.length > 0 && typeof t[0] == "string";
        }
        static _getElements(t) {
          const n = t.getElements();
          if ($an._isStringArray(n)) {
            const i = new Int32Array(n.length);
            for (let r = 0, s = n.length; r < s; r++) i[r] = cee(n[r], 0);
            return [n, i, !0];
          }
          return n instanceof Int32Array ? [[], n, !1] : [[], new Int32Array(n), !1];
        }
        ElementsAreEqual(t, n) {
          return this._originalElementsOrHash[t] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[t] === this._modifiedStringElements[n] : !0;
        }
        ElementsAreStrictEqual(t, n) {
          if (!this.ElementsAreEqual(t, n)) return !1;
          const i = $an._getStrictElement(this._originalSequence, t),
            r = $an._getStrictElement(this._modifiedSequence, n);
          return i === r;
        }
        static _getStrictElement(t, n) {
          return typeof t.getStrictElement == "function" ? t.getStrictElement(n) : null;
        }
        OriginalElementsAreEqual(t, n) {
          return this._originalElementsOrHash[t] !== this._originalElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[t] === this._originalStringElements[n] : !0;
        }
        ModifiedElementsAreEqual(t, n) {
          return this._modifiedElementsOrHash[t] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._modifiedStringElements[t] === this._modifiedStringElements[n] : !0;
        }
        ComputeDiff(t) {
          return this._ComputeDiff(0, this._originalElementsOrHash.length - 1, 0, this._modifiedElementsOrHash.length - 1, t);
        }
        _ComputeDiff(t, n, i, r, s) {
          const o = [!1];
          let a = this.ComputeDiffRecursive(t, n, i, r, o);
          return s && (a = this.PrettifyChanges(a)), {
            quitEarly: o[0],
            changes: a
          };
        }
        ComputeDiffRecursive(t, n, i, r, s) {
          for (s[0] = !1; t <= n && i <= r && this.ElementsAreEqual(t, i);) t++, i++;
          for (; n >= t && r >= i && this.ElementsAreEqual(n, r);) n--, r--;
          if (t > n || i > r) {
            let h;
            return i <= r ? (hvt.Assert(t === n + 1, "originalStart should only be one more than originalEnd"), h = [new w6e(t, 0, i, r - i + 1)]) : t <= n ? (hvt.Assert(i === r + 1, "modifiedStart should only be one more than modifiedEnd"), h = [new w6e(t, n - t + 1, i, 0)]) : (hvt.Assert(t === n + 1, "originalStart should only be one more than originalEnd"), hvt.Assert(i === r + 1, "modifiedStart should only be one more than modifiedEnd"), h = []), h;
          }
          const o = [0],
            a = [0],
            c = this.ComputeRecursionPoint(t, n, i, r, o, a, s),
            l = o[0],
            u = a[0];
          if (c !== null) return c;
          if (!s[0]) {
            const h = this.ComputeDiffRecursive(t, l, i, u, s);
            let p = [];
            return s[0] ? p = [new w6e(l + 1, n - (l + 1) + 1, u + 1, r - (u + 1) + 1)] : p = this.ComputeDiffRecursive(l + 1, n, u + 1, r, s), this.ConcatenateChanges(h, p);
          }
          return [new w6e(t, n - t + 1, i, r - i + 1)];
        }
        WALKTRACE(t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w) {
          let E = null,
            x = null,
            A = new lps(),
            M = n,
            D = i,
            L = g[0] - b[0] - r,
            O = -1073741824,
            F = this.m_forwardHistory.length - 1;
          do {
            const H = L + t;
            H === M || H < D && l[H - 1] < l[H + 1] ? (h = l[H + 1], f = h - L - r, h < O && A.MarkNextChange(), O = h, A.AddModifiedElement(h + 1, f), L = H + 1 - t) : (h = l[H - 1] + 1, f = h - L - r, h < O && A.MarkNextChange(), O = h - 1, A.AddOriginalElement(h, f + 1), L = H - 1 - t), F >= 0 && (l = this.m_forwardHistory[F], t = l[0], M = 1, D = l.length - 1);
          } while (--F >= -1);
          if (E = A.getReverseChanges(), w[0]) {
            let H = g[0] + 1,
              B = b[0] + 1;
            if (E !== null && E.length > 0) {
              const G = E[E.length - 1];
              H = Math.max(H, G.getOriginalEnd()), B = Math.max(B, G.getModifiedEnd());
            }
            x = [new w6e(H, p - H + 1, B, v - B + 1)];
          } else {
            A = new lps(), M = o, D = a, L = g[0] - b[0] - c, O = 1073741824, F = y ? this.m_reverseHistory.length - 1 : this.m_reverseHistory.length - 2;
            do {
              const H = L + s;
              H === M || H < D && u[H - 1] >= u[H + 1] ? (h = u[H + 1] - 1, f = h - L - c, h > O && A.MarkNextChange(), O = h + 1, A.AddOriginalElement(h + 1, f + 1), L = H + 1 - s) : (h = u[H - 1], f = h - L - c, h > O && A.MarkNextChange(), O = h, A.AddModifiedElement(h + 1, f + 1), L = H - 1 - s), F >= 0 && (u = this.m_reverseHistory[F], s = u[0], M = 1, D = u.length - 1);
            } while (--F >= -1);
            x = A.getChanges();
          }
          return this.ConcatenateChanges(E, x);
        }
        ComputeRecursionPoint(t, n, i, r, s, o, a) {
          let c = 0,
            l = 0,
            u = 0,
            h = 0,
            p = 0,
            g = 0;
          t--, i--, s[0] = 0, o[0] = 0, this.m_forwardHistory = [], this.m_reverseHistory = [];
          const f = n - t + (r - i),
            v = f + 1,
            b = new Int32Array(v),
            y = new Int32Array(v),
            w = r - i,
            E = n - t,
            x = t - i,
            A = n - r,
            D = (E - w) % 2 === 0;
          b[w] = t, y[E] = n, a[0] = !1;
          for (let L = 1; L <= f / 2 + 1; L++) {
            let O = 0,
              F = 0;
            u = this.ClipDiagonalBound(w - L, L, w, v), h = this.ClipDiagonalBound(w + L, L, w, v);
            for (let B = u; B <= h; B += 2) {
              B === u || B < h && b[B - 1] < b[B + 1] ? c = b[B + 1] : c = b[B - 1] + 1, l = c - (B - w) - x;
              const G = c;
              for (; c < n && l < r && this.ElementsAreEqual(c + 1, l + 1);) c++, l++;
              if (b[B] = c, c + l > O + F && (O = c, F = l), !D && Math.abs(B - E) <= L - 1 && c >= y[B]) return s[0] = c, o[0] = l, G <= y[B] && L <= 1448 ? this.WALKTRACE(w, u, h, x, E, p, g, A, b, y, c, n, s, l, r, o, D, a) : null;
            }
            const H = (O - t + (F - i) - L) / 2;
            if (this.ContinueProcessingPredicate !== null && !this.ContinueProcessingPredicate(O, H)) return a[0] = !0, s[0] = O, o[0] = F, H > 0 && L <= 1448 ? this.WALKTRACE(w, u, h, x, E, p, g, A, b, y, c, n, s, l, r, o, D, a) : (t++, i++, [new w6e(t, n - t + 1, i, r - i + 1)]);
            p = this.ClipDiagonalBound(E - L, L, E, v), g = this.ClipDiagonalBound(E + L, L, E, v);
            for (let B = p; B <= g; B += 2) {
              B === p || B < g && y[B - 1] >= y[B + 1] ? c = y[B + 1] - 1 : c = y[B - 1], l = c - (B - E) - A;
              const G = c;
              for (; c > t && l > i && this.ElementsAreEqual(c, l);) c--, l--;
              if (y[B] = c, D && Math.abs(B - w) <= L && c <= b[B]) return s[0] = c, o[0] = l, G >= b[B] && L <= 1448 ? this.WALKTRACE(w, u, h, x, E, p, g, A, b, y, c, n, s, l, r, o, D, a) : null;
            }
            if (L <= 1447) {
              let B = new Int32Array(h - u + 2);
              B[0] = w - u + 1, pvt.Copy2(b, u, B, 1, h - u + 1), this.m_forwardHistory.push(B), B = new Int32Array(g - p + 2), B[0] = E - p + 1, pvt.Copy2(y, p, B, 1, g - p + 1), this.m_reverseHistory.push(B);
            }
          }
          return this.WALKTRACE(w, u, h, x, E, p, g, A, b, y, c, n, s, l, r, o, D, a);
        }
        PrettifyChanges(t) {
          for (let n = 0; n < t.length; n++) {
            const i = t[n],
              r = n < t.length - 1 ? t[n + 1].originalStart : this._originalElementsOrHash.length,
              s = n < t.length - 1 ? t[n + 1].modifiedStart : this._modifiedElementsOrHash.length,
              o = i.originalLength > 0,
              a = i.modifiedLength > 0;
            for (; i.originalStart + i.originalLength < r && i.modifiedStart + i.modifiedLength < s && (!o || this.OriginalElementsAreEqual(i.originalStart, i.originalStart + i.originalLength)) && (!a || this.ModifiedElementsAreEqual(i.modifiedStart, i.modifiedStart + i.modifiedLength));) {
              const l = this.ElementsAreStrictEqual(i.originalStart, i.modifiedStart);
              if (this.ElementsAreStrictEqual(i.originalStart + i.originalLength, i.modifiedStart + i.modifiedLength) && !l) break;
              i.originalStart++, i.modifiedStart++;
            }
            const c = [null];
            if (n < t.length - 1 && this.ChangesOverlap(t[n], t[n + 1], c)) {
              t[n] = c[0], t.splice(n + 1, 1), n--;
              continue;
            }
          }
          for (let n = t.length - 1; n >= 0; n--) {
            const i = t[n];
            let r = 0,
              s = 0;
            if (n > 0) {
              const h = t[n - 1];
              r = h.originalStart + h.originalLength, s = h.modifiedStart + h.modifiedLength;
            }
            const o = i.originalLength > 0,
              a = i.modifiedLength > 0;
            let c = 0,
              l = this._boundaryScore(i.originalStart, i.originalLength, i.modifiedStart, i.modifiedLength);
            for (let h = 1;; h++) {
              const p = i.originalStart - h,
                g = i.modifiedStart - h;
              if (p < r || g < s || o && !this.OriginalElementsAreEqual(p, p + i.originalLength) || a && !this.ModifiedElementsAreEqual(g, g + i.modifiedLength)) break;
              const v = (p === r && g === s ? 5 : 0) + this._boundaryScore(p, i.originalLength, g, i.modifiedLength);
              v > l && (l = v, c = h);
            }
            i.originalStart -= c, i.modifiedStart -= c;
            const u = [null];
            if (n > 0 && this.ChangesOverlap(t[n - 1], t[n], u)) {
              t[n - 1] = u[0], t.splice(n, 1), n++;
              continue;
            }
          }
          if (this._hasStrings) for (let n = 1, i = t.length; n < i; n++) {
            const r = t[n - 1],
              s = t[n],
              o = s.originalStart - r.originalStart - r.originalLength,
              a = r.originalStart,
              c = s.originalStart + s.originalLength,
              l = c - a,
              u = r.modifiedStart,
              h = s.modifiedStart + s.modifiedLength,
              p = h - u;
            if (o < 5 && l < 20 && p < 20) {
              const g = this._findBetterContiguousSequence(a, l, u, p, o);
              if (g) {
                const [f, v] = g;
                (f !== r.originalStart + r.originalLength || v !== r.modifiedStart + r.modifiedLength) && (r.originalLength = f - r.originalStart, r.modifiedLength = v - r.modifiedStart, s.originalStart = f + o, s.modifiedStart = v + o, s.originalLength = c - s.originalStart, s.modifiedLength = h - s.modifiedStart);
              }
            }
          }
          return t;
        }
        _findBetterContiguousSequence(t, n, i, r, s) {
          if (n < s || r < s) return null;
          const o = t + n - s + 1,
            a = i + r - s + 1;
          let c = 0,
            l = 0,
            u = 0;
          for (let h = t; h < o; h++) for (let p = i; p < a; p++) {
            const g = this._contiguousSequenceScore(h, p, s);
            g > 0 && g > c && (c = g, l = h, u = p);
          }
          return c > 0 ? [l, u] : null;
        }
        _contiguousSequenceScore(t, n, i) {
          let r = 0;
          for (let s = 0; s < i; s++) {
            if (!this.ElementsAreEqual(t + s, n + s)) return 0;
            r += this._originalStringElements[t + s].length;
          }
          return r;
        }
        _OriginalIsBoundary(t) {
          return t <= 0 || t >= this._originalElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._originalStringElements[t]);
        }
        _OriginalRegionIsBoundary(t, n) {
          if (this._OriginalIsBoundary(t) || this._OriginalIsBoundary(t - 1)) return !0;
          if (n > 0) {
            const i = t + n;
            if (this._OriginalIsBoundary(i - 1) || this._OriginalIsBoundary(i)) return !0;
          }
          return !1;
        }
        _ModifiedIsBoundary(t) {
          return t <= 0 || t >= this._modifiedElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._modifiedStringElements[t]);
        }
        _ModifiedRegionIsBoundary(t, n) {
          if (this._ModifiedIsBoundary(t) || this._ModifiedIsBoundary(t - 1)) return !0;
          if (n > 0) {
            const i = t + n;
            if (this._ModifiedIsBoundary(i - 1) || this._ModifiedIsBoundary(i)) return !0;
          }
          return !1;
        }
        _boundaryScore(t, n, i, r) {
          const s = this._OriginalRegionIsBoundary(t, n) ? 1 : 0,
            o = this._ModifiedRegionIsBoundary(i, r) ? 1 : 0;
          return s + o;
        }
        ConcatenateChanges(t, n) {
          const i = [];
          if (t.length === 0 || n.length === 0) return n.length > 0 ? n : t;
          if (this.ChangesOverlap(t[t.length - 1], n[0], i)) {
            const r = new Array(t.length + n.length - 1);
            return pvt.Copy(t, 0, r, 0, t.length - 1), r[t.length - 1] = i[0], pvt.Copy(n, 1, r, t.length, n.length - 1), r;
          } else {
            const r = new Array(t.length + n.length);
            return pvt.Copy(t, 0, r, 0, t.length), pvt.Copy(n, 0, r, t.length, n.length), r;
          }
        }
        ChangesOverlap(t, n, i) {
          if (hvt.Assert(t.originalStart <= n.originalStart, "Left change is not less than or equal to right change"), hvt.Assert(t.modifiedStart <= n.modifiedStart, "Left change is not less than or equal to right change"), t.originalStart + t.originalLength >= n.originalStart || t.modifiedStart + t.modifiedLength >= n.modifiedStart) {
            const r = t.originalStart;
            let s = t.originalLength;
            const o = t.modifiedStart;
            let a = t.modifiedLength;
            return t.originalStart + t.originalLength >= n.originalStart && (s = n.originalStart + n.originalLength - t.originalStart), t.modifiedStart + t.modifiedLength >= n.modifiedStart && (a = n.modifiedStart + n.modifiedLength - t.modifiedStart), i[0] = new w6e(r, s, o, a), !0;
          } else return i[0] = null, !1;
        }
        ClipDiagonalBound(t, n, i, r) {
          if (t >= 0 && t < r) return t;
          const s = i,
            o = r - i - 1,
            a = n % 2 === 0;
          if (t < 0) {
            const c = s % 2 === 0;
            return a === c ? 0 : 1;
          } else {
            const c = o % 2 === 0;
            return a === c ? r - 1 : r - 2;
          }
        }
      }, nYg = new Uint32Array(65536);
    }
  });
function _kn(e) {
  return typeof e == "object" && "visibility" in e && "data" in e;
}
function mvt(e) {
  switch (e) {
    case !0:
      return 1;
    case !1:
      return 0;
    default:
      return e;
  }
}
function ups(e) {
  return typeof e.collapsible == "boolean";
}
var arl,
  Y1i = W({
    "indexTreeModel.js"() {
      "use strict";

      I(), GU(), br(), gn(), WFt(), vkn(), Ct(), Ag(), arl = class {
        constructor(e, t, n = {}) {
          this.user = e, this.rootRef = [], this.eventBufferer = new wFt(), this._onDidSpliceModel = new be(), this.onDidSpliceModel = this._onDidSpliceModel.event, this._onDidSpliceRenderedNodes = new be(), this.onDidSpliceRenderedNodes = this._onDidSpliceRenderedNodes.event, this._onDidChangeCollapseState = new be(), this.onDidChangeCollapseState = this.eventBufferer.wrapEvent(this._onDidChangeCollapseState.event), this._onDidChangeRenderNodeCount = new be(), this.onDidChangeRenderNodeCount = this.eventBufferer.wrapEvent(this._onDidChangeRenderNodeCount.event), this.refilterDelayer = new bg(agt), this.collapseByDefault = typeof n.collapseByDefault > "u" ? !1 : n.collapseByDefault, this.allowNonCollapsibleParents = n.allowNonCollapsibleParents ?? !1, this.filter = n.filter, this.autoExpandSingleChildren = typeof n.autoExpandSingleChildren > "u" ? !1 : n.autoExpandSingleChildren, this.root = {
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
        splice(e, t, n = ba.empty(), i = {}) {
          if (e.length === 0) throw new WU(this.user, "Invalid tree location");
          i.diffIdentityProvider ? this.spliceSmart(i.diffIdentityProvider, e, t, n, i) : this.spliceSimple(e, t, n, i);
        }
        spliceSmart(e, t, n, i = ba.empty(), r, s = r.diffDepth ?? 0) {
          const {
            parentNode: o
          } = this.getParentNodeWithListIndex(t);
          if (!o.lastDiffIds) return this.spliceSimple(t, n, i, r);
          const a = [...i],
            c = t[t.length - 1],
            l = new f9t({
              getElements: () => o.lastDiffIds
            }, {
              getElements: () => [...o.children.slice(0, c), ...a, ...o.children.slice(c + n)].map(f => e.getId(f.element).toString())
            }).ComputeDiff(!1);
          if (l.quitEarly) return o.lastDiffIds = void 0, this.spliceSimple(t, n, a, r);
          const u = t.slice(0, -1),
            h = (f, v, b) => {
              if (s > 0) for (let y = 0; y < b; y++) f--, v--, this.spliceSmart(e, [...u, f, 0], Number.MAX_SAFE_INTEGER, a[v].children, r, s - 1);
            };
          let p = Math.min(o.children.length, c + n),
            g = a.length;
          for (const f of l.changes.sort((v, b) => b.originalStart - v.originalStart)) h(p, g, p - (f.originalStart + f.originalLength)), p = f.originalStart, g = f.modifiedStart - c, this.spliceSimple([...u, p], f.originalLength, ba.slice(a, g, g + f.modifiedLength), r);
          h(p, g, p);
        }
        spliceSimple(e, t, n = ba.empty(), {
          onDidCreateNode: i,
          onDidDeleteNode: r,
          diffIdentityProvider: s
        }) {
          const {
              parentNode: o,
              listIndex: a,
              revealed: c,
              visible: l
            } = this.getParentNodeWithListIndex(e),
            u = [],
            h = ba.map(n, x => this.createTreeNode(x, o, o.visible ? 1 : 0, c, u, i)),
            p = e[e.length - 1];
          let g = 0;
          for (let x = p; x >= 0 && x < o.children.length; x--) {
            const A = o.children[x];
            if (A.visible) {
              g = A.visibleChildIndex;
              break;
            }
          }
          const f = [];
          let v = 0,
            b = 0;
          for (const x of h) f.push(x), b += x.renderNodeCount, x.visible && (x.visibleChildIndex = g + v++);
          const y = Xbi(o.children, p, t, f);
          s ? o.lastDiffIds ? Xbi(o.lastDiffIds, p, t, f.map(x => s.getId(x.element).toString())) : o.lastDiffIds = o.children.map(x => s.getId(x.element).toString()) : o.lastDiffIds = void 0;
          let w = 0;
          for (const x of y) x.visible && w++;
          if (w !== 0) for (let x = p + f.length; x < o.children.length; x++) {
            const A = o.children[x];
            A.visible && (A.visibleChildIndex -= w);
          }
          if (o.visibleChildrenCount += v - w, y.length > 0 && r) {
            const x = A => {
              r(A), A.children.forEach(x);
            };
            y.forEach(x);
          }
          if (c && l) {
            const x = y.reduce((A, M) => A + (M.visible ? M.renderNodeCount : 0), 0);
            this._updateAncestorsRenderNodeCount(o, b - x), this._onDidSpliceRenderedNodes.fire({
              start: a,
              deleteCount: x,
              elements: u
            });
          }
          this._onDidSpliceModel.fire({
            insertedNodes: f,
            deletedNodes: y
          });
          let E = o;
          for (; E;) {
            if (E.visibility === 2) {
              this.refilterDelayer.trigger(() => this.refilter());
              break;
            }
            E = E.parent;
          }
        }
        rerender(e) {
          if (e.length === 0) throw new WU(this.user, "Invalid tree location");
          const {
            node: t,
            listIndex: n,
            revealed: i
          } = this.getTreeNodeWithListIndex(e);
          t.visible && i && this._onDidSpliceRenderedNodes.fire({
            start: n,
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
            visible: n,
            revealed: i
          } = this.getTreeNodeWithListIndex(e);
          return n && i ? t : -1;
        }
        getListRenderCount(e) {
          return this.getTreeNode(e).renderNodeCount;
        }
        isCollapsible(e) {
          return this.getTreeNode(e).collapsible;
        }
        setCollapsible(e, t) {
          const n = this.getTreeNode(e);
          typeof t > "u" && (t = !n.collapsible);
          const i = {
            collapsible: t
          };
          return this.eventBufferer.bufferEvents(() => this._setCollapseState(e, i));
        }
        isCollapsed(e) {
          return this.getTreeNode(e).collapsed;
        }
        setCollapsed(e, t, n) {
          const i = this.getTreeNode(e);
          typeof t > "u" && (t = !i.collapsed);
          const r = {
            collapsed: t,
            recursive: n || !1
          };
          return this.eventBufferer.bufferEvents(() => this._setCollapseState(e, r));
        }
        _setCollapseState(e, t) {
          const {
              node: n,
              listIndex: i,
              revealed: r
            } = this.getTreeNodeWithListIndex(e),
            s = this._setListNodeCollapseState(n, i, r, t);
          if (n !== this.root && this.autoExpandSingleChildren && s && !ups(t) && n.collapsible && !n.collapsed && !t.recursive) {
            let o = -1;
            for (let a = 0; a < n.children.length; a++) if (n.children[a].visible) if (o > -1) {
              o = -1;
              break;
            } else o = a;
            o > -1 && this._setCollapseState([...e, o], t);
          }
          return s;
        }
        _setListNodeCollapseState(e, t, n, i) {
          const r = this._setNodeCollapseState(e, i, !1);
          if (!n || !e.visible || !r) return r;
          const s = e.renderNodeCount,
            o = this.updateNodeAfterCollapseChange(e),
            a = s - (t === -1 ? 0 : 1);
          return this._onDidSpliceRenderedNodes.fire({
            start: t + 1,
            deleteCount: a,
            elements: o.slice(1)
          }), r;
        }
        _setNodeCollapseState(e, t, n) {
          let i;
          if (e === this.root ? i = !1 : (ups(t) ? (i = e.collapsible !== t.collapsible, e.collapsible = t.collapsible) : e.collapsible ? (i = e.collapsed !== t.collapsed, e.collapsed = t.collapsed) : i = !1, i && this._onDidChangeCollapseState.fire({
            node: e,
            deep: n
          })), !ups(t) && t.recursive) for (const r of e.children) i = this._setNodeCollapseState(r, t, !0) || i;
          return i;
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
        createTreeNode(e, t, n, i, r, s) {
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
            a = this._filterNode(o, n);
          o.visibility = a, i && r.push(o);
          const c = e.children || ba.empty(),
            l = i && a !== 0 && !o.collapsed;
          let u = 0,
            h = 1;
          for (const p of c) {
            const g = this.createTreeNode(p, o, a, l, r, s);
            o.children.push(g), h += g.renderNodeCount, g.visible && (g.visibleChildIndex = u++);
          }
          return this.allowNonCollapsibleParents || (o.collapsible = o.collapsible || o.children.length > 0), o.visibleChildrenCount = u, o.visible = a === 2 ? u > 0 : a === 1, o.visible ? o.collapsed || (o.renderNodeCount = h) : (o.renderNodeCount = 0, i && r.pop()), s?.(o), o;
        }
        updateNodeAfterCollapseChange(e) {
          const t = e.renderNodeCount,
            n = [];
          return this._updateNodeAfterCollapseChange(e, n), this._updateAncestorsRenderNodeCount(e.parent, n.length - t), n;
        }
        _updateNodeAfterCollapseChange(e, t) {
          if (e.visible === !1) return 0;
          if (t.push(e), e.renderNodeCount = 1, !e.collapsed) for (const n of e.children) e.renderNodeCount += this._updateNodeAfterCollapseChange(n, t);
          return this._onDidChangeRenderNodeCount.fire(e), e.renderNodeCount;
        }
        updateNodeAfterFilterChange(e) {
          const t = e.renderNodeCount,
            n = [];
          return this._updateNodeAfterFilterChange(e, e.visible ? 1 : 0, n), this._updateAncestorsRenderNodeCount(e.parent, n.length - t), n;
        }
        _updateNodeAfterFilterChange(e, t, n, i = !0) {
          let r;
          if (e !== this.root) {
            if (r = this._filterNode(e, t), r === 0) return e.visible = !1, e.renderNodeCount = 0, !1;
            i && n.push(e);
          }
          const s = n.length;
          e.renderNodeCount = e === this.root ? 0 : 1;
          let o = !1;
          if (!e.collapsed || r !== 0) {
            let a = 0;
            for (const c of e.children) o = this._updateNodeAfterFilterChange(c, r, n, i && !e.collapsed) || o, c.visible && (c.visibleChildIndex = a++);
            e.visibleChildrenCount = a;
          } else e.visibleChildrenCount = 0;
          return e !== this.root && (e.visible = r === 2 ? o : r === 1, e.visibility = r), e.visible ? e.collapsed || (e.renderNodeCount += n.length - s) : (e.renderNodeCount = 0, i && n.pop()), this._onDidChangeRenderNodeCount.fire(e), e.visible;
        }
        _updateAncestorsRenderNodeCount(e, t) {
          if (t !== 0) for (; e;) e.renderNodeCount += t, this._onDidChangeRenderNodeCount.fire(e), e = e.parent;
        }
        _filterNode(e, t) {
          const n = this.filter ? this.filter.filter(e.element, t) : 1;
          return typeof n == "boolean" ? (e.filterData = void 0, n ? 1 : 0) : _kn(n) ? (e.filterData = n.data, mvt(n.visibility)) : (e.filterData = void 0, mvt(n));
        }
        hasTreeNode(e, t = this.root) {
          if (!e || e.length === 0) return !0;
          const [n, ...i] = e;
          return n < 0 || n > t.children.length ? !1 : this.hasTreeNode(i, t.children[n]);
        }
        getTreeNode(e, t = this.root) {
          if (!e || e.length === 0) return t;
          const [n, ...i] = e;
          if (n < 0 || n > t.children.length) throw new WU(this.user, "Invalid tree location");
          return this.getTreeNode(i, t.children[n]);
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
              listIndex: n,
              revealed: i,
              visible: r
            } = this.getParentNodeWithListIndex(e),
            s = e[e.length - 1];
          if (s < 0 || s > t.children.length) throw new WU(this.user, "Invalid tree location");
          const o = t.children[s];
          return {
            node: o,
            listIndex: n,
            revealed: i,
            visible: r && o.visible
          };
        }
        getParentNodeWithListIndex(e, t = this.root, n = 0, i = !0, r = !0) {
          const [s, ...o] = e;
          if (s < 0 || s > t.children.length) throw new WU(this.user, "Invalid tree location");
          for (let a = 0; a < s; a++) n += t.children[a].renderNodeCount;
          return i = i && !t.collapsed, r = r && t.visible, o.length === 0 ? {
            parentNode: t,
            listIndex: n,
            revealed: i,
            visible: r
          } : this.getParentNodeWithListIndex(o, t.children[s], n + 1, i, r);
        }
        getNode(e = []) {
          return this.getTreeNode(e);
        }
        getNodeLocation(e) {
          const t = [];
          let n = e;
          for (; n.parent;) t.push(n.parent.children.indexOf(n)), n = n.parent;
          return t.reverse();
        }
        getParentNodeLocation(e) {
          if (e.length !== 0) return e.length === 1 ? [] : D3(e)[0];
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
      };
    }
  }),
  iYg = W({
    "tree.css"() {}
  });
function dps(e) {
  return e instanceof vve ? new lrl(e) : e;
}
function rYg(e, t, n) {
  return n && {
    ...n,
    identityProvider: n.identityProvider && {
      getId(i) {
        return n.identityProvider.getId(i.element);
      }
    },
    dnd: n.dnd && t.add(new url(e, n.dnd)),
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
        const r = e(),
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
function sYg(e, t) {
  const n = t.toLowerCase().indexOf(e);
  let i;
  if (n > -1) {
    i = [Number.MAX_SAFE_INTEGER, 0];
    for (let r = e.length; r > 0; r--) i.push(n + r - 1);
  }
  return i;
}
function oYg(e, t) {
  return e.position === t.position && crl(e, t);
}
function crl(e, t) {
  return e.node.element === t.node.element && e.startIndex === t.startIndex && e.height === t.height && e.endIndex === t.endIndex;
}
function v9t(e) {
  let t = k6e.Unknown;
  return OSi(e.browserEvent.target, "monaco-tl-twistie", "monaco-tl-row") ? t = k6e.Twistie : OSi(e.browserEvent.target, "monaco-tl-contents", "monaco-tl-row") ? t = k6e.Element : OSi(e.browserEvent.target, "monaco-tree-type-filter", "monaco-list") && (t = k6e.Filter), {
    browserEvent: e.browserEvent,
    element: e.element ? e.element.element : null,
    target: t
  };
}
function aYg(e) {
  const t = xSn(e.browserEvent.target);
  return {
    element: e.element ? e.element.element : null,
    browserEvent: e.browserEvent,
    anchor: e.anchor,
    isStickyScroll: t
  };
}
function X1i(e, t) {
  t(e), e.children.forEach(n => X1i(n, t));
}