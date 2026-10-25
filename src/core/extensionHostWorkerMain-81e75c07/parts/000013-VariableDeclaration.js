var hasOwnProperty2 = Object.prototype.hasOwnProperty,
  defaultConfig = {
    regexParsingWithErrorRecovery: !0
  },
  errorEmptyString = localize(1818, null),
  hintEmptyString = localize(1819, null),
  errorNoInAfterNot = localize(1820, null),
  errorClosingParenthesis = localize(1821, null),
  errorUnexpectedToken = localize(1822, null),
  hintUnexpectedToken = localize(1823, null),
  errorUnexpectedEOF = localize(1824, null),
  hintUnexpectedEOF = localize(1825, null),
  _Parser = class ta {
    constructor(a = defaultConfig) {
      this._config = a, this._scanner = new Scanner(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
    }
    get lexingErrors() {
      return this._scanner.errors;
    }
    get parsingErrors() {
      return this._parsingErrors;
    }
    parse(a) {
      if (a === "") {
        this._parsingErrors.push({
          message: errorEmptyString,
          offset: 0,
          lexeme: "",
          additionalInfo: hintEmptyString
        });
        return;
      }
      this._tokens = this._scanner.reset(a).scan(), this._current = 0, this._parsingErrors = [];
      try {
        const n = this._expr();
        if (!this._isAtEnd()) {
          const t = this._peek(),
            s = t.type === 17 ? hintUnexpectedToken : void 0;
          throw this._parsingErrors.push({
            message: errorUnexpectedToken,
            offset: t.offset,
            lexeme: Scanner.getLexeme(t),
            additionalInfo: s
          }), ta._parseError;
        }
        return n;
      } catch (n) {
        if (n !== ta._parseError) throw n;
        return;
      }
    }
    _expr() {
      return this._or();
    }
    _or() {
      const a = [this._and()];
      for (; this._matchOne(16);) {
        const n = this._and();
        a.push(n);
      }
      return a.length === 1 ? a[0] : ContextKeyExpr.or(...a);
    }
    _and() {
      const a = [this._term()];
      for (; this._matchOne(15);) {
        const n = this._term();
        a.push(n);
      }
      return a.length === 1 ? a[0] : ContextKeyExpr.and(...a);
    }
    _term() {
      if (this._matchOne(2)) {
        const a = this._peek();
        switch (a.type) {
          case 11:
            return this._advance(), ContextKeyFalseExpr.INSTANCE;
          case 12:
            return this._advance(), ContextKeyTrueExpr.INSTANCE;
          case 0:
            {
              this._advance();
              const n = this._expr();
              return this._consume(1, errorClosingParenthesis), n?.negate();
            }
          case 17:
            return this._advance(), ContextKeyNotExpr.create(a.lexeme);
          default:
            throw this._errExpectedButGot("KEY | true | false | '(' expression ')'", a);
        }
      }
      return this._primary();
    }
    _primary() {
      const a = this._peek();
      switch (a.type) {
        case 11:
          return this._advance(), ContextKeyExpr.true();
        case 12:
          return this._advance(), ContextKeyExpr.false();
        case 0:
          {
            this._advance();
            const n = this._expr();
            return this._consume(1, errorClosingParenthesis), n;
          }
        case 17:
          {
            if (a.lexeme.startsWith("@")) {
              this._advance();
              const s = a.lexeme.substring(1);
              if (s.startsWith("!")) {
                const o = s.substring(1),
                  i = getContextKeyFunction(o);
                if (i) return ContextKeyArbitraryFunctionExpr.createWithoutRegistration(s, () => !i());
              }
              const r = getContextKeyFunction(s) || (() => !1);
              return ContextKeyArbitraryFunctionExpr.createWithoutRegistration(s, r);
            }
            const n = a.lexeme;
            if (this._advance(), this._matchOne(9)) {
              const s = this._peek();
              if (!this._config.regexParsingWithErrorRecovery) {
                if (this._advance(), s.type !== 10) throw this._errExpectedButGot("REGEX", s);
                const r = s.lexeme,
                  o = r.lastIndexOf("/"),
                  i = o === r.length - 1 ? void 0 : this._removeFlagsGY(r.substring(o + 1));
                let l;
                try {
                  l = new RegExp(r.substring(1, o), i);
                } catch {
                  throw this._errExpectedButGot("REGEX", s);
                }
                return ContextKeyRegexExpr.create(n, l);
              }
              switch (s.type) {
                case 10:
                case 19:
                  {
                    const r = [s.lexeme];
                    this._advance();
                    let o = this._peek(),
                      i = 0;
                    for (let u = 0; u < s.lexeme.length; u++) s.lexeme.charCodeAt(u) === CharCode.OpenParen ? i++ : s.lexeme.charCodeAt(u) === CharCode.CloseParen && i--;
                    for (; !this._isAtEnd() && o.type !== 15 && o.type !== 16;) {
                      switch (o.type) {
                        case 0:
                          i++;
                          break;
                        case 1:
                          i--;
                          break;
                        case 10:
                        case 18:
                          for (let u = 0; u < o.lexeme.length; u++) o.lexeme.charCodeAt(u) === CharCode.OpenParen ? i++ : s.lexeme.charCodeAt(u) === CharCode.CloseParen && i--;
                      }
                      if (i < 0) break;
                      r.push(Scanner.getLexeme(o)), this._advance(), o = this._peek();
                    }
                    const l = r.join(""),
                      m = l.lastIndexOf("/"),
                      d = m === l.length - 1 ? void 0 : this._removeFlagsGY(l.substring(m + 1));
                    let c;
                    try {
                      c = new RegExp(l.substring(1, m), d);
                    } catch {
                      throw this._errExpectedButGot("REGEX", s);
                    }
                    return ContextKeyExpr.regex(n, c);
                  }
                case 18:
                  {
                    const r = s.lexeme;
                    this._advance();
                    let o = null;
                    if (!isFalsyOrWhitespace(r)) {
                      const i = r.indexOf("/"),
                        l = r.lastIndexOf("/");
                      if (i !== l && i >= 0) {
                        const m = r.slice(i + 1, l),
                          d = r[l + 1] === "i" ? "i" : "";
                        try {
                          o = new RegExp(m, d);
                        } catch {
                          throw this._errExpectedButGot("REGEX", s);
                        }
                      }
                    }
                    if (o === null) throw this._errExpectedButGot("REGEX", s);
                    return ContextKeyRegexExpr.create(n, o);
                  }
                default:
                  throw this._errExpectedButGot("REGEX", this._peek());
              }
            }
            if (this._matchOne(14)) {
              this._consume(13, errorNoInAfterNot);
              const s = this._value();
              return ContextKeyExpr.notIn(n, s);
            }
            switch (this._peek().type) {
              case 3:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return ContextKeyExpr.equals(n, s);
                  switch (s) {
                    case "true":
                      return ContextKeyExpr.has(n);
                    case "false":
                      return ContextKeyExpr.not(n);
                    default:
                      return ContextKeyExpr.equals(n, s);
                  }
                }
              case 4:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return ContextKeyExpr.notEquals(n, s);
                  switch (s) {
                    case "true":
                      return ContextKeyExpr.not(n);
                    case "false":
                      return ContextKeyExpr.has(n);
                    default:
                      return ContextKeyExpr.notEquals(n, s);
                  }
                }
              case 5:
                return this._advance(), ContextKeySmallerExpr.create(n, this._value());
              case 6:
                return this._advance(), ContextKeySmallerEqualsExpr.create(n, this._value());
              case 7:
                return this._advance(), ContextKeyGreaterExpr.create(n, this._value());
              case 8:
                return this._advance(), ContextKeyGreaterEqualsExpr.create(n, this._value());
              case 13:
                return this._advance(), ContextKeyExpr.in(n, this._value());
              default:
                return ContextKeyExpr.has(n);
            }
          }
        case 20:
          throw this._parsingErrors.push({
            message: errorUnexpectedEOF,
            offset: a.offset,
            lexeme: "",
            additionalInfo: hintUnexpectedEOF
          }), ta._parseError;
        default:
          throw this._errExpectedButGot(`true | false | KEY 
	| KEY '=~' REGEX 
	| KEY ('==' | '!=' | '<' | '<=' | '>' | '>=' | 'in' | 'not' 'in') value`, this._peek());
      }
    }
    _value() {
      const a = this._peek();
      switch (a.type) {
        case 17:
        case 18:
          return this._advance(), a.lexeme;
        case 11:
          return this._advance(), "true";
        case 12:
          return this._advance(), "false";
        case 13:
          return this._advance(), "in";
        default:
          return "";
      }
    }
    _removeFlagsGY(a) {
      return a.replaceAll(this._flagsGYRe, "");
    }
    _previous() {
      return this._tokens[this._current - 1];
    }
    _matchOne(a) {
      return this._check(a) ? (this._advance(), !0) : !1;
    }
    _advance() {
      return this._isAtEnd() || this._current++, this._previous();
    }
    _consume(a, n) {
      if (this._check(a)) return this._advance();
      throw this._errExpectedButGot(n, this._peek());
    }
    _errExpectedButGot(a, n, t) {
      const s = localize(1826, null, a, Scanner.getLexeme(n)),
        r = n.offset,
        o = Scanner.getLexeme(n);
      return this._parsingErrors.push({
        message: s,
        offset: r,
        lexeme: o,
        additionalInfo: t
      }), ta._parseError;
    }
    _check(a) {
      return this._peek().type === a;
    }
    _peek() {
      return this._tokens[this._current];
    }
    _isAtEnd() {
      return this._peek().type === 20;
    }
  };
