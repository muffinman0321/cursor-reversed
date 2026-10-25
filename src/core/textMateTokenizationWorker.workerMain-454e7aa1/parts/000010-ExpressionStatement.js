(e => {
  const t = new Map();
  t.set(0, Codicon.symbolMethod), t.set(1, Codicon.symbolFunction), t.set(2, Codicon.symbolConstructor), t.set(3, Codicon.symbolField), t.set(4, Codicon.symbolVariable), t.set(5, Codicon.symbolClass), t.set(6, Codicon.symbolStruct), t.set(7, Codicon.symbolInterface), t.set(8, Codicon.symbolModule), t.set(9, Codicon.symbolProperty), t.set(10, Codicon.symbolEvent), t.set(11, Codicon.symbolOperator), t.set(12, Codicon.symbolUnit), t.set(13, Codicon.symbolValue), t.set(15, Codicon.symbolEnum), t.set(14, Codicon.symbolConstant), t.set(15, Codicon.symbolEnum), t.set(16, Codicon.symbolEnumMember), t.set(17, Codicon.symbolKeyword), t.set(27, Codicon.symbolSnippet), t.set(18, Codicon.symbolText), t.set(19, Codicon.symbolColor), t.set(20, Codicon.symbolFile), t.set(21, Codicon.symbolReference), t.set(22, Codicon.symbolCustomColor), t.set(23, Codicon.symbolFolder), t.set(24, Codicon.symbolTypeParameter), t.set(25, Codicon.account), t.set(26, Codicon.issues);
  function n(o) {
    let a = t.get(o);
    return a || (console.info("No codicon found for CompletionItemKind " + o), a = Codicon.symbolProperty), a;
  }
  e.toIcon = n;
  function i(o) {
    switch (o) {
      case 0:
        return localize(828, null);
      case 1:
        return localize(829, null);
      case 2:
        return localize(830, null);
      case 3:
        return localize(831, null);
      case 4:
        return localize(832, null);
      case 5:
        return localize(833, null);
      case 6:
        return localize(834, null);
      case 7:
        return localize(835, null);
      case 8:
        return localize(836, null);
      case 9:
        return localize(837, null);
      case 10:
        return localize(838, null);
      case 11:
        return localize(839, null);
      case 12:
        return localize(840, null);
      case 13:
        return localize(841, null);
      case 14:
        return localize(842, null);
      case 15:
        return localize(843, null);
      case 16:
        return localize(844, null);
      case 17:
        return localize(845, null);
      case 18:
        return localize(846, null);
      case 19:
        return localize(847, null);
      case 20:
        return localize(848, null);
      case 21:
        return localize(849, null);
      case 22:
        return localize(850, null);
      case 23:
        return localize(851, null);
      case 24:
        return localize(852, null);
      case 25:
        return localize(853, null);
      case 26:
        return localize(854, null);
      case 27:
        return localize(855, null);
      default:
        return "";
    }
  }
  e.toLabel = i;
  const s = new Map();
  s.set("method", 0), s.set("function", 1), s.set("constructor", 2), s.set("field", 3), s.set("variable", 4), s.set("class", 5), s.set("struct", 6), s.set("interface", 7), s.set("module", 8), s.set("property", 9), s.set("event", 10), s.set("operator", 11), s.set("unit", 12), s.set("value", 13), s.set("constant", 14), s.set("enum", 15), s.set("enum-member", 16), s.set("enumMember", 16), s.set("keyword", 17), s.set("snippet", 27), s.set("text", 18), s.set("color", 19), s.set("file", 20), s.set("reference", 21), s.set("customcolor", 22), s.set("folder", 23), s.set("type-parameter", 24), s.set("typeParameter", 24), s.set("account", 25), s.set("issue", 26);
  function r(o, a) {
    let l = s.get(o);
    return typeof l > "u" && !a && (l = 9), l;
  }
  e.fromString = r;
})(CompletionItemKinds || (CompletionItemKinds = {}));
var symbolKindNames = {
    17: localize(856, null),
    16: localize(857, null),
    4: localize(858, null),
    13: localize(859, null),
    8: localize(860, null),
    9: localize(861, null),
    21: localize(862, null),
    23: localize(863, null),
    7: localize(864, null),
    0: localize(865, null),
    11: localize(866, null),
    10: localize(867, null),
    19: localize(868, null),
    5: localize(869, null),
    1: localize(870, null),
    2: localize(871, null),
    20: localize(872, null),
    15: localize(873, null),
    18: localize(874, null),
    24: localize(875, null),
    3: localize(876, null),
    6: localize(877, null),
    14: localize(878, null),
    22: localize(879, null),
    25: localize(880, null),
    12: localize(881, null)
  },
  SymbolKinds;
