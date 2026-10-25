var s0 = Fu,
  Xe = class {
    static false() {
      return st.INSTANCE;
    }
    static true() {
      return ft.INSTANCE;
    }
    static has(e) {
      return Jr.create(e);
    }
    static equals(e, t) {
      return Fo.create(e, t);
    }
    static notEquals(e, t) {
      return Mo.create(e, t);
    }
    static regex(e, t) {
      return Bo.create(e, t);
    }
    static in(e, t) {
      return Mu.create(e, t);
    }
    static notIn(e, t) {
      return Vu.create(e, t);
    }
    static not(e) {
      return Yr.create(e);
    }
    static and(...e) {
      return $u.create(e, null, !0);
    }
    static or(...e) {
      return qo.create(e, null, !0);
    }
    static greater(e, t) {
      return un.create(e, t);
    }
    static greaterEquals(e, t) {
      return Vo.create(e, t);
    }
    static smaller(e, t) {
      return Wo.create(e, t);
    }
    static smallerEquals(e, t) {
      return $o.create(e, t);
    }
    static function(e, t) {
      return Oo.create(e, t);
    }
    static deserialize(e) {
      return e == null ? void 0 : this._parser.parse(e);
    }
  };
Xe._parser = new s0({
  regexParsingWithErrorRecovery: !1
});
function Qr(e, t) {
  return e.cmp(t);
}
var Oo = class Vn {
    constructor(t, i) {
      this.type = 16, this.id = t, this.fn = i;
    }
    static create(t, i) {
      return Hg(t, i), new Vn(t, i);
    }
    static createWithoutRegistration(t, i) {
      return new Vn(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : zo(this.id, t.id);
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
      return Vn.createWithoutRegistration(`!${this.id}`, () => !this.fn());
    }
  },
  Uo = class {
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
      return ft.INSTANCE;
    }
  };
Uo.INSTANCE = new Uo();
var st = Uo,
  No = class {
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
      return st.INSTANCE;
    }
  };