_Parser._parseError = new Error();
var Parser = _Parser,
  ContextKeyExpr = class {
    static false() {
      return ContextKeyFalseExpr.INSTANCE;
    }
    static true() {
      return ContextKeyTrueExpr.INSTANCE;
    }
    static has(e) {
      return ContextKeyDefinedExpr.create(e);
    }
    static equals(e, a) {
      return ContextKeyEqualsExpr.create(e, a);
    }
    static notEquals(e, a) {
      return ContextKeyNotEqualsExpr.create(e, a);
    }
    static regex(e, a) {
      return ContextKeyRegexExpr.create(e, a);
    }
    static in(e, a) {
      return ContextKeyInExpr.create(e, a);
    }
    static notIn(e, a) {
      return ContextKeyNotInExpr.create(e, a);
    }
    static not(e) {
      return ContextKeyNotExpr.create(e);
    }
    static and(...e) {
      return ContextKeyAndExpr.create(e, null, !0);
    }
    static or(...e) {
      return ContextKeyOrExpr.create(e, null, !0);
    }
    static greater(e, a) {
      return ContextKeyGreaterExpr.create(e, a);
    }
    static greaterEquals(e, a) {
      return ContextKeyGreaterEqualsExpr.create(e, a);
    }
    static smaller(e, a) {
      return ContextKeySmallerExpr.create(e, a);
    }
    static smallerEquals(e, a) {
      return ContextKeySmallerEqualsExpr.create(e, a);
    }
    static function(e, a) {
      return ContextKeyArbitraryFunctionExpr.create(e, a);
    }
    static deserialize(e) {
      return e == null ? void 0 : this._parser.parse(e);
    }
  };
