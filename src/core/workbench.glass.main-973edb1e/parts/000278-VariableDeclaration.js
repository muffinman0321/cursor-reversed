var _1t,
  Int,
  iih,
  rih = L({
    "tokenStore.js"() {
      "use strict";

      E(), _1t = class lcy {
        constructor(e) {
          this.height = e, this._children = [], this._length = 0;
        }
        get children() {
          return this._children;
        }
        get length() {
          return this._length;
        }
        static create(e, n) {
          const i = new lcy(e.height + 1);
          return i.appendChild(e), i.appendChild(n), i;
        }
        canAppendChild() {
          return this._children.length < 3;
        }
        appendChild(e) {
          if (!this.canAppendChild()) throw new Error("Cannot insert more than 3 children in a ListNode");
          this._children.push(e), this._length += e.length, this._updateParentLength(e.length), xW(e) || (e.parent = this);
        }
        _updateParentLength(e) {
          let n = this.parent;
          for (; n;) n._length += e, n = n.parent;
        }
        unappendChild() {
          const e = this._children.pop();
          return this._length -= e.length, this._updateParentLength(-e.length), e;
        }
        prependChild(e) {
          if (this._children.length >= 3) throw new Error("Cannot prepend more than 3 children in a ListNode");
          this._children.unshift(e), this._length += e.length, this._updateParentLength(e.length), xW(e) || (e.parent = this);
        }
        unprependChild() {
          const e = this._children.shift();
          return this._length -= e.length, this._updateParentLength(-e.length), e;
        }
        lastChild() {
          return this._children[this._children.length - 1];
        }
        dispose() {
          this._children.splice(0, this._children.length);
        }
      }, Int = (t => (t[t.None = 0] = "None", t[t.ViewportGuess = 1] = "ViewportGuess", t[t.EditGuess = 2] = "EditGuess", t[t.Accurate = 3] = "Accurate", t))(Int || {}), iih = class ccy {
        constructor(e) {
          this._textModel = e, this._root = this.createEmptyRoot();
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
        buildStore(e, n) {
          this._root = this.createFromUpdates(e, n);
        }
        createFromUpdates(e, n) {
          if (e.length === 0) return this.createEmptyRoot();
          let i = {
            length: e[0].length,
            token: e[0].token,
            height: 0,
            tokenQuality: n
          };
          for (let r = 1; r < e.length; r++) i = nih(i, {
            length: e[r].length,
            token: e[r].token,
            height: 0,
            tokenQuality: n
          });
          return i;
        }
        update(e, n, i) {
          n.length !== 0 && this.replace(e, n[0].startOffsetInclusive, n, i);
        }
        delete(e, n) {
          this.replace(e, n, [], 2);
        }
        replace(e, n, i, r) {
          const s = n + e,
            o = [],
            a = [],
            l = [{
              node: this._root,
              offset: 0
            }];
          for (; l.length > 0;) {
            const d = l.pop(),
              h = d.offset;
            if (h < n && h + d.node.length <= n) {
              xW(d.node) || (d.node.parent = void 0), o.push(d.node);
              continue;
            } else xW(d.node) && h < n && o.push({
              length: n - h,
              token: d.node.token,
              height: 0,
              tokenQuality: d.node.tokenQuality
            });
            if (!(n <= h && h + d.node.length <= s)) {
              if (h >= s) {
                xW(d.node) || (d.node.parent = void 0), a.push(d.node);
                continue;
              } else if (xW(d.node) && h + d.node.length > s) {
                a.push({
                  length: h + d.node.length - s,
                  token: d.node.token,
                  height: 0,
                  tokenQuality: d.node.tokenQuality
                });
                continue;
              }
              if (!xW(d.node)) {
                let p = h + d.node.length;
                for (let f = d.node.children.length - 1; f >= 0; f--) p -= d.node.children[f].length, l.push({
                  node: d.node.children[f],
                  offset: p
                });
              }
            }
          }
          let c;
          i.length > 0 ? c = o.concat(this.createFromUpdates(i, r), a) : c = o.concat(a);
          let u = c[0];
          for (let d = 1; d < c.length; d++) u = _h1(u, c[d]);
          this._root = u ?? this.createEmptyRoot();
        }
        traverseInOrderInRange(e, n, i) {
          const r = [{
            node: this._root,
            offset: 0
          }];
          for (; r.length > 0;) {
            const {
              node: s,
              offset: o
            } = r.pop();
            if (!(o + s.length <= e || o >= n)) {
              if (i(s, o)) return;
              if (!xW(s)) {
                let l = o + s.length;
                for (let c = s.children.length - 1; c >= 0; c--) l -= s.children[c].length, r.push({
                  node: s.children[c],
                  offset: l
                });
              }
            }
          }
        }
        getTokenAt(e) {
          let n;
          return this.traverseInOrderInRange(e, this._root.length, (i, r) => xW(i) ? (n = {
            token: i.token,
            startOffsetInclusive: r,
            length: i.length
          }, !0) : !1), n;
        }
        getTokensInRange(e, n) {
          const i = [];
          return this.traverseInOrderInRange(e, n, (r, s) => {
            if (xW(r)) {
              let o = r.length,
                a = s;
              s < e && s + r.length > n ? (a = e, o = n - e) : s < e ? (o -= e - s, a = e) : s + r.length > n && (o -= s + r.length - n), i.push({
                token: r.token,
                startOffsetInclusive: a,
                length: o
              });
            }
            return !1;
          }), i;
        }
        markForRefresh(e, n) {
          this.traverseInOrderInRange(e, n, i => (xW(i) && (i.tokenQuality = 0), !1));
        }
        rangeHasTokens(e, n, i) {
          let r = !0;
          return this.traverseInOrderInRange(e, n, s => (xW(s) && s.tokenQuality < i && (r = !1), !1)), r;
        }
        rangeNeedsRefresh(e, n) {
          let i = !1;
          return this.traverseInOrderInRange(e, n, r => (xW(r) && r.tokenQuality !== 3 && (i = !0), !1)), i;
        }
        getNeedsRefresh() {
          const e = [];
          return this.traverseInOrderInRange(0, this._textModel.getValueLength(), (n, i) => (xW(n) && n.tokenQuality !== 3 && (e.length > 0 && e[e.length - 1].endOffset === i ? e[e.length - 1].endOffset += n.length : e.push({
            startOffset: i,
            endOffset: i + n.length
          })), !1)), e;
        }
        deepCopy() {
          const e = new ccy(this._textModel);
          return e._root = this._copyNodeIterative(this._root), e;
        }
        _copyNodeIterative(e) {
          const n = xW(e) ? {
              length: e.length,
              token: e.token,
              tokenQuality: e.tokenQuality,
              height: e.height
            } : new _1t(e.height),
            i = [[e, n]];
          for (; i.length > 0;) {
            const [r, s] = i.pop();
            if (!xW(r)) for (const o of r.children) {
              const a = xW(o) ? {
                length: o.length,
                token: o.token,
                tokenQuality: o.tokenQuality,
                height: o.height
              } : new _1t(o.height);
              s.appendChild(a), i.push([o, a]);
            }
          }
          return n;
        }
        printTree(e = this._root) {
          const n = [],
            i = [[e, 0]];
          for (; i.length > 0;) {
            const [r, s] = i.pop(),
              o = "  ".repeat(s);
            if (xW(r)) n.push(`${o}Leaf(length: ${r.length}, token: ${r.token}, refresh: ${r.tokenQuality})
`);else {
              n.push(`${o}List(length: ${r.length})
`);
              for (let a = r.children.length - 1; a >= 0; a--) i.push([r.children[a], s + 1]);
            }
          }
          return n.join("");
        }
        dispose() {
          const e = [[this._root, !1]];
          for (; e.length > 0;) {
            const [n, i] = e.pop();
            if (!xW(n)) if (i) n.dispose(), n.parent = void 0;else {
              e.push([n, !0]);
              for (let r = n.children.length - 1; r >= 0; r--) e.push([n.children[r], !1]);
            }
          }
          this._root = void 0;
        }
      };
    }
  }),
  CAr,
  sih,
  oih = L({
    "treeSitterTokenStoreService.js"() {
      "use strict";

      E(), Js(), rih(), Un(), kt(), Ve(), CAr = Qn("treeSitterTokenizationStoreService"), sih = class {
        constructor() {
          this.tokens = new Map();
        }
        setTokens(t, e, n) {
          const i = new Pt(),
            r = i.add(new iih(t));
          this.tokens.set(t, {
            store: r,
            accurateVersion: t.getVersionId(),
            disposables: i,
            guessVersion: t.getVersionId()
          }), r.buildStore(e, n), i.add(t.onWillDispose(() => {
            const s = this.tokens.get(t);
            s && (s.disposables.dispose(), this.tokens.delete(t));
          }));
        }
        handleContentChanged(t, e) {
          const n = this.tokens.get(t);
          if (n) {
            n.guessVersion = e.versionId;
            for (const i of e.changes) if (i.text.length > i.rangeLength) {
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
              }, n.store.update(s?.length ?? 0, [o], Int.EditGuess);
            } else if (i.text.length < i.rangeLength) {
              const r = i.rangeLength - i.text.length;
              n.store.delete(r, i.rangeOffset);
            }
          }
        }
        rangeHasTokens(t, e, n) {
          const i = this.tokens.get(t);
          return i ? i.store.rangeHasTokens(t.getOffsetAt(e.getStartPosition()), t.getOffsetAt(e.getEndPosition()), n) : !1;
        }
        hasTokens(t, e) {
          const n = this.tokens.get(t);
          return n ? !e || n.guessVersion === n.accurateVersion ? !0 : !n.store.rangeNeedsRefresh(t.getOffsetAt(e.getStartPosition()), t.getOffsetAt(e.getEndPosition())) : !1;
        }
        getTokens(t, e) {
          const n = this.tokens.get(t)?.store;
          if (!n) return;
          const i = t.getOffsetAt({
              lineNumber: e,
              column: 1
            }),
            r = n.getTokensInRange(i, t.getOffsetAt({
              lineNumber: e,
              column: t.getLineLength(e)
            }) + 1),
            s = new Uint32Array(r.length * 2);
          for (let o = 0; o < r.length; o++) s[o * 2] = r[o].startOffsetInclusive - i + r[o].length, s[o * 2 + 1] = r[o].token;
          return s;
        }
        updateTokens(t, e, n, i) {
          const r = this.tokens.get(t);
          if (r) {
            r.accurateVersion = e;
            for (const s of n) {
              const o = s.newTokens.length > 0 ? s.newTokens[s.newTokens.length - 1] : void 0;
              let a;
              o && r.guessVersion >= e ? a = o.startOffsetInclusive + o.length - s.newTokens[0].startOffsetInclusive : s.oldRangeLength ? a = s.oldRangeLength : a = 0, r.store.update(a, s.newTokens, i);
            }
          }
        }
        markForRefresh(t, e) {
          const n = this.tokens.get(t)?.store;
          n && n.markForRefresh(t.getOffsetAt(e.getStartPosition()), t.getOffsetAt(e.getEndPosition()));
        }
        getNeedsRefresh(t) {
          const e = this.tokens.get(t)?.store.getNeedsRefresh();
          return e ? e.map(n => ({
            range: zt.fromPositions(t.getPositionAt(n.startOffset), t.getPositionAt(n.endOffset)),
            startOffset: n.startOffset,
            endOffset: n.endOffset
          })) : [];
        }
        delete(t) {
          const e = this.tokens.get(t);
          e && (e.disposables.dispose(), this.tokens.delete(t));
        }
        dispose() {
          for (const [, t] of this.tokens) t.disposables.dispose();
        }
      }, Cn(CAr, sih, 1);
    }
  }),
  yli,
  bh1 = L({
    "treeSitterTokens.js"() {
      "use strict";

      E(), Ey(), AY(), AXo(), Ve(), oih(), Js(), qt(), yli = class extends xXo {
        constructor(t, e, n, i) {
          super(t, e, n), this._tokenStore = i, this._tokenizationSupport = null, this._backgroundTokenizationState = 1, this._onDidChangeBackgroundTokenizationState = this._register(new Ze()), this.onDidChangeBackgroundTokenizationState = this._onDidChangeBackgroundTokenizationState.event, this._tokensChangedListener = this._register(new ei()), this._onDidChangeBackgroundTokenization = this._register(new ei()), this._initialize();
        }
        _initialize() {
          const t = this.getLanguageId();
          (!this._tokenizationSupport || this._lastLanguageId !== t) && (this._lastLanguageId = t, this._tokenizationSupport = Tnt.get(t), this._tokensChangedListener.value = this._tokenizationSupport?.onDidChangeTokens(e => {
            e.textModel === this._textModel && this._onDidChangeTokens.fire(e.changes);
          }), this._onDidChangeBackgroundTokenization.value = this._tokenizationSupport?.onDidChangeBackgroundTokenization(e => {
            e.textModel === this._textModel && (this._backgroundTokenizationState = 2, this._onDidChangeBackgroundTokenizationState.fire());
          }));
        }
        getLineTokens(t) {
          const e = this._textModel.getLineContent(t);
          if (this._tokenizationSupport && e.length > 0) {
            const n = this._tokenStore.getTokens(this._textModel, t);
            if (n && n.length > 0) return new _D(n, e, this._languageIdCodec);
          }
          return _D.createEmpty(e, this._languageIdCodec);
        }
        resetTokenization(t = !0) {
          t && this._onDidChangeTokens.fire({
            semanticTokensApplied: !1,
            ranges: [{
              fromLineNumber: 1,
              toLineNumber: this._textModel.getLineCount()
            }]
          }), this._initialize();
        }
        handleDidChangeAttached() {}
        handleDidChangeContent(t) {
          t.isFlush ? this.resetTokenization(!1) : this._tokenStore.handleContentChanged(this._textModel, t);
        }
        forceTokenization(t) {
          this._tokenizationSupport && !this.hasAccurateTokensForLine(t) && this._tokenizationSupport.tokenizeEncoded(t, this._textModel);
        }
        hasAccurateTokensForLine(t) {
          return this._tokenStore.hasTokens(this._textModel, new zt(t, 1, t, this._textModel.getLineMaxColumn(t)));
        }
        isCheapToTokenize(t) {
          return !0;
        }
        getTokenTypeIfInsertingCharacter(t, e, n) {
          return 0;
        }
        tokenizeLinesAt(t, e) {
          if (this._tokenizationSupport) {
            const n = this._tokenizationSupport.guessTokensForLinesContent(t, this._textModel, e),
              i = [];
            if (n) {
              for (let r = 0; r < n.length; r++) i.push(new _D(n[r], e[r], this._languageIdCodec));
              return i;
            }
          }
          return null;
        }
        get hasTokens() {
          return this._tokenStore.hasTokens(this._textModel);
        }
      }, yli = Ae([F(3, CAr)], yli);
    }
  });
