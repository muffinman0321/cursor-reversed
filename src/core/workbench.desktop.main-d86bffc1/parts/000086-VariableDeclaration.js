var qYe,
  Q9e,
  Vzc,
  qzc = W({
    "tokenStore.js"() {
      "use strict";

      I(), qYe = class zKm {
        constructor(t) {
          this.height = t, this._children = [], this._length = 0;
        }
        get children() {
          return this._children;
        }
        get length() {
          return this._length;
        }
        static create(t, n) {
          const i = new zKm(t.height + 1);
          return i.appendChild(t), i.appendChild(n), i;
        }
        canAppendChild() {
          return this._children.length < 3;
        }
        appendChild(t) {
          if (!this.canAppendChild()) throw new Error("Cannot insert more than 3 children in a ListNode");
          this._children.push(t), this._length += t.length, this._updateParentLength(t.length), A6(t) || (t.parent = this);
        }
        _updateParentLength(t) {
          let n = this.parent;
          for (; n;) n._length += t, n = n.parent;
        }
        unappendChild() {
          const t = this._children.pop();
          return this._length -= t.length, this._updateParentLength(-t.length), t;
        }
        prependChild(t) {
          if (this._children.length >= 3) throw new Error("Cannot prepend more than 3 children in a ListNode");
          this._children.unshift(t), this._length += t.length, this._updateParentLength(t.length), A6(t) || (t.parent = this);
        }
        unprependChild() {
          const t = this._children.shift();
          return this._length -= t.length, this._updateParentLength(-t.length), t;
        }
        lastChild() {
          return this._children[this._children.length - 1];
        }
        dispose() {
          this._children.splice(0, this._children.length);
        }
      }, Q9e = (e => (e[e.None = 0] = "None", e[e.ViewportGuess = 1] = "ViewportGuess", e[e.EditGuess = 2] = "EditGuess", e[e.Accurate = 3] = "Accurate", e))(Q9e || {}), Vzc = class KKm {
        constructor(t) {
          this._textModel = t, this._root = this.createEmptyRoot();
        }
        get root() {
          return this._root;
        }
        createEmptyRoot() {
          return {
            length: this._textModel.getValueLength(),
            token: 0,
            height: 0,
            tokenQuality: 0
          };
        }
        buildStore(t, n) {
          this._root = this.createFromUpdates(t, n);
        }
        createFromUpdates(t, n) {
          if (t.length === 0) return this.createEmptyRoot();
          let i = {
            length: t[0].length,
            token: t[0].token,
            height: 0,
            tokenQuality: n
          };
          for (let r = 1; r < t.length; r++) i = jzc(i, {
            length: t[r].length,
            token: t[r].token,
            height: 0,
            tokenQuality: n
          });
          return i;
        }
        update(t, n, i) {
          n.length !== 0 && this.replace(t, n[0].startOffsetInclusive, n, i);
        }
        delete(t, n) {
          this.replace(t, n, [], 2);
        }
        replace(t, n, i, r) {
          const s = n + t,
            o = [],
            a = [],
            c = [{
              node: this._root,
              offset: 0
            }];
          for (; c.length > 0;) {
            const h = c.pop(),
              p = h.offset;
            if (p < n && p + h.node.length <= n) {
              A6(h.node) || (h.node.parent = void 0), o.push(h.node);
              continue;
            } else A6(h.node) && p < n && o.push({
              length: n - p,
              token: h.node.token,
              height: 0,
              tokenQuality: h.node.tokenQuality
            });
            if (!(n <= p && p + h.node.length <= s)) {
              if (p >= s) {
                A6(h.node) || (h.node.parent = void 0), a.push(h.node);
                continue;
              } else if (A6(h.node) && p + h.node.length > s) {
                a.push({
                  length: p + h.node.length - s,
                  token: h.node.token,
                  height: 0,
                  tokenQuality: h.node.tokenQuality
                });
                continue;
              }
              if (!A6(h.node)) {
                let g = p + h.node.length;
                for (let f = h.node.children.length - 1; f >= 0; f--) g -= h.node.children[f].length, c.push({
                  node: h.node.children[f],
                  offset: g
                });
              }
            }
          }
          let l;
          i.length > 0 ? l = o.concat(this.createFromUpdates(i, r), a) : l = o.concat(a);
          let u = l[0];
          for (let h = 1; h < l.length; h++) u = eGg(u, l[h]);
          this._root = u ?? this.createEmptyRoot();
        }
        traverseInOrderInRange(t, n, i) {
          const r = [{
            node: this._root,
            offset: 0
          }];
          for (; r.length > 0;) {
            const {
              node: s,
              offset: o
            } = r.pop();
            if (!(o + s.length <= t || o >= n)) {
              if (i(s, o)) return;
              if (!A6(s)) {
                let c = o + s.length;
                for (let l = s.children.length - 1; l >= 0; l--) c -= s.children[l].length, r.push({
                  node: s.children[l],
                  offset: c
                });
              }
            }
          }
        }
        getTokenAt(t) {
          let n;
          return this.traverseInOrderInRange(t, this._root.length, (i, r) => A6(i) ? (n = {
            token: i.token,
            startOffsetInclusive: r,
            length: i.length
          }, !0) : !1), n;
        }
        getTokensInRange(t, n) {
          const i = [];
          return this.traverseInOrderInRange(t, n, (r, s) => {
            if (A6(r)) {
              let o = r.length,
                a = s;
              s < t && s + r.length > n ? (a = t, o = n - t) : s < t ? (o -= t - s, a = t) : s + r.length > n && (o -= s + r.length - n), i.push({
                token: r.token,
                startOffsetInclusive: a,
                length: o
              });
            }
            return !1;
          }), i;
        }
        markForRefresh(t, n) {
          this.traverseInOrderInRange(t, n, i => (A6(i) && (i.tokenQuality = 0), !1));
        }
        rangeHasTokens(t, n, i) {
          let r = !0;
          return this.traverseInOrderInRange(t, n, s => (A6(s) && s.tokenQuality < i && (r = !1), !1)), r;
        }
        rangeNeedsRefresh(t, n) {
          let i = !1;
          return this.traverseInOrderInRange(t, n, r => (A6(r) && r.tokenQuality !== 3 && (i = !0), !1)), i;
        }
        getNeedsRefresh() {
          const t = [];
          return this.traverseInOrderInRange(0, this._textModel.getValueLength(), (n, i) => (A6(n) && n.tokenQuality !== 3 && (t.length > 0 && t[t.length - 1].endOffset === i ? t[t.length - 1].endOffset += n.length : t.push({
            startOffset: i,
            endOffset: i + n.length
          })), !1)), t;
        }
        deepCopy() {
          const t = new KKm(this._textModel);
          return t._root = this._copyNodeIterative(this._root), t;
        }
        _copyNodeIterative(t) {
          const n = A6(t) ? {
              length: t.length,
              token: t.token,
              tokenQuality: t.tokenQuality,
              height: t.height
            } : new qYe(t.height),
            i = [[t, n]];
          for (; i.length > 0;) {
            const [r, s] = i.pop();
            if (!A6(r)) for (const o of r.children) {
              const a = A6(o) ? {
                length: o.length,
                token: o.token,
                tokenQuality: o.tokenQuality,
                height: o.height
              } : new qYe(o.height);
              s.appendChild(a), i.push([o, a]);
            }
          }
          return n;
        }
        printTree(t = this._root) {
          const n = [],
            i = [[t, 0]];
          for (; i.length > 0;) {
            const [r, s] = i.pop(),
              o = "  ".repeat(s);
            if (A6(r)) n.push(`${o}Leaf(length: ${r.length}, token: ${r.token}, refresh: ${r.tokenQuality})
`);else {
              n.push(`${o}List(length: ${r.length})
`);
              for (let a = r.children.length - 1; a >= 0; a--) i.push([r.children[a], s + 1]);
            }
          }
          return n.join("");
        }
        dispose() {
          const t = [[this._root, !1]];
          for (; t.length > 0;) {
            const [n, i] = t.pop();
            if (!A6(n)) if (i) n.dispose(), n.parent = void 0;else {
              t.push([n, !0]);
              for (let r = n.children.length - 1; r >= 0; r--) t.push([n.children[r], !1]);
            }
          }
          this._root = void 0;
        }
      };
    }
  }),
  Xwi,
  zzc,
  Kzc = W({
    "treeSitterTokenStoreService.js"() {
      "use strict";

      I(), rr(), qzc(), Mn(), nt(), we(), Xwi = vn("treeSitterTokenizationStoreService"), zzc = class {
        constructor() {
          this.tokens = new Map();
        }
        setTokens(e, t, n) {
          const i = new We(),
            r = i.add(new Vzc(e));
          this.tokens.set(e, {
            store: r,
            accurateVersion: e.getVersionId(),
            disposables: i,
            guessVersion: e.getVersionId()
          }), r.buildStore(t, n), i.add(e.onWillDispose(() => {
            const s = this.tokens.get(e);
            s && (s.disposables.dispose(), this.tokens.delete(e));
          }));
        }
        handleContentChanged(e, t) {
          const n = this.tokens.get(e);
          if (n) {
            n.guessVersion = t.versionId;
            for (const i of t.changes) if (i.text.length > i.rangeLength) {
              const r = i.rangeOffset > 0 ? i.rangeOffset - 1 : i.rangeOffset,
                s = n.store.getTokenAt(r);
              let o;
              s ? (o = {
                startOffsetInclusive: s.startOffsetInclusive,
                length: s.length + i.text.length - i.rangeLength,
                token: s.token
              }, n.store.markForRefresh(r, i.rangeOffset + (i.text.length > i.rangeLength ? i.text.length : i.rangeLength))) : o = {
                startOffsetInclusive: r,
                length: i.text.length,
                token: 0
              }, n.store.update(s?.length ?? 0, [o], Q9e.EditGuess);
            } else if (i.text.length < i.rangeLength) {
              const r = i.rangeLength - i.text.length;
              n.store.delete(r, i.rangeOffset);
            }
          }
        }
        rangeHasTokens(e, t, n) {
          const i = this.tokens.get(e);
          return i ? i.store.rangeHasTokens(e.getOffsetAt(t.getStartPosition()), e.getOffsetAt(t.getEndPosition()), n) : !1;
        }
        hasTokens(e, t) {
          const n = this.tokens.get(e);
          return n ? !t || n.guessVersion === n.accurateVersion ? !0 : !n.store.rangeNeedsRefresh(e.getOffsetAt(t.getStartPosition()), e.getOffsetAt(t.getEndPosition())) : !1;
        }
        getTokens(e, t) {
          const n = this.tokens.get(e)?.store;
          if (!n) return;
          const i = e.getOffsetAt({
              lineNumber: t,
              column: 1
            }),
            r = n.getTokensInRange(i, e.getOffsetAt({
              lineNumber: t,
              column: e.getLineLength(t)
            }) + 1),
            s = new Uint32Array(r.length * 2);
          for (let o = 0; o < r.length; o++) s[o * 2] = r[o].startOffsetInclusive - i + r[o].length, s[o * 2 + 1] = r[o].token;
          return s;
        }
        updateTokens(e, t, n, i) {
          const r = this.tokens.get(e);
          if (r) {
            r.accurateVersion = t;
            for (const s of n) {
              const o = s.newTokens.length > 0 ? s.newTokens[s.newTokens.length - 1] : void 0;
              let a;
              o && r.guessVersion >= t ? a = o.startOffsetInclusive + o.length - s.newTokens[0].startOffsetInclusive : s.oldRangeLength ? a = s.oldRangeLength : a = 0, r.store.update(a, s.newTokens, i);
            }
          }
        }
        markForRefresh(e, t) {
          const n = this.tokens.get(e)?.store;
          n && n.markForRefresh(e.getOffsetAt(t.getStartPosition()), e.getOffsetAt(t.getEndPosition()));
        }
        getNeedsRefresh(e) {
          const t = this.tokens.get(e)?.store.getNeedsRefresh();
          return t ? t.map(n => ({
            range: _t.fromPositions(e.getPositionAt(n.startOffset), e.getPositionAt(n.endOffset)),
            startOffset: n.startOffset,
            endOffset: n.endOffset
          })) : [];
        }
        delete(e) {
          const t = this.tokens.get(e);
          t && (t.disposables.dispose(), this.tokens.delete(e));
        }
        dispose() {
          for (const [, e] of this.tokens) e.disposables.dispose();
        }
      }, un(Xwi, zzc, 1);
    }
  }),
  Iyn,
  tGg = W({
    "treeSitterTokens.js"() {
      "use strict";

      I(), Vp(), u$(), Xas(), we(), Kzc(), rr(), Ct(), Iyn = class extends Yas {
        constructor(e, t, n, i) {
          super(e, t, n), this._tokenStore = i, this._tokenizationSupport = null, this._backgroundTokenizationState = 1, this._onDidChangeBackgroundTokenizationState = this._register(new be()), this.onDidChangeBackgroundTokenizationState = this._onDidChangeBackgroundTokenizationState.event, this._tokensChangedListener = this._register(new on()), this._onDidChangeBackgroundTokenization = this._register(new on()), this._initialize();
        }
        _initialize() {
          const e = this.getLanguageId();
          (!this._tokenizationSupport || this._lastLanguageId !== e) && (this._lastLanguageId = e, this._tokenizationSupport = ZCe.get(e), this._tokensChangedListener.value = this._tokenizationSupport?.onDidChangeTokens(t => {
            t.textModel === this._textModel && this._onDidChangeTokens.fire(t.changes);
          }), this._onDidChangeBackgroundTokenization.value = this._tokenizationSupport?.onDidChangeBackgroundTokenization(t => {
            t.textModel === this._textModel && (this._backgroundTokenizationState = 2, this._onDidChangeBackgroundTokenizationState.fire());
          }));
        }
        getLineTokens(e) {
          const t = this._textModel.getLineContent(e);
          if (this._tokenizationSupport && t.length > 0) {
            const n = this._tokenStore.getTokens(this._textModel, e);
            if (n && n.length > 0) return new vA(n, t, this._languageIdCodec);
          }
          return vA.createEmpty(t, this._languageIdCodec);
        }
        resetTokenization(e = !0) {
          e && this._onDidChangeTokens.fire({
            semanticTokensApplied: !1,
            ranges: [{
              fromLineNumber: 1,
              toLineNumber: this._textModel.getLineCount()
            }]
          }), this._initialize();
        }
        handleDidChangeAttached() {}
        handleDidChangeContent(e) {
          e.isFlush ? this.resetTokenization(!1) : this._tokenStore.handleContentChanged(this._textModel, e);
        }
        forceTokenization(e) {
          this._tokenizationSupport && !this.hasAccurateTokensForLine(e) && this._tokenizationSupport.tokenizeEncoded(e, this._textModel);
        }
        hasAccurateTokensForLine(e) {
          return this._tokenStore.hasTokens(this._textModel, new _t(e, 1, e, this._textModel.getLineMaxColumn(e)));
        }
        isCheapToTokenize(e) {
          return !0;
        }
        getTokenTypeIfInsertingCharacter(e, t, n) {
          return 0;
        }
        tokenizeLinesAt(e, t) {
          if (this._tokenizationSupport) {
            const n = this._tokenizationSupport.guessTokensForLinesContent(e, this._textModel, t),
              i = [];
            if (n) {
              for (let r = 0; r < n.length; r++) i.push(new vA(n[r], t[r], this._languageIdCodec));
              return i;
            }
          }
          return null;
        }
        get hasTokens() {
          return this._tokenStore.hasTokens(this._textModel);
        }
      }, Iyn = re([C(3, Xwi)], Iyn);
    }
  });
