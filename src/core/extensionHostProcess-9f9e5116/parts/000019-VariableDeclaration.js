var l8 = i8,
  za = class {
    static false() {
      return It.INSTANCE;
    }
    static true() {
      return zt.INSTANCE;
    }
    static has(e) {
      return Jp.create(e);
    }
    static equals(e, n) {
      return kM.create(e, n);
    }
    static notEquals(e, n) {
      return vM.create(e, n);
    }
    static regex(e, n) {
      return RM.create(e, n);
    }
    static in(e, n) {
      return m8.create(e, n);
    }
    static notIn(e, n) {
      return c8.create(e, n);
    }
    static not(e) {
      return Qp.create(e);
    }
    static and(...e) {
      return u8.create(e, null, !0);
    }
    static or(...e) {
      return SM.create(e, null, !0);
    }
    static greater(e, n) {
      return hf.create(e, n);
    }
    static greaterEquals(e, n) {
      return hM.create(e, n);
    }
    static smaller(e, n) {
      return fM.create(e, n);
    }
    static smallerEquals(e, n) {
      return EM.create(e, n);
    }
    static function(e, n) {
      return _M.create(e, n);
    }
    static deserialize(e) {
      return e == null ? void 0 : this._parser.parse(e);
    }
  };
za._parser = new l8({
  regexParsingWithErrorRecovery: !1
});
function SCe(e) {
  const n = new l8({
    regexParsingWithErrorRecovery: !1
  });
  return e.map(a => (n.parse(a), n.lexingErrors.length > 0 ? n.lexingErrors.map(r => ({
    errorMessage: r.additionalInfo ? h(1827, null, r.additionalInfo) : h(1828, null),
    offset: r.offset,
    length: r.lexeme.length
  })) : n.parsingErrors.length > 0 ? n.parsingErrors.map(r => ({
    errorMessage: r.additionalInfo ? `${r.message}. ${r.additionalInfo}` : r.message,
    offset: r.offset,
    length: r.lexeme.length
  })) : []));
}
function Xp(e, n) {
  return e.cmp(n);
}
var _M = class HI {
    constructor(n, a) {
      this.type = 16, this.id = n, this.fn = a;
    }
    static create(n, a) {
      return pCe(n, a), new HI(n, a);
    }
    static createWithoutRegistration(n, a) {
      return new HI(n, a);
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : yM(this.id, n.id);
    }
    equals(n) {
      return n.type === this.type && this.id === n.id;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return this.fn();
    }
    serialize() {
      return `@${this.id}`;
    }
    keys() {
      return [];
    }
    map(n) {
      return this;
    }
    negate() {
      return HI.createWithoutRegistration(`!${this.id}`, () => !this.fn());
    }
  },
  TM = class {
    constructor() {
      this.type = 0;
    }
    cmp(n) {
      return this.type - n.type;
    }
    equals(n) {
      return n.type === this.type;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return !1;
    }
    serialize() {
      return "false";
    }
    keys() {
      return [];
    }
    map(n) {
      return this;
    }
    negate() {
      return zt.INSTANCE;
    }
  };
TM.INSTANCE = new TM();
var It = TM,
  gM = class {
    constructor() {
      this.type = 1;
    }
    cmp(n) {
      return this.type - n.type;
    }
    equals(n) {
      return n.type === this.type;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return !0;
    }
    serialize() {
      return "true";
    }
    keys() {
      return [];
    }
    map(n) {
      return this;
    }
    negate() {
      return It.INSTANCE;
    }
  };
