function dli(t, e) {
  const n = e.left;
  e.left = n.right, n.right !== Nv && (n.right.parent = e), n.parent = e.parent, e.size_left -= n.size_left + (n.piece ? n.piece.length : 0), e.lf_left -= n.lf_left + (n.piece ? n.piece.lineFeedCnt : 0), e.parent === Nv ? t.root = n : e === e.parent.right ? e.parent.right = n : e.parent.left = n, n.right = e, e.parent = n;
}
function gAr(t, e) {
  let n, i;
  if (e.left === Nv ? (i = e, n = i.right) : e.right === Nv ? (i = e, n = i.left) : (i = lXo(e.right), n = i.right), i === t.root) {
    t.root = n, n.color = 0, e.detach(), dXo(), t.root.parent = Nv;
    return;
  }
  const r = i.color === 1;
  if (i === i.parent.left ? i.parent.left = n : i.parent.right = n, i === e ? (n.parent = i.parent, hli(t, n)) : (i.parent === e ? n.parent = i : n.parent = i.parent, hli(t, n), i.left = e.left, i.right = e.right, i.parent = e.parent, i.color = e.color, e === t.root ? t.root = i : e === e.parent.left ? e.parent.left = i : e.parent.right = i, i.left !== Nv && (i.left.parent = i), i.right !== Nv && (i.right.parent = i), i.size_left = e.size_left, i.lf_left = e.lf_left, hli(t, i)), e.detach(), n.parent.left === n) {
    const o = cXo(n),
      a = uXo(n);
    if (o !== n.parent.size_left || a !== n.parent.lf_left) {
      const l = o - n.parent.size_left,
        c = a - n.parent.lf_left;
      n.parent.size_left = o, n.parent.lf_left = a, wnt(t, n.parent, l, c);
    }
  }
  if (hli(t, n.parent), r) {
    dXo();
    return;
  }
  let s;
  for (; n !== t.root && n.color === 0;) n === n.parent.left ? (s = n.parent.right, s.color === 1 && (s.color = 0, n.parent.color = 1, uli(t, n.parent), s = n.parent.right), s.left.color === 0 && s.right.color === 0 ? (s.color = 1, n = n.parent) : (s.right.color === 0 && (s.left.color = 0, s.color = 1, dli(t, s), s = n.parent.right), s.color = n.parent.color, n.parent.color = 0, s.right.color = 0, uli(t, n.parent), n = t.root)) : (s = n.parent.left, s.color === 1 && (s.color = 0, n.parent.color = 1, dli(t, n.parent), s = n.parent.left), s.left.color === 0 && s.right.color === 0 ? (s.color = 1, n = n.parent) : (s.left.color === 0 && (s.right.color = 0, s.color = 1, uli(t, s), s = n.parent.left), s.color = n.parent.color, n.parent.color = 0, s.left.color = 0, dli(t, n.parent), n = t.root));
  n.color = 0, dXo();
}
function Dnh(t, e) {
  for (hli(t, e); e !== t.root && e.parent.color === 1;) if (e.parent === e.parent.parent.left) {
    const n = e.parent.parent.right;
    n.color === 1 ? (e.parent.color = 0, n.color = 0, e.parent.parent.color = 1, e = e.parent.parent) : (e === e.parent.right && (e = e.parent, uli(t, e)), e.parent.color = 0, e.parent.parent.color = 1, dli(t, e.parent.parent));
  } else {
    const n = e.parent.parent.left;
    n.color === 1 ? (e.parent.color = 0, n.color = 0, e.parent.parent.color = 1, e = e.parent.parent) : (e === e.parent.left && (e = e.parent, dli(t, e)), e.parent.color = 0, e.parent.parent.color = 1, uli(t, e.parent.parent));
  }
  t.root.color = 0;
}
function wnt(t, e, n, i) {
  for (; e !== t.root && e !== Nv;) e.parent.left === e && (e.parent.size_left += n, e.parent.lf_left += i), e = e.parent;
}
function hli(t, e) {
  let n = 0,
    i = 0;
  if (e !== t.root) {
    for (; e !== t.root && e === e.parent.right;) e = e.parent;
    if (e !== t.root) for (e = e.parent, n = cXo(e.left) - e.size_left, i = uXo(e.left) - e.lf_left, e.size_left += n, e.lf_left += i; e !== t.root && (n !== 0 || i !== 0);) e.parent.left === e && (e.parent.size_left += n, e.parent.lf_left += i), e = e.parent;
  }
}
var vAr,
  Nv,
  lh1 = L({
    "rbTreeBase.js"() {
      "use strict";

      E(), vAr = class {
        constructor(t, e) {
          this.piece = t, this.color = e, this.size_left = 0, this.lf_left = 0, this.parent = this, this.left = this, this.right = this;
        }
        next() {
          if (this.right !== Nv) return lXo(this.right);
          let t = this;
          for (; t.parent !== Nv && t.parent.left !== t;) t = t.parent;
          return t.parent === Nv ? Nv : t.parent;
        }
        prev() {
          if (this.left !== Nv) return Mnh(this.left);
          let t = this;
          for (; t.parent !== Nv && t.parent.right !== t;) t = t.parent;
          return t.parent === Nv ? Nv : t.parent;
        }
        detach() {
          this.parent = null, this.left = null, this.right = null;
        }
      }, Nv = new vAr(null, 0), Nv.parent = Nv, Nv.left = Nv, Nv.right = Nv, Nv.color = 0;
    }
  });
