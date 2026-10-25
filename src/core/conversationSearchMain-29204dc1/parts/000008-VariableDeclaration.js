var Rm = Object.prototype.hasOwnProperty,
  Am = {
    regexParsingWithErrorRecovery: !0
  },
  wm = J(1818, null),
  bm = J(1819, null),
  Im = J(1820, null),
  El = J(1821, null),
  Nm = J(1822, null),
  Dm = J(1823, null),
  Om = J(1824, null),
  Mm = J(1825, null),
  yl = class _n {
    constructor(t = Am) {
      this._config = t, this._scanner = new Lt(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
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
          message: wm,
          offset: 0,
          lexeme: "",
          additionalInfo: bm
        });
        return;
      }
      this._tokens = this._scanner.reset(t).scan(), this._current = 0, this._parsingErrors = [];
      try {
        const n = this._expr();
        if (!this._isAtEnd()) {
          const a = this._peek(),
            s = a.type === 17 ? Dm : void 0;
          throw this._parsingErrors.push({
            message: Nm,
            offset: a.offset,
            lexeme: Lt.getLexeme(a),
            additionalInfo: s
          }), _n._parseError;
        }
        return n;
      } catch (n) {
        if (n !== _n._parseError) throw n;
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
      return t.length === 1 ? t[0] : te.or(...t);
    }
    _and() {
      const t = [this._term()];
      for (; this._matchOne(15);) {
        const n = this._term();
        t.push(n);
      }
      return t.length === 1 ? t[0] : te.and(...t);
    }
    _term() {
      if (this._matchOne(2)) {
        const t = this._peek();
        switch (t.type) {
          case 11:
            return this._advance(), re.INSTANCE;
          case 12:
            return this._advance(), ce.INSTANCE;
          case 0:
            {
              this._advance();
              const n = this._expr();
              return this._consume(1, El), n?.negate();
            }
          case 17:
            return this._advance(), Ft.create(t.lexeme);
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
          return this._advance(), te.true();
        case 12:
          return this._advance(), te.false();
        case 0:
          {
            this._advance();
            const n = this._expr();
            return this._consume(1, El), n;
          }
        case 17:
          {
            if (t.lexeme.startsWith("@")) {
              this._advance();
              const s = t.lexeme.substring(1);
              if (s.startsWith("!")) {
                const o = s.substring(1),
                  l = vl(o);
                if (l) return Nr.createWithoutRegistration(s, () => !l());
              }
              const r = vl(s) || (() => !1);
              return Nr.createWithoutRegistration(s, r);
            }
            const n = t.lexeme;
            if (this._advance(), this._matchOne(9)) {
              const s = this._peek();
              if (!this._config.regexParsingWithErrorRecovery) {
                if (this._advance(), s.type !== 10) throw this._errExpectedButGot("REGEX", s);
                const r = s.lexeme,
                  o = r.lastIndexOf("/"),
                  l = o === r.length - 1 ? void 0 : this._removeFlagsGY(r.substring(o + 1));
                let c;
                try {
                  c = new RegExp(r.substring(1, o), l);
                } catch {
                  throw this._errExpectedButGot("REGEX", s);
                }
                return Cr.create(n, c);
              }
              switch (s.type) {
                case 10:
                case 19:
                  {
                    const r = [s.lexeme];
                    this._advance();
                    let o = this._peek(),
                      l = 0;
                    for (let h = 0; h < s.lexeme.length; h++) s.lexeme.charCodeAt(h) === D.OpenParen ? l++ : s.lexeme.charCodeAt(h) === D.CloseParen && l--;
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
                          for (let h = 0; h < o.lexeme.length; h++) o.lexeme.charCodeAt(h) === D.OpenParen ? l++ : s.lexeme.charCodeAt(h) === D.CloseParen && l--;
                      }
                      if (l < 0) break;
                      r.push(Lt.getLexeme(o)), this._advance(), o = this._peek();
                    }
                    const c = r.join(""),
                      u = c.lastIndexOf("/"),
                      d = u === c.length - 1 ? void 0 : this._removeFlagsGY(c.substring(u + 1));
                    let m;
                    try {
                      m = new RegExp(c.substring(1, u), d);
                    } catch {
                      throw this._errExpectedButGot("REGEX", s);
                    }
                    return te.regex(n, m);
                  }
                case 18:
                  {
                    const r = s.lexeme;
                    this._advance();
                    let o = null;
                    if (!Ad(r)) {
                      const l = r.indexOf("/"),
                        c = r.lastIndexOf("/");
                      if (l !== c && l >= 0) {
                        const u = r.slice(l + 1, c),
                          d = r[c + 1] === "i" ? "i" : "";
                        try {
                          o = new RegExp(u, d);
                        } catch {
                          throw this._errExpectedButGot("REGEX", s);
                        }
                      }
                    }
                    if (o === null) throw this._errExpectedButGot("REGEX", s);
                    return Cr.create(n, o);
                  }
                default:
                  throw this._errExpectedButGot("REGEX", this._peek());
              }
            }
            if (this._matchOne(14)) {
              this._consume(13, Im);
              const s = this._value();
              return te.notIn(n, s);
            }
            switch (this._peek().type) {
              case 3:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return te.equals(n, s);
                  switch (s) {
                    case "true":
                      return te.has(n);
                    case "false":
                      return te.not(n);
                    default:
                      return te.equals(n, s);
                  }
                }
              case 4:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return te.notEquals(n, s);
                  switch (s) {
                    case "true":
                      return te.not(n);
                    case "false":
                      return te.has(n);
                    default:
                      return te.notEquals(n, s);
                  }
                }
              case 5:
                return this._advance(), xr.create(n, this._value());
              case 6:
                return this._advance(), Pr.create(n, this._value());
              case 7:
                return this._advance(), Va.create(n, this._value());
              case 8:
                return this._advance(), Ur.create(n, this._value());
              case 13:
                return this._advance(), te.in(n, this._value());
              default:
                return te.has(n);
            }
          }
        case 20:
          throw this._parsingErrors.push({
            message: Om,
            offset: t.offset,
            lexeme: "",
            additionalInfo: Mm
          }), _n._parseError;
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
    _errExpectedButGot(t, n, a) {
      const s = J(1826, null, t, Lt.getLexeme(n)),
        r = n.offset,
        o = Lt.getLexeme(n);
      return this._parsingErrors.push({
        message: s,
        offset: r,
        lexeme: o,
        additionalInfo: a
      }), _n._parseError;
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
yl._parseError = new Error();
var Lm = yl,
  te = class {
    static false() {
      return re.INSTANCE;
    }
    static true() {
      return ce.INSTANCE;
    }
    static has(e) {
      return Ct.create(e);
    }
    static equals(e, t) {
      return Mr.create(e, t);
    }
    static notEquals(e, t) {
      return Lr.create(e, t);
    }
    static regex(e, t) {
      return Cr.create(e, t);
    }
    static in(e, t) {
      return Sl.create(e, t);
    }
    static notIn(e, t) {
      return Rl.create(e, t);
    }
    static not(e) {
      return Ft.create(e);
    }
    static and(...e) {
      return wl.create(e, null, !0);
    }
    static or(...e) {
      return Fr.create(e, null, !0);
    }
    static greater(e, t) {
      return Va.create(e, t);
    }
    static greaterEquals(e, t) {
      return Ur.create(e, t);
    }
    static smaller(e, t) {
      return xr.create(e, t);
    }
    static smallerEquals(e, t) {
      return Pr.create(e, t);
    }
    static function(e, t) {
      return Nr.create(e, t);
    }
    static deserialize(e) {
      return e == null ? void 0 : this._parser.parse(e);
    }
  };
te._parser = new Lm({
  regexParsingWithErrorRecovery: !1
});
function Pt(e, t) {
  return e.cmp(t);
}
var Nr = class tr {
    constructor(t, n) {
      this.type = 16, this.id = t, this.fn = n;
    }
    static create(t, n) {
      return Sm(t, n), new tr(t, n);
    }
    static createWithoutRegistration(t, n) {
      return new tr(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Br(this.id, t.id);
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
      return tr.createWithoutRegistration(`!${this.id}`, () => !this.fn());
    }
  },
  Dr = class {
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
      return ce.INSTANCE;
    }
  };
Dr.INSTANCE = new Dr();
var re = Dr,
  Or = class {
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
      return re.INSTANCE;
    }
  };