gM.INSTANCE = new gM();
var zt = gM,
  Jp = class c_e {
    constructor(n, a) {
      this.key = n, this.negated = a, this.type = 2;
    }
    static create(n, a = null) {
      const r = Ha.get(n);
      return typeof r == "boolean" ? r ? zt.INSTANCE : It.INSTANCE : new c_e(n, a);
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : yM(this.key, n.key);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key : !1;
    }
    substituteConstants() {
      const n = Ha.get(this.key);
      return typeof n == "boolean" ? n ? zt.INSTANCE : It.INSTANCE : this;
    }
    evaluate(n) {
      return !!n.getValue(this.key);
    }
    serialize() {
      return this.key;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapDefined(this.key);
    }
    negate() {
      return this.negated || (this.negated = Qp.create(this.key, this)), this.negated;
    }
  },
  kM = class d_e {
    constructor(n, a, r) {
      this.key = n, this.value = a, this.negated = r, this.type = 4;
    }
    static create(n, a, r = null) {
      if (typeof a == "boolean") return a ? Jp.create(n, r) : Qp.create(n, r);
      const s = Ha.get(n);
      return typeof s == "boolean" ? a === (s ? "true" : "false") ? zt.INSTANCE : It.INSTANCE : new d_e(n, a, r);
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : zl(this.key, this.value, n.key, n.value);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key && this.value === n.value : !1;
    }
    substituteConstants() {
      const n = Ha.get(this.key);
      if (typeof n == "boolean") {
        const a = n ? "true" : "false";
        return this.value === a ? zt.INSTANCE : It.INSTANCE;
      }
      return this;
    }
    evaluate(n) {
      return n.getValue(this.key) == this.value;
    }
    serialize() {
      return `${this.key} == '${this.value}'`;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = vM.create(this.key, this.value, this)), this.negated;
    }
  },
  m8 = class u_e {
    constructor(n, a) {
      this.key = n, this.valueKey = a, this.type = 10, this.negated = null;
    }
    static create(n, a) {
      return new u_e(n, a);
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : zl(this.key, this.valueKey, n.key, n.valueKey);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key && this.valueKey === n.valueKey : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      const a = n.getValue(this.valueKey),
        r = n.getValue(this.key);
      return Array.isArray(a) ? a.includes(r) : typeof r == "string" && typeof a == "object" && a !== null ? _Ce.call(a, r) : !1;
    }
    serialize() {
      return `${this.key} in '${this.valueKey}'`;
    }
    keys() {
      return [this.key, this.valueKey];
    }
    map(n) {
      return n.mapIn(this.key, this.valueKey);
    }
    negate() {
      return this.negated || (this.negated = c8.create(this.key, this.valueKey)), this.negated;
    }
  },
  c8 = class p_e {
    constructor(n, a) {
      this.key = n, this.valueKey = a, this.type = 11, this._negated = m8.create(n, a);
    }
    static create(n, a) {
      return new p_e(n, a);
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : this._negated.cmp(n._negated);
    }
    equals(n) {
      return n.type === this.type ? this._negated.equals(n._negated) : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return !this._negated.evaluate(n);
    }
    serialize() {
      return `${this.key} not in '${this.valueKey}'`;
    }
    keys() {
      return this._negated.keys();
    }
    map(n) {
      return n.mapNotIn(this.key, this.valueKey);
    }
    negate() {
      return this._negated;
    }
  },
  vM = class __e {
    constructor(n, a, r) {
      this.key = n, this.value = a, this.negated = r, this.type = 5;
    }
    static create(n, a, r = null) {
      if (typeof a == "boolean") return a ? Qp.create(n, r) : Jp.create(n, r);
      const s = Ha.get(n);
      return typeof s == "boolean" ? a === (s ? "true" : "false") ? It.INSTANCE : zt.INSTANCE : new __e(n, a, r);
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : zl(this.key, this.value, n.key, n.value);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key && this.value === n.value : !1;
    }
    substituteConstants() {
      const n = Ha.get(this.key);
      if (typeof n == "boolean") {
        const a = n ? "true" : "false";
        return this.value === a ? It.INSTANCE : zt.INSTANCE;
      }
      return this;
    }
    evaluate(n) {
      return n.getValue(this.key) != this.value;
    }
    serialize() {
      return `${this.key} != '${this.value}'`;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapNotEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = kM.create(this.key, this.value, this)), this.negated;
    }
  },
  Qp = class T_e {
    constructor(n, a) {
      this.key = n, this.negated = a, this.type = 3;
    }
    static create(n, a = null) {
      const r = Ha.get(n);
      return typeof r == "boolean" ? r ? It.INSTANCE : zt.INSTANCE : new T_e(n, a);
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : yM(this.key, n.key);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key : !1;
    }
    substituteConstants() {
      const n = Ha.get(this.key);
      return typeof n == "boolean" ? n ? It.INSTANCE : zt.INSTANCE : this;
    }
    evaluate(n) {
      return !n.getValue(this.key);
    }
    serialize() {
      return `!${this.key}`;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapNot(this.key);
    }
    negate() {
      return this.negated || (this.negated = Jp.create(this.key, this)), this.negated;
    }
  };
