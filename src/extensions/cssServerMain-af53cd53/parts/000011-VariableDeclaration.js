var d,
  ao,
  ro,
  Xb,
  Zb,
  so,
  Qb,
  eg,
  os,
  ls,
  U2,
  B2,
  cs,
  V2,
  Bn,
  tg,
  H2,
  Fh,
  lg,
  cg,
  G2,
  K2,
  J2,
  Y2,
  X2,
  Ch,
  ng,
  rr,
  sr,
  ds,
  ig,
  rg,
  xh,
  Ah,
  Z2,
  Q2,
  eS,
  tS,
  nS,
  iS,
  rS,
  sg,
  ag,
  sS,
  og,
  Zt,
  Se,
  Dt,
  Vn = Z(() => {
    "use strict";

    (function (t) {
      t[t.Ident = 0] = "Ident", t[t.AtKeyword = 1] = "AtKeyword", t[t.String = 2] = "String", t[t.BadString = 3] = "BadString", t[t.UnquotedString = 4] = "UnquotedString", t[t.Hash = 5] = "Hash", t[t.Num = 6] = "Num", t[t.Percentage = 7] = "Percentage", t[t.Dimension = 8] = "Dimension", t[t.UnicodeRange = 9] = "UnicodeRange", t[t.CDO = 10] = "CDO", t[t.CDC = 11] = "CDC", t[t.Colon = 12] = "Colon", t[t.SemiColon = 13] = "SemiColon", t[t.CurlyL = 14] = "CurlyL", t[t.CurlyR = 15] = "CurlyR", t[t.ParenthesisL = 16] = "ParenthesisL", t[t.ParenthesisR = 17] = "ParenthesisR", t[t.BracketL = 18] = "BracketL", t[t.BracketR = 19] = "BracketR", t[t.Whitespace = 20] = "Whitespace", t[t.Includes = 21] = "Includes", t[t.Dashmatch = 22] = "Dashmatch", t[t.SubstringOperator = 23] = "SubstringOperator", t[t.PrefixOperator = 24] = "PrefixOperator", t[t.SuffixOperator = 25] = "SuffixOperator", t[t.Delim = 26] = "Delim", t[t.EMS = 27] = "EMS", t[t.EXS = 28] = "EXS", t[t.Length = 29] = "Length", t[t.Angle = 30] = "Angle", t[t.Time = 31] = "Time", t[t.Freq = 32] = "Freq", t[t.Exclamation = 33] = "Exclamation", t[t.Resolution = 34] = "Resolution", t[t.Comma = 35] = "Comma", t[t.Charset = 36] = "Charset", t[t.EscapedJavaScript = 37] = "EscapedJavaScript", t[t.BadEscapedJavaScript = 38] = "BadEscapedJavaScript", t[t.Comment = 39] = "Comment", t[t.SingleLineComment = 40] = "SingleLineComment", t[t.EOF = 41] = "EOF", t[t.ContainerQueryLength = 42] = "ContainerQueryLength", t[t.CustomToken = 43] = "CustomToken";
    })(d || (d = {}));
    ao = class {
      constructor(e) {
        this.source = e, this.len = e.length, this.position = 0;
      }
      substring(e, n = this.position) {
        return this.source.substring(e, n);
      }
      eos() {
        return this.len <= this.position;
      }
      pos() {
        return this.position;
      }
      goBackTo(e) {
        this.position = e;
      }
      goBack(e) {
        this.position -= e;
      }
      advance(e) {
        this.position += e;
      }
      nextChar() {
        return this.source.charCodeAt(this.position++) || 0;
      }
      peekChar(e = 0) {
        return this.source.charCodeAt(this.position + e) || 0;
      }
      lookbackChar(e = 0) {
        return this.source.charCodeAt(this.position - e) || 0;
      }
      advanceIfChar(e) {
        return e === this.source.charCodeAt(this.position) ? (this.position++, !0) : !1;
      }
      advanceIfChars(e) {
        if (this.position + e.length > this.source.length) return !1;
        let n = 0;
        for (; n < e.length; n++) if (this.source.charCodeAt(this.position + n) !== e[n]) return !1;
        return this.advance(n), !0;
      }
      advanceWhileChar(e) {
        let n = this.position;
        for (; this.position < this.len && e(this.source.charCodeAt(this.position));) this.position++;
        return this.position - n;
      }
    }, ro = 97, Xb = 102, Zb = 122, so = 65, Qb = 70, eg = 90, os = 48, ls = 57, U2 = 126, B2 = 94, cs = 61, V2 = 124, Bn = 45, tg = 95, H2 = 37, Fh = 42, lg = 40, cg = 41, G2 = 60, K2 = 62, J2 = 64, Y2 = 35, X2 = 36, Ch = 92, ng = 47, rr = 10, sr = 13, ds = 12, ig = 34, rg = 39, xh = 32, Ah = 9, Z2 = 59, Q2 = 58, eS = 123, tS = 125, nS = 91, iS = 93, rS = 44, sg = 46, ag = 33, sS = 63, og = 43, Zt = {};
    Zt[Z2] = d.SemiColon;
    Zt[Q2] = d.Colon;
    Zt[eS] = d.CurlyL;
    Zt[tS] = d.CurlyR;
    Zt[iS] = d.BracketR;
    Zt[nS] = d.BracketL;
    Zt[lg] = d.ParenthesisL;
    Zt[cg] = d.ParenthesisR;
    Zt[rS] = d.Comma;
    Se = {};
    Se.em = d.EMS;
    Se.ex = d.EXS;
    Se.px = d.Length;
    Se.cm = d.Length;
    Se.mm = d.Length;
    Se.in = d.Length;
    Se.pt = d.Length;
    Se.pc = d.Length;
    Se.deg = d.Angle;
    Se.rad = d.Angle;
    Se.grad = d.Angle;
    Se.ms = d.Time;
    Se.s = d.Time;
    Se.hz = d.Freq;
    Se.khz = d.Freq;
    Se["%"] = d.Percentage;
    Se.fr = d.Percentage;
    Se.dpi = d.Resolution;
    Se.dpcm = d.Resolution;
    Se.cqw = d.ContainerQueryLength;
    Se.cqh = d.ContainerQueryLength;
    Se.cqi = d.ContainerQueryLength;
    Se.cqb = d.ContainerQueryLength;
    Se.cqmin = d.ContainerQueryLength;
    Se.cqmax = d.ContainerQueryLength;
    Dt = class {
      constructor() {
        this.stream = new ao(""), this.ignoreComment = !0, this.ignoreWhitespace = !0, this.inURL = !1;
      }
      setSource(e) {
        this.stream = new ao(e);
      }
      finishToken(e, n, i) {
        return {
          offset: e,
          len: this.stream.pos() - e,
          type: n,
          text: i || this.stream.substring(e)
        };
      }
      substring(e, n) {
        return this.stream.substring(e, e + n);
      }
      pos() {
        return this.stream.pos();
      }
      goBackTo(e) {
        this.stream.goBackTo(e);
      }
      scanUnquotedString() {
        let e = this.stream.pos(),
          n = [];
        return this._unquotedString(n) ? this.finishToken(e, d.UnquotedString, n.join("")) : null;
      }
      scan() {
        let e = this.trivia();
        if (e !== null) return e;
        let n = this.stream.pos();
        return this.stream.eos() ? this.finishToken(n, d.EOF) : this.scanNext(n);
      }
      tryScanUnicode() {
        let e = this.stream.pos();
        if (!this.stream.eos() && this._unicodeRange()) return this.finishToken(e, d.UnicodeRange);
        this.stream.goBackTo(e);
      }
      scanNext(e) {
        if (this.stream.advanceIfChars([G2, ag, Bn, Bn])) return this.finishToken(e, d.CDO);
        if (this.stream.advanceIfChars([Bn, Bn, K2])) return this.finishToken(e, d.CDC);
        let n = [];
        if (this.ident(n)) return this.finishToken(e, d.Ident, n.join(""));
        if (this.stream.advanceIfChar(J2)) if (n = ["@"], this._name(n)) {
          let r = n.join("");
          return r === "@charset" ? this.finishToken(e, d.Charset, r) : this.finishToken(e, d.AtKeyword, r);
        } else return this.finishToken(e, d.Delim);
        if (this.stream.advanceIfChar(Y2)) return n = ["#"], this._name(n) ? this.finishToken(e, d.Hash, n.join("")) : this.finishToken(e, d.Delim);
        if (this.stream.advanceIfChar(ag)) return this.finishToken(e, d.Exclamation);
        if (this._number()) {
          let r = this.stream.pos();
          if (n = [this.stream.substring(e, r)], this.stream.advanceIfChar(H2)) return this.finishToken(e, d.Percentage);
          if (this.ident(n)) {
            let s = this.stream.substring(r).toLowerCase(),
              a = Se[s];
            return typeof a < "u" ? this.finishToken(e, a, n.join("")) : this.finishToken(e, d.Dimension, n.join(""));
          }
          return this.finishToken(e, d.Num);
        }
        n = [];
        let i = this._string(n);
        return i !== null ? this.finishToken(e, i, n.join("")) : (i = Zt[this.stream.peekChar()], typeof i < "u" ? (this.stream.advance(1), this.finishToken(e, i)) : this.stream.peekChar(0) === U2 && this.stream.peekChar(1) === cs ? (this.stream.advance(2), this.finishToken(e, d.Includes)) : this.stream.peekChar(0) === V2 && this.stream.peekChar(1) === cs ? (this.stream.advance(2), this.finishToken(e, d.Dashmatch)) : this.stream.peekChar(0) === Fh && this.stream.peekChar(1) === cs ? (this.stream.advance(2), this.finishToken(e, d.SubstringOperator)) : this.stream.peekChar(0) === B2 && this.stream.peekChar(1) === cs ? (this.stream.advance(2), this.finishToken(e, d.PrefixOperator)) : this.stream.peekChar(0) === X2 && this.stream.peekChar(1) === cs ? (this.stream.advance(2), this.finishToken(e, d.SuffixOperator)) : (this.stream.nextChar(), this.finishToken(e, d.Delim)));
      }
      trivia() {
        for (;;) {
          let e = this.stream.pos();
          if (this._whitespace()) {
            if (!this.ignoreWhitespace) return this.finishToken(e, d.Whitespace);
          } else if (this.comment()) {
            if (!this.ignoreComment) return this.finishToken(e, d.Comment);
          } else return null;
        }
      }
      comment() {
        if (this.stream.advanceIfChars([ng, Fh])) {
          let e = !1,
            n = !1;
          return this.stream.advanceWhileChar(i => n && i === ng ? (e = !0, !1) : (n = i === Fh, !0)), e && this.stream.advance(1), !0;
        }
        return !1;
      }
      _number() {
        let e = 0,
          n = !1,
          i = this.stream.peekChar();
        (i === og || i === Bn) && e++, this.stream.peekChar(e) === sg && (e++, n = !0);
        let r = this.stream.peekChar(e);
        return r >= os && r <= ls ? (this.stream.advance(e + 1), this.stream.advanceWhileChar(s => s >= os && s <= ls || !n && s === sg), !0) : !1;
      }
      _newline(e) {
        let n = this.stream.peekChar();
        switch (n) {
          case sr:
          case ds:
          case rr:
            return this.stream.advance(1), e.push(String.fromCharCode(n)), n === sr && this.stream.advanceIfChar(rr) && e.push(`
`), !0;
        }
        return !1;
      }
      _escape(e, n) {
        let i = this.stream.peekChar();
        if (i === Ch) {
          this.stream.advance(1), i = this.stream.peekChar();
          let r = 0;
          for (; r < 6 && (i >= os && i <= ls || i >= ro && i <= Xb || i >= so && i <= Qb);) this.stream.advance(1), i = this.stream.peekChar(), r++;
          if (r > 0) {
            try {
              let s = parseInt(this.stream.substring(this.stream.pos() - r), 16);
              s && e.push(String.fromCharCode(s));
            } catch {}
            return i === xh || i === Ah ? this.stream.advance(1) : this._newline([]), !0;
          }
          if (i !== sr && i !== ds && i !== rr) return this.stream.advance(1), e.push(String.fromCharCode(i)), !0;
          if (n) return this._newline(e);
        }
        return !1;
      }
      _stringChar(e, n) {
        let i = this.stream.peekChar();
        return i !== 0 && i !== e && i !== Ch && i !== sr && i !== ds && i !== rr ? (this.stream.advance(1), n.push(String.fromCharCode(i)), !0) : !1;
      }
      _string(e) {
        if (this.stream.peekChar() === rg || this.stream.peekChar() === ig) {
          let n = this.stream.nextChar();
          for (e.push(String.fromCharCode(n)); this._stringChar(n, e) || this._escape(e, !0););
          return this.stream.peekChar() === n ? (this.stream.nextChar(), e.push(String.fromCharCode(n)), d.String) : d.BadString;
        }
        return null;
      }
      _unquotedChar(e) {
        let n = this.stream.peekChar();
        return n !== 0 && n !== Ch && n !== rg && n !== ig && n !== lg && n !== cg && n !== xh && n !== Ah && n !== rr && n !== ds && n !== sr ? (this.stream.advance(1), e.push(String.fromCharCode(n)), !0) : !1;
      }
      _unquotedString(e) {
        let n = !1;
        for (; this._unquotedChar(e) || this._escape(e);) n = !0;
        return n;
      }
      _whitespace() {
        return this.stream.advanceWhileChar(n => n === xh || n === Ah || n === rr || n === ds || n === sr) > 0;
      }
      _name(e) {
        let n = !1;
        for (; this._identChar(e) || this._escape(e);) n = !0;
        return n;
      }
      ident(e) {
        let n = this.stream.pos();
        if (this._minus(e)) {
          if (this._minus(e) || this._identFirstChar(e) || this._escape(e)) {
            for (; this._identChar(e) || this._escape(e););
            return !0;
          }
        } else if (this._identFirstChar(e) || this._escape(e)) {
          for (; this._identChar(e) || this._escape(e););
          return !0;
        }
        return this.stream.goBackTo(n), !1;
      }
      _identFirstChar(e) {
        let n = this.stream.peekChar();
        return n === tg || n >= ro && n <= Zb || n >= so && n <= eg || n >= 128 && n <= 65535 ? (this.stream.advance(1), e.push(String.fromCharCode(n)), !0) : !1;
      }
      _minus(e) {
        let n = this.stream.peekChar();
        return n === Bn ? (this.stream.advance(1), e.push(String.fromCharCode(n)), !0) : !1;
      }
      _identChar(e) {
        let n = this.stream.peekChar();
        return n === tg || n === Bn || n >= ro && n <= Zb || n >= so && n <= eg || n >= os && n <= ls || n >= 128 && n <= 65535 ? (this.stream.advance(1), e.push(String.fromCharCode(n)), !0) : !1;
      }
      _unicodeRange() {
        if (this.stream.advanceIfChar(og)) {
          let e = i => i >= os && i <= ls || i >= ro && i <= Xb || i >= so && i <= Qb,
            n = this.stream.advanceWhileChar(e) + this.stream.advanceWhileChar(i => i === sS);
          if (n >= 1 && n <= 6) if (this.stream.advanceIfChar(Bn)) {
            let i = this.stream.advanceWhileChar(e);
            if (i >= 1 && i <= 6) return !0;
          } else return !0;
        }
        return !1;
      }
    };
  });
