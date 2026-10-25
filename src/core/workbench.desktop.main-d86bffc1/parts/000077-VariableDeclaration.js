var VW,
  bee,
  j9e = W({
    "length.js"() {
      "use strict";

      I(), Ls(), ya(), rr(), lve(), VW = 0, bee = 2 ** 26;
    }
  }),
  FYe,
  Pqc,
  Lqc,
  xwi = W({
    "beforeEditPositionMapper.js"() {
      "use strict";

      I(), rr(), NYe(), j9e(), FYe = class BKm {
        constructor(t, n, i) {
          this.startOffset = t, this.endOffset = n, this.newLength = i;
        }
        static fromModelContentChanges(t) {
          return t.map(i => {
            const r = _t.lift(i.range),
              [s,, o] = oyn(i);
            return new BKm(TBt(r.getStartPosition()), TBt(r.getEndPosition()), VP(s, o));
          }).reverse();
        }
        toString() {
          return `[${yue(this.startOffset)}...${yue(this.endOffset)}) -> ${yue(this.newLength)}`;
        }
      }, Pqc = class {
        constructor(e) {
          this.nextEditIdx = 0, this.deltaOldToNewLineCount = 0, this.deltaOldToNewColumnCount = 0, this.deltaLineIdxInOld = -1, this.edits = e.map(t => Lqc.from(t));
        }
        getOffsetBeforeChange(e) {
          return this.adjustNextEdit(e), this.translateCurToOld(e);
        }
        getDistanceToNextChange(e) {
          this.adjustNextEdit(e);
          const t = this.edits[this.nextEditIdx],
            n = t ? this.translateOldToCur(t.offsetObj) : null;
          return n === null ? null : cyn(e, n);
        }
        translateOldToCur(e) {
          return e.lineCount === this.deltaLineIdxInOld ? VP(e.lineCount + this.deltaOldToNewLineCount, e.columnCount + this.deltaOldToNewColumnCount) : VP(e.lineCount + this.deltaOldToNewLineCount, e.columnCount);
        }
        translateCurToOld(e) {
          const t = yue(e);
          return t.lineCount - this.deltaOldToNewLineCount === this.deltaLineIdxInOld ? VP(t.lineCount - this.deltaOldToNewLineCount, t.columnCount - this.deltaOldToNewColumnCount) : VP(t.lineCount - this.deltaOldToNewLineCount, t.columnCount);
        }
        adjustNextEdit(e) {
          for (; this.nextEditIdx < this.edits.length;) {
            const t = this.edits[this.nextEditIdx],
              n = this.translateOldToCur(t.endOffsetAfterObj);
            if (CBt(n, e)) {
              this.nextEditIdx++;
              const i = yue(n),
                r = yue(this.translateOldToCur(t.endOffsetBeforeObj)),
                s = i.lineCount - r.lineCount;
              this.deltaOldToNewLineCount += s;
              const o = this.deltaLineIdxInOld === t.endOffsetBeforeObj.lineCount ? this.deltaOldToNewColumnCount : 0,
                a = i.columnCount - r.columnCount;
              this.deltaOldToNewColumnCount = o + a, this.deltaLineIdxInOld = t.endOffsetBeforeObj.lineCount;
            } else break;
          }
        }
      }, Lqc = class UKm {
        static from(t) {
          return new UKm(t.startOffset, t.endOffset, t.newLength);
        }
        constructor(t, n, i) {
          this.endOffsetBeforeObj = yue(n), this.endOffsetAfterObj = yue(yA(t, i)), this.offsetObj = yue(t);
        }
      };
    }
  }),
  uyn,
  dyn,
  use,
  cas,
  las,
  EBt = W({
    "smallImmutableSet.js"() {
      "use strict";

      I(), uyn = [], dyn = class sVe {
        constructor(t, n) {
          this.items = t, this.additionalItems = n;
        }
        static create(t, n) {
          if (t <= 128 && n.length === 0) {
            let i = sVe.cache[t];
            return i || (i = new sVe(t, n), sVe.cache[t] = i), i;
          }
          return new sVe(t, n);
        }
        static getEmpty() {
          return this.empty;
        }
        add(t, n) {
          const i = n.getKey(t);
          let r = i >> 5;
          if (r === 0) {
            const o = 1 << i | this.items;
            return o === this.items ? this : sVe.create(o, this.additionalItems);
          }
          r--;
          const s = this.additionalItems.slice(0);
          for (; s.length < r;) s.push(0);
          return s[r] |= 1 << (i & 31), sVe.create(this.items, s);
        }
        has(t, n) {
          const i = n.getKey(t);
          let r = i >> 5;
          return r === 0 ? (this.items & 1 << i) !== 0 : (r--, ((this.additionalItems[r] || 0) & 1 << (i & 31)) !== 0);
        }
        merge(t) {
          const n = this.items | t.items;
          if (this.additionalItems === uyn && t.additionalItems === uyn) return n === this.items ? this : n === t.items ? t : sVe.create(n, uyn);
          const i = [];
          for (let r = 0; r < Math.max(this.additionalItems.length, t.additionalItems.length); r++) {
            const s = this.additionalItems[r] || 0,
              o = t.additionalItems[r] || 0;
            i.push(s | o);
          }
          return sVe.create(n, i);
        }
        intersects(t) {
          if ((this.items & t.items) !== 0) return !0;
          for (let n = 0; n < Math.min(this.additionalItems.length, t.additionalItems.length); n++) if ((this.additionalItems[n] & t.additionalItems[n]) !== 0) return !0;
          return !1;
        }
        equals(t) {
          if (this.items !== t.items || this.additionalItems.length !== t.additionalItems.length) return !1;
          for (let n = 0; n < this.additionalItems.length; n++) if (this.additionalItems[n] !== t.additionalItems[n]) return !1;
          return !0;
        }
      }, dyn.cache = new Array(129), dyn.empty = dyn.create(0, uyn), use = dyn, cas = {
        getKey(e) {
          return e;
        }
      }, las = class {
        constructor() {
          this.items = new Map();
        }
        getKey(e) {
          let t = this.items.get(e);
          return t === void 0 && (t = this.items.size, this.items.set(e, t)), t;
        }
        reverseLookup(e) {
          return [...this.items].find(([t, n]) => n === e)?.[0];
        }
        reverseLookupSet(e) {
          const t = [];
          for (const [n] of this.items) e.has(n, this) && t.push(n);
          return t;
        }
        keys() {
          return this.items.keys();
        }
      };
    }
  }),
  Awi,
  uas,
  KCe,
  Rwi,
  Nqc,
  Mwi,
  das,
  Oqc,
  Dwi,
  BYe,
  has,
  Fqc,
  Pwi = W({
    "ast.js"() {
      "use strict";

      I(), ii(), tse(), j9e(), EBt(), Awi = class {
        get length() {
          return this._length;
        }
        constructor(e) {
          this._length = e;
        }
      }, uas = class nPr extends Awi {
        constructor(t, n, i, r, s) {
          super(t), this.openingBracket = n, this.child = i, this.closingBracket = r, this.missingOpeningBracketIds = s;
        }
        static create(t, n, i) {
          let r = t.length;
          return n && (r = yA(r, n.length)), i && (r = yA(r, i.length)), new nPr(r, t, n, i, n ? n.missingOpeningBracketIds : use.getEmpty());
        }
        get kind() {
          return 2;
        }
        get listHeight() {
          return 0;
        }
        get childrenLength() {
          return 3;
        }
        getChild(t) {
          switch (t) {
            case 0:
              return this.openingBracket;
            case 1:
              return this.child;
            case 2:
              return this.closingBracket;
          }
          throw new Error("Invalid child index");
        }
        get children() {
          const t = [];
          return t.push(this.openingBracket), this.child && t.push(this.child), this.closingBracket && t.push(this.closingBracket), t;
        }
        canBeReused(t) {
          return !(this.closingBracket === null || t.intersects(this.missingOpeningBracketIds));
        }
        flattenLists() {
          return nPr.create(this.openingBracket.flattenLists(), this.child && this.child.flattenLists(), this.closingBracket && this.closingBracket.flattenLists());
        }
        deepClone() {
          return new nPr(this.length, this.openingBracket.deepClone(), this.child && this.child.deepClone(), this.closingBracket && this.closingBracket.deepClone(), this.missingOpeningBracketIds);
        }
        computeMinIndentation(t, n) {
          return this.child ? this.child.computeMinIndentation(yA(t, this.openingBracket.length), n) : Number.MAX_SAFE_INTEGER;
        }
      }, KCe = class $Km extends Awi {
        constructor(t, n, i) {
          super(t), this.listHeight = n, this._missingOpeningBracketIds = i, this.cachedMinIndentation = -1;
        }
        static create23(t, n, i, r = !1) {
          let s = t.length,
            o = t.missingOpeningBracketIds;
          if (t.listHeight !== n.listHeight) throw new Error("Invalid list heights");
          if (s = yA(s, n.length), o = o.merge(n.missingOpeningBracketIds), i) {
            if (t.listHeight !== i.listHeight) throw new Error("Invalid list heights");
            s = yA(s, i.length), o = o.merge(i.missingOpeningBracketIds);
          }
          return r ? new Nqc(s, t.listHeight + 1, t, n, i, o) : new Rwi(s, t.listHeight + 1, t, n, i, o);
        }
        static create(t, n = !1) {
          if (t.length === 0) return this.getEmpty();
          {
            let i = t[0].length,
              r = t[0].missingOpeningBracketIds;
            for (let s = 1; s < t.length; s++) i = yA(i, t[s].length), r = r.merge(t[s].missingOpeningBracketIds);
            return n ? new das(i, t[0].listHeight + 1, t, r) : new Mwi(i, t[0].listHeight + 1, t, r);
          }
        }
        static getEmpty() {
          return new das(VW, 0, [], use.getEmpty());
        }
        get kind() {
          return 4;
        }
        get missingOpeningBracketIds() {
          return this._missingOpeningBracketIds;
        }
        throwIfImmutable() {}
        makeLastElementMutable() {
          this.throwIfImmutable();
          const t = this.childrenLength;
          if (t === 0) return;
          const n = this.getChild(t - 1),
            i = n.kind === 4 ? n.toMutable() : n;
          return n !== i && this.setChild(t - 1, i), i;
        }
        makeFirstElementMutable() {
          if (this.throwIfImmutable(), this.childrenLength === 0) return;
          const n = this.getChild(0),
            i = n.kind === 4 ? n.toMutable() : n;
          return n !== i && this.setChild(0, i), i;
        }
        canBeReused(t) {
          if (t.intersects(this.missingOpeningBracketIds) || this.childrenLength === 0) return !1;
          let n = this;
          for (; n.kind === 4;) {
            const i = n.childrenLength;
            if (i === 0) throw new ld();
            n = n.getChild(i - 1);
          }
          return n.canBeReused(t);
        }
        handleChildrenChanged() {
          this.throwIfImmutable();
          const t = this.childrenLength;
          let n = this.getChild(0).length,
            i = this.getChild(0).missingOpeningBracketIds;
          for (let r = 1; r < t; r++) {
            const s = this.getChild(r);
            n = yA(n, s.length), i = i.merge(s.missingOpeningBracketIds);
          }
          this._length = n, this._missingOpeningBracketIds = i, this.cachedMinIndentation = -1;
        }
        flattenLists() {
          const t = [];
          for (const n of this.children) {
            const i = n.flattenLists();
            i.kind === 4 ? t.push(...i.children) : t.push(i);
          }
          return $Km.create(t);
        }
        computeMinIndentation(t, n) {
          if (this.cachedMinIndentation !== -1) return this.cachedMinIndentation;
          let i = Number.MAX_SAFE_INTEGER,
            r = t;
          for (let s = 0; s < this.childrenLength; s++) {
            const o = this.getChild(s);
            o && (i = Math.min(i, o.computeMinIndentation(r, n)), r = yA(r, o.length));
          }
          return this.cachedMinIndentation = i, i;
        }
      }, Rwi = class HKm extends KCe {
        constructor(t, n, i, r, s, o) {
          super(t, n, o), this._item1 = i, this._item2 = r, this._item3 = s;
        }
        get childrenLength() {
          return this._item3 !== null ? 3 : 2;
        }
        getChild(t) {
          switch (t) {
            case 0:
              return this._item1;
            case 1:
              return this._item2;
            case 2:
              return this._item3;
          }
          throw new Error("Invalid child index");
        }
        setChild(t, n) {
          switch (t) {
            case 0:
              this._item1 = n;
              return;
            case 1:
              this._item2 = n;
              return;
            case 2:
              this._item3 = n;
              return;
          }
          throw new Error("Invalid child index");
        }
        get children() {
          return this._item3 ? [this._item1, this._item2, this._item3] : [this._item1, this._item2];
        }
        get item1() {
          return this._item1;
        }
        get item2() {
          return this._item2;
        }
        get item3() {
          return this._item3;
        }
        deepClone() {
          return new HKm(this.length, this.listHeight, this._item1.deepClone(), this._item2.deepClone(), this._item3 ? this._item3.deepClone() : null, this.missingOpeningBracketIds);
        }
        appendChildOfSameHeight(t) {
          if (this._item3) throw new Error("Cannot append to a full (2,3) tree node");
          this.throwIfImmutable(), this._item3 = t, this.handleChildrenChanged();
        }
        unappendChild() {
          if (!this._item3) throw new Error("Cannot remove from a non-full (2,3) tree node");
          this.throwIfImmutable();
          const t = this._item3;
          return this._item3 = null, this.handleChildrenChanged(), t;
        }
        prependChildOfSameHeight(t) {
          if (this._item3) throw new Error("Cannot prepend to a full (2,3) tree node");
          this.throwIfImmutable(), this._item3 = this._item2, this._item2 = this._item1, this._item1 = t, this.handleChildrenChanged();
        }
        unprependChild() {
          if (!this._item3) throw new Error("Cannot remove from a non-full (2,3) tree node");
          this.throwIfImmutable();
          const t = this._item1;
          return this._item1 = this._item2, this._item2 = this._item3, this._item3 = null, this.handleChildrenChanged(), t;
        }
        toMutable() {
          return this;
        }
      }, Nqc = class extends Rwi {
        toMutable() {
          return new Rwi(this.length, this.listHeight, this.item1, this.item2, this.item3, this.missingOpeningBracketIds);
        }
        throwIfImmutable() {
          throw new Error("this instance is immutable");
        }
      }, Mwi = class WKm extends KCe {
        constructor(t, n, i, r) {
          super(t, n, r), this._children = i;
        }
        get childrenLength() {
          return this._children.length;
        }
        getChild(t) {
          return this._children[t];
        }
        setChild(t, n) {
          this._children[t] = n;
        }
        get children() {
          return this._children;
        }
        deepClone() {
          const t = new Array(this._children.length);
          for (let n = 0; n < this._children.length; n++) t[n] = this._children[n].deepClone();
          return new WKm(this.length, this.listHeight, t, this.missingOpeningBracketIds);
        }
        appendChildOfSameHeight(t) {
          this.throwIfImmutable(), this._children.push(t), this.handleChildrenChanged();
        }
        unappendChild() {
          this.throwIfImmutable();
          const t = this._children.pop();
          return this.handleChildrenChanged(), t;
        }
        prependChildOfSameHeight(t) {
          this.throwIfImmutable(), this._children.unshift(t), this.handleChildrenChanged();
        }
        unprependChild() {
          this.throwIfImmutable();
          const t = this._children.shift();
          return this.handleChildrenChanged(), t;
        }
        toMutable() {
          return this;
        }
      }, das = class extends Mwi {
        toMutable() {
          return new Mwi(this.length, this.listHeight, [...this.children], this.missingOpeningBracketIds);
        }
        throwIfImmutable() {
          throw new Error("this instance is immutable");
        }
      }, Oqc = [], Dwi = class extends Awi {
        get listHeight() {
          return 0;
        }
        get childrenLength() {
          return 0;
        }
        getChild(e) {
          return null;
        }
        get children() {
          return Oqc;
        }
        flattenLists() {
          return this;
        }
        deepClone() {
          return this;
        }
      }, BYe = class extends Dwi {
        get kind() {
          return 0;
        }
        get missingOpeningBracketIds() {
          return use.getEmpty();
        }
        canBeReused(e) {
          return !0;
        }
        computeMinIndentation(e, t) {
          const n = yue(e),
            i = (n.columnCount === 0 ? n.lineCount : n.lineCount + 1) + 1,
            r = vWg(yA(e, this.length)) + 1;
          let s = Number.MAX_SAFE_INTEGER;
          for (let o = i; o <= r; o++) {
            const a = t.getLineFirstNonWhitespaceColumn(o),
              c = t.getLineContent(o);
            if (a === 0) continue;
            const l = kM.visibleColumnFromColumn(c, a, t.getOptions().tabSize);
            s = Math.min(s, l);
          }
          return s;
        }
      }, has = class GKm extends Dwi {
        constructor(t, n, i) {
          super(t), this.bracketInfo = n, this.bracketIds = i;
        }
        static create(t, n, i) {
          return new GKm(t, n, i);
        }
        get kind() {
          return 1;
        }
        get missingOpeningBracketIds() {
          return use.getEmpty();
        }
        get text() {
          return this.bracketInfo.bracketText;
        }
        get languageId() {
          return this.bracketInfo.languageId;
        }
        canBeReused(t) {
          return !1;
        }
        computeMinIndentation(t, n) {
          return Number.MAX_SAFE_INTEGER;
        }
      }, Fqc = class extends Dwi {
        get kind() {
          return 3;
        }
        constructor(e, t) {
          super(t), this.missingOpeningBracketIds = e;
        }
        canBeReused(e) {
          return !e.intersects(this.missingOpeningBracketIds);
        }
        computeMinIndentation(e, t) {
          return Number.MAX_SAFE_INTEGER;
        }
      };
    }
  }),
  V9e,
  pas,
  Bqc,
  Uqc,
  mas = W({
    "tokenizer.js"() {
      "use strict";

      I(), ii(), x9e(), Pwi(), j9e(), EBt(), V9e = class {
        constructor(e, t, n, i, r) {
          this.length = e, this.kind = t, this.bracketId = n, this.bracketIds = i, this.astNode = r;
        }
      }, pas = class {
        constructor(e, t) {
          this.textModel = e, this.bracketTokens = t, this.reader = new Bqc(this.textModel, this.bracketTokens), this._offset = VW, this.didPeek = !1, this.peeked = null, this.textBufferLineCount = e.getLineCount(), this.textBufferLastLineLength = e.getLineLength(this.textBufferLineCount);
        }
        get offset() {
          return this._offset;
        }
        get length() {
          return VP(this.textBufferLineCount - 1, this.textBufferLastLineLength);
        }
        getText() {
          return this.textModel.getValue();
        }
        skip(e) {
          this.didPeek = !1, this._offset = yA(this._offset, e);
          const t = yue(this._offset);
          this.reader.setPosition(t.lineCount, t.columnCount);
        }
        read() {
          let e;
          return this.peeked ? (this.didPeek = !1, e = this.peeked) : e = this.reader.read(), e && (this._offset = yA(this._offset, e.length)), e;
        }
        peek() {
          return this.didPeek || (this.peeked = this.reader.read(), this.didPeek = !0), this.peeked;
        }
      }, Bqc = class {
        constructor(e, t) {
          this.textModel = e, this.bracketTokens = t, this.lineIdx = 0, this.line = null, this.lineCharOffset = 0, this.lineTokens = null, this.lineTokenOffset = 0, this.peekedToken = null, this.textBufferLineCount = e.getLineCount(), this.textBufferLastLineLength = e.getLineLength(this.textBufferLineCount);
        }
        setPosition(e, t) {
          e === this.lineIdx ? (this.lineCharOffset = t, this.line !== null && (this.lineTokenOffset = this.lineCharOffset === 0 ? 0 : this.lineTokens.findTokenIndexAtOffset(this.lineCharOffset))) : (this.lineIdx = e, this.lineCharOffset = t, this.line = null), this.peekedToken = null;
        }
        read() {
          if (this.peekedToken) {
            const r = this.peekedToken;
            return this.peekedToken = null, this.lineCharOffset += r.length, r;
          }
          if (this.lineIdx > this.textBufferLineCount - 1 || this.lineIdx === this.textBufferLineCount - 1 && this.lineCharOffset >= this.textBufferLastLineLength) return null;
          this.line === null && (this.lineTokens = this.textModel.tokenization.getLineTokens(this.lineIdx + 1), this.line = this.lineTokens.getLineContent(), this.lineTokenOffset = this.lineCharOffset === 0 ? 0 : this.lineTokens.findTokenIndexAtOffset(this.lineCharOffset));
          const e = this.lineIdx,
            t = this.lineCharOffset;
          let n = 0;
          for (;;) {
            const r = this.lineTokens,
              s = r.getCount();
            let o = null;
            if (this.lineTokenOffset < s) {
              const a = r.getMetadata(this.lineTokenOffset);
              for (; this.lineTokenOffset + 1 < s && a === r.getMetadata(this.lineTokenOffset + 1);) this.lineTokenOffset++;
              const c = m2.getTokenType(a) === 0,
                l = m2.containsBalancedBrackets(a),
                u = r.getEndOffset(this.lineTokenOffset);
              if (l && c && this.lineCharOffset < u) {
                const h = r.getLanguageId(this.lineTokenOffset),
                  p = this.line.substring(this.lineCharOffset, u),
                  g = this.bracketTokens.getSingleLanguageBracketTokens(h),
                  f = g.regExpGlobal;
                if (f) {
                  f.lastIndex = 0;
                  const v = f.exec(p);
                  v && (o = g.getToken(v[0]), o && (this.lineCharOffset += v.index));
                }
              }
              if (n += u - this.lineCharOffset, o) {
                if (e !== this.lineIdx || t !== this.lineCharOffset) {
                  this.peekedToken = o;
                  break;
                } else return this.lineCharOffset += o.length, o;
              } else this.lineTokenOffset++, this.lineCharOffset = u;
            } else if (this.lineIdx === this.textBufferLineCount - 1 || (this.lineIdx++, this.lineTokens = this.textModel.tokenization.getLineTokens(this.lineIdx + 1), this.lineTokenOffset = 0, this.line = this.lineTokens.getLineContent(), this.lineCharOffset = 0, n += 33, n > 1e3)) break;
            if (n > 1500) break;
          }
          const i = fWg(e, t, this.lineIdx, this.lineCharOffset);
          return new V9e(i, 0, -1, use.getEmpty(), new BYe(i));
        }
      }, Uqc = class {
        constructor(e, t) {
          this.text = e, this._offset = VW, this.idx = 0;
          const n = t.getRegExpStr(),
            i = n ? new RegExp(n + `|
`, "gi") : null,
            r = [];
          let s,
            o = 0,
            a = 0,
            c = 0,
            l = 0;
          const u = [];
          for (let g = 0; g < 60; g++) u.push(new V9e(VP(0, g), 0, -1, use.getEmpty(), new BYe(VP(0, g))));
          const h = [];
          for (let g = 0; g < 60; g++) h.push(new V9e(VP(1, g), 0, -1, use.getEmpty(), new BYe(VP(1, g))));
          if (i) for (i.lastIndex = 0; (s = i.exec(e)) !== null;) {
            const g = s.index,
              f = s[0];
            if (f === `
`) o++, a = g + 1;else {
              if (c !== g) {
                let v;
                if (l === o) {
                  const b = g - c;
                  if (b < u.length) v = u[b];else {
                    const y = VP(0, b);
                    v = new V9e(y, 0, -1, use.getEmpty(), new BYe(y));
                  }
                } else {
                  const b = o - l,
                    y = g - a;
                  if (b === 1 && y < h.length) v = h[y];else {
                    const w = VP(b, y);
                    v = new V9e(w, 0, -1, use.getEmpty(), new BYe(w));
                  }
                }
                r.push(v);
              }
              r.push(t.getToken(f)), c = g + f.length, l = o;
            }
          }
          const p = e.length;
          if (c !== p) {
            const g = l === o ? VP(0, p - c) : VP(o - l, p - a);
            r.push(new V9e(g, 0, -1, use.getEmpty(), new BYe(g)));
          }
          this.length = VP(o, p - a), this.tokens = r;
        }
        get offset() {
          return this._offset;
        }
        read() {
          return this.tokens[this.idx++] || null;
        }
        peek() {
          return this.tokens[this.idx] || null;
        }
        skip(e) {
          throw new Hbi();
        }
        getText() {
          return this.text;
        }
      };
    }
  });
