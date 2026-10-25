var ge = Cs,
  jt = class Vo {
    constructor(t, i) {
      this.key = t, this.negated = i, this.type = 2;
    }
    static create(t, i = null) {
      const s = re.get(t);
      return typeof s == "boolean" ? s ? ge.INSTANCE : fe.INSTANCE : new Vo(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Hs(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = re.get(this.key);
      return typeof t == "boolean" ? t ? ge.INSTANCE : fe.INSTANCE : this;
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
      return this.negated || (this.negated = Xt.create(this.key, this)), this.negated;
    }
  },
  Ms = class Ko {
    constructor(t, i, s) {
      this.key = t, this.value = i, this.negated = s, this.type = 4;
    }
    static create(t, i, s = null) {
      if (typeof i == "boolean") return i ? jt.create(t, s) : Xt.create(t, s);
      const r = re.get(t);
      return typeof r == "boolean" ? i === (r ? "true" : "false") ? ge.INSTANCE : fe.INSTANCE : new Ko(t, i, s);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : it(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = re.get(this.key);
      if (typeof t == "boolean") {
        const i = t ? "true" : "false";
        return this.value === i ? ge.INSTANCE : fe.INSTANCE;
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
      return this.negated || (this.negated = Os.create(this.key, this.value, this)), this.negated;
    }
  },
  Zn = class jo {
    constructor(t, i) {
      this.key = t, this.valueKey = i, this.type = 10, this.negated = null;
    }
    static create(t, i) {
      return new jo(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : it(this.key, this.valueKey, t.key, t.valueKey);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.valueKey === t.valueKey : !1;
    }
    substituteConstants() {
      return this;
    }
    evaluate(t) {
      const i = t.getValue(this.valueKey),
        s = t.getValue(this.key);
      return Array.isArray(i) ? i.includes(s) : typeof s == "string" && typeof i == "object" && i !== null ? qc.call(i, s) : !1;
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
      return this.negated || (this.negated = eo.create(this.key, this.valueKey)), this.negated;
    }
  },
  eo = class Xo {
    constructor(t, i) {
      this.key = t, this.valueKey = i, this.type = 11, this._negated = Zn.create(t, i);
    }
    static create(t, i) {
      return new Xo(t, i);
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
  Os = class Yo {
    constructor(t, i, s) {
      this.key = t, this.value = i, this.negated = s, this.type = 5;
    }
    static create(t, i, s = null) {
      if (typeof i == "boolean") return i ? Xt.create(t, s) : jt.create(t, s);
      const r = re.get(t);
      return typeof r == "boolean" ? i === (r ? "true" : "false") ? fe.INSTANCE : ge.INSTANCE : new Yo(t, i, s);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : it(this.key, this.value, t.key, t.value);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key && this.value === t.value : !1;
    }
    substituteConstants() {
      const t = re.get(this.key);
      if (typeof t == "boolean") {
        const i = t ? "true" : "false";
        return this.value === i ? fe.INSTANCE : ge.INSTANCE;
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
      return this.negated || (this.negated = Ms.create(this.key, this.value, this)), this.negated;
    }
  },
  Xt = class Qo {
    constructor(t, i) {
      this.key = t, this.negated = i, this.type = 3;
    }
    static create(t, i = null) {
      const s = re.get(t);
      return typeof s == "boolean" ? s ? fe.INSTANCE : ge.INSTANCE : new Qo(t, i);
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : Hs(this.key, t.key);
    }
    equals(t) {
      return t.type === this.type ? this.key === t.key : !1;
    }
    substituteConstants() {
      const t = re.get(this.key);
      return typeof t == "boolean" ? t ? fe.INSTANCE : ge.INSTANCE : this;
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
      return this.negated || (this.negated = jt.create(this.key, this)), this.negated;
    }
  };
function Di(e, t) {
  if (typeof e == "string") {
    const i = parseFloat(e);
    isNaN(i) || (e = i);
  }
  return typeof e == "string" || typeof e == "number" ? t(e) : fe.INSTANCE;
}
var Ri = class Jo {
    constructor(t, i, s) {
      this.key = t, this.value = i, this.negated = s, this.type = 12;
    }
    static create(t, i, s = null) {
      return Di(i, r => new Jo(t, r, s));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : it(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Fs.create(this.key, this.value, this)), this.negated;
    }
  },
  Us = class Zo {
    constructor(t, i, s) {
      this.key = t, this.value = i, this.negated = s, this.type = 13;
    }
    static create(t, i, s = null) {
      return Di(i, r => new Zo(t, r, s));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : it(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Ns.create(this.key, this.value, this)), this.negated;
    }
  },
  Ns = class ea {
    constructor(t, i, s) {
      this.key = t, this.value = i, this.negated = s, this.type = 14;
    }
    static create(t, i, s = null) {
      return Di(i, r => new ea(t, r, s));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : it(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Us.create(this.key, this.value, this)), this.negated;
    }
  },
  Fs = class ta {
    constructor(t, i, s) {
      this.key = t, this.value = i, this.negated = s, this.type = 15;
    }
    static create(t, i, s = null) {
      return Di(i, r => new ta(t, r, s));
    }
    cmp(t) {
      return t.type !== this.type ? this.type - t.type : it(this.key, this.value, t.key, t.value);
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
      return this.negated || (this.negated = Ri.create(this.key, this.value, this)), this.negated;
    }
  },
  Bs = class ia {
    constructor(t, i) {
      this.key = t, this.regexp = i, this.type = 7, this.negated = null;
    }
    static create(t, i) {
      return new ia(t, i);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.key < t.key) return -1;
      if (this.key > t.key) return 1;
      const i = this.regexp ? this.regexp.source : "",
        s = t.regexp ? t.regexp.source : "";
      return i < s ? -1 : i > s ? 1 : 0;
    }
    equals(t) {
      if (t.type === this.type) {
        const i = this.regexp ? this.regexp.source : "",
          s = t.regexp ? t.regexp.source : "";
        return this.key === t.key && i === s;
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
      return this.negated || (this.negated = Jc.create(this)), this.negated;
    }
  },
  Jc = class cr {
    constructor(t) {
      this._actual = t, this.type = 8;
    }
    static create(t) {
      return new cr(t);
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
      return new cr(this._actual.map(t));
    }
    negate() {
      return this._actual;
    }
  };
function to(e) {
  let t = null;
  for (let i = 0, s = e.length; i < s; i++) {
    const r = e[i].substituteConstants();
    if (e[i] !== r && t === null) {
      t = [];
      for (let n = 0; n < i; n++) t[n] = e[n];
    }
    t !== null && (t[i] = r);
  }
  return t === null ? e : t;
}
var io = class St {
    constructor(t, i) {
      this.expr = t, this.negated = i, this.type = 6;
    }
    static create(t, i, s) {
      return St._normalizeArr(t, i, s);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let i = 0, s = this.expr.length; i < s; i++) {
        const r = Kt(this.expr[i], t.expr[i]);
        if (r !== 0) return r;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let i = 0, s = this.expr.length; i < s; i++) if (!this.expr[i].equals(t.expr[i])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = to(this.expr);
      return t === this.expr ? this : St.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let i = 0, s = this.expr.length; i < s; i++) if (!this.expr[i].evaluate(t)) return !1;
      return !0;
    }
    static _normalizeArr(t, i, s) {
      const r = [];
      let n = !1;
      for (const o of t) if (o) {
        if (o.type === 1) {
          n = !0;
          continue;
        }
        if (o.type === 0) return fe.INSTANCE;
        if (o.type === 6) {
          r.push(...o.expr);
          continue;
        }
        r.push(o);
      }
      if (r.length === 0 && n) return ge.INSTANCE;
      if (r.length !== 0) {
        if (r.length === 1) return r[0];
        r.sort(Kt);
        for (let o = 1; o < r.length; o++) r[o - 1].equals(r[o]) && (r.splice(o, 1), o--);
        if (r.length === 1) return r[0];
        for (; r.length > 1;) {
          const o = r[r.length - 1];
          if (o.type !== 9) break;
          r.pop();
          const a = r.pop(),
            l = r.length === 0,
            c = $s.create(o.expr.map(h => St.create([h, a], null, s)), null, l);
          c && (r.push(c), r.sort(Kt));
        }
        if (r.length === 1) return r[0];
        if (s) {
          for (let o = 0; o < r.length; o++) for (let a = o + 1; a < r.length; a++) if (r[o].negate().equals(r[a])) return fe.INSTANCE;
          if (r.length === 1) return r[0];
        }
        return new St(r, i);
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
      return new St(this.expr.map(i => i.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const i of this.expr) t.push(i.negate());
        this.negated = $s.create(t, this, !0);
      }
      return this.negated;
    }
  },
  $s = class at {
    constructor(t, i) {
      this.expr = t, this.negated = i, this.type = 9;
    }
    static create(t, i, s) {
      return at._normalizeArr(t, i, s);
    }
    cmp(t) {
      if (t.type !== this.type) return this.type - t.type;
      if (this.expr.length < t.expr.length) return -1;
      if (this.expr.length > t.expr.length) return 1;
      for (let i = 0, s = this.expr.length; i < s; i++) {
        const r = Kt(this.expr[i], t.expr[i]);
        if (r !== 0) return r;
      }
      return 0;
    }
    equals(t) {
      if (t.type === this.type) {
        if (this.expr.length !== t.expr.length) return !1;
        for (let i = 0, s = this.expr.length; i < s; i++) if (!this.expr[i].equals(t.expr[i])) return !1;
        return !0;
      }
      return !1;
    }
    substituteConstants() {
      const t = to(this.expr);
      return t === this.expr ? this : at.create(t, this.negated, !1);
    }
    evaluate(t) {
      for (let i = 0, s = this.expr.length; i < s; i++) if (this.expr[i].evaluate(t)) return !0;
      return !1;
    }
    static _normalizeArr(t, i, s) {
      let r = [],
        n = !1;
      if (t) {
        for (let o = 0, a = t.length; o < a; o++) {
          const l = t[o];
          if (l) {
            if (l.type === 0) {
              n = !0;
              continue;
            }
            if (l.type === 1) return ge.INSTANCE;
            if (l.type === 9) {
              r = r.concat(l.expr);
              continue;
            }
            r.push(l);
          }
        }
        if (r.length === 0 && n) return fe.INSTANCE;
        r.sort(Kt);
      }
      if (r.length !== 0) {
        if (r.length === 1) return r[0];
        for (let o = 1; o < r.length; o++) r[o - 1].equals(r[o]) && (r.splice(o, 1), o--);
        if (r.length === 1) return r[0];
        if (s) {
          for (let o = 0; o < r.length; o++) for (let a = o + 1; a < r.length; a++) if (r[o].negate().equals(r[a])) return ge.INSTANCE;
          if (r.length === 1) return r[0];
        }
        return new at(r, i);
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
      return new at(this.expr.map(i => i.map(t)), null);
    }
    negate() {
      if (!this.negated) {
        const t = [];
        for (const i of this.expr) t.push(i.negate());
        for (; t.length > 1;) {
          const i = t.shift(),
            s = t.shift(),
            r = [];
          for (const n of no(i)) for (const o of no(s)) r.push(io.create([n, o], null, !1));
          t.unshift(at.create(r, null, !1));
        }
        this.negated = at.create(t, this, !0);
      }
      return this.negated;
    }
  },
  so = class Gi extends jt {
    static all() {
      return Gi._info.values();
    }
    constructor(t, i, s) {
      super(t, null), this._defaultValue = i, typeof s == "object" ? Gi._info.push({
        ...s,
        key: t
      }) : s !== !0 && Gi._info.push({
        key: t,
        description: s,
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
      return Ms.create(this.key, t);
    }
    notEqualsTo(t) {
      return Os.create(this.key, t);
    }
    greater(t) {
      return Ri.create(this.key, t);
    }
  };
so._info = [];
var ro = so,
  m0 = Ue("contextKeyService");
function Hs(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function it(e, t, i, s) {
  return e < i ? -1 : e > i ? 1 : t < s ? -1 : t > s ? 1 : 0;
}
function no(e) {
  return e.type === 9 ? e.expr : [e];
}
var st = Ue("logService"),
  g0 = Ue("loggerService");
function oo(e) {
  return Sr(e);
}
var ie = (e => (e[e.Off = 0] = "Off", e[e.Trace = 1] = "Trace", e[e.Debug = 2] = "Debug", e[e.Info = 3] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 5] = "Error", e))(ie || {}),
  ao = 3;
function Zc(e, t) {
  return e !== 0 && e <= t;
}
function wt(e, t = !1) {
  let i = "";
  for (let s = 0; s < e.length; s++) {
    let r = e[s];
    if (r instanceof Error && (r = jn(r, t)), typeof r == "object") try {
      r = JSON.stringify(r);
    } catch {}
    i += (s > 0 ? " " : "") + r;
  }
  return i;
}
var lo = class extends X {
    constructor() {
      super(...arguments), this.level = ao, this._onDidChangeLogLevel = this._register(new k()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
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
      return Zc(this.level, e);
    }
    canLog(e) {
      return this._store.isDisposed ? !1 : this.checkLogLevel(e);
    }
  },
  co = class extends lo {
    constructor(e) {
      super(), this.logAlways = e;
    }
    checkLogLevel(e) {
      return this.logAlways || super.checkLogLevel(e);
    }
    trace(e, ...t) {
      this.canLog(1) && this.log(1, wt([e, ...t], !0));
    }
    debug(e, ...t) {
      this.canLog(2) && this.log(2, wt([e, ...t]));
    }
    info(e, ...t) {
      this.canLog(3) && this.log(3, wt([e, ...t]));
    }
    warn(e, ...t) {
      this.canLog(4) && this.log(4, wt([e, ...t]));
    }
    error(e, ...t) {
      if (this.canLog(5)) if (e instanceof Error) {
        const i = Array.prototype.slice.call(arguments);
        i[0] = e.stack, this.log(5, wt(i));
      } else this.log(5, wt([e, ...t]));
    }
    flush() {}
  },
  eh = class extends lo {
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
  th = class extends X {
    constructor(e, t, i) {
      if (super(), this.logLevel = e, this.logsHome = t, this._loggers = new Xi(), this._onDidChangeLoggers = this._register(new k()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new k()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new k()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, i) for (const s of i) this._loggers.set(s.resource, {
        logger: void 0,
        info: s
      });
    }
    getLoggerEntry(e) {
      return dt(e) ? [...this._loggers.values()].find(t => t.info.id === e) : this._loggers.get(e);
    }
    getLogger(e) {
      return this.getLoggerEntry(e)?.logger;
    }
    createLogger(e, t) {
      const i = this.toResource(e),
        s = dt(e) ? e : t?.id ?? Cc(i.toString()).toString(16);
      let r = this._loggers.get(i)?.logger;
      const n = t?.logLevel === "always" ? 1 : t?.logLevel;
      r || (r = this.doCreateLogger(i, n ?? this.getLogLevel(i) ?? this.logLevel, {
        ...t,
        id: s
      }));
      const o = {
        logger: r,
        info: {
          resource: i,
          id: s,
          logLevel: n,
          name: t?.name,
          hidden: t?.hidden,
          group: t?.group,
          extensionId: t?.extensionId,
          workspaceId: t?.workspaceId,
          when: t?.when
        }
      };
      return this.registerLogger(o.info), this._loggers.set(i, o), r;
    }
    toResource(e) {
      return dt(e) ? ke(this.logsHome, `${e}.log`) : e;
    }
    setLogLevel(e, t) {
      if (H.isUri(e)) {
        const i = e,
          s = t,
          r = this._loggers.get(i);
        r && s !== r.info.logLevel && (r.info.logLevel = s === this.logLevel ? void 0 : s, r.logger?.setLevel(s), this._loggers.set(r.info.resource, r), this._onDidChangeLogLevel.fire([i, s]));
      } else {
        this.logLevel = e;
        for (const [i, s] of this._loggers.entries()) this._loggers.get(i)?.info.logLevel === void 0 && s.logger?.setLevel(this.logLevel);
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
  };
function ih(e) {
  if (e.verbose) return 1;
  if (typeof e.logLevel == "string") {
    const t = rh(e.logLevel.toLowerCase());
    if (t !== void 0) return t;
  }
  return ao;
}
function sh(e) {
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
function rh(e) {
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
var v0 = new ro("logLevel", sh(3));
p();
var nh = class li extends co {
  constructor(t, i, s, r, n) {
    super(r?.logLevel === "always"), this.channel = t, this.file = i, this.isLoggerCreated = !1, this.buffer = [], this.flushScheduled = !1, this.setLevel(s), this.channel.call("createLogger", [i, r, n]).then(() => {
      this.isLoggerCreated = !0, this.flush();
    });
  }
  log(t, i) {
    this.buffer.push([t, i]), this.isLoggerCreated && (this.buffer.length >= li.maxBatchSize ? this.flush() : this.flushScheduled || (this.flushScheduled = !0, queueMicrotask(() => {
      this.flushScheduled = !1, this.flush();
    })));
  }
  flush() {
    if (!this.isLoggerCreated || !this.buffer.length) return;
    const t = this.buffer;
    if (this.buffer = [], t.length <= li.maxBatchSize) this.doLog(t);else for (let i = 0; i < t.length; i += li.maxBatchSize) this.doLog(t.slice(i, i + li.maxBatchSize));
  }
  dispose() {
    this.flush(), super.dispose();
  }
  doLog(t) {
    this.channel.call("log", [this.file, t]);
  }
};
nh.maxBatchSize = 256;
var oh = class {
  constructor(e, t) {
    this.loggerService = e, this.getUriTransformer = t;
  }
  listen(e, t) {
    const i = this.getUriTransformer(e);
    switch (t) {
      case "onDidChangeLoggers":
        return Z.map(this.loggerService.onDidChangeLoggers, s => ({
          added: [...s.added].map(r => this.transformLogger(r, i)),
          removed: [...s.removed].map(r => this.transformLogger(r, i))
        }));
      case "onDidChangeVisibility":
        return Z.map(this.loggerService.onDidChangeVisibility, s => [i.transformOutgoingURI(s[0]), s[1]]);
      case "onDidChangeLogLevel":
        return Z.map(this.loggerService.onDidChangeLogLevel, s => oo(s) ? s : [i.transformOutgoingURI(s[0]), s[1]]);
    }
    throw new Error(`Event not found: ${t}`);
  }
  async call(e, t, i) {
    const s = this.getUriTransformer(e);
    switch (t) {
      case "setLogLevel":
        return oo(i[0]) ? this.loggerService.setLogLevel(i[0]) : this.loggerService.setLogLevel(H.revive(s.transformIncoming(i[0][0])), i[0][1]);
      case "getRegisteredLoggers":
        return Promise.resolve([...this.loggerService.getRegisteredLoggers()].map(r => this.transformLogger(r, s)));
    }
    throw new Error(`Call not found: ${t}`);
  }
  transformLogger(e, t) {
    return {
      ...e,
      resource: t.transformOutgoingURI(e.resource)
    };
  }
};
p();
var ah = class extends X {
  get vscodeService() {
    return this;
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  constructor(e, t = []) {
    super(), this.logger = new eh([e, ...t]), e.isDisposed || this._register(e.onDidChangeLogLevel(i => this.setLevel(i)));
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
};
p(), p();
var le = [];
for (let e = 0; e < 256; e++) le.push(e.toString(16).padStart(2, "0"));
var lh = (function () {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
  const e = new Uint8Array(16);
  return function () {
    crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
    let i = 0,
      s = "";
    return s += le[e[i++]], s += le[e[i++]], s += le[e[i++]], s += le[e[i++]], s += "-", s += le[e[i++]], s += le[e[i++]], s += "-", s += le[e[i++]], s += le[e[i++]], s += "-", s += le[e[i++]], s += le[e[i++]], s += "-", s += le[e[i++]], s += le[e[i++]], s += le[e[i++]], s += le[e[i++]], s += le[e[i++]], s += le[e[i++]], s;
  };
})();
p(), p(), p();
var ch = class {
    constructor() {
      this._value = "", this._pos = 0;
    }
    reset(e) {
      return this._value = e, this._pos = 0, this;
    }
    next() {
      return this._pos += 1, this;
    }
    hasNext() {
      return this._pos < this._value.length - 1;
    }
    cmp(e) {
      const t = e.charCodeAt(0),
        i = this._value.charCodeAt(this._pos);
      return t - i;
    }
    value() {
      return this._value[this._pos];
    }
  },
  hh = class {
    constructor(e = !0) {
      this._caseSensitive = e;
    }
    reset(e) {
      return this._value = e, this._from = 0, this._to = 0, this.next();
    }
    hasNext() {
      return this._to < this._value.length;
    }
    next() {
      this._from = this._to;
      let e = !0;
      for (; this._to < this._value.length; this._to++) if (this._value.charCodeAt(this._to) === 46) {
        if (e) this._from++;else break;
      } else e = !1;
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? ds(e, this._value, 0, e.length, this._from, this._to) : Ft(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  ho = class {
    constructor(e = !0, t = !0) {
      this._splitOnBackslash = e, this._caseSensitive = t;
    }
    reset(e) {
      this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
      for (let t = e.length - 1; t >= 0; t--, this._valueLen--) {
        const i = this._value.charCodeAt(t);
        if (!(i === 47 || this._splitOnBackslash && i === 92)) break;
      }
      return this.next();
    }
    hasNext() {
      return this._to < this._valueLen;
    }
    next() {
      this._from = this._to;
      let e = !0;
      for (; this._to < this._valueLen; this._to++) {
        const t = this._value.charCodeAt(this._to);
        if (t === 47 || this._splitOnBackslash && t === 92) {
          if (e) this._from++;else break;
        } else e = !1;
      }
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? ds(e, this._value, 0, e.length, this._from, this._to) : Ft(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  uh = class {
    constructor(e, t) {
      this._ignorePathCasing = e, this._ignoreQueryAndFragment = t, this._states = [], this._stateIdx = 0;
    }
    reset(e) {
      return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new ho(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
    }
    next() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
    }
    hasNext() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
    }
    cmp(e) {
      if (this._states[this._stateIdx] === 1) return Jr(e, this._value.scheme);
      if (this._states[this._stateIdx] === 2) return Jr(e, this._value.authority);
      if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
      if (this._states[this._stateIdx] === 4) return us(e, this._value.query);
      if (this._states[this._stateIdx] === 5) return us(e, this._value.fragment);
      throw new Error();
    }
    value() {
      if (this._states[this._stateIdx] === 1) return this._value.scheme;
      if (this._states[this._stateIdx] === 2) return this._value.authority;
      if (this._states[this._stateIdx] === 3) return this._pathIterator.value();
      if (this._states[this._stateIdx] === 4) return this._value.query;
      if (this._states[this._stateIdx] === 5) return this._value.fragment;
      throw new Error();
    }
  },
  uo = class hr {
    static wrap(t) {
      return t === void 0 ? hr.Val : t;
    }
    static unwrap(t) {
      return t === hr.Val ? void 0 : t;
    }
  };
uo.Val = Symbol("undefined_placeholder");