function getXfaFontName(e) {
  const t = normalizeFontName(e);
  return Qi()[t];
}
function getXfaFontDict(e) {
  const t = function getXfaFontWidths(e) {
      const t = getXfaFontName(e);
      if (!t) return null;
      const {
          baseWidths: a,
          baseMapping: r,
          factors: i
        } = t,
        n = i ? a.map((e, t) => e * i[t]) : a;
      let s,
        o = -2;
      const c = [];
      for (const [e, t] of r.map((e, t) => [e, t]).sort(([e], [t]) => e - t)) if (-1 !== e) if (e === o + 1) {
        s.push(n[t]);
        o += 1;
      } else {
        o = e;
        s = [n[t]];
        c.push(e, s);
      }
      return c;
    }(e),
    a = new Dict(null);
  a.set("BaseFont", Name.get(e));
  a.set("Type", Name.get("Font"));
  a.set("Subtype", Name.get("CIDFontType2"));
  a.set("Encoding", Name.get("Identity-H"));
  a.set("CIDToGIDMap", Name.get("Identity"));
  a.set("W", t);
  a.set("FirstChar", t[0]);
  a.set("LastChar", t.at(-2) + t.at(-1).length - 1);
  const r = new Dict(null);
  a.set("FontDescriptor", r);
  const i = new Dict(null);
  i.set("Ordering", "Identity");
  i.set("Registry", "Adobe");
  i.set("Supplement", 0);
  a.set("CIDSystemInfo", i);
  return a;
}
class PostScriptParser {
  constructor(e) {
    this.lexer = e;
    this.operators = [];
    this.token = null;
    this.prev = null;
  }
  nextToken() {
    this.prev = this.token;
    this.token = this.lexer.getToken();
  }
  accept(e) {
    if (this.token.type === e) {
      this.nextToken();
      return !0;
    }
    return !1;
  }
  expect(e) {
    if (this.accept(e)) return !0;
    throw new FormatError(`Unexpected symbol: found ${this.token.type} expected ${e}.`);
  }
  parse() {
    this.nextToken();
    this.expect(en.LBRACE);
    this.parseBlock();
    this.expect(en.RBRACE);
    return this.operators;
  }
  parseBlock() {
    for (;;) if (this.accept(en.NUMBER)) this.operators.push(this.prev.value);else if (this.accept(en.OPERATOR)) this.operators.push(this.prev.value);else {
      if (!this.accept(en.LBRACE)) return;
      this.parseCondition();
    }
  }
  parseCondition() {
    const e = this.operators.length;
    this.operators.push(null, null);
    this.parseBlock();
    this.expect(en.RBRACE);
    if (this.accept(en.IF)) {
      this.operators[e] = this.operators.length;
      this.operators[e + 1] = "jz";
    } else {
      if (!this.accept(en.LBRACE)) throw new FormatError("PS Function: error parsing conditional.");
      {
        const t = this.operators.length;
        this.operators.push(null, null);
        const a = this.operators.length;
        this.parseBlock();
        this.expect(en.RBRACE);
        this.expect(en.IFELSE);
        this.operators[t] = this.operators.length;
        this.operators[t + 1] = "j";
        this.operators[e] = a;
        this.operators[e + 1] = "jz";
      }
    }
  }
}
const en = {
  LBRACE: 0,
  RBRACE: 1,
  NUMBER: 2,
  OPERATOR: 3,
  IF: 4,
  IFELSE: 5
};
class PostScriptToken {
  static get opCache() {
    return shadow(this, "opCache", Object.create(null));
  }
  constructor(e, t) {
    this.type = e;
    this.value = t;
  }
  static getOperator(e) {
    return PostScriptToken.opCache[e] ||= new PostScriptToken(en.OPERATOR, e);
  }
  static get LBRACE() {
    return shadow(this, "LBRACE", new PostScriptToken(en.LBRACE, "{"));
  }
  static get RBRACE() {
    return shadow(this, "RBRACE", new PostScriptToken(en.RBRACE, "}"));
  }
  static get IF() {
    return shadow(this, "IF", new PostScriptToken(en.IF, "IF"));
  }
  static get IFELSE() {
    return shadow(this, "IFELSE", new PostScriptToken(en.IFELSE, "IFELSE"));
  }
}
class PostScriptLexer {
  constructor(e) {
    this.stream = e;
    this.nextChar();
    this.strBuf = [];
  }
  nextChar() {
    return this.currentChar = this.stream.getByte();
  }
  getToken() {
    let e = !1,
      t = this.currentChar;
    for (;;) {
      if (t < 0) return aa;
      if (e) 10 !== t && 13 !== t || (e = !1);else if (37 === t) e = !0;else if (!isWhiteSpace(t)) break;
      t = this.nextChar();
    }
    switch (0 | t) {
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
      case 43:
      case 45:
      case 46:
        return new PostScriptToken(en.NUMBER, this.getNumber());
      case 123:
        this.nextChar();
        return PostScriptToken.LBRACE;
      case 125:
        this.nextChar();
        return PostScriptToken.RBRACE;
    }
    const a = this.strBuf;
    a.length = 0;
    a[0] = String.fromCharCode(t);
    for (; (t = this.nextChar()) >= 0 && (t >= 65 && t <= 90 || t >= 97 && t <= 122);) a.push(String.fromCharCode(t));
    const r = a.join("");
    switch (r.toLowerCase()) {
      case "if":
        return PostScriptToken.IF;
      case "ifelse":
        return PostScriptToken.IFELSE;
      default:
        return PostScriptToken.getOperator(r);
    }
  }
  getNumber() {
    let e = this.currentChar;
    const t = this.strBuf;
    t.length = 0;
    t[0] = String.fromCharCode(e);
    for (; (e = this.nextChar()) >= 0 && (e >= 48 && e <= 57 || 45 === e || 46 === e);) t.push(String.fromCharCode(e));
    const a = parseFloat(t.join(""));
    if (isNaN(a)) throw new FormatError(`Invalid floating point number: ${a}`);
    return a;
  }
}
class BaseLocalCache {
  constructor(e) {
    this._onlyRefs = !0 === e?.onlyRefs;
    if (!this._onlyRefs) {
      this._nameRefMap = new Map();
      this._imageMap = new Map();
    }
    this._imageCache = new RefSetCache();
  }
  getByName(e) {
    this._onlyRefs && unreachable("Should not call `getByName` method.");
    const t = this._nameRefMap.get(e);
    return t ? this.getByRef(t) : this._imageMap.get(e) || null;
  }
  getByRef(e) {
    return this._imageCache.get(e) || null;
  }
  set(e, t, a) {
    unreachable("Abstract method `set` called.");
  }
}
class LocalImageCache extends BaseLocalCache {
  set(e, t = null, a) {
    if ("string" != typeof e) throw new Error('LocalImageCache.set - expected "name" argument.');
    if (t) {
      if (this._imageCache.has(t)) return;
      this._nameRefMap.set(e, t);
      this._imageCache.put(t, a);
    } else this._imageMap.has(e) || this._imageMap.set(e, a);
  }
}
class LocalColorSpaceCache extends BaseLocalCache {
  set(e = null, t = null, a) {
    if ("string" != typeof e && !t) throw new Error('LocalColorSpaceCache.set - expected "name" and/or "ref" argument.');
    if (t) {
      if (this._imageCache.has(t)) return;
      null !== e && this._nameRefMap.set(e, t);
      this._imageCache.put(t, a);
    } else this._imageMap.has(e) || this._imageMap.set(e, a);
  }
}
class LocalFunctionCache extends BaseLocalCache {
  constructor(e) {
    super({
      onlyRefs: !0
    });
  }
  set(e = null, t, a) {
    if (!t) throw new Error('LocalFunctionCache.set - expected "ref" argument.');
    this._imageCache.has(t) || this._imageCache.put(t, a);
  }
}
class LocalGStateCache extends BaseLocalCache {
  set(e, t = null, a) {
    if ("string" != typeof e) throw new Error('LocalGStateCache.set - expected "name" argument.');
    if (t) {
      if (this._imageCache.has(t)) return;
      this._nameRefMap.set(e, t);
      this._imageCache.put(t, a);
    } else this._imageMap.has(e) || this._imageMap.set(e, a);
  }
}
class LocalTilingPatternCache extends BaseLocalCache {
  constructor(e) {
    super({
      onlyRefs: !0
    });
  }
  set(e = null, t, a) {
    if (!t) throw new Error('LocalTilingPatternCache.set - expected "ref" argument.');
    this._imageCache.has(t) || this._imageCache.put(t, a);
  }
}
class RegionalImageCache extends BaseLocalCache {
  constructor(e) {
    super({
      onlyRefs: !0
    });
  }
  set(e = null, t, a) {
    if (!t) throw new Error('RegionalImageCache.set - expected "ref" argument.');
    this._imageCache.has(t) || this._imageCache.put(t, a);
  }
}
class GlobalColorSpaceCache extends BaseLocalCache {
  constructor(e) {
    super({
      onlyRefs: !0
    });
  }
  set(e = null, t, a) {
    if (!t) throw new Error('GlobalColorSpaceCache.set - expected "ref" argument.');
    this._imageCache.has(t) || this._imageCache.put(t, a);
  }
  clear() {
    this._imageCache.clear();
  }
}
class GlobalImageCache {
  static NUM_PAGES_THRESHOLD = 2;
  static MIN_IMAGES_TO_CACHE = 10;
  static MAX_BYTE_SIZE = 5e7;
  #H = new RefSet();
  constructor() {
    this._refCache = new RefSetCache();
    this._imageCache = new RefSetCache();
  }
  get #W() {
    let e = 0;
    for (const t of this._imageCache) e += t.byteSize;
    return e;
  }
  get #z() {
    return !(this._imageCache.size < GlobalImageCache.MIN_IMAGES_TO_CACHE) && !(this.#W < GlobalImageCache.MAX_BYTE_SIZE);
  }
  shouldCache(e, t) {
    let a = this._refCache.get(e);
    if (!a) {
      a = new Set();
      this._refCache.put(e, a);
    }
    a.add(t);
    return !(a.size < GlobalImageCache.NUM_PAGES_THRESHOLD) && !(!this._imageCache.has(e) && this.#z);
  }
  addDecodeFailed(e) {
    this.#H.put(e);
  }
  hasDecodeFailed(e) {
    return this.#H.has(e);
  }
  addByteSize(e, t) {
    const a = this._imageCache.get(e);
    a && (a.byteSize || (a.byteSize = t));
  }
  getData(e, t) {
    const a = this._refCache.get(e);
    if (!a) return null;
    if (a.size < GlobalImageCache.NUM_PAGES_THRESHOLD) return null;
    const r = this._imageCache.get(e);
    if (!r) return null;
    a.add(t);
    return r;
  }
  setData(e, t) {
    if (!this._refCache.has(e)) throw new Error('GlobalImageCache.setData - expected "shouldCache" to have been called.');
    this._imageCache.has(e) || (this.#z ? warn("GlobalImageCache.setData - cache limit reached.") : this._imageCache.put(e, t));
  }
  clear(e = !1) {
    if (!e) {
      this.#H.clear();
      this._refCache.clear();
    }
    this._imageCache.clear();
  }
}
class PDFFunctionFactory {
  constructor({
    xref: e,
    isEvalSupported: t = !0
  }) {
    this.xref = e;
    this.isEvalSupported = !1 !== t;
  }
  create(e, t = !1) {
    let a, r;
    e instanceof Ref ? a = e : e instanceof Dict ? a = e.objId : e instanceof BaseStream && (a = e.dict?.objId);
    if (a) {
      const e = this._localFunctionCache.getByRef(a);
      if (e) return e;
    }
    const i = this.xref.fetchIfRef(e);
    if (Array.isArray(i)) {
      if (!t) throw new Error('PDFFunctionFactory.create - expected "parseArray" argument.');
      r = PDFFunction.parseArray(this, i);
    } else r = PDFFunction.parse(this, i);
    a && this._localFunctionCache.set(null, a, r);
    return r;
  }
  get _localFunctionCache() {
    return shadow(this, "_localFunctionCache", new LocalFunctionCache());
  }
}
function toNumberArray(e) {
  return Array.isArray(e) ? isNumberArray(e, null) ? e : e.map(e => +e) : null;
}
class PDFFunction {
  static getSampleArray(e, t, a, r) {
    let i,
      n,
      s = 1;
    for (i = 0, n = e.length; i < n; i++) s *= e[i];
    s *= t;
    const o = new Array(s);
    let c = 0,
      l = 0;
    const h = 1 / (2 ** a - 1),
      u = r.getBytes((s * a + 7) / 8);
    let d = 0;
    for (i = 0; i < s; i++) {
      for (; c < a;) {
        l <<= 8;
        l |= u[d++];
        c += 8;
      }
      c -= a;
      o[i] = (l >> c) * h;
      l &= (1 << c) - 1;
    }
    return o;
  }
  static parse(e, t) {
    const a = t.dict || t;
    switch (a.get("FunctionType")) {
      case 0:
        return this.constructSampled(e, t, a);
      case 1:
        break;
      case 2:
        return this.constructInterpolated(e, a);
      case 3:
        return this.constructStiched(e, a);
      case 4:
        return this.constructPostScript(e, t, a);
    }
    throw new FormatError("Unknown type of function");
  }
  static parseArray(e, t) {
    const {
        xref: a
      } = e,
      r = [];
    for (const i of t) r.push(this.parse(e, a.fetchIfRef(i)));
    return function (e, t, a, i) {
      for (let n = 0, s = r.length; n < s; n++) r[n](e, t, a, i + n);
    };
  }
  static constructSampled(e, t, a) {
    function toMultiArray(e) {
      const t = e.length,
        a = [];
      let r = 0;
      for (let i = 0; i < t; i += 2) a[r++] = [e[i], e[i + 1]];
      return a;
    }
    function interpolate(e, t, a, r, i) {
      return r + (i - r) / (a - t) * (e - t);
    }
    let r = toNumberArray(a.getArray("Domain")),
      i = toNumberArray(a.getArray("Range"));
    if (!r || !i) throw new FormatError("No domain or range");
    const n = r.length / 2,
      s = i.length / 2;
    r = toMultiArray(r);
    i = toMultiArray(i);
    const o = toNumberArray(a.getArray("Size")),
      c = a.get("BitsPerSample"),
      l = a.get("Order") || 1;
    1 !== l && info("No support for cubic spline interpolation: " + l);
    let h = toNumberArray(a.getArray("Encode"));
    if (h) h = toMultiArray(h);else {
      h = [];
      for (let e = 0; e < n; ++e) h.push([0, o[e] - 1]);
    }
    let u = toNumberArray(a.getArray("Decode"));
    u = u ? toMultiArray(u) : i;
    const d = this.getSampleArray(o, s, c, t);
    return function constructSampledFn(e, t, a, c) {
      const l = 1 << n,
        f = new Float64Array(l).fill(1),
        g = new Uint32Array(l);
      let p,
        m,
        b = s,
        y = 1;
      for (p = 0; p < n; ++p) {
        const a = r[p][0],
          i = r[p][1];
        let n = interpolate(MathClamp(e[t + p], a, i), a, i, h[p][0], h[p][1]);
        const s = o[p];
        n = MathClamp(n, 0, s - 1);
        const c = n < s - 1 ? Math.floor(n) : n - 1,
          u = c + 1 - n,
          d = n - c,
          w = c * b,
          x = w + b;
        for (m = 0; m < l; m++) if (m & y) {
          f[m] *= d;
          g[m] += x;
        } else {
          f[m] *= u;
          g[m] += w;
        }
        b *= s;
        y <<= 1;
      }
      for (m = 0; m < s; ++m) {
        let e = 0;
        for (p = 0; p < l; p++) e += d[g[p] + m] * f[p];
        e = interpolate(e, 0, 1, u[m][0], u[m][1]);
        a[c + m] = MathClamp(e, i[m][0], i[m][1]);
      }
    };
  }
  static constructInterpolated(e, t) {
    const a = toNumberArray(t.getArray("C0")) || [0],
      r = toNumberArray(t.getArray("C1")) || [1],
      i = t.get("N"),
      n = [];
    for (let e = 0, t = a.length; e < t; ++e) n.push(r[e] - a[e]);
    const s = n.length;
    return function constructInterpolatedFn(e, t, r, o) {
      const c = 1 === i ? e[t] : e[t] ** i;
      for (let e = 0; e < s; ++e) r[o + e] = a[e] + c * n[e];
    };
  }
  static constructStiched(e, t) {
    const a = toNumberArray(t.getArray("Domain"));
    if (!a) throw new FormatError("No domain");
    if (1 !== a.length / 2) throw new FormatError("Bad domain for stiched function");
    const {
        xref: r
      } = e,
      i = [];
    for (const a of t.get("Functions")) i.push(this.parse(e, r.fetchIfRef(a)));
    const n = toNumberArray(t.getArray("Bounds")),
      s = toNumberArray(t.getArray("Encode")),
      o = new Float32Array(1);
    return function constructStichedFn(e, t, r, c) {
      const l = MathClamp(e[t], a[0], a[1]),
        h = n.length;
      let u;
      for (u = 0; u < h && !(l < n[u]); ++u);
      let d = a[0];
      u > 0 && (d = n[u - 1]);
      let f = a[1];
      u < n.length && (f = n[u]);
      const g = s[2 * u],
        p = s[2 * u + 1];
      o[0] = d === f ? g : g + (l - d) * (p - g) / (f - d);
      i[u](o, 0, r, c);
    };
  }
  static constructPostScript(e, t, a) {
    const r = toNumberArray(a.getArray("Domain")),
      i = toNumberArray(a.getArray("Range"));
    if (!r) throw new FormatError("No domain.");
    if (!i) throw new FormatError("No range.");
    const n = new PostScriptLexer(t),
      s = new PostScriptParser(n).parse();
    if (e.isEvalSupported && FeatureTest.isEvalSupported) {
      const e = new PostScriptCompiler().compile(s, r, i);
      if (e) return new Function("src", "srcOffset", "dest", "destOffset", e);
    }
    info("Unable to compile PS function");
    const o = i.length >> 1,
      c = r.length >> 1,
      l = new PostScriptEvaluator(s),
      h = Object.create(null);
    let u = 8192;
    const d = new Float32Array(c);
    return function constructPostScriptFn(e, t, a, r) {
      let n,
        s,
        f = "";
      const g = d;
      for (n = 0; n < c; n++) {
        s = e[t + n];
        g[n] = s;
        f += s + "_";
      }
      const p = h[f];
      if (void 0 !== p) {
        a.set(p, r);
        return;
      }
      const m = new Float32Array(o),
        b = l.execute(g),
        y = b.length - o;
      for (n = 0; n < o; n++) {
        s = b[y + n];
        let e = i[2 * n];
        if (s < e) s = e;else {
          e = i[2 * n + 1];
          s > e && (s = e);
        }
        m[n] = s;
      }
      if (u > 0) {
        u--;
        h[f] = m;
      }
      a.set(m, r);
    };
  }
}
function isPDFFunction(e) {
  let t;
  if (e instanceof Dict) t = e;else {
    if (!(e instanceof BaseStream)) return !1;
    t = e.dict;
  }
  return t.has("FunctionType");
}
class PostScriptStack {
  static MAX_STACK_SIZE = 100;
  constructor(e) {
    this.stack = e ? Array.from(e) : [];
  }
  push(e) {
    if (this.stack.length >= PostScriptStack.MAX_STACK_SIZE) throw new Error("PostScript function stack overflow.");
    this.stack.push(e);
  }
  pop() {
    if (this.stack.length <= 0) throw new Error("PostScript function stack underflow.");
    return this.stack.pop();
  }
  copy(e) {
    if (this.stack.length + e >= PostScriptStack.MAX_STACK_SIZE) throw new Error("PostScript function stack overflow.");
    const t = this.stack;
    for (let a = t.length - e, r = e - 1; r >= 0; r--, a++) t.push(t[a]);
  }
  index(e) {
    this.push(this.stack[this.stack.length - e - 1]);
  }
  roll(e, t) {
    const a = this.stack,
      r = a.length - e,
      i = a.length - 1,
      n = r + (t - Math.floor(t / e) * e);
    for (let e = r, t = i; e < t; e++, t--) {
      const r = a[e];
      a[e] = a[t];
      a[t] = r;
    }
    for (let e = r, t = n - 1; e < t; e++, t--) {
      const r = a[e];
      a[e] = a[t];
      a[t] = r;
    }
    for (let e = n, t = i; e < t; e++, t--) {
      const r = a[e];
      a[e] = a[t];
      a[t] = r;
    }
  }
}
class PostScriptEvaluator {
  constructor(e) {
    this.operators = e;
  }
  execute(e) {
    const t = new PostScriptStack(e);
    let a = 0;
    const r = this.operators,
      i = r.length;
    let n, s, o;
    for (; a < i;) {
      n = r[a++];
      if ("number" != typeof n) switch (n) {
        case "jz":
          o = t.pop();
          s = t.pop();
          s || (a = o);
          break;
        case "j":
          s = t.pop();
          a = s;
          break;
        case "abs":
          s = t.pop();
          t.push(Math.abs(s));
          break;
        case "add":
          o = t.pop();
          s = t.pop();
          t.push(s + o);
          break;
        case "and":
          o = t.pop();
          s = t.pop();
          "boolean" == typeof s && "boolean" == typeof o ? t.push(s && o) : t.push(s & o);
          break;
        case "atan":
          o = t.pop();
          s = t.pop();
          s = Math.atan2(s, o) / Math.PI * 180;
          s < 0 && (s += 360);
          t.push(s);
          break;
        case "bitshift":
          o = t.pop();
          s = t.pop();
          s > 0 ? t.push(s << o) : t.push(s >> o);
          break;
        case "ceiling":
          s = t.pop();
          t.push(Math.ceil(s));
          break;
        case "copy":
          s = t.pop();
          t.copy(s);
          break;
        case "cos":
          s = t.pop();
          t.push(Math.cos(s % 360 / 180 * Math.PI));
          break;
        case "cvi":
          s = 0 | t.pop();
          t.push(s);
          break;
        case "cvr":
          break;
        case "div":
          o = t.pop();
          s = t.pop();
          t.push(s / o);
          break;
        case "dup":
          t.copy(1);
          break;
        case "eq":
          o = t.pop();
          s = t.pop();
          t.push(s === o);
          break;
        case "exch":
          t.roll(2, 1);
          break;
        case "exp":
          o = t.pop();
          s = t.pop();
          t.push(s ** o);
          break;
        case "false":
          t.push(!1);
          break;
        case "floor":
          s = t.pop();
          t.push(Math.floor(s));
          break;
        case "ge":
          o = t.pop();
          s = t.pop();
          t.push(s >= o);
          break;
        case "gt":
          o = t.pop();
          s = t.pop();
          t.push(s > o);
          break;
        case "idiv":
          o = t.pop();
          s = t.pop();
          t.push(s / o | 0);
          break;
        case "index":
          s = t.pop();
          t.index(s);
          break;
        case "le":
          o = t.pop();
          s = t.pop();
          t.push(s <= o);
          break;
        case "ln":
          s = t.pop();
          t.push(Math.log(s));
          break;
        case "log":
          s = t.pop();
          t.push(Math.log10(s));
          break;
        case "lt":
          o = t.pop();
          s = t.pop();
          t.push(s < o);
          break;
        case "mod":
          o = t.pop();
          s = t.pop();
          t.push(s % o);
          break;
        case "mul":
          o = t.pop();
          s = t.pop();
          t.push(s * o);
          break;
        case "ne":
          o = t.pop();
          s = t.pop();
          t.push(s !== o);
          break;
        case "neg":
          s = t.pop();
          t.push(-s);
          break;
        case "not":
          s = t.pop();
          "boolean" == typeof s ? t.push(!s) : t.push(~s);
          break;
        case "or":
          o = t.pop();
          s = t.pop();
          "boolean" == typeof s && "boolean" == typeof o ? t.push(s || o) : t.push(s | o);
          break;
        case "pop":
          t.pop();
          break;
        case "roll":
          o = t.pop();
          s = t.pop();
          t.roll(s, o);
          break;
        case "round":
          s = t.pop();
          t.push(Math.round(s));
          break;
        case "sin":
          s = t.pop();
          t.push(Math.sin(s % 360 / 180 * Math.PI));
          break;
        case "sqrt":
          s = t.pop();
          t.push(Math.sqrt(s));
          break;
        case "sub":
          o = t.pop();
          s = t.pop();
          t.push(s - o);
          break;
        case "true":
          t.push(!0);
          break;
        case "truncate":
          s = t.pop();
          s = s < 0 ? Math.ceil(s) : Math.floor(s);
          t.push(s);
          break;
        case "xor":
          o = t.pop();
          s = t.pop();
          "boolean" == typeof s && "boolean" == typeof o ? t.push(s !== o) : t.push(s ^ o);
          break;
        default:
          throw new FormatError(`Unknown operator ${n}`);
      } else t.push(n);
    }
    return t.stack;
  }
}
class AstNode {
  constructor(e) {
    this.type = e;
  }
  visit(e) {
    unreachable("abstract method");
  }
}
class AstArgument extends AstNode {
  constructor(e, t, a) {
    super("args");
    this.index = e;
    this.min = t;
    this.max = a;
  }
  visit(e) {
    e.visitArgument(this);
  }
}
class AstLiteral extends AstNode {
  constructor(e) {
    super("literal");
    this.number = e;
    this.min = e;
    this.max = e;
  }
  visit(e) {
    e.visitLiteral(this);
  }
}
class AstBinaryOperation extends AstNode {
  constructor(e, t, a, r, i) {
    super("binary");
    this.op = e;
    this.arg1 = t;
    this.arg2 = a;
    this.min = r;
    this.max = i;
  }
  visit(e) {
    e.visitBinaryOperation(this);
  }
}
class AstMin extends AstNode {
  constructor(e, t) {
    super("max");
    this.arg = e;
    this.min = e.min;
    this.max = t;
  }
  visit(e) {
    e.visitMin(this);
  }
}
class AstVariable extends AstNode {
  constructor(e, t, a) {
    super("var");
    this.index = e;
    this.min = t;
    this.max = a;
  }
  visit(e) {
    e.visitVariable(this);
  }
}
class AstVariableDefinition extends AstNode {
  constructor(e, t) {
    super("definition");
    this.variable = e;
    this.arg = t;
  }
  visit(e) {
    e.visitVariableDefinition(this);
  }
}
class ExpressionBuilderVisitor {
  constructor() {
    this.parts = [];
  }
  visitArgument(e) {
    this.parts.push("Math.max(", e.min, ", Math.min(", e.max, ", src[srcOffset + ", e.index, "]))");
  }
  visitVariable(e) {
    this.parts.push("v", e.index);
  }
  visitLiteral(e) {
    this.parts.push(e.number);
  }
  visitBinaryOperation(e) {
    this.parts.push("(");
    e.arg1.visit(this);
    this.parts.push(" ", e.op, " ");
    e.arg2.visit(this);
    this.parts.push(")");
  }
  visitVariableDefinition(e) {
    this.parts.push("var ");
    e.variable.visit(this);
    this.parts.push(" = ");
    e.arg.visit(this);
    this.parts.push(";");
  }
  visitMin(e) {
    this.parts.push("Math.min(");
    e.arg.visit(this);
    this.parts.push(", ", e.max, ")");
  }
  toString() {
    return this.parts.join("");
  }
}
function buildAddOperation(e, t) {
  return "literal" === t.type && 0 === t.number ? e : "literal" === e.type && 0 === e.number ? t : "literal" === t.type && "literal" === e.type ? new AstLiteral(e.number + t.number) : new AstBinaryOperation("+", e, t, e.min + t.min, e.max + t.max);
}
function buildMulOperation(e, t) {
  if ("literal" === t.type) {
    if (0 === t.number) return new AstLiteral(0);
    if (1 === t.number) return e;
    if ("literal" === e.type) return new AstLiteral(e.number * t.number);
  }
  if ("literal" === e.type) {
    if (0 === e.number) return new AstLiteral(0);
    if (1 === e.number) return t;
  }
  const a = Math.min(e.min * t.min, e.min * t.max, e.max * t.min, e.max * t.max),
    r = Math.max(e.min * t.min, e.min * t.max, e.max * t.min, e.max * t.max);
  return new AstBinaryOperation("*", e, t, a, r);
}
function buildSubOperation(e, t) {
  if ("literal" === t.type) {
    if (0 === t.number) return e;
    if ("literal" === e.type) return new AstLiteral(e.number - t.number);
  }
  return "binary" === t.type && "-" === t.op && "literal" === e.type && 1 === e.number && "literal" === t.arg1.type && 1 === t.arg1.number ? t.arg2 : new AstBinaryOperation("-", e, t, e.min - t.max, e.max - t.min);
}
function buildMinOperation(e, t) {
  return e.min >= t ? new AstLiteral(t) : e.max <= t ? e : new AstMin(e, t);
}
class PostScriptCompiler {
  compile(e, t, a) {
    const r = [],
      i = [],
      n = t.length >> 1,
      s = a.length >> 1;
    let o,
      c,
      l,
      h,
      u,
      d,
      f,
      g,
      p = 0;
    for (let e = 0; e < n; e++) r.push(new AstArgument(e, t[2 * e], t[2 * e + 1]));
    for (let t = 0, a = e.length; t < a; t++) {
      g = e[t];
      if ("number" != typeof g) switch (g) {
        case "add":
          if (r.length < 2) return null;
          h = r.pop();
          l = r.pop();
          r.push(buildAddOperation(l, h));
          break;
        case "cvr":
          if (r.length < 1) return null;
          break;
        case "mul":
          if (r.length < 2) return null;
          h = r.pop();
          l = r.pop();
          r.push(buildMulOperation(l, h));
          break;
        case "sub":
          if (r.length < 2) return null;
          h = r.pop();
          l = r.pop();
          r.push(buildSubOperation(l, h));
          break;
        case "exch":
          if (r.length < 2) return null;
          u = r.pop();
          d = r.pop();
          r.push(u, d);
          break;
        case "pop":
          if (r.length < 1) return null;
          r.pop();
          break;
        case "index":
          if (r.length < 1) return null;
          l = r.pop();
          if ("literal" !== l.type) return null;
          o = l.number;
          if (o < 0 || !Number.isInteger(o) || r.length < o) return null;
          u = r[r.length - o - 1];
          if ("literal" === u.type || "var" === u.type) {
            r.push(u);
            break;
          }
          f = new AstVariable(p++, u.min, u.max);
          r[r.length - o - 1] = f;
          r.push(f);
          i.push(new AstVariableDefinition(f, u));
          break;
        case "dup":
          if (r.length < 1) return null;
          if ("number" == typeof e[t + 1] && "gt" === e[t + 2] && e[t + 3] === t + 7 && "jz" === e[t + 4] && "pop" === e[t + 5] && e[t + 6] === e[t + 1]) {
            l = r.pop();
            r.push(buildMinOperation(l, e[t + 1]));
            t += 6;
            break;
          }
          u = r.at(-1);
          if ("literal" === u.type || "var" === u.type) {
            r.push(u);
            break;
          }
          f = new AstVariable(p++, u.min, u.max);
          r[r.length - 1] = f;
          r.push(f);
          i.push(new AstVariableDefinition(f, u));
          break;
        case "roll":
          if (r.length < 2) return null;
          h = r.pop();
          l = r.pop();
          if ("literal" !== h.type || "literal" !== l.type) return null;
          c = h.number;
          o = l.number;
          if (o <= 0 || !Number.isInteger(o) || !Number.isInteger(c) || r.length < o) return null;
          c = (c % o + o) % o;
          if (0 === c) break;
          r.push(...r.splice(r.length - o, o - c));
          break;
        default:
          return null;
      } else r.push(new AstLiteral(g));
    }
    if (r.length !== s) return null;
    const m = [];
    for (const e of i) {
      const t = new ExpressionBuilderVisitor();
      e.visit(t);
      m.push(t.toString());
    }
    for (let e = 0, t = r.length; e < t; e++) {
      const t = r[e],
        i = new ExpressionBuilderVisitor();
      t.visit(i);
      const n = a[2 * e],
        s = a[2 * e + 1],
        o = [i.toString()];
      if (n > t.min) {
        o.unshift("Math.max(", n, ", ");
        o.push(")");
      }
      if (s < t.max) {
        o.unshift("Math.min(", s, ", ");
        o.push(")");
      }
      o.unshift("dest[destOffset + ", e, "] = ");
      o.push(";");
      m.push(o.join(""));
    }
    return m.join("\n");
  }
}
const tn = ["BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "S", "B", "S", "WS", "B", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "B", "B", "B", "S", "WS", "ON", "ON", "ET", "ET", "ET", "ON", "ON", "ON", "ON", "ON", "ES", "CS", "ES", "CS", "CS", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "CS", "ON", "ON", "ON", "ON", "ON", "ON", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "ON", "ON", "ON", "ON", "ON", "ON", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "ON", "ON", "ON", "ON", "BN", "BN", "BN", "BN", "BN", "BN", "B", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "CS", "ON", "ET", "ET", "ET", "ET", "ON", "ON", "ON", "ON", "L", "ON", "ON", "BN", "ON", "ON", "ET", "ET", "EN", "EN", "ON", "L", "ON", "ON", "ON", "EN", "L", "ON", "ON", "ON", "ON", "ON", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "ON", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "ON", "L", "L", "L", "L", "L", "L", "L", "L"],
  an = ["AN", "AN", "AN", "AN", "AN", "AN", "ON", "ON", "AL", "ET", "ET", "AL", "CS", "AL", "ON", "ON", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "AL", "AL", "", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "AN", "AN", "AN", "AN", "AN", "AN", "AN", "AN", "AN", "AN", "ET", "AN", "AN", "AL", "AL", "AL", "NSM", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "AL", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "AN", "ON", "NSM", "NSM", "NSM", "NSM", "NSM", "NSM", "AL", "AL", "NSM", "NSM", "ON", "NSM", "NSM", "NSM", "NSM", "AL", "AL", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "AL", "AL", "AL", "AL", "AL", "AL"];
function isOdd(e) {
  return !!(1 & e);
}
function isEven(e) {
  return !(1 & e);
}
function findUnequal(e, t, a) {
  let r, i;
  for (r = t, i = e.length; r < i; ++r) if (e[r] !== a) return r;
  return r;
}
function reverseValues(e, t, a) {
  for (let r = t, i = a - 1; r < i; ++r, --i) {
    const t = e[r];
    e[r] = e[i];
    e[i] = t;
  }
}
function createBidiText(e, t, a = !1) {
  let r = "ltr";
  a ? r = "ttb" : t || (r = "rtl");
  return {
    str: e,
    dir: r
  };
}
const rn = [],
  nn = [];
function bidi(e, t = -1, a = !1) {
  let r = !0;
  const i = e.length;
  if (0 === i || a) return createBidiText(e, r, a);
  rn.length = i;
  nn.length = i;
  let n,
    s,
    o = 0;
  for (n = 0; n < i; ++n) {
    rn[n] = e.charAt(n);
    const t = e.charCodeAt(n);
    let a = "L";
    if (t <= 255) a = tn[t];else if (1424 <= t && t <= 1524) a = "R";else if (1536 <= t && t <= 1791) {
      a = an[255 & t];
      a || warn("Bidi: invalid Unicode character " + t.toString(16));
    } else (1792 <= t && t <= 2220 || 64336 <= t && t <= 65023 || 65136 <= t && t <= 65279) && (a = "AL");
    "R" !== a && "AL" !== a && "AN" !== a || o++;
    nn[n] = a;
  }
  if (0 === o) {
    r = !0;
    return createBidiText(e, r);
  }
  if (-1 === t) if (o / i < .3 && i > 4) {
    r = !0;
    t = 0;
  } else {
    r = !1;
    t = 1;
  }
  const c = [];
  for (n = 0; n < i; ++n) c[n] = t;
  const l = isOdd(t) ? "R" : "L",
    h = l,
    u = h;
  let d,
    f = h;
  for (n = 0; n < i; ++n) "NSM" === nn[n] ? nn[n] = f : f = nn[n];
  f = h;
  for (n = 0; n < i; ++n) {
    d = nn[n];
    "EN" === d ? nn[n] = "AL" === f ? "AN" : "EN" : "R" !== d && "L" !== d && "AL" !== d || (f = d);
  }
  for (n = 0; n < i; ++n) {
    d = nn[n];
    "AL" === d && (nn[n] = "R");
  }
  for (n = 1; n < i - 1; ++n) {
    "ES" === nn[n] && "EN" === nn[n - 1] && "EN" === nn[n + 1] && (nn[n] = "EN");
    "CS" !== nn[n] || "EN" !== nn[n - 1] && "AN" !== nn[n - 1] || nn[n + 1] !== nn[n - 1] || (nn[n] = nn[n - 1]);
  }
  for (n = 0; n < i; ++n) if ("EN" === nn[n]) {
    for (let e = n - 1; e >= 0 && "ET" === nn[e]; --e) nn[e] = "EN";
    for (let e = n + 1; e < i && "ET" === nn[e]; ++e) nn[e] = "EN";
  }
  for (n = 0; n < i; ++n) {
    d = nn[n];
    "WS" !== d && "ES" !== d && "ET" !== d && "CS" !== d || (nn[n] = "ON");
  }
  f = h;
  for (n = 0; n < i; ++n) {
    d = nn[n];
    "EN" === d ? nn[n] = "L" === f ? "L" : "EN" : "R" !== d && "L" !== d || (f = d);
  }
  for (n = 0; n < i; ++n) if ("ON" === nn[n]) {
    const e = findUnequal(nn, n + 1, "ON");
    let t = h;
    n > 0 && (t = nn[n - 1]);
    let a = u;
    e + 1 < i && (a = nn[e + 1]);
    "L" !== t && (t = "R");
    "L" !== a && (a = "R");
    t === a && nn.fill(t, n, e);
    n = e - 1;
  }
  for (n = 0; n < i; ++n) "ON" === nn[n] && (nn[n] = l);
  for (n = 0; n < i; ++n) {
    d = nn[n];
    isEven(c[n]) ? "R" === d ? c[n] += 1 : "AN" !== d && "EN" !== d || (c[n] += 2) : "L" !== d && "AN" !== d && "EN" !== d || (c[n] += 1);
  }
  let g,
    p = -1,
    m = 99;
  for (n = 0, s = c.length; n < s; ++n) {
    g = c[n];
    p < g && (p = g);
    m > g && isOdd(g) && (m = g);
  }
  for (g = p; g >= m; --g) {
    let e = -1;
    for (n = 0, s = c.length; n < s; ++n) if (c[n] < g) {
      if (e >= 0) {
        reverseValues(rn, e, n);
        e = -1;
      }
    } else e < 0 && (e = n);
    e >= 0 && reverseValues(rn, e, c.length);
  }
  for (n = 0, s = rn.length; n < s; ++n) {
    const e = rn[n];
    "<" !== e && ">" !== e || (rn[n] = "");
  }
  return createBidiText(rn.join(""), r);
}