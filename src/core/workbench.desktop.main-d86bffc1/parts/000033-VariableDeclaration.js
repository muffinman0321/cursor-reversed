var xki,
  bC,
  Aki,
  Rki,
  ZHc,
  _ss,
  bss,
  QHc,
  gbn,
  VT = W({
    "languageConfigurationRegistry.js"() {
      "use strict";

      I(), Ct(), we(), Ls(), gMe(), fYe(), j7g(), e$g(), t$g(), n$g(), wki(), nt(), Sn(), El(), Mn(), jT(), p$g(), xki = class {
        constructor(e) {
          this.languageId = e;
        }
        affects(e) {
          return this.languageId ? this.languageId === e : !0;
        }
      }, bC = vn("languageConfigurationService"), Aki = class extends Ee {
        constructor(e, t) {
          super(), this.configurationService = e, this.languageService = t, this._registry = this._register(new QHc()), this.onDidChangeEmitter = this._register(new be()), this.onDidChange = this.onDidChangeEmitter.event, this.configurations = new Map();
          const n = new Set(Object.values(Rki));
          this._register(this.configurationService.onDidChangeConfiguration(i => {
            const r = i.change.keys.some(o => n.has(o)),
              s = i.change.overrides.filter(([o, a]) => a.some(c => n.has(c))).map(([o]) => o);
            if (r) this.configurations.clear(), this.onDidChangeEmitter.fire(new xki(void 0));else for (const o of s) this.languageService.isRegisteredLanguageId(o) && (this.configurations.delete(o), this.onDidChangeEmitter.fire(new xki(o)));
          })), this._register(this._registry.onDidChange(i => {
            this.configurations.delete(i.languageId), this.onDidChangeEmitter.fire(new xki(i.languageId));
          }));
        }
        register(e, t, n) {
          return this._registry.register(e, t, n);
        }
        getLanguageConfiguration(e) {
          let t = this.configurations.get(e);
          return t || (t = m$g(e, this._registry, this.configurationService, this.languageService), this.configurations.set(e, t)), t;
        }
      }, Aki = re([C(0, qt), C(1, gc)], Aki), Rki = {
        brackets: "editor.language.brackets",
        colorizedBracketPairs: "editor.language.colorizedBracketPairs"
      }, ZHc = class {
        constructor(e) {
          this.languageId = e, this._resolved = null, this._entries = [], this._order = 0, this._resolved = null;
        }
        register(e, t) {
          const n = new _ss(e, t, ++this._order);
          return this._entries.push(n), this._resolved = null, $O(en(() => {
            for (let i = 0; i < this._entries.length; i++) if (this._entries[i] === n) {
              this._entries.splice(i, 1), this._resolved = null;
              break;
            }
          }));
        }
        getResolvedConfiguration() {
          if (!this._resolved) {
            const e = this._resolve();
            e && (this._resolved = new gbn(this.languageId, e));
          }
          return this._resolved;
        }
        _resolve() {
          return this._entries.length === 0 ? null : (this._entries.sort(_ss.cmp), XHc(this._entries.map(e => e.configuration)));
        }
      }, _ss = class {
        constructor(e, t, n) {
          this.configuration = e, this.priority = t, this.order = n;
        }
        static cmp(e, t) {
          return e.priority === t.priority ? e.order - t.order : e.priority - t.priority;
        }
      }, bss = class {
        constructor(e) {
          this.languageId = e;
        }
      }, QHc = class extends Ee {
        constructor() {
          super(), this._entries = new Map(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(this.register(ky, {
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
        register(e, t, n = 0) {
          let i = this._entries.get(e);
          i || (i = new ZHc(e), this._entries.set(e, i));
          const r = i.register(t, n);
          return this._onDidChange.fire(new bss(e)), $O(en(() => {
            r.dispose(), this._onDidChange.fire(new bss(e));
          }));
        }
        getLanguageConfiguration(e) {
          return this._entries.get(e)?.getResolvedConfiguration() || null;
        }
      }, gbn = class xKm {
        constructor(t, n) {
          this.languageId = t, this.underlyingConfig = n, this._brackets = null, this._electricCharacter = null, this._onEnterSupport = this.underlyingConfig.brackets || this.underlyingConfig.indentationRules || this.underlyingConfig.onEnterRules ? new CHc(this.underlyingConfig) : null, this.comments = xKm._handleComments(this.underlyingConfig), this.characterPair = new gHc(this.underlyingConfig), this.wordDefinition = this.underlyingConfig.wordPattern || N3t, this.indentationRules = this.underlyingConfig.indentationRules, this.underlyingConfig.indentationRules ? this.indentRulesSupport = new wHc(this.underlyingConfig.indentationRules) : this.indentRulesSupport = null, this.foldingRules = this.underlyingConfig.folding || {}, this.bracketsNew = new VHc(t, this.underlyingConfig);
        }
        getWordDefinition() {
          return lbn(this.wordDefinition);
        }
        get brackets() {
          return !this._brackets && this.underlyingConfig.brackets && (this._brackets = new SHc(this.languageId, this.underlyingConfig.brackets)), this._brackets;
        }
        get electricCharacter() {
          return this._electricCharacter || (this._electricCharacter = new kHc(this.brackets)), this._electricCharacter;
        }
        onEnter(t, n, i, r) {
          return this._onEnterSupport ? this._onEnterSupport.onEnter(t, n, i, r) : null;
        }
        getAutoClosingPairs() {
          return new mHc(this.characterPair.getAutoClosingPairs());
        }
        getAutoCloseBeforeSet(t) {
          return this.characterPair.getAutoCloseBeforeSet(t);
        }
        getSurroundingPairs() {
          return this.characterPair.getSurroundingPairs();
        }
        static _handleComments(t) {
          const n = t.comments;
          if (!n) return null;
          const i = {};
          if (n.lineComment && (typeof n.lineComment == "string" ? i.lineCommentToken = n.lineComment : (i.lineCommentToken = n.lineComment.comment, i.lineCommentNoIndent = n.lineComment.noIndent)), n.blockComment) {
            const [r, s] = n.blockComment;
            i.blockCommentStartToken = r, i.blockCommentEndToken = s;
          }
          return i;
        }
      }, un(bC, Aki, 1);
    }
  }),
  H3t,
  m2,
  x9e = W({
    "encodedTokenAttributes.js"() {
      "use strict";

      I(), H3t = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(H3t || {}), m2 = class {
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
          let r = `color: ${t[n]};`;
          i & 1 && (r += "font-style: italic;"), i & 2 && (r += "font-weight: bold;");
          let s = "";
          return i & 4 && (s += " underline"), i & 8 && (s += " line-through"), s && (r += `text-decoration:${s};`), r;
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
      };
    }
  }),
  Oh,
  JHc,
  uR = W({
    "offsetRange.js"() {
      "use strict";

      I(), ii(), Oh = class mke {
        constructor(t, n) {
          if (this.start = t, this.endExclusive = n, t > n) throw new ld(`Invalid range: ${this.toString()}`);
        }
        static fromTo(t, n) {
          return new mke(t, n);
        }
        static addRange(t, n) {
          let i = 0;
          for (; i < n.length && n[i].endExclusive < t.start;) i++;
          let r = i;
          for (; r < n.length && n[r].start <= t.endExclusive;) r++;
          if (i === r) n.splice(i, 0, t);else {
            const s = Math.min(t.start, n[i].start),
              o = Math.max(t.endExclusive, n[r - 1].endExclusive);
            n.splice(i, r - i, new mke(s, o));
          }
        }
        static tryCreate(t, n) {
          if (!(t > n)) return new mke(t, n);
        }
        static ofLength(t) {
          return new mke(0, t);
        }
        static ofStartAndLength(t, n) {
          return new mke(t, t + n);
        }
        static emptyAt(t) {
          return new mke(t, t);
        }
        get isEmpty() {
          return this.start === this.endExclusive;
        }
        delta(t) {
          return new mke(this.start + t, this.endExclusive + t);
        }
        deltaStart(t) {
          return new mke(this.start + t, this.endExclusive);
        }
        deltaEnd(t) {
          return new mke(this.start, this.endExclusive + t);
        }
        get length() {
          return this.endExclusive - this.start;
        }
        toString() {
          return `[${this.start}, ${this.endExclusive})`;
        }
        equals(t) {
          return this.start === t.start && this.endExclusive === t.endExclusive;
        }
        containsRange(t) {
          return this.start <= t.start && t.endExclusive <= this.endExclusive;
        }
        contains(t) {
          return this.start <= t && t < this.endExclusive;
        }
        join(t) {
          return new mke(Math.min(this.start, t.start), Math.max(this.endExclusive, t.endExclusive));
        }
        intersect(t) {
          const n = Math.max(this.start, t.start),
            i = Math.min(this.endExclusive, t.endExclusive);
          if (n <= i) return new mke(n, i);
        }
        intersectionLength(t) {
          const n = Math.max(this.start, t.start),
            i = Math.min(this.endExclusive, t.endExclusive);
          return Math.max(0, i - n);
        }
        intersects(t) {
          const n = Math.max(this.start, t.start),
            i = Math.min(this.endExclusive, t.endExclusive);
          return n < i;
        }
        intersectsOrTouches(t) {
          const n = Math.max(this.start, t.start),
            i = Math.min(this.endExclusive, t.endExclusive);
          return n <= i;
        }
        isBefore(t) {
          return this.endExclusive <= t.start;
        }
        isAfter(t) {
          return this.start >= t.endExclusive;
        }
        slice(t) {
          return t.slice(this.start, this.endExclusive);
        }
        substring(t) {
          return t.substring(this.start, this.endExclusive);
        }
        clip(t) {
          if (this.isEmpty) throw new ld(`Invalid clipping range: ${this.toString()}`);
          return Math.max(this.start, Math.min(this.endExclusive - 1, t));
        }
        clipCyclic(t) {
          if (this.isEmpty) throw new ld(`Invalid clipping range: ${this.toString()}`);
          return t < this.start ? this.endExclusive - (this.start - t) % this.length : t >= this.endExclusive ? this.start + (t - this.start) % this.length : t;
        }
        map(t) {
          const n = [];
          for (let i = this.start; i < this.endExclusive; i++) n.push(t(i));
          return n;
        }
        forEach(t) {
          for (let n = this.start; n < this.endExclusive; n++) t(n);
        }
      }, JHc = class AKm {
        constructor() {
          this._sortedRanges = [];
        }
        addRange(t) {
          let n = 0;
          for (; n < this._sortedRanges.length && this._sortedRanges[n].endExclusive < t.start;) n++;
          let i = n;
          for (; i < this._sortedRanges.length && this._sortedRanges[i].start <= t.endExclusive;) i++;
          if (n === i) this._sortedRanges.splice(n, 0, t);else {
            const r = Math.min(t.start, this._sortedRanges[n].start),
              s = Math.max(t.endExclusive, this._sortedRanges[i - 1].endExclusive);
            this._sortedRanges.splice(n, i - n, new Oh(r, s));
          }
        }
        toString() {
          return this._sortedRanges.map(t => t.toString()).join(", ");
        }
        intersectsStrict(t) {
          let n = 0;
          for (; n < this._sortedRanges.length && this._sortedRanges[n].endExclusive <= t.start;) n++;
          return n < this._sortedRanges.length && this._sortedRanges[n].start < t.endExclusive;
        }
        intersectWithRange(t) {
          const n = new AKm();
          for (const i of this._sortedRanges) {
            const r = i.intersect(t);
            r && n.addRange(r);
          }
          return n;
        }
        intersectWithRangeLength(t) {
          return this.intersectWithRange(t).length;
        }
        get length() {
          return this._sortedRanges.reduce((t, n) => t + n.length, 0);
        }
      };
    }
  }),
  fbn,
  Mki,
  eWc,
  Dki = W({
    "tokenArray.js"() {
      "use strict";

      I(), uR(), u$(), fbn = class JDr {
        constructor(t) {
          this._tokenInfo = t;
        }
        static fromLineTokens(t) {
          const n = [];
          for (let i = 0; i < t.getCount(); i++) n.push(new Mki(t.getEndOffset(i) - t.getStartOffset(i), t.getMetadata(i)));
          return JDr.create(n);
        }
        static create(t) {
          return new JDr(t);
        }
        toLineTokens(t, n) {
          return vA.createFromTextAndMetadata(this.map((i, r) => ({
            text: i.substring(t),
            metadata: r.metadata
          })), n);
        }
        forEach(t) {
          let n = 0;
          for (const i of this._tokenInfo) {
            const r = new Oh(n, n + i.length);
            t(r, i), n += i.length;
          }
        }
        map(t) {
          const n = [];
          let i = 0;
          for (const r of this._tokenInfo) {
            const s = new Oh(i, i + r.length);
            n.push(t(s, r)), i += r.length;
          }
          return n;
        }
        slice(t) {
          const n = [];
          let i = 0;
          for (const r of this._tokenInfo) {
            const s = i,
              o = s + r.length;
            if (o > t.start) {
              if (s >= t.endExclusive) break;
              const a = Math.max(0, t.start - s),
                c = Math.max(0, o - t.endExclusive);
              n.push(new Mki(r.length - a - c, r.metadata));
            }
            i += r.length;
          }
          return JDr.create(n);
        }
      }, Mki = class {
        constructor(e, t) {
          this.length = e, this.metadata = t;
        }
      }, eWc = class {
        constructor() {
          this._tokens = [];
        }
        add(e, t) {
          this._tokens.push(new Mki(e, t));
        }
        build() {
          return fbn.create(this._tokens);
        }
      };
    }
  });
function f$g(e, t) {
  const n = t.lineNumber;
  if (!e.tokenization.isCheapToTokenize(n)) return;
  e.tokenization.forceTokenization(n);
  const i = e.tokenization.getLineTokens(n),
    r = i.findTokenIndexAtOffset(t.column - 1);
  return i.getStandardTokenType(r);
}
var yss,
  vA,
  tWc,
  u$ = W({
    "lineTokens.js"() {
      "use strict";

      I(), x9e(), uR(), Dki(), ii(), yss = class VDt {
        constructor(t, n, i) {
          this._lineTokensBrand = void 0, (t.length > 1 ? t[t.length - 2] : 0) !== n.length && Vr(new Error("Token length and text length do not match!")), this._tokens = t, this._tokensCount = this._tokens.length >>> 1, this._text = n, this.languageIdCodec = i;
        }
        static createEmpty(t, n) {
          const i = VDt.defaultTokenMetadata,
            r = new Uint32Array(2);
          return r[0] = t.length, r[1] = i, new VDt(r, t, n);
        }
        static createFromTextAndMetadata(t, n) {
          let i = 0,
            r = "";
          const s = new Array();
          for (const {
            text: o,
            metadata: a
          } of t) s.push(i + o.length, a), i += o.length, r += o;
          return new VDt(new Uint32Array(s), r, n);
        }
        static convertToEndOffset(t, n) {
          const r = (t.length >>> 1) - 1;
          for (let s = 0; s < r; s++) t[s << 1] = t[s + 1 << 1];
          t[r << 1] = n;
        }
        static findIndexInTokensArray(t, n) {
          if (t.length <= 2) return 0;
          let i = 0,
            r = (t.length >>> 1) - 1;
          for (; i < r;) {
            const s = i + Math.floor((r - i) / 2),
              o = t[s << 1];
            if (o === n) return s + 1;
            o < n ? i = s + 1 : o > n && (r = s);
          }
          return i;
        }
        equals(t) {
          return t instanceof VDt ? this.slicedEquals(t, 0, this._tokensCount) : !1;
        }
        slicedEquals(t, n, i) {
          if (this._text !== t._text || this._tokensCount !== t._tokensCount) return !1;
          const r = n << 1,
            s = r + (i << 1);
          for (let o = r; o < s; o++) if (this._tokens[o] !== t._tokens[o]) return !1;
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
            i = m2.getLanguageId(n);
          return this.languageIdCodec.decodeLanguageId(i);
        }
        getStandardTokenType(t) {
          const n = this._tokens[(t << 1) + 1];
          return m2.getTokenType(n);
        }
        getForeground(t) {
          const n = this._tokens[(t << 1) + 1];
          return m2.getForeground(n);
        }
        getClassName(t) {
          const n = this._tokens[(t << 1) + 1];
          return m2.getClassNameFromMetadata(n);
        }
        getInlineStyle(t, n) {
          const i = this._tokens[(t << 1) + 1];
          return m2.getInlineStyleFromMetadata(i, n);
        }
        getPresentation(t) {
          const n = this._tokens[(t << 1) + 1];
          return m2.getPresentationFromMetadata(n);
        }
        getEndOffset(t) {
          return this._tokens[t << 1];
        }
        findTokenIndexAtOffset(t) {
          return VDt.findIndexInTokensArray(this._tokens, t);
        }
        inflate() {
          return this;
        }
        sliceAndInflate(t, n, i) {
          return new tWc(this, t, n, i);
        }
        sliceZeroCopy(t) {
          return this.sliceAndInflate(t.start, t.endExclusive, 0);
        }
        withInserted(t) {
          if (t.length === 0) return this;
          let n = 0,
            i = 0,
            r = "";
          const s = new Array();
          let o = 0;
          for (;;) {
            const a = n < this._tokensCount ? this._tokens[n << 1] : -1,
              c = i < t.length ? t[i] : null;
            if (a !== -1 && (c === null || a <= c.offset)) {
              r += this._text.substring(o, a);
              const l = this._tokens[(n << 1) + 1];
              s.push(r.length, l), n++, o = a;
            } else if (c) {
              if (c.offset > o) {
                r += this._text.substring(o, c.offset);
                const l = this._tokens[(n << 1) + 1];
                s.push(r.length, l), o = c.offset;
              }
              r += c.text, s.push(r.length, c.tokenMetadata), i++;
            } else break;
          }
          return new VDt(new Uint32Array(s), r, this.languageIdCodec);
        }
        getTokensInRange(t) {
          const n = new eWc(),
            i = this.findTokenIndexAtOffset(t.start),
            r = this.findTokenIndexAtOffset(t.endExclusive);
          for (let s = i; s <= r; s++) {
            const a = new Oh(this.getStartOffset(s), this.getEndOffset(s)).intersectionLength(t);
            a > 0 && n.add(a, this.getMetadata(s));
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
      }, yss.defaultTokenMetadata = (32768 | 2 << 24) >>> 0, vA = yss, tWc = class RKm {
        constructor(t, n, i, r) {
          this._source = t, this._startOffset = n, this._endOffset = i, this._deltaOffset = r, this._firstTokenIndex = t.findTokenIndexAtOffset(n), this.languageIdCodec = t.languageIdCodec, this._tokensCount = 0;
          for (let s = this._firstTokenIndex, o = t.getCount(); s < o && !(t.getStartOffset(s) >= i); s++) this._tokensCount++;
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
          return t instanceof RKm ? this._startOffset === t._startOffset && this._endOffset === t._endOffset && this._deltaOffset === t._deltaOffset && this._source.slicedEquals(t._source, this._firstTokenIndex, this._tokensCount) : !1;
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
            r = this._source.getEndOffset(n);
          let s = this._source.getTokenText(n);
          return i < this._startOffset && (s = s.substring(this._startOffset - i)), r > this._endOffset && (s = s.substring(0, s.length - (r - this._endOffset))), s;
        }
        forEach(t) {
          for (let n = 0; n < this.getCount(); n++) t(n);
        }
      };
    }
  });
function Sss(e, t) {
  e.tokenization.forceTokenization(t.lineNumber);
  const n = e.tokenization.getLineTokens(t.lineNumber),
    i = Ugt(n, t.column - 1),
    r = i.firstCharOffset === 0,
    s = n.getLanguageId(0) === i.languageId;
  return !r && !s;
}
var Pki,
  Lki,
  kss,
  wss = W({
    "indentationLineProcessor.js"() {
      "use strict";

      I(), Ls(), tbn(), u$(), Pki = class {
        constructor(e, t, n) {
          this._indentRulesSupport = t, this._indentationLineProcessor = new kss(e, n);
        }
        shouldIncrease(e, t) {
          const n = this._indentationLineProcessor.getProcessedLine(e, t);
          return this._indentRulesSupport.shouldIncrease(n);
        }
        shouldDecrease(e, t) {
          const n = this._indentationLineProcessor.getProcessedLine(e, t);
          return this._indentRulesSupport.shouldDecrease(n);
        }
        shouldIgnore(e, t) {
          const n = this._indentationLineProcessor.getProcessedLine(e, t);
          return this._indentRulesSupport.shouldIgnore(n);
        }
        shouldIndentNextLine(e, t) {
          const n = this._indentationLineProcessor.getProcessedLine(e, t);
          return this._indentRulesSupport.shouldIndentNextLine(n);
        }
      }, Lki = class {
        constructor(e, t) {
          this.model = e, this.indentationLineProcessor = new kss(e, t);
        }
        getProcessedTokenContextAroundRange(e) {
          const t = this._getProcessedTokensBeforeRange(e),
            n = this._getProcessedTokensAfterRange(e),
            i = this._getProcessedPreviousLineTokens(e);
          return {
            beforeRangeProcessedTokens: t,
            afterRangeProcessedTokens: n,
            previousLineProcessedTokens: i
          };
        }
        _getProcessedTokensBeforeRange(e) {
          this.model.tokenization.forceTokenization(e.startLineNumber);
          const t = this.model.tokenization.getLineTokens(e.startLineNumber),
            n = Ugt(t, e.startColumn - 1);
          let i;
          if (Sss(this.model, e.getStartPosition())) {
            const s = e.startColumn - 1 - n.firstCharOffset,
              o = n.firstCharOffset,
              a = o + s;
            i = t.sliceAndInflate(o, a, 0);
          } else {
            const s = e.startColumn - 1;
            i = t.sliceAndInflate(0, s, 0);
          }
          return this.indentationLineProcessor.getProcessedTokens(i);
        }
        _getProcessedTokensAfterRange(e) {
          const t = e.isEmpty() ? e.getStartPosition() : e.getEndPosition();
          this.model.tokenization.forceTokenization(t.lineNumber);
          const n = this.model.tokenization.getLineTokens(t.lineNumber),
            i = Ugt(n, t.column - 1),
            r = t.column - 1 - i.firstCharOffset,
            s = i.firstCharOffset + r,
            o = i.firstCharOffset + i.getLineLength(),
            a = n.sliceAndInflate(s, o, 0);
          return this.indentationLineProcessor.getProcessedTokens(a);
        }
        _getProcessedPreviousLineTokens(e) {
          const t = p => {
            this.model.tokenization.forceTokenization(p);
            const g = this.model.tokenization.getLineTokens(p),
              f = this.model.getLineMaxColumn(p) - 1;
            return Ugt(g, f);
          };
          this.model.tokenization.forceTokenization(e.startLineNumber);
          const n = this.model.tokenization.getLineTokens(e.startLineNumber),
            i = Ugt(n, e.startColumn - 1),
            r = vA.createEmpty("", i.languageIdCodec),
            s = e.startLineNumber - 1;
          if (s === 0 || !(i.firstCharOffset === 0)) return r;
          const c = t(s);
          if (!(i.languageId === c.languageId)) return r;
          const u = c.toIViewLineTokens();
          return this.indentationLineProcessor.getProcessedTokens(u);
        }
      }, kss = class {
        constructor(e, t) {
          this.model = e, this.languageConfigurationService = t;
        }
        getProcessedLine(e, t) {
          const n = (s, o) => {
            const a = M0(s);
            return o + s.substring(a.length);
          };
          this.model.tokenization.forceTokenization?.(e);
          const i = this.model.tokenization.getLineTokens(e);
          let r = this.getProcessedTokens(i).getLineContent();
          return t !== void 0 && (r = n(r, t)), r;
        }
        getProcessedTokens(e) {
          const t = a => a === 2 || a === 3 || a === 1,
            n = e.getLanguageId(0),
            r = this.languageConfigurationService.getLanguageConfiguration(n).bracketsNew.getBracketRegExp({
              global: !0
            }),
            s = [];
          return e.forEach(a => {
            const c = e.getStandardTokenType(a);
            let l = e.getTokenText(a);
            t(c) && (l = l.replace(r, ""));
            const u = e.getMetadata(a);
            s.push({
              text: l,
              metadata: u
            });
          }), vA.createFromTextAndMetadata(s, e.languageIdCodec);
        }
      };
    }
  });
function W3t(e, t, n, i) {
  t.tokenization.forceTokenization(n.startLineNumber);
  const r = t.getLanguageIdAtPosition(n.startLineNumber, n.startColumn),
    s = i.getLanguageConfiguration(r);
  if (!s) return null;
  const a = new Lki(t, i).getProcessedTokenContextAroundRange(n),
    c = a.previousLineProcessedTokens.getLineContent(),
    l = a.beforeRangeProcessedTokens.getLineContent(),
    u = a.afterRangeProcessedTokens.getLineContent(),
    h = s.onEnter(e, c, l, u);
  if (!h) return null;
  const p = h.indentAction;
  let g = h.appendText;
  const f = h.removeText || 0;
  g ? p === lR.Indent && (g = "	" + g) : p === lR.Indent || p === lR.IndentOutdent ? g = "	" : g = "";
  let v = YHc(t, n.startLineNumber, n.startColumn);
  return f && (v = v.substring(0, v.length - f)), {
    indentAction: p,
    appendText: g,
    removeText: f,
    indentation: v
  };
}
var Css = W({
  "enterAction.js"() {
    "use strict";

    I(), fYe(), VT(), wss();
  }
});
function jgt(e, t) {
  if (t <= 0) return "";
  Nki[e] || (Nki[e] = ["", e]);
  const n = Nki[e];
  for (let i = n.length; i <= t; i++) n[i] = n[i - 1] + e;
  return n[t];
}