(e => {
  const t = new Map();
  t.set(0, Codicon.symbolFile), t.set(1, Codicon.symbolModule), t.set(2, Codicon.symbolNamespace), t.set(3, Codicon.symbolPackage), t.set(4, Codicon.symbolClass), t.set(5, Codicon.symbolMethod), t.set(6, Codicon.symbolProperty), t.set(7, Codicon.symbolField), t.set(8, Codicon.symbolConstructor), t.set(9, Codicon.symbolEnum), t.set(10, Codicon.symbolInterface), t.set(11, Codicon.symbolFunction), t.set(12, Codicon.symbolVariable), t.set(13, Codicon.symbolConstant), t.set(14, Codicon.symbolString), t.set(15, Codicon.symbolNumber), t.set(16, Codicon.symbolBoolean), t.set(17, Codicon.symbolArray), t.set(18, Codicon.symbolObject), t.set(19, Codicon.symbolKey), t.set(20, Codicon.symbolNull), t.set(21, Codicon.symbolEnumMember), t.set(22, Codicon.symbolStruct), t.set(23, Codicon.symbolEvent), t.set(24, Codicon.symbolOperator), t.set(25, Codicon.symbolTypeParameter);
  function n(r) {
    let o = t.get(r);
    return o || (console.info("No codicon found for SymbolKind " + r), o = Codicon.symbolProperty), o;
  }
  e.toIcon = n;
  const i = new Map();
  i.set(0, 20), i.set(1, 8), i.set(2, 8), i.set(3, 8), i.set(4, 5), i.set(5, 0), i.set(6, 9), i.set(7, 3), i.set(8, 2), i.set(9, 15), i.set(10, 7), i.set(11, 1), i.set(12, 4), i.set(13, 14), i.set(14, 18), i.set(15, 13), i.set(16, 13), i.set(17, 13), i.set(18, 13), i.set(19, 17), i.set(20, 13), i.set(21, 16), i.set(22, 6), i.set(23, 10), i.set(24, 11), i.set(25, 24);
  function s(r) {
    let o = i.get(r);
    return o === void 0 && (console.info("No completion kind found for SymbolKind " + r), o = 20), o;
  }
  e.toCompletionKind = s;
})(SymbolKinds || (SymbolKinds = {}));
var _FoldingRangeKind = class K {
  constructor(t) {
    this.value = t;
  }
  static fromValue(t) {
    switch (t) {
      case "comment":
        return K.Comment;
      case "imports":
        return K.Imports;
      case "region":
        return K.Region;
    }
    return new K(t);
  }
};
_FoldingRangeKind.Comment = new _FoldingRangeKind("comment"), _FoldingRangeKind.Imports = new _FoldingRangeKind("imports"), _FoldingRangeKind.Region = new _FoldingRangeKind("region");
var Command;
(e => {
  function t(n) {
    return !n || typeof n != "object" ? !1 : typeof n.id == "string" && typeof n.title == "string";
  }
  e.is = t;
})(Command || (Command = {}));
var TokenizationRegistry2 = new TokenizationRegistry(),
  TreeSitterTokenizationRegistry = new TokenizationRegistry(),
  NullState = new class {
    clone() {
      return this;
    }
    equals(e) {
      return this === e;
    }
  }();
