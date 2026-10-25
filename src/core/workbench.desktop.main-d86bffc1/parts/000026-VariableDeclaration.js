var T5,
  w3t,
  x$c,
  A$c,
  R$c,
  M$c,
  D$c,
  Prs,
  P$c,
  L$c,
  N$c,
  O$c,
  Lrs,
  F$c,
  he,
  JSi,
  eki,
  IV,
  tki,
  hee,
  C3t,
  Bgt,
  Nrs,
  Ors,
  nki,
  T3t,
  E3t,
  iki,
  rki,
  ski,
  oki,
  B$c,
  Frs,
  aki,
  Brs,
  Mt,
  Tn,
  dn = W({
    "contextkey.js"() {
      "use strict";

      I(), jy(), qn(), Ls(), D7g(), nt(), ut(), ii(), T5 = new Map(), T5.set("false", !1), T5.set("true", !0), T5.set("isMac", Di), T5.set("isLinux", ff), T5.set("isWindows", Ho), T5.set("isWeb", Fl), T5.set("isMacNative", Di && !Fl), T5.set("isEdge", xts), T5.set("isFirefox", Ets), T5.set("isChrome", xFt), T5.set("isSafari", Its), w3t = new Map(), x$c = Object.prototype.hasOwnProperty, A$c = {
        regexParsingWithErrorRecovery: !0
      }, R$c = k(1818, null), M$c = k(1819, null), D$c = k(1820, null), Prs = k(1821, null), P$c = k(1822, null), L$c = k(1823, null), N$c = k(1824, null), O$c = k(1825, null), Lrs = class Fni {
        constructor(t = A$c) {
          this._config = t, this._scanner = new k3t(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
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
              message: R$c,
              offset: 0,
              lexeme: "",
              additionalInfo: M$c
            });
            return;
          }
          this._tokens = this._scanner.reset(t).scan(), this._current = 0, this._parsingErrors = [];
          try {
            const n = this._expr();
            if (!this._isAtEnd()) {
              const i = this._peek(),
                r = i.type === 17 ? L$c : void 0;
              throw this._parsingErrors.push({
                message: P$c,
                offset: i.offset,
                lexeme: k3t.getLexeme(i),
                additionalInfo: r
              }), Fni._parseError;
            }
            return n;
          } catch (n) {
            if (n !== Fni._parseError) throw n;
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
          return t.length === 1 ? t[0] : he.or(...t);
        }
        _and() {
          const t = [this._term()];
          for (; this._matchOne(15);) {
            const n = this._term();
            t.push(n);
          }
          return t.length === 1 ? t[0] : he.and(...t);
        }
        _term() {
          if (this._matchOne(2)) {
            const t = this._peek();
            switch (t.type) {
              case 11:
                return this._advance(), IV.INSTANCE;
              case 12:
                return this._advance(), hee.INSTANCE;
              case 0:
                {
                  this._advance();
                  const n = this._expr();
                  return this._consume(1, Prs), n?.negate();
                }
              case 17:
                return this._advance(), T3t.create(t.lexeme);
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
              return this._advance(), he.true();
            case 12:
              return this._advance(), he.false();
            case 0:
              {
                this._advance();
                const n = this._expr();
                return this._consume(1, Prs), n;
              }
            case 17:
              {
                if (t.lexeme.startsWith("@")) {
                  this._advance();
                  const r = t.lexeme.substring(1);
                  if (r.startsWith("!")) {
                    const o = r.substring(1),
                      a = C$c(o);
                    if (a) return JSi.createWithoutRegistration(r, () => !a());
                  }
                  const s = C$c(r) || (() => !1);
                  return JSi.createWithoutRegistration(r, s);
                }
                const n = t.lexeme;
                if (this._advance(), this._matchOne(9)) {
                  const r = this._peek();
                  if (!this._config.regexParsingWithErrorRecovery) {
                    if (this._advance(), r.type !== 10) throw this._errExpectedButGot("REGEX", r);
                    const s = r.lexeme,
                      o = s.lastIndexOf("/"),
                      a = o === s.length - 1 ? void 0 : this._removeFlagsGY(s.substring(o + 1));
                    let c;
                    try {
                      c = new RegExp(s.substring(1, o), a);
                    } catch {
                      throw this._errExpectedButGot("REGEX", r);
                    }
                    return oki.create(n, c);
                  }
                  switch (r.type) {
                    case 10:
                    case 19:
                      {
                        const s = [r.lexeme];
                        this._advance();
                        let o = this._peek(),
                          a = 0;
                        for (let p = 0; p < r.lexeme.length; p++) r.lexeme.charCodeAt(p) === Cn.OpenParen ? a++ : r.lexeme.charCodeAt(p) === Cn.CloseParen && a--;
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
                              for (let p = 0; p < o.lexeme.length; p++) o.lexeme.charCodeAt(p) === Cn.OpenParen ? a++ : r.lexeme.charCodeAt(p) === Cn.CloseParen && a--;
                          }
                          if (a < 0) break;
                          s.push(k3t.getLexeme(o)), this._advance(), o = this._peek();
                        }
                        const c = s.join(""),
                          l = c.lastIndexOf("/"),
                          u = l === c.length - 1 ? void 0 : this._removeFlagsGY(c.substring(l + 1));
                        let h;
                        try {
                          h = new RegExp(c.substring(1, l), u);
                        } catch {
                          throw this._errExpectedButGot("REGEX", r);
                        }
                        return he.regex(n, h);
                      }
                    case 18:
                      {
                        const s = r.lexeme;
                        this._advance();
                        let o = null;
                        if (!S5(s)) {
                          const a = s.indexOf("/"),
                            c = s.lastIndexOf("/");
                          if (a !== c && a >= 0) {
                            const l = s.slice(a + 1, c),
                              u = s[c + 1] === "i" ? "i" : "";
                            try {
                              o = new RegExp(l, u);
                            } catch {
                              throw this._errExpectedButGot("REGEX", r);
                            }
                          }
                        }
                        if (o === null) throw this._errExpectedButGot("REGEX", r);
                        return oki.create(n, o);
                      }
                    default:
                      throw this._errExpectedButGot("REGEX", this._peek());
                  }
                }
                if (this._matchOne(14)) {
                  this._consume(13, D$c);
                  const r = this._value();
                  return he.notIn(n, r);
                }
                switch (this._peek().type) {
                  case 3:
                    {
                      this._advance();
                      const r = this._value();
                      if (this._previous().type === 18) return he.equals(n, r);
                      switch (r) {
                        case "true":
                          return he.has(n);
                        case "false":
                          return he.not(n);
                        default:
                          return he.equals(n, r);
                      }
                    }
                  case 4:
                    {
                      this._advance();
                      const r = this._value();
                      if (this._previous().type === 18) return he.notEquals(n, r);
                      switch (r) {
                        case "true":
                          return he.not(n);
                        case "false":
                          return he.has(n);
                        default:
                          return he.notEquals(n, r);
                      }
                    }
                  case 5:
                    return this._advance(), rki.create(n, this._value());
                  case 6:
                    return this._advance(), ski.create(n, this._value());
                  case 7:
                    return this._advance(), E3t.create(n, this._value());
                  case 8:
                    return this._advance(), iki.create(n, this._value());
                  case 13:
                    return this._advance(), he.in(n, this._value());
                  default:
                    return he.has(n);
                }
              }
            case 20:
              throw this._parsingErrors.push({
                message: N$c,
                offset: t.offset,
                lexeme: "",
                additionalInfo: O$c
              }), Fni._parseError;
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
          const r = k(1826, null, t, k3t.getLexeme(n)),
            s = n.offset,
            o = k3t.getLexeme(n);
          return this._parsingErrors.push({
            message: r,
            offset: s,
            lexeme: o,
            additionalInfo: i
          }), Fni._parseError;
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
      }, Lrs._parseError = new Error(), F$c = Lrs, he = class {
        static false() {
          return IV.INSTANCE;
        }
        static true() {
          return hee.INSTANCE;
        }
        static has(e) {
          return C3t.create(e);
        }
        static equals(e, t) {
          return Bgt.create(e, t);
        }
        static notEquals(e, t) {
          return nki.create(e, t);
        }
        static regex(e, t) {
          return oki.create(e, t);
        }
        static in(e, t) {
          return Nrs.create(e, t);
        }
        static notIn(e, t) {
          return Ors.create(e, t);
        }
        static not(e) {
          return T3t.create(e);
        }
        static and(...e) {
          return Frs.create(e, null, !0);
        }
        static or(...e) {
          return aki.create(e, null, !0);
        }
        static greater(e, t) {
          return E3t.create(e, t);
        }
        static greaterEquals(e, t) {
          return iki.create(e, t);
        }
        static smaller(e, t) {
          return rki.create(e, t);
        }
        static smallerEquals(e, t) {
          return ski.create(e, t);
        }
        static function(e, t) {
          return JSi.create(e, t);
        }
        static deserialize(e) {
          return e == null ? void 0 : this._parser.parse(e);
        }
      }, he._parser = new F$c({
        regexParsingWithErrorRecovery: !1
      }), JSi = class XDr {
        constructor(t, n) {
          this.type = 16, this.id = t, this.fn = n;
        }
        static create(t, n) {
          return P7g(t, n), new XDr(t, n);
        }
        static createWithoutRegistration(t, n) {
          return new XDr(t, n);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Mrs(this.id, t.id);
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
          return XDr.createWithoutRegistration(`!${this.id}`, () => !this.fn());
        }
      }, eki = class {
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
          return hee.INSTANCE;
        }
      }, eki.INSTANCE = new eki(), IV = eki, tki = class {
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
          return IV.INSTANCE;
        }
      }, tki.INSTANCE = new tki(), hee = tki, C3t = class hKm {
        constructor(t, n) {
          this.key = t, this.negated = n, this.type = 2;
        }
        static create(t, n = null) {
          const i = T5.get(t);
          return typeof i == "boolean" ? i ? hee.INSTANCE : IV.INSTANCE : new hKm(t, n);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Mrs(this.key, t.key);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key : !1;
        }
        substituteConstants() {
          const t = T5.get(this.key);
          return typeof t == "boolean" ? t ? hee.INSTANCE : IV.INSTANCE : this;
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
          return this.negated || (this.negated = T3t.create(this.key, this)), this.negated;
        }
      }, Bgt = class pKm {
        constructor(t, n, i) {
          this.key = t, this.value = n, this.negated = i, this.type = 4;
        }
        static create(t, n, i = null) {
          if (typeof n == "boolean") return n ? C3t.create(t, i) : T3t.create(t, i);
          const r = T5.get(t);
          return typeof r == "boolean" ? n === (r ? "true" : "false") ? hee.INSTANCE : IV.INSTANCE : new pKm(t, n, i);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Fgt(this.key, this.value, t.key, t.value);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
        }
        substituteConstants() {
          const t = T5.get(this.key);
          if (typeof t == "boolean") {
            const n = t ? "true" : "false";
            return this.value === n ? hee.INSTANCE : IV.INSTANCE;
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
          return this.negated || (this.negated = nki.create(this.key, this.value, this)), this.negated;
        }
      }, Nrs = class mKm {
        constructor(t, n) {
          this.key = t, this.valueKey = n, this.type = 10, this.negated = null;
        }
        static create(t, n) {
          return new mKm(t, n);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Fgt(this.key, this.valueKey, t.key, t.valueKey);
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
          return Array.isArray(n) ? n.includes(i) : typeof i == "string" && typeof n == "object" && n !== null ? x$c.call(n, i) : !1;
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
          return this.negated || (this.negated = Ors.create(this.key, this.valueKey)), this.negated;
        }
      }, Ors = class gKm {
        constructor(t, n) {
          this.key = t, this.valueKey = n, this.type = 11, this._negated = Nrs.create(t, n);
        }
        static create(t, n) {
          return new gKm(t, n);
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
      }, nki = class fKm {
        constructor(t, n, i) {
          this.key = t, this.value = n, this.negated = i, this.type = 5;
        }
        static create(t, n, i = null) {
          if (typeof n == "boolean") return n ? T3t.create(t, i) : C3t.create(t, i);
          const r = T5.get(t);
          return typeof r == "boolean" ? n === (r ? "true" : "false") ? IV.INSTANCE : hee.INSTANCE : new fKm(t, n, i);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Fgt(this.key, this.value, t.key, t.value);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
        }
        substituteConstants() {
          const t = T5.get(this.key);
          if (typeof t == "boolean") {
            const n = t ? "true" : "false";
            return this.value === n ? IV.INSTANCE : hee.INSTANCE;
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
          return this.negated || (this.negated = Bgt.create(this.key, this.value, this)), this.negated;
        }
      }, T3t = class vKm {
        constructor(t, n) {
          this.key = t, this.negated = n, this.type = 3;
        }
        static create(t, n = null) {
          const i = T5.get(t);
          return typeof i == "boolean" ? i ? IV.INSTANCE : hee.INSTANCE : new vKm(t, n);
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Mrs(this.key, t.key);
        }
        equals(t) {
          return t.type === this.type ? this.key === t.key : !1;
        }
        substituteConstants() {
          const t = T5.get(this.key);
          return typeof t == "boolean" ? t ? IV.INSTANCE : hee.INSTANCE : this;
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
          return this.negated || (this.negated = C3t.create(this.key, this)), this.negated;
        }
      }, E3t = class _Km {
        constructor(t, n, i) {
          this.key = t, this.value = n, this.negated = i, this.type = 12;
        }
        static create(t, n, i = null) {
          return QSi(n, r => new _Km(t, r, i));
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Fgt(this.key, this.value, t.key, t.value);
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
          return this.negated || (this.negated = ski.create(this.key, this.value, this)), this.negated;
        }
      }, iki = class bKm {
        constructor(t, n, i) {
          this.key = t, this.value = n, this.negated = i, this.type = 13;
        }
        static create(t, n, i = null) {
          return QSi(n, r => new bKm(t, r, i));
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Fgt(this.key, this.value, t.key, t.value);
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
          return this.negated || (this.negated = rki.create(this.key, this.value, this)), this.negated;
        }
      }, rki = class yKm {
        constructor(t, n, i) {
          this.key = t, this.value = n, this.negated = i, this.type = 14;
        }
        static create(t, n, i = null) {
          return QSi(n, r => new yKm(t, r, i));
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Fgt(this.key, this.value, t.key, t.value);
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
          return this.negated || (this.negated = iki.create(this.key, this.value, this)), this.negated;
        }
      }, ski = class SKm {
        constructor(t, n, i) {
          this.key = t, this.value = n, this.negated = i, this.type = 15;
        }
        static create(t, n, i = null) {
          return QSi(n, r => new SKm(t, r, i));
        }
        cmp(t) {
          return t.type !== this.type ? this.type - t.type : Fgt(this.key, this.value, t.key, t.value);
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
          return this.negated || (this.negated = E3t.create(this.key, this.value, this)), this.negated;
        }
      }, oki = class kKm {
        constructor(t, n) {
          this.key = t, this.regexp = n, this.type = 7, this.negated = null;
        }
        static create(t, n) {
          return new kKm(t, n);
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
          return this.negated || (this.negated = B$c.create(this)), this.negated;
        }
      }, B$c = class P4a {
        constructor(t) {
          this._actual = t, this.type = 8;
        }
        static create(t) {
          return new P4a(t);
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
          return new P4a(this._actual.map(t));
        }
        negate() {
          return this._actual;
        }
      }, Frs = class Aan {
        constructor(t, n) {
          this.expr = t, this.negated = n, this.type = 6;
        }
        static create(t, n, i) {
          return Aan._normalizeArr(t, n, i);
        }
        cmp(t) {
          if (t.type !== this.type) return this.type - t.type;
          if (this.expr.length < t.expr.length) return -1;
          if (this.expr.length > t.expr.length) return 1;
          for (let n = 0, i = this.expr.length; n < i; n++) {
            const r = X_n(this.expr[n], t.expr[n]);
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
          const t = T$c(this.expr);
          return t === this.expr ? this : Aan.create(t, this.negated, !1);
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
            if (o.type === 0) return IV.INSTANCE;
            if (o.type === 6) {
              r.push(...o.expr);
              continue;
            }
            r.push(o);
          }
          if (r.length === 0 && s) return hee.INSTANCE;
          if (r.length !== 0) {
            if (r.length === 1) return r[0];
            r.sort(X_n);
            for (let o = 1; o < r.length; o++) r[o - 1].equals(r[o]) && (r.splice(o, 1), o--);
            if (r.length === 1) return r[0];
            for (; r.length > 1;) {
              const o = r[r.length - 1];
              if (o.type !== 9) break;
              r.pop();
              const a = r.pop(),
                c = r.length === 0,
                l = aki.create(o.expr.map(u => Aan.create([u, a], null, i)), null, c);
              l && (r.push(l), r.sort(X_n));
            }
            if (r.length === 1) return r[0];
            if (i) {
              for (let o = 0; o < r.length; o++) for (let a = o + 1; a < r.length; a++) if (r[o].negate().equals(r[a])) return IV.INSTANCE;
              if (r.length === 1) return r[0];
            }
            return new Aan(r, n);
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
          return new Aan(this.expr.map(n => n.map(t)), null);
        }
        negate() {
          if (!this.negated) {
            const t = [];
            for (const n of this.expr) t.push(n.negate());
            this.negated = aki.create(t, this, !0);
          }
          return this.negated;
        }
      }, aki = class jDt {
        constructor(t, n) {
          this.expr = t, this.negated = n, this.type = 9;
        }
        static create(t, n, i) {
          return jDt._normalizeArr(t, n, i);
        }
        cmp(t) {
          if (t.type !== this.type) return this.type - t.type;
          if (this.expr.length < t.expr.length) return -1;
          if (this.expr.length > t.expr.length) return 1;
          for (let n = 0, i = this.expr.length; n < i; n++) {
            const r = X_n(this.expr[n], t.expr[n]);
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
          const t = T$c(this.expr);
          return t === this.expr ? this : jDt.create(t, this.negated, !1);
        }
        evaluate(t) {
          for (let n = 0, i = this.expr.length; n < i; n++) if (this.expr[n].evaluate(t)) return !0;
          return !1;
        }
        static _normalizeArr(t, n, i) {
          let r = [],
            s = !1;
          if (t) {
            for (let o = 0, a = t.length; o < a; o++) {
              const c = t[o];
              if (c) {
                if (c.type === 0) {
                  s = !0;
                  continue;
                }
                if (c.type === 1) return hee.INSTANCE;
                if (c.type === 9) {
                  r = r.concat(c.expr);
                  continue;
                }
                r.push(c);
              }
            }
            if (r.length === 0 && s) return IV.INSTANCE;
            r.sort(X_n);
          }
          if (r.length !== 0) {
            if (r.length === 1) return r[0];
            for (let o = 1; o < r.length; o++) r[o - 1].equals(r[o]) && (r.splice(o, 1), o--);
            if (r.length === 1) return r[0];
            if (i) {
              for (let o = 0; o < r.length; o++) for (let a = o + 1; a < r.length; a++) if (r[o].negate().equals(r[a])) return hee.INSTANCE;
              if (r.length === 1) return r[0];
            }
            return new jDt(r, n);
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
          return new jDt(this.expr.map(n => n.map(t)), null);
        }
        negate() {
          if (!this.negated) {
            const t = [];
            for (const n of this.expr) t.push(n.negate());
            for (; t.length > 1;) {
              const n = t.shift(),
                i = t.shift(),
                r = [];
              for (const s of I$c(n)) for (const o of I$c(i)) r.push(Frs.create([s, o], null, !1));
              t.unshift(jDt.create(r, null, !1));
            }
            this.negated = jDt.create(t, this, !0);
          }
          return this.negated;
        }
      }, Brs = class ZDr extends C3t {
        static all() {
          return ZDr._info.values();
        }
        constructor(t, n, i) {
          super(t, null), this._defaultValue = n, typeof i == "object" ? ZDr._info.push({
            ...i,
            key: t
          }) : i !== !0 && ZDr._info.push({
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
          return Bgt.create(this.key, t);
        }
        notEqualsTo(t) {
          return nki.create(this.key, t);
        }
        greater(t) {
          return E3t.create(this.key, t);
        }
      }, Brs._info = [], Mt = Brs, Tn = vn("contextKeyService");
    }
  }),
  U$c,
  yn,
  pr = W({
    "platform.js"() {
      "use strict";

      I(), qC(), Ir(), U$c = class {
        constructor() {
          this.data = new Map();
        }
        add(e, t) {
          bFt(ns(e)), bFt(up(t)), bFt(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, t);
        }
        knows(e) {
          return this.data.has(e);
        }
        as(e) {
          return this.data.get(e) || null;
        }
        dispose() {
          this.data.forEach(e => {
            FKe(e.dispose) && e.dispose();
          }), this.data.clear();
        }
      }, yn = new U$c();
    }
  });
function O7g(e, t) {
  if (e.weight1 !== t.weight1) return e.weight1 - t.weight1;
  if (e.command && t.command) {
    if (e.command < t.command) return -1;
    if (e.command > t.command) return 1;
  }
  return e.weight2 - t.weight2;
}