function Fe(t, e) {
  if (t.length < e.length) return !1;
  for (let n = 0; n < e.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function oo(t, e) {
  let n = t.length - e.length;
  return n > 0 ? t.lastIndexOf(e) === n : n === 0 ? t === e : !1;
}
function dg(t, e, n = 4) {
  let i = Math.abs(t.length - e.length);
  if (i > n) return 0;
  let r = [],
    s = [],
    a,
    o;
  for (a = 0; a < e.length + 1; ++a) s.push(0);
  for (a = 0; a < t.length + 1; ++a) r.push(s);
  for (a = 1; a < t.length + 1; ++a) for (o = 1; o < e.length + 1; ++o) t[a - 1] === e[o - 1] ? r[a][o] = r[a - 1][o - 1] + 1 : r[a][o] = Math.max(r[a - 1][o], r[a][o - 1]);
  return r[t.length][e.length] - Math.sqrt(i);
}
function Eh(t, e = !0) {
  return t ? t.length < 140 ? t : t.slice(0, 140) + (e ? "\u2026" : "") : "";
}
function hg(t, e) {
  let n = e.exec(t);
  return n && n[0].length ? t.substr(0, t.length - n[0].length) : t;
}
function kh(t, e) {
  let n = "";
  for (; e > 0;) (e & 1) === 1 && (n += t), t += t, e = e >>> 1;
  return n;
}
function pg(t) {
  return t.replace(/[\-\\\{\}\+\?\|\^\$\.\,\[\]\(\)\#\s]/g, "\\$&").replace(/[\*]/g, ".*");
}
var wn = Z(() => {
  "use strict";
});
function qo(t, e) {
  let n = null;
  return !t || e < t.offset || e > t.end ? null : (t.accept(i => i.offset === -1 && i.length === -1 ? !0 : i.offset <= e && i.end >= e ? (n ? i.length <= n.length && (n = i) : n = i, !0) : !1), n);
}
function mr(t, e) {
  let n = qo(t, e),
    i = [];
  for (; n;) i.unshift(n), n = n.parent;
  return i;
}
function ug(t) {
  let e = t.findParent(u.Declaration),
    n = e && e.getValue();
  return n && n.encloses(t) ? e : null;
}