ContextKeyExpr._parser = new Parser({
  regexParsingWithErrorRecovery: !1
});
function validateWhenClauses(e) {
  const a = new Parser({
    regexParsingWithErrorRecovery: !1
  });
  return e.map(n => (a.parse(n), a.lexingErrors.length > 0 ? a.lexingErrors.map(t => ({
    errorMessage: t.additionalInfo ? localize(1827, null, t.additionalInfo) : localize(1828, null),
    offset: t.offset,
    length: t.lexeme.length
  })) : a.parsingErrors.length > 0 ? a.parsingErrors.map(t => ({
    errorMessage: t.additionalInfo ? `${t.message}. ${t.additionalInfo}` : t.message,
    offset: t.offset,
    length: t.lexeme.length
  })) : []));
}
function cmp(e, a) {
  return e.cmp(a);
}
var ContextKeyArbitraryFunctionExpr = class Mn {
    constructor(a, n) {
      this.type = 16, this.id = a, this.fn = n;
    }
    static create(a, n) {
      return registerContextKeyFunction(a, n), new Mn(a, n);
    }
    static createWithoutRegistration(a, n) {
      return new Mn(a, n);
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp1(this.id, a.id);
    }
    equals(a) {
      return a.type === this.type && this.id === a.id;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return this.fn();
    }
    serialize() {
      return `@${this.id}`;
    }
    keys() {
      return [];
    }
    map(a) {
      return this;
    }
    negate() {
      return Mn.createWithoutRegistration(`!${this.id}`, () => !this.fn());
    }
  },
  _ContextKeyFalseExpr = class {
    constructor() {
      this.type = 0;
    }
    cmp(a) {
      return this.type - a.type;
    }
    equals(a) {
      return a.type === this.type;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return !1;
    }
    serialize() {
      return "false";
    }
    keys() {
      return [];
    }
    map(a) {
      return this;
    }
    negate() {
      return ContextKeyTrueExpr.INSTANCE;
    }
  };
