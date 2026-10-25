function toUint8(t) {
  return t < 0 ? 0 : t > 255 ? 255 : t | 0;
}
function toUint32(t) {
  return t < 0 ? 0 : t > 4294967295 ? 4294967295 : t | 0;
}
var CharacterClassifier = class Mt {
    constructor(e) {
      const n = toUint8(e);
      this._defaultValue = n, this._asciiMap = Mt._createAsciiMap(n), this._map = new Map();
    }
    static _createAsciiMap(e) {
      const n = new Uint8Array(256);
      return n.fill(e), n;
    }
    set(e, n) {
      const r = toUint8(n);
      e >= 0 && e < 256 ? this._asciiMap[e] = r : this._map.set(e, r);
    }
    get(e) {
      return e >= 0 && e < 256 ? this._asciiMap[e] : this._map.get(e) || this._defaultValue;
    }
    clear() {
      this._asciiMap.fill(this._defaultValue), this._map.clear();
    }
  },
  Uint8Matrix = class {
    constructor(t, e, n) {
      const r = new Uint8Array(t * e);
      for (let i = 0, s = t * e; i < s; i++) r[i] = n;
      this._data = r, this.rows = t, this.cols = e;
    }
    get(t, e) {
      return this._data[t * this.cols + e];
    }
    set(t, e, n) {
      this._data[t * this.cols + e] = n;
    }
  },
  StateMachine = class {
    constructor(t) {
      let e = 0,
        n = 0;
      for (let i = 0, s = t.length; i < s; i++) {
        const [o, a, u] = t[i];
        a > e && (e = a), o > n && (n = o), u > n && (n = u);
      }
      e++, n++;
      const r = new Uint8Matrix(n, e, 0);
      for (let i = 0, s = t.length; i < s; i++) {
        const [o, a, u] = t[i];
        r.set(o, a, u);
      }
      this._states = r, this._maxCharCode = e;
    }
    nextState(t, e) {
      return e < 0 || e >= this._maxCharCode ? 0 : this._states.get(t, e);
    }
  },
  _stateMachine = null;
