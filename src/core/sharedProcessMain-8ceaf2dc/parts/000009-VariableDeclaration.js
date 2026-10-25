var Pt = Dc,
  Ws = class Av {
    constructor(t, i) {
      this.key = t, this.negated = i, this.type = 2;
    }
    static create(t, i = null) {
      const r = je.get(t);
      return typeof r == "boolean" ? r ? Pt.INSTANCE : mt.INSTANCE : new Av(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : $c(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = je.get(this.key);
      return typeof t == "boolean" ? t ? Pt.INSTANCE : mt.INSTANCE : this;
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
      return this.negated || (this.negated = Vs.create(this.key, this)), this.negated;
    }
  },
  Cc = class Dv {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 4;
    }
    static create(t, i, r = null) {
      if (typeof i == "boolean") return i ? Ws.create(t, r) : Vs.create(t, r);
      const s = je.get(t);
      return typeof s == "boolean" ? i === (s ? "true" : "false") ? Pt.INSTANCE : mt.INSTANCE : new Dv(t, i, r);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : ur(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = je.get(this.key);
      if (typeof t == "boolean") {
        const i = t ? "true" : "false";
        return this.value === i ? Pt.INSTANCE : mt.INSTANCE;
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
      return this.negated || (this.negated = Lc.create(this.key, this.value, this)), this.negated;
    }
  },
  cp = class Cv {
    constructor(t, i) {
      this.key = t, this.valueKey = i, this.type = 10, this.negated = null;
    }
    static create(t, i) {
      return new Cv(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : ur(this.key, this.valueKey, t.key, t.valueKey);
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
      return Array.isArray(i) ? i.includes(r) : typeof r == "string" && typeof i == "object" && i !== null ? R2.call(i, r) : !1;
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
      return this.negated || (this.negated = lp.create(this.key, this.valueKey)), this.negated;
    }
  },
  lp = class Lv {
    constructor(t, i) {
      this.key = t, this.valueKey = i, this.type = 11, this._negated = cp.create(t, i);
    }
    static create(t, i) {
      return new Lv(t, i);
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
  Lc = class Ov {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 5;
    }
    static create(t, i, r = null) {
      if (typeof i == "boolean") return i ? Vs.create(t, r) : Ws.create(t, r);
      const s = je.get(t);
      return typeof s == "boolean" ? i === (s ? "true" : "false") ? mt.INSTANCE : Pt.INSTANCE : new Ov(t, i, r);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : ur(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = je.get(this.key);
      if (typeof t == "boolean") {
        const i = t ? "true" : "false";
        return this.value === i ? mt.INSTANCE : Pt.INSTANCE;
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
      return this.negated || (this.negated = Cc.create(this.key, this.value, this)), this.negated;
    }
  },
  Vs = class Nv {
    constructor(t, i) {
      this.key = t, this.negated = i, this.type = 3;
    }
    static create(t, i = null) {
      const r = je.get(t);
      return typeof r == "boolean" ? r ? mt.INSTANCE : Pt.INSTANCE : new Nv(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : $c(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = je.get(this.key);
      return typeof t == "boolean" ? t ? mt.INSTANCE : Pt.INSTANCE : this;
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
      return this.negated || (this.negated = Ws.create(this.key, this)), this.negated;
    }
  };
function po(e, t) {
  if (typeof e == "string") {
    const i = parseFloat(e);
    isNaN(i) || (e = i);
  }
  return typeof e == "string" || typeof e == "number" ? t(e) : mt.INSTANCE;
}
var go = class Fv {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 12;
    }
    static create(t, i, r = null) {
      return po(i, s => new Fv(t, s, r));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : ur(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Fc.create(this.key, this.value, this)), this.negated;
    }
  },
  Oc = class Mv {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 13;
    }
    static create(t, i, r = null) {
      return po(i, s => new Mv(t, s, r));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : ur(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Nc.create(this.key, this.value, this)), this.negated;
    }
  },
  Nc = class Uv {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 14;
    }
    static create(t, i, r = null) {
      return po(i, s => new Uv(t, s, r));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : ur(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Oc.create(this.key, this.value, this)), this.negated;
    }
  },
  Fc = class $v {
    constructor(t, i, r) {
      this.key = t, this.value = i, this.negated = r, this.type = 15;
    }
    static create(t, i, r = null) {
      return po(i, s => new $v(t, s, r));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : ur(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = go.create(this.key, this.value, this)), this.negated;
    }
  },
  Mc = class Wv {
    constructor(t, i) {
      this.key = t, this.regexp = i, this.type = 7, this.negated = null;
    }
    static create(t, i) {
      return new Wv(t, i);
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
      return this.negated || (this.negated = M2.create(this)), this.negated;
    }
  },
  M2 = class od {
    constructor(t) {
      this._actual = t, this.type = 8;
    }
    static create(t) {
      return new od(t);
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
      return new od(this._actual.map(t));
    }
    negate() {
      return this._actual;
    }
  };
function up(e) {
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
var hp = class fs {
    constructor(t, i) {
      this.expr = t, this.negated = i, this.type = 6;
    }
    static create(t, i, r) {
      return fs._normalizeArr(t, i, r);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let i = 0, r = this.expr.length; i < r; i++) {
        const s = $s(this.expr[i], t.expr[i]);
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
      const t = up(this.expr);
      return t === this.expr ? this : fs.create(t, this.negated, !1);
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
        if (o.type === 0) return mt.INSTANCE;
        if (o.type === 6) {
          s.push(...o.expr);
          continue;
        }
        s.push(o);
      }
      if (s.length === 0 && n) return Pt.INSTANCE;
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        s.sort($s);
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        for (; s.length > 1;) {
          const o = s[s.length - 1];
          if (o.type !== 9) break;
          s.pop();
          const a = s.pop(),
            c = s.length === 0,
            l = Uc.create(o.expr.map(h => fs.create([h, a], null, r)), null, c);
          l && (s.push(l), s.sort($s));
        }
        if (s.length === 1) return s[0];
        if (r) {
          for (let o = 0; o < s.length; o++) for (let a = o + 1; a < s.length; a++) if (s[o].negate().equals(s[a])) return mt.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new fs(s, i);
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
      return new fs(this.expr.map(i => i.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const i of this.expr) t.push(i.negate());
        this.negated = Uc.create(t, this, !0);
      }
      return this.negated;
    }
  },
  Uc = class yr {
    constructor(t, i) {
      this.expr = t, this.negated = i, this.type = 9;
    }
    static create(t, i, r) {
      return yr._normalizeArr(t, i, r);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let i = 0, r = this.expr.length; i < r; i++) {
        const s = $s(this.expr[i], t.expr[i]);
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
      const t = up(this.expr);
      return t === this.expr ? this : yr.create(t, this.negated, !1);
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
          const c = t[o];
          if (c) {
            if (c.type === 0) {
              n = !0;
              continue;
            }
            if (c.type === 1) return Pt.INSTANCE;
            if (c.type === 9) {
              s = s.concat(c.expr);
              continue;
            }
            s.push(c);
          }
        }
        if (s.length === 0 && n) return mt.INSTANCE;
        s.sort($s);
      }
      if (s.length !== 0) {
        if (s.length === 1) return s[0];
        for (let o = 1; o < s.length; o++) s[o - 1].equals(s[o]) && (s.splice(o, 1), o--);
        if (s.length === 1) return s[0];
        if (r) {
          for (let o = 0; o < s.length; o++) for (let a = o + 1; a < s.length; a++) if (s[o].negate().equals(s[a])) return Pt.INSTANCE;
          if (s.length === 1) return s[0];
        }
        return new yr(s, i);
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
      return new yr(this.expr.map(i => i.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const i of this.expr) t.push(i.negate());
        for (; t.length > 1;) {
          const i = t.shift(),
            r = t.shift(),
            s = [];
          for (const n of fp(i)) for (const o of fp(r)) s.push(hp.create([n, o], null, !1));
          t.unshift(yr.create(s, null, !1));
        }
        this.negated = yr.create(t, this, !0);
      }
      return this.negated;
    }
  },
  dp = class Fa extends Ws {
    static all() {
      return Fa._info.values();
    }
    constructor(t, i, r) {
      super(t, null), this._defaultValue = i, typeof r == "object" ? Fa._info.push({
        ...r,
        key: t
      }) : r !== !0 && Fa._info.push({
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
      return Cc.create(this.key, t);
    }
    notEqualsTo(t) {
      return Lc.create(this.key, t);
    }
    greater(t) {
      return go.create(this.key, t);
    }
  };
dp._info = [];
var U2 = dp,
  lP = K("contextKeyService");
function $c(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function ur(e, t, i, r) {
  return e < i ? -1 : e > i ? 1 : t < r ? -1 : t > r ? 1 : 0;
}
function fp(e) {
  return e.type === 9 ? e.expr : [e];
}
var se = K("logService"),
  mo = K("loggerService");
function $2(e) {
  return Gn(e);
}
var Mr = (e => (e[e.Off = 0] = "Off", e[e.Trace = 1] = "Trace", e[e.Debug = 2] = "Debug", e[e.Info = 3] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 5] = "Error", e))(Mr || {}),
  Wc = 3;
function W2(e, t) {
  return e !== 0 && e <= t;
}
function Ur(e, t = !1) {
  let i = "";
  for (let r = 0; r < e.length; r++) {
    let s = e[r];
    if (s instanceof Error && (s = _i(s, t)), typeof s == "object") try {
      s = JSON.stringify(s);
    } catch {}
    i += (r > 0 ? " " : "") + s;
  }
  return i;
}
var vo = class extends $ {
    constructor() {
      super(...arguments), this.level = Wc, this._onDidChangeLogLevel = this._register(new D()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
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
      return W2(this.level, e);
    }
    canLog(e) {
      return this._store.isDisposed ? !1 : this.checkLogLevel(e);
    }
  },
  V2 = class extends vo {
    constructor(e) {
      super(), this.logAlways = e;
    }
    checkLogLevel(e) {
      return this.logAlways || super.checkLogLevel(e);
    }
    trace(e, ...t) {
      this.canLog(1) && this.log(1, Ur([e, ...t], !0));
    }
    debug(e, ...t) {
      this.canLog(2) && this.log(2, Ur([e, ...t]));
    }
    info(e, ...t) {
      this.canLog(3) && this.log(3, Ur([e, ...t]));
    }
    warn(e, ...t) {
      this.canLog(4) && this.log(4, Ur([e, ...t]));
    }
    error(e, ...t) {
      if (this.canLog(5)) if (e instanceof Error) {
        const i = Array.prototype.slice.call(arguments);
        i[0] = e.stack, this.log(5, Ur(i));
      } else this.log(5, Ur([e, ...t]));
    }
    flush() {}
  },
  B2 = class extends vo {
    constructor(e = Wc, t = !0) {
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
  G2 = class extends vo {
    constructor(e, t = Wc) {
      super(), this.adapter = e, this.setLevel(t);
    }
    trace(e, ...t) {
      this.canLog(1) && this.adapter.log(1, [this.extractMessage(e), ...t]);
    }
    debug(e, ...t) {
      this.canLog(2) && this.adapter.log(2, [this.extractMessage(e), ...t]);
    }
    info(e, ...t) {
      this.canLog(3) && this.adapter.log(3, [this.extractMessage(e), ...t]);
    }
    warn(e, ...t) {
      this.canLog(4) && this.adapter.log(4, [this.extractMessage(e), ...t]);
    }
    error(e, ...t) {
      this.canLog(5) && this.adapter.log(5, [this.extractMessage(e), ...t]);
    }
    extractMessage(e) {
      return typeof e == "string" ? e : _i(e, this.canLog(1));
    }
    flush() {}
  },
  q2 = class extends vo {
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
  H2 = class extends $ {
    constructor(e, t, i) {
      if (super(), this.logLevel = e, this.logsHome = t, this._loggers = new at(), this._onDidChangeLoggers = this._register(new D()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new D()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new D()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, i) for (const r of i) this._loggers.set(r.resource, {
        logger: void 0,
        info: r
      });
    }
    getLoggerEntry(e) {
      return Ce(e) ? [...this._loggers.values()].find(t => t.info.id === e) : this._loggers.get(e);
    }
    getLogger(e) {
      return this.getLoggerEntry(e)?.logger;
    }
    createLogger(e, t) {
      const i = this.toResource(e),
        r = Ce(e) ? e : t?.id ?? Fr(i.toString()).toString(16);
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
      return Ce(e) ? z(this.logsHome, `${e}.log`) : e;
    }
    setLogLevel(e, t) {
      if (P.isUri(e)) {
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
  z2 = class {
    constructor() {
      this._isDisposed = !1, this.onDidChangeLogLevel = new D().event;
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
  K2 = class extends z2 {
    get vscodeService() {
      return this;
    }
  };
function _o(e) {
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
var uP = new U2("logLevel", _o(3));
g();
var be = K("productService"),
  Vc = class extends $ {
    constructor(e, t, i) {
      super(), this.logService = i, this.dataMaxAge = t.quality !== "stable" ? 1e3 * 60 * 60 * 24 * 7 : 1e3 * 60 * 60 * 24 * 30 * 3, e && this._register(new Ri(() => {
        this.cleanUpCodeCaches(e);
      }, 3e4)).schedule();
    }
    async cleanUpCodeCaches(e) {
      this.logService.trace("[code cache cleanup]: Starting to clean up old code cache folders.");
      try {
        const t = Date.now(),
          i = Kt(e),
          r = gt(e),
          s = await re.readdir(i);
        await Promise.all(s.map(async n => {
          if (n === r) return;
          const o = q(i, n),
            a = await t2.stat(o);
          if (a.isDirectory() && t - a.mtime.getTime() > this.dataMaxAge) return this.logService.trace(`[code cache cleanup]: Removing code cache folder ${n}.`), re.rm(o);
        }));
      } catch (t) {
        $e(t);
      }
    }
  };
Vc = C([E(1, be), E(2, se)], Vc), g();
import { promises as pp } from "fs";
g();
var Yt = K("environmentService"),
  vt = Yt,
  Bc = class extends $ {
    constructor(e, t, i) {
      super(), this.environmentService = e, this.logService = t, this.dataMaxAge = (i.quality !== "stable", 1e3 * 60 * 60 * 24 * 7), this.environmentService.isBuilt && this._register(new Ri(() => {
        this.cleanUpLanguagePackCache();
      }, 4e4)).schedule();
    }
    async cleanUpLanguagePackCache() {
      this.logService.trace("[language pack cache cleanup]: Starting to clean up unused language packs.");
      try {
        const e = Object.create(null),
          t = JSON.parse(await pp.readFile(q(this.environmentService.userDataPath, "languagepacks.json"), "utf8"));
        for (const o of Object.keys(t)) {
          const a = t[o];
          e[`${a.hash}.${o}`] = !0;
        }
        const i = q(this.environmentService.userDataPath, "clp");
        if (!(await re.exists(i))) return;
        const s = await re.readdir(i);
        for (const o of s) {
          if (e[o]) {
            this.logService.trace(`[language pack cache cleanup]: Skipping folder ${o}. Language pack still in use.`);
            continue;
          }
          this.logService.trace(`[language pack cache cleanup]: Removing unused language pack: ${o}`), await re.rm(q(i, o));
        }
        const n = Date.now();
        for (const o of Object.keys(e)) {
          const a = q(i, o),
            c = await re.readdir(a);
          for (const l of c) {
            if (l === "tcf.json") continue;
            const h = q(a, l),
              d = await pp.stat(h);
            d.isDirectory() && n - d.mtime.getTime() > this.dataMaxAge && (this.logService.trace(`[language pack cache cleanup]: Removing language pack cache folder: ${q(o, l)}`), await re.rm(h));
          }
        }
      } catch (e) {
        $e(e);
      }
    }
  };
Bc = C([E(0, vt), E(1, se), E(2, be)], Bc), g(), g(), g();
var j2 = "^([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$",
  gp = new RegExp(j2),
  X2 = "__web_extension",
  mp = "skipPublisherTrust",
  Y2 = "dependecyOrPackExtensionInstall",
  J2 = "clientTargetPlatform";
function vp(e) {
  switch (e) {
    case "win32-x64":
      return "Windows 64 bit";
    case "win32-arm64":
      return "Windows ARM";
    case "linux-x64":
      return "Linux 64 bit";
    case "linux-arm64":
      return "Linux ARM 64";
    case "linux-armhf":
      return "Linux ARM";
    case "alpine-x64":
      return "Alpine Linux 64 bit";
    case "alpine-arm64":
      return "Alpine ARM 64";
    case "darwin-x64":
      return "Mac";
    case "darwin-arm64":
      return "Mac Silicon";
    case "web":
      return "Web";
    case "universal":
      return "universal";
    case "unknown":
      return "unknown";
    case "undefined":
      return "undefined";
  }
}
function Q2(e) {
  switch (e) {
    case "win32-x64":
      return "win32-x64";
    case "win32-arm64":
      return "win32-arm64";
    case "linux-x64":
      return "linux-x64";
    case "linux-arm64":
      return "linux-arm64";
    case "linux-armhf":
      return "linux-armhf";
    case "alpine-x64":
      return "alpine-x64";
    case "alpine-arm64":
      return "alpine-arm64";
    case "darwin-x64":
      return "darwin-x64";
    case "darwin-arm64":
      return "darwin-arm64";
    case "web":
      return "web";
    case "universal":
      return "universal";
    default:
      return "unknown";
  }
}
function _p(e, t) {
  switch (e) {
    case Ui.Windows:
      return t === "x64" ? "win32-x64" : t === "arm64" ? "win32-arm64" : "unknown";
    case Ui.Linux:
      return t === "x64" ? "linux-x64" : t === "arm64" ? "linux-arm64" : t === "arm" ? "linux-armhf" : "unknown";
    case "alpine":
      return t === "x64" ? "alpine-x64" : t === "arm64" ? "alpine-arm64" : "unknown";
    case Ui.Mac:
      return t === "x64" ? "darwin-x64" : t === "arm64" ? "darwin-arm64" : "unknown";
    case Ui.Web:
      return "web";
  }
}
function $r(e, t) {
  return t === "web" && !e.includes("web");
}
function Gc(e, t, i) {
  return $r(t, i) ? !1 : e === "undefined" || e === "universal" ? !0 : e === "unknown" ? !1 : e === i;
}
function Z2(e) {
  return e && typeof e == "object" && typeof e.id == "string" && (!e.uuid || typeof e.uuid == "string");
}
var qi = K("extensionGalleryService"),
  yo = class extends Error {
    constructor(e, t) {
      super(e), this.code = t, this.name = t;
    }
  },
  yp = (e => (e.NotFound = "NotFound", e.Unsupported = "Unsupported", e.Deprecated = "Deprecated", e.Malicious = "Malicious", e.Incompatible = "Incompatible", e.IncompatibleApi = "IncompatibleApi", e.IncompatibleTargetPlatform = "IncompatibleTargetPlatform", e.ReleaseVersionNotFound = "ReleaseVersionNotFound", e.Invalid = "Invalid", e.Download = "Download", e.DownloadSignature = "DownloadSignature", e.DownloadFailedWriting = "DownloadFailedWriting", e.UpdateMetadata = "UpdateMetadata", e.Extract = "Extract", e.Scanning = "Scanning", e.ScanningExtension = "ScanningExtension", e.ReadRemoved = "ReadRemoved", e.UnsetRemoved = "UnsetRemoved", e.Delete = "Delete", e.Rename = "Rename", e.IntializeDefaultProfile = "IntializeDefaultProfile", e.AddToProfile = "AddToProfile", e.InstalledExtensionNotFound = "InstalledExtensionNotFound", e.PostInstall = "PostInstall", e.CorruptZip = "CorruptZip", e.IncompleteZip = "IncompleteZip", e.PackageNotSigned = "PackageNotSigned", e.SignatureVerificationInternal = "SignatureVerificationInternal", e.SignatureVerificationFailed = "SignatureVerificationFailed", e.NotAllowed = "NotAllowed", e.Gallery = "Gallery", e.Cancelled = "Cancelled", e.Unknown = "Unknown", e.Internal = "Internal", e))(yp || {}),
  Ee = (e => (e.NotSigned = "NotSigned", e.Success = "Success", e.RequiredArgumentMissing = "RequiredArgumentMissing", e.InvalidArgument = "InvalidArgument", e.PackageIsUnreadable = "PackageIsUnreadable", e.UnhandledException = "UnhandledException", e.SignatureManifestIsMissing = "SignatureManifestIsMissing", e.SignatureManifestIsUnreadable = "SignatureManifestIsUnreadable", e.SignatureIsMissing = "SignatureIsMissing", e.SignatureIsUnreadable = "SignatureIsUnreadable", e.CertificateIsUnreadable = "CertificateIsUnreadable", e.SignatureArchiveIsUnreadable = "SignatureArchiveIsUnreadable", e.FileAlreadyExists = "FileAlreadyExists", e.SignatureArchiveIsInvalidZip = "SignatureArchiveIsInvalidZip", e.SignatureArchiveHasSameSignatureFile = "SignatureArchiveHasSameSignatureFile", e.PackageIntegrityCheckFailed = "PackageIntegrityCheckFailed", e.SignatureIsInvalid = "SignatureIsInvalid", e.SignatureManifestIsInvalid = "SignatureManifestIsInvalid", e.SignatureIntegrityCheckFailed = "SignatureIntegrityCheckFailed", e.EntryIsMissing = "EntryIsMissing", e.EntryIsTampered = "EntryIsTampered", e.Untrusted = "Untrusted", e.CertificateRevoked = "CertificateRevoked", e.SignatureIsNotValid = "SignatureIsNotValid", e.UnknownError = "UnknownError", e.PackageIsInvalidZip = "PackageIsInvalidZip", e.SignatureArchiveHasTooManyEntries = "SignatureArchiveHasTooManyEntries", e))(Ee || {}),
  De = class extends Error {
    constructor(e, t) {
      super(e), this.code = t, this.name = t;
    }
  },
  Bs = K("extensionManagementService"),
  wp = "extensionsIdentifiers/disabled",
  Sp = K("IGlobalExtensionEnablementService"),
  Ep = K("IExtensionTipsService"),
  hr = K("IAllowedExtensionsService");
async function qc(e, t) {
  let i;
  try {
    i = await t.resolve(e);
  } catch (r) {
    if (r.fileOperationResult === 1) return 0;
    throw r;
  }
  return i.children ? (await Promise.all(i.children.map(s => qc(s.resource, t)))).reduce((s, n) => s + n, 0) : i.size ?? 0;
}
var dP = Pd(1942, "Extensions"),
  fP = Pd(1943, "Preferences"),
  eS = "extensions.gallery.useUnpkgResourceApi",
  tS = "extensions.requestTimeout",
  Hc = "extensions.allowed",
  iS = "extensions.installCooldownHours";
function rS(e) {
  return e.tags.find(t => t.startsWith("lp-"))?.split("lp-")[1];
}