function bWg(e) {
  let t = KC(e);
  return /^[\w ]+/.test(e) && (t = `\\b${t}`), /[\w ]+$/.test(e) && (t = `${t}\\b`), t;
}
var $qc,
  gas,
  Hqc = W({
    "brackets.js"() {
      "use strict";

      I(), Ls(), Pwi(), j9e(), EBt(), mas(), $qc = class jKm {
        constructor(t) {
          this.map = t, this.hasRegExp = !1, this._regExpGlobal = null;
        }
        static createFromLanguage(t, n) {
          function i(s) {
            return n.getKey(`${s.languageId}:::${s.bracketText}`);
          }
          const r = new Map();
          for (const s of t.bracketsNew.openingBrackets) {
            const o = VP(0, s.bracketText.length),
              a = i(s),
              c = use.getEmpty().add(a, cas);
            r.set(s.bracketText, new V9e(o, 1, a, c, has.create(o, s, c)));
          }
          for (const s of t.bracketsNew.closingBrackets) {
            const o = VP(0, s.bracketText.length);
            let a = use.getEmpty();
            const c = s.getOpeningBrackets();
            for (const l of c) a = a.add(i(l), cas);
            r.set(s.bracketText, new V9e(o, 2, i(c[0]), a, has.create(o, s, a)));
          }
          return new jKm(r);
        }
        getRegExpStr() {
          if (this.isEmpty) return null;
          {
            const t = [...this.map.keys()];
            return t.sort(), t.reverse(), t.map(n => bWg(n)).join("|");
          }
        }
        get regExpGlobal() {
          if (!this.hasRegExp) {
            const t = this.getRegExpStr();
            this._regExpGlobal = t ? new RegExp(t, "gi") : null, this.hasRegExp = !0;
          }
          return this._regExpGlobal;
        }
        getToken(t) {
          return this.map.get(t.toLowerCase());
        }
        findClosingTokenText(t) {
          for (const [n, i] of this.map) if (i.kind === 2 && i.bracketIds.intersects(t)) return n;
        }
        get isEmpty() {
          return this.map.size === 0;
        }
      }, gas = class {
        constructor(e, t) {
          this.denseKeyProvider = e, this.getLanguageConfiguration = t, this.languageIdToBracketTokens = new Map();
        }
        didLanguageChange(e) {
          return this.languageIdToBracketTokens.has(e);
        }
        getSingleLanguageBracketTokens(e) {
          let t = this.languageIdToBracketTokens.get(e);
          return t || (t = $qc.createFromLanguage(this.getLanguageConfiguration(e), this.denseKeyProvider), this.languageIdToBracketTokens.set(e, t)), t;
        }
        getToken(e, t) {
          return this.getSingleLanguageBracketTokens(t).getToken(e);
        }
      };
    }
  });