function nullTokenizeEncoded(e, t) {
  const n = new Uint32Array(2);
  return n[0] = 0, n[1] = (e << 0 | 0 | 0 | 32768 | 2 << 24) >>> 0, new EncodedTokenizationResult(n, t === null ? NullState : t);
}
var FixedArray = class {
  constructor(e) {
    this._default = e, this._store = [];
  }
  get(e) {
    return e < this._store.length ? this._store[e] : this._default;
  }
  set(e, t) {
    for (; e >= this._store.length;) this._store[this._store.length] = this._default;
    this._store[e] = t;
  }
  replace(e, t, n) {
    if (e >= this._store.length) return;
    if (t === 0) {
      this.insert(e, n);
      return;
    } else if (n === 0) {
      this.delete(e, t);
      return;
    }
    const i = this._store.slice(0, e),
      s = this._store.slice(e + t),
      r = arrayFill(n, this._default);
    this._store = i.concat(r, s);
  }
  delete(e, t) {
    t === 0 || e >= this._store.length || this._store.splice(e, t);
  }
  insert(e, t) {
    if (t === 0 || e >= this._store.length) return;
    const n = [];
    for (let i = 0; i < t; i++) n[i] = this._default;
    this._store = arrayInsert(this._store, e, n);
  }
};
function arrayFill(e, t) {
  const n = [];
  for (let i = 0; i < e; i++) n[i] = t;
  return n;
}
var TokenMetadata = class {
    static getLanguageId(e) {
      return (e & 255) >>> 0;
    }
    static getTokenType(e) {
      return (e & 768) >>> 8;
    }
    static containsBalancedBrackets(e) {
      return (e & 1024) !== 0;
    }
    static getFontStyle(e) {
      return (e & 30720) >>> 11;
    }
    static getForeground(e) {
      return (e & 16744448) >>> 15;
    }
    static getBackground(e) {
      return (e & 4278190080) >>> 24;
    }
    static getClassNameFromMetadata(e) {
      let n = "mtk" + this.getForeground(e);
      const i = this.getFontStyle(e);
      return i & 1 && (n += " mtki"), i & 2 && (n += " mtkb"), i & 4 && (n += " mtku"), i & 8 && (n += " mtks"), n;
    }
    static getInlineStyleFromMetadata(e, t) {
      const n = this.getForeground(e),
        i = this.getFontStyle(e);
      let s = `color: ${t[n]};`;
      i & 1 && (s += "font-style: italic;"), i & 2 && (s += "font-weight: bold;");
      let r = "";
      return i & 4 && (r += " underline"), i & 8 && (r += " line-through"), r && (s += `text-decoration:${r};`), s;
    }
    static getPresentationFromMetadata(e) {
      const t = this.getForeground(e),
        n = this.getFontStyle(e);
      return {
        foreground: t,
        italic: !!(n & 1),
        bold: !!(n & 2),
        underline: !!(n & 4),
        strikethrough: !!(n & 8)
      };
    }
  },
  TokenArray = class Z {
    constructor(t) {
      this._tokenInfo = t;
    }
    static fromLineTokens(t) {
      const n = [];
      for (let i = 0; i < t.getCount(); i++) n.push(new TokenInfo(t.getEndOffset(i) - t.getStartOffset(i), t.getMetadata(i)));
      return Z.create(n);
    }
    static create(t) {
      return new Z(t);
    }
    toLineTokens(t, n) {
      return LineTokens.createFromTextAndMetadata(this.map((i, s) => ({
        text: i.substring(t),
        metadata: s.metadata
      })), n);
    }
    forEach(t) {
      let n = 0;
      for (const i of this._tokenInfo) {
        const s = new OffsetRange(n, n + i.length);
        t(s, i), n += i.length;
      }
    }
    map(t) {
      const n = [];
      let i = 0;
      for (const s of this._tokenInfo) {
        const r = new OffsetRange(i, i + s.length);
        n.push(t(r, s)), i += s.length;
      }
      return n;
    }
    slice(t) {
      const n = [];
      let i = 0;
      for (const s of this._tokenInfo) {
        const r = i,
          o = r + s.length;
        if (o > t.start) {
          if (r >= t.endExclusive) break;
          const a = Math.max(0, t.start - r),
            l = Math.max(0, o - t.endExclusive);
          n.push(new TokenInfo(s.length - a - l, s.metadata));
        }
        i += s.length;
      }
      return Z.create(n);
    }
  },
  TokenInfo = class {
    constructor(e, t) {
      this.length = e, this.metadata = t;
    }
  },
  TokenArrayBuilder = class {
    constructor() {
      this._tokens = [];
    }
    add(e, t) {
      this._tokens.push(new TokenInfo(e, t));
    }
    build() {
      return TokenArray.create(this._tokens);
    }
  },
  _LineTokens = class F {
    constructor(t, n, i) {
      this._lineTokensBrand = void 0, (t.length > 1 ? t[t.length - 2] : 0) !== n.length && onUnexpectedError(new Error("Token length and text length do not match!")), this._tokens = t, this._tokensCount = this._tokens.length >>> 1, this._text = n, this.languageIdCodec = i;
    }
    static createEmpty(t, n) {
      const i = F.defaultTokenMetadata,
        s = new Uint32Array(2);
      return s[0] = t.length, s[1] = i, new F(s, t, n);
    }
    static createFromTextAndMetadata(t, n) {
      let i = 0,
        s = "";
      const r = new Array();
      for (const {
        text: o,
        metadata: a
      } of t) r.push(i + o.length, a), i += o.length, s += o;
      return new F(new Uint32Array(r), s, n);
    }
    static convertToEndOffset(t, n) {
      const s = (t.length >>> 1) - 1;
      for (let r = 0; r < s; r++) t[r << 1] = t[r + 1 << 1];
      t[s << 1] = n;
    }
    static findIndexInTokensArray(t, n) {
      if (t.length <= 2) return 0;
      let i = 0,
        s = (t.length >>> 1) - 1;
      for (; i < s;) {
        const r = i + Math.floor((s - i) / 2),
          o = t[r << 1];
        if (o === n) return r + 1;
        o < n ? i = r + 1 : o > n && (s = r);
      }
      return i;
    }
    equals(t) {
      return t instanceof F ? this.slicedEquals(t, 0, this._tokensCount) : !1;
    }
    slicedEquals(t, n, i) {
      if (this._text !== t._text || this._tokensCount !== t._tokensCount) return !1;
      const s = n << 1,
        r = s + (i << 1);
      for (let o = s; o < r; o++) if (this._tokens[o] !== t._tokens[o]) return !1;
      return !0;
    }
    getLineContent() {
      return this._text;
    }
    getCount() {
      return this._tokensCount;
    }
    getStartOffset(t) {
      return t > 0 ? this._tokens[t - 1 << 1] : 0;
    }
    getMetadata(t) {
      return this._tokens[(t << 1) + 1];
    }
    getLanguageId(t) {
      const n = this._tokens[(t << 1) + 1],
        i = TokenMetadata.getLanguageId(n);
      return this.languageIdCodec.decodeLanguageId(i);
    }
    getStandardTokenType(t) {
      const n = this._tokens[(t << 1) + 1];
      return TokenMetadata.getTokenType(n);
    }
    getForeground(t) {
      const n = this._tokens[(t << 1) + 1];
      return TokenMetadata.getForeground(n);
    }
    getClassName(t) {
      const n = this._tokens[(t << 1) + 1];
      return TokenMetadata.getClassNameFromMetadata(n);
    }
    getInlineStyle(t, n) {
      const i = this._tokens[(t << 1) + 1];
      return TokenMetadata.getInlineStyleFromMetadata(i, n);
    }
    getPresentation(t) {
      const n = this._tokens[(t << 1) + 1];
      return TokenMetadata.getPresentationFromMetadata(n);
    }
    getEndOffset(t) {
      return this._tokens[t << 1];
    }
    findTokenIndexAtOffset(t) {
      return F.findIndexInTokensArray(this._tokens, t);
    }
    inflate() {
      return this;
    }
    sliceAndInflate(t, n, i) {
      return new SliceLineTokens(this, t, n, i);
    }
    sliceZeroCopy(t) {
      return this.sliceAndInflate(t.start, t.endExclusive, 0);
    }
    withInserted(t) {
      if (t.length === 0) return this;
      let n = 0,
        i = 0,
        s = "";
      const r = new Array();
      let o = 0;
      for (;;) {
        const a = n < this._tokensCount ? this._tokens[n << 1] : -1,
          l = i < t.length ? t[i] : null;
        if (a !== -1 && (l === null || a <= l.offset)) {
          s += this._text.substring(o, a);
          const u = this._tokens[(n << 1) + 1];
          r.push(s.length, u), n++, o = a;
        } else if (l) {
          if (l.offset > o) {
            s += this._text.substring(o, l.offset);
            const u = this._tokens[(n << 1) + 1];
            r.push(s.length, u), o = l.offset;
          }
          s += l.text, r.push(s.length, l.tokenMetadata), i++;
        } else break;
      }
      return new F(new Uint32Array(r), s, this.languageIdCodec);
    }
    getTokensInRange(t) {
      const n = new TokenArrayBuilder(),
        i = this.findTokenIndexAtOffset(t.start),
        s = this.findTokenIndexAtOffset(t.endExclusive);
      for (let r = i; r <= s; r++) {
        const a = new OffsetRange(this.getStartOffset(r), this.getEndOffset(r)).intersectionLength(t);
        a > 0 && n.add(a, this.getMetadata(r));
      }
      return n.build();
    }
    getTokenText(t) {
      const n = this.getStartOffset(t),
        i = this.getEndOffset(t);
      return this._text.substring(n, i);
    }
    forEach(t) {
      const n = this.getCount();
      for (let i = 0; i < n; i++) t(i);
    }
    extractObject() {
      return {
        tokens: this._tokens,
        text: this._text
      };
    }
    toString() {
      let t = "";
      return this.forEach(n => {
        t += `[${this.getTokenText(n)}]{${this.getClassName(n)}}`;
      }), t;
    }
  };
