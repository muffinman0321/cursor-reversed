function getContextKeyFunction(e) {
  return FUNCTION_REGISTRY.get(e);
}
var hasOwnProperty = Object.prototype.hasOwnProperty,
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
  _Parser = class Z {
    constructor(t = defaultConfig) {
      this._config = t, this._scanner = new Scanner(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
    }
    get lexingErrors() {
      return this._scanner.errors;
    }
    get parsingErrors() {
      return this._parsingErrors;
    }
    parse(t) {
      if (t === "") {
        this._parsingErrors.push({
          message: errorEmptyString,
          offset: 0,
          lexeme: "",
          additionalInfo: hintEmptyString
        });
        return;
      }
      this._tokens = this._scanner.reset(t).scan(), this._current = 0, this._parsingErrors = [];
      try {
        const n = this._expr();
        if (!this._isAtEnd()) {
          const i = this._peek(),
            r = i.type === 17 ? hintUnexpectedToken : void 0;
          throw this._parsingErrors.push({
            message: errorUnexpectedToken,
            offset: i.offset,
            lexeme: Scanner.getLexeme(i),
            additionalInfo: r
          }), Z._parseError;
        }
        return n;
      } catch (n) {
        if (n !== Z._parseError) throw n;
        return;
      }
    }
    _expr() {
      return this._or();
    }
    _or() {
      const t = [this._and()];
      for (; this._matchOne(16);) {
        const n = this._and();
        t.push(n);
      }
      return t.length === 1 ? t[0] : ContextKeyExpr.or(...t);
    }
    _and() {
      const t = [this._term()];
      for (; this._matchOne(15);) {
        const n = this._term();
        t.push(n);
      }
      return t.length === 1 ? t[0] : ContextKeyExpr.and(...t);
    }
    _term() {
      if (this._matchOne(2)) {
        const t = this._peek();
        switch (t.type) {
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
            return this._advance(), ContextKeyNotExpr.create(t.lexeme);
          default:
            throw this._errExpectedButGot("KEY | true | false | '(' expression ')'", t);
        }
      }
      return this._primary();
    }
    _primary() {
      const t = this._peek();
      switch (t.type) {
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
            if (t.lexeme.startsWith("@")) {
              this._advance();
              const r = t.lexeme.substring(1);
              if (r.startsWith("!")) {
                const o = r.substring(1),
                  l = getContextKeyFunction(o);
                if (l) return ContextKeyArbitraryFunctionExpr.createWithoutRegistration(r, () => !l());
              }
              const s = getContextKeyFunction(r) || (() => !1);
              return ContextKeyArbitraryFunctionExpr.createWithoutRegistration(r, s);
            }
            const n = t.lexeme;
            if (this._advance(), this._matchOne(9)) {
              const r = this._peek();
              if (!this._config.regexParsingWithErrorRecovery) {
                if (this._advance(), r.type !== 10) throw this._errExpectedButGot("REGEX", r);
                const s = r.lexeme,
                  o = s.lastIndexOf("/"),
                  l = o === s.length - 1 ? void 0 : this._removeFlagsGY(s.substring(o + 1));
                let a;
                try {
                  a = new RegExp(s.substring(1, o), l);
                } catch {
                  throw this._errExpectedButGot("REGEX", r);
                }
                return ContextKeyRegexExpr.create(n, a);
              }
              switch (r.type) {
                case 10:
                case 19:
                  {
                    const s = [r.lexeme];
                    this._advance();
                    let o = this._peek(),
                      l = 0;
                    for (let h = 0; h < r.lexeme.length; h++) r.lexeme.charCodeAt(h) === CharCode.OpenParen ? l++ : r.lexeme.charCodeAt(h) === CharCode.CloseParen && l--;
                    for (; !this._isAtEnd() && o.type !== 15 && o.type !== 16;) {
                      switch (o.type) {
                        case 0:
                          l++;
                          break;
                        case 1:
                          l--;
                          break;
                        case 10:
                        case 18:
                          for (let h = 0; h < o.lexeme.length; h++) o.lexeme.charCodeAt(h) === CharCode.OpenParen ? l++ : r.lexeme.charCodeAt(h) === CharCode.CloseParen && l--;
                      }
                      if (l < 0) break;
                      s.push(Scanner.getLexeme(o)), this._advance(), o = this._peek();
                    }
                    const a = s.join(""),
                      u = a.lastIndexOf("/"),
                      f = u === a.length - 1 ? void 0 : this._removeFlagsGY(a.substring(u + 1));
                    let c;
                    try {
                      c = new RegExp(a.substring(1, u), f);
                    } catch {
                      throw this._errExpectedButGot("REGEX", r);
                    }
                    return ContextKeyExpr.regex(n, c);
                  }
                case 18:
                  {
                    const s = r.lexeme;
                    this._advance();
                    let o = null;
                    if (!isFalsyOrWhitespace(s)) {
                      const l = s.indexOf("/"),
                        a = s.lastIndexOf("/");
                      if (l !== a && l >= 0) {
                        const u = s.slice(l + 1, a),
                          f = s[a + 1] === "i" ? "i" : "";
                        try {
                          o = new RegExp(u, f);
                        } catch {
                          throw this._errExpectedButGot("REGEX", r);
                        }
                      }
                    }
                    if (o === null) throw this._errExpectedButGot("REGEX", r);
                    return ContextKeyRegexExpr.create(n, o);
                  }
                default:
                  throw this._errExpectedButGot("REGEX", this._peek());
              }
            }
            if (this._matchOne(14)) {
              this._consume(13, errorNoInAfterNot);
              const r = this._value();
              return ContextKeyExpr.notIn(n, r);
            }
            switch (this._peek().type) {
              case 3:
                {
                  this._advance();
                  const r = this._value();
                  if (this._previous().type === 18) return ContextKeyExpr.equals(n, r);
                  switch (r) {
                    case "true":
                      return ContextKeyExpr.has(n);
                    case "false":
                      return ContextKeyExpr.not(n);
                    default:
                      return ContextKeyExpr.equals(n, r);
                  }
                }
              case 4:
                {
                  this._advance();
                  const r = this._value();
                  if (this._previous().type === 18) return ContextKeyExpr.notEquals(n, r);
                  switch (r) {
                    case "true":
                      return ContextKeyExpr.not(n);
                    case "false":
                      return ContextKeyExpr.has(n);
                    default:
                      return ContextKeyExpr.notEquals(n, r);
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
            offset: t.offset,
            lexeme: "",
            additionalInfo: hintUnexpectedEOF
          }), Z._parseError;
        default:
          throw this._errExpectedButGot(`true | false | KEY 
	| KEY '=~' REGEX 
	| KEY ('==' | '!=' | '<' | '<=' | '>' | '>=' | 'in' | 'not' 'in') value`, this._peek());
      }
    }
    _value() {
      const t = this._peek();
      switch (t.type) {
        case 17:
        case 18:
          return this._advance(), t.lexeme;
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
    _removeFlagsGY(t) {
      return t.replaceAll(this._flagsGYRe, "");
    }
    _previous() {
      return this._tokens[this._current - 1];
    }
    _matchOne(t) {
      return this._check(t) ? (this._advance(), !0) : !1;
    }
    _advance() {
      return this._isAtEnd() || this._current++, this._previous();
    }
    _consume(t, n) {
      if (this._check(t)) return this._advance();
      throw this._errExpectedButGot(n, this._peek());
    }
    _errExpectedButGot(t, n, i) {
      const r = localize(1826, null, t, Scanner.getLexeme(n)),
        s = n.offset,
        o = Scanner.getLexeme(n);
      return this._parsingErrors.push({
        message: r,
        offset: s,
        lexeme: o,
        additionalInfo: i
      }), Z._parseError;
    }
    _check(t) {
      return this._peek().type === t;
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
    static equals(e, t) {
      return ContextKeyEqualsExpr.create(e, t);
    }
    static notEquals(e, t) {
      return ContextKeyNotEqualsExpr.create(e, t);
    }
    static regex(e, t) {
      return ContextKeyRegexExpr.create(e, t);
    }
    static in(e, t) {
      return ContextKeyInExpr.create(e, t);
    }
    static notIn(e, t) {
      return ContextKeyNotInExpr.create(e, t);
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
    static greater(e, t) {
      return ContextKeyGreaterExpr.create(e, t);
    }
    static greaterEquals(e, t) {
      return ContextKeyGreaterEqualsExpr.create(e, t);
    }
    static smaller(e, t) {
      return ContextKeySmallerExpr.create(e, t);
    }
    static smallerEquals(e, t) {
      return ContextKeySmallerEqualsExpr.create(e, t);
    }
    static function(e, t) {
      return ContextKeyArbitraryFunctionExpr.create(e, t);
    }
    static deserialize(e) {
      return e == null ? void 0 : this._parser.parse(e);
    }
  };
ContextKeyExpr._parser = new Parser({
  regexParsingWithErrorRecovery: !1
});
function cmp(e, t) {
  return e.cmp(t);
}
var ContextKeyArbitraryFunctionExpr = class re {
    constructor(t, n) {
      this.type = 16, this.id = t, this.fn = n;
    }
    static create(t, n) {
      return registerContextKeyFunction(t, n), new re(t, n);
    }
    static createWithoutRegistration(t, n) {
      return new re(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp1(this.id, t.id);
    }
    equals(t) {
      return t.type === this.type && this.id === t.id;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return this.fn();
    }
    serialize() {
      return `@${this.id}`;
    }
    keys() {
      return [];
    }
    map(t) {
      return this;
    }
    negate() {
      return re.createWithoutRegistration(`!${this.id}`, () => !this.fn());
    }
  },
  _ContextKeyFalseExpr = class {
    constructor() {
      this.type = 0;
    }
    cmp(t) {
      return this.type - t.type;
    }
    equals(t) {
      return t.type === this.type;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return !1;
    }
    serialize() {
      return "false";
    }
    keys() {
      return [];
    }
    map(t) {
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
    cmp(t) {
      return this.type - t.type;
    }
    equals(t) {
      return t.type === this.type;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return !0;
    }
    serialize() {
      return "true";
    }
    keys() {
      return [];
    }
    map(t) {
      return this;
    }
    negate() {
      return ContextKeyFalseExpr.INSTANCE;
    }
  };
_ContextKeyTrueExpr.INSTANCE = new _ContextKeyTrueExpr();
var ContextKeyTrueExpr = _ContextKeyTrueExpr,
  ContextKeyDefinedExpr = class Ie {
    constructor(t, n) {
      this.key = t, this.negated = n, this.type = 2;
    }
    static create(t, n = null) {
      const i = CONSTANT_VALUES.get(t);
      return typeof i == "boolean" ? i ? ContextKeyTrueExpr.INSTANCE : ContextKeyFalseExpr.INSTANCE : new Ie(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp1(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = CONSTANT_VALUES.get(this.key);
      return typeof t == "boolean" ? t ? ContextKeyTrueExpr.INSTANCE : ContextKeyFalseExpr.INSTANCE : this;
    }
    evaluate(t) {
      return !!t.getValue(this.key);
    }
    serialize() {
      return this.key;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapDefined(this.key);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyNotExpr.create(this.key, this)), this.negated;
    }
  },
  ContextKeyEqualsExpr = class we {
    constructor(t, n, i) {
      this.key = t, this.value = n, this.negated = i, this.type = 4;
    }
    static create(t, n, i = null) {
      if (typeof n == "boolean") return n ? ContextKeyDefinedExpr.create(t, i) : ContextKeyNotExpr.create(t, i);
      const r = CONSTANT_VALUES.get(t);
      return typeof r == "boolean" ? n === (r ? "true" : "false") ? ContextKeyTrueExpr.INSTANCE : ContextKeyFalseExpr.INSTANCE : new we(t, n, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp2(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = CONSTANT_VALUES.get(this.key);
      if (typeof t == "boolean") {
        const n = t ? "true" : "false";
        return this.value === n ? ContextKeyTrueExpr.INSTANCE : ContextKeyFalseExpr.INSTANCE;
      }
      return this;
    }
    evaluate(t) {
      return t.getValue(this.key) == this.value;
    }
    serialize() {
      return `${this.key} == '${this.value}'`;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyNotEqualsExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeyInExpr = class ye {
    constructor(t, n) {
      this.key = t, this.valueKey = n, this.type = 10, this.negated = null;
    }
    static create(t, n) {
      return new ye(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp2(this.key, this.valueKey, t.key, t.valueKey);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.valueKey === t.valueKey : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      const n = t.getValue(this.valueKey),
        i = t.getValue(this.key);
      return Array.isArray(n) ? n.includes(i) : typeof i == "string" && typeof n == "object" && n !== null ? hasOwnProperty.call(n, i) : !1;
    }
    serialize() {
      return `${this.key} in '${this.valueKey}'`;
    }
    keys() {
      return [this.key, this.valueKey];
    }
    map(t) {
      return t.mapIn(this.key, this.valueKey);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyNotInExpr.create(this.key, this.valueKey)), this.negated;
    }
  },
  ContextKeyNotInExpr = class Se {
    constructor(t, n) {
      this.key = t, this.valueKey = n, this.type = 11, this._negated = ContextKeyInExpr.create(t, n);
    }
    static create(t, n) {
      return new Se(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : this._negated.cmp(t._negated);
    }
    equals(t) {
      return t.type === this.type ? this._negated.equals(t._negated) : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return !this._negated.evaluate(t);
    }
    serialize() {
      return `${this.key} not in '${this.valueKey}'`;
    }
    keys() {
      return this._negated.keys();
    }
    map(t) {
      return t.mapNotIn(this.key, this.valueKey);
    }
    negate() {
      return this._negated;
    }
  },
  ContextKeyNotEqualsExpr = class xe {
    constructor(t, n, i) {
      this.key = t, this.value = n, this.negated = i, this.type = 5;
    }
    static create(t, n, i = null) {
      if (typeof n == "boolean") return n ? ContextKeyNotExpr.create(t, i) : ContextKeyDefinedExpr.create(t, i);
      const r = CONSTANT_VALUES.get(t);
      return typeof r == "boolean" ? n === (r ? "true" : "false") ? ContextKeyFalseExpr.INSTANCE : ContextKeyTrueExpr.INSTANCE : new xe(t, n, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp2(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = CONSTANT_VALUES.get(this.key);
      if (typeof t == "boolean") {
        const n = t ? "true" : "false";
        return this.value === n ? ContextKeyFalseExpr.INSTANCE : ContextKeyTrueExpr.INSTANCE;
      }
      return this;
    }
    evaluate(t) {
      return t.getValue(this.key) != this.value;
    }
    serialize() {
      return `${this.key} != '${this.value}'`;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapNotEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyEqualsExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeyNotExpr = class Ne {
    constructor(t, n) {
      this.key = t, this.negated = n, this.type = 3;
    }
    static create(t, n = null) {
      const i = CONSTANT_VALUES.get(t);
      return typeof i == "boolean" ? i ? ContextKeyFalseExpr.INSTANCE : ContextKeyTrueExpr.INSTANCE : new Ne(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp1(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = CONSTANT_VALUES.get(this.key);
      return typeof t == "boolean" ? t ? ContextKeyFalseExpr.INSTANCE : ContextKeyTrueExpr.INSTANCE : this;
    }
    evaluate(t) {
      return !t.getValue(this.key);
    }
    serialize() {
      return `!${this.key}`;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapNot(this.key);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyDefinedExpr.create(this.key, this)), this.negated;
    }
  };
function withFloatOrStr(e, t) {
  if (typeof e == "string") {
    const n = parseFloat(e);
    isNaN(n) || (e = n);
  }
  return typeof e == "string" || typeof e == "number" ? t(e) : ContextKeyFalseExpr.INSTANCE;
}
var ContextKeyGreaterExpr = class Te {
    constructor(t, n, i) {
      this.key = t, this.value = n, this.negated = i, this.type = 12;
    }
    static create(t, n, i = null) {
      return withFloatOrStr(n, r => new Te(t, r, i));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp2(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return typeof this.value == "string" ? !1 : parseFloat(t.getValue(this.key)) > this.value;
    }
    serialize() {
      return `${this.key} > ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapGreater(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeySmallerEqualsExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeyGreaterEqualsExpr = class Re {
    constructor(t, n, i) {
      this.key = t, this.value = n, this.negated = i, this.type = 13;
    }
    static create(t, n, i = null) {
      return withFloatOrStr(n, r => new Re(t, r, i));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp2(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return typeof this.value == "string" ? !1 : parseFloat(t.getValue(this.key)) >= this.value;
    }
    serialize() {
      return `${this.key} >= ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapGreaterEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeySmallerExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeySmallerExpr = class Oe {
    constructor(t, n, i) {
      this.key = t, this.value = n, this.negated = i, this.type = 14;
    }
    static create(t, n, i = null) {
      return withFloatOrStr(n, r => new Oe(t, r, i));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp2(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return typeof this.value == "string" ? !1 : parseFloat(t.getValue(this.key)) < this.value;
    }
    serialize() {
      return `${this.key} < ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapSmaller(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyGreaterEqualsExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeySmallerEqualsExpr = class Ue {
    constructor(t, n, i) {
      this.key = t, this.value = n, this.negated = i, this.type = 15;
    }
    static create(t, n, i = null) {
      return withFloatOrStr(n, r => new Ue(t, r, i));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : cmp2(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return typeof this.value == "string" ? !1 : parseFloat(t.getValue(this.key)) <= this.value;
    }
    serialize() {
      return `${this.key} <= ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapSmallerEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyGreaterExpr.create(this.key, this.value, this)), this.negated;
    }
  },
  ContextKeyRegexExpr = class ke {
    constructor(t, n) {
      this.key = t, this.regexp = n, this.type = 7, this.negated = null;
    }
    static create(t, n) {
      return new ke(t, n);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.key < t.key) return -1;
      if (this.key > t.key) return 1;
      const n = this.regexp ? this.regexp.source : "",
        i = t.regexp ? t.regexp.source : "";
      return n < i ? -1 : n > i ? 1 : 0;
    }
    equals(t) {
      if (t.type === this.type) {
        const n = this.regexp ? this.regexp.source : "",
          i = t.regexp ? t.regexp.source : "";
        return this.key === t.key && n === i;
      }
      return !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      const n = t.getValue(this.key);
      return this.regexp ? this.regexp.test(n) : !1;
    }
    serialize() {
      const t = this.regexp ? `/${this.regexp.source}/${this.regexp.flags}` : "/invalid/";
      return `${this.key} =~ ${t}`;
    }
    keys() {
      return [this.key];
    }
    map(t) {
      return t.mapRegex(this.key, this.regexp);
    }
    negate() {
      return this.negated || (this.negated = ContextKeyNotRegexExpr.create(this)), this.negated;
    }
  },
  ContextKeyNotRegexExpr = class de {
    constructor(t) {
      this._actual = t, this.type = 8;
    }
    static create(t) {
      return new de(t);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : this._actual.cmp(t._actual);
    }
    equals(t) {
      return t.type === this.type ? this._actual.equals(t._actual) : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      return !this._actual.evaluate(t);
    }
    serialize() {
      return `!(${this._actual.serialize()})`;
    }
    keys() {
      return this._actual.keys();
    }
    map(t) {
      return new de(this._actual.map(t));
    }
    negate() {
      return this._actual;
    }
  };
function eliminateConstantsInArray(e) {
  let t = null;
  for (let n = 0, i = e.length; n < i; n++) {
    const r = e[n].substituteConstants();
    if (e[n] !== r && t === null) {
      t = [];
      for (let s = 0; s < n; s++) t[s] = e[s];
    }
    t !== null && (t[n] = r);
  }
  return t === null ? e : t;
}
var ContextKeyAndExpr = class G {
    constructor(t, n) {
      this.expr = t, this.negated = n, this.type = 6;
    }
    static create(t, n, i) {
      return G._normalizeArr(t, n, i);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let n = 0, i = this.expr.length; n < i; n++) {
        const r = cmp(this.expr[n], t.expr[n]);
        if (r !== 0) return r;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let n = 0, i = this.expr.length; n < i; n++) if (!this.expr[n].equals(t.expr[n])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = eliminateConstantsInArray(this.expr);
      return t === this.expr ? this : G.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let n = 0, i = this.expr.length; n < i; n++) if (!this.expr[n].evaluate(t)) return !1;
      return !0;
    }
    static _normalizeArr(t, n, i) {
      const r = [];
      let s = !1;
      for (const o of t) if (o) {
        if (o.type === 1) {
          s = !0;
          continue;
        }
        if (o.type === 0) return ContextKeyFalseExpr.INSTANCE;
        if (o.type === 6) {
          r.push(...o.expr);
          continue;
        }
        r.push(o);
      }
      if (r.length === 0 && s) return ContextKeyTrueExpr.INSTANCE;
      if (r.length !== 0) {
        if (r.length === 1) return r[0];
        r.sort(cmp);
        for (let o = 1; o < r.length; o++) r[o - 1].equals(r[o]) && (r.splice(o, 1), o--);
        if (r.length === 1) return r[0];
        for (; r.length > 1;) {
          const o = r[r.length - 1];
          if (o.type !== 9) break;
          r.pop();
          const l = r.pop(),
            a = r.length === 0,
            u = ContextKeyOrExpr.create(o.expr.map(f => G.create([f, l], null, i)), null, a);
          u && (r.push(u), r.sort(cmp));
        }
        if (r.length === 1) return r[0];
        if (i) {
          for (let o = 0; o < r.length; o++) for (let l = o + 1; l < r.length; l++) if (r[o].negate().equals(r[l])) return ContextKeyFalseExpr.INSTANCE;
          if (r.length === 1) return r[0];
        }
        return new G(r, n);
      }
    }
    serialize() {
      return this.expr.map(t => t.serialize()).join(" && ");
    }
    keys() {
      const t = [];
      for (const n of this.expr) t.push(...n.keys());
      return t;
    }
    map(t) {
      return new G(this.expr.map(n => n.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const n of this.expr) t.push(n.negate());
        this.negated = ContextKeyOrExpr.create(t, this, !0);
      }
      return this.negated;
    }
  },
  ContextKeyOrExpr = class K {
    constructor(t, n) {
      this.expr = t, this.negated = n, this.type = 9;
    }
    static create(t, n, i) {
      return K._normalizeArr(t, n, i);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let n = 0, i = this.expr.length; n < i; n++) {
        const r = cmp(this.expr[n], t.expr[n]);
        if (r !== 0) return r;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let n = 0, i = this.expr.length; n < i; n++) if (!this.expr[n].equals(t.expr[n])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = eliminateConstantsInArray(this.expr);
      return t === this.expr ? this : K.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let n = 0, i = this.expr.length; n < i; n++) if (this.expr[n].evaluate(t)) return !0;
      return !1;
    }
    static _normalizeArr(t, n, i) {
      let r = [],
        s = !1;
      if (t) {
        for (let o = 0, l = t.length; o < l; o++) {
          const a = t[o];
          if (a) {
            if (a.type === 0) {
              s = !0;
              continue;
            }
            if (a.type === 1) return ContextKeyTrueExpr.INSTANCE;
            if (a.type === 9) {
              r = r.concat(a.expr);
              continue;
            }
            r.push(a);
          }
        }
        if (r.length === 0 && s) return ContextKeyFalseExpr.INSTANCE;
        r.sort(cmp);
      }
      if (r.length !== 0) {
        if (r.length === 1) return r[0];
        for (let o = 1; o < r.length; o++) r[o - 1].equals(r[o]) && (r.splice(o, 1), o--);
        if (r.length === 1) return r[0];
        if (i) {
          for (let o = 0; o < r.length; o++) for (let l = o + 1; l < r.length; l++) if (r[o].negate().equals(r[l])) return ContextKeyTrueExpr.INSTANCE;
          if (r.length === 1) return r[0];
        }
        return new K(r, n);
      }
    }
    serialize() {
      return this.expr.map(t => t.serialize()).join(" || ");
    }
    keys() {
      const t = [];
      for (const n of this.expr) t.push(...n.keys());
      return t;
    }
    map(t) {
      return new K(this.expr.map(n => n.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const n of this.expr) t.push(n.negate());
        for (; t.length > 1;) {
          const n = t.shift(),
            i = t.shift(),
            r = [];
          for (const s of getTerminals(n)) for (const o of getTerminals(i)) r.push(ContextKeyAndExpr.create([s, o], null, !1));
          t.unshift(K.create(r, null, !1));
        }
        this.negated = K.create(t, this, !0);
      }
      return this.negated;
    }
  },
  _RawContextKey = class se extends ContextKeyDefinedExpr {
    static all() {
      return se._info.values();
    }
    constructor(t, n, i) {
      super(t, null), this._defaultValue = n, typeof i == "object" ? se._info.push({
        ...i,
        key: t
      }) : i !== !0 && se._info.push({
        key: t,
        description: i,
        type: n != null ? typeof n : void 0
      });
    }
    bindTo(t) {
      return t.createKey(this.key, this._defaultValue);
    }
    getValue(t) {
      return t.getContextKeyValue(this.key);
    }
    toNegated() {
      return this.negate();
    }
    isEqualTo(t) {
      return ContextKeyEqualsExpr.create(this.key, t);
    }
    notEqualsTo(t) {
      return ContextKeyNotEqualsExpr.create(this.key, t);
    }
    greater(t) {
      return ContextKeyGreaterExpr.create(this.key, t);
    }
  };
_RawContextKey._info = [];
var RawContextKey = _RawContextKey,
  IContextKeyService = createDecorator("contextKeyService");
function cmp1(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function cmp2(e, t, n, i) {
  return e < n ? -1 : e > n ? 1 : t < i ? -1 : t > i ? 1 : 0;
}
function getTerminals(e) {
  return e.type === 9 ? e.expr : [e];
}
var SyncDescriptor = class {
    constructor(e, t = [], n = !1, i = !1) {
      this.ctor = e, this.staticArguments = t, this.supportsDelayedInstantiation = n, this.supportsLazyInstantiation = i;
    }
  },
  _registry = [],
  _windowScopedIds = new Set();
function registerSingleton(e, t, n, i) {
  t instanceof SyncDescriptor || (t = new SyncDescriptor(t, [], !!n, n === 2)), _registry.push([e, t]), i === 1 && _windowScopedIds.add(e);
}
var INotebookDocumentService = createDecorator("notebookDocumentService"),
  _lengths = ["W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f"],
  _padRegexp = new RegExp(`^[${_lengths.join("")}]+`),
  _radix = 7;
function parse2(e) {
  if (e.scheme !== Schemas.vscodeNotebookCell) return;
  const t = e.fragment.indexOf("s");
  if (t < 0) return;
  const n = parseInt(e.fragment.substring(0, t).replace(_padRegexp, ""), _radix),
    i = decodeBase64(e.fragment.substring(t + 1)).toString();
  if (!isNaN(n)) return {
    handle: n,
    notebook: e.with({
      scheme: i,
      fragment: null
    })
  };
}
function generate(e, t) {
  const n = t.toString(_radix),
    r = `${n.length < _lengths.length ? _lengths[n.length - 1] : "z"}${n}s${encodeBase64(VSBuffer.fromString(e.scheme), !0, !0)}`;
  return e.with({
    scheme: Schemas.vscodeNotebookCell,
    fragment: r
  });
}
function parseMetadataUri(e) {
  if (e.scheme !== Schemas.vscodeNotebookMetadata) return;
  const t = decodeBase64(e.fragment).toString();
  return e.with({
    scheme: t,
    fragment: null
  });
}
function generateMetadataUri(e) {
  const t = `${encodeBase64(VSBuffer.fromString(e.scheme), !0, !0)}`;
  return e.with({
    scheme: Schemas.vscodeNotebookMetadata,
    fragment: t
  });
}