function yWg(e) {
  if (e.length === 0) return null;
  if (e.length === 1) return e[0];
  let t = 0;
  function n() {
    if (t >= e.length) return null;
    const o = t,
      a = e[o].listHeight;
    for (t++; t < e.length && e[t].listHeight === a;) t++;
    return t - o >= 2 ? Wqc(o === 0 && t === e.length ? e : e.slice(o, t), !1) : e[o];
  }
  let i = n(),
    r = n();
  if (!r) return i;
  for (let o = n(); o; o = n()) Gqc(i, r) <= Gqc(r, o) ? (i = fas(i, r), r = o) : r = fas(r, o);
  return fas(i, r);
}
function Wqc(e, t = !1) {
  if (e.length === 0) return null;
  if (e.length === 1) return e[0];
  let n = e.length;
  for (; n > 3;) {
    const i = n >> 1;
    for (let r = 0; r < i; r++) {
      const s = r << 1;
      e[r] = KCe.create23(e[s], e[s + 1], s + 3 === n ? e[s + 2] : null, t);
    }
    n = i;
  }
  return KCe.create23(e[0], e[1], n >= 3 ? e[2] : null, t);
}
function Gqc(e, t) {
  return Math.abs(e.listHeight - t.listHeight);
}
function fas(e, t) {
  return e.listHeight === t.listHeight ? KCe.create23(e, t, null, !1) : e.listHeight > t.listHeight ? SWg(e, t) : kWg(t, e);
}
function SWg(e, t) {
  e = e.toMutable();
  let n = e;
  const i = [];
  let r;
  for (;;) {
    if (t.listHeight === n.listHeight) {
      r = t;
      break;
    }
    if (n.kind !== 4) throw new Error("unexpected");
    i.push(n), n = n.makeLastElementMutable();
  }
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    r ? o.childrenLength >= 3 ? r = KCe.create23(o.unappendChild(), r, null, !1) : (o.appendChildOfSameHeight(r), r = void 0) : o.handleChildrenChanged();
  }
  return r ? KCe.create23(e, r, null, !1) : e;
}
function kWg(e, t) {
  e = e.toMutable();
  let n = e;
  const i = [];
  for (; t.listHeight !== n.listHeight;) {
    if (n.kind !== 4) throw new Error("unexpected");
    i.push(n), n = n.makeFirstElementMutable();
  }
  let r = t;
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    r ? o.childrenLength >= 3 ? r = KCe.create23(r, o.unprependChild(), null, !1) : (o.prependChildOfSameHeight(r), r = void 0) : o.handleChildrenChanged();
  }
  return r ? KCe.create23(r, e, null, !1) : e;
}
var wWg = W({
  "concat23Trees.js"() {
    "use strict";

    I(), Pwi();
  }
});
function vas(e, t = -1) {
  for (;;) {
    if (t++, t >= e.childrenLength) return -1;
    if (e.getChild(t)) return t;
  }
}
function hyn(e) {
  return e.length > 0 ? e[e.length - 1] : void 0;
}
var jqc,
  CWg = W({
    "nodeReader.js"() {
      "use strict";

      I(), j9e(), jqc = class {
        constructor(e) {
          this.lastOffset = VW, this.nextNodes = [e], this.offsets = [VW], this.idxs = [];
        }
        readLongestNodeAt(e, t) {
          if (wBt(e, this.lastOffset)) throw new Error("Invalid offset");
          for (this.lastOffset = e;;) {
            const n = hyn(this.nextNodes);
            if (!n) return;
            const i = hyn(this.offsets);
            if (wBt(e, i)) return;
            if (wBt(i, e)) {
              if (yA(i, n.length) <= e) this.nextNodeAfterCurrent();else {
                const r = vas(n);
                r !== -1 ? (this.nextNodes.push(n.getChild(r)), this.offsets.push(i), this.idxs.push(r)) : this.nextNodeAfterCurrent();
              }
            } else {
              if (t(n)) return this.nextNodeAfterCurrent(), n;
              {
                const r = vas(n);
                if (r === -1) {
                  this.nextNodeAfterCurrent();
                  return;
                } else this.nextNodes.push(n.getChild(r)), this.offsets.push(i), this.idxs.push(r);
              }
            }
          }
        }
        nextNodeAfterCurrent() {
          for (;;) {
            const e = hyn(this.offsets),
              t = hyn(this.nextNodes);
            if (this.nextNodes.pop(), this.offsets.pop(), this.idxs.length === 0) break;
            const n = hyn(this.nextNodes),
              i = vas(n, this.idxs[this.idxs.length - 1]);
            if (i !== -1) {
              this.nextNodes.push(n.getChild(i)), this.offsets.push(yA(e, t.length)), this.idxs[this.idxs.length - 1] = i;
              break;
            } else this.idxs.pop();
          }
        }
      };
    }
  });
