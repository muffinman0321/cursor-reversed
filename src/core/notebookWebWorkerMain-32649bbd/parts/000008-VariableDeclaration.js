var CharacterClassifier = class Ae {
    constructor(t) {
      const n = toUint8(t);
      this._defaultValue = n, this._asciiMap = Ae._createAsciiMap(n), this._map = new Map();
    }
    static _createAsciiMap(t) {
      const n = new Uint8Array(256);
      return n.fill(t), n;
    }
    set(t, n) {
      const i = toUint8(n);
      t >= 0 && t < 256 ? this._asciiMap[t] = i : this._map.set(t, i);
    }
    get(t) {
      return t >= 0 && t < 256 ? this._asciiMap[t] : this._map.get(t) || this._defaultValue;
    }
    clear() {
      this._asciiMap.fill(this._defaultValue), this._map.clear();
    }
  },
  WordCharacterClassifier = class extends CharacterClassifier {
    constructor(e, t) {
      super(0), this._segmenter = null, this._cachedLine = null, this._cachedSegments = [], this.intlSegmenterLocales = t, this.intlSegmenterLocales.length > 0 ? this._segmenter = safeIntl.Segmenter(this.intlSegmenterLocales, {
        granularity: "word"
      }) : this._segmenter = null;
      for (let n = 0, i = e.length; n < i; n++) this.set(e.charCodeAt(n), 2);
      this.set(CharCode.Space, 1), this.set(CharCode.Tab, 1);
    }
    findPrevIntlWordBeforeOrAtOffset(e, t) {
      let n = null;
      for (const i of this._getIntlSegmenterWordsOnLine(e)) {
        if (i.index > t) break;
        n = i;
      }
      return n;
    }
    findNextIntlWordAtOrAfterOffset(e, t) {
      for (const n of this._getIntlSegmenterWordsOnLine(e)) if (!(n.index < t)) return n;
      return null;
    }
    _getIntlSegmenterWordsOnLine(e) {
      return this._segmenter ? this._cachedLine === e ? this._cachedSegments : (this._cachedLine = e, this._cachedSegments = this._filterWordSegments(this._segmenter.segment(e)), this._cachedSegments) : [];
    }
    _filterWordSegments(e) {
      const t = [];
      for (const n of e) this._isWordLike(n) && t.push(n);
      return t;
    }
    _isWordLike(e) {
      return !!e.isWordLike;
    }
  },
  wordClassifierCache = new LRUCache(10);
