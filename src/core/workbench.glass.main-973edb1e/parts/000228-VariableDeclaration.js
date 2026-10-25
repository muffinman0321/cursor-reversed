var axr,
  yA,
  lxr,
  cxr,
  qQd,
  SKo,
  kKo,
  zQd,
  gai,
  vD = L({
    "languageConfigurationRegistry.js"() {
      "use strict";

      E(), qt(), Ve(), Da(), T7t(), Hyt(), pc1(), wc1(), Cc1(), Tc1(), ixr(), kt(), ur(), Vp(), Un(), b4(), Ic1(), axr = class {
        constructor(t) {
          this.languageId = t;
        }
        affects(t) {
          return this.languageId ? this.languageId === t : !0;
        }
      }, yA = Qn("languageConfigurationService"), lxr = class extends at {
        constructor(t, e) {
          super(), this.configurationService = t, this.languageService = e, this._registry = this._register(new zQd()), this.onDidChangeEmitter = this._register(new Ze()), this.onDidChange = this.onDidChangeEmitter.event, this.configurations = new Map();
          const n = new Set(Object.values(cxr));
          this._register(this.configurationService.onDidChangeConfiguration(i => {
            const r = i.change.keys.some(o => n.has(o)),
              s = i.change.overrides.filter(([o, a]) => a.some(l => n.has(l))).map(([o]) => o);
            if (r) this.configurations.clear(), this.onDidChangeEmitter.fire(new axr(void 0));else for (const o of s) this.languageService.isRegisteredLanguageId(o) && (this.configurations.delete(o), this.onDidChangeEmitter.fire(new axr(o)));
          })), this._register(this._registry.onDidChange(i => {
            this.configurations.delete(i.languageId), this.onDidChangeEmitter.fire(new axr(i.languageId));
          }));
        }
        register(t, e, n) {
          return this._registry.register(t, e, n);
        }
        getLanguageConfiguration(t) {
          let e = this.configurations.get(t);
          return e || (e = xc1(t, this._registry, this.configurationService, this.languageService), this.configurations.set(t, e)), e;
        }
      }, lxr = Ae([F(0, fi), F(1, Dh)], lxr), cxr = {
        brackets: "editor.language.brackets",
        colorizedBracketPairs: "editor.language.colorizedBracketPairs"
      }, qQd = class {
        constructor(t) {
          this.languageId = t, this._resolved = null, this._entries = [], this._order = 0, this._resolved = null;
        }
        register(t, e) {
          const n = new SKo(t, e, ++this._order);
          return this._entries.push(n), this._resolved = null, nF(On(() => {
            for (let i = 0; i < this._entries.length; i++) if (this._entries[i] === n) {
              this._entries.splice(i, 1), this._resolved = null;
              break;
            }
          }));
        }
        getResolvedConfiguration() {
          if (!this._resolved) {
            const t = this._resolve();
            t && (this._resolved = new gai(this.languageId, t));
          }
          return this._resolved;
        }
        _resolve() {
          return this._entries.length === 0 ? null : (this._entries.sort(SKo.cmp), GQd(this._entries.map(t => t.configuration)));
        }
      }, SKo = class {
        constructor(t, e, n) {
          this.configuration = t, this.priority = e, this.order = n;
        }
        static cmp(t, e) {
          return t.priority === e.priority ? t.order - e.order : t.priority - e.priority;
        }
      }, kKo = class {
        constructor(t) {
          this.languageId = t;
        }
      }, zQd = class extends at {
        constructor() {
          super(), this._entries = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._register(this.register(oR, {
            brackets: [["(", ")"], ["[", "]"], ["{", "}"]],
            surroundingPairs: [{
              open: "{",
              close: "}"
            }, {
              open: "[",
              close: "]"
            }, {
              open: "(",
              close: ")"
            }, {
              open: "<",
              close: ">"
            }, {
              open: '"',
              close: '"'
            }, {
              open: "'",
              close: "'"
            }, {
              open: "`",
              close: "`"
            }],
            colorizedBracketPairs: [],
            folding: {
              offSide: !0
            }
          }, 0));
        }
        register(t, e, n = 0) {
          let i = this._entries.get(t);
          i || (i = new qQd(t), this._entries.set(t, i));
          const r = i.register(e, n);
          return this._onDidChange.fire(new kKo(t)), nF(On(() => {
            r.dispose(), this._onDidChange.fire(new kKo(t));
          }));
        }
        getLanguageConfiguration(t) {
          return this._entries.get(t)?.getResolvedConfiguration() || null;
        }
      }, gai = class zly {
        constructor(e, n) {
          this.languageId = e, this.underlyingConfig = n, this._brackets = null, this._electricCharacter = null, this._onEnterSupport = this.underlyingConfig.brackets || this.underlyingConfig.indentationRules || this.underlyingConfig.onEnterRules ? new PQd(this.underlyingConfig) : null, this.comments = zly._handleComments(this.underlyingConfig), this.characterPair = new kQd(this.underlyingConfig), this.wordDefinition = this.underlyingConfig.wordPattern || exr, this.indentationRules = this.underlyingConfig.indentationRules, this.underlyingConfig.indentationRules ? this.indentRulesSupport = new RQd(this.underlyingConfig.indentationRules) : this.indentRulesSupport = null, this.foldingRules = this.underlyingConfig.folding || {}, this.bracketsNew = new UQd(e, this.underlyingConfig);
        }
        getWordDefinition() {
          return JIr(this.wordDefinition);
        }
        get brackets() {
          return !this._brackets && this.underlyingConfig.brackets && (this._brackets = new xQd(this.languageId, this.underlyingConfig.brackets)), this._brackets;
        }
        get electricCharacter() {
          return this._electricCharacter || (this._electricCharacter = new AQd(this.brackets)), this._electricCharacter;
        }
        onEnter(e, n, i, r) {
          return this._onEnterSupport ? this._onEnterSupport.onEnter(e, n, i, r) : null;
        }
        getAutoClosingPairs() {
          return new SQd(this.characterPair.getAutoClosingPairs());
        }
        getAutoCloseBeforeSet(e) {
          return this.characterPair.getAutoCloseBeforeSet(e);
        }
        getSurroundingPairs() {
          return this.characterPair.getSurroundingPairs();
        }
        static _handleComments(e) {
          const n = e.comments;
          if (!n) return null;
          const i = {};
          if (n.lineComment && (typeof n.lineComment == "string" ? i.lineCommentToken = n.lineComment : (i.lineCommentToken = n.lineComment.comment, i.lineCommentNoIndent = n.lineComment.noIndent)), n.blockComment) {
            const [r, s] = n.blockComment;
            i.blockCommentStartToken = r, i.blockCommentEndToken = s;
          }
          return i;
        }
      }, Cn(yA, lxr, 1);
    }
  }),
  Vvn,
  P8,
  Wyt = L({
    "encodedTokenAttributes.js"() {
      "use strict";

      E(), Vvn = (t => (t[t.Other = 0] = "Other", t[t.Comment = 1] = "Comment", t[t.String = 2] = "String", t[t.RegEx = 3] = "RegEx", t))(Vvn || {}), P8 = class {
        static getLanguageId(t) {
          return (t & 255) >>> 0;
        }
        static getTokenType(t) {
          return (t & 768) >>> 8;
        }
        static containsBalancedBrackets(t) {
          return (t & 1024) !== 0;
        }
        static getFontStyle(t) {
          return (t & 30720) >>> 11;
        }
        static getForeground(t) {
          return (t & 16744448) >>> 15;
        }
        static getBackground(t) {
          return (t & 4278190080) >>> 24;
        }
        static getClassNameFromMetadata(t) {
          let n = "mtk" + this.getForeground(t);
          const i = this.getFontStyle(t);
          return i & 1 && (n += " mtki"), i & 2 && (n += " mtkb"), i & 4 && (n += " mtku"), i & 8 && (n += " mtks"), n;
        }
        static getInlineStyleFromMetadata(t, e) {
          const n = this.getForeground(t),
            i = this.getFontStyle(t);
          let r = `color: ${e[n]};`;
          i & 1 && (r += "font-style: italic;"), i & 2 && (r += "font-weight: bold;");
          let s = "";
          return i & 4 && (s += " underline"), i & 8 && (s += " line-through"), s && (r += `text-decoration:${s};`), r;
        }
        static getPresentationFromMetadata(t) {
          const e = this.getForeground(t),
            n = this.getFontStyle(t);
          return {
            foreground: e,
            italic: !!(n & 1),
            bold: !!(n & 2),
            underline: !!(n & 4),
            strikethrough: !!(n & 8)
          };
        }
      };
    }
  }),
  km,
  VQd,
  $3 = L({
    "offsetRange.js"() {
      "use strict";

      E(), bi(), km = class CNe {
        constructor(e, n) {
          if (this.start = e, this.endExclusive = n, e > n) throw new Ph(`Invalid range: ${this.toString()}`);
        }
        static fromTo(e, n) {
          return new CNe(e, n);
        }
        static addRange(e, n) {
          let i = 0;
          for (; i < n.length && n[i].endExclusive < e.start;) i++;
          let r = i;
          for (; r < n.length && n[r].start <= e.endExclusive;) r++;
          if (i === r) n.splice(i, 0, e);else {
            const s = Math.min(e.start, n[i].start),
              o = Math.max(e.endExclusive, n[r - 1].endExclusive);
            n.splice(i, r - i, new CNe(s, o));
          }
        }
        static tryCreate(e, n) {
          if (!(e > n)) return new CNe(e, n);
        }
        static ofLength(e) {
          return new CNe(0, e);
        }
        static ofStartAndLength(e, n) {
          return new CNe(e, e + n);
        }
        static emptyAt(e) {
          return new CNe(e, e);
        }
        get isEmpty() {
          return this.start === this.endExclusive;
        }
        delta(e) {
          return new CNe(this.start + e, this.endExclusive + e);
        }
        deltaStart(e) {
          return new CNe(this.start + e, this.endExclusive);
        }
        deltaEnd(e) {
          return new CNe(this.start, this.endExclusive + e);
        }
        get length() {
          return this.endExclusive - this.start;
        }
        toString() {
          return `[${this.start}, ${this.endExclusive})`;
        }
        equals(e) {
          return this.start === e.start && this.endExclusive === e.endExclusive;
        }
        containsRange(e) {
          return this.start <= e.start && e.endExclusive <= this.endExclusive;
        }
        contains(e) {
          return this.start <= e && e < this.endExclusive;
        }
        join(e) {
          return new CNe(Math.min(this.start, e.start), Math.max(this.endExclusive, e.endExclusive));
        }
        intersect(e) {
          const n = Math.max(this.start, e.start),
            i = Math.min(this.endExclusive, e.endExclusive);
          if (n <= i) return new CNe(n, i);
        }
        intersectionLength(e) {
          const n = Math.max(this.start, e.start),
            i = Math.min(this.endExclusive, e.endExclusive);
          return Math.max(0, i - n);
        }
        intersects(e) {
          const n = Math.max(this.start, e.start),
            i = Math.min(this.endExclusive, e.endExclusive);
          return n < i;
        }
        intersectsOrTouches(e) {
          const n = Math.max(this.start, e.start),
            i = Math.min(this.endExclusive, e.endExclusive);
          return n <= i;
        }
        isBefore(e) {
          return this.endExclusive <= e.start;
        }
        isAfter(e) {
          return this.start >= e.endExclusive;
        }
        slice(e) {
          return e.slice(this.start, this.endExclusive);
        }
        substring(e) {
          return e.substring(this.start, this.endExclusive);
        }
        clip(e) {
          if (this.isEmpty) throw new Ph(`Invalid clipping range: ${this.toString()}`);
          return Math.max(this.start, Math.min(this.endExclusive - 1, e));
        }
        clipCyclic(e) {
          if (this.isEmpty) throw new Ph(`Invalid clipping range: ${this.toString()}`);
          return e < this.start ? this.endExclusive - (this.start - e) % this.length : e >= this.endExclusive ? this.start + (e - this.start) % this.length : e;
        }
        map(e) {
          const n = [];
          for (let i = this.start; i < this.endExclusive; i++) n.push(e(i));
          return n;
        }
        forEach(e) {
          for (let n = this.start; n < this.endExclusive; n++) e(n);
        }
      }, VQd = class Vly {
        constructor() {
          this._sortedRanges = [];
        }
        addRange(e) {
          let n = 0;
          for (; n < this._sortedRanges.length && this._sortedRanges[n].endExclusive < e.start;) n++;
          let i = n;
          for (; i < this._sortedRanges.length && this._sortedRanges[i].start <= e.endExclusive;) i++;
          if (n === i) this._sortedRanges.splice(n, 0, e);else {
            const r = Math.min(e.start, this._sortedRanges[n].start),
              s = Math.max(e.endExclusive, this._sortedRanges[i - 1].endExclusive);
            this._sortedRanges.splice(n, i - n, new km(r, s));
          }
        }
        toString() {
          return this._sortedRanges.map(e => e.toString()).join(", ");
        }
        intersectsStrict(e) {
          let n = 0;
          for (; n < this._sortedRanges.length && this._sortedRanges[n].endExclusive <= e.start;) n++;
          return n < this._sortedRanges.length && this._sortedRanges[n].start < e.endExclusive;
        }
        intersectWithRange(e) {
          const n = new Vly();
          for (const i of this._sortedRanges) {
            const r = i.intersect(e);
            r && n.addRange(r);
          }
          return n;
        }
        intersectWithRangeLength(e) {
          return this.intersectWithRange(e).length;
        }
        get length() {
          return this._sortedRanges.reduce((e, n) => e + n.length, 0);
        }
      };
    }
  }),
  vai,
  uxr,
  KQd,
  dxr = L({
    "tokenArray.js"() {
      "use strict";

      E(), $3(), AY(), vai = class qro {
        constructor(e) {
          this._tokenInfo = e;
        }
        static fromLineTokens(e) {
          const n = [];
          for (let i = 0; i < e.getCount(); i++) n.push(new uxr(e.getEndOffset(i) - e.getStartOffset(i), e.getMetadata(i)));
          return qro.create(n);
        }
        static create(e) {
          return new qro(e);
        }
        toLineTokens(e, n) {
          return _D.createFromTextAndMetadata(this.map((i, r) => ({
            text: i.substring(e),
            metadata: r.metadata
          })), n);
        }
        forEach(e) {
          let n = 0;
          for (const i of this._tokenInfo) {
            const r = new km(n, n + i.length);
            e(r, i), n += i.length;
          }
        }
        map(e) {
          const n = [];
          let i = 0;
          for (const r of this._tokenInfo) {
            const s = new km(i, i + r.length);
            n.push(e(s, r)), i += r.length;
          }
          return n;
        }
        slice(e) {
          const n = [];
          let i = 0;
          for (const r of this._tokenInfo) {
            const s = i,
              o = s + r.length;
            if (o > e.start) {
              if (s >= e.endExclusive) break;
              const a = Math.max(0, e.start - s),
                l = Math.max(0, o - e.endExclusive);
              n.push(new uxr(r.length - a - l, r.metadata));
            }
            i += r.length;
          }
          return qro.create(n);
        }
      }, uxr = class {
        constructor(t, e) {
          this.length = t, this.metadata = e;
        }
      }, KQd = class {
        constructor() {
          this._tokens = [];
        }
        add(t, e) {
          this._tokens.push(new uxr(t, e));
        }
        build() {
          return vai.create(this._tokens);
        }
      };
    }
  });
