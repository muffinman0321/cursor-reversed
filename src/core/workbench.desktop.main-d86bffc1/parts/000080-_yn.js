function _yn(e, t) {
  const n = t.left;
  t.left = n.right, n.right !== yg && (n.right.parent = t), n.parent = t.parent, t.size_left -= n.size_left + (n.piece ? n.piece.length : 0), t.lf_left -= n.lf_left + (n.piece ? n.piece.lineFeedCnt : 0), t.parent === yg ? e.root = n : t === t.parent.right ? t.parent.right = n : t.parent.left = n, n.right = t, t.parent = n;
}
function Hwi(e, t) {
  let n, i;
  if (t.left === yg ? (i = t, n = i.right) : t.right === yg ? (i = t, n = i.left) : (i = Aas(t.right), n = i.right), i === e.root) {
    e.root = n, n.color = 0, t.detach(), Das(), e.root.parent = yg;
    return;
  }
  const r = i.color === 1;
  if (i === i.parent.left ? i.parent.left = n : i.parent.right = n, i === t ? (n.parent = i.parent, byn(e, n)) : (i.parent === t ? n.parent = i : n.parent = i.parent, byn(e, n), i.left = t.left, i.right = t.right, i.parent = t.parent, i.color = t.color, t === e.root ? e.root = i : t === t.parent.left ? t.parent.left = i : t.parent.right = i, i.left !== yg && (i.left.parent = i), i.right !== yg && (i.right.parent = i), i.size_left = t.size_left, i.lf_left = t.lf_left, byn(e, i)), t.detach(), n.parent.left === n) {
    const o = Ras(n),
      a = Mas(n);
    if (o !== n.parent.size_left || a !== n.parent.lf_left) {
      const c = o - n.parent.size_left,
        l = a - n.parent.lf_left;
      n.parent.size_left = o, n.parent.lf_left = a, K9e(e, n.parent, c, l);
    }
  }
  if (byn(e, n.parent), r) {
    Das();
    return;
  }
  let s;
  for (; n !== e.root && n.color === 0;) n === n.parent.left ? (s = n.parent.right, s.color === 1 && (s.color = 0, n.parent.color = 1, vyn(e, n.parent), s = n.parent.right), s.left.color === 0 && s.right.color === 0 ? (s.color = 1, n = n.parent) : (s.right.color === 0 && (s.left.color = 0, s.color = 1, _yn(e, s), s = n.parent.right), s.color = n.parent.color, n.parent.color = 0, s.right.color = 0, vyn(e, n.parent), n = e.root)) : (s = n.parent.left, s.color === 1 && (s.color = 0, n.parent.color = 1, _yn(e, n.parent), s = n.parent.left), s.left.color === 0 && s.right.color === 0 ? (s.color = 1, n = n.parent) : (s.left.color === 0 && (s.right.color = 0, s.color = 1, vyn(e, s), s = n.parent.left), s.color = n.parent.color, n.parent.color = 0, s.left.color = 0, _yn(e, n.parent), n = e.root));
  n.color = 0, Das();
}
function Szc(e, t) {
  for (byn(e, t); t !== e.root && t.parent.color === 1;) if (t.parent === t.parent.parent.left) {
    const n = t.parent.parent.right;
    n.color === 1 ? (t.parent.color = 0, n.color = 0, t.parent.parent.color = 1, t = t.parent.parent) : (t === t.parent.right && (t = t.parent, vyn(e, t)), t.parent.color = 0, t.parent.parent.color = 1, _yn(e, t.parent.parent));
  } else {
    const n = t.parent.parent.left;
    n.color === 1 ? (t.parent.color = 0, n.color = 0, t.parent.parent.color = 1, t = t.parent.parent) : (t === t.parent.left && (t = t.parent, _yn(e, t)), t.parent.color = 0, t.parent.parent.color = 1, vyn(e, t.parent.parent));
  }
  e.root.color = 0;
}
function K9e(e, t, n, i) {
  for (; t !== e.root && t !== yg;) t.parent.left === t && (t.parent.size_left += n, t.parent.lf_left += i), t = t.parent;
}
function byn(e, t) {
  let n = 0,
    i = 0;
  if (t !== e.root) {
    for (; t !== e.root && t === t.parent.right;) t = t.parent;
    if (t !== e.root) for (t = t.parent, n = Ras(t.left) - t.size_left, i = Mas(t.left) - t.lf_left, t.size_left += n, t.lf_left += i; t !== e.root && (n !== 0 || i !== 0);) t.parent.left === t && (t.parent.size_left += n, t.parent.lf_left += i), t = t.parent;
  }
}
var Wwi,
  yg,
  jWg = W({
    "rbTreeBase.js"() {
      "use strict";

      I(), Wwi = class {
        constructor(e, t) {
          this.piece = e, this.color = t, this.size_left = 0, this.lf_left = 0, this.parent = this, this.left = this, this.right = this;
        }
        next() {
          if (this.right !== yg) return Aas(this.right);
          let e = this;
          for (; e.parent !== yg && e.parent.left !== e;) e = e.parent;
          return e.parent === yg ? yg : e.parent;
        }
        prev() {
          if (this.left !== yg) return yzc(this.left);
          let e = this;
          for (; e.parent !== yg && e.parent.right !== e;) e = e.parent;
          return e.parent === yg ? yg : e.parent;
        }
        detach() {
          this.parent = null, this.left = null, this.right = null;
        }
      }, yg = new Wwi(null, 0), yg.parent = yg, yg.left = yg, yg.right = yg, yg.color = 0;
    }
  });