_ContextKeyFalseExpr.INSTANCE = new _ContextKeyFalseExpr();
var ContextKeyFalseExpr = _ContextKeyFalseExpr,
  _ContextKeyTrueExpr = class {
    constructor() {
      this.type = 1;
    }
    cmp(a) {
      return this.type - a.type;
    }
    equals(a) {
      return a.type === this.type;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return !0;
    }
    serialize() {
      return "true";
    }
    keys() {
      return [];
    }
    map(a) {
      return this;
    }
    negate() {
      return ContextKeyFalseExpr.INSTANCE;
    }
  };
_ContextKeyTrueExpr.INSTANCE = new _ContextKeyTrueExpr();
var ContextKeyTrueExpr = _ContextKeyTrueExpr,
  ContextKeyDefinedExpr = class Wt {
    constructor(a, n) {
      this.key = a, this.negated = n, this.type = 2;
    }
    static create(a, n = null) {
      const t = CONSTANT_VALUES.get(a);
      return typeof t == "boolean" ? t ? ContextKeyTrueExpr.INSTANCE : ContextKeyFalseExpr.INSTANCE : new Wt(a, n);
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp1(this.key, a.key);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key : !1;
    }
    substituteConstants() {
      const a = CONSTANT_VALUES.get(this.key);
      return typeof a == "boolean" ? a ? ContextKeyTrueExpr.INSTANCE : ContextKeyFalseExpr.INSTANCE : this;
    }
    evaluate(a) {
      return !!a.getValue(this.key);
    }
    serialize() {
      return this.key;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapDefined(this.key);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyNotExpr.create(this.key, this)), this.negated;
    }
  },
  ContextKeyEqualsExpr = class Kt {
    constructor(a, n, t) {
      this.key = a, this.value = n, this.negated = t, this.type = 4;
    }
    static create(a, n, t = null) {
      if (typeof n == "boolean") return n ? ContextKeyDefinedExpr.create(a, t) : ContextKeyNotExpr.create(a, t);
      const s = CONSTANT_VALUES.get(a);
      return typeof s == "boolean" ? n === (s ? "true" : "false") ? ContextKeyTrueExpr.INSTANCE : ContextKeyFalseExpr.INSTANCE : new Kt(a, n, t);
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp2(this.key, this.value, a.key, a.value);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key && this.value === a.value : !1;
    }
    substituteConstants() {
      const a = CONSTANT_VALUES.get(this.key);
      if (typeof a == "boolean") {
        const n = a ? "true" : "false";
        return this.value === n ? ContextKeyTrueExpr.INSTANCE : ContextKeyFalseExpr.INSTANCE;
      }
      return this;
    }
    evaluate(a) {
      return a.getValue(this.key) == this.value;
    }
    serialize() {
      return `${this.key} == '${this.value}'`;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyNotEqualsExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeyInExpr = class $t {
    constructor(a, n) {
      this.key = a, this.valueKey = n, this.type = 10, this.negated = null;
    }
    static create(a, n) {
      return new $t(a, n);
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp2(this.key, this.valueKey, a.key, a.valueKey);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key && this.valueKey === a.valueKey : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      const n = a.getValue(this.valueKey),
        t = a.getValue(this.key);
      return Array.isArray(n) ? n.includes(t) : typeof t == "string" && typeof n == "object" && n !== null ? hasOwnProperty2.call(n, t) : !1;
    }
    serialize() {
      return `${this.key} in '${this.valueKey}'`;
    }
    keys() {
      return [this.key, this.valueKey];
    }
    map(a) {
      return a.mapIn(this.key, this.valueKey);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyNotInExpr.create(this.key, this.valueKey)), this.negated;
    }
  },
  ContextKeyNotInExpr = class Yt {
    constructor(a, n) {
      this.key = a, this.valueKey = n, this.type = 11, this._negated = ContextKeyInExpr.create(a, n);
    }
    static create(a, n) {
      return new Yt(a, n);
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : this._negated.cmp(a._negated);
    }
    equals(a) {
      return a.type === this.type ? this._negated.equals(a._negated) : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return !this._negated.evaluate(a);
    }
    serialize() {
      return `${this.key} not in '${this.valueKey}'`;
    }
    keys() {
      return this._negated.keys();
    }
    map(a) {
      return a.mapNotIn(this.key, this.valueKey);
    }
    negate() {
      return this._negated;
    }
  },
  ContextKeyNotEqualsExpr = class zt {
    constructor(a, n, t) {
      this.key = a, this.value = n, this.negated = t, this.type = 5;
    }
    static create(a, n, t = null) {
      if (typeof n == "boolean") return n ? ContextKeyNotExpr.create(a, t) : ContextKeyDefinedExpr.create(a, t);
      const s = CONSTANT_VALUES.get(a);
      return typeof s == "boolean" ? n === (s ? "true" : "false") ? ContextKeyFalseExpr.INSTANCE : ContextKeyTrueExpr.INSTANCE : new zt(a, n, t);
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp2(this.key, this.value, a.key, a.value);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key && this.value === a.value : !1;
    }
    substituteConstants() {
      const a = CONSTANT_VALUES.get(this.key);
      if (typeof a == "boolean") {
        const n = a ? "true" : "false";
        return this.value === n ? ContextKeyFalseExpr.INSTANCE : ContextKeyTrueExpr.INSTANCE;
      }
      return this;
    }
    evaluate(a) {
      return a.getValue(this.key) != this.value;
    }
    serialize() {
      return `${this.key} != '${this.value}'`;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapNotEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyEqualsExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeyNotExpr = class jt {
    constructor(a, n) {
      this.key = a, this.negated = n, this.type = 3;
    }
    static create(a, n = null) {
      const t = CONSTANT_VALUES.get(a);
      return typeof t == "boolean" ? t ? ContextKeyFalseExpr.INSTANCE : ContextKeyTrueExpr.INSTANCE : new jt(a, n);
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp1(this.key, a.key);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key : !1;
    }
    substituteConstants() {
      const a = CONSTANT_VALUES.get(this.key);
      return typeof a == "boolean" ? a ? ContextKeyFalseExpr.INSTANCE : ContextKeyTrueExpr.INSTANCE : this;
    }
    evaluate(a) {
      return !a.getValue(this.key);
    }
    serialize() {
      return `!${this.key}`;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapNot(this.key);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyDefinedExpr.create(this.key, this)), this.negated;
    }
  };
function withFloatOrStr(e, a) {
  if (typeof e == "string") {
    const n = parseFloat(e);
    isNaN(n) || (e = n);
  }
  return typeof e == "string" || typeof e == "number" ? a(e) : ContextKeyFalseExpr.INSTANCE;
}
var ContextKeyGreaterExpr = class Xt {
    constructor(a, n, t) {
      this.key = a, this.value = n, this.negated = t, this.type = 12;
    }
    static create(a, n, t = null) {
      return withFloatOrStr(n, s => new Xt(a, s, t));
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp2(this.key, this.value, a.key, a.value);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key && this.value === a.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return typeof this.value == "string" ? !1 : parseFloat(a.getValue(this.key)) > this.value;
    }
    serialize() {
      return `${this.key} > ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapGreater(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeySmallerEqualsExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeyGreaterEqualsExpr = class Jt {
    constructor(a, n, t) {
      this.key = a, this.value = n, this.negated = t, this.type = 13;
    }
    static create(a, n, t = null) {
      return withFloatOrStr(n, s => new Jt(a, s, t));
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp2(this.key, this.value, a.key, a.value);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key && this.value === a.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return typeof this.value == "string" ? !1 : parseFloat(a.getValue(this.key)) >= this.value;
    }
    serialize() {
      return `${this.key} >= ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapGreaterEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeySmallerExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeySmallerExpr = class Qt {
    constructor(a, n, t) {
      this.key = a, this.value = n, this.negated = t, this.type = 14;
    }
    static create(a, n, t = null) {
      return withFloatOrStr(n, s => new Qt(a, s, t));
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp2(this.key, this.value, a.key, a.value);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key && this.value === a.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return typeof this.value == "string" ? !1 : parseFloat(a.getValue(this.key)) < this.value;
    }
    serialize() {
      return `${this.key} < ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapSmaller(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyGreaterEqualsExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeySmallerEqualsExpr = class Zt {
    constructor(a, n, t) {
      this.key = a, this.value = n, this.negated = t, this.type = 15;
    }
    static create(a, n, t = null) {
      return withFloatOrStr(n, s => new Zt(a, s, t));
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : cmp2(this.key, this.value, a.key, a.value);
    }
    equals(a) {
      return a.type === this.type ? this.key === a.key && this.value === a.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return typeof this.value == "string" ? !1 : parseFloat(a.getValue(this.key)) <= this.value;
    }
    serialize() {
      return `${this.key} <= ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapSmallerEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyGreaterExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeyRegexExpr = class es {
    constructor(a, n) {
      this.key = a, this.regexp = n, this.type = 7, this.negated = null;
    }
    static create(a, n) {
      return new es(a, n);
    }
    cmp(a) {
      if (a.type !== this.type) return this.type - a.type;
      if (this.key < a.key) return -1;
      if (this.key > a.key) return 1;
      const n = this.regexp ? this.regexp.source : "",
        t = a.regexp ? a.regexp.source : "";
      return n < t ? -1 : n > t ? 1 : 0;
    }
    equals(a) {
      if (a.type === this.type) {
        const n = this.regexp ? this.regexp.source : "",
          t = a.regexp ? a.regexp.source : "";
        return this.key === a.key && n === t;
      }
      return !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      const n = a.getValue(this.key);
      return this.regexp ? this.regexp.test(n) : !1;
    }
    serialize() {
      const a = this.regexp ? `/${this.regexp.source}/${this.regexp.flags}` : "/invalid/";
      return `${this.key} =~ ${a}`;
    }
    keys() {
      return [this.key];
    }
    map(a) {
      return a.mapRegex(this.key, this.regexp);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyNotRegexExpr.create(this)), this.negated;
    }
  },
  ContextKeyNotRegexExpr = class ot {
    constructor(a) {
      this._actual = a, this.type = 8;
    }
    static create(a) {
      return new ot(a);
    }
    cmp(a) {
      return a.type !== this.type ? this.type - a.type : this._actual.cmp(a._actual);
    }
    equals(a) {
      return a.type === this.type ? this._actual.equals(a._actual) : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(a) {
      return !this._actual.evaluate(a);
    }
    serialize() {
      return `!(${this._actual.serialize()})`;
    }
    keys() {
      return this._actual.keys();
    }
    map(a) {
      return new ot(this._actual.map(a));
    }
    negate() {
      return this._actual;
    }
  };
function eliminateConstantsInArray(e) {
  let a = null;
  for (let n = 0, t = e.length; n < t; n++) {
    const s = e[n].substituteConstants();
    if (e[n] !== s && a === null) {
      a = [];
      for (let r = 0; r < n; r++) a[r] = e[r];
    }
    a !== null && (a[n] = s);
  }
  return a === null ? e : a;
}
var ContextKeyAndExpr = class We {
    constructor(a, n) {
      this.expr = a, this.negated = n, this.type = 6;
    }
    static create(a, n, t) {
      return We._normalizeArr(a, n, t);
    }
    cmp(a) {
      if (a.type !== this.type) return this.type - a.type;
      if (this.expr.length < a.expr.length) return -1;
      if (this.expr.length > a.expr.length) return 1;
      for (let n = 0, t = this.expr.length; n < t; n++) {
        const s = cmp(this.expr[n], a.expr[n]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(a) {
      if (a.type === this.type) {
        if (this.expr.length !== a.expr.length) return !1;
        for (let n = 0, t = this.expr.length; n < t; n++) if (!this.expr[n].equals(a.expr[n])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const a = eliminateConstantsInArray(this.expr);
      return a === this.expr ? this : We.create(a, this.negated, !1);
    }
    evaluate(a) {
      for (let n = 0, t = this.expr.length; n < t; n++) if (!this.expr[n].evaluate(a)) return !1;
      return !0;
    }
    static _normalizeArr(a, n, t) {
      const s = [];
      let r = !1;
      for (const o of a) if (o) {
        if (o.type === 1) {
          r = !0;
          continue;
        }
        if (o.type === 0) return ContextKeyFalseExpr.INSTANCE;
        if (o.type === 6) {
          s.push(...o.expr);
          continue;
        }
        s.push(o);
      }
      if (s.length === 0 && r) return ContextKeyTrueExpr.INSTANCE;
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        s.sort(cmp);
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        for (; s.length > 1;) {
          const o = s[s.length - 1];
          if (o.type !== 9) break;
          s.pop();
          const i = s.pop(),
            l = s.length === 0,
            m = ContextKeyOrExpr.create(o.expr.map(d => We.create([d, i], null, t)), null, l);
          m && (s.push(m), s.sort(cmp));
        }
        if (s.length === 1) return s[0];
        if (t) {
          for (let o = 0; o < s.length; o++) for (let i = o + 1; i < s.length; i++) if (s[o].negate().equals(s[i])) return ContextKeyFalseExpr.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new We(s, n);
      }
    }
    serialize() {
      return this.expr.map(a => a.serialize()).join(" && ");
    }
    keys() {
      const a = [];
      for (const n of this.expr) a.push(...n.keys());
      return a;
    }
    map(a) {
      return new We(this.expr.map(n => n.map(a)), null);
    }
    negate() {
      if (!this.negated) {
        const a = [];
        for (const n of this.expr) a.push(n.negate());
        this.negated = ContextKeyOrExpr.create(a, this, !0);
      }
      return this.negated;
    }
  },
  ContextKeyOrExpr = class Ge {
    constructor(a, n) {
      this.expr = a, this.negated = n, this.type = 9;
    }
    static create(a, n, t) {
      return Ge._normalizeArr(a, n, t);
    }
    cmp(a) {
      if (a.type !== this.type) return this.type - a.type;
      if (this.expr.length < a.expr.length) return -1;
      if (this.expr.length > a.expr.length) return 1;
      for (let n = 0, t = this.expr.length; n < t; n++) {
        const s = cmp(this.expr[n], a.expr[n]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(a) {
      if (a.type === this.type) {
        if (this.expr.length !== a.expr.length) return !1;
        for (let n = 0, t = this.expr.length; n < t; n++) if (!this.expr[n].equals(a.expr[n])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const a = eliminateConstantsInArray(this.expr);
      return a === this.expr ? this : Ge.create(a, this.negated, !1);
    }
    evaluate(a) {
      for (let n = 0, t = this.expr.length; n < t; n++) if (this.expr[n].evaluate(a)) return !0;
      return !1;
    }
    static _normalizeArr(a, n, t) {
      let s = [],
        r = !1;
      if (a) {
        for (let o = 0, i = a.length; o < i; o++) {
          const l = a[o];
          if (l) {
            if (l.type === 0) {
              r = !0;
              continue;
            }
            if (l.type === 1) return ContextKeyTrueExpr.INSTANCE;
            if (l.type === 9) {
              s = s.concat(l.expr);
              continue;
            }
            s.push(l);
          }
        }
        if (s.length === 0 && r) return ContextKeyFalseExpr.INSTANCE;
        s.sort(cmp);
      }
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        if (t) {
          for (let o = 0; o < s.length; o++) for (let i = o + 1; i < s.length; i++) if (s[o].negate().equals(s[i])) return ContextKeyTrueExpr.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new Ge(s, n);
      }
    }
    serialize() {
      return this.expr.map(a => a.serialize()).join(" || ");
    }
    keys() {
      const a = [];
      for (const n of this.expr) a.push(...n.keys());
      return a;
    }
    map(a) {
      return new Ge(this.expr.map(n => n.map(a)), null);
    }
    negate() {
      if (!this.negated) {
        const a = [];
        for (const n of this.expr) a.push(n.negate());
        for (; a.length > 1;) {
          const n = a.shift(),
            t = a.shift(),
            s = [];
          for (const r of getTerminals(n)) for (const o of getTerminals(t)) s.push(ContextKeyAndExpr.create([r, o], null, !1));
          a.unshift(Ge.create(s, null, !1));
        }
        this.negated = Ge.create(a, this, !0);
      }
      return this.negated;
    }
  },
  _RawContextKey = class On extends ContextKeyDefinedExpr {
    static all() {
      return On._info.values();
    }
    constructor(a, n, t) {
      super(a, null), this._defaultValue = n, typeof t == "object" ? On._info.push({
        ...t,
        key: a
      }) : t !== !0 && On._info.push({
        key: a,
        description: t,
        type: n != null ? typeof n : void 0
      });
    }
    bindTo(a) {
      return a.createKey(this.key, this._defaultValue);
    }
    getValue(a) {
      return a.getContextKeyValue(this.key);
    }
    toNegated() {
      return this.negate();
    }
    isEqualTo(a) {
      return ContextKeyEqualsExpr.create(this.key, a);
    }
    notEqualsTo(a) {
      return ContextKeyNotEqualsExpr.create(this.key, a);
    }
    greater(a) {
      return ContextKeyGreaterExpr.create(this.key, a);
    }
  };
_RawContextKey._info = [];
var RawContextKey = _RawContextKey,
  IContextKeyService = createDecorator("contextKeyService");
function cmp1(e, a) {
  return e < a ? -1 : e > a ? 1 : 0;
}
function cmp2(e, a, n, t) {
  return e < n ? -1 : e > n ? 1 : a < t ? -1 : a > t ? 1 : 0;
}
function getTerminals(e) {
  return e.type === 9 ? e.expr : [e];
}
var ILogService = createDecorator("logService"),
  ILoggerService = createDecorator("loggerService"),
  LogLevel = (e => (e[e.Off = 0] = "Off", e[e.Trace = 1] = "Trace", e[e.Debug = 2] = "Debug", e[e.Info = 3] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 5] = "Error", e))(LogLevel || {}),
  DEFAULT_LOG_LEVEL = 3;
function canLog(e, a) {
  return e !== 0 && e <= a;
}
function log2(e, a, n) {
  switch (a) {
    case 1:
      e.trace(n);
      break;
    case 2:
      e.debug(n);
      break;
    case 3:
      e.info(n);
      break;
    case 4:
      e.warn(n);
      break;
    case 5:
      e.error(n);
      break;
    case 0:
      break;
    default:
      throw new Error(`Invalid log level ${a}`);
  }
}
function format3(e, a = !1) {
  let n = "";
  for (let t = 0; t < e.length; t++) {
    let s = e[t];
    if (s instanceof Error && (s = toErrorMessage(s, a)), typeof s == "object") try {
      s = JSON.stringify(s);
    } catch {}
    n += (t > 0 ? " " : "") + s;
  }
  return n;
}