function hXo(t) {
  if (!t || t.length === 0) return !1;
  for (let e = 0, n = t.length; e < n; e++) {
    const i = t.charCodeAt(e);
    if (i === li.LineFeed) return !0;
    if (i === li.Backslash) {
      if (e++, e >= n) break;
      const r = t.charCodeAt(e);
      if (r === li.n || r === li.r || r === li.W) return !0;
    }
    if (i === li.OpenSquareBracket && e + 5 < n && t.charCodeAt(e + 1) === li.Backslash) {
      const r = t.charCodeAt(e + 2);
      if ((r === li.s || r === li.S || r === li.d || r === li.D) && t.charCodeAt(e + 3) === li.Backslash) {
        const s = t.charCodeAt(e + 4);
        if ((r === li.s && s === li.S || r === li.S && s === li.s || r === li.d && s === li.D || r === li.D && s === li.d) && t.charCodeAt(e + 5) === li.CloseSquareBracket) return !0;
      }
    }
  }
  return !1;
}
function K7t(t, e, n) {
  if (!n) return new b_n(t, null);
  const i = [];
  for (let r = 0, s = e.length; r < s; r++) i[r] = e[r];
  return new b_n(t, i);
}
function ch1(t, e, n, i, r) {
  if (i === 0) return !0;
  const s = e.charCodeAt(i - 1);
  if (t.get(s) !== 0 || s === li.CarriageReturn || s === li.LineFeed) return !0;
  if (r > 0) {
    const o = e.charCodeAt(i);
    if (t.get(o) !== 0) return !0;
  }
  return !1;
}
function uh1(t, e, n, i, r) {
  if (i + r === n) return !0;
  const s = e.charCodeAt(i + r);
  if (t.get(s) !== 0 || s === li.CarriageReturn || s === li.LineFeed) return !0;
  if (r > 0) {
    const o = e.charCodeAt(i + r - 1);
    if (t.get(o) !== 0) return !0;
  }
  return !1;
}
function pXo(t, e, n, i, r) {
  return ch1(t, e, n, i, r) && uh1(t, e, n, i, r);
}
var Nnh,
  nRe,
  mXo,
  pli,
  Y7t,
  m1t = L({
    "textModelSearch.js"() {
      "use strict";

      E(), T0(), Da(), cai(), qc(), Js(), Jw(), Nnh = 999, nRe = class {
        constructor(t, e, n, i) {
          this.searchString = t, this.isRegex = e, this.matchCase = n, this.wordSeparators = i;
        }
        parseSearchRequest() {
          if (this.searchString === "") return null;
          let t;
          this.isRegex ? t = hXo(this.searchString) : t = this.searchString.indexOf(`
`) >= 0;
          let e = null;
          try {
            e = iyr(this.searchString, this.isRegex, {
              matchCase: this.matchCase,
              wholeWord: !1,
              multiline: t,
              global: !0,
              unicode: !0
            });
          } catch {
            return null;
          }
          if (!e) return null;
          let n = !this.isRegex && !t;
          return n && this.searchString.toLowerCase() !== this.searchString.toUpperCase() && (n = this.matchCase), new $th(e, this.wordSeparators ? a0e(this.wordSeparators, []) : null, n ? this.searchString : null);
        }
      }, mXo = class {
        constructor(t) {
          const e = [];
          let n = 0;
          for (let i = 0, r = t.length; i < r; i++) t.charCodeAt(i) === li.LineFeed && (e[n++] = i);
          this._lineFeedsOffsets = e;
        }
        findLineFeedCountBeforeOffset(t) {
          const e = this._lineFeedsOffsets;
          let n = 0,
            i = e.length - 1;
          if (i === -1 || t <= e[0]) return 0;
          for (; n < i;) {
            const r = n + ((i - n) / 2 >> 0);
            e[r] >= t ? i = r - 1 : e[r + 1] >= t ? (n = r, i = r) : n = r + 1;
          }
          return n + 1;
        }
      }, pli = class {
        static findMatches(t, e, n, i, r) {
          const s = e.parseSearchRequest();
          return s ? s.regex.multiline ? this._doFindMatchesMultiline(t, n, new Y7t(s.wordSeparators, s.regex), i, r) : this._doFindMatchesLineByLine(t, n, s, i, r) : [];
        }
        static _getMultilineMatchRange(t, e, n, i, r, s) {
          let o,
            a = 0;
          i ? (a = i.findLineFeedCountBeforeOffset(r), o = e + r + a) : o = e + r;
          let l;
          if (i) {
            const h = i.findLineFeedCountBeforeOffset(r + s.length) - a;
            l = o + s.length + h;
          } else l = o + s.length;
          const c = t.getPositionAt(o),
            u = t.getPositionAt(l);
          return new zt(c.lineNumber, c.column, u.lineNumber, u.column);
        }
        static _doFindMatchesMultiline(t, e, n, i, r) {
          const s = t.getOffsetAt(e.getStartPosition()),
            o = t.getValueInRange(e, 1),
            a = t.getEOL() === `\r
` ? new mXo(o) : null,
            l = [];
          let c = 0,
            u;
          for (n.reset(0); u = n.next(o);) if (l[c++] = K7t(this._getMultilineMatchRange(t, s, o, a, u.index, u[0]), u, i), c >= r) return l;
          return l;
        }
        static _doFindMatchesLineByLine(t, e, n, i, r) {
          const s = [];
          let o = 0;
          if (e.startLineNumber === e.endLineNumber) {
            const l = t.getLineContent(e.startLineNumber).substring(e.startColumn - 1, e.endColumn - 1);
            return o = this._findMatchesInLine(n, l, e.startLineNumber, e.startColumn - 1, o, s, i, r), s;
          }
          const a = t.getLineContent(e.startLineNumber).substring(e.startColumn - 1);
          o = this._findMatchesInLine(n, a, e.startLineNumber, e.startColumn - 1, o, s, i, r);
          for (let l = e.startLineNumber + 1; l < e.endLineNumber && o < r; l++) o = this._findMatchesInLine(n, t.getLineContent(l), l, 0, o, s, i, r);
          if (o < r) {
            const l = t.getLineContent(e.endLineNumber).substring(0, e.endColumn - 1);
            o = this._findMatchesInLine(n, l, e.endLineNumber, 0, o, s, i, r);
          }
          return s;
        }
        static _findMatchesInLine(t, e, n, i, r, s, o, a) {
          const l = t.wordSeparators;
          if (!o && t.simpleSearch) {
            const d = t.simpleSearch,
              h = d.length,
              p = e.length;
            let f = -h;
            for (; (f = e.indexOf(d, f + h)) !== -1;) if ((!l || pXo(l, e, p, f, h)) && (s[r++] = new b_n(new zt(n, f + 1 + i, n, f + 1 + h + i), null), r >= a)) return r;
            return r;
          }
          const c = new Y7t(t.wordSeparators, t.regex);
          let u;
          c.reset(0);
          do if (u = c.next(e), u && (s[r++] = K7t(new zt(n, u.index + 1 + i, n, u.index + 1 + u[0].length + i), u, o), r >= a)) return r; while (u);
          return r;
        }
        static findNextMatch(t, e, n, i) {
          const r = e.parseSearchRequest();
          if (!r) return null;
          const s = new Y7t(r.wordSeparators, r.regex);
          return r.regex.multiline ? this._doFindNextMatchMultiline(t, n, s, i) : this._doFindNextMatchLineByLine(t, n, s, i);
        }
        static _doFindNextMatchMultiline(t, e, n, i) {
          const r = new rr(e.lineNumber, 1),
            s = t.getOffsetAt(r),
            o = t.getLineCount(),
            a = t.getValueInRange(new zt(r.lineNumber, r.column, o, t.getLineMaxColumn(o)), 1),
            l = t.getEOL() === `\r
` ? new mXo(a) : null;
          n.reset(e.column - 1);
          const c = n.next(a);
          return c ? K7t(this._getMultilineMatchRange(t, s, a, l, c.index, c[0]), c, i) : e.lineNumber !== 1 || e.column !== 1 ? this._doFindNextMatchMultiline(t, new rr(1, 1), n, i) : null;
        }
        static _doFindNextMatchLineByLine(t, e, n, i) {
          const r = t.getLineCount(),
            s = e.lineNumber,
            o = t.getLineContent(s),
            a = this._findFirstMatchInLine(n, o, s, e.column, i);
          if (a) return a;
          for (let l = 1; l <= r; l++) {
            const c = (s + l - 1) % r,
              u = t.getLineContent(c + 1),
              d = this._findFirstMatchInLine(n, u, c + 1, 1, i);
            if (d) return d;
          }
          return null;
        }
        static _findFirstMatchInLine(t, e, n, i, r) {
          t.reset(i - 1);
          const s = t.next(e);
          return s ? K7t(new zt(n, s.index + 1, n, s.index + 1 + s[0].length), s, r) : null;
        }
        static findPreviousMatch(t, e, n, i) {
          const r = e.parseSearchRequest();
          if (!r) return null;
          const s = new Y7t(r.wordSeparators, r.regex);
          return r.regex.multiline ? this._doFindPreviousMatchMultiline(t, n, s, i) : this._doFindPreviousMatchLineByLine(t, n, s, i);
        }
        static _doFindPreviousMatchMultiline(t, e, n, i) {
          const r = this._doFindMatchesMultiline(t, new zt(1, 1, e.lineNumber, e.column), n, i, 10 * Nnh);
          if (r.length > 0) return r[r.length - 1];
          const s = t.getLineCount();
          return e.lineNumber !== s || e.column !== t.getLineMaxColumn(s) ? this._doFindPreviousMatchMultiline(t, new rr(s, t.getLineMaxColumn(s)), n, i) : null;
        }
        static _doFindPreviousMatchLineByLine(t, e, n, i) {
          const r = t.getLineCount(),
            s = e.lineNumber,
            o = t.getLineContent(s).substring(0, e.column - 1),
            a = this._findLastMatchInLine(n, o, s, i);
          if (a) return a;
          for (let l = 1; l <= r; l++) {
            const c = (r + s - l - 1) % r,
              u = t.getLineContent(c + 1),
              d = this._findLastMatchInLine(n, u, c + 1, i);
            if (d) return d;
          }
          return null;
        }
        static _findLastMatchInLine(t, e, n, i) {
          let r = null,
            s;
          for (t.reset(0); s = t.next(e);) r = K7t(new zt(n, s.index + 1, n, s.index + 1 + s[0].length), s, i);
          return r;
        }
      }, Y7t = class {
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
            const i = n.index,
              r = n[0].length;
            if (i === this._prevMatchStartIndex && r === this._prevMatchLength) {
              if (r === 0) {
                oyr(t, e, this._searchRegex.lastIndex) > 65535 ? this._searchRegex.lastIndex += 2 : this._searchRegex.lastIndex += 1;
                continue;
              }
              return null;
            }
            if (this._prevMatchStartIndex = i, this._prevMatchLength = r, !this._wordSeparators || pXo(this._wordSeparators, t, e, i, r)) return n;
          } while (n);
          return null;
        }
      };
    }
  });