function getMapForWordSeparators(e, t) {
  const n = `${e}/${t.join(",")}`;
  let i = wordClassifierCache.get(n);
  return i || (i = new WordCharacterClassifier(e, t), wordClassifierCache.set(n, i)), i;
}
var SearchParams = class {
  constructor(e, t, n, i) {
    this.searchString = e, this.isRegex = t, this.matchCase = n, this.wordSeparators = i;
  }
  parseSearchRequest() {
    if (this.searchString === "") return null;
    let e;
    this.isRegex ? e = isMultilineRegexSource(this.searchString) : e = this.searchString.indexOf(`
`) >= 0;
    let t = null;
    try {
      t = createRegExp(this.searchString, this.isRegex, {
        matchCase: this.matchCase,
        wholeWord: !1,
        multiline: e,
        global: !0,
        unicode: !0
      });
    } catch {
      return null;
    }
    if (!t) return null;
    let n = !this.isRegex && !e;
    return n && this.searchString.toLowerCase() !== this.searchString.toUpperCase() && (n = this.matchCase), new SearchData(t, this.wordSeparators ? getMapForWordSeparators(this.wordSeparators, []) : null, n ? this.searchString : null);
  }
};
function isMultilineRegexSource(e) {
  if (!e || e.length === 0) return !1;
  for (let t = 0, n = e.length; t < n; t++) {
    const i = e.charCodeAt(t);
    if (i === CharCode.LineFeed) return !0;
    if (i === CharCode.Backslash) {
      if (t++, t >= n) break;
      const r = e.charCodeAt(t);
      if (r === CharCode.n || r === CharCode.r || r === CharCode.W) return !0;
    }
    if (i === CharCode.OpenSquareBracket && t + 5 < n && e.charCodeAt(t + 1) === CharCode.Backslash) {
      const r = e.charCodeAt(t + 2);
      if ((r === CharCode.s || r === CharCode.S || r === CharCode.d || r === CharCode.D) && e.charCodeAt(t + 3) === CharCode.Backslash) {
        const s = e.charCodeAt(t + 4);
        if ((r === CharCode.s && s === CharCode.S || r === CharCode.S && s === CharCode.s || r === CharCode.d && s === CharCode.D || r === CharCode.D && s === CharCode.d) && e.charCodeAt(t + 5) === CharCode.CloseSquareBracket) return !0;
      }
    }
  }
  return !1;
}
function createFindMatch(e, t, n) {
  if (!n) return new FindMatch(e, null);
  const i = [];
  for (let r = 0, s = t.length; r < s; r++) i[r] = t[r];
  return new FindMatch(e, i);
}
function leftIsWordBounday(e, t, n, i, r) {
  if (i === 0) return !0;
  const s = t.charCodeAt(i - 1);
  if (e.get(s) !== 0 || s === CharCode.CarriageReturn || s === CharCode.LineFeed) return !0;
  if (r > 0) {
    const o = t.charCodeAt(i);
    if (e.get(o) !== 0) return !0;
  }
  return !1;
}
function rightIsWordBounday(e, t, n, i, r) {
  if (i + r === n) return !0;
  const s = t.charCodeAt(i + r);
  if (e.get(s) !== 0 || s === CharCode.CarriageReturn || s === CharCode.LineFeed) return !0;
  if (r > 0) {
    const o = t.charCodeAt(i + r - 1);
    if (e.get(o) !== 0) return !0;
  }
  return !1;
}
function isValidMatch(e, t, n, i, r) {
  return leftIsWordBounday(e, t, n, i, r) && rightIsWordBounday(e, t, n, i, r);
}
var Searcher = class {
    constructor(e, t) {
      this._wordSeparators = e, this._searchRegex = t, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
    }
    reset(e) {
      this._searchRegex.lastIndex = e, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
    }
    next(e) {
      const t = e.length;
      let n;
      do {
        if (this._prevMatchStartIndex + this._prevMatchLength === t || (n = this._searchRegex.exec(e), !n)) return null;
        const i = n.index,
          r = n[0].length;
        if (i === this._prevMatchStartIndex && r === this._prevMatchLength) {
          if (r === 0) {
            getNextCodePoint(e, t, this._searchRegex.lastIndex) > 65535 ? this._searchRegex.lastIndex += 2 : this._searchRegex.lastIndex += 1;
            continue;
          }
          return null;
        }
        if (this._prevMatchStartIndex = i, this._prevMatchLength = r, !this._wordSeparators || isValidMatch(this._wordSeparators, e, t, i, r)) return n;
      } while (n);
      return null;
    }
  },
  AverageBufferSize = 65535;
function createUintArray(e) {
  let t;
  return e[e.length - 1] < 65536 ? t = new Uint16Array(e.length) : t = new Uint32Array(e.length), t.set(e, 0), t;
}
var LineStarts = class {
  constructor(e, t, n, i, r) {
    this.lineStarts = e, this.cr = t, this.lf = n, this.crlf = i, this.isBasicASCII = r;
  }
};
function createLineStartsFast(e, t = !0) {
  const n = [0];
  let i = 1;
  for (let r = 0, s = e.length; r < s; r++) {
    const o = e.charCodeAt(r);
    o === CharCode.CarriageReturn ? r + 1 < s && e.charCodeAt(r + 1) === CharCode.LineFeed ? (n[i++] = r + 2, r++) : n[i++] = r + 1 : o === CharCode.LineFeed && (n[i++] = r + 1);
  }
  return t ? createUintArray(n) : n;
}
function createLineStarts(e, t) {
  e.length = 0, e[0] = 0;
  let n = 1,
    i = 0,
    r = 0,
    s = 0,
    o = !0;
  for (let a = 0, u = t.length; a < u; a++) {
    const f = t.charCodeAt(a);
    f === CharCode.CarriageReturn ? a + 1 < u && t.charCodeAt(a + 1) === CharCode.LineFeed ? (s++, e[n++] = a + 2, a++) : (i++, e[n++] = a + 1) : f === CharCode.LineFeed ? (r++, e[n++] = a + 1) : o && f !== CharCode.Tab && (f < 32 || f > 126) && (o = !1);
  }
  const l = new LineStarts(createUintArray(e), i, r, s, o);
  return e.length = 0, l;
}