function Pas(e) {
  if (!e || e.length === 0) return !1;
  for (let t = 0, n = e.length; t < n; t++) {
    const i = e.charCodeAt(t);
    if (i === Cn.LineFeed) return !0;
    if (i === Cn.Backslash) {
      if (t++, t >= n) break;
      const r = e.charCodeAt(t);
      if (r === Cn.n || r === Cn.r || r === Cn.W) return !0;
    }
    if (i === Cn.OpenSquareBracket && t + 5 < n && e.charCodeAt(t + 1) === Cn.Backslash) {
      const r = e.charCodeAt(t + 2);
      if ((r === Cn.s || r === Cn.S || r === Cn.d || r === Cn.D) && e.charCodeAt(t + 3) === Cn.Backslash) {
        const s = e.charCodeAt(t + 4);
        if ((r === Cn.s && s === Cn.S || r === Cn.S && s === Cn.s || r === Cn.d && s === Cn.D || r === Cn.D && s === Cn.d) && e.charCodeAt(t + 5) === Cn.CloseSquareBracket) return !0;
      }
    }
  }
  return !1;
}
function fft(e, t, n) {
  if (!n) return new kBt(e, null);
  const i = [];
  for (let r = 0, s = t.length; r < s; r++) i[r] = t[r];
  return new kBt(e, i);
}
function VWg(e, t, n, i, r) {
  if (i === 0) return !0;
  const s = t.charCodeAt(i - 1);
  if (e.get(s) !== 0 || s === Cn.CarriageReturn || s === Cn.LineFeed) return !0;
  if (r > 0) {
    const o = t.charCodeAt(i);
    if (e.get(o) !== 0) return !0;
  }
  return !1;
}
function qWg(e, t, n, i, r) {
  if (i + r === n) return !0;
  const s = t.charCodeAt(i + r);
  if (e.get(s) !== 0 || s === Cn.CarriageReturn || s === Cn.LineFeed) return !0;
  if (r > 0) {
    const o = t.charCodeAt(i + r - 1);
    if (e.get(o) !== 0) return !0;
  }
  return !1;
}
function Las(e, t, n, i, r) {
  return VWg(e, t, n, i, r) && qWg(e, t, n, i, r);
}
var kzc,
  Sue,
  Nas,
  yyn,
  vft,
  Y9e = W({
    "textModelSearch.js"() {
      "use strict";

      I(), jy(), Ls(), obn(), ya(), rr(), Ab(), kzc = 999, Sue = class {
        constructor(e, t, n, i) {
          this.searchString = e, this.isRegex = t, this.matchCase = n, this.wordSeparators = i;
        }
        parseSearchRequest() {
          if (this.searchString === "") return null;
          let e;
          this.isRegex ? e = Pas(this.searchString) : e = this.searchString.indexOf(`
`) >= 0;
          let t = null;
          try {
            t = Yvn(this.searchString, this.isRegex, {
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
          return n && this.searchString.toLowerCase() !== this.searchString.toUpperCase() && (n = this.matchCase), new xqc(t, this.wordSeparators ? hue(this.wordSeparators, []) : null, n ? this.searchString : null);
        }
      }, Nas = class {
        constructor(e) {
          const t = [];
          let n = 0;
          for (let i = 0, r = e.length; i < r; i++) e.charCodeAt(i) === Cn.LineFeed && (t[n++] = i);
          this._lineFeedsOffsets = t;
        }
        findLineFeedCountBeforeOffset(e) {
          const t = this._lineFeedsOffsets;
          let n = 0,
            i = t.length - 1;
          if (i === -1 || e <= t[0]) return 0;
          for (; n < i;) {
            const r = n + ((i - n) / 2 >> 0);
            t[r] >= e ? i = r - 1 : t[r + 1] >= e ? (n = r, i = r) : n = r + 1;
          }
          return n + 1;
        }
      }, yyn = class {
        static findMatches(e, t, n, i, r) {
          const s = t.parseSearchRequest();
          return s ? s.regex.multiline ? this._doFindMatchesMultiline(e, n, new vft(s.wordSeparators, s.regex), i, r) : this._doFindMatchesLineByLine(e, n, s, i, r) : [];
        }
        static _getMultilineMatchRange(e, t, n, i, r, s) {
          let o,
            a = 0;
          i ? (a = i.findLineFeedCountBeforeOffset(r), o = t + r + a) : o = t + r;
          let c;
          if (i) {
            const p = i.findLineFeedCountBeforeOffset(r + s.length) - a;
            c = o + s.length + p;
          } else c = o + s.length;
          const l = e.getPositionAt(o),
            u = e.getPositionAt(c);
          return new _t(l.lineNumber, l.column, u.lineNumber, u.column);
        }
        static _doFindMatchesMultiline(e, t, n, i, r) {
          const s = e.getOffsetAt(t.getStartPosition()),
            o = e.getValueInRange(t, 1),
            a = e.getEOL() === `\r
` ? new Nas(o) : null,
            c = [];
          let l = 0,
            u;
          for (n.reset(0); u = n.next(o);) if (c[l++] = fft(this._getMultilineMatchRange(e, s, o, a, u.index, u[0]), u, i), l >= r) return c;
          return c;
        }
        static _doFindMatchesLineByLine(e, t, n, i, r) {
          const s = [];
          let o = 0;
          if (t.startLineNumber === t.endLineNumber) {
            const c = e.getLineContent(t.startLineNumber).substring(t.startColumn - 1, t.endColumn - 1);
            return o = this._findMatchesInLine(n, c, t.startLineNumber, t.startColumn - 1, o, s, i, r), s;
          }
          const a = e.getLineContent(t.startLineNumber).substring(t.startColumn - 1);
          o = this._findMatchesInLine(n, a, t.startLineNumber, t.startColumn - 1, o, s, i, r);
          for (let c = t.startLineNumber + 1; c < t.endLineNumber && o < r; c++) o = this._findMatchesInLine(n, e.getLineContent(c), c, 0, o, s, i, r);
          if (o < r) {
            const c = e.getLineContent(t.endLineNumber).substring(0, t.endColumn - 1);
            o = this._findMatchesInLine(n, c, t.endLineNumber, 0, o, s, i, r);
          }
          return s;
        }
        static _findMatchesInLine(e, t, n, i, r, s, o, a) {
          const c = e.wordSeparators;
          if (!o && e.simpleSearch) {
            const h = e.simpleSearch,
              p = h.length,
              g = t.length;
            let f = -p;
            for (; (f = t.indexOf(h, f + p)) !== -1;) if ((!c || Las(c, t, g, f, p)) && (s[r++] = new kBt(new _t(n, f + 1 + i, n, f + 1 + p + i), null), r >= a)) return r;
            return r;
          }
          const l = new vft(e.wordSeparators, e.regex);
          let u;
          l.reset(0);
          do if (u = l.next(t), u && (s[r++] = fft(new _t(n, u.index + 1 + i, n, u.index + 1 + u[0].length + i), u, o), r >= a)) return r; while (u);
          return r;
        }
        static findNextMatch(e, t, n, i) {
          const r = t.parseSearchRequest();
          if (!r) return null;
          const s = new vft(r.wordSeparators, r.regex);
          return r.regex.multiline ? this._doFindNextMatchMultiline(e, n, s, i) : this._doFindNextMatchLineByLine(e, n, s, i);
        }
        static _doFindNextMatchMultiline(e, t, n, i) {
          const r = new Yn(t.lineNumber, 1),
            s = e.getOffsetAt(r),
            o = e.getLineCount(),
            a = e.getValueInRange(new _t(r.lineNumber, r.column, o, e.getLineMaxColumn(o)), 1),
            c = e.getEOL() === `\r
` ? new Nas(a) : null;
          n.reset(t.column - 1);
          const l = n.next(a);
          return l ? fft(this._getMultilineMatchRange(e, s, a, c, l.index, l[0]), l, i) : t.lineNumber !== 1 || t.column !== 1 ? this._doFindNextMatchMultiline(e, new Yn(1, 1), n, i) : null;
        }
        static _doFindNextMatchLineByLine(e, t, n, i) {
          const r = e.getLineCount(),
            s = t.lineNumber,
            o = e.getLineContent(s),
            a = this._findFirstMatchInLine(n, o, s, t.column, i);
          if (a) return a;
          for (let c = 1; c <= r; c++) {
            const l = (s + c - 1) % r,
              u = e.getLineContent(l + 1),
              h = this._findFirstMatchInLine(n, u, l + 1, 1, i);
            if (h) return h;
          }
          return null;
        }
        static _findFirstMatchInLine(e, t, n, i, r) {
          e.reset(i - 1);
          const s = e.next(t);
          return s ? fft(new _t(n, s.index + 1, n, s.index + 1 + s[0].length), s, r) : null;
        }
        static findPreviousMatch(e, t, n, i) {
          const r = t.parseSearchRequest();
          if (!r) return null;
          const s = new vft(r.wordSeparators, r.regex);
          return r.regex.multiline ? this._doFindPreviousMatchMultiline(e, n, s, i) : this._doFindPreviousMatchLineByLine(e, n, s, i);
        }
        static _doFindPreviousMatchMultiline(e, t, n, i) {
          const r = this._doFindMatchesMultiline(e, new _t(1, 1, t.lineNumber, t.column), n, i, 10 * kzc);
          if (r.length > 0) return r[r.length - 1];
          const s = e.getLineCount();
          return t.lineNumber !== s || t.column !== e.getLineMaxColumn(s) ? this._doFindPreviousMatchMultiline(e, new Yn(s, e.getLineMaxColumn(s)), n, i) : null;
        }
        static _doFindPreviousMatchLineByLine(e, t, n, i) {
          const r = e.getLineCount(),
            s = t.lineNumber,
            o = e.getLineContent(s).substring(0, t.column - 1),
            a = this._findLastMatchInLine(n, o, s, i);
          if (a) return a;
          for (let c = 1; c <= r; c++) {
            const l = (r + s - c - 1) % r,
              u = e.getLineContent(l + 1),
              h = this._findLastMatchInLine(n, u, l + 1, i);
            if (h) return h;
          }
          return null;
        }
        static _findLastMatchInLine(e, t, n, i) {
          let r = null,
            s;
          for (e.reset(0); s = e.next(t);) r = fft(new _t(n, s.index + 1, n, s.index + 1 + s[0].length), s, i);
          return r;
        }
      }, vft = class {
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
                Syi(e, t, this._searchRegex.lastIndex) > 65535 ? this._searchRegex.lastIndex += 2 : this._searchRegex.lastIndex += 1;
                continue;
              }
              return null;
            }
            if (this._prevMatchStartIndex = i, this._prevMatchLength = r, !this._wordSeparators || Las(this._wordSeparators, e, t, i, r)) return n;
          } while (n);
          return null;
        }
      };
    }
  });