_LineTokens.defaultTokenMetadata = (32768 | 2 << 24) >>> 0;
var LineTokens = _LineTokens,
  SliceLineTokens = class ge {
    constructor(t, n, i, s) {
      this._source = t, this._startOffset = n, this._endOffset = i, this._deltaOffset = s, this._firstTokenIndex = t.findTokenIndexAtOffset(n), this.languageIdCodec = t.languageIdCodec, this._tokensCount = 0;
      for (let r = this._firstTokenIndex, o = t.getCount(); r < o && !(t.getStartOffset(r) >= i); r++) this._tokensCount++;
    }
    getMetadata(t) {
      return this._source.getMetadata(this._firstTokenIndex + t);
    }
    getLanguageId(t) {
      return this._source.getLanguageId(this._firstTokenIndex + t);
    }
    getLineContent() {
      return this._source.getLineContent().substring(this._startOffset, this._endOffset);
    }
    equals(t) {
      return t instanceof ge ? this._startOffset === t._startOffset && this._endOffset === t._endOffset && this._deltaOffset === t._deltaOffset && this._source.slicedEquals(t._source, this._firstTokenIndex, this._tokensCount) : !1;
    }
    getCount() {
      return this._tokensCount;
    }
    getStandardTokenType(t) {
      return this._source.getStandardTokenType(this._firstTokenIndex + t);
    }
    getForeground(t) {
      return this._source.getForeground(this._firstTokenIndex + t);
    }
    getEndOffset(t) {
      const n = this._source.getEndOffset(this._firstTokenIndex + t);
      return Math.min(this._endOffset, n) - this._startOffset + this._deltaOffset;
    }
    getClassName(t) {
      return this._source.getClassName(this._firstTokenIndex + t);
    }
    getInlineStyle(t, n) {
      return this._source.getInlineStyle(this._firstTokenIndex + t, n);
    }
    getPresentation(t) {
      return this._source.getPresentation(this._firstTokenIndex + t);
    }
    findTokenIndexAtOffset(t) {
      return this._source.findTokenIndexAtOffset(t + this._startOffset - this._deltaOffset) - this._firstTokenIndex;
    }
    getTokenText(t) {
      const n = this._firstTokenIndex + t,
        i = this._source.getStartOffset(n),
        s = this._source.getEndOffset(n);
      let r = this._source.getTokenText(n);
      return i < this._startOffset && (r = r.substring(this._startOffset - i)), s > this._endOffset && (r = r.substring(0, r.length - (s - this._endOffset))), r;
    }
    forEach(t) {
      for (let n = 0; n < this.getCount(); n++) t(n);
    }
  },
  EMPTY_LINE_TOKENS = new Uint32Array(0).buffer,
  ContiguousTokensEditing = class le {
    static deleteBeginning(t, n) {
      return t === null || t === EMPTY_LINE_TOKENS ? t : le.delete(t, 0, n);
    }
    static deleteEnding(t, n) {
      if (t === null || t === EMPTY_LINE_TOKENS) return t;
      const i = toUint32Array(t),
        s = i[i.length - 2];
      return le.delete(t, n, s);
    }
    static delete(t, n, i) {
      if (t === null || t === EMPTY_LINE_TOKENS || n === i) return t;
      const s = toUint32Array(t),
        r = s.length >>> 1;
      if (n === 0 && s[s.length - 2] === i) return EMPTY_LINE_TOKENS;
      const o = LineTokens.findIndexInTokensArray(s, n),
        a = o > 0 ? s[o - 1 << 1] : 0,
        l = s[o << 1];
      if (i < l) {
        const w = i - n;
        for (let T = o; T < r; T++) s[T << 1] -= w;
        return t;
      }
      let u, d;
      a !== n ? (s[o << 1] = n, u = o + 1 << 1, d = n) : (u = o << 1, d = a);
      const c = i - n;
      for (let w = o + 1; w < r; w++) {
        const T = s[w << 1] - c;
        T > d && (s[u++] = T, s[u++] = s[(w << 1) + 1], d = T);
      }
      if (u === s.length) return t;
      const g = new Uint32Array(u);
      return g.set(s.subarray(0, u), 0), g.buffer;
    }
    static append(t, n) {
      if (n === EMPTY_LINE_TOKENS) return t;
      if (t === EMPTY_LINE_TOKENS) return n;
      if (t === null) return t;
      if (n === null) return null;
      const i = toUint32Array(t),
        s = toUint32Array(n),
        r = s.length >>> 1,
        o = new Uint32Array(i.length + s.length);
      o.set(i, 0);
      let a = i.length;
      const l = i[i.length - 2];
      for (let u = 0; u < r; u++) o[a++] = s[u << 1] + l, o[a++] = s[(u << 1) + 1];
      return o.buffer;
    }
    static insert(t, n, i) {
      if (t === null || t === EMPTY_LINE_TOKENS) return t;
      const s = toUint32Array(t),
        r = s.length >>> 1;
      let o = LineTokens.findIndexInTokensArray(s, n);
      o > 0 && s[o - 1 << 1] === n && o--;
      for (let a = o; a < r; a++) s[a << 1] += i;
      return t;
    }
  };
function toUint32Array(e) {
  return e instanceof Uint32Array ? e : new Uint32Array(e);
}