function getStateMachine() {
  return _stateMachine === null && (_stateMachine = new StateMachine([[1, CharCode.h, 2], [1, CharCode.H, 2], [1, CharCode.f, 6], [1, CharCode.F, 6], [2, CharCode.t, 3], [2, CharCode.T, 3], [3, CharCode.t, 4], [3, CharCode.T, 4], [4, CharCode.p, 5], [4, CharCode.P, 5], [5, CharCode.s, 9], [5, CharCode.S, 9], [5, CharCode.Colon, 10], [6, CharCode.i, 7], [6, CharCode.I, 7], [7, CharCode.l, 8], [7, CharCode.L, 8], [8, CharCode.e, 9], [8, CharCode.E, 9], [9, CharCode.Colon, 10], [10, CharCode.Slash, 11], [11, CharCode.Slash, 12]])), _stateMachine;
}
var _classifier = null;
function getClassifier() {
  if (_classifier === null) {
    _classifier = new CharacterClassifier(0);
    const t = ` 	<>'"\u3001\u3002\uFF61\uFF64\uFF0C\uFF0E\uFF1A\uFF1B\u2018\u3008\u300C\u300E\u3014\uFF08\uFF3B\uFF5B\uFF62\uFF63\uFF5D\uFF3D\uFF09\u3015\u300F\u300D\u3009\u2019\uFF40\uFF5E\u2026`;
    for (let n = 0; n < t.length; n++) _classifier.set(t.charCodeAt(n), 1);
    const e = ".,;:";
    for (let n = 0; n < e.length; n++) _classifier.set(e.charCodeAt(n), 2);
  }
  return _classifier;
}
var LinkComputer = class Rt {
  static _createLink(e, n, r, i, s) {
    let o = s - 1;
    do {
      const a = n.charCodeAt(o);
      if (e.get(a) !== 2) break;
      o--;
    } while (o > i);
    if (i > 0) {
      const a = n.charCodeAt(i - 1),
        u = n.charCodeAt(o);
      (a === CharCode.OpenParen && u === CharCode.CloseParen || a === CharCode.OpenSquareBracket && u === CharCode.CloseSquareBracket || a === CharCode.OpenCurlyBrace && u === CharCode.CloseCurlyBrace) && o--;
    }
    return {
      range: {
        startLineNumber: r,
        startColumn: i + 1,
        endLineNumber: r,
        endColumn: o + 2
      },
      url: n.substring(i, o + 1)
    };
  }
  static computeLinks(e, n = getStateMachine()) {
    const r = getClassifier(),
      i = [];
    for (let s = 1, o = e.getLineCount(); s <= o; s++) {
      const a = e.getLineContent(s),
        u = a.length;
      let l = 0,
        f = 0,
        c = 0,
        m = 1,
        h = !1,
        g = !1,
        p = !1,
        E = !1;
      for (; l < u;) {
        let d = !1;
        const w = a.charCodeAt(l);
        if (m === 13) {
          let b;
          switch (w) {
            case CharCode.OpenParen:
              h = !0, b = 0;
              break;
            case CharCode.CloseParen:
              b = h ? 0 : 1;
              break;
            case CharCode.OpenSquareBracket:
              p = !0, g = !0, b = 0;
              break;
            case CharCode.CloseSquareBracket:
              p = !1, b = g ? 0 : 1;
              break;
            case CharCode.OpenCurlyBrace:
              E = !0, b = 0;
              break;
            case CharCode.CloseCurlyBrace:
              b = E ? 0 : 1;
              break;
            case CharCode.SingleQuote:
            case CharCode.DoubleQuote:
            case CharCode.BackTick:
              c === w ? b = 1 : c === CharCode.SingleQuote || c === CharCode.DoubleQuote || c === CharCode.BackTick ? b = 0 : b = 1;
              break;
            case CharCode.Asterisk:
              b = c === CharCode.Asterisk ? 1 : 0;
              break;
            case CharCode.Pipe:
              b = c === CharCode.Pipe ? 1 : 0;
              break;
            case CharCode.Space:
              b = p ? 0 : 1;
              break;
            default:
              b = r.get(w);
          }
          b === 1 && (i.push(Rt._createLink(r, a, s, f, l)), d = !0);
        } else if (m === 12) {
          let b;
          w === CharCode.OpenSquareBracket ? (g = !0, b = 0) : b = r.get(w), b === 1 ? d = !0 : m = 13;
        } else m = n.nextState(m, w), m === 0 && (d = !0);
        d && (m = 1, h = !1, g = !1, E = !1, f = l + 1, c = w), l++;
      }
      m === 13 && i.push(Rt._createLink(r, a, s, f, u));
    }
    return i;
  }
};
function computeLinks(t) {
  return !t || typeof t.getLineCount != "function" || typeof t.getLineContent != "function" ? [] : LinkComputer.computeLinks(t);
}
var _BasicInplaceReplace = class {
  constructor() {
    this._defaultValueSet = [["true", "false"], ["True", "False"], ["Private", "Public", "Friend", "ReadOnly", "Partial", "Protected", "WriteOnly"], ["public", "protected", "private"]];
  }
  navigateValueSet(e, n, r, i, s) {
    if (e && n) {
      const o = this.doNavigateValueSet(n, s);
      if (o) return {
        range: e,
        value: o
      };
    }
    if (r && i) {
      const o = this.doNavigateValueSet(i, s);
      if (o) return {
        range: r,
        value: o
      };
    }
    return null;
  }
  doNavigateValueSet(e, n) {
    const r = this.numberReplace(e, n);
    return r !== null ? r : this.textReplace(e, n);
  }
  numberReplace(e, n) {
    const r = Math.pow(10, e.length - (e.lastIndexOf(".") + 1));
    let i = Number(e);
    const s = parseFloat(e);
    return !isNaN(i) && !isNaN(s) && i === s ? i === 0 && !n ? null : (i = Math.floor(i * r), i += n ? r : -r, String(i / r)) : null;
  }
  textReplace(e, n) {
    return this.valueSetsReplace(this._defaultValueSet, e, n);
  }
  valueSetsReplace(e, n, r) {
    let i = null;
    for (let s = 0, o = e.length; i === null && s < o; s++) i = this.valueSetReplace(e[s], n, r);
    return i;
  }
  valueSetReplace(e, n, r) {
    let i = e.indexOf(n);
    return i >= 0 ? (i += r ? 1 : -1, i < 0 ? i = e.length - 1 : i %= e.length, e[i]) : null;
  }
};
_BasicInplaceReplace.INSTANCE = new _BasicInplaceReplace();
var BasicInplaceReplace = _BasicInplaceReplace,
  minute = 60,
  hour = minute * 60,
  day = hour * 24,
  week = day * 7,
  month = day * 30,
  year = day * 365,
  wordClassifierCache = new LRUCache(10),
  _hex = [];
