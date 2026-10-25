x.tryReadTemplateToken = function () {
    this.inTemplateElement = !0;
    try {
      this.readTmplToken();
    } catch (e) {
      if (e === ct) this.readInvalidTemplateToken();else throw e;
    }
    this.inTemplateElement = !1;
  }, x.invalidStringToken = function (e, t) {
    if (this.inTemplateElement && this.options.ecmaVersion >= 9) throw ct;
    this.raise(e, t);
  }, x.readTmplToken = function () {
    for (var e = "", t = this.pos;;) {
      this.pos >= this.input.length && this.raise(this.start, "Unterminated template");
      var i = this.input.charCodeAt(this.pos);
      if (i === 96 || i === 36 && this.input.charCodeAt(this.pos + 1) === 123) return this.pos === this.start && (this.type === a.template || this.type === a.invalidTemplate) ? i === 36 ? (this.pos += 2, this.finishToken(a.dollarBraceL)) : (++this.pos, this.finishToken(a.backQuote)) : (e += this.input.slice(t, this.pos), this.finishToken(a.template, e));
      if (i === 92) e += this.input.slice(t, this.pos), e += this.readEscapedChar(!0), t = this.pos;else if (U(i)) {
        switch (e += this.input.slice(t, this.pos), ++this.pos, i) {
          case 13:
            this.input.charCodeAt(this.pos) === 10 && ++this.pos;
          case 10:
            e += `
`;
            break;
          default:
            e += String.fromCharCode(i);
            break;
        }
        this.options.locations && (++this.curLine, this.lineStart = this.pos), t = this.pos;
      } else ++this.pos;
    }
  }, x.readInvalidTemplateToken = function () {
    for (; this.pos < this.input.length; this.pos++) switch (this.input[this.pos]) {
      case "\\":
        ++this.pos;
        break;
      case "$":
        if (this.input[this.pos + 1] !== "{") break;
      case "`":
        return this.finishToken(a.invalidTemplate, this.input.slice(this.start, this.pos));
    }
    this.raise(this.start, "Unterminated template");
  }, x.readEscapedChar = function (e) {
    var t = this.input.charCodeAt(++this.pos);
    switch (++this.pos, t) {
      case 110:
        return `
`;
      case 114:
        return "\r";
      case 120:
        return String.fromCharCode(this.readHexChar(2));
      case 117:
        return F(this.readCodePoint());
      case 116:
        return "	";
      case 98:
        return "\b";
      case 118:
        return "\v";
      case 102:
        return "\f";
      case 13:
        this.input.charCodeAt(this.pos) === 10 && ++this.pos;
      case 10:
        return this.options.locations && (this.lineStart = this.pos, ++this.curLine), "";
      case 56:
      case 57:
        if (this.strict && this.invalidStringToken(this.pos - 1, "Invalid escape sequence"), e) {
          var i = this.pos - 1;
          this.invalidStringToken(i, "Invalid escape sequence in template string");
        }
      default:
        if (t >= 48 && t <= 55) {
          var s = this.input.substr(this.pos - 1, 3).match(/^[0-7]+/)[0],
            r = parseInt(s, 8);
          return r > 255 && (s = s.slice(0, -1), r = parseInt(s, 8)), this.pos += s.length - 1, t = this.input.charCodeAt(this.pos), (s !== "0" || t === 56 || t === 57) && (this.strict || e) && this.invalidStringToken(this.pos - 1 - s.length, e ? "Octal literal in template string" : "Octal literal in strict mode"), String.fromCharCode(r);
        }
        return U(t) ? "" : String.fromCharCode(t);
    }
  }, x.readHexChar = function (e) {
    var t = this.pos,
      i = this.readInt(16, e);
    return i === null && this.invalidStringToken(t, "Bad character escape sequence"), i;
  }, x.readWord1 = function () {
    this.containsEsc = !1;
    for (var e = "", t = !0, i = this.pos, s = this.options.ecmaVersion >= 6; this.pos < this.input.length;) {
      var r = this.fullCharCodeAtPos();
      if (M(r, s)) this.pos += r <= 65535 ? 1 : 2;else if (r === 92) {
        this.containsEsc = !0, e += this.input.slice(i, this.pos);
        var n = this.pos;
        this.input.charCodeAt(++this.pos) !== 117 && this.invalidStringToken(this.pos, "Expecting Unicode escape sequence \\uXXXX"), ++this.pos;
        var u = this.readCodePoint();
        (t ? V : M)(u, s) || this.invalidStringToken(n, "Invalid Unicode escape"), e += F(u), i = this.pos;
      } else break;
      t = !1;
    }
    return e + this.input.slice(i, this.pos);
  }, x.readWord = function () {
    var e = this.readWord1(),
      t = a.name;
    return this.keywords.test(e) && (t = se[e]), this.finishToken(t, e);
  };
  var lt = "8.11.3";
  y.acorn = {
    Parser: y,
    version: lt,
    defaultOptions: ae,
    Position: j,
    SourceLocation: X,
    getLineInfo: me,
    Node: ee,
    TokenType: v,
    tokTypes: a,
    keywordTypes: se,
    TokContext: P,
    tokContexts: b,
    isIdentifierChar: M,
    isIdentifierStart: V,
    Token: ce,
    isNewLine: U,
    lineBreak: S,
    lineBreakG: Ae,
    nonASCIIwhitespace: xe
  };
  function Wt(e, t) {
    return y.parse(e, t);
  }
  function zt(e, t, i) {
    return y.parseExpressionAt(e, t, i);
  }
  function Kt(e, t) {
    return y.tokenizer(e, t);
  }
  g.Node = ee, g.Parser = y, g.Position = j, g.SourceLocation = X, g.TokContext = P, g.Token = ce, g.TokenType = v, g.defaultOptions = ae, g.getLineInfo = me, g.isIdentifierChar = M, g.isIdentifierStart = V, g.isNewLine = U, g.keywordTypes = se, g.lineBreak = S, g.lineBreakG = Ae, g.nonASCIIwhitespace = xe, g.parse = Wt, g.parseExpressionAt = zt, g.tokContexts = b, g.tokTypes = a, g.tokenizer = Kt, g.version = lt;