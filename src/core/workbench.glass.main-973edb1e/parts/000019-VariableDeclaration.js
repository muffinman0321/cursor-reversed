var Rj,
  omn,
  egd,
  tgd,
  ngd,
  igd,
  rgd,
  xDo,
  sgd,
  ogd,
  agd,
  lgd,
  ADo,
  cgd,
  ft,
  jyr,
  $yr,
  xte,
  Hyr,
  Fde,
  amn,
  p9t,
  RDo,
  PDo,
  Wyr,
  lmn,
  Hei,
  Gyr,
  qyr,
  zyr,
  Vyr,
  ugd,
  MDo,
  Kyr,
  DDo,
  pn,
  Dr,
  Vi = L({
    "contextkey.js"() {
      "use strict";

      E(), T0(), Ri(), Da(), FQy(), kt(), Lt(), bi(), Rj = new Map(), Rj.set("false", !1), Rj.set("true", !0), Rj.set("isMac", vr), Rj.set("isLinux", n_), Rj.set("isWindows", La), Rj.set("isWeb", ih), Rj.set("isMacNative", vr && !ih), Rj.set("isEdge", bMo), Rj.set("isFirefox", _Mo), Rj.set("isChrome", Jbr), Rj.set("isSafari", Ypd), omn = new Map(), egd = Object.prototype.hasOwnProperty, tgd = {
        regexParsingWithErrorRecovery: !0
      }, ngd = D(1818, null), igd = D(1819, null), rgd = D(1820, null), xDo = D(1821, null), sgd = D(1822, null), ogd = D(1823, null), agd = D(1824, null), lgd = D(1825, null), ADo = class enr {
        constructor(e = tgd) {
          this._config = e, this._scanner = new smn(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
        }
        get lexingErrors() {
          return this._scanner.errors;
        }
        get parsingErrors() {
          return this._parsingErrors;
        }
        parse(e) {
          if (e === "") {
            this._parsingErrors.push({
              message: ngd,
              offset: 0,
              lexeme: "",
              additionalInfo: igd
            });
            return;
          }
          this._tokens = this._scanner.reset(e).scan(), this._current = 0, this._parsingErrors = [];
          try {
            const n = this._expr();
            if (!this._isAtEnd()) {
              const i = this._peek(),
                r = i.type === 17 ? ogd : void 0;
              throw this._parsingErrors.push({
                message: sgd,
                offset: i.offset,
                lexeme: smn.getLexeme(i),
                additionalInfo: r
              }), enr._parseError;
            }
            return n;
          } catch (n) {
            if (n !== enr._parseError) throw n;
            return;
          }
        }
        _expr() {
          return this._or();
        }
        _or() {
          const e = [this._and()];
          for (; this._matchOne(16);) {
            const n = this._and();
            e.push(n);
          }
          return e.length === 1 ? e[0] : ft.or(...e);
        }
        _and() {
          const e = [this._term()];
          for (; this._matchOne(15);) {
            const n = this._term();
            e.push(n);
          }
          return e.length === 1 ? e[0] : ft.and(...e);
        }
        _term() {
          if (this._matchOne(2)) {
            const e = this._peek();
            switch (e.type) {
              case 11:
                return this._advance(), xte.INSTANCE;
              case 12:
                return this._advance(), Fde.INSTANCE;
              case 0:
                {
                  this._advance();
                  const n = this._expr();
                  return this._consume(1, xDo), n?.negate();
                }
              case 17:
                return this._advance(), lmn.create(e.lexeme);
              default:
                throw this._errExpectedButGot("KEY | true | false | '(' expression ')'", e);
            }
          }
          return this._primary();
        }
        _primary() {
          const e = this._peek();
          switch (e.type) {
            case 11:
              return this._advance(), ft.true();
            case 12:
              return this._advance(), ft.false();
            case 0:
              {
                this._advance();
                const n = this._expr();
                return this._consume(1, xDo), n;
              }
            case 17:
              {
                if (e.lexeme.startsWith("@")) {
                  this._advance();
                  const r = e.lexeme.substring(1);
                  if (r.startsWith("!")) {
                    const o = r.substring(1),
                      a = Xfd(o);
                    if (a) return jyr.createWithoutRegistration(r, () => !a());
                  }
                  const s = Xfd(r) || (() => !1);
                  return jyr.createWithoutRegistration(r, s);
                }
                const n = e.lexeme;
                if (this._advance(), this._matchOne(9)) {
                  const r = this._peek();
                  if (!this._config.regexParsingWithErrorRecovery) {
                    if (this._advance(), r.type !== 10) throw this._errExpectedButGot("REGEX", r);
                    const s = r.lexeme,
                      o = s.lastIndexOf("/"),
                      a = o === s.length - 1 ? void 0 : this._removeFlagsGY(s.substring(o + 1));
                    let l;
                    try {
                      l = new RegExp(s.substring(1, o), a);
                    } catch {
                      throw this._errExpectedButGot("REGEX", r);
                    }
                    return Vyr.create(n, l);
                  }
                  switch (r.type) {
                    case 10:
                    case 19:
                      {
                        const s = [r.lexeme];
                        this._advance();
                        let o = this._peek(),
                          a = 0;
                        for (let h = 0; h < r.lexeme.length; h++) r.lexeme.charCodeAt(h) === li.OpenParen ? a++ : r.lexeme.charCodeAt(h) === li.CloseParen && a--;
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
                              for (let h = 0; h < o.lexeme.length; h++) o.lexeme.charCodeAt(h) === li.OpenParen ? a++ : r.lexeme.charCodeAt(h) === li.CloseParen && a--;
                          }
                          if (a < 0) break;
                          s.push(smn.getLexeme(o)), this._advance(), o = this._peek();
                        }
                        const l = s.join(""),
                          c = l.lastIndexOf("/"),
                          u = c === l.length - 1 ? void 0 : this._removeFlagsGY(l.substring(c + 1));
                        let d;
                        try {
                          d = new RegExp(l.substring(1, c), u);
                        } catch {
                          throw this._errExpectedButGot("REGEX", r);
                        }
                        return ft.regex(n, d);
                      }
                    case 18:
                      {
                        const s = r.lexeme;
                        this._advance();
                        let o = null;
                        if (!lz(s)) {
                          const a = s.indexOf("/"),
                            l = s.lastIndexOf("/");
                          if (a !== l && a >= 0) {
                            const c = s.slice(a + 1, l),
                              u = s[l + 1] === "i" ? "i" : "";
                            try {
                              o = new RegExp(c, u);
                            } catch {
                              throw this._errExpectedButGot("REGEX", r);
                            }
                          }
                        }
                        if (o === null) throw this._errExpectedButGot("REGEX", r);
                        return Vyr.create(n, o);
                      }
                    default:
                      throw this._errExpectedButGot("REGEX", this._peek());
                  }
                }
                if (this._matchOne(14)) {
                  this._consume(13, rgd);
                  const r = this._value();
                  return ft.notIn(n, r);
                }
                switch (this._peek().type) {
                  case 3:
                    {
                      this._advance();
                      const r = this._value();
                      if (this._previous().type === 18) return ft.equals(n, r);
                      switch (r) {
                        case "true":
                          return ft.has(n);
                        case "false":
                          return ft.not(n);
                        default:
                          return ft.equals(n, r);
                      }
                    }
                  case 4:
                    {
                      this._advance();
                      const r = this._value();
                      if (this._previous().type === 18) return ft.notEquals(n, r);
                      switch (r) {
                        case "true":
                          return ft.not(n);
                        case "false":
                          return ft.has(n);
                        default:
                          return ft.notEquals(n, r);
                      }
                    }
                  case 5:
                    return this._advance(), qyr.create(n, this._value());
                  case 6:
                    return this._advance(), zyr.create(n, this._value());
                  case 7:
                    return this._advance(), Hei.create(n, this._value());
                  case 8:
                    return this._advance(), Gyr.create(n, this._value());
                  case 13:
                    return this._advance(), ft.in(n, this._value());
                  default:
                    return ft.has(n);
                }
              }
            case 20:
              throw this._parsingErrors.push({
                message: agd,
                offset: e.offset,
                lexeme: "",
                additionalInfo: lgd
              }), enr._parseError;
            default:
              throw this._errExpectedButGot(`true | false | KEY 
	| KEY '=~' REGEX 
	| KEY ('==' | '!=' | '<' | '<=' | '>' | '>=' | 'in' | 'not' 'in') value`, this._peek());
          }
        }
        _value() {
          const e = this._peek();
          switch (e.type) {
            case 17:
            case 18:
              return this._advance(), e.lexeme;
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
        _removeFlagsGY(e) {
          return e.replaceAll(this._flagsGYRe, "");
        }
        _previous() {
          return this._tokens[this._current - 1];
        }
        _matchOne(e) {
          return this._check(e) ? (this._advance(), !0) : !1;
        }
        _advance() {
          return this._isAtEnd() || this._current++, this._previous();
        }
        _consume(e, n) {
          if (this._check(e)) return this._advance();
          throw this._errExpectedButGot(n, this._peek());
        }
        _errExpectedButGot(e, n, i) {
          const r = D(1826, null, e, smn.getLexeme(n)),
            s = n.offset,
            o = smn.getLexeme(n);
          return this._parsingErrors.push({
            message: r,
            offset: s,
            lexeme: o,
            additionalInfo: i
          }), enr._parseError;
        }
        _check(e) {
          return this._peek().type === e;
        }
        _peek() {
          return this._tokens[this._current];
        }
        _isAtEnd() {
          return this._peek().type === 20;
        }
      }, ADo._parseError = new Error(), cgd = ADo, ft = class {
        static false() {
          return xte.INSTANCE;
        }
        static true() {
          return Fde.INSTANCE;
        }
        static has(t) {
          return amn.create(t);
        }
        static equals(t, e) {
          return p9t.create(t, e);
        }
        static notEquals(t, e) {
          return Wyr.create(t, e);
        }
        static regex(t, e) {
          return Vyr.create(t, e);
        }
        static in(t, e) {
          return RDo.create(t, e);
        }
        static notIn(t, e) {
          return PDo.create(t, e);
        }
        static not(t) {
          return lmn.create(t);
        }
        static and(...t) {
          return MDo.create(t, null, !0);
        }
        static or(...t) {
          return Kyr.create(t, null, !0);
        }
        static greater(t, e) {
          return Hei.create(t, e);
        }
        static greaterEquals(t, e) {
          return Gyr.create(t, e);
        }
        static smaller(t, e) {
          return qyr.create(t, e);
        }
        static smallerEquals(t, e) {
          return zyr.create(t, e);
        }
        static function(t, e) {
          return jyr.create(t, e);
        }
        static deserialize(t) {
          return t == null ? void 0 : this._parser.parse(t);
        }
      }, ft._parser = new cgd({
        regexParsingWithErrorRecovery: !1
      }), jyr = class jro {
        constructor(e, n) {
          this.type = 16, this.id = e, this.fn = n;
        }
        static create(e, n) {
          return BQy(e, n), new jro(e, n);
        }
        static createWithoutRegistration(e, n) {
          return new jro(e, n);
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : EDo(this.id, e.id);
        }
        equals(e) {
          return e.type === this.type && this.id === e.id;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return this.fn();
        }
        serialize() {
          return `@${this.id}`;
        }
        keys() {
          return [];
        }
        map(e) {
          return this;
        }
        negate() {
          return jro.createWithoutRegistration(`!${this.id}`, () => !this.fn());
        }
      }, $yr = class {
        constructor() {
          this.type = 0;
        }
        cmp(e) {
          return this.type - e.type;
        }
        equals(e) {
          return e.type === this.type;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return !1;
        }
        serialize() {
          return "false";
        }
        keys() {
          return [];
        }
        map(e) {
          return this;
        }
        negate() {
          return Fde.INSTANCE;
        }
      }, $yr.INSTANCE = new $yr(), xte = $yr, Hyr = class {
        constructor() {
          this.type = 1;
        }
        cmp(e) {
          return this.type - e.type;
        }
        equals(e) {
          return e.type === this.type;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return !0;
        }
        serialize() {
          return "true";
        }
        keys() {
          return [];
        }
        map(e) {
          return this;
        }
        negate() {
          return xte.INSTANCE;
        }
      }, Hyr.INSTANCE = new Hyr(), Fde = Hyr, amn = class kly {
        constructor(e, n) {
          this.key = e, this.negated = n, this.type = 2;
        }
        static create(e, n = null) {
          const i = Rj.get(e);
          return typeof i == "boolean" ? i ? Fde.INSTANCE : xte.INSTANCE : new kly(e, n);
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : EDo(this.key, e.key);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key : !1;
        }
        substituteConstants() {
          const e = Rj.get(this.key);
          return typeof e == "boolean" ? e ? Fde.INSTANCE : xte.INSTANCE : this;
        }
        evaluate(e) {
          return !!e.getValue(this.key);
        }
        serialize() {
          return this.key;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapDefined(this.key);
        }
        negate() {
          return this.negated || (this.negated = lmn.create(this.key, this)), this.negated;
        }
      }, p9t = class wly {
        constructor(e, n, i) {
          this.key = e, this.value = n, this.negated = i, this.type = 4;
        }
        static create(e, n, i = null) {
          if (typeof n == "boolean") return n ? amn.create(e, i) : lmn.create(e, i);
          const r = Rj.get(e);
          return typeof r == "boolean" ? n === (r ? "true" : "false") ? Fde.INSTANCE : xte.INSTANCE : new wly(e, n, i);
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : h9t(this.key, this.value, e.key, e.value);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key && this.value === e.value : !1;
        }
        substituteConstants() {
          const e = Rj.get(this.key);
          if (typeof e == "boolean") {
            const n = e ? "true" : "false";
            return this.value === n ? Fde.INSTANCE : xte.INSTANCE;
          }
          return this;
        }
        evaluate(e) {
          return e.getValue(this.key) == this.value;
        }
        serialize() {
          return `${this.key} == '${this.value}'`;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapEquals(this.key, this.value);
        }
        negate() {
          return this.negated || (this.negated = Wyr.create(this.key, this.value, this)), this.negated;
        }
      }, RDo = class Cly {
        constructor(e, n) {
          this.key = e, this.valueKey = n, this.type = 10, this.negated = null;
        }
        static create(e, n) {
          return new Cly(e, n);
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : h9t(this.key, this.valueKey, e.key, e.valueKey);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key && this.valueKey === e.valueKey : !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          const n = e.getValue(this.valueKey),
            i = e.getValue(this.key);
          return Array.isArray(n) ? n.includes(i) : typeof i == "string" && typeof n == "object" && n !== null ? egd.call(n, i) : !1;
        }
        serialize() {
          return `${this.key} in '${this.valueKey}'`;
        }
        keys() {
          return [this.key, this.valueKey];
        }
        map(e) {
          return e.mapIn(this.key, this.valueKey);
        }
        negate() {
          return this.negated || (this.negated = PDo.create(this.key, this.valueKey)), this.negated;
        }
      }, PDo = class Tly {
        constructor(e, n) {
          this.key = e, this.valueKey = n, this.type = 11, this._negated = RDo.create(e, n);
        }
        static create(e, n) {
          return new Tly(e, n);
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : this._negated.cmp(e._negated);
        }
        equals(e) {
          return e.type === this.type ? this._negated.equals(e._negated) : !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return !this._negated.evaluate(e);
        }
        serialize() {
          return `${this.key} not in '${this.valueKey}'`;
        }
        keys() {
          return this._negated.keys();
        }
        map(e) {
          return e.mapNotIn(this.key, this.valueKey);
        }
        negate() {
          return this._negated;
        }
      }, Wyr = class Ely {
        constructor(e, n, i) {
          this.key = e, this.value = n, this.negated = i, this.type = 5;
        }
        static create(e, n, i = null) {
          if (typeof n == "boolean") return n ? lmn.create(e, i) : amn.create(e, i);
          const r = Rj.get(e);
          return typeof r == "boolean" ? n === (r ? "true" : "false") ? xte.INSTANCE : Fde.INSTANCE : new Ely(e, n, i);
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : h9t(this.key, this.value, e.key, e.value);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key && this.value === e.value : !1;
        }
        substituteConstants() {
          const e = Rj.get(this.key);
          if (typeof e == "boolean") {
            const n = e ? "true" : "false";
            return this.value === n ? xte.INSTANCE : Fde.INSTANCE;
          }
          return this;
        }
        evaluate(e) {
          return e.getValue(this.key) != this.value;
        }
        serialize() {
          return `${this.key} != '${this.value}'`;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapNotEquals(this.key, this.value);
        }
        negate() {
          return this.negated || (this.negated = p9t.create(this.key, this.value, this)), this.negated;
        }
      }, lmn = class Ily {
        constructor(e, n) {
          this.key = e, this.negated = n, this.type = 3;
        }
        static create(e, n = null) {
          const i = Rj.get(e);
          return typeof i == "boolean" ? i ? xte.INSTANCE : Fde.INSTANCE : new Ily(e, n);
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : EDo(this.key, e.key);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key : !1;
        }
        substituteConstants() {
          const e = Rj.get(this.key);
          return typeof e == "boolean" ? e ? xte.INSTANCE : Fde.INSTANCE : this;
        }
        evaluate(e) {
          return !e.getValue(this.key);
        }
        serialize() {
          return `!${this.key}`;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapNot(this.key);
        }
        negate() {
          return this.negated || (this.negated = amn.create(this.key, this)), this.negated;
        }
      }, Hei = class xly {
        constructor(e, n, i) {
          this.key = e, this.value = n, this.negated = i, this.type = 12;
        }
        static create(e, n, i = null) {
          return Uyr(n, r => new xly(e, r, i));
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : h9t(this.key, this.value, e.key, e.value);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key && this.value === e.value : !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return typeof this.value == "string" ? !1 : parseFloat(e.getValue(this.key)) > this.value;
        }
        serialize() {
          return `${this.key} > ${this.value}`;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapGreater(this.key, this.value);
        }
        negate() {
          return this.negated || (this.negated = zyr.create(this.key, this.value, this)), this.negated;
        }
      }, Gyr = class Aly {
        constructor(e, n, i) {
          this.key = e, this.value = n, this.negated = i, this.type = 13;
        }
        static create(e, n, i = null) {
          return Uyr(n, r => new Aly(e, r, i));
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : h9t(this.key, this.value, e.key, e.value);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key && this.value === e.value : !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return typeof this.value == "string" ? !1 : parseFloat(e.getValue(this.key)) >= this.value;
        }
        serialize() {
          return `${this.key} >= ${this.value}`;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapGreaterEquals(this.key, this.value);
        }
        negate() {
          return this.negated || (this.negated = qyr.create(this.key, this.value, this)), this.negated;
        }
      }, qyr = class Rly {
        constructor(e, n, i) {
          this.key = e, this.value = n, this.negated = i, this.type = 14;
        }
        static create(e, n, i = null) {
          return Uyr(n, r => new Rly(e, r, i));
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : h9t(this.key, this.value, e.key, e.value);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key && this.value === e.value : !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return typeof this.value == "string" ? !1 : parseFloat(e.getValue(this.key)) < this.value;
        }
        serialize() {
          return `${this.key} < ${this.value}`;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapSmaller(this.key, this.value);
        }
        negate() {
          return this.negated || (this.negated = Gyr.create(this.key, this.value, this)), this.negated;
        }
      }, zyr = class Ply {
        constructor(e, n, i) {
          this.key = e, this.value = n, this.negated = i, this.type = 15;
        }
        static create(e, n, i = null) {
          return Uyr(n, r => new Ply(e, r, i));
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : h9t(this.key, this.value, e.key, e.value);
        }
        equals(e) {
          return e.type === this.type ? this.key === e.key && this.value === e.value : !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return typeof this.value == "string" ? !1 : parseFloat(e.getValue(this.key)) <= this.value;
        }
        serialize() {
          return `${this.key} <= ${this.value}`;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapSmallerEquals(this.key, this.value);
        }
        negate() {
          return this.negated || (this.negated = Hei.create(this.key, this.value, this)), this.negated;
        }
      }, Vyr = class Mly {
        constructor(e, n) {
          this.key = e, this.regexp = n, this.type = 7, this.negated = null;
        }
        static create(e, n) {
          return new Mly(e, n);
        }
        cmp(e) {
          if (e.type !== this.type) return this.type - e.type;
          if (this.key < e.key) return -1;
          if (this.key > e.key) return 1;
          const n = this.regexp ? this.regexp.source : "",
            i = e.regexp ? e.regexp.source : "";
          return n < i ? -1 : n > i ? 1 : 0;
        }
        equals(e) {
          if (e.type === this.type) {
            const n = this.regexp ? this.regexp.source : "",
              i = e.regexp ? e.regexp.source : "";
            return this.key === e.key && n === i;
          }
          return !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          const n = e.getValue(this.key);
          return this.regexp ? this.regexp.test(n) : !1;
        }
        serialize() {
          const e = this.regexp ? `/${this.regexp.source}/${this.regexp.flags}` : "/invalid/";
          return `${this.key} =~ ${e}`;
        }
        keys() {
          return [this.key];
        }
        map(e) {
          return e.mapRegex(this.key, this.regexp);
        }
        negate() {
          return this.negated || (this.negated = ugd.create(this)), this.negated;
        }
      }, ugd = class ggu {
        constructor(e) {
          this._actual = e, this.type = 8;
        }
        static create(e) {
          return new ggu(e);
        }
        cmp(e) {
          return e.type !== this.type ? this.type - e.type : this._actual.cmp(e._actual);
        }
        equals(e) {
          return e.type === this.type ? this._actual.equals(e._actual) : !1;
        }
        substituteConstants() {
          return this;
        }
        evaluate(e) {
          return !this._actual.evaluate(e);
        }
        serialize() {
          return `!(${this._actual.serialize()})`;
        }
        keys() {
          return this._actual.keys();
        }
        map(e) {
          return new ggu(this._actual.map(e));
        }
        negate() {
          return this._actual;
        }
      }, MDo = class lGn {
        constructor(e, n) {
          this.expr = e, this.negated = n, this.type = 6;
        }
        static create(e, n, i) {
          return lGn._normalizeArr(e, n, i);
        }
        cmp(e) {
          if (e.type !== this.type) return this.type - e.type;
          if (this.expr.length < e.expr.length) return -1;
          if (this.expr.length > e.expr.length) return 1;
          for (let n = 0, i = this.expr.length; n < i; n++) {
            const r = $ei(this.expr[n], e.expr[n]);
            if (r !== 0) return r;
          }
          return 0;
        }
        equals(e) {
          if (e.type === this.type) {
            if (this.expr.length !== e.expr.length) return !1;
            for (let n = 0, i = this.expr.length; n < i; n++) if (!this.expr[n].equals(e.expr[n])) return !1;
            return !0;
          }
          return !1;
        }
        substituteConstants() {
          const e = Qfd(this.expr);
          return e === this.expr ? this : lGn.create(e, this.negated, !1);
        }
        evaluate(e) {
          for (let n = 0, i = this.expr.length; n < i; n++) if (!this.expr[n].evaluate(e)) return !1;
          return !0;
        }
        static _normalizeArr(e, n, i) {
          const r = [];
          let s = !1;
          for (const o of e) if (o) {
            if (o.type === 1) {
              s = !0;
              continue;
            }
            if (o.type === 0) return xte.INSTANCE;
            if (o.type === 6) {
              r.push(...o.expr);
              continue;
            }
            r.push(o);
          }
          if (r.length === 0 && s) return Fde.INSTANCE;
          if (r.length !== 0) {
            if (r.length === 1) return r[0];
            r.sort($ei);
            for (let o = 1; o < r.length; o++) r[o - 1].equals(r[o]) && (r.splice(o, 1), o--);
            if (r.length === 1) return r[0];
            for (; r.length > 1;) {
              const o = r[r.length - 1];
              if (o.type !== 9) break;
              r.pop();
              const a = r.pop(),
                l = r.length === 0,
                c = Kyr.create(o.expr.map(u => lGn.create([u, a], null, i)), null, l);
              c && (r.push(c), r.sort($ei));
            }
            if (r.length === 1) return r[0];
            if (i) {
              for (let o = 0; o < r.length; o++) for (let a = o + 1; a < r.length; a++) if (r[o].negate().equals(r[a])) return xte.INSTANCE;
              if (r.length === 1) return r[0];
            }
            return new lGn(r, n);
          }
        }
        serialize() {
          return this.expr.map(e => e.serialize()).join(" && ");
        }
        keys() {
          const e = [];
          for (const n of this.expr) e.push(...n.keys());
          return e;
        }
        map(e) {
          return new lGn(this.expr.map(n => n.map(e)), null);
        }
        negate() {
          if (!this.negated) {
            const e = [];
            for (const n of this.expr) e.push(n.negate());
            this.negated = Kyr.create(e, this, !0);
          }
          return this.negated;
        }
      }, Kyr = class Yan {
        constructor(e, n) {
          this.expr = e, this.negated = n, this.type = 9;
        }
        static create(e, n, i) {
          return Yan._normalizeArr(e, n, i);
        }
        cmp(e) {
          if (e.type !== this.type) return this.type - e.type;
          if (this.expr.length < e.expr.length) return -1;
          if (this.expr.length > e.expr.length) return 1;
          for (let n = 0, i = this.expr.length; n < i; n++) {
            const r = $ei(this.expr[n], e.expr[n]);
            if (r !== 0) return r;
          }
          return 0;
        }
        equals(e) {
          if (e.type === this.type) {
            if (this.expr.length !== e.expr.length) return !1;
            for (let n = 0, i = this.expr.length; n < i; n++) if (!this.expr[n].equals(e.expr[n])) return !1;
            return !0;
          }
          return !1;
        }
        substituteConstants() {
          const e = Qfd(this.expr);
          return e === this.expr ? this : Yan.create(e, this.negated, !1);
        }
        evaluate(e) {
          for (let n = 0, i = this.expr.length; n < i; n++) if (this.expr[n].evaluate(e)) return !0;
          return !1;
        }
        static _normalizeArr(e, n, i) {
          let r = [],
            s = !1;
          if (e) {
            for (let o = 0, a = e.length; o < a; o++) {
              const l = e[o];
              if (l) {
                if (l.type === 0) {
                  s = !0;
                  continue;
                }
                if (l.type === 1) return Fde.INSTANCE;
                if (l.type === 9) {
                  r = r.concat(l.expr);
                  continue;
                }
                r.push(l);
              }
            }
            if (r.length === 0 && s) return xte.INSTANCE;
            r.sort($ei);
          }
          if (r.length !== 0) {
            if (r.length === 1) return r[0];
            for (let o = 1; o < r.length; o++) r[o - 1].equals(r[o]) && (r.splice(o, 1), o--);
            if (r.length === 1) return r[0];
            if (i) {
              for (let o = 0; o < r.length; o++) for (let a = o + 1; a < r.length; a++) if (r[o].negate().equals(r[a])) return Fde.INSTANCE;
              if (r.length === 1) return r[0];
            }
            return new Yan(r, n);
          }
        }
        serialize() {
          return this.expr.map(e => e.serialize()).join(" || ");
        }
        keys() {
          const e = [];
          for (const n of this.expr) e.push(...n.keys());
          return e;
        }
        map(e) {
          return new Yan(this.expr.map(n => n.map(e)), null);
        }
        negate() {
          if (!this.negated) {
            const e = [];
            for (const n of this.expr) e.push(n.negate());
            for (; e.length > 1;) {
              const n = e.shift(),
                i = e.shift(),
                r = [];
              for (const s of Jfd(n)) for (const o of Jfd(i)) r.push(MDo.create([s, o], null, !1));
              e.unshift(Yan.create(r, null, !1));
            }
            this.negated = Yan.create(e, this, !0);
          }
          return this.negated;
        }
      }, DDo = class $ro extends amn {
        static all() {
          return $ro._info.values();
        }
        constructor(e, n, i) {
          super(e, null), this._defaultValue = n, typeof i == "object" ? $ro._info.push({
            ...i,
            key: e
          }) : i !== !0 && $ro._info.push({
            key: e,
            description: i,
            type: n != null ? typeof n : void 0
          });
        }
        bindTo(e) {
          return e.createKey(this.key, this._defaultValue);
        }
        getValue(e) {
          return e.getContextKeyValue(this.key);
        }
        toNegated() {
          return this.negate();
        }
        isEqualTo(e) {
          return p9t.create(this.key, e);
        }
        notEqualsTo(e) {
          return Wyr.create(this.key, e);
        }
        greater(e) {
          return Hei.create(this.key, e);
        }
      }, DDo._info = [], pn = DDo, Dr = Qn("contextKeyService");
    }
  });
function Yyr(t) {
  return ZR(t);
}
function NDo(t, e) {
  return t !== 0 && t <= e;
}
function dgd(t, e, n) {
  switch (e) {
    case 1:
      t.trace(n);
      break;
    case 2:
      t.debug(n);
      break;
    case 3:
      t.info(n);
      break;
    case 4:
      t.warn(n);
      break;
    case 5:
      t.error(n);
      break;
    case 0:
      break;
    default:
      throw new Error(`Invalid log level ${e}`);
  }
}
function cmn(t, e = !1) {
  let n = "";
  for (let i = 0; i < t.length; i++) {
    let r = t[i];
    if (r instanceof Error && (r = Gg(r, e)), typeof r == "object") try {
      r = JSON.stringify(r);
    } catch {}
    n += (i > 0 ? " " : "") + r;
  }
  return n;
}
function hgd(t) {
  if (t.verbose) return 1;
  if (typeof t.logLevel == "string") {
    const e = Wei(t.logLevel.toLowerCase());
    if (e !== void 0) return e;
  }
  return Gei;
}