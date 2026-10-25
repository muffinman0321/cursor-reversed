var Gn,
  md,
  c8,
  l8,
  d8,
  u8,
  m8,
  iC,
  p8,
  h8,
  g8,
  f8,
  aC,
  _8,
  nr,
  zT,
  YT,
  Rr,
  JT,
  Vr,
  pd,
  XT,
  oC,
  cC,
  QT,
  hd,
  Ep,
  ZT,
  ek,
  tk,
  nk,
  v8,
  lC,
  rk,
  dC,
  uC,
  W8e,
  T8 = g({
    "contextkey.js"() {
      "use strict";

      p(), nC(), oe(), Hn(), x8e(), ne(), Le(), Ge(), Gn = new Map(), Gn.set("false", !1), Gn.set("true", !0), Gn.set("isMac", q), Gn.set("isLinux", Be), Gn.set("isWindows", ee), Gn.set("isWeb", ni), Gn.set("isMacNative", q && !ni), Gn.set("isEdge", L5), Gn.set("isFirefox", D5), Gn.set("isChrome", ER), Gn.set("isSafari", O5), md = new Map(), c8 = Object.prototype.hasOwnProperty, l8 = {
        regexParsingWithErrorRecovery: !0
      }, d8 = E(1818, null), u8 = E(1819, null), m8 = E(1820, null), iC = E(1821, null), p8 = E(1822, null), h8 = E(1823, null), g8 = E(1824, null), f8 = E(1825, null), aC = class P_ {
        constructor(t = l8) {
          this._config = t, this._scanner = new ud(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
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
              message: d8,
              offset: 0,
              lexeme: "",
              additionalInfo: u8
            });
            return;
          }
          this._tokens = this._scanner.reset(t).scan(), this._current = 0, this._parsingErrors = [];
          try {
            const n = this._expr();
            if (!this._isAtEnd()) {
              const r = this._peek(),
                s = r.type === 17 ? h8 : void 0;
              throw this._parsingErrors.push({
                message: p8,
                offset: r.offset,
                lexeme: ud.getLexeme(r),
                additionalInfo: s
              }), P_._parseError;
            }
            return n;
          } catch (n) {
            if (n !== P_._parseError) throw n;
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
          return t.length === 1 ? t[0] : nr.or(...t);
        }
        _and() {
          const t = [this._term()];
          for (; this._matchOne(15);) {
            const n = this._term();
            t.push(n);
          }
          return t.length === 1 ? t[0] : nr.and(...t);
        }
        _term() {
          if (this._matchOne(2)) {
            const t = this._peek();
            switch (t.type) {
              case 11:
                return this._advance(), Rr.INSTANCE;
              case 12:
                return this._advance(), Vr.INSTANCE;
              case 0:
                {
                  this._advance();
                  const n = this._expr();
                  return this._consume(1, iC), n?.negate();
                }
              case 17:
                return this._advance(), hd.create(t.lexeme);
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
              return this._advance(), nr.true();
            case 12:
              return this._advance(), nr.false();
            case 0:
              {
                this._advance();
                const n = this._expr();
                return this._consume(1, iC), n;
              }
            case 17:
              {
                if (t.lexeme.startsWith("@")) {
                  this._advance();
                  const s = t.lexeme.substring(1);
                  if (s.startsWith("!")) {
                    const a = s.substring(1),
                      o = i8(a);
                    if (o) return zT.createWithoutRegistration(s, () => !o());
                  }
                  const i = i8(s) || (() => !1);
                  return zT.createWithoutRegistration(s, i);
                }
                const n = t.lexeme;
                if (this._advance(), this._matchOne(9)) {
                  const s = this._peek();
                  if (!this._config.regexParsingWithErrorRecovery) {
                    if (this._advance(), s.type !== 10) throw this._errExpectedButGot("REGEX", s);
                    const i = s.lexeme,
                      a = i.lastIndexOf("/"),
                      o = a === i.length - 1 ? void 0 : this._removeFlagsGY(i.substring(a + 1));
                    let l;
                    try {
                      l = new RegExp(i.substring(1, a), o);
                    } catch {
                      throw this._errExpectedButGot("REGEX", s);
                    }
                    return nk.create(n, l);
                  }
                  switch (s.type) {
                    case 10:
                    case 19:
                      {
                        const i = [s.lexeme];
                        this._advance();
                        let a = this._peek(),
                          o = 0;
                        for (let f = 0; f < s.lexeme.length; f++) s.lexeme.charCodeAt(f) === Xe.OpenParen ? o++ : s.lexeme.charCodeAt(f) === Xe.CloseParen && o--;
                        for (; !this._isAtEnd() && a.type !== 15 && a.type !== 16;) {
                          switch (a.type) {
                            case 0:
                              o++;
                              break;
                            case 1:
                              o--;
                              break;
                            case 10:
                            case 18:
                              for (let f = 0; f < a.lexeme.length; f++) a.lexeme.charCodeAt(f) === Xe.OpenParen ? o++ : s.lexeme.charCodeAt(f) === Xe.CloseParen && o--;
                          }
                          if (o < 0) break;
                          i.push(ud.getLexeme(a)), this._advance(), a = this._peek();
                        }
                        const l = i.join(""),
                          d = l.lastIndexOf("/"),
                          u = d === l.length - 1 ? void 0 : this._removeFlagsGY(l.substring(d + 1));
                        let m;
                        try {
                          m = new RegExp(l.substring(1, d), u);
                        } catch {
                          throw this._errExpectedButGot("REGEX", s);
                        }
                        return nr.regex(n, m);
                      }
                    case 18:
                      {
                        const i = s.lexeme;
                        this._advance();
                        let a = null;
                        if (!l3e(i)) {
                          const o = i.indexOf("/"),
                            l = i.lastIndexOf("/");
                          if (o !== l && o >= 0) {
                            const d = i.slice(o + 1, l),
                              u = i[l + 1] === "i" ? "i" : "";
                            try {
                              a = new RegExp(d, u);
                            } catch {
                              throw this._errExpectedButGot("REGEX", s);
                            }
                          }
                        }
                        if (a === null) throw this._errExpectedButGot("REGEX", s);
                        return nk.create(n, a);
                      }
                    default:
                      throw this._errExpectedButGot("REGEX", this._peek());
                  }
                }
                if (this._matchOne(14)) {
                  this._consume(13, m8);
                  const s = this._value();
                  return nr.notIn(n, s);
                }
                switch (this._peek().type) {
                  case 3:
                    {
                      this._advance();
                      const s = this._value();
                      if (this._previous().type === 18) return nr.equals(n, s);
                      switch (s) {
                        case "true":
                          return nr.has(n);
                        case "false":
                          return nr.not(n);
                        default:
                          return nr.equals(n, s);
                      }
                    }
                  case 4:
                    {
                      this._advance();
                      const s = this._value();
                      if (this._previous().type === 18) return nr.notEquals(n, s);
                      switch (s) {
                        case "true":
                          return nr.not(n);
                        case "false":
                          return nr.has(n);
                        default:
                          return nr.notEquals(n, s);
                      }
                    }
                  case 5:
                    return this._advance(), ek.create(n, this._value());
                  case 6:
                    return this._advance(), tk.create(n, this._value());
                  case 7:
                    return this._advance(), Ep.create(n, this._value());
                  case 8:
                    return this._advance(), ZT.create(n, this._value());
                  case 13:
                    return this._advance(), nr.in(n, this._value());
                  default:
                    return nr.has(n);
                }
              }
            case 20:
              throw this._parsingErrors.push({
                message: g8,
                offset: t.offset,
                lexeme: "",
                additionalInfo: f8
              }), P_._parseError;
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
        _errExpectedButGot(t, n, r) {
          const s = E(1826, null, t, ud.getLexeme(n)),
            i = n.offset,
            a = ud.getLexeme(n);
          return this._parsingErrors.push({
            message: s,
            offset: i,
            lexeme: a,
            additionalInfo: r
          }), P_._parseError;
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
      }, aC._parseError = new Error(), _8 = aC, nr = class {
        static false() {
          return Rr.INSTANCE;
        }
        static true() {
          return Vr.INSTANCE;
        }
        static has(e) {
          return pd.create(e);
        }
        static equals(e, t) {
          return XT.create(e, t);
        }
        static notEquals(e, t) {
          return QT.create(e, t);
        }
        static regex(e, t) {
          return nk.create(e, t);
        }
        static in(e, t) {
          return oC.create(e, t);
        }
        static notIn(e, t) {
          return cC.create(e, t);
        }
        static not(e) {
          return hd.create(e);
        }
        static and(...e) {
          return lC.create(e, null, !0);
        }
        static or(...e) {
          return rk.create(e, null, !0);
        }
        static greater(e, t) {
          return Ep.create(e, t);
        }
        static greaterEquals(e, t) {
          return ZT.create(e, t);
        }
        static smaller(e, t) {
          return ek.create(e, t);
        }
        static smallerEquals(e, t) {
          return tk.create(e, t);
        }
        static function(e, t) {
          return zT.create(e, t);
        }
        static deserialize(e) {
          return e == null ? void 0 : this._parser.parse(e);
        }
      }, nr._parser = new _8({
        regexParsingWithErrorRecovery: !1
      }), zT = class Qb {
        constructor(t, n) {
          this.type = 16, this.id = t, this.fn = n;
        }
        static create(t, n) {
          return F8e(t, n), new Qb(t, n);
        }
        static createWithoutRegistration(t, n) {
          return new Qb(t, n);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : sC(this.id, t.id);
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
          return Qb.createWithoutRegistration(`!${this.id}`, () => !this.fn());
        }
      }, YT = class {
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
          return Vr.INSTANCE;
        }
      }, YT.INSTANCE = new YT(), Rr = YT, JT = class {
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
          return Rr.INSTANCE;
        }
      }, JT.INSTANCE = new JT(), Vr = JT, pd = class M5e {
        constructor(t, n) {
          this.key = t, this.negated = n, this.type = 2;
        }
        static create(t, n = null) {
          const r = Gn.get(t);
          return typeof r == "boolean" ? r ? Vr.INSTANCE : Rr.INSTANCE : new M5e(t, n);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : sC(this.key, t.key);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key : !1;
        }
        substituteConstants() {
          const t = Gn.get(this.key);
          return typeof t == "boolean" ? t ? Vr.INSTANCE : Rr.INSTANCE : this;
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
          return this.negated || (this.negated = hd.create(this.key, this)), this.negated;
        }
      }, XT = class P5e {
        constructor(t, n, r) {
          this.key = t, this.value = n, this.negated = r, this.type = 4;
        }
        static create(t, n, r = null) {
          if (typeof n == "boolean") return n ? pd.create(t, r) : hd.create(t, r);
          const s = Gn.get(t);
          return typeof s == "boolean" ? n === (s ? "true" : "false") ? Vr.INSTANCE : Rr.INSTANCE : new P5e(t, n, r);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : fc(this.key, this.value, t.key, t.value);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
        }
        substituteConstants() {
          const t = Gn.get(this.key);
          if (typeof t == "boolean") {
            const n = t ? "true" : "false";
            return this.value === n ? Vr.INSTANCE : Rr.INSTANCE;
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
          return this.negated || (this.negated = QT.create(this.key, this.value, this)), this.negated;
        }
      }, oC = class N5e {
        constructor(t, n) {
          this.key = t, this.valueKey = n, this.type = 10, this.negated = null;
        }
        static create(t, n) {
          return new N5e(t, n);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : fc(this.key, this.valueKey, t.key, t.valueKey);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key && this.valueKey === t.valueKey : !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(t) {
          const n = t.getValue(this.valueKey),
            r = t.getValue(this.key);
          return Array.isArray(n) ? n.includes(r) : typeof r == "string" && typeof n == "object" && n !== null ? c8.call(n, r) : !1;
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
          return this.negated || (this.negated = cC.create(this.key, this.valueKey)), this.negated;
        }
      }, cC = class D5e {
        constructor(t, n) {
          this.key = t, this.valueKey = n, this.type = 11, this._negated = oC.create(t, n);
        }
        static create(t, n) {
          return new D5e(t, n);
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
      }, QT = class O5e {
        constructor(t, n, r) {
          this.key = t, this.value = n, this.negated = r, this.type = 5;
        }
        static create(t, n, r = null) {
          if (typeof n == "boolean") return n ? hd.create(t, r) : pd.create(t, r);
          const s = Gn.get(t);
          return typeof s == "boolean" ? n === (s ? "true" : "false") ? Rr.INSTANCE : Vr.INSTANCE : new O5e(t, n, r);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : fc(this.key, this.value, t.key, t.value);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
        }
        substituteConstants() {
          const t = Gn.get(this.key);
          if (typeof t == "boolean") {
            const n = t ? "true" : "false";
            return this.value === n ? Rr.INSTANCE : Vr.INSTANCE;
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
          return this.negated || (this.negated = XT.create(this.key, this.value, this)), this.negated;
        }
      }, hd = class L5e {
        constructor(t, n) {
          this.key = t, this.negated = n, this.type = 3;
        }
        static create(t, n = null) {
          const r = Gn.get(t);
          return typeof r == "boolean" ? r ? Rr.INSTANCE : Vr.INSTANCE : new L5e(t, n);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : sC(this.key, t.key);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key : !1;
        }
        substituteConstants() {
          const t = Gn.get(this.key);
          return typeof t == "boolean" ? t ? Rr.INSTANCE : Vr.INSTANCE : this;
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
          return this.negated || (this.negated = pd.create(this.key, this)), this.negated;
        }
      }, Ep = class U5e {
        constructor(t, n, r) {
          this.key = t, this.value = n, this.negated = r, this.type = 12;
        }
        static create(t, n, r = null) {
          return KT(n, s => new U5e(t, s, r));
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : fc(this.key, this.value, t.key, t.value);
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
          return this.negated || (this.negated = tk.create(this.key, this.value, this)), this.negated;
        }
      }, ZT = class x5e {
        constructor(t, n, r) {
          this.key = t, this.value = n, this.negated = r, this.type = 13;
        }
        static create(t, n, r = null) {
          return KT(n, s => new x5e(t, s, r));
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : fc(this.key, this.value, t.key, t.value);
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
          return this.negated || (this.negated = ek.create(this.key, this.value, this)), this.negated;
        }
      }, ek = class F5e {
        constructor(t, n, r) {
          this.key = t, this.value = n, this.negated = r, this.type = 14;
        }
        static create(t, n, r = null) {
          return KT(n, s => new F5e(t, s, r));
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : fc(this.key, this.value, t.key, t.value);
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
          return this.negated || (this.negated = ZT.create(this.key, this.value, this)), this.negated;
        }
      }, tk = class W5e {
        constructor(t, n, r) {
          this.key = t, this.value = n, this.negated = r, this.type = 15;
        }
        static create(t, n, r = null) {
          return KT(n, s => new W5e(t, s, r));
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : fc(this.key, this.value, t.key, t.value);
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
          return this.negated || (this.negated = Ep.create(this.key, this.value, this)), this.negated;
        }
      }, nk = class B5e {
        constructor(t, n) {
          this.key = t, this.regexp = n, this.type = 7, this.negated = null;
        }
        static create(t, n) {
          return new B5e(t, n);
        }
        cmp(t) {
          if (t.type !== this.type) return this.type - t.type;
          if (this.key < t.key) return -1;
          if (this.key > t.key) return 1;
          const n = this.regexp ? this.regexp.source : "",
            r = t.regexp ? t.regexp.source : "";
          return n < r ? -1 : n > r ? 1 : 0;
        }
        equals(t) {
          if (t.type === this.type) {
            const n = this.regexp ? this.regexp.source : "",
              r = t.regexp ? t.regexp.source : "";
            return this.key === t.key && n === r;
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
          return this.negated || (this.negated = v8.create(this)), this.negated;
        }
      }, v8 = class $4 {
        constructor(t) {
          this._actual = t, this.type = 8;
        }
        static create(t) {
          return new $4(t);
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
          return new $4(this._actual.map(t));
        }
        negate() {
          return this._actual;
        }
      }, lC = class Am {
        constructor(t, n) {
          this.expr = t, this.negated = n, this.type = 6;
        }
        static create(t, n, r) {
          return Am._normalizeArr(t, n, r);
        }
        cmp(t) {
          if (t.type !== this.type) return this.type - t.type;
          if (this.expr.length < t.expr.length) return -1;
          if (this.expr.length > t.expr.length) return 1;
          for (let n = 0, r = this.expr.length; n < r; n++) {
            const s = wp(this.expr[n], t.expr[n]);
            if (s !== 0) return s;
          }
          return 0;
        }
        equals(t) {
          if (t.type === this.type) {
            if (this.expr.length !== t.expr.length) return !1;
            for (let n = 0, r = this.expr.length; n < r; n++) if (!this.expr[n].equals(t.expr[n])) return !1;
            return !0;
          }
          return !1;
        }
        substituteConstants() {
          const t = a8(this.expr);
          return t === this.expr ? this : Am.create(t, this.negated, !1);
        }
        evaluate(t) {
          for (let n = 0, r = this.expr.length; n < r; n++) if (!this.expr[n].evaluate(t)) return !1;
          return !0;
        }
        static _normalizeArr(t, n, r) {
          const s = [];
          let i = !1;
          for (const a of t) if (a) {
            if (a.type === 1) {
              i = !0;
              continue;
            }
            if (a.type === 0) return Rr.INSTANCE;
            if (a.type === 6) {
              s.push(...a.expr);
              continue;
            }
            s.push(a);
          }
          if (s.length === 0 && i) return Vr.INSTANCE;
          if (s.length !== 0) {
            if (s.length === 1) return s[0];
            s.sort(wp);
            for (let a = 1; a < s.length; a++) s[a - 1].equals(s[a]) && (s.splice(a, 1), a--);
            if (s.length === 1) return s[0];
            for (; s.length > 1;) {
              const a = s[s.length - 1];
              if (a.type !== 9) break;
              s.pop();
              const o = s.pop(),
                l = s.length === 0,
                d = rk.create(a.expr.map(u => Am.create([u, o], null, r)), null, l);
              d && (s.push(d), s.sort(wp));
            }
            if (s.length === 1) return s[0];
            if (r) {
              for (let a = 0; a < s.length; a++) for (let o = a + 1; o < s.length; o++) if (s[a].negate().equals(s[o])) return Rr.INSTANCE;
              if (s.length === 1) return s[0];
            }
            return new Am(s, n);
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
          return new Am(this.expr.map(n => n.map(t)), null);
        }
        negate() {
          if (!this.negated) {
            const t = [];
            for (const n of this.expr) t.push(n.negate());
            this.negated = rk.create(t, this, !0);
          }
          return this.negated;
        }
      }, rk = class Pl {
        constructor(t, n) {
          this.expr = t, this.negated = n, this.type = 9;
        }
        static create(t, n, r) {
          return Pl._normalizeArr(t, n, r);
        }
        cmp(t) {
          if (t.type !== this.type) return this.type - t.type;
          if (this.expr.length < t.expr.length) return -1;
          if (this.expr.length > t.expr.length) return 1;
          for (let n = 0, r = this.expr.length; n < r; n++) {
            const s = wp(this.expr[n], t.expr[n]);
            if (s !== 0) return s;
          }
          return 0;
        }
        equals(t) {
          if (t.type === this.type) {
            if (this.expr.length !== t.expr.length) return !1;
            for (let n = 0, r = this.expr.length; n < r; n++) if (!this.expr[n].equals(t.expr[n])) return !1;
            return !0;
          }
          return !1;
        }
        substituteConstants() {
          const t = a8(this.expr);
          return t === this.expr ? this : Pl.create(t, this.negated, !1);
        }
        evaluate(t) {
          for (let n = 0, r = this.expr.length; n < r; n++) if (this.expr[n].evaluate(t)) return !0;
          return !1;
        }
        static _normalizeArr(t, n, r) {
          let s = [],
            i = !1;
          if (t) {
            for (let a = 0, o = t.length; a < o; a++) {
              const l = t[a];
              if (l) {
                if (l.type === 0) {
                  i = !0;
                  continue;
                }
                if (l.type === 1) return Vr.INSTANCE;
                if (l.type === 9) {
                  s = s.concat(l.expr);
                  continue;
                }
                s.push(l);
              }
            }
            if (s.length === 0 && i) return Rr.INSTANCE;
            s.sort(wp);
          }
          if (s.length !== 0) {
            if (s.length === 1) return s[0];
            for (let a = 1; a < s.length; a++) s[a - 1].equals(s[a]) && (s.splice(a, 1), a--);
            if (s.length === 1) return s[0];
            if (r) {
              for (let a = 0; a < s.length; a++) for (let o = a + 1; o < s.length; o++) if (s[a].negate().equals(s[o])) return Vr.INSTANCE;
              if (s.length === 1) return s[0];
            }
            return new Pl(s, n);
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
          return new Pl(this.expr.map(n => n.map(t)), null);
        }
        negate() {
          if (!this.negated) {
            const t = [];
            for (const n of this.expr) t.push(n.negate());
            for (; t.length > 1;) {
              const n = t.shift(),
                r = t.shift(),
                s = [];
              for (const i of o8(n)) for (const a of o8(r)) s.push(lC.create([i, a], null, !1));
              t.unshift(Pl.create(s, null, !1));
            }
            this.negated = Pl.create(t, this, !0);
          }
          return this.negated;
        }
      }, dC = class Zb extends pd {
        static all() {
          return Zb._info.values();
        }
        constructor(t, n, r) {
          super(t, null), this._defaultValue = n, typeof r == "object" ? Zb._info.push({
            ...r,
            key: t
          }) : r !== !0 && Zb._info.push({
            key: t,
            description: r,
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
          return XT.create(this.key, t);
        }
        notEqualsTo(t) {
          return QT.create(this.key, t);
        }
        greater(t) {
          return Ep.create(this.key, t);
        }
      }, dC._info = [], uC = dC, W8e = Q("contextKeyService");
    }
  });
function xi() {
  return new Date().toISOString();
}
function k8(e) {
  return aT(e);
}
function B8e(e, t) {
  return e !== 0 && e <= t;
}
function mC(e, t, n) {
  switch (t) {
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
      throw new Error(`Invalid log level ${t}`);
  }
}
function gd(e, t = !1) {
  let n = "";
  for (let r = 0; r < e.length; r++) {
    let s = e[r];
    if (s instanceof Error && (s = Rt(s, t)), typeof s == "object") try {
      s = JSON.stringify(s);
    } catch {}
    n += (r > 0 ? " " : "") + s;
  }
  return n;
}
function G8e(e) {
  if (e.verbose) return 1;
  if (typeof e.logLevel == "string") {
    const t = $8e(e.logLevel.toLowerCase());
    if (t !== void 0) return t;
  }
  return bp;
}
function V8e(e) {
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