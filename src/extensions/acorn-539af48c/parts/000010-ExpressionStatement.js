L.prototype.reset = function (t, i, s) {
    var r = s.indexOf("v") !== -1,
      n = s.indexOf("u") !== -1;
    this.start = t | 0, this.source = i + "", this.flags = s, r && this.parser.options.ecmaVersion >= 15 ? (this.switchU = !0, this.switchV = !0, this.switchN = !0) : (this.switchU = n && this.parser.options.ecmaVersion >= 6, this.switchV = !1, this.switchN = n && this.parser.options.ecmaVersion >= 9);
  }, L.prototype.raise = function (t) {
    this.parser.raiseRecoverable(this.start, "Invalid regular expression: /" + this.source + "/: " + t);
  }, L.prototype.at = function (t, i) {
    i === void 0 && (i = !1);
    var s = this.source,
      r = s.length;
    if (t >= r) return -1;
    var n = s.charCodeAt(t);
    if (!(i || this.switchU) || n <= 55295 || n >= 57344 || t + 1 >= r) return n;
    var u = s.charCodeAt(t + 1);
    return u >= 56320 && u <= 57343 ? (n << 10) + u - 56613888 : n;
  }, L.prototype.nextIndex = function (t, i) {
    i === void 0 && (i = !1);
    var s = this.source,
      r = s.length;
    if (t >= r) return r;
    var n = s.charCodeAt(t),
      u;
    return !(i || this.switchU) || n <= 55295 || n >= 57344 || t + 1 >= r || (u = s.charCodeAt(t + 1)) < 56320 || u > 57343 ? t + 1 : t + 2;
  }, L.prototype.current = function (t) {
    return t === void 0 && (t = !1), this.at(this.pos, t);
  }, L.prototype.lookahead = function (t) {
    return t === void 0 && (t = !1), this.at(this.nextIndex(this.pos, t), t);
  }, L.prototype.advance = function (t) {
    t === void 0 && (t = !1), this.pos = this.nextIndex(this.pos, t);
  }, L.prototype.eat = function (t, i) {
    return i === void 0 && (i = !1), this.current(i) === t ? (this.advance(i), !0) : !1;
  }, L.prototype.eatChars = function (t, i) {
    i === void 0 && (i = !1);
    for (var s = this.pos, r = 0, n = t; r < n.length; r += 1) {
      var u = n[r],
        o = this.at(s, i);
      if (o === -1 || o !== u) return !1;
      s = this.nextIndex(s, i);
    }
    return this.pos = s, !0;
  }, c.validateRegExpFlags = function (e) {
    for (var t = e.validFlags, i = e.flags, s = !1, r = !1, n = 0; n < i.length; n++) {
      var u = i.charAt(n);
      t.indexOf(u) === -1 && this.raise(e.start, "Invalid regular expression flag"), i.indexOf(u, n + 1) > -1 && this.raise(e.start, "Duplicate regular expression flag"), u === "u" && (s = !0), u === "v" && (r = !0);
    }
    this.options.ecmaVersion >= 15 && s && r && this.raise(e.start, "Invalid regular expression flag");
  }, c.validateRegExpPattern = function (e) {
    this.regexp_pattern(e), !e.switchN && this.options.ecmaVersion >= 9 && e.groupNames.length > 0 && (e.switchN = !0, this.regexp_pattern(e));
  }, c.regexp_pattern = function (e) {
    e.pos = 0, e.lastIntValue = 0, e.lastStringValue = "", e.lastAssertionIsQuantifiable = !1, e.numCapturingParens = 0, e.maxBackReference = 0, e.groupNames.length = 0, e.backReferenceNames.length = 0, this.regexp_disjunction(e), e.pos !== e.source.length && (e.eat(41) && e.raise("Unmatched ')'"), (e.eat(93) || e.eat(125)) && e.raise("Lone quantifier brackets")), e.maxBackReference > e.numCapturingParens && e.raise("Invalid escape");
    for (var t = 0, i = e.backReferenceNames; t < i.length; t += 1) {
      var s = i[t];
      e.groupNames.indexOf(s) === -1 && e.raise("Invalid named capture referenced");
    }
  }, c.regexp_disjunction = function (e) {
    for (this.regexp_alternative(e); e.eat(124);) this.regexp_alternative(e);
    this.regexp_eatQuantifier(e, !0) && e.raise("Nothing to repeat"), e.eat(123) && e.raise("Lone quantifier brackets");
  }, c.regexp_alternative = function (e) {
    for (; e.pos < e.source.length && this.regexp_eatTerm(e););
  }, c.regexp_eatTerm = function (e) {
    return this.regexp_eatAssertion(e) ? (e.lastAssertionIsQuantifiable && this.regexp_eatQuantifier(e) && e.switchU && e.raise("Invalid quantifier"), !0) : (e.switchU ? this.regexp_eatAtom(e) : this.regexp_eatExtendedAtom(e)) ? (this.regexp_eatQuantifier(e), !0) : !1;
  }, c.regexp_eatAssertion = function (e) {
    var t = e.pos;
    if (e.lastAssertionIsQuantifiable = !1, e.eat(94) || e.eat(36)) return !0;
    if (e.eat(92)) {
      if (e.eat(66) || e.eat(98)) return !0;
      e.pos = t;
    }
    if (e.eat(40) && e.eat(63)) {
      var i = !1;
      if (this.options.ecmaVersion >= 9 && (i = e.eat(60)), e.eat(61) || e.eat(33)) return this.regexp_disjunction(e), e.eat(41) || e.raise("Unterminated group"), e.lastAssertionIsQuantifiable = !i, !0;
    }
    return e.pos = t, !1;
  }, c.regexp_eatQuantifier = function (e, t) {
    return t === void 0 && (t = !1), this.regexp_eatQuantifierPrefix(e, t) ? (e.eat(63), !0) : !1;
  }, c.regexp_eatQuantifierPrefix = function (e, t) {
    return e.eat(42) || e.eat(43) || e.eat(63) || this.regexp_eatBracedQuantifier(e, t);
  }, c.regexp_eatBracedQuantifier = function (e, t) {
    var i = e.pos;
    if (e.eat(123)) {
      var s = 0,
        r = -1;
      if (this.regexp_eatDecimalDigits(e) && (s = e.lastIntValue, e.eat(44) && this.regexp_eatDecimalDigits(e) && (r = e.lastIntValue), e.eat(125))) return r !== -1 && r < s && !t && e.raise("numbers out of order in {} quantifier"), !0;
      e.switchU && !t && e.raise("Incomplete quantifier"), e.pos = i;
    }
    return !1;
  }, c.regexp_eatAtom = function (e) {
    return this.regexp_eatPatternCharacters(e) || e.eat(46) || this.regexp_eatReverseSolidusAtomEscape(e) || this.regexp_eatCharacterClass(e) || this.regexp_eatUncapturingGroup(e) || this.regexp_eatCapturingGroup(e);
  }, c.regexp_eatReverseSolidusAtomEscape = function (e) {
    var t = e.pos;
    if (e.eat(92)) {
      if (this.regexp_eatAtomEscape(e)) return !0;
      e.pos = t;
    }
    return !1;
  }, c.regexp_eatUncapturingGroup = function (e) {
    var t = e.pos;
    if (e.eat(40)) {
      if (e.eat(63) && e.eat(58)) {
        if (this.regexp_disjunction(e), e.eat(41)) return !0;
        e.raise("Unterminated group");
      }
      e.pos = t;
    }
    return !1;
  }, c.regexp_eatCapturingGroup = function (e) {
    if (e.eat(40)) {
      if (this.options.ecmaVersion >= 9 ? this.regexp_groupSpecifier(e) : e.current() === 63 && e.raise("Invalid group"), this.regexp_disjunction(e), e.eat(41)) return e.numCapturingParens += 1, !0;
      e.raise("Unterminated group");
    }
    return !1;
  }, c.regexp_eatExtendedAtom = function (e) {
    return e.eat(46) || this.regexp_eatReverseSolidusAtomEscape(e) || this.regexp_eatCharacterClass(e) || this.regexp_eatUncapturingGroup(e) || this.regexp_eatCapturingGroup(e) || this.regexp_eatInvalidBracedQuantifier(e) || this.regexp_eatExtendedPatternCharacter(e);
  }, c.regexp_eatInvalidBracedQuantifier = function (e) {
    return this.regexp_eatBracedQuantifier(e, !0) && e.raise("Nothing to repeat"), !1;
  }, c.regexp_eatSyntaxCharacter = function (e) {
    var t = e.current();
    return it(t) ? (e.lastIntValue = t, e.advance(), !0) : !1;
  };
  function it(e) {
    return e === 36 || e >= 40 && e <= 43 || e === 46 || e === 63 || e >= 91 && e <= 94 || e >= 123 && e <= 125;
  }
  c.regexp_eatPatternCharacters = function (e) {
    for (var t = e.pos, i = 0; (i = e.current()) !== -1 && !it(i);) e.advance();
    return e.pos !== t;
  }, c.regexp_eatExtendedPatternCharacter = function (e) {
    var t = e.current();
    return t !== -1 && t !== 36 && !(t >= 40 && t <= 43) && t !== 46 && t !== 63 && t !== 91 && t !== 94 && t !== 124 ? (e.advance(), !0) : !1;
  }, c.regexp_groupSpecifier = function (e) {
    if (e.eat(63)) {
      if (this.regexp_eatGroupName(e)) {
        e.groupNames.indexOf(e.lastStringValue) !== -1 && e.raise("Duplicate capture group name"), e.groupNames.push(e.lastStringValue);
        return;
      }
      e.raise("Invalid group");
    }
  }, c.regexp_eatGroupName = function (e) {
    if (e.lastStringValue = "", e.eat(60)) {
      if (this.regexp_eatRegExpIdentifierName(e) && e.eat(62)) return !0;
      e.raise("Invalid capture group name");
    }
    return !1;
  }, c.regexp_eatRegExpIdentifierName = function (e) {
    if (e.lastStringValue = "", this.regexp_eatRegExpIdentifierStart(e)) {
      for (e.lastStringValue += F(e.lastIntValue); this.regexp_eatRegExpIdentifierPart(e);) e.lastStringValue += F(e.lastIntValue);
      return !0;
    }
    return !1;
  }, c.regexp_eatRegExpIdentifierStart = function (e) {
    var t = e.pos,
      i = this.options.ecmaVersion >= 11,
      s = e.current(i);
    return e.advance(i), s === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(e, i) && (s = e.lastIntValue), Bt(s) ? (e.lastIntValue = s, !0) : (e.pos = t, !1);
  };
  function Bt(e) {
    return V(e, !0) || e === 36 || e === 95;
  }
  c.regexp_eatRegExpIdentifierPart = function (e) {
    var t = e.pos,
      i = this.options.ecmaVersion >= 11,
      s = e.current(i);
    return e.advance(i), s === 92 && this.regexp_eatRegExpUnicodeEscapeSequence(e, i) && (s = e.lastIntValue), Ft(s) ? (e.lastIntValue = s, !0) : (e.pos = t, !1);
  };
  function Ft(e) {
    return M(e, !0) || e === 36 || e === 95 || e === 8204 || e === 8205;
  }
  c.regexp_eatAtomEscape = function (e) {
    return this.regexp_eatBackReference(e) || this.regexp_eatCharacterClassEscape(e) || this.regexp_eatCharacterEscape(e) || e.switchN && this.regexp_eatKGroupName(e) ? !0 : (e.switchU && (e.current() === 99 && e.raise("Invalid unicode escape"), e.raise("Invalid escape")), !1);
  }, c.regexp_eatBackReference = function (e) {
    var t = e.pos;
    if (this.regexp_eatDecimalEscape(e)) {
      var i = e.lastIntValue;
      if (e.switchU) return i > e.maxBackReference && (e.maxBackReference = i), !0;
      if (i <= e.numCapturingParens) return !0;
      e.pos = t;
    }
    return !1;
  }, c.regexp_eatKGroupName = function (e) {
    if (e.eat(107)) {
      if (this.regexp_eatGroupName(e)) return e.backReferenceNames.push(e.lastStringValue), !0;
      e.raise("Invalid named reference");
    }
    return !1;
  }, c.regexp_eatCharacterEscape = function (e) {
    return this.regexp_eatControlEscape(e) || this.regexp_eatCControlLetter(e) || this.regexp_eatZero(e) || this.regexp_eatHexEscapeSequence(e) || this.regexp_eatRegExpUnicodeEscapeSequence(e, !1) || !e.switchU && this.regexp_eatLegacyOctalEscapeSequence(e) || this.regexp_eatIdentityEscape(e);
  }, c.regexp_eatCControlLetter = function (e) {
    var t = e.pos;
    if (e.eat(99)) {
      if (this.regexp_eatControlLetter(e)) return !0;
      e.pos = t;
    }
    return !1;
  }, c.regexp_eatZero = function (e) {
    return e.current() === 48 && !he(e.lookahead()) ? (e.lastIntValue = 0, e.advance(), !0) : !1;
  }, c.regexp_eatControlEscape = function (e) {
    var t = e.current();
    return t === 116 ? (e.lastIntValue = 9, e.advance(), !0) : t === 110 ? (e.lastIntValue = 10, e.advance(), !0) : t === 118 ? (e.lastIntValue = 11, e.advance(), !0) : t === 102 ? (e.lastIntValue = 12, e.advance(), !0) : t === 114 ? (e.lastIntValue = 13, e.advance(), !0) : !1;
  }, c.regexp_eatControlLetter = function (e) {
    var t = e.current();
    return st(t) ? (e.lastIntValue = t % 32, e.advance(), !0) : !1;
  };
  function st(e) {
    return e >= 65 && e <= 90 || e >= 97 && e <= 122;
  }
  c.regexp_eatRegExpUnicodeEscapeSequence = function (e, t) {
    t === void 0 && (t = !1);
    var i = e.pos,
      s = t || e.switchU;
    if (e.eat(117)) {
      if (this.regexp_eatFixedHexDigits(e, 4)) {
        var r = e.lastIntValue;
        if (s && r >= 55296 && r <= 56319) {
          var n = e.pos;
          if (e.eat(92) && e.eat(117) && this.regexp_eatFixedHexDigits(e, 4)) {
            var u = e.lastIntValue;
            if (u >= 56320 && u <= 57343) return e.lastIntValue = (r - 55296) * 1024 + (u - 56320) + 65536, !0;
          }
          e.pos = n, e.lastIntValue = r;
        }
        return !0;
      }
      if (s && e.eat(123) && this.regexp_eatHexDigits(e) && e.eat(125) && Dt(e.lastIntValue)) return !0;
      s && e.raise("Invalid unicode escape"), e.pos = i;
    }
    return !1;
  };
  function Dt(e) {
    return e >= 0 && e <= 1114111;
  }
  c.regexp_eatIdentityEscape = function (e) {
    if (e.switchU) return this.regexp_eatSyntaxCharacter(e) ? !0 : e.eat(47) ? (e.lastIntValue = 47, !0) : !1;
    var t = e.current();
    return t !== 99 && (!e.switchN || t !== 107) ? (e.lastIntValue = t, e.advance(), !0) : !1;
  }, c.regexp_eatDecimalEscape = function (e) {
    e.lastIntValue = 0;
    var t = e.current();
    if (t >= 49 && t <= 57) {
      do e.lastIntValue = 10 * e.lastIntValue + (t - 48), e.advance(); while ((t = e.current()) >= 48 && t <= 57);
      return !0;
    }
    return !1;
  };
  var at = 0,
    O = 1,
    N = 2;
  c.regexp_eatCharacterClassEscape = function (e) {
    var t = e.current();
    if (Mt(t)) return e.lastIntValue = -1, e.advance(), O;
    var i = !1;
    if (e.switchU && this.options.ecmaVersion >= 9 && ((i = t === 80) || t === 112)) {
      e.lastIntValue = -1, e.advance();
      var s;
      if (e.eat(123) && (s = this.regexp_eatUnicodePropertyValueExpression(e)) && e.eat(125)) return i && s === N && e.raise("Invalid property name"), s;
      e.raise("Invalid property name");
    }
    return at;
  };
  function Mt(e) {
    return e === 100 || e === 68 || e === 115 || e === 83 || e === 119 || e === 87;
  }
  c.regexp_eatUnicodePropertyValueExpression = function (e) {
    var t = e.pos;
    if (this.regexp_eatUnicodePropertyName(e) && e.eat(61)) {
      var i = e.lastStringValue;
      if (this.regexp_eatUnicodePropertyValue(e)) {
        var s = e.lastStringValue;
        return this.regexp_validateUnicodePropertyNameAndValue(e, i, s), O;
      }
    }
    if (e.pos = t, this.regexp_eatLoneUnicodePropertyNameOrValue(e)) {
      var r = e.lastStringValue;
      return this.regexp_validateUnicodePropertyNameOrValue(e, r);
    }
    return at;
  }, c.regexp_validateUnicodePropertyNameAndValue = function (e, t, i) {
    Y(e.unicodeProperties.nonBinary, t) || e.raise("Invalid property name"), e.unicodeProperties.nonBinary[t].test(i) || e.raise("Invalid property value");
  }, c.regexp_validateUnicodePropertyNameOrValue = function (e, t) {
    if (e.unicodeProperties.binary.test(t)) return O;
    if (e.switchV && e.unicodeProperties.binaryOfStrings.test(t)) return N;
    e.raise("Invalid property name");
  }, c.regexp_eatUnicodePropertyName = function (e) {
    var t = 0;
    for (e.lastStringValue = ""; rt(t = e.current());) e.lastStringValue += F(t), e.advance();
    return e.lastStringValue !== "";
  };
  function rt(e) {
    return st(e) || e === 95;
  }
  c.regexp_eatUnicodePropertyValue = function (e) {
    var t = 0;
    for (e.lastStringValue = ""; Ut(t = e.current());) e.lastStringValue += F(t), e.advance();
    return e.lastStringValue !== "";
  };
  function Ut(e) {
    return rt(e) || he(e);
  }
  c.regexp_eatLoneUnicodePropertyNameOrValue = function (e) {
    return this.regexp_eatUnicodePropertyValue(e);
  }, c.regexp_eatCharacterClass = function (e) {
    if (e.eat(91)) {
      var t = e.eat(94),
        i = this.regexp_classContents(e);
      return e.eat(93) || e.raise("Unterminated character class"), t && i === N && e.raise("Negated character class may contain strings"), !0;
    }
    return !1;
  }, c.regexp_classContents = function (e) {
    return e.current() === 93 ? O : e.switchV ? this.regexp_classSetExpression(e) : (this.regexp_nonEmptyClassRanges(e), O);
  }, c.regexp_nonEmptyClassRanges = function (e) {
    for (; this.regexp_eatClassAtom(e);) {
      var t = e.lastIntValue;
      if (e.eat(45) && this.regexp_eatClassAtom(e)) {
        var i = e.lastIntValue;
        e.switchU && (t === -1 || i === -1) && e.raise("Invalid character class"), t !== -1 && i !== -1 && t > i && e.raise("Range out of order in character class");
      }
    }
  }, c.regexp_eatClassAtom = function (e) {
    var t = e.pos;
    if (e.eat(92)) {
      if (this.regexp_eatClassEscape(e)) return !0;
      if (e.switchU) {
        var i = e.current();
        (i === 99 || ot(i)) && e.raise("Invalid class escape"), e.raise("Invalid escape");
      }
      e.pos = t;
    }
    var s = e.current();
    return s !== 93 ? (e.lastIntValue = s, e.advance(), !0) : !1;
  }, c.regexp_eatClassEscape = function (e) {
    var t = e.pos;
    if (e.eat(98)) return e.lastIntValue = 8, !0;
    if (e.switchU && e.eat(45)) return e.lastIntValue = 45, !0;
    if (!e.switchU && e.eat(99)) {
      if (this.regexp_eatClassControlLetter(e)) return !0;
      e.pos = t;
    }
    return this.regexp_eatCharacterClassEscape(e) || this.regexp_eatCharacterEscape(e);
  }, c.regexp_classSetExpression = function (e) {
    var t = O,
      i;
    if (!this.regexp_eatClassSetRange(e)) if (i = this.regexp_eatClassSetOperand(e)) {
      i === N && (t = N);
      for (var s = e.pos; e.eatChars([38, 38]);) {
        if (e.current() !== 38 && (i = this.regexp_eatClassSetOperand(e))) {
          i !== N && (t = O);
          continue;
        }
        e.raise("Invalid character in character class");
      }
      if (s !== e.pos) return t;
      for (; e.eatChars([45, 45]);) this.regexp_eatClassSetOperand(e) || e.raise("Invalid character in character class");
      if (s !== e.pos) return t;
    } else e.raise("Invalid character in character class");
    for (;;) if (!this.regexp_eatClassSetRange(e)) {
      if (i = this.regexp_eatClassSetOperand(e), !i) return t;
      i === N && (t = N);
    }
  }, c.regexp_eatClassSetRange = function (e) {
    var t = e.pos;
    if (this.regexp_eatClassSetCharacter(e)) {
      var i = e.lastIntValue;
      if (e.eat(45) && this.regexp_eatClassSetCharacter(e)) {
        var s = e.lastIntValue;
        return i !== -1 && s !== -1 && i > s && e.raise("Range out of order in character class"), !0;
      }
      e.pos = t;
    }
    return !1;
  }, c.regexp_eatClassSetOperand = function (e) {
    return this.regexp_eatClassSetCharacter(e) ? O : this.regexp_eatClassStringDisjunction(e) || this.regexp_eatNestedClass(e);
  }, c.regexp_eatNestedClass = function (e) {
    var t = e.pos;
    if (e.eat(91)) {
      var i = e.eat(94),
        s = this.regexp_classContents(e);
      if (e.eat(93)) return i && s === N && e.raise("Negated character class may contain strings"), s;
      e.pos = t;
    }
    if (e.eat(92)) {
      var r = this.regexp_eatCharacterClassEscape(e);
      if (r) return r;
      e.pos = t;
    }
    return null;
  }, c.regexp_eatClassStringDisjunction = function (e) {
    var t = e.pos;
    if (e.eatChars([92, 113])) {
      if (e.eat(123)) {
        var i = this.regexp_classStringDisjunctionContents(e);
        if (e.eat(125)) return i;
      } else e.raise("Invalid escape");
      e.pos = t;
    }
    return null;
  }, c.regexp_classStringDisjunctionContents = function (e) {
    for (var t = this.regexp_classString(e); e.eat(124);) this.regexp_classString(e) === N && (t = N);
    return t;
  }, c.regexp_classString = function (e) {
    for (var t = 0; this.regexp_eatClassSetCharacter(e);) t++;
    return t === 1 ? O : N;
  }, c.regexp_eatClassSetCharacter = function (e) {
    var t = e.pos;
    if (e.eat(92)) return this.regexp_eatCharacterEscape(e) || this.regexp_eatClassSetReservedPunctuator(e) ? !0 : e.eat(98) ? (e.lastIntValue = 8, !0) : (e.pos = t, !1);
    var i = e.current();
    return i < 0 || i === e.lookahead() && qt(i) || jt(i) ? !1 : (e.advance(), e.lastIntValue = i, !0);
  };
  function qt(e) {
    return e === 33 || e >= 35 && e <= 38 || e >= 42 && e <= 44 || e === 46 || e >= 58 && e <= 64 || e === 94 || e === 96 || e === 126;
  }
  function jt(e) {
    return e === 40 || e === 41 || e === 45 || e === 47 || e >= 91 && e <= 93 || e >= 123 && e <= 125;
  }
  c.regexp_eatClassSetReservedPunctuator = function (e) {
    var t = e.current();
    return Gt(t) ? (e.lastIntValue = t, e.advance(), !0) : !1;
  };
  function Gt(e) {
    return e === 33 || e === 35 || e === 37 || e === 38 || e === 44 || e === 45 || e >= 58 && e <= 62 || e === 64 || e === 96 || e === 126;
  }
  c.regexp_eatClassControlLetter = function (e) {
    var t = e.current();
    return he(t) || t === 95 ? (e.lastIntValue = t % 32, e.advance(), !0) : !1;
  }, c.regexp_eatHexEscapeSequence = function (e) {
    var t = e.pos;
    if (e.eat(120)) {
      if (this.regexp_eatFixedHexDigits(e, 2)) return !0;
      e.switchU && e.raise("Invalid escape"), e.pos = t;
    }
    return !1;
  }, c.regexp_eatDecimalDigits = function (e) {
    var t = e.pos,
      i = 0;
    for (e.lastIntValue = 0; he(i = e.current());) e.lastIntValue = 10 * e.lastIntValue + (i - 48), e.advance();
    return e.pos !== t;
  };
  function he(e) {
    return e >= 48 && e <= 57;
  }
  c.regexp_eatHexDigits = function (e) {
    var t = e.pos,
      i = 0;
    for (e.lastIntValue = 0; nt(i = e.current());) e.lastIntValue = 16 * e.lastIntValue + ut(i), e.advance();
    return e.pos !== t;
  };
  function nt(e) {
    return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
  }
  function ut(e) {
    return e >= 65 && e <= 70 ? 10 + (e - 65) : e >= 97 && e <= 102 ? 10 + (e - 97) : e - 48;
  }
  c.regexp_eatLegacyOctalEscapeSequence = function (e) {
    if (this.regexp_eatOctalDigit(e)) {
      var t = e.lastIntValue;
      if (this.regexp_eatOctalDigit(e)) {
        var i = e.lastIntValue;
        t <= 3 && this.regexp_eatOctalDigit(e) ? e.lastIntValue = t * 64 + i * 8 + e.lastIntValue : e.lastIntValue = t * 8 + i;
      } else e.lastIntValue = t;
      return !0;
    }
    return !1;
  }, c.regexp_eatOctalDigit = function (e) {
    var t = e.current();
    return ot(t) ? (e.lastIntValue = t - 48, e.advance(), !0) : (e.lastIntValue = 0, !1);
  };
  function ot(e) {
    return e >= 48 && e <= 55;
  }
  c.regexp_eatFixedHexDigits = function (e, t) {
    var i = e.pos;
    e.lastIntValue = 0;
    for (var s = 0; s < t; ++s) {
      var r = e.current();
      if (!nt(r)) return e.pos = i, !1;
      e.lastIntValue = 16 * e.lastIntValue + ut(r), e.advance();
    }
    return !0;
  };
  var ce = function (t) {
      this.type = t.type, this.value = t.value, this.start = t.start, this.end = t.end, t.options.locations && (this.loc = new X(t, t.startLoc, t.endLoc)), t.options.ranges && (this.range = [t.start, t.end]);
    },
    x = y.prototype;
  x.next = function (e) {
    !e && this.type.keyword && this.containsEsc && this.raiseRecoverable(this.start, "Escape sequence in keyword " + this.type.keyword), this.options.onToken && this.options.onToken(new ce(this)), this.lastTokEnd = this.end, this.lastTokStart = this.start, this.lastTokEndLoc = this.endLoc, this.lastTokStartLoc = this.startLoc, this.nextToken();
  }, x.getToken = function () {
    return this.next(), new ce(this);
  }, typeof Symbol < "u" && (x[Symbol.iterator] = function () {
    var e = this;
    return {
      next: function () {
        var t = e.getToken();
        return {
          done: t.type === a.eof,
          value: t
        };
      }
    };
  }), x.nextToken = function () {
    var e = this.curContext();
    if ((!e || !e.preserveSpace) && this.skipSpace(), this.start = this.pos, this.options.locations && (this.startLoc = this.curPosition()), this.pos >= this.input.length) return this.finishToken(a.eof);
    if (e.override) return e.override(this);
    this.readToken(this.fullCharCodeAtPos());
  }, x.readToken = function (e) {
    return V(e, this.options.ecmaVersion >= 6) || e === 92 ? this.readWord() : this.getTokenFromCode(e);
  }, x.fullCharCodeAtPos = function () {
    var e = this.input.charCodeAt(this.pos);
    if (e <= 55295 || e >= 56320) return e;
    var t = this.input.charCodeAt(this.pos + 1);
    return t <= 56319 || t >= 57344 ? e : (e << 10) + t - 56613888;
  }, x.skipBlockComment = function () {
    var e = this.options.onComment && this.curPosition(),
      t = this.pos,
      i = this.input.indexOf("*/", this.pos += 2);
    if (i === -1 && this.raise(this.pos - 2, "Unterminated comment"), this.pos = i + 2, this.options.locations) for (var s = void 0, r = t; (s = Ie(this.input, r, this.pos)) > -1;) ++this.curLine, r = this.lineStart = s;
    this.options.onComment && this.options.onComment(!0, this.input.slice(t + 2, i), t, this.pos, e, this.curPosition());
  }, x.skipLineComment = function (e) {
    for (var t = this.pos, i = this.options.onComment && this.curPosition(), s = this.input.charCodeAt(this.pos += e); this.pos < this.input.length && !U(s);) s = this.input.charCodeAt(++this.pos);
    this.options.onComment && this.options.onComment(!1, this.input.slice(t + e, this.pos), t, this.pos, i, this.curPosition());
  }, x.skipSpace = function () {
    e: for (; this.pos < this.input.length;) {
      var e = this.input.charCodeAt(this.pos);
      switch (e) {
        case 32:
        case 160:
          ++this.pos;
          break;
        case 13:
          this.input.charCodeAt(this.pos + 1) === 10 && ++this.pos;
        case 10:
        case 8232:
        case 8233:
          ++this.pos, this.options.locations && (++this.curLine, this.lineStart = this.pos);
          break;
        case 47:
          switch (this.input.charCodeAt(this.pos + 1)) {
            case 42:
              this.skipBlockComment();
              break;
            case 47:
              this.skipLineComment(2);
              break;
            default:
              break e;
          }
          break;
        default:
          if (e > 8 && e < 14 || e >= 5760 && xe.test(String.fromCharCode(e))) ++this.pos;else break e;
      }
    }
  }, x.finishToken = function (e, t) {
    this.end = this.pos, this.options.locations && (this.endLoc = this.curPosition());
    var i = this.type;
    this.type = e, this.value = t, this.updateContext(i);
  }, x.readToken_dot = function () {
    var e = this.input.charCodeAt(this.pos + 1);
    if (e >= 48 && e <= 57) return this.readNumber(!0);
    var t = this.input.charCodeAt(this.pos + 2);
    return this.options.ecmaVersion >= 6 && e === 46 && t === 46 ? (this.pos += 3, this.finishToken(a.ellipsis)) : (++this.pos, this.finishToken(a.dot));
  }, x.readToken_slash = function () {
    var e = this.input.charCodeAt(this.pos + 1);
    return this.exprAllowed ? (++this.pos, this.readRegexp()) : e === 61 ? this.finishOp(a.assign, 2) : this.finishOp(a.slash, 1);
  }, x.readToken_mult_modulo_exp = function (e) {
    var t = this.input.charCodeAt(this.pos + 1),
      i = 1,
      s = e === 42 ? a.star : a.modulo;
    return this.options.ecmaVersion >= 7 && e === 42 && t === 42 && (++i, s = a.starstar, t = this.input.charCodeAt(this.pos + 2)), t === 61 ? this.finishOp(a.assign, i + 1) : this.finishOp(s, i);
  }, x.readToken_pipe_amp = function (e) {
    var t = this.input.charCodeAt(this.pos + 1);
    if (t === e) {
      if (this.options.ecmaVersion >= 12) {
        var i = this.input.charCodeAt(this.pos + 2);
        if (i === 61) return this.finishOp(a.assign, 3);
      }
      return this.finishOp(e === 124 ? a.logicalOR : a.logicalAND, 2);
    }
    return t === 61 ? this.finishOp(a.assign, 2) : this.finishOp(e === 124 ? a.bitwiseOR : a.bitwiseAND, 1);
  }, x.readToken_caret = function () {
    var e = this.input.charCodeAt(this.pos + 1);
    return e === 61 ? this.finishOp(a.assign, 2) : this.finishOp(a.bitwiseXOR, 1);
  }, x.readToken_plus_min = function (e) {
    var t = this.input.charCodeAt(this.pos + 1);
    return t === e ? t === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 && (this.lastTokEnd === 0 || S.test(this.input.slice(this.lastTokEnd, this.pos))) ? (this.skipLineComment(3), this.skipSpace(), this.nextToken()) : this.finishOp(a.incDec, 2) : t === 61 ? this.finishOp(a.assign, 2) : this.finishOp(a.plusMin, 1);
  }, x.readToken_lt_gt = function (e) {
    var t = this.input.charCodeAt(this.pos + 1),
      i = 1;
    return t === e ? (i = e === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2, this.input.charCodeAt(this.pos + i) === 61 ? this.finishOp(a.assign, i + 1) : this.finishOp(a.bitShift, i)) : t === 33 && e === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 && this.input.charCodeAt(this.pos + 3) === 45 ? (this.skipLineComment(4), this.skipSpace(), this.nextToken()) : (t === 61 && (i = 2), this.finishOp(a.relational, i));
  }, x.readToken_eq_excl = function (e) {
    var t = this.input.charCodeAt(this.pos + 1);
    return t === 61 ? this.finishOp(a.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2) : e === 61 && t === 62 && this.options.ecmaVersion >= 6 ? (this.pos += 2, this.finishToken(a.arrow)) : this.finishOp(e === 61 ? a.eq : a.prefix, 1);
  }, x.readToken_question = function () {
    var e = this.options.ecmaVersion;
    if (e >= 11) {
      var t = this.input.charCodeAt(this.pos + 1);
      if (t === 46) {
        var i = this.input.charCodeAt(this.pos + 2);
        if (i < 48 || i > 57) return this.finishOp(a.questionDot, 2);
      }
      if (t === 63) {
        if (e >= 12) {
          var s = this.input.charCodeAt(this.pos + 2);
          if (s === 61) return this.finishOp(a.assign, 3);
        }
        return this.finishOp(a.coalesce, 2);
      }
    }
    return this.finishOp(a.question, 1);
  }, x.readToken_numberSign = function () {
    var e = this.options.ecmaVersion,
      t = 35;
    if (e >= 13 && (++this.pos, t = this.fullCharCodeAtPos(), V(t, !0) || t === 92)) return this.finishToken(a.privateId, this.readWord1());
    this.raise(this.pos, "Unexpected character '" + F(t) + "'");
  }, x.getTokenFromCode = function (e) {
    switch (e) {
      case 46:
        return this.readToken_dot();
      case 40:
        return ++this.pos, this.finishToken(a.parenL);
      case 41:
        return ++this.pos, this.finishToken(a.parenR);
      case 59:
        return ++this.pos, this.finishToken(a.semi);
      case 44:
        return ++this.pos, this.finishToken(a.comma);
      case 91:
        return ++this.pos, this.finishToken(a.bracketL);
      case 93:
        return ++this.pos, this.finishToken(a.bracketR);
      case 123:
        return ++this.pos, this.finishToken(a.braceL);
      case 125:
        return ++this.pos, this.finishToken(a.braceR);
      case 58:
        return ++this.pos, this.finishToken(a.colon);
      case 96:
        if (this.options.ecmaVersion < 6) break;
        return ++this.pos, this.finishToken(a.backQuote);
      case 48:
        var t = this.input.charCodeAt(this.pos + 1);
        if (t === 120 || t === 88) return this.readRadixNumber(16);
        if (this.options.ecmaVersion >= 6) {
          if (t === 111 || t === 79) return this.readRadixNumber(8);
          if (t === 98 || t === 66) return this.readRadixNumber(2);
        }
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        return this.readNumber(!1);
      case 34:
      case 39:
        return this.readString(e);
      case 47:
        return this.readToken_slash();
      case 37:
      case 42:
        return this.readToken_mult_modulo_exp(e);
      case 124:
      case 38:
        return this.readToken_pipe_amp(e);
      case 94:
        return this.readToken_caret();
      case 43:
      case 45:
        return this.readToken_plus_min(e);
      case 60:
      case 62:
        return this.readToken_lt_gt(e);
      case 61:
      case 33:
        return this.readToken_eq_excl(e);
      case 63:
        return this.readToken_question();
      case 126:
        return this.finishOp(a.prefix, 1);
      case 35:
        return this.readToken_numberSign();
    }
    this.raise(this.pos, "Unexpected character '" + F(e) + "'");
  }, x.finishOp = function (e, t) {
    var i = this.input.slice(this.pos, this.pos + t);
    return this.pos += t, this.finishToken(e, i);
  }, x.readRegexp = function () {
    for (var e, t, i = this.pos;;) {
      this.pos >= this.input.length && this.raise(i, "Unterminated regular expression");
      var s = this.input.charAt(this.pos);
      if (S.test(s) && this.raise(i, "Unterminated regular expression"), e) e = !1;else {
        if (s === "[") t = !0;else if (s === "]" && t) t = !1;else if (s === "/" && !t) break;
        e = s === "\\";
      }
      ++this.pos;
    }
    var r = this.input.slice(i, this.pos);
    ++this.pos;
    var n = this.pos,
      u = this.readWord1();
    this.containsEsc && this.unexpected(n);
    var o = this.regexpState || (this.regexpState = new L(this));
    o.reset(i, r, u), this.validateRegExpFlags(o), this.validateRegExpPattern(o);
    var h = null;
    try {
      h = new RegExp(r, u);
    } catch {}
    return this.finishToken(a.regexp, {
      pattern: r,
      flags: u,
      value: h
    });
  }, x.readInt = function (e, t, i) {
    for (var s = this.options.ecmaVersion >= 12 && t === void 0, r = i && this.input.charCodeAt(this.pos) === 48, n = this.pos, u = 0, o = 0, h = 0, f = t ?? 1 / 0; h < f; ++h, ++this.pos) {
      var d = this.input.charCodeAt(this.pos),
        C = void 0;
      if (s && d === 95) {
        r && this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals"), o === 95 && this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore"), h === 0 && this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits"), o = d;
        continue;
      }
      if (d >= 97 ? C = d - 97 + 10 : d >= 65 ? C = d - 65 + 10 : d >= 48 && d <= 57 ? C = d - 48 : C = 1 / 0, C >= e) break;
      o = d, u = u * e + C;
    }
    return s && o === 95 && this.raiseRecoverable(this.pos - 1, "Numeric separator is not allowed at the last of digits"), this.pos === n || t != null && this.pos - n !== t ? null : u;
  };
  function Ht(e, t) {
    return t ? parseInt(e, 8) : parseFloat(e.replace(/_/g, ""));
  }
  function ht(e) {
    return typeof BigInt != "function" ? null : BigInt(e.replace(/_/g, ""));
  }
  x.readRadixNumber = function (e) {
    var t = this.pos;
    this.pos += 2;
    var i = this.readInt(e);
    return i == null && this.raise(this.start + 2, "Expected number in radix " + e), this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110 ? (i = ht(this.input.slice(t, this.pos)), ++this.pos) : V(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number"), this.finishToken(a.num, i);
  }, x.readNumber = function (e) {
    var t = this.pos;
    !e && this.readInt(10, void 0, !0) === null && this.raise(t, "Invalid number");
    var i = this.pos - t >= 2 && this.input.charCodeAt(t) === 48;
    i && this.strict && this.raise(t, "Invalid number");
    var s = this.input.charCodeAt(this.pos);
    if (!i && !e && this.options.ecmaVersion >= 11 && s === 110) {
      var r = ht(this.input.slice(t, this.pos));
      return ++this.pos, V(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number"), this.finishToken(a.num, r);
    }
    i && /[89]/.test(this.input.slice(t, this.pos)) && (i = !1), s === 46 && !i && (++this.pos, this.readInt(10), s = this.input.charCodeAt(this.pos)), (s === 69 || s === 101) && !i && (s = this.input.charCodeAt(++this.pos), (s === 43 || s === 45) && ++this.pos, this.readInt(10) === null && this.raise(t, "Invalid number")), V(this.fullCharCodeAtPos()) && this.raise(this.pos, "Identifier directly after number");
    var n = Ht(this.input.slice(t, this.pos), i);
    return this.finishToken(a.num, n);
  }, x.readCodePoint = function () {
    var e = this.input.charCodeAt(this.pos),
      t;
    if (e === 123) {
      this.options.ecmaVersion < 6 && this.unexpected();
      var i = ++this.pos;
      t = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos), ++this.pos, t > 1114111 && this.invalidStringToken(i, "Code point out of bounds");
    } else t = this.readHexChar(4);
    return t;
  }, x.readString = function (e) {
    for (var t = "", i = ++this.pos;;) {
      this.pos >= this.input.length && this.raise(this.start, "Unterminated string constant");
      var s = this.input.charCodeAt(this.pos);
      if (s === e) break;
      s === 92 ? (t += this.input.slice(i, this.pos), t += this.readEscapedChar(!1), i = this.pos) : s === 8232 || s === 8233 ? (this.options.ecmaVersion < 10 && this.raise(this.start, "Unterminated string constant"), ++this.pos, this.options.locations && (this.curLine++, this.lineStart = this.pos)) : (U(s) && this.raise(this.start, "Unterminated string constant"), ++this.pos);
    }
    return t += this.input.slice(i, this.pos++), this.finishToken(a.string, t);
  };
  var ct = {};