No.INSTANCE = new No();
var ft = No,
  Jr = class Zf {
    constructor(t, i) {
      this.key = t, this.negated = i, this.type = 2;
    }
    static create(t, i = null) {
      const r = We.get(t);
      return typeof r == "boolean" ? r ? ft.INSTANCE : st.INSTANCE : new Zf(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : zo(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = We.get(this.key);
      return typeof t == "boolean" ? t ? ft.INSTANCE : st.INSTANCE : this;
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
      return this.negated || (this.negated = Yr.create(this.key, this)), this.negated;
    }
  },
  Fo = class ed {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 4;
    }
    static create(t, i, r = null) {
      if (typeof i == "boolean") return i ? Jr.create(t, r) : Yr.create(t, r);
      const s = We.get(t);
      return typeof s == "boolean" ? i === (s ? "true" : "false") ? ft.INSTANCE : st.INSTANCE : new ed(t, i, r);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ui(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = We.get(this.key);
      if (typeof t == "boolean") {
        const i = t ? "true" : "false";
        return this.value === i ? ft.INSTANCE : st.INSTANCE;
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
      return this.negated || (this.negated = Mo.create(this.key, this.value, this)), this.negated;
    }
  },
  Mu = class td {
    constructor(t, i) {
      this.key = t, this.valueKey = i, this.type = 10, this.negated = null;
    }
    static create(t, i) {
      return new td(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ui(this.key, this.valueKey, t.key, t.valueKey);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.valueKey === t.valueKey : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      const i = t.getValue(this.valueKey),
        r = t.getValue(this.key);
      return Array.isArray(i) ? i.includes(r) : typeof r == "string" && typeof i == "object" && i !== null ? Xg.call(i, r) : !1;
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
      return this.negated || (this.negated = Vu.create(this.key, this.valueKey)), this.negated;
    }
  },
  Vu = class id {
    constructor(t, i) {
      this.key = t, this.valueKey = i, this.type = 11, this._negated = Mu.create(t, i);
    }
    static create(t, i) {
      return new id(t, i);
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
  Mo = class rd {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 5;
    }
    static create(t, i, r = null) {
      if (typeof i == "boolean") return i ? Yr.create(t, r) : Jr.create(t, r);
      const s = We.get(t);
      return typeof s == "boolean" ? i === (s ? "true" : "false") ? st.INSTANCE : ft.INSTANCE : new rd(t, i, r);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ui(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = We.get(this.key);
      if (typeof t == "boolean") {
        const i = t ? "true" : "false";
        return this.value === i ? st.INSTANCE : ft.INSTANCE;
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
      return this.negated || (this.negated = Fo.create(this.key, this.value, this)), this.negated;
    }
  },
  Yr = class sd {
    constructor(t, i) {
      this.key = t, this.negated = i, this.type = 3;
    }
    static create(t, i = null) {
      const r = We.get(t);
      return typeof r == "boolean" ? r ? st.INSTANCE : ft.INSTANCE : new sd(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : zo(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = We.get(this.key);
      return typeof t == "boolean" ? t ? st.INSTANCE : ft.INSTANCE : this;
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
      return this.negated || (this.negated = Jr.create(this.key, this)), this.negated;
    }
  };
function cn(e, t) {
  if (typeof e == "string") {
    const i = parseFloat(e);
    isNaN(i) || (e = i);
  }
  return typeof e == "string" || typeof e == "number" ? t(e) : st.INSTANCE;
}
var un = class nd {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 12;
    }
    static create(t, i, r = null) {
      return cn(i, s => new nd(t, s, r));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ui(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = $o.create(this.key, this.value, this)), this.negated;
    }
  },
  Vo = class od {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 13;
    }
    static create(t, i, r = null) {
      return cn(i, s => new od(t, s, r));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ui(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Wo.create(this.key, this.value, this)), this.negated;
    }
  },
  Wo = class ad {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 14;
    }
    static create(t, i, r = null) {
      return cn(i, s => new ad(t, s, r));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ui(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Vo.create(this.key, this.value, this)), this.negated;
    }
  },
  $o = class ld {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 15;
    }
    static create(t, i, r = null) {
      return cn(i, s => new ld(t, s, r));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Ui(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = un.create(this.key, this.value, this)), this.negated;
    }
  },
  Bo = class cd {
    constructor(t, i) {
      this.key = t, this.regexp = i, this.type = 7, this.negated = null;
    }
    static create(t, i) {
      return new cd(t, i);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.key < t.key) return -1;
      if (this.key > t.key) return 1;
      const i = this.regexp ? this.regexp.source : "",
        r = t.regexp ? t.regexp.source : "";
      return i < r ? -1 : i > r ? 1 : 0;
    }
    equals(t) {
      if (t.type === this.type) {
        const i = this.regexp ? this.regexp.source : "",
          r = t.regexp ? t.regexp.source : "";
        return this.key === t.key && i === r;
      }
      return !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      const i = t.getValue(this.key);
      return this.regexp ? this.regexp.test(i) : !1;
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
      return this.negated || (this.negated = n0.create(this)), this.negated;
    }
  },
  n0 = class Dl {
    constructor(t) {
      this._actual = t, this.type = 8;
    }
    static create(t) {
      return new Dl(t);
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
      return new Dl(this._actual.map(t));
    }
    negate() {
      return this._actual;
    }
  };
function Wu(e) {
  let t = null;
  for (let i = 0, r = e.length; i < r; i++) {
    const s = e[i].substituteConstants();
    if (e[i] !== s && t === null) {
      t = [];
      for (let n = 0; n < i; n++) t[n] = e[n];
    }
    t !== null && (t[i] = s);
  }
  return t === null ? e : t;
}
var $u = class xr {
    constructor(t, i) {
      this.expr = t, this.negated = i, this.type = 6;
    }
    static create(t, i, r) {
      return xr._normalizeArr(t, i, r);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let i = 0, r = this.expr.length; i < r; i++) {
        const s = Qr(this.expr[i], t.expr[i]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let i = 0, r = this.expr.length; i < r; i++) if (!this.expr[i].equals(t.expr[i])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = Wu(this.expr);
      return t === this.expr ? this : xr.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let i = 0, r = this.expr.length; i < r; i++) if (!this.expr[i].evaluate(t)) return !1;
      return !0;
    }
    static _normalizeArr(t, i, r) {
      const s = [];
      let n = !1;
      for (const o of t) if (o) {
        if (o.type === 1) {
          n = !0;
          continue;
        }
        if (o.type === 0) return st.INSTANCE;
        if (o.type === 6) {
          s.push(...o.expr);
          continue;
        }
        s.push(o);
      }
      if (s.length === 0 && n) return ft.INSTANCE;
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        s.sort(Qr);
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        for (; s.length > 1;) {
          const o = s[s.length - 1];
          if (o.type !== 9) break;
          s.pop();
          const a = s.pop(),
            l = s.length === 0,
            c = qo.create(o.expr.map(h => xr.create([h, a], null, r)), null, l);
          c && (s.push(c), s.sort(Qr));
        }
        if (s.length === 1) return s[0];
        if (r) {
          for (let o = 0; o < s.length; o++) for (let a = o + 1; a < s.length; a++) if (s[o].negate().equals(s[a])) return st.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new xr(s, i);
      }
    }
    serialize() {
      return this.expr.map(t => t.serialize()).join(" && ");
    }
    keys() {
      const t = [];
      for (const i of this.expr) t.push(...i.keys());
      return t;
    }
    map(t) {
      return new xr(this.expr.map(i => i.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const i of this.expr) t.push(i.negate());
        this.negated = qo.create(t, this, !0);
      }
      return this.negated;
    }
  },
  qo = class Ki {
    constructor(t, i) {
      this.expr = t, this.negated = i, this.type = 9;
    }
    static create(t, i, r) {
      return Ki._normalizeArr(t, i, r);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let i = 0, r = this.expr.length; i < r; i++) {
        const s = Qr(this.expr[i], t.expr[i]);
        if (s !== 0) return s;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let i = 0, r = this.expr.length; i < r; i++) if (!this.expr[i].equals(t.expr[i])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = Wu(this.expr);
      return t === this.expr ? this : Ki.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let i = 0, r = this.expr.length; i < r; i++) if (this.expr[i].evaluate(t)) return !0;
      return !1;
    }
    static _normalizeArr(t, i, r) {
      let s = [],
        n = !1;
      if (t) {
        for (let o = 0, a = t.length; o < a; o++) {
          const l = t[o];
          if (l) {
            if (l.type === 0) {
              n = !0;
              continue;
            }
            if (l.type === 1) return ft.INSTANCE;
            if (l.type === 9) {
              s = s.concat(l.expr);
              continue;
            }
            s.push(l);
          }
        }
        if (s.length === 0 && n) return st.INSTANCE;
        s.sort(Qr);
      }
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        if (r) {
          for (let o = 0; o < s.length; o++) for (let a = o + 1; a < s.length; a++) if (s[o].negate().equals(s[a])) return ft.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new Ki(s, i);
      }
    }
    serialize() {
      return this.expr.map(t => t.serialize()).join(" || ");
    }
    keys() {
      const t = [];
      for (const i of this.expr) t.push(...i.keys());
      return t;
    }
    map(t) {
      return new Ki(this.expr.map(i => i.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const i of this.expr) t.push(i.negate());
        for (; t.length > 1;) {
          const i = t.shift(),
            r = t.shift(),
            s = [];
          for (const n of qu(i)) for (const o of qu(r)) s.push($u.create([n, o], null, !1));
          t.unshift(Ki.create(s, null, !1));
        }
        this.negated = Ki.create(t, this, !0);
      }
      return this.negated;
    }
  },
  Bu = class Wn extends Jr {
    static all() {
      return Wn._info.values();
    }
    constructor(t, i, r) {
      super(t, null), this._defaultValue = i, typeof r == "object" ? Wn._info.push({
        ...r,
        key: t
      }) : r !== !0 && Wn._info.push({
        key: t,
        description: r,
        type: i != null ? typeof i : void 0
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
      return Fo.create(this.key, t);
    }
    notEqualsTo(t) {
      return Mo.create(this.key, t);
    }
    greater(t) {
      return un.create(this.key, t);
    }
  };
Bu._info = [];
var o0 = Bu,
  bw = ue("contextKeyService");
function zo(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function Ui(e, t, i, r) {
  return e < i ? -1 : e > i ? 1 : t < r ? -1 : t > r ? 1 : 0;
}
function qu(e) {
  return e.type === 9 ? e.expr : [e];
}
var pe = ue("logService"),
  a0 = ue("loggerService"),
  Se = (e => (e[e.Off = 0] = "Off", e[e.Trace = 1] = "Trace", e[e.Debug = 2] = "Debug", e[e.Info = 3] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 5] = "Error", e))(Se || {}),
  Go = 3;
function l0(e, t) {
  return e !== 0 && e <= t;
}
function ur(e, t = !1) {
  let i = "";
  for (let r = 0; r < e.length; r++) {
    let s = e[r];
    if (s instanceof Error && (s = Ci(s, t)), typeof s == "object") try {
      s = JSON.stringify(s);
    } catch {}
    i += (r > 0 ? " " : "") + s;
  }
  return i;
}
var Ko = class extends Q {
    constructor() {
      super(...arguments), this.level = Go, this._onDidChangeLogLevel = this._register(new M()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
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
      return l0(this.level, e);
    }
    canLog(e) {
      return this._store.isDisposed ? !1 : this.checkLogLevel(e);
    }
  },
  c0 = class extends Ko {
    constructor(e) {
      super(), this.logAlways = e;
    }
    checkLogLevel(e) {
      return this.logAlways || super.checkLogLevel(e);
    }
    trace(e, ...t) {
      this.canLog(1) && this.log(1, ur([e, ...t], !0));
    }
    debug(e, ...t) {
      this.canLog(2) && this.log(2, ur([e, ...t]));
    }
    info(e, ...t) {
      this.canLog(3) && this.log(3, ur([e, ...t]));
    }
    warn(e, ...t) {
      this.canLog(4) && this.log(4, ur([e, ...t]));
    }
    error(e, ...t) {
      if (this.canLog(5)) if (e instanceof Error) {
        const i = Array.prototype.slice.call(arguments);
        i[0] = e.stack, this.log(5, ur(i));
      } else this.log(5, ur([e, ...t]));
    }
    flush() {}
  },
  Ni = class extends Ko {
    constructor(e = Go, t = !0) {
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
  u0 = class extends Ko {
    constructor(e) {
      super(), this.loggers = e, e.length && this.setLevel(e[0].getLevel());
    }
    setLevel(e) {
      for (const t of this.loggers) t.setLevel(e);
      super.setLevel(e);
    }
    trace(e, ...t) {
      for (const i of this.loggers) i.trace(e, ...t);
    }
    debug(e, ...t) {
      for (const i of this.loggers) i.debug(e, ...t);
    }
    info(e, ...t) {
      for (const i of this.loggers) i.info(e, ...t);
    }
    warn(e, ...t) {
      for (const i of this.loggers) i.warn(e, ...t);
    }
    error(e, ...t) {
      for (const i of this.loggers) i.error(e, ...t);
    }
    flush() {
      for (const e of this.loggers) e.flush();
    }
    dispose() {
      for (const e of this.loggers) e.dispose();
      super.dispose();
    }
  },
  h0 = class extends Q {
    constructor(e, t, i) {
      if (super(), this.logLevel = e, this.logsHome = t, this._loggers = new Ye(), this._onDidChangeLoggers = this._register(new M()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new M()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new M()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, i) for (const r of i) this._loggers.set(r.resource, {
        logger: void 0,
        info: r
      });
    }
    getLoggerEntry(e) {
      return Te(e) ? [...this._loggers.values()].find(t => t.info.id === e) : this._loggers.get(e);
    }
    getLogger(e) {
      return this.getLoggerEntry(e)?.logger;
    }
    createLogger(e, t) {
      const i = this.toResource(e),
        r = Te(e) ? e : t?.id ?? cr(i.toString()).toString(16);
      let s = this._loggers.get(i)?.logger;
      const n = t?.logLevel === "always" ? 1 : t?.logLevel;
      s || (s = this.doCreateLogger(i, n ?? this.getLogLevel(i) ?? this.logLevel, {
        ...t,
        id: r
      }));
      const o = {
        logger: s,
        info: {
          resource: i,
          id: r,
          logLevel: n,
          name: t?.name,
          hidden: t?.hidden,
          group: t?.group,
          extensionId: t?.extensionId,
          workspaceId: t?.workspaceId,
          when: t?.when
        }
      };
      return this.registerLogger(o.info), this._loggers.set(i, o), s;
    }
    toResource(e) {
      return Te(e) ? z(this.logsHome, `${e}.log`) : e;
    }
    setLogLevel(e, t) {
      if (k.isUri(e)) {
        const i = e,
          r = t,
          s = this._loggers.get(i);
        s && r !== s.info.logLevel && (s.info.logLevel = r === this.logLevel ? void 0 : r, s.logger?.setLevel(r), this._loggers.set(s.info.resource, s), this._onDidChangeLogLevel.fire([i, r]));
      } else {
        this.logLevel = e;
        for (const [i, r] of this._loggers.entries()) this._loggers.get(i)?.info.logLevel === void 0 && r.logger?.setLevel(this.logLevel);
        this._onDidChangeLogLevel.fire(this.logLevel);
      }
    }
    setVisibility(e, t) {
      const i = this.getLoggerEntry(e);
      i && t !== !i.info.hidden && (i.info.hidden = !t, this._loggers.set(i.info.resource, i), this._onDidChangeVisibility.fire([i.info.resource, t]));
    }
    getLogLevel(e) {
      let t;
      return e && (t = this._loggers.get(e)?.info.logLevel), t ?? this.logLevel;
    }
    registerLogger(e) {
      const t = this._loggers.get(e.resource);
      t ? t.info.hidden !== e.hidden && this.setVisibility(e.resource, !e.hidden) : (this._loggers.set(e.resource, {
        info: e,
        logger: void 0
      }), this._onDidChangeLoggers.fire({
        added: [e],
        removed: []
      }));
    }
    deregisterLogger(e) {
      const t = this.toResource(e),
        i = this._loggers.get(t);
      i && (i.logger && i.logger.dispose(), this._loggers.delete(t), this._onDidChangeLoggers.fire({
        added: [],
        removed: [i.info]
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
  },
  f0 = class {
    constructor() {
      this._isDisposed = !1, this.onDidChangeLogLevel = new M().event;
    }
    get isDisposed() {
      return this._isDisposed;
    }
    setLevel(e) {}
    getLevel() {
      return 3;
    }
    trace(e, ...t) {}
    debug(e, ...t) {}
    info(e, ...t) {}
    warn(e, ...t) {}
    error(e, ...t) {}
    critical(e, ...t) {}
    dispose() {
      this._isDisposed = !0;
    }
    flush() {}
  },
  d0 = class extends f0 {
    get vscodeService() {
      return this;
    }
  };
function p0(e) {
  if (e.verbose) return 1;
  if (typeof e.logLevel == "string") {
    const t = m0(e.logLevel.toLowerCase());
    if (t !== void 0) return t;
  }
  return Go;
}
function g0(e) {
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
function m0(e) {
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
var xw = new o0("logLevel", g0(3));
b();