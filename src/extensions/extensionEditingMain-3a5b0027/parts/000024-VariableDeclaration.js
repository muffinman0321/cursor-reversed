var Oe = S((w4, oa) => {
  "use strict";

  var Kl = ho(),
    W = He(),
    ge = po(),
    T = W.CODE_POINTS,
    ue = W.CODE_POINT_SEQUENCES,
    zl = {
      0: 65533,
      13: 13,
      128: 8364,
      129: 129,
      130: 8218,
      131: 402,
      132: 8222,
      133: 8230,
      134: 8224,
      135: 8225,
      136: 710,
      137: 8240,
      138: 352,
      139: 8249,
      140: 338,
      141: 141,
      142: 381,
      143: 143,
      144: 144,
      145: 8216,
      146: 8217,
      147: 8220,
      148: 8221,
      149: 8226,
      150: 8211,
      151: 8212,
      152: 732,
      153: 8482,
      154: 353,
      155: 8250,
      156: 339,
      157: 157,
      158: 382,
      159: 376
    },
    Eo = 1,
    mo = 2,
    _o = 4,
    Vl = Eo | mo | _o,
    y = "DATA_STATE",
    Ao = "CHARACTER_REFERENCE_IN_DATA_STATE",
    Fe = "RCDATA_STATE",
    go = "CHARACTER_REFERENCE_IN_RCDATA_STATE",
    Ze = "RAWTEXT_STATE",
    ne = "SCRIPT_DATA_STATE",
    No = "PLAINTEXT_STATE",
    So = "TAG_OPEN_STATE",
    Oo = "END_TAG_OPEN_STATE",
    Or = "TAG_NAME_STATE",
    ko = "RCDATA_LESS_THAN_SIGN_STATE",
    Io = "RCDATA_END_TAG_OPEN_STATE",
    Co = "RCDATA_END_TAG_NAME_STATE",
    vo = "RAWTEXT_LESS_THAN_SIGN_STATE",
    Ro = "RAWTEXT_END_TAG_OPEN_STATE",
    xo = "RAWTEXT_END_TAG_NAME_STATE",
    bo = "SCRIPT_DATA_LESS_THAN_SIGN_STATE",
    Mo = "SCRIPT_DATA_END_TAG_OPEN_STATE",
    Do = "SCRIPT_DATA_END_TAG_NAME_STATE",
    Lo = "SCRIPT_DATA_ESCAPE_START_STATE",
    yo = "SCRIPT_DATA_ESCAPE_START_DASH_STATE",
    b1 = "SCRIPT_DATA_ESCAPED_STATE",
    Po = "SCRIPT_DATA_ESCAPED_DASH_STATE",
    kr = "SCRIPT_DATA_ESCAPED_DASH_DASH_STATE",
    Ct = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE",
    Ho = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN_STATE",
    Fo = "SCRIPT_DATA_ESCAPED_END_TAG_NAME_STATE",
    wo = "SCRIPT_DATA_DOUBLE_ESCAPE_START_STATE",
    re = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE",
    Bo = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_STATE",
    Uo = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH_STATE",
    vt = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE",
    qo = "SCRIPT_DATA_DOUBLE_ESCAPE_END_STATE",
    G1 = "BEFORE_ATTRIBUTE_NAME_STATE",
    It = "ATTRIBUTE_NAME_STATE",
    Ir = "AFTER_ATTRIBUTE_NAME_STATE",
    Cr = "BEFORE_ATTRIBUTE_VALUE_STATE",
    Go = "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE",
    Ko = "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE",
    zo = "ATTRIBUTE_VALUE_UNQUOTED_STATE",
    Rt = "CHARACTER_REFERENCE_IN_ATTRIBUTE_VALUE_STATE",
    vr = "AFTER_ATTRIBUTE_VALUE_QUOTED_STATE",
    ce = "SELF_CLOSING_START_TAG_STATE",
    xt = "BOGUS_COMMENT_STATE",
    Vo = "BOGUS_COMMENT_STATE_CONTINUATION",
    Yo = "MARKUP_DECLARATION_OPEN_STATE",
    jo = "COMMENT_START_STATE",
    Wo = "COMMENT_START_DASH_STATE",
    M1 = "COMMENT_STATE",
    Rr = "COMMENT_END_DASH_STATE",
    xr = "COMMENT_END_STATE",
    Qo = "COMMENT_END_BANG_STATE",
    Xo = "DOCTYPE_STATE",
    $o = "DOCTYPE_NAME_STATE",
    Jo = "AFTER_DOCTYPE_NAME_STATE",
    Zo = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER_STATE",
    ea = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE",
    ta = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE",
    br = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS_STATE",
    ra = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER_STATE",
    Mr = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE",
    Dr = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE",
    Lr = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE",
    we = "BOGUS_DOCTYPE_STATE",
    na = "CDATA_SECTION_STATE";
  function r1(t) {
    return t === T.SPACE || t === T.LINE_FEED || t === T.TABULATION || t === T.FORM_FEED;
  }
  function ia(t) {
    return t >= T.DIGIT_0 && t <= T.DIGIT_9;
  }
  function K1(t) {
    return t >= T.LATIN_CAPITAL_A && t <= T.LATIN_CAPITAL_Z;
  }
  function Ne(t) {
    return t >= T.LATIN_SMALL_A && t <= T.LATIN_SMALL_Z;
  }
  function fe(t) {
    return Ne(t) || K1(t);
  }
  function Yl(t) {
    return fe(t) || ia(t);
  }
  function sa(t, e) {
    return ia(t) || e && (t >= T.LATIN_CAPITAL_A && t <= T.LATIN_CAPITAL_F || t >= T.LATIN_SMALL_A && t <= T.LATIN_SMALL_F);
  }
  function jl(t) {
    return t >= 55296 && t <= 57343 || t > 1114111;
  }
  function bt(t) {
    return t + 32;
  }
  function Z(t) {
    return t <= 65535 ? String.fromCharCode(t) : (t -= 65536, String.fromCharCode(t >>> 10 & 1023 | 55296) + String.fromCharCode(56320 | t & 1023));
  }
  function Se(t) {
    return String.fromCharCode(bt(t));
  }
  function Wl(t, e) {
    for (var r = ge[++t], n = ++t, i = n + r - 1; n <= i;) {
      var o = n + i >>> 1,
        a = ge[o];
      if (a < e) n = o + 1;else if (a > e) i = o - 1;else return ge[o + r];
    }
    return -1;
  }
  var H = oa.exports = function () {
    this.preprocessor = new Kl(), this.tokenQueue = [], this.allowCDATA = !1, this.state = y, this.returnState = "", this.tempBuff = [], this.additionalAllowedCp = void 0, this.lastStartTagName = "", this.consumedAfterSnapshot = -1, this.active = !1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = null;
  };
  H.CHARACTER_TOKEN = "CHARACTER_TOKEN";
  H.NULL_CHARACTER_TOKEN = "NULL_CHARACTER_TOKEN";
  H.WHITESPACE_CHARACTER_TOKEN = "WHITESPACE_CHARACTER_TOKEN";
  H.START_TAG_TOKEN = "START_TAG_TOKEN";
  H.END_TAG_TOKEN = "END_TAG_TOKEN";
  H.COMMENT_TOKEN = "COMMENT_TOKEN";
  H.DOCTYPE_TOKEN = "DOCTYPE_TOKEN";
  H.EOF_TOKEN = "EOF_TOKEN";
  H.HIBERNATION_TOKEN = "HIBERNATION_TOKEN";
  H.MODE = {
    DATA: y,
    RCDATA: Fe,
    RAWTEXT: Ze,
    SCRIPT_DATA: ne,
    PLAINTEXT: No
  };
  H.getTokenAttr = function (t, e) {
    for (var r = t.attrs.length - 1; r >= 0; r--) if (t.attrs[r].name === e) return t.attrs[r].value;
    return null;
  };
  H.prototype.getNextToken = function () {
    for (; !this.tokenQueue.length && this.active;) {
      this._hibernationSnapshot();
      var t = this._consume();
      this._ensureHibernation() || this[this.state](t);
    }
    return this.tokenQueue.shift();
  };
  H.prototype.write = function (t, e) {
    this.active = !0, this.preprocessor.write(t, e);
  };
  H.prototype.insertHtmlAtCurrentPos = function (t) {
    this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(t);
  };
  H.prototype._hibernationSnapshot = function () {
    this.consumedAfterSnapshot = 0;
  };
  H.prototype._ensureHibernation = function () {
    if (this.preprocessor.endOfChunkHit) {
      for (; this.consumedAfterSnapshot > 0; this.consumedAfterSnapshot--) this.preprocessor.retreat();
      return this.active = !1, this.tokenQueue.push({
        type: H.HIBERNATION_TOKEN
      }), !0;
    }
    return !1;
  };
  H.prototype._consume = function () {
    return this.consumedAfterSnapshot++, this.preprocessor.advance();
  };
  H.prototype._unconsume = function () {
    this.consumedAfterSnapshot--, this.preprocessor.retreat();
  };
  H.prototype._unconsumeSeveral = function (t) {
    for (; t--;) this._unconsume();
  };
  H.prototype._reconsumeInState = function (t) {
    this.state = t, this._unconsume();
  };
  H.prototype._consumeSubsequentIfMatch = function (t, e, r) {
    for (var n = 0, i = !0, o = t.length, a = 0, l = e, u = void 0; a < o; a++) {
      if (a > 0 && (l = this._consume(), n++), l === T.EOF) {
        i = !1;
        break;
      }
      if (u = t[a], l !== u && (r || l !== bt(u))) {
        i = !1;
        break;
      }
    }
    return i || this._unconsumeSeveral(n), i;
  };
  H.prototype._lookahead = function () {
    var t = this._consume();
    return this._unconsume(), t;
  };
  H.prototype.isTempBufferEqualToScriptString = function () {
    if (this.tempBuff.length !== ue.SCRIPT_STRING.length) return !1;
    for (var t = 0; t < this.tempBuff.length; t++) if (this.tempBuff[t] !== ue.SCRIPT_STRING[t]) return !1;
    return !0;
  };
  H.prototype._createStartTagToken = function () {
    this.currentToken = {
      type: H.START_TAG_TOKEN,
      tagName: "",
      selfClosing: !1,
      attrs: []
    };
  };
  H.prototype._createEndTagToken = function () {
    this.currentToken = {
      type: H.END_TAG_TOKEN,
      tagName: "",
      attrs: []
    };
  };
  H.prototype._createCommentToken = function () {
    this.currentToken = {
      type: H.COMMENT_TOKEN,
      data: ""
    };
  };
  H.prototype._createDoctypeToken = function (t) {
    this.currentToken = {
      type: H.DOCTYPE_TOKEN,
      name: t,
      forceQuirks: !1,
      publicId: null,
      systemId: null
    };
  };
  H.prototype._createCharacterToken = function (t, e) {
    this.currentCharacterToken = {
      type: t,
      chars: e
    };
  };
  H.prototype._createAttr = function (t) {
    this.currentAttr = {
      name: t,
      value: ""
    };
  };
  H.prototype._isDuplicateAttr = function () {
    return H.getTokenAttr(this.currentToken, this.currentAttr.name) !== null;
  };
  H.prototype._leaveAttrName = function (t) {
    this.state = t, this._isDuplicateAttr() || this.currentToken.attrs.push(this.currentAttr);
  };
  H.prototype._leaveAttrValue = function (t) {
    this.state = t;
  };
  H.prototype._isAppropriateEndTagToken = function () {
    return this.lastStartTagName === this.currentToken.tagName;
  };
  H.prototype._emitCurrentToken = function () {
    this._emitCurrentCharacterToken(), this.currentToken.type === H.START_TAG_TOKEN && (this.lastStartTagName = this.currentToken.tagName), this.tokenQueue.push(this.currentToken), this.currentToken = null;
  };
  H.prototype._emitCurrentCharacterToken = function () {
    this.currentCharacterToken && (this.tokenQueue.push(this.currentCharacterToken), this.currentCharacterToken = null);
  };
  H.prototype._emitEOFToken = function () {
    this._emitCurrentCharacterToken(), this.tokenQueue.push({
      type: H.EOF_TOKEN
    });
  };
  H.prototype._appendCharToCurrentCharacterToken = function (t, e) {
    this.currentCharacterToken && this.currentCharacterToken.type !== t && this._emitCurrentCharacterToken(), this.currentCharacterToken ? this.currentCharacterToken.chars += e : this._createCharacterToken(t, e);
  };
  H.prototype._emitCodePoint = function (t) {
    var e = H.CHARACTER_TOKEN;
    r1(t) ? e = H.WHITESPACE_CHARACTER_TOKEN : t === T.NULL && (e = H.NULL_CHARACTER_TOKEN), this._appendCharToCurrentCharacterToken(e, Z(t));
  };
  H.prototype._emitSeveralCodePoints = function (t) {
    for (var e = 0; e < t.length; e++) this._emitCodePoint(t[e]);
  };
  H.prototype._emitChar = function (t) {
    this._appendCharToCurrentCharacterToken(H.CHARACTER_TOKEN, t);
  };
  H.prototype._consumeNumericEntity = function (t) {
    var e = "",
      r = void 0;
    do e += Z(this._consume()), r = this._lookahead(); while (r !== T.EOF && sa(r, t));
    this._lookahead() === T.SEMICOLON && this._consume();
    var n = parseInt(e, t ? 16 : 10),
      i = zl[n];
    return i || (jl(n) ? T.REPLACEMENT_CHARACTER : n);
  };
  H.prototype._consumeNamedEntity = function (t) {
    for (var e = null, r = 0, n = null, i = 0, o = !1, a = 0; a > -1;) {
      var l = ge[a],
        u = l < Vl,
        c = u && l & Eo;
      if (c && (e = l & mo ? [ge[++a], ge[++a]] : [ge[++a]], r = i, n === T.SEMICOLON)) {
        o = !0;
        break;
      }
      if (n = this._consume(), i++, n === T.EOF) break;
      u ? a = l & _o ? Wl(a, n) : -1 : a = n === l ? ++a : -1;
    }
    if (e) {
      if (!o && (this._unconsumeSeveral(i - r), t)) {
        var f = this._lookahead();
        if (f === T.EQUALS_SIGN || Yl(f)) return this._unconsumeSeveral(r), null;
      }
      return e;
    }
    return this._unconsumeSeveral(i), null;
  };
  H.prototype._consumeCharacterReference = function (t, e) {
    if (r1(t) || t === T.GREATER_THAN_SIGN || t === T.AMPERSAND || t === this.additionalAllowedCp || t === T.EOF) return this._unconsume(), null;
    if (t === T.NUMBER_SIGN) {
      var r = !1,
        n = this._lookahead();
      return (n === T.LATIN_SMALL_X || n === T.LATIN_CAPITAL_X) && (this._consume(), r = !0), n = this._lookahead(), n !== T.EOF && sa(n, r) ? [this._consumeNumericEntity(r)] : (this._unconsumeSeveral(r ? 2 : 1), null);
    }
    return this._unconsume(), this._consumeNamedEntity(e);
  };
  var D = H.prototype;
  D[y] = function (e) {
    this.preprocessor.dropParsedChunk(), e === T.AMPERSAND ? this.state = Ao : e === T.LESS_THAN_SIGN ? this.state = So : e === T.NULL ? this._emitCodePoint(e) : e === T.EOF ? this._emitEOFToken() : this._emitCodePoint(e);
  };
  D[Ao] = function (e) {
    this.additionalAllowedCp = void 0;
    var r = this._consumeCharacterReference(e, !1);
    this._ensureHibernation() || (r ? this._emitSeveralCodePoints(r) : this._emitChar("&"), this.state = y);
  };
  D[Fe] = function (e) {
    this.preprocessor.dropParsedChunk(), e === T.AMPERSAND ? this.state = go : e === T.LESS_THAN_SIGN ? this.state = ko : e === T.NULL ? this._emitChar(W.REPLACEMENT_CHARACTER) : e === T.EOF ? this._emitEOFToken() : this._emitCodePoint(e);
  };
  D[go] = function (e) {
    this.additionalAllowedCp = void 0;
    var r = this._consumeCharacterReference(e, !1);
    this._ensureHibernation() || (r ? this._emitSeveralCodePoints(r) : this._emitChar("&"), this.state = Fe);
  };
  D[Ze] = function (e) {
    this.preprocessor.dropParsedChunk(), e === T.LESS_THAN_SIGN ? this.state = vo : e === T.NULL ? this._emitChar(W.REPLACEMENT_CHARACTER) : e === T.EOF ? this._emitEOFToken() : this._emitCodePoint(e);
  };
  D[ne] = function (e) {
    this.preprocessor.dropParsedChunk(), e === T.LESS_THAN_SIGN ? this.state = bo : e === T.NULL ? this._emitChar(W.REPLACEMENT_CHARACTER) : e === T.EOF ? this._emitEOFToken() : this._emitCodePoint(e);
  };
  D[No] = function (e) {
    this.preprocessor.dropParsedChunk(), e === T.NULL ? this._emitChar(W.REPLACEMENT_CHARACTER) : e === T.EOF ? this._emitEOFToken() : this._emitCodePoint(e);
  };
  D[So] = function (e) {
    e === T.EXCLAMATION_MARK ? this.state = Yo : e === T.SOLIDUS ? this.state = Oo : fe(e) ? (this._createStartTagToken(), this._reconsumeInState(Or)) : e === T.QUESTION_MARK ? this._reconsumeInState(xt) : (this._emitChar("<"), this._reconsumeInState(y));
  };
  D[Oo] = function (e) {
    fe(e) ? (this._createEndTagToken(), this._reconsumeInState(Or)) : e === T.GREATER_THAN_SIGN ? this.state = y : e === T.EOF ? (this._reconsumeInState(y), this._emitChar("<"), this._emitChar("/")) : this._reconsumeInState(xt);
  };
  D[Or] = function (e) {
    r1(e) ? this.state = G1 : e === T.SOLIDUS ? this.state = ce : e === T.GREATER_THAN_SIGN ? (this.state = y, this._emitCurrentToken()) : K1(e) ? this.currentToken.tagName += Se(e) : e === T.NULL ? this.currentToken.tagName += W.REPLACEMENT_CHARACTER : e === T.EOF ? this._reconsumeInState(y) : this.currentToken.tagName += Z(e);
  };
  D[ko] = function (e) {
    e === T.SOLIDUS ? (this.tempBuff = [], this.state = Io) : (this._emitChar("<"), this._reconsumeInState(Fe));
  };
  D[Io] = function (e) {
    fe(e) ? (this._createEndTagToken(), this._reconsumeInState(Co)) : (this._emitChar("<"), this._emitChar("/"), this._reconsumeInState(Fe));
  };
  D[Co] = function (e) {
    if (K1(e)) this.currentToken.tagName += Se(e), this.tempBuff.push(e);else if (Ne(e)) this.currentToken.tagName += Z(e), this.tempBuff.push(e);else {
      if (this._isAppropriateEndTagToken()) {
        if (r1(e)) {
          this.state = G1;
          return;
        }
        if (e === T.SOLIDUS) {
          this.state = ce;
          return;
        }
        if (e === T.GREATER_THAN_SIGN) {
          this.state = y, this._emitCurrentToken();
          return;
        }
      }
      this._emitChar("<"), this._emitChar("/"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState(Fe);
    }
  };
  D[vo] = function (e) {
    e === T.SOLIDUS ? (this.tempBuff = [], this.state = Ro) : (this._emitChar("<"), this._reconsumeInState(Ze));
  };
  D[Ro] = function (e) {
    fe(e) ? (this._createEndTagToken(), this._reconsumeInState(xo)) : (this._emitChar("<"), this._emitChar("/"), this._reconsumeInState(Ze));
  };
  D[xo] = function (e) {
    if (K1(e)) this.currentToken.tagName += Se(e), this.tempBuff.push(e);else if (Ne(e)) this.currentToken.tagName += Z(e), this.tempBuff.push(e);else {
      if (this._isAppropriateEndTagToken()) {
        if (r1(e)) {
          this.state = G1;
          return;
        }
        if (e === T.SOLIDUS) {
          this.state = ce;
          return;
        }
        if (e === T.GREATER_THAN_SIGN) {
          this._emitCurrentToken(), this.state = y;
          return;
        }
      }
      this._emitChar("<"), this._emitChar("/"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState(Ze);
    }
  };
  D[bo] = function (e) {
    e === T.SOLIDUS ? (this.tempBuff = [], this.state = Mo) : e === T.EXCLAMATION_MARK ? (this.state = Lo, this._emitChar("<"), this._emitChar("!")) : (this._emitChar("<"), this._reconsumeInState(ne));
  };
  D[Mo] = function (e) {
    fe(e) ? (this._createEndTagToken(), this._reconsumeInState(Do)) : (this._emitChar("<"), this._emitChar("/"), this._reconsumeInState(ne));
  };
  D[Do] = function (e) {
    if (K1(e)) this.currentToken.tagName += Se(e), this.tempBuff.push(e);else if (Ne(e)) this.currentToken.tagName += Z(e), this.tempBuff.push(e);else {
      if (this._isAppropriateEndTagToken()) {
        if (r1(e)) {
          this.state = G1;
          return;
        } else if (e === T.SOLIDUS) {
          this.state = ce;
          return;
        } else if (e === T.GREATER_THAN_SIGN) {
          this._emitCurrentToken(), this.state = y;
          return;
        }
      }
      this._emitChar("<"), this._emitChar("/"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState(ne);
    }
  };
  D[Lo] = function (e) {
    e === T.HYPHEN_MINUS ? (this.state = yo, this._emitChar("-")) : this._reconsumeInState(ne);
  };
  D[yo] = function (e) {
    e === T.HYPHEN_MINUS ? (this.state = kr, this._emitChar("-")) : this._reconsumeInState(ne);
  };
  D[b1] = function (e) {
    e === T.HYPHEN_MINUS ? (this.state = Po, this._emitChar("-")) : e === T.LESS_THAN_SIGN ? this.state = Ct : e === T.NULL ? this._emitChar(W.REPLACEMENT_CHARACTER) : e === T.EOF ? this._reconsumeInState(y) : this._emitCodePoint(e);
  };
  D[Po] = function (e) {
    e === T.HYPHEN_MINUS ? (this.state = kr, this._emitChar("-")) : e === T.LESS_THAN_SIGN ? this.state = Ct : e === T.NULL ? (this.state = b1, this._emitChar(W.REPLACEMENT_CHARACTER)) : e === T.EOF ? this._reconsumeInState(y) : (this.state = b1, this._emitCodePoint(e));
  };
  D[kr] = function (e) {
    e === T.HYPHEN_MINUS ? this._emitChar("-") : e === T.LESS_THAN_SIGN ? this.state = Ct : e === T.GREATER_THAN_SIGN ? (this.state = ne, this._emitChar(">")) : e === T.NULL ? (this.state = b1, this._emitChar(W.REPLACEMENT_CHARACTER)) : e === T.EOF ? this._reconsumeInState(y) : (this.state = b1, this._emitCodePoint(e));
  };
  D[Ct] = function (e) {
    e === T.SOLIDUS ? (this.tempBuff = [], this.state = Ho) : fe(e) ? (this.tempBuff = [], this._emitChar("<"), this._reconsumeInState(wo)) : (this._emitChar("<"), this._reconsumeInState(b1));
  };
  D[Ho] = function (e) {
    fe(e) ? (this._createEndTagToken(), this._reconsumeInState(Fo)) : (this._emitChar("<"), this._emitChar("/"), this._reconsumeInState(b1));
  };
  D[Fo] = function (e) {
    if (K1(e)) this.currentToken.tagName += Se(e), this.tempBuff.push(e);else if (Ne(e)) this.currentToken.tagName += Z(e), this.tempBuff.push(e);else {
      if (this._isAppropriateEndTagToken()) {
        if (r1(e)) {
          this.state = G1;
          return;
        }
        if (e === T.SOLIDUS) {
          this.state = ce;
          return;
        }
        if (e === T.GREATER_THAN_SIGN) {
          this._emitCurrentToken(), this.state = y;
          return;
        }
      }
      this._emitChar("<"), this._emitChar("/"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState(b1);
    }
  };
  D[wo] = function (e) {
    r1(e) || e === T.SOLIDUS || e === T.GREATER_THAN_SIGN ? (this.state = this.isTempBufferEqualToScriptString() ? re : b1, this._emitCodePoint(e)) : K1(e) ? (this.tempBuff.push(bt(e)), this._emitCodePoint(e)) : Ne(e) ? (this.tempBuff.push(e), this._emitCodePoint(e)) : this._reconsumeInState(b1);
  };
  D[re] = function (e) {
    e === T.HYPHEN_MINUS ? (this.state = Bo, this._emitChar("-")) : e === T.LESS_THAN_SIGN ? (this.state = vt, this._emitChar("<")) : e === T.NULL ? this._emitChar(W.REPLACEMENT_CHARACTER) : e === T.EOF ? this._reconsumeInState(y) : this._emitCodePoint(e);
  };
  D[Bo] = function (e) {
    e === T.HYPHEN_MINUS ? (this.state = Uo, this._emitChar("-")) : e === T.LESS_THAN_SIGN ? (this.state = vt, this._emitChar("<")) : e === T.NULL ? (this.state = re, this._emitChar(W.REPLACEMENT_CHARACTER)) : e === T.EOF ? this._reconsumeInState(y) : (this.state = re, this._emitCodePoint(e));
  };
  D[Uo] = function (e) {
    e === T.HYPHEN_MINUS ? this._emitChar("-") : e === T.LESS_THAN_SIGN ? (this.state = vt, this._emitChar("<")) : e === T.GREATER_THAN_SIGN ? (this.state = ne, this._emitChar(">")) : e === T.NULL ? (this.state = re, this._emitChar(W.REPLACEMENT_CHARACTER)) : e === T.EOF ? this._reconsumeInState(y) : (this.state = re, this._emitCodePoint(e));
  };
  D[vt] = function (e) {
    e === T.SOLIDUS ? (this.tempBuff = [], this.state = qo, this._emitChar("/")) : this._reconsumeInState(re);
  };
  D[qo] = function (e) {
    r1(e) || e === T.SOLIDUS || e === T.GREATER_THAN_SIGN ? (this.state = this.isTempBufferEqualToScriptString() ? b1 : re, this._emitCodePoint(e)) : K1(e) ? (this.tempBuff.push(bt(e)), this._emitCodePoint(e)) : Ne(e) ? (this.tempBuff.push(e), this._emitCodePoint(e)) : this._reconsumeInState(re);
  };
  D[G1] = function (e) {
    r1(e) || (e === T.SOLIDUS || e === T.GREATER_THAN_SIGN || e === T.EOF ? this._reconsumeInState(Ir) : e === T.EQUALS_SIGN ? (this._createAttr("="), this.state = It) : (this._createAttr(""), this._reconsumeInState(It)));
  };
  D[It] = function (e) {
    r1(e) || e === T.SOLIDUS || e === T.GREATER_THAN_SIGN || e === T.EOF ? (this._leaveAttrName(Ir), this._unconsume()) : e === T.EQUALS_SIGN ? this._leaveAttrName(Cr) : K1(e) ? this.currentAttr.name += Se(e) : e === T.QUOTATION_MARK || e === T.APOSTROPHE || e === T.LESS_THAN_SIGN ? this.currentAttr.name += Z(e) : e === T.NULL ? this.currentAttr.name += W.REPLACEMENT_CHARACTER : this.currentAttr.name += Z(e);
  };
  D[Ir] = function (e) {
    r1(e) || (e === T.SOLIDUS ? this.state = ce : e === T.EQUALS_SIGN ? this.state = Cr : e === T.GREATER_THAN_SIGN ? (this.state = y, this._emitCurrentToken()) : e === T.EOF ? this._reconsumeInState(y) : (this._createAttr(""), this._reconsumeInState(It)));
  };
  D[Cr] = function (e) {
    r1(e) || (e === T.QUOTATION_MARK ? this.state = Go : e === T.APOSTROPHE ? this.state = Ko : this._reconsumeInState(zo));
  };
  D[Go] = function (e) {
    e === T.QUOTATION_MARK ? this.state = vr : e === T.AMPERSAND ? (this.additionalAllowedCp = T.QUOTATION_MARK, this.returnState = this.state, this.state = Rt) : e === T.NULL ? this.currentAttr.value += W.REPLACEMENT_CHARACTER : e === T.EOF ? this._reconsumeInState(y) : this.currentAttr.value += Z(e);
  };
  D[Ko] = function (e) {
    e === T.APOSTROPHE ? this.state = vr : e === T.AMPERSAND ? (this.additionalAllowedCp = T.APOSTROPHE, this.returnState = this.state, this.state = Rt) : e === T.NULL ? this.currentAttr.value += W.REPLACEMENT_CHARACTER : e === T.EOF ? this._reconsumeInState(y) : this.currentAttr.value += Z(e);
  };
  D[zo] = function (e) {
    r1(e) ? this._leaveAttrValue(G1) : e === T.AMPERSAND ? (this.additionalAllowedCp = T.GREATER_THAN_SIGN, this.returnState = this.state, this.state = Rt) : e === T.GREATER_THAN_SIGN ? (this._leaveAttrValue(y), this._emitCurrentToken()) : e === T.NULL ? this.currentAttr.value += W.REPLACEMENT_CHARACTER : e === T.QUOTATION_MARK || e === T.APOSTROPHE || e === T.LESS_THAN_SIGN || e === T.EQUALS_SIGN || e === T.GRAVE_ACCENT ? this.currentAttr.value += Z(e) : e === T.EOF ? this._reconsumeInState(y) : this.currentAttr.value += Z(e);
  };
  D[Rt] = function (e) {
    var r = this._consumeCharacterReference(e, !0);
    if (!this._ensureHibernation()) {
      if (r) for (var n = 0; n < r.length; n++) this.currentAttr.value += Z(r[n]);else this.currentAttr.value += "&";
      this.state = this.returnState;
    }
  };
  D[vr] = function (e) {
    r1(e) ? this._leaveAttrValue(G1) : e === T.SOLIDUS ? this._leaveAttrValue(ce) : e === T.GREATER_THAN_SIGN ? (this._leaveAttrValue(y), this._emitCurrentToken()) : e === T.EOF ? this._reconsumeInState(y) : this._reconsumeInState(G1);
  };
  D[ce] = function (e) {
    e === T.GREATER_THAN_SIGN ? (this.currentToken.selfClosing = !0, this.state = y, this._emitCurrentToken()) : e === T.EOF ? this._reconsumeInState(y) : this._reconsumeInState(G1);
  };
  D[xt] = function () {
    this._createCommentToken(), this._reconsumeInState(Vo);
  };
  D[Vo] = function (e) {
    for (;;) if (e === T.GREATER_THAN_SIGN) {
      this.state = y;
      break;
    } else if (e === T.EOF) {
      this._reconsumeInState(y);
      break;
    } else if (this.currentToken.data += e === T.NULL ? W.REPLACEMENT_CHARACTER : Z(e), this._hibernationSnapshot(), e = this._consume(), this._ensureHibernation()) return;
    this._emitCurrentToken();
  };
  D[Yo] = function (e) {
    var r = this._consumeSubsequentIfMatch(ue.DASH_DASH_STRING, e, !0),
      n = !r && this._consumeSubsequentIfMatch(ue.DOCTYPE_STRING, e, !1),
      i = !r && !n && this.allowCDATA && this._consumeSubsequentIfMatch(ue.CDATA_START_STRING, e, !0);
    this._ensureHibernation() || (r ? (this._createCommentToken(), this.state = jo) : n ? this.state = Xo : i ? this.state = na : this._reconsumeInState(xt));
  };
  D[jo] = function (e) {
    e === T.HYPHEN_MINUS ? this.state = Wo : e === T.NULL ? (this.currentToken.data += W.REPLACEMENT_CHARACTER, this.state = M1) : e === T.GREATER_THAN_SIGN ? (this.state = y, this._emitCurrentToken()) : e === T.EOF ? (this._emitCurrentToken(), this._reconsumeInState(y)) : (this.currentToken.data += Z(e), this.state = M1);
  };
  D[Wo] = function (e) {
    e === T.HYPHEN_MINUS ? this.state = xr : e === T.NULL ? (this.currentToken.data += "-", this.currentToken.data += W.REPLACEMENT_CHARACTER, this.state = M1) : e === T.GREATER_THAN_SIGN ? (this.state = y, this._emitCurrentToken()) : e === T.EOF ? (this._emitCurrentToken(), this._reconsumeInState(y)) : (this.currentToken.data += "-", this.currentToken.data += Z(e), this.state = M1);
  };
  D[M1] = function (e) {
    e === T.HYPHEN_MINUS ? this.state = Rr : e === T.NULL ? this.currentToken.data += W.REPLACEMENT_CHARACTER : e === T.EOF ? (this._emitCurrentToken(), this._reconsumeInState(y)) : this.currentToken.data += Z(e);
  };
  D[Rr] = function (e) {
    e === T.HYPHEN_MINUS ? this.state = xr : e === T.NULL ? (this.currentToken.data += "-", this.currentToken.data += W.REPLACEMENT_CHARACTER, this.state = M1) : e === T.EOF ? (this._emitCurrentToken(), this._reconsumeInState(y)) : (this.currentToken.data += "-", this.currentToken.data += Z(e), this.state = M1);
  };
  D[xr] = function (e) {
    e === T.GREATER_THAN_SIGN ? (this.state = y, this._emitCurrentToken()) : e === T.EXCLAMATION_MARK ? this.state = Qo : e === T.HYPHEN_MINUS ? this.currentToken.data += "-" : e === T.NULL ? (this.currentToken.data += "--", this.currentToken.data += W.REPLACEMENT_CHARACTER, this.state = M1) : e === T.EOF ? (this._reconsumeInState(y), this._emitCurrentToken()) : (this.currentToken.data += "--", this.currentToken.data += Z(e), this.state = M1);
  };
  D[Qo] = function (e) {
    e === T.HYPHEN_MINUS ? (this.currentToken.data += "--!", this.state = Rr) : e === T.GREATER_THAN_SIGN ? (this.state = y, this._emitCurrentToken()) : e === T.NULL ? (this.currentToken.data += "--!", this.currentToken.data += W.REPLACEMENT_CHARACTER, this.state = M1) : e === T.EOF ? (this._emitCurrentToken(), this._reconsumeInState(y)) : (this.currentToken.data += "--!", this.currentToken.data += Z(e), this.state = M1);
  };
  D[Xo] = function (e) {
    r1(e) || (e === T.GREATER_THAN_SIGN ? (this._createDoctypeToken(null), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = y) : e === T.EOF ? (this._createDoctypeToken(null), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._reconsumeInState(y)) : (this._createDoctypeToken(""), this._reconsumeInState($o)));
  };
  D[$o] = function (e) {
    r1(e) || e === T.GREATER_THAN_SIGN || e === T.EOF ? this._reconsumeInState(Jo) : K1(e) ? this.currentToken.name += Se(e) : e === T.NULL ? this.currentToken.name += W.REPLACEMENT_CHARACTER : this.currentToken.name += Z(e);
  };
  D[Jo] = function (e) {
    if (!r1(e)) if (e === T.GREATER_THAN_SIGN) this.state = y, this._emitCurrentToken();else {
      var r = this._consumeSubsequentIfMatch(ue.PUBLIC_STRING, e, !1),
        n = !r && this._consumeSubsequentIfMatch(ue.SYSTEM_STRING, e, !1);
      this._ensureHibernation() || (r ? this.state = Zo : n ? this.state = ra : (this.currentToken.forceQuirks = !0, this.state = we));
    }
  };
  D[Zo] = function (e) {
    r1(e) || (e === T.QUOTATION_MARK ? (this.currentToken.publicId = "", this.state = ea) : e === T.APOSTROPHE ? (this.currentToken.publicId = "", this.state = ta) : (this.currentToken.forceQuirks = !0, this._reconsumeInState(we)));
  };
  D[ea] = function (e) {
    e === T.QUOTATION_MARK ? this.state = br : e === T.NULL ? this.currentToken.publicId += W.REPLACEMENT_CHARACTER : e === T.GREATER_THAN_SIGN ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = y) : e === T.EOF ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._reconsumeInState(y)) : this.currentToken.publicId += Z(e);
  };
  D[ta] = function (e) {
    e === T.APOSTROPHE ? this.state = br : e === T.NULL ? this.currentToken.publicId += W.REPLACEMENT_CHARACTER : e === T.GREATER_THAN_SIGN ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = y) : e === T.EOF ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._reconsumeInState(y)) : this.currentToken.publicId += Z(e);
  };
  D[br] = function (e) {
    r1(e) || (e === T.GREATER_THAN_SIGN ? (this._emitCurrentToken(), this.state = y) : e === T.QUOTATION_MARK ? (this.currentToken.systemId = "", this.state = Mr) : e === T.APOSTROPHE ? (this.currentToken.systemId = "", this.state = Dr) : (this.currentToken.forceQuirks = !0, this._reconsumeInState(we)));
  };
  D[ra] = function (e) {
    r1(e) || (e === T.QUOTATION_MARK ? (this.currentToken.systemId = "", this.state = Mr) : e === T.APOSTROPHE ? (this.currentToken.systemId = "", this.state = Dr) : (this.currentToken.forceQuirks = !0, this._reconsumeInState(we)));
  };
  D[Mr] = function (e) {
    e === T.QUOTATION_MARK ? this.state = Lr : e === T.GREATER_THAN_SIGN ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = y) : e === T.NULL ? this.currentToken.systemId += W.REPLACEMENT_CHARACTER : e === T.EOF ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._reconsumeInState(y)) : this.currentToken.systemId += Z(e);
  };
  D[Dr] = function (e) {
    e === T.APOSTROPHE ? this.state = Lr : e === T.GREATER_THAN_SIGN ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = y) : e === T.NULL ? this.currentToken.systemId += W.REPLACEMENT_CHARACTER : e === T.EOF ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._reconsumeInState(y)) : this.currentToken.systemId += Z(e);
  };
  D[Lr] = function (e) {
    r1(e) || (e === T.GREATER_THAN_SIGN ? (this._emitCurrentToken(), this.state = y) : e === T.EOF ? (this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._reconsumeInState(y)) : this.state = we);
  };
  D[we] = function (e) {
    e === T.GREATER_THAN_SIGN ? (this._emitCurrentToken(), this.state = y) : e === T.EOF && (this._emitCurrentToken(), this._reconsumeInState(y));
  };
  D[na] = function (e) {
    for (;;) if (e === T.EOF) {
      this._reconsumeInState(y);
      break;
    } else {
      var r = this._consumeSubsequentIfMatch(ue.CDATA_END_STRING, e, !0);
      if (this._ensureHibernation()) break;
      if (r) {
        this.state = y;
        break;
      }
      if (this._emitCodePoint(e), this._hibernationSnapshot(), e = this._consume(), this._ensureHibernation()) break;
    }
  };
});