var q3 = Object.prototype.hasOwnProperty,
  j3 = {
    regexParsingWithErrorRecovery: !0
  },
  V3 = Ae(1818, null),
  Y3 = Ae(1819, null),
  X3 = Ae(1820, null),
  Av = Ae(1821, null),
  J3 = Ae(1822, null),
  Z3 = Ae(1823, null),
  Q3 = Ae(1824, null),
  eR = Ae(1825, null),
  Rv = class ei {
    constructor(t = j3) {
      this._config = t, this._scanner = new ks(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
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
          message: V3,
          offset: 0,
          lexeme: "",
          additionalInfo: Y3
        });
        return;
      }
      this._tokens = this._scanner.reset(t).scan(), this._current = 0, this._parsingErrors = [];
      try {
        const r = this._expr();
        if (!this._isAtEnd()) {
          const n = this._peek(),
            s = n.type === 17 ? Z3 : void 0;
          throw this._parsingErrors.push({
            message: J3,
            offset: n.offset,
            lexeme: ks.getLexeme(n),
            additionalInfo: s
          }), ei._parseError;
        }
        return r;
      } catch (r) {
        if (r !== ei._parseError) throw r;
        return;
      }
    }
    _expr() {
      return this._or();
    }
    _or() {
      const t = [this._and()];
      for (; this._matchOne(16);) {
        const r = this._and();
        t.push(r);
      }
      return t.length === 1 ? t[0] : De.or(...t);
    }
    _and() {
      const t = [this._term()];
      for (; this._matchOne(15);) {
        const r = this._term();
        t.push(r);
      }
      return t.length === 1 ? t[0] : De.and(...t);
    }
    _term() {
      if (this._matchOne(2)) {
        const t = this._peek();
        switch (t.type) {
          case 11:
            return this._advance(), Ge.INSTANCE;
          case 12:
            return this._advance(), Ye.INSTANCE;
          case 0:
            {
              this._advance();
              const r = this._expr();
              return this._consume(1, Av), r?.negate();
            }
          case 17:
            return this._advance(), Ls.create(t.lexeme);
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
          return this._advance(), De.true();
        case 12:
          return this._advance(), De.false();
        case 0:
          {
            this._advance();
            const r = this._expr();
            return this._consume(1, Av), r;
          }
        case 17:
          {
            if (t.lexeme.startsWith("@")) {
              this._advance();
              const s = t.lexeme.substring(1);
              if (s.startsWith("!")) {
                const o = s.substring(1),
                  a = Ev(o);
                if (a) return Du.createWithoutRegistration(s, () => !a());
              }
              const i = Ev(s) || (() => !1);
              return Du.createWithoutRegistration(s, i);
            }
            const r = t.lexeme;
            if (this._advance(), this._matchOne(9)) {
              const s = this._peek();
              if (!this._config.regexParsingWithErrorRecovery) {
                if (this._advance(), s.type !== 10) throw this._errExpectedButGot("REGEX", s);
                const i = s.lexeme,
                  o = i.lastIndexOf("/"),
                  a = o === i.length - 1 ? void 0 : this._removeFlagsGY(i.substring(o + 1));
                let c;
                try {
                  c = new RegExp(i.substring(1, o), a);
                } catch {
                  throw this._errExpectedButGot("REGEX", s);
                }
                return Wu.create(r, c);
              }
              switch (s.type) {
                case 10:
                case 19:
                  {
                    const i = [s.lexeme];
                    this._advance();
                    let o = this._peek(),
                      a = 0;
                    for (let f = 0; f < s.lexeme.length; f++) s.lexeme.charCodeAt(f) === J.OpenParen ? a++ : s.lexeme.charCodeAt(f) === J.CloseParen && a--;
                    for (; !this._isAtEnd() && o.type !== 15 && o.type !== 16;) {
                      switch (o.type) {
                        case 0:
                          a++;
                          break;
                        case 1:
                          a--;
                          break;
                        case 10:
                        case 18:
                          for (let f = 0; f < o.lexeme.length; f++) o.lexeme.charCodeAt(f) === J.OpenParen ? a++ : s.lexeme.charCodeAt(f) === J.CloseParen && a--;
                      }
                      if (a < 0) break;
                      i.push(ks.getLexeme(o)), this._advance(), o = this._peek();
                    }
                    const c = i.join(""),
                      l = c.lastIndexOf("/"),
                      u = l === c.length - 1 ? void 0 : this._removeFlagsGY(c.substring(l + 1));
                    let d;
                    try {
                      d = new RegExp(c.substring(1, l), u);
                    } catch {
                      throw this._errExpectedButGot("REGEX", s);
                    }
                    return De.regex(r, d);
                  }
                case 18:
                  {
                    const i = s.lexeme;
                    this._advance();
                    let o = null;
                    if (!WA(i)) {
                      const a = i.indexOf("/"),
                        c = i.lastIndexOf("/");
                      if (a !== c && a >= 0) {
                        const l = i.slice(a + 1, c),
                          u = i[c + 1] === "i" ? "i" : "";
                        try {
                          o = new RegExp(l, u);
                        } catch {
                          throw this._errExpectedButGot("REGEX", s);
                        }
                      }
                    }
                    if (o === null) throw this._errExpectedButGot("REGEX", s);
                    return Wu.create(r, o);
                  }
                default:
                  throw this._errExpectedButGot("REGEX", this._peek());
              }
            }
            if (this._matchOne(14)) {
              this._consume(13, X3);
              const s = this._value();
              return De.notIn(r, s);
            }
            switch (this._peek().type) {
              case 3:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return De.equals(r, s);
                  switch (s) {
                    case "true":
                      return De.has(r);
                    case "false":
                      return De.not(r);
                    default:
                      return De.equals(r, s);
                  }
                }
              case 4:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return De.notEquals(r, s);
                  switch (s) {
                    case "true":
                      return De.not(r);
                    case "false":
                      return De.has(r);
                    default:
                      return De.notEquals(r, s);
                  }
                }
              case 5:
                return this._advance(), Bu.create(r, this._value());
              case 6:
                return this._advance(), zu.create(r, this._value());
              case 7:
                return this._advance(), Co.create(r, this._value());
              case 8:
                return this._advance(), Hu.create(r, this._value());
              case 13:
                return this._advance(), De.in(r, this._value());
              default:
                return De.has(r);
            }
          }
        case 20:
          throw this._parsingErrors.push({
            message: Q3,
            offset: t.offset,
            lexeme: "",
            additionalInfo: eR
          }), ei._parseError;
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
    _consume(t, r) {
      if (this._check(t)) return this._advance();
      throw this._errExpectedButGot(r, this._peek());
    }
    _errExpectedButGot(t, r, n) {
      const s = Ae(1826, null, t, ks.getLexeme(r)),
        i = r.offset,
        o = ks.getLexeme(r);
      return this._parsingErrors.push({
        message: s,
        offset: i,
        lexeme: o,
        additionalInfo: n
      }), ei._parseError;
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
Rv._parseError = new Error();
var tR = Rv,
  De = class {
    static false() {
      return Ge.INSTANCE;
    }
    static true() {
      return Ye.INSTANCE;
    }
    static has(e) {
      return Os.create(e);
    }
    static equals(e, t) {
      return $u.create(e, t);
    }
    static notEquals(e, t) {
      return Fu.create(e, t);
    }
    static regex(e, t) {
      return Wu.create(e, t);
    }
    static in(e, t) {
      return Tv.create(e, t);
    }
    static notIn(e, t) {
      return kv.create(e, t);
    }
    static not(e) {
      return Ls.create(e);
    }
    static and(...e) {
      return Pv.create(e, null, !0);
    }
    static or(...e) {
      return Gu.create(e, null, !0);
    }
    static greater(e, t) {
      return Co.create(e, t);
    }
    static greaterEquals(e, t) {
      return Hu.create(e, t);
    }
    static smaller(e, t) {
      return Bu.create(e, t);
    }
    static smallerEquals(e, t) {
      return zu.create(e, t);
    }
    static function(e, t) {
      return Du.create(e, t);
    }
    static deserialize(e) {
      return e == null ? void 0 : this._parser.parse(e);
    }
  };
De._parser = new tR({
  regexParsingWithErrorRecovery: !1
});
function Ps(e, t) {
  return e.cmp(t);
}
var Du = class ha {
    constructor(t, r) {
      this.type = 16, this.id = t, this.fn = r;
    }
    static create(t, r) {
      return K3(t, r), new ha(t, r);
    }
    static createWithoutRegistration(t, r) {
      return new ha(t, r);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ku(this.id, t.id);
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
      return ha.createWithoutRegistration(`!${this.id}`, () => !this.fn());
    }
  },
  Nu = class {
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
      return Ye.INSTANCE;
    }
  };
Nu.INSTANCE = new Nu();
var Ge = Nu,
  Uu = class {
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
      return Ge.INSTANCE;
    }
  };