function Yzc(e) {
  return (e << 0 | 0 | 0 | 32768 | 2 << 24 | 1024) >>> 0;
}
var Zas,
  nGg = W({
    "contiguousTokensStore.js"() {
      "use strict";

      I(), br(), ya(), Nzc(), u$(), x9e(), Zas = class G4a {
        constructor(t) {
          this._lineTokens = [], this._len = 0, this._languageIdCodec = t;
        }
        flush() {
          this._lineTokens = [], this._len = 0;
        }
        get hasTokens() {
          return this._lineTokens.length > 0;
        }
        getTokens(t, n, i) {
          let r = null;
          if (n < this._len && (r = this._lineTokens[n]), r !== null && r !== MMe) return new vA(Z9e(r), i, this._languageIdCodec);
          const s = new Uint32Array(2);
          return s[0] = i.length, s[1] = Yzc(this._languageIdCodec.encodeLanguageId(t)), new vA(s, i, this._languageIdCodec);
        }
        static _massageTokens(t, n, i) {
          const r = i ? Z9e(i) : null;
          if (n === 0) {
            let s = !1;
            if (r && r.length > 1 && (s = m2.getLanguageId(r[1]) !== t), !s) return MMe;
          }
          if (!r || r.length === 0) {
            const s = new Uint32Array(2);
            return s[0] = n, s[1] = Yzc(t), s.buffer;
          }
          return r[r.length - 2] = n, r.byteOffset === 0 && r.byteLength === r.buffer.byteLength ? r.buffer : r;
        }
        _ensureLine(t) {
          for (; t >= this._len;) this._lineTokens[this._len] = null, this._len++;
        }
        _deleteLines(t, n) {
          n !== 0 && (t + n > this._len && (n = this._len - t), this._lineTokens.splice(t, n), this._len -= n);
        }
        _insertLines(t, n) {
          if (n === 0) return;
          const i = [];
          for (let r = 0; r < n; r++) i[r] = null;
          this._lineTokens = Ovn(this._lineTokens, t, i), this._len += n;
        }
        setTokens(t, n, i, r, s) {
          const o = G4a._massageTokens(this._languageIdCodec.encodeLanguageId(t), i, r);
          this._ensureLine(n);
          const a = this._lineTokens[n];
          return this._lineTokens[n] = o, s ? !G4a._equals(a, o) : !1;
        }
        static _equals(t, n) {
          if (!t || !n) return !t && !n;
          const i = Z9e(t),
            r = Z9e(n);
          if (i.length !== r.length) return !1;
          for (let s = 0, o = i.length; s < o; s++) if (i[s] !== r[s]) return !1;
          return !0;
        }
        acceptEdit(t, n, i) {
          this._acceptDeleteRange(t), this._acceptInsertText(new Yn(t.startLineNumber, t.startColumn), n, i);
        }
        _acceptDeleteRange(t) {
          const n = t.startLineNumber - 1;
          if (n >= this._len) return;
          if (t.startLineNumber === t.endLineNumber) {
            if (t.startColumn === t.endColumn) return;
            this._lineTokens[n] = MV.delete(this._lineTokens[n], t.startColumn - 1, t.endColumn - 1);
            return;
          }
          this._lineTokens[n] = MV.deleteEnding(this._lineTokens[n], t.startColumn - 1);
          const i = t.endLineNumber - 1;
          let r = null;
          i < this._len && (r = MV.deleteBeginning(this._lineTokens[i], t.endColumn - 1)), this._lineTokens[n] = MV.append(this._lineTokens[n], r), this._deleteLines(t.startLineNumber, t.endLineNumber - t.startLineNumber);
        }
        _acceptInsertText(t, n, i) {
          if (n === 0 && i === 0) return;
          const r = t.lineNumber - 1;
          if (!(r >= this._len)) {
            if (n === 0) {
              this._lineTokens[r] = MV.insert(this._lineTokens[r], t.column - 1, i);
              return;
            }
            this._lineTokens[r] = MV.deleteEnding(this._lineTokens[r], t.column - 1), this._lineTokens[r] = MV.insert(this._lineTokens[r], t.column - 1, i), this._insertLines(t.lineNumber, n);
          }
        }
        setMultilineTokens(t, n) {
          if (t.length === 0) return {
            changes: []
          };
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r];
            let a = 0,
              c = 0,
              l = !1;
            for (let u = o.startLineNumber; u <= o.endLineNumber; u++) l ? (this.setTokens(n.getLanguageId(), u - 1, n.getLineLength(u), o.getLineTokens(u), !1), c = u) : this.setTokens(n.getLanguageId(), u - 1, n.getLineLength(u), o.getLineTokens(u), !0) && (l = !0, a = u, c = u);
            l && i.push({
              fromLineNumber: a,
              toLineNumber: c
            });
          }
          return {
            changes: i
          };
        }
      };
    }
  }),
  Xzc,
  iGg = W({
    "sparseTokensStore.js"() {
      "use strict";

      I(), br(), u$(), Xzc = class YKm {
        constructor(t) {
          this._pieces = [], this._isComplete = !1, this._languageIdCodec = t;
        }
        flush() {
          this._pieces = [], this._isComplete = !1;
        }
        isEmpty() {
          return this._pieces.length === 0;
        }
        set(t, n) {
          this._pieces = t || [], this._isComplete = n;
        }
        setPartial(t, n) {
          let i = t;
          if (n.length > 0) {
            const s = n[0].getRange(),
              o = n[n.length - 1].getRange();
            if (!s || !o) return t;
            i = t.plusRange(s).plusRange(o);
          }
          let r = null;
          for (let s = 0, o = this._pieces.length; s < o; s++) {
            const a = this._pieces[s];
            if (a.endLineNumber < i.startLineNumber) continue;
            if (a.startLineNumber > i.endLineNumber) {
              r = r || {
                index: s
              };
              break;
            }
            if (a.removeTokens(i), a.isEmpty()) {
              this._pieces.splice(s, 1), s--, o--;
              continue;
            }
            if (a.endLineNumber < i.startLineNumber) continue;
            if (a.startLineNumber > i.endLineNumber) {
              r = r || {
                index: s
              };
              continue;
            }
            const [c, l] = a.split(i);
            if (c.isEmpty()) {
              r = r || {
                index: s
              };
              continue;
            }
            l.isEmpty() || (this._pieces.splice(s, 1, c, l), s++, o++, r = r || {
              index: s
            });
          }
          return r = r || {
            index: this._pieces.length
          }, n.length > 0 && (this._pieces = Ovn(this._pieces, r.index, n)), i;
        }
        isComplete() {
          return this._isComplete;
        }
        addSparseTokens(t, n) {
          if (n.getLineContent().length === 0) return n;
          const i = this._pieces;
          if (i.length === 0) return n;
          const r = YKm._findFirstPieceWithLine(i, t),
            s = i[r].getLineTokens(t);
          if (!s) return n;
          const o = n.getCount(),
            a = s.getCount();
          let c = 0;
          const l = [];
          let u = 0,
            h = 0;
          const p = (f, v) => {
              f !== h && (h = f, l[u++] = f, l[u++] = v);
            },
            g = n.getLineContent().length;
          for (let f = 0; f < a; f++) {
            const v = s.getStartCharacter(f),
              b = Math.min(s.getEndCharacter(f), g),
              y = s.getMetadata(f),
              w = ((y & 1 ? 2048 : 0) | (y & 2 ? 4096 : 0) | (y & 4 ? 8192 : 0) | (y & 8 ? 16384 : 0) | (y & 16 ? 16744448 : 0) | (y & 32 ? 4278190080 : 0)) >>> 0,
              E = ~w >>> 0;
            for (; c < o && n.getEndOffset(c) <= v;) p(n.getEndOffset(c), n.getMetadata(c)), c++;
            for (c < o && n.getStartOffset(c) < v && p(v, n.getMetadata(c)); c < o && n.getEndOffset(c) < b;) p(n.getEndOffset(c), n.getMetadata(c) & E | y & w), c++;
            if (c < o) p(b, n.getMetadata(c) & E | y & w), n.getEndOffset(c) === b && c++;else {
              const x = Math.min(Math.max(0, c - 1), o - 1);
              p(b, n.getMetadata(x) & E | y & w);
            }
          }
          for (; c < o;) p(n.getEndOffset(c), n.getMetadata(c)), c++;
          return new vA(new Uint32Array(l), n.getLineContent(), this._languageIdCodec);
        }
        static _findFirstPieceWithLine(t, n) {
          let i = 0,
            r = t.length - 1;
          for (; i < r;) {
            let s = i + Math.floor((r - i) / 2);
            if (t[s].endLineNumber < n) i = s + 1;else if (t[s].startLineNumber > n) r = s - 1;else {
              for (; s > i && t[s - 1].startLineNumber <= n && n <= t[s - 1].endLineNumber;) s--;
              return s;
            }
          }
          return i;
        }
        acceptEdit(t, n, i, r, s) {
          for (const o of this._pieces) o.acceptEdit(t, n, i, r, s);
        }
      };
    }
  });
function rGg(e) {
  Zwi.push(e), Qwi || (Qwi = !0, Gre(() => {
    Qwi = !1;
    const t = Zwi.slice();
    Zwi.length = 0;
    for (const n of t) try {
      n();
    } catch {}
  }));
}