function Rc1(t, e) {
  const n = e.lineNumber;
  if (!t.tokenization.isCheapToTokenize(n)) return;
  t.tokenization.forceTokenization(n);
  const i = t.tokenization.getLineTokens(n),
    r = i.findTokenIndexAtOffset(e.column - 1);
  return i.getStandardTokenType(r);
}
var wKo,
  _D,
  YQd,
  AY = L({
    "lineTokens.js"() {
      "use strict";

      E(), Wyt(), $3(), dxr(), bi(), wKo = class Zan {
        constructor(e, n, i) {
          this._lineTokensBrand = void 0, (e.length > 1 ? e[e.length - 2] : 0) !== n.length && Sr(new Error("Token length and text length do not match!")), this._tokens = e, this._tokensCount = this._tokens.length >>> 1, this._text = n, this.languageIdCodec = i;
        }
        static createEmpty(e, n) {
          const i = Zan.defaultTokenMetadata,
            r = new Uint32Array(2);
          return r[0] = e.length, r[1] = i, new Zan(r, e, n);
        }
        static createFromTextAndMetadata(e, n) {
          let i = 0,
            r = "";
          const s = new Array();
          for (const {
            text: o,
            metadata: a
          } of e) s.push(i + o.length, a), i += o.length, r += o;
          return new Zan(new Uint32Array(s), r, n);
        }
        static convertToEndOffset(e, n) {
          const r = (e.length >>> 1) - 1;
          for (let s = 0; s < r; s++) e[s << 1] = e[s + 1 << 1];
          e[r << 1] = n;
        }
        static findIndexInTokensArray(e, n) {
          if (e.length <= 2) return 0;
          let i = 0,
            r = (e.length >>> 1) - 1;
          for (; i < r;) {
            const s = i + Math.floor((r - i) / 2),
              o = e[s << 1];
            if (o === n) return s + 1;
            o < n ? i = s + 1 : o > n && (r = s);
          }
          return i;
        }
        equals(e) {
          return e instanceof Zan ? this.slicedEquals(e, 0, this._tokensCount) : !1;
        }
        slicedEquals(e, n, i) {
          if (this._text !== e._text || this._tokensCount !== e._tokensCount) return !1;
          const r = n << 1,
            s = r + (i << 1);
          for (let o = r; o < s; o++) if (this._tokens[o] !== e._tokens[o]) return !1;
          return !0;
        }
        getLineContent() {
          return this._text;
        }
        getCount() {
          return this._tokensCount;
        }
        getStartOffset(e) {
          return e > 0 ? this._tokens[e - 1 << 1] : 0;
        }
        getMetadata(e) {
          return this._tokens[(e << 1) + 1];
        }
        getLanguageId(e) {
          const n = this._tokens[(e << 1) + 1],
            i = P8.getLanguageId(n);
          return this.languageIdCodec.decodeLanguageId(i);
        }
        getStandardTokenType(e) {
          const n = this._tokens[(e << 1) + 1];
          return P8.getTokenType(n);
        }
        getForeground(e) {
          const n = this._tokens[(e << 1) + 1];
          return P8.getForeground(n);
        }
        getClassName(e) {
          const n = this._tokens[(e << 1) + 1];
          return P8.getClassNameFromMetadata(n);
        }
        getInlineStyle(e, n) {
          const i = this._tokens[(e << 1) + 1];
          return P8.getInlineStyleFromMetadata(i, n);
        }
        getPresentation(e) {
          const n = this._tokens[(e << 1) + 1];
          return P8.getPresentationFromMetadata(n);
        }
        getEndOffset(e) {
          return this._tokens[e << 1];
        }
        findTokenIndexAtOffset(e) {
          return Zan.findIndexInTokensArray(this._tokens, e);
        }
        inflate() {
          return this;
        }
        sliceAndInflate(e, n, i) {
          return new YQd(this, e, n, i);
        }
        sliceZeroCopy(e) {
          return this.sliceAndInflate(e.start, e.endExclusive, 0);
        }
        withInserted(e) {
          if (e.length === 0) return this;
          let n = 0,
            i = 0,
            r = "";
          const s = new Array();
          let o = 0;
          for (;;) {
            const a = n < this._tokensCount ? this._tokens[n << 1] : -1,
              l = i < e.length ? e[i] : null;
            if (a !== -1 && (l === null || a <= l.offset)) {
              r += this._text.substring(o, a);
              const c = this._tokens[(n << 1) + 1];
              s.push(r.length, c), n++, o = a;
            } else if (l) {
              if (l.offset > o) {
                r += this._text.substring(o, l.offset);
                const c = this._tokens[(n << 1) + 1];
                s.push(r.length, c), o = l.offset;
              }
              r += l.text, s.push(r.length, l.tokenMetadata), i++;
            } else break;
          }
          return new Zan(new Uint32Array(s), r, this.languageIdCodec);
        }
        getTokensInRange(e) {
          const n = new KQd(),
            i = this.findTokenIndexAtOffset(e.start),
            r = this.findTokenIndexAtOffset(e.endExclusive);
          for (let s = i; s <= r; s++) {
            const a = new km(this.getStartOffset(s), this.getEndOffset(s)).intersectionLength(e);
            a > 0 && n.add(a, this.getMetadata(s));
          }
          return n.build();
        }
        getTokenText(e) {
          const n = this.getStartOffset(e),
            i = this.getEndOffset(e);
          return this._text.substring(n, i);
        }
        forEach(e) {
          const n = this.getCount();
          for (let i = 0; i < n; i++) e(i);
        }
        extractObject() {
          return {
            tokens: this._tokens,
            text: this._text
          };
        }
        toString() {
          let e = "";
          return this.forEach(n => {
            e += `[${this.getTokenText(n)}]{${this.getClassName(n)}}`;
          }), e;
        }
      }, wKo.defaultTokenMetadata = (32768 | 2 << 24) >>> 0, _D = wKo, YQd = class Kly {
        constructor(e, n, i, r) {
          this._source = e, this._startOffset = n, this._endOffset = i, this._deltaOffset = r, this._firstTokenIndex = e.findTokenIndexAtOffset(n), this.languageIdCodec = e.languageIdCodec, this._tokensCount = 0;
          for (let s = this._firstTokenIndex, o = e.getCount(); s < o && !(e.getStartOffset(s) >= i); s++) this._tokensCount++;
        }
        getMetadata(e) {
          return this._source.getMetadata(this._firstTokenIndex + e);
        }
        getLanguageId(e) {
          return this._source.getLanguageId(this._firstTokenIndex + e);
        }
        getLineContent() {
          return this._source.getLineContent().substring(this._startOffset, this._endOffset);
        }
        equals(e) {
          return e instanceof Kly ? this._startOffset === e._startOffset && this._endOffset === e._endOffset && this._deltaOffset === e._deltaOffset && this._source.slicedEquals(e._source, this._firstTokenIndex, this._tokensCount) : !1;
        }
        getCount() {
          return this._tokensCount;
        }
        getStandardTokenType(e) {
          return this._source.getStandardTokenType(this._firstTokenIndex + e);
        }
        getForeground(e) {
          return this._source.getForeground(this._firstTokenIndex + e);
        }
        getEndOffset(e) {
          const n = this._source.getEndOffset(this._firstTokenIndex + e);
          return Math.min(this._endOffset, n) - this._startOffset + this._deltaOffset;
        }
        getClassName(e) {
          return this._source.getClassName(this._firstTokenIndex + e);
        }
        getInlineStyle(e, n) {
          return this._source.getInlineStyle(this._firstTokenIndex + e, n);
        }
        getPresentation(e) {
          return this._source.getPresentation(this._firstTokenIndex + e);
        }
        findTokenIndexAtOffset(e) {
          return this._source.findTokenIndexAtOffset(e + this._startOffset - this._deltaOffset) - this._firstTokenIndex;
        }
        getTokenText(e) {
          const n = this._firstTokenIndex + e,
            i = this._source.getStartOffset(n),
            r = this._source.getEndOffset(n);
          let s = this._source.getTokenText(n);
          return i < this._startOffset && (s = s.substring(this._startOffset - i)), r > this._endOffset && (s = s.substring(0, s.length - (r - this._endOffset))), s;
        }
        forEach(e) {
          for (let n = 0; n < this.getCount(); n++) e(n);
        }
      };
    }
  });