function wzc(e) {
  let t;
  return e[e.length - 1] < 65536 ? t = new Uint16Array(e.length) : t = new Uint32Array(e.length), t.set(e, 0), t;
}
function X9e(e, t = !0) {
  const n = [0];
  let i = 1;
  for (let r = 0, s = e.length; r < s; r++) {
    const o = e.charCodeAt(r);
    o === Cn.CarriageReturn ? r + 1 < s && e.charCodeAt(r + 1) === Cn.LineFeed ? (n[i++] = r + 2, r++) : n[i++] = r + 1 : o === Cn.LineFeed && (n[i++] = r + 1);
  }
  return t ? wzc(n) : n;
}
function zWg(e, t) {
  e.length = 0, e[0] = 0;
  let n = 1,
    i = 0,
    r = 0,
    s = 0,
    o = !0;
  for (let c = 0, l = t.length; c < l; c++) {
    const u = t.charCodeAt(c);
    u === Cn.CarriageReturn ? c + 1 < l && t.charCodeAt(c + 1) === Cn.LineFeed ? (s++, e[n++] = c + 2, c++) : (i++, e[n++] = c + 1) : u === Cn.LineFeed ? (r++, e[n++] = c + 1) : o && u !== Cn.Tab && (u < 32 || u > 126) && (o = !1);
  }
  const a = new Czc(wzc(e), i, r, s, o);
  return e.length = 0, a;
}