function vf(e, n) {
  if (typeof e == "string") {
    const a = parseFloat(e);
    isNaN(a) || (e = a);
  }
  return typeof e == "string" || typeof e == "number" ? n(e) : It.INSTANCE;
}
var hf = class g_e {
    constructor(n, a, r) {
      this.key = n, this.value = a, this.negated = r, this.type = 12;
    }
    static create(n, a, r = null) {
      return vf(a, s => new g_e(n, s, r));
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : zl(this.key, this.value, n.key, n.value);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key && this.value === n.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return typeof this.value == "string" ? !1 : parseFloat(n.getValue(this.key)) > this.value;
    }
    serialize() {
      return `${this.key} > ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapGreater(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = EM.create(this.key, this.value, this)), this.negated;
    }
  },
  hM = class k_e {
    constructor(n, a, r) {
      this.key = n, this.value = a, this.negated = r, this.type = 13;
    }
    static create(n, a, r = null) {
      return vf(a, s => new k_e(n, s, r));
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : zl(this.key, this.value, n.key, n.value);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key && this.value === n.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return typeof this.value == "string" ? !1 : parseFloat(n.getValue(this.key)) >= this.value;
    }
    serialize() {
      return `${this.key} >= ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapGreaterEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = fM.create(this.key, this.value, this)), this.negated;
    }
  },
  fM = class v_e {
    constructor(n, a, r) {
      this.key = n, this.value = a, this.negated = r, this.type = 14;
    }
    static create(n, a, r = null) {
      return vf(a, s => new v_e(n, s, r));
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : zl(this.key, this.value, n.key, n.value);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key && this.value === n.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return typeof this.value == "string" ? !1 : parseFloat(n.getValue(this.key)) < this.value;
    }
    serialize() {
      return `${this.key} < ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapSmaller(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = hM.create(this.key, this.value, this)), this.negated;
    }
  },
  EM = class h_e {
    constructor(n, a, r) {
      this.key = n, this.value = a, this.negated = r, this.type = 15;
    }
    static create(n, a, r = null) {
      return vf(a, s => new h_e(n, s, r));
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : zl(this.key, this.value, n.key, n.value);
    }
    equals(n) {
      return n.type === this.type ? this.key === n.key && this.value === n.value : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return typeof this.value == "string" ? !1 : parseFloat(n.getValue(this.key)) <= this.value;
    }
    serialize() {
      return `${this.key} <= ${this.value}`;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapSmallerEquals(this.key, this.value);
    }
    negate() {
      return this.negated || (this.negated = hf.create(this.key, this.value, this)), this.negated;
    }
  },
  RM = class f_e {
    constructor(n, a) {
      this.key = n, this.regexp = a, this.type = 7, this.negated = null;
    }
    static create(n, a) {
      return new f_e(n, a);
    }
    cmp(n) {
      if (n.type !== this.type) return this.type - n.type;
      if (this.key < n.key) return -1;
      if (this.key > n.key) return 1;
      const a = this.regexp ? this.regexp.source : "",
        r = n.regexp ? n.regexp.source : "";
      return a < r ? -1 : a > r ? 1 : 0;
    }
    equals(n) {
      if (n.type === this.type) {
        const a = this.regexp ? this.regexp.source : "",
          r = n.regexp ? n.regexp.source : "";
        return this.key === n.key && a === r;
      }
      return !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      const a = n.getValue(this.key);
      return this.regexp ? this.regexp.test(a) : !1;
    }
    serialize() {
      const n = this.regexp ? `/${this.regexp.source}/${this.regexp.flags}` : "/invalid/";
      return `${this.key} =~ ${n}`;
    }
    keys() {
      return [this.key];
    }
    map(n) {
      return n.mapRegex(this.key, this.regexp);
    }
    negate() {
      return this.negated || (this.negated = yCe.create(this)), this.negated;
    }
  },
  yCe = class E2 {
    constructor(n) {
      this._actual = n, this.type = 8;
    }
    static create(n) {
      return new E2(n);
    }
    cmp(n) {
      return n.type !== this.type ? this.type - n.type : this._actual.cmp(n._actual);
    }
    equals(n) {
      return n.type === this.type ? this._actual.equals(n._actual) : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(n) {
      return !this._actual.evaluate(n);
    }
    serialize() {
      return `!(${this._actual.serialize()})`;
    }
    keys() {
      return this._actual.keys();
    }
    map(n) {
      return new E2(this._actual.map(n));
    }
    negate() {
      return this._actual;
    }
  };
function d8(e) {
  let n = null;
  for (let a = 0, r = e.length; a < r; a++) {
    const s = e[a].substituteConstants();
    if (e[a] !== s && n === null) {
      n = [];
      for (let o = 0; o < a; o++) n[o] = e[o];
    }
    n !== null && (n[a] = s);
  }
  return n === null ? e : n;
}
var u8 = class tp {
    constructor(n, a) {
      this.expr = n, this.negated = a, this.type = 6;
    }
    static create(n, a, r) {
      return tp._normalizeArr(n, a, r);
    }
    cmp(n) {
      if (n.type !== this.type) return this.type - n.type;
      if (this.expr.length < n.expr.length) return -1;
      if (this.expr.length > n.expr.length) return 1;
      for (let a = 0, r = this.expr.length; a < r; a++) {
        const s = Xp(this.expr[a], n.expr[a]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(n) {
      if (n.type === this.type) {
        if (this.expr.length !== n.expr.length) return !1;
        for (let a = 0, r = this.expr.length; a < r; a++) if (!this.expr[a].equals(n.expr[a])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const n = d8(this.expr);
      return n === this.expr ? this : tp.create(n, this.negated, !1);
    }
    evaluate(n) {
      for (let a = 0, r = this.expr.length; a < r; a++) if (!this.expr[a].evaluate(n)) return !1;
      return !0;
    }
    static _normalizeArr(n, a, r) {
      const s = [];
      let o = !1;
      for (const i of n) if (i) {
        if (i.type === 1) {
          o = !0;
          continue;
        }
        if (i.type === 0) return It.INSTANCE;
        if (i.type === 6) {
          s.push(...i.expr);
          continue;
        }
        s.push(i);
      }
      if (s.length === 0 && o) return zt.INSTANCE;
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        s.sort(Xp);
        for (let i = 1; i < s.length; i++) s[i - 1].equals(s[i]) && (s.splice(i, 1), i--);
        if (s.length === 1) return s[0];
        for (; s.length > 1;) {
          const i = s[s.length - 1];
          if (i.type !== 9) break;
          s.pop();
          const l = s.pop(),
            m = s.length === 0,
            d = SM.create(i.expr.map(u => tp.create([u, l], null, r)), null, m);
          d && (s.push(d), s.sort(Xp));
        }
        if (s.length === 1) return s[0];
        if (r) {
          for (let i = 0; i < s.length; i++) for (let l = i + 1; l < s.length; l++) if (s[i].negate().equals(s[l])) return It.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new tp(s, a);
      }
    }
    serialize() {
      return this.expr.map(n => n.serialize()).join(" && ");
    }
    keys() {
      const n = [];
      for (const a of this.expr) n.push(...a.keys());
      return n;
    }
    map(n) {
      return new tp(this.expr.map(a => a.map(n)), null);
    }
    negate() {
      if (!this.negated) {
        const n = [];
        for (const a of this.expr) n.push(a.negate());
        this.negated = SM.create(n, this, !0);
      }
      return this.negated;
    }
  },
  SM = class gc {
    constructor(n, a) {
      this.expr = n, this.negated = a, this.type = 9;
    }
    static create(n, a, r) {
      return gc._normalizeArr(n, a, r);
    }
    cmp(n) {
      if (n.type !== this.type) return this.type - n.type;
      if (this.expr.length < n.expr.length) return -1;
      if (this.expr.length > n.expr.length) return 1;
      for (let a = 0, r = this.expr.length; a < r; a++) {
        const s = Xp(this.expr[a], n.expr[a]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(n) {
      if (n.type === this.type) {
        if (this.expr.length !== n.expr.length) return !1;
        for (let a = 0, r = this.expr.length; a < r; a++) if (!this.expr[a].equals(n.expr[a])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const n = d8(this.expr);
      return n === this.expr ? this : gc.create(n, this.negated, !1);
    }
    evaluate(n) {
      for (let a = 0, r = this.expr.length; a < r; a++) if (this.expr[a].evaluate(n)) return !0;
      return !1;
    }
    static _normalizeArr(n, a, r) {
      let s = [],
        o = !1;
      if (n) {
        for (let i = 0, l = n.length; i < l; i++) {
          const m = n[i];
          if (m) {
            if (m.type === 0) {
              o = !0;
              continue;
            }
            if (m.type === 1) return zt.INSTANCE;
            if (m.type === 9) {
              s = s.concat(m.expr);
              continue;
            }
            s.push(m);
          }
        }
        if (s.length === 0 && o) return It.INSTANCE;
        s.sort(Xp);
      }
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        for (let i = 1; i < s.length; i++) s[i - 1].equals(s[i]) && (s.splice(i, 1), i--);
        if (s.length === 1) return s[0];
        if (r) {
          for (let i = 0; i < s.length; i++) for (let l = i + 1; l < s.length; l++) if (s[i].negate().equals(s[l])) return zt.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new gc(s, a);
      }
    }
    serialize() {
      return this.expr.map(n => n.serialize()).join(" || ");
    }
    keys() {
      const n = [];
      for (const a of this.expr) n.push(...a.keys());
      return n;
    }
    map(n) {
      return new gc(this.expr.map(a => a.map(n)), null);
    }
    negate() {
      if (!this.negated) {
        const n = [];
        for (const a of this.expr) n.push(a.negate());
        for (; n.length > 1;) {
          const a = n.shift(),
            r = n.shift(),
            s = [];
          for (const o of _8(a)) for (const i of _8(r)) s.push(u8.create([o, i], null, !1));
          n.unshift(gc.create(s, null, !1));
        }
        this.negated = gc.create(n, this, !0);
      }
      return this.negated;
    }
  },
  p8 = class VI extends Jp {
    static all() {
      return VI._info.values();
    }
    constructor(n, a, r) {
      super(n, null), this._defaultValue = a, typeof r == "object" ? VI._info.push({
        ...r,
        key: n
      }) : r !== !0 && VI._info.push({
        key: n,
        description: r,
        type: a != null ? typeof a : void 0
      });
    }
    bindTo(n) {
      return n.createKey(this.key, this._defaultValue);
    }
    getValue(n) {
      return n.getContextKeyValue(this.key);
    }
    toNegated() {
      return this.negate();
    }
    isEqualTo(n) {
      return kM.create(this.key, n);
    }
    notEqualsTo(n) {
      return vM.create(this.key, n);
    }
    greater(n) {
      return hf.create(this.key, n);
    }
  };
p8._info = [];
var ve = p8,
  CCe = _e("contextKeyService");
function yM(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function zl(e, n, a, r) {
  return e < a ? -1 : e > a ? 1 : n < r ? -1 : n > r ? 1 : 0;
}
function _8(e) {
  return e.type === 9 ? e.expr : [e];
}
var en = _e("logService"),
  Zc = _e("loggerService"),
  Xn = (e => (e[e.Off = 0] = "Off", e[e.Trace = 1] = "Trace", e[e.Debug = 2] = "Debug", e[e.Info = 3] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 5] = "Error", e))(Xn || {}),
  ICe = 3;
function ACe(e, n) {
  return e !== 0 && e <= n;
}
function NCe(e, n, a) {
  switch (n) {
    case 1:
      e.trace(a);
      break;
    case 2:
      e.debug(a);
      break;
    case 3:
      e.info(a);
      break;
    case 4:
      e.warn(a);
      break;
    case 5:
      e.error(a);
      break;
    case 0:
      break;
    default:
      throw new Error(`Invalid log level ${n}`);
  }
}
function ed(e, n = !1) {
  let a = "";
  for (let r = 0; r < e.length; r++) {
    let s = e[r];
    if (s instanceof Error && (s = Po(s, n)), typeof s == "object") try {
      s = JSON.stringify(s);
    } catch {}
    a += (r > 0 ? " " : "") + s;
  }
  return a;
}
var T8 = class extends pe {
    constructor() {
      super(...arguments), this.level = ICe, this._onDidChangeLogLevel = this._register(new w()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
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
      return ACe(this.level, e);
    }
    canLog(e) {
      return this._store.isDisposed ? !1 : this.checkLogLevel(e);
    }
  },
  CM = class extends T8 {
    constructor(e) {
      super(), this.logAlways = e;
    }
    checkLogLevel(e) {
      return this.logAlways || super.checkLogLevel(e);
    }
    trace(e, ...n) {
      this.canLog(1) && this.log(1, ed([e, ...n], !0));
    }
    debug(e, ...n) {
      this.canLog(2) && this.log(2, ed([e, ...n]));
    }
    info(e, ...n) {
      this.canLog(3) && this.log(3, ed([e, ...n]));
    }
    warn(e, ...n) {
      this.canLog(4) && this.log(4, ed([e, ...n]));
    }
    error(e, ...n) {
      if (this.canLog(5)) if (e instanceof Error) {
        const a = Array.prototype.slice.call(arguments);
        a[0] = e.stack, this.log(5, ed(a));
      } else this.log(5, ed([e, ...n]));
    }
    flush() {}
  },
  MCe = class extends T8 {
    constructor(e) {
      super(), this.loggers = e, e.length && this.setLevel(e[0].getLevel());
    }
    setLevel(e) {
      for (const n of this.loggers) n.setLevel(e);
      super.setLevel(e);
    }
    trace(e, ...n) {
      for (const a of this.loggers) a.trace(e, ...n);
    }
    debug(e, ...n) {
      for (const a of this.loggers) a.debug(e, ...n);
    }
    info(e, ...n) {
      for (const a of this.loggers) a.info(e, ...n);
    }
    warn(e, ...n) {
      for (const a of this.loggers) a.warn(e, ...n);
    }
    error(e, ...n) {
      for (const a of this.loggers) a.error(e, ...n);
    }
    flush() {
      for (const e of this.loggers) e.flush();
    }
    dispose() {
      for (const e of this.loggers) e.dispose();
      super.dispose();
    }
  },
  OCe = class extends pe {
    constructor(e, n, a) {
      if (super(), this.logLevel = e, this.logsHome = n, this._loggers = new Ua(), this._onDidChangeLoggers = this._register(new w()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new w()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new w()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, a) for (const r of a) this._loggers.set(r.resource, {
        logger: void 0,
        info: r
      });
    }
    getLoggerEntry(e) {
      return Ke(e) ? [...this._loggers.values()].find(n => n.info.id === e) : this._loggers.get(e);
    }
    getLogger(e) {
      return this.getLoggerEntry(e)?.logger;
    }
    createLogger(e, n) {
      const a = this.toResource(e),
        r = Ke(e) ? e : n?.id ?? Mi(a.toString()).toString(16);
      let s = this._loggers.get(a)?.logger;
      const o = n?.logLevel === "always" ? 1 : n?.logLevel;
      s || (s = this.doCreateLogger(a, o ?? this.getLogLevel(a) ?? this.logLevel, {
        ...n,
        id: r
      }));
      const i = {
        logger: s,
        info: {
          resource: a,
          id: r,
          logLevel: o,
          name: n?.name,
          hidden: n?.hidden,
          group: n?.group,
          extensionId: n?.extensionId,
          workspaceId: n?.workspaceId,
          when: n?.when
        }
      };
      return this.registerLogger(i.info), this._loggers.set(a, i), s;
    }
    toResource(e) {
      return Ke(e) ? ea(this.logsHome, `${e}.log`) : e;
    }
    setLogLevel(e, n) {
      if (A.isUri(e)) {
        const a = e,
          r = n,
          s = this._loggers.get(a);
        s && r !== s.info.logLevel && (s.info.logLevel = r === this.logLevel ? void 0 : r, s.logger?.setLevel(r), this._loggers.set(s.info.resource, s), this._onDidChangeLogLevel.fire([a, r]));
      } else {
        this.logLevel = e;
        for (const [a, r] of this._loggers.entries()) this._loggers.get(a)?.info.logLevel === void 0 && r.logger?.setLevel(this.logLevel);
        this._onDidChangeLogLevel.fire(this.logLevel);
      }
    }
    setVisibility(e, n) {
      const a = this.getLoggerEntry(e);
      a && n !== !a.info.hidden && (a.info.hidden = !n, this._loggers.set(a.info.resource, a), this._onDidChangeVisibility.fire([a.info.resource, n]));
    }
    getLogLevel(e) {
      let n;
      return e && (n = this._loggers.get(e)?.info.logLevel), n ?? this.logLevel;
    }
    registerLogger(e) {
      const n = this._loggers.get(e.resource);
      n ? n.info.hidden !== e.hidden && this.setVisibility(e.resource, !e.hidden) : (this._loggers.set(e.resource, {
        info: e,
        logger: void 0
      }), this._onDidChangeLoggers.fire({
        added: [e],
        removed: []
      }));
    }
    deregisterLogger(e) {
      const n = this.toResource(e),
        a = this._loggers.get(n);
      a && (a.logger && a.logger.dispose(), this._loggers.delete(n), this._onDidChangeLoggers.fire({
        added: [],
        removed: [a.info]
      }));
    }
    *getRegisteredLoggers() {
      for (const e of this._loggers.values()) yield e.info;
    }
    getRegisteredLogger(e) {
      return this._loggers.get(e)?.info;
    }
    dispose() {
      this._loggers.forEach(e => e.logger?.dispose()), this._loggers.clear(), super.dispose();
    }
  };
function PCe(e) {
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
function bCe(e) {
  switch (e) {
    case "trace":
      return 1;
    case "debug":
      return 2;
    case "info":
      return 3;
    case "warn":
      return 4;
    case "error":
      return 5;
    case "critical":
      return 5;
    case "off":
      return 0;
  }
}
var Cgt = new ve("logLevel", PCe(3));
T();
var Ir = class {
  constructor(e, n = [], a = !1, r = !1) {
    this.ctor = e, this.staticArguments = n, this.supportsDelayedInstantiation = a, this.supportsLazyInstantiation = r;
  }
};
T();
var g8 = [],
  DCe = new Set();
function $e(e, n, a, r) {
  n instanceof Ir || (n = new Ir(n, [], !!a, a === 2)), g8.push([e, n]), r === 1 && DCe.add(e);
}
function UCe() {
  return g8;
}
T();
var IM = class {
  constructor(...e) {
    this._entries = new Map();
    for (const [n, a] of e) this.set(n, a);
  }
  set(e, n) {
    const a = this._entries.get(e);
    return this._entries.set(e, n), a;
  }
  has(e) {
    return this._entries.has(e);
  }
  get(e) {
    return this._entries.get(e);
  }
};
T(), T();
var ze = _e("IExtHostRpcService"),
  wCe = class {
    constructor(e) {
      this.getProxy = e.getProxy.bind(e), this.set = e.set.bind(e), this.dispose = e.dispose.bind(e), this.assertRegistered = e.assertRegistered.bind(e), this.drain = e.drain.bind(e), this.getDiagnostics = e.getDiagnostics.bind(e);
    }
  };
T(), T();
var AM = Object.freeze({
  create: e => Mc(e.map(n => n.toString())).join(`\r
`),
  split: e => e.split(`\r
`),
  parse: e => AM.split(e).filter(n => !n.startsWith("#"))
});
T(), T(), T(), T();
var Igt = new Uint32Array(10),
  Agt = new Uint8Array([114, 82, 115, 101, 69, 102, 97, 113, 81, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103]),
  Ngt = new Uint16Array([107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]),
  Mgt = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 29809, 116, 84, 100, 119, 99, 122, 120, 118, 103]),
  Ogt = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 69, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 81, 29809, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103, 107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]);
function k8(...e) {
  return function (n, a) {
    for (let r = 0, s = e.length; r < s; r++) {
      const o = e[r](n, a);
      if (o) return o;
    }
    return null;
  };
}
var Pgt = v8.bind(void 0, !1),
  NM = v8.bind(void 0, !0);
function v8(e, n, a) {
  if (!a || a.length < n.length) return null;
  let r;
  return e ? r = XA(a, n) : r = a.indexOf(n) === 0, r ? n.length > 0 ? [{
    start: 0,
    end: n.length
  }] : [] : null;
}
function LCe(e, n) {
  const a = n.toLowerCase().indexOf(e.toLowerCase());
  return a === -1 ? null : [{
    start: a,
    end: a + e.length
  }];
}
function GCe(e, n) {
  return MM(e.toLowerCase(), n.toLowerCase(), 0, 0);
}
function MM(e, n, a, r) {
  if (a === e.length) return [];
  if (r === n.length) return null;
  if (e[a] === n[r]) {
    let s = null;
    return (s = MM(e, n, a + 1, r + 1)) ? f8({
      start: r,
      end: r + 1
    }, s) : null;
  }
  return MM(e, n, a, r + 1);
}
function OM(e) {
  return 97 <= e && e <= 122;
}
function Zp(e) {
  return 65 <= e && e <= 90;
}
function PM(e) {
  return 48 <= e && e <= 57;
}
function xCe(e) {
  return e === 32 || e === 9 || e === 10 || e === 13;
}
var BCe = new Set();
"()[]{}<>`'\"-/;:,.?!".split("").forEach(e => BCe.add(e.charCodeAt(0)));
function h8(e) {
  return OM(e) || Zp(e) || PM(e);
}
function f8(e, n) {
  return n.length === 0 ? n = [e] : e.end === n[0].start ? n[0].start = e.start : n.unshift(e), n;
}
function E8(e, n) {
  for (let a = n; a < e.length; a++) {
    const r = e.charCodeAt(a);
    if (Zp(r) || PM(r) || a > 0 && !h8(e.charCodeAt(a - 1))) return a;
  }
  return e.length;
}
function bM(e, n, a, r) {
  if (a === e.length) return [];
  if (r === n.length) return null;
  if (e[a] !== n[r].toLowerCase()) return null;
  {
    let s = null,
      o = r + 1;
    for (s = bM(e, n, a + 1, r + 1); !s && (o = E8(n, o)) < n.length;) s = bM(e, n, a + 1, o), o++;
    return s === null ? null : f8({
      start: r,
      end: r + 1
    }, s);
  }
}
function FCe(e) {
  let n = 0,
    a = 0,
    r = 0,
    s = 0,
    o = 0;
  for (let u = 0; u < e.length; u++) o = e.charCodeAt(u), Zp(o) && n++, OM(o) && a++, h8(o) && r++, PM(o) && s++;
  const i = n / e.length,
    l = a / e.length,
    m = r / e.length,
    d = s / e.length;
  return {
    upperPercent: i,
    lowerPercent: l,
    alphaPercent: m,
    numericPercent: d
  };
}
function qCe(e) {
  const {
    upperPercent: n,
    lowerPercent: a
  } = e;
  return a === 0 && n > .6;
}
function HCe(e) {
  const {
    upperPercent: n,
    lowerPercent: a,
    alphaPercent: r,
    numericPercent: s
  } = e;
  return a > .2 && n < .8 && r > .6 && s < .2;
}
function VCe(e) {
  let n = 0,
    a = 0,
    r = 0,
    s = 0;
  for (let o = 0; o < e.length; o++) r = e.charCodeAt(o), Zp(r) && n++, OM(r) && a++, xCe(r) && s++;
  return (n === 0 || a === 0) && s === 0 ? e.length <= 30 : n <= 5;
}
function R8(e, n) {
  if (!n || (n = n.trim(), n.length === 0) || !VCe(e)) return null;
  n.length > 60 && (n = n.substring(0, 60));
  const a = FCe(n);
  if (!HCe(a)) {
    if (!qCe(a)) return null;
    n = n.toLowerCase();
  }
  let r = null,
    s = 0;
  for (e = e.toLowerCase(); s < n.length && (r = bM(e, n, 0, s)) === null;) s = E8(n, s + 1);
  return r;
}
var bgt = k8(NM, R8, LCe),
  Dgt = k8(NM, R8, GCe),
  Ugt = new Rp(1e4),
  ff = 128;
function DM() {
  const e = [],
    n = [];
  for (let a = 0; a <= ff; a++) n[a] = 0;
  for (let a = 0; a <= ff; a++) e.push(n.slice(0));
  return e;
}
function S8(e) {
  const n = [];
  for (let a = 0; a <= e; a++) n[a] = 0;
  return n;
}
var wgt = S8(2 * ff),
  Lgt = S8(2 * ff),
  Ggt = DM(),
  xgt = DM(),
  Bgt = DM(),
  y8;
(e => {
  e.Default = [-100, 0];
  function n(a) {
    return !a || a.length === 2 && a[0] === -100 && a[1] === 0;
  }
  e.isDefault = n;
})(y8 || (y8 = {}));
var WCe = class {
  constructor(e, n) {
    this.firstMatchCanBeWeak = e, this.boostFullMatch = n;
  }
};
WCe.default = {
  boostFullMatch: !0,
  firstMatchCanBeWeak: !1
}, T(), T(), T();
var UM = Object.create(null);
function k(e, n) {
  if (Ke(n)) {
    const a = UM[n];
    if (a === void 0) throw new Error(`${e} references an unknown codicon: ${n}`);
    n = a;
  }
  return UM[e] = n, {
    id: e
  };
}
function KCe() {
  return UM;
}
T();