function CKo(t, e) {
  t.tokenization.forceTokenization(e.lineNumber);
  const n = t.tokenization.getLineTokens(e.lineNumber),
    i = y7t(n, e.column - 1),
    r = i.firstCharOffset === 0,
    s = n.getLanguageId(0) === i.languageId;
  return !r && !s;
}
var hxr,
  pxr,
  TKo,
  EKo = L({
    "indentationLineProcessor.js"() {
      "use strict";

      E(), Da(), iai(), AY(), hxr = class {
        constructor(t, e, n) {
          this._indentRulesSupport = e, this._indentationLineProcessor = new TKo(t, n);
        }
        shouldIncrease(t, e) {
          const n = this._indentationLineProcessor.getProcessedLine(t, e);
          return this._indentRulesSupport.shouldIncrease(n);
        }
        shouldDecrease(t, e) {
          const n = this._indentationLineProcessor.getProcessedLine(t, e);
          return this._indentRulesSupport.shouldDecrease(n);
        }
        shouldIgnore(t, e) {
          const n = this._indentationLineProcessor.getProcessedLine(t, e);
          return this._indentRulesSupport.shouldIgnore(n);
        }
        shouldIndentNextLine(t, e) {
          const n = this._indentationLineProcessor.getProcessedLine(t, e);
          return this._indentRulesSupport.shouldIndentNextLine(n);
        }
      }, pxr = class {
        constructor(t, e) {
          this.model = t, this.indentationLineProcessor = new TKo(t, e);
        }
        getProcessedTokenContextAroundRange(t) {
          const e = this._getProcessedTokensBeforeRange(t),
            n = this._getProcessedTokensAfterRange(t),
            i = this._getProcessedPreviousLineTokens(t);
          return {
            beforeRangeProcessedTokens: e,
            afterRangeProcessedTokens: n,
            previousLineProcessedTokens: i
          };
        }
        _getProcessedTokensBeforeRange(t) {
          this.model.tokenization.forceTokenization(t.startLineNumber);
          const e = this.model.tokenization.getLineTokens(t.startLineNumber),
            n = y7t(e, t.startColumn - 1);
          let i;
          if (CKo(this.model, t.getStartPosition())) {
            const s = t.startColumn - 1 - n.firstCharOffset,
              o = n.firstCharOffset,
              a = o + s;
            i = e.sliceAndInflate(o, a, 0);
          } else {
            const s = t.startColumn - 1;
            i = e.sliceAndInflate(0, s, 0);
          }
          return this.indentationLineProcessor.getProcessedTokens(i);
        }
        _getProcessedTokensAfterRange(t) {
          const e = t.isEmpty() ? t.getStartPosition() : t.getEndPosition();
          this.model.tokenization.forceTokenization(e.lineNumber);
          const n = this.model.tokenization.getLineTokens(e.lineNumber),
            i = y7t(n, e.column - 1),
            r = e.column - 1 - i.firstCharOffset,
            s = i.firstCharOffset + r,
            o = i.firstCharOffset + i.getLineLength(),
            a = n.sliceAndInflate(s, o, 0);
          return this.indentationLineProcessor.getProcessedTokens(a);
        }
        _getProcessedPreviousLineTokens(t) {
          const e = h => {
            this.model.tokenization.forceTokenization(h);
            const p = this.model.tokenization.getLineTokens(h),
              f = this.model.getLineMaxColumn(h) - 1;
            return y7t(p, f);
          };
          this.model.tokenization.forceTokenization(t.startLineNumber);
          const n = this.model.tokenization.getLineTokens(t.startLineNumber),
            i = y7t(n, t.startColumn - 1),
            r = _D.createEmpty("", i.languageIdCodec),
            s = t.startLineNumber - 1;
          if (s === 0 || !(i.firstCharOffset === 0)) return r;
          const l = e(s);
          if (!(i.languageId === l.languageId)) return r;
          const u = l.toIViewLineTokens();
          return this.indentationLineProcessor.getProcessedTokens(u);
        }
      }, TKo = class {
        constructor(t, e) {
          this.model = t, this.languageConfigurationService = e;
        }
        getProcessedLine(t, e) {
          const n = (s, o) => {
            const a = LI(s);
            return o + s.substring(a.length);
          };
          this.model.tokenization.forceTokenization?.(t);
          const i = this.model.tokenization.getLineTokens(t);
          let r = this.getProcessedTokens(i).getLineContent();
          return e !== void 0 && (r = n(r, e)), r;
        }
        getProcessedTokens(t) {
          const e = a => a === 2 || a === 3 || a === 1,
            n = t.getLanguageId(0),
            r = this.languageConfigurationService.getLanguageConfiguration(n).bracketsNew.getBracketRegExp({
              global: !0
            }),
            s = [];
          return t.forEach(a => {
            const l = t.getStandardTokenType(a);
            let c = t.getTokenText(a);
            e(l) && (c = c.replace(r, ""));
            const u = t.getMetadata(a);
            s.push({
              text: c,
              metadata: u
            });
          }), _D.createFromTextAndMetadata(s, t.languageIdCodec);
        }
      };
    }
  });