function Lnh(t) {
  let e;
  return t[t.length - 1] < 65536 ? e = new Uint16Array(t.length) : e = new Uint32Array(t.length), e.set(t, 0), e;
}
function Cnt(t, e = !0) {
  const n = [0];
  let i = 1;
  for (let r = 0, s = t.length; r < s; r++) {
    const o = t.charCodeAt(r);
    o === li.CarriageReturn ? r + 1 < s && t.charCodeAt(r + 1) === li.LineFeed ? (n[i++] = r + 2, r++) : n[i++] = r + 1 : o === li.LineFeed && (n[i++] = r + 1);
  }
  return e ? Lnh(n) : n;
}
function dh1(t, e) {
  t.length = 0, t[0] = 0;
  let n = 1,
    i = 0,
    r = 0,
    s = 0,
    o = !0;
  for (let l = 0, c = e.length; l < c; l++) {
    const u = e.charCodeAt(l);
    u === li.CarriageReturn ? l + 1 < c && e.charCodeAt(l + 1) === li.LineFeed ? (s++, t[n++] = l + 2, l++) : (i++, t[n++] = l + 1) : u === li.LineFeed ? (r++, t[n++] = l + 1) : o && u !== li.Tab && (u < 32 || u > 126) && (o = !1);
  }
  const a = new Onh(Lnh(t), i, r, s, o);
  return t.length = 0, a;
}