function _as(e, t, n, i) {
  return new Vqc(e, t, n, i).parseDocument();
}
var Vqc,
  qqc = W({
    "parser.js"() {
      "use strict";

      I(), Pwi(), xwi(), EBt(), j9e(), wWg(), CWg(), Vqc = class {
        constructor(e, t, n, i) {
          if (this.tokenizer = e, this.createImmutableLists = i, this._itemsConstructed = 0, this._itemsFromCache = 0, n && i) throw new Error("Not supported");
          this.oldNodeReader = n ? new jqc(n) : void 0, this.positionMapper = new Pqc(t);
        }
        get nodesConstructed() {
          return this._itemsConstructed;
        }
        get nodesReused() {
          return this._itemsFromCache;
        }
        parseDocument() {
          this._itemsConstructed = 0, this._itemsFromCache = 0;
          let e = this.parseList(use.getEmpty(), 0);
          return e || (e = KCe.getEmpty()), e;
        }
        parseList(e, t) {
          const n = [];
          for (;;) {
            let r = this.tryReadChildFromCache(e);
            if (!r) {
              const s = this.tokenizer.peek();
              if (!s || s.kind === 0 && ayn(s.length) || s.kind === 2 && s.bracketIds.intersects(e)) break;
              r = this.parseChild(e, t + 1);
            }
            r.kind === 4 && r.childrenLength === 0 || n.push(r);
          }
          return this.oldNodeReader ? yWg(n) : Wqc(n, this.createImmutableLists);
        }
        tryReadChildFromCache(e) {
          if (this.oldNodeReader) {
            const t = this.positionMapper.getDistanceToNextChange(this.tokenizer.offset);
            if (t === null || !ayn(t)) {
              const n = this.oldNodeReader.readLongestNodeAt(this.positionMapper.getOffsetBeforeChange(this.tokenizer.offset), i => t !== null && !wBt(i.length, t) ? !1 : i.canBeReused(e));
              if (n) return this._itemsFromCache++, this.tokenizer.skip(n.length), n;
            }
          }
        }
        parseChild(e, t) {
          this._itemsConstructed++;
          const n = this.tokenizer.read();
          switch (n.kind) {
            case 2:
              return new Fqc(n.bracketIds, n.length);
            case 0:
              return n.astNode;
            case 1:
              {
                if (t > 300) return new BYe(n.length);
                const i = e.merge(n.bracketIds),
                  r = this.parseList(i, t + 1),
                  s = this.tokenizer.peek();
                return s && s.kind === 2 && (s.bracketId === n.bracketId || s.bracketIds.intersects(n.bracketIds)) ? (this.tokenizer.read(), uas.create(n.astNode, r, s.astNode)) : uas.create(n.astNode, r, null);
              }
            default:
              throw new Error("unexpected");
          }
        }
      };
    }
  });
