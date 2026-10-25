var bZ,
  uhe,
  ynt = L({
    "length.js"() {
      "use strict";

      E(), Da(), qc(), Js(), tRe(), bZ = 0, uhe = 2 ** 26;
    }
  }),
  l1t,
  zth,
  Vth,
  nAr = L({
    "beforeEditPositionMapper.js"() {
      "use strict";

      E(), Js(), o1t(), ynt(), l1t = class Jly {
        constructor(e, n, i) {
          this.startOffset = e, this.endOffset = n, this.newLength = i;
        }
        static fromModelContentChanges(e) {
          return e.map(i => {
            const r = zt.lift(i.range),
              [s,, o] = Jai(i);
            return new Jly(k_n(r.getStartPosition()), k_n(r.getEndPosition()), L6(s, o));
          }).reverse();
        }
        toString() {
          return `[${p0e(this.startOffset)}...${p0e(this.endOffset)}) -> ${p0e(this.newLength)}`;
        }
      }, zth = class {
        constructor(t) {
          this.nextEditIdx = 0, this.deltaOldToNewLineCount = 0, this.deltaOldToNewColumnCount = 0, this.deltaLineIdxInOld = -1, this.edits = t.map(e => Vth.from(e));
        }
        getOffsetBeforeChange(t) {
          return this.adjustNextEdit(t), this.translateCurToOld(t);
        }
        getDistanceToNextChange(t) {
          this.adjustNextEdit(t);
          const e = this.edits[this.nextEditIdx],
            n = e ? this.translateOldToCur(e.offsetObj) : null;
          return n === null ? null : tli(t, n);
        }
        translateOldToCur(t) {
          return t.lineCount === this.deltaLineIdxInOld ? L6(t.lineCount + this.deltaOldToNewLineCount, t.columnCount + this.deltaOldToNewColumnCount) : L6(t.lineCount + this.deltaOldToNewLineCount, t.columnCount);
        }
        translateCurToOld(t) {
          const e = p0e(t);
          return e.lineCount - this.deltaOldToNewLineCount === this.deltaLineIdxInOld ? L6(e.lineCount - this.deltaOldToNewLineCount, e.columnCount - this.deltaOldToNewColumnCount) : L6(e.lineCount - this.deltaOldToNewLineCount, e.columnCount);
        }
        adjustNextEdit(t) {
          for (; this.nextEditIdx < this.edits.length;) {
            const e = this.edits[this.nextEditIdx],
              n = this.translateOldToCur(e.endOffsetAfterObj);
            if (S_n(n, t)) {
              this.nextEditIdx++;
              const i = p0e(n),
                r = p0e(this.translateOldToCur(e.endOffsetBeforeObj)),
                s = i.lineCount - r.lineCount;
              this.deltaOldToNewLineCount += s;
              const o = this.deltaLineIdxInOld === e.endOffsetBeforeObj.lineCount ? this.deltaOldToNewColumnCount : 0,
                a = i.columnCount - r.columnCount;
              this.deltaOldToNewColumnCount = o + a, this.deltaLineIdxInOld = e.endOffsetBeforeObj.lineCount;
            } else break;
          }
        }
      }, Vth = class ecy {
        static from(e) {
          return new ecy(e.startOffset, e.endOffset, e.newLength);
        }
        constructor(e, n, i) {
          this.endOffsetBeforeObj = p0e(n), this.endOffsetAfterObj = p0e(SD(e, i)), this.offsetObj = p0e(e);
        }
      };
    }
  }),
  ili,
  rli,
  Ove,
  jYo,
  $Yo,
  w_n = L({
    "smallImmutableSet.js"() {
      "use strict";

      E(), ili = [], rli = class gft {
        constructor(e, n) {
          this.items = e, this.additionalItems = n;
        }
        static create(e, n) {
          if (e <= 128 && n.length === 0) {
            let i = gft.cache[e];
            return i || (i = new gft(e, n), gft.cache[e] = i), i;
          }
          return new gft(e, n);
        }
        static getEmpty() {
          return this.empty;
        }
        add(e, n) {
          const i = n.getKey(e);
          let r = i >> 5;
          if (r === 0) {
            const o = 1 << i | this.items;
            return o === this.items ? this : gft.create(o, this.additionalItems);
          }
          r--;
          const s = this.additionalItems.slice(0);
          for (; s.length < r;) s.push(0);
          return s[r] |= 1 << (i & 31), gft.create(this.items, s);
        }
        has(e, n) {
          const i = n.getKey(e);
          let r = i >> 5;
          return r === 0 ? (this.items & 1 << i) !== 0 : (r--, ((this.additionalItems[r] || 0) & 1 << (i & 31)) !== 0);
        }
        merge(e) {
          const n = this.items | e.items;
          if (this.additionalItems === ili && e.additionalItems === ili) return n === this.items ? this : n === e.items ? e : gft.create(n, ili);
          const i = [];
          for (let r = 0; r < Math.max(this.additionalItems.length, e.additionalItems.length); r++) {
            const s = this.additionalItems[r] || 0,
              o = e.additionalItems[r] || 0;
            i.push(s | o);
          }
          return gft.create(n, i);
        }
        intersects(e) {
          if ((this.items & e.items) !== 0) return !0;
          for (let n = 0; n < Math.min(this.additionalItems.length, e.additionalItems.length); n++) if ((this.additionalItems[n] & e.additionalItems[n]) !== 0) return !0;
          return !1;
        }
        equals(e) {
          if (this.items !== e.items || this.additionalItems.length !== e.additionalItems.length) return !1;
          for (let n = 0; n < this.additionalItems.length; n++) if (this.additionalItems[n] !== e.additionalItems[n]) return !1;
          return !0;
        }
      }, rli.cache = new Array(129), rli.empty = rli.create(0, ili), Ove = rli, jYo = {
        getKey(t) {
          return t;
        }
      }, $Yo = class {
        constructor() {
          this.items = new Map();
        }
        getKey(t) {
          let e = this.items.get(t);
          return e === void 0 && (e = this.items.size, this.items.set(t, e)), e;
        }
        reverseLookup(t) {
          return [...this.items].find(([e, n]) => n === t)?.[0];
        }
        reverseLookupSet(t) {
          const e = [];
          for (const [n] of this.items) t.has(n, this) && e.push(n);
          return e;
        }
        keys() {
          return this.items.keys();
        }
      };
    }
  }),
  iAr,
  HYo,
  w6e,
  rAr,
  Kth,
  sAr,
  WYo,
  Yth,
  oAr,
  c1t,
  GYo,
  Xth,
  aAr = L({
    "ast.js"() {
      "use strict";

      E(), bi(), Mve(), ynt(), w_n(), iAr = class {
        get length() {
          return this._length;
        }
        constructor(t) {
          this._length = t;
        }
      }, HYo = class Vro extends iAr {
        constructor(e, n, i, r, s) {
          super(e), this.openingBracket = n, this.child = i, this.closingBracket = r, this.missingOpeningBracketIds = s;
        }
        static create(e, n, i) {
          let r = e.length;
          return n && (r = SD(r, n.length)), i && (r = SD(r, i.length)), new Vro(r, e, n, i, n ? n.missingOpeningBracketIds : Ove.getEmpty());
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
        getChild(e) {
          switch (e) {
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
          const e = [];
          return e.push(this.openingBracket), this.child && e.push(this.child), this.closingBracket && e.push(this.closingBracket), e;
        }
        canBeReused(e) {
          return !(this.closingBracket === null || e.intersects(this.missingOpeningBracketIds));
        }
        flattenLists() {
          return Vro.create(this.openingBracket.flattenLists(), this.child && this.child.flattenLists(), this.closingBracket && this.closingBracket.flattenLists());
        }
        deepClone() {
          return new Vro(this.length, this.openingBracket.deepClone(), this.child && this.child.deepClone(), this.closingBracket && this.closingBracket.deepClone(), this.missingOpeningBracketIds);
        }
        computeMinIndentation(e, n) {
          return this.child ? this.child.computeMinIndentation(SD(e, this.openingBracket.length), n) : Number.MAX_SAFE_INTEGER;
        }
      }, w6e = class tcy extends iAr {
        constructor(e, n, i) {
          super(e), this.listHeight = n, this._missingOpeningBracketIds = i, this.cachedMinIndentation = -1;
        }
        static create23(e, n, i, r = !1) {
          let s = e.length,
            o = e.missingOpeningBracketIds;
          if (e.listHeight !== n.listHeight) throw new Error("Invalid list heights");
          if (s = SD(s, n.length), o = o.merge(n.missingOpeningBracketIds), i) {
            if (e.listHeight !== i.listHeight) throw new Error("Invalid list heights");
            s = SD(s, i.length), o = o.merge(i.missingOpeningBracketIds);
          }
          return r ? new Kth(s, e.listHeight + 1, e, n, i, o) : new rAr(s, e.listHeight + 1, e, n, i, o);
        }
        static create(e, n = !1) {
          if (e.length === 0) return this.getEmpty();
          {
            let i = e[0].length,
              r = e[0].missingOpeningBracketIds;
            for (let s = 1; s < e.length; s++) i = SD(i, e[s].length), r = r.merge(e[s].missingOpeningBracketIds);
            return n ? new WYo(i, e[0].listHeight + 1, e, r) : new sAr(i, e[0].listHeight + 1, e, r);
          }
        }
        static getEmpty() {
          return new WYo(bZ, 0, [], Ove.getEmpty());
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
          const e = this.childrenLength;
          if (e === 0) return;
          const n = this.getChild(e - 1),
            i = n.kind === 4 ? n.toMutable() : n;
          return n !== i && this.setChild(e - 1, i), i;
        }
        makeFirstElementMutable() {
          if (this.throwIfImmutable(), this.childrenLength === 0) return;
          const n = this.getChild(0),
            i = n.kind === 4 ? n.toMutable() : n;
          return n !== i && this.setChild(0, i), i;
        }
        canBeReused(e) {
          if (e.intersects(this.missingOpeningBracketIds) || this.childrenLength === 0) return !1;
          let n = this;
          for (; n.kind === 4;) {
            const i = n.childrenLength;
            if (i === 0) throw new Ph();
            n = n.getChild(i - 1);
          }
          return n.canBeReused(e);
        }
        handleChildrenChanged() {
          this.throwIfImmutable();
          const e = this.childrenLength;
          let n = this.getChild(0).length,
            i = this.getChild(0).missingOpeningBracketIds;
          for (let r = 1; r < e; r++) {
            const s = this.getChild(r);
            n = SD(n, s.length), i = i.merge(s.missingOpeningBracketIds);
          }
          this._length = n, this._missingOpeningBracketIds = i, this.cachedMinIndentation = -1;
        }
        flattenLists() {
          const e = [];
          for (const n of this.children) {
            const i = n.flattenLists();
            i.kind === 4 ? e.push(...i.children) : e.push(i);
          }
          return tcy.create(e);
        }
        computeMinIndentation(e, n) {
          if (this.cachedMinIndentation !== -1) return this.cachedMinIndentation;
          let i = Number.MAX_SAFE_INTEGER,
            r = e;
          for (let s = 0; s < this.childrenLength; s++) {
            const o = this.getChild(s);
            o && (i = Math.min(i, o.computeMinIndentation(r, n)), r = SD(r, o.length));
          }
          return this.cachedMinIndentation = i, i;
        }
      }, rAr = class ncy extends w6e {
        constructor(e, n, i, r, s, o) {
          super(e, n, o), this._item1 = i, this._item2 = r, this._item3 = s;
        }
        get childrenLength() {
          return this._item3 !== null ? 3 : 2;
        }
        getChild(e) {
          switch (e) {
            case 0:
              return this._item1;
            case 1:
              return this._item2;
            case 2:
              return this._item3;
          }
          throw new Error("Invalid child index");
        }
        setChild(e, n) {
          switch (e) {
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
          return new ncy(this.length, this.listHeight, this._item1.deepClone(), this._item2.deepClone(), this._item3 ? this._item3.deepClone() : null, this.missingOpeningBracketIds);
        }
        appendChildOfSameHeight(e) {
          if (this._item3) throw new Error("Cannot append to a full (2,3) tree node");
          this.throwIfImmutable(), this._item3 = e, this.handleChildrenChanged();
        }
        unappendChild() {
          if (!this._item3) throw new Error("Cannot remove from a non-full (2,3) tree node");
          this.throwIfImmutable();
          const e = this._item3;
          return this._item3 = null, this.handleChildrenChanged(), e;
        }
        prependChildOfSameHeight(e) {
          if (this._item3) throw new Error("Cannot prepend to a full (2,3) tree node");
          this.throwIfImmutable(), this._item3 = this._item2, this._item2 = this._item1, this._item1 = e, this.handleChildrenChanged();
        }
        unprependChild() {
          if (!this._item3) throw new Error("Cannot remove from a non-full (2,3) tree node");
          this.throwIfImmutable();
          const e = this._item1;
          return this._item1 = this._item2, this._item2 = this._item3, this._item3 = null, this.handleChildrenChanged(), e;
        }
        toMutable() {
          return this;
        }
      }, Kth = class extends rAr {
        toMutable() {
          return new rAr(this.length, this.listHeight, this.item1, this.item2, this.item3, this.missingOpeningBracketIds);
        }
        throwIfImmutable() {
          throw new Error("this instance is immutable");
        }
      }, sAr = class icy extends w6e {
        constructor(e, n, i, r) {
          super(e, n, r), this._children = i;
        }
        get childrenLength() {
          return this._children.length;
        }
        getChild(e) {
          return this._children[e];
        }
        setChild(e, n) {
          this._children[e] = n;
        }
        get children() {
          return this._children;
        }
        deepClone() {
          const e = new Array(this._children.length);
          for (let n = 0; n < this._children.length; n++) e[n] = this._children[n].deepClone();
          return new icy(this.length, this.listHeight, e, this.missingOpeningBracketIds);
        }
        appendChildOfSameHeight(e) {
          this.throwIfImmutable(), this._children.push(e), this.handleChildrenChanged();
        }
        unappendChild() {
          this.throwIfImmutable();
          const e = this._children.pop();
          return this.handleChildrenChanged(), e;
        }
        prependChildOfSameHeight(e) {
          this.throwIfImmutable(), this._children.unshift(e), this.handleChildrenChanged();
        }
        unprependChild() {
          this.throwIfImmutable();
          const e = this._children.shift();
          return this.handleChildrenChanged(), e;
        }
        toMutable() {
          return this;
        }
      }, WYo = class extends sAr {
        toMutable() {
          return new sAr(this.length, this.listHeight, [...this.children], this.missingOpeningBracketIds);
        }
        throwIfImmutable() {
          throw new Error("this instance is immutable");
        }
      }, Yth = [], oAr = class extends iAr {
        get listHeight() {
          return 0;
        }
        get childrenLength() {
          return 0;
        }
        getChild(t) {
          return null;
        }
        get children() {
          return Yth;
        }
        flattenLists() {
          return this;
        }
        deepClone() {
          return this;
        }
      }, c1t = class extends oAr {
        get kind() {
          return 0;
        }
        get missingOpeningBracketIds() {
          return Ove.getEmpty();
        }
        canBeReused(t) {
          return !0;
        }
        computeMinIndentation(t, e) {
          const n = p0e(t),
            i = (n.columnCount === 0 ? n.lineCount : n.lineCount + 1) + 1,
            r = Nd1(SD(t, this.length)) + 1;
          let s = Number.MAX_SAFE_INTEGER;
          for (let o = i; o <= r; o++) {
            const a = e.getLineFirstNonWhitespaceColumn(o),
              l = e.getLineContent(o);
            if (a === 0) continue;
            const c = KN.visibleColumnFromColumn(l, a, e.getOptions().tabSize);
            s = Math.min(s, c);
          }
          return s;
        }
      }, GYo = class rcy extends oAr {
        constructor(e, n, i) {
          super(e), this.bracketInfo = n, this.bracketIds = i;
        }
        static create(e, n, i) {
          return new rcy(e, n, i);
        }
        get kind() {
          return 1;
        }
        get missingOpeningBracketIds() {
          return Ove.getEmpty();
        }
        get text() {
          return this.bracketInfo.bracketText;
        }
        get languageId() {
          return this.bracketInfo.languageId;
        }
        canBeReused(e) {
          return !1;
        }
        computeMinIndentation(e, n) {
          return Number.MAX_SAFE_INTEGER;
        }
      }, Xth = class extends oAr {
        get kind() {
          return 3;
        }
        constructor(t, e) {
          super(e), this.missingOpeningBracketIds = t;
        }
        canBeReused(t) {
          return !t.intersects(this.missingOpeningBracketIds);
        }
        computeMinIndentation(t, e) {
          return Number.MAX_SAFE_INTEGER;
        }
      };
    }
  }),
  Snt,
  qYo,
  Qth,
  Zth,
  zYo = L({
    "tokenizer.js"() {
      "use strict";

      E(), bi(), Wyt(), aAr(), ynt(), w_n(), Snt = class {
        constructor(t, e, n, i, r) {
          this.length = t, this.kind = e, this.bracketId = n, this.bracketIds = i, this.astNode = r;
        }
      }, qYo = class {
        constructor(t, e) {
          this.textModel = t, this.bracketTokens = e, this.reader = new Qth(this.textModel, this.bracketTokens), this._offset = bZ, this.didPeek = !1, this.peeked = null, this.textBufferLineCount = t.getLineCount(), this.textBufferLastLineLength = t.getLineLength(this.textBufferLineCount);
        }
        get offset() {
          return this._offset;
        }
        get length() {
          return L6(this.textBufferLineCount - 1, this.textBufferLastLineLength);
        }
        getText() {
          return this.textModel.getValue();
        }
        skip(t) {
          this.didPeek = !1, this._offset = SD(this._offset, t);
          const e = p0e(this._offset);
          this.reader.setPosition(e.lineCount, e.columnCount);
        }
        read() {
          let t;
          return this.peeked ? (this.didPeek = !1, t = this.peeked) : t = this.reader.read(), t && (this._offset = SD(this._offset, t.length)), t;
        }
        peek() {
          return this.didPeek || (this.peeked = this.reader.read(), this.didPeek = !0), this.peeked;
        }
      }, Qth = class {
        constructor(t, e) {
          this.textModel = t, this.bracketTokens = e, this.lineIdx = 0, this.line = null, this.lineCharOffset = 0, this.lineTokens = null, this.lineTokenOffset = 0, this.peekedToken = null, this.textBufferLineCount = t.getLineCount(), this.textBufferLastLineLength = t.getLineLength(this.textBufferLineCount);
        }
        setPosition(t, e) {
          t === this.lineIdx ? (this.lineCharOffset = e, this.line !== null && (this.lineTokenOffset = this.lineCharOffset === 0 ? 0 : this.lineTokens.findTokenIndexAtOffset(this.lineCharOffset))) : (this.lineIdx = t, this.lineCharOffset = e, this.line = null), this.peekedToken = null;
        }
        read() {
          if (this.peekedToken) {
            const r = this.peekedToken;
            return this.peekedToken = null, this.lineCharOffset += r.length, r;
          }
          if (this.lineIdx > this.textBufferLineCount - 1 || this.lineIdx === this.textBufferLineCount - 1 && this.lineCharOffset >= this.textBufferLastLineLength) return null;
          this.line === null && (this.lineTokens = this.textModel.tokenization.getLineTokens(this.lineIdx + 1), this.line = this.lineTokens.getLineContent(), this.lineTokenOffset = this.lineCharOffset === 0 ? 0 : this.lineTokens.findTokenIndexAtOffset(this.lineCharOffset));
          const t = this.lineIdx,
            e = this.lineCharOffset;
          let n = 0;
          for (;;) {
            const r = this.lineTokens,
              s = r.getCount();
            let o = null;
            if (this.lineTokenOffset < s) {
              const a = r.getMetadata(this.lineTokenOffset);
              for (; this.lineTokenOffset + 1 < s && a === r.getMetadata(this.lineTokenOffset + 1);) this.lineTokenOffset++;
              const l = P8.getTokenType(a) === 0,
                c = P8.containsBalancedBrackets(a),
                u = r.getEndOffset(this.lineTokenOffset);
              if (c && l && this.lineCharOffset < u) {
                const d = r.getLanguageId(this.lineTokenOffset),
                  h = this.line.substring(this.lineCharOffset, u),
                  p = this.bracketTokens.getSingleLanguageBracketTokens(d),
                  f = p.regExpGlobal;
                if (f) {
                  f.lastIndex = 0;
                  const g = f.exec(h);
                  g && (o = p.getToken(g[0]), o && (this.lineCharOffset += g.index));
                }
              }
              if (n += u - this.lineCharOffset, o) {
                if (t !== this.lineIdx || e !== this.lineCharOffset) {
                  this.peekedToken = o;
                  break;
                } else return this.lineCharOffset += o.length, o;
              } else this.lineTokenOffset++, this.lineCharOffset = u;
            } else if (this.lineIdx === this.textBufferLineCount - 1 || (this.lineIdx++, this.lineTokens = this.textModel.tokenization.getLineTokens(this.lineIdx + 1), this.lineTokenOffset = 0, this.line = this.lineTokens.getLineContent(), this.lineCharOffset = 0, n += 33, n > 1e3)) break;
            if (n > 1500) break;
          }
          const i = Dd1(t, e, this.lineIdx, this.lineCharOffset);
          return new Snt(i, 0, -1, Ove.getEmpty(), new c1t(i));
        }
      }, Zth = class {
        constructor(t, e) {
          this.text = t, this._offset = bZ, this.idx = 0;
          const n = e.getRegExpStr(),
            i = n ? new RegExp(n + `|
`, "gi") : null,
            r = [];
          let s,
            o = 0,
            a = 0,
            l = 0,
            c = 0;
          const u = [];
          for (let p = 0; p < 60; p++) u.push(new Snt(L6(0, p), 0, -1, Ove.getEmpty(), new c1t(L6(0, p))));
          const d = [];
          for (let p = 0; p < 60; p++) d.push(new Snt(L6(1, p), 0, -1, Ove.getEmpty(), new c1t(L6(1, p))));
          if (i) for (i.lastIndex = 0; (s = i.exec(t)) !== null;) {
            const p = s.index,
              f = s[0];
            if (f === `
`) o++, a = p + 1;else {
              if (l !== p) {
                let g;
                if (c === o) {
                  const _ = p - l;
                  if (_ < u.length) g = u[_];else {
                    const b = L6(0, _);
                    g = new Snt(b, 0, -1, Ove.getEmpty(), new c1t(b));
                  }
                } else {
                  const _ = o - c,
                    b = p - a;
                  if (_ === 1 && b < d.length) g = d[b];else {
                    const y = L6(_, b);
                    g = new Snt(y, 0, -1, Ove.getEmpty(), new c1t(y));
                  }
                }
                r.push(g);
              }
              r.push(e.getToken(f)), l = p + f.length, c = o;
            }
          }
          const h = t.length;
          if (l !== h) {
            const p = c === o ? L6(0, h - l) : L6(o - c, h - a);
            r.push(new Snt(p, 0, -1, Ove.getEmpty(), new c1t(p)));
          }
          this.length = L6(o, h - a), this.tokens = r;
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
        skip(t) {
          throw new Ebr();
        }
        getText() {
          return this.text;
        }
      };
    }
  });
function Od1(t) {
  let e = NI(t);
  return /^[\w ]+/.test(t) && (e = `\\b${e}`), /[\w ]+$/.test(t) && (e = `${e}\\b`), e;
}
var Jth,
  VYo,
  enh = L({
    "brackets.js"() {
      "use strict";

      E(), Da(), aAr(), ynt(), w_n(), zYo(), Jth = class scy {
        constructor(e) {
          this.map = e, this.hasRegExp = !1, this._regExpGlobal = null;
        }
        static createFromLanguage(e, n) {
          function i(s) {
            return n.getKey(`${s.languageId}:::${s.bracketText}`);
          }
          const r = new Map();
          for (const s of e.bracketsNew.openingBrackets) {
            const o = L6(0, s.bracketText.length),
              a = i(s),
              l = Ove.getEmpty().add(a, jYo);
            r.set(s.bracketText, new Snt(o, 1, a, l, GYo.create(o, s, l)));
          }
          for (const s of e.bracketsNew.closingBrackets) {
            const o = L6(0, s.bracketText.length);
            let a = Ove.getEmpty();
            const l = s.getOpeningBrackets();
            for (const c of l) a = a.add(i(c), jYo);
            r.set(s.bracketText, new Snt(o, 2, i(l[0]), a, GYo.create(o, s, a)));
          }
          return new scy(r);
        }
        getRegExpStr() {
          if (this.isEmpty) return null;
          {
            const e = [...this.map.keys()];
            return e.sort(), e.reverse(), e.map(n => Od1(n)).join("|");
          }
        }
        get regExpGlobal() {
          if (!this.hasRegExp) {
            const e = this.getRegExpStr();
            this._regExpGlobal = e ? new RegExp(e, "gi") : null, this.hasRegExp = !0;
          }
          return this._regExpGlobal;
        }
        getToken(e) {
          return this.map.get(e.toLowerCase());
        }
        findClosingTokenText(e) {
          for (const [n, i] of this.map) if (i.kind === 2 && i.bracketIds.intersects(e)) return n;
        }
        get isEmpty() {
          return this.map.size === 0;
        }
      }, VYo = class {
        constructor(t, e) {
          this.denseKeyProvider = t, this.getLanguageConfiguration = e, this.languageIdToBracketTokens = new Map();
        }
        didLanguageChange(t) {
          return this.languageIdToBracketTokens.has(t);
        }
        getSingleLanguageBracketTokens(t) {
          let e = this.languageIdToBracketTokens.get(t);
          return e || (e = Jth.createFromLanguage(this.getLanguageConfiguration(t), this.denseKeyProvider), this.languageIdToBracketTokens.set(t, e)), e;
        }
        getToken(t, e) {
          return this.getSingleLanguageBracketTokens(e).getToken(t);
        }
      };
    }
  });
function Fd1(t) {
  if (t.length === 0) return null;
  if (t.length === 1) return t[0];
  let e = 0;
  function n() {
    if (e >= t.length) return null;
    const o = e,
      a = t[o].listHeight;
    for (e++; e < t.length && t[e].listHeight === a;) e++;
    return e - o >= 2 ? tnh(o === 0 && e === t.length ? t : t.slice(o, e), !1) : t[o];
  }
  let i = n(),
    r = n();
  if (!r) return i;
  for (let o = n(); o; o = n()) nnh(i, r) <= nnh(r, o) ? (i = KYo(i, r), r = o) : r = KYo(r, o);
  return KYo(i, r);
}
function tnh(t, e = !1) {
  if (t.length === 0) return null;
  if (t.length === 1) return t[0];
  let n = t.length;
  for (; n > 3;) {
    const i = n >> 1;
    for (let r = 0; r < i; r++) {
      const s = r << 1;
      t[r] = w6e.create23(t[s], t[s + 1], s + 3 === n ? t[s + 2] : null, e);
    }
    n = i;
  }
  return w6e.create23(t[0], t[1], n >= 3 ? t[2] : null, e);
}
function nnh(t, e) {
  return Math.abs(t.listHeight - e.listHeight);
}
function KYo(t, e) {
  return t.listHeight === e.listHeight ? w6e.create23(t, e, null, !1) : t.listHeight > e.listHeight ? Bd1(t, e) : Ud1(e, t);
}
function Bd1(t, e) {
  t = t.toMutable();
  let n = t;
  const i = [];
  let r;
  for (;;) {
    if (e.listHeight === n.listHeight) {
      r = e;
      break;
    }
    if (n.kind !== 4) throw new Error("unexpected");
    i.push(n), n = n.makeLastElementMutable();
  }
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    r ? o.childrenLength >= 3 ? r = w6e.create23(o.unappendChild(), r, null, !1) : (o.appendChildOfSameHeight(r), r = void 0) : o.handleChildrenChanged();
  }
  return r ? w6e.create23(t, r, null, !1) : t;
}
function Ud1(t, e) {
  t = t.toMutable();
  let n = t;
  const i = [];
  for (; e.listHeight !== n.listHeight;) {
    if (n.kind !== 4) throw new Error("unexpected");
    i.push(n), n = n.makeFirstElementMutable();
  }
  let r = e;
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    r ? o.childrenLength >= 3 ? r = w6e.create23(r, o.unprependChild(), null, !1) : (o.prependChildOfSameHeight(r), r = void 0) : o.handleChildrenChanged();
  }
  return r ? w6e.create23(r, t, null, !1) : t;
}
var jd1 = L({
  "concat23Trees.js"() {
    "use strict";

    E(), aAr();
  }
});
function YYo(t, e = -1) {
  for (;;) {
    if (e++, e >= t.childrenLength) return -1;
    if (t.getChild(e)) return e;
  }
}
function sli(t) {
  return t.length > 0 ? t[t.length - 1] : void 0;
}
var inh,
  $d1 = L({
    "nodeReader.js"() {
      "use strict";

      E(), ynt(), inh = class {
        constructor(t) {
          this.lastOffset = bZ, this.nextNodes = [t], this.offsets = [bZ], this.idxs = [];
        }
        readLongestNodeAt(t, e) {
          if (y_n(t, this.lastOffset)) throw new Error("Invalid offset");
          for (this.lastOffset = t;;) {
            const n = sli(this.nextNodes);
            if (!n) return;
            const i = sli(this.offsets);
            if (y_n(t, i)) return;
            if (y_n(i, t)) {
              if (SD(i, n.length) <= t) this.nextNodeAfterCurrent();else {
                const r = YYo(n);
                r !== -1 ? (this.nextNodes.push(n.getChild(r)), this.offsets.push(i), this.idxs.push(r)) : this.nextNodeAfterCurrent();
              }
            } else {
              if (e(n)) return this.nextNodeAfterCurrent(), n;
              {
                const r = YYo(n);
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
            const t = sli(this.offsets),
              e = sli(this.nextNodes);
            if (this.nextNodes.pop(), this.offsets.pop(), this.idxs.length === 0) break;
            const n = sli(this.nextNodes),
              i = YYo(n, this.idxs[this.idxs.length - 1]);
            if (i !== -1) {
              this.nextNodes.push(n.getChild(i)), this.offsets.push(SD(t, e.length)), this.idxs[this.idxs.length - 1] = i;
              break;
            } else this.idxs.pop();
          }
        }
      };
    }
  });
function XYo(t, e, n, i) {
  return new rnh(t, e, n, i).parseDocument();
}
var rnh,
  snh = L({
    "parser.js"() {
      "use strict";

      E(), aAr(), nAr(), w_n(), ynt(), jd1(), $d1(), rnh = class {
        constructor(t, e, n, i) {
          if (this.tokenizer = t, this.createImmutableLists = i, this._itemsConstructed = 0, this._itemsFromCache = 0, n && i) throw new Error("Not supported");
          this.oldNodeReader = n ? new inh(n) : void 0, this.positionMapper = new zth(e);
        }
        get nodesConstructed() {
          return this._itemsConstructed;
        }
        get nodesReused() {
          return this._itemsFromCache;
        }
        parseDocument() {
          this._itemsConstructed = 0, this._itemsFromCache = 0;
          let t = this.parseList(Ove.getEmpty(), 0);
          return t || (t = w6e.getEmpty()), t;
        }
        parseList(t, e) {
          const n = [];
          for (;;) {
            let r = this.tryReadChildFromCache(t);
            if (!r) {
              const s = this.tokenizer.peek();
              if (!s || s.kind === 0 && eli(s.length) || s.kind === 2 && s.bracketIds.intersects(t)) break;
              r = this.parseChild(t, e + 1);
            }
            r.kind === 4 && r.childrenLength === 0 || n.push(r);
          }
          return this.oldNodeReader ? Fd1(n) : tnh(n, this.createImmutableLists);
        }
        tryReadChildFromCache(t) {
          if (this.oldNodeReader) {
            const e = this.positionMapper.getDistanceToNextChange(this.tokenizer.offset);
            if (e === null || !eli(e)) {
              const n = this.oldNodeReader.readLongestNodeAt(this.positionMapper.getOffsetBeforeChange(this.tokenizer.offset), i => e !== null && !y_n(i.length, e) ? !1 : i.canBeReused(t));
              if (n) return this._itemsFromCache++, this.tokenizer.skip(n.length), n;
            }
          }
        }
        parseChild(t, e) {
          this._itemsConstructed++;
          const n = this.tokenizer.read();
          switch (n.kind) {
            case 2:
              return new Xth(n.bracketIds, n.length);
            case 0:
              return n.astNode;
            case 1:
              {
                if (e > 300) return new c1t(n.length);
                const i = t.merge(n.bracketIds),
                  r = this.parseList(i, e + 1),
                  s = this.tokenizer.peek();
                return s && s.kind === 2 && (s.bracketId === n.bracketId || s.bracketIds.intersects(n.bracketIds)) ? (this.tokenizer.read(), HYo.create(n.astNode, r, s.astNode)) : HYo.create(n.astNode, r, null);
              }
            default:
              throw new Error("unexpected");
          }
        }
      };
    }
  });
function lAr(t, e) {
  if (t.length === 0) return e;
  if (e.length === 0) return t;
  const n = new sAe(onh(t)),
    i = onh(e);
  i.push({
    modified: !1,
    lengthBefore: void 0,
    lengthAfter: void 0
  });
  let r = n.dequeue();
  function s(c) {
    if (c === void 0) {
      const d = n.takeWhile(h => !0) || [];
      return r && d.unshift(r), d;
    }
    const u = [];
    for (; r && !eli(c);) {
      const [d, h] = r.splitAt(c);
      u.push(d), c = tli(d.lengthAfter, c), r = h ?? n.dequeue();
    }
    return eli(c) || u.push(new cAr(!1, c, c)), u;
  }
  const o = [];
  function a(c, u, d) {
    if (o.length > 0 && qth(o[o.length - 1].endOffset, c)) {
      const h = o[o.length - 1];
      o[o.length - 1] = new l1t(h.startOffset, u, SD(h.newLength, d));
    } else o.push({
      startOffset: c,
      endOffset: u,
      newLength: d
    });
  }
  let l = bZ;
  for (const c of i) {
    const u = s(c.lengthBefore);
    if (c.modified) {
      const d = Ld1(u, p => p.lengthBefore),
        h = SD(l, d);
      a(l, h, c.lengthAfter), l = h;
    } else for (const d of u) {
      const h = l;
      l = SD(l, d.lengthBefore), d.modified && a(h, l, d.lengthAfter);
    }
  }
  return o;
}
function onh(t) {
  const e = [];
  let n = bZ;
  for (const i of t) {
    const r = tli(n, i.startOffset);
    eli(r) || e.push(new cAr(!1, r, r));
    const s = tli(i.startOffset, i.endOffset);
    e.push(new cAr(!0, s, i.newLength)), n = i.endOffset;
  }
  return e;
}
var cAr,
  anh = L({
    "combineTextEditInfos.js"() {
      "use strict";

      E(), ho(), nAr(), ynt(), cAr = class gir {
        constructor(e, n, i) {
          this.modified = e, this.lengthBefore = n, this.lengthAfter = i;
        }
        splitAt(e) {
          const n = tli(e, this.lengthAfter);
          return qth(n, bZ) ? [this, void 0] : this.modified ? [new gir(this.modified, this.lengthBefore, e), new gir(this.modified, bZ, n)] : [new gir(this.modified, e, e), new gir(this.modified, n, n)];
        }
        toString() {
          return `${this.modified ? "M" : "U"}:${p0e(this.lengthBefore)} -> ${p0e(this.lengthAfter)}`;
        }
      };
    }
  });