Or.INSTANCE = new Or();
var ce = Or,
  Ct = class w1 {
    constructor(t, n) {
      this.key = t, this.negated = n, this.type = 2;
    }
    static create(t, n = null) {
      const a = X.get(t);
      return typeof a == "boolean" ? a ? ce.INSTANCE : re.INSTANCE : new w1(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Br(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = X.get(this.key);
      return typeof t == "boolean" ? t ? ce.INSTANCE : re.INSTANCE : this;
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
      return this.negated || (this.negated = Ft.create(this.key, this)), this.negated;
    }
  },
  Mr = class b1 {
    constructor(t, n, a) {
      this.key = t, this.value = n, this.negated = a, this.type = 4;
    }
    static create(t, n, a = null) {
      if (typeof n == "boolean") return n ? Ct.create(t, a) : Ft.create(t, a);
      const s = X.get(t);
      return typeof s == "boolean" ? n === (s ? "true" : "false") ? ce.INSTANCE : re.INSTANCE : new b1(t, n, a);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ve(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = X.get(this.key);
      if (typeof t == "boolean") {
        const n = t ? "true" : "false";
        return this.value === n ? ce.INSTANCE : re.INSTANCE;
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
      return this.negated || (this.negated = Lr.create(this.key, this.value, this)), this.negated;
    }
  },
  Sl = class I1 {
    constructor(t, n) {
      this.key = t, this.valueKey = n, this.type = 10, this.negated = null;
    }
    static create(t, n) {
      return new I1(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ve(this.key, this.valueKey, t.key, t.valueKey);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.valueKey === t.valueKey : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      const n = t.getValue(this.valueKey),
        a = t.getValue(this.key);
      return Array.isArray(n) ? n.includes(a) : typeof a == "string" && typeof n == "object" && n !== null ? Rm.call(n, a) : !1;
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
      return this.negated || (this.negated = Rl.create(this.key, this.valueKey)), this.negated;
    }
  },
  Rl = class N1 {
    constructor(t, n) {
      this.key = t, this.valueKey = n, this.type = 11, this._negated = Sl.create(t, n);
    }
    static create(t, n) {
      return new N1(t, n);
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
  Lr = class D1 {
    constructor(t, n, a) {
      this.key = t, this.value = n, this.negated = a, this.type = 5;
    }
    static create(t, n, a = null) {
      if (typeof n == "boolean") return n ? Ft.create(t, a) : Ct.create(t, a);
      const s = X.get(t);
      return typeof s == "boolean" ? n === (s ? "true" : "false") ? re.INSTANCE : ce.INSTANCE : new D1(t, n, a);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ve(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = X.get(this.key);
      if (typeof t == "boolean") {
        const n = t ? "true" : "false";
        return this.value === n ? re.INSTANCE : ce.INSTANCE;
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
      return this.negated || (this.negated = Mr.create(this.key, this.value, this)), this.negated;
    }
  },
  Ft = class O1 {
    constructor(t, n) {
      this.key = t, this.negated = n, this.type = 3;
    }
    static create(t, n = null) {
      const a = X.get(t);
      return typeof a == "boolean" ? a ? re.INSTANCE : ce.INSTANCE : new O1(t, n);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Br(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = X.get(this.key);
      return typeof t == "boolean" ? t ? re.INSTANCE : ce.INSTANCE : this;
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
      return this.negated || (this.negated = Ct.create(this.key, this)), this.negated;
    }
  };
function Ja(e, t) {
  if (typeof e == "string") {
    const n = parseFloat(e);
    isNaN(n) || (e = n);
  }
  return typeof e == "string" || typeof e == "number" ? t(e) : re.INSTANCE;
}
var Va = class M1 {
    constructor(t, n, a) {
      this.key = t, this.value = n, this.negated = a, this.type = 12;
    }
    static create(t, n, a = null) {
      return Ja(n, s => new M1(t, s, a));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ve(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Pr.create(this.key, this.value, this)), this.negated;
    }
  },
  Ur = class L1 {
    constructor(t, n, a) {
      this.key = t, this.value = n, this.negated = a, this.type = 13;
    }
    static create(t, n, a = null) {
      return Ja(n, s => new L1(t, s, a));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ve(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = xr.create(this.key, this.value, this)), this.negated;
    }
  },
  xr = class U1 {
    constructor(t, n, a) {
      this.key = t, this.value = n, this.negated = a, this.type = 14;
    }
    static create(t, n, a = null) {
      return Ja(n, s => new U1(t, s, a));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ve(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Ur.create(this.key, this.value, this)), this.negated;
    }
  },
  Pr = class x1 {
    constructor(t, n, a) {
      this.key = t, this.value = n, this.negated = a, this.type = 15;
    }
    static create(t, n, a = null) {
      return Ja(n, s => new x1(t, s, a));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ve(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Va.create(this.key, this.value, this)), this.negated;
    }
  },
  Cr = class P1 {
    constructor(t, n) {
      this.key = t, this.regexp = n, this.type = 7, this.negated = null;
    }
    static create(t, n) {
      return new P1(t, n);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.key < t.key) return -1;
      if (this.key > t.key) return 1;
      const n = this.regexp ? this.regexp.source : "",
        a = t.regexp ? t.regexp.source : "";
      return n < a ? -1 : n > a ? 1 : 0;
    }
    equals(t) {
      if (t.type === this.type) {
        const n = this.regexp ? this.regexp.source : "",
          a = t.regexp ? t.regexp.source : "";
        return this.key === t.key && n === a;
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
      return this.negated || (this.negated = Um.create(this)), this.negated;
    }
  },
  Um = class Zi {
    constructor(t) {
      this._actual = t, this.type = 8;
    }
    static create(t) {
      return new Zi(t);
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
      return new Zi(this._actual.map(t));
    }
    negate() {
      return this._actual;
    }
  };
function Al(e) {
  let t = null;
  for (let n = 0, a = e.length; n < a; n++) {
    const s = e[n].substituteConstants();
    if (e[n] !== s && t === null) {
      t = [];
      for (let r = 0; r < n; r++) t[r] = e[r];
    }
    t !== null && (t[n] = s);
  }
  return t === null ? e : t;
}
var wl = class _t {
    constructor(t, n) {
      this.expr = t, this.negated = n, this.type = 6;
    }
    static create(t, n, a) {
      return _t._normalizeArr(t, n, a);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let n = 0, a = this.expr.length; n < a; n++) {
        const s = Pt(this.expr[n], t.expr[n]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let n = 0, a = this.expr.length; n < a; n++) if (!this.expr[n].equals(t.expr[n])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = Al(this.expr);
      return t === this.expr ? this : _t.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let n = 0, a = this.expr.length; n < a; n++) if (!this.expr[n].evaluate(t)) return !1;
      return !0;
    }
    static _normalizeArr(t, n, a) {
      const s = [];
      let r = !1;
      for (const o of t) if (o) {
        if (o.type === 1) {
          r = !0;
          continue;
        }
        if (o.type === 0) return re.INSTANCE;
        if (o.type === 6) {
          s.push(...o.expr);
          continue;
        }
        s.push(o);
      }
      if (s.length === 0 && r) return ce.INSTANCE;
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        s.sort(Pt);
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        for (; s.length > 1;) {
          const o = s[s.length - 1];
          if (o.type !== 9) break;
          s.pop();
          const l = s.pop(),
            c = s.length === 0,
            u = Fr.create(o.expr.map(d => _t.create([d, l], null, a)), null, c);
          u && (s.push(u), s.sort(Pt));
        }
        if (s.length === 1) return s[0];
        if (a) {
          for (let o = 0; o < s.length; o++) for (let l = o + 1; l < s.length; l++) if (s[o].negate().equals(s[l])) return re.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new _t(s, n);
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
      return new _t(this.expr.map(n => n.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const n of this.expr) t.push(n.negate());
        this.negated = Fr.create(t, this, !0);
      }
      return this.negated;
    }
  },
  Fr = class Ze {
    constructor(t, n) {
      this.expr = t, this.negated = n, this.type = 9;
    }
    static create(t, n, a) {
      return Ze._normalizeArr(t, n, a);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let n = 0, a = this.expr.length; n < a; n++) {
        const s = Pt(this.expr[n], t.expr[n]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let n = 0, a = this.expr.length; n < a; n++) if (!this.expr[n].equals(t.expr[n])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = Al(this.expr);
      return t === this.expr ? this : Ze.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let n = 0, a = this.expr.length; n < a; n++) if (this.expr[n].evaluate(t)) return !0;
      return !1;
    }
    static _normalizeArr(t, n, a) {
      let s = [],
        r = !1;
      if (t) {
        for (let o = 0, l = t.length; o < l; o++) {
          const c = t[o];
          if (c) {
            if (c.type === 0) {
              r = !0;
              continue;
            }
            if (c.type === 1) return ce.INSTANCE;
            if (c.type === 9) {
              s = s.concat(c.expr);
              continue;
            }
            s.push(c);
          }
        }
        if (s.length === 0 && r) return re.INSTANCE;
        s.sort(Pt);
      }
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        if (a) {
          for (let o = 0; o < s.length; o++) for (let l = o + 1; l < s.length; l++) if (s[o].negate().equals(s[l])) return ce.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new Ze(s, n);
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
      return new Ze(this.expr.map(n => n.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const n of this.expr) t.push(n.negate());
        for (; t.length > 1;) {
          const n = t.shift(),
            a = t.shift(),
            s = [];
          for (const r of Il(n)) for (const o of Il(a)) s.push(wl.create([r, o], null, !1));
          t.unshift(Ze.create(s, null, !1));
        }
        this.negated = Ze.create(t, this, !0);
      }
      return this.negated;
    }
  },
  bl = class nr extends Ct {
    static all() {
      return nr._info.values();
    }
    constructor(t, n, a) {
      super(t, null), this._defaultValue = n, typeof a == "object" ? nr._info.push({
        ...a,
        key: t
      }) : a !== !0 && nr._info.push({
        key: t,
        description: a,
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
      return Mr.create(this.key, t);
    }
    notEqualsTo(t) {
      return Lr.create(this.key, t);
    }
    greater(t) {
      return Va.create(this.key, t);
    }
  };
bl._info = [];
var xm = bl,
  i8 = Ut("contextKeyService");
function Br(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function Ve(e, t, n, a) {
  return e < n ? -1 : e > n ? 1 : t < a ? -1 : t > a ? 1 : 0;
}
function Il(e) {
  return e.type === 9 ? e.expr : [e];
}
var o8 = Ut("logService"),
  l8 = Ut("loggerService"),
  Nl = 3;
function Pm(e, t) {
  return e !== 0 && e <= t;
}
var Dl = class extends Ee {
    constructor() {
      super(...arguments), this.level = Nl, this._onDidChangeLogLevel = this._register(new V()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    setLevel(e) {
      this.level !== e && (this.level = e, this._onDidChangeLogLevel.fire(this.level));
    }
    getLevel() {
      return this.level;
    }
    checkLogLevel(e) {
      return Pm(this.level, e);
    }
    canLog(e) {
      return this._store.isDisposed ? !1 : this.checkLogLevel(e);
    }
  },
  Cm = class extends Dl {
    constructor(e = Nl, t = !0) {
      super(), this.useColors = t, this.setLevel(e);
    }
    trace(e, ...t) {
      this.canLog(1) && (this.useColors ? console.log("%cTRACE", "color: #888", e, ...t) : console.log(e, ...t));
    }
    debug(e, ...t) {
      this.canLog(2) && (this.useColors ? console.log("%cDEBUG", "background: #eee; color: #888", e, ...t) : console.log(e, ...t));
    }
    info(e, ...t) {
      this.canLog(3) && (this.useColors ? console.log("%c INFO", "color: #33f", e, ...t) : console.log(e, ...t));
    }
    warn(e, ...t) {
      this.canLog(4) && (this.useColors ? console.warn("%c WARN", "color: #993", e, ...t) : console.log(e, ...t));
    }
    error(e, ...t) {
      this.canLog(5) && (this.useColors ? console.error("%c  ERR", "color: #f33", e, ...t) : console.error(e, ...t));
    }
    flush() {}
  },
  Fm = class extends Dl {
    constructor(e) {
      super(), this.loggers = e, e.length && this.setLevel(e[0].getLevel());
    }
    setLevel(e) {
      for (const t of this.loggers) t.setLevel(e);
      super.setLevel(e);
    }
    trace(e, ...t) {
      for (const n of this.loggers) n.trace(e, ...t);
    }
    debug(e, ...t) {
      for (const n of this.loggers) n.debug(e, ...t);
    }
    info(e, ...t) {
      for (const n of this.loggers) n.info(e, ...t);
    }
    warn(e, ...t) {
      for (const n of this.loggers) n.warn(e, ...t);
    }
    error(e, ...t) {
      for (const n of this.loggers) n.error(e, ...t);
    }
    flush() {
      for (const e of this.loggers) e.flush();
    }
    dispose() {
      for (const e of this.loggers) e.dispose();
      super.dispose();
    }
  };
function Bm(e) {
  switch (e) {
    case 1:
      return "trace";
    case 2:
      return "debug";
    case 3:
      return "info";
    case 4:
      return "warn";
    case 5:
      return "error";
    case 0:
      return "off";
  }
}
var c8 = new xm("logLevel", Bm(3)),
  Gm = class extends Ee {
    get vscodeService() {
      return this;
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    constructor(e, t = []) {
      super(), this.logger = new Fm([e, ...t]), e.isDisposed || this._register(e.onDidChangeLogLevel(n => this.setLevel(n)));
    }
    get onDidChangeLogLevel() {
      return this.logger.onDidChangeLogLevel;
    }
    setLevel(e) {
      this.logger.setLevel(e);
    }
    getLevel() {
      return this.logger.getLevel();
    }
    trace(e, ...t) {
      this.logger.trace(e, ...t);
    }
    debug(e, ...t) {
      this.logger.debug(e, ...t);
    }
    info(e, ...t) {
      this.logger.info(e, ...t);
    }
    warn(e, ...t) {
      this.logger.warn(e, ...t);
    }
    error(e, ...t) {
      this.logger.error(e, ...t);
    }
    flush() {
      this.logger.flush();
    }
  },
  Bt = {
    exit: "vscode:electron-main->conversation-search=exit",
    ipcReady: "vscode:conversation-search->electron-main=ipc-ready",
    initDone: "vscode:conversation-search->electron-main=init-done",
    initFailed: "vscode:conversation-search->electron-main=init-failed"
  },
  qm = {
    search: "conversationSearch.search"
  },
  Gr = 256 * 1024,
  dt = 1e4,
  Wm = 512 * 1024,
  Ol = 100;
function $m(e) {
  if (typeof e != "object" || e === null || !("text" in e) || typeof e.text != "string" || !("limit" in e) || typeof e.limit != "number" || !Number.isFinite(e.limit) || !("includeArchived" in e) || typeof e.includeArchived != "boolean") return;
  let t;
  if ("deadlineAt" in e) {
    if (typeof e.deadlineAt != "number" || !Number.isFinite(e.deadlineAt)) return;
    t = e.deadlineAt;
  }
  let n;
  if (!("cloudCacheScope" in e && (n = Te(e.cloudCacheScope), n === void 0))) return {
    text: e.text,
    limit: e.limit,
    includeArchived: e.includeArchived,
    deadlineAt: t,
    ...(n === void 0 ? {} : {
      cloudCacheScope: n
    })
  };
}
var Ml = `
`;
function Jm(e) {
  return e.replace(/[\u0000-\u001f]/g, " ").trim();
}
function Vm(e) {
  return K.fromString(JSON.stringify(e)).byteLength;
}
function He(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Te(e) {
  if (!(typeof e != "string" || e.length === 0 || K.fromString(e).byteLength > 512)) return e;
}