function Lwi(e, t) {
  if (e.length === 0) return t;
  if (t.length === 0) return e;
  const n = new Nfe(zqc(e)),
    i = zqc(t);
  i.push({
    modified: !1,
    lengthBefore: void 0,
    lengthAfter: void 0
  });
  let r = n.dequeue();
  function s(l) {
    if (l === void 0) {
      const h = n.takeWhile(p => !0) || [];
      return r && h.unshift(r), h;
    }
    const u = [];
    for (; r && !ayn(l);) {
      const [h, p] = r.splitAt(l);
      u.push(h), l = cyn(h.lengthAfter, l), r = p ?? n.dequeue();
    }
    return ayn(l) || u.push(new Nwi(!1, l, l)), u;
  }
  const o = [];
  function a(l, u, h) {
    if (o.length > 0 && Dqc(o[o.length - 1].endOffset, l)) {
      const p = o[o.length - 1];
      o[o.length - 1] = new FYe(p.startOffset, u, yA(p.newLength, h));
    } else o.push({
      startOffset: l,
      endOffset: u,
      newLength: h
    });
  }
  let c = VW;
  for (const l of i) {
    const u = s(l.lengthBefore);
    if (l.modified) {
      const h = _Wg(u, g => g.lengthBefore),
        p = yA(c, h);
      a(c, p, l.lengthAfter), c = p;
    } else for (const h of u) {
      const p = c;
      c = yA(c, h.lengthBefore), h.modified && a(p, c, h.lengthAfter);
    }
  }
  return o;
}
function zqc(e) {
  const t = [];
  let n = VW;
  for (const i of e) {
    const r = cyn(n, i.startOffset);
    ayn(r) || t.push(new Nwi(!1, r, r));
    const s = cyn(i.startOffset, i.endOffset);
    t.push(new Nwi(!0, s, i.newLength)), n = i.endOffset;
  }
  return t;
}
var Nwi,
  Kqc = W({
    "combineTextEditInfos.js"() {
      "use strict";

      I(), br(), xwi(), j9e(), Nwi = class jni {
        constructor(t, n, i) {
          this.modified = t, this.lengthBefore = n, this.lengthAfter = i;
        }
        splitAt(t) {
          const n = cyn(t, this.lengthAfter);
          return Dqc(n, VW) ? [this, void 0] : this.modified ? [new jni(this.modified, this.lengthBefore, t), new jni(this.modified, VW, n)] : [new jni(this.modified, t, t), new jni(this.modified, n, n)];
        }
        toString() {
          return `${this.modified ? "M" : "U"}:${yue(this.lengthBefore)} -> ${yue(this.lengthAfter)}`;
        }
      };
    }
  });