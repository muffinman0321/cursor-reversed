var r8,
  s8,
  qT,
  ud,
  x8e = g({
    "scanner.js"() {
      "use strict";

      p(), nC(), Ge(), Le(), r8 = E(1842, null), s8 = E(1843, null), qT = class V4 {
        constructor() {
          this._input = "", this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this.stringRe = /[a-zA-Z0-9_<>\-\./\\:\*\?\+\[\]\^,#@;"%\$\p{L}-]+/uy;
        }
        static getLexeme(t) {
          switch (t.type) {
            case 0:
              return "(";
            case 1:
              return ")";
            case 2:
              return "!";
            case 3:
              return t.isTripleEq ? "===" : "==";
            case 4:
              return t.isTripleEq ? "!==" : "!=";
            case 5:
              return "<";
            case 6:
              return "<=";
            case 7:
              return ">=";
            case 8:
              return ">=";
            case 9:
              return "=~";
            case 10:
              return t.lexeme;
            case 11:
              return "true";
            case 12:
              return "false";
            case 13:
              return "in";
            case 14:
              return "not";
            case 15:
              return "&&";
            case 16:
              return "||";
            case 17:
              return t.lexeme;
            case 18:
              return t.lexeme;
            case 19:
              return t.lexeme;
            case 20:
              return "EOF";
            default:
              throw W5(`unhandled token type: ${JSON.stringify(t)}; have you forgotten to add a case?`);
          }
        }
        get errors() {
          return this._errors;
        }
        reset(t) {
          return this._input = t, this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this;
        }
        scan() {
          for (; !this._isAtEnd();) switch (this._start = this._current, this._advance()) {
            case Xe.OpenParen:
              this._addToken(0);
              break;
            case Xe.CloseParen:
              this._addToken(1);
              break;
            case Xe.ExclamationMark:
              if (this._match(Xe.Equals)) {
                const n = this._match(Xe.Equals);
                this._tokens.push({
                  type: 4,
                  offset: this._start,
                  isTripleEq: n
                });
              } else this._addToken(2);
              break;
            case Xe.SingleQuote:
              this._quotedString();
              break;
            case Xe.Slash:
              this._regex();
              break;
            case Xe.Equals:
              if (this._match(Xe.Equals)) {
                const n = this._match(Xe.Equals);
                this._tokens.push({
                  type: 3,
                  offset: this._start,
                  isTripleEq: n
                });
              } else this._match(Xe.Tilde) ? this._addToken(9) : this._error(rC("==", "=~"));
              break;
            case Xe.LessThan:
              this._addToken(this._match(Xe.Equals) ? 6 : 5);
              break;
            case Xe.GreaterThan:
              this._addToken(this._match(Xe.Equals) ? 8 : 7);
              break;
            case Xe.Ampersand:
              this._match(Xe.Ampersand) ? this._addToken(15) : this._error(rC("&&"));
              break;
            case Xe.Pipe:
              this._match(Xe.Pipe) ? this._addToken(16) : this._error(rC("||"));
              break;
            case Xe.Space:
            case Xe.CarriageReturn:
            case Xe.Tab:
            case Xe.LineFeed:
            case Xe.NoBreakSpace:
              break;
            default:
              this._string();
          }
          return this._start = this._current, this._addToken(20), Array.from(this._tokens);
        }
        _match(t) {
          return this._isAtEnd() || this._input.charCodeAt(this._current) !== t ? !1 : (this._current++, !0);
        }
        _advance() {
          return this._input.charCodeAt(this._current++);
        }
        _peek() {
          return this._isAtEnd() ? Xe.Null : this._input.charCodeAt(this._current);
        }
        _addToken(t) {
          this._tokens.push({
            type: t,
            offset: this._start
          });
        }
        _error(t) {
          const n = this._start,
            r = this._input.substring(this._start, this._current),
            s = {
              type: 19,
              offset: this._start,
              lexeme: r
            };
          this._errors.push({
            offset: n,
            lexeme: r,
            additionalInfo: t
          }), this._tokens.push(s);
        }
        _string() {
          this.stringRe.lastIndex = this._start;
          const t = this.stringRe.exec(this._input);
          if (t) {
            this._current = this._start + t[0].length;
            const n = this._input.substring(this._start, this._current),
              r = V4._keywords.get(n);
            r ? this._addToken(r) : this._tokens.push({
              type: 17,
              lexeme: n,
              offset: this._start
            });
          }
        }
        _quotedString() {
          for (; this._peek() !== Xe.SingleQuote && !this._isAtEnd();) this._advance();
          if (this._isAtEnd()) {
            this._error(r8);
            return;
          }
          this._advance(), this._tokens.push({
            type: 18,
            lexeme: this._input.substring(this._start + 1, this._current - 1),
            offset: this._start + 1
          });
        }
        _regex() {
          let t = this._current,
            n = !1,
            r = !1;
          for (;;) {
            if (t >= this._input.length) {
              this._current = t, this._error(s8);
              return;
            }
            const i = this._input.charCodeAt(t);
            if (n) n = !1;else if (i === Xe.Slash && !r) {
              t++;
              break;
            } else i === Xe.OpenSquareBracket ? r = !0 : i === Xe.Backslash ? n = !0 : i === Xe.CloseSquareBracket && (r = !1);
            t++;
          }
          for (; t < this._input.length && V4._regexFlags.has(this._input.charCodeAt(t));) t++;
          this._current = t;
          const s = this._input.substring(this._start, this._current);
          this._tokens.push({
            type: 10,
            lexeme: s,
            offset: this._start
          });
        }
        _isAtEnd() {
          return this._current >= this._input.length;
        }
      }, qT._regexFlags = new Set(["i", "g", "s", "m", "y", "u"].map(e => e.charCodeAt(0))), qT._keywords = new Map([["not", 14], ["in", 13], ["false", 12], ["true", 11]]), ud = qT;
    }
  });
function F8e(e, t) {
  return md.has(e) && (console.warn(`A context key function with id '${e}' is already registered. Function collisions can lead to unexpected behavior.`), md.delete(e)), md.set(e, t), {
    dispose: () => {
      md.delete(e);
    }
  };
}
function i8(e) {
  return md.get(e);
}
function wp(e, t) {
  return e.cmp(t);
}
function KT(e, t) {
  if (typeof e == "string") {
    const n = parseFloat(e);
    isNaN(n) || (e = n);
  }
  return typeof e == "string" || typeof e == "number" ? t(e) : Rr.INSTANCE;
}
function a8(e) {
  let t = null;
  for (let n = 0, r = e.length; n < r; n++) {
    const s = e[n].substituteConstants();
    if (e[n] !== s && t === null) {
      t = [];
      for (let i = 0; i < n; i++) t[i] = e[i];
    }
    t !== null && (t[n] = s);
  }
  return t === null ? e : t;
}
function sC(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function fc(e, t, n, r) {
  return e < n ? -1 : e > n ? 1 : t < r ? -1 : t > r ? 1 : 0;
}
function o8(e) {
  return e.type === 9 ? e.expr : [e];
}