Uu.INSTANCE = new Uu();
var Ye = Uu,
  Os = class I2 {
    constructor(t, r) {
      this.key = t, this.negated = r, this.type = 2;
    }
    static create(t, r = null) {
      const n = Le.get(t);
      return typeof n == "boolean" ? n ? Ye.INSTANCE : Ge.INSTANCE : new I2(t, r);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ku(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = Le.get(this.key);
      return typeof t == "boolean" ? t ? Ye.INSTANCE : Ge.INSTANCE : this;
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
      return this.negated || (this.negated = Ls.create(this.key, this)), this.negated;
    }
  },
  $u = class P2 {
    constructor(t, r, n) {
      this.key = t, this.value = r, this.negated = n, this.type = 4;
    }
    static create(t, r, n = null) {
      if (typeof r == "boolean") return r ? Os.create(t, n) : Ls.create(t, n);
      const s = Le.get(t);
      return typeof s == "boolean" ? r === (s ? "true" : "false") ? Ye.INSTANCE : Ge.INSTANCE : new P2(t, r, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Or(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = Le.get(this.key);
      if (typeof t == "boolean") {
        const r = t ? "true" : "false";
        return this.value === r ? Ye.INSTANCE : Ge.INSTANCE;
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
      return this.negated || (this.negated = Fu.create(this.key, this.value, this)), this.negated;
    }
  },
  Tv = class O2 {
    constructor(t, r) {
      this.key = t, this.valueKey = r, this.type = 10, this.negated = null;
    }
    static create(t, r) {
      return new O2(t, r);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Or(this.key, this.valueKey, t.key, t.valueKey);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.valueKey === t.valueKey : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      const r = t.getValue(this.valueKey),
        n = t.getValue(this.key);
      return Array.isArray(r) ? r.includes(n) : typeof n == "string" && typeof r == "object" && r !== null ? q3.call(r, n) : !1;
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
      return this.negated || (this.negated = kv.create(this.key, this.valueKey)), this.negated;
    }
  },
  kv = class L2 {
    constructor(t, r) {
      this.key = t, this.valueKey = r, this.type = 11, this._negated = Tv.create(t, r);
    }
    static create(t, r) {
      return new L2(t, r);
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
  Fu = class C2 {
    constructor(t, r, n) {
      this.key = t, this.value = r, this.negated = n, this.type = 5;
    }
    static create(t, r, n = null) {
      if (typeof r == "boolean") return r ? Ls.create(t, n) : Os.create(t, n);
      const s = Le.get(t);
      return typeof s == "boolean" ? r === (s ? "true" : "false") ? Ge.INSTANCE : Ye.INSTANCE : new C2(t, r, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Or(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = Le.get(this.key);
      if (typeof t == "boolean") {
        const r = t ? "true" : "false";
        return this.value === r ? Ge.INSTANCE : Ye.INSTANCE;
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
      return this.negated || (this.negated = $u.create(this.key, this.value, this)), this.negated;
    }
  },
  Ls = class x2 {
    constructor(t, r) {
      this.key = t, this.negated = r, this.type = 3;
    }
    static create(t, r = null) {
      const n = Le.get(t);
      return typeof n == "boolean" ? n ? Ge.INSTANCE : Ye.INSTANCE : new x2(t, r);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ku(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = Le.get(this.key);
      return typeof t == "boolean" ? t ? Ge.INSTANCE : Ye.INSTANCE : this;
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
      return this.negated || (this.negated = Os.create(this.key, this)), this.negated;
    }
  };
function Lo(e, t) {
  if (typeof e == "string") {
    const r = parseFloat(e);
    isNaN(r) || (e = r);
  }
  return typeof e == "string" || typeof e == "number" ? t(e) : Ge.INSTANCE;
}
var Co = class M2 {
    constructor(t, r, n) {
      this.key = t, this.value = r, this.negated = n, this.type = 12;
    }
    static create(t, r, n = null) {
      return Lo(r, s => new M2(t, s, n));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Or(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = zu.create(this.key, this.value, this)), this.negated;
    }
  },
  Hu = class D2 {
    constructor(t, r, n) {
      this.key = t, this.value = r, this.negated = n, this.type = 13;
    }
    static create(t, r, n = null) {
      return Lo(r, s => new D2(t, s, n));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Or(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Bu.create(this.key, this.value, this)), this.negated;
    }
  },
  Bu = class N2 {
    constructor(t, r, n) {
      this.key = t, this.value = r, this.negated = n, this.type = 14;
    }
    static create(t, r, n = null) {
      return Lo(r, s => new N2(t, s, n));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Or(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Hu.create(this.key, this.value, this)), this.negated;
    }
  },
  zu = class U2 {
    constructor(t, r, n) {
      this.key = t, this.value = r, this.negated = n, this.type = 15;
    }
    static create(t, r, n = null) {
      return Lo(r, s => new U2(t, s, n));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Or(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Co.create(this.key, this.value, this)), this.negated;
    }
  },
  Wu = class $2 {
    constructor(t, r) {
      this.key = t, this.regexp = r, this.type = 7, this.negated = null;
    }
    static create(t, r) {
      return new $2(t, r);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.key < t.key) return -1;
      if (this.key > t.key) return 1;
      const r = this.regexp ? this.regexp.source : "",
        n = t.regexp ? t.regexp.source : "";
      return r < n ? -1 : r > n ? 1 : 0;
    }
    equals(t) {
      if (t.type === this.type) {
        const r = this.regexp ? this.regexp.source : "",
          n = t.regexp ? t.regexp.source : "";
        return this.key === t.key && r === n;
      }
      return !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      const r = t.getValue(this.key);
      return this.regexp ? this.regexp.test(r) : !1;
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
      return this.negated || (this.negated = rR.create(this)), this.negated;
    }
  },
  rR = class hh {
    constructor(t) {
      this._actual = t, this.type = 8;
    }
    static create(t) {
      return new hh(t);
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
      return new hh(this._actual.map(t));
    }
    negate() {
      return this._actual;
    }
  };
function Iv(e) {
  let t = null;
  for (let r = 0, n = e.length; r < n; r++) {
    const s = e[r].substituteConstants();
    if (e[r] !== s && t === null) {
      t = [];
      for (let i = 0; i < r; i++) t[i] = e[i];
    }
    t !== null && (t[r] = s);
  }
  return t === null ? e : t;
}
var Pv = class Cn {
    constructor(t, r) {
      this.expr = t, this.negated = r, this.type = 6;
    }
    static create(t, r, n) {
      return Cn._normalizeArr(t, r, n);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let r = 0, n = this.expr.length; r < n; r++) {
        const s = Ps(this.expr[r], t.expr[r]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let r = 0, n = this.expr.length; r < n; r++) if (!this.expr[r].equals(t.expr[r])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = Iv(this.expr);
      return t === this.expr ? this : Cn.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let r = 0, n = this.expr.length; r < n; r++) if (!this.expr[r].evaluate(t)) return !1;
      return !0;
    }
    static _normalizeArr(t, r, n) {
      const s = [];
      let i = !1;
      for (const o of t) if (o) {
        if (o.type === 1) {
          i = !0;
          continue;
        }
        if (o.type === 0) return Ge.INSTANCE;
        if (o.type === 6) {
          s.push(...o.expr);
          continue;
        }
        s.push(o);
      }
      if (s.length === 0 && i) return Ye.INSTANCE;
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        s.sort(Ps);
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        for (; s.length > 1;) {
          const o = s[s.length - 1];
          if (o.type !== 9) break;
          s.pop();
          const a = s.pop(),
            c = s.length === 0,
            l = Gu.create(o.expr.map(u => Cn.create([u, a], null, n)), null, c);
          l && (s.push(l), s.sort(Ps));
        }
        if (s.length === 1) return s[0];
        if (n) {
          for (let o = 0; o < s.length; o++) for (let a = o + 1; a < s.length; a++) if (s[o].negate().equals(s[a])) return Ge.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new Cn(s, r);
      }
    }
    serialize() {
      return this.expr.map(t => t.serialize()).join(" && ");
    }
    keys() {
      const t = [];
      for (const r of this.expr) t.push(...r.keys());
      return t;
    }
    map(t) {
      return new Cn(this.expr.map(r => r.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const r of this.expr) t.push(r.negate());
        this.negated = Gu.create(t, this, !0);
      }
      return this.negated;
    }
  },
  Gu = class Nr {
    constructor(t, r) {
      this.expr = t, this.negated = r, this.type = 9;
    }
    static create(t, r, n) {
      return Nr._normalizeArr(t, r, n);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let r = 0, n = this.expr.length; r < n; r++) {
        const s = Ps(this.expr[r], t.expr[r]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let r = 0, n = this.expr.length; r < n; r++) if (!this.expr[r].equals(t.expr[r])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = Iv(this.expr);
      return t === this.expr ? this : Nr.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let r = 0, n = this.expr.length; r < n; r++) if (this.expr[r].evaluate(t)) return !0;
      return !1;
    }
    static _normalizeArr(t, r, n) {
      let s = [],
        i = !1;
      if (t) {
        for (let o = 0, a = t.length; o < a; o++) {
          const c = t[o];
          if (c) {
            if (c.type === 0) {
              i = !0;
              continue;
            }
            if (c.type === 1) return Ye.INSTANCE;
            if (c.type === 9) {
              s = s.concat(c.expr);
              continue;
            }
            s.push(c);
          }
        }
        if (s.length === 0 && i) return Ge.INSTANCE;
        s.sort(Ps);
      }
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        if (n) {
          for (let o = 0; o < s.length; o++) for (let a = o + 1; a < s.length; a++) if (s[o].negate().equals(s[a])) return Ye.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new Nr(s, r);
      }
    }
    serialize() {
      return this.expr.map(t => t.serialize()).join(" || ");
    }
    keys() {
      const t = [];
      for (const r of this.expr) t.push(...r.keys());
      return t;
    }
    map(t) {
      return new Nr(this.expr.map(r => r.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const r of this.expr) t.push(r.negate());
        for (; t.length > 1;) {
          const r = t.shift(),
            n = t.shift(),
            s = [];
          for (const i of Lv(r)) for (const o of Lv(n)) s.push(Pv.create([i, o], null, !1));
          t.unshift(Nr.create(s, null, !1));
        }
        this.negated = Nr.create(t, this, !0);
      }
      return this.negated;
    }
  },
  Ov = class fa extends Os {
    static all() {
      return fa._info.values();
    }
    constructor(t, r, n) {
      super(t, null), this._defaultValue = r, typeof n == "object" ? fa._info.push({
        ...n,
        key: t
      }) : n !== !0 && fa._info.push({
        key: t,
        description: n,
        type: r != null ? typeof r : void 0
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
      return $u.create(this.key, t);
    }
    notEqualsTo(t) {
      return Fu.create(this.key, t);
    }
    greater(t) {
      return Co.create(this.key, t);
    }
  };
Ov._info = [];
var nR = Ov,
  zx = ar("contextKeyService");
function Ku(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function Or(e, t, r, n) {
  return e < r ? -1 : e > r ? 1 : t < n ? -1 : t > n ? 1 : 0;
}
function Lv(e) {
  return e.type === 9 ? e.expr : [e];
}
var Lr = ar("logService"),
  Cv = ar("loggerService");
function sR(e) {
  return E6(e);
}
var qu = 3;
function iR(e, t) {
  return e !== 0 && e <= t;
}
function Sn(e, t = !1) {
  let r = "";
  for (let n = 0; n < e.length; n++) {
    let s = e[n];
    if (s instanceof Error && (s = co(s, t)), typeof s == "object") try {
      s = JSON.stringify(s);
    } catch {}
    r += (n > 0 ? " " : "") + s;
  }
  return r;
}