for (let t = 0; t < 256; t++) _hex.push(t.toString(16).padStart(2, "0"));
var generateUuid = (function () {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
  const t = new Uint8Array(16);
  return function () {
    crypto.getRandomValues(t), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
    let n = 0,
      r = "";
    return r += _hex[t[n++]], r += _hex[t[n++]], r += _hex[t[n++]], r += _hex[t[n++]], r += "-", r += _hex[t[n++]], r += _hex[t[n++]], r += "-", r += _hex[t[n++]], r += _hex[t[n++]], r += "-", r += _hex[t[n++]], r += _hex[t[n++]], r += "-", r += _hex[t[n++]], r += _hex[t[n++]], r += _hex[t[n++]], r += _hex[t[n++]], r += _hex[t[n++]], r += _hex[t[n++]], r;
  };
})();
function isMultilineRegexSource(t) {
  if (!t || t.length === 0) return !1;
  for (let e = 0, n = t.length; e < n; e++) {
    const r = t.charCodeAt(e);
    if (r === CharCode.LineFeed) return !0;
    if (r === CharCode.Backslash) {
      if (e++, e >= n) break;
      const i = t.charCodeAt(e);
      if (i === CharCode.n || i === CharCode.r || i === CharCode.W) return !0;
    }
    if (r === CharCode.OpenSquareBracket && e + 5 < n && t.charCodeAt(e + 1) === CharCode.Backslash) {
      const i = t.charCodeAt(e + 2);
      if ((i === CharCode.s || i === CharCode.S || i === CharCode.d || i === CharCode.D) && t.charCodeAt(e + 3) === CharCode.Backslash) {
        const s = t.charCodeAt(e + 4);
        if ((i === CharCode.s && s === CharCode.S || i === CharCode.S && s === CharCode.s || i === CharCode.d && s === CharCode.D || i === CharCode.D && s === CharCode.d) && t.charCodeAt(e + 5) === CharCode.CloseSquareBracket) return !0;
      }
    }
  }
  return !1;
}
function leftIsWordBounday(t, e, n, r, i) {
  if (r === 0) return !0;
  const s = e.charCodeAt(r - 1);
  if (t.get(s) !== 0 || s === CharCode.CarriageReturn || s === CharCode.LineFeed) return !0;
  if (i > 0) {
    const o = e.charCodeAt(r);
    if (t.get(o) !== 0) return !0;
  }
  return !1;
}
function rightIsWordBounday(t, e, n, r, i) {
  if (r + i === n) return !0;
  const s = e.charCodeAt(r + i);
  if (t.get(s) !== 0 || s === CharCode.CarriageReturn || s === CharCode.LineFeed) return !0;
  if (i > 0) {
    const o = e.charCodeAt(r + i - 1);
    if (t.get(o) !== 0) return !0;
  }
  return !1;
}
function isValidMatch(t, e, n, r, i) {
  return leftIsWordBounday(t, e, n, r, i) && rightIsWordBounday(t, e, n, r, i);
}
var Searcher = class {
    constructor(t, e) {
      this._wordSeparators = t, this._searchRegex = e, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
    }
    reset(t) {
      this._searchRegex.lastIndex = t, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
    }
    next(t) {
      const e = t.length;
      let n;
      do {
        if (this._prevMatchStartIndex + this._prevMatchLength === e || (n = this._searchRegex.exec(t), !n)) return null;
        const r = n.index,
          i = n[0].length;
        if (r === this._prevMatchStartIndex && i === this._prevMatchLength) {
          if (i === 0) {
            getNextCodePoint(t, e, this._searchRegex.lastIndex) > 65535 ? this._searchRegex.lastIndex += 2 : this._searchRegex.lastIndex += 1;
            continue;
          }
          return null;
        }
        if (this._prevMatchStartIndex = r, this._prevMatchLength = i, !this._wordSeparators || isValidMatch(this._wordSeparators, t, e, r, i)) return n;
      } while (n);
      return null;
    }
  },
  USUAL_WORD_SEPARATORS = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