function aih(t) {
  return (t << 0 | 0 | 0 | 32768 | 2 << 24 | 1024) >>> 0;
}
var RXo,
  yh1 = L({
    "contiguousTokensStore.js"() {
      "use strict";

      E(), ho(), qc(), Vnh(), AY(), Wyt(), RXo = class Pgu {
        constructor(e) {
          this._lineTokens = [], this._len = 0, this._languageIdCodec = e;
        }
        flush() {
          this._lineTokens = [], this._len = 0;
        }
        get hasTokens() {
          return this._lineTokens.length > 0;
        }
        getTokens(e, n, i) {
          let r = null;
          if (n < this._len && (r = this._lineTokens[n]), r !== null && r !== pHe) return new _D(Ent(r), i, this._languageIdCodec);
          const s = new Uint32Array(2);
          return s[0] = i.length, s[1] = aih(this._languageIdCodec.encodeLanguageId(e)), new _D(s, i, this._languageIdCodec);
        }
        static _massageTokens(e, n, i) {
          const r = i ? Ent(i) : null;
          if (n === 0) {
            let s = !1;
            if (r && r.length > 1 && (s = P8.getLanguageId(r[1]) !== e), !s) return pHe;
          }
          if (!r || r.length === 0) {
            const s = new Uint32Array(2);
            return s[0] = n, s[1] = aih(e), s.buffer;
          }
          return r[r.length - 2] = n, r.byteOffset === 0 && r.byteLength === r.buffer.byteLength ? r.buffer : r;
        }
        _ensureLine(e) {
          for (; e >= this._len;) this._lineTokens[this._len] = null, this._len++;
        }
        _deleteLines(e, n) {
          n !== 0 && (e + n > this._len && (n = this._len - e), this._lineTokens.splice(e, n), this._len -= n);
        }
        _insertLines(e, n) {
          if (n === 0) return;
          const i = [];
          for (let r = 0; r < n; r++) i[r] = null;
          this._lineTokens = uei(this._lineTokens, e, i), this._len += n;
        }
        setTokens(e, n, i, r, s) {
          const o = Pgu._massageTokens(this._languageIdCodec.encodeLanguageId(e), i, r);
          this._ensureLine(n);
          const a = this._lineTokens[n];
          return this._lineTokens[n] = o, s ? !Pgu._equals(a, o) : !1;
        }
        static _equals(e, n) {
          if (!e || !n) return !e && !n;
          const i = Ent(e),
            r = Ent(n);
          if (i.length !== r.length) return !1;
          for (let s = 0, o = i.length; s < o; s++) if (i[s] !== r[s]) return !1;
          return !0;
        }
        acceptEdit(e, n, i) {
          this._acceptDeleteRange(e), this._acceptInsertText(new rr(e.startLineNumber, e.startColumn), n, i);
        }
        _acceptDeleteRange(e) {
          const n = e.startLineNumber - 1;
          if (n >= this._len) return;
          if (e.startLineNumber === e.endLineNumber) {
            if (e.startColumn === e.endColumn) return;
            this._lineTokens[n] = Zte.delete(this._lineTokens[n], e.startColumn - 1, e.endColumn - 1);
            return;
          }
          this._lineTokens[n] = Zte.deleteEnding(this._lineTokens[n], e.startColumn - 1);
          const i = e.endLineNumber - 1;
          let r = null;
          i < this._len && (r = Zte.deleteBeginning(this._lineTokens[i], e.endColumn - 1)), this._lineTokens[n] = Zte.append(this._lineTokens[n], r), this._deleteLines(e.startLineNumber, e.endLineNumber - e.startLineNumber);
        }
        _acceptInsertText(e, n, i) {
          if (n === 0 && i === 0) return;
          const r = e.lineNumber - 1;
          if (!(r >= this._len)) {
            if (n === 0) {
              this._lineTokens[r] = Zte.insert(this._lineTokens[r], e.column - 1, i);
              return;
            }
            this._lineTokens[r] = Zte.deleteEnding(this._lineTokens[r], e.column - 1), this._lineTokens[r] = Zte.insert(this._lineTokens[r], e.column - 1, i), this._insertLines(e.lineNumber, n);
          }
        }
        setMultilineTokens(e, n) {
          if (e.length === 0) return {
            changes: []
          };
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r];
            let a = 0,
              l = 0,
              c = !1;
            for (let u = o.startLineNumber; u <= o.endLineNumber; u++) c ? (this.setTokens(n.getLanguageId(), u - 1, n.getLineLength(u), o.getLineTokens(u), !1), l = u) : this.setTokens(n.getLanguageId(), u - 1, n.getLineLength(u), o.getLineTokens(u), !0) && (c = !0, a = u, l = u);
            c && i.push({
              fromLineNumber: a,
              toLineNumber: l
            });
          }
          return {
            changes: i
          };
        }
      };
    }
  }),
  lih,
  Sh1 = L({
    "sparseTokensStore.js"() {
      "use strict";

      E(), ho(), AY(), lih = class ucy {
        constructor(e) {
          this._pieces = [], this._isComplete = !1, this._languageIdCodec = e;
        }
        flush() {
          this._pieces = [], this._isComplete = !1;
        }
        isEmpty() {
          return this._pieces.length === 0;
        }
        set(e, n) {
          this._pieces = e || [], this._isComplete = n;
        }
        setPartial(e, n) {
          let i = e;
          if (n.length > 0) {
            const s = n[0].getRange(),
              o = n[n.length - 1].getRange();
            if (!s || !o) return e;
            i = e.plusRange(s).plusRange(o);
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
            const [l, c] = a.split(i);
            if (l.isEmpty()) {
              r = r || {
                index: s
              };
              continue;
            }
            c.isEmpty() || (this._pieces.splice(s, 1, l, c), s++, o++, r = r || {
              index: s
            });
          }
          return r = r || {
            index: this._pieces.length
          }, n.length > 0 && (this._pieces = uei(this._pieces, r.index, n)), i;
        }
        isComplete() {
          return this._isComplete;
        }
        addSparseTokens(e, n) {
          if (n.getLineContent().length === 0) return n;
          const i = this._pieces;
          if (i.length === 0) return n;
          const r = ucy._findFirstPieceWithLine(i, e),
            s = i[r].getLineTokens(e);
          if (!s) return n;
          const o = n.getCount(),
            a = s.getCount();
          let l = 0;
          const c = [];
          let u = 0,
            d = 0;
          const h = (f, g) => {
              f !== d && (d = f, c[u++] = f, c[u++] = g);
            },
            p = n.getLineContent().length;
          for (let f = 0; f < a; f++) {
            const g = s.getStartCharacter(f),
              _ = Math.min(s.getEndCharacter(f), p),
              b = s.getMetadata(f),
              y = ((b & 1 ? 2048 : 0) | (b & 2 ? 4096 : 0) | (b & 4 ? 8192 : 0) | (b & 8 ? 16384 : 0) | (b & 16 ? 16744448 : 0) | (b & 32 ? 4278190080 : 0)) >>> 0,
              S = ~y >>> 0;
            for (; l < o && n.getEndOffset(l) <= g;) h(n.getEndOffset(l), n.getMetadata(l)), l++;
            for (l < o && n.getStartOffset(l) < g && h(g, n.getMetadata(l)); l < o && n.getEndOffset(l) < _;) h(n.getEndOffset(l), n.getMetadata(l) & S | b & y), l++;
            if (l < o) h(_, n.getMetadata(l) & S | b & y), n.getEndOffset(l) === _ && l++;else {
              const k = Math.min(Math.max(0, l - 1), o - 1);
              h(_, n.getMetadata(k) & S | b & y);
            }
          }
          for (; l < o;) h(n.getEndOffset(l), n.getMetadata(l)), l++;
          return new _D(new Uint32Array(c), n.getLineContent(), this._languageIdCodec);
        }
        static _findFirstPieceWithLine(e, n) {
          let i = 0,
            r = e.length - 1;
          for (; i < r;) {
            let s = i + Math.floor((r - i) / 2);
            if (e[s].endLineNumber < n) i = s + 1;else if (e[s].startLineNumber > n) r = s - 1;else {
              for (; s > i && e[s - 1].startLineNumber <= n && n <= e[s - 1].endLineNumber;) s--;
              return s;
            }
          }
          return i;
        }
        acceptEdit(e, n, i, r, s) {
          for (const o of this._pieces) o.acceptEdit(e, n, i, r, s);
        }
      };
    }
  });
function kh1(t) {
  TAr.push(t), EAr || (EAr = !0, Mde(() => {
    EAr = !1;
    const e = TAr.slice();
    TAr.length = 0;
    for (const n of e) try {
      n();
    } catch {}
  }));
}