function Kvn(t, e, n, i) {
  e.tokenization.forceTokenization(n.startLineNumber);
  const r = e.getLanguageIdAtPosition(n.startLineNumber, n.startColumn),
    s = i.getLanguageConfiguration(r);
  if (!s) return null;
  const a = new pxr(e, i).getProcessedTokenContextAroundRange(n),
    l = a.previousLineProcessedTokens.getLineContent(),
    c = a.beforeRangeProcessedTokens.getLineContent(),
    u = a.afterRangeProcessedTokens.getLineContent(),
    d = s.onEnter(t, l, c, u);
  if (!d) return null;
  const h = d.indentAction;
  let p = d.appendText;
  const f = d.removeText || 0;
  p ? h === j3.Indent && (p = "	" + p) : h === j3.Indent || h === j3.IndentOutdent ? p = "	" : p = "";
  let g = WQd(e, n.startLineNumber, n.startColumn);
  return f && (g = g.substring(0, g.length - f)), {
    indentAction: h,
    appendText: p,
    removeText: f,
    indentation: g
  };
}
var IKo = L({
  "enterAction.js"() {
    "use strict";

    E(), Hyt(), vD(), EKo();
  }
});
function E7t(t, e) {
  if (e <= 0) return "";
  mxr[t] || (mxr[t] = ["", t]);
  const n = mxr[t];
  for (let i = n.length; i <= e; i++) n[i] = n[i - 1] + t;
  return n[e];
}