function createWordRegExp(t = "") {
  let e = "(-?\\d*\\.\\d\\w*)|([^";
  for (const n of USUAL_WORD_SEPARATORS) t.indexOf(n) >= 0 || (e += "\\" + n);
  return e += "\\s]+)", new RegExp(e, "g");
}
var DEFAULT_WORD_REGEXP = createWordRegExp();
function ensureValidWordDefinition(t) {
  let e = DEFAULT_WORD_REGEXP;
  if (t && t instanceof RegExp) if (t.global) e = t;else {
    let n = "g";
    t.ignoreCase && (n += "i"), t.multiline && (n += "m"), t.unicode && (n += "u"), e = new RegExp(t.source, n);
  }
  return e.lastIndex = 0, e;
}
var _defaultConfig = new LinkedList();
_defaultConfig.unshift({
  maxLen: 1e3,
  windowSize: 15,
  timeBudget: 150
});
function getWordAtText(t, e, n, r, i) {
  if (e = ensureValidWordDefinition(e), i || (i = Iterable.first(_defaultConfig)), n.length > i.maxLen) {
    let l = t - i.maxLen / 2;
    return l < 0 ? l = 0 : r += l, n = n.substring(l, t + i.maxLen / 2), getWordAtText(t, e, n, r, i);
  }
  const s = Date.now(),
    o = t - 1 - r;
  let a = -1,
    u = null;
  for (let l = 1; !(Date.now() - s >= i.timeBudget); l++) {
    const f = o - i.windowSize * l;
    e.lastIndex = Math.max(0, f);
    const c = _findRegexMatchEnclosingPosition(e, n, o, a);
    if (!c && u || (u = c, f <= 0)) break;
    a = f;
  }
  if (u) {
    const l = {
      word: u[0],
      startColumn: r + 1 + u.index,
      endColumn: r + 1 + u.index + u[0].length
    };
    return e.lastIndex = 0, l;
  }
  return null;
}
function _findRegexMatchEnclosingPosition(t, e, n, r) {
  let i;
  for (; i = t.exec(e);) {
    const s = i.index || 0;
    if (s <= n && t.lastIndex >= n) return i;
    if (r > 0 && s > r) return null;
  }
  return null;
}
var UnicodeTextModelHighlighter = class {
  static computeUnicodeHighlights(t, e, n) {
    const r = n ? n.startLineNumber : 1,
      i = n ? n.endLineNumber : t.getLineCount(),
      s = new CodePointHighlighter(e),
      o = s.getCandidateCodePoints();
    let a;
    o === "allNonBasicAscii" ? a = new RegExp("[^\\t\\n\\r\\x20-\\x7E]", "g") : a = new RegExp(`${buildRegExpCharClassExpr(Array.from(o))}`, "g");
    const u = new Searcher(null, a),
      l = [];
    let f = !1,
      c,
      m = 0,
      h = 0,
      g = 0;
    e: for (let p = r, E = i; p <= E; p++) {
      const d = t.getLineContent(p),
        w = d.length;
      u.reset(0);
      do if (c = u.next(d), c) {
        let b = c.index,
          N = c.index + c[0].length;
        if (b > 0) {
          const L = d.charCodeAt(b - 1);
          isHighSurrogate(L) && b--;
        }
        if (N + 1 < w) {
          const L = d.charCodeAt(N - 1);
          isHighSurrogate(L) && N++;
        }
        const _ = d.substring(b, N);
        let v = getWordAtText(b + 1, DEFAULT_WORD_REGEXP, d, 0);
        v && v.endColumn <= b + 1 && (v = null);
        const S = s.shouldHighlightNonBasicASCII(_, v ? v.word : null);
        if (S !== 0) {
          if (S === 3 ? m++ : S === 2 ? h++ : S === 1 ? g++ : assertNever(S), l.length >= 1e3) {
            f = !0;
            break e;
          }
          l.push(new Range(p, b + 1, p, N + 1));
        }
      } while (c);
    }
    return {
      ranges: l,
      hasMore: f,
      ambiguousCharacterCount: m,
      invisibleCharacterCount: h,
      nonBasicAsciiCharacterCount: g
    };
  }
  static computeUnicodeHighlightReason(t, e) {
    const n = new CodePointHighlighter(e);
    switch (n.shouldHighlightNonBasicASCII(t, null)) {
      case 0:
        return null;
      case 2:
        return {
          kind: 1
        };
      case 3:
        {
          const i = t.codePointAt(0),
            s = n.ambiguousCharacters.getPrimaryConfusable(i),
            o = AmbiguousCharacters.getLocales().filter(a => !AmbiguousCharacters.getInstance(new Set([...e.allowedLocales, a])).isAmbiguous(i));
          return {
            kind: 0,
            confusableWith: String.fromCodePoint(s),
            notAmbiguousInLocales: o
          };
        }
      case 1:
        return {
          kind: 2
        };
    }
  }
};
function buildRegExpCharClassExpr(t, e) {
  return `[${escapeRegExpCharacters(t.map(r => String.fromCodePoint(r)).join(""))}]`;
}
var CodePointHighlighter = class {
  constructor(t) {
    this.options = t, this.allowedCodePoints = new Set(t.allowedCodePoints), this.ambiguousCharacters = AmbiguousCharacters.getInstance(new Set(t.allowedLocales));
  }
  getCandidateCodePoints() {
    if (this.options.nonBasicASCII) return "allNonBasicAscii";
    const t = new Set();
    if (this.options.invisibleCharacters) for (const e of InvisibleCharacters.codePoints) isAllowedInvisibleCharacter(String.fromCodePoint(e)) || t.add(e);
    if (this.options.ambiguousCharacters) for (const e of this.ambiguousCharacters.getConfusableCodePoints()) t.add(e);
    for (const e of this.allowedCodePoints) t.delete(e);
    return t;
  }
  shouldHighlightNonBasicASCII(t, e) {
    const n = t.codePointAt(0);
    if (this.allowedCodePoints.has(n)) return 0;
    if (this.options.nonBasicASCII) return 1;
    let r = !1,
      i = !1;
    if (e) for (const s of e) {
      const o = s.codePointAt(0),
        a = isBasicASCII(s);
      r = r || a, !a && !this.ambiguousCharacters.isAmbiguous(o) && !InvisibleCharacters.isInvisibleCharacter(o) && (i = !0);
    }
    return !r && i ? 0 : this.options.invisibleCharacters && !isAllowedInvisibleCharacter(t) && InvisibleCharacters.isInvisibleCharacter(n) ? 2 : this.options.ambiguousCharacters && this.ambiguousCharacters.isAmbiguous(n) ? 3 : 0;
  }
};
function isAllowedInvisibleCharacter(t) {
  return t === " " || t === `
` || t === "	";
}
var LinesDiff = class {
    constructor(t, e, n) {
      this.changes = t, this.moves = e, this.hitTimeout = n;
    }
  },
  MovedText = class Bt {
    constructor(e, n) {
      this.lineRangeMapping = e, this.changes = n;
    }
    flip() {
      return new Bt(this.lineRangeMapping.flip(), this.changes.map(e => e.flip()));
    }
  },
  OffsetRange = class V {
    constructor(e, n) {
      if (this.start = e, this.endExclusive = n, e > n) throw new BugIndicatingError(`Invalid range: ${this.toString()}`);
    }
    static fromTo(e, n) {
      return new V(e, n);
    }
    static addRange(e, n) {
      let r = 0;
      for (; r < n.length && n[r].endExclusive < e.start;) r++;
      let i = r;
      for (; i < n.length && n[i].start <= e.endExclusive;) i++;
      if (r === i) n.splice(r, 0, e);else {
        const s = Math.min(e.start, n[r].start),
          o = Math.max(e.endExclusive, n[i - 1].endExclusive);
        n.splice(r, i - r, new V(s, o));
      }
    }
    static tryCreate(e, n) {
      if (!(e > n)) return new V(e, n);
    }
    static ofLength(e) {
      return new V(0, e);
    }
    static ofStartAndLength(e, n) {
      return new V(e, e + n);
    }
    static emptyAt(e) {
      return new V(e, e);
    }
    get isEmpty() {
      return this.start === this.endExclusive;
    }
    delta(e) {
      return new V(this.start + e, this.endExclusive + e);
    }
    deltaStart(e) {
      return new V(this.start + e, this.endExclusive);
    }
    deltaEnd(e) {
      return new V(this.start, this.endExclusive + e);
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
      return new V(Math.min(this.start, e.start), Math.max(this.endExclusive, e.endExclusive));
    }
    intersect(e) {
      const n = Math.max(this.start, e.start),
        r = Math.min(this.endExclusive, e.endExclusive);
      if (n <= r) return new V(n, r);
    }
    intersectionLength(e) {
      const n = Math.max(this.start, e.start),
        r = Math.min(this.endExclusive, e.endExclusive);
      return Math.max(0, r - n);
    }
    intersects(e) {
      const n = Math.max(this.start, e.start),
        r = Math.min(this.endExclusive, e.endExclusive);
      return n < r;
    }
    intersectsOrTouches(e) {
      const n = Math.max(this.start, e.start),
        r = Math.min(this.endExclusive, e.endExclusive);
      return n <= r;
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
      if (this.isEmpty) throw new BugIndicatingError(`Invalid clipping range: ${this.toString()}`);
      return Math.max(this.start, Math.min(this.endExclusive - 1, e));
    }
    clipCyclic(e) {
      if (this.isEmpty) throw new BugIndicatingError(`Invalid clipping range: ${this.toString()}`);
      return e < this.start ? this.endExclusive - (this.start - e) % this.length : e >= this.endExclusive ? this.start + (e - this.start) % this.length : e;
    }
    map(e) {
      const n = [];
      for (let r = this.start; r < this.endExclusive; r++) n.push(e(r));
      return n;
    }
    forEach(e) {
      for (let n = this.start; n < this.endExclusive; n++) e(n);
    }
  },
  LineRange = class J {
    static fromRange(e) {
      return new J(e.startLineNumber, e.endLineNumber);
    }
    static fromRangeInclusive(e) {
      return new J(e.startLineNumber, e.endLineNumber + 1);
    }
    static subtract(e, n) {
      return n ? e.startLineNumber < n.startLineNumber && n.endLineNumberExclusive < e.endLineNumberExclusive ? [new J(e.startLineNumber, n.startLineNumber), new J(n.endLineNumberExclusive, e.endLineNumberExclusive)] : n.startLineNumber <= e.startLineNumber && e.endLineNumberExclusive <= n.endLineNumberExclusive ? [] : n.endLineNumberExclusive < e.endLineNumberExclusive ? [new J(Math.max(n.endLineNumberExclusive, e.startLineNumber), e.endLineNumberExclusive)] : [new J(e.startLineNumber, Math.min(n.startLineNumber, e.endLineNumberExclusive))] : [e];
    }
    static joinMany(e) {
      if (e.length === 0) return [];
      let n = new LineRangeSet(e[0].slice());
      for (let r = 1; r < e.length; r++) n = n.getUnion(new LineRangeSet(e[r].slice()));
      return n.ranges;
    }
    static join(e) {
      if (e.length === 0) throw new BugIndicatingError("lineRanges cannot be empty");
      let n = e[0].startLineNumber,
        r = e[0].endLineNumberExclusive;
      for (let i = 1; i < e.length; i++) n = Math.min(n, e[i].startLineNumber), r = Math.max(r, e[i].endLineNumberExclusive);
      return new J(n, r);
    }
    static ofLength(e, n) {
      return new J(e, e + n);
    }
    static deserialize(e) {
      return new J(e[0], e[1]);
    }
    constructor(e, n) {
      if (e > n) throw new BugIndicatingError(`startLineNumber ${e} cannot be after endLineNumberExclusive ${n}`);
      this.startLineNumber = e, this.endLineNumberExclusive = n;
    }
    contains(e) {
      return this.startLineNumber <= e && e < this.endLineNumberExclusive;
    }
    get isEmpty() {
      return this.startLineNumber === this.endLineNumberExclusive;
    }
    delta(e) {
      return new J(this.startLineNumber + e, this.endLineNumberExclusive + e);
    }
    deltaLength(e) {
      return new J(this.startLineNumber, this.endLineNumberExclusive + e);
    }
    get length() {
      return this.endLineNumberExclusive - this.startLineNumber;
    }
    join(e) {
      return new J(Math.min(this.startLineNumber, e.startLineNumber), Math.max(this.endLineNumberExclusive, e.endLineNumberExclusive));
    }
    toString() {
      return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
    }
    intersect(e) {
      const n = Math.max(this.startLineNumber, e.startLineNumber),
        r = Math.min(this.endLineNumberExclusive, e.endLineNumberExclusive);
      if (n <= r) return new J(n, r);
    }
    intersectsStrict(e) {
      return this.startLineNumber < e.endLineNumberExclusive && e.startLineNumber < this.endLineNumberExclusive;
    }
    overlapOrTouch(e) {
      return this.startLineNumber <= e.endLineNumberExclusive && e.startLineNumber <= this.endLineNumberExclusive;
    }
    equals(e) {
      return this.startLineNumber === e.startLineNumber && this.endLineNumberExclusive === e.endLineNumberExclusive;
    }
    toInclusiveRange() {
      return this.isEmpty ? null : new Range(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER);
    }
    toExclusiveRange() {
      return new Range(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
    }
    mapToLineArray(e) {
      const n = [];
      for (let r = this.startLineNumber; r < this.endLineNumberExclusive; r++) n.push(e(r));
      return n;
    }
    forEach(e) {
      for (let n = this.startLineNumber; n < this.endLineNumberExclusive; n++) e(n);
    }
    serialize() {
      return [this.startLineNumber, this.endLineNumberExclusive];
    }
    includes(e) {
      return this.startLineNumber <= e && e < this.endLineNumberExclusive;
    }
    toOffsetRange() {
      return new OffsetRange(this.startLineNumber - 1, this.endLineNumberExclusive - 1);
    }
    distanceToRange(e) {
      return this.endLineNumberExclusive <= e.startLineNumber ? e.startLineNumber - this.endLineNumberExclusive : e.endLineNumberExclusive <= this.startLineNumber ? this.startLineNumber - e.endLineNumberExclusive : 0;
    }
    distanceToLine(e) {
      return this.contains(e) ? 0 : e < this.startLineNumber ? this.startLineNumber - e : e - this.endLineNumberExclusive;
    }
    addMargin(e, n) {
      return new J(this.startLineNumber - e, this.endLineNumberExclusive + n);
    }
  },
  LineRangeSet = class K {
    constructor(e = []) {
      this._normalizedRanges = e;
    }
    get ranges() {
      return this._normalizedRanges;
    }
    addRange(e) {
      if (e.length === 0) return;
      const n = findFirstIdxMonotonousOrArrLen(this._normalizedRanges, i => i.endLineNumberExclusive >= e.startLineNumber),
        r = findLastIdxMonotonous(this._normalizedRanges, i => i.startLineNumber <= e.endLineNumberExclusive) + 1;
      if (n === r) this._normalizedRanges.splice(n, 0, e);else if (n === r - 1) {
        const i = this._normalizedRanges[n];
        this._normalizedRanges[n] = i.join(e);
      } else {
        const i = this._normalizedRanges[n].join(this._normalizedRanges[r - 1]).join(e);
        this._normalizedRanges.splice(n, r - n, i);
      }
    }
    contains(e) {
      const n = findLastMonotonous(this._normalizedRanges, r => r.startLineNumber <= e);
      return !!n && n.endLineNumberExclusive > e;
    }
    intersects(e) {
      const n = findLastMonotonous(this._normalizedRanges, r => r.startLineNumber < e.endLineNumberExclusive);
      return !!n && n.endLineNumberExclusive > e.startLineNumber;
    }
    getUnion(e) {
      if (this._normalizedRanges.length === 0) return e;
      if (e._normalizedRanges.length === 0) return this;
      const n = [];
      let r = 0,
        i = 0,
        s = null;
      for (; r < this._normalizedRanges.length || i < e._normalizedRanges.length;) {
        let o = null;
        if (r < this._normalizedRanges.length && i < e._normalizedRanges.length) {
          const a = this._normalizedRanges[r],
            u = e._normalizedRanges[i];
          a.startLineNumber < u.startLineNumber ? (o = a, r++) : (o = u, i++);
        } else r < this._normalizedRanges.length ? (o = this._normalizedRanges[r], r++) : (o = e._normalizedRanges[i], i++);
        s === null ? s = o : s.endLineNumberExclusive >= o.startLineNumber ? s = new LineRange(s.startLineNumber, Math.max(s.endLineNumberExclusive, o.endLineNumberExclusive)) : (n.push(s), s = o);
      }
      return s !== null && n.push(s), new K(n);
    }
    subtractFrom(e) {
      const n = findFirstIdxMonotonousOrArrLen(this._normalizedRanges, o => o.endLineNumberExclusive >= e.startLineNumber),
        r = findLastIdxMonotonous(this._normalizedRanges, o => o.startLineNumber <= e.endLineNumberExclusive) + 1;
      if (n === r) return new K([e]);
      const i = [];
      let s = e.startLineNumber;
      for (let o = n; o < r; o++) {
        const a = this._normalizedRanges[o];
        a.startLineNumber > s && i.push(new LineRange(s, a.startLineNumber)), s = a.endLineNumberExclusive;
      }
      return s < e.endLineNumberExclusive && i.push(new LineRange(s, e.endLineNumberExclusive)), new K(i);
    }
    toString() {
      return this._normalizedRanges.map(e => e.toString()).join(", ");
    }
    getIntersection(e) {
      const n = [];
      let r = 0,
        i = 0;
      for (; r < this._normalizedRanges.length && i < e._normalizedRanges.length;) {
        const s = this._normalizedRanges[r],
          o = e._normalizedRanges[i],
          a = s.intersect(o);
        a && !a.isEmpty && n.push(a), s.endLineNumberExclusive < o.endLineNumberExclusive ? r++ : i++;
      }
      return new K(n);
    }
    getWithDelta(e) {
      return new K(this._normalizedRanges.map(n => n.delta(e)));
    }
  },
  _TextLength = class C {
    constructor(e, n) {
      this.lineCount = e, this.columnCount = n;
    }
    static lengthDiffNonNegative(e, n) {
      return n.isLessThan(e) ? C.zero : e.lineCount === n.lineCount ? new C(0, n.columnCount - e.columnCount) : new C(n.lineCount - e.lineCount, n.columnCount);
    }
    static betweenPositions(e, n) {
      return e.lineNumber === n.lineNumber ? new C(0, n.column - e.column) : new C(n.lineNumber - e.lineNumber, n.column - 1);
    }
    static fromPosition(e) {
      return new C(e.lineNumber - 1, e.column - 1);
    }
    static ofRange(e) {
      return C.betweenPositions(e.getStartPosition(), e.getEndPosition());
    }
    static ofText(e) {
      let n = 0,
        r = 0;
      for (const i of e) i === `
` ? (n++, r = 0) : r++;
      return new C(n, r);
    }
    isZero() {
      return this.lineCount === 0 && this.columnCount === 0;
    }
    isLessThan(e) {
      return this.lineCount !== e.lineCount ? this.lineCount < e.lineCount : this.columnCount < e.columnCount;
    }
    isGreaterThan(e) {
      return this.lineCount !== e.lineCount ? this.lineCount > e.lineCount : this.columnCount > e.columnCount;
    }
    isGreaterThanOrEqualTo(e) {
      return this.lineCount !== e.lineCount ? this.lineCount > e.lineCount : this.columnCount >= e.columnCount;
    }
    equals(e) {
      return this.lineCount === e.lineCount && this.columnCount === e.columnCount;
    }
    compare(e) {
      return this.lineCount !== e.lineCount ? this.lineCount - e.lineCount : this.columnCount - e.columnCount;
    }
    add(e) {
      return e.lineCount === 0 ? new C(this.lineCount, this.columnCount + e.columnCount) : new C(this.lineCount + e.lineCount, e.columnCount);
    }
    createRange(e) {
      return this.lineCount === 0 ? new Range(e.lineNumber, e.column, e.lineNumber, e.column + this.columnCount) : new Range(e.lineNumber, e.column, e.lineNumber + this.lineCount, this.columnCount + 1);
    }
    toRange() {
      return new Range(1, 1, this.lineCount + 1, this.columnCount + 1);
    }
    toLineRange() {
      return LineRange.ofLength(1, this.lineCount + 1);
    }
    addToPosition(e) {
      return this.lineCount === 0 ? new Position(e.lineNumber, e.column + this.columnCount) : new Position(e.lineNumber + this.lineCount, this.columnCount + 1);
    }
    addToRange(e) {
      return Range.fromPositions(this.addToPosition(e.getStartPosition()), this.addToPosition(e.getEndPosition()));
    }
    toString() {
      return `${this.lineCount},${this.columnCount}`;
    }
  };
_TextLength.zero = new _TextLength(0, 0);